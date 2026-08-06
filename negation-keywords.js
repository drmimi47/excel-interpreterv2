// ===========================================================================
// negation-keywords.js  —  the single, human-editable list of "not a table"
// labels for e-interpreter-a-program-app.
//
// WHAT THIS IS
//   A planning / architecture sheet is full of summary lines that look like a
//   section header but are really just arithmetic: NSF subtotals, departmental
//   grossing factors, net-to-gross rollups, and so on. When the interpreter
//   turns those into their own table on the right, the result is nonsense — a
//   "table" whose one row is a grossing factor is not a standalone table.
//
//   The phrases below NEGATE table creation. If a section/group label matches
//   one of them, Stage C drops that group instead of rendering it as a table
//   (see `isNegatedLabel` usage in index.html), and the same list is shown to
//   the model so it avoids grouping these rows in the first place
//   (see vite.config.js).
//
// HOW TO EDIT
//   Add or remove plain phrases. Matching is case-insensitive and ignores
//   punctuation and extra whitespace ("D.G.S.F. Subtotal" matches "dgsf
//   subtotal"), and matches a phrase that appears ANYWHERE inside the label
//   ("Total NSF Subtotal" matches "nsf subtotal"). Keep phrases specific
//   enough that they never collide with a real room/department name.
// ===========================================================================

export const NEGATION_KEYWORDS = [
  // --- subtotals (a subtotal is never a standalone table) ---
  'subtotal',
  'nsf subtotal',
  'dgsf subtotal',
  'gsf subtotal',
  'net subtotal',
  'gross subtotal',
  'net square feet subtotal',
  'gross square feet subtotal',

  // --- grossing factors / net-to-gross math ---
  'grossing factor',
  'departmental grossing factor',
  'building grossing factor',
  'net to gross factor',
  'net to gross',

  // --- departmental area rollups ---
  'departmental net sq feet',
  'departmental net square feet',
  'departmental gross sq feet',
  'departmental gross square feet',
  'departmental net area',
  'departmental gross area',

  // --- grand totals / whole-department totals ---
  'grand total',
  'department total',
  'total nsf',
  'total dgsf',
  'total gsf',
];

// Normalize a label or keyword to a canonical form for comparison: lower-case,
// every run of non-alphanumerics collapsed to a single space, trimmed. This is
// what makes "D.G.S.F. Subtotal" and "dgsf subtotal" compare equal.
export function normalizeLabel(s) {
  return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

// True when `label` denotes a subtotal / grossing / summary line and therefore
// should NOT become its own table. A label matches when any keyword appears as
// a substring of its normalized form.
export function isNegatedLabel(label) {
  const n = normalizeLabel(label);
  if (!n) return false;
  return NEGATION_KEYWORDS.some(k => {
    const nk = normalizeLabel(k);
    return nk !== '' && (n === nk || n.includes(nk));
  });
}

// Browser bridge: index.html runs as a classic (non-module) script, so it reads
// these off the global set here. In Node (vite.config.js) `window` is undefined
// and this is skipped — there the named exports above are imported directly.
if (typeof window !== 'undefined') {
  window.NEGATION_KEYWORDS = NEGATION_KEYWORDS;
  window.isNegatedLabel = isNegatedLabel;
}
