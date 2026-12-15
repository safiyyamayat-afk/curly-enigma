/* ============================================================================
 * MAYAT STUDY HUB v21.0 — NEONATOLOGY CLINICAL WORKBENCH
 * Grounded in SA Paediatric Hospital Level STG & EML (5th Ed, Mar 2026) Ch 19,
 * NICE CG98 Bilirubin Thresholds, & CHBAH (Bara) NICU Protocols.
 * ============================================================================ */
(function () {
  'use strict';

  const ui = {
    tab: 'bilirubin',
    gaWks: '38',
    pnaHrs: '48',
    tsbUmol: '260',
    girWt: '1.8',
    tfiMlKgDay: '120',
    dexPct: '10',
    mixTargetPct: '12.5',
    mixTotalMl: '200',
    mixBasePct: '10',
    resusWt: '1.5',
    resusGa: '32',
    thompson: {
      tone: 0,
      consciousness: 0,
      fits: 0,
      posture: 0,
      moro: 0,
      grasp: 0,
      suck: 0,
      respiration: 0,
      fontanelle: 0
    }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function validNum(val, min, max) {
    const n = Number(val);
    if (val === '' || val == null || !Number.isFinite(n) || n < min || n > max) return null;
    return n;
  }

  // Deterministic NICE / SA STG (Sec 19.8) Bilirubin Threshold Calculation
  function calcBilirubin(gaWks, pnaHrs, tsbUmol) {
    const ga = validNum(gaWks, 23, 42);
    const hrs = validNum(pnaHrs, 0, 336);
    const tsb = validNum(tsbUmol, 1, 1000);
    if (ga === null || hrs === null || tsb === null) {
      return { valid: false, error: 'Enter valid Gestation (23–42 wks), Postnatal Age (0–336 hrs), and TSB (1–1000 µmol/L).' };
    }

    let ptThresh, etThresh;
    if (ga >= 38) {
      // Term >=38w NICE / SA STG curve: 0h (100/100), 24h (200/300), 48h (250/350), 72h (300/400), 96h+ (350/450)
      const pts = [
        [0, 100, 100],
        [24, 200, 300],
        [48, 250, 350],
        [72, 300, 400],
        [96, 350, 450]
      ];
      if (hrs >= 96) {
        ptThresh = 350;
        etThresh = 450;
      } else {
        let idx = 0;
        for (let i = 0; i < pts.length - 1; i++) {
          if (hrs >= pts[i][0] && hrs <= pts[i + 1][0]) { idx = i; break; }
        }
        const [h0, p0, e0] = pts[idx];
        const [h1, p1, e1] = pts[idx + 1];
        const frac = (hrs - h0) / (h1 - h0);
        ptThresh = Math.round(p0 + frac * (p1 - p0));
        etThresh = Math.round(e0 + frac * (e1 - e0));
      }
    } else {
      // Preterm <38w NICE / SA STG linear ramp 0h -> 72h plateau
      const ptPlateau = Math.max(130, Math.round(ga * 10 - 100));
      const etPlateau = Math.max(230, Math.round(ga * 10));
      const ptStart = 40;
      const etStart = 80;
      const frac = Math.min(1, hrs / 72);
      ptThresh = Math.round(ptStart + frac * (ptPlateau - ptStart));
      etThresh = Math.round(etStart + frac * (etPlateau - etStart));
    }

    let status = 'below';
    let label = 'Below Phototherapy Threshold';
    let action = 'Monitor clinically & repeat TSB in 6–12h if rising rapidly (>8.5 µmol/L/hr) or haemolysis suspected.';
    if (tsb >= etThresh) {
      status = 'exchange';
      label = 'EXCHANGE TRANSFUSION THRESHOLD REACHED';
      action = 'Start continuous intensive phototherapy immediately, prepare double-volume exchange transfusion (160 mL/kg), check blood group/DAT/G6PD, and escalate to NICU consultant.';
    } else if (tsb >= ptThresh) {
      status = 'phototherapy';
      label = 'START PHOTOTHERAPY';
      action = 'Initiate intensive phototherapy (≥30 µW/cm²/nm), ensure adequate hydration/feeds, and repeat TSB in 4–6 hours.';
    }

    return {
      valid: true,
      ga, hrs, tsb,
      ptThresh,
      etThresh,
      marginToPt: ptThresh - tsb,
      marginToEt: etThresh - tsb,
      status, label, action,
      ref: 'SA Paediatric STG 5th Ed (Sec 19.8 Neonatal Jaundice) & NICE CG98 Thresholds'
    };
  }

  // Deterministic TPN / Neonatal Fluids & GIR + Dextrose Mixing Helper
  function calcGir(wtKg, tfiMlKgDay, dexPct, mixTargetPct, mixTotalMl, mixBasePct) {
    const wt = validNum(wtKg, 0.35, 10);
    const tfi = validNum(tfiMlKgDay, 20, 220);
    const dex = validNum(dexPct, 0, 30);
    if (wt === null || tfi === null || dex === null) {
      return { valid: false, error: 'Enter valid Weight (0.35–10 kg), TFI (20–220 mL/kg/day), and Dextrose % (0–30%).' };
    }
    const mlDay = +(wt * tfi).toFixed(1);
    const mlHr = +(mlDay / 24).toFixed(2);
    // GIR (mg/kg/min) = (TFI mL/kg/day * Dex%) / 144
    const gir = +((tfi * dex) / 144).toFixed(2);
    const centralLineRequired = dex > 12.5;
    let girStatus = 'target';
    let girNote = 'Within target neonatal GIR (4–8 mg/kg/min).';
    if (gir < 4) { girStatus = 'low'; girNote = 'Below standard neonatal target (4–8 mg/kg/min) — monitor HGT closely for hypoglycaemia.'; }
    else if (gir > 12) { girStatus = 'high'; girNote = 'High GIR (>12 mg/kg/min) — monitor for hyperglycaemia/osmotic diuresis; consider hyperinsulinism workup if required to maintain euglycaemia.'; }
    else if (gir > 8) { girStatus = 'elevated'; girNote = 'Above basal 4–8 mg/kg/min (acceptable for hypoglycaemia escalation up to 12 mg/kg/min).'; }

    // Dextrose Mixing Helper (Alligation method using 50% Dextrose + Base 5% or 10%)
    let mix = null;
    const tgt = validNum(mixTargetPct, 5, 25);
    const tot = validNum(mixTotalMl, 10, 1000);
    const base = validNum(mixBasePct, 0, 10);
    if (tgt !== null && tot !== null && base !== null && tgt >= base && tgt <= 50) {
      const dex50Ml = +(((tgt - base) / (50 - base)) * tot).toFixed(1);
      const baseMl = +(tot - dex50Ml).toFixed(1);
      mix = { targetPct: tgt, totalMl: tot, basePct: base, baseMl, dex50Ml, centralFlag: tgt > 12.5 };
    }

    return {
      valid: true, wt, tfi, dex, mlDay, mlHr, gir,
      centralLineRequired, girStatus, girNote, mix,
      ref: 'SA Paediatric STG 5th Ed (Sec 19.10 Neonatal Hypoglycaemia & Fluids) & CHBAH NICU'
    };
  }

  // Deterministic Neonatal Resuscitation & Line Depths (SA RCSA/SAPA Manual + SA STG)
  function calcResus(wtKg, gaWks) {
    const wt = validNum(wtKg, 0.35, 6);
    const ga = validNum(gaWks || 38, 22, 43);
    if (wt === null || ga === null) {
      return { valid: false, error: 'Enter valid neonatal Weight (0.35–6 kg) and Gestation (22–43 wks).' };
    }
    const ettSize = wt < 1.0 ? '2.5 mm' : (wt < 2.0 ? '3.0 mm' : (wt <= 3.0 ? '3.5 mm' : '3.5–4.0 mm'));
    const ettDepthCm = +(6 + wt).toFixed(1);
    const bladeSize = (ga < 34 || wt < 2.0) ? 'Size 0 (straight)' : 'Size 1 (straight)';
    const startO2 = ga < 35 ? '30–40% O₂ (Preterm)' : '21% Room Air (Term)';
    const plasticWrap = wt < 1.5 || ga < 30;
    const uvcDepthCm = +(1.5 * wt + 5.5).toFixed(1);
    const uacHighCm = +(3 * wt + 9).toFixed(1);
    const uacLowCm = +(wt + 7).toFixed(1);
    const adrenalineMinMl = +(wt * 0.1).toFixed(2);
    const adrenalineMaxMl = +(wt * 0.3).toFixed(2);
    const adrenalineEttMl = +(wt * 1.0).toFixed(1);
    const salineBolusMl = +(wt * 10).toFixed(1);
    const dex10BolusMl = +(wt * 2).toFixed(1);
    const dex10MaxMl = +(wt * 4).toFixed(1);
    const nahco3Ml = +(wt * 2).toFixed(1);
    const naloxoneMg = +(wt * 0.1).toFixed(2);
    const naloxoneMl = +(wt * 0.25).toFixed(2);

    return {
      valid: true, wt, ga, ettSize, ettDepthCm, bladeSize, startO2, plasticWrap,
      uvcDepthCm, uacHighCm, uacLowCm,
      adrenalineMinMl, adrenalineMaxMl, adrenalineEttMl,
      salineBolusMl, dex10BolusMl, dex10MaxMl, nahco3Ml, naloxoneMg, naloxoneMl,
      ref: 'SA Neonatal Resuscitation Manual (SAPA / RCSA / USANA, 6th Ed) & SA Paediatric STG Sec 19.1 / 19.10'
    };
  }

  const FALLBACK_THOMPSON_SIGNS = [
    { key: 'tone',          label: 'Tone',          opts: ['Normal', 'Hypertonia', 'Hypotonia', 'Flaccid'] },
    { key: 'consciousness', label: 'Consciousness', opts: ['Normal', 'Hyperalert, stare', 'Lethargic', 'Comatosed'] },
    { key: 'fits',          label: 'Fits',          opts: ['Normal', 'Infrequent (< 3/day)', 'Frequent (> 2/day)'] },
    { key: 'posture',       label: 'Posture',       opts: ['Normal', 'Fisting / cycling', 'Strong, distal flexion', 'Decerebrate'] },
    { key: 'moro',          label: 'Moro',          opts: ['Normal', 'Partial', 'Absent'] },
    { key: 'grasp',         label: 'Grasp',         opts: ['Normal', 'Poor', 'Absent'] },
    { key: 'suck',          label: 'Suck',          opts: ['Normal', 'Poor', 'Absent ± bites'] },
    { key: 'respiration',   label: 'Respiration',   opts: ['Normal', 'Hyperventilation', 'Brief apnoea', 'Apnoea'] },
    { key: 'fontanelle',    label: 'Fontanelle',    opts: ['Normal', 'Full, not tense', 'Tense'] }
  ];

  // South African Thompson HIE Score (9 Clinical Signs, Max 22)
  function calcThompson(thompsonObj) {
    const src = thompsonObj || ui.thompson;
    const keys = ['tone', 'consciousness', 'fits', 'posture', 'moro', 'grasp', 'suck', 'respiration', 'fontanelle'];
    let total = 0;
    keys.forEach((k) => {
      const v = Number(src[k]);
      if (Number.isFinite(v) && v >= 0) total += v;
    });
    const coolingEligible = total >= 7;
    let band = 'Normal';
    let tone = 'emerald';
    let title = `Thompson Score ${total} / 22 — Normal`;
    let action = 'Normal neurological examination. Routine newborn care, maintain normothermia (36.5–37.5°C), and monitor HGT (target 2.6–8 mmol/L).';

    if (total >= 15) {
      band = 'Severe HIE';
      tone = 'rose';
      title = `Thompson Score ${total} / 22 — Severe HIE`;
      action = 'SEVERE HIE (15–22) — URGENT NICU & THERAPEUTIC HYPOTHERMIA (if < 6 hrs of life, ≥ 36 wks). Cool to 33–34°C × 72 h, rewarm ≤ 0.5°C/hour over 6–8 hours to 36.5°C, secure airway/ventilation, treat seizures (Phenobarbitone 20 mg/kg IV load), maintain HGT 2.6–8 mmol/L.';
    } else if (total >= 11) {
      band = 'Moderate HIE';
      tone = 'amber';
      title = `Thompson Score ${total} / 22 — Moderate HIE`;
      action = 'MODERATE HIE (11–14) — ELIGIBLE FOR THERAPEUTIC HYPOTHERMIA (SA threshold ≥ 7 within 6 hrs of life, ≥ 36 wks). Cool to 33–34°C × 72 h, rewarm ≤ 0.5°C/hour over 6–8 hours to 36.5°C, maintain HGT 2.6–8 mmol/L, monitor for seizures (Phenobarbitone 20 mg/kg IV load), arrange NICU bed.';
    } else if (total >= 7) {
      band = 'Mild HIE (SA Cooling Threshold Met)';
      tone = 'amber';
      title = `Thompson Score ${total} / 22 — Mild HIE (Cooling Eligible ≥ 7)`;
      action = 'MEETS SOUTH AFRICAN COOLING THRESHOLD (Thompson ≥ 7 within 6 hrs of life, ≥ 36 wks). Initiate therapeutic hypothermia (33–34°C × 72 h, rewarm ≤ 0.5°C/hour over 6–8 hours to 36.5°C), maintain HGT 2.6–8 mmol/L, serial Thompson scoring, arrange NICU bed.';
    } else if (total >= 1) {
      band = 'Mild HIE';
      tone = 'emerald';
      title = `Thompson Score ${total} / 22 — Mild HIE`;
      action = 'Mild HIE (1–6) — below SA cooling cut-off (≥ 7). Supportive care, maintain normothermia (36.5–37.5°C), HGT 2.6–8 mmol/L, and repeat Thompson score every 1–2 hrs during the first 6 hours of life to catch progression.';
    }

    return {
      total,
      max: 22,
      band,
      coolingEligible,
      tone,
      title,
      action,
      ref: 'South African Thompson Score for HIE (Max 22) & SA Paediatric STG Sec 19.3 / SA Neonatal Resuscitation Manual'
    };
  }

  function renderView() {
    const tabs = [
      { id: 'bilirubin', label: 'Bilirubin (PT / Exchange)', icon: 'sun' },
      { id: 'gir', label: 'TPN / Fluids & GIR', icon: 'droplets' },
      { id: 'resus', label: 'SA Neonatal Resus & Lines', icon: 'ruler' },
      { id: 'thompson', label: 'Thompson HIE Score', icon: 'brain' }
    ];

    let panel = '';
    if (ui.tab === 'bilirubin') {
      const r = calcBilirubin(ui.gaWks, ui.pnaHrs, ui.tsbUmol);
      const badgeCls = !r.valid ? 'bg-rose-100 text-rose-900 border-rose-300'
        : r.status === 'exchange' ? 'bg-rose-600 text-white border-rose-700'
        : r.status === 'phototherapy' ? 'bg-amber-500 text-slate-950 border-amber-600'
        : 'bg-emerald-600 text-white border-emerald-700';

      panel = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">Bilirubin Phototherapy &amp; Exchange Transfusion Checker</h3>
              <p class="text-xs text-slate-500">Gestational-age &amp; hour-specific thresholds (SA STG Sec 19.8 / NICE CG98)</p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200 text-[11px] font-bold">SI Units (µmol/L)</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <label class="space-y-1">
              <span class="font-bold text-slate-700">Gestational Age (23–42 wks)</span>
              <input type="number" inputmode="decimal" min="23" max="42" step="1" value="${esc(ui.gaWks)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="NEONATAL_MODULE.set('gaWks', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" />
            </label>
            <label class="space-y-1">
              <span class="font-bold text-slate-700">Postnatal Age (0–336 hrs)</span>
              <input type="number" inputmode="decimal" min="0" max="336" step="1" value="${esc(ui.pnaHrs)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="NEONATAL_MODULE.set('pnaHrs', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" />
            </label>
            <label class="space-y-1">
              <span class="font-bold text-slate-700">Total Serum Bilirubin (µmol/L)</span>
              <input type="number" inputmode="decimal" min="1" max="1000" step="1" value="${esc(ui.tsbUmol)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="NEONATAL_MODULE.set('tsbUmol', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" />
            </label>
          </div>

          ${!r.valid ? `
            <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(r.error)}</div>
          ` : `
            <div class="p-4 rounded-xl border ${badgeCls} space-y-1">
              <div class="text-sm font-extrabold tracking-tight">${esc(r.label)}</div>
              <div class="text-xs opacity-95">${esc(r.action)}</div>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500">Current TSB</div><div class="text-lg font-extrabold text-slate-900">${r.tsb} µmol/L</div></div>
              <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-amber-800 font-semibold">Phototherapy Line</div><div class="text-lg font-extrabold text-amber-950">${r.ptThresh} µmol/L</div><div class="text-[11px] text-amber-700">${r.marginToPt >= 0 ? r.marginToPt + ' below' : Math.abs(r.marginToPt) + ' ABOVE'}</div></div>
              <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-800 font-semibold">Exchange Line</div><div class="text-lg font-extrabold text-rose-950">${r.etThresh} µmol/L</div><div class="text-[11px] text-rose-700">${r.marginToEt >= 0 ? r.marginToEt + ' below' : Math.abs(r.marginToEt) + ' ABOVE'}</div></div>
              <div class="p-3 rounded-xl bg-teal-50 border border-teal-200"><div class="text-teal-800 font-semibold">Prolonged Jaundice Rule</div><div class="text-[11px] text-teal-900 font-semibold mt-0.5">&gt;14d term / &gt;21d preterm → Split Bilirubin. Conj &gt;17 µmol/L = NO phototherapy (exclude Biliary Atresia).</div></div>
            </div>
            <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950 font-semibold">
              ⚠ SA STG / NICE CG98 Risk-Factor Note: Lower thresholds apply if isoimmune haemolysis (Rh/ABO DAT+), G6PD deficiency, sepsis, acidosis, hypoxia, or albumin &lt; 30 g/L.
            </div>
            <div class="text-[11px] text-slate-500 font-semibold">Source: Thompson et al. (Cape Town, 1997) • SA Paediatric STG Ch. 19.3 • SA Neonatal Resuscitation Manual</div>
          `}
        </div>
      `;
    } else if (ui.tab === 'gir') {
      const r = calcGir(ui.girWt, ui.tfiMlKgDay, ui.dexPct, ui.mixTargetPct, ui.mixTotalMl, ui.mixBasePct);
      panel = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">Neonatal TPN / Fluids &amp; GIR Calculator</h3>
              <p class="text-xs text-slate-500">Target basal GIR: 4–8 mg/kg/min • Peripheral max: 12.5% Dextrose</p>
            </div>
            <div class="grid grid-cols-3 gap-2.5 text-xs">
              <label class="space-y-1"><span class="font-bold text-slate-700">Weight (kg)</span><input type="number" inputmode="decimal" min="0.35" max="10" step="0.05" value="${esc(ui.girWt)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="NEONATAL_MODULE.set('girWt', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
              <label class="space-y-1"><span class="font-bold text-slate-700">TFI (mL/kg/d)</span><input type="number" inputmode="decimal" min="20" max="220" step="5" value="${esc(ui.tfiMlKgDay)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="NEONATAL_MODULE.set('tfiMlKgDay', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
              <label class="space-y-1"><span class="font-bold text-slate-700">Dextrose (%)</span><input type="number" inputmode="decimal" min="0" max="30" step="0.1" value="${esc(ui.dexPct)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="NEONATAL_MODULE.set('dexPct', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            </div>

            ${!r.valid ? `<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(r.error)}</div>` : `
              ${r.centralLineRequired ? `
                <div class="p-3 rounded-xl bg-rose-600 text-white text-xs font-extrabold">
                  ⚠ CENTRAL LINE MANDATORY (&gt;12.5% Dextrose): ${r.dex}% Dextrose MUST be infused via UVC or PICC — do NOT infuse peripherally (extravasation necrosis risk).
                </div>
              ` : ''}
              <div class="grid grid-cols-3 gap-2.5 text-xs">
                <div class="p-3 rounded-xl bg-teal-50 border border-teal-200"><div class="text-teal-700">Hourly Rate</div><div class="text-lg font-extrabold text-teal-950">${r.mlHr} mL/hr</div><div class="text-[11px] text-teal-700">${r.mlDay} mL/24h</div></div>
                <div class="p-3 rounded-xl ${r.girStatus === 'target' ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'} border"><div class="text-slate-600">Calculated GIR</div><div class="text-lg font-extrabold text-slate-950">${r.gir}</div><div class="text-[11px] font-semibold">mg/kg/min</div></div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500">Access Route</div><div class="text-sm font-extrabold ${r.centralLineRequired ? 'text-rose-700' : 'text-emerald-700'}">${r.centralLineRequired ? 'Central (UVC/PICC)' : 'Peripheral OK'}</div></div>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium">${esc(r.girNote)}</div>
              <div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(r.ref)}</div>
            `}
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">Bedside Dextrose Mixing Helper (Alligation)</h3>
              <p class="text-xs text-slate-500">Mix 50% Dextrose into 5% or 10% base fluid to hit exact target concentration</p>
            </div>
            <div class="grid grid-cols-3 gap-2.5 text-xs">
              <label class="space-y-1"><span class="font-bold text-slate-700">Target %</span><input type="number" inputmode="decimal" min="5" max="25" step="0.1" value="${esc(ui.mixTargetPct)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="NEONATAL_MODULE.set('mixTargetPct', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
              <label class="space-y-1"><span class="font-bold text-slate-700">Total Vol (mL)</span><input type="number" inputmode="decimal" min="10" max="1000" step="10" value="${esc(ui.mixTotalMl)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="NEONATAL_MODULE.set('mixTotalMl', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
              <label class="space-y-1"><span class="font-bold text-slate-700">Base Fluid</span>
                <select onchange="NEONATAL_MODULE.set('mixBasePct', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white font-semibold">
                  <option value="10" ${ui.mixBasePct === '10' ? 'selected' : ''}>10% Dextrose</option>
                  <option value="5" ${ui.mixBasePct === '5' ? 'selected' : ''}>5% Dextrose</option>
                  <option value="0" ${ui.mixBasePct === '0' ? 'selected' : ''}>0% (Saline/Water)</option>
                </select>
              </label>
            </div>
            ${r.valid && r.mix ? `
              <div class="p-4 rounded-xl bg-indigo-50 border border-indigo-200 space-y-2 text-xs">
                <div class="font-extrabold text-indigo-950">To prepare ${r.mix.totalMl} mL of ${r.mix.targetPct}% Dextrose:</div>
                <div class="flex justify-between py-1 border-b border-indigo-200/70"><span>Base (${r.mix.basePct}% Dextrose):</span><strong class="font-mono text-sm text-indigo-950">${r.mix.baseMl} mL</strong></div>
                <div class="flex justify-between py-1"><span>Add 50% Dextrose:</span><strong class="font-mono text-sm text-indigo-950">${r.mix.dex50Ml} mL</strong></div>
                ${r.mix.centralFlag ? `<div class="text-rose-700 font-extrabold pt-1">⚠ Exceeds 12.5% — Central venous access required!</div>` : ''}
              </div>
            ` : `<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">Ensure Target % ≥ Base % and Total Volume is 10–1000 mL.</div>`}
          </div>
        </div>
      `;
    } else if (ui.tab === 'resus') {
      const r = calcResus(ui.resusWt, ui.resusGa);
      const spo2Targets = (window.HUB_NEONATAL_RESUS && window.HUB_NEONATAL_RESUS.preductalSpo2) || [
        { time: '1 min', target: '> 60%' }, { time: '2 min', target: '> 65%' }, { time: '3 min', target: '> 70%' },
        { time: '4 min', target: '> 75%' }, { time: '5 min', target: '> 80%' }, { time: '> 10 min', target: '90–95%' }
      ];
      panel = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-extrabold text-base text-slate-900">SA Neonatal Resuscitation, Drugs &amp; Line Depths</h3>
                <p class="text-xs text-slate-500">SA Neonatal Resuscitation Manual (SAPA / RCSA / USANA 6th Ed) • SA STG Sec 19.1 &amp; 19.10</p>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-[11px] font-bold">SA RCSA / SAPA</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <label class="space-y-1"><span class="font-bold text-slate-700">Birth / Current Weight (kg)</span><input type="number" inputmode="decimal" min="0.35" max="6" step="0.1" value="${esc(ui.resusWt)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="NEONATAL_MODULE.set('resusWt', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
              <label class="space-y-1"><span class="font-bold text-slate-700">Gestation (wks)</span><input type="number" inputmode="decimal" min="22" max="43" step="1" value="${esc(ui.resusGa)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="NEONATAL_MODULE.set('resusGa', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
              ${r.valid ? `
                <div class="p-2.5 rounded-xl bg-teal-50 border border-teal-200"><div class="text-teal-700 font-semibold">Starting FiO₂</div><div class="text-sm font-extrabold text-teal-950">${esc(r.startO2)}</div><div class="text-[11px] text-teal-700">Blade: ${esc(r.bladeSize)}</div></div>
                <div class="p-2.5 rounded-xl ${r.plasticWrap ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-200'} border"><div class="text-slate-700 font-semibold">Thermoregulation</div><div class="text-xs font-extrabold text-slate-950">${r.plasticWrap ? 'VLBW Plastic Wrap (NO drying torso)' : 'Dry + warm towels (36.5–37.5°C)'}</div><div class="text-[11px] text-slate-600">Room 23–25°C • DCC 30–60 s</div></div>
              ` : ''}
            </div>
            ${!r.valid ? `<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(r.error)}</div>` : `
              <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200"><div class="text-teal-700 font-semibold">Uncuffed ETT Size</div><div class="text-xl font-extrabold text-teal-950">${r.ettSize}</div><div class="text-[11px] text-teal-700">Lip depth (wt + 6): <strong>${r.ettDepthCm} cm</strong> • Max 20 s/attempt</div></div>
                <div class="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-indigo-700 font-semibold">UVC Depth (Shukla)</div><div class="text-xl font-extrabold text-indigo-950">${r.uvcDepthCm} cm</div><div class="text-[11px] text-indigo-700">Emergency UVC: cut 2 cm, 5F until blood draws back (tip IVC, NEVER liver)</div></div>
                <div class="p-3.5 rounded-xl bg-violet-50 border border-violet-200"><div class="text-violet-700 font-semibold">UAC High (T6–T9)</div><div class="text-xl font-extrabold text-violet-950">${r.uacHighCm} cm</div><div class="text-[11px] text-violet-700">Low (L3–L4): <strong>${r.uacLowCm} cm</strong></div></div>
                <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-700 font-semibold">Adrenaline 1:10 000</div><div class="text-lg font-extrabold text-rose-950">IV: ${r.adrenalineMinMl}–${r.adrenalineMaxMl} mL</div><div class="text-[11px] text-rose-800">0.1–0.3 mL/kg + 2 mL NS flush q3–5m • <strong>ETT bridge: ${r.adrenalineEttMl} mL</strong> (1 mL/kg)</div></div>
                <div class="p-3.5 rounded-xl bg-sky-50 border border-sky-200"><div class="text-sky-700 font-semibold">0.9% NaCl Bolus</div><div class="text-xl font-extrabold text-sky-950">${r.salineBolusMl} mL</div><div class="text-[11px] text-sky-700">10 mL/kg IV over 5–10 min</div></div>
                <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200"><div class="text-amber-800 font-semibold">10% Dextrose Bolus</div><div class="text-xl font-extrabold text-amber-950">${r.dex10BolusMl}–${r.dex10MaxMl} mL</div><div class="text-[11px] text-amber-800">2–4 mL/kg IV/oral • Target HGT 2.6–8 mmol/L</div></div>
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-300"><div class="text-slate-700 font-semibold">4.25% NaHCO₃ (Diluted 1:1)</div><div class="text-xl font-extrabold text-slate-950">${r.nahco3Ml} mL</div><div class="text-[11px] text-slate-700">2 mL/kg slow IV push ONLY in prolonged arrest after ventilation (<strong>NEVER ETT</strong>)</div></div>
                <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-emerald-800 font-semibold">Adult Naloxone (0.4 mg/mL)</div><div class="text-xl font-extrabold text-emerald-950">${r.naloxoneMl} mL (${r.naloxoneMg} mg)</div><div class="text-[11px] text-emerald-800">0.1 mg/kg IV/IM/SC after PPV • <strong>NEVER Neonatal Narcan</strong></div></div>
              </div>
              <div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(r.ref)}</div>
            `}
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="font-extrabold text-sm text-slate-900">SA Neonatal Resuscitation Manual — Delivery Room Quick Reference</h4>
              <span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold text-[11px]">Pre-ductal SpO₂ (Right Hand/Ear)</span>
            </div>
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-2">
              ${spo2Targets.map(s => `
                <div class="p-2 rounded-xl bg-teal-50 border border-teal-200 text-center">
                  <div class="text-[11px] font-bold text-teal-800">${esc(s.time)}</div>
                  <div class="text-sm font-extrabold text-teal-950">${esc(s.target)}</div>
                </div>
              `).join('')}
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div class="font-extrabold text-slate-900">Initial Steps, Delayed Cord Clamping &amp; Rule of 5 Suction</div>
                <ul class="list-disc pl-4 space-y-1 text-slate-700">
                  <li><strong>Delayed Cord Clamping:</strong> 30–60 s in vigorous term &amp; preterm infants (do <strong>NOT</strong> milk cord).</li>
                  <li><strong>Rule of 5 Suction:</strong> Mouth <em>then</em> nose, 8F/10F catheter, max <strong>5 cm</strong> depth, max <strong>5 s</strong>, suction ≤ <strong>100 mmHg</strong> (13.3 kPa).</li>
                  <li><strong>Meconium:</strong> NO routine intrapartum suctioning; vigorous meconium baby = NO tracheal suction.</li>
                </ul>
              </div>
              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div class="font-extrabold text-slate-900">PPV (T-Piece Neopuff), 4 Fs &amp; Rule of Three CPR</div>
                <ul class="list-disc pl-4 space-y-1 text-slate-700">
                  <li><strong>T-Piece (Neopuff):</strong> PIP <strong>20–25</strong> / PEEP <strong>5 cmH₂O</strong>, rate <strong>30–40/min</strong> ("bag, 2, 3"). Bagging &gt; 10 min → pass NGT.</li>
                  <li><strong>4 Fs Bag-Mask Traps:</strong> Too <em>Flexed</em> (EC clamp), Too <em>Forceful</em> (pneumothorax), Too <em>Fast</em>, Too <em>Flimsy</em>.</li>
                  <li><strong>Rule of Three CPR:</strong> Start if HR &lt; 60 after 30 s effective PPV + O₂; lower 1/3 sternum, 1/3 depth, <strong>3:1</strong> per 2 s (90:30/min), two-thumb encircling; stop when HR &gt; 60.</li>
                </ul>
              </div>
              <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
                <div class="font-extrabold text-amber-950">DOPES &amp; Special Surgical Conditions</div>
                <ul class="list-disc pl-4 space-y-1 text-amber-950">
                  <li><strong>DOPES:</strong> <strong>D</strong>isplaced ETT, <strong>O</strong>bstructed, <strong>P</strong>neumothorax, <strong>E</strong>quipment, <strong>S</strong>tomach distension.</li>
                  <li><strong>CDH:</strong> Immediate intubation + NGT — <strong>NO bag-mask</strong> ventilation.</li>
                  <li><strong>OA / TOF:</strong> Prone, head up 20°, Replogle pouch suction. <strong>Gastroschisis/Exomphalos:</strong> Prevent heat &amp; fluid loss (plastic wrap).</li>
                </ul>
              </div>
              <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200 space-y-1">
                <div class="font-extrabold text-rose-950">SA Resuscitation Ethics &amp; Discontinuation</div>
                <ul class="list-disc pl-4 space-y-1 text-rose-950">
                  <li>Do <strong>NOT</strong> confuse NICU ventilation cut-off (&lt; 1 000 g) with resuscitation (&gt; 600 g appropriate). Never "half resuscitate".</li>
                  <li>Consider stopping after <strong>10 min</strong> confirmed asystole (never rely on a single device) or Apgar 1–3 at <strong>20 min</strong> with no spontaneous breathing (exclude maternal MgSO₄, benzodiazepines, hypothermia).</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (ui.tab === 'thompson') {
      const r = calcThompson(ui.thompson);
      const signs = (window.HUB_NEONATAL_RESUS && window.HUB_NEONATAL_RESUS.thompsonSigns) || FALLBACK_THOMPSON_SIGNS;
      const bannerCls = r.tone === 'rose' ? 'bg-rose-600 text-white' : (r.tone === 'amber' ? 'bg-amber-500 text-slate-950' : 'bg-teal-700 text-white');
      panel = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">South African Thompson Score for HIE (9 Clinical Signs • Max 22)</h3>
              <p class="text-xs text-slate-500">SA Standard HIE Grading: 0 Normal • 1–10 Mild • 11–14 Moderate • 15–22 Severe • SA Cooling Threshold: ≥ 7 within 6 hrs</p>
            </div>
            <button type="button" onclick="NEONATAL_MODULE.resetThompson()" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">Reset to 0</button>
          </div>

          <div class="p-4 rounded-xl ${bannerCls} space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-base font-extrabold">${esc(r.title)}</div>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${r.coolingEligible ? 'bg-white/20 text-white border border-white/40' : 'bg-black/15 text-white'}">${r.coolingEligible ? 'SA COOLING ELIGIBLE (≥ 7)' : 'BELOW COOLING CUT-OFF (< 7)'}</span>
            </div>
            <div class="text-xs opacity-95">${esc(r.action)}</div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div class="p-2.5 rounded-xl bg-teal-50 border border-teal-200"><div class="text-teal-700 font-semibold">SA Cooling Window</div><div class="font-extrabold text-teal-950">≥ 7 within 6 hrs (≥ 36 wks)</div></div>
            <div class="p-2.5 rounded-xl bg-sky-50 border border-sky-200"><div class="text-sky-700 font-semibold">Target Core Temp</div><div class="font-extrabold text-sky-950">33–34°C × 72 hrs</div></div>
            <div class="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-indigo-700 font-semibold">Rewarming</div><div class="font-extrabold text-indigo-950">≤ 0.5°C/hr over 6–8h to 36.5°C</div></div>
            <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200"><div class="text-amber-800 font-semibold">Post-Resus HGT</div><div class="font-extrabold text-amber-950">2.6–8.0 mmol/L</div></div>
          </div>

          <div class="space-y-2">
            ${signs.map((s, sIdx) => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-xs font-extrabold text-slate-800">${sIdx + 1}. ${esc(s.label)}</span>
                  <span class="text-[11px] font-bold text-teal-700">Selected: ${ui.thompson[s.key] || 0}</span>
                </div>
                <div class="grid grid-cols-2 ${s.opts.length === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'} gap-2 text-xs">
                  ${s.opts.map((opt, scoreVal) => {
                    const active = Number(ui.thompson[s.key] || 0) === scoreVal;
                    return `<button type="button" onclick="NEONATAL_MODULE.setThompson('${s.key}', ${scoreVal})" class="px-3 py-2 rounded-lg border text-left font-semibold transition ${active ? 'bg-teal-700 text-white border-teal-700 shadow-sm' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'}"><span class="font-extrabold">${scoreVal}:</span> ${esc(opt)}</button>`;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>
          <div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(r.ref)}</div>
        </div>
      `;
    }

    return `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="flex flex-wrap items-center gap-2"><h2 class="text-xl font-extrabold text-slate-900">Neonatology Clinical Workbench</h2>${window.PATIENT_CTX ? window.PATIENT_CTX.auditBadge('SA RCSA/SAPA 6th Ed • Thompson HIE • SA STG Ch. 19', 'Dec 2026') : ''}</div>
            <p class="text-xs text-slate-500">SA Paediatric STG Ch 19 • Bilirubin Thresholds, TPN/GIR &amp; Dextrose Mixer, SA Neonatal Resus &amp; Lines, and Thompson HIE (SA)</p>
          </div>
          <button type="button" onclick="HUB.navigate('neonatal')" class="px-3 py-1.5 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-900 text-xs font-bold hover:bg-cyan-100">Open CHBAH Neonatal Teaching →</button>
        </div>
        <div class="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          ${tabs.map(t => `
            <button type="button" onclick="NEONATAL_MODULE.setTab('${t.id}')" class="flex-1 min-w-[140px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition ${ui.tab === t.id ? 'bg-teal-700 text-white shadow' : 'text-slate-700 hover:bg-slate-100'}">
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

  window.NEONATAL_MODULE = {
    renderView,
    setTab(t) { ui.tab = (t === 'sarnat' ? 'thompson' : t); rerender(); },
    set(k, v) { ui[k] = v; rerender(); },
    syncWeight(w) { ui.resusWt = String(w); ui.girWt = String(w); },
    resetFromPatient() { ui.resusWt = '1.5'; ui.girWt = '1.8'; },
    setThompson(k, v) { ui.thompson[k] = Number(v) || 0; rerender(); },
    resetThompson() { Object.keys(ui.thompson).forEach(k => { ui.thompson[k] = 0; }); rerender(); },
    calcBilirubin,
    calcGir,
    calcResus,
    calcThompson
  };
})();
