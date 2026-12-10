/* D-027 public commercial tariff. Base and cut amounts in thousandths of GEL; sheetRates in sixths of a thousandth of GEL, indexed by sides minus one and coverage (0/1). Material tuple: [width, height, reserved null slot, max sides, stock status, confirmed front-side print test]. Stock and test status do not imply production guarantees. */
const KadrPrintTariff={
  "version": "D-027-2026-12-09",
  "materials": {
    "A4-GL135": [
      210,
      297,
      null,
      1,
      false,
      false
    ],
    "A4-GL120DS": [
      210,
      297,
      null,
      2,
      false,
      false
    ],
    "A4P": [
      210,
      297,
      null,
      1,
      null,
      true
    ],
    "A4HEAVY": [
      210,
      297,
      null,
      2,
      null,
      false
    ],
    "A4-MAT200": [
      210,
      297,
      null,
      2,
      false,
      false
    ],
    "CARD-300": [
      210,
      297,
      null,
      2,
      true,
      false
    ],
    "P10-240-DS": [
      102,
      152,
      null,
      1,
      true,
      false
    ]
  },
  "categories": {
    "POLY-FLY": 5500,
    "POLY-CERT": 8500,
    "POLY-CARD": 7500
  },
  "allowedMaterials": {
    "POLY-CERT": [
      "A4-MAT200",
      "CARD-300",
      "A4HEAVY",
      "A4P"
    ],
    "POLY-FLY": [
      "A4-GL120DS",
      "A4-GL135",
      "A4-MAT200"
    ],
    "POLY-CARD": [
      "A4-MAT200",
      "CARD-300",
      "A4P",
      "A4HEAVY"
    ]
  },
  "margin": 5,
  "bleed": 2,
  "gap": 2,
  "reserve": 105,
  "cutMin": 3000,
  "cutLabor": 0,
  "cutSetup": 2000,
  "cutLineRates": {
    "A4-GL120DS": 80,
    "A4-GL135": 80,
    "A4P": 100,
    "A4HEAVY": 100,
    "A4-MAT200": 100,
    "CARD-300": 120
  },
  "cutBase": 0.1,
  "cutStep": 0.05,
  "cutCap": 0.4,
  "maxQuantity": 500,
  "round": 500,
  "rateScale": 6,
  "sheetRates": {
    "POLY-FLY": {
      "A4-GL135": [
        [
          7360,
          7820
        ]
      ],
      "A4-GL120DS": [
        [
          8648,
          9108
        ],
        [
          13248,
          14168
        ]
      ],
      "A4P": [
        [
          9775,
          10235
        ]
      ],
      "A4HEAVY": [
        [
          11500,
          11960
        ],
        [
          16100,
          17020
        ]
      ],
      "A4-MAT200": [
        [
          13800,
          14260
        ],
        [
          18400,
          19320
        ]
      ],
      "CARD-300": [
        [
          13800,
          14260
        ],
        [
          18400,
          19320
        ]
      ],
      "P10-240-DS": [
        [
          4025,
          4255
        ]
      ]
    },
    "POLY-CERT": {
      "A4-GL135": [
        [
          8320,
          8840
        ]
      ],
      "A4-GL120DS": [
        [
          9776,
          10296
        ],
        [
          14976,
          16016
        ]
      ],
      "A4P": [
        [
          11050,
          11570
        ]
      ],
      "A4HEAVY": [
        [
          13000,
          13520
        ],
        [
          18200,
          19240
        ]
      ],
      "A4-MAT200": [
        [
          15600,
          16120
        ],
        [
          20800,
          21840
        ]
      ],
      "CARD-300": [
        [
          15600,
          16120
        ],
        [
          20800,
          21840
        ]
      ],
      "P10-240-DS": [
        [
          4550,
          4810
        ]
      ]
    },
    "POLY-CARD": {
      "A4-GL135": [
        [
          8320,
          8840
        ]
      ],
      "A4-GL120DS": [
        [
          9776,
          10296
        ],
        [
          14976,
          16016
        ]
      ],
      "A4P": [
        [
          11050,
          11570
        ]
      ],
      "A4HEAVY": [
        [
          13000,
          13520
        ],
        [
          18200,
          19240
        ]
      ],
      "A4-MAT200": [
        [
          15600,
          16120
        ],
        [
          20800,
          21840
        ]
      ],
      "CARD-300": [
        [
          15600,
          16120
        ],
        [
          20800,
          21840
        ]
      ],
      "P10-240-DS": [
        [
          4550,
          4810
        ]
      ]
    }
  }
};
