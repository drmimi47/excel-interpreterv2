// ===========================================================================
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

export const DEMO_FILE = "MedicalPlanningProgram_ComputationalDesignTeam.xlsx";
export const DEMO_SHEETS = {
 "Typical Bed Unit-32 ": {
  "block_id": "b1",
  "header_row": 8,
  "columns": [
   {
    "col": "C",
    "field": "room_name",
    "confidence": 0.95
   },
   {
    "col": "E",
    "field": "quantity",
    "confidence": 0.98
   },
   {
    "col": "F",
    "field": "nsf_per_room",
    "confidence": 0.97
   },
   {
    "col": "G",
    "field": "total_nsf",
    "confidence": 0.98
   },
   {
    "col": "H",
    "field": "comment",
    "confidence": 0.85
   }
  ],
  "groups": [
   {
    "label": "Public Area",
    "label_source": "A9",
    "grouper": "department",
    "confidence": 0.92,
    "rows": [
     11,
     12,
     13,
     14,
     15
    ]
   },
   {
    "label": "Patient Care",
    "label_source": "A19",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     20,
     21,
     22,
     23,
     24,
     25,
     26,
     27
    ]
   },
   {
    "label": "Patient Care Support",
    "label_source": "A31",
    "grouper": "department",
    "confidence": 0.93,
    "rows": [
     32,
     33,
     34,
     35,
     36,
     37,
     38,
     39,
     40,
     41,
     42,
     43,
     44,
     45,
     46,
     47,
     48,
     49,
     50,
     51,
     52
    ]
   },
   {
    "label": "Staff Support",
    "label_source": "A56",
    "grouper": "department",
    "confidence": 0.94,
    "rows": [
     57,
     58,
     59,
     60
    ]
   },
   {
    "label": "Administrative Support",
    "label_source": "A64",
    "grouper": "department",
    "confidence": 0.92,
    "rows": [
     65,
     66,
     67,
     68
    ]
   },
   {
    "label": "Building Support Per Floor",
    "label_source": "A72",
    "grouper": "department",
    "confidence": 0.9,
    "rows": [
     73,
     74
    ]
   }
  ],
  "expansions": [
   {
    "raw": "Nourish Area",
    "full": "Nourishment Area"
   },
   {
    "raw": "Toilet, Public",
    "full": "Toilet, Public"
   },
   {
    "raw": "Pt Stair",
    "full": "Patient Stair"
   },
   {
    "raw": "POC Lab Alcove",
    "full": "Point of Care Lab Alcove"
   },
   {
    "raw": "I.O.S & A.I.I.",
    "full": "Intake/Output/Stretching & Airborne Infection Isolation"
   }
  ],
  "gaps": [
   {
    "rid": 10,
    "col": "E"
   },
   {
    "rid": 12,
    "col": "C"
   }
  ],
  "row_confidence": [
   {
    "rid": 8,
    "confidence": 1
   },
   {
    "rid": 9,
    "confidence": 0.88
   },
   {
    "rid": 10,
    "confidence": 0.75
   },
   {
    "rid": 11,
    "confidence": 0.98
   },
   {
    "rid": 12,
    "confidence": 0.97
   },
   {
    "rid": 13,
    "confidence": 0.98
   },
   {
    "rid": 14,
    "confidence": 0.97
   },
   {
    "rid": 15,
    "confidence": 0.97
   },
   {
    "rid": 16,
    "confidence": 0.6
   },
   {
    "rid": 17,
    "confidence": 0.55
   },
   {
    "rid": 18,
    "confidence": 0.55
   },
   {
    "rid": 19,
    "confidence": 0.92
   },
   {
    "rid": 20,
    "confidence": 0.98
   },
   {
    "rid": 21,
    "confidence": 0.98
   },
   {
    "rid": 22,
    "confidence": 0.97
   },
   {
    "rid": 23,
    "confidence": 0.97
   },
   {
    "rid": 24,
    "confidence": 0.98
   },
   {
    "rid": 25,
    "confidence": 0.98
   },
   {
    "rid": 26,
    "confidence": 0.98
   },
   {
    "rid": 27,
    "confidence": 0.97
   },
   {
    "rid": 28,
    "confidence": 0.5
   },
   {
    "rid": 29,
    "confidence": 0.5
   },
   {
    "rid": 30,
    "confidence": 0.5
   },
   {
    "rid": 31,
    "confidence": 0.93
   },
   {
    "rid": 32,
    "confidence": 0.98
   },
   {
    "rid": 33,
    "confidence": 0.98
   },
   {
    "rid": 34,
    "confidence": 0.98
   },
   {
    "rid": 35,
    "confidence": 0.98
   },
   {
    "rid": 36,
    "confidence": 0.98
   },
   {
    "rid": 37,
    "confidence": 0.98
   },
   {
    "rid": 38,
    "confidence": 0.98
   },
   {
    "rid": 39,
    "confidence": 0.98
   },
   {
    "rid": 40,
    "confidence": 0.98
   },
   {
    "rid": 41,
    "confidence": 0.98
   },
   {
    "rid": 42,
    "confidence": 0.98
   },
   {
    "rid": 43,
    "confidence": 0.97
   },
   {
    "rid": 44,
    "confidence": 0.98
   },
   {
    "rid": 45,
    "confidence": 0.98
   },
   {
    "rid": 46,
    "confidence": 0.98
   },
   {
    "rid": 47,
    "confidence": 0.98
   },
   {
    "rid": 48,
    "confidence": 0.98
   },
   {
    "rid": 49,
    "confidence": 0.97
   },
   {
    "rid": 50,
    "confidence": 0.97
   },
   {
    "rid": 51,
    "confidence": 0.98
   },
   {
    "rid": 52,
    "confidence": 0.97
   },
   {
    "rid": 53,
    "confidence": 0.5
   },
   {
    "rid": 54,
    "confidence": 0.5
   },
   {
    "rid": 55,
    "confidence": 0.5
   },
   {
    "rid": 56,
    "confidence": 0.93
   },
   {
    "rid": 57,
    "confidence": 0.98
   },
   {
    "rid": 58,
    "confidence": 0.98
   },
   {
    "rid": 59,
    "confidence": 0.98
   },
   {
    "rid": 60,
    "confidence": 0.97
   },
   {
    "rid": 61,
    "confidence": 0.5
   },
   {
    "rid": 62,
    "confidence": 0.5
   },
   {
    "rid": 63,
    "confidence": 0.5
   },
   {
    "rid": 64,
    "confidence": 0.92
   },
   {
    "rid": 65,
    "confidence": 0.98
   },
   {
    "rid": 66,
    "confidence": 0.98
   },
   {
    "rid": 67,
    "confidence": 0.98
   },
   {
    "rid": 68,
    "confidence": 0.98
   },
   {
    "rid": 69,
    "confidence": 0.5
   },
   {
    "rid": 70,
    "confidence": 0.5
   },
   {
    "rid": 71,
    "confidence": 0.5
   },
   {
    "rid": 72,
    "confidence": 0.9
   },
   {
    "rid": 73,
    "confidence": 0.97
   },
   {
    "rid": 74,
    "confidence": 0.97
   },
   {
    "rid": 75,
    "confidence": 0.5
   },
   {
    "rid": 76,
    "confidence": 0.5
   },
   {
    "rid": 77,
    "confidence": 0.5
   }
  ],
  "overall_confidence": 0.88
 },
 "Typical Bed Unit-32 ICU": {
  "block_id": "b1",
  "header_row": 8,
  "columns": [
   {
    "col": "A",
    "field": "department_zone",
    "confidence": 0.95
   },
   {
    "col": "C",
    "field": "room_name",
    "confidence": 0.95
   },
   {
    "col": "D",
    "field": "departmental_value",
    "confidence": 0.7
   },
   {
    "col": "E",
    "field": "quantity",
    "confidence": 0.98
   },
   {
    "col": "F",
    "field": "nsf_per_room",
    "confidence": 0.98
   },
   {
    "col": "G",
    "field": "total_nsf",
    "confidence": 0.98
   },
   {
    "col": "H",
    "field": "comment",
    "confidence": 0.95
   }
  ],
  "groups": [
   {
    "label": "Public Area",
    "label_source": "A9",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     10,
     11,
     12,
     13,
     14,
     15
    ]
   },
   {
    "label": "Patient Care",
    "label_source": "A19",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     20,
     21,
     22,
     23,
     24,
     25,
     26,
     27
    ]
   },
   {
    "label": "Patient Care Support",
    "label_source": "A31",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     32,
     33,
     34,
     35,
     36,
     37,
     38,
     39,
     40,
     41,
     42,
     43,
     44,
     45,
     46,
     47,
     48,
     49,
     50,
     51,
     52
    ]
   },
   {
    "label": "Staff Support",
    "label_source": "A56",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     57,
     58,
     59,
     60,
     61
    ]
   },
   {
    "label": "Administrative Support",
    "label_source": "A65",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     66,
     67,
     68,
     69
    ]
   },
   {
    "label": "Building Support Per Floor",
    "label_source": "A73",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     74,
     75
    ]
   }
  ],
  "expansions": [
   {
    "raw": "Pt Stair",
    "full": "Patient Stair"
   }
  ],
  "gaps": [],
  "row_confidence": [
   {
    "rid": 2,
    "confidence": 0.85
   },
   {
    "rid": 4,
    "confidence": 0.9
   },
   {
    "rid": 5,
    "confidence": 0.9
   },
   {
    "rid": 6,
    "confidence": 0.9
   },
   {
    "rid": 8,
    "confidence": 0.95
   },
   {
    "rid": 9,
    "confidence": 0.95
   },
   {
    "rid": 10,
    "confidence": 0.95
   },
   {
    "rid": 11,
    "confidence": 0.95
   },
   {
    "rid": 12,
    "confidence": 0.95
   },
   {
    "rid": 13,
    "confidence": 0.95
   },
   {
    "rid": 14,
    "confidence": 0.95
   },
   {
    "rid": 15,
    "confidence": 0.95
   },
   {
    "rid": 16,
    "confidence": 0.85
   },
   {
    "rid": 17,
    "confidence": 0.85
   },
   {
    "rid": 18,
    "confidence": 0.85
   },
   {
    "rid": 19,
    "confidence": 0.95
   },
   {
    "rid": 20,
    "confidence": 0.95
   },
   {
    "rid": 21,
    "confidence": 0.95
   },
   {
    "rid": 22,
    "confidence": 0.95
   },
   {
    "rid": 23,
    "confidence": 0.95
   },
   {
    "rid": 24,
    "confidence": 0.95
   },
   {
    "rid": 25,
    "confidence": 0.95
   },
   {
    "rid": 26,
    "confidence": 0.95
   },
   {
    "rid": 27,
    "confidence": 0.95
   },
   {
    "rid": 28,
    "confidence": 0.85
   },
   {
    "rid": 29,
    "confidence": 0.85
   },
   {
    "rid": 30,
    "confidence": 0.85
   },
   {
    "rid": 31,
    "confidence": 0.95
   },
   {
    "rid": 32,
    "confidence": 0.95
   },
   {
    "rid": 33,
    "confidence": 0.95
   },
   {
    "rid": 34,
    "confidence": 0.95
   },
   {
    "rid": 35,
    "confidence": 0.95
   },
   {
    "rid": 36,
    "confidence": 0.95
   },
   {
    "rid": 37,
    "confidence": 0.95
   },
   {
    "rid": 38,
    "confidence": 0.95
   },
   {
    "rid": 39,
    "confidence": 0.95
   },
   {
    "rid": 40,
    "confidence": 0.95
   },
   {
    "rid": 41,
    "confidence": 0.95
   },
   {
    "rid": 42,
    "confidence": 0.95
   },
   {
    "rid": 43,
    "confidence": 0.95
   },
   {
    "rid": 44,
    "confidence": 0.95
   },
   {
    "rid": 45,
    "confidence": 0.95
   },
   {
    "rid": 46,
    "confidence": 0.95
   },
   {
    "rid": 47,
    "confidence": 0.95
   },
   {
    "rid": 48,
    "confidence": 0.95
   },
   {
    "rid": 49,
    "confidence": 0.95
   },
   {
    "rid": 50,
    "confidence": 0.95
   },
   {
    "rid": 51,
    "confidence": 0.95
   },
   {
    "rid": 52,
    "confidence": 0.95
   },
   {
    "rid": 53,
    "confidence": 0.85
   },
   {
    "rid": 54,
    "confidence": 0.85
   },
   {
    "rid": 55,
    "confidence": 0.85
   },
   {
    "rid": 56,
    "confidence": 0.95
   },
   {
    "rid": 57,
    "confidence": 0.95
   },
   {
    "rid": 58,
    "confidence": 0.95
   },
   {
    "rid": 59,
    "confidence": 0.95
   },
   {
    "rid": 60,
    "confidence": 0.95
   },
   {
    "rid": 61,
    "confidence": 0.95
   },
   {
    "rid": 62,
    "confidence": 0.85
   },
   {
    "rid": 63,
    "confidence": 0.85
   },
   {
    "rid": 64,
    "confidence": 0.85
   },
   {
    "rid": 65,
    "confidence": 0.95
   },
   {
    "rid": 66,
    "confidence": 0.95
   },
   {
    "rid": 67,
    "confidence": 0.95
   },
   {
    "rid": 68,
    "confidence": 0.95
   },
   {
    "rid": 69,
    "confidence": 0.95
   },
   {
    "rid": 70,
    "confidence": 0.85
   },
   {
    "rid": 71,
    "confidence": 0.85
   },
   {
    "rid": 72,
    "confidence": 0.85
   },
   {
    "rid": 73,
    "confidence": 0.95
   },
   {
    "rid": 74,
    "confidence": 0.95
   },
   {
    "rid": 75,
    "confidence": 0.95
   },
   {
    "rid": 76,
    "confidence": 0.85
   },
   {
    "rid": 77,
    "confidence": 0.85
   },
   {
    "rid": 78,
    "confidence": 0.85
   }
  ],
  "overall_confidence": 0.92
 },
 "Emergency": {
  "block_id": "b1",
  "header_row": 8,
  "columns": [
   {
    "col": "C",
    "field": "room_name",
    "confidence": 0.95
   },
   {
    "col": "E",
    "field": "quantity",
    "confidence": 0.98
   },
   {
    "col": "F",
    "field": "nsf_per_room",
    "confidence": 0.98
   },
   {
    "col": "G",
    "field": "total_nsf",
    "confidence": 0.98
   },
   {
    "col": "H",
    "field": "comment",
    "confidence": 0.85
   }
  ],
  "groups": [
   {
    "label": "Public Area",
    "label_source": "A9",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     10,
     11,
     12,
     13,
     14,
     15,
     16,
     17,
     18,
     19,
     20,
     21,
     22,
     23
    ]
   },
   {
    "label": "Patient Care",
    "label_source": "A27",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     28,
     29,
     30,
     31,
     32,
     33,
     34,
     35,
     36,
     37,
     38,
     39,
     40,
     41,
     42,
     43,
     44,
     45,
     46
    ]
   },
   {
    "label": "Patient Care Support",
    "label_source": "A50",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     51,
     52,
     53,
     54,
     55,
     56,
     57,
     58,
     59,
     60,
     61,
     62,
     63,
     64,
     65,
     66,
     67,
     68,
     69,
     70,
     71,
     72,
     73,
     74
    ]
   },
   {
    "label": "Staff Support",
    "label_source": "A78",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     79,
     80,
     81,
     82,
     83
    ]
   },
   {
    "label": "Administrative Support",
    "label_source": "A87",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     88,
     89
    ]
   },
   {
    "label": "Building Support Per Floor",
    "label_source": "A93",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     94,
     95
    ]
   }
  ],
  "expansions": [
   {
    "raw": "Pnuematic Tube Station",
    "full": "Pneumatic Tube Station"
   },
   {
    "raw": "Nourishment",
    "full": "Nourishment"
   },
   {
    "raw": "Vent Cleaning ",
    "full": "Ventilation Cleaning"
   },
   {
    "raw": "Break Room ",
    "full": "Break Room"
   },
   {
    "raw": "Medication Room ",
    "full": "Medication Room"
   },
   {
    "raw": "EMS Workroom",
    "full": "EMS Workroom"
   },
   {
    "raw": "Greeter ",
    "full": "Greeter"
   },
   {
    "raw": "Alcove, Wheelchair ",
    "full": "Alcove, Wheelchair"
   }
  ],
  "gaps": [
   {
    "rid": 14,
    "col": "E"
   }
  ],
  "overall_confidence": 0.93,
  "row_confidence": [
   {
    "rid": 8,
    "confidence": 0.99
   },
   {
    "rid": 9,
    "confidence": 0.95
   },
   {
    "rid": 10,
    "confidence": 0.98
   },
   {
    "rid": 11,
    "confidence": 0.98
   },
   {
    "rid": 12,
    "confidence": 0.98
   },
   {
    "rid": 13,
    "confidence": 0.98
   },
   {
    "rid": 14,
    "confidence": 0.7
   },
   {
    "rid": 15,
    "confidence": 0.98
   },
   {
    "rid": 16,
    "confidence": 0.98
   },
   {
    "rid": 17,
    "confidence": 0.98
   },
   {
    "rid": 18,
    "confidence": 0.98
   },
   {
    "rid": 19,
    "confidence": 0.98
   },
   {
    "rid": 20,
    "confidence": 0.98
   },
   {
    "rid": 21,
    "confidence": 0.98
   },
   {
    "rid": 22,
    "confidence": 0.98
   },
   {
    "rid": 23,
    "confidence": 0.98
   },
   {
    "rid": 27,
    "confidence": 0.95
   },
   {
    "rid": 28,
    "confidence": 0.98
   },
   {
    "rid": 29,
    "confidence": 0.98
   },
   {
    "rid": 30,
    "confidence": 0.98
   },
   {
    "rid": 31,
    "confidence": 0.98
   },
   {
    "rid": 32,
    "confidence": 0.98
   },
   {
    "rid": 33,
    "confidence": 0.98
   },
   {
    "rid": 34,
    "confidence": 0.98
   },
   {
    "rid": 35,
    "confidence": 0.98
   },
   {
    "rid": 36,
    "confidence": 0.98
   },
   {
    "rid": 37,
    "confidence": 0.98
   },
   {
    "rid": 38,
    "confidence": 0.98
   },
   {
    "rid": 39,
    "confidence": 0.98
   },
   {
    "rid": 40,
    "confidence": 0.98
   },
   {
    "rid": 41,
    "confidence": 0.98
   },
   {
    "rid": 42,
    "confidence": 0.98
   },
   {
    "rid": 43,
    "confidence": 0.98
   },
   {
    "rid": 44,
    "confidence": 0.98
   },
   {
    "rid": 45,
    "confidence": 0.98
   },
   {
    "rid": 46,
    "confidence": 0.98
   },
   {
    "rid": 50,
    "confidence": 0.95
   },
   {
    "rid": 51,
    "confidence": 0.98
   },
   {
    "rid": 52,
    "confidence": 0.98
   },
   {
    "rid": 53,
    "confidence": 0.98
   },
   {
    "rid": 54,
    "confidence": 0.98
   },
   {
    "rid": 55,
    "confidence": 0.98
   },
   {
    "rid": 56,
    "confidence": 0.98
   },
   {
    "rid": 57,
    "confidence": 0.98
   },
   {
    "rid": 58,
    "confidence": 0.98
   },
   {
    "rid": 59,
    "confidence": 0.98
   },
   {
    "rid": 60,
    "confidence": 0.98
   },
   {
    "rid": 61,
    "confidence": 0.98
   },
   {
    "rid": 62,
    "confidence": 0.98
   },
   {
    "rid": 63,
    "confidence": 0.98
   },
   {
    "rid": 64,
    "confidence": 0.98
   },
   {
    "rid": 65,
    "confidence": 0.98
   },
   {
    "rid": 66,
    "confidence": 0.98
   },
   {
    "rid": 67,
    "confidence": 0.98
   },
   {
    "rid": 68,
    "confidence": 0.98
   },
   {
    "rid": 69,
    "confidence": 0.98
   },
   {
    "rid": 70,
    "confidence": 0.98
   },
   {
    "rid": 71,
    "confidence": 0.98
   },
   {
    "rid": 72,
    "confidence": 0.98
   },
   {
    "rid": 73,
    "confidence": 0.98
   },
   {
    "rid": 74,
    "confidence": 0.98
   },
   {
    "rid": 78,
    "confidence": 0.95
   },
   {
    "rid": 79,
    "confidence": 0.98
   },
   {
    "rid": 80,
    "confidence": 0.98
   },
   {
    "rid": 81,
    "confidence": 0.98
   },
   {
    "rid": 82,
    "confidence": 0.98
   },
   {
    "rid": 83,
    "confidence": 0.98
   },
   {
    "rid": 87,
    "confidence": 0.95
   },
   {
    "rid": 88,
    "confidence": 0.98
   },
   {
    "rid": 89,
    "confidence": 0.98
   },
   {
    "rid": 93,
    "confidence": 0.95
   },
   {
    "rid": 94,
    "confidence": 0.98
   },
   {
    "rid": 95,
    "confidence": 0.98
   }
  ]
 },
 "Imaging-Satellite ED": {
  "block_id": "b1",
  "header_row": 8,
  "columns": [
   {
    "col": "C",
    "field": "room_name",
    "confidence": 0.95
   },
   {
    "col": "E",
    "field": "quantity",
    "confidence": 0.98
   },
   {
    "col": "F",
    "field": "nsf_per_room",
    "confidence": 0.95
   },
   {
    "col": "G",
    "field": "total_nsf",
    "confidence": 0.98
   }
  ],
  "groups": [
   {
    "label": "Public Area",
    "label_source": "A9",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     10,
     11,
     12,
     13,
     14
    ]
   },
   {
    "label": "Patient Care",
    "label_source": "A18",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     19,
     20,
     21,
     22,
     23,
     24,
     25,
     26,
     27,
     28,
     29,
     30,
     31,
     32,
     33,
     34,
     35,
     36,
     37,
     38,
     39
    ]
   },
   {
    "label": "Patient Care Support",
    "label_source": "A43",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     44,
     45,
     46,
     47,
     48,
     49
    ]
   },
   {
    "label": "Staff Support",
    "label_source": "A53",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     54,
     55,
     56
    ]
   },
   {
    "label": "Administrative Support",
    "label_source": "A60",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     61,
     62
    ]
   },
   {
    "label": "Building Support Per Floor",
    "label_source": "A66",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     67,
     68,
     69
    ]
   }
  ],
  "expansions": [],
  "gaps": [],
  "overall_confidence": 0.95
 },
 "CV Center - Imaging": {
  "block_id": "b1",
  "header_row": 8,
  "columns": [
   {
    "col": "C",
    "field": "room_name",
    "confidence": 0.95
   },
   {
    "col": "D",
    "field": "area_value",
    "confidence": 0.85
   },
   {
    "col": "E",
    "field": "quantity",
    "confidence": 0.98
   },
   {
    "col": "F",
    "field": "nsf_per_room",
    "confidence": 0.98
   },
   {
    "col": "G",
    "field": "total_nsf",
    "confidence": 0.98
   },
   {
    "col": "H",
    "field": "comments",
    "confidence": 0.9
   }
  ],
  "groups": [
   {
    "label": "Cardiovascular Center",
    "label_source": null,
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     9,
     18,
     26,
     43,
     50
    ]
   },
   {
    "label": "Public Area",
    "label_source": "A9",
    "grouper": "zone",
    "confidence": 0.95,
    "rows": [
     10,
     11,
     12,
     13,
     14
    ]
   },
   {
    "label": "Patient Care",
    "label_source": "A18",
    "grouper": "zone",
    "confidence": 0.95,
    "rows": [
     19,
     20,
     21,
     22
    ]
   },
   {
    "label": "Patient Care Support",
    "label_source": "A26",
    "grouper": "zone",
    "confidence": 0.95,
    "rows": [
     27,
     28,
     29,
     30,
     31,
     32,
     33,
     34,
     35,
     36,
     37,
     38,
     39
    ]
   },
   {
    "label": "Staff Support",
    "label_source": "A43",
    "grouper": "zone",
    "confidence": 0.95,
    "rows": [
     44,
     45,
     46
    ]
   },
   {
    "label": "Administrative Support",
    "label_source": "A50",
    "grouper": "zone",
    "confidence": 0.95,
    "rows": [
     51
    ]
   }
  ],
  "expansions": [
   {
    "raw": "PFT Room",
    "full": "Pulmonary Function Test Room"
   },
   {
    "raw": "Echo/EKG/Vascular",
    "full": "Echocardiogram/EKG/Vascular"
   },
   {
    "raw": "CV Tech Workroom",
    "full": "Cardiovascular Technician Workroom"
   },
   {
    "raw": "CV Read Room",
    "full": "Cardiovascular Read Room"
   },
   {
    "raw": "Clean Supply ",
    "full": "Clean Supply"
   },
   {
    "raw": "Alcove, Equipment",
    "full": "Alcove, Equipment"
   },
   {
    "raw": "Alcove, Stretcher ",
    "full": "Alcove, Stretcher"
   },
   {
    "raw": "Alcove, Wheelchair ",
    "full": "Alcove, Wheelchair"
   },
   {
    "raw": "Alcove, Crash Cart ",
    "full": "Alcove, Crash Cart"
   },
   {
    "raw": "Break Room ",
    "full": "Break Room"
   },
   {
    "raw": "Staff Toilet",
    "full": "Staff Toilet"
   },
   {
    "raw": "Office-Private",
    "full": "Office-Private"
   }
  ],
  "overall_confidence": 0.93
 },
 "Procedural-11": {
  "block_id": "b1",
  "header_row": 8,
  "columns": [
   {
    "col": "C",
    "field": "room_name",
    "confidence": 0.95
   },
   {
    "col": "E",
    "field": "quantity",
    "confidence": 0.95
   },
   {
    "col": "F",
    "field": "nsf_per_room",
    "confidence": 0.95
   },
   {
    "col": "G",
    "field": "total_nsf",
    "confidence": 0.95
   },
   {
    "col": "H",
    "field": "comment",
    "confidence": 0.9
   }
  ],
  "groups": [
   {
    "label": "Public Area",
    "label_source": "A9",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     10,
     11,
     12,
     13,
     14,
     15
    ]
   },
   {
    "label": "Patient Care",
    "label_source": "A19",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     20,
     21,
     22,
     23,
     24,
     25,
     26,
     27,
     28,
     29,
     30,
     31
    ]
   },
   {
    "label": "Patient Care Support",
    "label_source": "A35",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     36,
     37,
     38,
     39,
     40,
     41,
     42,
     43,
     44,
     45,
     46,
     47,
     48,
     49,
     50,
     51,
     52,
     53,
     54
    ]
   },
   {
    "label": "Staff Support",
    "label_source": "A58",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     59,
     60,
     61,
     62,
     63,
     64,
     65,
     66,
     67,
     68,
     69
    ]
   },
   {
    "label": "Administrative Support",
    "label_source": "A73",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     74,
     75,
     76,
     77
    ]
   },
   {
    "label": "Building Support Per Floor",
    "label_source": "A81",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     82,
     83,
     84
    ]
   }
  ],
  "expansions": [
   {
    "raw": "Nourish",
    "full": "Nourishment"
   },
   {
    "raw": "Cath/EP Lab/IR/Hybrid",
    "full": "Catheterization/Electrophysiology Lab/Interventional Radiology/Hybrid"
   },
   {
    "raw": "Anesthesia Supplies",
    "full": "Anesthesia Supplies"
   },
   {
    "raw": "Sterile Core, OR",
    "full": "Sterile Core, Operating Room"
   },
   {
    "raw": "OR Equipment Storage",
    "full": "Operating Room Equipment Storage"
   },
   {
    "raw": "Hybrid Equipment Storage",
    "full": "Hybrid Equipment Storage"
   },
   {
    "raw": "Soiled Workroom",
    "full": "Soiled Workroom"
   },
   {
    "raw": "Housekeeping Closet",
    "full": "Housekeeping Closet"
   },
   {
    "raw": "Alcove, Warmer",
    "full": "Alcove, Warmer"
   },
   {
    "raw": "Alcove, Case Cart",
    "full": "Alcove, Case Cart"
   },
   {
    "raw": "Alcove, Crash Cart",
    "full": "Alcove, Crash Cart"
   },
   {
    "raw": "Alcove, Equipment",
    "full": "Alcove, Equipment"
   },
   {
    "raw": "Alcove, Radiology Storage",
    "full": "Alcove, Radiology Storage"
   },
   {
    "raw": "Alcove, PPE",
    "full": "Alcove, Personal Protective Equipment"
   },
   {
    "raw": "Med Staff Lounge",
    "full": "Medical Staff Lounge"
   },
   {
    "raw": "Break Room ",
    "full": "Break Room"
   },
   {
    "raw": "Scrub Issue/Return",
    "full": "Scrub Issue/Return"
   },
   {
    "raw": "Staff Lactation",
    "full": "Staff Lactation"
   },
   {
    "raw": "Office-Private",
    "full": "Office-Private"
   },
   {
    "raw": "Office-Shared(3)",
    "full": "Office-Shared (3-person)"
   },
   {
    "raw": "Office-Shared(4)",
    "full": "Office-Shared (4-person)"
   },
   {
    "raw": "Multidisciplinary Team Room",
    "full": "Multidisciplinary Team Room"
   },
   {
    "raw": "Closet, IT (TDR)",
    "full": "Closet, Information Technology (Telecommunications Distribution Room)"
   },
   {
    "raw": "OR Integration, Server",
    "full": "Operating Room Integration, Server"
   },
   {
    "raw": "Closet, Electrical",
    "full": "Closet, Electrical"
   }
  ],
  "gaps": [],
  "overall_confidence": 0.93,
  "row_confidence": [
   {
    "rid": 2,
    "confidence": 1
   },
   {
    "rid": 4,
    "confidence": 1
   },
   {
    "rid": 5,
    "confidence": 1
   },
   {
    "rid": 6,
    "confidence": 1
   },
   {
    "rid": 8,
    "confidence": 1
   },
   {
    "rid": 9,
    "confidence": 1
   },
   {
    "rid": 10,
    "confidence": 0.95
   },
   {
    "rid": 11,
    "confidence": 0.95
   },
   {
    "rid": 12,
    "confidence": 0.95
   },
   {
    "rid": 13,
    "confidence": 0.95
   },
   {
    "rid": 14,
    "confidence": 0.95
   },
   {
    "rid": 15,
    "confidence": 0.95
   },
   {
    "rid": 16,
    "confidence": 1
   },
   {
    "rid": 17,
    "confidence": 1
   },
   {
    "rid": 18,
    "confidence": 1
   },
   {
    "rid": 19,
    "confidence": 1
   },
   {
    "rid": 20,
    "confidence": 0.95
   },
   {
    "rid": 21,
    "confidence": 0.95
   },
   {
    "rid": 22,
    "confidence": 0.95
   },
   {
    "rid": 23,
    "confidence": 0.95
   },
   {
    "rid": 24,
    "confidence": 0.95
   },
   {
    "rid": 25,
    "confidence": 0.95
   },
   {
    "rid": 26,
    "confidence": 0.95
   },
   {
    "rid": 27,
    "confidence": 0.95
   },
   {
    "rid": 28,
    "confidence": 0.95
   },
   {
    "rid": 29,
    "confidence": 0.95
   },
   {
    "rid": 30,
    "confidence": 0.95
   },
   {
    "rid": 31,
    "confidence": 0.95
   },
   {
    "rid": 32,
    "confidence": 1
   },
   {
    "rid": 33,
    "confidence": 1
   },
   {
    "rid": 34,
    "confidence": 1
   },
   {
    "rid": 35,
    "confidence": 1
   },
   {
    "rid": 36,
    "confidence": 0.95
   },
   {
    "rid": 37,
    "confidence": 0.95
   },
   {
    "rid": 38,
    "confidence": 0.95
   },
   {
    "rid": 39,
    "confidence": 0.95
   },
   {
    "rid": 40,
    "confidence": 0.95
   },
   {
    "rid": 41,
    "confidence": 0.95
   },
   {
    "rid": 42,
    "confidence": 0.95
   },
   {
    "rid": 43,
    "confidence": 0.95
   },
   {
    "rid": 44,
    "confidence": 0.95
   },
   {
    "rid": 45,
    "confidence": 0.95
   },
   {
    "rid": 46,
    "confidence": 0.95
   },
   {
    "rid": 47,
    "confidence": 0.95
   },
   {
    "rid": 48,
    "confidence": 0.95
   },
   {
    "rid": 49,
    "confidence": 0.95
   },
   {
    "rid": 50,
    "confidence": 0.95
   },
   {
    "rid": 51,
    "confidence": 0.95
   },
   {
    "rid": 52,
    "confidence": 0.95
   },
   {
    "rid": 53,
    "confidence": 0.95
   },
   {
    "rid": 54,
    "confidence": 0.95
   },
   {
    "rid": 55,
    "confidence": 1
   },
   {
    "rid": 56,
    "confidence": 1
   },
   {
    "rid": 57,
    "confidence": 1
   },
   {
    "rid": 58,
    "confidence": 1
   },
   {
    "rid": 59,
    "confidence": 0.95
   },
   {
    "rid": 60,
    "confidence": 0.95
   },
   {
    "rid": 61,
    "confidence": 0.95
   },
   {
    "rid": 62,
    "confidence": 0.95
   },
   {
    "rid": 63,
    "confidence": 0.95
   },
   {
    "rid": 64,
    "confidence": 0.95
   },
   {
    "rid": 65,
    "confidence": 0.95
   },
   {
    "rid": 66,
    "confidence": 0.95
   },
   {
    "rid": 67,
    "confidence": 0.95
   },
   {
    "rid": 68,
    "confidence": 0.95
   },
   {
    "rid": 69,
    "confidence": 0.95
   },
   {
    "rid": 70,
    "confidence": 1
   },
   {
    "rid": 71,
    "confidence": 1
   },
   {
    "rid": 72,
    "confidence": 1
   },
   {
    "rid": 73,
    "confidence": 1
   },
   {
    "rid": 74,
    "confidence": 0.95
   },
   {
    "rid": 75,
    "confidence": 0.95
   },
   {
    "rid": 76,
    "confidence": 0.95
   },
   {
    "rid": 77,
    "confidence": 0.95
   },
   {
    "rid": 78,
    "confidence": 1
   },
   {
    "rid": 79,
    "confidence": 1
   },
   {
    "rid": 80,
    "confidence": 1
   },
   {
    "rid": 81,
    "confidence": 1
   },
   {
    "rid": 82,
    "confidence": 0.95
   },
   {
    "rid": 83,
    "confidence": 0.95
   },
   {
    "rid": 84,
    "confidence": 0.95
   },
   {
    "rid": 85,
    "confidence": 1
   },
   {
    "rid": 86,
    "confidence": 1
   },
   {
    "rid": 87,
    "confidence": 1
   }
  ]
 },
 "Endo GI-2": {
  "block_id": "b1",
  "header_row": 8,
  "columns": [
   {
    "col": "C",
    "field": "room_name",
    "confidence": 0.95
   },
   {
    "col": "E",
    "field": "quantity",
    "confidence": 0.98
   },
   {
    "col": "F",
    "field": "nsf_per_room",
    "confidence": 0.98
   },
   {
    "col": "G",
    "field": "total_nsf",
    "confidence": 0.98
   }
  ],
  "expansions": [
   {
    "raw": "Nourish Area",
    "full": "Nourishment Area"
   },
   {
    "raw": "Pt Toil",
    "full": "Patient Toilet"
   },
   {
    "raw": "Alcove, Equipment ",
    "full": "Alcove, Equipment"
   },
   {
    "raw": "Break Room ",
    "full": "Break Room"
   },
   {
    "raw": "Alcove, Stretcher",
    "full": "Alcove, Stretcher"
   },
   {
    "raw": "Alcove, Warmer",
    "full": "Alcove, Warmer"
   },
   {
    "raw": "Alcove, C-arm",
    "full": "Alcove, C-arm"
   }
  ],
  "groups": [
   {
    "label": "Public Area",
    "label_source": "A9",
    "grouper": "department",
    "confidence": 0.98,
    "rows": [
     11,
     12,
     13,
     14,
     15
    ]
   },
   {
    "label": "Patient Care",
    "label_source": "A19",
    "grouper": "department",
    "confidence": 0.98,
    "rows": [
     20,
     21,
     22
    ]
   },
   {
    "label": "Patient Care Support",
    "label_source": "A26",
    "grouper": "department",
    "confidence": 0.98,
    "rows": [
     27,
     28,
     29,
     30,
     31,
     32,
     33,
     34,
     35,
     36,
     37,
     38,
     39,
     40,
     41,
     42
    ]
   },
   {
    "label": "Staff Support",
    "label_source": "A46",
    "grouper": "department",
    "confidence": 0.98,
    "rows": [
     47,
     48,
     49,
     50,
     51,
     52
    ]
   },
   {
    "label": "Administrative Support",
    "label_source": "A56",
    "grouper": "department",
    "confidence": 0.98,
    "rows": [
     57
    ]
   }
  ],
  "gaps": [],
  "overall_confidence": 0.96,
  "row_confidence": [
   {
    "rid": 2,
    "confidence": 0.95
   },
   {
    "rid": 4,
    "confidence": 0.85
   },
   {
    "rid": 5,
    "confidence": 0.85
   },
   {
    "rid": 6,
    "confidence": 0.85
   },
   {
    "rid": 8,
    "confidence": 0.99
   },
   {
    "rid": 9,
    "confidence": 0.85
   },
   {
    "rid": 10,
    "confidence": 0.9
   },
   {
    "rid": 11,
    "confidence": 0.98
   },
   {
    "rid": 12,
    "confidence": 0.98
   },
   {
    "rid": 13,
    "confidence": 0.98
   },
   {
    "rid": 14,
    "confidence": 0.98
   },
   {
    "rid": 15,
    "confidence": 0.98
   },
   {
    "rid": 16,
    "confidence": 0.85
   },
   {
    "rid": 17,
    "confidence": 0.85
   },
   {
    "rid": 18,
    "confidence": 0.85
   },
   {
    "rid": 19,
    "confidence": 0.95
   },
   {
    "rid": 20,
    "confidence": 0.98
   },
   {
    "rid": 21,
    "confidence": 0.98
   },
   {
    "rid": 22,
    "confidence": 0.98
   },
   {
    "rid": 23,
    "confidence": 0.85
   },
   {
    "rid": 24,
    "confidence": 0.85
   },
   {
    "rid": 25,
    "confidence": 0.85
   },
   {
    "rid": 26,
    "confidence": 0.95
   },
   {
    "rid": 27,
    "confidence": 0.98
   },
   {
    "rid": 28,
    "confidence": 0.98
   },
   {
    "rid": 29,
    "confidence": 0.98
   },
   {
    "rid": 30,
    "confidence": 0.98
   },
   {
    "rid": 31,
    "confidence": 0.98
   },
   {
    "rid": 32,
    "confidence": 0.98
   },
   {
    "rid": 33,
    "confidence": 0.98
   },
   {
    "rid": 34,
    "confidence": 0.98
   },
   {
    "rid": 35,
    "confidence": 0.98
   },
   {
    "rid": 36,
    "confidence": 0.98
   },
   {
    "rid": 37,
    "confidence": 0.98
   },
   {
    "rid": 38,
    "confidence": 0.98
   },
   {
    "rid": 39,
    "confidence": 0.98
   },
   {
    "rid": 40,
    "confidence": 0.98
   },
   {
    "rid": 41,
    "confidence": 0.98
   },
   {
    "rid": 42,
    "confidence": 0.98
   },
   {
    "rid": 43,
    "confidence": 0.85
   },
   {
    "rid": 44,
    "confidence": 0.85
   },
   {
    "rid": 45,
    "confidence": 0.85
   },
   {
    "rid": 46,
    "confidence": 0.95
   },
   {
    "rid": 47,
    "confidence": 0.98
   },
   {
    "rid": 48,
    "confidence": 0.98
   },
   {
    "rid": 49,
    "confidence": 0.98
   },
   {
    "rid": 50,
    "confidence": 0.98
   },
   {
    "rid": 51,
    "confidence": 0.98
   },
   {
    "rid": 52,
    "confidence": 0.98
   },
   {
    "rid": 53,
    "confidence": 0.85
   },
   {
    "rid": 54,
    "confidence": 0.85
   },
   {
    "rid": 55,
    "confidence": 0.85
   },
   {
    "rid": 56,
    "confidence": 0.95
   },
   {
    "rid": 57,
    "confidence": 0.98
   },
   {
    "rid": 58,
    "confidence": 0.85
   },
   {
    "rid": 59,
    "confidence": 0.85
   },
   {
    "rid": 60,
    "confidence": 0.85
   }
  ]
 },
 "PACUPrepRecov": {
  "block_id": "b1",
  "header_row": 8,
  "columns": [
   {
    "col": "C",
    "field": "room_name",
    "confidence": 0.99
   },
   {
    "col": "E",
    "field": "quantity",
    "confidence": 0.99
   },
   {
    "col": "F",
    "field": "nsf_per_room",
    "confidence": 0.99
   },
   {
    "col": "G",
    "field": "total_nsf",
    "confidence": 0.99
   },
   {
    "col": "H",
    "field": "comment",
    "confidence": 0.95
   }
  ],
  "groups": [
   {
    "label": "Public Area",
    "label_source": "A9",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     10,
     11,
     12,
     13,
     14,
     15
    ]
   },
   {
    "label": "Patient Care",
    "label_source": "A19",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     20,
     21,
     22,
     23,
     24,
     25,
     26,
     27,
     28
    ]
   },
   {
    "label": "Patient Care Support",
    "label_source": "A32",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     33,
     34,
     35,
     36,
     37,
     38,
     39,
     40,
     41,
     42,
     43,
     44,
     45,
     46,
     47,
     48,
     49,
     50,
     51
    ]
   },
   {
    "label": "Staff Support",
    "label_source": "A55",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     56,
     57,
     58,
     59
    ]
   },
   {
    "label": "Administrative Support",
    "label_source": "A63",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     64,
     65,
     66
    ]
   },
   {
    "label": "Building Support Per Floor",
    "label_source": "A70",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     71,
     72
    ]
   }
  ],
  "expansions": [
   {
    "raw": "Nourish Area",
    "full": "Nourishment Area"
   },
   {
    "raw": "Patient Toilet, I.O.S",
    "full": "Patient Toilet, Individual of Size"
   }
  ],
  "overall_confidence": 0.96,
  "row_confidence": [
   {
    "rid": 10,
    "confidence": 0.92
   },
   {
    "rid": 11,
    "confidence": 0.95
   },
   {
    "rid": 12,
    "confidence": 0.95
   },
   {
    "rid": 13,
    "confidence": 0.95
   },
   {
    "rid": 14,
    "confidence": 0.92
   },
   {
    "rid": 15,
    "confidence": 0.95
   },
   {
    "rid": 20,
    "confidence": 0.95
   },
   {
    "rid": 21,
    "confidence": 0.95
   },
   {
    "rid": 22,
    "confidence": 0.92
   },
   {
    "rid": 23,
    "confidence": 0.95
   },
   {
    "rid": 24,
    "confidence": 0.9
   },
   {
    "rid": 25,
    "confidence": 0.95
   },
   {
    "rid": 26,
    "confidence": 0.95
   },
   {
    "rid": 27,
    "confidence": 0.92
   },
   {
    "rid": 28,
    "confidence": 0.92
   },
   {
    "rid": 33,
    "confidence": 0.95
   },
   {
    "rid": 34,
    "confidence": 0.95
   },
   {
    "rid": 35,
    "confidence": 0.95
   },
   {
    "rid": 36,
    "confidence": 0.92
   },
   {
    "rid": 37,
    "confidence": 0.95
   },
   {
    "rid": 38,
    "confidence": 0.95
   },
   {
    "rid": 39,
    "confidence": 0.95
   },
   {
    "rid": 40,
    "confidence": 0.95
   },
   {
    "rid": 41,
    "confidence": 0.95
   },
   {
    "rid": 42,
    "confidence": 0.95
   },
   {
    "rid": 43,
    "confidence": 0.95
   },
   {
    "rid": 44,
    "confidence": 0.95
   },
   {
    "rid": 45,
    "confidence": 0.92
   },
   {
    "rid": 46,
    "confidence": 0.92
   },
   {
    "rid": 47,
    "confidence": 0.92
   },
   {
    "rid": 48,
    "confidence": 0.95
   },
   {
    "rid": 49,
    "confidence": 0.92
   },
   {
    "rid": 50,
    "confidence": 0.92
   },
   {
    "rid": 51,
    "confidence": 0.9
   },
   {
    "rid": 56,
    "confidence": 0.92
   },
   {
    "rid": 57,
    "confidence": 0.95
   },
   {
    "rid": 58,
    "confidence": 0.95
   },
   {
    "rid": 59,
    "confidence": 0.95
   },
   {
    "rid": 64,
    "confidence": 0.92
   },
   {
    "rid": 65,
    "confidence": 0.9
   },
   {
    "rid": 66,
    "confidence": 0.92
   },
   {
    "rid": 71,
    "confidence": 0.92
   },
   {
    "rid": 72,
    "confidence": 0.92
   }
  ]
 },
 "CSPD-NEW 2nd": {
  "block_id": "b1",
  "header_row": 8,
  "columns": [
   {
    "col": "C",
    "field": "room_name",
    "confidence": 0.95
   },
   {
    "col": "E",
    "field": "quantity",
    "confidence": 0.98
   },
   {
    "col": "F",
    "field": "nsf_per_room",
    "confidence": 0.97
   },
   {
    "col": "G",
    "field": "total_nsf",
    "confidence": 0.97
   },
   {
    "col": "H",
    "field": "comment",
    "confidence": 0.85
   }
  ],
  "groups": [
   {
    "label": "Decontamination",
    "label_source": "A9",
    "grouper": "department",
    "confidence": 0.98,
    "rows": [
     10,
     11,
     12,
     13,
     14,
     15,
     16,
     17,
     18,
     19,
     20,
     21,
     22,
     23,
     24
    ]
   },
   {
    "label": "Clean Assembly",
    "label_source": "A28",
    "grouper": "department",
    "confidence": 0.98,
    "rows": [
     29,
     30,
     31,
     32,
     33,
     34,
     35,
     36,
     37
    ]
   },
   {
    "label": "Sterile Stores / Case Cart Staging",
    "label_source": "A41",
    "grouper": "department",
    "confidence": 0.98,
    "rows": [
     42,
     43,
     44
    ]
   },
   {
    "label": "Staff Support",
    "label_source": "A48",
    "grouper": "department",
    "confidence": 0.98,
    "rows": [
     49,
     50,
     51,
     52,
     53,
     54
    ]
   },
   {
    "label": "Administrative Support",
    "label_source": "A58",
    "grouper": "department",
    "confidence": 0.98,
    "rows": [
     59,
     60
    ]
   },
   {
    "label": "Building Support Per Floor",
    "label_source": "A64",
    "grouper": "department",
    "confidence": 0.98,
    "rows": [
     65,
     66
    ]
   }
  ],
  "expansions": [
   {
    "raw": "Ante/PPE",
    "full": "Ante-room / Personal Protective Equipment"
   },
   {
    "raw": "DI Water Room",
    "full": "Deionized Water Room"
   },
   {
    "raw": "Toilet/shower, staff",
    "full": "Toilet/shower, staff"
   }
  ],
  "gaps": [],
  "overall_confidence": 0.96,
  "row_confidence": [
   {
    "rid": 8,
    "confidence": 1
   },
   {
    "rid": 9,
    "confidence": 1
   },
   {
    "rid": 10,
    "confidence": 0.99
   },
   {
    "rid": 11,
    "confidence": 0.99
   },
   {
    "rid": 12,
    "confidence": 0.99
   },
   {
    "rid": 13,
    "confidence": 0.99
   },
   {
    "rid": 14,
    "confidence": 0.99
   },
   {
    "rid": 15,
    "confidence": 0.99
   },
   {
    "rid": 16,
    "confidence": 0.99
   },
   {
    "rid": 17,
    "confidence": 0.99
   },
   {
    "rid": 18,
    "confidence": 0.99
   },
   {
    "rid": 19,
    "confidence": 0.99
   },
   {
    "rid": 20,
    "confidence": 0.99
   },
   {
    "rid": 21,
    "confidence": 0.99
   },
   {
    "rid": 22,
    "confidence": 0.99
   },
   {
    "rid": 23,
    "confidence": 0.99
   },
   {
    "rid": 24,
    "confidence": 0.99
   },
   {
    "rid": 28,
    "confidence": 1
   },
   {
    "rid": 29,
    "confidence": 0.99
   },
   {
    "rid": 30,
    "confidence": 0.99
   },
   {
    "rid": 31,
    "confidence": 0.99
   },
   {
    "rid": 32,
    "confidence": 0.99
   },
   {
    "rid": 33,
    "confidence": 0.99
   },
   {
    "rid": 34,
    "confidence": 0.99
   },
   {
    "rid": 35,
    "confidence": 0.99
   },
   {
    "rid": 36,
    "confidence": 0.99
   },
   {
    "rid": 37,
    "confidence": 0.99
   },
   {
    "rid": 41,
    "confidence": 1
   },
   {
    "rid": 42,
    "confidence": 0.99
   },
   {
    "rid": 43,
    "confidence": 0.99
   },
   {
    "rid": 44,
    "confidence": 0.99
   },
   {
    "rid": 48,
    "confidence": 1
   },
   {
    "rid": 49,
    "confidence": 0.99
   },
   {
    "rid": 50,
    "confidence": 0.99
   },
   {
    "rid": 51,
    "confidence": 0.99
   },
   {
    "rid": 52,
    "confidence": 0.99
   },
   {
    "rid": 53,
    "confidence": 0.99
   },
   {
    "rid": 54,
    "confidence": 0.99
   },
   {
    "rid": 58,
    "confidence": 1
   },
   {
    "rid": 59,
    "confidence": 0.99
   },
   {
    "rid": 60,
    "confidence": 0.99
   },
   {
    "rid": 64,
    "confidence": 1
   },
   {
    "rid": 65,
    "confidence": 0.99
   },
   {
    "rid": 66,
    "confidence": 0.99
   }
  ]
 },
 "Dialysis-Bedside": {
  "block_id": "b1",
  "header_row": 8,
  "columns": [
   {
    "col": "A",
    "field": "area_or_room_name",
    "confidence": 0.9
   },
   {
    "col": "C",
    "field": "room_name",
    "confidence": 0.85
   },
   {
    "col": "D",
    "field": "area_value",
    "confidence": 0.7
   },
   {
    "col": "E",
    "field": "quantity",
    "confidence": 0.95
   },
   {
    "col": "F",
    "field": "nsf_per_room",
    "confidence": 0.95
   },
   {
    "col": "G",
    "field": "total_nsf",
    "confidence": 0.95
   },
   {
    "col": "H",
    "field": "comment",
    "confidence": 0.9
   }
  ],
  "groups": [
   {
    "label": "Bedside Dialysis",
    "label_source": "A2",
    "grouper": "department",
    "confidence": 0.95,
    "rows": []
   },
   {
    "label": "Patient Support",
    "label_source": "A9",
    "grouper": "zone",
    "confidence": 0.85,
    "rows": [
     10,
     11
    ]
   }
  ],
  "expansions": [
   {
    "raw": "NSF/Room",
    "full": "Net Square Feet per Room"
   },
   {
    "raw": "Total NSF",
    "full": "Total Net Square Feet"
   },
   {
    "raw": "DGSF",
    "full": "Departmental Gross Square Feet"
   },
   {
    "raw": "NSF",
    "full": "Net Square Feet"
   }
  ],
  "gaps": [],
  "row_confidence": [
   {
    "rid": 2,
    "confidence": 0.95
   },
   {
    "rid": 4,
    "confidence": 0.8
   },
   {
    "rid": 5,
    "confidence": 0.8
   },
   {
    "rid": 6,
    "confidence": 0.8
   },
   {
    "rid": 8,
    "confidence": 0.95
   },
   {
    "rid": 9,
    "confidence": 0.85
   },
   {
    "rid": 10,
    "confidence": 0.95
   },
   {
    "rid": 11,
    "confidence": 0.95
   },
   {
    "rid": 12,
    "confidence": 0.7
   },
   {
    "rid": 13,
    "confidence": 0.7
   },
   {
    "rid": 14,
    "confidence": 0.7
   }
  ],
  "overall_confidence": 0.87
 },
 "OP Draw": {
  "block_id": "b1",
  "columns": [
   {
    "col": "A",
    "field": "section_title",
    "confidence": 0.95
   },
   {
    "col": "C",
    "field": "room_name",
    "confidence": 0.9
   },
   {
    "col": "D",
    "field": "value",
    "confidence": 0.7
   },
   {
    "col": "E",
    "field": "quantity",
    "confidence": 0.95
   },
   {
    "col": "F",
    "field": "nsf_per_room",
    "confidence": 0.95
   },
   {
    "col": "G",
    "field": "total_nsf",
    "confidence": 0.95
   },
   {
    "col": "H",
    "field": "comment",
    "confidence": 0.9
   }
  ],
  "header_row": 8,
  "groups": [
   {
    "label": "Phlebotomy-OP Draw Lab",
    "label_source": "A9",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     10,
     11,
     12,
     13,
     14,
     15
    ]
   }
  ],
  "gaps": [],
  "expansions": [
   {
    "raw": "Specimen Toilet",
    "full": "Specimen Toilet"
   },
   {
    "raw": "OP",
    "full": "Outpatient"
   }
  ],
  "overall_confidence": 0.92,
  "row_confidence": [
   {
    "rid": 2,
    "confidence": 0.95
   },
   {
    "rid": 4,
    "confidence": 0.85
   },
   {
    "rid": 5,
    "confidence": 0.85
   },
   {
    "rid": 6,
    "confidence": 0.85
   },
   {
    "rid": 8,
    "confidence": 0.95
   },
   {
    "rid": 9,
    "confidence": 0.95
   },
   {
    "rid": 10,
    "confidence": 0.93
   },
   {
    "rid": 11,
    "confidence": 0.93
   },
   {
    "rid": 12,
    "confidence": 0.93
   },
   {
    "rid": 13,
    "confidence": 0.93
   },
   {
    "rid": 14,
    "confidence": 0.93
   },
   {
    "rid": 15,
    "confidence": 0.93
   },
   {
    "rid": 16,
    "confidence": 0.9
   },
   {
    "rid": 17,
    "confidence": 0.9
   },
   {
    "rid": 18,
    "confidence": 0.9
   }
  ]
 },
 "Lab-RENO": {
  "block_id": "b1",
  "header_row": 8,
  "columns": [
   {
    "col": "A",
    "field": "department_or_zone",
    "confidence": 0.95
   },
   {
    "col": "C",
    "field": "room_or_item_name",
    "confidence": 0.95
   },
   {
    "col": "D",
    "field": "department_summary_value",
    "confidence": 0.85
   },
   {
    "col": "E",
    "field": "quantity",
    "confidence": 0.98
   },
   {
    "col": "F",
    "field": "nsf_per_room",
    "confidence": 0.97
   },
   {
    "col": "G",
    "field": "total_nsf",
    "confidence": 0.98
   },
   {
    "col": "H",
    "field": "comment",
    "confidence": 0.9
   }
  ],
  "groups": [
   {
    "label": "CORE LAB",
    "label_source": "A9",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     10,
     11,
     12,
     13,
     14,
     15,
     16,
     17,
     18,
     19
    ]
   },
   {
    "label": "Chemistry",
    "label_source": "A23",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     24,
     25,
     26,
     27,
     28
    ]
   },
   {
    "label": "Hematology",
    "label_source": "A32",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     33,
     34,
     35,
     36,
     37,
     38,
     39
    ]
   },
   {
    "label": "Urinalysis",
    "label_source": "A43",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     44,
     45,
     46,
     47,
     48,
     49
    ]
   },
   {
    "label": "Coagulation",
    "label_source": "A53",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     54,
     55,
     56
    ]
   },
   {
    "label": "Blood Bank",
    "label_source": "A60",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     61,
     62,
     63,
     64,
     65,
     66,
     67,
     68,
     69,
     70,
     71,
     72,
     73,
     74,
     75
    ]
   },
   {
    "label": "Microbiology",
    "label_source": "A79",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     80,
     81,
     82,
     83,
     84,
     85
    ]
   },
   {
    "label": "Miscellaneous",
    "label_source": "A89",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     90,
     91,
     92
    ]
   },
   {
    "label": "Supply/Storage",
    "label_source": "A96",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     97,
     98,
     99,
     100,
     101,
     102,
     103,
     104
    ]
   },
   {
    "label": "Pathology",
    "label_source": "A108",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     109,
     110,
     111,
     112,
     113,
     114,
     115
    ]
   },
   {
    "label": "Staff Support",
    "label_source": "A119",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     120,
     121,
     122,
     123
    ]
   },
   {
    "label": "Administrative Support",
    "label_source": "A127",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     128,
     129,
     130
    ]
   },
   {
    "label": "Building Support Per Floor",
    "label_source": "A134",
    "grouper": "department",
    "confidence": 0.95,
    "rows": [
     135,
     136
    ]
   }
  ],
  "expansions": [
   {
    "raw": "Pt Toil",
    "full": "Patient Toilet"
   },
   {
    "raw": "Nour.",
    "full": "Nourishment"
   },
   {
    "raw": "Hood - Micro",
    "full": "Fume Hood - Microbiology"
   },
   {
    "raw": "Analyzer - Micro",
    "full": "Analyzer - Microbiology"
   },
   {
    "raw": "Workstation - Micro",
    "full": "Workstation - Microbiology"
   },
   {
    "raw": "Microscope - Micro",
    "full": "Microscope - Microbiology"
   },
   {
    "raw": "Workstation - POC",
    "full": "Workstation - Point of Care"
   },
   {
    "raw": "Storage - POC",
    "full": "Storage - Point of Care"
   },
   {
    "raw": "3 door Refrigerator",
    "full": "3-door Refrigerator"
   },
   {
    "raw": "Single door Freezer ",
    "full": "Single-door Freezer"
   },
   {
    "raw": "Toilet, Staff",
    "full": "Toilet, Staff"
   },
   {
    "raw": "RO Water Room",
    "full": "Reverse Osmosis Water Room"
   },
   {
    "raw": "TDR",
    "full": "Telecommunications Distribution Room"
   }
  ],
  "gaps": [
   {
    "rid": 10,
    "col": "C"
   }
  ],
  "row_confidence": [
   {
    "rid": 2,
    "confidence": 0.9
   },
   {
    "rid": 4,
    "confidence": 0.95
   },
   {
    "rid": 5,
    "confidence": 0.95
   },
   {
    "rid": 6,
    "confidence": 0.95
   },
   {
    "rid": 8,
    "confidence": 0.98
   },
   {
    "rid": 9,
    "confidence": 0.95
   },
   {
    "rid": 10,
    "confidence": 0.85
   },
   {
    "rid": 11,
    "confidence": 0.98
   },
   {
    "rid": 12,
    "confidence": 0.98
   },
   {
    "rid": 13,
    "confidence": 0.98
   },
   {
    "rid": 14,
    "confidence": 0.98
   },
   {
    "rid": 15,
    "confidence": 0.98
   },
   {
    "rid": 16,
    "confidence": 0.98
   },
   {
    "rid": 17,
    "confidence": 0.98
   },
   {
    "rid": 18,
    "confidence": 0.98
   },
   {
    "rid": 19,
    "confidence": 0.98
   },
   {
    "rid": 20,
    "confidence": 0.85
   },
   {
    "rid": 21,
    "confidence": 0.85
   },
   {
    "rid": 22,
    "confidence": 0.85
   },
   {
    "rid": 23,
    "confidence": 0.95
   },
   {
    "rid": 24,
    "confidence": 0.98
   },
   {
    "rid": 25,
    "confidence": 0.98
   },
   {
    "rid": 26,
    "confidence": 0.98
   },
   {
    "rid": 27,
    "confidence": 0.98
   },
   {
    "rid": 28,
    "confidence": 0.98
   },
   {
    "rid": 29,
    "confidence": 0.85
   },
   {
    "rid": 30,
    "confidence": 0.85
   },
   {
    "rid": 31,
    "confidence": 0.85
   },
   {
    "rid": 32,
    "confidence": 0.95
   },
   {
    "rid": 33,
    "confidence": 0.98
   },
   {
    "rid": 34,
    "confidence": 0.98
   },
   {
    "rid": 35,
    "confidence": 0.98
   },
   {
    "rid": 36,
    "confidence": 0.98
   },
   {
    "rid": 37,
    "confidence": 0.98
   },
   {
    "rid": 38,
    "confidence": 0.98
   },
   {
    "rid": 39,
    "confidence": 0.98
   },
   {
    "rid": 40,
    "confidence": 0.85
   },
   {
    "rid": 41,
    "confidence": 0.85
   },
   {
    "rid": 42,
    "confidence": 0.85
   },
   {
    "rid": 43,
    "confidence": 0.95
   },
   {
    "rid": 44,
    "confidence": 0.98
   },
   {
    "rid": 45,
    "confidence": 0.98
   },
   {
    "rid": 46,
    "confidence": 0.98
   },
   {
    "rid": 47,
    "confidence": 0.98
   },
   {
    "rid": 48,
    "confidence": 0.98
   },
   {
    "rid": 49,
    "confidence": 0.98
   },
   {
    "rid": 50,
    "confidence": 0.85
   },
   {
    "rid": 51,
    "confidence": 0.85
   },
   {
    "rid": 52,
    "confidence": 0.85
   },
   {
    "rid": 53,
    "confidence": 0.95
   },
   {
    "rid": 54,
    "confidence": 0.98
   },
   {
    "rid": 55,
    "confidence": 0.98
   },
   {
    "rid": 56,
    "confidence": 0.98
   },
   {
    "rid": 57,
    "confidence": 0.85
   },
   {
    "rid": 58,
    "confidence": 0.85
   },
   {
    "rid": 59,
    "confidence": 0.85
   },
   {
    "rid": 60,
    "confidence": 0.95
   },
   {
    "rid": 61,
    "confidence": 0.98
   },
   {
    "rid": 62,
    "confidence": 0.98
   },
   {
    "rid": 63,
    "confidence": 0.98
   },
   {
    "rid": 64,
    "confidence": 0.98
   },
   {
    "rid": 65,
    "confidence": 0.98
   },
   {
    "rid": 66,
    "confidence": 0.98
   },
   {
    "rid": 67,
    "confidence": 0.98
   },
   {
    "rid": 68,
    "confidence": 0.98
   },
   {
    "rid": 69,
    "confidence": 0.98
   },
   {
    "rid": 70,
    "confidence": 0.98
   },
   {
    "rid": 71,
    "confidence": 0.98
   },
   {
    "rid": 72,
    "confidence": 0.98
   },
   {
    "rid": 73,
    "confidence": 0.98
   },
   {
    "rid": 74,
    "confidence": 0.98
   },
   {
    "rid": 75,
    "confidence": 0.98
   },
   {
    "rid": 76,
    "confidence": 0.85
   },
   {
    "rid": 77,
    "confidence": 0.85
   },
   {
    "rid": 78,
    "confidence": 0.85
   },
   {
    "rid": 79,
    "confidence": 0.95
   },
   {
    "rid": 80,
    "confidence": 0.98
   },
   {
    "rid": 81,
    "confidence": 0.98
   },
   {
    "rid": 82,
    "confidence": 0.98
   },
   {
    "rid": 83,
    "confidence": 0.98
   },
   {
    "rid": 84,
    "confidence": 0.98
   },
   {
    "rid": 85,
    "confidence": 0.98
   },
   {
    "rid": 86,
    "confidence": 0.85
   },
   {
    "rid": 87,
    "confidence": 0.85
   },
   {
    "rid": 88,
    "confidence": 0.85
   },
   {
    "rid": 89,
    "confidence": 0.95
   },
   {
    "rid": 90,
    "confidence": 0.98
   },
   {
    "rid": 91,
    "confidence": 0.98
   },
   {
    "rid": 92,
    "confidence": 0.98
   },
   {
    "rid": 93,
    "confidence": 0.85
   },
   {
    "rid": 94,
    "confidence": 0.85
   },
   {
    "rid": 95,
    "confidence": 0.85
   },
   {
    "rid": 96,
    "confidence": 0.95
   },
   {
    "rid": 97,
    "confidence": 0.98
   },
   {
    "rid": 98,
    "confidence": 0.98
   },
   {
    "rid": 99,
    "confidence": 0.98
   },
   {
    "rid": 100,
    "confidence": 0.98
   },
   {
    "rid": 101,
    "confidence": 0.98
   },
   {
    "rid": 102,
    "confidence": 0.98
   },
   {
    "rid": 103,
    "confidence": 0.98
   },
   {
    "rid": 104,
    "confidence": 0.98
   },
   {
    "rid": 105,
    "confidence": 0.85
   },
   {
    "rid": 106,
    "confidence": 0.85
   },
   {
    "rid": 107,
    "confidence": 0.85
   },
   {
    "rid": 108,
    "confidence": 0.95
   },
   {
    "rid": 109,
    "confidence": 0.98
   },
   {
    "rid": 110,
    "confidence": 0.98
   },
   {
    "rid": 111,
    "confidence": 0.98
   },
   {
    "rid": 112,
    "confidence": 0.98
   },
   {
    "rid": 113,
    "confidence": 0.98
   },
   {
    "rid": 114,
    "confidence": 0.98
   },
   {
    "rid": 115,
    "confidence": 0.98
   },
   {
    "rid": 116,
    "confidence": 0.85
   },
   {
    "rid": 117,
    "confidence": 0.85
   },
   {
    "rid": 118,
    "confidence": 0.85
   },
   {
    "rid": 119,
    "confidence": 0.95
   },
   {
    "rid": 120,
    "confidence": 0.98
   },
   {
    "rid": 121,
    "confidence": 0.98
   },
   {
    "rid": 122,
    "confidence": 0.98
   },
   {
    "rid": 123,
    "confidence": 0.98
   },
   {
    "rid": 124,
    "confidence": 0.85
   },
   {
    "rid": 125,
    "confidence": 0.85
   },
   {
    "rid": 126,
    "confidence": 0.85
   },
   {
    "rid": 127,
    "confidence": 0.95
   },
   {
    "rid": 128,
    "confidence": 0.98
   },
   {
    "rid": 129,
    "confidence": 0.98
   },
   {
    "rid": 130,
    "confidence": 0.98
   },
   {
    "rid": 131,
    "confidence": 0.85
   },
   {
    "rid": 132,
    "confidence": 0.85
   },
   {
    "rid": 133,
    "confidence": 0.85
   },
   {
    "rid": 134,
    "confidence": 0.95
   },
   {
    "rid": 135,
    "confidence": 0.98
   },
   {
    "rid": 136,
    "confidence": 0.98
   },
   {
    "rid": 137,
    "confidence": 0.85
   },
   {
    "rid": 138,
    "confidence": 0.85
   },
   {
    "rid": 139,
    "confidence": 0.85
   }
  ],
  "overall_confidence": 0.93
 },
 "Satellite Pharmacy": {
  "block_id": "b1",
  "columns": [
   {
    "col": "A",
    "field": "department_zone",
    "confidence": 0.95
   },
   {
    "col": "C",
    "field": "room_name",
    "confidence": 0.98
   },
   {
    "col": "D",
    "field": "departmental_value",
    "confidence": 0.85
   },
   {
    "col": "E",
    "field": "quantity",
    "confidence": 0.99
   },
   {
    "col": "F",
    "field": "nsf_per_room",
    "confidence": 0.99
   },
   {
    "col": "G",
    "field": "total_nsf",
    "confidence": 0.99
   },
   {
    "col": "H",
    "field": "comment",
    "confidence": 0.75
   }
  ],
  "header_row": 8,
  "groups": [
   {
    "label": "Receiving",
    "label_source": "A9",
    "grouper": "zone",
    "confidence": 0.95,
    "rows": [
     10
    ]
   },
   {
    "label": "Compounding Area",
    "label_source": "A11",
    "grouper": "zone",
    "confidence": 0.95,
    "rows": [
     12,
     13,
     14,
     15
    ]
   },
   {
    "label": "Pharmacy Workroom",
    "label_source": "A16",
    "grouper": "zone",
    "confidence": 0.95,
    "rows": [
     17,
     18,
     19,
     20,
     21,
     22,
     23,
     24,
     25,
     26,
     27,
     28,
     29,
     30
    ]
   }
  ],
  "overall_confidence": 0.94,
  "row_confidence": [
   {
    "rid": 2,
    "confidence": 0.9
   },
   {
    "rid": 4,
    "confidence": 0.85
   },
   {
    "rid": 5,
    "confidence": 0.85
   },
   {
    "rid": 6,
    "confidence": 0.85
   },
   {
    "rid": 8,
    "confidence": 0.99
   },
   {
    "rid": 9,
    "confidence": 0.95
   },
   {
    "rid": 10,
    "confidence": 0.98
   },
   {
    "rid": 11,
    "confidence": 0.95
   },
   {
    "rid": 12,
    "confidence": 0.98
   },
   {
    "rid": 13,
    "confidence": 0.98
   },
   {
    "rid": 14,
    "confidence": 0.98
   },
   {
    "rid": 15,
    "confidence": 0.98
   },
   {
    "rid": 16,
    "confidence": 0.95
   },
   {
    "rid": 17,
    "confidence": 0.98
   },
   {
    "rid": 18,
    "confidence": 0.98
   },
   {
    "rid": 19,
    "confidence": 0.98
   },
   {
    "rid": 20,
    "confidence": 0.98
   },
   {
    "rid": 21,
    "confidence": 0.98
   },
   {
    "rid": 22,
    "confidence": 0.98
   },
   {
    "rid": 23,
    "confidence": 0.98
   },
   {
    "rid": 24,
    "confidence": 0.98
   },
   {
    "rid": 25,
    "confidence": 0.98
   },
   {
    "rid": 26,
    "confidence": 0.98
   },
   {
    "rid": 27,
    "confidence": 0.98
   },
   {
    "rid": 28,
    "confidence": 0.98
   },
   {
    "rid": 29,
    "confidence": 0.98
   },
   {
    "rid": 30,
    "confidence": 0.98
   },
   {
    "rid": 31,
    "confidence": 0.5
   },
   {
    "rid": 32,
    "confidence": 0.5
   },
   {
    "rid": 33,
    "confidence": 0.5
   }
  ]
 }
};

window.DEMO_INTERPRETATION = { file: DEMO_FILE, sheets: DEMO_SHEETS };
