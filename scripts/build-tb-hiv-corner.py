#!/usr/bin/env python3
"""
Generates assets/data/hub-tb-hiv-corner.js with:
- Structured 2026 SA HIV Consolidated Guidelines bedside cards
- Structured 2024 SA Paediatric TB Guideline bedside cards
- 50 difficult registrar-level MCQs (25 HIV + 25 TB) with balanced A/B/C/D answers
  and per-option clinical blurbs for all 4 options
- 50 high-yield flashcards (25 HIV + 25 TB)
"""
import json, os, re

HIV_GUIDES = [
    {
        "title": "2026 ART Regimens & Terminology (TLD1/2, ALD1/2, pALD)",
        "badge": "NEW 2026",
        "points": [
            "TLD 1 / ALD 1: client has never failed a prior ART regimen; TLD 2 / ALD 2: failed prior regimen, switched with VL ≥ 50 c/mL, or perinatally infected adolescent with prior exposure.",
            "TLD (TDF/3TC/DTG 300/300/50 mg): now starts at ≥ 30 kg AND ≥ 10 years (lowered from 35 kg) provided renal function is adequate (Counahan-Barratt eGFR > 80 for 10–15 y; MDRD > 50 for ≥ 16 y).",
            "ALD (ABC/3TC/DTG): preferred from ≥ 2 kg & ≥ 37 weeks GA up to < 30 kg or < 10 years. pALD 60/30/5 mg dispersible tablet (≥ 2 kg, ≥ 4 weeks, ≥ 37 weeks CGA) MUST be dispersed ONLY in water (15 mL for ≤ 3 tabs; 20 mL for ≥ 4 tabs — never milk or food). ALD 600/300/50 mg FDC for ≥ 25 kg.",
            "Bioequivalence trap: DTG 10 mg dispersible tablets and DTG 50 mg film-coated tablets are NOT mg-for-mg bioequivalent (30 mg DT = 50 mg FC).",
            "AZT is removed from standard paediatric regimens (reserved only for renal failure + ABC HSR, or preterm/low-birthweight neonates < 2 kg or < 37 weeks GA on AZT + 3TC + NVP). ATV/r replaces LPV/r as preferred PI except when co-treated with rifampicin."
        ],
        "source": "SA HIV National Consolidated Guidelines (Jan 2026), p. xiv, 31–33, 172–176"
    },
    {
        "title": "HIV Testing & Vertical Transmission Prevention (VTP / HEI)",
        "badge": "HEI ≥ 50 c/mL",
        "points": [
            "3-Test RDT Algorithm for > 2 years: Screening RDT + Confirmatory 1 + Confirmatory 2; discrepant results go to laboratory ELISA.",
            "Infants < 18 months: HIV-PCR + confirmatory HIV-PCR. Children 18–24 months: Rapid test + confirmatory HIV-PCR (initiate ART immediately on positive screen — do NOT wait for confirmatory PCR).",
            "Higher-risk HEI threshold lowered from ≥ 1,000 to ≥ 50 c/mL: ALL HIV-exposed infants receive dual prophylaxis (AZT BD + NVP OD) at birth until maternal delivery VL is reviewed at Day 3–6.",
            "If maternal delivery VL < 50 c/mL: stop AZT and complete NVP daily for 6 weeks. If VL ≥ 50 c/mL and breastfed: AZT for 6 weeks + NVP for ≥ 12 weeks until maternal VL < 50 c/mL or 4 weeks after breastfeeding cessation.",
            "CPT Change: HIV-exposed uninfected infants (HEI) are NO LONGER eligible for routine co-trimoxazole prophylaxis (CPT). Confirmed HIV-infected infants remain eligible for CPT.",
            "Abandoned infants: manage as higher-risk HEI (dual prophylaxis AZT 6w + NVP 6w) + baseline HIV-PCR. Use EGK codes C#Antenatal, C#Delivery, C#Postnatal."
        ],
        "source": "SA HIV National Consolidated Guidelines (Jan 2026), p. xv, 18–19, 148–151"
    },
    {
        "title": "VL Monitoring, Renal Safety, DLT/DRT & ADReC",
        "badge": "3 DCs / 10 DCs",
        "points": [
            "Monitoring cadence: 1st Viral Load and eGFR after 3 dispensing cycles (3 DCs), 2nd at 10 DCs, then 12-monthly once suppressed (< 50 c/mL).",
            "Renal thresholds for TDF: Counahan-Barratt eGFR = [Height (cm) × 40] ÷ Cr (µmol/L) must be > 80 mL/min/1.73 m² in 10–15 years; MDRD > 50 in ≥ 16 years; serum Cr < 85 µmol/L in pregnancy.",
            "Benign DTG creatinine rise: DTG inhibits renal OCT2 tubular creatinine secretion causing an early benign Cr rise < 30 µmol/L (≤ 15%) in Month 1 that plateaus — NOT true GFR loss.",
            "Virological failure on DTG: ≥ 2 VLs ≥ 1,000 c/mL after ≥ 9 months on TLD2/ALD2 (or TLD1/ALD1 with special circumstances: AHD, rifampicin/cation/AED interaction, or perinatally infected adolescent) plus ≥ 2 documented adherence assessments.",
            "DTG Drug-Level Test (DLT) is performed reflexively before Drug Resistance Testing (DRT): a negative DLT means no DTG ingested in the prior 5 days → DRT is NOT run; intensify adherence support. Never empirically switch off DTG without confirmed InSTI resistance; all 3rd-line regimens require ADReC approval (TLART@HEALTH.GOV.ZA)."
        ],
        "source": "SA HIV National Consolidated Guidelines (Jan 2026), p. 30, 41–44, 99–108"
    },
    {
        "title": "AHD, Opportunistic Co-Infections, Interactions & TPT",
        "badge": "AHD & INTERACTIONS",
        "points": [
            "Advanced HIV Disease (AHD): ALL children < 5 years living with HIV (unless > 1 year on ART and clinically stable); ≥ 5 years with CD4 ≤ 200 cells/µL or WHO Stage 3/4.",
            "ART timing with co-infections: Non-CNS DS-TB with CD4 < 50 → start ART ≤ 2 weeks; CD4 ≥ 50 → defer 8 weeks in adults/adolescents, but in CHILDREN start as soon as tolerated (ideally ≤ 2 weeks). TBM / CNS TB → defer ART 4–8 weeks. Cryptococcal meningitis → defer ART 4–6 weeks (asymptomatic CrAg+ with negative CSF → start ART immediately + fluconazole 1,200 mg/day × 14 d; routine CrAg screening NOT recommended < 10 years).",
            "DTG drug interactions: Rifampicin → double DTG dose to 12-hourly (continue for 2 weeks AFTER stopping rifampicin). Calcium / Iron supplements → safe taken together WITH food (separate Ca and Fe from each other by 4 h). Mg/Al antacids → give 2 h AFTER or 6 h BEFORE DTG regardless of food.",
            "TB Preventive Therapy (TPT): CLHIV < 25 kg → 6H (INH 10 mg/kg/d max 300 mg + pyridoxine; defer 14 weeks after BCG if no TB exposure). HIV-negative < 25 kg → 3RH. ≥ 25 kg initiating DTG → 12H (3HP only if already virally suppressed on DTG; avoid 3HP with PIs or hormonal contraception). Pregnant WLHIV → TPT only if AHD (CD4 ≤ 200 or WHO 3/4).",
            "Paradoxical TB-IRIS: Prednisone 1.5 mg/kg/d for 2 weeks then 0.75 mg/kg/d for 2 weeks (prophylaxis in high-risk CD4 ≤ 100 & TB Rx < 30 d: 40 mg × 2w then 20 mg × 2w)."
        ],
        "source": "SA HIV National Consolidated Guidelines (Jan 2026), p. 26, 32, 35, 52–110"
    }
]

TB_GUIDES = [
    {
        "title": "TB Treatment Decision Algorithm & Symptom Score (≥ 11)",
        "badge": "SCORE ≥ 11",
        "points": [
            "High-risk children (< 2 years, CLHIV, or SAM) must be investigated for TB regardless of symptom duration.",
            "Weighted Symptom Score (Treat for TB if total score ≥ 11 after negative/unavailable microbiological test):",
            "Fever > 2 weeks (+10) • Haemoptysis (+9) • Enlarged typical painless lymph nodes (+7) • Night sweats (+6) • Cough > 2 weeks (+5) • Weight loss / FTT (+5) • Reduced playfulness/lethargy (+4) • Tachycardia (+4) • Tachypnoea (+2)."
        ],
        "source": "SA Management of TB in Children & Adolescents (Sep 2024), p. 28–29"
    },
    {
        "title": "SHINE 4-Month Shortened Regimen (2HRZE / 2HR)",
        "badge": "4-MONTH SHINE",
        "points": [
            "South Africa includes Ethambutol (E) in ALL intensive phases (4 drugs: HRZE) due to high HIV prevalence and INH mono-resistance > 5% (Ethionamide may replace E in < 3 months or < 3 kg).",
            "With CXR Eligibility: age 3 months to < 16 years, non-severe PTB (uncomplicated intrathoracic lymphadenopathy without airway compression, simple pleural effusion, consolidation < 1 lobe, no cavities or miliary pattern) OR isolated cervical TB lymphadenitis, 1st TB episode, no danger signs, no SAM, no asymmetric/persistent wheeze, no respiratory AFB smear-positivity (note: FNA smear-positivity is NOT an exclusion!).",
            "CLHIV on SHINE: MUST be on ART > 3 months AND have VL < 1,000 c/mL within the prior 3 months.",
            "Without CXR Eligibility: restricted strictly to age 3 months to < 8 years AND HIV-negative.",
            "Follow-up rule: must be adherent, clinically improved at Month 1, and resolved at Month 4; if interrupted > 1 month, extend to 6-month standard regimen."
        ],
        "source": "SA Management of TB in Children & Adolescents (Sep 2024), p. 32–37, 82–83"
    },
    {
        "title": "DS-TB, TBM / Miliary TB & Communicating Hydrocephalus",
        "badge": "TBM / MILIARY",
        "points": [
            "Standard DS-TB target doses (mg/kg/day): Isoniazid (H) 10 (7–15), Rifampicin (R) 15 (10–20), Pyrazinamide (Z) 35 (30–40), Ethambutol (E) 20 (15–25). Paediatric FDC: HRZ 50/75/150 mg DT + E 400 mg. Osteoarticular (bone/joint) TB = 12 months (2HRZE / 10HR).",
            "TBM, CNS TB, AND ALL Miliary TB (treat ALL miliary TB as TBM even if CSF is normal!): single-phase 6 months (HIV-negative) or 9 months (CLHIV) of 4 drugs:",
            "H 15–20 mg/kg (max 450 mg) + R 22.5–30 mg/kg (max 900 mg) + Z 35–45 mg/kg (max 2,000 mg) + Ethionamide 17.5–22.5 mg/kg (max 1,000 mg) PLUS Prednisone 2 mg/kg/day (max 60 mg) for 4 weeks then 2-week taper.",
            "Communicating hydrocephalus in TBM: Furosemide 1 mg/kg/day divided BD + Acetazolamide 50 mg/kg/day divided Q6H for 1 month (non-communicating requires neurosurgical shunt/EVD).",
            "TBM Hyponatraemia (Table 10): Na⁺ deficit = Wt × 0.6 × (140 − Na⁺); 0.9% NaCl vol = Deficit ÷ 0.154; 3% NaCl vol = Deficit ÷ 0.513; Time (h) = 2 × (140 − Na⁺). Target 4 mmol/L/24 h, MAX 8 mmol/L/24 h, stop replacement at 135 mmol/L. Severe symptomatic (< 120): 3% NaCl 3–5 mL/kg IV over 1 h."
        ],
        "source": "SA Management of TB in Children & Adolescents (Sep 2024), p. 42, 44–50"
    },
    {
        "title": "Perinatal TB, Repeat BCG, AT-DILI & Interruptions",
        "badge": "BCG & DILI",
        "points": [
            "Perinatal TB: Do NOT separate newborn from mother (unless mother has untreated MDR/XDR-TB or severe illness); mother wears a surgical mask until ≥ 2 weeks effective TB Rx / smear-negative.",
            "BCG & Repeat BCG: All healthy newborns receive BCG at birth. If TPT or TB Rx is started in the first 6 weeks of life (which kills live BCG), give a REPEAT BCG 24 hours after completing TPT/TB Rx (if CLHIV: must be on ART, clinically well, CD4 > 25%; wait 5 days after rifapentine, 2 months after bedaquiline/clofazimine). Newborn TPT: 6H if HIV-exposed/positive on NVP/DTG/LPV/r; 3RH if HIV-negative.",
            "AT-DILI Stop Thresholds: Stop H, R, Z immediately if SYMPTOMATIC with ALT ≥ 100 IU/L OR Total Bilirubin ≥ 34 µmol/L, OR ASYMPTOMATIC with ALT ≥ 200 IU/L. Refer urgently as presumed acute liver failure if INR ≥ 1.5.",
            "R-ratio = (ALT/ULN) ÷ (ALP/ULN): R ≥ 5 hepatocellular (H, Z, NVP, EFV, IRIS); R ≤ 2 cholestatic (Rifampicin, co-amoxiclav). Rechallenge once ALT & Bili < 2× ULN (Rif or INH first, check ALT at 2–3 d, add second; often omit PZA → extend total Rx to 9 months).",
            "Interruptions: < 1 month → add missed doses to end; > 1 month on 4-month SHINE → extend to 6 months; ≥ 2 consecutive months missed = Lost to Follow-Up (LTFU — re-evaluate & restart)."
        ],
        "source": "SA Management of TB in Children & Adolescents (Sep 2024), p. 51–57, 67–71"
    }
]

# 50 DIFFICULT REGISTRAR-LEVEL MCQs (25 HIV + 25 TB)
# Balanced correct answers: exact distribution across 0(A), 1(B), 2(C), 3(D)
# Every MCQ has 4 plausible contenders + 4 per-option clinical blurbs + exact reference.

HIV_MCQS = [
    {
        "id": "hiv-mcq-01",
        "topic": "hiv",
        "subtopic": "VTP & HEI Prophylaxis",
        "stem": "A term 3.1 kg newborn is delivered to a mother living with HIV who had a viral load of 180 copies/mL at delivery. The mother plans to breastfeed exclusively. The infant’s birth HIV-PCR is negative. Under the 2026 SA HIV Consolidated Guidelines, what is the correct infant prophylaxis and co-trimoxazole (CPT) plan?",
        "options": [
            "Stop AZT at Day 3, continue NVP daily for 6 weeks, and start CPT at 6 weeks of age.",
            "Give AZT BD for 6 weeks plus NVP daily for at least 12 weeks (until maternal VL < 50 c/mL or 4 weeks post-breastfeeding), and do NOT give routine CPT.",
            "Give NVP daily alone for 12 weeks because maternal delivery VL is < 1,000 c/mL, and withhold CPT until 6-week PCR.",
            "Give AZT BD for 6 weeks plus NVP daily for 12 weeks, and start CPT at 6 weeks until final post-breastfeeding HIV test is negative."
        ],
        "correct": 1,
        "optionBlurbs": [
            "Incorrect: Under 2026 guidelines, the higher-risk HEI threshold dropped from 1,000 to ≥ 50 c/mL (so 180 c/mL is higher-risk requiring 6w AZT + ≥12w NVP), and HEI no longer receive routine CPT.",
            "Correct: Maternal delivery VL ≥ 50 c/mL defines a higher-risk HEI requiring AZT BD for 6 weeks plus NVP OD for ≥ 12 weeks (until maternal VL < 50 c/mL or 4 weeks after breastfeeding ends). Under the 2026 update, HIV-exposed uninfected infants are NO LONGER eligible for routine CPT.",
            "Incorrect: The ≥ 1,000 c/mL cutoff is outdated; ≥ 50 c/mL now triggers higher-risk dual prophylaxis (AZT + NVP), not NVP monotherapy.",
            "Incorrect: While the dual prophylaxis duration is right, routine CPT for HIV-exposed uninfected infants was discontinued in the 2026 SA Consolidated Guidelines (only confirmed HIV-infected infants receive CPT)."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. xv, 148–151"
    },
    {
        "id": "hiv-mcq-02",
        "topic": "hiv",
        "subtopic": "Paediatric ART Formulations",
        "stem": "A 6-week-old HIV-positive term infant weighing 3.8 kg is being initiated on pALD (abacavir/lamivudine/dolutegravir 60/30/5 mg dispersible tablets). Which counselling instruction to the caregiver is strictly required by the 2026 SA Consolidated Guidelines?",
        "options": [
            "Disperse the tablets in 15 mL of expressed breast milk or infant formula to mask the bitter taste and improve DTG absorption.",
            "Crush the tablets and mix into a teaspoon of soft porridge or yoghurt immediately before feeding.",
            "Disperse the tablets ONLY in clean water (15 mL for ≤ 3 tablets; 20 mL for ≥ 4 tablets) — never in milk or food.",
            "Substitute half of a DTG 50 mg film-coated tablet if pALD is out of stock, as 25 mg FC is bioequivalent to 25 mg dispersible."
        ],
        "correct": 2,
        "optionBlurbs": [
            "Incorrect: Milk and formula contain divalent cations (calcium) and alter dispersion; pALD must NEVER be dispersed in milk or formula.",
            "Incorrect: Mixing pALD into food or yoghurt is explicitly prohibited in the 2026 paediatric dosing guidance.",
            "Correct: pALD 60/30/5 mg dispersible tablets (eligible from ≥ 2 kg, ≥ 4 weeks, ≥ 37 weeks CGA) must be dispersed ONLY in water (15 mL for ≤ 3 tablets, 20 mL for ≥ 4 tablets).",
            "Incorrect: DTG 10 mg dispersible tablets and 50 mg film-coated tablets are NOT mg-for-mg bioequivalent (30 mg DT is equivalent to 50 mg FC, and splitting 50 mg FC for a 3.8 kg infant causes massive overdosing)."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 31–33, 172–176"
    },
    {
        "id": "hiv-mcq-03",
        "topic": "hiv",
        "subtopic": "TLD Eligibility & Renal Thresholds",
        "stem": "A newly diagnosed 10-year-old boy living with HIV weighs 31 kg and is 138 cm tall. His baseline serum creatinine is 64 µmol/L. Which first-line regimen is indicated under the 2026 SA HIV Consolidated Guidelines?",
        "options": [
            "Start TLD 1 (TDF/3TC/DTG 300/300/50 mg) once daily because he is ≥ 10 years, ≥ 30 kg, and his Counahan-Barratt eGFR is > 80 mL/min/1.73 m².",
            "Start ALD 1 (ABC/3TC/DTG 600/300/50 mg) because TLD requires a minimum weight of 35 kg in South African children.",
            "Start ALD 1 because his Counahan-Barratt eGFR is below the 80 mL/min/1.73 m² threshold required for TDF in 10–15-year-olds.",
            "Start AZT/3TC/DTG because TDF is contraindicated before Tanner Stage 4 due to bone mineral density loss."
        ],
        "correct": 0,
        "optionBlurbs": [
            "Correct: In 2026, TLD eligibility was lowered to ≥ 30 kg AND ≥ 10 years. His Counahan-Barratt eGFR = (138 × 40) ÷ 64 = 86.25 mL/min/1.73 m² (> 80), making TLD 1 appropriate.",
            "Incorrect: The 35 kg threshold was the previous guideline; 2026 lowered TLD initiation to ≥ 30 kg and ≥ 10 years.",
            "Incorrect: Calculating (138 × 40) ÷ 64 yields 86.25 mL/min/1.73 m², which exceeds the > 80 threshold for 10–15-year-olds.",
            "Incorrect: AZT has been removed from standard regimens in 2026, and Tanner staging is not a prerequisite for TDF once ≥ 10 years and ≥ 30 kg with eGFR > 80."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 30–33"
    },
    {
        "id": "hiv-mcq-04",
        "topic": "hiv",
        "subtopic": "DTG Creatinine Physiology",
        "stem": "A 14-year-old girl (weight 46 kg, height 158 cm) starts TLD 1 with a baseline serum creatinine of 58 µmol/L. Four weeks later, a routine check shows creatinine 72 µmol/L (+14 µmol/L), normal urine dipstick, normal electrolytes, and she is clinically well. What is the correct clinical action?",
        "options": [
            "Switch immediately from TLD 1 to ALD 1 due to early TDF-induced proximal renal tubulopathy.",
            "Withhold TLD for 2 weeks and repeat creatinine plus fractional excretion of phosphate.",
            "Continue TLD 1 unchanged and reassure: this < 30 µmol/L early creatinine rise is a benign DTG OCT2 tubular transport effect.",
            "Halve the TDF dose to alternate-day dosing while continuing 3TC and DTG daily."
        ],
        "correct": 2,
        "optionBlurbs": [
            "Incorrect: Switching off TDF for a small benign early rise (< 30 µmol/L) leads to unnecessary regimen changes; urine dipstick is normal and eGFR remains well > 80.",
            "Incorrect: Interrupting ART risks viral rebound and resistance without evidence of true renal injury.",
            "Correct: Dolutegravir inhibits renal OCT2 tubular secretion of creatinine, producing a benign early rise of < 30 µmol/L (≤ 15%) in Month 1 that plateaus and does not reflect true GFR decline.",
            "Incorrect: Alternate-day TDF is not indicated for normal renal function and compromises fixed-dose combination adherence."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 41–44"
    },
    {
        "id": "hiv-mcq-05",
        "topic": "hiv",
        "subtopic": "DTG Virological Failure & DLT/DRT",
        "stem": "A 15-year-old boy on TLD 2 for 14 months has two consecutive viral loads of 18,400 c/mL and 24,100 c/mL despite two documented adherence counselling sessions. The laboratory performs a reflexive DTG Drug-Level Test (DLT), which returns NEGATIVE. What is the next correct step?",
        "options": [
            "Proceed directly to HIV Drug Resistance Testing (DRT) to rule out archived InSTI mutations before switching.",
            "Switch empirically to ATV/r + AZT + 3TC while awaiting ADReC review.",
            "Repeat the viral load in 4 weeks without modifying adherence support because DLT has a high false-negative rate.",
            "Do NOT perform DRT (negative DLT confirms no DTG taken in the last 5 days); intensify adherence support and repeat VL after 3 months of verified adherence."
        ],
        "correct": 3,
        "optionBlurbs": [
            "Incorrect: DRT is NOT run when DLT is negative because absence of drug pressure means resistance mutations may not be detected and the primary driver is non-adherence.",
            "Incorrect: The 2026 guidelines strictly prohibit empirically switching off DTG without confirmed InSTI resistance, and AZT is no longer a standard switch drug.",
            "Incorrect: DLT reliably reflects DTG intake over the preceding 5 days; a negative test demands targeted adherence intervention rather than passive waiting.",
            "Correct: Under the 2026 algorithm, a reflexive DLT precedes DRT. A negative DLT proves no DTG was taken in the prior 5 days → DRT is withheld, intensive adherence support is provided, and VL is rechecked after 3 months."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 99–108"
    },
    {
        "id": "hiv-mcq-06",
        "topic": "hiv",
        "subtopic": "Preterm Neonate ART",
        "stem": "A preterm neonate born at 33 weeks gestation (birth weight 1.65 kg) has a positive birth HIV-PCR confirmed on a repeat sample at Day 7. Which ART regimen is recommended until the infant reaches ≥ 2 kg and ≥ 37 weeks corrected gestational age?",
        "options": [
            "AZT + 3TC + NVP (treatment doses), then transition to pALD (ABC/3TC/DTG) once ≥ 2 kg, ≥ 4 weeks, and ≥ 37 weeks CGA.",
            "pALD (ABC/3TC/DTG 60/30/5 mg) immediately because DTG is now first-line across all neonatal weight bands.",
            "ABC + 3TC + LPV/r syrup immediately because AZT has been completely removed from SA paediatric guidelines.",
            "ABC + 3TC + NVP immediately because abacavir is safe from 1.5 kg and avoids neonatal anaemia."
        ],
        "correct": 0,
        "optionBlurbs": [
            "Correct: Preterm/low-birthweight neonates (< 2 kg or < 37 weeks GA) are one of the two remaining indications for AZT in 2026 — they receive AZT + 3TC + NVP until reaching ≥ 2 kg and ≥ 37 weeks CGA (and ≥ 4 weeks for pALD).",
            "Incorrect: pALD is only approved from ≥ 2 kg, ≥ 4 weeks postnatal age, and ≥ 37 weeks corrected gestational age.",
            "Incorrect: LPV/r oral solution is contraindicated in preterm neonates (< 42 weeks CGA / < 14 days postnatal age) due to propylene glycol/ethanol toxicity.",
            "Incorrect: Abacavir is only used from ≥ 2 kg and ≥ 37 weeks GA in the 2026 SA guidelines."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 31–33, 172–176"
    },
    {
        "id": "hiv-mcq-07",
        "topic": "hiv",
        "subtopic": "DTG + Rifampicin Interaction",
        "stem": "A 12-year-old girl (weight 34 kg) on TLD 1 once daily is diagnosed with drug-susceptible pulmonary TB and starts 2HRZE/4HR. How must her DTG be dosed during TB therapy and when is the extra dose stopped?",
        "options": [
            "Keep TLD once daily because children > 30 kg achieve sufficient DTG trough levels despite rifampicin.",
            "Add a second DTG 50 mg tablet 12 hours after TLD, and STOP the extra DTG on the exact day rifampicin finishes.",
            "Add a second DTG 50 mg tablet 12 hours after TLD, and CONTINUE 12-hourly DTG for 2 weeks AFTER stopping rifampicin.",
            "Switch from TLD to TDF/3TC + ATV/r for the duration of TB treatment."
        ],
        "correct": 2,
        "optionBlurbs": [
            "Incorrect: Rifampicin potently induces UGT1A1 and CYP3A4, slashing DTG exposure and risking virological failure and InSTI resistance unless boosted to 12-hourly.",
            "Incorrect: Hepatic enzyme induction by rifampicin persists for ~2 weeks after rifampicin cessation; stopping extra DTG on the last day of TB Rx leaves a subtherapeutic window.",
            "Correct: Rifampicin co-treatment requires doubling DTG to 12-hourly (TLD in the morning + DTG 50 mg 12 hours later), continued for 2 full weeks AFTER completing rifampicin.",
            "Incorrect: ATV/r is contraindicated with rifampicin (severe induction reduces ATV levels by > 75% and causes hepatotoxicity)."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 32, 35, 58"
    },
    {
        "id": "hiv-mcq-08",
        "topic": "hiv",
        "subtopic": "DTG & Polyvalent Cations",
        "stem": "A pregnant 17-year-old on TLD 1 is prescribed daily ferrous sulphate, calcium carbonate, and magnesium trisilicate antacid for reflux. Which administration schedule prevents DTG malabsorption?",
        "options": [
            "All three (iron, calcium, and Mg antacid) must be separated from TLD by at least 6 hours regardless of meals.",
            "Calcium and iron can be taken together with TLD WITH food (while separating calcium and iron from each other by 4 h); Mg/Al antacids MUST be given 2 h AFTER or 6 h BEFORE TLD regardless of food.",
            "Mg/Al antacids can be taken with TLD if taken with a high-fat meal, whereas iron must always be separated by 6 hours.",
            "Give TLD, iron, calcium, and Mg antacid all together at bedtime with food to maximise adherence."
        ],
        "correct": 1,
        "optionBlurbs": [
            "Incorrect: Overly restrictive for calcium/iron — 2026 guidelines explicitly confirm Ca and Fe can be co-administered with DTG when taken with food.",
            "Correct: Calcium and iron supplements are safe with DTG when taken WITH food (though Ca and Fe should be separated from each other by 4 h for iron absorption). By contrast, Mg/Al-containing antacids chelate DTG even with food and must be given 2 h AFTER or 6 h BEFORE DTG.",
            "Incorrect: This reverses the rule — food overcomes Ca/Fe chelation of DTG, NOT Mg/Al antacid chelation.",
            "Incorrect: Co-administering Mg/Al antacids with DTG dramatically reduces DTG bioavailability even with food."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 35, 58"
    },
    {
        "id": "hiv-mcq-09",
        "topic": "hiv",
        "subtopic": "ART Initiation in TB Co-infection",
        "stem": "A 3-year-old ART-naive child living with HIV (CD4 420 cells/µL, 18%) is newly diagnosed with uncomplicated drug-susceptible pulmonary TB (no CNS signs). When should ART be initiated?",
        "options": [
            "Defer ART for 8 weeks because her CD4 count is > 50 cells/µL and early ART increases TB-IRIS mortality.",
            "Start ART on the exact same day as TB treatment to prevent vertical-type rapid progression.",
            "Defer ART for 4–6 weeks until the intensive phase of TB treatment is halfway completed.",
            "Start ART as soon as TB treatment is tolerated, ideally within 2 weeks."
        ],
        "correct": 3,
        "optionBlurbs": [
            "Incorrect: Deferring 8 weeks when CD4 ≥ 50 applies to adults and adolescents, NOT young children — children progress rapidly and should start ART within 2 weeks.",
            "Incorrect: Same-day dual initiation of TB Rx and ART complicates toxicity/tolerance assessment; TB Rx is started first, followed by ART as soon as tolerated (ideally ≤ 2 weeks).",
            "Incorrect: 4–8 weeks deferral is reserved for TB meningitis / CNS TB (and 4–6 weeks for cryptococcal meningitis), not pulmonary TB.",
            "Correct: In children with non-CNS DS-TB, ART should be initiated as soon as TB treatment is tolerated, ideally within 2 weeks, regardless of CD4 count."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 52–56"
    },
    {
        "id": "hiv-mcq-10",
        "topic": "hiv",
        "subtopic": "Advanced HIV Disease (AHD) Definition",
        "stem": "Which of the following children living with HIV does NOT meet the 2026 South African definition of Advanced HIV Disease (AHD)?",
        "options": [
            "A 3-year-old boy who has been on ALD 1 for 18 months, is clinically well (WHO Stage 1), and has a viral load < 50 c/mL.",
            "A 2-year-old girl newly diagnosed with HIV who is asymptomatic (WHO Stage 1) with a CD4 percentage of 32%.",
            "A 7-year-old boy on ART with WHO Stage 2 disease and a CD4 count of 185 cells/µL.",
            "A 12-year-old girl presenting with pulmonary TB (WHO Stage 3) and a CD4 count of 340 cells/µL."
        ],
        "correct": 0,
        "optionBlurbs": [
            "Correct: While ALL children < 5 years are classified as AHD by default, the explicit 2026 exception is a child < 5 years who has been on ART for > 1 year and is clinically stable.",
            "Incorrect: Newly diagnosed children < 5 years are ALWAYS classified as AHD regardless of high CD4% or WHO Stage 1 status.",
            "Incorrect: For ≥ 5 years, CD4 ≤ 200 cells/µL defines AHD regardless of WHO stage.",
            "Incorrect: For ≥ 5 years, WHO Stage 3 or 4 disease defines AHD regardless of CD4 count."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 26, 62"
    },
    {
        "id": "hiv-mcq-11",
        "topic": "hiv",
        "subtopic": "Cryptococcal Screening & Meningitis",
        "stem": "A 7-year-old boy with newly diagnosed HIV presents with a CD4 count of 65 cells/µL and no neurological symptoms. A 14-year-old girl with newly diagnosed HIV has a CD4 count of 80 cells/µL, a positive serum CrAg, and a completely normal lumbar puncture (CSF CrAg negative). How should each be managed?",
        "options": [
            "Perform reflex serum CrAg on both; defer ART for 4–6 weeks in the 14-year-old while giving fluconazole 1,200 mg/day.",
            "Routine CrAg screening is NOT recommended in the 7-year-old (< 10 years); in the 14-year-old (CrAg+ CSF-negative), start ART immediately plus fluconazole 1,200 mg/day for 14 days (then consolidation/maintenance).",
            "Defer ART for 2 weeks in both and give empiric amphotericin B to the 14-year-old because serum CrAg is positive.",
            "Start fluconazole prophylaxis in the 7-year-old because CD4 < 100, and defer ART 4 weeks in the 14-year-old."
        ],
        "correct": 1,
        "optionBlurbs": [
            "Incorrect: Routine CrAg screening is not recommended under 10 years, and asymptomatic CrAg+ with a NEGATIVE CSF CrAg does NOT require ART deferral.",
            "Correct: Under 2026 SA guidelines, routine CrAg screening is NOT recommended in children < 10 years. In adolescents/adults with serum CrAg+ but negative CSF CrAg (meningitis excluded), start ART immediately alongside high-dose fluconazole 1,200 mg/day for 14 days (then 400 mg × 8w, 200 mg maintenance).",
            "Incorrect: Amphotericin B is for confirmed cryptococcal meningitis (CSF CrAg+), not isolated serum antigenaemia with a negative LP.",
            "Incorrect: Primary fluconazole prophylaxis without CrAg testing is not recommended in children < 10 years, and ART is only deferred (4–6 weeks) when cryptococcal MENINGITIS is present."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 64–68"
    },
    {
        "id": "hiv-mcq-12",
        "topic": "hiv",
        "subtopic": "TPT Regimen Selection in CLHIV",
        "stem": "A 16-year-old adolescent (weight 52 kg) is newly diagnosed with HIV (TB excluded) and is starting TLD 1 today. Which TB Preventive Therapy (TPT) regimen is recommended?",
        "options": [
            "3HP (weekly isoniazid + rifapentine for 3 months) started on the same day as TLD 1.",
            "3RH (daily rifampicin + isoniazid for 3 months) with doubled DTG.",
            "12H (daily isoniazid for 12 months + pyridoxine) — 3HP is reserved for clients already virally suppressed on DTG.",
            "6H (daily isoniazid for 6 months) because 12H is only used in pregnant women."
        ],
        "correct": 2,
        "optionBlurbs": [
            "Incorrect: 3HP should NOT be co-initiated in ART-naive patients starting DTG (rifapentine lowers DTG levels when viral load is high); 3HP is only used if already virally suppressed on DTG.",
            "Incorrect: 3RH is preferred for HIV-negative children < 25 kg, not adolescents ≥ 25 kg initiating TLD.",
            "Correct: Clients ≥ 25 kg initiating DTG receive 12H (daily INH for 12 months + pyridoxine). 3HP is only given to clients already virally suppressed on DTG (and avoided with PIs or hormonal contraceptives).",
            "Incorrect: 6H is the TPT regimen for CLHIV < 25 kg; ≥ 25 kg initiating DTG receives 12H."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 76–80"
    },
    {
        "id": "hiv-mcq-13",
        "topic": "hiv",
        "subtopic": "HIV Testing Algorithm (18–24 Months)",
        "stem": "A 20-month-old toddler still breastfeeding from a mother living with HIV has a reactive HIV rapid diagnostic test (RDT) in clinic. What is the correct confirmatory test and ART initiation timing?",
        "options": [
            "Perform a second and third RDT immediately (3-test algorithm); start ART only if all three RDTs are positive.",
            "Send a confirmatory HIV-PCR and wait for the PCR result before starting ART because maternal antibodies persist up to 24 months.",
            "Send a laboratory HIV ELISA and defer ART until after complete weaning.",
            "Send a confirmatory HIV-PCR AND initiate ART immediately without waiting for the confirmatory PCR result."
        ],
        "correct": 3,
        "optionBlurbs": [
            "Incorrect: The 3-test RDT algorithm applies strictly to children > 2 years (24 months) and adults; between 18–24 months, maternal antibodies can still occasionally cause false-reactive RDTs.",
            "Incorrect: Waiting for the confirmatory PCR delays lifesaving ART in a high-risk toddler; ART must be started immediately while the confirmatory PCR is pending.",
            "Incorrect: ELISA also detects maternal antibodies and does not replace HIV-PCR at 18–24 months.",
            "Correct: For children aged 18–24 months, a positive RDT is confirmed with an HIV-PCR, and ART is initiated IMMEDIATELY without waiting for the confirmatory PCR result."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 18–19"
    },
    {
        "id": "hiv-mcq-14",
        "topic": "hiv",
        "subtopic": "VL Monitoring Cadence (Dispensing Cycles)",
        "stem": "A 9-year-old boy initiates ALD 1 today with monthly/multi-month dispensing. Under the 2026 SA Consolidated Guidelines, when are his first two routine Viral Loads scheduled (assuming both are suppressed < 50 c/mL)?",
        "options": [
            "After 3 dispensing cycles (3 DCs), then at 10 dispensing cycles (10 DCs), then every 12 months.",
            "At 6 months, then at 12 months, then every 12 months.",
            "At 4 months, then at 12 months, then every 6 months until age 15.",
            "At 3 months, then at 6 months, then at 12 months."
        ],
        "correct": 0,
        "optionBlurbs": [
            "Correct: The 2026 guidelines align VL and eGFR monitoring with dispensing cycles: 1st VL after 3 DCs, 2nd VL at 10 DCs, and 12-monthly thereafter if suppressed.",
            "Incorrect: 6 months and 12 months was the legacy schedule before alignment with dispensing cycles.",
            "Incorrect: 4 months and 12 months was the 2023 transition schedule, superseded in 2026 by 3 DCs and 10 DCs.",
            "Incorrect: A 6-month repeat is not routine when the 3-DC VL is suppressed (< 50 c/mL)."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 30, 41"
    },
    {
        "id": "hiv-mcq-15",
        "topic": "hiv",
        "subtopic": "Abandoned Infant Prophylaxis",
        "stem": "A newborn baby boy (estimated 38 weeks gestation, weight 2.9 kg) is brought to the emergency unit after being found abandoned. Maternal HIV status is unknown. What is the correct immediate HIV management?",
        "options": [
            "Perform a rapid HIV test on the baby; if negative, no prophylaxis is required.",
            "Manage as a higher-risk HEI: perform baseline HIV-PCR AND start dual prophylaxis (AZT BD + NVP OD) for 6 weeks while awaiting results.",
            "Give single-agent NVP for 6 weeks only, because dual prophylaxis requires documented maternal VL ≥ 50 c/mL.",
            "Wait for the birth HIV-PCR result before giving any antiretrovirals to avoid unnecessary bone marrow suppression."
        ],
        "correct": 1,
        "optionBlurbs": [
            "Incorrect: A negative RDT in a newborn does not exclude very recent maternal seroconversion or intrapartum transmission, and rapid tests only detect antibodies.",
            "Correct: Abandoned infants with unknown maternal status are managed as higher-risk HEI — collect an HIV-PCR and initiate dual prophylaxis (AZT 6 weeks + NVP 6 weeks) immediately.",
            "Incorrect: Unknown maternal status/VL is treated as higher-risk, requiring dual prophylaxis (AZT + NVP), not NVP alone.",
            "Incorrect: Post-exposure/vertical prophylaxis must start as soon as possible after birth (ideally within hours), never delayed for PCR turnaround."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 148–151"
    },
    {
        "id": "hiv-mcq-16",
        "topic": "hiv",
        "subtopic": "Preferred Protease Inhibitor (PI)",
        "stem": "An 11-year-old girl (weight 32 kg) has confirmed high-level InSTI resistance on DRT and is being transitioned to a PI-based regimen (no active TB). Which protease inhibitor is preferred under the 2026 SA Consolidated Guidelines?",
        "options": [
            "Lopinavir/ritonavir (LPV/r) tablets BD because it has the highest genetic barrier in paediatric patients.",
            "Darunavir/ritonavir (DRV/r) as standard second-line without ADReC approval.",
            "Atazanavir/ritonavir (ATV/r) once daily (preferred PI over LPV/r except when co-treated with rifampicin).",
            "Unboosted atazanavir to avoid ritonavir-mediated dyslipidaemia."
        ],
        "correct": 2,
        "optionBlurbs": [
            "Incorrect: LPV/r has been replaced by ATV/r as the preferred PI in 2026 due to better tolerability, lipid profile, and once-daily dosing (LPV/r is kept only when rifampicin co-treatment is needed).",
            "Incorrect: DRV/r is a 3rd-line agent requiring formal ADReC approval (TLART@HEALTH.GOV.ZA).",
            "Correct: In 2026, ATV/r replaced LPV/r as the preferred PI for eligible children and adolescents (except when co-administered with rifampicin, which is contraindicated with ATV/r).",
            "Incorrect: Unboosted atazanavir has inadequate trough levels and is never used in SA ART regimens."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 31–33, 104"
    },
    {
        "id": "hiv-mcq-17",
        "topic": "hiv",
        "subtopic": "Paradoxical TB-IRIS Management",
        "stem": "A 13-year-old boy with HIV (baseline CD4 45 cells/µL) started pulmonary TB treatment 3 weeks ago and TLD 1 ten days ago. He now develops high fever, worsening cervical lymphadenopathy, and expanding pulmonary infiltrates on CXR. Drug-resistant TB and other opportunistic infections are excluded. What is the recommended medical therapy?",
        "options": [
            "Stop TLD 1 immediately until TB symptoms subside, then reintroduce ART at Week 8.",
            "Continue both TB treatment and TLD 1, and start oral Prednisone 0.5 mg/kg/day for 5 days.",
            "Switch TLD 1 to LPV/r-based ART because DTG has a higher risk of fatal TB-IRIS.",
            "Continue both TB treatment and TLD 1, and start Prednisone 1.5 mg/kg/day for 2 weeks followed by 0.75 mg/kg/day for 2 weeks."
        ],
        "correct": 3,
        "optionBlurbs": [
            "Incorrect: ART should NOT be interrupted for non-life-threatening paradoxical TB-IRIS; stopping ART worsens mortality in severe immunosuppression.",
            "Incorrect: A 5-day low-dose steroid burst is inadequate and causes rapid IRIS rebound.",
            "Incorrect: DTG is NOT associated with higher TB-IRIS mortality than other regimens and should be continued (with 12-hourly DTG boosting during rifampicin).",
            "Correct: Paradoxical TB-IRIS is treated by continuing both ART and TB therapy and giving Prednisone 1.5 mg/kg/day for 2 weeks followed by 0.75 mg/kg/day for 2 weeks."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 56–58"
    },
    {
        "id": "hiv-mcq-18",
        "topic": "hiv",
        "subtopic": "TLD1 vs TLD2 & Special Circumstances DRT",
        "stem": "Which patient on TLD 1 (never previously failed ART) qualifies for HIV Drug Resistance Testing (DRT) after two VLs ≥ 1,000 c/mL with confirmed adherence and positive DLT, WITHOUT waiting for a prior regimen failure history?",
        "options": [
            "A 16-year-old perinatally infected adolescent on TLD 1 for 12 months who had undocumented rifampicin co-treatment without DTG boosting.",
            "A 15-year-old horizontally infected adolescent on TLD 1 for 4 months whose first VL is 2,400 c/mL.",
            "A 12-year-old on TLD 1 for 10 months with two VLs of 220 c/mL and 310 c/mL.",
            "A 14-year-old on TLD 1 for 14 months with two VLs > 10,000 c/mL and a NEGATIVE reflexive DLT."
        ],
        "correct": 0,
        "optionBlurbs": [
            "Correct: While DRT normally applies to TLD2/ALD2 after ≥ 9 months, 2026 explicitly allows DRT on TLD1/ALD1 under special circumstances: AHD, unboosted rifampicin/cation/AED interaction, or perinatally infected adolescents.",
            "Incorrect: Only 4 months on ART with a single VL does not meet the ≥ 9 months and ≥ 2 VLs ≥ 1,000 c/mL criteria.",
            "Incorrect: Low-level viraemia (50–999 c/mL) does not meet the ≥ 1,000 c/mL threshold for DRT.",
            "Incorrect: A negative reflexive DLT indicates non-adherence in the past 5 days and stops DRT."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 99–104"
    },
    {
        "id": "hiv-mcq-19",
        "topic": "hiv",
        "subtopic": "TPT in Pregnant Adolescents Living with HIV",
        "stem": "An 18-year-old pregnant adolescent (16 weeks gestation) is newly diagnosed with HIV (TB symptom screen negative) and initiates TLD 1 today. Her CD4 count is 480 cells/µL and she is WHO Clinical Stage 1. When should she receive TB Preventive Therapy (TPT)?",
        "options": [
            "Start 12H immediately today because pregnancy increases TB reactivation risk regardless of CD4 count.",
            "Defer TPT until 6 weeks postpartum — in pregnant WLHIV, TPT during pregnancy is restricted to those with AHD (CD4 ≤ 200 or WHO Stage 3/4).",
            "Start 3HP immediately today because short-course rifapentine avoids 12 months of INH hepatotoxicity in pregnancy.",
            "Start 6H at 28 weeks gestation after organogenesis is complete."
        ],
        "correct": 1,
        "optionBlurbs": [
            "Incorrect: Routine INH in non-AHD pregnant women showed increased adverse pregnancy/hepatotoxicity outcomes (IMPAACT P1078); SA 2026 restricts antenatal TPT to AHD.",
            "Correct: Under the 2026 SA Consolidated Guidelines, pregnant women/adolescents living with HIV receive antenatal TPT ONLY if they have AHD (CD4 ≤ 200 cells/µL or WHO Stage 3/4); otherwise defer TPT until postpartum.",
            "Incorrect: 3HP is contraindicated in pregnancy due to limited safety data and potential rifapentine interaction with DTG initiation.",
            "Incorrect: Deferring to the third trimester does not eliminate pregnancy-related INH hepatotoxicity risk; non-AHD women defer until postpartum."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 78–80"
    },
    {
        "id": "hiv-mcq-20",
        "topic": "hiv",
        "subtopic": "DTG Bioequivalence & Weight-Band Transition",
        "stem": "A 7-year-old boy weighing 21 kg is currently taking DTG 10 mg dispersible tablets (30 mg once daily = 3 dispersible tablets) with ABC/3TC. The clinic pharmacist asks to switch him to DTG 50 mg film-coated tablets once daily because he can swallow tablets. Is this dose change appropriate?",
        "options": [
            "No — 50 mg film-coated is nearly double his current 30 mg dose and risks severe CNS toxicity; wait until 30 kg.",
            "No — switch him to half a 50 mg film-coated tablet (25 mg) to match his 30 mg dispersible dose.",
            "Yes — DTG 30 mg dispersible is bioequivalent to DTG 50 mg film-coated, and ≥ 20 kg children who can swallow tablets may use DTG 50 mg FC once daily.",
            "No — DTG 50 mg film-coated can only be used from ≥ 30 kg as part of TLD."
        ],
        "correct": 2,
        "optionBlurbs": [
            "Incorrect: DTG 10 mg dispersible tablets have ~1.6× higher bioavailability than 50 mg film-coated tablets, so 30 mg DT delivers equivalent exposure to 50 mg FC.",
            "Incorrect: Splitting 50 mg FC to 25 mg underdoses the child relative to 30 mg DT.",
            "Correct: DTG 10 mg DT and 50 mg FC are NOT mg-for-mg bioequivalent (30 mg DT = 50 mg FC). Once ≥ 20 kg and able to swallow tablets, 50 mg FC once daily is the standard equivalent dose (and ALD 600/300/50 mg FDC starts at ≥ 25 kg).",
            "Incorrect: TLD starts at ≥ 30 kg & ≥ 10 years, but standalone DTG 50 mg FC is used from ≥ 20 kg and ALD 600/300/50 mg FDC from ≥ 25 kg."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 172–176"
    },
    {
        "id": "hiv-mcq-21",
        "topic": "hiv",
        "subtopic": "TPT & BCG Timing in Infants",
        "stem": "A 4-week-old HIV-positive infant (weight 3.4 kg) received BCG at birth, has NO household TB exposure, and is starting pALD today. When should 6H TB Preventive Therapy (TPT) be started?",
        "options": [
            "Start 6H immediately today alongside pALD because all CLHIV need TPT from diagnosis.",
            "Start 3RH immediately today so rifampicin protects against disseminated BCG disease.",
            "Give 6H now and plan a repeat BCG 24 hours after completing 6H.",
            "Defer 6H until 14 weeks after BCG vaccination (at ~14 weeks of age) because there is no active TB exposure."
        ],
        "correct": 3,
        "optionBlurbs": [
            "Incorrect: Starting INH immediately in an unexposed infant kills the live BCG vaccine strain and impairs BCG immunogenicity.",
            "Incorrect: 3RH is not used for CLHIV on DTG/NVP/LPV/r and would also eradicate live BCG.",
            "Incorrect: Repeat BCG is only needed when TPT/TB Rx is unavoidably started in the first 6 weeks due to active TB exposure or disease; in an unexposed infant, simply defer TPT.",
            "Correct: In CLHIV without TB exposure who received BCG at birth, defer 6H TPT until 14 weeks after BCG vaccination to preserve BCG efficacy."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 76–78"
    },
    {
        "id": "hiv-mcq-22",
        "topic": "hiv",
        "subtopic": "3-Test HIV RDT Algorithm (> 2 Years)",
        "stem": "A 6-year-old child undergoes HIV testing in clinic. Screening RDT #1 is reactive, Confirmatory RDT #2 is reactive, and Confirmatory RDT #3 is non-reactive. What is the correct next step under the 2026 SA Consolidated Guidelines?",
        "options": [
            "Report the result as discrepant/inconclusive, do NOT initiate ART today, and send a laboratory HIV ELISA (and repeat testing per algorithm).",
            "Diagnose HIV immediately and start ALD 1 because two of three rapid tests are reactive.",
            "Repeat RDT #3 from a different fingerpick; if reactive, diagnose HIV without laboratory testing.",
            "Report as HIV-negative because all three rapid tests must be reactive."
        ],
        "correct": 0,
        "optionBlurbs": [
            "Correct: Under the 2026 3-test RDT algorithm for > 2 years, ALL three RDTs must be concordantly reactive to diagnose HIV; any discrepancy (e.g. 2 reactive, 1 non-reactive) requires laboratory HIV ELISA resolution.",
            "Incorrect: Diagnosing HIV on 2/3 reactive tests risks false-positive lifelong ART initiation as HIV prevalence declines.",
            "Incorrect: Repeating a third RDT ad hoc does not replace mandatory laboratory ELISA resolution of discrepant results.",
            "Incorrect: Two reactive RDTs cannot be signed off as HIV-negative without confirmatory laboratory ELISA."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. xv, 18–19"
    },
    {
        "id": "hiv-mcq-23",
        "topic": "hiv",
        "subtopic": "Pregnancy Renal Threshold for TDF",
        "stem": "A 17-year-old pregnant adolescent (24 weeks gestation) is being initiated on TLD 1. Her baseline serum creatinine is 94 µmol/L (urine dipstick trace protein). How does the 2026 SA guideline evaluate TDF eligibility in pregnancy?",
        "options": [
            "Start TLD 1 because her MDRD eGFR is > 50 mL/min/1.73 m².",
            "Withhold TDF because serum creatinine is ≥ 85 µmol/L in pregnancy — start ABC/3TC/DTG (ALD) while investigating renal function.",
            "Start TLD 1 and repeat creatinine in 3 dispensing cycles because DTG raises creatinine.",
            "Start AZT/3TC/DTG immediately because ABC is contraindicated in pregnancy."
        ],
        "correct": 1,
        "optionBlurbs": [
            "Incorrect: MDRD/CKD-EPI formulas are unreliable in pregnancy due to physiological hyperfiltration; SA guidelines use an absolute serum creatinine cutoff in pregnancy.",
            "Correct: Because normal pregnancy lowers serum creatinine via hyperfiltration, the 2026 SA guideline uses serum creatinine < 85 µmol/L as the threshold for TDF in pregnancy. At 94 µmol/L, use ABC/3TC/DTG and investigate renal disease/pre-eclampsia.",
            "Incorrect: Baseline creatinine was measured BEFORE starting DTG, so the DTG OCT2 effect cannot explain 94 µmol/L.",
            "Incorrect: Abacavir is safe in pregnancy, whereas AZT has been removed from standard regimens."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 30, 41–42"
    },
    {
        "id": "hiv-mcq-24",
        "topic": "hiv",
        "subtopic": "Third-Line ART & ADReC Governance",
        "stem": "A 16-year-old on TLD 2 has confirmed high-level InSTI resistance (G140S + Q148H) and NRTI resistance (M184V + K65R) on DRT with a positive DLT. What is the mandatory South African governance pathway before initiating 3rd-line ART?",
        "options": [
            "Start DRV/r + ETR + TDF/3TC immediately at the district hospital and notify the province retrospectively.",
            "Switch to ATV/r + AZT + 3TC permanently without requiring committee review.",
            "Submit a formal application with full ART history, VL, DLT, and DRT genotype to the National Third-Line Committee (ADReC: TLART@HEALTH.GOV.ZA) for individualized regimen approval.",
            "Double the DTG dose to 50 mg BD indefinitely without adding a boosted PI."
        ],
        "correct": 2,
        "optionBlurbs": [
            "Incorrect: Third-line drugs (e.g. DRV/r, ETR) are centrally controlled and cannot be initiated ad hoc without formal ADReC authorisation.",
            "Incorrect: With K65R + M184V + high-level InSTI resistance, an unapproved empiric switch risks suboptimal suppression.",
            "Correct: ALL third-line ART regimens in South Africa require formal submission and approval by ADReC (TLART@HEALTH.GOV.ZA) based on genotype, DLT, and full treatment history.",
            "Incorrect: G140S + Q148H confers high-level resistance to DTG; doubling DTG alone will fail."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 104–108"
    },
    {
        "id": "hiv-mcq-25",
        "topic": "hiv",
        "subtopic": "TB-IRIS Prophylaxis in Severe Immunosuppression",
        "stem": "A 17-year-old adolescent with newly diagnosed HIV (CD4 58 cells/µL) and non-CNS drug-susceptible pulmonary TB started TB treatment 12 days ago and is starting TLD 1 today (no Kaposi sarcoma, no hepatitis B). What prophylactic intervention reduces paradoxical TB-IRIS incidence?",
        "options": [
            "Defer TLD 1 until Week 8 of TB treatment.",
            "Start oral Dexamethasone 0.4 mg/kg/day for 4 weeks.",
            "Give a single IV Methylprednisolone 500 mg pulse before the first dose of TLD 1.",
            "Start prophylactic oral Prednisone 40 mg daily for 2 weeks, followed by 20 mg daily for 2 weeks (PredART protocol)."
        ],
        "correct": 3,
        "optionBlurbs": [
            "Incorrect: When CD4 < 50–100 (especially < 50), deferring ART to 8 weeks increases mortality; early ART (≤ 2 weeks) with IRIS prophylaxis is superior.",
            "Incorrect: High-dose dexamethasone for 4 weeks is a TBM regimen, not pulmonary TB-IRIS prophylaxis.",
            "Incorrect: Pulse IV methylprednisolone has no evidence for TB-IRIS prophylaxis and increases opportunistic infection risk.",
            "Correct: For adolescents/adults with CD4 ≤ 100 cells/µL starting ART within 30 days of initiating DS-TB treatment (excluding Kaposi sarcoma/HBV), prophylactic Prednisone 40 mg daily × 2 weeks then 20 mg daily × 2 weeks significantly reduces paradoxical TB-IRIS."
        ],
        "reference": "SA HIV National Consolidated Guidelines (Jan 2026), p. 56–58"
    }
]

TB_MCQS = [
    {
        "id": "tb-mcq-01",
        "topic": "tb",
        "subtopic": "SHINE 4-Month Regimen (FNA Trap)",
        "stem": "A 6-year-old HIV-negative boy (weight 19 kg, well-nourished) presents with a 4-week history of painless unilateral cervical lymphadenopathy (2.5 cm) and a normal chest X-ray. Fine-needle aspiration (FNA) of the node is AFB smear-positive and Xpert Ultra detects Rifampicin-susceptible MTB. This is his first TB episode. Which regimen is indicated under the 2024 SA Paediatric TB Guideline?",
        "options": [
            "4-month shortened SHINE regimen (2HRZE / 2HR) — isolated cervical TB lymphadenitis qualifies, and FNA smear-positivity is NOT an exclusion.",
            "6-month standard regimen (2HRZE / 4HR) because any AFB smear-positive sample excludes the 4-month SHINE regimen.",
            "4-month 2HRZ / 2HR (without ethambutol) because he is HIV-negative with non-severe peripheral lymphadenitis.",
            "6-month 2HRZE / 4HR because cervical lymphadenitis is classified as extrapulmonary TB and excluded from SHINE."
        ],
        "correct": 0,
        "optionBlurbs": [
            "Correct: Isolated cervical TB lymphadenitis (3 mo to < 16 y) is explicitly eligible for the 4-month SHINE regimen (2HRZE/2HR), and the 2024 SA guideline specifically notes that FNA smear-positivity is NOT an exclusion (only RESPIRATORY AFB smear-positivity excludes SHINE).",
            "Incorrect: Only respiratory specimen (sputum/gastric aspirate) AFB smear-positivity excludes SHINE; peripheral lymph node FNA smear-positivity does not.",
            "Incorrect: South Africa includes Ethambutol (E) in ALL intensive phases (4 drugs: HRZE) due to high HIV burden and > 5% INH mono-resistance.",
            "Incorrect: Isolated peripheral (cervical) TB lymphadenitis is the one extrapulmonary form explicitly included in the 4-month SHINE eligibility criteria."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 32–37, 82–83"
    },
    {
        "id": "tb-mcq-02",
        "topic": "tb",
        "subtopic": "Miliary TB Regimen Trap",
        "stem": "A 2-year-old HIV-negative boy presents with fever, hepatosplenomegaly, and a classic miliary nodular pattern on CXR. Lumbar puncture shows completely normal CSF cell count, protein, and glucose, and CSF Xpert Ultra is negative. Which TB regimen and duration must be prescribed?",
        "options": [
            "Standard 6-month pulmonary TB regimen (2HRZE / 4HR) at standard DS-TB doses because CSF is normal.",
            "6-month single-phase TBM regimen (HRZEth at high TBM doses: H 15–20, R 22.5–30, Z 35–45, Ethionamide 17.5–22.5 mg/kg/d) plus Prednisone 2 mg/kg/d × 4w then 2w taper.",
            "9-month standard 2HRZE / 7HR because miliary TB only needs high-dose Ethionamide if CSF is abnormal.",
            "12-month bone/disseminated regimen (2HRZE / 10HR) without corticosteroids."
        ],
        "correct": 1,
        "optionBlurbs": [
            "Incorrect: Standard pulmonary TB doses have poor CNS penetration; occult CNS seeding is so frequent in miliary TB that normal CSF does NOT downgrade therapy.",
            "Correct: Under the 2024 SA Paediatric TB Guideline, ALL children with miliary TB are treated identically to TBM (even with normal CSF): 6 months (HIV-negative; 9 months if CLHIV) of high-dose HRZEth + Prednisone 2 mg/kg/d × 4w then 2w taper.",
            "Incorrect: Ethionamide replaces Ethambutol for superior CSF penetration in ALL miliary TB cases regardless of LP findings.",
            "Incorrect: 12 months (2HRZE/10HR) is the regimen for osteoarticular (bone/joint) TB, not miliary TB."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 44–47"
    },
    {
        "id": "tb-mcq-03",
        "topic": "tb",
        "subtopic": "TB Symptom Score (≥ 11)",
        "stem": "A 4-year-old HIV-negative child with no CXR access and negative stool Xpert Ultra presents with: cough for 3 weeks, weight loss over the past month, and reduced playfulness/lethargy (no fever, no night sweats, no haemoptysis, no lymphadenopathy, normal HR and RR). What is his SA TB Treatment Decision Algorithm symptom score and action?",
        "options": [
            "Score 10 — do NOT treat empirically yet; treat for bacterial pneumonia and review in 2 weeks.",
            "Score 11 — start empiric 6-month TB treatment immediately.",
            "Score 14 — meets the ≥ 11 threshold; initiate empiric TB treatment.",
            "Score 16 — refer urgently for inpatient TBM exclusion."
        ],
        "correct": 2,
        "optionBlurbs": [
            "Incorrect: Recalculate the exact SA weights: Cough > 2w (+5) + Weight loss (+5) + Reduced playfulness/lethargy (+4) = 14, not 10.",
            "Incorrect: The sum of +5, +5, and +4 is 14 (though ≥ 11 is indeed the treatment threshold).",
            "Correct: Cough > 2 weeks (+5) + Weight loss (+5) + Reduced playfulness/lethargy (+4) = 14 points, which is ≥ 11 and triggers empiric TB treatment (4-month SHINE if eligible: 3 mo–< 8 y, HIV-negative without CXR).",
            "Incorrect: The score is 14 (tachycardia +4 and tachypnoea +2 are absent)."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 28–29"
    },
    {
        "id": "tb-mcq-04",
        "topic": "tb",
        "subtopic": "TBM Hyponatraemia Calculation (Table 10)",
        "stem": "A 10 kg child with Stage 2 TB meningitis has asymptomatic hyponatraemia with serum Na⁺ 125 mmol/L. Using SA Paediatric TB Guideline Table 10, what is the calculated Na⁺ deficit to 140 mmol/L, the maximum safe 24-hour Na⁺ rise, and the serum Na⁺ level at which replacement stops?",
        "options": [
            "Deficit 60 mmol; max rise 12 mmol/L/24 h; stop at 140 mmol/L.",
            "Deficit 90 mmol; max rise 10 mmol/L/24 h; stop at 138 mmol/L.",
            "Deficit 150 mmol; max rise 6 mmol/L/24 h; stop at 130 mmol/L.",
            "Deficit 90 mmol; max rise 8 mmol/L/24 h (target 4 mmol/L/24 h); stop replacement at 135 mmol/L."
        ],
        "correct": 3,
        "optionBlurbs": [
            "Incorrect: Deficit = Wt × 0.6 × (140 − 125) = 10 × 0.6 × 15 = 90 mmol (not 60), and 12 mmol/L/24 h risks osmotic demyelination.",
            "Incorrect: While deficit is 90 mmol, SA Table 10 caps correction strictly at 8 mmol/L/24 h and stops replacement at 135 mmol/L.",
            "Incorrect: 150 omits the 0.6 total body water factor.",
            "Correct: Deficit = 10 × 0.6 × (140 − 125) = 90 mmol. Table 10 targets 4 mmol/L/24 h (max 8 mmol/L/24 h) and stops active Na⁺ replacement once serum Na⁺ reaches 135 mmol/L."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), Table 10, p. 48"
    },
    {
        "id": "tb-mcq-05",
        "topic": "tb",
        "subtopic": "SHINE Eligibility Without CXR",
        "stem": "At a rural clinic with NO chest X-ray available, which of the following children with a clinical TB symptom score ≥ 11 (first episode, no danger signs, no SAM) is eligible for the 4-month SHINE regimen (2HRZE/2HR)?",
        "options": [
            "A 5-year-old HIV-negative girl with no asymmetric wheeze.",
            "A 10-year-old HIV-negative boy with no asymmetric wheeze.",
            "A 4-year-old child living with HIV on ALD 1 for 12 months with VL < 50 c/mL.",
            "A 2-month-old HIV-negative infant with mild cough and weight faltering."
        ],
        "correct": 0,
        "optionBlurbs": [
            "Correct: Without a CXR, SHINE eligibility is restricted strictly to age 3 months to < 8 years AND HIV-negative (with no danger signs, SAM, or asymmetric wheeze).",
            "Incorrect: Without a CXR, the upper age cap is < 8 years (3 mo to < 16 y requires a CXR to exclude cavitary/severe adult-type disease).",
            "Incorrect: CLHIV are NOT eligible for SHINE without a CXR (even if virally suppressed on ART > 3 months).",
            "Incorrect: Infants < 3 months of age are excluded from the 4-month SHINE regimen."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 32–37"
    },
    {
        "id": "tb-mcq-06",
        "topic": "tb",
        "subtopic": "AT-DILI Stop Thresholds",
        "stem": "A 7-year-old boy on Week 3 of 2HRZE/4HR for pulmonary TB develops nausea, abdominal pain, and dark urine. Labs: ALT 128 IU/L (ULN 40), ALP 190 IU/L, Total Bilirubin 26 µmol/L, INR 1.1. What is the correct immediate management?",
        "options": [
            "Continue HRZE and repeat ALT in 1 week because ALT is < 200 IU/L (5× ULN) and bilirubin is < 34 µmol/L.",
            "Stop H, R, and Z immediately because he is SYMPTOMATIC with ALT ≥ 100 IU/L; keep liver-friendly cover if severely ill and monitor LFTs/INR.",
            "Stop Pyrazinamide only and continue H, R, and E while monitoring LFTs every 3 days.",
            "Refer immediately to a liver transplant unit for acute liver failure because ALT > 100 IU/L with symptoms."
        ],
        "correct": 1,
        "optionBlurbs": [
            "Incorrect: The ≥ 200 IU/L threshold applies ONLY to ASYMPTOMATIC patients; once symptomatic, ALT ≥ 100 IU/L requires immediate cessation.",
            "Correct: SA Paediatric TB Guideline AT-DILI stop rules: stop H, R, Z if SYMPTOMATIC with ALT ≥ 100 IU/L OR Total Bilirubin ≥ 34 µmol/L, OR ASYMPTOMATIC with ALT ≥ 200 IU/L.",
            "Incorrect: Continuing INH and Rifampicin during active symptomatic DILI risks progression to fulminant liver failure.",
            "Incorrect: Presumed acute liver failure referral is triggered by INR ≥ 1.5 (his INR is 1.1)."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 67–70"
    },
    {
        "id": "tb-mcq-07",
        "topic": "tb",
        "subtopic": "Perinatal TB & Repeat BCG",
        "stem": "A healthy term HIV-negative newborn receives BCG at birth. On Day 5 of life, her mother is diagnosed with sputum smear-positive drug-susceptible pulmonary TB. The infant is asymptomatic with a normal CXR. What is the correct feeding, TPT, and BCG plan?",
        "options": [
            "Separate the infant from the mother for 2 weeks, start 6H, and do not repeat BCG.",
            "Keep mother and baby together (mother wears surgical mask), start 6H for 6 months, and repeat BCG at 14 weeks.",
            "Keep mother and baby together (mother wears surgical mask until ≥ 2w effective Rx / smear-negative), start 3RH TPT, and give a REPEAT BCG 24 hours after completing 3RH.",
            "Keep mother and baby together, defer TPT until 6 weeks to protect BCG, and monitor weight weekly."
        ],
        "correct": 2,
        "optionBlurbs": [
            "Incorrect: Do NOT separate mother and baby for DS-TB (breastfeeding is vital); mother wears a surgical mask until ≥ 2 weeks effective Rx / smear-negative. Also HIV-negative exposed newborns receive 3RH, and BCG must be repeated after early TPT.",
            "Incorrect: 6H is used for HIV-exposed/positive newborns on ART/NVP (to avoid rifampicin interaction); HIV-negative newborns get 3RH, and repeat BCG is given 24 h after completing TPT.",
            "Correct: Never separate mother and baby in DS-TB (surgical mask until ≥ 2w effective Rx). HIV-negative exposed newborns receive 3RH. Because TPT started in the first 6 weeks kills live BCG, administer a REPEAT BCG 24 hours after completing TPT.",
            "Incorrect: Never defer TPT in a newborn actively exposed to an infectious TB mother — newborns have extreme risk of rapid TBM/miliary TB."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 51–57"
    },
    {
        "id": "tb-mcq-08",
        "topic": "tb",
        "subtopic": "Communicating Hydrocephalus in TBM",
        "stem": "A 3-year-old boy with Stage 2 TBM develops progressive drowsiness and bulging fontanelle/headache. Urgent CT brain demonstrates communicating hydrocephalus with basal meningeal enhancement. What is the first-line medical therapy in the 2024 SA Paediatric TB Guideline?",
        "options": [
            "Urgent ventriculoperitoneal (VP) shunt before trialling medical therapy.",
            "IV Mannitol 1 g/kg Q6H for 7 days plus oral Prednisone 4 mg/kg/day.",
            "Oral Acetazolamide 10 mg/kg/day alone for 2 weeks.",
            "Oral Furosemide 1 mg/kg/day (divided BD) PLUS Acetazolamide 50 mg/kg/day (divided Q6H) for 1 month, alongside TBM therapy and steroids."
        ],
        "correct": 3,
        "optionBlurbs": [
            "Incorrect: Non-communicating (obstructive) hydrocephalus requires urgent neurosurgical diversion (EVD/VP shunt), whereas communicating hydrocephalus is managed medically first.",
            "Incorrect: Scheduled Q6H mannitol for 7 days causes rebound ICP, osmolar injury, and dehydration.",
            "Incorrect: 10 mg/kg/day of acetazolamide alone is subtherapeutic for TBM hydrocephalus.",
            "Correct: SA Paediatric TB Guideline recommends Furosemide 1 mg/kg/day divided BD + Acetazolamide 50 mg/kg/day divided Q6H for 1 month for communicating hydrocephalus in TBM."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 46–48"
    },
    {
        "id": "tb-mcq-09",
        "topic": "tb",
        "subtopic": "SHINE Eligibility in CLHIV",
        "stem": "An 8-year-old girl living with HIV presents with uncomplicated right hilar lymphadenopathy on CXR (no airway compression, no consolidation > 1 lobe, no danger signs, no SAM, respiratory Xpert Ultra trace/smear-negative). Under what exact HIV criteria does she qualify for the 4-month SHINE regimen?",
        "options": [
            "She has been on ART for > 3 months AND has a documented viral load < 1,000 c/mL within the prior 3 months.",
            "She is on ART for any duration with a CD4 count > 200 cells/µL.",
            "CLHIV are never eligible for the 4-month SHINE regimen and must always receive 6 months.",
            "She has been on ART for > 6 months AND has a viral load < 50 c/mL."
        ],
        "correct": 0,
        "optionBlurbs": [
            "Correct: With a qualifying CXR, CLHIV aged 3 mo to < 16 y qualify for SHINE (2HRZE/2HR) ONLY if on ART > 3 months AND VL < 1,000 c/mL within the prior 3 months.",
            "Incorrect: CD4 > 200 alone without ART > 3 months and recent VL < 1,000 c/mL does not meet SA SHINE criteria.",
            "Incorrect: Virally suppressed CLHIV on stable ART > 3 months WITH a qualifying CXR ARE eligible for SHINE.",
            "Incorrect: The SA guideline specifies > 3 months on ART and VL < 1,000 c/mL (not > 6 months and < 50 c/mL)."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 34–37"
    },
    {
        "id": "tb-mcq-10",
        "topic": "tb",
        "subtopic": "TBM Duration in CLHIV",
        "stem": "A 5-year-old boy living with HIV is diagnosed with TB meningitis (rifampicin-susceptible). What is the total treatment duration and daily Rifampicin target dose under the 2024 SA Paediatric TB Guideline?",
        "options": [
            "6 months of HRZEth with Rifampicin 15 mg/kg/day.",
            "9 months of single-phase HRZEth with Rifampicin 22.5–30 mg/kg/day (max 900 mg) plus Prednisone 2 mg/kg/day × 4w then 2w taper.",
            "12 months (2HRZEth / 10HR) with Rifampicin 15 mg/kg/day.",
            "6 months of HRZEth with Rifampicin 22.5–30 mg/kg/day regardless of HIV status."
        ],
        "correct": 1,
        "optionBlurbs": [
            "Incorrect: 6 months is for HIV-negative children, and 15 mg/kg/day is the standard pulmonary dose, not the high TBM dose.",
            "Correct: SA TBM single-phase regimen is 6 months for HIV-negative children and 9 months for CLHIV, using high-dose H 15–20, R 22.5–30 (max 900 mg), Z 35–45, Ethionamide 17.5–22.5 mg/kg/d + Prednisone.",
            "Incorrect: South Africa uses a 6-month (HIV-neg) or 9-month (CLHIV) intensified 4-drug single-phase TBM regimen rather than the WHO 12-month standard-dose regimen.",
            "Incorrect: HIV status changes the SA TBM duration from 6 months (HIV-negative) to 9 months (CLHIV)."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 44–46"
    },
    {
        "id": "tb-mcq-11",
        "topic": "tb",
        "subtopic": "AT-DILI R-Ratio & Rechallenge",
        "stem": "A 9-year-old child develops AT-DILI on Day 18 of 2HRZE/4HR. Labs show ALT 280 IU/L (ULN 40 → 7× ULN), ALP 220 IU/L (ULN 220 → 1× ULN), Total Bilirubin 42 µmol/L, INR 1.2. What is the injury pattern (R-ratio) and when/how should TB drugs be rechallenged?",
        "options": [
            "Cholestatic pattern (R = 1.0); rechallenge Pyrazinamide first once ALT < 100 IU/L.",
            "Mixed pattern (R = 3.5); restart all four drugs simultaneously once bilirubin < 34 µmol/L.",
            "Hepatocellular pattern (R = 7.0); rechallenge sequentially once ALT and bilirubin are < 2× ULN (Rifampicin or INH first, check ALT at 2–3 days, then add second; often omit PZA and extend total Rx to 9 months).",
            "Hepatocellular pattern (R = 7.0); permanently discontinue both Rifampicin and INH and switch to a 12-month levofloxacin/ethambutol regimen."
        ],
        "correct": 2,
        "optionBlurbs": [
            "Incorrect: R = (ALT/ULN) ÷ (ALP/ULN) = 7 ÷ 1 = 7.0 (≥ 5 = hepatocellular, not cholestatic), and PZA is the most hepatotoxic and typically omitted.",
            "Incorrect: Never restart all four drugs together after DILI — you will not know which drug caused recurrence and risk fulminant hepatitis.",
            "Correct: R = 7.0 (≥ 5 = hepatocellular, classic for H/Z). Rechallenge once ALT & Bilirubin fall < 2× ULN by introducing Rifampicin or INH first, checking ALT after 2–3 days, then adding the other; PZA is frequently omitted with total duration extended to 9 months.",
            "Incorrect: Permanently abandoning both Rifampicin and INH without sequential rechallenge compromises cure rates unnecessarily."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 67–70"
    },
    {
        "id": "tb-mcq-12",
        "topic": "tb",
        "subtopic": "Treatment Interruptions on SHINE",
        "stem": "A 5-year-old boy on the 4-month SHINE regimen (2HRZE/2HR) completes 6 weeks of treatment, then misses 5 consecutive weeks of therapy because the family travelled. He returns clinically stable with no new symptoms. How should his TB treatment be managed?",
        "options": [
            "Simply add the 5 missed weeks onto the 4-month regimen (total 4 months of doses).",
            "Classify as Lost to Follow-Up (LTFU), repeat Xpert Ultra, and restart from Day 1.",
            "Stop TB treatment because he already completed 6 weeks and is clinically well.",
            "Extend his regimen from 4 months to the full 6-month standard regimen (2HRZE/4HR) because his interruption exceeded 1 month (but is < 2 months)."
        ],
        "correct": 3,
        "optionBlurbs": [
            "Incorrect: Adding missed doses applies to interruptions < 1 month; an interruption > 1 month on the 4-month SHINE regimen loses eligibility for the shortened course.",
            "Incorrect: LTFU is defined strictly as ≥ 2 consecutive months of treatment interruption (5 weeks is < 2 months).",
            "Incorrect: Stopping at 6 weeks guarantees high relapse and drug-resistance risk.",
            "Correct: Under the 2024 SA guideline, an interruption > 1 month (but < 2 months) on the 4-month SHINE regimen requires extending treatment to the 6-month standard regimen."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 70–71"
    },
    {
        "id": "tb-mcq-13",
        "topic": "tb",
        "subtopic": "Ethambutol vs Ethionamide in Young Infants",
        "stem": "A 6-week-old infant weighing 2.7 kg is diagnosed with drug-susceptible pulmonary TB. Why does South Africa use 4 drugs in the intensive phase, and which 4th drug may replace Ethambutol in this infant?",
        "options": [
            "4 drugs are used due to high HIV prevalence and > 5% INH mono-resistance; Ethionamide may replace Ethambutol in infants < 3 months or < 3 kg.",
            "3 drugs (HRZ) are used because Ethambutol causes irreversible optic neuritis below 5 years of age.",
            "4 drugs are used; Levofloxacin replaces Ethambutol in all infants < 3 months.",
            "4 drugs are used; Streptomycin replaces Ethambutol in infants < 3 kg."
        ],
        "correct": 0,
        "optionBlurbs": [
            "Correct: South Africa mandates 4-drug intensive phases (HRZE) due to high HIV burden and > 5% INH mono-resistance, and specifically allows Ethionamide to replace Ethambutol in infants < 3 months or < 3 kg.",
            "Incorrect: Ethambutol at 20 (15–25) mg/kg/d is safe in young children and is standard in SA intensive phases; 3-drug HRZ is not SA standard.",
            "Incorrect: Levofloxacin is reserved for DR-TB or liver-sparing regimens, not routine infant DS-TB.",
            "Incorrect: Injectable aminoglycosides like streptomycin cause irreversible ototoxicity and are avoided in paediatric DS-TB."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 32–33, 42"
    },
    {
        "id": "tb-mcq-14",
        "topic": "tb",
        "subtopic": "Osteoarticular (Bone/Joint) TB Duration",
        "stem": "An 11-year-old boy is diagnosed with drug-susceptible thoracic spinal TB (Pott disease) without CNS parenchymal involvement. What is the standard South African treatment duration?",
        "options": [
            "6 months (2HRZE / 4HR) if HIV-negative, or 9 months if HIV-positive.",
            "12 months total (2 months HRZE intensive phase followed by 10 months HR continuation phase).",
            "6 months single-phase high-dose HRZEth plus Prednisone.",
            "9 months (2HRZE / 7HR) regardless of HIV status."
        ],
        "correct": 1,
        "optionBlurbs": [
            "Incorrect: 6 months is insufficient for bone/joint/spinal TB and carries high relapse and spinal deformity risk.",
            "Correct: Osteoarticular (bone, joint, and spinal) TB requires 12 months of therapy: 2HRZE followed by 10HR.",
            "Incorrect: 6-month high-dose HRZEth is the TBM/miliary TB regimen, not bone/joint TB.",
            "Incorrect: Standard SA duration for osteoarticular TB is 12 months, not 9 months."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 42–44"
    },
    {
        "id": "tb-mcq-15",
        "topic": "tb",
        "subtopic": "Repeat BCG in CLHIV",
        "stem": "A 3-week-old HIV-positive newborn who received BCG at birth completes 6H TPT at 7 months of age after maternal TB exposure. Under what exact conditions may a repeat BCG vaccination be administered?",
        "options": [
            "Repeat BCG is strictly contraindicated in all HIV-positive children regardless of ART or CD4.",
            "Give repeat BCG 24 hours after completing 6H regardless of ART status or CD4 percentage.",
            "Give repeat BCG 24 hours after completing 6H ONLY if the child is on ART, clinically well, and has a CD4 > 25%.",
            "Wait 2 months after completing 6H before giving repeat BCG."
        ],
        "correct": 2,
        "optionBlurbs": [
            "Incorrect: HIV-positive children who are immunologically reconstituted on ART (well, CD4 > 25%) CAN safely receive BCG/repeat BCG under SA guidelines.",
            "Incorrect: Giving live BCG to an untreated or severely immunosuppressed CLHIV risks fatal disseminated BCG disease.",
            "Correct: Repeat BCG is given 24 hours after completing INH/Rifampicin-based TPT/TB Rx, and in CLHIV ONLY when on ART, clinically well, and CD4 > 25%.",
            "Incorrect: A 2-month washout applies after bedaquiline or clofazimine (5 days after rifapentine), not after standard INH (6H)."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 54–57"
    },
    {
        "id": "tb-mcq-16",
        "topic": "tb",
        "subtopic": "Severe Symptomatic TBM Hyponatraemia",
        "stem": "A 12 kg toddler with TBM suddenly develops focal-to-generalised seizures; bedside glucose is 5.4 mmol/L and venous Na⁺ is 116 mmol/L. What is the immediate sodium resuscitation order per SA Paediatric TB Guideline Table 10?",
        "options": [
            "Infuse 0.9% NaCl at 10 mL/kg over 1 hour and repeat Na⁺ in 6 hours.",
            "Restrict all IV fluids to 50% maintenance and give oral salt sachets via NGT.",
            "Infuse 3% NaCl 10 mL/kg IV push over 10 minutes to raise Na⁺ rapidly to 130 mmol/L.",
            "Infuse 3% NaCl 3–5 mL/kg (36–60 mL) IV over 1 hour to terminate hyponatraemic seizures, while respecting the 8 mmol/L/24 h safety ceiling."
        ],
        "correct": 3,
        "optionBlurbs": [
            "Incorrect: 0.9% NaCl alone will not reliably terminate acute hyponatraemic seizures at Na⁺ 116 mmol/L and may even worsen hyponatraemia in SIADH.",
            "Incorrect: Fluid restriction alone is too slow for active hyponatraemic seizures.",
            "Incorrect: 10 mL/kg rapid push over-corrects Na⁺ and precipitates osmotic demyelination syndrome.",
            "Correct: For severe symptomatic hyponatraemia (< 120 mmol/L with seizures/coma), SA Table 10 prescribes 3% NaCl bolus 3–5 mL/kg (36–60 mL for 12 kg) IV over 1 hour, while capping total 24-hour rise at 8 mmol/L."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), Table 10, p. 48"
    },
    {
        "id": "tb-mcq-17",
        "topic": "tb",
        "subtopic": "High-Risk TB Investigation Rule",
        "stem": "A 14-month-old infant with severe acute malnutrition (SAM) presents with a 5-day history of cough and mild fever (no known TB contact). Should you wait until symptoms exceed 2 weeks before investigating for TB?",
        "options": [
            "No — children < 2 years, CLHIV, and children with SAM are high-risk groups who must be investigated for TB regardless of symptom duration.",
            "Yes — cough and fever must persist > 2 weeks to avoid over-investigating viral URTIs.",
            "Only investigate if a Mantoux TST is ≥ 10 mm first.",
            "Defer TB investigation until nutritional rehabilitation (Phase 2) is reached."
        ],
        "correct": 0,
        "optionBlurbs": [
            "Correct: High-risk children (< 2 years, CLHIV, and SAM) progress rapidly to disseminated TB and MUST be investigated for TB regardless of how short the symptom duration is.",
            "Incorrect: Waiting > 2 weeks in a 14-month-old with SAM risks missed miliary TB/TBM and death.",
            "Incorrect: TST is frequently false-negative (anergic) in SAM and young infants; never gate investigation on TST.",
            "Incorrect: Active TB must be actively sought on admission in SAM so treatment starts early."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 26–29"
    },
    {
        "id": "tb-mcq-18",
        "topic": "tb",
        "subtopic": "SHINE CXR Exclusion Features",
        "stem": "A 9-year-old HIV-negative girl (weight 28 kg, first TB episode, no SAM, respiratory smear-negative) has a chest X-ray performed to assess eligibility for the 4-month SHINE regimen. Which CXR finding EXCLUDES her from the 4-month regimen and mandates 6 months (2HRZE/4HR)?",
        "options": [
            "Uncomplicated right paratracheal lymphadenopathy without tracheal narrowing.",
            "Right upper lobe consolidation with a 2 cm thick-walled cavity (or consolidation involving > 1 lobe / airway compression).",
            "A small unilateral simple pleural effusion with no mediastinal shift.",
            "Minimal right lower lobe opacity occupying less than one lobe."
        ],
        "correct": 1,
        "optionBlurbs": [
            "Incorrect: Uncomplicated intrathoracic lymphadenopathy without airway compression is explicitly eligible for SHINE.",
            "Correct: Any cavitary disease, consolidation ≥ 1 full lobe, airway compression by lymph nodes, or miliary pattern classifies PTB as SEVERE and excludes the 4-month SHINE regimen.",
            "Incorrect: A simple uncomplicated pleural effusion without empyema/large shift is eligible for SHINE.",
            "Incorrect: Consolidation < 1 lobe without cavities is non-severe PTB and eligible for SHINE."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 34–37"
    },
    {
        "id": "tb-mcq-19",
        "topic": "tb",
        "subtopic": "Asymptomatic AT-DILI Threshold",
        "stem": "A 12-year-old boy on Week 4 of 2HRZE/4HR has routine bloods checked for another reason. He feels completely well (zero nausea, vomiting, abdominal pain, or jaundice). Labs: ALT 165 IU/L, Total Bilirubin 14 µmol/L, INR 1.0. What is the correct action?",
        "options": [
            "Stop H, R, and Z immediately because ALT > 100 IU/L.",
            "Stop Rifampicin and Pyrazinamide immediately and switch to Ethambutol + Levofloxacin.",
            "Continue TB treatment with close clinical education and repeat ALT/bilirubin in 3–7 days (asymptomatic stop threshold is ALT ≥ 200 IU/L).",
            "Halve the dose of Isoniazid and Pyrazinamide for 2 weeks."
        ],
        "correct": 2,
        "optionBlurbs": [
            "Incorrect: ALT ≥ 100 IU/L is the stop threshold for SYMPTOMATIC patients; transient asymptomatic mild transaminitis (hepatic adaptation) often resolves without interrupting TB Rx.",
            "Incorrect: Prematurely stopping first-line drugs below the asymptomatic 200 IU/L cutoff risks treatment failure.",
            "Correct: In an ASYMPTOMATIC patient with normal bilirubin and INR, TB drugs are stopped only when ALT ≥ 200 IU/L. Counsel carefully on red-flag symptoms and recheck LFTs closely.",
            "Incorrect: Halving TB drug doses promotes drug resistance and is never recommended."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 67–69"
    },
    {
        "id": "tb-mcq-20",
        "topic": "tb",
        "subtopic": "Repeat BCG Washout After DR-TB Drugs",
        "stem": "A 4-week-old newborn exposed to MDR-TB receives a bedaquiline-containing preventive/treatment regimen in the first months of life. How long after completing bedaquiline (or clofazimine) must you wait before administering a repeat BCG vaccination?",
        "options": [
            "24 hours after the last dose.",
            "5 days after the last dose.",
            "2 weeks after the last dose.",
            "2 months after the last dose (due to the prolonged terminal half-life of bedaquiline/clofazimine)."
        ],
        "correct": 3,
        "optionBlurbs": [
            "Incorrect: 24 hours is the washout after standard INH/Rifampicin regimens, not bedaquiline/clofazimine.",
            "Incorrect: 5 days is the washout after rifapentine (3HP).",
            "Incorrect: Bedaquiline and clofazimine have extremely long tissue half-lives; 2 weeks is still inhibitory to live BCG.",
            "Correct: Repeat BCG is given 24 hours after INH/Rifampicin, 5 days after rifapentine, and 2 MONTHS after bedaquiline or clofazimine."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 54–57"
    },
    {
        "id": "tb-mcq-21",
        "topic": "tb",
        "subtopic": "Exposed Newborn TPT (HIV-Exposed Infant)",
        "stem": "A 10-day-old HIV-exposed infant (birth HIV-PCR negative, currently receiving dual AZT + NVP prophylaxis) has a mother newly diagnosed with smear-positive DS-TB. The infant is well with a normal CXR. Which TPT regimen should this newborn receive?",
        "options": [
            "6H (daily isoniazid 10 mg/kg/day for 6 months + pyridoxine) — avoids rifampicin interaction with NVP.",
            "3RH (daily rifampicin + isoniazid for 3 months) because it is shorter and better tolerated.",
            "3HP (weekly isoniazid + rifapentine) starting at 4 weeks of age.",
            "No TPT is required while the infant is taking AZT + NVP."
        ],
        "correct": 0,
        "optionBlurbs": [
            "Correct: HIV-exposed or HIV-positive infants on NVP, DTG, or LPV/r receive 6H TPT to avoid potent rifampicin drug–drug interactions (whereas HIV-negative infants receive 3RH).",
            "Incorrect: Rifampicin significantly reduces NVP levels, compromising vertical HIV prophylaxis.",
            "Incorrect: 3HP is not licensed/used in neonates or infants < 2 years.",
            "Incorrect: Antiretrovirals offer zero protection against TB; exposed newborns urgently need TPT."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 52–55"
    },
    {
        "id": "tb-mcq-22",
        "topic": "tb",
        "subtopic": "Standard Paediatric DS-TB Target Doses",
        "stem": "Which set of daily target doses (mg/kg/day) matches the 2024 South African Paediatric DS-TB Guideline for standard pulmonary TB (using HRZ 50/75/150 mg DT + E 400 mg)?",
        "options": [
            "H 5 mg/kg, R 10 mg/kg, Z 25 mg/kg, E 15 mg/kg.",
            "H 10 (7–15) mg/kg, R 15 (10–20) mg/kg, Z 35 (30–40) mg/kg, E 20 (15–25) mg/kg.",
            "H 20 mg/kg, R 25 mg/kg, Z 40 mg/kg, E 25 mg/kg.",
            "H 10 mg/kg, R 10 mg/kg, Z 30 mg/kg, E 15 mg/kg."
        ],
        "correct": 1,
        "optionBlurbs": [
            "Incorrect: Those are adult mg/kg doses; children metabolise first-line TB drugs faster and require higher mg/kg doses.",
            "Correct: Standard paediatric DS-TB target doses are H 10 (7–15), R 15 (10–20), Z 35 (30–40), and E 20 (15–25) mg/kg/day.",
            "Incorrect: H 15–20 and R 22.5–30 mg/kg/day are the intensified TBM/miliary TB doses (paired with Ethionamide, not Ethambutol).",
            "Incorrect: Rifampicin 10 mg/kg and Ethambutol 15 mg/kg sit at the bottom of the range rather than the SA paediatric targets (15 and 20 mg/kg)."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 42"
    },
    {
        "id": "tb-mcq-23",
        "topic": "tb",
        "subtopic": "TBM Steroid Regimen",
        "stem": "A 6-year-old boy (weight 20 kg) is admitted with Stage 2 TB meningitis. Alongside high-dose HRZEth, what is the recommended corticosteroid regimen under the 2024 SA Paediatric TB Guideline?",
        "options": [
            "Oral Prednisone 1 mg/kg/day for 2 weeks then stop abruptly.",
            "IV Hydrocortisone 4 mg/kg Q6H for 6 weeks.",
            "Oral Prednisone 2 mg/kg/day (40 mg/day; max 60 mg/day) for 4 weeks, followed by a 2-week taper.",
            "Corticosteroids are only indicated if the child is HIV-negative, as steroids increase mortality in HIV-associated TBM."
        ],
        "correct": 2,
        "optionBlurbs": [
            "Incorrect: 1 mg/kg/day for 2 weeks is too low and too short, risking rebound intracranial inflammation.",
            "Incorrect: Hydrocortisone has excessive mineralocorticoid activity and is not the TBM steroid of choice.",
            "Correct: SA Paediatric TB Guideline recommends Prednisone 2 mg/kg/day (max 60 mg/day) for 4 weeks followed by a 2-week taper (or IV dexamethasone equivalent if unable to take enterally).",
            "Incorrect: Adjunctive corticosteroids reduce mortality in TBM in BOTH HIV-negative and HIV-positive children."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 44–46"
    },
    {
        "id": "tb-mcq-24",
        "topic": "tb",
        "subtopic": "AT-DILI Cholestatic Pattern & Presumed Liver Failure",
        "stem": "A 10-year-old girl on Week 2 of 2HRZE/4HR develops jaundice and drowsiness. Labs: ALT 78 IU/L (ULN 40), ALP 620 IU/L (ULN 200), Total Bilirubin 86 µmol/L, INR 1.8. Which statement is most accurate?",
        "options": [
            "Do not stop TB drugs because ALT is < 100 IU/L.",
            "This is a pure hepatocellular pattern (R > 5) caused by Isoniazid; hold INH only and manage as outpatient.",
            "Stop TB drugs, give IM Vitamin K₁ 10 mg, and rechallenge in 48 hours.",
            "Stop TB drugs immediately (Total Bilirubin ≥ 34 µmol/L with symptoms), recognise the cholestatic pattern (R = 0.63; Rifampicin/co-amoxiclav classic), and refer urgently as presumed Acute Liver Failure (INR ≥ 1.5)."
        ],
        "correct": 3,
        "optionBlurbs": [
            "Incorrect: Total Bilirubin ≥ 34 µmol/L with symptoms is an independent mandatory stop criterion even when ALT < 100 IU/L.",
            "Incorrect: R = (78/40) ÷ (620/200) = 1.95 ÷ 3.1 = 0.63 (≤ 2 = cholestatic, classic for Rifampicin), and INR 1.8 with drowsiness is PALF requiring urgent inpatient/tertiary care.",
            "Incorrect: Never give Vitamin K₁ intramuscularly in coagulopathy (give IV), and never rechallenge at 48 hours during active liver failure.",
            "Correct: Symptomatic hyperbilirubinaemia (≥ 34 µmol/L) mandates stopping H, R, Z immediately; R = 0.63 (≤ 2) indicates cholestatic injury (classic for Rifampicin); and INR ≥ 1.5 triggers urgent referral as presumed acute liver failure."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), p. 67–69; SA STG 2.3.9"
    },
    {
        "id": "tb-mcq-25",
        "topic": "tb",
        "subtopic": "TBM Hyponatraemia Infusion Volume & Time",
        "stem": "A 10 kg child with TBM has asymptomatic Na⁺ 130 mmol/L (Deficit to 140 mmol/L = 60 mmol). Using SA Paediatric TB Guideline Table 10, what is the recommended correction time in hours and equivalent volume of 0.9% NaCl (0.154 mmol/mL)?",
        "options": [
            "Time = 20 hours [2 × (140 − 130)]; 0.9% NaCl volume = ~390 mL (60 ÷ 0.154), stopping replacement once Na⁺ reaches 135 mmol/L.",
            "Time = 10 hours [1 × (140 − 130)]; 0.9% NaCl volume = 600 mL.",
            "Time = 48 hours; 3% NaCl volume = 390 mL.",
            "Time = 6 hours; 0.9% NaCl volume = 117 mL."
        ],
        "correct": 0,
        "optionBlurbs": [
            "Correct: SA Table 10 formulas: Deficit = 10 × 0.6 × (140 − 130) = 60 mmol; 0.9% NaCl vol = 60 ÷ 0.154 = 389.6 mL (~390 mL); Time = 2 × (140 − 130) = 20 hours (always monitoring Na⁺ and stopping replacement at 135 mmol/L, max 8 mmol/L/24 h).",
            "Incorrect: Time formula is 2 × (140 − Na), not 1 × (140 − Na), and 60 ÷ 0.154 is 390 mL, not 600 mL.",
            "Incorrect: 390 mL of 3% NaCl would deliver 200 mmol Na⁺ (over 3× the deficit — lethal overcorrection; 3% NaCl volume for 60 mmol is 60 ÷ 0.513 = 117 mL).",
            "Incorrect: 117 mL is the volume of 3% NaCl (not 0.9% NaCl), and 6 hours is far too rapid."
        ],
        "reference": "SA Management of TB in Children & Adolescents (Sep 2024), Table 10, p. 48"
    }
]

HIV_FLASHCARDS = [
    {"id": "hiv-fc-01", "topic": "hiv", "q": "What is the 2026 weight & age threshold for TLD (TDF/3TC/DTG) initiation?", "a": "≥ 30 kg AND ≥ 10 years (lowered from 35 kg), with Counahan-Barratt eGFR > 80 (10–15 y) or MDRD > 50 (≥ 16 y).", "source": "SA HIV 2026"},
    {"id": "hiv-fc-02", "topic": "hiv", "q": "Distinguish TLD 1 / ALD 1 vs TLD 2 / ALD 2.", "a": "TLD 1 / ALD 1 = never failed prior ART regimen. TLD 2 / ALD 2 = failed prior regimen, switched with VL ≥ 50 c/mL, or perinatally infected adolescent with prior exposure.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-03", "topic": "hiv", "q": "How MUST pALD (60/30/5 mg) dispersible tablets be prepared?", "a": "Disperse ONLY in water: 15 mL for ≤ 3 tablets, 20 mL for ≥ 4 tablets. NEVER disperse in breast milk, formula, or food. Eligible: ≥ 2 kg, ≥ 4 weeks, ≥ 37 weeks CGA.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-04", "topic": "hiv", "q": "Are DTG 10 mg dispersible tablets bioequivalent mg-for-mg to DTG 50 mg film-coated tablets?", "a": "NO. DTG 30 mg dispersible (3 × 10 mg DT) is bioequivalent to DTG 50 mg film-coated.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-05", "topic": "hiv", "q": "What are the ONLY remaining indications for AZT in 2026 SA paediatric ART?", "a": "1) Preterm/LBW neonates (< 2 kg or < 37 weeks GA) on AZT + 3TC + NVP; 2) Renal failure + confirmed ABC hypersensitivity.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-06", "topic": "hiv", "q": "What is the 2026 higher-risk HEI maternal viral load cutoff?", "a": "Maternal delivery VL ≥ 50 copies/mL (lowered from ≥ 1,000 c/mL). All HEI start dual prophylaxis (AZT BD + NVP OD) at birth until delivery VL is checked at Day 3–6.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-07", "topic": "hiv", "q": "Are HIV-exposed uninfected infants (HEI) still eligible for routine CPT in 2026?", "a": "NO. Routine CPT for HEI was discontinued in 2026. Confirmed HIV-infected infants remain eligible for CPT.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-08", "topic": "hiv", "q": "How long do higher-risk breastfed HEI (maternal VL ≥ 50) receive AZT and NVP?", "a": "AZT BD for 6 weeks + NVP OD for at least 12 weeks, continuing NVP until maternal VL < 50 c/mL or 4 weeks after breastfeeding cessation.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-09", "topic": "hiv", "q": "How do you manage an abandoned newborn with unknown maternal HIV status?", "a": "Treat as higher-risk HEI: collect baseline HIV-PCR AND start dual prophylaxis (AZT 6 weeks + NVP 6 weeks).", "source": "SA HIV 2026"},
    {"id": "hiv-fc-10", "topic": "hiv", "q": "What is the 2026 HIV testing algorithm by age (< 18 mo, 18–24 mo, > 2 y)?", "a": "< 18 mo: PCR + confirmatory PCR. 18–24 mo: Rapid + confirmatory PCR (start ART immediately, don’t wait for PCR). > 2 y: 3-test RDT algorithm (discrepant → lab ELISA).", "source": "SA HIV 2026"},
    {"id": "hiv-fc-11", "topic": "hiv", "q": "What is the 2026 VL and eGFR monitoring schedule after starting ART?", "a": "1st VL & eGFR after 3 dispensing cycles (3 DCs), 2nd at 10 DCs, then 12-monthly once suppressed (< 50 c/mL).", "source": "SA HIV 2026"},
    {"id": "hiv-fc-12", "topic": "hiv", "q": "Give the Counahan-Barratt eGFR formula and TDF cutoff for 10–15-year-olds.", "a": "eGFR = [Height (cm) × 40] ÷ Serum Cr (µmol/L). Must be > 80 mL/min/1.73 m² for TDF in 10–15 y (MDRD > 50 in ≥ 16 y; Cr < 85 µmol/L in pregnancy).", "source": "SA HIV 2026"},
    {"id": "hiv-fc-13", "topic": "hiv", "q": "What is the expected benign DTG effect on serum creatinine?", "a": "DTG inhibits OCT2 tubular creatinine secretion → benign Cr rise < 30 µmol/L (≤ 15%) in Month 1 that plateaus. NOT true renal impairment.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-14", "topic": "hiv", "q": "What does a NEGATIVE reflexive DTG Drug-Level Test (DLT) mean?", "a": "No DTG ingested in the past 5 days → DRT is NOT performed. Intensify adherence support and repeat VL after 3 months.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-15", "topic": "hiv", "q": "When is DRT allowed on TLD 1 / ALD 1 (without prior failure)?", "a": "After ≥ 9 mo & ≥ 2 VLs ≥ 1,000 + positive DLT with special circumstances: AHD, rifampicin/cation/AED interaction, or perinatally infected adolescent.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-16", "topic": "hiv", "q": "Which PI replaced LPV/r as the preferred protease inhibitor in 2026?", "a": "Atazanavir/ritonavir (ATV/r) — except during rifampicin TB treatment (rifampicin is contraindicated with ATV/r; use LPV/r if PI needed with rifampicin).", "source": "SA HIV 2026"},
    {"id": "hiv-fc-17", "topic": "hiv", "q": "Who approves ALL 3rd-line ART regimens in South Africa?", "a": "ADReC (National Third-Line Committee: TLART@HEALTH.GOV.ZA). Never switch empirically off DTG without confirmed InSTI resistance.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-18", "topic": "hiv", "q": "Define Advanced HIV Disease (AHD) in children < 5 years vs ≥ 5 years.", "a": "< 5 years: ALL CLHIV UNLESS > 1 year on ART and clinically stable. ≥ 5 years: CD4 ≤ 200 cells/µL or WHO Stage 3/4.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-19", "topic": "hiv", "q": "ART deferral rules: Pulmonary TB vs TBM vs Cryptococcal Meningitis.", "a": "Non-CNS DS-TB: CD4 < 50 start ≤ 2 w; CD4 ≥ 50 defer 8 w in adults/adolescents, but CHILDREN start as soon as tolerated (≤ 2 w). TBM: defer 4–8 w. Cryptococcal meningitis: defer 4–6 w (CrAg+ CSF-neg: start ART immediately!).", "source": "SA HIV 2026"},
    {"id": "hiv-fc-20", "topic": "hiv", "q": "Is routine serum CrAg screening recommended in children < 10 years?", "a": "NO — routine CrAg screening is NOT recommended under 10 years of age.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-21", "topic": "hiv", "q": "How do you dose DTG during and after rifampicin TB treatment?", "a": "Double DTG to 12-hourly during rifampicin AND continue 12-hourly DTG for 2 full weeks AFTER stopping rifampicin.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-22", "topic": "hiv", "q": "DTG interaction rules: Calcium/Iron vs Mg/Al antacids.", "a": "Ca/Fe: safe with DTG when taken WITH food (separate Ca & Fe by 4 h). Mg/Al antacids: give 2 h AFTER or 6 h BEFORE DTG regardless of food.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-23", "topic": "hiv", "q": "TPT regimen by group: CLHIV < 25 kg, HIV-neg < 25 kg, ≥ 25 kg starting DTG, Pregnant WLHIV.", "a": "CLHIV < 25 kg → 6H (defer 14 w post-BCG if unexposed). HIV-neg < 25 kg → 3RH. ≥ 25 kg starting DTG → 12H (3HP only if already virally suppressed on DTG). Pregnant WLHIV → TPT only if AHD (CD4 ≤ 200 or WHO 3/4).", "source": "SA HIV 2026"},
    {"id": "hiv-fc-24", "topic": "hiv", "q": "Treatment and prophylaxis doses of Prednisone for Paradoxical TB-IRIS.", "a": "Treatment: 1.5 mg/kg/d × 2 w then 0.75 mg/kg/d × 2 w. Prophylaxis (CD4 ≤ 100 & TB Rx < 30 d): 40 mg/d × 2 w then 20 mg/d × 2 w.", "source": "SA HIV 2026"},
    {"id": "hiv-fc-25", "topic": "hiv", "q": "What are the 3 Electronic Gatekeeping (EGK) codes for maternal/VTP HIV viral loads?", "a": "C#Antenatal, C#Delivery, and C#Postnatal.", "source": "SA HIV 2026"}
]

TB_FLASHCARDS = [
    {"id": "tb-fc-01", "topic": "tb", "q": "What total score on the SA TB Treatment Decision Algorithm triggers empiric TB treatment?", "a": "Score ≥ 11. Highest weights: Fever > 2w (+10), Haemoptysis (+9), Typical lymph nodes (+7), Night sweats (+6), Cough > 2w (+5), Weight loss (+5), Lethargy (+4), Tachycardia (+4), Tachypnoea (+2).", "source": "SA TB 2024"},
    {"id": "tb-fc-02", "topic": "tb", "q": "Which 3 high-risk paediatric groups must be investigated for TB regardless of symptom duration?", "a": "1) Children < 2 years, 2) Children living with HIV (CLHIV), 3) Children with Severe Acute Malnutrition (SAM).", "source": "SA TB 2024"},
    {"id": "tb-fc-03", "topic": "tb", "q": "Why does South Africa include Ethambutol (E) in ALL intensive phases (4 drugs)?", "a": "Due to high HIV prevalence and > 5% INH mono-resistance. Ethionamide may replace Ethambutol in infants < 3 months or < 3 kg.", "source": "SA TB 2024"},
    {"id": "tb-fc-04", "topic": "tb", "q": "SHINE 4-month (2HRZE/2HR) age & HIV eligibility WITH CXR vs WITHOUT CXR.", "a": "With CXR: 3 mo to < 16 y (CLHIV eligible if on ART > 3 mo & VL < 1,000 in prior 3 mo). Without CXR: strictly 3 mo to < 8 y AND HIV-negative.", "source": "SA TB 2024"},
    {"id": "tb-fc-05", "topic": "tb", "q": "Does an AFB smear-positive lymph node FNA exclude the 4-month SHINE regimen?", "a": "NO! Only RESPIRATORY AFB smear-positivity excludes SHINE. Isolated cervical TB lymphadenitis with smear-positive FNA remains eligible.", "source": "SA TB 2024"},
    {"id": "tb-fc-06", "topic": "tb", "q": "List the CXR findings that define NON-SEVERE PTB eligible for 4-month SHINE.", "a": "Uncomplicated intrathoracic LN (no airway compression), simple pleural effusion, consolidation < 1 lobe, NO cavities, NO miliary pattern.", "source": "SA TB 2024"},
    {"id": "tb-fc-07", "topic": "tb", "q": "List the standard paediatric DS-TB target doses (mg/kg/day) for H, R, Z, E.", "a": "H 10 (7–15), R 15 (10–20), Z 35 (30–40), E 20 (15–25) mg/kg/day. FDC: HRZ 50/75/150 mg DT + E 400 mg.", "source": "SA TB 2024"},
    {"id": "tb-fc-08", "topic": "tb", "q": "What is the treatment duration for osteoarticular (bone/joint/spinal) TB?", "a": "12 months total: 2HRZE intensive phase + 10HR continuation phase.", "source": "SA TB 2024"},
    {"id": "tb-fc-09", "topic": "tb", "q": "How is Miliary TB treated if the lumbar puncture CSF is completely normal?", "a": "Still treat identically to TBM! ALL miliary TB receives the intensified TBM regimen (6 mo HIV-neg / 9 mo CLHIV of high-dose HRZEth + Prednisone).", "source": "SA TB 2024"},
    {"id": "tb-fc-10", "topic": "tb", "q": "State the SA TBM single-phase drug doses and duration.", "a": "6 mo (HIV-neg) or 9 mo (CLHIV): H 15–20 (max 450), R 22.5–30 (max 900), Z 35–45 (max 2,000), Ethionamide 17.5–22.5 (max 1,000) mg/kg/d.", "source": "SA TB 2024"},
    {"id": "tb-fc-11", "topic": "tb", "q": "What is the Prednisone dose and taper for paediatric TBM?", "a": "Prednisone 2 mg/kg/day (max 60 mg/day) for 4 weeks, followed by a 2-week taper.", "source": "SA TB 2024"},
    {"id": "tb-fc-12", "topic": "tb", "q": "Medical management of communicating hydrocephalus in TBM.", "a": "Furosemide 1 mg/kg/day divided BD + Acetazolamide 50 mg/kg/day divided Q6H for 1 month (non-communicating needs shunt/EVD).", "source": "SA TB 2024"},
    {"id": "tb-fc-13", "topic": "tb", "q": "SA Table 10 TBM Hyponatraemia formulas (Deficit, 0.9% NaCl, 3% NaCl, Time).", "a": "Deficit = Wt × 0.6 × (140 − Na). 0.9% NaCl = Deficit ÷ 0.154. 3% NaCl = Deficit ÷ 0.513. Time (h) = 2 × (140 − Na).", "source": "SA TB 2024"},
    {"id": "tb-fc-14", "topic": "tb", "q": "TBM Hyponatraemia correction targets, max rate, stop level, and seizure bolus.", "a": "Target 4 mmol/L/24 h, MAX 8 mmol/L/24 h, stop replacement at 135 mmol/L. Severe symptomatic (< 120): 3% NaCl 3–5 mL/kg IV over 1 h.", "source": "SA TB 2024"},
    {"id": "tb-fc-15", "topic": "tb", "q": "Should a newborn be separated from a mother with DS-TB?", "a": "NO. Keep mother and baby together and breastfeed; mother wears a surgical mask until ≥ 2 weeks effective TB Rx / smear-negative.", "source": "SA TB 2024"},
    {"id": "tb-fc-16", "topic": "tb", "q": "When is a REPEAT BCG vaccination required?", "a": "Whenever TPT or TB treatment is started within the first 6 weeks of life (kills live birth BCG). Give repeat BCG 24 h after completing INH/Rif TPT/TB Rx.", "source": "SA TB 2024"},
    {"id": "tb-fc-17", "topic": "tb", "q": "Washout periods before repeat BCG: INH/Rif vs Rifapentine vs Bedaquiline/Clofazimine.", "a": "24 hours after INH/Rifampicin; 5 days after rifapentine; 2 months after bedaquiline or clofazimine.", "source": "SA TB 2024"},
    {"id": "tb-fc-18", "topic": "tb", "q": "Criteria for giving repeat BCG to an HIV-positive infant/child.", "a": "Must be on ART, clinically well, AND have CD4 > 25%.", "source": "SA TB 2024"},
    {"id": "tb-fc-19", "topic": "tb", "q": "Exposed newborn TPT: HIV-negative vs HIV-exposed/positive on NVP/DTG/LPV/r.", "a": "HIV-negative newborn → 3RH. HIV-exposed/positive newborn on NVP/DTG/LPV/r → 6H (avoids rifampicin interaction).", "source": "SA TB 2024"},
    {"id": "tb-fc-20", "topic": "tb", "q": "AT-DILI mandatory stop thresholds (Symptomatic vs Asymptomatic vs Liver Failure).", "a": "Symptomatic: ALT ≥ 100 IU/L OR Total Bili ≥ 34 µmol/L. Asymptomatic: ALT ≥ 200 IU/L. Refer as presumed ALF if INR ≥ 1.5.", "source": "SA TB 2024"},
    {"id": "tb-fc-21", "topic": "tb", "q": "How is the AT-DILI R-ratio calculated and interpreted?", "a": "R = (ALT/ULN) ÷ (ALP/ULN). R ≥ 5 = hepatocellular (H, Z, NVP, EFV, IRIS). R ≤ 2 = cholestatic (Rifampicin, co-amoxiclav).", "source": "SA TB 2024"},
    {"id": "tb-fc-22", "topic": "tb", "q": "When and how do you rechallenge TB drugs after AT-DILI?", "a": "Once ALT & Bili < 2× ULN: introduce Rifampicin or INH first, check ALT at 2–3 d, then add the second; often omit PZA and extend total duration to 9 months.", "source": "SA TB 2024"},
    {"id": "tb-fc-23", "topic": "tb", "q": "Management of TB treatment interruptions: < 1 mo, > 1 mo on SHINE, ≥ 2 mo consecutive.", "a": "< 1 mo → add missed doses. > 1 mo on 4-mo SHINE → extend to 6 months. ≥ 2 consecutive months missed = Lost to Follow-Up (LTFU — re-evaluate & restart).", "source": "SA TB 2024"},
    {"id": "tb-fc-24", "topic": "tb", "q": "Clinical follow-up checkpoints required to complete the 4-month SHINE regimen.", "a": "Adherent throughout, clinically improved at Month 1, and symptoms resolved at Month 4 (otherwise extend to 6 months).", "source": "SA TB 2024"},
    {"id": "tb-fc-25", "topic": "tb", "q": "What are the 3 clinical signs that exclude SHINE even before CXR?", "a": "Danger signs, Severe Acute Malnutrition (SAM), and asymmetric or persistent wheeze (suggesting endobronchial/airway compression).", "source": "SA TB 2024"}
]

all_mcqs = HIV_MCQS + TB_MCQS
all_fcs = HIV_FLASHCARDS + TB_FLASHCARDS

# Validate invariants strictly
assert len(HIV_MCQS) == 25, f"Expected 25 HIV MCQs, got {len(HIV_MCQS)}"
assert len(TB_MCQS) == 25, f"Expected 25 TB MCQs, got {len(TB_MCQS)}"
assert len(HIV_FLASHCARDS) == 25, f"Expected 25 HIV FCs, got {len(HIV_FLASHCARDS)}"
assert len(TB_FLASHCARDS) == 25, f"Expected 25 TB FCs, got {len(TB_FLASHCARDS)}"

dist = {0: 0, 1: 0, 2: 0, 3: 0}
for q in all_mcqs:
    assert len(q["options"]) == 4, f"Options count != 4 in {q['id']}"
    assert len(q["optionBlurbs"]) == 4, f"Blurbs count != 4 in {q['id']}"
    assert q["correct"] in (0, 1, 2, 3), f"Invalid correct idx in {q['id']}"
    for b in q["optionBlurbs"]:
        assert len(b.strip()) >= 25, f"Blurb too short in {q['id']}"
    dist[q["correct"]] += 1

print("MCQ answer distribution (A/B/C/D):", dist)
assert min(dist.values()) >= 11 and max(dist.values()) <= 14, f"Unbalanced answer dist: {dist}"

payload = {
    "meta": {
        "title": "TB & HIV Corner — SA 2026 Consolidated HIV & 2024 Paediatric TB",
        "hivSource": "HIV National Consolidated Guidelines (SA NDoH, January 2026)",
        "tbSource": "Management of Tuberculosis in Children and Adolescents (SA NDoH, September 2024)",
        "mcqCount": len(all_mcqs),
        "flashcardCount": len(all_fcs)
    },
    "hivGuides": HIV_GUIDES,
    "tbGuides": TB_GUIDES,
    "mcqs": all_mcqs,
    "flashcards": all_fcs
}

js_out = (
    "/* ==========================================================================\n"
    "   Mayat Study Hub v25.0 — Dedicated TB & HIV Corner Dataset\n"
    "   Grounded strictly in:\n"
    "   - SA HIV National Consolidated Guidelines (January 2026)\n"
    "   - SA Management of Tuberculosis in Children & Adolescents (September 2024)\n"
    "   50 Registrar-Level MCQs (25 HIV + 25 TB) with per-option clinical blurbs\n"
    "   + 50 High-Yield Flashcards (25 HIV + 25 TB)\n"
    "   Zero Raw LaTeX • Clean Unicode • Zero Fabricated Citations\n"
    "   ========================================================================== */\n"
    "(function () {\n"
    "  'use strict';\n"
    "  window.HUB_TB_HIV_CORNER = "
    + json.dumps(payload, ensure_ascii=False, indent=2)
    + ";\n})();\n"
)

# Check zero raw LaTeX
assert not re.search(r'\\(frac|textbf|text|times|leq|geq|mu|alpha|beta)\b', js_out), "Raw LaTeX detected!"

out_path = os.path.join("assets", "data", "hub-tb-hiv-corner.js")
with open(out_path, "w", encoding="utf-8") as f:
    f.write(js_out)

print(f"Wrote {out_path} ({len(js_out):,} bytes): {len(all_mcqs)} MCQs, {len(all_fcs)} flashcards.")
