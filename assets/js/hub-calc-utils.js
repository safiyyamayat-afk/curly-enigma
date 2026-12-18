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

  window.HUB_CALC = {
    ALTITUDE_BAROMETRIC,
    safeNum,
    safeDiv,
    requireWeight
  };

  window.HUB_AI_CONFIG = AI_CONFIG;
})();
