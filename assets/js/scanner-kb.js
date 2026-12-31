/**
 * MAYAT STUDY HUB v23.0 — STRICT SOUTH AFRICAN CLINICAL KNOWLEDGE ENGINE (ALLOWED_REFERENCES LOCK)
 * Tier 1: SA Paediatric Hospital Level STG & EML (5th Ed, Jul 2026) — Primary Authority
 * Tier 2: Verified SA Paediatric Emergency / APLS 7e / CHBAH (Bara) PICU Protocols & Formulary
 * Tier 3: Verified Local Specialist Guidance (SA Compendia, KPC, ECG/Imaging, User Library)
 * Tier 4: Nelson Essentials of Pediatrics 7e (Pathophysiology / Differentials Only — Never Overrides SA STG)
 */
(function () {
  'use strict';

  const USER_KB_KEY = 'mayat_scanner_user_kb_v1';

  const STOP_WORDS = new Set([
    'the', 'and', 'for', 'with', 'from', 'that', 'this', 'are', 'was', 'were', 'has', 'have',
    'had', 'not', 'but', 'can', 'may', 'will', 'into', 'onto', 'over', 'under', 'also', 'when',
    'where', 'what', 'which', 'who', 'how', 'why', 'than', 'then', 'only', 'more', 'most', 'some',
    'such', 'each', 'both', 'been', 'being', 'does', 'did', 'should', 'could', 'would', 'about',
    'patient', 'child', 'children', 'paediatric', 'pediatric', 'clinical', 'normal', 'abnormal',
    'result', 'results', 'report', 'image', 'upload', 'uploaded', 'please', 'explain', 'analysis'
  ]);

  const CLINICAL_SYNONYMS = {
    cxr: ['chest x-ray', 'chest radiograph', 'pneumonia', 'effusion', 'pneumothorax', 'cardiomegaly', 'rds', 'tb'],
    ecg: ['electrocardiogram', 'arrhythmia', 'svt', 'qt', 'qtc', 'pr interval', 'axis', 'hyperkalaemia', 'bradycardia'],
    abg: ['blood gas', 'acidosis', 'alkalosis', 'anion gap', 'lactate', 'bicarbonate', 'dka', 'highveld'],
    vbg: ['blood gas', 'acidosis', 'alkalosis', 'anion gap', 'lactate', 'bicarbonate', 'dka'],
    hyperkalaemia: ['potassium', 'calcium gluconate', 'salbutamol', 'insulin', 'ecg', 'cardioprotection', 'cah', 'adrenal'],
    hyponatraemia: ['sodium', 'cah', 'adrenal', 'siadh', 'dehydration', 'hypertonic saline', 'seizure'],
    cah: ['congenital adrenal hyperplasia', 'adrenal crisis', 'hydrocortisone', 'salt-wasting', 'hyponatraemia', 'hyperkalaemia', 'neonate'],
    fbc: ['full blood count', 'anaemia', 'haemoglobin', 'platelets', 'neutropenia', 'mcv', 'iron'],
    ue: ['urea', 'creatinine', 'electrolytes', 'hyperkalaemia', 'hyponatraemia', 'aki', 'renal', 'dehydration'],
    lft: ['liver', 'transaminitis', 'bilirubin', 'jaundice', 'hepatitis', 'cholestasis', 'albumin', 'alp', 'ggt', 'alt', 'ast'],
    crp: ['inflammatory', 'sepsis', 'meningitis', 'infection', 'procalcitonin', 'pct', 'esr'],
    dka: ['diabetic ketoacidosis', 'ketoacidosis', 'hyperglycaemia', 'insulin', 'two-bag', 'potassium'],
    sam: ['severe acute malnutrition', 'kwashiorkor', 'marasmus', 'f-75', 'resomal', 'malnutrition']
  };

  // Verified SA STG vs Bara PICU / APLS 7e / International Textbook divergence watchpoints
  const SA_CONFLICT_RULES = [
    {
      re: /\b(sam|malnutrition|kwashiorkor|marasmus|f-?75|resomal)\b/i,
      topic: 'Severe Acute Malnutrition (SAM) Fluid Resuscitation',
      saRule: 'SA Paediatric STG (Sec 2.4.1): Avoid routine IV fluid boluses in SAM unless in true shock (15 mL/kg over 1 hour, monitor closely for overload); use ReSoMal and F-75 (100 mL/kg/day if severe +++ oedema).',
      intlDiff: 'General APLS / international non-SAM shock protocols use 10–20 mL/kg rapid crystalloid boluses, which can precipitate fatal heart failure in SAM.'
    },
    {
      re: /\b(dka|diabetic ketoacidosis|ketoacidosis)\b/i,
      topic: 'Paediatric DKA Fluid & Insulin Protocol',
      saRule: 'SA Paediatric STG (Sec 7.5.2.2) / SA Two-Bag Protocol: 0.05–0.1 U/kg/hr insulin after 1 hour of fluids (no IV insulin bolus), careful slow correction over 48 hours to prevent cerebral oedema.',
      intlDiff: 'Older international textbooks sometimes cite faster deficit replacement; SA guidance prioritises cerebral oedema prevention and Two-Bag titration.'
    },
    {
      re: /\b(abg|vbg|blood gas|pao2|oxygen|highveld|johannesburg)\b/i,
      topic: 'Highveld Altitude Reference Values (PaO₂ / SpO₂)',
      saRule: 'Johannesburg / Highveld (~1 753 m altitude, Patm ~622–630 mmHg): Normal resting PaO₂ is ~70–80 mmHg and normal PaCO₂ ~35 mmHg.',
      intlDiff: 'Sea-level US/UK textbooks (including Nelson) quote PaO₂ 80–100 mmHg as normal; applying sea-level cutoffs on the Highveld over-diagnoses hypoxaemia.'
    },
    {
      re: /\b(hyperkalaemia|potassium|calcium gluconate|adrenal|cah)\b/i,
      topic: 'Hyperkalaemia Cardioprotection & Neonatal Adrenal Crisis',
      saRule: 'SA Paediatric STG & CHBAH (Bara) PICU / APLS 7e: Immediate 12-lead ECG + IV Calcium Gluconate 10% (0.5 mL/kg slow IV, max 10 mL) for myocardial stabilisation if K⁺ ≥ 6.0 mmol/L or ECG changes; in neonatal salt-wasting CAH, IV Hydrocortisone + 0.9% NaCl resuscitation.',
      intlDiff: 'Verify exact local unit infusion dilutions (Calcium Gluconate 10% vs Calcium Chloride, Insulin/Dextrose vs nebulised Salbutamol) against SA STG & Bara PICU formulary.'
    },
    {
      re: /\b(status epilepticus|seizure|diazepam|midazolam|lorazepam|phenobarbitone|phenytoin)\b/i,
      topic: 'Status Epilepticus Escalation & Adolescent Caps',
      saRule: 'SA Paediatric STG: Phenobarbitone max 600 mg (STG) vs 1000 mg (Bara PICU / APLS 7e); Levetiracetam max 4500 mg (STG) vs 3000 mg (APLS 7e); APLS 7e uses IV Lorazepam/Midazolam first-line and PR Diazepam 0.5 mg/kg (max 20 mg) when no IV access.',
      intlDiff: 'Where STG, Bara PICU, and APLS 7e differ on agent order or adolescent caps, follow SA STG first and verify with senior/unit protocol.'
    },
    {
      re: /\b(hie|thompson|sarnat|hypoxic[ -]?ischaemic|encephalopathy|cooling|therapeutic hypothermia|asphyxia)\b/i,
      topic: 'South African Thompson Score for HIE (Not Sarnat)',
      saRule: 'South Africa uses the 9-sign Thompson Score (max 22: Tone, Consciousness, Fits, Posture, Moro, Grasp, Suck, Respiration, Fontanelle; 0 Normal, 1–10 Mild, 11–14 Moderate, 15–22 Severe). SA therapeutic hypothermia eligibility: Thompson ≥ 7 within 6 hours of life (≥ 36 wks), cool 33–34°C × 72 h, rewarm ≤ 0.5°C/hour over 6–8 hours to 36.5°C, maintain HGT 2.6–8 mmol/L.',
      intlDiff: 'US/UK guidelines often default to modified Sarnat staging; in South African practice always score and report the Thompson Score.'
    },
    {
      re: /\b(neonatal resus|neopuff|t-piece|pre-ductal|meconium|uvc|apgar|rule of 5|rule of three|naloxone|dopes|cdh)\b/i,
      topic: 'SA Neonatal Resuscitation Manual (SAPA / RCSA / USANA 6th Ed)',
      saRule: 'Delayed cord clamping 30–60 s (no milking); normothermia 36.5–37.5°C (VLBW < 1500 g plastic wrap without drying); Rule of 5 suction (mouth then nose, 5 cm, 5 s, ≤ 100 mmHg); Neopuff PIP 20–25 / PEEP 5 (21% term, 30–40% preterm) guided by right-hand pre-ductal SpO₂; Rule of Three 3:1 CPR (HR < 60 after 30 s effective PPV); ETT depth Wt+6 cm; Adrenaline 1:10 000 IV/UVC 0.1–0.3 mL/kg (ETT 1 mL/kg); 4.25% NaHCO₃ 2 mL/kg slow IV push prolonged arrest only (never ETT); Adult Naloxone 0.4 mg/mL (never Neonatal Narcan); SA ethics (> 600 g resus vs < 1000 g NICU ventilation cut-off).',
      intlDiff: 'Follow SAPA/RCSA SA Neonatal Resuscitation Manual drug dilutions (4.25% NaHCO₃, Adult Naloxone 0.4 mg/mL) and local SA resuscitation viability ethics.'
    }
  ];

  function tokenize(text) {
    const raw = String(text || '').toLowerCase().replace(/[^a-z0-9.\-+/\s]/g, ' ');
    const base = raw.split(/\s+/).filter(t => t.length >= 2 && !STOP_WORDS.has(t));
    const expanded = new Set(base);
    for (const tok of base) {
      if (CLINICAL_SYNONYMS[tok]) {
        CLINICAL_SYNONYMS[tok].forEach(s => {
          s.toLowerCase().split(/\s+/).forEach(w => { if (w.length >= 2) expanded.add(w); });
        });
      }
    }
    return Array.from(expanded);
  }

  function scoreText(blob, tokens, boostExact) {
    if (!blob || !tokens.length) return 0;
    const hay = String(blob).toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (hay.includes(t)) score += (t.length >= 5 ? 2 : 1);
    }
    if (boostExact && hay.includes(String(boostExact).toLowerCase())) score += 5;
    return score;
  }

  function loadUserResources() {
    try {
      const raw = localStorage.getItem(USER_KB_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveUserResources(list) {
    try {
      localStorage.setItem(USER_KB_KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  }

  function chunkText(text, maxChunkChars) {
    const size = maxChunkChars || 900;
    const clean = String(text || '').replace(/\r\n/g, '\n').trim();
    if (!clean) return [];
    const paras = clean.split(/\n{2,}/);
    const chunks = [];
    let cur = '';
    for (const p of paras) {
      if ((cur + '\n\n' + p).length > size && cur) {
        chunks.push(cur.trim());
        cur = p;
      } else {
        cur = cur ? cur + '\n\n' + p : p;
      }
    }
    if (cur.trim()) chunks.push(cur.trim());
    return chunks.map((body, idx) => ({
      sectionIdx: idx + 1,
      heading: (body.split('\n')[0] || `Section ${idx + 1}`).slice(0, 90),
      text: body
    }));
  }

  function extractTextFromPdfBytes(uint8) {
    try {
      const str = new TextDecoder('latin1').decode(uint8);
      const parts = [];
      const tjRe = /\(([^()\\]{3,240})\)\s*Tj/g;
      let m;
      while ((m = tjRe.exec(str)) !== null) {
        const cleaned = m[1].replace(/[^\x20-\x7E\n]/g, ' ').trim();
        if (cleaned.length >= 3 && /[a-zA-Z]{2,}/.test(cleaned)) parts.push(cleaned);
        if (parts.length > 1200) break;
      }
      const joined = parts.join(' ').replace(/\s{2,}/g, ' ').trim();
      return joined.length >= 40 ? joined : '';
    } catch (e) {
      return '';
    }
  }

  function addUserResource({ title, filename, category, edition, rawText }) {
    const cleanText = String(rawText || '').trim();
    if (!cleanText) return { ok: false, error: 'No extractable text found. For scanned PDFs, connect Gemini Vision or paste a text summary.' };
    const chunks = chunkText(cleanText, 900);
    const rec = {
      id: 'ukb-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      title: String(title || filename || 'Uploaded Clinical Resource').trim(),
      filename: String(filename || 'manual-entry.txt').trim(),
      category: String(category || 'Clinical Guide / Compendium').trim(),
      edition: String(edition || 'User-Uploaded Resource').trim(),
      addedAt: new Date().toISOString(),
      charCount: cleanText.length,
      chunks: chunks.slice(0, 80)
    };
    const list = loadUserResources();
    list.unshift(rec);
    const saved = saveUserResources(list);
    if (!saved) return { ok: false, error: 'Browser storage quota reached. Remove an older resource first.' };
    return { ok: true, resource: rec };
  }

  function removeUserResource(id) {
    const list = loadUserResources().filter(r => r.id !== id);
    saveUserResources(list);
    return list;
  }

  function getIndexedLibraryStats() {
    const stg = window.HUB_STG_EML || {};
    const db = window.HUB_DB || {};
    const cur = window.HUB_CURATED || {};
    const nel = window.HUB_NELSON_7E || {};
    const form = window.HUB_DOSING_FORMULARY || {};
    const apls = window.HUB_APLS || {};
    const bg = window.HUB_BLOOD_GAS || {};
    const userRes = loadUserResources();
    return {
      stgSections: (stg.sections || []).length,
      stgDrugs: (stg.drugs || []).length,
      stgPathways: (stg.pathways || []).length,
      studyNotes: (db.study_notes || []).length,
      mcqs: (db.questions || []).length,
      nelsonSections: (nel.sections || []).length,
      clinicalCases: (cur.clinical_cases || []).length,
      osceStations: (cur.osce_stations || []).length,
      ecgModules: ((cur.procedures_imaging && cur.procedures_imaging.modules) || []).length,
      neonatalImagingMods: ((cur.neonatal_imaging_rad && cur.neonatal_imaging_rad.theory_modules) || []).length,
      formularyDrugs: (form.drugs || []).length,
      aplsAlgorithms: (apls.algorithms || []).length,
      bloodGasCases: (bg.practiceCases || []).length,
      userResources: userRes.length,
      userChunks: userRes.reduce((a, r) => a + (r.chunks ? r.chunks.length : 0), 0)
    };
  }

  function buildReferenceLockPrompt(allowedRefs) {
    const list = (allowedRefs || []).map((r, i) => {
      const secPart = r.stgSection ? ` | stgSection: "${r.stgSection}"` : '';
      return `${i + 1}. [Tier ${r.tier} — ${r.tierLabel}] ref: "${r.ref}"${secPart} | title: "${r.title}"${r.snippet ? ` — ${r.snippet}` : ''}`;
    });
    return [
      'STRICT LOCAL REFERENCE LOCK (ZERO FABRICATION):',
      'You may ONLY cite references included verbatim in ALLOWED_REFERENCES. Never invent, guess, or reconstruct section numbers, page numbers, chapter numbers, drug doses, or source details. If a specific point is not covered by ALLOWED_REFERENCES, state so explicitly.',
      'REFERENCE PRIORITY: 1) SA Paediatric Hospital Level STG & EML > 2) Verified SA Emergency / APLS 7e / CHBAH (Bara) PICU > 3) Local Specialist Guidance > 4) Nelson 7e (pathophysiology/differentials only; never overrides SA STG).',
      '',
      'ALLOWED_REFERENCES:',
      list.length ? list.join('\n') : '(No matching local references retrieved — explicitly state that no verified local source matched.)'
    ].join('\n');
  }

  /**
   * Main Knowledge Retrieval Engine — Builds strict ALLOWED_REFERENCES array in 4-tier SA priority order.
   */
  function retrieve(queryText, modality) {
    const modHints = {
      cxr: 'chest x-ray radiology pneumonia effusion pneumothorax neonatal imaging',
      ecg: 'ecg paediatric electrocardiogram rhythm interval qt axis cardiology',
      blood_gas: 'blood gas abg vbg acid base acidosis alkalosis anion gap lactate highveld',
      fbc: 'full blood count anaemia haemoglobin platelets white cell neutropenia',
      ue: 'urea electrolytes creatinine sodium potassium aki dehydration renal',
      lft: 'liver function bilirubin jaundice hepatitis cholestasis transaminitis',
      inflammatory: 'crp procalcitonin sepsis infection meningitis fever',
      other_lab: 'laboratory investigation paediatric',
      document: 'guideline clinical summary',
      chart_diagram: 'chart diagram clinical table'
    };

    const fullQuery = `${queryText || ''} ${modHints[modality] || ''}`.trim();
    const tokens = tokenize(fullQuery);
    const primaryQuery = String(queryText || '').trim();

    // TIER 1: SA PAEDIATRIC HOSPITAL LEVEL STG & EML (5th Ed, Jul 2026)
    const saStgMatches = [];
    const stg = window.HUB_STG_EML;
    if (stg && Array.isArray(stg.sections)) {
      for (const sec of stg.sections) {
        const blob = `${sec.sectionNum || ''} ${sec.title || ''} ${sec.chapterTitle || ''} ${sec.summary || ''} ${(sec.keyPoints || []).join(' ')}`;
        const sc = scoreText(blob, tokens, primaryQuery);
        if (sc > 0) {
          const refStr = `SA Paediatric STG & EML (5th Ed, Jul 2026) — Sec ${sec.sectionNum}${sec.stgPageStart ? ` (p. ${sec.stgPageStart})` : ''}: ${sec.title}`;
          saStgMatches.push({
            type: 'stg-section',
            tier: 1,
            tierLabel: 'SA Paediatric STG & EML',
            id: sec.id,
            score: sc,
            ref: refStr,
            stgSection: sec.sectionNum ? `Sec ${sec.sectionNum}` : '',
            title: `Sec ${sec.sectionNum}: ${sec.title}`,
            source: 'SA Paediatric Hospital Level STG & EML (5th Ed, Jul 2026)',
            pageRef: sec.stgPageStart ? `p. ${sec.stgPageStart}` : null,
            snippet: (sec.summary || (sec.keyPoints && sec.keyPoints[0]) || '').slice(0, 220),
            action: `STG_MODULE.openDrawer('section','${sec.id}')`,
            linkLabel: 'Open STG'
          });
        }
      }
    }
    if (stg && Array.isArray(stg.pathways)) {
      for (const pw of stg.pathways) {
        const blob = `${pw.stgSection || ''} ${pw.title || ''} ${pw.summary || ''}`;
        const sc = scoreText(blob, tokens, primaryQuery);
        if (sc > 0) {
          const refStr = `SA Paediatric STG Pathway${pw.stgSection ? ` (Sec ${pw.stgSection})` : ''}: ${pw.title}`;
          saStgMatches.push({
            type: 'stg-pathway',
            tier: 1,
            tierLabel: 'SA Paediatric STG Pathway',
            id: pw.id,
            score: sc + 1,
            ref: refStr,
            stgSection: pw.stgSection ? `Sec ${pw.stgSection}` : '',
            title: `Pathway (Sec ${pw.stgSection || 'STG'}): ${pw.title}`,
            source: 'SA Paediatric STG & EML Treatment Pathway (Jul 2026)',
            pageRef: null,
            snippet: (pw.summary || '').slice(0, 220),
            action: `STG_MODULE.openDrawer('pathway','${pw.id}')`,
            linkLabel: 'Open Pathway'
          });
        }
      }
    }
    saStgMatches.sort((a, b) => b.score - a.score);

    // TIER 2: VERIFIED SA EMERGENCY / APLS 7e / CHBAH (BARA) PICU FORMULARY & BLOOD GAS ENGINE
    const tier2Matches = [];
    const form = window.HUB_DOSING_FORMULARY || {};
    for (const d of (form.drugs || [])) {
      const indText = (d.indications || []).map(i => `${i.indication || ''} ${i.source || ''} ${i.notes || ''}`).join(' ');
      const blob = `${d.name || ''} ${d.genericName || ''} ${d.category || ''} ${indText}`;
      const sc = scoreText(blob, tokens, primaryQuery);
      if (sc >= 3) {
        const firstInd = (d.indications && d.indications[0]) || {};
        const doseLine = firstInd.doseMin != null ? `${firstInd.doseMin}${firstInd.doseMax && firstInd.doseMax !== firstInd.doseMin ? '–' + firstInd.doseMax : ''} ${firstInd.unit || ''}` : '';
        tier2Matches.push({
          type: 'formulary',
          tier: 2,
          tierLabel: 'SA / Bara PICU / APLS Formulary',
          id: d.id,
          score: sc,
          ref: `Mayat Dosing Formulary (${d.name}) — ${firstInd.source || 'SA STG / Bara PICU / APLS 7e'}`,
          stgSection: firstInd.stgSection || '',
          title: `${d.name} (${d.category || 'Formulary'})`,
          source: 'Mayat Verified Dosing Formulary (SA STG / Bara PICU / APLS 7e)',
          pageRef: null,
          snippet: `${firstInd.indication || ''}${doseLine ? ': ' + doseLine : ''}${firstInd.maxObj && firstInd.maxObj.text ? ' — ' + firstInd.maxObj.text : ''}`.slice(0, 200),
          action: `HUB.navigate('dosing-calculator')`,
          linkLabel: 'Open Formulary'
        });
      }
    }
    const apls = window.HUB_APLS || {};
    for (const alg of (apls.algorithms || [])) {
      const blob = `${alg.title || ''} ${alg.category || ''} ${alg.summary || ''} ${(alg.saStgNotes || '')}`;
      const sc = scoreText(blob, tokens, primaryQuery);
      if (sc > 0) {
        tier2Matches.push({
          type: 'apls',
          tier: 2,
          tierLabel: 'APLS 7e (SA Cross-Referenced)',
          id: alg.id,
          score: sc,
          ref: `APLS 7th Edition — ${alg.title}`,
          stgSection: '',
          title: `APLS 7e: ${alg.title}`,
          source: 'APLS 7th Edition (Cross-Referenced with SA STG)',
          pageRef: null,
          snippet: (alg.summary || alg.saStgNotes || '').slice(0, 200),
          action: `HUB.navigate('apls')`,
          linkLabel: 'Open APLS'
        });
      }
    }
    if (modality === 'blood_gas' || /\b(abg|vbg|blood gas|highveld|anion gap|winter)\b/i.test(fullQuery)) {
      tier2Matches.push({
        type: 'blood-gas-engine',
        tier: 2,
        tierLabel: 'SA Highveld Blood Gas Guide',
        id: 'bg-highveld-engine',
        score: 10,
        ref: 'Mayat SA Highveld Blood Gas Interpreter (1 753 m Altitude & Radiometer ABL Guide)',
        stgSection: '',
        title: 'SA Highveld Blood Gas Interpreter (1 753 m)',
        source: 'Mayat SA Highveld Blood Gas Engine',
        pageRef: null,
        snippet: 'Altitude-adjusted PaO₂ (~77 mmHg), PaCO₂ (~35 mmHg), Winter’s formula, Anion Gap, Corrected Na⁺ & ABL traps.',
        action: `HUB.navigate('blood-gas')`,
        linkLabel: 'Open Interpreter'
      });
    }
    tier2Matches.sort((a, b) => b.score - a.score);

    // TIER 3 & TIER 4: LOCAL SPECIALIST GUIDANCE, COMPENDIA, USER LIBRARY & NELSON 7e
    const literature = [];
    const db = window.HUB_DB || {};
    const cur = window.HUB_CURATED || {};
    const nel = window.HUB_NELSON_7E || {};

    for (const note of (db.study_notes || [])) {
      const blob = `${note.title || ''} ${note.specialty_id || ''} ${(note.cross_tags || []).join(' ')} ${(note.summary || '')}`;
      const sc = scoreText(blob, tokens, primaryQuery);
      if (sc > 0) {
        literature.push({
          type: 'study-note',
          tier: 3,
          tierLabel: 'SA Specialist Compendium',
          id: note.id,
          specialtyId: note.specialty_id,
          score: sc,
          ref: `Mayat SA Compendium — ${note.title}`,
          stgSection: '',
          title: note.title,
          source: note.source || 'Mayat SA Paediatric Compendium',
          pageRef: null,
          snippet: (note.summary || '').slice(0, 200),
          action: `HUB.openMappedResource('library','${note.specialty_id}','${note.id}',0)`,
          linkLabel: 'Open Note'
        });
      }
    }

    for (const mod of ((cur.procedures_imaging && cur.procedures_imaging.modules) || [])) {
      const blob = `${mod.title || ''} ${mod.id || ''} ${mod.overview || ''}`;
      const sc = scoreText(blob, tokens, primaryQuery) + (modality === 'ecg' && mod.id === 'paediatric-ecg' ? 8 : 0);
      if (sc > 0) {
        literature.push({
          type: 'ecg-guide',
          tier: 3,
          tierLabel: 'Uploaded ECG / Procedures Guide',
          id: mod.id,
          score: sc,
          ref: `Uploaded Guide — ${mod.title || 'Paediatric ECG Mastery'}`,
          stgSection: '',
          title: mod.title || 'Paediatric ECG Mastery',
          source: mod.source || 'Uploaded Paediatric ECG & Procedures Library',
          pageRef: null,
          snippet: (mod.overview || 'Structured paediatric ECG & procedures reference.').slice(0, 200),
          action: mod.id === 'paediatric-ecg' ? `HUB.navigate('ecg')` : `HUB.navigate('procedures')`,
          linkLabel: 'Open Guide'
        });
      }
    }

    for (const rmod of ((cur.neonatal_imaging_rad && cur.neonatal_imaging_rad.theory_modules) || [])) {
      const blob = `${rmod.title || ''} ${rmod.summary || ''} ${(rmod.key_points || []).join(' ')}`;
      const sc = scoreText(blob, tokens, primaryQuery) + (modality === 'cxr' ? 4 : 0);
      if (sc > 0) {
        literature.push({
          type: 'radiology-guide',
          tier: 3,
          tierLabel: 'Uploaded Radiology Module',
          id: rmod.id || rmod.title,
          score: sc,
          ref: `Uploaded Neonatal & Paediatric Radiology Module — ${rmod.title}`,
          stgSection: '',
          title: rmod.title,
          source: 'Uploaded Neonatal & Paediatric Radiology Module',
          pageRef: null,
          snippet: (rmod.summary || '').slice(0, 200),
          action: `HUB.navigate('neonatal-imaging')`,
          linkLabel: 'Open Radiology'
        });
      }
    }

    for (const doc of loadUserResources()) {
      for (const ch of (doc.chunks || [])) {
        const blob = `${doc.title} ${doc.category} ${ch.heading} ${ch.text}`;
        const sc = scoreText(blob, tokens, primaryQuery);
        if (sc > 0) {
          literature.push({
            type: 'user-resource',
            tier: 3,
            tierLabel: 'User-Uploaded Resource',
            id: `${doc.id}-s${ch.sectionIdx}`,
            score: sc + 2,
            ref: `User Library (${doc.filename}, ${doc.edition}) — ${doc.title}: ${ch.heading}`,
            stgSection: '',
            title: `${doc.title} — ${ch.heading}`,
            source: `User-Uploaded Library (${doc.filename})`,
            pageRef: null,
            snippet: ch.text.slice(0, 200),
            action: `SCANNER_MODULE.setTab('library')`,
            linkLabel: 'Open Library'
          });
        }
      }
    }

    for (const sec of (nel.sections || [])) {
      for (const ch of (sec.chapters || [])) {
        const blob = `${sec.title || ''} ${ch.title || ''} ${(ch.cards || []).map(c => c.title || '').join(' ')}`;
        const sc = scoreText(blob, tokens, primaryQuery);
        if (sc > 0) {
          literature.push({
            type: 'nelson',
            tier: 4,
            tierLabel: 'Nelson 7e (Supporting Only)',
            id: `nel-${sec.secNum}-${ch.num}`,
            score: sc,
            ref: `Nelson Essentials of Pediatrics (7th Ed) — Sec ${sec.secNum}, Ch ${ch.num}: ${ch.title}`,
            stgSection: '',
            title: `Nelson 7e Ch ${ch.num}: ${ch.title}`,
            source: `Nelson Essentials of Pediatrics (7th Ed) — Sec ${sec.secNum}: ${sec.title}`,
            pageRef: null,
            snippet: sec.title,
            action: `HUB.setNelsonSec(${sec.secNum});HUB.setNelsonChap(${ch.num});HUB.navigate('nelson-7e')`,
            linkLabel: 'Open Nelson'
          });
        }
      }
    }

    literature.sort((a, b) => (a.tier !== b.tier ? a.tier - b.tier : b.score - a.score));

    // Build strict ALLOWED_REFERENCES ordered strictly by Tier 1 -> Tier 2 -> Tier 3 -> Tier 4
    const topTier1 = saStgMatches.slice(0, 4);
    const topTier2 = tier2Matches.slice(0, 4);
    const topTier34 = literature.slice(0, 4);
    const allowedReferences = [...topTier1, ...topTier2, ...topTier34];

    // Further learning matches (MCQs, Cases, OSCEs, Drugs)
    const mcqs = (db.questions || [])
      .map(q => ({ q, sc: scoreText(`${q.stem || ''} ${q.section || ''} ${q.explanation_correct || ''}`, tokens, primaryQuery) }))
      .filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 4)
      .map(x => ({ id: x.q.id, specialtyId: x.q.specialty_id, section: x.q.section, stem: (x.q.stem || '').slice(0, 120) }));

    const cases = (cur.clinical_cases || [])
      .map(c => ({ c, sc: scoreText(`${c.title || ''} ${c.summary || ''} ${c.source || ''}`, tokens, primaryQuery) }))
      .filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 3)
      .map(x => ({ id: x.c.id, title: x.c.title, source: x.c.source }));

    const osces = (cur.osce_stations || [])
      .map(o => ({ o, sc: scoreText(`${o.title || ''} ${o.category || ''} ${o.scenario || ''}`, tokens, primaryQuery) }))
      .filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 2)
      .map(x => ({ id: x.o.id, title: x.o.title, category: x.o.category }));

    const drugs = topTier2.filter(x => x.type === 'formulary').map(x => ({ id: x.id, name: x.title }));
    const conflicts = SA_CONFLICT_RULES.filter(r => r.re.test(fullQuery));

    return {
      query: fullQuery,
      saStg: topTier1,
      tier2: topTier2,
      literature: topTier34,
      allowedReferences,
      conflicts,
      furtherLearning: { mcqs, cases, osces, drugs },
      promptContext: buildReferenceLockPrompt(allowedReferences) + (modality === 'ecg' ? (() => {
        const ecgMod = ((cur.procedures_imaging && cur.procedures_imaging.modules) || []).find(m => m.id === 'paediatric-ecg');
        if (!ecgMod) return '';
        const steps = (ecgMod.systematic_steps || []).map(s => `${s.step}. ${s.title}: ${s.detail}`).join('\n');
        const rvh = ((ecgMod.parks_mastery && ecgMod.parks_mastery.newborn_rvh_clues) || []).join('; ');
        const chd = ((ecgMod.parks_mastery && ecgMod.parks_mastery.chd_signatures) || []).slice(0, 9).map(c => `${c.lesion || c.title || ''}: ${c.ecg || c.features || ''}`).join(' | ');
        return `\n\nUPLOADED PAEDIATRIC ECG BOOK & GUIDELINES (${ecgMod.source_citation || "Park's / Deal / Mikrou 2021"}):\n7 SYSTEMATIC STEPS:\n${steps}\nNEWBORN RVH CLUES: ${rvh}\nCHD SIGNATURES: ${chd}`;
      })() : '') + (modality === 'cxr' ? (() => {
        const mods = (cur.procedures_imaging && cur.procedures_imaging.modules) || [];
        const xraysMod = mods.find(m => m.id === 'xrays');
        const radMods = (cur.neonatal_imaging_rad && cur.neonatal_imaging_rad.theory_modules) || [];
        const rice = xraysMod && Array.isArray(xraysMod.i_love_rice) ? xraysMod.i_love_rice.map(r => `${r.letter}: ${r.check}`).join('\n') : '';
        const chk = xraysMod && Array.isArray(xraysMod.reading_checklist) ? xraysMod.reading_checklist.join('\n') : '';
        const lines = xraysMod && Array.isArray(xraysMod.lines_table) ? xraysMod.lines_table.map(l => `${l.line}: Target ${l.target} | Pitfall: ${l.pitfall}`).join('\n') : '';
        const pats = xraysMod && Array.isArray(xraysMod.sa_patterns) ? xraysMod.sa_patterns.slice(0, 8).map(p => `${p.name}: ${p.desc}`).join('\n') : '';
        const radSummary = radMods.slice(0, 10).map(rm => `Mod ${rm.id} (${rm.title}): ${(rm.systematic_checklist || []).slice(0, 3).join('; ')}`).join('\n');
        return `\n\nUPLOADED PAEDIATRIC X-RAY & NEONATAL IMAGING NOTES (${xraysMod ? xraysMod.source_citation : 'Kashiram 2025 / Brody / ESR 2025'}):\nI LOVE RICE TECHNICAL CHECK:\n${rice}\nSYSTEMATIC READING CHECKLIST:\n${chk}\nLINES & TUBES LANDMARKS:\n${lines}\nSA PAEDIATRIC PATTERNS:\n${pats}\nNEONATAL IMAGING MODULES:\n${radSummary}`;
      })() : ''),
      stgLoaded: !!(stg && Array.isArray(stg.sections) && stg.sections.length > 0)
    };
  }

  window.SCANNER_KB = {
    retrieve,
    buildReferenceLockPrompt,
    addUserResource,
    removeUserResource,
    listUserResources: loadUserResources,
    extractTextFromPdfBytes,
    getIndexedLibraryStats,
    tokenize
  };
})();
