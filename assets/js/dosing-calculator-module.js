/* ============================================================================
 * MAYAT STUDY HUB v28.1 — SINGLE-SCREEN MOBILE PAEDIATRIC DOSING CALCULATOR
 * Preserves ALL 210 drugs & 533 indications (SA STG Jul 2026 + CHBAH Bara PICU
 * + Epilepsy/Neuro Clinic + APLS 7e) in a sharp, single-screen ward workflow:
 *   1. Compact Patient Bar (Weight + Age with days | mos | yrs toggle)
 *   2. Smart Searchable Drug Picker with SA Brand Aliases & Category Groups
 *   3. Streamlined STG Target Dose (Low / Mid / High) + What I Have On Hand
 *   4. Pinned High-Contrast Live "Administer" Summary Card
 * ============================================================================ */
(function () {
  'use strict';

  const ui = {
    subTab: 'drugs',        // 'drugs' | 'inotropes' | 'resus' | 'levels'
    weightKg: '',
    ageVal: '',
    ageUnit: 'years',       // 'days' | 'months' | 'years'
    heightCm: '',
    egfr: '',
    useIbw: false,
    showVitals: false,
    pickerOpen: false,
    pickerQuery: '',
    pickerGroup: 'ALL',     // 'ALL' | 'SYRUPS' | 'TABLETS' | 'IV'
    sourceFilter: 'ALL',    // 'ALL' | 'STG' | 'BARA_PICU' | 'NEURO_CLINIC' | 'APLS_7E'
    categoryFilter: 'ALL',
    selectedDrugId: 'f-ibuprofen',
    selectedIndIdx: 0,
    stratumId: '',
    inoDrug: 'adren_ss',
    inoDose: '0.1',
    actualHb: '6.5',
    desiredHb: '10.0'
  };

  // Comprehensive South African brand-name search aliases
  const SA_BRAND_ALIASES = {
    'ibuprofen': ['Brufen', 'Nurofen', 'Ibugesic', 'Betagesic'],
    'paracetamol': ['Panado', 'Calpol', 'Perfalgan', 'Empaped', 'Painamol'],
    'ceftriaxone': ['Rocephin', 'Oframax', 'Rociject'],
    'amoxicillin/clavulanate': ['Augmentin', 'Curam', 'Clavamox', 'Co-amoxiclav', 'Amoclan'],
    'amoxicillin-clavulanic': ['Augmentin', 'Curam', 'Clavamox', 'Co-amoxiclav'],
    'co-amoxiclav': ['Augmentin', 'Curam', 'Clavamox', 'Amoxicillin/Clavulanate'],
    'amoxicillin': ['Amoxil', 'Moxymax', 'Betamox'],
    'valproate': ['Epilim', 'Convulex', 'Sodium Valproate'],
    'carbamazepine': ['Tegretol', 'Degranol'],
    'levetiracetam': ['Keppra', 'Epikep'],
    'methylphenidate': ['Ritalin', 'Concerta', 'Contramyl', 'Neucon'],
    'vigabatrin': ['Sabril'],
    'clobazam': ['Urbanol'],
    'clonazepam': ['Rivotril'],
    'topiramate': ['Topamax', 'Epitop'],
    'lamotrigine': ['Lamictin', 'Epitec'],
    'risperidone': ['Risperdal', 'Rispacor'],
    'prednisolone': ['Aspelone', 'Prelone', 'Lenisolone'],
    'prednisone': ['Panafcort', 'Trolic'],
    'furosemide': ['Lasix', 'Frusemide', 'Puresis'],
    'metronidazole': ['Flagyl', 'Anaerobyl'],
    'midazolam': ['Dormicum'],
    'ondansetron': ['Zofran', 'Vomiz'],
    'salbutamol': ['Ventolin', 'Asthavent', 'Venteze'],
    'ipratropium': ['Atrovent'],
    'hydrocortisone': ['Solu-Cortef'],
    'cefotaxime': ['Claforan'],
    'cefuroxime': ['Zinnat', 'Zinacef'],
    'meropenem': ['Meronem'],
    'vancomycin': ['Vancocin'],
    'adrenaline': ['EpiPen', 'Epinephrine'],
    'phenytoin': ['Epanutin', 'Dilantin'],
    'phenobarbit': ['Gardenal', 'Lethyl'],
    'baclofen': ['Lioresal'],
    'co-trimoxazole': ['Bactrim', 'Purbac', 'Cotrim'],
    'azithromycin': ['Zithromax', 'Zetamax'],
    'clarithromycin': ['Klacid', 'Klarithran'],
    'fluconazole': ['Diflucan'],
    'acyclovir': ['Zovirax', 'Aciclovir'],
    'chlorphenamine': ['Allergex', 'Piriton', 'Chlorpheniramine'],
    'promethazine': ['Phenergan'],
    'omeprazole': ['Losec', 'Altosec'],
    'spironolactone': ['Aldactone', 'Spiractin'],
    'digoxin': ['Lanoxin'],
    'tilidine': ['Valoron']
  };

  const BARA_INOTROPES = [
    { id: 'adren_ss',  name: 'Adrenaline — Single Strength (SS)', dilution: '5 mg (5 amps) in 200 mL NS',   concMcgMl: 25,   divisor: 25,   range: '0.05–1.0 mcg/kg/min', defaultDose: '0.1' },
    { id: 'adren_ds',  name: 'Adrenaline — Double Strength (DS)', dilution: '10 mg (10 amps) in 200 mL NS', concMcgMl: 50,   divisor: 50,   range: '0.05–1.0 mcg/kg/min', defaultDose: '0.1' },
    { id: 'adren_qs',  name: 'Adrenaline — Quad Strength (QS)',   dilution: '20 mg (20 amps) in 200 mL NS', concMcgMl: 100,  divisor: 100,  range: '0.05–1.0 mcg/kg/min', defaultDose: '0.2' },
    { id: 'norad_ds',  name: 'Noradrenaline — Double Strength (DS)', dilution: '10 mg (5 amps) in 200 mL NS', concMcgMl: 50, divisor: 50,  range: '0.05–1.0 mcg/kg/min', defaultDose: '0.1' },
    { id: 'norad_qs',  name: 'Noradrenaline — Quad Strength (QS)',   dilution: '20 mg (10 amps) in 200 mL NS', concMcgMl: 100, divisor: 100, range: '0.05–1.0 mcg/kg/min', defaultDose: '0.2' },
    { id: 'dobut',     name: 'Dobutamine (Standard Bara)',        dilution: '250 mg in 200 mL NS',          concMcgMl: 1250, divisor: 1250, range: '5–30 mcg/kg/min',     defaultDose: '10' },
    { id: 'dopam',     name: 'Dopamine (Standard Bara)',          dilution: '200 mg in 200 mL NS',          concMcgMl: 1000, divisor: 1000, range: '5–20 mcg/kg/min',     defaultDose: '10' },
    { id: 'phenyl_ss', name: 'Phenylephrine — Single Strength (SS)', dilution: '5 mg (½ amp) in 200 mL NS', concMcgMl: 25,   divisor: 25,   range: '0.5–5.0 mcg/kg/min',  defaultDose: '1' }
  ];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function requireWeightSafe(val) {
    if (window.HUB_CALC && typeof window.HUB_CALC.requireWeight === 'function') {
      return window.HUB_CALC.requireWeight(val, 0.4, 130);
    }
    if (val === '' || val === null || val === undefined) {
      return { valid: false, error: 'Enter a valid patient weight (0.4–130 kg) — no silent default assumed.' };
    }
    const n = Number(String(val).replace(',', '.').trim());
    if (!Number.isFinite(n) || n < 0.4 || n > 130) {
      return { valid: false, error: 'Enter a valid patient weight (0.4–130 kg) — no silent default assumed.' };
    }
    return { valid: true, weightKg: n };
  }

  function getFormulary() {
    return window.HUB_DOSING_FORMULARY || { meta: {}, drugs: [], nhlsLevels: [] };
  }

  function fmtNum(n) {
    if (!isFinite(n)) return '—';
    if (n >= 1000) return Math.round(n).toLocaleString();
    if (n >= 100) return String(Math.round(n * 10) / 10);
    if (n >= 1) return String(Math.round(n * 100) / 100);
    return String(Math.round(n * 1000) / 1000);
  }

  function getAgeYears() {
    const a = parseFloat(ui.ageVal);
    if (!isFinite(a) || a < 0) return null;
    if (ui.ageUnit === 'days') return a / 365.25;
    if (ui.ageUnit === 'months') return a / 12;
    return a;
  }

  function getAgeMonths() {
    const a = parseFloat(ui.ageVal);
    if (!isFinite(a) || a < 0) return null;
    if (ui.ageUnit === 'days') return a / 30.4375;
    if (ui.ageUnit === 'months') return a;
    return a * 12;
  }

  function getBSA() {
    const wt = parseFloat(ui.weightKg);
    const ht = parseFloat(ui.heightCm);
    if (!isFinite(wt) || wt <= 0 || !isFinite(ht) || ht <= 0) return null;
    return Math.sqrt((ht * wt) / 3600);
  }

  function computeHollidaySegar(wt) {
    if (!isFinite(wt) || wt <= 0) return null;
    let mlDay;
    if (wt <= 10) mlDay = wt * 100;
    else if (wt <= 20) mlDay = 1000 + (wt - 10) * 50;
    else mlDay = 1500 + (wt - 20) * 20;
    const mlHr = mlDay / 24;
    return {
      mlDay: Math.round(mlDay),
      mlHr: +(mlHr).toFixed(1),
      icu70Day: Math.round(mlDay * 0.7),
      icu70Hr: +(mlHr * 0.7).toFixed(1)
    };
  }

  function getBrandAliases(drug) {
    const nameL = String((drug && drug.name) || '').toLowerCase();
    const out = [];
    for (const [k, list] of Object.entries(SA_BRAND_ALIASES)) {
      if (nameL.includes(k)) {
        list.forEach(b => { if (!out.includes(b)) out.push(b); });
      }
    }
    return out;
  }

  function isDrugDoNotCrush(drug) {
    const hay = `${(drug && drug.name) || ''} ${(drug && drug.brands) || ''} ${((drug && drug.indications) || []).map(i => i.notes || '').join(' ')}`.toLowerCase();
    return /do not crush|topiramate|concerta|prolonged[- ]release|modified[- ]release|enteric[- ]coated/.test(hay);
  }

  function classifyDrugGroups(drug) {
    const routes = ((drug && drug.indications) || []).map(i => (i.route || '') + ' ' + (i.notes || '')).join(' ').toLowerCase();
    const brands = String((drug && drug.brands) || '').toLowerCase();
    const hay = routes + ' ' + brands;
    const groups = [];
    if (/\biv\b|\bim\b|\bio\b|infusion|bolus|vial|ampoule|neb|inh|sc\b/.test(hay)) groups.push('IV');
    if (/syrup|susp|liquid|solution|drops|elixir|oral/.test(hay) || /\bpo\b/.test(hay)) {
      if (/syrup|susp|liquid|solution|drops|elixir/.test(hay) || /ibuprofen|paracetamol|amoxicillin|valproate|carbamazepine|risperidone|levetiracetam|prednisolone|tilidine/.test((drug.name || '').toLowerCase())) {
        groups.push('SYRUPS');
      }
      if (/tab|cap|chew|supp|\bpo\b|oral/.test(hay)) groups.push('TABLETS');
    }
    if (!groups.length) groups.push('IV');
    return groups;
  }

  function getStgStrata(ind) {
    if (!ind || !ind.stgDrugId || !ind.stgIndId || !window.HUB_STG_EML || !window.HUB_STG_EML.drugs) return null;
    const stgDrug = window.HUB_STG_EML.drugs.find(d => d.id === ind.stgDrugId);
    if (!stgDrug) return null;
    const stgInd = (stgDrug.indications || []).find(i => i.id === ind.stgIndId) || (stgDrug.indications || [])[0];
    return (stgInd && stgInd.calcRule && Array.isArray(stgInd.calcRule.strata) && stgInd.calcRule.strata.length) ? stgInd.calcRule.strata : null;
  }

  function autoPickStratum(strata, ageMonths) {
    if (!strata || !strata.length) return '';
    if (ui.stratumId && strata.some(s => s.id === ui.stratumId)) return ui.stratumId;
    const am = ageMonths != null ? ageMonths : 36;
    if (am < 1) {
      const neo = strata.find(s => /term|neonate|0.?28|newborn/i.test(s.id + ' ' + s.label) && !/preterm/i.test(s.id + ' ' + s.label));
      if (neo) return neo.id;
    } else if (am < 3) {
      const inf = strata.find(s => /1.?3m|30d|infant|<3m/i.test(s.id + ' ' + s.label));
      if (inf) return inf.id;
    } else {
      const child = strata.find(s => /child|3m.?12y|> ?3m|> ?1m|paed|older/i.test(s.id + ' ' + s.label));
      if (child) return child.id;
    }
    return strata[strata.length - 1].id;
  }

  function computeDrugDose(drug, ind) {
    const rawWCheck = requireWeightSafe(ui.weightKg);
    const rawWt = rawWCheck.valid ? rawWCheck.weightKg : NaN;
    const activeIbw = (ui.useIbw && window.PATIENT_CTX && typeof window.PATIENT_CTX.calcIbw === 'function')
      ? window.PATIENT_CTX.calcIbw(ui.heightCm)
      : null;
    const wtCheck = activeIbw ? requireWeightSafe(activeIbw) : rawWCheck;
    const wt = wtCheck.valid ? wtCheck.weightKg : NaN;
    const ibwApplied = !!(activeIbw && rawWCheck.valid);
    const ibwPrefix = ibwApplied ? `Calculated on IBW (${activeIbw} kg) • ` : '';
    const bsa = getBSA();
    if (!ind) return { status: 'awaiting', reason: 'Select an indication.' };

    if (ind.stgDrugId && ind.stgIndId && window.STG_MODULE && typeof window.STG_MODULE.calculateDose === 'function' && (wtCheck.valid || ind.basis === 'fixed' || ind.basis === 'per_m2')) {
      const strata = getStgStrata(ind);
      const chosenStratum = autoPickStratum(strata, getAgeMonths());
      const stgRes = window.STG_MODULE.calculateDose(ind.stgDrugId, ind.stgIndId, {
        weightKg: String(wt || ui.weightKg),
        ageMonths: getAgeMonths() != null ? String(Math.round(getAgeMonths())) : '',
        stratumId: chosenStratum
      });
      if (stgRes && stgRes.status === 'ok') {
        return {
          status: 'ok',
          dosePerAdmin: stgRes.dosePerAdmin,
          totalDailyDose: stgRes.totalDailyDose,
          frequency: stgRes.frequency,
          maxSingleDose: stgRes.maxSingleDose,
          maxDailyDose: stgRes.maxDailyDose,
          explanation: ibwPrefix + stgRes.explanation,
          capApplied: stgRes.capApplied,
          capNote: stgRes.capNote,
          ibwApplied,
          ibwKg: activeIbw,
          dosesPerDay: ind.dosesPerDay || 1,
          basis: ind.basis
        };
      }
    }

    const basis = ind.basis || 'per_dose';
    const dMin = ind.doseMin;
    const dMax = ind.doseMax != null ? ind.doseMax : dMin;
    const unit = ind.unit || 'mg';
    const dpd = Math.max(1, ind.dosesPerDay || 1);

    if (dMin == null) {
      return { status: 'info_only', reason: 'Refer to source dosing note (non-standard titration rule).' };
    }

    if (basis === 'fixed') {
      const txt = dMin === dMax ? `${fmtNum(dMin)} ${unit}` : `${fmtNum(dMin)}–${fmtNum(dMax)} ${unit}`;
      return {
        status: 'ok',
        dosePerAdmin: txt,
        totalDailyDose: dpd > 1 ? `${fmtNum(dMin * dpd)}–${fmtNum(dMax * dpd)} ${unit}/day` : txt,
        frequency: ind.frequency,
        maxSingleDose: ind.maxSingle || 'Per protocol',
        maxDailyDose: ind.maxDaily || 'Per protocol',
        explanation: `Fixed paediatric dose: ${txt} (${ind.frequency}).`,
        dosesPerDay: dpd,
        basis
      };
    }

    if (basis === 'per_m2') {
      if (!bsa) {
        return { status: 'awaiting', reason: 'Tap Vitals ▾ above and enter Height (cm) to calculate BSA.' };
      }
      const lo = dMin * bsa, hi = dMax * bsa;
      const txt = dMin === dMax ? `${fmtNum(lo)} ${unit}` : `${fmtNum(lo)}–${fmtNum(hi)} ${unit}`;
      return {
        status: 'ok',
        dosePerAdmin: txt,
        totalDailyDose: dpd > 1 ? `${fmtNum(lo * dpd)}–${fmtNum(hi * dpd)} ${unit}/day` : txt,
        frequency: ind.frequency,
        maxSingleDose: ind.maxSingle || 'Per protocol',
        maxDailyDose: ind.maxDaily || 'Per protocol',
        explanation: `BSA = ${bsa.toFixed(2)} m² × ${dMin}${dMax !== dMin ? '–' + dMax : ''} ${unit}/m² = ${txt}.`,
        dosesPerDay: dpd,
        basis
      };
    }

    if (!wtCheck.valid) {
      return { status: 'awaiting', valid: false, reason: wtCheck.error };
    }

    if (basis === 'per_kg_min') {
      const loMin = dMin * wt, hiMin = dMax * wt;
      const loHr = loMin * 60, hiHr = hiMin * 60;
      const txtMin = dMin === dMax ? `${fmtNum(loMin)} ${unit}/min` : `${fmtNum(loMin)}–${fmtNum(hiMin)} ${unit}/min`;
      const txtHr = dMin === dMax ? `${fmtNum(loHr)} ${unit}/hr` : `${fmtNum(loHr)}–${fmtNum(hiHr)} ${unit}/hr`;
      return {
        status: 'ok',
        dosePerAdmin: txtHr,
        totalDailyDose: `${fmtNum(loHr * 24)}${dMax !== dMin ? '–' + fmtNum(hiHr * 24) : ''} ${unit}/24h`,
        frequency: `Continuous IV (${txtMin})`,
        maxSingleDose: ind.maxSingle || 'Titrate to clinical response',
        maxDailyDose: ind.maxDaily || 'Continuous infusion',
        explanation: `${ibwPrefix}${wt} kg × ${dMin}${dMax !== dMin ? '–' + dMax : ''} ${unit}/kg/min = ${txtMin} (= ${txtHr}).`,
        ibwApplied,
        ibwKg: activeIbw,
        uncappedAdultWarn: wt > 40 && !ind.maxObj,
        uncappedWarnNote: (wt > 40 && !ind.maxObj) ? '⚠ Weight > 40 kg with no structured adult ceiling — verify SA STG adult maximum dose before administering.' : '',
        dosesPerDay: 1,
        basis
      };
    }

    if (basis === 'per_kg_hr') {
      const loHr = dMin * wt, hiHr = dMax * wt;
      const txtHr = dMin === dMax ? `${fmtNum(loHr)} ${unit}/hr` : `${fmtNum(loHr)}–${fmtNum(hiHr)} ${unit}/hr`;
      return {
        status: 'ok',
        dosePerAdmin: txtHr,
        totalDailyDose: `${fmtNum(loHr * 24)}${dMax !== dMin ? '–' + fmtNum(hiHr * 24) : ''} ${unit}/24h`,
        frequency: 'Continuous IV infusion',
        maxSingleDose: ind.maxSingle || 'Titrate to effect',
        maxDailyDose: ind.maxDaily || 'Continuous infusion',
        explanation: `${ibwPrefix}${wt} kg × ${dMin}${dMax !== dMin ? '–' + dMax : ''} ${unit}/kg/hr = ${txtHr}.`,
        ibwApplied,
        ibwKg: activeIbw,
        uncappedAdultWarn: wt > 40 && !ind.maxObj,
        uncappedWarnNote: (wt > 40 && !ind.maxObj) ? '⚠ Weight > 40 kg with no structured adult ceiling — verify SA STG adult maximum dose before administering.' : '',
        dosesPerDay: 1,
        basis
      };
    }

    let singleLo, singleHi, dailyLo, dailyHi;
    if (basis === 'per_day') {
      dailyLo = dMin * wt;
      dailyHi = dMax * wt;
      singleLo = dailyLo / dpd;
      singleHi = dailyHi / dpd;
    } else {
      singleLo = dMin * wt;
      singleHi = dMax * wt;
      dailyLo = singleLo * dpd;
      dailyHi = singleHi * dpd;
    }

    function convertToTargetUnit(val, fromUnit, toUnit) {
      const norm = (u) => String(u || '').trim().toLowerCase().replace(/[μµ]g/g, 'mcg').replace(/^units?$/g, 'iu');
      const f = norm(fromUnit);
      const t = norm(toUnit);
      if (f === t) return val;
      const mass = { g: 1e6, mg: 1e3, mcg: 1 };
      if (mass[f] && mass[t]) return val * (mass[f] / mass[t]);
      const units = { mu: 1e6, iu: 1 };
      if (units[f] && units[t]) return val * (units[f] / units[t]);
      const vol = { l: 1e3, ml: 1 };
      if (vol[f] && vol[t]) return val * (vol[f] / vol[t]);
      return null;
    }

    let capApplied = false;
    let capNote = '';
    if (ind.maxObj && ind.maxObj.unit && ind.maxObj.val != null) {
      const converted = convertToTargetUnit(ind.maxObj.val, ind.maxObj.unit, unit);
      const absConverted = ind.maxObj.absMax != null ? convertToTargetUnit(ind.maxObj.absMax, ind.maxObj.unit, unit) : null;
      if (converted != null) {
        const per = ind.maxObj.per || 'dose';
        if (per === 'day' || per === 'kg_day') {
          let cap = per === 'kg_day' ? converted * wt : converted;
          if (absConverted != null) cap = Math.min(cap, absConverted);
          if (dailyHi > cap) {
            capApplied = true;
            capNote = `Capped at ${fmtNum(cap)} ${unit}/day (${ind.maxObj.text})`;
            dailyHi = cap;
            if (dailyLo > cap) dailyLo = cap;
            singleHi = dailyHi / dpd;
            singleLo = Math.min(singleLo, singleHi);
          }
        } else if (per === 'dose' || per === 'kg_dose') {
          let cap = per === 'kg_dose' ? converted * wt : converted;
          if (absConverted != null) cap = Math.min(cap, absConverted);
          if (singleHi > cap) {
            capApplied = true;
            capNote = `Capped at ${fmtNum(cap)} ${unit}/dose (${ind.maxObj.text})`;
            singleHi = cap;
            if (singleLo > cap) singleLo = cap;
            dailyHi = singleHi * dpd;
            dailyLo = Math.min(dailyLo, dailyHi);
          }
        }
      }
    }

    const singleTxt = Math.abs(singleLo - singleHi) < 0.001 ? `${fmtNum(singleLo)} ${unit}` : `${fmtNum(singleLo)}–${fmtNum(singleHi)} ${unit}`;
    const dailyTxt = Math.abs(dailyLo - dailyHi) < 0.001 ? `${fmtNum(dailyLo)} ${unit}/day` : `${fmtNum(dailyLo)}–${fmtNum(dailyHi)} ${unit}/day`;

    let extraCalc = '';
    let ageContraWarn = '';
    if (drug.name.toLowerCase().includes('tilidine')) {
      const drops = Math.min(20, Math.round(wt / 2.5));
      extraCalc = ` • Valoron Drops (2.5 mg/drop): ${drops} drops/dose (max 20 drops)`;
      const ay = getAgeYears();
      if (ay != null && ay < 2) {
        ageContraWarn = '⛔ CONTRAINDICATED < 2 years (severe respiratory depression risk with Tilidine).';
      }
    }
    const uncappedAdultWarn = wt > 40 && !ind.maxObj;
    const uncappedWarnNote = uncappedAdultWarn ? '⚠ Weight > 40 kg with no structured adult ceiling — verify SA STG adult maximum dose before administering.' : '';

    return {
      status: 'ok',
      dosePerAdmin: singleTxt,
      totalDailyDose: dailyTxt,
      frequency: ind.frequency,
      maxSingleDose: ind.maxSingle || 'See reference',
      maxDailyDose: ind.maxDaily || 'See reference',
      capApplied,
      capNote,
      ibwApplied,
      ibwKg: activeIbw,
      uncappedAdultWarn,
      uncappedWarnNote,
      ageContraWarn,
      explanation: `${ibwPrefix}${wt} kg × ${dMin}${dMax !== dMin ? '–' + dMax : ''} ${unit}/kg${basis === 'per_day' ? '/day ÷ ' + dpd + ' doses' : '/dose'} = ${singleTxt}/dose (${dailyTxt}).${extraCalc}`,
      dosesPerDay: dpd,
      basis
    };
  }

  function renderPatientBar() {
    const wt = parseFloat(ui.weightKg);
    const ageYr = getAgeYears();
    const ageMo = getAgeMonths();
    const bsa = getBSA();
    const hs = computeHollidaySegar(wt);

    const ettSize = ageYr != null ? (ageYr < 1 ? '3.0–3.5 mm' : `${Math.min(7.5, Math.round((3.5 + ageYr / 4) * 2) / 2)} mm`) : '—';
    const ettOral = ageYr != null && ageYr >= 1 ? `${(12 + ageYr / 2).toFixed(1)} cm` : (ageYr != null ? '9–11 cm' : '—');
    const minMap = ageMo != null ? (ageMo < 1 ? '45 mmHg' : (ageMo <= 12 ? '50–60 mmHg' : '60–80 mmHg')) : '—';
    const bolus = isFinite(wt) && wt > 0 ? `${Math.min(500, Math.round(wt * 10))}–${Math.min(1000, Math.round(wt * 20))} mL` : '—';
    const defib = isFinite(wt) && wt > 0 ? `${Math.min(200, Math.round(wt * 4))} J` : '—';

    return `
      <div class="bg-white rounded-2xl border border-slate-200 px-3.5 py-2.5 shadow-sm space-y-2">
        <div class="flex flex-wrap items-center gap-2">
          <!-- Weight -->
          <div class="flex items-center gap-1.5">
            <label for="dcWeightInput" class="text-[11px] font-extrabold text-slate-600 uppercase">Wt</label>
            <input id="dcWeightInput" type="text" inputmode="decimal" step="0.1" min="0.4" max="150" value="${esc(ui.weightKg)}"
                   onkeydown="if(event.key==='Enter')this.blur()" onchange="DOSING_CALC.setField('weightKg', this.value, 'dcWeightInput')" placeholder="15"
                   class="w-16 sm:w-20 px-2 py-1 rounded-xl border-2 border-teal-500 bg-teal-50/40 text-sm font-black text-slate-900 text-center focus:outline-none focus:ring-2 focus:ring-teal-500" />
            <span class="text-xs font-extrabold text-slate-500">kg</span>
          </div>

          <div class="h-5 w-px bg-slate-200 hidden sm:block"></div>

          <!-- Age + Compact days | mos | yrs Toggle -->
          <div class="flex items-center gap-1.5 flex-1 min-w-[185px]">
            <label for="dcAgeInput" class="text-[11px] font-extrabold text-slate-600 uppercase">Age</label>
            <input id="dcAgeInput" type="text" inputmode="decimal" step="1" min="0" max="365" value="${esc(ui.ageVal)}"
                   onkeydown="if(event.key==='Enter')this.blur()" onchange="DOSING_CALC.setField('ageVal', this.value, 'dcAgeInput')" placeholder="3"
                   class="w-14 px-2 py-1 rounded-xl border border-slate-300 bg-white text-sm font-black text-slate-900 text-center focus:outline-none focus:ring-2 focus:ring-teal-500" />
            <div class="inline-flex rounded-lg bg-slate-100 p-0.5 text-[10px] font-extrabold">
              ${[['days', 'days'], ['months', 'mos'], ['years', 'yrs']].map(([k, lbl]) => `
                <button type="button" onclick="DOSING_CALC.setField('ageUnit','${k}')"
                        class="px-2 py-0.5 rounded-md transition ${ui.ageUnit === k ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}">${lbl}</button>
              `).join('')}
            </div>
          </div>

          <!-- eGFR (mL/min/1.73m²) -->
          <div class="flex items-center gap-1">
            <label for="dcEgfrInput" class="text-[10px] font-extrabold text-slate-500 uppercase">eGFR</label>
            <input id="dcEgfrInput" type="text" inputmode="decimal" step="1" min="1" max="250" value="${esc(ui.egfr)}"
                   onchange="DOSING_CALC.setField('egfr', this.value, 'dcEgfrInput')" placeholder="opt"
                   class="w-14 px-1.5 py-1 rounded-xl border ${ui.egfr && Number(ui.egfr) < 60 ? 'border-rose-500 bg-rose-50 text-rose-900' : 'border-slate-300 bg-white text-slate-900'} text-xs font-black text-center focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>

          <button type="button" onclick="DOSING_CALC.toggleVitals()"
                  class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700 shrink-0">
            ${ui.showVitals ? 'Vitals ▴' : 'Vitals ▾'}
          </button>
        </div>
        ${(() => {
          const ob = window.PATIENT_CTX ? window.PATIENT_CTX.assessObesity(ui.weightKg, ui.heightCm) : null;
          if (!ob || !ob.flagged) return '';
          return `<div class="px-3 py-2 rounded-xl bg-amber-50 border border-amber-300 text-[11px] font-bold text-amber-950 flex flex-wrap items-center justify-between gap-2">
            <span>⚠ <strong>IBW / Obesity Guardrail:</strong> ${esc(ob.note)}</span>
            ${ob.ibw ? `<button type="button" onclick="DOSING_CALC.applyIbw(${ob.ibw})" class="px-2.5 py-1 rounded-lg bg-amber-700 text-white text-[10px] font-extrabold shrink-0">Use IBW (${ob.ibw} kg)</button>` : ''}
          </div>`;
        })()}

        ${ui.showVitals ? `
          <div class="pt-2 border-t border-slate-100 space-y-2">
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[11px]">
              <div class="px-2 py-1 rounded-lg bg-slate-50"><span class="text-slate-500 font-bold">Maint:</span> <b class="text-teal-800">${hs ? hs.mlHr + ' mL/h' : '—'}</b> <span class="text-[10px] text-slate-400">(${hs ? hs.icu70Hr + ' ICU' : ''})</span></div>
              <div class="px-2 py-1 rounded-lg bg-slate-50"><span class="text-slate-500 font-bold">ETT:</span> <b class="text-slate-900">${ettSize}</b> (${ettOral})</div>
              <div class="px-2 py-1 rounded-lg bg-slate-50"><span class="text-slate-500 font-bold">Defib:</span> <b class="text-rose-700">${defib}</b></div>
              <div class="px-2 py-1 rounded-lg bg-slate-50"><span class="text-slate-500 font-bold">Bolus:</span> <b class="text-slate-900">${bolus}</b></div>
              <div class="px-2 py-1 rounded-lg bg-slate-50 flex items-center gap-1">
                <span class="text-slate-500 font-bold">Ht:</span>
                <input id="dcHeightInput" type="text" inputmode="decimal" step="1" min="30" max="200" value="${esc(ui.heightCm)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="DOSING_CALC.setField('heightCm', this.value, 'dcHeightInput')" placeholder="cm" class="w-12 px-1 py-0.5 rounded border border-slate-300 bg-white text-[11px] font-bold" />
                <span class="text-[10px] font-bold text-teal-800">${bsa ? bsa.toFixed(2) + 'm²' : ''}</span>
              </div>
            </div>
            <div class="text-[10px] text-slate-500 font-semibold">Min MAP: <b class="text-slate-800">${minMap}</b></div>
          </div>
        ` : ''}
        <div class="mt-2 pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
          <span class="text-[10px] font-extrabold uppercase text-slate-500 mr-1">PHC 2026 Appendices:</span>
          <button type="button" onclick="window.STG_MODULE && STG_MODULE.openPhcAppendix('phc_app4_paed_dosing', { weightKg: '${esc(ui.weightKg)}' })" class="px-2 py-0.5 rounded-md bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[10px] font-bold text-emerald-900">App IV: 31 Weight-Band Tables + ARVs</button>
          <button type="button" onclick="window.STG_MODULE && STG_MODULE.openPhcAppendix('phc_app1_asthma_pef', { heightCm: '${esc(ui.heightCm)}' })" class="px-2 py-0.5 rounded-md bg-sky-50 hover:bg-sky-100 border border-sky-200 text-[10px] font-bold text-sky-900">App I: Asthma PEF</button>
          <button type="button" onclick="window.STG_MODULE && STG_MODULE.openPhcAppendix('phc_app2_resp_devices')" class="px-2 py-0.5 rounded-md bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-[10px] font-bold text-indigo-900">App II: Inhalers &amp; Spacers</button>
          <button type="button" onclick="window.STG_MODULE && STG_MODULE.openPhcAppendix('phc_app5_comparative_doses')" class="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 border border-amber-200 text-[10px] font-bold text-amber-900">App V: ICS &amp; Statins</button>
        </div>
      </div>
    `;
  }

  function renderDrugPickerModal(allDrugs) {
    if (!ui.pickerOpen) return '';
    const q = (ui.pickerQuery || '').trim().toLowerCase();

    const filtered = allDrugs.filter(d => {
      if (ui.sourceFilter !== 'ALL' && !(d.sources || []).includes(ui.sourceFilter)) return false;
      if (ui.categoryFilter !== 'ALL' && d.category !== ui.categoryFilter) return false;
      if (ui.pickerGroup !== 'ALL' && !classifyDrugGroups(d).includes(ui.pickerGroup)) return false;
      if (!q) return true;
      const aliases = getBrandAliases(d).join(' ');
      const hay = `${d.name} ${d.brands || ''} ${aliases} ${d.category} ${(d.indications || []).map(i => i.indication + ' ' + i.route).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });

    return `
      <div class="fixed inset-0 z-[80] bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4" onclick="if(event.target===this) DOSING_CALC.closePicker()">
        <div class="bg-white w-full sm:max-w-xl rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[88vh] flex flex-col overflow-hidden">
          <div class="p-3.5 border-b border-slate-200 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-sm font-black text-slate-900">Select Drug (${filtered.length} / ${allDrugs.length})</span>
              <button type="button" onclick="DOSING_CALC.closePicker()" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-700">Close ✕</button>
            </div>
            <input id="dcPickerSearch" type="search" value="${esc(ui.pickerQuery)}"
                   oninput="DOSING_CALC.setField('pickerQuery', this.value, 'dcPickerSearch')"
                   placeholder="Search generic or SA brand (Panado, Brufen, Rocephin, Augmentin)…"
                   class="w-full px-3.5 py-2 rounded-xl border-2 border-teal-500 bg-slate-50 focus:bg-white text-sm font-semibold text-slate-900 focus:outline-none" />
            <div class="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100">
              ${[['ALL', 'All'], ['SYRUPS', 'Syrups'], ['TABLETS', 'Tablets'], ['IV', 'IV / Infusions']].map(([k, lbl]) => `
                <button type="button" onclick="DOSING_CALC.setField('pickerGroup','${k}')"
                        class="py-1 rounded-lg text-[11px] font-extrabold transition ${ui.pickerGroup === k ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-600'}">${lbl}</button>
              `).join('')}
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              ${[['ALL', 'All Sources'], ['STG', 'SA STG'], ['BARA_PICU', 'Bara PICU'], ['NEURO_CLINIC', 'Neuro'], ['APLS_7E', 'APLS']].map(([k, lbl]) => `
                <button type="button" onclick="DOSING_CALC.setField('sourceFilter','${k}')"
                        class="px-2 py-0.5 rounded-md text-[10px] font-extrabold transition ${ui.sourceFilter === k ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">${lbl}</button>
              `).join('')}
              <select onchange="DOSING_CALC.setField('categoryFilter', this.value)" class="ml-auto px-2 py-0.5 rounded-md border border-slate-200 bg-slate-50 text-[10px] font-bold text-slate-700 max-w-[200px]">
                <option value="ALL">All 12 Categories</option>
                ${[...new Set(allDrugs.map(x => x.category))].sort().map(c => `<option value="${esc(c)}" ${ui.categoryFilter === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="overflow-y-auto divide-y divide-slate-100 px-2 py-1 flex-1">
            ${filtered.map(d => {
              const aliases = getBrandAliases(d);
              const dnc = isDrugDoNotCrush(d);
              const isSel = d.id === ui.selectedDrugId;
              return `
                <button type="button" onclick="DOSING_CALC.selectDrug('${esc(d.id)}')"
                        class="w-full text-left px-3 py-2.5 rounded-xl transition ${isSel ? 'bg-teal-50 text-teal-950' : 'hover:bg-slate-50 text-slate-900'}">
                  <div class="flex items-center justify-between gap-2">
                    <div class="min-w-0">
                      <span class="text-xs font-black">${esc(d.name)}</span>
                      ${aliases.length ? `<span class="text-[11px] font-semibold text-teal-700 ml-1.5">(${esc(aliases.slice(0, 3).join(', '))})</span>` : ''}
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                      ${dnc ? `<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 text-[9px] font-black">DO NOT CRUSH</span>` : ''}
                      ${d.renalAdjust ? `<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-[9px] font-black">RA</span>` : ''}
                      ${(d.sources || []).includes('STG') ? `<span class="px-1.5 py-0.5 rounded bg-teal-100 text-teal-900 text-[9px] font-extrabold">STG</span>` : ''}
                      ${(d.sources || []).includes('BARA_PICU') ? `<span class="px-1.5 py-0.5 rounded bg-slate-200 text-slate-800 text-[9px] font-extrabold">PICU</span>` : ''}
                      ${(d.sources || []).includes('NEURO_CLINIC') ? `<span class="px-1.5 py-0.5 rounded bg-slate-200 text-slate-800 text-[9px] font-extrabold">NEURO</span>` : ''}
                      ${(d.sources || []).includes('APLS_7E') ? `<span class="px-1.5 py-0.5 rounded bg-slate-200 text-slate-800 text-[9px] font-extrabold">APLS</span>` : ''}
                    </div>
                  </div>
                  <div class="text-[10px] text-slate-500 truncate mt-0.5">${esc(d.category)} • ${(d.indications || []).length} indication${(d.indications || []).length > 1 ? 's' : ''}</div>
                </button>
              `;
            }).join('') || `<div class="p-6 text-xs text-slate-500 text-center">No matching drug or SA brand found.</div>`}
          </div>
        </div>
      </div>
    `;
  }

  function renderDrugsTab() {
    const F = getFormulary();
    const allDrugs = F.drugs || [];
    const activeDrug = allDrugs.find(d => d.id === ui.selectedDrugId) || allDrugs[0];
    const inds = (activeDrug && activeDrug.indications) || [];
    const activeInd = inds[ui.selectedIndIdx] || inds[0];
    const res = activeDrug && activeInd ? computeDrugDose(activeDrug, activeInd) : { status: 'awaiting', reason: 'Select a drug.' };
    const aliases = activeDrug ? getBrandAliases(activeDrug) : [];
    const dnc = activeDrug ? isDrugDoNotCrush(activeDrug) : false;
    const strata = getStgStrata(activeInd);
    const chosenStratum = strata ? autoPickStratum(strata, getAgeMonths()) : '';

    // Age-specific warning check (e.g. Ibuprofen < 3 months, Promethazine < 2 years)
    const ageMo = getAgeMonths();
    let ageWarning = '';
    if (activeDrug && ageMo != null) {
      const dn = activeDrug.name.toLowerCase();
      if (dn.includes('ibuprofen') && ageMo < 3) ageWarning = 'Ibuprofen is contraindicated in infants < 3 months of age (SA STG).';
      else if (dn.includes('promethazine') && ageMo < 24) ageWarning = 'Promethazine is contraindicated in children < 2 years (respiratory depression risk, SA STG).';
      else if (dn.includes('ceftriaxone') && ageMo < 1) ageWarning = 'Avoid Ceftriaxone in neonates < 28 days (bilirubin displacement / calcium precipitation — use Cefotaxime per SA STG).';
      else if (dn.includes('aspirin') && ageMo < 144 && !/kawasaki|rheumatic/i.test((activeInd && activeInd.indication) || '')) ageWarning = 'Avoid Aspirin in children < 12 years unless specifically indicated (Reye syndrome risk).';
      else if (dn.includes('codeine') && ageMo < 144) ageWarning = 'CONTRAINDICATED in children < 12 years (and post-tonsillectomy/adenoidectomy < 18 years) due to CYP2D6 respiratory depression risk.';
    }
    const wtNum = parseFloat(ui.weightKg);
    if (activeDrug && isFinite(wtNum) && activeDrug.name.toLowerCase().includes('artesunate')) {
      if (wtNum < 20 && activeInd && activeInd.doseMin === 2.4) ageWarning = 'Patient is < 20 kg: switch to the < 20 kg Artesunate indication (3 mg/kg/dose, SA STG Sec 8.9.2).';
      else if (wtNum >= 20 && activeInd && activeInd.doseMin === 3) ageWarning = 'Patient is ≥ 20 kg: switch to the ≥ 20 kg Artesunate indication (2.4 mg/kg/dose, SA STG Sec 8.9.2).';
    }

    const converter = window.STG_STOCK && typeof window.STG_STOCK.renderCompactSections === 'function'
      ? window.STG_STOCK.renderCompactSections(res, activeDrug ? activeDrug.id : '', String(ui.selectedIndIdx), ui.weightKg, activeDrug, activeInd)
      : { sectionsHtml: '', pinnedHtml: '' };

    return `
      <div class="space-y-2.5 pb-4">
        ${!requireWeightSafe(ui.weightKg).valid && window.HUB_CALC && window.HUB_CALC.renderInlineWeightUnlock ? window.HUB_CALC.renderInlineWeightUnlock({
          id: 'dcUnlock',
          title: 'Enter Patient Weight to Unlock Weight-Based Drug Dosing',
          error: requireWeightSafe(ui.weightKg).error,
          value: ui.weightKg,
          onSubmit: "DOSING_CALC.setField('weightKg', this.value)"
        }) : ''}
        <!-- Smart Drug Selector Bar -->
        <div class="bg-white rounded-2xl border border-slate-200 p-3 shadow-sm space-y-2">
          <button type="button" onclick="DOSING_CALC.openPicker()"
                  class="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 hover:bg-teal-50/60 border border-slate-200 hover:border-teal-400 transition">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-base font-black text-slate-900 truncate">${esc(activeDrug ? activeDrug.name : 'Select Drug')}</span>
                ${activeInd && activeInd.source === 'BARA_PICU'
                  ? `<span class="px-1.5 py-0.5 rounded bg-slate-800 text-white text-[9px] font-extrabold">Bara PICU</span>`
                  : activeInd && activeInd.source === 'NEURO_CLINIC'
                  ? `<span class="px-1.5 py-0.5 rounded bg-slate-800 text-white text-[9px] font-extrabold">Neuro</span>`
                  : activeInd && activeInd.source === 'APLS_7E'
                  ? `<span class="px-1.5 py-0.5 rounded bg-slate-800 text-white text-[9px] font-extrabold">APLS 7e</span>`
                  : `<span class="px-1.5 py-0.5 rounded bg-teal-700 text-white text-[9px] font-extrabold">SA STG</span>`}
                ${dnc ? `<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 text-[9px] font-black">DO NOT CRUSH</span>` : ''}
                ${activeDrug && activeDrug.renalAdjust ? `<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-[9px] font-black">RA</span>` : ''}
              </div>
              <div class="text-[11px] text-slate-500 truncate mt-0.5">
                ${aliases.length ? `Brands: ${esc(aliases.slice(0, 4).join(', '))} • ` : ''}Tap to search ${allDrugs.length} drugs (generic or SA brand)
              </div>
            </div>
            <span class="px-2.5 py-1 rounded-lg bg-teal-700 text-white text-[11px] font-extrabold shrink-0">Change ▾</span>
          </button>

          ${inds.length > 1 || strata ? `
            <div class="grid grid-cols-1 ${inds.length > 1 && strata ? 'sm:grid-cols-2' : ''} gap-1.5">
              ${inds.length > 1 ? `
                <select onchange="DOSING_CALC.selectIndication(Number(this.value))" class="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800">
                  ${inds.map((ind, idx) => `<option value="${idx}" ${idx === ui.selectedIndIdx ? 'selected' : ''}>[${ind.source === 'BARA_PICU' ? 'PICU' : ind.source === 'NEURO_CLINIC' ? 'Neuro' : ind.source === 'APLS_7E' ? 'APLS' : 'STG'}] ${esc(ind.indication)} (${esc(ind.route)})</option>`).join('')}
                </select>
              ` : ''}
              ${strata ? `
                <select onchange="DOSING_CALC.setField('stratumId', this.value)" class="w-full px-2.5 py-1.5 rounded-xl border border-teal-300 bg-teal-50/50 text-xs font-bold text-teal-950">
                  ${strata.map(s => `<option value="${esc(s.id)}" ${s.id === chosenStratum ? 'selected' : ''}>Age rule: ${esc(s.label)}</option>`).join('')}
                </select>
              ` : ''}
            </div>
          ` : ''}

          ${ageWarning ? `<div class="px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-300 text-[11px] font-extrabold text-rose-900">⛔ ${esc(ageWarning)}</div>` : ''}
          ${(() => {
            const renal = (window.PATIENT_CTX && activeDrug && ui.egfr) ? window.PATIENT_CTX.checkRenalDrug(activeDrug.name, ui.egfr) : null;
            if (!renal) return '';
            const cls = renal.severity === 'critical' ? 'bg-rose-600 text-white border-rose-700' : 'bg-rose-50 text-rose-950 border-rose-300';
            return `<div class="px-3 py-2 rounded-xl border ${cls} text-[11px] font-extrabold leading-snug">⚠ ${esc(renal.message)}</div>`;
          })()}
          ${(() => {
            const neo = (window.PATIENT_CTX && activeDrug) ? window.PATIENT_CTX.checkNeonatalDrug(activeDrug.name, ui.ageVal, ui.ageUnit) : null;
            if (!neo) return '';
            const cls = neo.severity === 'critical'
              ? 'bg-rose-600 text-white border-rose-700'
              : (neo.severity === 'warning' ? 'bg-amber-50 text-amber-950 border-amber-300' : 'bg-teal-50 text-teal-950 border-teal-200');
            return `<div class="px-3 py-2 rounded-xl border ${cls} text-[11px] font-extrabold leading-snug">${neo.severity === 'critical' ? '⛔' : '👶'} ${esc(neo.message)}</div>`;
          })()}
          ${(() => {
            const ciAlerts = (window.PATIENT_CTX && activeDrug) ? window.PATIENT_CTX.checkContraindications(activeDrug.name) : [];
            const infSafe = (window.PATIENT_CTX && activeDrug) ? window.PATIENT_CTX.getInfusionSafety(activeDrug.name) : null;
            return [
              ...ciAlerts.map(a => `<div class="px-3 py-2 rounded-xl bg-rose-600 text-white border border-rose-700 text-[11px] font-extrabold leading-snug">⛔ ${esc(a.message)}</div>`),
              infSafe ? `<div class="px-3 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-[11px] font-bold text-indigo-950 leading-snug">💉 <strong>Infusion &amp; Flush Safety:</strong> ${esc(infSafe)}</div>` : ''
            ].join('');
          })()}
          ${activeDrug && activeDrug.safetyWarning ? `<div class="px-3 py-2 rounded-xl bg-amber-50 border border-amber-300 text-[11px] font-bold text-amber-950 leading-snug">⚠️ ${esc(activeDrug.safetyWarning)}</div>` : ''}
          ${res.ageContraWarn ? `<div class="px-3 py-2 rounded-xl bg-rose-600 text-white border border-rose-700 text-[11px] font-extrabold leading-snug">${esc(res.ageContraWarn)}</div>` : ''}
          ${res.uncappedAdultWarn ? `<div class="px-3 py-2 rounded-xl bg-amber-100 border border-amber-400 text-[11px] font-extrabold text-amber-950 leading-snug">${esc(res.uncappedWarnNote)}</div>` : ''}
          ${res.ibwApplied ? `<div class="px-3 py-1.5 rounded-xl bg-teal-50 border border-teal-300 text-[11px] font-extrabold text-teal-900">✓ Calculated on IBW (${esc(res.ibwKg)} kg)</div>` : ''}
          ${res.status === 'info_only' ? `
            <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-300 space-y-2.5">
              <div class="text-xs font-extrabold text-teal-950">Weight-Band / Fixed-Table Regimen — No Single mg/kg Formula</div>
              <div class="text-xs font-semibold text-teal-900 leading-relaxed">${esc(activeInd && activeInd.doseText ? activeInd.doseText : res.reason)}${activeInd && activeInd.notes ? ' — ' + esc(activeInd.notes) : ''}</div>
              <button type="button" onclick="HUB.navigate('hiv-tb')" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold shadow-sm transition">
                Open in SA HIV &amp; TB Prescriber →
              </button>
            </div>
          ` : (res.status !== 'ok' ? `<div class="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900">${esc(res.reason)} ${activeInd && activeInd.notes ? '— ' + esc(activeInd.notes) : ''}</div>` : '')}
        </div>

        <!-- Sections 1 & 2: STG Target Dose + What I Have On Hand (hidden for weight-band null-dose cards) -->
        ${res.status === 'info_only' ? '' : converter.sectionsHtml}

        <!-- Pinned High-Contrast Live Administer Card -->
        ${res.status === 'info_only' ? '' : converter.pinnedHtml}
        ${res.status === 'ok' ? `
          <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-teal-50 border border-teal-200 text-xs">
            <div class="space-y-0.5">
              <div class="font-semibold text-teal-900">${(window.WARD_BEDS_MODULE && window.WARD_BEDS_MODULE.hasFlag('Renal') && activeDrug && activeDrug.renalAdjust) ? '⚠️ Renal Flag Active on Bed — Verify renal dose adjustment!' : 'Ready to prescribe for ' + esc(ui.weightKg) + ' kg' + (ui.useIbw ? ' (IBW)' : ' (Actual Wt)')}</div>
              <div class="text-[10px] font-mono text-teal-800">${esc(activeInd && activeInd.doseText ? activeInd.doseText : '')} × ${esc(ui.weightKg)} kg${res && res.maxCapApplied ? ' (Adult/Max Cap Applied: ' + esc(res.maxCapApplied) + ')' : ''}</div>
            </div>
            <button type="button" onclick="DOSING_CALC.copyWardOrder()" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-bold text-[11px]">Copy Ward Order (mg / mL)</button>
          </div>
          ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox([
            `Drug: ${activeDrug ? activeDrug.name : 'Selected Drug'} — ${activeInd && activeInd.label ? activeInd.label : 'Standard Indication'}`,
            `Formula: ${activeInd && activeInd.doseText ? activeInd.doseText : 'Weight-based'} × ${res.ibwApplied ? res.ibwKg + ' kg (IBW)' : ui.weightKg + ' kg (Actual Wt)'}`,
            res.singleDoseLow != null ? `Calculated Single Dose: ${res.singleDoseLow}${res.singleDoseHigh && res.singleDoseHigh !== res.singleDoseLow ? '–' + res.singleDoseHigh : ''} ${res.unit || 'mg'} (${res.freq || 'per protocol'})` : null,
            res.dailyDoseLow != null ? `Total Daily Dose: ${res.dailyDoseLow}${res.dailyDoseHigh && res.dailyDoseHigh !== res.dailyDoseLow ? '–' + res.dailyDoseHigh : ''} ${res.unit || 'mg'}/day` : null,
            `Volume Conversion (mg → mL): Target dose ÷ Stock concentration (mg/mL) = mL to draw up`
          ], [res.maxCapApplied ? 'Adult/Max Cap Applied: ' + res.maxCapApplied : null, res.ibwApplied ? 'IBW Adjustment Applied' : null, 'HUB_CALC 0.4–130 kg']) : ''}
          ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA STG/EML Jul 2026 • SA PHC 2025–2029 • Bara Formulary') : ''}
        ` : ''}

        <!-- SA STG vs Bara PICU / APLS 7e / Neurodev Clinic Protocol Variances -->
        ${activeDrug && Array.isArray(activeDrug.sourceVariances) && activeDrug.sourceVariances.length ? `
          <details class="bg-white rounded-2xl border border-slate-200 p-3 shadow-sm">
            <summary class="text-xs font-black text-slate-900 cursor-pointer flex items-center justify-between">
              <span>Protocol Comparison: SA STG vs. ${activeDrug.sources.filter(s => s !== 'STG').join(' / ') || 'Secondary Sources'}</span>
              <span class="text-[10px] font-bold text-teal-700">View Variances ▾</span>
            </summary>
            <div class="mt-2.5 space-y-2 text-[11px]">
              <div class="px-2.5 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-950 font-semibold">${esc(activeDrug.sourceVariances[0].priority)}</div>
              <div class="space-y-1.5">
                ${activeDrug.sourceVariances[0].comparisons.map(c => `
                  <div class="p-2 rounded-lg bg-slate-50 border border-slate-200">
                    <div class="font-extrabold text-slate-800">${esc(c.sourceLabel)}</div>
                    <div class="text-slate-600 mt-0.5">${esc(c.summary)}</div>
                  </div>
                `).join('')}
              </div>
              <div class="text-slate-600 italic leading-relaxed"><b class="not-italic text-slate-800">Why protocols differ:</b> ${esc(activeDrug.sourceVariances[0].rationale)}</div>
            </div>
          </details>
        ` : ''}

        <!-- Special Reference Tables (Risperidone & Methylphenidate) -->
        ${activeDrug && activeDrug.name.toLowerCase().includes('risperidone') && F.risperidoneTable ? `
          <details class="bg-white rounded-2xl border border-slate-200 p-3 shadow-sm">
            <summary class="text-xs font-black text-slate-900 cursor-pointer">Risperidone Drops Table (1 mg/mL Syrup) ▾</summary>
            <div class="overflow-x-auto max-h-60 overflow-y-auto mt-2">
              <table class="w-full text-[11px] border-collapse">
                <thead class="bg-slate-900 text-white sticky top-0">
                  <tr>
                    <th class="p-1.5 text-left">Weight</th>
                    <th class="p-1.5 text-center">Day 1–2</th>
                    <th class="p-1.5 text-center">Day 3–7</th>
                    <th class="p-1.5 text-center">Day 8–14</th>
                    <th class="p-1.5 text-center">Day 15+</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  ${F.risperidoneTable.map(r => {
                    const wtNum = parseFloat(ui.weightKg) || 0;
                    const isMatch = wtNum > 0 && Math.abs(r[0] - wtNum) <= 1;
                    return `<tr class="${isMatch ? 'bg-teal-100 font-black text-teal-950' : ''}">
                      <td class="p-1.5 font-bold">${r[0]} kg ${isMatch ? '←' : ''}</td>
                      <td class="p-1.5 text-center">${r[1]} mL (${r[2]}d)</td>
                      <td class="p-1.5 text-center">${r[3]} mL (${r[4]}d)</td>
                      <td class="p-1.5 text-center">${r[5]} mL (${r[6]}d)</td>
                      <td class="p-1.5 text-center">${r[7]} mL (${r[8]}d)</td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </details>
        ` : ''}

        ${activeDrug && activeDrug.name.toLowerCase().includes('methylphenidate') && F.methylphenidateConversion ? `
          <details class="bg-white rounded-2xl border border-slate-200 p-3 shadow-sm">
            <summary class="text-xs font-black text-slate-900 cursor-pointer">Methylphenidate SA → Modified-Release (SA STG Jul 2026 EML) ▾</summary>
            <table class="w-full text-xs border-collapse mt-2">
              <thead class="bg-slate-900 text-white">
                <tr><th class="p-2 text-left">Short-Acting Dose</th><th class="p-2 text-left">Modified-Release Dose (EML)</th></tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                ${F.methylphenidateConversion.map(r => `<tr><td class="p-2 font-semibold">${esc(r.sa)}</td><td class="p-2 font-extrabold text-teal-900">${esc(r.pr)}</td></tr>`).join('')}
              </tbody>
            </table>
          </details>
        ` : ''}

        ${renderDrugPickerModal(allDrugs)}
      </div>
    `;
  }

  function renderInotropesTab() {
    const wCheck = requireWeightSafe(ui.weightKg);
    const wt = wCheck.valid ? wCheck.weightKg : NaN;
    const ino = BARA_INOTROPES.find(x => x.id === ui.inoDrug) || BARA_INOTROPES[0];
    const dose = parseFloat(String(ui.inoDose || '').replace(',', '.'));
    const valid = wCheck.valid && isFinite(dose) && dose > 0;
    const mlHr = valid ? (dose * wt * 60) / ino.divisor : null;

    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-4">
        <div>
          <h3 class="text-sm font-black text-slate-900">CHBAH (Bara) PICU Inotrope Infusion Calculator</h3>
          <p class="text-[11px] text-slate-500">Formula: <code>mL/hr = (mcg/kg/min × wt × 60) ÷ divisor</code></p>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div class="lg:col-span-6 space-y-2.5">
            <select onchange="DOSING_CALC.selectInotrope(this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold">
              ${BARA_INOTROPES.map(x => `<option value="${x.id}" ${x.id === ino.id ? 'selected' : ''}>${esc(x.name)} — ${esc(x.dilution)}</option>`).join('')}
            </select>
            <div>
              <label class="text-[11px] font-extrabold text-slate-700">Dose (mcg/kg/min) • Typical: ${esc(ino.range)}</label>
              <input id="dcInoDose" type="text" inputmode="decimal" step="any" min="0" value="${esc(ui.inoDose)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="DOSING_CALC.setField('inoDose', this.value, 'dcInoDose')" class="w-full mt-0.5 px-3 py-2 rounded-xl border-2 border-teal-500 text-base font-black">
            </div>
            <div class="p-2.5 rounded-xl bg-slate-50 text-xs text-slate-700">
              <b>${esc(ino.dilution)}</b> • ${ino.concMcgMl} mcg/mL (÷ ${ino.divisor})
            </div>
          </div>
          <div class="lg:col-span-6 space-y-2.5">
            <div class="p-4 rounded-2xl bg-slate-900 text-white text-center">
              <div class="text-[10px] font-extrabold uppercase text-teal-400">Infusion Pump Rate</div>
              <div class="text-3xl font-black text-teal-300 mt-0.5">${mlHr != null ? (mlHr < 1 ? mlHr.toFixed(2) : mlHr.toFixed(1)) + ' mL/hr' : '—'}</div>
              <div class="text-[11px] text-slate-300 mt-0.5">${valid ? `${dose} × ${wt} kg × 60 ÷ ${ino.divisor}` : 'Enter weight and target dose'}</div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 text-[11px] font-mono space-y-1">
              ${BARA_INOTROPES.map(x => {
                const d = parseFloat(x.defaultDose);
                const r = isFinite(wt) && wt > 0 ? ((d * wt * 60) / x.divisor) : null;
                return `<div class="flex justify-between"><span>${esc(x.name.split('—')[0].trim())} (${d}):</span><b class="text-teal-800">${r != null ? (r < 1 ? r.toFixed(2) : r.toFixed(1)) + ' mL/hr' : '—'}</b></div>`;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderResusTab() {
    const wCheck = requireWeightSafe(ui.weightKg);
    const wt = wCheck.valid ? wCheck.weightKg : NaN;
    const ok = wCheck.valid;
    const actHb = parseFloat(ui.actualHb), desHb = parseFloat(ui.desiredHb);
    const hbOk = ok && isFinite(actHb) && isFinite(desHb) && desHb > actHb;
    const packedCells = hbOk ? Math.round((desHb - actHb) * wt * 4) : null;
    const wholeBlood = hbOk ? Math.round((desHb - actHb) * wt * 6) : null;

    const resusRows = [
      ['Adrenaline (1:10,000)', '10 mcg/kg IV/IO (0.1 mL/kg, max 1 mg)', ok ? `${fmtNum(Math.min(1000, wt * 10))} mcg (${fmtNum(Math.min(10, wt * 0.1))} mL)` : '—'],
      ['Amiodarone (VF/VT)', '5 mg/kg IV over 3 min', ok ? `${fmtNum(Math.min(300, wt * 5))} mg` : '—'],
      ['Adenosine (SVT 1st / 2nd)', '0.1 → 0.2 mg/kg rapid IV push', ok ? `${fmtNum(Math.min(6, wt * 0.1))} → ${fmtNum(Math.min(12, wt * 0.2))} mg` : '—'],
      ['Atropine', '0.02 mg/kg IV (min 0.1, max 0.5 mg)', ok ? `${fmtNum(Math.min(0.5, Math.max(0.1, wt * 0.02)))} mg` : '—'],
      ['Lignocaine (20 mg/mL)', '1 mg/kg IV', ok ? `${fmtNum(wt)} mg (${fmtNum(wt / 20)} mL)` : '—'],
      ['Sodium Bicarbonate 8.5%', '1–2 mEq/kg IV diluted 1:1', ok ? `${fmtNum(wt)}–${fmtNum(wt * 2)} mEq` : '—'],
      ['Calcium Chloride 10%', '0.2 mL/kg IV slowly (max 10 mL)', ok ? `${fmtNum(Math.min(10, wt * 0.2))} mL` : '—'],
      ['10% Dextrose (SA STG)', '2 mL/kg IV bolus', ok ? `${fmtNum(wt * 2)} mL` : '—'],
      ['Defib / Cardioversion', '4 J/kg • Sync 1 → 2 J/kg (max 200 J)', ok ? `${Math.min(200, Math.max(1, Math.round(wt * 4)))} J | Sync ${Math.min(200, Math.max(1, Math.round(wt)))}→${Math.min(200, Math.max(2, Math.round(wt * 2)))} J` : '—']
    ];

    const hyperKRows = [
      ['10% Calcium Chloride', '0.2 mL/kg IV slowly', ok ? `${fmtNum(Math.min(10, wt * 0.2))} mL` : '—'],
      ['10% Calcium Gluconate', '0.5 mL/kg IV slowly', ok ? `${fmtNum(Math.min(10, wt * 0.5))} mL` : '—'],
      ['Salbutamol IV', '4 mcg/kg IV over 20 min', ok ? `${fmtNum(wt * 4)} mcg` : '—'],
      ['Actrapid + 25% Dextrose', '0.1 IU/kg IV + 2 mL/kg 25% D/W', ok ? `${fmtNum(wt * 0.1)} IU + ${fmtNum(wt * 2)} mL` : '—'],
      ['Kayexalate (Chronic)', '1–2 g/kg PR Q6H', ok ? `${fmtNum(wt)}–${fmtNum(wt * 2)} g PR` : '—']
    ];

    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
          <h3 class="text-sm font-black text-slate-900">Bara Paediatric Resuscitation Sheet (${ok ? wt + ' kg' : 'Enter weight'})</h3>
          <div class="divide-y divide-slate-100 text-xs">
            ${resusRows.map(([name, rule, calc]) => `
              <div class="py-1.5 flex items-center justify-between gap-2">
                <div><div class="font-extrabold text-slate-900">${esc(name)}</div><div class="text-[10px] text-slate-500">${esc(rule)}</div></div>
                <span class="px-2 py-0.5 rounded-lg bg-teal-50 text-teal-900 font-black shrink-0">${esc(calc)}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="lg:col-span-5 space-y-3">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2.5">
            <h3 class="text-sm font-black text-slate-900">Blood Transfusion (Bara Formula)</h3>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="text-[10px] font-bold text-slate-500">Actual Hb (g/dL)</label>
                <input id="dcActHb" type="text" inputmode="decimal" step="0.1" value="${esc(ui.actualHb)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="DOSING_CALC.setField('actualHb', this.value, 'dcActHb')" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm font-bold">
              </div>
              <div>
                <label class="text-[10px] font-bold text-slate-500">Desired Hb (g/dL)</label>
                <input id="dcDesHb" type="text" inputmode="decimal" step="0.1" value="${esc(ui.desiredHb)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="DOSING_CALC.setField('desiredHb', this.value, 'dcDesHb')" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm font-bold">
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs">
              <div class="p-2.5 rounded-xl bg-slate-900 text-white">
                <div class="text-[10px] font-bold text-teal-400">Packed Red Cells (×4)</div>
                <div class="text-lg font-black">${packedCells != null ? packedCells + ' mL' : '—'}</div>
              </div>
              <div class="p-2.5 rounded-xl bg-slate-100 text-slate-900">
                <div class="text-[10px] font-bold text-slate-500">Whole Blood (×6)</div>
                <div class="text-lg font-black">${wholeBlood != null ? wholeBlood + ' mL' : '—'}</div>
              </div>
            </div>
            <div class="text-[11px] text-slate-600">FFP / Platelets: <b>${ok ? Math.round(wt * 20) + ' mL' : '20 mL/kg'}</b> IV</div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
            <h3 class="text-sm font-black text-slate-900">Hyperkalaemia (Bara PICU)</h3>
            <p class="text-[11px] font-bold text-rose-700">Stop K+ infusions. Treat if &gt;5.5 mmol/L (Neonates &gt;6.5).</p>
            <div class="divide-y divide-slate-100 text-xs">
              ${hyperKRows.map(([n, r, c]) => `
                <div class="py-1.5 flex items-center justify-between gap-2">
                  <div><b class="text-slate-900">${esc(n)}</b> <span class="text-slate-500">(${esc(r)})</span></div>
                  <span class="font-black text-teal-900 shrink-0">${esc(c)}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderLevelsTab() {
    const levels = getFormulary().nhlsLevels || [];
    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
        <h3 class="text-sm font-black text-slate-900">NHLS Therapeutic Drug Levels (CHBAH PICU)</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left border-collapse">
            <thead>
              <tr class="bg-slate-100 text-slate-800 border-b border-slate-200">
                <th class="py-2 px-2.5 font-extrabold">Medication</th>
                <th class="py-2 px-2.5 font-extrabold">Target Range</th>
                <th class="py-2 px-2.5 font-extrabold">Sample Timing</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              ${levels.map(l => `
                <tr>
                  <td class="py-2 px-2.5 font-extrabold text-slate-900">${esc(l.drug)}</td>
                  <td class="py-2 px-2.5 font-bold text-teal-800">${esc(l.level)}</td>
                  <td class="py-2 px-2.5 text-slate-700">${esc(l.timing)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderInner() {
    const meta = getFormulary().meta || {};
    const tabs = [
      { id: 'drugs',     label: `Drugs (${(getFormulary().drugs || []).length})` },
      { id: 'inotropes', label: 'Inotropes' },
      { id: 'resus',     label: 'Resus & Blood' },
      { id: 'levels',    label: 'Levels' }
    ];
    let body = '';
    if (ui.subTab === 'drugs') body = renderDrugsTab();
    else if (ui.subTab === 'inotropes') body = renderInotropesTab();
    else if (ui.subTab === 'resus') body = renderResusTab();
    else body = renderLevelsTab();

    return `
      <div class="max-w-3xl mx-auto space-y-2.5">
        <!-- Slim Single-Row Header + Sub-Tabs -->
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <div class="flex flex-wrap items-center gap-2"><h2 class="text-base sm:text-lg font-black text-slate-900 tracking-tight">Paediatric Dosing Calculator</h2>${window.PATIENT_CTX ? window.PATIENT_CTX.auditBadge('SA STG 5th Ed • Bara PICU • APLS 7e', 'Dec 2026') : ''}</div>
            <span class="px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 text-[10px] font-extrabold">STG + Bara</span>
          </div>
          <div class="inline-flex rounded-xl bg-slate-200/80 p-0.5 gap-0.5">
            ${tabs.map(t => `
              <button type="button" onclick="DOSING_CALC.setSubTab('${t.id}')"
                      class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition ${ui.subTab === t.id ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}">${esc(t.label)}</button>
            `).join('')}
          </div>
        </div>

        ${renderPatientBar()}
        ${body}
      </div>
    `;
  }

  function rerender(focusId) {
    const root = document.getElementById('dosingCalcRoot');
    if (root) {
      root.innerHTML = renderInner();
      if (window.lucide) window.lucide.createIcons();
    } else if (window.HUB && typeof window.HUB.render === 'function') {
      window.HUB.render();
    }
    if (focusId) {
      const el = document.getElementById(focusId);
      if (el) {
        el.focus();
        try { el.setSelectionRange(el.value.length, el.value.length); } catch (e) {}
      }
    }
  }

  function renderView() {
    return `<div id="dosingCalcRoot">
      <div id="chbah-safety-banner-dosing" class="mb-3 p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <strong>🛡️ Renal/TDM &amp; 10-Fold Safety Guardrail (CHBAH 2024):</strong>
          Schwartz eGFR (SI: <code>36.5 × H / SCr µmol/L</code>) is <strong>invalid in AKI &amp; SAM</strong> — check daily SCr &amp; Vancomycin/Amikacin pre-3rd dose TDM troughs.
        </div>
        <button type="button" onclick="setView('chbah-2024');if(window.CHBAH_MODULE)CHBAH_MODULE.setSubtab('calculators')"
          class="px-2.5 py-1 rounded-lg bg-amber-700 text-white font-extrabold shrink-0">CHBAH Safety Calculators →</button>
      </div>${renderInner()}</div>`;
  }

  window.DOSING_CALC = {
    renderView,
    computeDrugDoseForTest(drug, ind, wtKg) { const prev = ui.weightKg; ui.weightKg = String(wtKg); const r = computeDrugDose(drug, ind); ui.weightKg = prev; return r; },
    refresh() { rerender(); },
    setSubTab(tab) { ui.subTab = tab; rerender(); },
    toggleVitals() { ui.showVitals = !ui.showVitals; rerender(); },
    applyIbw(ibwVal) { ui.weightKg = String(ibwVal); ui.useIbw = true; rerender(); },
    syncFromPatient(p) {
      if (!p) return;
      if (p.weightKg) ui.weightKg = String(p.weightKg);
      if (p.ageVal) ui.ageVal = String(p.ageVal);
      if (p.ageUnit) ui.ageUnit = p.ageUnit;
      if (p.heightCm !== undefined) ui.heightCm = String(p.heightCm);
      if (p.egfr !== undefined) ui.egfr = String(p.egfr);
      if (typeof p.useIbw === 'boolean') ui.useIbw = p.useIbw;
    },
    resetFromPatient() {
      ui.weightKg = '';
      ui.ageVal = '';
      ui.ageUnit = 'years';
      ui.heightCm = '';
      ui.egfr = '';
      ui.useIbw = false;
    },
    openPicker() { ui.pickerOpen = true; ui.pickerQuery = ''; rerender('dcPickerSearch'); },
    closePicker() { ui.pickerOpen = false; rerender(); },
    setField(key, val, focusId) {
      ui[key] = val;
      if (key === 'sourceFilter' || key === 'pickerGroup') ui.selectedIndIdx = 0;
      rerender(focusId);
    },
    selectDrug(drugId) {
      ui.selectedDrugId = drugId;
      ui.selectedIndIdx = 0;
      ui.stratumId = '';
      ui.pickerOpen = false;
      if (window.STG_STOCK && typeof window.STG_STOCK.resyncFromStg === 'function') {
        window.STG_STOCK.resyncFromStg();
      }
      rerender();
    },
    selectIndication(idx) {
      ui.selectedIndIdx = idx;
      ui.stratumId = '';
      if (window.STG_STOCK && typeof window.STG_STOCK.resyncFromStg === 'function') {
        window.STG_STOCK.resyncFromStg();
      }
      rerender();
    },
    setPatientParams(p) {
      if (!p) return;
      if (p.weightKg != null && Number.isFinite(Number(p.weightKg))) ui.weightKg = String(p.weightKg);
      if (p.ageMonths != null && Number.isFinite(Number(p.ageMonths))) ui.ageMonths = String(p.ageMonths);
    },
    copyWardOrder() {
      const drug = findDrug(ui.selectedDrugId);
      const inds = (drug && drug.indications) || [];
      const ind = inds[ui.selectedIndIdx] || inds[0];
      const res = computeDrugDose(drug, ind);
      if (!drug || !ind || res.status !== 'ok') return;
      const single = res.targetVal != null ? res.targetVal : (res.singleMid != null ? res.singleMid : res.singleMin);
      const unit = res.unit || ind.unit || 'mg';
      const freq = ind.freq || (ind.dosesPerDay ? ind.dosesPerDay + 'x/day' : '');
      let mlPart = '';
      try {
        const pinnedEl = document.querySelector('#dosingCalcRoot .text-2xl, #dosingCalcRoot .text-3xl');
        if (pinnedEl && /ml/i.test(pinnedEl.textContent || '')) mlPart = ' (' + pinnedEl.textContent.trim() + ')';
      } catch (e) {}
      const orderText = `${drug.name} (${ui.weightKg} kg): ${single} ${unit}${mlPart} ${ind.route || ''} ${freq} — ${ind.indication || ''}`.replace(/\s+/g, ' ').trim();
      try { navigator.clipboard.writeText(orderText); } catch (e) {}
      if (window.HUB && window.HUB.showToast) window.HUB.showToast('Copied: ' + orderText);
      return orderText;
    },
    selectInotrope(id) {
      ui.inoDrug = id;
      const ino = BARA_INOTROPES.find(x => x.id === id);
      if (ino) ui.inoDose = ino.defaultDose;
      rerender();
    }
  };
})();
