/* Mayat Study Hub v21.1 — Canonical Paediatric Dosing Formulary (210 Drugs, Audited A-Z) */
window.HUB_DOSING_FORMULARY = {
  "meta": {
    "version": "v21.1",
    "totalDrugs": 210,
    "totalIndications": 533,
    "stgPriority": true,
    "varianceDrugs": 95,
    "sources": [
      "SA Paediatric Hospital STG & EML (March 2026) — PRIMARY PRIORITY",
      "CHBAH (Bara) Paediatric ICU Dosing Card & Chart (Paediatrics Only)",
      "Epilepsy & Neurodevelopmental Clinic Drugs (KPC / KP Jan 25)",
      "APLS 7th Edition (2023/2024)"
    ],
    "updatedAt": "2026-12-13",
    "drugCount": 210,
    "indicationCount": 533,
    "categories": [
      "Resuscitation & APLS Emergencies",
      "Antimicrobials",
      "Neonatology (PMA/PNA-Stratified)",
      "Cardiology, Inotropes & Antihypertensives",
      "Respiratory & Asthma",
      "Neurology & Epilepsy",
      "Child Psychiatry & Neurodevelopment",
      "Analgesia, Sedation & RSI",
      "Endocrine, Steroids & Metabolic",
      "GI, Hepatology & Nutrition",
      "Haematology, Oncology & Immunology",
      "Toxicology, Antidotes & Reversal Agents"
    ]
  },
  "drugs": [
    {
      "id": "f-acetazolamide",
      "name": "Acetazolamide",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Carbonic Anhydrase Inhibitor",
          "route": "PO / IV",
          "doseText": "5 mg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "5 mg/kg Q8H PO",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-acyclovir",
      "name": "Acyclovir",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "Herpes gingivostomatitis",
          "route": "oral",
          "doseText": "12.5 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 12.5,
          "doseMax": 12.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 800,
            "unit": "mg",
            "per": "dose",
            "text": "Max 800 mg/dose (IV: 10–20 mg/kg/dose)"
          },
          "ref": "SA STG Sec 2.1.6, p. 2.3",
          "stgSection": "2.1.6",
          "notes": "Aciclovir, oral, 250 mg/m2/dose 6 hourly for 7 days (or per kg dose equivalent below): o If > 1 month to 1 year old: 12.5 mg/kg/dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Varicella (chicken pox) / Zoster",
          "route": "oral",
          "doseText": "20 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 800,
            "unit": "mg",
            "per": "dose",
            "text": "Max 800 mg/dose (IV: 10–20 mg/kg/dose)"
          },
          "ref": "SA STG Sec 8.25, 8.26",
          "stgSection": "8.25",
          "notes": "Aciclovir, oral, 20 mg/kg/dose 6 hourly for 7 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Croup (Laryngotracheobronchitis) — HSV-associated only",
          "route": "IV",
          "doseText": "10–15 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 10,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "IV weight-based (use ideal body weight in obesity; no 800 mg oral cap)",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 15.5.2, p. 15.30",
          "stgSection": "15.5.2",
          "notes": "Aciclovir, IV, 10–15 mg/kg/dose 8 hourly for 5–7 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Herpes keratitis and conjunctivitis",
          "route": "oral",
          "doseText": "20 mg/kg",
          "frequency": "5× daily (every 4 hours while awake) × 10 days",
          "dosesPerDay": 5,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 800,
            "unit": "mg",
            "per": "dose",
            "text": "Max 800 mg/dose (IV: 10–20 mg/kg/dose)"
          },
          "ref": "SA STG Sec 16.3, p. 16.2",
          "stgSection": "16.3",
          "notes": "Aciclovir, orally, 20 mg/kg, 5 times per day for 10 days",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "HSV / VZV Encephalitis (Bara PICU)",
          "route": "IV",
          "doseText": "10–15 mg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 10,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "IV weight-based (use ideal body weight in obesity; no 800 mg oral cap)",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Renally adjusted (RA)",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Neonatal HSV (SEM / CNS / Disseminated) — PMA-Stratified IV Regimen",
          "route": "IV",
          "doseText": "20 mg/kg/dose IV over 1 hr: PMA <30w Q12H | PMA ≥30w Q8H (14d SEM; 21d CNS/disseminated)",
          "frequency": "Q8H (≥30w PMA) / Q12H (<30w PMA)",
          "dosesPerDay": 3,
          "duration": "14 days (SEM) or 21 days (CNS/disseminated)",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "20 mg/kg/dose IV",
          "maxDaily": "60 mg/kg/day (≥30w PMA)",
          "maxObj": {
            "val": 800,
            "unit": "mg",
            "per": "dose",
            "text": "Max 800 mg/dose"
          },
          "ref": "SA STG Sec 19.5.1 & CHBAH Neonatal Protocols",
          "stgSection": "19.5.1",
          "notes": "Ensure adequate hydration to prevent acyclovir crystal nephropathy; monitor neutrophils & renal function. Follow with oral suppressive therapy × 6 months.",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Herpes gingivostomatitis: 12.5 mg/kg/dose (oral, Q6H (every 6 hours)) • Varicella (chicken pox) / Zoster: 20 mg/kg/dose (oral, Q6H (every 6 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "HSV / VZV Encephalitis (Bara PICU): 10–15 mg/kg/dose (IV, Q8H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-adenosine",
      "name": "Adenosine",
      "category": "Resuscitation & APLS Emergencies",
      "sources": [
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "SVT — 1st Dose (Rapid IV Push)",
          "route": "IV Push",
          "doseText": "0.1 mg/kg/dose",
          "frequency": "Rapid push, repeat in 1–2 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 6 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 6,
            "unit": "mg",
            "per": "dose",
            "text": "Max 6 mg (1st dose)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Rapid IV push followed immediately by NS flush; 2nd dose 0.2 mg/kg (max 12 mg)",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "SVT — 2nd Dose (Rapid IV Push)",
          "route": "IV Push",
          "doseText": "0.2 mg/kg/dose",
          "frequency": "Rapid push",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.2,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 12 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 12,
            "unit": "mg",
            "per": "dose",
            "text": "Max 12 mg (2nd & 3rd doses)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "2nd dose if 0.1 mg/kg ineffective",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "SVT (No Shock, or Shocked & Defib Unavailable) — Escalating IV Bolus (APLS 7e)",
          "route": "Rapid IV/IO bolus into large proximal vein + immediate saline flush",
          "doseText": "1st: 100 mcg/kg (max 6 mg) → 2 min → 2nd: 200 mcg/kg (max 12 mg) → 2 min → 3rd: 300 mcg/kg (max 12 mg)",
          "frequency": "Every 2 minutes (3 escalating doses)",
          "dosesPerDay": 1,
          "duration": "Acute SVT termination",
          "doseMin": 100,
          "doseMax": 300,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "6 mg (1st) / 12 mg (2nd & 3rd)",
          "maxDaily": "12 mg/dose adult cap",
          "ref": "APLS 7th Edition (July 2024) — Management of SVT",
          "notes": "In a SHOCKED SVT patient, synchronised cardioversion (1 J/kg → 2 J/kg → 4 J/kg) is the priority; give adenosine only if defibrillator is not immediately available.",
          "maxObj": {
            "val": 12000,
            "unit": "mcg",
            "per": "dose",
            "text": "Max 6 mg (1st dose) / 12 mg (2nd & 3rd doses)"
          },
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "SVT — 1st Dose (Rapid IV Push): 0.1 mg/kg/dose (IV Push, Rapid push, repeat in 1–2 min) • SVT — 2nd Dose (Rapid IV Push): 0.2 mg/kg/dose (IV Push, Rapid push)"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "SVT (No Shock, or Shocked & Defib Unavailable) — Escalating IV Bolus (APLS 7e): 1st: 100 mcg/kg (max 6 mg) → 2 min → 2nd: 200 mcg/kg (max 12 mg) → 2 min → 3rd: 300 mcg/kg (max 12 mg) (Rapid IV/IO bolus into large proximal vein + immediate saline flush, Every 2 minutes (3 escalating doses))"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-adrenaline",
      "name": "Adrenaline (Epinephrine)",
      "category": "Resuscitation & APLS Emergencies",
      "sources": [
        "STG",
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Anaphylaxis / Anaphylactic Reaction (First-Line IM)",
          "route": "IM (anterolateral thigh)",
          "doseText": "0.01 mL/kg (10 mcg/kg) of 1:1000 undiluted solution",
          "frequency": "Stat; repeat every 5 minutes as required",
          "dosesPerDay": 1,
          "duration": "Until clinical response; observe 24 hours for biphasic reaction",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "Max 0.5 mg (500 mcg) IM",
          "maxDaily": "Not fixed; escalate to IV infusion if failure to respond to several IM doses",
          "maxObj": {
            "val": 500,
            "unit": "mcg",
            "per": "dose",
            "text": "Max 0.5 mg (500 mcg) IM"
          },
          "ref": "SA STG Sec 1.1.3, p. 1.5–1.6",
          "stgSection": "1.1.3",
          "stgDrugId": "drug-adrenaline-anaphylaxis",
          "stgIndId": "ind-adrenaline-anaphylaxis-im",
          "notes": "Do not administer IV unless failure to respond to several IM doses.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Cardiorespiratory Arrest (IV/IO)",
          "route": "IV or IO",
          "doseText": "0.1 mL/kg (10 mcg/kg) of 1:10 000 solution",
          "frequency": "Every 4 minutes during CPR",
          "dosesPerDay": 1,
          "duration": "During active resuscitation",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "Max 1 mg (1000 mcg) IV/IO",
          "maxDaily": "Per resuscitation algorithm",
          "maxObj": {
            "val": 1000,
            "unit": "mcg",
            "per": "dose",
            "text": "Max 1 mg (1000 mcg) IV/IO"
          },
          "ref": "SA STG Sec 1.1.4, p. 1.8–1.10",
          "stgSection": "1.1.4",
          "stgDrugId": "drug-adrenaline-anaphylaxis",
          "stgIndId": "ind-adrenaline-arrest-iv",
          "notes": "Ensure correct 1:10 000 dilution for IV/IO (never give 1:1000 undiluted IV bolus).",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Acute Viral Croup (Grade 2–4) / Anaphylaxis Stridor (Nebulised)",
          "route": "Nebulised with oxygen",
          "doseText": "1 mL adrenaline 1:1000 diluted in 1 mL sodium chloride 0.9% (fixed volume)",
          "frequency": "Every 15–30 minutes until expiratory obstruction is abolished",
          "dosesPerDay": 1,
          "duration": "Until stridor/expiratory obstruction resolves; observe closely for rebound",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mL",
          "basis": "fixed",
          "maxSingle": "1 mL of 1:1000 (1 mg) nebulised",
          "maxDaily": "Titrate to clinical response; if Grade 3 fails to improve within 1 hour, intubate",
          "maxObj": {
            "val": 1,
            "unit": "mL",
            "per": "dose",
            "text": "Fixed 1 mL of 1:1000"
          },
          "ref": "SA STG Sec 15.5.2, p. 15.32",
          "stgSection": "15.5.2",
          "stgDrugId": "drug-adrenaline-anaphylaxis",
          "stgIndId": "ind-adrenaline-croup-neb",
          "notes": "Do not discharge immediately after nebulised adrenaline; observe for rebound airway obstruction.",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Cardiac Arrest / Resuscitation",
          "route": "IV / IO",
          "doseText": "10 mcg/kg/dose",
          "frequency": "Every 3–5 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "Max 1 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mcg",
            "per": "dose",
            "text": "Max 1 mg (1000 mcg)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.1 mL/kg of 1:10,000 (1 mg adrenaline in 9 mL NS)",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Inotrope / Vasopressor Continuous Infusion",
          "route": "IV Infusion",
          "doseText": "0.05–1.0 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.05,
          "doseMax": 1,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": "adren_ss",
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Bara SS: 5 mg in 200 mL NS (÷25) | DS: 10 mg/200 mL (÷50) | QS: 20 mg/200 mL (÷100)",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Status Asthmaticus (if no IV access)",
          "route": "SC",
          "doseText": "0.01 mg/kg/dose",
          "frequency": "STAT",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.01,
          "doseMax": 0.01,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 0.5 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 0.5,
            "unit": "mg",
            "per": "dose",
            "text": "Max 0.5 mg (500 mcg)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.01 mg/kg subcut STAT if no IV access",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "VF / Pulseless VT Cardiac Arrest (APLS 7e)",
          "route": "IV / IO (1:10 000 = 0.1 mL/kg)",
          "doseText": "10 mcg/kg IV/IO after 3rd shock, then after every alternate shock",
          "frequency": "After 3rd shock, then every alternate shock (~every 4 min)",
          "dosesPerDay": 1,
          "duration": "During CPR",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "1000 mcg (1 mg)",
          "maxDaily": "",
          "ref": "APLS 7th Edition (2023) — VF / Pulseless VT Algorithm",
          "notes": "Shockable rhythm: Shock 4 J/kg → 2 min CPR → Adrenaline 10 mcg/kg after 3rd shock & every alternate shock; Amiodarone 5 mg/kg after 3rd & 5th shocks only.",
          "maxObj": {
            "val": 1000,
            "unit": "mcg",
            "per": "dose",
            "text": "Max 1000 mcg (1 mg) per arrest dose"
          },
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Shocked Bradycardia (With Pulse, Refractory to O2 & Atropine) (APLS 7e)",
          "route": "IV / IO (dilute titrated bolus)",
          "doseText": "0.5 mcg/kg IV/IO per dose, titrated to effect",
          "frequency": "Titrate to haemodynamic response (or start infusion)",
          "dosesPerDay": 1,
          "duration": "Acute shocked bradycardia",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "Titrate carefully (arrest dose is 10 mcg/kg)",
          "maxDaily": "",
          "ref": "APLS 7th Edition (2023) — Management of Bradycardia",
          "notes": "Low-dose titrated push (0.5 mcg/kg) for perfusing shocked bradycardia. If unresponsive & HR <60 bpm → start CPR & use arrest dose 10 mcg/kg (0.1 mL/kg 1:10 000) per SA STG Sec 1.1.4.",
          "verified": true
        }
      ],
      "safetyWarning": "CONCENTRATION ALERT: IM Anaphylaxis uses 1:1000 (1 mg/mL) = 0.01 mL/kg (max 0.5 mL = 0.5 mg). IV/IO Cardiac Arrest uses 1:10 000 (0.1 mg/mL) = 0.1 mL/kg (max 10 mL = 1 mg). Both equal 10 mcg/kg!",
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Anaphylaxis / Anaphylactic Reaction (First-Line IM): 0.01 mL/kg (10 mcg/kg) of 1:1000 undiluted solution (IM (anterolateral thigh), Stat; repeat every 5 minutes as required) • Cardiorespiratory Arrest (IV/IO): 0.1 mL/kg (10 mcg/kg) of 1:10 000 solution (IV or IO, Every 4 minutes during CPR)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Cardiac Arrest / Resuscitation: 10 mcg/kg/dose (IV / IO, Every 3–5 min) • Inotrope / Vasopressor Continuous Infusion: 0.05–1.0 mcg/kg/min (IV Infusion, Continuous IV)"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "VF / Pulseless VT Cardiac Arrest (APLS 7e): 10 mcg/kg IV/IO after 3rd shock, then after every alternate shock (IV / IO (1:10 000 = 0.1 mL/kg), After 3rd shock, then every alternate shock (~every 4 min)) • Shocked Bradycardia (With Pulse, Refractory to O2 & Atropine) (APLS 7e): 0.5 mcg/kg IV/IO per dose, titrated to effect (IV / IO (dilute titrated bolus), Titrate to haemodynamic response (or start infusion))"
            }
          ],
          "rationale": "SA STG Sec 1.1.3 & APLS 7e align on 10 mcg/kg IM (1:1000, max 0.5 mg) for anaphylaxis and 10 mcg/kg IV/IO (1:10 000, max 1 mg) for cardiac arrest. CHBAH Bara PICU additionally specifies continuous infusion strengths (SS 25 mcg/mL, DS 50 mcg/mL, QS 100 mcg/mL) and APLS 7e includes low-dose 0.5 mcg/kg push for perfusing shocked bradycardia."
        }
      ],
      "verified": true
    },
    {
      "id": "f-albendazole",
      "name": "Albendazole",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Persistent diarrhoea",
          "route": "oral",
          "doseText": "7.5 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 7.5,
          "doseMax": 7.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 2.2.5, p. 2.19",
          "stgSection": "2.2.5",
          "notes": "Albendazole, oral, 7.5 mg/kg/dose 12 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Hydatid disease",
          "route": "oral",
          "doseText": "15 mg/kg/day",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.4, p. 8.3",
          "stgSection": "8.4",
          "notes": "Albendazole, oral, 15 mg/kg/day up to a maximum of 400 mg 12 hourly with a fatty meal (e.g",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Neurocysticercosis",
          "route": "oral",
          "doseText": "7.5 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 7.5,
          "doseMax": 7.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 13.6, p. 13.35",
          "stgSection": "13.6",
          "notes": "Albendazole, oral, 7.5 mg/kg/dose 12 hourly for 7 days",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-albumin-20",
      "name": "Albumin 20%",
      "category": "Haematology, Oncology & Immunology",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Hypoalbuminaemia / Nephrotic",
          "route": "IV",
          "doseText": "0.25–5.0 mL/kg/day",
          "frequency": "Over 24 hours",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.25,
          "doseMax": 5,
          "unit": "mL",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.25–5 mL/kg over 24 hrs",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-alfacalcidol",
      "name": "Alfacalcidol",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Hypocalcaemia in children",
          "route": "oral",
          "doseText": "0.05 mcg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.05,
          "doseMax": 0.05,
          "unit": "mcg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.8, p. 7.34",
          "stgSection": "7.8",
          "notes": "Alfacalcidol, oral, 0.05 mcg/kg/day",
          "verified": false
        }
      ],
      "verified": false
    },
    {
      "id": "f-amikacin",
      "name": "Amikacin",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "Pneumonia, nosocomial",
          "route": "IV",
          "doseText": "15 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 15.1.1.4, p. 15.9",
          "stgSection": "15.1.1.4",
          "notes": "Amikacin, IV, 15 mg/kg/dose, daily",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Gram-Negative Sepsis (Bara PICU)",
          "route": "IV",
          "doseText": "20 mg/kg/day",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA. NHLS Levels: Trough 7–14 umol/L (5–30 min pre-dose); Peak 43–60 umol/L (1h post)",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Pneumonia, nosocomial: 15 mg/kg/dose (IV, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Gram-Negative Sepsis (Bara PICU): 20 mg/kg/day (IV, Once daily)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-aminophylline",
      "name": "Aminophylline",
      "category": "Respiratory & Asthma",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Apnoea, neonatal",
          "route": "IV",
          "doseText": "8 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 8,
          "doseMax": 8,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.3.4, p. 19.26",
          "stgSection": "19.3.4",
          "notes": "Aminophylline, IV/oral: o Loading dose: 8 mg/kg",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Status Asthmaticus Loading",
          "route": "IV",
          "doseText": "6 mg/kg/dose",
          "frequency": "Over 30 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 6,
          "doseMax": 6,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Omit load if already on theophylline; follow with 0.5–1 mg/kg/hr IV",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Status Asthmaticus Maintenance Infusion",
          "route": "IV Infusion",
          "doseText": "0.5–1.0 mg/kg/hr",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Monitor serum level (target 56–111 umol/L)",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Apnoea, neonatal: 8 mg/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Status Asthmaticus Loading: 6 mg/kg/dose (IV, Over 30 min) • Status Asthmaticus Maintenance Infusion: 0.5–1.0 mg/kg/hr (IV Infusion, Continuous IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-amiodarone",
      "name": "Amiodarone",
      "category": "Resuscitation & APLS Emergencies",
      "sources": [
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "VF/VT Resuscitation / Antiarrhythmic Loading",
          "route": "IV (in 5% DW)",
          "doseText": "5 mg/kg/dose",
          "frequency": "Over 3–5 min (30 min if stable)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 300 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 300,
            "unit": "mg",
            "per": "dose",
            "text": "Max 300 mg single IV bolus"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "5 mg/kg IV bolus over 3–5 min (or over 30 min in 5% DW if stable)",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Antiarrhythmic Maintenance Infusion",
          "route": "IV Infusion (5% DW)",
          "doseText": "5–15 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 5,
          "doseMax": 15,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Follow 5 mg/kg loading over 30 min",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "VF / Pulseless VT (After 3rd & 5th Shocks) OR Stable VT with Pulse (APLS 7e)",
          "route": "IV / IO (Bolus in VF/pVT; over 20 min in VT with pulse)",
          "doseText": "5 mg/kg IV/IO",
          "frequency": "After 3rd and 5th shocks ONLY (VF/pVT) or over 20 min (stable VT)",
          "dosesPerDay": 1,
          "duration": "Resuscitation / arrhythmia",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "300 mg",
          "maxDaily": "",
          "ref": "APLS 7th Edition (2023) — VF/pVT & VT Algorithms",
          "notes": "In VT with pulse & NO shock: if adequate vascular access is quicker than defibrillator, give Amiodarone 5 mg/kg over 20 min, seek expert advice & consider synchronised shock.",
          "maxObj": {
            "val": 300,
            "unit": "mg",
            "per": "dose",
            "text": "Max 300 mg single IV bolus"
          },
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "VF/VT Resuscitation / Antiarrhythmic Loading: 5 mg/kg/dose (IV (in 5% DW), Over 3–5 min (30 min if stable)) • Antiarrhythmic Maintenance Infusion: 5–15 mcg/kg/min (IV Infusion (5% DW), Continuous IV)"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "VF / Pulseless VT (After 3rd & 5th Shocks) OR Stable VT with Pulse (APLS 7e): 5 mg/kg IV/IO (IV / IO (Bolus in VF/pVT; over 20 min in VT with pulse), After 3rd and 5th shocks ONLY (VF/pVT) or over 20 min (stable VT))"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-amlodipine",
      "name": "Amlodipine",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Hypertension, acute severe",
          "route": "oral",
          "doseText": "0.2 mg/kg/dose",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.2,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.11.1, p. 4.35",
          "stgSection": "4.11.1",
          "notes": "Amlodipine, oral, 0.2 mg/kg/dose",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Hypertension, chronic",
          "route": "oral",
          "doseText": "0.1–0.2 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.11.2, p. 4.36",
          "stgSection": "4.11.2",
          "notes": "Amlodipine, oral, 0.1–0.2 mg/kg/dose once daily",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Paediatric Hypertension",
          "route": "PO",
          "doseText": "0.05–0.2 mg/kg/day",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.05,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "Max 10 mg/day",
          "maxDaily": "",
          "maxObj": {
            "val": 10,
            "unit": "mg",
            "per": "day",
            "text": "Max 10 mg/day"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.05–0.2 mg/kg PO daily",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Hypertension, acute severe: 0.2 mg/kg/dose (oral, See STG schedule) • Hypertension, chronic: 0.1–0.2 mg/kg/dose (oral, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Paediatric Hypertension: 0.05–0.2 mg/kg/day (PO, Once daily)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-amoxicillin",
      "name": "Amoxicillin",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Non-Severe Community-Acquired Pneumonia",
          "route": "Oral",
          "doseText": "45 mg/kg/dose",
          "frequency": "12 hourly",
          "dosesPerDay": 2,
          "duration": "5 days",
          "doseMin": 45,
          "doseMax": 45,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Not explicitly stated in STG 15.1.1",
          "maxDaily": "90 mg/kg/day (45 mg/kg/dose x 2)",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg/dose (3000 mg/day)"
          },
          "ref": "SA STG Sec 15.1.1, p. 15.3",
          "stgSection": "15.1.1",
          "stgDrugId": "drug-amoxicillin",
          "stgIndId": "ind-amox-pneumonia",
          "notes": "CONTRAINDICATIONS: Severe penicillin allergy (anaphylaxis/angioedema).",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Peptic ulcer disease",
          "route": "oral",
          "doseText": "25–30 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 25,
          "doseMax": 30,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg/dose (3000 mg/day)"
          },
          "ref": "SA STG Sec 2.2.9, p. 2.25",
          "stgSection": "2.2.9",
          "notes": "Amoxicillin, oral, 25–30 mg/kg/dose 12 hourly for 14 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Sydenham chorea / Pneumonia, Bronchiolitis — ONLY if bacterial co-infection, Otitis media, acute (AOM) (+1 STG indications)",
          "route": "oral",
          "doseText": "45 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 45,
          "doseMax": 45,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg/dose (3000 mg/day)"
          },
          "ref": "SA STG Sec 13.9, 15.1.1, 15.1.2, 17.7, 17.11",
          "stgSection": "13.9",
          "notes": "Amoxicillin, oral, 45 mg/kg/dose 12 hourly for 10 days",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Severe Infection (Bara PICU)",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "Q6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg/dose (3000 mg/day)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "50 mg/kg IV Q6H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Non-Severe Community-Acquired Pneumonia: 45 mg/kg/dose (Oral, 12 hourly) • Peptic ulcer disease: 25–30 mg/kg/dose (oral, Q12H (every 12 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Severe Infection (Bara PICU): 50 mg/kg/dose (IV, Q6H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-amoxicillin-clavulanate",
      "name": "Amoxicillin/clavulanate",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Severe / Very Severe Pneumonia (IV)",
          "route": "IV",
          "doseText": "25 mg/kg/dose (be cautious of exceeding 15 mg/kg/day of clavulanic acid component)",
          "frequency": "8 hourly (per STG 8.10 / 15.1.1)",
          "dosesPerDay": 3,
          "duration": "Switch to oral once clinical response; complete 10 days total",
          "doseMin": 25,
          "doseMax": 25,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Avoid exceeding 15 mg/kg/day clavulanic acid component",
          "maxDaily": "75 mg/kg/day amoxicillin/clavulanate (clavulanate cap 15 mg/kg/day)",
          "maxObj": null,
          "ref": "SA STG Sec 15.1.1, p. 15.3",
          "stgSection": "15.1.1",
          "stgDrugId": "drug-amoxicillin-clavulanate",
          "stgIndId": "ind-amoxclav-iv-pneumonia",
          "notes": "CONTRAINDICATIONS: Penicillin allergy, previous amoxicillin/clavulanate-associated cholestatic jaundice.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Severe Pneumonia Oral Step-Down (14:1 Weight-Band Table — Annexure 1)",
          "route": "Oral",
          "doseText": "45 mg/kg/dose of amoxicillin component 12 hourly (use Annexure 1 weight bands for 14:1 600 mg/42.9 mg/5 mL suspension)",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "Complete 10 days total therapy",
          "doseMin": 45,
          "doseMax": 45,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "1200 mg amoxicillin component",
          "maxDaily": "2400 mg/day amoxicillin component",
          "maxObj": {
            "val": 1200,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1200 mg amoxicillin/dose (10 mL of 14:1 suspension; 2400 mg/day)"
          },
          "ref": "SA STG Sec 15.1.1 & Annexure 1, p. 15.4 & xxxv",
          "stgSection": "15.1.1 & Annexure 1",
          "stgDrugId": "drug-amoxicillin-clavulanate",
          "stgIndId": "ind-amoxclav-oral-annexure1",
          "notes": "Penicillin anaphylaxis. Do NOT silently substitute 7:1 or 4:1 formulations (clavulanic toxicity risk).",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Necrotising Periodontitis / Urinary tract infection (UTI), Rabies, Pneumonia (+10 STG indications)",
          "route": "oral",
          "doseText": "45 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 45,
          "doseMax": 45,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 2.1.3, 6.2, 8.19, 15.1.1, 15.2.1 et al.",
          "stgSection": "2.1.3",
          "notes": "Amoxicillin/clavulanic acid, oral, 45 mg/kg/dose of the amoxicillin component 12 hourly for 5 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Measles",
          "route": "IV",
          "doseText": "25 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 25,
          "doseMax": 25,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.10, p. 8.17",
          "stgSection": "8.10",
          "notes": "Amoxicillin/clavulanic acid, IV, 25 mg/kg/dose 8 hourly (be cautious of going above 15mg/kg/day of clavulanic component – where higher doses are used be aware of GIT effects) When child improves, follow with oral therapy",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Measles",
          "route": "oral",
          "doseText": "30 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 30,
          "doseMax": 30,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.10, p. 8.17",
          "stgSection": "8.10",
          "notes": "Amoxicillin/clavulanic acid, oral, 30 mg/kg/dose 12 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Broad-Spectrum IV (Bara PICU)",
          "route": "IV",
          "doseText": "25–50 mg/kg/dose",
          "frequency": "Q8H (Amox component)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 25,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "25–50 mg/kg IV Q8H dosed on Amoxicillin component",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Severe Pneumonia (IV): 25 mg/kg/dose IV Q8H (clavulanate cap 15 mg/kg/day) • Oral step-down (Annexure 1): 25–30 mg/kg/dose PO Q8H (max 1200 mg amoxicillin/dose)."
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Severe Sepsis / ICU (IV): 25–50 mg/kg/dose IV Q8H (amoxicillin component)."
            }
          ],
          "rationale": "CHBAH (Bara) PICU permits higher-range IV amoxicillin-clavulanate (25–50 mg/kg/dose Q8H) for critically ill ICU patients, whereas SA STG standardises ward IV dosing at 25 mg/kg/dose Q8H to stay within the 15 mg/kg/day clavulanic acid ceiling."
        }
      ],
      "safetyWarning": "Clavulanic acid ceiling: DO NOT exceed 15 mg/kg/day of clavulanic acid (causes diarrhoea & cholestatic hepatotoxicity). For high-dose 90 mg/kg/day amoxicillin (severe pneumonia step-down), use ONLY the 14:1 oral suspension (600 mg/42.9 mg per 5 mL) — never double-dose 4:1 or 7:1 syrups (SA STG Sec 15.1.1).",
      "verified": true
    },
    {
      "id": "f-amphotericin-b-deoxycholate",
      "name": "Amphotericin B deoxycholate",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Candidiasis, systemic and other",
          "route": "IV",
          "doseText": "1 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.6, p. 8.5",
          "stgSection": "8.6",
          "notes": "Amphotericin B deoxycholate, IV infusion in 5% dextrose water only, 1 mg/kg/dose once daily over 4 hours for at least 2 weeks after first negative culture, or if no repeat culture available at least 3 weeks after clinical improvement",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Meningitis, cryptococcal",
          "route": "IV",
          "doseText": "1 mg/kg/day",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.12, p. 8.23",
          "stgSection": "8.12",
          "notes": "Amphotericin B deoxycholate, IV, 1 mg/kg/day as a daily infusion in 5% dextrose water over 4 hours",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Pneumonia in HIV exposed or infected children",
          "route": "IV",
          "doseText": "0.6–1.0 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.6,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 15.1.1.3, p. 15.6",
          "stgSection": "15.1.1.3",
          "notes": "Amphotericin B deoxycolate, IV, 0.6–1.0 mg/kg as a single daily dose infused over 4 hours for at least 14 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Septicaemia of the newborn",
          "route": "IV",
          "doseText": "1–1.5 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1.5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.5.2, p. 19.35",
          "stgSection": "19.5.2",
          "notes": "Amphotericin B deoxycolate, IV, 1–1.5 mg/kg/day infusion in 5% dextrose water over 4 hours for 14 days",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Systemic Fungal Infection (Bara PICU)",
          "route": "IV",
          "doseText": "1–1.5 mg/kg/day",
          "frequency": "Once daily over 6 hrs",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1.5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Monitor renal function, K+ and Mg2+",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Candidiasis, systemic and other: 1 mg/kg/dose (IV, Once daily / Stat) • Meningitis, cryptococcal: 1 mg/kg/day (IV, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Systemic Fungal Infection (Bara PICU): 1–1.5 mg/kg/day (IV, Once daily over 6 hrs)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-ampicillin",
      "name": "Ampicillin (Paediatric & Neonatal)",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Enterocolitis, necrotizing (NEC)",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.3.1, p. 19.20",
          "stgSection": "19.3.1",
          "notes": "Ampicillin, IV, 50 mg/kg/dose for 7 days",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Septicaemia of the newborn",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.5.2, p. 19.35",
          "stgSection": "19.5.2",
          "notes": "Ampicillin, IV, 50 mg/kg/dose for 5–7 days",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Group B Streptococcus",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.5.3, p. 19.38",
          "stgSection": "19.5.3",
          "notes": "Ampicillin, IV, 50 mg/kg/dose for 10 days",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Neonatal Sepsis / Bronchopneumonia (Combined with Gentamicin)",
          "route": "IV",
          "doseText": "≤34w & ≤7d: 50 mg/kg q12h | ≤34w & 8–28d: 75 mg/kg q12h | >34w & ≤28d: 50 mg/kg q8h",
          "frequency": "Q12H (≤34w & ≤7d) / Q8H (>34w)",
          "dosesPerDay": 2,
          "duration": "Review at 48h; 5–7 days if confirmed or strongly suspected",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Per neonatal weight",
          "maxDaily": "100–150 mg/kg/day depending on gestation & postnatal age",
          "maxObj": null,
          "ref": "SA STG Sec 19.2, p. 19.17",
          "stgSection": "19.2",
          "stgDrugId": "drug-ampicillin-neonatal",
          "stgIndId": "ind-ampicillin-neo",
          "notes": "Adjust based on hospital antibiogram and blood culture sensitivities.",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Sepsis / Meningitis (Bara PICU)",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "Q6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "50 mg/kg IV Q6H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Enterocolitis, necrotizing (NEC): 50 mg/kg/dose (IV, See STG schedule) • Septicaemia of the newborn: 50 mg/kg/dose (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Sepsis / Meningitis (Bara PICU): 50 mg/kg/dose (IV, Q6H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-aripiprazole",
      "name": "Aripiprazole",
      "category": "Child Psychiatry & Neurodevelopment",
      "sources": [
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "NEURO_CLINIC",
          "indication": "ASD Irritability / Psychosis / Tourette's / Tic Disorder (Neurodev Clinic)",
          "route": "PO",
          "doseText": "Start 2 mg PO daily × 7 days → increase by 5 mg increments weekly+ → Max 20 mg PO daily",
          "frequency": "Daily",
          "dosesPerDay": 1,
          "duration": "Check EM Guidance for extensive interactions",
          "doseMin": 2,
          "doseMax": 20,
          "unit": "mg",
          "basis": "fixed",
          "maxSingle": "20 mg",
          "maxDaily": "20 mg/day",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 6)",
          "notes": "3rd-gen partial dopamine agonist. Drop dose if on Fluoxetine (CYP inhibition). Interactions: Fluoxetine, Escitalopram, Ketoconazole, PIs, Carbamazepine, Rifampicin, Phenytoin, Phenobarb, EFV, NVP, SSRIs/SNRIs. SE: hepatotoxicity (↑AST/ALT), akathisia/dystonia, prolonged QT, lowered seizure threshold.",
          "maxObj": {
            "val": 20,
            "unit": "mg",
            "per": "day",
            "text": "Max 20 mg/day"
          },
          "verified": true
        }
      ],
      "brands": "Tabs 5/10/15/30 mg; Dispersible 10/15 mg",
      "verified": true
    },
    {
      "id": "f-art-ald-pdtg",
      "name": "ART First-Line: ALD (ABC/3TC + pDTG 10 mg)",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": true,
      "brands": "Abacavir/Lamivudine 120/60 mg + Dolutegravir 10 mg dispersible",
      "safetyWarning": "TB CO-TREATMENT ALERT: Rifampicin induces UGT1A1/CYP3A4 and lowers DTG levels by ~50%. When co-treating with Rifampicin, DOUBLE the Dolutegravir dose (give pDTG BD — morning and evening, 12 hours apart) throughout TB treatment and for 2 weeks after stopping Rifampicin (SA NDoH ART Guidelines 2026 & SA STG Sec 9.2).",
      "indications": [
        {
          "source": "STG",
          "indication": "Paediatric HIV First-Line ART (≥4 wks & 3–29.9 kg) — Weight-Band Table",
          "route": "PO",
          "doseText": "3–5.9 kg: ABC/3TC 120/60 ½ tab OD + pDTG 10mg ½ tab OD | 6–9.9 kg: ABC/3TC 1 tab + pDTG 1.5 tabs | 10–13.9 kg: ABC/3TC 1.5 tabs + pDTG 2 tabs | 14–19.9 kg: ABC/3TC 2 tabs + pDTG 2.5 tabs | 20–24.9 kg: ABC/3TC 2.5 tabs + DTG 50mg 1 tab | 25–29.9 kg: ABC/3TC 3 tabs + DTG 50mg 1 tab",
          "frequency": "Once daily (pDTG BD if on Rifampicin)",
          "dosesPerDay": 1,
          "duration": "Lifelong",
          "doseMin": null,
          "doseMax": null,
          "unit": "tablets",
          "basis": "fixed",
          "maxSingle": "Adult DTG 50 mg OD (50 mg BD with Rifampicin)",
          "maxDaily": "Per SA NDoH weight-band chart",
          "maxObj": null,
          "ref": "SA NDoH Consolidated ART Clinical Guidelines (2023/2026) & SA STG Sec 9.1.3",
          "stgSection": "9.1.3",
          "notes": "Check HIV VL at 6 months, 12 months, then annually if suppressed (<50 copies/mL). Screen for TB at every visit. Switch to TLD once ≥10 years AND ≥30 kg.",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-art-tld",
      "name": "ART First-Line: TLD (TDF/3TC/DTG 300/300/50 mg)",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": true,
      "brands": "Tenofovir/Lamivudine/Dolutegravir FDC (TLD)",
      "safetyWarning": "ONLY for children/adolescents ≥ 10 years AND ≥ 30 kg with normal renal function (check baseline creatinine/eGFR before TDF). If co-treated with Rifampicin, add an extra DTG 50 mg tablet 12 hours after TLD (SA STG Sec 9.2 & 9.5).",
      "indications": [
        {
          "source": "STG",
          "indication": "Adolescent HIV First-Line ART (≥10 years AND ≥30 kg)",
          "route": "PO",
          "doseText": "1 tablet (TDF 300 mg / 3TC 300 mg / DTG 50 mg) once daily",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "Lifelong",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "tablets",
          "basis": "fixed",
          "maxSingle": "1 tablet OD",
          "maxDaily": "1 tablet OD (+ extra DTG 50 mg 12h later if on Rifampicin)",
          "maxObj": {
            "val": 1,
            "unit": "tablets",
            "per": "day",
            "text": "1 FDC tablet daily"
          },
          "ref": "SA NDoH Consolidated ART Clinical Guidelines (2023/2026) & SA STG Sec 9.5",
          "stgSection": "9.5",
          "notes": "Avoid TDF if eGFR <80 mL/min/1.73m² or <30 kg (use ABC/3TC + DTG instead). Counsel on adherence, disclosure, and contraception.",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-artesunate",
      "name": "Artesunate",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "indication": "Severe Malaria (< 20 kg): 3 mg/kg/dose (SA STG Sec 8.9.2)",
          "doseMin": 3,
          "doseMax": 3,
          "unit": "mg",
          "basis": "per_dose",
          "dosesPerDay": 1,
          "frequency": "0, 12, 24 hours, then once daily IV/IM",
          "maxObj": {
            "val": 60,
            "unit": "mg",
            "per": "dose",
            "text": "Applies strictly to children <20 kg (use 2.4 mg/kg if ≥20 kg)"
          },
          "maxSingle": "60 mg (weight <20 kg)",
          "maxDaily": "At 0, 12, 24h then daily",
          "source": "STG",
          "stgSection": "8.9.2",
          "notes": "SA STG Sec 8.9.2 & WHO: Children <20 kg require higher dose (3 mg/kg/dose IV/IM) at 0, 12, 24h then daily until oral ACT tolerated.",
          "verified": true
        },
        {
          "indication": "Severe Malaria (≥ 20 kg): 2.4 mg/kg/dose (SA STG Sec 8.9.2)",
          "doseMin": 2.4,
          "doseMax": 2.4,
          "unit": "mg",
          "basis": "per_dose",
          "dosesPerDay": 1,
          "frequency": "0, 12, 24 hours, then once daily IV/IM",
          "maxObj": null,
          "maxSingle": "No 120 mg ceiling (2.4 mg/kg exact, e.g. 144 mg at 60 kg)",
          "maxDaily": "At 0, 12, 24h then daily",
          "source": "STG",
          "stgSection": "8.9.2",
          "notes": "SA STG Sec 8.9.2 & WHO: 2.4 mg/kg/dose IV/IM at 0, 12, 24h then daily. Do NOT cap at 120 mg in adolescents/adults ≥50 kg.",
          "verified": true
        }
      ],
      "sourceVariances": [],
      "safetyWarning": "WEIGHT CUTOFF ALERT: Children < 20 kg MUST receive 3 mg/kg/dose IV/IM (higher clearance); children ≥ 20 kg receive 2.4 mg/kg/dose at 0, 12, 24h then daily (SA STG Sec 8.9.2). Monitor for delayed post-artesunate haemolysis (PADH) at days 7–28.",
      "verified": true
    },
    {
      "id": "f-aspirin",
      "name": "Aspirin (Acetylsalicylic Acid)",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Children with prosthetic heart valves",
          "route": "oral",
          "doseText": "1 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 300,
            "unit": "mg",
            "per": "day",
            "text": "Max 300 mg/day antiplatelet"
          },
          "ref": "SA STG Sec 4.12, p. 4.38",
          "stgSection": "4.12",
          "notes": "Aspirin, oral, 1 mg/kg/day in patients at a low risk of bleeding",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Kawasaki disease/mucocutaneous lymph node syndrome",
          "route": "oral",
          "doseText": "3–5 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 3,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 300,
            "unit": "mg",
            "per": "day",
            "text": "Max 300 mg/day antiplatelet"
          },
          "ref": "SA STG Sec 12.3, p. 12.7",
          "stgSection": "12.3",
          "notes": "Aspirin, oral, 3–5 mg/kg/day until ESR and platelet count are normal if there are no coronary artery aneurysms",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Takayasu arteritis",
          "route": "oral",
          "doseText": "5 mg/kg/day",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 300,
            "unit": "mg",
            "per": "day",
            "text": "Max 300 mg/day antiplatelet"
          },
          "ref": "SA STG Sec 12.5, p. 12.11",
          "stgSection": "12.5",
          "notes": "Aspirin soluble, oral, 5 mg/kg/day as a single daily dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Cerebrovascular disease/stoke",
          "route": "oral",
          "doseText": "1–5 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 300,
            "unit": "mg",
            "per": "day",
            "text": "Max 300 mg/day antiplatelet"
          },
          "ref": "SA STG Sec 13.10, p. 13.45",
          "stgSection": "13.10",
          "notes": "Aspirin soluble, oral, 1–5 mg/kg as a daily dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Rheumatic fever, acute",
          "route": "oral",
          "doseText": "20 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 4000,
            "unit": "mg",
            "per": "day",
            "text": "Max 4000 mg/day (adult salicylate ceiling)"
          },
          "ref": "SA STG Sec 4.4, p. 4.13",
          "stgSection": "4.4",
          "notes": "soluble, oral, 20 mg/kg/dose 6 hourly",
          "verified": true
        }
      ],
      "safetyWarning": "Avoid in children < 12 years except for specific indications (Kawasaki disease, Acute Rheumatic Fever, antiplatelet prophylaxis) due to Reye syndrome risk.",
      "verified": true
    },
    {
      "id": "f-atenolol",
      "name": "Atenolol",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Hypertension, chronic",
          "route": "oral",
          "doseText": "0.5–1 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.11.2, p. 4.36",
          "stgSection": "4.11.2",
          "notes": "Atenolol, oral, 0.5–1 mg/kg/dose once daily",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Hyperthyroidism, Graves disease",
          "route": "oral",
          "doseText": "1–2 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.14, p. 7.39",
          "stgSection": "7.14",
          "notes": "Atenolol, oral, 1–2 mg/kg as a single daily dose",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Hypertension / Rate Control",
          "route": "PO",
          "doseText": "0.5–1.0 mg/kg/day",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.5–1 mg/kg PO daily",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Hypertension, chronic: 0.5–1 mg/kg/dose (oral, Once daily / Stat) • Hyperthyroidism, Graves disease: 1–2 mg/kg (oral, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Hypertension / Rate Control: 0.5–1.0 mg/kg/day (PO, Once daily)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-atomoxetine",
      "name": "Atomoxetine",
      "category": "Child Psychiatry & Neurodevelopment",
      "sources": [
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "NEURO_CLINIC",
          "indication": "ADHD — Weight <70 kg (Non-Stimulant)",
          "route": "PO (swallow whole with or without food)",
          "doseText": "Start 0.5 mg/kg/day × ≥7 days → Maint 1.2 mg/kg/day (>70 kg: start 40 mg/d × 7d → max 80 mg/d)",
          "frequency": "Daily (or split AM + late afternoon/early evening)",
          "dosesPerDay": 1,
          "duration": "No benefit >1.2 mg/kg/day (or >80 mg/day)",
          "doseMin": 0.5,
          "doseMax": 1.2,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "80 mg",
          "maxDaily": "1.2 mg/kg/day (max 80 mg/day)",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 7)",
          "notes": "C/I: MAOIs, glaucoma, CVD/prolonged QTc/arrhythmias/HTN, phaeochromocytoma, psychosis. SE: headache, somnolence, irritability, aggression, palpitations, sinus tachycardia, prolonged QTc.",
          "maxObj": {
            "val": 80,
            "unit": "mg",
            "per": "day",
            "text": "Max 80 mg/day (1.2 mg/kg/day)"
          },
          "verified": true
        }
      ],
      "brands": "Strattera (Capsules 10/18/25/40/60/80 mg — swallow whole, do NOT open)",
      "verified": true
    },
    {
      "id": "f-atracurium",
      "name": "Atracurium",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Neuromuscular Blockade",
          "route": "IV",
          "doseText": "0.5 mg/kg/dose",
          "frequency": "STAT, then 0.1 mg/kg PRN",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.5 mg/kg/dose IV STAT, then 0.1 mg/kg/dose",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-atropine",
      "name": "Atropine",
      "category": "Resuscitation & APLS Emergencies",
      "sources": [
        "STG",
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Organophosphate poisoning",
          "route": "IV",
          "doseText": "0.05 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.05,
          "doseMax": 0.05,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 18.1.9, p. 18.14",
          "stgSection": "18.1.9",
          "notes": "Atropine bolus, IV, 0.05 mg/kg over 1 minute",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Bradycardia / Antiarrhythmic",
          "route": "IV",
          "doseText": "0.02 mg/kg/dose",
          "frequency": "STAT",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.02,
          "doseMax": 0.02,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Min 0.1 mg; Max 0.5 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 0.5,
            "unit": "mg",
            "per": "dose",
            "text": "Max 0.5 mg/dose (Bara PICU)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Minimum single dose 0.1 mg to avoid paradoxical bradycardia",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Organophosphate (OP) Poisoning Infusion",
          "route": "IV Infusion",
          "doseText": "0.02–0.1 mg/kg/hr",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.02,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Titrate to dry bronchial secretions",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Organophosphate Poisoning — Cholinergic Crisis (APLS 7e)",
          "route": "IV / IO",
          "doseText": "20 mcg/kg IV (repeat until bronchorrhoea/cholinergic symptoms resolve)",
          "frequency": "Repeat every 5–10 min until dry chest",
          "dosesPerDay": 1,
          "duration": "Until atropinised",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "ref": "APLS 7th Edition (2023) — Organophosphate Poisoning",
          "notes": "SA STG/Bara PICU uses 0.02–0.05 mg/kg IV (doubling q5–10 min until atropinisation) — never delay Atropine waiting for Pralidoxime.",
          "maxObj": {
            "val": 1200,
            "unit": "mcg",
            "per": "dose",
            "text": "Max 1.2 mg (APLS 7e; Bara PICU max 0.5 mg)"
          },
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Symptomatic Bradycardia with Shock (APLS 7e)",
          "route": "IV / IO",
          "doseText": "20 mcg/kg IV/IO (max 1.2 mg)",
          "frequency": "STAT after treating hypoxia",
          "dosesPerDay": 1,
          "duration": "Acute bradycardia with shock",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "1.2 mg (APLS 7e; Bara PICU max 0.5 mg, min 0.1 mg)",
          "maxDaily": "",
          "ref": "APLS 7th Edition (2023) — Management of Bradycardia",
          "notes": "Treat hypoxia first! If unresponsive & HR <60 bpm despite O2 → start chest compressions immediately. Bara PICU card notes min single dose 0.1 mg (100 mcg), max 0.5 mg.",
          "maxObj": {
            "val": 1200,
            "unit": "mcg",
            "per": "dose",
            "text": "Max 1.2 mg (APLS 7e; Bara PICU max 0.5 mg)"
          },
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Organophosphate poisoning: 0.05 mg/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Bradycardia / Antiarrhythmic: 0.02 mg/kg/dose (IV, STAT) • Organophosphate (OP) Poisoning Infusion: 0.02–0.1 mg/kg/hr (IV Infusion, Continuous IV)"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "Organophosphate Poisoning — Cholinergic Crisis (APLS 7e): 20 mcg/kg IV (repeat until bronchorrhoea/cholinergic symptoms resolve) (IV / IO, Repeat every 5–10 min until dry chest) • Symptomatic Bradycardia with Shock (APLS 7e): 20 mcg/kg IV/IO (max 1.2 mg) (IV / IO, STAT after treating hypoxia)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-azathioprine",
      "name": "Azathioprine",
      "category": "Haematology, Oncology & Immunology",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Systemic lupus erythematosus",
          "route": "oral",
          "doseText": "1–2.5 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 12.4, p. 12.9",
          "stgSection": "12.4",
          "notes": "Azathioprine, oral, 1–2.5 mg/kg/dose as a single daily dose",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-azithromycin",
      "name": "Azithromycin",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Cholera",
          "route": "oral",
          "doseText": "20 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "1000 mg (1 g)",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg (1 g) single dose for Cholera (SA STG Sec 2.2.1)"
          },
          "ref": "SA STG Sec 2.2.1, p. 2.4",
          "stgSection": "2.2.1",
          "notes": "Azithromycin, oral, 20 mg/kg as a single dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Persistent diarrhoea / Rheumatic fever, acute, Specific allergies, Allergies to penicillins",
          "route": "oral",
          "doseText": "10 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/day"
          },
          "ref": "SA STG Sec 2.2.5, 4.4, 25.4, 25.4.1",
          "stgSection": "2.2.5",
          "notes": "Azithromycin, oral, 10 mg/kg/day for 3 days",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Peptic ulcer disease",
          "route": "oral",
          "doseText": "10 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/day"
          },
          "ref": "SA STG Sec 2.2.9, p. 2.25",
          "stgSection": "2.2.9",
          "notes": "Azithromycin, oral, 10 mg/kg daily for 5 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Diphtheria / Tick bite fever",
          "route": "IV",
          "doseText": "10 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/day"
          },
          "ref": "SA STG Sec 8.8, 8.21",
          "stgSection": "8.8",
          "notes": "Azithromycin, IV, 10 mg/kg daily",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Bronchiectasis",
          "route": "oral",
          "doseText": "5 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/day"
          },
          "ref": "SA STG Sec 15.3.1, p. 15.14",
          "stgSection": "15.3.1",
          "notes": "Azithromycin, oral, 5 mg/kg/dose daily for 3 alternate days per week for 3 months duration and then repeat after 6 months",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Atypical Pneumonia (Bara PICU)",
          "route": "IV / PO",
          "doseText": "20 mg/kg/day",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/day"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "20 mg/kg daily",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Cholera: 20 mg/kg (oral, Once daily / Stat) • Persistent diarrhoea / Rheumatic fever, acute, Specific allergies, Allergies to penicillins: 10 mg/kg/day (oral, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Atypical Pneumonia (Bara PICU): 20 mg/kg/day (IV / PO, Once daily)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-aztreonam",
      "name": "Aztreonam",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Gram-Negative Coverage (Bara PICU)",
          "route": "IV",
          "doseText": "30–50 mg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 30,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "30–50 mg/kg IV Q8H",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-baclofen",
      "name": "Baclofen",
      "category": "Neurology & Epilepsy",
      "sources": [
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "NEURO_CLINIC",
          "indication": "Skeletal Muscle Spasticity (Epilepsy & Neurodev Clinic)",
          "route": "PO",
          "doseText": "Start 0.3 mg/kg/day in 3 divided doses (titrate q1–2wk) → Maint 0.75–1.5 mg/kg/day (Max 1.5–1.7 mg/kg/24h)",
          "frequency": "Q8H (3 divided doses)",
          "dosesPerDay": 3,
          "duration": "Review at 6–8 wks at max dose; ALWAYS taper gradually over 1–2 wks",
          "doseMin": 0.75,
          "doseMax": 1.5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "1.7 mg/kg/day",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 8)",
          "notes": "Never stop abruptly (withdrawal risk) — reduce gradually over 1–2 weeks. SE: sedation, drowsiness, confusion, dry mouth, drooling.",
          "verified": true
        }
      ],
      "brands": "Tabs 10 mg, 25 mg",
      "verified": true
    },
    {
      "id": "f-benzathine-penicillin",
      "name": "Benzathine Penicillin",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Rheumatic Fever / Syphilis (Bara PICU)",
          "route": "IM",
          "doseText": "50000 IU/kg/dose",
          "frequency": "STAT IM",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 50000,
          "doseMax": 50000,
          "unit": "IU",
          "basis": "per_dose",
          "maxSingle": "Max 2.4 MU",
          "maxDaily": "",
          "maxObj": {
            "val": 2400000,
            "unit": "IU",
            "per": "dose",
            "text": "Max 2 400 000 IU (2.4 MU)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "50,000 IU/kg IM STAT",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-benzylpenicillin",
      "name": "Benzylpenicillin (Penicillin G)",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "Diphtheria",
          "route": "IV",
          "doseText": "50 000 IU/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 50000,
          "doseMax": 50000,
          "unit": "IU",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 2400000,
            "unit": "IU",
            "per": "dose",
            "text": "Max 2.4 MU (2 400 000 IU) per dose"
          },
          "ref": "SA STG Sec 8.8, p. 8.9",
          "stgSection": "8.8",
          "notes": "Benzylpenicillin, IV, 50 000 units/kg/dose 6 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Meningitis / Sepsis (Bara PICU)",
          "route": "IV",
          "doseText": "25000–400000 IU/kg/day",
          "frequency": "Divided Q4–6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 25000,
          "doseMax": 400000,
          "unit": "IU",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "1 MU = 0.6 g; 25,000–400,000 IU/kg/day IV (RA)",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Diphtheria: 50 000 IU/kg/dose (IV, Q6H (every 6 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Meningitis / Sepsis (Bara PICU): 25000–400000 IU/kg/day (IV, Divided Q4–6H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-biperiden",
      "name": "Biperiden",
      "category": "Child Psychiatry & Neurodevelopment",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Sedation of an acutely disturbed child or adolescent",
          "route": "IM",
          "doseText": "0.05–0.1 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.05,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 14.1, p. 14.5",
          "stgSection": "14.1",
          "notes": "Biperiden, IM/slow IV, 0.05–0.1 mg/kg",
          "verified": false
        }
      ],
      "verified": false
    },
    {
      "id": "f-caffeine-citrate",
      "name": "Caffeine Citrate (Neonatal Apnoea of Prematurity)",
      "category": "Neonatology (PMA/PNA-Stratified)",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "brands": "Peyona (20 mg/mL caffeine citrate = 10 mg/mL caffeine base)",
      "safetyWarning": "ALWAYS specify Caffeine CITRATE (not caffeine base — 2 mg citrate = 1 mg base). Hold if HR >180 bpm or clinical jitteriness/seizures (SA STG Sec 19.3.4).",
      "indications": [
        {
          "source": "STG",
          "indication": "Apnoea of Prematurity (<34w PMA) — Loading Dose",
          "route": "IV / PO",
          "doseText": "20 mg/kg caffeine citrate STAT (IV over 30 min or PO/OGT)",
          "frequency": "STAT (single loading dose)",
          "dosesPerDay": 1,
          "duration": "Single load",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "20 mg/kg load",
          "maxDaily": "20 mg/kg load",
          "maxObj": {
            "val": 20,
            "unit": "mg",
            "per": "kg_dose",
            "text": "20 mg/kg caffeine citrate load"
          },
          "ref": "SA Paediatric Hospital Level STG Sec 19.3.4 & CHBAH Neonatal Protocols",
          "stgSection": "19.3.4",
          "notes": "Start maintenance 24 hours after loading dose. Continue until 34–35 weeks PMA and apnoea-free for 5–7 days.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Apnoea of Prematurity — Maintenance Dose (Start 24h Post-Load)",
          "route": "PO / IV",
          "doseText": "5–10 mg/kg/dose caffeine citrate once daily",
          "frequency": "Once daily (Q24H)",
          "dosesPerDay": 1,
          "duration": "Until 34–35 wks PMA & 5–7d apnoea-free",
          "doseMin": 5,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "10 mg/kg/day",
          "maxDaily": "10 mg/kg/day",
          "maxObj": {
            "val": 10,
            "unit": "mg",
            "per": "kg_day",
            "text": "Max 10 mg/kg/day maintenance"
          },
          "ref": "SA Paediatric Hospital Level STG Sec 19.3.4 & CHBAH Neonatal Protocols",
          "stgSection": "19.3.4",
          "notes": "Standard maintenance is 5 mg/kg OD; may increase up to 10 mg/kg OD for recurrent apnoea after excluding sepsis/hypoglycaemia/IVH.",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-calcitriol",
      "name": "Calcitriol",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Hypocalcaemia in children",
          "route": "oral",
          "doseText": "0.01–0.04 mcg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.01,
          "doseMax": 0.04,
          "unit": "mcg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.8, p. 7.34",
          "stgSection": "7.8",
          "notes": "Calcitriol, oral, 0.01–0.04 mcg/kg/day",
          "verified": false
        }
      ],
      "verified": false
    },
    {
      "id": "f-calcium-elemental",
      "name": "Calcium (Elemental)",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Hypocalcaemia in children",
          "route": "oral",
          "doseText": "45–65 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 45,
          "doseMax": 65,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.8, p. 7.34",
          "stgSection": "7.8",
          "notes": "elemental, oral, 45–65 mg/kg/day until a normal calcium level is achieved (given with meals)",
          "verified": false
        }
      ],
      "verified": false
    },
    {
      "id": "f-calcium-chloride-10",
      "name": "Calcium Chloride 10%",
      "category": "Resuscitation & APLS Emergencies",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Resuscitation / Hyperkalaemia Cardioprotection",
          "route": "IV Slowly",
          "doseText": "0.2 mL/kg/dose",
          "frequency": "Slow IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.2,
          "doseMax": 0.2,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "Max 10 mL",
          "maxDaily": "",
          "maxObj": {
            "val": 10,
            "unit": "mL",
            "per": "dose",
            "text": "Max 10 mL"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.2 mL/kg of 10% CaCl2 slowly IV (central line preferred); infusion 0.02–0.08 mL/kg/hr",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-calcium-gluconate-10",
      "name": "Calcium Gluconate 10%",
      "category": "Resuscitation & APLS Emergencies",
      "sources": [
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Hyperkalaemia Cardiac Stabiliser",
          "route": "IV Slowly",
          "doseText": "0.5 mL/kg/dose",
          "frequency": "Slow IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "Max 10 mL",
          "maxDaily": "",
          "maxObj": {
            "val": 10,
            "unit": "mL",
            "per": "dose",
            "text": "Max 10 mL (>20 kg)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.5 mL/kg/dose IV slowly (10% solution)",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Major Trauma MHP (Ionised Ca <1.0 mmol/L) / Hyperkalaemia Arrhythmia (APLS 7e)",
          "route": "IV / IO over 10–20 minutes",
          "doseText": "0.5 mL/kg of 10% Calcium Gluconate (>20 kg: max 10 mL) — ~0.1 mmol/kg IV",
          "frequency": "STAT over 10–20 min (routinely after MHP pack 1)",
          "dosesPerDay": 1,
          "duration": "As required to keep ionised Ca >1.0 mmol/L",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "10 mL (>20 kg)",
          "maxDaily": "",
          "ref": "APLS 7th Edition (2023/Oct 2024) — P-TRAUMATIC & Hyperkalaemia",
          "notes": "ECG monitoring during infusion; extravasation risk.",
          "maxObj": {
            "val": 10,
            "unit": "mL",
            "per": "dose",
            "text": "Max 10 mL (>20 kg)"
          },
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Hyperkalaemia Cardiac Stabiliser: 0.5 mL/kg/dose (IV Slowly, Slow IV)"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "Major Trauma MHP (Ionised Ca <1.0 mmol/L) / Hyperkalaemia Arrhythmia (APLS 7e): 0.5 mL/kg of 10% Calcium Gluconate (>20 kg: max 10 mL) — ~0.1 mmol/kg IV (IV / IO over 10–20 minutes, STAT over 10–20 min (routinely after MHP pack 1))"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-calcium-resonium",
      "name": "Calcium Resonium",
      "category": "Toxicology, Antidotes & Reversal Agents",
      "sources": [
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "APLS_7E",
          "indication": "Hyperkalaemia — Potassium Removal (APLS 7e)",
          "route": "PO or PR",
          "doseText": "1 g/kg PO or PR",
          "frequency": "STAT (may repeat per K+)",
          "dosesPerDay": 1,
          "duration": "Until K+ controlled / dialysis arranged",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "g",
          "basis": "per_dose",
          "maxSingle": "30 g",
          "maxDaily": "",
          "ref": "APLS 7th Edition (2023) — Hyperkalaemia",
          "notes": "Also known as Calcium Polystyrene Sulphonate (SA hospitals may stock Kayexalate / Sodium Polystyrene Sulphonate 1 g/kg).",
          "maxObj": {
            "val": 30,
            "unit": "g",
            "per": "dose",
            "text": "Max 30 g/dose"
          },
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-captopril",
      "name": "Captopril",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Heart failure, acute with pulmonary oedema",
          "route": "oral",
          "doseText": "0.5–1 mg/kg/day (in 3 divided doses)",
          "frequency": "Q8H (3 divided doses)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.9.1, p. 4.21",
          "stgSection": "4.9.1",
          "notes": "Captopril, oral: o Initial dose: 0.5–1 mg/kg/24 hours in 3 divided doses (8 hourly) for 24– 48 hours",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Heart failure, maintenance therapy",
          "route": "oral",
          "doseText": "0.5–1 mg/kg/day (in 3 divided doses)",
          "frequency": "Q8H (3 divided doses)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.9.2, p. 4.22",
          "stgSection": "4.9.2",
          "notes": "Captopril, oral: o Initial dose: 0.5–1 mg/kg/24 hours in 3 divided doses (8 hourly) for 24– 48 hours",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Hypertension, chronic",
          "route": "oral",
          "doseText": "0.1 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.11.2, p. 4.36",
          "stgSection": "4.11.2",
          "notes": "Captopril, oral: o Initial dose: 0.1 mg/kg/dose 8 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Heart failure in neonates",
          "route": "oral",
          "doseText": "0.2 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.2,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.4.1, p. 19.28",
          "stgSection": "19.4.1",
          "notes": "Captopril, oral, 0.2 mg/kg/dose, 8–12 hourly, initially",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Heart Failure / Hypertension",
          "route": "PO",
          "doseText": "0.1 mg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 2 mg/kg/day",
          "maxDaily": "",
          "maxObj": {
            "val": 2,
            "unit": "mg",
            "per": "kg_day",
            "text": "Max 2 mg/kg/day (or 6 mg/kg/day in older children; adult max 150 mg/day)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.1 mg/kg Q8H PO (max 2 mg/kg)",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Heart failure, acute with pulmonary oedema: 0.5–1 mg/kg/day (in 3 divided doses) (oral, Q8H (3 divided doses)) • Heart failure, maintenance therapy: 0.5–1 mg/kg/day (in 3 divided doses) (oral, Q8H (3 divided doses))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Heart Failure / Hypertension: 0.1 mg/kg/dose (PO, Q8H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-carbamazepine",
      "name": "Carbamazepine",
      "category": "Neurology & Epilepsy",
      "sources": [
        "BARA_PICU",
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Anticonvulsant",
          "route": "PO",
          "doseText": "10–20 mg/kg/day",
          "frequency": "Divided Q8–12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 10,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Target level: 17–51 umol/L",
          "verified": true
        },
        {
          "source": "NEURO_CLINIC",
          "indication": "Focal Seizures — Maintenance (Epilepsy Clinic Table)",
          "route": "PO (Syrup/Degrenol Q8H; Tegretol CR Q12H)",
          "doseText": "Start 5–7 mg/kg/day (+2.5–5 mg/kg/day q7d) → Maint 15–20 mg/kg/day",
          "frequency": "Q8H (syrup / Degrenol state tab) or Q12H (CR tab)",
          "dosesPerDay": 3,
          "duration": "Long-term (FBC Diff, U&E, LFT at 6 mo then annually)",
          "doseMin": 15,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "600 mg BD",
          "maxDaily": "1200 mg/day",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 1)",
          "notes": "EXACERBATES myoclonic & absence seizures! Auto-induces own metabolism — build slowly (start nocte → BD → TDS; lower AM / higher PM dose). Degrenol (state) is NOT controlled release → give Q8H. Therapeutic level 17–51 umol/L (Toxic >63 umol/L). STOP if rash (SJS — HLA risk in Asian ancestry). SE: diplopia, ataxia, hyponatraemia, ↑LFT, pancytopenia.",
          "maxObj": {
            "val": 1200,
            "unit": "mg",
            "per": "day",
            "text": "Max 1200 mg/day (600 mg BD)"
          },
          "verified": true
        }
      ],
      "brands": "Tegretol, Degrenol (state — NOT controlled release; Tab 200/400 mg, Syrup 100 mg/5 mL)",
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Anticonvulsant: 10–20 mg/kg/day (PO, Divided Q8–12H)"
            },
            {
              "source": "NEURO_CLINIC",
              "sourceLabel": "Epilepsy & Neurodev Clinic (KPC)",
              "summary": "Focal Seizures — Maintenance (Epilepsy Clinic Table): Start 5–7 mg/kg/day (+2.5–5 mg/kg/day q7d) → Maint 15–20 mg/kg/day (PO (Syrup/Degrenol Q8H; Tegretol CR Q12H), Q8H (syrup / Degrenol state tab) or Q12H (CR tab))"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-carbimazole",
      "name": "Carbimazole",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Hyperthyroidism, Graves disease",
          "route": "oral",
          "doseText": "0.5 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.14, p. 7.39",
          "stgSection": "7.14",
          "notes": "Carbimazole, oral, 0.5 mg/kg once daily",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-carvedilol",
      "name": "Carvedilol",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Heart Failure",
          "route": "PO",
          "doseText": "0.05 mg/kg/dose",
          "frequency": "Q12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.05,
          "doseMax": 0.05,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 0.8 mg/kg",
          "maxDaily": "",
          "maxObj": {
            "val": 0.8,
            "unit": "mg",
            "per": "kg_day",
            "text": "Max 0.8 mg/kg/day (adult max 50 mg/day)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.05 mg/kg PO Q12H (max 0.8 mg/kg)",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-caspofungin",
      "name": "Caspofungin",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Invasive Candidiasis (Bara PICU)",
          "route": "IV (BSA)",
          "doseText": "70 mg/m²",
          "frequency": "Load 70 mg/m², Maint 50 mg/m² daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 70,
          "doseMax": 70,
          "unit": "mg",
          "basis": "per_m2",
          "maxSingle": "Max 70 mg load / 50 mg maint",
          "maxDaily": "",
          "maxObj": {
            "val": 70,
            "unit": "mg",
            "per": "dose",
            "text": "Max 70 mg"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Dosed on Body Surface Area (mg/m²)",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-cefazolin",
      "name": "Cefazolin",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "Surgical Antibiotic Prophylaxis",
          "route": "IV (within 60 minutes of first incision)",
          "doseText": "30 mg/kg single dose",
          "frequency": "Single pre-incision dose; repeat ONLY if surgery > 4 hours",
          "dosesPerDay": 1,
          "duration": "Single dose (up to 24h post-op may be considered for cardiac surgery)",
          "doseMin": 30,
          "doseMax": 30,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "2000 mg (2 g)",
          "maxDaily": "Single dose (unless prolonged >4h)",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2000 mg (2 g) single pre-incision dose"
          },
          "ref": "SA STG Sec 11, p. 11.2",
          "stgSection": "11",
          "stgDrugId": "drug-cefazolin",
          "stgIndId": "ind-cefazolin-surg",
          "notes": "Severe beta-lactam/cephalosporin anaphylaxis.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Effusion and empyema",
          "route": "IV",
          "doseText": "25 mg/kg",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 25,
          "doseMax": 25,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 15.2.1, p. 15.13",
          "stgSection": "15.2.1",
          "notes": "Cefazolin, IV, 25 mg/kg 8 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Surgical Prophylaxis (Bara PICU)",
          "route": "IV",
          "doseText": "15–50 mg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 15,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 1 g",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1 g"
          },
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA. Prophylaxis only",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Surgical Antibiotic Prophylaxis: 30 mg/kg single dose (IV (within 60 minutes of first incision), Single pre-incision dose; repeat ONLY if surgery > 4 hours) • Surgical Antibiotic Prophylaxis: 30 mg/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Surgical Prophylaxis (Bara PICU): 15–50 mg/kg/dose (IV, Q8H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-cefepime",
      "name": "Cefepime",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Febrile Neutropenia / Pseudomonas (Bara PICU)",
          "route": "IV",
          "doseText": "25–50 mg/kg/dose",
          "frequency": "Q8–12H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 25,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 2 g/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2 g/dose"
          },
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA. Use 50 mg/kg Q8H in severe sepsis",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-cefotaxime",
      "name": "Cefotaxime",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "Persistent diarrhoea",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 2.2.5, p. 2.19",
          "stgSection": "2.2.5",
          "notes": "Cefotaxime, IV, 50 mg/kg/dose 6 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Osteitis/osteomyelitis, acute / Meningitis bacterial, neonatal",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.31, 19.5.1",
          "stgSection": "8.31",
          "notes": "Cefotaxime, IV, 50 mg/kg/dose",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Preseptal and orbital cellulitis / Acute bacterial tracheitis",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 16.13, 17.3.1",
          "stgSection": "16.13",
          "notes": "Cefotaxime, IV, 50 mg/kg/dose 6–8 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Sepsis / Meningitis (Bara PICU)",
          "route": "IV",
          "doseText": "25–50 mg/kg/dose",
          "frequency": "Q6–8H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 25,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 2 g/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2 g/dose"
          },
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA. 25–50 mg/kg IV Q6–8H",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Neonatal Sepsis / Meningitis — PMA/PNA-Stratified (PNA ≤7d: Q12H; PNA 8–28d: Q8H)",
          "route": "IV",
          "doseText": "50 mg/kg/dose IV: PNA ≤7 days Q12H | PNA 8–28 days Q8H (Meningitis: 50 mg/kg Q6–8H)",
          "frequency": "Q12H (≤7d) / Q8H (8–28d)",
          "dosesPerDay": 2,
          "duration": "7–10 days (14–21 days Gram-negative meningitis)",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "50 mg/kg/dose (neonatal)",
          "maxDaily": "100–200 mg/kg/day depending on PNA",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2 g/dose"
          },
          "ref": "SA STG Sec 19.5.1 / 19.5.2 & CHBAH Neonatal Protocols",
          "stgSection": "19.5.1",
          "notes": "Preferred 3rd-generation cephalosporin in neonates ≤28 days (safer than Ceftriaxone: does not displace bilirubin or precipitate with IV calcium).",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Persistent diarrhoea: 50 mg/kg/dose (IV, Q6H (every 6 hours)) • Osteitis/osteomyelitis, acute / Meningitis bacterial, neonatal: 50 mg/kg/dose (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Sepsis / Meningitis (Bara PICU): 25–50 mg/kg/dose (IV, Q6–8H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-ceftazidime",
      "name": "Ceftazidime",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "Osteitis/osteomyelitis, acute",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.31, p. 8.50",
          "stgSection": "8.31",
          "notes": "Ceftazidime, IV, 50 mg/kg/dose 6 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Pseudomonas Coverage (Bara PICU)",
          "route": "IV",
          "doseText": "25–50 mg/kg/dose",
          "frequency": "Q6–8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 25,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 2 g/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2 g/dose"
          },
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA. 25–50 mg/kg IV Q6–8H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Osteitis/osteomyelitis, acute: 50 mg/kg/dose (IV, Q6H (every 6 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Pseudomonas Coverage (Bara PICU): 25–50 mg/kg/dose (IV, Q6–8H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-ceftriaxone",
      "name": "Ceftriaxone",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Acute Bacterial Meningitis (> 60 Days — Empiric IV)",
          "route": "IV",
          "doseText": "100 mg/kg once daily",
          "frequency": "Once daily (24 hourly)",
          "dosesPerDay": 1,
          "duration": "N. meningitidis: 5d; S. pneumoniae / H. influenzae: 10d; Gram-negative bacilli: 21d; uncomplicated culture-negative: 5d",
          "doseMin": 100,
          "doseMax": 100,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "4000 mg (4 g) adult ceiling — verify for adolescents > 40 kg",
          "maxDaily": "100 mg/kg/day (adult ceiling 4 g/day)",
          "maxObj": {
            "val": 4000,
            "unit": "mg",
            "per": "day",
            "text": "Max 4 g (4000 mg)/day"
          },
          "ref": "SA STG Sec 8.11, p. 8.21",
          "stgSection": "8.11",
          "stgDrugId": "drug-ceftriaxone",
          "stgIndId": "ind-ceftriaxone-meningitis",
          "notes": "Avoid in neonates with hyperbilirubinaemia or receiving calcium-containing IV infusions.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Severe Dysentery (Unable to Take Oral Ciprofloxacin)",
          "route": "IV",
          "doseText": "100 mg/kg as a single daily dose",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "5 days",
          "doseMin": 100,
          "doseMax": 100,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "Not explicitly stated in STG 2.2.7",
          "maxDaily": "100 mg/kg/day",
          "maxObj": {
            "val": 4000,
            "unit": "mg",
            "per": "day",
            "text": "Max 4 g (4000 mg)/day"
          },
          "ref": "SA STG Sec 2.2.7, p. 2.24",
          "stgSection": "2.2.7",
          "stgDrugId": "drug-ceftriaxone",
          "stgIndId": "ind-ceftriaxone-dysentery",
          "notes": "Exclude intussusception; avoid with IV calcium in neonates.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Persistent diarrhoea / Dysentery, Pericardial Effusion, Plasmodium Falciparum malaria, severe, complicated (+7 STG indications)",
          "route": "IV",
          "doseText": "100 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 100,
          "doseMax": 100,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 4000,
            "unit": "mg",
            "per": "day",
            "text": "Max 4 g (4000 mg)/day"
          },
          "ref": "SA STG Sec 2.2.5, 2.2.7, 4.7, 8.9.2, 8.11 et al.",
          "stgSection": "2.2.5",
          "notes": "Ceftriaxone, IV, 100 mg/kg/dose once daily",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Anaemia, aplastic",
          "route": "IV",
          "doseText": "50 mg/kg",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 4000,
            "unit": "mg",
            "per": "day",
            "text": "Max 4 g (4000 mg)/day"
          },
          "ref": "SA STG Sec 3.1, p. 3.2",
          "stgSection": "3.1",
          "notes": "Ceftriaxone, IV, 50 mg/kg twice daily",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Anaemia, sickle cell / Disseminated intravascular coagulation",
          "route": "IV",
          "doseText": "50–80 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 50,
          "doseMax": 80,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 4000,
            "unit": "mg",
            "per": "day",
            "text": "Max 4 g (4000 mg)/day"
          },
          "ref": "SA STG Sec 3.2.2, 3.11",
          "stgSection": "3.2.2",
          "notes": "Ceftriaxone, IV, 50–80 mg/kg/dose once daily",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Epiglottitis / Preseptal and orbital cellulitis",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 4000,
            "unit": "mg",
            "per": "day",
            "text": "Max 4 g (4000 mg)/day"
          },
          "ref": "SA STG Sec 15.5.1, 16.13",
          "stgSection": "15.5.1",
          "notes": "Ceftriaxone, IV, 50 mg/kg/dose, once daily for 7 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Acute bacterial tracheitis",
          "route": "IV",
          "doseText": "80 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 80,
          "doseMax": 80,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 4000,
            "unit": "mg",
            "per": "day",
            "text": "Max 4 g (4000 mg)/day"
          },
          "ref": "SA STG Sec 17.3.1, p. 17.4",
          "stgSection": "17.3.1",
          "notes": "Ceftriaxone, IV, 80 mg/kg once daily",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Sepsis / Meningitis (Bara PICU)",
          "route": "IV",
          "doseText": "25–50 mg/kg/dose",
          "frequency": "Q12–24H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 25,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 2 g/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2 g/dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "50 mg/kg Q12H for meningitis",
          "verified": true
        }
      ],
      "safetyWarning": "CONTRAINDICATED in neonates (≤28 days) with hyperbilirubinaemia (displaces albumin-bound bilirubin → kernicterus) or receiving calcium-containing IV infusions (fatal pulmonary/renal Ca-ceftriaxone precipitates). Use Cefotaxime in neonates (SA STG Sec 19.5.1).",
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Acute Bacterial Meningitis (> 60 Days — Empiric IV): 100 mg/kg once daily (IV, Once daily (24 hourly)) • Severe Dysentery (Unable to Take Oral Ciprofloxacin): 100 mg/kg as a single daily dose (IV, Once daily)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Sepsis / Meningitis (Bara PICU): 25–50 mg/kg/dose (IV, Q12–24H)"
            }
          ],
          "rationale": "SA STG Sec 8.11 uses 100 mg/kg IV ONCE DAILY (max 4 g/day) for acute bacterial meningitis (>60 days); CHBAH Bara PICU card lists 50 mg/kg Q12H (same 100 mg/kg/day total, split BD to maintain CSF trough levels in critically ill PICU patients)."
        }
      ],
      "verified": true
    },
    {
      "id": "f-cefuroxime",
      "name": "Cefuroxime",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Moderate–Severe Infection (Bara PICU)",
          "route": "IV",
          "doseText": "25–50 mg/kg/dose",
          "frequency": "Q6–8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 25,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 1.5 g/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 1500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1.5 g/dose"
          },
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-cephalexin",
      "name": "Cephalexin",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Staphylococcal scalded skin syndrome / Erythema and desquamation, Erythema multiforme, Cellulitis and erysipelas (+1 STG indications)",
          "route": "oral",
          "doseText": "25 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 25,
          "doseMax": 25,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 5.1.2, 5.2, 5.2.1, 5.3.3, 5.3.4",
          "stgSection": "5.1.2",
          "notes": "Cephalexin, oral, 25 mg/kg/dose 6 hourly for 7 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Varicella (chicken pox)",
          "route": "oral",
          "doseText": "12.5 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 12.5,
          "doseMax": 12.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.25, p. 8.41",
          "stgSection": "8.25",
          "notes": "Cephalexin, oral, 12.5 mg/kg/dose, 6 hourly for 5 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Effusion and empyema",
          "route": "oral",
          "doseText": "6.25–12.5 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 6.25,
          "doseMax": 12.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 15.2.1, p. 15.13",
          "stgSection": "15.2.1",
          "notes": "Cephalexin, oral, 6.25–12.5 mg/kg/dose 6 hourly",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-chloramphenicol",
      "name": "Chloramphenicol",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Severe Infection (Bara PICU)",
          "route": "IV",
          "doseText": "25 mg/kg/dose",
          "frequency": "Q6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 25,
          "doseMax": 25,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "25 mg/kg IV Q6H",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-chlorphenamine",
      "name": "Chlorphenamine",
      "category": "Resuscitation & APLS Emergencies",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Anaphylaxis Continuation Therapy",
          "route": "Oral",
          "doseText": "0.1 mg/kg/dose",
          "frequency": "6 hourly",
          "dosesPerDay": 4,
          "duration": "24–48 hours, if necessary",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Not explicitly stated in STG 1.1.3",
          "maxDaily": "Not explicitly stated in STG 1.1.3",
          "maxObj": {
            "val": 4,
            "unit": "mg",
            "per": "dose",
            "text": "Max 4 mg/dose (adult ceiling)"
          },
          "ref": "SA STG Sec 1.1.3, p. 1.6",
          "stgSection": "1.1.3",
          "stgDrugId": "drug-chlorphenamine",
          "stgIndId": "ind-chlorphenamine-anaphylaxis",
          "notes": "Sedation; adjunctive only.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Chronic cholestasis / Pruritus / HIV skin & mucosal disorders",
          "route": "oral",
          "doseText": "0.1 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 1.1.3, 2.3.2, 5.5.2, 5.5.2.1, 25.3 et al.",
          "stgSection": "1.1.3",
          "notes": "Chlorphenamine, oral, 0.1 mg/kg/dose 6 hourly for 24–48 hours, if necessary",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Drug reactions / Eczema, Urticaria",
          "route": "oral",
          "doseText": "0.1 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 5.3.1, 5.3.4, 5.3.7",
          "stgSection": "5.3.1",
          "notes": "Chlorphenamine, oral, 0.1 mg/kg/dose as a single dose at night",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Varicella (chicken pox)",
          "route": "oral",
          "doseText": "0.1 mg/kg",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.25, p. 8.41",
          "stgSection": "8.25",
          "notes": "Chlorphenamine, oral, 0.1 mg/kg 6–8 hourly for 24– 48 hours",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-chlorpromazine-largactil",
      "name": "Chlorpromazine (Largactil)",
      "category": "Child Psychiatry & Neurodevelopment",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Agitation / Sedation",
          "route": "IV",
          "doseText": "0.25–1.0 mg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.25,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 20 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 20,
            "unit": "mg",
            "per": "dose",
            "text": "Max 20 mg"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.25–1 mg/kg Q8H IV (max 20 mg)",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-cholestyramine",
      "name": "Cholestyramine",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Chronic cholestasis",
          "route": "oral",
          "doseText": "240 mg/kg/day",
          "frequency": "Q8H (3 divided doses with meals)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 240,
          "doseMax": 240,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 8000,
            "unit": "mg",
            "per": "day",
            "text": "Max 8 g/day (paediatric ceiling)"
          },
          "ref": "SA STG Sec 2.3.2, p. 2.28",
          "stgSection": "2.3.2",
          "notes": "Colestyramine, oral, 240 mg/kg/day in 3 divided doses with meals",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-cimetidine",
      "name": "Cimetidine",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "H2 Antagonist",
          "route": "IV",
          "doseText": "5–10 mg/kg/dose",
          "frequency": "Q6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 5,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "5–10 mg/kg Q6H IV",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-ciprofloxacin",
      "name": "Ciprofloxacin",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "Shigella Dysentery (Oral First-Line)",
          "route": "Oral",
          "doseText": "15 mg/kg/dose",
          "frequency": "12 hourly",
          "dosesPerDay": 2,
          "duration": "3 days",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Not explicitly stated in STG 2.2.7 (standard adult single dose 500 mg)",
          "maxDaily": "30 mg/kg/day (15 mg/kg/dose x 2)",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/dose PO (400 mg IV)"
          },
          "ref": "SA STG Sec 2.2.7, p. 2.24",
          "stgSection": "2.2.7",
          "stgDrugId": "drug-ciprofloxacin",
          "stgIndId": "ind-cipro-dysentery",
          "notes": "Exclude intussusception before treating bloody stools as dysentery.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Cholera",
          "route": "oral",
          "doseText": "20 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 750 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 750,
            "unit": "mg",
            "per": "dose",
            "text": "Max 750 mg"
          },
          "ref": "SA STG Sec 2.2.1, p. 2.4",
          "stgSection": "2.2.1",
          "notes": "Ciprofloxacin, oral, 20 mg/kg as a single dose (maximum 750 mg)",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Dysentery",
          "route": "oral",
          "doseText": "15 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/dose PO (400 mg IV)"
          },
          "ref": "SA STG Sec 2.2.7, p. 2.23",
          "stgSection": "2.2.7",
          "notes": "Ciprofloxacin, oral, 15 mg/kg/dose 12 hourly for 3 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Penicillin Allergy — Oral Mild/Moderate Infection (6 mg/kg Q12H, SA STG Sec 25.4.1)",
          "route": "oral",
          "doseText": "6 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 6,
          "doseMax": 6,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/dose PO (400 mg IV)"
          },
          "ref": "SA STG Sec 25.4.1, p. 25.4",
          "stgSection": "25.4.1",
          "notes": "Ciprofloxacin, oral, 6 mg/kg/dose 12 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Penicillin Allergy — Severe / IV / Complicated Infection (10 mg/kg Q12H, SA STG Sec 25.4.1)",
          "route": "oral",
          "doseText": "10 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/dose PO (400 mg IV)"
          },
          "ref": "SA STG Sec 25.4.1, p. 25.4",
          "stgSection": "25.4.1",
          "notes": "Ciprofloxacin, oral, 10 mg/kg/dose 12 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Gram-Negative / Severe Sepsis (Bara PICU)",
          "route": "IV",
          "doseText": "10–15 mg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 10,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 400 mg/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 400,
            "unit": "mg",
            "per": "dose",
            "text": "Max 400 mg/dose"
          },
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Shigella Dysentery (Oral First-Line): 15 mg/kg/dose (Oral, 12 hourly) • Cholera: 20 mg/kg (oral, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Gram-Negative / Severe Sepsis (Bara PICU): 10–15 mg/kg/dose (IV, Q8H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-cisatracurium",
      "name": "Cisatracurium",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Induction of anaesthesia",
          "route": "IV",
          "doseText": "0.1–0.15 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.2.2, p. 22.6",
          "stgSection": "22.1.2.2",
          "notes": "Cisatracurium, IV, 0.1–0.15 mg/kg",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Initial Bolus",
          "route": "IV",
          "doseText": "0.15 mg/kg/dose",
          "frequency": "STAT IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.15,
          "doseMax": 0.15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Infusion: 1–10 mcg/kg/min IV",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Continuous Infusion",
          "route": "IV Infusion",
          "doseText": "1–10 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 10,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "1–10 mcg/kg/min IV",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Induction of anaesthesia: 0.1–0.15 mg/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Initial Bolus: 0.15 mg/kg/dose (IV, STAT IV) • Continuous Infusion: 1–10 mcg/kg/min (IV Infusion, Continuous IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-citalopram",
      "name": "Citalopram",
      "category": "Child Psychiatry & Neurodevelopment",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Generalised anxiety disorder (GAD)",
          "route": "oral",
          "doseText": "0.4 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.4,
          "doseMax": 0.4,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 14.5.1, p. 14.19",
          "stgSection": "14.5.1",
          "notes": "Citalopram, oral, 0.4 mg/kg/day",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Obsessive compulsive disorder (OCD)",
          "route": "oral",
          "doseText": "0.4 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.4,
          "doseMax": 0.4,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 14.6, p. 14.20",
          "stgSection": "14.6",
          "notes": "Citalopram, oral, 0.4 mg/kg/day",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Post traumatic stress disorder (PTSD)",
          "route": "oral",
          "doseText": "0.4 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.4,
          "doseMax": 0.4,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 14.7, p. 14.22",
          "stgSection": "14.7",
          "notes": "Citalopram, oral, 0.4 mg/kg/day",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Anxiety",
          "route": "oral",
          "doseText": "0.4 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.4,
          "doseMax": 0.4,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 21.1.3.1, p. 21.11",
          "stgSection": "21.1.3.1",
          "notes": "Citalopram, oral, 0.4 mg/kg/day",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Depression",
          "route": "oral",
          "doseText": "0.4 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.4,
          "doseMax": 0.4,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 21.1.3.2, p. 21.12",
          "stgSection": "21.1.3.2",
          "notes": "Citalopram, oral, 0.4 mg/kg/day",
          "verified": false
        }
      ],
      "verified": false
    },
    {
      "id": "f-clarithromycin",
      "name": "Clarithromycin",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Mycobacterium avium complex (MAC) infection",
          "route": "oral",
          "doseText": "7.5 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 7.5,
          "doseMax": 7.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.15, p. 8.28",
          "stgSection": "8.15",
          "notes": "Clarithromycin, oral, 7.5 mg/kg/dose 12 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Atypical Pneumonia (Bara PICU)",
          "route": "IV",
          "doseText": "7.5–15 mg/kg/dose",
          "frequency": "Q12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 7.5,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 500 mg/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "7.5–15 mg/kg IV Q12H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Mycobacterium avium complex (MAC) infection: 7.5 mg/kg/dose (oral, Q12H (every 12 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Atypical Pneumonia (Bara PICU): 7.5–15 mg/kg/dose (IV, Q12H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-clindamycin",
      "name": "Clindamycin",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Staphylococcal scalded skin syndrome / Erythema and desquamation, Erythema multiforme, Cellulitis and erysipelas (+4 STG indications)",
          "route": "oral",
          "doseText": "6 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 6,
          "doseMax": 6,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 600,
            "unit": "mg",
            "per": "dose",
            "text": "Max 600 mg/dose"
          },
          "ref": "SA STG Sec 5.1.2, 5.2, 5.2.1, 5.3.3, 8.29 et al.",
          "stgSection": "5.1.2",
          "notes": "Clindamycin, oral, 6 mg/kg/dose, 6 hourly for 10 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Malaria / Plasmodium Falciparum malaria, severe, complicated",
          "route": "oral",
          "doseText": "10 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 600,
            "unit": "mg",
            "per": "dose",
            "text": "Max 600 mg/dose"
          },
          "ref": "SA STG Sec 8.9, 8.9.2",
          "stgSection": "8.9",
          "notes": "Clindamycin, oral, 10 mg/kg/dose 12 hourly for 7 days",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Anaerobic / Toxin-Mediated Sepsis (Bara PICU)",
          "route": "IV",
          "doseText": "10–20 mg/kg/dose",
          "frequency": "Q8H over 1 hr",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 10,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 600 mg/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 600,
            "unit": "mg",
            "per": "dose",
            "text": "Max 600 mg/dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "10–20 mg/kg IV Q8H over 1 hr",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Staphylococcal scalded skin syndrome / Erythema and desquamation, Erythema multiforme, Cellulitis and erysipelas (+4 STG indications): 6 mg/kg/dose (oral, Q6H (every 6 hours)) • Malaria / Plasmodium Falciparum malaria, severe, complicated: 10 mg/kg/dose (oral, Q12H (every 12 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Anaerobic / Toxin-Mediated Sepsis (Bara PICU): 10–20 mg/kg/dose (IV, Q8H over 1 hr)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-clobazam",
      "name": "Clobazam",
      "category": "Neurology & Epilepsy",
      "sources": [
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "NEURO_CLINIC",
          "indication": "Bridging Therapy (e.g., while titrating Lamotrigine) / Febrile Seizure Rescue",
          "route": "PO",
          "doseText": "Start 0.2 mg/kg nocte → increase after 5–7d into BD (higher PM, lower AM) → Max 1 mg/kg/day",
          "frequency": "Nocte → Q12H",
          "dosesPerDay": 2,
          "duration": "Bridging or short-term",
          "doseMin": 0.2,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "30 mg/day (irrespective of weight)",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 5)",
          "notes": "If no response at 1 mg/kg/day, unlikely to respond higher. Adjust in liver impairment. SE: sedation, ataxia, paradoxical agitation/behaviour changes (especially ADHD), rash/SJS/TEN.",
          "maxObj": {
            "val": 30,
            "unit": "mg",
            "per": "day",
            "text": "Max 30 mg/day"
          },
          "verified": true
        }
      ],
      "brands": "Urbanol (Tabs 5/10/20 mg)",
      "verified": true
    },
    {
      "id": "f-clonazepam",
      "name": "Clonazepam",
      "category": "Neurology & Epilepsy",
      "sources": [
        "BARA_PICU",
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Status Epilepticus Loading",
          "route": "IV",
          "doseText": "100–200 mcg/kg/dose",
          "frequency": "STAT (max 3 doses)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 100,
          "doseMax": 200,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "Max 2 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 2000,
            "unit": "mcg",
            "per": "dose",
            "text": "Max 2 mg"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.1–0.2 mg/kg IV",
          "verified": true
        },
        {
          "source": "NEURO_CLINIC",
          "indication": "Myoclonic Jerks / Startle Myoclonus / Dystonia (CP) / Holding Drug",
          "route": "PO",
          "doseText": "Start 0.01–0.03 mg/kg/day (2–3 div) → Maint 0.1 mg/kg/day in 3 divided doses (Max 0.2 mg/kg/day)",
          "frequency": "Q8H (3 divided doses)",
          "dosesPerDay": 3,
          "duration": "Long-term or bridging",
          "doseMin": 0.03,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "0.2 mg/kg/day",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 5)",
          "notes": "Smaller kids: 0.125 mg nocte → BD → TDS. Excellent for CP with startle myoclonus & dystonia ± epilepsy. SE: sedation, drooling/salivation. C/I: myasthenia gravis, sleep apnoea.",
          "verified": true
        }
      ],
      "brands": "Rivotril (Tabs 0.5/1/2 mg — 1 mg tab scores cleanly into quarters)",
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Status Epilepticus Loading: 100–200 mcg/kg/dose (IV, STAT (max 3 doses))"
            },
            {
              "source": "NEURO_CLINIC",
              "sourceLabel": "Epilepsy & Neurodev Clinic (KPC)",
              "summary": "Myoclonic Jerks / Startle Myoclonus / Dystonia (CP) / Holding Drug: Start 0.01–0.03 mg/kg/day (2–3 div) → Maint 0.1 mg/kg/day in 3 divided doses (Max 0.2 mg/kg/day) (PO, Q8H (3 divided doses))"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-clonidine",
      "name": "Clonidine",
      "category": "Child Psychiatry & Neurodevelopment",
      "sources": [
        "BARA_PICU",
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Sedation Weaning / Withdrawal",
          "route": "PO",
          "doseText": "1–5 mcg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 1,
          "doseMax": 5,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "1–5 mcg/kg/dose PO Q8H",
          "verified": true
        },
        {
          "source": "NEURO_CLINIC",
          "indication": "Dystonia / Tics / Movement Disorders / Post-op Pain & Sedation / Delirium",
          "route": "PO",
          "doseText": "Start 1 mcg/kg/dose nocte (0.5 mcg/kg in bigger kids) → build to BD/TDS (Delirium: up to 4 mcg/kg/dose)",
          "frequency": "Nocte → Q12H / Q8H (higher dose at night to preserve sleep-wake cycle)",
          "dosesPerDay": 3,
          "duration": "Titrate to response",
          "doseMin": 1,
          "doseMax": 4,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "4 mcg/kg/dose (delirium)",
          "maxDaily": "",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 8)",
          "notes": "Caution with antihypertensives & tricyclic antidepressants. SE: bradycardia, arrhythmia, hypotension. C/I: porphyria.",
          "verified": true
        }
      ],
      "brands": "Menograine (Alpha-2 agonist)",
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Sedation Weaning / Withdrawal: 1–5 mcg/kg/dose (PO, Q8H)"
            },
            {
              "source": "NEURO_CLINIC",
              "sourceLabel": "Epilepsy & Neurodev Clinic (KPC)",
              "summary": "Dystonia / Tics / Movement Disorders / Post-op Pain & Sedation / Delirium: Start 1 mcg/kg/dose nocte (0.5 mcg/kg in bigger kids) → build to BD/TDS (Delirium: up to 4 mcg/kg/dose) (PO, Nocte → Q12H / Q8H (higher dose at night to preserve sleep-wake cycle))"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-cloxacillin",
      "name": "Cloxacillin",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Pericardial Effusion / Bullae, Staphylococcal scalded skin syndrome, Erythema multiforme (+3 STG indications)",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.7, 5.1, 5.1.2, 5.2.1, 5.3.3 et al.",
          "stgSection": "4.7",
          "notes": "Cloxacillin, IV, 50 mg/kg/dose 6 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Arthritis, septic (pyogenic) / Osteitis/osteomyelitis, acute",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.29, 8.31",
          "stgSection": "8.29",
          "notes": "Cloxacillin, IV, 50 mg/kg/dose",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "MSSA Sepsis / Osteomyelitis (Bara PICU)",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "Q6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 2 g/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2 g/dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "50 mg/kg IV Q6H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Pericardial Effusion / Bullae, Staphylococcal scalded skin syndrome, Erythema multiforme (+3 STG indications): 50 mg/kg/dose (IV, Q6H (every 6 hours)) • Arthritis, septic (pyogenic) / Osteitis/osteomyelitis, acute: 50 mg/kg/dose (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "MSSA Sepsis / Osteomyelitis (Bara PICU): 50 mg/kg/dose (IV, Q6H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-co-trimoxazole-tmp-smx",
      "name": "Co-trimoxazole (TMP/SMX)",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "Persistent diarrhoea",
          "route": "oral",
          "doseText": "5 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 2.2.5, p. 2.19",
          "stgSection": "2.2.5",
          "notes": "Co-trimoxazole, oral, 5 mg/kg/dose of trimethoprim 12 hourly for 10 days",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Severe Sepsis / PCP (Bara PICU)",
          "route": "IV",
          "doseText": "20 mg/kg/day",
          "frequency": "Divided Q6H (TMP component)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA. PCP BSA dosing: Load 250 mg/m², then 150 mg/m² Q8H over 1 hr",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "HIV / HEI PJP Prophylaxis (SA STG Weight-Band Dosing — Start at 6 Weeks)",
          "route": "PO",
          "doseText": "<5 kg: 2.5 mL (20/100 mg) OD | 5–14.9 kg: 5 mL (40/200 mg) OD | 15–29.9 kg: 10 mL or 1 SS tab (80/400 mg) OD | ≥30 kg: 2 SS tabs or 1 DS tab (160/800 mg) OD",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "HEI: until HIV-negative after breastfeeding stops; CLHIV: per CD4/age criteria",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "160 mg TMP (1 DS tab) OD",
          "maxDaily": "160 mg TMP/day",
          "maxObj": {
            "val": 160,
            "unit": "mg",
            "per": "day",
            "text": "Max 160 mg TMP/day (prophylaxis)"
          },
          "ref": "SA NDoH ART Guidelines (2023/2026) & SA STG Sec 9.1.1 / 9.1.3",
          "stgSection": "9.1.1",
          "notes": "Dose expressed as Trimethoprim (TMP) component (~5 mg TMP/kg OD). High-risk HEIs start at 6 weeks; continue until confirmed HIV-negative 6 weeks post-weaning.",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Persistent diarrhoea: 5 mg/kg/dose (oral, Q12H (every 12 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Severe Sepsis / PCP (Bara PICU): 20 mg/kg/day (IV, Divided Q6H (TMP component))"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-codeine-phosphate",
      "name": "Codeine Phosphate",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Analgesia (Bara PICU)",
          "route": "PO",
          "doseText": "0.5–1.0 mg/kg/dose",
          "frequency": "Q4–6H PRN",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.5–1 mg/kg PO Q4–6H PRN",
          "verified": true
        }
      ],
      "safetyWarning": "CONTRAINDICATED in children < 12 years and post-tonsillectomy/adenoidectomy < 18 years (CYP2D6 ultra-rapid metaboliser fatal respiratory depression). Use oral morphine or paracetamol/ibuprofen per SA STG Ch 20.",
      "verified": true
    },
    {
      "id": "f-colistin",
      "name": "Colistin",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "MDR Gram-Negative (Section 21 Consent NB)",
          "route": "IV",
          "doseText": "150000 IU/kg/day",
          "frequency": "Load 150,000 IU/kg; Maint 150,000 IU/kg/day Q8–12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 150000,
          "doseMax": 150000,
          "unit": "IU",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA. Section 21 consent mandatory!",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-dantrolene",
      "name": "Dantrolene",
      "category": "Toxicology, Antidotes & Reversal Agents",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Malignant Hyperthermia Loading",
          "route": "IV",
          "doseText": "2.5 mg/kg/dose",
          "frequency": "Over 1 hour",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 2.5,
          "doseMax": 2.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 20 mg/kg",
          "maxDaily": "",
          "maxObj": {
            "val": 20,
            "unit": "mg",
            "per": "kg_day",
            "text": "Max 20 mg/kg cumulative"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Maintenance: 0.25 mg/kg/hr IV up to max 20 mg/kg",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-dapsone",
      "name": "Dapsone",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Allergies to sulphonamides",
          "route": "oral",
          "doseText": "2 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 2,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 25.4.2, p. 25.5",
          "stgSection": "25.4.2",
          "notes": "Dapsone, oral, 2 mg/kg daily",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-desferrioxamine",
      "name": "Desferrioxamine",
      "category": "Toxicology, Antidotes & Reversal Agents",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Iron poisoning",
          "route": "IV",
          "doseText": "15 mg/kg",
          "frequency": "Continuous IV infusion (up to 15 mg/kg/hr)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 80,
            "unit": "mg",
            "per": "kg_day",
            "text": "Max 80 mg/kg/24h (max 6 g/24h)"
          },
          "ref": "SA STG Sec 18.1.7, p. 18.11",
          "stgSection": "18.1.7",
          "notes": "Desferrioxamine, IV, 15 mg/kg/hour as a continuous infusion until acidosis resolves and urine is no longer pink",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-dexamethasone",
      "name": "Dexamethasone",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Acute Viral Croup (LTB — Alternative to Oral Prednisone)",
          "route": "IV or IM",
          "doseText": "0.5 mg/kg as a single dose",
          "frequency": "Single dose",
          "dosesPerDay": 1,
          "duration": "Single dose",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Not explicitly stated in STG 15.5.2",
          "maxDaily": "Single dose",
          "maxObj": {
            "val": 16,
            "unit": "mg",
            "per": "dose",
            "text": "Max 16 mg single dose (SA STG 15.5.2)"
          },
          "ref": "SA STG Sec 15.5.2, p. 15.32",
          "stgSection": "15.5.2",
          "stgDrugId": "drug-dexamethasone",
          "stgIndId": "ind-dex-croup",
          "notes": "Avoid steroids in patients with measles or herpes infection.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Acute Bacterial Meningitis with Raised ICP / Cerebral Oedema",
          "route": "IV",
          "doseText": "0.5 mg/kg/dose",
          "frequency": "12 hourly",
          "dosesPerDay": 2,
          "duration": "Per clinical response / specialist advice",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Not explicitly stated in STG 8.11",
          "maxDaily": "Not explicitly stated in STG 8.11",
          "maxObj": null,
          "ref": "SA STG Sec 8.11, p. 8.22",
          "stgSection": "8.11",
          "stgDrugId": "drug-dexamethasone",
          "stgIndId": "ind-dex-meningitis-icp",
          "notes": "Use alongside head elevation 30°, normocapnia (PaCO2 4–5 kPa), avoiding fluid overload.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Arthritis, septic (pyogenic)",
          "route": "IV",
          "doseText": "0.15 mg/kg",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 0.15,
          "doseMax": 0.15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.29, p. 8.47",
          "stgSection": "8.29",
          "notes": "Dexamethasone, IV, 0.15 mg/kg 6 hourly for 4 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Neurocysticercosis",
          "route": "IM",
          "doseText": "0.15 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 0.15,
          "doseMax": 0.15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 13.6, p. 13.35",
          "stgSection": "13.6",
          "notes": "Dexamethasone, IM, 0.15 mg/kg/dose 6 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Acute bacterial tracheitis",
          "route": "IV",
          "doseText": "0.15 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.15,
          "doseMax": 0.15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 17.3.1, p. 17.4",
          "stgSection": "17.3.1",
          "notes": "Dexamethasone, IV, 0.15 mg/kg/dose 8 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Spinal Cord Compression — Loading Dose (SA STG Sec 21.2.2)",
          "route": "IV",
          "doseText": "1–2 mg/kg",
          "frequency": "STAT IV loading dose",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "16 mg",
          "maxDaily": "Single loading dose",
          "maxObj": {
            "val": 16,
            "unit": "mg",
            "per": "dose",
            "text": "Max 16 mg IV loading dose"
          },
          "ref": "SA STG Sec 21.2.2, p. 21.19",
          "stgSection": "21.2.2",
          "notes": "Give 1–2 mg/kg IV STAT loading dose, then switch to maintenance 0.25–0.5 mg/kg/dose IV Q6H (SA STG Sec 21.2.2).",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Spinal Cord Compression — Maintenance (SA STG Sec 21.2.2)",
          "route": "IV",
          "doseText": "1–2 mg/kg",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 0.25,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "4 mg",
          "maxDaily": "16 mg/day",
          "maxObj": {
            "val": 4,
            "unit": "mg",
            "per": "dose",
            "text": "Max 4 mg/dose (16 mg/day)"
          },
          "ref": "SA STG Sec 21.2.2, p. 21.19",
          "stgSection": "21.2.2",
          "notes": "Maintenance after 1–2 mg/kg IV loading dose: 0.25–0.5 mg/kg/dose IV Q6H (SA STG Sec 21.2.2).",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Airway Oedema / Meningitis / Anti-inflammatory",
          "route": "IV",
          "doseText": "0.5–1.0 mg/kg/day",
          "frequency": "Q6–24H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.5–1 mg/kg/day IV Q6–24H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Acute Viral Croup (LTB — Alternative to Oral Prednisone): 0.5 mg/kg as a single dose (IV or IM, Single dose) • Acute Bacterial Meningitis with Raised ICP / Cerebral Oedema: 0.5 mg/kg/dose (IV, 12 hourly)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Airway Oedema / Meningitis / Anti-inflammatory: 0.5–1.0 mg/kg/day (IV, Q6–24H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-dexmedetomidine",
      "name": "Dexmedetomidine",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "PICU Sedation Loading",
          "route": "IV",
          "doseText": "1 mcg/kg/dose",
          "frequency": "Over 10 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Follow with 0.2–0.7 mcg/kg/hr IV infusion",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "PICU Sedation Maintenance Infusion",
          "route": "IV Infusion",
          "doseText": "0.2–0.7 mcg/kg/hr",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.2,
          "doseMax": 0.7,
          "unit": "mcg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Monitor for bradycardia/hypotension",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-dextrose-50",
      "name": "Dextrose 50%",
      "category": "Resuscitation & APLS Emergencies",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Hypoglycaemia Resuscitation",
          "route": "IV (diluted 1:1)",
          "doseText": "1 mL/kg/dose",
          "frequency": "STAT",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "1 mL/kg 50% dextrose + 1 mL/kg sterile water (= 2 mL/kg of 25% dextrose). Solutions ≥12.5% require central line.",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-diazepam",
      "name": "Diazepam",
      "category": "Neurology & Epilepsy",
      "sources": [
        "STG",
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Early Status Epilepticus (< 13 Years — Rectal, No IV Access)",
          "route": "Rectal",
          "doseText": "0.5 mg/kg/dose",
          "frequency": "Up to 2 benzodiazepine doses in Level 1",
          "dosesPerDay": 1,
          "duration": "Acute seizure termination",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "10 mg per dose",
          "maxDaily": "Max 2 doses in Level 1",
          "maxObj": {
            "val": 10,
            "unit": "mg",
            "per": "dose",
            "text": "Max 10 mg/dose (SA STG)"
          },
          "ref": "SA STG Sec 13.2.1, p. 13.8",
          "stgSection": "13.2.1",
          "stgDrugId": "drug-diazepam",
          "stgIndId": "ind-diazepam-se-rectal",
          "notes": "Respiratory depression; IV/IO dose is DIFFERENT (0.25 mg/kg, max 10 mg).",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Liver failure, acute",
          "route": "IV",
          "doseText": "0.2 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.2,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 10,
            "unit": "mg",
            "per": "dose",
            "text": "Max 10 mg/dose (SA STG)"
          },
          "ref": "SA STG Sec 2.3.9, p. 2.34",
          "stgSection": "2.3.9",
          "notes": "Diazepam, IV, 0.2 mg/kg",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Tetanus",
          "route": "IV",
          "doseText": "0.1–0.2 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 10,
            "unit": "mg",
            "per": "dose",
            "text": "Max 10 mg/dose (SA STG)"
          },
          "ref": "SA STG Sec 8.20, p. 8.34",
          "stgSection": "8.20",
          "notes": "Diazepam, IV, 0.1–0.2 mg/kg/dose 4–6 hourly, titrated according to response",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Anticholinergic poisoning / Volatile solvents, Sympathomimetic agent poisoning",
          "route": "IV",
          "doseText": "0.1–0.2 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 10,
            "unit": "mg",
            "per": "dose",
            "text": "Max 10 mg/dose (SA STG)"
          },
          "ref": "SA STG Sec 18.1.1, 18.1.5, 18.1.16",
          "stgSection": "18.1.1",
          "notes": "Diazepam, IV/oral, 0.1–0.2 mg/kg",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Status Epilepticus",
          "route": "IV",
          "doseText": "0.1–0.4 mg/kg/dose",
          "frequency": "Repeat PRN × 3",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.4,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 10 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 10,
            "unit": "mg",
            "per": "dose",
            "text": "Max 10 mg"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Sedation: 0.1 mg/kg IV; Withdrawal: 0.25 mg/kg PO Q6–8H (max 10 mg)",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Status Epilepticus — Step 1 & Step 2 Rectal (No IV/IO Access, APLS 7e)",
          "route": "PR (Rectal)",
          "doseText": "~0.5 mg/kg PR (1m–1y: 5 mg; 2–11y: 5–10 mg; 12–17y: 10–20 mg; max 20 mg)",
          "frequency": "At 5 min & repeat once at 10 min (max 2 benzodiazepine doses)",
          "dosesPerDay": 2,
          "duration": "Acute seizure termination",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "20 mg",
          "maxDaily": "Max 2 benzodiazepine doses",
          "ref": "APLS 7th Edition (2023) — Status Epilepticus",
          "notes": "Alternative to buccal/intranasal midazolam when no vascular access.",
          "maxObj": {
            "val": 20,
            "unit": "mg",
            "per": "dose",
            "text": "Max 20 mg rectal (APLS 7e)"
          },
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Early Status Epilepticus (<13 yrs, Rectal, no IV access): 0.5 mg/kg/dose PR (max 10 mg/dose) • IV/IO: 0.25 mg/kg/dose (max 10 mg)."
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "First-line uses IV Lorazepam (0.1 mg/kg) or Buccal Midazolam (0.5 mg/kg); when no vascular access is available, Rectal Diazepam 0.5 mg/kg (max 20 mg)."
            }
          ],
          "rationale": "APLS 7e uses IV Lorazepam or Buccal Midazolam first-line and allows up to 20 mg for Rectal Diazepam (0.5 mg/kg) when no vascular access is available, whereas SA STG caps rectal Diazepam at 10 mg/dose for children <13 years."
        }
      ],
      "verified": true
    },
    {
      "id": "f-diazoxide",
      "name": "Diazoxide",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Hypoglycaemia in children",
          "route": "oral",
          "doseText": "5 mg/kg/day",
          "frequency": "Q8H (3 divided doses)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.6, p. 7.31",
          "stgSection": "7.6",
          "notes": "Diazoxide, orally, 5 mg/kg/day in three divided doses; may increase to 15 mg/kg/day",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-diclofenac",
      "name": "Diclofenac",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Analgesia",
          "route": "PO / IV",
          "doseText": "1 mg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "1 mg/kg PO/IV Q8H (mix IV in D/W)",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-digoxin",
      "name": "Digoxin",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Digitalisation Loading",
          "route": "PO / IV",
          "doseText": "15 mcg/kg/dose",
          "frequency": "STAT, then 5 mcg/kg at 6h",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Target level 1.0–2.6 nmol/L (6 hrs post-dose)",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Maintenance",
          "route": "PO",
          "doseText": "3–5 mcg/kg/dose",
          "frequency": "Q12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 3,
          "doseMax": 5,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "3–5 mcg/kg Q12H PO",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-dobutamine",
      "name": "Dobutamine",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Heart failure, acute with pulmonary oedema",
          "route": "IV",
          "doseText": "2–15 mcg/kg/min",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 2,
          "doseMax": 15,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.9.1, p. 4.21",
          "stgSection": "4.9.1",
          "notes": "Dobutamine, IV infusion, 2–15 mcg/kg/minute",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Heart failure in neonates",
          "route": "IV",
          "doseText": "2.5–15 mcg/kg/min",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 2.5,
          "doseMax": 15,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.4.1, p. 19.28",
          "stgSection": "19.4.1",
          "notes": "Dobutamine, IV infusion, 2.5–15 mcg/kg/minute",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Inotropic Support",
          "route": "IV Infusion",
          "doseText": "5–30 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 5,
          "doseMax": 30,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": "dobut",
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Bara Dilution: 250 mg in 200 mL NS → mL/hr = (mcg/kg/min × wt × 60) ÷ 1250",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Heart failure, acute with pulmonary oedema: 2–15 mcg/kg/min (IV, See STG schedule) • Heart failure in neonates: 2.5–15 mcg/kg/min (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Inotropic Support: 5–30 mcg/kg/min (IV Infusion, Continuous IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-dopamine",
      "name": "Dopamine",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Enterocolitis, necrotizing (NEC)",
          "route": "IV",
          "doseText": "5–15 mcg/kg/min",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 5,
          "doseMax": 15,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.3.1, p. 19.20",
          "stgSection": "19.3.1",
          "notes": "Dopamine, IV, 5–15 mcg/kg/minute",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Inotropic / Vasopressor Support",
          "route": "IV Infusion",
          "doseText": "5–20 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 5,
          "doseMax": 20,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": "dopam",
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Bara Dilution: 200 mg in 200 mL NS → mL/hr = (mcg/kg/min × wt × 60) ÷ 1000",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Enterocolitis, necrotizing (NEC): 5–15 mcg/kg/min (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Inotropic / Vasopressor Support: 5–20 mcg/kg/min (IV Infusion, Continuous IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-doxazosin",
      "name": "Doxazosin",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Hypertension",
          "route": "PO",
          "doseText": "0.02–0.1 mg/kg/day",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.02,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.02–0.1 mg/kg daily PO",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-doxycycline",
      "name": "Doxycycline",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Rickettsia / Atypical (Bara PICU)",
          "route": "PO",
          "doseText": "2 mg/kg/dose",
          "frequency": "Q12–24H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 2,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 100 mg/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 100,
            "unit": "mg",
            "per": "dose",
            "text": "Max 100 mg/dose"
          },
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-tb-drtb-bedaquiline-delamanid",
      "name": "DR-TB All-Oral Paediatric Regimen (Bedaquiline / Delamanid / Linezolid / Levofloxacin)",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "brands": "BDQ 20 mg dispersible | DLM 25 mg dispersible | LZD | LFX | CFZ",
      "safetyWarning": "INJECTABLE-FREE ALL-ORAL STANDARD (2023 SA RR-TB Guide & SA STG Sec 10.7): Aminoglycosides (Kanamycin/Amikacin) are NO LONGER routine due to permanent ototoxicity. Monitor QTcF (ECG at baseline, wk 2, monthly) for Bedaquiline/Delamanid/Clofazimine and FBC/vision for Linezolid.",
      "indications": [
        {
          "source": "STG",
          "indication": "Paediatric RR/MDR-TB All-Oral Regimen (6–9 Months Non-Severe; 9–12m Severe)",
          "route": "PO",
          "doseText": "Levofloxacin 15–20 mg/kg OD + Linezolid 10–15 mg/kg OD + Clofazimine 2–5 mg/kg OD + Bedaquiline (all ages; 20 mg dispersible weight bands) OR Delamanid (all ages)",
          "frequency": "Per SA 2023 RR-TB Weight-Band Chart",
          "dosesPerDay": 1,
          "duration": "6–9 months (non-severe) / 9–12 months (severe)",
          "doseMin": null,
          "doseMax": null,
          "unit": "mg",
          "basis": "fixed",
          "maxSingle": "Consult DR-TB specialist / provincial clinical review committee",
          "maxDaily": "Per SA NDoH 2023 RR-TB Clinical Reference Guide",
          "maxObj": null,
          "ref": "SA NDoH RR-TB Clinical Reference Guide (2023) & SA STG Sec 10.7",
          "stgSection": "10.7",
          "notes": "BPaL-L (6-month Bedaquiline/Pretomanid/Linezolid/Levofloxacin) applies to adolescents ≥14 years. Younger children receive weight-banded BDQ/DLM + LFX + LZD + CFZ.",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-enalapril",
      "name": "Enalapril",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Heart failure, maintenance therapy",
          "route": "oral",
          "doseText": "0.2–1 mg/kg/day",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.2,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.9.2, p. 4.22",
          "stgSection": "4.9.2",
          "notes": "Enalapril, oral, 0.2–1 mg/kg/day once daily (or split Q12H).",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Hypertension, chronic",
          "route": "oral",
          "doseText": "0.04 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.04,
          "doseMax": 0.04,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.11.2, p. 4.36",
          "stgSection": "4.11.2",
          "notes": "Enalapril, oral, 0.04 mg/kg/dose 12 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Diabetic nephropathy",
          "route": "oral",
          "doseText": "0.1 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.5.2.4, p. 7.26",
          "stgSection": "7.5.2.4",
          "notes": "Enalapril, oral, 0.1 mg/kg/dose once daily (or split Q12H).",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Heart Failure / Hypertension",
          "route": "PO",
          "doseText": "0.1–0.5 mg/kg/day",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.1–0.5 mg/kg/day PO daily",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Heart failure, maintenance therapy: 0.2–1 mg/kg/day (oral, Once daily / Stat) • Hypertension, chronic: 0.04 mg/kg/dose (oral, Q12H (every 12 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Heart Failure / Hypertension: 0.1–0.5 mg/kg/day (PO, Once daily)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-enoxaparin-clexane",
      "name": "Enoxaparin Sodium (Clexane)",
      "category": "Haematology, Oncology & Immunology",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Venous thrombo-embolic disease",
          "route": "SC",
          "doseText": "1 mg/kg",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 3.12, p. 3.24",
          "stgSection": "3.12",
          "notes": "Enoxaparin sodium, SC, 1 mg/kg 12 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "DVT Treatment (Therapeutic)",
          "route": "SC",
          "doseText": "1 mg/kg/dose",
          "frequency": "Q12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Prophylaxis: 0.5 mg/kg/day SC. Check Anti-Xa 4–6 hrs post-dose",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Venous thrombo-embolic disease: 1 mg/kg (SC, Q12H (every 12 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "DVT Treatment (Therapeutic): 1 mg/kg/dose (SC, Q12H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-ertapenem",
      "name": "Ertapenem",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "ESBL Coverage (Bara PICU)",
          "route": "IV",
          "doseText": "15 mg/kg/dose",
          "frequency": "Q12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 1 g/day",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "day",
            "text": "Max 1 g/day"
          },
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-erythromycin",
      "name": "Erythromycin",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Pertussis / Atypical (Bara PICU)",
          "route": "IV",
          "doseText": "15–25 mg/kg/dose",
          "frequency": "Q6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 15,
          "doseMax": 25,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Prokinetic GI dose: 2 mg/kg IV Q8H",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-esmolol",
      "name": "Esmolol",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Tachyarrhythmia Loading",
          "route": "IV",
          "doseText": "500 mcg/kg/dose",
          "frequency": "Over 1 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 500,
          "doseMax": 500,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Follow with maintenance infusion 25–300 mcg/kg/min",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Maintenance Infusion",
          "route": "IV Infusion",
          "doseText": "25–300 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 25,
          "doseMax": 300,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Section 21; titrate to HR/BP",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-ethambutol",
      "name": "Ethambutol",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Mycobacterium avium complex (MAC) infection",
          "route": "oral",
          "doseText": "20–25 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 25,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.15, p. 8.28",
          "stgSection": "8.15",
          "notes": "Ethambutol, oral, 20–25 mg/kg once daily",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Tuberculosis (>8 yrs)",
          "route": "PO",
          "doseText": "15–25 mg/kg/day",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 15,
          "doseMax": 25,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Use in children >8 years",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Mycobacterium avium complex (MAC) infection: 20–25 mg/kg (oral, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Tuberculosis (>8 yrs): 15–25 mg/kg/day (PO, Once daily)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-ethionamide",
      "name": "Ethionamide",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Miliary tuberculosis in children",
          "route": "oral",
          "doseText": "20 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 10.3, p. 10.11",
          "stgSection": "10.3",
          "notes": "Ethionamide, oral, 20 mg/kg as a single daily dose",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "TB Meningitis / MDR-TB (<8 yrs)",
          "route": "PO",
          "doseText": "15–20 mg/kg/day",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 15,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "15–20 mg/kg PO daily",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Miliary tuberculosis in children: 20 mg/kg (oral, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "TB Meningitis / MDR-TB (<8 yrs): 15–20 mg/kg/day (PO, Once daily)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-etomidate",
      "name": "Etomidate",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Induction of anaesthesia",
          "route": "IV",
          "doseText": "0.3 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.3,
          "doseMax": 0.3,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.2.2, p. 22.6",
          "stgSection": "22.1.2.2",
          "notes": "Etomidate, IV 0.3 mg/kg",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Haemodynamically Stable Intubation",
          "route": "IV Slowly",
          "doseText": "0.3 mg/kg/dose",
          "frequency": "STAT IV slowly",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.3,
          "doseMax": 0.3,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.3 mg/kg IV slowly",
          "verified": true
        }
      ],
      "sourceVariances": [],
      "verified": false
    },
    {
      "id": "f-fentanyl",
      "name": "Fentanyl",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Maintenance of anaesthesia",
          "route": "IV",
          "doseText": "0.5–2 mcg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 2,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.2.3, p. 22.9",
          "stgSection": "22.1.2.3",
          "notes": "Fentanyl, IV, 0.5–2 mcg/kg boluses as required, titrated to indicators of pain – patient movement, heart rate, BP and respiratory rate (where patient is breathing spontaneously)",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Analgesia / Sedation Bolus",
          "route": "IV",
          "doseText": "1–2 mcg/kg/dose",
          "frequency": "PRN",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Give slowly to avoid chest wall rigidity",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Analgesia Maintenance Infusion",
          "route": "IV Infusion",
          "doseText": "0.5–2.0 mcg/kg/hr",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 2,
          "unit": "mcg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Titrate to pain/sedation score",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Maintenance of anaesthesia: 0.5–2 mcg/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Analgesia / Sedation Bolus: 1–2 mcg/kg/dose (IV, PRN) • Analgesia Maintenance Infusion: 0.5–2.0 mcg/kg/hr (IV Infusion, Continuous IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-flucloxacillin",
      "name": "Flucloxacillin",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Staphylococcal scalded skin syndrome / Erythema and desquamation, Erythema multiforme, Cellulitis and erysipelas (+1 STG indications)",
          "route": "oral",
          "doseText": "25 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 25,
          "doseMax": 25,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 5.1.2, 5.2, 5.2.1, 5.3.3, 8.31",
          "stgSection": "5.1.2",
          "notes": "Flucloxacillin, oral, 25 mg/kg/dose 6 hourly for 7 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Arthritis, septic (pyogenic)",
          "route": "oral",
          "doseText": "12.5–25 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 12.5,
          "doseMax": 25,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.29, p. 8.47",
          "stgSection": "8.29",
          "notes": "Flucloxacillin, oral, 12.5–25 mg/kg/dose, 6 hourly",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-fluconazole",
      "name": "Fluconazole",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "Candidiasis",
          "route": "oral",
          "doseText": "3–6 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 3,
          "doseMax": 6,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 5.3.5, p. 5.12",
          "stgSection": "5.3.5",
          "notes": "Fluconazole, oral, 3–6 mg/kg/day for 14 days",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Candidiasis, systemic and other",
          "route": "IV",
          "doseText": "6 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 6,
          "doseMax": 6,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.6, p. 8.5",
          "stgSection": "8.6",
          "notes": "Fluconazole, IV/oral, 6 mg/kg immediately as a single dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Candidiasis, systemic and other",
          "route": "oral",
          "doseText": "12 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 12,
          "doseMax": 12,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.6, p. 8.5",
          "stgSection": "8.6",
          "notes": "Fluconazole, oral, 12 mg/kg as a single dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Meningitis, cryptococcal",
          "route": "IV",
          "doseText": "12 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 12,
          "doseMax": 12,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.12, p. 8.23",
          "stgSection": "8.12",
          "notes": "Fluconazole, IV/oral, 12 mg/kg/day",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Meningitis, cryptococcal",
          "route": "oral",
          "doseText": "6 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 6,
          "doseMax": 6,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.12, p. 8.23",
          "stgSection": "8.12",
          "notes": "Fluconazole, oral, 6 mg/kg/day",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Invasive Candidiasis / Cryptococcus (Bara PICU)",
          "route": "IV",
          "doseText": "12 mg/kg/dose",
          "frequency": "Q12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 12,
          "doseMax": 12,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 400 mg/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 400,
            "unit": "mg",
            "per": "dose",
            "text": "Max 400 mg/dose"
          },
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Candidiasis: 3–6 mg/kg/day (oral, See STG schedule) • Candidiasis, systemic and other: 6 mg/kg (IV, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Invasive Candidiasis / Cryptococcus (Bara PICU): 12 mg/kg/dose (IV, Q12H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-fludrocortisone",
      "name": "Fludrocortisone Acetate",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Adrenal hyperplasia, congenital",
          "route": "oral",
          "doseText": "5 mcg/kg/day",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mcg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.2, p. 7.2",
          "stgSection": "7.2",
          "notes": "Fludrocortisone acetate, oral, 5 mcg/kg/day as a single daily dose",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Congenital Adrenal Hyperplasia (CAH)",
          "route": "PO",
          "doseText": "50–300 mcg",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 50,
          "doseMax": 300,
          "unit": "mcg",
          "basis": "fixed",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "50–300 mcg PO daily",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Adrenal hyperplasia, congenital: 5 mcg/kg/day (oral, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Congenital Adrenal Hyperplasia (CAH): 50–300 mcg (PO, Once daily)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-flumazenil",
      "name": "Flumazenil",
      "category": "Toxicology, Antidotes & Reversal Agents",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Benzodiazepine Reversal",
          "route": "IV",
          "doseText": "0.01 mg/kg/dose",
          "frequency": "STAT",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.01,
          "doseMax": 0.01,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 0.04 mg/kg or 1 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 0.04,
            "unit": "mg",
            "per": "kg_dose",
            "absMax": 1,
            "text": "Max 0.04 mg/kg cumulative (absolute max 1 mg)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.01 mg/kg IV (max 0.04 mg/kg or 1 mg)",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-fluoxetine",
      "name": "Fluoxetine",
      "category": "Child Psychiatry & Neurodevelopment",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Generalised anxiety disorder (GAD)",
          "route": "oral",
          "doseText": "0.5 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 14.5.1, p. 14.19",
          "stgSection": "14.5.1",
          "notes": "Fluoxetine, oral, 0.5 mg/kg/day",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Obsessive compulsive disorder (OCD)",
          "route": "oral",
          "doseText": "0.5 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 14.6, p. 14.20",
          "stgSection": "14.6",
          "notes": "Fluoxetine, oral, 0.5 mg/kg/day",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Post traumatic stress disorder (PTSD)",
          "route": "oral",
          "doseText": "0.5 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 14.7, p. 14.22",
          "stgSection": "14.7",
          "notes": "Fluoxetine, oral, 0.5 mg/kg/day",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Anxiety",
          "route": "oral",
          "doseText": "0.5 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 21.1.3.1, p. 21.11",
          "stgSection": "21.1.3.1",
          "notes": "Fluoxetine, oral, 0.5 mg/kg/day",
          "verified": false
        }
      ],
      "verified": false
    },
    {
      "id": "f-furosemide",
      "name": "Furosemide",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Ascites, due to portal hypertension",
          "route": "oral",
          "doseText": "1–3 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 3,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 2.3.3.2, p. 2.30",
          "stgSection": "2.3.3.2",
          "notes": "Furosemide, oral, 1–3 mg/kg as a single daily dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Congenital heart disease with left to right shunt / Nephrotic syndrome",
          "route": "oral",
          "doseText": "1 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.2.3, 6.3",
          "stgSection": "4.2.3",
          "notes": "Furosemide, oral, 1 mg/kg/dose 8–12 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Myocarditis / Heart failure, Heart failure, acute with pulmonary oedema",
          "route": "IV",
          "doseText": "1 mg/kg",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.5, 4.9, 4.9.1",
          "stgSection": "4.5",
          "notes": "Furosemide, IV, 1 mg/kg, 8 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Heart failure, maintenance therapy",
          "route": "oral",
          "doseText": "1–2 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.9.2, p. 4.22",
          "stgSection": "4.9.2",
          "notes": "Furosemide, oral, 1–2 mg/kg/dose 12 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Hypertension, acute severe / Post streptococcal glomerulonephritis",
          "route": "IV",
          "doseText": "1–2 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.11.1, 6.1",
          "stgSection": "4.11.1",
          "notes": "Furosemide, IV, 1–2 mg/kg as a bolus slowly over 5 minutes",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Hypertension, chronic",
          "route": "oral",
          "doseText": "0.5–1.5 mg/kg/dose",
          "frequency": "Q12–24H (12–24 hourly)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.11.2, p. 4.36",
          "stgSection": "4.11.2",
          "notes": "Furosemide, oral, 0.5–1.5 mg/kg/dose 12–24 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Post streptococcal glomerulonephritis",
          "route": "IV",
          "doseText": "5 mg/kg/dose",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 6.1, p. 6.1",
          "stgSection": "6.1",
          "notes": "Furosemide, IV, 5 mg/kg/dose",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Patent ductus arteriosus (PDA) in the newborn",
          "route": "IV",
          "doseText": "1 mg/kg",
          "frequency": "Once daily or divided Q12H (mg/kg/24h)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.3.2, p. 19.24",
          "stgSection": "19.3.2",
          "notes": "Furosemide, IV/oral, 1 mg/kg/24 hours",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Heart failure in neonates",
          "route": "IV",
          "doseText": "1–3 mg/kg",
          "frequency": "Once daily or divided Q12H (mg/kg/24h)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 3,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.4.1, p. 19.28",
          "stgSection": "19.4.1",
          "notes": "Furosemide, IV/oral, 1–3 mg/kg/24 hours as a single daily dose, or in 3 divided oral doses",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Diuresis Bolus",
          "route": "IV",
          "doseText": "0.5–1.0 mg/kg/dose",
          "frequency": "Q6–24H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 40 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 40,
            "unit": "mg",
            "per": "dose",
            "text": "Max 40 mg"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.5–1 mg/kg Q6–24H IV",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Continuous Diuretic Infusion",
          "route": "IV Infusion",
          "doseText": "0.1–0.4 mg/kg/hr",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.4,
          "unit": "mg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Monitor K+ and urine output",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Ascites, due to portal hypertension: 1–3 mg/kg (oral, Once daily / Stat) • Congenital heart disease with left to right shunt / Nephrotic syndrome: 1 mg/kg/dose (oral, Q12H (every 12 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Diuresis Bolus: 0.5–1.0 mg/kg/dose (IV, Q6–24H) • Continuous Diuretic Infusion: 0.1–0.4 mg/kg/hr (IV Infusion, Continuous IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-fusidic-acid-fucidin",
      "name": "Fusidic Acid (Fucidin)",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "MRSA / Staphylococcal (Bara PICU)",
          "route": "IV",
          "doseText": "15–20 mg/kg/dose",
          "frequency": "Q8H over 2–8 hrs",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 15,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "15–20 mg/kg IV Q8H over 2–8 hrs",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-ganciclovir",
      "name": "Ganciclovir",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Cytomegalovirus (CMV) infection",
          "route": "IV",
          "doseText": "5 mg/kg",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.7, p. 8.8",
          "stgSection": "8.7",
          "notes": "Ganciclovir, IV, 5 mg/kg administered over 1 hour, 12 hourly until able to tolerate oral medication",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "CMV Disease (Bara PICU)",
          "route": "IV",
          "doseText": "5 mg/kg/dose",
          "frequency": "Q12H over 1 hr",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "5 mg/kg IV Q12H over 1 hr",
          "verified": true
        }
      ],
      "sourceVariances": [],
      "verified": true
    },
    {
      "id": "f-gentamicin",
      "name": "Gentamicin (Paediatric & Neonatal)",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "Liver failure, acute",
          "route": "oral",
          "doseText": "12.5 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 12.5,
          "doseMax": 12.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 2.3.9, p. 2.34",
          "stgSection": "2.3.9",
          "notes": "Gentamicin, oral, 12.5 mg/kg/dose 6 hourly for 5 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Anaemia, aplastic / Osteitis/osteomyelitis, acute",
          "route": "IV",
          "doseText": "6 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 6,
          "doseMax": 6,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 3.1, 8.31",
          "stgSection": "3.1",
          "notes": "Gentamicin, IV, 6 mg/kg daily",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Enterocolitis, necrotizing (NEC)",
          "route": "IV",
          "doseText": "5 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.3.1, p. 19.20",
          "stgSection": "19.3.1",
          "notes": "Gentamicin, IV, 5 mg/kg once daily for 7 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Neonatal Sepsis / Bronchopneumonia (Combined with Ampicillin)",
          "route": "IV",
          "doseText": "<32 weeks in week 1: 5 mg/kg every 36 hours | ≥32 weeks (or after week 1): 5 mg/kg every 24 hours",
          "frequency": "Q24H (≥32w) / Q36H (<32w wk 1)",
          "dosesPerDay": 1,
          "duration": "5–7 days (review at 48h)",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "5 mg/kg/dose",
          "maxDaily": "5 mg/kg per 24h (or per 36h if <32w in week 1)",
          "maxObj": null,
          "ref": "SA STG Sec 19.2, p. 19.17–19.18",
          "stgSection": "19.2",
          "stgDrugId": "drug-gentamicin-neonatal",
          "stgIndId": "ind-gentamicin-neo",
          "notes": "Nephrotoxicity and ototoxicity risk; adjust using therapeutic drug monitoring.",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Gram-Negative Sepsis (Bara PICU)",
          "route": "IV",
          "doseText": "7.5 mg/kg/dose",
          "frequency": "Load 7.5 mg/kg, then 5 mg/kg daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 7.5,
          "doseMax": 7.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA. NHLS Levels: Trough 4.2–8.4 umol/L; Peak 16.7–20.9 umol/L",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Liver failure, acute: 12.5 mg/kg/dose (oral, Q6H (every 6 hours)) • Anaemia, aplastic / Osteitis/osteomyelitis, acute: 6 mg/kg (IV, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Gram-Negative Sepsis (Bara PICU): 7.5 mg/kg/dose (IV, Load 7.5 mg/kg, then 5 mg/kg daily)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-glucagon",
      "name": "Glucagon",
      "category": "Toxicology, Antidotes & Reversal Agents",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Hypoglycaemia, neonatal",
          "route": "IM",
          "doseText": "0.2 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.2,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.7.2, p. 19.53",
          "stgSection": "19.7.2",
          "notes": "Glucagon, IM/IV/SC, 0.2 mg/kg single dose",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Beta-Blocker / CCB Overdose Loading",
          "route": "IV",
          "doseText": "100 mcg/kg/dose",
          "frequency": "STAT IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 100,
          "doseMax": 100,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Maint: 0.3–2 mcg/kg/min IV. Hypoglycaemia: 0.5–1 mg IV/IM/SC",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Hypoglycaemia, neonatal: 0.2 mg/kg (IM, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Beta-Blocker / CCB Overdose Loading: 100 mcg/kg/dose (IV, STAT IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-glycopyrrolate",
      "name": "Glycopyrrolate",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Antisialogogue / Infusion",
          "route": "IV Infusion",
          "doseText": "0.01–0.08 mg/kg/hr",
          "frequency": "Continuous IV (titrate up)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.01,
          "doseMax": 0.08,
          "unit": "mg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "With Neostigmine reversal: 0.2 mg per 1 mg Neostigmine",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-haloperidol",
      "name": "Haloperidol",
      "category": "Child Psychiatry & Neurodevelopment",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Sydenham chorea",
          "route": "oral",
          "doseText": "0.025 mg/kg/day",
          "frequency": "Q8–12H (2–3 divided doses)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.025,
          "doseMax": 0.025,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 5,
            "unit": "mg",
            "per": "day",
            "text": "Max 5 mg/day"
          },
          "ref": "SA STG Sec 13.9, p. 13.44",
          "stgSection": "13.9",
          "notes": "Haloperidol, oral, 0.025 mg/kg/day in 2–3 divided doses",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Nausea and vomiting",
          "route": "oral",
          "doseText": "0.01–0.1 mg/kg",
          "frequency": "Q12–24H (12–24 hourly)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.01,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 21.1.1.2, p. 21.4",
          "stgSection": "21.1.1.2",
          "notes": "Haloperidol, oral: o 1 month to 11 years: 0.01–0.1 mg/kg 12–24 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "PICU Delirium / Agitation",
          "route": "IV / PO",
          "doseText": "0.01–0.1 mg/kg/day",
          "frequency": "Divided Q8–12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.01,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.01–0.1 mg/kg/day IV/PO Q8–12H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Sydenham chorea: 0.025 mg/kg/day (oral, See STG schedule) • Nausea and vomiting: 0.01–0.1 mg/kg (oral, Q12–24H (12–24 hourly))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "PICU Delirium / Agitation: 0.01–0.1 mg/kg/day (IV / PO, Divided Q8–12H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-heparin",
      "name": "Heparin",
      "category": "Haematology, Oncology & Immunology",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Anticoagulation Infusion",
          "route": "IV Infusion",
          "doseText": "10 IU/kg/hr",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "IU",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Monitor ACT / aPTT",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-immunoglobulin-ivig",
      "name": "Human Normal Immunoglobulin (IVIG / Polygam)",
      "category": "Haematology, Oncology & Immunology",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Measles Post-Exposure Prophylaxis — Immunocompetent (SA STG Sec 8.10)",
          "route": "IM",
          "doseText": "0.25 mL/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.25,
          "doseMax": 0.25,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 15,
            "unit": "mL",
            "per": "dose",
            "text": "Max 15 mL IM single dose"
          },
          "ref": "SA STG Sec 8.10, p. 8.17",
          "stgSection": "8.10",
          "notes": "Human normal immunoglobulin, IM, 0.25 mL/kg",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Measles Post-Exposure Prophylaxis — Immunocompromised (SA STG Sec 8.10)",
          "route": "IM",
          "doseText": "0.5 mL/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 15,
            "unit": "mL",
            "per": "dose",
            "text": "Max 15 mL IM single dose"
          },
          "ref": "SA STG Sec 8.10, p. 8.17",
          "stgSection": "8.10",
          "notes": "Human normal immunoglobulin, IM, 0.5 mL/kg",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Kawasaki disease/mucocutaneous lymph node syndrome",
          "route": "IV",
          "doseText": "2 g/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 2,
          "doseMax": 2,
          "unit": "g",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 12.3, p. 12.7",
          "stgSection": "12.3",
          "notes": "Immunoglobulin, IV, 2 g/kg as a single dose administered over 12 hours",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Myasthenia gravis / Myasthenic crisis (MC)",
          "route": "IV",
          "doseText": "1 g/kg/day",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "g",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 13.7.2, 13.7.2.1",
          "stgSection": "13.7.2",
          "notes": "Immunoglobulin, IV, 1 g/kg/day, slowly over 12–16 hours on two consecutive days or 0.4 g/kg as a single daily dose on 5 consecutive days early in the disease process",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Hyperbilirubinaemia, unconjugated",
          "route": "IV",
          "doseText": "500 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 500,
          "doseMax": 500,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.2.1.1, p. 19.6",
          "stgSection": "19.2.1.1",
          "notes": "Immunoglobulin, IV, 500 mg/kg over 1 hour",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Guillain-Barré Syndrome (GBS)",
          "route": "IV",
          "doseText": "1 g/kg/day",
          "frequency": "Once daily × 2 days",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "g",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "1 g/kg/day IV for 2 days",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Measles: 0.25 mL/kg (IM, See STG schedule) • Measles: 0.5 mL/kg (IM, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Guillain-Barré Syndrome (GBS): 1 g/kg/day (IV, Once daily × 2 days)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-hydralazine",
      "name": "Hydralazine",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Hypertension",
          "route": "PO / IV",
          "doseText": "0.4–1.5 mg/kg/dose",
          "frequency": "Q6–8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.4,
          "doseMax": 1.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.4–1.5 mg/kg Q6–8H",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-hydrochlorothiazide",
      "name": "Hydrochlorothiazide",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Ascites, due to portal hypertension",
          "route": "oral",
          "doseText": "1 mg/kg/dose",
          "frequency": "Q12–24H (12–24 hourly)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 2.3.3.2, p. 2.30",
          "stgSection": "2.3.3.2",
          "notes": "Hydrochlorothiazide, oral, 1 mg/kg/dose 12–24 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Heart failure, acute with pulmonary oedema",
          "route": "oral",
          "doseText": "1 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.9.1, p. 4.21",
          "stgSection": "4.9.1",
          "notes": "Hydrochlorothiazide, oral, 1 mg/kg/dose, 12 hourly in consultation with a paediatric cardiologist",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Hypertension, chronic",
          "route": "oral",
          "doseText": "0.5–1 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.11.2, p. 4.36",
          "stgSection": "4.11.2",
          "notes": "Hydrochlorothiazide, oral, 0.5–1 mg/kg/dose once daily",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Nephrotic syndrome",
          "route": "oral",
          "doseText": "1 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 6.3, p. 6.8",
          "stgSection": "6.3",
          "notes": "Hydrochlorothiazide, oral, 1 mg/kg, once daily",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Diabetes insipidus",
          "route": "oral",
          "doseText": "0.5–1 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.4, p. 7.4",
          "stgSection": "7.4",
          "notes": "Hydrochlorothiazide, oral, 0.5–1 mg/kg/dose 12 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Diuresis / Hypertension",
          "route": "PO",
          "doseText": "1–1.5 mg/kg/day",
          "frequency": "Q12–24H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1.5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "1–1.5 mg/kg Q12–24H PO",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Ascites, due to portal hypertension: 1 mg/kg/dose (oral, Q12–24H (12–24 hourly)) • Heart failure, acute with pulmonary oedema: 1 mg/kg/dose (oral, Q12H (every 12 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Diuresis / Hypertension: 1–1.5 mg/kg/day (PO, Q12–24H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-hydrocortisone",
      "name": "Hydrocortisone",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Anaphylaxis (Adjunctive Therapy)",
          "route": "IV",
          "doseText": "5 mg/kg/dose",
          "frequency": "4–6 hourly",
          "dosesPerDay": 4,
          "duration": "12–24 hours",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Not explicitly stated in STG section 1.1.3",
          "maxDaily": "Not explicitly stated in STG section 1.1.3",
          "maxObj": {
            "val": 200,
            "unit": "mg",
            "per": "dose",
            "text": "Max 200 mg IV/dose (adult anaphylaxis)"
          },
          "ref": "SA STG Sec 1.1.3, p. 1.6",
          "stgSection": "1.1.3",
          "stgDrugId": "drug-hydrocortisone",
          "stgIndId": "ind-hydrocortisone-anaphylaxis",
          "notes": "Adjunctive therapy only; NOT first-line and must NEVER be the sole treatment of anaphylaxis.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Severe / Non-Responding Acute Asthma (Step 3)",
          "route": "IV",
          "doseText": "2 mg/kg/dose",
          "frequency": "6 hourly",
          "dosesPerDay": 4,
          "duration": "Until able to switch to oral prednisone",
          "doseMin": 2,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Not explicitly stated in STG section 15.4.1",
          "maxDaily": "Not explicitly stated in STG section 15.4.1",
          "maxObj": {
            "val": 100,
            "unit": "mg",
            "per": "dose",
            "text": "Max 100 mg IV/dose (acute asthma)"
          },
          "ref": "SA STG Sec 15.4.1, p. 15.22",
          "stgSection": "15.4.1",
          "stgDrugId": "drug-hydrocortisone",
          "stgIndId": "ind-hydrocortisone-asthma",
          "notes": "Use when oral prednisone cannot be tolerated or in severe/life-threatening asthma.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Adrenal hyperplasia, congenital",
          "route": "oral",
          "doseText": "0.5 mg/kg/day",
          "frequency": "Q8H (3 divided doses)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.2, p. 7.2",
          "stgSection": "7.2",
          "notes": "Hydrocortisone, oral, 0.5 mg/kg/day in three divided doses",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Adrenal insufficiency, acute",
          "route": "IV",
          "doseText": "2 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 2,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.3, p. 7.3",
          "stgSection": "7.3",
          "notes": "Hydrocortisone, IV, 2 mg/kg immediately as a single dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Hypopituitarism",
          "route": "IV",
          "doseText": "2–3 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 2,
          "doseMax": 3,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.11, p. 7.36",
          "stgSection": "7.11",
          "notes": "Hydrocortisone, IV, 2–3 mg/kg",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "PICU Stress / Shock / Status Asthmaticus",
          "route": "IV",
          "doseText": "1–2 mg/kg/dose",
          "frequency": "Q6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Status Asthmaticus: 2–4 mg/kg IV Q6H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Anaphylaxis (Adjunctive Therapy): 5 mg/kg/dose (IV, 4–6 hourly) • Severe / Non-Responding Acute Asthma (Step 3): 2 mg/kg/dose (IV, 6 hourly)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "PICU Stress / Shock / Status Asthmaticus: 1–2 mg/kg/dose (IV, Q6H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-hydroxyurea",
      "name": "Hydroxyurea",
      "category": "Haematology, Oncology & Immunology",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Anaemia, sickle cell",
          "route": "oral",
          "doseText": "15 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 3.2.2, p. 3.6",
          "stgSection": "3.2.2",
          "notes": "Hydroxyurea, oral, 15 mg/kg",
          "verified": false
        }
      ],
      "verified": false
    },
    {
      "id": "f-hyoscine-butylbromide",
      "name": "Hyoscine Butylbromide (Buscopan)",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Nausea and vomiting",
          "route": "oral",
          "doseText": "300–500 mcg/kg",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 300,
          "doseMax": 500,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 21.1.1.2, p. 21.4",
          "stgSection": "21.1.1.2",
          "notes": "Hyoscine butylbromide, oral, IM or IV: o 1 month to 4 years: 300–500 mcg/kg 6–8 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Intractable diarrhoea",
          "route": "oral",
          "doseText": "300–500 mcg/kg",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 300,
          "doseMax": 500,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 21.1.1.3, p. 21.6",
          "stgSection": "21.1.1.3",
          "notes": "Hyoscine butylbromide, oral, IM or IV: o 1 month to 4 years: 300–500 mcg/kg 6–8 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Dyspnoea",
          "route": "SC",
          "doseText": "300–500 mcg/kg",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 300,
          "doseMax": 500,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "Max 5 mg/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 5000,
            "unit": "mcg",
            "per": "dose",
            "text": "Max 5 mg/dose"
          },
          "ref": "SA STG Sec 21.1.2.1, p. 21.8",
          "stgSection": "21.1.2.1",
          "notes": "Hyoscine butylbromide, SC/IV: o 1 month to 4 years: 300–500 mcg/kg (maximum: 5 mg/dose) 6– 8 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Antispasmodic",
          "route": "PO / IM / IV",
          "doseText": "0.3–0.6 mg/kg/dose",
          "frequency": "Q8–12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.3,
          "doseMax": 0.6,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 1.2 mg/kg/day",
          "maxDaily": "",
          "maxObj": {
            "val": 1.2,
            "unit": "mg",
            "per": "kg_day",
            "absMax": 60,
            "text": "Max 1.2 mg/kg/day (max 60 mg/day)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.3–0.6 mg/kg Q8–12H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Nausea and vomiting: 300–500 mcg/kg (oral, Q8H (every 8 hours)) • Intractable diarrhoea: 300–500 mcg/kg (oral, Q8H (every 8 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Antispasmodic: 0.3–0.6 mg/kg/dose (PO / IM / IV, Q8–12H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-hypertonic-saline-2-7-3-nacl",
      "name": "Hypertonic Saline (2.7–3% NaCl)",
      "category": "Resuscitation & APLS Emergencies",
      "sources": [
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "APLS_7E",
          "indication": "Raised ICP / Major Trauma OR Hyponatraemic Seizures <125 mmol/L (APLS 7e)",
          "route": "IV / IO over 10–20 minutes",
          "doseText": "3 mL/kg (3–5 mL/kg for Na+ <125 mmol/L seizures) of 2.7–3% NaCl over 10–20 min",
          "frequency": "STAT over 10–20 min",
          "dosesPerDay": 1,
          "duration": "Acute neuroprotection / hyponatraemia",
          "doseMin": 3,
          "doseMax": 5,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "175 mL",
          "maxDaily": "",
          "ref": "APLS 7th Edition (2023/Oct 2024) — Seizure Red Flags & Major Trauma Chart",
          "notes": "Monitor serum sodium closely.",
          "maxObj": {
            "val": 175,
            "unit": "mL",
            "per": "dose",
            "text": "Max 175 mL single bolus (APLS 7e)"
          },
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-ibuprofen",
      "name": "Ibuprofen",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Acute Pain (Multimodal Analgesia)",
          "route": "Oral with meals",
          "doseText": "5–10 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "Short-term as required",
          "doseMin": 5,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "400 mg adult ceiling",
          "maxDaily": "40 mg/kg/day",
          "maxObj": {
            "val": 400,
            "unit": "mg",
            "per": "dose",
            "text": "Max 400 mg/dose (40 mg/kg/day)"
          },
          "ref": "SA STG Sec 20.1.1.1, p. 20.9",
          "stgSection": "20.1.1.1",
          "stgDrugId": "drug-ibuprofen",
          "stgIndId": "ind-ibuprofen-pain",
          "notes": "CONTRAINDICATIONS: Age ≤ 3 months, dehydration/renal impairment, active GI bleeding, thrombocytopaenia. Avoid aspirin in children (Reye syndrome).",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Herpes gingivostomatitis / Post operative care",
          "route": "oral",
          "doseText": "5–10 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 5,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 2.1.6, 22.1.3",
          "stgSection": "2.1.6",
          "notes": "Ibuprofen, oral, 5–10 mg/kg/dose 6 hourly after meals",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Anaemia, sickle cell / Rheumatic fever, acute",
          "route": "oral",
          "doseText": "10 mg/kg",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 3.2.2, 4.4",
          "stgSection": "3.2.2",
          "notes": "Ibuprofen, oral, 10 mg/kg 8 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Pericarditis",
          "route": "oral",
          "doseText": "5 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.8, p. 4.19",
          "stgSection": "4.8",
          "notes": "Ibuprofen, oral, 5 mg/kg/dose 6 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Cellulitis and erysipelas / Acute pain, Dystonia/muscle spasm/spasticity",
          "route": "oral",
          "doseText": "5–10 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 5,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 5.3.3, 20.1.1.1, 21.1.3.3",
          "stgSection": "5.3.3",
          "notes": "Ibuprofen, oral, 5–10 mg/kg/dose, 6–8 hourly for 72 hours",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Diabetes insipidus",
          "route": "oral",
          "doseText": "5 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.4, p. 7.4",
          "stgSection": "7.4",
          "notes": "Ibuprofen, oral, 5 mg/kg/dose 12 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Juvenile idiopathic arthritis (JIA) / Headaches",
          "route": "oral",
          "doseText": "10 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 12.2, 13.5",
          "stgSection": "12.2",
          "notes": "Ibuprofen, oral, 10 mg/kg/dose 6 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Anti-inflammatory / Analgesia",
          "route": "PO",
          "doseText": "5–10 mg/kg/dose",
          "frequency": "Q6–8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 5,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 400 mg/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 400,
            "unit": "mg",
            "per": "dose",
            "text": "Max 400 mg/dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "5–10 mg/kg/dose PO Q6–8H with meals",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Neonatal Haemodynamically Significant PDA Closure (Preterm — 3-Day Course)",
          "route": "PO / IV",
          "doseText": "Day 1: 10 mg/kg STAT; Days 2 & 3: 5 mg/kg/dose Q24H (total 3 doses)",
          "frequency": "Once daily × 3 days (10 → 5 → 5 mg/kg)",
          "dosesPerDay": 1,
          "duration": "3 days",
          "doseMin": 5,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "10 mg/kg Day 1; 5 mg/kg Days 2–3",
          "maxDaily": "10 mg/kg Day 1",
          "maxObj": {
            "val": 10,
            "unit": "mg",
            "per": "kg_dose",
            "text": "10 mg/kg Day 1, 5 mg/kg Days 2–3"
          },
          "ref": "SA STG Sec 19.3.2 & CHBAH Neonatal Protocols",
          "stgSection": "19.3.2",
          "notes": "CONTRAINDICATIONS: Contraindicated in oliguria/renal failure, platelets <50×10⁹/L, active IVH/bleeding, suspected NEC, or duct-dependent CHD.",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Acute Pain (Multimodal Analgesia): 5–10 mg/kg/dose (Oral with meals, Q8H (every 8 hours)) • Herpes gingivostomatitis / Post operative care: 5–10 mg/kg/dose (oral, Q6H (every 6 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Anti-inflammatory / Analgesia: 5–10 mg/kg/dose (PO, Q6–8H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-imipenem",
      "name": "Imipenem",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Carbapenem Coverage (Bara PICU)",
          "route": "IV",
          "doseText": "15–25 mg/kg/dose",
          "frequency": "Q6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 15,
          "doseMax": 25,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 1 g/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1 g/dose"
          },
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-indometacin",
      "name": "Indometacin",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Anti-inflammatory / Analgesia",
          "route": "PO / PR",
          "doseText": "0.5–1.0 mg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 50,
            "unit": "mg",
            "per": "dose",
            "text": "Max 50 mg/dose (150 mg/day)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.5–1 mg/kg PO/PR Q8H",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-insulin-short-acting",
      "name": "Insulin, Short-Acting (Actrapid / Regular)",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Diabetic Ketoacidosis (Continuous IV Infusion)",
          "route": "Continuous IV infusion (after initial fluid resuscitation)",
          "doseText": "0.05–0.1 units/kg/hour as a continuous IV infusion",
          "frequency": "Continuous IV infusion",
          "dosesPerDay": 1,
          "duration": "Until DKA resolves (pH > 7.3, bicarbonate > 15 mmol/L) and subcutaneous transition",
          "doseMin": 0.05,
          "doseMax": 0.1,
          "unit": "IU",
          "basis": "per_kg_hr",
          "maxSingle": "0.1 IU/kg/hr",
          "maxDaily": "Titrate via two-bag dextrose system (never stop insulin prematurely for falling glucose)",
          "maxObj": {
            "val": 0.1,
            "unit": "IU",
            "per": "kg_hr",
            "text": "Max 0.1 IU/kg/hr"
          },
          "ref": "SA STG Sec 7.5.2.2, p. 7.22",
          "stgSection": "7.5.2.2",
          "stgDrugId": "drug-insulin-dka",
          "stgIndId": "ind-insulin-dka",
          "notes": "Do NOT give IV insulin bolus; confirm potassium replacement plan before/with insulin (unless anuric/hyperkalaemic).",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "PICU / DKA / Hyperkalaemia Infusion",
          "route": "IV Infusion",
          "doseText": "0.1 IU/kg/hr",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "IU",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Monitor HGT hourly. For Hyperkalaemia STAT: 0.1 IU/kg IV + 2 mL/kg 25% dextrose",
          "verified": true
        }
      ],
      "safetyWarning": "DKA HIGH-ALERT: NEVER give an IV insulin bolus in paediatric DKA (cerebral oedema risk). Start 0.05–0.1 IU/kg/hr ONLY 1 hour after initial fluid resuscitation; ensure K+ replacement is in place (SA STG Sec 7.5.2.2).",
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Diabetic Ketoacidosis (Continuous IV Infusion): 0.05–0.1 units/kg/hour as a continuous IV infusion (Continuous IV infusion (after initial fluid resuscitation), Continuous IV infusion)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "PICU / DKA / Hyperkalaemia Infusion: 0.1 IU/kg/hr (IV Infusion, Continuous IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-ipratropium-bromide",
      "name": "Ipratropium bromide",
      "category": "Respiratory & Asthma",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Moderate or Severe Acute Asthma (Nebulised)",
          "route": "Nebulised (may be mixed with SABA)",
          "doseText": "0.25 mg (2 mL) nebulised in 2 mL sodium chloride 0.9%",
          "frequency": "Q6H maintenance (or q20–30min × 4 in severe)",
          "dosesPerDay": 4,
          "duration": "Acute phase",
          "doseMin": 0.25,
          "doseMax": 0.25,
          "unit": "mg",
          "basis": "fixed",
          "maxSingle": "0.25 mg (fixed non-weight-based dose)",
          "maxDaily": "4 doses over 2 hours in severe phase, then 6 hourly",
          "maxObj": {
            "val": 0.25,
            "unit": "mg",
            "per": "dose",
            "text": "0.25 mg fixed dose (SA STG)"
          },
          "ref": "SA STG Sec 15.4.1, p. 15.20–15.22",
          "stgSection": "15.4.1",
          "stgDrugId": "drug-ipratropium",
          "stgIndId": "ind-ipratropium-asthma",
          "notes": "Avoid direct eye contact (use well-fitting mask).",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-isoniazid",
      "name": "Isoniazid",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Tuberculosis and HIV / Tuberculosis. perinatal, TB Preventive therapy (TPT) for TB exposure/infection",
          "route": "oral",
          "doseText": "10 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 9.2, 10.1, 10.5",
          "stgSection": "9.2",
          "notes": "Isoniazid, oral, 10 mg/kg/dose once daily for 6 months",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Miliary tuberculosis in children",
          "route": "oral",
          "doseText": "20 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 10.3, p. 10.11",
          "stgSection": "10.3",
          "notes": "Isoniazid, oral, 20 mg/kg as a single daily dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "TB Preventive therapy (TPT) for TB exposure/infection",
          "route": "oral",
          "doseText": "15–20 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 15,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 600 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 600,
            "unit": "mg",
            "per": "dose",
            "text": "Max 600 mg"
          },
          "ref": "SA STG Sec 10.5, p. 10.18",
          "stgSection": "10.5",
          "notes": "Isoniazid, oral, 15–20 mg/kg daily for 6 months (maximum dose: 600mg) Refer case or discuss with specialist if simplification of prophylaxis regimen is required",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Tuberculosis (Bara PICU)",
          "route": "PO",
          "doseText": "10–20 mg/kg/day",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 10,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "Max 300 mg/day",
          "maxDaily": "",
          "maxObj": {
            "val": 300,
            "unit": "mg",
            "per": "day",
            "text": "Max 300 mg/day"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Add Pyridoxine 2–8 mg/kg/day PO",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Tuberculosis and HIV / Tuberculosis. perinatal, TB Preventive therapy (TPT) for TB exposure/infection: 10 mg/kg/dose (oral, Once daily / Stat) • Miliary tuberculosis in children: 20 mg/kg (oral, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Tuberculosis (Bara PICU): 10–20 mg/kg/day (PO, Once daily)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-kayexalate",
      "name": "Kayexalate",
      "category": "Toxicology, Antidotes & Reversal Agents",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Chronic Hyperkalaemia",
          "route": "PR",
          "doseText": "1–2 g/kg/dose",
          "frequency": "Q6H PR",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "g",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "1–2 g/kg PR Q6H",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-ketamine",
      "name": "Ketamine",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "STG",
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Congenital heart disease (CHD)",
          "route": "IV",
          "doseText": "0.5–1 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.2, p. 4.5",
          "stgSection": "4.2",
          "notes": "Ketamine, IV, 0.5–1 mg/kg",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Induction of anaesthesia",
          "route": "IV",
          "doseText": "1–2 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.2.2, p. 22.6",
          "stgSection": "22.1.2.2",
          "notes": "Ketamine, IV, 1–2 mg/kg",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Maintenance of anaesthesia",
          "route": "IV",
          "doseText": "10–40 mcg/kg/min",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 10,
          "doseMax": 40,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.2.3, p. 22.9",
          "stgSection": "22.1.2.3",
          "notes": "Ketamine, IVI, 10–40 mcg/kg/min",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Post operative care",
          "route": "IV",
          "doseText": "0.2–0.5 mg/kg",
          "frequency": "Continuous IV infusion (0.2–0.5 mg/kg/hr)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.2,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.3, p. 22.12",
          "stgSection": "22.1.3",
          "notes": "Ketamine, IV, 0.2–0.5 mg/kg/hour",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Procedural Sedation / Status Asthmaticus Bolus",
          "route": "IV",
          "doseText": "0.5–2.0 mg/kg/dose",
          "frequency": "IV Slowly",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "IM dose: 2–10 mg/kg IM; Status Epilepticus load: 2 mg/kg IV slowly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "PICU / Status Asthmaticus / Seizure Infusion",
          "route": "IV Infusion",
          "doseText": "5–40 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 5,
          "doseMax": 40,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Status Epilepticus infusion: 10–50 mcg/kg/min IV",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Refractory Status Epilepticus — Rapid Sequence Induction (APLS 7e)",
          "route": "IV / IO",
          "doseText": "1–2 mg/kg IV/IO",
          "frequency": "STAT for RSI",
          "dosesPerDay": 1,
          "duration": "RSI induction",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "ref": "APLS 7th Edition (2023) — Status Epilepticus (RSI)",
          "notes": "First-listed RSI induction agent in APLS 7e Status Epilepticus (alternatives: Thiopental 3–5 mg/kg IV/IO or Propofol).",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Congenital heart disease (CHD): 0.5–1 mg/kg (IV, See STG schedule) • Induction of anaesthesia: 1–2 mg/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Procedural Sedation / Status Asthmaticus Bolus: 0.5–2.0 mg/kg/dose (IV, IV Slowly) • PICU / Status Asthmaticus / Seizure Infusion: 5–40 mcg/kg/min (IV Infusion, Continuous IV)"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "Refractory Status Epilepticus — Rapid Sequence Induction (APLS 7e): 1–2 mg/kg IV/IO (IV / IO, STAT for RSI)"
            }
          ],
          "rationale": "APLS 7e RSI uses 1–2 mg/kg IV; SA STG Sec 20.1.2/22.1.3 covers procedural sedation (1–2 mg/kg IV or 4–5 mg/kg IM) and post-op infusion (0.2–0.5 mg/kg/hr); Bara PICU covers ICU induction/analgosedation infusions."
        }
      ],
      "verified": false
    },
    {
      "id": "f-labetalol",
      "name": "Labetalol",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Hypertension, acute severe",
          "route": "IV",
          "doseText": "0.5–3 mg/kg",
          "frequency": "Continuous IV infusion (0.5–3 mg/kg/hr)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 3,
          "unit": "mg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 3,
            "unit": "mg",
            "per": "kg_hr",
            "text": "Max 3 mg/kg/hr"
          },
          "ref": "SA STG Sec 4.11.1, p. 4.35",
          "stgSection": "4.11.1",
          "notes": "Labetalol, IV, 0.5–3 mg/kg/hour",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Post streptococcal glomerulonephritis",
          "route": "IV",
          "doseText": "0.2–1.0 mg/kg/dose",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.2,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 6.1, p. 6.1",
          "stgSection": "6.1",
          "notes": "Labetalol, IV, 0.2–1.0 mg/kg/dose as a bolus",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Hypertensive Emergency Bolus",
          "route": "IV",
          "doseText": "0.25–0.5 mg/kg/dose",
          "frequency": "IV Bolus",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.25,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Follow with infusion 0.25–3 mg/kg/hr IV",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Hypertensive Emergency Infusion",
          "route": "IV Infusion",
          "doseText": "0.25–3.0 mg/kg/hr",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.25,
          "doseMax": 3,
          "unit": "mg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Titrate to target BP",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Hypertension, acute severe: 0.5–3 mg/kg (IV, Continuous IV infusion (0.5–3 mg/kg/hr)) • Post streptococcal glomerulonephritis: 0.2–1.0 mg/kg/dose (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Hypertensive Emergency Bolus: 0.25–0.5 mg/kg/dose (IV, IV Bolus) • Hypertensive Emergency Infusion: 0.25–3.0 mg/kg/hr (IV Infusion, Continuous IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-lactulose",
      "name": "Lactulose",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Liver failure, acute",
          "route": "oral",
          "doseText": "1 g/kg",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "g",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 2.3.9, p. 2.34",
          "stgSection": "2.3.9",
          "notes": "Lactulose, oral, 1 g/kg/dose (1.5 mL/kg/dose) 4–8 hourly via nasogastric tube, then adjust dose to produce 2–3 soft stools daily",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Hepatic Encephalopathy",
          "route": "PO",
          "doseText": "0.5–1.0 mL/kg/dose",
          "frequency": "Q6–8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.5–1 mL/kg Q6–8H PO (titrate to 2–3 soft stools/day)",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Liver failure, acute: 1 g/kg (oral, Q8H (every 8 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Hepatic Encephalopathy: 0.5–1.0 mL/kg/dose (PO, Q6–8H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-lamotrigine",
      "name": "Lamotrigine",
      "category": "Neurology & Epilepsy",
      "sources": [
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "NEURO_CLINIC",
          "indication": "Broad-Spectrum 2nd-Line / Lennox-Gastaut / Typical Absence — Monotherapy or with Enzyme Inducer",
          "route": "PO",
          "doseText": "Start 0.5 mg/kg/day BD → +0.5 mg/kg/day q2wk → Maint 5–8 mg/kg/day in 2 divided doses",
          "frequency": "Q12H (2 divided doses)",
          "dosesPerDay": 2,
          "duration": "Long-term (build slowly to prevent rash/SJS)",
          "doseMin": 5,
          "doseMax": 8,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "100 mg BD",
          "maxDaily": "200 mg/day",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 3)",
          "notes": "With enzyme inducers (phenytoin, carbamazepine, phenobarbitone, rifampicin, lopinavir/ritonavir). Once ~25 mg BD, titration can proceed slightly faster. May worsen myoclonic seizures & drop attacks. Rash risk — build slowly!",
          "maxObj": {
            "val": 200,
            "unit": "mg",
            "per": "day",
            "text": "Max 200 mg/day (100 mg BD)"
          },
          "verified": true
        },
        {
          "source": "NEURO_CLINIC",
          "indication": "Concomitant Valproate Regimen (Regardless of Other Drugs)",
          "route": "PO",
          "doseText": "Start 0.2 mg/kg/day BD → +0.2 mg/kg/day q2wk → Maint 1–5 mg/kg/day in 2 divided doses (aim close to 5 mg/kg/day)",
          "frequency": "Q12H (2 divided doses)",
          "dosesPerDay": 2,
          "duration": "Long-term",
          "doseMin": 1,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "5 mg/kg/day (with valproate)",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 3)",
          "notes": "Valproate inhibits lamotrigine glucuronidation → MUCH lower starting (0.2 mg/kg/day) & maintenance (1–5 mg/kg/day) doses to prevent severe rash/SJS.",
          "verified": true
        }
      ],
      "brands": "Lamictin, Epitec, Lamorola (Tabs 25/50/100 mg)",
      "verified": true
    },
    {
      "id": "f-levetiracetam",
      "name": "Levetiracetam",
      "category": "Neurology & Epilepsy",
      "sources": [
        "STG",
        "BARA_PICU",
        "NEURO_CLINIC",
        "APLS_7E"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "Established Status Epilepticus (< 13 Years — NGT, No IV/IM Access)",
          "route": "Oral crushed via nasogastric tube (NGT)",
          "doseText": "60 mg/kg as a single dose via NGT",
          "frequency": "Single loading dose",
          "dosesPerDay": 1,
          "duration": "Single dose",
          "doseMin": 60,
          "doseMax": 60,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "4500 mg",
          "maxDaily": "4500 mg",
          "maxObj": {
            "val": 4500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 4500 mg (SA STG)"
          },
          "ref": "SA STG Sec 13.2.1, p. 13.9",
          "stgSection": "13.2.1",
          "stgDrugId": "drug-levetiracetam",
          "stgIndId": "ind-levetiracetam-se-ngt",
          "notes": "Confirm NGT placement before administration.",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Status Epilepticus Loading",
          "route": "IV",
          "doseText": "50 mg/kg/dose",
          "frequency": "Over 10 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Maintenance: 15–60 mg/kg/day IV/PO divided Q8–12H",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Seizure Maintenance",
          "route": "IV / PO",
          "doseText": "15–60 mg/kg/day",
          "frequency": "Divided Q8–12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 15,
          "doseMax": 60,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 3000,
            "unit": "mg",
            "per": "day",
            "text": "Max 3000 mg/day (1500 mg BD)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "15–60 mg/kg/day divided Q8–12H",
          "verified": true
        },
        {
          "source": "NEURO_CLINIC",
          "indication": "Broad-Spectrum Epilepsy — 1 Month to 12 Years Maintenance (Epilepsy Clinic Table)",
          "route": "PO / IV",
          "doseText": "Load 40 mg/kg → Start 20–40 mg/kg/day BD → Maint 40–60 mg/kg/day (build 20→40→60 q5d outpt / q3d inpt)",
          "frequency": "Q12H (2 divided doses)",
          "dosesPerDay": 2,
          "duration": "Long-term",
          "doseMin": 40,
          "doseMax": 60,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "1500 mg BD",
          "maxDaily": "100 mg/kg/day or 3000 mg/day (whichever lower)",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 2)",
          "notes": "NEEDS RENAL DOSING! Acute/chronic renal failure & preteens/teens get severe drowsiness, confusion, delirium, psychosis (slow recovery). Younger kids tolerate better than older kids (moody, anxiety, fatigue, hypertension).",
          "maxObj": {
            "val": 3000,
            "unit": "mg",
            "per": "day",
            "text": "Max 3000 mg/day (1500 mg BD)"
          },
          "verified": true
        },
        {
          "source": "NEURO_CLINIC",
          "indication": "Neonatal Seizures — Loading & Maintenance (Epilepsy Clinic Table)",
          "route": "IV / PO",
          "doseText": "Load 60 mg/kg → Start 40 mg/kg/day BD (+20 mg/kg/day q1–3d) → Maint 40–60 mg/kg/day (Max 80 mg/kg/day)",
          "frequency": "Q12H (smaller kids may divide Q8H)",
          "dosesPerDay": 2,
          "duration": "Neonatal protocol",
          "doseMin": 40,
          "doseMax": 60,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "80 mg/kg/day",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 2)",
          "notes": "Load 60 mg/kg in neonates (vs 40 mg/kg in 1 mo–12 yr).",
          "maxObj": {
            "val": 3000,
            "unit": "mg",
            "per": "day",
            "text": "Max 3000 mg/day (1500 mg BD)"
          },
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Status Epilepticus — Step 3 First-Line Second-Stage Agent (APLS 7e)",
          "route": "IV / IO over 5 minutes",
          "doseText": "40 mg/kg IV/IO (max 3 g) over 5 minutes",
          "frequency": "STAT at 5 min after 2nd benzodiazepine",
          "dosesPerDay": 1,
          "duration": "Single loading infusion (over 5 min)",
          "doseMin": 40,
          "doseMax": 40,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "3000 mg (3 g)",
          "maxDaily": "3000 mg",
          "ref": "APLS 7th Edition (2023) — Status Epilepticus (Step 3)",
          "notes": "APLS 7e places Levetiracetam 40 mg/kg over 5 min as Step 3 BEFORE Phenytoin/Phenobarbitone (Step 4). Anticipate Step 4 & RSI.",
          "maxObj": {
            "val": 3000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 3000 mg (3 g, APLS 7e)"
          },
          "verified": true
        }
      ],
      "brands": "Redilev (Tabs 250/500 mg, Syrup 100 mg/mL)",
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Established Status Epilepticus (< 13 Years — NGT, No IV/IM Access): 60 mg/kg as a single dose via NGT (Oral crushed via nasogastric tube (NGT), Single loading dose)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Status Epilepticus Loading: 50 mg/kg/dose (IV, Over 10 min) • Seizure Maintenance: 15–60 mg/kg/day (IV / PO, Divided Q8–12H)"
            },
            {
              "source": "NEURO_CLINIC",
              "sourceLabel": "Epilepsy & Neurodev Clinic (KPC)",
              "summary": "Broad-Spectrum Epilepsy — 1 Month to 12 Years Maintenance (Epilepsy Clinic Table): Load 40 mg/kg → Start 20–40 mg/kg/day BD → Maint 40–60 mg/kg/day (build 20→40→60 q5d outpt / q3d inpt) (PO / IV, Q12H (2 divided doses)) • Neonatal Seizures — Loading & Maintenance (Epilepsy Clinic Table): Load 60 mg/kg → Start 40 mg/kg/day BD (+20 mg/kg/day q1–3d) → Maint 40–60 mg/kg/day (Max 80 mg/kg/day) (IV / PO, Q12H (smaller kids may divide Q8H))"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "Status Epilepticus — Step 3 First-Line Second-Stage Agent (APLS 7e): 40 mg/kg IV/IO (max 3 g) over 5 minutes (IV / IO over 5 minutes, STAT at 5 min after 2nd benzodiazepine)"
            }
          ],
          "rationale": "APLS 7e uses 40 mg/kg IV (max 3 g) over 5 min for convulsive status epilepticus; CHBAH Bara PICU uses 50 mg/kg IV load; SA STG Sec 13.2.1 permits 60 mg/kg via NGT/IV when IV access or phenytoin is unavailable. Differences reflect international trial thresholds (EcLiPSE/ConSEPT 40 mg/kg vs ESETT 60 mg/kg)."
        }
      ],
      "verified": true
    },
    {
      "id": "f-levofloxacin",
      "name": "Levofloxacin",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "MDR-TB / Severe Sepsis (Bara PICU)",
          "route": "IV",
          "doseText": "5–10 mg/kg/dose",
          "frequency": "Q12–24H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 5,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-levothyroxine",
      "name": "Levothyroxine",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Hypothyroidism, congenital",
          "route": "oral",
          "doseText": "10–15 mcg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 10,
          "doseMax": 15,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.12, p. 7.37",
          "stgSection": "7.12",
          "notes": "Levothyroxine, oral, 10–15 mcg/kg as a single daily dose on an empty stomach",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-lignocaine-lidocaine",
      "name": "Lignocaine (Lidocaine)",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Post operative care",
          "route": "IV",
          "doseText": "1–2 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.3, p. 22.12",
          "stgSection": "22.1.3",
          "notes": "Lidocaine, IV, 1–2 mg/kg",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "VF/VT Loading Bolus",
          "route": "IV",
          "doseText": "1 mg/kg/dose",
          "frequency": "STAT",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "20 mg/mL stock; follow with 20–50 mcg/kg/min infusion",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Antiarrhythmic Maintenance Infusion",
          "route": "IV Infusion",
          "doseText": "20–50 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 50,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Continuous IV infusion",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Post operative care: 1–2 mg/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "VF/VT Loading Bolus: 1 mg/kg/dose (IV, STAT) • Antiarrhythmic Maintenance Infusion: 20–50 mcg/kg/min (IV Infusion, Continuous IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-linezolid",
      "name": "Linezolid",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "MRSA / VRE (Bara PICU)",
          "route": "IV",
          "doseText": "10 mg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 600 mg/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 600,
            "unit": "mg",
            "per": "dose",
            "text": "Max 600 mg/dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "10 mg/kg IV Q8H",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-liquid-paraffin",
      "name": "Liquid paraffin",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Constipation/faecal loading",
          "route": "oral",
          "doseText": "1–3 mL/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 3,
          "unit": "mL",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 2.2.2, p. 2.6",
          "stgSection": "2.2.2",
          "notes": "Liquid paraffin, oral, 1–3 mL/kg/day",
          "verified": false
        }
      ],
      "verified": false
    },
    {
      "id": "f-lorazepam",
      "name": "Lorazepam",
      "category": "Neurology & Epilepsy",
      "sources": [
        "STG",
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Early Status Epilepticus (< 13 Years — Level 1)",
          "route": "IV or IO over 60 seconds (or IM/buccal if no vascular access)",
          "doseText": "0.1 mg/kg/dose",
          "frequency": "Up to 2 benzodiazepine doses (reassess in 1–5 minutes)",
          "dosesPerDay": 1,
          "duration": "Acute seizure termination (escalate to Level 2 at 10 min)",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "4 mg per dose",
          "maxDaily": "Maximum 2 benzodiazepine doses in Level 1 before escalating to Level 2",
          "maxObj": {
            "val": 4,
            "unit": "mg",
            "per": "dose",
            "text": "Max 4 mg/dose"
          },
          "ref": "SA STG Sec 13.2.1, p. 13.8",
          "stgSection": "13.2.1",
          "stgDrugId": "drug-lorazepam",
          "stgIndId": "ind-lorazepam-se",
          "notes": "Respiratory depression; have airway/bag-mask equipment ready.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Nausea and vomiting",
          "route": "oral",
          "doseText": "25 mcg/kg",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 25,
          "doseMax": 25,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 21.1.1.2, p. 21.4",
          "stgSection": "21.1.1.2",
          "notes": "Lorazepam, oral: o Child < 2 years: 25 mcg/kg 8–12 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Status Epilepticus",
          "route": "IV",
          "doseText": "0.05–0.2 mg/kg/dose",
          "frequency": "Over 2–5 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.05,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 4 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 4,
            "unit": "mg",
            "per": "dose",
            "text": "Max 4 mg/dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Sedation bolus: 0.05 mg/kg IV; infusion 0.02–0.1 mg/kg/hr",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Status Epilepticus — Step 1 & Step 2 (With IV/IO Access, APLS 7e)",
          "route": "IV / IO",
          "doseText": "0.1 mg/kg IV/IO (max 4 mg)",
          "frequency": "At 5 min & repeat once at 10 min (max 2 total benzodiazepine doses incl. pre-hospital)",
          "dosesPerDay": 2,
          "duration": "Acute seizure termination",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "4 mg",
          "maxDaily": "Max 2 benzodiazepine doses",
          "ref": "APLS 7th Edition (2023) — Status Epilepticus",
          "notes": "Pre-hospital benzodiazepine doses COUNT toward the 2-dose maximum! Don't ever forget glucose.",
          "maxObj": {
            "val": 4,
            "unit": "mg",
            "per": "dose",
            "text": "Max 4 mg/dose"
          },
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Early Status Epilepticus (< 13 Years — Level 1): 0.1 mg/kg/dose (IV or IO over 60 seconds (or IM/buccal if no vascular access), Up to 2 benzodiazepine doses (reassess in 1–5 minutes)) • Nausea and vomiting: 25 mcg/kg (oral, Q12H (every 12 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Status Epilepticus: 0.05–0.2 mg/kg/dose (IV, Over 2–5 min)"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "Status Epilepticus — Step 1 & Step 2 (With IV/IO Access, APLS 7e): 0.1 mg/kg IV/IO (max 4 mg) (IV / IO, At 5 min & repeat once at 10 min (max 2 total benzodiazepine doses incl. pre-hospital))"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-lyophilised-plasma",
      "name": "Lyophilised plasma",
      "category": "Haematology, Oncology & Immunology",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Anticoagulant poisoning",
          "route": "IV",
          "doseText": "20 mL/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 18.1.2, p. 18.6",
          "stgSection": "18.1.2",
          "notes": "Lyophilised plasma, IV, 20 mL/kg",
          "verified": false
        }
      ],
      "verified": false
    },
    {
      "id": "f-magnesium-sulphate",
      "name": "Magnesium sulphate",
      "category": "Respiratory & Asthma",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Non-Responding Severe Acute Asthma (Step 3/4)",
          "route": "IV bolus over 20 minutes",
          "doseText": "25–75 mg/kg administered over 20 minutes",
          "frequency": "STAT over 20 min",
          "dosesPerDay": 1,
          "duration": "Single dose (escalate to ICU if non-responsive)",
          "doseMin": 25,
          "doseMax": 75,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Not explicitly stated in STG 15.4.1 (consult paediatrician)",
          "maxDaily": "Single bolus",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2 g (2000 mg) single dose"
          },
          "ref": "SA STG Sec 15.4.1, p. 15.22",
          "stgSection": "15.4.1",
          "stgDrugId": "drug-magnesium-sulphate",
          "stgIndId": "ind-mgso4-asthma",
          "notes": "Hypotension, heart block, severe renal impairment; consult paediatrician.",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Torsades / Severe Asthma Loading",
          "route": "IV",
          "doseText": "25–50 mg/kg/dose",
          "frequency": "Over 10–20 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 25,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 2 g",
          "maxDaily": "",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2 g"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "25–50 mg/kg IV over 10–20 min (50 mg/kg for Status Asthmaticus)",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Status Asthmaticus / PICU Maintenance Infusion",
          "route": "IV Infusion",
          "doseText": "30 mg/kg/hr",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 30,
          "doseMax": 30,
          "unit": "mg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "30 mg/kg/hr IV infusion",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Non-Responding Severe Acute Asthma (Step 3/4): 25–75 mg/kg administered over 20 minutes (IV bolus over 20 minutes, STAT over 20 min)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Torsades / Severe Asthma Loading: 25–50 mg/kg/dose (IV, Over 10–20 min) • Status Asthmaticus / PICU Maintenance Infusion: 30 mg/kg/hr (IV Infusion, Continuous IV)"
            }
          ],
          "rationale": "SA STG Sec 15.4.1 uses 25–75 mg/kg IV over 20 min (max 2 g) for severe asthma; Bara PICU uses 25–50 mg/kg IV over 10–20 min (50 mg/kg for status asthmaticus, 25–50 mg/kg for Torsades)."
        }
      ],
      "verified": true
    },
    {
      "id": "f-mannitol",
      "name": "Mannitol",
      "category": "Resuscitation & APLS Emergencies",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Meningo-encephalitis/encephalitis, acute viral",
          "route": "IV",
          "doseText": "250 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 250,
          "doseMax": 250,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.13, p. 8.26",
          "stgSection": "8.13",
          "notes": "Mannitol, IV, 250 mg/kg administered over 30–60 minutes",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Raised ICP / Osmotic Diuresis",
          "route": "IV",
          "doseText": "0.5–1.0 g/kg/dose",
          "frequency": "Over 30–60 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "g",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.5–1 g/kg IV over 30–60 min; monitor serum osmolality",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Meningo-encephalitis/encephalitis, acute viral: 250 mg/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Raised ICP / Osmotic Diuresis: 0.5–1.0 g/kg/dose (IV, Over 30–60 min)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-meropenem",
      "name": "Meropenem",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU",
        "STG"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Severe Sepsis / Meningitis (Bara PICU)",
          "route": "IV",
          "doseText": "20–40 mg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 20,
          "doseMax": 40,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 2 g/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2 g/dose"
          },
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA. Use 40 mg/kg Q8H for meningitis",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Neonatal Late-Onset Sepsis / Meningitis — PMA/PNA-Stratified",
          "route": "IV",
          "doseText": "Sepsis: 20 mg/kg/dose (PMA <32w & PNA <14d: Q12H; ≥32w or ≥14d: Q8H) | Meningitis: 40 mg/kg/dose Q8H",
          "frequency": "Q12H (<32w & <14d) / Q8H (≥32w or meningitis)",
          "dosesPerDay": 3,
          "duration": "7–14 days (21d meningitis)",
          "doseMin": 20,
          "doseMax": 40,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "40 mg/kg/dose (max 2 g)",
          "maxDaily": "120 mg/kg/day (meningitis)",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2 g/dose"
          },
          "ref": "SA STG Sec 19.5.1 / 19.5.2 & CHBAH Neonatal Protocols",
          "stgSection": "19.5.2",
          "notes": "Infuse over 30 min (or extended 3h infusion in severe ESBL/MDR Gram-negative sepsis).",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-methadone",
      "name": "Methadone",
      "category": "Toxicology, Antidotes & Reversal Agents",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Opioid Withdrawal Weaning",
          "route": "PO",
          "doseText": "0.1 mg/kg/dose",
          "frequency": "Q8–12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Methadone 1 mg PO = Morphine 1 mg IV",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-methyldopa",
      "name": "Methyldopa",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Hypertension",
          "route": "PO",
          "doseText": "3 mg/kg/day",
          "frequency": "Divided Q6–12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 3,
          "doseMax": 3,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "3 mg/kg/day PO Q6–12H",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-methylene-blue",
      "name": "Methylene Blue",
      "category": "Toxicology, Antidotes & Reversal Agents",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Methaemoglobinaemia",
          "route": "IV",
          "doseText": "1–2 mg/kg/dose",
          "frequency": "Over 5 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "1–2 mg/kg/dose IV over 5 min",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-methylphenidate",
      "name": "Methylphenidate",
      "category": "Child Psychiatry & Neurodevelopment",
      "sources": [
        "STG",
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "brands": "Ritalin SA (10 mg), Ritalin LA / Medikinet MR (5/10/20/30/40 mg caps), Concerta/Neucon/Contramyl (18/27/36/54 mg PR)",
      "indications": [
        {
          "source": "STG",
          "indication": "Attention deficit hyperactivity disorder (ADHD)",
          "route": "oral",
          "doseText": "1 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 60,
            "unit": "mg",
            "per": "day",
            "text": "Max 60 mg/day IR (54–72 mg SR)"
          },
          "ref": "SA STG Sec 14.3, p. 14.8",
          "stgSection": "14.3",
          "notes": "short-acting, oral, 1 mg/kg/day",
          "verified": true
        },
        {
          "source": "NEURO_CLINIC",
          "indication": "ADHD & Narcolepsy — Short Acting (Child >6 yrs & >20 kg)",
          "route": "PO (before breakfast & lunch; PR tabs CANNOT be crushed/cut/chewed)",
          "doseText": "Start 5 mg OD–BD (+5–10 mg weekly) OR 0.25 mg/kg doubled weekly to 2 mg/kg (Max SA 60 mg/day; SR 54 mg [6–12y] / 72 mg [13–18y])",
          "frequency": "BD (before breakfast & lunch) or Daily mane (LA/PR)",
          "dosesPerDay": 2,
          "duration": "Start ONLY if >6 years and >20 kg",
          "doseMin": 0.25,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "SA: 60 mg/day | SR 6–12y: 54 mg/day | SR 13–18y: 72 mg/day",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 7)",
          "notes": "C/I: MAOIs, SSRIs (serotonin syndrome), glaucoma, CVD/arrhythmias/prolonged QTc/cardiomyopathy, HTN, phaeochromocytoma, hyperthyroidism, psychosis/mania. LA capsules can be sprinkled on yoghurt/apple sauce. Evening rebound sleeplessness → trial small SA dose ~20h00. See SA→PR conversion table below.",
          "maxObj": {
            "val": 60,
            "unit": "mg",
            "per": "day",
            "text": "Max 60 mg/day IR (54–72 mg SR)"
          },
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Attention deficit hyperactivity disorder (ADHD): 1 mg/kg/day (oral, See STG schedule)"
            },
            {
              "source": "NEURO_CLINIC",
              "sourceLabel": "Epilepsy & Neurodev Clinic (KPC)",
              "summary": "ADHD & Narcolepsy — Short Acting (Child >6 yrs & >20 kg): Start 5 mg OD–BD (+5–10 mg weekly) OR 0.25 mg/kg doubled weekly to 2 mg/kg (Max SA 60 mg/day; SR 54 mg [6–12y] / 72 mg [13–18y]) (PO (before breakfast & lunch; PR tabs CANNOT be crushed/cut/chewed), BD (before breakfast & lunch) or Daily mane (LA/PR))"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-methylprednisolone",
      "name": "Methylprednisolone",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Immune thrombocytopaenic purpura (ITP)",
          "route": "IV",
          "doseText": "30 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 30,
          "doseMax": 30,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 3.9, p. 3.20",
          "stgSection": "3.9",
          "notes": "Methylprednisolone, IV, 30 mg/kg/dose administered over 30–60 minutes as a single daily dose for 3 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Kawasaki disease/mucocutaneous lymph node syndrome",
          "route": "IV",
          "doseText": "30 mg/kg/dose",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 30,
          "doseMax": 30,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 12.3, p. 12.7",
          "stgSection": "12.3",
          "notes": "Methylprednisolone, IV, 30 mg/kg/dose",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Systemic lupus erythematosus",
          "route": "IV",
          "doseText": "30 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 30,
          "doseMax": 30,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "Max 1000 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg"
          },
          "ref": "SA STG Sec 12.4, p. 12.9",
          "stgSection": "12.4",
          "notes": "Methylprednisolone, IV, 30 mg/kg/day (maximum 1000 mg) for 3 days followed by oral prednisone 2 mg/kg/day",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "PICU Anti-inflammatory / Pulse",
          "route": "IV",
          "doseText": "0.5–1.0 mg/kg/dose",
          "frequency": "Q6–12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Pulse therapy: 30 mg/kg IV STAT",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Immune thrombocytopaenic purpura (ITP): 30 mg/kg/dose (IV, Once daily / Stat) • Kawasaki disease/mucocutaneous lymph node syndrome: 30 mg/kg/dose (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "PICU Anti-inflammatory / Pulse: 0.5–1.0 mg/kg/dose (IV, Q6–12H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-metoclopramide",
      "name": "Metoclopramide",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Headaches",
          "route": "oral",
          "doseText": "0.15–0.3 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.15,
          "doseMax": 0.3,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 13.5, p. 13.33",
          "stgSection": "13.5",
          "notes": "Metoclopramide, oral, 0.15–0.3 mg/kg as a single dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Headaches",
          "route": "IM",
          "doseText": "0.1 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 13.5, p. 13.33",
          "stgSection": "13.5",
          "notes": "Metoclopramide, IM/IV, 0.1 mg/kg as a single dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Nausea and vomiting",
          "route": "oral",
          "doseText": "100 mcg/kg",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 100,
          "doseMax": 100,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 21.1.1.2, p. 21.4",
          "stgSection": "21.1.1.2",
          "notes": "Metoclopramide, oral or IV: o Neonates: 100 mcg/kg 6–8 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Antiemetic / Prokinetic",
          "route": "IV / PO",
          "doseText": "0.1–0.3 mg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.3,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.1–0.3 mg/kg Q8H IV/PO",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Headaches: 0.15–0.3 mg/kg (oral, Once daily / Stat) • Headaches: 0.1 mg/kg (IM, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Antiemetic / Prokinetic: 0.1–0.3 mg/kg/dose (IV / PO, Q8H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-metronidazole",
      "name": "Metronidazole",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Surgical Antibiotic Prophylaxis (Anaerobic Coverage)",
          "route": "IV (within 60 minutes of incision)",
          "doseText": "7.5 mg/kg single dose",
          "frequency": "Single pre-incision dose; repeat ONLY if surgery > 8 hours",
          "dosesPerDay": 1,
          "duration": "Single dose",
          "doseMin": 7.5,
          "doseMax": 7.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "500 mg",
          "maxDaily": "Single dose (unless surgery > 8 hours)",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/dose"
          },
          "ref": "SA STG Sec 11, p. 11.2",
          "stgSection": "11",
          "stgDrugId": "drug-metronidazole",
          "stgIndId": "ind-metro-surg",
          "notes": "CONTRAINDICATIONS: Hypersensitivity.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Amoebic Dysentery (Entamoeba histolytica)",
          "route": "Oral",
          "doseText": "15 mg/kg/dose",
          "frequency": "8 hourly",
          "dosesPerDay": 3,
          "duration": "7 days",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Not explicitly stated in STG 2.2.7",
          "maxDaily": "45 mg/kg/day (15 mg/kg/dose x 3)",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/dose"
          },
          "ref": "SA STG Sec 2.2.7, p. 2.24",
          "stgSection": "2.2.7",
          "stgDrugId": "drug-metronidazole",
          "stgIndId": "ind-metro-amoeba",
          "notes": "Use only if E. histolytica demonstrated on stool microscopy or strongly suspected.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Persistent diarrhoea",
          "route": "oral",
          "doseText": "7.5 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 7.5,
          "doseMax": 7.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/dose"
          },
          "ref": "SA STG Sec 2.2.5, p. 2.19",
          "stgSection": "2.2.5",
          "notes": "Metronidazole, oral, 7.5 mg/kg/dose 8 hourly for 5 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Dysentery / Amoebiasis (entamoeba histolytica)",
          "route": "oral",
          "doseText": "15 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/dose"
          },
          "ref": "SA STG Sec 2.2.7, 8.2",
          "stgSection": "2.2.7",
          "notes": "Metronidazole, oral, 15 mg/kg/dose 8 hourly for 7 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Peptic ulcer disease",
          "route": "oral",
          "doseText": "7.5 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 7.5,
          "doseMax": 7.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/dose"
          },
          "ref": "SA STG Sec 2.2.9, p. 2.25",
          "stgSection": "2.2.9",
          "notes": "Metronidazole, oral, 7.5 mg/kg/dose 12 hourly for 14 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Tetanus",
          "route": "IV",
          "doseText": "7.5 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 7.5,
          "doseMax": 7.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/dose"
          },
          "ref": "SA STG Sec 8.20, p. 8.34",
          "stgSection": "8.20",
          "notes": "Metronidazole, IV, 7.5 mg/kg/dose 8 hourly for 10 days duration",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Anaerobic Coverage (Bara PICU)",
          "route": "IV",
          "doseText": "7.5 mg/kg/dose",
          "frequency": "Q8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 7.5,
          "doseMax": 7.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 500 mg/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 500 mg/dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "7.5 mg/kg IV Q8H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Surgical Antibiotic Prophylaxis (Anaerobic Coverage): 7.5 mg/kg single dose (IV (within 60 minutes of incision), Single pre-incision dose; repeat ONLY if surgery > 8 hours) • Amoebic Dysentery (Entamoeba histolytica): 15 mg/kg/dose (Oral, 8 hourly)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Anaerobic Coverage (Bara PICU): 7.5 mg/kg/dose (IV, Q8H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-midazolam",
      "name": "Midazolam",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "STG",
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Early Status Epilepticus (< 13 Years — IV/IO)",
          "route": "IV or IO over 60 seconds",
          "doseText": "0.25 mg/kg/dose",
          "frequency": "Up to 2 benzodiazepine doses in Level 1",
          "dosesPerDay": 1,
          "duration": "Acute seizure termination",
          "doseMin": 0.25,
          "doseMax": 0.25,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "10 mg per dose",
          "maxDaily": "Max 2 doses in Level 1",
          "maxObj": {
            "val": 10,
            "unit": "mg",
            "per": "dose",
            "text": "Max 10 mg/dose"
          },
          "ref": "SA STG Sec 13.2.1, p. 13.8",
          "stgSection": "13.2.1",
          "stgDrugId": "drug-midazolam",
          "stgIndId": "ind-midazolam-se-iv",
          "notes": "Respiratory depression, hypotension.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Early Status Epilepticus (< 13 Years — Buccal, No IV Access)",
          "route": "Buccal",
          "doseText": "0.5 mg/kg/dose",
          "frequency": "Up to 2 benzodiazepine doses in Level 1",
          "dosesPerDay": 1,
          "duration": "Acute seizure termination",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "10 mg per dose",
          "maxDaily": "Max 2 doses in Level 1",
          "maxObj": {
            "val": 10,
            "unit": "mg",
            "per": "dose",
            "text": "Max 10 mg/dose"
          },
          "ref": "SA STG Sec 13.2.1, p. 13.8",
          "stgSection": "13.2.1",
          "stgDrugId": "drug-midazolam",
          "stgIndId": "ind-midazolam-se-buccal",
          "notes": "Contraindicated in infants < 6 months (STG 13.2.1 footnote).",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Liver failure, acute",
          "route": "IV",
          "doseText": "0.1 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 10,
            "unit": "mg",
            "per": "dose",
            "text": "Max 10 mg/dose"
          },
          "ref": "SA STG Sec 2.3.9, p. 2.34",
          "stgSection": "2.3.9",
          "notes": "Midazolam, IV, 0.1 mg/kg",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Status Epilepticus / Sedation Loading",
          "route": "IV",
          "doseText": "0.1–0.2 mg/kg/dose",
          "frequency": "IV Bolus",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 10,
            "unit": "mg",
            "per": "dose",
            "text": "Max 10 mg/dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Infusion: 2–36 mcg/kg/min IV",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Status Epilepticus Continuous Infusion",
          "route": "IV Infusion",
          "doseText": "2–36 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 2,
          "doseMax": 36,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Titrate to seizure control",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Status Epilepticus — Step 1 & Step 2 IV/IO or Buccal/Intranasal (APLS 7e)",
          "route": "IV/IO (0.15 mg/kg) OR Buccal/Intranasal (~0.3 mg/kg)",
          "doseText": "IV/IO: 0.15 mg/kg (max 10 mg) | Buccal/IN: ~0.3 mg/kg (3–11m: 2.5 mg; 1–4y: 5 mg; 5–9y: 7.5 mg; 10–17y: 10 mg)",
          "frequency": "At 5 min & repeat once at 10 min (max 2 benzodiazepine doses)",
          "dosesPerDay": 2,
          "duration": "Acute seizure termination",
          "doseMin": 0.15,
          "doseMax": 0.3,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "10 mg",
          "maxDaily": "Max 2 benzodiazepine doses",
          "ref": "APLS 7th Edition (2023) — Status Epilepticus",
          "notes": "Use IV/IO 0.15 mg/kg if vascular access available, or buccal/intranasal 0.3 mg/kg if no IV/IO access.",
          "maxObj": {
            "val": 10,
            "unit": "mg",
            "per": "dose",
            "text": "Max 10 mg/dose"
          },
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Early Status Epilepticus (< 13 Years — IV/IO): 0.25 mg/kg/dose (IV or IO over 60 seconds, Up to 2 benzodiazepine doses in Level 1) • Early Status Epilepticus (< 13 Years — Buccal, No IV Access): 0.5 mg/kg/dose (Buccal, Up to 2 benzodiazepine doses in Level 1)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Status Epilepticus / Sedation Loading: 0.1–0.2 mg/kg/dose (IV, IV Bolus) • Status Epilepticus Continuous Infusion: 2–36 mcg/kg/min (IV Infusion, Continuous IV)"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "Status Epilepticus — Step 1 & Step 2 IV/IO or Buccal/Intranasal (APLS 7e): IV/IO: 0.15 mg/kg (max 10 mg) | Buccal/IN: ~0.3 mg/kg (3–11m: 2.5 mg; 1–4y: 5 mg; 5–9y: 7.5 mg; 10–17y: 10 mg) (IV/IO (0.15 mg/kg) OR Buccal/Intranasal (~0.3 mg/kg), At 5 min & repeat once at 10 min (max 2 benzodiazepine doses))"
            }
          ],
          "rationale": "APLS 7e uses 0.3 mg/kg buccal (max 10 mg) or 0.15 mg/kg IV/IO; SA STG Sec 13.2.1 uses 0.1–0.2 mg/kg IV/IM or 0.3–0.5 mg/kg buccal/intranasal; Bara PICU covers continuous sedation infusions (1–5 mcg/kg/min)."
        }
      ],
      "verified": false
    },
    {
      "id": "f-milrinone",
      "name": "Milrinone",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Inodilator Loading (Section 21)",
          "route": "IV",
          "doseText": "50 mcg/kg/dose",
          "frequency": "Over 10 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Follow with maintenance 0.25–0.75 mcg/kg/min IV",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Inodilator Maintenance Infusion",
          "route": "IV Infusion",
          "doseText": "0.25–0.75 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.25,
          "doseMax": 0.75,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Monitor BP closely",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-mivacurium",
      "name": "Mivacurium",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Initial Bolus",
          "route": "IV",
          "doseText": "0.15 mg/kg/dose",
          "frequency": "STAT IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.15,
          "doseMax": 0.15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Infusion: 0.1 mg/kg/hr IV",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-morphine",
      "name": "Morphine",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Moderate to Severe Pain (Oral Immediate-Release Liquid)",
          "route": "Oral (immediate release liquid)",
          "doseText": "0–1m: 0.05 mg/kg q6h | >1–12m: 0.1 mg/kg q4–6h | >12m: 0.2–0.4 mg/kg q4–6h",
          "frequency": "Q4–6H (infants <12m: 0.05–0.1 mg/kg)",
          "dosesPerDay": 6,
          "duration": "Titrate to pain control",
          "doseMin": 0.2,
          "doseMax": 0.4,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Titrate slowly to clinical response and side effects",
          "maxDaily": "Titrate to pain score; specialist advice in neonates/hepatic/renal dysfunction",
          "maxObj": {
            "val": 20,
            "unit": "mg",
            "per": "dose",
            "text": "Max 20 mg initial oral dose (titrate)"
          },
          "ref": "SA STG Sec 20.1.1.1, p. 20.9",
          "stgSection": "20.1.1.1",
          "stgDrugId": "drug-morphine",
          "stgIndId": "ind-morphine-oral",
          "notes": "Neonates and patients with hepatic or renal dysfunction require dose modification & specialist consultation.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Congenital heart disease (CHD)",
          "route": "IV",
          "doseText": "0.1–0.2 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.2, p. 4.5",
          "stgSection": "4.2",
          "notes": "Morphine, IV, 0.1–0.2 mg/kg as a single dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Heart failure in neonates",
          "route": "IV",
          "doseText": "0.1 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.4.1, p. 19.28",
          "stgSection": "19.4.1",
          "notes": "Morphine, IV, 0.1 mg/kg",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Maintenance of anaesthesia",
          "route": "IV",
          "doseText": "0.05–0.2 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.05,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.2.3, p. 22.9",
          "stgSection": "22.1.2.3",
          "notes": "Morphine, IV, 0.05–0.2 mg/kg boluses as required",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Post operative care",
          "route": "oral",
          "doseText": "0.05 mg/kg",
          "frequency": "Continuous IV infusion (20–40 mcg/kg/hr)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.05,
          "doseMax": 0.05,
          "unit": "mg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.3, p. 22.12",
          "stgSection": "22.1.3",
          "notes": "Morphine, oral: o 0–1 month of age: 0.05 mg/kg 6 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Post operative care",
          "route": "IV",
          "doseText": "20–40 mcg/kg",
          "frequency": "Continuous IV infusion (20–40 mcg/kg/hr)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 40,
          "unit": "mcg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.3, p. 22.12",
          "stgSection": "22.1.3",
          "notes": "Morphine, IV, 20–40 mcg/kg/hour infusion",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Acute Pain / Sedation Bolus",
          "route": "IV",
          "doseText": "0.1 mg/kg/dose",
          "frequency": "Titrate to effect",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.1 mg/kg/dose IV, titrate to effect",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Moderate to Severe Pain (Oral Immediate-Release Liquid): 0–1m: 0.05 mg/kg q6h | >1–12m: 0.1 mg/kg q4–6h | >12m: 0.2–0.4 mg/kg q4–6h (Oral (immediate release liquid), Q4–6H (infants <12m: 0.05–0.1 mg/kg)) • Congenital heart disease (CHD): 0.1–0.2 mg/kg (IV, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Acute Pain / Sedation Bolus: 0.1 mg/kg/dose (IV, Titrate to effect)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-moxifloxacin",
      "name": "Moxifloxacin",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "MDR-TB / Severe Sepsis (Bara PICU)",
          "route": "IV",
          "doseText": "10 mg/kg/day",
          "frequency": "Once daily over 1 hr",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "Max 400 mg/day",
          "maxDaily": "",
          "maxObj": {
            "val": 400,
            "unit": "mg",
            "per": "day",
            "text": "Max 400 mg/day"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "10 mg/kg/day over 1 hr",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-acetylcysteine-nac",
      "name": "N-Acetylcysteine (NAC)",
      "category": "Toxicology, Antidotes & Reversal Agents",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Paracetamol poisoning",
          "route": "IV",
          "doseText": "200 mg/kg",
          "frequency": "Bag 1: 200 mg/kg over 4h → Bag 2: 100 mg/kg over 16h (SA STG 20h)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 200,
          "doseMax": 200,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 22000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 22 000 mg (weight capped at 110 kg for 200 mg/kg bag)"
          },
          "ref": "SA STG Sec 18.1.11, p. 18.18",
          "stgSection": "18.1.11",
          "notes": "N-Acetylcysteine, IV: 20-hour regimen: o 200 mg/kg in 7 mL/kg of 5% dextrose over 4 hours",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Paracetamol Overdose — Bag 1 (15 min)",
          "route": "IV (in 5% DW)",
          "doseText": "150 mg/kg/dose",
          "frequency": "Over 15 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 150,
          "doseMax": 150,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 16500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 16 500 mg (weight capped at 110 kg for 150 mg/kg Bag 1)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Bag 1: 150 mg/kg over 15 min → Bag 2: 50 mg/kg over 4 hrs → Bag 3: 100 mg/kg over 16 hrs",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Paracetamol poisoning: 200 mg/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Paracetamol Overdose — Bag 1 (15 min): 150 mg/kg/dose (IV (in 5% DW), Over 15 min)"
            }
          ],
          "rationale": "SA STG Sec 18.1.11 uses the standard 3-bag IV regimen (150 mg/kg over 1h, 50 mg/kg over 4h, 100 mg/kg over 16h; total 300 mg/kg over 21h); some PICU/international protocols use the 2-bag SNAP regimen (200 mg/kg over 4h then 100 mg/kg over 16h) to reduce anaphylactoid reactions."
        }
      ],
      "verified": true
    },
    {
      "id": "f-naloxone",
      "name": "Naloxone",
      "category": "Toxicology, Antidotes & Reversal Agents",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Opioid poisoning",
          "route": "IV",
          "doseText": "0.1 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 2,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2 mg/dose (SA STG Sec 18.1)"
          },
          "ref": "SA STG Sec 18.1.10, p. 18.17",
          "stgSection": "18.1.10",
          "notes": "Naloxone, IV, 0.1 mg/kg: o If no response after 5 minutes, repeat dose and titrate according to response",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Opioid Overdose Reversal",
          "route": "IV",
          "doseText": "0.01 mg/kg/dose",
          "frequency": "STAT",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.01,
          "doseMax": 0.01,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 2 mg/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 2,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2 mg/dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.01 mg/kg IV STAT (max 2 mg/dose)",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Opioid poisoning: 0.1 mg/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Opioid Overdose Reversal: 0.01 mg/kg/dose (IV, STAT)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-neonatal-maintenance-solution",
      "name": "Neonatal maintenance solution",
      "category": "Neonatology (PMA/PNA-Stratified)",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Respiratory distress in the newborn",
          "route": "IV",
          "doseText": "60–80 mL/kg",
          "frequency": "Continuous IV infusion (mL/kg/24h)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 60,
          "doseMax": 80,
          "unit": "mL",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.2.2, p. 19.13",
          "stgSection": "19.2.2",
          "notes": "Neonatal maintenance solution, IV infusion, 60–80 mL/kg/24 hours (day 1 of life) and adapt to daily maintenance requirements",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-neostigmine",
      "name": "Neostigmine",
      "category": "Toxicology, Antidotes & Reversal Agents",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Neuromuscular Blockade Reversal",
          "route": "IV",
          "doseText": "0.05 mg/kg/dose",
          "frequency": "STAT with Glycopyrrolate",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.05,
          "doseMax": 0.05,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 5 mg/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 5,
            "unit": "mg",
            "per": "dose",
            "text": "Max 5 mg/dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Always add Glycopyrrolate 0.2 mg per 1 mg Neostigmine",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-nevirapine-pmtct",
      "name": "Nevirapine (NVP) & Zidovudine (AZT) — PMTCT Birth Prophylaxis",
      "category": "Neonatology (PMA/PNA-Stratified)",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "brands": "NVP 10 mg/mL syrup; AZT 10 mg/mL syrup",
      "safetyWarning": "VERTICAL TRANSMISSION PREVENTION (SA STG Sec 9.1.1 & 19.5.6): Stratify ALL HIV-exposed infants at birth by maternal delivery viral load (VL <50 vs ≥50 copies/mL). Perform birth HIV PCR on ALL HEIs before discharge.",
      "indications": [
        {
          "source": "STG",
          "indication": "Low-Risk HEI (Maternal VL <50 copies/mL) — NVP Monotherapy × 6 Weeks",
          "route": "PO",
          "doseText": "Birth–6 wks: <2 kg: 2 mg/kg OD × 2 wks then 4 mg/kg OD | 2.0–2.49 kg: 10 mg (1 mL) OD | ≥2.5 kg: 15 mg (1.5 mL) OD",
          "frequency": "Once daily for 6 weeks",
          "dosesPerDay": 1,
          "duration": "6 weeks",
          "doseMin": null,
          "doseMax": null,
          "unit": "mL",
          "basis": "fixed",
          "maxSingle": "15 mg (1.5 mL) OD (0–6 wks)",
          "maxDaily": "Per birth weight band",
          "maxObj": null,
          "ref": "SA NDoH Guideline for Vertical Transmission Prevention (2023/2026) & SA STG Sec 9.1.1 / 19.5.6",
          "stgSection": "9.1.1",
          "notes": "Start within 1 hour of birth. Repeat HIV PCR at 10 weeks, 6 months, and 6 weeks post-cessation of breastfeeding (18-month rapid test).",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "High-Risk HEI (Maternal VL ≥50 or unknown/unbooked) — Dual NVP (12 wks) + AZT (6 wks)",
          "route": "PO",
          "doseText": "NVP OD × 12 wks (same weight bands; 20 mg/2 mL from 6–12 wks) PLUS AZT BD × 6 wks: 2–2.49 kg: 10 mg (1 mL) BD | ≥2.5 kg: 15 mg (1.5 mL) BD (<2 kg: 4 mg/kg BD)",
          "frequency": "NVP OD × 12 wks + AZT BD × 6 wks",
          "dosesPerDay": 2,
          "duration": "AZT 6 wks; NVP ≥12 wks until maternal VL <50",
          "doseMin": null,
          "doseMax": null,
          "unit": "mL",
          "basis": "fixed",
          "maxSingle": "AZT 15 mg BD; NVP 20 mg OD (6–12 wks)",
          "maxDaily": "Dual prophylaxis per SA NDoH VTP guidelines",
          "maxObj": null,
          "ref": "SA NDoH Guideline for Vertical Transmission Prevention (2023/2026) & SA STG Sec 9.1.1 / 19.5.6",
          "stgSection": "19.5.6",
          "notes": "If birth HIV PCR is positive, immediately initiate neonatal ART (AZT/3TC/NVP if <4 wks or <3 kg; transition to ABC/3TC/pDTG once ≥4 wks & ≥3 kg — SA STG Sec 9.1.2).",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-nitroglycerin",
      "name": "Nitroglycerin",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Vasodilator Infusion",
          "route": "IV Infusion",
          "doseText": "0.5–5.0 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 5,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Titrate to BP",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-noradrenaline",
      "name": "Noradrenaline",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Vasopressor Infusion (Section 21)",
          "route": "IV Infusion",
          "doseText": "0.05–1.0 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.05,
          "doseMax": 1,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": "norad_ds",
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Bara DS: 10 mg (5 amps) in 200 mL NS (÷50) | QS: 20 mg in 200 mL NS (÷100)",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-octreotide",
      "name": "Octreotide",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Portal hypertension",
          "route": "IV",
          "doseText": "1–2 mcg/kg",
          "frequency": "Continuous IV infusion (1–2 mcg/kg/hr; max 50 mcg/hr)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mcg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 50,
            "unit": "mcg",
            "per": "hr",
            "text": "Max 50 mcg/hr"
          },
          "ref": "SA STG Sec 2.3.3, p. 2.28",
          "stgSection": "2.3.3",
          "notes": "Octreotide, IV, bolus, 1–2 mcg/kg immediately, then 1–5 mcg/kg/hour by infusion",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Bleeding oesophageal varices",
          "route": "IV",
          "doseText": "1–2 mcg/kg",
          "frequency": "Continuous IV infusion (1–2 mcg/kg/hr; max 50 mcg/hr)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mcg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 50,
            "unit": "mcg",
            "per": "hr",
            "text": "Max 50 mcg/hr"
          },
          "ref": "SA STG Sec 2.3.3.1, p. 2.29",
          "stgSection": "2.3.3.1",
          "notes": "Octreotide, IV, bolus, 1–2 mcg/kg immediately, then 1–5 mcg/kg/hour by infusion",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Variceal Bleed / Chylothorax Loading",
          "route": "IV",
          "doseText": "1 mcg/kg/dose",
          "frequency": "STAT IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "Max 50 mcg",
          "maxDaily": "",
          "maxObj": {
            "val": 50,
            "unit": "mcg",
            "per": "dose",
            "text": "Max 50 mcg"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Maintenance: 1–5 mcg/kg/hr IV",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Maintenance Infusion",
          "route": "IV Infusion",
          "doseText": "1–5 mcg/kg/hr",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 5,
          "unit": "mcg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Monitor blood glucose",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Portal hypertension: 1–2 mcg/kg (IV, Continuous IV infusion (1–2 mcg/kg/hr; max 50 mcg/hr)) • Bleeding oesophageal varices: 1–2 mcg/kg (IV, Continuous IV infusion (1–2 mcg/kg/hr; max 50 mcg/hr))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Variceal Bleed / Chylothorax Loading: 1 mcg/kg/dose (IV, STAT IV) • Maintenance Infusion: 1–5 mcg/kg/hr (IV Infusion, Continuous IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-olanzapine",
      "name": "Olanzapine",
      "category": "Child Psychiatry & Neurodevelopment",
      "sources": [
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "NEURO_CLINIC",
          "indication": "Alternative to Risperidone / Post-op Delirium / Refractory Dystonia (Neurodev Clinic)",
          "route": "PO",
          "doseText": "Start 2.5 mg daily (0.2–0.5 mg/kg/day) → build 2.5 mg BD → 2.5 mg mane / 5 mg nocte",
          "frequency": "Daily or BD (higher PM dose for post-op delirium)",
          "dosesPerDay": 1,
          "duration": "Monitor BMI, BP, HGT, ALT",
          "doseMin": 0.2,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "<10 kg: 7.5 mg/d | 10–20 kg: 10 mg/d | >20 kg: 20 mg/d",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 6)",
          "notes": "Works well with Ritalin; do NOT combine with Risperidone. Watch for orthostatic hypotension, ↑BMI/BP/HGT, ↑ALT, lowered seizure threshold, anticholinergic effects.",
          "maxObj": {
            "val": 20,
            "unit": "mg",
            "per": "day",
            "text": "Max 20 mg/day (>20 kg)"
          },
          "verified": true
        }
      ],
      "brands": "Zyprexa (Dispersible 5/10 mg; Tabs 2.5/5/10 mg)",
      "verified": true
    },
    {
      "id": "f-omeprazole",
      "name": "Omeprazole",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Peptic ulcer disease / Portal hypertension, Bleeding oesophageal varices, Gastro-oesophageal reflux disease (GORD) (+1 STG indications)",
          "route": "oral",
          "doseText": "0.7–1.4 mg/kg/day",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.7,
          "doseMax": 1.4,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 2.2.9, 2.3.3, 2.3.3.1, 2.2.8, 2.3.9",
          "stgSection": "2.2.9",
          "notes": "Omeprazole, oral, 0.7–1.4 mg/kg/day once daily",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Upper GI Bleed",
          "route": "IV",
          "doseText": "2 mg/kg/dose",
          "frequency": "STAT, then 1 mg/kg Q8–12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 2,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Prophylaxis: 0.4–0.8 mg/kg IV/PO Q12–24H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Peptic ulcer disease / Portal hypertension, Bleeding oesophageal varices, Gastro-oesophageal reflux disease (GORD) (+1 STG indications): 0.7–1.4 mg/kg/day (oral, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Upper GI Bleed: 2 mg/kg/dose (IV, STAT, then 1 mg/kg Q8–12H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-ondansetron",
      "name": "Ondansetron",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Nausea and vomiting",
          "route": "IV",
          "doseText": "0.1 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 21.1.1.2, p. 21.4",
          "stgSection": "21.1.1.2",
          "notes": "Ondansetron, IV, 0.1 mg/kg immediately and every 8–12 hours, thereafter, given over 2–5 minutes",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Headaches",
          "route": "oral",
          "doseText": "0.1–0.2 mg/kg",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 13.5, p. 13.33",
          "stgSection": "13.5",
          "notes": "Ondansetron, oral, 0.1–0.2 mg/kg 12 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Antiemetic",
          "route": "IV / PO",
          "doseText": "0.1–0.2 mg/kg/dose",
          "frequency": "Q6–12H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.1–0.2 mg/kg IV/PO Q6–12H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Nausea and vomiting: 0.1 mg/kg (IV, See STG schedule) • Headaches: 0.1–0.2 mg/kg (oral, Q12H (every 12 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Antiemetic: 0.1–0.2 mg/kg/dose (IV / PO, Q6–12H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-oral-rehydration-solution-ors",
      "name": "Oral Rehydration Solution (ORS)",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Acute Diarrhoea with Dehydration (Not in Shock)",
          "route": "Oral (cup & spoon frequent small sips) or NGT",
          "doseText": "80 mL/kg over 4 hours (i.e. 5 mL/kg every 15 minutes for 4 hours, or NGT 20 mL/kg/hour over 4 hours)",
          "frequency": "Over 4 hours (5 mL/kg q15min)",
          "dosesPerDay": 1,
          "duration": "4-hour rehydration phase; then 10 mL/kg after each diarrhoeal stool",
          "doseMin": 80,
          "doseMax": 80,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "Give more if child wants more; reassess at 4 hours",
          "maxDaily": "Reassess hydration every 4 hours",
          "maxObj": null,
          "ref": "SA STG Sec 2.2.4, p. 2.12",
          "stgSection": "2.2.4",
          "stgDrugId": "drug-ors",
          "stgIndId": "ind-ors-rehydration",
          "notes": "CONTRAINDICATIONS: Shock (resuscitate IV first), depressed consciousness, surgical abdomen.",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-pantoprazole",
      "name": "Pantoprazole",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "GI Bleed Loading",
          "route": "IV",
          "doseText": "1 mg/kg/dose",
          "frequency": "Over 20 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 40 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 40,
            "unit": "mg",
            "per": "dose",
            "text": "Max 40 mg"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Maintenance: 1–2 mg/kg/day IV/PO",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-paracetamol",
      "name": "Paracetamol (Oral / IV Perfalgan)",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Acute Pain / Fever (Oral Preferred; IV Only If Enteral Unavailable)",
          "route": "Oral (preferred) or IV",
          "doseText": "Loading: 20 mg/kg. Maintenance: <32w preterm 10 mg/kg q12h (max 30 mg/kg/d); term neonate 10 mg/kg q6–8h (max 60 mg/kg/d); 30d–3m 10 mg/kg q6h; 3m–12y 15 mg/kg q6h (max 90 mg/kg/d, absolute cap 4 g/day)",
          "frequency": "Q6H (every 6 hours; neonates see age rule)",
          "dosesPerDay": 4,
          "duration": "Avoid prolonged use; lowest effective duration",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "1000 mg (1 g) adult ceiling for children > 1 month",
          "maxDaily": "Preterm <32w: 30 mg/kg/d | Term neonate: 60 mg/kg/d | >1 month: 90 mg/kg/d (absolute max 4000 mg/day)",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg/dose (4000 mg/day)"
          },
          "ref": "SA STG Sec 20.1.1.1, p. 20.8–20.9",
          "stgSection": "20.1.1.1",
          "stgDrugId": "drug-paracetamol",
          "stgIndId": "ind-paracetamol-oral-iv",
          "notes": "Caution and dose reduction in chronically sick, malnourished, or hepatically impaired children. Do NOT cut suppositories.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Dental and oral disorders / Gingivitis, uncomplicated, Necrotising Periodontitis, Aphthous ulcers (+21 STG indications)",
          "route": "oral",
          "doseText": "15 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg/dose (4000 mg/day)"
          },
          "ref": "SA STG Sec 2.1, 2.1.1, 2.1.3, 2.1.5, 2.1.6 et al.",
          "stgSection": "2.1",
          "notes": "Paracetamol, oral, 15 mg/kg/dose 6 hourly when required to a maximum of 4 doses per 24 hours",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Measles",
          "route": "oral",
          "doseText": "10–15 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 10,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg/dose (4000 mg/day)"
          },
          "ref": "SA STG Sec 8.10, p. 8.17",
          "stgSection": "8.10",
          "notes": "Paracetamol, oral, 10–15 mg/kg/dose, 6 hourly as required until fever subsides",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Analgesia / Antipyretic (Oral)",
          "route": "PO",
          "doseText": "15–20 mg/kg/dose",
          "frequency": "Q4–6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 15,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 1 g/dose; 4 g/day",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg/dose (4000 mg/day)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "15–20 mg/kg/dose PO Q4–6H",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "IV Analgesia / Antipyretic",
          "route": "IV",
          "doseText": "15 mg/kg/dose",
          "frequency": "Q4–6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 1 g/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg/dose (4000 mg/day)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "15 mg/kg IV Q4–6H (over 15 min)",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Neonatal Haemodynamically Significant PDA Closure (Preterm)",
          "route": "IV / PO",
          "doseText": "15 mg/kg/dose Q6H for 3 days (check echocardiogram after 3 days)",
          "frequency": "Q6H × 3 days",
          "dosesPerDay": 4,
          "duration": "3 days",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "15 mg/kg/dose",
          "maxDaily": "60 mg/kg/day",
          "maxObj": {
            "val": 60,
            "unit": "mg",
            "per": "kg_day",
            "text": "Max 60 mg/kg/day (neonatal PDA)"
          },
          "ref": "SA STG Sec 19.3.2 & CHBAH Neonatal Protocols",
          "stgSection": "19.3.2",
          "notes": "Preferred alternative to Ibuprofen when thrombocytopaenia, renal impairment, active bleeding, or NEC is present. Check LFTs before/after course.",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Acute Pain / Fever (Oral Preferred; IV Only If Enteral Unavailable): Loading: 20 mg/kg. Maintenance: <32w preterm 10 mg/kg q12h (max 30 mg/kg/d); term neonate 10 mg/kg q6–8h (max 60 mg/kg/d); 30d–3m 10 mg/kg q6h; 3m–12y 15 mg/kg q6h (max 90 mg/kg/d, absolute cap 4 g/day) (Oral (preferred) or IV, Q6H (every 6 hours; neonates see age rule)) • Dental and oral disorders / Gingivitis, uncomplicated, Necrotising Periodontitis, Aphthous ulcers (+21 STG indications): 15 mg/kg/dose (oral, Q6H (every 6 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Analgesia / Antipyretic (Oral): 15–20 mg/kg/dose (PO, Q4–6H) • IV Analgesia / Antipyretic: 15 mg/kg/dose (IV, Q4–6H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-paraldehyde",
      "name": "Paraldehyde",
      "category": "Neurology & Epilepsy",
      "sources": [
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Status Epilepticus",
          "route": "PR (Rectal)",
          "doseText": "0.3 mL/kg/dose",
          "frequency": "PR (1:1 with oil)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.3,
          "doseMax": 0.3,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 20,
            "unit": "mL",
            "per": "dose",
            "text": "Max 20 mL rectal single dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Mix 1:1 with olive/vegetable oil PR",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Status Epilepticus — Rectal Option (APLS 7e Table)",
          "route": "PR (Premixed 50:50 solution in olive oil)",
          "doseText": "0.8 mL/kg (max 20 mL) PR of premixed 50:50 solution in olive oil",
          "frequency": "STAT",
          "dosesPerDay": 1,
          "duration": "Single rectal dose",
          "doseMin": 0.8,
          "doseMax": 0.8,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "20 mL",
          "maxDaily": "20 mL",
          "ref": "APLS 7th Edition (2023) — Status Epilepticus Drug Table",
          "notes": "Premixed 50:50 solution in olive oil.",
          "maxObj": {
            "val": 20,
            "unit": "mL",
            "per": "dose",
            "text": "Max 20 mL rectal single dose"
          },
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Status Epilepticus: 0.3 mL/kg/dose (PR (Rectal), PR (1:1 with oil))"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "Status Epilepticus — Rectal Option (APLS 7e Table): 0.8 mL/kg (max 20 mL) PR of premixed 50:50 solution in olive oil (PR (Premixed 50:50 solution in olive oil), STAT)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-perindopril",
      "name": "Perindopril",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Heart Failure / Hypertension",
          "route": "PO",
          "doseText": "0.05–0.15 mg/kg/day",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.05,
          "doseMax": 0.15,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.05–0.15 mg/kg/day PO",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-phenobarbitone",
      "name": "Phenobarbitone (Phenobarbital)",
      "category": "Neurology & Epilepsy",
      "sources": [
        "STG",
        "BARA_PICU",
        "APLS_7E",
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "brands": "Phenobarb (Tab 30 mg)",
      "indications": [
        {
          "source": "STG",
          "indication": "Established Status Epilepticus (< 13 Years — Level 2 IV/IO)",
          "route": "IV or IO over 5 minutes (or slow IM / crushed NGT if no IV access)",
          "doseText": "20 mg/kg over 5 minutes (repeat half-dose 10 mg/kg if no response after 5 min)",
          "frequency": "Loading dose 20 mg/kg; optional half-dose 10 mg/kg if persistent",
          "dosesPerDay": 1,
          "duration": "Acute seizure termination; refer to ICU if refractory",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "600 mg per dose",
          "maxDaily": "Escalate to ICU if persistent after Level 2",
          "maxObj": {
            "val": 600,
            "unit": "mg",
            "per": "dose",
            "text": "Max 600 mg/dose (SA STG Level 2)"
          },
          "ref": "SA STG Sec 13.2.1, p. 13.9–13.10",
          "stgSection": "13.2.1",
          "stgDrugId": "drug-phenobarbital",
          "stgIndId": "ind-phenobarb-se",
          "notes": "Avoid repeating oral phenobarbital (delayed peak >1h, respiratory depression risk).",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Status Epilepticus Loading",
          "route": "IV",
          "doseText": "20 mg/kg/dose",
          "frequency": "Over 20 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg loading dose (Bara PICU)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Maintenance: 2–8 mg/kg/day PO",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Status Epilepticus — Step 4 (If Already on Phenytoin, APLS 7e)",
          "route": "IV / IO over 20 minutes",
          "doseText": "20 mg/kg IV/IO (max 1 g) over 20 minutes",
          "frequency": "STAT",
          "dosesPerDay": 1,
          "duration": "Single loading infusion over 20 min",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "1000 mg (1 g)",
          "maxDaily": "1000 mg",
          "ref": "APLS 7th Edition (2023) — Status Epilepticus (Step 4)",
          "notes": "Monitor for respiratory depression; anaesthetic team must be present.",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg (1 g) loading dose (APLS 7e)"
          },
          "verified": true
        },
        {
          "source": "NEURO_CLINIC",
          "indication": "Neonatal Seizures — Maintenance (Epilepsy Clinic Table)",
          "route": "PO / IV",
          "doseText": "Load 20 mg/kg (up to 40 mg/kg in neonates) → Maint 3.5–5 mg/kg nocte (or divided BD)",
          "frequency": "Nocte (or Q12H)",
          "dosesPerDay": 1,
          "duration": "Mainly neonatal use",
          "doseMin": 3.5,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "5 mg/kg/day",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 3)",
          "notes": "Neonatal use mainly; NOT good for absence seizures. SE: sedation, impaired cognition. Contraindicated in porphyria.",
          "maxObj": {
            "val": 300,
            "unit": "mg",
            "per": "day",
            "text": "Max 300 mg/day maintenance"
          },
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Established Status Epilepticus (< 13 Years — Level 2 IV/IO): 20 mg/kg over 5 minutes (repeat half-dose 10 mg/kg if no response after 5 min) (IV or IO over 5 minutes (or slow IM / crushed NGT if no IV access), Loading dose 20 mg/kg; optional half-dose 10 mg/kg if persistent)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Status Epilepticus Loading: 20 mg/kg/dose (IV, Over 20 min)"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "Status Epilepticus — Step 4 (If Already on Phenytoin, APLS 7e): 20 mg/kg IV/IO (max 1 g) over 20 minutes (IV / IO over 20 minutes, STAT)"
            },
            {
              "source": "NEURO_CLINIC",
              "sourceLabel": "Epilepsy & Neurodev Clinic (KPC)",
              "summary": "Neonatal Seizures — Maintenance (Epilepsy Clinic Table): Load 20 mg/kg (up to 40 mg/kg in neonates) → Maint 3.5–5 mg/kg nocte (or divided BD) (PO / IV, Nocte (or Q12H))"
            }
          ],
          "rationale": "APLS 7e & SA STG Sec 13.2.1/19.6.2 use 20 mg/kg IV load over 20 min for neonatal/refractory status epilepticus; Epilepsy Clinic table covers oral maintenance (3–5 mg/kg/day) and cognitive side-effect cautions."
        }
      ],
      "verified": true
    },
    {
      "id": "f-phenoxymethylpenicillin",
      "name": "Phenoxymethylpenicillin",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Rheumatic fever, acute",
          "route": "oral",
          "doseText": "15 mg/kg",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.4, p. 4.13",
          "stgSection": "4.4",
          "notes": "Phenoxymethylpenicillin, oral, 15 mg/kg (up to a maximum of 500 mg) 12 hourly for 10 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Post streptococcal glomerulonephritis",
          "route": "oral",
          "doseText": "50 mg/kg/day (in 4 divided doses)",
          "frequency": "Q6H (4 divided doses)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 50,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 6.1, p. 6.1",
          "stgSection": "6.1",
          "notes": "Phenoxymethylpenicillin, oral, 50 mg/kg/24 hours in 4 divided doses (6 hourly) for 10 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Diphtheria",
          "route": "oral",
          "doseText": "15 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.8, p. 8.9",
          "stgSection": "8.8",
          "notes": "Phenoxymethylpenicillin, oral, 15 mg/kg/dose 6 hourly",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-phenylephrine",
      "name": "Phenylephrine",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Vasopressor Infusion",
          "route": "IV Infusion",
          "doseText": "0.5–5.0 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 5,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": "phenyl_ss",
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Bara SS: 5 mg (½ amp) in 200 mL NS → mL/hr = (mcg/kg/min × wt × 60) ÷ 25",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-phenytoin",
      "name": "Phenytoin",
      "category": "Neurology & Epilepsy",
      "sources": [
        "STG",
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Established Status Epilepticus (< 13 Years — Level 2)",
          "route": "IV or IO (diluted in NaCl 0.9% ONLY, separate line)",
          "doseText": "20 mg/kg over 20 minutes (not exceeding 3 mg/kg/min)",
          "frequency": "Single Level 2 loading infusion",
          "dosesPerDay": 1,
          "duration": "Infuse over 20 minutes",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Do not exceed 3 mg/kg/min infusion rate",
          "maxDaily": "Single loading dose",
          "maxObj": {
            "val": 1500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1500 mg loading dose (SA STG)"
          },
          "ref": "SA STG Sec 13.2.1, p. 13.9",
          "stgSection": "13.2.1",
          "stgDrugId": "drug-phenytoin",
          "stgIndId": "ind-phenytoin-se",
          "notes": "DO NOT USE for drug- or toxin-induced seizures! Do not mix with dextrose solutions.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Traumatic brain injury (TBI) — Loading Dose (ICU)",
          "route": "IV",
          "doseText": "20 mg/kg",
          "frequency": "Single IV loading dose (then 5–10 mg/kg/day Q8H maint)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 1500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1500 mg loading dose (TBI)"
          },
          "ref": "SA STG Sec 23.7, p. 23.22",
          "stgSection": "23.7",
          "notes": "Phenytoin, IV, 20 mg/kg over 20 minutes (single loading dose; max 1500 mg; see Seizure Maintenance row for ongoing maintenance dosing).",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Status Epilepticus Loading",
          "route": "IV",
          "doseText": "15–20 mg/kg/dose",
          "frequency": "Over 30 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 15,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 1.5 g",
          "maxDaily": "",
          "maxObj": {
            "val": 1500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1500 mg (1.5 g) loading dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Cardiac monitor! Maint: 5–10 mg/kg/day IV/PO. Target level: 40–80 umol/L",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Seizure Maintenance",
          "route": "IV / PO",
          "doseText": "5–10 mg/kg/day",
          "frequency": "Divided Q8–12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 5,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 400,
            "unit": "mg",
            "per": "day",
            "text": "Max 400 mg/day maintenance"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Random level 40–80 umol/L",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Status Epilepticus — Step 4 (If NOT Already on Phenytoin, APLS 7e)",
          "route": "IV / IO over 20 minutes (with cardiac monitoring)",
          "doseText": "20 mg/kg IV/IO (max 2 g) over 20 minutes",
          "frequency": "STAT 10 min after Levetiracetam if seizing & team not ready for immediate RSI",
          "dosesPerDay": 1,
          "duration": "Single loading infusion over 20 min",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "2000 mg (2 g)",
          "maxDaily": "2000 mg",
          "ref": "APLS 7th Edition (2023) — Status Epilepticus (Step 4)",
          "notes": "If already on phenytoin → give Phenobarbitone 20 mg/kg IV/IO (max 1 g) over 20 min instead. Anaesthetic team MUST be present.",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2000 mg (2 g) loading dose (APLS 7e)"
          },
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Established Status Epilepticus (< 13 Years — Level 2): 20 mg/kg over 20 minutes (not exceeding 3 mg/kg/min) (IV or IO (diluted in NaCl 0.9% ONLY, separate line), Single Level 2 loading infusion) • Traumatic brain injury (TBI) and neuroprotection in ICU: 20 mg/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Status Epilepticus Loading: 15–20 mg/kg/dose (IV, Over 30 min) • Seizure Maintenance: 5–10 mg/kg/day (IV / PO, Divided Q8–12H)"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "Status Epilepticus — Step 4 (If NOT Already on Phenytoin, APLS 7e): 20 mg/kg IV/IO (max 2 g) over 20 minutes (IV / IO over 20 minutes (with cardiac monitoring), STAT 10 min after Levetiracetam if seizing & team not ready for immediate RSI)"
            }
          ],
          "rationale": "SA STG Sec 13.2.1, APLS 7e, and Bara PICU all align on 20 mg/kg IV over 20 min (max rate 1–3 mg/kg/min, max 1.5 g) with ECG monitoring; Bara PICU also details maintenance 5–10 mg/kg/day and target NHLS level 40–80 umol/L."
        }
      ],
      "verified": true
    },
    {
      "id": "f-piperacillin-tazobactam",
      "name": "Piperacillin/Tazobactam (Tazocin)",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "Anaemia, aplastic",
          "route": "IV",
          "doseText": "100 mg/kg",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 100,
          "doseMax": 100,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 4.5 g/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 4500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 4.5 g (4500 mg)/dose"
          },
          "ref": "SA STG Sec 3.1, p. 3.2",
          "stgSection": "3.1",
          "notes": "Piperacillin-tazobactam, IV, 100 mg/kg 8 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Pneumonia, nosocomial",
          "route": "IV",
          "doseText": "100 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 100,
          "doseMax": 100,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 4.5 g/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 4500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 4.5 g (4500 mg)/dose"
          },
          "ref": "SA STG Sec 15.1.1.4, p. 15.9",
          "stgSection": "15.1.1.4",
          "notes": "Piperacillin/tazobactam, IV, 100 mg/kg/dose 8 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Nosocomial Sepsis / Pseudomonas (Bara PICU)",
          "route": "IV",
          "doseText": "50–75 mg/kg/dose",
          "frequency": "Q6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 50,
          "doseMax": 75,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 4.5 g/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 4500,
            "unit": "mg",
            "per": "dose",
            "text": "Max 4.5 g/dose"
          },
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA. 50–75 mg/kg IV Q6H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Anaemia, aplastic: 100 mg/kg (IV, Q8H (every 8 hours)) • Pneumonia, nosocomial: 100 mg/kg/dose (IV, Q8H (every 8 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Nosocomial Sepsis / Pseudomonas (Bara PICU): 50–75 mg/kg/dose (IV, Q6H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-platelets",
      "name": "Platelets / FFP",
      "category": "Haematology, Oncology & Immunology",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Anaemia, aplastic",
          "route": "IV",
          "doseText": "20 mL/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 3.1, p. 3.2",
          "stgSection": "3.1",
          "notes": "Platelets, IV, 20 mL/kg, administered immediately and rapidly over 15– 30 minutes through a platelet giving set",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Coagulopathy / Thrombocytopenia",
          "route": "IV",
          "doseText": "20 mL/kg/dose",
          "frequency": "IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "20 mL/kg/dose IV",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Anaemia, aplastic: 20 mL/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Coagulopathy / Thrombocytopenia: 20 mL/kg/dose (IV, IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-potassium-chloride-kcl",
      "name": "Potassium Chloride (KCl)",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Congenital heart disease with left to right shunt",
          "route": "oral",
          "doseText": "25–50 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 25,
          "doseMax": 50,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.2.3, p. 4.8",
          "stgSection": "4.2.3",
          "notes": "Supplement with potassium chloride, oral, 25–50 mg/kg/dose 8–12 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "IV Maintenance / Replacement",
          "route": "IV",
          "doseText": "3–6 mmol/kg/day",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 3,
          "doseMax": 6,
          "unit": "mmol",
          "basis": "per_day",
          "maxSingle": "Max 0.3 mmol/kg/hr",
          "maxDaily": "",
          "maxObj": {
            "val": 0.3,
            "unit": "mmol",
            "per": "kg_hr",
            "text": "Max 0.3 mmol/kg/hr (NEVER bolus)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Stock: 20 mmol/10 mL (2 mmol/mL). Never bolus! Max rate 0.3 mmol/kg/hr",
          "verified": true
        }
      ],
      "safetyWarning": "HIGH-ALERT ELECTROLYTE: NEVER give as an IV bolus (fatal cardiac arrest). Max peripheral concentration 40 mmol/L; max infusion rate 0.3 mmol/kg/hr with continuous ECG monitoring.",
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Congenital heart disease with left to right shunt: 25–50 mg/kg/dose (oral, Q12H (every 12 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "IV Maintenance / Replacement: 3–6 mmol/kg/day (IV, Continuous IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-potassium-phosphate-kpo4",
      "name": "Potassium Phosphate (KPO4)",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Hypophosphataemia Replacement",
          "route": "IV",
          "doseText": "0.16–0.24 mmol/kg/day",
          "frequency": "Into maintenance",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.16,
          "doseMax": 0.24,
          "unit": "mmol",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Rate-limited by K+ dose",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-pralidoxime",
      "name": "Pralidoxime",
      "category": "Toxicology, Antidotes & Reversal Agents",
      "sources": [
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "APLS_7E",
          "indication": "Organophosphate Poisoning — Oxime Adjunct (APLS 7e)",
          "route": "IV over 20 minutes then infusion",
          "doseText": "30 mg/kg IV over 20 min, followed by 8 mg/kg/hr (max 12 g in 24h)",
          "frequency": "Loading over 20 min then continuous infusion",
          "dosesPerDay": 1,
          "duration": "Until cholinergic recovery",
          "doseMin": 30,
          "doseMax": 30,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "2000 mg",
          "maxDaily": "12000 mg (12 g/24h)",
          "ref": "APLS 7th Edition (2023) — Organophosphate Poisoning",
          "notes": "Note: Frequently unavailable in SA state hospitals — never delay aggressive Atropine titration.",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2000 mg loading dose (12 g/24h)"
          },
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-praziquantel",
      "name": "Praziquantel",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Schistosomiasis (Bilharzia)",
          "route": "oral",
          "doseText": "40 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 40,
          "doseMax": 40,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.5, p. 8.4",
          "stgSection": "8.5",
          "notes": "Praziquantel, oral, 40 mg/kg as a single dose (may split into 2 doses on the same day if poorly tolerated).",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-prednisone",
      "name": "Prednisone",
      "category": "Endocrine, Steroids & Metabolic",
      "sources": [
        "STG",
        "BARA_PICU",
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Acute Asthma Exacerbation (Mild, Moderate, Severe)",
          "route": "Oral",
          "doseText": "1–2 mg/kg immediately, then 2 mg/kg once daily",
          "frequency": "Once daily (× 3–5 days)",
          "dosesPerDay": 1,
          "duration": "5 days",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "20 mg (<2 years); 30 mg (2–5 years); 40 mg (6–12 years)",
          "maxDaily": "20 mg (<2 years); 30 mg (2–5 years); 40 mg (6–12 years)",
          "maxObj": {
            "val": 40,
            "unit": "mg",
            "per": "dose",
            "text": "Max 40 mg/day (acute asthma)"
          },
          "ref": "SA STG Sec 15.4.1, p. 15.20–15.22",
          "stgSection": "15.4.1",
          "stgDrugId": "drug-prednisone",
          "stgIndId": "ind-prednisone-asthma",
          "notes": "Avoid steroids in measles or herpes laryngotracheobronchitis; switch to IV hydrocortisone if vomiting/unable to take orally.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Acute Viral Croup (LTB — Grade 1–4)",
          "route": "Oral",
          "doseText": "2 mg/kg as a single dose",
          "frequency": "STAT (single dose)",
          "dosesPerDay": 1,
          "duration": "Single dose (or up to 5 days per severity)",
          "doseMin": 2,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "20 mg (<2 years); 30 mg (2–5 years); 40 mg (6–12 years)",
          "maxDaily": "20 mg (<2 years); 30 mg (2–5 years); 40 mg (6–12 years)",
          "maxObj": {
            "val": 60,
            "unit": "mg",
            "per": "dose",
            "text": "Max 60 mg single dose"
          },
          "ref": "SA STG Sec 15.5.2, p. 15.32",
          "stgSection": "15.5.2",
          "stgDrugId": "drug-prednisone",
          "stgIndId": "ind-prednisone-croup",
          "notes": "Avoid steroids in patients with measles or herpes infection.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Anaemia, haemolytic / Pericardial Effusion, Takayasu arteritis",
          "route": "oral",
          "doseText": "2 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 2,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 60,
            "unit": "mg",
            "per": "day",
            "text": "Max 60 mg/day adult ceiling"
          },
          "ref": "SA STG Sec 3.2, 4.7, 12.5",
          "stgSection": "3.2",
          "notes": "Prednisone, oral, 2 mg/kg/day until a satisfactory response is obtained",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Immune thrombocytopaenic purpura (ITP) / Special considerations in HIV infected children, Thrombocytopaenia",
          "route": "oral",
          "doseText": "4 mg/kg/dose",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 4,
          "doseMax": 4,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 60,
            "unit": "mg",
            "per": "dose",
            "text": "Max 60 mg/day adult ceiling"
          },
          "ref": "SA STG Sec 3.9, 3.13, 3.13.1",
          "stgSection": "3.9",
          "notes": "Prednisone, oral, 4 mg/kg/dose as a single daily dose for 4 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Psoriasis / Juvenile idiopathic arthritis (JIA), Pneumonia in HIV exposed or infected children, Asthma attack, acute (+1 STG indications)",
          "route": "oral",
          "doseText": "1–2 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 60,
            "unit": "mg",
            "per": "dose",
            "text": "Max 60 mg/day adult ceiling"
          },
          "ref": "SA STG Sec 5.3.6, 12.2, 15.1.1.3, 15.4.1, 25.3",
          "stgSection": "5.3.6",
          "notes": "Prednisone, oral, 1–2 mg/kg as a single daily dose for 7 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Schistosomiasis (Bilharzia)",
          "route": "oral",
          "doseText": "0.5–1 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 60,
            "unit": "mg",
            "per": "dose",
            "text": "Max 60 mg/day adult ceiling"
          },
          "ref": "SA STG Sec 8.5, p. 8.4",
          "stgSection": "8.5",
          "notes": "Prednisone, oral, 0.5–1 mg/kg daily for 5 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Immune reconstitution inflammatory syndrome (IRIS)",
          "route": "oral",
          "doseText": "1.5 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1.5,
          "doseMax": 1.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 60,
            "unit": "mg",
            "per": "dose",
            "text": "Max 60 mg/day adult ceiling"
          },
          "ref": "SA STG Sec 9.3, p. 9.37",
          "stgSection": "9.3",
          "notes": "Prednisone, oral, 1.5 mg/kg daily for 2 weeks, followed by 0.75 mg/kg daily for 2 weeks",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Systemic lupus erythematosus",
          "route": "oral",
          "doseText": "2 mg/kg/day",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 2,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 60,
            "unit": "mg",
            "per": "day",
            "text": "Max 60 mg/day adult ceiling"
          },
          "ref": "SA STG Sec 12.4, p. 12.9",
          "stgSection": "12.4",
          "notes": "Prednisone, oral 2 mg/kg/day; maximum daily dose 60 mg",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Duchenne muscular dystrophy (DMD)",
          "route": "oral",
          "doseText": "0.75 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.75,
          "doseMax": 0.75,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 60,
            "unit": "mg",
            "per": "dose",
            "text": "Max 60 mg/day adult ceiling"
          },
          "ref": "SA STG Sec 13.7.3, p. 13.41",
          "stgSection": "13.7.3",
          "notes": "Prednisone, oral, 0.75 mg/kg daily",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Asthma / Anti-inflammatory",
          "route": "PO",
          "doseText": "0.5–2.0 mg/kg/day",
          "frequency": "Once daily or divided",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "Max 60 mg/day",
          "maxDaily": "",
          "maxObj": {
            "val": 60,
            "unit": "mg",
            "per": "day",
            "text": "Max 60 mg/day"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0.5–2 mg/kg PO daily",
          "verified": true
        },
        {
          "source": "NEURO_CLINIC",
          "indication": "Infantile Spasms — High-Dose Protocol (Epilepsy Clinic Table)",
          "route": "PO (Prednisolone has better CNS penetration)",
          "doseText": "2 mg/kg/dose Q6H (max 15 mg/dose or 60 mg/24h) × 14 days, then wean q3d (TDS → BD → Daily → 10 mg → 5 mg → stop)",
          "frequency": "Q6H × 14 days then wean q3d",
          "dosesPerDay": 4,
          "duration": "14 days full dose + 15-day wean",
          "doseMin": 2,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "15 mg",
          "maxDaily": "60 mg/day",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 4)",
          "notes": "ALL patients get Omeprazole (Losec) + Vitamin D 800 IU daily! Monitor BP & blood glucose (adrenal suppression, HTN, hyperglycaemia). If severe reflux → 6 mg/kg/day TDS. Repeat EEG after 1 week — if hypsarrhythmia persists, add Vigabatrin.",
          "maxObj": {
            "val": 15,
            "unit": "mg",
            "per": "dose",
            "text": "Max 15 mg/dose (60 mg/day)"
          },
          "verified": true
        }
      ],
      "brands": "Prednisone Tab 5 mg / Aspelone Prednisolone Syrup 3 mg/mL",
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Acute Asthma Exacerbation (Mild, Moderate, Severe): 1–2 mg/kg immediately, then 2 mg/kg once daily (Oral, Once daily (× 3–5 days)) • Acute Viral Croup (LTB — Grade 1–4): 2 mg/kg as a single dose (Oral, STAT (single dose))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Asthma / Anti-inflammatory: 0.5–2.0 mg/kg/day (PO, Once daily or divided)"
            },
            {
              "source": "NEURO_CLINIC",
              "sourceLabel": "Epilepsy & Neurodev Clinic (KPC)",
              "summary": "Infantile Spasms — High-Dose Protocol (Epilepsy Clinic Table): 2 mg/kg/dose Q6H (max 15 mg/dose or 60 mg/24h) × 14 days, then wean q3d (TDS → BD → Daily → 10 mg → 5 mg → stop) (PO (Prednisolone has better CNS penetration), Q6H × 14 days then wean q3d)"
            }
          ],
          "rationale": "SA STG uses 1–2 mg/kg OD (max 40–60 mg) for asthma/croup/vasculitis; Epilepsy Clinic uses high-dose 2 mg/kg/dose Q6H (max 15 mg/dose / 60 mg/day) × 14 days for Infantile Spasms (with mandatory Omeprazole + Vit D)."
        }
      ],
      "verified": true
    },
    {
      "id": "f-procaine-penicillin",
      "name": "Procaine penicillin",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Syphilis, early congenital",
          "route": "IM",
          "doseText": "50 000 IU/kg/dose",
          "frequency": "Once daily (IM only)",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 50000,
          "doseMax": 50000,
          "unit": "IU",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 1200000,
            "unit": "IU",
            "per": "dose",
            "text": "Max 1.2 MU/day IM"
          },
          "ref": "SA STG Sec 19.5.4, p. 19.39",
          "stgSection": "19.5.4",
          "notes": "Procaine penicillin, IM, 50 000 units/kg daily for 10 days (not for IV use)",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-promethazine",
      "name": "Promethazine",
      "category": "Respiratory & Asthma",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Anaphylaxis (Adjunctive IV/IM)",
          "route": "IV or IM",
          "doseText": "0.25–0.5 mg/kg/dose",
          "frequency": "Q8H (children ≥ 2 yrs ONLY)",
          "dosesPerDay": 3,
          "duration": "Acute adjunctive use",
          "doseMin": 0.25,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Not explicitly stated in STG 1.1.3",
          "maxDaily": "Not explicitly stated in STG 1.1.3",
          "maxObj": {
            "val": 25,
            "unit": "mg",
            "per": "dose",
            "text": "Max 25 mg/dose"
          },
          "ref": "SA STG Sec 1.1.3, p. 1.6",
          "stgSection": "1.1.3",
          "stgDrugId": "drug-promethazine",
          "stgIndId": "ind-promethazine-anaphylaxis",
          "notes": "STRICTLY CONTRAINDICATED in children < 2 years old (risk of fatal respiratory depression).",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Anaphylaxis/Anaphylactic Reactions",
          "route": "IV",
          "doseText": "0.25–0.5 mg/kg/dose",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.25,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 1.1.3, p. 1.5",
          "stgSection": "1.1.3",
          "notes": "Promethazine, IV/IM, 0.25–0.5 mg/kg/dose",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Drug reactions",
          "route": "IV",
          "doseText": "0.1 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 5.3.1, p. 5.7",
          "stgSection": "5.3.1",
          "notes": "Promethazine, IV, 0.1 mg/kg/dose 8–12 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Delayed hypersensitivity reactions",
          "route": "IM",
          "doseText": "0.5 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 25.3, p. 25.3",
          "stgSection": "25.3",
          "notes": "Promethazine, IM, 0.5 mg/kg immediately, followed by above oral therapy",
          "verified": false
        }
      ],
      "safetyWarning": "STRICTLY CONTRAINDICATED in children < 2 years (risk of fatal respiratory depression, SA STG Sec 1.1.3).",
      "verified": false
    },
    {
      "id": "f-propofol",
      "name": "Propofol",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Induction of anaesthesia",
          "route": "IV",
          "doseText": "3.5 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 3.5,
          "doseMax": 3.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.2.2, p. 22.6",
          "stgSection": "22.1.2.2",
          "notes": "Propofol, IV, titrate up to 3.5 mg/kg",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Maintenance of anaesthesia",
          "route": "IV",
          "doseText": "7.5–15 mg/kg/hr",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 7.5,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_kg_hr",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.2.3, p. 22.9",
          "stgSection": "22.1.2.3",
          "notes": "Propofol, IVI, 7.5–15 mg/kg/hr",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Post operative care",
          "route": "IV",
          "doseText": "1–2 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.3, p. 22.12",
          "stgSection": "22.1.3",
          "notes": "Propofol, IV, 1–2 mg/kg",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Induction / Status Epilepticus Bolus",
          "route": "IV",
          "doseText": "1–2 mg/kg/dose",
          "frequency": "IV Bolus",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Follow with infusion; NB: Propofol Infusion Syndrome (PRIS) risk in children!",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Short-Term PICU Sedation Infusion",
          "route": "IV Infusion",
          "doseText": "25–60 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 25,
          "doseMax": 60,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "NB: PRIS risk — avoid prolonged high-dose infusion in paediatrics",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Induction of anaesthesia: 3.5 mg/kg (IV, See STG schedule) • Maintenance of anaesthesia: 7.5–15 mg/kg/hr (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Induction / Status Epilepticus Bolus: 1–2 mg/kg/dose (IV, IV Bolus) • Short-Term PICU Sedation Infusion: 25–60 mcg/kg/min (IV Infusion, Continuous IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-propranolol",
      "name": "Propranolol",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Portal hypertension / Bleeding oesophageal varices",
          "route": "oral",
          "doseText": "2 mg/kg",
          "frequency": "Q8H (3 divided doses)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 2,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 160,
            "unit": "mg",
            "per": "day",
            "text": "Max 160 mg/day"
          },
          "ref": "SA STG Sec 2.3.3, 2.3.3.1",
          "stgSection": "2.3.3",
          "notes": "Propranolol, oral, 2 mg/kg daily in 3 divided doses",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Congenital heart disease (CHD) / Tetrology of Fallot",
          "route": "oral",
          "doseText": "0.5–1 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.2, 4.2.2",
          "stgSection": "4.2",
          "notes": "Propranolol, oral, 0.5–1 mg/kg/dose 6 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Hypertension, chronic",
          "route": "oral",
          "doseText": "0.25–1 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.25,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.11.2, p. 4.36",
          "stgSection": "4.11.2",
          "notes": "Propranolol, oral, 0.25–1 mg/kg/dose 8–12 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Hyperthyroidism, Graves disease",
          "route": "oral",
          "doseText": "0.2–0.5 mg/kg",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 0.2,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 7.14, p. 7.39",
          "stgSection": "7.14",
          "notes": "Propranolol, oral, 0.2–0.5 mg/kg 6–12 hourly",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Headaches",
          "route": "oral",
          "doseText": "0.5–3 mg/kg/day",
          "frequency": "Q8–12H (2–3 divided doses)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.5,
          "doseMax": 3,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 120,
            "unit": "mg",
            "per": "day",
            "text": "Max 120 mg/day"
          },
          "ref": "SA STG Sec 13.5, p. 13.33",
          "stgSection": "13.5",
          "notes": "Propranolol, oral, 0.5–3 mg/kg/day in 2–3 divided doses",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Arrhythmia / TOF Spells (Oral)",
          "route": "PO",
          "doseText": "0.2–0.5 mg/kg/dose",
          "frequency": "Q6–12H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 0.2,
          "doseMax": 0.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "IV: 0.01–0.2 mg/kg IV over 10 min (max 5 mg)",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Portal hypertension / Bleeding oesophageal varices: 2 mg/kg (oral, Once daily / Stat) • Congenital heart disease (CHD) / Tetrology of Fallot: 0.5–1 mg/kg/dose (oral, Q6H (every 6 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Arrhythmia / TOF Spells (Oral): 0.2–0.5 mg/kg/dose (PO, Q6–12H)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-prostaglandin-e1-pge1",
      "name": "Prostaglandin E1 (PGE1)",
      "category": "Neonatology (PMA/PNA-Stratified)",
      "sources": [
        "BARA_PICU",
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Duct-Dependent Congenital Heart Disease",
          "route": "IV Infusion",
          "doseText": "0.01–0.06 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.01,
          "doseMax": 0.06,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Watch for apnoea — prepare for intubation if high dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Neonatal Duct-Dependent CHD (PGE1 / Alprostadil Continuous IV Infusion)",
          "route": "IV Infusion",
          "doseText": "0.01–0.05 mcg/kg/min continuous IV infusion (start 0.01–0.02 if stable; up to 0.1 mcg/kg/min to reopen closed duct)",
          "frequency": "Continuous IV infusion",
          "dosesPerDay": 1,
          "duration": "Until surgical/catheter intervention",
          "doseMin": 0.01,
          "doseMax": 0.05,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "0.1 mcg/kg/min",
          "maxDaily": "Titrate to lowest effective dose maintaining SpO2 / systemic perfusion",
          "maxObj": null,
          "ref": "SA STG Sec 19.4.2 & CHBAH Neonatal Protocols",
          "stgSection": "19.4.2",
          "notes": "HIGH-ALERT APNOEA RISK: Have intubation equipment at bedside (especially >0.05 mcg/kg/min or during inter-hospital transport). Also causes hypotension, fever, flushing.",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-pyrazinamide",
      "name": "Pyrazinamide",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Miliary tuberculosis in children",
          "route": "oral",
          "doseText": "40 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 40,
          "doseMax": 40,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2000 mg/day (SA TB Guidelines)"
          },
          "ref": "SA STG Sec 10.3, p. 10.11",
          "stgSection": "10.3",
          "notes": "Pyrazinamide, oral, 40 mg/kg as a single daily dose",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Tuberculosis (Bara PICU)",
          "route": "PO",
          "doseText": "20–40 mg/kg/day",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 40,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2000 mg/day (SA TB Guidelines)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "20–40 mg/kg PO daily",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Miliary tuberculosis in children: 40 mg/kg (oral, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Tuberculosis (Bara PICU): 20–40 mg/kg/day (PO, Once daily)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-pyridostigmine",
      "name": "Pyridostigmine",
      "category": "Neurology & Epilepsy",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Myasthenia gravis",
          "route": "oral",
          "doseText": "1–5 mg/kg/day",
          "frequency": "Q4–6H (4–6 divided doses)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 1,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 360,
            "unit": "mg",
            "per": "day",
            "text": "Max 360 mg/day (paediatric ceiling)"
          },
          "ref": "SA STG Sec 13.7.2, p. 13.40",
          "stgSection": "13.7.2",
          "notes": "Pyridostigmine, oral, 1–5 mg/kg/day in 4–6 divided doses",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-pyridoxine",
      "name": "Pyridoxine",
      "category": "Neurology & Epilepsy",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Seizures, neonatal",
          "route": "IV",
          "doseText": "20 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 19.6.2, p. 19.48",
          "stgSection": "19.6.2",
          "notes": "Pyridoxine, IV/IM, 20 mg/kg",
          "verified": false
        }
      ],
      "verified": false
    },
    {
      "id": "f-quinine",
      "name": "Quinine",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "Malaria",
          "route": "oral",
          "doseText": "10 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.9, p. 8.12",
          "stgSection": "8.9",
          "notes": "Quinine, oral, 10 mg/kg/dose 8 hourly for 7–10 days",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Plasmodium Falciparum malaria, severe, complicated",
          "route": "oral",
          "doseText": "10 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.9.2, p. 8.14",
          "stgSection": "8.9.2",
          "notes": "Quinine, oral, 10 mg/kg/dose 8 hourly to complete 7–10 day course",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Severe Malaria Loading (Bara PICU)",
          "route": "IV",
          "doseText": "20 mg/kg/dose",
          "frequency": "Load over 4h; Maint 10 mg/kg Q8H over 4h",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA. Monitor blood glucose & ECG QTc",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Malaria: 10 mg/kg/dose (oral, Q8H (every 8 hours)) • Plasmodium Falciparum malaria, severe, complicated: 10 mg/kg/dose (oral, Q8H (every 8 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Severe Malaria Loading (Bara PICU): 20 mg/kg/dose (IV, Load over 4h; Maint 10 mg/kg Q8H over 4h)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-ranitidine",
      "name": "Ranitidine",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "H2 Antagonist (Oral)",
          "route": "PO",
          "doseText": "2–4 mg/kg/dose",
          "frequency": "Q12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 2,
          "doseMax": 4,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "IV: 5–10 mg/kg/day divided Q12H",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-sam-resomal",
      "name": "ReSoMal (Rehydration Solution for Severe Acute Malnutrition)",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "brands": "ReSoMal (Na 45 mmol/L, K 40 mmol/L, Mg 3 mmol/L)",
      "safetyWarning": "NEVER use standard ORS in SAM (excess sodium causes fluid overload/heart failure) UNLESS child has profuse watery cholera diarrhoea. NEVER use IV fluids in SAM unless true hypovolaemic shock (lethargy + cold hands + CRT >3s + weak fast pulse), where max is 10–15 mL/kg over 1 hour (SA STG Sec 2.4.1).",
      "indications": [
        {
          "source": "STG",
          "indication": "SAM Dehydration (Without Shock) — Initial 2 Hours",
          "route": "PO / NGT",
          "doseText": "5 mL/kg every 30 minutes for 2 hours (total 20 mL/kg over 2h)",
          "frequency": "Every 30 min × 4 doses (2h), then 5–10 mL/kg/hr alternating with F-75 up to 10h",
          "dosesPerDay": 4,
          "duration": "Initial 2 hours (then alternate hourly with F-75)",
          "doseMin": 5,
          "doseMax": 5,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "5 mL/kg per 30-min aliquot",
          "maxDaily": "Max 70–100 mL/kg over 10–12 hours",
          "maxObj": {
            "val": 5,
            "unit": "mL",
            "per": "kg_dose",
            "text": "Max 5 mL/kg q30min × 2h"
          },
          "ref": "SA Paediatric Hospital Level STG Sec 2.4.1 (WHO/SA 10-Step SAM Protocol)",
          "stgSection": "2.4.1",
          "notes": "Stop ReSoMal immediately if RR increases by ≥5/min AND HR increases by ≥25/min, or if jugular veins engorge / oedema worsens / liver enlarges.",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-rhz-rifampicin-isoniazid-pyrazinamide-75-50-150-mg",
      "name": "RHZ (Rifampicin / Isoniazid / Pyrazinamide 75/50/150 mg)",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Paediatric Tuberculosis — 2-Month Intensive Phase (Weight-Band Table)",
          "route": "Oral (dispersible tablet or freshly dispersed 4 mL solution)",
          "doseText": "Weight-band dosing: 2–2.9 kg: ½ tab (2 mL) | 3–3.9 kg: ¾ tab (3 mL) | 4–7.9 kg: 1 tab (4 mL) | 8–11.9 kg: 2 tabs (8 mL) | 12–15.9 kg: 3 tabs (12 mL) | 16–24.9 kg: 4 tabs (16 mL)",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "2 months intensive phase (followed by RH 75/50 mg for 4–7 months continuation phase)",
          "doseMin": null,
          "doseMax": null,
          "unit": "tablets",
          "basis": "fixed",
          "maxSingle": "4 tablets (16 mL) for 16–24.9 kg band",
          "maxDaily": "Once daily per weight band",
          "maxObj": null,
          "ref": "SA STG Sec 10.2, p. 10.9",
          "stgSection": "10.2",
          "stgDrugId": "drug-tb-rhz",
          "stgIndId": "ind-rhz-intensive",
          "notes": "Adjust weight band as child grows; monitor for hepatotoxicity and HIV/ART interactions.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Paediatric Non-Severe DS-TB — 4-Month Regimen (2m RHZ + 2m RH, 2024 SA TB Guidelines)",
          "route": "PO",
          "doseText": "Intensive 2m RHZ (75/50/150) + Continuation 2m RH (75/50): 4–7.9 kg: 1 tab | 8–11.9 kg: 2 tabs | 12–15.9 kg: 3 tabs | 16–24.9 kg: 4 tabs OD",
          "frequency": "Once daily (4 months total if non-severe)",
          "dosesPerDay": 1,
          "duration": "4 months (non-severe) vs 6 months (severe: 2m RHZE + 4m RH)",
          "doseMin": null,
          "doseMax": null,
          "unit": "tablets",
          "basis": "fixed",
          "maxSingle": "Per 2024 SA NDoH Paediatric TB weight-band chart",
          "maxDaily": "Once daily",
          "maxObj": null,
          "ref": "SA NDoH Paediatric TB Guidelines (2024) & SA STG Sec 10.2.1",
          "stgSection": "10.2.1",
          "notes": "Eligibility for 4-month regimen (SHINE trial / SA 2024): Age 3 months to <16 years, smear/Xpert-negative (or trace/very low), non-severe intrathoracic lymph node or single-lobe non-cavitary PTB without airway compression. Severe PTB, cavitation, miliary TB, or children ≥25 kg receive 6 months (2m RHZE + 4m RH).",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-rifampicin",
      "name": "Rifampicin",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "H. influenzae Close Contact Prophylaxis (< 5 Years)",
          "route": "Oral",
          "doseText": "20 mg/kg/dose once daily (neonates: 10 mg/kg/dose once daily)",
          "frequency": "Once daily (× 4 days)",
          "dosesPerDay": 1,
          "duration": "4 days",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "600 mg",
          "maxDaily": "600 mg/day",
          "maxObj": {
            "val": 600,
            "unit": "mg",
            "per": "day",
            "text": "Max 600 mg/day (SA TB/STG Guidelines)"
          },
          "ref": "SA STG Sec 8.11, p. 8.22",
          "stgSection": "8.11",
          "stgDrugId": "drug-rifampicin",
          "stgIndId": "ind-rif-hib-proph",
          "notes": "Exclude active TB before using rifampicin monotherapy; review CYP450/ART drug interactions.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Mycobacterium avium complex (MAC) infection",
          "route": "oral",
          "doseText": "10–20 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 10,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 600,
            "unit": "mg",
            "per": "day",
            "text": "Max 600 mg/day (SA TB/STG Guidelines)"
          },
          "ref": "SA STG Sec 8.15, p. 8.28",
          "stgSection": "8.15",
          "notes": "Rifampicin, oral, 10–20 mg/kg once daily",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Miliary tuberculosis in children",
          "route": "oral",
          "doseText": "20 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 600,
            "unit": "mg",
            "per": "day",
            "text": "Max 600 mg/day (SA TB/STG Guidelines)"
          },
          "ref": "SA STG Sec 10.3, p. 10.11",
          "stgSection": "10.3",
          "notes": "Rifampicin, oral, 20 mg/kg as a single daily dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "TB Preventive therapy (TPT) for TB exposure/infection",
          "route": "oral",
          "doseText": "15 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 600,
            "unit": "mg",
            "per": "day",
            "text": "Max 600 mg/day (SA TB/STG Guidelines)"
          },
          "ref": "SA STG Sec 10.5, p. 10.18",
          "stgSection": "10.5",
          "notes": "Rifampicin, oral, 15 mg/kg daily for 4 months",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Tuberculosis / Meningitis (Bara PICU)",
          "route": "IV / PO",
          "doseText": "10 mg/kg/dose",
          "frequency": "Q8H (or 10–20 mg/kg daily)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 600 mg",
          "maxDaily": "",
          "maxObj": {
            "val": 600,
            "unit": "mg",
            "per": "day",
            "text": "Max 600 mg/day (SA TB/STG Guidelines)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "10 mg/kg IV/PO Q8H per Bara card",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "H. influenzae Close Contact Prophylaxis (< 5 Years): 20 mg/kg/dose once daily (neonates: 10 mg/kg/dose once daily) (Oral, Once daily (× 4 days)) • Mycobacterium avium complex (MAC) infection: 10–20 mg/kg (oral, Once daily / Stat)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Tuberculosis / Meningitis (Bara PICU): 10 mg/kg/dose (IV / PO, Q8H (or 10–20 mg/kg daily))"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-risperidone",
      "name": "Risperidone",
      "category": "Child Psychiatry & Neurodevelopment",
      "sources": [
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "NEURO_CLINIC",
          "indication": "Disruptive Behavioural Disorders / Conduct Disorders / Poor Sleep (Epilepsy & Neurodev Clinic)",
          "route": "PO (Nocte or Q12H)",
          "doseText": "Day 1–2: 0.01 mg/kg OD → Day 3–7: 0.02 mg/kg OD → Day 8–14: 0.04 mg/kg OD → Maint 0.02–0.06 mg/kg/day",
          "frequency": "Daily (nocte) or Q12H",
          "dosesPerDay": 1,
          "duration": "Monitor BMI, BP, HGT every visit",
          "doseMin": 0.02,
          "doseMax": 0.06,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "0.06 mg/kg/day (see 10–60 kg drops/mL table below)",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, pp. 6 & 9)",
          "notes": "Interacts with ARVs & TB Rx! Check weight/BMI, BP, HGT at every visit if ↑BMI. SE: weight gain, EPS (dystonia, tardive dyskinesia), paradoxical agitation/mania, sedation. See full 10–60 kg mL & drops table below.",
          "verified": true
        }
      ],
      "brands": "Risperdal (Tabs 0.5/1/2 mg, Syrup 1 mg/1 mL)",
      "verified": true
    },
    {
      "id": "f-rocuronium",
      "name": "Rocuronium Bromide",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Induction of anaesthesia",
          "route": "IV",
          "doseText": "0.3–1 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.3,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.2.2, p. 22.6",
          "stgSection": "22.1.2.2",
          "notes": "Rocuronium bromide, IV, 0.3–1 mg/kg",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "RSI Intubation",
          "route": "IV",
          "doseText": "0.6–1.2 mg/kg/dose",
          "frequency": "STAT IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.6,
          "doseMax": 1.2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Maintenance: 0.15 mg/kg IV",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Induction of anaesthesia: 0.3–1 mg/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "RSI Intubation: 0.6–1.2 mg/kg/dose (IV, STAT IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-salbutamol",
      "name": "Salbutamol",
      "category": "Respiratory & Asthma",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Acute Asthma Exacerbation (Nebulised Solution)",
          "route": "Nebulised with oxygen (5 L/min)",
          "doseText": "0.15–0.3 mg/kg/dose nebulised at 20-minute intervals for 3 doses",
          "frequency": "q20min × 3 doses, then Q1–4H PRN",
          "dosesPerDay": 6,
          "duration": "Acute exacerbation escalation",
          "doseMin": 0.15,
          "doseMax": 0.3,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "5 mg per dose",
          "maxDaily": "Reassess response after 3 doses; escalate to Step 3/4 if non-responder",
          "maxObj": {
            "val": 5,
            "unit": "mg",
            "per": "dose",
            "text": "Max 5 mg/dose nebulised"
          },
          "ref": "SA STG Sec 15.4.1, p. 15.20–15.22",
          "stgSection": "15.4.1",
          "stgDrugId": "drug-salbutamol",
          "stgIndId": "ind-salbutamol-neb",
          "notes": "Monitor for tachycardia, tremor, hypokalaemia.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Refractory Severe Acute Asthma (IV Bolus — Step 3/4)",
          "route": "IV bolus over 10 minutes (specialist consultation)",
          "doseText": "15 mcg/kg as a single IV bolus over 10 minutes",
          "frequency": "Single loading bolus (if ICU infusion needed: 1 mcg/kg/min, max 5 mcg/kg/min)",
          "dosesPerDay": 1,
          "duration": "Acute ICU rescue",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "Max 250 mcg single IV bolus",
          "maxDaily": "Max infusion rate 5 mcg/kg/min",
          "maxObj": {
            "val": 250,
            "unit": "mcg",
            "per": "dose",
            "text": "Max 250 mcg IV bolus"
          },
          "ref": "SA STG Sec 15.4.1, p. 15.22",
          "stgSection": "15.4.1",
          "stgDrugId": "drug-salbutamol",
          "stgIndId": "ind-salbutamol-iv",
          "notes": "Do NOT repeat loading dose if stat IV dose already given.",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Status Asthmaticus IV Loading",
          "route": "IV",
          "doseText": "10 mcg/kg/dose",
          "frequency": "Over 10 min",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mcg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 250,
            "unit": "mcg",
            "per": "dose",
            "text": "Max 250 mcg IV loading bolus"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Follow with 1–5 mcg/kg/min IV infusion. Hyperkalaemia: 4 mcg/kg IV over 20 min",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Status Asthmaticus IV Maintenance",
          "route": "IV Infusion",
          "doseText": "1–5 mcg/kg/min",
          "frequency": "Continuous IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 5,
          "unit": "mcg",
          "basis": "per_kg_min",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Monitor HR, K+ and lactate",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Acute Asthma Exacerbation (Nebulised Solution): 0.15–0.3 mg/kg/dose nebulised at 20-minute intervals for 3 doses (Nebulised with oxygen (5 L/min), q20min × 3 doses, then Q1–4H PRN) • Refractory Severe Acute Asthma (IV Bolus — Step 3/4): 15 mcg/kg as a single IV bolus over 10 minutes (IV bolus over 10 minutes (specialist consultation), Single loading bolus (if ICU infusion needed: 1 mcg/kg/min, max 5 mcg/kg/min))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Status Asthmaticus IV Loading: 10 mcg/kg/dose (IV, Over 10 min) • Status Asthmaticus IV Maintenance: 1–5 mcg/kg/min (IV Infusion, Continuous IV)"
            }
          ],
          "rationale": "SA STG Sec 15.4.1 uses 15 mcg/kg IV bolus over 10 min (max 250 mcg) for refractory severe asthma; CHBAH Bara PICU lists 10 mcg/kg IV load followed by 0.5–5 mcg/kg/min infusion under continuous ICU monitoring."
        }
      ],
      "verified": true
    },
    {
      "id": "f-sam-f75-f100-rutf",
      "name": "SAM Nutritional Feeds (F-75 / F-100 / RUTF — WHO/SA 10-Step)",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "brands": "F-75 (75 kcal/100 mL) | F-100 (100 kcal/100 mL) | RUTF (PlumpyNut 500 kcal/sachet)",
      "safetyWarning": "REFEEDING SYNDROME ALERT (SA STG Sec 2.4.1): NEVER start on F-100 or give iron during the Stabilisation Phase (Step 1–7). Use F-75 first! In severe oedema (+++), restrict F-75 to 100 mL/kg/day (not 130 mL/kg/day) to prevent heart failure.",
      "indications": [
        {
          "source": "STG",
          "indication": "SAM Stabilisation Phase (No/Mild–Mod Oedema) — F-75 Formula",
          "route": "PO / NGT",
          "doseText": "130 mL/kg/day (100 kcal/kg/day) divided 2–3 hourly (8–12 feeds/24h)",
          "frequency": "Q3H (8 feeds/day; Q2H initially if hypoglycaemic)",
          "dosesPerDay": 8,
          "duration": "Until appetite returns, oedema resolves & medical complications stabilise",
          "doseMin": 130,
          "doseMax": 130,
          "unit": "mL",
          "basis": "per_day",
          "maxSingle": "Per SAM weight table",
          "maxDaily": "130 mL/kg/day (use 100 mL/kg/day if +++ severe oedema)",
          "maxObj": null,
          "ref": "SA Paediatric Hospital Level STG Sec 2.4.1 (WHO/SA 10-Step SAM Protocol)",
          "stgSection": "2.4.1",
          "notes": "Give F-75 (low protein 0.9 g/100 mL, low Na+). Routine empirical antibiotics (Ampicillin + Gentamicin or Amoxicillin if uncomplicated), Vitamin A (if eye signs/measles), Folic acid 5 mg day 1 then 1 mg OD, Zinc/K+/Mg2+ (CMV). Hold iron until Rehabilitation Phase!",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "SAM Stabilisation Phase (Severe +++ Oedema) — Restricted F-75",
          "route": "PO / NGT",
          "doseText": "100 mL/kg/day divided Q3H (8 feeds/day)",
          "frequency": "Q3H (8 feeds/day)",
          "dosesPerDay": 8,
          "duration": "Until oedema improves to ++ or less",
          "doseMin": 100,
          "doseMax": 100,
          "unit": "mL",
          "basis": "per_day",
          "maxSingle": "12.5 mL/kg per 3-hourly feed",
          "maxDaily": "100 mL/kg/day",
          "maxObj": null,
          "ref": "SA Paediatric Hospital Level STG Sec 2.4.1",
          "stgSection": "2.4.1",
          "notes": "Do NOT give furosemide for kwashiorkor oedema (causes fatal intravascular depletion). Oedema mobilises as sodium pump recovers on F-75 + potassium/magnesium.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "SAM Rehabilitation Phase (Catch-Up Growth) — F-100 / RUTF",
          "route": "PO",
          "doseText": "150–200 mL/kg/day of F-100 (150–200 kcal/kg/day) OR RUTF 175–200 kcal/kg/day",
          "frequency": "Q4H (6 feeds/day)",
          "dosesPerDay": 6,
          "duration": "Until WHZ ≥ -2 and MUAC ≥ 12.5 cm without oedema",
          "doseMin": 150,
          "doseMax": 200,
          "unit": "mL",
          "basis": "per_day",
          "maxSingle": "Transition over 48h from F-75 to F-100 at same volume first",
          "maxDaily": "200 mL/kg/day F-100",
          "maxObj": null,
          "ref": "SA Paediatric Hospital Level STG Sec 2.4.1",
          "stgSection": "2.4.1",
          "notes": "Start elemental iron 3 mg/kg/day ONLY after child is gaining weight in Rehabilitation Phase (week 2). Watch for ↑RR ≥5/min or ↑HR ≥25/min during transition (fluid overload).",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-sodium-bicarbonate",
      "name": "Sodium Bicarbonate (8.5% / 4.2%)",
      "category": "Resuscitation & APLS Emergencies",
      "sources": [
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Resuscitation / Severe Metabolic Acidosis",
          "route": "IV (diluted)",
          "doseText": "1–2 mmol/kg/dose",
          "frequency": "Slow IV diluted",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mmol",
          "basis": "per_dose",
          "maxSingle": "Max 8 mEq/kg/day",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "1 mEq = 1 mL of 8.5% NaHCO3; dilute 1:1 in sterile water",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Hyperkalaemia with Acidosis (pH <7.34) (APLS 7e)",
          "route": "IV",
          "doseText": "1–2 mmol/kg IV",
          "frequency": "STAT, then repeat serum K+",
          "dosesPerDay": 1,
          "duration": "Acute hyperkalaemia with acidosis",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mmol",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "ref": "APLS 7th Edition (2023) — Hyperkalaemia",
          "notes": "Check blood pH first: if pH >7.35 use Glucose 10% 5 mL/kg + Insulin 0.05 U/kg/h instead.",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Resuscitation / Severe Metabolic Acidosis: 1–2 mmol/kg/dose (IV (diluted), Slow IV diluted)"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "Hyperkalaemia with Acidosis (pH <7.34) (APLS 7e): 1–2 mmol/kg IV (IV, STAT, then repeat serum K+)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-sodium-chloride-0-9-ringer-s-lactate",
      "name": "Sodium Chloride 0.9% / Ringer's Lactate",
      "category": "Resuscitation & APLS Emergencies",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Tricyclic antidepressant poisoning",
          "route": "IV",
          "doseText": "20 mL/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mL",
            "per": "dose",
            "text": "Max 1000 mL single bolus"
          },
          "ref": "SA STG Sec 18.1.3, p. 18.7",
          "stgSection": "18.1.3",
          "notes": "Ringer's Lactate or 0.9% NaCl IV bolus, 20 mL/kg (max 1000 mL single bolus).",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Hypovolaemic Shock (Non-Malnourished Child)",
          "route": "IV / IO rapid bolus",
          "doseText": "20 mL/kg rapidly; reassess every 15 min; max 40 mL/kg before ICU/inotropes",
          "frequency": "Repeat bolus if shock persists (up to 40 mL/kg total)",
          "dosesPerDay": 1,
          "duration": "Acute resuscitation",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "20 mL/kg per bolus",
          "maxDaily": "40 mL/kg before ICU transfer and inotropes",
          "maxObj": {
            "val": 1000,
            "unit": "mL",
            "per": "dose",
            "text": "Max 1000 mL single bolus (max 40 mL/kg before ICU/inotropes)"
          },
          "ref": "SA STG Sec 1.1.8, p. 1.16",
          "stgSection": "1.1.8",
          "stgDrugId": "drug-crystalloid-shock",
          "stgIndId": "ind-fluid-hypovolaemic",
          "notes": "Severe acute malnutrition uses 10 mL/kg over 20 min; stop immediately if signs of fluid overload develop.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Septic Shock OR Shock in Severe Acute Malnutrition",
          "route": "IV / IO",
          "doseText": "10 mL/kg (rapid bolus in septic shock; administered over 20 minutes in severe malnutrition)",
          "frequency": "Review after each bolus (every 15 min); max 40 mL/kg before inotropes",
          "dosesPerDay": 1,
          "duration": "Acute resuscitation; transfer to ICU",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mL",
          "basis": "per_dose",
          "maxSingle": "10 mL/kg per bolus",
          "maxDaily": "40 mL/kg before inotropes/ICU",
          "maxObj": {
            "val": 500,
            "unit": "mL",
            "per": "dose",
            "text": "Max 500 mL single bolus (SAM: infuse over 20 min; max 15 mL/kg/hr)"
          },
          "ref": "SA STG Sec 1.1.8, p. 1.16–1.17",
          "stgSection": "1.1.8",
          "stgDrugId": "drug-crystalloid-shock",
          "stgIndId": "ind-fluid-septic-sam",
          "notes": "Monitor closely for pulmonary oedema/fluid overload (increasing RR, crepitations, hepatomegaly).",
          "verified": true
        }
      ],
      "safetyWarning": "SAM SHOCK ALERT: In Severe Acute Malnutrition (SAM), NEVER give rapid 20 mL/kg boluses — use 10 mL/kg (or 15 mL/kg over 1 hour per WHO/SA STG Sec 2.4.1) cautiously and monitor RR/HR/liver size every 10 min for fluid overload.",
      "verified": true
    },
    {
      "id": "f-sodium-valproate",
      "name": "Sodium Valproate",
      "category": "Neurology & Epilepsy",
      "sources": [
        "BARA_PICU",
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Status Epilepticus Loading",
          "route": "IV",
          "doseText": "20–40 mg/kg/dose",
          "frequency": "Over 1 hour",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 20,
          "doseMax": 40,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 2000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 2000 mg IV loading dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Infusion: 1–5 mg/kg/hr IV. Therapeutic level: 350–700 umol/L",
          "verified": true
        },
        {
          "source": "NEURO_CLINIC",
          "indication": "Broad-Spectrum Epilepsy — Maintenance (Epilepsy Clinic Table)",
          "route": "PO (Syrup/Crushable Q8H; CR Tab Q12H)",
          "doseText": "Start 20 mg/kg/day → Maint 20–30 mg/kg/day (Max 40 mg/kg/day; ICU on Meropenem may need up to 60 mg/kg/day Q6H)",
          "frequency": "Q8H (syrup/crushable) or Q12H (CR tab)",
          "dosesPerDay": 2,
          "duration": "Long-term (FBC Diff, U&E, LFT at 6 mo then annually)",
          "doseMin": 20,
          "doseMax": 30,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "600 mg BD",
          "maxDaily": "1200 mg/day (or 40 mg/kg/day — check level first)",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 1)",
          "notes": "Therapeutic level 346–693 umol/L (Toxic >1040 umol/L). Avoid <1 yr & females of childbearing age (teratogenic). Exclude liver dysfunction (LFT) <2 yrs or suspected metabolic/mitochondrial disease. Meropenem induces valproate metabolism (may need up to 60 mg/kg/day Q6H; takes 2 wks to normalise off mero). SE: weight gain, tremor, PALF, acute pancreatitis, pancytopenia.",
          "maxObj": {
            "val": 1200,
            "unit": "mg",
            "per": "day",
            "text": "Max 1200 mg/day (600 mg BD; up to 40 mg/kg/d with level)"
          },
          "verified": true
        },
        {
          "source": "NEURO_CLINIC",
          "indication": "Broad-Spectrum Epilepsy — Loading Dose (Epilepsy Clinic Table)",
          "route": "IV / PO",
          "doseText": "30 mg/kg stat",
          "frequency": "STAT",
          "dosesPerDay": 1,
          "duration": "Single loading dose",
          "doseMin": 30,
          "doseMax": 30,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "1200 mg",
          "maxDaily": "1200 mg",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 1)",
          "notes": "Exclude liver/mitochondrial disease before initiating.",
          "maxObj": {
            "val": 1200,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1200 mg oral loading dose"
          },
          "verified": true
        }
      ],
      "brands": "Epilim (CR Tab 200/300/500 mg, Syrup 200 mg/5 mL)",
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Status Epilepticus Loading: 20–40 mg/kg/dose (IV, Over 1 hour)"
            },
            {
              "source": "NEURO_CLINIC",
              "sourceLabel": "Epilepsy & Neurodev Clinic (KPC)",
              "summary": "Broad-Spectrum Epilepsy — Maintenance (Epilepsy Clinic Table): Start 20 mg/kg/day → Maint 20–30 mg/kg/day (Max 40 mg/kg/day; ICU on Meropenem may need up to 60 mg/kg/day Q6H) (PO (Syrup/Crushable Q8H; CR Tab Q12H), Q8H (syrup/crushable) or Q12H (CR tab)) • Broad-Spectrum Epilepsy — Loading Dose (Epilepsy Clinic Table): 30 mg/kg stat (IV / PO, STAT)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "safetyWarning": "Avoid in infants < 1 year (risk of fatal hepatotoxicity / undiagnosed POLG mitochondrial disease) and females of childbearing potential (high teratogenicity). Monitor LFTs & therapeutic level (346–693 umol/L).",
      "verified": true
    },
    {
      "id": "f-spironolactone",
      "name": "Spironolactone",
      "category": "Cardiology, Inotropes & Antihypertensives",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Ascites, due to portal hypertension / Myocarditis, Heart failure, maintenance therapy, Heart failure in neonates",
          "route": "oral",
          "doseText": "1–3 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 3,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 2.3.3.2, 4.5, 4.9.2, 19.4.1",
          "stgSection": "2.3.3.2",
          "notes": "Spironolactone, oral, 1–3 mg/kg as a single daily dose",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Nephrotic syndrome",
          "route": "oral",
          "doseText": "1.5–2.5 mg/kg/dose",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 1.5,
          "doseMax": 2.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 6.3, p. 6.8",
          "stgSection": "6.3",
          "notes": "Spironolactone, oral 1.5–2.5 mg/kg/dose, 12 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Weight-Banded Diuresis",
          "route": "PO",
          "doseText": "6.25–25 mg",
          "frequency": "Q12H (Q8H if >40 kg)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 6.25,
          "doseMax": 25,
          "unit": "mg",
          "basis": "fixed",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "0–10 kg: 6.25 mg Q12H | 11–20 kg: 12.5 mg Q12H | 21–40 kg: 25 mg Q12H | >40 kg: 25 mg Q8H",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Ascites, due to portal hypertension / Myocarditis, Heart failure, maintenance therapy, Heart failure in neonates: 1–3 mg/kg (oral, Once daily / Stat) • Nephrotic syndrome: 1.5–2.5 mg/kg/dose (oral, Q12H (every 12 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Weight-Banded Diuresis: 6.25–25 mg (PO, Q12H (Q8H if >40 kg))"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-sucralfate",
      "name": "Sucralfate",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Stress Ulcer Prophylaxis",
          "route": "PO",
          "doseText": "10–20 mg/kg/dose",
          "frequency": "Q6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 10,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "10–20 mg/kg Q6H PO",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-suxamethonium",
      "name": "Suxamethonium",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Induction of anaesthesia",
          "route": "IV",
          "doseText": "1–2 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.2.2, p. 22.6",
          "stgSection": "22.1.2.2",
          "notes": "Suxamethonium, IV, 1–2 mg/kg",
          "verified": false
        },
        {
          "source": "STG",
          "indication": "Post operative care",
          "route": "IV",
          "doseText": "1–2 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.3, p. 22.12",
          "stgSection": "22.1.3",
          "notes": "Suxamethonium, IV, 1–2 mg/kg",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "RSI Intubation (Children)",
          "route": "IV",
          "doseText": "1–2 mg/kg/dose",
          "frequency": "STAT IV",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Neonates: 1.5 mg/kg/dose IV | Children: 1–2 mg/kg/dose IV",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Induction of anaesthesia: 1–2 mg/kg (IV, See STG schedule) • Post operative care: 1–2 mg/kg (IV, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "RSI Intubation (Children): 1–2 mg/kg/dose (IV, STAT IV)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-tb-tbm-high-dose",
      "name": "TB Meningitis (TBM) High-Dose Regimen (RHZEth + Prednisone)",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "brands": "Rifampicin 20 + Isoniazid 20 + Pyrazinamide 40 + Ethionamide 20 mg/kg/day",
      "safetyWarning": "TBM EMERGENCY (SA STG Sec 10.4): Use 6-month INTENSIVE high-dose 4-drug regimen throughout (NO continuation step-down) PLUS Prednisone 2 mg/kg/day (max 60 mg/day) for 4 weeks, then taper over 2 weeks. Add Pyridoxine 12.5–25 mg OD.",
      "indications": [
        {
          "source": "STG",
          "indication": "Paediatric Tuberculous Meningitis (TBM) — 6-Month High-Dose 4-Drug Regimen",
          "route": "PO / NGT",
          "doseText": "Rifampicin 20 mg/kg + Isoniazid 20 mg/kg + Pyrazinamide 40 mg/kg + Ethionamide 20 mg/kg ONCE DAILY × 6 months (9 months if HIV-infected)",
          "frequency": "Once daily × 6 months (9m if HIV+)",
          "dosesPerDay": 1,
          "duration": "6 months (9 months in HIV+)",
          "doseMin": 20,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "R 600 mg | H 400 mg | Z 2000 mg | Eth 1000 mg",
          "maxDaily": "R 20 / H 20 / Z 40 / Eth 20 mg/kg/day",
          "maxObj": {
            "val": 600,
            "unit": "mg",
            "per": "day",
            "text": "Rifampicin component max 600 mg/day"
          },
          "ref": "SA NDoH Paediatric TB Guidelines (2024) & SA STG Sec 10.4",
          "stgSection": "10.4",
          "notes": "Ethionamide has superior CSF penetration compared to Ethambutol. Monitor LFTs, sodium (SIADH/CSW), and hydrocephalus (CT brain + neurosurgery consult).",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-tb-tpt-3hp-6h",
      "name": "TB Preventive Therapy (TPT: 3HP / 3RH / 6H)",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "brands": "Isoniazid + Rifapentine (3HP) | RH (3RH) | Isoniazid (6H)",
      "safetyWarning": "EXCLUDE ACTIVE TB BEFORE STARTING TPT (symptom screen + CXR where indicated). Avoid 3HP in children < 2 years (use 3RH or 6H). Check ART interactions (Rifapentine/Rifampicin with LPV/r or DTG).",
      "indications": [
        {
          "source": "STG",
          "indication": "3RH (Rifampicin/Isoniazid 75/50 mg dispersible) — Daily × 3 Months (Preferred <2 yrs & <25 kg)",
          "route": "PO",
          "doseText": "4–7.9 kg: 1 tab OD | 8–11.9 kg: 2 tabs OD | 12–15.9 kg: 3 tabs OD | 16–24.9 kg: 4 tabs OD (daily × 3 months)",
          "frequency": "Once daily × 3 months",
          "dosesPerDay": 1,
          "duration": "3 months",
          "doseMin": null,
          "doseMax": null,
          "unit": "tablets",
          "basis": "fixed",
          "maxSingle": "4 tabs (RH 75/50)",
          "maxDaily": "Per weight band",
          "maxObj": null,
          "ref": "SA NDoH TPT Guidelines (2023) & SA STG Sec 10.5",
          "stgSection": "10.5",
          "notes": "3HP (weekly INH + Rifapentine × 12 doses) is preferred for children ≥2 years and adolescents not on incompatible ART. 6H (INH 10 mg/kg OD × 6 months) is an alternative when rifamycins are contraindicated.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "6H (Isoniazid Monotherapy) — Daily × 6 Months (Alternative / Neonates / ART Interaction)",
          "route": "PO",
          "doseText": "10 mg/kg/dose (range 7–15 mg/kg) once daily × 6 months",
          "frequency": "Once daily × 6 months",
          "dosesPerDay": 1,
          "duration": "6 months",
          "doseMin": 10,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 300 mg/day",
          "maxDaily": "Max 300 mg/day",
          "maxObj": {
            "val": 300,
            "unit": "mg",
            "per": "day",
            "text": "Max 300 mg/day"
          },
          "ref": "SA NDoH TPT Guidelines (2023) & SA STG Sec 10.5",
          "stgSection": "10.5",
          "notes": "Add Pyridoxine if HIV-infected, malnourished, or adolescent. For DR-TB contact TPT: Levofloxacin 15–20 mg/kg OD × 6 months (SA 2023 RR-TB Guide).",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-teicoplanin",
      "name": "Teicoplanin",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "MRSA (Bara PICU — BSA)",
          "route": "IV (BSA)",
          "doseText": "250 mg/m²",
          "frequency": "Q12H × 3 doses, then daily",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 250,
          "doseMax": 250,
          "unit": "mg",
          "basis": "per_m2",
          "maxSingle": "Max 400 mg/dose",
          "maxDaily": "",
          "maxObj": {
            "val": 400,
            "unit": "mg",
            "per": "dose",
            "text": "Max 400 mg/dose"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Dosed on Body Surface Area (250 mg/m²)",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-thiopentone",
      "name": "Thiopentone (Thiopental)",
      "category": "Neurology & Epilepsy",
      "sources": [
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Refractory Status Epilepticus Loading",
          "route": "IV Slowly",
          "doseText": "2–5 mg/kg/dose",
          "frequency": "IV Slowly",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 2,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Infusion: 1–5 mg/kg/hr IV (watch BP closely)",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Refractory Status Epilepticus — Rapid Sequence Induction (APLS 7e)",
          "route": "IV / IO",
          "doseText": "3–5 mg/kg IV/IO",
          "frequency": "STAT for RSI",
          "dosesPerDay": 1,
          "duration": "RSI induction",
          "doseMin": 3,
          "doseMax": 5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "ref": "APLS 7th Edition (2023) — Status Epilepticus (RSI)",
          "notes": "Alternative to Ketamine for refractory status epilepticus RSI. Watch for hypotension.",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Refractory Status Epilepticus Loading: 2–5 mg/kg/dose (IV Slowly, IV Slowly)"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "Refractory Status Epilepticus — Rapid Sequence Induction (APLS 7e): 3–5 mg/kg IV/IO (IV / IO, STAT for RSI)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-tilidine-valoron-drops",
      "name": "Tilidine (Valoron Drops)",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Paediatric Analgesia (Bara Drops)",
          "route": "PO Drops",
          "doseText": "1 mg/kg/dose",
          "frequency": "Q6–8H",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 1,
          "doseMax": 1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "1 drop = 2.5 mg → Number of drops = Weight (kg) ÷ 2.5",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-tobramycin",
      "name": "Tobramycin",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Gram-Negative / CF (Bara PICU)",
          "route": "IV",
          "doseText": "7.5 mg/kg/dose",
          "frequency": "Load 7.5 mg/kg, then 5 mg/kg daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 7.5,
          "doseMax": 7.5,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA. Trough 4.2–8.4 umol/L; Peak 16.7–20.9 umol/L",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-topiramate",
      "name": "Topiramate",
      "category": "Neurology & Epilepsy",
      "sources": [
        "STG",
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Headaches",
          "route": "oral",
          "doseText": "1–3 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 1,
          "doseMax": 3,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 13.5, p. 13.33",
          "stgSection": "13.5",
          "notes": "Topiramate, oral, 1–3 mg/kg/day in 1–2 doses (specialist initiated)",
          "verified": false
        },
        {
          "source": "NEURO_CLINIC",
          "indication": "Focal Seizures (2nd Line) / Drop Attacks / Refractory Epilepsy / Hydrocephalus (Epilepsy Clinic Table)",
          "route": "PO (Swallow whole — do NOT crush/cut/dissolve)",
          "doseText": "Start 0.5–1 mg/kg nocte → Build 1–3 mg/kg/wk (max 25 mg/24h nocte) → Maint 5–10 mg/kg/day in 2 divided doses",
          "frequency": "Q12H (2 divided doses)",
          "dosesPerDay": 2,
          "duration": "Long-term",
          "doseMin": 5,
          "doseMax": 10,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "200 mg BD",
          "maxDaily": "400 mg/day",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 2)",
          "notes": "Carbonic anhydrase inhibitor (useful in hydrocephalus). Good for drop attacks & severe ID/non-verbal children. Avoid in brighter verbal kids — causes cognitive slowing & speech difficulties, ↓concentration, ↓appetite. Teratogenic (not for childbearing age).",
          "maxObj": {
            "val": 400,
            "unit": "mg",
            "per": "day",
            "text": "Max 400 mg/day (200 mg BD)"
          },
          "verified": true
        }
      ],
      "brands": "Topamax (Tabs 25/50/100 mg — DO NOT crush, cut, or dissolve)",
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Headaches: 1–3 mg/kg/day (oral, See STG schedule)"
            },
            {
              "source": "NEURO_CLINIC",
              "sourceLabel": "Epilepsy & Neurodev Clinic (KPC)",
              "summary": "Focal Seizures (2nd Line) / Drop Attacks / Refractory Epilepsy / Hydrocephalus (Epilepsy Clinic Table): Start 0.5–1 mg/kg nocte → Build 1–3 mg/kg/wk (max 25 mg/24h nocte) → Maint 5–10 mg/kg/day in 2 divided doses (PO (Swallow whole — do NOT crush/cut/dissolve), Q12H (2 divided doses))"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    },
    {
      "id": "f-tramadol",
      "name": "Tramadol",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Moderate–Severe Pain",
          "route": "IV / PO",
          "doseText": "1–2 mg/kg/dose",
          "frequency": "Q4–6H",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 1,
          "doseMax": 2,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Max 8 mg/kg/day",
          "maxDaily": "",
          "maxObj": {
            "val": 8,
            "unit": "mg",
            "per": "kg_day",
            "absMax": 400,
            "text": "Max 8 mg/kg/day (adult max 400 mg/day)"
          },
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "1–2 mg/kg Q4–6H IV/PO (max 8 mg/kg/day)",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-tranexamic-acid",
      "name": "Tranexamic acid",
      "category": "Resuscitation & APLS Emergencies",
      "sources": [
        "STG",
        "BARA_PICU",
        "APLS_7E"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Von Willebrand disease",
          "route": "oral",
          "doseText": "25 mg/kg/dose",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 25,
          "doseMax": 25,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 3.7, p. 3.19",
          "stgSection": "3.7",
          "notes": "Tranexamic acid, oral, 25 mg/kg/dose 6–8 hourly",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "Cardiac / Bleeding",
          "route": "IV Slowly",
          "doseText": "10–15 mg/kg/dose",
          "frequency": "IV Slowly",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 10,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "10–15 mg/kg IV slowly",
          "verified": true
        },
        {
          "source": "APLS_7E",
          "indication": "Paediatric Major Trauma / Massive Haemorrhage — Loading Bolus (<3h) (APLS 7e)",
          "route": "IV / IO bolus (followed by 2 mg/kg/hr over 8h, max 125 mg/hr)",
          "doseText": "15 mg/kg IV/IO bolus (max 1 g) within 3 hours, then 2 mg/kg/hr × 8h (max 125 mg/hr)",
          "frequency": "STAT bolus then 8-hour infusion",
          "dosesPerDay": 1,
          "duration": "8 hours",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "1000 mg (1 g)",
          "maxDaily": "2000 mg",
          "ref": "APLS 7th Edition (Feb/Oct 2024) — P-TRAUMATIC & Major Trauma Chart",
          "notes": "Give within 3 hours of injury in haemorrhagic shock / MHP.",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1000 mg (1 g) IV loading bolus"
          },
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Von Willebrand disease: 25 mg/kg/dose (oral, Q8H (every 8 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Cardiac / Bleeding: 10–15 mg/kg/dose (IV Slowly, IV Slowly)"
            },
            {
              "source": "APLS_7E",
              "sourceLabel": "APLS 7th Edition",
              "summary": "Paediatric Major Trauma / Massive Haemorrhage — Loading Bolus (<3h) (APLS 7e): 15 mg/kg IV/IO bolus (max 1 g) within 3 hours, then 2 mg/kg/hr × 8h (max 125 mg/hr) (IV / IO bolus (followed by 2 mg/kg/hr over 8h, max 125 mg/hr), STAT bolus then 8-hour infusion)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-valganciclovir",
      "name": "Valganciclovir",
      "category": "Antimicrobials",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Cytomegalovirus (CMV) infection",
          "route": "oral",
          "doseText": "16 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 16,
          "doseMax": 16,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.7, p. 8.8",
          "stgSection": "8.7",
          "notes": "Valganciclovir, oral, 16 mg/kg daily until CD4 count rises for > 6 months to > 15% (< 6 years) or > 100 cells/mm3 (> 6 years) on ART",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Cytomegalovirus (CMV) infection",
          "route": "oral",
          "doseText": "16 mg/kg",
          "frequency": "Q12H (every 12 hours)",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 16,
          "doseMax": 16,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 8.7, p. 8.8",
          "stgSection": "8.7",
          "notes": "Valganciclovir, oral, 16 mg/kg, 12 hourly for 6 months",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-vancomycin",
      "name": "Vancomycin",
      "category": "Antimicrobials",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": true,
      "indications": [
        {
          "source": "STG",
          "indication": "VP Shunt Meningitis / Confirmed MRSA Pneumonia",
          "route": "IV infused over 1 hour",
          "doseText": "15 mg/kg/dose infused over 1 hour",
          "frequency": "6 hourly",
          "dosesPerDay": 4,
          "duration": "14 days for confirmed MRSA pneumonia; culture-guided for VP shunt meningitis",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "Not explicitly stated in STG 8.11/15.1.1",
          "maxDaily": "60 mg/kg/day (15 mg/kg/dose x 4)",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1 g/dose (monitor trough 10–15 or 15–20 mg/L)"
          },
          "ref": "SA STG Sec 8.11 & 15.1.1, p. 8.21 & 15.4",
          "stgSection": "8.11 & 15.1.1",
          "stgDrugId": "drug-vancomycin",
          "stgIndId": "ind-vancomycin-shunt-mrsa",
          "notes": "Rapid infusion (<1h) causes histamine-mediated flushing/hypotension; renal impairment requires level-guided dosing.",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Meningitis, acute bacterial / Staphylococcal septicaemia, Osteitis/osteomyelitis, acute, Pneumonia, nosocomial",
          "route": "IV",
          "doseText": "15 mg/kg/dose",
          "frequency": "Q6H (every 6 hours)",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1 g/dose (monitor trough 10–15 or 15–20 mg/L)"
          },
          "ref": "SA STG Sec 8.11, 8.28, 8.31, 15.1.1.4",
          "stgSection": "8.11",
          "notes": "Vancomycin, IV, 15 mg/kg/dose 6 hourly infused over 1 hour",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Specific allergies / Allergies to penicillins",
          "route": "IV",
          "doseText": "15 mg/kg",
          "frequency": "Q8H (every 8 hours)",
          "dosesPerDay": 3,
          "duration": "",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1 g/dose (monitor trough 10–15 or 15–20 mg/L)"
          },
          "ref": "SA STG Sec 25.4, 25.4.1",
          "stgSection": "25.4",
          "notes": "Vancomycin, IV, 15 mg/kg 8 hourly.",
          "verified": true
        },
        {
          "source": "BARA_PICU",
          "indication": "MRSA Sepsis / Meningitis Loading (Bara PICU)",
          "route": "IV",
          "doseText": "10–20 mg/kg/dose",
          "frequency": "Load over 1 hr; Maint 40 mg/kg/day",
          "dosesPerDay": 4,
          "duration": "",
          "doseMin": 10,
          "doseMax": 20,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1 g/dose (monitor trough 10–15 or 15–20 mg/L)"
          },
          "renalAdjust": true,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "RA. Maintain trough >6.9 umol/L (>10.4 umol/L in severe infection)",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Neonatal MRSA / CoNS Sepsis — PMA/PNA-Stratified (Infuse over 60 min)",
          "route": "IV",
          "doseText": "15 mg/kg/dose IV: PMA ≤29w (PNA 0–14d Q18H, >14d Q12H) | PMA 30–36w (0–14d Q12H, >14d Q8H) | PMA ≥37w (0–7d Q12H, >7d Q8H)",
          "frequency": "Q18H / Q12H / Q8H by PMA & PNA",
          "dosesPerDay": 2,
          "duration": "7–14 days",
          "doseMin": 15,
          "doseMax": 15,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "15 mg/kg/dose (trough 10–15 mg/L; 15–20 mg/L CNS/MRSA)",
          "maxDaily": "Per PMA/PNA interval",
          "maxObj": {
            "val": 1000,
            "unit": "mg",
            "per": "dose",
            "text": "Max 1 g/dose"
          },
          "ref": "SA STG Sec 19.5.2 & CHBAH Neonatal Protocols",
          "stgSection": "19.5.2",
          "notes": "Check trough level before 4th dose (target 10–15 mg/L; 15–20 mg/L for meningitis/endocarditis/MRSA pneumonia). Monitor creatinine.",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "VP Shunt Meningitis / Confirmed MRSA Pneumonia: 15 mg/kg/dose infused over 1 hour (IV infused over 1 hour, 6 hourly) • Meningitis, acute bacterial / Staphylococcal septicaemia, Osteitis/osteomyelitis, acute, Pneumonia, nosocomial: 15 mg/kg/dose (IV, Q6H (every 6 hours))"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "MRSA Sepsis / Meningitis Loading (Bara PICU): 10–20 mg/kg/dose (IV, Load over 1 hr; Maint 40 mg/kg/day)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": true
    },
    {
      "id": "f-vecuronium",
      "name": "Vecuronium",
      "category": "Analgesia, Sedation & RSI",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Induction of anaesthesia",
          "route": "IV",
          "doseText": "0.1 mg/kg",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 22.1.2.2, p. 22.6",
          "stgSection": "22.1.2.2",
          "notes": "Vecuronium, IV, 0.1 mg/kg",
          "verified": false
        }
      ],
      "verified": false
    },
    {
      "id": "f-vigabatrin",
      "name": "Vigabatrin",
      "category": "Neurology & Epilepsy",
      "sources": [
        "NEURO_CLINIC"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "NEURO_CLINIC",
          "indication": "Infantile Spasms / Tuberous Sclerosis Complex (TSC) / Resistant Focal Epilepsy",
          "route": "PO",
          "doseText": "Day 1: 50 mg/kg/day → Day 2: 100 mg/kg/day → Day 3: 150 mg/kg/day (target 120–150 mg/kg/day)",
          "frequency": "Q12H (2 divided doses) or daily",
          "dosesPerDay": 2,
          "duration": "Monitor every 6 months with Ophthalmology",
          "doseMin": 120,
          "doseMax": 150,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "150–200 mg/kg/day (>50 kg: 2–3 g/day)",
          "ref": "Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25, p. 4)",
          "notes": "GABA transaminase inhibitor. Start 1–2 wks after steroids (or slower q3d if already floppy/with steroids) to minimise reversible basal ganglia hyperintensities (hypotonia, chorea, dystonia — treat dystonia with diazepam/clonidine). IRREVERSIBLE peripheral visual field constriction → mandatory 6-monthly ophthalmology review.",
          "maxObj": {
            "val": 3000,
            "unit": "mg",
            "per": "day",
            "text": "Max 3000 mg/day (>50 kg)"
          },
          "verified": true
        }
      ],
      "brands": "Sabril (Tab 500 mg)",
      "verified": true
    },
    {
      "id": "f-vitamin-a",
      "name": "Vitamin A",
      "category": "GI, Hepatology & Nutrition",
      "sources": [
        "STG"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Measles (All Patients — Non-Weight-Based Age Dosing)",
          "route": "Oral",
          "doseText": "<6 months: 50 000 units | 6–12 months: 100 000 units | >1 year: 200 000 units",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "2 days (Day 1 & Day 2)",
          "doseMin": 50000,
          "doseMax": 200000,
          "unit": "IU",
          "basis": "fixed",
          "maxSingle": "200 000 units (> 1 year)",
          "maxDaily": "200 000 units/day x 2 days",
          "maxObj": {
            "val": 200000,
            "unit": "IU",
            "per": "dose",
            "text": "Max 200 000 IU/dose (>1 year)"
          },
          "ref": "SA STG Sec 8.10, p. 8.18",
          "stgSection": "8.10",
          "stgDrugId": "drug-vitamin-a-measles",
          "stgIndId": "ind-vita-measles",
          "notes": "Do NOT calculate by weight; strictly age-based.",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-voriconazole",
      "name": "Voriconazole",
      "category": "Antimicrobials",
      "sources": [
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "BARA_PICU",
          "indication": "Invasive Aspergillosis (Bara PICU)",
          "route": "IV",
          "doseText": "6 mg/kg/dose",
          "frequency": "Load 6 mg/kg Q12H, then 3–4 mg/kg Q12H",
          "dosesPerDay": 2,
          "duration": "",
          "doseMin": 6,
          "doseMax": 6,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "6 mg/kg IV load then 3–4 mg/kg Q12H",
          "verified": true
        }
      ],
      "verified": true
    },
    {
      "id": "f-warfarin",
      "name": "Warfarin",
      "category": "Haematology, Oncology & Immunology",
      "sources": [
        "STG",
        "BARA_PICU"
      ],
      "renalAdjust": false,
      "indications": [
        {
          "source": "STG",
          "indication": "Venous thrombo-embolic disease",
          "route": "oral",
          "doseText": "0.1 mg/kg",
          "frequency": "Once daily / Stat",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_dose",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 3.12, p. 3.24",
          "stgSection": "3.12",
          "notes": "Warfarin, oral, 0.1 mg/kg daily from day 1",
          "verified": true
        },
        {
          "source": "STG",
          "indication": "Children with prosthetic heart valves",
          "route": "oral",
          "doseText": "0.1 mg/kg/day",
          "frequency": "See STG schedule",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.1,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "ref": "SA STG Sec 4.12, p. 4.38",
          "stgSection": "4.12",
          "notes": "Warfarin, oral, 0.1 mg/kg/day",
          "verified": false
        },
        {
          "source": "BARA_PICU",
          "indication": "Anticoagulation",
          "route": "PO",
          "doseText": "0.1–0.2 mg/kg/day",
          "frequency": "Once daily",
          "dosesPerDay": 1,
          "duration": "",
          "doseMin": 0.1,
          "doseMax": 0.2,
          "unit": "mg",
          "basis": "per_day",
          "maxSingle": "",
          "maxDaily": "",
          "maxObj": null,
          "renalAdjust": false,
          "baraDilution": null,
          "ref": "CHBAH (Bara) Paediatric ICU Dosing Card",
          "notes": "Check INR",
          "verified": true
        }
      ],
      "sourceVariances": [
        {
          "priority": "SA Paediatric Hospital Level STG & EML (Mar 2026) takes primary precedence for ward management.",
          "comparisons": [
            {
              "source": "STG",
              "sourceLabel": "SA Paediatric STG (Primary)",
              "summary": "Venous thrombo-embolic disease: 0.1 mg/kg (oral, Once daily / Stat) • Children with prosthetic heart valves: 0.1 mg/kg/day (oral, See STG schedule)"
            },
            {
              "source": "BARA_PICU",
              "sourceLabel": "CHBAH (Bara) PICU Card",
              "summary": "Anticoagulation: 0.1–0.2 mg/kg/day (PO, Once daily)"
            }
          ],
          "rationale": "Differences reflect general ward SA STG protocols versus critical-care PICU titration (Bara), international emergency ceilings (APLS 7e), or tertiary neurology clinic schedules."
        }
      ],
      "verified": false
    }
  ],
  "nhlsLevels": [
    {
      "drug": "Amikacin",
      "level": "Trough: 7–14 µmol/L | Peak: 43–60 µmol/L",
      "timing": "Trough: 5–30 min pre-dose; Peak: 1 hr post-dose"
    },
    {
      "drug": "Aminophylline",
      "level": "56–111 µmol/L",
      "timing": "Random"
    },
    {
      "drug": "Carbamazepine",
      "level": "17–51 µmol/L",
      "timing": "Random"
    },
    {
      "drug": "Digoxin",
      "level": "1.0–2.6 nmol/L",
      "timing": "6 hours after dose administered"
    },
    {
      "drug": "Phenytoin",
      "level": "40–80 µmol/L",
      "timing": "Random"
    },
    {
      "drug": "Sodium Valproate",
      "level": "Therapeutic: 350–700 µmol/L",
      "timing": "Random"
    },
    {
      "drug": "Gentamicin & Tobramycin",
      "level": "Trough: 4.2–8.4 µmol/L | Peak: 16.7–20.9 µmol/L",
      "timing": "Trough: 5–30 min pre-dose; Peak: 1 hr post-dose"
    },
    {
      "drug": "Vancomycin",
      "level": "Trough > 6.9 µmol/L (Severe infection > 10.4 µmol/L)",
      "timing": "5–30 min before dose is due"
    },
    {
      "drug": "Anti-Xa (Clexane)",
      "level": "See NHLS lab reference range",
      "timing": "4–6 hours after dose"
    }
  ],
  "risperidoneTable": [
    [
      10,
      0.1,
      2,
      0.2,
      4,
      0.4,
      7,
      0.6,
      11
    ],
    [
      12,
      0.1,
      2,
      0.2,
      4,
      0.5,
      9,
      0.7,
      13
    ],
    [
      14,
      0.1,
      3,
      0.3,
      5,
      0.6,
      10,
      0.8,
      15
    ],
    [
      16,
      0.2,
      3,
      0.3,
      6,
      0.6,
      12,
      1,
      17
    ],
    [
      18,
      0.2,
      3,
      0.4,
      7,
      0.7,
      13,
      1.1,
      20
    ],
    [
      20,
      0.2,
      4,
      0.4,
      7,
      0.8,
      15,
      1.2,
      22
    ],
    [
      22,
      0.2,
      4,
      0.4,
      8,
      0.9,
      16,
      1.3,
      24
    ],
    [
      24,
      0.2,
      4,
      0.5,
      9,
      1,
      17,
      1.4,
      26
    ],
    [
      26,
      0.3,
      5,
      0.5,
      9,
      1,
      19,
      1.6,
      28
    ],
    [
      28,
      0.3,
      5,
      0.6,
      10,
      1.1,
      20,
      1.7,
      31
    ],
    [
      30,
      0.3,
      5,
      0.6,
      11,
      1.2,
      22,
      1.8,
      33
    ],
    [
      32,
      0.3,
      6,
      0.6,
      12,
      1.3,
      23,
      1.9,
      35
    ],
    [
      34,
      0.3,
      6,
      0.7,
      12,
      1.4,
      25,
      2,
      37
    ],
    [
      36,
      0.4,
      7,
      0.7,
      13,
      1.4,
      26,
      2.2,
      39
    ],
    [
      38,
      0.4,
      7,
      0.8,
      14,
      1.5,
      28,
      2.3,
      41
    ],
    [
      40,
      0.4,
      7,
      0.8,
      15,
      1.6,
      29,
      2.4,
      44
    ],
    [
      42,
      0.4,
      8,
      0.8,
      15,
      1.7,
      31,
      2.5,
      46
    ],
    [
      44,
      0.4,
      8,
      0.9,
      16,
      1.8,
      32,
      2.6,
      48
    ],
    [
      46,
      0.5,
      8,
      0.9,
      17,
      1.8,
      33,
      2.8,
      50
    ],
    [
      48,
      0.5,
      9,
      1,
      17,
      1.9,
      35,
      2.9,
      52
    ],
    [
      50,
      0.5,
      9,
      1,
      18,
      2,
      36,
      3,
      55
    ],
    [
      52,
      0.5,
      9,
      1,
      19,
      2.1,
      38,
      3.1,
      57
    ],
    [
      54,
      0.5,
      10,
      1.1,
      20,
      2.2,
      39,
      3.2,
      59
    ],
    [
      56,
      0.6,
      10,
      1.1,
      20,
      2.2,
      41,
      3.4,
      61
    ],
    [
      58,
      0.6,
      11,
      1.2,
      21,
      2.3,
      42,
      3.5,
      63
    ],
    [
      60,
      0.6,
      11,
      1.2,
      22,
      2.4,
      44,
      3.6,
      65
    ]
  ],
  "methylphenidateConversion": [
    {
      "sa": "5 mg, 8–12 hourly",
      "pr": "18 mg, daily"
    },
    {
      "sa": "10 mg, 8–12 hourly",
      "pr": "36 mg, daily"
    },
    {
      "sa": "15 mg, 8–12 hourly",
      "pr": "54 mg, daily"
    },
    {
      "sa": "20 mg, 8–12 hourly",
      "pr": "72 mg, daily"
    }
  ]
};
