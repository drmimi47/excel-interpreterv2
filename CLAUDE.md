# CLAUDE.md

## What this is
`excel-interpreterv2` is a split-screen web application tailored for planners, designers, and architects. These users often treat Excel as a free-form digital canvas, making automated data extraction difficult. This tool helps them rapidly transcribe and structure messy data.

## Direction
- **The Layout:** A four-pane split-screen. Pane 1 = the **Original Excel Document** (static — never mutated). Pane 2 = the **Cleaned/Interpreted Document** (editable review surface). Pane 3 = the **Standardized Program** (one consolidated, export-ready document built from the interpreted data). Pane 4 (right-most) = the **Program Blocks** visualization (draggable, color-coded room rectangles generated from the standardized doc). Three draggable dividers separate them: `#divider` (Original→Interpreted) carries the interpret arrow, `#divider2` (Interpreted→Standardized) carries the consolidate arrow, and `#divider3` (Standardized→Blocks) carries the generative ✦ star. On load the right region splits evenly — panes 3 and 4 each sit at the shared minimum (`MIN_PANE = 140`), so `#divider3` shows splitting the right-most panel in half. Pane 2 is the only flex-grow pane; the left pane and panes 3/4 carry fixed bases. `#divider` and `#divider2` each resize one fixed pane and let pane 2 absorb the slack (its content curtains via a min-width floor). `#divider3` instead **trades between its two neighbours (panes 3 and 4)** — pane 4 grows by shrinking pane 3, so it stays freely moveable even when pane 2 is pinned to its minimum (otherwise divider3 would be stuck), and both keep `MIN_PANE`. Every divider keeps a stable far-side anchor mid-drag and the four panes stay overflow-proof.
- **The Pipeline:** The user highlights a block of cells on the left canvas, presses `Enter`, and sends that selection through an interpretation pipeline (with safe-guards and user inputs). The cleaned data is then rendered on the right.
- **Two entry points:** There are two ways to start the pipeline. (1) *Highlight to interpret* — draw a precise block boundary (above) and commit it with `Enter`. (2) *Interpret whole sheet* — the `#whole-sheet-btn` floating top-right of the left pane (`interpretWholeSheet`) selects the current sheet's entire used range (`!ref`) as one block and submits it immediately, so a clean sheet needs no manual selection. Both paths feed the exact same Stage A→B→C pipeline; the whole-sheet button just auto-builds the selection rectangle, so the model still does all header/column/grouping work and Stage C still lifts every value by coordinate.
- **Selection model:** A live selection is a **union of rectangles** (`sel = { rects, drag, anchor, additive, united }`), so the boundary can be **irregular and expandable**. A plain click-drag starts a fresh single-rect selection; **Shift-drag** adds another piece, and when that piece touches/overlaps the existing union the two read as **one boundary** (a brief `.unite` glow fires once on contact). `Enter`/`E` commits (banks + queues) the whole irregular selection as one block so the user can draw the next. Geometry lives in `selRects`/`selBounds`/`ptInRects`/`cellInRects`/`rectsTouch`; the accent/dashed outlines are traced per-edge (an edge is drawn wherever the neighbour across it is outside the union), and queued blocks store their `rects` so their irregular outline survives re-render.
- **Data Lineage:** Every piece of data on the right **must maintain its source cell coordinates** (e.g., `"A12"`) for easy reference back to the original sheet.
- when it comes to defining the cleanup/automated pipeline, ALWAYS keep the core project ideas in mind, do not overcomplicate and ensure that each pipeline interpreation feature is beneficial. 

## The interpretation pipeline (selective)
v1 (`../excel-interpreter`) ran on the **whole sheet** and needed auto-layout detection
(region partitioning + a structural row-classifier + a vision pass) that contradicted itself.
v2 deletes all of that: **the user's selection is the table boundary**, so interpretation is
three deterministic stages around a single streamed LLM call (all in `index.html` +
`vite.config.js`):

- **Stage A — Extract** (`buildSelectionPayload`): on `Enter`, the selected union becomes a
  coordinate-tagged payload of cells (value + `coord` + format hints) — only cells inside the
  (possibly irregular) boundary are emitted, so an L-shaped table sends just its real cells, not
  its bounding rectangle. This is the sole source of truth for values.
- **Stage B — Interpret** (`POST /api/interpret` → proxy → Anthropic): a single forced-tool
  call carrying **all** selected blocks at once (the model interprets each independently — the
  prompt forbids mixing them — and emits one result per block). The call is **streamed**: the
  proxy (`streamInterpretation` + `makeBlockCounter`) parses Anthropic's SSE and re-emits
  newline-delimited JSON — a `progress` line per token delta (blocks completed + bytes streamed)
  then a final `result` line — so the browser draws a real, advancing progress bar
  (`showProgress` / `updateProgress`). The static system prompt + tool schema carry a
  `cache_control` breakpoint, so they're served from Anthropic's prompt cache on every later
  re-interpretation. The model decides column meaning (inferred field names), the header row,
  department/zone grouping + ordering, abbreviation spell-outs, and confidence. It returns these
  **only as references** (row-ids and column letters) — it never emits a value.
- **Stage C — Reconcile + render** (`reconcile` / `renderInterpretation`): validate every
  reference against the selection (drop phantoms), check completeness (no dropped/duplicated
  rooms), **lift each value from the original cell by coordinate**, apply expansions as a
  display overlay, and render grouped/ordered tables on the right with per-column + per-row
  confidence, an overall badge, and low-confidence flags (`LOW_CONF = 0.75`).

  **Cell tints:** white = confident, yellow (`conf-warn`, `< LOW_CONF`) = uncertain,
  red (`conf-bad`, `< MID_CONF = 0.5`) = least confident. Every **missing** cell is also red
  (`conf-missing`) and never left white — a cell counts as missing when it is empty *or* holds
  only a dash placeholder (`-`, `–`, `—`, `−`); `isBlankValue`/`isMissingCell` enforce this
  uniformly across render, the column rollups, and column-pruning. The model still emits a
  `gaps` array of `{rid, col}` references (never values, per the invention contract) for blanks
  where a value clearly belongs; `reconcile` validates each (real data row + rendered column +
  the source cell is genuinely blank) into a `rid|col` Set — this no longer changes the color
  (all blanks are red) but upgrades the cell's tooltip to "likely left empty by accident".

**Invention contract:** room and area values are always lifted from real cells by coordinate, so
the LLM cannot invent a room or area. Group labels prefer a backing `label_source` cell; a
model-suggested label with no backing cell is rendered marked `inferred`.

**Editable interpreted panel:** after render the right pane is directly editable — the reconciled
models stay in memory (`currentResults`, each block tagged with a stable `uid`) so edits mutate
the model and re-render just that block (`rerenderBlock` swaps the `.rp-block` outerHTML; handlers
are delegated on `rightEl`, so nothing re-binds). Double-click a value, column title, or group
label to edit it (Enter/blur commits, Escape cancels); hover a row or column header for its `×`
delete handle; `＋ Col` (block head) and `＋ Add row` (under each group) add. The per-column
rollups (`aggregateColumns`) recompute on every re-render, so totals stay live. A typed number
sets the cell's `num` so it sums; a user-edited value is marked `edited` and shown untinted
(authoritative). User-added rows/columns render empty cells neutral (`rp-empty-cell`) rather than
the red missing-tint, which is reserved for genuine gaps in the original data. Group collapse
state is persisted on the model (`g.collapsed`) so targeted re-renders preserve it. Edits are
display-side only — they never touch the original sheet, and re-interpreting rebuilds the models.

**Standardized Program (right-most pane):** the middle panel is for review + correction; once
the user is happy they click the **consolidate arrow on `#divider2`** (`consolidate` /
`#consolidate-btn`, mirroring the interpret arrow) and `renderConsolidated` flattens **every**
interpreted block/sheet into ONE clean, standardized table built from the *interpreted* models
(`buildConsolidated` over `currentResults`) — never the original sheet. The schema is fixed and
export-ready so a downstream tool can consume it: `ID · Department · [Zone] · Room Name · Qty ·
Area (SF) · Total (SF) · [extras]`. `consRole` maps each block's model-inferred snake_case field
to a standardized role (name/qty/area/total/zone/dept/other) — it **tokenizes** the field first
(`net_sf_per_unit` → token `sf` → area) and orders tests so a `total_*` field stays a total and
strong quantity words beat the weak `no/number/unit` fallback. `ID` is a generated per-instance,
per-department key (e.g. `EME-001`). **Quantities are exploded:** a room with qty `N` emits `N`
standardized rows (one physical room each) and gets its own ID; the `Qty` column carries the
per-instance designation `k of N` (`consQtyLabel`) rather than a raw count, so it never reads a
bare number > 1. The `Department` label is repeated on every row (editing any one renames the
group). Both tables use a very subtle even-row zebra for scannability; per-cell tints still paint
over the stripe so confidence/missing colours are never lost. `Area (SF)` is the per-unit area and `Total (SF)` per row equals it (a lump-only total is split
evenly across the N units so the grand total is preserved), so the output is consistent and
plan-ready even when the messy original wasn't. This makes it suitable for
eventual download/export to **Revit or Rhino** to drive a plan — there are working **XLSX/CSV
export** buttons (`exportConsolidated`, via the already-loaded SheetJS). The pane is **two-way
bound**: editing a cell here writes straight back into the interpreted model
(`applyConsolidatedEdit` → same `setCellValue` path → `rerenderBlock`) and any edit in the middle
panel rebuilds this table (`rerenderBlock`/`renderInterpretation` call `renderConsolidated` while
`consolidatedActive`), so the two views never drift while the original on the left stays static.

**Program Blocks (right-most pane):** a generative visualization of the standardized doc. The
**✦ star on `#divider3`** (`#visualize-btn`, mirroring the interpret/consolidate arrows — same
green circle, same `submitPulse` "ready" animation, rides the divider during drags) is **only
live once the standardized doc exists** (`consolidatedActive`); it pulses until first use.
Clicking it opens a small **generate menu** (`openVizMenu`, an anchored `.viz-menu` popup that
closes on outside-click/`Escape`) with three modes: **Generate All** (`visualizeAll` — place every
room, the original behaviour), **Generate Per Department** (a sub-view checklist built from the
standardized table's departments with room counts; `visualizeDepts` places only the checked
departments' rooms), and **Drag to Generate** (`visualizeDragMode` — open an empty canvas, every
row left un-placed/draggable). All three route through `vizPlaceRows(rows, allRows)`, which lays the
chosen rows out in an ordered, grouped, left-aligned stack (`vizStackPositions`) and scales each
width against the *whole* program's max area (so a room reads the same width in any subset). Blocks
are **flat planning rectangles** — square
corners, a uniform 1px department-color border over a light fill of the same color (no rounding,
no accented left bar; reads like a blocking-and-stacking diagram), with a department-color
**legend** in the head. Each block is built from the same `buildConsolidated()` rows the doc uses
(already exploded, so one block = one physical room), **color-coded by department** (`VIZ_PALETTE`,
first-seen order), and its **width encodes the area** so the program reads spatially. Blocks are
**freely draggable** around the `.viz-stage` canvas (`vizDrag`, front via a `z-index` bump) with
**gentle edge snapping** — while dragging, a block's left/right/top/bottom snaps to other blocks'
edges (or the canvas margin) within `SNAP` px and a thin guide line marks the alignment.

**Reshaping a block + the two cross-pane flags (`vizResize`):** **double-click** a block to enter
reshape mode — eight edge/corner handles (`[data-viz-handle]`) and a **lock-area toggle**
(`[data-viz-lock]`) appear, and the body stops being draggable (drag and reshape never fight).
Block sizes are **frozen at spawn** (`visualize` stores each `{w,h}` in `vizPlaced` — width from
area via `vizWidthFor`, height `VIZ_H`) so a resize is fully local: growing one block never reflows
the others through a shifting `maxArea`. Dragging a handle stretches the rectangle:
- **Free stretch** (lock off) changes the footprint, which **trickles upstream**: the new pixel
  area is scaled in proportion to the block's own start size (`newSF = sf0 · newPx/basePx`) into a
  new room area and written into the interpreted model via `setCellValue` (the *same* path as
  editing the Area cell). So **Area (SF) + Total (SF) update in the standardized doc** (Total is
  derived from area in `buildConsolidated`). The room is added to **`vizAreaChanged`**
  (`uid|grp|rid`) and `rerenderBlock` propagates the change through panes A→B→C; the block keeps the
  user's dragged shape and stays in reshape mode for further adjustment.
- **Lock on** (`area-locked`) holds the *pixel area* constant (`lockArea = w·h` captured at grab —
  dragged axis leads, the other follows `A/dim`), so it reshapes the aspect ratio **without
  touching the data** (no `vizAreaChanged`, no green).

`applyVizHighlights` (idempotent, re-run at the end of `renderConsolidated`) paints two flags onto
**both** right panes: **GREEN** (`cons-row-changed` / `rp-row-changed`, a row fill) on every row of
a room in `vizAreaChanged` — the persistent record that a block resize changed its area; and
**BLUE** (`cons-row-active` / `rp-row-active`, a left bar + ring) on the single block currently
being **selected / dragged / edited** (`vizActiveKey`, set by `setActiveBlock` on drag-grab, resize,
double-click, or drop; cleared by `Escape`/clicking the empty canvas). An active+changed row shows
both. `Escape`/empty-canvas click also exits reshape mode. The resized block itself reads as edited
via a dashed border (`viz-changed`). Removing a block (`removeBlock`) clears its blue; the green
(an actual data edit) persists like any cell edit until re-interpret.

**Placement linkage (sheet ⇄ blocks):** every standardized row carries a stable `key`
(`uid|grp|rid|k`, unique per exploded instance) and the set of placed rows lives in
`vizPlaced` (key → `{x, y, w, h, locked?}`). A row that has a block is **greyed out** in the standardized sheet
(`cons-row-placed`); an un-placed row is **draggable** (`cons-row-draggable`, HTML5 DnD) into the
blocks canvas, where dropping it (`rightCEl` drop → sets `vizPlaced` at the drop point) re-greys
it. Each block has a **× remove handle** (`removeBlock`) that deletes it and **un-greys** its row
so the user can drag it back in. `vizPlaced` persists positions, so `syncDerivedPanes` (called
wherever pane A/B re-render) rebuilds the blocks from live data **without disturbing the user's
arrangement** and prunes any block whose row was deleted upstream. `openPaneC` opens the pane to a
comfortable width by reading pane B's *intended* basis (`paneBasisWidth`, stable mid-transition)
and the app width — never the animating flex-grow pane — so the four panes never overflow.

**Negation list (`negation-keywords.js`):** the single, human-editable source of truth for
section labels that must NOT become standalone tables — subtotals, grossing factors, and
departmental net/gross area rollups (e.g. "NSF Subtotal", "Departmental Grossing Factor"). A
"table" on the right is a group, so in Stage C `reconcile` drops any group whose label matches
(`isNegatedLabel`, case/punctuation-insensitive substring match) and lists the skipped sections
in a `suppressed` footnote under the block. The same list is exported into the Stage B system
prompt (`vite.config.js`) so the model avoids grouping those rows in the first place. Edit
`negation-keywords.js` to change which labels are suppressed — it feeds both the model and the
deterministic guard. The browser reads it via `window.NEGATION_KEYWORDS`/`window.isNegatedLabel`
(loaded as a `<script type="module">`, since `index.html`'s main script is classic).

## Conventions
- **Tech Stack:** Vanilla frontend (HTML/JS) in `index.html`. The LLM call goes through a tiny
  local proxy (`vite.config.js`, a Vite dev-server middleware) that holds `ANTHROPIC_API_KEY`
  server-side — so the app must be served via **`npm run dev`** (not opened as a bare file) for
  interpretation to work. Copy `.env.example` → `.env` and add your key. Model:
  `claude-haiku-4-5-20251001` (fast tier — interpretation is structured reference selection, not
  deep reasoning; Stage C's coordinate value-lifting guards accuracy regardless of model).
- **Design Language:** Mimic native Excel closely:
  - Green accent: `#217346`
  - Font: Calibri
  - Features: Sticky headers, click-and-drag cell selection, header-border drag-resizing.

## Workflow
- Prioritize direct commits to `main` (solo WIP repo).