/* ============================================================================
 * MAYAT STUDY HUB v19.0 — COMPREHENSIVE PAEDIATRIC DOSING CALCULATOR
 * Dedicated top-level module combining:
 *   1. ALL 134 SA Paediatric STG & EML (March 2026) Drugs
 *   2. ALL 154 CHBAH (Bara) Paediatric ICU Drugs (Paediatrics Only)
 *   3. Fully Connected "Available Stock / On-Hand Formulation" Converter
 *   4. Bara PICU Inotrope Infusion Rate Calculator (SS / DS / QS dilutions)
 *   5. Live Paediatric Resuscitation, Blood Transfusion & NHLS Drug Levels
 * ============================================================================ */
(function () {
  'use strict';

  const ui = {
    subTab: 'drugs', // 'drugs' | 'inotropes' | 'resus' | 'levels'
    weightKg: '15',
    ageVal: '3',
    ageUnit: 'years', // 'months' | 'years'
    heightCm: '',
    query: '',
    sourceFilter: 'ALL', // 'ALL' | 'STG' | 'BARA_PICU'
    categoryFilter: 'ALL',
    selectedDrugId: 'f-ibuprofen',
    selectedIndIdx: 0,
    stratumId: '',
    // Inotrope tab
    inoDrug: 'adren_ss',
    inoDose: '0.1',
    // Blood transfusion calculator
    actualHb: '6.5',
    desiredHb: '10.0'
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
    return ui.ageUnit === 'months' ? (a / 12) : a;
  }

  function getAgeMonths() {
    const a = parseFloat(ui.ageVal);
    if (!isFinite(a) || a < 0) return null;
    return ui.ageUnit === 'months' ? a : (a * 12);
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
    const wt = parseFloat(ui.weightKg);
    const bsa = getBSA();
    if (!ind) return { status: 'awaiting', reason: 'Select an indication.' };

    // If this indication has a native STG structured calculator rule, use STG_MODULE.calculateDose first for maximum fidelity!
    if (ind.stgDrugId && ind.stgIndId && window.STG_MODULE && typeof window.STG_MODULE.calculateDose === 'function') {
      const strata = getStgStrata(ind);
      const chosenStratum = autoPickStratum(strata, getAgeMonths());
      const stgRes = window.STG_MODULE.calculateDose(ind.stgDrugId, ind.stgIndId, {
        weightKg: ui.weightKg,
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
          explanation: stgRes.explanation,
          capApplied: stgRes.capApplied,
          capNote: stgRes.capNote,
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
      return { status: 'info_only', reason: 'Refer to the source dosing note below (non-standard or complex titration rule).' };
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
        return { status: 'awaiting', reason: 'Enter Patient Height (cm) in the top bar to calculate Body Surface Area (BSA = √[ht × wt / 3600]).' };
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

    if (!isFinite(wt) || wt <= 0) {
      return { status: 'awaiting', reason: 'Enter Patient Weight (kg) in the top bar above to calculate.' };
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
        explanation: `${wt} kg × ${dMin}${dMax !== dMin ? '–' + dMax : ''} ${unit}/kg/min = ${txtMin} (= ${txtHr}).`,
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
        explanation: `${wt} kg × ${dMin}${dMax !== dMin ? '–' + dMax : ''} ${unit}/kg/hr = ${txtHr}.`,
        dosesPerDay: 1,
        basis
      };
    }

    // per_dose or per_day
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

    // Check max cap if present in same unit
    let capApplied = false;
    let capNote = '';
    if (ind.maxObj && ind.maxObj.unit && ind.maxObj.unit.toLowerCase() === unit.toLowerCase()) {
      const cap = ind.maxObj.val;
      if (ind.maxObj.per === 'day') {
        if (dailyHi > cap) {
          capApplied = true;
          capNote = `Capped at ${cap} ${unit}/day (${ind.maxObj.text})`;
          dailyHi = cap;
          if (dailyLo > cap) dailyLo = cap;
          singleHi = dailyHi / dpd;
          singleLo = Math.min(singleLo, singleHi);
        }
      } else {
        if (singleHi > cap) {
          capApplied = true;
          capNote = `Capped at ${cap} ${unit}/dose (${ind.maxObj.text})`;
          singleHi = cap;
          if (singleLo > cap) singleLo = cap;
          dailyHi = singleHi * dpd;
          dailyLo = Math.min(dailyLo, dailyHi);
        }
      }
    }

    const singleTxt = Math.abs(singleLo - singleHi) < 0.001 ? `${fmtNum(singleLo)} ${unit}` : `${fmtNum(singleLo)}–${fmtNum(singleHi)} ${unit}`;
    const dailyTxt = Math.abs(dailyLo - dailyHi) < 0.001 ? `${fmtNum(dailyLo)} ${unit}/day` : `${fmtNum(dailyLo)}–${fmtNum(dailyHi)} ${unit}/day`;

    let extraCalc = '';
    if (drug.name.toLowerCase().includes('tilidine')) {
      extraCalc = ` • Valoron Drops (2.5 mg/drop): ${Math.round(wt / 2.5)} drops per dose`;
    }

    return {
      status: 'ok',
      dosePerAdmin: singleTxt,
      totalDailyDose: dailyTxt,
      frequency: ind.frequency,
      maxSingleDose: ind.maxSingle || 'See reference',
      maxDailyDose: ind.maxDaily || 'See reference',
      capApplied,
      capNote,
      explanation: `${wt} kg × ${dMin}${dMax !== dMin ? '–' + dMax : ''} ${unit}/kg${basis === 'per_day' ? '/day ÷ ' + dpd + ' doses' : '/dose'} = ${singleTxt} per dose (${dailyTxt}).${extraCalc}`,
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

    const ettSize = ageYr != null ? (ageYr < 1 ? '3.0–4.0 mm' : `${(4 + ageYr / 4).toFixed(1)} mm`) : '—';
    const ettOral = ageYr != null && ageYr >= 1 ? `${(12 + ageYr / 2).toFixed(1)} cm` : (ageYr != null ? '9–11 cm' : '—');
    const minMap = ageMo != null ? (ageMo < 1 ? '45 mmHg' : (ageMo <= 12 ? '50–60 mmHg' : '60–80 mmHg')) : '—';
    const bolus = isFinite(wt) && wt > 0 ? `${Math.round(wt * 10)}–${Math.round(wt * 20)} mL` : '—';
    const defib = isFinite(wt) && wt > 0 ? `${Math.round(wt * 4)} J` : '—';

    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 items-end">
          <div>
            <label class="text-[11px] font-extrabold text-slate-700">Patient Weight (kg) *</label>
            <input id="dcWeightInput" type="number" step="0.1" min="0.4" max="150" value="${esc(ui.weightKg)}" oninput="DOSING_CALC.setField('weightKg', this.value, 'dcWeightInput')" placeholder="e.g. 12.5" class="w-full mt-0.5 px-3 py-2 rounded-xl border-2 border-emerald-400 bg-emerald-50/40 text-sm font-black text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500">
          </div>
          <div>
            <label class="text-[11px] font-bold text-slate-700">Age</label>
            <div class="flex gap-1 mt-0.5">
              <input id="dcAgeInput" type="number" step="0.5" min="0" max="216" value="${esc(ui.ageVal)}" oninput="DOSING_CALC.setField('ageVal', this.value, 'dcAgeInput')" placeholder="3" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 text-sm font-bold">
              <select onchange="DOSING_CALC.setField('ageUnit', this.value)" class="px-2 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold">
                <option value="years" ${ui.ageUnit === 'years' ? 'selected' : ''}>yrs</option>
                <option value="months" ${ui.ageUnit === 'months' ? 'selected' : ''}>mo</option>
              </select>
            </div>
          </div>
          <div>
            <label class="text-[11px] font-bold text-slate-700">Height (cm) <span class="font-normal text-slate-400">for BSA</span></label>
            <input id="dcHeightInput" type="number" step="1" min="30" max="200" value="${esc(ui.heightCm)}" oninput="DOSING_CALC.setField('heightCm', this.value, 'dcHeightInput')" placeholder="Optional" class="w-full mt-0.5 px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold">
          </div>
          <div class="p-2.5 rounded-xl bg-slate-900 text-white text-xs">
            <div class="text-[10px] font-bold uppercase text-teal-300">Maintenance (100% / 70% ICU)</div>
            <div class="font-black text-sm mt-0.5">${hs ? `${hs.mlHr} mL/hr` : '—'} <span class="text-teal-300 font-bold text-xs">${hs ? `(${hs.icu70Hr} ICU)` : ''}</span></div>
          </div>
        </div>

        <!-- Live Bara Paediatric Quick Bedside Strip -->
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-slate-100 text-[11px]">
          <div class="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-500 font-bold">ETT:</span> <b class="text-slate-900">${ettSize}</b> <span class="text-slate-500">(${ettOral})</span></div>
          <div class="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-500 font-bold">Defib (4 J/kg):</span> <b class="text-rose-700">${defib}</b></div>
          <div class="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-500 font-bold">Bolus (10–20):</span> <b class="text-sky-800">${bolus}</b></div>
          <div class="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-500 font-bold">Min MAP:</span> <b class="text-slate-900">${minMap}</b></div>
          <div class="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-500 font-bold">BSA:</span> <b class="text-indigo-800">${bsa ? bsa.toFixed(2) + ' m²' : 'Enter ht'}</b></div>
        </div>
      </div>
    `;
  }

  function renderDrugsTab() {
    const F = getFormulary();
    const allDrugs = F.drugs || [];
    const categories = [...new Set(allDrugs.map(d => d.category))].sort();
    const q = (ui.query || '').trim().toLowerCase();

    const filtered = allDrugs.filter(d => {
      if (ui.sourceFilter !== 'ALL' && !(d.sources || []).includes(ui.sourceFilter)) return false;
      if (ui.categoryFilter !== 'ALL' && d.category !== ui.categoryFilter) return false;
      if (!q) return true;
      const hay = (d.name + ' ' + d.category + ' ' + (d.indications || []).map(i => i.indication + ' ' + i.route + ' ' + i.notes).join(' ')).toLowerCase();
      return hay.includes(q);
    });

    const activeDrug = filtered.find(d => d.id === ui.selectedDrugId) || allDrugs.find(d => d.id === ui.selectedDrugId) || filtered[0] || allDrugs[0];
    const inds = (activeDrug && activeDrug.indications) || [];
    const activeInd = inds[ui.selectedIndIdx] || inds[0];
    const res = activeDrug && activeInd ? computeDrugDose(activeDrug, activeInd) : { status: 'awaiting', reason: 'Select a drug.' };

    return `
      <div class="space-y-4">
        <!-- Search & Filter Bar -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-2.5">
            <div class="md:col-span-6">
              <input id="dcDrugSearch" type="search" value="${esc(ui.query)}" oninput="DOSING_CALC.setField('query', this.value, 'dcDrugSearch')" placeholder="Search all ${allDrugs.length} paediatric drugs (e.g. Meropenem, Ibuprofen, Adrenaline, Phenytoin, Amikacin)..." class="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500">
            </div>
            <div class="md:col-span-3">
              <select onchange="DOSING_CALC.setField('categoryFilter', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold">
                <option value="ALL">All Categories (${categories.length})</option>
                ${categories.map(c => `<option value="${esc(c)}" ${ui.categoryFilter === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
              </select>
            </div>
            <div class="md:col-span-3 flex flex-wrap gap-1">
              ${[
                ['ALL', `All (${allDrugs.length})`],
                ['STG', 'STG'],
                ['BARA_PICU', 'Bara PICU'],
                ['NEURO_CLINIC', 'Neuro'],
                ['APLS_7E', 'APLS']
              ].map(([k, lbl]) => `
                <button type="button" onclick="DOSING_CALC.setField('sourceFilter','${k}')" class="flex-1 px-2 py-1.5 rounded-xl text-[10px] font-extrabold transition ${ui.sourceFilter === k ? 'bg-teal-700 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">${lbl}</button>
              `).join('')}
            </div>
          </div>
          <div class="text-[11px] text-slate-500 font-semibold">Showing <b>${filtered.length}</b> matching paediatric drugs across SA STG (Mar 2026 — Prioritised), CHBAH (Bara) PICU, Epilepsy/Neuro Clinic &amp; APLS 7e.</div>
        </div>

        <!-- Drug List + Calculated Result -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-3 shadow-sm max-h-[520px] overflow-y-auto space-y-1">
            ${filtered.map(d => `
              <button type="button" onclick="DOSING_CALC.selectDrug('${esc(d.id)}')" class="w-full text-left px-3 py-2 rounded-xl border transition ${activeDrug && activeDrug.id === d.id ? 'bg-teal-50 border-teal-400 text-teal-950 shadow-sm' : 'bg-white border-transparent hover:bg-slate-50 text-slate-800'}">
                <div class="flex items-center justify-between gap-1.5">
                  <span class="text-xs font-extrabold truncate">${esc(d.name)}</span>
                  <div class="flex items-center gap-1 shrink-0">
                    ${d.renalAdjust ? `<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-[9px] font-black" title="Adjust dose in renal failure">RA</span>` : ''}
                    ${(d.sources || []).includes('STG') ? `<span class="px-1.5 py-0.5 rounded bg-teal-100 text-teal-900 text-[9px] font-extrabold">STG</span>` : ''}
                    ${(d.sources || []).includes('BARA_PICU') ? `<span class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-900 text-[9px] font-extrabold">PICU</span>` : ''}
                    ${(d.sources || []).includes('NEURO_CLINIC') ? `<span class="px-1.5 py-0.5 rounded bg-purple-100 text-purple-900 text-[9px] font-extrabold">NEURO</span>` : ''}
                    ${(d.sources || []).includes('APLS_7E') ? `<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-900 text-[9px] font-extrabold">APLS</span>` : ''}
                  </div>
                </div>
                <div class="text-[10px] text-slate-500 truncate mt-0.5">${esc(d.category)} • ${(d.indications || []).length} indication${(d.indications || []).length > 1 ? 's' : ''}</div>
              </button>
            `).join('') || `<div class="p-4 text-xs text-slate-500 text-center">No matching drugs found.</div>`}
          </div>

          <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            ${activeDrug ? `
              <div class="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="px-2 py-0.5 rounded-md bg-slate-900 text-white text-[10px] font-extrabold">${esc(activeDrug.category)}</span>
                    ${activeInd && activeInd.source === 'BARA_PICU'
                      ? `<span class="px-2 py-0.5 rounded-md bg-indigo-700 text-white text-[10px] font-extrabold">CHBAH (Bara) PICU Paeds</span>`
                      : activeInd && activeInd.source === 'NEURO_CLINIC'
                      ? `<span class="px-2 py-0.5 rounded-md bg-purple-700 text-white text-[10px] font-extrabold">Epilepsy &amp; Neurodev Clinic (KPC/KP Jan 25)</span>`
                      : activeInd && activeInd.source === 'APLS_7E'
                      ? `<span class="px-2 py-0.5 rounded-md bg-rose-700 text-white text-[10px] font-extrabold">APLS 7th Edition</span>`
                      : `<span class="px-2 py-0.5 rounded-md bg-teal-700 text-white text-[10px] font-extrabold">SA Paediatric STG (Mar 2026 — Primary)</span>`}
                    ${activeDrug.renalAdjust ? `<span class="px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-amber-950 text-[10px] font-extrabold">⚠ Renal Adjustment (RA)</span>` : ''}
                  </div>
                  <h3 class="text-xl font-black text-slate-900 mt-1">${esc(activeDrug.name)}</h3>
                  ${activeDrug.brands ? `<div class="text-[11px] font-semibold text-slate-500 mt-0.5">Formulations / Brands: ${esc(activeDrug.brands)}</div>` : ''}
                </div>
                ${activeInd && activeInd.stgSection ? `
                  <button type="button" onclick="STG_MODULE.jumpToSectionNum('${esc(activeInd.stgSection.split(' ')[0])}')" class="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-xs font-bold text-teal-900">Open STG Sec ${esc(activeInd.stgSection)} →</button>
                ` : ''}
              </div>

              <!-- Indication Selector -->
              <div class="space-y-1">
                <label class="text-xs font-extrabold text-slate-700">Clinical Indication &amp; Route (${inds.length} available)</label>
                <select onchange="DOSING_CALC.selectIndication(Number(this.value))" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-xs font-bold text-slate-900">
                  ${inds.map((ind, idx) => `<option value="${idx}" ${idx === ui.selectedIndIdx ? 'selected' : ''}>[${ind.source === 'BARA_PICU' ? 'Bara PICU' : ind.source === 'NEURO_CLINIC' ? 'Neuro Clinic' : ind.source === 'APLS_7E' ? 'APLS 7e' : 'SA STG'}] ${esc(ind.indication)} — ${esc(ind.doseText)} (${esc(ind.route)})</option>`).join('')}
                </select>
              </div>

              ${(() => {
                const strata = getStgStrata(activeInd);
                if (!strata) return '';
                const chosen = autoPickStratum(strata, getAgeMonths());
                return `
                  <div class="space-y-1">
                    <label class="text-xs font-extrabold text-teal-800">Age / Gestational Stratum (STG Rule)</label>
                    <select onchange="DOSING_CALC.setField('stratumId', this.value)" class="w-full px-3 py-2 rounded-xl border border-teal-300 bg-teal-50/50 text-xs font-bold text-slate-900">
                      ${strata.map(s => `<option value="${esc(s.id)}" ${s.id === chosen ? 'selected' : ''}>${esc(s.label)}</option>`).join('')}
                    </select>
                  </div>
                `;
              })()}

              ${res.status === 'ok' ? `
                ${res.capApplied ? `<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">⚠ Max Cap Applied: ${esc(res.capNote)}</div>` : ''}
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div class="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-400">
                    <div class="text-[10px] font-extrabold uppercase text-emerald-800">${res.basis === 'per_kg_min' || res.basis === 'per_kg_hr' ? 'Calculated Infusion Rate' : 'Dose Per Administration'}</div>
                    <div class="flex items-center justify-between gap-2 mt-0.5">
                      <div class="text-2xl font-black text-emerald-950">${esc(res.dosePerAdmin)}</div>
                      <button type="button" onclick="var el=document.getElementById('stgStockConverterPanel'); if(el) el.scrollIntoView({behavior:'smooth'});" class="px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[10px] font-extrabold shrink-0">Convert → mL ↓</button>
                    </div>
                  </div>
                  <div class="p-4 rounded-xl bg-indigo-50 border border-indigo-200">
                    <div class="text-[10px] font-extrabold uppercase text-indigo-800">Total Daily Dose (24h)</div>
                    <div class="text-lg font-black text-indigo-950 mt-0.5">${esc(res.totalDailyDose)}</div>
                    <div class="text-[11px] font-semibold text-indigo-800 mt-0.5">${esc(res.frequency)} • ${esc(activeInd.route)}</div>
                  </div>
                </div>

                <div class="p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs space-y-1">
                  <div class="text-[10px] font-extrabold uppercase text-teal-300">Calculation &amp; Clinical Notes</div>
                  <div class="font-mono text-[11px]">${esc(res.explanation)}</div>
                  ${activeInd.notes ? `<div class="text-slate-300 pt-1 border-t border-slate-700">${esc(activeInd.notes)}</div>` : ''}
                  <div class="text-[10px] text-teal-300 pt-1">Source: ${esc(activeInd.ref || activeInd.source)} ${activeInd.maxSingle ? '• ' + esc(activeInd.maxSingle) : ''}</div>
                </div>
              ` : `
                <div class="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-xs text-slate-600 text-center">
                  ${esc(res.reason)}
                  ${activeInd && activeInd.notes ? `<div class="mt-2 text-slate-800 font-semibold">${esc(activeInd.notes)}</div>` : ''}
                </div>
              `}
            ` : ''}
          </div>
        </div>

        ${activeDrug && activeDrug.sourceVariances && activeDrug.sourceVariances.length ? `
          <div class="p-4 rounded-2xl bg-amber-50/90 border border-amber-300 shadow-sm space-y-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2 py-0.5 rounded-md bg-teal-700 text-white text-[10px] font-extrabold uppercase">STG Prioritised</span>
              <span class="text-xs font-extrabold text-amber-950">Source Comparison / Variance Note — Other Handout Doses for ${esc(activeDrug.name)}</span>
            </div>
            <ul class="space-y-1.5 text-xs text-amber-950">
              ${activeDrug.sourceVariances.map(v => `
                <li class="leading-relaxed">
                  <span class="font-extrabold text-slate-900">${esc(v.source)}:</span> ${esc(v.otherNote)}
                </li>
              `).join('')}
            </ul>
            <div class="text-[11px] text-amber-800 font-semibold">Tip: SA Paediatric STG is selected first by default; use the Clinical Indication dropdown above to calculate using the Bara PICU, Neuro Clinic, or APLS 7e regimen if needed.</div>
          </div>
        ` : ''}

        ${activeDrug && activeDrug.name.toLowerCase().includes('risperidone') && F.risperidoneTable ? `
          <div class="bg-white rounded-2xl border border-purple-200 p-4 shadow-sm space-y-2">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <h4 class="text-sm font-black text-purple-950">Risperidone Weight-Based Dosing Table (1 mg/mL Syrup — mL &amp; Drops)</h4>
              <span class="text-[11px] font-bold text-purple-700">Epilepsy &amp; Neurodevelopmental Clinic (KPC/KP Jan 25)</span>
            </div>
            <div class="overflow-x-auto max-h-72 overflow-y-auto">
              <table class="w-full text-[11px] border-collapse">
                <thead class="bg-purple-900 text-white sticky top-0">
                  <tr>
                    <th class="p-1.5 text-left">Weight (kg)</th>
                    <th class="p-1.5 text-center">Day 1–2 (0.01 mg/kg)<br/>mL / drops</th>
                    <th class="p-1.5 text-center">Day 3–7 (0.02 mg/kg)<br/>mL / drops</th>
                    <th class="p-1.5 text-center">Day 8–14 (0.04 mg/kg)<br/>mL / drops</th>
                    <th class="p-1.5 text-center">Day 15+ (0.06 mg/kg)<br/>mL / drops</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  ${F.risperidoneTable.map(r => {
                    const wtNum = parseFloat(ui.weightKg) || 0;
                    const isMatch = wtNum > 0 && Math.abs(r[0] - wtNum) <= 1;
                    return `<tr class="${isMatch ? 'bg-emerald-100 font-black text-emerald-950' : 'hover:bg-purple-50'}">
                      <td class="p-1.5 font-bold">${r[0]} kg ${isMatch ? '←' : ''}</td>
                      <td class="p-1.5 text-center">${r[1]} mL (${r[2]} drops)</td>
                      <td class="p-1.5 text-center">${r[3]} mL (${r[4]} drops)</td>
                      <td class="p-1.5 text-center">${r[5]} mL (${r[6]} drops)</td>
                      <td class="p-1.5 text-center">${r[7]} mL (${r[8]} drops)</td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}

        ${activeDrug && activeDrug.name.toLowerCase().includes('methylphenidate') && F.methylphenidateConversion ? `
          <div class="bg-white rounded-2xl border border-purple-200 p-4 shadow-sm space-y-2">
            <h4 class="text-sm font-black text-purple-950">Methylphenidate Short-Acting (SA) → Prolonged-Release (PR / Concerta) Conversion</h4>
            <table class="w-full text-xs border-collapse">
              <thead class="bg-purple-900 text-white">
                <tr><th class="p-2 text-left">Previous MPD Short-Acting Dose</th><th class="p-2 text-left">Equivalent PR Tablet (Daily Mane)</th></tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                ${F.methylphenidateConversion.map(r => `<tr><td class="p-2 font-semibold">${esc(r.sa)}</td><td class="p-2 font-extrabold text-purple-900">${esc(r.pr)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        <!-- DIRECTLY CONNECTED AVAILABLE STOCK / ON-HAND FORMULATION CONVERTER -->
        ${window.STG_STOCK ? window.STG_STOCK.renderPanel(res, activeDrug ? activeDrug.id : '', String(ui.selectedIndIdx), ui.weightKg) : ''}
      </div>
    `;
  }

  function renderInotropesTab() {
    const wt = parseFloat(ui.weightKg);
    const ino = BARA_INOTROPES.find(x => x.id === ui.inoDrug) || BARA_INOTROPES[0];
    const dose = parseFloat(ui.inoDose);
    const valid = isFinite(wt) && wt > 0 && isFinite(dose) && dose > 0;
    const mlHr = valid ? (dose * wt * 60) / ino.divisor : null;

    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div class="flex items-center gap-3">
            <img loading="lazy" src="assets/img/illustrations/vial-drawup.webp" alt="" class="w-11 h-11 object-contain bg-rose-50 border border-rose-200 rounded-xl p-1 shrink-0" />
            <div>
              <h3 class="text-base font-black text-slate-900">CHBAH (Bara) PICU Inotrope &amp; Vasopressor Infusion Calculator</h3>
              <p class="text-xs text-slate-500">Exact Bara ICU Card (Page 8) paediatric dilutions: <code>mL/hr = (mcg/kg/min × weight × 60) ÷ dilution factor</code></p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-6 space-y-3">
            <div>
              <label class="text-xs font-extrabold text-slate-700">Select Bara Standard Dilution</label>
              <select onchange="DOSING_CALC.selectInotrope(this.value)" class="w-full mt-1 px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-bold">
                ${BARA_INOTROPES.map(x => `<option value="${x.id}" ${x.id === ino.id ? 'selected' : ''}>${esc(x.name)} — ${esc(x.dilution)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="text-xs font-extrabold text-slate-700">Target Dose (mcg/kg/min) <span class="text-teal-700 font-semibold">• Typical: ${esc(ino.range)}</span></label>
              <input id="dcInoDose" type="number" step="any" min="0" value="${esc(ui.inoDose)}" oninput="DOSING_CALC.setField('inoDose', this.value, 'dcInoDose')" class="w-full mt-1 px-3 py-2.5 rounded-xl border-2 border-teal-400 text-base font-black">
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div><b>Bara Dilution:</b> ${esc(ino.dilution)}</div>
              <div><b>Concentration:</b> ${ino.concMcgMl} mcg/mL (Formula divisor: ÷ ${ino.divisor})</div>
            </div>
          </div>

          <div class="lg:col-span-6 space-y-3">
            <div class="p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-center">
              <div class="text-xs font-extrabold uppercase text-emerald-800">Syringe / Infusion Pump Rate</div>
              <div class="text-4xl font-black text-emerald-950 mt-1">${mlHr != null ? (mlHr < 1 ? mlHr.toFixed(2) : mlHr.toFixed(1)) + ' mL/hr' : '—'}</div>
              <div class="text-xs font-semibold text-emerald-800 mt-1">${valid ? `${dose} mcg/kg/min × ${wt} kg × 60 ÷ ${ino.divisor}` : 'Enter weight and target dose'}</div>
            </div>
            <div class="p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs space-y-1">
              <div class="text-[10px] font-extrabold uppercase text-teal-300">Quick Reference Table (All Bara Dilutions for ${isFinite(wt) && wt > 0 ? wt + ' kg' : 'patient'})</div>
              <div class="space-y-1 font-mono text-[11px]">
                ${BARA_INOTROPES.map(x => {
                  const d = parseFloat(x.defaultDose);
                  const r = isFinite(wt) && wt > 0 ? ((d * wt * 60) / x.divisor) : null;
                  return `<div class="flex justify-between"><span>${esc(x.name.split('—')[0].trim())} (${d} mcg/kg/min):</span><b class="text-teal-300">${r != null ? (r < 1 ? r.toFixed(2) : r.toFixed(1)) + ' mL/hr' : '—'}</b></div>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderResusTab() {
    const wt = parseFloat(ui.weightKg);
    const ok = isFinite(wt) && wt > 0;
    const actHb = parseFloat(ui.actualHb), desHb = parseFloat(ui.desiredHb);
    const hbOk = ok && isFinite(actHb) && isFinite(desHb) && desHb > actHb;
    const packedCells = hbOk ? Math.round((desHb - actHb) * wt * 4) : null;
    const wholeBlood = hbOk ? Math.round((desHb - actHb) * wt * 6) : null;

    const resusRows = [
      ['Adrenaline (1:10,000)', '10 mcg/kg IV/IO (0.1 mL/kg)', ok ? `${fmtNum(wt * 10)} mcg (${fmtNum(wt * 0.1)} mL of 1:10,000)` : '—'],
      ['Amiodarone (VF/VT)', '5 mg/kg IV over 3 min', ok ? `${fmtNum(Math.min(300, wt * 5))} mg` : '—'],
      ['Adenosine (SVT 1st / 2nd)', '0.1 mg/kg → 0.2 mg/kg rapid IV push', ok ? `1st: ${fmtNum(Math.min(6, wt * 0.1))} mg | 2nd: ${fmtNum(Math.min(12, wt * 0.2))} mg` : '—'],
      ['Atropine', '0.02 mg/kg IV (min 0.1 mg, max 0.5 mg)', ok ? `${fmtNum(Math.min(0.5, Math.max(0.1, wt * 0.02)))} mg` : '—'],
      ['Lignocaine (20 mg/mL)', '1 mg/kg IV', ok ? `${fmtNum(wt * 1)} mg (${fmtNum(wt / 20)} mL)` : '—'],
      ['Sodium Bicarbonate 8.5%', '1–2 mEq/kg IV diluted 1:1', ok ? `${fmtNum(wt)}–${fmtNum(wt * 2)} mEq (mL)` : '—'],
      ['Calcium Chloride 10%', '0.2 mL/kg IV slowly (max 10 mL)', ok ? `${fmtNum(Math.min(10, wt * 0.2))} mL` : '—'],
      ['Dextrose 50% (dilute 1:1)', '1 mL/kg 50% D/W + 1 mL/kg H₂O (= 2 mL/kg 25%)', ok ? `${fmtNum(wt)} mL 50% + ${fmtNum(wt)} mL H₂O` : '—'],
      ['Defibrillation / Cardioversion', 'Defib 4 J/kg • Sync 0.5 → 1 → 2 J/kg', ok ? `Defib: ${Math.round(wt * 4)} J | Sync: ${Math.round(wt * 0.5)} → ${Math.round(wt)} → ${Math.round(wt * 2)} J` : '—']
    ];

    const hyperKRows = [
      ['10% Calcium Chloride', '0.2 mL/kg IV slowly', ok ? `${fmtNum(Math.min(10, wt * 0.2))} mL` : '—'],
      ['10% Calcium Gluconate', '0.5 mL/kg IV slowly', ok ? `${fmtNum(Math.min(10, wt * 0.5))} mL` : '—'],
      ['Salbutamol IV', '4 mcg/kg IV over 20 min', ok ? `${fmtNum(wt * 4)} mcg` : '—'],
      ['Actrapid + 25% Dextrose', '0.1 IU/kg IV + 2 mL/kg 25% D/W', ok ? `${fmtNum(wt * 0.1)} IU + ${fmtNum(wt * 2)} mL 25% D/W` : '—'],
      ['Kayexalate (Chronic)', '1–2 g/kg PR Q6H', ok ? `${fmtNum(wt)}–${fmtNum(wt * 2)} g PR` : '—']
    ];

    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-7 bg-white rounded-2xl border border-rose-200 p-5 shadow-sm space-y-3">
          <div class="flex items-center gap-2.5">
            <img loading="lazy" src="assets/img/illustrations/neonatal-resus.webp" alt="" class="w-10 h-10 object-contain bg-rose-50 border border-rose-200 rounded-xl p-1 shrink-0" />
            <div>
              <h3 class="text-base font-black text-rose-950">Bara Paediatric Resuscitation Sheet (${ok ? wt + ' kg' : 'Enter weight'})</h3>
              <p class="text-[11px] text-slate-500">Live weight-calculated emergency doses from CHBAH ICU Card</p>
            </div>
          </div>
          <div class="divide-y divide-slate-100 text-xs">
            ${resusRows.map(([name, rule, calc]) => `
              <div class="py-2 flex flex-wrap items-center justify-between gap-2">
                <div><div class="font-extrabold text-slate-900">${esc(name)}</div><div class="text-[11px] text-slate-500">${esc(rule)}</div></div>
                <span class="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 font-black text-rose-900">${esc(calc)}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="lg:col-span-5 space-y-4">
          <!-- Blood Transfusion Calculator -->
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h3 class="text-sm font-black text-slate-900">Blood Transfusion Calculator (Bara Formula)</h3>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="text-[11px] font-bold text-slate-600">Actual Hb (g/dL)</label>
                <input id="dcActHb" type="number" step="0.1" value="${esc(ui.actualHb)}" oninput="DOSING_CALC.setField('actualHb', this.value, 'dcActHb')" class="w-full mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm font-bold">
              </div>
              <div>
                <label class="text-[11px] font-bold text-slate-600">Desired Hb (g/dL)</label>
                <input id="dcDesHb" type="number" step="0.1" value="${esc(ui.desiredHb)}" oninput="DOSING_CALC.setField('desiredHb', this.value, 'dcDesHb')" class="w-full mt-0.5 px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm font-bold">
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs">
              <div class="p-3 rounded-xl bg-rose-50 border border-rose-200">
                <div class="text-[10px] font-extrabold uppercase text-rose-800">Packed Red Cells (×4)</div>
                <div class="text-xl font-black text-rose-950">${packedCells != null ? packedCells + ' mL' : '—'}</div>
              </div>
              <div class="p-3 rounded-xl bg-amber-50 border border-amber-200">
                <div class="text-[10px] font-extrabold uppercase text-amber-800">Whole Blood (×6)</div>
                <div class="text-xl font-black text-amber-950">${wholeBlood != null ? wholeBlood + ' mL' : '—'}</div>
              </div>
            </div>
            <div class="text-[11px] text-slate-600">FFP / Platelets: <b>${ok ? Math.round(wt * 20) + ' mL' : '20 mL/kg'}</b> IV</div>
          </div>

          <!-- Hyperkalaemia Protocol -->
          <div class="bg-white rounded-2xl border border-amber-200 p-5 shadow-sm space-y-2.5">
            <h3 class="text-sm font-black text-amber-950">Paediatric Hyperkalaemia (Bara PICU)</h3>
            <p class="text-[11px] font-bold text-rose-700">Stop all K+ infusions! Repeat if &gt;5.5 mmol/L (Neonates &gt;6.5 mmol/L)</p>
            <div class="divide-y divide-slate-100 text-xs">
              ${hyperKRows.map(([n, r, c]) => `
                <div class="py-1.5 flex items-center justify-between gap-2">
                  <div><b class="text-slate-900">${esc(n)}</b> <span class="text-slate-500">(${esc(r)})</span></div>
                  <span class="font-black text-amber-900 shrink-0">${esc(c)}</span>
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
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
        <h3 class="text-base font-black text-slate-900">NHLS Therapeutic Drug Levels &amp; Sample Timing (CHBAH PICU)</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left border-collapse">
            <thead>
              <tr class="bg-slate-100 text-slate-800 border-b border-slate-200">
                <th class="py-2.5 px-3 font-extrabold">Medication</th>
                <th class="py-2.5 px-3 font-extrabold">Target Therapeutic Range</th>
                <th class="py-2.5 px-3 font-extrabold">Sample Timing</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              ${levels.map(l => `
                <tr class="hover:bg-slate-50">
                  <td class="py-2.5 px-3 font-extrabold text-slate-900">${esc(l.drug)}</td>
                  <td class="py-2.5 px-3 font-bold text-teal-800">${esc(l.level)}</td>
                  <td class="py-2.5 px-3 text-slate-700">${esc(l.timing)}</td>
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
      { id: 'drugs',     label: `All Drugs & Stock Converter (${meta.totalDrugs || 216})` },
      { id: 'inotropes', label: 'Bara PICU Inotropes (mL/hr)' },
      { id: 'resus',     label: 'Resuscitation, Blood & HyperK+' },
      { id: 'levels',    label: 'NHLS Drug Levels' }
    ];
    let body = '';
    if (ui.subTab === 'drugs') body = renderDrugsTab();
    else if (ui.subTab === 'inotropes') body = renderInotropesTab();
    else if (ui.subTab === 'resus') body = renderResusTab();
    else body = renderLevelsTab();

    return `
      <div class="space-y-4">
        <div class="rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-5 shadow-md">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <img loading="lazy" src="assets/img/illustrations/syringe-drawup.webp" alt="" class="w-12 h-12 object-contain bg-white/95 rounded-2xl p-1.5 shadow shrink-0" />
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[10px] font-extrabold uppercase">SA Paediatric STG (Mar 2026) + CHBAH Bara PICU</span>
                </div>
                <h2 class="text-xl sm:text-2xl font-black mt-1 tracking-tight">Paediatric Dosing Calculator</h2>
                <p class="text-xs text-slate-300 mt-0.5">${meta.totalDrugs || 216} Paediatric Drugs • ${meta.totalIndications || 615} Indications • Connected On-Hand Stock Converter • Bara PICU Dilutions</p>
              </div>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/10">
            ${tabs.map(t => `
              <button type="button" onclick="DOSING_CALC.setSubTab('${t.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${ui.subTab === t.id ? 'bg-emerald-400 text-slate-950 shadow' : 'bg-white/10 text-slate-200 hover:bg-white/20'}">${esc(t.label)}</button>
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
    return `<div id="dosingCalcRoot">${renderInner()}</div>`;
  }

  window.DOSING_CALC = {
    renderView,
    refresh() { rerender(); },
    setSubTab(tab) { ui.subTab = tab; rerender(); },
    setField(key, val, focusId) {
      ui[key] = val;
      if (key === 'sourceFilter' || key === 'categoryFilter') ui.selectedIndIdx = 0;
      rerender(focusId);
    },
    selectDrug(drugId) {
      ui.selectedDrugId = drugId;
      ui.selectedIndIdx = 0;
      ui.stratumId = '';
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
    selectInotrope(id) {
      ui.inoDrug = id;
      const ino = BARA_INOTROPES.find(x => x.id === id);
      if (ino) ui.inoDose = ino.defaultDose;
      rerender();
    }
  };
})();
