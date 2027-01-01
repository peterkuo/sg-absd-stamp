'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "sg-absd-stamp",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "E"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "SG",
    "jurisdiction": "SG",
    "taxYear": 2026,
    "effectiveFrom": "2023-04-27",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Inland Revenue Authority of Singapore (IRAS)",
    "officialUrl": "https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/additional-buyer's-stamp-duty-(absd)",
    "checkedAt": "2026-12-31",
    "timeZone": "Asia/Singapore",
    "sources": [
      "Stamp Duties Act 1929 — IRAS Residential BSD (1%–6%, eff. 2023-02-15) & Non-Residential BSD (1%–5%)",
      "Stamp Duties Act 1929 — IRAS Additional Buyer's Stamp Duty (ABSD, eff. 2023-04-27) & FTA Remissions"
    ],
    "exclusions": [
      "Joint purchases with mixed residency profiles (highest co-buyer ABSD applies unless remission granted)",
      "Matrimonial home remission, Additional Conveyance Duties (ACD), and Seller's Stamp Duty (SSD)"
    ],
    "assumptions": [
      "Purchase price or market value (higher of the two) entered as whole SGD; IRAS rounds duty down to nearest whole SGD (min S$1 when dutiable value > 0)",
      "US, Icelandic, Liechtenstein, Norwegian, and Swiss nationals/PRs under FTAs select Citizen (SC) profile"
    ]
  },
  "ruleSets": [
    {
      "id": "sg-iras-stamp-2023-2026",
      "from": "2023-04-27",
      "toExclusive": "2027-01-01",
      "paramsRef": "sg2026"
    }
  ],
  "format": {
    "currency": "SGD",
    "moneyDigits": 0,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "FLOOR"
  },
  "inputs": [
    {
      "id": "propertyPriceSgd",
      "type": "money",
      "min": "10000",
      "max": "50000000",
      "default": "1500000",
      "allowGrouping": true,
      "signed": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "propertyType",
      "type": "enum",
      "options": [
        "residential",
        "non-residential"
      ],
      "default": "residential",
      "privacy": "public",
      "required": true
    },
    {
      "id": "buyerProfile",
      "type": "enum",
      "options": [
        "sc",
        "pr",
        "foreigner",
        "entity"
      ],
      "default": "sc",
      "privacy": "public",
      "required": true
    },
    {
      "id": "existingPropertiesCount",
      "type": "integer",
      "min": "0",
      "max": "10",
      "default": "0",
      "allowGrouping": false,
      "signed": false,
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "sg2026": {
      "minPriceSgd": "10000",
      "maxPriceSgd": "50000000",
      "minDutySgd": "1",
      "rateDenomBps": "10000",
      "residentialBsdTiers": [
        {
          "upTo": "180000",
          "rateNum": "100"
        },
        {
          "upTo": "360000",
          "rateNum": "200"
        },
        {
          "upTo": "1000000",
          "rateNum": "300"
        },
        {
          "upTo": "1500000",
          "rateNum": "400"
        },
        {
          "upTo": "3000000",
          "rateNum": "500"
        },
        {
          "upTo": null,
          "rateNum": "600"
        }
      ],
      "nonResidentialBsdTiers": [
        {
          "upTo": "180000",
          "rateNum": "100"
        },
        {
          "upTo": "360000",
          "rateNum": "200"
        },
        {
          "upTo": "1000000",
          "rateNum": "300"
        },
        {
          "upTo": "1500000",
          "rateNum": "400"
        },
        {
          "upTo": null,
          "rateNum": "500"
        }
      ],
      "absdScFirstBps": "0",
      "absdScSecondBps": "2000",
      "absdScThirdPlusBps": "3000",
      "absdPrFirstBps": "500",
      "absdPrSecondBps": "3000",
      "absdPrThirdPlusBps": "3500",
      "absdForeignerBps": "6000",
      "absdEntityBps": "6500"
    }
  },
  "nodes": [
    {
      "id": "checkedPrice",
      "op": "round.clamp",
      "args": [
        "$in.propertyPriceSgd"
      ],
      "hardMin": "$p.minPriceSgd",
      "hardMax": "$p.maxPriceSgd",
      "errorField": "propertyPriceSgd"
    },
    {
      "id": "checkedExistingCount",
      "op": "round.clamp",
      "args": [
        "$in.existingPropertiesCount"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": {
        "int": "10"
      },
      "errorField": "existingPropertiesCount"
    },
    {
      "id": "isNonResidential",
      "op": "logic.eq",
      "args": [
        "$in.propertyType",
        {
          "literal": "non-residential"
        }
      ]
    },
    {
      "id": "resBsdCalc",
      "op": "tier.progressive",
      "args": [
        "$n.checkedPrice",
        "$p.residentialBsdTiers"
      ],
      "rateDenominator": 10000,
      "roundAt": "total",
      "rounding": "FLOOR",
      "errorField": "propertyPriceSgd"
    },
    {
      "id": "nonResBsdCalc",
      "op": "tier.progressive",
      "args": [
        "$n.checkedPrice",
        "$p.nonResidentialBsdTiers"
      ],
      "rateDenominator": 10000,
      "roundAt": "total",
      "rounding": "FLOOR",
      "errorField": "propertyPriceSgd"
    },
    {
      "id": "activeBsdFloor",
      "op": "logic.if",
      "args": [
        "$n.isNonResidential",
        "$n.nonResBsdCalc",
        "$n.resBsdCalc"
      ]
    },
    {
      "id": "activeBsdBreakdown",
      "op": "logic.if",
      "args": [
        "$n.isNonResidential",
        "$n.nonResBsdCalc.breakdown",
        "$n.resBsdCalc.breakdown"
      ]
    },
    {
      "id": "bsdMarginalRateBps",
      "op": "logic.if",
      "args": [
        "$n.isNonResidential",
        "$n.nonResBsdCalc.marginalRateNum",
        "$n.resBsdCalc.marginalRateNum"
      ]
    },
    {
      "id": "bsdSgd",
      "op": "math.max",
      "args": [
        "$n.activeBsdFloor",
        "$p.minDutySgd"
      ]
    },
    {
      "id": "isFirstProperty",
      "op": "logic.eq",
      "args": [
        "$n.checkedExistingCount",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isSecondProperty",
      "op": "logic.eq",
      "args": [
        "$n.checkedExistingCount",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "scResRateBps",
      "op": "logic.if",
      "args": [
        "$n.isFirstProperty",
        "$p.absdScFirstBps",
        "$n.scResRate23Bps"
      ]
    },
    {
      "id": "scResRate23Bps",
      "op": "logic.if",
      "args": [
        "$n.isSecondProperty",
        "$p.absdScSecondBps",
        "$p.absdScThirdPlusBps"
      ]
    },
    {
      "id": "prResRateBps",
      "op": "logic.if",
      "args": [
        "$n.isFirstProperty",
        "$p.absdPrFirstBps",
        "$n.prResRate23Bps"
      ]
    },
    {
      "id": "prResRate23Bps",
      "op": "logic.if",
      "args": [
        "$n.isSecondProperty",
        "$p.absdPrSecondBps",
        "$p.absdPrThirdPlusBps"
      ]
    },
    {
      "id": "scAbsdRateBpsRaw",
      "op": "logic.if",
      "args": [
        "$n.isNonResidential",
        {
          "int": "0"
        },
        "$n.scResRateBps"
      ]
    },
    {
      "id": "scAbsdRateBps",
      "op": "math.add",
      "args": [
        "$n.scAbsdRateBpsRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "prAbsdRateBpsRaw",
      "op": "logic.if",
      "args": [
        "$n.isNonResidential",
        {
          "int": "0"
        },
        "$n.prResRateBps"
      ]
    },
    {
      "id": "prAbsdRateBps",
      "op": "math.add",
      "args": [
        "$n.prAbsdRateBpsRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "foreignerAbsdRateBpsRaw",
      "op": "logic.if",
      "args": [
        "$n.isNonResidential",
        {
          "int": "0"
        },
        "$p.absdForeignerBps"
      ]
    },
    {
      "id": "foreignerAbsdRateBps",
      "op": "math.add",
      "args": [
        "$n.foreignerAbsdRateBpsRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "entityAbsdRateBpsRaw",
      "op": "logic.if",
      "args": [
        "$n.isNonResidential",
        {
          "int": "0"
        },
        "$p.absdEntityBps"
      ]
    },
    {
      "id": "entityAbsdRateBps",
      "op": "math.add",
      "args": [
        "$n.entityAbsdRateBpsRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isProfileSc",
      "op": "logic.eq",
      "args": [
        "$in.buyerProfile",
        {
          "literal": "sc"
        }
      ]
    },
    {
      "id": "isProfilePr",
      "op": "logic.eq",
      "args": [
        "$in.buyerProfile",
        {
          "literal": "pr"
        }
      ]
    },
    {
      "id": "isProfileForeigner",
      "op": "logic.eq",
      "args": [
        "$in.buyerProfile",
        {
          "literal": "foreigner"
        }
      ]
    },
    {
      "id": "selectedRateNonScPr",
      "op": "logic.if",
      "args": [
        "$n.isProfileForeigner",
        "$n.foreignerAbsdRateBps",
        "$n.entityAbsdRateBps"
      ]
    },
    {
      "id": "selectedRateNonSc",
      "op": "logic.if",
      "args": [
        "$n.isProfilePr",
        "$n.prAbsdRateBps",
        "$n.selectedRateNonScPr"
      ]
    },
    {
      "id": "absdRateBps",
      "op": "logic.if",
      "args": [
        "$n.isProfileSc",
        "$n.scAbsdRateBps",
        "$n.selectedRateNonSc"
      ]
    },
    {
      "id": "scAbsdFloor",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedPrice",
        "$n.scAbsdRateBps",
        "$p.rateDenomBps"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "hasScAbsd",
      "op": "logic.gt",
      "args": [
        "$n.scAbsdRateBps",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "scAbsdPositive",
      "op": "math.max",
      "args": [
        "$n.scAbsdFloor",
        "$p.minDutySgd"
      ]
    },
    {
      "id": "scAbsdSgd",
      "op": "logic.if",
      "args": [
        "$n.hasScAbsd",
        "$n.scAbsdPositive",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "prAbsdFloor",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedPrice",
        "$n.prAbsdRateBps",
        "$p.rateDenomBps"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "hasPrAbsd",
      "op": "logic.gt",
      "args": [
        "$n.prAbsdRateBps",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "prAbsdPositive",
      "op": "math.max",
      "args": [
        "$n.prAbsdFloor",
        "$p.minDutySgd"
      ]
    },
    {
      "id": "prAbsdSgd",
      "op": "logic.if",
      "args": [
        "$n.hasPrAbsd",
        "$n.prAbsdPositive",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "foreignerAbsdFloor",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedPrice",
        "$n.foreignerAbsdRateBps",
        "$p.rateDenomBps"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "hasForeignerAbsd",
      "op": "logic.gt",
      "args": [
        "$n.foreignerAbsdRateBps",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "foreignerAbsdPositive",
      "op": "math.max",
      "args": [
        "$n.foreignerAbsdFloor",
        "$p.minDutySgd"
      ]
    },
    {
      "id": "foreignerAbsdSgd",
      "op": "logic.if",
      "args": [
        "$n.hasForeignerAbsd",
        "$n.foreignerAbsdPositive",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "entityAbsdFloor",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedPrice",
        "$n.entityAbsdRateBps",
        "$p.rateDenomBps"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "hasEntityAbsd",
      "op": "logic.gt",
      "args": [
        "$n.entityAbsdRateBps",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "entityAbsdPositive",
      "op": "math.max",
      "args": [
        "$n.entityAbsdFloor",
        "$p.minDutySgd"
      ]
    },
    {
      "id": "entityAbsdSgd",
      "op": "logic.if",
      "args": [
        "$n.hasEntityAbsd",
        "$n.entityAbsdPositive",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "selectedAbsdNonScPr",
      "op": "logic.if",
      "args": [
        "$n.isProfileForeigner",
        "$n.foreignerAbsdSgd",
        "$n.entityAbsdSgd"
      ]
    },
    {
      "id": "selectedAbsdNonSc",
      "op": "logic.if",
      "args": [
        "$n.isProfilePr",
        "$n.prAbsdSgd",
        "$n.selectedAbsdNonScPr"
      ]
    },
    {
      "id": "absdSgd",
      "op": "logic.if",
      "args": [
        "$n.isProfileSc",
        "$n.scAbsdSgd",
        "$n.selectedAbsdNonSc"
      ]
    },
    {
      "id": "scTotalDutySgd",
      "op": "math.add",
      "args": [
        "$n.bsdSgd",
        "$n.scAbsdSgd"
      ]
    },
    {
      "id": "prTotalDutySgd",
      "op": "math.add",
      "args": [
        "$n.bsdSgd",
        "$n.prAbsdSgd"
      ]
    },
    {
      "id": "foreignerTotalDutySgd",
      "op": "math.add",
      "args": [
        "$n.bsdSgd",
        "$n.foreignerAbsdSgd"
      ]
    },
    {
      "id": "entityTotalDutySgd",
      "op": "math.add",
      "args": [
        "$n.bsdSgd",
        "$n.entityAbsdSgd"
      ]
    },
    {
      "id": "totalStampDutySgd",
      "op": "math.add",
      "args": [
        "$n.bsdSgd",
        "$n.absdSgd"
      ]
    },
    {
      "id": "totalOutlaySgd",
      "op": "math.add",
      "args": [
        "$n.checkedPrice",
        "$n.totalStampDutySgd"
      ]
    },
    {
      "id": "effectiveRateBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalStampDutySgd",
        "$p.rateDenomBps",
        "$n.checkedPrice"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "profileComparison",
      "op": "compare.cost",
      "planIds": [
        "sc",
        "pr",
        "foreigner",
        "entity"
      ],
      "args": [
        "$n.scTotalDutySgd",
        "$n.prTotalDutySgd",
        "$n.foreignerTotalDutySgd",
        "$n.entityTotalDutySgd"
      ]
    }
  ],
  "outputs": [
    {
      "id": "bsdSgd",
      "ref": "$n.bsdSgd",
      "type": "money"
    },
    {
      "id": "absdRateBps",
      "ref": "$n.absdRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "absdSgd",
      "ref": "$n.absdSgd",
      "type": "money"
    },
    {
      "id": "totalStampDutySgd",
      "ref": "$n.totalStampDutySgd",
      "type": "money"
    },
    {
      "id": "totalOutlaySgd",
      "ref": "$n.totalOutlaySgd",
      "type": "money"
    },
    {
      "id": "effectiveRateBps",
      "ref": "$n.effectiveRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "bsdMarginalRateBps",
      "ref": "$n.bsdMarginalRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "scAbsdRateBps",
      "ref": "$n.scAbsdRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "prAbsdRateBps",
      "ref": "$n.prAbsdRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "foreignerAbsdRateBps",
      "ref": "$n.foreignerAbsdRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "entityAbsdRateBps",
      "ref": "$n.entityAbsdRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "scAbsdSgd",
      "ref": "$n.scAbsdSgd",
      "type": "money"
    },
    {
      "id": "prAbsdSgd",
      "ref": "$n.prAbsdSgd",
      "type": "money"
    },
    {
      "id": "foreignerAbsdSgd",
      "ref": "$n.foreignerAbsdSgd",
      "type": "money"
    },
    {
      "id": "entityAbsdSgd",
      "ref": "$n.entityAbsdSgd",
      "type": "money"
    },
    {
      "id": "scTotalDutySgd",
      "ref": "$n.scTotalDutySgd",
      "type": "money"
    },
    {
      "id": "prTotalDutySgd",
      "ref": "$n.prTotalDutySgd",
      "type": "money"
    },
    {
      "id": "foreignerTotalDutySgd",
      "ref": "$n.foreignerTotalDutySgd",
      "type": "money"
    },
    {
      "id": "entityTotalDutySgd",
      "ref": "$n.entityTotalDutySgd",
      "type": "money"
    },
    {
      "id": "bsdBreakdown",
      "ref": "$n.activeBsdBreakdown",
      "type": "array"
    },
    {
      "id": "profileComparison",
      "ref": "$n.profileComparison",
      "type": "object"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "kpi",
        "refs": [
          "totalStampDutySgd",
          "bsdSgd",
          "absdSgd",
          "totalOutlaySgd"
        ]
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "compare"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "SG-SC-1ST-1M",
      "SG-SC-2ND-1M5",
      "SG-PR-1ST-1M",
      "SG-FOREIGNER-1ST-2M",
      "SG-SC-1ST-3M5",
      "SG-ENTITY-3RD-2M",
      "SG-RES-FLOOR-180049",
      "SG-NONRES-4M-EXEMPT"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "comparison",
      "field"
    ],
    "print": false,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
