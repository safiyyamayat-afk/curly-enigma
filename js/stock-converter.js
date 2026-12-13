/* ============================================================================
 * MAYAT STUDY HUB v18.0 — AVAILABLE STOCK / ON-HAND FORMULATION CONVERTER
 * Connects directly to the STG Paediatric Dosing Calculator to convert any
 * calculated or manually entered target dose into exact mL, tablet count,
 * or IV infusion rate (mL/hr + drops/min) with SA hospital safety guardrails.
 * ============================================================================ */
(function () {
  'use strict';

  const PRESETS_KEY = 'mayat_stg_stock_presets_v1';

  const DEFAULT_SA_PRESETS = [
    { id: 'sa-panado-120',    name: 'Panado Syrup (120 mg / 5 mL)',          formType: 'oral_liquid', strength: '120', unit: 'mg',  volume: '5',   solidKind: 'tablet', splittable: true },
    { id: 'sa-perfalgan-10',  name: 'Paracetamol IV / Perfalgan (10 mg/mL)', formType: 'iv_bolus',    strength: '10',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-panado-500t',   name: 'Paracetamol 500 mg Tab',                formType: 'solid_oral',  strength: '500', unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-ibuprofen-100', name: 'Ibuprofen Syrup (100 mg / 5 mL)',       formType: 'oral_liquid', strength: '100', unit: 'mg',  volume: '5',   solidKind: 'tablet', splittable: true },
    { id: 'sa-amox-250',      name: 'Amoxicillin Susp (250 mg / 5 mL)',      formType: 'oral_liquid', strength: '250', unit: 'mg',  volume: '5',   solidKind: 'tablet', splittable: true },
    { id: 'sa-coamox-156',    name: 'Co-amoxiclav (156 mg / 5 mL)',          formType: 'oral_liquid', strength: '125', unit: 'mg',  volume: '5',   solidKind: 'tablet', splittable: true, note: '125 mg amoxicillin + 31.25 mg clavulanate per 5 mL (dosed on amoxicillin component)' },
    { id: 'sa-benpen-300',    name: 'Benzylpenicillin IV (300 mg / 2 mL)',   formType: 'iv_bolus',    strength: '300', unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-ampicillin-500',name: 'Ampicillin IV (500 mg / 5 mL)',         formType: 'iv_bolus',    strength: '500', unit: 'mg',  volume: '5',   solidKind: 'tablet', splittable: true },
    { id: 'sa-clox-500',      name: 'Cloxacillin IV (500 mg / 5 mL)',        formType: 'iv_bolus',    strength: '500', unit: 'mg',  volume: '5',   solidKind: 'tablet', splittable: true },
    { id: 'sa-gent-80',       name: 'Gentamicin IV (80 mg / 2 mL)',          formType: 'iv_bolus',    strength: '80',  unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-amikacin-500',  name: 'Amikacin IV (500 mg / 2 mL)',           formType: 'iv_bolus',    strength: '500', unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-ceftriax-1g',   name: 'Ceftriaxone IV (1 g / 10 mL)',          formType: 'iv_bolus',    strength: '1',   unit: 'g',   volume: '10',  solidKind: 'tablet', splittable: true },
    { id: 'sa-cefotax-1g',    name: 'Cefotaxime IV (1 g / 10 mL)',           formType: 'iv_bolus',    strength: '1',   unit: 'g',   volume: '10',  solidKind: 'tablet', splittable: true },
    { id: 'sa-merop-500',     name: 'Meropenem IV (500 mg / 10 mL)',         formType: 'iv_bolus',    strength: '500', unit: 'mg',  volume: '10',  solidKind: 'tablet', splittable: true },
    { id: 'sa-vanc-500',      name: 'Vancomycin IV (500 mg / 10 mL)',        formType: 'iv_infusion', strength: '500', unit: 'mg',  volume: '100', durationHr: '1', note: 'Dilute to <=5 mg/mL and infuse over >=60 min (avoid Red Man Syndrome)' },
    { id: 'sa-metro-500',     name: 'Metronidazole IV (500 mg / 100 mL)',    formType: 'iv_infusion', strength: '500', unit: 'mg',  volume: '100', durationHr: '0.5' },
    { id: 'sa-adren-1000',    name: 'Adrenaline 1:1000 (1 mg / 1 mL)',       formType: 'iv_bolus',    strength: '1',   unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-adren-10000',   name: 'Adrenaline 1:10 000 (1 mg / 10 mL)',    formType: 'iv_bolus',    strength: '1',   unit: 'mg',  volume: '10',  solidKind: 'tablet', splittable: true, note: 'Resus dilution: 1 mL of 1:1000 + 9 mL NS = 0.1 mg/mL (0.1 mL/kg = 0.01 mg/kg)' },
    { id: 'sa-hydro-100',     name: 'Hydrocortisone IV (100 mg / 2 mL)',     formType: 'iv_bolus',    strength: '100', unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-dex-4',         name: 'Dexamethasone IV (4 mg / 1 mL)',        formType: 'iv_bolus',    strength: '4',   unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-pred-5t',       name: 'Prednisone 5 mg Tab',                   formType: 'solid_oral',  strength: '5',   unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-furo-20',       name: 'Furosemide IV (20 mg / 2 mL)',          formType: 'iv_bolus',    strength: '20',  unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-phenytoin-250', name: 'Phenytoin IV (250 mg / 5 mL)',          formType: 'iv_infusion', strength: '250', unit: 'mg',  volume: '50',  durationHr: '0.5', note: 'Dilute in 0.9% NaCl ONLY (precipitates in dextrose). Max rate 1 mg/kg/min.' },
    { id: 'sa-phenobarb-200', name: 'Phenobarbitone IV (200 mg / 1 mL)',     formType: 'iv_bolus',    strength: '200', unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-levetir-500',   name: 'Levetiracetam IV (500 mg / 5 mL)',      formType: 'iv_infusion', strength: '500', unit: 'mg',  volume: '50',  durationHr: '0.25' },
    { id: 'sa-midaz-15',      name: 'Midazolam IV (15 mg / 3 mL)',           formType: 'iv_bolus',    strength: '15',  unit: 'mg',  volume: '3',   solidKind: 'tablet', splittable: true },
    { id: 'sa-ketamine-50',   name: 'Ketamine IV (50 mg / 1 mL)',            formType: 'iv_bolus',    strength: '50',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-ondan-4',       name: 'Ondansetron IV (4 mg / 2 mL)',          formType: 'iv_bolus',    strength: '4',   unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-valproate-200',  name: 'Epilim / Valproate Syrup (200 mg / 5 mL)', formType: 'oral_liquid', strength: '200', unit: 'mg',  volume: '5',   solidKind: 'tablet', splittable: true },
    { id: 'sa-cbz-100',        name: 'Carbamazepine Syrup (100 mg / 5 mL)',      formType: 'oral_liquid', strength: '100', unit: 'mg',  volume: '5',   solidKind: 'tablet', splittable: true },
    { id: 'sa-levetir-100s',   name: 'Levetiracetam Syrup (100 mg / 1 mL)',      formType: 'oral_liquid', strength: '100', unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-risper-1s',      name: 'Risperidone Syrup (1 mg / 1 mL)',          formType: 'oral_liquid', strength: '1',   unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-pred-3s',        name: 'Prednisolone / Aspelone Syrup (3 mg/mL)',  formType: 'oral_liquid', strength: '3',   unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-vigab-500t',     name: 'Vigabatrin / Sabril 500 mg Tab',           formType: 'solid_oral',  strength: '500', unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-lamo-25t',       name: 'Lamotrigine 25 mg Tab',                    formType: 'solid_oral',  strength: '25',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-topir-25t',      name: 'Topiramate 25 mg Tab (DO NOT CRUSH)',      formType: 'solid_oral',  strength: '25',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: false, note: 'Do NOT crush, cut, or dissolve Topiramate tablets' },
    { id: 'sa-clobaz-10t',     name: 'Clobazam / Urbanol 10 mg Tab',             formType: 'solid_oral',  strength: '10',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-clonaz-1t',      name: 'Clonazepam / Rivotril 1 mg Tab',           formType: 'solid_oral',  strength: '1',   unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true, note: '1 mg tab is scored cleanly into quarters (0.25 mg)' },
    { id: 'sa-baclof-10t',     name: 'Baclofen 10 mg Tab',                       formType: 'solid_oral',  strength: '10',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-mpd-10t',        name: 'Methylphenidate / Ritalin SA 10 mg Tab',   formType: 'solid_oral',  strength: '10',  unit: 'mg',  volume: '1',   solidKind: 'tablet', splittable: true },
    { id: 'sa-adenosine-6',    name: 'Adenosine IV (6 mg / 2 mL)',               formType: 'iv_bolus',    strength: '6',   unit: 'mg',  volume: '2',   solidKind: 'tablet', splittable: true },
    { id: 'sa-amiodarone-150', name: 'Amiodarone IV (150 mg / 3 mL)',            formType: 'iv_bolus',    strength: '150', unit: 'mg',  volume: '3',   solidKind: 'tablet', splittable: true },
    { id: 'sa-morph-inf',     name: 'Morphine Infusion (50 mg / 50 mL)',     formType: 'iv_infusion', strength: '50',  unit: 'mg',  volume: '50',  durationHr: '24' }
  ];

  // Unit conversion families (to base unit within family)
  const UNIT_FAMILY = {
    'mcg':  { family: 'mass', factor: 1,       label: 'mcg' },
    'µg':   { family: 'mass', factor: 1,       label: 'mcg' },
    'ug':   { family: 'mass', factor: 1,       label: 'mcg' },
    'mg':   { family: 'mass', factor: 1000,    label: 'mg' },
    'g':    { family: 'mass', factor: 1000000, label: 'g' },
    'iu':   { family: 'iu',   factor: 1,       label: 'IU' },
    'u':    { family: 'iu',   factor: 1,       label: 'IU' },
    'units':{ family: 'iu',   factor: 1,       label: 'IU' },
    'mmol': { family: 'mmol', factor: 1,       label: 'mmol' }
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
    stockStrength: '120',
    stockUnit: 'mg',
    stockVolume: '5',
    solidKind: 'tablet',     // 'tablet' | 'capsule' | 'suppository'
    splittable: true,
    infusionHours: '1',
    dropFactor: '60',        // '60' (paed micro-drip) | '20' (macro-drip)
    // Target dose (auto-synced from STG calculator unless manually overridden)
    manualOverride: false,
    targetAmount: '',
    targetUnit: 'mg',
    targetMode: 'single',    // 'single' (per dose) | 'daily' (total daily divided by dosesPerDay)
    dosesPerDay: 3,          // 1, 2, 3, 4, 6
    activePresetNote: '',
    customPresetName: '',
    lastSyncedSig: '',
    lastSyncedDrugId: '',
    rangeInfo: null
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Parse single or range dose strings like "187.5 mg", "75–150 mg", "0.15 mg (150 mcg)"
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

  // Auto-sync target dose & matching SA hospital stock preset when STG inputs change
  function syncFromStgResult(stgRes, drugId, indId, weightKg) {
    if (drugId && drugId !== state.lastSyncedDrugId) {
      state.lastSyncedDrugId = drugId;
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
    if (!state.manualOverride) {
      const parsed = parseDoseString(stgRes.dosePerAdmin);
      if (parsed) {
        state.rangeInfo = parsed.isRange ? { low: parsed.low, mid: +((parsed.low + parsed.high) / 2).toFixed(2), high: parsed.high, unit: parsed.unit } : null;
        state.targetAmount = String(parsed.isRange ? parsed.high : parsed.value);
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
    // Nearest quarter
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

    if (!isFinite(targetVal) || targetVal <= 0) {
      return { status: 'awaiting', message: 'Enter a patient weight above (to auto-fill from the STG calculator) or type a target dose below.' };
    }
    if (!isFinite(stockStr) || stockStr <= 0 || (!isFinite(stockVol) || stockVol <= 0)) {
      return { status: 'awaiting', message: 'Enter a valid positive stock strength and volume.' };
    }

    const tMeta = UNIT_FAMILY[String(state.targetUnit).toLowerCase()];
    const sMeta = UNIT_FAMILY[String(state.stockUnit).toLowerCase()];
    if (!tMeta || !sMeta) {
      return { status: 'error', message: 'Unsupported dosing unit selected.' };
    }
    if (tMeta.family !== sMeta.family) {
      return {
        status: 'error',
        message: `Incompatible Units: Target dose is in ${tMeta.label} (${tMeta.family}), but on-hand stock is in ${sMeta.label} (${sMeta.family}). Cannot safely convert ${tMeta.label} to ${sMeta.label}.`
      };
    }

    // Single dose in targetUnit
    const singleDoseTargetUnit = state.targetMode === 'daily' ? (targetVal / dosesPerDay) : targetVal;
    const dailyDoseTargetUnit = state.targetMode === 'daily' ? targetVal : (targetVal * dosesPerDay);

    // Convert single & daily dose into stockUnit for exact division
    const conversionRatio = tMeta.factor / sMeta.factor;
    const singleDoseInStockUnit = singleDoseTargetUnit * conversionRatio;
    const dailyDoseInStockUnit = dailyDoseTargetUnit * conversionRatio;

    const steps = [];
    const alerts = [];

    if (state.targetMode === 'daily') {
      steps.push(`Single Dose = Daily Dose (${targetVal} ${tMeta.label}/day) ÷ ${dosesPerDay} doses/day = ${+singleDoseTargetUnit.toFixed(4)} ${tMeta.label}/dose`);
    } else {
      steps.push(`Target Single Dose = ${+singleDoseTargetUnit.toFixed(4)} ${tMeta.label} (${dosesPerDay}×/day → ${+dailyDoseTargetUnit.toFixed(4)} ${tMeta.label}/24h)`);
    }

    // High-alert unit conversion guardrail
    if (tMeta.label !== sMeta.label) {
      steps.push(`Unit Conversion: ${+singleDoseTargetUnit.toFixed(4)} ${tMeta.label} × ${conversionRatio} = ${+singleDoseInStockUnit.toFixed(4)} ${sMeta.label}`);
      alerts.push({
        level: 'amber',
        title: `High-Alert Unit Conversion (${tMeta.label} → ${sMeta.label})`,
        detail: `Converted ${+singleDoseTargetUnit.toFixed(4)} ${tMeta.label} to ${+singleDoseInStockUnit.toFixed(4)} ${sMeta.label} (factor ×${conversionRatio}). Double-check decimal placement before drawing up.`
      });
    }

    // STG Max Single & Max Daily Guardrail Checks
    if (stgRes && stgRes.status === 'ok') {
      const maxS = parseDoseString(stgRes.maxSingleDose);
      if (maxS && UNIT_FAMILY[maxS.unit.toLowerCase()].family === tMeta.family) {
        const maxSInTarget = maxS.value * (UNIT_FAMILY[maxS.unit.toLowerCase()].factor / tMeta.factor);
        if (singleDoseTargetUnit > maxSInTarget * 1.001) {
          alerts.push({
            level: 'red',
            title: 'Exceeds STG Maximum Single Dose',
            detail: `Target single dose (${+singleDoseTargetUnit.toFixed(2)} ${tMeta.label}) exceeds STG max single dose (${maxS.value} ${maxS.unit}). Verify indication and cap dose.`
          });
        }
      }
      const maxD = parseDoseString(stgRes.maxDailyDose);
      if (maxD && UNIT_FAMILY[maxD.unit.toLowerCase()].family === tMeta.family) {
        const maxDInTarget = maxD.value * (UNIT_FAMILY[maxD.unit.toLowerCase()].factor / tMeta.factor);
        if (dailyDoseTargetUnit > maxDInTarget * 1.001) {
          alerts.push({
            level: 'red',
            title: 'Exceeds STG Maximum Daily Dose',
            detail: `Calculated 24-hour dose (${+dailyDoseTargetUnit.toFixed(2)} ${tMeta.label}/day) exceeds STG max daily dose (${maxD.value} ${maxD.unit}/day).`
          });
        }
      }
    }

    // FORMULATION-SPECIFIC CALCULATION
    if (state.formType === 'solid_oral') {
      const exactUnits = singleDoseInStockUnit / stockStr;
      const dailyUnits = dailyDoseInStockUnit / stockStr;
      const frac = formatPracticalFraction(exactUnits);
      const kindLabel = state.solidKind === 'capsule' ? 'capsule' : (state.solidKind === 'suppository' ? 'suppository' : 'tablet');
      steps.push(`Exact Count = Required Dose (${+singleDoseInStockUnit.toFixed(4)} ${sMeta.label}) ÷ Stock Strength (${stockStr} ${sMeta.label}/${kindLabel}) = ${exactUnits.toFixed(2)} ${kindLabel}s`);

      const isWhole = Math.abs(exactUnits - Math.round(exactUnits)) < 0.05;
      if (!isWhole) {
        if (!state.splittable || state.solidKind === 'capsule') {
          alerts.push({
            level: 'red',
            title: `Cannot Safely Split ${kindLabel.charAt(0).toUpperCase() + kindLabel.slice(1)}`,
            detail: `Exact dose requires ${exactUnits.toFixed(2)} ${kindLabel}s, which cannot be accurately split. Switch to an oral liquid/suspension formulation or contact pharmacy.`
          });
        } else if (exactUnits < 0.25 || frac.pctDiff > 10) {
          alerts.push({
            level: 'amber',
            title: 'Impractical Tablet Fraction (>10% Dose Variance)',
            detail: `Exact dose (${exactUnits.toFixed(2)} tablets) differs by ${frac.pctDiff.toFixed(1)}% from nearest practical fraction (${frac.label}). Use an oral liquid/suspension for paediatric accuracy.`
          });
        } else {
          alerts.push({
            level: 'amber',
            title: 'Verify Tablet Is Scored Before Splitting',
            detail: `Nearest practical split is ${frac.label} ${kindLabel} (${frac.pctDiff.toFixed(1)}% variance). Only split scored immediate-release tablets; never split enteric-coated or modified-release tablets.`
          });
        }
      }

      return {
        status: 'ok',
        kind: 'solid_oral',
        exactUnits: exactUnits.toFixed(2),
        practicalLabel: `${frac.label} ${kindLabel}${frac.practicalVal === 1 ? '' : 's'}`,
        dailyUnits: dailyUnits.toFixed(2),
        kindLabel,
        steps,
        alerts
      };
    }

    // Liquid, IV Bolus, or IV Infusion
    const concPerMl = stockStr / stockVol; // in stockUnit / mL
    const volPerDose = singleDoseInStockUnit / concPerMl;
    const volPer24h = dailyDoseInStockUnit / concPerMl;
    const roundedDoseVol = roundVol(volPerDose);
    const rounded24hVol = roundVol(volPer24h);

    steps.push(`Stock Concentration = ${stockStr} ${sMeta.label} ÷ ${stockVol} mL = ${+concPerMl.toFixed(4)} ${sMeta.label}/mL`);
    steps.push(`Volume per Dose = Required Dose (${+singleDoseInStockUnit.toFixed(4)} ${sMeta.label}) ÷ Concentration (${+concPerMl.toFixed(4)} ${sMeta.label}/mL) = ${volPerDose.toFixed(3)} mL → give ${roundedDoseVol} mL`);
    steps.push(`Total 24h Volume = ${volPerDose.toFixed(3)} mL × ${dosesPerDay} doses/day = ${rounded24hVol} mL/24h`);

    // Tiny / Large volume guardrails
    if (volPerDose < 0.1) {
      alerts.push({
        level: 'red',
        title: 'Very Small Draw-Up Volume (< 0.1 mL)',
        detail: `Calculated volume is ${volPerDose.toFixed(3)} mL — too small to measure accurately even with a 1 mL syringe. Dilute stock (e.g. 1:10 with compatible diluent) before drawing up.`
      });
    } else if (state.formType === 'oral_liquid') {
      if ((isFinite(weightKg) && weightKg < 5 && volPerDose > 5) || volPerDose > 20) {
        alerts.push({
          level: 'amber',
          title: 'Unusually Large Oral Volume for Paediatric Patient',
          detail: `${roundedDoseVol} mL per oral dose is large${isFinite(weightKg) && weightKg < 5 ? ' for an infant < 5 kg' : ''}. Consider a higher-strength suspension (e.g. 250 mg/5 mL instead of 125 mg/5 mL) or re-check dose.`
        });
      }
    } else if (state.formType === 'iv_bolus') {
      if ((isFinite(weightKg) && weightKg < 5 && volPerDose > 5) || volPerDose > 20) {
        alerts.push({
          level: 'amber',
          title: 'Large IV Bolus Volume',
          detail: `${roundedDoseVol} mL is a large single IV bolus for a paediatric patient. Verify concentration and consider administering as a slow IV infusion per STG.`
        });
      }
    }

    if (state.formType === 'iv_infusion') {
      const durHr = parseFloat(state.infusionHours);
      const df = parseInt(state.dropFactor, 10) || 60;
      if (!isFinite(durHr) || durHr <= 0) {
        return { status: 'awaiting', message: 'Enter an infusion duration (hours) greater than 0.' };
      }
      const rateMlHr = volPerDose / durHr;
      const dropsPerMin = (rateMlHr * df) / 60;
      const microDropsMin = rateMlHr; // 60 drops/mL -> drops/min == mL/hr
      const macroDropsMin = (rateMlHr * 20) / 60;
      steps.push(`Infusion Rate = ${volPerDose.toFixed(2)} mL ÷ ${durHr} hr = ${roundVol(rateMlHr)} mL/hr`);
      steps.push(`Drop Rate (${df} drops/mL set) = (${roundVol(rateMlHr)} mL/hr × ${df}) ÷ 60 = ${Math.round(dropsPerMin)} drops/min`);

      return {
        status: 'ok',
        kind: 'iv_infusion',
        concDisplay: `${+concPerMl.toFixed(4)} ${sMeta.label}/mL`,
        volPerDoseDisplay: `${roundedDoseVol} mL`,
        rateMlHrDisplay: `${roundVol(rateMlHr)} mL/hr`,
        dropsPerMinDisplay: `${Math.round(dropsPerMin)} drops/min`,
        microDropsMin: Math.round(microDropsMin),
        macroDropsMin: Math.round(macroDropsMin),
        dropFactor: df,
        durHr,
        steps,
        alerts
      };
    }

    return {
      status: 'ok',
      kind: state.formType,
      concDisplay: `${+concPerMl.toFixed(4)} ${sMeta.label}/mL`,
      volPerDoseDisplay: `${roundedDoseVol} mL`,
      volPer24hDisplay: `${rounded24hVol} mL / 24h`,
      dosesPerDay,
      steps,
      alerts
    };
  }

  function renderPanel(stgRes, drugId, indId, weightKg) {
    syncFromStgResult(stgRes, drugId, indId, weightKg);
    const out = computeConversion(stgRes, weightKg);
    const customPresets = loadCustomPresets();
    const allPresets = [...DEFAULT_SA_PRESETS, ...customPresets];

    const formTabs = [
      { id: 'oral_liquid', label: 'Oral Liquid / Syrup' },
      { id: 'iv_bolus',    label: 'IV Ampoule / Vial' },
      { id: 'iv_infusion', label: 'IV Bag / Infusion' },
      { id: 'solid_oral',  label: 'Tablets / Capsules' }
    ];

    const units = ['mg', 'mcg', 'g', 'IU', 'mmol'];
    const isSynced = !state.manualOverride && stgRes && stgRes.status === 'ok';

    return `
      <div id="stgStockConverterPanel" class="bg-white rounded-2xl border-2 border-teal-200 p-5 shadow-sm space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-md bg-teal-700 text-white text-[10px] font-extrabold uppercase tracking-wider">Ward Practical Converter</span>
              ${isSynced ? `<span class="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">✓ Synced from STG Calculator</span>` : `<span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-extrabold">Manual Target Mode</span>`}
            </div>
            <div class="flex items-center gap-3 mt-1">
              <img loading="lazy" src="${state.formType === 'oral_liquid' || state.formType === 'solid_oral' ? 'assets/img/illustrations/medicine-bottles.webp' : (state.formType === 'iv_bolus' ? 'assets/img/illustrations/vial-drawup.webp' : 'assets/img/illustrations/syringe-drawup.webp')}" alt="" class="w-12 h-12 object-contain bg-teal-50 border border-teal-200 rounded-xl p-1 shrink-0" />
              <h3 class="text-base font-black text-slate-900">Available Stock / On-Hand Formulation — What to Draw Up &amp; Give</h3>
            </div>
            <p class="text-xs text-slate-500">Convert any calculated STG dose into the exact mL, tablet fraction, or IV infusion rate using the stock physically on hand.</p>
          </div>
          ${stgRes && stgRes.status === 'ok' && state.manualOverride ? `
            <button type="button" onclick="STG_STOCK.resyncFromStg()" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">↺ Re-sync STG Dose</button>
          ` : ''}
        </div>

        <!-- One-Tap SA Hospital Stock Presets -->
        <div class="space-y-2">
          <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">One-Tap South African Hospital Stock Presets</div>
          <div class="flex flex-wrap gap-1.5">
            ${allPresets.map(p => `
              <span class="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 hover:bg-teal-50 hover:border-teal-300 transition overflow-hidden">
                <button type="button" onclick="STG_STOCK.applyPreset('${esc(p.id)}')" class="px-2.5 py-1 text-[11px] font-bold text-slate-800">${esc(p.name)}</button>
                ${p.custom ? `<button type="button" onclick="STG_STOCK.deletePreset('${esc(p.id)}')" class="px-1.5 py-1 text-[10px] font-bold text-rose-600 hover:bg-rose-100" title="Remove saved preset">✕</button>` : ''}
              </span>
            `).join('')}
          </div>
          ${state.activePresetNote ? `<div class="text-[11px] font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-2.5 py-1.5">${esc(state.activePresetNote)}</div>` : ''}
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <!-- LEFT: Inputs -->
          <div class="lg:col-span-6 space-y-4">
            <!-- Step A: Target Dose Required -->
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-extrabold text-slate-900">1. Target Dose Required</span>
                <div class="inline-flex rounded-lg bg-white border border-slate-200 p-0.5 text-[10px] font-bold">
                  <button type="button" onclick="STG_STOCK.setField('targetMode','single')" class="px-2 py-0.5 rounded-md ${state.targetMode === 'single' ? 'bg-slate-900 text-white' : 'text-slate-600'}">Per Single Dose</button>
                  <button type="button" onclick="STG_STOCK.setField('targetMode','daily')" class="px-2 py-0.5 rounded-md ${state.targetMode === 'daily' ? 'bg-slate-900 text-white' : 'text-slate-600'}">Total Daily Dose</button>
                </div>
              </div>
              ${state.rangeInfo ? `
                <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span class="font-bold text-slate-600">STG Range:</span>
                  <button type="button" onclick="STG_STOCK.setTargetManual('${state.rangeInfo.low}')" class="px-2 py-0.5 rounded-md border font-bold ${Number(state.targetAmount) === state.rangeInfo.low ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300'}">Low: ${state.rangeInfo.low} ${esc(state.rangeInfo.unit)}</button>
                  <button type="button" onclick="STG_STOCK.setTargetManual('${state.rangeInfo.mid}')" class="px-2 py-0.5 rounded-md border font-bold ${Number(state.targetAmount) === state.rangeInfo.mid ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300'}">Mid: ${state.rangeInfo.mid} ${esc(state.rangeInfo.unit)}</button>
                  <button type="button" onclick="STG_STOCK.setTargetManual('${state.rangeInfo.high}')" class="px-2 py-0.5 rounded-md border font-bold ${Number(state.targetAmount) === state.rangeInfo.high ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300'}">High: ${state.rangeInfo.high} ${esc(state.rangeInfo.unit)}</button>
                </div>
              ` : ''}
              <div class="grid grid-cols-12 gap-2">
                <div class="col-span-5">
                  <label class="text-[10px] font-bold text-slate-500">Dose Amount</label>
                  <input id="stkTargetAmt" type="number" step="any" min="0" value="${esc(state.targetAmount)}" oninput="STG_STOCK.setTargetManual(this.value)" placeholder="e.g. 180" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-extrabold text-slate-900 focus:ring-2 focus:ring-teal-500 focus:outline-none">
                </div>
                <div class="col-span-3">
                  <label class="text-[10px] font-bold text-slate-500">Unit</label>
                  <select onchange="STG_STOCK.setTargetUnit(this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold">
                    ${units.map(u => `<option value="${u}" ${state.targetUnit === u ? 'selected' : ''}>${u}</option>`).join('')}
                  </select>
                </div>
                <div class="col-span-4">
                  <label class="text-[10px] font-bold text-slate-500">Frequency</label>
                  <select onchange="STG_STOCK.setField('dosesPerDay', Number(this.value))" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold">
                    <option value="1" ${state.dosesPerDay === 1 ? 'selected' : ''}>Once daily (Q24H / Stat)</option>
                    <option value="2" ${state.dosesPerDay === 2 ? 'selected' : ''}>Q12H (2×/day)</option>
                    <option value="3" ${state.dosesPerDay === 3 ? 'selected' : ''}>Q8H (3×/day)</option>
                    <option value="4" ${state.dosesPerDay === 4 ? 'selected' : ''}>Q6H (4×/day)</option>
                    <option value="6" ${state.dosesPerDay === 6 ? 'selected' : ''}>Q4H (6×/day)</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Step B: What I Have On Hand -->
            <div class="p-3.5 rounded-xl bg-teal-50/50 border border-teal-200 space-y-3">
              <div class="text-xs font-extrabold text-teal-950">2. What I Have On Hand (Stock Formulation)</div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                ${formTabs.map(ft => `
                  <button type="button" onclick="STG_STOCK.setField('formType','${ft.id}')" class="px-2 py-1.5 rounded-lg text-[11px] font-bold border transition ${state.formType === ft.id ? 'bg-teal-700 text-white border-teal-700 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:bg-teal-50'}">${esc(ft.label)}</button>
                `).join('')}
              </div>

              <div class="grid grid-cols-12 gap-2 items-end">
                <div class="${state.formType === 'solid_oral' ? 'col-span-5' : 'col-span-4'}">
                  <label class="text-[10px] font-bold text-slate-600">${state.formType === 'solid_oral' ? 'Strength per Unit' : (state.formType === 'oral_liquid' ? 'Strength Amount' : 'Total Drug Amount')}</label>
                  <input id="stkStrength" type="number" step="any" min="0" value="${esc(state.stockStrength)}" oninput="STG_STOCK.setField('stockStrength', this.value, 'stkStrength')" placeholder="e.g. 120" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-extrabold">
                </div>
                <div class="col-span-3">
                  <label class="text-[10px] font-bold text-slate-600">Stock Unit</label>
                  <select onchange="STG_STOCK.setField('stockUnit', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold">
                    ${units.map(u => `<option value="${u}" ${state.stockUnit === u ? 'selected' : ''}>${u}</option>`).join('')}
                  </select>
                </div>
                ${state.formType === 'solid_oral' ? `
                  <div class="col-span-4">
                    <label class="text-[10px] font-bold text-slate-600">Solid Form</label>
                    <select onchange="STG_STOCK.setField('solidKind', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold">
                      <option value="tablet" ${state.solidKind === 'tablet' ? 'selected' : ''}>Tablet</option>
                      <option value="capsule" ${state.solidKind === 'capsule' ? 'selected' : ''}>Capsule</option>
                      <option value="suppository" ${state.solidKind === 'suppository' ? 'selected' : ''}>Suppository</option>
                    </select>
                  </div>
                ` : `
                  <div class="col-span-5">
                    <label class="text-[10px] font-bold text-slate-600">${state.formType === 'oral_liquid' ? 'Per Volume (mL)' : (state.formType === 'iv_infusion' ? 'Bag / Syringe Vol (mL)' : 'Total Volume (mL)')}</label>
                    <input id="stkVolume" type="number" step="any" min="0" value="${esc(state.stockVolume)}" oninput="STG_STOCK.setField('stockVolume', this.value, 'stkVolume')" placeholder="e.g. 5" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-extrabold">
                  </div>
                `}
              </div>

              ${state.formType === 'solid_oral' && state.solidKind === 'tablet' ? `
                <label class="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input type="checkbox" ${state.splittable ? 'checked' : ''} onchange="STG_STOCK.setField('splittable', this.checked)" class="rounded border-slate-300 text-teal-600">
                  Scored immediate-release tablet (safe to split in ½ or ¼)
                </label>
              ` : ''}

              ${state.formType === 'iv_infusion' ? `
                <div class="grid grid-cols-2 gap-2 pt-1">
                  <div>
                    <label class="text-[10px] font-bold text-slate-600">Infusion Duration (hours)</label>
                    <input id="stkInfHr" type="number" step="any" min="0.1" value="${esc(state.infusionHours)}" oninput="STG_STOCK.setField('infusionHours', this.value, 'stkInfHr')" placeholder="e.g. 1 or 24" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-extrabold">
                  </div>
                  <div>
                    <label class="text-[10px] font-bold text-slate-600">IV Giving Set (Drops/mL)</label>
                    <select onchange="STG_STOCK.setField('dropFactor', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold">
                      <option value="60" ${state.dropFactor === '60' ? 'selected' : ''}>60 drops/mL (Paed Micro-drip)</option>
                      <option value="20" ${state.dropFactor === '20' ? 'selected' : ''}>20 drops/mL (Macro-drip)</option>
                    </select>
                  </div>
                </div>
              ` : ''}

              <!-- Save Custom Preset Row -->
              <div class="pt-2 border-t border-teal-200/70 flex gap-2">
                <input id="stkPresetName" type="text" value="${esc(state.customPresetName)}" oninput="STG_STOCK.setPresetName(this.value)" placeholder="Save this stock as preset (e.g. Ward Cefotaxime 1g/10mL)" class="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs">
                <button type="button" onclick="STG_STOCK.saveCurrentPreset()" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-teal-800 text-white text-xs font-bold shrink-0">+ Save Preset</button>
              </div>
            </div>
          </div>

          <!-- RIGHT: Practical Administration Output + Safety Guardrails -->
          <div class="lg:col-span-6 space-y-3">
            ${out.status === 'error' ? `
              <div class="p-4 rounded-xl bg-rose-50 border-2 border-rose-400 text-rose-950 space-y-1">
                <div class="text-xs font-extrabold uppercase text-rose-800">⛔ Unit Mismatch Error</div>
                <p class="text-sm font-bold">${esc(out.message)}</p>
              </div>
            ` : out.status === 'awaiting' ? `
              <div class="p-5 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center text-xs text-slate-600">
                ${esc(out.message)}
              </div>
            ` : `
              <!-- Primary Draw-Up / Give Output -->
              ${out.kind === 'solid_oral' ? `
                <div class="grid grid-cols-2 gap-3">
                  <div class="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-400">
                    <div class="text-[10px] font-extrabold uppercase text-emerald-800">Give Per Dose (Practical)</div>
                    <div class="text-2xl font-black text-emerald-950 mt-0.5">${esc(out.practicalLabel)}</div>
                    <div class="text-[11px] font-semibold text-emerald-800 mt-0.5">Exact: ${esc(out.exactUnits)} ${esc(out.kindLabel)}s</div>
                  </div>
                  <div class="p-4 rounded-xl bg-indigo-50 border border-indigo-200">
                    <div class="text-[10px] font-extrabold uppercase text-indigo-800">Total Per 24 Hours</div>
                    <div class="text-xl font-black text-indigo-950 mt-0.5">${esc(out.dailyUnits)} ${esc(out.kindLabel)}s</div>
                  </div>
                </div>
              ` : out.kind === 'iv_infusion' ? `
                <div class="grid grid-cols-2 gap-3">
                  <div class="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-400">
                    <div class="text-[10px] font-extrabold uppercase text-emerald-800">Infusion Rate</div>
                    <div class="text-2xl font-black text-emerald-950 mt-0.5">${esc(out.rateMlHrDisplay)}</div>
                    <div class="text-[11px] font-semibold text-emerald-800 mt-0.5">Total Vol: ${esc(out.volPerDoseDisplay)} over ${esc(out.durHr)} hr</div>
                  </div>
                  <div class="p-4 rounded-xl bg-indigo-50 border border-indigo-200">
                    <div class="text-[10px] font-extrabold uppercase text-indigo-800">Drop Rate (${out.dropFactor} d/mL)</div>
                    <div class="text-2xl font-black text-indigo-950 mt-0.5">${esc(out.dropsPerMinDisplay)}</div>
                    <div class="text-[11px] font-semibold text-indigo-800 mt-0.5">Micro (60): ${out.microDropsMin}/min • Macro (20): ${out.macroDropsMin}/min</div>
                  </div>
                  <div class="col-span-2 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                    <span class="font-bold text-slate-600">Infusion Concentration</span>
                    <span class="font-black text-slate-900">${esc(out.concDisplay)}</span>
                  </div>
                </div>
              ` : `
                <div class="grid grid-cols-2 gap-3">
                  <div class="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-400">
                    <div class="text-[10px] font-extrabold uppercase text-emerald-800">Draw Up / Give Per Dose</div>
                    <div class="text-3xl font-black text-emerald-950 mt-0.5">${esc(out.volPerDoseDisplay)}</div>
                    <div class="text-[11px] font-semibold text-emerald-800 mt-0.5">Conc: ${esc(out.concDisplay)}</div>
                  </div>
                  <div class="p-4 rounded-xl bg-indigo-50 border border-indigo-200">
                    <div class="text-[10px] font-extrabold uppercase text-indigo-800">Total Volume Per 24h</div>
                    <div class="text-xl font-black text-indigo-950 mt-0.5">${esc(out.volPer24hDisplay)}</div>
                    <div class="text-[11px] font-semibold text-indigo-800 mt-0.5">${out.dosesPerDay} dose${out.dosesPerDay > 1 ? 's' : ''} / 24 hours</div>
                  </div>
                </div>
              `}

              <!-- Safety Guardrail Alerts -->
              ${(out.alerts || []).map(al => `
                <div class="p-3 rounded-xl border-2 text-xs space-y-0.5 ${al.level === 'red' ? 'bg-rose-50 border-rose-400 text-rose-950' : 'bg-amber-50 border-amber-400 text-amber-950'}">
                  <div class="font-extrabold">${al.level === 'red' ? '⛔' : '⚠'} ${esc(al.title)}</div>
                  <div class="leading-relaxed">${esc(al.detail)}</div>
                </div>
              `).join('')}

              <!-- Step-by-Step Math Verification -->
              <div class="p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs space-y-1.5">
                <div class="text-[10px] font-extrabold uppercase tracking-wider text-teal-300">Step-by-Step Formula Verification</div>
                <ol class="list-decimal pl-4 space-y-1 text-slate-200 font-mono text-[11px]">
                  ${(out.steps || []).map(st => `<li>${esc(st)}</li>`).join('')}
                </ol>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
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
    computeConversion,
    setField(key, val, focusId) {
      state[key] = val;
      if (key === 'formType') state.activePresetNote = '';
      refreshParent(focusId);
    },
    setTargetManual(val) {
      state.manualOverride = true;
      state.targetAmount = val;
      refreshParent('stkTargetAmt');
    },
    setTargetUnit(val) {
      state.manualOverride = true;
      state.targetUnit = val;
      refreshParent();
    },
    resyncFromStg() {
      state.manualOverride = false;
      state.lastSyncedSig = '';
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
      refreshParent();
    },
    deletePreset(id) {
      saveCustomPresets(loadCustomPresets().filter(p => p.id !== id));
      refreshParent();
    },
    _getState() { return state; }
  };
})();
