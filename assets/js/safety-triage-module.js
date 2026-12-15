/* ==========================================================================
   Mayat Study Hub v26.0 — Dynamic Ward-Round Safety Radar & 5-Bed Triage Sorter
   (window.SAFETY_TRIAGE_MODULE)
   - Embedded inside "Approaching a Patient" (bedside-manual) & standalone route
   - Mode 1: "Spot the Fatal Order" (30s countdown, shuffled Ward/NICU/PICU)
   - Mode 2: "5-Bed Emergency Triage Sorter" (45s countdown, tap-to-rank 0/5/15/30/60 min)
   ========================================================================== */
(function () {
  'use strict';

  const FATAL_ORDER_SCENARIOS = [
    {
      id: 'fo_palf',
      unit: 'Ward / High Care',
      title: 'Paediatric Acute Liver Failure (PALF) — 4 yr, INR 3.4, ALT 2,400 U/L, alert',
      orders: [
        { id: 'a', text: 'IV Dextrose 10% + 0.45% NaCl maintenance (target glucose 4–8 mmol/L)', fatal: false, why: 'Correct: PALF patients have depleted hepatic glycogen and require continuous dextrose-containing isotonic/half-isotonic fluid with close glucose checks.' },
        { id: 'b', text: 'Vitamin K₁ 5 mg IM stat + routine FFP 15 mL/kg 6-hourly to normalise INR', fatal: true, why: 'FATAL TRAP (2 errors): Never give IM injections in coagulopathic PALF (retroperitoneal/muscle haematoma — give IV slow). Never give routine FFP without active bleeding or invasive procedure: it masks INR, the single most important prognostic marker for transplant/collapse, and risks fluid overload/TRALI.' },
        { id: 'c', text: 'Start SA 20-hour 2-bag IV N-acetylcysteine (NAC) protocol', fatal: false, why: 'Correct: SA STG 2.3.9 recommends IV NAC early in PALF (paracetamol and non-paracetamol) via the 2-bag 20h regimen.' },
        { id: 'd', text: 'Strict fluid restriction to 2/3 maintenance + lactulose PO/NGT', fatal: false, why: 'Appropriate neuroprotective/ascites-sparing fluid balance and encephalopathy prophylaxis.' },
        { id: 'e', text: 'Regular 4-hourly Paracetamol 15 mg/kg PO for fever 38.4°C', fatal: true, why: 'FATAL ERROR: Paracetamol is strictly contraindicated in PALF — it depletes glutathione and worsens hepatocyte necrosis. Use physical cooling/treat sepsis.' }
      ]
    },
    {
      id: 'fo_sam',
      unit: 'Paediatric Ward',
      title: 'Severe Acute Malnutrition (SAM) — 14 mo, 6.2 kg, bipedal oedema, diarrhoea, lethargic',
      orders: [
        { id: 'a', text: '0.9% NaCl 20 mL/kg IV bolus over 15 min, repeat ×2 if still tachycardic', fatal: true, why: 'FATAL ERROR: Rapid 20 mL/kg isotonic boluses in SAM precipitate fatal pulmonary oedema and high-output cardiac failure (reductive adaptation of myocardium). Give IV fluids ONLY for true shock (15 mL/kg over 1 hour of Half-Darrow’s/5% Dextrose or Ringer’s-Dextrose, reassess closely).' },
        { id: 'b', text: 'ReSoMal 5 mL/kg every 30 min for 2 hours PO/NGT (not standard ORS)', fatal: false, why: 'Correct: Low-sodium, high-potassium ReSoMal prevents Na⁺ overload and corrects K⁺ depletion in SAM.' },
        { id: 'c', text: 'IV Ampicillin 50 mg/kg 6-hourly + IV Gentamicin 7.5 mg/kg daily', fatal: false, why: 'Correct: WHO/SA STG universal empiric sepsis cover for complicated SAM even without fever.' },
        { id: 'd', text: 'Furosemide 1 mg/kg IV stat for bipedal oedema', fatal: true, why: 'FATAL ERROR: Nutritional oedema (kwashiorkor) is NOT fluid overload — these children are intravascularly depleted. Diuretics worsen hypovolaemia and cause sudden death.' },
        { id: 'e', text: 'Check HGT stat; if < 3.0 mmol/L give 5 mL/kg 10% Dextrose IV/NGT & start F-75', fatal: false, why: 'Correct: Hypoglycaemia threshold in SAM is < 3.0 mmol/L and F-75 (not F-100) is used initially.' }
      ]
    },
    {
      id: 'fo_hyperleuk',
      unit: 'PICU / Oncology',
      title: 'New T-ALL with Hyperleukocytosis — 7 yr, WCC 380 × 10⁹/L, Hb 5.8 g/dL, tachypnoeic',
      orders: [
        { id: 'a', text: 'Hyperhydration 3,000 mL/m²/day IV (potassium-free) + Rasburicase/Allopurinol', fatal: false, why: 'Correct: Prevents tumour lysis syndrome (TLS) nephropathy; potassium must be omitted from initial IV fluids.' },
        { id: 'b', text: 'Transfuse Packed Red Cells 15 mL/kg stat for Hb 5.8 g/dL', fatal: true, why: 'FATAL ERROR: Packed red cell transfusion acutely increases whole-blood viscosity in hyperleukocytosis (WCC > 100 × 10⁹/L), triggering catastrophic leukostasis (stroke, pulmonary leukostasis, death). Defer RBCs until WCC is cytoreduced unless haemodynamically collapsing, and then give tiny aliquots (5 mL/kg) with exchange/leukapheresis.' },
        { id: 'c', text: 'Platelet transfusion if platelets < 20 × 10⁹/L or bleeding', fatal: false, why: 'Correct: Platelets do not significantly raise blood viscosity and protect against CNS haemorrhage.' },
        { id: 'd', text: 'IV Sodium Bicarbonate infusion to keep urine pH > 7.5', fatal: true, why: 'DANGEROUS ORDER: Routine urine alkalinisation precipitates calcium-phosphate crystals in renal tubules during TLS and reduces xanthine solubility. Neutral hyperhydration + Rasburicase is preferred.' },
        { id: 'e', text: 'Urgent U&E, Ca²⁺, PO₄³⁻, uric acid, LDH 6-hourly + oncology consult', fatal: false, why: 'Correct: Essential Cairo-Bishop TLS monitoring.' }
      ]
    },
    {
      id: 'fo_dka',
      unit: 'High Care / PICU',
      title: 'Severe DKA — 9 yr, 28 kg, pH 6.96, HCO₃⁻ 4.2, Glucose 31 mmol/L, K⁺ 3.1 mmol/L, GCS 13',
      orders: [
        { id: 'a', text: '0.9% NaCl 10 mL/kg over 1 hour (avoid repeated large boluses)', fatal: false, why: 'Correct: ISPAD/SA STG cautious resuscitation prevents cerebral oedema.' },
        { id: 'b', text: 'IV Insulin bolus 0.1 U/kg stat followed by 0.1 U/kg/h infusion immediately', fatal: true, why: 'FATAL ERROR (2 traps): Never give an IV insulin bolus in paediatric DKA (sharp osmolality drop → cerebral oedema). Furthermore, K⁺ is 3.1 mmol/L (< 3.5 mmol/L): starting insulin BEFORE potassium replacement causes fatal hypokalaemic cardiac arrest.' },
        { id: 'c', text: 'Sodium Bicarbonate 1 mmol/kg IV push for pH 6.96', fatal: true, why: 'FATAL ERROR: Bicarbonate in paediatric DKA worsens paradoxical CNS acidosis, causes hypokalaemia, and strongly increases cerebral oedema risk. Reserve only for life-threatening hyperkalaemia or refractory shock with pH < 6.9 after consultant review.' },
        { id: 'd', text: 'Replace K⁺ first (40 mmol/L KCl in IV fluid) before starting insulin', fatal: false, why: 'Correct: Hold insulin until K⁺ ≥ 3.5 mmol/L and urine output is confirmed.' },
        { id: 'e', text: 'Hourly neuro obs, HGT, and 2–4 hourly VBG + U&E', fatal: false, why: 'Correct: Early detection of cerebral oedema and electrolyte shifts.' }
      ]
    },
    {
      id: 'fo_nicu_chd',
      unit: 'NICU',
      title: 'Suspected Duct-Dependent CHD (HLHS/CoA) — Day 3 neonate, 3.2 kg, grey, SpO₂ 68%, lactate 9.4',
      orders: [
        { id: 'a', text: 'Start PGE₁ (Prostaglandin E₁ / Alprostadil) 50 nanograms/kg/min IV infusion', fatal: false, why: 'Correct: Reopens the ductus arteriosus to restore systemic/pulmonary perfusion.' },
        { id: 'b', text: 'High-flow 100% O₂ via headbox/mask to force SpO₂ > 98%', fatal: true, why: 'FATAL ERROR: Hyperoxia (100% O₂) constricts the ductus arteriosus AND drops pulmonary vascular resistance (PVR), causing pulmonary overcirculation and systemic/coronary steal. Target SpO₂ 75–85% in single-ventricle/duct-dependent lesions.' },
        { id: 'c', text: 'Have intubation & caffeine/apnoea plan ready before/during PGE₁ start', fatal: false, why: 'Correct: PGE₁ causes dose-dependent apnoea, hypotension, and fever.' },
        { id: 'd', text: 'Insert umbilical venous catheter in emergency + stop PGE₁ once SpO₂ reaches 82%', fatal: true, why: 'FATAL ERROR: Stopping PGE₁ causes the ductus to re-close rapidly, leading to sudden cardiovascular collapse. Continue PGE₁ until definitive cardiology/surgical intervention.' },
        { id: 'e', text: 'Pre- & post-ductal SpO₂, 4-limb BP, echo & paed cardiology referral', fatal: false, why: 'Correct: Essential confirmation of differential cyanosis / coarctation gradient.' }
      ]
    },
    {
      id: 'fo_nicu_hie',
      unit: 'NICU',
      title: 'Term Neonate with HIE (Thompson Score 13/22 — Moderate HIE) — 2 hours old, 3.4 kg, active seizures, cord pH 6.91',
      orders: [
        { id: 'a', text: 'Start Therapeutic Hypothermia (33.5°C target core temp) within 6 hours', fatal: false, why: 'Correct: Proven neuroprotection for moderate-to-severe HIE.' },
        { id: 'b', text: 'Phenobarbitone 20 mg/kg IV loading over 20 min for clinical seizures', fatal: false, why: 'Correct: First-line neonatal anticonvulsant.' },
        { id: 'c', text: 'Place under full radiant warmer at 37.5°C and give 150 mL/kg/day IV fluids', fatal: true, why: 'FATAL ERROR (2 traps): Hyperthermia (> 37°C) catastrophically worsens hypoxic-ischaemic brain injury (passive cooling / controlled cooling to 33.5°C is required). Also, HIE babies have SIADH/ATN — fluids must be restricted (40–60 mL/kg/day), NOT 150 mL/kg/day.' },
        { id: 'd', text: 'Check HGT & Ca²⁺ stat; treat hypoglycaemia promptly', fatal: false, why: 'Correct: Hypoglycaemia compounds excitotoxic brain injury.' },
        { id: 'e', text: 'Maintain permissive mild hypercapnia (pCO₂ 8–10 kPa) to vasodilate brain', fatal: true, why: 'DANGEROUS ORDER: Severe hypercapnia causes cerebral hyperaemia/reperfusion haemorrhage, while hypocapnia (pCO₂ < 4.5 kPa) causes ischaemic vasoconstriction. Target normocapnia (pCO₂ 5.0–6.5 kPa).' }
      ]
    },
    {
      id: 'fo_picu_icp',
      unit: 'PICU',
      title: 'TB Meningitis Stage II/III with Raised ICP — 3 yr, GCS 9, bradycardic 58/min, BP 124/82',
      orders: [
        { id: 'a', text: 'Immediate Lumbar Puncture on admission to confirm CSF Xpert & protein', fatal: true, why: 'FATAL ERROR: Cushing’s triad (bradycardia + hypertension) + GCS 9 indicates critically raised ICP / impending herniation. LP is strictly contraindicated before neuroimaging/ICP stabilisation — risk of fatal coning.' },
        { id: 'b', text: '3% Hypertonic Saline 3–5 mL/kg IV over 15 min + head-up 30° midline', fatal: false, why: 'Correct: Osmotherapy + venous drainage positioning lowers ICP safely.' },
        { id: 'c', text: '0.45% NaCl + 5% Dextrose at 120% maintenance to ensure renal perfusion', fatal: true, why: 'FATAL ERROR: Hypotonic fluid + excess volume worsens cerebral oedema and hyponatraemia (CSW/SIADH in TBM). Use isotonic fluid with careful Na⁺ monitoring.' },
        { id: 'd', text: 'Start RHZE (high-dose TBM regimen) + Dexamethasone IV + urgent CT Brain', fatal: false, why: 'Correct: Early ATT + corticosteroids reduce mortality/neurological sequelae in TBM.' },
        { id: 'e', text: 'Prepare for controlled RSI intubation (normocapnia pCO₂ 4.5–5.0 kPa)', fatal: false, why: 'Correct: Airway protection at GCS ≤ 8/9 and avoiding hypercapnic ICP spikes.' }
      ]
    },
    {
      id: 'fo_picu_mito',
      unit: 'PICU / Neurology',
      title: 'Refractory Status Epilepticus in Infant — 11 mo, hypotonia, lactate 6.8, sibling died of liver failure',
      orders: [
        { id: 'a', text: 'IV Midazolam 0.15 mg/kg + Levetiracetam 40 mg/kg IV loading', fatal: false, why: 'Correct: Safe, mitochondrial-sparing second-line AED.' },
        { id: 'b', text: 'IV Sodium Valproate 40 mg/kg loading for refractory seizures', fatal: true, why: 'FATAL ERROR: Sibling liver failure + hypotonia + elevated lactate strongly suggests POLG / mitochondrial disorder. Valproate triggers fulminant fatal hepatotoxicity and hyperammonaemic coma in mitochondrial disease.' },
        { id: 'c', text: 'Check blood glucose, ammonia, lactate, acylcarnitine, urine organic acids', fatal: false, why: 'Correct: Essential metabolic workup before/alongside AEDs.' },
        { id: 'd', text: 'Add Ringer’s Lactate 20 mL/kg ×3 for lactate 6.8 mmol/L', fatal: true, why: 'DANGEROUS ORDER: Elevated lactate here is primary mitochondrial lactic acidosis (not hypovolaemic shock) — Ringer’s contains exogenous lactate and excess boluses risk overload without fixing pyruvate metabolism.' },
        { id: 'e', text: 'Ensure airway/ventilation + empiric Pyridoxine trial if < 2 yr refractory', fatal: false, why: 'Correct: Pyridoxine-dependent epilepsy must always be considered in refractory infantile seizures.' }
      ]
    }
  ];

  const TRIAGE_SCENARIOS = [
    {
      id: 'tr_resus1',
      unit: 'Paediatric Resus Bay (5 Simultaneous Arrivals)',
      title: 'Five sick children hit the unit at once — rank your order of immediate assessment (1st = 0 min → 5th = 60 min)',
      beds: [
        {
          id: 'b_stridor',
          bedLabel: 'Bed A',
          patient: '2 yr — Inspiratory stridor at rest, tripod posture, drooling, SpO₂ 88% in air, silent chest pockets',
          idealRank: 1,
          timeTag: '0 min (IMMEDIATE)',
          why: '1st (0 min): Imminent complete upper airway obstruction (croup/epiglottitis/FB). Airway loss kills in minutes — keep child calm with caregiver, nebulised adrenaline + dexamethasone/ENT-anaesthetics standby.'
        },
        {
          id: 'b_hypo_neo',
          bedLabel: 'Bed B',
          patient: '4-day Neonate — Temp 35.4°C, lethargic, mottled, CRT 4s, HGT 1.8 mmol/L',
          idealRank: 2,
          timeTag: '5 min (URGENT)',
          why: '2nd (5 min): Hypothermic, hypoglycaemic septic neonate decompensates into apnoea/bradycardic arrest rapidly. Immediate 10% Dextrose 2 mL/kg IV, radiant warmer, and empiric Ampicillin + Gentamicin.'
        },
        {
          id: 'b_mass',
          bedLabel: 'Bed C',
          patient: '11 yr — Anterior mediastinal mass on CXR, orthopnoea, facial plethora, wheeze (SpO₂ 92%)',
          idealRank: 3,
          timeTag: '10–15 min (HIGH RISK)',
          why: '3rd (15 min): Critical airway/SVC compression (T-ALL/lymphoma). Keep sitting upright — NEVER lay flat or sedate/paralyse outside theatre/PICU; urgent oncology/steroids only after discussion.'
        },
        {
          id: 'b_dka',
          bedLabel: 'Bed D',
          patient: '8 yr — Known T1DM, Kussmaul breathing, VBG pH 7.08, Glucose 28 mmol/L, alert (GCS 15)',
          idealRank: 4,
          timeTag: '20–30 min',
          why: '4th (30 min): Severe DKA but currently alert with intact airway/breathing. Needs immediate nurse-led 0.9% NaCl 10 mL/kg over 1 h + VBG/U&E while you secure Bed A–C.'
        },
        {
          id: 'b_scd',
          bedLabel: 'Bed E',
          patient: '6 yr — Sickle Cell Disease, pleuritic chest pain, temp 38.2°C, SpO₂ 94%, alert & talking',
          idealRank: 5,
          timeTag: '30–45 min',
          why: '5th (45 min): Acute chest syndrome risk — needs O₂, analgesia, CXR, and Ceftriaxone + Macrolide promptly, but currently haemodynamically stable with SpO₂ 94% and clear airway.'
        }
      ]
    },
    {
      id: 'tr_nicu',
      unit: 'NICU Crisis Shift (5 Deteriorating Babies)',
      title: 'Five NICU babies alarm simultaneously — rank who you touch first (0 min) to last',
      beds: [
        {
          id: 'n_pneumo',
          bedLabel: 'Incubator 1',
          patient: '32-wk preterm on Bubble CPAP — Sudden SpO₂ 54%, HR 62/min, absent breath sounds right, shifted apex',
          idealRank: 1,
          timeTag: '0 min (IMMEDIATE)',
          why: '1st (0 min): Tension pneumothorax with obstructive shock and impending cardiac arrest. Immediate transillumination/needle thoracocentesis (2nd ICS MCL) saves life in seconds.'
        },
        {
          id: 'n_apnoea',
          bedLabel: 'Incubator 2',
          patient: '28-wk preterm (950 g) — Prolonged apnoea > 25s, HR 78/min, not responding to tactile stimulation',
          idealRank: 2,
          timeTag: '2–5 min (URGENT)',
          why: '2nd (5 min): Hypoxic bradycardia from central/sepsis apnoea. Immediate bag-mask PPV + caffeine/sepsis check before arrest.'
        },
        {
          id: 'n_bilious',
          bedLabel: 'Incubator 3',
          patient: 'Term Day 2 — Bright green bilious vomiting ×3, firm tender abdomen, HR 178/min',
          idealRank: 3,
          timeTag: '15 min (SURGICAL EMERGENCY)',
          why: '3rd (15 min): Malrotation with midgut volvulus until proven otherwise — ischaemic bowel necrosis occurs in hours. NPO, NGT free drainage, IV fluids, urgent paediatric surgery.'
        },
        {
          id: 'n_nec',
          bedLabel: 'Incubator 4',
          patient: '30-wk preterm — Abdominal distension, bloody stool, AXR pneumatosis, stable BP & SpO₂ 93%',
          idealRank: 4,
          timeTag: '20–30 min',
          why: '4th (30 min): Confirmed NEC Bell Stage II. Needs NPO, NGT, triple antibiotics (Amp + Gent + Metronidazole), and serial AXRs, but currently haemodynamically compensated.'
        },
        {
          id: 'n_bili',
          bedLabel: 'Incubator 5',
          patient: 'Term Day 4 — TSB 310 µmol/L (phototherapy threshold 290), feeding well, normal tone',
          idealRank: 5,
          timeTag: '45–60 min',
          why: '5th (60 min): Needs intensive phototherapy & hydration, but well below exchange threshold and neurologically intact.'
        }
      ]
    },
    {
      id: 'tr_picu',
      unit: 'PICU Night Call (All 5 Are Critically Ill)',
      title: 'Every child in PICU is sick — prioritise the highest immediate threat to life',
      beds: [
        {
          id: 'p_ett',
          bedLabel: 'PICU Bed 1',
          patient: '4 yr ventilated bronchiolitis — Sudden peak pressure alarm 42 cmH₂O, SpO₂ dropping 94% → 72%, no chest rise',
          idealRank: 1,
          timeTag: '0 min (DOPES STAT)',
          why: '1st (0 min): Acute ETT obstruction/displacement/pneumothorax on a ventilator causes hypoxic arrest in < 2 minutes. Disconnect, bag with 100% O₂, run DOPES immediately.'
        },
        {
          id: 'p_icp',
          bedLabel: 'PICU Bed 2',
          patient: '6 yr TBI — Unequal dilated right pupil (6 mm), HR dropped 110 → 52/min, BP 138/90',
          idealRank: 2,
          timeTag: '3–5 min (HERNIATION)',
          why: '2nd (5 min): Uncal herniation / Cushing’s reflex. Immediate 3% Hypertonic Saline 3–5 mL/kg or Mannitol + brief hyperventilation bridge + urgent neurosurgery.'
        },
        {
          id: 'p_shock',
          bedLabel: 'PICU Bed 3',
          patient: '18 mo Meningococcaemia — BP 64/36, HR 188/min, purpura spreading, cold extremities, lactate 7.2',
          idealRank: 3,
          timeTag: '10 min (COLD SHOCK)',
          why: '3rd (10 min): Decompensated septic shock needing Ceftriaxone + fluid bolus + early peripheral/central adrenaline infusion.'
        },
        {
          id: 'p_status',
          bedLabel: 'PICU Bed 4',
          patient: '3 yr Status Epilepticus — Seizing 18 min, SpO₂ 95% on face-mask O₂, IV access already in place',
          idealRank: 4,
          timeTag: '15–20 min',
          why: '4th (15 min): Ongoing seizure needing second-line Phenytoin/Levetiracetam, but airway & oxygenation are currently maintained on O₂.'
        },
        {
          id: 'p_aki',
          bedLabel: 'PICU Bed 5',
          patient: '9 yr HUS — Anuric 8 hours, K⁺ 5.9 mmol/L, peaked T-waves absent on ECG, BP 132/84',
          idealRank: 5,
          timeTag: '25–30 min',
          why: '5th (30 min): Needs urgent hyperkalaemia protocol (Salbutamol neb, Insulin-Dextrose, Ca²⁺ gluconate if ECG changes) and dialysis planning, but no immediate airway/herniation collapse.'
        }
      ]
    }
  ];

  const state = {
    mode: 'fatal', // fatal | triage
    fatalIndex: 0,
    fatalOrderPerm: [],
    fatalSelected: {},
    fatalSubmitted: false,
    fatalTimeLeft: 30,
    fatalScore: { played: 0, perfect: 0 },

    triageIndex: 0,
    triageBedPerm: [],
    triageRanks: [], // array of bed ids in user's chosen order [0min, 5min, 15min, 30min, 60min]
    triageSubmitted: false,
    triageTimeLeft: 45,
    triageScore: { played: 0, exactFirst: 0 },

    timerId: null
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    state.timerId = setInterval(() => {
      if (state.mode === 'fatal' && !state.fatalSubmitted) {
        if (state.fatalTimeLeft > 0) {
          state.fatalTimeLeft--;
          const badge = document.getElementById('stFatalTimer');
          if (badge) badge.textContent = state.fatalTimeLeft + 's';
          if (state.fatalTimeLeft === 0) {
            submitFatal(true);
          }
        }
      } else if (state.mode === 'triage' && !state.triageSubmitted) {
        if (state.triageTimeLeft > 0) {
          state.triageTimeLeft--;
          const badge = document.getElementById('stTriageTimer');
          if (badge) badge.textContent = state.triageTimeLeft + 's';
          if (state.triageTimeLeft === 0) {
            submitTriage(true);
          }
        }
      }
    }, 1000);
  }

  function initFatalScenario(idx) {
    state.fatalIndex = idx % FATAL_ORDER_SCENARIOS.length;
    const sc = FATAL_ORDER_SCENARIOS[state.fatalIndex];
    state.fatalOrderPerm = shuffleArray(sc.orders.map((_, i) => i));
    state.fatalSelected = {};
    state.fatalSubmitted = false;
    state.fatalTimeLeft = 30;
    startTimer();
  }

  function initTriageScenario(idx) {
    state.triageIndex = idx % TRIAGE_SCENARIOS.length;
    const sc = TRIAGE_SCENARIOS[state.triageIndex];
    state.triageBedPerm = shuffleArray(sc.beds.map((_, i) => i));
    state.triageRanks = [];
    state.triageSubmitted = false;
    state.triageTimeLeft = 45;
    startTimer();
  }

  function ensureInit() {
    if (!state.fatalOrderPerm.length) initFatalScenario(0);
    if (!state.triageBedPerm.length) initTriageScenario(0);
  }

  function rerender() {
    const inlineHost = document.getElementById('safetyTriageInlineHost');
    if (inlineHost) {
      inlineHost.innerHTML = renderBody();
      return;
    }
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  function submitFatal(fromTimeout) {
    if (state.fatalSubmitted) return;
    state.fatalSubmitted = true;
    stopTimer();
    const sc = FATAL_ORDER_SCENARIOS[state.fatalIndex];
    const fatalIds = sc.orders.filter((o) => o.fatal).map((o) => o.id);
    const chosenIds = Object.keys(state.fatalSelected).filter((k) => state.fatalSelected[k]);
    const isPerfect = !fromTimeout && fatalIds.length === chosenIds.length && fatalIds.every((id) => chosenIds.includes(id));
    state.fatalScore.played++;
    if (isPerfect) state.fatalScore.perfect++;
    rerender();
  }

  function submitTriage(fromTimeout) {
    if (state.triageSubmitted) return;
    state.triageSubmitted = true;
    stopTimer();
    const sc = TRIAGE_SCENARIOS[state.triageIndex];
    const firstIdeal = sc.beds.find((b) => b.idealRank === 1);
    state.triageScore.played++;
    if (!fromTimeout && state.triageRanks[0] && firstIdeal && state.triageRanks[0] === firstIdeal.id) {
      state.triageScore.exactFirst++;
    }
    rerender();
  }

  function renderFatalMode() {
    const sc = FATAL_ORDER_SCENARIOS[state.fatalIndex];
    const orders = state.fatalOrderPerm.map((i) => sc.orders[i]);
    const fatalCount = sc.orders.filter((o) => o.fatal).length;
    const chosenCount = Object.keys(state.fatalSelected).filter((k) => state.fatalSelected[k]).length;

    const timerCls = state.fatalTimeLeft <= 8 ? 'bg-rose-600 text-white animate-pulse' : 'bg-teal-900 text-teal-100';

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-900 text-white rounded-2xl p-4">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-teal-500/25 text-teal-200 border border-teal-400/30">${esc(sc.unit)}</span>
              <span class="text-xs text-slate-300">Scenario ${state.fatalIndex + 1} of ${FATAL_ORDER_SCENARIOS.length} • Perfect: ${state.fatalScore.perfect}/${state.fatalScore.played}</span>
            </div>
            <h3 class="text-sm sm:text-base font-extrabold mt-1">${esc(sc.title)}</h3>
          </div>
          <div class="flex items-center gap-2">
            <span id="stFatalTimer" class="px-3 py-1.5 rounded-xl font-mono text-sm font-extrabold ${timerCls}">${state.fatalTimeLeft}s</span>
            <button type="button" onclick="SAFETY_TRIAGE_MODULE.nextFatal()" class="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-xs font-bold">Shuffle Next →</button>
          </div>
        </div>

        <p class="text-xs text-slate-600 font-semibold">
          Tap the <strong>${fatalCount} dangerous / fatal order${fatalCount > 1 ? 's' : ''}</strong> written by the junior doctor before the 30-second clock runs out (${chosenCount} selected):
        </p>

        <div class="space-y-2.5">
          ${orders.map((o, idx) => {
            const isSel = !!state.fatalSelected[o.id];
            let cardCls = 'bg-white border-slate-200 hover:border-teal-400';
            let badge = '';
            if (state.fatalSubmitted) {
              if (o.fatal && isSel) {
                cardCls = 'bg-emerald-50 border-emerald-400';
                badge = '<span class="px-2 py-0.5 rounded-md bg-emerald-700 text-white text-[10px] font-extrabold">CAUGHT FATAL ORDER</span>';
              } else if (o.fatal && !isSel) {
                cardCls = 'bg-rose-50 border-rose-400';
                badge = '<span class="px-2 py-0.5 rounded-md bg-rose-700 text-white text-[10px] font-extrabold">MISSED FATAL ORDER</span>';
              } else if (!o.fatal && isSel) {
                cardCls = 'bg-amber-50 border-amber-400';
                badge = '<span class="px-2 py-0.5 rounded-md bg-amber-700 text-white text-[10px] font-extrabold">ACTUALLY SAFE</span>';
              } else {
                cardCls = 'bg-slate-50 border-slate-200';
                badge = '<span class="px-2 py-0.5 rounded-md bg-slate-600 text-white text-[10px] font-bold">SAFE ORDER</span>';
              }
            } else if (isSel) {
              cardCls = 'bg-rose-50 border-rose-500 ring-2 ring-rose-300';
            }

            return `
              <button type="button" ${state.fatalSubmitted ? 'disabled' : `onclick="SAFETY_TRIAGE_MODULE.toggleFatalOrder('${o.id}')"`} class="w-full text-left p-3.5 rounded-xl border transition space-y-1.5 ${cardCls}">
                <div class="flex items-start justify-between gap-2">
                  <span class="text-xs sm:text-sm font-bold text-slate-900">${idx + 1}. ${esc(o.text)}</span>
                  ${badge || `<span class="text-[11px] font-bold shrink-0 ${isSel ? 'text-rose-700' : 'text-slate-400'}">${isSel ? 'Flagged' : 'Tap to flag'}</span>`}
                </div>
                ${state.fatalSubmitted ? `<p class="text-xs text-slate-700 leading-relaxed pt-1 border-t border-slate-200/70">${esc(o.why)}</p>` : ''}
              </button>
            `;
          }).join('')}
        </div>

        <div class="flex flex-wrap items-center gap-2">
          ${!state.fatalSubmitted ? `
            <button type="button" onclick="SAFETY_TRIAGE_MODULE.submitFatal()" class="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-extrabold shadow-sm">Check Orders</button>
          ` : `
            <button type="button" onclick="SAFETY_TRIAGE_MODULE.nextFatal()" class="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-extrabold shadow-sm">Next Shuffled Scenario →</button>
          `}
          <button type="button" onclick="SAFETY_TRIAGE_MODULE.replayFatal()" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold">Reset Current</button>
        </div>
      </div>
    `;
  }

  function renderTriageMode() {
    const sc = TRIAGE_SCENARIOS[state.triageIndex];
    const beds = state.triageBedPerm.map((i) => sc.beds[i]);
    const slotLabels = ['0 min (1st)', '5 min (2nd)', '15 min (3rd)', '30 min (4th)', '60 min (5th)'];
    const timerCls = state.triageTimeLeft <= 10 ? 'bg-rose-600 text-white animate-pulse' : 'bg-teal-900 text-teal-100';

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-900 text-white rounded-2xl p-4">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-teal-500/25 text-teal-200 border border-teal-400/30">${esc(sc.unit)}</span>
              <span class="text-xs text-slate-300">Drill ${state.triageIndex + 1} of ${TRIAGE_SCENARIOS.length} • #1 Bed Caught: ${state.triageScore.exactFirst}/${state.triageScore.played}</span>
            </div>
            <h3 class="text-sm sm:text-base font-extrabold mt-1">${esc(sc.title)}</h3>
          </div>
          <div class="flex items-center gap-2">
            <span id="stTriageTimer" class="px-3 py-1.5 rounded-xl font-mono text-sm font-extrabold ${timerCls}">${state.triageTimeLeft}s</span>
            <button type="button" onclick="SAFETY_TRIAGE_MODULE.nextTriage()" class="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-xs font-bold">Next Unit →</button>
          </div>
        </div>

        <p class="text-xs text-slate-600 font-semibold">
          Tap the beds in the exact order you will attend them: <strong>1st (0 min) → 2nd (5 min) → 3rd (15 min) → 4th (30 min) → 5th (60 min)</strong>. Tap a selected bed again to undo.
        </p>

        <div class="space-y-2.5">
          ${beds.map((b) => {
            const rankIdx = state.triageRanks.indexOf(b.id);
            const isPicked = rankIdx !== -1;
            let cls = 'bg-white border-slate-200 hover:border-teal-400';
            if (state.triageSubmitted) {
              const exact = (rankIdx + 1) === b.idealRank;
              cls = exact ? 'bg-emerald-50 border-emerald-400' : 'bg-slate-50 border-slate-300';
            } else if (isPicked) {
              cls = rankIdx === 0 ? 'bg-rose-50 border-rose-500' : 'bg-teal-50 border-teal-500';
            }
            return `
              <button type="button" ${state.triageSubmitted ? 'disabled' : `onclick="SAFETY_TRIAGE_MODULE.toggleTriageBed('${b.id}')"`} class="w-full text-left p-3.5 rounded-xl border transition space-y-1.5 ${cls}">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <span class="text-[11px] font-extrabold uppercase tracking-wide text-teal-800">${esc(b.bedLabel)}</span>
                    <div class="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">${esc(b.patient)}</div>
                  </div>
                  <div class="shrink-0 text-right">
                    ${isPicked
                      ? `<span class="px-2.5 py-1 rounded-lg ${rankIdx === 0 ? 'bg-rose-700 text-white' : 'bg-teal-700 text-white'} text-[11px] font-extrabold">${slotLabels[rankIdx]}</span>`
                      : '<span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-500 text-[11px] font-bold">Tap to rank</span>'}
                    ${state.triageSubmitted ? `<div class="text-[11px] font-extrabold text-slate-700 mt-1">Ideal: #${b.idealRank} • ${esc(b.timeTag)}</div>` : ''}
                  </div>
                </div>
                ${state.triageSubmitted ? `<p class="text-xs text-slate-700 leading-relaxed pt-1 border-t border-slate-200">${esc(b.why)}</p>` : ''}
              </button>
            `;
          }).join('')}
        </div>

        <div class="flex flex-wrap items-center gap-2">
          ${!state.triageSubmitted ? `
            <button type="button" onclick="SAFETY_TRIAGE_MODULE.submitTriage()" class="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-extrabold shadow-sm">Lock In Triage Order</button>
            <button type="button" onclick="SAFETY_TRIAGE_MODULE.clearTriage()" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold">Clear Order</button>
          ` : `
            <button type="button" onclick="SAFETY_TRIAGE_MODULE.nextTriage()" class="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-extrabold shadow-sm">Next Unit Crisis →</button>
          `}
        </div>
      </div>
    `;
  }

  function renderBody() {
    ensureInit();
    return `
      <div class="bg-white rounded-2xl border border-teal-200 p-4 sm:p-5 shadow-sm space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-700">Live Ward-Round &amp; Resus Decision Drills</div>
            <h2 class="text-base sm:text-lg font-extrabold text-slate-900">Spot the Fatal Order &amp; 5-Bed Emergency Triage Sorter</h2>
          </div>
          <div class="flex gap-1.5 bg-slate-100 p-1 rounded-xl">
            <button type="button" onclick="SAFETY_TRIAGE_MODULE.setMode('fatal')" class="px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${state.mode === 'fatal' ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-700 hover:bg-white'}">Spot the Fatal Order (30s)</button>
            <button type="button" onclick="SAFETY_TRIAGE_MODULE.setMode('triage')" class="px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${state.mode === 'triage' ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-700 hover:bg-white'}">5-Bed Triage Sorter (45s)</button>
          </div>
        </div>
        ${state.mode === 'fatal' ? renderFatalMode() : renderTriageMode()}
      </div>
    `;
  }

  function renderView() {
    return `<div class="max-w-5xl mx-auto space-y-4">${renderBody()}</div>`;
  }

  window.SAFETY_TRIAGE_MODULE = {
    renderView,
    renderInlineWidget: renderBody,
    setMode(m) {
      state.mode = m;
      if (m === 'fatal' && !state.fatalSubmitted) startTimer();
      else if (m === 'triage' && !state.triageSubmitted) startTimer();
      rerender();
    },
    toggleFatalOrder(id) {
      if (state.fatalSubmitted) return;
      state.fatalSelected[id] = !state.fatalSelected[id];
      rerender();
    },
    submitFatal() { submitFatal(false); },
    replayFatal() { initFatalScenario(state.fatalIndex); rerender(); },
    nextFatal() {
      const next = (state.fatalIndex + 1 + Math.floor(Math.random() * Math.max(1, FATAL_ORDER_SCENARIOS.length - 1))) % FATAL_ORDER_SCENARIOS.length;
      initFatalScenario(next);
      rerender();
    },
    toggleTriageBed(id) {
      if (state.triageSubmitted) return;
      const idx = state.triageRanks.indexOf(id);
      if (idx !== -1) {
        state.triageRanks.splice(idx, 1);
      } else if (state.triageRanks.length < 5) {
        state.triageRanks.push(id);
      }
      rerender();
    },
    clearTriage() { state.triageRanks = []; rerender(); },
    submitTriage() { submitTriage(false); },
    nextTriage() {
      initTriageScenario((state.triageIndex + 1) % TRIAGE_SCENARIOS.length);
      rerender();
    },
    getScenarioCounts() {
      return { fatal: FATAL_ORDER_SCENARIOS.length, triage: TRIAGE_SCENARIOS.length };
    }
  };
})();
