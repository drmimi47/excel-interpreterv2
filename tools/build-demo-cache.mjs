// ===========================================================================
// build-demo-cache.mjs — bake the demo file's interpretation ONCE, so the app
// can run with no ANTHROPIC_API_KEY at all.
//
// WHY THIS EXISTS
//   This is a demo build: every session reads the same workbook
//   (DEMO_FILE below), so there is no reason to pay for the same Stage-B call
//   over and over — or to ship a key. This script runs the REAL pipeline once
//   per sheet and writes the model's raw Stage-B output to demo-interpretation.js.
//   At runtime the browser replays that cache instead of calling the API.
//
// WHY A WHOLE-SHEET CACHE STILL SERVES ARBITRARY SELECTIONS
//   Stage B answers only in REFERENCES — column letters and rids (1-based Excel
//   row numbers), both absolute to the sheet, never selection-relative. And
//   Stage C's reconcile() already drops every reference that isn't inside the
//   payload it is given. So caching the whole sheet and handing that same cached
//   answer to reconcile() with a SMALLER payload yields exactly the interpretation
//   of that sub-selection — no re-slicing needed. Values are still lifted from the
//   real cells by coordinate, so the invention contract holds in demo mode too.
//
// USAGE
//   1. npm run dev            (in another terminal — this script talks to its proxy)
//   2. node tools/build-demo-cache.mjs
//
//   The proxy holds the key, so this script never sees it. Re-run only if the
//   demo workbook, the system prompt, or the tool schema changes.
// ===========================================================================

import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const DEMO_FILE = 'MedicalPlanningProgram_ComputationalDesignTeam.xlsx';
const OUT_FILE = path.join(ROOT, 'demo-interpretation.js');
const PROXY = process.env.PROXY_URL || 'http://localhost:5173/api/interpret';

// The browser loads SheetJS from this exact CDN build. Using the SAME build here
// means the payload this script sends is byte-for-byte what the browser would have
// sent — same value formatting, same style flags — so the cached answer lines up
// with the payload reconcile() rebuilds at runtime.
const SHEETJS_URL = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';
const SHEETJS_LOCAL = path.join(ROOT, 'tools', '.cache', 'xlsx.full.min.js');

async function loadSheetJs() {
  try {
    await access(SHEETJS_LOCAL);
  } catch {
    process.stdout.write('· downloading SheetJS 0.20.3 (one time)… ');
    const resp = await fetch(SHEETJS_URL);
    if (!resp.ok) throw new Error(`could not download SheetJS (${resp.status})`);
    await mkdir(path.dirname(SHEETJS_LOCAL), { recursive: true });
    await writeFile(SHEETJS_LOCAL, Buffer.from(await resp.arrayBuffer()));
    process.stdout.write('ok\n');
  }
  return require(SHEETJS_LOCAL);
}

// ---- Stage A, verbatim ----------------------------------------------------
// A direct port of buildSelectionPayload() in index.html, over a whole sheet's
// used range. Keep the two in sync: the cache is only valid if the model saw the
// same cells, in the same shape, that the app will send.
const isBlankValue = (v) => v == null || /^[-‐-―−]*$/.test(String(v).trim());

function buildSheetPayload(XLSX, ws) {
  if (!ws || !ws['!ref']) return null;
  const range = XLSX.utils.decode_range(ws['!ref']);
  const minR = range.s.r, maxR = range.e.r, minC = range.s.c, maxC = range.e.c;

  const cols = [];
  for (let c = minC; c <= maxC; c++) cols.push({ c, letter: XLSX.utils.encode_col(c) });

  const rows = [];
  for (let r = minR; r <= maxR; r++) {
    const cells = [];
    for (let c = minC; c <= maxC; c++) {
      const coord = XLSX.utils.encode_cell({ r, c });
      const cell = ws[coord];
      if (!cell) continue;                       // empty cells are not sent
      const value = (cell.w != null) ? cell.w : (cell.v != null ? cell.v : '');
      if (isBlankValue(value)) continue;         // ...nor valueless style-only stubs (t:'z')
      const s = cell.s || {};
      cells.push({
        col: XLSX.utils.encode_col(c),
        coord, value,
        num: (cell.t === 'n' && typeof cell.v === 'number') ? cell.v : null,
        t: cell.t || null,
        numFmt: cell.z != null ? String(cell.z) : null,
        bold: !!(s.font && s.font.bold),
        indent: (s.alignment && s.alignment.indent) || 0,
        struck: !!(s.font && s.font.strike)
      });
    }
    if (cells.length) rows.push({ rid: r + 1, cells });   // rid = 1-based Excel row
  }

  // Only ship columns that actually carry a cell — the used range on these sheets
  // runs out to phantom formatting columns (KD, ALP…) that hold nothing.
  const used = new Set();
  rows.forEach(row => row.cells.forEach(cell => used.add(cell.col)));

  return {
    range: {
      from: XLSX.utils.encode_cell({ r: minR, c: minC }),
      to: XLSX.utils.encode_cell({ r: maxR, c: maxC })
    },
    cols: cols.filter(c => used.has(c.letter)),
    rows
  };
}

// ---- Stage B, through the app's own proxy ---------------------------------
// One call per sheet rather than one call for all 13: each answer then has the
// full 8k output budget to itself, and the cached system prompt makes the extra
// calls cheap.
async function interpretBlock(block) {
  const resp = await fetch(PROXY, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ blocks: [block] })
  });
  if (!resp.ok) {
    const data = await resp.json().catch(() => ({}));
    throw new Error(data.error || `proxy returned ${resp.status}`);
  }

  // The proxy answers in newline-delimited JSON: progress lines, then one result.
  const text = await resp.text();
  let out = null, err = null;
  for (const line of text.split('\n')) {
    const t = line.trim();
    if (!t) continue;
    let evt;
    try { evt = JSON.parse(t); } catch { continue; }
    if (evt.type === 'result') out = evt.blocks || [];
    else if (evt.type === 'error') err = evt.error;
  }
  if (err) throw new Error(err);
  if (!out || !out.length) throw new Error('no interpretation returned');
  return out[0];
}

// Drop the model's prose-only fields. They are never read by reconcile() and
// they dominate the file size.
function slim(result) {
  const strip = (o, keys) => { keys.forEach(k => delete o[k]); return o; };
  const r = JSON.parse(JSON.stringify(result));
  (r.columns || []).forEach(c => strip(c, ['reasoning']));
  (r.gaps || []).forEach(g => strip(g, ['reasoning']));
  delete r.notes;
  return r;
}

async function main() {
  const XLSX = await loadSheetJs();

  const bytes = await readFile(path.join(ROOT, DEMO_FILE));
  const wb = XLSX.read(new Uint8Array(bytes), {
    type: 'array', cellStyles: true, cellNF: true, cellText: true, cellDates: true
  });

  console.log(`· ${DEMO_FILE} — ${wb.SheetNames.length} sheets\n`);

  const sheets = {};
  const failed = [];
  for (const name of wb.SheetNames) {
    const payload = buildSheetPayload(XLSX, wb.Sheets[name]);
    if (!payload || !payload.rows.length) {
      console.log(`  – ${name}: empty, skipped`);
      continue;
    }
    payload.id = 'b1';
    payload.sheet = name;
    process.stdout.write(`  · ${name}: ${payload.rows.length} rows × ${payload.cols.length} cols … `);
    try {
      const result = await interpretBlock(payload);
      sheets[name] = slim(result);
      const groups = (result.groups || []).length;
      const rooms = (result.groups || []).reduce((n, g) => n + (g.rows || []).length, 0);
      console.log(`${groups} groups, ${rooms} rooms`);
    } catch (err) {
      console.log(`FAILED — ${err.message}`);
      failed.push(name);
    }
  }

  const banner = `// ===========================================================================
// demo-interpretation.js — GENERATED, do not hand-edit.
//
// Baked Stage-B output for the demo workbook, one entry per sheet, captured by
// tools/build-demo-cache.mjs against the real Anthropic call. Its presence is what
// puts the app in demo mode: index.html replays these answers instead of calling
// /api/interpret, so the app runs with NO API key.
//
// Every entry is the model's raw answer for that sheet's FULL used range, and it
// speaks only in references (column letters + 1-based rids). Stage C's reconcile()
// discards references outside the payload it is handed, so replaying a whole-sheet
// answer against a hand-drawn sub-selection yields exactly that sub-selection's
// interpretation. Values are still lifted from the real cells by coordinate.
//
// Re-generate with:  node tools/build-demo-cache.mjs   (needs npm run dev + a key)
// Delete this file to return the app to live interpretation.
// ===========================================================================

export const DEMO_FILE = ${JSON.stringify(DEMO_FILE)};
export const DEMO_SHEETS = ${JSON.stringify(sheets, null, 1)};

window.DEMO_INTERPRETATION = { file: DEMO_FILE, sheets: DEMO_SHEETS };
`;

  await writeFile(OUT_FILE, banner, 'utf8');
  const kb = (Buffer.byteLength(banner) / 1024).toFixed(1);
  console.log(`\n· wrote demo-interpretation.js — ${Object.keys(sheets).length} sheets, ${kb} KB`);
  if (failed.length) {
    console.log(`· ${failed.length} sheet(s) FAILED and are not cached: ${failed.join(', ')}`);
    process.exitCode = 1;
  }
}

main().catch(err => { console.error('\nbuild-demo-cache failed:', err.message); process.exit(1); });
