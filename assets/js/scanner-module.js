/**
 * MAYAT STUDY HUB v22.0 — MULTIMODAL CLINICAL IMAGE ANALYSIS SCANNER
 * Snap, Upload & Analyze: Camera / Gallery / Multi-Page PDF / Image Prep & Redaction Studio
 * Grounded in SA Paediatric STG & EML (Priority 1) + Uploaded Reference Library (SCANNER_KB)
 * Live Multimodal Vision: Gemini 3.5 Flash-Lite (BYOK in memory only OR optional Cloudflare Worker proxy)
 * Zero hardcoded API keys. Zero fabricated clinical findings when offline.
 */
(function () {
  'use strict';

  const PROXY_URL_KEY = 'mayat_scanner_proxy_url_v1';
  const MODEL_ID = 'gemini-3.5-flash-lite';

  const CATEGORIES = [
    { id: 'auto',          label: 'Auto-Detect Material',                  short: 'Auto-Detect',     icon: 'sparkles' },
    { id: 'document',      label: '1. Clinical Documents & Medical Files', short: 'Clinical Doc',    icon: 'file-text' },
    { id: 'cxr',           label: '2. Chest X-Rays & Medical Imaging',     short: 'CXR / Imaging',   icon: 'scan' },
    { id: 'ecg',           label: '3. ECG Tracings',                       short: 'ECG Tracing',     icon: 'activity' },
    { id: 'blood_gas',     label: '4. Blood Gas Reports (ABG / VBG)',      short: 'Blood Gas',       icon: 'wind' },
    { id: 'fbc',           label: '5. Full Blood Count (FBC)',             short: 'FBC',             icon: 'droplet' },
    { id: 'ue',            label: '6. Urea, Electrolytes & Renal (U&E)',   short: 'U&E / Renal',     icon: 'flask-conical' },
    { id: 'lft',           label: '7. Liver Function Tests (LFT)',         short: 'LFT',             icon: 'beaker' },
    { id: 'inflammatory',  label: '8. Inflammatory Markers (CRP/PCT/ESR)', short: 'Inflammatory',    icon: 'flame' },
    { id: 'other_lab',     label: '9. Other Laboratory Investigations',    short: 'Other Labs',      icon: 'microscope' },
    { id: 'chart_diagram', label: '10. Clinical Charts, Tables & Diagrams',short: 'Charts/Diagrams', icon: 'bar-chart-3' }
  ];

  const BLOOD_GAS_FIELDS = [
    { key: 'ph',  label: 'pH',         unit: '',       placeholder: 'e.g. 7.18' },
    { key: 'pco2',label: 'PaCO2',      unit: 'mmHg',   placeholder: 'e.g. 22' },
    { key: 'po2', label: 'PaO2',       unit: 'mmHg',   placeholder: 'e.g. 76' },
    { key: 'hco3',label: 'HCO3−',      unit: 'mmol/L', placeholder: 'e.g. 8.2' },
    { key: 'sbe', label: 'Base Excess',unit: 'mmol/L', placeholder: 'e.g. -18.5' },
    { key: 'lac', label: 'Lactate',    unit: 'mmol/L', placeholder: 'e.g. 3.4' },
    { key: 'na',  label: 'Sodium (Na+)',unit: 'mmol/L',placeholder: 'e.g. 132' },
    { key: 'k',   label: 'Potassium (K+)',unit: 'mmol/L',placeholder: 'e.g. 4.8' },
    { key: 'cl',  label: 'Chloride (Cl−)',unit: 'mmol/L',placeholder: 'e.g. 98' },
    { key: 'glu', label: 'Glucose',    unit: 'mmol/L', placeholder: 'e.g. 24.6' },
    { key: 'hb',  label: 'Haemoglobin',unit: 'g/dL',   placeholder: 'e.g. 12.1' },
    { key: 'ca',  label: 'Ionised Ca2+',unit: 'mmol/L',placeholder: 'e.g. 1.18' },
    { key: 'so2', label: 'SpO2 / sO2', unit: '%',      placeholder: 'e.g. 96' }
  ];

  // Educational lab reference explanations (does NOT substitute adult ranges for paediatric ones)
  const LAB_EDUCATIONAL_GUIDE = {
    hb: { name: 'Haemoglobin (Hb)', measures: 'Oxygen-carrying protein in red blood cells; normal paediatric thresholds vary substantially by age (neonatal polycythaemia, physiologic nadir at 2–3 months, childhood rise).' },
    wcc: { name: 'White Cell Count (WCC)', measures: 'Total circulating leukocytes; normal ranges and neutrophil/lymphocyte predominance shift with paediatric age.' },
    plt: { name: 'Platelets', measures: 'Thrombocytes essential for primary haemostasis; elevated reactively in infection/iron deficiency or reduced in sepsis, ITP, marrow failure, or HUS.' },
    mcv: { name: 'MCV', measures: 'Mean corpuscular volume of red cells; differentiates microcytic (iron deficiency, thalassaemia), normocytic, and macrocytic anaemias using age-specific cutoffs.' },
    na: { name: 'Sodium (Na+)', measures: 'Primary extracellular cation reflecting water balance; rapid shifts (>10 mmol/L per 24h) risk neurological injury.' },
    k: { name: 'Potassium (K+)', measures: 'Primary intracellular cation critical for cardiac conduction; always verify sample was not haemolysed before acting on hyperkalaemia.' },
    urea: { name: 'Urea', measures: 'Nitrogenous waste influenced by GFR, hydration, catabolism, and protein intake.' },
    creat: { name: 'Creatinine', measures: 'Muscle-derived filtration marker; paediatric baseline is much lower than adult ranges and must be interpreted with height (Bedside Schwartz eGFR).' },
    alt: { name: 'ALT', measures: 'Hepatocellular enzyme relatively specific to liver parenchymal injury.' },
    ast: { name: 'AST', measures: 'Found in liver, cardiac/skeletal muscle, and red cells; interpret alongside ALT and bilirubin.' },
    alp: { name: 'ALP', measures: 'Derived from bone and biliary epithelium; physiologically higher in growing children than in adults.' },
    ggt: { name: 'GGT', measures: 'Biliary enzyme that helps confirm whether an elevated ALP is hepatobiliary vs bone-derived.' },
    bili: { name: 'Total / Conjugated Bilirubin', measures: 'Haem breakdown product; conjugated hyperbilirubinaemia (>20% of total or >20 µmol/L) in a neonate is always pathological and requires urgent cholestasis workup.' },
    alb: { name: 'Albumin', measures: 'Hepatic synthetic protein and negative acute-phase reactant; reduced in chronic liver disease, nephrotic syndrome, SAM, or protein-losing enteropathy.' },
    crp: { name: 'C-Reactive Protein (CRP)', measures: 'Hepatic acute-phase reactant rising within 6–12h of inflammation or bacterial infection; non-specific on its own.' },
    pct: { name: 'Procalcitonin (PCT)', measures: 'Peptide marker more specific for systemic bacterial infection/sepsis than CRP, though physiologically elevated in the first 48–72h of life.' },
    esr: { name: 'ESR', measures: 'Indirect marker of chronic inflammation and fibrinogen; slow to rise and slow to normalise.' }
  };

  // De-identified synthetic educational examples (Section 12 & 14: zero real patient data)
  const SYNTHETIC_EXAMPLES = {
    blood_gas_dka: {
      title: 'Synthetic ABG: Paediatric DKA (Highveld)',
      category: 'blood_gas',
      clinicalContext: 'Synthetic educational case: 7-year-old child, 22 kg, polyuria, Kussmaul breathing, Johannesburg Highveld.',
      rawText: 'SYNTHETIC EDUCATIONAL BLOOD GAS (ABL FORMAT)\nSample: Arterial | Altitude: Highveld 1753 m | FiO2: 21%\npH: 7.16\nPaCO2: 21 mmHg\nPaO2: 78 mmHg\nHCO3: 7.4 mmol/L\nBase Excess: -19.2 mmol/L\nLactate: 2.9 mmol/L\nNa+: 131 mmol/L\nK+: 4.7 mmol/L\nCl-: 99 mmol/L\nGlucose: 26.4 mmol/L\nHb: 12.8 g/dL\niCa: 1.19 mmol/L\nsO2: 95%'
    },
    lab_fbc_ue: {
      title: 'Synthetic Labs: Microcytic Anaemia + AKI Pattern',
      category: 'ue',
      clinicalContext: 'Synthetic educational case: 3-year-old with dehydration and pallor (pediatric lab intervals supplied on report).',
      rawText: 'SYNTHETIC EDUCATIONAL LAB REPORT\nHb: 8.4 g/dL (Lab Paed Ref: 11.0-14.0)\nMCV: 64 fL (Lab Paed Ref: 75-87)\nPlatelets: 485 x10^9/L (Lab Paed Ref: 150-450)\nSodium: 129 mmol/L (Lab Paed Ref: 135-145)\nPotassium: 5.4 mmol/L (Lab Paed Ref: 3.5-5.1)\nUrea: 11.2 mmol/L (Lab Paed Ref: 1.8-6.4)\nCreatinine: 92 umol/L (Lab Paed Ref: 21-36)\nCRP: 48 mg/L (Lab Ref: <5)'
    },
    doc_pneumonia: {
      title: 'Synthetic Document: SA Paediatric Pneumonia Note',
      category: 'document',
      clinicalContext: 'Synthetic educational handover note: 14-month-old with tachypnoea, lower chest wall indrawing, SpO2 89%.',
      rawText: 'SYNTHETIC CLINICAL DOCUMENT — PAEDIATRIC WARD SUMMARY\nSubject: Severe Community-Acquired Pneumonia in a 14-month-old (10 kg)\nFindings: RR 58/min, lower chest wall indrawing, SpO2 89% in room air, bilateral crackles.\nKey terms: Hypoxaemia, tachypnoea, lower chest indrawing, amoxicillin-clavulanate, oxygen therapy.\nQuestion: Review SA Paediatric STG pneumonia classification, oxygen targets, and antibiotic escalation.'
    },
    cxr_pneumonia: {
      title: 'Synthetic CXR Worksheet: Right Lower Zone Consolidation',
      category: 'cxr',
      clinicalContext: 'Synthetic educational CXR study: AP erect paediatric CXR, adequate inspiration (6 anterior ribs), right lower lobe air-space opacification with air bronchograms, no pleural effusion.',
      rawText: 'SYNTHETIC RADIOLOGY STUDY: Paediatric Chest X-Ray (AP view). Right lower zone airspace consolidation with air bronchograms, preserved cardiac silhouette, sharp left hemidiaphragm, no pneumothorax or effusion.'
    },
    ecg_svt: {
      title: 'Synthetic ECG Worksheet: Paediatric Narrow-Complex SVT',
      category: 'ecg',
      clinicalContext: 'Synthetic educational ECG: 4-month-old infant, HR 240 bpm, regular narrow QRS (60 ms), absent visible P waves, no beat-to-beat variability.',
      rawText: 'SYNTHETIC PAEDIATRIC ECG: 4-month-old infant, paper speed 25 mm/s, 10 mm/mV. Heart rate 240/min, regular narrow-complex tachycardia (QRS 60 ms), absent distinct P waves, normal axis for infancy.'
    }
  };

  // Runtime state (API key held ONLY in JS memory — never persisted to localStorage!)
  let apiKeyMemory = '';
  let state = {
    tab: 'scanner',           // 'scanner' | 'library' | 'architecture'
    category: 'auto',
    modalitySubtype: 'standard', // 'standard' | 'ct_mri_us'
    clinicalContext: '',
    pastedText: '',
    privacyConfirmed: false,
    files: [],                // [{ id, name, mime, isPdf, rawDataUrl, editedDataUrl, pdfBase64, extractedText, rotation, brightness, contrast, grayscale, cropPreset }]
    activeFileIdx: 0,
    redactMode: false,
    proxyUrl: '',
    analyzing: false,
    errorMsg: '',
    result: null,             // structured 8-section A-H analysis object
    bgValues: {},             // confirmed 13-field blood gas values
    bgSampleType: 'arterial',
    bgAltitude: 'highveld',
    bgFio2: '21',
    bgCalcResult: null,
    labRows: [],              // [{ test, value, unit, refRange, flag }]
    followUps: [],            // [{ role: 'user'|'assistant', text, citations }]
    followUpInput: '',
    followUpBusy: false,
    lightboxOpen: false,
    // Resource Library Uploader form state
    kbTitle: '',
    kbCategory: 'Clinical Guide / Compendium',
    kbEdition: '',
    kbText: '',
    kbMsg: ''
  };

  try {
    state.proxyUrl = localStorage.getItem(PROXY_URL_KEY) || '';
  } catch (e) {}

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hasLiveVision() {
    return Boolean((apiKeyMemory && apiKeyMemory.trim().length > 10) || (state.proxyUrl && state.proxyUrl.trim().startsWith('http')));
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
  // DETERMINISTIC PARSERS (Blood Gas, Lab Table, Modality Auto-Detector, Docs)
  // ============================================================================
  function autoDetectCategory(text, fileNames) {
    const hay = `${text || ''} ${(fileNames || []).join(' ')}`.toLowerCase();
    if (/\b(ph\s*[:=]?\s*7\.\d|paco2|pco2|base excess|\bsbe\b|\babg\b|\bvbg\b|blood gas|radiometer|abl\d)/i.test(hay)) return 'blood_gas';
    if (/\b(ecg|ekg|qtc|pr interval|qrs|p[\s-]?wave|t[\s-]?wave|svt|sinus rhythm|25\s*mm\/s)\b/i.test(hay)) return 'ecg';
    if (/\b(chest x-?ray|\bcxr\b|radiograph|consolidation|pneumothorax|cardiothoracic|air bronchogram|hemidiaphragm|hilar)\b/i.test(hay)) return 'cxr';
    if (/\b(haemoglobin|\bhb\b|mcv|mch|platelets|\bwcc\b|\bwbc\b|neutrophil|lymphocyte|full blood count|\bfbc\b)\b/i.test(hay) && !/\b(creatinine|urea|alt\b|ast\b)\b/i.test(hay)) return 'fbc';
    if (/\b(creatinine|urea|egfr|sodium|potassium|u&e|u\s*&\s*e|renal function)\b/i.test(hay) && !/\b(alt\b|ast\b|ggt\b|bilirubin)\b/i.test(hay)) return 'ue';
    if (/\b(alt\b|ast\b|alp\b|ggt\b|bilirubin|albumin|liver function|\blft\b|transamin)\b/i.test(hay)) return 'lft';
    if (/\b(\bcrp\b|c-reactive protein|procalcitonin|\bpct\b|\besr\b|inflammatory marker)\b/i.test(hay) && !/\b(creatinine|haemoglobin)\b/i.test(hay)) return 'inflammatory';
    if (/\b(lab|laboratory|reference|mmol\/l|umol\/l|g\/dl|u\/l|mg\/l)\b/i.test(hay)) return 'other_lab';
    if (/\b(chart|diagram|table|growth curve|centile|algorithm|flowchart)\b/i.test(hay)) return 'chart_diagram';
    return 'document';
  }

  function detectUnsupportedImaging(text) {
    return /\b(ct\s+scan|computed tomography|\bmri\b|magnetic resonance|ultrasound|\buss\b|sonogram|doppler)\b/i.test(String(text || ''));
  }

  function parseBloodGasText(text) {
    const src = String(text || '');
    const out = {};
    const patterns = {
      ph:   /\bpH\s*[:=]?\s*(6\.\d{1,2}|7\.\d{1,2})\b/i,
      pco2: /\b(?:p|Pa|Pv)?CO2\s*[:=]?\s*(\d{1,3}(?:\.\d+)?)/i,
      po2:  /\b(?:p|Pa|Pv)?O2\s*[:=]?\s*(\d{1,3}(?:\.\d+)?)/i,
      hco3: /\b(?:c?HCO3-?(?:\(P(?:,st)?\))?|bicarb(?:onate)?)\s*[:=]?\s*(\d{1,2}(?:\.\d+)?)/i,
      sbe:  /\b(?:S?BE|Base\s*Excess|cBase)\s*[:=]?\s*([+-]?\d{1,2}(?:\.\d+)?)/i,
      lac:  /\b(?:c?Lac(?:tate)?)\s*[:=]?\s*(\d{1,2}(?:\.\d+)?)/i,
      na:   /\b(?:c?Na\+?|Sodium)\s*[:=]?\s*(1\d{2}(?:\.\d+)?)/i,
      k:    /\b(?:c?K\+?|Potassium)\s*[:=]?\s*(\d(?:\.\d+)?)/i,
      cl:   /\b(?:c?Cl-?|Chloride)\s*[:=]?\s*(\d{2,3}(?:\.\d+)?)/i,
      glu:  /\b(?:c?Glu(?:cose)?|HGT)\s*[:=]?\s*(\d{1,2}(?:\.\d+)?)/i,
      hb:   /\b(?:c?t?Hb|Haemoglobin|Hemoglobin)\s*[:=]?\s*(\d{1,2}(?:\.\d+)?)/i,
      ca:   /\b(?:iCa2?\+?|cCa2\+|Ionised\s*Ca(?:lcium)?)\s*[:=]?\s*(\d(?:\.\d+)?)/i,
      so2:  /\b(?:sO2|SpO2|SaO2)\s*[:=]?\s*(\d{2,3}(?:\.\d+)?)/i
    };
    for (const [k, re] of Object.entries(patterns)) {
      const m = src.match(re);
      if (m) out[k] = m[1];
    }
    return out;
  }

  function parseLabTableText(text) {
    const lines = String(text || '').split(/\n+/);
    const rows = [];
    // Matches lines like: "Hb: 8.4 g/dL (Lab Paed Ref: 11.0-14.0)" or "Sodium 129 mmol/L 135-145"
    const lineRe = /^([A-Za-z][A-Za-z0-9\s+\-\/()]{1,28}?)[\s:=]+([<>]?\d+(?:\.\d+)?)\s*([A-Za-zµ%\/0-9\^\-]+)?(?:\s*\(?(?:Lab\s*)?(?:Paed\s*)?(?:Ref[:\s]*)?([<>]?\d+(?:\.\d+)?(?:\s*[-–]\s*\d+(?:\.\d+)?)?)\)?)?/i;
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.length > 140 || /^(synthetic|subject|sample|findings|question)/i.test(line)) continue;
      const m = line.match(lineRe);
      if (!m) continue;
      const test = m[1].trim();
      const value = m[2].trim();
      const unit = (m[3] || '').trim();
      const refRange = (m[4] || '').trim();
      const flag = computeLabFlag(value, refRange);
      rows.push({ test, value, unit, refRange, flag });
    }
    return rows;
  }

  function computeLabFlag(valStr, refStr) {
    const num = parseFloat(String(valStr || '').replace(/[<>]/g, ''));
    if (!Number.isFinite(num) || !refStr) return 'Unverified Ref';
    const rangeM = String(refStr).match(/(\d+(?:\.\d+)?)\s*[-–]\s*(\d+(?:\.\d+)?)/);
    if (rangeM) {
      const lo = parseFloat(rangeM[1]);
      const hi = parseFloat(rangeM[2]);
      if (num < lo) return 'LOW';
      if (num > hi) return 'HIGH';
      return 'Within Supplied Ref';
    }
    const ltM = String(refStr).match(/<\s*(\d+(?:\.\d+)?)/);
    if (ltM) return num >= parseFloat(ltM[1]) ? 'HIGH' : 'Within Supplied Ref';
    const gtM = String(refStr).match(/>\s*(\d+(?:\.\d+)?)/);
    if (gtM) return num <= parseFloat(gtM[1]) ? 'LOW' : 'Within Supplied Ref';
    return 'Unverified Ref';
  }

  function explainLabTest(testName) {
    const t = String(testName || '').toLowerCase();
    if (/\bhb\b|haemoglobin|hemoglobin/.test(t)) return LAB_EDUCATIONAL_GUIDE.hb.measures;
    if (/\bwcc\b|\bwbc\b|white cell/.test(t)) return LAB_EDUCATIONAL_GUIDE.wcc.measures;
    if (/plat|plt/.test(t)) return LAB_EDUCATIONAL_GUIDE.plt.measures;
    if (/\bmcv\b/.test(t)) return LAB_EDUCATIONAL_GUIDE.mcv.measures;
    if (/sodium|\bna\b/.test(t)) return LAB_EDUCATIONAL_GUIDE.na.measures;
    if (/potassium|\bk\b/.test(t)) return LAB_EDUCATIONAL_GUIDE.k.measures;
    if (/urea/.test(t)) return LAB_EDUCATIONAL_GUIDE.urea.measures;
    if (/creat/.test(t)) return LAB_EDUCATIONAL_GUIDE.creat.measures;
    if (/\balt\b/.test(t)) return LAB_EDUCATIONAL_GUIDE.alt.measures;
    if (/\bast\b/.test(t)) return LAB_EDUCATIONAL_GUIDE.ast.measures;
    if (/\balp\b/.test(t)) return LAB_EDUCATIONAL_GUIDE.alp.measures;
    if (/\bggt\b/.test(t)) return LAB_EDUCATIONAL_GUIDE.ggt.measures;
    if (/bili/.test(t)) return LAB_EDUCATIONAL_GUIDE.bili.measures;
    if (/alb/.test(t)) return LAB_EDUCATIONAL_GUIDE.alb.measures;
    if (/\bcrp\b|c-reactive/.test(t)) return LAB_EDUCATIONAL_GUIDE.crp.measures;
    if (/\bpct\b|procalcitonin/.test(t)) return LAB_EDUCATIONAL_GUIDE.pct.measures;
    if (/\besr\b/.test(t)) return LAB_EDUCATIONAL_GUIDE.esr.measures;
    return 'Verify paediatric age-specific reference interval from the issuing NHLS/laboratory report.';
  }

  function extractClinicalTerms(text) {
    const dict = [
      'Hypoxaemia', 'Tachypnoea', 'Lower chest indrawing', 'Consolidation', 'Air bronchogram',
      'Pleural effusion', 'Pneumothorax', 'Cardiomegaly', 'SVT', 'QTc', 'Acidosis', 'Alkalosis',
      'Anion gap', 'Ketoacidosis', 'DKA', 'Hyperkalaemia', 'Hyponatraemia', 'AKI', 'Anaemia',
      'Microcytic', 'Thrombocytopenia', 'Sepsis', 'Meningitis', 'Tuberculosis', 'SAM', 'Kwashiorkor',
      'Cholestasis', 'Transaminitis', 'Amoxicillin-clavulanate', 'Rifampicin', 'Oxygen therapy'
    ];
    const hay = String(text || '').toLowerCase();
    return dict.filter(term => hay.includes(term.toLowerCase()));
  }

  // ============================================================================
  // IMAGE PREP STUDIO (Rotate, Crop, Brightness/Contrast/Grayscale, Redact)
  // ============================================================================
  function renderEditedCanvas(fileObj, cb) {
    if (!fileObj || fileObj.isPdf || !fileObj.rawDataUrl) { if (cb) cb(); return; }
    const img = new Image();
    img.onload = () => {
      const rot = ((fileObj.rotation || 0) % 360 + 360) % 360;
      const swap = rot === 90 || rot === 270;
      const fullW = swap ? img.height : img.width;
      const fullH = swap ? img.width : img.height;

      // Apply crop preset
      let sx = 0, sy = 0, sw = fullW, sh = fullH;
      if (fileObj.cropPreset === 'center80') {
        sx = Math.round(fullW * 0.1); sy = Math.round(fullH * 0.1);
        sw = Math.round(fullW * 0.8); sh = Math.round(fullH * 0.8);
      } else if (fileObj.cropPreset === 'top') {
        sh = Math.round(fullH * 0.55);
      } else if (fileObj.cropPreset === 'bottom') {
        sy = Math.round(fullH * 0.45); sh = Math.round(fullH * 0.55);
      }

      const maxDim = 1400;
      const scale = Math.min(1, maxDim / Math.max(sw, sh));
      const outW = Math.max(1, Math.round(sw * scale));
      const outH = Math.max(1, Math.round(sh * scale));

      const tmp = document.createElement('canvas');
      tmp.width = fullW; tmp.height = fullH;
      const tctx = tmp.getContext('2d');
      tctx.filter = `brightness(${fileObj.brightness || 100}%) contrast(${fileObj.contrast || 100}%)${fileObj.grayscale ? ' grayscale(100%)' : ''}`;
      tctx.translate(fullW / 2, fullH / 2);
      tctx.rotate((rot * Math.PI) / 180);
      tctx.drawImage(img, -img.width / 2, -img.height / 2);

      const out = document.createElement('canvas');
      out.width = outW; out.height = outH;
      const octx = out.getContext('2d');
      octx.drawImage(tmp, sx, sy, sw, sh, 0, 0, outW, outH);

      // Re-apply redaction strokes stored as normalized rects [{x,y,w,h}]
      octx.fillStyle = '#000000';
      (fileObj.redactions || []).forEach(r => {
        octx.fillRect(r.x * outW, r.y * outH, r.w * outW, r.h * outH);
      });

      fileObj.editedDataUrl = out.toDataURL('image/jpeg', 0.88);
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
    const addDot = (clientX, clientY) => {
      const rect = imgEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      if (!f.redactions) f.redactions = [];
      f.redactions.push({ x: Math.max(0, nx - 0.045), y: Math.max(0, ny - 0.025), w: 0.09, h: 0.05 });
      renderEditedCanvas(f, () => {
        const el = document.getElementById('scannerPrepImage');
        if (el) el.src = f.editedDataUrl;
      });
    };

    imgEl.onmousedown = (e) => { e.preventDefault(); drawing = true; addDot(e.clientX, e.clientY); };
    imgEl.onmousemove = (e) => { if (drawing) addDot(e.clientX, e.clientY); };
    window.onmouseup = () => { drawing = false; };
    imgEl.ontouchstart = (e) => {
      if (e.touches && e.touches[0]) { e.preventDefault(); drawing = true; addDot(e.touches[0].clientX, e.touches[0].clientY); }
    };
    imgEl.ontouchmove = (e) => {
      if (drawing && e.touches && e.touches[0]) { e.preventDefault(); addDot(e.touches[0].clientX, e.touches[0].clientY); }
    };
    imgEl.ontouchend = () => { drawing = false; };
  }

  // ============================================================================
  // MULTIMODAL VISION PROMPT BUILDER & API CALLER (GEMINI 2.5 FLASH)
  // ============================================================================
  function buildModalityInstructions(cat) {
    if (cat === 'cxr') {
      return [
        'MODALITY: CHEST X-RAY / MEDICAL IMAGING.',
        'First check whether the uploaded image is CT, MRI, or Ultrasound: if it is CT, MRI, or Ultrasound, explicitly refuse diagnostic interpretation because this educational model is not validated for CT/MRI/Ultrasound, and state limitations only.',
        'For a Chest X-Ray (where quality permits), systematically cover ALL 14 items:',
        '1) Image quality & technical limitations; 2) Positioning & projection (AP/PA/erect/supine); 3) Rotation; 4) Inspiration; 5) Exposure; 6) Airway & central structures; 7) Lung fields; 8) Pleura; 9) Cardiac silhouette; 10) Mediastinum; 11) Diaphragm; 12) Bones & visible soft tissues; 13) Visible abnormalities; 14) Important findings that cannot be confidently assessed.',
        'Clearly separate DIRECTLY OBSERVED features from POSSIBLE radiological patterns & differentials. Never invent findings when unclear.'
      ].join('\n');
    }
    if (cat === 'ecg') {
      return [
        'MODALITY: PAEDIATRIC ECG TRACING.',
        'Systematically cover ALL 14 items where assessable:',
        '1) Calibration & quality (speed mm/s, voltage mm/mV, artefact); 2) Heart rate; 3) Rhythm; 4) Regularity; 5) P-wave characteristics; 6) PR interval; 7) QRS duration & morphology; 8) QT & QTc (state correction formula e.g. Bazett if calculated); 9) Cardiac axis; 10) ST segments; 11) T waves; 12) Other relevant intervals; 13) Possible abnormalities; 14) Important limitations.',
        'CRITICAL PAEDIATRIC RULE: Discuss paediatric age-dependent ECG norms (HR, PR, QRS, right-axis in infancy, juvenile T-wave inversion V1–V3). NEVER apply adult reference ranges indiscriminately to children. Clearly distinguish observed features from possible interpretations.'
      ].join('\n');
    }
    if (cat === 'blood_gas') {
      return [
        'MODALITY: BLOOD GAS REPORT (ABG / VBG).',
        'Extract ONLY values actually visible on the image/document into a JSON block tagged ```json_bg ... ``` with keys from: ph, pco2, po2, hco3, sbe, lac, na, k, cl, glu, hb, ca, so2 (omit any key not clearly visible — NEVER silently infer missing values or units).',
        'Explain acid-base status, primary disturbance, respiratory/metabolic components, compensation, anion gap (only if Na, Cl, HCO3 are present), Highveld altitude context if applicable, missing information, and limitations.'
      ].join('\n');
    }
    if (['fbc', 'ue', 'lft', 'inflammatory', 'other_lab'].includes(cat)) {
      return [
        'MODALITY: LABORATORY BLOOD TEST REPORT.',
        'Extract ONLY visible lab rows into a JSON block tagged ```json_labs ... ``` as an array of {"test","value","unit","refRange","flag"} (omit unprinted intervals rather than inventing adult intervals!).',
        'Explain what each test measures, flag values outside the supplied lab reference interval, explain educational significance, and list related educational investigations without presenting them as mandatory instructions. NEVER substitute adult reference intervals for paediatric ones. NEVER diagnose a condition from isolated lab values.'
      ].join('\n');
    }
    return [
      'MODALITY: CLINICAL DOCUMENT / CHART / DIAGRAM.',
      'Read the document/chart thoroughly (beyond simple OCR): identify the subject, summarise key clinical content, list important clinical terminology, explain any tables/charts/diagrams, identify relevant South African treatment guidelines, and link to indexed reference sections without inventing page numbers.'
    ].join('\n');
  }

  async function callVisionApi(contents) {
    const body = {
      contents,
      generationConfig: { temperature: 0.2, maxOutputTokens: 2800 }
    };

    let url = '';
    let fetchBody = body;
    if (state.proxyUrl && state.proxyUrl.trim().startsWith('http')) {
      url = state.proxyUrl.trim();
      fetchBody = { model: MODEL_ID, body };
    } else if (apiKeyMemory && apiKeyMemory.trim().length > 10) {
      url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:generateContent?key=${encodeURIComponent(apiKeyMemory.trim())}`;
    } else {
      throw new Error('No live multimodal vision connection configured.');
    }

    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fetchBody)
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      const msg = (data && data.error && (data.error.message || data.error)) || `HTTP ${resp.status}`;
      throw new Error(`Vision API error: ${msg}`);
    }
    const text = data && data.candidates && data.candidates[0] && data.candidates[0].content &&
      data.candidates[0].content.parts ? data.candidates[0].content.parts.map(p => p.text || '').join('\n') : '';
    if (!text.trim()) throw new Error('Vision API returned an empty response.');
    return text.trim();
  }

  function extractJsonBlock(text, tag) {
    const re = new RegExp('```' + tag + '\\s*([\\s\\S]*?)```', 'i');
    const m = String(text || '').match(re);
    if (!m) return null;
    try { return JSON.parse(m[1].trim()); } catch (e) { return null; }
  }

  function parseSectionsAtoH(aiText) {
    const sections = { A: '', B: '', C: '', D: '', E: '', F: '', G: '', H: '' };
    const clean = String(aiText || '').replace(/```json_(?:bg|labs)[\s\S]*?```/gi, '').trim();
    const re = /(?:^|\n)\s*(?:#{1,3}\s*|\*\*)?([A-H])\.\s+[^\n]*\n([\s\S]*?)(?=(?:\n\s*(?:#{1,3}\s*|\*\*)?[A-H]\.\s+)|$)/g;
    let m;
    let matched = 0;
    while ((m = re.exec(clean)) !== null) {
      sections[m[1]] = m[2].trim();
      matched++;
    }
    if (matched < 3) sections.D = clean;
    return sections;
  }

  // ============================================================================
  // LOCAL / OFFLINE HONEST ANALYSIS ENGINE (ZERO FAKE IMAGE INTERPRETATION)
  // ============================================================================
  function runBloodGasEngine(vals) {
    if (!window.BLOOD_GAS_MODULE || typeof window.BLOOD_GAS_MODULE.analyzeBloodGas !== 'function') return null;
    if (!vals || (!vals.ph && !vals.pco2 && !vals.hco3)) return null;
    const form = {
      sampleType: state.bgSampleType || 'arterial',
      altitude: state.bgAltitude || 'highveld',
      patientType: 'paediatric',
      fio2: state.bgFio2 || '21',
      ph: vals.ph || '',
      pco2: vals.pco2 || '',
      po2: vals.po2 || '',
      hco3: vals.hco3 || '',
      hco3Type: 'actual',
      sbe: vals.sbe || '',
      na: vals.na || '',
      cl: vals.cl || '',
      k: vals.k || '',
      albumin: '',
      lac: vals.lac || '',
      glu: vals.glu || '',
      hb: vals.hb || '',
      so2: vals.so2 || '',
      bil: '',
      ca: vals.ca || ''
    };
    return window.BLOOD_GAS_MODULE.analyzeBloodGas(form);
  }

  function buildLocalHonestAnalysis(effectiveCat, combinedText, kbRes) {
    const fileList = state.files.map(f => f.name).join(', ') || 'Text / Synthetic Educational Input';
    const hasImages = state.files.some(f => !f.isPdf);
    const hasPdf = state.files.some(f => f.isPdf);
    const catMeta = CATEGORIES.find(c => c.id === effectiveCat) || CATEGORIES[1];
    const isUnsupported = (effectiveCat === 'cxr' && (state.modalitySubtype === 'ct_mri_us' || detectUnsupportedImaging(combinedText)));

    // Pre-populate blood gas or lab rows from any extracted/pasted text
    if (effectiveCat === 'blood_gas') {
      const parsed = parseBloodGasText(combinedText);
      Object.keys(parsed).forEach(k => { if (!state.bgValues[k]) state.bgValues[k] = parsed[k]; });
      state.bgCalcResult = runBloodGasEngine(state.bgValues);
    }
    if (['fbc', 'ue', 'lft', 'inflammatory', 'other_lab'].includes(effectiveCat)) {
      const parsedRows = parseLabTableText(combinedText);
      if (parsedRows.length && !state.labRows.length) state.labRows = parsedRows;
    }

    let secA = `Material type: **${catMeta.label}** (${state.files.length ? `${state.files.length} file(s): ${fileList}` : 'Text / structured clinical input'}).`;
    if (hasImages && !hasLiveVision()) {
      secA += ' Image(s) prepared locally in browser; **no live multimodal vision model is currently connected**, so automated pixel interpretation is paused (no findings are fabricated).';
    } else if (hasPdf && !combinedText.trim()) {
      secA += ' Scanned/compressed PDF detected without embedded text stream; connect Gemini Vision (free tier) for full multi-page PDF reading.';
    }

    let secB = '';
    let secC = '';
    let secD = '';
    let secG = 'Educational study aid only — never a confirmed diagnosis or substitute for clinical assessment. ';

    if (isUnsupported) {
      secB = 'Modality flagged as **CT, MRI, or Ultrasound**.';
      secC = 'Diagnostic interpretation intentionally withheld: no validated CT/MRI/ultrasound interpretation model is active.';
      secD = 'CT, MRI, and ultrasound require modality-specific validated radiological review and full multi-slice/dynamic viewing. Use the linked Paediatric & Neonatal Imaging study modules below for structured educational orientation.';
      secG += 'Do not use general-purpose vision or text tools to interpret CT, MRI, or ultrasound scans.';
    } else if (effectiveCat === 'blood_gas') {
      const filledKeys = BLOOD_GAS_FIELDS.filter(f => state.bgValues[f.key]);
      const missingKeys = BLOOD_GAS_FIELDS.filter(f => !state.bgValues[f.key]).map(f => f.label);
      secB = filledKeys.length
        ? `Confirmed/extracted values (${filledKeys.length}/13): ${filledKeys.map(f => `${f.label}: ${state.bgValues[f.key]} ${f.unit}`).join(' • ')}.`
        : 'No numeric blood gas values confirmed yet. Enter or confirm values in the 13-parameter table above and click **Re-Run Blood Gas Engine**.';
      if (state.bgCalcResult && state.bgCalcResult.valid) {
        const r = state.bgCalcResult;
        const m = r.metrics || {};
        const stepLines = (r.steps || []).map(st => `• **Step ${st.step} (${st.title}):** ${st.summary}`).join('\n');
        const agStr = m.effectiveAG != null ? ` Anion Gap: ${m.effectiveAG} mmol/L${m.deltaClass ? ' (' + m.deltaClass + ')' : ''}.` : '';
        const winStr = m.expectedRange ? ` ${m.expectedRange.formula} → Expected PaCO2 ${m.expectedRange.low}–${m.expectedRange.high} ${m.expectedRange.unit}.` : '';
        secC = `[Calculated] ${r.summary || (r.steps && r.steps[2] ? r.steps[2].summary : 'SA Highveld Blood Gas Engine completed')}.${agStr}${winStr}`;
        secD = stepLines || 'Calculated directly via the verified Mayat SA Highveld Blood Gas Engine. Open in the full Blood Gas Interpreter for complete interactive audit.';
      } else {
        secC = 'Awaiting at least pH and PaCO2 or HCO3− to run the verified SA Highveld Blood Gas Engine.';
        secD = 'Confirm the extracted values in Section B above (never silently inferring missing values or units) to calculate primary disturbance, compensation, and anion gap.';
      }
      secG += missingKeys.length ? `Missing unprinted values (not inferred): ${missingKeys.join(', ')}.` : 'All 13 core parameters provided; correlate with clinical perfusion and FiO2.';
    } else if (['fbc', 'ue', 'lft', 'inflammatory', 'other_lab'].includes(effectiveCat)) {
      const abn = state.labRows.filter(r => r.flag === 'HIGH' || r.flag === 'LOW');
      secB = state.labRows.length
        ? `Extracted ${state.labRows.length} laboratory parameter(s) into the structured table below.`
        : 'No structured lab rows parsed yet. Connect Gemini Vision to extract photographed lab slips automatically, or add/paste lab lines.';
      secC = abn.length
        ? `[Extracted Value] Out-of-range vs supplied report interval: ${abn.map(r => `${r.test} ${r.value} ${r.unit} (${r.flag}; ref ${r.refRange})`).join('; ')}.`
        : (state.labRows.length ? 'All extracted values with supplied intervals fall within the supplied report range, or await verified paediatric intervals.' : 'Awaiting extracted laboratory values.');
      secD = state.labRows.length
        ? state.labRows.map(r => `• **${r.test}**: ${explainLabTest(r.test)}`).join('\n') + '\n\n*Educational note:* Isolated laboratory values never establish a diagnosis on their own; consider related investigations (e.g., reticulocyte count/iron studies for microcytic anaemia, urine output/BP/Bedside Schwartz eGFR for renal dysfunction, conjugated fraction/INR for liver injury) in clinical context.'
        : 'Upload a lab slip with Gemini Vision connected or paste de-identified lab values to generate structured paediatric educational explanations.';
      secG += 'Paediatric reference intervals are strictly age-dependent; adult intervals are NEVER substituted where paediatric intervals are absent.';
    } else if (effectiveCat === 'cxr') {
      secB = hasImages && !hasLiveVision()
        ? 'Chest X-ray image loaded in viewer. Connect **Gemini Vision (Free Tier)** above for automated pixel-level 14-point CXR analysis, or use the structured paediatric CXR systematic checklist below.'
        : (combinedText.trim() ? `Provided study description: ${combinedText.slice(0, 320)}` : 'No CXR image or description provided yet.');
      secC = hasImages && !hasLiveVision()
        ? '[Uncertain / Limited] Offline browser mode cannot interpret X-ray pixels (OCR tools like Tesseract.js cannot read radiographs). Connect Gemini Vision to run full multimodal CXR inspection.'
        : '[Educational Framework] Paediatric CXR 14-point systematic checklist (RIP-ABCDE): Quality/Projection → Rotation → Inspiration (6 anterior ribs) → Exposure → Airway → Lungs → Pleura → Cardiac silhouette (CTR <0.55 infants / <0.50 older) → Mediastinum/Thymus → Diaphragm → Bones/Soft tissues → Abnormalities → Unassessable structures.';
      secD = 'Distinguish **Directly Observed** radiographic signs (e.g., focal airspace opacification with air bronchograms, blunted costophrenic angle, hyperinflation, perihilar bronchial wall thickening) from **Possible Interpretations** (bacterial pneumonia vs viral bronchiolitis vs TB vs aspiration).';
      secG += 'Single-view portable AP films exaggerate cardiothoracic ratio; thymic sail sign is normal in infants; correlate with age, SpO2, and work of breathing.';
    } else if (effectiveCat === 'ecg') {
      secB = hasImages && !hasLiveVision()
        ? 'ECG image loaded in viewer. Connect **Gemini Vision (Free Tier)** above for automated waveform inspection, or work through the 14-point paediatric ECG method below.'
        : (combinedText.trim() ? `Provided ECG description: ${combinedText.slice(0, 320)}` : 'No ECG image or description provided yet.');
      secC = hasImages && !hasLiveVision()
        ? '[Uncertain / Limited] Offline browser mode cannot measure ECG waveforms from pixels. Connect Gemini Vision for automated waveform assessment.'
        : '[Educational Framework] 14-point Paediatric ECG Method: Calibration (25 mm/s, 10 mm/mV) → Rate → Rhythm → Regularity → P waves → PR → QRS → QT/QTc (Bazett: QTc = QT / √RR) → Axis → ST → T waves → Age-adjusted intervals → Abnormalities → Limitations.';
      secD = '**Paediatric Age-Dependent Rule:** Never apply adult ECG ranges indiscriminately to children. Infants normally have faster resting HR (110–160 bpm), rightward QRS axis (+30° to +180° in neonates), shorter PR/QRS intervals, and normal juvenile T-wave inversion in V1–V3.';
      secG += 'Accurate interval measurement requires clear calibration boxes and undistorted flat-plane photography.';
    } else {
      const terms = extractClinicalTerms(combinedText);
      secB = combinedText.trim()
        ? `Extracted text (${combinedText.length} chars). Key clinical terms detected: ${terms.length ? terms.join(', ') : 'General paediatric clinical text'}.`
        : 'No embedded text detected yet. Upload a text/PDF document, paste notes, or connect Gemini Vision to read photographed documents and charts.';
      secC = combinedText.trim()
        ? `[Extracted] Document summary: ${combinedText.replace(/\s+/g, ' ').slice(0, 380)}${combinedText.length > 380 ? '…' : ''}`
        : 'Awaiting document content or live Gemini Vision connection.';
      secD = terms.length
        ? `Key clinical concepts identified (**${terms.slice(0, 6).join(', ')}**) have been cross-referenced against the **SA Paediatric STG & EML (Mar 2026)** and your uploaded reference library below.`
        : 'Connect Gemini Vision for full visual interpretation of photographed clinical pages, tables, charts, and diagrams.';
      secG += 'Verify all clinical thresholds and drug doses against the full primary SA Paediatric STG & EML section.';
    }

    return {
      mode: 'local',
      modality: effectiveCat,
      isUnsupportedImaging: isUnsupported,
      timestamp: new Date().toISOString(),
      sections: { A: secA, B: secB, C: secC, D: secD, E: '', F: '', G: secG, H: '' },
      kb: kbRes
    };
  }

  // ============================================================================
  // MAIN ANALYZE PIPELINE
  // ============================================================================
  async function analyze() {
    state.errorMsg = '';
    const extractedTexts = state.files.map(f => f.extractedText || '').filter(Boolean).join('\n\n');
    const combinedText = [state.clinicalContext, state.pastedText, extractedTexts].filter(Boolean).join('\n\n').trim();

    if (!state.files.length && !combinedText) {
      state.errorMsg = 'Please snap a photo, upload an image/PDF, load a synthetic example, or enter clinical text first.';
      rerender();
      return;
    }

    const effectiveCat = state.category === 'auto'
      ? autoDetectCategory(combinedText, state.files.map(f => f.name))
      : state.category;

    const kbRes = window.SCANNER_KB ? window.SCANNER_KB.retrieve(combinedText || effectiveCat, effectiveCat) : { saStg: [], literature: [], conflicts: [], furtherLearning: { mcqs: [], cases: [], osces: [], drugs: [] }, promptContext: '' };

    // Check if live multimodal vision should run
    const canCallVision = hasLiveVision() && (state.files.length > 0 || combinedText.length > 0);
    if (canCallVision && !state.privacyConfirmed) {
      state.errorMsg = 'Please tick the De-Identification Privacy Confirmation checkbox (and redact any patient name/folder number with the Redaction Brush) before sending to the external Vision model.';
      rerender();
      return;
    }

    // If CT/MRI/Ultrasound is explicitly flagged, enforce safety guardrail immediately
    if (effectiveCat === 'cxr' && (state.modalitySubtype === 'ct_mri_us' || detectUnsupportedImaging(combinedText))) {
      state.result = buildLocalHonestAnalysis(effectiveCat, combinedText, kbRes);
      state.followUps = [];
      rerender();
      return;
    }

    if (!canCallVision) {
      state.result = buildLocalHonestAnalysis(effectiveCat, combinedText, kbRes);
      state.followUps = [];
      rerender();
      return;
    }

    // Live Multimodal Vision API Call (Gemini 3.5 Flash-Lite)
    state.analyzing = true;
    rerender();
    try {
      const parts = [];
      for (const f of state.files) {
        if (f.isPdf && f.pdfBase64) {
          parts.push({ inline_data: { mime_type: 'application/pdf', data: f.pdfBase64 } });
        } else if (f.editedDataUrl) {
          const b64 = f.editedDataUrl.split(',')[1];
          parts.push({ inline_data: { mime_type: 'image/jpeg', data: b64 } });
        }
      }

      const systemPrompt = [
        'You are the Multimodal Clinical Image Analysis Scanner inside Mayat Study Hub (South African FCPaed Part II educational study platform).',
        'STRICT SAFETY & ACCURACY RULES:',
        '- This is strictly educational, never a confirmed medical diagnosis or substitute for professional clinical assessment.',
        '- Clearly label statements as [Directly Observed], [Extracted Value], [Calculated], [Possible Interpretation], [Uncertain / Limited], or [SA STG Cited].',
        '- NEVER invent findings, lab values, units, diagnoses, doses, or textbook page numbers.',
        '- PRIORITY 1 CLINICAL REFERENCE: South African Paediatric STG & EML (5th Ed, Mar 2026). If an international textbook conflicts with SA STG, explicitly highlight the conflict rather than silently merging.',
        '',
        buildModalityInstructions(effectiveCat),
        '',
        'REQUIRED OUTPUT STRUCTURE — Use EXACTLY these 8 headings (A. through H.):',
        'A. What was uploaded',
        'B. Extracted information',
        'C. Main findings',
        'D. Educational interpretation',
        'E. Relevant South African guidance',
        'F. Supporting literature',
        'G. Limitations and uncertainty',
        'H. Further learning',
        '',
        'INDEXED SA STG & UPLOADED LIBRARY CONTEXT:',
        kbRes.promptContext || 'No indexed matches retrieved.',
        '',
        combinedText ? `USER CLINICAL CONTEXT / NOTES:\n${combinedText}` : ''
      ].join('\n');

      parts.push({ text: systemPrompt });

      const aiText = await callVisionApi([{ role: 'user', parts }]);

      // Parse structured JSON blocks if Vision returned blood gas or lab extractions
      if (effectiveCat === 'blood_gas') {
        const bgJson = extractJsonBlock(aiText, 'json_bg');
        if (bgJson && typeof bgJson === 'object') {
          state.bgValues = {};
          BLOOD_GAS_FIELDS.forEach(f => {
            if (bgJson[f.key] != null && String(bgJson[f.key]).trim() !== '') {
              state.bgValues[f.key] = String(bgJson[f.key]).trim();
            }
          });
          state.bgCalcResult = runBloodGasEngine(state.bgValues);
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
            flag: r.flag || computeLabFlag(r.value, r.refRange)
          })).filter(r => r.test);
        }
      }

      // Re-retrieve KB with the AI's extracted findings so links in E/F/H are ultra-relevant
      const enrichedKb = window.SCANNER_KB ? window.SCANNER_KB.retrieve(`${combinedText} ${aiText.slice(0, 700)}`, effectiveCat) : kbRes;
      const sections = parseSectionsAtoH(aiText);

      state.result = {
        mode: 'vision',
        model: MODEL_ID,
        modality: effectiveCat,
        isUnsupportedImaging: false,
        timestamp: new Date().toISOString(),
        rawAiText: aiText,
        sections,
        kb: enrichedKb
      };
      state.followUps = [];
    } catch (err) {
      state.errorMsg = String(err && err.message ? err.message : err);
    } finally {
      state.analyzing = false;
      rerender();
    }
  }

  // ============================================================================
  // INTERACTIVE FOLLOW-UP QUESTIONS (GROUNDED IN MATERIAL + SA KNOWLEDGE ENGINE)
  // ============================================================================
  async function askFollowUp(presetQ) {
    const q = String(presetQ != null ? presetQ : state.followUpInput).trim();
    if (!q || !state.result) return;
    state.followUpInput = '';
    state.followUps.push({ role: 'user', text: q });
    state.followUpBusy = true;
    rerender();

    const kb = window.SCANNER_KB ? window.SCANNER_KB.retrieve(`${q} ${state.result.sections.C || ''} ${state.result.sections.D || ''}`, state.result.modality) : { saStg: [], literature: [], conflicts: [], furtherLearning: { mcqs: [], cases: [] }, promptContext: '' };

    try {
      if (hasLiveVision() && state.privacyConfirmed) {
        const ctxPrompt = [
          'You are answering a follow-up educational question in Mayat Study Hub (SA Paediatric STG Priority 1).',
          'Stay strictly grounded in the prior analysis and the indexed SA STG / uploaded library context below. Never invent doses, diagnoses, or page numbers.',
          `PRIOR ANALYSIS SUMMARY:\n${state.result.sections.C || ''}\n${state.result.sections.D || ''}`,
          `INDEXED SA STG & LIBRARY:\n${kb.promptContext}`,
          `STUDENT QUESTION: ${q}`
        ].join('\n\n');
        const ans = await callVisionApi([{ role: 'user', parts: [{ text: ctxPrompt }] }]);
        state.followUps.push({ role: 'assistant', text: ans, kb });
      } else {
        // Honest grounded local follow-up response from SA STG & uploaded library
        const lines = [];
        if (/mcq|question|quiz/i.test(q)) {
          if (kb.furtherLearning.mcqs.length) {
            lines.push(`**Matched Practice MCQs from Your FCPaed (SA) Bank (${kb.furtherLearning.mcqs.length}):**`);
            kb.furtherLearning.mcqs.forEach((m, i) => lines.push(`${i + 1}. [${m.section}] ${m.stem}…`));
          } else {
            lines.push('No exact MCQ matched those keywords. Try opening the MCQ Bank or connecting Gemini Vision to draft topic-specific practice questions.');
          }
        } else if (/case/i.test(q)) {
          if (kb.furtherLearning.cases.length) {
            lines.push(`**Matched Clinical Cases in Mayat Study Hub:**`);
            kb.furtherLearning.cases.forEach((c, i) => lines.push(`${i + 1}. ${c.title} (${c.source})`));
          } else {
            lines.push('No exact case matched. Browse the Clinical Case Simulator tab for related paediatric cases.');
          }
        } else {
          if (kb.saStg.length) {
            lines.push(`**SA Paediatric STG & EML (Priority 1):**`);
            kb.saStg.slice(0, 2).forEach(s => lines.push(`• ${s.title}${s.pageRef ? ' (' + s.pageRef + ')' : ''}: ${s.snippet}`));
          }
          if (kb.literature.length) {
            lines.push(`**Uploaded Reference Library:**`);
            kb.literature.slice(0, 2).forEach(l => lines.push(`• [${l.source}] ${l.title}: ${l.snippet}`));
          }
          if (kb.conflicts.length) {
            lines.push(`**SA Guidance vs International Textbook Note:** ${kb.conflicts[0].saRule}`);
          }
          if (!lines.length) {
            lines.push('No exact local reference matched that question. Connect Gemini Vision (Free Tier) for conversational multimodal explanations grounded in your uploaded material.');
          }
        }
        state.followUps.push({ role: 'assistant', text: lines.join('\n'), kb });
      }
    } catch (err) {
      state.followUps.push({ role: 'assistant', text: `Could not complete follow-up: ${err.message || err}` });
    } finally {
      state.followUpBusy = false;
      rerender();
    }
  }

  // ============================================================================
  // FILE INGESTION (CAMERA / GALLERY / MULTI-PAGE PDF)
  // ============================================================================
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
        name: file.name,
        mime: file.type || (isPdf ? 'application/pdf' : 'image/jpeg'),
        isPdf: isPdf || isText,
        rawDataUrl: '',
        editedDataUrl: '',
        pdfBase64: '',
        extractedText: '',
        rotation: 0,
        brightness: 100,
        contrast: 100,
        grayscale: false,
        cropPreset: 'full',
        redactions: []
      };

      const done = () => {
        state.files.push(entry);
        state.activeFileIdx = state.files.length - 1;
        pending--;
        if (pending === 0) rerender();
      };

      if (isText) {
        const r = new FileReader();
        r.onload = () => { entry.extractedText = String(r.result || '').slice(0, 25000); done(); };
        r.readAsText(file);
      } else if (isPdf) {
        const r = new FileReader();
        r.onload = () => {
          const buf = new Uint8Array(r.result);
          if (window.SCANNER_KB) entry.extractedText = window.SCANNER_KB.extractTextFromPdfBytes(buf);
          // Encode base64 for native Gemini PDF multimodal reading (cap at 6 MB for browser memory)
          if (buf.length <= 6 * 1024 * 1024) {
            let bin = '';
            const chunk = 0x8000;
            for (let i = 0; i < buf.length; i += chunk) {
              bin += String.fromCharCode.apply(null, buf.subarray(i, i + chunk));
            }
            entry.pdfBase64 = btoa(bin);
          }
          done();
        };
        r.readAsArrayBuffer(file);
      } else {
        const r = new FileReader();
        r.onload = () => {
          entry.rawDataUrl = String(r.result || '');
          entry.editedDataUrl = entry.rawDataUrl;
          renderEditedCanvas(entry, done);
        };
        r.readAsDataURL(file);
      }
    });
  }

  function handleKbFileUpload(fileList) {
    if (!fileList || !fileList.length) return;
    const file = fileList[0];
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
    state.kbTitle = file.name.replace(/\.[^.]+$/, '');
    if (isPdf) {
      const r = new FileReader();
      r.onload = () => {
        const txt = window.SCANNER_KB ? window.SCANNER_KB.extractTextFromPdfBytes(new Uint8Array(r.result)) : '';
        state.kbText = txt;
        state.kbMsg = txt
          ? `Extracted ${txt.length.toLocaleString()} characters from ${file.name}. Review and click "Index into Reference Library".`
          : `Could not extract embedded text from ${file.name} (likely a scanned PDF). Paste key notes/chapters below to index it.`;
        rerender();
      };
      r.readAsArrayBuffer(file);
    } else {
      const r = new FileReader();
      r.onload = () => {
        state.kbText = String(r.result || '').slice(0, 60000);
        state.kbMsg = `Loaded ${state.kbText.length.toLocaleString()} characters from ${file.name}. Click "Index into Reference Library".`;
        rerender();
      };
      r.readAsText(file);
    }
  }

  function openInBloodGasInterpreter() {
    if (!window.BLOOD_GAS_MODULE) return;
    window.BLOOD_GAS_MODULE.clearForm();
    window.BLOOD_GAS_MODULE.setField('sampleType', state.bgSampleType || 'arterial');
    window.BLOOD_GAS_MODULE.setField('altitude', state.bgAltitude || 'highveld');
    window.BLOOD_GAS_MODULE.setField('fio2', state.bgFio2 || '21');
    BLOOD_GAS_FIELDS.forEach(f => {
      if (state.bgValues[f.key]) window.BLOOD_GAS_MODULE.setField(f.key, state.bgValues[f.key]);
    });
    window.BLOOD_GAS_MODULE.setTab('analyser');
    if (window.HUB && typeof window.HUB.navigate === 'function') window.HUB.navigate('blood-gas');
  }

  // ============================================================================
  // RENDERING HELPERS
  // ============================================================================
  function formatProse(text) {
    return esc(text || '')
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>')
      .replace(/\[(Directly Observed|Extracted Value|Calculated|Possible Interpretation|Uncertain \/ Limited|SA STG Cited)\]/g, (_, badge) => {
        const cls = badge === 'SA STG Cited' ? 'bg-teal-100 text-teal-800 border-teal-200'
          : badge === 'Directly Observed' || badge === 'Extracted Value' ? 'bg-sky-100 text-sky-800 border-sky-200'
          : badge === 'Calculated' ? 'bg-indigo-100 text-indigo-800 border-indigo-200'
          : badge === 'Uncertain / Limited' ? 'bg-rose-100 text-rose-800 border-rose-200'
          : 'bg-amber-100 text-amber-800 border-amber-200';
        return `<span class="inline-block px-1.5 py-0.5 rounded border text-[10px] font-bold uppercase tracking-wide ${cls}">${badge}</span>`;
      })
      .replace(/\n/g, '<br/>');
  }

  function renderResultPanel() {
    const res = state.result;
    if (!res) {
      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 text-center space-y-3 shadow-sm">
          <div class="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto">
            <i data-lucide="scan-line" class="w-6 h-6"></i>
          </div>
          <h3 class="text-base font-extrabold text-slate-900">Ready for Multimodal Clinical Analysis</h3>
          <p class="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
            Snap a photo or upload an X-ray, ECG, blood gas, lab report, or clinical document on the left — or try one of the <strong>de-identified synthetic examples</strong> below to test every modality immediately.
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

    const kb = res.kb || { saStg: [], literature: [], conflicts: [], furtherLearning: { mcqs: [], cases: [], osces: [], drugs: [] } };
    const isBg = res.modality === 'blood_gas';
    const isLab = ['fbc', 'ue', 'lft', 'inflammatory', 'other_lab'].includes(res.modality);

    return `
      <div class="space-y-4">
        <!-- Mode & Educational Guardrail Banner -->
        <div class="rounded-2xl border px-4 py-3 flex flex-wrap items-center justify-between gap-2 ${res.mode === 'vision' ? 'bg-teal-50 border-teal-200 text-teal-900' : 'bg-amber-50 border-amber-200 text-amber-900'}">
          <div class="text-xs font-semibold">
            ${res.mode === 'vision'
              ? `Live Multimodal Vision (${esc(res.model)}) + SA Paediatric STG Engine • Educational study aid only (not a confirmed diagnosis).`
              : `Offline / Local Guided Mode • SA STG & Calculator Engine active. Connect free Gemini Vision above for automated pixel/waveform reading.`}
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-white/80 border border-current/20">
            ${esc((CATEGORIES.find(c => c.id === res.modality) || {}).short || res.modality)}
          </span>
        </div>

        ${isBg ? `
          <!-- Interactive Blood Gas Confirmation & Handoff Card -->
          <div class="bg-white rounded-2xl border border-cyan-200 shadow-sm p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 class="text-xs font-extrabold uppercase tracking-wider text-cyan-900">Confirm Extracted Blood Gas Values (No Values Silently Inferred)</h4>
                <p class="text-[11px] text-slate-500">Verify or edit values below, then run the verified SA Highveld Blood Gas Engine.</p>
              </div>
              <div class="flex flex-wrap gap-2">
                <button type="button" onclick="SCANNER_MODULE.rerunBloodGas()" class="px-3 py-1.5 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white text-xs font-bold">Re-Run Blood Gas Engine</button>
                <button type="button" onclick="SCANNER_MODULE.openInBloodGas()" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">Open in Blood Gas Interpreter &rarr;</button>
              </div>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
              ${BLOOD_GAS_FIELDS.map(f => `
                <label class="block bg-slate-50 rounded-lg border border-slate-200 p-2">
                  <span class="block text-[10px] font-bold text-slate-600">${esc(f.label)} ${f.unit ? `<span class="text-slate-400">(${esc(f.unit)})</span>` : ''}</span>
                  <input type="text" value="${esc(state.bgValues[f.key] || '')}" placeholder="${esc(f.placeholder)}"
                    onchange="SCANNER_MODULE.setBgValue('${f.key}', this.value)"
                    class="mt-1 w-full bg-white rounded border border-slate-300 px-2 py-1 text-xs font-mono text-slate-900" />
                </label>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${isLab && state.labRows.length ? `
          <!-- Structured Lab Table -->
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-4 py-2.5 bg-slate-900 text-white flex items-center justify-between">
              <span class="text-xs font-extrabold uppercase tracking-wider">Extracted Laboratory Table (Paediatric Ref Guardrail Active)</span>
              <span class="text-[10px] text-teal-300">${state.labRows.length} parameters</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-xs text-left">
                <thead class="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th class="px-3 py-2 font-bold">Test</th>
                    <th class="px-3 py-2 font-bold">Result</th>
                    <th class="px-3 py-2 font-bold">Unit</th>
                    <th class="px-3 py-2 font-bold">Supplied Ref</th>
                    <th class="px-3 py-2 font-bold">Flag</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${state.labRows.map(r => {
                    const fCls = r.flag === 'HIGH' ? 'bg-rose-100 text-rose-800'
                      : r.flag === 'LOW' ? 'bg-sky-100 text-sky-800'
                      : r.flag === 'Within Supplied Ref' ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-600';
                    return `
                      <tr>
                        <td class="px-3 py-2 font-bold text-slate-900">${esc(r.test)}</td>
                        <td class="px-3 py-2 font-mono font-bold">${esc(r.value)}</td>
                        <td class="px-3 py-2 text-slate-600">${esc(r.unit || '—')}</td>
                        <td class="px-3 py-2 font-mono text-slate-600">${esc(r.refRange || 'Not supplied')}</td>
                        <td class="px-3 py-2"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${fCls}">${esc(r.flag)}</span></td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}

        <!-- 8-SECTION CONSISTENT ANALYSIS OUTPUT (A THROUGH H) -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
          ${[
            ['A', 'What was uploaded', res.sections.A],
            ['B', 'Extracted information', res.sections.B],
            ['C', 'Main findings', res.sections.C],
            ['D', 'Educational interpretation', res.sections.D]
          ].map(([letter, title, body]) => `
            <div class="p-4 sm:p-5 space-y-1.5">
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-lg bg-teal-700 text-white text-xs font-extrabold flex items-center justify-center shrink-0">${letter}</span>
                <h4 class="text-sm font-extrabold text-slate-900">${title}</h4>
              </div>
              <div class="text-xs sm:text-sm text-slate-700 leading-relaxed pl-8">${formatProse(body || 'See structured section above.')}</div>
            </div>
          `).join('')}

          <!-- E. Relevant South African Guidance (Priority 1) -->
          <div class="p-4 sm:p-5 space-y-2 bg-teal-50/40">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-teal-800 text-white text-xs font-extrabold flex items-center justify-center shrink-0">E</span>
              <h4 class="text-sm font-extrabold text-teal-950">Relevant South African Guidance (SA Paediatric STG &amp; EML — Priority 1)</h4>
            </div>
            <div class="pl-8 space-y-2">
              ${res.sections.E ? `<div class="text-xs sm:text-sm text-slate-700 leading-relaxed">${formatProse(res.sections.E)}</div>` : ''}
              ${kb.saStg.length ? kb.saStg.map(s => `
                <div class="bg-white rounded-xl border border-teal-200 p-3 flex flex-wrap items-start justify-between gap-2">
                  <div class="space-y-0.5 flex-1 min-w-[200px]">
                    <div class="text-xs font-extrabold text-teal-900">${esc(s.title)} ${s.pageRef ? `<span class="text-teal-600 font-semibold">(${esc(s.pageRef)})</span>` : ''}</div>
                    <div class="text-[11px] text-slate-600">${esc(s.snippet)}</div>
                    <div class="text-[10px] font-semibold text-slate-400">${esc(s.source)}</div>
                  </div>
                  <button type="button" onclick="${s.action}" class="px-2.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-bold shrink-0">Open STG &rarr;</button>
                </div>
              `).join('') : `<div class="text-xs text-slate-600 italic">No exact SA STG section auto-matched these keywords (disclosed transparently — open the SA Paediatric STG &amp; EML tab to search manually).</div>`}
              ${kb.conflicts.length ? kb.conflicts.map(c => `
                <div class="bg-amber-50 border border-amber-300 rounded-xl p-3 text-xs space-y-1">
                  <div class="font-extrabold text-amber-900">SA Guidance vs International Textbook Divergence: ${esc(c.topic)}</div>
                  <div class="text-amber-950"><strong>SA STG Priority:</strong> ${esc(c.saRule)}</div>
                  <div class="text-amber-800"><strong>International Textbook Difference:</strong> ${esc(c.intlDiff)}</div>
                </div>
              `).join('') : ''}
            </div>
          </div>

          <!-- F. Supporting Literature -->
          <div class="p-4 sm:p-5 space-y-2">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-indigo-700 text-white text-xs font-extrabold flex items-center justify-center shrink-0">F</span>
              <h4 class="text-sm font-extrabold text-slate-900">Supporting Literature (Uploaded Textbooks, ECG, Imaging &amp; Compendia)</h4>
            </div>
            <div class="pl-8 space-y-2">
              ${res.sections.F ? `<div class="text-xs sm:text-sm text-slate-700 leading-relaxed">${formatProse(res.sections.F)}</div>` : ''}
              ${kb.literature.length ? kb.literature.map(l => `
                <div class="bg-slate-50 rounded-xl border border-slate-200 p-3 flex flex-wrap items-start justify-between gap-2">
                  <div class="space-y-0.5 flex-1 min-w-[200px]">
                    <div class="text-xs font-bold text-slate-900">${esc(l.title)}</div>
                    <div class="text-[11px] text-slate-600">${esc(l.snippet)}</div>
                    <div class="text-[10px] font-semibold text-indigo-700">${esc(l.source)}${l.sectionRef ? ` • ${esc(l.sectionRef)}` : ''}</div>
                  </div>
                  <button type="button" onclick="${l.action}" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-indigo-50 border border-slate-300 text-indigo-800 text-[11px] font-bold shrink-0">Open Source &rarr;</button>
                </div>
              `).join('') : `<div class="text-xs text-slate-500 italic">No specific uploaded chapter matched; upload additional guides in the Resource Library tab to enrich retrieval.</div>`}
            </div>
          </div>

          <!-- G. Limitations and Uncertainty -->
          <div class="p-4 sm:p-5 space-y-1.5 bg-rose-50/30">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-rose-700 text-white text-xs font-extrabold flex items-center justify-center shrink-0">G</span>
              <h4 class="text-sm font-extrabold text-rose-950">Limitations and Uncertainty</h4>
            </div>
            <div class="text-xs sm:text-sm text-slate-700 leading-relaxed pl-8">${formatProse(res.sections.G || 'Educational aid only; image quality, missing clinical context, and unverified intervals limit certainty.')}</div>
          </div>

          <!-- H. Further Learning (Deep Hub Integration) -->
          <div class="p-4 sm:p-5 space-y-3">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center shrink-0">H</span>
              <h4 class="text-sm font-extrabold text-slate-900">Further Learning &amp; Connected Hub Workbenches</h4>
            </div>
            <div class="pl-8 space-y-2.5">
              ${res.sections.H ? `<div class="text-xs text-slate-700 leading-relaxed">${formatProse(res.sections.H)}</div>` : ''}
              <div class="flex flex-wrap gap-2">
                <button type="button" onclick="HUB.navigate('blood-gas')" class="px-2.5 py-1.5 rounded-lg bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 text-cyan-900 text-xs font-bold">Blood Gas Interpreter</button>
                <button type="button" onclick="HUB.navigate('dosing-calculator')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-bold">Dosing Formulary</button>
                <button type="button" onclick="HUB.navigate('apls')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-900 text-xs font-bold">APLS 7e Charts</button>
                <button type="button" onclick="HUB.navigate('fluids-dka')" class="px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 text-xs font-bold">Fluids &amp; DKA Engine</button>
                <button type="button" onclick="HUB.navigate('neonatal-workbench')" class="px-2.5 py-1.5 rounded-lg bg-violet-50 hover:bg-violet-100 border border-violet-200 text-violet-900 text-xs font-bold">Neonatology Workbench</button>
                <button type="button" onclick="HUB.navigate('ecg')" class="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold">ECG Mastery</button>
                <button type="button" onclick="HUB.navigate('neonatal-imaging')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-xs font-bold">Imaging &amp; Radiology</button>
                <button type="button" onclick="HUB.navigate('stg-eml')" class="px-2.5 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 text-xs font-bold">SA STG &amp; EML</button>
              </div>
              ${kb.furtherLearning.mcqs.length ? `
                <div class="pt-1 space-y-1">
                  <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Related Practice MCQs</div>
                  ${kb.furtherLearning.mcqs.slice(0, 3).map(m => `
                    <button type="button" onclick="HUB.practiceSpecialty('${esc(m.specialtyId)}')" class="w-full text-left px-3 py-2 rounded-lg bg-slate-50 hover:bg-teal-50 border border-slate-200 text-xs text-slate-800 transition">
                      <span class="font-bold text-teal-800">${esc(m.section)}:</span> ${esc(m.stem)}…
                    </button>
                  `).join('')}
                </div>
              ` : ''}
              ${kb.furtherLearning.cases.length ? `
                <div class="pt-1 flex flex-wrap gap-2">
                  ${kb.furtherLearning.cases.map(c => `
                    <button type="button" onclick="HUB.openLinkedCase('${esc(c.id)}')" class="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-900 text-xs font-semibold">Case: ${esc(c.title)}</button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        </div>

        <!-- 9. INTERACTIVE FOLLOW-UP QUESTIONS -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="text-sm font-extrabold text-slate-900">Ask Follow-Up Educational Questions</h4>
            <span class="text-[10px] font-bold uppercase text-teal-700">Grounded in SA STG + Library</span>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${[
              'Explain this finding in simpler terms',
              'Why is this finding important?',
              'Which South African guideline discusses this condition?',
              'Show me the relevant section in my uploaded textbook',
              'Give me a related practice case',
              'Create MCQs based on this topic'
            ].map(chip => `
              <button type="button" onclick="SCANNER_MODULE.askFollowUp('${esc(chip)}')" class="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-teal-100 hover:text-teal-900 text-[11px] font-semibold text-slate-700 transition">${esc(chip)}</button>
            `).join('')}
          </div>
          ${state.followUps.length ? `
            <div class="space-y-2.5 max-h-96 overflow-y-auto pr-1">
              ${state.followUps.map(m => `
                <div class="rounded-xl p-3 text-xs leading-relaxed ${m.role === 'user' ? 'bg-slate-900 text-white ml-8' : 'bg-slate-50 border border-slate-200 text-slate-800 mr-4'}">
                  <div class="text-[10px] font-extrabold uppercase opacity-70 mb-1">${m.role === 'user' ? 'You' : 'Grounded Educational Tutor'}</div>
                  <div>${formatProse(m.text)}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}
          <div class="flex gap-2">
            <input type="text" id="scannerFollowUpInput" value="${esc(state.followUpInput)}"
              oninput="SCANNER_MODULE.setFollowUpInput(this.value)"
              onkeydown="if(event.key==='Enter'){SCANNER_MODULE.askFollowUp();}"
              placeholder="Ask e.g. 'Explain the blood gas step by step' or 'What does this ECG interval mean?'"
              class="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-teal-600" />
            <button type="button" onclick="SCANNER_MODULE.askFollowUp()" ${state.followUpBusy ? 'disabled' : ''} class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white text-xs font-bold shrink-0">
              ${state.followUpBusy ? 'Thinking…' : 'Ask'}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderLibraryTab() {
    const stats = window.SCANNER_KB ? window.SCANNER_KB.getIndexedLibraryStats() : {};
    const userRes = window.SCANNER_KB ? window.SCANNER_KB.listUserResources() : [];
    return `
      <div class="space-y-5">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          ${[
            ['SA STG & EML Sections', stats.stgSections || 0, 'Priority 1 Reference'],
            ['Uploaded Study Compendia', stats.studyNotes || 0, 'SA Paediatric Notes'],
            ['ECG & Radiology Modules', (stats.ecgModules || 0) + (stats.neonatalImagingMods || 0), 'Imaging & ECG Guides'],
            ['Your Added Resources', stats.userResources || 0, `${stats.userChunks || 0} indexed sections`]
          ].map(([label, val, sub]) => `
            <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <div class="text-[11px] font-bold text-slate-500">${label}</div>
              <div class="text-2xl font-extrabold text-teal-800 mt-0.5">${val}</div>
              <div class="text-[10px] text-slate-400 mt-0.5">${sub}</div>
            </div>
          `).join('')}
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
          <div>
            <h3 class="text-sm font-extrabold text-slate-900">Upload New Resource to Shared Knowledge Base</h3>
            <p class="text-xs text-slate-500 mt-0.5">Workflow: Upload resource &rarr; Extract content &rarr; Index &rarr; Categorise &rarr; Make searchable &rarr; Retrieve automatically during every scan.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input type="text" value="${esc(state.kbTitle)}" oninput="SCANNER_MODULE.setKbField('kbTitle', this.value)" placeholder="Resource title (e.g. Wits PICU Protocol)" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />
            <select onchange="SCANNER_MODULE.setKbField('kbCategory', this.value)" class="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white">
              ${['Clinical Guide / Compendium', 'South African Guideline', 'ECG Reference', 'Radiology & Imaging Guide', 'Neonatal Reference', 'Emergency Medicine Guide'].map(c => `<option ${state.kbCategory === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
            <input type="text" value="${esc(state.kbEdition)}" oninput="SCANNER_MODULE.setKbField('kbEdition', this.value)" placeholder="Edition / Year (e.g. 2026 Ed)" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <label class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-bold text-slate-800 cursor-pointer">
              Choose .TXT / .MD / .PDF File
              <input type="file" accept=".txt,.md,.pdf,text/plain,application/pdf" class="hidden" onchange="SCANNER_MODULE.handleKbFile(this.files)" />
            </label>
            <span class="text-[11px] text-slate-500">Original filename &amp; edition metadata are preserved; no page numbers are invented.</span>
          </div>
          <textarea rows="5" oninput="SCANNER_MODULE.setKbField('kbText', this.value)" placeholder="Or paste clinical guide excerpts / study notes here to index into your personal reference engine…" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono">${esc(state.kbText)}</textarea>
          ${state.kbMsg ? `<div class="text-xs text-teal-800 bg-teal-50 border border-teal-200 rounded-xl px-3 py-2">${esc(state.kbMsg)}</div>` : ''}
          <button type="button" onclick="SCANNER_MODULE.indexKbResource()" class="px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold">Index into Reference Library</button>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
          <h3 class="text-sm font-extrabold text-slate-900">Your Indexed Custom Resources (${userRes.length})</h3>
          ${userRes.length ? userRes.map(r => `
            <div class="rounded-xl border border-slate-200 p-3 flex items-center justify-between gap-3">
              <div>
                <div class="text-xs font-bold text-slate-900">${esc(r.title)} <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-teal-50 text-teal-800">${esc(r.category)}</span></div>
                <div class="text-[11px] text-slate-500">${esc(r.filename)} • ${esc(r.edition)} • ${r.chunks.length} indexed chunks • ${r.charCount.toLocaleString()} chars</div>
              </div>
              <button type="button" onclick="SCANNER_MODULE.removeKbResource('${esc(r.id)}')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold">Remove</button>
            </div>
          `).join('') : '<div class="text-xs text-slate-500">No custom resources added yet. All built-in SA STG, Nelson 7e, ECG, Radiology, APLS, and Compendium datasets are already indexed automatically.</div>'}
        </div>
      </div>
    `;
  }

  function renderArchitectureTab() {
    return `
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <h3 class="text-base font-extrabold text-slate-900">AI Vision Architecture, Privacy &amp; Zero-Cost GitHub Pages Hosting</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-1.5">
            <div class="text-xs font-extrabold text-emerald-900 uppercase">Runs 100% Locally in Browser ($0 / Offline)</div>
            <ul class="list-disc pl-4 space-y-1 text-xs">
              <li>Camera snap, gallery &amp; multi-page PDF upload</li>
              <li>Crop, rotate, clarity filters &amp; <strong>Privacy Redaction Brush</strong></li>
              <li>Verified SA Highveld Blood Gas calculation engine</li>
              <li>Structured lab table flagger &amp; paediatric reference guardrails</li>
              <li>South African Clinical Knowledge Engine (SA STG &amp; EML + Uploaded Library + Custom Resource Indexer)</li>
            </ul>
          </div>
          <div class="rounded-xl border border-sky-200 bg-sky-50/50 p-4 space-y-1.5">
            <div class="text-xs font-extrabold text-sky-900 uppercase">Requires Multimodal Vision Model (Not OCR)</div>
            <ul class="list-disc pl-4 space-y-1 text-xs">
              <li>Reading Chest X-ray findings &amp; radiological patterns</li>
              <li>Measuring ECG waveforms, rhythms &amp; intervals from photos</li>
              <li>Reading photographed/handwritten clinical slips, charts &amp; scanned PDFs</li>
              <li><strong>Why not Tesseract.js?</strong> Tesseract is plain text OCR only — it cannot interpret radiographs or ECG waveforms.</li>
              <li><strong>Why not Claude Free?</strong> Consumer Claude accounts have no supported API (bypassing them violates ToS), and Anthropic's official API has no free tier.</li>
            </ul>
          </div>
        </div>
        <div class="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs">
          <div class="font-extrabold text-slate-900">Recommended Free-Tier Setup (Zero Hardcoded Keys)</div>
          <p><strong>Option 1 (Fastest — $0):</strong> Get a free <strong>Google AI Studio Gemini API key</strong> (<code>gemini-3.5-flash-lite</code> free tier, no credit card) and paste it into the connection bar in the Scanner tab. It is stored strictly in browser RAM (cleared on tab close) and never committed to GitHub.</p>
          <p><strong>Option 2 (Best for Mobile — $0):</strong> Deploy the included <code>proxy/cloudflare-worker.js</code> to Cloudflare Workers (100,000 requests/day free), store your Gemini key as a Cloudflare Secret, and paste your Worker URL into the Proxy field once.</p>
        </div>
      </div>
    `;
  }

  function renderInner() {
    const activeFile = state.files[state.activeFileIdx] || null;
    const visionReady = hasLiveVision();

    return `
      <div class="space-y-5 fade-in">
        <!-- Header Hero -->
        <div class="rounded-3xl bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white p-5 sm:p-6 shadow-lg border border-teal-800/60">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-1">
              <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/30 text-[10px] font-extrabold uppercase tracking-wider text-teal-200">
                <span>Multimodal Clinical Scanner</span><span>•</span><span>SA Paediatric STG Priority 1</span>
              </div>
              <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Snap, Upload &amp; Analyze</h2>
              <p class="text-xs text-teal-100/90 max-w-2xl">
                Photograph or upload clinical documents, Chest X-rays, ECGs, blood gases, or lab panels for structured A–H educational analysis linked to the SA Paediatric STG &amp; EML and your uploaded reference library.
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 shrink-0">
              ${[
                ['scanner', '1. Snap & Analyze'],
                ['library', '2. Reference Library'],
                ['architecture', '3. Vision Setup & Privacy']
              ].map(([id, label]) => `
                <button type="button" onclick="SCANNER_MODULE.setTab('${id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${state.tab === id ? 'bg-white text-slate-900 shadow' : 'bg-white/10 text-teal-100 hover:bg-white/20'}">${label}</button>
              `).join('')}
            </div>
          </div>
        </div>

        ${state.tab === 'library' ? renderLibraryTab() : state.tab === 'architecture' ? renderArchitectureTab() : `
          <!-- Vision Connection Bar (Zero Hardcoded Keys) -->
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full ${visionReady ? 'bg-emerald-500' : 'bg-amber-400'}"></span>
                <span class="text-xs font-extrabold text-slate-900">
                  ${visionReady ? 'Live Multimodal Vision Connected (Gemini 3.5 Flash-Lite)' : 'Offline / Local Mode — Connect Free Gemini Vision for Pixel-Level X-Ray & ECG Reading'}
                </span>
              </div>
              <button type="button" onclick="SCANNER_MODULE.setTab('architecture')" class="text-[11px] font-bold text-teal-700 hover:underline">How Free Vision Works &rarr;</button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <div class="flex gap-2">
                <input type="password" id="scannerApiKeyInput" value="${esc(apiKeyMemory)}" placeholder="Paste free Google AI Studio Gemini API Key (RAM only — never saved)"
                  onchange="SCANNER_MODULE.setApiKey(this.value)"
                  class="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs" />
                <button type="button" onclick="SCANNER_MODULE.setApiKey(document.getElementById('scannerApiKeyInput').value)" class="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-teal-800 text-white text-xs font-bold shrink-0">Connect</button>
              </div>
              <div class="flex gap-2">
                <input type="url" id="scannerProxyInput" value="${esc(state.proxyUrl)}" placeholder="Or paste optional Cloudflare Worker Proxy URL (https://…workers.dev)"
                  onchange="SCANNER_MODULE.setProxyUrl(this.value)"
                  class="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs" />
                ${state.proxyUrl ? `<button type="button" onclick="SCANNER_MODULE.setProxyUrl('')" class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-700 text-xs font-bold">Clear</button>` : ''}
              </div>
            </div>
          </div>

          <!-- Main Side-by-Side Split Layout (Capture/Viewer Left | A-H Analysis Right) -->
          <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <!-- LEFT COLUMN: Capture, Image Prep Studio & Submission -->
            <div class="xl:col-span-5 space-y-4">
              <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3.5">
                <div class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Step 1 — Capture or Upload Material</div>
                <div class="grid grid-cols-3 gap-2">
                  <label class="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white cursor-pointer text-center shadow-sm transition">
                    <i data-lucide="camera" class="w-5 h-5"></i>
                    <span class="text-[11px] font-extrabold">Snap Photo</span>
                    <input type="file" accept="image/*" capture="environment" class="hidden" onchange="SCANNER_MODULE.handleFiles(this.files)" />
                  </label>
                  <label class="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white cursor-pointer text-center shadow-sm transition">
                    <i data-lucide="images" class="w-5 h-5"></i>
                    <span class="text-[11px] font-extrabold">Gallery / Multi</span>
                    <input type="file" accept="image/*" multiple class="hidden" onchange="SCANNER_MODULE.handleFiles(this.files)" />
                  </label>
                  <label class="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white cursor-pointer text-center shadow-sm transition">
                    <i data-lucide="file-up" class="w-5 h-5"></i>
                    <span class="text-[11px] font-extrabold">PDF / Doc</span>
                    <input type="file" accept="application/pdf,.txt,.md,image/*" multiple class="hidden" onchange="SCANNER_MODULE.handleFiles(this.files)" />
                  </label>
                </div>

                ${state.files.length ? `
                  <!-- Uploaded Pages Strip -->
                  <div class="flex items-center gap-1.5 overflow-x-auto pb-1">
                    ${state.files.map((f, idx) => `
                      <div class="flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold shrink-0 ${idx === state.activeFileIdx ? 'bg-teal-50 border-teal-500 text-teal-900' : 'bg-slate-50 border-slate-200 text-slate-600'}">
                        <button type="button" onclick="SCANNER_MODULE.selectFile(${idx})">${idx + 1}. ${esc(f.name.slice(0, 18))}</button>
                        <button type="button" onclick="SCANNER_MODULE.removeFile(${idx})" class="text-rose-600 hover:text-rose-800 font-bold ml-1">&times;</button>
                      </div>
                    `).join('')}
                  </div>

                  <!-- Image Prep & Redaction Studio -->
                  ${activeFile && !activeFile.isPdf ? `
                    <div class="space-y-2">
                      <div class="relative rounded-xl overflow-hidden bg-slate-950 border border-slate-200 flex items-center justify-center min-h-[220px]">
                        <img id="scannerPrepImage" src="${activeFile.editedDataUrl}" alt="Uploaded clinical image"
                          class="max-h-80 w-auto object-contain select-none ${state.redactMode ? 'cursor-crosshair' : 'cursor-zoom-in'}"
                          onclick="${state.redactMode ? '' : 'SCANNER_MODULE.toggleLightbox(true)'}" />
                        ${state.redactMode ? `<div class="absolute top-2 left-2 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[10px] font-extrabold shadow">Redaction Brush ON — Paint over patient name / folder #</div>` : ''}
                      </div>
                      <div class="flex flex-wrap gap-1.5">
                        <button type="button" onclick="SCANNER_MODULE.rotate(-90)" class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold">↺ Rotate L</button>
                        <button type="button" onclick="SCANNER_MODULE.rotate(90)" class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold">↻ Rotate R</button>
                        <button type="button" onclick="SCANNER_MODULE.cycleCrop()" class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold">✂ Crop: ${esc(activeFile.cropPreset)}</button>
                        <button type="button" onclick="SCANNER_MODULE.toggleGrayscale()" class="px-2 py-1 rounded-lg ${activeFile.grayscale ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700'} text-[11px] font-bold">X-Ray Crisp</button>
                        <button type="button" onclick="SCANNER_MODULE.toggleRedact()" class="px-2 py-1 rounded-lg ${state.redactMode ? 'bg-rose-600 text-white' : 'bg-rose-50 text-rose-800 border border-rose-200'} text-[11px] font-bold">■ Redact PII</button>
                        <button type="button" onclick="SCANNER_MODULE.resetImageEdits()" class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-semibold">Reset</button>
                      </div>
                      <div class="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                        <label>Brightness (${activeFile.brightness}%)
                          <input type="range" min="60" max="160" value="${activeFile.brightness}" onchange="SCANNER_MODULE.setFilter('brightness', this.value)" class="w-full accent-teal-700" />
                        </label>
                        <label>Contrast (${activeFile.contrast}%)
                          <input type="range" min="60" max="200" value="${activeFile.contrast}" onchange="SCANNER_MODULE.setFilter('contrast', this.value)" class="w-full accent-teal-700" />
                        </label>
                      </div>
                    </div>
                  ` : activeFile ? `
                    <div class="rounded-xl bg-indigo-50 border border-indigo-200 p-3 text-xs text-indigo-900 space-y-1">
                      <div class="font-bold">Document Loaded: ${esc(activeFile.name)}</div>
                      <div class="text-[11px]">${activeFile.extractedText ? `Extracted ${activeFile.extractedText.length.toLocaleString()} text characters locally.` : 'Native PDF attached for multimodal Vision reading.'}</div>
                    </div>
                  ` : ''}
                ` : ''}

                <!-- Category Selector (All 10 Categories + Auto) -->
                <div class="space-y-1.5">
                  <label class="block text-xs font-extrabold uppercase tracking-wider text-slate-500">Step 2 — Clinical Material Category</label>
                  <select onchange="SCANNER_MODULE.setCategory(this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800">
                    ${CATEGORIES.map(c => `<option value="${c.id}" ${state.category === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
                  </select>
                </div>

                <!-- Optional Context / Pasted Text -->
                <div class="space-y-1.5">
                  <label class="block text-xs font-bold text-slate-600">De-Identified Clinical Context / Age / Notes (Optional)</label>
                  <textarea rows="3" oninput="SCANNER_MODULE.setField('clinicalContext', this.value)" placeholder="e.g. 14-month-old, 10 kg, tachypnoea, SpO2 89% — OR paste de-identified blood gas / lab values here…" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs">${esc(state.clinicalContext)}</textarea>
                </div>

                <!-- Privacy Confirmation Guardrail -->
                <label class="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <input type="checkbox" ${state.privacyConfirmed ? 'checked' : ''} onchange="SCANNER_MODULE.setPrivacy(this.checked)" class="mt-0.5 accent-teal-700" />
                  <span class="text-[11px] text-slate-700 leading-snug">
                    <strong>Privacy Check:</strong> I confirm this material is de-identified (no patient name, ID/folder number, or DOB visible; use <em>Redact PII</em> above if needed).
                  </span>
                </label>

                ${state.errorMsg ? `<div class="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800 font-semibold">${esc(state.errorMsg)}</div>` : ''}

                <div class="flex gap-2">
                  <button type="button" onclick="SCANNER_MODULE.analyze()" ${state.analyzing ? 'disabled' : ''} class="flex-1 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white text-xs font-extrabold shadow transition">
                    ${state.analyzing ? 'Analyzing with SA Clinical Engine…' : (visionReady ? 'Analyze with Gemini Vision + SA STG' : 'Analyze Locally (SA STG + Calculators)')}
                  </button>
                  <button type="button" onclick="SCANNER_MODULE.clearAll()" class="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">Clear</button>
                </div>
              </div>
            </div>

            <!-- RIGHT COLUMN: Structured A-H Educational Analysis -->
            <div class="xl:col-span-7">
              ${renderResultPanel()}
            </div>
          </div>
        `}

        ${state.lightboxOpen && activeFile && activeFile.editedDataUrl ? `
          <div class="fixed inset-0 z-[80] bg-slate-950/90 flex items-center justify-center p-4" onclick="SCANNER_MODULE.toggleLightbox(false)">
            <img src="${activeFile.editedDataUrl}" alt="Full clinical image" class="max-h-[92vh] max-w-[95vw] object-contain rounded-xl shadow-2xl" />
          </div>
        ` : ''}
      </div>
    `;
  }

  // ============================================================================
  // PUBLIC API
  // ============================================================================
  window.SCANNER_MODULE = {
    renderView() {
      return `<div id="scannerModuleRoot">${renderInner()}</div>`;
    },
    setTab(t) { state.tab = t; rerender(); },
    setCategory(c) { state.category = c; rerender(); },
    setField(k, v) { state[k] = v; },
    setPrivacy(v) { state.privacyConfirmed = !!v; state.errorMsg = ''; rerender(); },
    setApiKey(k) { apiKeyMemory = String(k || '').trim(); state.errorMsg = ''; rerender(); },
    setProxyUrl(u) {
      state.proxyUrl = String(u || '').trim();
      try { localStorage.setItem(PROXY_URL_KEY, state.proxyUrl); } catch (e) {}
      state.errorMsg = '';
      rerender();
    },
    handleFiles: handleFilesSelected,
    selectFile(idx) { state.activeFileIdx = idx; rerender(); },
    removeFile(idx) {
      state.files.splice(idx, 1);
      state.activeFileIdx = Math.max(0, state.files.length - 1);
      rerender();
    },
    rotate(deg) {
      const f = state.files[state.activeFileIdx];
      if (!f || f.isPdf) return;
      f.rotation = (f.rotation || 0) + deg;
      renderEditedCanvas(f, rerender);
    },
    cycleCrop() {
      const f = state.files[state.activeFileIdx];
      if (!f || f.isPdf) return;
      const order = ['full', 'center80', 'top', 'bottom'];
      f.cropPreset = order[(order.indexOf(f.cropPreset || 'full') + 1) % order.length];
      renderEditedCanvas(f, rerender);
    },
    toggleGrayscale() {
      const f = state.files[state.activeFileIdx];
      if (!f || f.isPdf) return;
      f.grayscale = !f.grayscale;
      renderEditedCanvas(f, rerender);
    },
    setFilter(key, val) {
      const f = state.files[state.activeFileIdx];
      if (!f || f.isPdf) return;
      f[key] = Number(val) || 100;
      renderEditedCanvas(f, rerender);
    },
    toggleRedact() { state.redactMode = !state.redactMode; rerender(); },
    resetImageEdits() {
      const f = state.files[state.activeFileIdx];
      if (!f || f.isPdf) return;
      f.rotation = 0; f.brightness = 100; f.contrast = 100; f.grayscale = false; f.cropPreset = 'full'; f.redactions = [];
      renderEditedCanvas(f, rerender);
    },
    toggleLightbox(open) { state.lightboxOpen = !!open; rerender(); },
    setBgValue(key, val) { state.bgValues[key] = String(val || '').trim(); },
    rerunBloodGas() {
      state.bgCalcResult = runBloodGasEngine(state.bgValues);
      if (state.result && state.result.modality === 'blood_gas') {
        const kb = state.result.kb;
        state.result = buildLocalHonestAnalysis('blood_gas', state.clinicalContext + '\n' + state.pastedText, kb);
      }
      rerender();
    },
    openInBloodGas: openInBloodGasInterpreter,
    analyze,
    setFollowUpInput(v) { state.followUpInput = v; },
    askFollowUp,
    loadSynthetic(key) {
      const ex = SYNTHETIC_EXAMPLES[key];
      if (!ex) return;
      state.files = [];
      state.category = ex.category;
      state.clinicalContext = ex.clinicalContext;
      state.pastedText = ex.rawText;
      state.bgValues = {};
      state.labRows = [];
      state.privacyConfirmed = true;
      state.errorMsg = '';
      analyze();
    },
    clearAll() {
      state.files = []; state.activeFileIdx = 0; state.clinicalContext = ''; state.pastedText = '';
      state.result = null; state.bgValues = {}; state.bgCalcResult = null; state.labRows = [];
      state.followUps = []; state.errorMsg = ''; state.redactMode = false;
      rerender();
    },
    // Resource Library UI methods
    setKbField(k, v) { state[k] = v; },
    handleKbFile: handleKbFileUpload,
    indexKbResource() {
      if (!window.SCANNER_KB) return;
      const res = window.SCANNER_KB.addUserResource({
        title: state.kbTitle,
        filename: (state.kbTitle || 'custom-guide').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.txt',
        category: state.kbCategory,
        edition: state.kbEdition,
        rawText: state.kbText
      });
      if (res.ok) {
        state.kbTitle = ''; state.kbEdition = ''; state.kbText = '';
        state.kbMsg = `Indexed "${res.resource.title}" (${res.resource.chunks.length} searchable chunks) into your Reference Library!`;
      } else {
        state.kbMsg = res.error;
      }
      rerender();
    },
    removeKbResource(id) {
      if (window.SCANNER_KB) window.SCANNER_KB.removeUserResource(id);
      rerender();
    },
    // Exposed helpers for automated testing & validation
    _test: {
      autoDetectCategory,
      detectUnsupportedImaging,
      parseBloodGasText,
      parseLabTableText,
      computeLabFlag,
      runBloodGasEngine,
      buildLocalHonestAnalysis,
      SYNTHETIC_EXAMPLES,
      CATEGORIES
    }
  };
})();
