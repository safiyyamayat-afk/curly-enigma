/* ============================================================================
 * MAYAT STUDY HUB v21.0 — GROWTH, PAEDIATRIC BP & RENAL WORKBENCH
 * WHO Growth Z-Scores (WAZ/HAZ/WHZ/BAZ + Prematurity Correction + MUAC),
 * Paediatric BP Centiles (1–17 yrs, SA STG Sec 4.11), Bedside Schwartz eGFR,
 * Urine Output & KDIGO AKI Staging (SA STG Sec 6.3).
 * ============================================================================ */
(function () {
  'use strict';

  const ui = {
    tab: 'growth',
    vitalsAgeMo: '36',
    mphSex: 'm',
    fatherCm: '175',
    motherCm: '162',
    vAgeMonths: 24, vHr: 115, vRr: 26, vTemp: 36.8, vCrt: 1.5, vFatherCm: 175, vMotherCm: 162, vUpperCm: 52, vLowerCm: 48,
    sex: 'M',
    ageMonths: '24',
    preterm: false,
    birthGaWks: '32',
    wtKg: '11.5',
    htCm: '86',
    muacCm: '13.5',
    // BP state
    bpAgeYr: '8',
    bpSex: 'M',
    bpHtCm: '128',
    sbp: '114',
    dbp: '74',
    // Renal state
    renalHtCm: '110',
    crUmol: '55',
    baseCrUmol: '35',
    renalWtKg: '18',
    urineMl: '120',
    urineHrs: '12'
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function validNum(val, min, max) {
    if (val === '' || val == null) return null;
    const n = (window.HUB_CALC && typeof window.HUB_CALC.safeNum === 'function')
      ? window.HUB_CALC.safeNum(val)
      : Number(String(val).trim().replace(',', '.'));
    if (n === null || !Number.isFinite(n) || n < min || n > max) return null;
    return n;
  }

  // WHO Child Growth Standards LMS Anchor Tables (Age in months -> [ageM, L, M, S])
  const WHO_WAZ_M = [
    [0,0.3487,3.3464,0.1460],[3,0.1738,6.3762,0.1173],[6,0.1738,7.9340,0.1096],
    [12,0.1738,9.6479,0.1060],[18,0.1566,10.9385,0.1066],[24,0.1095,12.1515,0.1085],
    [36,0.0369,14.3429,0.1140],[48,-0.0252,16.3489,0.1205],[60,-0.0801,18.3366,0.1277],
    [84,-0.17,22.9,0.145],[120,-0.25,31.2,0.175]
  ];
  const WHO_WAZ_F = [
    [0,0.3809,3.2322,0.1417],[3,0.1306,5.8458,0.1262],[6,0.0566,7.2970,0.1221],
    [12,-0.0504,8.9481,0.1190],[18,-0.1160,10.2261,0.1180],[24,-0.1570,11.4775,0.1183],
    [36,-0.2070,13.8503,0.1229],[48,-0.2400,16.0697,0.1302],[60,-0.2680,18.2193,0.1389],
    [84,-0.30,22.4,0.155],[120,-0.32,31.9,0.185]
  ];
  const WHO_HAZ_M = [
    [0,1,49.88,0.0380],[3,1,61.43,0.0332],[6,1,67.62,0.0319],[12,1,75.75,0.0317],
    [18,1,82.26,0.0325],[24,1,87.12,0.0342],[36,1,96.08,0.0378],[48,1,103.33,0.0402],
    [60,1,109.99,0.0422],[84,1,121.7,0.044],[120,1,137.8,0.046],[156,1,156.0,0.048],[204,1,175.2,0.043]
  ];
  const WHO_HAZ_F = [
    [0,1,49.15,0.0379],[3,1,59.80,0.0344],[6,1,65.73,0.0338],[12,1,74.02,0.0342],
    [18,1,80.71,0.0353],[24,1,85.72,0.0368],[36,1,95.05,0.0394],[48,1,102.73,0.0413],
    [60,1,109.43,0.0428],[84,1,120.8,0.044],[120,1,138.6,0.047],[156,1,156.4,0.044],[204,1,162.9,0.040]
  ];
  const WHO_BAZ_M = [
    [0,-0.3053,13.41,0.0956],[6,-0.25,17.34,0.080],[12,-0.15,16.82,0.079],
    [24,-0.05,15.74,0.080],[36,-0.10,15.56,0.079],[48,-0.20,15.32,0.080],
    [60,-0.35,15.26,0.082],[84,-0.65,15.5,0.090],[120,-1.05,16.4,0.108],
    [156,-1.10,18.2,0.120],[204,-0.90,21.1,0.125]
  ];
  const WHO_BAZ_F = [
    [0,-0.3833,13.34,0.0926],[6,-0.25,16.89,0.085],[12,-0.15,16.40,0.083],
    [24,-0.10,15.42,0.083],[36,-0.20,15.35,0.084],[48,-0.35,15.26,0.087],
    [60,-0.50,15.25,0.091],[84,-0.75,15.4,0.100],[120,-1.00,16.6,0.118],
    [156,-0.95,18.8,0.128],[204,-0.75,21.0,0.130]
  ];

  function interpLMS(table, ageM) {
    if (ageM <= table[0][0]) return table[0].slice(1);
    if (ageM >= table[table.length - 1][0]) return table[table.length - 1].slice(1);
    for (let i = 0; i < table.length - 1; i++) {
      const a0 = table[i][0], a1 = table[i + 1][0];
      if (ageM >= a0 && ageM <= a1) {
        const f = (ageM - a0) / (a1 - a0);
        return [
          table[i][1] + f * (table[i + 1][1] - table[i][1]),
          table[i][2] + f * (table[i + 1][2] - table[i][2]),
          table[i][3] + f * (table[i + 1][3] - table[i][3])
        ];
      }
    }
    return table[table.length - 1].slice(1);
  }

  function lmsZ(x, [L, M, S]) {
    if (Math.abs(L) < 0.001) return Math.log(x / M) / S;
    return (Math.pow(x / M, L) - 1) / (L * S);
  }

  function calcGrowth(sex, ageMonths, wtKg, htCm, muacCm, preterm, birthGaWks) {
    const age = validNum(ageMonths, 0, 228);
    const wt = validNum(wtKg, 0.5, 130);
    const ht = validNum(htCm, 30, 210);
    if (age === null || wt === null || ht === null) {
      return { valid: false, error: 'Enter valid Age (0–228 months), Weight (0.5–130 kg), and Height/Length (30–210 cm).' };
    }

    let effAgeM = age;
    let correctedApplied = false;
    if (preterm && age < 24) {
      const ga = validNum(birthGaWks, 23, 36);
      if (ga !== null) {
        effAgeM = Math.max(0, +(age - ((40 - ga) / 4.33)).toFixed(1));
        correctedApplied = true;
      }
    }

    const isM = sex === 'M';
    const bmi = +(wt / Math.pow(ht / 100, 2)).toFixed(1);
    const waz = effAgeM <= 120 ? +lmsZ(wt, interpLMS(isM ? WHO_WAZ_M : WHO_WAZ_F, effAgeM)).toFixed(2) : null;
    const haz = +lmsZ(ht, interpLMS(isM ? WHO_HAZ_M : WHO_HAZ_F, effAgeM)).toFixed(2);
    const baz = +lmsZ(bmi, interpLMS(isM ? WHO_BAZ_M : WHO_BAZ_F, effAgeM)).toFixed(2);

    const muac = (muacCm !== '' && muacCm != null) ? validNum(muacCm, 6, 35) : null;
    const flags = [];
    let samAlert = false;

    if ((muac !== null && effAgeM >= 6 && effAgeM <= 59 && muac < 11.5) || baz < -3) {
      flags.push({ label: 'SAM (Severe Acute Malnutrition)', tone: 'rose' });
      samAlert = true;
    } else if ((muac !== null && effAgeM >= 6 && effAgeM <= 59 && muac < 12.5) || baz < -2) {
      flags.push({ label: 'MAM (Moderate Acute Malnutrition)', tone: 'amber' });
    } else if (baz > 3) {
      flags.push({ label: 'Obese (BAZ > +3)', tone: 'rose' });
    } else if (baz > 2) {
      flags.push({ label: 'Overweight (BAZ > +2)', tone: 'amber' });
    } else {
      flags.push({ label: 'Normal Weight-for-Height / BMI', tone: 'emerald' });
    }

    if (haz < -3) flags.push({ label: 'Severely Stunted (HAZ < -3)', tone: 'rose' });
    else if (haz < -2) flags.push({ label: 'Stunted (HAZ < -2)', tone: 'amber' });

    if (waz !== null && waz < -3) flags.push({ label: 'Severely Underweight (WAZ < -3)', tone: 'rose' });
    else if (waz !== null && waz < -2) flags.push({ label: 'Underweight (WAZ < -2)', tone: 'amber' });

    return {
      valid: true, sex, age, effAgeM, correctedApplied, wt, ht, bmi, waz, haz, baz, muac, flags, samAlert,
      ref: 'WHO Child Growth Standards (LMS) & SA Road to Health Booklet (RtHB) / STG Sec 2.4'
    };
  }

  // Paediatric BP Centiles (1–17 yrs, height-adjusted AAP/SA STG Sec 4.11)
  function calcBp(ageYr, sex, htCm, sbp, dbp) {
    const age = validNum(ageYr, 1, 17);
    const ht = validNum(htCm, 65, 200);
    const s = validNum(sbp, 40, 260);
    const d = validNum(dbp, 20, 180);
    if (age === null || ht === null || s === null || d === null) {
      return { valid: false, error: 'Enter valid Age (1–17 yrs), Height (65–200 cm), SBP (40–260), and DBP (20–180).' };
    }

    // Height Z adjustment relative to age median height
    const medHt = interpLMS(sex === 'M' ? WHO_HAZ_M : WHO_HAZ_F, age * 12)[1];
    const htZ = Math.max(-2.5, Math.min(2.5, (ht - medHt) / (medHt * 0.043)));

    let p90s, p95s, st2s, p90d, p95d, st2d;
    if (age >= 13) {
      p90s = 120; p95s = 130; st2s = 140;
      p90d = 80;  p95d = 80;  st2d = 90;
    } else {
      // AAP 2017 / SA STG height-adjusted 90th & 95th percentile approximation for 1–12 yrs
      const base50s = (sex === 'M' ? 84 : 85) + 1.9 * age + 1.5 * htZ;
      const base50d = (sex === 'M' ? 42 : 44) + 1.5 * age + 0.8 * htZ;
      p90s = Math.round(base50s + 13);
      p95s = Math.round(base50s + 17);
      st2s = p95s + 12;
      p90d = Math.round(base50d + 13);
      p95d = Math.round(base50d + 17);
      st2d = p95d + 12;
    }

    let category = 'Normal BP';
    let tone = 'emerald';
    let action = 'Normal for age, sex, and height. Routine follow-up.';
    if (s >= st2s + 20 || d >= st2d + 20) {
      category = 'HYPERTENSIVE CRISIS / EMERGENCY';
      tone = 'rose';
      action = 'Assess end-organ damage (encephalopathy, seizures, heart failure, AKI). SA STG Sec 4.11.2: Reduce MAP by ≤25% in first 8h (IV Labetalol/Hydralazine or PO Nifedipine in urgency).';
    } else if (s >= st2s || d >= st2d) {
      category = 'Stage 2 Hypertension';
      tone = 'rose';
      action = 'Confirm manually. Investigate secondary causes (renal/coarctation/endocrine) & initiate antihypertensive therapy (SA STG Sec 4.11.1: Amlodipine / Enalapril / HCTZ).';
    } else if (s >= p95s || d >= p95d) {
      category = 'Stage 1 Hypertension';
      tone = 'amber';
      action = 'Confirm on 3 separate occasions (manual auscultation). Lifestyle modification + secondary HTN workup per SA STG Sec 4.11.1.';
    } else if (s >= p90s || d >= p90d) {
      category = 'Elevated Blood Pressure';
      tone = 'sky';
      action = 'Lifestyle & dietary salt reduction; recheck BP in 3–6 months.';
    }

    return {
      valid: true, age, sex, ht, s, d, p90s, p95s, st2s, p90d, p95d, st2d,
      category, tone, action,
      ref: 'SA Paediatric STG 5th Ed (Sec 4.11.1–4.11.2 Hypertension) & AAP Paediatric BP Guidelines'
    };
  }

  // Bedside Schwartz eGFR, Urine Output & KDIGO AKI Staging
  function calcRenal(htCm, crUmol, baseCrUmol, wtKg, urineMl, urineHrs) {
    const ht = validNum(htCm, 35, 210);
    const cr = validNum(crUmol, 5, 2500);
    const wt = validNum(wtKg, 0.5, 130);
    const uMl = validNum(urineMl, 0, 10000);
    const uHrs = validNum(urineHrs, 1, 72);
    if (ht === null || cr === null || wt === null || uMl === null || uHrs === null) {
      return { valid: false, error: 'Enter valid Height (35–210 cm), Creatinine (5–2500 µmol/L), Weight (0.5–130 kg), Urine (0–10000 mL), and Hours (1–72h).' };
    }
    // Bedside Schwartz (SI units): eGFR = (36.5 * Height_cm) / Cr_umol_L
    const egfr = +(Math.round(((36.5 * ht) / cr) * 10 + Number.EPSILON) / 10).toFixed(1);
    const uopMlKgHr = +(uMl / (wt * uHrs)).toFixed(2);
    const baseCr = (baseCrUmol !== '' && baseCrUmol != null) ? validNum(baseCrUmol, 5, 1500) : null;
    const crRatio = baseCr ? +(cr / baseCr).toFixed(2) : null;

    let akiStage = 0;
    if ((crRatio && crRatio >= 3.0) || egfr < 35 || (uopMlKgHr < 0.3 && uHrs >= 24) || (uMl === 0 && uHrs >= 12)) {
      akiStage = 3;
    } else if ((crRatio && crRatio >= 2.0) || (uopMlKgHr < 0.5 && uHrs >= 12)) {
      akiStage = 2;
    } else if ((crRatio && crRatio >= 1.5) || (baseCr && (cr - baseCr) >= 26.5) || (uopMlKgHr < 0.5 && uHrs >= 6)) {
      akiStage = 1;
    }

    const schwartzInvalid = akiStage >= 1 || (crRatio && crRatio >= 1.5) || !!ui.renalAkiSam;
    const ckdStage = schwartzInvalid
      ? 'INVALID IN EVOLVING AKI / SAM (CHBAH 2024 p. 23)'
      : (egfr >= 90 ? 'G1 (Normal ≥90)' : (egfr >= 60 ? 'G2 (60–89)' : (egfr >= 30 ? 'G3 (30–59)' : (egfr >= 15 ? 'G4 (15–29)' : 'G5 (Kidney Failure <15)'))));

    return {
      valid: true, ht, cr, baseCr, crRatio, egfr, ckdStage, schwartzInvalid, uopMlKgHr, akiStage,
      oliguria: uopMlKgHr < 0.5,
      ref: 'SA Paediatric STG 5th Ed (Sec 6.3 Acute Kidney Injury) & KDIGO Paediatric AKI Criteria'
    };
  }

  function renderView() {
    const tabs = [
      { id: 'growth', label: 'WHO Growth Z-Scores & MUAC', icon: 'trending-up' },
      { id: 'bp', label: 'Paediatric BP Centiles', icon: 'heart-pulse' },
      { id: 'renal', label: 'Schwartz eGFR & KDIGO AKI', icon: 'droplets' },
      { id: 'vitals', label: 'Normal Vitals Curves & MPH', icon: 'activity' }
    ];

    let panel = '';
    if (ui.tab === 'growth') {
      const r = calcGrowth(ui.sex, ui.ageMonths, ui.wtKg, ui.htCm, ui.muacCm, ui.preterm, ui.birthGaWks);
      panel = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">WHO Growth Z-Scores (WAZ, HAZ, BAZ) &amp; MUAC Classifier</h3>
              <p class="text-xs text-slate-500">LMS exact calculation with optional prematurity correction (&lt;24 months)</p>
            </div>
            <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
              <input type="checkbox" ${ui.preterm ? 'checked' : ''} onchange="GROWTH_BP_MODULE.togglePreterm()" class="w-4 h-4 accent-teal-700" />
              Preterm Correction (&lt;24m)
            </label>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
            <label class="space-y-1"><span class="font-bold text-slate-700">Sex</span>
              <select onchange="GROWTH_BP_MODULE.set('sex', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white font-semibold">
                <option value="M" ${ui.sex === 'M' ? 'selected' : ''}>Male</option>
                <option value="F" ${ui.sex === 'F' ? 'selected' : ''}>Female</option>
              </select>
            </label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Age (months)</span><input type="text" inputmode="decimal" min="0" max="228" step="1" value="${esc(ui.ageMonths)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('ageMonths', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            ${ui.preterm ? `<label class="space-y-1"><span class="font-bold text-teal-700">Birth GA (wks)</span><input type="text" inputmode="decimal" min="23" max="36" step="1" value="${esc(ui.birthGaWks)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('birthGaWks', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-teal-400 font-semibold" /></label>` : ''}
            <label class="space-y-1"><span class="font-bold text-slate-700">Weight (kg)</span><input type="text" inputmode="decimal" min="0.5" max="130" step="0.1" value="${esc(ui.wtKg)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('wtKg', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Height / Len (cm)</span><input type="text" inputmode="decimal" min="30" max="210" step="0.1" value="${esc(ui.htCm)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('htCm', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">MUAC (cm, 6–59m)</span><input type="text" inputmode="decimal" min="6" max="35" step="0.1" value="${esc(ui.muacCm)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('muacCm', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
          </div>

          ${!r.valid ? `<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(r.error)}</div>` : `
            ${r.correctedApplied ? `<div class="text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1.5 rounded-lg">Prematurity Correction Applied: Chronological ${r.age}m → Corrected Age <strong>${r.effAgeM} months</strong></div>` : ''}
            <div class="flex flex-wrap gap-2">
              ${r.flags.map(f => {
                const c = f.tone === 'rose' ? 'bg-rose-600 text-white' : (f.tone === 'amber' ? 'bg-amber-500 text-slate-950' : 'bg-emerald-600 text-white');
                return `<span class="px-3 py-1 rounded-full text-xs font-extrabold ${c}">${esc(f.label)}</span>`;
              }).join('')}
              ${r.samAlert ? `<button type="button" onclick="FLUIDS_DKA_MODULE.openSam()" class="px-3 py-1 rounded-full text-xs font-extrabold bg-slate-900 text-white hover:bg-slate-800">Open SAM Fluid Safety Engine →</button>` : ''}
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500">Weight-for-Age (WAZ)</div><div class="text-xl font-extrabold text-slate-900">${r.waz !== null ? (r.waz > 0 ? '+' + r.waz : r.waz) + ' SD' : 'N/A (>10y)'}</div></div>
              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500">Height-for-Age (HAZ)</div><div class="text-xl font-extrabold text-slate-900">${r.haz > 0 ? '+' + r.haz : r.haz} SD</div></div>
              <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200"><div class="text-teal-700 font-semibold">BMI-for-Age (BAZ)</div><div class="text-xl font-extrabold text-teal-950">${r.baz > 0 ? '+' + r.baz : r.baz} SD</div><div class="text-[11px] text-teal-700">BMI: ${r.bmi} kg/m²</div></div>
              <div class="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-indigo-700 font-semibold">MUAC Cut-offs (6–59m)</div><div class="text-sm font-extrabold text-indigo-950">${r.muac !== null ? r.muac + ' cm' : '—'}</div><div class="text-[11px] text-indigo-700">&lt;11.5 SAM • 11.5–12.4 MAM</div></div>
            </div>
            ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox('growth-lms-work', [
              `WHO LMS Z-Score formula: Z = ((X / M)^L − 1) / (L × S) at effective age ${r.effAgeM} mo`,
              `BMI = ${r.wt} kg ÷ (${r.ht / 100} m)² = ${r.bmi} kg/m²`,
              `Derived Z-scores: WAZ ${r.waz !== null ? r.waz : 'N/A'} SD • HAZ ${r.haz} SD • BAZ ${r.baz} SD`
            ]) : ''}
            ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('WHO Child Growth Standards • SA RTHB • SA STG/EML Jul 2026') : `<div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(r.ref)}</div>`}
          `}
        </div>
      `;
    } else if (ui.tab === 'bp') {
      const r = calcBp(ui.bpAgeYr, ui.bpSex, ui.bpHtCm, ui.sbp, ui.dbp);
      const bCls = !r.valid ? '' : (r.tone === 'rose' ? 'bg-rose-600 text-white' : (r.tone === 'amber' ? 'bg-amber-500 text-slate-950' : (r.tone === 'sky' ? 'bg-sky-600 text-white' : 'bg-emerald-600 text-white')));
      panel = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div>
            <h3 class="font-extrabold text-base text-slate-900">Paediatric Blood Pressure Centile Classifier (1–17 yrs)</h3>
            <p class="text-xs text-slate-500">Height-adjusted 90th, 95th &amp; Stage 2 thresholds • SA STG Sec 4.11.1–4.11.2</p>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
            <label class="space-y-1"><span class="font-bold text-slate-700">Age (1–17 yrs)</span><input type="text" inputmode="decimal" min="1" max="17" step="1" value="${esc(ui.bpAgeYr)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('bpAgeYr', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Sex</span>
              <select onchange="GROWTH_BP_MODULE.set('bpSex', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white font-semibold">
                <option value="M" ${ui.bpSex === 'M' ? 'selected' : ''}>Male</option>
                <option value="F" ${ui.bpSex === 'F' ? 'selected' : ''}>Female</option>
              </select>
            </label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Height (cm)</span><input type="text" inputmode="decimal" min="65" max="200" step="1" value="${esc(ui.bpHtCm)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('bpHtCm', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Measured SBP</span><input type="text" inputmode="decimal" min="40" max="260" step="1" value="${esc(ui.sbp)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('sbp', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Measured DBP</span><input type="text" inputmode="decimal" min="20" max="180" step="1" value="${esc(ui.dbp)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('dbp', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
          </div>
          ${!r.valid ? `<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(r.error)}</div>` : `
            <div class="p-4 rounded-xl ${bCls} space-y-1">
              <div class="text-base font-extrabold">${esc(r.category)} (${r.s}/${r.d} mmHg)</div>
              <div class="text-xs opacity-95">${esc(r.action)}</div>
            </div>
            <div class="grid grid-cols-3 gap-3 text-xs">
              <div class="p-3 rounded-xl bg-sky-50 border border-sky-200"><div class="text-sky-700 font-semibold">Elevated (90th)</div><div class="text-base font-extrabold text-sky-950">≥${r.p90s}/${r.p90d} mmHg</div></div>
              <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-amber-800 font-semibold">Stage 1 (95th)</div><div class="text-base font-extrabold text-amber-950">≥${r.p95s}/${r.p95d} mmHg</div></div>
              <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-800 font-semibold">Stage 2 (95th+12)</div><div class="text-base font-extrabold text-rose-950">≥${r.st2s}/${r.st2d} mmHg</div></div>
            </div>
            ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox('bp-centile-work', [
              `Measured BP: ${r.s}/${r.d} mmHg (Age ${ui.bpAgeYr} y, Sex ${ui.bpSex}, Height ${ui.bpHtCm} cm)`,
              `Height-adjusted cut-offs: 90th ≥${r.p90s}/${r.p90d} • 95th ≥${r.p95s}/${r.p95d} • Stage 2 (95th+12) ≥${r.st2s}/${r.st2d} mmHg`
            ]) : ''}
            ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('AAP 2017 / NHBPEP BP Tables • SA STG Sec 4.11') : `<div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(r.ref)}</div>`}
          `}
        </div>
      `;
    } else if (ui.tab === 'renal') {
      const r = calcRenal(ui.renalHtCm, ui.crUmol, ui.baseCrUmol, ui.renalWtKg, ui.urineMl, ui.urineHrs);
      panel = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div>
            <h3 class="font-extrabold text-base text-slate-900">Bedside Schwartz eGFR, Urine Output &amp; KDIGO AKI Stage</h3>
            <p class="text-xs text-slate-500">Formula: eGFR = (36.5 × Height cm) ÷ Creatinine (µmol/L) • SA STG Sec 6.3</p>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
            <label class="space-y-1"><span class="font-bold text-slate-700">Height (cm)</span><input type="text" inputmode="decimal" min="35" max="210" step="1" value="${esc(ui.renalHtCm)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('renalHtCm', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Creat (µmol/L)</span><input type="text" inputmode="decimal" min="5" max="2500" step="1" value="${esc(ui.crUmol)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('crUmol', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Baseline Cr</span><input type="text" inputmode="decimal" min="5" max="1500" step="1" value="${esc(ui.baseCrUmol)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('baseCrUmol', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Weight (kg)</span><input type="text" inputmode="decimal" min="0.5" max="130" step="0.1" value="${esc(ui.renalWtKg)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('renalWtKg', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Urine Vol (mL)</span><input type="text" inputmode="decimal" min="0" max="10000" step="5" value="${esc(ui.urineMl)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('urineMl', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Over Hours</span><input type="text" inputmode="decimal" min="1" max="72" step="1" value="${esc(ui.urineHrs)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('urineHrs', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
          </div>
          ${!r.valid ? `<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(r.error)}</div>` : `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div class="p-4 rounded-xl ${r.schwartzInvalid ? 'bg-rose-50 border-rose-300' : 'bg-emerald-50 border-emerald-200'} border"><div class="${r.schwartzInvalid ? 'text-rose-800' : 'text-emerald-800'} font-semibold">Schwartz eGFR (36.5 × ${r.ht} ÷ ${r.cr})</div><div class="text-2xl font-extrabold ${r.schwartzInvalid ? 'text-rose-950' : 'text-emerald-950'}">${r.schwartzInvalid ? 'INVALID' : r.egfr} <span class="text-xs font-normal">${r.schwartzInvalid ? '(raw ' + r.egfr + ')' : 'mL/min/1.73m²'}</span></div><div class="text-[11px] ${r.schwartzInvalid ? 'text-rose-900 font-extrabold' : 'text-emerald-800 font-semibold'}">${esc(r.ckdStage)}</div></div>
              <div class="p-4 rounded-xl ${r.oliguria ? 'bg-amber-50 border-amber-300' : 'bg-sky-50 border-sky-200'} border"><div class="text-slate-600 font-semibold">Urine Output</div><div class="text-2xl font-extrabold text-slate-950">${r.uopMlKgHr} <span class="text-xs font-normal">mL/kg/hr</span></div><div class="text-[11px] font-semibold ${r.oliguria ? 'text-rose-700' : 'text-sky-800'}">${r.oliguria ? '⚠ Oliguric (<0.5 mL/kg/hr)' : '✓ Adequate urine output'}</div></div>
              <div class="p-4 rounded-xl ${r.akiStage >= 2 ? 'bg-rose-600 text-white' : (r.akiStage === 1 ? 'bg-amber-500 text-slate-950' : 'bg-slate-100 text-slate-900')}"><div class="font-semibold opacity-90">KDIGO AKI Stage</div><div class="text-2xl font-extrabold">${r.akiStage > 0 ? 'AKI Stage ' + r.akiStage : 'No AKI Criteria Met'}</div><div class="text-[11px] opacity-90">${r.crRatio ? 'Cr Ratio: ' + r.crRatio + '× baseline' : 'Enter baseline Cr for ratio'}</div></div>
            </div>
            ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox('renal-schwartz-work', [
              `Bedside Schwartz eGFR = (36.5 × ${r.ht} cm) ÷ ${r.cr} µmol/L = ${r.egfr} mL/min/1.73m²`,
              `Urine Output = ${ui.urineMl} mL ÷ (${ui.renalWtKg} kg × ${ui.urineHrs} h) = ${r.uopMlKgHr} mL/kg/hr`,
              r.crRatio ? `KDIGO Cr Ratio = ${r.cr} ÷ ${ui.baseCrUmol} = ${r.crRatio}× baseline → AKI Stage ${r.akiStage}` : `KDIGO AKI Stage: ${r.akiStage}`
            ]) : ''}
            ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('KDIGO AKI • Bedside Schwartz • SA STG Sec 6.3') : `<div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(r.ref)}</div>`}
          `}
        </div>
      `;
    } else if (ui.tab === 'vitals') {
      const ageM = validNum(ui.vitalsAgeMo, 0, 216);
      const APLS_BANDS = [
        { label: 'Neonate (<1 mo)', minM: 0, maxM: 1, hr: '110–160', rr: '30–50', sbp: '60–80', hypo: '<60', ett: '3.0–3.5 uncuffed' },
        { label: 'Infant (1–12 mo)', minM: 1, maxM: 12, hr: '100–160', rr: '25–40', sbp: '70–95', hypo: '<70', ett: '3.5–4.0 cuffed (3.0–3.5)' },
        { label: 'Toddler (1–2 y)', minM: 12, maxM: 24, hr: '95–140', rr: '25–35', sbp: '80–100', hypo: '<72', ett: '4.0 cuffed' },
        { label: 'Preschool (2–5 y)', minM: 24, maxM: 60, hr: '80–120', rr: '22–30', sbp: '85–105', hypo: '<70 + 2×age', ett: '4.5–5.0 cuffed' },
        { label: 'School Age (6–11 y)', minM: 60, maxM: 144, hr: '70–110', rr: '18–24', sbp: '90–115', hypo: '<70 + 2×age', ett: '5.5–6.5 cuffed' },
        { label: 'Adolescent (≥12 y)', minM: 144, maxM: 240, hr: '60–100', rr: '12–20', sbp: '100–125', hypo: '<90', ett: '6.5–7.5 cuffed' }
      ];
      const matchedBand = ageM !== null ? (APLS_BANDS.find(b => ageM >= b.minM && ageM < b.maxM) || APLS_BANDS[APLS_BANDS.length - 1]) : null;
      const ageY = ageM !== null ? (ageM / 12) : null;
      const calcHypo = ageY !== null ? (ageY < 1 ? 70 : (ageY >= 10 ? 90 : Math.round(70 + 2 * ageY))) : null;

      const fCm = validNum(ui.fatherCm, 110, 230);
      const mCm = validNum(ui.motherCm, 110, 230);
      let mphHtml = '<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">Enter valid Father and Mother heights (110–230 cm). Decimal commas (e.g. 165,5) are supported.</div>';
      if (fCm !== null && mCm !== null) {
        const mph = ui.mphSex === 'm' ? ((fCm + mCm + 13) / 2) : ((fCm + mCm - 13) / 2);
        const low = (mph - 8.5).toFixed(1);
        const high = (mph + 8.5).toFixed(1);
        mphHtml = `
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div class="p-4 rounded-xl bg-teal-50 border border-teal-200">
              <div class="text-teal-800 font-semibold">Mid-Parental Height (MPH)</div>
              <div class="text-2xl font-extrabold text-teal-950">${mph.toFixed(1)} <span class="text-xs font-normal">cm</span></div>
              <div class="text-[11px] text-teal-800 font-semibold">${ui.mphSex === 'm' ? 'Boy: (F + M + 13) ÷ 2' : 'Girl: (F + M − 13) ÷ 2'}</div>
            </div>
            <div class="p-4 rounded-xl bg-sky-50 border border-sky-200">
              <div class="text-sky-800 font-semibold">Target Adult Height Range (±8.5 cm)</div>
              <div class="text-2xl font-extrabold text-sky-950">${low} – ${high} <span class="text-xs font-normal">cm</span></div>
              <div class="text-[11px] text-sky-800 font-semibold">~3rd to 97th genetic target centile</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-slate-700 font-semibold">Clinical Use (Short Stature Workup)</div>
              <div class="text-[11px] text-slate-700 leading-relaxed mt-1">Compare child’s projected adult height centile against MPH target range. Deviation &gt;2 SD below MPH warrants endocrine / systemic evaluation (Nelson 8e Ch. 173).</div>
            </div>
          </div>
        `;
      }

      panel = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">Paediatric Normal Vitals by Age (APLS 7th Ed)</h3>
              <p class="text-xs text-slate-500">Enter age in months (supports decimal commas, e.g. 18,5) to highlight age-specific HR, RR, SBP &amp; hypotension threshold.</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs items-end">
              <label class="space-y-1">
                <span class="font-bold text-slate-700">Child Age (months, 0–216)</span>
                <input type="text" inputmode="decimal" value="${esc(ui.vitalsAgeMo)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('vitalsAgeMo', this.value)" class="w-full px-3 py-2 min-h-[44px] rounded-xl border border-slate-300 font-semibold" />
              </label>
              ${matchedBand ? `
                <div class="sm:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div class="p-3 rounded-xl bg-teal-50 border border-teal-200"><div class="text-[10px] font-bold text-teal-800 uppercase">HR (bpm)</div><div class="text-base font-extrabold text-teal-950">${matchedBand.hr}</div></div>
                  <div class="p-3 rounded-xl bg-sky-50 border border-sky-200"><div class="text-[10px] font-bold text-sky-800 uppercase">RR (/min)</div><div class="text-base font-extrabold text-sky-950">${matchedBand.rr}</div></div>
                  <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-[10px] font-bold text-emerald-800 uppercase">Normal SBP</div><div class="text-base font-extrabold text-emerald-950">${matchedBand.sbp}</div></div>
                  <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-[10px] font-bold text-rose-800 uppercase">Hypotension</div><div class="text-base font-extrabold text-rose-950">&lt;${calcHypo} mmHg</div></div>
                </div>
              ` : '<div class="sm:col-span-2 p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">Enter a valid age between 0 and 216 months.</div>'}
            </div>
            <details class="rounded-xl border border-slate-200 bg-slate-50/70">
              <summary class="px-4 py-3 text-xs font-extrabold text-slate-800 cursor-pointer select-none min-h-[44px] flex items-center justify-between">
                <span>Full APLS 7e Age-Band Vitals &amp; ETT Reference Table</span>
                <span class="text-teal-700">Tap to expand / collapse ▾</span>
              </summary>
              <div class="p-3 overflow-x-auto border-t border-slate-200 bg-white">
                <table class="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-100 text-slate-700">
                      <th class="p-2 font-bold">Age Band</th>
                      <th class="p-2 font-bold">HR (bpm)</th>
                      <th class="p-2 font-bold">RR (/min)</th>
                      <th class="p-2 font-bold">Normal SBP</th>
                      <th class="p-2 font-bold">Hypotension</th>
                      <th class="p-2 font-bold">ETT Size</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200">
                    ${APLS_BANDS.map(b => `
                      <tr class="${matchedBand && matchedBand.label === b.label ? 'bg-teal-50 font-bold' : ''}">
                        <td class="p-2 text-slate-900">${esc(b.label)}</td>
                        <td class="p-2">${esc(b.hr)}</td>
                        <td class="p-2">${esc(b.rr)}</td>
                        <td class="p-2">${esc(b.sbp)}</td>
                        <td class="p-2 text-rose-700 font-semibold">${esc(b.hypo)}</td>
                        <td class="p-2">${esc(b.ett)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </details>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">Mid-Parental Height (MPH) &amp; Genetic Target Calculator</h3>
              <p class="text-xs text-slate-500">Tanner formula • Boys: (Father + Mother + 13) ÷ 2 • Girls: (Father + Mother − 13) ÷ 2</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label class="space-y-1">
                <span class="font-bold text-slate-700">Child Sex</span>
                <select onchange="GROWTH_BP_MODULE.set('mphSex', this.value)" class="w-full px-3 py-2 min-h-[44px] rounded-xl border border-slate-300 bg-white font-semibold">
                  <option value="m" ${ui.mphSex === 'm' ? 'selected' : ''}>Male (Boy)</option>
                  <option value="f" ${ui.mphSex === 'f' ? 'selected' : ''}>Female (Girl)</option>
                </select>
              </label>
              <label class="space-y-1">
                <span class="font-bold text-slate-700">Father’s Height (cm)</span>
                <input type="text" inputmode="decimal" value="${esc(ui.fatherCm)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('fatherCm', this.value)" class="w-full px-3 py-2 min-h-[44px] rounded-xl border border-slate-300 font-semibold" />
              </label>
              <label class="space-y-1">
                <span class="font-bold text-slate-700">Mother’s Height (cm)</span>
                <input type="text" inputmode="decimal" value="${esc(ui.motherCm)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="GROWTH_BP_MODULE.set('motherCm', this.value)" class="w-full px-3 py-2 min-h-[44px] rounded-xl border border-slate-300 font-semibold" />
              </label>
            </div>
            ${mphHtml}
          </div>
        </div>
      `;
    }

    return `
      <div class="space-y-5">
        <div>
          <h2 class="text-xl font-extrabold text-slate-900">Growth, Paediatric BP &amp; Renal Workbench</h2>
          <p class="text-xs text-slate-500">WHO LMS Z-Scores &amp; MUAC • Height-Adjusted Paediatric BP Centiles (SA STG Sec 4.11) • Bedside Schwartz eGFR &amp; KDIGO AKI (Sec 6.3)</p>
        </div>
        <div class="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          ${tabs.map(t => `
            <button type="button" onclick="GROWTH_BP_MODULE.setTab('${t.id}')" class="flex-1 min-w-[160px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition ${ui.tab === t.id ? 'bg-teal-700 text-white shadow' : 'text-slate-700 hover:bg-slate-100'}">
              <i data-lucide="${t.icon}" class="w-4 h-4 shrink-0"></i><span>${esc(t.label)}</span>
            </button>
          `).join('')}
        </div>
        ${panel}
      </div>
    `;
  }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') window.HUB.renderCurrentView();
  }

  window.GROWTH_BP_MODULE = {
    renderView,
    setTab(t) { ui.tab = t; rerender(); },
    set(k, v) { ui[k] = v; rerender(); },
    togglePreterm() { ui.preterm = !ui.preterm; rerender(); },
    calcGrowth,
    calcBp,
    calcRenal
  };
})();
