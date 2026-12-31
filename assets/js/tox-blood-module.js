/* ==========================================================================
   Mayat Study Hub v24.0 — SA Paediatric Toxicology, Envenomation &
   Blood Products Transfusion Workbench (window.TOX_BLOOD_MODULE)
   Grounded in SA Paediatric STG Ch. 20 & Ch. 2 (SAM) / Ch. 19 (Neonatal).
   Zero Raw LaTeX • Clean Unicode • Session-Only Atropine Log
   ========================================================================== */
(function () {
  'use strict';

  const state = {
    activeTab: 'organophosphate', // organophosphate | paracetamol | paraffin | envenomation | blood
    weightKg: '',
    atropineDosesMg: [] // session-only log of doubled atropine doses
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function reqWt(v) {
    if (window.HUB_CALC && typeof window.HUB_CALC.requireWeight === 'function') {
      return window.HUB_CALC.requireWeight(v, 0.4, 130);
    }
    if (v === '' || v === null || v === undefined) return { valid: false, error: 'Enter a valid patient weight (0.4–130 kg) — no silent default assumed.' };
    const n = Number(String(v).replace(',', '.').trim());
    if (!Number.isFinite(n) || n < 0.4 || n > 130) return { valid: false, error: 'Enter a valid patient weight (0.4–130 kg) — no silent default assumed.' };
    return { valid: true, weightKg: n };
  }

  function r2(n) { return Math.round(n * 100) / 100; }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }


  /**
   * Paracetamol SA Paediatric STG Ch. 18 — 20-Hour 2-Bag IV NAC Calculator (Primary SA Protocol)
   * Bag 1: 200 mg/kg over 4 h diluted in 7 mL/kg 5% Dextrose (max 500 mL)
   * Bag 2: 100 mg/kg over 16 h diluted in 14 mL/kg 5% Dextrose (max 1,000 mL)
   * Total: 300 mg/kg over 20 h (max calculation weight 110 kg)
   */
  function calcNac2BagSA(weightKg) {
    const w = reqWt(weightKg);
    if (!w.valid) return { valid: false, error: w.error };
    const wt = Math.min(110, w.weightKg);
    const bag1Mg = Math.round(wt * 200);
    const bag2Mg = Math.round(wt * 100);
    const bag1DiluentMl = Math.min(500, Math.round(wt * 7));
    const bag2DiluentMl = Math.min(1000, Math.round(wt * 14));
    return {
      valid: true,
      weightKg: r2(wt),
      bag1Mg,
      bag2Mg,
      totalMg: bag1Mg + bag2Mg,
      bag1DiluentMl,
      bag2DiluentMl,
      bag1RateMlHr: Math.round((bag1DiluentMl / 4) * 10) / 10,
      bag2RateMlHr: Math.round((bag2DiluentMl / 16) * 10) / 10
    };
  }

  /**
   * Paracetamol Legacy 3-Bag IV N-Acetylcysteine (NAC) Calculator
   * Bag 1: 150 mg/kg over 1 h
   * Bag 2: 50 mg/kg over 4 h
   * Bag 3: 100 mg/kg over 16 h
   * (Max calculation weight 110 kg per standard NAC ceiling)
   */
  function calcNac3Bag(weightKg) {
    const w = reqWt(weightKg);
    if (!w.valid) return { valid: false, error: w.error };
    const wt = Math.min(110, w.weightKg);
    const bag1Mg = Math.round(wt * 150);
    const bag2Mg = Math.round(wt * 50);
    const bag3Mg = Math.round(wt * 100);
    // SA paediatric diluent guidance (5% Dextrose or 0.9% NaCl) to prevent hyponatraemia in small children
    const fluidNote = wt < 20
      ? 'Small child (< 20 kg): Dilute in 3 mL/kg (Bag 1), 7 mL/kg (Bag 2), 14 mL/kg (Bag 3) of 5% Dextrose or 0.9% NaCl to prevent fluid overload/hyponatraemia.'
      : wt <= 40
        ? 'Child (20–40 kg): Dilute in 100 mL (Bag 1), 250 mL (Bag 2), 500 mL (Bag 3) of 5% Dextrose or 0.9% NaCl.'
        : 'Adolescent (> 40 kg): Dilute in 200 mL (Bag 1), 500 mL (Bag 2), 1,000 mL (Bag 3) of 5% Dextrose or 0.9% NaCl.';
    return {
      weightKg: r2(wt),
      bag1Mg,
      bag2Mg,
      bag3Mg,
      totalMg: bag1Mg + bag2Mg + bag3Mg,
      fluidNote
    };
  }

  /**
   * Organophosphate Atropine Doubling Step Calculator
   */
  function calcAtropineStart(weightKg) {
    const w = reqWt(weightKg);
    if (!w.valid) return { valid: true, valid: false, error: w.error, startMg: null };
    const wt = w.weightKg;
    const startMg = Math.min(2, Math.max(0.1, r2(wt * 0.05)));
    return { weightKg: r2(wt), startMg };
  }

  /**
   * Blood Product Volume Calculator
   */
  function calcBloodProducts(weightKg) {
    const w = reqWt(weightKg);
    if (!w.valid) return [];
    const wt = w.weightKg;
    const data = window.HUB_CRASH_TOX_ABX;
    const list = (data && data.bloodProducts) || [];
    return list.map(bp => ({
      id: bp.id,
      name: bp.name,
      minMl: Math.round(wt * bp.minMlKg),
      maxMl: Math.round(wt * bp.maxMlKg),
      rangeLabel: bp.minMlKg === bp.maxMlKg
        ? `${Math.round(wt * bp.minMlKg)} mL (${bp.minMlKg} mL/kg)`
        : `${Math.round(wt * bp.minMlKg)}–${Math.round(wt * bp.maxMlKg)} mL (${bp.minMlKg}–${bp.maxMlKg} mL/kg)`,
      rate: bp.rate,
      notes: bp.notes
    }));
  }

  function giveNextAtropine() {
    const atrChk = calcAtropineStart(state.weightKg);
    if (!atrChk.valid) return;
    const base = atrChk.startMg;
    const next = state.atropineDosesMg.length === 0
      ? base
      : r2(state.atropineDosesMg[state.atropineDosesMg.length - 1] * 2);
    state.atropineDosesMg.push(next);
    rerender();
  }

  function resetAtropine() {
    state.atropineDosesMg = [];
    rerender();
  }

  function renderView() {
    const data = window.HUB_CRASH_TOX_ABX;
    if (!data) return '<div class="p-6 text-sm text-slate-600">Loading Toxicology &amp; Blood Products…</div>';

    const tox = data.toxicology;
    const wt = state.weightKg;
    const tabs = [
      { id: 'organophosphate', label: '1. Organophosphate' },
      { id: 'paracetamol', label: '2. Paracetamol (NAC)' },
      { id: 'paraffin', label: '3. Paraffin & Caustics' },
      { id: 'envenomation', label: '4. SA Snake & Scorpion' },
      { id: 'blood', label: '5. Blood Products' }
    ];

    let body = '';
    const wtChk = reqWt(wt);
    if (!wtChk.valid && ['organophosphate', 'paracetamol', 'blood'].includes(state.activeTab)) {
      body = `${(window.HUB_CALC && window.HUB_CALC.renderInlineWeightUnlock) ? window.HUB_CALC.renderInlineWeightUnlock({ id: "TOX_BLOOD_MODULE_unlock", title: "Enter Weight to Unlock Toxicology & Blood Doses", error: wtChk.error, value: state.weightKg, onSubmit: "TOX_BLOOD_MODULE.setWeight(this.value)" }) : esc(wtChk.error)}`;
    } else if (state.activeTab === 'organophosphate') {
      const atr = calcAtropineStart(wt);
      const totalGiven = r2(state.atropineDosesMg.reduce((a, b) => a + b, 0));
      const nextDose = state.atropineDosesMg.length === 0
        ? atr.startMg
        : r2(state.atropineDosesMg[state.atropineDosesMg.length - 1] * 2);
      const maintMin = r2(totalGiven * 0.1);
      const maintMax = r2(totalGiven * 0.2);

      body = `
        <div class="space-y-4">
          <div class="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Interactive Atropine Doubling Tracker (${atr.weightKg} kg)</div>
                <div class="text-lg font-extrabold">Next Bolus (Every 5 Min Until Lungs Dry): <span class="text-teal-300 font-mono">${nextDose} mg IV</span></div>
              </div>
              <div class="flex gap-2">
                <button type="button" onclick="TOX_BLOOD_MODULE.giveNextAtropine()" class="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-extrabold">+ Log ${nextDose} mg Given</button>
                <button type="button" onclick="TOX_BLOOD_MODULE.resetAtropine()" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold">Reset</button>
              </div>
            </div>
            <div class="text-xs text-slate-300">
              Doses logged: <strong class="text-white">${state.atropineDosesMg.length}</strong> • Total loading dose: <strong class="text-white">${totalGiven} mg</strong>
              ${totalGiven > 0 ? ` • Maintenance infusion (10–20%/h once atropinised): <strong class="text-teal-300">${maintMin}–${maintMax} mg/h</strong>` : ''}
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5">
            <h3 class="text-sm font-extrabold text-slate-900">${esc(tox.organophosphate.title)}</h3>
            <p class="text-xs text-slate-700"><strong>Recognition:</strong> ${esc(tox.organophosphate.recognition)}</p>
            <ul class="list-disc pl-5 space-y-1.5 text-xs text-slate-700">
              ${tox.organophosphate.protocol.map(p => `<li>${esc(p)}</li>`).join('')}
            </ul>
            ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox('tox-op-work', [
              `Start Atropine: 0.02–0.05 mg/kg × ${atr.weightKg} kg = ${atr.startMg} mg IV (double every 5 min until lungs dry)`,
              `Logged total: ${totalGiven} mg → Maintenance infusion (10–20%/h): ${maintMin}–${maintMax} mg/h`
            ]) : ''}
            ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge(tox.organophosphate.source + ' • SA STG/EML Jul 2026') : `<div class="text-[11px] text-slate-500 pt-1">Source: ${esc(tox.organophosphate.source)}</div>`}
          </div>
        </div>
      `;
    } else if (state.activeTab === 'paracetamol') {
      const nac2 = calcNac2BagSA(wt);
      const nac = calcNac3Bag(wt);
      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="text-[11px] font-extrabold uppercase text-teal-700">SA Paediatric STG Ch. 18 — Preferred 20-Hour 2-Bag IV NAC</div>
                <h3 class="text-sm font-extrabold text-slate-900">Paracetamol Overdose NAC Regimen (${nac2.weightKg} kg)</h3>
              </div>
              <button type="button" onclick="HUB.navigate('palf-guide')" class="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition">Acute Liver Failure Guide →</button>
            </div>
            <p class="text-xs text-slate-700">${esc(tox.paracetamol.threshold)}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="p-4 rounded-xl bg-teal-50/60 border-2 border-teal-200">
                <div class="text-[11px] font-extrabold text-teal-800 uppercase">Bag 1 — Loading Over 4 Hours</div>
                <div class="text-xl font-extrabold font-mono text-slate-900 mt-0.5">${nac2.bag1Mg.toLocaleString()} mg IV</div>
                <div class="text-xs text-slate-700 mt-1">200 mg/kg in <strong>${nac2.bag1DiluentMl} mL</strong> 5% Dextrose (7 mL/kg) → <strong>${nac2.bag1RateMlHr} mL/hr</strong></div>
              </div>
              <div class="p-4 rounded-xl bg-teal-50/60 border-2 border-teal-200">
                <div class="text-[11px] font-extrabold text-teal-800 uppercase">Bag 2 — Maintenance Over 16 Hours</div>
                <div class="text-xl font-extrabold font-mono text-slate-900 mt-0.5">${nac2.bag2Mg.toLocaleString()} mg IV</div>
                <div class="text-xs text-slate-700 mt-1">100 mg/kg in <strong>${nac2.bag2DiluentMl} mL</strong> 5% Dextrose (14 mL/kg) → <strong>${nac2.bag2RateMlHr} mL/hr</strong></div>
              </div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
              <div><strong>Total 20-Hour Dose:</strong> 300 mg/kg = <strong>${nac2.totalMg.toLocaleString()} mg</strong> (lower anaphylactoid reaction rate than legacy 3-bag).</div>
              <div><strong>18-Hour Check:</strong> Repeat ALT/AST, INR, and paracetamol level 2 h before Bag 2 ends; repeat Bag 2 (100 mg/kg over 16 h) if liver injury persists.</div>
            </div>
            <details class="rounded-xl border border-slate-200 p-3 text-xs text-slate-600">
              <summary class="font-bold text-slate-700 cursor-pointer">Legacy 3-Bag Reference (150 + 50 + 100 mg/kg over 21 h)</summary>
              <div class="mt-2">Bag 1: ${nac.bag1Mg.toLocaleString()} mg (1 h) • Bag 2: ${nac.bag2Mg.toLocaleString()} mg (4 h) • Bag 3: ${nac.bag3Mg.toLocaleString()} mg (16 h). ${esc(nac.fluidNote)}</div>
            </details>
            ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox('tox-nac-work', [
              `2-Bag SA STG NAC (${nac2.weightKg} kg, capped at 110 kg):`,
              `Bag 1 (4h): 200 mg/kg × ${nac2.weightKg} kg = ${nac2.bag1Mg} mg in ${nac2.bag1DiluentMl} mL D5W → ${nac2.bag1RateMlHr} mL/h`,
              `Bag 2 (16h): 100 mg/kg × ${nac2.weightKg} kg = ${nac2.bag2Mg} mg in ${nac2.bag2DiluentMl} mL D5W → ${nac2.bag2RateMlHr} mL/h`,
              `Total 20h NAC: ${nac2.totalMg} mg (300 mg/kg)`
            ]) : ''}
            ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA STG/EML Ch. 18 (Poisoning) • Sec 2.3.9 (Acute Liver Failure)') : '<div class="text-[11px] text-slate-500">Source: SA Paediatric Hospital Level STG Ch. 18</div>'}
          </div>
        </div>
      `;
    } else if (state.activeTab === 'paraffin') {
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-3">
          <h3 class="text-sm font-extrabold text-slate-900">${esc(tox.paraffinAndCaustics.title)}</h3>
          <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-900">
            CRITICAL SAFETY RULE: NEVER induce vomiting, NEVER perform gastric lavage, and NEVER give activated charcoal.
          </div>
          <ul class="list-disc pl-5 space-y-1.5 text-xs text-slate-700 leading-relaxed">
            ${tox.paraffinAndCaustics.rules.map(r => `<li>${esc(r)}</li>`).join('')}
          </ul>
          <div class="text-[11px] text-slate-500">Source: ${esc(tox.paraffinAndCaustics.source)}</div>
        </div>
      `;
    } else if (state.activeTab === 'envenomation') {
      body = `
        <div class="space-y-3">
          <div class="p-3.5 rounded-xl bg-slate-900 text-white text-xs font-bold flex flex-wrap items-center justify-between gap-2">
            <span>${esc(tox.envenomation.title)}</span>
            <span class="text-teal-300 font-mono">${esc(tox.envenomation.helpline)}</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${tox.envenomation.syndromes.map(s => `
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-1.5">
                <div class="text-xs font-extrabold text-slate-900">${esc(s.type)}</div>
                <p class="text-xs text-slate-600"><strong>Clinical signs:</strong> ${esc(s.signs)}</p>
                <p class="text-xs text-slate-800 font-medium"><strong>SA Management:</strong> ${esc(s.action)}</p>
              </div>
            `).join('')}
          </div>
          ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge(tox.envenomation.source + ' • SA STG/EML Jul 2026') : `<div class="text-[11px] text-slate-500">Source: ${esc(tox.envenomation.source)}</div>`}
        </div>
      `;
    } else {
      const products = calcBloodProducts(wt);
      body = `
        <div class="space-y-3">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${products.map(p => `
              <div class="bg-white rounded-2xl border ${p.id === 'prbc_sam' ? 'border-rose-300' : 'border-slate-200'} p-4 shadow-sm space-y-1.5">
                <div class="flex items-start justify-between gap-2">
                  <span class="text-sm font-extrabold text-slate-900">${esc(p.name)}</span>
                  <span class="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-900 text-xs font-extrabold font-mono shrink-0">${esc(p.rangeLabel)}</span>
                </div>
                <div class="text-xs text-teal-800 font-semibold">Rate: ${esc(p.rate)}</div>
                <p class="text-xs text-slate-600">${esc(p.notes)}</p>
              </div>
            `).join('')}
          </div>
          ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox('tox-blood-work', [
            `Weight: ${wt} kg (HUB_CALC bounds 0.4–130 kg)`,
            ...products.map(p => `${p.name}: ${p.rangeLabel} (${p.rate})`)
          ]) : ''}
          ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SANBS Clinical Guidelines • SA STG/EML Jul 2026 • WHO SAM') : ''}
        </div>
      `;
    }

    return `
      <div class="max-w-5xl mx-auto space-y-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-teal-700">SA Paediatric Bedside Workbench</div>
            <h2 class="text-xl font-extrabold text-slate-900">Toxicology, Envenomation &amp; Blood Products</h2>
          </div>
          <label class="block">
            <span class="block text-[10px] font-bold text-slate-500 uppercase">Weight (kg)</span>
            <input type="text" inputmode="decimal" step="0.1" min="0.5" max="120" value="${esc(state.weightKg)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="TOX_BLOOD_MODULE.setWeight(this.value)" class="mt-0.5 w-28 rounded-xl border border-slate-300 px-3 py-1.5 text-sm font-mono font-extrabold text-slate-900" />
          </label>
        </div>

        <div class="flex flex-wrap gap-1.5 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
          ${tabs.map(t => `
            <button type="button" onclick="TOX_BLOOD_MODULE.setTab('${t.id}')" class="px-3 py-2 rounded-xl text-xs font-extrabold transition ${state.activeTab === t.id ? 'bg-teal-600 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'}">${esc(t.label)}</button>
          `).join('')}
        </div>

        ${body}
      </div>
    `;
  }

  window.TOX_BLOOD_MODULE = {
    renderView,
    calcNac2BagSA,
    calcNac3Bag,
    calcAtropineStart,
    calcBloodProducts,
    giveNextAtropine,
    resetAtropine,
    setTab(t) { state.activeTab = t; rerender(); },
    setWeight(w, opts) { state.weightKg = String(w || ''); if (!opts || !opts.silent) rerender(); }
  };
})();
