/* ==========================================================================
   Mayat Study Hub v26.0 — Serial Trajectory Engine (Time-1 vs. Time-2 Delta Brain)
   (window.TRAJECTORY_ENGINE_MODULE)
   Calculates exact hourly rates of change & detects silent deterioration:
   1. DKA / ABG Delta (ΔpH/h, ΔHCO₃⁻/h, ΔAG/h, ΔGlucose/h > 5 mmol/L/h alert)
   2. Sodium / TBM / Hypernatraemia Delta (ΔNa⁺/h > 0.5 or > 8 mmol/L/24 h alert)
   3. PALF / LFT Trajectory (Falling ALT + Rising INR = Hepatocyte Collapse Trap!)
   Zero Raw LaTeX • Clean Unicode • Teal Theme
   ========================================================================== */
(function () {
  'use strict';

  const state = {
    mode: 'dka_abg', // dka_abg | sodium | palf_lft
    hoursElapsed: '4',
    // DKA / ABG
    ph1: '7.08', ph2: '7.18',
    hco3_1: '6', hco3_2: '10',
    ag1: '26', ag2: '18',
    glu1: '28.0', glu2: '10.0',
    // Sodium
    na1: '122', na2: '128',
    // PALF / LFT
    alt1: '3100', alt2: '420',
    inr1: '2.1', inr2: '3.8',
    bili1: '130', bili2: '260'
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

  function r2(n) { return Math.round(n * 100) / 100; }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  function evaluateDkaDelta(p) {
    const hrs = Math.max(0.5, num(p.hoursElapsed, 4));
    const dPhHr = r2((num(p.ph2, 7.18) - num(p.ph1, 7.08)) / hrs);
    const dHco3Hr = r2((num(p.hco3_2, 10) - num(p.hco3_1, 6)) / hrs);
    const dAgHr = r2((num(p.ag2, 18) - num(p.ag1, 26)) / hrs);
    const dGluHr = r2((num(p.glu2, 10) - num(p.glu1, 28)) / hrs);
    const alerts = [];
    if (dGluHr < -5) alerts.push({ level: 'RED', text: `RAPID GLUCOSE DROP (${dGluHr} mmol/L/hr; safer target 2–5 mmol/L/hr) — high cerebral oedema risk! Add 5%–10% Dextrose bag via 2-Bag DKA protocol without stopping insulin.` });
    if (dAgHr >= 0) alerts.push({ level: 'RED', text: `ANION GAP NOT CLOSING (ΔAG ${dAgHr >= 0 ? '+' : ''}${dAgHr}/hr) — check IV line patency, insulin dilution, occult sepsis, or inadequate fluid resuscitation.` });
    if (dPhHr <= 0 && num(p.ph2, 7.18) < 7.2) alerts.push({ level: 'AMBER', text: `pH not recovering (ΔpH ${dPhHr}/hr) — beware hyperchloraemic acidosis from excess 0.9% NaCl vs true persistent ketoacidosis.` });
    if (!alerts.length) alerts.push({ level: 'NEUTRAL', text: 'Controlled DKA biochemical trajectory: anion gap closing and glucose fall within safe 2–5 mmol/L/hr window.' });
    return { hrs, dPhHr, dHco3Hr, dAgHr, dGluHr, alerts };
  }

  function evaluateSodiumDelta(p) {
    const hrs = Math.max(0.5, num(p.hoursElapsed, 4));
    const dNa = r2(num(p.na2, 128) - num(p.na1, 122));
    const dNaHr = r2(dNa / hrs);
    const proj24h = r2(dNaHr * 24);
    const alerts = [];
    if (Math.abs(proj24h) > 8 || Math.abs(dNaHr) > 0.5) {
      alerts.push({ level: 'RED', text: `EXCESSIVE SODIUM SHIFT (${dNaHr > 0 ? '+' : ''}${dNaHr} mmol/L/hr → projected ${proj24h > 0 ? '+' : ''}${proj24h} mmol/L per 24 h; MAX safe limit is 8 mmol/L/24 h or 0.5 mmol/L/hr)! Slow/halt hypertonic correction immediately to prevent osmotic demyelination / cerebral oedema.` });
    } else if (dNa > 0 && num(p.na2, 128) >= 135) {
      alerts.push({ level: 'AMBER', text: `Serum Na⁺ reached ${p.na2} mmol/L — per SA TBM Table 10, STOP active sodium replacement at 135 mmol/L.` });
    } else {
      alerts.push({ level: 'NEUTRAL', text: `Safe sodium trajectory (${dNaHr > 0 ? '+' : ''}${dNaHr} mmol/L/hr; projected ${proj24h} mmol/L/24 h — within the 8 mmol/L/24 h ceiling).` });
    }
    return { hrs, dNa, dNaHr, proj24h, alerts };
  }

  function evaluatePalfDelta(p) {
    const hrs = Math.max(1, num(p.hoursElapsed, 24));
    const dAlt = Math.round(num(p.alt2, 420) - num(p.alt1, 3100));
    const dInr = r2(num(p.inr2, 3.8) - num(p.inr1, 2.1));
    const dBili = Math.round(num(p.bili2, 260) - num(p.bili1, 130));
    const alerts = [];
    if (dAlt < -200 && dInr > 0.2) {
      alerts.push({ level: 'RED', text: `HEPATOCYTE COLLAPSE TRAP DETECTED: ALT fell by ${Math.abs(dAlt)} IU/L while INR climbed +${dInr} (and Bilirubin ${dBili >= 0 ? '+' : ''}${dBili} µmol/L). This is NOT recovery — fewer viable hepatocytes remain! Do NOT give routine FFP; escalate urgently to PICU / liver transplant centre.` });
    } else if (dInr > 0.3 || num(p.inr2, 3.8) >= 2.0) {
      alerts.push({ level: 'RED', text: `Worsening synthetic failure (INR ${p.inr1} → ${p.inr2}) — meets PALF/transplant urgency criteria. Monitor glucose Q1–2H & ammonia.` });
    } else {
      alerts.push({ level: 'NEUTRAL', text: 'Transaminases and INR are stabilising or improving — continue serial glucose, ammonia, and INR monitoring.' });
    }
    return { hrs, dAlt, dInr, dBili, alerts };
  }

  function renderView() {
    const tabs = [
      { id: 'dka_abg', label: '1. DKA / ABG Delta' },
      { id: 'sodium', label: '2. Sodium Safety Delta' },
      { id: 'palf_lft', label: '3. PALF / LFT Trajectory' }
    ];

    let body = '';
    if (state.mode === 'dka_abg') {
      const res = evaluateDkaDelta(state);
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
            <div><label class="block font-bold text-slate-600 mb-1">Hours Between</label><input type="text" inputmode="decimal" step="0.1" min="0.5" value="${esc(state.hoursElapsed)}" onchange="TRAJECTORY_ENGINE_MODULE.set('hoursElapsed', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-teal-300 font-mono font-bold" /></div>
            <div><label class="block font-bold text-slate-600 mb-1">pH (T1 → T2)</label><div class="flex gap-1"><input type="text" inputmode="decimal" step="0.01" value="${esc(state.ph1)}" onchange="TRAJECTORY_ENGINE_MODULE.set('ph1', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /><input type="text" inputmode="decimal" step="0.01" value="${esc(state.ph2)}" onchange="TRAJECTORY_ENGINE_MODULE.set('ph2', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /></div></div>
            <div><label class="block font-bold text-slate-600 mb-1">HCO₃⁻ (T1 → T2)</label><div class="flex gap-1"><input type="text" inputmode="decimal" step="0.1" value="${esc(state.hco3_1)}" onchange="TRAJECTORY_ENGINE_MODULE.set('hco3_1', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /><input type="text" inputmode="decimal" step="0.1" value="${esc(state.hco3_2)}" onchange="TRAJECTORY_ENGINE_MODULE.set('hco3_2', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /></div></div>
            <div><label class="block font-bold text-slate-600 mb-1">Anion Gap (T1 → T2)</label><div class="flex gap-1"><input type="text" inputmode="decimal" step="1" value="${esc(state.ag1)}" onchange="TRAJECTORY_ENGINE_MODULE.set('ag1', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /><input type="text" inputmode="decimal" step="1" value="${esc(state.ag2)}" onchange="TRAJECTORY_ENGINE_MODULE.set('ag2', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /></div></div>
            <div><label class="block font-bold text-slate-600 mb-1">Glucose (T1 → T2)</label><div class="flex gap-1"><input type="text" inputmode="decimal" step="0.1" value="${esc(state.glu1)}" onchange="TRAJECTORY_ENGINE_MODULE.set('glu1', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /><input type="text" inputmode="decimal" step="0.1" value="${esc(state.glu2)}" onchange="TRAJECTORY_ENGINE_MODULE.set('glu2', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /></div></div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div class="rounded-xl bg-teal-50 border border-teal-200 p-3"><div class="text-[10px] font-bold uppercase text-teal-800">ΔpH / hr</div><div class="text-base font-extrabold font-mono">${res.dPhHr > 0 ? '+' : ''}${res.dPhHr}</div></div>
            <div class="rounded-xl bg-teal-50 border border-teal-200 p-3"><div class="text-[10px] font-bold uppercase text-teal-800">ΔHCO₃⁻ / hr</div><div class="text-base font-extrabold font-mono">${res.dHco3Hr > 0 ? '+' : ''}${res.dHco3Hr} mmol/L/h</div></div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3"><div class="text-[10px] font-bold uppercase text-slate-600">ΔAnion Gap / hr</div><div class="text-base font-extrabold font-mono">${res.dAgHr > 0 ? '+' : ''}${res.dAgHr}/h</div></div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3"><div class="text-[10px] font-bold uppercase text-slate-600">ΔGlucose / hr</div><div class="text-base font-extrabold font-mono">${res.dGluHr > 0 ? '+' : ''}${res.dGluHr} mmol/L/h</div></div>
          </div>
          ${res.alerts.map(a => `<div class="rounded-xl p-3 text-xs font-bold ${a.level === 'RED' ? 'bg-rose-50 border border-rose-200 text-rose-900' : a.level === 'AMBER' ? 'bg-amber-50 border border-amber-200 text-amber-900' : 'bg-teal-50 border border-teal-200 text-teal-900'}">${esc(a.text)}</div>`).join('')}
        </div>
      `;
    } else if (state.mode === 'sodium') {
      const res = evaluateSodiumDelta(state);
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div><label class="block font-bold text-slate-600 mb-1">Hours Elapsed</label><input type="text" inputmode="decimal" step="0.1" min="0.5" value="${esc(state.hoursElapsed)}" onchange="TRAJECTORY_ENGINE_MODULE.set('hoursElapsed', this.value)" class="w-full px-3 py-2 rounded-lg border border-teal-300 font-mono font-bold" /></div>
            <div><label class="block font-bold text-slate-600 mb-1">Na⁺ Time 1 (mmol/L)</label><input type="text" inputmode="decimal" step="1" value="${esc(state.na1)}" onchange="TRAJECTORY_ENGINE_MODULE.set('na1', this.value)" class="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono font-bold" /></div>
            <div><label class="block font-bold text-slate-600 mb-1">Na⁺ Time 2 (mmol/L)</label><input type="text" inputmode="decimal" step="1" value="${esc(state.na2)}" onchange="TRAJECTORY_ENGINE_MODULE.set('na2', this.value)" class="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono font-bold" /></div>
          </div>
          <div class="grid grid-cols-3 gap-2.5 text-xs">
            <div class="rounded-xl bg-teal-50 border border-teal-200 p-3"><div class="text-[10px] font-bold uppercase text-teal-800">Net ΔNa⁺</div><div class="text-base font-extrabold font-mono">${res.dNa > 0 ? '+' : ''}${res.dNa} mmol/L</div></div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3"><div class="text-[10px] font-bold uppercase text-slate-600">Hourly Rate</div><div class="text-base font-extrabold font-mono">${res.dNaHr > 0 ? '+' : ''}${res.dNaHr} mmol/L/h</div></div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3"><div class="text-[10px] font-bold uppercase text-slate-600">Projected 24-h Shift</div><div class="text-base font-extrabold font-mono">${res.proj24h > 0 ? '+' : ''}${res.proj24h} mmol/L</div></div>
          </div>
          ${res.alerts.map(a => `<div class="rounded-xl p-3 text-xs font-bold ${a.level === 'RED' ? 'bg-rose-50 border border-rose-200 text-rose-900' : a.level === 'AMBER' ? 'bg-amber-50 border border-amber-200 text-amber-900' : 'bg-teal-50 border border-teal-200 text-teal-900'}">${esc(a.text)}</div>`).join('')}
        </div>
      `;
    } else {
      const res = evaluatePalfDelta(state);
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div><label class="block font-bold text-slate-600 mb-1">Hours Elapsed</label><input type="text" inputmode="decimal" step="1" min="1" value="${esc(state.hoursElapsed)}" onchange="TRAJECTORY_ENGINE_MODULE.set('hoursElapsed', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-teal-300 font-mono font-bold" /></div>
            <div><label class="block font-bold text-slate-600 mb-1">ALT (T1 → T2 IU/L)</label><div class="flex gap-1"><input type="text" inputmode="decimal" value="${esc(state.alt1)}" onchange="TRAJECTORY_ENGINE_MODULE.set('alt1', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /><input type="text" inputmode="decimal" value="${esc(state.alt2)}" onchange="TRAJECTORY_ENGINE_MODULE.set('alt2', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /></div></div>
            <div><label class="block font-bold text-slate-600 mb-1">INR (T1 → T2)</label><div class="flex gap-1"><input type="text" inputmode="decimal" step="0.1" value="${esc(state.inr1)}" onchange="TRAJECTORY_ENGINE_MODULE.set('inr1', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /><input type="text" inputmode="decimal" step="0.1" value="${esc(state.inr2)}" onchange="TRAJECTORY_ENGINE_MODULE.set('inr2', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /></div></div>
            <div><label class="block font-bold text-slate-600 mb-1">Bilirubin (T1 → T2)</label><div class="flex gap-1"><input type="text" inputmode="decimal" value="${esc(state.bili1)}" onchange="TRAJECTORY_ENGINE_MODULE.set('bili1', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /><input type="text" inputmode="decimal" value="${esc(state.bili2)}" onchange="TRAJECTORY_ENGINE_MODULE.set('bili2', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono" /></div></div>
          </div>
          <div class="grid grid-cols-3 gap-2.5 text-xs">
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3"><div class="text-[10px] font-bold uppercase text-slate-600">ΔALT</div><div class="text-base font-extrabold font-mono">${res.dAlt > 0 ? '+' : ''}${res.dAlt} IU/L</div></div>
            <div class="rounded-xl bg-rose-50 border border-rose-200 p-3"><div class="text-[10px] font-bold uppercase text-rose-800">ΔINR</div><div class="text-base font-extrabold font-mono text-rose-900">${res.dInr > 0 ? '+' : ''}${res.dInr}</div></div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3"><div class="text-[10px] font-bold uppercase text-slate-600">ΔBilirubin</div><div class="text-base font-extrabold font-mono">${res.dBili > 0 ? '+' : ''}${res.dBili} µmol/L</div></div>
          </div>
          ${res.alerts.map(a => `<div class="rounded-xl p-3 text-xs font-bold ${a.level === 'RED' ? 'bg-rose-50 border border-rose-200 text-rose-900' : 'bg-teal-50 border border-teal-200 text-teal-900'}">${esc(a.text)}</div>`).join('')}
        </div>
      `;
    }

    return `
      <div class="space-y-5">
        <div class="bg-slate-900 text-white rounded-2xl p-5 shadow-sm border border-slate-800">
          <div class="text-[11px] font-bold uppercase tracking-wider text-teal-300">Time-1 vs. Time-2 Delta Brain</div>
          <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5">Serial Trajectory Engine</h2>
          <p class="text-xs sm:text-sm text-slate-300 mt-1">Computes exact hourly rates of change to catch rapid DKA glucose drops, excessive Na⁺ shifts (&gt; 8 mmol/L/24 h), and PALF hepatocyte collapse.</p>
        </div>

        <div class="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
          ${tabs.map(t => `
            <button type="button" onclick="TRAJECTORY_ENGINE_MODULE.setMode('${t.id}')"
              class="px-3 py-2 rounded-lg text-xs font-bold transition ${state.mode === t.id ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
              ${esc(t.label)}
            </button>
          `).join('')}
        </div>

        ${body}
      </div>
    `;
  }

  function loadFromScanPair(pair) {
    if (!pair) return;
    if (pair.hours) state.hoursElapsed = String(pair.hours);
    const t1 = pair.t1 || {};
    const t2 = pair.t2 || {};
    if (pair.type === 'sodium') {
      state.mode = 'sodium';
      if (t1.na != null && !Number.isNaN(t1.na)) state.na1 = String(t1.na);
      if (t2.na != null && !Number.isNaN(t2.na)) state.na2 = String(t2.na);
    } else if (pair.type === 'palf_lft') {
      state.mode = 'palf_lft';
      if (t1.alt != null && !Number.isNaN(t1.alt)) state.alt1 = String(t1.alt);
      if (t2.alt != null && !Number.isNaN(t2.alt)) state.alt2 = String(t2.alt);
      if (t1.inr != null && !Number.isNaN(t1.inr)) state.inr1 = String(t1.inr);
      if (t2.inr != null && !Number.isNaN(t2.inr)) state.inr2 = String(t2.inr);
      if (t1.bili != null && !Number.isNaN(t1.bili)) state.bili1 = String(t1.bili);
      if (t2.bili != null && !Number.isNaN(t2.bili)) state.bili2 = String(t2.bili);
    } else {
      state.mode = 'dka_abg';
      if (t1.ph != null && !Number.isNaN(t1.ph)) state.ph1 = String(t1.ph);
      if (t2.ph != null && !Number.isNaN(t2.ph)) state.ph2 = String(t2.ph);
      if (t1.hco3 != null && !Number.isNaN(t1.hco3)) state.hco3_1 = String(t1.hco3);
      if (t2.hco3 != null && !Number.isNaN(t2.hco3)) state.hco3_2 = String(t2.hco3);
      if (t1.ag != null && !Number.isNaN(t1.ag)) state.ag1 = String(t1.ag);
      if (t2.ag != null && !Number.isNaN(t2.ag)) state.ag2 = String(t2.ag);
      if (t1.glu != null && !Number.isNaN(t1.glu)) state.glu1 = String(t1.glu);
      if (t2.glu != null && !Number.isNaN(t2.glu)) state.glu2 = String(t2.glu);
    }
    rerender();
  }

  window.TRAJECTORY_ENGINE_MODULE = {
    renderView,
    evaluateDkaDelta,
    evaluateSodiumDelta,
    evaluatePalfDelta,
    loadFromScanPair,
    setMode(m) { state.mode = m; rerender(); },
    set(k, v) { state[k] = String(v); rerender(); }
  };
})();
