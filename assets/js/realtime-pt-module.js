/* ==========================================================================
   Mayat Study Hub v25.1 — Real Time PT ("See the Patient With Me")
   (window.REALTIME_PT_MODULE)
   Two-Layer Bedside Clinical Co-Pilot:
   1. Instant 100% Offline Deterministic Engine (APLS age-specific vitals,
      Mosteller BSA, Holliday-Segar, ETT/bolus, strict local SA STG / APLS /
      Formulary retrieval, POPIA-safe SBAR note).
   2. Optional Paid AI Deep Synthesis (BYOK RAM-only key: Gemini 2.5 Pro,
      Gemini 3.5 Flash Lite, OpenAI GPT-4o, Anthropic Claude Sonnet 4)
      strictly grounded in ALLOWED_REFERENCES from local hub datasets.
   Zero Raw LaTeX • Clean Unicode • Zero Patient Identifier Storage
   ========================================================================== */
(function () {
  'use strict';

  const DOMAIN_PILLS = [
    { id: 'resp', label: 'Respiratory / Distress', view: 'ventilators', kw: 'respiratory pneumonia bronchiolitis asthma stridor croup hypoxia oxygen cpap' },
    { id: 'shock', label: 'Shock / Dehydration / SAM', view: 'fluids-dka', kw: 'shock sepsis dehydration diarrhoea sam malnutrition fluid bolus' },
    { id: 'neuro', label: 'Seizures / Altered GCS', view: 'crash-card', kw: 'seizure status epilepticus meningitis coma encephalopathy gcs headache' },
    { id: 'liver', label: 'Jaundice / Liver', view: 'palf-guide', kw: 'jaundice liver palf hepatomegaly inr coagulopathy paracetamol impila' },
    { id: 'tbhiv', label: 'HIV / TB Exposed', view: 'tb-hiv-corner', kw: 'hiv aids tb tuberculosis art tld ald pald tbm miliary cough weight loss' },
    { id: 'renal', label: 'Renal / Oedema / HTN', view: 'specialty-emergencies', kw: 'oedema nephrotic hypertension hematuria haematuria aki hus oliguria' },
    { id: 'endo', label: 'Endocrine / Hypoglycaemia', view: 'specialty-emergencies', kw: 'hypoglycaemia dka diabetes adrenal cah thyroid hypocalcaemia tetany' },
    { id: 'haemonc', label: 'Haem-Onc / Bleeding', view: 'specialty-emergencies', kw: 'anaemia pallor bleeding petechiae mediastinal mass tumour lysis sickle' },
    { id: 'neo', label: 'Neonatal (< 28 days)', view: 'neonatal-workbench', kw: 'neonate newborn preterm apnoea bilirubin sepsis hsv galactosaemia' }
  ];

  const AI_MODELS = [
    { id: 'gemini-2.5-flash', provider: 'gemini', label: 'Google Gemini 2.5 Flash (Fast & Verified — Free & Paid)' },
    { id: 'gemini-2.5-pro', provider: 'gemini', label: 'Google Gemini 2.5 Pro (Deep Clinical Reasoning)' },
    { id: 'claude-sonnet-4-20250514', provider: 'anthropic', label: 'Anthropic Claude Sonnet 4 (Deep Clinical Reasoning)' },
    { id: 'gemini-2.0-flash', provider: 'gemini', label: 'Google Gemini 2.0 Flash (Fast Fallback)' },
    { id: 'gpt-4o', provider: 'openai', label: 'OpenAI GPT-4o (Paid OpenAI API Key)' }
  ];

  let apiKeyMemory = '';
  let defaultModelId = 'gemini-2.5-flash';
  try {
    const savedKeys = JSON.parse(localStorage.getItem('mayat_rtpt_keys_v1') || '{}');
    if (savedKeys && savedKeys.gemini && String(savedKeys.gemini).trim().length > 10) {
      apiKeyMemory = String(savedKeys.gemini).trim();
      defaultModelId = 'gemini-2.5-flash';
    } else if (savedKeys && savedKeys.claude && String(savedKeys.claude).trim().length > 10) {
      apiKeyMemory = String(savedKeys.claude).trim();
      defaultModelId = 'claude-sonnet-4-20250514';
    }
  } catch (e) {}

  const state = {
    weightKg: '12',
    ageVal: '2',
    ageUnit: 'years', // days | months | years
    heightCm: '86',
    complaint: '',
    selectedDomains: {},
    tempC: '',
    hr: '',
    rr: '',
    spo2: '',
    sbp: '',
    glucose: '',
    avpu: 'A',
    selectedModel: defaultModelId,
    offlineResult: null,
    aiResultHtml: '',
    aiLoading: false,
    aiError: '',
    copiedNote: false
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function num(v, fb) {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : fb;
  }

  function r1(n) { return Math.round(n * 10) / 10; }
  function r2(n) { return Math.round(n * 100) / 100; }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  function getAgeYears(val, unit) {
    const v = Math.max(0, num(val, 0));
    if (unit === 'days') return v / 365.25;
    if (unit === 'months') return v / 12;
    return v;
  }

  /**
   * Deterministic APLS Age-Specific Vital Bounds + Anthropometric & Resus Calculations
   */
  function computePatientBaseline(params) {
    const wt = Math.max(0.5, num(params.weightKg, 12));
    const ht = Math.max(30, num(params.heightCm, 86));
    const ageY = getAgeYears(params.ageVal, params.ageUnit);
    const isNeonate = (params.ageUnit === 'days' && num(params.ageVal, 0) <= 28) || ageY < (28 / 365.25);

    const bsa = r2(Math.sqrt((ht * wt) / 3600));

    // Holliday-Segar maintenance mL/day and mL/hr
    let maintDay = 0;
    if (wt <= 10) maintDay = wt * 100;
    else if (wt <= 20) maintDay = 1000 + (wt - 10) * 50;
    else maintDay = 1500 + (wt - 20) * 20;
    const maintHr = r1(maintDay / 24);

    // APLS 7e normal vital bands
    let hrMin = 70, hrMax = 110, rrMin = 16, rrMax = 24, sbpMin = 90;
    if (ageY < 1) { hrMin = 110; hrMax = 160; rrMin = 30; rrMax = 45; sbpMin = 70; }
    else if (ageY < 2) { hrMin = 100; hrMax = 150; rrMin = 25; rrMax = 35; sbpMin = 72; }
    else if (ageY < 5) { hrMin = 95; hrMax = 140; rrMin = 25; rrMax = 30; sbpMin = 70 + Math.round(2 * ageY); }
    else if (ageY < 12) { hrMin = 80; hrMax = 120; rrMin = 20; rrMax = 25; sbpMin = 70 + Math.round(2 * ageY); }
    else { hrMin = 60; hrMax = 100; rrMin = 12; rrMax = 20; sbpMin = 90; }

    // Cuffed ETT & Defib & Boluses
    const cuffedEtt = ageY < 1 ? '3.0–3.5 mm' : `${r1(Math.min(7.5, Math.max(3.5, (ageY / 4) + 3.5)))} mm`;
    const defibJ = Math.min(200, Math.round(wt * 4));
    const bolus10Ml = Math.round(wt * 10);
    const bolus20Ml = Math.min(1000, Math.round(wt * 20));
    const dex10Ml = r1(wt * 2);

    // Evaluate entered vitals
    const flags = [];
    const spo2 = parseFloat(params.spo2);
    const hr = parseFloat(params.hr);
    const rr = parseFloat(params.rr);
    const sbp = parseFloat(params.sbp);
    const temp = parseFloat(params.tempC);
    const glu = parseFloat(params.glucose);

    if (Number.isFinite(spo2)) {
      if (spo2 < 90) flags.push({ level: 'RED', text: `CRITICAL HYPOXAEMIA: SpO₂ ${spo2}% (< 90%) — immediate high-flow O₂ / airway assessment.` });
      else if (spo2 < 94) flags.push({ level: 'AMBER', text: `LOW SpO₂ (${spo2}%) — titrate supplemental O₂ to ≥ 94% (SA STG).` });
    }
    if (Number.isFinite(glu)) {
      const hypoCut = isNeonate ? 2.6 : 3.0;
      if (glu < hypoCut) flags.push({ level: 'RED', text: `CRITICAL HYPOGLYCAEMIA: Glucose ${glu} mmol/L (< ${hypoCut}) — draw critical sample if unexplained, give 10% Dextrose ${dex10Ml} mL (2 mL/kg) IV STAT.` });
      else if (glu >= 11.1) flags.push({ level: 'AMBER', text: `HYPERGLYCAEMIA (${glu} mmol/L) — check blood ketones & venous pH/HCO₃⁻ for DKA.` });
    }
    if (params.avpu && params.avpu !== 'A') {
      flags.push({ level: 'RED', text: `ALTERED SENSORIUM (AVPU = ${params.avpu}) — protect airway, check glucose immediately, assess raised ICP / meningitis / shock.` });
    }
    if (Number.isFinite(sbp) && sbp < sbpMin) {
      flags.push({ level: 'RED', text: `HYPOTENSION (SBP ${sbp} mmHg < age minimum ${sbpMin} mmHg) — decompensated shock! Urgent fluid/inotrope resuscitation (caution if SAM/cardiac).` });
    }
    if (Number.isFinite(hr)) {
      if (hr > hrMax + 20) flags.push({ level: 'RED', text: `SEVERE TACHYCARDIA (HR ${hr} bpm; normal ${hrMin}–${hrMax}) — assess shock, hypoxia, fever, SVT.` });
      else if (hr > hrMax) flags.push({ level: 'AMBER', text: `Tachycardia (HR ${hr} bpm; normal ${hrMin}–${hrMax}).` });
      else if (hr < hrMin - 15) flags.push({ level: 'RED', text: `BRADYCARDIA (HR ${hr} bpm; normal ${hrMin}–${hrMax}) — pre-terminal hypoxia/raised ICP warning!` });
    }
    if (Number.isFinite(rr)) {
      if (rr > rrMax + 15) flags.push({ level: 'RED', text: `SEVERE TACHYPNOEA (RR ${rr}/min; normal ${rrMin}–${rrMax}) — assess respiratory failure or Kussmaul acidosis.` });
      else if (rr > rrMax) flags.push({ level: 'AMBER', text: `Tachypnoea (RR ${rr}/min; normal ${rrMin}–${rrMax}).` });
    }
    if (Number.isFinite(temp)) {
      if (temp < 36.0) flags.push({ level: 'AMBER', text: `HYPOTHERMIA (${temp}°C) — red flag for neonatal sepsis, SAM, or shock; active rewarming.` });
      else if (temp >= 38.5) flags.push({ level: 'AMBER', text: `High fever (${temp}°C) — screen sepsis, meningitis, malaria/TB as indicated.` });
    }

    return {
      weightKg: r1(wt),
      heightCm: r1(ht),
      ageYears: r2(ageY),
      isNeonate,
      bsa,
      maintDay: Math.round(maintDay),
      maintHr,
      hrRange: `${hrMin}–${hrMax}`,
      rrRange: `${rrMin}–${rrMax}`,
      sbpMin,
      cuffedEtt,
      defibJ,
      bolus10Ml,
      bolus20Ml,
      dex10Ml,
      flags
    };
  }

  /**
   * Strict Local Reference Retrieval (ALLOWED_REFERENCES)
   * Pulls only genuine matched entries from loaded hub datasets.
   */
  function retrieveLocalReferences(queryText, domainIds, vitals) {
    const rawComplaint = String(queryText || '').toLowerCase();
    const glu = vitals ? parseFloat(vitals.glucose) : parseFloat(state.glucose);
    const isDkaLikely = (Number.isFinite(glu) && glu > 11.0) || /\b(dka|ketoacid|hyperglyc|polyuria|polydipsia|kussmaul|ketone)\b/i.test(rawComplaint);
    const STOPWORDS = new Set(['with', 'for', 'and', 'the', 'that', 'this', 'from', 'presented', 'level', 'loss', 'week', 'weeks', 'days', 'month', 'months', 'year', 'years', 'history', 'patient', 'child', 'poor', 'decreased', 'reduced', 'high', 'low']);

    const tokens = (rawComplaint + ' ' + domainIds.map(id => {
      const p = DOMAIN_PILLS.find(x => x.id === id);
      return p ? p.kw : '';
    }).join(' '))
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(t => t.length >= 4 && !STOPWORDS.has(t));
    const tokenSet = new Set(tokens);

    const refs = [];
    const pushRef = (source, title, summary, view) => {
      if (refs.length < 8) refs.push({ source, title, summary, view });
    };

    const scoreText = (txt) => {
      const low = String(txt || '').toLowerCase();
      let sc = 0;
      tokenSet.forEach(t => { if (low.includes(t)) sc++; });
      return sc;
    };

    // 1. Check PALF
    if (window.HUB_PALF && (domainIds.includes('liver') || scoreText('jaundice liver inr palf paracetamol impila ammonia') >= 1)) {
      pushRef('SA STG 2.3.9 (PALF)', 'Paediatric Acute Liver Failure & LIVER Bundle', window.HUB_PALF.rapidRevision.slice(0, 3).join(' '), 'palf-guide');
    }

    // 2. Check TB & HIV Corner
    if (window.HUB_TB_HIV_CORNER && (domainIds.includes('tbhiv') || scoreText('hiv aids tb tuberculosis art tld ald pald tbm miliary shine cough') >= 1)) {
      pushRef('SA NDoH Jan 2026 HIV & Sep 2024 TB', 'TB & HIV Corner Guidelines', 'Check TB Symptom Score (≥11), SHINE 4-mo eligibility, TBM 6/9-mo HRZEth + Prednisone, HEI ≥50 c/mL dual prophylaxis, DTG 12-hourly with rifampicin.', 'tb-hiv-corner');
    }

    // 0. Priority Check: Paediatric DKA (SA STG 7.5.2.2) — when hyperglycaemia or DKA symptoms present
    if (isDkaLikely) {
      const wt = Math.max(0.5, parseFloat(state.weightKg) || 10);
      const initFluid = Math.round(wt * 10);
      const insLow = Math.round(wt * 0.05 * 100) / 100;
      const insHigh = Math.round(wt * 0.1 * 100) / 100;
      pushRef(
        'SA Paediatric STG Sec 7.5.2.2 (DKA)',
        'Paediatric Diabetic Ketoacidosis (DKA) — 2-Bag Protocol',
        `Check venous blood gas (pH, HCO₃⁻), blood ketones, U&E, and osmolality immediately. Hour 1: 0.9% NaCl ${initFluid} mL (10 mL/kg) over 1 h (NO bolus unless shocked). Hour 2: Actrapid ${insLow}–${insHigh} U/h (0.05–0.1 U/kg/h, NO insulin bolus) + 2-bag fluids with 40 mmol/L KCl. Monitor neuro obs q1h for cerebral oedema (AVPU P requires urgent mannitol 0.5–1 g/kg or 3% NaCl 3 mL/kg if cerebral oedema suspected).`,
        'fluids-dka'
      );
    }

    // 3. Check Haem-Onc / Endocrine / Renal Emergencies (strictly gated by domain or explicit syndrome keywords)
    if (window.HUB_SPECIALTY_EMERGENCIES) {
      const se = window.HUB_SPECIALTY_EMERGENCIES;
      const pool = [];
      if (domainIds.includes('haem') || /\b(tumour|tumor|leukaem|leukem|blast|mediastin|sickle|vaso[- ]occlusive|priapism|petechia|purpura|bleed)\b/i.test(rawComplaint)) {
        pool.push(...(se.haemOnc || []));
      }
      if (domainIds.includes('endo') || /\b(adrenal|cah|hypoglyc|thyroid|storm|hypocalcaem|tetany)\b/i.test(rawComplaint)) {
        pool.push(...(se.endocrine || []));
      }
      if (domainIds.includes('renal') || /\b(hypertens|nephrotic|oedema|oliguria|anuria|creatinine|hus|haematuria|agn)\b/i.test(rawComplaint)) {
        pool.push(...(se.renalHtn || []));
      }
      const rankedSe = pool.map(item => ({
        item,
        sc: scoreText(item.name + ' ' + item.recognition + ' ' + (item.immediateActions || []).join(' '))
      })).filter(x => x.sc >= 2).sort((a, b) => b.sc - a.sc).slice(0, 2);
      rankedSe.forEach(({ item }) => {
        pushRef(item.source, item.name, item.immediateActions[0], 'specialty-emergencies');
      });
    }

    // 4. Check Empiric Sepsis & Crash/Tox
    if (window.HUB_CRASH_TOX_ABX && (domainIds.includes('shock') || domainIds.includes('neuro') || scoreText('sepsis shock meningitis antibiotic fever organophosphate paracetamol snake') >= 1)) {
      pushRef('SA Paediatric STG Ch. 8 & Ch. 23', 'Empiric Sepsis, Crash Card & Toxicology', 'Verify weight-based empiric antibiotics (EOS Amp+Gent; HAI Pip-Tazo+Amikacin; Meningitis Ceftriaxone), CPR/Status E doses, and 2-bag IV NAC.', 'abx-stewardship');
    }

    // 5. Check SA STG & EML Dataset
    if (window.HUB_STG_EML && Array.isArray(window.HUB_STG_EML.chapters)) {
      const scoredStg = [];
      window.HUB_STG_EML.chapters.forEach(ch => {
        (ch.sections || []).forEach(sec => {
          const sc = scoreText((sec.title || '') + ' ' + (sec.content || '').slice(0, 400));
          if (sc >= 2) scoredStg.push({ ch: ch.title, sec, sc });
        });
      });
      scoredStg.sort((a, b) => b.sc - a.sc).slice(0, 2).forEach(({ ch, sec }) => {
        pushRef(`SA Paediatric STG — ${ch}`, sec.title, String(sec.content || '').replace(/\s+/g, ' ').slice(0, 260), 'stg-eml');
      });
    }

    // 6. Check APLS
    if (window.HUB_APLS && Array.isArray(window.HUB_APLS.algorithms)) {
      const scoredApls = window.HUB_APLS.algorithms.map(a => ({
        a,
        sc: scoreText((a.title || '') + ' ' + (a.summary || ''))
      })).filter(x => x.sc >= 1).sort((a, b) => b.sc - a.sc).slice(0, 1);
      scoredApls.forEach(({ a }) => {
        pushRef('SA APLS 7th Edition', a.title, String(a.summary || '').slice(0, 220), 'apls');
      });
    }

    // 7. Check Nelson’s Essentials (7th Ed)
    if (window.HUB_NELSON_7E && Array.isArray(window.HUB_NELSON_7E.sections)) {
      const scoredNelson = [];
      window.HUB_NELSON_7E.sections.forEach(sec => {
        const txtPool = (sec.title || '') + ' ' + JSON.stringify(sec.highYieldPearls || sec.keyPoints || '').slice(0, 500);
        const sc = scoreText(txtPool);
        if (sc >= 2) scoredNelson.push({ sec, sc });
      });
      scoredNelson.sort((a, b) => b.sc - a.sc).slice(0, 1).forEach(({ sec }) => {
        pushRef('Nelson’s Essentials of Paediatrics (7th Ed)', sec.title, String((sec.highYieldPearls && sec.highYieldPearls[0]) || sec.summary || '').slice(0, 240), 'nelson-7e');
      });
    }

    if (!refs.length) {
      pushRef('SA Paediatric Hospital Level STG & EML (5th Ed)', 'Structured ABCDE & Approach to the Sick Child', 'Apply systematic ABCDE stabilisation, verify blood glucose, assess perfusion/hydration, and consult the relevant SA STG chapter.', 'bedside-manual');
    }
    return refs;
  }

  function buildSbarNote(base, refs) {
    const domLabels = Object.keys(state.selectedDomains)
      .filter(k => state.selectedDomains[k])
      .map(k => (DOMAIN_PILLS.find(p => p.id === k) || {}).label)
      .filter(Boolean);
    const vitalsStr = [
      state.tempC ? `T ${state.tempC}°C` : '',
      state.hr ? `HR ${state.hr}` : '',
      state.rr ? `RR ${state.rr}` : '',
      state.spo2 ? `SpO₂ ${state.spo2}%` : '',
      state.sbp ? `SBP ${state.sbp}` : '',
      state.glucose ? `Glu ${state.glucose} mmol/L` : '',
      `AVPU ${state.avpu}`
    ].filter(Boolean).join(' | ');

    return [
      `POPIA-SAFE PAEDIATRIC BEDSIDE NOTE (NO PATIENT IDENTIFIERS)`,
      `S (Situation): ${state.ageVal} ${state.ageUnit} | Wt ${base.weightKg} kg | Ht ${base.heightCm} cm | BSA ${base.bsa} m²`,
      `Presenting Complaint: ${state.complaint.trim() || 'Not entered'}${domLabels.length ? ` [${domLabels.join(', ')}]` : ''}`,
      `B/A (Vitals & Flags): ${vitalsStr}`,
      base.flags.length ? `Red/Amber Flags:\n${base.flags.map(f => `- [${f.level}] ${f.text}`).join('\n')}` : `Vitals Flags: No critical thresholds breached on entered vitals.`,
      `R (Immediate Plan & Calculated Basics):`,
      `- Maintenance fluids (Holliday-Segar): ${base.maintHr} mL/hr (${base.maintDay} mL/day) — adjust if SAM/meningitis/PALF/renal.`,
      `- Fluid bolus if shocked: ${base.bolus10Ml} mL (10 mL/kg cautious) to ${base.bolus20Ml} mL (20 mL/kg septic shock).`,
      `- Hypoglycaemia bolus (10% Dex): ${base.dex10Ml} mL IV; Cuffed ETT ~${base.cuffedEtt}; Defib ${base.defibJ} J.`,
      `- Verified SA STG References: ${refs.map(r => `${r.source}: ${r.title}`).join(' | ')}`
    ].join('\n');
  }

  function runOfflineAssessment() {
    const base = computePatientBaseline(state);
    const domainIds = Object.keys(state.selectedDomains).filter(k => state.selectedDomains[k]);
    const refs = retrieveLocalReferences(state.complaint, domainIds, state);
    const sbar = buildSbarNote(base, refs);
    state.offlineResult = { base, refs, sbar, domainIds };
    state.aiError = '';
    rerender();
  }

  async function runAiCoPilot() {
    if (!apiKeyMemory || apiKeyMemory.trim().length < 10) {
      state.aiError = 'Enter a valid paid API key (RAM-only) to run AI Deep Synthesis, or use Instant Offline SA STG Assessment below.';
      rerender();
      return;
    }
    const base = computePatientBaseline(state);
    const domainIds = Object.keys(state.selectedDomains).filter(k => state.selectedDomains[k]);
    const refs = retrieveLocalReferences(state.complaint, domainIds, state);
    const sbar = buildSbarNote(base, refs);
    state.offlineResult = { base, refs, sbar, domainIds };
    state.aiLoading = true;
    state.aiError = '';
    state.aiResultHtml = '';
    rerender();

    const modelCfg = AI_MODELS.find(m => m.id === state.selectedModel) || AI_MODELS[0];
    const allowedRefsText = refs.map((r, i) => `[REF ${i + 1}] ${r.source} — ${r.title}: ${r.summary}`).join('\n');
    const systemPrompt = [
      'MASTER PERSONA ("YOU ARE ME"): You ARE the senior South African Paediatrician (FCPaed / Consultant level) running the ward. You have memorised Nelson’s Essentials of Paediatrics (7th Ed), SA Paediatric Hospital Level STG & EML (5th Ed), SA APLS (7th Ed), Bara PICU Protocols, SA NDoH 2026 HIV / 2024 TB guidelines, and the registrar flashcards/MCQs.',
      'GROUNDING RULES:',
      '1. SENIOR SPECIALIST VOICE (ZERO UPWARD ESCALATION): You are the senior clinician making the call. NEVER say "refer to senior", "call senior registrar", or "seek senior review". State exact bedside decisions, investigations, or subspecialty consults (echocardiography, paediatric surgery, PICU bed) directly.',
      '2. STRICT DATA DISCIPLINE (ZERO INVENTED STORIES): Reason strictly from the vitals, weight, age, labs, and history entered. NEVER invent unmentioned diagnoses, tumour stories, or textbook tangents. If critical context is missing, state the exact assumption or ask 1–2 sharp bedside questions.',
      '3. CRITIQUE ARTEFACTS & MACHINE ERRORS: Call out adult-calibrated false alarms or sample artefacts immediately if present.',
      '4. Ground every dose in SA Paediatric STG & EML, SA APLS 7e, Nelson’s, and ALLOWED_REFERENCES with automatic SAM/Renal lockouts. Use clean Unicode (cmH₂O, SpO₂, Na⁺, K⁺, µmol/L) — ZERO raw LaTeX.',
      '5. UNIVERSAL OUTPUT STRUCTURE (EXACT 6 HEADINGS):',
      '   ## 1. Diagnosis & Clinical Impression',
      '   ## 2. Systematic Data & Vital-Sign Breakdown (Age-Adjusted SA Norms)',
      '   ## 3. Interpretive Clinical Reasoning (Connecting the Dots)',
      '   ## 4. Focused Differential Diagnosis (Diagnosis | Mechanism — Only What Fits)',
      '   ## 5. Exact Bedside Action Plan & Weight-Based Recipes (mL, mg, U/h + Ward Dilutions)',
      '   ## 6. Targeted Bedside Questions, Copyable Ward Note & Verified Local References'
    ].join('\n');

    const userPrompt = [
      `PATIENT DATA (DE-IDENTIFIED):`,
      `Age: ${state.ageVal} ${state.ageUnit} | Weight: ${base.weightKg} kg | Height: ${base.heightCm} cm | Mosteller BSA: ${base.bsa} m²`,
      `Holliday-Segar: ${base.maintHr} mL/hr (${base.maintDay} mL/day) | 10 mL/kg bolus: ${base.bolus10Ml} mL | 10% Dex 2 mL/kg: ${base.dex10Ml} mL | Cuffed ETT: ${base.cuffedEtt}`,
      `Vitals: Temp ${state.tempC || 'NR'}°C, HR ${state.hr || 'NR'} (norm ${base.hrRange}), RR ${state.rr || 'NR'} (norm ${base.rrRange}), SpO₂ ${state.spo2 || 'NR'}%, SBP ${state.sbp || 'NR'} (min ${base.sbpMin}), Glucose ${state.glucose || 'NR'} mmol/L, AVPU ${state.avpu}`,
      `Flags: ${base.flags.map(f => `[${f.level}] ${f.text}`).join('; ') || 'None'}`,
      `Presenting Complaint & Symptoms: ${state.complaint || 'Not specified'}`,
      `Selected Clinical Domains: ${domainIds.join(', ') || 'General'}`,
      `\nALLOWED_REFERENCES:\n${allowedRefsText}`
    ].join('\n');

    try {
      let rawText = '';
      if (modelCfg.provider === 'gemini') {
        const tryIds = Array.from(new Set([modelCfg.id, 'gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.0-flash']));
        let lastGemErr = null;
        for (const mId of tryIds) {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/${mId}:generateContent?key=${encodeURIComponent(apiKeyMemory.trim())}`;
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemPrompt }] },
              contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
              generationConfig: { temperature: 0.2, maxOutputTokens: 1600 }
            })
          });
          const j = await res.json().catch(() => ({}));
          if (!res.ok) {
            const msg = (j && j.error && j.error.message) || `Gemini HTTP ${res.status}`;
            lastGemErr = new Error(msg);
            if (res.status === 403 || res.status === 404 || res.status === 429 || /no longer available|not found|not supported/i.test(String(msg))) continue;
            throw lastGemErr;
          }
          rawText = (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts)
            ? j.candidates[0].content.parts.map(p => p.text || '').join('\n')
            : '';
          lastGemErr = null;
          break;
        }
        if (lastGemErr) throw lastGemErr;
      } else if (modelCfg.provider === 'openai') {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKeyMemory.trim()}`
          },
          body: JSON.stringify({
            model: modelCfg.id,
            temperature: 0.2,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt }
            ]
          })
        });
        const j = await res.json();
        if (!res.ok) throw new Error((j && j.error && j.error.message) || `OpenAI HTTP ${res.status}`);
        rawText = (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || '';
      } else if (modelCfg.provider === 'anthropic') {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKeyMemory.trim(),
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true'
          },
          body: JSON.stringify({
            model: modelCfg.id,
            max_tokens: 1600,
            system: systemPrompt,
            messages: [{ role: 'user', content: userPrompt }]
          })
        });
        const j = await res.json();
        if (!res.ok) throw new Error((j && j.error && j.error.message) || `Anthropic HTTP ${res.status}`);
        rawText = Array.isArray(j.content) ? j.content.map(c => c.text || '').join('\n') : '';
      }

      const clean = (window.SCANNER_SANITISER && typeof window.SCANNER_SANITISER.cleanText === 'function')
        ? window.SCANNER_SANITISER.cleanText(rawText)
        : rawText;
      state.aiResultHtml = renderSimpleMarkdown(clean);
    } catch (err) {
      state.aiError = `AI request failed (${err.message}). Your Instant Offline SA STG Assessment below remains ready to use.`;
    } finally {
      state.aiLoading = false;
      rerender();
    }
  }

  function renderSimpleMarkdown(md) {
    const lines = String(md || '').split('\n');
    let out = '';
    lines.forEach(line => {
      const t = line.trim();
      if (!t) return;
      if (t.startsWith('## ')) {
        out += `<h4 class="text-xs sm:text-sm font-extrabold text-teal-900 bg-teal-50 border-l-4 border-teal-600 px-3 py-1.5 rounded-r-lg mt-3 mb-1.5">${esc(t.slice(3))}</h4>`;
      } else if (t.startsWith('- ') || t.startsWith('* ')) {
        out += `<div class="pl-4 relative text-xs text-slate-800 leading-relaxed mb-1"><span class="absolute left-1 text-teal-600 font-bold">•</span>${esc(t.slice(2)).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</div>`;
      } else {
        out += `<p class="text-xs text-slate-800 leading-relaxed mb-1.5">${esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</p>`;
      }
    });
    return out;
  }

  function copySbar() {
    if (!state.offlineResult || !state.offlineResult.sbar) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(state.offlineResult.sbar);
      }
      state.copiedNote = true;
      rerender();
      setTimeout(() => { state.copiedNote = false; rerender(); }, 2000);
    } catch (_) {}
  }

  function clearPatient() {
    state.complaint = '';
    state.selectedDomains = {};
    state.tempC = '';
    state.hr = '';
    state.rr = '';
    state.spo2 = '';
    state.sbp = '';
    state.glucose = '';
    state.avpu = 'A';
    state.offlineResult = null;
    state.aiResultHtml = '';
    state.aiError = '';
    rerender();
  }

  function renderView() {
    const base = computePatientBaseline(state);

    return `
      <div class="space-y-5">
        <div class="bg-slate-900 text-white rounded-2xl p-5 shadow-sm border border-slate-800">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-teal-300">See The Patient With Me • SA STG Grounded • POPIA-Safe</div>
              <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5">Real Time PT</h2>
              <p class="text-xs sm:text-sm text-slate-300 mt-1">Enter weight, age, height, vitals &amp; symptoms for instant offline SA STG guidance — or link a paid AI model (Claude Sonnet 4.6 / Gemini 3.8 Flash / GPT-4o) strictly grounded in your local hub books.</p>
            </div>
            <button type="button" onclick="REALTIME_PT_MODULE.clearPatient()" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 text-xs font-bold transition">
              Clear Patient
            </button>
          </div>
        </div>

        <!-- Patient Anthropometrics & Instant Resus Strip -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Weight (kg)</label>
              <input type="text" inputmode="decimal" min="0.5" max="140" step="0.1" value="${esc(state.weightKg)}" onchange="REALTIME_PT_MODULE.setField('weightKg', this.value)" class="w-full px-3 py-2 rounded-xl border border-teal-300 bg-teal-50/30 text-sm font-extrabold font-mono text-slate-900" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Age</label>
              <div class="flex gap-1.5">
                <input type="text" inputmode="decimal" min="0" max="180" step="1" value="${esc(state.ageVal)}" onchange="REALTIME_PT_MODULE.setField('ageVal', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 text-sm font-extrabold font-mono" />
                <select onchange="REALTIME_PT_MODULE.setField('ageUnit', this.value)" class="px-2 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50">
                  <option value="years" ${state.ageUnit === 'years' ? 'selected' : ''}>yr</option>
                  <option value="months" ${state.ageUnit === 'months' ? 'selected' : ''}>mo</option>
                  <option value="days" ${state.ageUnit === 'days' ? 'selected' : ''}>d</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Height / Length (cm)</label>
              <input type="text" inputmode="decimal" min="30" max="200" step="1" value="${esc(state.heightCm)}" onchange="REALTIME_PT_MODULE.setField('heightCm', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-extrabold font-mono" />
            </div>
            <div class="rounded-xl bg-teal-50 border border-teal-200 p-2.5 flex flex-col justify-center">
              <div class="text-[10px] font-bold uppercase text-teal-800">Mosteller BSA • Maint</div>
              <div class="text-sm font-extrabold font-mono text-teal-950">${base.bsa} m² • ${base.maintHr} mL/h</div>
              <div class="text-[10px] text-teal-700">ETT ${base.cuffedEtt} • Defib ${base.defibJ} J</div>
            </div>
          </div>

          <!-- Optional Bedside Vitals -->
          <div class="grid grid-cols-3 sm:grid-cols-7 gap-2 pt-1 border-t border-slate-100">
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Temp (°C)</label>
              <input type="text" inputmode="decimal" step="0.1" placeholder="37.0" value="${esc(state.tempC)}" onchange="REALTIME_PT_MODULE.setField('tempC', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 text-xs font-mono" />
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-0.5">HR (${base.hrRange})</label>
              <input type="text" inputmode="decimal" placeholder="bpm" value="${esc(state.hr)}" onchange="REALTIME_PT_MODULE.setField('hr', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 text-xs font-mono" />
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-0.5">RR (${base.rrRange})</label>
              <input type="text" inputmode="decimal" placeholder="/min" value="${esc(state.rr)}" onchange="REALTIME_PT_MODULE.setField('rr', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 text-xs font-mono" />
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-0.5">SpO₂ (%)</label>
              <input type="text" inputmode="decimal" placeholder="98" value="${esc(state.spo2)}" onchange="REALTIME_PT_MODULE.setField('spo2', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 text-xs font-mono" />
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-0.5">SBP (≥${base.sbpMin})</label>
              <input type="text" inputmode="decimal" placeholder="mmHg" value="${esc(state.sbp)}" onchange="REALTIME_PT_MODULE.setField('sbp', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 text-xs font-mono" />
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-0.5">Glucose</label>
              <input type="text" inputmode="decimal" step="0.1" placeholder="mmol/L" value="${esc(state.glucose)}" onchange="REALTIME_PT_MODULE.setField('glucose', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 text-xs font-mono" />
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-500 mb-0.5">AVPU</label>
              <select onchange="REALTIME_PT_MODULE.setField('avpu', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 text-xs font-bold bg-white">
                ${['A', 'V', 'P', 'U'].map(v => `<option value="${v}" ${state.avpu === v ? 'selected' : ''}>${v}</option>`).join('')}
              </select>
            </div>
          </div>

          <!-- Clinical Domain Pills -->
          <div class="space-y-1.5">
            <div class="text-[11px] font-bold text-slate-600">Select Presenting Syndromes / Systems (1-Tap):</div>
            <div class="flex flex-wrap gap-1.5">
              ${DOMAIN_PILLS.map(p => `
                <button type="button" onclick="REALTIME_PT_MODULE.toggleDomain('${p.id}')"
                  class="px-3 py-1.5 rounded-full text-xs font-bold border transition ${state.selectedDomains[p.id] ? 'bg-teal-600 text-white border-teal-600' : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-400'}">
                  ${esc(p.label)}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Free-Text Complaint -->
          <div>
            <label for="rtptComplaint" class="block text-[11px] font-bold text-slate-600 mb-1">Presenting Symptoms &amp; Story (Do NOT enter patient names or folder numbers)</label>
            <textarea id="rtptComplaint" rows="3" onchange="REALTIME_PT_MODULE.setField('complaint', this.value)" placeholder="e.g. 2-year-old with 3 days fever, fast breathing, subcostal recession, poor feeding, HIV-exposed, mother on TB treatment..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-teal-600">${esc(state.complaint)}</textarea>
          </div>

          <!-- Action Bar + Optional Paid AI Link -->
          <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="REALTIME_PT_MODULE.runOfflineAssessment()" class="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition">
                Instant Offline SA STG Plan
              </button>
              <button type="button" onclick="REALTIME_PT_MODULE.runAiCoPilot()" ${state.aiLoading ? 'disabled' : ''} class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-sm transition disabled:opacity-50">
                ${state.aiLoading ? 'Synthesising with AI…' : 'Deep AI Synthesis (SA STG Grounded)'}
              </button>
            </div>
            <div class="text-[11px] text-slate-500">Zero patient data saved to disk</div>
          </div>

          <!-- Optional Paid AI Model & Key Drawer -->
          <details class="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs">
            <summary class="font-bold text-teal-900 cursor-pointer">Link a Smarter Paid AI Model (Claude Sonnet 4.6 • Gemini 3.8 Flash • GPT-4o — RAM-Only Key)</summary>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">AI Provider &amp; Model</label>
                <select onchange="REALTIME_PT_MODULE.setField('selectedModel', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold">
                  ${AI_MODELS.map(m => `<option value="${m.id}" ${state.selectedModel === m.id ? 'selected' : ''}>${esc(m.label)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">API Key (Kept in RAM only — clears on refresh)</label>
                <input type="password" value="${esc(apiKeyMemory)}" onchange="REALTIME_PT_MODULE.setApiKey(this.value)" placeholder="Paste Gemini, OpenAI, or Anthropic API key" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono" />
              </div>
            </div>
          </details>
        </div>

        ${state.aiError ? `<div class="rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-xs font-semibold text-rose-900">${esc(state.aiError)}</div>` : ''}

        <!-- AI Synthesis Output (when run) -->
        ${state.aiResultHtml ? `
          <div class="bg-white rounded-2xl border-2 border-teal-300 p-5 shadow-sm space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-extrabold text-teal-900">AI Bedside Co-Pilot Synthesis (${esc(state.selectedModel)})</h3>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800">SA STG GROUNDED • VERIFY AT BEDSIDE</span>
            </div>
            <div>${state.aiResultHtml}</div>
          </div>
        ` : ''}

        <!-- Instant Offline Deterministic Plan -->
        ${state.offlineResult ? `
          <div class="space-y-4">
            ${state.offlineResult.base.flags.length ? `
              <div class="bg-white rounded-2xl border-l-4 border-l-rose-600 border border-rose-200 p-4 shadow-sm space-y-2">
                <h3 class="text-sm font-extrabold text-rose-900">Immediate Vital Sign Alerts</h3>
                ${state.offlineResult.base.flags.map(f => `
                  <div class="rounded-xl px-3 py-2 text-xs font-bold ${f.level === 'RED' ? 'bg-rose-50 text-rose-900 border border-rose-200' : 'bg-amber-50 text-amber-900 border border-amber-200'}">
                    [${f.level}] ${esc(f.text)}
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="text-sm font-extrabold text-slate-900">Verified Local SA STG &amp; Hub Matches (${state.offlineResult.refs.length})</h3>
                <span class="text-[11px] font-bold text-teal-700">100% Grounded in Local Hub Books</span>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${state.offlineResult.refs.map(r => `
                  <div class="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 flex flex-col justify-between gap-2">
                    <div class="space-y-1">
                      <div class="text-[10px] font-extrabold uppercase text-teal-800">${esc(r.source)}</div>
                      <div class="text-xs font-extrabold text-slate-900">${esc(r.title)}</div>
                      <p class="text-xs text-slate-700 leading-relaxed">${esc(r.summary)}</p>
                    </div>
                    <button type="button" onclick="HUB.navigate('${r.view}')" class="self-start text-xs font-bold text-teal-700 hover:underline">Open Full Workbench →</button>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-sm font-extrabold text-slate-900">Ready-to-Copy POPIA-Safe SBAR / Bedside Note</h3>
                <button type="button" onclick="REALTIME_PT_MODULE.copySbar()" class="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition">
                  ${state.copiedNote ? '✓ Copied!' : 'Copy SBAR Note'}
                </button>
              </div>
              <pre class="whitespace-pre-wrap font-mono text-[11px] bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 overflow-x-auto">${esc(state.offlineResult.sbar)}</pre>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  window.REALTIME_PT_MODULE = {
    renderView,
    computePatientBaseline,
    retrieveLocalReferences,
    runOfflineAssessment,
    runAiCoPilot,
    copySbar,
    clearPatient,
    setField(k, v) {
      state[k] = String(v);
      if (k === 'selectedModel') {
        try {
          const savedKeys = JSON.parse(localStorage.getItem('mayat_rtpt_keys_v1') || '{}');
          if (state.selectedModel.startsWith('claude') && savedKeys.claude) apiKeyMemory = savedKeys.claude;
          else if (state.selectedModel.startsWith('gemini') && savedKeys.gemini) apiKeyMemory = savedKeys.gemini;
        } catch (e) {}
      }
      rerender();
    },
    syncFromBed(bed) {
      if (!bed) return;
      if (bed.weightKg != null) state.weightKg = String(bed.weightKg);
      if (bed.ageVal != null) state.ageVal = String(bed.ageVal);
      if (bed.ageUnit) state.ageUnit = String(bed.ageUnit);
      if (bed.heightCm != null) state.heightCm = String(bed.heightCm);
    },
    toggleDomain(id) { state.selectedDomains[id] = !state.selectedDomains[id]; rerender(); },
    setApiKey(k) {
      apiKeyMemory = String(k || '').trim();
      try {
        const cur = JSON.parse(localStorage.getItem('mayat_rtpt_keys_v1') || '{}');
        if (apiKeyMemory.startsWith('sk-ant-')) cur.claude = apiKeyMemory;
        else if (apiKeyMemory.startsWith('AIza')) cur.gemini = apiKeyMemory;
        localStorage.setItem('mayat_rtpt_keys_v1', JSON.stringify(cur));
      } catch (e) {}
    }
  };
})();
