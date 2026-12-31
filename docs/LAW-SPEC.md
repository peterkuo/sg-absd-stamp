# LAW-SPEC: Singapore Buyer's Stamp Duty (BSD) & ABSD (`sg-absd-stamp`)

## 1. Metadata & Effective Window
- **App Slug**: `sg-absd-stamp`
- **Jurisdiction**: Singapore (SG — Inland Revenue Authority of Singapore / IRAS)
- **Statute / Scheme**: Stamp Duties Act 1929 — Residential Buyer's Stamp Duty (BSD 1%–6%, effective 2023-02-15) & Additional Buyer's Stamp Duty (ABSD SC 0%/20%/30%, PR 5%/30%/35%, Foreigner 60%, Entity 65%, effective 2023-04-27)
- **Active Law Window**: `2023-04-27` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: SGD (S$); IRAS rounds stamp duty down to nearest whole dollar (`floor`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Inland Revenue Authority of Singapore (IRAS) | Buyer's Stamp Duty (BSD) Rates for Residential & Non-Residential Properties | https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/buyer's-stamp-duty-(bsd) |
| S2 | Inland Revenue Authority of Singapore (IRAS) | Additional Buyer's Stamp Duty (ABSD) Rates & FTA Remissions | https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/additional-buyer's-stamp-duty-(absd) |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `propertyPriceSgd` | number | `> 0` | `1500000` | Purchase price or market value (whichever is higher) in SGD. |
| `buyerProfile` | enum | `sc` \| `pr` \| `foreigner` \| `entity` | `sc` | Residency/entity profile (USA/CH/NO/IS/LI FTA nationals treated as SC). |
| `existingPropertiesCount` | integer | `0..10` | `0` | Number of residential properties already owned (`0` = 1st property, `1` = 2nd, `>=2` = 3rd+). |

### 3.2 Core Statutory Constants (IRAS 2026, S1, S2)
1. **Residential BSD Progressive Tiers (S1)**:
   - First `S$180,000`: `1%` (`S$1,800`)
   - Next `S$180,000` (`S$180k–S$360k`): `2%` (`S$3,600`)
   - Next `S$640,000` (`S$360k–S$1,000k`): `3%` (`S$19,200`, cum `S$24,600`)
   - Next `S$500,000` (`S$1.0M–S$1.5M`): `4%` (`S$20,000`, cum `S$44,600`)
   - Next `S$1,500,000` (`S$1.5M–S$3.0M`): `5%` (`S$75,000`, cum `S$119,600`)
   - Above `S$3,000,000`: **`6%`**
2. **Residential ABSD Rates (S2)**:
   - **SC**: 1st `0%`, 2nd `20%`, 3rd+ `30%`.
   - **PR**: 1st `5%`, 2nd `30%`, 3rd+ `35%`.
   - **Foreigner**: any **`60%`**.
   - **Entity / Trust**: any **`65%`**.

### 3.3 Exact Calculation Algorithm
```text
bsdSgd = floor(progressiveResidentialBsd(propertyPriceSgd))
absdRate = lookupAbsdRate(buyerProfile, existingPropertiesCount)
absdSgd = floor(propertyPriceSgd * absdRate)
totalStampDutySgd = bsdSgd + absdSgd
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (SC 1st residential S$1,000,000 -> BSD S$24,600, ABSD S$0, Total S$24,600)**: `propertyPriceSgd=1000000, buyerProfile=sc, existingPropertiesCount=0, bsdSgd=24600, absdSgd=0, totalStampDutySgd=24600` (S1, S2).
2. **Case 2 (SC 2nd residential S$1,500,000 -> BSD S$44,600, ABSD 20% = S$300,000, Total S$344,600)**: `propertyPriceSgd=1500000, buyerProfile=sc, existingPropertiesCount=1, bsdSgd=44600, absdSgd=300000, totalStampDutySgd=344600` (S1, S2).
3. **Case 3 (PR 1st residential S$1,000,000 -> BSD S$24,600, ABSD 5% = S$50,000, Total S$74,600)**: `propertyPriceSgd=1000000, buyerProfile=pr, existingPropertiesCount=0, bsdSgd=24600, absdSgd=50000, totalStampDutySgd=74600` (S2).
4. **Case 4 (Foreigner 1st residential S$2,000,000 -> BSD S$69,600, ABSD 60% = S$1,200,000, Total S$1,269,600)**: `propertyPriceSgd=2000000, buyerProfile=foreigner, existingPropertiesCount=0, bsdSgd=69600, absdSgd=1200000, totalStampDutySgd=1269600` (S1, S2).
5. **Case 5 (SC 1st residential S$3,500,000 -> BSD 119,600 + 500k*6% = S$149,600, ABSD S$0)**: `propertyPriceSgd=3500000, buyerProfile=sc, existingPropertiesCount=0, bsdSgd=149600, absdSgd=0, totalStampDutySgd=149600` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Singapore IRAS residential BSD (1%–6%) and ABSD (SC 0/20/30%, PR 5/30/35%, Foreigner 60%, Entity 65%) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T1-B10 | `verified-enacted-in-force` | Blind runtime audit of `calc.js` matched IRAS BSD 1%-6%, ABSD rates (SC/PR/Foreigner 60%/Entity 65%), floor rounding, and all 5 spot checks; upgraded to R0-VERIFIED. | S1, S2 |
