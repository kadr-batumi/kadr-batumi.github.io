/* D-024. Monetary values are thousandths of GEL; category coefficient, reserve, retained cost fraction and coverage are integer percentages. Material tuples: [sheet width mm, sheet height mm, cost per sheet, max calculation sides, stock status (true/false/null unknown), confirmed front-side print test]. A tested front with unknown stock is a provisional estimate; all other unverified methods are disabled in the client. */
const KadrPrintTariff={
  "version": "D-027-2026-12-09",
  "materials": {
    "A4-GL135": [
      210,
      297,
      120,
      1,
      false,
      false
    ],
    "A4-GL120DS": [
      210,
      297,
      176,
      2,
      false,
      false
    ],
    "A4P": [
      210,
      297,
      225,
      1,
      null,
      true
    ],
    "A4HEAVY": [
      210,
      297,
      300,
      2,
      null,
      false
    ],
    "A4-MAT200": [
      210,
      297,
      400,
      2,
      false,
      false
    ],
    "CARD-300": [
      210,
      297,
      400,
      2,
      true,
      false
    ],
    "P10-240-DS": [
      102,
      152,
      75,
      1,
      true,
      false
    ]
  },
  "categories": {
    "POLY-FLY": [
      5000,
      115
    ],
    "POLY-CERT": [
      8000,
      130
    ],
    "POLY-CARD": [
      7000,
      130
    ]
  },
  "allowedMaterials": {
    "POLY-CERT": ["A4-MAT200","CARD-300","A4HEAVY","A4P"],
    "POLY-FLY": ["A4-GL120DS","A4-GL135","A4-MAT200"],
    "POLY-CARD": ["A4-MAT200","CARD-300","A4P","A4HEAVY"]
  },
  "margin": 5,
  "bleed": 2,
  "gap": 2,
  "reserve": 105,
  "retained": 30,
  "inkA4": 200,
  "ink4R": 100,
  "fill": 110,
  "cutMin": 3000,
  "cutLabor": 0,
  "cutSetup": 2000,
  "cutLineRates": {"A4-GL120DS":80,"A4-GL135":80,"A4P":100,"A4HEAVY":100,"A4-MAT200":100,"CARD-300":120},
  "cutBase": 0.10,
  "cutStep": 0.05,
  "cutCap": 0.40,
  "maxQuantity": 500,
  "pack": 500,
  "round": 500
};
