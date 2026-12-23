/* ==========================================================================
   Mayat Study Hub v24.0 — SA Empiric Sepsis & Antimicrobial Stewardship
   Workbench (window.ABX_STEWARDSHIP_MODULE)
   Grounded in SA Paediatric STG Ch. 2 (SAM), Ch. 8, Ch. 13, Ch. 19 & Ch. 23.
   Zero Raw LaTeX • Clean Unicode
   ========================================================================== */
(function () {
  'use strict';

  const state = {
    scenarioId: 'neo_early',
    weightKg: '',
    checks: {}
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

  function r1(n) { return Math.round(n * 10) / 10; }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  function calcScenarioDoses(scenarioId, weightKg) {
    const data = window.HUB_CRASH_TOX_ABX;
    const list = (data && data.abxScenarios) || [];
    const sc = list.find(s => s.id === scenarioId) || list[0];
    if (!sc) return null;
    const w = reqWt(weightKg);
    if (!w.valid) {
      return {
        valid: false,
        error: w.error,
        id: sc.id,
        title: sc.title,
        organisms: sc.organisms,
        weightKg: null,
        doses: [],
        escalation: sc.escalation,
        stewardship: sc.stewardship,
        source: sc.source
      };
    }
    const wt = w.weightKg;
    return {
      valid: true,
      id: sc.id,
      title: sc.title,
      organisms: sc.organisms,
      weightKg: r1(wt),
      doses: sc.firstLine.map(d => ({
        drug: d.drug,
        doseMgKg: d.doseMgKg,
        calcMg: r1(wt * d.doseMgKg),
        freq: d.freq,
        note: d.note
      })),
      escalation: sc.escalation,
      stewardship: sc.stewardship,
      source: sc.source
    };
  }

  function renderView() {
    const data = window.HUB_CRASH_TOX_ABX;
    if (!data) return '<div class="p-6 text-sm text-slate-600">Loading Empiric Sepsis Guide…</div>';

    const sc = calcScenarioDoses(state.scenarioId, state.weightKg);

    return `
      <div class="max-w-5xl mx-auto space-y-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-teal-700">SA Paediatric STG Antimicrobial Stewardship</div>
            <h2 class="text-xl font-extrabold text-slate-900">Empiric Sepsis, Meningitis &amp; HAI Selector</h2>
          </div>
          <label class="block">
            <span class="block text-[10px] font-bold text-slate-500 uppercase">Weight (kg)</span>
            <input type="text" inputmode="decimal" step="0.1" min="0.5" max="120" value="${esc(state.weightKg)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="ABX_STEWARDSHIP_MODULE.setWeight(this.value)" class="mt-0.5 w-28 rounded-xl border border-slate-300 px-3 py-1.5 text-sm font-mono font-extrabold text-slate-900" />
          </label>
        </div>

        <!-- Scenario Selector -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          ${data.abxScenarios.map(item => `
            <button type="button" onclick="ABX_STEWARDSHIP_MODULE.setScenario('${item.id}')" class="text-left p-3 rounded-xl border text-xs font-bold transition ${state.scenarioId === item.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'}">
              ${esc(item.title)}
            </button>
          `).join('')}
        </div>

        ${sc && !sc.valid ? `${(window.HUB_CALC && window.HUB_CALC.renderInlineWeightUnlock) ? window.HUB_CALC.renderInlineWeightUnlock({ id: "ABX_STEWARDSHIP_MODULE_unlock", title: "Enter Weight to Unlock Empiric Sepsis Doses", error: sc.error, value: state.weightKg, onSubmit: "ABX_STEWARDSHIP_MODULE.setWeight(this.value)" }) : esc(sc.error)}` : (sc ? `
          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <div>
                <h3 class="text-base font-extrabold text-slate-900">${esc(sc.title)}</h3>
                <p class="text-xs text-slate-500"><strong>Likely pathogens:</strong> ${esc(sc.organisms)}</p>
              </div>
              <div class="flex flex-wrap gap-1.5"><button type="button" onclick="ABX_STEWARDSHIP_MODULE.copyWardOrder()" class="px-3 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Copy Ward Order</button><button type="button" onclick="HUB.navigate('dosing-calculator')" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold">Full Formulary →</button></div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${sc.doses.map(d => `
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div class="flex items-baseline justify-between gap-2">
                    <span class="text-sm font-extrabold text-slate-900">${esc(d.drug)}</span>
                    <span class="text-base font-mono font-extrabold text-teal-800">${d.calcMg} mg</span>
                  </div>
                  <div class="text-xs font-semibold text-slate-700">${d.doseMgKg} mg/kg • ${esc(d.freq)}</div>
                  <div class="text-[11px] text-slate-600">${esc(d.note)}</div>
                </div>
              `).join('')}
            </div>

            <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
              <strong>Escalation / Resistant Cover:</strong> ${esc(sc.escalation)}
            </div>

            <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950">
              <strong>48–72 Hour Stewardship Action:</strong> ${esc(sc.stewardship)}
            </div>

            ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox('abx-work-' + sc.id, [
              `Weight: ${sc.weightKg} kg (HUB_CALC bounds 0.4–130 kg)`,
              ...sc.doses.map(d => `${d.drug}: ${d.doseMgKg} mg/kg × ${sc.weightKg} kg = ${d.calcMg} mg (${d.freq})`)
            ]) : ''}
            ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge((sc.source ? sc.source + " • " : "") + "SA STG/EML Jul 2026 • NICD • WHO") : `<div class="text-[11px] text-slate-500">Source: ${esc(sc.source)}</div>`}
          </div>
        ` : '')}

        <!-- Stewardship Checklist -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
          <div class="text-xs font-extrabold text-slate-900 uppercase">Bedside Antimicrobial Stewardship Guardrails</div>
          ${data.stewardshipChecklist.map((c, i) => `
            <label class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
              <input type="checkbox" ${state.checks[i] ? 'checked' : ''} onchange="ABX_STEWARDSHIP_MODULE.toggleCheck(${i})" class="mt-0.5 rounded border-slate-300 text-teal-700" />
              <span class="text-xs text-slate-700">${esc(c)}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `;
  }

  window.ABX_STEWARDSHIP_MODULE = {
    renderView,
    calcScenarioDoses,
    setScenario(id) { state.scenarioId = id; rerender(); },
    setWeight(w, opts) { state.weightKg = String(w || ''); if (!opts || !opts.silent) rerender(); },
    copyWardOrder() {
      const sc = calcScenarioDoses(state.scenarioId, state.weightKg);
      if (!sc || !sc.valid) return '';
      const txt = `${sc.title} (${sc.weightKg} kg):\n` + sc.doses.map(d => `- ${d.drug}: ${d.calcMg} mg (${d.doseMgKg} mg/kg) ${d.freq}`).join('\n');
      try { navigator.clipboard.writeText(txt); } catch (e) {}
      if (window.HUB && window.HUB.showToast) window.HUB.showToast('Empiric Abx ward order copied');
      return txt;
    },
    toggleCheck(i) { state.checks[i] = !state.checks[i]; rerender(); }
  };
})();
