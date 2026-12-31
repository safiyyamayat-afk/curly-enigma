/* ============================================================================
 * MAYAT STUDY HUB v30.0 — SOUTH AFRICAN STG-FIRST NEONATOLOGY HUB
 * Tier 1 Authority: SA Paediatric Hospital Level STGs & EML (5th Ed, Jul 2026) Ch. 19
 * Tier 2 Depth: Gomella's Neonatology (8th Ed.) — Pathophysiology, Procedures & On-Call
 * Unified 7 Sub-Sections • Standard vs Deep Dive • SI Units First • 7 Calculator Suites
 * ============================================================================ */
(function () {
  'use strict';

  const ui = {
    section: 'conditions',       // conditions | oncall | perinatal | procedures | formulary | calculators | norms
    calcTab: 'bilirubin',
    nipe: {}, nipeFlags: {}, nipeName: 'Baby', nipeGa: '39', nipeWt: '3200',        // growth | fluids | resus | resp | scores | bilirubin | drugconv
    depth: 'standard',           // standard | deep
    selectedCondition: 'neo-jaundice',
    condFilter: '',
    drugFilter: '',
    customQuery: '',
    revealedRecall: {},

    // 1. Growth & Age
    gaWks: '38',
    gaDays: '0',
    pnaDays: '5',
    bwGrams: '2800',
    currGrams: '2640',
    prevGrams: '2580',
    gainDays: '3',

    // 2. Fluids, GIR, Dextrose Mixer, Feeds & UOP
    girWt: '',
    tfiMlKgDay: '120',
    dexPct: '10',
    mixTargetPct: '12.5',
    mixTotalMl: '200',
    mixBasePct: '10',
    feedMlKgDay: '150',
    feedIntervalH: '3',
    feedKcalPer100Ml: '67',
    uopMl: '36',
    uopHours: '12',

    // 3. Airway, Resuscitation & Lines
    resusWt: '',
    resusGa: '32',

    // 4. Respiratory & Oxygenation
    respFio2: '0.50',
    respMap: '12',
    respPao2Kpa: '8.5',
    respPaco2Kpa: '5.5',
    respUnit: 'kPa',
    respAltitude: 'jhb', // 'jhb' (578 mmHg Highveld) | 'sea' (713 mmHg Coastal)             // kPa | mmHg
    silverman: { chest: 0, intercostal: 0, xiphoid: 0, nares: 0, grunt: 0 },
    downes: { rr: 0, cyanosis: 0, retractions: 0, grunting: 0, airEntry: 0 },

    // 5. Clinical Scores (Thompson, Apgar, Ballard, NAS, N-PASS)
    scoreSub: 'thompson',        // thompson | apgar | ballard | nas | npass
    thompson: { tone: 0, consciousness: 0, fits: 0, posture: 0, moro: 0, grasp: 0, suck: 0, respiration: 0, fontanelle: 0 },
    coolGa: '38',
    coolBwG: '3100',
    coolAgeHrs: '3',
    apgar: { appearance: 2, pulse: 2, grimace: 2, activity: 2, respiration: 2 },
    ballardTotal: '30',
    nasScore1: '7',
    nasScore2: '9',
    nasScore3: '8',
    npass: { crying: 0, behaviour: 0, facial: 0, tone: 0, vitals: 0 },

    // 6. Bilirubin / Jaundice (SA STG Ch. 19)
    pnaHrs: '48',
    tsbUmol: '260',
    jaundiceRisk: 'standard',    // standard | highrisk

    // 7. Drug & Infusion Converters
    convWt: '',
    convDoseMgKg: '50',
    convDoseUnit: 'mg/kg',       // mg/kg | mcg/kg
    convStockMg: '100',
    convStockMl: '1',
    infWt: '',
    infMode: 'doseToRate',       // doseToRate | rateToDose
    infDoseMcgKgMin: '10',
    infRateMlHr: '1.0',
    infDrugMgInSyringe: '36',
    infSyringeVolMl: '50'
  };

  let customConditions = [];
  try {
    const saved = localStorage.getItem('mayat_neo_v30_custom');
    if (saved) customConditions = JSON.parse(saved) || [];
  } catch (e) {}

  function saveCustom() {
    try { localStorage.setItem('mayat_neo_v30_custom', JSON.stringify(customConditions.slice(0, 30))); } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function fmt(n, d) {
    if (!Number.isFinite(n)) return '—';
    return n.toFixed(d == null ? 1 : d);
  }

  function num(v, fallback) {
    if (window.HUB_CALC && typeof window.HUB_CALC.safeNum === 'function') {
      const n = window.HUB_CALC.safeNum(v);
      return n !== null ? n : (fallback == null ? 0 : fallback);
    }
    if (v === '' || v === null || v === undefined) return fallback == null ? 0 : fallback;
    const n = Number(String(v).replace(',', '.').trim());
    return Number.isFinite(n) ? n : (fallback == null ? 0 : fallback);
  }
  function reqNeoWt(v) {
    if (window.HUB_CALC && typeof window.HUB_CALC.requireWeight === 'function') {
      return window.HUB_CALC.requireWeight(v, 0.4, 15);
    }
    const n = num(v, NaN);
    if (!Number.isFinite(n) || n < 0.4 || n > 15) return { valid: false, error: 'Enter a valid neonatal weight (0.4–15 kg) — no silent default assumed.' };
    return { valid: true, weightKg: n };
  }

  function getDB() {
    return window.HUB_NEONATOLOGY_V30 || {
      meta: {}, conditions: [], onCallProblems: [], perinatalCare: [],
      procedures: [], emergencyDrDrugs: [], formulary: [], notInStgBlock: [], referenceNorms: {}
    };
  }

  function getAllConditions() {
    return (getDB().conditions || []).concat(customConditions);
  }

  // ==========================================================================
  // PURE CALCULATION ENGINES (WITH SAFETY GUARDS)
  // ==========================================================================

  // 1. Age, Growth & Anthropometry
  function calcGrowth() {
    const gaW = Math.min(44, Math.max(22, num(ui.gaWks, 38)));
    const gaD = Math.min(6, Math.max(0, num(ui.gaDays, 0)));
    const pnaD = Math.max(0, num(ui.pnaDays, 5));
    const bwG = num(ui.bwGrams, 2800);
    const curG = num(ui.currGrams, 2640);
    const prevG = num(ui.prevGrams, 2580);
    const gDays = Math.max(1, num(ui.gainDays, 3));

    const warnings = [];
    if (bwG > 0 && bwG < 300) warnings.push('UNIT GUARD: Birthweight <300 g entered — did you enter kilograms (kg) instead of grams (g)?');
    if (bwG > 6500) warnings.push('UNIT GUARD: Birthweight >6500 g — verify value in grams.');
    if (curG > 0 && curG < 300) warnings.push('UNIT GUARD: Current weight <300 g — confirm grams (not kg).');

    const totalPmaDays = gaW * 7 + gaD + pnaD;
    const pmaWks = Math.floor(totalPmaDays / 7);
    const pmaRemDays = totalPmaDays % 7;

    const pretermDeficitDays = Math.max(0, (40 * 7) - (gaW * 7 + gaD));
    const corrDays = pnaD - pretermDeficitDays;
    const corrLabel = corrDays < 0
      ? `Pre-term (${Math.floor(totalPmaDays / 7)}w+${totalPmaDays % 7}d PMA; ${Math.abs(corrDays)}d before EDD)`
      : `${Math.floor(corrDays / 7)} wks ${corrDays % 7} days corrected`;

    const pctLoss = bwG > 0 ? ((bwG - curG) / bwG) * 100 : 0;
    const avgWtKg = Math.max(0.3, ((curG + prevG) / 2) / 1000);
    const dailyGainGKgDay = ((curG - prevG) / gDays) / avgWtKg;

    const lossStatus = pctLoss > 15 ? 'CRITICAL (>15% loss — evaluate dehydration, hypernatraemia & feeding failure)'
      : pctLoss > 10 ? 'CAUTION (>10% loss — reassess hydration/feeding; acceptable up to 10–15% in ELBW)'
      : pctLoss >= 0 ? 'Expected early postnatal weight loss (≤10% term / ≤15% preterm)'
      : 'Above birthweight (gaining)';

    const gainStatus = dailyGainGKgDay >= 15 && dailyGainGKgDay <= 25 ? 'Optimal preterm catch-up gain (target 15–20 g/kg/day)'
      : dailyGainGKgDay < 15 ? 'Suboptimal gain (<15 g/kg/day — review calories, anaemia, PDA, sepsis, Na+)'
      : 'Rapid weight gain (>25 g/kg/day — check for fluid overload/oedema)';

    return { gaW, gaD, pnaD, pmaWks, pmaRemDays, corrLabel, bwG, curG, pctLoss, dailyGainGKgDay, lossStatus, gainStatus, warnings };
  }

  // 2. Fluids, GIR, Dextrose Mixer, Enteral Feeds & UOP (preserves calcGir() API!)
  function calcGir(wtArg, tfiArg, dexArg, targetArg, totalMlArg, baseArg) {
    const rawIn = wtArg != null ? wtArg : ui.girWt;
    const rawNum = num(rawIn, NaN);
    const warnings = [];
    if (Number.isFinite(rawNum) && rawNum > 12) {
      warnings.push('UNIT GUARD: Weight >12 kg entered — did you enter grams (g) instead of kilograms (kg)? Divide grams by 1000!');
    }
    const wChk = reqNeoWt(rawIn);
    if (!wChk.valid) {
      return { valid: false, error: wChk.error, warnings: warnings.length ? warnings : [wChk.error], wt: 0, tfi: 0, dex: 0, totalMlDay: 0, rateMlHr: 0, gir: 0, centralLineRequired: false, dexBolus25: 0, targetPct: 0, totalMixMl: 0, basePct: 0, vol50: 0, volBase: 0, lineWarn: '', feedTfi: 0, intervalH: 3, feedsPerDay: 8, mlPerFeed: 0, kcalPer100: 67, kcalKgDay: 0, uopMlKgHr: 0, uopStatus: '' };
    }
    const wt = wChk.weightKg;

    const tfi = Math.max(20, Math.min(240, num(tfiArg != null ? tfiArg : ui.tfiMlKgDay, 120)));
    const dex = Math.max(5, Math.min(25, num(dexArg != null ? dexArg : ui.dexPct, 10)));
    const totalMlDay = wt * tfi;
    const rateMlHr = totalMlDay / 24;
    // SA STG Ch. 19.7.2 exact formula: GIR = (% dex × mL/hr) / (weight kg × 6)
    const gir = (dex * rateMlHr) / (wt * 6);
    const dexBolus25 = wt * 2.5; // SA STG 19.7.2: 2.5 mL/kg 10% Dex

    const targetPct = Math.max(5, Math.min(25, num(ui.mixTargetPct, 12.5)));
    const totalMixMl = Math.max(20, Math.min(1000, num(ui.mixTotalMl, 200)));
    const basePct = Math.max(0, Math.min(10, num(ui.mixBasePct, 10)));
    const highPct = 50;
    let vol50 = 0, volBase = totalMixMl;
    if (targetPct > basePct && highPct > basePct) {
      vol50 = totalMixMl * (targetPct - basePct) / (highPct - basePct);
      volBase = totalMixMl - vol50;
    }

    const lineWarn = dex > 12.5 || targetPct > 12.5
      ? 'CENTRAL LINE MANDATORY (UVC/PICC): Dextrose >12.5% causes peripheral extravasation necrosis [SA STG 19.7.2].'
      : 'Peripheral IV safe (≤12.5% dextrose).';

    // Enteral feeds & UOP
    const feedTfi = Math.max(10, Math.min(220, num(ui.feedMlKgDay, 150)));
    const intervalH = Math.max(1, Math.min(6, num(ui.feedIntervalH, 3)));
    const feedsPerDay = 24 / intervalH;
    const mlPerFeed = (wt * feedTfi) / feedsPerDay;
    const kcalPer100 = Math.max(40, Math.min(120, num(ui.feedKcalPer100Ml, 67)));
    const kcalKgDay = (feedTfi * kcalPer100) / 100;

    const uopMl = Math.max(0, num(ui.uopMl, 36));
    const uopHrs = Math.max(1, num(ui.uopHours, 12));
    const uopMlKgHr = uopMl / (wt * uopHrs);
    const uopStatus = uopMlKgHr < 1 ? 'OLIGURIA (<1 mL/kg/hr — evaluate dehydration, AKI, SIADH, PUV)'
      : uopMlKgHr > 5 ? 'POLYURIA (>5 mL/kg/hr — check osmotic diuresis/hyperglycaemia, overhydration)'
      : 'Normal neonatal urine output (1–4 mL/kg/hr)';

    const centralLineRequired = dex > 12.5 || targetPct > 12.5;
    return {
      valid: true,
      wt, tfi, dex, totalMlDay, rateMlHr, gir: +gir.toFixed(2), centralLineRequired, dexBolus25,
      targetPct, totalMixMl, basePct, vol50, volBase, lineWarn,
      feedTfi, intervalH, feedsPerDay, mlPerFeed, kcalPer100, kcalKgDay,
      uopMlKgHr, uopStatus, warnings
    };
  }

  // 3. Airway, Resuscitation & Lines (preserves calcResus() API!)
  function calcResus(wtArg, gaArg) {
    const rawIn = wtArg != null ? wtArg : ui.resusWt;
    const rawNum = num(rawIn, NaN);
    const warnings = [];
    if (Number.isFinite(rawNum) && rawNum > 12) {
      warnings.push('UNIT GUARD: Weight >12 kg entered — did you enter grams instead of kg?');
    }
    const wChk = reqNeoWt(rawIn);
    if (!wChk.valid) {
      return { valid: false, error: wChk.error, warnings: warnings.length ? warnings : [wChk.error] };
    }
    const wt = Math.min(6.5, wChk.weightKg);
    const ga = Math.max(23, Math.min(43, num(gaArg != null ? gaArg : ui.resusGa, 32)));

    const ettSize = wt < 1.0 ? '2.5 mm' : wt < 2.0 ? '3.0 mm' : wt < 3.0 ? '3.5 mm' : '3.5–4.0 mm';
    const ettDepthLip = +(wt + 6).toFixed(1);
    const blade = wt < 1.0 ? 'Miller 00' : wt < 2.5 ? 'Miller 0' : 'Miller 1';
    const uvcDepth = +(1.5 * wt + 5.5).toFixed(1);
    const uacHigh = +(3 * wt + 9).toFixed(1);
    const uacLow = +(wt + 7).toFixed(1);
    const uvcSize = wt < 1.5 ? '3.5 Fr' : '5.0 Fr';

    // SA STG Ch. 19.1 exact doses
    const adrenIvMl = +(wt * 0.1).toFixed(2);         // 0.1 mL/kg of 1:10 000 IV
    const adrenEtMl = +(wt * 1.0).toFixed(2);         // 1.0 mL/kg of 1:10 000 ET
    const nsBolus10 = +(wt * 10).toFixed(1);          // 10 mL/kg
    const nsBolus20 = +(wt * 20).toFixed(1);          // 20 mL/kg
    const dex10Bolus = +(wt * 2.5).toFixed(1);        // 2.5 mL/kg (250 mg/kg) SA STG 19.7.2
    const naloxoneMg = +(wt * 0.1).toFixed(2);        // 0.1 mg/kg SA STG 19.1
    const vitKMg = ga < 37 ? '0.5 mg IM' : '1.0 mg IM';
    const initFio2 = ga < 35 ? '21–30% O2 (titrate to SpO2 target)' : '21% Room Air (titrate to SpO2 target)';

    return {
      valid: true,
      wt, ga, ettSize, ettDepthLip, ettDepthCm: ettDepthLip, blade,
      uvcDepth, uvcDepthCm: uvcDepth, uacHigh, uacLow, uvcSize,
      adrenIvMl, adrenEtMl, nsBolus10, nsBolus20, dex10Bolus, dex10BolusMl: dex10Bolus,
      naloxoneMg, vitKMg, initFio2, warnings
    };
  }

  // 4. Respiratory & Oxygenation (OI, A-a Gradient, P/F, Silverman-Anderson, Downes)
  function calcRespScores() {
    const fio2 = Math.max(0.21, Math.min(1.0, num(ui.respFio2, 0.50)));
    const map = Math.max(2, Math.min(30, num(ui.respMap, 12)));
    const isKpa = ui.respUnit === 'kPa';
    const rawPao2 = Math.max(1, num(ui.respPao2Kpa, 8.5));
    const rawPaco2 = Math.max(1, num(ui.respPaco2Kpa, 5.5));
    const warnings = [];
    if (isKpa && rawPao2 > 35) warnings.push('UNIT GUARD: PaO2 >35 entered in kPa mode — did you mean mmHg? (1 kPa = 7.5 mmHg)');
    if (!isKpa && rawPao2 < 20) warnings.push('UNIT GUARD: PaO2 <20 entered in mmHg mode — did you mean kPa?');

    const pao2MmHg = isKpa ? rawPao2 * 7.5 : rawPao2;
    const paco2MmHg = isKpa ? rawPaco2 * 7.5 : rawPaco2;
    const pao2Kpa = pao2MmHg / 7.5;

    const oi = (fio2 * 100 * map) / Math.max(1, pao2MmHg);
    const pfRatio = pao2MmHg / fio2;
    // Alveolar gas equation: Johannesburg / Highveld (~1,750 m, Pb-PH2O = 578 mmHg) vs Sea Level (713 mmHg)
    const isJhb = ui.respAltitude !== 'sea';
    const pbEff = isJhb ? 578 : 713;
    const pAo2 = fio2 * pbEff - (paco2MmHg / 0.8);
    const aaMmHg = Math.max(0, pAo2 - pao2MmHg);
    const aaKpa = aaMmHg / 7.5;

    const oiInterp = oi >= 25 ? 'SEVERE hypoxaemic respiratory failure / PPHN (OI ≥25 — urgent tertiary NICU / iNO / HFOV referral)'
      : oi >= 15 ? 'Moderate-to-Severe hypoxaemia (OI 15–24 — escalate ventilation / consider PPHN)'
      : oi >= 8 ? 'Mild-to-Moderate oxygenation impairment (OI 8–14)'
      : 'Acceptable oxygenation (OI <8)';

    const silvTotal = Object.values(ui.silverman).reduce((a, b) => a + (Number(b) || 0), 0);
    const silvInterp = silvTotal >= 7 ? 'Severe respiratory distress (≥7 — impending failure / intubate)'
      : silvTotal >= 4 ? 'Moderate respiratory distress (4–6 — nCPAP / surfactant assessment)'
      : silvTotal >= 1 ? 'Mild respiratory distress (1–3)' : 'No respiratory distress (0)';

    const downesTotal = Object.values(ui.downes).reduce((a, b) => a + (Number(b) || 0), 0);
    const downesInterp = downesTotal >= 7 ? 'Impending respiratory failure (≥7 — blood gas & intubation)'
      : downesTotal >= 4 ? 'Moderate respiratory distress (4–6 — CPAP / O2 & blood gas)'
      : 'Mild / No distress (0–3)';

    return { fio2, map, pao2MmHg, pao2Kpa, paco2MmHg, isJhb, pbEff, pAo2, oi, pfRatio, aaMmHg, aaKpa, oiInterp, silvTotal, silvInterp, downesTotal, downesInterp, warnings };
  }

  // 5. Clinical Scores (SA STG Thompson Score + Cooling, Apgar, Ballard, NAS, N-PASS)
  function calcThompson() {
    const t = ui.thompson;
    const total = Object.values(t).reduce((a, b) => a + (Number(b) || 0), 0);
    let stage = 'Normal (0)', severity = 'normal', action = 'No encephalopathy — routine newborn care.';
    if (total >= 1 && total <= 10) {
      stage = 'Mild HIE (Thompson 1–10)';
      severity = 'mild';
      action = 'Nurse at lower range of neutral thermal environment; strictly avoid hyperthermia; serial daily Thompson scoring; favourable prognosis [SA STG 19.6.1].';
    } else if (total >= 11 && total <= 14) {
      stage = 'Moderate HIE (Thompson 11–14)';
      severity = 'moderate';
      action = 'Admit NICU/High Care; assess URGENTLY for Therapeutic Hypothermia if ≥36 wks, ≥2000 g, <6h old (33.5–34.5°C × 72h, rewarm 0.5°C/hr); restrict fluids to 40 mL/kg/day × 24–48h [SA STG 19.6.1].';
    } else if (total >= 15) {
      stage = 'Severe HIE (Thompson ≥15)';
      severity = 'severe';
      action = 'Severe HIE (high risk of mortality/neurodisability). Admit NICU, airway/ventilation support, seizure control (Phenobarbitone), fluid restrict 40 mL/kg/day, specialist cooling & neuro-prognostication consult [SA STG 19.6.1].';
    }
    const ga = num(ui.coolGa, 38), bw = num(ui.coolBwG, 3100), hrs = num(ui.coolAgeHrs, 3);
    const coolEligible = ga >= 36 && bw >= 2000 && hrs <= 6 && total >= 7;
    const coolReasons = [];
    if (ga < 36) coolReasons.push('GA <36 wks (SA STG exclusion)');
    if (bw < 2000) coolReasons.push('Birthweight <2000 g (SA STG exclusion)');
    if (hrs > 6) coolReasons.push('Age >6 hours (cooling window closed)');
    return {
      total, max: 22, stage, severity, action, coolEligible, coolReasons,
      ref: 'SA Paediatric Hospital Level STG & EML (Jul 2026) Ch. 19.6.1 — Thompson et al., Acta Paediatr 1997;86:757–761'
    };
  }

  function calcClinicalScores() {
    const thompson = calcThompson();
    const apgarTotal = Object.values(ui.apgar).reduce((a, b) => a + (Number(b) || 0), 0);
    const apgarInterp = apgarTotal >= 7 ? 'Normal / Vigorous (7–10)'
      : apgarTotal >= 4 ? 'Moderately depressed (4–6 — continue resuscitation/PPV)'
      : 'Severely depressed (0–3 — urgent full resuscitation; NEVER delay resus waiting for 1-min Apgar!)';

    // New Ballard Score: GA (weeks) = (2 × score + 120) / 5
    const bScore = Math.max(-10, Math.min(50, num(ui.ballardTotal, 30)));
    const ballardGa = (2 * bScore + 120) / 5;

    const nas1 = num(ui.nasScore1, 7), nas2 = num(ui.nasScore2, 9), nas3 = num(ui.nasScore3, 8);
    const nasAvg3 = (nas1 + nas2 + nas3) / 3;
    const nasAction = (nas1 >= 8 && nas2 >= 8 && nas3 >= 8) || nas1 >= 12 || nas2 >= 12 || nas3 >= 12
      ? 'PHARMACOTHERAPY INDICATED (3 consecutive scores ≥8 or 2 scores ≥12): Morphine sulphate 100 mcg/kg oral/IV stat per SA STG 19.10 + non-pharmacological soothing.'
      : 'Continue non-pharmacological care (swaddling, quiet dim room, on-demand feeds) & 4-hourly Modified Finnegan scoring × ≥72h [SA STG 19.10].';

    const npassTotal = Object.values(ui.npass).reduce((a, b) => a + (Number(b) || 0), 0);
    const npassInterp = npassTotal > 3 ? `Pain intervention indicated (N-PASS ${npassTotal}/10 — non-pharmacological sucrose/containment + consider analgesia)` : `Comfortable / minimal pain (N-PASS ${npassTotal}/10)`;

    return { thompson, apgarTotal, apgarInterp, bScore, ballardGa, nasAvg3, nasAction, npassTotal, npassInterp };
  }

  // 6. Bilirubin / Jaundice Calculator (SA STG Ch. 19.2.1 — Horn et al. SAMJ 2006 / NICE-aligned SI µmol/L)
  function calcBilirubin(gaArg, hrsArg, tsbArg) {
    const rawGa = num(gaArg != null ? gaArg : ui.gaWks, 38);
    const rawHrs = num(hrsArg != null ? hrsArg : ui.pnaHrs, 48);
    const rawTsb = num(tsbArg != null ? tsbArg : ui.tsbUmol, 260);
    if (rawGa < 22 || rawGa > 44 || rawHrs < 0 || rawTsb < 0) {
      return { valid: false, warnings: ['Invalid input: GA must be 22–44 wks, PNA hours ≥ 0, TSB ≥ 0 µmol/L.'] };
    }
    const ga = Math.round(rawGa);
    const hrs = Math.min(336, rawHrs);
    const tsb = rawTsb;
    const highRisk = ui.jaundiceRisk === 'highrisk';
    const warnings = [];
    if (tsb > 0 && tsb < 30) warnings.push('UNIT GUARD: TSB <30 µmol/L entered — did you enter US mg/dL? Multiply mg/dL × 17.1 to convert to SI µmol/L!');

    // SA STG Ch. 19 (Horn et al., SAMJ 2006) / NICE GA-stratified SI µmol/L piecewise thresholds
    function interp(pts, h) {
      if (h <= pts[0][0]) return pts[0][1];
      for (let i = 1; i < pts.length; i++) {
        if (h <= pts[i][0]) {
          const [h0, v0] = pts[i - 1], [h1, v1] = pts[i];
          return Math.round(v0 + (v1 - v0) * ((h - h0) / (h1 - h0)));
        }
      }
      return pts[pts.length - 1][1];
    }
    let photoThresh, exchThresh;
    if (ga >= 38) {
      const ptPts = highRisk ? [[0, 100], [24, 175], [48, 225], [72, 275], [96, 300]] : [[0, 100], [24, 200], [48, 250], [72, 300], [96, 350]];
      const exPts = highRisk ? [[0, 100], [24, 250], [48, 300], [72, 350], [96, 400]] : [[0, 100], [24, 300], [48, 350], [72, 400], [96, 450]];
      photoThresh = interp(ptPts, hrs);
      exchThresh = interp(exPts, hrs);
    } else {
      const ptCap = Math.max(120, ga * 10 - 100);
      const exCap = Math.max(200, ga * 10);
      photoThresh = interp([[0, 40], [24, Math.round(ptCap * 0.6)], [48, Math.round(ptCap * 0.8)], [72, ptCap]], hrs);
      exchThresh = interp([[0, 80], [24, Math.round(exCap * 0.65)], [48, Math.round(exCap * 0.85)], [72, exCap]], hrs);
    }

    let zone = 'Below Phototherapy Threshold', status = 'observe', severity = 'ok', action = 'Observe feeding/hydration; repeat TSB in 12–24h if rising or <72h old.';
    if (tsb >= exchThresh) {
      zone = 'EXCHANGE TRANSFUSION THRESHOLD REACHED';
      status = 'exchange';
      severity = 'critical';
      action = 'START CONTINUOUS INTENSIVE PHOTOTHERAPY IMMEDIATELY + prepare for DOUBLE-VOLUME EXCHANGE TRANSFUSION (160 mL/kg). If DAT+ Rh/ABO haemolysis, give IVIG 500 mg/kg IV over 1h [SA STG 19.2.1].';
    } else if (tsb >= exchThresh - 50) {
      zone = 'APPROACHING EXCHANGE (Within 50 µmol/L)';
      status = 'phototherapy';
      severity = 'high';
      action = 'Intensive phototherapy immediately; repeat TSB in 2–4h; crossmatch blood; consider IVIG 500 mg/kg IV over 1h if DAT+ Rh/ABO haemolysis [SA STG 19.2.1].';
    } else if (tsb >= photoThresh) {
      zone = 'PHOTOTHERAPY INDICATED';
      status = 'phototherapy';
      severity = 'warn';
      action = 'Start phototherapy (400–500 nm, ≤45 cm, eyes shielded); maintain hydration & temp; repeat TSB in 4–6h [SA STG 19.2.1].';
    }
    if (hrs < 24 && tsb >= 85) {
      warnings.push('PATHOLOGICAL JAUNDICE (<24 hours of life): Urgent DAT, blood group, FBC/retics, G6PD, and sepsis screen [SA STG 19.2.1].');
    }
    const tsbMgDl = tsb / 17.1;
    return {
      valid: true, ga, hrs, tsb, tsbMgDl,
      photoThresh, exchThresh, ptThresh: photoThresh, etThresh: exchThresh,
      zone, status, severity, action, warnings
    };
  }

  // 7. Drug & Continuous Infusion Converter (with 10-fold & mcg vs mg guards)
  function calcDrugInfusion() {
    const rawWt = num(ui.convWt, NaN);
    const warnings = [];
    if (Number.isFinite(rawWt) && rawWt > 12) {
      warnings.push('UNIT GUARD: Weight >12 kg — confirm you entered kilograms (kg), NOT grams (g)!');
    }
    const wChk = reqNeoWt(ui.convWt);
    if (!wChk.valid) {
      return { valid: false, error: wChk.error, wt: 0, dosePerKg: 0, isMcg: false, totalDoseMg: 0, totalDoseMcg: 0, concMgPerMl: 0, volToDrawMl: 0, infWt: 0, syringeMg: 0, syringeMl: 50, concMcgPerMl: 0, calcRateMlHr: 0, calcDoseMcgKgMin: 0, ruleOf3MgIn50: 0, warnings: warnings.length ? warnings : [wChk.error] };
    }
    const wt = wChk.weightKg;

    const dosePerKg = Math.max(0, num(ui.convDoseMgKg, 50));
    const isMcg = ui.convDoseUnit === 'mcg/kg';
    const totalDoseMg = isMcg ? (dosePerKg * wt) / 1000 : (dosePerKg * wt);
    const totalDoseMcg = totalDoseMg * 1000;

    const stockMg = Math.max(0.001, num(ui.convStockMg, 100));
    const stockMl = Math.max(0.1, num(ui.convStockMl, 1));
    const concMgPerMl = stockMg / stockMl;
    const volToDrawMl = totalDoseMg / concMgPerMl;

    if (volToDrawMl < 0.05) warnings.push('MEASUREMENT GUARD: Volume <0.05 mL is unsafe to draw directly — dilute stock further and double-check with a 2nd clinician!');
    if (volToDrawMl > 20) warnings.push('10-FOLD ERROR CHECK: Calculated single-dose volume >20 mL — verify dose units (mcg vs mg) and vial concentration!');

    // Continuous Infusion Converter (mcg/kg/min <-> mL/hr)
    const rawInf = num(ui.infWt || ui.convWt, NaN);
    if (Number.isFinite(rawInf) && rawInf > 12) warnings.push('INFUSION UNIT GUARD: Weight >12 kg — verify kg vs grams!');
    const infChk = reqNeoWt(ui.infWt || ui.convWt);
    const infWt = infChk.valid ? infChk.weightKg : wt;
    const syringeMg = Math.max(0.01, num(ui.infDrugMgInSyringe, 36));
    const syringeMl = Math.max(1, num(ui.infSyringeVolMl, 50));
    const concMcgPerMl = (syringeMg * 1000) / syringeMl;

    let calcRateMlHr, calcDoseMcgKgMin;
    if (ui.infMode === 'doseToRate') {
      calcDoseMcgKgMin = Math.max(0, num(ui.infDoseMcgKgMin, 10));
      calcRateMlHr = (calcDoseMcgKgMin * infWt * 60) / concMcgPerMl;
    } else {
      calcRateMlHr = Math.max(0, num(ui.infRateMlHr, 1.0));
      calcDoseMcgKgMin = (calcRateMlHr * concMcgPerMl) / (infWt * 60);
    }
    if (calcRateMlHr > 10) warnings.push('INFUSION RATE GUARD: Rate >10 mL/hr in a neonate — verify syringe concentration & fluid balance!');

    // Rule of 6 helper: mg of drug in 50 mL so 1 mL/hr = 1 mcg/kg/min -> 3 × wt(kg) mg in 50 mL
    const ruleOf3MgIn50 = +(3 * infWt).toFixed(2);

    return {
      valid: true,
      wt, dosePerKg, isMcg, totalDoseMg, totalDoseMcg, concMgPerMl, volToDrawMl,
      infWt, syringeMg, syringeMl, concMcgPerMl, calcRateMlHr, calcDoseMcgKgMin, ruleOf3MgIn50, warnings
    };
  }

  // On-Demand SA STG-First Condition Entry Generator
  function generateNeonatalEntry(rawQuery) {
    const q = String(rawQuery || '').trim();
    if (!q) return null;
    const slug = 'neo-custom-' + q.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32);
    const existing = getAllConditions().find(c => c.id === slug || c.title.toLowerCase() === q.toLowerCase());
    if (existing) {
      ui.section = 'conditions';
      ui.selectedCondition = existing.id;
      return existing;
    }
    // Check if matches any STG Ch. 19 or formulary data
    const db = getDB();
    const qLow = q.toLowerCase();
    const matchedDrug = (db.formulary || []).find(d => d.name.toLowerCase().includes(qLow) || d.indication.toLowerCase().includes(qLow));
    const entry = {
      id: slug,
      title: q.replace(/\b\w/g, ch => ch.toUpperCase()),
      stgRef: 'SA STG Ch. 19 Aligned • On-Demand Entry',
      tags: ['[SA STG]', "[Gomella's]", '[On-Demand]'],
      category: 'On-Demand Neonatal Synthesis',
      keywords: qLow.split(/\s+/),
      overview: {
        standard: `Structured SA STG-first neonatal clinical framework for "${q}". Always verify specific gestational-age and postnatal-age thresholds in SA Paediatric Hospital Level STGs & EML (Jul 2026) Chapter 19 before prescribing [SA STG].`,
        deepDive: `When evaluating a neonate with suspected "${q}", anchor assessment to gestational age (New Ballard Score), postnatal age (hours/days), perinatal/maternal history (HIV, syphilis, GBS, PROM, diabetes, drugs), and transitional physiology [SA STG] [Gomella's].`
      },
      pathophysiology: {
        standard: `Consider neonatal transitional physiology: immature hepatic/renal clearance, high surface-area-to-volume ratio (hypothermia), low glycogen stores (hypoglycaemia <2.6 mmol/L), and rapid cardiopulmonary decompensation [Gomella's].`,
        deepDive: `Differentiate congenital/perinatal (first 72h) from acquired/nosocomial (>72h) mechanisms and check multi-organ coupling (respiratory-cardiac-metabolic-neurological) [Gomella's].`
      },
      presentation: {
        standard: `Neonates frequently present with non-specific signs: temperature instability, lethargy, poor feeding, apnoea, tachypnoea, hypotonia, jitteriness/seizures, or perfusion failure [SA STG].`,
        deepDive: `Stratify clinical signs by GA (preterm vs term) and PNA (first 24h vs days 2–7 vs late neonatal >7d) to narrow the differential rapidly [Gomella's].`
      },
      investigations: {
        standard: `[SA STG First] Bedside blood glucose (<2.6 mmol/L), temperature, pre/postductal SpO2, blood gas (kPa/mmHg), FBC/Hct, CRP, blood culture (± LP if sepsis/meningitis possible), and targeted imaging (CXR/AXR/cranial US) [SA STG].`,
        deepDive: `[SA STG First] Always use South African SI reference ranges (mmol/L, µmol/L, kPa) stratified by GA & PNA — never adult or older-child ranges [SA STG].`
      },
      management: {
        standard: `[SA STG First] Stabilise ABCs & neutral thermal environment (36.5–37.5°C); keep SpO2 90–95% (preterm); maintain glucose 2.6–6.8 mmol/L; treat empiric sepsis (Ampicillin + Gentamicin) if infection cannot be excluded; consult specialist/tertiary NICU early [SA STG].`,
        deepDive: `[SA STG First] Document working weight vs birthweight, fluid balance (mL/kg/day), and urine output (target 1–4 mL/kg/hr); avoid unverified international regimens that conflict with SA STG Chapter 19 [SA STG].`
      },
      dosing: {
        standard: matchedDrug
          ? `[SA STG First] Related SA STG Drug — ${matchedDrug.name}: ${matchedDrug.stratifiedDosing} (${matchedDrug.route}) [SA STG].`
          : `[SA STG First] Verify exact GA/PNA-stratified dosing in the Neonatal Drug Formulary tab or current SA Paediatric Hospital Level STG & EML (Jul 2026) — never guess neonatal doses.`,
        deepDive: `Always cross-check weight in kg (not grams), mcg vs mg conversions, and renal/hypothermia interval adjustments with a second clinician.`
      },
      redFlags: [
        'Apnoea, bradycardia (<100 bpm), refractory cyanosis, or shock (MAP < GA + 5 mmHg) → IMMEDIATE resuscitation [SA STG 19.1]',
        'Blood glucose <2.6 mmol/L → Dextrose 10% 2.5 mL/kg IV ONCE then 6–12 mg/kg/min infusion [SA STG 19.7.2]',
        'Any unexplained deterioration in a neonate → Treat empirically for neonatal sepsis until excluded [SA STG 19.5.2]'
      ],
      quickGuide: [
        'Verify SI units (mmol/L, µmol/L, kPa) & GA/PNA-specific norms [SA STG]',
        'Keep neutral thermal environment (36.5–37.5°C), glucose 2.6–6.8 mmol/L, SpO2 90–95% [SA STG]',
        'Escalate early to paediatrician / tertiary NICU if deteriorating [SA STG]'
      ],
      recall: [
        { q: `What are the first 3 bedside checks in any acutely unwell neonate presenting with "${q}"?`, a: 'Airway/breathing/SpO2 (90–95%), blood glucose (<2.6 mmol/L?), and temperature (36.5–37.5°C), followed by sepsis evaluation [SA STG Ch. 19].' }
      ]
    };
    customConditions.unshift(entry);
    saveCustom();
    ui.section = 'conditions';
    ui.selectedCondition = entry.id;
    if (window.SMART_SEARCH && typeof window.SMART_SEARCH.invalidate === 'function') window.SMART_SEARCH.invalidate();
    return entry;
  }

  // ==========================================================================
  // RENDERERS FOR ALL 7 UNIFIED NEONATOLOGY SUB-SECTIONS
  // ==========================================================================
  function tagBadge(t) {
    if (t.includes('SA STG')) return `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300">${esc(t)}</span>`;
    if (t.includes('Gomella')) return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-900 border border-sky-200">${esc(t)}</span>`;
    return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200">${esc(t)}</span>`;
  }

  function renderConditionsSection() {
    const all = getAllConditions();
    const flt = ui.condFilter.trim().toLowerCase();
    const list = flt ? all.filter(c =>
      c.title.toLowerCase().includes(flt) ||
      (c.category || '').toLowerCase().includes(flt) ||
      (c.keywords || []).some(k => k.toLowerCase().includes(flt))
    ) : all;

    const active = all.find(c => c.id === ui.selectedCondition) || list[0] || all[0];
    const isDeep = ui.depth === 'deep';

    const secBlock = (numIdx, title, contentObj, badge) => {
      if (!contentObj) return '';
      const txt = typeof contentObj === 'string' ? contentObj : (isDeep ? `${contentObj.standard}\n\n${contentObj.deepDive || ''}` : contentObj.standard);
      return `
        <div class="bg-white rounded-xl border border-slate-200 p-4">
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <h4 class="text-xs font-extrabold uppercase tracking-wide text-teal-800">${numIdx}. ${esc(title)}</h4>
            ${badge ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">${esc(badge)}</span>` : ''}
          </div>
          <div class="text-xs text-slate-700 leading-relaxed whitespace-pre-line">${esc(txt)}</div>
        </div>`;
    };

    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-4 space-y-3">
          <div class="bg-white rounded-2xl border border-slate-200 p-3 space-y-2 shadow-sm">
            <input type="text" value="${esc(ui.condFilter)}" oninput="NEONATAL_MODULE.set('condFilter', this.value)"
              placeholder="Filter conditions or type any neonatal topic..."
              class="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500">
            <div id="neoCondListWrap" class="space-y-2">
            ${flt && list.length === 0 ? `
              <button type="button" onclick="NEONATAL_MODULE.generateAndOpen('${esc(ui.condFilter).replace(/'/g, "\\'")}')"
                class="w-full px-3 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold hover:bg-teal-800">
                + Generate SA STG-First Entry for "${esc(ui.condFilter)}"
              </button>` : ''}
            <div class="max-h-[540px] overflow-y-auto space-y-1.5 pr-1">
              ${list.map(c => `
                <button type="button" onclick="NEONATAL_MODULE.set('selectedCondition','${esc(c.id)}')"
                  class="w-full text-left px-3 py-2.5 rounded-xl border transition ${active && active.id === c.id ? 'bg-teal-700 text-white border-teal-700 shadow-sm' : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-teal-50'}">
                  <div class="text-xs font-extrabold leading-snug">${esc(c.title)}</div>
                  <div class="text-[10px] mt-0.5 ${active && active.id === c.id ? 'text-teal-100' : 'text-slate-500'}">${esc(c.stgRef)} • ${esc(c.category)}</div>
                </button>`).join('')}
            </div>
            </div>
          </div>
        </div>
        <div class="lg:col-span-8 space-y-3">
          ${active ? `
            <div class="bg-gradient-to-r from-teal-900 to-slate-900 text-white rounded-2xl p-4 shadow-sm">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div class="flex flex-wrap gap-1.5 mb-1.5">${(active.tags || []).map(tagBadge).join('')}</div>
                  <h3 class="text-lg font-black">${esc(active.title)}</h3>
                  <div class="text-xs text-teal-200 mt-0.5">${esc(active.stgRef)} • ${esc(active.category)}</div>
                </div>
                <div class="inline-flex rounded-xl bg-white/10 p-1 border border-white/20">
                  <button type="button" onclick="NEONATAL_MODULE.set('depth','standard')" class="px-3 py-1 rounded-lg text-[11px] font-bold ${!isDeep ? 'bg-white text-teal-900 shadow' : 'text-teal-100 hover:bg-white/10'}">Standard</button>
                  <button type="button" onclick="NEONATAL_MODULE.set('depth','deep')" class="px-3 py-1 rounded-lg text-[11px] font-bold ${isDeep ? 'bg-amber-400 text-slate-900 shadow' : 'text-teal-100 hover:bg-white/10'}">Deep Dive</button>
                </div>
              </div>
            </div>
            ${secBlock(1, 'Overview & Perinatal Context', active.overview)}
            ${secBlock(2, 'Transitional Physiology & Pathophysiology', active.pathophysiology, "Gomella's Depth")}
            ${secBlock(3, 'Clinical Presentation (Age- & GA-Dependent)', active.presentation)}
            ${secBlock(4, 'Investigations & Diagnostic Criteria', active.investigations, 'SA STG First')}
            ${secBlock(5, 'Management', active.management, 'SA STG First')}
            ${secBlock(6, 'Dosing & Practical Orders', active.dosing, 'SA STG First')}
            <div class="bg-rose-50 rounded-xl border border-rose-200 p-4">
              <h4 class="text-xs font-extrabold uppercase tracking-wide text-rose-800 mb-1.5">7. Red Flags, Emergencies &amp; Complications</h4>
              <ul class="list-disc pl-5 text-xs text-rose-900 space-y-1">${(active.redFlags || []).map(r => `<li>${esc(r)}</li>`).join('')}</ul>
            </div>
            <div class="bg-emerald-50 rounded-xl border border-emerald-200 p-4">
              <h4 class="text-xs font-extrabold uppercase tracking-wide text-emerald-900 mb-1.5">8. Quick Guide (Memorize This)</h4>
              <ul class="list-disc pl-5 text-xs text-emerald-900 font-semibold space-y-1">${(active.quickGuide || []).map(q => `<li>${esc(q)}</li>`).join('')}</ul>
            </div>
            <div class="bg-indigo-50 rounded-xl border border-indigo-200 p-4 space-y-2">
              <h4 class="text-xs font-extrabold uppercase tracking-wide text-indigo-900">9. Rapid Recall, On-Call Vignettes &amp; Flashcards</h4>
              ${(active.recall || []).map((rc, idx) => {
                const key = active.id + '_' + idx;
                const open = !!ui.revealedRecall[key];
                return `
                  <div class="bg-white rounded-xl border border-indigo-200 p-3">
                    <div class="text-xs font-bold text-slate-900">Q${idx + 1}: ${esc(rc.q)}</div>
                    <button type="button" onclick="NEONATAL_MODULE.toggleRecall('${esc(key)}')"
                      class="mt-2 px-2.5 py-1 rounded-lg text-[11px] font-bold ${open ? 'bg-indigo-700 text-white' : 'bg-indigo-100 text-indigo-900 hover:bg-indigo-200'}">
                      ${open ? 'Hide Answer' : 'Reveal SA STG Answer'}
                    </button>
                    ${open ? `<div class="mt-2 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 font-semibold">${esc(rc.a)}</div>` : ''}
                  </div>`;
              }).join('')}
            </div>` : ''}
        </div>
      </div>`;
  }

  function renderOnCallSection() {
    const items = getDB().onCallProblems || [];
    return `
      <div class="space-y-3">
        <div class="bg-rose-50 border border-rose-200 rounded-2xl p-3.5 text-xs text-rose-900 font-semibold">
          Bedside On-Call Troubleshooting — Symptom-driven immediate actions anchored strictly to SA Paediatric STG Ch. 19 (Jul 2026) &amp; Gomella's Section V frameworks.
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${items.map(o => `
            <div id="neo-oc-${esc(o.id)}" class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2.5 transition-all">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-sm font-black text-slate-900">${esc(o.title)}</h3>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${o.urgency === 'CRITICAL' ? 'bg-rose-100 text-rose-800 border border-rose-300' : 'bg-amber-100 text-amber-800 border border-amber-300'}">${esc(o.urgency)}</span>
              </div>
              <div class="flex flex-wrap gap-1">${(o.tags || []).map(tagBadge).join('')}</div>
              <div class="bg-rose-50/70 rounded-xl p-2.5 border border-rose-100">
                <div class="text-[10px] font-extrabold uppercase text-rose-800 mb-1">Immediate Bedside Actions</div>
                <ol class="list-decimal pl-4 text-xs text-slate-800 space-y-1">${(o.immediateActions || []).map(a => `<li>${esc(a)}</li>`).join('')}</ol>
              </div>
              <div>
                <div class="text-[10px] font-extrabold uppercase text-slate-500">Urgent Differentials</div>
                <div class="flex flex-wrap gap-1 mt-1">${(o.differentials || []).map(d => `<span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-semibold">${esc(d)}</span>`).join('')}</div>
              </div>
              <div class="text-xs text-slate-700"><strong class="text-slate-900">Workup:</strong> ${esc(o.workup)}</div>
              <div class="text-xs bg-teal-50 border border-teal-200 rounded-xl p-2.5 text-teal-950"><strong>Escalation [SA STG]:</strong> ${esc(o.escalation)}</div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function renderPerinatalSection() {
    const items = getDB().perinatalCare || [];
    return `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${items.map(p => `
          <div id="neo-peri-${esc(p.id)}" class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2.5 transition-all">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-black text-slate-900">${esc(p.title)}</h3>
              <div class="flex gap-1">${(p.tags || []).map(tagBadge).join('')}</div>
            </div>
            <p class="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-xl p-2.5">${esc(p.summary)}</p>
            <ul class="list-disc pl-4 text-xs text-slate-700 space-y-1.5 leading-relaxed">${(p.points || []).map(pt => `<li>${esc(pt)}</li>`).join('')}</ul>
          </div>`).join('')}
      </div>`;
  }

  function renderProceduresSection() {
    const items = getDB().procedures || [];
    return `
      <div class="space-y-4">
        ${items.map(pr => `
          <div id="neo-proc-${esc(pr.id)}" class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2.5 transition-all">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
              <h3 class="text-sm font-black text-slate-900">${esc(pr.title)}</h3>
              <div class="flex gap-1">${(pr.tags || []).map(tagBadge).join('')}</div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div class="bg-slate-50 rounded-xl p-2.5 border border-slate-200"><strong>Indications:</strong> ${esc(pr.indications)}</div>
              <div class="bg-rose-50 rounded-xl p-2.5 border border-rose-200 text-rose-900"><strong>Contraindications:</strong> ${esc(pr.contraindications)}</div>
              <div class="bg-teal-50 rounded-xl p-2.5 border border-teal-200 text-teal-950"><strong>Landmarks &amp; Depth:</strong> ${esc(pr.landmarks)}</div>
              <div class="bg-slate-50 rounded-xl p-2.5 border border-slate-200"><strong>Equipment (SA Hospital):</strong> ${esc(pr.equipment)}</div>
            </div>
            <div>
              <div class="text-[11px] font-extrabold uppercase text-slate-600 mb-1">Step-by-Step Technique</div>
              <ol class="list-decimal pl-5 text-xs text-slate-800 space-y-1">${(pr.steps || []).map(s => `<li>${esc(s)}</li>`).join('')}</ol>
            </div>
            <div class="text-xs bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-amber-950"><strong>Complications &amp; Troubleshooting:</strong> ${esc(pr.complications)}</div>
          </div>`).join('')}
      </div>`;
  }

  function renderFormularySection() {
    const db = getDB();
    const flt = ui.drugFilter.trim().toLowerCase();
    const drugs = (db.formulary || []).filter(d =>
      !flt || d.name.toLowerCase().includes(flt) || d.indication.toLowerCase().includes(flt) || d.drugClass.toLowerCase().includes(flt)
    );
    return `
      <div class="space-y-4">
        <div class="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3.5 text-xs text-amber-950 font-semibold">
          BED-SIDE SAFETY REMINDER: Always verify weight in <strong>kg (not g)</strong>, check <strong>mcg vs mg</strong>, confirm vial stock concentration, and double-check neonatal doses with a second clinician against current SA Paediatric STG &amp; EML (Jul 2026). Use birthweight in week 1, then working weight once &gt; birthweight.
        </div>

        <!-- Emergency / Delivery Room Quick-Dose Table -->
        <div class="bg-white rounded-2xl border-2 border-rose-200 p-4 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 class="text-sm font-black text-rose-900">Emergency &amp; Delivery Room Quick-Dose Table [SA STG Ch. 19.1 / 19.8.1]</h3>
            <button type="button" onclick="NEONATAL_MODULE.openCalc('resus')" class="px-3 py-1 rounded-lg bg-rose-700 text-white text-[11px] font-bold hover:bg-rose-800">Open Weight-Based Resus Calculator →</button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead><tr class="bg-rose-50 text-rose-900 border-b border-rose-200">
                <th class="p-2 font-extrabold">Drug</th><th class="p-2 font-extrabold">Indication</th><th class="p-2 font-extrabold">SA STG Dose</th><th class="p-2 font-extrabold">Route &amp; Safety Notes</th>
              </tr></thead>
              <tbody class="divide-y divide-slate-100">
                ${(db.emergencyDrDrugs || []).map(e => `
                  <tr>
                    <td class="p-2 font-extrabold text-slate-900">${esc(e.drug)} <span class="text-[10px] text-emerald-700">${esc(e.source)}</span></td>
                    <td class="p-2 text-slate-700">${esc(e.indication)}</td>
                    <td class="p-2 font-bold text-rose-800">${esc(e.dose)}</td>
                    <td class="p-2 text-slate-600"><strong>${esc(e.route)}</strong> — ${esc(e.notes)}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Searchable SA STG Neonatal Formulary -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 id="neoDrugHeading" class="text-sm font-black text-slate-900">SA STG Stratified Neonatal Drug Formulary (${drugs.length} drugs)</h3>
            <input type="text" value="${esc(ui.drugFilter)}" oninput="NEONATAL_MODULE.set('drugFilter', this.value)"
              placeholder="Search neonatal drug (e.g. ampicillin, gentamicin, caffeine, morphine)..."
              class="w-full sm:w-80 px-3 py-1.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500">
          </div>
          <div id="neoDrugGrid" class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${drugs.map(d => `
              <div class="rounded-xl border border-slate-200 p-3.5 bg-slate-50/60 space-y-1.5">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <div class="text-sm font-black text-slate-900">${esc(d.name)}</div>
                    <div class="text-[11px] text-slate-500">${esc(d.drugClass)}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300 shrink-0">[SA STG]</span>
                </div>
                <div class="text-[11px] text-teal-800 font-bold">${esc(d.level)} • ${esc(d.route)}</div>
                <div class="text-xs text-slate-700"><strong>Indication:</strong> ${esc(d.indication)}</div>
                <div class="text-xs bg-white rounded-lg p-2 border border-teal-200 font-bold text-slate-900">${esc(d.stratifiedDosing)}</div>
                <div class="text-[11px] text-slate-600"><strong>Duration / Max:</strong> ${esc(d.duration)} • ${esc(d.maxDose)}</div>
                <div class="text-[11px] text-slate-600"><strong>Renal / HIE / Weight Notes:</strong> ${esc(d.adjustments)}</div>
                <div class="text-[11px] text-slate-600"><strong>Adverse / TDM:</strong> ${esc(d.adverseTdm)}</div>
                <div class="text-[11px] text-rose-700 font-semibold"><strong>Contraindications / Guardrails:</strong> ${esc(d.contraindications)}</div>
              </div>`).join('')}
          </div>
        </div>

        <!-- Clearly Separated [Not in SA STG] Reference Block -->
        <div class="bg-slate-50 rounded-2xl border border-slate-300 p-4 space-y-2">
          <h3 class="text-xs font-extrabold uppercase tracking-wide text-slate-700">[Not in SA STG] — Tertiary / International Reference Only (Do NOT override SA STG)</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            ${(db.notInStgBlock || []).map(n => `
              <div class="bg-white rounded-xl border border-slate-200 p-3 text-xs">
                <div class="font-extrabold text-slate-900">${esc(n.drug)} <span class="text-[10px] text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">${esc(n.status)}</span></div>
                <p class="text-slate-600 mt-1">${esc(n.note)}</p>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  function renderCalculatorsSection() {
    const cTabs = [
      { id: 'bilirubin', label: 'Jaundice [SA STG]' },
      { id: 'fluids', label: 'Fluids, GIR & Feeds' },
      { id: 'resus', label: 'Airway, Resus & Lines' },
      { id: 'scores', label: 'Clinical Scores (Thompson+)' },
      { id: 'resp', label: 'Resp & OI / Silverman' },
      { id: 'growth', label: 'Age, PMA & Growth' },
      { id: 'drugconv', label: 'Drug & Infusion Conv.' },
      { id: 'newborn-check', label: 'Newborn Exam Walkthrough' }
    ];

    let body = '';
    if (ui.calcTab === 'bilirubin') {
      const r = calcBilirubin();
      const tone = r.severity === 'critical' ? 'bg-rose-50 border-rose-300 text-rose-900'
        : r.severity === 'high' ? 'bg-orange-50 border-orange-300 text-orange-900'
        : r.severity === 'warn' ? 'bg-amber-50 border-amber-300 text-amber-900'
        : 'bg-emerald-50 border-emerald-300 text-emerald-900';
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-4 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-black text-slate-900">Neonatal Jaundice — Phototherapy &amp; Exchange Thresholds [SA STG Ch. 19.2.1]</h3>
            <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900">SI Units First (µmol/L)</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <label class="block"><span class="font-bold text-slate-600">Gestational Age (wks)</span>
              <input type="text" inputmode="decimal" min="24" max="42" value="${esc(ui.gaWks)}" onchange="NEONATAL_MODULE.set('gaWks', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
            <label class="block"><span class="font-bold text-slate-600">Postnatal Age (hours)</span>
              <input type="text" inputmode="decimal" min="0" max="336" value="${esc(ui.pnaHrs)}" onchange="NEONATAL_MODULE.set('pnaHrs', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
            <label class="block"><span class="font-bold text-slate-600">Total Bilirubin (µmol/L)</span>
              <input type="text" inputmode="decimal" min="0" max="900" value="${esc(ui.tsbUmol)}" onchange="NEONATAL_MODULE.set('tsbUmol', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
            <label class="block"><span class="font-bold text-slate-600">Neurotoxicity Risk</span>
              <select onchange="NEONATAL_MODULE.set('jaundiceRisk', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold bg-white">
                <option value="standard" ${ui.jaundiceRisk === 'standard' ? 'selected' : ''}>Standard Risk</option>
                <option value="highrisk" ${ui.jaundiceRisk === 'highrisk' ? 'selected' : ''}>High Risk (Haemolysis/Sepsis/Asphyxia/Acidosis)</option>
              </select></label>
          </div>
          ${r.warnings.map(w => `<div class="p-2.5 rounded-xl bg-rose-100 border border-rose-300 text-xs font-extrabold text-rose-900">${esc(w)}</div>`).join('')}
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[10px] font-bold uppercase text-slate-500">Measured TSB</div>
              <div class="text-xl font-black text-slate-900">${r.tsb} µmol/L</div>
              <div class="text-[11px] text-slate-500">(${fmt(r.tsbMgDl, 1)} mg/dL US ref)</div>
            </div>
            <div class="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <div class="text-[10px] font-bold uppercase text-amber-800">Phototherapy Threshold</div>
              <div class="text-xl font-black text-amber-900">${r.photoThresh} µmol/L</div>
              <div class="text-[11px] text-amber-700">(${fmt(r.photoThresh / 17.1, 1)} mg/dL)</div>
            </div>
            <div class="p-3 rounded-xl bg-rose-50 border border-rose-200">
              <div class="text-[10px] font-bold uppercase text-rose-800">Exchange Threshold</div>
              <div class="text-xl font-black text-rose-900">${r.exchThresh} µmol/L</div>
              <div class="text-[11px] text-rose-700">(${fmt(r.exchThresh / 17.1, 1)} mg/dL)</div>
            </div>
          </div>
          <div class="p-3.5 rounded-xl border-2 ${tone}">
            <div class="text-xs font-black uppercase">${esc(r.zone)}</div>
            <div class="text-xs mt-1 font-semibold">${esc(r.action)}</div>
          </div>
          ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox([
            `Gestational Age: ${ui.gaWks} wks • Postnatal Age: ${ui.pnaHrs} hrs • Risk: ${ui.jaundiceRisk === 'highrisk' ? 'High Risk' : 'Standard'}`,
            `Measured TSB: ${r.tsb} µmol/L (${fmt(r.tsbMgDl, 1)} mg/dL, ÷ 17.1)`,
            `Phototherapy Threshold: ${r.photoThresh} µmol/L (Δ = ${r.tsb - r.photoThresh >= 0 ? '+' : ''}${r.tsb - r.photoThresh} µmol/L)`,
            `Exchange Transfusion Threshold: ${r.exchThresh} µmol/L (Δ = ${r.tsb - r.exchThresh >= 0 ? '+' : ''}${r.tsb - r.exchThresh} µmol/L)`
          ], ['Verify plotted line on physical ward chart', 'SI units (µmol/L) primary']) : ''}
          ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA STG/EML Jul 2026 (Ch. 19.2.1) • Horn SAMJ • NICE CG98') : ''}
        </div>`;
    } else if (ui.calcTab === 'fluids') {
      const r = calcGir();
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-4 shadow-sm">
          <h3 class="text-sm font-black text-slate-900">Fluids, GIR (SA STG 19.7.2), Dextrose Mixer, Enteral Feeds &amp; Urine Output</h3>
          ${!r.valid && window.HUB_CALC && window.HUB_CALC.renderInlineWeightUnlock ? window.HUB_CALC.renderInlineWeightUnlock({ id: 'neoGirUnlock', title: 'Enter Neonatal Weight (0.4–15 kg) to Unlock Fluids & GIR', error: r.error, value: ui.girWt, onSubmit: "NEONATAL_MODULE.set('girWt', this.value)" }) : r.warnings.map(w => `<div class="p-2.5 rounded-xl bg-rose-100 border border-rose-300 text-xs font-extrabold text-rose-900">${esc(w)}</div>`).join('')}
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <label class="block"><span class="font-bold text-slate-600">Weight (kg)</span>
              <input type="text" inputmode="decimal" step="0.05" value="${esc(ui.girWt)}" onchange="NEONATAL_MODULE.set('girWt', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
            <label class="block"><span class="font-bold text-slate-600">Total Fluid Intake (mL/kg/d)</span>
              <input type="text" inputmode="decimal" step="5" value="${esc(ui.tfiMlKgDay)}" onchange="NEONATAL_MODULE.set('tfiMlKgDay', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
            <label class="block"><span class="font-bold text-slate-600">Dextrose Conc (%)</span>
              <input type="text" inputmode="decimal" step="0.5" value="${esc(ui.dexPct)}" onchange="NEONATAL_MODULE.set('dexPct', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
            <label class="block"><span class="font-bold text-slate-600">Mix Target % (Vol ${esc(ui.mixTotalMl)} mL)</span>
              <input type="text" inputmode="decimal" step="0.5" value="${esc(ui.mixTargetPct)}" onchange="NEONATAL_MODULE.set('mixTargetPct', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div class="p-3 rounded-xl bg-teal-50 border border-teal-200"><div class="text-[10px] font-bold text-teal-800 uppercase">IV Rate</div><div class="text-lg font-black text-teal-950">${fmt(r.rateMlHr, 1)} mL/hr</div><div class="text-[10px] text-teal-700">${fmt(r.totalMlDay, 0)} mL/day</div></div>
            <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-[10px] font-bold text-indigo-800 uppercase">GIR</div><div class="text-lg font-black text-indigo-950">${fmt(r.gir, 2)} mg/kg/min</div><div class="text-[10px] text-indigo-700">Target 4–8 (hypoglyc 6–12)</div></div>
            <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-[10px] font-bold text-amber-800 uppercase">Hypoglyc Bolus (10%)</div><div class="text-lg font-black text-amber-950">${fmt(r.dexBolus25, 1)} mL</div><div class="text-[10px] text-amber-700">2.5 mL/kg ONCE [SA STG]</div></div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10px] font-bold text-slate-600 uppercase">Mix ${fmt(r.targetPct, 1)}% (${r.totalMixMl} mL)</div><div class="text-sm font-black text-slate-900">${fmt(r.vol50, 1)} mL 50% + ${fmt(r.volBase, 1)} mL ${r.basePct}%</div></div>
          </div>
          <div class="p-2.5 rounded-xl text-xs font-bold ${r.dex > 12.5 || r.targetPct > 12.5 ? 'bg-rose-100 text-rose-900 border border-rose-300' : 'bg-emerald-50 text-emerald-900 border border-emerald-200'}">${esc(r.lineWarn)}</div>

          <div class="border-t border-slate-200 pt-3 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div class="bg-slate-50 rounded-xl p-3 border border-slate-200 space-y-2">
              <div class="font-extrabold text-slate-800">Enteral Feed Schedule &amp; Calories</div>
              <div class="grid grid-cols-3 gap-2">
                <label><span>mL/kg/d</span><input type="text" inputmode="decimal" value="${esc(ui.feedMlKgDay)}" onchange="NEONATAL_MODULE.set('feedMlKgDay', this.value)" class="mt-0.5 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold bg-white"></label>
                <label><span>Schedule</span><select onchange="NEONATAL_MODULE.set('feedIntervalH', this.value)" class="mt-0.5 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold bg-white"><option value="2" ${ui.feedIntervalH === '2' ? 'selected' : ''}>q2h (12/d)</option><option value="3" ${ui.feedIntervalH === '3' ? 'selected' : ''}>q3h (8/d)</option></select></label>
                <label><span>kcal/100mL</span><input type="text" inputmode="decimal" value="${esc(ui.feedKcalPer100Ml)}" onchange="NEONATAL_MODULE.set('feedKcalPer100Ml', this.value)" class="mt-0.5 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold bg-white"></label>
              </div>
              <div class="font-black text-teal-900">Feed Volume: ${fmt(r.mlPerFeed, 1)} mL every ${r.intervalH}h • Energy: ${fmt(r.kcalKgDay, 0)} kcal/kg/day (EBM = 67; Fortified = 80 kcal/100mL)</div>
            </div>
            <div class="bg-slate-50 rounded-xl p-3 border border-slate-200 space-y-2">
              <div class="font-extrabold text-slate-800">Urine Output Calculator</div>
              <div class="grid grid-cols-2 gap-2">
                <label><span>Urine Volume (mL)</span><input type="text" inputmode="decimal" value="${esc(ui.uopMl)}" onchange="NEONATAL_MODULE.set('uopMl', this.value)" class="mt-0.5 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold bg-white"></label>
                <label><span>Over Hours</span><input type="text" inputmode="decimal" value="${esc(ui.uopHours)}" onchange="NEONATAL_MODULE.set('uopHours', this.value)" class="mt-0.5 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold bg-white"></label>
              </div>
              <div class="font-black ${r.uopMlKgHr < 1 ? 'text-rose-800' : 'text-emerald-900'}">UOP: ${fmt(r.uopMlKgHr, 2)} mL/kg/hr — ${esc(r.uopStatus)}</div>
            </div>
          </div>
        </div>`;
    } else if (ui.calcTab === 'resus') {
      const r = calcResus();
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-4 shadow-sm">
          <h3 class="text-sm font-black text-slate-900">Airway, Lines &amp; Emergency Resuscitation Calculator [SA STG Ch. 19.1]</h3>
          ${!r.valid && window.HUB_CALC && window.HUB_CALC.renderInlineWeightUnlock ? window.HUB_CALC.renderInlineWeightUnlock({ id: 'neoResusUnlock', title: 'Enter Neonatal Weight (0.4–15 kg) to Unlock Resus & Line Depths', error: r.error, value: ui.resusWt, onSubmit: "NEONATAL_MODULE.set('resusWt', this.value)" }) : r.warnings.map(w => `<div class="p-2.5 rounded-xl bg-rose-100 border border-rose-300 text-xs font-extrabold text-rose-900">${esc(w)}</div>`).join('')}
          <div class="grid grid-cols-2 gap-3 text-xs max-w-md">
            <label><span class="font-bold text-slate-600">Birth / Working Weight (kg)</span>
              <input type="text" inputmode="decimal" step="0.1" value="${esc(ui.resusWt)}" onchange="NEONATAL_MODULE.set('resusWt', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
            <label><span class="font-bold text-slate-600">Gestational Age (wks)</span>
              <input type="text" inputmode="decimal" min="23" max="43" value="${esc(ui.resusGa)}" onchange="NEONATAL_MODULE.set('resusGa', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div class="p-3 rounded-xl bg-teal-50 border border-teal-200"><div class="text-[10px] font-bold uppercase text-teal-800">ETT Size &amp; Blade</div><div class="text-base font-black text-teal-950">${esc(r.ettSize)}</div><div class="text-[11px] text-teal-700">${esc(r.blade)} • Lip ${r.ettDepthLip} cm</div></div>
            <div class="p-3 rounded-xl bg-sky-50 border border-sky-200"><div class="text-[10px] font-bold uppercase text-sky-800">UVC Depth (${esc(r.uvcSize)})</div><div class="text-base font-black text-sky-950">${r.uvcDepth} cm (+stump)</div><div class="text-[11px] text-sky-700">CXR Tip: T8–T9 (IVC–RA)</div></div>
            <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-[10px] font-bold uppercase text-indigo-800">UAC Depth</div><div class="text-base font-black text-indigo-950">High: ${r.uacHigh} cm</div><div class="text-[11px] text-indigo-700">Low: ${r.uacLow} cm (L3–L4)</div></div>
            <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-[10px] font-bold uppercase text-emerald-800">Initial O2 &amp; Vit K1</div><div class="text-sm font-black text-emerald-950">${esc(r.vitKMg)}</div><div class="text-[11px] text-emerald-700">${esc(r.initFio2)}</div></div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-[10px] font-bold uppercase text-rose-800">Adrenaline 1:10 000 IV</div><div class="text-lg font-black text-rose-950">${r.adrenIvMl} mL IV</div><div class="text-[11px] text-rose-700">ET: ${r.adrenEtMl} mL [SA STG 19.1]</div></div>
            <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-[10px] font-bold uppercase text-amber-800">NaCl 0.9% Bolus</div><div class="text-lg font-black text-amber-950">${r.nsBolus10}–${r.nsBolus20} mL</div><div class="text-[11px] text-amber-700">10–20 mL/kg over 5–10m</div></div>
            <div class="p-3 rounded-xl bg-purple-50 border border-purple-200"><div class="text-[10px] font-bold uppercase text-purple-800">Dextrose 10% Bolus</div><div class="text-lg font-black text-purple-950">${r.dex10Bolus} mL IV</div><div class="text-[11px] text-purple-700">2.5 mL/kg ONCE [SA STG]</div></div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10px] font-bold uppercase text-slate-600">Naloxone (if opiates)</div><div class="text-lg font-black text-slate-900">${r.naloxoneMg} mg</div><div class="text-[11px] text-slate-600">0.1 mg/kg IV/IM/ET</div></div>
          </div>
          <div class="text-[11px] font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-2.5">MANDATORY X-RAY CONFIRMATION: Confirm ETT tip (T1–T2), UVC tip (T8–T9, NEVER in portal vein/liver), and UAC tip (T6–T9 high or L3–L4 low) before infusing hypertonic solutions or inotropes.</div>
        </div>`;
    } else if (ui.calcTab === 'resp') {
      const r = calcRespScores();
      const silvItems = [
        { k: 'chest', l: 'Upper Chest', o: ['Synchronised', 'Lag on inspiration', 'See-saw'] },
        { k: 'intercostal', l: 'Lower Chest / Intercostal', o: ['None', 'Just visible', 'Marked'] },
        { k: 'xiphoid', l: 'Xiphoid Retraction', o: ['None', 'Just visible', 'Marked'] },
        { k: 'nares', l: 'Nasal Flaring', o: ['None', 'Minimal', 'Marked'] },
        { k: 'grunt', l: 'Expiratory Grunt', o: ['None', 'Stethoscope only', 'Audible naked ear'] }
      ];
      const downesItems = [
        { k: 'rr', l: 'Respiratory Rate', o: ['<60/min', '60–80/min', '>80/min or apnoea'] },
        { k: 'cyanosis', l: 'Cyanosis', o: ['None in room air', 'Relieved by FiO2 ≤0.40', 'Requires FiO2 >0.40'] },
        { k: 'retractions', l: 'Retractions', o: ['None', 'Mild', 'Moderate–Severe'] },
        { k: 'grunting', l: 'Grunting', o: ['None', 'Audible w/ stethoscope', 'Audible naked ear'] },
        { k: 'airEntry', l: 'Air Entry', o: ['Clear bilateral', 'Decreased/delayed', 'Barely audible'] }
      ];
      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-sm">
            <h3 class="text-sm font-black text-slate-900">Oxygenation Index (OI), A–a Gradient &amp; P/F Ratio (SI kPa First)</h3>
            ${r.warnings.map(w => `<div class="p-2 rounded-xl bg-rose-100 border border-rose-300 text-xs font-extrabold text-rose-900">${esc(w)}</div>`).join('')}
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
              <label><span class="font-bold text-slate-600">Gas Unit</span><select onchange="NEONATAL_MODULE.set('respUnit', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold bg-white"><option value="kPa" ${ui.respUnit === 'kPa' ? 'selected' : ''}>kPa (SA SI)</option><option value="mmHg" ${ui.respUnit === 'mmHg' ? 'selected' : ''}>mmHg (US)</option></select></label>
              <label><span class="font-bold text-slate-600">FiO2 (0.21–1.0)</span><input type="text" inputmode="decimal" step="0.05" value="${esc(ui.respFio2)}" onchange="NEONATAL_MODULE.set('respFio2', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold"></label>
              <label><span class="font-bold text-slate-600">MAP (cmH2O)</span><input type="text" inputmode="decimal" step="0.5" value="${esc(ui.respMap)}" onchange="NEONATAL_MODULE.set('respMap', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold"></label>
              <label><span class="font-bold text-slate-600">PaO2 (${esc(ui.respUnit)})</span><input type="text" inputmode="decimal" step="0.5" value="${esc(ui.respPao2Kpa)}" onchange="NEONATAL_MODULE.set('respPao2Kpa', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold"></label>
              <label><span class="font-bold text-slate-600">PaCO2 (${esc(ui.respUnit)})</span><input type="text" inputmode="decimal" step="0.5" value="${esc(ui.respPaco2Kpa)}" onchange="NEONATAL_MODULE.set('respPaco2Kpa', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold"></label>
            
                <div class="inline-flex rounded-lg border border-slate-200 overflow-hidden ml-1">
                  <button type="button" onclick="NEONATAL_MODULE.set('respAltitude','jhb')" class="px-2 py-1 text-[10px] font-bold ${ui.respAltitude !== 'sea' ? 'bg-teal-700 text-white' : 'bg-white text-slate-600'}">JHB (578 mmHg)</button>
                  <button type="button" onclick="NEONATAL_MODULE.set('respAltitude','sea')" class="px-2 py-1 text-[10px] font-bold ${ui.respAltitude === 'sea' ? 'bg-teal-700 text-white' : 'bg-white text-slate-600'}">Sea Level (713)</button>
                </div></div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
              <div class="p-3 rounded-xl bg-teal-50 border border-teal-200"><div class="text-[10px] font-bold uppercase text-teal-800">Oxygenation Index (OI)</div><div class="text-xl font-black text-teal-950">${fmt(r.oi, 1)}</div></div>
              <div class="p-3 rounded-xl bg-sky-50 border border-sky-200"><div class="text-[10px] font-bold uppercase text-sky-800">A–a Gradient</div><div class="text-xl font-black text-sky-950">${fmt(r.aaKpa, 1)} kPa</div><div class="text-[11px] text-sky-700">(${fmt(r.aaMmHg, 0)} mmHg)</div></div>
              <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-[10px] font-bold uppercase text-indigo-800">P/F Ratio</div><div class="text-xl font-black text-indigo-950">${fmt(r.pfRatio, 0)} mmHg</div><div class="text-[11px] text-indigo-700">PaO2 ${fmt(r.pao2Kpa, 1)} kPa</div></div>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800">${esc(r.oiInterp)}</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5 shadow-sm">
              <div class="flex justify-between items-center"><h4 class="text-xs font-black text-slate-900">Silverman-Anderson Score (Preterm)</h4><span class="px-2.5 py-0.5 rounded-full bg-teal-700 text-white text-xs font-black">${r.silvTotal} / 10</span></div>
              ${silvItems.map(it => `<div class="text-[11px]"><div class="font-bold text-slate-700 mb-1">${esc(it.l)}</div><div class="grid grid-cols-3 gap-1">${it.o.map((opt, v) => `<button type="button" onclick="NEONATAL_MODULE.setNested('silverman','${it.k}',${v})" class="px-2 py-1 rounded-lg border text-left ${ui.silverman[it.k] === v ? 'bg-teal-700 text-white border-teal-700 font-bold' : 'bg-slate-50 border-slate-200 text-slate-700'}">${v}: ${esc(opt)}</button>`).join('')}</div></div>`).join('')}
              <div class="text-xs font-bold text-teal-900 bg-teal-50 p-2 rounded-lg">${esc(r.silvInterp)}</div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5 shadow-sm">
              <div class="flex justify-between items-center"><h4 class="text-xs font-black text-slate-900">Downes Respiratory Distress Score</h4><span class="px-2.5 py-0.5 rounded-full bg-indigo-700 text-white text-xs font-black">${r.downesTotal} / 10</span></div>
              ${downesItems.map(it => `<div class="text-[11px]"><div class="font-bold text-slate-700 mb-1">${esc(it.l)}</div><div class="grid grid-cols-3 gap-1">${it.o.map((opt, v) => `<button type="button" onclick="NEONATAL_MODULE.setNested('downes','${it.k}',${v})" class="px-2 py-1 rounded-lg border text-left ${ui.downes[it.k] === v ? 'bg-indigo-700 text-white border-indigo-700 font-bold' : 'bg-slate-50 border-slate-200 text-slate-700'}">${v}: ${esc(opt)}</button>`).join('')}</div></div>`).join('')}
              <div class="text-xs font-bold text-indigo-900 bg-indigo-50 p-2 rounded-lg">${esc(r.downesInterp)}</div>
            </div>
          </div>
        </div>`;
    } else if (ui.calcTab === 'scores') {
      const s = calcClinicalScores();
      const tItems = [
        { key: 'tone', label: 'Limb Tone', opts: ['Normal', 'Hypertonic', 'Hypotonic', 'Flaccid'] },
        { key: 'consciousness', label: 'Level of Consciousness', opts: ['Normal', 'Hyperalert / Staring', 'Lethargic / Obtunded', 'Comatose / Stuporous'] },
        { key: 'fits', label: 'Visible Fits', opts: ['None', 'Infrequent (<3/day)', 'Frequent (>2/day)'] },
        { key: 'posture', label: 'Posture', opts: ['Normal', 'Fisting / Cycling', 'Strong distal flexion', 'Decerebrate'] },
        { key: 'moro', label: 'Moro Reflex', opts: ['Normal', 'Partial', 'Absent'] },
        { key: 'grasp', label: 'Grasp Reflex', opts: ['Normal', 'Poor', 'Absent'] },
        { key: 'suck', label: 'Suck Reflex', opts: ['Normal', 'Poor', 'Absent / Bites'] },
        { key: 'respiration', label: 'Respiratory Effort', opts: ['Normal', 'Hyperventilation', 'Brief apnoea', 'Apnoea (IPPV)'] },
        { key: 'fontanelle', label: 'Fontanelle', opts: ['Normal', 'Full, not tense', 'Tense'] }
      ];
      const apgarItems = [
        { k: 'appearance', l: 'Appearance (Colour)', o: ['Blue/pale', 'Acrocyanotic', 'Completely pink'] },
        { k: 'pulse', l: 'Pulse (HR)', o: ['Absent', '<100 bpm', '≥100 bpm'] },
        { k: 'grimace', l: 'Grimace (Reflex)', o: ['No response', 'Grimace', 'Cry / active withdrawal'] },
        { k: 'activity', l: 'Activity (Tone)', o: ['Limp', 'Some flexion', 'Active motion'] },
        { k: 'respiration', l: 'Respiration', o: ['Absent', 'Slow/irregular', 'Good strong cry'] }
      ];
      body = `
        <div class="space-y-4">
          <div class="flex flex-wrap gap-1.5">
            ${[['thompson', 'SA STG Thompson HIE'], ['apgar', 'Apgar Score'], ['ballard', 'New Ballard GA'], ['nas', 'NAS (Finnegan / ESC)'], ['npass', 'N-PASS Pain']].map(([id, lbl]) => `
              <button type="button" onclick="NEONATAL_MODULE.set('scoreSub','${id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${ui.scoreSub === id ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">${lbl}</button>`).join('')}
          </div>
          ${ui.scoreSub === 'thompson' ? `
            <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-sm">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div><h3 class="text-sm font-black text-slate-900">Thompson HIE Score [SA STG Ch. 19.6.1]</h3><div class="text-[11px] text-slate-500">${esc(s.thompson.ref)}</div></div>
                <div class="flex items-center gap-2">
                  <span class="px-3 py-1 rounded-xl bg-teal-900 text-white text-sm font-black">Score: ${s.thompson.total} / 22</span>
                  <button type="button" onclick="NEONATAL_MODULE.resetThompson()" class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200">Reset</button>
                </div>
              </div>
              <div class="p-3 rounded-xl border ${s.thompson.severity === 'severe' ? 'bg-rose-50 border-rose-300 text-rose-900' : s.thompson.severity === 'moderate' ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900'} text-xs">
                <div class="font-black">${esc(s.thompson.stage)}</div>
                <div class="mt-0.5">${esc(s.thompson.action)}</div>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                ${tItems.map(it => `
                  <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px]">
                    <div class="font-extrabold text-slate-800 mb-1.5">${esc(it.label)}</div>
                    <div class="space-y-1">${it.opts.map((opt, val) => `
                      <button type="button" onclick="NEONATAL_MODULE.setThompson('${it.key}',${val})" class="w-full px-2 py-1 rounded-lg border text-left ${ui.thompson[it.key] === val ? 'bg-teal-700 text-white border-teal-700 font-bold' : 'bg-white border-slate-200 text-slate-700'}"><strong>${val}:</strong> ${esc(opt)}</button>`).join('')}
                    </div>
                  </div>`).join('')}
              </div>
            </div>` : ''}
          ${ui.scoreSub === 'apgar' ? `
            <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-sm">
              <div class="flex justify-between items-center"><h3 class="text-sm font-black text-slate-900">Apgar Score (1, 5, 10 min)</h3><span class="px-3 py-1 rounded-xl bg-teal-800 text-white text-sm font-black">${s.apgarTotal} / 10</span></div>
              <div class="p-2.5 rounded-xl bg-teal-50 border border-teal-200 text-xs font-bold text-teal-950">${esc(s.apgarInterp)}</div>
              <div class="space-y-2">${apgarItems.map(it => `<div class="text-xs"><div class="font-bold text-slate-700 mb-1">${esc(it.l)}</div><div class="grid grid-cols-3 gap-1.5">${it.o.map((opt, v) => `<button type="button" onclick="NEONATAL_MODULE.setNested('apgar','${it.k}',${v})" class="px-2.5 py-1.5 rounded-lg border text-left ${ui.apgar[it.k] === v ? 'bg-teal-700 text-white border-teal-700 font-bold' : 'bg-slate-50 border-slate-200'}">${v}: ${esc(opt)}</button>`).join('')}</div></div>`).join('')}</div>
            </div>` : ''}
          ${ui.scoreSub === 'ballard' ? `
            <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-sm text-xs">
              <h3 class="text-sm font-black text-slate-900">New Ballard Score — Gestational Age Estimator [SA STG Ch. 19.1]</h3>
              <p class="text-slate-600">Sum the 6 Neuromuscular (Posture, Square Window, Arm Recoil, Popliteal Angle, Scarf Sign, Heel-to-Ear) + 6 Physical (Skin, Lanugo, Plantar Surface, Breast, Eye/Ear, Genitals) scores (-10 to +50).</p>
              <div class="flex items-center gap-4">
                <label class="font-bold text-slate-700">Total Ballard Score (-10 to 50):
                  <input type="text" inputmode="decimal" min="-10" max="50" value="${esc(ui.ballardTotal)}" onchange="NEONATAL_MODULE.set('ballardTotal', this.value)" class="ml-2 w-24 px-3 py-2 rounded-xl border border-slate-300 font-black">
                </label>
                <div class="px-4 py-2 rounded-xl bg-teal-700 text-white font-black text-base">Estimated GA: ${fmt(s.ballardGa, 1)} weeks</div>
              </div>
              <div class="text-[11px] text-slate-500">Formula: GA (weeks) = (2 × Ballard Score + 120) ÷ 5. Accuracy ±2 weeks; best performed within 12–48 hours of birth.</div>
            </div>` : ''}
          ${ui.scoreSub === 'nas' ? `
            <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-sm text-xs">
              <h3 class="text-sm font-black text-slate-900">Neonatal Abstinence Syndrome — Modified Finnegan &amp; Eat-Sleep-Console [SA STG Ch. 19.10]</h3>
              <div class="grid grid-cols-3 gap-3 max-w-md">
                <label><span class="font-bold">Score 1 (q4h)</span><input type="text" inputmode="decimal" min="0" max="40" value="${esc(ui.nasScore1)}" onchange="NEONATAL_MODULE.set('nasScore1', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
                <label><span class="font-bold">Score 2 (q4h)</span><input type="text" inputmode="decimal" min="0" max="40" value="${esc(ui.nasScore2)}" onchange="NEONATAL_MODULE.set('nasScore2', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
                <label><span class="font-bold">Score 3 (q4h)</span><input type="text" inputmode="decimal" min="0" max="40" value="${esc(ui.nasScore3)}" onchange="NEONATAL_MODULE.set('nasScore3', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
              </div>
              <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 font-bold text-amber-950">3-Score Average: ${fmt(s.nasAvg3, 1)} — ${esc(s.nasAction)}</div>
              <div class="text-slate-600"><strong>Eat-Sleep-Console (ESC) Adjunct:</strong> Can baby Eat ≥1 oz/breastfeed well, Sleep ≥1h undisturbed, and be Consoled within 10 min? If all YES → continue non-pharmacological care.</div>
            </div>` : ''}
          ${ui.scoreSub === 'npass' ? `
            <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-sm text-xs">
              <div class="flex justify-between items-center"><h3 class="text-sm font-black text-slate-900">N-PASS Neonatal Pain Score (0–10)</h3><span class="px-3 py-1 rounded-xl bg-indigo-800 text-white font-black">${s.npassTotal} / 10</span></div>
              ${[
                { k: 'crying', l: 'Crying / Irritability', o: ['None', 'Irritable/consolable', 'High-pitched/inconsolable'] },
                { k: 'behaviour', l: 'Behaviour State', o: ['Calm/quiet', 'Restless/squirming', 'Arching/kicking/constantly awake'] },
                { k: 'facial', l: 'Facial Expression', o: ['Relaxed', 'Minimal grimace', 'Continuous grimace/brow bulge'] },
                { k: 'tone', l: 'Extremity Tone', o: ['Relaxed', 'Intermittent fists/toes', 'Continuous clenched/tense'] },
                { k: 'vitals', l: 'Vital Signs (HR/RR/BP/SpO2)', o: ['Normal baseline', '↑10–20% / mild desat', '↑>20% / frequent desat/apnoea'] }
              ].map(it => `<div><div class="font-bold text-slate-700 mb-1">${esc(it.l)}</div><div class="grid grid-cols-3 gap-1">${it.o.map((opt, v) => `<button type="button" onclick="NEONATAL_MODULE.setNested('npass','${it.k}',${v})" class="px-2 py-1 rounded-lg border text-left ${ui.npass[it.k] === v ? 'bg-indigo-700 text-white border-indigo-700 font-bold' : 'bg-slate-50 border-slate-200'}">+${v}: ${esc(opt)}</button>`).join('')}</div></div>`).join('')}
              <div class="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 font-bold text-indigo-950">${esc(s.npassInterp)}</div>
            </div>` : ''}
        </div>`;
    } else if (ui.calcTab === 'growth') {
      const g = calcGrowth();
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-4 shadow-sm text-xs">
          <h3 class="text-sm font-black text-slate-900">Age, PMA, Corrected Age &amp; Growth Velocity Calculator</h3>
          ${g.warnings.map(w => `<div class="p-2.5 rounded-xl bg-rose-100 border border-rose-300 font-extrabold text-rose-900">${esc(w)}</div>`).join('')}
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <label><span class="font-bold text-slate-600">Birth GA (wks)</span><input type="text" inputmode="decimal" value="${esc(ui.gaWks)}" onchange="NEONATAL_MODULE.set('gaWks', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
            <label><span class="font-bold text-slate-600">Birth GA (+days)</span><input type="text" inputmode="decimal" min="0" max="6" value="${esc(ui.gaDays)}" onchange="NEONATAL_MODULE.set('gaDays', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
            <label><span class="font-bold text-slate-600">Postnatal Age (days)</span><input type="text" inputmode="decimal" value="${esc(ui.pnaDays)}" onchange="NEONATAL_MODULE.set('pnaDays', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
            <label><span class="font-bold text-slate-600">Birthweight (grams)</span><input type="text" inputmode="decimal" value="${esc(ui.bwGrams)}" onchange="NEONATAL_MODULE.set('bwGrams', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
            <label><span class="font-bold text-slate-600">Current Weight (grams)</span><input type="text" inputmode="decimal" value="${esc(ui.currGrams)}" onchange="NEONATAL_MODULE.set('currGrams', this.value)" class="mt-1 w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"></label>
            <label><span class="font-bold text-slate-600">Previous Weight (g) / Days</span><div class="flex gap-1 mt-1"><input type="text" inputmode="decimal" value="${esc(ui.prevGrams)}" onchange="NEONATAL_MODULE.set('prevGrams', this.value)" class="w-2/3 px-2 py-2 rounded-xl border border-slate-300 font-bold"><input type="text" inputmode="decimal" min="1" value="${esc(ui.gainDays)}" onchange="NEONATAL_MODULE.set('gainDays', this.value)" class="w-1/3 px-2 py-2 rounded-xl border border-slate-300 font-bold"></div></label>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="p-3 rounded-xl bg-teal-50 border border-teal-200"><div class="text-[10px] font-bold uppercase text-teal-800">Postmenstrual Age (PMA)</div><div class="text-lg font-black text-teal-950">${g.pmaWks} wks + ${g.pmaRemDays} d</div><div class="text-[11px] text-teal-700">${esc(g.corrLabel)}</div></div>
            <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-[10px] font-bold uppercase text-amber-800">% Weight Change from BW</div><div class="text-lg font-black text-amber-950">${g.pctLoss >= 0 ? '-' : '+'}${fmt(Math.abs(g.pctLoss), 1)}%</div><div class="text-[11px] text-amber-800">${esc(g.lossStatus)}</div></div>
            <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-[10px] font-bold uppercase text-indigo-800">Daily Weight Gain</div><div class="text-lg font-black text-indigo-950">${fmt(g.dailyGainGKgDay, 1)} g/kg/day</div><div class="text-[11px] text-indigo-800">${esc(g.gainStatus)}</div></div>
          </div>
        </div>`;
    } else if (ui.calcTab === 'drugconv') {
      const d = calcDrugInfusion();
      body = `
        <div class="space-y-4 text-xs">
          ${!d.valid && window.HUB_CALC && window.HUB_CALC.renderInlineWeightUnlock ? window.HUB_CALC.renderInlineWeightUnlock({ id: 'neoConvUnlock', title: 'Enter Neonatal Weight (0.4–15 kg) to Unlock Drug & Infusion Converter', error: d.error, value: ui.convWt, onSubmit: "NEONATAL_MODULE.set('convWt', this.value)" }) : d.warnings.map(w => `<div class="p-2.5 rounded-xl bg-rose-100 border-2 border-rose-400 font-extrabold text-rose-900">${esc(w)}</div>`).join('')}
          <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-sm">
            <h3 class="text-sm font-black text-slate-900">1. Weight-Based Dose → Volume to Draw (mL) Converter</h3>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              <label><span class="font-bold">Weight (kg)</span><input type="text" inputmode="decimal" step="0.05" value="${esc(ui.convWt)}" onchange="NEONATAL_MODULE.set('convWt', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold"></label>
              <label><span class="font-bold">Ordered Dose</span><input type="text" inputmode="decimal" step="0.5" value="${esc(ui.convDoseMgKg)}" onchange="NEONATAL_MODULE.set('convDoseMgKg', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold"></label>
              <label><span class="font-bold">Dose Unit</span><select onchange="NEONATAL_MODULE.set('convDoseUnit', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold bg-white"><option value="mg/kg" ${ui.convDoseUnit === 'mg/kg' ? 'selected' : ''}>mg/kg</option><option value="mcg/kg" ${ui.convDoseUnit === 'mcg/kg' ? 'selected' : ''}>mcg/kg</option></select></label>
              <label><span class="font-bold">Vial Stock (mg)</span><input type="text" inputmode="decimal" step="1" value="${esc(ui.convStockMg)}" onchange="NEONATAL_MODULE.set('convStockMg', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold"></label>
              <label><span class="font-bold">Per Volume (mL)</span><input type="text" inputmode="decimal" step="0.5" value="${esc(ui.convStockMl)}" onchange="NEONATAL_MODULE.set('convStockMl', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold"></label>
            </div>
            <div class="p-3 rounded-xl bg-teal-50 border border-teal-200 flex flex-wrap justify-between items-center gap-2">
              <div><strong>Total Dose:</strong> ${fmt(d.totalDoseMg, 3)} mg (${fmt(d.totalDoseMcg, 0)} mcg) • Stock: ${fmt(d.concMgPerMl, 2)} mg/mL</div>
              <div class="text-lg font-black text-teal-950">Draw Up: ${fmt(d.volToDrawMl, 2)} mL</div>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-sm">
            <h3 class="text-sm font-black text-slate-900">2. Continuous Infusion Converter (mcg/kg/min ↔ mL/hr)</h3>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              <label><span class="font-bold">Direction</span><select onchange="NEONATAL_MODULE.set('infMode', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold bg-white"><option value="doseToRate" ${ui.infMode === 'doseToRate' ? 'selected' : ''}>mcg/kg/min → mL/hr</option><option value="rateToDose" ${ui.infMode === 'rateToDose' ? 'selected' : ''}>mL/hr → mcg/kg/min</option></select></label>
              <label><span class="font-bold">Weight (kg)</span><input type="text" inputmode="decimal" step="0.05" value="${esc(ui.infWt)}" onchange="NEONATAL_MODULE.set('infWt', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold"></label>
              <label><span class="font-bold">Drug in Syringe (mg)</span><input type="text" inputmode="decimal" step="1" value="${esc(ui.infDrugMgInSyringe)}" onchange="NEONATAL_MODULE.set('infDrugMgInSyringe', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold"></label>
              <label><span class="font-bold">Total Syringe Vol (mL)</span><input type="text" inputmode="decimal" step="1" value="${esc(ui.infSyringeVolMl)}" onchange="NEONATAL_MODULE.set('infSyringeVolMl', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold"></label>
              ${ui.infMode === 'doseToRate'
                ? `<label><span class="font-bold">Target mcg/kg/min</span><input type="text" inputmode="decimal" step="0.5" value="${esc(ui.infDoseMcgKgMin)}" onchange="NEONATAL_MODULE.set('infDoseMcgKgMin', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold"></label>`
                : `<label><span class="font-bold">Pump Rate (mL/hr)</span><input type="text" inputmode="decimal" step="0.1" value="${esc(ui.infRateMlHr)}" onchange="NEONATAL_MODULE.set('infRateMlHr', this.value)" class="mt-1 w-full px-2.5 py-2 rounded-xl border border-slate-300 font-bold"></label>`}
            </div>
            <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 flex flex-wrap justify-between items-center gap-2">
              <div>Syringe Conc: <strong>${fmt(d.concMcgPerMl, 1)} mcg/mL</strong> • Standard 50 mL Rule (1 mL/hr = 1 mcg/kg/min): put <strong>${d.ruleOf3MgIn50} mg</strong> in 50 mL</div>
              <div class="text-lg font-black text-indigo-950">${fmt(d.calcDoseMcgKgMin, 2)} mcg/kg/min = ${fmt(d.calcRateMlHr, 2)} mL/hr</div>
            </div>
          </div>
        </div>`;
    

    
    } else if (ui.calcTab === 'newborn-check') {
      const NIPE_STEPS = [
        { k: 'hx',   title: '1. Maternal & SA Perinatal Check', desc: 'Verify HIV VL & infant PMTCT (birth PCR + NVP/AZT), Syphilis RPR (treated ≥30d?), TB screen, IM Vit K1, BCG (R deltoid) & OPV0.' },
        { k: 'anth', title: '2. Anthropometry & Ballard GA', desc: 'Plot birth weight, length, OFC on Fenton (<37w) or WHO chart; check % weight loss (<10% normal) & Ballard maturity.' },
        { k: 'skin', title: '3. Skin, Jaundice (µmol/L) & Cord', desc: 'Document Mongolian spots; check 3-vessel cord (2A, 1V); exclude jaundice <24h, palms/soles rash (syphilis), vesicles (HSV), omphalitis.' },
        { k: 'head', title: '4. Head, Fontanel & Birth Trauma', desc: 'Measure OFC, palpate anterior fontanel upright, differentiate caput vs cephalohaematoma vs subgaleal haemorrhage (post-vacuum emergency!).' },
        { k: 'eyes', title: '5. Eyes (Red Reflex) & Ears', desc: 'Dim lights → Brückner red reflex bilaterally (rule out leucocoria/cataract/retinoblastoma & corneal haze); check ear position & patency.' },
        { k: 'ent',  title: '6. Nose (Choanae) & Palate Palpation', desc: 'Verify nasal patency (choanal atresia/CHARGE); BOTH inspect AND digitally palpate hard/soft palate (submucous cleft) + suck.' },
        { k: 'cv',   title: '7. Heart, Situs, Pulses & SpO2', desc: 'Listen quiet baby FIRST: situs, rate, murmur, FEMORAL PULSES (CoA!), pre/post-ductal SpO2 (R hand vs foot).' },
        { k: 'abd',  title: '8. Abdomen, Anus & Genitalia', desc: 'Soft, liver 1–2 cm RCM, kidneys, patent anus + meconium <24–48h, bilateral descended testes / urethral meatus (NO circumcision if hypospadias!).' },
        { k: 'msk',  title: '9. Spine, Hips (Barlow/Ortolani) & Feet', desc: 'Intact spine (Rule of 2.5 & 5 for sacral dimple), Barlow & Ortolani one hip at a time (SA RtHB birth + 6w), passive foot correctability (CAVE clubfoot).' },
        { k: 'neuro',title: '10. Tone & Primitive Reflexes (LAST)', desc: 'Symmetrical flexed tone, resting tongue (fasciculations = SMA!), Moro (asymmetric = Erb/clavicle), palmar grasp (absent = Klumpke), rooting.' }
      ];
      const RED_FLAGS = [
        ['rf_jaundice', 'Jaundice <24h of life or pale stools (plot TSB in µmol/L!)'],
        ['rf_redref',   'Absent / white red reflex (leucocoria) or corneal haze'],
        ['rf_femoral',  'Weak / absent femoral pulses or SpO2 diff >3% (CoA / critical CHD)'],
        ['rf_hip',      'Positive Barlow / Ortolani clunk or limited abduction (DDH)'],
        ['rf_bilious',  'Bilious (green) vomiting or scaphoid abdomen (surgical emergency)'],
        ['rf_sua',      'Single umbilical artery (2-vessel cord) or omphalitis erythema']
      ];
      const doneCnt = NIPE_STEPS.filter(s => ui.nipe[s.k]).length;
      const activeFlags = RED_FLAGS.filter(([k]) => ui.nipeFlags[k]);
      const summaryText = `I examined ${ui.nipeName || 'this neonate'} (GA ${ui.nipeGa || 'term'}w, birth weight ${ui.nipeWt || '—'} g). Completed ${doneCnt}/${NIPE_STEPS.length} SA Newborn Exam domains. ` +
        (activeFlags.length
          ? `URGENT RED FLAGS IDENTIFIED: ${activeFlags.map(([,l]) => l).join('; ')} — immediate escalation initiated per SA STG/CHBAH protocols.`
          : `Maternal HIV/RPR/TB prophylaxis and birth Vit K/BCG/OPV0 verified. Infant is warm, pink, vigorous; bilateral red reflexes present; palate intact on inspection and palpation; heart sounds normal with strong equal femoral pulses; 3-vessel cord clean; patent anus; spine intact; Barlow/Ortolani negative; tone and primitive reflexes appropriate for GA.`);
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">Interactive Step-by-Step Newborn Examination Walkthrough (Talley &amp; O'Connor Ch 38 + SA RtHB)</h3>
              <p class="text-xs text-slate-500">Tick each domain as you examine; flag any abnormality for instant SA escalation alerts &amp; auto-generated OSCE/Ward presentation.</p>
            </div>
            <span class="px-3 py-1 rounded-full text-xs font-extrabold ${doneCnt === NIPE_STEPS.length ? 'bg-emerald-100 text-emerald-800' : 'bg-teal-50 text-teal-800 border border-teal-200'}">${doneCnt}/${NIPE_STEPS.length} Completed</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            ${NIPE_STEPS.map(s => `
              <label class="flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition ${ui.nipe[s.k] ? 'bg-emerald-50/70 border-emerald-300' : 'bg-slate-50/50 border-slate-200 hover:border-teal-300'}">
                <input type="checkbox" ${ui.nipe[s.k] ? 'checked' : ''} onchange="NEONATAL_MODULE.toggleNipe('${s.k}')" class="mt-0.5 accent-teal-700" />
                <div class="text-xs"><div class="font-extrabold text-slate-900">${esc(s.title)}</div><div class="text-slate-600 mt-0.5 leading-relaxed">${esc(s.desc)}</div></div>
              </label>
            `).join('')}
          </div>
          <div class="p-4 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2">
            <div class="text-xs font-extrabold uppercase tracking-wider text-rose-900">Never-Miss Newborn Red-Flag Triggers (Tick if Present)</div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-1.5">
              ${RED_FLAGS.map(([k, lbl]) => `
                <label class="flex items-center gap-2 text-xs text-rose-950 cursor-pointer">
                  <input type="checkbox" ${ui.nipeFlags[k] ? 'checked' : ''} onchange="NEONATAL_MODULE.toggleNipeFlag('${k}')" class="accent-rose-600" />
                  <span>${esc(lbl)}</span>
                </label>
              `).join('')}
            </div>
          </div>
          <div class="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-teal-300">Auto-Generated CCA / Ward Round Presentation Summary</span>
              <button type="button" onclick="NEONATAL_MODULE.resetNipe()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-200">Reset Checklist</button>
            </div>
            <p class="text-xs leading-relaxed text-slate-200">${esc(summaryText)}</p>
          </div>
        </div>
      `;

    }

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          ${cTabs.map(t => `<button type="button" onclick="NEONATAL_MODULE.set('calcTab','${t.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${ui.calcTab === t.id ? 'bg-teal-700 text-white shadow' : 'text-slate-700 hover:bg-white'}">${esc(t.label)}</button>`).join('')}
        </div>
        ${body}
      </div>`;
  }

  function renderNormsSection() {
    const norms = getDB().referenceNorms || {};
    return `
      <div class="space-y-4 text-xs">
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h3 class="text-sm font-black text-slate-900 mb-2">GA-Stratified Normal Neonatal Vitals [SA STG Ch. 19]</h3>
          <div class="overflow-x-auto"><table class="w-full text-left border-collapse">
            <thead><tr class="bg-teal-50 text-teal-900 border-b border-teal-200"><th class="p-2">GA Group</th><th class="p-2">HR</th><th class="p-2">RR</th><th class="p-2">BP / MAP Target</th><th class="p-2">SpO2 Target</th><th class="p-2">Skin Temp</th></tr></thead>
            <tbody class="divide-y divide-slate-100">${(norms.vitals || []).map(v => `<tr><td class="p-2 font-extrabold">${esc(v.group)}</td><td class="p-2">${esc(v.hr)}</td><td class="p-2">${esc(v.rr)}</td><td class="p-2 font-semibold">${esc(v.map)}</td><td class="p-2 font-bold text-teal-800">${esc(v.spo2)}</td><td class="p-2">${esc(v.temp)}</td></tr>`).join('')}</tbody>
          </table></div>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h3 class="text-sm font-black text-slate-900 mb-2">Neonatal SI Laboratory Reference Ranges (SA SI Units First)</h3>
          <div class="overflow-x-auto"><table class="w-full text-left border-collapse">
            <thead><tr class="bg-slate-50 text-slate-800 border-b border-slate-200"><th class="p-2">Parameter</th><th class="p-2">SA SI Range</th><th class="p-2">US Ref</th><th class="p-2">Clinical Pearl</th></tr></thead>
            <tbody class="divide-y divide-slate-100">${(norms.labsSI || []).map(l => `<tr><td class="p-2 font-extrabold">${esc(l.param)}</td><td class="p-2 font-bold text-emerald-900">${esc(l.siRange)}</td><td class="p-2 text-slate-500">${esc(l.usRef)}</td><td class="p-2 text-slate-700">${esc(l.note)}</td></tr>`).join('')}</tbody>
          </table></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <h3 class="text-sm font-black text-slate-900 mb-2">Neonatal Blood Gas Targets (kPa &amp; mmHg)</h3>
            <div class="space-y-2">${(norms.bloodGasSI || []).map(b => `<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><div class="font-extrabold text-slate-900">${esc(b.param)}: <span class="text-teal-800">${esc(b.target)}</span></div><div class="text-[11px] text-rose-800 mt-0.5">${esc(b.critical)}</div></div>`).join('')}</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <h3 class="text-sm font-black text-slate-900 mb-2">Preterm PRBC Transfusion Thresholds [SA STG 19.2.2]</h3>
            <div class="space-y-2">${(norms.transfusionThresholds || []).map(t => `<div class="p-2.5 rounded-xl bg-rose-50/60 border border-rose-200"><div class="font-extrabold text-slate-900">${esc(t.scenario)}</div><div class="text-rose-900 font-bold">${esc(t.hb)} → ${esc(t.volume)}</div></div>`).join('')}</div>
          </div>
        </div>
      </div>`;
  }

  function renderView() {
    const sections = [
      { id: 'conditions', label: 'Conditions & Diseases', icon: 'book-open' },
      { id: 'oncall', label: 'On-Call Problems', icon: 'alert-triangle' },
      { id: 'perinatal', label: 'Perinatal & Preterm', icon: 'baby' },
      { id: 'procedures', label: 'Procedures', icon: 'stethoscope' },
      { id: 'formulary', label: 'Drug Formulary', icon: 'pill' },
      { id: 'calculators', label: 'Calculators & Scores', icon: 'calculator' },
      { id: 'norms', label: 'Quick Guides & Norms', icon: 'clipboard-list' }
    ];

    let panel = '';
    if (ui.section === 'conditions') panel = renderConditionsSection();
    else if (ui.section === 'oncall') panel = renderOnCallSection();
    else if (ui.section === 'perinatal') panel = renderPerinatalSection();
    else if (ui.section === 'procedures') panel = renderProceduresSection();
    else if (ui.section === 'formulary') panel = renderFormularySection();
    else if (ui.section === 'calculators') panel = renderCalculatorsSection();
    else panel = renderNormsSection();

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h2 class="text-xl font-black text-slate-900">Neonatology Hub <span class="text-xs font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 align-middle">SA STG Ch. 19 First</span></h2>
              ${window.PATIENT_CTX ? window.PATIENT_CTX.auditBadge('SA STG Ch. 19 (Jul 2026) • Gomella\'s 8e Depth', 'v31.0') : ''}
            </div>
            <p class="text-xs text-slate-500 mt-0.5">Unified SA STG-First Neonatology Reference • SI Units First (mmol/L, µmol/L, kPa) • Conditions, On-Call, DR/Preterm, Procedures, Formulary &amp; 7 Calculator Suites</p>
          </div>
          <button type="button" onclick="HUB.navigate('neonatal')" class="px-3 py-1.5 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-900 text-xs font-bold hover:bg-cyan-100">CHBAH Teaching Notes →</button>
        </div>

        <div class="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          ${sections.map(s => `
            <button type="button" onclick="NEONATAL_MODULE.setSection('${s.id}')"
              class="flex-1 min-w-[125px] flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold transition ${ui.section === s.id ? 'bg-teal-700 text-white shadow' : 'text-slate-700 hover:bg-slate-100'}">
              <i data-lucide="${s.icon}" class="w-3.5 h-3.5 shrink-0"></i><span>${esc(s.label)}</span>
            </button>`).join('')}
        </div>
        ${panel}
      </div>`;
  }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') window.HUB.renderCurrentView();
  }

  const LEGACY_CALC_TABS = new Set(['bilirubin', 'gir', 'fluids', 'resus', 'thompson', 'sarnat', 'resp', 'scores', 'growth', 'drugconv']);

  window.NEONATAL_MODULE = {
    renderView,
    setSection(sec) { ui.section = sec; rerender(); },
    syncFromPatient(pt) {
      if (!pt) return;
      const raw = String(pt.weightKg || '').trim();
      if (!raw) { ui.girWt = ''; ui.resusWt = ''; ui.infWt = ''; return; }
      const n = parseFloat(raw.replace(',', '.'));
      if (isFinite(n) && n >= 0.4 && n <= 15) {
        const sVal = String(n);
        ui.girWt = sVal;
        ui.resusWt = sVal;
        ui.infWt = sVal;
      }
    },
    openCalc(calcTab, scoreSub) {
      ui.section = 'calculators';
      ui.calcTab = (calcTab === 'gir') ? 'fluids' : (calcTab === 'thompson' || calcTab === 'sarnat') ? 'scores' : calcTab;
      if (scoreSub) ui.scoreSub = scoreSub;
      else if (calcTab === 'thompson' || calcTab === 'sarnat') ui.scoreSub = 'thompson';
      rerender();
    },
    openCondition(condId) { ui.section = 'conditions'; if (condId) ui.selectedCondition = condId; rerender(); },
    openOnCall(ocId) {
      ui.section = 'oncall'; rerender();
      if (ocId) setTimeout(() => { const el = document.getElementById('neo-oc-' + ocId); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('ring-4', 'ring-teal-400'); setTimeout(() => el.classList.remove('ring-4', 'ring-teal-400'), 2200); } }, 80);
    },
    openPerinatal(periId) {
      ui.section = 'perinatal'; rerender();
      if (periId) setTimeout(() => { const el = document.getElementById('neo-peri-' + periId); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('ring-4', 'ring-teal-400'); setTimeout(() => el.classList.remove('ring-4', 'ring-teal-400'), 2200); } }, 80);
    },
    openProcedure(procId) {
      ui.section = 'procedures'; rerender();
      if (procId) setTimeout(() => { const el = document.getElementById('neo-proc-' + procId); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('ring-4', 'ring-teal-400'); setTimeout(() => el.classList.remove('ring-4', 'ring-teal-400'), 2200); } }, 80);
    },
    openDrug(drugQuery) { ui.section = 'formulary'; ui.drugFilter = drugQuery || ''; rerender(); },
    setTab(t) {
      if (LEGACY_CALC_TABS.has(t)) this.openCalc(t);
      else { ui.section = t; rerender(); }
    },
    set(k, v) {
      ui[k] = v;
      if (k === 'condFilter' && typeof document !== 'undefined') {
        const box = document.getElementById('neoCondListWrap');
        if (box) {
          const tmp = document.createElement('div');
          tmp.innerHTML = renderConditionsSection();
          const fresh = tmp.querySelector('#neoCondListWrap');
          if (fresh) { box.innerHTML = fresh.innerHTML; return; }
        }
      }
      if (k === 'drugFilter' && typeof document !== 'undefined') {
        const grid = document.getElementById('neoDrugGrid');
        const head = document.getElementById('neoDrugHeading');
        if (grid) {
          const tmp = document.createElement('div');
          tmp.innerHTML = renderFormularySection();
          const freshGrid = tmp.querySelector('#neoDrugGrid');
          const freshHead = tmp.querySelector('#neoDrugHeading');
          if (freshGrid) {
            grid.innerHTML = freshGrid.innerHTML;
            if (head && freshHead) head.textContent = freshHead.textContent;
            return;
          }
        }
      }
      rerender();
    },
    setNested(objKey, fieldKey, val) { if (ui[objKey]) ui[objKey][fieldKey] = Number(val) || 0; rerender(); },
    toggleRecall(k) { ui.revealedRecall[k] = !ui.revealedRecall[k]; rerender(); },
    generateAndOpen(q) { generateNeonatalEntry(q); rerender(); },
    generateNeonatalEntry,
    syncWeight(w) {
      const s = String(w);
      ui.resusWt = s; ui.girWt = s; ui.convWt = s; ui.infWt = s;
      if (Number(w) > 0 && Number(w) < 10) ui.currGrams = String(Math.round(Number(w) * 1000));
    },
    resetFromPatient() {
      ui.resusWt = ''; ui.girWt = ''; ui.convWt = ''; ui.infWt = ''; ui.currGrams = '2640';
    },
    setThompson(k, v) { ui.thompson[k] = Number(v) || 0; rerender(); },
    resetThompson() { Object.keys(ui.thompson).forEach(k => { ui.thompson[k] = 0; }); rerender(); },
    toggleNipe(k) { ui.nipe[k] = !ui.nipe[k]; rerender(); },
    toggleNipeFlag(k) { ui.nipeFlags[k] = !ui.nipeFlags[k]; rerender(); },
    resetNipe() { ui.nipe = {}; ui.nipeFlags = {}; rerender(); },
    calcBilirubin,
    calcGir,
    calcResus,
    calcThompson,
    calcGrowth,
    calcRespScores,
    calcClinicalScores,
    calcDrugInfusion
  };
})();
