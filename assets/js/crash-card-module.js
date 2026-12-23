/* ==========================================================================
   Mayat Study Hub v24.0 — SA Paediatric Crash Card, Live CPR Timer &
   Syringe-Driver Continuous Infusion Engine (window.CRASH_CARD_MODULE)
   Grounded in SA Paediatric STG (Ch. 23) & SA APLS 7th Edition.
   Zero Raw LaTeX • Clean Unicode • Session-Only Timer/Log (POPIA-Safe)
   ========================================================================== */
(function () {
  'use strict';

  const state = {
    activeTab: 'arrest', // arrest | status | anaphylaxis | infusions
    weightKg: '',
    ageYears: '',
    timerRunning: false,
    elapsedSec: 0,
    lastAdrenalineSec: null,
    shocks: 0,
    adrenalineDoses: 0,
    eventLog: []
  };

  let timerHandle = null;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function requireWeightSafe(v) {
    if (window.HUB_CALC && typeof window.HUB_CALC.requireWeight === 'function') {
      return window.HUB_CALC.requireWeight(v, 0.4, 130);
    }
    if (v === '' || v === null || v === undefined) {
      return { valid: false, error: 'Enter a valid patient weight (0.4–130 kg) — no silent default assumed.' };
    }
    const n = Number(String(v).replace(',', '.').trim());
    if (!Number.isFinite(n) || n < 0.4 || n > 130) {
      return { valid: false, error: 'Enter a valid patient weight (0.4–130 kg) — no silent default assumed.' };
    }
    return { valid: true, weightKg: n };
  }

  function parseAgeSafe(v) {
    if (window.HUB_CALC && typeof window.HUB_CALC.safeNum === 'function') {
      return window.HUB_CALC.safeNum(v, 0, 18);
    }
    if (v === '' || v === null || v === undefined) return null;
    const n = Number(String(v).replace(',', '.').trim());
    return Number.isFinite(n) && n >= 0 && n <= 18 ? n : null;
  }

  function r1(n) { return Math.round(n * 10) / 10; }
  function r2(n) { return Math.round(n * 100) / 100; }

  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  /* ------------------------------------------------------------------------
     DETERMINISTIC CRASH & INFUSION MATH
     ------------------------------------------------------------------------ */
  function calcCrashValues(weightKg, ageYears) {
    const wCheck = requireWeightSafe(weightKg);
    if (!wCheck.valid) {
      return { valid: false, error: wCheck.error };
    }
    const wt = wCheck.weightKg;
    const age = parseAgeSafe(ageYears);
    const hasAge = age !== null;

    // SA APLS 7e / WETFLAG
    const defibJ = Math.min(200, Math.max(1, Math.round(wt * 4)));
    const cardiovert1J = Math.min(200, Math.max(1, Math.round(wt * 1)));
    const cardiovert2J = Math.min(200, Math.max(2, Math.round(wt * 2)));
    const adrMcg = Math.min(1000, Math.round(wt * 10));
    const adrMl10k = Math.min(10, r2(wt * 0.1)); // 1:10,000 = 100 mcg/mL
    const r3 = n => Math.round(n * 1000) / 1000;
    const adrImMg = wt < 1 ? r3(wt * 0.01) : Math.min(0.5, r2(wt * 0.01)); // 1:1,000 = 1 mg/mL
    const adrImMl = wt < 1 ? r3(wt * 0.01) : Math.min(0.5, r2(wt * 0.01));
    const adrImWarning = wt < 1 ? `Micro-preemie (<1 kg): IM Adrenaline (${adrImMg} mg / ${adrImMl} mL) is non-standard — verify IV 1:10,000 dosing (${adrMl10k} mL).` : '';
    const amiodaroneMg = Math.min(300, Math.round(wt * 5));
    const bolus10Ml = Math.min(500, Math.round(wt * 10));
    const bolus20Ml = Math.min(1000, Math.round(wt * 20));
    // RSI & Blood product caps (APLS 7e / SA STG adult single-unit/dose ceilings)
    const ketamineLow = Math.min(200, +(wt * 1).toFixed(1));
    const ketamineHigh = Math.min(200, +(wt * 2).toFixed(1));
    const fentanylLow = Math.min(200, +(wt * 1).toFixed(1));
    const fentanylHigh = Math.min(200, +(wt * 2).toFixed(1));
    const rocuroniumMg = Math.min(100, +(wt * 1).toFixed(1));
    const suxLow = Math.min(150, +(wt * 1.5).toFixed(1));
    const suxHigh = Math.min(150, +(wt * 2).toFixed(1));
    const prbcLowMl = Math.min(600, Math.round(wt * 10));
    const prbcHighMl = Math.min(600, Math.round(wt * 15));
    const prbcSevereMl = Math.min(300, Math.round(wt * 5));
    const plateletsLowMl = Math.min(300, Math.round(wt * 10));
    const plateletsHighMl = Math.min(300, Math.round(wt * 15));
    const ffpLowMl = Math.min(600, Math.round(wt * 10));
    const ffpHighMl = Math.min(600, Math.round(wt * 15));
    const cryoLowMl = Math.min(150, Math.round(wt * 5));
    const cryoHighMl = Math.min(200, Math.round(wt * 10));
    const dex10Ml = Math.min(250, Math.round(wt * 2));

    // Status Epilepticus doses
    const lorazepamMg = Math.min(4, r2(wt * 0.1));
    const midazIvMg = Math.min(10, r2(wt * 0.15));
    const midazBuccalMg = Math.min(10, r1(wt * 0.3));
    const phenobarbMg = Math.min(1000, Math.round(wt * 20));
    const phenytoinMg = Math.min(1000, Math.round(wt * 20));
    const levetiracetamMg = Math.min(3000, Math.round(wt * 40));

    // Airway (Mogane Ch. 13 / APLS 7e) — guard neonatal weight against stale ageYears
    let ettCuffed = '3.0 mm (microcuff)';
    let ettUncuffed = '3.5 mm';
    let oralDepth = `${r1(wt + 6)} cm (lip)`;
    let blade = 'Miller 0–1';
    let airwayAgeWarning = '';
    const staleAgeForNeonate = wt <= 4.5 && hasAge && age >= 1;
    if (staleAgeForNeonate) {
      airwayAgeWarning = `Age (${age} y) conflicts with neonatal/infant weight (${r1(wt)} kg) — neonatal ETT sizing applied; clear or verify Age.`;
    }
    if (wt < 2.5) {
      ettCuffed = 'Usually uncuffed';
      ettUncuffed = wt < 1.2 ? '2.5 mm' : '3.0 mm';
      oralDepth = `${r1(wt + 6)} cm (lip)`;
      blade = 'Miller 0';
    } else if (hasAge && age >= 1 && !staleAgeForNeonate) {
      const c = Math.min(7.5, Math.round((age / 4 + 3.5) * 2) / 2);
      const u = Math.min(7.5, Math.round((age / 4 + 4.0) * 2) / 2);
      ettCuffed = `${c} mm`;
      ettUncuffed = `${u} mm`;
      oralDepth = `${r1(age / 2 + 12)} cm (oral)`;
      blade = age < 2 ? 'Miller 1 / Mac 1' : (age < 8 ? 'Mac 2' : 'Mac 3');
    } else if (wt >= 10) {
      const estAge = Math.max(1, (wt - 8) / 2);
      const c = Math.min(7.5, Math.round((estAge / 4 + 3.5) * 2) / 2);
      ettCuffed = `~${c} mm`;
      ettUncuffed = `~${Math.min(7.5, c + 0.5)} mm`;
      oralDepth = `${r1(wt / 5 + 12)} cm (oral)`;
      blade = wt < 25 ? 'Mac 2' : 'Mac 3';
    }

    return {
      valid: true,
      airwayAgeWarning,
      weightKg: r1(wt),
      defibJ,
      cardiovert1J,
      cardiovert2J,
      adrMcg,
      adrMl10k,
      adrImMg,
      adrImMl,
      adrImWarning,
      amiodaroneMg,
      bolus10Ml,
      bolus20Ml,
      dex10Ml,
      ketamineLow, ketamineHigh, fentanylLow, fentanylHigh,
      rocuroniumMg, suxLow, suxHigh,
      prbcLowMl, prbcHighMl, prbcSevereMl,
      plateletsLowMl, plateletsHighMl, ffpLowMl, ffpHighMl, cryoLowMl, cryoHighMl,
      lorazepamMg,
      midazIvMg,
      midazBuccalMg,
      phenobarbMg,
      phenytoinMg,
      levetiracetamMg,
      ettCuffed,
      ettUncuffed,
      oralDepth,
      blade
    };
  }

  /**
   * Syringe-Driver 50 mL Recipe Calculator
   * - mcg/kg/min: mg in 50 mL = 3 × weightKg × ratePerMlHr
   * - mcg/kg/h:   mg in 50 mL = 0.05 × weightKg × ratePerMlHr
   */
  function calcInfusionRecipe(infusion, weightKg) {
    const wCheck = requireWeightSafe(weightKg);
    if (!wCheck.valid) {
      return { valid: false, error: wCheck.error, id: infusion.id, name: infusion.name };
    }
    const wt = wCheck.weightKg;
    const totalMg = infusion.formulaType === 'mcg_kg_min'
      ? r2(3 * wt * infusion.ratePerMlHr)
      : r2(0.05 * wt * infusion.ratePerMlHr);
    const totalMcg = Math.round(totalMg * 1000);
    return {
      valid: true,
      id: infusion.id,
      name: infusion.name,
      category: infusion.category,
      weightKg: r1(wt),
      totalMg,
      totalMcg,
      diluent: infusion.diluent,
      ruleText: `1 mL/h = ${infusion.ratePerMlHr} ${infusion.unit}`,
      rangeText: infusion.rangeText,
      lineNote: infusion.lineNote,
      source: infusion.source
    };
  }

  /* ------------------------------------------------------------------------
     LIVE CPR & 4-MIN ADRENALINE TIMER
     ------------------------------------------------------------------------ */
  function startTimer() {
    if (state.timerRunning) return;
    state.timerRunning = true;
    state.eventLog.unshift({ t: fmtTime(state.elapsedSec), text: 'CPR timer started' });
    timerHandle = setInterval(() => {
      state.elapsedSec += 1;
      const el = document.getElementById('crashTimerReadout');
      const adrEl = document.getElementById('crashAdrDueBadge');
      if (el) el.textContent = fmtTime(state.elapsedSec);
      if (adrEl) {
        const since = state.lastAdrenalineSec == null ? state.elapsedSec : (state.elapsedSec - state.lastAdrenalineSec);
        const due = since >= 240; // 4 minutes
        adrEl.textContent = due ? `ADRENALINE DUE (${fmtTime(since)} since last)` : `Next Adrenaline in ${fmtTime(Math.max(0, 240 - since))}`;
        adrEl.className = due
          ? 'px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-extrabold'
          : 'px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs font-bold';
      }
    }, 1000);
    rerender();
  }

  function pauseTimer() {
    state.timerRunning = false;
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
    rerender();
  }

  function resetTimer() {
    pauseTimer();
    state.elapsedSec = 0;
    state.lastAdrenalineSec = null;
    state.shocks = 0;
    state.adrenalineDoses = 0;
    state.eventLog = [];
    rerender();
  }

  function logShock() {
    state.shocks += 1;
    const c = calcCrashValues(state.weightKg, state.ageYears);
    state.eventLog.unshift({ t: fmtTime(state.elapsedSec), text: c.valid ? `Shock #${state.shocks} delivered (${c.defibJ} J)` : `Shock #${state.shocks} delivered (weight not set)` });
    rerender();
  }

  function logAdrenaline() {
    state.adrenalineDoses += 1;
    state.lastAdrenalineSec = state.elapsedSec;
    const c = calcCrashValues(state.weightKg, state.ageYears);
    state.eventLog.unshift({ t: fmtTime(state.elapsedSec), text: c.valid ? `Adrenaline #${state.adrenalineDoses} given (${c.adrMcg} mcg = ${c.adrMl10k} mL of 1:10,000 IV/IO)` : `Adrenaline #${state.adrenalineDoses} given (weight not set)` });
    rerender();
  }

  /* ------------------------------------------------------------------------
     RENDER VIEW (CALM SLATE + TEAL, RED STRICTLY FOR EMERGENCY)
     ------------------------------------------------------------------------ */
  function renderView() {
    const data = window.HUB_CRASH_TOX_ABX;
    if (!data) return '<div class="p-6 text-sm text-slate-600">Loading Crash Card…</div>';

    const c = calcCrashValues(state.weightKg, state.ageYears);
    const sinceAdr = state.lastAdrenalineSec == null ? state.elapsedSec : (state.elapsedSec - state.lastAdrenalineSec);
    const adrDue = state.timerRunning && sinceAdr >= 240;

    const tabs = [
      { id: 'arrest', label: '1. Cardiac Arrest & Timer' },
      { id: 'status', label: '2. Status Epilepticus' },
      { id: 'anaphylaxis', label: '3. Anaphylaxis' },
      { id: 'infusions', label: '4. Syringe-Driver Infusions (50 mL)' }
    ];

    let tabBody = '';
    if (!c.valid) {
      tabBody = (window.HUB_CALC && window.HUB_CALC.renderInlineWeightUnlock)
        ? window.HUB_CALC.renderInlineWeightUnlock({
            id: 'ccUnlock',
            title: 'Enter Patient Weight to Unlock Resuscitation & Infusion Calculations',
            error: c.error,
            value: state.weightKg,
            onSubmit: 'CRASH_CARD_MODULE.setWeight(this.value)',
            showAge: true,
            ageValue: state.ageYears,
            ageUnit: 'y',
            onAgeChange: 'CRASH_CARD_MODULE.setAgeFromUnlock(this.value, this.unit)'
          })
        : `<div class="p-5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-xs font-bold">${esc(c.error)}</div>`;
    } else if (state.activeTab === 'arrest') {
      tabBody = `
        <div class="space-y-4">
          <!-- Live CPR & 4-Min Adrenaline Timer -->
          <div class="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-slate-800">
            <div class="space-y-1">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Live CPR &amp; 4-Minute Adrenaline Timer (Session-Only)</div>
              <div class="flex flex-wrap items-center gap-3">
                <span id="crashTimerReadout" class="text-3xl font-mono font-extrabold tracking-tight">${fmtTime(state.elapsedSec)}</span>
                <span id="crashAdrDueBadge" class="px-2.5 py-1 rounded-lg text-xs font-extrabold ${adrDue ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-200'}">
                  ${adrDue ? `ADRENALINE DUE (${fmtTime(sinceAdr)} since last)` : `Next Adrenaline in ${fmtTime(Math.max(0, 240 - sinceAdr))}`}
                </span>
              </div>
              <div class="text-xs text-slate-400">Shocks: <strong class="text-white">${state.shocks}</strong> • Adrenaline doses: <strong class="text-white">${state.adrenalineDoses}</strong></div>
            </div>
            <div class="flex flex-wrap gap-2">
              ${!state.timerRunning
                ? `<button type="button" onclick="CRASH_CARD_MODULE.startTimer()" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold">Start CPR Timer</button>`
                : `<button type="button" onclick="CRASH_CARD_MODULE.pauseTimer()" class="px-3.5 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-extrabold">Pause</button>`}
              <button type="button" onclick="CRASH_CARD_MODULE.logShock()" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white text-xs font-bold">+ Log Shock (${c.valid ? c.defibJ + ' J' : '—'})</button>
              <button type="button" onclick="CRASH_CARD_MODULE.logAdrenaline()" class="px-3 py-2 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold">+ Log Adrenaline (${c.valid ? c.adrMl10k + ' mL' : '—'})</button>
              <button type="button" onclick="CRASH_CARD_MODULE.resetTimer()" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold">Reset</button>
            </div>
          </div>

          <!-- Weight-Calculated Resus Grid -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="p-3.5 rounded-xl bg-white border border-rose-200 shadow-sm">
              <div class="text-[11px] font-bold text-rose-700 uppercase">Defibrillation (4 J/kg)</div>
              <div class="text-xl font-extrabold font-mono text-slate-900">${c.defibJ} J</div>
              <div class="text-[11px] text-slate-500">Sync cardiovert: ${c.cardiovert1J} J → ${c.cardiovert2J} J</div>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-rose-200 shadow-sm">
              <div class="text-[11px] font-bold text-rose-700 uppercase">IV/IO Adrenaline (1:10,000)</div>
              <div class="text-xl font-extrabold font-mono text-slate-900">${c.adrMl10k} mL</div>
              <div class="text-[11px] text-slate-500">${c.adrMcg} mcg (10 mcg/kg) Q3–5 min</div>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div class="text-[11px] font-bold text-slate-500 uppercase">Amiodarone (VF/pVT)</div>
              <div class="text-xl font-extrabold font-mono text-slate-900">${c.amiodaroneMg} mg</div>
              <div class="text-[11px] text-slate-500">5 mg/kg IV/IO after 3rd &amp; 5th shock</div>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div class="text-[11px] font-bold text-slate-500 uppercase">10% Dextrose (Hypoglycaemia)</div>
              <div class="text-xl font-extrabold font-mono text-slate-900">${c.dex10Ml} mL</div>
              <div class="text-[11px] text-slate-500">2 mL/kg IV/IO (200 mg/kg)</div>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div class="text-[11px] font-bold text-slate-500 uppercase">Fluid Bolus (0.9% NaCl)</div>
              <div class="text-lg font-extrabold font-mono text-slate-900">${c.bolus10Ml} mL (10 mL/kg)</div>
              <div class="text-[11px] text-slate-500">20 mL/kg = ${c.bolus20Ml} mL (NOT in SAM/DKA)</div>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div class="text-[11px] font-bold text-slate-500 uppercase">ETT Size (Cuffed / Uncuffed)</div>
              <div class="text-base font-extrabold text-slate-900">${esc(c.ettCuffed)} / ${esc(c.ettUncuffed)}</div>
              <div class="text-[11px] text-slate-500">Cuff pressure &lt; 20 cmH₂O</div>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div class="text-[11px] font-bold text-slate-500 uppercase">Oral ETT Depth &amp; Blade</div>
              <div class="text-base font-extrabold text-slate-900">${esc(c.oralDepth)}</div>
              <div class="text-[11px] text-slate-500">Blade: ${esc(c.blade)}</div>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div class="text-[11px] font-bold text-slate-500 uppercase">4 Hs &amp; 4 Ts</div>
              <div class="text-xs font-semibold text-slate-700 leading-snug">Hypoxia, Hypovolaemia, Hypo/HyperK⁺/Glu, Hypothermia • Tension PTX, Tamponade, Toxins, Thrombosis</div>
            </div>
          </div>

          <!-- RSI Drug & Equipment Lock + Blood Products + Post-ROSC -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
            <div class="p-4 rounded-xl bg-slate-900 text-white space-y-1.5">
              <div class="font-extrabold text-teal-300 uppercase">Rapid Sequence Intubation (RSI) Drug &amp; Equipment Lock</div>
              <div>• <strong>ETT:</strong> Cuffed <strong>${esc(c.ettCuffed)}</strong> / Uncuffed <strong>${esc(c.ettUncuffed)}</strong> • Oral depth: <strong>${esc(c.oralDepth)}</strong> • Blade: <strong>${esc(c.blade)}</strong></div>
              <div>• <strong>Induction:</strong> Ketamine <strong>${c.ketamineLow === c.ketamineHigh ? c.ketamineLow : c.ketamineLow + '–' + c.ketamineHigh} mg</strong> (1–2 mg/kg, max 200 mg) OR Fentanyl <strong>${c.fentanylLow === c.fentanylHigh ? c.fentanylLow : c.fentanylLow + '–' + c.fentanylHigh} mcg</strong> (max 200 mcg). <span class="text-rose-300 font-bold">⚠ Avoid Propofol/Midazolam push in septic shock!</span></div>
              <div>• <strong>Paralytic:</strong> Rocuronium <strong>${c.rocuroniumMg} mg</strong> (1 mg/kg, max 100 mg) OR Suxamethonium <strong>${c.suxLow === c.suxHigh ? c.suxLow : c.suxLow + '–' + c.suxHigh} mg</strong> (max 150 mg) <span class="text-amber-300">(Avoid Sux in burns &gt;24h, crush, K⁺↑, neuromuscular disease)</span>.</div>
            </div>
            <div class="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-1.5 text-rose-950">
              <div class="font-extrabold uppercase">Blood Products &amp; Post-ROSC Checklist</div>
              <div>• <strong>PRBC:</strong> <strong>${c.prbcLowMl === c.prbcHighMl ? c.prbcLowMl : c.prbcLowMl + '–' + c.prbcHighMl} mL</strong> (10–15 mL/kg over 3–4h; max 2 units/single transfusion order) • Severe anaemia (Hb &lt;4) / CCF: <strong>${c.prbcSevereMl} mL</strong> (5 mL/kg) + Furosemide 1 mg/kg.</div>
              <div>• <strong>Platelets:</strong> ${c.plateletsLowMl === c.plateletsHighMl ? c.plateletsLowMl : c.plateletsLowMl + '–' + c.plateletsHighMl} mL (max 1 adult unit) • <strong>FFP:</strong> ${c.ffpLowMl === c.ffpHighMl ? c.ffpLowMl : c.ffpLowMl + '–' + c.ffpHighMl} mL • <strong>Cryo:</strong> ${c.cryoLowMl === c.cryoHighMl ? c.cryoLowMl : c.cryoLowMl + '–' + c.cryoHighMl} mL.</div>
              <div>• <strong>Post-ROSC:</strong> Target <strong>SpO₂ 90–95%</strong> (avoid hyperoxia), <strong>HGT 2.6–8.0 mmol/L</strong>, normothermia (or cooling if HIE Thompson ≥7), normocapnia.</div>
            </div>
          </div>

          ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox([
            `Weight: ${c.weightKg} kg${c.ageYears != null ? ` • Age: ${c.ageYears} yr` : ''}`,
            `Defibrillation: 4 J/kg × ${c.weightKg} kg = ${c.defibJ} J (max 200 J)`,
            `Sync Cardioversion: 1 J/kg = ${c.cardiovert1J} J → 2 J/kg = ${c.cardiovert2J} J (max 200 J)`,
            `Adrenaline 1:10,000: 10 mcg/kg (0.1 mL/kg) × ${c.weightKg} kg = ${c.adrMcg} mcg (${c.adrMl10k} mL, max 1 000 mcg)`,
            `Amiodarone: 5 mg/kg × ${c.weightKg} kg = ${c.amiodaroneMg} mg (max 300 mg) • 10% Dex: 2 mL/kg = ${c.dex10Ml} mL`,
            `ETT Sizing: Cuffed ${c.ettCuffed} / Uncuffed ${c.ettUncuffed} • Oral Depth: ${c.oralDepth} (Blade: ${c.blade})`
          ], ['Cardioversion & Defib capped at 200 J', 'Neonatal ETT age-guard active', 'HUB_CALC 0.4–130 kg']) : ''}
          ${state.eventLog.length ? `
            <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-1.5">
              <div class="text-xs font-extrabold text-slate-700 uppercase">Session Event Log</div>
              ${state.eventLog.slice(0, 8).map(e => `<div class="text-xs text-slate-700 font-mono"><span class="text-slate-400 mr-2">[${esc(e.t)}]</span>${esc(e.text)}</div>`).join('')}
            </div>
          ` : ''}
          ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA STG/EML Jul 2026 (Ch. 23) • Bara • APLS 7e • RCSA Neonatal Guard') : ''}
        </div>
      `;
    } else if (state.activeTab === 'status') {
      tabBody = `
        <div class="space-y-4">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div class="text-[11px] font-bold text-slate-500 uppercase">Lorazepam IV (0.1 mg/kg)</div>
              <div class="text-lg font-extrabold font-mono text-slate-900">${c.lorazepamMg} mg</div>
              <div class="text-[11px] text-slate-500">Max 4 mg/dose</div>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div class="text-[11px] font-bold text-slate-500 uppercase">Midazolam IV / Buccal</div>
              <div class="text-lg font-extrabold font-mono text-slate-900">${c.midazIvMg} / ${c.midazBuccalMg} mg</div>
              <div class="text-[11px] text-slate-500">IV 0.15 • Buccal 0.3 mg/kg (max 10 mg)</div>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div class="text-[11px] font-bold text-slate-500 uppercase">Phenobarbitone / Phenytoin</div>
              <div class="text-lg font-extrabold font-mono text-slate-900">${c.phenobarbMg} mg</div>
              <div class="text-[11px] text-slate-500">20 mg/kg IV over 20 min (max 1 g)</div>
            </div>
            <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div class="text-[11px] font-bold text-slate-500 uppercase">Levetiracetam IV</div>
              <div class="text-lg font-extrabold font-mono text-slate-900">${c.levetiracetamMg} mg</div>
              <div class="text-[11px] text-slate-500">40–60 mg/kg IV over 15 min (max 3 g)</div>
            </div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5">
            <h3 class="text-sm font-extrabold text-slate-900">SA Paediatric Status Epilepticus Sequence (SA STG &amp; APLS 7e)</h3>
            ${data.statusEpilepticusSteps.map(s => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-0.5">
                <div class="text-xs font-extrabold text-teal-800">${esc(s.time)} — ${esc(s.title)}</div>
                <p class="text-xs text-slate-700">${esc(s.detail)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (state.activeTab === 'anaphylaxis') {
      tabBody = `
        <div class="space-y-4">
          <div class="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-xs font-extrabold text-rose-900 uppercase">IM Adrenaline 1:1,000 (1 mg/mL) — Anterolateral Mid-Thigh</div>
              <div class="text-2xl font-extrabold font-mono text-rose-950">${c.adrImMl} mL (${c.adrImMg} mg) IM NOW</div>
              ${c.adrImWarning ? `<div class="mt-1.5 p-2 rounded-lg bg-amber-100 border border-amber-300 text-[11px] font-bold text-amber-950">⚠ ${esc(c.adrImWarning)}</div>` : ''}
              <div class="text-xs text-rose-800">0.01 mL/kg (10 mcg/kg) • Max 0.5 mL (0.5 mg) • Repeat Q5 min if no response</div>
            </div>
            <span class="px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-extrabold">CRITICAL — NEVER DELAY</span>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5">
            ${data.anaphylaxisSteps.map(s => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-0.5">
                <div class="text-xs font-extrabold text-slate-900">${esc(s.step)}</div>
                <p class="text-xs text-slate-700">${esc(s.detail)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else {
      const recipes = data.infusions.map(inf => calcInfusionRecipe(inf, state.weightKg));
      tabBody = `
        <div class="space-y-3">
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2 py-0.5 rounded-full bg-indigo-900 text-indigo-100 text-[10px] font-extrabold">DILUTION STANDARD: 50 mL Weight-Based Syringe</span>
              <strong class="text-slate-900">Weight-Based Syringe-Driver Standard (${c.weightKg} kg)</strong>
            </div>
            <div>Every recipe below calculates the exact patient-weight drug amount to make up to <strong>50 mL total volume</strong> so 1 mL/h maps cleanly to mcg/kg/min or mcg/kg/h. <strong>Do not confuse</strong> with <strong>SA STG Ch. 23 50 mL Fixed Concentration</strong> or <strong>CHBAH 200 mL / 160 mL Bags</strong>. Double-check with a second clinician before starting.</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${recipes.map(r => `
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-1.5">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <div class="text-sm font-extrabold text-slate-900">${esc(r.name)}</div>
                    <div class="text-[11px] text-slate-500">${esc(r.category)}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-900 text-[11px] font-extrabold font-mono">${esc(r.ruleText)}</span>
                </div>
                <div class="p-2.5 rounded-xl bg-slate-900 text-white text-xs font-mono">
                  Add <strong>${r.totalMg < 1 ? `${r.totalMcg} mcg (${r.totalMg} mg)` : `${r.totalMg} mg`}</strong> + ${esc(r.diluent)}
                </div>
                <div class="text-xs text-slate-700"><strong>Usual Range:</strong> ${esc(r.rangeText)}</div>
                <div class="text-[11px] text-slate-600">${esc(r.lineNote)}</div>
                <div class="text-[10px] text-slate-400">Source: ${esc(r.source)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    return `
      <div class="max-w-5xl mx-auto space-y-4">
        <!-- Clean Header + Weight Input -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-900 border border-rose-300 text-[10px] font-extrabold uppercase">On-Call Emergency</span>
              <span class="text-xs text-slate-500">SA Paediatric STG Ch. 23 • SA APLS 7e</span>
            </div>
            <div class="flex flex-wrap items-center gap-2 mt-1"><h2 class="text-xl font-extrabold text-slate-900">Paediatric Crash Card &amp; Syringe-Driver Infusions</h2>${window.PATIENT_CTX ? window.PATIENT_CTX.auditBadge('SA STG Ch. 23 • APLS 7e • RCSA Neonatal Guard', 'Dec 2026') : ''}</div>
          </div>
          ${(typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('v37-cockpit-active') && window.COCKPIT_V37) ? `
            <button type="button" onclick="COCKPIT_V37.openPatientSheet()" class="min-h-[44px] px-3 py-2 rounded-xl border border-teal-200 bg-teal-50/70 text-teal-900 text-xs font-bold flex items-center gap-2 hover:bg-teal-100/70">
              <span>${state.weightKg ? 'Synced with Active Patient · ' + esc(state.weightKg) + ' kg' + (state.ageYears ? ' · ' + esc(state.ageYears) + 'y' : '') : 'Sync with Active Patient (Set Weight ↑)'}</span>
            </button>
          ` : `
          <div class="flex items-center gap-2.5">
            <label class="block">
              <span class="block text-[10px] font-bold text-slate-500 uppercase">Weight (kg)</span>
              <input type="text" inputmode="decimal" step="0.1" min="0.4" max="130" placeholder="kg" value="${esc(state.weightKg)}" onchange="CRASH_CARD_MODULE.setWeight(this.value)" onkeydown="if(event.key==='Enter')this.blur()" class="mt-0.5 w-24 rounded-xl border border-slate-300 px-3 py-1.5 text-sm font-mono font-extrabold text-slate-900" />
            </label>
            <label class="block">
              <span class="block text-[10px] font-bold text-slate-500 uppercase">Age (y, opt)</span>
              <input type="text" inputmode="decimal" step="0.01" min="0" max="18" value="${esc(state.ageYears)}" onchange="CRASH_CARD_MODULE.setAge(this.value)" onkeydown="if(event.key==='Enter')this.blur()" class="mt-0.5 w-20 rounded-xl border border-slate-300 px-3 py-1.5 text-sm font-mono font-bold text-slate-900" />
            </label>
          </div>
          `}
        </div>

        ${(() => {
          const wtNum = Number(state.weightKg);
          const ageNum = state.ageYears === '' ? null : Number(state.ageYears);
          const isNeoGuard = (ageNum !== null && ageNum <= 0.08) || (ageNum === null && Number.isFinite(wtNum) && wtNum > 0 && wtNum <= 3.5);
          if (!isNeoGuard) return '';
          return `
            <div class="p-4 rounded-2xl bg-rose-600 text-white shadow-sm border border-rose-700 space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="text-sm font-extrabold">⛔ NEONATAL ARREST GUARDRAIL (&lt; 28 days / ≤ 3.5 kg)</div>
                <button type="button" onclick="if(window.NEONATAL_MODULE)NEONATAL_MODULE.setTab('resus'); if(window.HUB)HUB.navigate('neonatal-workbench');" class="px-3 py-1.5 rounded-xl bg-white text-rose-800 hover:bg-rose-50 text-xs font-extrabold shadow-sm min-h-[44px]">Open SA Neonatal Resus &amp; Lines →</button>
              </div>
              <div class="text-xs opacity-95 leading-relaxed">
                Do <strong>NOT</strong> use paediatric 4-minute APLS cycles or routine 4 J/kg defibrillation in a newborn. Follow the <strong>SA Neonatal Resuscitation Manual (SAPA/RCSA)</strong>: <strong>3:1 CPR</strong> (90:30/min, two-thumb encircling) if HR &lt; 60 after 30 s effective PPV (Neopuff PIP 20–25 / PEEP 5), <strong>Adrenaline 1:10 000</strong> 0.1–0.3 mL/kg IV/UVC q3–5 min (1 mL/kg ETT bridge).
              </div>
            </div>
          `;
        })()}

        ${c.valid && c.airwayAgeWarning ? `
          <div class="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs font-bold text-amber-950">
            ⚠ ${esc(c.airwayAgeWarning)}
          </div>
        ` : ''}

        <!-- Tabs -->
        <div class="flex flex-wrap gap-1.5 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
          ${tabs.map(t => `
            <button type="button" onclick="CRASH_CARD_MODULE.setTab('${t.id}')" class="px-3 py-2 rounded-xl text-xs font-extrabold transition ${state.activeTab === t.id ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'}">${esc(t.label)}</button>
          `).join('')}
        </div>

        ${tabBody}
      </div>
    `;
  }

  window.CRASH_CARD_MODULE = {
    renderView,
    calcCrashValues,
    calcInfusionRecipe,
    startTimer,
    pauseTimer,
    resetTimer,
    logShock,
    logAdrenaline,
    setTab(t) { state.activeTab = t; rerender(); },
    setWeight(w, opts) { state.weightKg = String(w || ''); if (!opts || !opts.silent) rerender(); },
    setAge(a, opts) { state.ageYears = String(a || ''); if (!opts || !opts.silent) rerender(); },
    setAgeFromUnlock(val, unit) {
      const n = window.HUB_CALC ? window.HUB_CALC.safeNum(val) : parseFloat(String(val || '').replace(',', '.'));
      if (!isFinite(n) || n < 0) return;
      state.ageYears = String(unit === 'mo' ? +(n / 12).toFixed(2) : n);
    },
    resetFromPatient() { state.weightKg = ''; state.ageYears = ''; }
  };
})();
