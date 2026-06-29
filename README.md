# excel-interpreterv2

An experimental healthcare-planning tool. Upload a messy Excel program (room schedules,
area tabulations), interpret/clean it with an LLM, consolidate it into one standardized
program, and visualize it as draggable, department-colored **Program Blocks** (KPU-driven).

A four-pane split screen: **Original → Interpreted → Standardized Program → Program Blocks.**

> See `CLAUDE.md` for the full design/architecture notes.

---

## Architecture (read this before deploying)

- **Frontend:** a single vanilla `index.html` (HTML/JS/CSS), plus two small ES-module
  side-files it loads (`negation-keywords.js`, `kpu-rules.js`) and **SheetJS from a CDN**.
- **LLM proxy:** the Anthropic call goes through a tiny proxy that holds the API key
  **server-side** so the browser never sees it. That proxy is implemented as a **Vite
  dev-server middleware** (`vite.config.js`, route `POST /api/interpret`).

**Important:** because the proxy lives in the Vite dev server, the app is served by running
the Vite server — **there is no separate production build/bundle**. "Hosting" this app means
running the Vite server persistently on the host. This is fine for an internal/experimental
tool; it is not a hardened public production server.

---

## Prerequisites

- **Node.js 20 LTS** (Node 18+ works; 20 recommended) and npm
- An **Anthropic API key** — https://console.anthropic.com/
- **Outbound internet** from the host (for the Anthropic API and the SheetJS CDN)

---

## Setup

```bash
git clone https://github.com/drmimi47/excel-interpreterv2.git
cd excel-interpreterv2
npm install

# configure the API key (this file is git-ignored, never committed)
cp .env.example .env
# then edit .env and paste your key after ANTHROPIC_API_KEY=
```

## Run locally

```bash
npm run dev
# open the printed URL, e.g. http://localhost:5173
```

## Host on a VM (accessible to others)

```bash
npm run host
# binds 0.0.0.0:5173 — reachable at http://<VM-PUBLIC-IP>:5173
```

Then:
1. Open **port 5173** in the VM firewall / cloud security group.
2. To keep it running after you log out, use a process manager
   (e.g. `pm2 start npm --name excel-interp -- run host`) or a `systemd` service / `tmux`.
3. **If you access it via a domain name** and Vite replies *"Blocked request. This host is
   not allowed."*, add the hostname to `server.allowedHosts` in `vite.config.js`
   (accessing by raw IP does not need this).

---

## Environment variables

| Variable | Required | Where it's used | Notes |
|---|---|---|---|
| `ANTHROPIC_API_KEY` | **Yes** | `vite.config.js` proxy (server-side only) | Read via Vite's `loadEnv`. Never exposed to the browser. Without it, interpretation returns a 500 with a clear message. |

There is exactly one variable. Put it in `.env` at the repo root (copied from `.env.example`).
The model is pinned in `vite.config.js` (`claude-haiku-4-5-20251001`); no env var needed for it.

---

## Editable knowledge files

These are plain, human-editable source-of-truth files (no rebuild needed — just refresh):

- **`negation-keywords.js`** — labels that must NOT become standalone tables (subtotals,
  grossing factors, area rollups). Feeds both the model prompt and the deterministic guard.
- **`kpu-rules.js`** — the Key Planning Unit library (exam, ED bay, OR, bed, imaging). Its
  `match` keywords drive KPU auto-detection. (The ratio/`support` data is reserved/unused —
  the app never invents rooms.)

---

## Troubleshooting

- **"ANTHROPIC_API_KEY is not set"** → you skipped `cp .env.example .env` or left the key blank.
- **Interpretation fails on the first try, works on retry** → handled: the proxy retries
  transient 429/5xx with backoff. Persistent failures usually mean a bad/over-quota key.
- **Page loads but interpret does nothing** → you must use `npm run dev` / `npm run host`
  (the proxy only exists in the Vite server); opening `index.html` as a bare file will not work.
- **"This host is not allowed"** → see `server.allowedHosts` note above.
