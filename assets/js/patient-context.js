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
    pmaBand: 'ge37',  // 'lt28' | '28_31' | '32_36' | 'ge37'
    heightCm: '',
    egfr: '',
    useIbw: false,
    allergyBetaLactam: false,
    flagG6pd: false,
    flagBleeding: false,
    flagIvCalcium: false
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

  function getAgeDays(ageValOverride, ageUnitOverride) {
    const v = num(ageValOverride !== undefined ? ageValOverride : ctx.ageVal);
    if (v === null || v < 0) return null;
    const u = ageUnitOverride || ctx.ageUnit || 'years';
    if (u === 'days') return v;
    if (u === 'months') return v * 30.4375;
    return v * 365.25;
  }

  function isNeonate(wtOverride, ageYearsOverride) {
    if (ageYearsOverride !== undefined) {
      const ay = num(ageYearsOverride);
      return ay !== null && ay >= 0 && (ay * 365.25) <= 28;
    }
    const ad = getAgeDays();
    return ad !== null && ad <= 28;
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
    { re: /ciprofloxacin|levofloxacin/i, msg: 'FLUOROQUINOLONE: Extend interval / reduce dose by 50% when eGFR < 30–50 mL/min/1.73m².' },
    { re: /spironolactone/i, msg: 'POTASSIUM-SPARING DIURETIC: High risk of severe hyperkalaemia if eGFR < 50; contraindicated in severe AKI / anuria.' },
    { re: /enalapril|captopril/i, msg: 'ACE INHIBITOR: Can precipitate acute-on-chronic renal failure & hyperkalaemia in AKI — reduce/hold and monitor creatinine + K⁺.' },
    { re: /acetazolamide/i, msg: 'CARBONIC ANHYDRASE INHIBITOR: Avoid if eGFR < 30–50 (risk of severe metabolic acidosis and drug accumulation).' },
    { re: /methotrexate/i, msg: 'METHOTREXATE (Renally cleared): Severe myelosuppression & mucositis risk in AKI — reduce/hold and monitor serum levels.' },
    { re: /lithium/i, msg: 'LITHIUM (100% renally cleared): Narrow therapeutic index — high toxicity risk in AKI/dehydration; check trough levels.' },
    { re: /metformin/i, msg: 'METFORMIN: Lactic acidosis risk — contraindicated if eGFR < 30; review/reduce if eGFR 30–45 mL/min/1.73m².' },
    { re: /colistin/i, msg: 'COLISTIN (Nephrotoxic): Adjust loading & maintenance interval strictly by CrCl/eGFR and monitor daily creatinine.' },
    { re: /gabapentin/i, msg: 'GABAPENTIN (100% renally cleared): Reduce dose & frequency if eGFR < 60 to prevent severe sedation/neurotoxicity.' },
    { re: /allopurinol/i, msg: 'ALLOPURINOL: Reduce maintenance dose by 50% if eGFR < 50 mL/min/1.73m² (oxipurinol accumulation / hypersensitivity risk).' }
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

  function resetModulesFromPatient() {
    try {
      if (window.DOSING_CALC && typeof window.DOSING_CALC.resetFromPatient === 'function') window.DOSING_CALC.resetFromPatient();
      if (window.FLUIDS_DKA_MODULE && typeof window.FLUIDS_DKA_MODULE.resetFromPatient === 'function') window.FLUIDS_DKA_MODULE.resetFromPatient();
      if (window.CRASH_CARD_MODULE && typeof window.CRASH_CARD_MODULE.resetFromPatient === 'function') window.CRASH_CARD_MODULE.resetFromPatient();
      if (window.NEONATAL_MODULE && typeof window.NEONATAL_MODULE.resetFromPatient === 'function') window.NEONATAL_MODULE.resetFromPatient();
      if (window.VENTILATOR_MODULE && typeof window.VENTILATOR_MODULE.resetFromPatient === 'function') window.VENTILATOR_MODULE.resetFromPatient();
    } catch (_) {}
  }

  function clear() {
    ctx.weightKg = '';
    ctx.ageVal = '';
    ctx.ageUnit = 'years';
    ctx.pmaBand = 'ge37';
    ctx.heightCm = '';
    ctx.egfr = '';
    ctx.useIbw = false;
    ctx.allergyBetaLactam = false;
    ctx.flagG6pd = false;
    ctx.flagBleeding = false;
    ctx.flagIvCalcium = false;
    resetModulesFromPatient();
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
    if (typeof document !== "undefined" && document.body && document.body.classList && document.body.classList.contains("v37-cockpit-active")) return "";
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
            <input type="text" inputmode="decimal" step="0.1" min="0.3" max="150" value="${esc(ctx.weightKg)}" placeholder="e.g. 12.4"
                   onchange="PATIENT_CTX.set({weightKg: this.value})" onkeydown="if(event.key==='Enter')this.blur()"
                   class="w-full bg-transparent text-white font-extrabold text-xs focus:outline-none" />
          </label>
          <div class="flex items-center gap-1 bg-slate-800 rounded-xl px-2 py-1.5 border border-slate-700">
            <span class="text-[10px] font-bold text-slate-400 uppercase shrink-0">Age</span>
            <input type="text" inputmode="decimal" step="0.1" min="0" max="365" value="${esc(ctx.ageVal)}" placeholder="e.g. 2"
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
            <input type="text" inputmode="decimal" step="0.1" min="30" max="200" value="${esc(ctx.heightCm)}" placeholder="for IBW"
                   onchange="PATIENT_CTX.set({heightCm: this.value})" onkeydown="if(event.key==='Enter')this.blur()"
                   class="w-full bg-transparent text-white font-extrabold text-xs focus:outline-none" />
          </label>
          <label class="flex items-center gap-1.5 bg-slate-800 rounded-xl px-2.5 py-1.5 border ${g !== null && g < 60 ? 'border-rose-500 bg-rose-950/60' : 'border-slate-700'}">
            <span class="text-[10px] font-bold text-slate-400 uppercase shrink-0">eGFR</span>
            <input type="text" inputmode="decimal" step="1" min="1" max="250" value="${esc(ctx.egfr)}" placeholder="mL/min"
                   onchange="PATIENT_CTX.set({egfr: this.value})" onkeydown="if(event.key==='Enter')this.blur()"
                   class="w-full bg-transparent text-white font-extrabold text-xs focus:outline-none" />
          </label>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
          ${neo ? `
            <label class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-200 font-bold">
              <span>PMA:</span>
              <select onchange="PATIENT_CTX.set({pmaBand: this.value})" class="bg-slate-900 text-amber-100 text-[10px] font-extrabold rounded px-1 py-0.5">
                <option value="lt28" ${ctx.pmaBand === 'lt28' ? 'selected' : ''}>&lt; 28w</option>
                <option value="28_31" ${ctx.pmaBand === '28_31' ? 'selected' : ''}>28–31w</option>
                <option value="32_36" ${ctx.pmaBand === '32_36' ? 'selected' : ''}>32–36w</option>
                <option value="ge37" ${ctx.pmaBand === 'ge37' ? 'selected' : ''}>≥ 37w</option>
              </select>
            </label>
          ` : ''}
          ${ob.ibw ? `<span class="px-2 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/50 text-teal-200 font-bold">IBW: ${ob.ibw} kg${ob.ratio ? ' (' + ob.ratio + '% of IBW)' : ''}</span>` : ''}
          ${ob.flagged ? `<span class="px-2 py-0.5 rounded-full bg-amber-500/25 border border-amber-400 text-amber-100 font-extrabold">⚠ Obesity / Adult Cap</span>` : ''}
          ${(g !== null && g < 60) ? `<span class="px-2 py-0.5 rounded-full bg-rose-500/30 border border-rose-400 text-rose-100 font-extrabold">⚠ AKI (eGFR ${g})</span>` : ''}
          ${[
            ['allergyBetaLactam', 'β-Lactam Allergy'],
            ['flagG6pd', 'G6PD'],
            ['flagBleeding', 'Bleed/Plt<50'],
            ['flagIvCalcium', 'IV Ca²⁺']
          ].map(([fk, lbl]) => `
            <button type="button" onclick="PATIENT_CTX.toggleFlag('${fk}')" class="px-2 py-0.5 rounded-full border text-[10px] font-bold transition ${ctx[fk] ? 'bg-rose-600 text-white border-rose-400' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'}">${ctx[fk] ? '⛔ ' : '+ '}${lbl}</button>
          `).join('')}
        </div>
      </div>
    `;
  }

  const NEONATAL_DRUG_RULES = [
    { re: /ceftriaxone/i, severity: 'critical', msg: 'CONTRAINDICATED IN NEONATES (< 28 days) — Risk of kernicterus (bilirubin displacement) and fatal Ca²⁺-ceftriaxone precipitation. Use Cefotaxime instead (SA STG Ch. 19).' },
    { re: /gentamicin|amikacin|tobramycin/i, severity: 'warning', msg: 'NEONATAL PMA/PNA INTERVAL GATE: < 32 wks: 5 mg/kg q36–48h | ≥ 32 wks & < 7d: 5 mg/kg q24–36h | > 7d: 5–7.5 mg/kg q24h (SA STG Ch. 19 / CHBAH NICU). Check trough before 2nd/3rd dose.' },
    { re: /ampicillin|benzylpenicillin|penicillin/i, severity: 'warning', msg: 'NEONATAL PNA INTERVAL GATE: < 7 days postnatal age → q12h | > 7 days → q8h (use meningitis dosing — Ampicillin 100 mg/kg/dose — if CNS infection suspected).' },
    { re: /cefotaxime|ceftazidime/i, severity: 'warning', msg: 'NEONATAL PNA INTERVAL GATE: < 7 days postnatal age → 50 mg/kg q12h | 7–21 days → q8h | > 21 days → q6–8h.' },
    { re: /vancomycin/i, severity: 'warning', msg: 'NEONATAL PMA/PNA GATE: Dose strictly by gestational + postnatal age (10–15 mg/kg q12–24h in prems vs q8–12h > 7d term) and check trough before 4th dose (target 10–15 or 15–20 mg/L).' },
    { re: /meropenem/i, severity: 'warning', msg: 'NEONATAL PNA GATE: 20 mg/kg/dose (40 mg/kg meningitis) q12h if < 7d (or < 32 wks & < 14d), then q8h.' },
    { re: /acyclovir|aciclovir/i, severity: 'warning', msg: 'NEONATAL HSV DOSE: 20 mg/kg IV q8h (extend to q12h if < 34 wks PMA or renal impairment) × 14–21 days; infuse over 1h with hydration.' },
    { re: /fluconazole/i, severity: 'warning', msg: 'NEONATAL PNA GATE: Prolonged half-life in neonates — extend interval to q48–72h in < 14 days postnatal age.' },
    { re: /morphine/i, severity: 'warning', msg: 'NEONATAL RESPIRATORY DEPRESSION: Reduced glucuronidation in newborns — start low (0.05 mg/kg) with continuous pulse oximetry & apnoea monitoring.' },
    { re: /phenobarb/i, severity: 'warning', msg: 'NEONATAL SEIZURES: Load 20 mg/kg IV over 20 min (may repeat 10–20 mg/kg up to 40 mg/kg total); maintenance 3–5 mg/kg/day starting 12–24h later.' }
  ];

  function getExactNeonatalInterval(drugName, pnaDays, pmaBand) {
    const n = String(drugName || '').toLowerCase();
    const d = Number.isFinite(pnaDays) ? pnaDays : 0;
    const pma = pmaBand || ctx.pmaBand || 'ge37';
    if (/gentamicin|amikacin|tobramycin/.test(n)) {
      if (pma === 'lt28') return 'PMA < 28w: 5 mg/kg IV q48h (Gentamicin) / 15 mg/kg q48h (Amikacin) — check trough before 2nd dose.';
      if (pma === '28_31') return d <= 7 ? 'PMA 28–31w, PNA ≤ 7d: q36–48h — check trough before 2nd dose.' : 'PMA 28–31w, PNA > 7d: q24–36h — check trough.';
      if (pma === '32_36') return d <= 7 ? 'PMA 32–36w, PNA ≤ 7d: q36h — check trough.' : 'PMA 32–36w, PNA > 7d: q24h — check trough.';
      return 'Term (≥ 37w): 5 mg/kg IV q24h (Gentamicin) / 15 mg/kg q24h (Amikacin) — check trough before 2nd/3rd dose.';
    }
    if (/vancomycin/.test(n)) {
      if (pma === 'lt28') return d <= 14 ? 'PMA < 28w, PNA ≤ 14d: 15 mg/kg IV q24h.' : 'PMA < 28w, PNA > 14d: 15 mg/kg IV q12–18h.';
      if (pma === '28_31' || pma === '32_36') return d <= 7 ? 'Preterm 28–36w, PNA ≤ 7d: 15 mg/kg IV q12–18h.' : 'Preterm 28–36w, PNA > 7d: 15 mg/kg IV q8–12h.';
      return d <= 7 ? 'Term ≥ 37w, PNA ≤ 7d: 15 mg/kg IV q12h.' : 'Term ≥ 37w, PNA > 7d: 15 mg/kg IV q8h (trough 10–15 or 15–20 mg/L).';
    }
    if (/caffeine|aminophylline/.test(n)) {
      return 'Neonatal Apnoea (< 34w): Caffeine citrate 20 mg/kg IV/PO load, then 5–10 mg/kg q24h (or Aminophylline 5–6 mg/kg load, then 2–2.5 mg/kg q12h if < 7d / q8h if > 7d).';
    }
    if (/ampicillin|benzylpenicillin|penicillin/.test(n)) {
      return d <= 7 ? 'PNA ≤ 7d: q12h (Meningitis: Ampicillin 100 mg/kg/dose IV).' : 'PNA > 7d: q8h (Meningitis: Ampicillin 100 mg/kg/dose IV).';
    }
    if (/cefotaxime|ceftazidime/.test(n)) {
      return d <= 7 ? 'PNA ≤ 7d: 50 mg/kg IV q12h.' : (d <= 21 ? 'PNA 8–21d: 50 mg/kg IV q8h.' : 'PNA > 21d: 50 mg/kg IV q6–8h.');
    }
    if (/meropenem/.test(n)) {
      return (d <= 7 || (pma !== 'ge37' && d <= 14)) ? 'Neonatal PNA ≤ 7d (or preterm ≤ 14d): 20 mg/kg (40 mg/kg meningitis) IV q12h.' : 'Neonatal PNA > 7–14d: 20–40 mg/kg IV q8h.';
    }
    return null;
  }

  function checkNeonatalDrug(drugName, ageValOverride, ageUnitOverride, pmaBandOverride) {
    const aVal = num(ageValOverride !== undefined ? ageValOverride : ctx.ageVal);
    const aUnit = ageUnitOverride || ctx.ageUnit || 'years';
    if (aVal === null) return null;
    const pnaDays = aUnit === 'days' ? aVal : (aUnit === 'months' ? aVal * 30.4375 : aVal * 365.25);
    const isNeo = pnaDays >= 0 && pnaDays <= 28;
    if (!isNeo) return null;
    const pma = pmaBandOverride || ctx.pmaBand || 'ge37';
    const exact = getExactNeonatalInterval(drugName, pnaDays, pma);
    const name = String(drugName || '');
    for (const r of NEONATAL_DRUG_RULES) {
      if (r.re.test(name)) {
        return { severity: r.severity, message: `Neonate (PNA ${Math.round(pnaDays)}d • ${pma === 'lt28' ? '<28w' : pma === '28_31' ? '28–31w' : pma === '32_36' ? '32–36w' : '≥37w'}) — ${exact || r.msg}` };
      }
    }
    return {
      severity: exact ? 'warning' : 'info',
      message: exact ? `Neonate (${Math.round(pnaDays)}d): ${exact}` : 'Neonate (< 28 days) Active — Verify gestational-age (PMA) and postnatal-age (PNA) dosing interval in SA Paediatric STG Ch. 19 / CHBAH NICU.'
    };
  }

  function checkContraindications(drugName) {
    const n = String(drugName || '').toLowerCase();
    const alerts = [];
    if (ctx.allergyBetaLactam && /amoxicillin|ampicillin|penicillin|piperacillin|co-amoxiclav|augmentin|cloxacillin|flucloxacillin|ceftriaxone|cefotaxime|ceftazidime|cefepime|cefuroxime|cefazolin|meropenem|ertapenem/.test(n)) {
      alerts.push({ severity: 'critical', message: 'BETA-LACTAM / PENICILLIN ALLERGY FLAG — Avoid penicillins; verify anaphylaxis history before cephalosporins/carbapenems.' });
    }
    if (ctx.flagG6pd && /co-?trimoxazole|sulfamethoxazole|nitrofurantoin|dapsone|primaquine|ciprofloxacin|rasburicase|methylene[- ]?blue/.test(n)) {
      alerts.push({ severity: 'critical', message: 'G6PD DEFICIENCY FLAG — Risk of acute haemolytic crisis! Avoid sulphonamides/nitrofurantoin/primaquine.' });
    }
    if (ctx.flagBleeding && /ibuprofen|diclofenac|naproxen|ketorolac|aspirin|enoxaparin|heparin|warfarin/.test(n)) {
      alerts.push({ severity: 'critical', message: 'ACTIVE BLEEDING / PLATELETS < 50 FLAG — NSAIDs and anticoagulants contraindicated.' });
    }
    if (ctx.flagIvCalcium && /ceftriaxone/.test(n)) {
      alerts.push({ severity: 'critical', message: 'CONCURRENT IV CALCIUM FLAG — Ceftriaxone + IV Calcium causes fatal pulmonary/renal precipitation! Use Cefotaxime.' });
    }
    return alerts;
  }

  const HIGH_ALERT_INFUSION_SAFETY = [
    { re: /potassium|kcl/i, msg: 'Max Peripheral KCl ≤ 40 mmol/L (≤ 0.5 mmol/kg/hr); > 40 mmol/L requires Central Line + continuous ECG.' },
    { re: /phenytoin/i, msg: 'Dilute in 0.9% NaCl ONLY (NEVER Dextrose — precipitates!). Infuse ≤ 1 mg/kg/min (max 50 mg/min) with ECG/BP monitoring.' },
    { re: /calcium gluconate/i, msg: 'Slow IV over 10 min with ECG monitoring (extravasation necrosis risk; NEVER mix with NaHCO₃ or Ceftriaxone).' },
    { re: /adrenaline|epinephrine/i, msg: 'High-alert vasoactive: Central/IO preferred; dilute peripheral bridge strictly per Bara PICU & flush line carefully.' },
    { re: /acyclovir|aciclovir/i, msg: 'Dilute ≤ 5–7 mg/mL and infuse slowly over 1 hour with adequate IV hydration (prevents crystal nephropathy).' },
    { re: /dextrose/i, msg: 'Max Peripheral Dextrose ≤ 12.5%; concentrations > 12.5% require Central Venous Access (UVC/PICC/CVC).' }
  ];

  function getInfusionSafety(drugName) {
    const n = String(drugName || '');
    for (const r of HIGH_ALERT_INFUSION_SAFETY) {
      if (r.re.test(n)) return r.msg;
    }
    return null;
  }

  function toggleFlag(flagKey) {
    if (flagKey in ctx) {
      ctx[flagKey] = !ctx[flagKey];
      if (window.HUB && typeof window.HUB.renderCurrentView === 'function') window.HUB.renderCurrentView();
    }
  }

  window.PATIENT_CTX = {
    get() { return { ...ctx, ageYears: getAgeYears(), ibw: calcIbw(), isNeonate: isNeonate() }; },
    set,
    toggleFlag,
    clear,
    calcIbw,
    assessObesity,
    checkRenalDrug,
    checkNeonatalDrug,
    getExactNeonatalInterval,
    checkContraindications,
    getInfusionSafety,
    isNeonate,
    getAgeYears,
    auditBadge,
    renderBar
  };
})();
