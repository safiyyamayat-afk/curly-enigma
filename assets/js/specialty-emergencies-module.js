/* ==========================================================================
   Mayat Study Hub v25.1 — Haem-Onc, Endocrine & Acute Renal/HTN Emergencies
   (window.SPECIALTY_EMERGENCIES_MODULE)
   Includes live Mosteller BSA calculator, TLS Hyperhydration (3000 mL/m²/d),
   Adrenal Crisis Hydrocortisone, Critical Sample Hypoglycaemia Checklist,
   Nephrotic Prednisone (60 mg/m²/d), and Safe 8-Hour HTN BP Target Calculator.
   Zero Raw LaTeX • Clean Unicode • Teal Theme
   ========================================================================== */
(function () {
  'use strict';

  const state = {
    activeTab: 'haem-onc', // haem-onc | endocrine | renal-htn
    weightKg: '',
    heightCm: '',
    ageYears: '',
    currentSbp: '165',
    targetSbp: '110',
    checkedSamples: {}
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function num(v, fb) {
    if (window.HUB_CALC && typeof window.HUB_CALC.safeNum === 'function') {
      const n = window.HUB_CALC.safeNum(v, 0.0001);
      return n !== null ? n : fb;
    }
    const n = Number(String(v == null ? '' : v).replace(',', '.').trim());
    return Number.isFinite(n) && n > 0 ? n : fb;
  }
  function reqWt(v) {
    if (window.HUB_CALC && typeof window.HUB_CALC.requireWeight === 'function') {
      return window.HUB_CALC.requireWeight(v, 0.4, 130);
    }
    const n = Number(String(v == null ? '' : v).replace(',', '.').trim());
    if (!Number.isFinite(n) || n < 0.4 || n > 130) return { valid: false, error: 'Enter a valid patient weight (0.4–130 kg) — no silent default assumed.' };
    return { valid: true, weightKg: n };
  }

  function r1(n) { return Math.round(n * 10) / 10; }
  function r2(n) { return Math.round(n * 100) / 100; }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  /**
   * Mosteller BSA (m²) = sqrt((Height cm × Weight kg) / 3600)
   * + Deterministic SA Bedside Emergency Doses
   */
  function calcBsaAndDoses(weightKg, heightCm, ageYears) {
    const w = reqWt(weightKg);
    if (!w.valid) return { valid: false, error: w.error };
    const wt = w.weightKg;
    const ht = num(heightCm, 100);
    const age = Math.max(0, num(ageYears, 0));
    const bsa = r2(Math.sqrt((ht * wt) / 3600));

    // TLS Hyperhydration: 3,000 mL/m²/day
    const tlsDailyMl = Math.round(bsa * 3000);
    const tlsRateMlHr = r1(tlsDailyMl / 24);
    const allopurinolDayMg = Math.min(800, Math.round(wt * 10));
    const rasburicaseMg = r2(wt * 0.2);

    // Adrenal Crisis Hydrocortisone (age-banded SA STG)
    const hydroStatMg = age < 3 ? 25 : age <= 12 ? 50 : 100;
    const hydroDailyMinMg = Math.round(bsa * 50);
    const hydroDailyMaxMg = Math.round(bsa * 100);
    const caGluc10Ml = Math.min(20, r1(wt * 0.5));

    // Nephrotic Prednisone (60 mg/m²/d max 60 mg) & Albumin 20% (0.5-1 g/kg = 2.5-5 mL/kg)
    const nephPredDailyMg = Math.min(60, Math.round(bsa * 60));
    const nephPredAltMg = Math.min(40, Math.round(bsa * 40));
    const alb20MinMl = r1(wt * 2.5);
    const alb20MaxMl = r1(wt * 5);
    const furosemideMg = Math.min(40, r1(wt * 1));
    const agnInsensibleMl = Math.round(bsa * 400);

    return {
      weightKg: r1(wt),
      heightCm: r1(ht),
      ageYears: age,
      bsa,
      tlsDailyMl,
      tlsRateMlHr,
      allopurinolDayMg,
      rasburicaseMg,
      hydroStatMg,
      hydroDailyMinMg,
      hydroDailyMaxMg,
      caGluc10Ml,
      nephPredDailyMg,
      nephPredAltMg,
      alb20MinMl,
      alb20MaxMl,
      furosemideMg,
      agnInsensibleMl
    };
  }

  /**
   * Safe Hypertensive Emergency 8-Hour BP Floor
   * Max drop in first 8 hours = 25% of (Current SBP - Target 95th centile SBP)
   */
  function calcHtn8hTarget(currentSbp, targetSbp) {
    const cur = num(currentSbp, 165);
    const tgt = Math.min(cur - 5, num(targetSbp, 110));
    const excess = Math.max(0, cur - tgt);
    const maxDrop8h = Math.round(excess * 0.25);
    const floor8h = Math.round(cur - maxDrop8h);
    return { currentSbp: cur, targetSbp: tgt, excess, maxDrop8h, floor8h };
  }

  function renderCard(item) {
    const badgeCls = item.status === 'RED'
      ? 'bg-rose-100 text-rose-800 border-rose-200'
      : 'bg-amber-100 text-amber-900 border-amber-200';
    const borderLeft = item.status === 'RED' ? 'border-l-rose-600' : 'border-l-teal-600';
    return `
      <div class="bg-white rounded-2xl border border-slate-200 border-l-4 ${borderLeft} p-4 sm:p-5 shadow-sm space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm sm:text-base font-extrabold text-slate-900">${esc(item.name)}</h3>
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${badgeCls}">${esc(item.status)} • ${esc(item.badge)}</span>
        </div>
        <p class="text-xs text-slate-700 leading-relaxed"><strong>Recognition:</strong> ${esc(item.recognition)}</p>
        <ul class="list-disc pl-5 space-y-1.5 text-xs text-slate-800 leading-relaxed">
          ${item.immediateActions.map(a => `<li>${esc(a)}</li>`).join('')}
        </ul>
        <div class="text-[11px] text-slate-500 pt-1 border-t border-slate-100">Source: ${esc(item.source)}</div>
      </div>
    `;
  }

  function renderView() {
    const data = window.HUB_SPECIALTY_EMERGENCIES;
    if (!data) return '<div class="p-6 text-sm text-slate-600">Loading Specialty Emergencies…</div>';

    const calc = calcBsaAndDoses(state.weightKg, state.heightCm, state.ageYears);
    const tabs = [
      { id: 'haem-onc', label: '1. Haem-Onc Emergencies' },
      { id: 'endocrine', label: '2. Endocrine Emergencies' },
      { id: 'renal-htn', label: '3. Acute Renal & HTN' }
    ];

    let body = '';
    if (!calc.valid) {
      body = `${(window.HUB_CALC && window.HUB_CALC.renderInlineWeightUnlock) ? window.HUB_CALC.renderInlineWeightUnlock({ id: "SPECIALTY_EMERGENCIES_MODULE_unlock", title: "Enter Weight to Unlock BSA & Specialty Emergency Doses", error: calc.error, value: state.weightKg, onSubmit: "SPECIALTY_EMERGENCIES_MODULE.setField('weightKg', this.value)" }) : esc(calc.error)}`;
    } else if (state.activeTab === 'haem-onc') {
      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-teal-200 p-4 shadow-sm grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="rounded-xl bg-teal-50/70 border border-teal-200 p-3">
              <div class="text-[10px] font-bold uppercase text-teal-800">TLS Hyperhydration (3 L/m²/d)</div>
              <div class="text-lg font-extrabold font-mono text-slate-900">${calc.tlsRateMlHr} mL/hr</div>
              <div class="text-[11px] text-slate-600">${calc.tlsDailyMl.toLocaleString()} mL/24 h • K⁺-FREE</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div class="text-[10px] font-bold uppercase text-slate-600">Allopurinol (10 mg/kg/d)</div>
              <div class="text-lg font-extrabold font-mono text-slate-900">${calc.allopurinolDayMg} mg/d</div>
              <div class="text-[11px] text-slate-600">Divide Q8H PO (max 800 mg/d)</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div class="text-[10px] font-bold uppercase text-slate-600">Rasburicase (0.2 mg/kg)</div>
              <div class="text-lg font-extrabold font-mono text-slate-900">${calc.rasburicaseMg} mg IV</div>
              <div class="text-[11px] text-slate-600">Exclude G6PD first</div>
            </div>
            <div class="rounded-xl bg-rose-50 border border-rose-200 p-3">
              <div class="text-[10px] font-bold uppercase text-rose-800">Mosteller BSA</div>
              <div class="text-lg font-extrabold font-mono text-rose-900">${calc.bsa} m²</div>
              <div class="text-[11px] text-rose-700">${calc.weightKg} kg • ${calc.heightCm} cm</div>
            </div>
          </div>
          <div class="space-y-3">
            ${data.haemOnc.map(renderCard).join('')}
          </div>
        </div>
      `;
    } else if (state.activeTab === 'endocrine') {
      const checkedCount = data.criticalSampleChecklist.filter(i => state.checkedSamples[i.id]).length;
      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-teal-200 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="rounded-xl bg-teal-50/70 border border-teal-200 p-3">
              <div class="text-[10px] font-bold uppercase text-teal-800">Adrenal Crisis Hydrocortisone STAT</div>
              <div class="text-lg font-extrabold font-mono text-slate-900">${calc.hydroStatMg} mg IV</div>
              <div class="text-[11px] text-slate-600">Then ${calc.hydroDailyMinMg}–${calc.hydroDailyMaxMg} mg/24 h div Q6H (50–100 mg/m²/d)</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div class="text-[10px] font-bold uppercase text-slate-600">10% Calcium Gluconate (Tetany)</div>
              <div class="text-lg font-extrabold font-mono text-slate-900">${calc.caGluc10Ml} mL IV</div>
              <div class="text-[11px] text-slate-600">0.5 mL/kg (max 20 mL) over 10–15 min + ECG</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div class="text-[10px] font-bold uppercase text-slate-600">10% Dextrose Bolus</div>
              <div class="text-lg font-extrabold font-mono text-slate-900">${r1(calc.weightKg * 2)} mL IV</div>
              <div class="text-[11px] text-slate-600">2 mL/kg AFTER critical sample drawn</div>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="text-sm font-extrabold text-slate-900">“Critical Sample” Hypoglycaemia Checklist (Draw BEFORE Dextrose!)</h3>
                <p class="text-xs text-slate-500">Tap tubes as you draw them when glucose &lt; 2.6 mmol/L (neonate) or &lt; 3.0 mmol/L (child)</p>
              </div>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-100 text-teal-800">${checkedCount}/${data.criticalSampleChecklist.length} Drawn</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
              ${data.criticalSampleChecklist.map(item => `
                <label class="flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition ${state.checkedSamples[item.id] ? 'bg-teal-50 border-teal-400 text-teal-950' : 'bg-slate-50/50 border-slate-200 text-slate-800'}">
                  <input type="checkbox" ${state.checkedSamples[item.id] ? 'checked' : ''} onchange="SPECIALTY_EMERGENCIES_MODULE.toggleSample('${item.id}')" class="mt-0.5 accent-teal-600" />
                  <div>
                    <div class="font-bold">${esc(item.label)}</div>
                    <div class="text-[11px] text-slate-500">${esc(item.note)}</div>
                  </div>
                </label>
              `).join('')}
            </div>
          </div>

          <div class="space-y-3">
            ${data.endocrine.map(renderCard).join('')}
          </div>
        </div>
      `;
    } else {
      const htn = calcHtn8hTarget(state.currentSbp, state.targetSbp);
      body = `
        <div class="space-y-4">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-white rounded-2xl border border-rose-200 p-4 shadow-sm space-y-3">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-sm font-extrabold text-slate-900">Safe 8-Hour Hypertensive Emergency BP Floor</h3>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-100 text-rose-800">MAX 25% DROP / 8 H</span>
              </div>
              <div class="grid grid-cols-2 gap-2.5">
                <div>
                  <label class="block text-[11px] font-bold text-slate-600 mb-1">Current SBP (mmHg)</label>
                  <input type="text" inputmode="decimal" min="90" max="260" value="${esc(state.currentSbp)}" onchange="SPECIALTY_EMERGENCIES_MODULE.setField('currentSbp', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold" />
                </div>
                <div>
                  <label class="block text-[11px] font-bold text-slate-600 mb-1">Target 95th Centile SBP</label>
                  <input type="text" inputmode="decimal" min="70" max="150" value="${esc(state.targetSbp)}" onchange="SPECIALTY_EMERGENCIES_MODULE.setField('targetSbp', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold" />
                </div>
              </div>
              <div class="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-950">
                <strong>First 8 Hours Safe Floor:</strong> Do NOT drop SBP below <strong class="font-mono text-sm">${htn.floor8h} mmHg</strong> (max safe reduction = <strong>${htn.maxDrop8h} mmHg</strong> in first 8 h). Normalize gradually over 24–48 h.
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-teal-200 p-4 shadow-sm grid grid-cols-2 gap-2.5">
              <div class="rounded-xl bg-teal-50/70 border border-teal-200 p-3">
                <div class="text-[10px] font-bold uppercase text-teal-800">Nephrotic Prednisone</div>
                <div class="text-base font-extrabold font-mono text-slate-900">${calc.nephPredDailyMg} mg/day</div>
                <div class="text-[11px] text-slate-600">60 mg/m²/d (max 60); alt-day ${calc.nephPredAltMg} mg</div>
              </div>
              <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div class="text-[10px] font-bold uppercase text-slate-600">20% Albumin + Furosemide</div>
                <div class="text-base font-extrabold font-mono text-slate-900">${calc.alb20MinMl}–${calc.alb20MaxMl} mL</div>
                <div class="text-[11px] text-slate-600">Over 4 h + Furosemide ${calc.furosemideMg} mg IV</div>
              </div>
              <div class="col-span-2 rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-xs text-slate-700">
                <strong>AGN Insensible Fluid Allowance (400 mL/m²/d):</strong> <span class="font-mono font-bold text-teal-800">${calc.agnInsensibleMl} mL/day</span> + previous day’s urine output.
              </div>
            </div>
          </div>

          <div class="space-y-3">
            ${data.renalHtn.map(renderCard).join('')}
          </div>
        </div>
      `;
    }

    return `
      <div class="space-y-5">
        <div class="bg-slate-900 text-white rounded-2xl p-5 shadow-sm border border-slate-800">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-teal-300">SA Paediatric Bedside Workbenches • Mosteller BSA Auto-Calc</div>
              <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5">${esc(data.meta.title)}</h2>
              <p class="text-xs sm:text-sm text-slate-300 mt-1">Tumour lysis, mediastinal mass, hyperleukocytosis, adrenal crisis, critical hypoglycaemia samples, hypertensive crisis, nephrotic &amp; HUS/AGN.</p>
            </div>
            <div class="flex flex-wrap gap-2 items-end bg-slate-800/80 p-2.5 rounded-xl border border-slate-700">
              <div>
                <label class="block text-[10px] font-bold text-teal-300 uppercase">Wt (kg)</label>
                <input type="text" inputmode="decimal" min="1" max="120" step="0.1" value="${esc(state.weightKg)}" onchange="SPECIALTY_EMERGENCIES_MODULE.setField('weightKg', this.value)" class="w-16 px-2 py-1 rounded-lg bg-slate-900 border border-slate-600 text-white text-xs font-mono font-bold" />
              </div>
              <div>
                <label class="block text-[10px] font-bold text-teal-300 uppercase">Ht (cm)</label>
                <input type="text" inputmode="decimal" min="40" max="200" step="1" value="${esc(state.heightCm)}" onchange="SPECIALTY_EMERGENCIES_MODULE.setField('heightCm', this.value)" class="w-16 px-2 py-1 rounded-lg bg-slate-900 border border-slate-600 text-white text-xs font-mono font-bold" />
              </div>
              <div>
                <label class="block text-[10px] font-bold text-teal-300 uppercase">Age (y)</label>
                <input type="text" inputmode="decimal" min="0" max="18" step="0.01" value="${esc(state.ageYears)}" onchange="SPECIALTY_EMERGENCIES_MODULE.setField('ageYears', this.value)" class="w-16 px-2 py-1 rounded-lg bg-slate-900 border border-slate-600 text-white text-xs font-mono font-bold" />
              </div>
              <div class="px-2.5 py-1 rounded-lg bg-teal-900/70 border border-teal-500/40 text-xs font-mono font-extrabold text-teal-200">
                BSA ${calc.bsa} m²
              </div>
            </div>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
          ${tabs.map(t => `
            <button type="button" onclick="SPECIALTY_EMERGENCIES_MODULE.setTab('${t.id}')"
              class="px-3 py-2 rounded-lg text-xs font-bold transition ${state.activeTab === t.id ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
              ${esc(t.label)}
            </button>
          `).join('')}
        </div>

        ${body}
        ${calc.valid && window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox('spec-emerg-work', [
          `Mosteller BSA: √((${calc.weightKg} kg × ${calc.heightCm} cm) ÷ 3600) = ${calc.bsa} m²`,
          `TLS Hyperhydration (3 L/m²/d): ${calc.tlsDailyMl} mL/24h (${calc.tlsRateMlHr} mL/h) • Rasburicase (0.2 mg/kg): ${calc.rasburicaseMg} mg`,
          `Adrenal Crisis Hydrocortisone: ${calc.hydrocortBolusMg} mg IV stat • Dextrose 10% (2 mL/kg): ${calc.d10BolusMl} mL`,
          `AGN Insensible (400 mL/m²/d): ${calc.agnInsensibleMl} mL/day • 20% Albumin: ${calc.alb20MinMl}–${calc.alb20MaxMl} mL + Furosemide ${calc.furosemideMg} mg`
        ]) : ''}
        ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA STG/EML Jul 2026 • Bara • SAPA Oncology/Endocrine/Nephrology') : ''}
      </div>
    `;
  }

  window.SPECIALTY_EMERGENCIES_MODULE = {
    renderView,
    calcBsaAndDoses,
    calcHtn8hTarget,
    setTab(t) { state.activeTab = t; rerender(); },
    setField(k, v) { state[k] = String(v); rerender(); },
    toggleSample(id) { state.checkedSamples[id] = !state.checkedSamples[id]; rerender(); }
  };
})();
