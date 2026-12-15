/* ============================================================================
 * MAYAT STUDY HUB v27.0 — GLOBAL ACTIVE PATIENT CONTEXT & CLINICAL SAFETY ENGINE
 * Session-only (POPIA-safe, never writes patient data to localStorage).
 * Provides:
 *   1. Shared Active Patient Bar (Weight 0.1 kg, Age d/m/y, Height/IBW, eGFR)
 *   2. Ideal Body Weight (Traub-Johnson) & Obesity / Adult-Cap Guardrail
 *   3. Automated Renal Dose-Adjustment Alerts (eGFR < 60 / < 30 mL/min/1.73m²)
 *   4. Per-Module Clinical Audit & Guideline Version Stamp
 * ============================================================================ */
(function () {
  'use strict';

  const ctx = {
    weightKg: '',
    ageVal: '',
    ageUnit: 'years', // 'days' | 'months' | 'years'
    heightCm: '',
    egfr: '',
    useIbw: false
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function num(v) {
    if (v === '' || v == null) return null;
    const n = Number(String(v).replace(',', '.'));
    return Number.isFinite(n) ? n : null;
  }

  function getAgeYears() {
    const v = num(ctx.ageVal);
    if (v === null || v < 0) return null;
    if (ctx.ageUnit === 'days') return +(v / 365.25).toFixed(4);
    if (ctx.ageUnit === 'months') return +(v / 12).toFixed(3);
    return +v.toFixed(2);
  }

  function isNeonate(wtOverride, ageYearsOverride) {
    const ay = ageYearsOverride !== undefined ? num(ageYearsOverride) : getAgeYears();
    if (ay !== null) return ay <= 0.08; // <= 29 days
    if (ctx.ageUnit === 'days' && num(ctx.ageVal) !== null) return num(ctx.ageVal) <= 28;
    return false;
  }

  // Paediatric Ideal Body Weight (Traub-Johnson formula, height 70-190 cm)
  function calcIbw(heightCmVal) {
    const h = num(heightCmVal !== undefined ? heightCmVal : ctx.heightCm);
    if (h === null || h < 70 || h > 200) return null;
    return +(2.396 * Math.exp(0.01863 * h)).toFixed(1);
  }

  function assessObesity(wtVal, htVal) {
    const wt = num(wtVal !== undefined ? wtVal : ctx.weightKg);
    const ibw = calcIbw(htVal !== undefined ? htVal : ctx.heightCm);
    if (wt === null) return { flagged: false, ibw: ibw, ratio: null, note: '' };
    if (ibw && wt > ibw * 1.2) {
      const pct = Math.round((wt / ibw) * 100);
      return {
        flagged: true,
        ibw,
        ratio: pct,
        note: `Actual weight (${wt} kg) is ${pct}% of Ideal Body Weight (IBW ${ibw} kg). Use IBW or adult caps for hydrophilic drugs (aminoglycosides, acyclovir, paracetamol) and cap maintenance fluids (~2 400 mL/24h) to avoid overdose/overload.`
      };
    }
    if (wt > 50) {
      return {
        flagged: true,
        ibw,
        ratio: ibw ? Math.round((wt / ibw) * 100) : null,
        note: `Weight > 50 kg (${wt} kg) — verify adult maximum dose caps and enter Height (cm) to compute Ideal Body Weight (IBW) for hydrophilic drugs and fluids.`
      };
    }
    return { flagged: false, ibw, ratio: ibw ? Math.round((wt / ibw) * 100) : null, note: '' };
  }

  const RENAL_DRUG_RULES = [
    { re: /gentamicin|amikacin|tobramycin/i, msg: 'NEPHROTOXIC AMINOGLYCOSIDE: Extend dosing interval (q36–48h) and check trough level before next dose (SA STG / Bara PICU).' },
    { re: /vancomycin/i, msg: 'NEPHROTOXIC GLYCOPEPTIDE: Give loading dose, then extend interval and dose strictly by trough level (target 10–15 or 15–20 mg/L).' },
    { re: /meropenem|ertapenem|imipenem/i, msg: 'CARBAPENEM (Renally cleared): Reduce dose / extend interval to q12h when eGFR < 50 mL/min/1.73m² (seizure risk if accumulated).' },
    { re: /cefotaxime|ceftazidime|cefepime|cefuroxime|cefazolin/i, msg: 'CEPHALOSPORIN (Renally cleared): Extend dosing interval when eGFR < 50 (cefepime neurotoxicity/encephalopathy risk in AKI).' },
    { re: /acyclovir|aciclovir|ganciclovir/i, msg: 'ANTIVIRAL (Crystal nephropathy risk): Reduce dose & extend interval to q12–24h when eGFR < 50; infuse slowly over 1h with hydration; dose on IBW if obese.' },
    { re: /amoxicillin|ampicillin|co-amoxiclav|augmentin|piperacillin|tazobactam/i, msg: 'BETA-LACTAM (Renally cleared): Extend interval to q12h if eGFR < 30 mL/min/1.73m².' },
    { re: /cotrimoxazole|co-trimoxazole|trimethoprim|sulfamethoxazole/i, msg: 'CO-TRIMOXAZOLE: Halve dose if eGFR 15–30; avoid if eGFR < 15 (hyperkalaemia & marrow suppression risk).' },
    { re: /fluconazole/i, msg: 'FLUCONAZOLE: Give normal loading dose, then halve daily maintenance dose if eGFR < 50 mL/min/1.73m².' },
    { re: /enoxaparin|clexane/i, msg: 'LMWH (Renally cleared): Reduce frequency to once daily if eGFR < 30 (bleeding risk) and monitor anti-Xa.' },
    { re: /digoxin/i, msg: 'DIGOXIN (Narrow therapeutic index): Reduce maintenance dose by 50–75% in AKI and monitor serum levels + K⁺.' },
    { re: /morphine/i, msg: 'MORPHINE: Active metabolite (M6G) accumulates in AKI — causes prolonged respiratory depression. Prefer fentanyl or reduce dose & extend interval.' },
    { re: /levetiracetam|keppra/i, msg: 'LEVETIRACETAM: Reduce maintenance dose by 50% if eGFR < 50 mL/min/1.73m².' },
    { re: /ethambutol|tenofovir|tdf|lamivudine|3tc|emtricitabine/i, msg: 'TB / ART RENAL ADJUSTMENT: Avoid TDF in AKI; extend Ethambutol to 3×/week and reduce 3TC dose when eGFR < 50 (SA HIV/TB Guidelines).' },
    { re: /ibuprofen|nsaid|diclofenac|naproxen|ketorolac/i, msg: 'NSAID CONTRAINDICATED IN AKI: Avoid in eGFR < 60 mL/min/1.73m² or dehydration — worsens afferent arteriolar constriction.' },
    { re: /ciprofloxacin|levofloxacin/i, msg: 'FLUOROQUINOLONE: Extend interval / reduce dose by 50% when eGFR < 30–50 mL/min/1.73m².' }
  ];

  function checkRenalDrug(drugName, egfrVal) {
    const g = num(egfrVal !== undefined ? egfrVal : ctx.egfr);
    if (g === null || g >= 60) return null;
    const name = String(drugName || '');
    for (const r of RENAL_DRUG_RULES) {
      if (r.re.test(name)) {
        return {
          egfr: g,
          severity: g < 30 ? 'critical' : 'warning',
          message: `AKI / Renal Flag (eGFR ${g} mL/min/1.73m²) — ${r.msg}`
        };
      }
    }
    return {
      egfr: g,
      severity: g < 30 ? 'critical' : 'warning',
      message: `Renal Impairment Active (eGFR ${g} mL/min/1.73m²) — Verify renal clearance and dosing interval in SA Paediatric STG / BNFc before prescribing.`
    };
  }

  function broadcastToModules() {
    const wt = ctx.weightKg;
    const ay = getAgeYears();
    const ht = ctx.heightCm;
    const g = ctx.egfr;
    try {
      if (wt && window.DOSING_CALC && typeof window.DOSING_CALC.syncFromPatient === 'function') {
        window.DOSING_CALC.syncFromPatient({ weightKg: wt, ageVal: ctx.ageVal, ageUnit: ctx.ageUnit, heightCm: ht, egfr: g, useIbw: ctx.useIbw });
      }
      if (wt && window.FLUIDS_DKA_MODULE && typeof window.FLUIDS_DKA_MODULE.syncFromPatient === 'function') {
        window.FLUIDS_DKA_MODULE.syncFromPatient({ weightKg: wt, heightCm: ht });
      }
      if (wt && window.CRASH_CARD_MODULE && typeof window.CRASH_CARD_MODULE.setWeight === 'function') {
        window.CRASH_CARD_MODULE.setWeight(wt, { silent: true });
        if (ay !== null && typeof window.CRASH_CARD_MODULE.setAge === 'function') {
          window.CRASH_CARD_MODULE.setAge(String(ay), { silent: true });
        }
      }
      if (wt && window.NEONATAL_MODULE && typeof window.NEONATAL_MODULE.syncWeight === 'function' && num(wt) <= 6) {
        window.NEONATAL_MODULE.syncWeight(wt);
      }
      if (wt && window.VENTILATOR_MODULE && typeof window.VENTILATOR_MODULE.syncWeight === 'function') {
        window.VENTILATOR_MODULE.syncWeight(wt);
      }
    } catch (_) {}
  }

  function set(patch, opts) {
    if (patch && typeof patch === 'object') {
      Object.keys(patch).forEach(k => {
        if (k in ctx && patch[k] !== undefined) ctx[k] = patch[k];
      });
    }
    broadcastToModules();
    if (!opts || !opts.silent) {
      if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
        window.HUB.renderCurrentView();
      }
    }
  }

  function clear() {
    ctx.weightKg = '';
    ctx.ageVal = '';
    ctx.ageUnit = 'years';
    ctx.heightCm = '';
    ctx.egfr = '';
    ctx.useIbw = false;
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  function auditBadge(guideline, auditedDate) {
    const dt = auditedDate || 'Dec 2026';
    const gd = guideline || 'SA Paediatric STG 5th Ed';
    return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-[10px] font-bold">✓ Audited ${esc(dt)} • ${esc(gd)}</span>`;
  }

  function renderBar() {
    const ob = assessObesity();
    const g = num(ctx.egfr);
    const neo = isNeonate();
    const hasAny = !!(ctx.weightKg || ctx.ageVal || ctx.heightCm || ctx.egfr);
    return `
      <div class="bg-slate-900 text-white rounded-2xl px-3.5 py-2.5 shadow-sm border border-slate-800 space-y-2 mb-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded-md bg-teal-600 text-[10px] font-extrabold uppercase tracking-wider">Active Patient</span>
            <span class="text-[11px] text-slate-300 hidden sm:inline">Session-only (POPIA-safe) • Syncs Weight, Age, IBW &amp; eGFR across Ward Calculators</span>
          </div>
          ${hasAny ? `<button type="button" onclick="PATIENT_CTX.clear()" class="text-[11px] font-bold text-slate-400 hover:text-white underline">Clear Patient</button>` : ''}
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <label class="flex items-center gap-1.5 bg-slate-800 rounded-xl px-2.5 py-1.5 border border-slate-700">
            <span class="text-[10px] font-bold text-slate-400 uppercase shrink-0">Wt (kg)</span>
            <input type="number" inputmode="decimal" step="0.1" min="0.3" max="150" value="${esc(ctx.weightKg)}" placeholder="e.g. 12.4"
                   onchange="PATIENT_CTX.set({weightKg: this.value})" onkeydown="if(event.key==='Enter')this.blur()"
                   class="w-full bg-transparent text-white font-extrabold text-xs focus:outline-none" />
          </label>
          <div class="flex items-center gap-1 bg-slate-800 rounded-xl px-2 py-1.5 border border-slate-700">
            <span class="text-[10px] font-bold text-slate-400 uppercase shrink-0">Age</span>
            <input type="number" inputmode="decimal" step="0.1" min="0" max="365" value="${esc(ctx.ageVal)}" placeholder="e.g. 2"
                   onchange="PATIENT_CTX.set({ageVal: this.value})" onkeydown="if(event.key==='Enter')this.blur()"
                   class="w-12 bg-transparent text-white font-extrabold text-xs focus:outline-none text-center" />
            <select onchange="PATIENT_CTX.set({ageUnit: this.value})" class="bg-slate-700 text-white text-[10px] font-bold rounded-md px-1 py-0.5 focus:outline-none">
              <option value="days" ${ctx.ageUnit === 'days' ? 'selected' : ''}>d</option>
              <option value="months" ${ctx.ageUnit === 'months' ? 'selected' : ''}>m</option>
              <option value="years" ${ctx.ageUnit === 'years' ? 'selected' : ''}>y</option>
            </select>
          </div>
          <label class="flex items-center gap-1.5 bg-slate-800 rounded-xl px-2.5 py-1.5 border border-slate-700">
            <span class="text-[10px] font-bold text-slate-400 uppercase shrink-0">Ht (cm)</span>
            <input type="number" inputmode="decimal" step="0.1" min="30" max="200" value="${esc(ctx.heightCm)}" placeholder="for IBW"
                   onchange="PATIENT_CTX.set({heightCm: this.value})" onkeydown="if(event.key==='Enter')this.blur()"
                   class="w-full bg-transparent text-white font-extrabold text-xs focus:outline-none" />
          </label>
          <label class="flex items-center gap-1.5 bg-slate-800 rounded-xl px-2.5 py-1.5 border ${g !== null && g < 60 ? 'border-rose-500 bg-rose-950/60' : 'border-slate-700'}">
            <span class="text-[10px] font-bold text-slate-400 uppercase shrink-0">eGFR</span>
            <input type="number" inputmode="decimal" step="1" min="1" max="250" value="${esc(ctx.egfr)}" placeholder="mL/min"
                   onchange="PATIENT_CTX.set({egfr: this.value})" onkeydown="if(event.key==='Enter')this.blur()"
                   class="w-full bg-transparent text-white font-extrabold text-xs focus:outline-none" />
          </label>
        </div>
        ${(ob.flagged || (g !== null && g < 60) || neo || ob.ibw) ? `
          <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
            ${neo ? `<span class="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-200 font-bold">Neonate (&lt;28d) Guard Active</span>` : ''}
            ${ob.ibw ? `<span class="px-2 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/50 text-teal-200 font-bold">IBW: ${ob.ibw} kg${ob.ratio ? ' (' + ob.ratio + '% of IBW)' : ''}</span>` : ''}
            ${ob.flagged ? `<span class="px-2 py-0.5 rounded-full bg-amber-500/25 border border-amber-400 text-amber-100 font-extrabold">⚠ Obesity / Adult Cap Check</span>` : ''}
            ${(g !== null && g < 60) ? `<span class="px-2 py-0.5 rounded-full bg-rose-500/30 border border-rose-400 text-rose-100 font-extrabold">⚠ AKI / Renal Adjust (eGFR ${g})</span>` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  window.PATIENT_CTX = {
    get() { return { ...ctx, ageYears: getAgeYears(), ibw: calcIbw(), isNeonate: isNeonate() }; },
    set,
    clear,
    calcIbw,
    assessObesity,
    checkRenalDrug,
    isNeonate,
    getAgeYears,
    auditBadge,
    renderBar
  };
})();
