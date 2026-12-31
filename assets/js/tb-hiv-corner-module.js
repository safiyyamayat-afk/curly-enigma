/* ==========================================================================
   Mayat Study Hub v25.0 — Dedicated TB & HIV Corner Module
   (window.TB_HIV_CORNER_MODULE)
   Grounded strictly in:
   - SA HIV National Consolidated Guidelines (January 2026)
   - SA Management of Tuberculosis in Children & Adolescents (September 2024)
   Features:
   - 2026 HIV & 2024 TB Bedside Summaries + Counahan-Barratt eGFR Checker
   - Interactive SA TB Symptom Score (≥ 11), SHINE 4-Mo Checker,
     and TBM Hyponatraemia Sodium Deficit Calculator (Table 10)
   - 50 Registrar-Level MCQs (25 HIV + 25 TB) with per-option clinical blurbs
   - 50 High-Yield Flashcards (25 HIV + 25 TB) with mastery tracking
   Zero Raw LaTeX • Clean Unicode • Teal Theme
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'mayat_tbhiv_progress_v1';

  const TB_SYMPTOMS = [
    { id: 'fever', label: 'Fever > 2 weeks', pts: 10 },
    { id: 'haemoptysis', label: 'Haemoptysis', pts: 9 },
    { id: 'nodes', label: 'Enlarged typical painless lymph nodes', pts: 7 },
    { id: 'sweats', label: 'Night sweats', pts: 6 },
    { id: 'cough', label: 'Cough > 2 weeks', pts: 5 },
    { id: 'wtloss', label: 'Weight loss / FTT', pts: 5 },
    { id: 'lethargy', label: 'Reduced playfulness / lethargy', pts: 4 },
    { id: 'tachy', label: 'Tachycardia', pts: 4 },
    { id: 'tachyp', label: 'Tachypnoea', pts: 2 }
  ];

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          mcqAnswers: parsed.mcqAnswers || {},
          fcMastered: parsed.fcMastered || {}
        };
      }
    } catch (_) {}
    return { mcqAnswers: {}, fcMastered: {} };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        mcqAnswers: state.mcqAnswers,
        fcMastered: state.fcMastered
      }));
    } catch (_) {}
  }

  const saved = loadProgress();
  const state = {
    activeTab: 'hiv-guide', // hiv-guide | tb-guide | mcqs | flashcards
    // HIV eGFR quick checker
    egfrHeightCm: '138',
    egfrCrUmol: '64',
    egfrWeightKg: '31',
    egfrAgeY: '10',
    // TB Symptom Score
    tbSelected: {},
    // TBM Hyponatraemia (Table 10)
    tbmWeightKg: '10',
    tbmNa: '125',
    // SHINE Checker
    shineHasCxr: true,
    shineAgeMo: '60',
    shineHivPos: false,
    shineArtStable: true,
    shineRedFlags: false,
    // MCQs
    mcqFilter: 'all', // all | hiv | tb
    mcqIndex: 0,
    mcqAnswers: saved.mcqAnswers,
    // Flashcards
    fcFilter: 'all', // all | hiv | tb
    fcIndex: 0,
    fcFlipped: false,
    fcMastered: saved.fcMastered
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

  function r1(n) { return Math.round(n * 10) / 10; }
  function r2(n) { return Math.round(n * 100) / 100; }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  /**
   * Deterministic SA TB Symptom Score (2024 Guideline, p. 28-29)
   * @param {string[]} selectedIds
   */
  function calcTbSymptomScore(selectedIds) {
    const set = new Set(selectedIds || []);
    const score = TB_SYMPTOMS.reduce((acc, s) => acc + (set.has(s.id) ? s.pts : 0), 0);
    return {
      score,
      treat: score >= 11,
      recommendation: score >= 11
        ? 'Score ≥ 11: Meets SA TB Treatment Decision Algorithm threshold — initiate empiric TB treatment (check SHINE 4-month eligibility).'
        : 'Score < 11: Below empiric treatment threshold — treat likely alternative diagnosis and reassess in 1–2 weeks (or immediately if < 2 y, CLHIV, or SAM).'
    };
  }

  /**
   * Deterministic SA Paediatric TB Guideline Table 10 — TBM Hyponatraemia Calculator
   * Deficit (mmol) = Wt × 0.6 × (140 − Na)
   * 0.9% NaCl vol (mL) = Deficit ÷ 0.154
   * 3% NaCl vol (mL) = Deficit ÷ 0.513
   * Correction Time (h) = 2 × (140 − Na)
   */
  function calcTbmHyponatraemia(weightKg, serumNa) {
    const wt = Math.max(1, num(weightKg, 10));
    const na = Math.min(139, Math.max(100, num(serumNa, 125)));
    const delta = Math.max(0, 140 - na);
    const deficitMmol = r1(wt * 0.6 * delta);
    const ns09Ml = Math.round(deficitMmol / 0.154);
    const hs3Ml = Math.round(deficitMmol / 0.513);
    const timeHours = Math.round(2 * delta);
    const severeBolusMinMl = r1(wt * 3);
    const severeBolusMaxMl = r1(wt * 5);
    return {
      weightKg: r1(wt),
      serumNa: na,
      deficitMmol,
      ns09Ml,
      hs3Ml,
      timeHours,
      severeBolusMinMl,
      severeBolusMaxMl,
      isSevere: na < 120
    };
  }

  /**
   * Counahan-Barratt eGFR for 10–15 y TDF screening (SA HIV 2026)
   */
  function calcCounahanEgfr(heightCm, crUmol) {
    const h = Math.max(50, num(heightCm, 138));
    const cr = Math.max(10, num(crUmol, 64));
    return r1((h * 40) / cr);
  }

  function getFilteredMcqs() {
    const data = window.HUB_TB_HIV_CORNER;
    if (!data || !data.mcqs) return [];
    if (state.mcqFilter === 'all') return data.mcqs;
    if (state.mcqFilter === 'missed') return data.mcqs.filter(q => state.mcqAnswers[q.id] !== undefined && state.mcqAnswers[q.id] !== q.correct);
    return data.mcqs.filter(q => q.topic === state.mcqFilter);
  }

  function getFilteredFlashcards() {
    const data = window.HUB_TB_HIV_CORNER;
    if (!data || !data.flashcards) return [];
    if (state.fcFilter === 'all') return data.flashcards;
    if (state.fcFilter === 'due') return data.flashcards.filter(f => !state.fcMastered[f.id]);
    return data.flashcards.filter(f => f.topic === state.fcFilter);
  }

  function getSummaryStats() {
    const data = window.HUB_TB_HIV_CORNER;
    const mcqs = (data && data.mcqs) || [];
    const fcs = (data && data.flashcards) || [];
    let attempted = 0, correct = 0, missed = 0;
    mcqs.forEach(q => {
      if (state.mcqAnswers[q.id] !== undefined) {
        attempted++;
        if (state.mcqAnswers[q.id] === q.correct) correct++;
        else missed++;
      }
    });
    const mastered = fcs.filter(f => state.fcMastered[f.id]).length;
    return {
      mcqTotal: mcqs.length,
      mcqAttempted: attempted,
      mcqCorrect: correct,
      mcqMissed: missed,
      mcqAccuracy: attempted ? Math.round((correct / attempted) * 100) : 0,
      fcTotal: fcs.length,
      fcMastered: mastered,
      fcDue: Math.max(0, fcs.length - mastered)
    };
  }

  function renderView() {
    const data = window.HUB_TB_HIV_CORNER;
    if (!data) return '<div class="p-6 text-sm text-slate-600">Loading TB &amp; HIV Corner…</div>';

    const stats = getSummaryStats();
    const tabs = [
      { id: 'hiv-guide', label: '1. 2026 SA HIV Guide' },
      { id: 'tb-guide', label: '2. 2024 SA TB & Calcs' },
      { id: 'flashcards', label: `3. Flashcards (${stats.fcTotal})` }
    ];

    let body = '';
    if (state.activeTab === 'hiv-guide') {
      const egfr = calcCounahanEgfr(state.egfrHeightCm, state.egfrCrUmol);
      const wt = num(state.egfrWeightKg, 31);
      const age = num(state.egfrAgeY, 10);
      const tldEligible = wt >= 30 && age >= 10 && egfr > 80;

      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-extrabold text-slate-900">Quick TLD Eligibility &amp; Counahan-Barratt eGFR Checker (SA HIV 2026)</h3>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${tldEligible ? 'bg-teal-100 text-teal-800' : 'bg-amber-100 text-amber-900'}">
                ${tldEligible ? 'TLD ELIGIBLE (≥ 30 kg, ≥ 10 y, eGFR > 80)' : 'USE ALD (ABC/3TC/DTG) — CHECK CRITERIA'}
              </span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 items-end">
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Age (y)</label>
                <input type="text" inputmode="decimal" min="0" max="20" step="1" value="${esc(state.egfrAgeY)}" onchange="TB_HIV_CORNER_MODULE.setEgfrField('egfrAgeY', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold" />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Weight (kg)</label>
                <input type="text" inputmode="decimal" min="1" max="120" step="0.1" value="${esc(state.egfrWeightKg)}" onchange="TB_HIV_CORNER_MODULE.setEgfrField('egfrWeightKg', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold" />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Height (cm)</label>
                <input type="text" inputmode="decimal" min="50" max="200" step="1" value="${esc(state.egfrHeightCm)}" onchange="TB_HIV_CORNER_MODULE.setEgfrField('egfrHeightCm', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold" />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Creatinine (µmol/L)</label>
                <input type="text" inputmode="decimal" min="10" max="1000" step="1" value="${esc(state.egfrCrUmol)}" onchange="TB_HIV_CORNER_MODULE.setEgfrField('egfrCrUmol', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold" />
              </div>
              <div class="px-3 py-2 rounded-xl bg-teal-50 border border-teal-200">
                <div class="text-[10px] font-bold uppercase text-teal-800">eGFR</div>
                <div class="text-base font-extrabold text-teal-900 font-mono">${egfr} mL/min</div>
              </div>
            </div>
            <p class="text-[11px] text-slate-500">Formula: (Height cm × 40) ÷ Cr µmol/L. TDF requires eGFR &gt; 80 (10–15 y), MDRD &gt; 50 (≥ 16 y), or Cr &lt; 85 µmol/L in pregnancy. Note: DTG causes a benign early Cr rise &lt; 30 µmol/L (≤ 15%) in Month 1.</p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            ${data.hivGuides.map(g => `
              <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h3 class="text-sm font-extrabold text-slate-900">${esc(g.title)}</h3>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-100 text-teal-800">${esc(g.badge)}</span>
                </div>
                <ul class="list-disc pl-5 space-y-1.5 text-xs text-slate-700 leading-relaxed">
                  ${g.points.map(pt => `<li>${esc(pt)}</li>`).join('')}
                </ul>
                <div class="text-[11px] text-slate-500 pt-1 border-t border-slate-100">Source: ${esc(g.source)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (state.activeTab === 'tb-guide') {
      const selectedIds = Object.keys(state.tbSelected).filter(k => state.tbSelected[k]);
      const symRes = calcTbSymptomScore(selectedIds);
      const hypo = calcTbmHyponatraemia(state.tbmWeightKg, state.tbmNa);

      // SHINE Eligibility logic
      const ageMo = num(state.shineAgeMo, 60);
      let shineEligible = false;
      let shineReason = '';
      if (state.shineRedFlags) {
        shineReason = 'NOT eligible for 4-month SHINE: danger signs, SAM, severe/cavitary/miliary disease, asymmetric wheeze, or respiratory smear-positivity requires 6-month (or TBM) therapy.';
      } else if (ageMo < 3) {
        shineReason = 'NOT eligible: age < 3 months (requires standard 6-month therapy; Ethionamide may replace Ethambutol if < 3 mo or < 3 kg).';
      } else if (state.shineHasCxr) {
        if (ageMo >= 192) {
          shineReason = 'NOT eligible: age ≥ 16 years (use standard 6-month adult/adolescent regimen).';
        } else if (state.shineHivPos && !state.shineArtStable) {
          shineReason = 'NOT eligible: CLHIV must be on ART > 3 months AND have VL < 1,000 c/mL in the prior 3 months for 4-month SHINE.';
        } else {
          shineEligible = true;
          shineReason = 'ELIGIBLE for 4-month SHINE (2HRZE / 2HR): age 3 mo to < 16 y with non-severe PTB on CXR (or isolated cervical LN — FNA smear+ is NOT an exclusion). Review at M1 & M4.';
        }
      } else {
        if (state.shineHivPos) {
          shineReason = 'NOT eligible without CXR: CLHIV require a qualifying CXR for 4-month SHINE.';
        } else if (ageMo >= 96) {
          shineReason = 'NOT eligible without CXR: without CXR, SHINE is restricted strictly to age 3 months to < 8 years and HIV-negative.';
        } else {
          shineEligible = true;
          shineReason = 'ELIGIBLE for 4-month SHINE (2HRZE / 2HR) without CXR: age 3 mo to < 8 y, HIV-negative, no danger signs/SAM/asymmetric wheeze.';
        }
      }

      body = `
        <div class="space-y-4">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <!-- Interactive TB Symptom Score (>=11) -->
            <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="text-sm font-extrabold text-slate-900">SA TB Symptom Score (Treat if ≥ 11)</h3>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold ${symRes.treat ? 'bg-rose-100 text-rose-800' : 'bg-teal-100 text-teal-800'}">
                  Score: ${symRes.score} ${symRes.treat ? '• TREAT' : '• MONITOR'}
                </span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                ${TB_SYMPTOMS.map(s => `
                  <label class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition ${state.tbSelected[s.id] ? 'bg-teal-50 border-teal-400 text-teal-950 font-semibold' : 'bg-slate-50/50 border-slate-200 text-slate-700'}">
                    <span class="flex items-center gap-2">
                      <input type="checkbox" ${state.tbSelected[s.id] ? 'checked' : ''} onchange="TB_HIV_CORNER_MODULE.toggleSymptom('${s.id}')" class="accent-teal-600" />
                      <span>${esc(s.label)}</span>
                    </span>
                    <span class="font-mono font-bold text-teal-700">+${s.pts}</span>
                  </label>
                `).join('')}
              </div>
              <div class="rounded-xl p-3 text-xs ${symRes.treat ? 'bg-rose-50 border border-rose-200 text-rose-900' : 'bg-slate-50 border border-slate-200 text-slate-700'}">
                ${esc(symRes.recommendation)}
              </div>
            </div>

            <!-- Interactive TBM Hyponatraemia Calculator (Table 10) -->
            <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="text-sm font-extrabold text-slate-900">TBM Hyponatraemia Calculator (Table 10)</h3>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${hypo.isSevere ? 'bg-rose-100 text-rose-800' : 'bg-teal-100 text-teal-800'}">
                  ${hypo.isSevere ? 'CRITICAL < 120' : 'MAX 8 mmol/L/24 h'}
                </span>
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-[11px] font-bold text-slate-600 mb-1">Weight (kg)</label>
                  <input type="text" inputmode="decimal" min="1" max="100" step="0.1" value="${esc(state.tbmWeightKg)}" onchange="TB_HIV_CORNER_MODULE.setTbmField('tbmWeightKg', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold" />
                </div>
                <div>
                  <label class="block text-[11px] font-bold text-slate-600 mb-1">Serum Na⁺ (mmol/L)</label>
                  <input type="text" inputmode="decimal" min="100" max="139" step="1" value="${esc(state.tbmNa)}" onchange="TB_HIV_CORNER_MODULE.setTbmField('tbmNa', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold" />
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2.5 text-xs">
                <div class="rounded-xl bg-teal-50/70 border border-teal-200 p-2.5">
                  <div class="text-[10px] font-bold uppercase text-teal-800">Na⁺ Deficit (to 140)</div>
                  <div class="text-base font-extrabold font-mono text-slate-900">${hypo.deficitMmol} mmol</div>
                </div>
                <div class="rounded-xl bg-teal-50/70 border border-teal-200 p-2.5">
                  <div class="text-[10px] font-bold uppercase text-teal-800">Correction Time</div>
                  <div class="text-base font-extrabold font-mono text-slate-900">${hypo.timeHours} hours</div>
                </div>
                <div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                  <div class="text-[10px] font-bold uppercase text-slate-600">0.9% NaCl Volume</div>
                  <div class="text-sm font-extrabold font-mono text-slate-900">${hypo.ns09Ml} mL</div>
                </div>
                <div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                  <div class="text-[10px] font-bold uppercase text-slate-600">3% NaCl Volume</div>
                  <div class="text-sm font-extrabold font-mono text-slate-900">${hypo.hs3Ml} mL</div>
                </div>
              </div>
              <div class="rounded-xl p-2.5 text-xs ${hypo.isSevere ? 'bg-rose-50 border border-rose-200 text-rose-900' : 'bg-slate-50 border border-slate-200 text-slate-700'}">
                <strong>Safety Rules:</strong> Target 4 mmol/L/24 h (<strong>MAX 8 mmol/L/24 h</strong>); stop active replacement at <strong>135 mmol/L</strong>. If severe/symptomatic (&lt; 120 or seizures): 3% NaCl bolus <strong>${hypo.severeBolusMinMl}–${hypo.severeBolusMaxMl} mL</strong> (3–5 mL/kg) IV over 1 h.
              </div>
            </div>
          </div>

          <!-- SHINE 4-Month Eligibility Checker -->
          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-extrabold text-slate-900">SHINE 4-Month Regimen (2HRZE / 2HR) Eligibility Checker</h3>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold ${shineEligible ? 'bg-teal-100 text-teal-800' : 'bg-amber-100 text-amber-900'}">
                ${shineEligible ? '4-MONTH SHINE ELIGIBLE' : 'USE 6-MONTH (OR TBM) REGIMEN'}
              </span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 items-center text-xs">
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Age (months)</label>
                <input type="text" inputmode="decimal" min="0" max="216" value="${esc(state.shineAgeMo)}" onchange="TB_HIV_CORNER_MODULE.setShine('shineAgeMo', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-bold" />
              </div>
              <label class="flex items-center gap-2 p-2 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer">
                <input type="checkbox" ${state.shineHasCxr ? 'checked' : ''} onchange="TB_HIV_CORNER_MODULE.setShine('shineHasCxr', this.checked)" class="accent-teal-600" />
                <span>CXR Available</span>
              </label>
              <label class="flex items-center gap-2 p-2 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer">
                <input type="checkbox" ${state.shineHivPos ? 'checked' : ''} onchange="TB_HIV_CORNER_MODULE.setShine('shineHivPos', this.checked)" class="accent-teal-600" />
                <span>Child Living with HIV</span>
              </label>
              <label class="flex items-center gap-2 p-2 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer">
                <input type="checkbox" ${state.shineArtStable ? 'checked' : ''} onchange="TB_HIV_CORNER_MODULE.setShine('shineArtStable', this.checked)" class="accent-teal-600" />
                <span>ART &gt;3m &amp; VL &lt;1000</span>
              </label>
              <label class="flex items-center gap-2 p-2 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer">
                <input type="checkbox" ${state.shineRedFlags ? 'checked' : ''} onchange="TB_HIV_CORNER_MODULE.setShine('shineRedFlags', this.checked)" class="accent-teal-600" />
                <span>SAM / Severe / Resp Smear+</span>
              </label>
            </div>
            <div class="rounded-xl p-3 text-xs ${shineEligible ? 'bg-teal-50 border border-teal-200 text-teal-950' : 'bg-amber-50 border border-amber-200 text-amber-950'}">
              ${esc(shineReason)}
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            ${data.tbGuides.map(g => `
              <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h3 class="text-sm font-extrabold text-slate-900">${esc(g.title)}</h3>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-100 text-teal-800">${esc(g.badge)}</span>
                </div>
                <ul class="list-disc pl-5 space-y-1.5 text-xs text-slate-700 leading-relaxed">
                  ${g.points.map(pt => `<li>${esc(pt)}</li>`).join('')}
                </ul>
                <div class="text-[11px] text-slate-500 pt-1 border-t border-slate-100">Source: ${esc(g.source)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (state.activeTab === 'mcqs') {
      const list = getFilteredMcqs();
      const idx = Math.min(Math.max(0, state.mcqIndex), Math.max(0, list.length - 1));
      const q = list[idx];
      const chosen = q ? state.mcqAnswers[q.id] : undefined;
      const isAnswered = chosen !== undefined;

      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-1.5">
              ${[
                { id: 'all', label: 'All (50)' },
                { id: 'hiv', label: 'HIV / AIDS (25)' },
                { id: 'tb', label: 'Paediatric TB (25)' }, { id: 'due', label: 'Due / Unmastered (' + stats.fcDue + ')' }, { id: 'missed', label: 'Missed (' + stats.mcqMissed + ')' }
              ].map(f => `
                <button type="button" onclick="TB_HIV_CORNER_MODULE.setMcqFilter('${f.id}')"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${state.mcqFilter === f.id ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
                  ${f.label}
                </button>
              `).join('')}
            </div>
            <div class="flex items-center gap-3 text-xs">
              <span class="font-bold text-teal-800">Progress: ${stats.mcqAttempted}/${stats.mcqTotal} (${stats.mcqCorrect} correct • ${stats.mcqAccuracy}%)</span>
              ${stats.mcqAttempted ? `<button type="button" onclick="TB_HIV_CORNER_MODULE.resetMcqs()" class="text-slate-500 hover:text-rose-700 underline font-semibold">Reset</button>` : ''}
            </div>
          </div>

          ${q ? `
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-teal-100 text-teal-800 uppercase">${q.topic === 'hiv' ? 'HIV / AIDS' : 'Paediatric TB'}</span>
                  <span class="text-xs font-bold text-slate-500">${esc(q.subtopic)}</span>
                </div>
                <span class="text-xs font-mono font-bold text-slate-500">Question ${idx + 1} of ${list.length}</span>
              </div>

              <div class="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">${esc(q.stem)}</div>

              <div class="space-y-2.5">
                ${q.options.map((opt, oi) => {
                  const letter = String.fromCharCode(65 + oi);
                  let cls = 'border-slate-200 bg-white hover:border-teal-500 hover:bg-teal-50/30 text-slate-800';
                  let badge = 'bg-slate-100 text-slate-700';
                  if (isAnswered) {
                    if (oi === q.correct) {
                      cls = 'border-emerald-500 bg-emerald-50/70 text-emerald-950';
                      badge = 'bg-emerald-600 text-white';
                    } else if (oi === chosen) {
                      cls = 'border-rose-400 bg-rose-50/70 text-rose-950';
                      badge = 'bg-rose-600 text-white';
                    } else {
                      cls = 'border-slate-200 bg-slate-50/60 text-slate-600';
                    }
                  }
                  return `
                    <div class="rounded-xl border transition ${cls}">
                      <button type="button" onclick="TB_HIV_CORNER_MODULE.answerMcq('${q.id}', ${oi})"
                        class="w-full text-left p-3.5 flex items-start gap-3">
                        <span class="w-6 h-6 rounded-md text-xs font-extrabold inline-flex items-center justify-center shrink-0 ${badge}">${letter}</span>
                        <span class="text-xs sm:text-sm leading-relaxed">${esc(opt)}</span>
                      </button>
                      ${isAnswered && q.optionBlurbs && q.optionBlurbs[oi] ? `
                        <div class="px-3.5 pb-3 pt-0 ml-9 text-xs leading-relaxed ${oi === q.correct ? 'text-emerald-900 font-medium' : 'text-slate-600'}">
                          ${esc(q.optionBlurbs[oi])}
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>

              ${isAnswered ? `
                <div class="rounded-xl bg-teal-50/80 border border-teal-200 px-3.5 py-2.5 text-xs text-teal-950 flex flex-wrap items-center justify-between gap-2">
                  <span><strong>Guideline Reference:</strong> ${esc(q.reference)}</span>
                  <span class="font-bold">${chosen === q.correct ? 'Correct Answer' : 'Review Option Blurbs Above'}</span>
                </div>
              ` : ''}

              <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                <button type="button" onclick="TB_HIV_CORNER_MODULE.stepMcq(-1)" ${idx === 0 ? 'disabled' : ''}
                  class="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40">← Previous</button>
                <div class="flex flex-wrap gap-1 justify-center max-w-md">
                  ${list.map((item, bi) => {
                    const ans = state.mcqAnswers[item.id];
                    let dotCls = 'bg-slate-100 text-slate-600 border-slate-200';
                    if (ans !== undefined) {
                      dotCls = ans === item.correct ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-rose-100 text-rose-800 border-rose-300';
                    }
                    if (bi === idx) dotCls += ' ring-2 ring-teal-600';
                    return `<button type="button" onclick="TB_HIV_CORNER_MODULE.jumpMcq(${bi})" class="w-6 h-6 rounded text-[10px] font-bold border ${dotCls}">${bi + 1}</button>`;
                  }).join('')}
                </div>
                <button type="button" onclick="TB_HIV_CORNER_MODULE.stepMcq(1)" ${idx >= list.length - 1 ? 'disabled' : ''}
                  class="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold disabled:opacity-40">Next →</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    } else if (state.activeTab === 'flashcards') {
      const fcs = getFilteredFlashcards();
      const idx = Math.min(Math.max(0, state.fcIndex), Math.max(0, fcs.length - 1));
      const fc = fcs[idx];
      const isMastered = fc ? !!state.fcMastered[fc.id] : false;

      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-1.5">
              ${[
                { id: 'all', label: 'All (50)' },
                { id: 'hiv', label: 'HIV / AIDS (25)' },
                { id: 'tb', label: 'Paediatric TB (25)' }
              ].map(f => `
                <button type="button" onclick="TB_HIV_CORNER_MODULE.setFcFilter('${f.id}')"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${state.fcFilter === f.id ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
                  ${f.label}
                </button>
              `).join('')}
            </div>
            <div class="text-xs font-bold text-teal-800">Mastered: ${stats.fcMastered}/${stats.fcTotal}</div>
          </div>

          ${fc ? `
            <div class="max-w-2xl mx-auto space-y-3">
              <button type="button" onclick="TB_HIV_CORNER_MODULE.flipFc()"
                class="w-full text-left rounded-2xl border-2 ${state.fcFlipped ? 'border-teal-500 bg-teal-50/40' : 'border-slate-200 bg-white'} p-6 sm:p-8 shadow-sm min-h-[220px] flex flex-col justify-between transition hover:border-teal-400">
                <div class="flex items-center justify-between gap-2 w-full">
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-teal-100 text-teal-800 uppercase">${fc.topic === 'hiv' ? 'HIV / AIDS' : 'Paediatric TB'} • ${esc(fc.source)}</span>
                  <span class="text-xs font-mono text-slate-500">Card ${idx + 1} / ${fcs.length}</span>
                </div>
                <div class="my-5">
                  <div class="text-[11px] font-bold uppercase tracking-wider text-teal-700 mb-1.5">${state.fcFlipped ? 'Clinical Answer' : 'Question — Tap Card to Reveal'}</div>
                  <div class="text-base sm:text-lg font-extrabold text-slate-900 leading-relaxed">${esc(state.fcFlipped ? fc.a : fc.q)}</div>
                </div>
                <div class="text-xs text-slate-500 flex items-center justify-between w-full">
                  <span>${state.fcFlipped ? 'Tap to show question again' : 'Tap anywhere on card to flip'}</span>
                  ${isMastered ? '<span class="font-bold text-emerald-700">✓ Mastered</span>' : ''}
                </div>
              </button>

              <div class="flex flex-wrap items-center justify-between gap-2">
                <button type="button" onclick="TB_HIV_CORNER_MODULE.stepFc(-1)" ${idx === 0 ? 'disabled' : ''}
                  class="px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40">← Previous</button>
                <button type="button" onclick="TB_HIV_CORNER_MODULE.toggleMastered('${fc.id}')"
                  class="px-4 py-2 rounded-xl text-xs font-bold transition ${isMastered ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-teal-50 text-teal-800 border border-teal-300 hover:bg-teal-100'}">
                  ${isMastered ? '✓ Mastered (Click to Unmark)' : 'Mark as Mastered'}
                </button>
                <button type="button" onclick="TB_HIV_CORNER_MODULE.stepFc(1)" ${idx >= fcs.length - 1 ? 'disabled' : ''}
                  class="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold disabled:opacity-40">Next →</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    return `
      <div class="space-y-5">
        <div class="bg-slate-900 text-white rounded-2xl p-5 shadow-sm border border-slate-800">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-teal-300">SA NDoH Jan 2026 HIV • Sep 2024 Paediatric TB</div>
              <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5">TB &amp; HIV Corner</h2>
              <p class="text-xs sm:text-sm text-slate-300 mt-1">Bedside guidelines, TB Symptom Score &amp; SHINE/TBM calculators, and 50 high-yield flashcards. All HIV &amp; TB MCQs now live in the main MCQ Question Bank.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="HUB.navigate('mcq-bank'); HUB.openMcqCategory('hiv-tb');" class="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition">HIV &amp; TB MCQs →</button>
              <button type="button" onclick="TB_HIV_CORNER_MODULE.setTab('flashcards')" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-teal-200 border border-teal-500/40 text-xs font-bold transition">50 Flashcards</button>
            </div>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
          ${tabs.map(t => `
            <button type="button" onclick="TB_HIV_CORNER_MODULE.setTab('${t.id}')"
              class="px-3 py-2 rounded-lg text-xs font-bold transition ${state.activeTab === t.id ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
              ${esc(t.label)}
            </button>
          `).join('')}
        </div>

        ${body}
      </div>
    `;
  }

  window.TB_HIV_CORNER_MODULE = {
    renderView,
    calcTbSymptomScore,
    calcTbmHyponatraemia,
    calcCounahanEgfr,
    getSummaryStats,
    setTab(t) { state.activeTab = t; rerender(); },
    setEgfrField(k, v) { state[k] = String(v); rerender(); },
    toggleSymptom(id) { state.tbSelected[id] = !state.tbSelected[id]; rerender(); },
    setTbmField(k, v) { state[k] = String(v); rerender(); },
    setShine(k, v) { state[k] = v; rerender(); },
    setMcqFilter(f) { state.mcqFilter = f; state.mcqIndex = 0; rerender(); },
    answerMcq(id, oi) { state.mcqAnswers[id] = oi; saveProgress(); rerender(); },
    stepMcq(d) {
      const list = getFilteredMcqs();
      state.mcqIndex = Math.min(Math.max(0, state.mcqIndex + d), Math.max(0, list.length - 1));
      rerender();
    },
    jumpMcq(i) { state.mcqIndex = i; rerender(); },
    resetMcqs() { state.mcqAnswers = {}; saveProgress(); rerender(); },
    setFcFilter(f) { state.fcFilter = f; state.fcIndex = 0; state.fcFlipped = false; rerender(); },
    flipFc() { state.fcFlipped = !state.fcFlipped; rerender(); },
    stepFc(d) {
      const fcs = getFilteredFlashcards();
      state.fcIndex = Math.min(Math.max(0, state.fcIndex + d), Math.max(0, fcs.length - 1));
      state.fcFlipped = false;
      rerender();
    },
    toggleMastered(id) { state.fcMastered[id] = !state.fcMastered[id]; saveProgress(); rerender(); },
    openMissedQueue() {
      state.activeTab = 'mcqs';
      state.mcqFilter = 'missed';
      state.mcqIndex = 0;
      if (window.HUB && typeof window.HUB.navigate === 'function') window.HUB.navigate('tb-hiv-corner');
      else rerender();
    },
    openDueFlashcards() {
      state.activeTab = 'flashcards';
      state.fcFilter = 'due';
      state.fcIndex = 0;
      state.fcFlipped = false;
      if (window.HUB && typeof window.HUB.navigate === 'function') window.HUB.navigate('tb-hiv-corner');
      else rerender();
    }
  };
})();
