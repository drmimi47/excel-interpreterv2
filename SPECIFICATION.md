# e-interpreter-a-program-app

## Software Specification Document

---

| | |
|---|---|
| **Project** | e-interpreter-a-program-app |
| **Document Type** | Functional & Technical Specification |
| **Version** | 2.0 |
| **Status** | Active Development |
| **Date** | June 30, 2026 |
| **Context** | HDR Internship — Summer 2026 |

---

<div style="page-break-after: always;"></div>

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Introduction](#2-introduction)
   - 2.1 [Overview](#21-overview)
   - 2.2 [Business Objectives](#22-business-objectives)
   - 2.3 [Key Stakeholders](#23-key-stakeholders)
3. [Scope & Phases](#3-scope--phases)
   - 3.1 [In Scope](#31-in-scope)
   - 3.2 [Out of Scope](#32-out-of-scope)
   - 3.3 [Phases](#33-phases)
4. [Functional Requirements](#4-functional-requirements)
   - 4.1 [The Selective Interpretation Pipeline](#41-the-selective-interpretation-pipeline)
   - 4.2 [Selection Model](#42-selection-model)
   - 4.3 [Interpreted Panel (Editable Review)](#43-interpreted-panel-editable-review)
   - 4.4 [Standardized Program](#44-standardized-program)
   - 4.5 [Program Blocks Visualization](#45-program-blocks-visualization)
   - 4.6 [KPU Detection & Healthcare Logic](#46-kpu-detection--healthcare-logic)
   - 4.7 [Departmental Area Summary](#47-departmental-area-summary)
   - 4.8 [Save / Open Project](#48-save--open-project)
   - 4.9 [Export](#49-export)
5. [User Interface Requirements](#5-user-interface-requirements)
   - 5.1 [Main Window — Four-Pane Layout](#51-main-window--four-pane-layout)
   - 5.2 [UI Components](#52-ui-components)
   - 5.3 [Design Language](#53-design-language)
6. [Technical Requirements](#6-technical-requirements)
7. [Implementation Plan](#7-implementation-plan)
8. [Budget & Resource Overview](#8-budget--resource-overview)
9. [Risk Assessment](#9-risk-assessment)

---

<div style="page-break-after: always;"></div>

## 1. Executive Summary

**e-interpreter-a-program-app** is a split-screen web application that transforms messy, free-form Excel spreadsheets into clean, standardized, plan-ready architectural program documents. Its target users — planners, designers, and architects — routinely treat Excel as a digital canvas, producing layouts that defeat conventional automated extraction.

The application's defining concept is **the user's selection IS the table boundary**. Rather than attempting fragile, full-sheet auto-layout detection, the tool lets the user highlight an arbitrary (even irregular, L-shaped) block of cells and pushes only that selection through a three-stage interpretation pipeline. A single streamed LLM call infers structure — column meanings, header rows, department groupings, abbreviation expansions, and confidence — but **never invents data**: every value is lifted back from its original cell by coordinate.

The result flows left-to-right across four panes: the untouched **Original** sheet, an editable **Interpreted** review surface, a consolidated **Standardized Program**, and a generative **Program Blocks** visualization that renders rooms as draggable, color-coded, area-scaled rectangles for blocking-and-stacking planning. The system is healthcare-aware, auto-detecting **Key Planning Units (KPUs)** — the repeatable rooms that drive departmental sizing — and supports export to XLSX/CSV for downstream consumption by Revit or Rhino.

The key innovation is a **trust-preserving pipeline**: the LLM handles only interpretation (reference selection), while deterministic stages guard accuracy through coordinate-based value lifting, reference validation, and confidence surfacing.

---

## 2. Introduction

### 2.1 Overview

Architectural programming begins with data that is rarely clean. Room schedules, area takeoffs, and departmental rollups arrive as Excel files where headers float, abbreviations proliferate, subtotals interleave with data, and tables sprawl across irregular regions. Transcribing this into a structured, standardized program is slow, error-prone manual work.

e-interpreter-a-program-app automates the *transcription and structuring* of this data while keeping a human firmly in the review loop. It is a vanilla-frontend single-page application backed by a thin local proxy that brokers a single LLM call per interpretation. The workflow is a deliberate left-to-right pipeline:

> **Original → Interpreted → Standardized Program → Program Blocks**

Each pane is a stage in refining raw input into a spatial planning artifact.

### 2.2 Business Objectives

| # | Objective | Outcome |
|---|---|---|
| **BO-1** | **Accelerate data transcription** | Reduce hours of manual re-typing of messy room schedules into minutes of selection + review. |
| **BO-2** | **Guarantee data fidelity** | Eliminate transcription errors and LLM hallucination via coordinate-based value lifting — no invented rooms or areas. |
| **BO-3** | **Standardize output** | Produce one fixed-schema, export-ready program document regardless of input messiness. |
| **BO-4** | **Bridge to design tools** | Deliver data consumable by Revit / Rhino to drive a plan; provide early spatial intuition via Program Blocks. |
| **BO-5** | **Encode healthcare expertise** | Make programs driver-based by auto-detecting KPUs and supporting KPU-centric layout. |
| **BO-6** | **Preserve traceability** | Maintain source cell coordinates and confidence on every data point for auditability. |

### 2.3 Key Stakeholders

| Stakeholder | Role / Interest |
|---|---|
| **Planners, designers, architects** | Primary end users — transcribe and structure program data. |
| **Healthcare planning teams** | Beneficiaries of KPU-driven sizing and departmental NSF→DGSF rollups. |
| **HDR (sponsor)** | Internship sponsor; owner of the planning methodology being encoded. |
| **Downstream tooling (Revit / Rhino)** | Consumers of the standardized export. |
| **Development team** | Builds and maintains the application. |

---

<div style="page-break-after: always;"></div>

## 3. Scope & Phases

### 3.1 In Scope

- Import of Excel workbooks (drag-drop or file picker), rendered as a static, faithful original sheet.
- Selection-driven and whole-sheet interpretation through a deterministic A→B→C pipeline.
- Editable interpreted review surface with full inline editing (values, columns, group labels, add/delete).
- Consolidation into a single fixed-schema standardized program with quantity explosion and per-instance area handling.
- Generative Program Blocks visualization with drag, snap, smart-sort packing, zoom, undo/redo, and reshape.
- Healthcare KPU detection and KPU-centric layout modes.
- Departmental Area Summary (NSF → DGSF with editable grossing factors).
- Save/Open of full sessions with zero-API-credit restore.
- XLSX / CSV export of the standardized program.

### 3.2 Out of Scope

- Direct round-trip write-back into the original Excel file (the original is never mutated).
- Native Revit / Rhino plugin (the tool produces export files for them, not live integration).
- Multi-user real-time collaboration / server-side persistence.
- Generation of rooms not present in the source data (no invented programs — the `support`/ratio arrays in KPU rules are reserved, not generative).

### 3.3 Phases

| Phase | Focus | Status |
|---|---|---|
| **Phase 1 — Pipeline Core** | Selection model, A→B→C interpretation, coordinate value lifting, confidence rendering. | ✅ Shipped |
| **Phase 2 — Standardization** | Consolidated fixed-schema program, quantity explosion, two-way binding, export. | ✅ Shipped |
| **Phase 3 — Program Blocks** | Generative area-scaled blocks, drag/snap, smart sort, zoom, undo/redo, reshape, cross-pane linkage. | ✅ Shipped |
| **Phase 4 — Healthcare Intelligence** | KPU detection, KPU-centric layout, departmental NSF→DGSF summary. | ✅ Shipped |
| **Phase 5 — Floorplan Roadmap** | Deeper auto-population and progression toward floorplan-level output. | 🔜 Next |

---

<div style="page-break-after: always;"></div>

## 4. Functional Requirements

### 4.1 The Selective Interpretation Pipeline

The pipeline is the heart of the application: three deterministic stages around a single streamed LLM call.

**Entry points:**
- **FR-1.1 Highlight to interpret** — the user draws a block boundary on the original sheet and commits with `Enter`.
- **FR-1.2 Interpret whole sheet** — a floating button selects the sheet's entire used range and submits immediately.
- Both paths feed the identical Stage A→B→C pipeline.

**Stage A — Extract** (`buildSelectionPayload`)
- **FR-1.3** On commit, the selected union is serialized into a coordinate-tagged payload of cells (value + `coord` + format hints).
- **FR-1.4** Only cells *inside* the (possibly irregular) boundary are emitted — an L-shaped table sends its real cells, not its bounding rectangle.
- This payload is the sole source of truth for values.

**Stage B — Interpret** (`POST /api/interpret` → proxy → Anthropic)
- **FR-1.5** A single forced-tool call carries all selected blocks at once; the model interprets each independently (mixing is forbidden) and emits one result per block.
- **FR-1.6** The call is **streamed** — the proxy parses Anthropic SSE and re-emits newline-delimited JSON (a `progress` line per token delta, then a final `result` line) so the browser draws a real advancing progress bar.
- **FR-1.7** The model decides: column meaning (inferred field names), header row, department/zone grouping + ordering, abbreviation spell-outs, and confidence.
- **FR-1.8** The model returns these **only as references** (row-ids and column letters) — it never emits a value.
- **FR-1.9** The system prompt + tool schema carry a `cache_control` breakpoint for prompt-cache reuse on re-interpretation.

**Stage C — Reconcile + Render** (`reconcile` / `renderInterpretation`)
- **FR-1.10** Validate every reference against the selection (drop phantoms).
- **FR-1.11** Check completeness (no dropped/duplicated rooms).
- **FR-1.12** Lift each value from the original cell by coordinate.
- **FR-1.13** Apply abbreviation expansions as a display overlay.
- **FR-1.14** Render grouped/ordered tables with per-column + per-row confidence, an overall badge, and low-confidence flags (`LOW_CONF = 0.75`).

**Invention Contract (FR-1.15):** Room and area values are always lifted from real cells by coordinate — the LLM cannot invent a room or an area. Group labels prefer a backing `label_source` cell; a model-suggested label with no backing cell is rendered marked `inferred`.

**Confidence & Missing-cell tints (FR-1.16):**

| Tint | Meaning |
|---|---|
| White | Confident |
| Yellow (`conf-warn`, `< 0.75`) | Uncertain |
| Red (`conf-bad`, `< 0.5`) | Least confident |
| Red (`conf-missing`) | Missing — empty or dash-only placeholder (`-`, `–`, `—`, `−`) |

- A `gaps` array of `{rid, col}` references flags blanks where a value clearly belongs; validated gaps upgrade the cell's tooltip to "likely left empty by accident."

**Negation list (FR-1.17):** `negation-keywords.js` is the single human-editable source of truth for section labels that must NOT become standalone tables (subtotals, grossing factors, net/gross rollups). It feeds both the model prompt and the deterministic Stage C guard, which drops matching groups and lists them in a `suppressed` footnote.

### 4.2 Selection Model

- **FR-2.1** A live selection is a **union of rectangles** (`sel = { rects, drag, anchor, additive, united }`), enabling irregular and expandable boundaries.
- **FR-2.2** A plain click-drag starts a fresh single-rect selection.
- **FR-2.3** Shift-drag adds another piece; when it touches/overlaps the union the two read as one boundary (a brief `.unite` glow fires on contact).
- **FR-2.4** `Enter`/`E` commits (banks + queues) the whole irregular selection as one block, then the user can draw the next.
- **FR-2.5** Queued blocks store their `rects` so their irregular outline survives re-render; outlines are traced per-edge.

### 4.3 Interpreted Panel (Editable Review)

- **FR-3.1** The reconciled models stay in memory (`currentResults`, each block tagged with a stable `uid`); edits mutate the model and re-render just that block.
- **FR-3.2** Double-click a value, column title, or group label to edit (Enter/blur commits, Escape cancels).
- **FR-3.3** Hover a row or column header for a `×` delete handle; `＋ Col` and `＋ Add row` add.
- **FR-3.4** Per-column rollups (`aggregateColumns`) recompute on every re-render so totals stay live.
- **FR-3.5** A user-edited value is marked `edited` and shown untinted (authoritative); user-added rows/columns render neutral, not red-missing.
- **FR-3.6** Group collapse state persists on the model (`g.collapsed`).
- **FR-3.7** Edits are display-side only — they never touch the original sheet; re-interpreting rebuilds the models.

### 4.4 Standardized Program

- **FR-4.1** The **consolidate arrow** flattens every interpreted block/sheet into ONE clean table built from the *interpreted* models (`buildConsolidated`), never the original sheet.
- **FR-4.2** Fixed export-ready schema: `ID · Department · [Zone] · Room Name · Qty · Area (SF) · Total (SF) · [extras]`.
- **FR-4.3** `consRole` maps each model-inferred snake_case field to a standardized role by tokenizing the field first (e.g. `net_sf_per_unit` → `sf` → area).
- **FR-4.4** `ID` is a generated per-instance, per-department key (e.g. `EME-001`).
- **FR-4.5 Quantity explosion** — a room with qty `N` emits `N` standardized rows (one physical room each), each with its own ID; the `Qty` column carries a per-instance `k of N` designation, never a bare count > 1.
- **FR-4.6** `Area (SF)` is per physical room; `Total (SF)` per row equals it; a lump-only total is split evenly across N units to preserve the grand total.
- **FR-4.7 Per-instance area ownership** — a user `Area` edit or block resize sets a `rowAreaOverride` keyed by the full row key (`uid|grp|rid|k`), changing only that row; siblings keep the lifted original. The override never touches the shared interpreted model cell.
- **FR-4.8 Two-way binding** — editing a cell here writes back into the interpreted model; editing the middle panel rebuilds this table while `consolidatedActive`. The original on the left stays static.

### 4.5 Program Blocks Visualization

A generative visualization of the standardized doc — flat planning rectangles for blocking-and-stacking.

- **FR-5.1** The **✦ star** on the Standardized→Blocks divider is live only once the standardized doc exists; it opens a generate menu with modes: **KPUs First**, **Generate All**, **Generate Per Department**, **Drag to Generate**.
- **FR-5.2** All modes route through `vizPlaceRows`, laying rooms out in an ordered, grouped, left-aligned stack; each block's **width encodes its area**, scaled against the whole program's max area so a room reads the same width in any subset.
- **FR-5.3** Blocks are flat rectangles (square corners, 1px department-color border over a light fill), one block per physical room, color-coded by department (`VIZ_PALETTE`), with a department legend in the head.
- **FR-5.4 Drag** — blocks are freely draggable with gentle edge snapping (`SNAP` px) and a thin alignment guide.
- **FR-5.5 Smart Sort** — re-packs placed blocks into a tight floor-plan-like plan: ordering by department → zone → room-family → larger area → name, then packing into double-loaded bands (flush shared walls, two rows per band, corridors between bands) so every block keeps exactly one edge on open canvas and nothing overlaps.
- **FR-5.6 Zoomable canvas** — `−`/`%`/`+` group plus Ctrl/⌘ + wheel; pure CSS `transform: scale` (0.4–2.5), cursor-anchored. Zoom is a view setting, not part of undo history.
- **FR-5.7 Undo / redo** — head buttons and Ctrl+Z / Ctrl+Y / Ctrl+Shift+Z undo critical pane-C actions (generate, move, resize, remove, drag-in, smart sort) via snapshots.
- **FR-5.8 Edge "+" grow** — with a block selected, spacebar toggles four green `+` edge buttons; clicking one pulls the next unplaced row in flush to that edge. Never invents a block — a no-op when all rooms are placed.
- **FR-5.9 Reshape** — double-click for eight handles + a lock-area toggle. Free stretch trickles upstream per-instance (new pixel area scaled and written as a `rowAreaOverride`); lock-on holds pixel area constant, reshaping aspect ratio without touching data.
- **FR-5.10 Cross-pane flags** — a placed row reads as a diagonal hatch in the standardized sheet; **GREEN** marks rows whose area was changed by a block/resize edit; **BLUE** (hover tone `#cce8ff`) marks the block currently moused-over/moved/clicked.
- **FR-5.11 Placement linkage** — every standardized row carries a stable `key` (`uid|grp|rid|k`); `vizPlaced` holds placed rows 1:1. Unplaced rows are draggable into the canvas; each block has a `×` remove handle that un-hatches its row. Positions persist across re-renders without disturbing the user's arrangement.

### 4.6 KPU Detection & Healthcare Logic

- **FR-6.1** KPUs (exam room, ED bay, OR, inpatient bed, imaging room) are auto-detected from room names via whole-word matching against `kpu-rules.js` (so short tokens like `or`/`ct` don't misfire on "corridor"/"function").
- **FR-6.2** KPUs are flagged in both right panes (gold "KPU" chip + gold row edge); `isKpuRoom` is the single source of truth, with an explicit ☆/★ star override winning over auto-detection.
- **FR-6.3** `buildConsolidated` stamps `row.kpu` on every exploded instance so the flag rides through to the blocks.
- **FR-6.4 KPUs First layout** — one cluster per department: KPU rooms pack into a central core, remaining rooms spiral around it (`vizSpiralSlot`), clusters stack down the canvas separated by corridors.
- **FR-6.5 Populate around** — a placed KPU block carries a `⊗` handle that rings its department's still-unplaced rooms around it interactively.
- **FR-6.6** No rooms are ever invented — auto-population only arranges real interpreted rooms.

### 4.7 Departmental Area Summary

- **FR-7.1** The standardized pane leads with a collapsible **NSF → DGSF** rollup — the core healthcare program deliverable.
- **FR-7.2** Per department: sums standardized per-room areas into **NSF**, applies an editable **grossing factor** (`DEFAULT_GROSSING = 1.5`, per-department in `deptMeta`), and shows **DGSF** (NSF × grossing) plus % of building.
- **FR-7.3** Grand totals and a blended building factor are shown; `deptMeta` persists in saved projects.

### 4.8 Save / Open Project

- **FR-8.1 Save** serializes the whole session to a single `*.eipx.json` file: original workbook bytes (base64), interpreted models, `deptMeta`, and all pane-C state (`vizPlaced`, `vizAreaChanged`, `rowAreaOverride`, zoom). Sets survive as `{__set:[...]}`.
- **FR-8.2 Open** restores via `restoreProject` — rebuilds the original sheet from bytes, overlays saved viz/standardized state, then renders.
- **FR-8.3** Reopening costs **no API credits** — the LLM output is reloaded, not recomputed.

### 4.9 Export

- **FR-9.1** Working XLSX and CSV export of the standardized program (`exportConsolidated`, via SheetJS), suitable for downstream Revit / Rhino consumption.

---

<div style="page-break-after: always;"></div>

## 5. User Interface Requirements

### 5.1 Main Window — Four-Pane Layout

A horizontal four-pane split-screen, separated by three draggable dividers, that maps directly onto the pipeline:

```
┌──────────────┬───────────────┬──────────────┬──────────────┐
│   PANE 1     │    PANE 2     │   PANE 3     │   PANE 4     │
│  Original    │  Interpreted  │ Standardized │   Program    │
│  Excel Doc   │   Document    │   Program    │   Blocks     │
│  (static)    │  (editable)   │ (export-ready)│ (draggable)  │
│              │               │              │              │
│         ⟶ │          ⟶  │          ✦  │              │
│      #divider   #divider2      #divider3                   │
└──────────────┴───────────────┴──────────────┴──────────────┘
```

- **UI-1.1** Pane 1 = **Original Excel Document** — static, never mutated.
- **UI-1.2** Pane 2 = **Cleaned/Interpreted Document** — editable review surface (the only flex-grow pane).
- **UI-1.3** Pane 3 = **Standardized Program** — one consolidated, export-ready document.
- **UI-1.4** Pane 4 = **Program Blocks** — draggable, color-coded room rectangles.
- **UI-1.5** Three dividers carry the pipeline actions: `#divider` (interpret arrow), `#divider2` (consolidate arrow), `#divider3` (generative ✦ star).
- **UI-1.6 Cascading push** — dragging any divider grows one side and shrinks the other; once a neighbour bottoms out at `MIN_PANE = 140` the next pane shrinks too, cascading outward. The four widths always sum to a constant pane region, so nothing overflows. On load, panes 3 and 4 split the right region evenly at the shared minimum.

### 5.2 UI Components

| Component | Location | Function |
|---|---|---|
| **Unified pane head** (`.pane-head`) | Every pane, top | Sticky bar: title (`.pane-head-title`) left, action buttons (`.pane-head-tools`) right. |
| **Open / Save / Interpret-sheet** | Original head (`#left-head`) | Project tools + whole-sheet interpretation. |
| **Drop zone** (`#drop`) | Original pane | Drag-drop workbook import. |
| **Interpret arrow** | `#divider` | Commit selection through the pipeline. |
| **Consolidate arrow** (`#consolidate-btn`) | `#divider2` | Flatten interpreted models into the standardized program. |
| **✦ Generate star** (`#visualize-btn`) | `#divider3` | Opens the generate menu (KPUs First / All / Per Dept / Drag). |
| **Export buttons** | Standardized head | XLSX / CSV download. |
| **Smart Sort / Undo / Redo / Zoom** | Program Blocks head (`#viz-head`) | Block-plan tools. |
| **Progress bar** (`showProgress`) | During interpretation | Real streamed progress (blocks completed + bytes). |
| **Confidence badges & tints** | Interpreted + Standardized cells | Per-cell/row/column confidence and missing-data flags. |
| **Departmental Area Summary** | Standardized pane top | Collapsible NSF → DGSF rollup with editable grossing. |

### 5.3 Design Language

Mimic native Excel closely:

- **UI-3.1 Green accent:** `#217346`.
- **UI-3.2 Font:** Calibri.
- **UI-3.3 Features:** sticky headers, click-and-drag cell selection, header-border drag-resizing.
- **UI-3.4 Hover tone:** `#cce8ff` (source-cell flash on interpreted-value hover; reused as the BLUE block-active row flag).
- **UI-3.5 Zebra striping:** very subtle even-row stripe on both right tables; per-cell confidence tints always paint over the stripe.
- **UI-3.6 Unified headers:** every pane wears the same sticky header bar from one shared style set (`.pane-head`, `.pane-btn`, `.pane-btn-ico`); pipeline arrows live on the dividers, not in pane heads.

---

<div style="page-break-after: always;"></div>

## 6. Technical Requirements

| Area | Requirement |
|---|---|
| **TR-1 Architecture** | Single-page vanilla frontend (HTML/JS) in `index.html`; no SPA framework. |
| **TR-2 LLM proxy** | A tiny local proxy (`vite.config.js` Vite dev-server middleware) holds `ANTHROPIC_API_KEY` server-side. The app must be served via `npm run dev` (not opened as a bare file) for interpretation to work. |
| **TR-3 Model** | `claude-haiku-4-5-20251001` (fast tier — interpretation is structured reference selection, not deep reasoning; Stage C coordinate value-lifting guards accuracy regardless of model). |
| **TR-4 Streaming** | Proxy parses Anthropic SSE (`streamInterpretation`, `makeBlockCounter`) and re-emits newline-delimited JSON for a live progress bar. |
| **TR-5 Prompt caching** | Static system prompt + tool schema carry a `cache_control` breakpoint for re-interpretation cache hits. |
| **TR-6 Workbook parsing/export** | SheetJS (already loaded) for reading workbooks and XLSX/CSV export. |
| **TR-7 Configuration modules** | `negation-keywords.js` and `kpu-rules.js` loaded as `<script type="module">` (exposed via `window.*`), since the main script is classic. |
| **TR-8 Data lineage** | Every right-pane data point retains source cell coordinates (e.g. `"A12"`). |
| **TR-9 State model** | `currentResults` (interpreted models, stable `uid`s), `vizPlaced`, `vizAreaChanged`, `rowAreaOverride`, `deptMeta`, zoom — the serializable session. |
| **TR-10 Persistence format** | `*.eipx.json` (base64 workbook bytes + models + viz state); Sets serialized as `{__set:[...]}`. |
| **TR-11 Environment** | As shipped this is a **demo build**: `demo-interpretation.js` replays a saved interpretation, so no API key is required. For live interpretation, a `.env` holding `ANTHROPIC_API_KEY` is read server-side by the Vite proxy; never client-exposed. |
| **TR-12 Layout engine** | Single `mousemove` handler with `pushBoundary` cascading-push logic; widths re-measured at each `mousedown` to stay in sync with maximize / open / resize operations. |

---

## 7. Implementation Plan

| Step | Description | Key Functions / Files |
|---|---|---|
| **1** | Workbook import & static original render | `applyWorkbook`, `#drop`, SheetJS |
| **2** | Selection model (union of rects, irregular) | `selRects`, `selBounds`, `ptInRects`, `rectsTouch` |
| **3** | Stage A extraction | `buildSelectionPayload` |
| **4** | Stage B proxy + streamed LLM call | `vite.config.js`, `streamInterpretation`, `makeBlockCounter` |
| **5** | Stage C reconcile + render | `reconcile`, `renderInterpretation`, `LOW_CONF`/`MID_CONF` |
| **6** | Editable interpreted panel | `currentResults`, `rerenderBlock`, delegated handlers |
| **7** | Consolidation + standardized schema | `buildConsolidated`, `consRole`, `consQtyLabel`, `renderConsolidated` |
| **8** | Two-way binding + export | `applyConsolidatedEdit`, `setCellValue`, `exportConsolidated` |
| **9** | Program Blocks generation + interaction | `vizPlaceRows`, `vizStackPositions`, `vizDrag`, `smartSort`, `vizZoom`, `vizUndo`/`vizRedo`, `vizResize` |
| **10** | KPU detection + healthcare layout | `kpu-rules.js`, `matchKpuRule`, `isKpuRoom`, `visualizeKpusFirst`, `vizSpiralSlot`, `populateAroundKpu` |
| **11** | Departmental Area Summary | `buildDeptSummary`, `deptSummaryHtml`, `deptMeta` |
| **12** | Save/Open session | `saveProject`, `restoreProject` |
| **13** | Negation suppression guard | `negation-keywords.js`, `isNegatedLabel` |

> **Workflow convention:** Prioritize direct commits to `main` (solo WIP repo).

---

## 8. Budget & Resource Overview

| Resource | Detail |
|---|---|
| **Personnel** | Single developer (HDR Summer 2026 internship). |
| **LLM API cost** | Per-interpretation Anthropic Haiku calls (fast tier — chosen partly for cost). Prompt caching reduces re-interpretation cost; **Save/Open restore is zero-credit** by design. |
| **Infrastructure** | Local Vite dev server; no hosting/server costs during development. No database (file-based persistence). |
| **Third-party libraries** | SheetJS (workbook parse/export), Vite (dev server + proxy). |
| **Estimated recurring cost** | Dominated by LLM tokens per interpretation; bounded by selection size (selective, not whole-sheet) and minimized via caching + free reopens. |

**Cost-control design choices:** the selective pipeline sends only highlighted cells (not whole sheets); the fast Haiku tier is used because the task is reference selection, not reasoning; prompt-cache breakpoints cut repeat-call cost; reopening a saved project recomputes nothing.

---

## 9. Risk Assessment

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| **R-1** | **LLM hallucinates rooms/areas** | Medium | High | **Invention contract** — values lifted from cells by coordinate; model emits references only. Hallucination is structurally impossible for data values. |
| **R-2** | **Phantom / duplicate references** | Medium | Medium | Stage C validates every reference against the selection (drops phantoms) and checks completeness (no dropped/duplicated rooms). |
| **R-3** | **Misclassified column meaning / grouping** | Medium | Medium | Per-cell/column/row confidence surfacing + low-confidence flags; fully editable interpreted panel for human correction. |
| **R-4** | **Subtotals/rollups become spurious tables** | Medium | Medium | `negation-keywords.js` guard feeds both the prompt and a deterministic Stage C drop, with a `suppressed` footnote. |
| **R-5** | **KPU keyword false-positives** (`or`, `ct`) | Low | Low | Whole-word matching in `matchKpuRule`; manual ☆/★ override. |
| **R-6** | **API key exposure** | Low | High | Key held server-side in the Vite proxy via `.env`; never shipped to the client. App must run via `npm run dev`. |
| **R-7** | **Irregular/expandable selection geometry bugs** | Medium | Medium | Centralized geometry (`selRects`/`ptInRects`/`rectsTouch`); per-edge outline tracing; stored `rects` survive re-render. |
| **R-8** | **Pane layout overflow on resize** | Low | Medium | Cascading-push handler guarantees the four widths sum to a constant region; widths re-measured at each `mousedown`. |
| **R-9** | **Cross-pane state drift** (B ⇄ C, B ⇄ A) | Medium | Medium | Two-way binding through a single `setCellValue` path; `syncDerivedPanes` rebuilds derived panes from live data; per-instance `rowAreaOverride` keyed by full row key. |
| **R-10** | **Data loss on reload** | Low | High | Full-session `*.eipx.json` save (workbook bytes + models + viz state); zero-credit restore. |
| **R-11** | **LLM API latency / failure** | Medium | Medium | Streamed progress feedback; selective payloads keep calls small; Stage A payload is preserved client-side as source of truth. |

---

*End of specification.*
