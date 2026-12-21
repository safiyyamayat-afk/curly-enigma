/* Mayat Study Hub v32.0 — Exhaustive CHBAH 2024 + NDoH Sono 2024 + Nuttall MIMS + WHO 2013 Dataset */
(function(){
  window.HUB_CHBAH_2024 = {
  "meta": {
    "version": "32.0",
    "title": "CHBAH 2024 Paediatric Protocols & Wits Tertiary Knowledge Pack",
    "total_protocols": 55,
    "total_protocol_updates": 12,
    "total_mcqs": 40,
    "mcq_answer_distribution": {
      "A": 10,
      "B": 10,
      "C": 10,
      "D": 10
    },
    "total_flashcards": 48,
    "last_clinical_review": "2026-12-17"
  },
  "sources": [
    {
      "id": "chbah-2024",
      "title": "Paediatric Protocols: Chris Hani Baragwanath Academic Hospital (CHBAH)",
      "edition": "2024 Edition (Parts 1–4, 44 Chapters, pp. 22–258)",
      "authority": "Wits Department of Paediatrics & Child Health — Primary Tertiary Protocol",
      "status": "Active Primary Reference"
    },
    {
      "id": "sono-2024",
      "title": "Care of the Small and Sick Newborn (NDoH / Dr L.L. Sono)",
      "edition": "10 April 2024 (pp. 1–26)",
      "authority": "National Department of Health (NDoH) Neonatal Guidance",
      "status": "Active Primary Reference"
    },
    {
      "id": "nuttall-2014",
      "title": "Common Childhood Infectious Diseases (Dr J. Nuttall, UCT)",
      "edition": "MIMS Paediatrics Handbook 2014 (pp. 68–79)",
      "authority": "Clinical Reference (Check [PROTOCOL UPDATE] flags for 2026 SA EPI/STG changes)",
      "status": "Supplemented — See Conflict Audit"
    },
    {
      "id": "who-2013",
      "title": "WHO Pocket Book of Hospital Care for Children",
      "edition": "2nd Edition, 2013 (ETAT, Charts 2–16, Practical Procedures Annex 1)",
      "authority": "International LMIC Reference (Superseded where SA STG Mar 2026 / CHBAH 2024 differ)",
      "status": "Supplemented — See Conflict Audit"
    },
    {
      "id": "stg-ch19-2022",
      "title": "SA Paediatric Hospital Level STG Ch. 19 Neonatology (Nov 2022 Draft)",
      "edition": "November 2022 Final Update 3 (60 pp.)",
      "authority": "Audited against live SA Paediatric STG Mar 2026 & NDoH Sono Apr 2024",
      "status": "Audited — Superseded by Mar 2026 STG"
    }
  ],
  "protocols": [
    {
      "id": "chbah-aki",
      "title": "Acute Kidney Injury (AKI) & RRT",
      "specialty_id": "nephrology",
      "primary_label": "Nephrology",
      "secondary_label": "Acute Kidney Injury",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 1 AKI | pp. 22–24]",
      "key_rules": [
        "KDIGO AKI Staging: Stage 1 = SCr 1.5–1.9× baseline (or +26.5 µmol/L) or UOP <0.5 mL/kg/h for 6–12h; Stage 2 = 2.0–2.9× or <0.5 mL/kg/h for 12h; Stage 3 = 3× baseline or SCr ≥353.6 µmol/L or RRT or eGFR <35 mL/min/1.73m² or UOP <0.3 mL/kg/h × 24h or anuria × 12h [CHBAH | 2024 | AKI | p. 22].",
        "FeNa = (UNa / PNa × PCr / UCr) × 100: <1% suggests pre-renal, >3% suggests intrinsic renal injury (unreliable after loop diuretics) [CHBAH | 2024 | AKI | p. 22].",
        "Revised Schwartz eGFR: SI units = 36.5 × height (cm) / SCr (µmol/L); conventional = 0.413 × height (cm) / SCr (mg/dL). NOT valid in rapidly changing AKI or severe malnutrition (SAM) [CHBAH | 2024 | AKI | p. 23].",
        "Oliguric volume-replete fluid allowance = insensible losses only: 20–30 mL/kg/day (plus measured urine/GI losses) [CHBAH | 2024 | AKI | p. 23].",
        "Diuretic challenge ONLY if volume overloaded: Furosemide 5 mg/kg/dose IV; Mannitol 0.5–1 g/kg; Neonatal AKI aminophylline 1 mg/kg/h [CHBAH | 2024 | AKI | p. 23].",
        "Hyperkalaemia (>5.5 mmol/L): 10% Ca gluconate 0.5 mL/kg IV over 10 min (cardioprotection), 8.5% NaHCO3 1 mL/kg IV, Salbutamol 4 mcg/kg IV over 20 min q2h, Kayexalate 1 g/kg q6h PO/PR [CHBAH | 2024 | AKI | p. 24].",
        "RRT indications: refractory fluid overload (NB: peripheral oedema ≠ intravascular overload), symptomatic uraemia, refractory hyperkalaemia/acidosis/HTN, dialysable toxins [CHBAH | 2024 | AKI | p. 24]."
      ],
      "red_flags": [
        "PRINT TYPO SAFETY ALERT: CHBAH 2024 p. 23 prints '0.413 × height / SCr (µmol/L)' — 0.413 is for mg/dL! Always use 36.5 for SI µmol/L (otherwise eGFR is 88-fold too low).",
        "Never use steady-state Schwartz eGFR to dose nephrotoxic drugs (Vancomycin, Amikacin, Gentamicin) during evolving AKI or SAM — check daily SCr & TDM troughs."
      ],
      "wits_tertiary_note": "CHBAH Paediatric Nephrology / PICU referral for acute peritoneal dialysis (PD) or CRRT; verify intravascular volume before diuretics — oedema in nephrotic syndrome may coexist with intravascular depletion.",
      "cross_links": [
        "chbah-electrolytes",
        "chbah-nephrotic",
        "fluids-dka"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-resp-support",
      "title": "Advanced Respiratory Support (HFNC, NIV, IMV & PARDS)",
      "specialty_id": "picu",
      "primary_label": "PICU & Pulmonology",
      "secondary_label": "Advanced Respiratory Support",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 2 Advanced Respiratory Support | pp. 26–36]",
      "key_rules": [
        "AHRF defined by SpO2:FiO2 <250 or PaO2:FiO2 <300; normal A-a gradient ≤20 mmHg [CHBAH | 2024 | Adv Resp | p. 26].",
        "HFNC flow formula: <30 kg = 2 L/kg for first 10 kg + 0.5 L/kg for each kg above 10 kg; ≥30 kg = 1 L/kg (max 60 L/min). Nasal cannula prongs must occupy ≤50% of nostril diameter [CHBAH | 2024 | Adv Resp | p. 27].",
        "HFNC contraindications: SpO2:FiO2 <150, upper airway obstruction (UAO), severe shock, facial/base-of-skull fracture, untreated pneumothorax [CHBAH | 2024 | Adv Resp | p. 27].",
        "Clinical Respiratory Score (CRS) ≥6 predicts HFNC failure; NIV response must be reassessed at 30–60 minutes [CHBAH | 2024 | Adv Resp | p. 28].",
        "IMV lung-protective targets: SpO2 92–96% (mild-mod) or 88–92% (severe PARDS); pH >7.20 (7.35–7.45 in PHTN; 7.35–7.40 in TBI); Vt 6–8 mL/kg IBW (4–6 in poor compliance; avoid >10); Pplat ≤28–30 cmH2O; Driving pressure ≤15 cmH2O; SIMV no longer recommended [CHBAH | 2024 | Adv Resp | pp. 30–32].",
        "PALICC-2 PARDS: Mild-Mod OI 4–<16 / OSI 5–<12; Severe OI ≥16 / OSI ≥12 (NIV P/F ≤300 or S/F ≤250; Severe ≤100 / ≤150) [CHBAH | 2024 | Adv Resp | p. 33].",
        "Extubation Readiness Test (ERT/SBT): FiO2 ≤0.40, PEEP ≤6, SpO2 >94%; SBT 30 min (60–120 min high risk); Cuff leak <15% → Dexamethasone 0.6 mg/kg IV stat 6h pre-extubation [CHBAH | 2024 | Adv Resp | p. 35]."
      ],
      "red_flags": [
        "Delaying intubation when SpO2:FiO2 <150 or CRS ≥6 increases cardiac arrest risk.",
        "Always calculate tidal volume on Ideal Body Weight (IBW), never actual weight in obese children."
      ],
      "wits_tertiary_note": "Early PICU / High Care consult at CHBAH/CMJAH if NIV fails to drop RR/WOB within 30–60 min or OI approaches ≥8.",
      "cross_links": [
        "chbah-hfnc",
        "chbah-bronchiolitis",
        "ventilators"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-anaemia",
      "title": "Anaemia & Transfusion Thresholds",
      "specialty_id": "haematology-oncology",
      "primary_label": "Haematology-Oncology",
      "secondary_label": "Anaemia",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 3 Anaemia | pp. 38–39]",
      "key_rules": [
        "Age-based anaemia cut-offs: Birth <13.5 g/dL, 2 months <9.5 g/dL, 6m–2y <11.0 g/dL, 2–6y <11.5 g/dL [CHBAH | 2024 | Anaemia | p. 38].",
        "Corrected reticulocyte count = Retic % × (Patient Hb / 15) [CHBAH | 2024 | Anaemia | p. 38].",
        "PRBC transfusion: 10–15 mL/kg over 3–4 hours (use 10 mL/kg slowly in SAM if Hb <4 g/dL or cardiac failure) [CHBAH | 2024 | Anaemia | p. 39].",
        "HIV-infected children BMA indications: peripheral blasts, malignancy staging, critically ill cytopenia, or persistent cytopenia despite HIV viral suppression [CHBAH | 2024 | Anaemia | p. 39]."
      ],
      "red_flags": [
        "Never transfuse rapidly in chronic severe anaemia (Hb <4 g/dL) or SAM — risk of fatal pulmonary oedema/TACO.",
        "Avoid PRBC transfusion in hyperleukocytosis (WCC >100×10⁹/L) due to hyperviscosity stroke risk."
      ],
      "wits_tertiary_note": "Consult CHBAH Paediatric Haematology-Oncology before BMA in HIV+ children unless blasts/malignancy suspected.",
      "cross_links": [
        "chbah-sam",
        "chbah-onc-emerg",
        "tox-blood"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-ams",
      "title": "Antimicrobial Stewardship (AMS) & HAI Regimens",
      "specialty_id": "infectious-diseases",
      "primary_label": "Infectious Diseases",
      "secondary_label": "Antimicrobial Stewardship",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 4 AMS | pp. 40–44]",
      "key_rules": [
        "Healthcare-Associated Infection (HAI) = onset ≥48h post-admission (3rd calendar day), discharged within past month, or resident of care facility [CHBAH | 2024 | AMS | p. 41].",
        "CHBAH First-Line Empiric HAI Regimen: Piperacillin-Tazobactam (Tazocin) + Amikacin (use Cefepime or Ceftazidime if Tazocin stockout) [CHBAH | 2024 | AMS | p. 42].",
        "MRSA is uncommon at CHBAH: DO NOT add routine empiric vancomycin; reserve for SSTI/abscess, indwelling central lines/PD catheters, or known prior MRSA colonisation [CHBAH | 2024 | AMS | p. 42].",
        "Day-3 Antibiotic Review: Stop empiric antibiotics by Day 3 if blood cultures are negative and the child is clinically improving [CHBAH | 2024 | AMS | p. 43].",
        "WHO 5 Moments of Hand Hygiene strictly enforced across all paediatric wards [CHBAH | 2024 | AMS | p. 40]."
      ],
      "red_flags": [
        "Avoid unnecessary carbapenem (Meropenem/Ertapenem) first-line escalation unless septic shock, ESBL history, or non-response to Tazocin + Amikacin.",
        "Always draw blood cultures BEFORE first antibiotic dose (do not delay >1h in septic shock)."
      ],
      "wits_tertiary_note": "CHBAH AMS Ward Rounds Schedule: Wed 09:00 Burns (biweekly), Wed 10:00 Neonatal, Thu 09:00 Haem-Onc, Thu 14:00 Gen Paeds Day-3 Review. Document indication & stop date on every chart.",
      "cross_links": [
        "chbah-sepsis",
        "chbah-neutropaenia",
        "abx-stewardship"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-arrhythmia",
      "title": "Paediatric Arrhythmias (SVT, VT & Heart Block)",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Arrhythmia",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 5 Arrhythmia | pp. 45–51]",
      "key_rules": [
        "AVRT accounts for 82% of childhood SVT (50% have WPW delta waves on baseline ECG) [CHBAH | 2024 | Arrhythmia | p. 46].",
        "Unstable SVT: Synchronised cardioversion 0.5–2 J/kg (sedate if conscious without delaying) [CHBAH | 2024 | Arrhythmia | p. 47].",
        "Stable SVT: Vagal manoeuvres (ice pack to forehead/face in infants — NEVER eyeball pressure!), then rapid IV Adenosine 100 mcg/kg (double to 200 mcg/kg if needed, flush immediately via 3-way tap closest to heart) [CHBAH | 2024 | Arrhythmia | p. 47].",
        "Refractory SVT: Esmolol 100–500 mcg/kg IV load + 50–100 mcg/kg/min; Propranolol 0.01–0.1 mg/kg IV; Amiodarone 5 mg/kg IV over 1h then 5–15 mcg/kg/min [CHBAH | 2024 | Arrhythmia | p. 48].",
        "Unstable VT with pulse: Synchronised cardioversion 2 J/kg (pulseless VT = defibrillate 4 J/kg) [CHBAH | 2024 | Arrhythmia | p. 49].",
        "Complete Heart Block Class I pacemaker indications: symptomatic bradycardia, or infant ventricular rate <55 bpm (<70 bpm if structural CHD) [CHBAH | 2024 | Arrhythmia | p. 51]."
      ],
      "red_flags": [
        "DIGOXIN IS STRICTLY CONTRAINDICATED IN WPW SYNDROME (risk of accelerating accessory pathway conduction into lethal VF).",
        "Never apply ocular/eyeball pressure for vagal manoeuvres in children (risk of retinal detachment)."
      ],
      "wits_tertiary_note": "Record a continuous 12-lead ECG strip during Adenosine push and discuss recurrent SVT or congenital CHB with CHBAH/CMJAH Paediatric Cardiology.",
      "cross_links": [
        "chbah-cardiac-failure",
        "chbah-syncope",
        "apls"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-arthritis",
      "title": "Arthritis, Septic Arthritis, JIA & HSP",
      "specialty_id": "rheumatology",
      "primary_label": "Rheumatology",
      "secondary_label": "Arthritis & Septic Joint",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 6 Arthritis | pp. 52–54]",
      "key_rules": [
        "Screen every limping/joint-pain child with pGALS (Gait, Arms, Legs, Spine) [CHBAH | 2024 | Arthritis | p. 52].",
        "Fever >37.5°C + acute monoarthritis = Septic Arthritis surgical emergency until proven otherwise [CHBAH | 2024 | Arthritis | p. 52].",
        "Empiric Septic Arthritis / Osteomyelitis: Neonates = Cloxacillin 50 mg/kg q6–12h + Cefotaxime 50 mg/kg q6–12h; Children = Cloxacillin 50 mg/kg q6h + Ceftriaxone 50 mg/kg q12h (or Cefotaxime q8h); MRSA = Vancomycin 15 mg/kg q6h; total duration 4–6 weeks + urgent orthopaedic washout [CHBAH | 2024 | Arthritis | p. 53].",
        "JIA: Mandatory slit-lamp ophthalmology referral to screen for silent chronic anterior uveitis (especially ANA+ oligoarticular JIA) [CHBAH | 2024 | Arthritis | p. 54].",
        "Complicated HSP (severe GI pain, nephritis, orchitis): Prednisone 1–2 mg/kg/day × 10 days then taper over 2 weeks [CHBAH | 2024 | Arthritis | p. 54]."
      ],
      "red_flags": [
        "Never give steroids for suspected JIA until leukaemia (ALL) and septic arthritis are excluded.",
        "Hip septic arthritis requires urgent surgical drainage within hours to prevent avascular necrosis of the femoral head."
      ],
      "wits_tertiary_note": "Call Paediatric Orthopaedics on-call immediately for joint aspiration/arthrotomy before starting antibiotics if no delay >1h.",
      "cross_links": [
        "chbah-rheumatic-fever",
        "chbah-ams"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-ascites",
      "title": "Ascites & Spontaneous Bacterial Peritonitis (SBP)",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology",
      "secondary_label": "Ascites & SBP",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 7 Ascites | pp. 55–60]",
      "key_rules": [
        "SAAG (Serum Albumin − Ascitic Albumin) ≥1.1 g/dL = portal hypertension (responds to Na restriction ≤2 mmol/kg/d + diuretics); SAAG <1.1 g/dL = non-portal (TB, malignancy, nephrotic, pancreatitis) [CHBAH | 2024 | Ascites | p. 56].",
        "Fluid restriction ONLY if serum Na <125 mmol/L [CHBAH | 2024 | Ascites | p. 57].",
        "Diuretics: Spironolactone 1–2 mg/kg/d (max 100 mg; titrate up to 4–6 mg/kg/d max 400 mg) + Furosemide 1 mg/kg/d (max 40 mg; up to 2–4 mg/kg max 160 mg — never use furosemide alone) [CHBAH | 2024 | Ascites | p. 57].",
        "STOP diuretics immediately if hepatic encephalopathy, Na <120 mmol/L, or SCr >180 µmol/L [CHBAH | 2024 | Ascites | p. 58].",
        "Albumin 1 g/kg IV over 6h if serum albumin <25 g/L + Furosemide 1 mg/kg IV mid-infusion [CHBAH | 2024 | Ascites | p. 58].",
        "Diagnostic/therapeutic paracentesis: No routine FFP or platelet cover unless INR >2.5 or Platelets <40×10⁹/L [CHBAH | 2024 | Ascites | p. 59].",
        "SBP criteria: Ascitic WCC >500/mm³ OR PMN >250/mm³ → IV Cefotaxime for 5–7 days + long-term ciprofloxacin or co-trimoxazole prophylaxis [CHBAH | 2024 | Ascites | p. 60]."
      ],
      "red_flags": [
        "Over-diuresis precipitates hepatorenal syndrome and encephalopathy — monitor daily weights (target loss ≤0.5–1% body weight/day) and U&E.",
        "Always inoculate ascitic fluid directly into blood culture bottles at bedside to maximise SBP yield."
      ],
      "wits_tertiary_note": "Discuss refractory ascites or large-volume paracentesis (>50 mL/kg) with CHBAH Paediatric Gastroenterology (replace with 20% albumin).",
      "cross_links": [
        "chbah-palf",
        "chbah-variceal",
        "chbah-nephrotic"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-asthma",
      "title": "Acute & Chronic Asthma (GINA + CHBAH Escalation)",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology",
      "secondary_label": "Asthma",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 8 Asthma | pp. 61–65]",
      "key_rules": [
        "GINA 5-step controller ladder (6–11y) / 4-step (<6y); always verify MDI + spacer technique before stepping up [CHBAH | 2024 | Asthma | pp. 61–62].",
        "Acute exacerbation first-line: SABA MDI + spacer 4–10 puffs q20min × 1h (or Fenoterol nebs: 6–12y 0.4–1 mg, >12y 0.5–1.25 mg) + Ipratropium (<6y 125–250 mcg, >6y 250–500 mcg) [CHBAH | 2024 | Asthma | p. 63].",
        "Systemic steroids within 1h: Prednisone 1–2 mg/kg PO (max 40 mg) or IV Hydrocortisone 2 mg/kg q6h [CHBAH | 2024 | Asthma | p. 63].",
        "IV Escalation: IV Salbutamol bolus 15 mcg/kg over 10 min (infusion load 5–10 mcg/kg/min × 1h then 1–5 mcg/kg/min); IV MgSO4 50 mg/kg (max 2 g) over 20 min [CHBAH | 2024 | Asthma | p. 64].",
        "Last-resort bronchodilator: IV Aminophylline 5 mg/kg over 20 min then 0.5–1 mg/kg/h (PICU/High Care monitoring) [CHBAH | 2024 | Asthma | p. 65].",
        "Reduce or pause HFNC flow during nebulisation so aerosol reaches the lower airways [CHBAH | 2024 | Asthma | p. 64]."
      ],
      "red_flags": [
        "A 'normal' or rising PaCO2 in a tiring, silent-chest asthmatic signals imminent respiratory arrest — call PICU immediately.",
        "Monitor serum K+ and lactate during IV Salbutamol infusion (causes hypokalaemia & lactic acidosis)."
      ],
      "wits_tertiary_note": "CHBAH Asthma Clinic follow-up + written Asthma Action Plan before discharge; notify PICU if IV Salbutamol or MgSO4 required.",
      "cross_links": [
        "chbah-resp-support",
        "chbah-hfnc",
        "chbah-pneumothorax"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-bleeding-itp",
      "title": "Bleeding Disorders & Immune Thrombocytopaenia (ITP)",
      "specialty_id": "haematology-oncology",
      "primary_label": "Haematology-Oncology",
      "secondary_label": "Bleeding & ITP",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 9 Bleeding & ITP | pp. 66–69]",
      "key_rules": [
        "Delayed umbilical stump bleeding is classic for Factor XIII deficiency or afibrinogenaemia (note: PT & aPTT are NORMAL in Factor XIII deficiency!) [CHBAH | 2024 | Bleeding | p. 66].",
        "1:1 Mixing study: corrects to normal = clotting factor deficiency; fails to correct = circulating inhibitor (e.g. lupus anticoagulant or FVIII inhibitor) [CHBAH | 2024 | Bleeding | p. 67].",
        "ITP Modified Buchanan-Adix bleeding score (Grades 0–5): Grade 1–2 (skin/mild mucosal) = observe without drugs regardless of platelet count [CHBAH | 2024 | ITP | p. 68].",
        "ITP Grade ≥3 bleeding: Prednisone 4 mg/kg/day × 4 days (max 120 mg/d) OR IVIG 1 g/kg/day × 1–2 days [CHBAH | 2024 | ITP | p. 68].",
        "Adjunct mucosal bleeding: Tranexamic acid 25 mg/kg PO BD/TDS (CONTRAINDICATED in haematuria — ureteric clot obstruction!) [CHBAH | 2024 | ITP | p. 69].",
        "Life-threatening/ICH bleeding in ITP: High-dose IV Methylprednisolone + IVIG 1–2 g/kg + platelet transfusion (2–3× normal dose) [CHBAH | 2024 | ITP | p. 69]."
      ],
      "red_flags": [
        "NEVER give Tranexamic Acid if the patient has macroscopic or microscopic haematuria (clot colic / obstructive uropathy).",
        "Always inspect peripheral smear before diagnosing ITP to exclude leukaemia, MAHA/HUS, or pseudothrombocytopaenia."
      ],
      "wits_tertiary_note": "Discuss refractory or chronic ITP (>12 months) and any life-threatening bleed with CHBAH Paediatric Haematology.",
      "cross_links": [
        "chbah-haemophilia",
        "chbah-anaemia"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-bronchiolitis",
      "title": "Acute Viral Bronchiolitis & Modified Tal Score",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology",
      "secondary_label": "Bronchiolitis",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 10 Bronchiolitis | pp. 70–73]",
      "key_rules": [
        "Gauteng RSV season typically peaks starting February for 3–4 months [CHBAH | 2024 | Bronchiolitis | p. 70].",
        "Modified Tal Score (RR, wheeze, SpO2, accessory muscles; max 12): ≤5 Mild, 6–10 Moderate, 11–12 Severe [CHBAH | 2024 | Bronchiolitis | p. 71].",
        "Supportive care only (O2 to maintain SpO2 ≥92%, gentle nasal suction, hydration/NG feeds): DO NOT routinely order FBC, CXR, SABA, steroids, nebulised adrenaline, chest physio, antibiotics, or oseltamivir [CHBAH | 2024 | Bronchiolitis | p. 72].",
        "Antibiotics ONLY if: neonate (<28d), ventilated/severe ICU illness, high-risk comorbidity (CHD, CLD, immunodeficiency), CRP ≥40 mg/L, or prolonged fever [CHBAH | 2024 | Bronchiolitis | p. 72]."
      ],
      "red_flags": [
        "Infants <6 weeks or ex-preterms can present with apnoea BEFORE significant wheeze or crackles.",
        "Avoid routine bronchodilator trials — they increase HR and O2 consumption without improving outcomes."
      ],
      "wits_tertiary_note": "Escalate to Airvo 2 HFNC if Modified Tal ≥6 or persistent hypoxia on low-flow nasal prongs; avoid routine CXR unless asymmetric signs or deterioration.",
      "cross_links": [
        "chbah-hfnc",
        "chbah-pneumonia",
        "chbah-resp-support"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-cardiac-failure",
      "title": "Cardiac Failure & Cardiogenic Shock",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Cardiac Failure & Shock",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 11–12 Cardiac Failure & Cardiogenic Shock | pp. 75–79]",
      "key_rules": [
        "Severity graded via Modified Ross (infants) and NYHA (older children) [CHBAH | 2024 | Cardiac Failure | p. 75].",
        "Fluid restriction: 60–80% of maintenance; Furosemide 1 mg/kg q12h + Spironolactone 1–2 mg/kg q12h [CHBAH | 2024 | Cardiac Failure | p. 76].",
        "ACE-I & Beta-blocker: Enalapril 0.1–0.5 mg/kg/d (AVOID in neonates — renal toxicity); Carvedilol start 0.05 mg/kg BD titrating to 0.5 mg/kg BD [CHBAH | 2024 | Cardiac Failure | p. 76].",
        "Digoxin 0.01 mg/kg/d divided BD (CONTRAINDICATED in HCM, Complete Heart Block, cardiac tamponade, WPW) [CHBAH | 2024 | Cardiac Failure | p. 76].",
        "Inotropes: Dobutamine 5–20 mcg/kg/min (start 10); Dopamine 5 mcg/kg/min [CHBAH | 2024 | Cardiac Failure | pp. 77–79].",
        "Cardiogenic shock fluid bolus: Cautious 5–10 mL/kg 0.9% NaCl over 15 min with immediate reassessment for hepatomegaly/crepitations [CHBAH | 2024 | Cardiogenic Shock | p. 78].",
        "Suspected duct-dependent neonate (collapse in week 1–2): Prostaglandin E1 (Prostin) 0.05–0.1 mcg/kg/min IV infusion — anticipate apnoea! [CHBAH | 2024 | Cardiogenic Shock | p. 79]."
      ],
      "red_flags": [
        "Aggressive 20 mL/kg fluid boluses in myocarditis/cardiogenic shock can cause fatal flash pulmonary oedema — cap at 5–10 mL/kg over 15 min.",
        "Always have intubation equipment ready when starting Prostin (PGE1) due to dose-dependent apnoea."
      ],
      "wits_tertiary_note": "Urgent CHBAH/CMJAH Paediatric Cardiology echo + PICU bed for any neonate on Prostin or child in cardiogenic shock.",
      "cross_links": [
        "chbah-myocarditis",
        "chbah-arrhythmia",
        "chbah-sepsis"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-chest-pain",
      "title": "Paediatric Chest Pain",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Chest Pain",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 13 Chest Pain | pp. 80–84]",
      "key_rules": [
        "98% of paediatric chest pain is non-cardiac (50–60% musculoskeletal, plus respiratory, GI, psychogenic, precordial catch / Texidor's twinge) [CHBAH | 2024 | Chest Pain | p. 80].",
        "Cardiac Red Flags requiring ECG + Cardiology workup: exertional pain or syncope, palpitations, abnormal cardiac exam/murmur, abnormal ECG, family history of sudden unexplained death (<40y), Kawasaki disease, or familial hypercholesterolaemia [CHBAH | 2024 | Chest Pain | p. 82].",
        "ALCAPA (Anomalous Left Coronary Artery from Pulmonary Artery) in infants mimics inconsolable colic/sweating during feeds with deep Q waves in I, aVL, V5–V6 [CHBAH | 2024 | Chest Pain | p. 83]."
      ],
      "red_flags": [
        "Exertional chest pain or syncope is cardiac until proven otherwise — restrict competitive sport pending Cardiology clearance.",
        "Never dismiss infant 'colic' with cardiomegaly or lateral Q waves — rule out ALCAPA."
      ],
      "wits_tertiary_note": "Perform a 12-lead ECG on every child with red flags; refer directly to CHBAH Paediatric Cardiology if abnormal.",
      "cross_links": [
        "chbah-syncope",
        "chbah-myocarditis",
        "chbah-arrhythmia"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-cholestasis",
      "title": "Cholestatic Jaundice & Biliary Atresia",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology",
      "secondary_label": "Cholestatic Jaundice",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 14 Cholestatic Jaundice | pp. 86–91]",
      "key_rules": [
        "Definition: Conjugated bilirubin >17.1 µmol/L (if TSB <85.5 µmol/L) OR >20% of TSB [CHBAH | 2024 | Cholestasis | p. 86].",
        "First-line workup: 3-hourly HGT × 72h (exclude hypopituitarism/galactosaemia), urine reducing substances, α1-antitrypsin, STORCH, TSH/fT4, liver ultrasound (fasted 4h) [CHBAH | 2024 | Cholestasis | p. 87].",
        "Biliary Atresia vs Idiopathic Neonatal Hepatitis: acholic (pale clay) stools, absent/contracted GB on US, markedly ↑GGT & ALP, bile duct proliferation on biopsy → Kasai portoenterostomy MUST be performed <60 days of life [CHBAH | 2024 | Cholestasis | p. 88].",
        "Nutrition: 120–150% RDA calories using >40% MCT formula (Pepti-Junior / Prenan) [CHBAH | 2024 | Cholestasis | p. 90].",
        "Fat-soluble vitamins: Vit A 10,000 IU/kg monthly, Vit D 5,000–10,000 IU/d (or 1-α-Vit D 0.25–0.5 mcg/d), Vit E 10–25 IU/kg/d, Vit K 2.5–5 mg/d [CHBAH | 2024 | Cholestasis | p. 90].",
        "Pruritus ladder: Ursodeoxycholic acid (Ursotan) 15 mg/kg/d, Hydroxyzine (Atarax), Rifampicin 5–10 mg/kg/d (max 600 mg), Phenobarbitone, Cholestyramine, Ondansetron [CHBAH | 2024 | Cholestasis | p. 91]."
      ],
      "red_flags": [
        "Any infant still jaundiced at >14 days (term) or >21 days (preterm) MUST have a split (conjugated) bilirubin — never assume breastmilk jaundice without checking!",
        "Kasai success plummets after 60 days of age — fast-track Paediatric Surgery referral."
      ],
      "wits_tertiary_note": "Simultaneous CHBAH Paediatric Gastroenterology + Paediatric Surgery referral for any acholic-stool cholestatic infant.",
      "cross_links": [
        "chbah-palf",
        "chbah-ge-formulas"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-coma-icp",
      "title": "Coma, Raised ICP & SA Brain Death Criteria",
      "specialty_id": "neurology",
      "primary_label": "Neurology & PICU",
      "secondary_label": "Coma, Raised ICP & Brain Death",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 15 & 18 Coma & Brain Death | pp. 92–95, 101–102]",
      "key_rules": [
        "Intact pupillary light reflex is the single most reliable bedside sign distinguishing metabolic/toxic coma from structural brainstem lesions [CHBAH | 2024 | Coma | p. 93].",
        "Raised ICP (>15 cmH2O): Elevate head 30° midline, maintain euvolemia & normocapnia (PaCO2 35–40 mmHg), Mannitol 1–2 g/kg (7 mL/kg of 20% in non-DKA coma; use 0.5–1 g/kg in DKA) [CHBAH | 2024 | Coma | p. 95].",
        "SA Brain Death Criteria (2021): Requires 2 independent HPCSA-registered doctors (at least 1 with >5 years post-qualification experience), core temp ≥36°C, exclude sedatives/metabolic mimics, absent brainstem reflexes, apnoea test achieving PaCO2 ≥60 mmHg AND ≥20 mmHg rise above baseline [CHBAH | 2024 | Brain Death | pp. 101–102]."
      ],
      "red_flags": [
        "Never perform a lumbar puncture in a comatose child with focal signs, papilloedema, Cushing's triad, or GCS <9 — give empiric antibiotics first and image.",
        "Always check bedside HGT immediately in every comatose child."
      ],
      "wits_tertiary_note": "Document exact time of second brain death examination on official SA National Health Act forms; involve Transplant Coordinator sensitively after family confirmation.",
      "cross_links": [
        "chbah-status-epilepticus",
        "chbah-meningitis",
        "chbah-dka"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-cor-pulmonale",
      "title": "Cor Pulmonale & Pulmonary Hypertension",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology & Pulmonology",
      "secondary_label": "Cor Pulmonale",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 16 Cor Pulmonale | pp. 96–98]",
      "key_rules": [
        "Common SA causes: adenotonsillar hypertrophy (OSA), chronic HIV lung disease (LIP/bronchiectasis), post-TB bronchiectasis, bronchopulmonary dysplasia, schistosomiasis [CHBAH | 2024 | Cor Pulmonale | p. 96].",
        "Clinical signs: loud P2, parasternal heave, TR murmur, hepatomegaly, peripheral oedema, ECG right axis deviation + RVH + P-pulmonale [CHBAH | 2024 | Cor Pulmonale | p. 97].",
        "Management: Treat underlying cause (ENT adenotonsillectomy for OSA), controlled O2 therapy (pulmonary vasodilator), cautious diuretics (avoid over-diuresis reducing RV preload), Cardiology review for Sildenafil [CHBAH | 2024 | Cor Pulmonale | p. 98]."
      ],
      "red_flags": [
        "Avoid hypoxia, hypercapnia, and acidosis — all trigger acute pulmonary hypertensive crises and RV failure.",
        "Screen every child with chronic snoring/OSA and failure to thrive for RVH before ENT surgery."
      ],
      "wits_tertiary_note": "Coordinate ENT + Paediatric Cardiology echo before adenotonsillectomy if cor pulmonale suspected (high perioperative risk).",
      "cross_links": [
        "chbah-cardiac-failure",
        "chbah-resp-support"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-cyanotic-spells",
      "title": "Hypercyanotic (Tet) Spells",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Cyanotic Spells",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 17 Cyanotic Spells | pp. 99–100]",
      "key_rules": [
        "Immediate bedside sequence: Calm child (mother holds), Knee-to-chest position (↑SVR), high-flow O2, 0.9% NaCl bolus 10–20 mL/kg IV [CHBAH | 2024 | Tet Spells | p. 99].",
        "Sedation & infundibular relaxation: Ketamine 0.5–1 mg/kg IV (preserves SVR!), Morphine 0.05–0.1 mg/kg IV/IM, or Buccal Midazolam 300 mcg/kg (max 2.5 mg) [CHBAH | 2024 | Tet Spells | p. 99].",
        "Refractory spell escalation: Phenylephrine 0.1–0.5 mcg/kg/min IV (vasoconstrictor ↑SVR), 8.4% NaHCO3 1 mL/kg (diluted 1:1 with sterile water) for metabolic acidosis, IV Esmolol 500 mcg/kg load then 50–300 mcg/kg/min [CHBAH | 2024 | Tet Spells | p. 100].",
        "Post-spell prevention: Oral Propranolol 0.5–1 mg/kg/day (up to 4 mg/kg/d) + correct iron deficiency / transfuse PRBC if Hb <10 g/dL [CHBAH | 2024 | Tet Spells | p. 100]."
      ],
      "red_flags": [
        "A relative anaemia (Hb <10 g/dL in a cyanotic TOF child) precipitates recurrent severe Tet spells — check ferritin and transfuse if <10 g/dL.",
        "Never agitate the child with repeated painful IV attempts before giving buccal midazolam or IM morphine."
      ],
      "wits_tertiary_note": "Any child presenting with a Tet spell requires urgent CHBAH/CMJAH Paediatric Cardiology review for expedited BT shunt or complete TOF repair.",
      "cross_links": [
        "chbah-cardiac-failure",
        "chbah-arrhythmia"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-dka",
      "title": "Diabetic Ketoacidosis (DKA) & HHS (ISPAD / CHBAH)",
      "specialty_id": "endocrinology",
      "primary_label": "Endocrinology",
      "secondary_label": "DKA & HHS",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 19 DKA | pp. 103–112]",
      "key_rules": [
        "DKA criteria: Glucose >11 mmol/L, venous pH <7.30 or HCO3 <18 mmol/L, β-hydroxybutyrate ≥3 mmol/L. Mild pH 7.20–<7.30; Mod 7.10–<7.20; Severe <7.10 [CHBAH | 2024 | DKA | p. 103].",
        "HHS criteria: Glucose >33.3 mmol/L, pH >7.30, HCO3 >15 mmol/L, Effective Osmolality >320 mOsm/kg [CHBAH | 2024 | DKA | p. 104].",
        "Formulas: Corrected Na = Measured Na + 1.6 × ((Glucose − 5.6) / 5.6); Effective Osmolality = 2 × Na + Glucose [CHBAH | 2024 | DKA | p. 105].",
        "Access & Resus: Insert TWO separate IV lines; 0.9% NaCl 10–20 mL/kg over 20–30 min (20 mL/kg fast if shock). Rehydrate evenly over 48h (deficit + 2× maintenance), strictly capped by ISPAD Table 2 Max Drip Rate (4 kg = 22 mL/h up to 80 kg = 224 mL/h; >32 kg max 2× maint) [CHBAH | 2024 | DKA | pp. 106–108].",
        "Insulin: Start AFTER initial fluid bolus at 0.1 U/kg/h IV (0.05 U/kg/h in young children/HHS; NEVER give an IV insulin bolus). Switch fluid to dextrose-containing (RHS) when Glucose ≤14 mmol/L. If Glucose <4 mmol/L → give 2 mL/kg 10% DW bolus and DO NOT stop insulin [CHBAH | 2024 | DKA | pp. 109–110].",
        "Potassium replacement table: K <3 → 40 mmol/L; 3–4 → 30 mmol/L; 4.1–5.5 → 20 mmol/L; >5.5 → 0 mmol/L (max 0.3 mmol/kg/h; max 20 mL 15% KCl per litre) [CHBAH | 2024 | DKA | p. 109].",
        "Cerebral oedema: Reduce fluids by 1/3 over 72h + Mannitol 0.5–1 g/kg IV over 20 min OR 5% Hypertonic Saline 3–5 mL/kg IV over 30 min [CHBAH | 2024 | DKA | p. 111].",
        "Transition to SC: Stop IV insulin 90 minutes AFTER giving first SC short-acting insulin dose (when pH >7.30, HCO3 >15, child eating) [CHBAH | 2024 | DKA | p. 112]."
      ],
      "red_flags": [
        "NEVER give an IV insulin bolus or sodium bicarbonate routinely in DKA — both significantly increase cerebral oedema mortality.",
        "If Glucose drops <4 mmol/L while acidotic, give 2 mL/kg 10% DW bolus — DO NOT stop the insulin infusion (stops ketogenesis clearing)."
      ],
      "wits_tertiary_note": "Notify CHBAH Paediatric Endocrinology for all newly diagnosed Type 1 DM & severe DKA (pH <7.10 → PICU/High Care monitoring).",
      "cross_links": [
        "chbah-hypoglycaemia",
        "chbah-electrolytes",
        "fluids-dka"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-febrile-seizures",
      "title": "Febrile Seizures (CHBAH <18m LP Rule)",
      "specialty_id": "neurology",
      "primary_label": "Neurology",
      "secondary_label": "Febrile Seizures",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 20 Febrile Seizures | pp. 113–114]",
      "key_rules": [
        "Definition: Seizure with fever ≥38°C in a neurologically normal child aged 6 months to 5 years without CNS infection or metabolic cause [CHBAH | 2024 | Febrile Seizures | p. 113].",
        "Simple (<10 min, generalised tonic-clonic, no recurrence within 24h) vs Complex (≥10 min, focal, or ≥2 seizures in 24h) [CHBAH | 2024 | Febrile Seizures | p. 113].",
        "CHBAH Mandatory LP Criteria: ALL children <18 months (due to high SA HIV/SAM/bacterial meningitis burden), ANY signs of meningism, prior antibiotic treatment masking meningitis, or febrile status epilepticus (>30 min) [CHBAH | 2024 | Febrile Seizures | p. 114]."
      ],
      "red_flags": [
        "Do NOT apply UK/US 'skip LP in 12–18m' guidelines blindly in SA — CHBAH mandates LP in ALL children <18 months with febrile seizures.",
        "Routine EEG, CT brain, or prophylactic anticonvulsants are NOT indicated for simple febrile seizures."
      ],
      "wits_tertiary_note": "Counsel parents on benign prognosis, recovery position, and when to return; treat underlying febrile source.",
      "cross_links": [
        "chbah-meningitis",
        "chbah-status-epilepticus"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-ge-formulas",
      "title": "Acute & Chronic Gastroenteritis + SA Milk Formulas",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology",
      "secondary_label": "Gastroenteritis & Milk Formulas",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 21–22 AGE, Chronic GE & Formulas | pp. 115–125]",
      "key_rules": [
        "CHBAH Ward 36A vs Ward 39 GEU admission criteria: admit to Ward 36A/inpatient if Na ≥155 mmol/L, K <2.5 mmol/L, urea >10 mmol/L, or SAM [CHBAH | 2024 | AGE | p. 115].",
        "SAM dehydration without shock: ReSoMal (or half-strength Hydrol: Na 43, K 20 mmol/L) 5 mL/kg q30min × 2h, then 5–10 mL/kg/h × 10h [CHBAH | 2024 | AGE | p. 118].",
        "SAM shock: ½ DD or RL+5%D at 15 mL/kg over 1 hour (reassess every 5–10 min for overload) [CHBAH | 2024 | AGE | p. 118].",
        "Zinc supplementation: <6 months 10 mg/day, ≥6 months 20 mg/day PO for 10–14 days [CHBAH | 2024 | AGE | p. 119].",
        "Stool osmotic gap = 290 − 2 × (Stool Na + Stool K): <50 mOsm/kg = secretory diarrhoea; >100 mOsm/kg = osmotic diarrhoea [CHBAH | 2024 | Chronic GE | p. 120].",
        "SA Specialised Milk Formulas (pp. 122–125): Extensively hydrolysed = Alfaré (MCT), Pepticate, Allernova Smooth; Amino acid = Neocate LCP, Aminova, Neocate Jr; High-MCT (84% MCT for chylothorax/LCFAD) = Monogen; Energy-dense = Infatrini (1 kcal/mL), Pediasure, Nutrini, Peptamen Jr [CHBAH | 2024 | Formulas | pp. 122–125]."
      ],
      "red_flags": [
        "Hypernatraemic dehydration (Na ≥155 mmol/L): correct Na slowly (≤0.5 mmol/L/h, max 10–12 mmol/L/24h) to avoid fatal cerebral oedema.",
        "Never use standard full-strength ORS or rapid 20 mL/kg 0.9% NaCl boluses in SAM."
      ],
      "wits_tertiary_note": "Use CHBAH Ward 39 GEU for stable mild-moderate dehydration (up to 72h); escalate immediately to Ward 36A if Na ≥155, K <2.5, urea >10, or SAM.",
      "cross_links": [
        "chbah-sam",
        "chbah-ward39",
        "fluids-dka"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-gord",
      "title": "Gastro-Oesophageal Reflux Disease (GORD)",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology",
      "secondary_label": "GORD",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 23 GORD | pp. 126–127]",
      "key_rules": [
        "Avoid routine Hexabrix contrast swallows or nuclear milk scans for uncomplicated infant regurgitation [CHBAH | 2024 | GORD | p. 126].",
        "Always reinforce supine sleep positioning for all infants <12 months (SIDS prevention) [CHBAH | 2024 | GORD | p. 126].",
        "PPI therapy (for true GORD with oesophagitis/FTT/ALTE): Omeprazole 1 mg/kg/day PO 30 min pre-meal (weight bands: 5–<10 kg = 5 mg, 10–<20 kg = 10 mg, ≥20 kg = 20 mg) [CHBAH | 2024 | GORD | p. 127]."
      ],
      "red_flags": [
        "Bilious vomiting, projectile vomiting at 3–6 weeks (pyloric stenosis), haematemesis, or bulging fontanelle are NOT simple GORD — investigate immediately."
      ],
      "wits_tertiary_note": "Trial 2–4 week cow's milk protein exclusion (or extensively hydrolysed formula) if refractory infant GORD with atopic features.",
      "cross_links": [
        "chbah-ge-formulas"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-haemophilia",
      "title": "Haemophilia A & B, Inhibitors & Emicizumab (Hemlibra)",
      "specialty_id": "haematology-oncology",
      "primary_label": "Haematology-Oncology",
      "secondary_label": "Haemophilia",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 24 Haemophilia | pp. 128–131]",
      "key_rules": [
        "Severity: Severe <1 U/dL (<1%), Moderate 1–5 U/dL, Mild >5–40 U/dL [CHBAH | 2024 | Haemophilia | p. 128].",
        "Factor VIII (Haemophilia A; 1 IU/kg raises level by +2%; t½ 8–12h): Minor bleed 15–25 IU/kg; Major/life-threatening 50 IU/kg [CHBAH | 2024 | Haemophilia | p. 129].",
        "Factor IX (Haemophilia B; 1 IU/kg raises level by +1.5%; t½ 16–24h): Minor bleed 15–20 IU/kg; Major 40 IU/kg [CHBAH | 2024 | Haemophilia | p. 129].",
        "ICH protocol (Haemophilia A): FVIII 50 IU/kg q8h × 3 days → q12h × 4 days → daily × 14 days (21 days total) — INFUSE FACTOR FIRST BEFORE CT SCAN! [CHBAH | 2024 | Haemophilia | p. 129].",
        "High-titre inhibitors (≥5 BU): Bypassing agents — rFVIIa (NovoSeven) 270 mcg/kg stat (severe/ICH) or 90 mcg/kg q3h; OR FEIBA 50 U/kg BD (75 U/kg ICH) [CHBAH | 2024 | Haemophilia | p. 130].",
        "Emicizumab (Hemlibra): Load 3 mg/kg/week SC × 4 weeks, then 1.5 mg/kg/wk OR 3 mg/kg q2w OR 6 mg/kg q4w [CHBAH | 2024 | Haemophilia | p. 131]."
      ],
      "red_flags": [
        "EMICIZUMAB + FEIBA BLACK BOX TRAP: AVOID FEIBA in patients on Emicizumab (fatal thrombosis & thrombotic microangiopathy [TMA] risk)! Use rFVIIa (NovoSeven) instead; if FEIBA unavoidable, max 50 IU/kg initial and ≤100 IU/kg/day.",
        "Emicizumab falsely shortens standard aPTT — use chromogenic FVIII assay with bovine reagents only."
      ],
      "wits_tertiary_note": "Contact CHBAH Haemophilia Comprehensive Care Centre immediately for any head trauma, neck/iliopsoas bleed, or inhibitor patient.",
      "cross_links": [
        "chbah-bleeding-itp"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-hiv",
      "title": "Paediatric HIV Diagnosis, DTG ART & Cotrimoxazole",
      "specialty_id": "hiv-tb",
      "primary_label": "HIV & TB",
      "secondary_label": "Paediatric HIV & ART",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 25 HIV | pp. 132–134]",
      "key_rules": [
        "Diagnosis: <24 months = 2× HIV PCR (birth, 10w, 6m, post-breastfeeding); ≥24 months = 2× Rapid/POCT assays [CHBAH | 2024 | HIV | p. 132].",
        "First-line SA ART: 0–28d (≥2 kg & ≥35w) = 3TC + AZT + NVP; >28d & ≥3 kg = ABC + 3TC + DTG; ≥10y & ≥30 kg = TLD (TDF + 3TC + DTG) [CHBAH | 2024 | HIV | p. 133].",
        "TB Co-treatment with Rifampicin: DOUBLE Dolutegravir to BD (q12h) and continue BD until 2 weeks AFTER rifampicin stops! If on LPV/r, super-boost with extra ritonavir (1:1 ratio) [CHBAH | 2024 | HIV | p. 133].",
        "Cotrimoxazole prophylaxis: ALL HIV-exposed/positive infants <12 months; 1–5y if WHO Stage 2–4 or CD4 <25% (stop once >25%); ≥5y if CD4 <200 or WHO 2–4 (stop once >200) [CHBAH | 2024 | HIV | p. 134]."
      ],
      "red_flags": [
        "Forgetting to double DTG to BD during Rifampicin TB therapy causes sub-therapeutic DTG levels, viral rebound, and integrase resistance.",
        "Never start Abacavir without checking for prior hypersensitivity; screen for TB before initiating ART."
      ],
      "wits_tertiary_note": "CHBAH Harriet Shezi Children's Clinic (HSCC) ext 8755 for complex ART switches, viral failure, or resistance genotyping.",
      "cross_links": [
        "chbah-tb",
        "chbah-pneumonia",
        "hiv-tb"
      ],
      "protocol_update": "[PROTOCOL UPDATE] Supersedes WHO 2013 LPV/r & EFV first-line regimens — DTG (ABC+3TC+DTG / TLD) is now universal SA first-line for >28d & ≥3 kg."
    },
    {
      "id": "chbah-hfnc",
      "title": "High-Flow Nasal Cannula (Airvo 2 Protocol)",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology & PICU",
      "secondary_label": "HFNC (Airvo 2)",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 26 HFNC Airvo 2 | pp. 136–142]",
      "key_rules": [
        "Circuit selection: Junior circuit <13 kg (max flow 25 L/min, temp locked at 34°C; Infant purple prongs <8 kg, Paediatric green prongs 8–13 kg); Adult circuit >13 kg [CHBAH | 2024 | HFNC | p. 137].",
        "Humidifier chamber: Use STERILE WATER ONLY (never 0.9% saline — salt crystals ruin the heater plate) [CHBAH | 2024 | HFNC | p. 138].",
        "Flow rate: 2 L/kg/min (first 10 kg; see Adv Resp for >10 kg); Start FiO2 at 60% and DO NOT exceed 60% — if FiO2 >60% is needed to maintain SpO2 >92%, prepare to INTUBATE [CHBAH | 2024 | HFNC | p. 139].",
        "Mandatory 1-hour review: Failure of RR and HR to drop within 60–90 minutes predicts HFNC failure [CHBAH | 2024 | HFNC | p. 140].",
        "Weaning protocol (every 4–6h once stable): Step FiO2 0.60 → 0.45 → 0.30, then stop directly to 2 L/min standard low-flow nasal prongs [CHBAH | 2024 | HFNC | p. 141]."
      ],
      "red_flags": [
        "HARD-WIRED INTUBATION TRIGGER: Needing FiO2 >60% on Airvo 2 to keep SpO2 >92% = HFNC failure → escalate to NIV/intubation immediately.",
        "Never use normal saline in the Airvo 2 humidifier chamber."
      ],
      "wits_tertiary_note": "Ensure NG tube is in situ to decompress gastric air insufflation; check Airvo 2 disinfection cycle between patients.",
      "cross_links": [
        "chbah-resp-support",
        "chbah-bronchiolitis",
        "chbah-pneumonia"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-electrolytes",
      "title": "Electrolyte Emergencies (HyperK, HypoK, HypoCa, HypoMg, HypoPO4)",
      "specialty_id": "emergency",
      "primary_label": "Emergencies & Trauma",
      "secondary_label": "Electrolyte Emergencies",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 27, 29, 31–33 Electrolytes | pp. 143–145, 151–153, 158–162]",
      "key_rules": [
        "Hyperkalaemia (>5.5 mmol/L, p. 144): 10% Ca gluconate 0.5–1 mL/kg IV (cardioprotection), IV Salbutamol 4 mcg/kg over 15 min q2h (or neb 2.5 mg <25 kg / 5 mg ≥25 kg), 8.4% NaHCO3 1–2 mmol/kg IV, Furosemide 1–2 mg/kg IV, Kayexalate 1 g/kg q6h PO/PR, Dextrose 20% 2.5–5 mL/kg/h + Insulin 0.2 U/g glucose (last resort) [CHBAH | 2024 | HyperK | p. 144].",
        "Hypokalaemia (p. 158): K 2.5–3.5 → PO 1–2 mmol/kg (Mist KCl infans = 3.5 mmol/5 mL); K <2.5 → IV 0.3 mmol/kg/h on cardiac monitor via 20 mL K+ Rider: (Wt × 0.3 × 4) / 2 mL of 10% KCl (2 mmol/mL) topped to 20 mL with 5% DW @ 5 mL/h × 4h [CHBAH | 2024 | HypoK | p. 158].",
        "Hypocalcaemia (pp. 151–153): Term <2.0 (iCa <1.10), Preterm <1.75 (iCa <1.0). Symptomatic neonate 1–2 mL/kg 10% Ca-gluconate diluted 1:1 over 10 min; Child 0.2–0.5 mL/kg (max 10 mL). 10% Ca-gluconate = 9.3 mg (0.23 mmol)/mL. ALWAYS check & correct Mg [CHBAH | 2024 | HypoCa | pp. 151–153].",
        "Hypomagnesaemia (<0.65 mmol/L, p. 160): Neonate 50% MgSO4 0.05–0.1 mL/kg (25–50 mg/kg) IV slow over 2–4h (max conc ≤30 mg/mL); Older child symptomatic 1–2 g (2–4 mL) over 5–10 min [CHBAH | 2024 | HypoMg | p. 160].",
        "Hypophosphataemia (pp. 161–162): Severe <0.32 mmol/L; Preterm <1500g at 4–5w with PO4 <1.3 & ALP >800 IU/L = Rickets of Prematurity → PO 45–60 mg/kg/d (Sandoz Phosphate 500 mg = 16 mmol; Lenolax PO 133 mg/mL); IV 0.2–0.3 mmol/kg over 6h (max 1 mmol/20 mL peripheral, 1 mmol/8 mL central) [CHBAH | 2024 | HypoPO4 | pp. 161–162]."
      ],
      "red_flags": [
        "NEVER push KCl undiluted IV — lethal cardiac arrest! Always use the 20 mL K+ Rider @ 5 mL/h on ECG monitor (max 0.3 mmol/kg/h).",
        "Hypocalcaemia will NOT correct if concurrent hypomagnesaemia is left untreated."
      ],
      "wits_tertiary_note": "Use the CHBAH Safety-Gated Electrolyte Calculator tab in this module to auto-compute the exact 20 mL K+ Rider volume and HyperK doses.",
      "cross_links": [
        "chbah-aki",
        "chbah-dka",
        "chbah-rickets"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-htn",
      "title": "Hypertensive Emergencies & Labetalol Infusion",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology & Nephrology",
      "secondary_label": "Hypertensive Emergency",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 28 Hypertensive Emergencies | pp. 146–150]",
      "key_rules": [
        "Uses AAP 2017 paediatric BP centile criteria (Stage 2 HTN ≥95th + 12 mmHg or ≥140/90 in ≥13y) [CHBAH | 2024 | HTN | p. 146].",
        "Controlled reduction rule: Lower BP by NO MORE THAN 25% of the planned reduction over the first 8 hours, and the remaining 75% over the next 12–24 hours [CHBAH | 2024 | HTN | p. 148].",
        "First-line IV Labetalol: Bolus 0.2 mg/kg IV over 2 min (may increase to 0.4–1.0 mg/kg, max 20 mg); Infusion 0.5–3 mg/kg/h [CHBAH | 2024 | HTN | p. 149].",
        "CHBAH Labetalol dilution: 20 mL of 5 mg/mL (100 mg) + 80 mL 0.9% NaCl or 5% DW = 1 mg/mL solution [CHBAH | 2024 | HTN | p. 149]."
      ],
      "red_flags": [
        "Rapid precipitous BP drop causes watershed cerebral ischaemia, cortical blindness, and acute kidney injury — never exceed 25% drop in first 8h.",
        "Avoid Labetalol in active severe asthma or decompensated heart block/cardiac failure."
      ],
      "wits_tertiary_note": "Admit to High Care/PICU for continuous arterial or q15min NIBP monitoring; investigate secondary renal/renovascular/coarctation causes.",
      "cross_links": [
        "chbah-aki",
        "chbah-cardiac-failure",
        "growth-bp"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-hypoglycaemia",
      "title": "Paediatric & Neonatal Hypoglycaemia",
      "specialty_id": "endocrinology",
      "primary_label": "Endocrinology & Neonatology",
      "secondary_label": "Hypoglycaemia",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 30 Hypoglycaemia | pp. 154–157]",
      "key_rules": [
        "Beyond neonate: Whipple's triad with glucose <3.3 mmol/L → draw CRITICAL SAMPLE FIRST (insulin, C-peptide, cortisol, GH, β-OHB, FFA, lactate, ammonia, acylcarnitine, urine ketones) before dextrose! [CHBAH | 2024 | Hypoglycaemia | p. 154].",
        "Child treatment: 10% DW 2–4 mL/kg IV bolus, then maintenance 6 mL/kg/h (= 10 mg/kg/min GIR); if adrenal crisis suspected → Hydrocortisone 2–3 mg/kg IV stat [CHBAH | 2024 | Hypoglycaemia | p. 155].",
        "Neonate (<48h): threshold <2.6 mmol/L → 10% DW 2.5 mL/kg IV bolus, then GIR 6–12 mg/kg/min [CHBAH | 2024 | Hypoglycaemia | p. 156].",
        "Glucose requirement >12 mg/kg/min strongly indicates congenital hyperinsulinism → Diazoxide 5–25 mg/kg/day PO divided q8–12h (+ chlorothiazide for fluid retention) [CHBAH | 2024 | Hypoglycaemia | p. 157]."
      ],
      "red_flags": [
        "Missing the 'critical sample' at the moment of hypoglycaemia loses the golden diagnostic window for hyperinsulinism, hypopituitarism, and IEM.",
        "NEVER give 50% dextrose IV bolus to neonates or small children (severe hyperosmolar rebound hypoglycaemia & vein necrosis)."
      ],
      "wits_tertiary_note": "Refer persistent neonatal hyperinsulinism (GIR >12 mg/kg/min) or unexplained recurrent hypoglycaemia to CHBAH Paediatric Endocrinology.",
      "cross_links": [
        "chbah-dka",
        "chbah-sam",
        "chbah-dsd"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-ipc",
      "title": "Infection Prevention & Control (IPC)",
      "specialty_id": "infectious-diseases",
      "primary_label": "Infectious Diseases",
      "secondary_label": "IPC & Isolation",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 34 IPC | pp. 163–169]",
      "key_rules": [
        "Transmission-based precautions: Contact (MRSA, VRE, CRE, rotavirus, RSV), Droplet (meningococcus, pertussis, influenza, mumps), Airborne (PTB, measles, varicella — N95 respirator + negative pressure/open ventilation) [CHBAH | 2024 | IPC | pp. 163–166].",
        "Drug-susceptible PTB isolation: Airborne precautions for at least 2 weeks on effective anti-TB therapy with clinical improvement [CHBAH | 2024 | IPC | p. 167].",
        "MDR/XDR-TB isolation: Continue airborne precautions until 2 consecutive negative sputum cultures/smears [CHBAH | 2024 | IPC | p. 167]."
      ],
      "red_flags": [
        "Always notify IPC nurse immediately for CRE (carbapenem-resistant Enterobacterales), measles, meningococcal disease, or MDR-TB."
      ],
      "wits_tertiary_note": "Verify adult caregivers/lodgers on paediatric wards for active cough — adult caregivers are a primary source of nosocomial TB transmission.",
      "cross_links": [
        "chbah-ams",
        "chbah-tb",
        "nuttall-id"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-ie",
      "title": "Infective Endocarditis (IE)",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology & Infectious Diseases",
      "secondary_label": "Infective Endocarditis",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 35 Infective Endocarditis | pp. 170–172]",
      "key_rules": [
        "Draw 3 separate blood culture sets spaced over 12 hours (different venipuncture sites) before antibiotics if clinically stable [CHBAH | 2024 | IE | p. 170].",
        "Alert CHBAH NHLS Microbiology (ext 8003) to hold blood cultures for >5 days (HACEK / fastidious organisms) [CHBAH | 2024 | IE | p. 170].",
        "Duration: 4–6 weeks of targeted bactericidal IV antibiotics [CHBAH | 2024 | IE | p. 171].",
        "Dental prophylaxis (high-risk CHD / prosthetic valves / prior IE only): Amoxicillin 50 mg/kg PO (max 2 g) 30–60 minutes prior to procedure [CHBAH | 2024 | IE | p. 172]."
      ],
      "red_flags": [
        "Never start empiric antibiotics for suspected subacute IE before drawing 3 sets of blood cultures (culture-negative IE dramatically worsens outcomes)."
      ],
      "wits_tertiary_note": "Call CHBAH NHLS Microbiology ext 8003 directly and book urgent Cardiology transthoracic/transoesophageal echo.",
      "cross_links": [
        "chbah-rheumatic-fever",
        "chbah-ams"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-palf",
      "title": "Paediatric Acute Liver Failure (PALF)",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology & PICU",
      "secondary_label": "Acute Liver Failure",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 36 Liver Failure | pp. 173–175]",
      "key_rules": [
        "PALF criteria (no prior chronic liver disease): INR >1.5 WITH hepatic encephalopathy, OR INR >2.0 WITHOUT encephalopathy (uncorrected by Vit K) [CHBAH | 2024 | PALF | p. 173].",
        "Fluids: Restrict to 80% maintenance (dextrose-containing to keep HGT 4–8 mmol/L) [CHBAH | 2024 | PALF | p. 174].",
        "Standard medical bundle: IV Vitamin K 5–10 mg daily, IV Pantoprazole 1 mg/kg q12h (or 2 mg/kg/d continuous infusion), Lactulose 5–10 mL q6h PO/NG, Oral Gentamicin 50 mg/kg/d q4h (gut decontamination) [CHBAH | 2024 | PALF | p. 174].",
        "Antimicrobials & NAC: Empiric IV Cefotaxime + add Fluconazole on Day 3 if deteriorating + Aciclovir 10 mg/kg q8h if indeterminate/neonatal + N-acetylcysteine (NAC) infusion [CHBAH | 2024 | PALF | p. 175].",
        "Seizures in PALF: Phenytoin or Levetiracetam (avoid hepatotoxic valproate & sedating benzos) [CHBAH | 2024 | PALF | p. 175]."
      ],
      "red_flags": [
        "DO NOT routinely transfuse FFP to 'fix' the INR unless active bleeding or invasive procedure — INR is your key prognostic/transplant marker!",
        "Avoid Sodium Valproate (hepatotoxic) and excess sedation that masks worsening encephalopathy."
      ],
      "wits_tertiary_note": "Early referral to Wits Donald Gordon Medical Centre (WDGMC) Paediatric Liver Transplant Unit for ANY child meeting PALF criteria (INR ≥2.0 or encephalopathy).",
      "cross_links": [
        "chbah-ascites",
        "chbah-cholestasis",
        "palf-guide"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-sam",
      "title": "Severe Acute Malnutrition (SAM — CHBAH 10 Steps)",
      "specialty_id": "gastroenterology",
      "primary_label": "Nutrition & Gastroenterology",
      "secondary_label": "Severe Acute Malnutrition",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 37 SAM | pp. 176–181]",
      "key_rules": [
        "Diagnosis (6–59m): MUAC <115 mm, WHZ <−3 SD, or bilateral nutritional pedal oedema [CHBAH | 2024 | SAM | p. 176].",
        "Hypoglycaemia (<3.0 mmol/L): 03:00 AM HGT check is MANDATORY; feed q2–3h day & night [CHBAH | 2024 | SAM | p. 177].",
        "Hypothermia (<35.0°C axilla / <35.5°C rectal): active rewarming + kangaroo care + check HGT & sepsis [CHBAH | 2024 | SAM | p. 177].",
        "Rehydration (no shock): ReSoMal is unavailable at CHBAH → use half-strength Hydrol (Na 43 mmol/L, K 20 mmol/L) 5 mL/kg q30min × 2h, then 5–10 mL/kg/h × 10h [CHBAH | 2024 | SAM | p. 178].",
        "SAM Shock: ½ DD or RL+5%D at 15 mL/kg over 1 hour; reassess q5–10min — STOP immediately if HR rises ≥25 bpm or RR rises ≥5/min (fluid overload!). If no response, transfuse whole blood 10 mL/kg over 3h [CHBAH | 2024 | SAM | p. 178].",
        "Transfusion: PRBC 10 mL/kg over 3h ONLY if Hb <4 g/dL (or 4–6 g/dL with respiratory distress) [CHBAH | 2024 | SAM | p. 179].",
        "Micronutrients & Feeds: 50% MgSO4 0.3 mL/kg IM Day 1 (max 2 mL); Vit A 50k (<6m) / 100k (6–12m) / 200k (>12m) IU; Iron 3 mg/kg/d ONLY in rehabilitation phase (never stabilisation!); F-75 → F-100 (up to 175–220 kcal/kg/d) [CHBAH | 2024 | SAM | pp. 179–181]."
      ],
      "red_flags": [
        "HARD-WIRED FLUID LOCK: NEVER give standard 20 mL/kg rapid isotonic boluses in SAM — precipitates fatal heart failure!",
        "NEVER start iron during the stabilisation phase (promotes bacterial growth & oxidative stress)."
      ],
      "wits_tertiary_note": "Admit all complicated SAM directly to Ward 36A / inpatient (excluded from Ward 39 Sleepover); mandatory 03:00 AM HGT chart.",
      "cross_links": [
        "chbah-ge-formulas",
        "chbah-hypoglycaemia",
        "fluids-dka"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-meningitis",
      "title": "Bacterial, Viral & TB Meningitis (CHBAH CSF Norms)",
      "specialty_id": "infectious-diseases",
      "primary_label": "Infectious Diseases & Neurology",
      "secondary_label": "Meningitis",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 38 Meningitis | pp. 182–184]",
      "key_rules": [
        "CHBAH NHLS CSF Normal Ranges: Neutrophils/Lymphocytes/RBCs = 0/µL (preterm <12, term <10); Glucose 60–80% of plasma; Protein 0.15–0.40 g/L; CSF ADA >6 U/L is suggestive of TB meningitis [CHBAH | 2024 | Meningitis | p. 182].",
        "Empiric therapy: Ceftriaxone 100 mg/kg/d IV divided q12h (AVOID in neonates receiving IV calcium — use Cefotaxime 200 mg/kg/d div q8h) + Ampicillin 200 mg/kg/d q6h to cover Listeria in neonates/infants [CHBAH | 2024 | Meningitis | p. 183].",
        "Suspected HSV encephalitis: IV Aciclovir 10 mg/kg q8h for 21 days [CHBAH | 2024 | Meningitis | p. 183].",
        "Duration: Gram-positive 10–14 days, Gram-negative 21 days; if rule-out meningitis with negative CSF/cultures and improving, STOP antibiotics ≤72h [CHBAH | 2024 | Meningitis | p. 184]."
      ],
      "red_flags": [
        "NEVER administer Ceftriaxone simultaneously with calcium-containing IV solutions (RL/Balsol/TPN) in neonates (fatal pulmonary/renal precipitates).",
        "Restrict fluids to 60–80% maintenance if SIADH develops (check daily Na and urine osmolality)."
      ],
      "wits_tertiary_note": "Send CSF for MCS, chemistry, BioFire/PCR (where indicated), and GeneXpert Ultra + ADA (>6 U/L) in any subacute presentation.",
      "cross_links": [
        "chbah-febrile-seizures",
        "chbah-tb",
        "chbah-coma-icp"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-myocarditis",
      "title": "Acute Myocarditis",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Myocarditis",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 39 Myocarditis | pp. 185–186]",
      "key_rules": [
        "Suspect in unexplained tachycardia, gallop rhythm, hepatomegaly, cardiomegaly, low-voltage ECG, or shock mimicking bronchiolitis/sepsis [CHBAH | 2024 | Myocarditis | p. 185].",
        "Biomarkers: Troponin T >52 ng/L, AST >100 U/L (hepatic congestion/myocyte injury) [CHBAH | 2024 | Myocarditis | p. 185].",
        "Management: Strict fluid restriction, cautious inotropes (Dobutamine/Milrinone), Digoxin 0.01 mg/kg/d (caution — increased toxicity risk), IVIG 1–2 g/kg, AVOID steroids during active viral replication phase [CHBAH | 2024 | Myocarditis | p. 186]."
      ],
      "red_flags": [
        "Myocarditis frequently masquerades as wheezy bronchiolitis or pneumonia — ALWAYS palpate the liver edge and check HR vs fever!",
        "Avoid steroids in acute viral phase unless biopsy-proven eosinophilic/giant-cell or MIS-C."
      ],
      "wits_tertiary_note": "Early CHBAH Paediatric Cardiology echo and PICU transfer — high risk of sudden ventricular arrhythmia.",
      "cross_links": [
        "chbah-cardiac-failure",
        "chbah-arrhythmia"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-nephrotic",
      "title": "Nephrotic Syndrome",
      "specialty_id": "nephrology",
      "primary_label": "Nephrology",
      "secondary_label": "Nephrotic Syndrome",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 40 Nephrotic Syndrome | pp. 188–189]",
      "key_rules": [
        "Diagnostic triad: Spot urine Protein:Creatinine Ratio (PCR) >0.2 g/mmol, Serum Albumin <25 g/L, generalised oedema [CHBAH | 2024 | Nephrotic | p. 188].",
        "Severe symptomatic oedema/intravascular depletion: 20% Albumin 1 g/kg IV over 6 hours + IV Furosemide 1–2 mg/kg mid/post-infusion [CHBAH | 2024 | Nephrotic | p. 188].",
        "First-line immunosuppression: Prednisone 2 mg/kg/day (max 60 mg) × 8 weeks — discuss/refer to Paediatric Renal first (SA high prevalence of non-minimal change / FSGS / secondary causes: Hep B, HIV, syphilis) [CHBAH | 2024 | Nephrotic | p. 189].",
        "Intercurrent infection rule: Omit MMF during severe infection, but NEVER abruptly omit Prednisone (adrenal crisis risk — double to stress dose if unwell!) [CHBAH | 2024 | Nephrotic | p. 189]."
      ],
      "red_flags": [
        "NEVER stop Prednisone abruptly during infection — risk of fatal Addisonian adrenal crisis.",
        "Watch for spontaneous bacterial peritonitis (Pneumococcus) and renal vein/cerebral venous thrombosis."
      ],
      "wits_tertiary_note": "Screen all new SA nephrotic children for HIV, Hep B, RPR, ASOT, C3/C4, ANA and refer to CHBAH Paediatric Nephrology.",
      "cross_links": [
        "chbah-aki",
        "chbah-ascites"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-neutropaenia",
      "title": "Chemotherapy-Induced Febrile Neutropaenia",
      "specialty_id": "haematology-oncology",
      "primary_label": "Haematology-Oncology",
      "secondary_label": "Febrile Neutropaenia",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 41 Febrile Neutropaenia | pp. 190–193]",
      "key_rules": [
        "ANC <1500/µL (severe <500, profound <100). Fever = single temp ≥38.5°C OR ≥38.0°C sustained for 1 hour. STRICTLY NO rectal temperatures and NO PR exams! [CHBAH | 2024 | Neutropaenia | p. 190].",
        "Golden Hour IV Empiric Monotherapy (<60 min): Pip-Taz 100 mg/kg q8h OR Ceftazidime 50 mg/kg q8h OR Meropenem 40 mg/kg q8h [CHBAH | 2024 | Neutropaenia | p. 191].",
        "Vancomycin 20 mg/kg q12h ONLY for specific indications (line infection, severe mucositis, SSTI, shock, known MRSA) — STOP at 48–72h if Gram+ cultures negative; check trough pre-3rd dose [CHBAH | 2024 | Neutropaenia | p. 191].",
        "Amphotericin B deoxycholate (1.5 mg/kg/d) CHBAH Nephroprotection Bundle: Mannitol 0.5 g/kg prime + 20h slow infusion with 25 mg Solucortef + 3 L/m²/24h NS with KCl, KPO4 & MgSO4 supplementation [CHBAH | 2024 | Neutropaenia | p. 193]."
      ],
      "red_flags": [
        "NEVER take a rectal temperature or perform a digital rectal exam in a neutropaenic child (mucosal tear → lethal Gram-negative sepsis).",
        "Antibiotics MUST hang within 60 minutes of triage — never wait for FBC results if known chemo patient."
      ],
      "wits_tertiary_note": "CHBAH Paediatric Haem-Onc AMS round every Thursday 09:00; draw paired peripheral + central line blood cultures.",
      "cross_links": [
        "chbah-onc-emerg",
        "chbah-ams",
        "chbah-sepsis"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-onc-emerg",
      "title": "Oncologic Emergencies (TLS, Hyperleukocytosis, SVC, Cord Compression)",
      "specialty_id": "haematology-oncology",
      "primary_label": "Haematology-Oncology",
      "secondary_label": "Oncologic Emergencies",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 42 Oncologic Emergencies | pp. 194–199]",
      "key_rules": [
        "Cairo-Bishop Tumour Lysis Syndrome (TLS): ≥2 of Uric acid ≥0.44 mmol/L, K ≥6.0 mmol/L, PO4 ≥2.1 mmol/L, Ca ≤1.75 mmol/L. Tx: K-free hydration 2–3 L/m²/d (target UOP >100 mL/m²/h), Allopurinol 300 mg/m²/d OR Rasburicase (CONTRAINDICATED in G6PD deficiency!) [CHBAH | 2024 | Onc Emerg | pp. 195–196].",
        "Hyperleukocytosis (WCC >100×10⁹/L): Hyperhydration + avoid PRBC transfusions (precipitates leukostasis stroke/pulmonary failure) [CHBAH | 2024 | Onc Emerg | p. 194].",
        "APL (Acute Promyelocytic Leukaemia) DIC: Start ATRA 25 mg/m²/day IMMEDIATELY on suspicion (before genetic confirmation) [CHBAH | 2024 | Onc Emerg | p. 197].",
        "Spinal Cord Compression: IV Dexamethasone 1–2 mg/kg stat + urgent whole-spine MRI [CHBAH | 2024 | Onc Emerg | p. 198].",
        "SVC / Superior Mediastinal Syndrome (SMS): DO NOT SEDATE or lay flat (airway collapse!); establish femoral/lower-limb IV access only [CHBAH | 2024 | Onc Emerg | p. 198].",
        "Brain tumour raised ICP: IV Dexamethasone 2 mg/kg/day divided q6h + isotonic 0.9% NaCl [CHBAH | 2024 | Onc Emerg | p. 199]."
      ],
      "red_flags": [
        "SVC / Mediastinal Mass: NEVER sedate or give general anaesthesia for biopsy — catastrophic airway collapse!",
        "Rasburicase causes severe haemolysis/methaemoglobinaemia in G6PD deficiency — screen G6PD first."
      ],
      "wits_tertiary_note": "Immediate CHBAH Paediatric Oncology registrar/consultant call for any new mass, mediastinal widening, or WCC >100.",
      "cross_links": [
        "chbah-neutropaenia",
        "chbah-electrolytes"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-ward39",
      "title": "CHBAH Ward 39 Sleepover (PSSW 48h / GEU 72h)",
      "specialty_id": "emergency",
      "primary_label": "Emergencies & Trauma",
      "secondary_label": "Ward 39 Sleepover Criteria",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 43 Ward 39 Sleepover | pp. 200–202]",
      "key_rules": [
        "Eligibility: Age <14 years, weight >4 kg, adult lodger ≥18 years (and NOT pregnant ≥32 weeks); Max stay PSSW 48h / GEU 72h [CHBAH | 2024 | Ward 39 | p. 200].",
        "Strict Exclusions (must admit to main inpatient ward): Age <6 weeks or weight <4 kg, requiring IV antibiotics, SpO2 ≤90%, SAM with oedema, K <2.6 mmol/L, Na >150 mmol/L, status epilepticus, or parasuicide without psychiatry clearance [CHBAH | 2024 | Ward 39 | pp. 201–202]."
      ],
      "red_flags": [
        "Never transfer an infant <6 weeks, <4 kg, or any child on IV antibiotics or with SpO2 ≤90% to Ward 39 Sleepover."
      ],
      "wits_tertiary_note": "CHBAH-specific patient flow protocol preventing unsafe short-stay transfers; escalate directly to Ward 36A/inpatient if any exclusion applies.",
      "cross_links": [
        "chbah-ge-formulas",
        "chbah-sam"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-pleural-effusion",
      "title": "Pleural Effusion, Empyema & Alteplase Fibrinolysis",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology",
      "secondary_label": "Pleural Effusion & Empyema",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 44 Pleural Effusion | pp. 203–205]",
      "key_rules": [
        "Light's criteria (Exudate if ≥1): Pleural/Serum Protein >0.5, Pleural/Serum LDH >0.6, or Pleural LDH >2/3 upper limit of normal serum LDH [CHBAH | 2024 | Pleural Effusion | p. 203].",
        "Empiric IV antibiotic: Co-amoxiclav 30 mg/kg q8h IV (total 4–6 weeks for empyema) [CHBAH | 2024 | Pleural Effusion | p. 204].",
        "Re-expansion pulmonary oedema safety rule: Clamp intercostal drain (ICD) for 1 hour after draining 10 mL/kg [CHBAH | 2024 | Pleural Effusion | p. 204].",
        "Intrapleural Fibrinolysis (loculated empyema): Alteplase 4 mg (1–2 mg in infants) in 20–40 mL 0.9% NaCl × 6 doses q12h — clamp ICD for 1 hour after each instillation [CHBAH | 2024 | Pleural Effusion | p. 205]."
      ],
      "red_flags": [
        "Drainage >10 mL/kg without clamping risks acute re-expansion pulmonary oedema — always clamp ICD for 1 hour.",
        "Always send pleural fluid for TB GeneXpert, ADA, MCS, and cytology in SA."
      ],
      "wits_tertiary_note": "Consult CHBAH Paediatric Pulmonology / Paediatric Surgery if failed fibrinolysis after 6 doses (VATS decortication).",
      "cross_links": [
        "chbah-pneumonia",
        "chbah-pneumothorax",
        "chbah-tb"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-pneumonia",
      "title": "Community-Acquired Pneumonia, Atypical & PCP/CMV",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology",
      "secondary_label": "Pneumonia & PCP",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 45 Pneumonia | pp. 206–210]",
      "key_rules": [
        "First-line CAP: Outpatient PO Amoxicillin 30 mg/kg q8h × 5 days; Inpatient IV Ampicillin 50 mg/kg q6h [CHBAH | 2024 | Pneumonia | p. 207].",
        "Infants <3 months: IV Ampicillin + Gentamicin OR Cefotaxime 100 mg/kg/d [CHBAH | 2024 | Pneumonia | p. 207].",
        "Atypical pneumonia: <1 year Erythromycin 10 mg/kg q6h × 10–14d; >1 year Azithromycin 10 mg/kg daily × 3d [CHBAH | 2024 | Pneumonia | p. 208].",
        "Suspected PCP (HIV-exposed/positive infant with severe tachypnoea & hypoxia): Co-trimoxazole 10 mg/kg TMP load then 5 mg/kg q6h × 14–21d + Prednisone 2 mg/kg/d × 1w then taper 1w + consider CMV IV Ganciclovir 5 mg/kg q12h × 14–21d [CHBAH | 2024 | Pneumonia | p. 209].",
        "ICU transfer triggers: SpO2 <90% despite FiO2 >60%, or PaO2:FiO2 <100 [CHBAH | 2024 | Pneumonia | p. 210]."
      ],
      "red_flags": [
        "In South Africa, ANY HIV-exposed/positive infant 2–6 months old with severe hypoxia and clear/diffuse CXR = treat empirically for PCP + consider CMV immediately!"
      ],
      "wits_tertiary_note": "Check HIV PCR/rapid test on every child admitted with severe pneumonia; add CMV viral load if ventilated or failing PCP therapy.",
      "cross_links": [
        "chbah-hiv",
        "chbah-hfnc",
        "chbah-pleural-effusion"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-pneumothorax",
      "title": "Pneumothorax & Tension Decompression",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology & Trauma",
      "secondary_label": "Pneumothorax",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 46 Pneumothorax | pp. 211–212]",
      "key_rules": [
        "Small (<15%) clinically stable pneumothorax: 100% O2 (nitrogen washout) + close observation [CHBAH | 2024 | Pneumothorax | p. 211].",
        "Tension pneumothorax (clinical diagnosis — DO NOT wait for CXR!): Immediate needle decompression at 2nd ICS mid-clavicular line (just above rib), followed by definitive intercostal drain (ICD) in 4th–5th ICS anterior axillary line (triangle of safety) [CHBAH | 2024 | Pneumothorax | p. 212]."
      ],
      "red_flags": [
        "Never delay needle decompression for a CXR in a hypotensive, hypoxic child with tracheal deviation and absent unilateral breath sounds."
      ],
      "wits_tertiary_note": "Connect ICD to underwater seal drain and confirm lung re-expansion on post-procedure CXR.",
      "cross_links": [
        "chbah-pleural-effusion",
        "chbah-resp-support",
        "apls"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-psbi",
      "title": "Possible Serious Bacterial Infection (pSBI 0–59 days)",
      "specialty_id": "neonatology",
      "primary_label": "Neonatology",
      "secondary_label": "pSBI (0–59 Days)",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 47 pSBI | pp. 213–214]",
      "key_rules": [
        "Applies to young infants 0–59 days presenting with fever ≥38°C, hypothermia <35.5°C, fast breathing ≥60/min, severe chest indrawing, poor feeding, or lethargy/convulsions [CHBAH | 2024 | pSBI | p. 213].",
        "Empiric IV regimen: Cefotaxime 50 mg/kg + Ampicillin 50 mg/kg (covers GBS, E. coli, Listeria) [CHBAH | 2024 | pSBI | p. 214]."
      ],
      "red_flags": [
        "Young infants <60 days decompensate silently — perform full septic workup (including LP if stable) and start IV antibiotics immediately."
      ],
      "wits_tertiary_note": "Cross-check with NDoH Sono 2024 neonatal sepsis duration & LOS Meropenem guidelines.",
      "cross_links": [
        "sono-2024",
        "chbah-meningitis",
        "chbah-sepsis"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-rheumatic-fever",
      "title": "Acute Rheumatic Fever (2015 Revised Jones Criteria)",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology & Rheumatology",
      "secondary_label": "Acute Rheumatic Fever",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 48 Rheumatic Fever | pp. 215–218]",
      "key_rules": [
        "South Africa = Moderate/High-Risk population (2015 Revised Jones): Major = Carditis (clinical or subclinical echo), Arthritis (monoarthritis OR polyarthritis OR polyarthralgia), Chorea, Erythema marginatum, Subcutaneous nodules; Minor = Monoarthralgia, Fever ≥38.0°C, ESR ≥30 mm/h or CRP ≥30 mg/L, prolonged PR interval [CHBAH | 2024 | ARF | p. 216].",
        "Secondary prophylaxis (mandatory): Benzathine Penicillin G IM every 4 weeks — 1.2 MU (>20 kg) or 600,000 U (<20 kg) [CHBAH | 2024 | ARF | p. 218]."
      ],
      "red_flags": [
        "Using low-risk Jones cut-offs (fever ≥38.5°C, ESR ≥60, polyarthritis only) misses ARF in South African children — ALWAYS use Moderate/High-Risk thresholds!"
      ],
      "wits_tertiary_note": "Notify ARF as a Category 2 notifiable condition in SA and enrol on CHBAH Rheumatic Heart Disease register.",
      "cross_links": [
        "chbah-arthritis",
        "chbah-ie"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-rickets",
      "title": "Rickets (Calciopaenic vs Phosphopaenic)",
      "specialty_id": "endocrinology",
      "primary_label": "Endocrinology",
      "secondary_label": "Rickets",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 49 Rickets | pp. 219–220]",
      "key_rules": [
        "Calciopaenic Rickets (Vit D / Ca deficiency): ↓Ca, ↓/Normal PO4, ↑↑ALP, ↑PTH, ↓25-OH Vitamin D [CHBAH | 2024 | Rickets | p. 219].",
        "Phosphopaenic Rickets (XLH / Fanconi / renal PO4 wasting): Normal Ca, ↓↓PO4, ↑ALP, Normal PTH, Normal 25-OH Vitamin D [CHBAH | 2024 | Rickets | p. 219].",
        "Treatment (Nutritional Vit D deficiency): Vitamin D2 2,000–5,000 IU/day PO + Calcium supplementation; reassess biochemistry & wrist X-ray at 8 weeks [CHBAH | 2024 | Rickets | p. 220]."
      ],
      "red_flags": [
        "Check serum phosphate and ALP at 4–5 weeks in all ex-preterms <1500g (PO4 <1.3 + ALP >800 IU/L = Rickets of Prematurity)."
      ],
      "wits_tertiary_note": "Refer non-healing rickets at 8 weeks or phosphopaenic biochemical profile to CHBAH Paediatric Endocrinology / Nephrology.",
      "cross_links": [
        "chbah-electrolytes"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-sepsis",
      "title": "Sepsis & Septic Shock (Phoenix 2024 + CHBAH Dilutions)",
      "specialty_id": "picu",
      "primary_label": "PICU & Emergencies",
      "secondary_label": "Sepsis & Septic Shock",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 50 Sepsis & Septic Shock | pp. 221–228]",
      "key_rules": [
        "Phoenix Sepsis Criteria (2024): Sepsis = suspected/confirmed infection + Phoenix Sepsis Score ≥2 (Respiratory, Cardiovascular, Coagulation, Neurological); Septic Shock = Sepsis with CV subscore ≥1 [CHBAH | 2024 | Sepsis | p. 222].",
        "Fluid resuscitation: Isotonic crystalloid 10–20 mL/kg (up to 40–60 mL/kg in 1st hour ONLY if PICU/ventilator access available; stop immediately if hepatomegaly/crepitations) [CHBAH | 2024 | Sepsis | p. 223].",
        "First-line vasoactive: Noradrenaline OR Adrenaline 0.05–1 mcg/kg/min (can start peripherally/IO while securing central access). DOPAMINE IS NOT RECOMMENDED IN SEPTIC SHOCK (increased mortality) [CHBAH | 2024 | Sepsis | p. 224].",
        "[DILUTION STANDARD: CHBAH 200 mL / 160 mL Bag — NOT 50 mL Syringe-Driver] CHBAH Standard Dilution Table (p. 228): Epinephrine SS 5 / DS 10 / QS 20 mg in 200 mL (÷25 / 50 / 100); Norepinephrine SS 4 / DS 8 / QS 16 mg in 160 mL (÷20 / 40 / 80); Dobutamine SS 250 / DS 500 mg in 200 mL (÷1250 / 2500) [CHBAH | 2024 | Sepsis | p. 228].",
        "Refractory shock steroids: IV Hydrocortisone 50 mg/m²/d or 0.5–1 mg/kg q6h (max 200 mg/d) if requiring ≥0.25 mcg/kg/min Epi or Norepi [CHBAH | 2024 | Sepsis | p. 225].",
        "Resuscitation targets: pH >7.25, Lactate <2 mmol/L, iCa >1.0 mmol/L, Glucose 4–10 mmol/L, ScvO2 70–85%, UOP ≥1 mL/kg/h [CHBAH | 2024 | Sepsis | p. 226]."
      ],
      "red_flags": [
        "DOPAMINE WARNING: Do NOT use Dopamine as first-line in paediatric septic shock (higher mortality vs Adrenaline/Noradrenaline).",
        "Check ionised Ca (>1.0) — hypocalcaemia renders catecholamines ineffective!"
      ],
      "wits_tertiary_note": "Use the CHBAH Vasoactive Dilution Calculator tab in this module to compute exact mL/h for SS/DS/QS concentrations.",
      "cross_links": [
        "chbah-ams",
        "chbah-cardiac-failure",
        "apls"
      ],
      "protocol_update": "[PROTOCOL UPDATE] Supersedes SIRS-based sepsis & WHO 2013 dopamine inotrope guidance — Phoenix Sepsis Score ≥2 & Adrenaline/Noradrenaline first-line."
    },
    {
      "id": "chbah-dsd",
      "title": "Disorders of Sex Development (DSD) & CAH Crisis",
      "specialty_id": "endocrinology",
      "primary_label": "Endocrinology & Neonatology",
      "secondary_label": "DSD & CAH",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 51 DSD | pp. 230–232]",
      "key_rules": [
        "External Genitalia Score (EGS) 1.5–10 warrants formal DSD evaluation; delay gender assignment until multidisciplinary team review [CHBAH | 2024 | DSD | p. 230].",
        "Investigations: Draw 17-OHP and U&E at 72 hours of life (earlier 17-OHP gives false-positives from maternal/birth stress), karyotype, pelvic ultrasound [CHBAH | 2024 | DSD | p. 231].",
        "CAH Maintenance: Fludrocortisone 50 mcg/d, NaCl 5 mmol/kg/d, Hydrocortisone 15–20 mg/m²/d divided TDS [CHBAH | 2024 | DSD | p. 232].",
        "Salt-wasting Adrenal Crisis (↓Na, ↑K, hypoglycaemia, shock): IV Hydrocortisone 50 mg/m² bolus + 50 mg/m²/24h infusion + 0.9% NaCl resuscitation + dextrose [CHBAH | 2024 | DSD | p. 232]."
      ],
      "red_flags": [
        "Any neonate with ambiguous genitalia AND vomiting/hyponatraemia/hyperkalaemia at Day 7–14 = Salt-Wasting CAH Crisis until proven otherwise!"
      ],
      "wits_tertiary_note": "Urgent CHBAH Paediatric Endocrinology DSD multidisciplinary team referral; counsel parents sensitively using neutral language.",
      "cross_links": [
        "chbah-hypoglycaemia",
        "chbah-electrolytes"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-status-epilepticus",
      "title": "Status Epilepticus (CHBAH 5-Line Ladder)",
      "specialty_id": "neurology",
      "primary_label": "Neurology & Emergencies",
      "secondary_label": "Status Epilepticus",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 52 Status Epilepticus | pp. 233–235]",
      "key_rules": [
        "Line 1 (0–5 min): Benzodiazepine (IV Lorazepam 0.1 mg/kg or Buccal/IV Midazolam 0.1–0.3 mg/kg) — MAXIMUM 2 doses [CHBAH | 2024 | Status | p. 233].",
        "Line 2 (10–15 min): IV Sodium Valproate 20–40 mg/kg (or Phenobarbitone 15 mg/kg in infants/liver disease) [CHBAH | 2024 | Status | p. 234].",
        "Line 3 (20–30 min): IV Phenytoin 18 mg/kg over 45 min in 0.9% NaCl ONLY (precipitates in dextrose!) on cardiac monitor [CHBAH | 2024 | Status | p. 234].",
        "Line 4: IV Phenobarbitone 15–20 mg/kg OR IV Levetiracetam 20 mg/kg (max 2.5 g) [CHBAH | 2024 | Status | p. 235].",
        "Line 5 (Refractory SE — PICU/Intubate): Midazolam 0.15 mg/kg load + 0.02–0.4 mg/kg/h (up to 1.8 mg/kg/h), Thiopentone, or Propofol (short-term only) [CHBAH | 2024 | Status | p. 235]."
      ],
      "red_flags": [
        "NEVER exceed 2 doses of benzodiazepines (causes respiratory depression without stopping refractory status).",
        "Phenytoin is INCOMPATIBLE with dextrose solutions — flush line with 0.9% NaCl before and after."
      ],
      "wits_tertiary_note": "Always check bedside HGT, Na, Ca, Mg immediately; involve PICU early if seizing beyond Line 2.",
      "cross_links": [
        "chbah-febrile-seizures",
        "chbah-coma-icp",
        "chbah-meningitis"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-scan",
      "title": "Suspected Child Abuse & Neglect (SCAN — SA Legal & PEP)",
      "specialty_id": "social-community",
      "primary_label": "Social & Community Paediatrics",
      "secondary_label": "SCAN & Sexual Assault",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 53 SCAN | pp. 237–243]",
      "key_rules": [
        "Clinical approach mnemonic: SCIRDUB (Safety, Consent, Interview/History, Record/Document, Do exam/forensics, Undertake tests/PEP, Bring in MDT/Social work) [CHBAH | 2024 | SCAN | p. 237].",
        "SAECK Forensic Evidence Windows: Oral ≤12 hours, Anal ≤24 hours, Genital pre-pubertal ≤72 hours / pubertal ≤120 hours [CHBAH | 2024 | SCAN | p. 239].",
        "Mandatory SA Legal Forms: Form 22 (Section 110, Children's Act — mandatory reporting to DSD/designated child protection) + J88 (Section 54, Sexual Offences Act — medico-legal report) [CHBAH | 2024 | SCAN | p. 240].",
        "STI PEP: Ceftriaxone 125 mg (<45 kg) / 250 mg (≥45 kg) IM stat + Azithromycin 20 mg/kg (max 1 g) PO + Metronidazole; Emergency contraception: Ovral 2+2 within 7 days (ideally <72h); HIV PEP within 72h [CHBAH | 2024 | SCAN | pp. 241–243]."
      ],
      "red_flags": [
        "Failure to report suspected abuse via Form 22 is a criminal offence under Section 110 of the SA Children's Act.",
        "Never discharge a child back to an unsafe environment — obtain a Place of Safety order if needed."
      ],
      "wits_tertiary_note": "Refer to CHBAH Nthabiseng Thuthuzela Care Centre (TCC) / Social Work immediately for forensic SAECK and psychosocial care.",
      "cross_links": [
        "chbah-hiv"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-syncope",
      "title": "Paediatric Syncope",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Syncope",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 54 Syncope | pp. 244–246]",
      "key_rules": [
        "Most paediatric syncope is benign vasovagal/neurocardiogenic (prodrome: lightheadedness, visual grey-out, diaphoresis, prolonged standing) [CHBAH | 2024 | Syncope | p. 244].",
        "12-lead ECG is 96% sensitive for detecting cardiac causes of syncope (long QT, WPW, Brugada, HCM, ARVC, complete heart block) [CHBAH | 2024 | Syncope | p. 245].",
        "Cardiac Red Flags: syncope DURING exercise/swimming, supine syncope, no prodrome, chest pain/palpitations, family history of sudden unexplained death/drowning/SIDS [CHBAH | 2024 | Syncope | p. 245]."
      ],
      "red_flags": [
        "Syncope DURING exertion or triggered by loud noise/swimming is Long QT Syndrome / CPVT / HCM until proven otherwise — calculate QTc on EVERY syncope ECG!"
      ],
      "wits_tertiary_note": "Calculate Bazett QTc (QT / √RR); refer immediately to CHBAH Paediatric Cardiology if QTc >460 ms or red flags present.",
      "cross_links": [
        "chbah-arrhythmia",
        "chbah-chest-pain"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-tb",
      "title": "Paediatric Tuberculosis (4-Month SHINE, TBM & TPT)",
      "specialty_id": "hiv-tb",
      "primary_label": "HIV & TB",
      "secondary_label": "Paediatric Tuberculosis",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 55 TB | pp. 248–251]",
      "key_rules": [
        "Mantoux (TST) positive: ≥10 mm (general) or ≥5 mm (HIV-positive or SAM) [CHBAH | 2024 | TB | p. 248].",
        "Non-severe Drug-Susceptible PTB (SHINE Trial — 3 months to <16 years): 4-MONTH regimen = 2HRZ(E) + 2HR [CHBAH | 2024 | TB | p. 249].",
        "TB Meningitis / Miliary / Osteoarticular TB (high-dose 6–12m): Isoniazid 15–20 mg/kg (max 400), Rifampicin 15–20 mg/kg (max 600), Ethionamide 15–20 mg/kg (max 1 g), Pyrazinamide 30–40 mg/kg (max 2 g) + Pyridoxine 12.5 mg/d + Prednisone 2 mg/kg/d (max 60 mg) × 4 weeks then taper [CHBAH | 2024 | TB | p. 250].",
        "TB Preventive Therapy (TPT): 3HR (daily × 3m), 3HP (weekly × 3m for 2–14y), or 6H (all HIV-positive children) [CHBAH | 2024 | TB | p. 251]."
      ],
      "red_flags": [
        "Remember to double Dolutegravir (DTG) to BD during Rifampicin co-treatment and for 2 weeks after stopping Rifampicin!",
        "Always use Ethionamide (NOT Ethambutol) in SA paediatric TBM for superior CSF penetration."
      ],
      "wits_tertiary_note": "Verify eligibility for 4-month SHINE regimen (non-severe, smear-negative, non-cavitary PTB); severe/cavitary disease remains 6 months.",
      "cross_links": [
        "chbah-hiv",
        "chbah-meningitis",
        "chbah-ipc"
      ],
      "protocol_update": "[PROTOCOL UPDATE] Supersedes WHO 2013 uniform 6-month PTB regimen — non-severe PTB (3m–<16y) is now 4 months (2HRZ(E)+2HR) per SHINE trial / SA 2024."
    },
    {
      "id": "chbah-uao",
      "title": "Upper Airway Obstruction (Croup / LTB Grades 1–4)",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology & Emergencies",
      "secondary_label": "Upper Airway Obstruction",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 56 UAO | pp. 252–253]",
      "key_rules": [
        "LTB Severity Grades 1–4: Grade 1 inspiratory stridor only; Grade 2 inspiratory + expiratory stridor; Grade 3 + pulsus paradoxus/recessions; Grade 4 + cyanosis/altered consciousness [CHBAH | 2024 | UAO | p. 252].",
        "First-line: Oral Dexamethasone 0.6 mg/kg stat (IV preparation can be given orally) + Nebulised Adrenaline (1 mL of 1:1000 + 4 mL 0.9% NaCl) for Grade ≥2 [CHBAH | 2024 | UAO | p. 253].",
        "Herpes Simplex (HSV) laryngotracheitis warning: DO NOT give steroids if oral/mucosal HSV lesions or suspected HSV LTB (risk of disseminated HSV) [CHBAH | 2024 | UAO | p. 253]."
      ],
      "red_flags": [
        "NEVER give steroids in suspected HSV laryngotracheitis — check the mouth/lips for vesicles first.",
        "Observe for at least 3–4 hours after nebulised adrenaline for rebound stridor."
      ],
      "wits_tertiary_note": "If requiring ≥2 adrenaline nebs or Grade 3–4 UAO, alert ENT & Anaesthetics/PICU for controlled airway securing.",
      "cross_links": [
        "chbah-resp-support",
        "apls"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-uti",
      "title": "Urinary Tract Infection (UTI — SA Resistance Profile)",
      "specialty_id": "nephrology",
      "primary_label": "Nephrology & Infectious Diseases",
      "secondary_label": "Urinary Tract Infection",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 57 UTI | pp. 254–256]",
      "key_rules": [
        "Suprapubic Aspiration (SPA) is the gold standard sterile urine collection in non-toilet-trained infants; bag specimens are only useful to EXCLUDE UTI if negative [CHBAH | 2024 | UTI | p. 254].",
        "Inpatient IV empiric (pyelonephritis / <3m / toxic): Cefotaxime 100–150 mg/kg/d OR Ceftriaxone 50–75 mg/kg/d [CHBAH | 2024 | UTI | p. 255].",
        "Outpatient oral empiric: Cefalexin or Cefixime (DO NOT use Ampicillin, Amoxicillin, or Co-trimoxazole empirically due to high SA E. coli resistance) [CHBAH | 2024 | UTI | p. 255]."
      ],
      "red_flags": [
        "Never diagnose UTI on a positive bag urine culture alone — confirm with SPA or in-out catheter before labelling or imaging."
      ],
      "wits_tertiary_note": "Arrange renal ultrasound for all infants <2 years with first febrile UTI and refer recurrent/atypical UTI to CHBAH Paediatric Nephrology.",
      "cross_links": [
        "chbah-aki",
        "chbah-ams"
      ],
      "protocol_update": null
    },
    {
      "id": "chbah-variceal",
      "title": "Acute Variceal Bleeding",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology & PICU",
      "secondary_label": "Variceal Bleed",
      "asset_type": "Core Notes",
      "source_tag": "[CHBAH Paediatric Protocols | 2024 | Ch. 58 Variceal Bleed | pp. 257–258]",
      "key_rules": [
        "Vasoactive splanchnic vasoconstrictor: IV Octreotide 2 mcg/kg bolus stat, then 1–2 mcg/kg/h (max 50 mcg/h) for 3–5 days [CHBAH | 2024 | Variceal | p. 257].",
        "Adjuncts: IV Pantoprazole + IV Cefotaxime or Ceftriaxone for 7 days (reduces rebleeding & bacterial sepsis) [CHBAH | 2024 | Variceal | p. 257].",
        "Resuscitation caution: AVOID vigorous 0.9% NaCl boluses and over-transfusion (target Hb 7–8 g/dL — high portal pressure blows off clots!) [CHBAH | 2024 | Variceal | p. 258].",
        "Refractory exsanguination: Sengstaken-Blakemore balloon tamponade (max 24 hours; bridge to urgent endoscopic variceal ligation/sclerotherapy) [CHBAH | 2024 | Variceal | p. 258]."
      ],
      "red_flags": [
        "Over-transfusing to Hb >9–10 g/dL or flooding with saline raises portal venous pressure and triggers fatal re-bleeding."
      ],
      "wits_tertiary_note": "Urgent CHBAH Paediatric Gastroenterology call for endoscopic variceal band ligation within 12–24 hours once haemodynamically stabilised.",
      "cross_links": [
        "chbah-ascites",
        "chbah-palf"
      ],
      "protocol_update": null
    },
    {
      "id": "sono-2024",
      "title": "NDoH Care of Small & Sick Newborn (Dr L.L. Sono, Apr 2024)",
      "specialty_id": "neonatology",
      "primary_label": "Neonatology",
      "secondary_label": "Small & Sick Newborn (NDoH 2024)",
      "asset_type": "Core Notes",
      "source_tag": "[NDoH Care of Small & Sick Newborn | Dr Sono Apr 2024 | pp. 1–26]",
      "key_rules": [
        "Absolute indications for immediate neonatal antibiotics (p. 10): Clinical signs of sepsis, maternal chorioamnionitis, severe respiratory distress not resolving, shock, or confirmed invasive bacterial disease [NDoH Sono | Apr 2024 | p. 10].",
        "Late-Onset Sepsis (LOS ≥72h of life, p. 11): Watch for subtle triggers — apnoea/bradycardia, temperature instability, feeding intolerance/abdominal distension, lethargy, rising CRP/PCT [NDoH Sono | Apr 2024 | p. 11].",
        "Organism-specific IV duration (p. 14): Culture-negative rule-out 48–72h (stop if well & CRP normal); Uncomplicated bacteraemia 7–10d; GBS meningitis 14d; Gram-negative meningitis 21d [NDoH Sono | Apr 2024 | p. 14].",
        "Neonatal Meropenem weight/PNA dosing (p. 17): LOS/Sepsis 20 mg/kg q12h (<32w & <14d) or q8h (≥32w or ≥14d); Meningitis / Pseudomonas 40 mg/kg q8h; Intra-abdominal infection (NEC) 20 mg/kg q8h [NDoH Sono | Apr 2024 | p. 17].",
        "NPO IV Maintenance Fluids (p. 21): Birthweight <1000g = 5% Dextrose Water (avoid hyperglycaemia); Birthweight ≥1000g = 10% Neonatalyte [NDoH Sono | Apr 2024 | p. 21].",
        "Mandatory Tertiary/Regional Referral Thresholds (p. 22): Birthweight <1800g OR Gestational Age <34 weeks, refractory apnoea, surgical NEC, persistent hypoxia/PPHN [NDoH Sono | Apr 2024 | p. 22]."
      ],
      "red_flags": [
        "Giving 10% Neonatalyte to an ELBW (<1000g) neonate risks severe hyperglycaemia & IVH — start 5% DW and monitor HGT closely!",
        "Always double Meropenem to 40 mg/kg q8h when neonatal meningitis or Pseudomonas is suspected."
      ],
      "wits_tertiary_note": "Aligns directly with SA Paediatric STG Ch. 19 (Mar 2026) and CHBAH Neonatal AMS rounds (Wed 10:00).",
      "cross_links": [
        "chbah-psbi",
        "chbah-meningitis",
        "neonatal-workbench"
      ],
      "protocol_update": "[PROTOCOL UPDATE] Refines Nov 2022 STG Ch. 19 draft with explicit ELBW <1000g 5% DW fluid split, Meropenem PNA/meningitis dosing, and <1800g/<34w referral cut-offs."
    },
    {
      "id": "nuttall-id",
      "title": "Common Childhood Infectious Diseases (Nuttall / MIMS + 2026 EPI Audit)",
      "specialty_id": "infectious-diseases",
      "primary_label": "Infectious Diseases",
      "secondary_label": "Childhood Exanthems, EBV & PEP",
      "asset_type": "Core Notes",
      "source_tag": "[Common Childhood Infectious Diseases | Nuttall MIMS 2014 | pp. 68–79]",
      "key_rules": [
        "EBV Serology Interpretation (p. 71): Acute primary = VCA IgM+, VCA IgG+, EBNA−; Past infection = VCA IgM−, VCA IgG+, EBNA+; Susceptible = all negative [Nuttall MIMS | 2014 | p. 71].",
        "Erythematous vs Vesicular Rash Differentiation (p. 77): Measles (3Cs + Koplik spots + cephalocaudal maculopapular), Rubella (posterior auricular/suboccipital nodes), Roseola (HHV-6: high fever 3–5d resolves then rash), Erythema infectiosum (Parvovirus B19 slapped cheek), Scarlet fever (sandpaper + strawberry tongue), Varicella (crops in all stages), HFMD (Coxsackie palms/soles/mouth) [Nuttall MIMS | 2014 | p. 77].",
        "School Exclusion Table 3 (p. 78): Measles 4 days after rash onset; Rubella 7 days after rash onset; Varicella until ALL vesicles crusted; Mumps 5–9 days after parotid swelling; Pertussis 5 days of macrolide therapy; Scarlet fever 24h after penicillin [Nuttall MIMS | 2014 | p. 78].",
        "Post-Exposure Prophylaxis Table 4 (pp. 78–79): Measles = vaccine within 72h OR IVIG/HNIG within 6 days (infants/immunocompromised/pregnant); Varicella = VZIG/IVIG within 96h (or oral Aciclovir Day 7–14 post-exposure); Pertussis = Azithromycin/Erythromycin for close household contacts; Meningococcus = Rifampicin or single-dose Ciprofloxacin/Ceftriaxone [Nuttall MIMS | 2014 | pp. 78–79]."
      ],
      "red_flags": [
        "[PROTOCOL UPDATE — SA EPI 2026]: Nuttall 2014 cites the old 9 & 18-month measles schedule — SA EPI 2026 gives Measles vaccine at 6 MONTHS and 12 MONTHS!",
        "Never give Amoxicillin/Ampicillin to a child with EBV infectious mononucleosis (triggers diffuse morbilliform drug rash in >90%)."
      ],
      "wits_tertiary_note": "Notify Measles, Meningococcal disease, Pertussis, and Rubella via NMC app immediately.",
      "cross_links": [
        "chbah-ipc",
        "chbah-meningitis"
      ],
      "protocol_update": "[PROTOCOL UPDATE] SA EPI 2026 Measles schedule is 6 & 12 months (superseding MIMS 2014 9 & 18 months)."
    },
    {
      "id": "who-etat-proc",
      "title": "WHO ETAT Triage (3TPR MOB) & Practical Procedures Annex 1",
      "specialty_id": "emergency",
      "primary_label": "Emergencies & Trauma",
      "secondary_label": "ETAT Triage & Practical Procedures",
      "asset_type": "Core Notes",
      "source_tag": "[WHO Pocket Book of Hospital Care for Children | 2nd Ed. 2013 | Ch. 1 & Annex 1 | pp. 2–6, 333–351]",
      "key_rules": [
        "ETAT Priority Signs — '3TPR MOB' (pp. 2–6): Tiny baby (<2m), Temperature (very high), Trauma, Pallor (severe), Poisoning, Pain (severe), Respiratory distress, Restless/irritable/lethargic, Referral (urgent), Malnutrition (visible severe wasting), Oedema of both feet, Burns [WHO Pocket Book | 2013 | pp. 2–6].",
        "Emergency Signs (ABCD): Obstructed breathing/central cyanosis/severe resp distress; Cold hands + CRT >3s + weak fast pulse (shock); Coma/convulsing; Severe dehydration (lethargy + sunken eyes + skin pinch >2s) [WHO Pocket Book | 2013 | pp. 2–4].",
        "Practical Procedures Annex 1 (pp. 333–351): Intraosseous (IO) insertion 1–2 cm below tibial tuberosity anteromedial flat surface (avoid epiphyseal plate); LP L3/L4 or L4/L5 interspace; Chest drain 5th ICS anterior/mid-axillary line above rib; SPA 1–2 cm above symphysis pubis perpendicular; UVC emergency depth 3–5 cm until blood returns [WHO Pocket Book | 2013 | Annex 1 | pp. 333–351]."
      ],
      "red_flags": [
        "[PROTOCOL UPDATE]: WHO 2013 shock/fluid/ART/TB/sepsis drug charts are SUPERSEDED in SA by SA STG Mar 2026 & CHBAH 2024 (use DTG ART, 4-month SHINE TB, Phoenix sepsis + Adrenaline/Noradrenaline, isotonic maintenance fluids)."
      ],
      "wits_tertiary_note": "Use WHO Annex 1 procedural checklists alongside APLS 7e during emergency ward procedures.",
      "cross_links": [
        "chbah-sepsis",
        "chbah-pneumothorax",
        "chbah-uti",
        "apls"
      ],
      "protocol_update": "[PROTOCOL UPDATE] Keep WHO 2013 ETAT triage & Annex 1 procedural anatomy; use CHBAH 2024 / SA STG Mar 2026 for all drug/fluid/ART/TB regimens."
    },
    {
      "id": "wits-tertiary-escalation",
      "title": "Wits Tertiary Escalation & NEMLC Quaternary EML Notes",
      "specialty_id": "picu",
      "primary_label": "Wits Tertiary & AMS",
      "secondary_label": "CHBAH / CMJAH / RMMCH Escalation",
      "asset_type": "Core Notes",
      "source_tag": "[Wits Paeds / CHBAH 2024 & SA NEMLC Tertiary/Quaternary EML | 2024–2026]",
      "key_rules": [
        "CHBAH Key Extensions & Clinics: Harriet Shezi Children's Clinic (HIV) ext 8755; NHLS Microbiology (IE >5d incubation / urgent Gram stains) ext 8003; Ward 36A (acute admissions/SAM/electrolytes) vs Ward 39 Sleepover (PSSW 48h / GEU 72h) [CHBAH | 2024 | pp. 115, 132, 170, 200].",
        "CHBAH AMS Rounds: Wed 09:00 Burns (biweekly), Wed 10:00 Neonatal, Thu 09:00 Haem-Onc, Thu 14:00 Gen Paeds Day-3 Review [CHBAH | 2024 | p. 43].",
        "Wits Quaternary Referral Pathways: PALF / Liver Transplant → WDGMC; Complex Congenital Heart Surgery → CMJAH / Nelson Mandela Children's Hospital (NMCH); Neonatal Surgery / High-Risk Neonates (<1800g / <34w) → CHBAH / CMJAH / RMMCH NICU [CHBAH 2024 & NDoH Sono 2024].",
        "NEMLC Tertiary/Quaternary EML Escalation Agents: IVIG (ITP Grade ≥3, Myocarditis, Kawasaki), Rasburicase (TLS — screen G6PD), Alteplase (loculated empyema), Emicizumab (Haemophilia A inhibitors), Octreotide (variceal bleed), Prostin PGE1 (duct-dependent CHD) — all require specialist motivation & documented indication [CHBAH | 2024 & NEMLC EML]."
      ],
      "red_flags": [
        "Never escalate to Meropenem, Colistin, or Vancomycin without documenting blood cultures, indication, and Day-3 stop/review date.",
        "Customize the editable 'My Unit Antibiogram' panel below for your current rotation (CHBAH / CMJAH / RMMCH)."
      ],
      "wits_tertiary_note": "Built-in editable Unit Antibiogram slot below saves locally in your browser so you can switch between CHBAH, CMJAH, and RMMCH resistance patterns.",
      "cross_links": [
        "chbah-ams",
        "chbah-ward39",
        "chbah-palf",
        "chbah-sepsis"
      ],
      "protocol_update": null
    }
  ],
  "protocol_updates": [
    {
      "id": "pu-1",
      "topic": "Paediatric Sepsis Definition & First-Line Vasoactive",
      "specialty": "PICU & Emergencies",
      "old_rule": "SIRS-based sepsis criteria; Dopamine listed as an acceptable first-line inotrope in septic shock [WHO Pocket Book | 2013 | p. 15].",
      "new_rule": "Phoenix Sepsis Score ≥2 (Septic Shock = CV ≥1); Noradrenaline or Adrenaline (0.05–1 mcg/kg/min) first-line — Dopamine NOT recommended (increased mortality) [CHBAH | 2024 | Sepsis | pp. 222–224].",
      "impact": "Immediate bedside change: never hang Dopamine first-line for paediatric septic shock."
    },
    {
      "id": "pu-2",
      "topic": "Paediatric First-Line ART (>28 days & ≥3 kg)",
      "specialty": "HIV & TB",
      "old_rule": "LPV/r (<3 years) or EFV (≥3 years) first-line regimens [WHO Pocket Book | 2013 | Ch. 8].",
      "new_rule": "Dolutegravir (DTG)-based ART universal first-line: ABC + 3TC + DTG (>28d & ≥3 kg) and TLD (≥10y & ≥30 kg); double DTG to BD during Rifampicin TB therapy + 2w post-rifampicin [CHBAH | 2024 | HIV | p. 133].",
      "impact": "Higher barrier to resistance; critical Rifampicin interaction requires BD DTG dosing."
    },
    {
      "id": "pu-3",
      "topic": "Non-Severe Pulmonary TB Treatment Duration",
      "specialty": "HIV & TB",
      "old_rule": "Standard 6-month regimen (2HRZ(E) + 4HR) for all childhood PTB [WHO Pocket Book | 2013 | p. 116].",
      "new_rule": "4-MONTH regimen (2HRZ(E) + 2HR) for non-severe drug-susceptible PTB in children aged 3 months to <16 years (SHINE trial) [CHBAH | 2024 | TB | p. 249].",
      "impact": "Shortens therapy by 2 months in eligible non-severe PTB; severe/TBM remains 6–12 months."
    },
    {
      "id": "pu-4",
      "topic": "SA EPI Measles Vaccination Schedule",
      "specialty": "Infectious Diseases",
      "old_rule": "Measles vaccine administered at 9 months and 18 months [Nuttall MIMS | 2014 | p. 78].",
      "new_rule": "SA EPI 2026 gives Measles vaccine at 6 MONTHS and 12 MONTHS [SA Paediatric STG & EPI | Mar 2026].",
      "impact": "Earlier infant protection; check Road-to-Health booklet against 6m/12m schedule."
    },
    {
      "id": "pu-5",
      "topic": "ELBW (<1000g) Neonatal NPO Maintenance Fluids",
      "specialty": "Neonatology",
      "old_rule": "Generic 10% dextrose / Neonatalyte starting fluid across all birthweights [SA STG Ch. 19 | Nov 2022 Draft].",
      "new_rule": "Birthweight <1000g start 5% Dextrose Water (prevents hyperglycaemia/IVH); Birthweight ≥1000g start 10% Neonatalyte [NDoH Sono | Apr 2024 | p. 21].",
      "impact": "Prevents osmotic diuresis and IVH in ELBW preterm infants."
    },
    {
      "id": "pu-6",
      "topic": "Neonatal Meropenem Meningitis & PNA Dosing",
      "specialty": "Neonatology",
      "old_rule": "Single flat 20 mg/kg neonatal Meropenem dosing without meningitis/PNA split [Older Neonatal Drafts].",
      "new_rule": "LOS/Sepsis 20 mg/kg q12h (<32w & <14d) or q8h (≥32w or ≥14d); Meningitis/Pseudomonas 40 mg/kg q8h; NEC/IAI 20 mg/kg q8h [NDoH Sono | Apr 2024 | p. 17].",
      "impact": "Prevents CNS under-dosing in Gram-negative neonatal meningitis."
    },
    {
      "id": "pu-7",
      "topic": "SAM Rehydration Fluid Availability at CHBAH",
      "specialty": "Nutrition & GE",
      "old_rule": "Standard commercial ReSoMal sachets [WHO Pocket Book | 2013 | p. 204].",
      "new_rule": "ReSoMal unavailable at CHBAH — prepare half-strength Hydrol (Na 43 mmol/L, K 20 mmol/L) at 5 mL/kg q30min × 2h then 5–10 mL/kg/h × 10h [CHBAH | 2024 | SAM | p. 178].",
      "impact": "Prevents dangerous full-strength ORS administration when ReSoMal is out of stock."
    },
    {
      "id": "pu-8",
      "topic": "Febrile Seizures Lumbar Puncture Age Cut-Off",
      "specialty": "Neurology",
      "old_rule": "Routine LP only <12 months (selective 12–18 months in low-burden UK/US guidelines).",
      "new_rule": "CHBAH mandates LP in ALL children <18 months with febrile seizures due to high SA HIV/SAM/infective meningitis burden [CHBAH | 2024 | Febrile Seizures | p. 114].",
      "impact": "Prevents missed bacterial/TB meningitis in 12–18 month SA toddlers."
    },
    {
      "id": "pu-9",
      "topic": "DKA Cerebral Oedema Hyperosmolar Agent",
      "specialty": "Endocrinology",
      "old_rule": "3% Hypertonic Saline (not routinely stocked in SA state wards) or Mannitol only [Older ISPAD].",
      "new_rule": "5% Hypertonic Saline 3–5 mL/kg IV over 30 min OR Mannitol 0.5–1 g/kg IV over 20 min + reduce fluids by 1/3 over 72h [CHBAH | 2024 | DKA | p. 111].",
      "impact": "Matches actual SA hospital pharmacy 5% NaCl stock."
    },
    {
      "id": "pu-10",
      "topic": "Invasive Mechanical Ventilation Mode (SIMV Retired)",
      "specialty": "PICU",
      "old_rule": "SIMV historically used as routine paediatric weaning/ventilation mode.",
      "new_rule": "SIMV is NO LONGER RECOMMENDED; use lung-protective assist-control/PRVC (Vt 6–8 mL/kg IBW, Pplat ≤28–30, Driving pressure ≤15 cmH2O) + daily ERT/SBT [CHBAH | 2024 | Adv Resp | pp. 31–35].",
      "impact": "Shortens ventilator days and lowers barotrauma."
    },
    {
      "id": "pu-11",
      "topic": "Haemophilia A on Emicizumab (Hemlibra) + FEIBA",
      "specialty": "Haematology-Oncology",
      "old_rule": "FEIBA 50–100 U/kg standard bypassing agent for FVIII inhibitors.",
      "new_rule": "AVOID FEIBA in patients on Emicizumab (fatal thrombosis & TMA risk) — use rFVIIa (NovoSeven); if FEIBA unavoidable, cap ≤50 IU/kg initial & ≤100 IU/kg/d [CHBAH | 2024 | Haemophilia | p. 131].",
      "impact": "Critical life-saving drug-interaction guardrail."
    },
    {
      "id": "pu-12",
      "topic": "Revised Schwartz eGFR Unit Print-Typo Catch",
      "specialty": "Nephrology",
      "old_rule": "CHBAH 2024 p. 23 prints '0.413 × height (cm) / SCr (µmol/L)' (mixed US constant with SI unit!).",
      "new_rule": "Correct SI formula: eGFR = 36.5 × height (cm) / SCr (µmol/L) (or 0.413 when SCr is in mg/dL); invalid in evolving AKI or SAM [Clinical Safety Audit of CHBAH p. 23].",
      "impact": "Prevents an 88-fold eGFR calculation error at the bedside."
    }
  ],
  "reference_tables": {
    "iv_fluids": {
      "title": "CHBAH IV Fluid Composition Table [CHBAH | 2024 | pp. 117, 145]",
      "headers": [
        "Fluid",
        "Na (mmol/L)",
        "K (mmol/L)",
        "Cl (mmol/L)",
        "Glucose",
        "Key Bedside Use"
      ],
      "rows": [
        [
          "0.9% NaCl (NS)",
          "154",
          "0",
          "154",
          "0%",
          "Shock bolus, DKA resus, Phenytoin flush"
        ],
        [
          "Balsol",
          "130",
          "4",
          "109",
          "0%",
          "Balanced crystalloid resus/maintenance"
        ],
        [
          "Ringer's Lactate (RL)",
          "131",
          "5",
          "111",
          "0%",
          "Balanced resus (avoid with neonatal Ceftriaxone)"
        ],
        [
          "Rehydration Soln (RHS)",
          "77",
          "0*",
          "77",
          "5%",
          "DKA once Glu ≤14 mmol/L (add KCl per K+ table)"
        ],
        [
          "½ Darrow's Dextrose (½ DD)",
          "61",
          "17",
          "52",
          "5%",
          "SAM shock (15 mL/kg/1h) — avoid routine maintenance"
        ],
        [
          "Neonatalyte (10%)",
          "20",
          "15",
          "20",
          "10%",
          "Term/≥1000g NPO neonatal maintenance"
        ],
        [
          "Neonatalyte Non-K",
          "33",
          "0",
          "33",
          "10%",
          "Day 1–2 neonate before urine output / hyperK"
        ]
      ]
    },
    "sa_formulas": {
      "title": "CHBAH Specialised SA Milk Formulas [CHBAH | 2024 | pp. 122–125]",
      "headers": [
        "Formula",
        "Category",
        "Key Feature",
        "Primary SA Indication"
      ],
      "rows": [
        [
          "Prenan / FM85",
          "Preterm / Fortifier",
          "High protein, Ca/PO4, MCT",
          "Preterm / VLBW catch-up growth"
        ],
        [
          "Isomil / Infasoy",
          "Soy-based",
          "Lactose-free, plant protein",
          "Galactosaemia, primary lactase def (>6m)"
        ],
        [
          "Infatrini",
          "Energy-dense",
          "1.0 kcal/mL (standard 0.67)",
          "CHD, FTT, fluid-restricted infants"
        ],
        [
          "Alfaré / Pepticate / Allernova",
          "Extensively Hydrolysed",
          "Peptides; Alfaré high MCT",
          "CMPA, chronic GE, cholestasis (Alfaré)"
        ],
        [
          "Neocate LCP / Aminova / Neocate Jr",
          "Amino Acid (Elemental)",
          "100% free amino acids",
          "Severe CMPA, eosinophilic GI, short gut"
        ],
        [
          "Monogen",
          "Ultra-High MCT",
          "84% fat as MCT, low LCT",
          "Chylothorax, lymphangiectasia, LCFAD"
        ],
        [
          "Pediasure / Nutrini / Peptamen Jr",
          "Paediatric Polymeric/Peptide",
          "1.0–1.5 kcal/mL (>1y)",
          "Faltering growth, CF, chronic illness"
        ]
      ]
    },
    "vasoactives": {
      "title": "CHBAH Vasoactive Dilution Table (Standard / Double / Quad Strength) [CHBAH | 2024 | p. 228]",
      "headers": [
        "Drug",
        "Single Strength (SS)",
        "Double Strength (DS)",
        "Quad Strength (QS)",
        "Dose Range & Note"
      ],
      "rows": [
        [
          "Epinephrine (Adrenaline)",
          "5 mg in 200 mL (25 mcg/mL)",
          "10 mg in 200 mL (50 mcg/mL)",
          "20 mg in 200 mL (100 mcg/mL)",
          "0.05–1 mcg/kg/min (1st-line cold/septic shock)"
        ],
        [
          "Norepinephrine (Noradrenaline)",
          "4 mg in 160 mL (25 mcg/mL)",
          "8 mg in 160 mL (50 mcg/mL)",
          "16 mg in 160 mL (100 mcg/mL)",
          "0.05–1 mcg/kg/min (1st-line warm septic shock)"
        ],
        [
          "Dobutamine",
          "250 mg in 200 mL (1250 mcg/mL)",
          "500 mg in 200 mL (2500 mcg/mL)",
          "—",
          "5–20 mcg/kg/min (cardiogenic shock/myocarditis)"
        ]
      ]
    },
    "hyperk": {
      "title": "CHBAH Hyperkalaemia (>5.5 mmol/L) Emergency Protocol [CHBAH | 2024 | p. 144]",
      "headers": [
        "Agent",
        "Exact Dose & Route",
        "Mechanism",
        "Safety Guardrail"
      ],
      "rows": [
        [
          "10% Calcium Gluconate",
          "0.5–1 mL/kg IV over 10 min",
          "Membrane stabilisation (immediate)",
          "ECG monitor; stop if bradycardia"
        ],
        [
          "Salbutamol",
          "4 mcg/kg IV over 15m q2h OR neb 2.5/5 mg",
          "Intracellular K+ shift",
          "Monitor HR; can repeat q2h"
        ],
        [
          "8.4% NaHCO3",
          "1–2 mmol/kg IV slow",
          "Intracellular shift (best if acidotic)",
          "Never mix in same line as Calcium"
        ],
        [
          "Furosemide",
          "1–2 mg/kg IV",
          "Renal K+ excretion",
          "Only effective if making urine"
        ],
        [
          "Kayexalate (SPS)",
          "1 g/kg PO/PR q6h",
          "GI K+ exchange resin",
          "Avoid in neonates/NEC (bowel necrosis)"
        ],
        [
          "20% Dextrose + Insulin",
          "2.5–5 mL/kg/h + 0.2 U/g glucose",
          "Potent K+ shift (last resort)",
          "q30min HGT — high hypoglycaemia risk"
        ]
      ]
    },
    "sono_abx": {
      "title": "NDoH Sono Neonatal Antibiotic Durations & Meropenem Dosing [NDoH Sono | Apr 2024 | pp. 14, 17]",
      "headers": [
        "Clinical Scenario",
        "Regimen / Dose",
        "Duration / Interval",
        "Key Note"
      ],
      "rows": [
        [
          "Rule-out Sepsis (neg culture)",
          "Ampicillin + Gentamicin",
          "Stop at 48–72h",
          "If clinically well & serial CRP normal"
        ],
        [
          "Uncomplicated Bacteraemia",
          "Targeted IV antibiotic",
          "7–10 days",
          "Repeat BC if Gram-neg or Staph"
        ],
        [
          "GBS Meningitis",
          "High-dose Penicillin/Ampicillin",
          "14 days",
          "LP mandatory before stopping"
        ],
        [
          "Gram-Negative Meningitis",
          "Cefotaxime or Meropenem 40 mg/kg",
          "21 days",
          "High CNS penetration required"
        ],
        [
          "Meropenem LOS (<32w & <14d)",
          "20 mg/kg/dose IV",
          "q12h",
          "Infuse over 30 min"
        ],
        [
          "Meropenem LOS (≥32w or ≥14d)",
          "20 mg/kg/dose IV",
          "q8h",
          "Same for NEC / intra-abdominal"
        ],
        [
          "Meropenem Meningitis/Pseudomonas",
          "40 mg/kg/dose IV",
          "q8h",
          "Double dose for CSF penetration"
        ]
      ]
    },
    "nuttall_id": {
      "title": "Childhood Exanthems, School Exclusion & PEP [Nuttall MIMS | 2014 | pp. 71, 77–79 + SA EPI 2026]",
      "headers": [
        "Disease",
        "Hallmark Clinical / Lab",
        "School Exclusion",
        "Post-Exposure Prophylaxis (PEP)"
      ],
      "rows": [
        [
          "Measles",
          "3Cs + Koplik spots + cephalocaudal rash",
          "4 days after rash onset",
          "Vaccine ≤72h OR IVIG ≤6d [EPI 2026: 6m & 12m]"
        ],
        [
          "Rubella",
          "Suboccipital/post-auricular nodes",
          "7 days after rash onset",
          "Check pregnant contacts (CRS risk)"
        ],
        [
          "Varicella",
          "Vesicular crops in all stages",
          "Until ALL lesions crusted",
          "VZIG/IVIG ≤96h (high-risk) or Aciclovir D7–14"
        ],
        [
          "Mumps",
          "Painful parotitis ± orchitis",
          "5–9 days after swelling",
          "Supportive; MMR catch-up"
        ],
        [
          "Pertussis",
          "Paroxysmal cough + whoop + lymphocytosis",
          "5 days of macrolide",
          "Azithromycin/Erythromycin to close contacts"
        ],
        [
          "EBV (IM)",
          "Acute: VCA IgM+, VCA IgG+, EBNA−",
          "Until afebrile/well",
          "AVOID Amoxicillin (>90% rash); avoid sport (spleen)"
        ]
      ]
    }
  },
  "mcqs": [
    {
      "id": "chbah-q01",
      "specialty_id": "nephrology",
      "primary_label": "Nephrology",
      "secondary_label": "Acute Kidney Injury",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 1 AKI | p. 23]",
      "stem": "A 4-year-old child (height 100 cm) has a serum creatinine of 100 µmol/L. Using the SI Revised Schwartz equation, what is the estimated GFR (and why must you ignore the printed 0.413 constant with µmol/L on p. 23)?",
      "options": {
        "A": "36.5 mL/min/1.73m² using the SI constant 36.5 × height(cm)/SCr(µmol/L)",
        "B": "41.3 mL/min/1.73m² using 0.413 × height(cm)/SCr(µmol/L) × 100",
        "C": "55.0 mL/min/1.73m² using the classic pre-IDMS constant 55 × height/SCr",
        "D": "18.2 mL/min/1.73m² using the preterm infant constant 18.2 × height/SCr"
      },
      "correct_key": "A",
      "explanation_correct": "The Bedside/Revised Schwartz equation in SI units (µmol/L) is 36.5 × height(cm) / SCr(µmol/L) = 36.5 × 100 / 100 = 36.5 mL/min/1.73m². The 0.413 constant applies strictly to conventional mg/dL units (0.413 × 88.4 = 36.5).",
      "distractor_rationales": {
        "B": "Multiplying 0.413 by 100 instead of 88.4 overestimates eGFR by ~13% and does not match the IDMS-traceable conversion.",
        "C": "55 (or 48.6 in SI) is the outdated pre-IDMS Jaffe Schwartz constant, which overestimates GFR on modern enzymatic assays.",
        "D": "18.2 is not a validated paediatric Schwartz constant for a 4-year-old child."
      }
    },
    {
      "id": "chbah-q02",
      "specialty_id": "picu",
      "primary_label": "PICU & Pulmonology",
      "secondary_label": "Advanced Respiratory Support",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 2 Adv Resp | p. 27]",
      "stem": "A 16 kg toddler with severe pneumonia is being commenced on High-Flow Nasal Cannula (HFNC). According to the CHBAH 2024 Advanced Respiratory Support weight formula (<30 kg), what is the target starting flow rate?",
      "options": {
        "A": "23 L/min (2 L/kg for the first 10 kg plus 0.5 L/kg for the remaining 6 kg)",
        "B": "32 L/min (2 L/kg across the entire 16 kg body weight without step-down)",
        "C": "16 L/min (1 L/kg across the entire body weight for all children >10 kg)",
        "D": "10 L/min (fixed starter flow regardless of weight until blood gas review)"
      },
      "correct_key": "A",
      "explanation_correct": "For children <30 kg, CHBAH 2024 specifies 2 L/kg for the first 10 kg (20 L/min) + 0.5 L/kg for each kg above 10 kg (3 L/min) = 23 L/min.",
      "distractor_rationales": {
        "B": "2 L/kg across all weight applies only up to 10 kg; exceeding the step-down formula risks excessive airway pressure and gastric distension.",
        "C": "1 L/kg (max 60 L/min) is the CHBAH formula for children weighing ≥30 kg, not 16 kg.",
        "D": "Fixed 10 L/min under-supports a 16 kg child in AHRF and fails to wash out nasopharyngeal dead space."
      }
    },
    {
      "id": "chbah-q03",
      "specialty_id": "infectious-diseases",
      "primary_label": "Infectious Diseases",
      "secondary_label": "Antimicrobial Stewardship",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 4 AMS | p. 42]",
      "stem": "A 2-year-old admitted 5 days ago for burns develops new fever (39.1°C), tachycardia, and a rising CRP without a central line or skin abscess. What is the CHBAH 2024 first-line empiric HAI antibiotic regimen?",
      "options": {
        "A": "Piperacillin-Tazobactam (Tazocin) plus Amikacin without routine Vancomycin",
        "B": "Meropenem plus Vancomycin empirically for all hospital-acquired fevers",
        "C": "Ceftriaxone monotherapy plus oral Azithromycin for atypical coverage",
        "D": "Ampicillin plus Gentamicin as used for community-acquired infant sepsis"
      },
      "correct_key": "A",
      "explanation_correct": "CHBAH 2024 AMS designates Tazocin + Amikacin as first-line empiric HAI therapy (Cefepime/Ceftazidime if Tazocin stockout). MRSA is uncommon at CHBAH, so routine Vancomycin is omitted unless SSTI/lines/prior MRSA.",
      "distractor_rationales": {
        "B": "Empiric carbapenem + vancomycin drives CRE/VRE resistance and is reserved for septic shock, known ESBL, or specific MRSA risks.",
        "C": "Ceftriaxone lacks Pseudomonas coverage required in hospital-acquired infections (≥48h).",
        "D": "Ampicillin + Gentamicin has inadequate nosocomial Gram-negative/ESBL coverage after Day 3 of admission."
      }
    },
    {
      "id": "chbah-q04",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Arrhythmia",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 5 Arrhythmia | pp. 46–47]",
      "stem": "A 7-year-old girl with known Wolff-Parkinson-White (WPW) syndrome presents with stable narrow-complex SVT at 230 bpm. Which medication is STRICTLY CONTRAINDICATED in her long-term or acute management?",
      "options": {
        "A": "Digoxin, because it shortens the accessory pathway refractory period and risks VF",
        "B": "Adenosine 100 mcg/kg rapid IV push, because it is ineffective in AVRT",
        "C": "Esmolol IV infusion, because beta-blockers accelerate AV nodal conduction",
        "D": "Amiodarone 5 mg/kg IV over 1 hour, because it only treats ventricular rhythms"
      },
      "correct_key": "A",
      "explanation_correct": "Digoxin is contraindicated in WPW (present in ~50% of childhood AVRT) because it can shorten the refractory period of the accessory pathway, risking lethal ventricular fibrillation if atrial fibrillation occurs.",
      "distractor_rationales": {
        "B": "Rapid IV Adenosine (100 mcg/kg) is first-line pharmacotherapy for stable regular narrow-complex AVRT.",
        "C": "Beta-blockers (Esmolol/Propranolol) slow AV nodal conduction and are recommended options in CHBAH SVT escalation.",
        "D": "Amiodarone is a recognised third-line antiarrhythmic for refractory paediatric SVT."
      }
    },
    {
      "id": "chbah-q05",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology",
      "secondary_label": "Ascites & SBP",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 7 Ascites | pp. 56, 60]",
      "stem": "A 9-year-old with cirrhosis and tense ascites has diagnostic paracentesis: serum albumin 28 g/L, ascitic albumin 12 g/L, ascitic WCC 680/mm³ with 340 PMNs/mm³. Which interpretation and immediate treatment is correct?",
      "options": {
        "A": "Portal hypertension (SAAG 1.6 g/dL) complicated by SBP — start IV Cefotaxime for 5–7 days",
        "B": "Non-portal ascites (SAAG <1.1 g/dL) with sterile fluid — start Furosemide monotherapy",
        "C": "Portal hypertension without infection — start Spironolactone and repeat tap in 72 hours",
        "D": "Secondary bacterial peritonitis — withhold antibiotics until culture sensitivities return"
      },
      "correct_key": "A",
      "explanation_correct": "SAAG = 2.8 − 1.2 = 1.6 g/dL (≥1.1 g/dL = portal hypertension). Ascitic WCC >500/mm³ or PMN >250/mm³ diagnoses SBP → start IV Cefotaxime for 5–7 days followed by long-term prophylaxis.",
      "distractor_rationales": {
        "B": "SAAG is 1.6 g/dL (portal), the PMN count >250 confirms SBP, and Furosemide must never be used alone in ascites.",
        "C": "PMN count of 340/mm³ exceeds the 250/mm³ SBP diagnostic threshold — delaying antibiotics is fatal.",
        "D": "Empiric IV Cefotaxime must start immediately once ascitic PMNs >250/mm³ without waiting for cultures."
      }
    },
    {
      "id": "chbah-q06",
      "specialty_id": "haematology-oncology",
      "primary_label": "Haematology-Oncology",
      "secondary_label": "Bleeding & ITP",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 9 Bleeding & ITP | p. 69]",
      "stem": "A 5-year-old boy with newly diagnosed ITP (platelets 14×10⁹/L) has persistent epistaxis AND macroscopic haematuria. Which agent must be AVOIDED despite mucosal bleeding?",
      "options": {
        "A": "Tranexamic acid 25 mg/kg PO, due to risk of ureteric clot colic and obstruction",
        "B": "Oral Prednisone 4 mg/kg/day for 4 days, due to risk of acute renal failure",
        "C": "IVIG 1 g/kg/day for 1–2 days, because it cannot raise platelets in acute ITP",
        "D": "Gentle nasal packing with saline-moistened gauze, because it worsens haematuria"
      },
      "correct_key": "A",
      "explanation_correct": "CHBAH 2024 explicitly contraindicates Tranexamic acid in the presence of haematuria because antifibrinolysis causes insoluble ureteric blood clots and obstructive uropathy.",
      "distractor_rationales": {
        "B": "Prednisone 4 mg/kg/d × 4d (max 120 mg) is a first-line CHBAH option for Grade ≥3 ITP bleeding.",
        "C": "IVIG 1 g/kg/d × 1–2d is the fastest-acting first-line treatment for Grade ≥3 ITP bleeding.",
        "D": "Local nasal pressure/packing is safe and appropriate for epistaxis and does not affect haematuria."
      }
    },
    {
      "id": "chbah-q07",
      "specialty_id": "endocrinology",
      "primary_label": "Endocrinology",
      "secondary_label": "DKA",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 19 DKA | pp. 110–111]",
      "stem": "A 6-year-old in severe DKA (pH 7.08) on 0.1 U/kg/h IV insulin drops his blood glucose to 3.6 mmol/L while venous pH is still 7.18 and ketones are 3.8 mmol/L. What is the correct immediate CHBAH action?",
      "options": {
        "A": "Give 2 mL/kg of 10% Dextrose Water IV bolus and DO NOT stop the insulin infusion",
        "B": "Stop the insulin infusion for 2 hours and switch fluids to plain 0.9% NaCl",
        "C": "Give 1 mL/kg of 50% Dextrose Water IV push and double the IV fluid rate",
        "D": "Transition immediately to subcutaneous short-acting insulin and start oral feeds"
      },
      "correct_key": "A",
      "explanation_correct": "CHBAH DKA protocol states: if glucose <4 mmol/L while still acidotic/ketotic, give 2 mL/kg 10% DW bolus and DO NOT stop insulin (insulin is required to clear ketoacidosis).",
      "distractor_rationales": {
        "B": "Stopping insulin halts ketogenesis clearance and causes rebound DKA worsening.",
        "C": "50% DW is hyperosmolar and dangerous in children, and doubling fluid rates risks cerebral oedema.",
        "D": "SC transition requires resolved acidosis (pH >7.30, HCO3 >15) and an alert child able to eat."
      }
    },
    {
      "id": "chbah-q08",
      "specialty_id": "haematology-oncology",
      "primary_label": "Haematology-Oncology",
      "secondary_label": "Haemophilia & Emicizumab",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 24 Haemophilia | p. 131]",
      "stem": "A 10-year-old boy with severe Haemophilia A and high-titre inhibitors on Emicizumab (Hemlibra) prophylaxis presents with an acute knee haemarthrosis. Which bypassing strategy is safest?",
      "options": {
        "A": "Recombinant Factor VIIa (NovoSeven), avoiding FEIBA due to thrombosis and TMA risk",
        "B": "High-dose FEIBA 100 IU/kg q12h, as it acts synergistically with Emicizumab",
        "C": "Standard FVIII 25 IU/kg guided by normalising the bedside aPTT result",
        "D": "Fresh Frozen Plasma 20 mL/kg plus intramuscular Tranexamic acid"
      },
      "correct_key": "A",
      "explanation_correct": "FEIBA combined with Emicizumab carries a black-box risk of fatal thrombosis and thrombotic microangiopathy (TMA). Use rFVIIa (NovoSeven); if FEIBA is unavoidable, cap at ≤50 IU/kg initial and ≤100 IU/kg/d.",
      "distractor_rationales": {
        "B": "FEIBA >100 IU/kg/d with Emicizumab is strongly associated with catastrophic TMA and thrombosis.",
        "C": "High-titre inhibitors (≥5 BU) neutralise standard FVIII, and Emicizumab falsely shortens standard aPTT.",
        "D": "FFP has negligible FVIII concentration for haemophilia bleeds, and IM injections are strictly contraindicated."
      }
    },
    {
      "id": "chbah-q09",
      "specialty_id": "picu",
      "primary_label": "PICU & Emergencies",
      "secondary_label": "Sepsis & Septic Shock",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 50 Sepsis | pp. 224–225]",
      "stem": "A 3-year-old with meningococcal septic shock (Phoenix Sepsis Score 5) remains hypotensive after 40 mL/kg isotonic crystalloid. Which vasoactive agent should be started first-line, and when is Hydrocortisone added?",
      "options": {
        "A": "Adrenaline or Noradrenaline (0.05–1 mcg/kg/min); add Hydrocortisone if ≥0.25 mcg/kg/min",
        "B": "Dopamine (5–20 mcg/kg/min); add Hydrocortisone only after 24 hours of shock",
        "C": "Dobutamine monotherapy (10 mcg/kg/min); avoid steroids due to infection risk",
        "D": "Phenylephrine infusion (0.5 mcg/kg/min); add Dexamethasone 0.6 mg/kg stat"
      },
      "correct_key": "A",
      "explanation_correct": "CHBAH 2024 recommends Adrenaline or Noradrenaline (0.05–1 mcg/kg/min) first-line (Dopamine is NOT recommended due to higher mortality) and adds IV Hydrocortisone (50 mg/m²/d or 0.5–1 mg/kg q6h) when ≥0.25 mcg/kg/min is needed.",
      "distractor_rationales": {
        "B": "Dopamine increases mortality in paediatric septic shock compared with Adrenaline/Noradrenaline.",
        "C": "Dobutamine alone causes vasodilation and worsens hypotension in septic shock.",
        "D": "Phenylephrine is used for Tet spells, not first-line septic shock; Hydrocortisone (not Dexamethasone) is used for catecholamine-refractory shock."
      }
    },
    {
      "id": "chbah-q10",
      "specialty_id": "neonatology",
      "primary_label": "Neonatology",
      "secondary_label": "Small & Sick Newborn (NDoH 2024)",
      "asset_type": "MCQs",
      "source_tag": "[NDoH Sono | Apr 2024 | pp. 17, 21]",
      "stem": "An 880 g ELBW preterm neonate (27 weeks) is NPO on Day 1 of life. What is the NDoH Sono (Apr 2024) recommended initial IV maintenance fluid, and why?",
      "options": {
        "A": "5% Dextrose Water, to prevent ELBW hyperglycaemia, osmotic diuresis, and IVH",
        "B": "10% Neonatalyte with potassium, to match term neonatal glucose infusion rates",
        "C": "Half-strength Darrow's Dextrose, to provide sodium and potassium from hour one",
        "D": "0.9% Sodium Chloride without dextrose, to prevent early hyponatraemia"
      },
      "correct_key": "A",
      "explanation_correct": "NDoH Sono (Apr 2024, p. 21) specifies 5% Dextrose Water for NPO neonates <1000g (reducing hyperglycaemia/IVH risk) and 10% Neonatalyte for neonates ≥1000g.",
      "distractor_rationales": {
        "B": "10% Neonatalyte is for ≥1000g neonates and contains potassium, which is also avoided on Day 1 before urine output is established.",
        "C": "½ DD is never used as neonatal maintenance fluid and provides excess sodium/potassium on Day 1.",
        "D": "Dextrose-free saline causes rapid severe neonatal hypoglycaemia and brain injury."
      }
    },
    {
      "id": "chbah-q11",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology",
      "secondary_label": "Asthma",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 8 Asthma | pp. 63–64]",
      "stem": "An 8-year-old boy (25 kg) with severe acute asthma fails to respond to 3 back-to-back SABA/Ipratropium nebulisations and IV Hydrocortisone. Which IV magnesium sulphate dose and infusion time is correct per CHBAH 2024?",
      "options": {
        "A": "MgSO4 10 mg/kg IV push over 2 minutes (max 500 mg)",
        "B": "MgSO4 50 mg/kg IV (1.25 g, max 2 g) infused over 20 minutes",
        "C": "MgSO4 100 mg/kg IV (2.5 g) infused over 5 minutes",
        "D": "MgSO4 25 mg/kg IM into the vastus lateralis every 6 hours"
      },
      "correct_key": "B",
      "explanation_correct": "CHBAH 2024 acute severe asthma protocol doses IV MgSO4 at 50 mg/kg (max 2 g) infused over 20 minutes (50 × 25 = 1250 mg = 1.25 g).",
      "distractor_rationales": {
        "A": "10 mg/kg is sub-therapeutic for bronchodilation and rapid IV push risks severe hypotension/arrhythmia.",
        "C": "100 mg/kg exceeds the 50 mg/kg dose and 2 g maximum cap, and 5 minutes is dangerously fast.",
        "D": "IM MgSO4 is used in SAM Day-1 repletion (0.3 mL/kg 50% MgSO4), not acute severe asthma."
      }
    },
    {
      "id": "chbah-q12",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology",
      "secondary_label": "Bronchiolitis",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 10 Bronchiolitis | p. 72]",
      "stem": "A previously healthy 4-month-old infant presents in March (Gauteng RSV season) with coryza, diffuse wheeze, SpO2 94% on room air, temp 37.8°C, and Modified Tal Score 4. Which management plan follows CHBAH 2024?",
      "options": {
        "A": "Order CXR and FBC, start nebulised Salbutamol q4h and oral Prednisone for 3 days",
        "B": "Supportive care (nasal suction, small frequent feeds, safety-netting); no routine CXR, SABA, or antibiotics",
        "C": "Start oral Amoxicillin 30 mg/kg q8h for 5 days plus nebulised hypertonic adrenaline",
        "D": "Admit for routine chest physiotherapy and oral Oseltamivir for 5 days"
      },
      "correct_key": "B",
      "explanation_correct": "Modified Tal ≤5 is mild bronchiolitis. CHBAH 2024 recommends supportive care only — NO routine FBC, CXR, SABA, steroids, adrenaline, chest physio, antibiotics, or oseltamivir.",
      "distractor_rationales": {
        "A": "CXR, FBC, SABA, and steroids are explicitly NOT recommended in uncomplicated viral bronchiolitis.",
        "C": "Antibiotics are reserved for neonates, ventilated/severe cases, comorbidities, CRP ≥40, or prolonged fever.",
        "D": "Chest physiotherapy and oseltamivir have no benefit in routine RSV bronchiolitis."
      }
    },
    {
      "id": "chbah-q13",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Cardiogenic Shock",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 12 Cardiogenic Shock | pp. 78–79]",
      "stem": "A 9-day-old neonate collapses with grey mottling, weak femoral pulses, hepatomegaly (4 cm), SpO2 76%, and metabolic acidosis. What is the single most critical immediate pharmacological intervention alongside cautious 5–10 mL/kg fluid?",
      "options": {
        "A": "IV Adenosine 100 mcg/kg rapid bolus to cardiovert occult SVT",
        "B": "IV Prostaglandin E1 (Prostin) 0.05–0.1 mcg/kg/min to reopen the ductus arteriosus",
        "C": "IV Enalapril 0.2 mg/kg stat to reduce left ventricular afterload",
        "D": "Three consecutive 20 mL/kg 0.9% NaCl boluses before any vasoactive drug"
      },
      "correct_key": "B",
      "explanation_correct": "Shock + weak femorals + cyanosis at Day 9 = duct-dependent CHD (e.g. coarctation/HLHS) until proven otherwise. Start Prostin (PGE1) 0.05–0.1 mcg/kg/min immediately (anticipate apnoea!) and cap boluses at 5–10 mL/kg over 15 min.",
      "distractor_rationales": {
        "A": "Adenosine treats SVT (HR >220), not duct-dependent systemic outflow obstruction.",
        "C": "Enalapril is avoided in neonates (renal failure) and worsens hypotension in shock.",
        "D": "60 mL/kg rapid saline in cardiogenic shock precipitates fatal pulmonary oedema."
      }
    },
    {
      "id": "chbah-q14",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology",
      "secondary_label": "Cholestatic Jaundice",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 14 Cholestasis | pp. 86–88]",
      "stem": "A 5-week-old term infant still has jaundice, pale clay-coloured stools, dark urine, TSB 140 µmol/L with conjugated bilirubin 88 µmol/L, and markedly raised GGT. What is the critical surgical window for optimal outcome?",
      "options": {
        "A": "Wait until 4 months of age to allow spontaneous resolution of neonatal hepatitis",
        "B": "Perform Kasai portoenterostomy before 60 days of life after confirming biliary atresia",
        "C": "Start phototherapy for 72 hours and recheck split bilirubin at 3 months",
        "D": "Perform immediate liver transplantation before 30 days of life"
      },
      "correct_key": "B",
      "explanation_correct": "Conjugated bili >20% of TSB + acholic stools + ↑GGT = biliary atresia until excluded. Kasai portoenterostomy MUST be performed <60 days of life for maximal bile drainage success.",
      "distractor_rationales": {
        "A": "Waiting until 4 months guarantees irreversible biliary cirrhosis and Kasai failure.",
        "C": "Phototherapy treats unconjugated hyperbilirubinaemia and causes 'bronze baby syndrome' in cholestasis.",
        "D": "Kasai portoenterostomy is the first-line surgical intervention; transplant is reserved for failed Kasai/cirrhosis."
      }
    },
    {
      "id": "chbah-q15",
      "specialty_id": "neurology",
      "primary_label": "Neurology",
      "secondary_label": "Febrile Seizures",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 20 Febrile Seizures | p. 114]",
      "stem": "A 15-month-old toddler presents to CHBAH with a first 4-minute generalised tonic-clonic seizure during a fever of 38.9°C, now alert without meningism. Under CHBAH 2024 guidelines, is a lumbar puncture indicated?",
      "options": {
        "A": "No, because the child is >12 months old and has no clinical signs of meningism",
        "B": "Yes, because CHBAH mandates LP in ALL children <18 months with febrile seizures",
        "C": "Only if an urgent CT brain shows meningeal enhancement first",
        "D": "No, an outpatient EEG in 4 weeks is sufficient for a simple febrile seizure"
      },
      "correct_key": "B",
      "explanation_correct": "Due to South Africa's high burden of bacterial meningitis, HIV, and malnutrition, CHBAH 2024 mandates LP for ALL children <18 months presenting with febrile seizures (plus meningism, prior antibiotics, or FSE).",
      "distractor_rationales": {
        "A": "The 12-month cut-off is from low-burden UK/US guidelines and is explicitly overridden by CHBAH's <18-month rule.",
        "C": "Routine CT brain is not required before LP in an alert child without focal signs or raised ICP.",
        "D": "EEG is not indicated for simple febrile seizures and does not exclude acute meningitis."
      }
    },
    {
      "id": "chbah-q16",
      "specialty_id": "hiv-tb",
      "primary_label": "HIV & TB",
      "secondary_label": "Paediatric HIV & TB Co-treatment",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 25 HIV | p. 133]",
      "stem": "A 5-year-old HIV-positive child (18 kg) stable on ABC + 3TC + DTG is newly diagnosed with drug-susceptible pulmonary TB and started on Rifampicin-containing therapy. How must his ART be adjusted?",
      "options": {
        "A": "Keep Dolutegravir once daily because paediatric clearance is unaffected by Rifampicin",
        "B": "Double Dolutegravir to BD (q12h) during Rifampicin and for 2 weeks after stopping Rifampicin",
        "C": "Switch Dolutegravir permanently to Nevirapine for the duration of TB treatment",
        "D": "Interrupt ART completely for the first 2 months of intensive TB therapy"
      },
      "correct_key": "B",
      "explanation_correct": "Rifampicin induces UGT1A1/CYP3A4 and lowers DTG levels; CHBAH 2024 requires doubling DTG to BD (q12h) throughout Rifampicin therapy AND continuing BD for 2 weeks after Rifampicin ends.",
      "distractor_rationales": {
        "A": "Once-daily DTG with Rifampicin results in sub-therapeutic trough concentrations and integrase resistance.",
        "C": "Nevirapine is severely induced by Rifampicin and is no longer used beyond the neonatal period.",
        "D": "Stopping ART during TB treatment increases HIV progression, IRIS, and mortality."
      }
    },
    {
      "id": "chbah-q17",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology & PICU",
      "secondary_label": "HFNC Airvo 2",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 26 HFNC Airvo 2 | pp. 137–139]",
      "stem": "A 10 kg infant on an Airvo 2 Junior circuit (20 L/min) requires FiO2 65% to keep SpO2 at 91%, with unchanged tachypnoea at 90 minutes. What is the correct CHBAH 2024 Airvo 2 action?",
      "options": {
        "A": "Increase FiO2 to 85% and switch the humidifier water to 0.9% normal saline",
        "B": "Recognise HFNC failure (FiO2 >60% and no RR drop at 60–90 min) and prepare to intubate/escalate",
        "C": "Swap to the Adult circuit to deliver 40 L/min at 37°C",
        "D": "Wean FiO2 to 45% immediately because high oxygen causes absorptive atelectasis"
      },
      "correct_key": "B",
      "explanation_correct": "CHBAH Airvo 2 protocol states: do NOT exceed FiO2 60% — if >60% is needed to maintain SpO2 >92%, or RR fails to drop at 60–90 min, escalate to NIV/intubation immediately.",
      "distractor_rationales": {
        "A": "Exceeding 60% FiO2 delays necessary intubation, and 0.9% NaCl destroys the Airvo 2 heater plate (sterile water only).",
        "C": "Junior circuit is mandatory for <13 kg (max 25 L/min); 40 L/min in a 10 kg infant causes barotrauma.",
        "D": "Weaning FiO2 in a hypoxic failing infant will precipitate hypoxic cardiac arrest."
      }
    },
    {
      "id": "chbah-q18",
      "specialty_id": "emergency",
      "primary_label": "Emergencies & Trauma",
      "secondary_label": "Hypokalaemia K+ Rider",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 31 Hypokalaemia | p. 158]",
      "stem": "A 10 kg child with severe gastroenteritis has serum K+ 2.1 mmol/L with flattened T waves. Using the CHBAH 20 mL K+ Rider formula [(Wt × 0.3 × 4) / 2 mL of 10% KCl (2 mmol/mL) topped to 20 mL 5% DW @ 5 mL/h × 4h], how many mL of 10% KCl are drawn up?",
      "options": {
        "A": "3.0 mL of 10% KCl topped to 20 mL with 5% DW",
        "B": "6.0 mL of 10% KCl topped to 20 mL with 5% DW (delivers 0.3 mmol/kg/h)",
        "C": "12.0 mL of 10% KCl topped to 20 mL with 5% DW",
        "D": "10.0 mL of 10% KCl pushed undiluted over 10 minutes"
      },
      "correct_key": "B",
      "explanation_correct": "(10 kg × 0.3 mmol/kg/h × 4 h) / 2 mmol/mL = 12 mmol / 2 = 6.0 mL of 10% KCl, topped up to 20 mL with 5% DW and infused at 5 mL/h over 4h on continuous ECG monitoring.",
      "distractor_rationales": {
        "A": "3.0 mL provides only 6 mmol total (0.15 mmol/kg/h), under-correcting life-threatening K+ 2.1.",
        "C": "12.0 mL provides 0.6 mmol/kg/h — double the safe 0.3 mmol/kg/h limit (arrhythmia risk).",
        "D": "Undiluted IV KCl bolus causes instantaneous lethal ventricular fibrillation / asystole."
      }
    },
    {
      "id": "chbah-q19",
      "specialty_id": "gastroenterology",
      "primary_label": "Nutrition & Gastroenterology",
      "secondary_label": "Severe Acute Malnutrition",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 37 SAM | p. 178]",
      "stem": "An 8 kg child with oedematous SAM presents in hypovolaemic shock. Halfway through a 15 mL/kg ½ DD infusion over 1 hour, HR rises from 132 to 160 bpm (+28) and RR rises from 38 to 46/min (+8). What must you do immediately?",
      "options": {
        "A": "Complete the infusion faster and give a second 15 mL/kg bolus of 0.9% NaCl",
        "B": "STOP IV fluids immediately (fluid overload: HR ≥+25 or RR ≥+5) and reassess for cardiac failure",
        "C": "Start oral Iron 3 mg/kg/day immediately to improve oxygen-carrying capacity",
        "D": "Switch to full-strength ORS 20 mL/kg via nasogastric tube over 30 minutes"
      },
      "correct_key": "B",
      "explanation_correct": "CHBAH SAM shock protocol mandates q5–10 min reassessment: an increase in HR ≥25 bpm OR RR ≥5/min signals acute fluid overload → STOP IV fluids immediately!",
      "distractor_rationales": {
        "A": "Continuing or accelerating fluids in an overloading SAM heart causes fatal pulmonary oedema.",
        "C": "Iron is strictly contraindicated during the stabilisation phase of SAM.",
        "D": "Full-strength ORS has excess sodium (75 mmol/L) for SAM — use half-strength Hydrol (Na 43) only when not overloaded."
      }
    },
    {
      "id": "chbah-q20",
      "specialty_id": "haematology-oncology",
      "primary_label": "Haematology-Oncology",
      "secondary_label": "Febrile Neutropaenia",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 41 Neutropaenia | pp. 190–191]",
      "stem": "A 6-year-old on ALL induction chemotherapy (ANC 80/µL) arrives with a single axillary temperature of 38.6°C and stable vitals. Which immediate management error must be strictly avoided?",
      "options": {
        "A": "Hanging IV Piperacillin-Tazobactam 100 mg/kg within 60 minutes of arrival",
        "B": "Confirming core temperature with a rectal thermometer and digital rectal exam",
        "C": "Drawing paired peripheral and central line blood cultures before antibiotics",
        "D": "Withholding Vancomycin initially because there is no line infection, SSTI, or shock"
      },
      "correct_key": "B",
      "explanation_correct": "Rectal temperatures and PR examinations are STRICTLY CONTRAINDICATED in neutropaenic patients due to mucosal trauma and translocation causing lethal Gram-negative sepsis.",
      "distractor_rationales": {
        "A": "Golden-hour (<60 min) IV Pip-Taz 100 mg/kg q8h is the exact CHBAH first-line standard.",
        "C": "Paired peripheral + central line cultures are essential to detect catheter-related bloodstream infection.",
        "D": "CHBAH reserves empiric Vancomycin for specific indications (line infection, severe mucositis, SSTI, shock, MRSA)."
      }
    },
    {
      "id": "chbah-q21",
      "specialty_id": "haematology-oncology",
      "primary_label": "Haematology-Oncology",
      "secondary_label": "Oncologic Emergencies",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 42 Onc Emerg | p. 198]",
      "stem": "An 11-year-old boy presents with orthopnoea, facial plethora, dilated chest veins, and a huge anterior mediastinal mass compressing the trachea on CXR. What is the most dangerous immediate pitfall?",
      "options": {
        "A": "Establishing IV access in a lower-limb/femoral vein rather than the upper limbs",
        "B": "Keeping the child upright in the position of comfort while calling Oncology",
        "C": "Sedating the child and laying him supine for an urgent CT scan or lymph node biopsy",
        "D": "Checking FBC, LDH, uric acid, and electrolytes for concurrent tumour lysis syndrome"
      },
      "correct_key": "C",
      "explanation_correct": "Superior Mediastinal Syndrome (SMS) causes severe dynamic tracheal/SVC compression — sedating or laying the child supine abolishes respiratory tone and can cause irreversible airway collapse and cardiac arrest.",
      "distractor_rationales": {
        "A": "Lower-limb/femoral IV access is preferred because SVC obstruction impairs upper-limb venous return.",
        "B": "Keeping the child upright preserves airway patency and is the safest bedside posture.",
        "D": "T-ALL/lymphoma mediastinal masses carry very high TLS risk — baseline TLS labs are essential."
      }
    },
    {
      "id": "chbah-q22",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology",
      "secondary_label": "Pleural Effusion & Empyema",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 44 Pleural Effusion | pp. 204–205]",
      "stem": "A 4-year-old (15 kg) has a large loculated right empyema. An intercostal drain is inserted and 150 mL of pus drains rapidly in 10 minutes. What is the mandatory CHBAH safety step, and what is the Alteplase fibrinolytic dose?",
      "options": {
        "A": "Allow unrestricted continuous drainage; Alteplase 20 mg once daily × 3 days",
        "B": "Remove the ICD immediately; give IV Streptokinase 10,000 U/kg",
        "C": "Clamp the ICD for 1 hour (10 mL/kg reached); Alteplase 4 mg in 20–40 mL NS q12h × 6 doses",
        "D": "Clamp the ICD for 12 hours; instil 50 mL of 10% povidone-iodine"
      },
      "correct_key": "C",
      "explanation_correct": "10 mL/kg × 15 kg = 150 mL → clamp ICD for 1 hour to prevent re-expansion pulmonary oedema. CHBAH intrapleural Alteplase dose is 4 mg (1–2 mg infants) in 20–40 mL NS q12h × 6 doses (clamp 1h after each).",
      "distractor_rationales": {
        "A": "Rapid drainage >10 mL/kg risks acute re-expansion pulmonary oedema, and 20 mg Alteplase is a 5× overdose.",
        "B": "Never remove an active empyema drain prematurely, and systemic IV thrombolytics are not used for empyema.",
        "D": "12-hour clamping risks tension/re-accumulation, and povidone-iodine is a pleurodesis agent, not fibrinolytic."
      }
    },
    {
      "id": "chbah-q23",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology",
      "secondary_label": "Pneumonia & PCP",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 45 Pneumonia | p. 209]",
      "stem": "A 3-month-old HIV-exposed infant presents with severe tachypnoea (RR 76), SpO2 81% on room air, minimal fever, and diffuse bilateral ground-glass infiltrates. Which empiric treatment bundle matches CHBAH 2024?",
      "options": {
        "A": "Oral Amoxicillin 30 mg/kg q8h for 5 days with outpatient review in 48 hours",
        "B": "IV Ceftriaxone monotherapy plus nebulised Salbutamol without steroids",
        "C": "High-dose Co-trimoxazole (10 mg/kg TMP load then 5 mg/kg q6h × 14–21d) + Prednisone 2 mg/kg/d + consider IV Ganciclovir",
        "D": "Azithromycin 10 mg/kg daily × 3 days plus prophylactic oral Fluconazole"
      },
      "correct_key": "C",
      "explanation_correct": "Classic PCP presentation in an HIV-exposed SA infant: Co-trimoxazole 10 mg/kg TMP load then 5 mg/kg q6h × 14–21d + Prednisone 2 mg/kg/d (1w then taper 1w) + consider CMV Ganciclovir 5 mg/kg q12h.",
      "distractor_rationales": {
        "A": "Oral Amoxicillin does not cover Pneumocystis jirovecii or CMV and outpatient care is lethal at SpO2 81%.",
        "B": "Ceftriaxone has zero activity against PCP, and adjunctive steroids reduce mortality in hypoxic PCP.",
        "D": "Azithromycin covers atypicals (Chlamydia/Mycoplasma), not PCP or CMV."
      }
    },
    {
      "id": "chbah-q24",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology & Rheumatology",
      "secondary_label": "Acute Rheumatic Fever",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 48 Rheumatic Fever | pp. 216–218]",
      "stem": "An 8-year-old girl from Soweto presents with acute monoarthritis of the left knee, fever 38.2°C, ESR 42 mm/h, prolonged PR interval, and raised ASOT (septic arthritis excluded). Under SA Moderate/High-Risk 2015 Jones criteria, what is the diagnosis and secondary prophylaxis?",
      "options": {
        "A": "Does not meet Jones criteria because arthritis is monoarticular and fever is <38.5°C",
        "B": "Possible ARF — treat with 5 days oral Amoxicillin only; no secondary prophylaxis",
        "C": "Confirmed ARF (1 Major [monoarthritis] + 3 Minor [fever ≥38°C, ESR ≥30, ↑PR]); Benzathine Pen G IM q4w",
        "D": "Post-streptococcal reactive arthritis — give lifelong oral Azithromycin daily"
      },
      "correct_key": "C",
      "explanation_correct": "In SA (Moderate/High-Risk Jones 2015), monoarthritis is a Major criterion, and fever ≥38.0°C, ESR ≥30, and prolonged PR are Minor criteria (1 Major + ≥2 Minor + GAS evidence = ARF). Give Benzathine Pen G IM q4w (1.2 MU >20 kg / 600,000 U <20 kg).",
      "distractor_rationales": {
        "A": "Polyarthritis-only and fever ≥38.5°C / ESR ≥60 apply only to Low-Risk populations, NOT South Africa.",
        "B": "Omitting secondary Benzathine Penicillin G prophylaxis leads to recurrent carditis and rheumatic heart disease.",
        "D": "She meets full Moderate/High-Risk ARF criteria requiring Benzathine Pen G, not daily Azithromycin."
      }
    },
    {
      "id": "chbah-q25",
      "specialty_id": "endocrinology",
      "primary_label": "Endocrinology",
      "secondary_label": "Rickets",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 49 Rickets | p. 219]",
      "stem": "A 2-year-old boy with bowed legs has: Serum Ca 2.35 mmol/L (normal), PO4 0.65 mmol/L (low), ALP 720 IU/L (raised), PTH normal, and 25-OH Vitamin D 85 nmol/L (normal). Which type of rickets is this?",
      "options": {
        "A": "Nutritional Vitamin D deficiency calciopaenic rickets",
        "B": "Dietary calcium deficiency rickets with secondary hyperparathyroidism",
        "C": "Phosphopaenic rickets (e.g. X-linked hypophosphataemic rickets / renal PO4 wasting)",
        "D": "Vitamin D-dependent rickets type 1A (1-α-hydroxylase deficiency)"
      },
      "correct_key": "C",
      "explanation_correct": "Normal Ca + low PO4 + raised ALP + NORMAL PTH + normal 25-OHD is the classic biochemical signature of Phosphopaenic Rickets (CHBAH p. 219).",
      "distractor_rationales": {
        "A": "Nutritional Vit D deficiency causes low 25-OHD, raised PTH, and low/borderline Ca.",
        "B": "Dietary calcium deficiency drives marked secondary hyperparathyroidism (↑↑PTH).",
        "D": "VDDR-1A presents as calciopaenic rickets with hypocalcaemia and markedly elevated PTH."
      }
    },
    {
      "id": "chbah-q26",
      "specialty_id": "neurology",
      "primary_label": "Neurology & Emergencies",
      "secondary_label": "Status Epilepticus",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 52 Status Epilepticus | p. 234]",
      "stem": "A 4-year-old remains in convulsive status epilepticus after 2 doses of IV Lorazepam and IV Sodium Valproate 30 mg/kg. You prepare Line 3 IV Phenytoin 18 mg/kg. Which diluent and infusion rule is mandatory?",
      "options": {
        "A": "Dilute in 5% Dextrose Water and push over 5 minutes to halt seizures rapidly",
        "B": "Give a 3rd and 4th dose of IV Lorazepam before hanging Phenytoin",
        "C": "Infuse in 0.9% NaCl ONLY over 45 minutes on a cardiac monitor (precipitates in dextrose)",
        "D": "Administer Phenytoin intramuscularly into the gluteal muscle for slow absorption"
      },
      "correct_key": "C",
      "explanation_correct": "CHBAH Line 3 Status Epilepticus: Phenytoin 18 mg/kg IV over 45 minutes in 0.9% NaCl ONLY (precipitates in glucose solutions) with continuous ECG/BP monitoring.",
      "distractor_rationales": {
        "A": "Phenytoin crystallises/precipitates in dextrose, and rapid push causes fatal bradycardia/asystole.",
        "B": "CHBAH caps benzodiazepines at a MAXIMUM of 2 doses due to respiratory depression.",
        "D": "IM Phenytoin causes erratic absorption and severe sterile muscle necrosis."
      }
    },
    {
      "id": "chbah-q27",
      "specialty_id": "social-community",
      "primary_label": "Social & Community Paediatrics",
      "secondary_label": "SCAN & Forensic Windows",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 53 SCAN | pp. 239–240]",
      "stem": "A 9-year-old pre-pubertal girl discloses penile-vaginal sexual assault that occurred 48 hours ago. Which forensic window and mandatory South African statutory forms apply?",
      "options": {
        "A": "Outside the 24-hour genital SAECK window; complete J88 only if police open a docket",
        "B": "Within the 120-hour pre-pubertal window; Form 22 is optional if a parent consents",
        "C": "Within the 72-hour pre-pubertal genital SAECK window; complete BOTH Form 22 (Sec 110) and J88 (Sec 54)",
        "D": "Defer HIV PEP because 48 hours exceeds the 24-hour post-exposure prophylaxis cut-off"
      },
      "correct_key": "C",
      "explanation_correct": "CHBAH SCAN protocol: SAECK forensic windows are Oral ≤12h, Anal ≤24h, Genital pre-pubertal ≤72h (pubertal ≤120h). Both Form 22 (Sec 110 Children's Act) and J88 (Sec 54 Sexual Offences Act) are mandatory.",
      "distractor_rationales": {
        "A": "24 hours is the anal window, not genital (72h pre-pubertal), and Form 22 reporting is legally mandatory.",
        "B": "120 hours applies to pubertal (not pre-pubertal) genital exams, and Form 22 is never optional.",
        "D": "HIV PEP is effective and indicated up to 72 hours post-exposure."
      }
    },
    {
      "id": "chbah-q28",
      "specialty_id": "hiv-tb",
      "primary_label": "HIV & TB",
      "secondary_label": "Paediatric TB (SHINE Trial)",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 55 TB | p. 249]",
      "stem": "A 4-year-old HIV-negative child is diagnosed with smear-negative, non-severe, intrathoracic lymph node drug-susceptible pulmonary TB. According to CHBAH 2024 (SHINE trial), what is the recommended treatment regimen and duration?",
      "options": {
        "A": "6 months: 2HRZE + 4HR for all childhood pulmonary TB without exception",
        "B": "9 months: 2HRZ + 7HR due to intrathoracic lymphadenopathy",
        "C": "4 months: 2HRZ(E) intensive phase + 2HR continuation phase",
        "D": "3 months of weekly Rifapentine + Isoniazid (3HP) monotherapy"
      },
      "correct_key": "C",
      "explanation_correct": "CHBAH 2024 adopts the SHINE trial 4-month regimen (2HRZ(E) + 2HR) for non-severe drug-susceptible PTB in children aged 3 months to <16 years.",
      "distractor_rationales": {
        "A": "6 months is reserved for severe/cavitary/disseminated PTB, not uncomplicated non-severe PTB.",
        "B": "9–12 months is for TB meningitis or osteoarticular TB, not simple hilar lymphadenopathy.",
        "D": "3HP is a TB Preventive Therapy (TPT) regimen for latent infection, NOT active TB disease."
      }
    },
    {
      "id": "chbah-q29",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology & PICU",
      "secondary_label": "Variceal Bleed",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 58 Variceal Bleed | pp. 257–258]",
      "stem": "A 7-year-old (20 kg) with portal hypertension presents with massive haematemesis (Hb 7.4 g/dL, HR 138, BP 92/58). Which pharmacological and transfusion strategy aligns with CHBAH 2024?",
      "options": {
        "A": "Transfuse PRBC 20 mL/kg rapidly to target Hb >11 g/dL plus 40 mL/kg 0.9% NaCl",
        "B": "Oral Propranolol 2 mg/kg stat plus oral Sucralfate without antibiotics",
        "C": "IV Octreotide 2 mcg/kg bolus then 1–2 mcg/kg/h + IV Pantoprazole + IV Cefotaxime × 7d; avoid over-transfusion",
        "D": "Insert Sengstaken-Blakemore tube first-line for 72 hours before any medication"
      },
      "correct_key": "C",
      "explanation_correct": "CHBAH 2024 acute variceal bleed: IV Octreotide (2 mcg/kg stat → 1–2 mcg/kg/h max 50 mcg/h × 3–5d) + IV Pantoprazole + IV Cefotaxime/Ceftriaxone × 7d, while strictly avoiding vigorous saline/over-transfusion (target Hb 7–8 g/dL).",
      "distractor_rationales": {
        "A": "Over-transfusion and vigorous saline elevate portal pressure and trigger catastrophic re-bleeding.",
        "B": "Beta-blockers are contraindicated in acute bleeding/shock, and IV antibiotics are mandatory to reduce rebleeding/sepsis.",
        "D": "Balloon tamponade is a rescue bridge only for refractory exsanguination and must NEVER stay inflated >24 hours."
      }
    },
    {
      "id": "chbah-q30",
      "specialty_id": "infectious-diseases",
      "primary_label": "Infectious Diseases",
      "secondary_label": "EBV Serology & Exanthems",
      "asset_type": "MCQs",
      "source_tag": "[Nuttall MIMS | 2014 | pp. 71, 78]",
      "stem": "A 12-year-old boy with exudative tonsillitis, cervical lymphadenopathy, and splenomegaly has EBV serology: VCA IgM positive, VCA IgG positive, EBNA negative. How do you interpret this, and which antibiotic must be avoided?",
      "options": {
        "A": "Past EBV infection (>6 months ago); treat with oral Amoxicillin for 10 days",
        "B": "Susceptible (never infected); repeat serology in 6 weeks",
        "C": "Acute primary EBV infection; avoid Amoxicillin/Ampicillin (>90% drug rash risk)",
        "D": "EBV reactivation; start IV Ganciclovir for 14 days"
      },
      "correct_key": "C",
      "explanation_correct": "VCA IgM+ / VCA IgG+ / EBNA− confirms acute primary EBV infectious mononucleosis (EBNA appears weeks to months later). Amoxicillin/Ampicillin triggers a widespread morbilliform rash in >90%.",
      "distractor_rationales": {
        "A": "Past infection is VCA IgM−, VCA IgG+, EBNA+.",
        "B": "Susceptible patients are negative for all three markers.",
        "D": "EBNA− rules out past infection/reactivation, and Ganciclovir is not indicated for immunocompetent EBV IM."
      }
    },
    {
      "id": "chbah-q31",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Cyanotic (Tet) Spells",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 17 Cyanotic Spells | pp. 99–100]",
      "stem": "An 11-month-old with unrepaired Tetralogy of Fallot has a severe hypercyanotic spell (SpO2 54%) refractory to knee-chest positioning, O2, 0.9% NaCl 15 mL/kg, and IV Morphine. Which medication increases systemic vascular resistance (SVR) to reverse the right-to-left shunt?",
      "options": {
        "A": "IV Salbutamol 15 mcg/kg bolus to dilate the pulmonary vasculature",
        "B": "IV Furosemide 2 mg/kg stat to reduce right ventricular preload",
        "C": "IV Dobutamine 15 mcg/kg/min to increase infundibular contractility",
        "D": "IV Phenylephrine 0.1–0.5 mcg/kg/min (or Ketamine 0.5–1 mg/kg IV) to raise SVR"
      },
      "correct_key": "D",
      "explanation_correct": "Phenylephrine (pure α1-agonist, 0.1–0.5 mcg/kg/min) directly raises SVR, forcing blood across the RVOT into the lungs. Ketamine (0.5–1 mg/kg IV) also sedates while preserving SVR.",
      "distractor_rationales": {
        "A": "Beta-2 agonists drop SVR and worsen infundibular spasm via tachycardia.",
        "B": "Reducing RV preload worsens infundibular collapse and intensifies cyanosis.",
        "C": "Inotropic beta-1 stimulation worsens dynamic muscular RVOT/infundibular obstruction."
      }
    },
    {
      "id": "chbah-q32",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology",
      "secondary_label": "Specialised SA Milk Formulas",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 22 Milk Formulas | p. 124]",
      "stem": "A 3-month-old post-cardiac surgery infant develops a persistent chylothorax requiring a specialised enteral formula with ultra-high MCT content (84% MCT, low LCT). Which SA-stocked formula from the CHBAH table is specifically indicated?",
      "options": {
        "A": "Isomil (soy-based lactose-free infant formula)",
        "B": "Infatrini (high-calorie polymeric 1 kcal/mL formula)",
        "C": "Neocate LCP (standard long-chain fat amino acid formula)",
        "D": "Monogen (84% MCT, low long-chain triglyceride formula)"
      },
      "correct_key": "D",
      "explanation_correct": "Monogen contains 84% of its fat as Medium-Chain Triglycerides (absorbed directly into the portal vein, bypassing thoracic duct lymphatics), making it the CHBAH formula of choice for chylothorax and LCFAD.",
      "distractor_rationales": {
        "A": "Isomil contains long-chain triglycerides that worsen chyle output.",
        "B": "Infatrini is LCT-rich polymeric formula for fluid-restricted FTT, not chylothorax.",
        "C": "Neocate LCP is an amino acid formula for severe CMPA, not ultra-high MCT for chylothorax."
      }
    },
    {
      "id": "chbah-q33",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology & Nephrology",
      "secondary_label": "Hypertensive Emergency",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 28 HTN Emergency | pp. 148–149]",
      "stem": "A 10-year-old with acute post-streptococcal glomerulonephritis presents with encephalopathy and BP 180/120 mmHg (target 115/75 mmHg). What is the safe BP reduction limit over the first 8 hours using IV Labetalol?",
      "options": {
        "A": "Reduce BP immediately to 115/75 mmHg within 1 hour to stop seizures",
        "B": "Reduce BP by 50% of the planned reduction within the first 2 hours",
        "C": "Use sublingual Nifedipine 10 mg q15min until diastolic BP <80 mmHg",
        "D": "Reduce BP by NO MORE THAN 25% of the planned reduction over the first 8 hours"
      },
      "correct_key": "D",
      "explanation_correct": "CHBAH 2024 HTN Emergency protocol mandates reducing BP by ≤25% of the total planned reduction over the first 8 hours, and the remainder over the next 12–24 hours, to prevent cerebral/renal watershed ischaemia.",
      "distractor_rationales": {
        "A": "Immediate normalisation causes severe cerebral hypoperfusion and cortical blindness.",
        "B": "A 50% drop in 2 hours exceeds safe cerebral autoregulation limits.",
        "C": "Short-acting sublingual Nifedipine causes unpredictable precipitous hypotension and is avoided."
      }
    },
    {
      "id": "chbah-q34",
      "specialty_id": "endocrinology",
      "primary_label": "Endocrinology & Neonatology",
      "secondary_label": "Hypoglycaemia",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 30 Hypoglycaemia | pp. 156–157]",
      "stem": "A 4-day-old macrosomic term neonate requires a glucose infusion rate (GIR) of 15 mg/kg/min to keep HGT >2.6 mmol/L, with undetectable urine ketones and raised insulin on the critical sample. What is the diagnosis and first-line oral medication?",
      "options": {
        "A": "Transient physiological neonatal hypoglycaemia — discharge on 3-hourly feeds",
        "B": "Ketotic hypoglycaemia of infancy — start oral cornstarch",
        "C": "Medium-chain acyl-CoA dehydrogenase deficiency — start L-carnitine",
        "D": "Congenital hyperinsulinism (GIR >12 mg/kg/min) — start Diazoxide 5–25 mg/kg/d div q8–12h"
      },
      "correct_key": "D",
      "explanation_correct": "GIR >12 mg/kg/min with non-ketotic hypoglycaemia and detectable insulin is diagnostic of congenital hyperinsulinism; first-line therapy is Diazoxide 5–25 mg/kg/day PO divided q8–12h.",
      "distractor_rationales": {
        "A": "Physiological hypoglycaemia resolves within 48h and never requires GIR >12 mg/kg/min.",
        "B": "Ketotic hypoglycaemia occurs in toddlers (1–5y) and presents with strong ketonuria.",
        "C": "MCAD deficiency presents with hypoketotic hypoglycaemia during fasting/illness with low insulin."
      }
    },
    {
      "id": "chbah-q35",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology & PICU",
      "secondary_label": "Paediatric Acute Liver Failure",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 36 PALF | pp. 173–175]",
      "stem": "A 5-year-old with Hepatitis A develops jaundice, Grade 2 hepatic encephalopathy, and INR 2.4 despite IV Vitamin K, with no active bleeding. Which intervention should be AVOIDED?",
      "options": {
        "A": "Restricting IV maintenance fluids to 80% with dextrose to keep HGT 4–8 mmol/L",
        "B": "Starting IV Cefotaxime, IV Pantoprazole, Lactulose, and N-acetylcysteine",
        "C": "Early referral to WDGMC Paediatric Liver Transplant Unit",
        "D": "Routine FFP transfusion to normalise the INR and Sodium Valproate for seizure prophylaxis"
      },
      "correct_key": "D",
      "explanation_correct": "In PALF, routine FFP is avoided unless active bleeding/procedure (INR is the critical prognostic/transplant marker), and Sodium Valproate is hepatotoxic (use Phenytoin or Levetiracetam if seizing).",
      "distractor_rationales": {
        "A": "80% fluid restriction reduces cerebral oedema risk while maintaining euglycaemia.",
        "B": "Cefotaxime, Pantoprazole, Lactulose, and NAC are core CHBAH PALF bundle components.",
        "C": "INR >1.5 with encephalopathy (or >2.0 without) meets PALF criteria requiring early transplant referral."
      }
    },
    {
      "id": "chbah-q36",
      "specialty_id": "nephrology",
      "primary_label": "Nephrology",
      "secondary_label": "Nephrotic Syndrome",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 40 Nephrotic Syndrome | p. 189]",
      "stem": "An 8-year-old boy with steroid-dependent nephrotic syndrome on daily Prednisone and Mycophenolate Mofetil (MMF) is admitted with lobar pneumonia and fever. How should his immunosuppression be managed?",
      "options": {
        "A": "Stop both Prednisone and MMF abruptly until the pneumonia clears",
        "B": "Double the MMF dose and halve the Prednisone dose",
        "C": "Continue both unchanged and avoid antibiotics to prevent nephrotoxicity",
        "D": "Omit MMF during severe infection, but NEVER abruptly omit Prednisone (adrenal crisis risk)"
      },
      "correct_key": "D",
      "explanation_correct": "CHBAH 2024 Nephrotic Syndrome explicitly warns: omit MMF during intercurrent severe infection, but NEVER abruptly omit Prednisone due to HPA-axis suppression and fatal Addisonian adrenal crisis.",
      "distractor_rationales": {
        "A": "Abruptly stopping chronic Prednisone precipitates life-threatening adrenal crisis.",
        "B": "Increasing MMF worsens immunosuppression during active bacterial pneumonia.",
        "C": "Untreated bacterial pneumonia in nephrotic syndrome rapidly progresses to sepsis."
      }
    },
    {
      "id": "chbah-q37",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology & Emergencies",
      "secondary_label": "Upper Airway Obstruction",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 56 UAO | p. 253]",
      "stem": "A 2-year-old child with stridor and hoarse voice is found to have clustered painful vesicles and ulcers on the lips, tongue, and hard palate (suspected HSV laryngotracheitis). Which standard croup treatment must be WITHHELD?",
      "options": {
        "A": "Humidified oxygen and close airway monitoring in High Care",
        "B": "Nebulised Adrenaline (1 mL 1:1000 + 4 mL NS) for acute stridor relief",
        "C": "IV Aciclovir therapy and ENT airway assessment",
        "D": "Oral or IV Dexamethasone 0.6 mg/kg (risk of disseminated HSV infection)"
      },
      "correct_key": "D",
      "explanation_correct": "CHBAH 2024 UAO protocol strictly warns: DO NOT give steroids (Dexamethasone) if HSV laryngotracheitis is suspected, as corticosteroids promote disseminated/necrotising HSV disease.",
      "distractor_rationales": {
        "A": "Oxygen and High Care airway monitoring are essential.",
        "B": "Nebulised adrenaline provides temporary symptomatic airway relief without immunosuppression.",
        "C": "IV Aciclovir treats the underlying HSV infection and ENT assesses airway ulceration."
      }
    },
    {
      "id": "chbah-q38",
      "specialty_id": "nephrology",
      "primary_label": "Nephrology & Infectious Diseases",
      "secondary_label": "Urinary Tract Infection",
      "asset_type": "MCQs",
      "source_tag": "[CHBAH | 2024 | Ch. 57 UTI | pp. 254–255]",
      "stem": "A well-appearing 3-year-old girl has a confirmed uncomplicated febrile UTI (clean-catch urine: nitrites+, leucocytes 3+). Which oral empiric antibiotic should be prescribed per CHBAH 2024 SA resistance patterns?",
      "options": {
        "A": "Oral Amoxicillin 30 mg/kg q8h (first-line for all Gram-negative UTIs)",
        "B": "Oral Co-trimoxazole (Bactrim) BD for 5 days",
        "C": "Oral Ampicillin syrup for 7 days",
        "D": "Oral Cefalexin or Cefixime (high SA E. coli resistance to Amp/Amox/Bactrim)"
      },
      "correct_key": "D",
      "explanation_correct": "CHBAH 2024 UTI protocol recommends oral Cefalexin or Cefixime for outpatient UTI because South African E. coli isolates show high resistance to Ampicillin, Amoxicillin, and Co-trimoxazole.",
      "distractor_rationales": {
        "A": "SA community E. coli has >70% resistance to plain Amoxicillin.",
        "B": "Co-trimoxazole resistance in SA paediatric uropathogens is unacceptably high.",
        "C": "Ampicillin has both poor oral bioavailability and widespread E. coli resistance."
      }
    },
    {
      "id": "chbah-q39",
      "specialty_id": "neonatology",
      "primary_label": "Neonatology",
      "secondary_label": "Neonatal Meropenem Dosing (NDoH 2024)",
      "asset_type": "MCQs",
      "source_tag": "[NDoH Sono | Apr 2024 | p. 17]",
      "stem": "A 12-day-old preterm neonate (born at 30 weeks, weight 1.4 kg) develops late-onset Klebsiella meningitis confirmed on CSF. What is the NDoH Sono (Apr 2024) recommended IV Meropenem dose and interval?",
      "options": {
        "A": "20 mg/kg IV q12h for 7 days",
        "B": "10 mg/kg IV q8h for 10 days",
        "C": "20 mg/kg IV q8h for 14 days",
        "D": "40 mg/kg IV q8h for 21 days (meningitis dose & Gram-negative duration)"
      },
      "correct_key": "D",
      "explanation_correct": "NDoH Sono (Apr 2024, pp. 14 & 17): Neonatal meningitis / Pseudomonas requires Meropenem 40 mg/kg IV q8h, and Gram-negative neonatal meningitis requires 21 days of IV therapy.",
      "distractor_rationales": {
        "A": "20 mg/kg q12h is for uncomplicated LOS (<32w & <14d) without CNS involvement, and 7 days is far too short.",
        "B": "10 mg/kg is sub-therapeutic and risks CNS treatment failure.",
        "C": "20 mg/kg q8h is for non-meningitis LOS/NEC, and 14 days is for GBS (not Gram-negative) meningitis."
      }
    },
    {
      "id": "chbah-q40",
      "specialty_id": "emergency",
      "primary_label": "Emergencies & Trauma",
      "secondary_label": "WHO ETAT & SA EPI Update",
      "asset_type": "MCQs",
      "source_tag": "[WHO Pocket Book | 2013 | pp. 2–6] & [SA EPI | 2026]",
      "stem": "At outpatient triage, an infant presents with bilateral pedal oedema and visible severe wasting (WHO ETAT '3TPR MOB' Priority Signs), and her 7-month-old sibling has never received a measles vaccine. Which statement is completely accurate?",
      "options": {
        "A": "Bilateral oedema is a routine non-urgent queue sign; measles vaccine is first due at 9 months",
        "B": "Visible wasting is an Emergency ABCD sign requiring immediate 20 mL/kg 0.9% NaCl bolus",
        "C": "Only fever >40°C is an ETAT priority sign; measles vaccine is given at 9 and 18 months in SA",
        "D": "Both oedema and visible severe wasting are ETAT Priority Signs ('M' & 'O' in 3TPR MOB), and the 7-month-old is overdue for SA EPI 2026 6-month Measles vaccine"
      },
      "correct_key": "D",
      "explanation_correct": "In WHO ETAT '3TPR MOB', M = Malnutrition (visible severe wasting) and O = Oedema of both feet (Priority Signs requiring rapid assessment). Under SA EPI 2026 (updating MIMS 2014's 9 & 18m), Measles vaccine is given at 6 months and 12 months.",
      "distractor_rationales": {
        "A": "Oedema is a high-priority SAM sign, and SA EPI 2026 moved first measles dose to 6 months (not 9 months).",
        "B": "SAM without shock is a Priority sign, and 20 mL/kg 0.9% NaCl boluses are contraindicated in SAM.",
        "C": "3TPR MOB includes 11 priority signs, and 9 & 18 months is the superseded pre-2015 SA schedule."
      }
    }
  ],
  "flashcards": [
    {
      "id": "chbah-fc01",
      "specialty_id": "nephrology",
      "primary_label": "Nephrology",
      "secondary_label": "AKI",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | AKI | p. 23]",
      "front": "SI Revised Schwartz eGFR formula (and p. 23 print-typo catch)?",
      "back": "eGFR = 36.5 × Height (cm) / SCr (µmol/L). (Note: 0.413 is for mg/dL, NOT µmol/L; invalid in evolving AKI or SAM.) [CHBAH | 2024 | AKI | p. 23]"
    },
    {
      "id": "chbah-fc02",
      "specialty_id": "nephrology",
      "primary_label": "Nephrology",
      "secondary_label": "AKI",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | AKI | p. 23]",
      "front": "Oliguric volume-replete AKI daily fluid allowance?",
      "back": "Insensible losses ONLY: 20–30 mL/kg/day (+ measured urine/GI losses). Furosemide 5 mg/kg ONLY if volume overloaded. [CHBAH | 2024 | AKI | p. 23]"
    },
    {
      "id": "chbah-fc03",
      "specialty_id": "picu",
      "primary_label": "PICU & Pulmonology",
      "secondary_label": "Advanced Respiratory",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Adv Resp | pp. 27–28]",
      "front": "HFNC flow formula (<30 kg vs ≥30 kg) & Clinical Respiratory Score failure cut-off?",
      "back": "<30 kg: 2 L/kg first 10 kg + 0.5 L/kg above 10 kg. ≥30 kg: 1 L/kg (max 60 L/min). CRS ≥6 predicts HFNC failure. [CHBAH | 2024 | Adv Resp | pp. 27–28]"
    },
    {
      "id": "chbah-fc04",
      "specialty_id": "picu",
      "primary_label": "PICU & Pulmonology",
      "secondary_label": "Advanced Respiratory",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Adv Resp | pp. 31–35]",
      "front": "IMV lung-protective targets & pre-extubation cuff-leak steroid dose?",
      "back": "Vt 6–8 mL/kg IBW (4–6 stiff lung), Pplat ≤28–30, Driving Pressure ≤15 cmH2O, no SIMV. Cuff leak <15% → Dexamethasone 0.6 mg/kg IV 6h pre-extubation. [CHBAH | 2024 | Adv Resp | pp. 31–35]"
    },
    {
      "id": "chbah-fc05",
      "specialty_id": "infectious-diseases",
      "primary_label": "Infectious Diseases",
      "secondary_label": "AMS",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | AMS | p. 42]",
      "front": "CHBAH first-line empiric HAI antibiotics & when to add Vancomycin?",
      "back": "Piperacillin-Tazobactam (Tazocin) + Amikacin (Cefepime/Ceftazidime if stockout). NO routine Vancomycin — reserve for SSTI, central/PD lines, or prior MRSA. [CHBAH | 2024 | AMS | p. 42]"
    },
    {
      "id": "chbah-fc06",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Arrhythmia",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Arrhythmia | pp. 46–47]",
      "front": "Stable vs unstable SVT first-line & drug strictly contraindicated in WPW?",
      "back": "Unstable: Sync CV 0.5–2 J/kg. Stable: Ice to forehead (no eyeball pressure!) → Adenosine 100 mcg/kg rapid IV. NEVER give Digoxin in WPW. [CHBAH | 2024 | Arrhythmia | pp. 46–47]"
    },
    {
      "id": "chbah-fc07",
      "specialty_id": "rheumatology",
      "primary_label": "Rheumatology",
      "secondary_label": "Septic Arthritis",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Arthritis | p. 53]",
      "front": "Empiric IV antibiotics & duration for paediatric septic arthritis / osteomyelitis?",
      "back": "Children: Cloxacillin 50 mg/kg q6h + Ceftriaxone 50 mg/kg q12h (Neonates: Clox + Cefotaxime). MRSA: Vancomycin 15 mg/kg q6h. Total 4–6w + ortho washout. [CHBAH | 2024 | Arthritis | p. 53]"
    },
    {
      "id": "chbah-fc08",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology",
      "secondary_label": "Ascites & SBP",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Ascites | pp. 56–60]",
      "front": "SAAG portal HTN cut-off, SBP cell criteria, and 3 reasons to STOP diuretics?",
      "back": "SAAG ≥1.1 g/dL = portal HTN. SBP: WCC >500 or PMN >250/mm³ → IV Cefotaxime 5–7d. Stop diuretics if encephalopathy, Na <120, or SCr >180 µmol/L. [CHBAH | 2024 | Ascites | pp. 56–60]"
    },
    {
      "id": "chbah-fc09",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology",
      "secondary_label": "Asthma",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Asthma | p. 64]",
      "front": "IV Salbutamol, IV MgSO4, and IV Aminophylline doses in life-threatening asthma?",
      "back": "IV Salbutamol 15 mcg/kg over 10m; IV MgSO4 50 mg/kg (max 2 g) over 20m; IV Aminophylline (last resort) 5 mg/kg over 20m then 0.5–1 mg/kg/h. [CHBAH | 2024 | Asthma | p. 64]"
    },
    {
      "id": "chbah-fc10",
      "specialty_id": "haematology-oncology",
      "primary_label": "Haematology-Oncology",
      "secondary_label": "Bleeding & ITP",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Bleeding & ITP | pp. 66–69]",
      "front": "Umbilical stump bleed with normal PT/aPTT? And Tranexamic acid contraindication in ITP?",
      "back": "Factor XIII deficiency (or afibrinogenaemia). ITP Grade ≥3: Prednisone 4 mg/kg/d × 4d or IVIG 1 g/kg. NEVER give Tranexamic acid if haematuria! [CHBAH | 2024 | Bleeding & ITP | pp. 66–69]"
    },
    {
      "id": "chbah-fc11",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology",
      "secondary_label": "Bronchiolitis",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Bronchiolitis | pp. 71–72]",
      "front": "Modified Tal Score bands & 5 indications for antibiotics in bronchiolitis?",
      "back": "≤5 Mild, 6–10 Mod, 11–12 Severe. Abx ONLY if: neonate, ventilated/severe, high-risk comorbidity, CRP ≥40 mg/L, or prolonged fever. [CHBAH | 2024 | Bronchiolitis | pp. 71–72]"
    },
    {
      "id": "chbah-fc12",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Cardiogenic Shock",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Cardiogenic Shock | pp. 78–79]",
      "front": "Cardiogenic shock fluid bolus cap & duct-dependent neonate Prostin dose?",
      "back": "Cautious 5–10 mL/kg 0.9% NaCl over 15 min. Prostin (PGE1) 0.05–0.1 mcg/kg/min IV (anticipate apnoea!). [CHBAH | 2024 | Cardiogenic Shock | pp. 78–79]"
    },
    {
      "id": "chbah-fc13",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology",
      "secondary_label": "Cholestasis",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Cholestasis | pp. 86–90]",
      "front": "Conjugated hyperbilirubinaemia definition & Kasai surgery deadline?",
      "back": "Conj bili >17.1 µmol/L (if TSB <85.5) or >20% of TSB. Kasai portoenterostomy MUST be done <60 days of life. [CHBAH | 2024 | Cholestasis | pp. 86–90]"
    },
    {
      "id": "chbah-fc14",
      "specialty_id": "neurology",
      "primary_label": "Neurology",
      "secondary_label": "Brain Death",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Brain Death | pp. 101–102]",
      "front": "SA Brain Death (2021) doctor requirements, temp threshold, & apnoea PaCO2 criteria?",
      "back": "2 HPCSA doctors (1 >5y post-qual), core temp ≥36°C, apnoea test PaCO2 ≥60 mmHg AND ≥20 mmHg rise above baseline. [CHBAH | 2024 | Brain Death | pp. 101–102]"
    },
    {
      "id": "chbah-fc15",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Tet Spells",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Tet Spells | pp. 99–100]",
      "front": "4 key drugs for refractory Tet spell & post-spell transfusion threshold?",
      "back": "Ketamine 0.5–1 mg/kg IV, Morphine 0.05–0.1 mg/kg, Phenylephrine 0.1–0.5 mcg/kg/min, Esmolol 500 mcg/kg load. Transfuse PRBC if Hb <10 g/dL. [CHBAH | 2024 | Tet Spells | pp. 99–100]"
    },
    {
      "id": "chbah-fc16",
      "specialty_id": "endocrinology",
      "primary_label": "Endocrinology",
      "secondary_label": "DKA",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | DKA | pp. 105–112]",
      "front": "DKA Corrected Na, Effective Osmolality, insulin rate, & dextrose switch threshold?",
      "back": "Corr Na = Na + 1.6×((Glu−5.6)/5.6); Eff Osm = 2×Na + Glu; Insulin 0.1 U/kg/h (no bolus); switch to RHS at Glu ≤14; if Glu <4 give 2 mL/kg 10% DW (DO NOT stop insulin). [CHBAH | 2024 | DKA | pp. 105–112]"
    },
    {
      "id": "chbah-fc17",
      "specialty_id": "endocrinology",
      "primary_label": "Endocrinology",
      "secondary_label": "DKA Cerebral Oedema",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | DKA | pp. 109–111]",
      "front": "DKA K+ replacement tiers & cerebral oedema hyperosmolar doses?",
      "back": "K <3→40, 3–4→30, 4.1–5.5→20, >5.5→0 mmol/L (max 0.3 mmol/kg/h). Cerebral oedema: cut fluids 1/3 over 72h + 5% HTS 3–5 mL/kg over 30m OR Mannitol 0.5–1 g/kg over 20m. [CHBAH | 2024 | DKA | pp. 109–111]"
    },
    {
      "id": "chbah-fc18",
      "specialty_id": "neurology",
      "primary_label": "Neurology",
      "secondary_label": "Febrile Seizures",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Febrile Seizures | p. 114]",
      "front": "CHBAH mandatory LP criteria in febrile seizures?",
      "back": "ALL children <18 months (high SA HIV/SAM/meningitis burden), meningism, antibiotic-pretreated, or febrile status epilepticus (>30m). [CHBAH | 2024 | Febrile Seizures | p. 114]"
    },
    {
      "id": "chbah-fc19",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology",
      "secondary_label": "AGE & Formulas",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | AGE & Formulas | pp. 115–125]",
      "front": "Stool osmotic gap formula & ultra-high MCT formula for chylothorax?",
      "back": "Osmotic gap = 290 − 2×(Stool Na + K): <50 secretory, >100 osmotic. Monogen (84% MCT) for chylothorax/LCFAD. [CHBAH | 2024 | AGE & Formulas | pp. 115–125]"
    },
    {
      "id": "chbah-fc20",
      "specialty_id": "haematology-oncology",
      "primary_label": "Haematology-Oncology",
      "secondary_label": "Haemophilia",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Haemophilia | pp. 129–131]",
      "front": "Haemophilia A ICH FVIII schedule & Emicizumab black-box interaction?",
      "back": "ICH FVIII: 50 IU/kg q8h × 3d → q12h × 4d → daily × 14d (21d). On Emicizumab: AVOID FEIBA (thrombosis/TMA risk; use NovoSeven; aPTT falsely short). [CHBAH | 2024 | Haemophilia | pp. 129–131]"
    },
    {
      "id": "chbah-fc21",
      "specialty_id": "hiv-tb",
      "primary_label": "HIV & TB",
      "secondary_label": "Paediatric HIV",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | HIV | pp. 132–134]",
      "front": "SA first-line ART (>28d & ≥3 kg) & mandatory DTG adjustment on Rifampicin?",
      "back": "ABC + 3TC + DTG (TLD if ≥10y & ≥30 kg). On Rifampicin: DOUBLE DTG to BD (q12h) until 2 weeks AFTER Rifampicin stops! [CHBAH | 2024 | HIV | pp. 132–134]"
    },
    {
      "id": "chbah-fc22",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology",
      "secondary_label": "HFNC Airvo 2",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | HFNC | pp. 137–141]",
      "front": "Airvo 2 Junior weight limit, humidifier fluid, & FiO2 intubation trigger?",
      "back": "Junior circuit <13 kg (max 25 L/min, 34°C locked). STERILE WATER ONLY. If FiO2 >60% needed for SpO2 >92% → INTUBATE. [CHBAH | 2024 | HFNC | pp. 137–141]"
    },
    {
      "id": "chbah-fc23",
      "specialty_id": "emergency",
      "primary_label": "Emergencies & Trauma",
      "secondary_label": "Hypokalaemia",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | HypoK | p. 158]",
      "front": "CHBAH 20 mL K+ Rider formula for severe hypokalaemia (K <2.5)?",
      "back": "(Wt × 0.3 × 4) / 2 mL of 10% KCl (2 mmol/mL) topped to 20 mL with 5% DW @ 5 mL/h × 4h on ECG monitor (= 0.3 mmol/kg/h). [CHBAH | 2024 | HypoK | p. 158]"
    },
    {
      "id": "chbah-fc24",
      "specialty_id": "emergency",
      "primary_label": "Emergencies & Trauma",
      "secondary_label": "Hyperkalaemia",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | HyperK | p. 144]",
      "front": "4 immediate IV agents & doses for Hyperkalaemia (>5.5 mmol/L)?",
      "back": "10% Ca gluconate 0.5–1 mL/kg over 10m; IV Salbutamol 4 mcg/kg over 15m q2h; 8.4% NaHCO3 1–2 mmol/kg; Furosemide 1–2 mg/kg (Kayexalate 1 g/kg q6h PO/PR). [CHBAH | 2024 | HyperK | p. 144]"
    },
    {
      "id": "chbah-fc25",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Hypertensive Emergency",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | HTN | pp. 148–149]",
      "front": "Safe BP reduction rate in hypertensive crisis & CHBAH IV Labetalol dilution?",
      "back": "Reduce ≤25% of planned drop in first 8h, rest over 12–24h. Labetalol: 0.2 mg/kg bolus then 0.5–3 mg/kg/h (100 mg + 80 mL NS/5%D = 1 mg/mL). [CHBAH | 2024 | HTN | pp. 148–149]"
    },
    {
      "id": "chbah-fc26",
      "specialty_id": "emergency",
      "primary_label": "Emergencies & Trauma",
      "secondary_label": "Hypocalcaemia & HypoMg",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | HypoCa/Mg | pp. 151–160]",
      "front": "Symptomatic hypocalcaemia 10% Ca-gluconate dose & essential electrolyte to check?",
      "back": "Neonate 1–2 mL/kg (1:1 diluted over 10m); Child 0.2–0.5 mL/kg (max 10 mL). ALWAYS check & correct Magnesium (<0.65: neonate 50% MgSO4 0.05–0.1 mL/kg slow). [CHBAH | 2024 | HypoCa/Mg | pp. 151–160]"
    },
    {
      "id": "chbah-fc27",
      "specialty_id": "endocrinology",
      "primary_label": "Endocrinology",
      "secondary_label": "Hypoglycaemia",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Hypoglycaemia | pp. 154–157]",
      "front": "Child vs Neonate hypoglycaemia bolus & GIR threshold for hyperinsulinism?",
      "back": "Child (<3.3): critical sample first → 2–4 mL/kg 10% DW → 6 mL/kg/h. Neonate (<2.6): 2.5 mL/kg 10% DW → GIR 6–12 mg/kg/min. GIR >12 = hyperinsulinism → Diazoxide 5–25 mg/kg/d. [CHBAH | 2024 | Hypoglycaemia | pp. 154–157]"
    },
    {
      "id": "chbah-fc28",
      "specialty_id": "endocrinology",
      "primary_label": "Endocrinology",
      "secondary_label": "Hypophosphataemia",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | HypoPO4 | pp. 161–162]",
      "front": "Biochemical trigger for Rickets of Prematurity (<1500g at 4–5w) & PO dose?",
      "back": "PO4 <1.3 mmol/L AND ALP >800 IU/L → PO phosphate 45–60 mg/kg/d (Sandoz 500 mg = 16 mmol; Lenolax PO 133 mg/mL). [CHBAH | 2024 | HypoPO4 | pp. 161–162]"
    },
    {
      "id": "chbah-fc29",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Infective Endocarditis",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | IE | pp. 170–172]",
      "front": "IE blood culture protocol, CHBAH NHLS Micro ext, & dental prophylaxis dose?",
      "back": "3 blood cultures 12h apart; call NHLS Micro ext 8003 for >5d incubation; 4–6w IV abx; Dental prophylaxis Amoxicillin 50 mg/kg 30–60m prior. [CHBAH | 2024 | IE | pp. 170–172]"
    },
    {
      "id": "chbah-fc30",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology",
      "secondary_label": "PALF",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | PALF | pp. 173–175]",
      "front": "PALF INR diagnostic criteria & fluid restriction rule?",
      "back": "INR >1.5 WITH encephalopathy OR INR >2.0 WITHOUT encephalopathy. Restrict fluids to 80% maint; Vit K, Pantoprazole, Lactulose, PO Gent, Cefotaxime, NAC; NO routine FFP. [CHBAH | 2024 | PALF | pp. 173–175]"
    },
    {
      "id": "chbah-fc31",
      "specialty_id": "gastroenterology",
      "primary_label": "Nutrition & GE",
      "secondary_label": "SAM",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | SAM | pp. 177–180]",
      "front": "CHBAH SAM rehydration fluid, shock overload signs, & PRBC transfusion cut-off?",
      "back": "Half-strength Hydrol (Na 43, K 20). Shock: ½ DD 15 mL/kg/1h — STOP if HR +25 or RR +5! Transfuse PRBC 10 mL/kg ONLY if Hb <4 g/dL. Mandatory 03:00 AM HGT. [CHBAH | 2024 | SAM | pp. 177–180]"
    },
    {
      "id": "chbah-fc32",
      "specialty_id": "infectious-diseases",
      "primary_label": "Infectious Diseases",
      "secondary_label": "Meningitis",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Meningitis | pp. 182–184]",
      "front": "CHBAH CSF ADA TB cut-off & bacterial meningitis IV durations?",
      "back": "CSF ADA >6 U/L suggests TBM. Empiric Ceftriaxone 100 mg/kg/d (Cefotaxime 200 + Ampicillin in neonates). Gram+ 10–14d, Gram− 21d, HSV Aciclovir 21d. [CHBAH | 2024 | Meningitis | pp. 182–184]"
    },
    {
      "id": "chbah-fc33",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Myocarditis",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Myocarditis | pp. 185–186]",
      "front": "Two key biochemical markers & steroid rule in acute viral myocarditis?",
      "back": "Troponin T >52 ng/L & AST >100 U/L. IVIG 1–2 g/kg; AVOID steroids during acute viral replication phase. [CHBAH | 2024 | Myocarditis | pp. 185–186]"
    },
    {
      "id": "chbah-fc34",
      "specialty_id": "nephrology",
      "primary_label": "Nephrology",
      "secondary_label": "Nephrotic Syndrome",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Nephrotic | pp. 188–189]",
      "front": "Nephrotic diagnostic PCR/albumin & immunosuppression rule during infection?",
      "back": "Spot PCR >0.2 g/mmol, Albumin <25 g/L. 20% Albumin 1 g/kg over 6h + Lasix 1–2 mg/kg. Omit MMF in infection, NEVER omit Prednisone. [CHBAH | 2024 | Nephrotic | pp. 188–189]"
    },
    {
      "id": "chbah-fc35",
      "specialty_id": "haematology-oncology",
      "primary_label": "Haematology-Oncology",
      "secondary_label": "Febrile Neutropaenia",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Neutropaenia | pp. 190–193]",
      "front": "Febrile neutropaenia temp cut-offs, Golden Hour abx, & Amphotericin B nephroprotection?",
      "back": "Single ≥38.5°C or ≥38.0°C for 1h (NO rectal temp/PR). Pip-Taz 100 / Ceftaz 50 / Mero 40 mg/kg q8h <60m. Ampho B: Mannitol 0.5 g/kg prime + 20h infusion + 25 mg Solucortef + 3 L/m²/d NS/K/PO4/Mg. [CHBAH | 2024 | Neutropaenia | pp. 190–193]"
    },
    {
      "id": "chbah-fc36",
      "specialty_id": "haematology-oncology",
      "primary_label": "Haematology-Oncology",
      "secondary_label": "Oncologic Emergencies",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Onc Emerg | pp. 195–198]",
      "front": "Cairo-Bishop TLS cut-offs, Rasburicase contraindication, & SVC airway rule?",
      "back": "UA ≥0.44, K ≥6, PO4 ≥2.1, Ca ≤1.75; hydrate 2–3 L/m²/d K-free (UOP >100 mL/m²/h). NO Rasburicase in G6PD! SVC/SMS: DO NOT SEDATE (femoral IV). [CHBAH | 2024 | Onc Emerg | pp. 195–198]"
    },
    {
      "id": "chbah-fc37",
      "specialty_id": "emergency",
      "primary_label": "Emergencies & Trauma",
      "secondary_label": "Ward 39 Sleepover",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Ward 39 | pp. 200–202]",
      "front": "Top 6 exclusion criteria for CHBAH Ward 39 Sleepover?",
      "back": "<6 weeks or <4 kg, IV antibiotics, SpO2 ≤90%, oedematous SAM, K <2.6 or Na >150, status epilepticus, or parasuicide without psych clearance. [CHBAH | 2024 | Ward 39 | pp. 200–202]"
    },
    {
      "id": "chbah-fc38",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology",
      "secondary_label": "Pleural Effusion",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Pleural Effusion | pp. 204–205]",
      "front": "ICD clamping volume threshold & Alteplase empyema fibrinolysis dose?",
      "back": "Clamp ICD for 1h after draining 10 mL/kg. Alteplase 4 mg (1–2 mg infants) in 20–40 mL NS × 6 doses q12h (clamp 1h each). [CHBAH | 2024 | Pleural Effusion | pp. 204–205]"
    },
    {
      "id": "chbah-fc39",
      "specialty_id": "pulmonology",
      "primary_label": "Pulmonology",
      "secondary_label": "Pneumonia & PCP",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Pneumonia | pp. 207–209]",
      "front": "PCP Co-trimoxazole dosing & CAP ICU transfer triggers?",
      "back": "Co-trimoxazole 10 mg/kg TMP load → 5 mg/kg q6h × 14–21d + Prednisone 2 mg/kg/d + consider CMV Ganciclovir. ICU if SpO2 <90% on FiO2 >60% or P/F <100. [CHBAH | 2024 | Pneumonia | pp. 207–209]"
    },
    {
      "id": "chbah-fc40",
      "specialty_id": "cardiology",
      "primary_label": "Cardiology",
      "secondary_label": "Rheumatic Fever",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | ARF | pp. 216–218]",
      "front": "Moderate/High-Risk Jones 2015 SA differences & Benzathine Pen G doses?",
      "back": "Monoarthritis & polyarthralgia are MAJOR; monoarthralgia, fever ≥38°C, ESR ≥30 are MINOR. Benzathine Pen G IM q4w: 1.2 MU (>20 kg) / 600,000 U (<20 kg). [CHBAH | 2024 | ARF | pp. 216–218]"
    },
    {
      "id": "chbah-fc41",
      "specialty_id": "picu",
      "primary_label": "PICU & Emergencies",
      "secondary_label": "Sepsis & Dilutions",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Sepsis | pp. 222–228]",
      "front": "Phoenix Sepsis cut-off, first-line vasoactive, & Epinephrine SS/DS/QS in 200 mL?",
      "back": "Phoenix ≥2 (Septic shock CV ≥1). Adrenaline/Noradrenaline 0.05–1 mcg/kg/min (NO Dopamine!). Epi in 200 mL: SS 5 mg (÷25), DS 10 mg (÷50), QS 20 mg (÷100). [CHBAH | 2024 | Sepsis | pp. 222–228]"
    },
    {
      "id": "chbah-fc42",
      "specialty_id": "endocrinology",
      "primary_label": "Endocrinology",
      "secondary_label": "DSD & CAH",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | DSD | pp. 230–232]",
      "front": "When to draw 17-OHP in DSD & CAH adrenal crisis Hydrocortisone dose?",
      "back": "Draw 17-OHP + U&E at 72 hours of life (EGS 1.5–10). CAH crisis: IV Hydrocortisone 50 mg/m² bolus + 50 mg/m²/24h infusion + 0.9% NaCl. [CHBAH | 2024 | DSD | pp. 230–232]"
    },
    {
      "id": "chbah-fc43",
      "specialty_id": "neurology",
      "primary_label": "Neurology",
      "secondary_label": "Status Epilepticus",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Status | pp. 233–235]",
      "front": "CHBAH 5-Line Status Epilepticus ladder (drug & key dose per line)?",
      "back": "1: Benzo (max 2 doses) → 2: Valproate 20–40 mg/kg (or Phenobarb 15) → 3: Phenytoin 18 mg/kg over 45m in NS ONLY → 4: Phenobarb/Levetiracetam 20 mg/kg → 5: Midazolam infusion. [CHBAH | 2024 | Status | pp. 233–235]"
    },
    {
      "id": "chbah-fc44",
      "specialty_id": "social-community",
      "primary_label": "Social & Community",
      "secondary_label": "SCAN",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | SCAN | pp. 239–240]",
      "front": "SAECK forensic collection windows (Oral, Anal, Genital) & 2 mandatory SA forms?",
      "back": "Oral ≤12h, Anal ≤24h, Genital pre-pubertal ≤72h / pubertal ≤120h. Form 22 (Sec 110 Children's Act) + J88 (Sec 54 Sexual Offences Act). [CHBAH | 2024 | SCAN | pp. 239–240]"
    },
    {
      "id": "chbah-fc45",
      "specialty_id": "hiv-tb",
      "primary_label": "HIV & TB",
      "secondary_label": "Paediatric TB",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | TB | pp. 249–250]",
      "front": "Non-severe PTB duration (SHINE) & 4-drug TBM regimen?",
      "back": "Non-severe PTB (3m–<16y): 4 months (2HRZ(E)+2HR). TBM: H 15–20 + R 15–20 + Ethionamide 15–20 + Z 30–40 + Pyridoxine 12.5 mg + Prednisone 2 mg/kg/d × 4w. [CHBAH | 2024 | TB | pp. 249–250]"
    },
    {
      "id": "chbah-fc46",
      "specialty_id": "gastroenterology",
      "primary_label": "Gastroenterology",
      "secondary_label": "Variceal Bleed",
      "asset_type": "Flashcards",
      "source_tag": "[CHBAH | 2024 | Variceal | pp. 257–258]",
      "front": "Acute variceal bleed Octreotide dose, antibiotic, & Sengstaken max duration?",
      "back": "Octreotide 2 mcg/kg IV stat then 1–2 mcg/kg/h (max 50 mcg/h) × 3–5d + IV Cefotaxime/Ceftriaxone × 7d + avoid over-transfusion. Sengstaken max 24h. [CHBAH | 2024 | Variceal | pp. 257–258]"
    },
    {
      "id": "chbah-fc47",
      "specialty_id": "neonatology",
      "primary_label": "Neonatology",
      "secondary_label": "NDoH Sono 2024",
      "asset_type": "Flashcards",
      "source_tag": "[NDoH Sono | Apr 2024 | pp. 17, 21–22]",
      "front": "NDoH Sono 2024 NPO fluid split (<1000g vs ≥1000g), referral cut-off, & Meropenem meningitis dose?",
      "back": "<1000g = 5% DW; ≥1000g = 10% Neonatalyte. Refer if <1800g or <34w. Meropenem meningitis = 40 mg/kg IV q8h × 21d. [NDoH Sono | Apr 2024 | pp. 17, 21–22]"
    },
    {
      "id": "chbah-fc48",
      "specialty_id": "emergency",
      "primary_label": "Emergencies & Trauma",
      "secondary_label": "WHO ETAT & SA EPI 2026",
      "asset_type": "Flashcards",
      "source_tag": "[WHO 2013 pp. 2–6] & [SA EPI 2026]",
      "front": "What does WHO ETAT '3TPR MOB' stand for, and what is the 2026 SA EPI Measles schedule?",
      "back": "Tiny baby, Temp, Trauma, Pallor, Poisoning, Pain, Resp distress, Restless/lethargic, Referral, Malnutrition, Oedema, Burns. SA EPI 2026 Measles: 6m & 12m (replaces 9m/18m). [WHO 2013 pp. 2–6] & [SA EPI 2026]"
    }
  ]
};
})();
