/* ============================================================================
 * Mayat Study Hub v14.0 — Official SA Paediatric STG & EML Interactive Module
 * Source: Standard Treatment Guidelines & Essential Medicines List (South Africa)
 *         Paediatric Hospital Level — Fifth Edition (2023), NEMLC 2025–2029,
 *         Updated July 2026 (National Department of Health).
 *
 * Educational Reference Module: Not a substitute for clinical judgement,
 * institutional protocols, or independent clinician/pharmacist verification.
 * ============================================================================ */
(function () {
  'use strict';

  const STORAGE_KEY = 'mayat_stg_state_v14';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtNum(n, decimals) {
    if (typeof n !== 'number' || !isFinite(n)) return '—';
    const d = decimals != null ? decimals : (n < 1 ? 2 : (n < 10 ? 2 : (n < 100 ? 1 : 0)));
    return Number(n.toFixed(d)).toString();
  }

  function loadStgPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
          recent: Array.isArray(parsed.recent) ? parsed.recent : []
        };
      }
    } catch (e) {}
    return { bookmarks: [], recent: [] };
  }

  function saveStgPrefs(prefs) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (e) {}
  }

  const prefs = loadStgPrefs();

  const ui = {
    tab: 'overview',          // 'overview' | 'index' | 'drugs' | 'calculator' | 'pathways' | 'bookmarks' | 'governance'
    chapterFilter: 'all',
    specFilter: 'all',
    indexQuery: '',
    activeSectionId: 'stg-1-1-3',
    specialPageKey: null,
    drugQuery: '',
    drugSpecFilter: 'all',
    calcDrugId: 'drug-adrenaline-anaphylaxis',
    calcIndId: 'ind-adrenaline-anaphylaxis-im',
    calcWeight: '',
    calcAgeMonths: '',
    calcStratumId: '',
    activePathwayId: 'pw-anaphylaxis',
    pathwayChecks: {},
    drawerOpen: false,
    drawerType: null,         // 'section' | 'drug' | 'pathway'
    drawerId: null,
    phcWeightKg: '',
    phcDrugQuery: '',
    phcShowRaw: false,
    phcApp4View: 'all',       // 'all' | 'drugs' | 'arv'
    phcPefCm: '130',
    phcPefPop: 'afrM',        // 'afrM' | 'afrF' | 'caucM' | 'caucF'
    phcPefObs: '',
    phcPefPostBd: '',
    phcPefHigh: '',
    phcPefLow: '',
    phcSpacerAge: '1-5',
    phcTechId: 'C'
  };

  function getData() {
    return window.HUB_STG_EML || { meta: {}, chapters: [], sections: [], drugs: [], pathways: [], specialPages: {}, crossRefs: {} };
  }

  function findSection(id) {
    return (getData().sections || []).find(s => s.id === id) || null;
  }

  function findSectionByNum(num) {
    const clean = String(num || '').trim();
    return (getData().sections || []).find(s => s.sectionNum === clean) || null;
  }

  function findDrug(id) {
    return (getData().drugs || []).find(d => d.id === id) || null;
  }

  function findPathway(id) {
    return (getData().pathways || []).find(p => p.id === id) || null;
  }

  function recordRecent(type, id, title, ref) {
    if (!id) return;
    prefs.recent = [{ type, id, title, ref, ts: Date.now() }, ...prefs.recent.filter(r => !(r.type === type && r.id === id))].slice(0, 18);
    saveStgPrefs(prefs);
  }

  function isBookmarked(type, id) {
    return prefs.bookmarks.some(b => b.type === type && b.id === id);
  }

  function toggleBookmark(type, id, title, ref) {
    if (isBookmarked(type, id)) {
      prefs.bookmarks = prefs.bookmarks.filter(b => !(b.type === type && b.id === id));
    } else {
      prefs.bookmarks = [{ type, id, title, ref, ts: Date.now() }, ...prefs.bookmarks];
    }
    saveStgPrefs(prefs);
    rerenderIfActive();
    renderDrawerDom();
  }

  function rerenderIfActive() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    } else {
      const root = document.getElementById('stgModuleRoot');
      if (root) {
        root.innerHTML = renderViewInner();
        if (window.lucide) window.lucide.createIcons();
      }
    }
  }

  // =========================================================================
  // PURE, STRICTLY SAFEGUARDED PAEDIATRIC DOSING CALCULATOR ENGINE
  // =========================================================================
  function calculateDose(drugId, indId, inputs) {
    const drug = findDrug(drugId);
    if (!drug) return { status: 'error', reason: 'Medication not found in official STG directory.' };
    const ind = (drug.indications || []).find(i => i.id === indId) || (drug.indications || [])[0];
    if (!ind || !ind.calcRule) {
      return { status: 'blocked', reason: 'No validated dosing calculation rule is available for this indication. Refer directly to the original STG text.' };
    }

    const rule = ind.calcRule;
    const baseCitation = {
      edition: getData().meta.edition + ' — Updated ' + getData().meta.lastUpdated,
      section: ind.stgSection,
      stgPage: ind.stgPage,
      pdfPage: ind.pdfPage,
      route: ind.route,
      formulation: ind.formulation,
      clinicalReviewStatus: rule.clinicalReviewStatus || 'pending_clinician_pharmacist_signoff',
      additionalClinicalInfo: rule.requiresAdditionalClinicalInfo || ''
    };

    // 1. Non-weight-based fixed dose
    if (rule.type === 'fixed_non_weight') {
      return {
        status: 'ok',
        isWeightBased: false,
        dosePerAdmin: rule.fixedDoseText,
        totalDailyDose: rule.frequencyText,
        frequency: rule.frequencyText,
        duration: rule.durationText,
        maxSingleDose: ind.maxSingleDoseText,
        maxDailyDose: ind.maxDailyDoseText,
        formulation: ind.formulation,
        calculatedVolume: 'Included in fixed STG volume specification above',
        capApplied: false,
        explanation: 'Non-weight-based fixed dosing per official STG (' + ind.stgSection + ', p. ' + ind.stgPage + '). Do not scale by body weight.',
        citation: baseCitation
      };
    }

    // 2. Age-stratified non-weight-based fixed dose (e.g. Vitamin A in Measles)
    if (rule.type === 'age_fixed_non_weight') {
      const stratum = (rule.strata || []).find(s => s.id === inputs.stratumId);
      if (!stratum) {
        return { status: 'missing_input', reason: 'Select the child\'s age group to determine the non-weight-based STG dose.', citation: baseCitation };
      }
      return {
        status: 'ok',
        isWeightBased: false,
        dosePerAdmin: stratum.fixedText,
        totalDailyDose: stratum.fixedText,
        frequency: rule.frequencyText,
        duration: rule.durationText,
        maxSingleDose: ind.maxSingleDoseText,
        maxDailyDose: ind.maxDailyDoseText,
        formulation: ind.formulation,
        calculatedVolume: 'Not applicable (capsule/unit dose — verify formulation locally)',
        capApplied: false,
        explanation: 'Age-stratified, non-weight-based fixed dose for ' + stratum.label + ' per STG ' + ind.stgSection + ' (p. ' + ind.stgPage + ').',
        citation: baseCitation
      };
    }

    // All remaining rules require a valid weight in kg
    const rawW = inputs && inputs.weightKg !== undefined ? String(inputs.weightKg).trim() : '';
    if (rawW === '') {
      return { status: 'missing_input', reason: 'Enter patient weight in kilograms (kg) to calculate.', citation: baseCitation };
    }
    const w = Number(rawW);
    if (!isFinite(w) || w <= 0) {
      return { status: 'invalid_input', reason: 'Weight must be a positive number greater than 0 kg.', citation: baseCitation };
    }
    if (w > 150) {
      return { status: 'invalid_input', reason: 'Weight exceeds 150 kg — verify entry. Paediatric STG rules do not support weights above 150 kg.', citation: baseCitation };
    }

    // Check explicit minimum age restriction if specified by STG
    if (rule.minAgeMonths != null) {
      const rawAge = inputs && inputs.ageMonths !== undefined ? String(inputs.ageMonths).trim() : '';
      if (rawAge === '') {
        return { status: 'missing_input', reason: 'Patient age (in months) is required to verify STG age safety restriction (' + ind.ageRestriction + ').', citation: baseCitation };
      }
      const ageM = Number(rawAge);
      if (!isFinite(ageM) || ageM < 0) {
        return { status: 'invalid_input', reason: 'Age in months must be 0 or greater.', citation: baseCitation };
      }
      if (ageM < rule.minAgeMonths) {
        return {
          status: 'contraindicated',
          reason: rule.ageBlockReason || ('Age restriction not met: ' + ind.ageRestriction),
          citation: baseCitation
        };
      }
    }

    const weightWarning = w > 50 ? 'Weight > 50 kg: confirm whether adult dosing ceiling applies per institutional protocol.' : (w < 1.5 ? 'Very low birthweight (< 1.5 kg): verify neonatal/NICU specialist dosing.' : '');

    // 3. Weight-band table (e.g., Annexure 1 Amoxicillin/clavulanate 14:1)
    if (rule.type === 'weight_band_table') {
      const band = (rule.bands || []).find(b => w >= b.minKg && w <= b.maxKg);
      if (!band) {
        return {
          status: 'blocked',
          reason: 'Weight ' + fmtNum(w, 2) + ' kg falls outside the official STG Annexure 1 weight bands (> 2 kg). Do not extrapolate — consult specialist/neonatal protocol.',
          citation: baseCitation
        };
      }
      return {
        status: 'ok',
        isWeightBased: true,
        dosePerAdmin: band.doseMg + ' mg amoxicillin component',
        totalDailyDose: (band.doseMg * 2) + ' mg/day amoxicillin component (2 doses/day)',
        frequency: rule.frequencyText,
        duration: rule.durationText,
        maxSingleDose: ind.maxSingleDoseText,
        maxDailyDose: ind.maxDailyDoseText,
        formulation: rule.formulationLabel + (band.capsule !== '—' ? ' OR ' + band.capsule : ''),
        calculatedVolume: band.volumeMl + ' mL per dose (verified for 14:1 600mg/42.9mg/5mL ONLY)',
        capApplied: w > 25,
        capNote: w > 25 ? 'Maximum weight band (> 25 kg) applied: 1200 mg (10 mL) 12 hourly.' : '',
        weightWarning,
        explanation: 'Matched official Annexure 1 weight band (' + band.minKg + '–' + band.maxKg + ' kg; typical age ' + band.ageNote + ') for 14:1 suspension: ' + band.doseMg + ' mg (' + band.volumeMl + ' mL) every 12 hours.',
        citation: baseCitation
      };
    }

    // 4. TB Weight-band table (Ch 10, p. 10.9)
    if (rule.type === 'tb_weight_band') {
      const band = (rule.bands || []).find(b => w >= b.minKg && w <= b.maxKg);
      if (!band) {
        return {
          status: 'blocked',
          reason: 'Weight ' + fmtNum(w, 2) + ' kg is outside the STG paediatric dispersible TB table (2.0–24.9 kg). For ≥ 25 kg use adult FDC dosing (STG Ch 10); for < 2 kg consult paediatrician.',
          citation: baseCitation
        };
      }
      return {
        status: 'ok',
        isWeightBased: true,
        dosePerAdmin: 'RHZ 75/50/150 mg: ' + band.rhz + ' | Ethambutol (if indicated): ' + band.ethambutol,
        totalDailyDose: 'Once daily (Continuation phase RH 75/50 mg: ' + band.rh + ')',
        frequency: rule.frequencyText,
        duration: rule.durationText,
        maxSingleDose: ind.maxSingleDoseText,
        maxDailyDose: ind.maxDailyDoseText,
        formulation: rule.formulationLabel,
        calculatedVolume: 'Dispersed volume shown above (disperse 1 RHZ tab in 4 mL water; discard unused portion)',
        capApplied: false,
        weightWarning,
        explanation: 'Matched official STG Table (p. 10.9) weight band ' + band.minKg + '–' + band.maxKg + ' kg → Intensive phase RHZ ' + band.rhz + ' daily; Continuation phase RH ' + band.rh + ' daily.',
        citation: baseCitation
      };
    }

    // 5. Weight-based mass + verified concentration volume (Adrenaline 1:1000 IM / 1:10 000 IV)
    if (rule.type === 'weight_volume_and_mass') {
      const rawDose = w * rule.dosePerKg;
      let finalDose = rawDose;
      let capApplied = false;
      if (rule.maxSingleDose != null && finalDose > rule.maxSingleDose) {
        finalDose = rule.maxSingleDose;
        capApplied = true;
      }
      const volMl = finalDose / rule.verifiedConcentration.mcgPerMl;
      return {
        status: 'ok',
        isWeightBased: true,
        dosePerAdmin: fmtNum(finalDose, 1) + ' ' + rule.outputUnit + (finalDose >= 1000 ? ' (' + fmtNum(finalDose / 1000, 2) + ' mg)' : ''),
        totalDailyDose: 'Acute emergency per-dose administration (not a fixed daily total)',
        frequency: rule.frequencyText,
        duration: rule.durationText,
        maxSingleDose: ind.maxSingleDoseText,
        maxDailyDose: ind.maxDailyDoseText,
        formulation: rule.verifiedConcentration.label,
        calculatedVolume: fmtNum(volMl, 2) + ' mL of ' + rule.verifiedConcentration.label,
        capApplied,
        capNote: capApplied ? ('Single-dose cap applied: calculated ' + fmtNum(rawDose, 1) + ' ' + rule.outputUnit + ' capped at STG maximum ' + rule.maxSingleDose + ' ' + rule.outputUnit + ' (' + rule.maxSingleVolumeMl + ' mL).') : '',
        weightWarning,
        explanation: fmtNum(w, 2) + ' kg × ' + rule.dosePerKg + ' ' + rule.doseUnit + ' = ' + fmtNum(rawDose, 1) + ' ' + rule.outputUnit + (capApplied ? ' → capped at ' + rule.maxSingleDose + ' ' + rule.outputUnit : '') + '. At verified concentration ' + rule.verifiedConcentration.label + ' → ' + fmtNum(volMl, 2) + ' mL.',
        citation: baseCitation
      };
    }

    // 6. Weight-based single-value mass (mg/kg/dose or mcg/kg/dose)
    if (rule.type === 'weight_mass') {
      const rawDose = w * rule.dosePerKg;
      let finalDose = rawDose;
      let capApplied = false;
      if (rule.maxSingleDose != null && finalDose > rule.maxSingleDose) {
        finalDose = rule.maxSingleDose;
        capApplied = true;
      }
      let dailyText = 'Per clinical response / single-dose schedule';
      if (rule.dosesPerDayMin && rule.dosesPerDayMax) {
        if (rule.dosesPerDayMin === rule.dosesPerDayMax) {
          dailyText = fmtNum(finalDose * rule.dosesPerDayMin, 1) + ' ' + rule.outputUnit + '/day (' + rule.dosesPerDayMin + ' dose' + (rule.dosesPerDayMin > 1 ? 's' : '') + '/day)';
        } else {
          dailyText = fmtNum(finalDose * rule.dosesPerDayMin, 1) + '–' + fmtNum(finalDose * rule.dosesPerDayMax, 1) + ' ' + rule.outputUnit + '/day (' + rule.dosesPerDayMin + '–' + rule.dosesPerDayMax + ' doses/day)';
        }
      }
      return {
        status: 'ok',
        isWeightBased: true,
        dosePerAdmin: fmtNum(finalDose, 1) + ' ' + rule.outputUnit,
        totalDailyDose: dailyText,
        frequency: rule.frequencyText,
        duration: rule.durationText,
        maxSingleDose: ind.maxSingleDoseText,
        maxDailyDose: ind.maxDailyDoseText,
        formulation: ind.formulation,
        calculatedVolume: 'Not calculated — concentration not fixed in STG section; verify local vial/suspension strength before drawing mL',
        capApplied,
        capNote: capApplied ? ('Maximum single-dose cap applied: raw ' + fmtNum(rawDose, 1) + ' ' + rule.outputUnit + ' capped at ' + rule.maxSingleDose + ' ' + rule.outputUnit + '.') : '',
        weightWarning,
        explanation: fmtNum(w, 2) + ' kg × ' + rule.dosePerKg + ' ' + rule.doseUnit + ' = ' + fmtNum(rawDose, 1) + ' ' + rule.outputUnit + ' per administration' + (capApplied ? ' (capped at ' + rule.maxSingleDose + ' ' + rule.outputUnit + ')' : '') + '. Units strictly preserved as per-dose (not mg/kg/day).',
        citation: baseCitation
      };
    }

    // 7. Weight-based mass range (e.g., Salbutamol neb, Ibuprofen, MgSO4, Promethazine)
    if (rule.type === 'weight_mass_range') {
      const rawMin = w * rule.dosePerKgMin;
      const rawMax = w * rule.dosePerKgMax;
      let finMin = rawMin;
      let finMax = rawMax;
      let capApplied = false;
      let capNotes = [];
      if (rule.maxSingleDose != null) {
        if (finMin > rule.maxSingleDose) { finMin = rule.maxSingleDose; capApplied = true; }
        if (finMax > rule.maxSingleDose) { finMax = rule.maxSingleDose; capApplied = true; capNotes.push('Single dose capped at ' + rule.maxSingleDose + ' ' + rule.outputUnit + '.'); }
      }
      let dailyText = 'Acute per-dose administration';
      if (rule.dosesPerDayMin && rule.dosesPerDayMax) {
        let dayMin = finMin * rule.dosesPerDayMin;
        let dayMax = finMax * rule.dosesPerDayMax;
        if (rule.maxDailyPerKg != null) {
          const maxDay = w * rule.maxDailyPerKg;
          if (dayMax > maxDay) {
            dayMax = maxDay;
            capApplied = true;
            capNotes.push('Total daily dose capped at ' + rule.maxDailyPerKg + ' ' + rule.outputUnit + '/kg/day (' + fmtNum(maxDay, 1) + ' ' + rule.outputUnit + '/day).');
          }
        }
        dailyText = fmtNum(dayMin, 1) + '–' + fmtNum(dayMax, 1) + ' ' + rule.outputUnit + '/day';
      }
      return {
        status: 'ok',
        isWeightBased: true,
        dosePerAdmin: (finMin === finMax ? fmtNum(finMin, 2) : fmtNum(finMin, 2) + '–' + fmtNum(finMax, 2)) + ' ' + rule.outputUnit,
        totalDailyDose: dailyText,
        frequency: rule.frequencyText,
        duration: rule.durationText,
        maxSingleDose: ind.maxSingleDoseText,
        maxDailyDose: ind.maxDailyDoseText,
        formulation: ind.formulation,
        calculatedVolume: 'Not calculated — verify local formulation concentration before drawing mL',
        capApplied,
        capNote: capNotes.join(' '),
        weightWarning,
        explanation: fmtNum(w, 2) + ' kg × (' + rule.dosePerKgMin + '–' + rule.dosePerKgMax + ' ' + rule.doseUnit + ') = ' + fmtNum(rawMin, 2) + '–' + fmtNum(rawMax, 2) + ' ' + rule.outputUnit + ' per dose' + (capApplied ? ' (STG cap applied)' : '') + '.',
        citation: baseCitation
      };
    }

    // 8. Age-capped weight mass (Prednisone in Asthma/Croup: <2y 20mg, 2-5y 30mg, 6-12y 40mg)
    if (rule.type === 'age_capped_weight_mass') {
      const capObj = (rule.ageCaps || []).find(c => c.id === inputs.stratumId);
      if (!capObj) {
        return { status: 'missing_input', reason: 'Select the child\'s age band (<2y, 2–5y, or 6–12y) so the STG maximum dose cap (20 / 30 / 40 mg) can be enforced.', citation: baseCitation };
      }
      const rawMin = w * rule.dosePerKgMin;
      const rawMax = w * rule.dosePerKgMax;
      const finMin = Math.min(rawMin, capObj.maxDose);
      const finMax = Math.min(rawMax, capObj.maxDose);
      const capApplied = rawMax > capObj.maxDose;
      return {
        status: 'ok',
        isWeightBased: true,
        dosePerAdmin: (finMin === finMax ? fmtNum(finMin, 1) : fmtNum(finMin, 1) + '–' + fmtNum(finMax, 1)) + ' ' + rule.outputUnit,
        totalDailyDose: (finMin === finMax ? fmtNum(finMin, 1) : fmtNum(finMin, 1) + '–' + fmtNum(finMax, 1)) + ' ' + rule.outputUnit + '/day (once daily)',
        frequency: rule.frequencyText,
        duration: rule.durationText,
        maxSingleDose: capObj.maxDose + ' mg (for ' + capObj.label + ')',
        maxDailyDose: capObj.maxDose + ' mg/day (for ' + capObj.label + ')',
        formulation: ind.formulation,
        calculatedVolume: 'Oral tablet dosing — not a liquid concentration calculation',
        capApplied,
        capNote: capApplied ? ('Age-band cap applied for ' + capObj.label + ': calculated ' + fmtNum(rawMax, 1) + ' mg capped at STG maximum ' + capObj.maxDose + ' mg.') : '',
        weightWarning,
        explanation: fmtNum(w, 2) + ' kg × ' + (rule.dosePerKgMin === rule.dosePerKgMax ? rule.dosePerKgMin : rule.dosePerKgMin + '–' + rule.dosePerKgMax) + ' ' + rule.doseUnit + ' = ' + (rawMin === rawMax ? fmtNum(rawMin, 1) : fmtNum(rawMin, 1) + '–' + fmtNum(rawMax, 1)) + ' mg; age cap for ' + capObj.label + ' = ' + capObj.maxDose + ' mg.',
        citation: baseCitation
      };
    }

    // 9. Age-stratified weight-based mass (Paracetamol, Morphine, Neonatal Ampicillin/Gentamicin, Rifampicin)
    if (rule.type === 'age_stratified_weight') {
      const st = (rule.strata || []).find(s => s.id === inputs.stratumId);
      if (!st) {
        return { status: 'missing_input', reason: 'Select the patient\'s age / gestational stratum to apply the exact STG dosing rule.', citation: baseCitation };
      }
      const rawMin = w * st.dosePerKg;
      const rawMax = st.dosePerKgMax ? w * st.dosePerKgMax : rawMin;
      let finMin = rawMin;
      let finMax = rawMax;
      let capApplied = false;
      let capNotes = [];
      if (st.maxSingleDose != null) {
        if (finMin > st.maxSingleDose) { finMin = st.maxSingleDose; capApplied = true; }
        if (finMax > st.maxSingleDose) { finMax = st.maxSingleDose; capApplied = true; capNotes.push('Single dose capped at ' + st.maxSingleDose + ' ' + rule.outputUnit + '.'); }
      }
      let dailyMin = finMin * st.dosesPerDay;
      let dailyMax = finMax * st.dosesPerDay;
      let maxDayLimit = Infinity;
      if (st.maxDailyPerKg != null) maxDayLimit = Math.min(maxDayLimit, w * st.maxDailyPerKg);
      if (st.maxDailyAbs != null) maxDayLimit = Math.min(maxDayLimit, st.maxDailyAbs);
      if (dailyMax > maxDayLimit) {
        dailyMax = maxDayLimit;
        dailyMin = Math.min(dailyMin, maxDayLimit);
        capApplied = true;
        capNotes.push('Daily total capped at ' + fmtNum(maxDayLimit, 1) + ' ' + rule.outputUnit + '/day.');
      }
      return {
        status: 'ok',
        isWeightBased: true,
        dosePerAdmin: (finMin === finMax ? fmtNum(finMin, 2) : fmtNum(finMin, 2) + '–' + fmtNum(finMax, 2)) + ' ' + rule.outputUnit,
        totalDailyDose: (dailyMin === dailyMax ? fmtNum(dailyMin, 1) : fmtNum(dailyMin, 1) + '–' + fmtNum(dailyMax, 1)) + ' ' + rule.outputUnit + '/day',
        frequency: st.freq,
        duration: rule.durationText,
        maxSingleDose: st.maxSingleDose ? (st.maxSingleDose + ' ' + rule.outputUnit) : ind.maxSingleDoseText,
        maxDailyDose: isFinite(maxDayLimit) ? (fmtNum(maxDayLimit, 1) + ' ' + rule.outputUnit + '/day') : ind.maxDailyDoseText,
        formulation: ind.formulation,
        calculatedVolume: 'Not calculated — verify local formulation concentration before drawing mL',
        capApplied,
        capNote: capNotes.join(' '),
        weightWarning,
        explanation: 'Stratum: ' + st.label + '. ' + fmtNum(w, 2) + ' kg × ' + (st.dosePerKgMax ? (st.dosePerKg + '–' + st.dosePerKgMax) : st.dosePerKg) + ' ' + rule.outputUnit + '/kg/dose = ' + (rawMin === rawMax ? fmtNum(rawMin, 2) : fmtNum(rawMin, 2) + '–' + fmtNum(rawMax, 2)) + ' ' + rule.outputUnit + ' per dose (' + st.freq + ').',
        citation: baseCitation
      };
    }

    // 10. Weight-based continuous infusion rate (DKA Insulin units/kg/hour)
    if (rule.type === 'weight_rate_range') {
      const rMin = w * rule.dosePerKgMin;
      const rMax = w * rule.dosePerKgMax;
      return {
        status: 'ok',
        isWeightBased: true,
        dosePerAdmin: fmtNum(rMin, 2) + '–' + fmtNum(rMax, 2) + ' ' + rule.outputUnit,
        totalDailyDose: 'Continuous infusion titrated to blood glucose & VBG (do NOT calculate fixed 24h insulin bolus)',
        frequency: rule.frequencyText,
        duration: rule.durationText,
        maxSingleDose: ind.maxSingleDoseText,
        maxDailyDose: ind.maxDailyDoseText,
        formulation: ind.formulation,
        calculatedVolume: 'Requires institutional insulin syringe dilution & smart pump verification',
        capApplied: false,
        weightWarning,
        explanation: fmtNum(w, 2) + ' kg × (' + rule.dosePerKgMin + '–' + rule.dosePerKgMax + ' ' + rule.doseUnit + ') = ' + fmtNum(rMin, 2) + '–' + fmtNum(rMax, 2) + ' ' + rule.outputUnit + ' continuous IV infusion.',
        citation: baseCitation
      };
    }

    // 11. ORS 4-hour volume rehydration
    if (rule.type === 'weight_volume_only') {
      const tot4h = w * rule.volumePerKgTotal;
      const per15 = w * rule.volumePerKg15Min;
      const perHr = w * rule.volumePerKgHourly;
      const perStool = w * 10;
      return {
        status: 'ok',
        isWeightBased: true,
        dosePerAdmin: fmtNum(per15, 0) + ' mL every 15 min (oral) OR ' + fmtNum(perHr, 0) + ' mL/hour (NGT)',
        totalDailyDose: fmtNum(tot4h, 0) + ' mL over 4 hours (then reassess; ongoing losses: ' + fmtNum(perStool, 0) + ' mL per diarrhoeal stool)',
        frequency: rule.frequencyText,
        duration: rule.durationText,
        maxSingleDose: ind.maxSingleDoseText,
        maxDailyDose: ind.maxDailyDoseText,
        formulation: ind.formulation,
        calculatedVolume: fmtNum(tot4h, 0) + ' mL total over 4 hours (' + fmtNum(per15, 0) + ' mL q15min)',
        capApplied: false,
        weightWarning,
        explanation: fmtNum(w, 2) + ' kg × 80 mL/kg = ' + fmtNum(tot4h, 0) + ' mL over 4 hours (= 5 mL/kg q15min = ' + fmtNum(per15, 0) + ' mL q15min; NGT 20 mL/kg/h = ' + fmtNum(perHr, 0) + ' mL/h).',
        citation: baseCitation
      };
    }

    // 12. IV Fluid bolus (Shock resuscitation)
    if (rule.type === 'weight_bolus_ml') {
      const bolus = w * rule.mlPerKg;
      const maxBeforeIcu = w * rule.maxTotalMlPerKg;
      return {
        status: 'ok',
        isWeightBased: true,
        dosePerAdmin: fmtNum(bolus, 0) + ' mL per bolus',
        totalDailyDose: 'Maximum ' + fmtNum(maxBeforeIcu, 0) + ' mL (' + rule.maxTotalMlPerKg + ' mL/kg) before ICU transfer & inotropes',
        frequency: rule.frequencyText,
        duration: rule.durationText,
        maxSingleDose: fmtNum(bolus, 0) + ' mL (' + rule.mlPerKg + ' mL/kg)',
        maxDailyDose: fmtNum(maxBeforeIcu, 0) + ' mL (' + rule.maxTotalMlPerKg + ' mL/kg before ICU/inotropes)',
        formulation: ind.formulation,
        calculatedVolume: fmtNum(bolus, 0) + ' mL isotonic crystalloid per bolus',
        capApplied: false,
        weightWarning,
        explanation: fmtNum(w, 2) + ' kg × ' + rule.mlPerKg + ' mL/kg = ' + fmtNum(bolus, 0) + ' mL per bolus; reassess every 15 min (ceiling before inotropes/ICU: ' + fmtNum(maxBeforeIcu, 0) + ' mL).',
        citation: baseCitation
      };
    }

    return { status: 'blocked', reason: 'Unsupported dosing rule type — refer directly to the original STG document.', citation: baseCitation };
  }

  // =========================================================================
  // SUB-TAB RENDERERS
  // =========================================================================
  function renderGovernanceBanner() {
    return '';
  }

  function renderOverviewTab() {
    const d = getData();
    const m = d.meta || {};
    return `
      <div class="space-y-5">
        ${renderGovernanceBanner(false)}

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button type="button" onclick="STG_MODULE.setTab('index')" class="p-4 rounded-2xl bg-white border border-slate-200 hover:border-teal-400 text-left shadow-sm transition">
            <div class="text-2xl font-black text-teal-700">${m.totalChapters || 25}</div>
            <div class="text-xs font-extrabold text-slate-900 mt-0.5">Chapters • ${m.totalSections || 435} Sections</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Searchable Index &amp; Original Text</div>
          </button>
          <button type="button" onclick="STG_MODULE.setTab('drugs')" class="p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400 text-left shadow-sm transition">
            <div class="text-2xl font-black text-indigo-700">${m.totalDrugs || 33}</div>
            <div class="text-xs font-extrabold text-slate-900 mt-0.5">Verified EML Drugs (${m.totalIndications || 44} Ind.)</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Strict Source-Only Drug Directory</div><img loading="lazy" src="assets/img/illustrations/medicine-bottles.webp" alt="" class="w-8 h-8 object-contain mt-1.5 opacity-90" />
          </button>
          <button type="button" onclick="STG_MODULE.setTab('calculator')" class="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 text-left shadow-sm transition">
            <div class="text-2xl font-black text-emerald-700">12</div>
            <div class="text-xs font-extrabold text-slate-900 mt-0.5">Safeguarded Rule Types</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Paediatric Dosing Calculator</div>
          </button>
          <button type="button" onclick="STG_MODULE.setTab('pathways')" class="p-4 rounded-2xl bg-white border border-slate-200 hover:border-rose-400 text-left shadow-sm transition">
            <div class="text-2xl font-black text-rose-700">${m.totalPathways || 10}</div>
            <div class="text-xs font-extrabold text-slate-900 mt-0.5">Treatment Pathways</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Interactive STG Algorithms</div>
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-extrabold text-slate-900 flex items-center gap-2"><i data-lucide="clock" class="w-4 h-4 text-teal-600"></i> Recently Viewed STG Topics</h3>
              <span class="text-[11px] text-slate-500">${prefs.recent.length} recorded</span>
            </div>
            ${prefs.recent.length ? `
              <div class="space-y-1.5">
                ${prefs.recent.slice(0, 6).map(r => `
                  <button type="button" onclick="STG_MODULE.openItem('${esc(r.type)}','${esc(r.id)}')" class="w-full text-left px-3 py-2 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 flex items-center justify-between gap-2 transition">
                    <div class="min-w-0">
                      <div class="text-xs font-bold text-slate-900 leading-snug break-words">${esc(r.title)}</div>
                      <div class="text-[11px] text-slate-500">${esc(r.ref || '')}</div>
                    </div>
                    <span class="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold uppercase text-slate-600 shrink-0">${esc(r.type)}</span>
                  </button>
                `).join('')}
              </div>
            ` : `<p class="text-xs text-slate-500 py-3">Topics you open in the Guideline Index, Drug Directory, or Treatment Pathways will appear here automatically.</p>`}
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-extrabold text-slate-900 flex items-center gap-2"><i data-lucide="bookmark" class="w-4 h-4 text-amber-600"></i> Saved STG Bookmarks</h3>
              <button type="button" onclick="STG_MODULE.setTab('bookmarks')" class="text-xs font-bold text-teal-700 hover:underline">Manage →</button>
            </div>
            ${prefs.bookmarks.length ? `
              <div class="space-y-1.5">
                ${prefs.bookmarks.slice(0, 6).map(b => `
                  <button type="button" onclick="STG_MODULE.openItem('${esc(b.type)}','${esc(b.id)}')" class="w-full text-left px-3 py-2 rounded-xl bg-amber-50/60 hover:bg-amber-100/70 border border-amber-200 flex items-center justify-between gap-2 transition">
                    <div class="min-w-0">
                      <div class="text-xs font-bold text-slate-900 leading-snug break-words">${esc(b.title)}</div>
                      <div class="text-[11px] text-amber-900/70">${esc(b.ref || '')}</div>
                    </div>
                    <span class="text-[10px] font-bold uppercase text-amber-800 shrink-0">${esc(b.type)}</span>
                  </button>
                `).join('')}
              </div>
            ` : `<p class="text-xs text-slate-500 py-3">Bookmark any STG section, medication, or algorithm for instant bedside/exam revision.</p>`}
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <h3 class="text-sm font-extrabold text-slate-900">Quick-Jump to High-Yield STG Chapters</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            ${(d.chapters || []).map(ch => `
              <button type="button" onclick="STG_MODULE.openChapter(${ch.chapterNum})" class="p-2.5 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-left flex items-center justify-between gap-2 transition">
                <div class="min-w-0">
                  <div class="text-[10px] font-extrabold uppercase text-teal-700">Chapter ${ch.chapterNum}</div>
                  <div class="text-xs font-bold text-slate-900 leading-snug break-words">${esc(ch.title)}</div>
                </div>
                <span class="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-slate-600 shrink-0">${ch.sectionCount} sec</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }


  function renderSpecialPageView(key, spPage) {
    const isPhc = /^phc_app[1245]_/.test(key || '');
    const phc = window.HUB_PHC_APPENDICES_2026 || null;
    const titleLabel = (spPage && spPage.title) ? spPage.title : String(key || '').replace(/_/g, ' ').toUpperCase();
    const badgeLabel = isPhc
      ? 'SA NDoH PHC 2025–2029 Review Appendix • Interactive Reference'
      : `Original Document Front/Back Matter • PDF p. ${spPage.pdfPage}`;

    let bodyHtml = `<pre class="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-4 max-h-[540px] overflow-y-auto">${esc(spPage.text)}</pre>`;
    if (isPhc && phc && !ui.phcShowRaw) {
      if (key === 'phc_app4_paed_dosing') bodyHtml = renderPhcApp4Interactive(phc);
      else if (key === 'phc_app1_asthma_pef') bodyHtml = renderPhcApp1Interactive(phc);
      else if (key === 'phc_app2_resp_devices') bodyHtml = renderPhcApp2Interactive(phc);
      else if (key === 'phc_app5_comparative_doses') bodyHtml = renderPhcApp5Interactive(phc);
    }

    return `
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div>
          <span class="px-2 py-0.5 rounded ${isPhc ? 'bg-teal-800' : 'bg-slate-900'} text-white text-[10px] font-extrabold uppercase">${esc(badgeLabel)}</span>
          <h3 class="text-base font-extrabold text-slate-900 mt-1">${esc(titleLabel)}</h3>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          ${isPhc ? `<button type="button" onclick="STG_MODULE.togglePhcRaw()" class="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold ${ui.phcShowRaw ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">${ui.phcShowRaw ? 'Interactive View' : 'Verbatim PDF Text'}</button>` : ''}
          <button type="button" onclick="STG_MODULE.closeSpecialPage()" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700">Back to Clinical Section</button>
        </div>
      </div>
      ${bodyHtml}
    `;
  }

  function matchWeightBand(w, minKg, maxKg) {
    if (!(w > 0)) return false;
    const lo = Number(minKg);
    const hi = Number(maxKg);
    if (!isFinite(lo) || !isFinite(hi)) return false;
    return w >= lo && w <= hi;
  }

  function renderPhcApp4Interactive(phc) {
    const app4 = phc.appendix4_paediatric_dosing || {};
    const drugs = app4.drugs || [];
    const arv = app4.annexureA_arvChart || { bands: [], criticalWarnings: [] };
    const wVal = parseFloat(ui.phcWeightKg);
    const hasW = isFinite(wVal) && wVal > 0;
    const q = (ui.phcDrugQuery || '').trim().toLowerCase();
    const filteredDrugs = drugs.filter(d => !q || (d.name + ' ' + (d.indications || '') + ' ' + (d.regimen || '')).toLowerCase().includes(q));

    return `
      <div class="space-y-4">
        <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 space-y-2.5">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-end">
            <div>
              <label class="block text-[10px] font-extrabold uppercase text-emerald-900 mb-1">Child Weight (kg) — Auto-Highlights Band</label>
              <input id="phcApp4Weight" type="text" inputmode="decimal" step="0.1" min="1" max="120" value="${esc(ui.phcWeightKg)}"
                oninput="STG_MODULE.setPhcField('phcWeightKg', this.value, 'phcApp4Weight')"
                placeholder="e.g. 12.5" class="w-full px-3 py-1.5 rounded-lg border border-emerald-300 bg-white text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none">
            </div>
            <div>
              <label class="block text-[10px] font-extrabold uppercase text-emerald-900 mb-1">Filter 31 Standardised Drugs</label>
              <input id="phcApp4Search" type="search" value="${esc(ui.phcDrugQuery)}"
                oninput="STG_MODULE.setPhcField('phcDrugQuery', this.value, 'phcApp4Search')"
                placeholder="e.g. Amoxicillin, Atropine, Diazepam..." class="w-full px-3 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none">
            </div>
            <div class="flex gap-1">
              ${[['all', 'All (31 + ARV)'], ['drugs', '31 Drugs'], ['arv', 'Annexure A ARVs']].map(([k, lbl]) => `
                <button type="button" onclick="STG_MODULE.setPhcField('phcApp4View','${k}')"
                  class="flex-1 px-2 py-1.5 rounded-lg text-[11px] font-bold border transition ${ui.phcApp4View === k ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white text-emerald-900 border-emerald-200 hover:bg-emerald-100'}">${lbl}</button>
              `).join('')}
            </div>
          </div>
          <div class="text-[11px] text-emerald-900">
            ${hasW ? `Highlighting exact NDoH weight band for <b>${esc(String(wVal))} kg</b> across ${filteredDrugs.length} drugs and Annexure A ARVs.` : `Enter a child's weight (kg) to highlight the exact NDoH weight-band row across all 31 standardised tables and Annexure A ARVs.`}
          </div>
        </div>

        ${(ui.phcApp4View === 'all' || ui.phcApp4View === 'arv') ? `
          <div class="border border-rose-200 rounded-xl overflow-hidden">
            <div class="bg-rose-50 px-3.5 py-2.5 border-b border-rose-200">
              <div class="text-xs font-extrabold text-rose-950">${esc(arv.title || 'Annexure A: Antiretroviral Drug Dosing Chart for Children')}</div>
              <ul class="mt-1.5 space-y-0.5 text-[11px] text-rose-900 list-disc pl-4">
                ${(arv.criticalWarnings || []).map(w => `<li>${esc(w)}</li>`).join('')}
              </ul>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-[11px] text-left border-collapse">
                <thead class="bg-slate-100 text-slate-700 uppercase text-[10px]">
                  <tr>
                    <th class="px-2.5 py-2 font-extrabold">Weight</th>
                    <th class="px-2.5 py-2 font-extrabold">ABC/3TC</th>
                    <th class="px-2.5 py-2 font-extrabold">DTG (Std)</th>
                    <th class="px-2.5 py-2 font-extrabold">DTG + Rifampicin</th>
                    <th class="px-2.5 py-2 font-extrabold">LPV/r (Std)</th>
                    <th class="px-2.5 py-2 font-extrabold">LPV/r + Rifampicin</th>
                    <th class="px-2.5 py-2 font-extrabold">AZT</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  ${(arv.bands || []).map(b => {
                    const hit = hasW && matchWeightBand(wVal, b.minKg, b.maxKg);
                    return `
                      <tr class="${hit ? 'bg-emerald-100/90 font-bold text-emerald-950' : 'bg-white text-slate-800'}">
                        <td class="px-2.5 py-2 whitespace-nowrap font-extrabold">${hit ? '▶ ' : ''}${esc(b.band)}</td>
                        <td class="px-2.5 py-2">${esc(b.abc3tc)}</td>
                        <td class="px-2.5 py-2">${esc(b.dtg)}</td>
                        <td class="px-2.5 py-2 text-rose-900">${esc(b.dtgRif)}</td>
                        <td class="px-2.5 py-2">${esc(b.lpvr)}</td>
                        <td class="px-2.5 py-2 text-rose-900">${esc(b.lpvrRif)}</td>
                        <td class="px-2.5 py-2">${esc(b.azt)}</td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}

        ${(ui.phcApp4View === 'all' || ui.phcApp4View === 'drugs') ? `
          <div class="space-y-3 max-h-[620px] overflow-y-auto pr-1">
            ${filteredDrugs.map(dr => `
              <div class="border border-slate-200 rounded-xl overflow-hidden">
                <div class="bg-slate-50 px-3.5 py-2 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div class="text-xs font-extrabold text-slate-900">${esc(dr.name)}</div>
                    <div class="text-[11px] text-slate-600">${esc(dr.regimen || '')}${dr.indications ? ' • ' + esc(dr.indications) : ''}</div>
                  </div>
                </div>
                <div class="overflow-x-auto">
                  <table class="w-full text-[11px] text-left border-collapse">
                    <thead class="bg-white text-slate-600 border-b border-slate-200 text-[10px] uppercase">
                      <tr>${(dr.cols || []).map(c => `<th class="px-2.5 py-1.5 font-extrabold whitespace-nowrap">${esc(c)}</th>`).join('')}</tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${(dr.rows || []).map(r => {
                        const hit = hasW && matchWeightBand(wVal, r.minKg, r.maxKg);
                        return `
                          <tr class="${hit ? 'bg-emerald-100/90 font-bold text-emerald-950' : 'bg-white text-slate-800'}">
                            ${(r.cells || []).map((cell, ci) => `<td class="px-2.5 py-1.5 whitespace-nowrap">${hit && ci === 0 ? '▶ ' : ''}${esc(cell)}</td>`).join('')}
                          </tr>
                        `;
                      }).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            `).join('') || '<div class="text-xs text-slate-500 p-4 text-center">No matching drugs in Appendix IV.</div>'}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderPhcApp1Interactive(phc) {
    const app1 = phc.appendix1_asthma_monitoring || {};
    const rows = app1.pefTable || [];
    const cmInt = Math.max(100, Math.min(180, Math.round(parseFloat(ui.phcPefCm) || 130)));
    const activeRow = rows.find(r => r.cm === cmInt) || rows[30] || rows[0];
    const popKey = ['afrM', 'afrF', 'caucM', 'caucF'].includes(ui.phcPefPop) ? ui.phcPefPop : 'afrM';
    const predPef = activeRow ? activeRow[popKey] : null;
    const obsPef = parseFloat(ui.phcPefObs);
    const pctPred = (predPef && isFinite(obsPef) && obsPef > 0) ? (obsPef / predPef) * 100 : null;
    const postBd = parseFloat(ui.phcPefPostBd);
    const bdrPct = (isFinite(obsPef) && obsPef > 0 && isFinite(postBd) && postBd > 0) ? ((postBd - obsPef) / obsPef) * 100 : null;
    const hiPef = parseFloat(ui.phcPefHigh);
    const loPef = parseFloat(ui.phcPefLow);
    const diurnalPct = (isFinite(hiPef) && isFinite(loPef) && hiPef >= loPef && (hiPef + loPef) > 0)
      ? ((hiPef - loPef) / ((hiPef + loPef) / 2)) * 100
      : null;

    return `
      <div class="space-y-4">
        <div class="bg-sky-50 border border-sky-200 rounded-xl p-4 space-y-3">
          <div class="text-xs font-extrabold text-sky-950">Interactive Paediatric Predicted PEF, Reversibility &amp; Diurnal Variability Calculator</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label class="block text-[10px] font-extrabold uppercase text-sky-900 mb-1">Height (100–180 cm)</label>
              <input id="phcPefCmInput" type="text" inputmode="numeric" min="100" max="180" step="1" value="${esc(ui.phcPefCm)}"
                oninput="STG_MODULE.setPhcField('phcPefCm', this.value, 'phcPefCmInput')"
                class="w-full px-3 py-1.5 rounded-lg border border-sky-300 bg-white text-sm font-bold text-slate-900">
            </div>
            <div>
              <label class="block text-[10px] font-extrabold uppercase text-sky-900 mb-1">Reference Group &amp; Sex</label>
              <select onchange="STG_MODULE.setPhcField('phcPefPop', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-sky-300 bg-white text-xs font-bold text-slate-900">
                <option value="afrM" ${popKey === 'afrM' ? 'selected' : ''}>African* Male</option>
                <option value="afrF" ${popKey === 'afrF' ? 'selected' : ''}>African* Female</option>
                <option value="caucM" ${popKey === 'caucM' ? 'selected' : ''}>Caucasian Male</option>
                <option value="caucF" ${popKey === 'caucF' ? 'selected' : ''}>Caucasian Female</option>
              </select>
            </div>
            <div>
              <label class="block text-[10px] font-extrabold uppercase text-sky-900 mb-1">Best Observed PEF (L/min)</label>
              <input id="phcPefObsInput" type="text" inputmode="decimal" min="30" max="900" value="${esc(ui.phcPefObs)}"
                oninput="STG_MODULE.setPhcField('phcPefObs', this.value, 'phcPefObsInput')"
                placeholder="Pre-BD best of 3" class="w-full px-3 py-1.5 rounded-lg border border-sky-300 bg-white text-sm font-bold text-slate-900">
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label class="block text-[10px] font-extrabold uppercase text-slate-600 mb-1">Post-BD PEF (15 min post 400 µg salbutamol)</label>
              <input id="phcPefPostBdInput" type="text" inputmode="decimal" min="30" max="900" value="${esc(ui.phcPefPostBd)}"
                oninput="STG_MODULE.setPhcField('phcPefPostBd', this.value, 'phcPefPostBdInput')"
                placeholder="Optional (L/min)" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900">
            </div>
            <div>
              <label class="block text-[10px] font-extrabold uppercase text-slate-600 mb-1">Diurnal Highest PEF (L/min)</label>
              <input id="phcPefHighInput" type="text" inputmode="decimal" min="30" max="900" value="${esc(ui.phcPefHigh)}"
                oninput="STG_MODULE.setPhcField('phcPefHigh', this.value, 'phcPefHighInput')"
                placeholder="Optional" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900">
            </div>
            <div>
              <label class="block text-[10px] font-extrabold uppercase text-slate-600 mb-1">Diurnal Lowest PEF (L/min)</label>
              <input id="phcPefLowInput" type="text" inputmode="decimal" min="30" max="900" value="${esc(ui.phcPefLow)}"
                oninput="STG_MODULE.setPhcField('phcPefLow', this.value, 'phcPefLowInput')"
                placeholder="Optional" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900">
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            <div class="bg-white rounded-xl border border-sky-200 p-3">
              <div class="text-[10px] font-extrabold uppercase text-slate-500">Predicted PEF (${cmInt} cm)</div>
              <div class="text-xl font-black text-sky-900">${predPef != null ? predPef + ' L/min' : '—'}</div>
              ${pctPred != null ? `<div class="mt-1 text-xs font-extrabold ${pctPred >= 80 ? 'text-emerald-700' : 'text-rose-700'}">${fmtNum(pctPred, 1)}% predicted — ${pctPred >= 80 ? 'Optimal control (≥80%)' : 'Suboptimal (<80%)'}</div>` : `<div class="text-[11px] text-slate-500 mt-1">80% target: <b>${predPef ? Math.round(predPef * 0.8) : '—'} L/min</b></div>`}
            </div>
            <div class="bg-white rounded-xl border border-sky-200 p-3">
              <div class="text-[10px] font-extrabold uppercase text-slate-500">Bronchodilator Response</div>
              <div class="text-xl font-black ${bdrPct != null && bdrPct > 20 ? 'text-rose-700' : 'text-slate-900'}">${bdrPct != null ? (bdrPct >= 0 ? '+' : '') + fmtNum(bdrPct, 1) + '%' : '—'}</div>
              <div class="text-[11px] text-slate-600 mt-1">${bdrPct != null ? (bdrPct > 20 ? 'Positive (>20%) — strongly suggests asthma' : '≤20% — below diagnostic threshold') : 'Threshold: >20% improvement'}</div>
            </div>
            <div class="bg-white rounded-xl border border-sky-200 p-3">
              <div class="text-[10px] font-extrabold uppercase text-slate-500">Diurnal PEF Variability</div>
              <div class="text-xl font-black ${diurnalPct != null && diurnalPct > 12 ? 'text-rose-700' : 'text-slate-900'}">${diurnalPct != null ? fmtNum(diurnalPct, 1) + '%' : '—'}</div>
              <div class="text-[11px] text-slate-600 mt-1">${diurnalPct != null ? (diurnalPct > 12 ? 'Excessive (>12% child / >10% adult)' : '≤12% (child threshold)') : '4×/day × 2 wk: >12% child, >10% adult'}</div>
            </div>
          </div>
          <div class="text-[11px] text-sky-900">${esc(app1.pefNote || '')}</div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          ${(app1.formulas || []).map(f => `
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-3">
              <div class="text-xs font-extrabold text-slate-900">${esc(f.name)}</div>
              <div class="text-[11px] text-slate-700 mt-1">${esc(f.formula)}</div>
              <div class="text-[11px] font-bold text-teal-800 mt-1">${esc(f.threshold)}</div>
            </div>
          `).join('')}
        </div>

        <div class="border border-slate-200 rounded-xl overflow-hidden">
          <div class="bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-800">Full NDoH Paediatric Predicted PEF Table (100–180 cm, L/min)</div>
          <div class="max-h-[300px] overflow-y-auto">
            <table class="w-full text-[11px] text-left border-collapse">
              <thead class="bg-white sticky top-0 border-b border-slate-200 text-[10px] uppercase text-slate-600">
                <tr>
                  <th class="px-2.5 py-1.5 font-extrabold">Height (cm)</th>
                  <th class="px-2.5 py-1.5 font-extrabold">Caucasian M</th>
                  <th class="px-2.5 py-1.5 font-extrabold">Caucasian F</th>
                  <th class="px-2.5 py-1.5 font-extrabold">African* M</th>
                  <th class="px-2.5 py-1.5 font-extrabold">African* F</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${rows.map(r => {
                  const hit = r.cm === cmInt;
                  return `
                    <tr class="${hit ? 'bg-sky-100 font-bold text-sky-950' : 'bg-white text-slate-800'}">
                      <td class="px-2.5 py-1 font-extrabold">${hit ? '▶ ' : ''}${r.cm} cm</td>
                      <td class="px-2.5 py-1">${r.caucM}</td>
                      <td class="px-2.5 py-1">${r.caucF}</td>
                      <td class="px-2.5 py-1">${r.afrM}</td>
                      <td class="px-2.5 py-1">${r.afrF}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderPhcApp2Interactive(phc) {
    const app2 = phc.appendix2_respiratory_devices || {};
    const ages = app2.spacerAges || [];
    const activeAge = ages.find(a => a.id === ui.phcSpacerAge) || ages[1] || ages[0];
    const techs = app2.techniques || [];
    const activeTech = techs.find(t => t.id === ui.phcTechId) || techs[0];
    const neb = app2.nebuliser || { steps: [], avoid: [] };

    return `
      <div class="space-y-4">
        <div class="bg-indigo-50 border border-indigo-200 rounded-xl p-4 space-y-3">
          <div class="text-xs font-extrabold text-indigo-950">Interactive Age-Based Spacer &amp; Device Selector</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            ${ages.map(a => `
              <button type="button" onclick="STG_MODULE.setPhcField('phcSpacerAge','${esc(a.id)}')"
                class="px-2.5 py-2 rounded-lg text-xs font-extrabold border transition ${activeAge && activeAge.id === a.id ? 'bg-indigo-700 text-white border-indigo-700 shadow-xs' : 'bg-white text-indigo-900 border-indigo-200 hover:bg-indigo-100'}">${esc(a.age)}</button>
            `).join('')}
          </div>
          ${activeAge ? `
            <div class="bg-white rounded-xl border border-indigo-200 p-3.5 text-xs text-slate-800 leading-relaxed">
              <div class="font-extrabold text-indigo-900 mb-1">${esc(activeAge.age)}</div>
              <div>${esc(activeAge.guidance)}</div>
            </div>
          ` : ''}
          <ul class="text-[11px] text-indigo-950 list-disc pl-4 space-y-0.5">
            ${(app2.educationRules || []).map(r => `<li>${esc(r)}</li>`).join('')}
          </ul>
        </div>

        <div class="border border-slate-200 rounded-xl p-4 space-y-3">
          <div class="text-xs font-extrabold text-slate-900">Step-by-Step Inhaler Technique Checklists (A–E)</div>
          <div class="flex flex-wrap gap-1.5">
            ${techs.map(t => `
              <button type="button" onclick="STG_MODULE.setPhcField('phcTechId','${esc(t.id)}')"
                class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition ${activeTech && activeTech.id === t.id ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'}">${esc(t.id)}: ${esc(t.name.replace(/^[A-E]\.\s*/, ''))}</button>
            `).join('')}
          </div>
          ${activeTech ? `
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              <div class="text-xs font-extrabold text-teal-900 mb-2">${esc(activeTech.name)}</div>
              <ol class="list-decimal pl-5 space-y-1.5 text-xs text-slate-800">
                ${(activeTech.steps || []).map(st => `<li>${esc(st)}</li>`).join('')}
              </ol>
            </div>
          ` : ''}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="bg-teal-50 border border-teal-200 rounded-xl p-3.5">
            <div class="text-xs font-extrabold text-teal-950 mb-2">Jet Nebuliser Protocol (Optimal Delivery)</div>
            <ul class="list-disc pl-4 space-y-1 text-xs text-teal-950">
              ${(neb.steps || []).map(s => `<li>${esc(s)}</li>`).join('')}
            </ul>
          </div>
          <div class="bg-rose-50 border border-rose-200 rounded-xl p-3.5">
            <div class="text-xs font-extrabold text-rose-950 mb-2">Nebuliser Pitfalls — Strictly Avoid</div>
            <ul class="list-disc pl-4 space-y-1 text-xs text-rose-950">
              ${(neb.avoid || []).map(s => `<li>${esc(s)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  function renderPhcApp5Interactive(phc) {
    const app5 = phc.appendix5_comparative_doses || {};
    const ics = app5.icsAdultsAdolescents || [];
    const statins = app5.statins || [];

    return `
      <div class="space-y-4">
        <div class="border border-amber-200 rounded-xl overflow-hidden">
          <div class="bg-amber-50 px-3.5 py-2.5 border-b border-amber-200">
            <div class="text-xs font-extrabold text-amber-950">Inhaled Corticosteroids (Adults &amp; Adolescents ≥12 years) — Total Daily Dose</div>
            <div class="text-[11px] text-amber-900 mt-0.5">Compare Low / Medium / High daily microgram equivalents when stepping therapy up/down or switching inhalers.</div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead class="bg-slate-100 text-slate-700 text-[10px] uppercase">
                <tr>
                  <th class="px-3 py-2 font-extrabold">Inhaled Corticosteroid</th>
                  <th class="px-3 py-2 font-extrabold text-emerald-800">Low Daily</th>
                  <th class="px-3 py-2 font-extrabold text-amber-800">Medium Daily</th>
                  <th class="px-3 py-2 font-extrabold text-rose-800">High Daily</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                ${ics.map(r => `
                  <tr class="bg-white text-slate-800">
                    <td class="px-3 py-2 font-bold">${esc(r.drug)}</td>
                    <td class="px-3 py-2 text-emerald-900 font-semibold">${esc(r.low)}</td>
                    <td class="px-3 py-2 text-amber-900 font-semibold">${esc(r.medium)}</td>
                    <td class="px-3 py-2 text-rose-900 font-semibold">${esc(r.high)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="border border-rose-200 rounded-xl overflow-hidden">
          <div class="bg-rose-50 px-3.5 py-2.5 border-b border-rose-200">
            <div class="text-xs font-extrabold text-rose-950">Comparative Statin Intensity &amp; PI-ARV / Amlodipine Interaction Table</div>
            <div class="text-[11px] text-rose-900 mt-0.5">Critical for HIV/adolescent &amp; adult patients on Protease Inhibitors (LPV/r, ATV/r) or calcium-channel blockers.</div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead class="bg-slate-100 text-slate-700 text-[10px] uppercase">
                <tr>
                  <th class="px-3 py-2 font-extrabold">Statin</th>
                  <th class="px-3 py-2 font-extrabold">Low Intensity</th>
                  <th class="px-3 py-2 font-extrabold">Moderate Intensity</th>
                  <th class="px-3 py-2 font-extrabold">High Intensity</th>
                  <th class="px-3 py-2 font-extrabold text-rose-800">ARV / Drug Interaction Guardrail</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                ${statins.map(r => `
                  <tr class="bg-white text-slate-800">
                    <td class="px-3 py-2 font-bold">${esc(r.drug)}</td>
                    <td class="px-3 py-2">${esc(r.low)}</td>
                    <td class="px-3 py-2 font-semibold">${esc(r.moderate)}</td>
                    <td class="px-3 py-2 font-semibold">${esc(r.high)}</td>
                    <td class="px-3 py-2 text-rose-900 font-semibold">${esc(r.ddi)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderIndexTab() {
    const d = getData();
    const q = (ui.indexQuery || '').trim().toLowerCase();
    const filtered = (d.sections || []).filter(s => {
      if (ui.chapterFilter !== 'all' && String(s.chapterNum) !== String(ui.chapterFilter)) return false;
      if (ui.specFilter !== 'all' && s.specialtyId !== ui.specFilter) return false;
      if (!q) return true;
      return (s.sectionNum + ' ' + s.title + ' ' + s.chapterTitle + ' ' + s.icd10 + ' ' + s.verbatimText.slice(0, 1200)).toLowerCase().includes(q);
    });

    const activeSec = findSection(ui.activeSectionId) || filtered[0] || (d.sections || [])[0];
    const spPage = ui.specialPageKey && d.specialPages ? d.specialPages[ui.specialPageKey] : null;
    const bm = activeSec ? isBookmarked('section', activeSec.id) : false;

    return `
      <div class="space-y-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            <input id="stgIndexSearch" type="search" value="${esc(ui.indexQuery)}" oninput="STG_MODULE.setIndexQuery(this.value)" placeholder="Search 435 STG sections, ICD-10, condition, or drug..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none">
            <select onchange="STG_MODULE.setChapterFilter(this.value)" class="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white">
              <option value="all">All 25 Chapters (${(d.sections || []).length} sections)</option>
              ${(d.chapters || []).map(ch => `<option value="${ch.chapterNum}" ${String(ui.chapterFilter) === String(ch.chapterNum) ? 'selected' : ''}>Ch ${ch.chapterNum}: ${esc(ch.title)} (${ch.sectionCount})</option>`).join('')}
            </select>
            <div class="flex flex-wrap gap-1.5 items-center">
              <button type="button" onclick="STG_MODULE.openSpecialPage('annexure_1_amoxclav')" class="px-2.5 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[11px] font-bold text-teal-900">Annexure 1 (Amox/Clav)</button>
              <button type="button" onclick="STG_MODULE.openPhcAppendix('phc_app4_paed_dosing')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[11px] font-bold text-emerald-900">PHC App IV: Paed Dosing</button>
              <button type="button" onclick="STG_MODULE.openPhcAppendix('phc_app1_asthma_pef')" class="px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200 text-[11px] font-bold text-sky-900">PHC App I: Asthma PEF</button>
              <button type="button" onclick="STG_MODULE.openPhcAppendix('phc_app2_resp_devices')" class="px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-[11px] font-bold text-indigo-900">PHC App II: Resp Devices</button>
              <button type="button" onclick="STG_MODULE.openPhcAppendix('phc_app5_comparative_doses')" class="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-[11px] font-bold text-amber-900">PHC App V: ICS &amp; Statins</button>
              <button type="button" onclick="STG_MODULE.openSpecialPage('copyright_and_disclaimer')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700">Copyright / Edition</button>
              <button type="button" onclick="STG_MODULE.openSpecialPage('how_to_use')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700">How to Use</button>
            </div>
          </div>
          <div id="stgIndexCount" class="text-[11px] text-slate-500">Showing <b>${filtered.length}</b> matching official STG sections.</div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div id="stgIndexList" class="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-3 shadow-sm max-h-[680px] overflow-y-auto space-y-1">
            ${filtered.slice(0, 120).map(s => `
              <button type="button" onclick="STG_MODULE.selectSection('${esc(s.id)}')" class="w-full text-left px-3 py-2 rounded-xl border transition ${!spPage && activeSec && activeSec.id === s.id ? 'bg-teal-50 border-teal-400 text-teal-950' : 'bg-white border-transparent hover:bg-slate-50 text-slate-800'}">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10px] font-extrabold text-teal-700">Sec ${esc(s.sectionNum)} • p.${esc(s.stgPageStart)}</span>
                  ${s.icd10 ? `<span class="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-100 text-slate-600">${esc(s.icd10)}</span>` : ''}
                </div>
                <div class="text-xs font-bold leading-snug mt-0.5">${esc(s.title)}</div>
                <div class="text-[10px] text-slate-500 leading-snug break-words">Ch ${s.chapterNum}: ${esc(s.chapterTitle)}</div>
              </button>
            `).join('') || '<div class="text-xs text-slate-500 p-4 text-center">No matching STG sections found.</div>'}
          </div>

          <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            ${spPage ? renderSpecialPageView(ui.specialPageKey, spPage) : (activeSec ? `
              <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3">
                <div class="space-y-1">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="px-2 py-0.5 rounded bg-teal-700 text-white text-[10px] font-extrabold">STG Section ${esc(activeSec.sectionNum)}</span>
                    <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-800 text-[10px] font-bold">STG p. ${esc(activeSec.stgPageStart)}${activeSec.stgPageEnd !== activeSec.stgPageStart ? '–' + esc(activeSec.stgPageEnd) : ''}</span>
                    <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">PDF p. ${activeSec.pdfPageStart}${activeSec.pdfPageEnd !== activeSec.pdfPageStart ? '–' + activeSec.pdfPageEnd : ''}</span>
                    ${activeSec.icd10 ? `<span class="px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 text-[10px] font-mono font-bold">ICD-10: ${esc(activeSec.icd10)}</span>` : ''}
                  </div>
                  <h3 class="text-lg font-extrabold text-slate-900">${esc(activeSec.title)}</h3>
                <button type="button" onclick="if(window.MINDMAP_MODULE)MINDMAP_MODULE.openFromDom(document.querySelector('#viewRoot h3')?.textContent || 'SA STG Section', '#viewRoot', 'SA STG & EML 2026')" class="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold">View as Mind Map</button>
                  <p class="text-xs text-slate-500">Chapter ${activeSec.chapterNum}: ${esc(activeSec.chapterTitle)} • Official NDoH Paediatric STG &amp; EML (July 2026)</p>
                </div>
                <button type="button" onclick="STG_MODULE.toggleBookmark('section','${esc(activeSec.id)}','Sec ${esc(activeSec.sectionNum)}: ${esc(activeSec.title)}','STG p. ${esc(activeSec.stgPageStart)} (PDF p. ${activeSec.pdfPageStart})')" class="px-3 py-1.5 rounded-xl border text-xs font-bold transition ${bm ? 'bg-amber-50 border-amber-400 text-amber-900' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'}">
                  ${bm ? '★ Bookmarked' : '☆ Bookmark'}
                </button>
              </div>

              ${renderStgNelsonCards(activeSec, false)}

              ${renderRelatedHubLinksForSection(activeSec)}
            ` : '<div class="text-xs text-slate-500">Select a section from the index.</div>')}
          </div>
        </div>
      </div>
    `;
  }


  const stgOpenCards = {};

  function formatStgBulletHtml(text) {
    const clean = String(text || '').trim();
    if (!clean) return '';
    // Highlight clinical lead-in before colon (e.g. "Parenteral nutrition (PN): ...")
    const m = clean.match(/^([^:]{2,52}):\s+(.+)$/);
    if (m) {
      return `<strong class="text-slate-900 font-bold">${esc(m[1])}:</strong> ${esc(m[2])}`;
    }
    // Highlight leading drug line (e.g. "Amoxicillin, oral, 45 mg/kg/dose...")
    const dm = clean.match(/^([A-Z][A-Za-z0-9\s\-\/()+]{2,40},\s+(?:IV|IM|PO|oral|SC|SL|PR|nebulised|topical|inhaled|intranasal|rectal|buccal)\b[^.]*)(.*)$/i);
    if (dm) {
      return `<strong class="text-emerald-900 font-bold">${esc(dm[1])}</strong>${esc(dm[2])}`;
    }
    return esc(clean);
  }

  function parseStgToNelsonCards(sec) {
    const raw = String((sec && sec.verbatimText) || '');
    const rawLines = raw.replace(/\r\n/g, '\n').split('\n');

    // Clean noisy PDF running headers, page markers, and bare page numbers
    const lines = [];
    for (let i = 0; i < rawLines.length; i++) {
      let ln = rawLines[i].trim();
      if (!ln) { lines.push(''); continue; }
      if (/^\[STG p\./i.test(ln)) continue;
      if (/^CHAPTER\s+\d+\b/i.test(ln) && ln === ln.toUpperCase()) continue;
      if (/^\d+\.\d+$/.test(ln)) continue; // bare STG running page num e.g. "23.7"
      if (/^Page\s+\d+\s+of\s+\d+/i.test(ln)) continue;
      if (sec && sec.sectionNum && ln === String(sec.sectionNum)) continue;
      if (sec && sec.title && ln.toLowerCase() === String(sec.title).toLowerCase()) continue;
      lines.push(ln);
    }

    const HEADING_RE = /^(DESCRIPTION|DIAGNOSTIC CRITERIA|DIAGNOSIS|CLINICAL FEATURES|CLINICAL PRESENTATION|INVESTIGATIONS|GENERAL AND SUPPORTIVE MEASURES|GENERAL MEASURES|SUPPORTIVE MEASURES|FLUID MANAGEMENT|FLUID THERAPY|NUTRITION|MEDICINE TREATMENT|ANTIBIOTIC TREATMENT|ANTIMICROBIAL TREATMENT|DRUG TREATMENT|PHARMACOLOGICAL TREATMENT|PROPHYLAXIS|MONITORING|FOLLOW[- ]UP|COMPLICATIONS|PREVENTION|REFERRAL|REFERRAL CRITERIA|CAUTION|WARNING|NOTE|INDICATIONS|CONTRAINDICATIONS|MANAGEMENT|TREATMENT|EMERGENCY MANAGEMENT|INITIAL MANAGEMENT|MAINTENANCE|DISCHARGE CRITERIA|IMMUNISATION|COUNSELLING|EDUCATION)\b/i;

    const isHeadingLine = (ln) => {
      if (!ln || ln.length > 78) return false;
      if (/^[»•\-o]\s/.test(ln)) return false;
      if (HEADING_RE.test(ln) && !/[.!?]$/.test(ln)) return true;
      if (ln.length >= 4 && ln.length <= 64 && ln === ln.toUpperCase() && /[A-Z]{4,}/.test(ln) && !/^\d/.test(ln) && !/[=<>]/.test(ln)) return true;
      return false;
    };

    const cards = [];
    let cur = { heading: 'Overview & Key Points', items: [] };

    const pushCurrentItem = (buf) => {
      const s = buf.trim().replace(/\s{2,}/g, ' ');
      if (!s) return;
      // Skip bare LoE tags or tiny stray fragments
      if (/^LoE[:\s]*[IVX0-9a-z\s,.\[\]-]{0,16}$/i.test(s)) return;
      cur.items.push(s);
    };

    let buf = '';
    for (let i = 0; i < lines.length; i++) {
      const ln = lines[i];
      if (!ln) {
        if (buf) { pushCurrentItem(buf); buf = ''; }
        continue;
      }
      if (isHeadingLine(ln)) {
        if (buf) { pushCurrentItem(buf); buf = ''; }
        if (cur.items.length) cards.push(cur);
        // Title-case ALL-CAPS headings neatly
        const niceH = ln === ln.toUpperCase()
          ? ln.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()).replace(/\b(Iv|Im|Po|Hiv|Tb|Dka|Sam|Cpap|Ncpap|Pn|Tpn|Ppn|Rtb|Icd|Loe)\b/g, m => m.toUpperCase())
          : ln;
        cur = { heading: niceH, items: [] };
        continue;
      }

      const isBulletStart = /^[»•▪►●\-\*]\s+/.test(ln) || /^o\s+[A-Z]/.test(ln) || /^\d+\.\s+[A-Z]/.test(ln);
      if (isBulletStart) {
        if (buf) { pushCurrentItem(buf); buf = ''; }
        buf = ln.replace(/^[»•▪►●\-\*o]\s+/, '').trim();
      } else {
        // Unwrap wrapped continuation lines cleanly; break on short table/label rows
        if (!buf) {
          buf = ln;
        } else if (buf.endsWith('-')) {
          buf = buf.slice(0, -1) + ln;
        } else if (/[.:;?!]$/.test(buf) && ln.length < 48 && /^[A-Z>]/.test(ln)) {
          pushCurrentItem(buf);
          buf = ln;
        } else {
          buf = buf + ' ' + ln;
        }
      }
    }
    if (buf) pushCurrentItem(buf);
    if (cur.items.length) cards.push(cur);

    // Further split any overly long paragraph item (>280 chars with multiple sentences) into clean vertical bullets
    cards.forEach(c => {
      const expanded = [];
      c.items.forEach(item => {
        if (item.length > 280 && /\.\s+[A-Z]/.test(item)) {
          const sents = item.split(/(?<=[.!?])\s+(?=[A-Z])/).map(x => x.trim()).filter(Boolean);
          if (sents.length >= 2) {
            sents.forEach(st => expanded.push(st));
            return;
          }
        }
        expanded.push(item);
      });
      c.items = expanded;
    });

    if (!cards.length) {
      cards.push({ heading: 'Guideline Summary', items: [raw.trim().slice(0, 600)] });
    }
    return cards;
  }

  function renderStgNelsonCards(sec, compact) {
    const cards = parseStgToNelsonCards(sec);
    const totalPts = cards.reduce((a, c) => a + c.items.length, 0);
    const secKey = String(sec.id || sec.sectionNum || 'sec');

    const cardAccent = (h) => {
      const hu = h.toUpperCase();
      if (hu.includes('MEDICINE') || hu.includes('ANTIBIOTIC') || hu.includes('DRUG') || hu.includes('TREATMENT')) return { border: 'border-emerald-300', badge: 'bg-emerald-700 text-white' };
      if (hu.includes('REFERRAL') || hu.includes('CAUTION') || hu.includes('WARNING') || hu.includes('COMPLICATION')) return { border: 'border-rose-300', badge: 'bg-rose-700 text-white' };
      if (hu.includes('DIAGNOS') || hu.includes('INVESTIGAT')) return { border: 'border-indigo-300', badge: 'bg-indigo-700 text-white' };
      return { border: 'border-teal-300', badge: 'bg-teal-700 text-white' };
    };

    return `
      <div class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 rounded-xl px-3.5 py-2.5 border border-slate-200">
          <div class="text-xs font-extrabold text-slate-800">
            Structured Study View <span class="text-teal-700">• ${cards.length} Topic Cards • ${totalPts} Key Bullets</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="STG_MODULE.setAllStgCards('${esc(secKey)}', true)" class="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-bold">Expand All</button>
            <button type="button" onclick="STG_MODULE.setAllStgCards('${esc(secKey)}', false)" class="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-bold">Collapse All</button>
          </div>
        </div>

        <div class="space-y-2.5 ${compact ? 'max-h-[52vh] overflow-y-auto pr-1' : ''}">
          ${cards.map((card, ci) => {
            const cKey = secKey + '_' + ci;
            const isOpen = (stgOpenCards[cKey] !== undefined) ? stgOpenCards[cKey] : (ci < 3);
            const acc = cardAccent(card.heading);
            return `
              <div class="rounded-xl border ${isOpen ? acc.border + ' bg-white shadow-sm' : 'border-slate-200 bg-slate-50/70'} overflow-hidden transition">
                <button type="button" onclick="STG_MODULE.toggleStgCard('${esc(secKey)}', ${ci})" class="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-slate-50 transition">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span class="w-5 h-5 rounded-md ${isOpen ? acc.badge : 'bg-slate-200 text-slate-700'} flex items-center justify-center text-[11px] font-extrabold shrink-0">${ci + 1}</span>
                    <span class="text-sm font-extrabold text-slate-900 leading-snug break-words">${esc(card.heading)}</span>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <span class="text-[11px] font-semibold text-slate-500">${card.items.length} pts</span>
                    <span class="text-xs font-extrabold text-teal-700">${isOpen ? '▾' : '▸'}</span>
                  </div>
                </button>
                ${isOpen ? `
                  <div class="px-4 pb-4 pt-2 border-t border-slate-100">
                    <ul class="list-disc pl-5 space-y-2 text-sm text-slate-700 leading-relaxed">
                      ${card.items.map(it => `<li>${formatStgBulletHtml(it)}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <details class="rounded-xl border border-slate-200 bg-slate-50/70">
          <summary class="px-3.5 py-2 text-[11px] font-bold text-slate-600 cursor-pointer hover:text-slate-900">View Original Unmodified STG Extract (for exact citation)</summary>
          <pre class="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700 bg-white p-3.5 border-t border-slate-200 max-h-72 overflow-y-auto">${esc(sec.verbatimText)}</pre>
        </details>
      </div>
    `;
  }

  function renderRelatedHubLinksForSection(sec) {
    const relatedDrugs = (getData().drugs || []).filter(dr => dr.indications.some(i => String(i.stgSection).includes(sec.sectionNum)));
    const relatedPws = (getData().pathways || []).filter(p => p.stgSection === sec.sectionNum);
    return `
      <div class="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2">
        <div class="text-[11px] font-extrabold uppercase tracking-wide text-indigo-900">Connected Mayat Study Hub Resources</div>
        <div class="flex flex-wrap gap-2">
          ${relatedDrugs.map(dr => `
            <button type="button" onclick="STG_MODULE.openCalculator('${esc(dr.id)}','${esc(dr.indications[0].id)}')" class="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition">
              Dose Calculator: ${esc(dr.genericName)} →
            </button>
          `).join('')}
          ${relatedPws.map(pw => `
            <button type="button" onclick="STG_MODULE.openPathway('${esc(pw.id)}')" class="px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold transition">
              Algorithm: ${esc(pw.title)} →
            </button>
          `).join('')}
          <button type="button" onclick="HUB.practiceSpecialty('${esc(sec.specialtyId)}')" class="px-3 py-1.5 rounded-lg bg-white hover:bg-indigo-100 border border-indigo-200 text-xs font-bold text-indigo-900 transition">
            Practice Related MCQs (${(sec.relatedMcqIds || []).length}+ linked) →
          </button>
          <button type="button" onclick="HUB.openTopicRevisionNote('${esc(sec.specialtyId)}')" class="px-3 py-1.5 rounded-lg bg-white hover:bg-teal-100 border border-teal-200 text-xs font-bold text-teal-900 transition">
            Open Specialty Study Notes →
          </button>
          ${(sec.relatedCaseIds || []).length ? `<button type="button" onclick="HUB.navigate('cases')" class="px-3 py-1.5 rounded-lg bg-white hover:bg-indigo-100 border border-indigo-200 text-xs font-bold text-slate-800 transition">Related Clinical Cases (${sec.relatedCaseIds.length}) →</button>` : ''}
          ${(sec.relatedOsceIds || []).length ? `<button type="button" onclick="HUB.navigate('osce')" class="px-3 py-1.5 rounded-lg bg-white hover:bg-indigo-100 border border-indigo-200 text-xs font-bold text-slate-800 transition">Related OSCE Stations (${sec.relatedOsceIds.length}) →</button>` : ''}
        </div>
      </div>
    `;
  }

  function renderDrugsTab() {
    const d = getData();
    const q = (ui.drugQuery || '').trim().toLowerCase();
    const specs = (window.HUB_DB && window.HUB_DB.specialties) || [];
    const filtered = (d.drugs || []).filter(dr => {
      if (ui.drugSpecFilter !== 'all' && !(dr.specialtyIds || []).includes(ui.drugSpecFilter)) return false;
      if (!q) return true;
      const hay = (
        dr.genericName + ' ' +
        dr.drugClass + ' ' +
        (dr.presentations || []).join(' ') + ' ' +
        (dr.indications || []).map(i => i.name + ' ' + i.doseText + ' ' + i.route + ' ' + i.stgSection).join(' ')
      ).toLowerCase();
      return hay.includes(q);
    });

    return `
      <div class="space-y-4">
        ${renderGovernanceBanner(true)}
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-2.5">
          <input type="search" value="${esc(ui.drugQuery)}" oninput="STG_MODULE.setDrugQuery(this.value)" placeholder="Search generic drug, indication, presentation, or drug class..." class="md:col-span-2 w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none">
          <select onchange="STG_MODULE.setDrugSpecFilter(this.value)" class="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white">
            <option value="all">All Specialties (${(d.drugs || []).length} drugs)</option>
            ${specs.map(sp => `<option value="${esc(sp.id)}" ${ui.drugSpecFilter === sp.id ? 'selected' : ''}>${esc(sp.name)}</option>`).join('')}
          </select>
        </div>

        <div id="stgDrugList" class="space-y-3">
          ${filtered.map(dr => {
            const bm = isBookmarked('drug', dr.id);
            return `
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
                <div class="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 class="text-base font-extrabold text-slate-900">${esc(dr.genericName)}</h3>
                    <div class="text-xs text-indigo-700 font-semibold">${esc(dr.drugClass)}</div>
                    <div class="flex flex-wrap gap-1 mt-1.5">
                      ${(dr.presentations || []).map(p => `<span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold">${esc(p)}</span>`).join('')}
                    </div>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <button type="button" onclick="STG_MODULE.openCalculator('${esc(dr.id)}','${esc(dr.indications[0].id)}')" class="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold transition">Dosing Calculator →</button>
                    <button type="button" onclick="STG_MODULE.toggleBookmark('drug','${esc(dr.id)}','${esc(dr.genericName)}','${esc(dr.drugClass)}')" class="px-2.5 py-1.5 rounded-xl border text-xs font-bold ${bm ? 'bg-amber-50 border-amber-400 text-amber-900' : 'bg-slate-50 border-slate-200 text-slate-700'}">${bm ? '★' : '☆'}</button>
                  </div>
                </div>

                <div class="space-y-2.5">
                  ${(dr.indications || []).map(ind => `
                    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="text-xs font-extrabold text-slate-900">${esc(ind.name)}</div>
                        <div class="flex flex-wrap items-center gap-1.5">
                          <span class="px-2 py-0.5 rounded bg-teal-100 text-teal-900 text-[10px] font-extrabold">STG Sec ${esc(ind.stgSection)} • p. ${esc(ind.stgPage)} (PDF p. ${ind.pdfPage})</span>
                          <button type="button" onclick="STG_MODULE.openCalculator('${esc(dr.id)}','${esc(ind.id)}')" class="px-2 py-0.5 rounded bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-[10px] font-extrabold">Calculate</button>
                          <button type="button" onclick="STG_MODULE.jumpToSectionNum('${esc(ind.stgSection.split(' ')[0])}')" class="px-2 py-0.5 rounded bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-[10px] font-bold">Original STG →</button>
                        </div>
                      </div>
                      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
                        <div><span class="font-bold text-slate-600">Dose &amp; Units:</span> <span class="text-slate-900 font-semibold">${esc(ind.doseText)}</span></div>
                        <div><span class="font-bold text-slate-600">Route:</span> <span class="text-slate-900">${esc(ind.route)}</span></div>
                        <div><span class="font-bold text-slate-600">Frequency:</span> <span class="text-slate-900">${esc(ind.frequency)}</span></div>
                        <div><span class="font-bold text-slate-600">Duration:</span> <span class="text-slate-900">${esc(ind.duration)}</span></div>
                        <div><span class="font-bold text-slate-600">Max Single Dose:</span> <span class="text-rose-800 font-semibold">${esc(ind.maxSingleDoseText)}</span></div>
                        <div><span class="font-bold text-slate-600">Age Restrictions:</span> <span class="text-slate-900">${esc(ind.ageRestriction)}</span></div>
                        <div class="sm:col-span-2 lg:col-span-3"><span class="font-bold text-slate-600">Formulation / Concentration:</span> <span class="text-slate-900">${esc(ind.formulation)}</span></div>
                        <div class="sm:col-span-2 lg:col-span-3"><span class="font-bold text-rose-700">Contraindications &amp; Precautions:</span> <span class="text-slate-800">${esc(ind.contraindications)}</span></div>
                        <div class="sm:col-span-2 lg:col-span-3"><span class="font-bold text-indigo-700">Monitoring:</span> <span class="text-slate-800">${esc(ind.monitoring)}</span></div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('') || '<div class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">No matching medications found in the verified STG directory.</div>'}
        </div>
      </div>
    `;
  }

  function renderCalculatorTab() {
    const d = getData();
    const drugs = d.drugs || [];
    const drug = findDrug(ui.calcDrugId) || drugs[0];
    const ind = (drug.indications || []).find(i => i.id === ui.calcIndId) || drug.indications[0];
    const rule = ind.calcRule || {};

    const needsAgeMonths = rule.minAgeMonths != null;
    const strataList = rule.strata || rule.ageCaps || null;
    const isFixedNoWeight = (rule.type === 'fixed_non_weight' || rule.type === 'age_fixed_non_weight');

    const res = calculateDose(drug.id, ind.id, {
      weightKg: ui.calcWeight,
      ageMonths: ui.calcAgeMonths,
      stratumId: ui.calcStratumId
    });

    return `
      <div class="space-y-4">
        ${renderGovernanceBanner(false)}

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div class="flex items-center gap-2.5"><img loading="lazy" src="assets/img/illustrations/syringe-drawup.webp" alt="" class="w-9 h-9 object-contain bg-emerald-50 border border-emerald-200 rounded-xl p-1 shrink-0" /><h3 class="text-sm font-extrabold text-slate-900">Paediatric Dosing Calculator Inputs</h3></div>

            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-700">1. Medication (Generic Name)</label>
              <select onchange="STG_MODULE.setCalcDrug(this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold">
                ${drugs.map(dr => `<option value="${esc(dr.id)}" ${dr.id === drug.id ? 'selected' : ''}>${esc(dr.genericName)}</option>`).join('')}
              </select>
            </div>

            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-700">2. Clinical Indication &amp; Route</label>
              <select onchange="STG_MODULE.setCalcInd(this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white">
                ${(drug.indications || []).map(i => `<option value="${esc(i.id)}" ${i.id === ind.id ? 'selected' : ''}>${esc(i.name)} (${esc(i.route)})</option>`).join('')}
              </select>
            </div>

            ${!isFixedNoWeight ? `
              <div class="space-y-1">
                <label class="text-xs font-bold text-slate-700">3. Patient Weight (kg)</label>
                <input id="stgCalcWeightInput" type="text" inputmode="decimal" step="0.1" min="0.5" max="150" value="${esc(ui.calcWeight)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="STG_MODULE.setCalcWeight(this.value)" placeholder="e.g. 12.5" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold focus:ring-2 focus:ring-emerald-500 focus:outline-none">
              </div>
            ` : `
              <div class="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900">
                <b>Non-Weight-Based STG Rule:</b> This medication uses a fixed or age-stratified STG dose rather than weight-based scaling.
              </div>
            `}

            ${needsAgeMonths ? `
              <div class="space-y-1">
                <label class="text-xs font-bold text-rose-800">4. Patient Age in Months (Required Safety Check)</label>
                <input id="stgCalcAgeInput" type="text" inputmode="decimal" step="1" min="0" max="216" value="${esc(ui.calcAgeMonths)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="STG_MODULE.setCalcAgeMonths(this.value)" placeholder="e.g. 36 (for 3 years)" class="w-full px-3 py-2 rounded-xl border border-rose-300 text-sm font-bold focus:ring-2 focus:ring-rose-500 focus:outline-none">
                <p class="text-[11px] text-rose-700">${esc(ind.ageRestriction)}</p>
              </div>
            ` : ''}

            ${strataList ? `
              <div class="space-y-1">
                <label class="text-xs font-bold text-slate-700">4. Age / Clinical Stratum (Source-Specified)</label>
                <select onchange="STG_MODULE.setCalcStratum(this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white">
                  <option value="">-- Select age / clinical stratum --</option>
                  ${strataList.map(st => `<option value="${esc(st.id)}" ${ui.calcStratumId === st.id ? 'selected' : ''}>${esc(st.label)}</option>`).join('')}
                </select>
              </div>
            ` : ''}

            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-700 space-y-1">
              <div><b>Route:</b> ${esc(ind.route)}</div>
              <div><b>Formulation:</b> ${esc(ind.formulation)}</div>
              <div><b>Source:</b> STG Sec ${esc(ind.stgSection)}, p. ${esc(ind.stgPage)} (PDF p. ${ind.pdfPage})</div>
            </div>
          </div>

          <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <h3 class="text-sm font-extrabold text-slate-900">Calculated Educational Result</h3>
              <button type="button" onclick="STG_MODULE.jumpToSectionNum('${esc(ind.stgSection.split(' ')[0])}')" class="text-xs font-bold text-teal-700 hover:underline">View Source STG Sec ${esc(ind.stgSection)} →</button>
            </div>

            ${res.status === 'ok' ? `

              ${res.capApplied ? `<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">⚠ STG Maximum Cap Enforced: ${esc(res.capNote)}</div>` : ''}
              ${res.weightWarning ? `<div class="p-3 rounded-xl bg-orange-50 border border-orange-300 text-xs font-semibold text-orange-900">⚠ ${esc(res.weightWarning)}</div>` : ''}

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300">
                  <div class="text-[10px] font-extrabold uppercase text-emerald-800">Dose Per Administration</div>
                  <div class="flex items-center justify-between gap-2 mt-0.5">
                    <div class="text-lg font-black text-emerald-950">${esc(res.dosePerAdmin)}</div>
                    <button type="button" onclick="var el=document.getElementById('stgStockConverterPanel'); if(el) el.scrollIntoView({behavior:'smooth'});" class="px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[10px] font-extrabold shrink-0">Convert → mL ↓</button>
                  </div>
                </div>
                <div class="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200">
                  <div class="text-[10px] font-extrabold uppercase text-indigo-800">Total Daily Dose</div>
                  <div class="text-sm font-extrabold text-indigo-950 mt-0.5">${esc(res.totalDailyDose)}</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="text-[10px] font-extrabold uppercase text-slate-500">Frequency</div>
                  <div class="text-xs font-bold text-slate-900 mt-0.5">${esc(res.frequency)}</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="text-[10px] font-extrabold uppercase text-slate-500">Duration</div>
                  <div class="text-xs font-bold text-slate-900 mt-0.5">${esc(res.duration)}</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="text-[10px] font-extrabold uppercase text-slate-500">Maximum Single Dose</div>
                  <div class="text-xs font-bold text-rose-800 mt-0.5">${esc(res.maxSingleDose)}</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="text-[10px] font-extrabold uppercase text-slate-500">Maximum Daily Dose</div>
                  <div class="text-xs font-bold text-rose-800 mt-0.5">${esc(res.maxDailyDose)}</div>
                </div>
                <div class="sm:col-span-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="text-[10px] font-extrabold uppercase text-slate-500">Formulation / Concentration &amp; Volume</div>
                  <div class="text-xs font-bold text-slate-900 mt-0.5">${esc(res.formulation)}</div>
                  <div class="text-xs text-teal-800 font-semibold mt-1">Calculated Volume: ${esc(res.calculatedVolume)}</div>
                </div>
              </div>

              <div class="p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs space-y-1.5">
                <div class="text-[10px] font-extrabold uppercase text-teal-300">Visible Calculation &amp; Units Explanation</div>
                <p class="leading-relaxed">${esc(res.explanation)}</p>
                <div class="text-[11px] text-slate-300 pt-1 border-t border-slate-700">
                  <b>Official Source:</b> ${esc(res.citation.edition)} • Section ${esc(res.citation.section)}, STG p. ${esc(res.citation.stgPage)} (PDF p. ${res.citation.pdfPage})
                </div>
              </div>

              ${res.citation.additionalClinicalInfo ? `
                <div class="p-3 rounded-xl bg-indigo-50/70 border border-indigo-200 text-xs text-indigo-950">
                  <b>Additional Clinical Context Required:</b> ${esc(res.citation.additionalClinicalInfo)}
                </div>
              ` : ''}
            ` : res.status === 'contraindicated' ? `
              <div class="p-4 rounded-xl bg-rose-50 border-2 border-rose-400 text-rose-950 space-y-1.5">
                <div class="text-xs font-extrabold uppercase text-rose-800">⛔ Calculation Blocked — Clinical Age Contraindication</div>
                <p class="text-sm font-bold">${esc(res.reason)}</p>
                <p class="text-xs text-rose-800">Source: STG Section ${esc(ind.stgSection)}, p. ${esc(ind.stgPage)} (PDF p. ${ind.pdfPage})</p>
              </div>
            ` : `
              <div class="p-5 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-1.5">
                <div class="text-xs font-extrabold text-slate-700">${res.status === 'invalid_input' || res.status === 'blocked' ? '⚠ Calculation Blocked' : 'Awaiting Required Inputs'}</div>
                <p class="text-xs text-slate-600">${esc(res.reason)}</p>
              </div>
            `}
          </div>
        </div>

        ${window.STG_STOCK ? window.STG_STOCK.renderPanel(res, drug.id, ind.id, ui.calcWeight) : ''}
      </div>
    `;
  }

  function renderPathwaysTab() {
    const d = getData();
    const pws = d.pathways || [];
    const pw = findPathway(ui.activePathwayId) || pws[0];
    const bm = pw ? isBookmarked('pathway', pw.id) : false;

    return `
      <div class="space-y-4">
        ${renderGovernanceBanner(true)}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-3 shadow-sm space-y-1.5">
            <div class="flex items-center gap-2 px-2 py-1"><img loading="lazy" src="assets/img/illustrations/neonatal-resus.webp" alt="" class="w-8 h-8 object-contain rounded-lg bg-rose-50 border border-rose-200 p-0.5 shrink-0" /><span class="text-[11px] font-extrabold uppercase text-slate-600">Verified STG Algorithms (${pws.length})</span></div>
            ${pws.map(p => `
              <button type="button" onclick="STG_MODULE.openPathway('${esc(p.id)}')" class="w-full text-left px-3 py-2.5 rounded-xl border transition ${pw && pw.id === p.id ? 'bg-rose-50 border-rose-400 text-rose-950' : 'bg-white border-transparent hover:bg-slate-50 text-slate-800'}">
                <div class="text-[10px] font-extrabold text-rose-700">STG Sec ${esc(p.stgSection)} • p. ${esc(p.stgPage)}</div>
                <div class="text-xs font-bold leading-snug mt-0.5">${esc(p.title)}</div>
              </button>
            `).join('')}
          </div>

          <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            ${pw ? `
              <div class="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <span class="px-2 py-0.5 rounded bg-rose-700 text-white text-[10px] font-extrabold">STG Section ${esc(pw.stgSection)} • p. ${esc(pw.stgPage)} (PDF p. ${pw.pdfPage})</span>
                  <h3 class="text-lg font-extrabold text-slate-900 mt-1">${esc(pw.title)}</h3>
                  <p class="text-xs text-slate-600 mt-0.5">${esc(pw.summary)}</p>
                </div>
                <div class="flex items-center gap-1.5">
                  <button type="button" onclick="STG_MODULE.jumpToSectionNum('${esc(pw.stgSection)}')" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800">Original STG →</button>
                  <button type="button" onclick="STG_MODULE.toggleBookmark('pathway','${esc(pw.id)}','${esc(pw.title)}','STG Sec ${esc(pw.stgSection)}, p. ${esc(pw.stgPage)}')" class="px-2.5 py-1.5 rounded-xl border text-xs font-bold ${bm ? 'bg-amber-50 border-amber-400 text-amber-900' : 'bg-slate-50 border-slate-200 text-slate-700'}">${bm ? '★' : '☆'}</button>
                </div>
              </div>

              <div class="space-y-3">
                ${(pw.steps || []).map(st => {
                  const ckKey = pw.id + ':' + st.stepNum;
                  const done = !!ui.pathwayChecks[ckKey];
                  return `
                    <div class="p-4 rounded-2xl border-2 transition ${done ? 'bg-emerald-50/60 border-emerald-300' : 'bg-slate-50 border-slate-200'}">
                      <div class="flex items-start justify-between gap-3">
                        <div class="space-y-1.5">
                          <div class="flex items-center gap-2">
                            <span class="w-6 h-6 rounded-full ${done ? 'bg-emerald-600' : 'bg-slate-900'} text-white text-xs font-black flex items-center justify-center shrink-0">${st.stepNum}</span>
                            <span class="text-xs font-extrabold text-slate-900">${esc(st.condition)}</span>
                          </div>
                          <p class="text-xs font-bold text-teal-900 pl-8">${esc(st.action)}</p>
                          <p class="text-xs text-slate-700 pl-8 leading-relaxed">${esc(st.details)}</p>
                          <div class="text-[10px] font-semibold text-slate-500 pl-8">Source: ${esc(st.sourceRef)}</div>
                        </div>
                        <button type="button" onclick="STG_MODULE.togglePathwayCheck('${esc(ckKey)}')" class="px-2.5 py-1 rounded-lg border text-[11px] font-bold shrink-0 ${done ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'}">
                          ${done ? '✓ Reviewed' : 'Mark Done'}
                        </button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>

              ${(pw.relatedDrugIds || []).length ? `
                <div class="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                  <div class="text-[11px] font-extrabold uppercase text-emerald-900">Linked Dosing Calculator Medications</div>
                  <div class="flex flex-wrap gap-2">
                    ${pw.relatedDrugIds.map(did => {
                      const dr = findDrug(did);
                      return dr ? `<button type="button" onclick="STG_MODULE.openCalculator('${esc(dr.id)}','${esc(dr.indications[0].id)}')" class="px-3 py-1.5 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 text-xs font-bold text-emerald-950">${esc(dr.genericName)} →</button>` : '';
                    }).join('')}
                  </div>
                </div>
              ` : ''}
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  function renderBookmarksTab() {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h3 class="text-sm font-extrabold text-slate-900">Saved STG Bookmarks (${prefs.bookmarks.length})</h3>
          ${prefs.bookmarks.length ? prefs.bookmarks.map(b => `
            <div class="p-3 rounded-xl bg-amber-50/60 border border-amber-200 flex items-center justify-between gap-2">
              <button type="button" onclick="STG_MODULE.openItem('${esc(b.type)}','${esc(b.id)}')" class="text-left min-w-0 flex-1">
                <div class="text-xs font-extrabold text-slate-900 leading-snug break-words">${esc(b.title)}</div>
                <div class="text-[11px] text-amber-900/80">${esc(b.ref)} • ${esc(b.type)}</div>
              </button>
              <button type="button" onclick="STG_MODULE.toggleBookmark('${esc(b.type)}','${esc(b.id)}','','')" class="px-2 py-1 rounded-lg bg-white border border-amber-300 text-[11px] font-bold text-rose-700">Remove</button>
            </div>
          `).join('') : '<p class="text-xs text-slate-500">No STG bookmarks saved yet.</p>'}
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h3 class="text-sm font-extrabold text-slate-900">Recently Viewed STG Topics (${prefs.recent.length})</h3>
          ${prefs.recent.length ? prefs.recent.map(r => `
            <button type="button" onclick="STG_MODULE.openItem('${esc(r.type)}','${esc(r.id)}')" class="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 flex items-center justify-between gap-2 transition">
              <div class="min-w-0">
                <div class="text-xs font-bold text-slate-900 leading-snug break-words">${esc(r.title)}</div>
                <div class="text-[11px] text-slate-500">${esc(r.ref)}</div>
              </div>
              <span class="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-bold uppercase text-slate-600 shrink-0">${esc(r.type)}</span>
            </button>
          `).join('') : '<p class="text-xs text-slate-500">No STG topics viewed yet.</p>'}
        </div>
      </div>
    `;
  }

  function renderGovernanceTab() {
    const m = getData().meta || {};
    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <h3 class="text-base font-extrabold text-slate-900">Source Integrity, Copyright &amp; Version Control</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10px] font-extrabold uppercase text-slate-500">Official Title</div><div class="font-bold text-slate-900 mt-0.5">${esc(m.officialTitle)}</div></div>
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10px] font-extrabold uppercase text-slate-500">Edition &amp; Review Cycle</div><div class="font-bold text-slate-900 mt-0.5">${esc(m.edition)}</div></div>
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10px] font-extrabold uppercase text-slate-500">Last Updated</div><div class="font-bold text-teal-800 mt-0.5">${esc(m.lastUpdated)}</div></div>
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10px] font-extrabold uppercase text-slate-500">Intended Healthcare Level</div><div class="font-bold text-slate-900 mt-0.5">${esc(m.healthcareLevel)}</div></div>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
          <div class="font-extrabold text-slate-900">Official Copyright &amp; Permissions (PDF p. 2)</div>
          <p class="text-slate-700 leading-relaxed">${esc(m.copyrightNotice)}</p>
          <p class="text-[11px] text-slate-600">Before public redistribution, ensure compliance with the NDoH not-for-profit distribution condition.</p>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
          <div class="font-extrabold text-slate-900">Traceable Version Log</div>
          ${(m.versionLog || []).map(v => `<div class="text-slate-700"><b>${esc(v.version)}</b> (${esc(v.date)}): ${esc(v.note)}</div>`).join('')}
          <div class="pt-1"><a href="${esc(m.officialSourceUrl)}" target="_blank" rel="noopener noreferrer" class="text-teal-700 font-bold hover:underline">Official NDoH Knowledge Hub STG &amp; EML Portal ↗</a></div>
        </div>
      </div>
    `;
  }

  function renderViewInner() {
    const m = getData().meta || {};
    const tabs = [
      { id: 'overview',   label: 'Overview' },
      { id: 'index',      label: 'Guideline Index & Viewer' },
      { id: 'drugs',      label: 'Drug Directory' },
      { id: 'calculator', label: 'Dosing Calculator' },
      { id: 'pathways',   label: 'Treatment Pathways' },
      { id: 'bookmarks',  label: 'Bookmarks & Recent' },
      { id: 'governance', label: 'Source & Version' }
    ];
    let body = '';
    if (ui.tab === 'overview') body = renderOverviewTab();
    else if (ui.tab === 'index') body = renderIndexTab();
    else if (ui.tab === 'drugs') body = renderDrugsTab();
    else if (ui.tab === 'calculator') body = renderCalculatorTab();
    else if (ui.tab === 'pathways') body = renderPathwaysTab();
    else if (ui.tab === 'bookmarks') body = renderBookmarksTab();
    else body = renderGovernanceTab();

    return `
      <div class="space-y-5">
        <div class="rounded-2xl bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white p-5 shadow-md">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-200 text-[10px] font-extrabold uppercase tracking-wider">South Africa • Paediatric Hospital Level</span>
                <span class="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-[10px] font-extrabold">${esc(m.lastUpdated || 'July 2026')}</span>
              </div>
              <div class="flex items-center gap-3 mt-1.5">
                <img loading="lazy" src="assets/img/illustrations/paed-baby-cross.webp" alt="" class="w-11 h-11 object-contain bg-white/95 rounded-xl p-1 shadow-sm shrink-0" />
                <h2 class="text-xl sm:text-2xl font-black tracking-tight">Paediatric STG &amp; EML</h2>
              </div>
              <p class="text-xs text-slate-300 mt-0.5">${esc(m.edition || 'NEMLC Review Cycle 2025–2029')} • ${m.totalChapters || 25} Chapters • ${m.totalSections || 435} Sections • ${m.totalDrugs || 33} Verified Drugs • ${m.totalPathways || 10} Pathways</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="STG_MODULE.setTab('calculator')" class="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition">Open Dosing Calculator</button>
              <button type="button" onclick="STG_MODULE.setTab('pathways')" class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition">Clinical Pathways</button>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/10">
            ${tabs.map(t => `
              <button type="button" onclick="STG_MODULE.setTab('${t.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${ui.tab === t.id ? 'bg-teal-500 text-slate-950 shadow' : 'bg-white/5 text-slate-200 hover:bg-white/15'}">${esc(t.label)}</button>
            `).join('')}
          </div>
        </div>
        ${body}
      </div>
    `;
  }

  function renderView() {
    return `<div id="stgModuleRoot">${renderViewInner()}</div>`;
  }

  // =========================================================================
  // SESSION-PRESERVING SLIDE-OVER STG REFERENCE DRAWER
  // Allows learners to inspect STG sections, drugs, or pathways WITHOUT
  // losing their current MCQ, quiz, case, OSCE, flashcard, or reading scroll.
  // =========================================================================
  function ensureDrawerRoot() {
    let el = document.getElementById('stgSlideOverRoot');
    if (!el) {
      el = document.createElement('div');
      el.id = 'stgSlideOverRoot';
      document.body.appendChild(el);
    }
    return el;
  }

  function renderDrawerDom() {
    const el = ensureDrawerRoot();
    if (!ui.drawerOpen) {
      el.innerHTML = '';
      return;
    }
    let content = '';
    let title = 'Paediatric STG & EML Reference';
    let badge = 'July 2026';

    if (ui.drawerType === 'section') {
      const s = findSection(ui.drawerId);
      if (s) {
        title = 'Sec ' + s.sectionNum + ': ' + s.title;
        badge = 'STG p. ' + s.stgPageStart + ' (PDF p. ' + s.pdfPageStart + ')';
        content = `
          <div class="space-y-3">
            ${renderGovernanceBanner(true)}
            ${renderStgNelsonCards(s, true)}
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="STG_MODULE.openFullFromDrawer('section','${esc(s.id)}')" class="px-3 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Open in Full STG Module →</button>
              <button type="button" onclick="STG_MODULE.toggleBookmark('section','${esc(s.id)}','Sec ${esc(s.sectionNum)}: ${esc(s.title)}','STG p. ${esc(s.stgPageStart)}')" class="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">${isBookmarked('section', s.id) ? '★ Saved' : '☆ Bookmark'}</button>
            </div>
          </div>
        `;
      }
    } else if (ui.drawerType === 'drug') {
      const dr = findDrug(ui.drawerId);
      if (dr) {
        title = dr.genericName;
        badge = dr.drugClass;
        content = `
          <div class="space-y-3">
            ${renderGovernanceBanner(true)}
            ${(dr.indications || []).map(ind => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                <div class="font-extrabold text-slate-900">${esc(ind.name)}</div>
                <div class="text-[11px] font-bold text-teal-800">STG Sec ${esc(ind.stgSection)}, p. ${esc(ind.stgPage)} (PDF p. ${ind.pdfPage})</div>
                <div><b>Dose:</b> ${esc(ind.doseText)}</div>
                <div><b>Route &amp; Freq:</b> ${esc(ind.route)} • ${esc(ind.frequency)}</div>
                <div><b>Max Dose:</b> ${esc(ind.maxSingleDoseText)}</div>
                <div class="text-rose-800"><b>Precautions:</b> ${esc(ind.contraindications)}</div>
              </div>
            `).join('')}
            <button type="button" onclick="STG_MODULE.openFullFromDrawer('calculator','${esc(dr.id)}')" class="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold">Open in Dosing Calculator →</button>
          </div>
        `;
      }
    } else if (ui.drawerType === 'pathway') {
      const pw = findPathway(ui.drawerId);
      if (pw) {
        title = pw.title;
        badge = 'STG Sec ' + pw.stgSection + ', p. ' + pw.stgPage;
        content = `
          <div class="space-y-3">
            ${renderGovernanceBanner(true)}
            ${(pw.steps || []).map(st => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                <div class="font-extrabold text-slate-900">${st.stepNum}. ${esc(st.condition)}</div>
                <div class="font-bold text-teal-900">${esc(st.action)}</div>
                <div class="text-slate-700">${esc(st.details)}</div>
                <div class="text-[10px] text-slate-500">${esc(st.sourceRef)}</div>
              </div>
            `).join('')}
            <button type="button" onclick="STG_MODULE.openFullFromDrawer('pathway','${esc(pw.id)}')" class="px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-extrabold">Open Interactive Pathway →</button>
          </div>
        `;
      }
    }

    el.innerHTML = `
      <div class="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-[1px]" onclick="if(event.target===this)STG_MODULE.closeDrawer()">
        <div class="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col overflow-hidden">
          <div class="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-2 shrink-0">
            <div class="min-w-0">
              <div class="text-[10px] font-extrabold uppercase tracking-wider text-teal-300">Session Preserved • ${esc(badge)}</div>
              <div class="text-sm font-extrabold leading-snug break-words">${esc(title)}</div>
            </div>
            <button type="button" onclick="STG_MODULE.closeDrawer()" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold shrink-0">← Return</button>
          </div>
          <div class="p-4 overflow-y-auto flex-1">${content}</div>
        </div>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
  }

  // =========================================================================
  // CROSS-MODULE INTEGRATION HELPERS (Called by app.js)
  // =========================================================================
  function renderStgLinksForMcq(mcqId) {
    const ref = getData().crossRefs && getData().crossRefs.mcqToStg && getData().crossRefs.mcqToStg[mcqId];
    if (!ref) return '';
    const secs = (ref.sections || []).map(findSection).filter(Boolean);
    const drugs = (ref.drugs || []).map(findDrug).filter(Boolean);
    const pws = (ref.pathways || []).map(findPathway).filter(Boolean);
    if (!secs.length && !drugs.length && !pws.length) return '';

    return `
      <div class="mt-2.5 p-3.5 rounded-xl bg-teal-50/80 border border-teal-300 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-[11px] font-extrabold uppercase tracking-wide text-teal-900">Official SA Paediatric STG &amp; EML Reference (July 2026)</div>
          <span class="text-[10px] font-bold text-teal-800">Opens in side panel — quiz session preserved</span>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${secs.map(s => `<button type="button" onclick="STG_MODULE.openDrawer('section','${esc(s.id)}')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-teal-100 border border-teal-300 text-xs font-bold text-teal-950 transition">STG Sec ${esc(s.sectionNum)}: ${esc(s.title)} (p.${esc(s.stgPageStart)})</button>`).join('')}
          ${drugs.map(dr => `<button type="button" onclick="STG_MODULE.openDrawer('drug','${esc(dr.id)}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition">Drug: ${esc(dr.genericName)}</button>`).join('')}
          ${pws.map(pw => `<button type="button" onclick="STG_MODULE.openDrawer('pathway','${esc(pw.id)}')" class="px-2.5 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold transition">Algorithm: ${esc(pw.title)}</button>`).join('')}
        </div>
      </div>
    `;
  }

  function renderStgLinksForSpecialty(specId) {
    const ref = getData().crossRefs && getData().crossRefs.specialtyToStg && getData().crossRefs.specialtyToStg[specId];
    if (!ref) return '';
    const secs = (ref.sectionIds || []).slice(0, 2).map(findSection).filter(Boolean);
    const drugs = (ref.drugIds || []).slice(0, 2).map(findDrug).filter(Boolean);
    const pws = (ref.pathwayIds || []).slice(0, 1).map(findPathway).filter(Boolean);
    if (!secs.length && !drugs.length && !pws.length) return '';

    return `
      <div class="flex flex-wrap gap-1.5 pt-2 border-t border-indigo-200/70">
        <span class="text-[10px] font-extrabold uppercase text-teal-800 self-center mr-1">SA STG &amp; EML:</span>
        ${secs.map(s => `<button type="button" onclick="STG_MODULE.openDrawer('section','${esc(s.id)}')" class="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-300 text-[11px] font-bold text-teal-950">Sec ${esc(s.sectionNum)}: ${esc(s.title)}</button>`).join('')}
        ${drugs.map(dr => `<button type="button" onclick="STG_MODULE.openDrawer('drug','${esc(dr.id)}')" class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-[11px] font-bold text-emerald-950">Drug: ${esc(dr.genericName)}</button>`).join('')}
        ${pws.map(pw => `<button type="button" onclick="STG_MODULE.openDrawer('pathway','${esc(pw.id)}')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-300 text-[11px] font-bold text-rose-950">Pathway: ${esc(pw.title)}</button>`).join('')}
      </div>
    `;
  }

  function searchUnified(query) {
    const q = (query || '').trim().toLowerCase();
    if (q.length < 2) return { sections: [], drugs: [], pathways: [] };
    const d = getData();
    const sections = (d.sections || []).filter(s => (s.sectionNum + ' ' + s.title + ' ' + s.chapterTitle + ' ' + s.icd10).toLowerCase().includes(q)).slice(0, 4);
    const drugs = (d.drugs || []).filter(dr => (dr.genericName + ' ' + dr.drugClass + ' ' + (dr.presentations || []).join(' ') + ' ' + dr.indications.map(i => i.name).join(' ')).toLowerCase().includes(q)).slice(0, 4);
    const pathways = (d.pathways || []).filter(p => (p.title + ' ' + p.summary + ' ' + p.stgSection).toLowerCase().includes(q)).slice(0, 3);
    return { sections, drugs, pathways };
  }

  // =========================================================================
  // PUBLIC API
  // =========================================================================
  window.STG_MODULE = {
    renderView,
    calculateDose,
    searchUnified,
    renderStgLinksForMcq,
    renderStgLinksForSpecialty,
    refreshCalculator() { rerenderIfActive(); },
    toggleStgCard(secKey, ci) {
      const cKey = String(secKey) + '_' + ci;
      const cur = (stgOpenCards[cKey] !== undefined) ? stgOpenCards[cKey] : (ci < 3);
      stgOpenCards[cKey] = !cur;
      rerenderIfActive();
      if (ui.drawerOpen) renderDrawerDom();
    },
    setAllStgCards(secKey, openState) {
      const s = findSection(secKey) || findSectionByNum(secKey);
      const count = s ? parseStgToNelsonCards(s).length : 40;
      for (let i = 0; i < count; i++) {
        stgOpenCards[String(secKey) + '_' + i] = !!openState;
      }
      rerenderIfActive();
      if (ui.drawerOpen) renderDrawerDom();
    },
    setTab(tab) { ui.tab = tab; rerenderIfActive(); },
    setIndexQuery(val) {
      ui.indexQuery = val;
      const listEl = typeof document !== 'undefined' && document.getElementById('stgIndexList');
      const cntEl = typeof document !== 'undefined' && document.getElementById('stgIndexCount');
      if (listEl) {
        const d = getData();
        const q = (ui.indexQuery || '').trim().toLowerCase();
        const filtered = (d.sections || []).filter(s => {
          if (ui.chapterFilter !== 'all' && String(s.chapterNum) !== String(ui.chapterFilter)) return false;
          if (ui.specFilter !== 'all' && s.specialtyId !== ui.specFilter) return false;
          if (!q) return true;
          return (s.sectionNum + ' ' + s.title + ' ' + s.chapterTitle + ' ' + s.icd10 + ' ' + s.verbatimText.slice(0, 1200)).toLowerCase().includes(q);
        });
        const activeSec = findSection(ui.activeSectionId) || filtered[0] || (d.sections || [])[0];
        const spPage = ui.specialPageKey && d.specialPages ? d.specialPages[ui.specialPageKey] : null;
        if (cntEl) cntEl.innerHTML = `Showing <b>${filtered.length}</b> matching official STG sections.`;
        listEl.innerHTML = filtered.slice(0, 120).map(s => `
          <button type="button" onclick="STG_MODULE.selectSection('${esc(s.id)}')" class="w-full text-left px-3 py-2 rounded-xl border transition ${!spPage && activeSec && activeSec.id === s.id ? 'bg-teal-50 border-teal-400 text-teal-950' : 'bg-white border-transparent hover:bg-slate-50 text-slate-800'}">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] font-extrabold text-teal-700">Sec ${esc(s.sectionNum)} • p.${esc(s.stgPageStart)}</span>
              ${s.icd10 ? `<span class="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-100 text-slate-600">${esc(s.icd10)}</span>` : ''}
            </div>
            <div class="text-xs font-bold leading-snug mt-0.5">${esc(s.title)}</div>
            <div class="text-[10px] text-slate-500 leading-snug break-words">Ch ${s.chapterNum}: ${esc(s.chapterTitle)}</div>
          </button>
        `).join('') || '<div class="text-xs text-slate-500 p-4 text-center">No matching STG sections found.</div>';
        return;
      }
      rerenderIfActive();
    },
    setChapterFilter(val) { ui.chapterFilter = val; ui.specialPageKey = null; rerenderIfActive(); },
    openChapter(chNum) { ui.tab = 'index'; ui.chapterFilter = String(chNum); ui.specialPageKey = null; const first = (getData().sections || []).find(s => s.chapterNum === chNum); if (first) ui.activeSectionId = first.id; rerenderIfActive(); },
    selectSection(id) {
      ui.activeSectionId = id;
      ui.specialPageKey = null;
      const s = findSection(id);
      if (s) recordRecent('section', s.id, 'Sec ' + s.sectionNum + ': ' + s.title, 'STG p. ' + s.stgPageStart + ' (PDF p. ' + s.pdfPageStart + ')');
      rerenderIfActive();
    },
    jumpToSectionNum(num) {
      const s = findSectionByNum(num);
      ui.tab = 'index';
      ui.chapterFilter = 'all';
      ui.specialPageKey = null;
      if (s) {
        ui.activeSectionId = s.id;
        recordRecent('section', s.id, 'Sec ' + s.sectionNum + ': ' + s.title, 'STG p. ' + s.stgPageStart);
      }
      if (window.HUB && typeof window.HUB.navigate === 'function') window.HUB.navigate('stg-eml');
      else rerenderIfActive();
    },
    openSpecialPage(key) { ui.tab = 'index'; ui.specialPageKey = key; ui.phcShowRaw = false; rerenderIfActive(); },
    openPhcAppendix(key, opts) {
      ui.tab = 'index';
      ui.specialPageKey = key;
      ui.phcShowRaw = false;
      if (opts && opts.weightKg) ui.phcWeightKg = String(opts.weightKg);
      if (opts && opts.heightCm) {
        const cm = parseFloat(opts.heightCm);
        if (isFinite(cm) && cm >= 100 && cm <= 180) ui.phcPefCm = String(Math.round(cm));
      }
      if (window.HUB && typeof window.HUB.navigate === 'function') window.HUB.navigate('stg-eml');
      else rerenderIfActive();
    },
    setPhcField(field, val, focusId) {
      ui[field] = val;
      rerenderIfActive();
      if (focusId) {
        const el = document.getElementById(focusId);
        if (el) {
          el.focus();
          try { const len = String(el.value || '').length; el.setSelectionRange(len, len); } catch (e) {}
        }
      }
    },
    togglePhcRaw() { ui.phcShowRaw = !ui.phcShowRaw; rerenderIfActive(); },
    closeSpecialPage() { ui.specialPageKey = null; ui.phcShowRaw = false; rerenderIfActive(); },
    setDrugQuery(val) {
      ui.drugQuery = val;
      const box = typeof document !== 'undefined' && document.getElementById('stgDrugList');
      if (box) {
        const tmp = document.createElement('div');
        tmp.innerHTML = renderDrugTab();
        const fresh = tmp.querySelector('#stgDrugList');
        if (fresh) { box.innerHTML = fresh.innerHTML; return; }
      }
      rerenderIfActive();
    },
    setDrugSpecFilter(val) { ui.drugSpecFilter = val; rerenderIfActive(); },
    openCalculator(drugId, indId) {
      ui.tab = 'calculator';
      ui.calcDrugId = drugId;
      const dr = findDrug(drugId);
      ui.calcIndId = indId || (dr && dr.indications[0] ? dr.indications[0].id : '');
      ui.calcStratumId = '';
      if (dr) recordRecent('drug', dr.id, dr.genericName, dr.drugClass);
      if (window.HUB && typeof window.HUB.navigate === 'function') window.HUB.navigate('stg-eml');
      else rerenderIfActive();
    },
    setCalcDrug(drugId) {
      ui.calcDrugId = drugId;
      const dr = findDrug(drugId);
      ui.calcIndId = dr && dr.indications[0] ? dr.indications[0].id : '';
      ui.calcStratumId = '';
      rerenderIfActive();
    },
    setCalcInd(indId) { ui.calcIndId = indId; ui.calcStratumId = ''; rerenderIfActive(); },
    setCalcWeight(val) { ui.calcWeight = val; rerenderIfActive(); const el = document.getElementById('stgCalcWeightInput'); if (el) { el.focus(); } },
    setCalcAgeMonths(val) { ui.calcAgeMonths = val; rerenderIfActive(); const el = document.getElementById('stgCalcAgeInput'); if (el) { el.focus(); } },
    setCalcStratum(val) { ui.calcStratumId = val; rerenderIfActive(); },
    openPathway(id) {
      ui.tab = 'pathways';
      ui.activePathwayId = id;
      const pw = findPathway(id);
      if (pw) recordRecent('pathway', pw.id, pw.title, 'STG Sec ' + pw.stgSection + ', p. ' + pw.stgPage);
      if (window.HUB && typeof window.HUB.navigate === 'function') window.HUB.navigate('stg-eml');
      else rerenderIfActive();
    },
    togglePathwayCheck(key) { ui.pathwayChecks[key] = !ui.pathwayChecks[key]; rerenderIfActive(); },
    toggleBookmark,
    openItem(type, id) {
      if (type === 'section') { ui.tab = 'index'; ui.activeSectionId = id; ui.specialPageKey = null; }
      else if (type === 'drug') { const dr = findDrug(id); ui.tab = 'calculator'; ui.calcDrugId = id; ui.calcIndId = dr && dr.indications[0] ? dr.indications[0].id : ''; }
      else if (type === 'pathway') { ui.tab = 'pathways'; ui.activePathwayId = id; }
      if (window.HUB && typeof window.HUB.navigate === 'function') window.HUB.navigate('stg-eml');
      else rerenderIfActive();
    },
    openDrawer(type, id) {
      ui.drawerOpen = true;
      ui.drawerType = type;
      ui.drawerId = id;
      if (type === 'section') { const s = findSection(id); if (s) recordRecent('section', s.id, 'Sec ' + s.sectionNum + ': ' + s.title, 'STG p. ' + s.stgPageStart); }
      else if (type === 'drug') { const dr = findDrug(id); if (dr) recordRecent('drug', dr.id, dr.genericName, dr.drugClass); }
      else if (type === 'pathway') { const pw = findPathway(id); if (pw) recordRecent('pathway', pw.id, pw.title, 'STG Sec ' + pw.stgSection); }
      renderDrawerDom();
    },
    closeDrawer() { ui.drawerOpen = false; renderDrawerDom(); },
    openFullFromDrawer(mode, id) {
      ui.drawerOpen = false;
      renderDrawerDom();
      if (mode === 'calculator') this.openCalculator(id);
      else this.openItem(mode, id);
    }
  };
})();
