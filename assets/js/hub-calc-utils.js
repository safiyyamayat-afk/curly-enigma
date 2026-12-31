/* Mayat Study Hub v34.0 — Shared Clinical Math Safety Guardrails & Verified AI Config */
(function () {
  'use strict';

  const ALTITUDE_BAROMETRIC = {
    jhb: { id: 'jhb', label: 'Johannesburg / Highveld (~1,750 m)', pbMinusPh2o: 578, patm: 625 },
    sea: { id: 'sea', label: 'Sea Level (Coastal SA)', pbMinusPh2o: 713, patm: 760 }
  };

  function safeNum(val, min, max) {
    if (val === '' || val === null || val === undefined) return null;
    const n = Number(String(val).replace(',', '.').trim());
    if (!Number.isFinite(n)) return null;
    if (min !== undefined && n < min) return null;
    if (max !== undefined && n > max) return null;
    return n;
  }

  function safeDiv(num, den, fallback = null) {
    const a = Number(num);
    const b = Number(den);
    if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) return fallback;
    const r = a / b;
    return Number.isFinite(r) ? r : fallback;
  }

  function requireWeight(val, minKg = 0.4, maxKg = 130) {
    const w = safeNum(val, minKg, maxKg);
    if (w === null) {
      return { valid: false, error: `Enter a valid patient weight (${minKg}–${maxKg} kg) — no silent default assumed.` };
    }
    return { valid: true, weightKg: w };
  }

  // Verified live AI model IDs shared across AI Tutor, Scanner, Real Time PT & Study Guide Engine
  const AI_CONFIG = {
    geminiDefault: 'gemini-2.5-flash',
    geminiFastChain: ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.5-pro'],
    geminiDeepChain: ['gemini-2.5-pro', 'gemini-2.5-flash', 'gemini-2.0-flash'],
    claudeDefault: 'claude-sonnet-4-20250514',
    openaiDefault: 'gpt-4o'
  };


  function _escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function sourceBadge(sourcesText) {
    if (!sourcesText) return '';
    return `<div class="v39-source-footer" role="note" aria-label="Clinical Guideline Sources"><span class="v39-source-dot" aria-hidden="true"></span><span>${_escHtml(sourcesText)}</span></div>`;
  }

  function calcWorkingBox(steps, caps) {
    const list = Array.isArray(steps) ? steps.filter(Boolean) : [];
    const capList = Array.isArray(caps) ? caps.filter(Boolean) : [];
    if (!list.length && !capList.length) return '';
    return `<div class="v39-calc-working">` +
      `<button type="button" class="v39-calc-toggle" aria-expanded="false" onclick="HUB_CALC.toggleWorking(this)">` +
        `<span>Show calculation &amp; working</span>` +
        `<span class="v39-calc-chev" aria-hidden="true">⌄</span>` +
      `</button>` +
      `<div class="v39-calc-body" hidden>` +
        list.map(line => `<div class="v39-calc-line">${_escHtml(line)}</div>`).join('') +
        (capList.length ? `<div class="v39-calc-caps">${capList.map(c => `<span class="v39-calc-cap-tag">${_escHtml(c)}</span>`).join('')}</div>` : '') +
      `</div>` +
    `</div>`;
  }

  function toggleWorking(btn) {
    if (!btn) return;
    const body = btn.nextElementSibling;
    if (!body) return;
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    if (expanded) body.setAttribute('hidden', '');
    else body.removeAttribute('hidden');
  }

  /**
   * Sync an inline weight (and optional age) to the Active Patient bar only when the user opts in.
   */
  function syncInlineWeightToPatient(weightVal, ageVal, ageUnit) {
    const w = requireWeight(weightVal, 0.4, 130);
    if (!w.valid) return false;
    try {
      if (window.PATIENT_CTX && typeof window.PATIENT_CTX.set === 'function') {
        window.PATIENT_CTX.set('weightKg', String(w.weightKg));
        if (ageVal !== undefined && ageVal !== null && String(ageVal).trim() !== '') {
          window.PATIENT_CTX.set('ageVal', String(ageVal).trim());
          if (ageUnit) window.PATIENT_CTX.set('ageUnit', ageUnit === 'mo' ? 'months' : 'years');
        }
      }
      const raw = localStorage.getItem('mayat_active_patient_v37');
      const pt = raw ? JSON.parse(raw) : {};
      pt.weightKg = String(w.weightKg);
      if (ageVal !== undefined && ageVal !== null && String(ageVal).trim() !== '') {
        pt.ageVal = String(ageVal).trim();
        pt.ageUnit = ageUnit === 'mo' ? 'mo' : 'y';
      }
      localStorage.setItem('mayat_active_patient_v37', JSON.stringify(pt));
      if (window.COCKPIT_V37 && typeof window.COCKPIT_V37.refreshPatientBar === 'function') {
        window.COCKPIT_V37.refreshPatientBar();
      }
      if (window.HUB && typeof window.HUB.toast === 'function') {
        window.HUB.toast(`Synced ${w.weightKg} kg to Active Patient`);
      }
    } catch (_) {}
    return true;
  }

  /**
   * Instant inline Weight (kg) unlock card — lets clinicians calculate immediately
   * without being forced through Active Patient creation. Supports SA comma decimals ("3,5").
   */
  function renderInlineWeightUnlock(opts) {
    const o = opts || {};
    const uid = _escHtml(o.id || ('wtUnlock_' + Math.random().toString(36).slice(2, 7)));
    const title = _escHtml(o.title || 'Enter Patient Weight to Unlock Calculations');
    const errorMsg = o.error ? `<div class="v402-unlock-err">${_escHtml(o.error)}</div>` : '';
    const val = _escHtml(o.value == null ? '' : String(o.value));
    const onSubmit = o.onSubmit || '';
    const showAge = !!o.showAge;
    const ageVal = _escHtml(o.ageValue == null ? '' : String(o.ageValue));
    const ageUnit = o.ageUnit === 'mo' ? 'mo' : 'y';
    const onAge = o.onAgeChange || '';

    const applyExpr = `var _w=document.getElementById('${uid}_wt');var _s=document.getElementById('${uid}_sync');var _a=document.getElementById('${uid}_age');var _u=document.getElementById('${uid}_ageu');if(_a&&_a.value!==''){${onAge ? onAge.replace(/this\.value/g, '_a.value').replace(/this\.unit/g, "(_u?_u.value:'y')") : ''}}if(_s&&_s.checked&&_w){HUB_CALC.syncInlineWeightToPatient(_w.value,_a?_a.value:'',_u?_u.value:'y');}if(_w){${onSubmit.replace(/this\.value/g, '_w.value')}}`;

    return `<div class="v402-unlock-card" data-inline-weight-unlock="true">` +
      `<div class="v402-unlock-title">⚠ ${title}</div>` +
      errorMsg +
      `<div class="v402-unlock-row">` +
        `<label class="v402-unlock-field">` +
          `<span class="v402-unlock-lbl">Weight (kg)</span>` +
          `<input id="${uid}_wt" type="text" inputmode="decimal" autocomplete="off" placeholder="e.g. 9,2 kg" value="${val}" ` +
            `onkeydown="if(event.key==='Enter'){event.preventDefault();${applyExpr}}" ` +
            `onchange="${applyExpr}" ` +
            `class="v402-unlock-input" />` +
        `</label>` +
        (showAge ? (
          `<label class="v402-unlock-field v402-unlock-age">` +
            `<span class="v402-unlock-lbl">Age (opt.)</span>` +
            `<div class="v402-unlock-age-wrap">` +
              `<input id="${uid}_age" type="text" inputmode="decimal" autocomplete="off" placeholder="opt." value="${ageVal}" ` +
                `onkeydown="if(event.key==='Enter'){event.preventDefault();${applyExpr}}" ` +
                `class="v402-unlock-input v402-unlock-age-in" />` +
              `<select id="${uid}_ageu" class="v402-unlock-select" aria-label="Age unit">` +
                `<option value="y"${ageUnit === 'y' ? ' selected' : ''}>y</option>` +
                `<option value="mo"${ageUnit === 'mo' ? ' selected' : ''}>mo</option>` +
              `</select>` +
            `</div>` +
          `</label>`
        ) : '') +
        `<button type="button" onclick="${applyExpr}" class="v402-unlock-btn">Unlock</button>` +
      `</div>` +
      `<div class="v402-unlock-foot">` +
        `<label class="v402-unlock-sync">` +
          `<input id="${uid}_sync" type="checkbox" />` +
          `<span>Also sync to Active Patient</span>` +
        `</label>` +
        `<span class="v402-unlock-note">Bounds 0.4–130 kg • SA commas (3,5) supported • No silent default</span>` +
      `</div>` +
    `</div>`;
  }

  window.HUB_CALC = {
    ALTITUDE_BAROMETRIC,
    safeNum,
    safeDiv,
    requireWeight,
    sourceBadge,
    calcWorkingBox,
    toggleWorking,
    renderInlineWeightUnlock,
    syncInlineWeightToPatient
  };

  window.HUB_AI_CONFIG = AI_CONFIG;
})();
