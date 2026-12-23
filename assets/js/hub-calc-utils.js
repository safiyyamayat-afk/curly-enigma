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

  window.HUB_CALC = {
    ALTITUDE_BAROMETRIC,
    safeNum,
    safeDiv,
    requireWeight,
    sourceBadge,
    calcWorkingBox,
    toggleWorking
  };

  window.HUB_AI_CONFIG = AI_CONFIG;
})();
