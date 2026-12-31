/* ============================================================================
 * MAYAT STUDY HUB v21.0 — FLUIDS, SAM & DKA TWO-BAG ENGINE
 * Single Source of Truth for Holliday-Segar Fluids, WHO/SA 10-Step SAM Safety,
 * DKA Two-Bag System (SA STG Sec 7.5.2.2 / RMMCH 2026), and Na+/KCl Guardrails.
 * ============================================================================ */
(function () {
  'use strict';

  const ui = {
    tab: 'fluids',
    wt: '',
    heightCm: '',
    deficitPct: '5',
    rehydHrs: '24',
    ongoingMlHr: '0',
    samMode: false,
    samOedema: false,
    hyperNaMode: false,
    hyperNaVal: '160',
    // DKA state
    dkaWt: '',
    dkaK: '',
    dkaSeverity: 'moderate', // 'moderate' (5%) | 'severe' (10%)
    dkaHrs: '48',
    dkaHgt: '18',
    dkaNa: '132',
    dkaCl: '100',
    dkaInsRate: '0.05',
    // Electrolytes
    naStart: '120',
    naTarget: '128',
    naHrs: '24',
    kclMmol: '40',
    bagVolMl: '1000'
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function validNum(val, min, max) {
    if (window.HUB_CALC && typeof window.HUB_CALC.safeNum === 'function') {
      return window.HUB_CALC.safeNum(val, min, max);
    }
    if (val === '' || val == null) return null;
    const n = Number(String(val).replace(',', '.').trim());
    if (!Number.isFinite(n) || n < min || n > max) return null;
    return n;
  }

  function requireWeightSafe(val) {
    if (window.HUB_CALC && typeof window.HUB_CALC.requireWeight === 'function') {
      return window.HUB_CALC.requireWeight(val, 0.4, 130);
    }
    const n = validNum(val, 0.4, 130);
    if (n === null) {
      return { valid: false, error: 'Enter a valid patient weight (0.4–130 kg) — no silent default assumed.' };
    }
    return { valid: true, weightKg: n };
  }

  function hollidaySegarRawDay(wt) {
    if (wt <= 10) return wt * 100;
    if (wt <= 20) return 1000 + (wt - 10) * 50;
    return 1500 + (wt - 20) * 20;
  }

  function hollidaySegarDay(wt) {
    return Math.min(2400, hollidaySegarRawDay(wt));
  }

  // Deterministic Maintenance + Deficit + SAM Safety Calculator
  function calcFluids(wtKg, deficitPct, rehydHrs, ongoingMlHr, samMode, samOedema) {
    const wCheck = requireWeightSafe(wtKg);
    if (!wCheck.valid) {
      return { valid: false, error: wCheck.error };
    }
    const wt = wCheck.weightKg;
    const defPct = validNum(deficitPct, 0, 15);
    const hrs = validNum(rehydHrs, 4, 72);
    const ongoing = validNum(ongoingMlHr === '' || ongoingMlHr == null ? 0 : ongoingMlHr, 0, 500);
    if (defPct === null || hrs === null || ongoing === null) {
      return { valid: false, error: 'Enter valid Deficit (0–15%), Hours (4–72h), and Ongoing Losses (0–500 mL/hr).' };
    }
    const rawMaintDay = Math.round(hollidaySegarRawDay(wt));
    const maintCapped = rawMaintDay > 2400;
    const maintDay = Math.min(2400, rawMaintDay);
    const maintHr = +(maintDay / 24).toFixed(1);
    const deficitMl = Math.round(wt * defPct * 10);
    const deficitHr = +(deficitMl / hrs).toFixed(1);
    const totalHr = +(maintHr + deficitHr + ongoing).toFixed(1);
    const stdBolus10 = Math.round(wt * 10);
    const stdBolus20 = Math.round(wt * 20);

    // SAM Protocol Calculations (WHO / SA 10-Step, SA STG Sec 2.4.1)
    const samResomal30Min = +(wt * 5).toFixed(1); // 5 mL/kg every 30 min x 2h
    const samResomalHrMin = +(wt * 5).toFixed(1);
    const samResomalHrMax = +(wt * 10).toFixed(1);
    const samShockBolus = +(wt * 15).toFixed(1); // 15 mL/kg over 1 hour ONLY if shock
    const f75PerKg = samOedema ? 100 : 130;
    const f75Day = Math.round(wt * f75PerKg);
    const f75Q2H = +(f75Day / 12).toFixed(1);
    const f75Q3H = +(f75Day / 8).toFixed(1);
    const f100MinDay = Math.round(wt * 150);
    const f100MaxDay = Math.round(wt * 200);

    const naNum = validNum(ui.hyperNaVal, 150, 200);
    const hyperNaValid = naNum !== null;
    const freeWaterDefMl = hyperNaValid ? Math.round(4 * wt * Math.max(0, naNum - 145)) : null;
    const hyperHrs = hyperNaValid ? (naNum >= 165 ? 72 : 48) : null;
    const hyperTotalHr = hyperNaValid ? +((maintDay * (hyperHrs / 24) + freeWaterDefMl) / hyperHrs).toFixed(1) : null;

    return {
      valid: true, wt, defPct, hrs, ongoing, samMode: !!samMode, samOedema: !!samOedema,
      hyperNaMode: !!ui.hyperNaMode, hyperNaValid, hyperNaVal: naNum, freeWaterDefMl, hyperHrs, hyperTotalHr,
      maintDay, maintCapped, maintHr, deficitMl, deficitHr, totalHr, stdBolus10, stdBolus20,
      sam: {
        bolusLockedOut: !!samMode,
        resomal30Min: samResomal30Min,
        resomalHrMin: samResomalHrMin,
        resomalHrMax: samResomalHrMax,
        shockBolus1Hr: samShockBolus,
        f75PerKg, f75Day, f75Q2H, f75Q3H, f100MinDay, f100MaxDay
      },
      ref: samMode
        ? 'SA Paediatric STG 5th Ed (Sec 2.4.1 Severe Acute Malnutrition) & WHO 10-Step SAM Protocol'
        : 'SA Paediatric STG 5th Ed (Sec 2.2 Diarrhoea & Fluid Therapy) & Holliday-Segar Formula'
    };
  }

  // Deterministic DKA Two-Bag System Calculator (SA STG Sec 7.5.2.2)
  function calcDka(wtKg, severity, rehydHrs, hgtMmol, naMmol, clMmol, insRate) {
    const wCheck = requireWeightSafe(wtKg);
    if (!wCheck.valid) {
      return { valid: false, error: wCheck.error };
    }
    const wt = wCheck.weightKg;
    const hrs = validNum(rehydHrs || 48, 24, 48);
    const hgt = validNum(hgtMmol, 1, 80);
    const na = validNum(naMmol, 100, 180);
    const cl = validNum(clMmol || 100, 70, 140);
    const ins = validNum(insRate || 0.05, 0.03, 0.15);
    if (hrs === null || hgt === null || na === null || cl === null || ins === null) {
      return { valid: false, error: 'Enter valid HGT (1–80), Na+ (100–180), Cl- (70–140), and Insulin rate (0.03–0.15 U/kg/hr).' };
    }

    const maintDay = hollidaySegarDay(wt);
    const maintHr = maintDay / 24;
    const defPct = severity === 'severe' ? 10 : 5;
    const defMl = wt * defPct * 10;
    const rawTotalHr = maintHr + (defMl / hrs);
    const maxSafeHr = (maintDay * 2) / 24;
    const totalHr = +Math.min(rawTotalHr, maxSafeHr).toFixed(1);
    const cappedAt2x = rawTotalHr > maxSafeHr;

    // Two-bag split (Bag A = 0% Dex + KCl 40 mmol/L; Bag B = 10% Dex + KCl 40 mmol/L)
    let bagAPct = 100;
    if (hgt <= 15 && hgt >= 10) bagAPct = 50;
    else if (hgt < 10) bagAPct = 0;
    const bagBPct = 100 - bagAPct;
    const bagAHr = +(totalHr * bagAPct / 100).toFixed(1);
    const bagBHr = +(totalHr - bagAHr).toFixed(1);

    const insulinUnitsHr = +(wt * ins).toFixed(2);
    const corrNa = +(na + 0.3 * (hgt - 5.5)).toFixed(1); // SA/ISPAD standard: Na + 0.3 * (Gluc - 5.5)
    const effOsmo = Math.round(2 * na + hgt);
    const shockBolus10 = Math.round(wt * 10);
    const hts3Ml = Math.min(250, Math.round(wt * 5)); // 3% NaCl 5 mL/kg (max 250 mL)
    const mannitol20Ml = Math.min(500, Math.round(wt * 2.5)); // 20% Mannitol 2.5-5 mL/kg (max 500 mL / 100 g)

    return {
      valid: true, wt, severity, defPct, hrs, hgt, na, cl, ins,
      maintHr: +maintHr.toFixed(1),
      defHr: +(defMl / hrs).toFixed(1),
      totalHr, maxSafeHr: +maxSafeHr.toFixed(1), cappedAt2x,
      bagAPct, bagBPct, bagAHr, bagBHr,
      insulinUnitsHr, corrNa, effOsmo, shockBolus10, hts3Ml, mannitol20Ml,
      ref: 'SA Paediatric STG 5th Ed (Sec 7.5.2.2 DKA & Sec 7.5.2.1 Cerebral Oedema) & RMMCH 2026'
    };
  }

  function calcElectrolytes(naStart, naTarget, naHrs, kclMmol, bagVolMl, wtKg) {
    const n1 = validNum(naStart, 95, 190);
    const n2 = validNum(naTarget, 95, 190);
    const hrs = validNum(naHrs, 1, 72);
    const kcl = validNum(kclMmol, 0, 200);
    const vol = validNum(bagVolMl, 50, 2000);
    const wt = validNum(wtKg, 0.4, 130);

    const naValid = n1 !== null && n2 !== null && hrs !== null;
    const naError = naValid ? null : 'Enter valid Current Na⁺ (95–190 mmol/L), Target Na⁺ (95–190 mmol/L), and Hours (1–72 h).';
    const naDiff = naValid ? +(n2 - n1).toFixed(1) : null;
    const naDirection = !naValid ? null : (naDiff > 0 ? 'raising' : (naDiff < 0 ? 'lowering' : 'unchanged'));
    const naDelta24h = naValid ? +(Math.abs(n2 - n1) * (24 / hrs)).toFixed(1) : null;
    const naUnsafe = naValid ? naDelta24h > 10 : false;
    const naCaution = naValid ? (naDelta24h > 8 && naDelta24h <= 10) : false;
    const naDeficitMmol = (naValid && wt !== null && n2 > n1) ? +(0.6 * wt * (n2 - n1)).toFixed(1) : null;
    const fwdFactor = (naValid && n1 >= 170) ? 3 : 4;
    const freeWaterDefMl = (naValid && wt !== null && n1 > 145) ? Math.round(fwdFactor * wt * (n1 - 145)) : null;

    const kclValid = kcl !== null && vol !== null;
    const kclError = kclValid ? null : 'Enter valid KCl (0–200 mmol) and IV Bag Volume (50–2000 mL).';
    const kclConc = kclValid ? +((kcl / vol) * 1000).toFixed(1) : null; // mmol/L
    const kclPeripheralUnsafe = kclValid ? kclConc > 40 : false;
    const kclCentralUnsafe = kclValid ? kclConc > 80 : false;

    return {
      valid: naValid && kclValid,
      error: naError || kclError || null,
      wt, naValid, naError, naDiff, naDirection, naDelta24h, naUnsafe, naCaution, naDeficitMmol, fwdFactor, freeWaterDefMl,
      kclValid, kclError, kclConc, kclPeripheralUnsafe, kclCentralUnsafe,
      ref: 'SA Paediatric STG 5th Ed (Sec 2.2.2 Electrolyte Disorders & Sec 7.5.2.2 DKA)'
    };
  }

  function renderView() {
    const tabs = [
      { id: 'fluids', label: 'Maintenance, Deficit & SAM', icon: 'droplet' },
      { id: 'dka', label: 'DKA Two-Bag Engine', icon: 'activity' },
      { id: 'electrolytes', label: 'Na⁺ & KCl Guardrails', icon: 'shield-alert' }
    ];

    let panel = '';
    if (ui.tab === 'fluids') {
      const r = calcFluids(ui.wt, ui.deficitPct, ui.rehydHrs, ui.ongoingMlHr, ui.samMode, ui.samOedema);
      panel = `
        <div class="bg-white rounded-2xl border ${ui.samMode ? 'border-rose-400 ring-2 ring-rose-200' : 'border-slate-200'} p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="flex flex-wrap items-center gap-2"><h3 class="font-extrabold text-base text-slate-900">Holliday-Segar Maintenance + Deficit + SAM Safety Engine</h3>${window.PATIENT_CTX ? window.PATIENT_CTX.auditBadge('SA STG 5th Ed (Sec 2.2, 2.4.1, 7.5.2.2)', 'Dec 2026') : ''}</div>
              <p class="text-xs text-slate-500">Toggle SAM Mode for any child with WHZ &lt;-3, MUAC &lt;11.5 cm, or bilateral nutritional oedema</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="FLUIDS_DKA_MODULE.toggleHyperNa()" class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition shadow-sm ${ui.hyperNaMode ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-800 border border-slate-300 hover:bg-amber-50'}">
                ${ui.hyperNaMode ? '⚠ Hypernatraemia (&gt;150): ON' : 'Hypernatraemic Mode'}
              </button>
              <button type="button" onclick="FLUIDS_DKA_MODULE.toggleSam()" class="px-4 py-2 rounded-xl text-xs font-extrabold transition shadow-sm ${ui.samMode ? 'bg-rose-600 text-white hover:bg-rose-700' : 'bg-slate-100 text-slate-800 border border-slate-300 hover:bg-rose-50 hover:text-rose-800'}">
                ${ui.samMode ? '⚠ SAM SAFETY MODE: ON' : 'Enable SAM Safety Mode'}
              </button>
            </div>
          </div>
          ${ui.hyperNaMode && !ui.samMode ? `
            <div class="p-4 rounded-xl bg-amber-50 border border-amber-300 space-y-2 text-xs">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="font-extrabold text-amber-950">⚠ HYPERNATRAEMIC DEHYDRATION MODE (Na⁺ &gt; 150 mmol/L) — Slow 48–72h Correction</div>
                <label class="font-bold text-amber-950">Measured Na⁺: <input type="text" inputmode="decimal" step="1" min="150" max="200" value="${esc(ui.hyperNaVal)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('hyperNaVal', this.value)" class="w-20 px-2 py-1 rounded-lg border border-amber-400 bg-white font-extrabold" /></label>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div class="p-2.5 rounded-lg bg-white border border-amber-200"><div class="text-amber-800">Free-Water Deficit (4 mL/kg × ΔNa)</div><div class="text-base font-extrabold text-amber-950">${r.valid && r.hyperNaValid ? r.freeWaterDefMl + ' mL' : 'Enter Na⁺ 150–200'}</div></div>
                <div class="p-2.5 rounded-lg bg-white border border-amber-200"><div class="text-amber-800">Safe Correction Window</div><div class="text-base font-extrabold text-amber-950">${r.valid && r.hyperNaValid ? r.hyperHrs + ' hours' : '48–72h'}</div></div>
                <div class="p-2.5 rounded-lg bg-white border border-amber-200"><div class="text-amber-800">Target Rate (Maint + FWD / ${r.valid && r.hyperNaValid ? r.hyperHrs : 48}h)</div><div class="text-base font-extrabold text-amber-950">${r.valid && r.hyperNaValid ? r.hyperTotalHr + ' mL/hr' : '—'}</div></div>
              </div>
              <div class="font-bold text-amber-950">Hard Cap: Fall ≤ 0.5 mmol/L/hr (≤ 10–12 mmol/L per 24h) using isotonic/0.45%–0.9% NaCl per SA STG. Avoid rapid hypotonic drops (cerebral oedema/seizures).</div>
            </div>
          ` : ''}

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <label class="space-y-1"><span class="font-bold text-slate-700">Weight (kg)</span><input type="text" inputmode="decimal" min="0.4" max="130" placeholder="kg" step="0.1" value="${esc(ui.wt)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('wt', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Dehydration Deficit</span>
              <select onchange="FLUIDS_DKA_MODULE.set('deficitPct', this.value)" ${ui.samMode ? 'disabled' : ''} class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold disabled:opacity-50">
                <option value="0" ${ui.deficitPct === '0' ? 'selected' : ''}>0% (Maintenance only)</option>
                <option value="5" ${ui.deficitPct === '5' ? 'selected' : ''}>5% (Some dehydration)</option>
                <option value="10" ${ui.deficitPct === '10' ? 'selected' : ''}>10% (Severe dehydration)</option>
              </select>
            </label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Replace Deficit Over</span>
              <select onchange="FLUIDS_DKA_MODULE.set('rehydHrs', this.value)" ${ui.samMode ? 'disabled' : ''} class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold disabled:opacity-50">
                <option value="24" ${ui.rehydHrs === '24' ? 'selected' : ''}>24 hours</option>
                <option value="36" ${ui.rehydHrs === '36' ? 'selected' : ''}>36 hours</option>
                <option value="48" ${ui.rehydHrs === '48' ? 'selected' : ''}>48 hours</option>
              </select>
            </label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Ongoing Losses (mL/hr)</span><input type="text" inputmode="decimal" min="0" max="500" step="5" value="${esc(ui.ongoingMlHr)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('ongoingMlHr', this.value)" ${ui.samMode ? 'disabled' : ''} class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold disabled:opacity-50" /></label>
          </div>

          ${(() => {
            const ob = window.PATIENT_CTX ? window.PATIENT_CTX.assessObesity(ui.wt, ui.heightCm) : null;
            if (!ob || !ob.flagged || ui.samMode) return '';
            return `<div class="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs font-bold text-amber-950 flex flex-wrap items-center justify-between gap-2">
              <span>⚠ <strong>Obesity / Adult Fluid Cap Guardrail:</strong> ${esc(ob.note)}</span>
              ${ob.ibw ? `<button type="button" onclick="FLUIDS_DKA_MODULE.set('wt', '${ob.ibw}')" class="px-2.5 py-1 rounded-lg bg-amber-700 text-white text-[11px] font-extrabold shrink-0 min-h-[44px]">Use IBW (${ob.ibw} kg)</button>` : ''}
            </div>`;
          })()}
          ${!r.valid ? (window.HUB_CALC && window.HUB_CALC.renderInlineWeightUnlock ? window.HUB_CALC.renderInlineWeightUnlock({ id: "fdMaintUnlock", title: "Enter Weight to Unlock Maintenance & Bolus Fluids", error: r.error, value: ui.wt, onSubmit: "FLUIDS_DKA_MODULE.set('wt', this.value)" }) : `<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(r.error)}</div>`) : (
            ui.samMode ? `
              <div class="p-4 rounded-xl bg-rose-600 text-white space-y-1.5">
                <div class="text-sm font-extrabold">⛔ STANDARD IV BOLUSES LOCKED OUT — SEVERE ACUTE MALNUTRITION (SAM)</div>
                <div class="text-xs opacity-95">Do NOT give routine 20 mL/kg IV crystalloid boluses (high risk of fatal fluid overload &amp; heart failure). Rehydrate ORALLY/NGT with ReSoMal unless true hypovolaemic shock with lethargy/unconsciousness.</div>
              </div>
              <div class="flex items-center gap-2 text-xs">
                <label class="inline-flex items-center gap-2 font-bold text-slate-800 cursor-pointer">
                  <input type="checkbox" ${ui.samOedema ? 'checked' : ''} onchange="FLUIDS_DKA_MODULE.toggleSamOedema()" class="w-4 h-4 accent-rose-600" />
                  Severe bilateral oedema (+++) present (restricts F-75 to 100 mL/kg/day instead of 130 mL/kg/day)
                </label>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
                  <div class="font-extrabold text-amber-950 uppercase text-[11px]">1. Oral / NGT ReSoMal</div>
                  <div class="text-lg font-extrabold text-amber-950">${r.sam.resomal30Min} mL Q30min × 2h</div>
                  <div class="text-slate-700">Then <strong>${r.sam.resomalHrMin}–${r.sam.resomalHrMax} mL/hr</strong> for 4–10h alternating with F-75.</div>
                </div>
                <div class="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-1">
                  <div class="font-extrabold text-rose-950 uppercase text-[11px]">2. True Shock ONLY (Slow IV)</div>
                  <div class="text-lg font-extrabold text-rose-950">${r.sam.shockBolus1Hr} mL over 1 hour</div>
                  <div class="text-slate-700">15 mL/kg of 0.45% NaCl + 5% Dex (or RL + 5% Dex). Monitor RR &amp; HR every 10 min; stop if ↑RR ≥5 or ↑HR ≥25.</div>
                </div>
                <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 space-y-1">
                  <div class="font-extrabold text-teal-950 uppercase text-[11px]">3. F-75 Stabilisation (${r.sam.f75PerKg} mL/kg/d)</div>
                  <div class="text-lg font-extrabold text-teal-950">${r.sam.f75Day} mL/day</div>
                  <div class="text-slate-700">Q2H: <strong>${r.sam.f75Q2H} mL</strong> • Q3H: <strong>${r.sam.f75Q3H} mL</strong><br/>Rehab F-100: ${r.sam.f100MinDay}–${r.sam.f100MaxDay} mL/day</div>
                </div>
              </div>
              ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox([
                `Weight: ${r.wt} kg (SAM Safety Mode — ${ui.samOedema ? 'Severe Oedema +++' : 'No Severe Oedema'})`,
                `ReSoMal initial: 5 mL/kg × ${r.wt} kg = ${r.sam.resomal30Min} mL Q30min × 2h`,
                `ReSoMal follow-on: 5–10 mL/kg/hr × ${r.wt} kg = ${r.sam.resomalHrMin}–${r.sam.resomalHrMax} mL/hr (4–10h)`,
                `True Shock IV ONLY: 15 mL/kg × ${r.wt} kg = ${r.sam.shockBolus1Hr} mL over 1 hour`,
                `F-75 Stabilisation: ${r.sam.f75PerKg} mL/kg/d × ${r.wt} kg = ${r.sam.f75Day} mL/day (${r.sam.f75Q2H} mL Q2H / ${r.sam.f75Q3H} mL Q3H)`
              ], ['SAM 15 mL/kg slow IV lock', 'No routine 20 mL/kg bolus', 'HUB_CALC 0.4–130 kg']) : ''}
              ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA STG/EML Jul 2026 (Ch. 2.4.1) • WHO 10-Step SAM • Bara') : `<div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(r.ref)}</div>`}
            ` : `
              <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200"><div class="text-teal-700 font-semibold">Total IV Rate</div><div class="text-2xl font-extrabold text-teal-950">${r.totalHr} mL/hr</div><div class="text-[11px] text-teal-700">Maint ${r.maintHr} + Def ${r.deficitHr}${r.ongoing ? ' + Loss ' + r.ongoing : ''}</div></div>
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-600 font-semibold">24h Maintenance</div><div class="text-xl font-extrabold text-slate-900">${r.maintDay} mL/d ${r.maintCapped ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-amber-200 text-amber-950 align-middle">Capped at 2 400 mL/24h</span>' : ''}</div><div class="text-[11px] text-slate-500">${r.maintHr} mL/hr (Holliday-Segar)</div></div>
                <div class="p-3.5 rounded-xl bg-sky-50 border border-sky-200"><div class="text-sky-700 font-semibold">${r.defPct}% Fluid Deficit</div><div class="text-xl font-extrabold text-sky-950">${r.deficitMl} mL</div><div class="text-[11px] text-sky-700">${r.deficitHr} mL/hr over ${r.hrs}h</div></div>
                <div class="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-indigo-700 font-semibold">Shock Bolus (Non-SAM)</div><div class="text-xl font-extrabold text-indigo-950">${r.stdBolus10}–${r.stdBolus20} mL</div><div class="text-[11px] text-indigo-700">10–20 mL/kg isotonic crystalloid</div></div>
              </div>
              <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 font-semibold">
                Safety Caps: Max peripheral KCl ≤40 mmol/L • Max Na⁺ shift ≤8–10 mmol/L per 24h • Use isotonic maintenance fluid (0.9% NaCl / 5% Dex or balanced).
              </div>
              ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox([
                `Maintenance (Holliday-Segar, ${r.wt} kg): ${r.wt <= 10 ? `100 mL/kg × ${r.wt} kg` : (r.wt <= 20 ? `1000 + 50 × (${r.wt} − 10)` : `1500 + 20 × (${r.wt} − 20)`)} = ${r.maintDay} mL/24h (${r.maintHr} mL/hr)`,
                `Deficit (${r.defPct}%): ${r.defPct} × ${r.wt} kg × 10 = ${r.deficitMl} mL ÷ ${r.hrs}h = ${r.deficitHr} mL/hr`,
                `Total IV Rate: ${r.maintHr} + ${r.deficitHr}${r.ongoing ? ` + ${r.ongoing} (ongoing)` : ''} = ${r.totalHr} mL/hr`,
                `Shock Bolus (Non-SAM): 10–20 mL/kg × ${r.wt} kg = ${r.stdBolus10}–${r.stdBolus20} mL`
              ], [r.maintCapped ? 'Maintenance capped at 2 400 mL/24h' : null, 'Max peripheral KCl ≤40 mmol/L', 'HUB_CALC 0.4–130 kg']) : ''}
              ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA STG/EML Jul 2026 • Bara • APLS 7e') : `<div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(r.ref)}</div>`}
            `
          )}
        </div>
      `;
    } else if (ui.tab === 'dka') {
      const r = calcDka(ui.dkaWt, ui.dkaSeverity, ui.dkaHrs, ui.dkaHgt, ui.dkaNa, ui.dkaCl, ui.dkaInsRate);
      panel = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">Paediatric DKA Two-Bag System Calculator (SA STG Sec 7.5.2.2)</h3>
              <p class="text-xs text-slate-500">NO insulin bolus • Start Actrapid 1–2h after fluids • Bag A (0% Dex) + Bag B (10% Dex) via 3-way tap</p>
            </div>
            <button type="button" onclick="HUB.navigate('apls')" class="px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold hover:bg-rose-100 min-h-[44px]">View APLS DKA Chart →</button>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-xs">
            <label class="space-y-1"><span class="font-bold text-slate-700">Weight (kg)</span><input type="text" inputmode="decimal" min="0.4" max="130" placeholder="kg" step="0.1" value="${esc(ui.dkaWt)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('dkaWt', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Severity</span>
              <select onchange="FLUIDS_DKA_MODULE.set('dkaSeverity', this.value)" class="w-full px-2 py-2 rounded-xl border border-slate-300 bg-white font-semibold">
                <option value="moderate" ${ui.dkaSeverity === 'moderate' ? 'selected' : ''}>Mild/Mod (5%)</option>
                <option value="severe" ${ui.dkaSeverity === 'severe' ? 'selected' : ''}>Severe (10%)</option>
              </select>
            </label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Replace Over</span>
              <select onchange="FLUIDS_DKA_MODULE.set('dkaHrs', this.value)" class="w-full px-2 py-2 rounded-xl border border-slate-300 bg-white font-semibold">
                <option value="48" ${ui.dkaHrs === '48' ? 'selected' : ''}>48 hrs (SA STG)</option>
                <option value="36" ${ui.dkaHrs === '36' ? 'selected' : ''}>36 hrs</option>
                <option value="24" ${ui.dkaHrs === '24' ? 'selected' : ''}>24 hrs</option>
              </select>
            </label>
            <label class="space-y-1"><span class="font-bold text-slate-700">HGT (mmol/L)</span><input type="text" inputmode="decimal" min="1" max="80" step="0.1" value="${esc(ui.dkaHgt)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('dkaHgt', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Measured Na⁺</span><input type="text" inputmode="decimal" min="100" max="180" step="1" value="${esc(ui.dkaNa)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('dkaNa', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Chloride Cl⁻</span><input type="text" inputmode="decimal" min="70" max="140" step="1" value="${esc(ui.dkaCl)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('dkaCl', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Serum K⁺ (mmol/L)</span><input type="text" inputmode="decimal" min="1.5" max="9" step="0.1" value="${esc(ui.dkaK)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('dkaK', this.value)" class="w-full px-2.5 py-2 rounded-xl border ${ui.dkaK !== '' && Number.isFinite(Number(ui.dkaK)) && Number(ui.dkaK) < 3.0 ? 'border-rose-500 bg-rose-50 text-rose-900' : 'border-slate-300'} font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Actrapid Rate</span>
              <select onchange="FLUIDS_DKA_MODULE.set('dkaInsRate', this.value)" class="w-full px-2 py-2 rounded-xl border border-slate-300 bg-white font-semibold">
                <option value="0.05" ${ui.dkaInsRate === '0.05' ? 'selected' : ''}>0.05 U/kg/hr</option>
                <option value="0.1" ${ui.dkaInsRate === '0.1' ? 'selected' : ''}>0.10 U/kg/hr</option>
              </select>
            </label>
          </div>

          ${!r.valid ? (window.HUB_CALC && window.HUB_CALC.renderInlineWeightUnlock ? window.HUB_CALC.renderInlineWeightUnlock({ id: "fdDkaUnlock", title: "Enter Weight to Unlock DKA 2-Bag Fluids & Insulin", error: r.error, value: ui.dkaWt, onSubmit: "FLUIDS_DKA_MODULE.set('dkaWt', this.value)" }) : `<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(r.error)}</div>`) : `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
              <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 space-y-1.5">
                <div class="font-extrabold text-teal-900 uppercase text-[11px]">1. Total IV Fluid Rate &amp; Bolus Caution</div>
                <div class="text-2xl font-extrabold text-teal-950">${r.totalHr} mL/hr ${r.cappedAt2x ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-amber-200 text-amber-950">Capped at 2× Maint</span>' : ''}</div>
                <div class="text-slate-700">Maint ${r.maintHr} + ${r.defPct}% Def over ${r.hrs}h (${r.defHr} mL/hr).</div>
                <div class="p-2 rounded-lg bg-white/80 border border-teal-200 text-[11px] font-semibold text-teal-900">Bolus ONLY if shocked: ${r.shockBolus10} mL (10 mL/kg) 0.9% NaCl over 30–60 min.</div>
              </div>

              <div class="p-4 rounded-xl bg-indigo-50 border border-indigo-200 space-y-2">
                <div class="font-extrabold text-indigo-900 uppercase text-[11px]">2. Two-Bag Split (HGT ${r.hgt} mmol/L)</div>
                <div class="flex justify-between items-center py-1 border-b border-indigo-200/70"><span><strong>Bag A</strong> (0% Dex + KCl ≤40 mmol/L):</span><span class="font-mono font-extrabold text-base text-indigo-950">${r.bagAHr} mL/hr (${r.bagAPct}%)</span></div>
                <div class="flex justify-between items-center py-1"><span><strong>Bag B</strong> (10% Dex + KCl ≤40 mmol/L):</span><span class="font-mono font-extrabold text-base text-indigo-950">${r.bagBHr} mL/hr (${r.bagBPct}%)</span></div>
                <div class="text-[11px] text-indigo-800">HGT &gt;15: 100/0 • 10–15: 50/50 • &lt;10: 0/100</div>
              </div>

              <div class="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-1.5">
                <div class="font-extrabold text-rose-900 uppercase text-[11px]">3. Insulin, Osmolality &amp; Cerebral Oedema</div>
                ${ui.dkaK === '' ? `<div class="p-2 rounded-lg bg-amber-100 text-amber-950 border border-amber-300 text-[11px] font-extrabold">⚠ Enter Serum K⁺ before starting Actrapid (${r.insulinUnitsHr} U/hr at ${r.ins} U/kg/hr) — hold insulin if K⁺ &lt; 3.0 mmol/L.</div>` : (Number.isFinite(Number(String(ui.dkaK).replace(',', '.'))) && Number(String(ui.dkaK).replace(',', '.')) < 3.0 ? `<div class="p-2 rounded-lg bg-rose-600 text-white text-[11px] font-extrabold">⛔ HOLD INSULIN (K⁺ ${esc(ui.dkaK)} &lt; 3.0 mmol/L) — Replace K⁺ first before starting Actrapid!</div>` : `<div class="text-lg font-extrabold text-rose-950">Actrapid: ${r.insulinUnitsHr} U/hr <span class="text-xs font-semibold">(${r.ins} U/kg/hr)</span></div>`)}
                <div class="text-slate-700"><strong>NO IV Bolus.</strong> Start 1–2h after fluids. Target HGT drop 3–5 mmol/L/hr.</div>
                <div class="flex justify-between pt-1 border-t border-rose-200/70"><span>Corrected Na⁺: <strong>${r.corrNa} mmol/L</strong></span><span>Eff. Osmo: <strong>${r.effOsmo} mOsm/kg</strong></span></div>
                <div class="text-[11px] font-bold text-rose-800">Cerebral Oedema Rescue: 3% NaCl ${r.hts3Ml} mL (5 mL/kg, max 250 mL) OR 20% Mannitol ${r.mannitol20Ml}–${Math.min(500, r.mannitol20Ml * 2)} mL IV (max 500 mL).</div>
              </div>
            </div>
            ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox([
              `Maintenance (Holliday-Segar, ${r.wt} kg): ${r.maintHr} mL/hr`,
              `Deficit (${r.defPct}% over ${r.hrs}h): (${r.defPct} × ${r.wt} × 10) ÷ ${r.hrs}h = ${r.defHr} mL/hr`,
              `Total IV Fluid Rate: ${r.totalHr} mL/hr → Bag A (${r.bagAPct}%): ${r.bagAHr} mL/hr + Bag B (${r.bagBPct}%): ${r.bagBHr} mL/hr`,
              `Actrapid Infusion (NO bolus): ${r.ins} U/kg/hr × ${r.wt} kg = ${r.insulinUnitsHr} U/hr`,
              `Corrected Na⁺: Na + 0.3 × (HGT − 5.5) = ${r.corrNa} mmol/L • Eff. Osmo = ${r.effOsmo} mOsm/kg`,
              `Cerebral Oedema 3% NaCl: 5 mL/kg × ${r.wt} kg = ${r.hts3Ml} mL (max 250 mL)`
            ], [r.cappedAt2x ? 'Fluid rate capped at 2× maintenance' : null, 'Hold insulin if K⁺ < 3.0 mmol/L', 'HUB_CALC 0.4–130 kg']) : ''}
            ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('ISPAD 2022 • RMMCH 2026 • SA STG/EML Jul 2026 (Sec 7.5.2.2)') : `<div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(r.ref)}</div>`}
          `}
        </div>
      `;
    } else if (ui.tab === 'electrolytes') {
      const r = calcElectrolytes(ui.naStart, ui.naTarget, ui.naHrs, ui.kclMmol, ui.bagVolMl, ui.wt);
      const wtOk = r.wt !== null;
      panel = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">Sodium Correction Rate &amp; Deficit Guardrail</h3>
              <p class="text-xs text-slate-500">Hard cap ≤8–10 mmol/L/24h — prevents osmotic demyelination (hyponatraemia) &amp; cerebral oedema (hypernatraemia)</p>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <label class="space-y-1"><span class="font-bold text-slate-700">Weight (kg)</span><input type="text" inputmode="decimal" placeholder="kg" value="${esc(ui.wt)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('wt', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
              <label class="space-y-1"><span class="font-bold text-slate-700">Current Na⁺</span><input type="text" inputmode="decimal" min="95" max="190" value="${esc(ui.naStart)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('naStart', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
              <label class="space-y-1"><span class="font-bold text-slate-700">Target Na⁺</span><input type="text" inputmode="decimal" min="95" max="190" value="${esc(ui.naTarget)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('naTarget', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
              <label class="space-y-1"><span class="font-bold text-slate-700">Over Hours</span><input type="text" inputmode="decimal" min="1" max="72" value="${esc(ui.naHrs)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('naHrs', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            </div>
            ${r.naValid ? `
              <div class="p-4 rounded-xl border ${r.naUnsafe ? 'bg-rose-600 text-white border-rose-700' : (r.naCaution ? 'bg-amber-100 text-amber-950 border-amber-300' : 'bg-emerald-50 text-emerald-950 border-emerald-200')} space-y-1 text-xs">
                <div class="text-lg font-extrabold">Rate: ${r.naDelta24h} mmol/L per 24h <span class="text-xs font-bold opacity-85">(${r.naDirection === 'raising' ? '↑ Raising Na⁺' : (r.naDirection === 'lowering' ? '↓ Lowering Na⁺' : 'No change')})</span></div>
                <div class="font-semibold">${r.naUnsafe ? '⛔ UNSAFE RATE (>10 mmol/L/24h) — Slow correction immediately!' : (r.naCaution ? '⚠ Borderline (8–10 mmol/L/24h) — Target ≤8 mmol/L/24h in chronic dysnatraemia.' : '✓ Within safe correction limit (≤8 mmol/L/24h).')}</div>
              </div>
              ${r.naDeficitMmol !== null ? `
                <div class="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs space-y-0.5">
                  <div class="font-extrabold text-sky-950">Estimated Na⁺ Deficit (0.6 × ${r.wt} kg × ${r.naDiff}): ${r.naDeficitMmol} mmol</div>
                  <div class="text-sky-800">Replace slowly alongside maintenance; recheck serum Na⁺ every 2–4 h during active correction.</div>
                </div>
              ` : ''}
              ${r.freeWaterDefMl !== null ? `
                <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs space-y-0.5">
                  <div class="font-extrabold text-amber-950">Free-Water Deficit (${r.fwdFactor} mL/kg × ${r.wt} kg × ΔNa): ${r.freeWaterDefMl} mL over 48–72 h</div>
                  <div class="text-amber-900">Cap Na⁺ fall ≤0.5 mmol/L/hr (≤10–12 mmol/L/24h) to avoid cerebral oedema.</div>
                </div>
              ` : ''}
            ` : `<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(r.naError)}</div>`}
            <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs space-y-1">
              <div class="font-extrabold text-rose-950">Symptomatic Hyponatraemia (Seizures / Na⁺ &lt; 125): ${wtOk ? `3% NaCl ${Math.round(r.wt * 3)}–${Math.round(r.wt * 5)} mL (3–5 mL/kg × ${r.wt} kg) IV over 15–30 min` : 'Enter Weight (kg) above to calculate 3–5 mL/kg 3% NaCl bolus'}</div>
              <div class="text-rose-900"><strong>SA Ward 3% NaCl Recipe (500 mL):</strong> Mix <strong>445 mL 0.9% NaCl</strong> + <strong>55 mL 20% NaCl</strong> (or 250 mL 5% NaCl + 250 mL 0.9% NaCl).</div>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">Potassium (KCl) Concentration Cap Checker</h3>
              <p class="text-xs text-slate-500">Peripheral vein limit ≤40 mmol/L • Central line limit ≤80 mmol/L (ECG monitor)</p>
            </div>
            <div class="grid grid-cols-2 gap-2.5 text-xs">
              <label class="space-y-1"><span class="font-bold text-slate-700">KCl Added (mmol)</span><input type="text" inputmode="decimal" min="0" max="200" value="${esc(ui.kclMmol)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('kclMmol', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
              <label class="space-y-1"><span class="font-bold text-slate-700">IV Bag Volume (mL)</span><input type="text" inputmode="decimal" min="50" max="2000" step="50" value="${esc(ui.bagVolMl)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="FLUIDS_DKA_MODULE.set('bagVolMl', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            </div>
            ${r.kclValid ? `
              <div class="p-4 rounded-xl border ${r.kclCentralUnsafe ? 'bg-rose-600 text-white border-rose-700' : (r.kclPeripheralUnsafe ? 'bg-amber-100 text-amber-950 border-amber-300' : 'bg-emerald-50 text-emerald-950 border-emerald-200')} space-y-1 text-xs">
                <div class="text-lg font-extrabold">${r.kclConc} mmol/L</div>
                <div class="font-semibold">${r.kclCentralUnsafe ? '⛔ EXCEEDS EVEN CENTRAL LINE CAP (>80 mmol/L) — Dilute!' : (r.kclPeripheralUnsafe ? '⚠ EXCEEDS PERIPHERAL CAP (>40 mmol/L) — Central line + continuous ECG required.' : '✓ Safe for peripheral IV infusion (≤40 mmol/L). Never give KCl as IV push.')}</div>
              </div>
              ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA STG/EML Jul 2026 • Bara PICU') : `<div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(r.ref)}</div>`}
            ` : `<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(r.kclError)}</div>`}
          </div>
        </div>
      `;
    }

    return `
      <div class="space-y-5">
        <div>
          <h2 class="text-xl font-extrabold text-slate-900">Fluids, SAM &amp; DKA Two-Bag Engine</h2>
          <p class="text-xs text-slate-500">Single source of truth for Paediatric IV Fluids, WHO/SA 10-Step SAM Safety, DKA Two-Bag System (SA STG Sec 7.5.2.2), and Electrolyte Guardrails</p>
        </div>
        <div class="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          ${tabs.map(t => `
            <button type="button" onclick="FLUIDS_DKA_MODULE.setTab('${t.id}')" class="flex-1 min-w-[150px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition ${ui.tab === t.id ? 'bg-teal-700 text-white shadow' : 'text-slate-700 hover:bg-slate-100'}">
              <i data-lucide="${t.icon}" class="w-4 h-4 shrink-0"></i><span>${esc(t.label)}</span>
            </button>
          `).join('')}
        </div>
        ${panel}
      </div>
    `;
  }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') window.HUB.renderCurrentView();
  }

  window.FLUIDS_DKA_MODULE = {
    renderView,
    setTab(t) { ui.tab = t; rerender(); },
    openDka() { ui.tab = 'dka'; if (window.HUB) window.HUB.navigate('fluids-dka'); },
    openSam() { ui.tab = 'fluids'; ui.samMode = true; if (window.HUB) window.HUB.navigate('fluids-dka'); },
    set(k, v) { ui[k] = v; rerender(); },
    syncFromPatient(p) {
      if (!p) return;
      if (p.weightKg) { ui.wt = String(p.weightKg); ui.dkaWt = String(p.weightKg); }
      if (p.heightCm !== undefined) ui.heightCm = String(p.heightCm);
    },
    setPatientParams(p) {
      if (!p) return;
      if (p.weightKg != null && Number.isFinite(Number(p.weightKg))) { ui.wt = String(p.weightKg); ui.dkaWt = String(p.weightKg); }
      if (typeof p.isSam === 'boolean') ui.samMode = p.isSam;
      if (p.isDka) ui.tab = 'dka';
    },
    resetFromPatient() {
      ui.wt = '';
      ui.dkaWt = '';
      ui.dkaK = '';
      ui.heightCm = '';
    },
    toggleSam() { ui.samMode = !ui.samMode; if (ui.samMode) ui.hyperNaMode = false; rerender(); },
    toggleSamOedema() { ui.samOedema = !ui.samOedema; rerender(); },
    toggleHyperNa() { ui.hyperNaMode = !ui.hyperNaMode; if (ui.hyperNaMode) ui.samMode = false; rerender(); },
    calcFluids,
    calcDka,
    calcElectrolytes
  };
})();
