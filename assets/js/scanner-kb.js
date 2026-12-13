/**
 * MAYAT STUDY HUB v22.0 — SOUTH AFRICAN CLINICAL KNOWLEDGE ENGINE & RESOURCE INDEXER
 * Priority 1: SA Paediatric STG & EML (5th Ed, Mar 2026)
 * Priority 2: Uploaded Hub Library (ECG, Neonatal Imaging, Compendia, Nelson 7e, APLS, Formulary, Blood Gas)
 * Priority 3: User-Uploaded Custom Resources (Upload -> Extract -> Index -> Categorise -> Retrieve)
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
    cxr: ['chest x-ray', 'chest radiograph', 'pneumonia', 'effusion', 'pneumothorax', 'cardiomegaly', 'rds', 'ttnb', 'tb', 'bronchiolitis'],
    ecg: ['electrocardiogram', 'arrhythmia', 'svt', 'qt', 'qtc', 'long qt', 'pr interval', 'rvh', 'lvh', 'axis', 'bradycardia', 'tachycardia', 'heart block'],
    abg: ['blood gas', 'acidosis', 'alkalosis', 'anion gap', 'lactate', 'bicarbonate', 'dka', 'respiratory failure', 'highveld'],
    vbg: ['blood gas', 'acidosis', 'alkalosis', 'anion gap', 'lactate', 'bicarbonate', 'dka'],
    fbc: ['full blood count', 'anaemia', 'anemia', 'thrombocytopenia', 'leukocytosis', 'neutropenia', 'pancytopenia', 'haemoglobin', 'platelets'],
    ue: ['urea', 'creatinine', 'electrolytes', 'hyperkalaemia', 'hypokalaemia', 'hyponatraemia', 'hypernatraemia', 'aki', 'renal', 'dehydration'],
    lft: ['liver', 'transaminitis', 'bilirubin', 'jaundice', 'hepatitis', 'cholestasis', 'albumin', 'alp', 'ggt', 'alt', 'ast'],
    crp: ['inflammatory', 'sepsis', 'meningitis', 'infection', 'procalcitonin', 'pct', 'esr'],
    dka: ['diabetic ketoacidosis', 'ketoacidosis', 'hyperglycaemia', 'insulin', 'two-bag', 'potassium'],
    sam: ['severe acute malnutrition', 'kwashiorkor', 'marasmus', 'f-75', 'resomal', 'malnutrition'],
    tb: ['tuberculosis', 'tbm', 'miliary', 'rifampicin', 'isoniazid', 'rhz', 'hilar lymphadenopathy'],
    rds: ['respiratory distress syndrome', 'hyaline membrane', 'surfactant', 'ground glass', 'preterm']
  };

  // Verified SA STG vs International Textbook divergence watchpoints
  const SA_CONFLICT_RULES = [
    {
      re: /\b(sam|malnutrition|kwashiorkor|marasmus|f-?75|resomal)\b/i,
      topic: 'Severe Acute Malnutrition (SAM) Fluid Resuscitation',
      saRule: 'SA Paediatric STG (Sec 2.4.1): Avoid routine IV fluid boluses in SAM unless in true shock (15 mL/kg over 1 hour, monitor closely for overload); use ReSoMal and F-75 (100 mL/kg/day if severe +++ oedema).',
      intlDiff: 'General international/APLS non-SAM shock protocols use 10–20 mL/kg rapid IV crystalloid boluses, which can precipitate fatal heart failure in SAM.'
    },
    {
      re: /\b(dka|diabetic ketoacidosis|ketoacidosis)\b/i,
      topic: 'Paediatric DKA Fluid & Insulin Protocol',
      saRule: 'SA Paediatric STG (Sec 7.5.2.2) / SA Two-Bag Protocol: 0.05–0.1 U/kg/hr insulin after 1 hour of fluids (no IV insulin bolus), careful slow correction over 48 hours to prevent cerebral oedema.',
      intlDiff: 'Older international textbooks sometimes cite 0.1 U/kg/hr across all ages or faster deficit replacement; SA guidance prioritises cerebral oedema prevention and Two-Bag titration.'
    },
    {
      re: /\b(abg|vbg|blood gas|pao2|oxygen|highveld|johannesburg)\b/i,
      topic: 'Highveld Altitude Reference Values (PaO2 / SpO2)',
      saRule: 'Johannesburg / Highveld (~1 753 m altitude, barometric pressure ~625–630 mmHg): Normal resting PaO2 is lower (~70–80 mmHg) than sea-level textbook ranges (80–100 mmHg).',
      intlDiff: 'Sea-level US/UK textbooks (including Nelson) quote PaO2 80–100 mmHg as normal; applying sea-level PaO2 cutoffs directly on the Highveld over-diagnoses hypoxaemia.'
    },
    {
      re: /\b(hiv|art|dolutegravir|dtg|ald|tld|tb|tuberculosis|tbm|rifampicin)\b/i,
      topic: 'SA NDoH Paediatric HIV / ART & TB Guidelines',
      saRule: 'SA NDoH / SA Paediatric STG (2026): Uses weight-banded pDTG / ALD / TLD regimens, double-dose DTG with rifampicin, and SA-specific TB/TBM dosing (Rifampicin 15–20 mg/kg max 600 mg/day).',
      intlDiff: 'US/European textbooks (Nelson) reflect FDA/PENTA drug availability and different BCG/TPT schedules; always follow SA NDoH STG & EML in South African practice.'
    },
    {
      re: /\b(status epilepticus|seizure|convulsion|diazepam|midazolam|lorazepam|phenobarbitone|phenytoin)\b/i,
      topic: 'Status Epilepticus First-Line & Second-Line Escalation',
      saRule: 'SA Paediatric STG: Buccal/IV Midazolam or IV Lorazepam / PR Diazepam first-line, escalating to Phenytoin / Phenobarbitone / Levetiracetam per SA STG caps (e.g., Phenobarbitone max 600 mg STG vs 1000 mg Bara/APLS).',
      intlDiff: 'APLS 7e and US textbooks differ on preferred second-line agent order (Levetiracetam vs Phenytoin) and maximum adolescent ceilings; verify against SA STG & local unit protocol.'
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

  // Lightweight client-side text extraction for uncompressed PDF text streams (honest fallback for scanned PDFs)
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
      chunks: chunks.slice(0, 80) // cap per-doc storage to protect localStorage quota
    };
    const list = loadUserResources();
    list.unshift(rec);
    const saved = saveUserResources(list);
    if (!saved) return { ok: false, error: 'Browser storage quota reached. Remove an older resource before adding a large file.' };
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

  /**
   * Main Knowledge Retrieval Engine:
   * 1. Searches SA Paediatric STG & EML (Priority 1)
   * 2. Searches Uploaded Textbooks, ECG Guides, Radiology/Imaging, Compendia, Nelson 7e, APLS, Formulary, Blood Gas
   * 3. Searches User-Uploaded Custom Resources
   * 4. Checks SA STG vs International Textbook conflict watchpoints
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

    // 1. PRIORITY 1: SA PAEDIATRIC STG & EML (5th Ed, Mar 2026)
    const saStgMatches = [];
    const stg = window.HUB_STG_EML;
    if (stg && Array.isArray(stg.sections)) {
      for (const sec of stg.sections) {
        const blob = `${sec.sectionNum || ''} ${sec.title || ''} ${sec.chapterTitle || ''} ${sec.summary || ''} ${(sec.keyPoints || []).join(' ')}`;
        const sc = scoreText(blob, tokens, primaryQuery);
        if (sc > 0) {
          saStgMatches.push({
            type: 'stg-section',
            id: sec.id,
            score: sc,
            title: `Sec ${sec.sectionNum}: ${sec.title}`,
            source: 'SA Paediatric STG & EML (5th Ed, Mar 2026)',
            sectionRef: sec.sectionNum ? `Section ${sec.sectionNum}` : null,
            pageRef: sec.stgPageStart ? `p. ${sec.stgPageStart}` : null,
            snippet: (sec.summary || (sec.keyPoints && sec.keyPoints[0]) || '').slice(0, 220),
            action: `STG_MODULE.openDrawer('section','${sec.id}')`
          });
        }
      }
    }
    if (stg && Array.isArray(stg.pathways)) {
      for (const pw of stg.pathways) {
        const blob = `${pw.stgSection || ''} ${pw.title || ''} ${pw.summary || ''}`;
        const sc = scoreText(blob, tokens, primaryQuery);
        if (sc > 0) {
          saStgMatches.push({
            type: 'stg-pathway',
            id: pw.id,
            score: sc + 1,
            title: `Pathway (Sec ${pw.stgSection || 'STG'}): ${pw.title}`,
            source: 'SA Paediatric STG & EML Treatment Pathway (Mar 2026)',
            sectionRef: pw.stgSection ? `Section ${pw.stgSection}` : null,
            pageRef: null,
            snippet: (pw.summary || '').slice(0, 220),
            action: `STG_MODULE.openDrawer('pathway','${pw.id}')`
          });
        }
      }
    }
    saStgMatches.sort((a, b) => b.score - a.score);

    // 2. SUPPORTING LITERATURE (Uploaded Hub Books, ECG, Imaging, Compendia, Nelson, APLS, Formulary, User KB)
    const literature = [];
    const db = window.HUB_DB || {};
    const cur = window.HUB_CURATED || {};
    const nel = window.HUB_NELSON_7E || {};
    const form = window.HUB_DOSING_FORMULARY || {};
    const apls = window.HUB_APLS || {};

    // 2a. SA Study Notes (Compendia)
    for (const note of (db.study_notes || [])) {
      const blob = `${note.title || ''} ${note.specialty_id || ''} ${(note.cross_tags || []).join(' ')} ${(note.summary || '')} ${(note.sections || []).map(s => s.heading + ' ' + (s.content || '')).join(' ')}`;
      const sc = scoreText(blob, tokens, primaryQuery);
      if (sc > 0) {
        literature.push({
          type: 'study-note',
          id: note.id,
          specialtyId: note.specialty_id,
          score: sc,
          title: note.title,
          source: note.source || 'Mayat SA Paediatric Compendium',
          sectionRef: note.specialty_id || null,
          pageRef: null,
          snippet: (note.summary || (note.sections && note.sections[0] && note.sections[0].heading) || '').slice(0, 200),
          action: `HUB.openMappedResource('library','${note.specialty_id}','${note.id}',0)`
        });
      }
    }

    // 2b. Paediatric ECG & Procedures/Imaging Guides
    for (const mod of ((cur.procedures_imaging && cur.procedures_imaging.modules) || [])) {
      const blob = `${mod.title || ''} ${mod.id || ''} ${mod.overview || ''} ${JSON.stringify(mod.key_pearls || '')}`;
      const sc = scoreText(blob, tokens, primaryQuery) + (modality === 'ecg' && mod.id === 'paediatric-ecg' ? 8 : 0);
      if (sc > 0) {
        literature.push({
          type: 'ecg-guide',
          id: mod.id,
          score: sc,
          title: mod.title || 'Paediatric ECG & Imaging Guide',
          source: mod.source || 'Uploaded Paediatric ECG & Procedures Library',
          sectionRef: mod.id === 'paediatric-ecg' ? 'Paediatric ECG Mastery' : mod.title,
          pageRef: null,
          snippet: (mod.overview || 'Structured paediatric ECG & imaging interpretation reference.').slice(0, 200),
          action: mod.id === 'paediatric-ecg' ? `HUB.navigate('ecg')` : `HUB.navigate('procedures')`
        });
      }
    }

    // 2c. Neonatal Imaging & Radiology Modules
    for (const rmod of ((cur.neonatal_imaging_rad && cur.neonatal_imaging_rad.theory_modules) || [])) {
      const blob = `${rmod.title || ''} ${rmod.summary || ''} ${(rmod.key_points || []).join(' ')}`;
      const sc = scoreText(blob, tokens, primaryQuery) + (modality === 'cxr' ? 4 : 0);
      if (sc > 0) {
        literature.push({
          type: 'radiology-guide',
          id: rmod.id || rmod.title,
          score: sc,
          title: rmod.title,
          source: 'Uploaded Neonatal & Paediatric Radiology Module',
          sectionRef: rmod.title,
          pageRef: null,
          snippet: (rmod.summary || (rmod.key_points && rmod.key_points[0]) || '').slice(0, 200),
          action: `HUB.navigate('neonatal-imaging')`
        });
      }
    }

    // 2d. Nelson Essentials of Pediatrics 7e
    for (const sec of (nel.sections || [])) {
      for (const ch of (sec.chapters || [])) {
        const blob = `${sec.title || ''} ${ch.title || ''} ${(ch.cards || []).map(c => c.title || '').join(' ')}`;
        const sc = scoreText(blob, tokens, primaryQuery);
        if (sc > 0) {
          literature.push({
            type: 'nelson',
            id: `nel-${sec.secNum}-${ch.num}`,
            score: sc,
            title: `Nelson 7e Ch ${ch.num}: ${ch.title}`,
            source: `Nelson Essentials of Pediatrics (7th Ed) — Sec ${sec.secNum}: ${sec.title}`,
            sectionRef: `Sec ${sec.secNum}, Ch ${ch.num}`,
            pageRef: null,
            snippet: (ch.cards && ch.cards[0] && ch.cards[0].title) ? `Includes: ${ch.cards.slice(0, 3).map(c => c.title).join(' • ')}` : sec.title,
            action: `HUB.setNelsonSec(${sec.secNum});HUB.setNelsonChap(${ch.num});HUB.navigate('nelson-7e')`
          });
        }
      }
    }

    // 2e. APLS 7e Algorithms
    for (const alg of (apls.algorithms || [])) {
      const blob = `${alg.title || ''} ${alg.category || ''} ${alg.summary || ''} ${(alg.saStgNotes || '')}`;
      const sc = scoreText(blob, tokens, primaryQuery);
      if (sc > 0) {
        literature.push({
          type: 'apls',
          id: alg.id,
          score: sc,
          title: `APLS 7e: ${alg.title}`,
          source: 'APLS 7th Edition (Cross-Referenced with SA STG)',
          sectionRef: alg.category || null,
          pageRef: null,
          snippet: (alg.summary || alg.saStgNotes || '').slice(0, 200),
          action: `HUB.navigate('apls')`
        });
      }
    }

    // 2f. User-Uploaded Custom Resources (Dynamic Knowledge Base)
    const userRes = loadUserResources();
    for (const doc of userRes) {
      for (const ch of (doc.chunks || [])) {
        const blob = `${doc.title} ${doc.category} ${ch.heading} ${ch.text}`;
        const sc = scoreText(blob, tokens, primaryQuery);
        if (sc > 0) {
          literature.push({
            type: 'user-resource',
            id: `${doc.id}-s${ch.sectionIdx}`,
            score: sc + 2,
            title: `${doc.title} — ${ch.heading}`,
            source: `User-Uploaded Library (${doc.filename}, ${doc.edition})`,
            sectionRef: `Indexed Chunk ${ch.sectionIdx}`,
            pageRef: null,
            snippet: ch.text.slice(0, 220),
            action: `SCANNER_MODULE.setTab('library')`
          });
        }
      }
    }

    literature.sort((a, b) => b.score - a.score);

    // 3. FURTHER LEARNING (MCQs, Clinical Cases, OSCEs, Formulary Drugs)
    const mcqs = (db.questions || [])
      .map(q => ({ q, sc: scoreText(`${q.stem || ''} ${q.section || ''} ${q.explanation_correct || ''}`, tokens, primaryQuery) }))
      .filter(x => x.sc > 0)
      .sort((a, b) => b.sc - a.sc)
      .slice(0, 4)
      .map(x => ({
        id: x.q.id,
        specialtyId: x.q.specialty_id,
        section: x.q.section,
        stem: (x.q.stem || '').slice(0, 120)
      }));

    const cases = (cur.clinical_cases || [])
      .map(c => ({ c, sc: scoreText(`${c.title || ''} ${c.summary || ''} ${c.presentation || ''} ${c.source || ''}`, tokens, primaryQuery) }))
      .filter(x => x.sc > 0)
      .sort((a, b) => b.sc - a.sc)
      .slice(0, 3)
      .map(x => ({ id: x.c.id, title: x.c.title, source: x.c.source }));

    const osces = (cur.osce_stations || [])
      .map(o => ({ o, sc: scoreText(`${o.title || ''} ${o.category || ''} ${o.scenario || ''}`, tokens, primaryQuery) }))
      .filter(x => x.sc > 0)
      .sort((a, b) => b.sc - a.sc)
      .slice(0, 2)
      .map(x => ({ id: x.o.id, title: x.o.title, category: x.o.category }));

    const drugs = (form.drugs || [])
      .map(d => ({ d, sc: scoreText(`${d.name || ''} ${d.genericName || ''} ${d.category || ''} ${(d.indications || []).map(i => i.indication).join(' ')}`, tokens, primaryQuery) }))
      .filter(x => x.sc > 0)
      .sort((a, b) => b.sc - a.sc)
      .slice(0, 3)
      .map(x => ({ id: x.d.id, name: x.d.name, category: x.d.category }));

    // 4. SA STG vs International Textbook Conflict Check
    const conflicts = SA_CONFLICT_RULES.filter(r => r.re.test(fullQuery));

    // 5. Build grounded prompt context block for Multimodal Vision API
    const topStg = saStgMatches.slice(0, 4);
    const topLit = literature.slice(0, 5);
    const promptContextLines = [];
    if (topStg.length) {
      promptContextLines.push('=== PRIORITY 1: SA PAEDIATRIC STG & EML (5th Ed, Mar 2026) ===');
      topStg.forEach(s => {
        promptContextLines.push(`- ${s.title}${s.pageRef ? ' (' + s.pageRef + ')' : ''}: ${s.snippet}`);
      });
    } else {
      promptContextLines.push('=== PRIORITY 1: SA PAEDIATRIC STG & EML ===\n- No exact indexed STG section matched automatically; explicitly disclose if a specific SA STG page/section cannot be verified.');
    }
    if (topLit.length) {
      promptContextLines.push('\n=== PRIORITY 2: UPLOADED REFERENCE LIBRARY ===');
      topLit.forEach(l => {
        promptContextLines.push(`- [${l.source}] ${l.title}: ${l.snippet}`);
      });
    }
    if (conflicts.length) {
      promptContextLines.push('\n=== SA GUIDANCE VS INTERNATIONAL TEXTBOOK DIVERGENCES ===');
      conflicts.forEach(c => {
        promptContextLines.push(`- ${c.topic}: SA Rule = ${c.saRule} | International Diff = ${c.intlDiff}`);
      });
    }

    return {
      query: fullQuery,
      saStg: topStg,
      literature: topLit,
      conflicts,
      furtherLearning: { mcqs, cases, osces, drugs },
      promptContext: promptContextLines.join('\n'),
      stgLoaded: !!(stg && Array.isArray(stg.sections) && stg.sections.length > 0)
    };
  }

  window.SCANNER_KB = {
    retrieve,
    addUserResource,
    removeUserResource,
    listUserResources: loadUserResources,
    extractTextFromPdfBytes,
    getIndexedLibraryStats,
    tokenize
  };
})();
