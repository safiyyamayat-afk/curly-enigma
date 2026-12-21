/* Mayat Study Hub — Start Ward Rounds: SA Paediatric Condition Profiles & Guideline Provenance */
(function () {
  'use strict';

  const STG_URL = 'https://knowledgehub.health.gov.za/content/standard-treatment-guidelines-and-essential-medicines-list';
  const STG_META = {
    sourceTitle: 'Standard Treatment Guidelines and Essential Medicines List for South Africa — Paediatric Hospital Level',
    issuingBody: 'South African National Department of Health (NDoH / NEMLC)',
    edition: '5th Edition (2023) — NEMLC 2025–2029 Review Cycle (Updated March 2026)',
    url: STG_URL
  };

  function stgRef(section, statementType, conflictNote) {
    return {
      sourceTitle: STG_META.sourceTitle,
      issuingBody: STG_META.issuingBody,
      edition: STG_META.edition,
      section,
      url: STG_META.url,
      statementType: statementType || 'Directly stated in SA STG',
      conflictNote: conflictNote || ''
    };
  }

  function protoRef(sourceTitle, issuingBody, edition, section, statementType) {
    return {
      sourceTitle,
      issuingBody,
      edition,
      section,
      url: STG_URL,
      statementType: statementType || 'SA national protocol / WHO guidance',
      conflictNote: ''
    };
  }

  const RED_FLAG_CHIPS = [
    { id: 'airway_apnoea',   label: 'Airway / Apnoea',                     severity: 'RED' },
    { id: 'severe_resp',     label: 'Severe Resp Distress / SpO₂ <92%',    severity: 'RED', helper: 'Preterm neonate target 90–95%; cyanotic CHD per baseline' },
    { id: 'shock_perfusion', label: 'Shock / Poor Perfusion',              severity: 'RED' },
    { id: 'convulsing_gcs',  label: 'Convulsing / Reduced GCS',            severity: 'RED' },
    { id: 'hypoglycaemia',   label: 'Hypoglycaemia (<2.6 / <3.0 mmol/L)',  severity: 'RED' },
    { id: 'severe_dehyd',    label: 'Severe Dehydration',                  severity: 'RED' },
    { id: 'neo_temp',        label: 'Hypothermia / Fever in Neonate',      severity: 'RED' },
    { id: 'worsening_trend', label: 'Worsening Trend',                     severity: 'RED' }
  ];

  const CONDITIONS = [
    // ==================== TIER 1: RED (SEE FIRST) ====================
    {
      id: 'psbi-neonatal-sepsis',
      name: 'PSBI / Neonatal Sepsis',
      aliases: ['neonatal sepsis', 'psbi', 'eons', 'lons', 'sepsis neonate', 'possible serious bacterial infection'],
      baselineTier: 'RED',
      baselineRank: 10,
      baselineReason: 'High risk of rapid septic shock, apnoea, hypoglycaemia, and hypothermia in neonates.',
      whatMattersToday: {
        mainProblem: 'Possible Serious Bacterial Infection (PSBI) / early- or late-onset neonatal sepsis.',
        severityIndicators: 'Temperature instability (<36.5°C or ≥38.0°C), apnoea/bradycardia, poor perfusion (CRT >3 s), mottling, lethargy, poor feeding, hypoglycaemia (<2.6 mmol/L).',
        activeRisks: 'Septic shock, meningitis, DIC, necrotising enterocolitis (NEC), and acute kidney injury.',
        improvementVsDeterioration: 'Improving: normothermic, stable SpO₂/HR, tolerating feeds, falling CRP/negative 48h blood culture. Deteriorating: rising FiO₂/apnoeas, feed intolerance/abdominal distension, shock.'
      },
      checklist: [
        { id: 'temp_env', domain: 'Vitals & Thermoregulation', label: 'Temp 36.5–37.5°C in neutral thermal environment / KMC', why: 'Hypothermia increases oxygen consumption and neonatal mortality.' },
        { id: 'apnoea_resp', domain: 'Respiratory', label: 'Apnoea/desaturation log, RR, grunting/recessions, SpO₂ target (90–95% preterm)', why: 'Recurrent apnoea is an early sign of sepsis, meningitis, or exhaustion.' },
        { id: 'perf_gluc', domain: 'Perfusion & Glucose', label: 'CRT, peripheral pulses, BP/mean arterial pressure, blood glucose (mmol/L)', why: 'Hypoglycaemia (<2.6 mmol/L) and compensated shock require immediate correction.' },
        { id: 'neuro_font', domain: 'Neurology', label: 'Tone, activity/cry, anterior fontanel tension, seizures', why: 'Irritability, hypotonia, or bulging fontanel signals concurrent neonatal meningitis.' },
        { id: 'abdo_feeds', domain: 'Feeds & GI', label: 'Feed tolerance, abdominal softness/girth, bilious aspirates, UOP (≥1 mL/kg/h)', why: 'Abdominal distension or bilious aspirates herald NEC or ileus.' },
        { id: 'abx_lines', domain: 'Infection & Lines', label: 'Verify empiric IV antibiotic dosing by GA/PNA, 48h culture review, IV/UVC site check', why: 'De-escalate or stop at 48h if cultures negative and clinically well; catch extravasation early.' }
      ],
      investigations: {
        indicated: [
          { test: 'Blood culture (pre-antibiotics) + FBC/diff + CRP (12–24h)', question: 'Confirm bacteraemia, guide targeted therapy, and support 48h stewardship review.', indication: 'SA STG Ch 19 Sec 19.5 / CHBAH Neonatal Protocol' },
          { test: 'Lumbar puncture (CSF MCS, glucose, protein) once stable', question: 'Exclude neonatal bacterial meningitis (alters antibiotic dose and duration to 14–21d).', indication: 'SA STG Ch 19 Sec 19.5.1' },
          { test: 'Blood glucose (mmol/L), U&E/lactate/blood gas if unwell', question: 'Detect hypoglycaemia, metabolic acidosis, and renal dysfunction.', indication: 'SA STG Ch 19 Sec 19.5' }
        ],
        avoidRoutine: [
          'Avoid routine repeat daily FBC/CRP in a clinically improving neonate with negative cultures.',
          'Do not delay first-dose empiric IV antibiotics while awaiting LP or imaging.'
        ]
      },
      escalationTriggers: [
        'Recurrent apnoea requiring bag-mask ventilation or CPAP/intubation.',
        'Fluid-refractory shock (CRT >3 s, hypotension, lactate rising) requiring inotropes/NICU.',
        'Seizures, coma, or suspected NEC / intestinal perforation.'
      ],
      dischargeCriteria: [
        'Afebrile and normothermic in open cot/KMC for ≥24–48h.',
        'Completed targeted IV antibiotic course (or negative 48h cultures + well baby per protocol).',
        'Feeding well with steady weight gain, caregiver counselled on danger signs, and SA RtHB/EPI-SA birth doses verified.'
      ],
      managementConsiderations: [
        'First-line empiric EONS: IV Ampicillin + Gentamicin (verify GA/PNA interval in Neonatal Formulary); escalate for LONS per local SA NICU antibiogram (e.g., Piperacillin-Tazobactam + Amikacin or Meropenem if ESBL suspected).',
        'Maintain euglycaemia (2.6–6.8 mmol/L), normothermia, and careful fluid balance.'
      ],
      references: [
        stgRef('Ch 19, Sec 19.5 (Infections) & Sec 19.5.1 (Meningitis bacterial, neonatal)', 'Directly stated in SA STG', 'SA STG lists national empiric regimens (Ampicillin + Gentamicin for EONS; Cefotaxime/Pip-Tazo + Amikacin for LONS), whereas tertiary NICUs (e.g. CHBAH/CMJAH) often escalate LONS earlier to Meropenem ± Vancomycin for local ESBL Klebsiella/Acinetobacter — check unit antibiogram.'),
        protoRef('SA NDoH Integrated Management of Childhood Illness (IMCI) & CHBAH Neonatal Protocols', 'SA NDoH / Wits CHBAH', 'Current SA Edition', 'PSBI / Neonatal Sepsis', 'SA national protocol / WHO guidance')
      ],
      linkedTools: [
        { view: 'neonatal-workbench', tab: 'formulary', label: 'Neonatal Formulary & GIR', requiredInputs: 'Weight (kg), GA, PNA', units: 'kg, weeks, days' },
        { view: 'dosing-calculator', tab: '', label: 'Dosing Calculator', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'crash-card', tab: '', label: 'Crash Card', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'blood-gas', tab: '', label: 'Blood Gas / Lactate', requiredInputs: 'pH, pCO₂, HCO₃, lactate', units: 'mmol/L, kPa' }
      ]
    },
    {
      id: 'seizures-status-epilepticus',
      name: 'Seizures / Status Epilepticus',
      aliases: ['seizures', 'status epilepticus', 'convulsions', 'epilepsy', 'febrile seizure'],
      baselineTier: 'RED',
      baselineRank: 15,
      baselineReason: 'Immediate risk of airway compromise, hypoxia, hypoglycaemia, and secondary neurological injury.',
      whatMattersToday: {
        mainProblem: 'Active seizures, post-ictal encephalopathy, or recent status epilepticus.',
        severityIndicators: 'Ongoing motor or subtle seizures, GCS <12 or falling, respiratory depression post-benzodiazepines, focal deficits, signs of raised ICP or meningitis.',
        activeRisks: 'Airway obstruction/hypoxia, hypoglycaemia, hyponatraemia, recurrence of status, aspiration.',
        improvementVsDeterioration: 'Improving: seizure-free >12–24h, returning to baseline GCS, tolerating oral AEDs. Deteriorating: breakthrough clusters, worsening GCS, new focal signs or fever.'
      },
      checklist: [
        { id: 'airway_spo2', domain: 'Airway & Breathing', label: 'Airway patency, SpO₂ ≥92%, respiratory effort (watch benzodiazepine depression)', why: 'Hypoxia and hypoventilation worsen neuronal injury and prolong seizures.' },
        { id: 'gcs_neuro', domain: 'Neurology', label: 'Paediatric GCS, pupils, focal signs, meningism, seizure chart (type/duration)', why: 'Focal deficits or meningism point to structural lesion, stroke, or CNS infection (e.g., TBM/bacterial meningitis).' },
        { id: 'gluc_elec', domain: 'Metabolic', label: 'Bedside glucose (mmol/L) & Na⁺/Ca²⁺/Mg²⁺ checked', why: 'Hypoglycaemia (<3.0 mmol/L) and dysnatraemia are immediately reversible causes of refractory seizures.' },
        { id: 'aed_review', domain: 'Medications', label: 'Review rescue & maintenance AED doses (mg/kg), adherence, and drug interactions (e.g., ART/TB meds)', why: 'Subtherapeutic dosing or rifampicin/ART interactions are common SA triggers for breakthrough seizures.' },
        { id: 'caregiver_plan', domain: 'Discharge & Safety', label: 'Caregiver seizure first-aid & rescue plan reviewed', why: 'Prevents unsafe home interventions and delays in presenting for status.' }
      ],
      investigations: {
        indicated: [
          { test: 'Immediate bedside capillary glucose (mmol/L)', question: 'Exclude hypoglycaemia immediately in every convulsing child.', indication: 'SA STG Ch 13 Sec 13.2.1' },
          { test: 'Serum Na⁺, K⁺, Ca²⁺, Mg²⁺, blood gas (if prolonged/febrile/infants)', question: 'Identify metabolic triggers and post-ictal acidosis.', indication: 'SA STG Ch 13 Sec 13.2.1' },
          { test: 'LP (once stable & no raised ICP/focal signs) if fever/meningism or <12m unimmunised', question: 'Exclude bacterial meningitis or TBM.', indication: 'SA STG Ch 8 Sec 8.11 / Ch 13 Sec 13.3' },
          { test: 'Urgent CT/MRI brain if focal seizures, persistent coma, trauma, or raised ICP', question: 'Rule out haemorrhage, space-occupying lesion, neurocysticercosis (common in SA), or TBM hydrocephalus.', indication: 'SA STG Ch 13 Sec 13.2.1' }
        ],
        avoidRoutine: [
          'Avoid routine CT head, EEG, or blood panels in a simple, brief, generalised febrile seizure with full return to baseline.'
        ]
      },
      escalationTriggers: [
        'Seizures continuing >5 min despite 2 doses of benzodiazepine (escalate to 2nd-line IV phenobarbitone/phenytoin/levetiracetam per SA STG).',
        'Refractory status epilepticus (>30–40 min) or GCS ≤8 requiring PICU intubation and infusion.',
        'Signs of raised ICP (Cushing triad, unequal pupils, decerebrate posturing).'
      ],
      dischargeCriteria: [
        'Seizure-free for ≥24h (or back to baseline neurological status after simple febrile seizure).',
        'Underlying cause treated, oral maintenance AEDs established, and caregiver trained in seizure safety.',
        'Follow-up booked at neurology/paediatric clinic.'
      ],
      managementConsiderations: [
        'Follow SA STG Ch 13 Sec 13.2.1 step-wise timeline: Airway/O₂ + glucose → Benzodiazepine (IV lorazepam or buccal/IM midazolam) → repeat once at 5 min → 2nd-line IV loading (phenobarbitone / phenytoin / sodium valproate per age & SA STG).',
        'Always verify weight-based mg/kg doses in Dosing Calculator — never guess AED loading doses.'
      ],
      references: [
        stgRef('Ch 13, Sec 13.2 / 13.2.1 (Status epilepticus in children <13) & Sec 13.3 (Febrile seizures)', 'Directly stated in SA STG', 'SA STG lists Phenobarbitone / Phenytoin as 2nd-line IV AEDs, whereas tertiary SA centres increasingly use IV Levetiracetam (40–60 mg/kg) or Sodium Valproate depending on ward stock and age (<2 yrs avoid valproate if metabolic disorder suspected).')
      ],
      linkedTools: [
        { view: 'crash-card', tab: '', label: 'Crash Card & Status Doses', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'dosing-calculator', tab: '', label: 'AED Dosing Calculator', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'bedside-scores', tab: 'gcs', label: 'Paediatric GCS', requiredInputs: 'Eye, Verbal, Motor', units: 'score 3–15' }
      ]
    },
    {
      id: 'dka',
      name: 'DKA',
      aliases: ['diabetic ketoacidosis', 'dka', 't1dm', 'diabetes ketoacidosis'],
      baselineTier: 'RED',
      baselineRank: 20,
      baselineReason: 'High risk of cerebral oedema, hypokalaemia, hypoglycaemia, and shock during fluid/insulin shifts.',
      whatMattersToday: {
        mainProblem: 'Diabetic Ketoacidosis (hyperglycaemia >11 mmol/L, pH <7.3 or HCO₃ <15 mmol/L, ketonaemia/ketonuria).',
        severityIndicators: 'pH <7.1 (severe), Kussmaul respiration, shock, GCS <15, headache/vomiting/bradycardia (cerebral oedema!), K⁺ <3.5 or >5.5 mmol/L.',
        activeRisks: 'Cerebral oedema (especially first 12–24h), severe hypokalaemia once insulin starts, rapid glucose drop >5 mmol/L/h, hyperchloraemic acidosis.',
        improvementVsDeterioration: 'Improving: closing anion gap, pH >7.3 / HCO₃ >15 mmol/L, ketones <1.0 mmol/L, alert & eating. Deteriorating: headache, irritability, falling GCS, bradycardia, rising BP.'
      },
      checklist: [
        { id: 'neuro_co', domain: 'Neurology (Cerebral Oedema)', label: 'Hourly neuro obs (GCS, headache, HR/BP trend, pupils)', why: 'Cerebral oedema is the #1 cause of DKA mortality — treat immediately with hypertonic saline/mannitol if suspected.' },
        { id: 'bg_ket', domain: 'Metabolic Trends', label: 'Hourly capillary glucose (mmol/L) & 2–4h ketones / VBG (pH, HCO₃, anion gap)', why: 'Safe glucose fall is 2–5 mmol/L/h; add dextrose when BG <14–15 mmol/L rather than stopping insulin.' },
        { id: 'k_na', domain: 'Electrolytes', label: '2–4h K⁺ and corrected Na⁺ (mmol/L) — verify KCl rider in maintenance fluids', why: 'Insulin shifts K⁺ intracellularly causing fatal arrhythmias; falling corrected Na⁺ warns of cerebral oedema.' },
        { id: 'fluids_ins', domain: 'Fluids & Insulin', label: 'Verify SA STG/ISPAD fluid rate (no excess boluses!) & insulin 0.05–0.1 U/kg/h (started 1h after fluids)', why: 'Excessive hypotonic fluids or premature IV insulin bolus increase cerebral oedema risk.' },
        { id: 'uop_trigger', domain: 'Output & Trigger', label: 'Strict I/O & urine output; identify precipitating infection or missed doses', why: 'Prevents recurrent DKA and guides transition to SC basal-bolus insulin.' }
      ],
      investigations: {
        indicated: [
          { test: 'VBG (pH, HCO₃, anion gap), U&E (Na⁺, K⁺, Cl⁻, urea, creatinine), blood/urine ketones', question: 'Classify DKA severity, track acidosis resolution, and monitor corrected Na⁺ & K⁺ safely.', indication: 'SA STG Ch 7 Sec 7.5.2.2' },
          { test: 'HbA1c (new/established) + targeted infection screen ONLY if febrile/localising signs', question: 'Assess baseline glycaemic control; mild leukocytosis is physiological in DKA.', indication: 'SA STG Ch 7 Sec 7.5.2.2' }
        ],
        avoidRoutine: [
          'Avoid routine IV sodium bicarbonate (increases cerebral oedema risk; only PICU rescue in life-threatening hyperkalaemia/pH <6.9 with shock).',
          'Avoid routine antibiotics for isolated DKA leukocytosis without infectious focus.'
        ]
      },
      escalationTriggers: [
        'Any cerebral oedema red flag (headache, vomiting, irritability, GCS drop, bradycardia, hypertension) → give 3% NaCl 3–5 mL/kg (or mannitol) & call senior/PICU NOW.',
        'Severe DKA (pH <7.1), age <2 years, shock, or K⁺ <3.0 mmol/L.'
      ],
      dischargeCriteria: [
        'DKA resolved (pH ≥7.30, HCO₃ ≥15 mmol/L, ketones clearing), tolerating oral diet, transitioned smoothly to SC insulin (overlap IV insulin 30–60 min after SC rapid dose).',
        'Caregiver & child educated on insulin injection, glucometer testing, hypoglycaemia rescue, and sick-day rules.',
        'Supplies & paediatric diabetes clinic follow-up confirmed.'
      ],
      managementConsiderations: [
        'Use the Hub Fluids & DKA Calculator (ISPAD/SA STG Ch 7 Sec 7.5.2.2): 0.9% NaCl first, start IV insulin (0.05–0.1 U/kg/h) 1h AFTER fluids begin (never IV insulin bolus!), add KCl once K⁺ <5.5 and passing urine.',
        'Keep 3% NaCl or mannitol immediately available at bedside for cerebral oedema.'
      ],
      references: [
        stgRef('Ch 7, Sec 7.5.2.2 (Diabetic ketoacidosis) & Sec 7.5.2.1 (Cerebral oedema in DKA)', 'Directly stated in SA STG', 'For DKA cerebral oedema, SA STG Ch. 7 / PICU Ch. 23 cites 5% NaCl (3 mL/kg) or Mannitol (0.5–1 g/kg), while several tertiary units stock 3% NaCl (3–5 mL/kg over 10–15 min) — verify the hypertonic saline concentration on the ward bag before administration.'),
        stgRef('Ch 23, Sec 23.6.8 (PICU — Diabetic ketoacidosis)', 'Directly stated in SA STG')
      ],
      linkedTools: [
        { view: 'fluids-dka', tab: '', label: 'Fluids & DKA Engine', requiredInputs: 'Weight (kg), pH, Na⁺, K⁺', units: 'kg, mmol/L' },
        { view: 'blood-gas', tab: '', label: 'ABG / VBG & Anion Gap', requiredInputs: 'pH, pCO₂, HCO₃, Na⁺, Cl⁻', units: 'mmol/L, kPa' },
        { view: 'trajectory-engine', tab: '', label: 'Serial Na⁺ / AG Delta', requiredInputs: 'Time-1 vs Time-2 Na⁺/AG', units: 'mmol/L' }
      ]
    },
    {
      id: 'meningitis',
      name: 'Meningitis',
      aliases: ['meningitis', 'bacterial meningitis', 'tbm', 'tb meningitis', 'meningococcaemia'],
      baselineTier: 'RED',
      baselineRank: 25,
      baselineReason: 'High risk of raised intracranial pressure, septic shock, seizures, SIADH, and hydrocephalus.',
      whatMattersToday: {
        mainProblem: 'Suspected or confirmed acute bacterial meningitis or tuberculous meningitis (TBM — high SA priority).',
        severityIndicators: 'Reduced GCS, focal neurology/cranial nerve palsy, seizures, purpuric rash/shock, bulging fontanel, bradycardia/hypertension (Cushing), rising OFC.',
        activeRisks: 'Raised ICP/herniation, cerebral infarction, hydrocephalus (especially TBM), SIADH/hyponatraemia, sensorineural hearing loss.',
        improvementVsDeterioration: 'Improving: afebrile trend, improving GCS/alertness, seizure-free, stable Na⁺ & OFC. Deteriorating: falling GCS, new CN palsy, rising OFC, hyponatraemia, persistent fever >72h.'
      },
      checklist: [
        { id: 'gcs_pupils', domain: 'Neurology & ICP', label: 'Paediatric GCS, pupils, cranial nerves (CN VI/VII), tone, daily OFC (<2y)', why: 'Detects hydrocephalus, subdural effusion, or impending herniation early.' },
        { id: 'vitals_rash', domain: 'Perfusion & Sepsis', label: 'Vitals trend, CRT, BP, inspect for non-blanching petechiae/purpura', why: 'Meningococcal septicaemia can rapidly progress to refractory shock and DIC.' },
        { id: 'na_fluids', domain: 'Fluids & Sodium', label: 'Serum Na⁺ (mmol/L), fluid balance, UOP — watch SIADH vs cerebral salt wasting', why: 'Hyponatraemia (<130 mmol/L) precipitates seizures and worsens cerebral oedema.' },
        { id: 'abx_tbm', domain: 'Antimicrobials & Steroids', label: 'Verify meningitic-dose IV Ceftriaxone (100 mg/kg/day) ± Vancomycin/Dexamethasone OR SA TBM 4-drug + prednisone', why: 'Sub-meningitic doses fail CSF penetration; TBM requires high-dose RHZ + ethionamide + steroids.' },
        { id: 'hearing_ref', domain: 'Complications', label: 'Flag mandatory formal audiology & neurodevelopmental follow-up prior to discharge', why: 'Early cochlear ossification post-bacterial meningitis requires timely hearing assessment.' }
      ],
      investigations: {
        indicated: [
          { test: 'LP (CSF MCS, protein, glucose + paired blood glucose; GeneXpert Ultra/TB culture if subacute/TBM)', question: 'Confirm pathogen & antimicrobial sensitivity; exclude TBM.', indication: 'SA STG Ch 8 Sec 8.11 & Ch 10 Sec 10.4 (defer LP if shock, GCS ≤8, focal signs, or coagulopathy — NEVER delay antibiotics!)' },
          { test: 'Blood culture, FBC, U&E (Na⁺), glucose (mmol/L), HIV test + CXR if TBM suspected', question: 'Detect bacteraemia, SIADH, and HIV/TB co-infection.', indication: 'SA STG Ch 8 Sec 8.11 & Ch 10 Sec 10.4' },
          { test: 'CT brain with contrast (if TBM suspected, focal signs, persistent fever >72h, or rising OFC)', question: 'Identify basal enhancement, hydrocephalus, infarcts, or subdural empyema.', indication: 'SA STG Ch 10 Sec 10.4' }
        ],
        avoidRoutine: [
          'Do NOT delay first-dose IV Ceftriaxone waiting for LP or CT scan.',
          'Avoid routine repeat LP in uncomplicated improving pneumococcal/meningococcal meningitis (repeat at 48h in neonates or Gram-negative/resistant cases).'
        ]
      },
      escalationTriggers: [
        'GCS ≤8 or drop ≥2 points, unequal pupils, Cushing triad, or refractory seizures → PICU/neurosurgery.',
        'Hydrocephalus on CT (TBM/bacterial) needing acetazolamide/furosemide or neurosurgical VP shunt/EVD.'
      ],
      dischargeCriteria: [
        'Completed full IV meningitic course (7–10d typical; 14–21d Gram-negative/neonatal) or established on SA TBM regimen with stable neuro exam.',
        'Afebrile, feeding well, stable Na⁺/OFC, formal audiology & neurodevelopmental follow-up booked.'
      ],
      managementConsiderations: [
        'SA STG Ch 8 Sec 8.11: IV Ceftriaxone 100 mg/kg/day (max 4 g/day) + IV Dexamethasone (0.15 mg/kg q6h × 2–4d, given before/with first antibiotic dose in children >1m if bacterial meningitis suspected).',
        'Always notify Category 1 NMC (meningococcal disease) and arrange chemoprophylaxis for close contacts.'
      ],
      references: [
        stgRef('Ch 8, Sec 8.11 (Meningitis, acute bacterial) & Ch 10, Sec 10.4 (Tuberculous meningitis in children)', 'Directly stated in SA STG')
      ],
      linkedTools: [
        { view: 'dosing-calculator', tab: '', label: 'Meningitic Abx Dosing', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'bedside-scores', tab: 'gcs', label: 'Paediatric GCS', requiredInputs: 'Eye, Verbal, Motor', units: 'score 3–15' },
        { view: 'crash-card', tab: '', label: 'Crash Card', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'hiv-tb', tab: '', label: 'SA TB / TBM Workbench', requiredInputs: 'Weight (kg)', units: 'kg' }
      ]
    },
    {
      id: 'acute-asthma',
      name: 'Acute Asthma',
      aliases: ['asthma', 'acute asthma', 'status asthmaticus', 'wheeze', 'severe asthma'],
      baselineTier: 'RED',
      baselineRank: 30,
      baselineReason: 'Risk of rapid fatigue, silent chest, hypercapnia, and respiratory arrest in severe/life-threatening attacks.',
      whatMattersToday: {
        mainProblem: 'Acute asthma exacerbation (mild/moderate vs severe/life-threatening).',
        severityIndicators: 'SpO₂ <92%, inability to speak/feed, silent chest, exhaustion/drowsiness, accessory muscle use, PRAM ≥8, poor response to back-to-back β₂-agonists.',
        activeRisks: 'Respiratory failure/arrest, pneumothorax, hypokalaemia & lactic acidosis from high-dose salbutamol.',
        improvementVsDeterioration: 'Improving: stretching salbutamol spacing to q3–4h, SpO₂ ≥92% on room air, improved air entry/speaking full sentences. Deteriorating: needing <q1h nebs, rising pCO₂, silent chest, agitation/somnolence.'
      },
      checklist: [
        { id: 'wob_pram', domain: 'Respiratory & PRAM', label: 'SpO₂, RR, air entry symmetry, accessory muscles, PRAM severity score', why: 'A quiet chest with falling RR and drowsiness signals imminent respiratory arrest, NOT improvement!' },
        { id: 'broncho_steroid', domain: 'Medications', label: 'Salbutamol spacing (MDI+spacer vs neb), ipratropium (first hour if severe), oral prednisone / IV hydrocortisone given', why: 'Systemic steroids reduce relapse and ICU admission; MDI+spacer equals nebuliser in mild-moderate attacks.' },
        { id: 'iv_escal', domain: 'Escalation Rx', label: 'If severe/refractory: IV MgSO₄ (50 mg/kg over 20 min) ± IV salbutamol/aminophylline review', why: 'IV MgSO₄ reduces hospitalisation/intubation in severe refractory asthma.' },
        { id: 'k_lactate', domain: 'Electrolytes', label: 'Check K⁺ (mmol/L) if continuous/frequent salbutamol or IV therapy', why: 'High-dose β₂-agonists drive K⁺ intracellularly causing hypokalaemia.' },
        { id: 'spacer_action', domain: 'Discharge Readiness', label: 'Check inhaler + spacer technique, controller ICS need, and written Asthma Action Plan', why: 'Poor spacer technique and missing ICS controller cause repeat SA admissions.' }
      ],
      investigations: {
        indicated: [
          { test: 'Continuous pulse oximetry (SpO₂) & serial PRAM score', question: 'Track objective bronchodilator response and hypoxaemia.', indication: 'SA STG Ch 15 Sec 15.4.1' },
          { test: 'VBG/ABG + K⁺ ONLY if life-threatening, exhausted, or on IV bronchodilators', question: 'Detect normalising/rising pCO₂ (fatigue!) and hypokalaemia.', indication: 'SA STG Ch 15 Sec 15.4.1' }
        ],
        avoidRoutine: [
          'Avoid routine CXR (only if asymmetric air entry, suspected pneumothorax, foreign body, or fever/consolidation).',
          'Avoid routine antibiotics (triggers are overwhelmingly viral).'
        ]
      },
      escalationTriggers: [
        'Silent chest, cyanosis, SpO₂ <92% despite O₂, exhaustion/confusion, or normal/rising pCO₂ → immediate senior/PICU call + IV MgSO₄.',
        'Requirement for continuous nebulisation or IV salbutamol.'
      ],
      dischargeCriteria: [
        'SpO₂ ≥92% on room air for ≥4h, minimal WOB, spacing salbutamol comfortably to ≥4-hourly.',
        'Oral steroid course (3–5d) prescribed, ICS controller reviewed, spacer technique demonstrated by caregiver, and Asthma Action Plan given.'
      ],
      managementConsiderations: [
        'SA STG Ch 15 Sec 15.4.1: O₂ to keep SpO₂ ≥92%; Salbutamol (MDI+spacer 4–10 puffs or neb) + Ipratropium (severe) + Oral Prednisone 1–2 mg/kg (max 40 mg); IV MgSO₄ 50 mg/kg (max 2 g) over 20 min if severe/poor response.'
      ],
      references: [
        stgRef('Ch 15, Sec 15.4.1 (Asthma attack, acute)', 'Directly stated in SA STG')
      ],
      linkedTools: [
        { view: 'bedside-scores', tab: 'pram', label: 'PRAM Asthma Scorer', requiredInputs: 'SpO₂, recessions, air entry, wheeze', units: 'score 0–12' },
        { view: 'dosing-calculator', tab: '', label: 'Asthma Drug Dosing', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'blood-gas', tab: '', label: 'Blood Gas / pCO₂ Check', requiredInputs: 'pH, pCO₂, K⁺', units: 'kPa, mmol/L' },
        { view: 'ventilators', tab: '', label: 'HFNC / NIV / Vent Guide', requiredInputs: 'Weight (kg)', units: 'kg' }
      ]
    },
    {
      id: 'sam',
      name: 'Severe Acute Malnutrition (SAM)',
      aliases: ['sam', 'severe acute malnutrition', 'kwashiorkor', 'marasmus', 'malnutrition'],
      baselineTier: 'RED',
      baselineRank: 35,
      baselineReason: 'High early mortality from silent hypoglycaemia, hypothermia, occult sepsis, and fluid overload/heart failure.',
      whatMattersToday: {
        mainProblem: 'Complicated Severe Acute Malnutrition (WHZ <-3 SD, MUAC <11.5 cm, or bilateral pitting oedema).',
        severityIndicators: 'Hypoglycaemia (<3.0 mmol/L), hypothermia (<35.5°C), lethargy, shock, severe oedema (+++), severe anaemia (<4 g/dL), anorexia, diarrhoea.',
        activeRisks: 'Fluid overload/pulmonary oedema (NEVER give routine 20 mL/kg IV boluses!), refeeding syndrome (hypophosphataemia/hypokalaemia), occult Gram-negative sepsis without fever.',
        improvementVsDeterioration: 'Improving: appetite returning, oedema resolving, stable glucose/temp, transitioning F-75 → F-100/RUTF. Deteriorating: rising RR/HR during feeds or fluids (overload!), hypothermia, worsening oedema.'
      },
      checklist: [
        { id: 'gluc_temp', domain: 'Hypoglycaemia & Temp', label: 'Blood glucose (≥3.0 mmol/L) & axillary temp (≥36.5°C) — 2–3 hourly feeds/F-75', why: 'SAM children have depleted glycogen and fat stores and die silently from hypoglycaemia and hypothermia.' },
        { id: 'fluid_lock', domain: 'Hydration (SAM Fluid Lock)', label: 'Avoid IV fluids unless true shock; use ReSoMal orally/NGT; monitor HR/RR q15–30min if rehydrating', why: 'Standard IV boluses precipitate fatal cardiac failure and pulmonary oedema in SAM.' },
        { id: 'oedema_wt', domain: 'Nutrition & Phase', label: 'Daily weight (kg), oedema grade (+/++/+++), MUAC, F-75 (130 mL/kg/d; 100 if +++ oedema) vs transition to F-100/RUTF', why: 'Weight initially drops as oedema clears; premature high-protein/iron causes refeeding overload.' },
        { id: 'inf_hiv_tb', domain: 'Occult Infection & HIV/TB', label: 'Empiric SA STG antibiotics (Ampicillin + Gentamicin), HIV test, TB screen (CXR/GeneXpert)', why: 'SAM masks fever and inflammatory signs — assume occult infection in every inpatient SAM case.' },
        { id: 'micro', domain: 'Micronutrients', label: 'Vitamin A (if indicated), folic acid, zinc, K⁺/Mg²⁺ in F-75 — WITHHOLD IRON in stabilisation phase!', why: 'Free iron promotes bacterial growth and oxidative stress before stabilisation.' }
      ],
      investigations: {
        indicated: [
          { test: 'Bedside blood glucose (mmol/L) & Hb / packed cell volume', question: 'Detect hypoglycaemia (<3.0 mmol/L) and severe anaemia (<4 g/dL needing cautious 10 mL/kg PRBC).', indication: 'SA STG Ch 2 Sec 2.4.1' },
          { test: 'HIV PCR/ELISA + TB screening + U&E/PO₄ (if refeeding risk or severe diarrhoea)', question: 'Identify major SA underlying drivers of SAM and refeeding hypokalaemia/hypophosphataemia.', indication: 'SA STG Ch 2 Sec 2.4.1' }
        ],
        avoidRoutine: [
          'Avoid routine IV cannulation/maintenance drips when oral/NGT ReSoMal and F-75 are tolerated.',
          'Avoid giving iron during the stabilisation phase or routine diuretics for nutritional oedema.'
        ]
      },
      escalationTriggers: [
        'Rising RR (>5/min) and HR (>25/min) during rehydration/transfusion (fluid overload → STOP IV fluids!).',
        'Persistent hypoglycaemia (<3.0 mmol/L), hypothermia (<35.5°C), septic shock, or severe anaemia with cardiac failure.'
      ],
      dischargeCriteria: [
        'Oedema resolved, medical complications controlled, good appetite passing RUTF test, steady weight gain (>5–10 g/kg/d) in rehabilitation phase.',
        'HIV/TB plan in place, immunisations caught up on SA RtHB, caregiver trained on nutrition, and community dietitian/clinic follow-up booked.'
      ],
      managementConsiderations: [
        'Follow WHO/SA STG 10-Step SAM protocol (Ch 2 Sec 2.4.1): Treat/prevent hypoglycaemia (<3.0 mmol/L), hypothermia, cautious ReSoMal dehydration therapy (shock ONLY: 15 mL/kg over 1h — NEVER rapid 20 mL/kg!), empiric Ampicillin + Gentamicin, F-75 stabilisation → F-100/RUTF.'
      ],
      references: [
        stgRef('Ch 2, Sec 2.4.1 (Malnutrition, severe acute)', 'Directly stated in SA STG', 'SA STG specifies ReSoMal for SAM dehydration without shock; when commercial ReSoMal is out of stock in Wits/SA public wards, CHBAH 2024 (p. 118) uses Half-Strength Hydrol (Na 43, K 20 mmol/L) at the same cautious rate (5 mL/kg q30min × 2h, then 5–10 mL/kg/h × 10h).')
      ],
      linkedTools: [
        { view: 'growth-bp', tab: 'growth', label: 'WHO Z-Score & MUAC', requiredInputs: 'Sex, Age, Weight, Height, MUAC', units: 'kg, cm' },
        { view: 'fluids-dka', tab: '', label: 'SAM Fluid Hard-Lock Calc', requiredInputs: 'Weight (kg) + SAM flag', units: 'kg' },
        { view: 'dosing-calculator', tab: '', label: 'Dosing Calculator (SAM Abx)', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'hiv-tb', tab: '', label: 'SA HIV / TB Workbench', requiredInputs: 'Weight (kg)', units: 'kg' }
      ]
    },

    // ==================== TIER 2: AMBER (HIGH-PRIORITY WATCH) ====================
    {
      id: 'bronchiolitis',
      name: 'Bronchiolitis',
      aliases: ['bronchiolitis', 'rsv', 'viral bronchiolitis'],
      baselineTier: 'AMBER',
      baselineRank: 40,
      baselineReason: 'Risk of apnoea (especially <6 weeks / preterm), progressive fatigue, hypoxia, and poor feeding.',
      whatMattersToday: {
        mainProblem: 'Acute viral bronchiolitis (typically <12–24 months; peak severity days 3–5 of illness).',
        severityIndicators: 'Apnoea episodes, SpO₂ <90–92%, severe subcostal/sternal recessions, grunting, RR >60–70/min, intake <50% normal feeds, young age (<6w) or preterm/CHD comorbidity.',
        activeRisks: 'Apnoea, respiratory exhaustion, dehydration from poor feeding, secondary bacterial pneumonia.',
        improvementVsDeterioration: 'Improving: weaning O₂/HFNC, reduced WOB, feeding >50–75% orally. Deteriorating: rising O₂ requirement, apnoeas, exhaustion, new high fever/focal signs.'
      },
      checklist: [
        { id: 'spo2_wob', domain: 'Respiratory & Support', label: 'SpO₂ trend, RR, recessions/grunting, O₂ flow / HFNC / CPAP settings', why: 'Hypoxia and rising WOB determine escalation from nasal prongs to HFNC/CPAP.' },
        { id: 'apnoea_hx', domain: 'Apnoea Watch', label: 'Overnight apnoea or bradycardia episodes (critical if <6w or ex-preterm)', why: 'Apnoea can occur even before severe lower respiratory signs in young infants.' },
        { id: 'feeds_hyd', domain: 'Hydration & Feeds', label: 'Oral intake % vs NGT feeds (prefer NGT over IV if unable to feed); UOP & wet nappies', why: 'NGT feeding supports nutrition safely with lower fluid overload/SIADH risk than IV fluids.' },
        { id: 'supportive_only', domain: 'Stewardship Check', label: 'Confirm supportive care only (O₂, gentle suctioning, feeds) — no routine salbutamol/steroids/antibiotics', why: 'Bronchodilators, steroids, and routine antibiotics do not improve outcomes in uncomplicated viral bronchiolitis.' }
      ],
      investigations: {
        indicated: [
          { test: 'Continuous/regular pulse oximetry (SpO₂) & bedside glucose if poor feeding', question: 'Guide O₂ therapy (SA STG target ≥90–92%) and exclude hypoglycaemia in young infants.', indication: 'SA STG Ch 15 Sec 15.1.2' },
          { test: 'VBG only if severe distress/fatigue on HFNC/CPAP', question: 'Detect hypercapnic respiratory failure (rising pCO₂).', indication: 'SA STG Ch 15 Sec 15.1.2' }
        ],
        avoidRoutine: [
          'Avoid routine CXR (hyperinflation/atelectasis often misread as pneumonia, driving unnecessary antibiotics).',
          'Avoid routine FBC, CRP, blood cultures, or antibiotics unless toxic, febrile neonate, or suspected secondary bacterial infection.'
        ]
      },
      escalationTriggers: [
        'Recurrent apnoea, SpO₂ <90% despite low-flow O₂, rising FiO₂ >40–50% on HFNC, exhaustion, or hypercapnia → CPAP / PICU.'
      ],
      dischargeCriteria: [
        'SpO₂ ≥90–92% on room air (including during sleep and feeding) for ≥12–24h.',
        'Minimal WOB, feeding >75% of normal volume orally, caregiver understands return danger signs.'
      ],
      managementConsiderations: [
        'SA STG Ch 15 Sec 15.1.2: Strictly supportive care — humidified O₂ to keep SpO₂ ≥90% (≥92% severe), gentle nasal saline suctioning before feeds, small frequent oral or NGT feeds; escalate to HFNC/CPAP if worsening WOB/hypoxia.'
      ],
      references: [
        stgRef('Ch 15, Sec 15.1.2 (Bronchiolitis)', 'Directly stated in SA STG')
      ],
      linkedTools: [
        { view: 'ventilators', tab: '', label: 'HFNC / CPAP Guide', requiredInputs: 'Weight (kg), FiO₂', units: 'kg, L/min, %' },
        { view: 'bedside-scores', tab: 'resp-dehyd', label: 'Resp Distress Scorer', requiredInputs: 'WOB, SpO₂', units: 'clinical signs' },
        { view: 'growth-bp', tab: 'vitals', label: 'Age-Stratified RR/HR Curves', requiredInputs: 'Age, HR, RR', units: 'months, /min' }
      ]
    },
    {
      id: 'pneumonia-lrti',
      name: 'Pneumonia / LRTI',
      aliases: ['pneumonia', 'lrti', 'cap', 'community acquired pneumonia', 'empyema', 'pjp'],
      baselineTier: 'AMBER',
      baselineRank: 45,
      baselineReason: 'Risk of progressive hypoxia, parapneumonic effusion/empyema, sepsis, or HIV-associated PJP.',
      whatMattersToday: {
        mainProblem: 'Community-acquired or severe pneumonia / LRTI.',
        severityIndicators: 'SpO₂ <90–92%, grunting, severe lower chest indrawing, central cyanosis, inability to feed, asymmetric air entry/stony dullness (effusion/empyema), HIV exposure/severe hypoxia (PJP!).',
        activeRisks: 'Respiratory failure, empyema/necrotising pneumonia, SIADH, underlying TB or HIV/PJP.',
        improvementVsDeterioration: 'Improving: afebrile within 48h, weaning O₂, falling RR/WOB, feeding well. Deteriorating: persistent high fever >48–72h (look for empyema, TB, or resistant organism!), rising O₂ need.'
      },
      checklist: [
        { id: 'o2_wob', domain: 'Respiratory', label: 'SpO₂, RR (SA IMCI age cut-offs), recessions, air entry symmetry & percussion', why: 'Unilateral decreased air entry + stony dullness after 48h fever points to empyema.' },
        { id: 'abx_48h', domain: 'Antimicrobials', label: 'Verify SA STG antibiotic choice/dose & 48h clinical response (IV → oral switch criteria)', why: 'Switch IV to oral amoxicillin once afebrile, SpO₂ ≥90% on room air, and tolerating feeds.' },
        { id: 'hiv_tb_pjp', domain: 'SA HIV / TB / PJP Check', label: 'Verify HIV status; if HIV-exposed/infected infant with severe hypoxia → empiric Co-trimoxazole + Prednisone (PJP); screen TB if >2w cough/contact', why: 'PJP and PTB are critical high-mortality SA mimics/co-pathogens in severe pneumonia.' },
        { id: 'hyd_feeds', domain: 'Hydration & Feeds', label: 'Oral/NGT hydration, avoid excess IV hypotonic fluids (SIADH risk), UOP', why: 'Severe pneumonia predisposes to SIADH and fluid overload.' }
      ],
      investigations: {
        indicated: [
          { test: 'Pulse oximetry (all); HIV test (all SA pneumonia admissions)', question: 'Detect hypoxaemia and HIV/PJP risk.', indication: 'SA STG Ch 15 Sec 15.1.1 & Ch 8 Sec 8.17' },
          { test: 'CXR + chest ultrasound if severe, asymmetric signs, failure to improve at 48–72h, or TB suspected', question: 'Detect pleural effusion/empyema, pneumothorax, or PTB hilar nodes.', indication: 'SA STG Ch 15 Sec 15.1.1' },
          { test: 'Blood culture if severe/ICU/unresponsive; induced sputum/gastric aspirate GeneXpert if TB suspected', question: 'Confirm bacterial pathogen or PTB.', indication: 'SA STG Ch 15 Sec 15.1.1 & Ch 10 Sec 10.2' }
        ],
        avoidRoutine: [
          'Avoid routine repeat CXR at discharge in an uncomplicated pneumonia that has clinically resolved.'
        ]
      },
      escalationTriggers: [
        'SpO₂ <90% despite low-flow O₂, exhaustion, apnoea, septic shock, or large empyema requiring chest drain/PICU.'
      ],
      dischargeCriteria: [
        'SpO₂ ≥90–92% on room air, afebrile ≥24h, reduced WOB, tolerating oral antibiotics and feeds.',
        'HIV/TB status addressed, SA RtHB immunisations (PCV/Hib/MR) checked, return danger signs explained.'
      ],
      managementConsiderations: [
        'SA STG Ch 15 Sec 15.1.1: O₂ if SpO₂ <90% (<92% severe); Severe pneumonia: IV Ampicillin + Gentamicin (or Ceftriaxone/Co-amoxiclav per age/severity); add Cloxacillin if Staph/empyema suspected; add Co-trimoxazole + Prednisone if PJP suspected (Ch 8 Sec 8.17).'
      ],
      references: [
        stgRef('Ch 15, Sec 15.1.1 (Pneumonia) & Ch 8, Sec 8.17 (PJP)', 'Directly stated in SA STG')
      ],
      linkedTools: [
        { view: 'dosing-calculator', tab: '', label: 'Pneumonia Abx Dosing', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'ventilators', tab: '', label: 'O₂ / HFNC / PARDS Guide', requiredInputs: 'Weight (kg), SpO₂/FiO₂', units: 'kg, %' },
        { view: 'hiv-tb', tab: '', label: 'SA HIV / TB / PJP Guide', requiredInputs: 'Weight (kg)', units: 'kg' }
      ]
    },
    {
      id: 'acute-diarrhoea-age',
      name: 'Acute Diarrhoeal Disease (AGE)',
      aliases: ['age', 'acute diarrhoeal disease', 'gastroenteritis', 'diarrhoea', 'dehydration'],
      baselineTier: 'AMBER',
      baselineRank: 50,
      baselineReason: 'Risk of hypovolaemic shock, metabolic acidosis, hypoglycaemia, and hyper/hyponatraemia.',
      whatMattersToday: {
        mainProblem: 'Acute diarrhoeal disease / gastroenteritis with dehydration or electrolyte disturbance.',
        severityIndicators: 'Shock (CRT >3 s, weak pulse, cold limbs), lethargy/coma, unable to drink, skin pinch ≥2 s, sunken eyes, bloody stools, severe acidosis, Na⁺ <130 or >150 mmol/L.',
        activeRisks: 'Hypovolaemic shock, acute kidney injury, dysnatraemia (cerebral oedema if hypernatraemia corrected >10–12 mmol/L/24h!), hypoglycaemia, hypokalaemia (ileus).',
        improvementVsDeterioration: 'Improving: normalising CRT/HR, passing urine, tolerating oral ORS & feeds, stools reducing. Deteriorating: ongoing high-output purging, shock, seizures/lethargy (check Na⁺ & glucose!).'
      },
      checklist: [
        { id: 'dehyd_grade', domain: 'Hydration & Perfusion', label: 'Grade dehydration (None / Some / Severe / Shock), CRT, eyes, skin pinch, daily weight', why: 'Drives exact SA STG Plan A / B / C fluid resuscitation and tracks rehydration response.' },
        { id: 'io_uop', domain: 'Fluid Balance', label: 'Ongoing stool/vomit losses replaced 1:1 with ORS; urine output documented', why: 'Unreplaced ongoing losses cause relapse into shock even after initial resuscitation.' },
        { id: 'gluc_na_k', domain: 'Metabolic & Electrolytes', label: 'Glucose (mmol/L), Na⁺ (mmol/L), K⁺ (mmol/L), urea/creatinine (if severe/IV fluids)', why: 'Hypernatraemic dehydration requires slow 48h correction (≤0.5 mmol/L/h) to prevent cerebral oedema.' },
        { id: 'zinc_feeds', domain: 'Zinc & Nutrition', label: 'Zinc prescribed (10 mg <6m; 20 mg ≥6m × 10–14d), early breastfeeding/feeding resumed; check SAM status!', why: 'Zinc shortens diarrhoea duration; SAM requires ReSoMal and SAM fluid hard-lock!' }
      ],
      investigations: {
        indicated: [
          { test: 'Bedside glucose (mmol/L) in any lethargic/severe child', question: 'Exclude hypoglycaemia immediately.', indication: 'SA STG Ch 2 Sec 2.2.4' },
          { test: 'U&E, creatinine & VBG if severe dehydration, shock, IV fluids, or neurological signs', question: 'Detect dysnatraemia, hypokalaemia, AKI, and metabolic acidosis.', indication: 'SA STG Ch 2 Sec 2.2.4' },
          { test: 'Stool MCS ONLY if dysentery (blood/mucus), cholera outbreak, or immunocompromised', question: 'Guide targeted antibiotics for Shigella/cholera.', indication: 'SA STG Ch 2 Sec 2.2.4' }
        ],
        avoidRoutine: [
          'Avoid routine stool cultures, antidiarrhoeals (loperamide — dangerous!), or routine antibiotics in watery viral AGE.'
        ]
      },
      escalationTriggers: [
        'Shock not responding to initial Ringer’s Lactate boluses, anuria/AKI, Na⁺ >155 or <125 mmol/L, or seizures/coma → PICU.'
      ],
      dischargeCriteria: [
        'Rehydrated (no signs of dehydration), tolerating oral ORS & feeds, passing urine, vomiting controlled.',
        'Zinc dispensed, caregiver taught homemade/packet ORS preparation and return danger signs, Rotavirus vaccination checked on SA RtHB.'
      ],
      managementConsiderations: [
        'SA STG Ch 2 Sec 2.2.4: Plan B = ORS 75 mL/kg over 4h; Plan C / Shock (non-SAM) = Ringer’s Lactate 20 mL/kg bolus (reassess) then 100 mL/kg (30 mL/kg + 70 mL/kg per age) + Zinc × 10–14d. If SAM → use SAM Fluid Hard-Lock (ReSoMal / cautious 15 mL/kg over 1h ONLY for shock)!'
      ],
      references: [
        stgRef('Ch 2, Sec 2.2.4 (Diarrhoea, acute)', 'Directly stated in SA STG')
      ],
      linkedTools: [
        { view: 'fluids-dka', tab: '', label: 'Fluids & HyperNa⁺ Engine', requiredInputs: 'Weight (kg), Na⁺', units: 'kg, mmol/L' },
        { view: 'dosing-calculator', tab: '', label: 'Dosing Calculator (Zinc / Abx)', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'bedside-scores', tab: 'resp-dehyd', label: 'WHO/SA Dehydration Scorer', requiredInputs: 'Weight (kg), clinical signs', units: 'kg' },
        { view: 'blood-gas', tab: '', label: 'Blood Gas / Acidosis', requiredInputs: 'pH, HCO₃, K⁺', units: 'mmol/L' }
      ]
    },
    {
      id: 'heart-failure-chd',
      name: 'Heart Failure / CHD',
      aliases: ['heart failure', 'chd', 'congenital heart disease', 'ccf', 'pulmonary oedema', 'rhd', 'cardiomyopathy'],
      baselineTier: 'AMBER',
      baselineRank: 55,
      baselineReason: 'Risk of acute pulmonary oedema, low cardiac output/poor perfusion, hypoxia, and fluid overload.',
      whatMattersToday: {
        mainProblem: 'Paediatric congestive heart failure (CHD left-to-right shunt, cardiomyopathy, or RHD in SA).',
        severityIndicators: 'Tachypnoea, gallop rhythm, hepatomegaly (liver span cm below RCM), sweating/tiring with feeds, poor perfusion/cool extremities, basal crackles, desaturation.',
        activeRisks: 'Acute pulmonary oedema (fluid overload!), low cardiac output shock, arrhythmias, diuretic hypokalaemia, infective endocarditis.',
        improvementVsDeterioration: 'Improving: shrinking liver span, falling HR/RR, negative/neutral fluid balance, tolerating feeds & gaining weight. Deteriorating: rising HR/RR, enlarging liver, cool mottled peripheries, oliguria.'
      },
      checklist: [
        { id: 'liver_perf', domain: 'Cardiovascular', label: 'HR, BP (4-limb if CoA), CRT, femoral pulses, gallop/murmur, LIVER SPAN (cm below RCM)', why: 'Hepatomegaly is the most reliable bedside marker of right-heart congestion in infants.' },
        { id: 'fluid_restrict', domain: 'Fluid Balance & Weights', label: 'Daily weight (kg), strict I/O, fluid restriction adherence (typically 60–80% maintenance if overloaded)', why: 'Excess fluids rapidly trigger acute pulmonary oedema — NEVER give routine 20 mL/kg boluses!' },
        { id: 'meds_k', domain: 'Antifailure Meds & K⁺', label: 'Review Furosemide, Spironolactone, Captopril/Enalapril doses (mg/kg) & serum K⁺/Cr (mmol/L, µmol/L)', why: 'Loop diuretics cause hypokalaemia; ACEi + spironolactone risk hyperkalaemia and AKI.' },
        { id: 'nutr_dental', domain: 'Nutrition & Prophylaxis', label: 'High-calorie fortified feeds (often NGT if tiring); RHD secondary Benzathine Penicillin if applicable', why: 'High metabolic demand in CHD causes severe failure to thrive.' }
      ],
      investigations: {
        indicated: [
          { test: 'U&E + creatinine (on diuretics/ACEi), Hb (treat anaemia!), CXR, 12-lead ECG, Echocardiogram', question: 'Monitor renal/electrolyte safety, identify structural/valvular lesion, and exclude anaemia worsening CCF.', indication: 'SA STG Ch 4 Sec 4.9 / 4.9.1 / 4.9.2' }
        ],
        avoidRoutine: [
          'Avoid routine fluid boluses without cautious 5–10 mL/kg reassessment under senior supervision.'
        ]
      },
      escalationTriggers: [
        'Acute pulmonary oedema (pink frothy sputum, severe desaturation, gallop), cardiogenic shock (cold extremities, oliguria, rising lactate), or duct-dependent newborn collapse (start IV PGE1!) → PICU/cardiology.'
      ],
      dischargeCriteria: [
        'Clinically euvolaemic (stable liver span & weight), off O₂, established on oral antifailure regimen with normal K⁺/Cr.',
        'Adequate feeding/caloric plan, caregiver understands diuretic/ACEi dosing, cardiology follow-up booked.'
      ],
      managementConsiderations: [
        'SA STG Ch 4 Sec 4.9.1/4.9.2: Nurse propped upright, O₂ if hypoxic, IV/oral Furosemide (1 mg/kg), add Spironolactone & ACE inhibitor (Captopril/Enalapril) per STG; apply Cardiac Fluid Hard-Lock (5–10 mL/kg max if shock).'
      ],
      references: [
        stgRef('Ch 4, Sec 4.9 / 4.9.1 (Acute with pulmonary oedema) & Sec 4.9.2 (Maintenance therapy)', 'Directly stated in SA STG')
      ],
      linkedTools: [
        { view: 'fluids-dka', tab: '', label: 'Cardiac Fluid Lock Calc', requiredInputs: 'Weight (kg) + Cardiac flag', units: 'kg' },
        { view: 'dosing-calculator', tab: '', label: 'Cardiac Drug Dosing', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'growth-bp', tab: 'bp', label: 'Paediatric BP Centiles', requiredInputs: 'Age, Height, BP', units: 'cm, mmHg' },
        { view: 'sound-lab', tab: 'murmur', label: 'Murmur Visualiser', requiredInputs: 'Auscultation site', units: 'clinical' }
      ]
    },
    {
      id: 'burns',
      name: 'Burns',
      aliases: ['burns', 'scald', 'thermal burn', 'inhalation injury'],
      baselineTier: 'AMBER',
      baselineRank: 60,
      baselineReason: 'Risk of airway oedema (inhalation/facial), rapid fluid shifts/shock, sepsis, and hypothermia.',
      whatMattersToday: {
        mainProblem: 'Paediatric thermal, scald, chemical, or electrical burn injury.',
        severityIndicators: 'Facial/singed nasal hairs/stridor (airway!), TBSA ≥10%, circumferential limb/chest burns (escharotomy!), UOP <1 mL/kg/h, fever/sepsis, NAI red flags.',
        activeRisks: 'Hypovolaemic burn shock (first 24–48h), airway obstruction, wound sepsis/toxic shock, hypothermia, contractures.',
        improvementVsDeterioration: 'Improving: UOP 1–2 mL/kg/h, clean granulating wounds, controlled pain, tolerating high-protein feeds. Deteriorating: oliguria, stridor, spreading cellulitis/graft loss, fever/hypotension.'
      },
      checklist: [
        { id: 'airway_circ', domain: 'Airway & Perfusion', label: 'Airway/stridor check (if facial/smoke), distal pulses/cap refill in circumferential burns', why: 'Airway oedema peaks 12–24h post-burn; circumferential eschar causes compartment syndrome.' },
        { id: 'tbsa_uop', domain: 'Fluids & Urine Output', label: 'Verify TBSA %, Parkland/SA STG resuscitation + maintenance fluids, target UOP 1–2 mL/kg/h', why: 'Urine output is the primary bedside titration endpoint for burn fluid resuscitation.' },
        { id: 'pain_wound', domain: 'Analgesia & Dressings', label: 'Scheduled + procedural analgesia (morphine/paracetamol), dressing integrity, inspect for infection', why: 'Severe burn pain drives hypermetabolism; avoid routine prophylactic systemic antibiotics unless infected.' },
        { id: 'nutr_nai', domain: 'Nutrition, Tetanus & NAI', label: 'Early enteral high-calorie/protein feeds, tetanus status (SA RtHB), screen for NAI (glove/stocking/inconsistent mechanism!)', why: 'Immersion burns or delayed presentation require mandatory SA Form 22/J88 child protection assessment.' }
      ],
      investigations: {
        indicated: [
          { test: 'U&E, FBC, glucose (mmol/L) for TBSA ≥10% (plus carboxyhaemoglobin/VBG if smoke inhalation)', question: 'Monitor haemoconcentration, electrolyte shifts, and inhalation toxicity.', indication: 'SA STG Ch 1 Sec 1.2.1' }
        ],
        avoidRoutine: [
          'Avoid routine prophylactic systemic antibiotics in uncomplicated fresh burns (treat documented wound infection/sepsis/TSS).'
        ]
      },
      escalationTriggers: [
        'Any inhalation/airway sign, TBSA ≥10% (or ≥5% full-thickness / face / hands / perineum / circumferential) → Burns Unit / Paediatric Surgery.',
        'UOP <1 mL/kg/h despite fluids or signs of burn wound sepsis / toxic shock syndrome.'
      ],
      dischargeCriteria: [
        'Haemodynamically stable, off IV fluids, pain controlled orally, wound healing with outpatient dressing & physiotherapy/splinting plan, home safety/NAI cleared.'
      ],
      managementConsiderations: [
        'SA STG Ch 1 Sec 1.2.1: Parkland resuscitation (for TBSA ≥10%: 4 mL × kg × %TBSA Ringer’s Lactate over 24h — half in first 8h from time of burn + maintenance dextrose-containing fluids in children!) titrated to UOP 1–2 mL/kg/h.'
      ],
      references: [
        stgRef('Ch 1, Sec 1.2.1 (Burns)', 'Directly stated in SA STG')
      ],
      linkedTools: [
        { view: 'paed-protocols', tab: '', label: 'SA Burns & NAI Protocol', requiredInputs: 'Weight (kg), TBSA %', units: 'kg, %' },
        { view: 'fluids-dka', tab: '', label: 'Maintenance Fluids Calc', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'dosing-calculator', tab: '', label: 'Analgesia Dosing', requiredInputs: 'Weight (kg)', units: 'kg' }
      ]
    },
    {
      id: 'tb-hiv-complication',
      name: 'TB / HIV Complication',
      aliases: ['tb', 'hiv', 'tuberculosis', 'ptb', 'iris', 'art', 'tb hiv'],
      baselineTier: 'AMBER',
      baselineRank: 65,
      baselineReason: 'Risk of disseminated TB/TBM, opportunistic infections (PJP/CMV), IRIS, drug-induced liver injury (DILI), and SAM.',
      whatMattersToday: {
        mainProblem: 'Paediatric Tuberculosis (pulmonary/disseminated/lymph node) and/or HIV complication (OI, IRIS, ART failure/toxicity).',
        severityIndicators: 'Hypoxia (PJP/miliary), neurological signs (TBM!), jaundice/ALT >3–5× ULN (TB DILI!), severe wasting/SAM, worsening fever/nodes after ART start (IRIS).',
        activeRisks: 'TBM, DILI, rifampicin–dolutegravir/LPV/r drug interactions (MUST double-dose DTG/super-boost LPV/r!), treatment interruption, MDR-TB.',
        improvementVsDeterioration: 'Improving: weight gain, afebrile, clearing respiratory signs, tolerating FDCs. Deteriorating: vomiting/jaundice (DILI!), headache/irritability (TBM!), rising O₂ need.'
      },
      checklist: [
        { id: 'dili_gi', domain: 'Medication Safety (DILI & Interactions)', label: 'Check nausea/vomiting/jaundice/RUQ tenderness; verify TB–ART interaction adjustment (DTG BD with rifampicin!)', why: 'Unadjusted rifampicin causes HIV virological failure; missed DILI can progress to acute liver failure.' },
        { id: 'neuro_resp', domain: 'Dissemination Screen', label: 'Screen for TBM signs (headache, irritability, CN palsy) & hypoxia/PJP/airway compression', why: 'Young HIV-exposed/infected children progress rapidly from pulmonary to miliary TB/TBM.' },
        { id: 'weight_adhere', domain: 'Growth & Adherence', label: 'Weight (kg) for SA weight-band FDC dosing, caregiver disclosure/adherence support, household contact tracing', why: 'Weight gain requires timely weight-band dose upgrades; contact tracing prevents reinfection.' },
        { id: 'oi_proph', domain: 'Prophylaxis', label: 'Verify Co-trimoxazole prophylaxis (HIV-exposed/infected) & pyridoxine (if HIV+/SAM on INH)', why: 'Prevents PJP and INH-induced peripheral neuropathy.' }
      ],
      investigations: {
        indicated: [
          { test: 'GeneXpert Ultra (induced sputum / gastric aspirate / stool / FNA) + TB culture/LPA + CXR', question: 'Confirm bacteriologic diagnosis and rifampicin resistance (MDR-TB).', indication: 'SA STG Ch 10 Sec 10.2' },
          { test: 'HIV PCR (<18m) / ELISA, Viral Load, CD4%, baseline/symptom-triggered ALT & bilirubin (µmol/L)', question: 'Stage HIV, monitor ART suppression, and exclude TB/ART DILI.', indication: 'SA STG Ch 9 Sec 9.2' }
        ],
        avoidRoutine: [
          'Avoid routine serial LFTs in asymptomatic children without baseline liver disease (test promptly if vomiting, jaundice, or tender hepatomegaly).'
        ]
      },
      escalationTriggers: [
        'Jaundice or ALT >3× ULN with symptoms (or >5× ULN asymptomatic) → STOP hepatotoxic TB drugs (RHZ) immediately & follow SA DILI protocol!',
        'New neurological deficit/seizures (TBM), severe hypoxia (PJP), or airway obstruction from hilar nodes.'
      ],
      dischargeCriteria: [
        'Clinically stable, tolerating SA weight-band TB/ART regimen, DILI excluded, caregiver counselled on adherence & side effects.',
        'Notification completed (NMC), household contacts screened, and clinic linkage / SA RtHB updated.'
      ],
      managementConsiderations: [
        'SA STG Ch 9 Sec 9.2 & Ch 10 Sec 10.2: Dose TB FDCs strictly by current SA weight band; adjust ART for rifampicin (Dolutegravir given 12-hourly during rifampicin!); initiate ART 2 weeks after TB treatment (4–8 weeks in TBM to avoid fatal CNS IRIS).'
      ],
      references: [
        stgRef('Ch 9, Sec 9.2 (Tuberculosis and HIV) & Ch 10, Sec 10.2 (Tuberculosis, pulmonary in children)', 'Directly stated in SA STG')
      ],
      linkedTools: [
        { view: 'hiv-tb', tab: '', label: 'SA HIV & TB Workbench', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'iv-clash-guard', tab: '', label: 'ART / Rifampicin Clash Guard', requiredInputs: 'Drug pair', units: 'interactions' },
        { view: 'dosing-calculator', tab: '', label: 'Weight-Band Dosing', requiredInputs: 'Weight (kg)', units: 'kg' }
      ]
    },

    // ==================== TIER 3: GREEN (ROUTINE / MONITORING / STEP-DOWN) ====================
    {
      id: 'neonatal-jaundice',
      name: 'Neonatal Jaundice',
      aliases: ['jaundice', 'neonatal jaundice', 'hyperbilirubinaemia', 'nnj', 'phototherapy'],
      baselineTier: 'GREEN',
      baselineRank: 80,
      baselineReason: 'Routine phototherapy & TSB (µmol/L) tracking when uncomplicated — escalate immediately to RED if <24h onset, near exchange threshold, or BIND/neuro signs.',
      whatMattersToday: {
        mainProblem: 'Uncomplicated neonatal unconjugated hyperbilirubinaemia on phototherapy / TSB monitoring (escalate immediately if BIND signs, <24h onset, or conjugated >20%).',
        severityIndicators: 'Jaundice <24h of life, TSB (µmol/L) approaching exchange transfusion line, lethargy/high-pitched cry/opisthotonos (BIND — RED FLAG!), pale stools/dark urine (biliary atresia!), >10% weight loss.',
        activeRisks: 'Acute bilirubin encephalopathy (kernicterus), dehydration/hypernatraemia from poor feeding, missed haemolysis (ABO/Rh/G6PD) or biliary atresia.',
        improvementVsDeterioration: 'Improving: TSB (µmol/L) falling ≥15–30 µmol/L per 4–6h on phototherapy, feeding well, regaining weight. Deteriorating: rising TSB despite intensive phototherapy, lethargy/arching (BIND!), conjugated fraction >20%.'
      },
      checklist: [
        { id: 'tsb_plot', domain: 'Bilirubin Tracking (µmol/L)', label: 'Plot exact TSB (µmol/L) on SA Horn/STG chart by GA & postnatal age in HOURS', why: 'Visual Kramer estimation is unreliable; thresholds depend strictly on GA and exact hours of life.' },
        { id: 'neuro_bind', domain: 'Neurology (BIND Screen)', label: 'Check alertness, tone, cry, suck, and arching/opisthotonos', why: 'Any neurological sign (BIND) mandates immediate intensive phototherapy & emergency exchange transfusion.' },
        { id: 'photo_feeds', domain: 'Phototherapy & Hydration', label: 'Eye shields on, maximal skin exposure, temp stable, breastfeeding/weight loss % (<10% normal), wet nappies', why: 'Adequate feeding accelerates stool bilirubin excretion and prevents hypernatraemic dehydration.' },
        { id: 'cause_stool', domain: 'Aetiology & Stool Colour', label: 'Verify maternal/baby blood group & DAT (Coombs); check stool colour (exclude pale/acholic stools if >14d)', why: 'Haemolysis needs closer TSB monitoring; prolonged jaundice (>14d term / >21d preterm) requires conjugated bilirubin to exclude biliary atresia!' }
      ],
      investigations: {
        indicated: [
          { test: 'Total Serum Bilirubin (TSB in µmol/L) — repeat q4–6h if high/haemolytic or q12–24h if stable', question: 'Confirm response to phototherapy against SA GA/age-in-hours thresholds.', indication: 'SA STG Ch 19 Sec 19.2.1' },
          { test: 'Mother & baby blood group, Direct Coombs (DAT), Hb/retics if <24h or steep rise; conjugated bilirubin if >14d', question: 'Detect haemolytic disease (ABO/Rh) or neonatal cholestasis (biliary atresia/galactosaemia).', indication: 'SA STG Ch 19 Sec 19.2.1 & 19.2.1.3' }
        ],
        avoidRoutine: [
          'Avoid relying on transcutaneous bilirubin (TcB) alone once phototherapy has started or in <24h jaundice — verify with serum TSB (µmol/L).'
        ]
      },
      escalationTriggers: [
        'Any BIND/neurological sign (lethargy, high-pitched cry, opisthotonos, seizures) or TSB crossing SA exchange transfusion line → intensive double/triple phototherapy + prepare emergency exchange transfusion!',
        'Conjugated bilirubin >20% (or >34 µmol/L) / pale stools → urgent cholestasis / biliary atresia workup.'
      ],
      dischargeCriteria: [
        'TSB (µmol/L) safely below phototherapy threshold with stable/falling trend (check rebound TSB in haemolytic/preterm infants).',
        'Feeding well, weight loss <10% / gaining weight, caregiver educated on jaundice & pale-stool danger signs, 6-week SA RtHB follow-up booked.'
      ],
      managementConsiderations: [
        'SA STG Ch 19 Sec 19.2.1: Always plot TSB strictly in µmol/L (never mmol/L!) by gestational age and postnatal age in hours using the Neonatal Workbench Bilirubin Plotter.'
      ],
      references: [
        stgRef('Ch 19, Sec 19.2.1 (Jaundice, neonatal) & Sec 19.2.1.3 (Prolonged)', 'Directly stated in SA STG')
      ],
      linkedTools: [
        { view: 'neonatal-workbench', tab: 'bilirubin', label: 'SA Bilirubin Plotter (µmol/L)', requiredInputs: 'GA (wks), Age (hrs), TSB (µmol/L)', units: 'weeks, hours, µmol/L' },
        { view: 'neonatal-workbench', tab: 'growth', label: 'Neonatal % Weight Loss', requiredInputs: 'Birth wt, Current wt', units: 'g' }
      ]
    }
  ];

  // Structured General Paediatric ABCDE Fallback Template for custom free-text diagnoses
  const GENERAL_ABCDE_TEMPLATE = {
    id: 'general-abcde',
    name: 'General Paediatric Review (ABCDE)',
    aliases: [],
    baselineTier: 'AMBER',
    baselineRank: 70,
    baselineReason: 'Custom diagnosis — default AMBER to assess & confirm clinical acuity on ward round.',
    whatMattersToday: {
      mainProblem: 'Custom working diagnosis — apply structured South African paediatric ABCDE daily review.',
      severityIndicators: 'Airway/stridor, SpO₂ <92%, severe recessions, CRT >3 s, tachycardia/hypotension, GCS <15, hypoglycaemia, severe dehydration, worsening trend.',
      activeRisks: 'Undetected clinical deterioration, medication/fluid error, missed underlying HIV/TB/malnutrition.',
      improvementVsDeterioration: 'Improving: normalising vitals, feeding well, afebrile, resolving primary signs. Deteriorating: new red flags, rising support, caregiver concern.'
    },
    checklist: [
      { id: 'abcde_a', domain: 'A — Airway', label: 'Airway patent, no stridor/drooling/apnoea', why: 'Airway compromise is immediately life-threatening.' },
      { id: 'abcde_b', domain: 'B — Breathing', label: 'RR (age-stratified), SpO₂, WOB/recessions, auscultation', why: 'Detects hypoxia, fatigue, or new LRTI/effusion.' },
      { id: 'abcde_c', domain: 'C — Circulation', label: 'HR, BP, CRT, peripheral pulses, hydration & urine output', why: 'Tachycardia + CRT >3 s detects compensated shock before BP drops.' },
      { id: 'abcde_d', domain: 'D — Disability & Glucose', label: 'AVPU/GCS, tone/neuro exam, blood glucose (mmol/L) if unwell', why: 'Always exclude hypoglycaemia in any lethargic or deteriorating child.' },
      { id: 'abcde_e', domain: 'E — Exposure, Growth & Meds', label: 'Temp (°C), skin/rash, weight/MUAC, current meds/IV sites, caregiver concerns', why: 'Captures occult infection, drug reactions, and discharge barriers.' }
    ],
    investigations: {
      indicated: [
        { test: 'Targeted investigations driven by working diagnosis & clinical question', question: 'Confirm diagnosis, severity, or response to therapy.', indication: 'SA NDoH Paediatric Hospital Level STGs & EML (March 2026) — verify specific chapter in STG Explorer.' }
      ],
      avoidRoutine: [
        'Avoid untargeted daily "routine bloods" unless the result will change today’s management.'
      ]
    },
    escalationTriggers: [
      'Any ABCDE danger sign, SpO₂ <92%, shock, GCS drop, refractory pain/fever, or senior review flag.'
    ],
    dischargeCriteria: [
      'Clinically stable with normalising vitals, tolerating oral feeds/meds, afebrile, caregiver counselled, and follow-up/SA RtHB updated.'
    ],
    managementConsiderations: [
      'Reference-check required: Verify exact disease-specific chapter in SA NDoH Paediatric Hospital Level STGs & EML (March 2026) via the STG Explorer before prescribing.'
    ],
    references: [
      stgRef('Verify disease-specific chapter in SA NDoH Paediatric Hospital Level STGs & EML (Reference-check required)', 'Educational clinical interpretation')
    ],
    linkedTools: [
      { view: 'stg-eml', tab: '', label: 'SA STG & EML Explorer', requiredInputs: 'Condition search', units: 'guideline' },
      { view: 'dosing-calculator', tab: '', label: 'Dosing Calculator', requiredInputs: 'Weight (kg)', units: 'kg' },
      { view: 'fluids-dka', tab: '', label: 'Fluids Calculator', requiredInputs: 'Weight (kg)', units: 'kg' },
      { view: 'growth-bp', tab: 'vitals', label: 'Normal Vitals Curves', requiredInputs: 'Age, HR, RR', units: 'mo, /min' }
    ]
  };


  // ── v35.4: 11 Additional SA Paediatric Dynamic Conditions (Total: 23 + 6 Cardiac Lesions + General ABCDE Fallback) ──
  const EXTRA_CONDITIONS = [
    {
      id: 'palf',
      name: 'Paediatric Acute Liver Failure (PALF)',
      aliases: ['palf', 'acute liver failure', 'liver failure', 'fulminant hepatic', 'hepatic encephalopathy', 'alf'],
      baselineTier: 'RED',
      baselineRank: 96,
      baselineReason: 'Rapid deterioration risk: cerebral oedema, hypoglycaemia, coagulopathy, and sepsis. Early WDGMC transplant referral.',
      whatMattersToday: {
        keyRisks: 'INR ≥2.0 (uncorrected by Vit K), hepatic encephalopathy (HE) grade progression, hypoglycaemia, muthi/paracetamol/Hep A aetiology.',
        reviewPriorities: 'Daily INR/glucose/ammonia/lactate, HE grade, 80% fluid restriction, avoid routine FFP (masks INR) unless active bleeding, avoid Valproate.'
      },
      checklist: [
        { id: 'palf_he', domain: 'Neuro / HE', label: 'Hepatic encephalopathy grade (0–IV) & pupils/GCS documented', why: 'HE + INR ≥1.5 or INR ≥2.0 triggers urgent transplant call.' },
        { id: 'palf_hgt', domain: 'Glucose', label: 'Strict HGT monitoring (target 4–8 mmol/L; D10/D12.5 infusion if needed)', why: 'Loss of gluconeogenesis causes silent hypoglycaemia.' },
        { id: 'palf_bleed', domain: 'Coag / FFP', label: 'No routine FFP given unless active bleeding or invasive procedure', why: 'FFP masks INR trend used for King’s College / WDGMC listing.' },
        { id: 'palf_tox', domain: 'Aetiology / Toxin', label: 'Paracetamol/muthi/Hep A/autoimmune/metabolic screen reviewed', why: 'Early NAC & Aciclovir save lives.' }
      ],
      investigations: {
        indicated: [{ test: 'INR, FBC, U&E, LFTs, ammonia, lactate, blood gas, blood culture, Hep A/B, paracetamol level', question: 'Assess severity & reversible causes.', indication: 'SA STG Ch 2 Sec 2.3.9' }],
        avoidRoutine: ['Avoid routine FFP/plasma infusions solely to correct INR without active bleeding.']
      },
      escalationTriggers: ['INR ≥2.0 or ≥1.5 with HE → urgent WDGMC Liver Transplant contact', 'Any HE grade progression or rising ammonia/lactate', 'Refractory hypoglycaemia or active GI/CNS bleeding'],
      dischargeCriteria: ['INR normalising (<1.5 off Vit K)', 'HE fully resolved', 'Stable euglycaemia on oral diet', 'Aetiology identified (Hep A/toxins/muthi/metabolic)', 'Hepatology follow-up booked (or transferred to WDGMC)'],
      managementConsiderations: ['80% maintenance fluid restriction (avoid cerebral oedema); Vit K 5–10 mg IV, Pantoprazole 1 mg/kg q12h, Lactulose, consider NAC & Aciclovir.', 'AVOID Sodium Valproate, paracetamol, and hepatotoxins.'],
      references: [
        Object.assign(stgRef('SA STG Ch 2 Sec 2.3.9 — Liver failure, acute', 'Primary SA authority'), { sectionId: 'stg-2-3-9' })
      ],
      linkedTools: [
        { view: 'palf-guide', tab: '', label: 'PALF Guide', requiredInputs: 'Weight, INR, HE', units: 'kg, INR' },
        { view: 'stg-eml', tab: '', label: 'SA STG Explorer', requiredInputs: 'Sec 2.3.9', units: 'guideline' },
        { view: 'dosing-calculator', tab: '', label: 'Dosing Calculator', requiredInputs: 'Weight (kg)', units: 'kg' }
      ]
    },
    {
      id: 'aki-renal',
      name: 'AKI / Nephrotic / CKD (Renal)',
      aliases: ['aki', 'acute kidney injury', 'renal failure', 'nephrotic', 'nephrotic syndrome', 'ckd', 'chronic kidney disease', 'oliguric', 'anuria', 'hyperkalaemia'],
      baselineTier: 'RED',
      baselineRank: 92,
      baselineReason: 'Risk of hyperkalaemia, fluid overload/pulmonary oedema, hypertension, and nephrotoxin accumulation.',
      whatMattersToday: {
        keyRisks: 'SI Revised Schwartz eGFR (36.5 × Ht [cm] / SCr [µmol/L] — never US 0.413), KDIGO stage, K⁺ >5.5, BP >95th centile.',
        reviewPriorities: 'Strict I/O & daily weight, stop nephrotoxins, adjust renal doses, oliguric insensible allowance (20–30 mL/kg/d + output).'
      },
      checklist: [
        { id: 'ren_egfr', domain: 'Renal Function', label: 'SI Revised Schwartz eGFR (36.5 × Ht / SCr) & KDIGO stage documented', why: 'US 0.413 constant causes catastrophic ~88-fold error in SI units.' },
        { id: 'ren_vol', domain: 'Fluid / BP', label: 'Volume status, UOP (mL/kg/h), daily weight & BP centile checked', why: 'Guides insensible restriction vs diuretic vs cautious replacement.' },
        { id: 'ren_k', domain: 'Electrolytes', label: 'K⁺, acid-base, Ca²⁺/PO₄³⁻ reviewed; nephrotoxins stopped/adjusted', why: 'Hyperkalaemia is an immediate arrhythmic emergency.' }
,
        { id: 'ren_disch', domain: 'Discharge / RRT', label: 'Nephrotoxin stop, RRT/PD triggers & renal follow-up reviewed', why: 'Prevents progression to ESRD and drug toxicity.' }
      ],
      investigations: {
        indicated: [{ test: 'U&E, SCr (µmol/L), blood gas, Ca/Mg/PO4, urine dipstick & PCR, renal US', question: 'Stage AKI/CKD & detect obstruction/GN.', indication: 'SA STG Ch 6 Sec 6.3 / 6.4 / 6.5' }],
        avoidRoutine: ['Avoid routine IV contrast or NSAIDs/aminoglycosides without TDM.']
      },
      escalationTriggers: ['K⁺ >5.5–6.0 mmol/L or ECG changes', 'Refractory pulmonary oedema / severe HTN', 'Anuria >12h or uraemic encephalopathy (PD/RRT referral)'],
      dischargeCriteria: ['Improving/stable SCr & UOP', 'Normotensive (<95th BP centile)', 'Normal K⁺ & acid-base', 'Oedema controlled', 'Nephrotoxins stopped', 'Renal Clinic follow-up & urine dipstick diary given'],
      managementConsiderations: ['Oliguric AKI: insensible 20–30 mL/kg/d + measured output.', 'Nephrotic infection flare: omit MMF, NEVER abruptly stop Prednisone (adrenal crisis).'],
      references: [
        Object.assign(stgRef('SA STG Ch 6 Sec 6.4 — Acute kidney injury', 'Primary SA authority'), { sectionId: 'stg-6-4' }),
        Object.assign(stgRef('SA STG Ch 6 Sec 6.3 — Nephrotic syndrome', 'Subtype authority'), { sectionId: 'stg-6-3' }),
        Object.assign(stgRef('SA STG Ch 6 Sec 6.5 — Chronic kidney disease', 'Subtype authority'), { sectionId: 'stg-6-5' })
      ],
      linkedTools: [
        { view: 'fluids-dka', tab: '', label: 'Fluids Calculator', requiredInputs: 'Weight, UOP', units: 'kg, mL/kg/h' },
        { view: 'dosing-calculator', tab: '', label: 'Dosing Calculator', requiredInputs: 'Weight, eGFR', units: 'kg' },
        { view: 'growth-bp', tab: 'bp', label: 'BP Centiles', requiredInputs: 'Age, Height, BP', units: 'mmHg' }
      ]
    },
    {
      id: 'uti',
      name: 'Urinary Tract Infection (UTI)',
      aliases: ['uti', 'urinary tract infection', 'pyelonephritis', 'cystitis', 'urosepsis'],
      baselineTier: 'AMBER',
      baselineRank: 64,
      baselineReason: 'Potential urosepsis in infants <3m or toxic children; culture-guided de-escalation required.',
      whatMattersToday: {
        keyRisks: 'Bag urine cannot confirm UTI (high contamination). Empiric Amoxicillin/Co-trimoxazole fail due to SA E. coli resistance.',
        reviewPriorities: 'Confirm collection method (SPA/catheter/clean catch), check 48h culture & sensitivities, book renal US if <2y/atypical/recurrent.'
      },
      checklist: [
        { id: 'uti_spec', domain: 'Specimen', label: 'Valid urine specimen (SPA / catheter / clean catch — NOT bag)', why: 'Prevents misdiagnosis and unnecessary imaging/antibiotics.' },
        { id: 'uti_abx', domain: 'Antibiotic', label: 'Culture & sensitivity reviewed; IV→PO step-down planned', why: 'Avoid empiric Amoxicillin/Bactrim in SA.' },
        { id: 'uti_us', domain: 'Imaging', label: 'Renal/bladder US ordered if <2y, atypical, or recurrent UTI', why: 'Screens for CAKUT/VUR/obstruction.' }
,
        { id: 'uti_rec', domain: 'Recurrence / Counsel', label: 'Hygiene, constipation & fluid intake counselled; return signs given', why: 'Reduces recurrent febrile UTIs and renal scarring.' }
      ],
      investigations: {
        indicated: [{ test: 'Urine MCS (SPA/catheter/clean catch), U&E if toxic/young infant, renal US', question: 'Confirm pathogen & rule out anomaly.', indication: 'SA STG Ch 6 Sec 6.2' }],
        avoidRoutine: ['Do NOT confirm UTI on a urine bag sample.']
      },
      escalationTriggers: ['Age <3m, toxic/shock, persistent fever >48h (consider abscess/resistance)', 'Rising SCr or poor urine output'],
      dischargeCriteria: ['Afebrile ≥24h', 'Tolerating oral Cefalexin/Cefixime (de-escalated to culture sensitivity)', 'Hydrating well', 'Renal US booked if indicated'],
      managementConsiderations: ['Inpatient: IV Cefotaxime 100–150 mg/kg/d or Ceftriaxone 50–75 mg/kg/d (never Ceftriaxone ≤28d).', 'Outpatient/step-down: PO Cefalexin or Cefixime per sensitivity.'],
      references: [
        Object.assign(stgRef('SA STG Ch 6 Sec 6.2 — Urinary tract infection (UTI)', 'Primary SA authority'), { sectionId: 'stg-6-2' })
      ],
      linkedTools: [
        { view: 'dosing-calculator', tab: '', label: 'Dosing Calculator', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'stg-eml', tab: '', label: 'SA STG Explorer', requiredInputs: 'Sec 6.2', units: 'guideline' }
      ]
    },
    {
      id: 'measles',
      name: 'Measles',
      aliases: ['measles', 'rubeola', 'morbilli'],
      baselineTier: 'AMBER',
      baselineRank: 74,
      baselineReason: 'High-consequence Category 1 NMC outbreak pathogen; risk of pneumonia, croup, corneal ulceration, and encephalitis.',
      whatMattersToday: {
        keyRisks: 'Airborne spread (N95/isolation mandatory), Vitamin A deficiency blindness, secondary bacterial pneumonia.',
        reviewPriorities: 'Two-dose Vitamin A (Days 1 & 2, + Day 14 if eye signs), Category 1 NMC notification within 24h, contact PEP.'
      },
      checklist: [
        { id: 'msl_iso', domain: 'IPC / NMC', label: 'Airborne N95 isolation active & Category 1 NMC notified (<24h)', why: 'Mandatory public health response.' },
        { id: 'msl_vita', domain: 'Vitamin A', label: 'Age-based Vitamin A Day 1 & Day 2 given (+ Day 14 if eye signs)', why: 'Reduces measles mortality & blindness.' },
        { id: 'msl_comp', domain: 'Complications', label: 'Checked for pneumonia, croup/stridor, diarrhoea, corneal clouding', why: 'Main causes of inpatient mortality.' }
,
        { id: 'msl_pep', domain: 'Contacts / PEP', label: 'Household/ward contacts traced for MR vaccine (≤72h) or IVIG (≤6d)', why: 'Prevents secondary nosocomial/household outbreaks.' }
      ],
      investigations: {
        indicated: [{ test: 'Measles IgM serology + throat swab PCR (NICD)', question: 'Laboratory confirmation for NMC.', indication: 'SA STG Ch 8 Sec 8.10' }],
        avoidRoutine: ['Do not delay airborne isolation or Vitamin A while awaiting IgM.']
      },
      escalationTriggers: ['SpO₂ <92%, stridor at rest, severe dehydration, corneal clouding, or encephalopathy'],
      dischargeCriteria: ['≥4 days post-rash onset (or isolated safely at home)', 'Afebrile', 'SpO₂ ≥92% on RA', 'Both Vitamin A doses given', 'NMC submitted', 'EPI-SA catch-up planned'],
      managementConsiderations: ['Vitamin A: 50,000 IU (<6m), 100,000 IU (6–11m), 200,000 IU (≥12m) on Days 1 & 2.', 'Contacts: MR vaccine ≤72h or IVIG ≤6d if high risk.'],
      references: [
        Object.assign(stgRef('SA STG Ch 8 Sec 8.10 — Measles', 'Primary SA authority'), { sectionId: 'stg-8-10' })
      ],
      linkedTools: [
        { view: 'road-to-health', tab: '', label: 'Road to Health (EPI-SA)', requiredInputs: 'Age, Vaccines', units: 'mo' },
        { view: 'dosing-calculator', tab: '', label: 'Dosing Calculator', requiredInputs: 'Weight (kg)', units: 'kg' }
      ]
    },
    {
      id: 't1dm-non-dka',
      name: 'Type 1 Diabetes Mellitus (Non-DKA)',
      aliases: ['t1dm', 'type 1 diabetes', 'diabetes mellitus', 'new diabetes', 'iddm', 'dm1', 'hyperglycaemia'],
      baselineTier: 'AMBER',
      baselineRank: 66,
      baselineReason: 'Needs safe basal-bolus titration, hypo prevention, sick-day rules, and caregiver competence before discharge.',
      whatMattersToday: {
        keyRisks: 'Progression to DKA (always check ketones if BG >14 mmol/L or unwell) and severe iatrogenic hypoglycaemia.',
        reviewPriorities: 'TDD 0.5–1.0 U/kg/d (40–50% basal / 50–60% bolus), insulin injection & glucometer teach-back, sharps bin.'
      },
      checklist: [
        { id: 't1d_ket', domain: 'Ketones', label: 'Blood/urine ketones checked; DKA excluded (pH ≥7.3, HCO₃ ≥15)', why: 'Escalate immediately to DKA engine if ketones ≥3.0 + acidosis.' },
        { id: 't1d_tdd', domain: 'Regimen', label: 'TDD (U/kg/d) & basal/bolus split calculated for current weight', why: 'Avoid sliding-scale-only therapy.' },
        { id: 't1d_edu', domain: 'Education', label: 'Caregiver demonstrated injection, glucometer, hypo & sick-day rules', why: 'Mandatory safety gate before discharge.' }
,
        { id: 't1d_sup', domain: 'Supplies / Clinic', label: 'Insulin, glucometer strips, lancets, sharps bin & clinic date confirmed', why: 'Prevents early readmission in DKA.' }
      ],
      investigations: {
        indicated: [{ test: 'HGT profile, ketones, HbA1c, U&E, TSH/coeliac screen (new diagnosis)', question: 'Assess glycaemic control & exclude DKA.', indication: 'SA STG Ch 7 Sec 7.5.1' }],
        avoidRoutine: ['Avoid overnight frequent venepuncture when capillary HGT suffices.']
      },
      escalationTriggers: ['Ketones ≥3.0 mmol/L + pH <7.3 / HCO₃ <15 → switch to DKA engine', 'Severe hypoglycaemia (altered sensorium/seizure)'],
      dischargeCriteria: ['Stable HGTs (4–10 mmol/L) without severe hypos', 'Caregiver & child demonstrated insulin injection + glucometer + hypo rescue + sick-day rules', 'Insulin/strips/sharps bin dispensed', 'Diabetes Clinic booked'],
      managementConsiderations: ['Severe hypo IV rescue: 10% DW 2 mL/kg IV (SA STG Ch 7.6); mild/moderate conscious hypo: 15 g fast-acting oral carbs.', 'Always screen for intercurrent infection driving hyperglycaemia.'],
      references: [
        Object.assign(stgRef('SA STG Ch 7 Sec 7.5.1 — Type 1 diabetes mellitus', 'Primary SA authority'), { sectionId: 'stg-7-5-1' }),
        Object.assign(stgRef('SA STG Ch 7 Sec 7.5.2.3 — Hypoglycaemia in diabetics', 'Hypo rescue authority'), { sectionId: 'stg-7-5-2-3' })
      ],
      linkedTools: [
        { view: 'fluids-dka', tab: '', label: 'Fluids & DKA Engine', requiredInputs: 'Weight, HGT, pH', units: 'kg, mmol/L' },
        { view: 'dosing-calculator', tab: '', label: 'Dosing Calculator', requiredInputs: 'Weight (kg)', units: 'kg' }
      ]
    },
    {
      id: 'cerebral-palsy',
      name: 'Cerebral Palsy (CP — Acute / Review)',
      aliases: ['cerebral palsy', 'cp', 'gmfcs', 'status dystonicus', 'spasticity', 'dystonia'],
      baselineTier: 'AMBER',
      baselineRank: 62,
      baselineReason: 'High risk of silent aspiration, breakthrough seizures, status dystonicus, GORD/constipation, and malnutrition.',
      whatMattersToday: {
        keyRisks: 'Aspiration pneumonia, rhabdomyolysis in status dystonicus, safe swallow/NGT/PEG planning, caregiver burnout.',
        reviewPriorities: 'Treat acute trigger, audit Baclofen/AED/tone doses, engage Physio/OT/Speech/Dietitian, verify Care Dependency Grant (CDG).'
      },
      checklist: [
        { id: 'cp_trig', domain: 'Acute Trigger', label: 'Primary trigger identified (aspiration / seizure / dystonia / GI / FTT)', why: 'Avoid attributing deterioration to "just CP".' },
        { id: 'cp_swal', domain: 'Swallow / Nutrition', label: 'Swallow safety reviewed (Oral / NGT / PEG) + Dietitian/Speech input', why: 'Prevents recurrent aspiration and severe FTT.' },
        { id: 'cp_mdt', domain: 'MDT / Social', label: 'Tone/AED doses checked; CDG grant & Physio/OT follow-up reviewed', why: 'Supports long-term function and family resilience.' }
,
        { id: 'cp_gi', domain: 'GI / Comfort', label: 'Constipation, GORD, pain & skin pressure areas assessed', why: 'Common silent drivers of irritability and admission.' }
      ],
      investigations: {
        indicated: [{ test: 'Targeted to trigger: CXR if aspiration, CK if status dystonicus, U&E/AED levels if seizures', question: 'Confirm reversible acute pathology.', indication: 'SA STG Ch 13 Sec 13.13' }],
        avoidRoutine: ['Avoid routine repeat neuroimaging without new focal deficit/regression.']
      },
      escalationTriggers: ['Severe status dystonicus (CK rising/fever/airway risk)', 'SpO₂ <92% or aspiration shock', 'Refractory seizures'],
      dischargeCriteria: ['Acute trigger resolved', 'Safe feeding plan confirmed (Speech/Dietitian)', 'Tone/seizures controlled on oral/PEG meds', 'Care Dependency Grant (CDG) & MDT/neurodevelopment follow-up arranged'],
      managementConsiderations: ['Baclofen, Diazepam, Trihexyphenidyl & AEDs require weight-based review; consider PPI/laxatives for GORD & constipation.', 'Always assess caregiver coping and respite/CDG status.'],
      references: [
        Object.assign(stgRef('SA STG Ch 13 Sec 13.13 — Cerebral palsy (CP)', 'Primary SA authority'), { sectionId: 'stg-13-13' })
      ],
      linkedTools: [
        { view: 'dosing-calculator', tab: '', label: 'Dosing Calculator', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'growth-bp', tab: '', label: 'Growth & BP', requiredInputs: 'Weight, Height', units: 'kg, cm' }
      ]
    },
    {
      id: 'trisomy-21',
      name: 'Trisomy 21 (Down Syndrome)',
      aliases: ['trisomy 21', 'down syndrome', 'downs', 't21', 'avsd down'],
      baselineTier: 'AMBER',
      baselineRank: 60,
      baselineReason: 'High prevalence of AVSD/CHD, pulmonary hypertension, atlantoaxial instability, hypothyroidism, OSA, and TMD/AMKL.',
      whatMattersToday: {
        keyRisks: 'Airway caution (atlantoaxial instability during intubation), occult AVSD/Eisenmenger risk, untreated hypothyroidism.',
        reviewPriorities: 'Manage acute illness + audit baseline T21 screening (Echo <6w, TSH/fT4, FBC/TMD, red reflex, audiology, Down growth chart).'
      },
      checklist: [
        { id: 't21_echo', domain: 'Cardiac', label: 'Echo completed/booked (<6 weeks to exclude AVSD / CHD)', why: 'Late detection risks irreversible pulmonary HTN.' },
        { id: 't21_tsh', domain: 'Endocrine / Haem', label: 'Newborn/annual TSH+fT4 and FBC (TMD/AMKL screen) documented', why: 'High treatable comorbidity rate.' },
        { id: 't21_air', domain: 'Airway / Chart', label: 'Atlantoaxial caution noted if airway/theatre needed; Down chart plotted', why: 'Prevents cervical cord injury and misreading growth.' }
,
        { id: 't21_fam', domain: 'Counselling / RtHB', label: 'Parent support/genetic counselling, CDG & early intervention referrals reviewed', why: 'Empowers family and optimises developmental trajectory.' }
      ],
      investigations: {
        indicated: [{ test: 'Echo, TSH/fT4, FBC & smear (neonate), audiology/red reflex, acute illness workup', question: 'Complete core T21 surveillance.', indication: 'Tertiary / Educational Interpretation — Verify in SA STG Explorer' }],
        avoidRoutine: ['Do not use standard WHO chart alone without Down-specific centile interpretation.']
      },
      escalationTriggers: ['CCF/tachypnoea/poor feeding (occult AVSD)', 'OSA/desaturations', 'Hyperleukocytosis/cytopenias (TMD/leukaemia)'],
      dischargeCriteria: ['Acute illness resolved', 'Echo/TSH/audiology/red-reflex status documented', 'Plotted on Down-specific chart + SA RtHB', 'Genetic/parent support counselling & CDG/early intervention referrals done'],
      managementConsiderations: ['Tertiary / Educational Interpretation — no dedicated SA STG section; verify cardiac/endocrine components in SA STG Explorer.', 'Always maintain neutral neck alignment if intubation is required.'],
      references: [
        stgRef('Tertiary / Educational Interpretation — Verify in SA STG Explorer', 'Educational clinical interpretation')
      ],
      linkedTools: [
        { view: 'road-to-health', tab: '', label: 'Road to Health', requiredInputs: 'Age, Growth, Vaccines', units: 'mo, kg' },
        { view: 'growth-bp', tab: '', label: 'Growth & BP', requiredInputs: 'Weight, Height', units: 'kg, cm' }
      ]
    },
    {
      id: 'anaemia-ida',
      name: 'Anaemia & Iron Deficiency Anaemia (IDA)',
      aliases: ['anaemia', 'anemia', 'ida', 'iron deficiency', 'haemolytic anaemia', 'sickle cell', 'aplastic anaemia', 'low hb'],
      baselineTier: 'AMBER',
      baselineRank: 68,
      baselineReason: 'Risk of hypoxic CCF in severe anaemia, leukostasis if WCC >100, and dangerous iron overload in SAM stabilisation.',
      whatMattersToday: {
        keyRisks: 'SAM Hb <4 g/dL requires cautious 10 mL/kg PRBC slowly + Furosemide; NEVER give iron during SAM stabilisation.',
        reviewPriorities: 'Classify microcytic (IDA) vs haemolytic vs malignancy screen; calculate elemental iron 3–6 mg/kg/d PO + deworming + cow’s milk limit.'
      },
      checklist: [
        { id: 'an_hb', domain: 'Severity / WCC', label: 'Hb, MCV, reticulocytes & WCC reviewed (WCC >100 leukostasis check)', why: 'Transfusing with WCC >100 risks fatal leukostasis.' },
        { id: 'an_sam', domain: 'SAM Trap', label: 'SAM status verified — elemental iron WITHHELD in stabilisation phase', why: 'Free iron worsens infection & mortality in SAM.' },
        { id: 'an_tx', domain: 'Tx / Diet', label: 'PRBC threshold vs elemental iron (3–6 mg/kg/d) + deworming checked', why: 'Corrects root cause & avoids unnecessary transfusion.' }
,
        { id: 'an_diet', domain: 'Diet / Deworming', label: 'Cow’s milk <500 mL/d, Vit C pairing & deworming (≥1y) reviewed', why: 'Prevents relapse after iron course completes.' }
      ],
      investigations: {
        indicated: [{ test: 'FBC, peripheral smear, reticulocyte count, ferritin/iron studies (as indicated)', question: 'Differentiate IDA, haemolysis, and marrow failure.', indication: 'SA STG Ch 3 Sec 3.1 / 3.2 / 3.4' }],
        avoidRoutine: ['Avoid routine transfusion in stable asymptomatic IDA where oral iron works.']
      },
      escalationTriggers: ['Symptomatic Hb <7 g/dL (general) or <4 g/dL (SAM)', 'Tachycardia/CCF/hypoxia', 'WCC >100 ×10⁹/L or blasts on smear'],
      dischargeCriteria: ['Haemodynamically stable (post-transfusion Hb/obs checked if transfused)', 'Elemental iron dispensed with syringe teach-back', 'Dietary/deworming plan done', '2–4 week FBC/retic follow-up booked (continue iron 3 months after Hb normalises)'],
      managementConsiderations: ['Limit cow’s milk <500 mL/d and pair iron with Vitamin C.', 'General symptomatic <7 g/dL: PRBC 10–15 mL/kg over 3–4h. SAM <4 g/dL: cautious 10 mL/kg slowly + Furosemide 1 mg/kg.'],
      references: [
        Object.assign(stgRef('SA STG Ch 3 Sec 3.4 — Anaemia, iron deficiency', 'Primary SA authority'), { sectionId: 'stg-3-4' }),
        Object.assign(stgRef('SA STG Ch 3 Sec 3.2 — Anaemia, haemolytic', 'Subtype authority'), { sectionId: 'stg-3-2' }),
        Object.assign(stgRef('SA STG Ch 3 Sec 3.2.2 — Anaemia, sickle cell', 'Subtype authority'), { sectionId: 'stg-3-2-2' })
      ],
      linkedTools: [
        { view: 'dosing-calculator', tab: '', label: 'Dosing Calculator', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'stg-eml', tab: '', label: 'SA STG Explorer', requiredInputs: 'Sec 3.4', units: 'guideline' }
      ]
    },
    {
      id: 'kawasaki-disease',
      name: 'Kawasaki Disease',
      aliases: ['kawasaki', 'kawasaki disease', 'mucocutaneous lymph node', 'kd', 'incomplete kawasaki'],
      baselineTier: 'AMBER',
      baselineRank: 76,
      baselineReason: 'Delayed IVIG increases risk of coronary artery aneurysms; live vaccines (Measles/MMR) must be deferred 11 months post-IVIG.',
      whatMattersToday: {
        keyRisks: 'Coronary artery aneurysm formation, refractory fever >36h post-IVIG, missed incomplete Kawasaki in infants.',
        reviewPriorities: 'IVIG 2 g/kg over 10–12h + Aspirin dosing, baseline Echo, 2w & 6w Echo booking, 11-month live-vaccine deferral on RtHB.'
      },
      checklist: [
        { id: 'kd_crit', domain: 'Criteria', label: 'Fever ≥5d + clinical/incomplete criteria documented', why: 'Earlier treatment prevents coronary aneurysms.' },
        { id: 'kd_ivig', domain: 'IVIG / Aspirin', label: 'IVIG 2 g/kg (over 10–12h) & Aspirin tier (high vs low) verified', why: 'Step down to 3–5 mg/kg/d once afebrile ≥48h.' },
        { id: 'kd_echo', domain: 'Echo / RtHB', label: 'Baseline + 2w/6w Echo planned; 11-mo live-vaccine deferral noted', why: 'IVIG neutralises live Measles/MR vaccines.' }
,
        { id: 'kd_ref', domain: 'Refractory Check', label: 'Fever >36h post-IVIG excluded (2nd IVIG / steroid / Cardiology plan)', why: 'Reduces coronary aneurysm progression.' }
      ],
      investigations: {
        indicated: [{ test: 'FBC (platelets), CRP, ESR, Albumin, ALT, urine dipstick/microscopy, Echocardiogram', question: 'Confirm incomplete KD & coronary z-scores.', indication: 'SA STG Ch 12 Sec 12.3' }],
        avoidRoutine: ['Do NOT delay IVIG while waiting for baseline Echo.']
      },
      escalationTriggers: ['Persistent/recurrent fever >36h after completing IVIG (refractory KD → 2nd IVIG / Methylprednisolone + Cardiology)', 'Coronary aneurysm or shock (KDSS)'],
      dischargeCriteria: ['Afebrile ≥48h post-IVIG', 'Stepped down to low-dose Aspirin (3–5 mg/kg/d)', 'Baseline Echo done', '2-week & 6-week Echo booked', 'Live-vaccine deferral documented on RtHB'],
      managementConsiderations: ['Defer live vaccines (Measles/MR/MMR/varicella) for 11 months post-IVIG.', 'Avoid live flu vaccine while on Aspirin (Reye risk).'],
      references: [
        Object.assign(stgRef('SA STG Ch 12 Sec 12.3 — Kawasaki disease', 'Primary SA authority'), { sectionId: 'stg-12-3' })
      ],
      linkedTools: [
        { view: 'dosing-calculator', tab: '', label: 'Dosing Calculator', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'road-to-health', tab: '', label: 'Road to Health (RtHB Note)', requiredInputs: 'Vaccine deferral', units: 'date' }
      ]
    },
    {
      id: 'scan-social',
      name: 'Social Case / Child Protection (SCAN)',
      aliases: ['scan', 'nai', 'non-accidental injury', 'child abuse', 'sexual assault', 'neglect', 'abandonment', 'social case', 'form 22', 'j88'],
      baselineTier: 'RED',
      baselineRank: 95,
      baselineReason: 'Hard legal & child-safety lock: NEVER discharge until safe place, Form 22 (Sec 110), J88 (if assault), and PEP/DSD plan are complete.',
      whatMattersToday: {
        keyRisks: 'Re-injury/fatality if discharged to unsafe environment; missed SAECK/HIV PEP (<72h) windows; legal duty under Children’s Act Sec 110.',
        reviewPriorities: 'Safe placement check, TEN-4-FACESp / SCIRDUB bodygram, Form 22, J88, SAECK window, HIV/STI PEP, Social Worker/DSD/TCC.'
      },
      checklist: [
        { id: 'sc_safe', domain: 'Safety Lock', label: 'Safe home / Place of Safety court order confirmed by SW/DSD', why: 'HARD DISCHARGE BLOCKER — never discharge to unsafe care.' },
        { id: 'sc_f22', domain: 'Legal (Form 22)', label: 'Form 22 (Children’s Act Sec 110) completed & submitted', why: 'Mandatory reporting — omitting is a criminal offence.' },
        { id: 'sc_pep', domain: 'PEP / SAECK', label: 'SAECK windows, HIV PEP (<72h) & STI PEP/EC checked (if assault)', why: 'Time-critical forensic & medical prophylaxis.' },
        { id: 'sc_nai', domain: 'Forensic / Workup', label: 'SCIRDUB/TEN-4-FACESp bodygram; skeletal survey/CT/fundoscopy if <2y', why: 'Detects occult fractures & abusive head trauma.' }
      ],
      investigations: {
        indicated: [{ test: 'Skeletal survey (<2y NAI), CT head & fundoscopy (if AHT suspected), coag screen, HIV/Hep B/syphilis baseline', question: 'Document occult injury & PEP baseline.', indication: 'Tertiary / Educational Interpretation — Verify in SA STG Explorer' }],
        avoidRoutine: ['Avoid delaying Form 22 or safety hold for pending social investigation.']
      },
      escalationTriggers: ['Any imminent risk of harm or unsafe caregiver attempting removal (involve SAPS / hospital security / DSD immediately)', 'Assult <72h without HIV PEP started'],
      dischargeCriteria: ['Safe home / Place of Safety court order confirmed by Social Worker/DSD', 'Form 22 submitted (criminal offence to omit)', 'J88 completed if assault', 'Full 28-day HIV PEP + STI PEP + psychology/TCC follow-up arranged'],
      managementConsiderations: ['Tertiary / Educational Interpretation — no single SA STG chapter covers SA statutory SCAN law; follow Children’s Act Sec 110 & Thuthuzela Care Centre (TCC) protocol.', 'STI PEP: Ceftriaxone 125 mg (<45 kg) / 250 mg (≥45 kg) IM + Azithromycin 20 mg/kg (max 1 g) PO + Metronidazole.'],
      references: [
        stgRef('Tertiary / Educational Interpretation — Verify in SA STG Explorer', 'Educational / statutory child-protection guidance')
      ],
      linkedTools: [
        { view: 'dosing-calculator', tab: '', label: 'Dosing Calculator', requiredInputs: 'Weight (kg)', units: 'kg' },
        { view: 'stg-eml', tab: '', label: 'SA STG Explorer', requiredInputs: 'Search PEP / STI', units: 'guideline' }
      ]
    }
  ];

  // Append extra conditions safely (idempotent)
  EXTRA_CONDITIONS.forEach(ec => {
    if (!CONDITIONS.some(c => c.id === ec.id)) CONDITIONS.push(ec);
  });

  // Enrich heart-failure-chd aliases so all 6 cardiac lesions match seamlessly
  const cardiacCond = CONDITIONS.find(c => c.id === 'heart-failure-chd');
  if (cardiacCond) {
    const extraCardiacAliases = ['vsd', 'avsd', 'pda', 'tof', 'tet', 'tetralogy', 'fallot', 'tet spell', 'cyanotic', 'duct', 'duct-dependent', 'coa', 'hlhs', 'tga', 'pulmonary atresia', 'myocarditis', 'cardiomyopathy', 'rhd', 'arf', 'rheumatic fever', 'svt', 'vt', 'arrhythmia', 'dysrhythmia', 'l->r shunt'];
    cardiacCond.aliases = Array.from(new Set([...(cardiacCond.aliases || []), ...extraCardiacAliases]));
  }

  // Attach verified dynamicSchema metadata (subtypes, primary STG sectionId, variance badge, hard discharge lock)
  const DYNAMIC_SCHEMAS = {
    'pneumonia-lrti': {
      stgBadge: 'SA STG Ch 15 Sec 15.1.1', sectionId: 'stg-15-1-1',
      subtypes: [
        { id: 'cap', label: 'CAP (Uncomplicated)' },
        { id: 'severe', label: 'Severe Pneumonia' },
        { id: 'empyema', label: 'Suspected Empyema', sectionId: 'stg-15-2-1', stgBadge: 'SA STG Ch 15 Sec 15.2.1' },
        { id: 'pcp', label: 'HIV-Exposed / Suspected PCP', sectionId: 'stg-8-17', stgBadge: 'SA STG Ch 8 Sec 8.17' }
      ],
      fields: ['spo2', 'rr', 'temp', 'o2Mode', 'fio2', 'currentAbx', 'abxHours', 'hivStatus', 'asymmetry']
    },
    'bronchiolitis': {
      stgBadge: 'SA STG Ch 15 Sec 15.1.2', sectionId: 'stg-15-1-2',
      fields: ['spo2', 'rr', 'apnoeas', 'o2Mode', 'fio2', 'feedIntake', 'unnecessaryMeds']
    },
    'acute-asthma': {
      stgBadge: 'SA STG Ch 15 Sec 15.4.1', sectionId: 'stg-15-4-1',
      fields: ['spo2', 'rr', 'speechWob', 'o2Mode', 'sabaSpacing', 'ipratropium', 'steroidMode', 'mgso4Given', 'potassium']
    },
    'neonatal-jaundice': {
      stgBadge: 'SA STG Ch 19 Sec 19.2.1', sectionId: 'stg-19-2-1',
      fields: ['gaWks', 'pnaHours', 'tsb', 'priorTsb', 'conjPct', 'photoLevel', 'wtLossPct', 'bindSigns', 'paleStools']
    },
    'psbi-neonatal-sepsis': {
      stgBadge: 'SA STG Ch 19 Sec 19.5.2', sectionId: 'stg-19-5-2',
      subtypes: [
        { id: 'eos', label: 'Early-Onset (<72h)' },
        { id: 'los', label: 'Late-Onset (≥72h)' },
        { id: 'neo-meningitis', label: 'Suspected Neonatal Meningitis', sectionId: 'stg-19-5-1', stgBadge: 'SA STG Ch 19 Sec 19.5.1' }
      ],
      fields: ['gaWks', 'pnaHours', 'temp', 'hgt', 'crt', 'apnoeas', 'currentAbx', 'abxHours', 'cultureStatus']
    },
    'acute-diarrhoea-age': {
      stgBadge: 'SA STG Ch 2 Sec 2.2.4', sectionId: 'stg-2-2-4',
      fields: ['dehydration', 'samPresent', 'sodium', 'potassium', 'hgt', 'currentFluid', 'bloodyStool', 'zincGiven']
    },
    'sam': {
      stgBadge: 'SA STG Ch 2 Sec 2.4.1', sectionId: 'stg-2-4-1',
      varianceNote: 'CHBAH uses half-strength Hydrol when ReSoMal is out of stock (primary: SA STG ReSoMal).',
      fields: ['oedema', 'muac', 'hgt', 'temp', 'hb', 'samPhase', 'hydrationMode', 'hrRrRising', 'onIron', 'hivTbStatus']
    },
    'palf': {
      stgBadge: 'SA STG Ch 2 Sec 2.3.9', sectionId: 'stg-2-3-9',
      fields: ['inr', 'heGrade', 'hgt', 'fluidPct', 'activeBleeding', 'wdgmcContacted', 'currentMedsText']
    },
    'heart-failure-chd': {
      stgBadge: 'SA STG Ch 4 Sec 4.9', sectionId: 'stg-4-9',
      subtypes: [
        { id: 'lr-shunt', label: 'A. L→R Shunt / CCF (VSD/AVSD/PDA)', sectionId: 'stg-4-9', stgBadge: 'SA STG Ch 4 Sec 4.9' },
        { id: 'tof', label: 'B. Cyanotic CHD / TOF (Tet Spells)', sectionId: 'stg-4-2-2', stgBadge: 'SA STG Ch 4 Sec 4.2.2' },
        { id: 'duct-dep', label: 'C. Duct-Dependent Neonate', sectionId: 'stg-19-4-2', stgBadge: 'SA STG Ch 19 Sec 19.4.2' },
        { id: 'myocarditis', label: 'D. Acute Myocarditis / CMP', sectionId: 'stg-4-5', stgBadge: 'SA STG Ch 4 Sec 4.5' },
        { id: 'rhd', label: 'E. ARF / Rheumatic Heart Disease', sectionId: 'stg-4-4', stgBadge: 'SA STG Ch 4 Sec 4.4' },
        { id: 'svt', label: 'F. Arrhythmia (SVT / VT)', sectionId: 'stg-4-1', stgBadge: 'SA STG Ch 4 Sec 4.1' }
      ],
      fields: ['spo2', 'hr', 'rr', 'bp', 'hb', 'potassium', 'liverSpan', 'fluidPct', 'currentMedsText']
    },
    'aki-renal': {
      stgBadge: 'SA STG Ch 6 Sec 6.4', sectionId: 'stg-6-4',
      subtypes: [
        { id: 'aki', label: 'AKI (Oliguric / Non-Oliguric)', sectionId: 'stg-6-4', stgBadge: 'SA STG Ch 6 Sec 6.4' },
        { id: 'nephrotic', label: 'Nephrotic Syndrome', sectionId: 'stg-6-3', stgBadge: 'SA STG Ch 6 Sec 6.3' },
        { id: 'ckd', label: 'Chronic Kidney Disease (CKD)', sectionId: 'stg-6-5', stgBadge: 'SA STG Ch 6 Sec 6.5' }
      ],
      fields: ['scr', 'baselineScr', 'heightCm', 'uop', 'bp', 'potassium', 'albumin', 'volumeStatus', 'currentMedsText']
    },
    'uti': {
      stgBadge: 'SA STG Ch 6 Sec 6.2', sectionId: 'stg-6-2',
      fields: ['specimenMethod', 'temp', 'toxicVomiting', 'currentAbx', 'abxHours', 'cultureStatus']
    },
    'measles': {
      stgBadge: 'SA STG Ch 8 Sec 8.10', sectionId: 'stg-8-10',
      fields: ['rashDay', 'spo2', 'rr', 'stridor', 'eyeSigns', 'vitADoses', 'nmcDone']
    },
    'tb-hiv-complication': {
      stgBadge: 'SA STG Ch 9 Sec 9.2', sectionId: 'stg-9-2',
      fields: ['hivStatus', 'tbRegimen', 'onDtg', 'altVal', 'currentMedsText', 'nmcDone']
    },
    'meningitis': {
      stgBadge: 'SA STG Ch 8 Sec 8.11', sectionId: 'stg-8-11',
      subtypes: [
        { id: 'bacterial', label: 'Acute Bacterial Meningitis', sectionId: 'stg-8-11', stgBadge: 'SA STG Ch 8 Sec 8.11' },
        { id: 'tbm', label: 'Tuberculous Meningitis (TBM)', sectionId: 'stg-10-4', stgBadge: 'SA STG Ch 10 Sec 10.4' }
      ],
      fields: ['gcs', 'temp', 'sodium', 'hgt', 'currentAbx', 'abxHours', 'cultureStatus']
    },
    'dka': {
      stgBadge: 'SA STG Ch 7 Sec 7.5.2.2', sectionId: 'stg-7-5-2-2',
      varianceNote: 'SA STG hypoglycaemia: 2 mL/kg 10% DW vs APLS 3 mL/kg; cerebral oedema: 3% or 5% hypertonic saline per unit stock.',
      fields: ['hgt', 'sodium', 'potassium', 'ph', 'ketones', 'gcs', 'currentFluid']
    },
    't1dm-non-dka': {
      stgBadge: 'SA STG Ch 7 Sec 7.5.1', sectionId: 'stg-7-5-1',
      fields: ['hgt', 'ketones', 'tddPerKg', 'hypoEpisodes', 'illnessPresent']
    },
    'seizures-status-epilepticus': {
      stgBadge: 'SA STG Ch 13 Sec 13.2.1', sectionId: 'stg-13-2-1',
      varianceNote: 'Verify 2nd-line AED stock (Phenytoin vs Levetiracetam/Phenobarbitone) in pharmacy.',
      fields: ['gcs', 'hgt', 'temp', 'benzoCount', 'currentMedsText', 'hivTbStatus']
    },
    'cerebral-palsy': {
      stgBadge: 'SA STG Ch 13 Sec 13.13', sectionId: 'stg-13-13',
      fields: ['gmfcs', 'cpTrigger', 'swallowSafety', 'cdgActive', 'currentMedsText']
    },
    'trisomy-21': {
      stgBadge: 'Tertiary / Educational Interpretation — Verify in SA STG Explorer', sectionId: null,
      fields: ['t21Reason', 'echoDone', 'tshDone', 'fbcDone', 'spo2']
    },
    'anaemia-ida': {
      stgBadge: 'SA STG Ch 3 Sec 3.4', sectionId: 'stg-3-4',
      subtypes: [
        { id: 'ida', label: 'Iron Deficiency Anaemia (IDA)', sectionId: 'stg-3-4', stgBadge: 'SA STG Ch 3 Sec 3.4' },
        { id: 'acute-haem', label: 'Acute Severe / Haemolytic', sectionId: 'stg-3-2', stgBadge: 'SA STG Ch 3 Sec 3.2' },
        { id: 'sickle-malig', label: 'Sickle Cell / Aplastic / Screen', sectionId: 'stg-3-2-2', stgBadge: 'SA STG Ch 3 Sec 3.2.2' }
      ],
      fields: ['hb', 'mcv', 'wcc', 'anaemiaSymptoms', 'samPresent', 'ironDose', 'cowsMilk']
    },
    'kawasaki-disease': {
      stgBadge: 'SA STG Ch 12 Sec 12.3', sectionId: 'stg-12-3',
      fields: ['feverDays', 'kdCriteria', 'ivigStatus', 'aspirinMode', 'echoDone']
    },
    'scan-social': {
      stgBadge: 'Tertiary / Educational Interpretation — Verify in SA STG Explorer', sectionId: null,
      hardDischargeLock: true,
      subtypes: [
        { id: 'nai', label: 'Physical Abuse / NAI' },
        { id: 'sexual', label: 'Sexual Assault (SAECK / PEP)' },
        { id: 'neglect', label: 'Severe Neglect / Abandonment' },
        { id: 'social', label: 'Social / Caregiver Vulnerability' }
      ],
      fields: ['safePlaceConfirmed', 'hoursSinceAssault', 'hivPepStarted', 'form22Done', 'j88Done', 'swInvolved']
    },
    'burns': {
      stgBadge: 'SA STG Ch 1 Sec 1.2.1', sectionId: 'stg-1-2-1',
      varianceNote: 'SA STG Parkland: 4 mL × kg × %TBSA vs Mersey/some units 3 mL/kg/%.',
      fields: ['tbsaPct', 'hoursSinceBurn', 'uop', 'bp', 'form22Done', 'currentMedsText']
    }
  };

  CONDITIONS.forEach(c => {
    if (DYNAMIC_SCHEMAS[c.id]) {
      c.dynamicSchema = DYNAMIC_SCHEMAS[c.id];
    }
    if (c.whatMattersToday && !c.whatMattersToday.mainProblem) {
      c.whatMattersToday = {
        mainProblem: c.baselineReason || c.name,
        severityIndicators: c.whatMattersToday.keyRisks || (c.escalationTriggers || []).join(' '),
        activeRisks: c.whatMattersToday.keyRisks || c.baselineReason || '',
        improvementVsDeterioration: c.whatMattersToday.reviewPriorities || (c.dischargeCriteria || []).join('; ')
      };
    }
  });
  GENERAL_ABCDE_TEMPLATE.dynamicSchema = {
    stgBadge: 'Tertiary / Educational Interpretation — Verify in SA STG Explorer',
    sectionId: null,
    subtypes: [
      { id: 'respiratory', label: 'Respiratory' },
      { id: 'cardiovascular', label: 'Cardiovascular' },
      { id: 'neurology', label: 'Neurology' },
      { id: 'renal', label: 'Renal / Fluids' },
      { id: 'infection', label: 'Infection' },
      { id: 'gi-liver', label: 'GI / Liver' },
      { id: 'neonatal', label: 'Neonatal' },
      { id: 'social', label: 'Social' }
    ],
    fields: ['spo2', 'rr', 'hr', 'temp', 'hgt', 'crt', 'gcs', 'bp', 'currentMedsText']
  };

  function matchCondition(diagnosisText) {
    const q = String(diagnosisText || '').trim().toLowerCase();
    if (!q) return null;
    for (const c of CONDITIONS) {
      if (c.name.toLowerCase() === q || c.id === q) return c;
    }
    for (const c of CONDITIONS) {
      if ((c.aliases || []).some(a => {
        const al = String(a || '').toLowerCase();
        if (!al) return false;
        if (al.length <= 3) {
          return new RegExp('(^|[^a-z0-9])' + al.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)', 'i').test(q);
        }
        return q.includes(al) || (q.length >= 4 && al.includes(q));
      })) return c;
      if (q.includes(c.name.toLowerCase())) return c;
    }
    return GENERAL_ABCDE_TEMPLATE;
  }

  const safetyRules = {
    units: 'SA Clinical SI (mmol/L, µmol/L, g/dL, kPa/mmHg, kg, °C)',
    weightBoundsKg: { min: 0.4, max: 130, noSilentDefault: true },
    popiaSafe: true,
    zeroInventionNotes: true
  };

  window.HUB_ROUNDING_CONDITIONS = {
    STG_META,
    safetyRules,
    RED_FLAG_CHIPS,
    CONDITIONS,
    GENERAL_ABCDE_TEMPLATE,
    matchCondition
  };
})();
