/* ============================================================================
 * MAYAT STUDY HUB v20.5 — AVAILABLE STOCK / ON-HAND FORMULATION CONVERTER
 * Single-screen mobile-first clinical converter wired to the SA STG + Bara
 * PICU + Neuro Clinic + APLS 7e formulary. Preserves all 43 SA hospital
 * presets, custom localStorage presets, unit conversions, and safety alerts.
 * ============================================================================ */
(function () {
  'use strict';

  const PRESETS_KEY = 'mayat_stg_stock_presets_v1';

  const DEFAULT_SA_PRESETS = [
    { id: 'sa-panado-120',    name: 'Panado Syrup (120 mg / 5 mL)',          formType: 'oral_liquid', strength: '120', unit: 'mg',  volume: '5',   solidKind: 'tablet', splittable: true },
    { id: 'sa-perfalgan-10',  name: 'Paracetamol IV / Perfalgan (10 mg/mL)', formType: 'iv_bolus',    strength: '10',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-panado-500t',   name: 'Paracetamol 500 mg Tab',                formType: 'solid_oral',  strength: '500', unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-ibuprofen-100', name: 'Ibuprofen / Brufen Syrup (100 mg / 5 mL)', formType: 'oral_liquid', strength: '100', unit: 'mg', volume: '5', solidKind: 'tablet', splittable: true },
    { id: 'sa-amox-250',      name: 'Amoxicillin Susp (250 mg / 5 mL)',      formType: 'oral_liquid', strength: '250', unit: 'mg',  volume: '5',   solidKind: 'tablet', splittable: true },
    { id: 'sa-coamox-156',    name: 'Co-amoxiclav / Augmentin (156 mg / 5 mL)', formType: 'oral_liquid', strength: '125', unit: 'mg', volume: '5', solidKind: 'tablet', splittable: true, note: '125 mg amoxicillin + 31.25 mg clavulanate per 5 mL (dosed on amoxicillin component)' },
    { id: 'sa-benpen-300',    name: 'Benzylpenicillin IV (300 mg / 2 mL)',   formType: 'iv_bolus',    strength: '300', unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-ampicillin-500',name: 'Ampicillin IV (500 mg / 5 mL)',         formType: 'iv_bolus',    strength: '500', unit: 'mg',  volume: '5',   solidKind: 'tablet', splittable: true },
    { id: 'sa-clox-500',      name: 'Cloxacillin IV (500 mg / 5 mL)',        formType: 'iv_bolus',    strength: '500', unit: 'mg',  volume: '5',   solidKind: 'tablet', splittable: true },
    { id: 'sa-gent-80',       name: 'Gentamicin IV (80 mg / 2 mL)',          formType: 'iv_bolus',    strength: '80',  unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-amikacin-500',  name: 'Amikacin IV (500 mg / 2 mL)',           formType: 'iv_bolus',    strength: '500', unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-ceftriax-1g',   name: 'Ceftriaxone / Rocephin IV (1 g / 10 mL)', formType: 'iv_bolus',  strength: '1',   unit: 'g',   volume: '10',  solidKind: 'tablet', splittable: true },
    { id: 'sa-cefotax-1g',    name: 'Cefotaxime IV (1 g / 10 mL)',           formType: 'iv_bolus',    strength: '1',   unit: 'g',   volume: '10',  solidKind: 'tablet', splittable: true },
    { id: 'sa-merop-500',     name: 'Meropenem IV (500 mg / 10 mL)',         formType: 'iv_bolus',    strength: '500', unit: 'mg',  volume: '10',  solidKind: 'tablet', splittable: true },
    { id: 'sa-vanc-500',      name: 'Vancomycin IV (500 mg / 100 mL)',       formType: 'iv_infusion', strength: '500', unit: 'mg',  volume: '100', durationHr: '1', note: 'Dilute to <=5 mg/mL and infuse over >=60 min (avoid Red Man Syndrome)' },
    { id: 'sa-metro-500',     name: 'Metronidazole IV (500 mg / 100 mL)',    formType: 'iv_infusion', strength: '500', unit: 'mg',  volume: '100', durationHr: '0.5' },
    { id: 'sa-adren-1000',    name: 'Adrenaline 1:1000 (1 mg / 1 mL)',       formType: 'iv_bolus',    strength: '1',   unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-adren-10000',   name: 'Adrenaline 1:10 000 (1 mg / 10 mL)',    formType: 'iv_bolus',    strength: '1',   unit: 'mg',  volume: '10',  solidKind: 'tablet', splittable: true, note: 'Resus dilution: 1 mL of 1:1000 + 9 mL NS = 0.1 mg/mL (0.1 mL/kg = 0.01 mg/kg)' },
    { id: 'sa-hydro-100',     name: 'Hydrocortisone IV (100 mg / 2 mL)',     formType: 'iv_bolus',    strength: '100', unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-dex-4',         name: 'Dexamethasone IV (4 mg / 1 mL)',        formType: 'iv_bolus',    strength: '4',   unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-pred-5t',       name: 'Prednisone 5 mg Tab',                   formType: 'solid_oral',  strength: '5',   unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-furo-20',       name: 'Furosemide / Lasix IV (20 mg / 2 mL)',  formType: 'iv_bolus',    strength: '20',  unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-phenytoin-250', name: 'Phenytoin IV (250 mg / 50 mL)',         formType: 'iv_infusion', strength: '250', unit: 'mg',  volume: '50',  durationHr: '0.5', note: 'Dilute in 0.9% NaCl ONLY (precipitates in dextrose). Max rate 1 mg/kg/min.' },
    { id: 'sa-phenobarb-200', name: 'Phenobarbitone IV (200 mg / 1 mL)',     formType: 'iv_bolus',    strength: '200', unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-levetir-500',   name: 'Levetiracetam / Keppra IV (500 mg / 50 mL)', formType: 'iv_infusion', strength: '500', unit: 'mg', volume: '50', durationHr: '0.25' },
    { id: 'sa-midaz-15',      name: 'Midazolam / Dormicum IV (15 mg / 3 mL)', formType: 'iv_bolus',   strength: '15',  unit: 'mg',  volume: '3',   solidKind: 'tablet', splittable: true },
    { id: 'sa-ketamine-50',   name: 'Ketamine IV (50 mg / 1 mL)',            formType: 'iv_bolus',    strength: '50',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-ondan-4',       name: 'Ondansetron / Zofran IV (4 mg / 2 mL)', formType: 'iv_bolus',    strength: '4',   unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-valproate-200',  name: 'Epilim / Valproate Syrup (200 mg / 5 mL)', formType: 'oral_liquid', strength: '200', unit: 'mg',  volume: '5',   solidKind: 'tablet', splittable: true },
    { id: 'sa-cbz-100',        name: 'Carbamazepine / Tegretol Syrup (100 mg / 5 mL)', formType: 'oral_liquid', strength: '100', unit: 'mg', volume: '5', solidKind: 'tablet', splittable: true },
    { id: 'sa-levetir-100s',   name: 'Levetiracetam Syrup (100 mg / 1 mL)',      formType: 'oral_liquid', strength: '100', unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-risper-1s',      name: 'Risperidone Syrup (1 mg / 1 mL)',          formType: 'oral_liquid', strength: '1',   unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-pred-3s',        name: 'Prednisolone / Aspelone Syrup (3 mg/mL)',  formType: 'oral_liquid', strength: '3',   unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-vigab-500t',     name: 'Vigabatrin / Sabril 500 mg Tab',           formType: 'solid_oral',  strength: '500', unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-lamo-25t',       name: 'Lamotrigine 25 mg Tab',                    formType: 'solid_oral',  strength: '25',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-topir-25t',      name: 'Topiramate 25 mg Tab (DO NOT CRUSH)',      formType: 'solid_oral',  strength: '25',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: false, doNotCrush: true, note: 'DO NOT crush, cut, or dissolve Topiramate tablets' },
    { id: 'sa-clobaz-10t',     name: 'Clobazam / Urbanol 10 mg Tab',             formType: 'solid_oral',  strength: '10',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-clonaz-1t',      name: 'Clonazepam / Rivotril 1 mg Tab',           formType: 'solid_oral',  strength: '1',   unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true, note: '1 mg tab is scored cleanly into quarters (0.25 mg)' },
    { id: 'sa-baclof-10t',     name: 'Baclofen 10 mg Tab',                       formType: 'solid_oral',  strength: '10',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-mpd-10t',        name: 'Methylphenidate / Ritalin SA 10 mg Tab',   formType: 'solid_oral',  strength: '10',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-adenosine-6',    name: 'Adenosine IV (6 mg / 2 mL)',               formType: 'iv_bolus',    strength: '6',   unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-amiodarone-150', name: 'Amiodarone IV (150 mg / 3 mL)',            formType: 'iv_bolus',    strength: '150', unit: 'mg',  volume: '3',   solidKind: 'tablet', splittable: true },
    { id: 'sa-morph-inf',      name: 'Morphine Infusion (50 mg / 50 mL)',        formType: 'iv_infusion', strength: '50',  unit: 'mg',  volume: '50',  durationHr: '24' }
  ];

  const UNIT_FAMILY = {
    'mcg':   { family: 'mass', factor: 1,       label: 'mcg' },
    'µg':    { family: 'mass', factor: 1,       label: 'mcg' },
    'ug':    { family: 'mass', factor: 1,       label: 'mcg' },
    'mg':    { family: 'mass', factor: 1000,    label: 'mg' },
    'g':     { family: 'mass', factor: 1000000, label: 'g' },
    'iu':    { family: 'iu',   factor: 1,       label: 'IU' },
    'u':     { family: 'iu',   factor: 1,       label: 'IU' },
    'units': { family: 'iu',   factor: 1,       label: 'IU' },
    'mmol':  { family: 'mmol', factor: 1,       label: 'mmol' }
  };

  function normUnit(u) {
    const k = String(u || '').trim().toLowerCase();
    return UNIT_FAMILY[k] ? UNIT_FAMILY[k].label : null;
  }

  function loadCustomPresets() {
    try {
      const raw = localStorage.getItem(PRESETS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveCustomPresets(arr) {
    try { localStorage.setItem(PRESETS_KEY, JSON.stringify(arr)); } catch (e) {}
  }

  const state = {
    formType: 'oral_liquid', // 'oral_liquid' | 'iv_bolus' | 'iv_infusion' | 'solid_oral'
    stockStrength: '100',
    stockUnit: 'mg',
    stockVolume: '5',
    solidKind: 'tablet',
    splittable: true,
    infusionHours: '1',
    dropFactor: '60',
    manualOverride: false,
    targetAmount: '',
    targetUnit: 'mg',
    targetMode: 'single',    // 'single' | 'daily'
    dosesPerDay: 3,
    activeTier: 'high',      // 'low' | 'mid' | 'high' | 'custom'
    activePresetNote: '',
    customPresetName: '',
    showSavePreset: false,
    showMathDrawer: false,
    lastSyncedSig: '',
    lastSyncedDrugId: '',
    rangeInfo: null
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function parseDoseString(str) {
    if (!str) return null;
    const clean = String(str).replace(/,/g, '');
    const rm = clean.match(/(\d+(?:\.\d+)?)\s*[–\-]\s*(\d+(?:\.\d+)?)\s*(mcg|µg|ug|mg|g|IU|units|mmol)\b/i);
    if (rm) {
      const low = parseFloat(rm[1]), high = parseFloat(rm[2]), unit = normUnit(rm[3]);
      if (isFinite(low) && isFinite(high) && unit) return { value: low, low, high, unit, isRange: true };
    }
    const m = clean.match(/(\d+(?:\.\d+)?)\s*(mcg|µg|ug|mg|g|IU|units|mmol)\b/i);
    if (!m) return null;
    const val = parseFloat(m[1]);
    const unit = normUnit(m[2]);
    if (!isFinite(val) || !unit) return null;
    return { value: val, unit, isRange: false };
  }

  function autoMatchPresetForDrug(drugId) {
    const id = String(drugId || '').toLowerCase();
    if (id.includes('ibuprofen')) return 'sa-ibuprofen-100';
    if (id.includes('paracetamol') || id.includes('acetaminophen')) return 'sa-panado-120';
    if (id.includes('amoxicillin-clav') || id.includes('co-amox') || id.includes('augmentin')) return 'sa-coamox-156';
    if (id.includes('amoxicillin')) return 'sa-amox-250';
    if (id.includes('benzylpenicillin') || id.includes('penicillin-g')) return 'sa-benpen-300';
    if (id.includes('ampicillin')) return 'sa-ampicillin-500';
    if (id.includes('cloxacillin')) return 'sa-clox-500';
    if (id.includes('gentamicin')) return 'sa-gent-80';
    if (id.includes('amikacin')) return 'sa-amikacin-500';
    if (id.includes('ceftriaxone')) return 'sa-ceftriax-1g';
    if (id.includes('cefotaxime')) return 'sa-cefotax-1g';
    if (id.includes('meropenem')) return 'sa-merop-500';
    if (id.includes('vancomycin')) return 'sa-vanc-500';
    if (id.includes('metronidazole')) return 'sa-metro-500';
    if (id.includes('adrenaline') || id.includes('epinephrine')) return 'sa-adren-10000';
    if (id.includes('hydrocortisone')) return 'sa-hydro-100';
    if (id.includes('dexamethasone')) return 'sa-dex-4';
    if (id.includes('prednisone') || id.includes('prednisolone')) return 'sa-pred-5t';
    if (id.includes('furosemide') || id.includes('frusemide')) return 'sa-furo-20';
    if (id.includes('phenytoin')) return 'sa-phenytoin-250';
    if (id.includes('phenobarbit')) return 'sa-phenobarb-200';
    if (id.includes('levetiracetam') || id.includes('keppra')) return 'sa-levetir-500';
    if (id.includes('midazolam')) return 'sa-midaz-15';
    if (id.includes('ketamine')) return 'sa-ketamine-50';
    if (id.includes('ondansetron')) return 'sa-ondan-4';
    if (id.includes('valproate') || id.includes('epilim')) return 'sa-valproate-200';
    if (id.includes('carbamazepine')) return 'sa-cbz-100';
    if (id.includes('risperidone')) return 'sa-risper-1s';
    if (id.includes('vigabatrin')) return 'sa-vigab-500t';
    if (id.includes('lamotrigine')) return 'sa-lamo-25t';
    if (id.includes('topiramate')) return 'sa-topir-25t';
    if (id.includes('clobazam')) return 'sa-clobaz-10t';
    if (id.includes('clonazepam')) return 'sa-clonaz-1t';
    if (id.includes('baclofen')) return 'sa-baclof-10t';
    if (id.includes('methylphenidate')) return 'sa-mpd-10t';
    if (id.includes('adenosine')) return 'sa-adenosine-6';
    if (id.includes('amiodarone')) return 'sa-amiodarone-150';
    if (id.includes('morphine')) return 'sa-morph-inf';
    return null;
  }

  function inferDosesPerDay(freqStr) {
    const f = String(freqStr || '').toLowerCase();
    if (/4\s*hour|q4h|6\s*times|6x/.test(f)) return 6;
    if (/6\s*hour|q6h|qid|4\s*times|4x/.test(f)) return 4;
    if (/8\s*hour|q8h|tds|tid|3\s*times|3x/.test(f)) return 3;
    if (/12\s*hour|q12h|bd|bid|twice|2\s*times|2x/.test(f)) return 2;
    if (/24\s*hour|q24h|daily|once|stat|single/.test(f)) return 1;
    return 3;
  }

  function freqShortLabel(dosesPerDay) {
    const map = { 1: 'Q24H', 2: 'Q12H', 3: 'Q8H', 4: 'Q6H', 6: 'Q4H' };
    return map[dosesPerDay] || `${dosesPerDay}×/day`;
  }

  function fmtClean(n) {
    if (!isFinite(n)) return '—';
    if (n >= 100) return String(Math.round(n * 10) / 10);
    if (n >= 10) return String(Math.round(n * 10) / 10);
    if (n >= 1) return String(Math.round(n * 100) / 100);
    return String(Math.round(n * 1000) / 1000);
  }

  function syncFromStgResult(stgRes, drugId, indId, weightKg) {
    if (drugId && drugId !== state.lastSyncedDrugId) {
      state.lastSyncedDrugId = drugId;
      state.manualOverride = false;
      const presetId = autoMatchPresetForDrug(drugId);
      if (presetId) {
        const p = DEFAULT_SA_PRESETS.find(x => x.id === presetId);
        if (p) {
          state.formType = p.formType || 'oral_liquid';
          state.stockStrength = String(p.strength || '');
          state.stockUnit = p.unit || 'mg';
          state.stockVolume = String(p.volume || '5');
          state.solidKind = p.solidKind || 'tablet';
          state.splittable = p.splittable !== false;
          if (p.durationHr) state.infusionHours = String(p.durationHr);
          state.activePresetNote = p.note || '';
        }
      }
    }
    if (!stgRes || stgRes.status !== 'ok') {
      if (!state.manualOverride) {
        state.targetAmount = '';
        state.rangeInfo = null;
        state.lastSyncedSig = '';
      }
      return;
    }
    const sig = `${drugId}|${indId}|${weightKg}|${stgRes.dosePerAdmin}`;
    if (sig === state.lastSyncedSig) return;
    state.lastSyncedSig = sig;
    const parsed = parseDoseString(stgRes.dosePerAdmin);
    if (parsed) {
      const low = parsed.isRange ? parsed.low : parsed.value;
      const high = parsed.isRange ? parsed.high : parsed.value;
      const mid = +((low + high) / 2).toFixed(2);
      state.rangeInfo = { low, mid, high, unit: parsed.unit, isRange: parsed.isRange };
      if (!state.manualOverride) {
        const tierVal = state.activeTier === 'low' ? low : (state.activeTier === 'mid' ? mid : high);
        state.targetAmount = String(tierVal);
        state.targetUnit = parsed.unit;
        state.targetMode = 'single';
        state.dosesPerDay = inferDosesPerDay(stgRes.frequency);
      }
    }
  }

  function roundVol(v) {
    if (!isFinite(v)) return '0';
    if (v < 1) return (Math.round(v * 100) / 100).toFixed(2);
    return (Math.round(v * 10) / 10).toFixed(1);
  }

  function formatPracticalFraction(n) {
    const whole = Math.floor(n);
    const frac = n - whole;
    const q = Math.round(frac * 4);
    const fracMap = { 0: '', 1: '¼', 2: '½', 3: '¾' };
    let practicalVal, label;
    if (q === 4) {
      practicalVal = whole + 1;
      label = String(whole + 1);
    } else {
      practicalVal = whole + q * 0.25;
      label = whole > 0 ? (q === 0 ? String(whole) : `${whole}${fracMap[q]}`) : (q === 0 ? '< ¼' : fracMap[q]);
    }
    const pctDiff = n > 0 ? Math.abs(practicalVal - n) / n * 100 : 0;
    return { practicalVal, label, pctDiff };
  }

  function computeConversion(stgRes, weightKgRaw) {
    const targetVal = parseFloat(state.targetAmount);
    const stockStr = parseFloat(state.stockStrength);
    const stockVol = state.formType === 'solid_oral' ? 1 : parseFloat(state.stockVolume);
    const dosesPerDay = Math.max(1, parseInt(state.dosesPerDay, 10) || 1);
    const weightKg = parseFloat(weightKgRaw);
    const freqLabel = freqShortLabel(dosesPerDay);

    if (!isFinite(targetVal) || targetVal <= 0) {
      return { status: 'awaiting', message: 'Enter patient weight above or type a target dose.' };
    }
    if (!isFinite(stockStr) || stockStr <= 0 || (!isFinite(stockVol) || stockVol <= 0)) {
      return { status: 'awaiting', message: 'Enter a positive stock strength and volume.' };
    }

    const tMeta = UNIT_FAMILY[String(state.targetUnit).toLowerCase()];
    const sMeta = UNIT_FAMILY[String(state.stockUnit).toLowerCase()];
    if (!tMeta || !sMeta) {
      return { status: 'error', message: 'Unsupported dosing unit selected.' };
    }
    if (tMeta.family !== sMeta.family) {
      return {
        status: 'error',
        message: `Unit mismatch: target is ${tMeta.label} (${tMeta.family}), stock is ${sMeta.label} (${sMeta.family}).`
      };
    }

    const singleDoseTargetUnit = state.targetMode === 'daily' ? (targetVal / dosesPerDay) : targetVal;
    const dailyDoseTargetUnit = state.targetMode === 'daily' ? targetVal : (targetVal * dosesPerDay);

    const conversionRatio = tMeta.factor / sMeta.factor;
    const singleDoseInStockUnit = singleDoseTargetUnit * conversionRatio;
    const dailyDoseInStockUnit = dailyDoseTargetUnit * conversionRatio;

    const steps = [];
    const alerts = [];

    if (state.targetMode === 'daily') {
      steps.push(`Single Dose = ${targetVal} ${tMeta.label}/day ÷ ${dosesPerDay} = ${+singleDoseTargetUnit.toFixed(4)} ${tMeta.label}/dose`);
    } else {
      steps.push(`Target Dose = ${+singleDoseTargetUnit.toFixed(4)} ${tMeta.label} ${freqLabel} (${+dailyDoseTargetUnit.toFixed(4)} ${tMeta.label}/24h)`);
    }

    // Manual override outside STG range check
    let outOfRange = null;
    if (state.manualOverride && state.rangeInfo) {
      const rMeta = UNIT_FAMILY[String(state.rangeInfo.unit).toLowerCase()];
      if (rMeta && rMeta.family === tMeta.family) {
        const lowInTarget = state.rangeInfo.low * (rMeta.factor / tMeta.factor);
        const highInTarget = state.rangeInfo.high * (rMeta.factor / tMeta.factor);
        if (singleDoseTargetUnit < lowInTarget * 0.995) {
          outOfRange = 'low';
          alerts.push({
            level: 'amber',
            title: 'Manual Override Below STG Range',
            detail: `${fmtClean(singleDoseTargetUnit)} ${tMeta.label} is below the STG Low target (${fmtClean(lowInTarget)} ${tMeta.label}/dose).`
          });
        } else if (singleDoseTargetUnit > highInTarget * 1.005) {
          outOfRange = 'high';
          alerts.push({
            level: 'red',
            title: 'Manual Override Above STG Range',
            detail: `${fmtClean(singleDoseTargetUnit)} ${tMeta.label} exceeds the STG High target (${fmtClean(highInTarget)} ${tMeta.label}/dose).`
          });
        }
      }
    }

    if (tMeta.label !== sMeta.label) {
      steps.push(`Unit Conversion: ${+singleDoseTargetUnit.toFixed(4)} ${tMeta.label} × ${conversionRatio} = ${+singleDoseInStockUnit.toFixed(4)} ${sMeta.label}`);
      alerts.push({
        level: 'amber',
        title: `Unit Conversion (${tMeta.label} → ${sMeta.label})`,
        detail: `Converted by ×${conversionRatio}. Double-check decimal placement.`
      });
    }

    // STG Max Single & Max Daily Guardrails
    if (stgRes && stgRes.status === 'ok') {
      const maxS = parseDoseString(stgRes.maxSingleDose);
      if (maxS && UNIT_FAMILY[maxS.unit.toLowerCase()].family === tMeta.family) {
        const maxSInTarget = maxS.value * (UNIT_FAMILY[maxS.unit.toLowerCase()].factor / tMeta.factor);
        if (singleDoseTargetUnit > maxSInTarget * 1.001) {
          alerts.push({
            level: 'red',
            title: 'Exceeds STG Max Single Dose',
            detail: `${fmtClean(singleDoseTargetUnit)} ${tMeta.label} exceeds max ${maxS.value} ${maxS.unit}.`
          });
        }
      }
      const maxD = parseDoseString(stgRes.maxDailyDose);
      if (maxD && UNIT_FAMILY[maxD.unit.toLowerCase()].family === tMeta.family) {
        const maxDInTarget = maxD.value * (UNIT_FAMILY[maxD.unit.toLowerCase()].factor / tMeta.factor);
        if (dailyDoseTargetUnit > maxDInTarget * 1.001) {
          alerts.push({
            level: 'red',
            title: 'Exceeds STG Max Daily Dose',
            detail: `${fmtClean(dailyDoseTargetUnit)} ${tMeta.label}/24h exceeds max ${maxD.value} ${maxD.unit}/day.`
          });
        }
      }
    }

    // Helper: convert STG rangeInfo (low..high) into the current on-hand formulation
    let rangeSummary = '';
    const rInfo = state.rangeInfo;
    if (rInfo) {
      const rMeta = UNIT_FAMILY[String(rInfo.unit).toLowerCase()];
      if (rMeta && rMeta.family === sMeta.family) {
        const rRatio = rMeta.factor / sMeta.factor;
        const lowStock = rInfo.low * rRatio;
        const highStock = rInfo.high * rRatio;
        if (state.formType === 'solid_oral') {
          const lowTab = formatPracticalFraction(lowStock / stockStr);
          const highTab = formatPracticalFraction(highStock / stockStr);
          const kindLbl = state.solidKind === 'capsule' ? 'cap' : (state.solidKind === 'suppository' ? 'supp' : 'tab');
          const max24Tab = ((highStock / stockStr) * dosesPerDay).toFixed(1);
          rangeSummary = rInfo.isRange
            ? `STG Range: ${lowTab.label} (Low) – ${highTab.label} (High) ${kindLbl}/dose • Max ${max24Tab} ${kindLbl}s / 24h`
            : `STG Target: ${highTab.label} ${kindLbl}/dose • ${max24Tab} ${kindLbl}s / 24h`;
        } else {
          const conc = stockStr / stockVol;
          const lowMl = roundVol(lowStock / conc);
          const highMl = roundVol(highStock / conc);
          const max24Ml = roundVol((highStock / conc) * dosesPerDay);
          rangeSummary = rInfo.isRange
            ? `STG Range: ${lowMl} mL (Low) – ${highMl} mL (High) per dose • Max ${max24Ml} mL / 24h`
            : `STG Target: ${highMl} mL per dose • ${max24Ml} mL / 24h`;
        }
      }
    }

    // FORMULATION-SPECIFIC CALCULATION
    if (state.formType === 'solid_oral') {
      const exactUnits = singleDoseInStockUnit / stockStr;
      const dailyUnits = dailyDoseInStockUnit / stockStr;
      const frac = formatPracticalFraction(exactUnits);
      const kindLabel = state.solidKind === 'capsule' ? 'capsule' : (state.solidKind === 'suppository' ? 'suppository' : 'tablet');
      steps.push(`Exact Count = ${+singleDoseInStockUnit.toFixed(4)} ${sMeta.label} ÷ ${stockStr} ${sMeta.label}/${kindLabel} = ${exactUnits.toFixed(2)} ${kindLabel}s`);

      const isWhole = Math.abs(exactUnits - Math.round(exactUnits)) < 0.05;
      if (!isWhole) {
        if (!state.splittable || state.solidKind === 'capsule') {
          alerts.push({
            level: 'red',
            title: `DO NOT CRUSH / Cannot Split ${kindLabel}`,
            detail: `Needs ${exactUnits.toFixed(2)} ${kindLabel}s. Switch to oral liquid or consult pharmacy.`
          });
        } else if (exactUnits < 0.25 || frac.pctDiff > 10) {
          alerts.push({
            level: 'amber',
            title: 'Impractical Tablet Fraction (>10% Variance)',
            detail: `Exact ${exactUnits.toFixed(2)} tabs vs ${frac.label} (${frac.pctDiff.toFixed(1)}% diff). Prefer syrup.`
          });
        } else {
          alerts.push({
            level: 'amber',
            title: 'Verify Tablet Is Scored Before Splitting',
            detail: `Nearest practical split: ${frac.label} ${kindLabel} (${frac.pctDiff.toFixed(1)}% diff).`
          });
        }
      }

      return {
        status: 'ok',
        kind: 'solid_oral',
        primaryDisplay: `${frac.label} ${kindLabel}${frac.practicalVal === 1 ? '' : 's'}`,
        exactUnits: exactUnits.toFixed(2),
        practicalLabel: `${frac.label} ${kindLabel}${frac.practicalVal === 1 ? '' : 's'}`,
        dailyUnits: dailyUnits.toFixed(2),
        kindLabel,
        freqLabel,
        dosesPerDay,
        rangeSummary,
        ivNote: '',
        outOfRange,
        steps,
        alerts
      };
    }

    const concPerMl = stockStr / stockVol;
    const volPerDose = singleDoseInStockUnit / concPerMl;
    const volPer24h = dailyDoseInStockUnit / concPerMl;
    const roundedDoseVol = roundVol(volPerDose);
    const rounded24hVol = roundVol(volPer24h);

    steps.push(`Concentration = ${stockStr} ${sMeta.label} ÷ ${stockVol} mL = ${+concPerMl.toFixed(4)} ${sMeta.label}/mL`);
    steps.push(`Volume/Dose = ${+singleDoseInStockUnit.toFixed(4)} ${sMeta.label} ÷ ${+concPerMl.toFixed(4)} = ${volPerDose.toFixed(3)} mL → ${roundedDoseVol} mL`);
    steps.push(`Total 24h = ${volPerDose.toFixed(3)} mL × ${dosesPerDay} = ${rounded24hVol} mL/24h`);

    if (volPerDose < 0.1) {
      alerts.push({
        level: 'red',
        title: 'Very Small Volume (< 0.1 mL)',
        detail: `${volPerDose.toFixed(3)} mL is too small for accurate draw-up. Dilute 1:10 first.`
      });
    } else if (state.formType === 'oral_liquid') {
      if ((isFinite(weightKg) && weightKg < 5 && volPerDose > 5) || volPerDose > 20) {
        alerts.push({
          level: 'amber',
          title: 'Large Oral Volume',
          detail: `${roundedDoseVol} mL/dose is large. Consider a higher-strength syrup.`
        });
      }
    } else if (state.formType === 'iv_bolus') {
      if ((isFinite(weightKg) && weightKg < 5 && volPerDose > 5) || volPerDose > 20) {
        alerts.push({
          level: 'amber',
          title: 'Large IV Bolus Volume',
          detail: `${roundedDoseVol} mL is large for a single IV bolus. Consider slow IV infusion.`
        });
      }
    }

    if (state.formType === 'iv_infusion') {
      const durHr = parseFloat(state.infusionHours);
      const df = parseInt(state.dropFactor, 10) || 60;
      if (!isFinite(durHr) || durHr <= 0) {
        return { status: 'awaiting', message: 'Enter infusion duration (hours > 0).' };
      }
      const rateMlHr = volPerDose / durHr;
      const dropsPerMin = (rateMlHr * df) / 60;
      steps.push(`Infusion Rate = ${volPerDose.toFixed(2)} mL ÷ ${durHr} hr = ${roundVol(rateMlHr)} mL/hr (${Math.round(dropsPerMin)} drops/min at ${df} d/mL)`);

      return {
        status: 'ok',
        kind: 'iv_infusion',
        primaryDisplay: `${roundVol(rateMlHr)} mL/hr`,
        concDisplay: `${+concPerMl.toFixed(4)} ${sMeta.label}/mL`,
        volPerDoseDisplay: `${roundedDoseVol} mL`,
        volPer24hDisplay: `${rounded24hVol} mL / 24h`,
        rateMlHrDisplay: `${roundVol(rateMlHr)} mL/hr`,
        dropsPerMinDisplay: `${Math.round(dropsPerMin)} drops/min`,
        microDropsMin: Math.round(rateMlHr),
        macroDropsMin: Math.round((rateMlHr * 20) / 60),
        dropFactor: df,
        durHr,
        freqLabel,
        dosesPerDay,
        rangeSummary,
        ivNote: `Infuse ${roundedDoseVol} mL from ${stockStr} ${sMeta.label}/${stockVol} mL bag over ${durHr}h • ${Math.round(dropsPerMin)} drops/min (${df} d/mL)`,
        outOfRange,
        steps,
        alerts
      };
    }

    const ivNote = state.formType === 'iv_bolus'
      ? `Draw ${roundedDoseVol} mL from ${stockStr} ${sMeta.label} / ${stockVol} mL vial (${+concPerMl.toFixed(3)} ${sMeta.label}/mL)`
      : '';

    return {
      status: 'ok',
      kind: state.formType,
      primaryDisplay: `${roundedDoseVol} mL`,
      concDisplay: `${+concPerMl.toFixed(4)} ${sMeta.label}/mL`,
      volPerDoseDisplay: `${roundedDoseVol} mL`,
      volPer24hDisplay: `${rounded24hVol} mL / 24h`,
      freqLabel,
      dosesPerDay,
      rangeSummary,
      ivNote,
      outOfRange,
      steps,
      alerts
    };
  }

  function renderCompactSections(stgRes, drugId, indId, weightKg, activeDrug, activeInd) {
    syncFromStgResult(stgRes, drugId, indId, weightKg);
    const out = computeConversion(stgRes, weightKg);
    const customPresets = loadCustomPresets();
    const allPresets = [...DEFAULT_SA_PRESETS, ...customPresets];
    const units = ['mg', 'mcg', 'g', 'IU', 'mmol'];
    const formTabs = [
      { id: 'oral_liquid', label: 'Syrup' },
      { id: 'iv_bolus',    label: 'IV Vial' },
      { id: 'iv_infusion', label: 'IV Bag' },
      { id: 'solid_oral',  label: 'Tablet' }
    ];

    const guidelineRule = activeInd && activeInd.doseText ? `STG: ${activeInd.doseText}` : '';
    const r = state.rangeInfo;
    const curAmtNum = parseFloat(state.targetAmount);
    const isLow = r && isFinite(curAmtNum) && Math.abs(curAmtNum - r.low) < 0.01 && state.targetMode === 'single';
    const isMid = r && r.isRange && isFinite(curAmtNum) && Math.abs(curAmtNum - r.mid) < 0.01 && state.targetMode === 'single';
    const isHigh = r && isFinite(curAmtNum) && Math.abs(curAmtNum - r.high) < 0.01 && state.targetMode === 'single';

    const groupedPresets = {
      syrup: allPresets.filter(p => p.formType === 'oral_liquid'),
      iv:    allPresets.filter(p => p.formType === 'iv_bolus' || p.formType === 'iv_infusion'),
      tab:   allPresets.filter(p => p.formType === 'solid_oral')
    };

    const isDoNotCrush = !state.splittable || (activeDrug && /topiramate|concerta|extended|modified|prolonged|enteric/i.test((activeDrug.name || '') + ' ' + (activeDrug.brands || '')));

    const sectionsHtml = `
      <div id="stgStockConverterPanel" class="divide-y divide-slate-200 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

        <!-- 1. STG TARGET DOSE -->
        <div class="p-3.5 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5 min-w-0">
              <span class="text-xs font-black text-slate-900">1. STG Target Dose</span>
              ${guidelineRule ? `<span class="px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 text-[11px] font-bold truncate">${esc(guidelineRule)}</span>` : ''}
              ${stgRes && stgRes.capApplied ? `<span class="px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-extrabold">Max dose capped</span>` : ''}
            </div>
            <div class="inline-flex rounded-lg bg-slate-100 p-0.5 text-[10px] font-extrabold shrink-0">
              <button type="button" onclick="STG_STOCK.setField('targetMode','single')" class="px-2 py-0.5 rounded-md transition ${state.targetMode === 'single' ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-600'}">Per Dose</button>
              <button type="button" onclick="STG_STOCK.setField('targetMode','daily')" class="px-2 py-0.5 rounded-md transition ${state.targetMode === 'daily' ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-600'}">Per 24h</button>
            </div>
          </div>

          ${r ? `
            <div class="grid ${r.isRange ? 'grid-cols-3' : 'grid-cols-1'} gap-1.5">
              ${r.isRange ? `
                <button type="button" onclick="STG_STOCK.selectTier('low', '${r.low}')" class="py-1.5 px-2 rounded-xl border text-center transition ${isLow ? 'bg-teal-700 text-white border-teal-700 shadow-sm' : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-teal-400'}">
                  <div class="text-[9px] font-extrabold uppercase opacity-80">Low</div>
                  <div class="text-xs font-black">${fmtClean(r.low)} ${esc(r.unit)}</div>
                </button>
                <button type="button" onclick="STG_STOCK.selectTier('mid', '${r.mid}')" class="py-1.5 px-2 rounded-xl border text-center transition ${isMid ? 'bg-teal-700 text-white border-teal-700 shadow-sm' : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-teal-400'}">
                  <div class="text-[9px] font-extrabold uppercase opacity-80">Mid</div>
                  <div class="text-xs font-black">${fmtClean(r.mid)} ${esc(r.unit)}</div>
                </button>
                <button type="button" onclick="STG_STOCK.selectTier('high', '${r.high}')" class="py-1.5 px-2 rounded-xl border text-center transition ${isHigh ? 'bg-teal-700 text-white border-teal-700 shadow-sm' : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-teal-400'}">
                  <div class="text-[9px] font-extrabold uppercase opacity-80">High</div>
                  <div class="text-xs font-black">${fmtClean(r.high)} ${esc(r.unit)}</div>
                </button>
              ` : `
                <button type="button" onclick="STG_STOCK.selectTier('high', '${r.high}')" class="py-1.5 px-3 rounded-xl border flex items-center justify-between transition ${isHigh ? 'bg-teal-700 text-white border-teal-700 shadow-sm' : 'bg-slate-50 text-slate-800 border-slate-200'}">
                  <span class="text-[10px] font-extrabold uppercase opacity-80">STG Fixed Target</span>
                  <span class="text-xs font-black">${fmtClean(r.high)} ${esc(r.unit)}</span>
                </button>
              `}
            </div>
          ` : ''}

          <div class="flex items-center gap-1.5">
            <input id="stkTargetAmt" type="text" inputmode="decimal" step="any" min="0" value="${esc(state.targetAmount)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="STG_STOCK.setTargetManual(this.value)" placeholder="Dose"
                   class="w-24 sm:w-28 px-2.5 py-1.5 rounded-xl border ${out.outOfRange ? 'border-amber-500 bg-amber-50/60' : 'border-slate-300 bg-white'} text-sm font-black text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500" />
            <select onchange="STG_STOCK.setTargetUnit(this.value)" class="px-2 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-extrabold text-slate-800">
              ${units.map(u => `<option value="${u}" ${state.targetUnit === u ? 'selected' : ''}>${u}</option>`).join('')}
            </select>
            <select onchange="STG_STOCK.setField('dosesPerDay', Number(this.value))" class="flex-1 min-w-0 px-2 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-800">
              <option value="1" ${state.dosesPerDay === 1 ? 'selected' : ''}>Q24H / Stat (1×/d)</option>
              <option value="2" ${state.dosesPerDay === 2 ? 'selected' : ''}>Q12H (2×/d)</option>
              <option value="3" ${state.dosesPerDay === 3 ? 'selected' : ''}>Q8H (3×/d)</option>
              <option value="4" ${state.dosesPerDay === 4 ? 'selected' : ''}>Q6H (4×/d)</option>
              <option value="6" ${state.dosesPerDay === 6 ? 'selected' : ''}>Q4H (6×/d)</option>
            </select>
            ${state.manualOverride && stgRes && stgRes.status === 'ok' ? `
              <button type="button" onclick="STG_STOCK.resyncFromStg()" class="px-2 py-1.5 rounded-xl bg-slate-100 hover:bg-teal-50 text-teal-800 text-[11px] font-extrabold shrink-0" title="Reset to STG calculated dose">↺</button>
            ` : ''}
          </div>
          ${out.outOfRange ? `<div class="text-[11px] font-bold ${out.outOfRange === 'high' ? 'text-rose-700' : 'text-amber-700'}">⚠ Manual override is ${out.outOfRange === 'high' ? 'above' : 'below'} the calculated STG range.</div>` : ''}
        </div>

        <!-- 2. WHAT I HAVE ON HAND (FORMULATION) -->
        <div class="p-3.5 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-black text-slate-900">2. What I Have On Hand</span>
            <div class="flex items-center gap-2">
              <select onchange="if(this.value){ STG_STOCK.applyPreset(this.value); this.value=''; }" class="max-w-[155px] px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-700">
                <option value="">SA Stock Presets…</option>
                <optgroup label="Syrups / Suspensions">
                  ${groupedPresets.syrup.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}
                </optgroup>
                <optgroup label="IV Vials / Infusions">
                  ${groupedPresets.iv.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}
                </optgroup>
                <optgroup label="Tablets / Capsules">
                  ${groupedPresets.tab.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}
                </optgroup>
              </select>
              <button type="button" onclick="STG_STOCK.toggleSavePreset()" class="text-[11px] font-extrabold text-teal-700 hover:text-teal-900 shrink-0">${state.showSavePreset ? 'Cancel' : '+ Save Preset'}</button>
            </div>
          </div>

          <!-- Compact 4-Tab Segmented Bar -->
          <div class="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100">
            ${formTabs.map(ft => `
              <button type="button" onclick="STG_STOCK.setField('formType','${ft.id}')" class="py-1.5 rounded-lg text-[11px] font-extrabold transition ${state.formType === ft.id ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}">${esc(ft.label)}</button>
            `).join('')}
          </div>

          <!-- Natural Single-Line Clinical Ratio -->
          <div class="flex flex-wrap items-center gap-1.5">
            <input id="stkStrength" type="text" inputmode="decimal" step="any" min="0" value="${esc(state.stockStrength)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="STG_STOCK.setField('stockStrength', this.value, 'stkStrength')" placeholder="100"
                   class="w-20 sm:w-24 px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white text-sm font-black text-slate-900 text-center focus:outline-none focus:ring-2 focus:ring-teal-500" />
            <select onchange="STG_STOCK.setField('stockUnit', this.value)" class="px-2 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-extrabold text-slate-800">
              ${units.map(u => `<option value="${u}" ${state.stockUnit === u ? 'selected' : ''}>${u}</option>`).join('')}
            </select>
            ${state.formType === 'solid_oral' ? `
              <span class="text-xs font-bold text-slate-500 px-0.5">per</span>
              <select onchange="STG_STOCK.setField('solidKind', this.value)" class="flex-1 min-w-[96px] px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-800">
                <option value="tablet" ${state.solidKind === 'tablet' ? 'selected' : ''}>tablet</option>
                <option value="capsule" ${state.solidKind === 'capsule' ? 'selected' : ''}>capsule</option>
                <option value="suppository" ${state.solidKind === 'suppository' ? 'selected' : ''}>suppository</option>
              </select>
            ` : `
              <span class="text-xs font-bold text-slate-500 px-0.5">${state.formType === 'oral_liquid' ? 'per' : 'in'}</span>
              <input id="stkVolume" type="text" inputmode="decimal" step="any" min="0" value="${esc(state.stockVolume)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="STG_STOCK.setField('stockVolume', this.value, 'stkVolume')" placeholder="5"
                     class="w-16 sm:w-20 px-2 py-1.5 rounded-xl border border-slate-300 bg-white text-sm font-black text-slate-900 text-center focus:outline-none focus:ring-2 focus:ring-teal-500" />
              <span class="text-xs font-extrabold text-slate-600">mL</span>
            `}
          </div>

          ${state.formType === 'solid_oral' && state.solidKind === 'tablet' ? `
            <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <label class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 cursor-pointer">
                <input type="checkbox" ${state.splittable ? 'checked' : ''} onchange="STG_STOCK.setField('splittable', this.checked)" class="rounded border-slate-300 text-teal-600">
                Scored tablet (safe to split ½ / ¼)
              </label>
              ${isDoNotCrush ? `<span class="px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 text-[10px] font-black uppercase">DO NOT CRUSH</span>` : ''}
            </div>
          ` : ''}

          ${state.formType === 'iv_infusion' ? `
            <div class="flex flex-wrap items-center gap-2 pt-0.5">
              <span class="text-[11px] font-bold text-slate-500">Over</span>
              <input id="stkInfHr" type="text" inputmode="decimal" step="any" min="0.1" value="${esc(state.infusionHours)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="STG_STOCK.setField('infusionHours', this.value, 'stkInfHr')" class="w-16 px-2 py-1 rounded-lg border border-slate-300 bg-white text-xs font-black text-center">
              <span class="text-[11px] font-bold text-slate-500">hr •</span>
              <select onchange="STG_STOCK.setField('dropFactor', this.value)" class="flex-1 min-w-[130px] px-2 py-1 rounded-lg border border-slate-300 bg-white text-[11px] font-bold text-slate-800">
                <option value="60" ${state.dropFactor === '60' ? 'selected' : ''}>60 drops/mL (Paed micro)</option>
                <option value="20" ${state.dropFactor === '20' ? 'selected' : ''}>20 drops/mL (Macro)</option>
              </select>
            </div>
          ` : ''}

          ${state.activePresetNote ? `<div class="text-[11px] font-semibold text-teal-900 bg-teal-50 rounded-lg px-2.5 py-1.5">${esc(state.activePresetNote)}</div>` : ''}

          ${state.showSavePreset ? `
            <div class="pt-2 border-t border-slate-100 space-y-1.5">
              <div class="flex gap-1.5">
                <input id="stkPresetName" type="text" value="${esc(state.customPresetName)}" oninput="STG_STOCK.setPresetName(this.value)" placeholder="Preset name (e.g. Ward Cefotaxime 1g/10mL)" class="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs">
                <button type="button" onclick="STG_STOCK.saveCurrentPreset()" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shrink-0">Save</button>
              </div>
              ${customPresets.length ? `
                <div class="flex flex-wrap gap-1">
                  ${customPresets.map(p => `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-bold text-slate-700">${esc(p.name)} <button type="button" onclick="STG_STOCK.deletePreset('${esc(p.id)}')" class="text-rose-600 font-black">×</button></span>`).join('')}
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>
      </div>
    `;

    // PINNED HIGH-CONTRAST LIVE "ADMINISTER" SUMMARY CARD
    const pinnedHtml = `
      <div class="sticky bottom-2 z-30 rounded-2xl bg-slate-900 text-white shadow-2xl border border-slate-700/80 p-3.5 sm:p-4 space-y-2">
        ${out.status === 'error' ? `
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="text-[10px] font-black uppercase tracking-wider text-rose-400">Unit Mismatch</div>
              <div class="text-xs font-bold text-rose-100 mt-0.5">${esc(out.message)}</div>
            </div>
          </div>
        ` : out.status === 'awaiting' ? `
          <div class="text-xs text-slate-300 font-semibold text-center py-1">${esc(out.message)}</div>
        ` : `
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[10px] font-extrabold uppercase tracking-wider text-teal-400">Administer</span>
                ${stgRes && stgRes.capApplied ? `<span class="px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 text-[10px] font-extrabold">Max dose capped</span>` : ''}
                ${isDoNotCrush && state.formType === 'solid_oral' ? `<span class="px-1.5 py-0.5 rounded bg-rose-500/30 text-rose-200 text-[10px] font-extrabold">DO NOT CRUSH</span>` : ''}
              </div>
              <div class="flex flex-wrap items-baseline gap-2 mt-0.5">
                <span class="text-2xl sm:text-3xl font-black tracking-tight text-white">${out.kind === 'iv_infusion' ? 'Run:' : 'Give:'} <span class="text-teal-300">${esc(out.primaryDisplay)}</span></span>
                <span class="px-2 py-0.5 rounded-lg bg-teal-600 text-white text-xs font-black">${esc(out.freqLabel)}</span>
              </div>
            </div>
            <button type="button" onclick="STG_STOCK.toggleMathDrawer()" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold text-slate-200 shrink-0">
              ${state.showMathDrawer ? 'Hide math ▴' : 'Verify math ▾'}
            </button>
          </div>

          ${out.rangeSummary ? `<div class="text-[11px] text-slate-300 font-medium leading-snug">${esc(out.rangeSummary)}</div>` : ''}
          ${out.ivNote ? `<div class="text-[11px] text-teal-200 font-semibold bg-white/5 rounded-lg px-2.5 py-1">${esc(out.ivNote)}</div>` : ''}

          ${(out.alerts || []).length ? `
            <div class="space-y-1 pt-0.5">
              ${out.alerts.map(al => `
                <div class="px-2.5 py-1.5 rounded-lg text-[11px] leading-snug ${al.level === 'red' ? 'bg-rose-500/20 border border-rose-400/40 text-rose-100' : 'bg-amber-500/20 border border-amber-400/40 text-amber-100'}">
                  <span class="font-extrabold">${al.level === 'red' ? '⛔' : '⚠'} ${esc(al.title)}:</span> ${esc(al.detail)}
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox(
            'stock-conv-work',
            [
              stgRes && stgRes.explanation ? stgRes.explanation : ('Target order: ' + (out.primaryDisplay || '—') + ' ' + (out.freqLabel || '')),
              ...(out.steps || []),
              out.rangeSummary ? ('Range check: ' + out.rangeSummary) : null
            ].filter(Boolean)
          ) : ''}
          ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA STG/EML Jul 2026 • SAMF • SAHPRA Stock Formulations') : ''}
          ${state.showMathDrawer ? `
            <div class="pt-2 border-t border-slate-700/80 space-y-1.5 text-[11px] text-slate-300">
              ${stgRes && stgRes.explanation ? `<div class="font-mono text-teal-200">${esc(stgRes.explanation)}</div>` : ''}
              <ol class="list-decimal pl-4 space-y-0.5 font-mono text-[10px] text-slate-300">
                ${(out.steps || []).map(st => `<li>${esc(st)}</li>`).join('')}
              </ol>
              ${activeInd && activeInd.notes ? `<div class="text-slate-200 pt-1 border-t border-slate-800">${esc(activeInd.notes)}</div>` : ''}
              ${activeDrug && activeDrug.sourceVariances && activeDrug.sourceVariances.length ? `
                <div class="pt-1 border-t border-slate-800 text-amber-200">
                  <span class="font-extrabold">Other Handouts (STG Prioritised):</span>
                  ${activeDrug.sourceVariances.map(v => `${esc(v.source)}: ${esc(v.otherNote)}`).join(' • ')}
                </div>
              ` : ''}
            </div>
          ` : ''}
        `}
      </div>
    `;

    return { sectionsHtml, pinnedHtml, out };
  }

  function renderPanel(stgRes, drugId, indId, weightKg) {
    const built = renderCompactSections(stgRes, drugId, indId, weightKg, null, null);
    return `<div class="space-y-2.5">${built.sectionsHtml}${built.pinnedHtml}</div>`;
  }

  function refreshParent(focusId) {
    if (typeof document !== 'undefined' && document.getElementById('dosingCalcRoot') && window.DOSING_CALC && typeof window.DOSING_CALC.refresh === 'function') {
      window.DOSING_CALC.refresh();
    } else if (window.STG_MODULE && typeof window.STG_MODULE.refreshCalculator === 'function') {
      window.STG_MODULE.refreshCalculator();
    }
    if (focusId && typeof document !== 'undefined') {
      const el = document.getElementById(focusId);
      if (el) {
        el.focus();
        try { el.setSelectionRange(el.value.length, el.value.length); } catch (e) {}
      }
    }
  }

  window.STG_STOCK = {
    renderPanel,
    renderCompactSections,
    computeConversion,
    setField(key, val, focusId) {
      state[key] = val;
      if (key === 'formType') state.activePresetNote = '';
      refreshParent(focusId);
    },
    selectTier(tier, val) {
      state.activeTier = tier;
      state.manualOverride = false;
      state.targetMode = 'single';
      state.targetAmount = String(val);
      refreshParent();
    },
    setTargetManual(val) {
      state.activeTier = 'custom';
      state.manualOverride = true;
      state.targetAmount = val;
      refreshParent('stkTargetAmt');
    },
    setTargetUnit(val) {
      state.activeTier = 'custom';
      state.manualOverride = true;
      state.targetUnit = val;
      refreshParent();
    },
    resyncFromStg() {
      state.manualOverride = false;
      state.activeTier = 'high';
      state.lastSyncedSig = '';
      refreshParent();
    },
    toggleSavePreset() {
      state.showSavePreset = !state.showSavePreset;
      refreshParent();
    },
    toggleMathDrawer() {
      state.showMathDrawer = !state.showMathDrawer;
      refreshParent();
    },
    applyPreset(presetId) {
      const all = [...DEFAULT_SA_PRESETS, ...loadCustomPresets()];
      const p = all.find(x => x.id === presetId);
      if (!p) return;
      state.formType = p.formType || 'oral_liquid';
      state.stockStrength = String(p.strength || '');
      state.stockUnit = p.unit || 'mg';
      state.stockVolume = String(p.volume || '5');
      state.solidKind = p.solidKind || 'tablet';
      state.splittable = p.splittable !== false;
      if (p.durationHr) state.infusionHours = String(p.durationHr);
      state.activePresetNote = p.note || '';
      refreshParent();
    },
    setPresetName(val) {
      state.customPresetName = val;
    },
    saveCurrentPreset() {
      const name = (state.customPresetName || '').trim() || `${state.stockStrength} ${state.stockUnit}/${state.formType === 'solid_oral' ? state.solidKind : state.stockVolume + ' mL'}`;
      const list = loadCustomPresets();
      list.push({
        id: 'custom-' + Date.now(),
        name,
        formType: state.formType,
        strength: state.stockStrength,
        unit: state.stockUnit,
        volume: state.stockVolume,
        solidKind: state.solidKind,
        splittable: state.splittable,
        durationHr: state.infusionHours,
        custom: true
      });
      saveCustomPresets(list);
      state.customPresetName = '';
      state.showSavePreset = false;
      refreshParent();
    },
    deletePreset(id) {
      saveCustomPresets(loadCustomPresets().filter(p => p.id !== id));
      refreshParent();
    },
    _getState() { return state; }
  };
})();
