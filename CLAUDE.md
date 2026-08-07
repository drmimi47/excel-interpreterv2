# CLAUDE.md

## What this is
`e-interpreter-a-program-app` is a split-screen web application tailored for planners, designers, and architects. These users often treat Excel as a free-form digital canvas, making automated data extraction difficult. This tool helps them rapidly transcribe and structure messy data.

## Direction
- **The Layout:** A four-pane split-screen. Pane 1 = the **Original Excel Document** (static — never mutated). Pane 2 = the **Cleaned/Interpreted Document** (editable review surface). Pane 3 = the **Standardized Program** (one consolidated, export-ready document built from the interpreted data). Pane 4 (right-most) = the **Program Blocks** visualization (draggable, color-coded room rectangles generated from the standardized doc). Three draggable dividers separate them: `#divider` (Original→Interpreted) carries the interpret arrow, `#divider2` (Interpreted→Standardized) carries the consolidate arrow, and `#divider3` (Standardized→Blocks) carries the generative ✦ star. On load the right region splits evenly — panes 3 and 4 each sit at the shared minimum (`MIN_PANE = 140`), so `#divider3` shows splitting the right-most panel in half. Pane 2 is the only flex-grow pane; the left pane and panes 3/4 carry fixed bases. **Every divider drags with a cascading "push":** dragging a divider grows the pane on one side and shrinks the pane on the side you drag toward; once that neighbour bottoms out at `MIN_PANE` the *next* pane shrinks too, cascading outward — so e.g. `#divider` can travel all the way across, collapsing panes 2, 3, then 4 to their minimums, instead of stopping at pane 2's minimum. The push works for all three dividers in both directions; pushed neighbours stay where they're shoved (drag their own divider to reopen them). The four pane widths always sum to the constant pane region, so nothing overflows. Implementation: a single `mousemove` handler reads `dragState.w` (the four widths measured at `mousedown`), computes how far the dragged divider's centre (`boundaryX`) is from the pointer, and `pushBoundary` moves that boundary by the delta — absorbing the shift from successive neighbours down to `MIN_PANE`. Only the left pane + panes 3/4 get fixed bases written back (`applyPaneWidths`); pane 2 (flex-grow) fills the remainder, which always equals its computed width. Re-measuring at each `mousedown` keeps this in sync with maximize / `openPane*` / `sizeInterpretedWidth`, which set flex directly.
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
over the stripe so confidence/missing colours are never lost. `Area (SF)` is **per physical room
(per-instance)** and `Total (SF)` per row equals it (a lump-only total is split evenly across the N
units so the grand total is preserved). Because the rows are exploded one-per-room, **each row owns
its own area**: a user `Area`-cell edit (`cons-area` → `setRowArea`) or a program-block resize sets
a `rowAreaOverride` keyed by the full row key (`uid|grp|rid|k`), so editing ONE room changes only
that row — its siblings keep the lifted original. `buildConsolidated` applies the override per
instance (and prunes overrides whose row vanished); the footer grand TOTAL re-sums, so a single
edit updates that row's Area + Total and the summation together. The override never touches the
shared interpreted model cell (pane A keeps the lifted source value), and editing the `Area` cell
also rescales that row's block footprint to match (block ⇄ row stay in agreement). This keeps the
output consistent and plan-ready even when the messy original wasn't. This makes it suitable for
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

**Smart Sort** (`#viz-head` button → `smartSort`, shown once any block is placed) re-packs the
**placed** blocks into a tight, floor-plan-like plan via two ideas:
- **Ordering by a chain of logic** so neighbours make sense: group by **department** (doc order),
  then within it keep same **zone** together, then same **room-family** (`roomTypeKey` strips
  trailing/standalone numbers so "Exam Room 1/2" cluster), then **larger area first**, then name.
  This is what makes each cluster read as a sensible tree of like-with-like rooms.
- **Packing into double-loaded bands**: blocks sit **flush** (shared walls, no white gaps) along a
  row, **two rows stack flush into a band**, and a **corridor** separates bands (wider gap between
  departments). So a block shares walls with its neighbours yet **always keeps exactly one edge on
  open canvas** — the band's outer (top/bottom) edge is its corridor. Nothing overlaps and no block
  is ever fully encircled, but the plan is tight (not every edge shows white).
It only moves the `x/y` in `vizPlaced` (sizes/flags untouched) and re-renders; the user can still
drag afterward.

**Zoomable canvas (`vizZoom`):** the blocks panel behaves like a canvas — a `−` / `%` / `+` group
in the head plus **Ctrl/⌘ + wheel** zoom it (`setVizZoom`/`zoomAt`, clamped `0.4–2.5`; the wheel
anchors the point under the cursor). Zoom is a pure CSS `transform: scale` on `.viz-stage`
(origin `0 0`); a `.viz-stage-wrap` sized to the *scaled* extent makes `#right-pane-c` scroll, and
block drag/resize/drop convert screen deltas to stage units by **dividing by `vizZoom`** so they
track the cursor at any zoom. Zoom is a view setting (not part of undo history; reset by the `%`
button or a new file).

**Undo / redo (`vizUndo`/`vizRedo`):** the `↶`/`↷` head buttons (and **Ctrl+Z / Ctrl+Y /
Ctrl+Shift+Z**, ignored while a cell is being edited) undo the **critical pane-C actions**: generate
(`vizPlaceRows`), move, **resize** (incl. its per-instance area override), remove, drag-in, and
Smart Sort. Each action calls `vizPushHistory()` *before* mutating to bank a `vizSnapshot()` of
`{vizPlaced, vizAreaChanged, rowAreaOverride, vizActiveKey, visualizeActive}`; `vizRestore` reapplies
a snapshot and re-renders panes B+C (so greying/Area/Total all follow). `updateVizToolButtons`
disables the buttons when a stack is empty.

**Edge "+" — grow the plan (`vizPlusKey` / `vizAddAdjacent`):** with a block **selected**, pressing
**spacebar** toggles four clickable green **`+`** buttons at its edges (`setVizPlusMode` flips the
`viz-add` class; the four `[data-viz-plus="n|s|e|w"]` buttons show only then). Clicking one **pulls
the next un-placed standardized row in** as a new block placed **flush to that edge** (aligned to the
selected block, sliding along the edge to avoid overlap), preferring the selected block's department
then any. It **never invents a block**: if every room is already placed, spacebar shows no `+`
(checked via `anyUnplaced` in `renderVisualize` / `vizHasUnplaced`) and a `+` click is a no-op. The
mode persists on the selected block (so you can keep adding from its other edges) until all rooms are
placed, Escape/another selection clears it, and each pull-in is undoable (`vizPushHistory`).

**Reshaping a block + the two cross-pane flags (`vizResize`):** **double-click** a block to enter
reshape mode — eight edge/corner handles (`[data-viz-handle]`) and a **lock-area toggle**
(`[data-viz-lock]`) appear, and the body stops being draggable (drag and reshape never fight).
Block sizes are **frozen at spawn** (`visualize` stores each `{w,h}` in `vizPlaced` — width from
area via `vizWidthFor`, height `VIZ_H`) so a resize is fully local: growing one block never reflows
the others through a shifting `maxArea`. Dragging a handle stretches the rectangle:
- **Free stretch** (lock off) changes the footprint, which **trickles upstream PER-INSTANCE**: the
  new pixel area is scaled in proportion to the block's own start size (`newSF = sf0 · newPx/basePx`)
  and written as a `rowAreaOverride` for that **single** row key (never the shared model cell), so
  only that standardized row changes — siblings keep their area. **Area (SF) + Total (SF) update**
  for that row and the footer grand TOTAL re-sums. The key is added to **`vizAreaChanged`** (full
  `uid|grp|rid|k`); the block keeps the user's dragged shape and stays in reshape mode for more.
- **Lock on** (`area-locked`) holds the *pixel area* constant (`lockArea = w·h` captured at grab —
  dragged axis leads, the other follows `A/dim`), so it reshapes the aspect ratio **without
  touching the data** (no `vizAreaChanged`, no green).

A **placed** row reads as a **diagonal hatch** across the standardized row (`cons-row-placed`, a
background-IMAGE) so it's obvious which rooms are already on the canvas; a placed row that's been
modified keeps the hatch and shows the **green infill underneath** (the green is a background-color,
the hatch a background-image, so they layer). `applyVizHighlights` (idempotent, re-run at the end of
`renderConsolidated`) paints two flags onto **both** right panes: **GREEN** (`cons-row-changed` /
`rp-row-changed`, a row fill) on the exact changed row(s) in `vizAreaChanged` (pane A greens the
source room if any of its instances changed) — the persistent record that a block/area edit changed
that room's area; and
**BLUE** (`cons-row-active` / `rp-row-active`) — a **soft row infill in the interpreter's
hover-cell tone** (`#cce8ff`, the same blue the source cell flashes when you mouse over an
interpreted value), no border/bar — on the block currently being **moused-over, moved, or clicked**.
The blue key is `vizHoverKey || vizActiveKey` (hover wins, so the link tracks the pointer): hovering
any block lights its row, leaving the canvas clears it (`mouseover`/`mouseleave` on `rightCEl`),
while `setActiveBlock` (drag-grab, resize, double-click, drop) keeps it sticky until another
interaction. Blue is declared after green, so hovering a changed row reads blue over its green
infill. `Escape`/empty-canvas click exits reshape mode and deselects. The resized block reads as
edited via a dashed border (`viz-changed`); the green (an actual data edit) persists like any cell
edit until re-interpret. The placed-row **diagonal hatch climbs left-to-right** (`-45deg`).

**Placement linkage (sheet ⇄ blocks):** every standardized row carries a stable `key`
(`uid|grp|rid|k`, unique per exploded instance) and the set of placed rows lives in
`vizPlaced` (key → `{x, y, w, h, locked?}`), one block **per standardized row** (1:1). A row that
has a block reads as a **diagonal hatch** in the standardized sheet (`cons-row-placed`); an
un-placed row is **draggable** (`cons-row-draggable`, HTML5 DnD) into the blocks canvas, where
dropping it (`rightCEl` drop → sets `vizPlaced` at the drop point) re-hatches it. Each block has a
**× remove handle** (`removeBlock`) that deletes it and **un-hatches** its row so the user can drag
it back in. `vizPlaced` persists positions, so `syncDerivedPanes` (called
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

**KPU detection + KPU-centric layout (`kpu-rules.js`):** healthcare programs are *driver-based* —
a department is sized by a few repeatable **Key Planning Units** (exam room, ED bay, OR, inpatient
bed, imaging room). KPUs are **auto-detected** from each room's name (`window.matchKpuRule`, a
**whole-word** match against `kpu-rules.js` `match` keywords, so short tokens like `or`/`ct` don't
misfire on "corridor"/"function") and **flagged** in both right panes — a gold "KPU" chip + gold
row edge in the interpreter (A) and the standardized program (B). `isKpuRoom(model, room)` is the
single source of truth: an explicit boolean override (`room.kpu`, set by the row's ☆/★ star)
wins, else auto-detection. `buildConsolidated` stamps `row.kpu` on every exploded instance so the
flag rides through to the blocks. **No rooms are ever invented** — auto-population only *arranges
the real interpreted rooms*. The `support`/ratio arrays in `kpu-rules.js` are reserved (not used to
generate rooms). Loaded via `window.KPU_RULES`/`window.matchKpuRule` (a `<script type="module">`,
mirroring `negation-keywords.js`). Re-interpreting rebuilds the models and clears manual overrides.

In **Program Blocks (pane C)** the green ✦ Generate menu leads with **"KPUs First"**
(`visualizeKpusFirst`): one cluster per department (doc order) — its KPU rooms pack into a central
**core**, and the department's remaining real rooms **spiral around** that core
(`vizSpiralSlot` rings outward from the core centre, skipping `occupied` rects, so satellites
surround the KPU with no overlaps; clusters stack down the canvas separated by a corridor). Each
placed **KPU block** also carries a `⊗` **"populate around"** handle (`populateAroundKpu`) that
rings *its* department's still-unplaced rooms around that one block — so the user can drop a single
KPU (e.g. via Drag-to-Generate) and fill its program in interactively. KPU blocks read as the
anchors (heavier gold outline + ★). Both paths place only `buildConsolidated()` rows and are
undoable (`vizPushHistory`).

**Departmental Area Summary (`deptSummaryHtml`/`buildDeptSummary`):** the standardized pane (B)
leads with a collapsible NSF → DGSF rollup — the core healthcare program deliverable. Per
department it sums the standardized per-room areas into **NSF**, applies an editable **grossing
factor** (per-department in `deptMeta`, `DEFAULT_GROSSING = 1.5`, edited inline via
`data-edit="dept-gross"`), and shows **DGSF** (= NSF × grossing) plus % of building, with grand
totals (and a blended building factor). `deptMeta` persists in saved projects.

**Save / Open project (no-API reload):** the left pane's `#proj-tools` **Save** button serializes
the whole session — the original workbook bytes (base64, captured in `applyWorkbook`), the
interpreted models (`currentResults`), `deptMeta`, and all pane-C state (`vizPlaced`,
`vizAreaChanged`, `rowAreaOverride`, zoom) — to one `*.eipx.json` file (`saveProject`; a Set such
as `model.gaps` survives as `{__set:[...]}`). **Open** restores it via `restoreProject`
(`applyWorkbook` rebuilds the original sheet from bytes, then the saved viz/standardized state is
overlaid *before* `renderInterpretation` so `syncDerivedPanes` redraws panes B+C in their saved
state) — **reopening costs no API credits** because the LLM output is reloaded, not recomputed.
`applyWorkbook` is the shared "read bytes + reset to clean load" path used by both file-drop and
project restore.

**Demo mode (`demo-interpretation.js` + `tools/build-demo-cache.mjs`):** this ships as a
demonstration build that runs with **no `ANTHROPIC_API_KEY`**. The switch is simply whether
`demo-interpretation.js` loaded (it registers `window.DEMO_INTERPRETATION`); delete that file
or its `<script>` tag and the app reverts to live file-loading + live interpretation with
nothing else to undo. When it is present: (1) whatever file the user picks, `loadFile` opens the
ONE bundled workbook (`MedicalPlanningProgram_ComputationalDesignTeam.xlsx`) via
`loadDemoWorkbook` and a `#demo-modal` notice names the file that was actually opened — the pane
must never claim to show a document it isn't showing; (2) `submitBlocks` replays the baked
Stage-B answer (`interpretFromDemoCache`) instead of POSTing `/api/interpret`, walking the same
progress bar (`replayDemoProgress`).
**Only the LLM round-trip is faked.** The cached answers are real ones captured from the real
model by `node tools/build-demo-cache.mjs` (one call per sheet, through the app's own proxy), and
Stage B answers only in **references** — column letters and 1-based rids, both absolute to the
sheet, never relative to the selection. So Stage C still runs in full: it validates every
reference against the live selection and lifts every value out of the real cell by coordinate,
and the invention contract holds exactly as in the live app. Because references are absolute, a
whole-sheet cached answer serves *any* hand-drawn selection — `sliceDemoResult` narrows it to the
selected rids/columns (dropping groups that keep no rows, so an unselected section never renders
as an empty table or shows up in the `suppressed` footnote). A selection with no schedule rows
reports a message rather than an empty block. Opening a saved `.eipx.json` project still works
normally in demo mode — that path never calls `loadFile`. Re-run the builder only if the demo
workbook, the system prompt, or the tool schema changes.

**Stage A skips valueless cells.** Reading with `cellStyles: true` materializes a stub cell
(`t:'z'`, no `v`/`w`) for every merely *formatted* cell, and a formatted-but-empty region can be
thousands of them — one sheet in the demo workbook is 30,690 stubs around 416 real cells. So
`buildSelectionPayload` drops any cell whose value `isBlankValue`. Stage C treats an absent cell
and a blank cell identically (`isMissingCell`), so this changes only what the model sees: without
it a whole-sheet interpret on the widest sheets overflows the context window outright, and the
noise measurably degrades grouping on the ones that do fit.

## Conventions
- **Tech Stack:** Vanilla frontend (HTML/JS) in `index.html`. The LLM call goes through a tiny
  local proxy (`vite.config.js`, a Vite dev-server middleware) that holds `ANTHROPIC_API_KEY`
  server-side. The app must be served via **`npm run dev`** (not opened as a bare file). As
  shipped there is **no key and none is needed** — see *Demo mode* above. To run live
  interpretation instead, create a `.env` holding `ANTHROPIC_API_KEY=<key>` and remove
  `demo-interpretation.js` (or its `<script>` tag). Model: `claude-haiku-4-5-20251001` (fast tier
  — interpretation is structured reference selection, not deep reasoning; Stage C's coordinate
  value-lifting guards accuracy regardless of model).
- **Design Language:** Mimic native Excel closely:
  - Green accent: `#217346`
  - Font: Calibri
  - Features: Sticky headers, click-and-drag cell selection, header-border drag-resizing.
  - **Unified pane headers:** every pane wears the SAME sticky header bar — the pane title
    (`.pane-head-title`) at the top-left, its action buttons (`.pane-head-tools`) at the
    top-right — built from one shared style set (`.pane-head`, `.pane-btn` text/icon button,
    `.pane-btn-ico` square icon button). Original carries Open/Save/Interpret-sheet (the old
    floating `#proj-tools` + `#whole-sheet-btn` were folded into `#left-head`, and `#drop` now
    starts below it); Interpreted is title-only (every edit there is inline); Standardized
    Program carries XLSX/CSV export; Program Blocks carries Smart Sort + undo/redo + zoom. The
    panes' empty-state messages and pane-A render (`paneHeadAHtml`) all emit this same header, so
    each pane shows its title from first paint. The pipeline arrows (interpret/consolidate/✦)
    stay on the dividers — they mark the flow between panes, not per-pane actions.

## Workflow
- Prioritize direct commits to `main` (solo WIP repo).