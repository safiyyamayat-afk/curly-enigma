/* ==========================================================================
   Mayat Study Hub v26.0 — Growth & OFC Curve Detective
   (window.GROWTH_DETECTIVE_MODULE)
   Plots serial anthropometric dots on WHO-style centile curves (3rd, 15th, 50th,
   85th, 97th) and trains 20-second pattern recognition & workup selection.
   Zero Raw LaTeX • Clean Unicode • Teal Theme
   ========================================================================== */
(function () {
  'use strict';

  const CASES = [
    {
      id: 'hydrocephalus_tbm',
      metric: 'Head Circumference (OFC) — 0 to 18 Months',
      points: [18, 22, 42, 68, 88, 94], // y-axis percentile equivalent (0–100)
      ages: ['Birth', '3m', '6m', '9m', '12m', '15m'],
      stem: 'A 15-month-old infant with persistent vomiting and irritability has serial OFC measurements plotted below.',
      options: [
        'Benign familial macrocephaly — reassure and discharge.',
        'Crossing OFC centiles upward (> 2 major centile lines) — progressive hydrocephalus (exclude TBM, aqueductal stenosis, or intracranial mass) → urgent neuroimaging & fundoscopy.',
        'Craniosynostosis — premature suture fusion.',
        'Constitutional growth acceleration — no investigation needed.'
      ],
      correct: 1,
      blurb: 'Upward crossing of ≥ 2 major OFC centile lines is a classic red flag for progressive hydrocephalus (especially TBM or obstructive hydrocephalus in SA paediatrics) or subdural effusion/tumour.'
    },
    {
      id: 'complementary_faltering',
      metric: 'Weight-for-Age — 0 to 18 Months',
      points: [52, 50, 48, 28, 12, 5],
      ages: ['Birth', '3m', '6m', '9m', '12m', '15m'],
      stem: 'Weight-for-age tracks along the 50th centile until 6 months, then drops steeply across centiles while length remains on the 50th centile.',
      options: [
        'Growth hormone deficiency (length drops first).',
        'Inadequate complementary feeding / caloric intake, chronic diarrhoea, or occult TB/HIV starting around weaning (6 months) — take feeding/TB/HIV history & screen.',
        'Achondroplasia.',
        'Normal physiological catch-down growth.'
      ],
      correct: 1,
      blurb: 'Weight falling across centiles from 6 months while length is preserved points to acute/subacute nutritional inadequacy at weaning, malabsorption, or chronic infection (HIV/TB).'
    },
    {
      id: 'hypothyroid_short',
      metric: 'Height-for-Age & Weight-for-Age — 2 to 7 Years',
      points: [45, 42, 25, 12, 4, 2],
      ages: ['2y', '3y', '4y', '5y', '6y', '7y'],
      stem: 'A 7-year-old boy’s HEIGHT-for-age has fallen from the 45th to below the 3rd centile while his WEIGHT-for-age remained on the 50th centile. He is constipated and lethargic.',
      options: [
        'Primary nutritional marasmus.',
        'Familial short stature (tracks steadily on a low centile without crossing downward).',
        'Endocrine short stature (Hypothyroidism or GH deficiency) — height falls while weight is preserved/elevated → check TSH, Free T4, IGF-1 & bone age.',
        'Coeliac disease (weight falls before height).'
      ],
      correct: 2,
      blurb: 'When HEIGHT crosses downward while WEIGHT stays normal or rises, think ENDOCRINE (hypothyroidism, GH deficiency, Cushing syndrome) — unlike nutritional/GI causes where weight drops first.'
    },
    {
      id: 'microcephaly_torches',
      metric: 'Head Circumference (OFC) — Birth to 12 Months',
      points: [2, 2, 1, 1, 1, 1],
      ages: ['Birth', '2m', '4m', '6m', '9m', '12m'],
      stem: 'An infant born small for gestational age has OFC consistently well below the 3rd centile (Z < -3) from birth with developmental delay.',
      options: [
        'Congenital microcephaly (TORCH/CMV/Zika, genetic/chromosomal, or severe HIE) — check congenital CMV PCR, neuroimaging, audiology & ophthalmology.',
        'Acquired hydrocephalus.',
        'Nutritional rickets.',
        'Benign external hydrocephalus.'
      ],
      correct: 0,
      blurb: 'Primary microcephaly present from birth (< 3rd centile / < -3 SD) requires TORCH (especially congenital CMV), genetic/chromosomal, and neurodevelopmental evaluation.'
    }
  ];

  const state = {
    caseIdx: 0,
    chosen: null,
    score: 0,
    attempts: 0,
    secondsLeft: 20,
    timerId: null
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  function startTimer() {
    stopTimer();
    state.secondsLeft = 20;
    state.timerId = setInterval(() => {
      if (state.chosen !== null) { stopTimer(); return; }
      state.secondsLeft = Math.max(0, state.secondsLeft - 1);
      const el = document.getElementById('growthTimerBadge');
      if (el) el.textContent = `${state.secondsLeft}s`;
      if (state.secondsLeft === 0) stopTimer();
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
  }

  function answer(oi) {
    if (state.chosen !== null) return;
    stopTimer();
    const c = CASES[state.caseIdx];
    state.chosen = oi;
    state.attempts++;
    if (oi === c.correct) state.score++;
    rerender();
  }

  function nextCase() {
    state.caseIdx = (state.caseIdx + 1) % CASES.length;
    state.chosen = null;
    startTimer();
    rerender();
  }

  function renderSvgChart(c) {
    const w = 360, h = 190, padL = 34, padR = 14, padT = 16, padB = 26;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const yForPct = (pct) => padT + plotH - (pct / 100) * plotH;
    const xForIdx = (i) => padL + (i / (c.points.length - 1)) * plotW;

    const centiles = [
      { label: '97th', pct: 95, dash: '3,3', col: '#94a3b8' },
      { label: '85th', pct: 80, dash: '2,3', col: '#cbd5e1' },
      { label: '50th', pct: 50, dash: '', col: '#64748b' },
      { label: '15th', pct: 20, dash: '2,3', col: '#cbd5e1' },
      { label: '3rd', pct: 5, dash: '3,3', col: '#94a3b8' }
    ];

    const polyPts = c.points.map((p, i) => `${xForIdx(i).toFixed(1)},${yForPct(p).toFixed(1)}`).join(' ');

    return `
      <svg viewBox="0 0 ${w} ${h}" class="w-full max-w-lg mx-auto bg-slate-50/70 rounded-xl border border-slate-200" role="img" aria-label="Serial growth centile chart">
        ${centiles.map(ct => {
          const y = yForPct(ct.pct);
          return `
            <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${ct.col}" stroke-width="${ct.pct === 50 ? 1.5 : 1}" stroke-dasharray="${ct.dash}" />
            <text x="${padL - 4}" y="${y + 3}" text-anchor="end" font-size="8.5" font-weight="700" fill="#64748b">${ct.label}</text>
          `;
        }).join('')}
        <polyline fill="none" stroke="#0d9488" stroke-width="2.5" points="${polyPts}" />
        ${c.points.map((p, i) => {
          const x = xForIdx(i);
          const y = yForPct(p);
          return `
            <circle cx="${x}" cy="${y}" r="4.5" fill="#0f766e" stroke="#ffffff" stroke-width="1.5" />
            <text x="${x}" y="${h - 8}" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">${esc(c.ages[i])}</text>
          `;
        }).join('')}
      </svg>
    `;
  }

  function renderView() {
    const c = CASES[state.caseIdx];
    const isAnswered = state.chosen !== null;

    return `
      <div class="space-y-5">
        <div class="bg-slate-900 text-white rounded-2xl p-5 shadow-sm border border-slate-800">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-teal-300">20-Second Pattern Recognition • WHO Centiles</div>
              <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5">Growth &amp; OFC Curve Detective</h2>
              <p class="text-xs sm:text-sm text-slate-300 mt-1">Spot upward OFC crossing (TBM/hydrocephalus), weaning faltering, endocrine short stature, and primary microcephaly.</p>
            </div>
            <div class="flex items-center gap-2">
              <span id="growthTimerBadge" class="px-3 py-1.5 rounded-xl bg-teal-900/80 border border-teal-500/40 text-teal-200 font-mono text-xs font-extrabold">${state.secondsLeft}s</span>
              <span class="px-3 py-1.5 rounded-xl bg-slate-800 text-xs font-bold">Score ${state.score}/${state.attempts}</span>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-extrabold uppercase text-teal-800">${esc(c.metric)}</span>
            <span class="text-xs font-mono text-slate-500">Curve ${state.caseIdx + 1}/${CASES.length}</span>
          </div>

          ${renderSvgChart(c)}

          <p class="text-xs sm:text-sm font-bold text-slate-900">${esc(c.stem)}</p>

          <div class="space-y-2">
            ${c.options.map((opt, oi) => {
              let cls = 'border-slate-200 bg-white hover:border-teal-500 text-slate-800';
              if (isAnswered) {
                if (oi === c.correct) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                else if (oi === state.chosen) cls = 'border-rose-400 bg-rose-50 text-rose-950';
              }
              return `
                <button type="button" onclick="GROWTH_DETECTIVE_MODULE.answer(${oi})" class="w-full text-left px-3.5 py-2.5 rounded-xl border text-xs transition ${cls}">
                  <span class="font-extrabold mr-1.5">${String.fromCharCode(65 + oi)}.</span>${esc(opt)}
                </button>
              `;
            }).join('')}
          </div>

          ${isAnswered ? `
            <div class="rounded-xl bg-teal-50 border border-teal-200 p-3.5 text-xs text-slate-800 space-y-2">
              <div><strong class="text-teal-900">${state.chosen === c.correct ? 'Correct!' : 'Review:'}</strong> ${esc(c.blurb)}</div>
              <button type="button" onclick="GROWTH_DETECTIVE_MODULE.nextCase()" class="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold">Next Growth Curve →</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  window.GROWTH_DETECTIVE_MODULE = {
    renderView,
    answer,
    nextCase,
    getCases() { return CASES; }
  };
})();
