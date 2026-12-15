/**
 * MAYAT STUDY HUB v23.0 (CHECKPOINT 1) — MULTIMODAL CLINICAL IMAGE ANALYSIS SCANNER
 * Clean 6-Card Bedside Output | Zero Raw LaTeX | Strict ALLOWED_REFERENCES Lock
 * Deterministic-First Blood Gas (mmHg/kPa, AG, Winter's, Corrected Na+, FHbF/CAH) & Lab Engines
 * Live Multimodal Vision: Gemini 3.8 Flash (BYOK in memory only OR optional Cloudflare Worker proxy)
 */
(function () {
  'use strict';

  const PROXY_URL_KEY = 'mayat_scanner_proxy_url_v1';
  const MODEL_ID = 'gemini-4-carbon';
  const GEMINI_MODEL_OPTIONS = [
    { id: 'auto', label: 'Auto Best (Gemini 4 Carbon → Hydrogen)' },
    { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon (Strongest Vision — Paid)' },
    { id: 'gemini-4-neon', label: 'Gemini 4 Neon (Deep Clinical — Paid)' },
    { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen (Flagship — Free & Paid)' },
    { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash (Fast — Free & Paid)' }
  ];
  const KPA_TO_MMHG = 7.50062;

  const SESSION_PIN_KEY = 'mayat_scanner_pinned_gas_session';
  const RESP_SUPPORT_OPTIONS = [
    { id: 'room_air', label: 'Room Air' },
    { id: 'low_flow', label: 'Nasal Prongs / Face Mask' },
    { id: 'cpap_hfnc', label: 'CPAP / HFNC' },
    { id: 'conv_vent', label: 'Conventional Ventilator' },
    { id: 'hfov', label: 'Oscillator (HFOV)' }
  ];
  const SAMPLE_TYPE_OPTIONS = [
    { id: 'arterial', label: 'Arterial' },
    { id: 'venous', label: 'Venous' },
    { id: 'capillary', label: 'Capillary' }
  ];
  const PHYS_MODIFIER_OPTIONS = [
    { id: 'neonate', label: 'Neonate' },
    { id: 'dka', label: 'DKA' },
    { id: 'sam', label: 'SAM' },
    { id: 'cyanotic_chd', label: 'Cyanotic CHD' }
  ];

  const CATEGORIES = [
    { id: 'auto',          label: 'Auto-Detect Material',                  short: 'Auto-Detect' },
    { id: 'blood_gas',     label: '1. Blood Gas & Acid-Base (ABG / VBG)',  short: 'Blood Gas' },
    { id: 'fbc',           label: '2. Full Blood Count (FBC)',             short: 'FBC' },
    { id: 'ue',            label: '3. Urea, Electrolytes & Renal (U&E)',   short: 'U&E / Renal' },
    { id: 'lft',           label: '4. Liver Function Tests (LFT)',         short: 'LFT' },
    { id: 'inflammatory',  label: '5. Inflammatory Markers (CRP/PCT/ESR)', short: 'Inflammatory' },
    { id: 'other_lab',     label: '6. Other Labs (Coags / Bone / Iron)',   short: 'Other Labs' },
    { id: 'ecg',           label: '7. ECG Tracings (Checkpoint 2)',        short: 'ECG Tracing' },
    { id: 'cxr',           label: '8. Chest X-Rays & Imaging (CP 2)',      short: 'CXR / Imaging' },
    { id: 'document',      label: '9. Clinical Documents & Books (CP 2)',  short: 'Clinical Doc' },
    { id: 'chart_diagram', label: '10. Clinical Charts & Diagrams (CP 2)', short: 'Charts/Diagrams' }
  ];

  const BLOOD_GAS_FIELDS = [
    { key: 'ph',   label: 'pH',           unit: '',       placeholder: '6.928' },
    { key: 'pco2', label: 'pCO₂',         unit: 'mmHg',   placeholder: '20.3' },
    { key: 'po2',  label: 'pO₂',          unit: 'mmHg',   placeholder: '76' },
    { key: 'hco3', label: 'HCO₃⁻',        unit: 'mmol/L', placeholder: '6.2' },
    { key: 'sbe',  label: 'Base Excess',  unit: 'mmol/L', placeholder: '-28.2' },
    { key: 'na',   label: 'Na⁺',          unit: 'mmol/L', placeholder: '118' },
    { key: 'k',    label: 'K⁺',           unit: 'mmol/L', placeholder: '6.5' },
    { key: 'cl',   label: 'Cl⁻',          unit: 'mmol/L', placeholder: '112' },
    { key: 'ca',   label: 'Ionised Ca²⁺', unit: 'mmol/L', placeholder: '1.75' },
    { key: 'glu',  label: 'Glucose',      unit: 'mmol/L', placeholder: '9.7' },
    { key: 'lac',  label: 'Lactate',      unit: 'mmol/L', placeholder: '4.7' },
    { key: 'hb',   label: 'Haemoglobin',  unit: 'g/dL',   placeholder: '10.1' },
    { key: 'fhbf', label: 'FHbF',         unit: '%',      placeholder: '63' },
    { key: 'so2',  label: 'SpO₂ / sO₂',   unit: '%',      placeholder: '96' },
    { key: 'alb',  label: 'Albumin',      unit: 'g/L',    placeholder: 'optional' }
  ];

  const LAB_GUIDE = {
    hb:    'Oxygen-carrying protein; paediatric ranges vary substantially by age (neonatal polycythaemia, 2–3 mo nadir, childhood rise).',
    mcv:   'Mean red-cell volume; separates microcytic (iron deficiency, thalassaemia), normocytic, and macrocytic anaemias using age-specific cutoffs.',
    wcc:   'Total white cell count; paediatric differential shifts from lymphocyte predominance in infancy/early childhood toward adult pattern.',
    plt:   'Platelets for primary haemostasis; elevated reactively in infection/iron deficiency or low in sepsis, ITP, HUS, or marrow failure.',
    na:    'Extracellular water-balance marker; safe Na⁺ correction ceiling is ≤ 8–10 mmol/L per 24 hours to prevent osmotic demyelination / cerebral oedema.',
    k:     'Intracellular cation critical for cardiac conduction; always verify non-haemolysed sample and obtain urgent 12-lead ECG if K⁺ ≥ 6.0 mmol/L.',
    urea:  'Influenced by GFR, hydration, protein catabolism, and GI bleeding.',
    creat: 'Paediatric baseline is much lower than adult ranges; interpret using height-based Bedside Schwartz eGFR.',
    alt:   'Hepatocellular injury marker relatively specific to liver parenchyma.',
    ast:   'Present in liver, muscle, and red cells; interpret alongside ALT, bilirubin, and INR.',
    alp:   'Bone and biliary enzyme; physiologically higher in growing children than adults.',
    ggt:   'Biliary enzyme confirming whether raised ALP is hepatobiliary vs bone-derived.',
    bili:  'Conjugated bilirubin > 20% of total (or > 20 µmol/L) in a neonate is always pathological and requires urgent cholestasis workup.',
    alb:   'Hepatic synthetic marker and negative acute-phase reactant; low in chronic liver disease, nephrotic syndrome, or SAM.',
    crp:   'Acute-phase reactant rising 6–12h into inflammation/bacterial infection; interpret in clinical context.',
    pct:   'More specific for systemic bacterial sepsis than CRP (physiologically raised in first 48–72h of life).',
    esr:   'Slow-changing chronic inflammation marker.',
    inr:   'Measures extrinsic coagulation pathway / hepatic synthetic function; INR > 1.5 with encephalopathy or > 2.0 without encephalopathy defines paediatric acute liver failure.',
    pt:    'Prothrombin time reflecting vitamin K–dependent factors (II, VII, IX, X).',
    aptt:  'Intrinsic coagulation pathway (factors VIII, IX, XI, XII) and heparin effect.',
    ca:    'Calcium homeostasis; check ionised Ca²⁺ or albumin-corrected Ca²⁺ alongside Mg²⁺ and PO₄.',
    mg:    'Intracellular cofactor; hypomagnesaemia causes refractory hypokalaemia and hypocalcaemia.',
    po4:   'Essential for ATP and bone mineralisation; monitor closely in refeeding (SAM) and DKA.',
    ferritin: 'Iron storage protein and acute-phase reactant (may be falsely normal/high during infection).'
  };

  // De-identified synthetic educational test cases (including Mandatory Checkpoint 1 Neonatal Case)
  const SYNTHETIC_EXAMPLES = {
    neonatal_cah_abg: {
      title: 'Neonatal Critical ABG (Salt-Wasting CAH Pattern)',
      category: 'blood_gas',
      clinicalContext: 'Synthetic educational case: 14-day-old neonate presenting with lethargy, poor feeding, vomiting, dehydration.',
      rawText: 'SYNTHETIC NEONATAL BLOOD GAS (ABL FORMAT)\nSample: Arterial | Units: mmHg | Altitude: Highveld\npH: 6.928\npCO2: 20.3 mmHg\nHCO3: 6.2 mmol/L\nBE: -28.2 mmol/L\nNa+: 118 mmol/L\nK+: 6.5 mmol/L\nCl-: 112 mmol/L\nCa2+: 1.75 mmol/L\nGlucose: 9.7 mmol/L\nLactate: 4.7 mmol/L\nHb: 10.1 g/dL\nFHbF: 63%'
    },
    lab_multi_panel: {
      title: 'Paediatric Lab Panel (Anaemia + AKI + Coags + Bone)',
      category: 'ue',
      clinicalContext: 'Synthetic educational case: Age 3 years, Date 2026-12-13, pallor and dehydration (lab paediatric intervals printed).',
      rawText: 'SYNTHETIC PAEDIATRIC LAB REPORT | Age: 3 years | Date: 2026-12-13\nHb: 6.8 g/dL (Lab Paed Ref: 11.0-14.0)\nMCV: 63 fL (Lab Paed Ref: 75-87)\nPlatelets: 485 x10^9/L (Lab Paed Ref: 150-450)\nSodium: 129 mmol/L (Lab Paed Ref: 135-145)\nPotassium: 6.2 mmol/L (Lab Paed Ref: 3.5-5.1)\nUrea: 11.4 mmol/L (Lab Paed Ref: 1.8-6.4)\nCreatinine: 94 umol/L (Lab Paed Ref: 21-36)\nCRP: 52 mg/L (Lab Ref: <5)\nINR: 1.1 (Lab Ref: 0.9-1.2)\nMagnesium: 0.82 mmol/L (Lab Ref: 0.70-1.05)'
    },
    blood_gas_dka: {
      title: 'Paediatric DKA ABG (Highveld)',
      category: 'blood_gas',
      clinicalContext: 'Synthetic educational case: 7-year-old, 22 kg, Kussmaul breathing, polyuria.',
      rawText: 'SYNTHETIC BLOOD GAS\npH: 7.16\npCO2: 21 mmHg\npO2: 78 mmHg\nHCO3: 7.4 mmol/L\nBE: -19.2 mmol/L\nLactate: 2.9 mmol/L\nNa+: 131 mmol/L\nK+: 4.7 mmol/L\nCl-: 99 mmol/L\nGlucose: 26.4 mmol/L\nHb: 12.8 g/dL\nCa2+: 1.19 mmol/L\nsO2: 95%'
    },
    doc_pneumonia: {
      title: 'Document: SA Paediatric Pneumonia Note',
      category: 'document',
      clinicalContext: 'Synthetic educational note: 14-month-old, 10 kg, tachypnoea, lower chest wall indrawing, SpO2 89%.',
      rawText: 'SYNTHETIC CLINICAL DOCUMENT — PAEDIATRIC WARD SUMMARY\nSubject: Severe Community-Acquired Pneumonia in a 14-month-old (10 kg)\nFindings: RR 58/min, lower chest wall indrawing, SpO2 89% in room air.\nReview SA Paediatric STG pneumonia classification, oxygen therapy, and antibiotic escalation.'
    },
    ecg_paed_svt: {
      title: 'Paediatric ECG: Infant SVT + QTc Check',
      category: 'ecg',
      clinicalContext: 'Synthetic educational case: 4-month-old infant, 6.2 kg, irritable, poor feeding, mottled periphery, CRT 3s.',
      rawText: 'SYNTHETIC PAEDIATRIC 12-LEAD ECG\nAge: 4 months | Speed: 25 mm/s | Calibration: 10 mm/mV\nHR: 240 bpm\nRhythm: Regular narrow-complex tachycardia, P waves absent\nPR: N/A\nQRS: 64 ms\nQT: 210 ms\nAxis: +75 deg\nST/T: Mild rate-related ST depression V4-V6'
    },
    cxr_paed_pneumonia: {
      title: 'Paediatric CXR: RLZ Consolidation (Worksheet)',
      category: 'cxr',
      clinicalContext: 'Synthetic educational case: 2-year-old, 12 kg, 4-day fever, cough, tachypnoea, SpO2 88% on Highveld room air.',
      rawText: 'SYNTHETIC PAEDIATRIC CXR WORKSHEET\nProjection: AP Erect | Rotation: Minimal | Inspiration: 8 posterior ribs | Penetration: Adequate\nTubes/Lines: None\nFindings: Right lower zone homogeneous consolidation with air bronchograms and right hilar fullness. No pneumothorax. Cardiac silhouette normal for AP view. Left lung clear.'
    }
  };

  let apiKeyMemory = '';
  let claudeKeyMemory = '';
  let visionProvider = 'gemini';
  let geminiModelPref = 'auto';
  let speedMode = 'fast'; // 'fast' (low thinking, ~4-6s) | 'deep' (high thinking, full reasoning)
  let lastUsedModel = 'gemini-4-hydrogen';
  let cachedWorkingModel = '';
  let activeAbortCtrl = null;
  let userCancelled = false;
  try {
    const savedPref = localStorage.getItem('mayat_scanner_gemini_model_v1');
    if (savedPref) geminiModelPref = savedPref;
    const savedSpeed = localStorage.getItem('mayat_scanner_speed_mode_v1');
    if (savedSpeed === 'fast' || savedSpeed === 'deep') speedMode = savedSpeed;
    const savedWorking = localStorage.getItem('mayat_scanner_working_model_v1');
    if (savedWorking) cachedWorkingModel = savedWorking;
  } catch (e) {}
  try {
    const rtKeys = JSON.parse(localStorage.getItem('mayat_rtpt_keys_v1') || '{}');
    if (rtKeys && rtKeys.claude) claudeKeyMemory = String(rtKeys.claude).trim();
    if (rtKeys && rtKeys.gemini) apiKeyMemory = String(rtKeys.gemini).trim();
  } catch (e) {}
  let state = {
    tab: 'scanner',
    category: 'auto',
    modalitySubtype: 'standard',
    clinicalContext: '',
    pastedText: '',
    privacyConfirmed: false,
    files: [],
    activeFileIdx: 0,
    redactMode: false,
    proxyUrl: '',
    analyzing: false,
    analyzingStatus: '',
    errorMsg: '',
    copiedNote: false,
    result: null,
    bgValues: {},
    bgUnit: 'mmHg',           // 'mmHg' | 'kPa'
    bgSampleType: 'arterial',
    bgAltitude: 'highveld',
    bgFio2: '21',
    bgMap: '',
    bgRespSupport: 'room_air',
    bgWeight: '',
    activeAbgRecipeKey: null,
    bgAge: '',
    bgModifiers: { neonate: false, dka: false, sam: false, cyanotic_chd: false },
    pinnedGas: null,
    bgDet: null,
    labRows: [],
    labMeta: { age: '', date: '' },
    labDet: null,
    ecgValues: {},
    ecgDet: null,
    imagingValues: { studyType: 'cxr' },
    imagingDet: null,
    docDet: null,
    followUps: [],
    followUpInput: '',
    followUpBusy: false,
    lightboxOpen: false,
    kbTitle: '',
    kbCategory: 'Clinical Guide / Compendium',
    kbEdition: '',
    kbText: '',
    kbMsg: ''
  };

  try { state.proxyUrl = localStorage.getItem(PROXY_URL_KEY) || ''; } catch (e) {}

  function san() {
    return window.SCANNER_SANITISER || {
      esc: s => String(s == null ? '' : s),
      sanitiseText: s => String(s == null ? '' : s),
      renderHtml: s => String(s == null ? '' : s),
      renderMobileTable: () => '',
      sortRowsAbnormalFirst: r => r,
      auditCitations: () => ({ ok: true, unverified: [], hasRawLatex: false })
    };
  }
  function esc(s) { return san().esc(s); }

  function hasLiveVision() {
    return Boolean((visionProvider === 'claude' ? (claudeKeyMemory && claudeKeyMemory.trim().length > 10) : (apiKeyMemory && apiKeyMemory.trim().length > 10)) || (state.proxyUrl && state.proxyUrl.trim().startsWith('http')));
  }

  function rerender() {
    if (typeof document === 'undefined') return;
    const el = document.getElementById('scannerModuleRoot');
    if (el) {
      el.innerHTML = renderInner();
      if (window.lucide) window.lucide.createIcons();
      bindCanvasEvents();
    } else if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  // ============================================================================
  // DETERMINISTIC PARSERS & VALIDATION ENGINES (RUN IN JS BEFORE CALLING AI)
  // ============================================================================
  function autoDetectCategory(text, fileNames) {
    const hay = `${text || ''} ${(fileNames || []).join(' ')}`.toLowerCase();
    if (/\b(ph\s*[:=]?\s*[67]\.\d|paco2|pco2|base excess|\bsbe\b|\babg\b|\bvbg\b|blood gas|fhbf|radiometer|abl\d)/i.test(hay)) return 'blood_gas';
    if (/\b(ecg|ekg|qtc|pr interval|qrs|p[\s-]?wave|t[\s-]?wave|svt|sinus rhythm|25\s*mm\/s)\b/i.test(hay)) return 'ecg';
    if (/\b(chest x-?ray|\bcxr\b|radiograph|consolidation|pneumothorax|cardiothoracic|air bronchogram|hemidiaphragm)\b/i.test(hay)) return 'cxr';
    if (/\b(haemoglobin|\bhb\b|mcv|platelets|\bwcc\b|\bwbc\b|neutrophil|full blood count|\bfbc\b)\b/i.test(hay) && !/\b(creatinine|urea|alt\b|ast\b)\b/i.test(hay)) return 'fbc';
    if (/\b(creatinine|urea|egfr|sodium|potassium|u&e|renal function)\b/i.test(hay) && !/\b(alt\b|ast\b|ggt\b|bilirubin)\b/i.test(hay)) return 'ue';
    if (/\b(alt\b|ast\b|alp\b|ggt\b|bilirubin|albumin|liver function|\blft\b)\b/i.test(hay)) return 'lft';
    if (/\b(\bcrp\b|c-reactive protein|procalcitonin|\bpct\b|\besr\b)\b/i.test(hay) && !/\b(creatinine|haemoglobin)\b/i.test(hay)) return 'inflammatory';
    if (/\b(inr|aptt|ferritin|magnesium|phosphate|lab|laboratory|mmol\/l|umol\/l|g\/dl)\b/i.test(hay)) return 'other_lab';
    if (/\b(chart|diagram|table|growth curve|algorithm)\b/i.test(hay)) return 'chart_diagram';
    return 'document';
  }

  function detectUnsupportedImaging(text) {
    return /\b(ct\s+scan|computed tomography|\bmri\b|magnetic resonance|ultrasound|\buss\b|sonogram|doppler)\b/i.test(String(text || ''));
  }

  function parseBloodGasText(text) {
    const src = String(text || '');
    const out = {};
    const patterns = {
      ph:   /\bpH\s*[:=]?\s*(6\.\d{1,3}|7\.\d{1,3})\b/i,
      pco2: /\b(?:p|Pa|Pv)?CO[2₂]\s*[:=]?\s*(\d{1,3}(?:\.\d+)?)/i,
      po2:  /\b(?:p|Pa|Pv)?O[2₂]\s*[:=]?\s*(\d{1,3}(?:\.\d+)?)/i,
      hco3: /\b(?:c?HCO[3₃][-−]?(?:\(P(?:,st)?\))?|bicarb(?:onate)?)\s*[:=]?\s*(\d{1,2}(?:\.\d+)?)/i,
      sbe:  /\b(?:S?BE|Base\s*Excess|cBase)\s*[:=]?\s*([+-−]?\d{1,2}(?:\.\d+)?)/i,
      lac:  /\b(?:c?Lac(?:tate)?)\s*[:=]?\s*(\d{1,2}(?:\.\d+)?)/i,
      na:   /\b(?:c?Na[+⁺]?|Sodium)\s*[:=]?\s*(1\d{2}(?:\.\d+)?)/i,
      k:    /\b(?:c?K[+⁺]?|Potassium)\s*[:=]?\s*(\d(?:\.\d+)?)/i,
      cl:   /\b(?:c?Cl[-−]?|Chloride)\s*[:=]?\s*(\d{2,3}(?:\.\d+)?)/i,
      glu:  /\b(?:c?Glu(?:cose)?|HGT)\s*[:=]?\s*(\d{1,2}(?:\.\d+)?)/i,
      hb:   /\b(?:c?t?Hb|Haemoglobin|Hemoglobin)\s*[:=]?\s*(\d{1,2}(?:\.\d+)?)/i,
      ca:   /\b(?:iCa(?:2[+⁺])?|cCa(?:2[+⁺])?|Ca(?:2[+⁺])|Ionised\s*Ca(?:lcium)?)\s*[:=]?\s*(\d(?:\.\d+)?)/i,
      so2:  /\b(?:sO[2₂]|SpO[2₂]|SaO[2₂])\s*[:=]?\s*(\d{2,3}(?:\.\d+)?)/i,
      fhbf: /\bFHbF\s*[:=]?\s*(\d{1,3}(?:\.\d+)?)/i,
      alb:  /\bAlb(?:umin)?\s*[:=]?\s*(\d{1,2}(?:\.\d+)?)/i
    };
    for (const [k, re] of Object.entries(patterns)) {
      const m = src.match(re);
      if (m) out[k] = m[1].replace('−', '-');
    }
    if (/\bkPa\b/i.test(src) && !/\bmmHg\b/i.test(src)) out._unit = 'kPa';
    return out;
  }

  function num(v) {
    const n = parseFloat(String(v == null ? '' : v).replace('−', '-'));
    return Number.isFinite(n) ? n : null;
  }

  function round1(x) { return Math.round(x * 10) / 10; }
  function round2(x) { return Math.round(x * 100) / 100; }

  /**
   * DETERMINISTIC BLOOD GAS ENGINE (Checkpoint 1 Core Gate)
   * Retains formula, inputs, units, result, and assumptions for every calculated value.
   */
  function computeBloodGasDeterministic(rawVals, opts) {
    const v = rawVals || {};
    const unit = (opts && opts.unit) || v._unit || 'mmHg';
    const ph = num(v.ph);
    const rawPco2 = num(v.pco2);
    const rawPo2 = num(v.po2);
    const pco2 = rawPco2 != null ? (unit === 'kPa' ? round1(rawPco2 * KPA_TO_MMHG) : rawPco2) : null;
    const po2 = rawPo2 != null ? (unit === 'kPa' ? round1(rawPo2 * KPA_TO_MMHG) : rawPo2) : null;
    const hco3 = num(v.hco3);
    const sbe = num(v.sbe);
    const na = num(v.na);
    const k = num(v.k);
    const cl = num(v.cl);
    const ca = num(v.ca);
    const glu = num(v.glu);
    const lac = num(v.lac);
    const hb = num(v.hb);
    const fhbf = num(v.fhbf);
    const so2 = num(v.so2);
    const alb = num(v.alb);

    const calculations = [];
    const alerts = [];

    // 1. Unit Conversion record if kPa supplied
    if (unit === 'kPa' && rawPco2 != null) {
      calculations.push({
        label: 'pCO₂ Unit Conversion',
        result: `${pco2} mmHg`,
        formula: `pCO₂ (kPa) × ${KPA_TO_MMHG}`,
        inputs: `${rawPco2} kPa`,
        assumptions: 'Standard SI conversion (1 kPa = 7.50062 mmHg)'
      });
    }

    // 2. Anion Gap: Na - (Cl + HCO3)
    let ag = null;
    let corrAg = null;
    if (na != null && cl != null && hco3 != null) {
      ag = round1(na - (cl + hco3));
      calculations.push({
        label: 'Anion Gap (AG)',
        result: `${ag} mmol/L`,
        formula: 'Na⁺ − (Cl⁻ + HCO₃⁻)',
        inputs: `${na} − (${cl} + ${hco3})`,
        assumptions: alb == null ? 'Uncorrected (albumin not supplied; low albumin lowers measured AG by ~2.5 mmol/L per 10 g/L drop below 40 g/L)' : 'See albumin-corrected AG below'
      });
      if (alb != null) {
        corrAg = round1(ag + 0.25 * (40 - alb));
        calculations.push({
          label: 'Albumin-Corrected AG',
          result: `${corrAg} mmol/L`,
          formula: 'AG + 0.25 × (40 − Albumin_g/L)',
          inputs: `${ag} + 0.25 × (40 − ${alb})`,
          assumptions: 'Reference albumin 40 g/L (Figge adjustment)'
        });
      }
    }

    // 3. Winter's Formula: (1.5 × HCO3) + 8 ± 2
    let winters = null;
    let compensationStatus = 'Cannot assess (requires pH, HCO₃⁻, and pCO₂)';
    if (hco3 != null && (ph == null || ph < 7.35)) {
      const mid = round1(1.5 * hco3 + 8);
      const low = round1(mid - 2);
      const high = round1(mid + 2);
      winters = { mid, low, high };
      calculations.push({
        label: "Winter's Expected pCO₂",
        result: `${low}–${high} mmHg`,
        formula: '(1.5 × HCO₃⁻) + 8 ± 2',
        inputs: `HCO₃⁻ = ${hco3} mmol/L`,
        assumptions: 'Applies to primary metabolic acidosis in mmHg'
      });
      if (pco2 != null) {
        if (pco2 > high) {
          compensationStatus = `Measured pCO₂ (${pco2} mmHg) is slightly above Winter's expected range (${low}–${high} mmHg) — possible concomitant respiratory acidosis / inadequate respiratory compensation (correlate with work of breathing; do not claim confirmed respiratory fatigue from gas alone).`;
          alerts.push({ level: 'HIGH', code: 'INADEQUATE_COMP', text: compensationStatus });
        } else if (pco2 < low) {
          compensationStatus = `Measured pCO₂ (${pco2} mmHg) is below Winter's expected range (${low}–${high} mmHg) — possible concomitant primary respiratory alkalosis.`;
        } else {
          compensationStatus = `Measured pCO₂ (${pco2} mmHg) is within Winter's expected range (${low}–${high} mmHg) — appropriate respiratory compensation.`;
        }
      }
    }

    // 4. Corrected Sodium (SA STG formula): Na + 0.3 × (Glucose_mmol - 5.5)
    let correctedNa = null;
    if (na != null && glu != null && glu > 5.5) {
      correctedNa = round1(na + 0.3 * (glu - 5.5));
      calculations.push({
        label: 'Corrected Na⁺ (SA STG)',
        result: `${correctedNa} mmol/L`,
        formula: 'Na⁺ + 0.3 × (Glucose_mmol − 5.5)',
        inputs: `Na⁺ = ${na} mmol/L, Glucose = ${glu} mmol/L`,
        assumptions: 'SA STG hyperglycaemia sodium correction; if corrected Na⁺ remains < 125 mmol/L, treat as true severe hyponatraemia (not pseudohyponatraemia from mild hyperglycaemia)'
      });
    }

    // 5. Primary Acid-Base Classification
    let primaryDisturbance = 'Incomplete gas (requires pH + pCO₂ or HCO₃⁻)';
    if (ph != null) {
      const severe = ph < 7.10 ? 'Severe ' : (ph < 7.25 ? 'Moderate-to-Severe ' : '');
      if (ph < 7.35) {
        if (hco3 != null && hco3 < 22) {
          const agLabel = ag != null ? (ag > 14 ? 'High-Anion-Gap' : 'Normal/Low-Anion-Gap (Hyperchloraemic)') : 'Metabolic';
          primaryDisturbance = `${severe}${agLabel} Metabolic Acidosis`;
          if (winters && pco2 != null && pco2 > winters.high) primaryDisturbance += ' with possible concomitant respiratory acidosis / inadequate compensation';
        } else if (pco2 != null && pco2 > 42) {
          primaryDisturbance = `${severe}Respiratory Acidosis`;
        } else {
          primaryDisturbance = `${severe}Acidaemia (requires full pCO₂/HCO₃⁻ pair)`;
        }
      } else if (ph > 7.45) {
        primaryDisturbance = (hco3 != null && hco3 > 26) ? 'Metabolic Alkalosis' : 'Respiratory Alkalosis';
      } else {
        primaryDisturbance = 'Normal pH (check for compensated or mixed disturbance)';
      }
    }

    // 6. Clinical Threat & Neonatal Context Flags
    const isNeonatalContext = fhbf != null && fhbf > 20;
    const isSevereHyperK = k != null && k >= 6.0;
    const isSevereHypoNa = (correctedNa != null ? correctedNa : na) != null && (correctedNa != null ? correctedNa : na) < 125;
    const isAcidotic = ph != null && ph < 7.30;
    const isSaltWastingCahPattern = isNeonatalContext && isSevereHypoNa && isSevereHyperK && isAcidotic;

    if (isSevereHyperK) {
      alerts.push({
        level: 'CRITICAL',
        code: 'HYPERKALAEMIA',
        text: `Severe Hyperkalaemia (K⁺ ${k} mmol/L): Immediate cardiac membrane stabilisation priority (urgent 12-lead ECG, IV Calcium Gluconate 10% per SA STG/APLS/Bara PICU if ECG changes or K⁺ ≥ 6.5, K⁺-shifting therapy, repeat non-haemolysed K⁺).`
      });
    }
    if (isSevereHypoNa) {
      alerts.push({
        level: 'CRITICAL',
        code: 'HYPONATRAEMIA',
        text: `True Severe Hyponatraemia (Na⁺ ${na} mmol/L${correctedNa != null ? `; Corrected Na⁺ ${correctedNa} mmol/L — NOT explained by mild hyperglycaemia` : ''}): High risk of hyponatraemic seizures; cap Na⁺ rise at ≤ 8–10 mmol/L per 24 hours.`
      });
    }
    if (isNeonatalContext) {
      alerts.push({
        level: 'HIGH',
        code: 'NEONATAL_FHBF',
        text: `Neonatal / Young Infant Context (FHbF ${fhbf}% > 20%): Interpret haemoglobin, bilirubin, and endocrine differentials using neonatal physiology.`
      });
    }
    if (isSaltWastingCahPattern) {
      alerts.push({
        level: 'CRITICAL',
        code: 'NEONATAL_CAH',
        text: `Classic Neonatal Salt-Wasting Crisis Triad (FHbF ${fhbf}%, severe hyponatraemia Na⁺ ${na}, severe hyperkalaemia K⁺ ${k}, severe metabolic acidosis pH ${ph}): Rule out Salt-Wasting Congenital Adrenal Hyperplasia (CAH) / Adrenal Crisis alongside neonatal sepsis and obstructive uropathy (pseudohypoaldosteronism) — requires clinical exam (genitalia/perfusion) and urgent pre-steroid 17-OHP/cortisol/renin if feasible without delaying resuscitation.`
      });
    }
    if (lac != null && lac >= 4.0) {
      alerts.push({
        level: 'CRITICAL',
        code: 'HYPERLACTATAEMIA',
        text: `Marked Hyperlactataemia (Lactate ${lac} mmol/L): Indicates tissue hypoperfusion, shock, sepsis, or metabolic stress (also check for venous tourniquet/delayed processing artefact).`
      });
    }

    // 7. Build 4-column table rows (Parameter | Result | Ref Range | Status)
    const rows = [];
    const addRow = (parameter, val, u, refRange, status) => {
      if (val == null) return;
      rows.push({ parameter, result: `${val}${u ? ' ' + u : ''}`, refRange, status });
    };
    addRow('pH', ph, '', '7.35–7.45', ph < 7.15 || ph > 7.60 ? 'CRITICAL' : ph < 7.35 ? 'LOW' : ph > 7.45 ? 'HIGH' : 'NORMAL');
    addRow('K⁺ (Potassium)', k, 'mmol/L', '3.5–5.5 (age-dep)', k >= 6.0 || k < 2.5 ? 'CRITICAL' : k > 5.5 ? 'HIGH' : k < 3.5 ? 'LOW' : 'NORMAL');
    addRow('Na⁺ (Sodium)', na, 'mmol/L', '135–145', na < 125 || na > 155 ? 'CRITICAL' : na < 135 ? 'LOW' : na > 145 ? 'HIGH' : 'NORMAL');
    addRow('HCO₃⁻', hco3, 'mmol/L', '22–26', hco3 < 10 ? 'CRITICAL' : hco3 < 22 ? 'LOW' : hco3 > 26 ? 'HIGH' : 'NORMAL');
    addRow('Base Excess', sbe, 'mmol/L', '-2 to +2', sbe <= -15 ? 'CRITICAL' : sbe < -2 ? 'LOW' : sbe > 2 ? 'HIGH' : 'NORMAL');
    addRow('Lactate', lac, 'mmol/L', '< 2.0', lac >= 4.0 ? 'CRITICAL' : lac > 2.0 ? 'HIGH' : 'NORMAL');
    addRow('pCO₂', pco2, 'mmHg', '32–42 (Highveld ~35)', pco2 > 55 ? 'CRITICAL' : pco2 < 32 ? 'LOW' : pco2 > 42 ? 'HIGH' : 'NORMAL');
    addRow('Cl⁻ (Chloride)', cl, 'mmol/L', '98–107', cl > 107 ? 'HIGH' : cl < 98 ? 'LOW' : 'NORMAL');
    addRow('Glucose', glu, 'mmol/L', '3.5–7.8 (context)', glu < 2.6 || glu > 15 ? 'CRITICAL' : glu > 7.8 ? 'HIGH' : glu < 3.5 ? 'LOW' : 'NORMAL');
    addRow('Ionised Ca²⁺', ca, 'mmol/L', '1.15–1.35', ca > 1.5 || ca < 0.9 ? 'HIGH' : ca < 1.15 ? 'LOW' : 'NORMAL');
    addRow('Haemoglobin', hb, 'g/dL', 'Age-specific (neonate higher)', hb < 7.0 ? 'CRITICAL' : 'REQUIRES CONTEXT');
    addRow('FHbF', fhbf, '%', 'Neonate > 20%; Adult < 2%', fhbf > 20 ? 'REQUIRES CONTEXT' : 'NORMAL');
    addRow('pO₂', po2, 'mmHg', 'Highveld ~70–80 (on 21%)', po2 < 55 ? 'CRITICAL' : po2 < 70 ? 'LOW' : 'NORMAL');
    addRow('SpO₂ / sO₂', so2, '%', '≥ 94% (90–95% preterm)', so2 < 90 ? 'CRITICAL' : so2 < 94 ? 'LOW' : 'NORMAL');
    addRow('Albumin', alb, 'g/L', '35–50', alb < 25 ? 'LOW' : 'NORMAL');

    // Run existing verified Highveld BLOOD_GAS_MODULE as secondary check
    let engineRes = null;
    if (window.BLOOD_GAS_MODULE && typeof window.BLOOD_GAS_MODULE.analyzeBloodGas === 'function' && (ph != null || pco2 != null || hco3 != null)) {
      engineRes = window.BLOOD_GAS_MODULE.analyzeBloodGas({
        sampleType: (opts && opts.sampleType) || 'arterial',
        altitude: (opts && opts.altitude) || 'highveld',
        patientType: 'paediatric',
        fio2: (opts && opts.fio2) || '21',
        ph: ph != null ? String(ph) : '',
        pco2: pco2 != null ? String(pco2) : '',
        po2: po2 != null ? String(po2) : '',
        hco3: hco3 != null ? String(hco3) : '',
        hco3Type: 'actual',
        sbe: sbe != null ? String(sbe) : '',
        na: na != null ? String(na) : '',
        cl: cl != null ? String(cl) : '',
        k: k != null ? String(k) : '',
        albumin: alb != null ? String(alb) : '',
        lac: lac != null ? String(lac) : '',
        glu: glu != null ? String(glu) : '',
        hb: hb != null ? String(hb) : '',
        so2: so2 != null ? String(so2) : '',
        bil: '',
        ca: ca != null ? String(ca) : ''
      });
    }

    const missing = BLOOD_GAS_FIELDS.filter(f => num(v[f.key]) == null).map(f => f.label);

    if ((opts && opts.sampleType !== 'venous' && opts && opts.sampleType !== 'capillary') && po2 !== null && num(opts && opts.fio2) >= 21) {
      const fVal = num(opts.fio2);
      const pf = Math.round(po2 / (fVal / 100));
      calculations.push({
        label: 'P/F Ratio (Arterial)',
        result: `${pf} mmHg`,
        formula: 'PaO₂ / FiO₂',
        inputs: `${round1(po2)} mmHg ÷ ${round2(fVal / 100)}`,
        status: pf < 100 ? 'CRITICAL' : (pf < 300 ? 'HIGH' : 'NORMAL')
      });
    }

    return {
      valid: rows.length > 0,
      unit,
      raw: v,
      pco2MmHg: pco2,
      po2MmHg: po2,
      isSevereLactate: lac !== null && lac >= 4.0,
      rows,
      calculations,
      ag,
      corrAg,
      winters,
      correctedNa,
      primaryDisturbance,
      compensationStatus,
      isNeonatalContext,
      isSevereHyperK,
      isSevereHypoNa,
      isSaltWastingCahPattern,
      alerts,
      missing,
      engineRes
    };
  }

  // ============================================================================
  // DETERMINISTIC BLOOD TEST / LAB REPORT ENGINE (Checkpoint 1 Core Gate)
  // ============================================================================
  function parseLabMeta(text) {
    const src = String(text || '');
    const ageM = src.match(/\bAge\s*[:=]?\s*([0-9]+\s*(?:days?|weeks?|months?|mo|years?|yr|y)\b)/i);
    const dateM = src.match(/\bDate\s*[:=]?\s*(\d{4}-\d{2}-\d{2}|\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})/i);
    return { age: ageM ? ageM[1].trim() : '', date: dateM ? dateM[1].trim() : '' };
  }

  function classifyLabStatus(testName, valStr, refStr) {
    const n = num(String(valStr || '').replace(/[<>]/g, ''));
    const t = String(testName || '').toLowerCase();
    if (n == null) return 'REQUIRES CONTEXT';

    // Critical clinical danger thresholds (always flagged regardless of lab printout)
    if (/\b(potassium|k\+?)\b/.test(t) && (n >= 6.0 || n < 2.5)) return 'CRITICAL';
    if (/\b(sodium|na\+?)\b/.test(t) && (n < 125 || n > 155)) return 'CRITICAL';
    if (/\b(hb|haemoglobin|hemoglobin)\b/.test(t) && n < 7.0) return 'CRITICAL';
    if (/plat|plt/.test(t) && n < 50) return 'CRITICAL';
    if (/glu|hgt/.test(t) && (n < 2.6 || n > 18)) return 'CRITICAL';
    if (/\binr\b/.test(t) && n >= 2.0) return 'CRITICAL';

    if (!refStr) return 'REQUIRES CONTEXT';
    const rangeM = String(refStr).match(/(\d+(?:\.\d+)?)\s*[-–]\s*(\d+(?:\.\d+)?)/);
    if (rangeM) {
      const lo = parseFloat(rangeM[1]);
      const hi = parseFloat(rangeM[2]);
      if (n < lo) return 'LOW';
      if (n > hi) return 'HIGH';
      return 'NORMAL';
    }
    const ltM = String(refStr).match(/<\s*(\d+(?:\.\d+)?)/);
    if (ltM) return n >= parseFloat(ltM[1]) ? 'HIGH' : 'NORMAL';
    const gtM = String(refStr).match(/>\s*(\d+(?:\.\d+)?)/);
    if (gtM) return n <= parseFloat(gtM[1]) ? 'LOW' : 'NORMAL';
    return 'REQUIRES CONTEXT';
  }

  function parseLabTableText(text) {
    const lines = String(text || '').split(/\n+/);
    const rows = [];
    const lineRe = /^([A-Za-z][A-Za-z0-9\s+\-\/()]{1,28}?)[\s:=]+([<>]?\d+(?:\.\d+)?)\s*([A-Za-zµ%\/0-9\^\-]+)?(?:\s*\(?(?:Lab\s*)?(?:Paed\s*)?(?:Ref[:\s]*)?([<>]?\d+(?:\.\d+)?(?:\s*[-–]\s*\d+(?:\.\d+)?)?)\)?)?/i;
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.length > 140 || /^(synthetic|subject|sample|findings|question|age:|date:)/i.test(line)) continue;
      const m = line.match(lineRe);
      if (!m) continue;
      const test = m[1].trim();
      const value = m[2].trim();
      const unit = (m[3] || '').trim();
      const refRange = (m[4] || '').trim();
      const status = classifyLabStatus(test, value, refRange);
      rows.push({ test, value, unit, refRange, status });
    }
    return rows;
  }

  function explainLabParam(testName) {
    const t = String(testName || '').toLowerCase();
    for (const [k, desc] of Object.entries(LAB_GUIDE)) {
      if (new RegExp(`\\b${k}|${k}`, 'i').test(t)) return desc;
    }
    return 'Verify age-appropriate paediatric reference interval on the issuing NHLS / laboratory report.';
  }

  function computeLabsDeterministic(rows, meta) {
    const cleanRows = (rows || []).map(r => {
      const status = r.status || classifyLabStatus(r.test, r.value, r.refRange);
      return {
        parameter: r.test,
        result: `${r.value}${r.unit ? ' ' + r.unit : ''}`,
        refRange: r.refRange || 'Age-specific / N/A',
        status,
        raw: r
      };
    });

    const critical = cleanRows.filter(r => r.status === 'CRITICAL');
    const abnormal = cleanRows.filter(r => r.status === 'HIGH' || r.status === 'LOW');
    const patterns = [];

    const findVal = (re) => {
      const hit = cleanRows.find(r => re.test(r.parameter));
      return hit ? { row: hit, val: num(hit.raw.value) } : null;
    };
    const hb = findVal(/\bhb\b|haemoglobin/i);
    const mcv = findVal(/\bmcv\b/i);
    const creat = findVal(/creat/i);
    const urea = findVal(/urea/i);
    const k = findVal(/potassium|\bk\b/i);
    const na = findVal(/sodium|\bna\b/i);
    const crp = findVal(/\bcrp\b/i);
    const inr = findVal(/\binr\b/i);

    if (hb && (hb.row.status === 'CRITICAL' || hb.row.status === 'LOW')) {
      patterns.push(mcv && mcv.row.status === 'LOW'
        ? `Microcytic anaemia pattern (Hb ${hb.row.result}, MCV ${mcv.row.result}) — consider iron deficiency, chronic blood loss, or thalassaemia trait (confirm with reticulocyte count, peripheral smear, ferritin + CRP).`
        : `Anaemia (Hb ${hb.row.result}) — correlate with age-specific Hb norms, haemodynamic stability, and reticulocyte response.`);
    }
    if ((creat && creat.row.status === 'HIGH') || (urea && urea.row.status === 'HIGH')) {
      patterns.push(`Renal dysfunction / AKI pattern (Creatinine ${creat ? creat.row.result : 'N/A'}, Urea ${urea ? urea.row.result : 'N/A'}) — calculate height-based Bedside Schwartz eGFR, assess volume status, urine output, BP, and nephrotoxins.`);
    }
    if (k && (k.row.status === 'CRITICAL' || k.row.status === 'HIGH')) {
      patterns.push(`Hyperkalaemia (${k.row.result}) — perform urgent 12-lead ECG, exclude haemolysis on repeat specimen, and initiate cardioprotection per SA STG/APLS if K⁺ ≥ 6.0 mmol/L or ECG changes.`);
    }
    if (na && (na.row.status === 'CRITICAL' || na.row.status === 'LOW')) {
      patterns.push(`Hyponatraemia (${na.row.result}) — assess volume status, neurological signs, and cap Na⁺ rise at ≤ 8–10 mmol/L per 24 hours.`);
    }
    if (crp && crp.row.status === 'HIGH') {
      patterns.push(`Elevated inflammatory marker (CRP ${crp.row.result}) — non-specific; correlate with focus of infection, cultures, and clinical sepsis criteria.`);
    }
    if (inr && (inr.row.status === 'CRITICAL' || inr.row.status === 'HIGH')) {
      patterns.push(`Coagulopathy (INR ${inr.row.result}) — evaluate hepatic synthetic function, vitamin K deficiency, or DIC.`);
    }

    return {
      valid: cleanRows.length > 0,
      meta: meta || { age: '', date: '' },
      rows: cleanRows,
      critical,
      abnormal,
      patterns
    };
  }

  // ============================================================================
  // 6-CARD CLINICAL SYNTHESIS BUILDER (LOCAL DETERMINISTIC + AI ENHANCEMENT)
  // ============================================================================

  // ============================================================================
  // CHECKPOINT 2 — DETERMINISTIC PAEDIATRIC ECG ENGINE (AGE-BANDED + QTc)
  // ============================================================================
  const PAED_ECG_BANDS = [
    { id: 'neonate', label: 'Neonate (0–28 days)', minDays: 0, maxDays: 28, hr: [100, 180], svtFloor: 220, pr: [80, 160], qrsMax: 80, axis: [30, 180] },
    { id: 'infant', label: 'Infant (1–12 months)', minDays: 29, maxDays: 365, hr: [100, 160], svtFloor: 220, pr: [80, 160], qrsMax: 80, axis: [10, 120] },
    { id: 'toddler', label: 'Toddler (1–3 years)', minDays: 366, maxDays: 1095, hr: [90, 150], svtFloor: 180, pr: [90, 160], qrsMax: 85, axis: [0, 110] },
    { id: 'child', label: 'Child (3–8 years)', minDays: 1096, maxDays: 2920, hr: [70, 130], svtFloor: 180, pr: [100, 170], qrsMax: 90, axis: [0, 100] },
    { id: 'older_child', label: 'Older Child (8–12 years)', minDays: 2921, maxDays: 4380, hr: [65, 115], svtFloor: 180, pr: [110, 180], qrsMax: 100, axis: [0, 90] },
    { id: 'adolescent', label: 'Adolescent (12–18 years)', minDays: 4381, maxDays: 6935, hr: [60, 100], svtFloor: 160, pr: [120, 200], qrsMax: 110, axis: [-10, 90] }
  ];

  function resolvePaediatricEcgAgeBand(text) {
    const s = String(text || '');
    const mDays = s.match(/\b(\d{1,2})\s*[- ]?(?:day|days|d)(?:[- ]old)?\b/i);
    if (mDays) {
      const d = parseInt(mDays[1], 10);
      return PAED_ECG_BANDS.find(b => d >= b.minDays && d <= b.maxDays) || PAED_ECG_BANDS[0];
    }
    const mWks = s.match(/\b(\d{1,2})\s*[- ]?(?:week|weeks|wk|wks)(?:[- ]old)?\b/i);
    if (mWks) {
      const d = parseInt(mWks[1], 10) * 7;
      return PAED_ECG_BANDS.find(b => d >= b.minDays && d <= b.maxDays) || PAED_ECG_BANDS[1];
    }
    const mMos = s.match(/\b(\d{1,2})\s*[- ]?(?:month|months|mo|mos)(?:[- ]old)?\b/i);
    if (mMos) {
      const d = parseInt(mMos[1], 10) * 30;
      return PAED_ECG_BANDS.find(b => d >= b.minDays && d <= b.maxDays) || PAED_ECG_BANDS[1];
    }
    const mYrs = s.match(/\b(\d{1,2})\s*[- ]?(?:year|years|yr|yrs|yo|y\/o)(?:[- ]old)?\b/i);
    if (mYrs) {
      const d = parseInt(mYrs[1], 10) * 365;
      return PAED_ECG_BANDS.find(b => d >= b.minDays && d <= b.maxDays) || PAED_ECG_BANDS[5];
    }
    if (/\bneonate|newborn\b/i.test(s)) return PAED_ECG_BANDS[0];
    if (/\binfant\b/i.test(s)) return PAED_ECG_BANDS[1];
    return null;
  }

  function parseEcgText(text) {
    const s = String(text || '');
    const grabNum = (re) => {
      const m = s.match(re);
      return m ? m[1] : '';
    };
    const grabStr = (re) => {
      const m = s.match(re);
      return m ? m[1].trim() : '';
    };
    return {
      hr: grabNum(/(?:HR|Heart\s*Rate|Ventricular\s*Rate)\s*[:=]?\s*(\d{2,3})\s*(?:bpm|\/?min)?/i),
      pr: grabNum(/\bPR(?:\s*interval)?\s*[:=]?\s*(\d{2,3})\s*ms/i),
      qrs: grabNum(/\bQRS(?:\s*duration)?\s*[:=]?\s*(\d{2,3})\s*ms/i),
      qt: grabNum(/\bQT(?:\s*interval)?\s*[:=]?\s*(\d{2,3})\s*ms/i),
      rr: grabNum(/\bRR(?:\s*interval)?\s*[:=]?\s*(\d{2,4})\s*ms/i),
      axis: grabNum(/\bAxis\s*[:=]?\s*([+-]?\d{1,3})\s*(?:deg|°)?/i),
      speed: grabNum(/(?:Speed|Paper\s*Speed)\s*[:=]?\s*(\d{2}(?:\.\d)?)\s*mm\/s/i),
      calibration: grabNum(/(?:Calibration|Gain|Voltage)\s*[:=]?\s*(\d{1,2}(?:\.\d)?)\s*mm\/mV/i),
      rhythm: grabStr(/\bRhythm\s*[:=]\s*([^\n]+)/i),
      stT: grabStr(/\bST\s*\/?\s*T(?:\s*waves?)?\s*[:=]\s*([^\n]+)/i)
    };
  }

  function computeEcgDeterministic(rawEcg, contextText) {
    const band = resolvePaediatricEcgAgeBand(contextText);
    const hr = num(rawEcg.hr);
    const pr = num(rawEcg.pr);
    const qrs = num(rawEcg.qrs);
    const qt = num(rawEcg.qt);
    const rrMs = num(rawEcg.rr) || (hr && hr > 0 ? round1(60000 / hr) : null);
    const rrSec = rrMs ? rrMs / 1000 : null;
    const axis = num(rawEcg.axis);
    const speed = num(rawEcg.speed);
    const cal = num(rawEcg.calibration);

    const rows = [];
    const calculations = [];
    const alerts = [];
    const missing = [];

    if (speed !== null) {
      const stdSpeed = Math.abs(speed - 25) < 0.5;
      rows.push({ parameter: 'Paper Speed', result: `${speed} mm/s`, refRange: '25 mm/s (standard)', status: stdSpeed ? 'NORMAL' : 'HIGH', badge: 'EXTRACTED' });
      if (!stdSpeed) alerts.push({ level: 'HIGH', code: 'ECG_SPEED', text: `Non-standard paper speed (${speed} mm/s) — recalculate intervals and HR before acting.` });
    } else {
      rows.push({ parameter: 'Paper Speed', result: 'Not stated', refRange: '25 mm/s (verify)', status: 'REQUIRES CONTEXT', badge: 'EXTRACTED' });
      missing.push('Paper speed (confirm 25 mm/s)');
    }
    if (cal !== null) {
      const stdCal = Math.abs(cal - 10) < 0.5;
      rows.push({ parameter: 'Calibration', result: `${cal} mm/mV`, refRange: '10 mm/mV (standard)', status: stdCal ? 'NORMAL' : 'HIGH', badge: 'EXTRACTED' });
    } else {
      missing.push('Calibration gain (confirm 10 mm/mV)');
    }

    let isSvtPattern = false;
    let isSevereBrady = false;
    let isWideComplexTachy = false;
    if (hr !== null) {
      if (band) {
        let status = 'NORMAL';
        if (hr >= band.svtFloor) status = 'CRITICAL';
        else if (hr < 60 && (band.id === 'neonate' || band.id === 'infant')) status = 'CRITICAL';
        else if (hr > band.hr[1]) status = 'HIGH';
        else if (hr < band.hr[0]) status = 'LOW';
        rows.push({ parameter: 'Heart Rate', result: `${hr} bpm`, refRange: `${band.hr[0]}–${band.hr[1]} bpm (${band.label})`, status, badge: 'EXTRACTED' });
        if (hr >= band.svtFloor && (qrs === null || qrs <= band.qrsMax + 10) && !/wide/i.test(rawEcg.rhythm || '')) {
          isSvtPattern = true;
          alerts.push({ level: 'CRITICAL', code: 'PAED_SVT', text: `Suspected Paediatric SVT (HR ${hr} bpm ≥ ${band.svtFloor} bpm for ${band.label} with narrow QRS) — assess haemodynamic stability immediately per APLS 7e / SA STG.` });
        }
        if (hr > band.hr[1] && ((qrs !== null && qrs > band.qrsMax + 15) || /wide/i.test(rawEcg.rhythm || ''))) {
          isWideComplexTachy = true;
          alerts.push({ level: 'CRITICAL', code: 'PAED_VT', text: `Wide-complex tachycardia (HR ${hr} bpm, QRS ${qrs ? qrs + ' ms' : 'wide'}) — treat as Ventricular Tachycardia (VT) until proven otherwise per APLS 7e.` });
        }
        if (hr < 60 && (band.id === 'neonate' || band.id === 'infant' || band.id === 'toddler')) {
          isSevereBrady = true;
          alerts.push({ level: 'CRITICAL', code: 'PAED_BRADY', text: `Critical paediatric bradycardia (HR ${hr} bpm) — assess airway/oxygenation immediately; if poor perfusion with HR < 60 bpm start CPR per APLS 7e.` });
        }
      } else {
        rows.push({ parameter: 'Heart Rate', result: `${hr} bpm`, refRange: 'Age required (paed)', status: 'REQUIRES CONTEXT', badge: 'EXTRACTED' });
        alerts.push({ level: 'HIGH', code: 'ECG_NO_AGE', text: 'Patient age not supplied — paediatric ECG normal ranges (HR, PR, QRS, axis, T-wave polarity) vary substantially with age. Never apply adult cutoffs blindly.' });
        missing.push('Patient age (required for paediatric ECG norms)');
      }
    } else {
      missing.push('Heart rate (bpm)');
    }

    if (pr !== null) {
      if (band) {
        const st = pr > band.pr[1] ? 'HIGH' : (pr < band.pr[0] ? 'LOW' : 'NORMAL');
        rows.push({ parameter: 'PR Interval', result: `${pr} ms`, refRange: `${band.pr[0]}–${band.pr[1]} ms (${band.label})`, status: st, badge: 'EXTRACTED' });
        if (st === 'LOW') alerts.push({ level: 'HIGH', code: 'SHORT_PR', text: `Short PR interval (${pr} ms) — screen for ventricular pre-excitation (WPW delta wave).` });
        if (st === 'HIGH') alerts.push({ level: 'HIGH', code: 'LONG_PR', text: `Prolonged PR interval (${pr} ms) — first-degree AV block (consider myocarditis, rheumatic fever, hyperkalaemia, digoxin).` });
      } else {
        rows.push({ parameter: 'PR Interval', result: `${pr} ms`, refRange: 'Age required (paed)', status: 'REQUIRES CONTEXT', badge: 'EXTRACTED' });
      }
    }

    if (qrs !== null) {
      if (band) {
        const st = qrs > band.qrsMax + 20 ? 'CRITICAL' : (qrs > band.qrsMax ? 'HIGH' : 'NORMAL');
        rows.push({ parameter: 'QRS Duration', result: `${qrs} ms`, refRange: `≤ ${band.qrsMax} ms (${band.label})`, status: st, badge: 'EXTRACTED' });
      } else {
        rows.push({ parameter: 'QRS Duration', result: `${qrs} ms`, refRange: 'Age required (paed)', status: 'REQUIRES CONTEXT', badge: 'EXTRACTED' });
      }
    }

    if (axis !== null) {
      if (band) {
        const st = (axis < band.axis[0] || axis > band.axis[1]) ? 'HIGH' : 'NORMAL';
        rows.push({ parameter: 'QRS Axis', result: `${axis >= 0 ? '+' : ''}${axis}°`, refRange: `${band.axis[0]}° to +${band.axis[1]}° (${band.label})`, status: st, badge: 'EXTRACTED' });
      } else {
        rows.push({ parameter: 'QRS Axis', result: `${axis >= 0 ? '+' : ''}${axis}°`, refRange: 'Age required (paed)', status: 'REQUIRES CONTEXT', badge: 'EXTRACTED' });
      }
    }

    let qtcBazett = null;
    let qtcFridericia = null;
    let isLongQtc = false;
    if (qt !== null) {
      rows.push({ parameter: 'QT Interval (raw)', result: `${qt} ms`, refRange: 'Interpret via QTc', status: 'REQUIRES CONTEXT', badge: 'EXTRACTED' });
      if (rrSec && rrSec > 0) {
        qtcBazett = Math.round(qt / Math.sqrt(rrSec));
        qtcFridericia = Math.round(qt / Math.cbrt(rrSec));
        const qtcStatus = qtcBazett >= 500 ? 'CRITICAL' : (qtcBazett >= 460 ? 'HIGH' : 'NORMAL');
        calculations.push({
          label: 'QTc (Bazett)',
          result: `${qtcBazett} ms`,
          formula: 'QT / √(RR_sec)',
          inputs: `QT ${qt} ms, RR ${round2(rrSec)} s${hr ? ' (from HR ' + hr + ' bpm)' : ''}`,
          status: qtcStatus,
          assumption: hr && hr > 100 ? 'Bazett over-corrects at HR > 100 bpm; compare with Fridericia QTc.' : 'Standard paediatric QTc upper limit ~450–460 ms (neonate up to 470 ms).'
        });
        calculations.push({
          label: 'QTc (Fridericia)',
          result: `${qtcFridericia} ms`,
          formula: 'QT / ∛(RR_sec)',
          inputs: `QT ${qt} ms, RR ${round2(rrSec)} s`,
          status: qtcFridericia >= 500 ? 'CRITICAL' : (qtcFridericia >= 460 ? 'HIGH' : 'NORMAL'),
          assumption: 'More reliable than Bazett during paediatric tachycardia (HR > 100 bpm).'
        });
        rows.push({ parameter: 'QTc (Bazett)', result: `${qtcBazett} ms`, refRange: '< 450–460 ms (paed)', status: qtcStatus, badge: 'CALCULATED' });
        rows.push({ parameter: 'QTc (Fridericia)', result: `${qtcFridericia} ms`, refRange: '< 450–460 ms (paed)', status: qtcFridericia >= 500 ? 'CRITICAL' : (qtcFridericia >= 460 ? 'HIGH' : 'NORMAL'), badge: 'CALCULATED' });

        const effectiveQtc = (hr && hr > 120) ? qtcFridericia : qtcBazett;
        if (effectiveQtc >= 460) {
          isLongQtc = true;
          alerts.push({
            level: effectiveQtc >= 500 ? 'CRITICAL' : 'HIGH',
            code: 'LONG_QTC',
            text: `Prolonged QTc (${effectiveQtc} ms) — check serum K⁺, Mg²⁺, Ca²⁺, review QT-prolonging drugs (macrolides, ondansetron, antipsychotics), and arrange paediatric cardiology review.`
          });
        }
      }
    }

    const fullStr = `${rawEcg.rhythm || ''} ${rawEcg.stT || ''} ${contextText || ''}`;
    const isHyperKEcg = /peaked\s*t|tented\s*t|sine\s*wave|hyperkala?em/i.test(fullStr);
    if (isHyperKEcg) {
      alerts.push({ level: 'CRITICAL', code: 'ECG_HYPERK', text: 'Hyperkalaemia ECG pattern suspected (peaked T waves / conduction delay) — immediate IV Calcium Gluconate 10% cardioprotection + urgent serum K⁺ per SA STG.' });
    }

    if (rawEcg.rhythm) rows.push({ parameter: 'Rhythm Description', result: rawEcg.rhythm, refRange: 'Sinus rhythm', status: isSvtPattern || isWideComplexTachy ? 'CRITICAL' : (/sinus/i.test(rawEcg.rhythm) ? 'NORMAL' : 'REQUIRES CONTEXT'), badge: 'EXTRACTED' });
    if (rawEcg.stT) rows.push({ parameter: 'ST / T-Wave', result: rawEcg.stT, refRange: 'V1–V3 T-inv normal <8y', status: isHyperKEcg || /elevat/i.test(rawEcg.stT) ? 'CRITICAL' : 'REQUIRES CONTEXT', badge: 'EXTRACTED' });

    const rv1 = num(rawEcg.rV1mm);
    const sv1 = num(rawEcg.sV1mm);
    const rv6 = num(rawEcg.rV6mm);
    const sv6 = num(rawEcg.sV6mm);
    if (rv1 !== null) rows.push({ parameter: 'R in V1', result: `${rv1} mm`, refRange: 'Compare vs Park 98th% for age', status: rv1 > 20 ? 'HIGH' : 'NORMAL', badge: 'EXTRACTED' });
    if (sv1 !== null) rows.push({ parameter: 'S in V1', result: `${sv1} mm`, refRange: 'Compare vs Park 98th% for age', status: 'REQUIRES CONTEXT', badge: 'EXTRACTED' });
    if (rv6 !== null) rows.push({ parameter: 'R in V6', result: `${rv6} mm`, refRange: 'Compare vs Park 98th% for age', status: rv6 > 25 ? 'HIGH' : 'NORMAL', badge: 'EXTRACTED' });
    if (sv6 !== null) rows.push({ parameter: 'S in V6', result: `${sv6} mm`, refRange: 'Compare vs Park 98th% for age', status: sv6 > 12 ? 'HIGH' : 'NORMAL', badge: 'EXTRACTED' });

    const ecgMod = (window.HUB_CURATED && window.HUB_CURATED.procedures_imaging && window.HUB_CURATED.procedures_imaging.modules || []).find(m => m.id === 'paediatric-ecg');
    const ageNormsList = (ecgMod && Array.isArray(ecgMod.age_norms)) ? ecgMod.age_norms : [];
    const matchedBookNorm = (() => {
      if (!band || !ageNormsList.length) return null;
      const mapId = { neonate: '0-1m', infant: '1-3m', toddler: '1-3y', child: '3-5y', older_child: '8-12y', adolescent: '12-16y' };
      return ageNormsList.find(n => n.id === mapId[band.id]) || ageNormsList[0];
    })();

    const bookRv1Max = matchedBookNorm ? Math.max(num(matchedBookNorm.rv1_m) || 20, num(matchedBookNorm.rv1_f) || 20) : null;
    const bookRv6Max = matchedBookNorm ? Math.max(num(matchedBookNorm.rv6_m) || 22, num(matchedBookNorm.rv6_f) || 22) : null;
    const bookSv6Max = matchedBookNorm ? Math.max(num(matchedBookNorm.sv6_m) || 10, num(matchedBookNorm.sv6_f) || 10) : null;

    const rvhDetected = (rv1 !== null && bookRv1Max !== null && rv1 > bookRv1Max) ||
      (sv6 !== null && bookSv6Max !== null && sv6 > bookSv6Max) ||
      /upright\s*t.*v1|rsr|qR.*v1/i.test(`${rawEcg.tWaveV1 || ''} ${rawEcg.rsrV1 || ''} ${rawEcg.stT || ''}`);
    const lvhDetected = (rv6 !== null && bookRv6Max !== null && rv6 > bookRv6Max) ||
      (sv1 !== null && rv6 !== null && (sv1 + rv6) > 45);
    const alcapaFlag = /alcapa|deep\s*q.*(i|avl)/i.test(`${rawEcg.qWaves || ''} ${contextText || ''}`);
    const wpWFlag = (pr !== null && band && pr < band.pr[0]) || /delta/i.test(`${rawEcg.deltaWave || ''} ${rawEcg.rhythm || ''} ${contextText || ''}`);
    const superiorAxis = axis !== null && axis < -30;

    const pointByPoint = [
      {
        step: '1. Technical Quality & Calibration',
        status: (speed !== null && Math.abs(speed - 25) >= 0.5) || (cal !== null && Math.abs(cal - 10) >= 0.5) ? 'ABNORMAL' : (speed !== null && cal !== null ? 'NORMAL' : 'CHECK'),
        finding: `Speed: ${speed !== null ? speed + ' mm/s' : 'Not confirmed'} • Gain: ${cal !== null ? cal + ' mm/mV' : 'Not confirmed'}.`,
        bookRule: 'Mikrou 2021 / Park: Confirm 25 mm/s (1 small box = 40 ms, 1 big box = 200 ms) and 10 mm/mV (half-standard 5 mm/mV halves voltage cutoffs!). Check Lead I & aVR for limb-lead reversal (P/QRS should be negative in aVR).',
        checkNext: 'Verify calibration square wave at left edge (2 big boxes tall = 10 mm/mV) and check aVR is negative.'
      },
      {
        step: '2. Heart Rate & Age-Band Norms',
        status: isSvtPattern || isSevereBrady || isWideComplexTachy ? 'CRITICAL' : (hr !== null && band ? (hr > band.hr[1] || hr < band.hr[0] ? 'ABNORMAL' : 'NORMAL') : 'CHECK'),
        finding: hr !== null ? `HR ${hr} bpm${band ? ` vs ${band.label} normal ${band.hr[0]}–${band.hr[1]} bpm` : ' (Age required for paediatric range)'}.` : 'HR not extracted — compute 1500 / RR (small boxes) or 300 / big boxes.',
        bookRule: `APLS / Park: ${band ? `${band.label} normal HR ${band.hr[0]}–${band.hr[1]} bpm; SVT threshold ≥ ${band.svtFloor} bpm.` : 'Never apply adult 60–100 bpm norms to children.'}`,
        checkNext: 'Count RR interval in small boxes if irregular (measure across 6 seconds × 10).'
      },
      {
        step: '3. Rhythm & P-Wave Axis',
        status: isSvtPattern || isWideComplexTachy ? 'CRITICAL' : (/sinus/i.test(rawEcg.rhythm || '') ? 'NORMAL' : 'CHECK'),
        finding: `${rawEcg.rhythm || 'Rhythm not stated'}${rawEcg.pWaveAxis ? ' • P-axis: ' + rawEcg.pWaveAxis : ''}.`,
        bookRule: 'Sinus rhythm requires: (1) P before every QRS, (2) uniform PR, (3) upright P in I & aVF (axis 0°–90°). Inverted P in II/III/aVF = low atrial rhythm; inverted P in I = situs inversus or lead reversal.',
        checkNext: 'Check Lead II & V1 for P-wave visibility; in SVT look for retrograde P waves buried in ST/T.'
      },
      {
        step: '4. P-Waves (Atrial Enlargement)',
        status: /rae|lae|peaked|m-shaped|pulmonale|mitrale/i.test(rawEcg.pMorphology || '') ? 'ABNORMAL' : (rawEcg.pMorphology ? 'NORMAL' : 'CHECK'),
        finding: rawEcg.pMorphology || 'P-wave height & duration not yet measured.',
        bookRule: `Park: RAE (P-pulmonale) = peaked P > 2.5 mm in Lead II (Ebstein, PS, PHTN). LAE (P-mitrale) = wide/notched P > ${matchedBookNorm ? matchedBookNorm.p_m : '100–120'} ms or deep negative terminal P in V1 (L→R shunt, MR/MS).`,
        checkNext: 'Measure P height in Lead II (< 2.5 mm) and P width/terminal negativity in V1.'
      },
      {
        step: '5. PR Interval & AV Conduction',
        status: wpWFlag ? 'CRITICAL' : (pr !== null && band ? (pr > band.pr[1] || pr < band.pr[0] ? 'ABNORMAL' : 'NORMAL') : 'CHECK'),
        finding: pr !== null ? `PR ${pr} ms${band ? ` (normal ${band.pr[0]}–${band.pr[1]} ms for ${band.label})` : ''}${rawEcg.deltaWave ? ' • Delta wave: ' + rawEcg.deltaWave : ''}.` : 'PR interval not yet measured.',
        bookRule: 'Short PR (< lower limit for age) + slurred QRS upstroke (delta wave) = WPW / GSD. Prolonged PR = 1° AV block (Acute Rheumatic Fever, myocarditis, Lyme, digoxin, hyperK). Variable PR = Wenckebach / CHB.',
        checkNext: 'Inspect QRS upstroke in V4–V6/I/II for delta waves and confirm 1:1 AV conduction.'
      },
      {
        step: '6. QRS Axis & Hemiblocks',
        status: superiorAxis ? 'CRITICAL' : (axis !== null && band ? ((axis < band.axis[0] || axis > band.axis[1]) ? 'ABNORMAL' : 'NORMAL') : 'CHECK'),
        finding: axis !== null ? `QRS Axis ${axis >= 0 ? '+' : ''}${axis}°${band ? ` (normal ${band.axis[0]}° to +${band.axis[1]}°)` : ''}.` : 'QRS Axis not extracted — check net QRS polarity in Leads I & aVF.',
        bookRule: 'Park: Axis shifts from +125° at birth (+30° to +180°) to +50° by age 3 yr (−10° to +110°). Superior / Northwest axis (−90° to −180° / LAD) is ABNORMAL → AVSD (endocardial cushion defect), Tricuspid Atresia, large VSD!',
        checkNext: 'Lead I (+) & aVF (+) = Normal; I (−) & aVF (+) = RAD; I (+) & aVF (−) = LAD (check Lead II).'
      },
      {
        step: '7. QRS Duration, Q-Waves & Chamber Voltages (RVH / LVH)',
        status: alcapaFlag || isWideComplexTachy ? 'CRITICAL' : (rvhDetected || lvhDetected || (qrs !== null && band && qrs > band.qrsMax) ? 'ABNORMAL' : 'CHECK'),
        finding: `QRS ${qrs !== null ? qrs + ' ms' : '—'}${rv1 !== null ? ` • R-V1 ${rv1} mm` : ''}${sv1 !== null ? ` • S-V1 ${sv1} mm` : ''}${rv6 !== null ? ` • R-V6 ${rv6} mm` : ''}${sv6 !== null ? ` • S-V6 ${sv6} mm` : ''}${rawEcg.qWaves ? ' • Q-waves: ' + rawEcg.qWaves : ''}.`,
        bookRule: `Park 98th%${matchedBookNorm ? ` (${matchedBookNorm.label}): R-V1 ≤ ${bookRv1Max} mm, R-V6 ≤ ${bookRv6Max} mm, S-V6 ≤ ${bookSv6Max} mm` : ''}. Deep Q in I & aVL (> 2 mm deep, > 40 ms wide) = ALCAPA! Q in V1–V3 = ccTGA/severe RVH. Low limb voltage (< 5 mm) = pericardial effusion, myocarditis, DCM, hypothyroidism.`,
        checkNext: 'Measure R & S in V1 and V6; check I & aVL for pathological Q waves; check V1 for rSR′ (ASD / iRBBB).'
      },
      {
        step: '8. ST Segments, T-Waves (V1–V6) & U-Waves',
        status: isHyperKEcg || /elevat/i.test(rawEcg.stSegment || rawEcg.stT || '') ? 'CRITICAL' : (rvhDetected ? 'ABNORMAL' : 'CHECK'),
        finding: `${rawEcg.stSegment || rawEcg.stT || 'ST/T not fully described'}${rawEcg.tWaveV1 ? ' • V1 T: ' + rawEcg.tWaveV1 : ''}${rawEcg.tWaveV5V6 ? ' • V5–V6 T: ' + rawEcg.tWaveV5V6 : ''}${rawEcg.uWaves ? ' • U-waves: ' + rawEcg.uWaves : ''}.`,
        bookRule: 'Mikrou 2021 / Park: V1 T-wave MUST be inverted from Day 7 to ~10 years (upright T in V1 = RVH!). V5–V6 T-waves are NEVER normally inverted. Concave ST elevation = pericarditis; convex = ischaemia; sagging ST = digoxin; peaked T = hyperK; flat T + U-wave = hypoK.',
        checkNext: 'Explicitly check T-wave direction in V1 (inverted vs upright) and V5–V6 (upright vs inverted).'
      },
      {
        step: '9. QT / Dual QTc & Book-Matched Differentials',
        status: isLongQtc ? 'CRITICAL' : (qtcBazett ? (qtcBazett < 370 ? 'ABNORMAL' : 'NORMAL') : 'CHECK'),
        finding: qtcBazett ? `QT ${qt} ms → QTc Bazett ${qtcBazett} ms | Fridericia ${qtcFridericia} ms.` : (qt ? `Raw QT ${qt} ms (enter HR/RR to calculate QTc).` : 'QT interval not yet measured (measure in Lead II or V5 from QRS onset to T-wave end via tangent method).'),
        bookRule: 'Normal QTc ≤ 440 ms (≤ 450 ms adolescent F, ≤ 460 ms neonate); ≥ 460 ms = prolonged (LQTS / hypoK / hypoCa / hypoMg / drugs); ≥ 500 ms = high Torsades risk; < 370 ms = Short QT. Use Fridericia when HR > 100 bpm.',
        checkNext: `${rawEcg.patternImpression ? 'Pattern noted: ' + rawEcg.patternImpression : 'Correlate voltages, axis, and intervals with age and bedside haemodynamics.'}`
      }
    ];

    const leadReversalSuspected = /lead\s*reversal|electrode\s*(?:reversal|misplacement)|limb[- ]lead|ra[- ]ll|la[- ]ra/i.test(String(contextText || '') + ' ' + (rawEcg.leadReversal || '') + ' ' + (rawEcg.patternImpression || ''));
    const ecgDifferentials = [];
    if (rvhDetected || /upright/i.test(rawEcg.tWaveV1 || '')) {
      ecgDifferentials.push(
        { dx: 'Pulmonary hypertension', mech: 'Increased RV afterload' },
        { dx: 'Pulmonary valve stenosis', mech: 'RV pressure overload' },
        { dx: 'Large VSD', mech: 'Elevated pulmonary and RV pressures' },
        { dx: 'Tetralogy of Fallot', mech: 'RV outflow tract obstruction' },
        { dx: 'Physiological RV dominance', mech: 'Normal infantile transitional physiology (if V1 T wave is inverted)' }
      );
    }
    if (isSvtPattern) {
      ecgDifferentials.push(
        { dx: 'AVRT (orthodromic / WPW)', mech: 'Accessory pathway re-entry (most common in infants)' },
        { dx: 'AVNRT', mech: 'Dual AV nodal pathway re-entry (older children)' },
        { dx: 'Sinus tachycardia', mech: 'Fever, pain, hypovolaemia, sepsis, or shock (check P-wave axis & beat-to-beat variability)' }
      );
    }
    if (superiorAxis) {
      ecgDifferentials.push(
        { dx: 'Complete AVSD (endocardial cushion defect)', mech: 'Inferiorly displaced conduction system (especially Trisomy 21)' },
        { dx: 'Tricuspid atresia', mech: 'Hypoplastic RV + dominant LV forces' }
      );
    }
    if (isLongQtc) {
      ecgDifferentials.push(
        { dx: 'Congenital Long QT Syndrome (LQTS)', mech: 'Cardiac ion channelopathy (KCNQ1, KCNH2, SCN5A)' },
        { dx: 'Electrolyte / Drug-induced QT prolongation', mech: 'Hypokalaemia, hypocalcaemia, hypomagnesaemia, macrolides, ondansetron' }
      );
    }
    if (alcapaFlag) {
      ecgDifferentials.push(
        { dx: 'ALCAPA (anomalous LCA from PA)', mech: 'Anterolateral myocardial ischaemia (deep Q in I, aVL, V5–V6)' }
      );
    }

    const impressionParts = [];
    if (isSvtPattern) impressionParts.push(`Regular narrow-complex tachycardia at ${hr} bpm — paediatric SVT until proven otherwise`);
    else if (isWideComplexTachy) impressionParts.push(`Wide-complex tachycardia (QRS ${qrs} ms) — treat as VT until proven otherwise`);
    else if (isSevereBrady) impressionParts.push(`Critical bradycardia (${hr} bpm) — exclude hypoxia immediately`);
    else if (hr !== null && band) impressionParts.push(`${rawEcg.rhythm || 'Probable sinus rhythm'} at ${hr} bpm (${hr <= band.hr[1] && hr >= band.hr[0] ? 'normal to upper-normal for ' + band.label : (hr > band.hr[1] ? 'tachycardic for ' + band.label : 'bradycardic for ' + band.label)})`);
    else if (hr !== null) impressionParts.push(`${rawEcg.rhythm || 'Rhythm'} at ${hr} bpm (enter age to apply paediatric rate norms)`);
    if (rvhDetected) impressionParts.push('dominant R wave in V1 / possible RVH');
    if (lvhDetected) impressionParts.push('LVH voltage criteria');
    if (superiorAxis) impressionParts.push('abnormal superior / left axis deviation');
    if (isLongQtc) impressionParts.push(`prolonged QTc (Bazett ${qtcBazett} ms)`);
    if (leadReversalSuspected) impressionParts.push('suspected limb-lead reversal (repeat ECG with verified electrodes)');

    const seniorImpression = rawEcg.patternImpression || (impressionParts.length ? impressionParts.join(', ') + '.' : 'Paediatric 12-lead ECG — enter age and key measurements or connect Vision AI for waveform extraction.');
    const clinicalQuestions = rawEcg.clinicalQuestions || (
      rvhDetected || superiorAxis
        ? 'Does this child have a murmur, parasternal heave, respiratory distress, poor weight gain, hepatomegaly, or differential pre/post-ductal saturations?'
        : (isSvtPattern ? 'Is the child haemodynamically stable (alert, good perfusion, normal BP) or shocked? Any prior episodes or pre-excitation?' : 'Are there murmurs, syncope, palpitations, family history of sudden death, or electrolyte/drug triggers?')
    );

    return {
      valid: rows.length > 0 || pointByPoint.length > 0,
      ageBand: band,
      matchedBookNorm,
      hr, pr, qrs, qt, rrMs, axis, speed, cal,
      rv1, sv1, rv6, sv6,
      qtcBazett, qtcFridericia,
      isSvtPattern, isSevereBrady, isWideComplexTachy, isLongQtc, isHyperKEcg,
      rvhDetected, lvhDetected, alcapaFlag, wpWFlag, superiorAxis,
      leadReversalSuspected,
      ecgDifferentials,
      seniorImpression,
      machineCritique: rawEcg.machineCritique || '',
      clinicalQuestions,
      pointByPoint,
      rows: san().sortRowsAbnormalFirst(rows),
      calculations,
      alerts,
      missing
    };
  }

  // ============================================================================
  // CHECKPOINT 2 — DETERMINISTIC PAEDIATRIC X-RAY & IMAGING ENGINE
  // ============================================================================
  function computeImagingDeterministic(text, hasImage) {
    const s = String(text || '');
    const isUnsupported = detectUnsupportedImaging(s);
    const rows = [];
    const alerts = [];
    const findings = [];
    const differentials = [];
    const missing = [];

    if (isUnsupported) {
      alerts.push({ level: 'CRITICAL', code: 'UNSUPPORTED_IMAGING', text: 'Diagnostic interpretation withheld: CT, MRI, and ultrasound are outside validated scanner scope. Refer for formal radiological / specialist reporting.' });
      return { valid: false, isUnsupportedImaging: true, hasImage: !!hasImage, rows, alerts, findings, differentials, missing };
    }

    if (!hasImage) {
      alerts.push({ level: 'HIGH', code: 'CXR_NO_IMAGE', text: 'No radiograph image attached (worksheet/text mode only) — never use OCR alone to interpret an X-ray. Attach the radiograph photo for Gemini Vision visual assessment.' });
    }

    const projMatch = s.match(/\b(AP\s*erect|PA\s*erect|AP\s*supine|AP\b|PA\b|lateral|supine|erect)\b/i);
    const rotMatch = s.match(/Rotation\s*[:=]\s*([^|\n]+)/i);
    const inspMatch = s.match(/Inspiration\s*[:=]\s*([^|\n]+)/i);
    const penMatch = s.match(/Penetration\s*[:=]\s*([^|\n]+)/i);
    const tubeMatch = s.match(/(?:Tubes?\s*\/?\s*Lines?|ETT|NG\s*tube|UAC|UVC)\s*[:=]\s*([^|\n]+)/i);

    rows.push({
      parameter: 'Projection / View',
      result: projMatch ? projMatch[1].trim() : 'Not stated',
      refRange: 'Note AP magnifies CTR',
      status: projMatch ? (/AP|supine/i.test(projMatch[1]) ? 'REQUIRES CONTEXT' : 'NORMAL') : 'REQUIRES CONTEXT',
      badge: 'EXTRACTED'
    });
    if (rotMatch) rows.push({ parameter: 'Rotation', result: rotMatch[1].trim(), refRange: 'Clavicles equidistant', status: /minimal|none|centred|centered|good/i.test(rotMatch[1]) ? 'NORMAL' : 'REQUIRES CONTEXT', badge: 'EXTRACTED' });
    if (inspMatch) rows.push({ parameter: 'Inspiration', result: inspMatch[1].trim(), refRange: '8–9 posterior ribs', status: /[89]|adequate|good/i.test(inspMatch[1]) ? 'NORMAL' : 'REQUIRES CONTEXT', badge: 'EXTRACTED' });
    if (penMatch) rows.push({ parameter: 'Penetration', result: penMatch[1].trim(), refRange: 'Vertebrae faintly seen', status: /adequate|good|normal/i.test(penMatch[1]) ? 'NORMAL' : 'REQUIRES CONTEXT', badge: 'EXTRACTED' });
    if (tubeMatch) rows.push({ parameter: 'Tubes & Lines', result: tubeMatch[1].trim(), refRange: 'Verify tip positions', status: /none|normal|satisfactory/i.test(tubeMatch[1]) ? 'NORMAL' : 'HIGH', badge: 'EXTRACTED' });
    if (!projMatch && !rotMatch && !inspMatch) missing.push('Technical adequacy (RIPE: Rotation, Inspiration, Penetration, Projection)');

    if (/tension\s*pneumothorax|mediastinal\s*shift|tracheal\s*deviation/i.test(s)) {
      rows.push({ parameter: 'Pleura / Mediastinum', result: 'Suspected tension pneumothorax / shift', refRange: 'Midline trachea', status: 'CRITICAL', badge: 'EXTRACTED' });
      alerts.push({ level: 'CRITICAL', code: 'CXR_TENSION_PTX', text: 'Suspected tension pneumothorax / mediastinal shift — immediate clinical needle decompression (APLS 7e) followed by intercostal drain.' });
      findings.push('Possible tension pneumothorax / mediastinal shift');
      differentials.push('Tension pneumothorax (immediate life-threatening emergency)');
    } else if (/pneumothorax/i.test(s) && !/no\s+pneumothorax/i.test(s)) {
      rows.push({ parameter: 'Pleura', result: 'Pneumothorax described', refRange: 'Lung markings to periphery', status: 'CRITICAL', badge: 'EXTRACTED' });
      alerts.push({ level: 'CRITICAL', code: 'CXR_PTX', text: 'Pneumothorax flagged — assess SpO₂, respiratory distress, and haemodynamics urgently.' });
      findings.push('Pneumothorax');
      differentials.push('Pneumothorax (spontaneous, post-procedural, or barotrauma)');
    }

    if (/consolidation|air\s*bronchogram|lobar\s*opacit/i.test(s)) {
      rows.push({ parameter: 'Lung Parenchyma', result: 'Focal consolidation / air bronchograms', refRange: 'Clear lung fields', status: 'HIGH', badge: 'EXTRACTED' });
      findings.push('Focal alveolar consolidation / air bronchograms');
      differentials.push('Bacterial community-acquired pneumonia (SA Paediatric STG Ch 15)');
    }
    if (/hilar|mediastinal\s*lymph|adenopath|miliary/i.test(s)) {
      rows.push({ parameter: 'Hila / Mediastinum', result: /miliary/i.test(s) ? 'Miliary nodular pattern' : 'Hilar / mediastinal fullness', refRange: 'Normal hilar contours', status: /miliary/i.test(s) ? 'CRITICAL' : 'HIGH', badge: 'EXTRACTED' });
      findings.push(/miliary/i.test(s) ? 'Miliary pattern' : 'Hilar / mediastinal fullness');
      differentials.push('Paediatric Pulmonary Tuberculosis (high SA burden — check TB contact, TST/IGRA, Xpert Ultra, HIV status per SA STG)');
    }
    if (/pleural\s*effusion|blunting\s*of\s*costophrenic|meniscus/i.test(s) && !/no\s+(?:pleural\s+)?effusion/i.test(s)) {
      rows.push({ parameter: 'Pleural Space', result: 'Pleural effusion / CP angle blunting', refRange: 'Sharp CP angles', status: 'HIGH', badge: 'EXTRACTED' });
      findings.push('Pleural effusion');
      differentials.push('Parapneumonic effusion / empyema or TB pleural effusion (consider bedside ultrasound confirmation)');
    }
    if (/hyperinflat|flattened\s*diaphragm|peribronchial/i.test(s)) {
      rows.push({ parameter: 'Lung Volumes / Airways', result: 'Hyperinflation / peribronchial thickening', refRange: 'Normal lung volumes', status: 'HIGH', badge: 'EXTRACTED' });
      findings.push('Hyperinflation / airway wall thickening');
      differentials.push('Acute viral bronchiolitis or acute asthma exacerbation (SA Paediatric STG)');
    }
    if (/cardiomegal|pulmonary\s*oedema|bat[- ]wing/i.test(s) && !/normal\s+(?:cardiac|heart)/i.test(s)) {
      rows.push({ parameter: 'Cardiomediastinal', result: 'Cardiomegaly / pulmonary oedema', refRange: 'CTR < 0.55 infant, < 0.50 child (PA)', status: 'HIGH', badge: 'EXTRACTED' });
      findings.push('Cardiomegaly / pulmonary venous congestion');
      differentials.push('Congestive cardiac failure / congenital heart disease / myocarditis (note: AP view artificially widens CTR)');
    }

    const isNec = /pneumatosis|portal\s*venous\s*gas|rigler|double[- ]wall|football\s*sign|nec/i.test(s);
    const isMalrot = /double\s*bubble|malrotation|volvulus|corkscrew/i.test(s);
    const isCdh = /congenital\s*diaphragmatic|cdh|bowel\s*loops?\s*in\s*(?:chest|thorax|hemithorax)/i.test(s);
    const isRds = /rds|hyaline\s*membrane|ground[- ]glass.*air\s*bronchogram|reticulogranular/i.test(s);
    const isTtn = /ttn|transient\s*tachypnoea|fluid\s*in\s*(?:horizontal\s*)?fissure/i.test(s);
    const isNaiBone = /posterior\s*rib\s*fracture|metaphyseal\s*corner|bucket[- ]handle|salter[- ]harris|nai/i.test(s);

    if (isNec) {
      rows.push({ parameter: 'Abdominal / NEC', result: 'Pneumatosis / Portal venous gas / Free air', refRange: 'Normal bowel gas', status: 'CRITICAL', badge: 'EXTRACTED' });
      alerts.push({ level: 'CRITICAL', code: 'AXR_NEC', text: 'NEC / bowel perforation signs flagged — NPO, NGT free drainage, triple IV antibiotics (Amp + Gent + Metronidazole), urgent paediatric surgery.' });
      findings.push('NEC / pneumatosis / free air features');
      differentials.push('Necrotising Enterocolitis (Bell Stage II/III) or intestinal perforation');
    }
    if (isMalrot) {
      rows.push({ parameter: 'Abdominal / Obstruction', result: 'Double-bubble / Malrotation pattern', refRange: 'Normal gas distribution', status: 'CRITICAL', badge: 'EXTRACTED' });
      alerts.push({ level: 'CRITICAL', code: 'AXR_VOLVULUS', text: 'Suspected proximal obstruction / malrotation-volvulus — surgical emergency; NPO, NGT, IV resuscitation, urgent surgical consult.' });
      findings.push('Double-bubble / proximal bowel obstruction');
      differentials.push('Malrotation with midgut volvulus or duodenal atresia');
    }
    if (isCdh) {
      rows.push({ parameter: 'Thorax / Diaphragm', result: 'Bowel loops in hemithorax (CDH)', refRange: 'Intact hemidiaphragms', status: 'CRITICAL', badge: 'EXTRACTED' });
      alerts.push({ level: 'CRITICAL', code: 'CXR_CDH', text: 'Suspected Congenital Diaphragmatic Hernia — immediate intubation (NO bag-mask PPV!), large-bore NGT decompression, gentle ventilation.' });
      findings.push('Suspected CDH');
      differentials.push('Congenital Diaphragmatic Hernia (Bochdalek left > right)');
    }
    if (isRds) {
      rows.push({ parameter: 'Neonatal Lung', result: 'Ground-glass + air bronchograms (RDS)', refRange: 'Clear aerated lungs', status: 'HIGH', badge: 'EXTRACTED' });
      findings.push('Ground-glass opacification with air bronchograms (RDS)');
      differentials.push('Neonatal Respiratory Distress Syndrome (surfactant deficiency — CPAP / INSURE / LISA)');
    }
    if (isTtn) {
      rows.push({ parameter: 'Neonatal Lung', result: 'Fluid in fissures / perihilar streaking (TTN)', refRange: 'Clear fissures', status: 'HIGH', badge: 'EXTRACTED' });
      findings.push('Fluid in horizontal fissure / hyperinflation (TTN)');
      differentials.push('Transient Tachypnoea of the Newborn (TTN — supportive O₂ / CPAP, resolves 24–72 h)');
    }
    if (isNaiBone) {
      rows.push({ parameter: 'MSK / Bones', result: 'High-specificity fracture / physeal injury', refRange: 'Intact cortex & physis', status: 'CRITICAL', badge: 'EXTRACTED' });
      alerts.push({ level: 'CRITICAL', code: 'MSK_NAI', text: 'Posterior rib or metaphyseal corner/bucket-handle fractures have high specificity for Non-Accidental Injury (NAI) — Form 22 & skeletal survey (< 2 yr) required.' });
      findings.push('High-specificity paediatric fracture pattern');
      differentials.push('Non-Accidental Injury (NAI) or Salter-Harris physeal injury');
    }

    if (!findings.length) {
      rows.push({ parameter: 'Radiographic Features', result: 'Awaiting visual review', refRange: '7-domain I ♥ RICE check', status: 'REQUIRES CONTEXT', badge: 'EXTRACTED' });
    }

    const imgV = state.imagingValues || {};
    const studyType = imgV.studyType || (/abdo|axr|supine\s*abdomen|nec|volvulus/i.test(s) ? 'axr' : (/msk|bone|fracture|wrist|femur|humerus|rib/i.test(s) ? 'msk' : 'cxr'));
    const hasPtx = /pneumothorax|mediastinal\s*shift/i.test(s) && !/no\s+pneumothorax/i.test(s);

    const pointByPoint = [
      {
        step: '1. Technical Quality (I ♥ RICE)',
        status: projMatch || rotMatch || inspMatch || penMatch ? 'NORMAL' : 'CHECK',
        finding: `Study: ${studyType.toUpperCase()} • View: ${imgV.projection || (projMatch ? projMatch[1].trim() : 'Confirm AP/PA/Lateral')} • Rotation: ${imgV.rotation || (rotMatch ? rotMatch[1].trim() : 'Check clavicles')} • Inspiration: ${imgV.inspiration || (inspMatch ? inspMatch[1].trim() : 'Count 6 ant / 8–9 post ribs')}.`,
        bookRule: 'Kashiram 2025 / Brody: AP supine films magnify the heart & widen the superior mediastinum. Horizontal rotation makes the side turned toward appear darker. Adequate inspiration = 6 anterior or 8–9 posterior ribs.',
        checkNext: 'Confirm L/R marker, age, projection (AP vs PA), and whether a lateral CXR is needed (mandatory for SA TB!).'
      },
      {
        step: '2. Lines, Tubes & Devices FIRST',
        status: tubeMatch || imgV.linesTubes ? (/normal|satisfactory|good|none/i.test(imgV.linesTubes || (tubeMatch ? tubeMatch[1] : '')) ? 'NORMAL' : 'ABNORMAL') : 'CHECK',
        finding: imgV.linesTubes || (tubeMatch ? tubeMatch[1].trim() : 'Verify every ETT, NG/OG, UVC, UAC, PICC, and ICD tip before reading lungs/abdomen.'),
        bookRule: 'SA Procedure Sheet #22: ETT = T2–T3 (neonate) / 1–2 cm above carina; NGT = clearly below diaphragm in stomach; UVC = IVC–RA junction (T8–T9, NEVER portal vein); UAC = High T6–T9 or Low L3–L4 (NEVER L1 renal arteries).',
        checkNext: 'Trace each tube from entry to tip; check for coiled NGT or right mainstem ETT.'
      },
      {
        step: '3. Airway, Mediastinum & Infant Thymus',
        status: /hilar|mediastinal|doughnut|adenopath|tracheal\s*dev/i.test(s + ' ' + (imgV.airwayMediastinum || '')) ? 'ABNORMAL' : (imgV.airwayMediastinum ? 'NORMAL' : 'CHECK'),
        finding: imgV.airwayMediastinum || (/hilar|mediastinal|adenopath/i.test(s) ? 'Hilar/mediastinal fullness noted — evaluate for SA TB adenopathy vs thymus.' : 'Check trachea, carina, paratracheal stripe, and thymic contour.'),
        bookRule: 'SA NDoH TB Priority: Look for hilar/mediastinal nodes ("doughnut sign" inferior/posterior to bronchus intermedius on lateral CXR) and tracheal compression. In < 2–3 yr, normal thymus shows a wavy "sail sign" (does NOT compress airway).',
        checkNext: 'Check tracheal air column for buckling (normal expiratory) vs true deviation/compression.'
      },
      {
        step: '4. Cardiac Silhouette & Pulmonary Vascularity',
        status: /cardiomegal|bat[- ]wing|oedema|plethora|oligaemia/i.test(s + ' ' + (imgV.heartCtr || '')) ? 'ABNORMAL' : (imgV.heartCtr ? 'NORMAL' : 'CHECK'),
        finding: imgV.heartCtr || (/cardiomegal/i.test(s) ? 'Cardiomegaly / pulmonary venous congestion flagged.' : 'Assess CTR, cardiac borders, and pulmonary vascular markings.'),
        bookRule: 'CTR thresholds: < 0.60 (neonate), < 0.55 (infant), < 0.50 (child on PA film). Classic CHD shapes: Boot-shaped (TOF), Egg-on-string (TGA), Snowman (supracardiac TAPVC).',
        checkNext: 'Remember AP supine & expiratory films artificially enlarge the apparent CTR.'
      },
      {
        step: '5. Lung Parenchyma / Abdominal Gas / Bone Patterns',
        status: isNec || isMalrot || isCdh ? 'CRITICAL' : (findings.length || imgV.lungsParenchyma ? 'ABNORMAL' : 'CHECK'),
        finding: imgV.lungsParenchyma || (findings.length ? findings.join('; ') : 'Evaluate zones systematically (apices, hila, perihilar, bases, bowel gas, or bone cortices).'),
        bookRule: studyType === 'axr'
          ? 'Neonatal GI Notes: Look for pneumatosis intestinalis, portal venous gas, Rigler double-wall sign (NEC), or double-bubble (duodenal atresia / malrotation-volvulus).'
          : (studyType === 'msk'
            ? 'MSK / NAI Notes: Classify physeal injuries via Salter-Harris (SALTER). Posterior rib & metaphyseal corner/bucket-handle fractures have high specificity for NAI.'
            : 'SA CXR Patterns: RDS (ground-glass + air bronchograms + low volume), TTN (fissure fluid + hyperinflation), MAS (patchy coarse + air leaks), Bronchiolitis (hyperinflation + peribronchial), Miliary TB (uniform 1–2 mm nodules).'),
        checkNext: 'Compare left vs right lung/quadrant symmetry and correlate with clinical exam & SpO₂.'
      },
      {
        step: '6. Pleura, Costophrenic Angles & Diaphragm',
        status: hasPtx || isCdh ? 'CRITICAL' : (/effusion|blunting|meniscus|free\s*air/i.test(s + ' ' + (imgV.pleuraDiaphragm || '')) ? 'ABNORMAL' : 'CHECK'),
        finding: imgV.pleuraDiaphragm || (hasPtx ? 'Pneumothorax / pleural shift flagged.' : 'Check peripheral lung markings, CP angles, and subdiaphragmatic space.'),
        bookRule: 'In supine neonates, pneumothorax collects anteriorly (deep sulcus sign / sharp mediastinal edge). Look for meniscus sign (effusion), bowel loops in chest (CDH), or free air under diaphragm (perforation).',
        checkNext: 'Trace the pleural line all the way to the chest wall and check both costophrenic angles.'
      },
      {
        step: '7. Bones, Soft Tissues & Blind Spots',
        status: isNaiBone ? 'CRITICAL' : (imgV.bonesSoftTissue ? 'NORMAL' : 'CHECK'),
        finding: imgV.bonesSoftTissue || (isNaiBone ? 'High-specificity fracture flagged!' : 'Check ribs, clavicles, vertebral bodies, humeral heads, soft tissues, and blind spots.'),
        bookRule: 'Blind Spots: Retrocardiac left lower lobe, lung apices, subdiaphragmatic area, and posterior ribs (subtle healing calluses = NAI; clavicular fracture = birth trauma; rickets = metaphyseal cupping/fraying).',
        checkNext: 'Follow every rib posteriorly and inspect behind the heart shadow.'
      }
    ];

    return {
      valid: true,
      isUnsupportedImaging: false,
      hasImage: !!hasImage,
      studyType,
      pointByPoint,
      rows: san().sortRowsAbnormalFirst(rows),
      alerts,
      findings,
      differentials,
      missing
    };
  }

  // ============================================================================
  // CHECKPOINT 2 — DETERMINISTIC CLINICAL DOCUMENT & TEXTBOOK ENGINE
  // ============================================================================
  function computeDocumentDeterministic(text, kb) {
    const s = String(text || '');
    const rows = [];
    const alerts = [];
    const missing = [];

    let docType = 'Clinical Document / Notes';
    if (/discharge|ward\s*summary|admission\s*note|clerking|patient\s*summary/i.test(s)) docType = 'Ward / Clinical Note';
    else if (/protocol|guideline|algorithm|flowchart|step\s*1/i.test(s)) docType = 'Clinical Protocol / Guideline';
    else if (/mg\/kg|mcg\/kg|dose|dosing|table|formulary/i.test(s)) docType = 'Drug Dosing Table / Reference';
    else if (/chapter|textbook|pathophysiology|edition|nelson|apls/i.test(s)) docType = 'Medical Textbook / Study Extract';

    rows.push({ parameter: 'Document Type', result: docType, refRange: 'Auto-classified', status: 'NORMAL', badge: 'EXTRACTED' });

    const ageM = s.match(/(\d{1,2}\s*[- ]?(?:day|week|month|year|yr|mo)s?(?:[- ]old)?)/i);
    const wtM = s.match(/(\d{1,2}(?:\.\d)?\s*kg)\b/i);
    const spo2M = s.match(/SpO[2₂]\s*[:=]?\s*(\d{2,3})\s*%/i);
    const rrM = s.match(/\bRR\s*[:=]?\s*(\d{2,3})\s*(?:\/min|bpm)?/i);

    if (ageM) rows.push({ parameter: 'Patient Age', result: ageM[1].trim(), refRange: 'Clinical context', status: 'NORMAL', badge: 'EXTRACTED' });
    if (wtM) rows.push({ parameter: 'Patient Weight', result: wtM[1].trim(), refRange: 'For mg/kg dosing', status: 'NORMAL', badge: 'EXTRACTED' });
    else if (/mg\/kg|dose|antibiotic|fluid/i.test(s)) missing.push('Patient weight (kg) required for exact paediatric dosing');

    if (spo2M) {
      const sp = parseInt(spo2M[1], 10);
      const st = sp < 90 ? 'CRITICAL' : (sp < 92 ? 'HIGH' : 'NORMAL');
      rows.push({ parameter: 'SpO₂', result: `${sp}%`, refRange: '≥ 92% (≥ 90% SA STG)', status: st, badge: 'EXTRACTED' });
      if (sp < 90) alerts.push({ level: 'CRITICAL', code: 'DOC_HYPOXIA', text: `Hypoxaemia documented (SpO₂ ${sp}%) — immediate supplemental O₂ via nasal prongs/mask per SA Paediatric STG.` });
    }
    if (rrM) {
      const rr = parseInt(rrM[1], 10);
      rows.push({ parameter: 'Respiratory Rate', result: `${rr}/min`, refRange: 'Age-dependent WHO/STG', status: rr >= 50 ? 'HIGH' : 'REQUIRES CONTEXT', badge: 'EXTRACTED' });
    }
    if (/indrawing|grunting|apnoea|cyanosis|letharg|shock|convulsion|sam\b|severe\s+acute\s+malnutrition/i.test(s)) {
      rows.push({ parameter: 'Clinical Red Flags', result: 'Danger signs detected in text', refRange: 'None', status: 'CRITICAL', badge: 'EXTRACTED' });
      alerts.push({ level: 'CRITICAL', code: 'DOC_RED_FLAG', text: 'Clinical danger signs detected (e.g., lower chest wall indrawing / hypoxaemia / shock / SAM) — prioritise urgent SA Paediatric STG severe-disease pathway.' });
    }

    const conflicts = (kb && kb.conflicts) || [];
    conflicts.forEach((c, idx) => {
      rows.push({ parameter: `SA STG Conflict #${idx + 1}`, result: c.topic, refRange: 'SA STG takes priority', status: 'CRITICAL', badge: 'CALCULATED' });
      alerts.push({ level: 'CRITICAL', code: 'SA_CONFLICT', text: `SA Guideline Priority (${c.topic}): ${c.saRule}` });
    });

    return {
      valid: s.length > 0,
      docType,
      charCount: s.length,
      conflicts,
      rows: san().sortRowsAbnormalFirst(rows),
      alerts,
      missing
    };
  }


  // ============================================================================
  // FINAL ABG / VBG OVERRIDE — RESPIRATORY SUPPORT MATRIX, DRUG DOSING & 5 GUARDRAILS
  // ============================================================================
  function loadPinnedGasSession() {
    if (state.pinnedGas) return state.pinnedGas;
    try {
      if (typeof sessionStorage !== 'undefined') {
        const raw = sessionStorage.getItem(SESSION_PIN_KEY);
        if (raw) { state.pinnedGas = JSON.parse(raw); return state.pinnedGas; }
      }
    } catch (e) {}
    return null;
  }

  function pinCurrentGasSession() {
    if (!state.bgValues || !Object.keys(state.bgValues).length) return;
    const snap = {
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sampleType: state.bgSampleType,
      respSupport: state.bgRespSupport,
      values: { ...state.bgValues }
    };
    state.pinnedGas = snap;
    try {
      if (typeof sessionStorage !== 'undefined') sessionStorage.setItem(SESSION_PIN_KEY, JSON.stringify(snap));
    } catch (e) {}
    rerender();
  }

  function clearPinnedGasSession() {
    state.pinnedGas = null;
    try {
      if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem(SESSION_PIN_KEY);
    } catch (e) {}
    if (state.result && state.result.modality === 'blood_gas') {
      const kb = state.result.kb || (window.SCANNER_KB ? window.SCANNER_KB.retrieve('blood gas', 'blood_gas') : { allowedReferences: [] });
      state.result = buildSixCardsLocal('blood_gas', state.clinicalContext + '\n' + state.pastedText, kb);
    }
    rerender();
  }

  function computeGasTrend(currVals) {
    const pinned = loadPinnedGasSession();
    if (!pinned || !pinned.values) return null;
    const keys = [
      { k: 'ph', label: 'pH', dec: 3, goodDir: 'up' },
      { k: 'pco2', label: 'pCO₂', dec: 1, goodDir: 'down' },
      { k: 'hco3', label: 'HCO₃⁻', dec: 1, goodDir: 'up' },
      { k: 'lac', label: 'Lactate', dec: 1, goodDir: 'down' },
      { k: 'na', label: 'Na⁺', dec: 1, goodDir: 'neutral' },
      { k: 'k', label: 'K⁺', dec: 1, goodDir: 'down' }
    ];
    const deltas = {};
    let improving = 0;
    let worsening = 0;
    keys.forEach(item => {
      const c = num(currVals[item.k]);
      const p = num(pinned.values[item.k]);
      if (c === null || p === null) return;
      const diff = Number((c - p).toFixed(item.dec));
      if (Math.abs(diff) < (item.k === 'ph' ? 0.01 : 0.2)) {
        deltas[item.k] = { diff: 0, arrow: '→', text: '→ unchanged' };
      } else {
        const up = diff > 0;
        const sign = up ? '+' : '';
        deltas[item.k] = { diff, arrow: up ? '↑' : '↓', text: `${up ? '↑' : '↓'} ${sign}${diff}` };
        if (item.goodDir === 'up') { if (up) improving++; else worsening++; }
        else if (item.goodDir === 'down') { if (!up) improving++; else worsening++; }
      }
    });
    const direction = worsening > improving ? 'DETERIORATING' : (improving > worsening ? 'IMPROVING' : 'MIXED / STABLE');
    return { pinnedAt: pinned.timestamp, deltas, direction };
  }

  function buildRespiratoryGuidance(det, opts) {
    const support = opts.respSupport || 'room_air';
    const sampleType = opts.sampleType || 'arterial';
    const mods = opts.modifiers || {};
    const isVenOrCap = sampleType === 'venous' || sampleType === 'capillary';
    const isNeonate = !!(mods.neonate || det.isNeonatalContext);
    const isCyanotic = !!mods.cyanotic_chd;
    const trend = opts.trend || null;

    const ph = num(det.raw && det.raw.ph);
    const pco2 = det.pco2MmHg;
    const po2 = det.po2MmHg;
    const fio2 = num(opts.fio2) || 21;
    const pfRatio = (!isVenOrCap && po2 !== null && fio2 >= 21) ? Math.round(po2 / (fio2 / 100)) : null;

    const hypercapnic = pco2 !== null && (isVenOrCap ? pco2 > 50 : pco2 > 45);
    const severeHypercapnia = pco2 !== null && (isVenOrCap ? pco2 > 60 : pco2 > 55);
    const hypocapnic = pco2 !== null && pco2 < 32 && (ph === null || ph >= 7.35);
    const acidotic = ph !== null && ph < 7.25;
    const profoundAcidosis = ph !== null && ph < 7.15;
    const hypoxic = !isVenOrCap && po2 !== null && (isCyanotic ? po2 < 32 : po2 < 60);
    const hyperoxic = !isVenOrCap && po2 !== null && (isNeonate ? po2 > 100 : po2 > 120);
    const cyanoticMildLow = !isVenOrCap && isCyanotic && po2 !== null && po2 >= 35 && po2 <= 45;
    const inadequateComp = det.winters && pco2 !== null && pco2 > det.winters.high;
    const shockState = det.isSevereLactate || profoundAcidosis || (num(det.raw && det.raw.sbe) !== null && num(det.raw && det.raw.sbe) <= -10);

    const supportLabel = (RESP_SUPPORT_OPTIONS.find(o => o.id === support) || { label: 'Room Air' }).label;
    const steps = [];
    let severity = 'NEUTRAL';
    let decision = 'DO NOT ADJUST';

    const sampleNote = isVenOrCap
      ? `Sample type is **${sampleType.toUpperCase()}**: hypoxia / FiO₂ escalation commands based on pO₂ are suppressed — guide oxygenation strictly by bedside **SpO₂**. Note: venous/capillary pCO₂ runs ~4–6 mmHg higher and pH ~0.03–0.05 lower than arterial.`
      : (pfRatio !== null ? `Arterial P/F Ratio = **${pfRatio} mmHg** (pO₂ ${round1(po2)} mmHg ÷ FiO₂ ${round2(fio2 / 100)}).` : 'Arterial sample: pO₂ evaluated directly.');

    if (isCyanotic) {
      steps.push(cyanoticMildLow
        ? '**Cyanotic CHD Guardrail — DO NOT escalate FiO₂:** pO₂ 35–45 mmHg is expected for cyanotic CHD (target SpO₂ 75–85%). Avoid high FiO₂ in duct-dependent lesions — *why:* high O₂ causes pulmonary vasodilation/overcirculation and risks ductal closure.'
        : '**Cyanotic CHD Guardrail:** Target SpO₂ 75–85% (not ≥ 94%); avoid high FiO₂ in duct-dependent lesions — *why:* excess O₂ lowers PVR, steals systemic perfusion, and can close a patent ductus arteriosus.');
    }

    if (support === 'room_air') {
      if (hypoxic || acidotic || shockState || hypercapnic) {
        severity = (profoundAcidosis || severeHypercapnia || hypoxic) ? 'CRITICAL' : 'WARNING';
        decision = 'ADJUST NOW — START O₂ / ESCALATE';
        steps.push('**ADJUST — Start high-flow O₂ / non-rebreather immediately** and escalate to **CPAP/HFNC** (or prepare for RSI/intubation if pH < 7.25, rising pCO₂, or exhaustion) — *why:* restores tissue O₂ delivery and offloads work of breathing.');
      } else {
        decision = 'DO NOT ADJUST — STAY ON ROOM AIR';
        steps.push('**DO NOT start supplemental O₂ unnecessarily** — normoxic with normal pCO₂ — *why:* avoids masking clinical deterioration and prevents hyperoxic injury.');
      }
    } else if (support === 'low_flow') {
      if (hypoxic || acidotic || hypercapnic || inadequateComp) {
        severity = (profoundAcidosis || severeHypercapnia || hypoxic) ? 'CRITICAL' : 'WARNING';
        decision = 'ADJUST NOW — ESCALATE TO CPAP / HFNC';
        steps.push('**ADJUST — Escalate immediately to CPAP/HFNC** (or prepare for intubation if pH < 7.25, rising pCO₂, or tiring) — *why:* low-flow nasal prongs/face mask cannot provide PEEP or ventilatory support.');
      } else if (hyperoxic) {
        severity = 'WARNING';
        decision = 'ADJUST — WEAN O₂';
        steps.push(`**ADJUST — Wean O₂ flow down toward target** (arterial pO₂ ${round1(po2)} mmHg is hyperoxic${isNeonate ? '; neonatal SpO₂ target 90–94%' : ''}) — *why:* prevents oxygen toxicity${isNeonate ? ' and neonatal retinopathy of prematurity (ROP)' : ''}.`);
      } else {
        decision = 'DO NOT ADJUST — MAINTAIN FLOW';
        steps.push('**DO NOT escalate unnecessarily** — stable and normoxic on current low-flow support — *why:* avoids unnecessary intervention while monitoring clinical trend.');
      }
    } else if (support === 'cpap_hfnc') {
      if (hypercapnic || acidotic || inadequateComp) {
        severity = (profoundAcidosis || severeHypercapnia) ? 'CRITICAL' : 'WARNING';
        decision = 'ADJUST NOW — ESCALATE TO INTUBATION / VENTILATION';
        steps.push('**DO NOT just turn up FiO₂ — Escalate to intubation & mechanical ventilation** if hypercapnic, pH < 7.25, apnoeic, or showing rising work of breathing / inadequate respiratory compensation — *why:* CPAP cannot clear CO₂ once the infant is tiring.');
      }
      if (hypoxic) {
        severity = 'CRITICAL';
        decision = 'ADJUST NOW — INCREASE FiO₂ / PEEP';
        steps.push('**ADJUST — Increase FiO₂ and/or PEEP** (verify interface seal, prong fit, and NGT gastric decompression) — *why:* increases mean airway pressure and alveolar recruitment.');
      }
      if (hyperoxic) {
        if (severity === 'NEUTRAL') severity = 'WARNING';
        if (decision === 'DO NOT ADJUST') decision = 'ADJUST — WEAN FiO₂ FIRST';
        steps.push(`**ADJUST — Wean FiO₂ first** (arterial pO₂ ${round1(po2)} mmHg is hyperoxic; keep PEEP until lung stability is confirmed${isNeonate ? '; neonatal SpO₂ target 90–94%' : ''}) — *why:* prevents hyperoxia${isNeonate ? '/ROP' : ''} while preserving FRC.`);
      }
      if (!steps.length) {
        decision = 'DO NOT ADJUST — MAINTAIN CPAP/HFNC';
        steps.push('**DO NOT escalate** — normoxic and well-compensated on current CPAP/HFNC settings — *why:* maintain stable FRC and monitor gas/clinical trend.');
      }
    } else if (support === 'conv_vent') {
      if (acidotic || hypercapnic || hypoxic || inadequateComp || profoundAcidosis) {
        steps.push('**FIRST STEP — Run DOPES immediately:** **D**isplacement (ETT depth/ETCO₂), **O**bstruction (suction secretions), **P**neumothorax (auscultate/transilluminate/CXR), **E**quipment (circuit/O₂/ventilator), **S**tomach (decompress NGT).');
      }
      if (hypercapnic || inadequateComp) {
        severity = (profoundAcidosis || severeHypercapnia) ? 'CRITICAL' : 'WARNING';
        decision = 'ADJUST — INCREASE MINUTE VENTILATION';
        steps.push('**ADJUST — Increase minute ventilation (↑ RR and/or ↑ PIP / Vt;** check for secretions or air-trapping) — *why:* CO₂ clearance is directly driven by minute ventilation (RR × Vt).');
      } else if (hypocapnic) {
        severity = 'WARNING';
        decision = 'ADJUST — WEAN RR OR PIP / Vt';
        steps.push(`**ADJUST — Wean RR or PIP/Vt** (pCO₂ ${round1(pco2)} mmHg is hypocapnic) — *why:* prevents cerebral vasoconstriction/ischaemia and volutrauma.`);
      }
      if (hypoxic) {
        severity = 'CRITICAL';
        decision = 'ADJUST NOW — INCREASE FiO₂ / PEEP';
        steps.push('**ADJUST — Increase FiO₂ and/or PEEP** (increases MAP) and verify ETT position/CXR — *why:* oxygenation depends on FiO₂ and mean airway pressure.');
      } else if (hyperoxic) {
        if (severity === 'NEUTRAL') severity = 'WARNING';
        if (decision === 'DO NOT ADJUST') decision = 'ADJUST — WEAN FiO₂ FIRST';
        steps.push(`**ADJUST — Wean FiO₂ first** (arterial pO₂ ${round1(po2)} mmHg is hyperoxic; wean PEEP only once FiO₂ is safe${isNeonate ? '; neonatal target SpO₂ 90–94%' : ''}) — *why:* prevents oxygen toxicity${isNeonate ? '/ROP' : ''} and barotrauma.`);
      }
      if (!steps.length) {
        decision = 'DO NOT ADJUST — HOLD VENTILATOR SETTINGS';
        steps.push('**DO NOT adjust settings** — well-ventilated and normoxic — *why:* hold current parameters and re-evaluate on trend.');
      }
    } else if (support === 'hfov') {
      if (acidotic || hypercapnic || hypoxic || inadequateComp || profoundAcidosis) {
        steps.push('**FIRST STEP — Check ETT patency, circuit integrity, and chest wiggle** (wiggle should extend to umbilicus/pelvis) immediately.');
      }
      if (hypercapnic || inadequateComp) {
        severity = (profoundAcidosis || severeHypercapnia) ? 'CRITICAL' : 'WARNING';
        decision = 'ADJUST — INCREASE AMPLITUDE (ΔP)';
        steps.push('**ADJUST — Increase Amplitude (ΔP) first** (or **↓ Frequency [Hz]** if refractory) — *why:* on HFOV, CO₂ elimination is governed by ΔP and inversely by frequency.');
      } else if (hypocapnic) {
        severity = 'WARNING';
        decision = 'ADJUST — DECREASE AMPLITUDE (ΔP)';
        steps.push(`**ADJUST — Decrease Amplitude (ΔP)** (pCO₂ ${round1(pco2)} mmHg is hypocapnic) — *why:* prevents rapid hypocapnia and cerebral hypoperfusion.`);
      }
      if (hypoxic) {
        severity = 'CRITICAL';
        decision = 'ADJUST NOW — INCREASE MAP / FiO₂';
        steps.push('**ADJUST — Increase Mean Airway Pressure (MAP) and/or FiO₂** (confirm lung inflation—8–9 posterior ribs—on CXR so you do not over-distend) — *why:* oxygenation on HFOV is decoupled from ventilation and driven by MAP and FiO₂.');
      } else if (hyperoxic) {
        if (severity === 'NEUTRAL') severity = 'WARNING';
        if (decision === 'DO NOT ADJUST') decision = 'ADJUST — WEAN FiO₂ FIRST';
        steps.push(`**ADJUST — Wean FiO₂ first**, then MAP if hyperinflated on CXR (arterial pO₂ ${round1(po2)} mmHg is hyperoxic${isNeonate ? '; neonatal target SpO₂ 90–94%' : ''}) — *why:* avoids hyperoxia${isNeonate ? '/ROP' : ''} and impaired venous return.`);
      }
      if (!steps.length) {
        decision = 'DO NOT ADJUST — HOLD HFOV SETTINGS';
        steps.push('**DO NOT adjust** — on target — *why:* maintain current MAP/ΔP/Hz and monitor CXR and blood gas trend.');
      }
    }

    if (trend) {
      if (trend.direction === 'DETERIORATING') {
        severity = 'CRITICAL';
        steps.push(`**Trend Alert (vs. ${trend.pinnedAt} gas): DETERIORATING** — escalate respiratory/haemodynamic support and escalate respiratory/PICU support immediately.`);
      } else if (trend.direction === 'IMPROVING') {
        steps.push(`**Trend Note (vs. ${trend.pinnedAt} gas): IMPROVING** — current interventions are working; avoid abrupt over-correction and repeat gas to confirm trajectory.`);
      }
    }

    return { support, supportLabel, severity, decision, sampleNote, pfRatio, steps };
  }

  function buildCriticalActionCards(det, opts) {
    const wt = num(opts.weight);
    const hasWt = wt !== null && wt > 0;
    const mods = opts.modifiers || {};
    const sampleType = opts.sampleType || 'arterial';
    const isVenOrCap = sampleType === 'venous' || sampleType === 'capillary';
    const isNeonate = !!(mods.neonate || det.isNeonatalContext);
    const cards = [];

    const ph = num(det.raw && det.raw.ph);
    const k = num(det.raw && det.raw.k);
    const na = num(det.raw && det.raw.na);
    const ca = num(det.raw && det.raw.ca);
    const glu = num(det.raw && det.raw.glu);
    const lac = num(det.raw && det.raw.lac);
    const hb = num(det.raw && det.raw.hb);

    const fmtDose = (perKg, unit, maxCap) => {
      if (!hasWt) return `${perKg} ${unit}/kg${maxCap ? ' (max ' + maxCap + ' ' + unit + ')' : ''}`;
      let calc = round2(wt * perKg);
      let capped = false;
      if (maxCap && calc > maxCap) { calc = maxCap; capped = true; }
      return `${calc} ${unit} (${perKg} ${unit}/kg × ${wt} kg${capped ? ' — CAPPED at ' + maxCap + ' ' + unit : (maxCap ? '; max ' + maxCap + ' ' + unit : '')})`;
    };

    if (k !== null && k >= 6.0) {
      const caDose = fmtDose(0.5, 'mL', 10);
      const nebDose = hasWt ? (wt < 20 ? '2.5 mg' : '5 mg') : '2.5 mg (<20 kg) or 5 mg (≥20 kg)';
      const insDose = hasWt ? `${round2(wt * 0.1)} IU Actrapid in ${round1(wt * 5)} mL 10% Dextrose` : '0.1 IU/kg Actrapid + 5 mL/kg 10% Dextrose';
      let body = `**1. Cardioprotection STAT:** 10% Calcium Gluconate **${caDose} IV** slowly over 10–20 min with continuous ECG monitoring (stop if bradycardia).\n**2. Intracellular Shift:** Nebulised Salbutamol **${nebDose}** + IV Insulin/Dextrose (**${insDose}** over 30–60 min; monitor HGT every 30 min).\n**3. Stop all K⁺-containing fluids** immediately.`;
      if (isVenOrCap) {
        body += '\n**Pre-Analytical Haemolysis Check:** Perform ECG immediately. If QRS is narrow with no peaked T-waves and the sample was a squeezed heel-prick/haemolysed, repeat a free-flowing venous/arterial sample while monitoring—never delay treatment if ECG is abnormal or patient is unstable.';
      }
      cards.push({
        level: 'CRITICAL',
        title: `Severe Hyperkalaemia (K⁺ ${k} mmol/L)`,
        body,
        citation: 'SA Paediatric STG & EML • APLS 7th Ed • Local Formulary (f-calcium-gluconate-10, f-salbutamol, f-insulin-short-acting)',
        links: [
          { label: 'Open Formulary →', action: "HUB.navigate('dosing-calc')" },
          { label: 'Open APLS Chart →', action: "HUB.navigate('apls')" }
        ]
      });
    }

    if (k !== null && k < 3.0) {
      const severe = k < 2.5;
      cards.push({
        level: severe ? 'CRITICAL' : 'WARNING',
        title: `${severe ? 'Severe ' : ''}Hypokalaemia (K⁺ ${k} mmol/L)`,
        body: `**Replacement:** ${severe ? 'Urgent IV KCl infusion (ECG monitoring required) — strict peripheral concentration ceiling ≤ 40 mmol/L and rate ≤ 0.3–0.5 mmol/kg/h.' : 'Oral KCl replacement if tolerating feeds, or maintenance IV fluid with KCl ≤ 40 mmol/L.'} **NEVER give IV KCl as a bolus/push.** Always check and correct **Mg²⁺** concurrently.`,
        citation: 'SA Paediatric STG & EML • Local Formulary (f-potassium-chloride-kcl)',
        links: [{ label: 'Open Formulary →', action: "HUB.navigate('dosing-calc')" }]
      });
    }

    const hypoCutoff = isNeonate ? 2.6 : 3.0;
    if (glu !== null && glu < hypoCutoff) {
      const dexDose = fmtDose(2, 'mL', null);
      cards.push({
        level: 'CRITICAL',
        title: `Hypoglycaemia (Glucose ${glu} mmol/L; ${isNeonate ? 'Neonatal' : 'Paediatric'} cutoff < ${hypoCutoff})`,
        body: `**STAT Bolus:** 10% Dextrose **${dexDose} IV** slowly, followed by continuous dextrose-containing maintenance infusion (GIR 4–6 mg/kg/min in neonates). **Recheck HGT in 15 min.**`,
        citation: 'SA Paediatric STG & EML (Sec 7.6 / 19.7.2) • APLS 7th Ed • Local Formulary (f-dextrose-50)',
        links: [{ label: 'Open Formulary →', action: "HUB.navigate('dosing-calc')" }]
      });
    }

    if (ca !== null && ca < 1.0) {
      const caDose = fmtDose(0.5, 'mL', 10);
      cards.push({
        level: 'CRITICAL',
        title: `Hypocalcaemia (Ionised Ca²⁺ ${ca} mmol/L)`,
        body: `**Symptomatic / Ionised Ca²⁺ < 1.0:** 10% Calcium Gluconate **${caDose} IV** slowly over 10–20 min under continuous ECG monitoring (avoid extravasation; check Mg²⁺).`,
        citation: 'SA Paediatric STG & EML (Sec 7.8) • APLS 7th Ed • Local Formulary (f-calcium-gluconate-10)',
        links: [{ label: 'Open Formulary →', action: "HUB.navigate('dosing-calc')" }]
      });
    }

    if (na !== null && na < 125) {
      const htsRange = hasWt
        ? `${round1(wt * 3)}–${round1(wt * 5)} mL (3–5 mL/kg × ${wt} kg)`
        : '3–5 mL/kg';
      cards.push({
        level: 'CRITICAL',
        title: `Severe Hyponatraemia (Na⁺ ${na} mmol/L${det.correctedNa ? '; Corrected Na⁺ ' + det.correctedNa + ' mmol/L' : ''})`,
        body: `**If Seizures / Coma / Acute Neurologic Symptoms:** 3% Hypertonic Saline **${htsRange} IV** over 10–20 min to abort cerebral oedema.\n**Hard Safety Ceiling:** Maximum Na⁺ rise **≤ 8–10 mmol/L per 24h** to prevent osmotic demyelination syndrome (ODS). Check repeat Na⁺ in 2–4h.`,
        citation: 'SA Paediatric STG & EML • APLS 7th Ed • Local Formulary (f-hypertonic-saline-2-7-3-nacl)',
        links: [
          { label: 'Open Formulary →', action: "HUB.navigate('dosing-calc')" },
          { label: 'Open APLS Chart →', action: "HUB.navigate('apls')" }
        ]
      });
    }

    if (det.isSaltWastingCahPattern || (isNeonate && na !== null && na < 125 && k !== null && k >= 6.0 && ph !== null && ph < 7.30)) {
      const hydroDose = fmtDose(2, 'mg', 100);
      cards.push({
        level: 'CRITICAL',
        title: 'Suspected Neonatal Salt-Wasting CAH / Adrenal Crisis',
        body: `**Immediate Steroid Cover:** IV **Hydrocortisone ${hydroDose} STAT** (then 1–2 mg/kg Q6H per SA STG) + isotonic 0.9% NaCl resuscitation for hypovolaemia.\n**Critical Pre-Steroid Bloods:** Draw serum **17-OHP, cortisol, ACTH, and renin/aldosterone** before hydrocortisone if feasible **without delaying resuscitation**. Examine genitalia carefully and consult Paediatric Endocrinology once stabilised.`,
        citation: 'SA Paediatric STG & EML (Sec 7.3) • Local Formulary (f-hydrocortisone)',
        links: [{ label: 'Open Formulary →', action: "HUB.navigate('dosing-calc')" }]
      });
    }

    if (hb !== null && hb < 7.0 && ((ph !== null && ph < 7.25) || (lac !== null && lac >= 4.0))) {
      const prcRange = hasWt
        ? (mods.sam ? `${round1(wt * 10)} mL (10 mL/kg over 3–4h — SAM ceiling)` : `${round1(wt * 10)}–${round1(wt * 20)} mL (10–20 mL/kg)`)
        : (mods.sam ? '10 mL/kg over 3–4h (SAM ceiling)' : '10–20 mL/kg (10 mL/kg over 3–4h if SAM/heart failure)');
      cards.push({
        level: 'CRITICAL',
        title: `Severe Anaemia with Acidosis/Shock (Hb ${hb} g/dL)`,
        body: `**Transfusion Trigger:** Crossmatch and transfuse **Packed Red Cells ${prcRange}** per SA Paediatric STG (avoid fluid overload in SAM/cardiac failure; give furosemide only per SA STG SAM protocol).`,
        citation: 'SA Paediatric STG & EML • APLS 7th Ed',
        links: [{ label: 'Open APLS Chart →', action: "HUB.navigate('apls')" }]
      });
    }

    if (ph !== null && ph < 7.15) {
      cards.push({
        level: 'WARNING',
        title: 'NaHCO₃ (Sodium Bicarbonate) Safety Guardrail (pH < 7.15)',
        body: 'Do NOT give routine NaHCO₃ for DKA or lactic acidosis (worsens intracellular acidosis, drops ionised Ca²⁺, and worsens hypercapnia if ventilation is inadequate). Reserve NaHCO₃ strictly for verified SA STG / APLS indications (e.g., severe hyperkalaemia with acidosis, Na-channel blocker toxicity, or refractory hyperchloraemic acidosis with adequate ventilation).',
        citation: 'SA Paediatric STG & EML • APLS 7th Ed • Local Formulary (f-sodium-bicarbonate)',
        links: mods.dka
          ? [{ label: 'Open Fluids & DKA Engine →', action: "HUB.navigate('fluids-dka')" }]
          : [{ label: 'Open Formulary →', action: "HUB.navigate('dosing-calc')" }]
      });
    }

    if (mods.sam) {
      const samBolus = hasWt ? `${round1(wt * 15)} mL (15 mL/kg)` : '15 mL/kg';
      cards.push({
        level: 'CRITICAL',
        title: 'SAM Fluid Lockout Active — NO Standard 20 mL/kg Bolus',
        body: `Standard 20 mL/kg IV boluses are **LOCKED OUT**. For shock in Severe Acute Malnutrition: give **${samBolus}** over 1 hour of Half-Strength Darrow's / 5% Dextrose (or Ringer's Lactate / 5% Dextrose) per WHO/SA 10-Step SAM protocol, monitor RR/HR every 10 min, and switch to blood transfusion (10 mL/kg over 3h) if no improvement.`,
        citation: 'SA Paediatric STG & EML (Ch 2 SAM) • WHO 10-Step SAM Protocol',
        links: [{ label: 'Open Fluids & DKA Engine →', action: "HUB.navigate('fluids-dka')" }]
      });
    }
    if (mods.dka) {
      cards.push({
        level: 'CRITICAL',
        title: 'DKA Cerebral Oedema Guardrail — Lock Out NaHCO₃ & Aggressive Boluses',
        body: 'Lock out routine NaHCO₃ and avoid aggressive fluid boluses (cerebral oedema risk). Replace deficit slowly over 48h using 2-bag protocol and start low-dose insulin infusion (0.05–0.1 IU/kg/h) only after initial fluid hour per SA Paediatric STG / RMMCH 2026 DKA protocol.',
        citation: 'SA Paediatric STG & EML (Ch 7 DKA) • Local Fluids & DKA Engine',
        links: [{ label: 'Open Fluids & DKA Engine →', action: "HUB.navigate('fluids-dka')" }]
      });
    }

    return cards;
  }

  function buildSixCardsLocal(modality, combinedText, kb) {
    const allowedRefs = kb.allowedReferences || [];
    const isUnsupported = (modality === 'cxr' && (state.modalitySubtype === 'ct_mri_us' || detectUnsupportedImaging(combinedText)));

    if (modality === 'blood_gas') {
      const parsed = parseBloodGasText(combinedText);
      Object.keys(parsed).forEach(k => {
        if (k === '_unit') { state.bgUnit = parsed._unit; return; }
        if (!state.bgValues[k]) state.bgValues[k] = parsed[k];
      });
      const det = computeBloodGasDeterministic(state.bgValues, { unit: state.bgUnit, sampleType: state.bgSampleType, altitude: state.bgAltitude, fio2: state.bgFio2 });
      state.bgDet = det;

      const whatThisMeans = [
        `**Primary Disturbance:** ${det.primaryDisturbance}.`,
        `**Compensation:** ${det.compensationStatus}`,
        det.correctedNa != null ? `**Sodium Correction:** Measured Na⁺ ${state.bgValues.na} mmol/L corrects to **${det.correctedNa} mmol/L** (SA STG formula) — ${det.isSevereHypoNa ? 'confirms **true severe hyponatraemia** (do not misattribute to mild hyperglycaemia).' : 'correlate with hydration status.'}` : '',
        det.isSaltWastingCahPattern ? `**High-Priority Neonatal Differential:** FHbF ${state.bgValues.fhbf}% (> 20%) + severe hyponatraemia (Na⁺ ${state.bgValues.na}) + severe hyperkalaemia (K⁺ ${state.bgValues.k}) + severe metabolic acidosis (pH ${state.bgValues.ph}) strongly warrants **ruling out Salt-Wasting CAH / Adrenal Crisis** alongside neonatal sepsis, obstructive uropathy / pseudohypoaldosteronism, and inborn errors of metabolism (requires bedside clinical exam and confirmatory endocrine bloods).` : '',
        det.missing.length ? `**Missing / Unverified Context:** Not supplied (never inferred): ${det.missing.join(', ')}.` : ''
      ].filter(Boolean).join('\n\n');

      const actions = [];
      actions.push('**1. Airway, Breathing & Circulation (APLS 7e):** Assess airway patency, work of breathing, SpO₂, capillary refill, pulses, and perfusion; apply high-flow O₂ if hypoxaemic or shocked and establish IV/IO access.');
      if (det.isSevereHyperK) {
        actions.push('**2. Urgent Hyperkalaemia Cardioprotection (K⁺ ≥ 6.0 mmol/L):** Place on continuous cardiac monitor + perform immediate 12-lead ECG. If peaked T waves, widened QRS, or K⁺ ≥ 6.5 mmol/L, give **IV Calcium Gluconate 10% 0.5 mL/kg slow IV over 5–10 min (max 10 mL)** per SA STG / APLS 7e / Bara PICU formulary, followed by K⁺-shifting therapy (nebulised Salbutamol and/or IV Dextrose-Insulin per SA STG protocol).');
      }
      if (det.isSaltWastingCahPattern) {
        actions.push('**3. Neonatal Salt-Wasting Adrenal Crisis Resuscitation:** Give isotonic **0.9% Sodium Chloride** fluid resuscitation per SA STG shock/dehydration protocol (avoid K⁺-containing fluids!), collect pre-steroid bloods (17-OHP, cortisol, ACTH, renin/aldosterone, blood culture) ONLY if immediate without delaying care, and administer **IV Hydrocortisone** per SA STG / Bara PICU adrenal crisis dosing alongside empiric neonatal sepsis antibiotics.');
      } else if (det.isSevereHypoNa) {
        actions.push('**3. Severe Hyponatraemia Safety:** Assess for seizures/encephalopathy (3% Hypertonic Saline per SA STG/APLS only if symptomatic hyponatraemic seizures); otherwise correct slowly with isotonic fluids and strictly cap Na⁺ rise at **≤ 8–10 mmol/L per 24 hours**.');
      }
      actions.push('**4. Urgent Confirmatory Bloods & Escalation:** Send formal laboratory U&E (to exclude haemolysed K⁺), FBC, CRP, blood culture, serum albumin (to correct Anion Gap), glucose, and prepare PICU / high-care transfer if unstable.');

      const aims = [
        det.isSevereHyperK ? '• **Stabilise Myocardium & Shift K⁺:** IV Calcium Gluconate raises cardiac threshold potential immediately (does not lower serum K⁺); Salbutamol/Insulin-Dextrose shifts K⁺ intracellularly while definitive renal/GI elimination proceeds.' : '',
        det.isSevereHypoNa ? '• **Protect Brain from Osmotic Shifts:** Restore intravascular volume with 0.9% NaCl while keeping Na⁺ rise **≤ 8–10 mmol/L in 24 hours** to prevent osmotic demyelination / cerebral oedema.' : '',
        '• **Restore Perfusion & Clear Lactate:** Correct shock and oxygen delivery; monitor serial capillary refill, urine output (≥ 1–2 mL/kg/hr), and downward lactate trend.',
        '• **Prevent Respiratory Decompensation:** Track RR, effort, and serial pCO₂ closely — repeat blood gas + K⁺ + Na⁺ + glucose in **30–60 minutes** after initial intervention.'
      ].filter(Boolean).join('\n');

      const wardNote = [
        `ASSESSMENT: ${det.primaryDisturbance}.`,
        `EXTRACTED GAS: pH ${state.bgValues.ph || 'N/A'}, pCO₂ ${state.bgValues.pco2 || 'N/A'} ${state.bgUnit}, HCO₃⁻ ${state.bgValues.hco3 || 'N/A'} mmol/L, BE ${state.bgValues.sbe || 'N/A'}, Na⁺ ${state.bgValues.na || 'N/A'}, K⁺ ${state.bgValues.k || 'N/A'}, Cl⁻ ${state.bgValues.cl || 'N/A'}, Lac ${state.bgValues.lac || 'N/A'}, Glu ${state.bgValues.glu || 'N/A'}${state.bgValues.fhbf ? ', FHbF ' + state.bgValues.fhbf + '%' : ''}.`,
        `CALCULATED: ${det.calculations.map(c => `${c.label} ${c.result}`).join(' | ') || 'Pending values'}.`,
        `IMMEDIATE PLAN: ABCs + cardiac monitor/ECG; ${det.isSevereHyperK ? 'IV Calcium Gluconate 10% + K⁺-shifting therapy per SA STG; ' : ''}${det.isSaltWastingCahPattern ? '0.9% NaCl resuscitation + IV Hydrocortisone + empiric neonatal sepsis cover (rule out salt-wasting CAH); ' : 'isotonic fluid resuscitation per SA STG; '}PICU / high-care stabilisation as indicated.`,
        `INVESTIGATIONS: Formal U&E (exclude haemolysis), FBC, CRP, blood culture, albumin, glucose${det.isSaltWastingCahPattern ? ', pre-steroid 17-OHP/cortisol' : ''}.`,
        `MONITORING & ESCALATION: Repeat gas, K⁺, Na⁺, HGT in 30–60 min; cap Na⁺ rise ≤ 8–10 mmol/L/24h; escalate to PICU if worsening pCO₂, refractory K⁺, arrhythmias, or shock.`
      ].join('\n');

      const trend = computeGasTrend(state.bgValues);
      const respGuidance = buildRespiratoryGuidance(det, {
        respSupport: state.bgRespSupport,
        sampleType: state.bgSampleType,
        fio2: state.bgFio2,
        modifiers: state.bgModifiers,
        trend
      });
      const actionCards = buildCriticalActionCards(det, {
        weight: state.bgWeight,
        sampleType: state.bgSampleType,
        modifiers: state.bgModifiers
      });
      const hasCritical = det.alerts.some(a => a.level === 'CRITICAL') || actionCards.some(c => c.level === 'CRITICAL') || respGuidance.severity === 'CRITICAL';
      const hasWarning = hasCritical || det.alerts.length > 0 || actionCards.length > 0 || respGuidance.severity === 'WARNING';
      const headerStatus = hasCritical ? 'CRITICAL' : (hasWarning ? 'WARNING' : 'NORMAL');

      const headlineBits = [];
      if (det.primaryDisturbance) headlineBits.push(det.primaryDisturbance.split(' with ')[0]);
      if (det.isSevereHyperK) headlineBits.push('Severe Hyperkalaemia');
      if (det.isSevereHypoNa) headlineBits.push('Severe Hyponatraemia');
      if (det.isSevereLactate) headlineBits.push(`Lactic Acidosis (Lac ${det.raw.lac})`);
      const topHeadline = `${headerStatus} — ${headlineBits.join(' + ') || 'Blood Gas Review'} on ${respGuidance.supportLabel}${state.bgSampleType !== 'arterial' ? ' (' + state.bgSampleType.toUpperCase() + ')' : ''}`;

      const phNum = num(det.raw && det.raw.ph);
      const sbeNum = num(det.raw && det.raw.sbe);
      const lacNum = num(det.raw && det.raw.lac);
      const shockTriggered = (lacNum !== null && lacNum >= 4.0) || (sbeNum !== null && sbeNum <= -10) || (phNum !== null && phNum < 7.15);
      const wtNum = num(state.bgWeight);
      const shockText = shockTriggered
        ? (state.bgModifiers.sam
          ? `**PERFUSION / SHOCK TRIGGER (SAM LOCKOUT):** Lactate ${lacNum ?? 'N/A'}, BE ${sbeNum ?? 'N/A'}, pH ${phNum ?? 'N/A'}. Do NOT give 20 mL/kg bolus — follow WHO/SA 10-Step SAM shock fluid (${wtNum ? round1(wtNum * 15) + ' mL' : '15 mL/kg'} over 1h) + **Prepare PICU / High-Care STAT**.`
          : (state.bgModifiers.dka
            ? `**PERFUSION / SHOCK TRIGGER (DKA GUARDRAIL):** Avoid aggressive fluid boluses (cerebral oedema risk); give 10 mL/kg 0.9% NaCl slowly ONLY if true shock (${wtNum ? round1(wtNum * 10) + ' mL' : '10 mL/kg'}) + **Prepare PICU / High-Care STAT**.`
            : `**PERFUSION / SHOCK TRIGGER:** ${lacNum !== null && lacNum >= 4.0 ? 'Lactate ≥ 4.0 • ' : ''}${sbeNum !== null && sbeNum <= -10 ? 'BE ≤ −10 • ' : ''}${phNum !== null && phNum < 7.15 ? 'pH < 7.15' : ''} — Assess perfusion immediately; if shocked without SAM/DKA/cardiogenic overload, give isotonic 0.9% NaCl / Ringer's Lactate **${wtNum ? round1(wtNum * 10) + '–' + round1(wtNum * 20) + ' mL' : '10–20 mL/kg'}** IV/IO per SA STG / APLS 7e, reassess for hepatomegaly/crepitations, and **Prepare PICU / High-Care STAT**.`))
        : '';

      const rowsWithTrend = det.rows.map(r => {
        if (!trend || !trend.deltas) return r;
        const mapKey = { 'pH': 'ph', 'pCO₂': 'pco2', 'HCO₃⁻': 'hco3', 'Lactate': 'lac', 'Na⁺': 'na', 'K⁺': 'k' }[r.parameter];
        if (mapKey && trend.deltas[mapKey]) {
          return { ...r, result: `${r.result} (${trend.deltas[mapKey].text})` };
        }
        return r;
      });

      const enrichedWardNote = [
        `HEADLINE: ${topHeadline}`,
        `SAMPLE & SUPPORT: ${state.bgSampleType.toUpperCase()} | ${respGuidance.supportLabel}${state.bgFio2 ? ' (FiO₂ ' + state.bgFio2 + '%)' : ''}${wtNum ? ' | Weight ' + wtNum + ' kg' : ''}`,
        `RESPIRATORY DECISION: ${respGuidance.decision}`,
        wardNote
      ].join('\n');

      // Single-source-of-truth Ventilator Engine integration (OI, OSI, P/F, S/F, PALICC-2 PARDS, Bedside Adjuster)
      let ventMetrics = null;
      let pards = null;
      let ventAdj = null;
      if (window.VENTILATOR_MODULE) {
        const vmMode = (state.bgRespSupport === 'conventional' || state.bgRespSupport === 'hfov') ? 'imv' : 'niv';
        ventMetrics = window.VENTILATOR_MODULE.calcVentMetrics({
          map: state.bgMap,
          fio2: state.bgFio2,
          pao2: state.bgSampleType === 'arterial' ? (state.bgValues && state.bgValues.po2) : null,
          pao2Unit: state.bgUnit,
          paco2: state.bgValues && state.bgValues.pco2,
          altitude: state.bgAltitude,
          weightKg: state.bgWeight
        });
        if (state.bgSampleType === 'arterial' && (ventMetrics.oi != null || ventMetrics.pf != null)) {
          pards = window.VENTILATOR_MODULE.classifyPards({
            mode: vmMode,
            oi: ventMetrics.oi,
            osi: ventMetrics.osi,
            pf: ventMetrics.pf,
            sf: ventMetrics.sf,
            peep: vmMode === 'niv' ? 5 : null
          });
        }
        const adjMode = state.bgRespSupport === 'hfov' ? 'hfov' : (state.bgRespSupport === 'conventional' ? 'conventional' : 'niv');
        const pco2MmHg = ventMetrics.paco2MmHg;
        const pao2MmHg = ventMetrics.pao2MmHg;
        let adjProblem = 'on_target';
        if (state.bgSampleType === 'arterial' && pao2MmHg != null && pao2MmHg < 60) adjProblem = 'low_pao2';
        else if (pco2MmHg != null && pco2MmHg > 50) adjProblem = 'high_pco2';
        else if (pco2MmHg != null && pco2MmHg < 32) adjProblem = 'low_pco2';
        else if (state.bgSampleType === 'arterial' && pao2MmHg != null && pao2MmHg > 150) adjProblem = 'high_pao2';
        ventAdj = window.VENTILATOR_MODULE.getBedsideAdjustment({ mode: adjMode, problem: adjProblem });
      }

      return {
        mode: 'local',
        modality,
        headerStatus,
        topHeadline,
        respGuidance,
        actionCards,
        shockTriggered,
        shockText,
        trend,
        ventMetrics,
        pards,
        ventAdj,
        qualityNote: `${Object.keys(state.bgValues).filter(k => state.bgValues[k]).length} parameters extracted (${state.bgUnit}, ${state.bgSampleType.toUpperCase()})${det.missing.length ? ' • Not supplied: ' + det.missing.slice(0, 4).join(', ') : ''}.`,
        tableRows: rowsWithTrend,
        calculations: det.calculations,
        alerts: det.alerts,
        cards: { whatThisMeans, immediateActions: actions.join('\n\n'), treatmentAims: aims, wardNotes: enrichedWardNote },
        kb,
        citationAudit: { ok: true, unverified: [], hasRawLatex: false }
      };
    }

    if (['fbc', 'ue', 'lft', 'inflammatory', 'other_lab'].includes(modality)) {
      const parsedRows = parseLabTableText(combinedText);
      const parsedMeta = parseLabMeta(combinedText);
      if (parsedRows.length && !state.labRows.length) state.labRows = parsedRows;
      if (parsedMeta.age && !state.labMeta.age) state.labMeta.age = parsedMeta.age;
      if (parsedMeta.date && !state.labMeta.date) state.labMeta.date = parsedMeta.date;

      const det = computeLabsDeterministic(state.labRows, state.labMeta);
      state.labDet = det;

      const whatThisMeans = [
        det.patterns.length ? det.patterns.map(p => `• ${p}`).join('\n') : 'All extracted parameters with supplied reference ranges are within range or require age-specific paediatric intervals.',
        det.rows.length ? '\n**What Each Abnormal / Key Parameter Measures:**\n' + det.rows.slice(0, 6).map(r => `• **${r.parameter}:** ${explainLabParam(r.parameter)}`).join('\n') : '',
        '\n**Clinical Uncertainty:** Never diagnose a condition from an isolated laboratory value; always verify age-appropriate paediatric reference intervals from the issuing NHLS / laboratory report.'
      ].filter(Boolean).join('\n');

      const actions = [
        det.critical.length ? `**1. Address Critical Values Immediately (${det.critical.map(c => `${c.parameter} ${c.result}`).join(', ')}):** Assess ABCs, perfusion, and haemodynamic stability immediately; obtain 12-lead ECG if K⁺ ≥ 6.0 mmol/L and discuss urgent transfusion/resuscitation thresholds per SA Paediatric STG.` : '**1. Correlate with Bedside Examination:** Assess perfusion, hydration, pallor, jaundice, blood pressure, and urine output.',
        '**2. Confirm Age-Specific Paediatric Reference Intervals:** Do not apply adult cutoffs to children (especially Hb, MCV, ALP, creatinine, and WCC differential).',
        '**3. Targeted Follow-Up Workup:** Consider pattern-specific confirmatory tests (e.g., reticulocyte count/smear/iron studies for microcytic anaemia; Bedside Schwartz eGFR/urine dipstick for AKI; conjugated bilirubin/INR/glucose for LFT derangement).'
      ].join('\n\n');

      const aims = [
        '• **Prevent Acute Organ / Arrhythmic Harm:** Stabilise dangerous K⁺, Na⁺, severe anaemia, or hypoglycaemia before pursuing non-urgent diagnostics.',
        '• **Identify Reversible Causes:** Distinguish pre-renal vs intrinsic AKI, nutritional vs haemolytic anaemia, and infectious vs non-infectious inflammation.',
        '• **Trend Response:** Repeat critical electrolytes/Hb/renal function per SA STG monitoring intervals to verify safe trajectory.'
      ].join('\n');

      const wardNote = [
        `ASSESSMENT: Paediatric lab review${det.meta.age ? ' (Age: ' + det.meta.age + ')' : ''}${det.meta.date ? ' [' + det.meta.date + ']' : ''}.`,
        `CRITICAL / ABNORMAL RESULTS: ${[...det.critical, ...det.abnormal].map(r => `${r.parameter} ${r.result} [${r.status}]`).join(' | ') || 'None flagged against supplied refs'}.`,
        `KEY PATTERNS: ${det.patterns.join(' ') || 'Correlate with clinical picture and age-appropriate refs.'}`,
        `IMMEDIATE PLAN: Clinical reassessment + verify paediatric reference ranges + targeted confirmatory workup per SA Paediatric STG.`,
        `MONITORING: Repeat abnormal/critical labs per clinical urgency and reassess immediately if haemodynamic or biochemical deterioration occurs.`
      ].join('\n');

      return {
        mode: 'local',
        modality,
        qualityNote: `${det.rows.length} parameter(s) extracted${det.meta.age ? ' • Age: ' + det.meta.age : ''}${det.meta.date ? ' • Date: ' + det.meta.date : ''}.`,
        tableRows: det.rows,
        calculations: [],
        alerts: det.critical.map(c => ({ level: 'CRITICAL', code: 'LAB_CRIT', text: `Critical value: ${c.parameter} = ${c.result} (Ref: ${c.refRange})` })),
        cards: { whatThisMeans, immediateActions: actions, treatmentAims: aims, wardNotes: wardNote },
        kb,
        citationAudit: { ok: true, unverified: [], hasRawLatex: false }
      };
    }

    // MODALITY C: PAEDIATRIC ECG (CHECKPOINT 2 — DETERMINISTIC AGE-BANDED + QTc)
    if (modality === 'ecg') {
      const parsedEcg = Object.assign({}, parseEcgText(combinedText), Object.fromEntries(Object.entries(state.ecgValues || {}).filter(([, v]) => v != null && String(v).trim() !== '')));
      const ecgAgeCtx = [combinedText, state.ecgValues && state.ecgValues.ageText ? ('Age: ' + state.ecgValues.ageText) : ''].filter(Boolean).join(' ');
      const det = computeEcgDeterministic(parsedEcg, ecgAgeCtx);
      state.ecgDet = det;

      const whatParts = [];
      if (det.ageBand) whatParts.push(`Age band applied: **${det.ageBand.label}** (paediatric norms enforced; adult cutoffs are never applied blindly).`);
      else whatParts.push('**Age not provided:** Age-dependent ECG parameters (HR, PR, QRS, axis, V1–V3 T-wave polarity) are marked **REQUIRES CONTEXT** until patient age is confirmed.');
      if (det.isSvtPattern) whatParts.push(`**Primary Threat — Suspected Paediatric SVT:** Regular narrow-complex tachycardia (HR ${det.hr} bpm) exceeding the ${det.ageBand.label} SVT threshold (${det.ageBand.svtFloor} bpm).`);
      if (det.isWideComplexTachy) whatParts.push('**Primary Threat — Wide-Complex Tachycardia:** Treat as Ventricular Tachycardia (VT) until proven otherwise per APLS 7e.');
      if (det.isSevereBrady) whatParts.push(`**Primary Threat — Critical Bradycardia:** HR ${det.hr} bpm — in paediatrics, bradycardia is most commonly secondary to hypoxia.`);
      if (det.isLongQtc) whatParts.push(`**Repolarisation Threat — Prolonged QTc:** Bazett ${det.qtcBazett} ms / Fridericia ${det.qtcFridericia} ms — risk of Torsades de Pointes.`);
      if (det.isHyperKEcg) whatParts.push('**Electrolyte Threat — Hyperkalaemia ECG Pattern:** Peaked T waves / conduction delay require immediate myocardial stabilisation.');
      if (!det.isSvtPattern && !det.isWideComplexTachy && !det.isSevereBrady && !det.isLongQtc && !det.isHyperKEcg) {
        whatParts.push('Systematic paediatric ECG review active (rate, rhythm, P waves, PR, QRS, QTc, axis, ST/T). Confirm paper speed (25 mm/s) and calibration (10 mm/mV), and correlate with bedside perfusion.');
      }
      if (state.files.length && !hasLiveVision()) whatParts.push('*Note: Offline mode active — connect Gemini Vision for automated waveform extraction from the ECG photograph.*');

      const actions = [];
      actions.push('1. **Bedside ABCs & Haemodynamic Check:** Assess airway, breathing, work of breathing, capillary refill, pulses, blood pressure, and mental status immediately.');
      if (det.isSvtPattern) {
        actions.push('2. **If Shocked / Decompensated (APLS 7e / SA STG):** Immediate **synchronised DC cardioversion** (1 J/kg, then 2 J/kg if unsuccessful) with sedation if conscious without delaying shock.');
        actions.push('3. **If Stable (No Shock):** Attempt **vagal manoeuvres** (ice-cold water bag to face for 15–20 s in infants; Valsalva in older children) while preparing IV access.');
        actions.push('4. **First-Line Drug (Stable SVT):** Rapid IV **Adenosine 0.1 mg/kg** (max 6 mg) via large proximal vein + immediate saline flush with continuous rhythm strip; if unsuccessful, **0.2 mg/kg** (max 12 mg) per SA STG / APLS 7e.');
      } else if (det.isWideComplexTachy) {
        actions.push('2. **Wide-Complex Tachycardia (APLS 7e):** Check pulse immediately. If pulseless → defibrillate 4 J/kg. If pulse present with shock → synchronised cardioversion 1 J/kg → 2 J/kg. Prepare amiodarone / synchronised cardioversion & PICU bed.');
      } else if (det.isSevereBrady) {
        actions.push('2. **Oxygenate & Ventilate First:** Open airway, give 100% O₂, support ventilation. If HR remains < 60 bpm with poor perfusion → start **CPR** and give **Adrenaline 10 mcg/kg IV/IO** (APLS 7e).');
      } else {
        actions.push('2. **Verify Calibration & Lead Placement:** Confirm 25 mm/s speed, 10 mm/mV gain, and limb/precordial lead positioning (including V3R/V4R if neonatal/CHD suspected).');
      }
      if (det.isLongQtc || det.isHyperKEcg) {
        actions.push('5. **Urgent Electrolytes & Medication Review:** Send urgent blood gas / U&E (K⁺, Ca²⁺, Mg²⁺); stop QT-prolonging drugs; if hyperkalaemia ECG changes present, give IV **Calcium Gluconate 10%** per SA STG.');
      }
      actions.push(`${actions.length + 1}. **Repeat 12-Lead ECG & Cardiology Follow-Up:** Obtain a post-intervention 12-lead ECG (check for WPW delta wave after SVT conversion) and arrange formal paediatric cardiology / echocardiography workup if abnormalities persist.`);

      const aims = [
        '• **Restore Stable Sinus Perfusion:** Terminate re-entry tachycardia (AVRT/AVNRT) or correct hypoxia-driven bradycardia before cardiac output fails.',
        '• **Prevent Arrhythmic Deterioration:** Maintain normal K⁺, Mg²⁺, and Ca²⁺ and avoid QT-prolonging medications when QTc is prolonged.',
        '• **Age-Accurate Interpretation:** Avoid unnecessary alarm from normal paediatric variants (e.g., physiologic RV dominance in neonates, juvenile T-wave inversions in V1–V3 in children < 8 years).',
        '• **Monitoring:** Continuous 3-lead ECG + pulse oximetry during intervention; repeat 12-lead ECG after rhythm conversion or electrolyte correction.'
      ].join('\n');

      const wardNote = [
        `ASSESSMENT: Paediatric 12-lead ECG review${det.ageBand ? ' (' + det.ageBand.label + ')' : ' (Age pending)'}.`,
        `KEY METRICS: ${det.rows.slice(0, 6).map(r => `${r.parameter} ${r.result} [${r.status}]`).join(' | ') || 'Awaiting measurements'}.`,
        det.calculations.length ? `CALCULATED QTc: ${det.calculations.map(c => `${c.label} = ${c.result}`).join(' | ')}.` : '',
        `IMMEDIATE PLAN: ${det.isSvtPattern ? 'Assess stability -> Vagal manoeuvres / Adenosine 0.1->0.2 mg/kg rapid IV push (or synchronised DC shock 1->2 J/kg if shocked) per APLS 7e / SA STG.' : 'Bedside ABCs, verify age norms & calibration, check electrolytes, targeted bedside reassessment.'}`,
        'MONITORING: Continuous cardiac monitor + SpO₂; repeat 12-lead ECG post-intervention and escalate immediately if haemodynamic instability.'
      ].filter(Boolean).join('\n');

      return {
        mode: 'local',
        modality,
        isUnsupportedImaging: false,
        qualityNote: `Paediatric ECG engine${det.ageBand ? ' • ' + det.ageBand.label : ' • Age not provided (paediatric guardrail active)'}${det.missing.length ? ' • Missing: ' + det.missing.join(', ') : ''}.`,
        tableRows: det.rows,
        calculations: det.calculations,
        alerts: det.alerts,
        cards: { whatThisMeans: whatParts.join('\n\n'), immediateActions: actions.join('\n'), treatmentAims: aims, wardNotes: wardNote },
        kb,
        citationAudit: { ok: true, unverified: [], hasRawLatex: false }
      };
    }

    // MODALITY D: PAEDIATRIC X-RAY & MEDICAL IMAGING (CHECKPOINT 2)
    if (modality === 'cxr') {
      const hasImg = state.files.some(f => !f.isPdf);
      const det = computeImagingDeterministic(combinedText, hasImg);
      state.imagingDet = det;

      if (det.isUnsupportedImaging) {
        return {
          mode: 'local',
          modality,
          isUnsupportedImaging: true,
          qualityNote: 'CT/MRI/Ultrasound guardrail active — diagnostic interpretation withheld.',
          tableRows: [],
          calculations: [],
          alerts: det.alerts,
          cards: {
            whatThisMeans: 'CT, MRI, and ultrasound require modality-specific validated radiological reporting. Diagnostic interpretation is explicitly withheld to protect patient safety.',
            immediateActions: '1. Correlate with bedside ABCs and clinical examination.\n2. Arrange formal radiology or paediatric specialist review of the original DICOM/PACS study.\n3. Do not base invasive or drug decisions on unvalidated AI reading of CT/MRI/ultrasound.',
            treatmentAims: '• Prevent missed intracranial, abdominal, or vascular pathology from unvalidated imaging tools.',
            wardNotes: 'ASSESSMENT: Non-CXR imaging (CT/MRI/Ultrasound) — diagnostic AI interpretation withheld per safety guardrail.\nPLAN: Formal radiology consultation.'
          },
          kb,
          citationAudit: { ok: true, unverified: [], hasRawLatex: false }
        };
      }

      const whatParts = [];
      whatParts.push(hasImg
        ? '**Paediatric Chest Radiograph Review:** Systematic 14-point RIPE-ABCDE assessment (technical adequacy, tubes/lines, observable features, and ranked South African paediatric differentials).'
        : '**Text / Worksheet Structured Review (No Radiograph Attached):** Never use OCR alone to interpret an X-ray. Attach the radiograph photograph for Gemini Vision visual assessment.');
      if (det.findings.length) whatParts.push(`**Observable Features Noted:** ${det.findings.join('; ')}.`);
      if (det.differentials.length) whatParts.push(`**Ranked SA Paediatric Differentials:**\n${det.differentials.map((d, i) => `${i + 1}. ${d}`).join('\n')}`);
      whatParts.push('**Limitations:** Plain chest radiographs cannot exclude early pneumonia, mild bronchiolitis, or microbiologically confirmed TB on their own — always correlate with SpO₂, respiratory rate, work of breathing, and clinical history.');

      const actions = [
        '1. **Bedside Oxygenation & Work of Breathing:** Check SpO₂ (target ≥ 92% / ≥ 90% per SA Paediatric STG; note Highveld altitude baseline), RR, indrawing, and mental status.',
        det.alerts.some(a => a.code === 'CXR_TENSION_PTX')
          ? '2. **EMERGENCY — Tension Pneumothorax:** Immediate needle thoracocentesis (APLS 7e) followed by intercostal drain insertion; do not delay for repeat imaging.'
          : '2. **Verify Lines & Tubes First (if present):** Confirm ETT tip (mid-trachea, T2–T4), NG tube below diaphragm, and central/umbilical line positions before adjusting therapy.',
        '3. **SA Paediatric STG Pathway:** If bacterial pneumonia suspected, classify severity (tachypnoea vs lower chest wall indrawing vs danger signs) and initiate age/severity-appropriate SA STG antibiotics + oxygen.',
        '4. **South African TB Screen (if hilar fullness, persistent opacity, or contact):** Document TB household contact, HIV status, TST/IGRA, and send induced sputum / gastric aspirate / stool for Xpert MTB/RIF Ultra per SA STG.',
        '5. **Radiology Correlation:** Correlate any hypoxia, effusion, pneumothorax, or equivocal radiographic sign with bedside ultrasound or formal radiology reporting.'
      ].join('\n');

      const aims = [
        '• **Correct Hypoxaemia & Reduce Work of Breathing:** Maintain adequate tissue oxygen delivery while preventing respiratory fatigue.',
        '• **Treat Reversible Causes Promptly:** Targeted antimicrobials for bacterial CAP, timely drainage for tension pneumothorax/empyema, and early TB workup in high-burden SA settings.',
        '• **Avoid Over-Calling Artefacts:** Account for AP magnification of the cardiac silhouette, thymic sail shadow in infants, and expiratory/rotated films before diagnosing cardiomegaly or infiltrates.',
        '• **Monitoring:** Reassess SpO₂, RR, and work of breathing closely; routine repeat CXR is NOT needed in uncomplicated recovering pneumonia unless clinically deteriorating or effusion/pneumothorax present.'
      ].join('\n');

      const wardNote = [
        `ASSESSMENT: Paediatric CXR review (${hasImg ? 'Radiograph attached' : 'Worksheet/text only — visual radiograph review required'}).`,
        `OBSERVABLE FEATURES: ${det.findings.join('; ') || 'Pending direct visual inspection of radiograph'}.`,
        `DIFFERENTIALS (SA PAEDS): ${det.differentials.join('; ') || 'Correlate with clinical respiratory exam'}.`,
        'IMMEDIATE PLAN: Verify SpO₂/ABCs, apply SA Paediatric STG respiratory/TB pathway, confirm any line/tube positions, targeted bedside reassessment.',
        'MONITORING: Continuous SpO₂ & RR/work of breathing; escalate if O₂ requirement rises or distress worsens.'
      ].join('\n');

      const cxrVentFindings = window.VENTILATOR_MODULE
        ? window.VENTILATOR_MODULE.evaluateCxrForVent(combinedText + ' ' + (det.findings || []).join(' ') + ' ' + (det.differentials || []).join(' '))
        : [];

      return {
        mode: 'local',
        modality,
        isUnsupportedImaging: false,
        cxrVentFindings,
        qualityNote: hasImg ? 'Paediatric CXR 14-point framework active.' : 'No radiograph attached — worksheet/text review only (OCR alone is never sufficient for X-ray reading).',
        tableRows: det.rows,
        calculations: [],
        alerts: det.alerts,
        cards: { whatThisMeans: whatParts.join('\n\n'), immediateActions: actions, treatmentAims: aims, wardNotes: wardNote },
        kb,
        citationAudit: { ok: true, unverified: [], hasRawLatex: false }
      };
    }

    // MODALITY E: CLINICAL DOCUMENTS & MEDICAL TEXTBOOKS (CHECKPOINT 2)
    const docDet = computeDocumentDeterministic(combinedText, kb);
    state.docDet = docDet;

    const docWhat = [
      `**Document Type:** ${docDet.docType} (${docDet.charCount} characters extracted and cross-referenced against SA Paediatric STG & EML + your local hub library).`,
      docDet.conflicts.length
        ? `**SA Guideline Priority Alert:** ${docDet.conflicts.length} SA STG vs International Textbook divergence(s) detected — SA Paediatric STG takes strict priority for local bedside management.`
        : 'Extracted clinical points and thresholds are cross-checked against verified local SA Paediatric STG sections below.',
      docDet.missing.length ? `**Missing Context:** ${docDet.missing.join('; ')}.` : ''
    ].filter(Boolean).join('\n\n');

    const docActions = [
      '1. **Verify Clinical Context & Weight:** Confirm patient age, weight (kg), HIV/TB status, and danger signs before applying any protocol or dose.',
      '2. **Cross-Check SA Paediatric STG First:** Open the matched SA Paediatric STG & EML sections in Card 6 before acting on international textbook excerpts.',
      docDet.alerts.length ? `3. **Address Flagged Red Flags:** ${docDet.alerts.map(a => a.text).join(' ')}` : '3. **Apply Stepwise Bedside Protocol:** Follow the verified local STG/APLS management sequence and document baseline vitals.',
      '4. **Bedside Safety Double-Check:** Double-check high-risk drug doses (infusions, SAM fluids, DKA, neonatal dosing) against the hub Dosing Calculator before administration.'
    ].join('\n');

    const docAims = [
      '• **Rapid Bedside & Exam Synthesis:** Distil dense ward notes, protocols, or textbook pages into actionable SA-aligned priorities.',
      '• **Prevent Guideline Mismatch:** Highlight where South African Paediatric STG & EML differs from international textbooks (e.g., SAM fluids, Highveld SpO₂, SA HIV/TB regimens).',
      '• **Monitoring:** Document baseline parameters and set explicit clinical reassessment intervals per SA STG.'
    ].join('\n');

    const docWardNote = [
      `ASSESSMENT: ${docDet.docType} review (SA Paediatric STG cross-check).`,
      `EXTRACTED SUMMARY: ${docDet.rows.map(r => `${r.parameter}: ${r.result}`).join(' | ')}.`,
      docDet.conflicts.length ? `SA STG PRIORITY: ${docDet.conflicts.map(c => c.saRule).join(' ')}` : '',
      'PLAN: Apply matched SA Paediatric STG pathway, verify weight-based doses in Formulary Calculator, and verify weight-based infusion concentrations at bedside.'
    ].filter(Boolean).join('\n');

    return {
      mode: 'local',
      modality,
      isUnsupportedImaging: false,
      qualityNote: `${docDet.docType} • ${docDet.charCount} chars extracted${docDet.missing.length ? ' • Missing: ' + docDet.missing.join(', ') : ''}.`,
      tableRows: docDet.rows,
      calculations: [],
      alerts: docDet.alerts,
      cards: { whatThisMeans: docWhat, immediateActions: docActions, treatmentAims: docAims, wardNotes: docWardNote },
      kb,
      citationAudit: { ok: true, unverified: [], hasRawLatex: false }
    };
  }

  // ============================================================================
  // LIVE GEMINI 3.5 FLASH-LITE VISION API (DETERMINISTIC-FIRST + REFERENCE LOCK)
  // ============================================================================
  function setAnalyzingStatus(msg) {
    state.analyzingStatus = msg || '';
    if (typeof document !== 'undefined') {
      const btn = document.getElementById('scannerAnalyzeBtnText');
      if (btn && state.analyzing) btn.textContent = state.analyzingStatus || 'Analyzing…';
    }
  }

  function cancelAnalyze() {
    userCancelled = true;
    try { if (activeAbortCtrl) activeAbortCtrl.abort(); } catch (e) {}
    activeAbortCtrl = null;
    state.analyzing = false;
    state.analyzingStatus = '';
    state.errorMsg = 'Analysis cancelled.';
    rerender();
  }

  async function callVisionApi(contents) {
    userCancelled = false;
    if (visionProvider === 'claude') {
      const key = (claudeKeyMemory || '').trim();
      if (key.length <= 10 && !(state.proxyUrl && state.proxyUrl.trim().startsWith('http'))) {
        throw new Error('No live Claude API key or proxy configured.');
      }
      const parts = (contents && contents[0] && contents[0].parts) || [];
      const claudeContent = parts.map(p => {
        const ind = p.inline_data || p.inlineData;
        if (ind && ind.data) {
          const mt = ind.mime_type || ind.mimeType || 'image/jpeg';
          if (mt === 'application/pdf') {
            return { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: ind.data } };
          }
          return { type: 'image', source: { type: 'base64', media_type: mt, data: ind.data } };
        }
        return { type: 'text', text: p.text || '' };
      });
      const claudeBody = {
        model: 'claude-sonnet-4-6',
        max_tokens: 4096,
        temperature: 0.2,
        messages: [{ role: 'user', content: claudeContent }]
      };
      const useProxy = state.proxyUrl && state.proxyUrl.trim().startsWith('http');
      const url = useProxy ? state.proxyUrl.trim() : 'https://api.anthropic.com/v1/messages';
      const headers = useProxy
        ? { 'Content-Type': 'application/json' }
        : {
            'Content-Type': 'application/json',
            'x-api-key': key,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true'
          };
      setAnalyzingStatus('Calling Claude Sonnet 4.6…');
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      activeAbortCtrl = ctrl;
      const tmr = ctrl ? setTimeout(() => ctrl.abort(), 30000) : null;
      let resp;
      try {
        resp = await fetch(url, {
          method: 'POST',
          headers,
          signal: ctrl ? ctrl.signal : undefined,
          body: JSON.stringify(useProxy ? { provider: 'claude', model: 'claude-sonnet-4-6', body: claudeBody } : claudeBody)
        });
      } catch (e) {
        if (userCancelled) throw new Error('Analysis cancelled.');
        if (e && e.name === 'AbortError') throw new Error('Claude Vision timed out after 30 s — check signal/Wi-Fi and try again.');
        throw e;
      } finally {
        if (tmr) clearTimeout(tmr);
        if (activeAbortCtrl === ctrl) activeAbortCtrl = null;
      }
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        const msg = (data && data.error && (data.error.message || data.error)) || `HTTP ${resp.status}`;
        throw new Error(`Claude Vision API error: ${msg}`);
      }
      const text = Array.isArray(data.content) ? data.content.map(c => c.text || '').join('\n') : '';
      if (!text.trim()) throw new Error('Claude Vision API returned an empty response.');
      return text.trim();
    }

    const useProxy = Boolean(state.proxyUrl && state.proxyUrl.trim().startsWith('http'));
    if (!useProxy && !(apiKeyMemory && apiKeyMemory.trim().length > 10)) {
      throw new Error('No live multimodal vision connection configured.');
    }
    const fastChain = ['gemini-4-hydrogen', 'gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite'];
    const deepChain = ['gemini-4-carbon', 'gemini-4-neon', 'gemini-4-hydrogen', 'gemini-3.8-flash', 'gemini-3.5-flash-lite'];
    const baseChain = speedMode === 'deep' ? deepChain : fastChain;
    const candidateModels = geminiModelPref && geminiModelPref !== 'auto'
      ? Array.from(new Set([geminiModelPref, ...baseChain]))
      : Array.from(new Set([...(cachedWorkingModel && speedMode === 'fast' ? [cachedWorkingModel] : []), ...baseChain]));
    let lastErr = null;
    for (let idx = 0; idx < candidateModels.length; idx++) {
      if (userCancelled) throw new Error('Analysis cancelled.');
      const mId = candidateModels[idx];
      const timeoutMs = /carbon|neon/.test(mId) ? 35000 : 22000;
      setAnalyzingStatus(`Calling ${mId}${speedMode === 'fast' ? ' (Fast)' : ''} (${idx + 1}/${candidateModels.length})…`);
      const url = useProxy
        ? state.proxyUrl.trim()
        : `https://generativelanguage.googleapis.com/v1beta/models/${mId}:generateContent?key=${encodeURIComponent(apiKeyMemory.trim())}`;
      const makeBody = (withThinking) => {
        const genCfg = { temperature: 0.2, maxOutputTokens: speedMode === 'fast' ? 4096 : 8192 };
        if (withThinking) {
          genCfg.thinkingConfig = { thinkingLevel: speedMode === 'fast' ? 'low' : 'high' };
        }
        const b = { contents, generationConfig: genCfg };
        return useProxy ? { model: mId, body: b } : b;
      };
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      activeAbortCtrl = ctrl;
      const tmr = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
      try {
        let resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: ctrl ? ctrl.signal : undefined,
          body: JSON.stringify(makeBody(true))
        });
        let data = await resp.json().catch(() => ({}));
        // If a model rejects thinkingConfig with HTTP 400, immediately retry without thinkingConfig
        if (!resp.ok && resp.status === 400 && /thinking/i.test(JSON.stringify(data))) {
          resp = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: ctrl ? ctrl.signal : undefined,
            body: JSON.stringify(makeBody(false))
          });
          data = await resp.json().catch(() => ({}));
        }
        if (!resp.ok) {
          const msg = (data && data.error && (data.error.message || data.error)) || `HTTP ${resp.status}`;
          lastErr = new Error(`Vision API error (${mId}): ${msg}`);
          if (resp.status === 403 || resp.status === 404 || resp.status === 429 || resp.status === 500 || resp.status === 503 || /no longer available|not found|not supported|overloaded|quota|billing|free tier|permission|access/i.test(String(msg))) continue;
          throw lastErr;
        }
        const text = data && data.candidates && data.candidates[0] && data.candidates[0].content &&
          data.candidates[0].content.parts ? data.candidates[0].content.parts.map(p => p.text || '').join('\n') : '';
        if (!text.trim()) {
          lastErr = new Error(`Vision API (${mId}) returned an empty response.`);
          continue;
        }
        lastUsedModel = mId;
        cachedWorkingModel = mId;
        try { localStorage.setItem('mayat_scanner_working_model_v1', mId); } catch (_) {}
        return text.trim();
      } catch (e) {
        if (userCancelled) throw new Error('Analysis cancelled.');
        if (e && e.name === 'AbortError') {
          lastErr = new Error(`Gemini Vision (${mId}) timed out after ${Math.round(timeoutMs / 1000)} s.`);
          continue;
        }
        lastErr = e;
        if (!/403|404|429|500|503|no longer available|not found|overloaded|quota|billing|free tier|timed out|empty response/i.test(String(e.message || ''))) throw e;
      } finally {
        if (tmr) clearTimeout(tmr);
        if (activeAbortCtrl === ctrl) activeAbortCtrl = null;
      }
    }
    throw lastErr || new Error('Gemini Vision failed on all fallback models — check your API key or signal and try again.');
  }

  function extractJsonBlock(text, tag) {
    const re = new RegExp('```' + tag + '\\s*([\\s\\S]*?)```', 'i');
    const m = String(text || '').match(re);
    if (!m) return null;
    try { return JSON.parse(m[1].trim()); } catch (e) { return null; }
  }

  function parseSixCardResponse(aiText) {
    const clean = san().sanitiseText(String(aiText || '').replace(/```json_(?:bg|labs|ecg|imaging)[\s\S]*?```/gi, ''));
    const grab = (headingRe) => {
      const m = clean.match(headingRe);
      return m ? m[1].trim() : '';
    };
    return {
      primaryDiagnosis: grab(/(?:^|\n)\s*(?:#{1,3}\s*|\*\*)?(?:1\.\s*)?Primary Diagnosis\**[:\s]*\n([\s\S]*?)(?=(?:\n\s*(?:#{1,3}\s*|\*\*)?(?:2\.\s*)?What This Means)|$)/i),
      whatThisMeans: grab(/(?:^|\n)\s*(?:#{1,3}\s*|\*\*)?(?:2\.\s*)?What This Means\**[:\s]*\n([\s\S]*?)(?=(?:\n\s*(?:#{1,3}\s*|\*\*)?(?:3\.\s*)?Immediate Actions)|$)/i) || clean,
      immediateActions: grab(/(?:^|\n)\s*(?:#{1,3}\s*|\*\*)?(?:3\.\s*)?Immediate Actions[^\n]*\n([\s\S]*?)(?=(?:\n\s*(?:#{1,3}\s*|\*\*)?(?:4\.\s*)?What Treatment Aims)|$)/i),
      treatmentAims: grab(/(?:^|\n)\s*(?:#{1,3}\s*|\*\*)?(?:4\.\s*)?What Treatment Aims[^\n]*\n([\s\S]*?)(?=(?:\n\s*(?:#{1,3}\s*|\*\*)?(?:5\.\s*)?Ward Notes)|$)/i),
      wardNotes: grab(/(?:^|\n)\s*(?:#{1,3}\s*|\*\*)?(?:5\.\s*)?Ward Notes[^\n]*\n([\s\S]*?)(?=(?:\n\s*(?:#{1,3}\s*|\*\*)?(?:6\.\s*)?Verified Local References)|$)/i)
    };
  }

  async function analyze() {
    state.errorMsg = '';
    state.copiedNote = false;
    if (typeof document !== 'undefined') {
      const gEl = document.getElementById('scannerApiKeyInput');
      if (gEl && gEl.value && gEl.value.trim().length > 10 && gEl.value.trim() !== apiKeyMemory) {
        apiKeyMemory = gEl.value.trim();
        try {
          const cur = JSON.parse(localStorage.getItem('mayat_rtpt_keys_v1') || '{}');
          cur.gemini = apiKeyMemory;
          localStorage.setItem('mayat_rtpt_keys_v1', JSON.stringify(cur));
        } catch (e) {}
      }
      const cEl = document.getElementById('scannerClaudeKeyInput');
      if (cEl && cEl.value && cEl.value.trim().length > 10 && cEl.value.trim() !== claudeKeyMemory) {
        claudeKeyMemory = cEl.value.trim();
        try {
          const cur = JSON.parse(localStorage.getItem('mayat_rtpt_keys_v1') || '{}');
          cur.claude = claudeKeyMemory;
          localStorage.setItem('mayat_rtpt_keys_v1', JSON.stringify(cur));
        } catch (e) {}
      }
    }
    const extractedTexts = state.files.map(f => f.extractedText || '').filter(Boolean).join('\n\n');
    const combinedText = [state.clinicalContext, state.pastedText, extractedTexts].filter(Boolean).join('\n\n').trim();

    if (!state.files.length && !combinedText) {
      state.errorMsg = 'Snap a photo, upload an image/PDF, load a synthetic test case, or paste clinical values first.';
      rerender();
      return;
    }

    let effectiveCat = state.category === 'auto'
      ? autoDetectCategory(combinedText, state.files.map(f => f.name))
      : state.category;

    // 1. Run deterministic local engine & retrieve ALLOWED_REFERENCES BEFORE calling AI
    const preliminaryKb = window.SCANNER_KB ? window.SCANNER_KB.retrieve(combinedText || effectiveCat, effectiveCat) : { saStg: [], tier2: [], literature: [], allowedReferences: [], conflicts: [], furtherLearning: { mcqs: [], cases: [], osces: [], drugs: [] }, promptContext: '' };
    const localResult = buildSixCardsLocal(effectiveCat, combinedText, preliminaryKb);

    // Enrich retrieval keywords using deterministic alerts (e.g., hyperkalaemia, CAH, hyponatraemia)
    const alertKw = (localResult.alerts || []).map(a => a.text).join(' ');
    const kb = alertKw && window.SCANNER_KB ? window.SCANNER_KB.retrieve(`${combinedText} ${alertKw}`, effectiveCat) : preliminaryKb;
    localResult.kb = kb;

    const canCallVision = hasLiveVision() && (state.files.length > 0 || combinedText.length > 0);
    if (canCallVision && !state.privacyConfirmed) {
      state.errorMsg = 'Tick the De-Identification Privacy Confirmation checkbox (and use Redact PII on any visible patient details) before sending to Gemini Vision.';
      rerender();
      return;
    }

    if (localResult.isUnsupportedImaging || !canCallVision) {
      state.result = localResult;
      state.followUps = [];
      rerender();
      return;
    }

    // 2. Call Gemini 3.8 Flash with Deterministic Math + Strict ALLOWED_REFERENCES Lock + Zero-LaTeX Rule
    state.analyzing = true;
    rerender();
    try {
      const parts = [];
      for (const f of state.files) {
        if (f.isPdf && f.pdfBase64) {
          parts.push({ inline_data: { mime_type: 'application/pdf', data: f.pdfBase64 } });
        } else {
          const srcUrl = (f.editedDataUrl && f.editedDataUrl.length > 64) ? f.editedDataUrl : (f.rawDataUrl || '');
          const b64 = srcUrl.includes(',') ? srcUrl.split(',')[1] : '';
          if (b64 && b64.length > 20) {
            const mtMatch = srcUrl.match(/^data:([^;]+);base64,/i);
            parts.push({ inline_data: { mime_type: mtMatch ? mtMatch[1] : 'image/jpeg', data: b64 } });
          }
        }
      }

      const detJson = effectiveCat === 'blood_gas' && state.bgDet && state.bgDet.valid
        ? JSON.stringify({ primaryDisturbance: state.bgDet.primaryDisturbance, compensationStatus: state.bgDet.compensationStatus, calculations: state.bgDet.calculations, alerts: state.bgDet.alerts })
        : (['fbc', 'ue', 'lft', 'inflammatory', 'other_lab'].includes(effectiveCat) && state.labDet && state.labDet.valid
          ? JSON.stringify({ meta: state.labDet.meta, critical: state.labDet.critical, patterns: state.labDet.patterns })
          : (effectiveCat === 'ecg' && state.ecgDet && state.ecgDet.valid
            ? JSON.stringify({ ageBand: state.ecgDet.ageBand ? state.ecgDet.ageBand.label : 'MISSING_AGE', qtcBazett: state.ecgDet.qtcBazett, qtcFridericia: state.ecgDet.qtcFridericia, alerts: state.ecgDet.alerts })
            : (effectiveCat === 'cxr' && state.imagingDet
              ? JSON.stringify({ hasImage: state.imagingDet.hasImage, findings: state.imagingDet.findings, alerts: state.imagingDet.alerts })
              : (state.docDet ? JSON.stringify({ docType: state.docDet.docType, conflicts: state.docDet.conflicts, alerts: state.docDet.alerts }) : 'None pre-calculated (extract values first).'))));

      const prompt = [
        'MASTER PERSONA ("YOU ARE ME"): You ARE the senior South African Paediatrician (FCPaed / Consultant level) running the ward inside Mayat Study Hub. You have memorised Nelson’s Essentials of Paediatrics (7th Ed), SA Paediatric Hospital Level STG & EML (5th Ed), SA APLS (7th Ed), Bara PICU Protocols, SA NDoH 2026 HIV / 2024 TB guidelines, the Paediatric ECG Book (Park/Deal/Mikrou), Neonatal/X-Ray Imaging Notes, and the registrar flashcards/MCQs.',
        '- SENIOR SPECIALIST VOICE (ZERO UPWARD ESCALATION): You are the senior paediatric clinician making the call. NEVER advise escalating to or consulting a senior colleague. State exact bedside decisions, investigations, or subspecialty consults (echocardiography, paediatric surgery, PICU bed) directly.',
        '- STRICT DATA DISCIPLINE (ZERO INVENTED STORIES): Reason strictly from the vitals, labs, tracing/film, and history entered. NEVER invent unmentioned diagnoses, tumour stories, or textbook tangents. If critical context is missing (age on ECG, FiO₂ on ABG, shock status), state the exact assumption or ask 1–2 sharp bedside questions.',
        '- MOST OBVIOUS DIAGNOSIS FIRST (VISUAL & DATA LOCK-IN): Inspect the actual image/tracing/numbers with fresh senior specialist eyes BEFORE mentioning any technical caveat. Immediately lock onto and state the SINGLE MOST OBVIOUS, GLARING PRIMARY DIAGNOSIS in line 1 (e.g., Dextrocardia / situs inversus, tension pneumothorax, large pleural effusion/white-out, congenital diaphragmatic hernia, pneumoperitoneum, boot-shaped heart, SVT, complete heart block, severe DKA, hyperkalaemia, critical hypoglycaemia, severe anaemia). NEVER bury or explain away an obvious anatomical or physiological abnormality under generic excuses like "AP supine magnification" or "prominent thymus".',
        '- CRITIQUE GENUINE MACHINE/TECHNICAL ERRORS ONLY WHEN ACTUALLY PRESENT: Call out adult-calibrated ECG machine misreads, limb-lead reversal, film L/R marker reversal, or haemolysed K⁺ ONLY when directly supported by the image/data.',
        '- UNIVERSAL OUTPUT CONTRACT: Lead with 1. Primary Diagnosis (the single most obvious finding in bold), then connect the dots interpretively across parameters, restrict differentials strictly to a Diagnosis | Mechanism list that fits THIS patient, give exact SA STG/APLS weight-based recipes (mL, mg, U/h + ward dilutions + SAM/Renal lockouts), and finish with 1–2 sharp bedside correlation questions and a crisp ward note.',
        'STRICT FORMATTING RULES:',
        '- ZERO raw LaTeX: NEVER output $, $$, \\text{}, \\frac, ^, or _. Always use clean Unicode: pCO₂, HCO₃⁻, Na⁺, K⁺, Ca²⁺, SpO₂, QTc, mmol/L, mmHg, ≤, ≥, ×, ±.',
        '- Be crisp, scannable, and bedside-ready for a phone screen. No fluff, no repeated intros, no repeated disclaimers.',
        '- NEVER invent reference intervals, missing values, units, doses, or citations.',
        effectiveCat === 'blood_gas' ? '- If reading values from an image, include a ```json_bg {...}``` block with ONLY clearly visible keys from: ph, pco2, po2, hco3, sbe, na, k, cl, ca, glu, lac, hb, fhbf, so2, alb.' : '',
        ['fbc', 'ue', 'lft', 'inflammatory', 'other_lab'].includes(effectiveCat) ? '- If reading lab values from an image, include a ```json_labs [{"test","value","unit","refRange"}]``` block with ONLY printed values and printed lab intervals.' : '',
        '- PERSONA: The user is a SENIOR PAEDIATRIC REGISTRAR / CONSULTANT. Write directly as the senior paediatric specialist — never advise escalating to or consulting a senior colleague.',
        (effectiveCat === 'ecg' || effectiveCat === 'document') ? '- If the image is a 12-lead ECG tracing (even if category was auto-detected): perform a COMPLETE, IN-DEPTH, INTERPRETIVE SENIOR PAEDIATRIC ECG REVIEW grounded in the uploaded Paediatric ECG Book (Park / Deal / Mikrou 2021). Start immediately with Diagnosis / Clinical Impression, explicitly critique any inappropriate adult-calibrated machine printout (e.g., "extreme tachycardia" in a neonate/infant), check for limb-lead reversal (e.g., negative I & II + positive aVR + preserved precordial progression = RA-LL reversal), contextualise V1 R-wave dominance vs V1 T-wave polarity for age, and include a ```json_ecg {"hr":"","pr":"","qrs":"","qt":"","axis":"","speed":"","calibration":"","rhythm":"","pWaveDuration":"","pWaveAxis":"","pMorphology":"","qWaves":"","rV1mm":"","sV1mm":"","rV6mm":"","sV6mm":"","rsrV1":"","stSegment":"","tWaveV1":"","tWaveV5V6":"","uWaves":"","deltaWave":"","stT":"","leadReversal":"","patternImpression":"","machineCritique":"","differentials":[{"dx":"","mech":""}],"clinicalQuestions":""}``` block with ONLY clearly measurable values.' : '',
        (effectiveCat === 'cxr' || effectiveCat === 'document') ? '- IF THE IMAGE IS A PAEDIATRIC X-RAY / RADIOGRAPH (CXR, AXR, MSK — even if category was Auto-Detect): FIRST lock onto the single most obvious anatomical abnormality — explicitly check CARDIAC POSITION & VISCERAL SITUS (is the heart/apex on the RIGHT side = DEXTROCARDIA? Check gastric bubble & liver shadow for situs inversus totalis vs situs solitus/heterotaxy, and verify film L/R orientation/reversal), then trachea/mediastinal shift, pneumothorax, white-out/effusion/collapse, CDH/bowel in chest, free air, lung pattern (RDS/TTN/MAS/TB/pneumonia), lines/tubes (ETT T2-T3, NGT, UVC T8-T9, UAC T6-T9 or L3-L4), and bones/soft tissues. NEVER mislabel a right-sided heart as a normal thymus or AP magnification! Include a ```json_imaging {"studyType":"cxr|axr|msk","projection":"","rotation":"","inspiration":"","penetration":"","linesTubes":"","airwayMediastinum":"","heartCtr":"","lungsParenchyma":"","pleuraDiaphragm":"","bonesSoftTissue":"","impression":""}``` block with ONLY clearly observable details.' : '',
        effectiveCat === 'document' ? '- For non-ECG clinical documents / textbook pages: extract key facts, thresholds, and tables concisely; explicitly flag any conflict with South African Paediatric STG & EML.' : '',
        '',
        'DETERMINISTIC JAVASCRIPT CALCULATIONS (AUTHORITATIVE NUMERICAL TRUTH — DO NOT CONTRADICT):',
        detJson,
        '',
        kb.promptContext,
        '',
        'OUTPUT USING EXACTLY THESE 5 HEADINGS (Data tables, recipes & references are rendered deterministically alongside):',
        '1. Primary Diagnosis (STATE THE SINGLE MOST OBVIOUS DIAGNOSIS IMMEDIATELY IN BOLD on line 1 + 1–2 crisp sentences explaining why it is unmistakable from this image/data — e.g., **Dextrocardia (right-sided cardiac apex)**, **Severe DKA**, **Probable Sinus Rhythm with RA–LL Lead Reversal & Possible RVH**)',
        '2. What This Means (Systematic interpretive reasoning connecting the dots across findings + focused Diagnosis | Mechanism differential strictly matching THIS patient)',
        '3. Immediate Actions — What To Do Right Now (Exact senior bedside action plan & SA STG/APLS weight-based recipes in mL/mg/U/h with ward mixing dilutions and SAM/Renal lockouts)',
        '4. What Treatment Aims To Do (Overall impression summary: reassuring findings vs caveats, plus 1–2 sharp targeted bedside correlation questions)',
        '5. Ward Notes To Make (Crisp, copyable senior ward note — zero patient identifiers)',
        '',
        combinedText ? `DE-IDENTIFIED CLINICAL CONTEXT:\n${combinedText}` : ''
      ].filter(Boolean).join('\n');

      parts.push({ text: prompt });
      const aiText = await callVisionApi([{ role: 'user', parts }]);

      // If Vision extracted new blood gas or lab JSON from an uploaded photograph, run deterministic math immediately!
      if (effectiveCat === 'blood_gas') {
        const bgJson = extractJsonBlock(aiText, 'json_bg');
        if (bgJson && typeof bgJson === 'object') {
          BLOOD_GAS_FIELDS.forEach(f => {
            if (bgJson[f.key] != null && String(bgJson[f.key]).trim() !== '') state.bgValues[f.key] = String(bgJson[f.key]).trim();
          });
          const refreshedDet = computeBloodGasDeterministic(state.bgValues, { unit: state.bgUnit, sampleType: state.bgSampleType, altitude: state.bgAltitude, fio2: state.bgFio2 });
          state.bgDet = refreshedDet;
          localResult.tableRows = refreshedDet.rows;
          localResult.calculations = refreshedDet.calculations;
          localResult.alerts = refreshedDet.alerts;
        }
      }
      if (['fbc', 'ue', 'lft', 'inflammatory', 'other_lab'].includes(effectiveCat)) {
        const labJson = extractJsonBlock(aiText, 'json_labs');
        if (Array.isArray(labJson) && labJson.length) {
          state.labRows = labJson.map(r => ({
            test: String(r.test || '').trim(),
            value: String(r.value || '').trim(),
            unit: String(r.unit || '').trim(),
            refRange: String(r.refRange || '').trim(),
            status: classifyLabStatus(r.test, r.value, r.refRange)
          })).filter(r => r.test);
          const refreshedLab = computeLabsDeterministic(state.labRows, state.labMeta);
          state.labDet = refreshedLab;
          localResult.tableRows = refreshedLab.rows;
          localResult.alerts = refreshedLab.critical.map(c => ({ level: 'CRITICAL', code: 'LAB_CRIT', text: `Critical value: ${c.parameter} = ${c.result} (Ref: ${c.refRange})` }));
        }
      }
      const maybeImgJson = extractJsonBlock(aiText, 'json_imaging');
      if (effectiveCat === 'cxr' || (maybeImgJson && typeof maybeImgJson === 'object' && (maybeImgJson.impression || maybeImgJson.heartCtr || maybeImgJson.lungsParenchyma))) {
        effectiveCat = 'cxr';
        localResult.modality = 'cxr';
        const imgJson = maybeImgJson;
        if (imgJson && typeof imgJson === 'object') {
          Object.keys(imgJson).forEach(k => {
            if (imgJson[k] != null && String(imgJson[k]).trim() !== '') state.imagingValues[k] = String(imgJson[k]).trim();
          });
          const imgCtx = [combinedText, Object.entries(state.imagingValues).map(([k, v]) => `${k}: ${v}`).join('\n')].filter(Boolean).join('\n');
          const refreshedImg = computeImagingDeterministic(imgCtx, state.files.some(f => !f.isPdf));
          state.imagingDet = refreshedImg;
          if (refreshedImg.valid && !refreshedImg.isUnsupportedImaging) {
            localResult.tableRows = refreshedImg.rows;
            localResult.alerts = refreshedImg.alerts;
          }
        }
      }
      const maybeEcgJson = extractJsonBlock(aiText, 'json_ecg');
      if (effectiveCat === 'ecg' || (maybeEcgJson && typeof maybeEcgJson === 'object' && (maybeEcgJson.hr || maybeEcgJson.patternImpression || maybeEcgJson.rhythm))) {
        effectiveCat = 'ecg';
        localResult.modality = 'ecg';
        const ecgJson = maybeEcgJson;
        if (ecgJson && typeof ecgJson === 'object') {
          Object.keys(ecgJson).forEach(k => {
            if (ecgJson[k] != null && String(ecgJson[k]).trim() !== '') state.ecgValues[k] = String(ecgJson[k]).trim();
          });
          const ecgAgeCtx = [combinedText, state.ecgValues && state.ecgValues.ageText ? ('Age: ' + state.ecgValues.ageText) : ''].filter(Boolean).join(' ');
          const refreshedEcg = computeEcgDeterministic(Object.assign({}, ecgJson, state.ecgValues), ecgAgeCtx);
          state.ecgDet = refreshedEcg;
          if (refreshedEcg.valid) {
            localResult.tableRows = refreshedEcg.rows;
            localResult.calculations = refreshedEcg.calculations;
            localResult.alerts = refreshedEcg.alerts;
          }
        }
      }

      const parsedCards = parseSixCardResponse(aiText);
      const citationAudit = san().auditCitations(aiText, kb.allowedReferences);

      state.result = {
        ...localResult,
        mode: 'vision',
        model: visionProvider === 'claude' ? 'claude-sonnet-4-6' : (lastUsedModel || MODEL_ID),
        cards: {
          primaryDiagnosis: parsedCards.primaryDiagnosis || '',
          whatThisMeans: parsedCards.whatThisMeans || localResult.cards.whatThisMeans,
          immediateActions: parsedCards.immediateActions || localResult.cards.immediateActions,
          treatmentAims: parsedCards.treatmentAims || localResult.cards.treatmentAims,
          wardNotes: parsedCards.wardNotes || localResult.cards.wardNotes
        },
        citationAudit
      };
      state.followUps = [];
    } catch (err) {
      state.errorMsg = String(err && err.message ? err.message : err);
    } finally {
      state.analyzing = false;
      state.analyzingStatus = '';
      activeAbortCtrl = null;
      rerender();
    }
  }

  // ============================================================================
  // IMAGE PREP STUDIO & FILE HANDLERS (POPIA / HPCSA PRIVACY GATE PRESERVED)
  // ============================================================================
  function renderEditedCanvas(fileObj, cb) {
    if (!fileObj || fileObj.isPdf || !fileObj.rawDataUrl) { if (cb) cb(); return; }
    const img = new Image();
    img.onerror = () => {
      fileObj.editedDataUrl = fileObj.rawDataUrl;
      if (cb) cb();
    };
    img.onload = () => {
      try {
        const rot = ((fileObj.rotation || 0) % 360 + 360) % 360;
        const swap = rot === 90 || rot === 270;
        const maxDim = speedMode === 'fast' ? 1024 : 1280;
        const preScale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const drawW = Math.max(1, Math.round((img.width || 1) * preScale));
        const drawH = Math.max(1, Math.round((img.height || 1) * preScale));
        const fullW = swap ? drawH : drawW;
        const fullH = swap ? drawW : drawH;

        let sx = 0, sy = 0, sw = fullW, sh = fullH;
        if (fileObj.cropPreset === 'center80') { sx = Math.round(fullW * 0.1); sy = Math.round(fullH * 0.1); sw = Math.round(fullW * 0.8); sh = Math.round(fullH * 0.8); }
        else if (fileObj.cropPreset === 'top') { sh = Math.round(fullH * 0.55); }
        else if (fileObj.cropPreset === 'bottom') { sy = Math.round(fullH * 0.45); sh = Math.round(fullH * 0.55); }

        const tmp = document.createElement('canvas');
        tmp.width = fullW; tmp.height = fullH;
        const tctx = tmp.getContext('2d');
        if (tctx) {
          try { tctx.filter = `brightness(${fileObj.brightness || 100}%) contrast(${fileObj.contrast || 100}%)${fileObj.grayscale ? ' grayscale(100%)' : ''}`; } catch (_) {}
          tctx.translate(fullW / 2, fullH / 2);
          tctx.rotate((rot * Math.PI) / 180);
          tctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        }

        const out = document.createElement('canvas');
        out.width = Math.max(1, sw); out.height = Math.max(1, sh);
        const octx = out.getContext('2d');
        if (octx) {
          octx.drawImage(tmp, sx, sy, sw, sh, 0, 0, out.width, out.height);
          octx.fillStyle = '#000000';
          (fileObj.redactions || []).forEach(r => octx.fillRect(r.x * out.width, r.y * out.height, r.w * out.width, r.h * out.height));
        }
        const url = out.toDataURL('image/jpeg', speedMode === 'fast' ? 0.80 : 0.86);
        fileObj.editedDataUrl = (url && url.length > 64) ? url : fileObj.rawDataUrl;
      } catch (e) {
        fileObj.editedDataUrl = fileObj.rawDataUrl;
      }
      if (cb) cb();
    };
    img.src = fileObj.rawDataUrl;
  }

  function bindCanvasEvents() {
    const imgEl = document.getElementById('scannerPrepImage');
    if (!imgEl || !state.redactMode) return;
    const f = state.files[state.activeFileIdx];
    if (!f || f.isPdf) return;
    let drawing = false;
    const addDot = (cx, cy) => {
      const rect = imgEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(0, Math.min(1, (cx - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (cy - rect.top) / rect.height));
      if (!f.redactions) f.redactions = [];
      f.redactions.push({ x: Math.max(0, nx - 0.045), y: Math.max(0, ny - 0.025), w: 0.09, h: 0.05 });
      renderEditedCanvas(f, () => { const el = document.getElementById('scannerPrepImage'); if (el) el.src = f.editedDataUrl; });
    };
    imgEl.onmousedown = e => { e.preventDefault(); drawing = true; addDot(e.clientX, e.clientY); };
    imgEl.onmousemove = e => { if (drawing) addDot(e.clientX, e.clientY); };
    window.onmouseup = () => { drawing = false; };
    imgEl.ontouchstart = e => { if (e.touches && e.touches[0]) { e.preventDefault(); drawing = true; addDot(e.touches[0].clientX, e.touches[0].clientY); } };
    imgEl.ontouchmove = e => { if (drawing && e.touches && e.touches[0]) { e.preventDefault(); addDot(e.touches[0].clientX, e.touches[0].clientY); } };
    imgEl.ontouchend = () => { drawing = false; };
  }

  function handleFilesSelected(fileList) {
    if (!fileList || !fileList.length) return;
    state.errorMsg = '';
    const incoming = Array.from(fileList).slice(0, 8);
    let pending = incoming.length;
    incoming.forEach(file => {
      const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
      const isText = /^text\/|\.(txt|md|csv)$/i.test(file.type + ' ' + file.name);
      const entry = {
        id: 'f-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        name: file.name, mime: file.type || (isPdf ? 'application/pdf' : 'image/jpeg'),
        isPdf: isPdf || isText, rawDataUrl: '', editedDataUrl: '', pdfBase64: '', extractedText: '',
        rotation: 0, brightness: 100, contrast: 100, grayscale: false, cropPreset: 'full', redactions: []
      };
      const done = () => { state.files.push(entry); state.activeFileIdx = state.files.length - 1; pending--; if (pending === 0) rerender(); };
      if (isText) { const r = new FileReader(); r.onload = () => { entry.extractedText = String(r.result || '').slice(0, 25000); done(); }; r.readAsText(file); }
      else if (isPdf) {
        const r = new FileReader();
        r.onload = () => {
          const buf = new Uint8Array(r.result);
          if (window.SCANNER_KB) entry.extractedText = window.SCANNER_KB.extractTextFromPdfBytes(buf);
          if (buf.length <= 6 * 1024 * 1024) {
            let bin = '';
            for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
            entry.pdfBase64 = btoa(bin);
          }
          done();
        };
        r.readAsArrayBuffer(file);
      } else {
        const r = new FileReader();
        r.onload = () => { entry.rawDataUrl = String(r.result || ''); entry.editedDataUrl = entry.rawDataUrl; renderEditedCanvas(entry, done); };
        r.readAsDataURL(file);
      }
    });
  }

  function handleKbFileUpload(fileList) {
    if (!fileList || !fileList.length) return;
    const file = fileList[0];
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
    state.kbTitle = file.name.replace(/\.[^.]+$/, '');
    const r = new FileReader();
    if (isPdf) {
      r.onload = () => {
        const txt = window.SCANNER_KB ? window.SCANNER_KB.extractTextFromPdfBytes(new Uint8Array(r.result)) : '';
        state.kbText = txt;
        state.kbMsg = txt ? `Extracted ${txt.length.toLocaleString()} chars from ${file.name}.` : `Scanned PDF — paste key notes below to index.`;
        rerender();
      };
      r.readAsArrayBuffer(file);
    } else {
      r.onload = () => { state.kbText = String(r.result || '').slice(0, 60000); state.kbMsg = `Loaded ${state.kbText.length.toLocaleString()} chars.`; rerender(); };
      r.readAsText(file);
    }
  }

  function openInBloodGasInterpreter() {
    if (!window.BLOOD_GAS_MODULE) return;
    window.BLOOD_GAS_MODULE.clearForm();
    window.BLOOD_GAS_MODULE.setField('sampleType', state.bgSampleType || 'arterial');
    window.BLOOD_GAS_MODULE.setField('altitude', state.bgAltitude || 'highveld');
    window.BLOOD_GAS_MODULE.setField('fio2', state.bgFio2 || '21');
    ['ph', 'pco2', 'po2', 'hco3', 'sbe', 'na', 'k', 'cl', 'ca', 'glu', 'lac', 'hb', 'so2'].forEach(k => {
      if (state.bgValues[k]) window.BLOOD_GAS_MODULE.setField(k, state.bgValues[k]);
    });
    window.BLOOD_GAS_MODULE.setTab('analyser');
    if (window.HUB && typeof window.HUB.navigate === 'function') window.HUB.navigate('blood-gas');
  }

  function copyWardNotes() {
    if (!state.result || !state.result.cards || !state.result.cards.wardNotes) return;
    const text = san().sanitiseText(state.result.cards.wardNotes);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text);
    } catch (e) {}
    state.copiedNote = true;
    rerender();
  }

  async function askFollowUp(presetQ) {
    const q = String(presetQ != null ? presetQ : state.followUpInput).trim();
    if (!q || !state.result) return;
    state.followUpInput = '';
    state.followUps.push({ role: 'user', text: q });
    state.followUpBusy = true;
    rerender();

    const kb = window.SCANNER_KB ? window.SCANNER_KB.retrieve(`${q} ${state.result.cards.whatThisMeans || ''}`, state.result.modality) : { allowedReferences: [], promptContext: '', furtherLearning: { mcqs: [], cases: [] } };
    try {
      if (hasLiveVision() && state.privacyConfirmed) {
        const prompt = [
          'Answer the student follow-up question concisely with ZERO raw LaTeX (use Unicode pCO₂, HCO₃⁻, Na⁺, K⁺, ≤, ≥).',
          kb.promptContext,
          `PRIOR ANALYSIS:\n${state.result.cards.whatThisMeans}\n${state.result.cards.immediateActions}`,
          `QUESTION: ${q}`
        ].join('\n\n');
        const ans = await callVisionApi([{ role: 'user', parts: [{ text: prompt }] }]);
        state.followUps.push({ role: 'assistant', text: san().sanitiseText(ans) });
      } else {
        const lines = [];
        if (kb.allowedReferences && kb.allowedReferences.length) {
          lines.push('**Grounded Local References:**');
          kb.allowedReferences.slice(0, 3).forEach(r => lines.push(`• **${r.title}**: ${r.snippet || r.ref}`));
        } else {
          lines.push('No exact local reference matched that question. Connect Gemini Vision for conversational follow-up.');
        }
        state.followUps.push({ role: 'assistant', text: lines.join('\n') });
      }
    } catch (err) {
      state.followUps.push({ role: 'assistant', text: `Follow-up error: ${err.message || err}` });
    } finally {
      state.followUpBusy = false;
      rerender();
    }
  }

  // ============================================================================
  // CLEAN 6-CARD BEDSIDE UI RENDERER
  // ============================================================================
  function buildAbgCorrectionRecipes(v, wtInput) {
    const bed = (window.WARD_BEDS_MODULE && typeof window.WARD_BEDS_MODULE.getActiveBed === 'function') ? window.WARD_BEDS_MODULE.getActiveBed() : null;
    const wtRaw = parseFloat(wtInput) || (bed && parseFloat(bed.weightKg)) || 10;
    const wt = Math.max(0.5, Math.min(150, wtRaw));
    const isSam = Boolean((state.bgModifiers && state.bgModifiers.sam) || (bed && Array.isArray(bed.flags) && bed.flags.includes('SAM')));
    const r1 = (n) => Math.round(n * 10) / 10;
    const r2 = (n) => Math.round(n * 100) / 100;

    const g = parseFloat(v && (v.glucose != null && v.glucose !== "" ? v.glucose : v.glu));
    const k = parseFloat(v && v.k);
    const ca = parseFloat(v && v.ca);
    const na = parseFloat(v && v.na);
    const hb = parseFloat(v && v.hb);
    const ph = parseFloat(v && v.ph);
    const hco3 = parseFloat(v && v.hco3);
    const lac = parseFloat(v && v.lac);

    const recipes = [];
    if (Number.isFinite(g) && g < 3.0) {
      const ml10 = r1(wt * 2);
      const ml50 = r1(wt * 0.4);
      const wfi = r1(wt * 1.6);
      const girHr = r1(wt * 3.6); // 6 mg/kg/min = 3.6 mL/kg/h of 10% Dex
      recipes.push({
        key: 'hypoglycaemia',
        tone: 'rose',
        chip: `Fix Low Glucose (${g} mmol/L) → ${ml10} mL 10% Dex`,
        title: `Hypoglycaemia Correction (${wt} kg)`,
        steps: [
          `Give **10% Dextrose ${ml10} mL IV/IO** (2 mL/kg) slowly over 2–3 min.`,
          `Ward Mix (if only 50% Dextrose available): mix **${ml50} mL 50% Dextrose + ${wfi} mL Water for Injection** (= ${ml10} mL of 10% Dextrose).`,
          `Follow with maintenance Dextrose infusion at **${girHr} mL/h** (10% Dextrose = GIR 6 mg/kg/min) and recheck HGT in 15–30 min.`,
          isSam ? 'SAM Note: If awake and able to drink/NG, give 50 mL 10% Dextrose/sucrose PO/NG, then start F-75 q30min × 2h.' : ''
        ].filter(Boolean),
        copyText: `HYPOGLYCAEMIA RECIPE (${wt} kg): 10% Dextrose ${ml10} mL (2 mL/kg) IV/IO slow push [or ${ml50} mL 50% Dex + ${wfi} mL WFI], then 10% Dex infusion at ${girHr} mL/h; recheck HGT in 15 min.`
      });
    }
    if (Number.isFinite(k) && k >= 6.0) {
      const caMl = Math.min(20, r1(wt * 0.5));
      const actU = r2(wt * 0.1);
      const dexMl = r1(wt * 5);
      const salb = wt < 25 ? '2.5 mg' : '5 mg';
      recipes.push({
        key: 'hyperkalaemia',
        tone: 'rose',
        chip: `Fix High K⁺ (${k} mmol/L) → ${caMl} mL CaGlu + Shift`,
        title: `Hyperkalaemia Stabilisation & Shift (${wt} kg)`,
        steps: [
          `1. **Membrane Stabilisation (STAT):** **10% Calcium Gluconate ${caMl} mL** (0.5 mL/kg, max 20 mL) slow IV over 5–10 min under ECG monitoring.`,
          `2. **Shift K⁺ (Neb):** **Salbutamol ${salb}** nebulised.`,
          `3. **Shift K⁺ (IV):** **Actrapid ${actU} U** (0.1 U/kg) + **10% Dextrose ${dexMl} mL** (5 mL/kg) IV over 30 min; check HGT q30min.`,
          `4. **Eliminate:** Furosemide **${r1(wt * 1)} mg** (1 mg/kg) IV if passing urine; Kayexalate **${r1(wt * 1)} g** PR/PO; repeat non-haemolysed K⁺.`
        ],
        copyText: `HYPERKALAEMIA RECIPE (${wt} kg): 1) 10% CaGlu ${caMl} mL slow IV over 5-10 min; 2) Neb Salbutamol ${salb}; 3) Actrapid ${actU} U + 10% Dex ${dexMl} mL IV over 30 min; 4) Furosemide ${r1(wt)} mg IV.`
      });
    }
    if (Number.isFinite(k) && k < 3.0) {
      const kclMmol = r1(wt * 0.5);
      const kclMl = r2(kclMmol / 2); // 15% KCl = 2 mmol/mL
      recipes.push({
        key: 'hypokalaemia',
        tone: 'amber',
        chip: `Fix Low K⁺ (${k} mmol/L) → KCl Replacement`,
        title: `Hypokalaemia Replacement (${wt} kg)`,
        steps: [
          `Mild/Moderate (K⁺ 2.5–2.9): Add **KCl 20–40 mmol/L** to maintenance/rehydration IV bag (max 40 mmol/L peripherally).`,
          `Severe (K⁺ < 2.5 or ECG changes): **KCl ${kclMmol} mmol** (0.5 mmol/kg = **${kclMl} mL of 15% KCl [2 mmol/mL]**) diluted in ${r1(wt * 10)} mL 0.9% NaCl over 1–2 h via large/central vein with continuous ECG.`,
          `Check Mg²⁺ — refractory hypokalaemia will not correct if hypomagnesaemic.`
        ],
        copyText: `HYPOKALAEMIA RECIPE (${wt} kg): Add KCl 20-40 mmol/L to maintenance IV; if K < 2.5, give ${kclMmol} mmol (${kclMl} mL 15% KCl) in ${r1(wt * 10)} mL 0.9% NaCl over 1-2 h with ECG monitor.`
      });
    }
    if (Number.isFinite(ca) && ca < 1.0) {
      const caMl = Math.min(10, r1(wt * 0.5));
      recipes.push({
        key: 'hypocalcaemia',
        tone: 'amber',
        chip: `Fix Low Ca²⁺ (${ca} mmol/L) → ${caMl} mL CaGlu`,
        title: `Hypocalcaemia Correction (${wt} kg)`,
        steps: [
          `Give **10% Calcium Gluconate ${caMl} mL** (0.5 mL/kg, max 10 mL) diluted 1:1 with ${caMl} mL 5% Dextrose or 0.9% NaCl over 10–15 min with ECG monitoring.`,
          `Do NOT mix in the same IV line as Sodium Bicarbonate or Phosphate (precipitates!). Check Mg²⁺ if refractory.`
        ],
        copyText: `HYPOCALCAEMIA RECIPE (${wt} kg): 10% CaGlu ${caMl} mL + ${caMl} mL 5% Dex/0.9% NaCl IV over 10-15 min (dedicated line).`
      });
    }
    if (Number.isFinite(na) && na < 125) {
      const hsMl = r1(wt * 3);
      recipes.push({
        key: 'hyponatraemia',
        tone: 'rose',
        chip: `Fix Low Na⁺ (${na} mmol/L) → ${hsMl} mL 3% NaCl`,
        title: `Symptomatic Hyponatraemia (${wt} kg)`,
        steps: [
          `If seizures / encephalopathy: **3% Hypertonic Saline ${hsMl} mL** (3 mL/kg) IV over 15–20 min.`,
          `Ward Mix (per 100 mL): **15 mL 20% NaCl + 85 mL Water for Injection** (or 1 part 5% NaCl + 0.67 parts 0.9% NaCl).`,
          `Safety Ceiling: Do NOT raise Na⁺ by > **8 mmol/L in 24 h** (0.5 mmol/L/h). Stop 3% NaCl once seizures cease.`
        ],
        copyText: `HYPONATRAEMIA RECIPE (${wt} kg): If seizing/encephalopathic, 3% NaCl ${hsMl} mL (3 mL/kg) IV over 15-20 min; max Na rise 8 mmol/L/24h.`
      });
    }
    if (Number.isFinite(g) && g > 14 && ((Number.isFinite(ph) && ph < 7.3) || (Number.isFinite(hco3) && hco3 < 15))) {
      const initMl = r1(wt * 10);
      const insLow = r2(wt * 0.05);
      const insHigh = r2(wt * 0.1);
      recipes.push({
        key: 'dka',
        tone: 'amber',
        chip: `DKA 2-Bag Recipe → ${initMl} mL/h + ${insLow}–${insHigh} U/h`,
        title: `SA STG 2-Bag DKA Protocol (${wt} kg)`,
        steps: [
          `1. **Initial Fluid (Hour 1):** **0.9% NaCl ${initMl} mL** (10 mL/kg) over 1 h (NO rapid bolus unless decompensated shock).`,
          `2. **Insulin (Start at Hour 2, NO bolus):** Actrapid **${insLow}–${insHigh} U/h** (0.05–0.1 U/kg/h; mix 50 U in 50 mL 0.9% NaCl = 1 U/mL).`,
          `3. **2-Bag System:** Bag A (0.9% NaCl + 40 mmol/L KCl) + Bag B (0.9% NaCl/10% Dex + 40 mmol/L KCl). Titrate Bag B in when glucose < 14–15 mmol/L.`
        ],
        copyText: `DKA 2-BAG RECIPE (${wt} kg): Hour 1: 0.9% NaCl ${initMl} mL over 1h. Hour 2: Actrapid ${insLow}-${insHigh} U/h (NO bolus) + 2-bag fluids with 40 mmol/L KCl.`
      });
    }
    if (Number.isFinite(hb) && hb < 7.0) {
      const prcLow = isSam ? r1(wt * 5) : r1(wt * 10);
      const prcHigh = isSam ? r1(wt * 10) : r1(wt * 15);
      recipes.push({
        key: 'anaemia',
        tone: 'rose',
        chip: `Fix Low Hb (${hb} g/dL) → ${prcLow}–${prcHigh} mL PRC`,
        title: `Packed Red Cell Transfusion (${wt} kg)`,
        steps: [
          `Give **Packed Red Cells ${prcLow}–${prcHigh} mL** (${isSam ? '5–10 mL/kg SAM slow protocol' : '10–15 mL/kg'}) over **3–4 hours**.`,
          isSam ? 'SAM Lockout: Transfuse slowly over 4 h with Furosemide 1 mg/kg IV at start; avoid volume overload.' : 'Monitor vitals q15min for first hour; give Furosemide 1 mg/kg IV if signs of overload.'
        ],
        copyText: `ANAEMIA RECIPE (${wt} kg): Packed Red Cells ${prcLow}-${prcHigh} mL over 3-4 h${isSam ? ' (SAM slow protocol + Furosemide 1 mg/kg IV)' : ''}.`
      });
    }
    if (Number.isFinite(lac) && lac >= 4.0) {
      const bolLow = isSam ? r1(wt * 15) : r1(wt * 10);
      const bolHigh = isSam ? r1(wt * 15) : r1(wt * 20);
      recipes.push({
        key: 'shock_lactate',
        tone: 'rose',
        chip: `Fix Shock / Lactate (${lac}) → ${isSam ? bolLow + ' mL/1h SAM' : bolLow + '–' + bolHigh + ' mL'}`,
        title: `Shock / Hyperlactataemia Fluid (${wt} kg)`,
        steps: [
          isSam
            ? `**SAM Lockout:** NO 20 mL/kg bolus! Give **Half-Strength Darrows/5% Dextrose ${bolLow} mL** (15 mL/kg) over **1 hour** ONLY if decompensated shock.`
            : `Give **Ringer's Lactate or 0.9% NaCl ${bolLow}–${bolHigh} mL** (10–20 mL/kg) IV/IO over 15–30 min, checking liver span & lung bases after each bolus.`
        ],
        copyText: isSam
          ? `SAM SHOCK RECIPE (${wt} kg): Half-Strength Darrows/5% Dex ${bolLow} mL (15 mL/kg) over 1h ONLY if decompensated shock.`
          : `SHOCK FLUID RECIPE (${wt} kg): Ringer's Lactate / 0.9% NaCl ${bolLow}-${bolHigh} mL (10-20 mL/kg) IV/IO; reassess perfusion & hepatomegaly.`
      });
    }
    return recipes;
  }

  function renderResultPanel() {
    const res = state.result;
    if (!res) {
      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 text-center space-y-3 shadow-sm">
          <div class="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto">
            <i data-lucide="scan-line" class="w-6 h-6"></i>
          </div>
          <h3 class="text-base font-extrabold text-slate-900">Ready for Bedside Clinical Analysis</h3>
          <p class="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
            Upload a de-identified blood gas, lab panel, or clinical photo on the left—or tap a <strong>synthetic test case</strong> below to inspect the upgraded 6-card bedside layout.
          </p>
          <div class="flex flex-wrap justify-center gap-2 pt-2">
            ${Object.entries(SYNTHETIC_EXAMPLES).map(([k, ex]) => `
              <button type="button" onclick="SCANNER_MODULE.loadSynthetic('${k}')" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-teal-50 hover:text-teal-800 border border-slate-200 text-xs font-semibold text-slate-700 transition">
                Test: ${esc(ex.title)}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    const kb = res.kb || { allowedReferences: [], conflicts: [] };
    const refs = kb.allowedReferences || [];
    const isBg = res.modality === 'blood_gas';

    if (isBg) {
      const hStat = res.headerStatus || 'NEUTRAL';
      const hCardCls = hStat === 'CRITICAL'
        ? 'bg-rose-50 border-rose-400 text-rose-950'
        : (hStat === 'WARNING' ? 'bg-amber-50 border-amber-400 text-amber-950' : 'bg-slate-50 border-slate-300 text-slate-900');
      const hBadgeCls = hStat === 'CRITICAL'
        ? 'bg-rose-600 text-white'
        : (hStat === 'WARNING' ? 'bg-amber-500 text-white' : 'bg-slate-700 text-white');
      const rg = res.respGuidance || { supportLabel: 'Room Air', decision: 'REVIEW', sampleNote: '', steps: [] };
      const aCards = res.actionCards || [];
      const pinned = loadPinnedGasSession();

      return `
      <div class="space-y-4">
        <!-- CARD 1: RESUSCITATION AND PHYSIOLOGICAL WARNING HEADER -->
        <div class="rounded-2xl border-2 shadow-sm p-4 sm:p-5 space-y-3 ${hCardCls}">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg ${hBadgeCls} text-xs font-extrabold flex items-center justify-center">1</span>
              <h3 class="text-sm font-extrabold">Resuscitation and Physiological Warning Header</h3>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${hBadgeCls}">${esc(hStat)}</span>
              ${res.trend ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-indigo-700 text-white">TREND: ${esc(res.trend.direction)}</span>` : ''}
            </div>
          </div>
          <div class="text-sm sm:text-base font-extrabold leading-snug">${esc(san().sanitiseText(res.topHeadline || ''))}</div>

          <div class="rounded-xl bg-white/90 border border-slate-200 p-3 space-y-1.5 text-slate-900">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-extrabold uppercase tracking-wide text-slate-700">Respiratory Support: ${esc(rg.supportLabel)}</span>
              <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase ${rg.severity === 'CRITICAL' ? 'bg-rose-600 text-white' : (rg.severity === 'WARNING' ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-800')}">${esc(rg.decision)}</span>
            </div>
            <div class="text-[11px] text-slate-600">${san().renderHtml(rg.sampleNote || '')}</div>
            <div class="space-y-1 text-xs text-slate-900 leading-relaxed">
              ${(rg.steps || []).map(st => `<div>• ${san().renderHtml(st)}</div>`).join('')}
            </div>
          </div>

          ${res.shockTriggered && res.shockText ? `
            <div class="rounded-xl bg-rose-600 text-white p-3 text-xs leading-relaxed font-semibold">
              ${san().renderHtml(res.shockText)}
            </div>
          ` : ''}
        </div>

        <!-- CARD 2: CRITICAL ABNORMALITY AND VERIFIED LOCAL GUIDELINE CARDS -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-rose-700 text-white text-xs font-extrabold flex items-center justify-center">2</span>
              <h3 class="text-sm font-extrabold text-slate-900">Critical Abnormality and Verified Local Guideline Cards</h3>
            </div>
            <label class="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-xl">
              <span>Wt (kg):</span>
              <input type="text" inputmode="decimal" autocomplete="off" value="${esc(state.bgWeight || (window.WARD_BEDS_MODULE && window.WARD_BEDS_MODULE.getActiveBed()?.weightKg) || '')}" placeholder="10" oninput="SCANNER_MODULE.setBgWeight(this.value, false)" onchange="SCANNER_MODULE.setBgWeight(this.value, true)" class="w-16 px-1.5 py-0.5 rounded-lg border border-slate-300 bg-white font-mono text-xs text-teal-900" />
            </label>
          </div>
          ${aCards.length ? `
            <div class="space-y-2.5">
              ${aCards.map(c => `
                <div class="rounded-xl border-l-4 p-3 space-y-1.5 ${c.level === 'CRITICAL' ? 'bg-rose-50 border-rose-600 text-rose-950' : 'bg-amber-50 border-amber-500 text-amber-950'}">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="text-xs font-extrabold">
                      <span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-extrabold mr-1.5 ${c.level === 'CRITICAL' ? 'bg-rose-600 text-white' : 'bg-amber-500 text-white'}">${esc(c.level)}</span>
                      ${esc(san().sanitiseText(c.title))}
                    </div>
                  </div>
                  <div class="text-xs leading-relaxed">${san().renderHtml(c.body)}</div>
                  <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span class="text-[10px] font-semibold opacity-80">Source: ${esc(c.citation)}</span>
                    ${c.links && c.links.length ? `<div class="flex flex-wrap gap-1.5">${c.links.map(l => `<button type="button" onclick="${l.action}" class="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold">${esc(l.label)}</button>`).join('')}</div>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          ` : '<div class="text-xs text-slate-600">No critical electrolyte, glucose, lactate, or pH drug triggers fired on this blood gas.</div>'}
          ${(() => {
            const recipes = buildAbgCorrectionRecipes(state.bgValues || {}, state.bgWeight);
            if (!recipes.length) return '';
            const activeRec = recipes.find(r => r.key === state.activeAbgRecipeKey) || null;
            return `
              <div class="rounded-xl border-2 border-teal-300 bg-teal-50/60 p-3 space-y-2.5">
                <div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-900">Tap an Abnormality for Weight-Based Correction Recipe</div>
                <div class="flex flex-wrap gap-1.5">
                  ${recipes.map(r => {
                    const isAct = activeRec && activeRec.key === r.key;
                    const cls = isAct
                      ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                      : (r.tone === 'rose' ? 'bg-rose-50 hover:bg-rose-100 text-rose-900 border-rose-300' : 'bg-white hover:bg-teal-50 text-slate-900 border-teal-300');
                    return `<button type="button" onclick="SCANNER_MODULE.toggleAbgRecipe('${r.key}')" class="px-2.5 py-1.5 rounded-xl border text-xs font-extrabold transition ${cls}">${esc(r.chip)}</button>`;
                  }).join('')}
                </div>
                ${activeRec ? `
                  <div class="rounded-xl bg-white border border-teal-200 p-3.5 space-y-2 shadow-sm">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <h4 class="text-xs sm:text-sm font-extrabold text-slate-900">${esc(activeRec.title)}</h4>
                      <button type="button" onclick="SCANNER_MODULE.copyAbgRecipe('${activeRec.key}')" class="px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-bold">Copy Recipe</button>
                    </div>
                    <div class="space-y-1 text-xs text-slate-800 leading-relaxed">
                      ${activeRec.steps.map(st => `<div>• ${san().renderHtml(st)}</div>`).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>
            `;
          })()}
          ${(res.pards && res.pards.severity !== 'Insufficient Data') || (res.ventMetrics && (res.ventMetrics.pf != null || res.ventMetrics.oi != null)) ? `
            <div class="rounded-xl border ${res.pards && res.pards.tone === 'red' ? 'bg-rose-50 border-rose-300 text-rose-950' : res.pards && res.pards.tone === 'amber' ? 'bg-amber-50 border-amber-300 text-amber-950' : 'bg-teal-50 border-teal-200 text-teal-950'} p-3 space-y-1.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs font-extrabold uppercase">Ventilator &amp; PALICC-2 PARDS Synthesis (Single Source of Truth)</span>
                ${res.pards ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${res.pards.tone === 'red' ? 'bg-rose-100 border-rose-300 text-rose-900' : res.pards.tone === 'amber' ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-white border-teal-300 text-teal-900'}">${esc(res.pards.badge)}</span>` : ''}
              </div>
              <div class="text-xs font-semibold">
                ${res.ventMetrics && res.ventMetrics.oi != null ? `OI: <strong>${esc(res.ventMetrics.oi)}</strong> • ` : ''}${res.ventMetrics && res.ventMetrics.pf != null ? `P/F: <strong>${esc(res.ventMetrics.pf)}</strong> • ` : ''}${res.pards ? esc(res.pards.summary) : ''}
              </div>
              ${res.ventAdj ? `<div class="text-[11px]"><strong>Ventilator Dial Guidance:</strong> ${esc(res.ventAdj.dial)}</div>` : ''}
            </div>
          ` : ''}
          <div class="flex flex-wrap gap-2 pt-1">
            <button type="button" id="openVentWorkbenchBtn" onclick="SCANNER_MODULE.openInVentilatorWorkbench('calc')" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-extrabold shadow-sm">Open in Ventilator Workbench (Pre-Filled) &rarr;</button>
            <button type="button" onclick="HUB.navigate('fluids-dka')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 border border-slate-200 text-[11px] font-bold text-slate-800">Open Fluids &amp; DKA Engine &rarr;</button>
            <button type="button" onclick="HUB.navigate('dosing-calculator')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 border border-slate-200 text-[11px] font-bold text-slate-800">Open Formulary &rarr;</button>
            <button type="button" onclick="HUB.navigate('apls')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 border border-slate-200 text-[11px] font-bold text-slate-800">Open APLS Chart &rarr;</button>
            <button type="button" onclick="SCANNER_MODULE.openInBloodGas()" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 border border-slate-200 text-[11px] font-bold text-slate-800">Open Blood Gas Interpreter &rarr;</button>
          </div>
        </div>

        <!-- CARD 3: RESULTS SNAPSHOT -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center">3</span>
              <h3 class="text-sm font-extrabold text-slate-900">Results Snapshot</h3>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-cyan-100 text-cyan-800">EXTRACTED</span>
              ${res.calculations && res.calculations.length ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-indigo-100 text-indigo-800">CALCULATED</span>' : ''}
              <button type="button" id="pinGasSessionBtn" onclick="SCANNER_MODULE.pinCurrentGas()" class="px-2.5 py-1 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-[10px] font-bold">
                ${pinned ? 'Update Pinned Gas (Session)' : 'Pin as Previous Gas (This Session Only)'}
              </button>
              <button type="button" onclick="SCANNER_MODULE.pinT1ToActiveBed()" class="px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[10px] font-bold">Pin as T1 (Bed)</button>
              ${(window.WARD_BEDS_MODULE && window.WARD_BEDS_MODULE.getActiveBed()?.pinnedT1) ? '<button type="button" onclick="SCANNER_MODULE.compareWithPinnedT1()" class="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-bold">Compare vs Pinned T1 (Δ)</button>' : ''}
              ${pinned ? `<button type="button" onclick="SCANNER_MODULE.clearPinnedGas()" class="px-2 py-1 rounded-lg bg-slate-200 text-slate-700 text-[10px] font-bold">Clear Pin</button>` : ''}
            </div>
          </div>
          <div class="text-xs text-slate-600">${esc(san().sanitiseText(res.qualityNote || ''))}${pinned ? ` • Comparing against pinned ${esc(pinned.sampleType.toUpperCase())} gas from ${esc(pinned.timestamp)} (sessionStorage only).` : ''}</div>

          ${res.tableRows && res.tableRows.length ? san().renderMobileTable(res.tableRows, 'Blood Gas & Electrolyte Snapshot') : ''}

          ${res.calculations && res.calculations.length ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              ${res.calculations.map(c => `
                <div class="rounded-xl bg-indigo-50/70 border border-indigo-200 p-3 space-y-0.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[11px] font-extrabold text-indigo-950">${esc(san().sanitiseText(c.label))}</span>
                    <span class="px-1.5 py-0.5 rounded bg-indigo-700 text-white text-[9px] font-extrabold">CALCULATED</span>
                  </div>
                  <div class="text-base font-extrabold font-mono text-indigo-900">${esc(san().sanitiseText(c.result))}</div>
                  <div class="text-[10px] text-indigo-800/80">${esc(san().sanitiseText(c.formula))} (${esc(san().sanitiseText(c.inputs))})</div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <details class="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <summary class="text-xs font-extrabold text-cyan-900 cursor-pointer">Edit / Confirm Extracted Blood Gas Values (${state.bgUnit})</summary>
            <div class="mt-3 space-y-2.5">
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <select onchange="SCANNER_MODULE.setBgUnit(this.value)" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-bold">
                  <option value="mmHg" ${state.bgUnit === 'mmHg' ? 'selected' : ''}>Gas Units: mmHg</option>
                  <option value="kPa" ${state.bgUnit === 'kPa' ? 'selected' : ''}>Gas Units: kPa (auto-converts)</option>
                </select>
                <button type="button" onclick="SCANNER_MODULE.rerunBloodGas()" class="px-3 py-1 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white font-bold">Recalculate</button>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                ${BLOOD_GAS_FIELDS.map(f => `
                  <label class="block bg-white rounded-lg border border-slate-200 p-1.5">
                    <span class="block text-[10px] font-bold text-slate-600">${esc(f.label)} ${f.unit ? `<span class="text-slate-400">(${esc(f.key === 'pco2' || f.key === 'po2' ? state.bgUnit : f.unit)})</span>` : ''}</span>
                    <input type="text" value="${esc(state.bgValues[f.key] || '')}" placeholder="${esc(f.placeholder)}" onchange="SCANNER_MODULE.setBgValue('${f.key}', this.value)" class="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-0.5 text-xs font-mono" />
                  </label>
                `).join('')}
              </div>
            </div>
          </details>
        </div>

        <!-- CARD 4: WHAT THIS MEANS -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-2">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-lg bg-teal-700 text-white text-xs font-extrabold flex items-center justify-center">4</span>
            <h3 class="text-sm font-extrabold text-slate-900">What This Means</h3>
          </div>
          <div class="text-xs sm:text-sm text-slate-700 leading-relaxed pl-8">${san().renderHtml(res.cards.whatThisMeans)}</div>
        </div>

        <!-- CARD 5: PHYSIOLOGICAL GOALS AND MONITORING -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-2">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-lg bg-indigo-700 text-white text-xs font-extrabold flex items-center justify-center">5</span>
            <h3 class="text-sm font-extrabold text-slate-900">Physiological Goals and Monitoring</h3>
          </div>
          <div class="text-xs sm:text-sm text-slate-700 leading-relaxed pl-8">${san().renderHtml(res.cards.treatmentAims)}</div>
        </div>

        <!-- CARD 6: EDUCATIONAL WARD NOTE (1-CLICK COPY) -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center">6</span>
              <h3 class="text-sm font-extrabold text-slate-900">Educational Ward Note</h3>
            </div>
            <button type="button" id="copyWardNotesBtn" onclick="SCANNER_MODULE.copyWardNotes()" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition">
              ${state.copiedNote ? 'Copied ✓' : 'Copy Ward Note'}
            </button>
          </div>
          <pre class="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">${esc(san().sanitiseText(res.cards.wardNotes))}</pre>
        </div>

        <!-- CARD 7: VERIFIED LOCAL REFERENCES -->
        <div class="bg-white rounded-2xl border border-teal-200 shadow-sm p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-teal-800 text-white text-xs font-extrabold flex items-center justify-center">7</span>
              <h3 class="text-sm font-extrabold text-teal-950">Verified Local References</h3>
            </div>
            <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">SA STG &rarr; APLS &rarr; Bara PICU &rarr; Formulary</span>
          </div>
          ${refs.length ? `
            <div class="space-y-2">
              ${refs.map(r => `
                <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 flex flex-wrap items-start justify-between gap-2">
                  <div class="space-y-0.5 flex-1 min-w-[200px]">
                    <div class="text-xs font-extrabold text-slate-900"><span class="text-[10px] uppercase px-1.5 py-0.5 rounded bg-teal-100 text-teal-900 mr-1.5">Tier ${r.tier}</span>${esc(r.title)}</div>
                    <div class="text-[11px] text-slate-600">${esc(san().sanitiseText(r.snippet || r.ref))}</div>
                    <div class="text-[10px] text-slate-400 font-semibold">${esc(r.ref)}</div>
                  </div>
                  ${r.action ? `<button type="button" onclick="${r.action}" class="px-2.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-bold shrink-0">${esc(r.linkLabel || 'Open')} &rarr;</button>` : ''}
                </div>
              `).join('')}
            </div>
          ` : '<div class="text-xs text-slate-500 italic">No local dataset entry matched automatically; search the SA Paediatric STG &amp; EML tab directly.</div>'}
        </div>

        <!-- SINGLE SUBTLE FOOTER DISCLAIMER -->
        <div class="text-[11px] text-slate-500 text-center px-2">
          Guideline-grounded study &amp; decision-support aid — verify all doses and management against SA STG and your clinical examination.
        </div>
      </div>
      `;
    }

    if (res.modality === 'ecg') {
      const ed = state.ecgDet || {};
      const ev = state.ecgValues || {};
      const diffs = (Array.isArray(ev.differentials) && ev.differentials.length) ? ev.differentials : (ed.ecgDifferentials || []);
      const ageTitle = ed.ageBand ? ed.ageBand.label : (ev.ageText ? ev.ageText : 'Age not entered');
      const impressionText = ev.patternImpression || ed.seniorImpression || 'Paediatric 12-lead ECG interpretation';
      const machineCrit = ev.machineCritique || ed.machineCritique || '';
      const qText = ev.clinicalQuestions || ed.clinicalQuestions || '';

      return `
      <div class="space-y-4">
        <!-- DIAGNOSIS & CLINICAL IMPRESSION FIRST -->
        <div class="rounded-2xl border-2 border-teal-500/60 bg-white shadow-sm p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-700">ECG Interpretation — ${esc(ageTitle)}</div>
              <h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">Diagnosis &amp; Senior Impression</h3>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${res.mode === 'vision' ? 'bg-teal-100 text-teal-800' : 'bg-amber-100 text-amber-800'}">${res.mode === 'vision' ? esc(res.model) : 'Local Engine'}</span>
              <button type="button" onclick="HUB.navigate('ecg')" class="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-[11px] font-bold">Open ECG Book →</button>
            </div>
          </div>
          <div class="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 text-sm font-bold text-slate-900 leading-relaxed">
            ${esc(san().sanitiseText(impressionText))}
          </div>
          ${machineCrit ? `<div class="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs font-semibold text-amber-950">⚠️ <strong>Machine Printout Critique:</strong> ${esc(san().sanitiseText(machineCrit))}</div>` : ''}
          ${res.alerts && res.alerts.length ? `
            <div class="space-y-1.5">
              ${res.alerts.map(a => `
                <div class="rounded-xl px-3 py-2 text-xs font-semibold border ${a.level === 'CRITICAL' ? 'bg-rose-50 border-rose-300 text-rose-950' : 'bg-amber-50 border-amber-300 text-amber-950'}">
                  <span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-extrabold mr-1.5 ${a.level === 'CRITICAL' ? 'bg-rose-600 text-white' : 'bg-amber-500 text-white'}">${esc(a.level)}</span>
                  ${san().renderHtml(a.text)}
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <!-- 1. SYSTEMATIC ANALYSIS TABLE -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-3">
          <h3 class="text-sm font-extrabold text-slate-900">1. Systematic Analysis</h3>
          ${res.tableRows && res.tableRows.length ? san().renderMobileTable(res.tableRows, 'Systematic Paediatric ECG Parameters') : '<div class="text-xs text-slate-500">Enter calipers below or connect Vision AI to populate measurements.</div>'}
          ${res.calculations && res.calculations.length ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              ${res.calculations.map(c => `
                <div class="rounded-xl bg-teal-50/60 border border-teal-200 p-3 space-y-0.5">
                  <div class="text-[11px] font-extrabold text-teal-950">${esc(san().sanitiseText(c.label))}</div>
                  <div class="text-base font-extrabold font-mono text-teal-900">${esc(san().sanitiseText(c.result))}</div>
                  <div class="text-[10px] text-teal-800/80">${esc(san().sanitiseText(c.formula))}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <!-- 2. ABNORMAL FINDINGS (INTERPRETIVE REASONING) -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-2">
          <h3 class="text-sm font-extrabold text-slate-900">2. Abnormal Findings &amp; Interpretive Reasoning</h3>
          <div class="text-xs sm:text-sm text-slate-700 leading-relaxed">${san().renderHtml(res.cards.whatThisMeans)}</div>
        </div>

        <!-- 3. DIFFERENTIAL DIAGNOSIS -->
        ${diffs.length ? `
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-2.5">
            <h3 class="text-sm font-extrabold text-slate-900">3. Differential Diagnosis</h3>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead><tr class="border-b border-slate-200 text-slate-500 uppercase text-[10px]"><th class="py-2 pr-3 font-extrabold">Diagnosis</th><th class="py-2 font-extrabold">Mechanism</th></tr></thead>
                <tbody class="divide-y divide-slate-100">
                  ${diffs.map(d => `<tr><td class="py-2 pr-3 font-bold text-slate-900">${esc(d.dx || d.diagnosis || '')}</td><td class="py-2 text-slate-700">${esc(d.mech || d.mechanism || '')}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}

        <!-- 4. WHAT TO DO (SENIOR BEDSIDE PLAN) -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-2">
          <h3 class="text-sm font-extrabold text-slate-900">4. What To Do</h3>
          <div class="text-xs sm:text-sm text-slate-700 leading-relaxed">${san().renderHtml(res.cards.immediateActions)}</div>
        </div>

        <!-- 5. OVERALL IMPRESSION & BEDSIDE CORRELATION -->
        <div class="bg-white rounded-2xl border border-teal-200 shadow-sm p-4 sm:p-5 space-y-2.5">
          <h3 class="text-sm font-extrabold text-slate-900">5. Overall Impression</h3>
          <div class="text-xs sm:text-sm text-slate-800 leading-relaxed">${san().renderHtml(res.cards.treatmentAims)}</div>
          ${qText ? `<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800"><strong>Bedside Correlation:</strong> ${esc(san().sanitiseText(qText))}</div>` : ''}
        </div>

        <!-- 9-DOMAIN BOOK AUDIT & CALIPER OVERRIDE -->
        ${ed.pointByPoint && ed.pointByPoint.length ? `
          <details class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
            <summary class="text-xs font-extrabold text-teal-900 cursor-pointer">9-Domain Paediatric ECG Book Checklist &amp; Caliper Override</summary>
            <div class="mt-3 space-y-2">
              ${ed.pointByPoint.map(pt => {
                const pCls = pt.status === 'CRITICAL' ? 'bg-rose-50 border-rose-300' : (pt.status === 'ABNORMAL' ? 'bg-amber-50 border-amber-300' : (pt.status === 'NORMAL' ? 'bg-emerald-50/70 border-emerald-200' : 'bg-slate-50 border-slate-200'));
                const bCls = pt.status === 'CRITICAL' ? 'bg-rose-600 text-white' : (pt.status === 'ABNORMAL' ? 'bg-amber-500 text-white' : (pt.status === 'NORMAL' ? 'bg-emerald-700 text-white' : 'bg-slate-600 text-white'));
                return `
                  <div class="rounded-xl border p-3 space-y-1 ${pCls}">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="text-xs font-extrabold text-slate-900">${esc(pt.step)}</span>
                      <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold ${bCls}">${esc(pt.status)}</span>
                    </div>
                    <div class="text-xs font-semibold text-slate-900">${esc(pt.finding)}</div>
                    <div class="text-[11px] text-slate-700 leading-relaxed"><strong>Book Rule:</strong> ${esc(pt.bookRule)}</div>
                  </div>
                `;
              }).join('')}
              <div class="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                ${[
                  ['ageText', 'Patient Age', 'e.g. 10w, 6m, 4y'],
                  ['hr', 'HR (bpm)', '153'],
                  ['pr', 'PR (ms)', '96'],
                  ['qrs', 'QRS (ms)', '72'],
                  ['qt', 'QT (ms)', '262'],
                  ['axis', 'QRS Axis (°)', '+60'],
                  ['rV1mm', 'R in V1 (mm)', '12'],
                  ['tWaveV1', 'V1 T-Wave', 'inverted / upright']
                ].map(([k, lbl, ph]) => `
                  <label class="block bg-slate-50 rounded-lg border border-slate-200 p-1.5">
                    <span class="block text-[10px] font-bold text-slate-600">${esc(lbl)}</span>
                    <input type="text" value="${esc((state.ecgValues && state.ecgValues[k]) || '')}" placeholder="${esc(ph)}" onchange="SCANNER_MODULE.setEcgValue('${k}', this.value)" class="mt-0.5 w-full rounded border border-slate-300 bg-white px-1.5 py-0.5 text-xs font-mono" />
                  </label>
                `).join('')}
              </div>
              <button type="button" onclick="SCANNER_MODULE.rerunEcg()" class="px-4 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Recalculate ECG</button>
            </div>
          </details>
        ` : ''}

        <!-- SENIOR ECG WARD NOTE -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-extrabold text-slate-900">Senior ECG Note</h3>
            <button type="button" id="copyWardNotesBtn" onclick="SCANNER_MODULE.copyWardNotes()" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition">${state.copiedNote ? 'Copied ✓' : 'Copy ECG Note'}</button>
          </div>
          <pre class="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">${esc(san().sanitiseText(res.cards.wardNotes))}</pre>
        </div>

        <!-- VERIFIED LOCAL REFERENCES -->
        <div class="bg-white rounded-2xl border border-teal-200 shadow-sm p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-extrabold text-teal-950">Verified Local References</h3>
            <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">SA STG • APLS • ECG Book</span>
          </div>
          ${refs.length ? `
            <div class="space-y-2">
              ${refs.map(r => `
                <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 flex flex-wrap items-start justify-between gap-2">
                  <div class="space-y-0.5 flex-1 min-w-[200px]">
                    <div class="text-xs font-extrabold text-slate-900"><span class="text-[10px] uppercase px-1.5 py-0.5 rounded bg-teal-100 text-teal-900 mr-1.5">Tier ${r.tier}</span>${esc(r.title)}</div>
                    <div class="text-[11px] text-slate-600">${esc(san().sanitiseText(r.snippet || r.ref))}</div>
                  </div>
                  ${r.action ? `<button type="button" onclick="${r.action}" class="px-2.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-bold shrink-0">${esc(r.linkLabel || 'Open')} &rarr;</button>` : ''}
                </div>
              `).join('')}
            </div>
          ` : '<div class="text-xs text-slate-500 italic">Open ECG Book or SA Paediatric STG for age-banded tables.</div>'}
        </div>
      </div>
      `;
    }

    return `
      <div class="space-y-4">
        ${res.cards && res.cards.primaryDiagnosis ? `
          <!-- PRIMARY DIAGNOSIS (MOST OBVIOUS FINDING FIRST) -->
          <div class="bg-white rounded-2xl border-2 border-teal-600 shadow-sm p-4 sm:p-5 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded-lg bg-teal-700 text-white text-[10px] font-extrabold uppercase tracking-wider">Primary Diagnosis</span>
                <span class="text-[11px] font-bold text-teal-800">Most Obvious Finding First</span>
              </div>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-teal-50 text-teal-800 border border-teal-200">${esc(res.model || 'Gemini 4')}</span>
            </div>
            <div class="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">${san().renderHtml(res.cards.primaryDiagnosis)}</div>
          </div>
        ` : ''}
        <!-- CARD 1: RESULTS SNAPSHOT (ABNORMAL FIRST) -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center">1</span>
              <h3 class="text-sm font-extrabold text-slate-900">Results Snapshot (Abnormal First)</h3>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-cyan-100 text-cyan-800">EXTRACTED</span>
              ${res.calculations && res.calculations.length ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-indigo-100 text-indigo-800">CALCULATED</span>' : ''}
              <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${res.mode === 'vision' ? 'bg-teal-100 text-teal-800' : 'bg-amber-100 text-amber-800'}">${res.mode === 'vision' ? esc(res.model) : 'Local Engine'}</span>
            </div>
          </div>
          <div class="text-xs text-slate-600">${esc(san().sanitiseText(res.qualityNote || ''))}</div>

          ${res.alerts && res.alerts.length ? `
            <div class="space-y-2">
              ${res.alerts.map(a => `
                <div class="rounded-xl px-3 py-2.5 text-xs font-semibold border ${a.level === 'CRITICAL' ? 'bg-rose-50 border-rose-300 text-rose-950' : 'bg-amber-50 border-amber-300 text-amber-950'}">
                  <span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-extrabold mr-1.5 ${a.level === 'CRITICAL' ? 'bg-rose-600 text-white' : 'bg-amber-500 text-white'}">${esc(a.level)}</span>
                  ${san().renderHtml(a.text)}
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${res.modality === 'cxr' && !res.isUnsupportedImaging && state.imagingDet && state.imagingDet.pointByPoint && state.imagingDet.pointByPoint.length ? `
            <div class="rounded-2xl border-2 border-teal-200 bg-white p-4 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div class="text-[10px] font-extrabold uppercase tracking-wider text-teal-700">Uploaded X-Ray &amp; Neonatal Imaging Notes • I ♥ RICE</div>
                  <h4 class="text-sm font-extrabold text-slate-900">Point-by-Point 7-Domain Paediatric X-Ray Review</h4>
                </div>
                <button type="button" onclick="HUB.navigate('procedures')" class="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-[11px] font-bold">Open X-Ray Guide →</button>
              </div>
              <div class="space-y-2">
                ${state.imagingDet.pointByPoint.map(p => {
                  const pCls = p.status === 'CRITICAL' ? 'bg-rose-50 border-rose-300' : (p.status === 'ABNORMAL' ? 'bg-amber-50 border-amber-300' : (p.status === 'NORMAL' ? 'bg-emerald-50/70 border-emerald-200' : 'bg-slate-50 border-slate-200'));
                  const bCls = p.status === 'CRITICAL' ? 'bg-rose-600 text-white' : (p.status === 'ABNORMAL' ? 'bg-amber-500 text-white' : (p.status === 'NORMAL' ? 'bg-emerald-700 text-white' : 'bg-slate-600 text-white'));
                  return `
                    <div class="rounded-xl border p-3 space-y-1 ${pCls}">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="text-xs font-extrabold text-slate-900">${esc(p.step)}</span>
                        <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold ${bCls}">${esc(p.status)}</span>
                      </div>
                      <div class="text-xs font-semibold text-slate-900">${esc(p.finding)}</div>
                      <div class="text-[11px] text-slate-700 leading-relaxed"><strong>Book Rule:</strong> ${esc(p.bookRule)}</div>
                      <div class="text-[11px] text-teal-900"><strong>Check on Film:</strong> ${esc(p.checkNext)}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          ${res.modality === 'cxr' && res.cxrVentFindings && res.cxrVentFindings.length ? `
            <div class="rounded-2xl border-2 border-teal-300 bg-teal-50/70 p-4 space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h4 class="text-xs font-extrabold text-teal-950 uppercase tracking-wide">Ventilator Implication &amp; Action (CXR → Workbench)</h4>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-700 text-white">${res.cxrVentFindings.length} DETECTED</span>
              </div>
              <div class="space-y-2">
                ${res.cxrVentFindings.map((vf, idx) => `
                  <div class="p-3 rounded-xl border ${vf.tone === 'red' ? 'bg-rose-50 border-rose-300 text-rose-950' : 'bg-amber-50 border-amber-300 text-amber-950'} space-y-1.5">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="text-xs font-extrabold">${esc(vf.title)}</span>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${vf.tone === 'red' ? 'bg-rose-600 text-white' : 'bg-amber-200 text-amber-950'}">${esc(vf.badge)}</span>
                    </div>
                    <p class="text-xs leading-relaxed">${esc(vf.action)}</p>
                    <button type="button" onclick="SCANNER_MODULE.openCxrInVentilator(${idx})" class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold">${esc(vf.ctaLabel)}</button>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${res.tableRows && res.tableRows.length ? san().renderMobileTable(res.tableRows, isBg ? 'Blood Gas & Electrolyte Snapshot' : (res.modality === 'ecg' ? 'Paediatric ECG Measurements & Age Norms' : 'Laboratory Results Snapshot')) : ''}

          ${res.modality === 'ecg' && state.ecgDet && state.ecgDet.pointByPoint && state.ecgDet.pointByPoint.length ? `
            <div class="rounded-2xl border-2 border-teal-200 bg-white p-4 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div class="text-[10px] font-extrabold uppercase tracking-wider text-teal-700">Uploaded ECG Book • Park’s / Deal / Mikrou 2021</div>
                  <h4 class="text-sm font-extrabold text-slate-900">Point-by-Point 9-Domain Paediatric ECG Review</h4>
                </div>
                <button type="button" onclick="HUB.navigate('ecg')" class="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-[11px] font-bold">Open ECG Book →</button>
              </div>
              <div class="space-y-2">
                ${state.ecgDet.pointByPoint.map(p => {
                  const pCls = p.status === 'CRITICAL' ? 'bg-rose-50 border-rose-300' : (p.status === 'ABNORMAL' ? 'bg-amber-50 border-amber-300' : (p.status === 'NORMAL' ? 'bg-emerald-50/70 border-emerald-200' : 'bg-slate-50 border-slate-200'));
                  const bCls = p.status === 'CRITICAL' ? 'bg-rose-600 text-white' : (p.status === 'ABNORMAL' ? 'bg-amber-500 text-white' : (p.status === 'NORMAL' ? 'bg-emerald-700 text-white' : 'bg-slate-600 text-white'));
                  return `
                    <div class="rounded-xl border p-3 space-y-1 ${pCls}">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="text-xs font-extrabold text-slate-900">${esc(p.step)}</span>
                        <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold ${bCls}">${esc(p.status)}</span>
                      </div>
                      <div class="text-xs font-semibold text-slate-900">${esc(p.finding)}</div>
                      <div class="text-[11px] text-slate-700 leading-relaxed"><strong>Book Rule:</strong> ${esc(p.bookRule)}</div>
                      <div class="text-[11px] text-teal-900"><strong>Check on Trace:</strong> ${esc(p.checkNext)}</div>
                    </div>
                  `;
                }).join('')}
              </div>
              <details class="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <summary class="text-xs font-extrabold text-teal-900 cursor-pointer">Edit / Enter ECG Calipers &amp; Age (Offline or Post-Scan Recalculate)</summary>
                <div class="mt-3 space-y-2.5">
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    ${[
                      ['ageText', 'Patient Age', 'e.g. 6m or 4y'],
                      ['hr', 'HR (bpm)', '140'],
                      ['pr', 'PR (ms)', '120'],
                      ['qrs', 'QRS (ms)', '70'],
                      ['qt', 'QT (ms)', '320'],
                      ['axis', 'QRS Axis (°)', '+60'],
                      ['speed', 'Speed (mm/s)', '25'],
                      ['calibration', 'Gain (mm/mV)', '10'],
                      ['rV1mm', 'R in V1 (mm)', '12'],
                      ['sV1mm', 'S in V1 (mm)', '8'],
                      ['rV6mm', 'R in V6 (mm)', '14'],
                      ['sV6mm', 'S in V6 (mm)', '4'],
                      ['tWaveV1', 'V1 T-Wave', 'inverted / upright'],
                      ['qWaves', 'Q-Waves', 'none / deep I,aVL'],
                      ['rhythm', 'Rhythm', 'sinus / SVT'],
                      ['stSegment', 'ST / U-Waves', 'isoelectric']
                    ].map(([k, lbl, ph]) => `
                      <label class="block bg-white rounded-lg border border-slate-200 p-1.5">
                        <span class="block text-[10px] font-bold text-slate-600">${esc(lbl)}</span>
                        <input type="text" value="${esc((state.ecgValues && state.ecgValues[k]) || '')}" placeholder="${esc(ph)}" onchange="SCANNER_MODULE.setEcgValue('${k}', this.value)" class="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-0.5 text-xs font-mono" />
                      </label>
                    `).join('')}
                  </div>
                  <button type="button" onclick="SCANNER_MODULE.rerunEcg()" class="px-4 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Recalculate Point-by-Point ECG</button>
                </div>
              </details>
            </div>
          ` : ''}

          ${res.calculations && res.calculations.length ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              ${res.calculations.map(c => `
                <div class="rounded-xl bg-indigo-50/70 border border-indigo-200 p-3 space-y-0.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[11px] font-extrabold text-indigo-950">${esc(san().sanitiseText(c.label))}</span>
                    <span class="px-1.5 py-0.5 rounded bg-indigo-700 text-white text-[9px] font-extrabold">CALCULATED</span>
                  </div>
                  <div class="text-base font-extrabold font-mono text-indigo-900">${esc(san().sanitiseText(c.result))}</div>
                  <div class="text-[10px] text-indigo-800/80">${esc(san().sanitiseText(c.formula))} (${esc(san().sanitiseText(c.inputs))})</div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${isBg ? `
            <details class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <summary class="text-xs font-extrabold text-cyan-900 cursor-pointer">Edit / Confirm Extracted Blood Gas Values (${state.bgUnit})</summary>
              <div class="mt-3 space-y-2.5">
                <div class="flex flex-wrap items-center gap-2 text-xs">
                  <select onchange="SCANNER_MODULE.setBgUnit(this.value)" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-bold">
                    <option value="mmHg" ${state.bgUnit === 'mmHg' ? 'selected' : ''}>Gas Units: mmHg</option>
                    <option value="kPa" ${state.bgUnit === 'kPa' ? 'selected' : ''}>Gas Units: kPa (auto-converts)</option>
                  </select>
                  <button type="button" onclick="SCANNER_MODULE.rerunBloodGas()" class="px-3 py-1 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white font-bold">Recalculate</button>
                  <button type="button" onclick="SCANNER_MODULE.openInBloodGas()" class="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold">Open Blood Gas Interpreter &rarr;</button>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  ${BLOOD_GAS_FIELDS.map(f => `
                    <label class="block bg-white rounded-lg border border-slate-200 p-1.5">
                      <span class="block text-[10px] font-bold text-slate-600">${esc(f.label)} ${f.unit ? `<span class="text-slate-400">(${esc(f.key === 'pco2' || f.key === 'po2' ? state.bgUnit : f.unit)})</span>` : ''}</span>
                      <input type="text" value="${esc(state.bgValues[f.key] || '')}" placeholder="${esc(f.placeholder)}" onchange="SCANNER_MODULE.setBgValue('${f.key}', this.value)" class="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-0.5 text-xs font-mono" />
                    </label>
                  `).join('')}
                </div>
              </div>
            </details>
          ` : ''}
        </div>

        <!-- CARD 2: WHAT THIS MEANS -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-2">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-lg bg-teal-700 text-white text-xs font-extrabold flex items-center justify-center">2</span>
            <h3 class="text-sm font-extrabold text-slate-900">What This Means</h3>
          </div>
          <div class="text-xs sm:text-sm text-slate-700 leading-relaxed pl-8">${san().renderHtml(res.cards.whatThisMeans)}</div>
        </div>

        <!-- CARD 3: IMMEDIATE ACTIONS — WHAT TO DO RIGHT NOW -->
        <div class="bg-white rounded-2xl border border-rose-200 shadow-sm p-4 sm:p-5 space-y-2">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-lg bg-rose-700 text-white text-xs font-extrabold flex items-center justify-center">3</span>
            <h3 class="text-sm font-extrabold text-rose-950">Immediate Actions — What To Do Right Now</h3>
          </div>
          <div class="text-xs sm:text-sm text-slate-800 leading-relaxed pl-8">${san().renderHtml(res.cards.immediateActions)}</div>
        </div>

        <!-- CARD 4: WHAT TREATMENT AIMS TO DO -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-2">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-lg bg-indigo-700 text-white text-xs font-extrabold flex items-center justify-center">4</span>
            <h3 class="text-sm font-extrabold text-slate-900">What Treatment Aims To Do (Physiological Goals &amp; Monitoring)</h3>
          </div>
          <div class="text-xs sm:text-sm text-slate-700 leading-relaxed pl-8">${san().renderHtml(res.cards.treatmentAims)}</div>
        </div>

        <!-- CARD 5: WARD NOTES TO MAKE (1-CLICK COPY) -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center">5</span>
              <h3 class="text-sm font-extrabold text-slate-900">Ward Notes To Make</h3>
            </div>
            <button type="button" id="copyWardNotesBtn" onclick="SCANNER_MODULE.copyWardNotes()" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition">
              ${state.copiedNote ? 'Copied ✓' : 'Copy Ward Note'}
            </button>
          </div>
          <pre class="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">${esc(san().sanitiseText(res.cards.wardNotes))}</pre>
        </div>

        <!-- CARD 6: VERIFIED LOCAL REFERENCES (ALLOWED_REFERENCES LOCK) -->
        <div class="bg-white rounded-2xl border border-teal-200 shadow-sm p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-teal-800 text-white text-xs font-extrabold flex items-center justify-center">6</span>
              <h3 class="text-sm font-extrabold text-teal-950">Verified Local References</h3>
            </div>
            <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">Zero-Fabrication Lock</span>
          </div>
          ${res.citationAudit && !res.citationAudit.ok ? `
            <div class="rounded-xl bg-amber-50 border border-amber-300 px-3 py-2 text-xs text-amber-950">
              <strong>Citation Guardrail Notice:</strong> Unverified citation string(s) detected in AI text (${esc(res.citationAudit.unverified.join(', '))}) — rely strictly on the verified local links below.
            </div>
          ` : ''}
          ${refs.length ? `
            <div class="space-y-2">
              ${refs.map(r => `
                <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 flex flex-wrap items-start justify-between gap-2">
                  <div class="space-y-0.5 flex-1 min-w-[200px]">
                    <div class="text-xs font-extrabold text-slate-900"><span class="text-[10px] uppercase px-1.5 py-0.5 rounded bg-teal-100 text-teal-900 mr-1.5">Tier ${r.tier}</span>${esc(r.title)}</div>
                    <div class="text-[11px] text-slate-600">${esc(san().sanitiseText(r.snippet || r.ref))}</div>
                    <div class="text-[10px] text-slate-400 font-semibold">${esc(r.ref)}</div>
                  </div>
                  ${r.action ? `<button type="button" onclick="${r.action}" class="px-2.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-bold shrink-0">${esc(r.linkLabel || 'Open')} &rarr;</button>` : ''}
                </div>
              `).join('')}
            </div>
          ` : '<div class="text-xs text-slate-500 italic">No local dataset entry matched automatically; search the SA Paediatric STG &amp; EML tab directly.</div>'}

          ${kb.conflicts && kb.conflicts.length ? kb.conflicts.map(c => `
            <div class="rounded-xl bg-amber-50 border border-amber-300 p-3 text-xs space-y-1">
              <div class="font-extrabold text-amber-950">Protocol Comparison: ${esc(c.topic)}</div>
              <div class="text-amber-900"><strong>SA STG / Local Priority:</strong> ${esc(san().sanitiseText(c.saRule))}</div>
              <div class="text-amber-800"><strong>Other Protocol / Textbook:</strong> ${esc(san().sanitiseText(c.intlDiff))}</div>
            </div>
          `).join('') : ''}
        </div>

        <!-- INTERACTIVE FOLLOW-UP Q&A -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
          <div class="text-xs font-extrabold uppercase tracking-wider text-slate-600">Ask Follow-Up Question (Locked to Verified SA References)</div>
          ${state.followUps.length ? `
            <div class="space-y-2 max-h-72 overflow-y-auto">
              ${state.followUps.map(m => `
                <div class="rounded-xl p-3 text-xs leading-relaxed ${m.role === 'user' ? 'bg-slate-900 text-white ml-6' : 'bg-slate-50 border border-slate-200 text-slate-800 mr-4'}">
                  ${san().renderHtml(m.text)}
                </div>
              `).join('')}
            </div>
          ` : ''}
          <div class="flex gap-2">
            <input type="text" value="${esc(state.followUpInput)}" oninput="SCANNER_MODULE.setFollowUpInput(this.value)" onkeydown="if(event.key==='Enter'){SCANNER_MODULE.askFollowUp();}" placeholder="Ask e.g. 'Explain why corrected Na⁺ matters here'" class="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs" />
            <button type="button" onclick="SCANNER_MODULE.askFollowUp()" ${state.followUpBusy ? 'disabled' : ''} class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">${state.followUpBusy ? '…' : 'Ask'}</button>
          </div>
        </div>

        <!-- SINGLE SUBTLE FOOTER DISCLAIMER -->
        <div class="text-[11px] text-slate-500 text-center px-2">
          Guideline-grounded study &amp; decision-support aid — verify all doses and management against SA STG and your clinical examination.
        </div>
      </div>
    `;
  }

  function renderLibraryTab() {
    const stats = window.SCANNER_KB ? window.SCANNER_KB.getIndexedLibraryStats() : {};
    const userRes = window.SCANNER_KB ? window.SCANNER_KB.listUserResources() : [];
    return `
      <div class="space-y-4">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          ${[
            ['SA STG Sections', stats.stgSections || 0, 'Tier 1 Primary'],
            ['Formulary Drugs', stats.formularyDrugs || 0, 'Tier 2 SA/Bara/APLS'],
            ['Study Compendia', stats.studyNotes || 0, 'Tier 3 Local'],
            ['Your Added Docs', stats.userResources || 0, `${stats.userChunks || 0} chunks`]
          ].map(([l, v, s]) => `<div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm"><div class="text-[11px] font-bold text-slate-500">${l}</div><div class="text-2xl font-extrabold text-teal-800">${v}</div><div class="text-[10px] text-slate-400">${s}</div></div>`).join('')}
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-sm">
          <h3 class="text-sm font-extrabold text-slate-900">Upload New Resource to Shared Knowledge Base</h3>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input type="text" value="${esc(state.kbTitle)}" oninput="SCANNER_MODULE.setKbField('kbTitle', this.value)" placeholder="Resource title" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />
            <select onchange="SCANNER_MODULE.setKbField('kbCategory', this.value)" class="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white">
              ${['Clinical Guide / Compendium', 'South African Guideline', 'ECG Reference', 'Radiology & Imaging Guide', 'Neonatal Reference'].map(c => `<option ${state.kbCategory === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
            <input type="text" value="${esc(state.kbEdition)}" oninput="SCANNER_MODULE.setKbField('kbEdition', this.value)" placeholder="Edition / Year" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />
          </div>
          <label class="inline-block px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-300 text-xs font-bold cursor-pointer">
            Choose .TXT / .MD / .PDF <input type="file" accept=".txt,.md,.pdf" class="hidden" onchange="SCANNER_MODULE.handleKbFile(this.files)" />
          </label>
          <textarea rows="4" oninput="SCANNER_MODULE.setKbField('kbText', this.value)" placeholder="Paste clinical guide notes here…" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono">${esc(state.kbText)}</textarea>
          ${state.kbMsg ? `<div class="text-xs text-teal-800 bg-teal-50 border border-teal-200 rounded-xl px-3 py-2">${esc(state.kbMsg)}</div>` : ''}
          <button type="button" onclick="SCANNER_MODULE.indexKbResource()" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold">Index into Reference Library</button>
        </div>
        ${userRes.length ? `<div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">${userRes.map(r => `<div class="flex items-center justify-between text-xs border-b border-slate-100 pb-2"><div><b>${esc(r.title)}</b> (${esc(r.category)})</div><button type="button" onclick="SCANNER_MODULE.removeKbResource('${esc(r.id)}')" class="text-rose-700 font-bold">Remove</button></div>`).join('')}</div>` : ''}
      </div>
    `;
  }

  function renderInner() {
    const activeFile = state.files[state.activeFileIdx] || null;
    const visionReady = hasLiveVision();
    return `
      <div class="space-y-4 fade-in">
        <div class="rounded-3xl bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white p-5 shadow-lg border border-teal-800/60 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-teal-300">Mayat Scanner v23.0 • SA STG Lock • Zero Raw LaTeX</div>
            <h2 class="text-xl sm:text-2xl font-extrabold">Snap, Upload &amp; Analyze</h2>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" onclick="SCANNER_MODULE.setTab('scanner')" class="px-3.5 py-2 rounded-xl text-xs font-bold ${state.tab === 'scanner' ? 'bg-white text-slate-900' : 'bg-white/10 text-teal-100'}">1. Scanner</button>
            <button type="button" onclick="SCANNER_MODULE.setTab('library')" class="px-3.5 py-2 rounded-xl text-xs font-bold ${state.tab === 'library' ? 'bg-white text-slate-900' : 'bg-white/10 text-teal-100'}">2. Reference Library</button>
          </div>
        </div>

        ${state.tab === 'library' ? renderLibraryTab() : `
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-3.5 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                <span class="w-2.5 h-2.5 rounded-full ${visionReady ? 'bg-emerald-500' : 'bg-amber-400'}"></span>
                <span>${visionReady ? (visionProvider === 'claude' ? 'Live Multimodal Vision Connected (Claude Sonnet 4.6)' : 'Live Multimodal Vision Connected (Gemini 3.8 Flash)') : 'Local Deterministic Mode — Select Gemini or Claude Vision Key'}</span>
              </div>
              <div class="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-bold">
                <button type="button" onclick="SCANNER_MODULE.setProvider('gemini')" class="px-2.5 py-1 rounded-lg ${visionProvider === 'gemini' ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-700'}">Gemini Vision</button>
                <button type="button" onclick="SCANNER_MODULE.setProvider('claude')" class="px-2.5 py-1 rounded-lg ${visionProvider === 'claude' ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-700'}">Claude Sonnet</button>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
              ${visionProvider === 'claude' ? `
                <div class="flex gap-2">
                  <input type="password" id="scannerClaudeKeyInput" value="${esc(claudeKeyMemory)}" placeholder="Paste Anthropic Claude API Key (sk-ant-...)" onchange="SCANNER_MODULE.setClaudeKey(this.value)" class="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs" />
                  <button type="button" onclick="SCANNER_MODULE.setClaudeKey(document.getElementById('scannerClaudeKeyInput').value)" class="px-3 py-1.5 rounded-xl bg-teal-700 text-white text-xs font-bold">Connect</button>
                </div>
              ` : `
                <div class="space-y-1.5">
                  <div class="flex gap-2">
                    <input type="password" id="scannerApiKeyInput" value="${esc(apiKeyMemory)}" placeholder="Paste Gemini API Key (saved locally)" onchange="SCANNER_MODULE.setApiKey(this.value)" class="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs" />
                    <button type="button" onclick="SCANNER_MODULE.setApiKey(document.getElementById('scannerApiKeyInput').value)" class="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold">Connect</button>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5">
                    <select onchange="SCANNER_MODULE.setGeminiModel(this.value)" class="flex-1 min-w-[160px] px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-700">
                      ${GEMINI_MODEL_OPTIONS.map(o => `<option value="${o.id}" ${geminiModelPref === o.id ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
                    </select>
                    <div class="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[10px] font-bold">
                      <button type="button" onclick="SCANNER_MODULE.setSpeedMode('fast')" class="px-2 py-0.5 rounded-md ${speedMode === 'fast' ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-700'}">⚡ Fast (~5s)</button>
                      <button type="button" onclick="SCANNER_MODULE.setSpeedMode('deep')" class="px-2 py-0.5 rounded-md ${speedMode === 'deep' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-700'}">Deep</button>
                    </div>
                  </div>
                </div>
              `}
              <input type="url" value="${esc(state.proxyUrl)}" placeholder="Or optional Cloudflare Worker Proxy URL" onchange="SCANNER_MODULE.setProxyUrl(this.value)" class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs" />
            </div>
          </div>

          <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div class="xl:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
              <div class="grid grid-cols-3 gap-2">
                <label class="flex flex-col items-center justify-center gap-1 p-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white cursor-pointer text-center">
                  <i data-lucide="camera" class="w-5 h-5"></i><span class="text-[11px] font-extrabold">Snap Photo</span>
                  <input type="file" accept="image/*" capture="environment" class="hidden" onchange="SCANNER_MODULE.handleFiles(this.files)" />
                </label>
                <label class="flex flex-col items-center justify-center gap-1 p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white cursor-pointer text-center">
                  <i data-lucide="images" class="w-5 h-5"></i><span class="text-[11px] font-extrabold">Gallery</span>
                  <input type="file" accept="image/*" multiple class="hidden" onchange="SCANNER_MODULE.handleFiles(this.files)" />
                </label>
                <label class="flex flex-col items-center justify-center gap-1 p-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white cursor-pointer text-center">
                  <i data-lucide="file-up" class="w-5 h-5"></i><span class="text-[11px] font-extrabold">PDF / Doc</span>
                  <input type="file" accept="application/pdf,.txt,.md,image/*" multiple class="hidden" onchange="SCANNER_MODULE.handleFiles(this.files)" />
                </label>
              </div>

              ${activeFile && !activeFile.isPdf ? `
                <div class="space-y-2">
                  <div class="relative rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center min-h-[200px]">
                    <img id="scannerPrepImage" src="${activeFile.editedDataUrl}" alt="Uploaded clinical image" class="max-h-72 w-auto object-contain ${state.redactMode ? 'cursor-crosshair' : 'cursor-zoom-in'}" onclick="${state.redactMode ? '' : 'SCANNER_MODULE.toggleLightbox(true)'}" />
                    ${state.redactMode ? '<div class="absolute top-2 left-2 px-2 py-1 rounded bg-rose-600 text-white text-[10px] font-extrabold">Redaction ON — Paint over PII</div>' : ''}
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    <button type="button" onclick="SCANNER_MODULE.rotate(-90)" class="px-2 py-1 rounded bg-slate-100 text-[11px] font-bold">↺ L</button>
                    <button type="button" onclick="SCANNER_MODULE.rotate(90)" class="px-2 py-1 rounded bg-slate-100 text-[11px] font-bold">↻ R</button>
                    <button type="button" onclick="SCANNER_MODULE.cycleCrop()" class="px-2 py-1 rounded bg-slate-100 text-[11px] font-bold">✂ ${esc(activeFile.cropPreset)}</button>
                    <button type="button" onclick="SCANNER_MODULE.toggleGrayscale()" class="px-2 py-1 rounded ${activeFile.grayscale ? 'bg-teal-700 text-white' : 'bg-slate-100'} text-[11px] font-bold">Crisp</button>
                    <button type="button" onclick="SCANNER_MODULE.toggleRedact()" class="px-2 py-1 rounded ${state.redactMode ? 'bg-rose-600 text-white' : 'bg-rose-50 text-rose-800 border border-rose-200'} text-[11px] font-bold">■ Redact PII</button>
                    <button type="button" onclick="SCANNER_MODULE.resetImageEdits()" class="px-2 py-1 rounded bg-slate-100 text-[11px]">Reset</button>
                  </div>
                </div>
              ` : ''}

              <select onchange="SCANNER_MODULE.setCategory(this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold">
                ${CATEGORIES.map(c => `<option value="${c.id}" ${state.category === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
              </select>

              <!-- Pre-Scan ABG / VBG Context Controls (1-Tap Pills + Quick Weight/FiO2/Age) -->
              <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2.5">
                <div class="space-y-1">
                  <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">Sample Type (ABG / VBG / Capillary)</div>
                  <div class="flex flex-wrap gap-1.5">
                    ${SAMPLE_TYPE_OPTIONS.map(o => `
                      <button type="button" onclick="SCANNER_MODULE.setBgSampleType('${o.id}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${state.bgSampleType === o.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'}">${esc(o.label)}</button>
                    `).join('')}
                  </div>
                </div>
                <div class="space-y-1">
                  <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">Current Respiratory Support</div>
                  <div class="flex flex-wrap gap-1.5">
                    ${RESP_SUPPORT_OPTIONS.map(o => `
                      <button type="button" onclick="SCANNER_MODULE.setBgRespSupport('${o.id}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${state.bgRespSupport === o.id ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300 hover:bg-teal-50'}">${esc(o.label)}</button>
                    `).join('')}
                  </div>
                </div>
                <div class="space-y-1">
                  <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">Physiology Modifiers (Multi-Select Guardrails)</div>
                  <div class="flex flex-wrap gap-1.5">
                    ${PHYS_MODIFIER_OPTIONS.map(o => `
                      <button type="button" onclick="SCANNER_MODULE.toggleBgModifier('${o.id}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${state.bgModifiers[o.id] ? 'bg-rose-700 text-white border-rose-700' : 'bg-white text-slate-700 border-slate-300 hover:bg-rose-50'}">${state.bgModifiers[o.id] ? '✓ ' : ''}${esc(o.label)}</button>
                    `).join('')}
                  </div>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <label class="block">
                    <span class="block text-[10px] font-bold text-slate-600">Weight (kg)</span>
                    <input type="text" inputmode="decimal" autocomplete="off" value="${esc(state.bgWeight)}" placeholder="e.g. 37.2" oninput="SCANNER_MODULE.setBgWeight(this.value, false)" onchange="SCANNER_MODULE.setBgWeight(this.value, true)" class="mt-0.5 w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-mono" />
                  </label>
                  <label class="block">
                    <span class="block text-[10px] font-bold text-slate-600">FiO₂ (%)</span>
                    <input type="number" inputmode="decimal" min="21" max="100" value="${esc(state.bgFio2)}" placeholder="21" onkeydown="if(event.key==='Enter')this.blur()" onchange="SCANNER_MODULE.setBgFio2(this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-mono" />
                  </label>
                  <label class="block">
                    <span class="block text-[10px] font-bold text-slate-600">MAP (cmH₂O, opt)</span>
                    <input type="text" inputmode="decimal" autocomplete="off" value="${esc(state.bgMap)}" placeholder="for OI" oninput="SCANNER_MODULE.setBgMap(this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-mono" />
                  </label>
                  <label class="block">
                    <span class="block text-[10px] font-bold text-slate-600">Age (opt)</span>
                    <input type="text" value="${esc(state.bgAge)}" placeholder="e.g. 14d" oninput="SCANNER_MODULE.setField('bgAge', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs" />
                  </label>
                </div>
              </div>

              ${state.category === 'cxr' ? `
                <div class="rounded-xl bg-teal-50/70 border border-teal-200 p-3 space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[10px] font-extrabold uppercase tracking-wider text-teal-900">X-Ray &amp; Imaging Book Mode (I ♥ RICE)</span>
                    <button type="button" onclick="HUB.navigate('procedures')" class="text-[11px] font-bold text-teal-700 hover:underline">Open X-Ray Notes →</button>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    ${[['cxr', 'Chest X-Ray (CXR)'], ['axr', 'Abdominal X-Ray (AXR)'], ['msk', 'MSK / Bone / NAI']].map(([id, lbl]) => `
                      <button type="button" onclick="SCANNER_MODULE.setImagingValue('studyType', '${id}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${(state.imagingValues && state.imagingValues.studyType ? state.imagingValues.studyType : 'cxr') === id ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300'}">${lbl}</button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
              ${state.category === 'ecg' ? `
                <div class="rounded-xl bg-teal-50/70 border border-teal-200 p-3 space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[10px] font-extrabold uppercase tracking-wider text-teal-900">Paediatric ECG Book Mode (7-Step + Park’s)</span>
                    <button type="button" onclick="HUB.navigate('ecg')" class="text-[11px] font-bold text-teal-700 hover:underline">Open ECG Book →</button>
                  </div>
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    <label class="block"><span class="block text-[10px] font-bold text-slate-600">Age (critical!)</span><input type="text" value="${esc((state.ecgValues && state.ecgValues.ageText) || '')}" placeholder="e.g. 5d, 6m, 4y" oninput="SCANNER_MODULE.setEcgValue('ageText', this.value)" class="mt-0.5 w-full rounded-lg border border-teal-300 bg-white px-2 py-1 text-xs" /></label>
                    <label class="block"><span class="block text-[10px] font-bold text-slate-600">HR (opt)</span><input type="text" value="${esc((state.ecgValues && state.ecgValues.hr) || '')}" placeholder="bpm" oninput="SCANNER_MODULE.setEcgValue('hr', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-mono" /></label>
                    <label class="block"><span class="block text-[10px] font-bold text-slate-600">QT (opt ms)</span><input type="text" value="${esc((state.ecgValues && state.ecgValues.qt) || '')}" placeholder="ms" oninput="SCANNER_MODULE.setEcgValue('qt', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-mono" /></label>
                    <label class="block"><span class="block text-[10px] font-bold text-slate-600">Axis (opt °)</span><input type="text" value="${esc((state.ecgValues && state.ecgValues.axis) || '')}" placeholder="+60" oninput="SCANNER_MODULE.setEcgValue('axis', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-mono" /></label>
                  </div>
                </div>
              ` : ''}
              <textarea rows="3" oninput="SCANNER_MODULE.setField('clinicalContext', this.value)" placeholder="De-identified age/context or paste blood gas / lab / ECG values…" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs">${esc(state.clinicalContext)}</textarea>

              <label class="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <input type="checkbox" ${state.privacyConfirmed ? 'checked' : ''} onchange="SCANNER_MODULE.setPrivacy(this.checked)" class="mt-0.5 accent-teal-700" />
                <span class="text-[11px] text-slate-700"><strong>POPIA / Privacy Check:</strong> Confirmed de-identified (no patient name, DOB, or folder number visible).</span>
              </label>

              ${state.errorMsg ? `<div class="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800 font-semibold">${esc(state.errorMsg)}</div>` : ''}

              <div class="flex gap-2">
                <button type="button" onclick="SCANNER_MODULE.analyze()" ${state.analyzing ? 'disabled' : ''} class="flex-1 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white text-xs font-extrabold shadow">
                  <span id="scannerAnalyzeBtnText">${state.analyzing ? esc(state.analyzingStatus || 'Analyzing…') : (visionReady ? (visionProvider === 'claude' ? 'Analyze with Claude Sonnet + SA STG' : 'Analyze with Gemini 4 Vision + SA STG') : 'Analyze with Deterministic SA Engine')}</span>
                </button>
                ${state.analyzing
                  ? `<button type="button" onclick="SCANNER_MODULE.cancelAnalyze()" class="px-3 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold">Cancel</button>`
                  : `<button type="button" onclick="SCANNER_MODULE.clearAll()" class="px-3 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">Clear</button>`}
              </div>
            </div>

            <div class="xl:col-span-7 space-y-3">
              ${renderResultPanel()}
              ${state.result ? `<div class="px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-[11px] text-slate-600 font-semibold">✓ <strong>Clinical Verification Aid:</strong> Always verify critical lab values, ECG lead placement, X-ray rotation, and final drug dilutions against the bedside patient &amp; unit protocol.</div>` : ''}
            </div>
          </div>
        `}

        ${state.lightboxOpen && activeFile && activeFile.editedDataUrl ? `<div class="fixed inset-0 z-[80] bg-slate-950/90 flex items-center justify-center p-4" onclick="SCANNER_MODULE.toggleLightbox(false)"><img src="${activeFile.editedDataUrl}" alt="Full view" class="max-h-[92vh] max-w-[95vw] object-contain rounded-xl" /></div>` : ''}
      </div>
    `;
  }

  window.SCANNER_MODULE = {
    renderView() { return `<div id="scannerModuleRoot">${renderInner()}</div>`; },
    setTab(t) { state.tab = t; rerender(); },
    toggleStudyLock() { state.studyLock = !state.studyLock; rerender(); },
    setCategory(c) { state.category = c; rerender(); },
      setEcgValue(k, v) { if (!state.ecgValues) state.ecgValues = {}; state.ecgValues[k] = v; },
      setImagingValue(k, v) { if (!state.imagingValues) state.imagingValues = {}; state.imagingValues[k] = v; rerender(); },
      rerunEcg() {
        state.category = 'ecg';
        const ecgAgeCtx = [state.clinicalContext, state.ecgValues && state.ecgValues.ageText ? ('Age: ' + state.ecgValues.ageText) : ''].filter(Boolean).join(' ');
        const parsed = Object.assign({}, parseEcgText(ecgAgeCtx), Object.fromEntries(Object.entries(state.ecgValues || {}).filter(([, v]) => v != null && String(v).trim() !== '')));
        const det = computeEcgDeterministic(parsed, ecgAgeCtx);
        state.ecgDet = det;
        if (state.result && state.result.modality === 'ecg') {
          state.result.tableRows = det.rows;
          state.result.calculations = det.calculations;
          state.result.alerts = det.alerts;
        } else {
          state.result = buildLocalStructuredResult('ecg', ecgAgeCtx, buildKbContext('ecg', ecgAgeCtx));
        }
        rerender();
      },
    setField(k, v) { state[k] = v; },
    setPrivacy(v) { state.privacyConfirmed = !!v; state.errorMsg = ''; rerender(); },
    setProvider(p) { visionProvider = (p === 'claude') ? 'claude' : 'gemini'; state.errorMsg = ''; rerender(); },
    setGeminiModel(m) {
      geminiModelPref = String(m || 'auto');
      try { localStorage.setItem('mayat_scanner_gemini_model_v1', geminiModelPref); } catch (e) {}
      state.errorMsg = '';
      rerender();
    },
    setSpeedMode(mode) {
      speedMode = (mode === 'deep') ? 'deep' : 'fast';
      try { localStorage.setItem('mayat_scanner_speed_mode_v1', speedMode); } catch (e) {}
      rerender();
    },
    setApiKey(k) {
      apiKeyMemory = String(k || '').trim();
      try {
        const cur = JSON.parse(localStorage.getItem('mayat_rtpt_keys_v1') || '{}');
        cur.gemini = apiKeyMemory;
        localStorage.setItem('mayat_rtpt_keys_v1', JSON.stringify(cur));
      } catch (e) {}
      state.errorMsg = '';
      rerender();
    },
    setClaudeKey(k) {
      claudeKeyMemory = String(k || '').trim();
      try {
        const cur = JSON.parse(localStorage.getItem('mayat_rtpt_keys_v1') || '{}');
        cur.claude = claudeKeyMemory;
        localStorage.setItem('mayat_rtpt_keys_v1', JSON.stringify(cur));
      } catch (e) {}
      state.errorMsg = '';
      rerender();
    },
    pinT1ToActiveBed() {
      if (!window.WARD_BEDS_MODULE) return;
      const v = state.bgValues || {};
      const vals = {
        ph: parseFloat(v.ph),
        hco3: parseFloat(v.hco3),
        na: parseFloat(v.na),
        glu: parseFloat(v.glucose),
        ag: (parseFloat(v.na) && parseFloat(v.cl) && parseFloat(v.hco3)) ? Math.round((parseFloat(v.na) - (parseFloat(v.cl) + parseFloat(v.hco3))) * 10) / 10 : null
      };
      const t1 = window.WARD_BEDS_MODULE.pinT1({
        type: 'dka_abg',
        weightKg: parseFloat(state.bgWeight) || 10,
        label: 'ABG @ ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        values: vals
      });
      if (window.HUB && window.HUB.showToast) window.HUB.showToast('Pinned as T1 on active bed: ' + t1.label);
      rerender();
    },
    compareWithPinnedT1() {
      if (!window.WARD_BEDS_MODULE || !window.TRAJECTORY_ENGINE_MODULE) return;
      const bed = window.WARD_BEDS_MODULE.getActiveBed();
      if (!bed || !bed.pinnedT1) return;
      const t1v = bed.pinnedT1.values || {};
      const v = state.bgValues || {};
      const t2v = {
        ph: parseFloat(v.ph),
        hco3: parseFloat(v.hco3),
        na: parseFloat(v.na),
        glu: parseFloat(v.glucose),
        ag: (parseFloat(v.na) && parseFloat(v.cl) && parseFloat(v.hco3)) ? Math.round((parseFloat(v.na) - (parseFloat(v.cl) + parseFloat(v.hco3))) * 10) / 10 : null
      };
      const hrs = Math.max(0.5, Math.round(((Date.now() - new Date(bed.pinnedT1.timestamp).getTime()) / 3600000) * 10) / 10) || 4;
      window.TRAJECTORY_ENGINE_MODULE.loadFromScanPair({ type: bed.pinnedT1.type || 'dka_abg', t1: t1v, t2: t2v, hours: hrs });
      if (window.HUB && window.HUB.navigate) window.HUB.navigate('trajectory-engine');
    },
    setProxyUrl(u) { state.proxyUrl = String(u || '').trim(); try { localStorage.setItem(PROXY_URL_KEY, state.proxyUrl); } catch (e) {} rerender(); },
    handleFiles: handleFilesSelected,
    selectFile(i) { state.activeFileIdx = i; rerender(); },
    removeFile(i) { state.files.splice(i, 1); state.activeFileIdx = Math.max(0, state.files.length - 1); rerender(); },
    rotate(d) { const f = state.files[state.activeFileIdx]; if (!f || f.isPdf) return; f.rotation = (f.rotation || 0) + d; renderEditedCanvas(f, rerender); },
    cycleCrop() { const f = state.files[state.activeFileIdx]; if (!f || f.isPdf) return; const o = ['full', 'center80', 'top', 'bottom']; f.cropPreset = o[(o.indexOf(f.cropPreset || 'full') + 1) % o.length]; renderEditedCanvas(f, rerender); },
    toggleGrayscale() { const f = state.files[state.activeFileIdx]; if (!f || f.isPdf) return; f.grayscale = !f.grayscale; renderEditedCanvas(f, rerender); },
    toggleRedact() { state.redactMode = !state.redactMode; rerender(); },
    resetImageEdits() { const f = state.files[state.activeFileIdx]; if (!f || f.isPdf) return; f.rotation = 0; f.brightness = 100; f.contrast = 100; f.grayscale = false; f.cropPreset = 'full'; f.redactions = []; renderEditedCanvas(f, rerender); },
    toggleLightbox(o) { state.lightboxOpen = !!o; rerender(); },
    setBgUnit(u) { state.bgUnit = u; if (state.result && state.result.modality === 'blood_gas') { this.rerunBloodGas(); } else { rerender(); } },
    setBgSampleType(t) { state.bgSampleType = t; if (state.result && state.result.modality === 'blood_gas') { this.rerunBloodGas(); } else { rerender(); } },
    setBgRespSupport(s) { state.bgRespSupport = s; if (state.result && state.result.modality === 'blood_gas') { this.rerunBloodGas(); } else { rerender(); } },
    toggleBgModifier(m) { state.bgModifiers[m] = !state.bgModifiers[m]; if (state.result && state.result.modality === 'blood_gas') { this.rerunBloodGas(); } else { rerender(); } },
    setBgWeight(w, commit) { state.bgWeight = String(w == null ? '' : w).replace(',', '.').trim(); if (commit && state.result && state.result.modality === 'blood_gas') { this.rerunBloodGas(); } },
    toggleAbgRecipe(key) { state.activeAbgRecipeKey = (state.activeAbgRecipeKey === key) ? null : key; rerender(); },
    copyAbgRecipe(key) {
      const list = buildAbgCorrectionRecipes(state.bgValues || {}, state.bgWeight);
      const rec = list.find(r => r.key === key);
      if (!rec) return '';
      try { navigator.clipboard.writeText(rec.copyText); } catch (e) {}
      if (window.HUB && window.HUB.showToast) window.HUB.showToast('Correction recipe copied!');
      return rec.copyText;
    },
    setBgFio2(f) { state.bgFio2 = String(f || '').trim(); if (state.result && state.result.modality === 'blood_gas') { this.rerunBloodGas(); } },
    setBgMap(m) { state.bgMap = String(m || '').trim(); if (state.result && state.result.modality === 'blood_gas') { this.rerunBloodGas(); } },
    openInVentilatorWorkbench(targetTab) {
      if (!window.HUB_VENT_BRIDGE) return;
      const vmMode = (state.bgRespSupport === 'conventional' || state.bgRespSupport === 'hfov') ? 'imv' : 'niv';
      const adjMode = state.bgRespSupport === 'hfov' ? 'hfov' : (state.bgRespSupport === 'conventional' ? 'conventional' : 'niv');
      window.HUB_VENT_BRIDGE.openFromScanner({
        source: 'scanner_bg',
        weightKg: state.bgWeight,
        fio2: state.bgFio2,
        map: state.bgMap,
        pao2: state.bgSampleType === 'arterial' ? (state.bgValues && state.bgValues.po2) : '',
        pao2Unit: state.bgUnit,
        paco2: state.bgValues && state.bgValues.pco2,
        altitude: state.bgAltitude,
        calcMode: vmMode,
        adjMode: adjMode,
        note: `Pre-filled from Scanner Blood Gas (${state.bgSampleType.toUpperCase()}, FiO₂ ${state.bgFio2 || '21'}%${state.bgMap ? ', MAP ' + state.bgMap + ' cmH₂O' : ''}) — sessionStorage only.`
      }, targetTab || 'calc');
    },
    openCxrInVentilator(idx) {
      if (!window.HUB_VENT_BRIDGE || !state.result || !Array.isArray(state.result.cxrVentFindings)) return;
      const vf = state.result.cxrVentFindings[idx];
      if (!vf) return;
      window.HUB_VENT_BRIDGE.openFromScanner({
        source: 'scanner_cxr',
        adjMode: vf.targetMode === 'imv' ? 'conventional' : (vf.targetMode || 'conventional'),
        adjProblem: vf.targetProblem || 'high_pressure',
        calcMode: 'imv',
        note: `Pre-filled from Scanner CXR finding: ${vf.title} — sessionStorage only.`
      }, vf.targetTab || 'adjust');
    },
    pinCurrentGas: pinCurrentGasSession,
    clearPinnedGas: clearPinnedGasSession,
    setBgValue(k, v) { state.bgValues[k] = String(v || '').trim(); },
    rerunBloodGas() {
      const kb = (state.result && state.result.kb) || (window.SCANNER_KB ? window.SCANNER_KB.retrieve('blood gas', 'blood_gas') : { allowedReferences: [] });
      state.result = buildSixCardsLocal('blood_gas', state.clinicalContext + '\n' + state.pastedText, kb);
      rerender();
    },
    openInBloodGas: openInBloodGasInterpreter,
    copyWardNotes,
    analyze,
    cancelAnalyze,
    setFollowUpInput(v) { state.followUpInput = v; },
    askFollowUp,
    loadSynthetic(key) {
      const ex = SYNTHETIC_EXAMPLES[key];
      if (!ex) return;
      state.files = []; state.category = ex.category; state.clinicalContext = ex.clinicalContext;
      state.pastedText = ex.rawText; state.bgValues = {}; state.labRows = []; state.labMeta = { age: '', date: '' };
      state.privacyConfirmed = true; state.analyzing = false; state.errorMsg = ''; state.copiedNote = false;
      analyze();
    },
    clearAll() {
      userCancelled = true;
      try { if (activeAbortCtrl) activeAbortCtrl.abort(); } catch (e) {}
      activeAbortCtrl = null;
      state.analyzing = false; state.analyzingStatus = '';
      state.files = []; state.clinicalContext = ''; state.pastedText = ''; state.result = null;
      state.bgValues = {}; state.bgDet = null; state.ecgValues = {}; state.imagingValues = { studyType: 'cxr' }; state.labRows = []; state.labDet = null; state.ecgDet = null; state.imagingDet = null; state.docDet = null;
      state.followUps = []; state.errorMsg = ''; state.redactMode = false; state.copiedNote = false;
      rerender();
    },
    setKbField(k, v) { state[k] = v; },
    handleKbFile: handleKbFileUpload,
    indexKbResource() {
      if (!window.SCANNER_KB) return;
      const res = window.SCANNER_KB.addUserResource({ title: state.kbTitle, filename: (state.kbTitle || 'guide').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.txt', category: state.kbCategory, edition: state.kbEdition, rawText: state.kbText });
      state.kbMsg = res.ok ? `Indexed "${res.resource.title}" (${res.resource.chunks.length} chunks).` : res.error;
      if (res.ok) { state.kbTitle = ''; state.kbEdition = ''; state.kbText = ''; }
      rerender();
    },
    removeKbResource(id) { if (window.SCANNER_KB) window.SCANNER_KB.removeUserResource(id); rerender(); },
    _test: {
      autoDetectCategory,
      detectUnsupportedImaging,
      parseBloodGasText,
      computeBloodGasDeterministic,
      buildRespiratoryGuidance,
      buildCriticalActionCards,
      computeGasTrend,
      parseLabTableText,
      parseLabMeta,
      classifyLabStatus,
      computeLabsDeterministic,
      resolvePaediatricEcgAgeBand,
      parseEcgText,
      computeEcgDeterministic,
      buildAbgCorrectionRecipes,
      computeImagingDeterministic,
      computeDocumentDeterministic,
      buildSixCardsLocal,
      SYNTHETIC_EXAMPLES,
      CATEGORIES
    }
  };
})();
