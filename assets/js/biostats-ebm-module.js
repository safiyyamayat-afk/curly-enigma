/* ============================================================================
 * MAYAT STUDY HUB v28.0 — BIOSTATISTICS & CRITICAL APPRAISAL (CMSA FCPAED)
 * Interactive 2×2 Diagnostic & Trial Calculator (Sens/Spec/PPV/NPV/LR/NNT/NNH)
 * + CMSA FCPaed Written & Viva Rapid Appraisal Drills
 * ============================================================================ */
(function () {
  'use strict';

  const ui = {
    tab: 'calc2x2', // calc2x2 | drill | cheatsheet
    mode: 'diagnostic', // diagnostic | trial
    a: '85', // TP or Tx Event
    b: '15', // FP or Tx No-Event
    c: '10', // FN or Ctrl Event
    d: '90', // TN or Ctrl No-Event
    drillIdx: 0,
    drillRevealed: false
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function n0(v) {
    const x = Number(String(v == null ? '' : v).replace(',', '.'));
    return (Number.isFinite(x) && x >= 0) ? x : 0;
  }

  function calc2x2(aIn, bIn, cIn, dIn) {
    const a = n0(aIn), b = n0(bIn), c = n0(cIn), d = n0(dIn);
    const total = a + b + c + d;
    // Diagnostic metrics (a=TP, b=FP, c=FN, d=TN)
    const sens = (a + c) > 0 ? +((a / (a + c)) * 100).toFixed(1) : 0;
    const spec = (b + d) > 0 ? +((d / (b + d)) * 100).toFixed(1) : 0;
    const ppv  = (a + b) > 0 ? +((a / (a + b)) * 100).toFixed(1) : 0;
    const npv  = (c + d) > 0 ? +((d / (c + d)) * 100).toFixed(1) : 0;
    const prev = total > 0 ? +(((a + c) / total) * 100).toFixed(1) : 0;
    const lrPos = (1 - spec / 100) > 0 ? +((sens / 100) / (1 - spec / 100)).toFixed(2) : null;
    const lrNeg = (spec / 100) > 0 ? +((1 - sens / 100) / (spec / 100)).toFixed(2) : null;

    // Trial / Cohort metrics (a=Tx Event, b=Tx NoEvent, c=Ctrl Event, d=Ctrl NoEvent)
    const eer = (a + b) > 0 ? a / (a + b) : 0;
    const cer = (c + d) > 0 ? c / (c + d) : 0;
    const rr  = cer > 0 ? +(eer / cer).toFixed(2) : null;
    const arr = +(cer - eer).toFixed(4); // positive = benefit
    const rrr = cer > 0 ? +(((cer - eer) / cer) * 100).toFixed(1) : null;
    const nnt = arr !== 0 ? Math.ceil(Math.abs(1 / arr)) : null;
    const nntLabel = arr > 0 ? `NNT = ${nnt}` : (arr < 0 ? `NNH = ${nnt}` : 'No difference');
    const or  = (b * c) > 0 ? +((a * d) / (b * c)).toFixed(2) : null;

    return {
      a, b, c, d, total,
      sens, spec, ppv, npv, prev, lrPos, lrNeg,
      eerPct: +(eer * 100).toFixed(1), cerPct: +(cer * 100).toFixed(1),
      rr, rrr, arrPct: +(arr * 100).toFixed(1), nnt, nntLabel, or
    };
  }

  const DRILLS = [
    {
      q: 'A new rapid RSV test has Sensitivity 90% and Specificity 95%. If you run it in summer when RSV prevalence is 2% vs. winter when prevalence is 40%, what happens to Sensitivity, Specificity, PPV, and NPV?',
      a: 'Sensitivity (90%) and Specificity (95%) are intrinsic test properties and DO NOT change with prevalence. However, PPV rises dramatically in winter (high prevalence) and drops in summer (more false positives), while NPV is higher in summer and falls slightly in winter.'
    },
    {
      q: 'In an RCT of early LISA surfactant vs CPAP alone, BPD/death occurred in 18% of the LISA group (EER) vs 28% of the control group (CER), RR = 0.64 (95% CI 0.45–0.91). Calculate ARR, RRR, and NNT, and state whether it is statistically significant.',
      a: 'ARR = 28% − 18% = 10% (0.10). RRR = (28 − 18) / 28 = 35.7% (or 1 − 0.64 = 36%). NNT = 1 / 0.10 = 10 patients need LISA to prevent 1 BPD/death. Statistically significant because the 95% CI for RR (0.45–0.91) does NOT cross 1.0.'
    },
    {
      q: 'When do you use a Mann–Whitney U test vs an unpaired Student t-test, and what about paired non-parametric data?',
      a: 'Unpaired t-test: 2 independent groups, normally distributed continuous data (mean ± SD). Mann–Whitney U: 2 independent groups, skewed/ordinal data (median & IQR). Paired t-test: same group before/after (normal). Wilcoxon signed-rank: same group before/after (skewed).'
    },
    {
      q: 'What is the difference between Type I error (α), Type II error (β), and Power — and how do you reduce Type II error?',
      a: 'Type I error (α, usually 0.05): rejecting a true null hypothesis (false positive). Type II error (β, usually 0.20): failing to reject a false null hypothesis (false negative / underpowered study). Power = 1 − β (usually ≥ 80%). Reduce β (increase power) by increasing sample size (n), increasing effect size, or reducing measurement variability.'
    },
    {
      q: 'Explain Lead-Time Bias vs Length-Time Bias in paediatric screening programmes (e.g., congenital hypothyroidism or universal newborn hearing screening).',
      a: 'Lead-time bias: earlier diagnosis makes survival time look longer from diagnosis without actually delaying death. Length-time bias: screening preferentially detects slower-progressing, less aggressive disease because rapidly fatal cases present clinically between screening intervals.'
    },
    {
      q: 'In a Kaplan–Meier survival curve with Hazard Ratio (HR) = 0.72 (95% CI 0.50–1.04, p = 0.08), what is the correct CMSA interpretation?',
      a: 'The 95% CI (0.50–1.04) crosses 1.0 (null value for HR/RR/OR) and p > 0.05, so there is NO statistically significant difference in time-to-event between the two groups (possible Type II error if sample size is small).'
    }
  ];

  function renderView() {
    const r = calc2x2(ui.a, ui.b, ui.c, ui.d);
    const tabs = [
      { id: 'calc2x2', label: '1. 2×2 Calculator (NNT / Sens / Spec)' },
      { id: 'drill', label: '2. CMSA Rapid Drill' },
      { id: 'cheatsheet', label: '3. Tests, Bias & CI Guide' }
    ];

    let body = '';
    if (ui.tab === 'calc2x2') {
      const isDiag = ui.mode === 'diagnostic';
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">Interactive 2×2 Table Calculator</h3>
              <p class="text-slate-500">Switch between Diagnostic Accuracy (Sens/Spec/PPV/NPV/LR) and Clinical Trial (RR/ARR/RRR/NNT/OR)</p>
            </div>
            <div class="inline-flex rounded-xl bg-slate-100 p-1 font-bold">
              <button type="button" onclick="BIOSTATS_EBM_MODULE.setMode('diagnostic')" class="px-3 py-1 rounded-lg ${isDiag ? 'bg-teal-700 text-white' : 'text-slate-700'}">Diagnostic Test</button>
              <button type="button" onclick="BIOSTATS_EBM_MODULE.setMode('trial')" class="px-3 py-1 rounded-lg ${!isDiag ? 'bg-teal-700 text-white' : 'text-slate-700'}">RCT / Cohort (NNT)</button>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label class="p-3 rounded-xl bg-teal-50 border border-teal-200 space-y-1">
              <span class="font-extrabold text-teal-900">${isDiag ? 'a: True Positive (TP)' : 'a: Tx Event'}</span>
              <input type="number" inputmode="decimal" step="1" min="0" value="${esc(ui.a)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="BIOSTATS_EBM_MODULE.setCell('a', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-teal-300 bg-white font-mono font-extrabold text-sm" />
            </label>
            <label class="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
              <span class="font-extrabold text-amber-900">${isDiag ? 'b: False Positive (FP)' : 'b: Tx No Event'}</span>
              <input type="number" inputmode="decimal" step="1" min="0" value="${esc(ui.b)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="BIOSTATS_EBM_MODULE.setCell('b', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-amber-300 bg-white font-mono font-extrabold text-sm" />
            </label>
            <label class="p-3 rounded-xl bg-rose-50 border border-rose-200 space-y-1">
              <span class="font-extrabold text-rose-900">${isDiag ? 'c: False Negative (FN)' : 'c: Ctrl Event'}</span>
              <input type="number" inputmode="decimal" step="1" min="0" value="${esc(ui.c)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="BIOSTATS_EBM_MODULE.setCell('c', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-rose-300 bg-white font-mono font-extrabold text-sm" />
            </label>
            <label class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span class="font-extrabold text-slate-800">${isDiag ? 'd: True Negative (TN)' : 'd: Ctrl No Event'}</span>
              <input type="number" inputmode="decimal" step="1" min="0" value="${esc(ui.d)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="BIOSTATS_EBM_MODULE.setCell('d', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono font-extrabold text-sm" />
            </label>
          </div>

          ${isDiag ? `
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              <div class="p-3 rounded-xl bg-teal-50 border border-teal-200"><div class="text-teal-700 font-bold">Sensitivity</div><div class="text-xl font-extrabold text-teal-950">${r.sens}%</div><div class="text-[10px] text-teal-800">a / (a+c) • SnNOut</div></div>
              <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-indigo-700 font-bold">Specificity</div><div class="text-xl font-extrabold text-indigo-950">${r.spec}%</div><div class="text-[10px] text-indigo-800">d / (b+d) • SpPIn</div></div>
              <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-emerald-700 font-bold">PPV</div><div class="text-xl font-extrabold text-emerald-950">${r.ppv}%</div><div class="text-[10px] text-emerald-800">a / (a+b)</div></div>
              <div class="p-3 rounded-xl bg-sky-50 border border-sky-200"><div class="text-sky-700 font-bold">NPV</div><div class="text-xl font-extrabold text-sky-950">${r.npv}%</div><div class="text-[10px] text-sky-800">d / (c+d)</div></div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-600 font-bold">LR+ / LR−</div><div class="text-lg font-extrabold text-slate-900">${r.lrPos ?? '∞'} / ${r.lrNeg ?? '0'}</div><div class="text-[10px] text-slate-500">LR+ &gt;10 rules in</div></div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-600 font-bold">Prevalence</div><div class="text-xl font-extrabold text-slate-900">${r.prev}%</div><div class="text-[10px] text-slate-500">N = ${r.total}</div></div>
            </div>
          ` : `
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              <div class="p-3 rounded-xl bg-teal-50 border border-teal-200"><div class="text-teal-700 font-bold">EER (Tx)</div><div class="text-xl font-extrabold text-teal-950">${r.eerPct}%</div><div class="text-[10px] text-teal-800">a / (a+b)</div></div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-600 font-bold">CER (Ctrl)</div><div class="text-xl font-extrabold text-slate-900">${r.cerPct}%</div><div class="text-[10px] text-slate-500">c / (c+d)</div></div>
              <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-indigo-700 font-bold">Relative Risk (RR)</div><div class="text-xl font-extrabold text-indigo-950">${r.rr ?? '—'}</div><div class="text-[10px] text-indigo-800">EER / CER</div></div>
              <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-emerald-700 font-bold">RRR</div><div class="text-xl font-extrabold text-emerald-950">${r.rrr != null ? r.rrr + '%' : '—'}</div><div class="text-[10px] text-emerald-800">(CER−EER)/CER</div></div>
              <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-amber-800 font-bold">ARR</div><div class="text-xl font-extrabold text-amber-950">${r.arrPct}%</div><div class="text-[10px] text-amber-800">CER − EER</div></div>
              <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-800 font-bold">1 / ARR</div><div class="text-lg font-extrabold text-rose-950">${esc(r.nntLabel)}</div><div class="text-[10px] text-rose-800">OR = ${r.or ?? '—'}</div></div>
            </div>
          `}
        </div>
      `;
    } else if (ui.tab === 'drill') {
      const d = DRILLS[ui.drillIdx % DRILLS.length];
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 text-xs">
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 font-bold">CMSA Drill ${ui.drillIdx + 1} / ${DRILLS.length}</span>
            <div class="flex gap-1.5">
              <button type="button" onclick="BIOSTATS_EBM_MODULE.stepDrill(-1)" class="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold">← Prev</button>
              <button type="button" onclick="BIOSTATS_EBM_MODULE.stepDrill(1)" class="px-3 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-bold">Next →</button>
            </div>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-900 leading-relaxed">${esc(d.q)}</div>
          ${ui.drillRevealed ? `
            <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 leading-relaxed"><strong>CMSA Model Answer:</strong> ${esc(d.a)}</div>
          ` : `
            <button type="button" onclick="BIOSTATS_EBM_MODULE.revealDrill()" class="px-4 py-2 rounded-xl bg-slate-900 text-white font-extrabold">Reveal Model Answer</button>
          `}
        </div>
      `;
    } else {
      body = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-1.5">
            <div class="font-extrabold text-slate-900">Statistical Test Selector (CMSA Classic)</div>
            <ul class="list-disc pl-4 space-y-1 text-slate-700">
              <li><strong>2 groups, normal continuous:</strong> Unpaired t-test (paired t-test if before/after).</li>
              <li><strong>2 groups, skewed/ordinal:</strong> Mann–Whitney U (Wilcoxon signed-rank if paired).</li>
              <li><strong>≥ 3 groups, normal vs skewed:</strong> One-way ANOVA vs Kruskal–Wallis.</li>
              <li><strong>Categorical proportions:</strong> Chi-square (χ²) — use Fisher's Exact if expected cell &lt; 5; McNemar for paired.</li>
              <li><strong>Correlation:</strong> Pearson r (normal linear) vs Spearman ρ (non-parametric).</li>
              <li><strong>Time-to-event:</strong> Kaplan–Meier curve + Log-rank test + Cox Proportional Hazards (Hazard Ratio).</li>
            </ul>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-1.5">
            <div class="font-extrabold text-slate-900">Confidence Intervals, Study Designs &amp; Bias</div>
            <ul class="list-disc pl-4 space-y-1 text-slate-700">
              <li><strong>95% CI Null Lines:</strong> Difference (ARR, Mean diff) crosses <strong>0</strong> = not significant. Ratio (RR, OR, HR) crosses <strong>1.0</strong> = not significant.</li>
              <li><strong>Cohort vs Case-Control:</strong> Cohort gives Incidence &amp; Relative Risk (RR); Case-Control gives Odds Ratio (OR, approximates RR only if rare disease &lt; 10%).</li>
              <li><strong>Intention-to-Treat (ITT) vs Per-Protocol:</strong> ITT preserves randomisation and avoids attrition bias; Per-Protocol can overestimate benefit.</li>
              <li><strong>Bias Traps:</strong> Selection (Berkson), Recall (case-control), Hawthorne (being observed), Lead-time &amp; Length-time (screening), Confounding (controlled by randomisation, stratification, regression).</li>
            </ul>
          </div>
        </div>
      `;
    }

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center gap-2">
          <h2 class="text-xl font-extrabold text-slate-900">Biostatistics &amp; Critical Appraisal (CMSA FCPaed)</h2>
          ${window.PATIENT_CTX ? window.PATIENT_CTX.auditBadge('CMSA FCPaed Biostatistics & EBM Standards', 'Dec 2026') : ''}
        </div>
        <div class="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          ${tabs.map(t => `
            <button type="button" onclick="BIOSTATS_EBM_MODULE.setTab('${t.id}')" class="px-3 py-2 rounded-xl text-xs font-bold transition ${ui.tab === t.id ? 'bg-teal-700 text-white shadow' : 'text-slate-700 hover:bg-slate-100'}">${esc(t.label)}</button>
          `).join('')}
        </div>
        ${body}
      </div>
    `;
  }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') window.HUB.renderCurrentView();
  }

  window.BIOSTATS_EBM_MODULE = {
    renderView,
    setTab(t) { ui.tab = t; rerender(); },
    setMode(m) { ui.mode = m; rerender(); },
    setCell(k, v) { ui[k] = v; rerender(); },
    stepDrill(d) { ui.drillIdx = (ui.drillIdx + d + DRILLS.length) % DRILLS.length; ui.drillRevealed = false; rerender(); },
    revealDrill() { ui.drillRevealed = true; rerender(); },
    calc2x2
  };
})();
