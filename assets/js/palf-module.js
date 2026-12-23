/* ==========================================================================
   Mayat Study Hub v25.0 — Paediatric Acute Liver Failure (PALF) Workbench
   (window.PALF_MODULE)
   Grounded in SA Paediatric STG 2.3.9, Ch. 8, Ch. 18 & Ch. 19.
   Zero Raw LaTeX • Clean Unicode • Teal Theme
   ========================================================================== */
(function () {
  'use strict';

  const state = {
    activeTab: 'overview', // overview | aetiology | management | nac-calc | exam
    weightKg: '15',
    dextroseConcPct: '10',
    fluidRateMlHr: '6',
    answers: {}
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function num(v, fallback) {
    const n = parseFloat(v);
    return Number.isFinite(n) && n > 0 ? n : fallback;
  }

  function r1(n) { return Math.round(n * 10) / 10; }
  function r2(n) { return Math.round(n * 100) / 100; }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  /**
   * SA Paediatric STG Ch. 18 — 20-Hour 2-Bag IV NAC Calculator
   * Bag 1: 200 mg/kg over 4 h in 7 mL/kg 5% Dextrose (max 500 mL for adults/adolescents)
   * Bag 2: 100 mg/kg over 16 h in 14 mL/kg 5% Dextrose (max 1000 mL for adults/adolescents)
   * Standard ceiling weight: 110 kg
   */
  function calcNac2Bag(weightKg) {
    const rawWt = num(weightKg, 15);
    const wt = Math.min(110, rawWt);
    const bag1Mg = Math.round(wt * 200);
    const bag2Mg = Math.round(wt * 100);
    const bag1DiluentMl = Math.min(500, Math.round(wt * 7));
    const bag2DiluentMl = Math.min(1000, Math.round(wt * 14));
    const bag1RateMlHr = r1(bag1DiluentMl / 4);
    const bag2RateMlHr = r1(bag2DiluentMl / 16);
    const vitKMg = Math.min(10, r2(rawWt * 0.3));
    const dex10BolusMl = r1(rawWt * 2);
    const aciclovirDoseMg = Math.round(rawWt * 20);
    const hypertonicSalineMinMl = r1(rawWt * 2);
    const hypertonicSalineMaxMl = r1(rawWt * 5);
    return {
      weightKg: r2(wt),
      bag1Mg,
      bag2Mg,
      totalMg: bag1Mg + bag2Mg,
      bag1DiluentMl,
      bag2DiluentMl,
      bag1RateMlHr,
      bag2RateMlHr,
      vitKMg,
      dex10BolusMl,
      aciclovirDoseMg,
      hypertonicSalineMinMl,
      hypertonicSalineMaxMl
    };
  }

  /**
   * Neonatal / Paediatric Glucose Infusion Rate (GIR) in mg/kg/min
   * GIR = (% Dextrose × Rate in mL/hr) / (6 × Weight in kg)
   */
  function calcGir(weightKg, dextrosePct, rateMlHr) {
    const wt = num(weightKg, 3.2);
    const dex = num(dextrosePct, 10);
    const rate = num(rateMlHr, 6);
    const gir = (dex * rate) / (6 * wt);
    return r2(gir);
  }

  function renderView() {
    const data = window.HUB_PALF;
    if (!data) return '<div class="p-6 text-sm text-slate-600">Loading Acute Liver Failure Guide…</div>';

    const tabs = [
      { id: 'overview', label: '1. Criteria & 5 S’s' },
      { id: 'aetiology', label: '2. GAL-MISH & Causes' },
      { id: 'management', label: '3. LIVER Bundle & ICP' },
      { id: 'nac-calc', label: '4. 2-Bag NAC & Doses' },
      { id: 'exam', label: '5. Mini-Exam & Revision' }
    ];

    let body = '';
    if (state.activeTab === 'overview') {
      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border-l-4 border-l-rose-600 border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-extrabold text-slate-900">${esc(data.diagnosticCriteria.headline)}</h3>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800">CRITICAL THRESHOLDS</span>
            </div>
            <ol class="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-slate-800">
              ${data.diagnosticCriteria.criteria.map(c => `<li>${esc(c)}</li>`).join('')}
            </ol>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-2">
              ${data.diagnosticCriteria.pearls.map(p => `
                <div class="rounded-xl bg-teal-50/70 border border-teal-200 p-3">
                  <div class="text-xs font-extrabold text-teal-900">${esc(p.title)}</div>
                  <div class="text-xs text-slate-700 mt-1">${esc(p.detail)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
            <h3 class="text-sm font-extrabold text-slate-900">The 5 S’s of Acute Liver Failure</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              ${data.fiveS.map(item => `
                <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                  <div class="inline-flex items-center justify-center w-6 h-6 rounded-md bg-teal-600 text-white text-xs font-extrabold">${esc(item.letter)}</div>
                  <div class="text-xs font-extrabold text-slate-900">${esc(item.title)}</div>
                  <div class="text-[11px] text-slate-600 leading-relaxed">${esc(item.detail)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-sm font-extrabold text-slate-900">Early Tertiary PICU / Transplant Referral Triggers</h3>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900">REFER DAY 1</span>
            </div>
            <ul class="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700">
              ${data.referralTriggers.map(t => `<li>${esc(t)}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
    } else if (state.activeTab === 'aetiology') {
      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-extrabold text-slate-900">Neonatal PALF — The GAL-MISH Framework</h3>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-100 text-teal-800">NEONATES (&lt; 28 DAYS)</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${data.aetiologyNeonatal.map(item => `
                <div class="rounded-xl border border-slate-200 p-3.5 space-y-1.5 bg-slate-50/50">
                  <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 rounded-md bg-teal-600 text-white text-xs font-extrabold">${esc(item.code)}</span>
                    <div class="text-xs font-extrabold text-slate-900">${esc(item.name)}</div>
                  </div>
                  <div class="text-xs text-slate-700"><strong>Pattern:</strong> ${esc(item.pattern)}</div>
                  <div class="text-xs text-teal-900 bg-teal-50/70 border border-teal-200 rounded-lg p-2"><strong>Action:</strong> ${esc(item.action)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
            <h3 class="text-sm font-extrabold text-slate-900">Infants &amp; Older Children — High-Yield South African Causes</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${data.aetiologyOlder.map(item => `
                <div class="rounded-xl border border-slate-200 p-3.5 space-y-1.5">
                  <div class="flex flex-wrap items-center justify-between gap-1">
                    <div class="text-xs font-extrabold text-slate-900">${esc(item.name)}</div>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">${esc(item.regionNote)}</span>
                  </div>
                  <div class="text-xs text-slate-700"><strong>Clues:</strong> ${esc(item.clues)}</div>
                  <div class="text-xs text-slate-800"><strong>Management:</strong> ${esc(item.management)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (state.activeTab === 'management') {
      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
            <h3 class="text-sm font-extrabold text-slate-900">Level 1 Stabilisation — The L-I-V-E-R Bundle</h3>
            <div class="space-y-2.5">
              ${data.liverBundle.map(step => `
                <div class="rounded-xl border border-slate-200 p-3.5 bg-slate-50/40">
                  <div class="flex items-center gap-2 mb-1.5">
                    <span class="w-6 h-6 rounded-md bg-teal-600 text-white text-xs font-extrabold inline-flex items-center justify-center">${esc(step.letter)}</span>
                    <h4 class="text-xs sm:text-sm font-extrabold text-slate-900">${esc(step.title)}</h4>
                  </div>
                  <ul class="list-disc pl-5 space-y-1 text-xs text-slate-700">
                    ${step.items.map(i => `<li>${esc(i)}</li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
            <h3 class="text-sm font-extrabold text-slate-900">Hyperammonaemia &amp; Cerebral Oedema Risk Bands</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${data.ammoniaBands.map(b => {
                const badgeCls = b.status === 'RED'
                  ? 'bg-rose-100 text-rose-800 border-rose-200'
                  : b.status === 'AMBER'
                    ? 'bg-amber-100 text-amber-900 border-amber-200'
                    : 'bg-slate-100 text-slate-700 border-slate-200';
                return `
                  <div class="rounded-xl border border-slate-200 p-3.5 space-y-1.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-mono text-sm font-extrabold text-slate-900">${esc(b.band)}</span>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${badgeCls}">${esc(b.status)} • ${esc(b.label)}</span>
                    </div>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(b.action)}</p>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (state.activeTab === 'nac-calc') {
      const calc = calcNac2Bag(state.weightKg);
      const gir = calcGir(state.weightKg, state.dextroseConcPct, state.fluidRateMlHr);
      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 class="text-sm font-extrabold text-slate-900">${esc(data.nacSaStgCh18.title)}</h3>
                <p class="text-xs text-slate-600 mt-0.5">${esc(data.nacSaStgCh18.summary)}</p>
              </div>
              <div class="flex items-center gap-2">
                <label for="palfWeightInput" class="text-xs font-bold text-slate-700">Weight (kg):</label>
                <input id="palfWeightInput" type="text" inputmode="decimal" min="1" max="150" step="0.1" value="${esc(state.weightKg)}"
                  onchange="PALF_MODULE.setWeight(this.value)"
                  class="w-24 px-2.5 py-1.5 rounded-lg border border-teal-300 bg-teal-50/40 text-sm font-extrabold text-slate-900 focus:outline-none focus:border-teal-600" />
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="rounded-xl border-2 border-teal-200 bg-teal-50/50 p-4 space-y-1">
                <div class="text-[11px] font-extrabold uppercase text-teal-800">Bag 1 • Loading (4 Hours)</div>
                <div class="text-xl font-extrabold text-slate-900 font-mono">${calc.bag1Mg.toLocaleString()} mg IV</div>
                <div class="text-xs text-slate-700">200 mg/kg diluted in <strong>${calc.bag1DiluentMl} mL</strong> 5% Dextrose (7 mL/kg) → infuse at <strong>${calc.bag1RateMlHr} mL/hr</strong> over 4 h.</div>
              </div>
              <div class="rounded-xl border-2 border-teal-200 bg-teal-50/50 p-4 space-y-1">
                <div class="text-[11px] font-extrabold uppercase text-teal-800">Bag 2 • Maintenance (16 Hours)</div>
                <div class="text-xl font-extrabold text-slate-900 font-mono">${calc.bag2Mg.toLocaleString()} mg IV</div>
                <div class="text-xs text-slate-700">100 mg/kg diluted in <strong>${calc.bag2DiluentMl} mL</strong> 5% Dextrose (14 mL/kg) → infuse at <strong>${calc.bag2RateMlHr} mL/hr</strong> over 16 h.</div>
              </div>
            </div>

            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 space-y-1">
              <div><strong>Total 20-Hour Dose:</strong> ${calc.totalMg.toLocaleString()} mg (300 mg/kg; capped at 110 kg calculation weight).</div>
              <div><strong>Continuation Check (18 h):</strong> ${esc(data.nacSaStgCh18.continuationRule)}</div>
              <div class="text-amber-900"><strong>Non-Paracetamol PALF:</strong> ${esc(data.nacSaStgCh18.nonParacetamolRule)}</div>
            </div>

            <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
              <div class="rounded-xl border border-slate-200 p-3 bg-white">
                <div class="text-[11px] font-bold text-slate-500">IV Vitamin K₁ (Never IM)</div>
                <div class="text-base font-extrabold text-teal-700 font-mono">${calc.vitKMg} mg IV</div>
                <div class="text-[11px] text-slate-500">0.3 mg/kg (max 10 mg; 1 mg neonate)</div>
              </div>
              <div class="rounded-xl border border-slate-200 p-3 bg-white">
                <div class="text-[11px] font-bold text-slate-500">10% Dextrose Bolus</div>
                <div class="text-base font-extrabold text-teal-700 font-mono">${calc.dex10BolusMl} mL IV</div>
                <div class="text-[11px] text-slate-500">2 mL/kg for hypoglycaemia</div>
              </div>
              <div class="rounded-xl border border-slate-200 p-3 bg-white">
                <div class="text-[11px] font-bold text-slate-500">Empiric IV Aciclovir</div>
                <div class="text-base font-extrabold text-teal-700 font-mono">${calc.aciclovirDoseMg} mg Q8H</div>
                <div class="text-[11px] text-slate-500">20 mg/kg over 1 h (neonates)</div>
              </div>
              <div class="rounded-xl border border-slate-200 p-3 bg-white">
                <div class="text-[11px] font-bold text-slate-500">3% NaCl (Raised ICP)</div>
                <div class="text-base font-extrabold text-rose-700 font-mono">${calc.hypertonicSalineMinMl}–${calc.hypertonicSalineMaxMl} mL</div>
                <div class="text-[11px] text-slate-500">2–5 mL/kg IV over 10–15 min</div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
            <h3 class="text-sm font-extrabold text-slate-900">Quick Glucose Infusion Rate (GIR) Check</h3>
            <div class="flex flex-wrap items-end gap-3">
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Dextrose %</label>
                <input type="text" inputmode="decimal" min="5" max="25" step="2.5" value="${esc(state.dextroseConcPct)}"
                  onchange="PALF_MODULE.setDexPct(this.value)"
                  class="w-24 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold" />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Infusion Rate (mL/hr)</label>
                <input type="text" inputmode="decimal" min="0.5" max="300" step="0.1" value="${esc(state.fluidRateMlHr)}"
                  onchange="PALF_MODULE.setFluidRate(this.value)"
                  class="w-28 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold" />
              </div>
              <div class="px-3.5 py-2 rounded-xl bg-teal-50 border border-teal-200">
                <div class="text-[10px] font-bold uppercase text-teal-800">Calculated GIR (${esc(state.weightKg)} kg)</div>
                <div class="text-base font-extrabold text-teal-900 font-mono">${gir} mg/kg/min</div>
              </div>
            </div>
            <p class="text-[11px] text-slate-500">Formula: GIR = (% Dextrose × Rate in mL/hr) ÷ (6 × Weight in kg). Neonatal PALF typically requires 6–8 mg/kg/min (sometimes 10–12 mg/kg/min via central access).</p>
          </div>
        </div>
      `;
    } else if (state.activeTab === 'exam') {
      const answeredCount = Object.keys(state.answers).length;
      const correctCount = data.miniExam.filter(q => state.answers[q.id] === q.correct).length;
      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-extrabold text-slate-900">PALF 5-Question Bedside &amp; Exam Check</h3>
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-teal-100 text-teal-800">Score: ${correctCount}/${data.miniExam.length} (${answeredCount} answered)</span>
                ${answeredCount ? `<button type="button" onclick="PALF_MODULE.resetExam()" class="text-xs font-semibold text-slate-600 hover:text-teal-700 underline">Reset</button>` : ''}
              </div>
            </div>
            <div class="space-y-4">
              ${data.miniExam.map((q, idx) => {
                const chosen = state.answers[q.id];
                const isAnswered = chosen !== undefined;
                return `
                  <div class="rounded-xl border border-slate-200 p-4 space-y-2.5">
                    <div class="text-xs sm:text-sm font-bold text-slate-900">${idx + 1}. ${esc(q.stem)}</div>
                    <div class="space-y-1.5">
                      ${q.options.map((opt, oi) => {
                        let cls = 'border-slate-200 bg-white hover:border-teal-400 text-slate-800';
                        if (isAnswered) {
                          if (oi === q.correct) cls = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold';
                          else if (oi === chosen) cls = 'border-rose-400 bg-rose-50 text-rose-950';
                          else cls = 'border-slate-200 bg-slate-50 text-slate-500';
                        }
                        return `
                          <button type="button" onclick="PALF_MODULE.answerExam('${q.id}', ${oi})"
                            class="w-full text-left px-3 py-2 rounded-lg border text-xs transition ${cls}">
                            <span class="font-extrabold mr-1.5">${String.fromCharCode(65 + oi)}.</span>${esc(opt)}
                          </button>
                        `;
                      }).join('')}
                    </div>
                    ${isAnswered ? `
                      <div class="rounded-lg bg-teal-50/80 border border-teal-200 p-3 text-xs text-slate-800">
                        <strong class="text-teal-900">${chosen === q.correct ? 'Correct.' : 'Review:'}</strong> ${esc(q.explanation)}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-2.5">
            <h3 class="text-sm font-extrabold text-slate-900">1-Minute Rapid Revision Sheet</h3>
            <ul class="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
              ${data.rapidRevision.map(r => `<li>${esc(r)}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
    }

    return `
      <div class="space-y-5">
        <div class="bg-slate-900 text-white rounded-2xl p-5 shadow-sm border border-slate-800">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-teal-300">SA Paediatric Hospital Level STG 2.3.9 • Ch. 18 &amp; Ch. 19</div>
              <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5">${esc(data.meta.title)}</h2>
              <p class="text-xs sm:text-sm text-slate-300 mt-1">Diagnostic criteria, neonatal GAL-MISH, LIVER stabilisation bundle, hyperammonaemia ICP bands, and 2-bag IV NAC calculator.</p>
            </div>
            <button type="button" onclick="HUB.navigate('tox-blood')" class="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition">
              Open Tox &amp; Blood Products
            </button>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
          ${tabs.map(t => `
            <button type="button" onclick="PALF_MODULE.setTab('${t.id}')"
              class="px-3 py-2 rounded-lg text-xs font-bold transition ${state.activeTab === t.id ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
              ${esc(t.label)}
            </button>
          `).join('')}
        </div>

        ${body}
      </div>
    `;
  }

  window.PALF_MODULE = {
    renderView,
    calcNac2Bag,
    calcGir,
    setTab(t) { state.activeTab = t; rerender(); },
    setWeight(w) { state.weightKg = String(w); rerender(); },
    setDexPct(p) { state.dextroseConcPct = String(p); rerender(); },
    setFluidRate(r) { state.fluidRateMlHr = String(r); rerender(); },
    answerExam(id, optIdx) { state.answers[id] = optIdx; rerender(); },
    resetExam() { state.answers = {}; rerender(); }
  };
})();
