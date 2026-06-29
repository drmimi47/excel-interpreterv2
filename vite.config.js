import { defineConfig, loadEnv } from 'vite';
import { NEGATION_KEYWORDS } from './negation-keywords.js';

// ---------------------------------------------------------------------------
// Local interpretation proxy.
//
// The browser never sees the Anthropic key. It POSTs the user-selected block of
// cells to /api/interpret; this middleware forwards that to the Messages API and
// returns ONLY the model's structured tool output. The model decides meaning and
// order and refers to cells by coordinate/row-id; it never emits values. All
// value-lifting happens deterministically in the browser (see index.html Stage C).
// ---------------------------------------------------------------------------

const MODEL = 'claude-haiku-4-5-20251001';
const ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages';
const ANTHROPIC_VERSION = '2023-06-01';

// Reliability knobs. The Anthropic call is a single network hop that can fail
// transiently: a cold undici connection on the very first request (slow/flaky
// DNS+TLS over a VPN/proxy), or an intermittent 429/5xx/529 ("Overloaded") that
// Anthropic explicitly tells you to retry with backoff. Without retry the user
// becomes the retry mechanism — which is exactly the "first try fails, second
// try works" bug. We retry automatically instead.
const MAX_ATTEMPTS = 4;
const PER_ATTEMPT_TIMEOUT_MS = 60_000;             // fail a hung attempt fast, then retry
const RETRYABLE_STATUS = new Set([408, 409, 429, 500, 502, 503, 504, 529]);

const SYSTEM_PROMPT = [
  'You organize user-selected blocks of a planning / architecture spreadsheet',
  '(room schedules, area tabulations, and similar).',
  '',
  'The input is a list of BLOCKS the user highlighted separately. Treat each block',
  'as its own independent table: interpret it on its own, and NEVER mix rows or',
  'columns from one block into another. Return exactly one interpretation per input',
  'block, echoing that block\'s block_id, in the same order they were given.',
  '',
  'Within each block you decide STRUCTURE and ORDER only. Specifically:',
  '- Which row is the column-header row.',
  '- What each COLUMN means (give it a short snake_case field name you infer from',
  '  the header and values, e.g. room_name, quantity, area_sf, total_sf,',
  '  department, zone, comments). There is no fixed list; name what you see.',
  '- Which rows are department / zone GROUP headers versus actual room rows, and',
  '  how to group the rooms under them and order them within each group.',
  '- How to spell out abbreviated room names (e.g. "Pt Toil" -> "Patient Toilet",',
  '  "Nour." -> "Nourishment"). Keep the meaning; just expand it. In each expansion',
  '  the `raw` field MUST be the cell\'s text copied VERBATIM (same spelling,',
  '  punctuation, and spacing) — the app only applies a spell-out when `raw` matches',
  '  the original cell exactly, so a normalized `raw` is silently ignored.',
  '- Which cells look ACCIDENTALLY blank. A row lists only its filled cells, so a',
  '  column letter from this block that is absent from a given room\'s cells is a',
  '  blank. Report a blank in `gaps` as {rid, col} ONLY when a value clearly belongs',
  '  there — the column has a real meaning and the room\'s other cells show it is a',
  '  normal data row (e.g. a room with a name and quantity but no area). Do NOT flag',
  '  cells that are legitimately empty: optional columns (comments, notes), group',
  '  or subtotal rows, or columns that are blank for most rows by design. When in',
  '  doubt, leave it out. You still emit only references (rid + col), never a value.',
  '',
  'SUMMARY LINES ARE NOT TABLES. Some rows are arithmetic, not rooms or real',
  'sections: subtotals, grossing factors, and departmental net/gross area rollups.',
  'A line whose label reads like any of these is one of them:',
  '  ' + NEGATION_KEYWORDS.join(', ') + '.',
  'Never make such a line its own group/section — it would render as a meaningless',
  'one-row "table". Do not create a group whose label is one of these; if such a',
  'line sits within a real department, simply leave it out of that group\'s rows.',
  '',
  'HARD RULES — these make you unable to invent data:',
  '- You NEVER transcribe, summarize, or invent cell values. Refer to every room',
  '  by its row id (the "rid" given in the input) and every column by its letter.',
  '- Only reference rids and column letters that appear WITHIN that same block.',
  '- A row that holds a number in a data column is a room, never a group header.',
  '- Every rid you place in a group MUST be a rid from that block. Do not add rids.',
  '- Prefer a real cell for a group label: set label_source to that cell coordinate.',
  '  Only if no cell carries the label may you infer one, and then set',
  '  label_source to null so it is shown as inferred.',
  '- Set confidence honestly in [0,1]. An honest low confidence beats a confident',
  '  wrong guess.',
  '',
  'Return your answer only by calling the emit_interpretation tool.',
].join('\n');

// Per-block interpretation shape — identical to the single-table schema, plus a
// block_id so each result can be matched back to the selection it came from.
const BLOCK_SCHEMA = {
  type: 'object',
  properties: {
    block_id: { type: 'string', description: "The id of the input block this interprets, echoed verbatim (e.g. 'b1')." },
    columns: {
      type: 'array',
      description: 'One entry per column letter present in this block.',
      items: {
        type: 'object',
        properties: {
          col: { type: 'string', description: "Column letter exactly as given, e.g. 'B'." },
          field: { type: 'string', description: 'Inferred snake_case meaning of the column.' },
          confidence: { type: 'number' },
          reasoning: { type: 'string', description: 'One short sentence.' },
        },
        required: ['col', 'field', 'confidence'],
      },
    },
    header_row: {
      type: ['integer', 'null'],
      description: 'The rid of the column-header row, or null if there is none.',
    },
    groups: {
      type: 'array',
      description: 'Department/zone groups, in display order. A flat table is one group.',
      items: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          label_source: {
            type: ['string', 'null'],
            description: "Coordinate of the cell the label came from (e.g. 'A5'), or null if inferred.",
          },
          grouper: { type: 'string', enum: ['department', 'zone'] },
          confidence: { type: 'number' },
          rows: {
            type: 'array',
            items: { type: 'integer' },
            description: 'Ordered rids of the room rows in this group.',
          },
        },
        required: ['label', 'label_source', 'grouper', 'confidence', 'rows'],
      },
    },
    expansions: {
      type: 'array',
      description: 'Abbreviation spell-outs. raw must appear verbatim in this block.',
      items: {
        type: 'object',
        properties: { raw: { type: 'string' }, full: { type: 'string' } },
        required: ['raw', 'full'],
      },
    },
    row_confidence: {
      type: 'array',
      items: {
        type: 'object',
        properties: { rid: { type: 'integer' }, confidence: { type: 'number' } },
        required: ['rid', 'confidence'],
      },
    },
    gaps: {
      type: 'array',
      description: 'Cells that appear blank BY ACCIDENT (a value clearly belongs there but is missing). References only — never values. Omit cells that are intentionally/legitimately empty.',
      items: {
        type: 'object',
        properties: {
          rid: { type: 'integer', description: 'Row id of the room with the accidental blank.' },
          col: { type: 'string', description: 'Column letter (from this block) that is missing a value in that row.' },
          reasoning: { type: 'string', description: 'One short sentence on why a value is expected here.' },
        },
        required: ['rid', 'col'],
      },
    },
    overall_confidence: { type: 'number' },
    notes: { type: 'string' },
  },
  required: ['block_id', 'columns', 'groups', 'overall_confidence'],
};

const TOOL = {
  name: 'emit_interpretation',
  description: 'Return one structured interpretation per selected spreadsheet block.',
  input_schema: {
    type: 'object',
    properties: {
      blocks: {
        type: 'array',
        description: 'One entry per input block, in the same order, each echoing its block_id.',
        items: BLOCK_SCHEMA,
      },
    },
    required: ['blocks'],
  },
};

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; });
    req.on('end', () => resolve(raw));
    req.on('error', reject);
  });
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(body);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Exponential backoff with jitter: ~0.5s, 1s, 2s … capped at 8s.
function backoffMs(attempt) {
  const base = Math.min(8000, 500 * 2 ** (attempt - 1));
  return base + Math.floor(Math.random() * 300);
}

// POST to Anthropic with automatic retry on transient failures. Resolves with the
// final Response (whose body is untouched, ready for the caller to read) — whether
// that's a success or a non-retryable error. Throws only if every attempt errored
// at the network level (e.g. a connection that never came up).
async function callAnthropicWithRetry(apiKey, requestBody) {
  let lastErr;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), PER_ATTEMPT_TIMEOUT_MS);
    try {
      const upstream = await fetch(ANTHROPIC_URL, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'content-type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': ANTHROPIC_VERSION,
        },
        body: JSON.stringify(requestBody),
      });
      clearTimeout(timer);

      if (RETRYABLE_STATUS.has(upstream.status) && attempt < MAX_ATTEMPTS) {
        const retryAfter = Number(upstream.headers.get('retry-after'));
        const wait = Number.isFinite(retryAfter) && retryAfter > 0
          ? retryAfter * 1000
          : backoffMs(attempt);
        await upstream.text().catch(() => {});   // drain the socket so it can be reused
        console.warn(`[interpret] upstream ${upstream.status}; retry ${attempt}/${MAX_ATTEMPTS - 1} in ${wait}ms`);
        await sleep(wait);
        continue;
      }
      return upstream;                            // success, or a non-retryable error
    } catch (err) {
      clearTimeout(timer);
      lastErr = err;
      const why = err?.name === 'AbortError' ? `timed out after ${PER_ATTEMPT_TIMEOUT_MS}ms` : (err?.message || String(err));
      if (attempt < MAX_ATTEMPTS) {
        const wait = backoffMs(attempt);
        console.warn(`[interpret] request error (${why}); retry ${attempt}/${MAX_ATTEMPTS - 1} in ${wait}ms`);
        await sleep(wait);
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

// Stream-side JSON scanner. Fed the tool-call JSON as it arrives in fragments, it
// reports how many block objects inside the top-level "blocks" array have fully
// closed so far. That count is the ground truth behind the progress bar — each
// completed block is a real checkpoint, not a token estimate. It carries string and
// brace/array state across calls, so a fragment may split mid-token safely.
function makeBlockCounter() {
  let inStr = false, esc = false, completed = 0;
  const stack = [];                         // nesting of '{' and '[' seen so far
  return function feed(text) {
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inStr) {
        if (esc) esc = false;
        else if (ch === '\\') esc = true;
        else if (ch === '"') inStr = false;
        continue;
      }
      if (ch === '"') inStr = true;
      else if (ch === '{' || ch === '[') stack.push(ch);
      else if (ch === '}' || ch === ']') {
        const open = stack.pop();
        // an object closing while its parent is the blocks array (root '{' → '[' → here)
        // is one finished block
        if (open === '{' && stack.length === 2 && stack[0] === '{' && stack[1] === '[') completed++;
      }
    }
    return completed;
  };
}

// Stream one interpretation call straight through to the browser as newline-delimited
// JSON: a `progress` line per token-delta (blocks completed so far + bytes streamed, so
// the UI can draw a real, advancing bar), then a final `result` line carrying the parsed
// tool output — or an `error` line. The tool's streamed input_json is accumulated and
// parsed once at the end; the browser still lifts every value by coordinate in Stage C.
async function streamInterpretation(upstream, res, total) {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  // Disable Nagle's algorithm so each res.write() goes out as its own TCP packet.
  // Without this, multiple writes in a tight synchronous loop (one per SSE delta)
  // are coalesced into a single packet — the browser receives all progress events
  // at once and the bar never advances before jumping to complete.
  if (res.socket) res.socket.setNoDelay(true);
  const write = (obj) => res.write(JSON.stringify(obj) + '\n');

  const decoder = new TextDecoder();
  const countBlocks = makeBlockCounter();
  let sseBuf = '', toolJson = '', stopReason = null;

  try {
    for await (const chunk of upstream.body) {
      sseBuf += decoder.decode(chunk, { stream: true });
      let nl;
      while ((nl = sseBuf.indexOf('\n')) >= 0) {
        const line = sseBuf.slice(0, nl).trim();
        sseBuf = sseBuf.slice(nl + 1);
        if (!line.startsWith('data:')) continue;       // ignore SSE `event:` lines etc.
        const body = line.slice(5).trim();
        if (!body || body === '[DONE]') continue;
        let evt;
        try { evt = JSON.parse(body); } catch { continue; }

        if (evt.type === 'content_block_delta' && evt.delta?.type === 'input_json_delta') {
          const piece = evt.delta.partial_json || '';
          toolJson += piece;
          write({ type: 'progress', completed: countBlocks(piece), total, bytes: toolJson.length });
        } else if (evt.type === 'message_delta' && evt.delta?.stop_reason) {
          stopReason = evt.delta.stop_reason;
        } else if (evt.type === 'error') {
          write({ type: 'error', error: evt.error?.message || 'The model stream errored.' });
          res.end();
          return;
        }
      }
    }
  } catch (err) {
    write({ type: 'error', error: 'The interpretation stream was interrupted: ' + (err?.message || String(err)) });
    res.end();
    return;
  }

  if (stopReason === 'max_tokens') {
    write({ type: 'error', error: 'The interpretation was too large for one response. Select fewer blocks (or a smaller range) and try again.' });
    res.end();
    return;
  }

  let parsed;
  try { parsed = JSON.parse(toolJson); } catch {
    write({ type: 'error', error: 'Model did not return a valid structured interpretation.' });
    res.end();
    return;
  }
  write({ type: 'result', blocks: Array.isArray(parsed.blocks) ? parsed.blocks : [] });
  res.end();
}

function interpretPlugin(env) {
  const apiKey = env.ANTHROPIC_API_KEY;
  return {
    name: 'excel-interpret-proxy',
    configureServer(server) {
      server.middlewares.use('/api/interpret', async (req, res) => {
        if (req.method !== 'POST') {
          sendJson(res, 405, { error: 'Use POST.' });
          return;
        }
        if (!apiKey) {
          sendJson(res, 500, {
            error: 'ANTHROPIC_API_KEY is not set. The demo build does not need one — it replays a ' +
                   'saved interpretation. To run live interpretation, create a .env holding ' +
                   'ANTHROPIC_API_KEY=<key> and remove demo-interpretation.js.',
          });
          return;
        }

        let payload;
        try {
          payload = JSON.parse(await readBody(req));
        } catch {
          sendJson(res, 400, { error: 'Body must be JSON.' });
          return;
        }
        if (!payload || !Array.isArray(payload.blocks) || payload.blocks.length === 0) {
          sendJson(res, 400, { error: 'Body must contain a non-empty "blocks" array.' });
          return;
        }

        try {
          // One streamed call for the whole batch. All selected blocks go up together;
          // the model interprets each independently (the prompt forbids mixing them) and
          // emits one result per block. We stream so the loader can show real progress.
          // The static system prompt + tool schema carry a cache_control breakpoint, so
          // after the first call their tokens are served from Anthropic's prompt cache —
          // cutting time-to-first-token and cost on every later re-interpretation.
          const upstream = await callAnthropicWithRetry(apiKey, {
            model: MODEL,
            max_tokens: 8192,
            stream: true,
            system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
            tools: [TOOL],
            tool_choice: { type: 'tool', name: TOOL.name },
            messages: [
              {
                role: 'user',
                content:
                  'Here are the selected blocks. Interpret each one independently and ' +
                  'call emit_interpretation with one result per block.\n\n' +
                  JSON.stringify(payload),
              },
            ],
          });

          if (!upstream.ok) {
            const data = await upstream.json().catch(() => ({}));
            console.warn(`[interpret] giving up: upstream ${upstream.status} ${data?.error?.type || ''}`.trim());
            sendJson(res, upstream.status, { error: data?.error?.message || 'Anthropic API error.' });
            return;
          }

          await streamInterpretation(upstream, res, payload.blocks.length);
        } catch (err) {
          // If streaming already began the response headers are out, so we can't send a
          // JSON error — just end the (now-truncated) stream; the browser surfaces it.
          if (res.headersSent) { try { res.end(); } catch (_) {} return; }
          const cause = err?.cause?.message || err?.cause?.code;
          const detail = cause ? `${err.message} (${cause})` : (err?.message || String(err));
          console.warn('[interpret] proxy request failed after retries:', detail);
          sendJson(res, 502, { error: 'Proxy request failed: ' + detail });
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // loadEnv reads .env / .env.<mode> from the project root. The third arg ''
  // means "don't require a VITE_ prefix", so ANTHROPIC_API_KEY is visible here
  // (server-side only — it is never injected into client code).
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [interpretPlugin(env)],
    // Served behind the VM's nginx (TLS). `ALLOWED_HOSTS` is a comma-separated list of
    // public hostnames; if unset, allow any host (the container only binds to localhost).
    server: {
      host: true,
      allowedHosts: process.env.ALLOWED_HOSTS
        ? process.env.ALLOWED_HOSTS.split(',').map((h) => h.trim()).filter(Boolean)
        : true,
      hmr: { protocol: 'wss', clientPort: 443 },
    },
  };
});
