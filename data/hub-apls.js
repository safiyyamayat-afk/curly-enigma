window.HUB_APLS = {
  "meta": {
    "edition": "APLS 7th Edition (2023 / 2024)",
    "totalAlgorithms": 27,
    "note": "Complete APLS 7th Edition Hub — 27 structured algorithms & 36 official visual charts with live WETFLAG, Trauma, Sepsis Six, and Parkland Burns calculators."
  },
  "algorithms": [
    {
      "id": "apls-aide-memoire",
      "title": "APLS Aide Memoire (Age-Based Reference)",
      "category": "Core Resuscitation",
      "edition": "APLS 7e (Sept 2025)",
      "summary": "Official APLS 7e age-banded quick reference (Birth to Adult): guide weights, cuffed ETT sizes & lengths, 4 J/kg energy, 10 mL/kg fluid, adrenaline 1:10 000, lorazepam, 10% glucose, and normal RR/HR/SBP percentiles.",
      "stgVariance": "SA Paediatric STG (March 2026) Priority: For hypoglycaemia, SA STG gives 2 mL/kg of 10% dextrose IV (vs APLS Aide Memoire 3 mL/kg of 10% glucose, max 100 mL). All other emergency doses (4 J/kg defib, 10 mL/kg fluid, adrenaline 0.1 mL/kg 1:10 000, lorazepam 0.1 mg/kg max 4 mg) align.",
      "steps": [
        "Select age band (Birth → Adult) to read estimated guide weight (kg) when actual weight is unknown.",
        "Airway: Confirm cuffed ETT internal diameter (mm) and oral insertion length at teeth/gums (cm); for newborns, uncuffed 2.5–3.0 mm may be used.",
        "Defibrillation: 4 J/kg rounded to nearest selectable defibrillator setting (20 J at birth → 150 J at 12–14 yrs).",
        "Fluid Bolus: 10 mL/kg isotonic crystalloid (max 500 mL per bolus in adolescents/adults).",
        "Adrenaline (Arrest): 0.1 mL/kg of 1:10 000 IV/IO (10 mcg/kg; adult 10 mL = 1 mg).",
        "Lorazepam (Seizures): 0.1 mg/kg IV/IO (max 4 mg).",
        "Glucose (Hypoglycaemia): SA STG 2 mL/kg 10% dextrose IV (APLS Aide Memoire lists 3 mL/kg 10% glucose, max 100 mL).",
        "Check age-specific vital sign bands (RR 5th–95th, HR 5th–95th, SBP 5th/50th/95th percentiles)."
      ],
      "keyPoints": [
        "Updated September 2025 APLS 7th Edition Aide Memoire — includes cuffed ETT sizing from birth (3.0 mm) to adult (8.0 mm).",
        "Use the interactive Age Selector below to pull instant bedside numbers without zooming the table.",
        "Remember the SA STG hypoglycaemia rule: 2 mL/kg 10% dextrose IV (note APLS 3 mL/kg)."
      ],
      "images": [
        {
          "src": "assets/img/apls/aide-memoire.webp",
          "label": "APLS 7e Aide Memoire (Sept 2025)"
        }
      ]
    },
    {
      "id": "apls-structured-approach",
      "title": "Structured Approach to Paediatric Emergencies",
      "category": "Approach",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "emergency",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/structured-approach.webp",
          "label": "APLS 7e: Structured Approach"
        }
      ],
      "summary": "Three-phase framework (Immediate → Focused → Detailed Review) guiding every paediatric emergency from arrival to definitive care.",
      "steps": [
        "Prepare for child’s arrival (team roles, weight estimation, WETFLAG, equipment).",
        "IMMEDIATE — Primary Survey (ABCDE) looking for immediately life-threatening issues → Resuscitation.",
        "FOCUSED — Secondary Survey looking for key features to aid diagnosis → Emergency treatment.",
        "DETAILED REVIEW — Reassessment & physiological system control → Continuing stabilisation.",
        "Transfer to definitive care (PICU / theatre / specialist ward)."
      ],
      "keyPoints": [
        "Never progress past a life-threatening ABCDE problem without starting resuscitation first.",
        "Continuously loop back to reassessment after every intervention."
      ],
      "stgVariance": "Fully aligned with SA Paediatric STG Chapter 1 (Emergencies and Trauma) and CHBAH Bara Paediatric Resuscitation approach."
    },
    {
      "id": "apls-vf-pvt",
      "title": "Ventricular Fibrillation & Pulseless VT (Shockable Arrest)",
      "category": "Arrhythmias & Arrest",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "cardiology",
        "emergency",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/vf-pvt.webp",
          "label": "APLS 7e: VF / Pulseless VT"
        }
      ],
      "summary": "Shockable cardiac arrest algorithm: 4 J/kg defibrillation, 2-minute CPR cycles, Adrenaline after 3rd & alternate shocks, Amiodarone after 3rd & 5th shocks only.",
      "steps": [
        "Attach ECG monitor / defibrillator → Assess rhythm → VF / pulseless VT (SHOCKABLE).",
        "Deliver Shock 4 J/kg → Immediately recommence CPR (minimise interruptions) for 2 minutes.",
        "During CPR: treat 4Hs & 4Ts, high-flow O2, IV/IO access, intubate (minimise interruptions).",
        "Adrenaline 10 mcg/kg IV/IO after 3rd shock, then after every alternate shock.",
        "Amiodarone 5 mg/kg IV/IO after 3rd and 5th shocks ONLY.",
        "On ROSC (signs of life): Post-cardiac arrest management — SpO2 94–98%, normal PaCO2, avoid hypotension, targeted temperature management, glucose control."
      ],
      "keyPoints": [
        "Defibrillation energy: 4 J/kg (every shock).",
        "Adrenaline 10 mcg/kg = 0.1 mL/kg of 1:10 000 IV/IO — given after 3rd shock, then 5th, 7th, etc.",
        "Amiodarone 5 mg/kg IV/IO — strictly after 3rd and 5th shocks only."
      ],
      "stgVariance": "Aligned with SA Paediatric STG Ch 1 & Bara PICU card (Shock 4 J/kg, Adrenaline 10 mcg/kg [0.1 mL/kg of 1:10 000], Amiodarone 5 mg/kg). Note: Bara PICU card also lists Lignocaine 1 mg/kg as an alternative antiarrhythmic if amiodarone is unavailable."
    },
    {
      "id": "apls-vt",
      "title": "Management of Ventricular Tachycardia (With Pulse)",
      "category": "Arrhythmias & Arrest",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "cardiology",
        "emergency",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/vt-management.webp",
          "label": "APLS 7e: Management of VT"
        }
      ],
      "summary": "Pulse check separates pulseless VT (VF/pVT algorithm) from VT with pulse; shock status determines immediate synchronised cardioversion vs IV amiodarone.",
      "steps": [
        "Ensure ABCs addressed, IV/IO access achieved, patient attached to monitor.",
        "Check pulse → NO pulse: go immediately to VF/pVT algorithm.",
        "YES pulse → Assess rhythm → VT identified → Assess for SHOCK (BP <5th centile, CRT >2s, weak pulses, altered consciousness, tachypnoea).",
        "SHOCK PRESENT (or no quick vascular access): Sedation/analgesia → Synchronised shock 1 J/kg → 2 J/kg → Seek expert advice, consider Amiodarone & synchronised shock 4 J/kg.",
        "NO SHOCK + adequate vascular access quicker than defibrillator: Amiodarone 5 mg/kg IV over 20 minutes → Seek expert advice & consider synchronised shock."
      ],
      "keyPoints": [
        "Always sedate/analgese conscious children before synchronised cardioversion.",
        "Synchronised shock escalation: 1 J/kg → 2 J/kg → 4 J/kg.",
        "Stable VT amiodarone is infused slowly over 20 minutes (unlike bolus in VF/pVT)."
      ],
      "stgVariance": "Consistent with SA Paediatric STG & Bara PICU cardioversion (0.5–1 J/kg → 2 J/kg; APLS 7e starts at 1 J/kg → 2 J/kg → 4 J/kg)."
    },
    {
      "id": "apls-svt",
      "title": "Management of Supraventricular Tachycardia (SVT)",
      "category": "Arrhythmias & Arrest",
      "edition": "7th Ed (July 2024)",
      "linkedSpecialties": [
        "cardiology",
        "emergency",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/svt-management.webp",
          "label": "APLS 7e (Jul 2024): Management of SVT"
        }
      ],
      "summary": "Updated July 2024 APLS 7e SVT algorithm: synchronised cardioversion is priority in shock; escalating Adenosine 100 → 200 → 300 mcg/kg in stable SVT.",
      "steps": [
        "Ensure ABCs addressed, IV/IO access achieved, monitor attached → SVT identified.",
        "Assess for SHOCK (brady/tachycardia, BP <5th centile, CRT >2s, weak/impalpable peripheral pulses, altered consciousness, tachypnoea).",
        "SHOCK PRESENT: Vagal manoeuvre ONLY if no delay → Priority is synchronised cardioversion (sedation/analgesia → 1 J/kg → 2 J/kg → expert advice + 4 J/kg). Give escalating Adenosine ONLY if defibrillator is not immediately available.",
        "NO SHOCK: Vagal manoeuvre → Adenosine 100 mcg/kg (max 6 mg) → wait 2 min → Adenosine 200 mcg/kg (max 12 mg) → wait 2 min → Adenosine 300 mcg/kg (max 12 mg).",
        "If still in SVT after 300 mcg/kg: seek expert advice and consider Amiodarone."
      ],
      "keyPoints": [
        "July 2024 update emphasises: in a shocked patient, cardioversion is priority; once defibrillator arrives, deliver synchronised shock without delay.",
        "Adenosine maximum adult caps: 1st dose max 6 mg; 2nd & 3rd doses max 12 mg.",
        "Give Adenosine rapidly into a large proximal vein followed immediately by a rapid 0.9% NaCl flush."
      ],
      "stgVariance": "SA Paediatric STG prioritises vagal manoeuvres & Adenosine 100 → 200 → 300 mcg/kg (Bara PICU card notes 50–100 mcg/kg initial, doubling up to 300 mcg/kg; max 12 mg). Prioritise STG/APLS 100 → 200 → 300 mcg/kg."
    },
    {
      "id": "apls-traumatic-arrest",
      "title": "Paediatric Traumatic Cardiac Arrest",
      "category": "Trauma & Spine",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "emergency",
        "surgery",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/traumatic-cardiac-arrest.webp",
          "label": "APLS 7e: Paediatric Traumatic Cardiac Arrest"
        }
      ],
      "summary": "In likely traumatic cardiac arrest, immediately prioritise reversible life-saving interventions OVER chest compressions and defibrillation.",
      "steps": [
        "Cardiac arrest confirmed (no signs of life, no palpable pulses, or absent cardiac activity on ultrasound).",
        "Traumatic cause UNLIKELY (e.g., drowning, asphyxiation, impact apnoea) → Standard paediatric life support algorithms.",
        "Traumatic cause LIKELY → Immediate life-saving interventions FIRST (prioritise over chest compressions & defibrillation):",
        "  • External haemorrhage control • Adequate oxygenation & ventilation • Bilateral thoracostomies • Activate massive haemorrhage protocol • Rapid warmed blood/blood products (balanced crystalloid only if blood unavailable) • Pelvic binder in blunt trauma • Call cardiothoracic/surgical consultant.",
        "Consider emergency clamshell thoracotomy if signs of life in preceding 10 minutes (especially penetrating trauma).",
        "ROSC achieved → Theatre for damage control surgery / IR, formal CT imaging, vasopressors if head injury, PCCU transfer. No ROSC → Stop decision guided by arrest duration, lack of response, persistently low ETCO2, cardiac standstill on US."
      ],
      "keyPoints": [
        "Unlike medical cardiac arrest, chest compressions & defibrillation are NOT the first priority when hypovolaemia/tension pneumothorax/tamponade is the cause.",
        "Clamshell thoracotomy window: signs of life within preceding 10 minutes (especially penetrating trauma)."
      ],
      "stgVariance": "Supplements SA Paediatric STG Ch 1 (Trauma) with dedicated APLS 7e traumatic arrest resuscitation sequence."
    },
    {
      "id": "apls-status-epilepticus",
      "title": "Status Epilepticus (Steps 1–4 + Drug Table)",
      "category": "Neurology",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "neurology",
        "emergency",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/status-epilepticus-p1.webp",
          "label": "Page 1: Steps 1–3 (0–15 min)"
        },
        {
          "src": "assets/img/apls/status-epilepticus-p2.webp",
          "label": "Page 2: Step 4, RSI & Drug Dosing Table"
        }
      ],
      "summary": "Timed 5-minute escalation: max 2 benzodiazepine doses (pre-hospital doses count!), Levetiracetam Step 3 (40 mg/kg over 5 min), Phenytoin/Phenobarbitone Step 4, then RSI (Ketamine / Thiopental / Propofol).",
      "steps": [
        "5 MINS from onset (STEP 1): Secure airway, high-flow O2, check reversible causes (DON’T EVER FORGET GLUCOSE!). Individual emergency plan takes precedence.",
        "  • Vascular access YES → Lorazepam 0.1 mg/kg IV/IO (max 4 mg) OR Midazolam 0.15 mg/kg IV/IO (max 10 mg).",
        "  • Vascular access NO → Buccal/IN Midazolam ~0.3 mg/kg (max 10 mg) OR Rectal Diazepam ~0.5 mg/kg (max 20 mg).",
        "5 MINS after 1st benzo (STEP 2): Repeat 2nd benzodiazepine dose (MAXIMUM 2 TOTAL DOSES including pre-hospital doses!). Anticipate Levetiracetam.",
        "5 MINS after 2nd benzo (STEP 3): Levetiracetam 40 mg/kg IV/IO (max 3 g) over 5 minutes. Anticipate Phenytoin/Phenobarbitone & prepare for RSI.",
        "10 MINS after Levetiracetam finished (STEP 4): Anaesthetic team MUST be present. If ready for immediate RSI → RSI (Ketamine 1–2 mg/kg OR Thiopental 3–5 mg/kg OR Propofol). Otherwise give Phenytoin 20 mg/kg IV/IO (max 2 g) over 20 min (or Phenobarbitone 20 mg/kg [max 1 g] over 20 min if already on phenytoin).",
        "Ongoing after Step 4 infusion → Rapid Sequence Induction (RSI) & inform PCCU / retrieval team."
      ],
      "keyPoints": [
        "Pre-hospital benzodiazepine doses COUNT toward the maximum of 2 doses.",
        "APLS 7e places Levetiracetam 40 mg/kg (over 5 min) ahead of Phenytoin/Phenobarbitone.",
        "Paraldehyde option in APLS table: 0.8 mL/kg (max 20 mL) PR of premixed 50:50 solution in olive oil.",
        "Buccal/IN Midazolam age bands: 3–11m: 2.5 mg | 1–4y: 5 mg | 5–9y: 7.5 mg | 10–17y: 10 mg."
      ],
      "stgVariance": "SA Paediatric STG (Ch 13) prioritises Benzodiazepine (Lorazepam/Midazolam/Diazepam) → Phenytoin 20 mg/kg or Phenobarbitone 20 mg/kg (depending on local SA hospital stock of IV Levetiracetam). Bara PICU card lists Phenobarbitone 20 mg/kg, Phenytoin 20 mg/kg, Valproate 30 mg/kg, or Levetiracetam 40–60 mg/kg. Prioritise SA STG locally while knowing APLS 7e places Levetiracetam 40 mg/kg as Step 3!"
    },
    {
      "id": "apls-spinal-clearance",
      "title": "Spinal Imaging, Referral & Clearance",
      "category": "Trauma & Spine",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "emergency",
        "surgery",
        "neurology"
      ],
      "images": [
        {
          "src": "assets/img/apls/spinal-clearance.webp",
          "label": "APLS 7e: Spinal Imaging & Clearance"
        }
      ],
      "summary": "Structured cervical & thoracolumbar spine clearance pathway based on alertness, high-risk features, dangerous mechanisms, and active 45° bilateral head rotation.",
      "steps": [
        "Maintain spinal movement restriction until clinically cleared by an experienced senior.",
        "Is patient alert & co-operative?",
        "  • NO → Any high-risk feature (GCS <13, intubated without prior clearance, focal peripheral neuro signs, limb paraesthesia)? YES → CT cervical spine. NO → Cervical spine imaging indicated.",
        "  • YES → Any dangerous mechanism (fall >1 m or >5 stairs, axial load, high-speed MVC, rollover, ejection, motorised recreational vehicle, bicycle/horse accident)? YES → Cervical spine imaging indicated.",
        "  • NO dangerous mechanism → Safe to test ROM? (Simple rear-end MVC, comfortable sitting in ED, walking anytime since injury, no midline C-spine tenderness, delayed onset neck pain). YES to any → Test active rotation 45° left AND right → Able = Clinically cleared!",
        "If imaging indicated: Focal peripheral signs/symptoms YES → MR/CT (discuss with radiologist). NO → 3-view C-spine X-rays.",
        "Always assess thoracolumbar spine (log roll, midline tenderness/deformity, neuro deficit). Any abnormality or ongoing concern despite normal imaging → maintain restriction & refer to spinal injury specialist."
      ],
      "keyPoints": [
        "Dangerous fall height in children: >1 metre or >5 stairs.",
        "Active rotation test requires 45° rotation to BOTH left and right without pain.",
        "Normal X-ray does NOT exclude SCIWORA — ongoing concern mandates continued restriction & specialist referral."
      ],
      "stgVariance": "Directly complements SA Paediatric STG Ch 1 Trauma & ATLS paediatric cervical spine clearance."
    },
    {
      "id": "apls-spinal-dermatomes",
      "title": "Spinal Dermatomes & ASIA Impairment Scale (ISNCSCI)",
      "category": "Trauma & Spine",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "neurology",
        "surgery",
        "emergency"
      ],
      "images": [
        {
          "src": "assets/img/apls/spinal-dermatomes-p1.webp",
          "label": "Page 1: ASIA Dermatome & Myotome Chart"
        },
        {
          "src": "assets/img/apls/spinal-dermatomes-p2.webp",
          "label": "Page 2: AIS A–E Grading & Classification Steps"
        }
      ],
      "summary": "ASIA International Standards for Neurological Classification of Spinal Cord Injury (ISNCSCI): key sensory points, 10 key myotomes, motor/sensory grading, and AIS A–E.",
      "steps": [
        "1. Determine sensory levels (R & L): most caudal intact dermatome for BOTH pinprick and light touch (0=Absent, 1=Altered, 2=Normal).",
        "2. Determine motor levels (R & L): lowest key muscle with grade ≥3/5 (provided all muscles above are 5/5).",
        "3. Determine Neurological Level of Injury (NLI): most cephalad of sensory and motor levels.",
        "4. Determine Complete vs Incomplete: Complete = NO voluntary anal contraction (VAC) AND all S4–5 sensory = 0 AND no deep anal pressure (DAP).",
        "5. Assign ASIA Impairment Scale (AIS): A = Complete | B = Sensory Incomplete (S4–5 preserved, no motor >3 levels below) | C = Motor Incomplete (<½ key muscles below NLI ≥3) | D = Motor Incomplete (≥½ key muscles below NLI ≥3) | E = Normal.",
        "6. Determine Zone of Partial Preservation (ZPP) if injury has absent motor or sensory function in S4–5."
      ],
      "keyPoints": [
        "Upper limb key myotomes: C5 Elbow flexors | C6 Wrist extensors | C7 Elbow extensors | C8 Finger flexors | T1 Finger abductors (little finger).",
        "Lower limb key myotomes: L2 Hip flexors | L3 Knee extensors | L4 Ankle dorsiflexors | L5 Long toe extensors | S1 Ankle plantar flexors.",
        "Key sensory landmarks: C4 supraclavicular | T4 nipples | T10 umbilicus | L1 inguinal | S4–5 perianal."
      ],
      "stgVariance": "Standard international ASIA ISNCSCI classification used identically in South African tertiary spinal & neurosurgery units."
    },
    {
      "id": "apls-sepsis-six",
      "title": "Paediatric Sepsis Six (Under 5, Age 5–11 & Age 12–15)",
      "category": "Sepsis",
      "edition": "7th Ed (May 2024)",
      "linkedSpecialties": [
        "infectious-diseases",
        "emergency",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/sepsis-six-p1.webp",
          "label": "Under 5: Red/Amber Screening"
        },
        {
          "src": "assets/img/apls/sepsis-six-p2.webp",
          "label": "Under 5: Sepsis Six 1-Hr Bundle"
        },
        {
          "src": "assets/img/apls/sepsis-six-p3.webp",
          "label": "Age 5–11: Red/Amber Screening"
        },
        {
          "src": "assets/img/apls/sepsis-six-p4.webp",
          "label": "Age 5–11: Sepsis Six 1-Hr Bundle"
        },
        {
          "src": "assets/img/apls/sepsis-six-p5.webp",
          "label": "Age 12–15: Red/Amber Screening"
        },
        {
          "src": "assets/img/apls/sepsis-six-p6.webp",
          "label": "Age 12–15: Sepsis Six 1-Hr Bundle"
        }
      ],
      "summary": "UK Sepsis Trust / APLS 7e age-stratified Paediatric Sepsis Screening Tool & 1-Hour Sepsis Six Bundle for Under 5, Age 5–11, and Age 12–15.",
      "steps": [
        "Step 1 (Complete within 1 hour): Ensure senior doctor (ST4+ / Registrar) attends & call Consultant.",
        "Step 2: Give Oxygen if required (start if SpO2 <92% or evidence of shock).",
        "Step 3: Obtain IV/IO access & take bloods — Blood cultures, VBG, glucose, lactate, FBC, U&Es, LFTs, CRP, clotting (+ LP if indicated).",
        "Step 4: Give IV/IO maximum-dose broad-spectrum antibiotics immediately (always within 1 hour for Red Flag; within 3 hours if needed for Amber Flag). Ensure source control/drainage within 12h.",
        "Step 5: Consider IV/IO Fluids — If lactate >2 mmol/L give 10 mL/kg fluid bolus without delay; if lactate >4 mmol/L give fluid bolus & call PICU. Repeat bolus if required.",
        "Step 6: Consider Inotropic Support if normal physiology is NOT restored after ≥20 mL/kg fluid (10 mL/kg in neonates) → call PICU urgently."
      ],
      "keyPoints": [
        "Red Flag Sepsis → Complete ALL 6 actions within 1 HOUR.",
        "Amber Flag → Full bloods incl. VBG + immediate review by ST3+/senior; if antimicrobials needed, give within 3 hours.",
        "Infants <3 months with Temp ≥38°C = automatic RED FLAG SEPSIS! (3–6 months with Temp ≥39°C = Amber Flag).",
        "Monitor at least every 30 minutes using PEWS; escalate to Consultant if Red Flags persist after 1 hour."
      ],
      "stgVariance": "SA Paediatric STG Ch 1/Ch 8 & Bara PICU: Use 10–20 mL/kg balanced crystalloid/0.9% NaCl boluses (STRICTLY 10 mL/kg over 30–60 min with careful monitoring in Severe Acute Malnutrition [SAM] or severe anaemia!). Empiric SA antibiotics follow local STG/CHBAH antibiogram (e.g., Ceftriaxone or Ampicillin + Gentamicin in neonates)."
    },
    {
      "id": "apls-newborn-resus",
      "title": "Newborn Life Support (Resuscitation Council UK 2021 / APLS 7e)",
      "category": "Neonatal & Airway",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "neonatology",
        "emergency"
      ],
      "images": [
        {
          "src": "assets/img/apls/newborn-resuscitation.webp",
          "label": "APLS 7e: Newborn Life Support (RCUK 2021)"
        }
      ],
      "summary": "Golden 60-second newborn resuscitation pathway: delayed cord clamping, thermal care (<32w undried in plastic wrap), 5 inflation breaths (30 cmH2O; 25 cmH2O <32w), pre-ductal SpO2 targets, and 3:1 compressions if HR <60.",
      "steps": [
        "Antenatal counselling, team briefing & equipment check → Birth: delay cord clamping if possible → Start clock, dry/wrap, stimulate, keep warm (Preterm <32w: place UNDRIED in plastic wrap + radiant heat).",
        "Assess colour, tone, breathing, heart rate (~60 seconds) → Ensure open airway (Preterm: consider CPAP).",
        "If gasping / not breathing: Give 5 inflation breaths (30 cmH2O in air; Preterm <32w start at 25 cmH2O with O2 21–30% [28–31w] or 30% [<28w]), apply PEEP 5–6 cmH2O if possible, apply SpO2 ± ECG.",
        "Reassess HR & chest movement: If chest NOT moving → check mask/head/jaw, 2-person support, consider suction / SGA / ETT, repeat inflation breaths, consider increasing inflation pressure.",
        "Once chest moving → continue ventilation breaths. Acceptable pre-ductal SpO2: 2 min 65% | 5 min 85% | 10 min 90%.",
        "If HR not detectable or <60/min AFTER 30 seconds of effective ventilation → Synchronise 3 chest compressions : 1 ventilation, increase O2 to 100%, consider intubation/LMA, reassess every 30 seconds.",
        "If HR remains <60/min → Vascular access (UVC/IO) & drugs; consider pneumothorax, hypovolaemia, congenital abnormality."
      ],
      "keyPoints": [
        "Preterm <32 weeks: place UNDRIED in plastic wrap under radiant heat; initial inflation pressure 25 cmH2O (vs 30 cmH2O term).",
        "Initial inspired O2: Term = Air (21%) | 28–31w = 21–30% | <28w = 30%.",
        "Acceptable pre-ductal SpO2 targets: 2 min 65%, 5 min 85%, 10 min 90%.",
        "Chest compressions (3:1) start ONLY after 30 seconds of effective ventilation with chest rise if HR remains <60/min."
      ],
      "stgVariance": "Aligned with SA Paediatric STG Ch 19 (Neonatal Resuscitation) & Helping Babies Breathe (HBB): start term infants in room air, prioritise effective ventilation before 3:1 compressions, and maintain normothermia (36.5–37.5°C)."
    },
    {
      "id": "apls-seizure-red-flags",
      "title": "Red Flags in the Child with Seizures (Urgent Actions & CT Criteria)",
      "category": "Neurology",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "neurology",
        "emergency",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/seizure-red-flags.webp",
          "label": "APLS 7e: Red Flags in the Child with Seizures"
        }
      ],
      "summary": "Immediate red-flag triage during seizures (airway/resp failure, fluid-refractory shock, raised ICP/trauma → anaesthetise/intubate/neuroprotect), urgent metabolic/infectious interventions, and CT scan indications.",
      "steps": [
        "Rapid ABCDE assessment & CHECK GLUCOSE.",
        "Screen for RED FLAGS: Airway compromise / respiratory failure not responding to basic manoeuvres? Shock unresponsive to fluid resuscitation? Raised ICP or trauma?",
        "  • YES → Anaesthetise to terminate seizure, Intubate to secure airway, Ventilate to restore gas exchange, Reverse shock, Neuroprotect.",
        "  • NO → Follow Status Epilepticus algorithm with continuous reassessment.",
        "URGENT INTERVENTIONS: Correct hypoglycaemia with 3 mL/kg 10% glucose; treat hyponatraemia <125 mmol/L with 3–5 mL/kg of 3% NaCl; aim for normothermia; treat meningoencephalitis with IV Ceftriaxone + Aciclovir; check ammonia; consider antidotes; DO NOT DO A LUMBAR PUNCTURE."
      ],
      "keyPoints": [
        "DO NOT DO A LUMBAR PUNCTURE during acute status epilepticus or with raised ICP / focal signs / shock.",
        "Indications for CT scan: New prolonged seizure, new focal seizure, refractory seizures, new neurological deficit, suspected raised ICP, suspected SOL, VP shunt in situ, trauma, possible NAI.",
        "Request a CONTRAST-ENHANCED CT if suspecting cerebral venous sinus thrombosis or brain abscess."
      ],
      "stgVariance": "SA Paediatric STG Ch 1 & Ch 13 Note: For hypoglycaemia, SA STG uses 2 mL/kg of 10% dextrose IV (vs APLS 7e 3 mL/kg 10% glucose) — prioritise SA STG 2 mL/kg locally and recheck glucose after 15 min! For hyponatraemic seizures (<125 mmol/L), both use 3% hypertonic saline 3–5 mL/kg."
    },
    {
      "id": "apls-tracheostomy-emergency",
      "title": "Paediatric Tracheostomy Emergency Management (NTSP / APLS 7e)",
      "category": "Neonatal & Airway",
      "edition": "7th Ed (2023 / Rev Jan 2024)",
      "linkedSpecialties": [
        "emergency",
        "picu",
        "pulmonology",
        "surgery"
      ],
      "images": [
        {
          "src": "assets/img/apls/tracheostomy-emergency.webp",
          "label": "APLS 7e: NTSP Paediatric Tracheostomy Emergency"
        }
      ],
      "summary": "NTSP Basic & Advanced Paediatric Tracheostomy Emergency algorithm: oxygen to BOTH face & stoma, suction patency test, 3-step tube change (same → half-size smaller → over suction catheter → remove), 5 rescue breaths, and oral/stoma oxygenation.",
      "steps": [
        "SAFE — Stimulate — Shout for help — Open airway (head tilt/chin lift; towel under shoulders) — High-flow O2 to BOTH the tracheostomy AND the face — Attach capnography.",
        "Remove attachments (HME, speaking valve) & change inner tube if present → Attempt to pass a SUCTION catheter.",
        "  • YES (passes easily) → Tube is patent → Perform tracheal suction, consider partial obstruction, continue ABCDE.",
        "  • NO (cannot pass) → EMERGENCY TRACHEOSTOMY TUBE CHANGE (deflate cuff if present): 1st = same size tube → 2nd = half-size smaller tube → 3rd = over suction catheter to guide → IF UNSUCCESSFUL, REMOVE THE TUBE.",
        "Check breathing (look, listen, feel at BOTH mouth and tracheostomy/stoma): If NOT breathing → Call help → Give 5 RESCUE BREATHS (patent upper airway: nose/mouth; obstructed upper airway: stoma) → No signs of life: CPR 15:2.",
        "Primary Emergency Oxygenation: Standard ORAL airway manoeuvres covering the stoma (BVM, OPA/NPA, SGA/LMA) OR paediatric face mask / SGA directly over the stoma.",
        "Secondary Emergency Oxygenation (Expert): ORAL intubation with uncut ETT advanced beyond stoma (half-size smaller than tracheostomy tube) OR stoma intubation (3.0 ID tracheostomy/ETT)."
      ],
      "keyPoints": [
        "ALWAYS apply high-flow oxygen to BOTH the tracheostomy AND the face.",
        "3-step tube change rule: Same size → Half-size smaller → Over suction catheter → If unsuccessful, REMOVE the blocked tube!",
        "During oral BVM/SGA ventilation, cover the stoma with swabs/hand so air does not escape."
      ],
      "stgVariance": "Directly complements SA Paediatric STG Ch 1 Airway Emergencies and tertiary ENT/PICU tracheostomy emergency protocols."
    },
    {
      "id": "apls-p-traumatic",
      "title": "P-TRAUMATIC Paediatric Major Trauma Checklist",
      "category": "Trauma & Spine",
      "edition": "7th Ed (Updated Feb 2024)",
      "linkedSpecialties": [
        "emergency",
        "surgery",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/p-traumatic.webp",
          "label": "APLS 7e (Feb 2024): P-TRAUMATIC"
        }
      ],
      "summary": "Nine-point major trauma damage-control resuscitation checklist: Tranexamic acid, Resuscitation (MHP), Avoid hypothermia, Unstable/DCS (<90m), Metabolic, Avoid vasoconstrictors, Test clotting, Imaging, Calcium gluconate.",
      "steps": [
        "T — Tranexamic acid: 15 mg/kg bolus (max 1 g) followed by 2 mg/kg/hr over 8 hours (max 125 mg/hr).",
        "R — Resuscitation: Activate MHP, rapid infuser, cell salvage, normotensive resuscitation (unless post-pubertal), pelvic binder/splint/tourniquet, limit crystalloid & colloid.",
        "A — Avoid hypothermia: Target >36°C, remove wet clothing, warm fluids, external warmer.",
        "U — Unstable? Damage control surgery: If unstable/coagulopathic/hypothermic/acidotic → aim surgery <90 minutes (haemorrhage control, decompression, decontamination, splintage).",
        "M — Metabolic: Avoid acidosis, base excess guides resuscitation; if lactate >5 mmol/L or rising → consider stopping surgery, splint & transfer to PCCU; monitor glucose.",
        "A — Avoid vasoconstrictors: Inappropriate vasoconstrictors DOUBLE mortality (may still be needed in SCI or TBI).",
        "T — Test clotting: TEG/ROTEM; check clotting every 15 mL PRBC/kg; Aim Plt >75×10⁹/L, INR & aPTTR ≤1.5, Fibrinogen >1.5 g/L.",
        "I — Imaging: Apply local trauma guidelines — does this child need imaging, and which anatomical areas?",
        "C — Calcium gluconate: Maintain ionised Ca >1.0 mmol/L; give 0.5 mL/kg 10% Calcium gluconate over 10 min as required & routinely after MHP pack 1."
      ],
      "keyPoints": [
        "Inappropriate vasoconstrictor use in paediatric trauma DOUBLES mortality (except TBI/SCI perfusion targets).",
        "Damage control surgery ceiling: <90 minutes; stop surgery & transfer to PCCU if lactate >5 mmol/L or rising.",
        "Give 0.5 mL/kg 10% Calcium gluconate routinely after MHP pack 1."
      ],
      "stgVariance": "Supplements SA Paediatric STG Ch 1 Trauma with structured PICU/theatre damage-control resuscitation targets."
    },
    {
      "id": "apls-massive-haemorrhage",
      "title": "Massive Haemorrhage in Paediatric Trauma (MHP)",
      "category": "Trauma & Spine",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "emergency",
        "surgery",
        "picu",
        "haematology-oncology"
      ],
      "images": [
        {
          "src": "assets/img/apls/massive-haemorrhage.webp",
          "label": "APLS 7e: Massive Haemorrhage in Trauma"
        }
      ],
      "summary": "Triggered once in haemorrhagic shock unresponsive to 20 mL/kg fluid: physical control, TXA (<3h), 1:1 warmed RBC & plasma (10 mL/kg), platelets & cryo (10 mL/kg), calcium, and 9 explicit therapeutic aims.",
      "steps": [
        "Trigger: Haemorrhagic shock with NO response to 20 mL/kg fluid → Declare Massive Haemorrhage Protocol (MHP).",
        "Reduce bleeding (direct pressure, tourniquet, stabilise fractures) + Give Tranexamic acid 15 mg/kg IV/IO bolus (<3 hours of injury), then 2 mg/kg/hr infusion.",
        "Send bloods (crossmatch, clotting, FBC, gas, lactate, Ca2+, U&E, ROTEM/TEG) — DO NOT WAIT for blood results before starting resuscitation!",
        "Give warmed RBC & plasma 10 mL/kg aiming for balanced 1:1 ratio; anticipate further blood products after 20 mL/kg RBC/plasma.",
        "Ongoing haemorrhage/shock: Continue RBC & plasma 10 mL/kg + Platelets 10 mL/kg + Cryoprecipitate 10 mL/kg + Correct calcium; repeat FBC/clotting/gas; consider damage control surgery / IR.",
        "Stand down MHP ONLY when bleeding controlled AND therapeutic aims achieved."
      ],
      "keyPoints": [
        "Therapeutic Aims: Hb >80 g/L | Platelets >75×10⁹/L | APTT & PT ratio <1.5 | Fibrinogen >1.5 g/L | Ionised Ca >1.0 mmol/L | Lactate <2.0 mmol/L | pH >7.35 | Temp >36°C | Avoid hyperkalaemia.",
        "Never wait for lab results before transfusing in declared massive haemorrhage."
      ],
      "stgVariance": "Aligned with SA Paediatric STG Ch 1 & Bara PICU MHP (packed cells 10 mL/kg + FFP 10 mL/kg 1:1 + TXA 15 mg/kg within 3 hours)."
    },
    {
      "id": "apls-major-trauma-calcs",
      "title": "Paediatric Major Trauma & Analgesia Calculations Chart",
      "category": "Trauma & Spine",
      "edition": "7th Ed (Oct 2024)",
      "linkedSpecialties": [
        "emergency",
        "surgery",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/major-trauma-calculations.webp",
          "label": "APLS 7e (Oct 2024): Major Trauma & Analgesia Chart"
        }
      ],
      "summary": "Pre-calculated Birth (3.5 kg) to 15 yr (55 kg) IV/IO dosing table for Blood products, TXA, Hypertonic Saline (2.7–3%), 10% Calcium Gluconate, Morphine, Fentanyl, and IV Paracetamol.",
      "steps": [
        "All doses can be given via INTRAVENOUS (IV) or INTRAOSSEOUS (IO) route (16 years and above use adult doses).",
        "Blood products: 10 mL/kg (max 500 mL).",
        "Tranexamic Acid (TXA): 15 mg/kg (max 1 g from 12 yr / 40 kg).",
        "Hypertonic Sodium Chloride (2.7–3%): 3 mL/kg over 10–20 minutes.",
        "Calcium Gluconate 10%: 0.5 mL/kg over 10–20 minutes (>20 kg: cap 10 mL).",
        "Morphine: 50–100 mcg/kg (>40 kg: 2–10 mg) | Fentanyl: 0.5–1 mcg/kg (>40 kg: 50–100 mcg).",
        "Paracetamol IV infusion: 15 mg/kg (<10 kg: 10 mg/kg; >50 kg: 1 g)."
      ],
      "keyPoints": [
        "IV Paracetamol weight threshold: <10 kg uses 10 mg/kg (NOT 15 mg/kg!); ≥10 kg uses 15 mg/kg (max 1 g).",
        "10% Calcium Gluconate caps at 10 mL for all children >20 kg."
      ],
      "stgVariance": "SA Paediatric STG Ch 20 agrees on IV Paracetamol 10 mg/kg in neonates/infants <3 months & 15 mg/kg in older children (max 1 g), and Morphine 50–100 mcg/kg IV (0.05–0.1 mg/kg)."
    },
    {
      "id": "apls-pocus",
      "title": "Point of Care Ultrasound (POCUS) Algorithm",
      "category": "Approach",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "picu",
        "emergency",
        "cardiology",
        "pulmonology"
      ],
      "images": [
        {
          "src": "assets/img/apls/pocus-algorithm.webp",
          "label": "APLS 7e: Paediatric POCUS Algorithm"
        }
      ],
      "summary": "Five-region bedside POCUS assessment in critically ill children: Heart (≥2 views), Lung, Fluid (IVC), Abdomen (FAST/bladder/kidneys), and Cranial (infant anterior fontanelle).",
      "steps": [
        "HEART (minimum 2 views: subcostal, apical, parasternal long & short): Assess ventricular filling, ventricular function, pulmonary pressures, effusion/tamponade.",
        "LUNG (upper & lower anterior and mid-axillary points): B-lines (pulmonary/interstitial oedema), absent pleural sliding + lung point (pneumothorax), pleural effusion, consolidation (septic shock source).",
        "FLUID (subcostal sagittal IVC–hepatic veins): Respiratory variation (normal/possible fluid responder), collapsed (↓preload — possible responder), fixed distension (↑preload — likely non-responder).",
        "ABDOMEN (hepatorenal/Morrison, splenorenal, Douglas pouch): Free fluid, urinary bladder full/empty, hydronephrosis.",
        "CRANIAL (infants via anterior fontanelle): Subdural bleed, sagittal sinus thrombosis (assess collapsibility with graded pressure), intraventricular bleed (IVH), Vein of Galen anomaly."
      ],
      "keyPoints": [
        "Absence of pleural sliding + lung point = pneumothorax.",
        "Always obtain a minimum of 2 cardiac views before making haemodynamic conclusions."
      ],
      "stgVariance": "Adjunctive bedside critical care diagnostic tool complementing SA STG & CHBAH PICU clinical assessment."
    },
    {
      "id": "apls-organophosphate",
      "title": "Organophosphate Poisoning",
      "category": "Toxicology & Metabolic",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "emergency",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/organophosphate-poisoning.webp",
          "label": "APLS 7e: Organophosphate Poisoning"
        }
      ],
      "summary": "Immediate decontamination & ABCDE, 4-hour observation if asymptomatic, or Atropine 20 mcg/kg + Pralidoxime 30 mg/kg IV (then 8 mg/kg/h) with repeat Atropine until cholinergic symptoms resolve.",
      "steps": [
        "Decontaminate: Inhalation/Ingestion → Remove & bag clothing, assess ABCDE; Dermal → Wash hands/skin with soap & water, irrigate eyes if exposed.",
        "Establish IV access → Check for cholinergic features (respiratory symptoms/bronchorrhoea, salivation, sweating, pinpoint pupils).",
        "  • NO symptoms → Observe for 4 hours → Discharge if remains asymptomatic.",
        "  • YES symptoms → Give Atropine 20 mcg/kg IV → Give Pralidoxime 30 mg/kg IV over 20 min, followed by 8 mg/kg/h (max 12 g in 24h).",
        "Reassess symptoms: If NOT resolved → Repeat Atropine 20 mcg/kg until dry chest/resolved → Admit to PCCU & consult National Poisons Centre."
      ],
      "keyPoints": [
        "Protect healthcare workers during decontamination (PPE, remove & bag contaminated clothing).",
        "Endpoint of Atropine titration is reversal of bronchorrhoea/respiratory secretions (not pupil dilation alone)."
      ],
      "stgVariance": "SA Paediatric STG Ch 19/Ch 1 & Bara PICU Note: South African hospitals routinely use Atropine 0.02–0.05 mg/kg IV (doubling every 5–10 min until atropinisation, then infusion) because Pralidoxime/Obidoxime is frequently unavailable in SA state hospitals — NEVER delay escalating Atropine waiting for Pralidoxime!"
    },
    {
      "id": "apls-hypothermic-arrest",
      "title": "The Hypothermic Child in Cardiac Arrest",
      "category": "Arrhythmias & Arrest",
      "edition": "7th Ed (v2 — Oct 2023)",
      "linkedSpecialties": [
        "emergency",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/hypothermic-cardiac-arrest.webp",
          "label": "APLS 7e (Oct 2023): Hypothermic Cardiac Arrest"
        }
      ],
      "summary": "Core-temperature stratified resuscitation: <30°C limit to 3 DC shocks & withhold Adrenaline/Amiodarone; 30–35°C double Adrenaline interval (q8min); active external + core rewarming at 0.25–0.5°C/h until ≥32°C.",
      "steps": [
        "Assess rhythm → If Shockable: deliver 1st DC shock, continue CPR & check core temperature (rectal or oesophageal). If Non-shockable: continuous CPR + rewarm.",
        "CORE TEMP <30°C: Deliver 3 DC shocks ONLY (2 min CPR between shocks) and WITHHOLD Adrenaline & Amiodarone until core temp >30°C. Restart DC shocks only once >30°C. Use BOTH external AND core rewarming.",
        "CORE TEMP 30–35°C: Deliver DC shock every 2 min (if shockable); DOUBLE the interval between Adrenaline doses (every 8 minutes) until temp reaches 35°C (both shockable & non-shockable). External rewarming if >30°C.",
        "Rewarming Methods: External (remove wet clothes, warm blankets, forced warm air, heating blanket, radiant lamp) | Core (IV fluids warmed to 39°C, ventilator gases 42°C, gastric/bladder lavage 42°C, peritoneal lavage K+-free dialysate 42°C 20 mL/kg q15m, pleural/pericardial lavage, endovascular, ECMO).",
        "Target rise: 0.25–0.5°C/hr (avoid haemodynamic instability) to normothermia 35–37°C. Resuscitate until core temp ≥32°C or cannot be raised despite active rewarming."
      ],
      "keyPoints": [
        "Below 30°C: Maximum 3 DC shocks total, ZERO Adrenaline, ZERO Amiodarone.",
        "Between 30°C and 35°C: Give Adrenaline every 8 minutes (double normal interval).",
        "Drowning note: Core temp <33°C and water temp <6°C increases chance of survival."
      ],
      "stgVariance": "Directly complements SA Paediatric STG Ch 1 Hypothermia & Submersion Injury."
    },
    {
      "id": "apls-hyperkalaemia",
      "title": "Hyperkalaemia Management",
      "category": "Toxicology & Metabolic",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "nephrology",
        "picu",
        "emergency"
      ],
      "images": [
        {
          "src": "assets/img/apls/hyperkalaemia.webp",
          "label": "APLS 7e: Hyperkalaemia"
        }
      ],
      "summary": "ECG-first hyperkalaemia pathway: Arrhythmia → IV Calcium 0.1 mmol/kg; Nebulised Salbutamol 2.5–10 mg; pH-guided Sodium Bicarbonate (<7.34) vs Glucose 10% + Insulin (>7.35); Calcium Resonium 1 g/kg; plan dialysis.",
      "steps": [
        "Arrhythmia present? YES → Give Calcium 0.1 mmol/kg IV immediately (+ specific arrhythmia protocol).",
        "NO arrhythmia (or after stabilising membrane) → Give Nebulised Salbutamol 2.5–10 mg → Repeat serum K+.",
        "If K+ falling → Give Calcium Resonium 1 g/kg PO or PR → Plan dialysis if necessary.",
        "If K+ remains high → Assess blood pH:",
        "  • pH <7.34 (acidotic) → Give Sodium Bicarbonate 1–2 mmol/kg IV → Repeat K+.",
        "  • pH >7.35 → Give Glucose 10% 5 mL/kg AND Insulin 0.05 units/kg/h IV → Calcium Resonium 1 g/kg PO/PR → Plan dialysis if necessary."
      ],
      "keyPoints": [
        "IV Calcium (0.1 mmol/kg = ~0.5 mL/kg of 10% Calcium Gluconate) stabilises the myocardium immediately without lowering serum K+.",
        "Check pH before choosing between Sodium Bicarbonate (pH <7.34) and Glucose + Insulin (pH >7.35).",
        "Calcium Resonium (1 g/kg PO/PR) and dialysis are the definitive K+-removing measures."
      ],
      "stgVariance": "SA Paediatric STG Ch 6 & Bara PICU Note: Bara PICU uses 10% Calcium Gluconate 0.5 mL/kg IV (~0.11 mmol/kg), Nebulised Salbutamol (2.5 mg <5y / 5 mg >5y), 10% Dextrose 5 mL/kg + Insulin 0.1 units/kg IV bolus/infusion (vs APLS 0.05 U/kg/h), and Sodium Polystyrene Sulphonate (Kayexalate / Calcium Resonium) 1 g/kg PO/PR. Prioritise SA STG/Bara local concentrations while monitoring glucose closely!"
    },
    {
      "id": "apls-fbao",
      "title": "Foreign Body Airway Obstruction (Choking)",
      "category": "Neonatal & Airway",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "emergency",
        "respiratory",
        "ent"
      ],
      "images": [
        {
          "src": "assets/img/apls/fbao.webp",
          "label": "APLS 7e: Foreign Body Airway Obstruction"
        }
      ],
      "summary": "Structured choking algorithm distinguishing effective vs ineffective cough, infant vs child thrusts, and unconscious BLS escalation.",
      "steps": [
        "Suspect FBAO → Shout for help immediately.",
        "Assess cough effectiveness: EFFECTIVE cough → encourage coughing, monitor continuously.",
        "INEFFECTIVE cough + CONSCIOUS: Infant (<1 yr) → alternate 5 back blows, then 5 chest thrusts.",
        "INEFFECTIVE cough + CONSCIOUS: Child (≥1 yr) → alternate 5 back blows, then 5 chest thrusts (consider abdominal thrusts in older children).",
        "Do NOT perform blind finger sweeps (risk of pushing object deeper or causing trauma).",
        "UNCONSCIOUS: Open airway → inspect mouth (remove object ONLY if clearly visible) → attempt 5 rescue breaths → Paediatric BLS (15:2).",
        "If relieved → admit for observation (assess for residual oedema/aspiration). If not relieved → urgent ENT & Anaesthetics."
      ],
      "keyPoints": [
        "Never perform abdominal thrusts in infants (<1 year) — high risk of intra-abdominal organ injury.",
        "Blind finger sweeps are strictly contraindicated in all ages.",
        "Even after successful expulsion, admit for observation and assess for retained fragments or secondary airway trauma."
      ],
      "stgVariance": "SA Paediatric STG Ch 1.1.4 & Ch 15 (Foreign Body Aspiration) aligns with APLS 7e choking manoeuvres (5 back blows + 5 chest/abdominal thrusts, no blind sweeps) and mandates urgent rigid bronchoscopy if partial obstruction or unilateral wheeze persists."
    },
    {
      "id": "apls-failed-intubation",
      "title": "Failed Intubation Algorithm (Plan A → Plan B → Surgical Airway)",
      "category": "Neonatal & Airway",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "emergency",
        "picu",
        "ent"
      ],
      "images": [
        {
          "src": "assets/img/apls/failed-intubation.webp",
          "label": "APLS 7e: Failed Intubation"
        }
      ],
      "summary": "Stepwise difficult paediatric airway rescue limiting direct laryngoscopy to ≤4 attempts, prioritising oxygenation via SGA, and escalating to ENT/surgical airway.",
      "steps": [
        "Optimise oxygenation continuously: facemask + Guedel airway, 2-person jaw thrust, optimal head/neck position, NGT/OGT gastric decompression.",
        "Verify every ETT placement with Capnography (ETCO2), chest inspection, and bilateral auscultation.",
        "PLAN A (Direct Laryngoscopy): Maximum 4 attempts total. Maintain oxygenation between attempts; optimise neck flexion/head extension, use bougie, change laryngoscope blade/intubator, apply external laryngeal manipulation.",
        "If Plan A unsuccessful → Insert Supraglottic Airway (Guedel or LMA/iGel), give 100% O2, pass NGT/OGT to decompress stomach.",
        "PLAN B (Secondary Intubation): Video laryngoscopy (Airtraq, McGrath/Glidescope) or fibreoptic intubation via LMA.",
        "If Plan B unsuccessful → Re-insert SGA + 100% O2 + gastric decompression.",
        "ENT expertise available? YES → Lindholm laryngoscope with Hopkins rod / Rigid bronchoscope. NO (or unsuccessful) → Open surgical airway: Tracheotomy (Cricothyroidotomy ONLY if anatomy is clearly palpable in older children)."
      ],
      "keyPoints": [
        "Cap direct laryngoscopy at NOT MORE THAN 4 attempts — repeated attempts cause fatal airway oedema and 'cannot intubate, cannot oxygenate' (CICO).",
        "Gastric decompression (OGT/NGT) is repeated at every stage because bag-mask ventilation rapidly splints the paediatric diaphragm.",
        "In young children, surgical cricothyroidotomy is avoided unless landmarks are clearly palpable; open tracheotomy is preferred."
      ],
      "stgVariance": "Aligned with SA Paediatric STG Ch 1 & Bara PICU airway rescue principles; capnography is the gold standard for confirming tracheal placement."
    },
    {
      "id": "apls-emergency-induction",
      "title": "Emergency Induction & Intubation Checklist (RSI)",
      "category": "Neonatal & Airway",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "emergency",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/emergency-induction.webp",
          "label": "APLS 7e: Emergency Induction Checklist"
        }
      ],
      "summary": "4-column pre-intubation safety checklist covering Difficulty, Equipment, Patient optimisation, and Team role allocation.",
      "steps": [
        "1. PREPARE FOR DIFFICULTY: Check prior difficult airway, rapid desaturation risk, circulatory collapse / ECMO need, 'could we wake up?', and explicit Plan B / front-of-neck rescue plan.",
        "2. PREPARE EQUIPMENT: ECG, cycling BP, SpO2, Capnography; self-inflating bag or T-piece, facemask/adjuncts, working suction, cuffed & uncuffed ETTs (selected size ±0.5), 2 laryngoscopes (± CMAC), stylet/bougie, and drawn-up drugs (including dilute adrenaline & fluid boluses).",
        "3. PREPARE PATIENT: Pre-oxygenation (100% O2), optimal positioning (neutral infant / sniffing child), NGT decompression, reliable IV/IO access, haemodynamic optimisation, and post-induction anaesthesia maintenance plan.",
        "4. PREPARE TEAM: Assign Team Leader, First Intubator, Second Intubator, Cricoid/External Laryngeal Manipulation, Intubator's Assistant, Drugs administrator, and MILS (Manual In-Line Stabilisation) if trauma."
      ],
      "keyPoints": [
        "Always have dilute adrenaline and a fluid bolus drawn up BEFORE induction in shock/sepsis to prevent post-induction cardiovascular collapse.",
        "Allocate every team role explicitly before giving induction drugs — including a named Second Intubator and MILS operator."
      ],
      "stgVariance": "Consistent with SA Paediatric STG Ch 22 (Induction of Anaesthesia) and Bara PICU intubation safety bundles."
    },
    {
      "id": "apls-dopes",
      "title": "DOPES — Acute Deterioration in the Intubated Child",
      "category": "Neonatal & Airway",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "picu",
        "emergency",
        "neonatology"
      ],
      "images": [
        {
          "src": "assets/img/apls/dopes.webp",
          "label": "APLS 7e: DOPES Troubleshooting Table"
        }
      ],
      "summary": "Rapid 5-point bedside troubleshooting checklist (Table 17.3) whenever a ventilated child suddenly desaturates, becomes bradycardic, or develops high airway pressures.",
      "steps": [
        "D — DISPLACED ETT: Endobronchial (asymmetrical chest rise, unilateral breath sounds, ↓SpO2 → withdraw ETT slightly & re-auscultate); Oesophageal (absent ETCO2 waveform → remove ETT immediately, mask ventilate, re-intubate).",
        "O — OBSTRUCTED ETT: Kinked tube (straighten & secure); Plugged with mucus/blood (pass suction catheter full length; if unable to clear, remove ETT, mask ventilate, re-intubate).",
        "P — TENSION PNEUMOTHORAX: High peak ventilator pressures, sudden ↓SpO2, hypotension/loss of cardiac output, asymmetrical chest → immediate needle decompression followed by intercostal drain.",
        "E — EQUIPMENT PROBLEMS: Disconnection, circuit leak, empty O2 supply, ventilator failure, or deflated ETT cuff → disconnect ventilator & hand-ventilate with 100% O2 while inspecting circuit.",
        "S — STOMACH / ABDOMINAL SPLINTING: Reduced tidal volumes, elevated airway pressures, visible abdominal distension → insert OGT/NGT or suction catheter to decompress stomach."
      ],
      "keyPoints": [
        "When in doubt about equipment, immediately disconnect the ventilator and hand-ventilate with 100% O2 using a self-inflating bag/T-piece.",
        "Loss of ETCO2 waveform = oesophageal displacement or cardiac arrest until proven otherwise — never leave an unconfirmed ETT in place."
      ],
      "stgVariance": "Universal PICU/NICU standard aligned with SA Paediatric STG Ch 23 (Paediatric Intensive Care) and Bara PICU ventilation protocols."
    },
    {
      "id": "apls-coma",
      "title": "Initial Management of Coma (Reduced Consciousness)",
      "category": "Neurology",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "neurology",
        "emergency",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/coma-management.webp",
          "label": "APLS 7e: Initial Management of Coma"
        }
      ],
      "summary": "Structured emergency approach to the child with depressed consciousness: ABC stabilisation, urgent blood glucose check, naloxone trial, raised ICP screen, and treatable causes.",
      "steps": [
        "Stabilise ABC + high-flow O2. If airway is insecure or breathing inadequate → URGENT intubation and controlled ventilation.",
        "Establish IV/IO access and take baseline bloods (glucose, VBG, U&E, LFT, ammonia, toxicology, blood culture).",
        "CHECK BLOOD GLUCOSE IMMEDIATELY: If <2.8 mmol/L (<50 mg/dL) → APLS gives 10% glucose 3 mL/kg IV/IO (SA STG prioritises 2 mL/kg of 10% dextrose IV).",
        "Assess rapid conscious level (AVPU / Paediatric GCS): If Unresponsive (U / GCS ≤8) → consider intubation/ventilation AND a diagnostic/therapeutic Naloxone trial.",
        "Identify and treat immediately reversible causes (meningitis/encephalitis → empiric IV Ceftriaxone + Aciclovir; poisoning; metabolic/DKA; non-convulsive status).",
        "Reassess for signs of RAISED ICP (hypertension, bradycardia, abnormal posturing, pupillary asymmetry, papilloedema) → initiate neuroprotection & raised ICP management (30° head-up, normocapnia, 3% NaCl 3 mL/kg).",
        "Arrange urgent neuroimaging (CT brain once stable), diagnostic workup, and specialist PICU/neurology/neurosurgery teams."
      ],
      "keyPoints": [
        "Never delay blood glucose measurement — hypoglycaemia is the fastest reversible cause of paediatric coma.",
        "Do NOT perform a lumbar puncture in a comatose child or when raised ICP is suspected — treat empirically with IV antibiotics/antivirals and image first."
      ],
      "stgVariance": "SA Paediatric STG Ch 1 & Ch 7.6 (Hypoglycaemia) uses 2 mL/kg of 10% dextrose IV bolus (followed by dextrose infusion & HGT recheck) and Naloxone 0.1 mg/kg IV (STG 18.1.10), whereas APLS 7e Coma uses 3 mL/kg of 10% glucose (<2.8 mmol/L) and Bara PICU lists 0.01 mg/kg Naloxone. Prioritise SA STG locally."
    },
    {
      "id": "apls-cardiac-arrest",
      "title": "Management of Cardiac Arrest (Basic & Expanded)",
      "category": "Arrhythmias & Arrest",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "emergency",
        "cardiology",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/cardiac-arrest-basic.webp",
          "label": "APLS 7e: Cardiac Arrest (Core)"
        },
        {
          "src": "assets/img/apls/cardiac-arrest-expanded.webp",
          "label": "APLS 7e: Cardiac Arrest (Expanded)"
        }
      ],
      "summary": "Unified paediatric cardiac arrest algorithm (Basic & Expanded views) covering 5 rescue breaths, 15:2 CPR, Shockable (4 J/kg) vs Non-Shockable pathways, 4Hs/4Ts, and Post-ROSC care.",
      "steps": [
        "Check safety → Stimulate child → Unresponsive → Shout for help → Open airway.",
        "Not breathing normally / no signs of life → Give 5 RESCUE BREATHS → Still no signs of life → Start high-quality CPR (15:2; 100–120/min; depth 1/3 AP chest diameter) and attach ECG monitor/defibrillator.",
        "NON-SHOCKABLE (Asystole / PEA): 2 min CPR → Adrenaline 10 mcg/kg (0.1 mL/kg of 1:10 000) IV/IO IMMEDIATELY, then every 4 minutes (every alternate 2-min cycle).",
        "SHOCKABLE (VF / Pulseless VT): Deliver 1st shock at 4 J/kg → immediate 2 min CPR → Adrenaline 10 mcg/kg IV/IO after 3rd shock then every alternate shock; Amiodarone 5 mg/kg IV/IO after 3rd and 5th shocks ONLY.",
        "Treat reversible causes (4Hs & 4Ts): Hypoxia, Hypovolaemia, Hyperkalaemia/metabolic, Hypothermia | Tension pneumothorax, Tamponade (cardiac), Toxic ingestion, Thromboembolic.",
        "POST-ROSC CARE: Target SpO2 94–98% (avoid hyperoxia), normal PaCO2, avoid hypotension, targeted temperature management (prevent fever), and strict blood glucose control."
      ],
      "keyPoints": [
        "Paediatric cardiac arrest is predominantly hypoxic — ALWAYS start with 5 rescue breaths before 15:2 chest compressions.",
        "Non-shockable rhythm gets Adrenaline IMMEDIATELY (then q4min); Shockable rhythm gets Adrenaline AFTER the 3rd shock (then every alternate shock) plus Amiodarone 5 mg/kg after 3rd & 5th shocks only."
      ],
      "stgVariance": "Fully aligned with SA Paediatric STG Sec 1.1.4 (Cardiorespiratory Arrest: 5 rescue breaths, 15:2 CPR, Adrenaline 10 mcg/kg = 0.1 mL/kg of 1:10 000 IV/IO every 4 min, 4 J/kg defibrillation, Amiodarone 5 mg/kg)."
    },
    {
      "id": "apls-burns",
      "title": "Paediatric Burns — Lund & Browder BSA & Resuscitation Fluids",
      "category": "Trauma & Spine",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "surgery",
        "emergency",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/burns-bsa.webp",
          "label": "Lund & Browder BSA Chart"
        },
        {
          "src": "assets/img/apls/burns-mersey-fluids.webp",
          "label": "Mersey Burns Fluid Example"
        }
      ],
      "summary": "Age-adjusted Lund & Browder paediatric %TBSA chart and Parkland fluid resuscitation guide with built-in interactive SA STG (4 mL/kg/%) vs APLS/Mersey (3 mL/kg/%) fluid calculator below.",
      "steps": [
        "Stop the burning process, cool burn with tepid running water (20 min) while preventing hypothermia; assess for inhalational airway injury (hoarseness, stridor, singed nasal hair, soot in sputum → early intubation).",
        "Estimate %TBSA (exclude simple erythema) using the age-adjusted Lund & Browder chart: Half Head (A) = Birth 9.5% | 1y 8.5% | 5y 6.5% | 10y 5.5% | 15y 4.5%; Each Thigh (B) = 2.75% → 3.25% → 4.0% → 4.5%; Each Lower Leg (C) = 2.5% → 2.5% → 2.75% → 3.0% → 3.25%.",
        "Fixed body segments: Anterior trunk 13%, Posterior trunk 13%, Neck 1% front + 1% back, Each buttock 2.5%, Genitalia 1%, Each upper arm 2%, Forearm 1.5%, Hand 1.5%, Foot 1.75%.",
        "SA Paediatric STG Fluid Resuscitation (>10% TBSA): Parkland 4 mL × weight (kg) × %TBSA of Ringer's Lactate (Modified Ringer's) — give HALF in first 8 hours from TIME OF BURN, and HALF over next 16 hours, PLUS normal daily maintenance fluids.",
        "APLS 7e / Mersey Burns Example uses 3 mL × kg × %TBSA Hartmann's (e.g., 15 kg, 13% TBSA = 585 mL total: 292 mL over remaining first 8h + 292 mL over next 16h) + background maintenance (50 mL/hr).",
        "Titrate fluids to urine output (target 1–2 mL/kg/hr in children <30 kg), provide adequate IV opioid analgesia (Morphine), tetanus prophylaxis, and refer major/special-area burns to a paediatric burns unit."
      ],
      "keyPoints": [
        "ALWAYS calculate the first 8-hour half from the TIME OF THE BURN (not time of hospital arrival) — subtract hours already elapsed.",
        "Infants have proportionally much larger heads (19% total head at birth vs 9% at 15 yrs) and smaller legs — NEVER use the adult Rule of Nines in children.",
        "Children also require maintenance dextrose-containing fluids alongside Parkland resuscitation to prevent hypoglycaemia."
      ],
      "stgVariance": "PRIORITY SA PAEDIATRIC STG (Ch 1 Burns): Use Parkland 4 mL × kg × %TBSA (Ringer's Lactate) for burns >10% TBSA + maintenance fluids. Note: APLS 7e / Mersey Burns chart uses 3 mL × kg × %TBSA (Hartmann's) — both modes are available in the interactive calculator below."
    },
    {
      "id": "apls-bradycardia",
      "title": "Management of Paediatric Bradycardia",
      "category": "Arrhythmias & Arrest",
      "edition": "7th Ed (2023)",
      "linkedSpecialties": [
        "cardiology",
        "emergency",
        "picu"
      ],
      "images": [
        {
          "src": "assets/img/apls/bradycardia.webp",
          "label": "APLS 7e: Management of Bradycardia"
        }
      ],
      "summary": "Emergency management of paediatric bradycardia emphasising hypoxia reversal, immediate chest compressions if HR <60 bpm with unresponsiveness, Atropine 20 mcg/kg, and titrated Adrenaline 0.5 mcg/kg.",
      "steps": [
        "CRITICAL RULE: If the child is UNRESPONSIVE AND HR <60 bpm despite oxygenation/ventilation → START CHEST COMPRESSIONS IMMEDIATELY!",
        "Assess for SHOCK / DECOMPENSATION: If NO shock → monitor closely and seek expert paediatric cardiology advice.",
        "If SHOCK PRESENT: Immediately treat HYPOXIA (100% O2, open airway, bag-mask / positive-pressure ventilation) and treat shock/decompensation.",
        "Give ATROPINE 20 mcg/kg IV/IO (APLS max single dose 1.2 mg) — especially for vagal tone, airway suctioning, or AV block.",
        "If bradycardia/shock persists → Give ADRENALINE 0.5 mcg/kg per dose IV/IO and titrate to effect.",
        "Seek urgent specialist advice and consider continuous adrenaline infusion (0.05–1.0 mcg/kg/min) or transcutaneous/transvenous pacing."
      ],
      "keyPoints": [
        "Hypoxia is the #1 cause of paediatric bradycardia — ALWAYS oxygenate and ventilate before reaching for drugs.",
        "Unresponsive child with HR <60 bpm despite oxygen = start CPR immediately (do not wait for asystole).",
        "APLS 7e uses low-dose titrated Adrenaline (0.5 mcg/kg) for shocked bradycardia with a pulse, vs 10 mcg/kg in cardiac arrest."
      ],
      "stgVariance": "SA Paediatric STG / Bara PICU lists Atropine 0.02 mg/kg (20 mcg/kg; min 100 mcg to avoid paradoxical bradycardia, max 0.5 mg in Bara card vs max 1.2 mg in APLS 7e) and uses Adrenaline 10 mcg/kg (0.1 mL/kg of 1:10 000) in arrest or refractory severe bradycardia requiring CPR."
    },
    {
      "id": "apls-basic-life-support",
      "title": "Basic Life Support (Paediatric BLS)",
      "category": "Core Resuscitation",
      "edition": "APLS 7e (2023)",
      "summary": "Structured paediatric BLS sequence: safety, stimulation, airway opening, 5 initial rescue breaths, and 15:2 CPR with early ECG/defibrillator attachment.",
      "stgVariance": "Aligned with SA Paediatric STG Ch 1 (Cardiorespiratory Arrest): paediatric arrest is predominantly hypoxic/asphyxial, so give 5 initial rescue breaths before starting 15:2 compressions.",
      "steps": [
        "Ensure scene safety, then stimulate the child ('Are you alright?').",
        "If unresponsive: shout for help and open the airway (head tilt–chin lift, or jaw thrust if trauma suspected; neutral position in infants).",
        "Check for normal breathing and signs of life (max 10 seconds).",
        "If not breathing normally / no signs of life: deliver 5 rescue breaths (ensure visible chest rise).",
        "Reassess signs of life: if still absent, commence CPR at 15 chest compressions : 2 rescue breaths (push ≥1/3 AP chest depth at 100–120/min).",
        "Attach ECG monitor / defibrillator as soon as available and follow the Cardiac Arrest algorithm.",
        "Continue CPR uninterrupted until responsiveness or normal breathing returns."
      ],
      "keyPoints": [
        "Paediatric BLS starts with 5 rescue breaths (unlike adult BLS) because respiratory failure is the leading cause of arrest.",
        "Single-rescuer paediatric healthcare provider ratio is 15:2 (lay rescuers may use 30:2).",
        "Minimise interruptions to chest compressions and switch compressors every 2 minutes."
      ],
      "images": [
        {
          "src": "assets/img/apls/basic-life-support.webp",
          "label": "Paediatric Basic Life Support"
        }
      ]
    },
    {
      "id": "apls-asystole-pea",
      "title": "Asystole and PEA (Non-Shockable Arrest)",
      "category": "Core Resuscitation",
      "edition": "APLS 7e (2023)",
      "summary": "Dedicated non-shockable cardiac arrest pathway: immediate high-quality CPR, early IV/IO adrenaline every 4 minutes, and aggressive treatment of 4Hs & 4Ts.",
      "stgVariance": "Aligned with SA Paediatric STG 1.1.2 & Bara PICU: Adrenaline 10 mcg/kg (0.1 mL/kg of 1:10 000) IV/IO immediately once access is obtained, then every 4 minutes (every alternate 2-min cycle).",
      "steps": [
        "Attach ECG monitor / defibrillator → confirm non-shockable rhythm (Asystole or PEA).",
        "Immediately recommence high-quality CPR (15:2; or continuous compressions at 100–120/min with 10–12 breaths/min once intubated).",
        "Give high-flow 100% O2, secure IV/IO access, and consider definitive airway (intubation with waveform capnography).",
        "Administer Adrenaline 10 mcg/kg (0.1 mL/kg of 1:10 000) IV/IO immediately, then repeat every 4 minutes.",
        "Actively identify and reverse 4Hs (Hypoxia, Hypovolaemia, Hyperkalaemia/metabolic, Hypothermia) and 4Ts (Tension pneumothorax, Tamponade, Toxins, Thromboembolism).",
        "Perform rhythm check every 2 minutes of CPR; if shockable rhythm appears, switch immediately to VF/pVT pathway.",
        "On ROSC: target SpO2 94–98%, normal PaCO2, avoid hypotension, maintain normothermia/TTM, and control blood glucose."
      ],
      "keyPoints": [
        "Asystole and PEA are the most common cardiac arrest rhythms in children.",
        "Unlike VF/pVT (adrenaline after 3rd shock), in Asystole/PEA give Adrenaline IMMEDIATELY once IV/IO access is established.",
        "Always verify leads/gain before declaring asystole to avoid missing fine VF."
      ],
      "images": [
        {
          "src": "assets/img/apls/asystole-pea.webp",
          "label": "Asystole & PEA Algorithm"
        }
      ]
    },
    {
      "id": "apls-arrhythmia-recognition",
      "title": "Basic Recognition of Arrhythmia",
      "category": "Cardiac & Arrhythmias",
      "edition": "APLS 7e (2023)",
      "summary": "Rapid bedside ECG classification by heart rate (fast vs slow), rhythm regularity, and QRS width to route straight into SVT, VT, or Bradycardia protocols.",
      "stgVariance": "Aligned with SA Paediatric STG Ch 4 & APLS 7e: Always treat the child, not just the monitor — any shock/decompensation with tachycardia needs immediate synchronised DC cardioversion (1 → 2 → 4 J/kg).",
      "steps": [
        "Assess clinical status (ABCDE, pulse, perfusion) while attaching 3-lead ECG and obtaining a 12-lead ECG if stable.",
        "Classify heart rate: FAST (>200 bpm in infants; >150 bpm in children) vs SLOW (<60 bpm).",
        "If FAST + REGULAR + BROAD QRS: treat as Ventricular Tachycardia (VT) until proven otherwise.",
        "If FAST + REGULAR + NARROW QRS: differentiate SVT (fixed rate >220 infant / >180 child, absent/abnormal P waves, abrupt onset) vs Sinus Tachycardia (variable rate, normal P waves, clinical cause like fever/shock).",
        "If FAST + IRREGULAR: commonly Atrial Fibrillation (rare in children — seek senior/cardiology input).",
        "If SLOW + REGULAR: consider conduction abnormalities (AV block), athletic fitness, or preterminal hypoxia.",
        "If SLOW + IRREGULAR: vagally induced (e.g. suctioning/raised ICP) or preterminal hypoxia — treat hypoxia first and start CPR if unresponsive with HR <60 bpm."
      ],
      "keyPoints": [
        "Age thresholds for fast rhythm: >200 bpm (infant) and >150 bpm (child).",
        "Broad-complex regular tachycardia in a child must be treated as VT until proved otherwise.",
        "Sinus tachycardia is a symptom (shock, fever, pain, hypoxia) — treat the underlying cause, never cardiovert."
      ],
      "images": [
        {
          "src": "assets/img/apls/arrhythmia-recognition.webp",
          "label": "Basic Recognition of Arrhythmia"
        }
      ]
    },
    {
      "id": "apls-anaphylaxis",
      "title": "Emergency Treatment of Anaphylaxis",
      "category": "Medical Emergencies",
      "edition": "APLS 7e (Oct 2024)",
      "summary": "First-line IM adrenaline 10 mcg/kg, targeted airway/wheeze/shock rescue, 5–10 min reassessment, and refractory anaphylaxis escalation.",
      "stgVariance": "SA Paediatric STG 1.1.3 Priority & Aligned: IM Adrenaline 0.01 mL/kg of 1:1000 (10 mcg/kg; max 0.5 mL) repeated every 5 min as needed; Hydrocortisone 5 mg/kg IV q4–6h; Chlorphenamine 0.1 mg/kg PO q6h (or Promethazine 0.25–0.5 mg/kg IV/IM ONLY if ≥2 years).",
      "steps": [
        "Remove suspected allergen immediately (stop IV infusion/drug) and call for senior help.",
        "Deliver high-flow O2 and assess ABCDE (position flat/legs elevated if shocked; sitting up if respiratory distress).",
        "Administer IM Adrenaline 10 mcg/kg (0.01 mL/kg of 1:1000) into anterolateral thigh immediately (Auto-injector: <6 yrs 150 mcg | 6–12 yrs 300 mcg | ≥12 yrs–adult 500 mcg).",
        "Target specific features: Stridor → Nebulised adrenaline; Wheeze → Nebulised salbutamol; Shock → IV/IO access + 10 mL/kg crystalloid bolus.",
        "Re-evaluate ABCDE after 5–10 minutes: if no/poor effect, REPEAT IM Adrenaline.",
        "If improving: continue monitoring (biphasic reaction risk) and provide definitive care (consider steroids & antihistamines per SA STG 1.1.3).",
        "If no improvement after 2 IM doses: escalate to Refractory Anaphylaxis management (senior/PICU + IV adrenaline infusion)."
      ],
      "keyPoints": [
        "NEVER delay IM adrenaline to give antihistamines or steroids — IM adrenaline is the ONLY life-saving first-line drug.",
        "Auto-injector bands: <6 yrs = 150 mcg; 6–12 yrs = 300 mcg; ≥12 yrs/adult = 500 mcg.",
        "SA STG caution: Avoid promethazine in children <2 years due to respiratory depression risk."
      ],
      "images": [
        {
          "src": "assets/img/apls/anaphylaxis.webp",
          "label": "Anaphylaxis Management (Oct 2024)"
        }
      ]
    },
    {
      "id": "apls-asthma",
      "title": "Treatment of Acute Asthma",
      "category": "Medical Emergencies",
      "edition": "APLS 7e (2023)",
      "summary": "Severity-stratified acute asthma escalation from MDI+spacer salbutamol to back-to-back nebulised bronchodilators, MgSO4, steroids, and IV rescue therapy.",
      "stgVariance": "SA Paediatric STG 15.4.1 Priority: Nebulised salbutamol 0.15–0.3 mg/kg (max 5 mg) q20min ×3 + Ipratropium 0.25 mg (250 mcg); Prednisone 1–2 mg/kg PO (max 20 mg <2y, 30 mg 2–5y, 40 mg >5y) or IV Hydrocortisone 2 mg/kg q6h; IV MgSO4 25–75 mg/kg (max 2 g) over 20 min; IV Salbutamol 15 mcg/kg over 10 min (note APLS also includes nebulised MgSO4 150 mg).",
      "steps": [
        "Assess severity (work of breathing, speech, silent chest, exhaustion, SpO2): SpO2 90% acceptable if improving, but <92% if deteriorating triggers severe pathway.",
        "Mild/Moderate: Give Salbutamol via MDI + spacer (6 puffs if <6 yrs; 10 puffs if ≥6 yrs — consider up to 3× in 1 hour), reassess at 10 min, and give oral corticosteroid.",
        "Severe / Life-Threatening: High-flow O2 + Nebulised Salbutamol (2.5 mg <5 yrs; 5 mg ≥5 yrs) + Ipratropium bromide 250 mcg (up to 3× in 1 hour).",
        "Add oral corticosteroid early (IV hydrocortisone if vomiting/unable to take orally) and consider nebulised MgSO4 150 mg (APLS option).",
        "Not improving: Start continuous nebulised salbutamol, obtain blood gas & IV access, and summon senior/PICU review.",
        "IV Rescue Therapy (with continuous ECG/K+ monitoring): IV MgSO4 (SA STG 25–75 mg/kg over 20 min), IV steroids, CXR (exclude pneumothorax), and IV aminophylline or IV salbutamol (consider ondansetron for nausea)."
      ],
      "keyPoints": [
        "APLS SpO2 nuance: 90–92% is acceptable if clinically improving, but ≤92% in a deteriorating child mandates Severe Asthma management.",
        "Normal or rising PaCO2 in a tiring asthmatic child is an ominous sign of impending respiratory arrest.",
        "Watch for hypokalaemia and lactic acidosis during high-dose/IV beta-2 agonist therapy."
      ],
      "images": [
        {
          "src": "assets/img/apls/asthma.webp",
          "label": "Acute Paediatric Asthma Algorithm"
        }
      ]
    },
    {
      "id": "apls-dka",
      "title": "Diabetic Ketoacidosis (DKA — BSPED/APLS)",
      "category": "Medical Emergencies",
      "edition": "APLS 7e (Oct 2024)",
      "summary": "Safe DKA fluid resuscitation, delayed fixed-rate IV insulin (1–2h after fluids), potassium replacement, dextrose titration, and cerebral oedema emergency rescue.",
      "stgVariance": "SA Paediatric STG 7.5.2.2 Priority: If not shocked, give 10 mL/kg 0.9% NaCl over 1 hour (vs APLS/BSPED 10 mL/kg over 30 min); start IV regular insulin 0.05–0.1 U/kg/hr 1 hour after fluids (no IV insulin bolus!); use the two-bag dextrose system when glucose <14–15 mmol/L. For cerebral oedema, both SA STG & APLS use 3%/2.7% hypertonic saline or 20% mannitol + 50% fluid restriction.",
      "steps": [
        "Confirm DKA: Blood glucose >11 mmol/L, venous pH <7.3 (or HCO3 <15), and blood ketones >3 mmol/L (or urine ketones ++).",
        "Grade severity: Severe (pH <7.1 → 10% dehydration), Moderate (pH <7.2 → 5%), Mild (pH <7.3 → 5%).",
        "Shocked: Give 10 mL/kg 0.9% NaCl or Plasma-Lyte 148 bolus (repeat until circulation restored; escalate to senior/inotropes by 40 mL/kg).",
        "Not shocked: Give 10 mL/kg 0.9% NaCl slow bolus (SA STG: over 1 hour; APLS/BSPED: over 30 min).",
        "Start maintenance + 48h deficit replacement using 0.9% NaCl / Plasma-Lyte 148 + 40 mmol/L KCl (confirm normal K+ & urine output first).",
        "Start IV Insulin infusion at 0.05 or 0.1 U/kg/hr ONLY 1–2 hours AFTER starting IV fluids (never give an IV insulin bolus).",
        "Dextrose titration: Add 5% glucose when blood glucose <14 mmol/L; increase to 10% glucose if <6 mmol/L (do NOT reduce insulin <0.05 U/kg/hr while ketones >1 mmol/L).",
        "Cerebral Oedema (headache, irritability, slowing HR, ↓GCS, raised ICP): Give 2.7%/3% NaCl 5 mL/kg OR 20% Mannitol 2.5–5 mL/kg IV immediately, call senior, and restrict IV fluids by 50%.",
        "Resolution (well, tolerating oral fluids, ketones <1 mmol/L or normal pH): Give S/C insulin FIRST, then stop IV insulin 1 hour later."
      ],
      "keyPoints": [
        "NEVER give an IV insulin bolus in paediatric DKA — it precipitates rapid osmolar shifts and cerebral oedema.",
        "Always overlap subcutaneous insulin by 1 hour BEFORE stopping the IV insulin infusion.",
        "Cerebral oedema warning triad: headache, falling heart rate (Cushing reflex), and deteriorating consciousness/irritability."
      ],
      "images": [
        {
          "src": "assets/img/apls/dka.webp",
          "label": "DKA Management (BSPED/APLS Oct 2024)"
        }
      ]
    },
    {
      "id": "apls-trauma-fluid-resuscitation",
      "title": "Blood & Fluid Therapy in Severe Trauma Haemorrhage",
      "category": "Trauma & Burns",
      "edition": "APLS 7e (2023)",
      "summary": "Damage-control haemostatic resuscitation: early warmed blood products, TXA within 3 hours, simultaneous bleeding control ('Blood on the floor and FIVE more'), and MHP activation.",
      "stgVariance": "Aligned with SA Paediatric STG Ch 1 & Bara Trauma: Avoid excessive cold crystalloid (causes lethal triad: hypothermia, acidosis, coagulopathy). Give 10 mL/kg warmed blood/crystalloid + TXA 15 mg/kg IV/IO (<3h) and activate MHP early.",
      "steps": [
        "Assess for signs of shock (tachycardia, poor perfusion, altered mental state, hypotension = late sign).",
        "Simultaneously identify & control haemorrhage: 'Blood on the floor and FIVE more' (chest, abdomen, pelvis, long bones, retroperitoneum/scalp in infants).",
        "Administer 10 mL/kg WARMED blood product (or balanced crystalloid if blood not immediately available) + Tranexamic acid (TXA) 15 mg/kg IV/IO bolus (within 3 hours of injury; then 2 mg/kg/hr infusion).",
        "Reassess haemodynamic response immediately.",
        "If persistent shock: give a further 10 mL/kg WARMED blood product (or balanced crystalloid) and reassess.",
        "If ongoing instability or severe uncontrolled bleeding: activate the Massive Haemorrhage Protocol (MHP — balanced 1:1:1 RBC:FFP:platelets) and expedite definitive surgical/interventional haemorrhage control."
      ],
      "keyPoints": [
        "Remember the 5 hidden bleeding cavities: Chest, Abdomen, Pelvis, Long bones, and Retroperitoneum (+ scalp/intracranial in infants).",
        "TXA must be given within 3 hours of injury (15 mg/kg IV/IO loading bolus, max 1 g, followed by 2 mg/kg/hr).",
        "Always warm blood and fluids to prevent trauma-induced hypothermia and coagulopathy."
      ],
      "images": [
        {
          "src": "assets/img/apls/trauma-fluid-resuscitation.webp",
          "label": "Trauma Fluid & Blood Resuscitation"
        }
      ]
    }
  ],
  "sepsisAgeBands": {
    "under5": {
      "label": "Under 5 Years",
      "redFlags": [
        "Doesn’t wake when roused / won’t stay awake",
        "Looks very unwell to healthcare professional",
        "Weak, high-pitched or continuous cry",
        "SpO2 <90% on air or increased O2 requirement",
        "Severe tachypnoea (<1y: ≥60 | 1–2y: ≥50 | 3–4y: ≥40)",
        "Severe tachycardia (<1y: ≥160 | 1–2y: ≥150 | 3–4y: ≥140)",
        "Bradycardia (<60 bpm)",
        "Non-blanching rash / mottled / ashen / cyanotic",
        "Temperature <36°C",
        "Age <3 months with Temperature ≥38°C"
      ],
      "amberFlags": [
        "Not responding normally / no smile",
        "Reduced activity / very sleepy",
        "Parental or carer concern",
        "Moderate tachypnoea (<1y: 50–59 | 1–2y: 40–49 | 3–4y: 35–39)",
        "Moderate tachycardia (<1y: 150–159 | 1–2y: 140–149 | 3–4y: 130–139)",
        "SpO2 <92% or increased O2 requirement",
        "Nasal flaring • CRT ≥3 seconds • Urine output <1 mL/kg/h",
        "Leg pain / cold extremities / very pale • Immunocompromised",
        "Age 3–6 months with Temperature ≥39°C"
      ]
    },
    "age5to11": {
      "label": "Age 5 to 11 Years",
      "redFlags": [
        "Mental state or behaviour is acutely altered",
        "Doesn’t wake when roused / won’t stay awake",
        "Looks very unwell to healthcare professional",
        "SpO2 <90% on air or increased O2 requirement",
        "Severe tachypnoea (5y: ≥29 | 6–7y: ≥27 | 8–11y: ≥25)",
        "Severe tachycardia (5y: ≥130 | 6–7y: ≥120 | 8–11y: ≥115)",
        "Bradycardia (<60 bpm)",
        "Non-blanching rash / mottled / ashen / cyanotic"
      ],
      "amberFlags": [
        "Not behaving normally • Reduced activity / very sleepy • Parental concern",
        "Moderate tachypnoea (5y: 24–28 | 6–7y: 24–26 | 8–11y: 22–24)",
        "Moderate tachycardia (5y: 120–129 | 6–7y: 110–119 | 8–11y: 105–114)",
        "SpO2 <92% or increased O2 requirement • Nasal flaring",
        "CRT ≥3 seconds • Urine output <1 mL/kg/h",
        "Leg pain / cold extremities / Immunocompromised • Temperature <36°C"
      ]
    },
    "age12to15": {
      "label": "Age 12 to 15 Years",
      "redFlags": [
        "Objective evidence of new or altered mental state",
        "Respiratory rate ≥25 /min",
        "Needs O2 (≥40%) to keep SpO2 ≥92%",
        "Systolic BP ≤90 mmHg (or drop >40 mmHg from normal)",
        "Heart rate ≥130 /min",
        "Not passed urine in 18 hours (<0.5 mL/kg/h if catheterised)",
        "Non-blanching rash / mottled / ashen / cyanotic"
      ],
      "amberFlags": [
        "Family report abnormal behaviour or mental state • Reduced functional ability",
        "Respiratory rate 21–24 /min • Systolic BP 91–100 mmHg",
        "Heart rate 91–129 /min or new dysrhythmia",
        "SpO2 ≤92% or increased O2 requirement",
        "Not passed urine in 12–18 hours (<0.5 mL/kg/h if catheterised)",
        "Immunocompromised • Signs of infection incl. wound infection • Temp <36°C"
      ]
    }
  },
  "aideMemoireRows": [
    {
      "age": "Birth",
      "wt": 3.5,
      "ett": "3.0 (uncuffed 2.5–3.0) / 9 cm",
      "defib": "20 J",
      "fluid": "35 mL",
      "adren": "0.4 mL",
      "loraz": "0.4 mg",
      "glucApls": "10.5 mL",
      "glucStg": "7 mL",
      "rr": "25–50",
      "hr": "120–170",
      "sbp": "65–75 / 80–90 / 105"
    },
    {
      "age": "1 mo",
      "wt": 4,
      "ett": "3.0 / 9 cm",
      "defib": "20 J",
      "fluid": "40 mL",
      "adren": "0.4 mL",
      "loraz": "0.4 mg",
      "glucApls": "12 mL",
      "glucStg": "8 mL",
      "rr": "25–50",
      "hr": "120–170",
      "sbp": "65–75 / 80–90 / 105"
    },
    {
      "age": "3 mo",
      "wt": 5,
      "ett": "3.0 / 10 cm",
      "defib": "20 J",
      "fluid": "50 mL",
      "adren": "0.5 mL",
      "loraz": "0.5 mg",
      "glucApls": "15 mL",
      "glucStg": "10 mL",
      "rr": "25–45",
      "hr": "115–160",
      "sbp": "65–75 / 80–90 / 105"
    },
    {
      "age": "6 mo",
      "wt": 8,
      "ett": "3.5 / 12 cm",
      "defib": "30 J",
      "fluid": "80 mL",
      "adren": "0.8 mL",
      "loraz": "0.8 mg",
      "glucApls": "24 mL",
      "glucStg": "16 mL",
      "rr": "20–40",
      "hr": "110–160",
      "sbp": "65–75 / 80–90 / 105"
    },
    {
      "age": "12 mo",
      "wt": 10,
      "ett": "3.5 / 13 cm",
      "defib": "40 J",
      "fluid": "100 mL",
      "adren": "1.0 mL",
      "loraz": "1.0 mg",
      "glucApls": "30 mL",
      "glucStg": "20 mL",
      "rr": "20–40",
      "hr": "110–160",
      "sbp": "70–75 / 85–95 / 105"
    },
    {
      "age": "2 yrs",
      "wt": 12,
      "ett": "4.0 / 13 cm",
      "defib": "50 J",
      "fluid": "120 mL",
      "adren": "1.2 mL",
      "loraz": "1.2 mg",
      "glucApls": "36 mL",
      "glucStg": "24 mL",
      "rr": "20–30",
      "hr": "100–150",
      "sbp": "70–80 / 85–100 / 110"
    },
    {
      "age": "3 yrs",
      "wt": 14,
      "ett": "4.0 / 14 cm",
      "defib": "60 J",
      "fluid": "140 mL",
      "adren": "1.4 mL",
      "loraz": "1.4 mg",
      "glucApls": "42 mL",
      "glucStg": "28 mL",
      "rr": "20–30",
      "hr": "90–140",
      "sbp": "70–80 / 85–100 / 110"
    },
    {
      "age": "4 yrs",
      "wt": 16,
      "ett": "4.5 / 14 cm",
      "defib": "60 J",
      "fluid": "160 mL",
      "adren": "1.6 mL",
      "loraz": "1.6 mg",
      "glucApls": "48 mL",
      "glucStg": "32 mL",
      "rr": "20–30",
      "hr": "80–135",
      "sbp": "80–90 / 85–100 / 110"
    },
    {
      "age": "5 yrs",
      "wt": 18,
      "ett": "4.5 / 14 cm",
      "defib": "80 J",
      "fluid": "180 mL",
      "adren": "1.8 mL",
      "loraz": "1.8 mg",
      "glucApls": "54 mL",
      "glucStg": "36 mL",
      "rr": "20–30",
      "hr": "80–135",
      "sbp": "80–90 / 90–110 / 110–120"
    },
    {
      "age": "6 yrs",
      "wt": 20,
      "ett": "5.0 / 15 cm",
      "defib": "80 J",
      "fluid": "200 mL",
      "adren": "2.0 mL",
      "loraz": "2.0 mg",
      "glucApls": "60 mL",
      "glucStg": "40 mL",
      "rr": "20–30",
      "hr": "80–130",
      "sbp": "80–90 / 90–110 / 110–120"
    },
    {
      "age": "7 yrs",
      "wt": 23,
      "ett": "5.0 / 15 cm",
      "defib": "100 J",
      "fluid": "230 mL",
      "adren": "2.3 mL",
      "loraz": "2.3 mg",
      "glucApls": "69 mL",
      "glucStg": "46 mL",
      "rr": "20–30",
      "hr": "80–130",
      "sbp": "80–90 / 90–110 / 110–120"
    },
    {
      "age": "8 yrs",
      "wt": 24,
      "ett": "5.5 / 16 cm",
      "defib": "100 J",
      "fluid": "240 mL",
      "adren": "2.4 mL",
      "loraz": "2.4 mg",
      "glucApls": "72 mL",
      "glucStg": "48 mL",
      "rr": "15–25",
      "hr": "70–120",
      "sbp": "80–90 / 90–110 / 110–120"
    },
    {
      "age": "9 yrs",
      "wt": 28,
      "ett": "5.5 / 16 cm",
      "defib": "120 J",
      "fluid": "280 mL",
      "adren": "2.8 mL",
      "loraz": "2.8 mg",
      "glucApls": "84 mL",
      "glucStg": "56 mL",
      "rr": "15–25",
      "hr": "70–120",
      "sbp": "80–90 / 90–110 / 110–120"
    },
    {
      "age": "10 yrs",
      "wt": 30,
      "ett": "6.0 / 17 cm",
      "defib": "120 J",
      "fluid": "300 mL",
      "adren": "3.0 mL",
      "loraz": "3.0 mg",
      "glucApls": "90 mL",
      "glucStg": "60 mL",
      "rr": "15–25",
      "hr": "70–120",
      "sbp": "80–90 / 90–110 / 110–120"
    },
    {
      "age": "11 yrs",
      "wt": 35,
      "ett": "6.0 / 17 cm",
      "defib": "140 J",
      "fluid": "350 mL",
      "adren": "3.5 mL",
      "loraz": "3.5 mg",
      "glucApls": "100 mL",
      "glucStg": "70 mL",
      "rr": "15–25",
      "hr": "70–120",
      "sbp": "80–90 / 90–110 / 110–120"
    },
    {
      "age": "12 yrs",
      "wt": 40,
      "ett": "6.5 / 18 cm",
      "defib": "150 J",
      "fluid": "400 mL",
      "adren": "4.0 mL",
      "loraz": "4.0 mg",
      "glucApls": "100 mL",
      "glucStg": "80 mL",
      "rr": "12–24",
      "hr": "65–115",
      "sbp": "90–105 / 100–120 / 125–140"
    },
    {
      "age": "14 yrs",
      "wt": 50,
      "ett": "7.0 / 21 cm",
      "defib": "150 J",
      "fluid": "500 mL",
      "adren": "5.0 mL",
      "loraz": "4.0 mg",
      "glucApls": "100 mL",
      "glucStg": "100 mL",
      "rr": "12–24",
      "hr": "60–110",
      "sbp": "90–105 / 100–120 / 125–140"
    },
    {
      "age": "Adult",
      "wt": 70,
      "ett": "8.0 / 24 cm",
      "defib": "120–150 J",
      "fluid": "500 mL",
      "adren": "10 mL (1 mg)",
      "loraz": "4.0 mg",
      "glucApls": "100 mL",
      "glucStg": "100 mL",
      "rr": "12–20",
      "hr": "60–100",
      "sbp": "90–105 / 110–120 / 125–140"
    }
  ]
};
