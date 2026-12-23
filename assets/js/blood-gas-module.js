/* ============================================================================
 * Mayat Study Hub v15.0 — Interactive Blood Gas Learning Module
 * Primary Source: South_African_Blood_Gas_Interpretation_Guide.pdf (16 pp.)
 * Integrated with: Boston, Copenhagen (SBE) & Stewart (SID) Frameworks,
 * Highveld (1 700 m) Physiology & SA NDoH Paediatric STG & EML (July 2026)
 * ============================================================================ */
(function () {
  'use strict';

  const STORAGE_KEY = 'mayat_bg_v15_progress';

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { mcqAnswers: {}, masteredCards: {}, completedDrills: {} };
  }

  function saveProgress(prog) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
    } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function parseNum(v) {
    if (v === '' || v === null || v === undefined) return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }

  function round1(n) {
    return Math.round((n + (n >= 0 ? 1e-9 : -1e-9)) * 10) / 10;
  }

  function round2(n) {
    return Math.round((n + (n >= 0 ? 1e-9 : -1e-9)) * 100) / 100;
  }

  // ==========================================================================
  // PURE 7-STEP BLOOD GAS ANALYSIS ENGINE (Unit-Testable)
  // ==========================================================================
  function analyzeBloodGas(raw) {
    const inp = Object.assign({
      sampleType: 'arterial',
      altitude: 'highveld',
      patientType: 'paediatric',
      gasUnit: 'mmHg',
      fio2: 21,
      ph: null,
      pco2: null,
      po2: null,
      hco3: null,
      hco3Type: 'actual',
      sbe: null,
      na: null,
      cl: null,
      k: null,
      albumin: null,
      lac: null,
      glu: null,
      hb: null,
      so2: null,
      bil: null,
      ca: null,
      err0210: false,
      err0476: false,
      err0093: false,
      fhbfHigh: false
    }, raw || {});

    const sampleType = inp.sampleType === 'venous' ? 'venous' : 'arterial';
    const altitude = inp.altitude === 'sealevel' ? 'sealevel' : 'highveld';
    const patientType = ['preterm', 'term', 'paediatric'].includes(inp.patientType) ? inp.patientType : 'paediatric';
    const hco3Type = inp.hco3Type === 'standard' ? 'standard' : 'actual';

    const KPA_TO_MMHG = 7.50062;
    const gasUnit = inp.gasUnit === 'kPa' ? 'kPa' : 'mmHg';
    const fio2 = parseNum(inp.fio2);
    const ph = parseNum(inp.ph);
    const rawPco2 = parseNum(inp.pco2);
    const rawPo2 = parseNum(inp.po2);
    const pco2 = rawPco2 === null ? null : (gasUnit === 'kPa' ? round1(rawPco2 * KPA_TO_MMHG) : rawPco2);
    const po2 = rawPo2 === null ? null : (gasUnit === 'kPa' ? round1(rawPo2 * KPA_TO_MMHG) : rawPo2);
    const pco2Kpa = pco2 === null ? null : round2(pco2 / KPA_TO_MMHG);
    const po2Kpa = po2 === null ? null : round2(po2 / KPA_TO_MMHG);
    const hco3Entered = parseNum(inp.hco3);
    const sbe = parseNum(inp.sbe);
    const na = parseNum(inp.na);
    const cl = parseNum(inp.cl);
    const k = parseNum(inp.k);
    const albumin = parseNum(inp.albumin);
    const lac = parseNum(inp.lac);
    const glu = parseNum(inp.glu);
    const hb = parseNum(inp.hb);
    const so2 = parseNum(inp.so2);
    const bil = parseNum(inp.bil);
    const ca = parseNum(inp.ca);

    const flags = [];
    const actions = [];
    const stgLinks = new Set();

    // Altitude baselines (pp. 2–3)
    const patm = altitude === 'highveld' ? 622 : 760;
    const normPaO2 = altitude === 'highveld' ? 77 : 100;
    const normPaCO2 = altitude === 'highveld' ? 35 : 40;
    const normPvCO2 = altitude === 'highveld' ? 40 : 45;
    const targetCO2 = sampleType === 'venous' ? normPvCO2 : normPaCO2;

    // 1. Validate core acid-base inputs
    if (ph === null || pco2 === null) {
      flags.push({
        severity: 'critical',
        code: 'MISSING_CORE',
        title: 'Missing Core Acid–Base Values',
        detail: 'Enter at least pH and pCO2 (mmHg) to run full 7-step interpretation. HCO3− can be entered or derived via Henderson–Hasselbalch.'
      });
      return {
        valid: false,
        flags,
        metrics: {},
        steps: [],
        summaryDiagnosis: 'Incomplete input — enter pH and pCO2 to analyse.',
        severityBadge: 'incomplete',
        actions: ['Enter pH and pCO2 from the blood gas slip (or pick a worked ward preset above).'],
        stgLinks: []
      };
    }

    if (ph < 6.5 || ph > 8.0) {
      flags.push({
        severity: 'warning',
        code: 'EXTREME_PH',
        title: 'Out-of-Range pH Value',
        detail: `Entered pH (${ph}) is outside the physiological 6.50–8.00 range. Confirm decimal placement.`
      });
    }

    // 2. Henderson–Hasselbalch & Standard vs Actual HCO3-
    const hhHco3 = round1(0.03 * pco2 * Math.pow(10, ph - 6.1));
    let actualHco3 = hco3Entered;
    let hco3Source = 'entered_actual';

    if (hco3Type === 'standard') {
      actualHco3 = hhHco3;
      hco3Source = 'converted_from_standard';
      flags.push({
        severity: 'warning',
        code: 'STANDARD_HCO3_CONVERTED',
        title: 'Standard HCO3− Converted to Actual HCO3− (Henderson–Hasselbalch)',
        detail: `Standard cHCO3−(P,st)${hco3Entered !== null ? ` (${hco3Entered} mmol/L)` : ''} is normalised to pCO2 40 mmHg and distorts Winter's formula & Anion Gap. Derived Actual HCO3− = 0.03 × ${pco2} × 10^(${ph} − 6.1) = ${actualHco3} mmol/L.`
      });
    } else if (hco3Entered === null) {
      actualHco3 = hhHco3;
      hco3Source = 'derived_missing';
      flags.push({
        severity: 'info',
        code: 'HCO3_DERIVED',
        title: 'Actual HCO3− Calculated Automatically',
        detail: `HCO3− was left blank. Calculated via Henderson–Hasselbalch: ${actualHco3} mmol/L.`
      });
    } else {
      const diff = round1(Math.abs(hco3Entered - hhHco3));
      if (diff > 3.0) {
        flags.push({
          severity: 'warning',
          code: 'HH_CONFLICT',
          title: 'Henderson–Hasselbalch Consistency Conflict',
          detail: `Entered Actual HCO3− (${hco3Entered} mmol/L) differs from pH/pCO2-derived HCO3− (${hhHco3} mmol/L) by ${diff} mmol/L (> 3.0 mmol/L). Verify transcription or check whether Standard cHCO3−(P,st) was entered by mistake.`
        });
      }
    }

    // 3. Pre-analytical Analyzer Footer Codes & Default FiO2 Trap
    if (inp.err0210) {
      flags.push({
        severity: 'warning',
        code: 'ERR_0210',
        title: 'Analyzer Flag 0210 — Sensor Calibration Error',
        detail: 'Zone 0/8 footer shows 0210 (sensor calibration failure, frequently on cLac). Flagged analyte is unreliable — do NOT escalate therapy on that number alone.'
      });
    }
    if (inp.err0476) {
      flags.push({
        severity: 'warning',
        code: 'ERR_0476',
        title: 'Analyzer Flag 0476 — Unstable Measurement',
        detail: 'Analyzer reported an unstable electrode reading (0476). Repeat on a calibrated blood gas analyzer before acting on flagged analytes.'
      });
    }
    if (inp.err0093) {
      flags.push({
        severity: 'warning',
        code: 'ERR_0093',
        title: 'Analyzer Flag 0093 — Above Reportable Range',
        detail: 'Value exceeded the analyzer reportable ceiling (e.g. cLac > 15 mmol/L). Cross-check against pH, SBE, and Anion Gap for sensor artifact.'
      });
    }
    if (inp.fhbfHigh) {
      flags.push({
        severity: 'info',
        code: 'FHBF_HIGH',
        title: 'FHbF > 80% — Neonatal Sample Confirmed',
        detail: 'Fetal haemoglobin left-shifts the O2–Hb dissociation curve (lower p50): high sO2 can occur at lower PaO2 and preterm infants remain vulnerable to hyperoxia (ROP).'
      });
    }

    // Default FiO2 21% Trap
    let defaultFio2Trap = false;
    if (sampleType === 'arterial' && po2 !== null && fio2 !== null && fio2 <= 21 && po2 > (altitude === 'highveld' ? 95 : 110)) {
      defaultFio2Trap = true;
      flags.push({
        severity: 'warning',
        code: 'DEFAULT_FIO2_TRAP',
        title: 'Default FiO2 21.0% Trap Detected',
        detail: `Arterial PaO2 of ${po2} mmHg is supraphysiologic for room air (21%) at ${altitude === 'highveld' ? 'Highveld 1 700 m (normal ~77 mmHg)' : 'Sea Level (normal ~100 mmHg)'}. This proves the patient is on supplemental O2 despite the machine default FO2(I) 21.0%.`
      });
    }

    // 4. Anion Gap, Albumin Correction, Delta Ratio & Stewart SID
    let measuredAG = null;
    let correctedAG = null;
    let effectiveAG = null;
    let sid = null;
    let deltaRatio = null;
    let deltaClass = null;

    if (na !== null && cl !== null && actualHco3 !== null) {
      measuredAG = round1(na - (cl + actualHco3));
      sid = round1(na - cl);
      if (albumin !== null) {
        correctedAG = round1(measuredAG + 0.25 * (40 - albumin));
        effectiveAG = correctedAG;
      } else {
        effectiveAG = measuredAG;
        flags.push({
          severity: 'info',
          code: 'MISSING_ALBUMIN',
          title: 'Serum Albumin Not Entered',
          detail: 'Measured Anion Gap is uncorrected. In hypoalbuminaemic, malnourished (SAM), septic, or preterm patients, every 10 g/L drop in albumin below 40 g/L lowers AG by 2.5 mmol/L and can mask a HAGMA.'
        });
      }
    } else {
      flags.push({
        severity: 'info',
        code: 'MISSING_ELECTROLYTES',
        title: 'Missing Na+ and/or Cl−',
        detail: 'Enter Na+ and Cl− to calculate Anion Gap, Delta Ratio, and Stewart Strong Ion Difference (SID).'
      });
    }

    if (fio2 === null) {
      flags.push({
        severity: 'info',
        code: 'MISSING_FIO2',
        title: 'FiO2 Not Entered',
        detail: 'P/F ratio and A–a gradient require FiO2 (%). Enter actual bedside FiO2 rather than machine default.'
      });
    }

    // Spurious Lactate Physiological Conflict Check
    let spuriousLactate = false;
    const highLacOrFlag = (lac !== null && lac > 4.0) || inp.err0093;
    if (highLacOrFlag && ph >= 7.35 && (effectiveAG === null || effectiveAG <= 12) && (sbe === null || sbe >= -3)) {
      spuriousLactate = true;
      flags.push({
        severity: 'critical',
        code: 'SPURIOUS_LACTATE',
        title: 'CONFLICT: Spurious Lactate Artifact Suspected',
        detail: `Elevated/out-of-range lactate${lac !== null ? ` (${lac} mmol/L)` : ''} conflicts with a non-acidaemic pH (${ph}), normal Anion Gap${effectiveAG !== null ? ` (${effectiveAG})` : ''}, and non-negative SBE${sbe !== null ? ` (${sbe})` : ''}. Check analyzer flags (0210/0093), assess clinical perfusion, and do NOT give blind fluid boluses.`
      });
    }

    // 5. Oxygenation & A-a Gradient
    let pfRatio = null;
    let aaGradient = null;
    let oxyStatus = '';
    const oxyAlerts = [];

    if (sampleType === 'venous') {
      oxyStatus = 'Venous sample (VBG): PaO2, P/F ratio, and A–a gradient do not reflect arterial oxygenation. Use pulse oximetry (SpO2) for oxygenation; venous pH (~0.03–0.05 lower) and PvCO2 (~5 mmHg higher) remain useful for acid–base & ventilation trends.';
    } else if (po2 !== null) {
      if (fio2 !== null && fio2 > 0) {
        pfRatio = Math.round(po2 / (fio2 / 100));
        if (!defaultFio2Trap) {
          const pao2Alv = (fio2 / 100) * (patm - 47) - (pco2 / 0.8);
          aaGradient = round1(pao2Alv - po2);
        }
      }
      if (patientType === 'preterm') {
        if ((so2 !== null && so2 > 95) || po2 > 80) {
          oxyAlerts.push(`PRETERM HYPEROXIA RISK: ${so2 !== null ? `sO2 ${so2}%` : ''}${so2 !== null && po2 > 80 ? ' / ' : ''}${po2 > 80 ? `PaO2 ${po2} mmHg` : ''} exceeds NDoH preterm target (SpO2 90–95%, PaO2 60–80 mmHg) — wean FiO2 to reduce ROP & BPD risk.`);
          actions.push('Wean supplemental FiO2 carefully in preterm neonate to keep SpO2 90–95% (PaO2 60–80 mmHg) per NDoH Neonatal STG.');
          stgLinks.add('19.2.2');
        } else if (po2 < 60) {
          oxyAlerts.push(`HYPOXAEMIA: Neonatal PaO2 ${po2} mmHg is below the 60–80 mmHg target.`);
          stgLinks.add('19.2.2');
        } else {
          oxyAlerts.push(`Neonatal PaO2 (${po2} mmHg) is within the 60–80 mmHg target range.`);
        }
      } else {
        if (po2 < (altitude === 'highveld' ? 60 : 80)) {
          oxyAlerts.push(`HYPOXAEMIA: Arterial PaO2 ${po2} mmHg is below expected ${altitude === 'highveld' ? 'Highveld (~77 mmHg; <60 = hypoxaemia)' : 'Sea-Level (~100 mmHg; <80 = hypoxaemia)'}.`);
        } else if (po2 > 110) {
          oxyAlerts.push(`HYPEROXAEMIA: Arterial PaO2 ${po2} mmHg is elevated — titrate down unnecessary O2.`);
          actions.push('Titrate/wean supplemental O2 to avoid hyperoxaemia and oxygen toxicity.');
        } else {
          oxyAlerts.push(`Arterial PaO2 (${po2} mmHg) is adequate for ${altitude === 'highveld' ? 'Highveld (1 700 m)' : 'Sea Level'}.`);
        }
      }
      oxyStatus = oxyAlerts.join(' ');
    } else {
      oxyStatus = 'PaO2 not entered — oxygenation indices skipped.';
    }

    // 6. Step 3: pH Status
    let phStatus = 'Normal pH (7.35–7.45)';
    let phCategory = 'normal';
    if (ph < 7.35) {
      phCategory = 'acidaemia';
      phStatus = ph < 7.10 ? `Severe Acidaemia (pH ${ph} < 7.10)` : ph < 7.25 ? `Moderate-to-Severe Acidaemia (pH ${ph})` : `Acidaemia (pH ${ph} < 7.35)`;
    } else if (ph > 7.45) {
      phCategory = 'alkalaemia';
      phStatus = `Alkalaemia (pH ${ph} > 7.45)`;
    }

    // 7. Step 4 & Step 5: Primary Disorder & Boston Compensation
    const hco3Low = actualHco3 < 22;
    const hco3High = actualHco3 > 26;
    const sbeLow = sbe !== null && sbe < -3;
    const sbeHigh = sbe !== null && sbe > 3;
    const co2High = pco2 > (targetCO2 + 5); // Highveld arterial > 40, Sea-level arterial > 45
    const co2Low = pco2 < (targetCO2 - 5);  // Highveld arterial < 30, Sea-level arterial < 35

    let primaryDisorder = '';
    let primaryType = 'none'; // 'met_acid' | 'met_alk' | 'resp_acid' | 'resp_alk' | 'mixed_normal_ph' | 'normal'
    let compensationSummary = '';
    let expectedRange = null;
    let secondaryDisorder = null;
    let redFlagFatigue = false;

    const metabolicAcidPresent = hco3Low || sbeLow;
    const metabolicAlkPresent = hco3High || sbeHigh;

    if (phCategory === 'acidaemia') {
      if (metabolicAcidPresent && !co2High) {
        primaryType = 'met_acid';
        primaryDisorder = 'Primary Metabolic Acidosis';
      } else if (co2High && !metabolicAcidPresent) {
        primaryType = 'resp_acid';
        primaryDisorder = 'Primary Respiratory Acidosis';
      } else if (metabolicAcidPresent && co2High) {
        primaryType = 'met_acid';
        primaryDisorder = 'Mixed Metabolic Acidosis + Respiratory Acidosis';
        secondaryDisorder = 'Superimposed Respiratory Acidosis';
      } else {
        primaryType = 'met_acid';
        primaryDisorder = 'Acidaemia (borderline mixed/early metabolic component)';
      }
    } else if (phCategory === 'alkalaemia') {
      if (metabolicAlkPresent && !co2Low) {
        primaryType = 'met_alk';
        primaryDisorder = 'Primary Metabolic Alkalosis';
      } else if (co2Low && !metabolicAlkPresent) {
        primaryType = 'resp_alk';
        primaryDisorder = 'Primary Respiratory Alkalosis';
      } else if (metabolicAlkPresent && co2Low) {
        primaryType = 'met_alk';
        primaryDisorder = 'Mixed Metabolic Alkalosis + Respiratory Alkalosis';
        secondaryDisorder = 'Superimposed Respiratory Alkalosis';
      } else {
        primaryType = 'met_alk';
        primaryDisorder = 'Alkalaemia (borderline component)';
      }
    } else {
      // Normal pH (7.35 - 7.45): Check for hidden mixed or fully compensated disorders!
      if (metabolicAcidPresent && co2Low) {
        primaryType = 'met_acid';
        primaryDisorder = 'Normal pH with Severe Underlying Metabolic Acidosis (evaluate compensation vs Primary Respiratory Alkalosis)';
      } else if (metabolicAlkPresent && (pco2 >= targetCO2)) {
        primaryType = 'met_alk';
        primaryDisorder = 'Compensated Metabolic Alkalosis (or mixed metabolic alkalosis + respiratory acidosis)';
      } else if (co2High && metabolicAlkPresent) {
        primaryType = 'resp_acid';
        primaryDisorder = 'Compensated Respiratory Acidosis vs Metabolic Alkalosis';
      } else if (metabolicAcidPresent || metabolicAlkPresent || co2High || co2Low) {
        primaryType = metabolicAcidPresent ? 'met_acid' : (metabolicAlkPresent ? 'met_alk' : (co2High ? 'resp_acid' : 'resp_alk'));
        primaryDisorder = 'Normal pH with Abnormal CO2/HCO3−/SBE — evaluate for compensated or mixed disorder';
      } else {
        primaryType = 'normal';
        primaryDisorder = 'Normal Acid–Base Balance';
      }
    }

    // Apply Boston Compensation Rules
    if (primaryType === 'met_acid') {
      const expMid = round1((1.5 * actualHco3) + 8);
      const expLow = round1(expMid - 2);
      const expHigh = round1(expMid + 2);
      expectedRange = { formula: "Winter's Formula: (1.5 × Actual HCO3−) + 8 ± 2", low: expLow, high: expHigh, mid: expMid, unit: 'mmHg' };
      const vbgBuffer = sampleType === 'venous' ? 5 : 0;

      if (pco2 < expLow) {
        secondaryDisorder = 'Primary Respiratory Alkalosis';
        compensationSummary = `Winter's expected PaCO2 = ${expLow}–${expHigh} mmHg (mid ${expMid}). Actual pCO2 (${pco2} mmHg) is LOWER than expected → MIXED DISORDER: superimposed Primary Respiratory Alkalosis (excessive hyperventilation; check sepsis, pneumonia, salicylates, pain/anxiety).`;
      } else if (pco2 > (expHigh + vbgBuffer)) {
        secondaryDisorder = 'Superimposed Respiratory Acidosis (Impending Respiratory Fatigue)';
        redFlagFatigue = true;
        compensationSummary = `RED FLAG: Winter's expected PaCO2 = ${expLow}–${expHigh} mmHg (mid ${expMid}). Actual pCO2 (${pco2} mmHg) is HIGHER than expected → MIXED DISORDER: Superimposed Respiratory Acidosis / failing respiratory compensation!`;
        actions.unshift('URGENT RED FLAG: Assess airway, breathing, work of breathing, NCPAP/ventilator circuit, and alert senior registrar/consultant for possible escalation/intubation.');
      } else {
        compensationSummary = `Winter's expected PaCO2 = ${expLow}–${expHigh} mmHg (mid ${expMid}). Actual ${sampleType === 'venous' ? 'venous ' : ''}pCO2 (${pco2} mmHg)${sampleType === 'venous' ? ' (allowing ~5 mmHg VBG offset)' : ''} matches expected range → Appropriate respiratory compensation.`;
      }
    } else if (primaryType === 'met_alk') {
      const expMid = round1((0.7 * actualHco3) + 20);
      const expLow = round1(expMid - 5);
      const expHigh = round1(expMid + 5);
      expectedRange = { formula: 'Metabolic Alkalosis: (0.7 × Actual HCO3−) + 20 ± 5', low: expLow, high: expHigh, mid: expMid, unit: 'mmHg' };
      if (pco2 < expLow) {
        secondaryDisorder = 'Superimposed Respiratory Alkalosis';
        compensationSummary = `Expected PaCO2 = ${expLow}–${expHigh} mmHg. Actual pCO2 (${pco2} mmHg) is LOWER → superimposed Respiratory Alkalosis.`;
      } else if (pco2 > expHigh) {
        secondaryDisorder = 'Superimposed Respiratory Acidosis';
        compensationSummary = `Expected PaCO2 = ${expLow}–${expHigh} mmHg. Actual pCO2 (${pco2} mmHg) is HIGHER → superimposed Respiratory Acidosis (hypoventilation).`;
      } else {
        compensationSummary = `Expected PaCO2 = ${expLow}–${expHigh} mmHg (mid ${expMid}). Actual pCO2 (${pco2} mmHg) is inside range → Appropriately Compensated Metabolic Alkalosis.`;
      }
    } else if (primaryType === 'resp_acid') {
      const dCO2 = Math.max(0, pco2 - targetCO2);
      const acuteHco3 = round1(24 + 1 * (dCO2 / 10));
      const chronLow = round1(24 + 3.5 * (dCO2 / 10));
      const chronHigh = round1(24 + 4.0 * (dCO2 / 10));
      expectedRange = { formula: `Acute: +1 mmol/L HCO3− per 10 mmHg CO2 rise (~${acuteHco3}); Chronic: +3.5–4 (~${chronLow}–${chronHigh})`, low: acuteHco3, high: chronHigh, unit: 'mmol/L' };
      compensationSummary = `Using baseline CO2 ${targetCO2} mmHg (${altitude === 'highveld' ? 'Highveld' : 'Sea Level'}), expected HCO3− is ~${acuteHco3} mmol/L (Acute) or ${chronLow}–${chronHigh} mmol/L (Chronic). Actual HCO3− is ${actualHco3} mmol/L.`;
    } else if (primaryType === 'resp_alk') {
      const dCO2 = Math.max(0, targetCO2 - pco2);
      const acuteHco3 = round1(24 - 2 * (dCO2 / 10));
      const chronLow = round1(24 - 5 * (dCO2 / 10));
      const chronHigh = round1(24 - 4 * (dCO2 / 10));
      expectedRange = { formula: `Acute: −2 mmol/L HCO3− per 10 mmHg CO2 drop (~${acuteHco3}); Chronic: −4 to −5 (~${chronLow}–${chronHigh})`, low: chronLow, high: acuteHco3, unit: 'mmol/L' };
      compensationSummary = `Using baseline CO2 ${targetCO2} mmHg (${altitude === 'highveld' ? 'Highveld' : 'Sea Level'}), expected HCO3− is ~${acuteHco3} mmol/L (Acute) or ${chronLow}–${chronHigh} mmol/L (Chronic). Actual HCO3− is ${actualHco3} mmol/L.`;
    } else {
      compensationSummary = 'No primary acid–base disturbance requiring compensation calculation.';
    }

    // 8. Step 6: Gap & Stewart SID Classification + Delta Ratio
    let metabolicClass = '';
    if (effectiveAG !== null) {
      if (effectiveAG > 12) {
        metabolicClass = 'High Anion Gap Metabolic Acidosis (HAGMA)';
        if (actualHco3 < 24) {
          deltaRatio = round2((effectiveAG - 12) / (24 - actualHco3));
          if (deltaRatio < 0.4) deltaClass = 'Pure NAGMA (or minimal AG component)';
          else if (deltaRatio < 0.8) deltaClass = 'Mixed HAGMA + NAGMA (e.g., DKA + saline resuscitation or diarrhoea)';
          else if (deltaRatio <= 2.0) deltaClass = 'Pure HAGMA (e.g., DKA, lactic acidosis, uraemia, toxins)';
          else deltaClass = 'HAGMA + Concurrent Metabolic Alkalosis (or pre-existing elevated HCO3−)';
        }
      } else if (primaryType === 'met_acid' || sbeLow || hco3Low) {
        if (sid !== null && sid < 32) {
          metabolicClass = 'Hyperchloraemic Normal Anion Gap Metabolic Acidosis (NAGMA)';
        } else {
          metabolicClass = 'Normal Anion Gap Metabolic Acidosis (NAGMA)';
        }
      } else {
        metabolicClass = `Normal Anion Gap (${effectiveAG} mmol/L)`;
      }
    }

    // 9. Step 7: Electrolytes, Hb, Glucose, Bilirubin & NDoH Actions
    const clinicalNotes = [];
    if (k !== null) {
      if (k > 5.5) {
        clinicalNotes.push(`HYPERKALAEMIA (K+ ${k} mmol/L): Perform ECG immediately; stabilise myocardium (Calcium Gluconate) & shift K+ per NDoH STG.`);
        actions.push(`Manage Hyperkalaemia (K+ ${k} mmol/L) urgently with ECG monitoring (STG Sec 7.9).`);
        stgLinks.add('7.9');
      } else if (k < 3.5) {
        clinicalNotes.push(`HYPOKALAEMIA (K+ ${k} mmol/L): Replace KCl carefully (and check Mg2+).`);
        actions.push(`Replace potassium (K+ ${k} mmol/L); check urine output before IV KCl (STG Sec 7.10).`);
        stgLinks.add('7.10');
      } else if (ph < 7.30 && k < 4.0) {
        clinicalNotes.push(`MASKED TOTAL-BODY K+ DEPLETION: K+ ${k} mmol/L at pH ${ph} will fall further as acidaemia resolves (H+/K+ transcellular shift). Monitor closely and replace KCl early once urine output is confirmed.`);
        actions.push(`Anticipate K+ drop (currently ${k} mmol/L at pH ${ph}) as acidosis corrects — include KCl in maintenance/DKA fluids unless anuric.`);
      } else {
        clinicalNotes.push(`Potassium (K+ ${k} mmol/L) is within normal limits.`);
      }
    }

    if (hb !== null) {
      if (hb < 4.0) {
        clinicalNotes.push(`SEVERE ANAEMIA (Hb ${hb} g/dL): Below both general (<7 g/dL) and SAM (<4 g/dL) NDoH transfusion triggers.`);
        actions.push(`Transfuse packed red cells per NDoH STG (Ch. 3 / Sec 2.4.1 SAM: 5 mL/kg over 3h + furosemide 1 mg/kg IV).`);
        stgLinks.add('2.4.1');
      } else if (hb < 7.0) {
        clinicalNotes.push(`ANAEMIA BELOW NDoH TRANSFUSION TRIGGER (Hb ${hb} g/dL < 7 g/dL): Evaluate for PRC transfusion per NDoH STG Ch. 3 / Sec 3.2 (note SAM Sec 2.4.1 threshold is <4 g/dL unless respiratory distress).`);
        stgLinks.add('3.2');
        actions.push(`Hb ${hb} g/dL is below general NDoH transfusion trigger (<7 g/dL) — assess clinical stability & SAM status.`);
      } else if (hb < 10.0) {
        clinicalNotes.push(`MODERATE ANAEMIA (Hb ${hb} g/dL): Above NDoH <7 g/dL transfusion trigger — do NOT transfuse if haemodynamically stable; investigate (FBC, retics, iron studies).`);
      } else {
        clinicalNotes.push(`Haemoglobin (Hb ${hb} g/dL) is acceptable.`);
      }
    }

    if (glu !== null) {
      const hypoCut = patientType === 'paediatric' ? 3.0 : 2.6;
      if (glu < hypoCut) {
        clinicalNotes.push(`HYPOGLYCAEMIA (Glucose ${glu} mmol/L < ${hypoCut}): Treat immediately with 10% Dextrose 2 mL/kg IV per NDoH STG.`);
        actions.push(`Treat hypoglycaemia (${glu} mmol/L) immediately with 10% Dextrose 2 mL/kg IV.`);
        stgLinks.add(patientType === 'paediatric' ? '7.6' : '19.7.2');
      } else if (glu > 11.1) {
        clinicalNotes.push(`HYPERGLYCAEMIA (Glucose ${glu} mmol/L): Check blood/urine ketones immediately — if ketotic with HAGMA, follow NDoH STG 7.5.2.2 Paediatric DKA protocol.`);
        actions.push('Check ketones; if DKA confirmed, initiate NDoH STG 7.5.2.2 fluid & low-dose insulin protocol (avoid routine NaHCO3 — cerebral oedema risk).');
        stgLinks.add('7.5.2.2');
      } else {
        clinicalNotes.push(`Glucose (${glu} mmol/L) is within acceptable ward range.`);
      }
    }

    if (bil !== null && (patientType === 'preterm' || patientType === 'term' || inp.fhbfHigh)) {
      clinicalNotes.push(`Neonatal Bilirubin (${bil} µmol/L): Plot on NDoH hour-specific gestational-age phototherapy/exchange chart (STG Sec 19.2.1).`);
      stgLinks.add('19.2.1');
    }

    if (ca !== null && ca < 1.1) {
      clinicalNotes.push(`HYPOCALCAEMIA (Ionised Ca2+ ${ca} mmol/L < 1.1): Check Mg2+ and replace cautiously if symptomatic.`);
      if (patientType !== 'paediatric' || inp.fhbfHigh) stgLinks.add('19.7.1');
    }

    if (sid !== null && sid < 32 && (primaryType === 'met_acid' || sbeLow)) {
      actions.push('Hyperchloraemic NAGMA (SID < 32 mmol/L): Audit 0.9% NaCl boluses/flushes; prefer Modified Ringer\'s Lactate where indicated. NEONATAL SAFETY: avoid calcium-containing fluids (RL) within 48 hours of IV ceftriaxone in neonates ≤ 28 days.');
      stgLinks.add('2.2.4');
    }

    if (ph < 7.10) {
      actions.push('Sodium Bicarbonate Caution (NDoH): Reserved only for pH < 7.10, hyperkalaemia, or HCO3−-wasting states AND ONLY if ventilation is adequate to clear generated CO2.');
    }

    if (spuriousLactate) {
      actions.unshift('Do NOT give blind fluid boluses for a physiologically conflicting/flagged lactate — inspect perfusion and repeat on a calibrated analyzer.');
    }

    if (!actions.length) {
      actions.push('Correlate blood gas findings with bedside clinical perfusion, work of breathing, and serial trends.');
    }

    // Build Headline Summary
    let summaryParts = [];
    if (primaryType === 'normal') {
      summaryParts.push('Normal Acid–Base Balance');
    } else if (primaryType === 'met_acid') {
      summaryParts.push(metabolicClass || 'Metabolic Acidosis');
      if (secondaryDisorder) summaryParts.push(`+ ${secondaryDisorder}`);
      else summaryParts.push('(Appropriately Compensated)');
    } else if (primaryType === 'met_alk') {
      summaryParts.push(secondaryDisorder ? `Metabolic Alkalosis + ${secondaryDisorder}` : 'Compensated Metabolic Alkalosis');
    } else {
      summaryParts.push(primaryDisorder);
    }

    if (defaultFio2Trap || (po2 !== null && po2 > 110 && sampleType === 'arterial')) {
      summaryParts.push('+ Hyperoxaemia');
    }
    if (patientType === 'preterm' && ((so2 !== null && so2 > 95) || (po2 !== null && po2 > 80))) {
      summaryParts.push('+ Preterm Hyperoxia Risk');
    }
    if (spuriousLactate) {
      summaryParts.push('+ Spurious Lactate Artifact');
    }

    const summaryDiagnosis = summaryParts.join(' ');
    const severityBadge = redFlagFatigue || ph < 7.20 || spuriousLactate
      ? 'critical'
      : (flags.some(f => f.severity === 'warning') || ph < 7.35 || ph > 7.45 ? 'warning' : 'normal');

    const steps = [
      {
        step: 1,
        title: 'Pre-Analytical Audit & Altitude Baseline',
        status: flags.some(f => f.severity === 'critical' || f.severity === 'warning') ? 'alert' : 'ok',
        summary: `${sampleType === 'arterial' ? 'Arterial (ABG)' : 'Venous (VBG)'} • ${altitude === 'highveld' ? 'Highveld 1 700 m (Patm 622 mmHg, norm PaO2 ~77, PaCO2 ~35)' : 'Sea Level (Patm 760 mmHg, norm PaO2 ~100, PaCO2 ~40)'} • Actual HCO3− = ${actualHco3} mmol/L (${hco3Source === 'converted_from_standard' ? 'converted from Standard via Henderson–Hasselbalch' : hco3Source === 'derived_missing' ? 'derived via Henderson–Hasselbalch' : 'entered directly'}).`
      },
      {
        step: 2,
        title: 'Oxygenation & Ventilation Check',
        status: (oxyAlerts.some(a => a.includes('HYPOX') || a.includes('HYPEROX')) || redFlagFatigue) ? 'alert' : 'ok',
        summary: `${oxyStatus}${pfRatio !== null ? ` | P/F ratio ≈ ${pfRatio} mmHg${defaultFio2Trap ? ' (invalid — FiO2 21% is a default trap)' : ''}` : ''}${aaGradient !== null ? ` | A–a gradient ≈ ${aaGradient} mmHg (normal < 15)` : ''}.`
      },
      {
        step: 3,
        title: 'Acid–Base Status (pH)',
        status: phCategory === 'normal' ? ((metabolicAcidPresent || metabolicAlkPresent || co2High || co2Low) ? 'warn' : 'ok') : 'alert',
        summary: `${phStatus}.${phCategory === 'normal' && (metabolicAcidPresent || metabolicAlkPresent || co2High || co2Low) ? ' Normal pH does NOT rule out severe dual/mixed pathology — inspect pCO2, HCO3−, and SBE!' : ''}`
      },
      {
        step: 4,
        title: 'Primary Disorder (Boston + Copenhagen SBE)',
        status: primaryType === 'normal' ? 'ok' : 'warn',
        summary: `${primaryDisorder}. Key drivers: pCO2 ${pco2} mmHg (${pco2Kpa} kPa; baseline ~${targetCO2} mmHg / ${round2(targetCO2 / KPA_TO_MMHG)} kPa), Actual HCO3− ${actualHco3} mmol/L (normal 22–26)${sbe !== null ? `, SBE ${sbe > 0 ? '+' : ''}${sbe} mmol/L (normal −3 to +3)` : ''}.`
      },
      {
        step: 5,
        title: 'Expected Compensation & Mixed Disorder Check',
        status: redFlagFatigue ? 'alert' : (secondaryDisorder ? 'warn' : 'ok'),
        summary: compensationSummary
      },
      {
        step: 6,
        title: 'Anion Gap, Albumin Correction, Delta Ratio & Stewart SID',
        status: (effectiveAG !== null && effectiveAG > 12) || (sid !== null && sid < 32) ? 'warn' : 'ok',
        summary: effectiveAG !== null
          ? `Measured AG = ${measuredAG} mmol/L${correctedAG !== null ? ` → Albumin-Corrected AG = ${correctedAG} mmol/L (Alb ${albumin} g/L)` : ' (uncorrected; albumin blank)'}. Classification: ${metabolicClass}.${deltaRatio !== null ? ` Delta Ratio = ${deltaRatio} (${deltaClass}).` : ''} Stewart SID (Na+ − Cl−) = ${sid} mmol/L (normal 35–38; <32 = hyperchloraemic NAGMA).`
          : 'Enter Na+ and Cl− to compute Anion Gap, Delta Ratio, and Stewart SID.'
      },
      {
        step: 7,
        title: 'Electrolytes, Haemoglobin, Glucose & NDoH Safety',
        status: clinicalNotes.some(n => /HYPERKALAEMIA|HYPOKALAEMIA|MASKED|HYPOGLYCAEMIA|SEVERE|BELOW/.test(n)) ? 'alert' : 'ok',
        summary: clinicalNotes.length ? clinicalNotes.join(' ') : 'Enter K+, Hb, Glucose, and Bilirubin (if neonatal) for integrated NDoH bedside checks.'
      }
    ];

    return {
      valid: true,
      flags,
      metrics: {
        patm, normPaO2, normPaCO2, targetCO2,
        gasUnit, pco2MmHg: pco2, pco2Kpa, po2MmHg: po2, po2Kpa, actualHco3, hhHco3, hco3Source,
        measuredAG, correctedAG, effectiveAG,
        sid, deltaRatio, deltaClass,
        pfRatio, aaGradient,
        expectedRange,
        spuriousLactate,
        defaultFio2Trap,
        redFlagFatigue
      },
      steps,
      summaryDiagnosis,
      severityBadge,
      actions,
      stgLinks: Array.from(stgLinks)
    };
  }

  // ==========================================================================
  // UI STATE
  // ==========================================================================
  const state = {
    tab: 'analyser', // analyser | cases | visual | reference | selftest | links
    form: null,
    revealedCases: {},
    activeFlowNode: 'step0',
    activeZone: 0,
    selfTestMode: 'mcq', // mcq | flashcards | drills
    cardIdx: 0,
    cardFlipped: false,
    revealedDrills: {},
    progress: loadProgress()
  };

  function getDefaultForm() {
    const D = window.HUB_BLOOD_GAS;
    if (D && D.practiceCases && D.practiceCases[0]) {
      return Object.assign({}, D.practiceCases[0].values);
    }
    return {
      sampleType: 'arterial', altitude: 'highveld', patientType: 'paediatric',
      fio2: 21, ph: 7.388, pco2: 18.4, po2: 140, hco3: 15.1, hco3Type: 'standard',
      sbe: -13.9, na: 135, cl: 115, k: 4.3, albumin: '', lac: 1.3, glu: 8.5,
      hb: 10.4, so2: 98.6, bil: '', ca: 1.24,
      err0210: false, err0476: false, err0093: false, fhbfHigh: false
    };
  }

  function ensureForm() {
    if (!state.form) state.form = getDefaultForm();
    return state.form;
  }

  function rerender() {
    const el = document.getElementById('bgModuleRoot');
    if (el) {
      el.innerHTML = renderInner();
      if (window.lucide) window.lucide.createIcons();
    } else if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  function openStgBySectionNum(secNum) {
    if (!window.STG_MODULE) return;
    if (!window.HUB_STG_EML) {
      if (typeof window.loadDataScript === 'function') {
        const v = (window.HUB_CONFIG && window.HUB_CONFIG.version) || '21.1';
        window.loadDataScript(`./assets/data/hub-stg-eml.js?v=${v}`).then(() => openStgBySectionNum(secNum)).catch(() => {});
      }
      return;
    }
    const secs = window.HUB_STG_EML.sections || [];
    const match = secs.find(s => String(s.sectionNum) === String(secNum)) ||
      secs.find(s => String(s.sectionNum || '').startsWith(String(secNum)));
    if (match && typeof window.STG_MODULE.openDrawer === 'function') {
      window.STG_MODULE.openDrawer('section', match.id);
    } else if (window.HUB && typeof window.HUB.navigate === 'function') {
      window.HUB.navigate('stg-eml');
    }
  }

  // ==========================================================================
  // TAB 1: INTERACTIVE ABG / VBG ANALYSER
  // ==========================================================================
  function renderAnalyserTab() {
    const D = window.HUB_BLOOD_GAS || {};
    const f = ensureForm();
    const res = analyzeBloodGas(f);

    const badgeStyles = {
      critical: 'bg-rose-50 border-rose-300 text-rose-900',
      warning: 'bg-amber-50 border-amber-300 text-amber-900',
      normal: 'bg-emerald-50 border-emerald-300 text-emerald-900',
      incomplete: 'bg-slate-50 border-slate-200 text-slate-700'
    };

    const flagStyles = {
      critical: 'bg-rose-50 border-rose-300 text-rose-900',
      warning: 'bg-amber-50 border-amber-300 text-amber-900',
      info: 'bg-sky-50 border-sky-200 text-sky-900'
    };

    return `
      <div class="space-y-5">
        <!-- Quick Ward Presets -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-extrabold uppercase tracking-wide text-slate-500">Load Worked SA Ward Presets (from Your Guide)</span>
            <button type="button" onclick="BLOOD_GAS_MODULE.clearForm()" class="px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-semibold text-slate-600 hover:bg-slate-50">Clear All Fields</button>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${(D.practiceCases || []).map((c, idx) => `
              <button type="button" onclick="BLOOD_GAS_MODULE.loadPreset('${esc(c.id)}')" class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${idx === 3 ? 'bg-rose-50 border-rose-200 text-rose-800 hover:bg-rose-100' : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-teal-50 hover:border-teal-300'}">
                ${idx === 0 ? 'Sample 1: Mixed NAGMA + Resp Alk' : idx === 1 ? 'Sample 2: Met Alk + Spurious Lac' : idx === 2 ? 'Sample 3: Neonate NCPAP' : idx === 3 ? 'Sample 4: RED FLAG Fatigue' : 'Case 5: Paediatric DKA'}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <!-- Input Panel -->
          <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 class="text-sm font-extrabold text-slate-900">1. Enter Blood Gas Printout Values</h3>
              <span class="text-[11px] font-semibold text-teal-700">Live 7-Step Engine</span>
            </div>

            <!-- Context Row -->
            <div class="grid grid-cols-3 gap-2 text-xs">
              <label class="block">
                <span class="font-bold text-slate-600 block mb-1">Sample</span>
                <select onchange="BLOOD_GAS_MODULE.setField('sampleType', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white">
                  <option value="arterial" ${f.sampleType === 'arterial' ? 'selected' : ''}>Arterial (ABG)</option>
                  <option value="venous" ${f.sampleType === 'venous' ? 'selected' : ''}>Venous (VBG)</option>
                </select>
              </label>
              <label class="block">
                <span class="font-bold text-slate-600 block mb-1">Altitude</span>
                <select onchange="BLOOD_GAS_MODULE.setField('altitude', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white">
                  <option value="highveld" ${f.altitude === 'highveld' ? 'selected' : ''}>Highveld (1 700 m)</option>
                  <option value="sealevel" ${f.altitude === 'sealevel' ? 'selected' : ''}>Sea Level (CT/DBN)</option>
                </select>
              </label>
              <label class="block">
                <span class="font-bold text-slate-600 block mb-1">Patient</span>
                <select onchange="BLOOD_GAS_MODULE.setField('patientType', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white">
                  <option value="paediatric" ${f.patientType === 'paediatric' ? 'selected' : ''}>Paediatric</option>
                  <option value="preterm" ${f.patientType === 'preterm' ? 'selected' : ''}>Preterm Neonate</option>
                  <option value="term" ${f.patientType === 'term' ? 'selected' : ''}>Term Neonate</option>
                </select>
              </label>
            </div>

            <!-- Acid-Base & Gases -->
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div class="text-[11px] font-extrabold uppercase text-teal-800">Acid–Base &amp; Blood Gases</div>
                <div class="inline-flex items-center rounded-lg border border-slate-300 bg-slate-100 p-0.5 text-[10px] font-extrabold" role="group" aria-label="Blood gas pressure unit">
                  <button type="button" onclick="BLOOD_GAS_MODULE.setGasUnit('mmHg')" class="px-2 py-0.5 rounded-md transition ${(f.gasUnit || 'mmHg') === 'mmHg' ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}">mmHg</button>
                  <button type="button" onclick="BLOOD_GAS_MODULE.setGasUnit('kPa')" class="px-2 py-0.5 rounded-md transition ${f.gasUnit === 'kPa' ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}">kPa (ABL SI)</button>
                </div>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                ${numField('ph', 'pH', f.ph, '0.001', '7.35–7.45')}
                ${numField('pco2', `pCO2 (${f.gasUnit === 'kPa' ? 'kPa' : 'mmHg'})${res.metrics && res.metrics.pco2MmHg != null ? ` • ${f.gasUnit === 'kPa' ? res.metrics.pco2MmHg + ' mmHg' : res.metrics.pco2Kpa + ' kPa'}` : ''}`, f.pco2, f.gasUnit === 'kPa' ? '0.01' : '0.1', f.gasUnit === 'kPa' ? (f.altitude === 'highveld' ? '~4.7' : '~5.3') : (f.altitude === 'highveld' ? '~35' : '~40'))}
                ${numField('po2', `pO2 (${f.gasUnit === 'kPa' ? 'kPa' : 'mmHg'})${res.metrics && res.metrics.po2MmHg != null ? ` • ${f.gasUnit === 'kPa' ? res.metrics.po2MmHg + ' mmHg' : res.metrics.po2Kpa + ' kPa'}` : ''}`, f.po2, f.gasUnit === 'kPa' ? '0.01' : '0.1', f.gasUnit === 'kPa' ? (f.altitude === 'highveld' ? '~10.3' : '~13.3') : (f.altitude === 'highveld' ? '~77' : '~100'))}
                ${numField('hco3', 'HCO3− (mmol/L)', f.hco3, '0.1', '22–26')}
                <label class="block">
                  <span class="font-bold text-slate-600 block mb-1">HCO3− Type</span>
                  <select onchange="BLOOD_GAS_MODULE.setField('hco3Type', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white">
                    <option value="actual" ${f.hco3Type === 'actual' ? 'selected' : ''}>Actual cHCO3−(P)</option>
                    <option value="standard" ${f.hco3Type === 'standard' ? 'selected' : ''}>Standard (P,st)</option>
                  </select>
                </label>
                ${numField('sbe', 'SBE (mmol/L)', f.sbe, '0.1', '−3 to +3')}
                ${numField('fio2', 'FiO2 (%)', f.fio2, '1', '21–100')}
                ${numField('so2', 'sO2 (%)', f.so2, '0.1', '90–98')}
              </div>
            </div>

            <!-- Electrolytes & Metabolites -->
            <div>
              <div class="text-[11px] font-extrabold uppercase text-indigo-800 mb-1.5">Electrolytes, Albumin &amp; Bedside Labs</div>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                ${numField('na', 'Na+ (mmol/L)', f.na, '0.1', '135–145')}
                ${numField('cl', 'Cl− (mmol/L)', f.cl, '0.1', '98–106')}
                ${numField('k', 'K+ (mmol/L)', f.k, '0.1', '3.5–5.0')}
                ${numField('albumin', 'Albumin (g/L)', f.albumin, '1', '40 norm')}
                ${numField('lac', 'Lactate (mmol/L)', f.lac, '0.1', '<2.0')}
                ${numField('glu', 'Glucose (mmol/L)', f.glu, '0.1', '3.5–7.8')}
                ${numField('hb', 'Hb (g/dL)', f.hb, '0.1', '>10')}
                ${numField('bil', 'Bilirubin (µmol/L)', f.bil, '1', 'Neonate')}
                ${numField('ca', 'Ionised Ca2+', f.ca, '0.01', '1.15–1.30')}
              </div>
            </div>

            <!-- Analyzer Footer Flags -->
            <div class="bg-slate-50 rounded-xl border border-slate-200 p-3 space-y-2">
              <div class="text-[11px] font-extrabold uppercase text-slate-600">Zone 0 / 8 Printout Footer Flags</div>
              <div class="grid grid-cols-2 gap-2 text-xs">
                ${checkField('err0210', '0210 (Calib error)', f.err0210)}
                ${checkField('err0476', '0476 (Unstable)', f.err0476)}
                ${checkField('err0093', '0093 (>Reportable)', f.err0093)}
                ${checkField('fhbfHigh', 'FHbF > 80% (Neonate)', f.fhbfHigh)}
              </div>
            </div>
          </div>

          <!-- Output Panel -->
          <div class="lg:col-span-7 space-y-4">
            <!-- Headline Diagnosis Card -->
            <div class="rounded-2xl border p-5 shadow-sm ${badgeStyles[res.severityBadge]}">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span class="text-[11px] font-extrabold uppercase tracking-wide">Structured Interpretation Summary</span>
                ${res.valid ? `<span class="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-white/75 border border-black/10">Actual HCO3− ${res.metrics.actualHco3} • ${res.metrics.effectiveAG !== null ? `AG ${res.metrics.effectiveAG}` : 'AG —'} • ${res.metrics.sid !== null ? `SID ${res.metrics.sid}` : 'SID —'}</span>` : ''}
              </div>
              <div class="text-base font-extrabold leading-snug">${esc(res.summaryDiagnosis)}</div>
            </div>

            <!-- Missing & Conflicting Data Flags -->
            ${res.flags.length ? `
              <div class="space-y-2">
                <div class="text-xs font-extrabold uppercase tracking-wide text-slate-600">Missing / Conflicting Data &amp; Pre-Analytical Alerts (${res.flags.length})</div>
                ${res.flags.map(fl => `
                  <div class="rounded-xl border p-3 text-xs ${flagStyles[fl.severity] || flagStyles.info}">
                    <div class="font-extrabold">${esc(fl.title)}</div>
                    <div class="mt-0.5 leading-relaxed opacity-90">${esc(fl.detail)}</div>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <!-- 7-Step Guided Breakdown -->
            ${res.steps.length ? `
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h3 class="text-sm font-extrabold text-slate-900">Step-by-Step Guided Interpretation (7-Step SA Tertiary Protocol)</h3>
                <div class="space-y-2.5">
                  ${res.steps.map(st => {
                    const dot = st.status === 'alert' ? 'bg-rose-600 text-white' : st.status === 'warn' ? 'bg-amber-500 text-white' : 'bg-teal-700 text-white';
                    return `
                      <div class="flex gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <div class="w-6 h-6 rounded-full ${dot} text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">${st.step}</div>
                        <div class="min-w-0">
                          <div class="text-xs font-extrabold text-slate-900">${esc(st.title)}</div>
                          <div class="text-xs text-slate-700 mt-0.5 leading-relaxed">${esc(st.summary)}</div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            ` : ''}

            ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox && res.metrics ? window.HUB_CALC.calcWorkingBox('bg-full-work', [
              `Altitude Barometric Pressure: Patm = ${res.metrics.patm} mmHg (expected PaCO2 ~${res.metrics.normPaCO2} mmHg, PaO2 ~${res.metrics.normPaO2} mmHg)`,
              `Gas values: pCO2 = ${res.metrics.pco2MmHg != null ? res.metrics.pco2MmHg.toFixed(1) + ' mmHg (' + (res.metrics.pco2Kpa != null ? res.metrics.pco2Kpa.toFixed(2) : '—') + ' kPa)' : '—'} • pO2 = ${res.metrics.po2MmHg != null ? res.metrics.po2MmHg.toFixed(1) + ' mmHg' : '—'} • HCO3 = ${res.metrics.actualHco3 != null ? res.metrics.actualHco3.toFixed(1) + ' mmol/L' : '—'}`,
              res.metrics.measuredAG != null ? `Anion Gap: measured ${res.metrics.measuredAG.toFixed(1)} mmol/L${res.metrics.correctedAG != null ? ', albumin-corrected ' + res.metrics.correctedAG.toFixed(1) + ' mmol/L' : ''}` : null,
              res.metrics.deltaRatio != null ? `Delta-Delta Ratio: ${res.metrics.deltaRatio.toFixed(2)} (${res.metrics.deltaClass || '—'})` : null,
              res.metrics.pfRatio != null ? `P/F Ratio: ${res.metrics.pfRatio.toFixed(0)} mmHg${res.metrics.aaGradient != null ? ' • A-a gradient: ' + res.metrics.aaGradient.toFixed(1) + ' mmHg' : ''}` : null
            ].filter(Boolean)) : ''}
            ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA STG/EML Jul 2026 • CHBAH PICU Highveld Protocol • APLS 7e') : ''}

            <!-- NDoH Actions & Linked STG Sections -->
            ${res.actions.length ? `
              <div class="bg-teal-50/70 rounded-2xl border border-teal-200 p-4 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-extrabold uppercase text-teal-900">Bedside Clinical Actions (NDoH Paediatric STG Aligned)</span>
                  <div class="flex flex-wrap gap-1.5">
                    ${res.stgLinks.map(sec => `
                      <button type="button" onclick="BLOOD_GAS_MODULE.openStgSection('${esc(sec)}')" class="px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-bold">Open STG Sec ${esc(sec)} →</button>
                    `).join('')}
                  </div>
                </div>
                <ul class="list-disc pl-5 text-xs text-teal-950 space-y-1">
                  ${res.actions.map(a => `<li>${esc(a)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  function numField(key, label, val, step, placeholder) {
    return `
      <label class="block">
        <span class="font-bold text-slate-600 block mb-1 truncate">${esc(label)}</span>
        <input type="text" inputmode="decimal" step="${step}" value="${val === '' || val === null || val === undefined ? '' : esc(val)}" placeholder="${esc(placeholder)}"
          onchange="BLOOD_GAS_MODULE.setField('${key}', this.value)"
          class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-xs focus:outline-none focus:border-teal-600" />
      </label>
    `;
  }

  function checkField(key, label, checked) {
    return `
      <label class="flex items-center gap-2 cursor-pointer select-none">
        <input type="checkbox" ${checked ? 'checked' : ''} onchange="BLOOD_GAS_MODULE.setField('${key}', this.checked)" class="rounded border-slate-300 text-teal-700" />
        <span class="font-semibold text-slate-700">${esc(label)}</span>
      </label>
    `;
  }

  // ==========================================================================
  // TAB 2: PRACTICE CASES (5 WORKED SA WARD SCENARIOS)
  // ==========================================================================
  function renderCasesTab() {
    const cases = (window.HUB_BLOOD_GAS && window.HUB_BLOOD_GAS.practiceCases) || [];
    return `
      <div class="space-y-4">
      <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm text-xs space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-extrabold text-slate-900">Electrolyte &amp; Unit Safety Strip (SI Units: mmol/L • µmol/L • kPa/mmHg)</span>
          ${window.PATIENT_CTX ? window.PATIENT_CTX.auditBadge('SA STG 5th Ed • Highveld Norms', 'Dec 2026') : ''}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[11px]">
          <div class="p-2.5 rounded-xl bg-teal-50 border border-teal-200"><strong>Albumin-Corrected Ca²⁺:</strong> <span class="font-mono">Corr Ca = Ca + 0.02 × (40 − Albumin)</span>. Refractory hypocalcaemia / hypokalaemia? Check &amp; replace <strong>Mg²⁺</strong> (MgSO₄ 50% 0.1–0.2 mL/kg = 50–100 mg/kg IV).</div>
          <div class="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200"><strong>Mixed Acid-Base (Winter &amp; Δ/Δ):</strong> Highveld baseline PaCO₂ ~35 mmHg. <span class="font-mono">Winter: 1.5 × HCO₃⁻ + 8 ± 2</span>. <span class="font-mono">Δ/Δ = (AG−12)/(24−HCO₃⁻)</span>: &lt;0.8 HAGMA+NAGMA, &gt;2.0 HAGMA+Met Alk.</div>
          <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><strong>SI Conversion Guard:</strong> Glucose 1 mmol/L = 18 mg/dL • Bilirubin 17.1 µmol/L = 1 mg/dL • Creatinine 88.4 µmol/L = 1 mg/dL • 1 kPa = 7.5 mmHg.</div>
        </div>
      </div>
    
        <div class="bg-slate-900 text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-sm font-extrabold">Worked South African Ward Printout Audits &amp; Applied Cases (${cases.length})</h3>
            <p class="text-xs text-slate-300">Work through each printout systematically, then reveal the full 7-step answer or click “Load in Analyser” to experiment with values.</p>
          </div>
        </div>

        ${cases.map(c => {
          const isOpen = !!state.revealedCases[c.id];
          const v = c.values || {};
          return `
            <div class="bg-white rounded-2xl border ${c.badge.includes('RED FLAG') ? 'border-rose-300' : 'border-slate-200'} p-5 shadow-sm space-y-3">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span class="inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${c.badge.includes('RED FLAG') ? 'bg-rose-100 text-rose-800' : 'bg-teal-100 text-teal-900'}">${esc(c.badge)}</span>
                  <h4 class="text-base font-extrabold text-slate-900 mt-1">${esc(c.title)}</h4>
                  <p class="text-xs text-slate-600 mt-0.5">${esc(c.context)}</p>
                </div>
                <div class="flex flex-wrap gap-2">
                  <button type="button" onclick="BLOOD_GAS_MODULE.loadPreset('${esc(c.id)}', true)" class="px-3 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Load in Analyser →</button>
                  <button type="button" onclick="BLOOD_GAS_MODULE.toggleCaseReveal('${esc(c.id)}')" class="px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold">${isOpen ? 'Hide Explanation' : 'Reveal Answer'}</button>
                </div>
              </div>

              <!-- Raw Printout Strip -->
              <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 bg-slate-50 rounded-xl p-3 border border-slate-200 font-mono text-xs">
                <div><span class="text-slate-500 block text-[10px]">pH</span><b>${v.ph}</b></div>
                <div><span class="text-slate-500 block text-[10px]">pCO2</span><b>${v.pco2}</b></div>
                <div><span class="text-slate-500 block text-[10px]">pO2</span><b>${v.po2}</b></div>
                <div><span class="text-slate-500 block text-[10px]">${v.hco3Type === 'standard' ? 'Std HCO3−' : 'Act HCO3−'}</span><b>${v.hco3}</b></div>
                <div><span class="text-slate-500 block text-[10px]">SBE</span><b>${v.sbe}</b></div>
                <div><span class="text-slate-500 block text-[10px]">Na / Cl / K</span><b>${v.na}/${v.cl}/${v.k}</b></div>
                <div><span class="text-slate-500 block text-[10px]">Lactate</span><b>${v.err0093 ? '>15 (0093)' : v.lac}</b></div>
                <div><span class="text-slate-500 block text-[10px]">Glucose</span><b>${v.glu}</b></div>
                <div><span class="text-slate-500 block text-[10px]">Hb</span><b>${v.hb}</b></div>
                <div><span class="text-slate-500 block text-[10px]">sO2</span><b>${v.so2}%</b></div>
                <div><span class="text-slate-500 block text-[10px]">FiO2</span><b>${v.fio2}%</b></div>
                <div><span class="text-slate-500 block text-[10px]">Flags</span><b class="text-rose-700">${[v.err0210 ? '0210' : '', v.err0476 ? '0476' : '', v.err0093 ? '0093' : '', v.fhbfHigh ? 'FHbF>80%' : ''].filter(Boolean).join(', ') || 'None'}</b></div>
              </div>

              ${isOpen ? `
                <div class="space-y-2.5 pt-2 border-t border-slate-100 text-xs">
                  <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950"><b>Key Ward Trap:</b> ${esc(c.trap)}</div>
                  <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950"><b>Diagnosis:</b> ${esc(c.diagnosis)}</div>
                  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-mono"><b>Calculations:</b> ${esc(c.calculations)}</div>
                  <div class="p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-950 flex flex-wrap items-center justify-between gap-2">
                    <div><b>NDoH Clinical Action:</b> ${esc(c.action)}</div>
                    ${c.stgSec ? `<button type="button" onclick="BLOOD_GAS_MODULE.openStgSection('${esc(c.stgSec)}')" class="px-2.5 py-1 rounded-lg bg-teal-700 text-white text-[11px] font-bold shrink-0">Open STG Sec ${esc(c.stgSec)} →</button>` : ''}
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // ==========================================================================
  // TAB 3: VISUAL FLOWCHART (FIGURE 1) & 9-ZONE ABL PRINTOUT SWEEP
  // ==========================================================================
  const FLOW_NODES = {
    step0: { title: 'Step 0: Pre-Analytical Audit (Zone 0 & Zone 8)', body: 'Confirm patient ID, arterial vs venous sample, and Highveld (1 700 m; PaO2 ~77, PaCO2 ~35) vs Sea Level. Check footer flags (0210 calibration error, 0476 unstable, 0093 above range), reject default FO2(I) 21.0% when PaO2 > 110, and convert Standard cHCO3−(P,st) to Actual cHCO3−(P) via Henderson–Hasselbalch.' },
    ph: { title: 'Step 1–3: Assess pH & Oxygenation', body: 'pH < 7.35 = Acidaemia; pH > 7.45 = Alkalaemia; pH 7.35–7.45 = Normal pH (WARNING: never stop here — normal pH often masks severe mixed disorders like Sample 1!). Check oxygenation against Highveld & preterm SpO2 90–95% targets.' },
    metAcid: { title: 'Metabolic Acidosis Pathway (Actual HCO3− < 22 / SBE < −3)', body: '1) Calculate Anion Gap = Na+ − (Cl− + Actual HCO3−) and correct for Albumin (+0.25 × [40 − Alb]). 2) Check Stewart SID = Na+ − Cl− (<32 = hyperchloraemic NAGMA). 3) Apply Winter’s Formula: Expected PaCO2 = (1.5 × Actual HCO3−) + 8 ± 2. If PaCO2 > upper limit = RED FLAG respiratory fatigue!' },
    hagma: { title: 'HAGMA (Corrected AG > 12) → Delta Ratio', body: 'Calculate Delta Ratio = (Corr. AG − 12) ÷ (24 − Actual HCO3−). <0.4 pure NAGMA; 0.4–0.8 mixed HAGMA + NAGMA; 1.0–2.0 pure HAGMA (DKA, lactic acidosis, uraemia, toxins); >2.0 HAGMA + concurrent metabolic alkalosis.' },
    nagma: { title: 'NAGMA (AG ≤ 12, SID < 32) → Hyperchloraemic Check', body: 'Think: GI bicarbonate loss (diarrhoea/gastroenteritis), iatrogenic 0.9% NaCl hyperchloraemia (switch to Modified Ringer’s Lactate; respect 48h neonatal ceftriaxone–calcium rule), renal tubular acidosis (RTA), or preterm tubular immaturity.' },
    metAlk: { title: 'Metabolic Alkalosis (Actual HCO3− > 26 / SBE > +3)', body: 'Apply Compensation Formula: Expected PaCO2 = (0.7 × Actual HCO3−) + 20 ± 5. Think vomiting, pyloric stenosis, NG suction, loop/thiazide diuretics. Check K+ & Cl− and replace KCl + NaCl.' },
    resp: { title: 'Primary Respiratory Disorder (pCO2 vs Highveld 35 / Sea-Level 40)', body: 'Acute Resp Acidosis: HCO3− rises +1 per 10 mmHg CO2 rise; Chronic: +3.5–4. Acute Resp Alkalosis: HCO3− falls −2 per 10 mmHg CO2 drop; Chronic: −4 to −5. On the Highveld, PaCO2 45 mmHg is already elevated!' }
  };

  function renderVisualTab() {
    const zones = (window.HUB_BLOOD_GAS && window.HUB_BLOOD_GAS.nineZones) || [];
    const activeNode = FLOW_NODES[state.activeFlowNode] || FLOW_NODES.step0;
    const activeZoneObj = zones[state.activeZone] || zones[0];

    const boxFill = (id, def) => state.activeFlowNode === id ? '#0f766e' : def;
    const textFill = (id, def) => state.activeFlowNode === id ? '#ffffff' : def;

    return `
      <div class="space-y-5">
        <!-- Interactive SVG Figure 1 -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm font-extrabold text-slate-900">Figure 1: Integrated Acid–Base Diagnostic Pathway (South African Tertiary Wards)</h3>
              <p class="text-xs text-slate-500">Click any node in the flowchart to inspect the exact Highveld rules, formulas, and red flags.</p>
            </div>
          </div>

          <div class="v40-scroll-hint">← Swipe horizontally to view full diagram →</div>
          <div class="max-w-full overflow-x-auto v40-scroll-wrap bg-slate-50 rounded-xl border border-slate-200 p-3">
            <svg viewBox="0 0 820 340" class="w-full min-w-[640px] h-auto select-none" role="img" aria-label="Integrated Acid-Base Diagnostic Pathway Flowchart">
              <defs>
                <marker id="bgArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
                </marker>
              </defs>
              <!-- Connectors -->
              <line x1="410" y1="54" x2="410" y2="82" stroke="#64748b" stroke-width="2" marker-end="url(#bgArrow)" />
              <line x1="410" y1="134" x2="180" y2="174" stroke="#64748b" stroke-width="2" marker-end="url(#bgArrow)" />
              <line x1="410" y1="134" x2="410" y2="174" stroke="#64748b" stroke-width="2" marker-end="url(#bgArrow)" />
              <line x1="410" y1="134" x2="650" y2="174" stroke="#64748b" stroke-width="2" marker-end="url(#bgArrow)" />
              <line x1="180" y1="230" x2="105" y2="266" stroke="#64748b" stroke-width="2" marker-end="url(#bgArrow)" />
              <line x1="180" y1="230" x2="265" y2="266" stroke="#64748b" stroke-width="2" marker-end="url(#bgArrow)" />

              <!-- Node: Step 0 -->
              <g class="cursor-pointer" onclick="BLOOD_GAS_MODULE.setFlowNode('step0')">
                <rect x="200" y="10" width="420" height="44" rx="10" fill="${boxFill('step0', '#0f172a')}" stroke="#334155" stroke-width="1.5" />
                <text x="410" y="29" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Step 0: Pre-Analytical Audit (0210 / 0476 / 0093 / FiO2 / Actual HCO3−)</text>
                <text x="410" y="45" text-anchor="middle" fill="#99f6e4" font-size="10">Highveld 1 700 m Baseline: PaO2 ~77 • PaCO2 ~35 mmHg</text>
              </g>

              <!-- Node: pH -->
              <g class="cursor-pointer" onclick="BLOOD_GAS_MODULE.setFlowNode('ph')">
                <rect x="235" y="84" width="350" height="50" rx="10" fill="${boxFill('ph', '#e0f2fe')}" stroke="#0284c7" stroke-width="1.5" />
                <text x="410" y="105" text-anchor="middle" fill="${textFill('ph', '#0c4a6e')}" font-size="12" font-weight="700">Assess pH (7.35–7.45), SBE (−3 to +3) &amp; Oxygenation</text>
                <text x="410" y="122" text-anchor="middle" fill="${textFill('ph', '#0369a1')}" font-size="10">Normal pH with abnormal CO2/HCO3−/SBE = Mixed Disorder!</text>
              </g>

              <!-- Node: Metabolic Acidosis -->
              <g class="cursor-pointer" onclick="BLOOD_GAS_MODULE.setFlowNode('metAcid')">
                <rect x="45" y="176" width="270" height="54" rx="10" fill="${boxFill('metAcid', '#ffe4e6')}" stroke="#e11d48" stroke-width="1.5" />
                <text x="180" y="198" text-anchor="middle" fill="${textFill('metAcid', '#881337')}" font-size="12" font-weight="700">Metabolic Acidosis (HCO3− &lt;22 / SBE &lt;−3)</text>
                <text x="180" y="216" text-anchor="middle" fill="${textFill('metAcid', '#9f1239')}" font-size="10">Winter’s: (1.5 × Actual HCO3−) + 8 ± 2</text>
              </g>

              <!-- Node: Metabolic Alkalosis -->
              <g class="cursor-pointer" onclick="BLOOD_GAS_MODULE.setFlowNode('metAlk')">
                <rect x="330" y="176" width="190" height="54" rx="10" fill="${boxFill('metAlk', '#fef3c7')}" stroke="#d97706" stroke-width="1.5" />
                <text x="425" y="198" text-anchor="middle" fill="${textFill('metAlk', '#78350f')}" font-size="12" font-weight="700">Metabolic Alkalosis</text>
                <text x="425" y="216" text-anchor="middle" fill="${textFill('metAlk', '#92400e')}" font-size="10">pCO2 = (0.7 × HCO3−) + 20 ± 5</text>
              </g>

              <!-- Node: Respiratory -->
              <g class="cursor-pointer" onclick="BLOOD_GAS_MODULE.setFlowNode('resp')">
                <rect x="535" y="176" width="245" height="54" rx="10" fill="${boxFill('resp', '#e0e7ff')}" stroke="#4f46e5" stroke-width="1.5" />
                <text x="657" y="198" text-anchor="middle" fill="${textFill('resp', '#312e81')}" font-size="12" font-weight="700">Primary Respiratory Disorder</text>
                <text x="657" y="216" text-anchor="middle" fill="${textFill('resp', '#3730a3')}" font-size="10">Acute vs Chronic Boston HCO3− Rules</text>
              </g>

              <!-- Node: HAGMA -->
              <g class="cursor-pointer" onclick="BLOOD_GAS_MODULE.setFlowNode('hagma')">
                <rect x="18" y="268" width="175" height="56" rx="10" fill="${boxFill('hagma', '#fef2f2')}" stroke="#dc2626" stroke-width="1.5" />
                <text x="105" y="290" text-anchor="middle" fill="${textFill('hagma', '#7f1d1d')}" font-size="11.5" font-weight="700">HAGMA (Corr. AG &gt; 12)</text>
                <text x="105" y="308" text-anchor="middle" fill="${textFill('hagma', '#991b1b')}" font-size="10">Check Delta Ratio (0.4 / 0.8 / 2.0)</text>
              </g>

              <!-- Node: NAGMA -->
              <g class="cursor-pointer" onclick="BLOOD_GAS_MODULE.setFlowNode('nagma')">
                <rect x="208" y="268" width="195" height="56" rx="10" fill="${boxFill('nagma', '#f0fdfa')}" stroke="#0d9488" stroke-width="1.5" />
                <text x="305" y="290" text-anchor="middle" fill="${textFill('nagma', '#134e4a')}" font-size="11.5" font-weight="700">NAGMA (AG ≤ 12, SID &lt; 32)</text>
                <text x="305" y="308" text-anchor="middle" fill="${textFill('nagma', '#115e59')}" font-size="10">Hyperchloraemia / Diarrhoea / RTA</text>
              </g>
            </svg>
          </div>

          <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950">
            <div class="font-extrabold text-sm">${esc(activeNode.title)}</div>
            <p class="mt-1 leading-relaxed">${esc(activeNode.body)}</p>
          </div>
        </div>

        <!-- Interactive 9-Zone ABL Printout Sweep -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div>
            <h3 class="text-sm font-extrabold text-slate-900">Interactive 9-Zone Radiometer ABL Printout Sweep (Zones 0–8)</h3>
            <p class="text-xs text-slate-500">Click each zone from top to bottom as you would scan a real ward blood gas slip.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div class="md:col-span-5 space-y-1.5">
              ${zones.map((z, idx) => `
                <button type="button" onclick="BLOOD_GAS_MODULE.setZone(${idx})" class="w-full text-left px-3 py-2 rounded-xl border text-xs transition flex items-center justify-between ${state.activeZone === idx ? 'bg-slate-900 text-white border-slate-900 font-bold' : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-teal-50'}">
                  <span><b>Zone ${z.zone}:</b> ${esc(z.name)}</span>
                  <span class="text-[10px] opacity-75">→</span>
                </button>
              `).join('')}
            </div>
            <div class="md:col-span-7">
              ${activeZoneObj ? `
                <div class="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3 h-full">
                  <div class="inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-teal-100 text-teal-900">Zone ${activeZoneObj.zone} of 8</div>
                  <h4 class="text-base font-extrabold text-slate-900">${esc(activeZoneObj.name)}</h4>
                  <div class="font-mono text-xs bg-white p-3 rounded-xl border border-slate-200 text-slate-800"><b>Printout Lines:</b> ${esc(activeZoneObj.lines)}</div>
                  <div class="text-xs text-slate-800"><b>What to Check:</b> ${esc(activeZoneObj.check)}</div>
                  <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950"><b>Classic Ward Trap:</b> ${esc(activeZoneObj.trap)}</div>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // TAB 4: QUICK REFERENCE
  // ==========================================================================
  function renderReferenceTab() {
    const D = window.HUB_BLOOD_GAS || {};
    return `
      <div class="space-y-5">
        <!-- Flagged Source Review Notes -->
        ${(D.meta && D.meta.reviewFlags || []).length ? `
          <div class="space-y-2">
            ${D.meta.reviewFlags.map(rf => `
              <div class="rounded-xl border p-3.5 text-xs ${rf.severity === 'warning' ? 'bg-amber-50 border-amber-300 text-amber-950' : 'bg-sky-50 border-sky-200 text-sky-950'}">
                <div class="font-extrabold">${esc(rf.title)}</div>
                <div class="mt-0.5 leading-relaxed">${esc(rf.detail)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <!-- Highveld vs Sea Level Table -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h3 class="text-sm font-extrabold text-slate-900">Highveld (Johannesburg 1 700 m) vs Sea-Level Normal Ranges</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-xs border-collapse">
              <thead>
                <tr class="bg-slate-100 text-slate-700 text-left">
                  <th class="p-2.5 border border-slate-200">Parameter</th>
                  <th class="p-2.5 border border-slate-200">Sea Level (Cape Town / Durban)</th>
                  <th class="p-2.5 border border-slate-200">Highveld (Johannesburg 1 700 m)</th>
                  <th class="p-2.5 border border-slate-200">Clinical Implication</th>
                </tr>
              </thead>
              <tbody>
                ${(D.altitudeTable || []).map(r => `
                  <tr class="border-b border-slate-100">
                    <td class="p-2.5 border border-slate-200 font-bold text-slate-900">${esc(r.param)}</td>
                    <td class="p-2.5 border border-slate-200 font-mono">${esc(r.seaLevel)}</td>
                    <td class="p-2.5 border border-slate-200 font-mono font-bold text-teal-800">${esc(r.highveld)}</td>
                    <td class="p-2.5 border border-slate-200 text-slate-700">${esc(r.implication)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Boston Compensation & Gap/SID Formulas -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h3 class="text-sm font-extrabold text-slate-900">Boston Compensation Formulas</h3>
            <div class="space-y-2 text-xs">
              ${(D.compensationFormulas || []).map(f => `
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="font-extrabold text-slate-900">${esc(f.disorder)}</div>
                  <div class="font-mono text-teal-800 font-bold mt-0.5">${esc(f.formula)}</div>
                  <div class="text-slate-600 mt-0.5">${esc(f.mixedClue)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h3 class="text-sm font-extrabold text-slate-900">Anion Gap, Delta Ratio, SID &amp; Henderson–Hasselbalch</h3>
            <div class="space-y-2 text-xs">
              ${(D.gapFormulas || []).map(g => `
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="font-extrabold text-slate-900">${esc(g.metric)}</div>
                  <div class="font-mono text-indigo-800 font-bold mt-0.5">${esc(g.formula)}</div>
                  <div class="text-slate-600 mt-0.5">${esc(g.interpretation)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Differentials & NDoH Management Thresholds -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h3 class="text-sm font-extrabold text-slate-900">Metabolic Differentials by Class</h3>
            <div class="space-y-2.5 text-xs">
              ${(D.differentials || []).map(d => `
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="font-extrabold text-slate-900">${esc(d.cls)}</div>
                  <div class="text-slate-700 mt-1"><b>Causes:</b> ${esc(d.causes)}</div>
                  <div class="text-teal-800 mt-0.5"><b>Bedside Check:</b> ${esc(d.check)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h3 class="text-sm font-extrabold text-slate-900">South African NDoH Tertiary Management Thresholds</h3>
            <div class="space-y-2.5 text-xs">
              ${(D.managementThresholds || []).map(m => `
                <div class="p-3 rounded-xl bg-teal-50/60 border border-teal-200">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-extrabold text-teal-950">${esc(m.domain)}</span>
                    ${m.stgSec ? `<button type="button" onclick="BLOOD_GAS_MODULE.openStgSection('${esc(m.stgSec)}')" class="px-2 py-0.5 rounded bg-teal-700 text-white text-[10px] font-bold">STG ${esc(m.stgSec)}</button>` : ''}
                  </div>
                  <div class="text-slate-800 mt-1"><b>Target:</b> ${esc(m.target)}</div>
                  <div class="text-rose-900 mt-0.5"><b>Safety Rule:</b> ${esc(m.safety)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // TAB 5: SELF-TEST LAB (MCQs, FLASHCARDS, RAPID DRILLS)
  // ==========================================================================
  function renderSelfTestTab() {
    const D = window.HUB_BLOOD_GAS || {};
    const mcqs = D.mcqs || [];
    const cards = D.flashcards || [];
    const drills = D.rapidDrills || [];
    const prog = state.progress;

    const answeredCount = Object.keys(prog.mcqAnswers || {}).length;
    const correctCount = mcqs.filter(m => prog.mcqAnswers[m.id] === m.correct).length;
    const masteredCount = Object.keys(prog.masteredCards || {}).filter(k => prog.masteredCards[k]).length;

    let body = '';
    if (state.selfTestMode === 'mcq') {
      body = `
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 rounded-xl p-3 border border-slate-200 text-xs">
            <span class="font-bold text-slate-800">Score: ${correctCount} / ${answeredCount} answered (${mcqs.length} total)</span>
            <button type="button" onclick="BLOOD_GAS_MODULE.resetMcqs()" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 font-semibold text-slate-700">Reset MCQs</button>
          </div>
          ${mcqs.map((m, idx) => {
            const chosen = prog.mcqAnswers[m.id];
            const isAnswered = chosen !== undefined;
            return `
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2.5">
                <div class="text-xs font-extrabold text-slate-900">Q${idx + 1}. ${esc(m.stem)}</div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  ${(m.options || []).map((opt, oi) => {
                    let cls = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-teal-50';
                    if (isAnswered) {
                      if (oi === m.correct) cls = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold';
                      else if (oi === chosen) cls = 'bg-rose-50 border-rose-400 text-rose-950 font-bold';
                    }
                    return `<button type="button" onclick="BLOOD_GAS_MODULE.answerMcq('${esc(m.id)}', ${oi})" class="text-left px-3 py-2 rounded-xl border transition ${cls}">${String.fromCharCode(65 + oi)}. ${esc(opt)}</button>`;
                  }).join('')}
                </div>
                ${isAnswered ? `
                  <div class="p-3 rounded-xl text-xs ${chosen === m.correct ? 'bg-emerald-50 border border-emerald-200 text-emerald-950' : 'bg-amber-50 border border-amber-200 text-amber-950'}">
                    <b>${chosen === m.correct ? 'Correct:' : 'Review:'}</b> ${esc(m.explanation)}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (state.selfTestMode === 'flashcards') {
      const card = cards[state.cardIdx] || cards[0];
      const isMastered = card && !!prog.masteredCards[state.cardIdx];
      body = card ? `
        <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4 max-w-2xl mx-auto">
          <div class="flex items-center justify-between text-xs text-slate-500">
            <span class="font-bold">Card ${state.cardIdx + 1} of ${cards.length}</span>
            <span class="font-bold text-teal-700">${masteredCount} / ${cards.length} mastered</span>
          </div>
          <div onclick="BLOOD_GAS_MODULE.flipCard()" class="cursor-pointer min-h-[160px] rounded-2xl border-2 ${state.cardFlipped ? 'border-teal-500 bg-teal-50/50' : 'border-slate-200 bg-slate-50'} p-6 flex flex-col items-center justify-center text-center transition">
            <span class="text-[10px] font-extrabold uppercase tracking-wider ${state.cardFlipped ? 'text-teal-700' : 'text-slate-500'} mb-2">${state.cardFlipped ? 'Answer (Click to Flip Back)' : 'Question (Click to Reveal)'}</span>
            <div class="text-sm font-bold text-slate-900 leading-relaxed">${esc(state.cardFlipped ? card.a : card.q)}</div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <button type="button" onclick="BLOOD_GAS_MODULE.stepCard(-1)" class="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold hover:bg-slate-50">← Previous</button>
            <button type="button" onclick="BLOOD_GAS_MODULE.toggleCardMastered()" class="px-3.5 py-2 rounded-xl text-xs font-bold ${isMastered ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-800 hover:bg-emerald-50'}">${isMastered ? '✓ Mastered' : 'Mark Mastered'}</button>
            <button type="button" onclick="BLOOD_GAS_MODULE.stepCard(1)" class="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800">Next →</button>
          </div>
        </div>
      ` : '';
    } else {
      body = `
        <div class="space-y-3">
          ${drills.map((dr, idx) => {
            const open = !!state.revealedDrills[dr.id];
            return `
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-indigo-100 text-indigo-900">Rapid Drill ${idx + 1}</span>
                  <button type="button" onclick="BLOOD_GAS_MODULE.toggleDrill('${esc(dr.id)}')" class="px-3 py-1 rounded-lg bg-teal-700 text-white text-xs font-bold">${open ? 'Hide Answer' : 'Check Interpretation'}</button>
                </div>
                <div class="font-mono text-xs bg-slate-50 p-3 rounded-xl border border-slate-200 text-slate-900">${esc(dr.prompt)}</div>
                ${open ? `
                  <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                    <div class="font-extrabold">${esc(dr.answer)}</div>
                    <div>${esc(dr.why)}</div>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="BLOOD_GAS_MODULE.setSelfTestMode('mcq')" class="px-3.5 py-2 rounded-xl text-xs font-bold border ${state.selfTestMode === 'mcq' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">MCQs (${mcqs.length})</button>
          <button type="button" onclick="BLOOD_GAS_MODULE.setSelfTestMode('flashcards')" class="px-3.5 py-2 rounded-xl text-xs font-bold border ${state.selfTestMode === 'flashcards' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">Flashcards (${cards.length})</button>
          <button type="button" onclick="BLOOD_GAS_MODULE.setSelfTestMode('drills')" class="px-3.5 py-2 rounded-xl text-xs font-bold border ${state.selfTestMode === 'drills' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">Rapid Drills (${drills.length})</button>
        </div>
        ${body}
      </div>
    `;
  }

  // ==========================================================================
  // TAB 6: STUDY HUB INTEGRATION LINKS
  // ==========================================================================
  function renderLinksTab() {
    const db = window.HUB_DB || {};
    const curated = window.HUB_CURATED || {};
    const bgRegex = /blood gas|abg|vbg|acid[\s-]?base|anion gap|winter|bicarbonate|hagma|nagma|metabolic acidosis|metabolic alkalosis|respiratory acidosis|respiratory alkalosis|dka|lactate/i;

    const allMcqs = (db.questions || []);
    const matchedMcqs = allMcqs.filter(q => bgRegex.test((q.stem || '') + ' ' + (q.section || '') + ' ' + (q.explanation_correct || '')));
    const specCounts = {};
    matchedMcqs.forEach(q => { specCounts[q.specialty_id] = (specCounts[q.specialty_id] || 0) + 1; });
    const topSpecs = Object.entries(specCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);

    const matchedCases = (curated.clinical_cases || []).filter(c => bgRegex.test((c.title || '') + ' ' + (c.presentation || '') + ' ' + (c.summary || ''))).slice(0, 6);
    const matchedOsces = (curated.osce_stations || []).filter(o => o.id === 'osce-abg-electrolytes' || bgRegex.test((o.title || '') + ' ' + (o.scenario || ''))).slice(0, 4);

    const specName = (id) => {
      const s = (db.specialties || []).find(x => x.id === id);
      return s ? s.name : id;
    };

    return `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Existing MCQs -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-extrabold text-slate-900">Linked Acid–Base &amp; Blood Gas MCQs</h3>
            <span class="text-xs font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-900">${matchedMcqs.length} in Bank</span>
          </div>
          <p class="text-xs text-slate-600">Jump straight into existing specialty MCQ practice sets containing acid–base, DKA, fluid, and neonatal gas questions:</p>
          <div class="space-y-1.5">
            ${topSpecs.map(([sid, cnt]) => `
              <button type="button" onclick="HUB.practiceSpecialty('${esc(sid)}')" class="w-full text-left px-3 py-2 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 text-xs flex items-center justify-between">
                <span class="font-bold text-slate-900">${esc(specName(sid))}</span>
                <span class="text-teal-700 font-bold">${cnt} MCQs →</span>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- OSCEs & Serial Labs -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h3 class="text-sm font-extrabold text-slate-900">Linked OSCE Stations &amp; Exam Lab</h3>
          <div class="space-y-1.5">
            ${matchedOsces.map(o => `
              <button type="button" onclick="HUB.navigate('osce')" class="w-full text-left px-3 py-2 rounded-xl bg-indigo-50/70 hover:bg-indigo-100 border border-indigo-200 text-xs">
                <div class="font-extrabold text-indigo-950">${esc(o.title)}</div>
                <div class="text-[11px] text-indigo-700">Open OSCE &amp; Viva Prep →</div>
              </button>
            `).join('')}
            <button type="button" onclick="HUB.setLabTab('serial-labs');HUB.navigate('exam-lab')" class="w-full text-left px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs">
              <div class="font-extrabold">Exam Lab: Dynamic Serial Labs (48h)</div>
              <div class="text-[11px] text-teal-300">Practise multi-timepoint ward deterioration →</div>
            </button>
          </div>
        </div>

        <!-- Clinical Cases -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h3 class="text-sm font-extrabold text-slate-900">Linked Clinical Cases (${matchedCases.length})</h3>
          <div class="space-y-1.5">
            ${matchedCases.map(c => `
              <button type="button" onclick="HUB.navigate('cases')" class="w-full text-left px-3 py-2 rounded-xl bg-slate-50 hover:bg-amber-50 border border-slate-200 text-xs flex items-center justify-between">
                <span class="font-bold text-slate-900">${esc(c.title)}</span>
                <span class="text-amber-700 font-bold">Open →</span>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- SA Paediatric STG & EML -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h3 class="text-sm font-extrabold text-slate-900">Linked SA Paediatric STG &amp; EML (July 2026)</h3>
          <div class="space-y-1.5 text-xs">
            <button type="button" onclick="BLOOD_GAS_MODULE.openStgSection('1.1.8')" class="w-full text-left px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 font-bold text-teal-950">Sec 1.1.8 — Shock &amp; Fluid Resuscitation →</button>
            <button type="button" onclick="BLOOD_GAS_MODULE.openStgSection('2.2.4')" class="w-full text-left px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 font-bold text-teal-950">Sec 2.2.4 — Acute Diarrhoea, Dehydration &amp; Acidosis →</button>
            <button type="button" onclick="BLOOD_GAS_MODULE.openStgSection('2.4.1')" class="w-full text-left px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 font-bold text-teal-950">Sec 2.4.1 — Severe Acute Malnutrition (SAM Transfusion) →</button>
            <button type="button" onclick="BLOOD_GAS_MODULE.openStgSection('7.5.2.2')" class="w-full text-left px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 font-bold text-teal-950">Sec 7.5.2.2 — Diabetic Ketoacidosis (DKA) →</button>
            <button type="button" onclick="BLOOD_GAS_MODULE.openStgSection('7.9')" class="w-full text-left px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 font-bold text-teal-950">Sec 7.9 &amp; 7.10 — Hyperkalaemia / Hypokalaemia →</button>
            <button type="button" onclick="BLOOD_GAS_MODULE.openStgSection('19.2.1')" class="w-full text-left px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 font-bold text-teal-950">Sec 19.2.1 — Neonatal Jaundice &amp; Phototherapy →</button>
            <button type="button" onclick="BLOOD_GAS_MODULE.openStgSection('19.2.2')" class="w-full text-left px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 font-bold text-teal-950">Sec 19.2.2 — Respiratory Distress in the Newborn (NCPAP) →</button>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // MASTER SHELL
  // ==========================================================================
  function renderInner() {
    const D = window.HUB_BLOOD_GAS || {};
    const tabs = [
      ['analyser', '1. ABG / VBG Analyser'],
      ['cases', '2. Practice Cases (5)'],
      ['visual', '3. Flowchart & 9-Zone Sweep'],
      ['reference', '4. Quick Reference'],
      ['selftest', '5. Self-Test Lab'],
      ['links', '6. Study Hub Links']
    ];

    let content = '';
    if (state.tab === 'analyser') content = renderAnalyserTab();
    else if (state.tab === 'cases') content = renderCasesTab();
    else if (state.tab === 'visual') content = renderVisualTab();
    else if (state.tab === 'reference') content = renderReferenceTab();
    else if (state.tab === 'selftest') content = renderSelfTestTab();
    else if (state.tab === 'links') content = renderLinksTab();

    return `
      <div class="space-y-5">
        <div class="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white rounded-2xl p-5 shadow-sm">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span class="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-teal-500/25 text-teal-200 border border-teal-400/30">Interactive Clinical Lab • Highveld 1 700 m</span>
              <div class="flex items-center gap-3 mt-1.5"><img loading="lazy" src="assets/img/illustrations/blood-gas-analyser.webp" alt="" class="w-11 h-11 object-contain bg-white/95 rounded-xl p-1 shadow shrink-0" /><h2 class="text-xl font-extrabold">${esc(D.meta ? D.meta.title : 'Interactive Blood Gas Learning Module')}</h2></div>
              <p class="text-xs text-slate-300 mt-0.5">${esc(D.meta ? D.meta.subtitle : 'Boston, Copenhagen (SBE) & Stewart (SID) Frameworks')}</p>
            </div>
            <div class="text-right text-[11px] text-teal-200 font-semibold">
              <div>Primary Source: ${esc(D.meta ? D.meta.sourceFile : 'Blood Gas Guide')}</div>
              <div class="text-slate-400">7-Step Guided Engine • Conflict Flagging</div>
            </div>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5">
          ${tabs.map(([id, label]) => `
            <button type="button" onclick="BLOOD_GAS_MODULE.setTab('${id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold border transition ${state.tab === id ? 'bg-teal-700 text-white border-teal-700 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">${label}</button>
          `).join('')}
        </div>

        ${content}
      </div>
    `;
  }

  function searchUnified(q) {
    const D = window.HUB_BLOOD_GAS;
    if (!D || !q) return [];
    const results = [];
    const ql = q.toLowerCase();
    const bgKeywords = ['blood gas', 'abg', 'vbg', 'anion gap', 'winter', 'highveld', 'stewart', 'sid', 'sbe', 'hagma', 'nagma', '0210', '0476', '0093', 'lactate', 'henderson', 'bicarbonate', '9-zone', 'ncpap'];
    if (bgKeywords.some(k => ql.includes(k) || k.includes(ql))) {
      results.push({ type: 'analyser', title: 'Interactive ABG / VBG Analyser (7-Step SA Protocol)', sub: 'Highveld 1 700 m • Boston + Copenhagen + Stewart' });
    }
    (D.practiceCases || []).forEach(c => {
      if ((c.title + ' ' + c.diagnosis + ' ' + c.trap).toLowerCase().includes(ql)) {
        results.push({ type: 'case', id: c.id, title: c.title, sub: c.badge });
      }
    });
    return results.slice(0, 4);
  }

  window.BLOOD_GAS_MODULE = {
    analyzeBloodGas,
    renderView() {
      return `<div id="bgModuleRoot">${renderInner()}</div>`;
    },
    setTab(t) {
      state.tab = t;
      rerender();
    },
    setField(key, val) {
      const f = ensureForm();
      f[key] = val;
      rerender();
    },
    setGasUnit(unit) {
      const f = ensureForm();
      const target = unit === 'kPa' ? 'kPa' : 'mmHg';
      const prev = f.gasUnit === 'kPa' ? 'kPa' : 'mmHg';
      if (target !== prev) {
        const factor = target === 'kPa' ? (1 / 7.50062) : 7.50062;
        const pco2N = parseNum(f.pco2);
        const po2N = parseNum(f.po2);
        if (pco2N !== null) f.pco2 = target === 'kPa' ? round2(pco2N * factor) : round1(pco2N * factor);
        if (po2N !== null) f.po2 = target === 'kPa' ? round2(po2N * factor) : round1(po2N * factor);
        f.gasUnit = target;
      }
      rerender();
    },
    loadPreset(caseId, switchToAnalyser) {
      const D = window.HUB_BLOOD_GAS;
      const found = D && (D.practiceCases || []).find(c => c.id === caseId);
      if (found && found.values) {
        state.form = Object.assign({}, found.values);
        if (switchToAnalyser !== false) state.tab = 'analyser';
        rerender();
      }
    },
    clearForm() {
      state.form = {
        sampleType: 'arterial', altitude: 'highveld', patientType: 'paediatric',
        fio2: 21, ph: '', pco2: '', po2: '', hco3: '', hco3Type: 'actual',
        sbe: '', na: '', cl: '', k: '', albumin: '', lac: '', glu: '',
        hb: '', so2: '', bil: '', ca: '',
        err0210: false, err0476: false, err0093: false, fhbfHigh: false
      };
      rerender();
    },
    toggleCaseReveal(id) {
      state.revealedCases[id] = !state.revealedCases[id];
      rerender();
    },
    setFlowNode(id) {
      state.activeFlowNode = id;
      rerender();
    },
    setZone(idx) {
      state.activeZone = Number(idx) || 0;
      rerender();
    },
    setSelfTestMode(m) {
      state.selfTestMode = m;
      rerender();
    },
    answerMcq(id, optIdx) {
      state.progress.mcqAnswers[id] = optIdx;
      saveProgress(state.progress);
      rerender();
    },
    resetMcqs() {
      state.progress.mcqAnswers = {};
      saveProgress(state.progress);
      rerender();
    },
    flipCard() {
      state.cardFlipped = !state.cardFlipped;
      rerender();
    },
    stepCard(delta) {
      const len = (window.HUB_BLOOD_GAS && window.HUB_BLOOD_GAS.flashcards || []).length || 1;
      state.cardIdx = (state.cardIdx + delta + len) % len;
      state.cardFlipped = false;
      rerender();
    },
    toggleCardMastered() {
      state.progress.masteredCards[state.cardIdx] = !state.progress.masteredCards[state.cardIdx];
      saveProgress(state.progress);
      rerender();
    },
    toggleDrill(id) {
      state.revealedDrills[id] = !state.revealedDrills[id];
      rerender();
    },
    openStgSection: openStgBySectionNum,
    searchUnified,
    openFromSearch(type, id) {
      if (type === 'case' && id) {
        this.loadPreset(id, true);
      } else {
        state.tab = 'analyser';
      }
      if (window.HUB && typeof window.HUB.navigate === 'function') {
        window.HUB.navigate('blood-gas');
      }
    }
  };
})();
