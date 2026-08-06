// ===========================================================================
// kpu-rules.js  —  the single, human-editable library of KPU (Key Planning Unit)
// modules for e-interpreter-a-program-app.
//
// WHAT THIS IS
//   Healthcare departments are not programmed room-by-room; they are DRIVEN by a
//   small number of repeatable functional units — exam rooms, ED treatment bays,
//   operating rooms, inpatient beds, imaging rooms. Set the driver count ("30 ED
//   bays") and the rest of the department — nurse stations, clean/soiled utility,
//   waiting, staff support, toilets — follows as a RATIO of that count.
//
//   ACTIVE USE — KPU DETECTION: the `match` keyword lists below are how the app
//   auto-detects which interpreted rooms are KPUs (window.matchKpuRule, whole-word).
//   Detected KPUs are flagged in both right panes and become the anchors that the
//   "KPUs First" layout arranges the real program rooms around. NO ROOMS ARE INVENTED.
//
//   RESERVED — the `support`/`benchmark` ratio data is NOT used to generate rooms (the
//   app only ever arranges rooms that already exist in the interpreted program). It is
//   kept for future use (benchmark/SF-norm flags, adjacency ordering). Tune `match`
//   to change detection. These numbers are transparent seed defaults, not authority.
//
// RULE SHAPE
//   {
//     key:       short id stored on the room,
//     label:     menu label,
//     match:     name keywords that auto-suggest this KPU for a room,
//     benchmark: typical net SF of ONE KPU (drives the area sanity flag),
//     support: [ each support space, sized one of three ways:
//       { name, area, per }      -> qty = ceil(N / per), each `area` SF
//                                    (1 per `per` KPUs, e.g. 1 nurse station / 8 exam)
//       { name, areaPerUnit }    -> qty = 1, area = areaPerUnit * N
//                                    (a single pooled space that scales, e.g. waiting)
//       { name, area, count }    -> qty = count, each `area` SF (a fixed support count)
//     ]
//   }
//
// HOW TO EDIT
//   Add/remove modules or support lines. `match` is matched case-insensitively as a
//   substring of the room name (so 'exam' matches "Exam Room 1"). Keep ratios in the
//   `per` denominator (rooms-per-support), unit areas in net SF.
// ===========================================================================

export const KPU_RULES = [
  {
    key: 'exam',
    label: 'Primary Care / Clinic Exam Module',
    match: ['exam', 'exam room', 'exam rm', 'clinic exam'],
    benchmark: 120,
    support: [
      { name: 'Nurse / Care Team Station', area: 140, per: 8 },
      { name: 'Team Collaboration', area: 240, per: 12 },
      { name: 'Consult Room', area: 110, per: 6 },
      { name: 'Clean Supply', area: 80, per: 10 },
      { name: 'Soiled Utility', area: 70, per: 10 },
      { name: 'Medication / Med Room', area: 90, per: 12 },
      { name: 'Patient Toilet', area: 55, per: 6 },
      { name: 'Equipment Storage', area: 80, per: 12 },
      { name: 'Waiting', areaPerUnit: 16 },
      { name: 'Staff Toilet', area: 55, per: 16 },
    ],
  },
  {
    key: 'ed_bay',
    label: 'Emergency Department Treatment Bay',
    match: ['ed bay', 'treatment bay', 'treatment room', 'ed treatment', 'exam/treat', 'trauma'],
    benchmark: 160,
    support: [
      { name: 'Nurse Station', area: 180, per: 10 },
      { name: 'Clean Supply', area: 100, per: 12 },
      { name: 'Soiled Utility', area: 80, per: 12 },
      { name: 'Medication Room', area: 100, per: 14 },
      { name: 'Equipment Alcove', area: 60, per: 8 },
      { name: 'Nourishment', area: 90, per: 16 },
      { name: 'Family Consult', area: 110, per: 16 },
      { name: 'Triage', area: 120, per: 12 },
      { name: 'Waiting', areaPerUnit: 22 },
      { name: 'Staff Respite', area: 150, count: 1 },
    ],
  },
  {
    key: 'or',
    label: 'Operating Room Suite',
    match: ['operating room', ' or ', 'or suite', 'surgery', 'surgical suite', 'operating'],
    benchmark: 600,
    support: [
      { name: 'Sterile Core', area: 300, per: 4 },
      { name: 'Scrub Alcove', area: 90, per: 1 },
      { name: 'Clean Supply', area: 160, per: 6 },
      { name: 'Soiled / Decontam', area: 140, per: 6 },
      { name: 'Equipment Storage', area: 200, per: 4 },
      { name: 'Control / Charting', area: 120, per: 4 },
      { name: 'Pre-Op / PACU Bay', area: 120, per: 0.6 },
      { name: 'Anesthesia Workroom', area: 140, per: 6 },
      { name: 'Staff Lockers / Lounge', area: 240, count: 1 },
    ],
  },
  {
    key: 'bed',
    label: 'Inpatient Bed (Med/Surg Unit)',
    match: ['patient room', 'bed', 'inpatient', 'med/surg', 'med surg', 'patient bed', 'pt room'],
    benchmark: 280,
    support: [
      { name: 'Nurse / Team Station', area: 200, per: 12 },
      { name: 'Charting Alcove', area: 60, per: 2 },
      { name: 'Clean Supply', area: 120, per: 16 },
      { name: 'Soiled Utility', area: 100, per: 16 },
      { name: 'Medication Room', area: 110, per: 16 },
      { name: 'Nourishment', area: 100, per: 20 },
      { name: 'Equipment Storage', area: 140, per: 16 },
      { name: 'Clean Linen', area: 80, per: 24 },
      { name: 'Family Lounge', area: 220, per: 24 },
      { name: 'Staff Respite', area: 160, per: 24 },
      { name: 'Consult / Quiet Room', area: 120, per: 24 },
    ],
  },
  {
    key: 'imaging',
    label: 'Imaging / Diagnostic Room',
    match: ['imaging', 'mri', 'ct', 'x-ray', 'xray', 'ultrasound', 'mammography', 'radiography', 'fluoroscopy'],
    benchmark: 400,
    support: [
      { name: 'Control Room', area: 120, per: 1 },
      { name: 'Equipment Room', area: 100, per: 1 },
      { name: 'Patient Prep / Sub-wait', area: 80, per: 2 },
      { name: 'Patient Dressing / Toilet', area: 60, per: 2 },
      { name: 'Reading Room', area: 140, per: 4 },
      { name: 'Clean Supply', area: 80, per: 6 },
      { name: 'Soiled Utility', area: 70, per: 6 },
      { name: 'Waiting', areaPerUnit: 24 },
    ],
  },
];

const RULE_BY_KEY = {};
KPU_RULES.forEach(r => { RULE_BY_KEY[r.key] = r; });

function norm(s) { return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }

// Suggest a KPU module key for a room name — the first rule any of whose `match` keywords
// appears as a WHOLE WORD (or whole phrase) in the name, else null. Word-boundary matching
// (not raw substring) keeps short tokens like "or"/"ct" from misfiring on "corridor"/"function".
export function matchKpuRule(name) {
  const n = ' ' + norm(name) + ' ';
  for (const rule of KPU_RULES) {
    if ((rule.match || []).some(k => { const nk = norm(k); return nk !== '' && n.includes(' ' + nk + ' '); })) return rule.key;
  }
  return null;
}

export function kpuRule(key) { return RULE_BY_KEY[key] || null; }

// Expand a KPU module into its support rooms for a driver count N. Returns
// [{ name, qty, area }] — qty is a real room count, area is per-room net SF. The caller
// turns each into a synthetic standardized room (which then explodes by qty as usual).
export function kpuSupportRooms(key, n) {
  const rule = RULE_BY_KEY[key];
  if (!rule || !(n > 0)) return [];
  const out = [];
  (rule.support || []).forEach(s => {
    let qty, area;
    if (s.areaPerUnit != null) { qty = 1; area = Math.round(s.areaPerUnit * n); }
    else if (s.count != null) { qty = Math.max(1, Math.round(s.count)); area = s.area; }
    else { qty = Math.max(1, Math.ceil(n / (s.per || 1))); area = s.area; }
    if (qty > 0 && area > 0) out.push({ name: s.name, qty: qty, area: area });
  });
  return out;
}

// Browser bridge — index.html is a classic script and reads these off window, exactly
// like negation-keywords.js. In Node the named exports are imported directly.
if (typeof window !== 'undefined') {
  window.KPU_RULES = KPU_RULES;
  window.matchKpuRule = matchKpuRule;
  window.kpuRule = kpuRule;
  window.kpuSupportRooms = kpuSupportRooms;
}
