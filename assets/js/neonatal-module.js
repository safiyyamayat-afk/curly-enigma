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
    sarnat: {
      consciousness: 2,
      activity: 2,
      posture: 2,
      tone: 2,
      reflexes: 2,
      autonomic: 2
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

  // Deterministic Neonatal Resuscitation & Line Depths
  function calcResus(wtKg, gaWks) {
    const wt = validNum(wtKg, 0.35, 6);
    const ga = validNum(gaWks || 38, 22, 43);
    if (wt === null || ga === null) {
      return { valid: false, error: 'Enter valid neonatal Weight (0.35–6 kg) and Gestation (22–43 wks).' };
    }
    const ettSize = wt < 1.0 ? '2.5 mm' : (wt < 2.0 ? '3.0 mm' : (wt <= 3.0 ? '3.5 mm' : '3.5–4.0 mm'));
    const ettDepthCm = +(6 + wt).toFixed(1);
    const uvcDepthCm = +(1.5 * wt + 5.5).toFixed(1);
    const uacHighCm = +(3 * wt + 9).toFixed(1);
    const uacLowCm = +(wt + 7).toFixed(1);
    const adrenalineMinMl = +(wt * 0.1).toFixed(2);
    const adrenalineMaxMl = +(wt * 0.3).toFixed(2);
    const salineBolusMl = +(wt * 10).toFixed(1);
    const dex10BolusMl = +(wt * 2).toFixed(1); // SA STG 2 mL/kg 10% Dextrose

    return {
      valid: true, wt, ga, ettSize, ettDepthCm, uvcDepthCm, uacHighCm, uacLowCm,
      adrenalineMinMl, adrenalineMaxMl, salineBolusMl, dex10BolusMl,
      ref: 'SA Paediatric STG 5th Ed (Sec 19.1 Neonatal Resuscitation & Sec 19.10) & APLS 7e'
    };
  }

  // Sarnat HIE Staging Scorer
  function calcSarnat(sarnatObj) {
    const vals = Object.values(sarnatObj || ui.sarnat).map(Number);
    const counts = { 1: 0, 2: 0, 3: 0 };
    vals.forEach(v => { if (counts[v] !== undefined) counts[v]++; });
    let stage = 1;
    if (counts[3] >= 3 || (counts[3] >= 2 && counts[3] >= counts[2])) stage = 3;
    else if (counts[2] + counts[3] >= 3) stage = 2;
    const labels = {
      1: { title: 'Sarnat Stage I (Mild HIE)', tone: 'emerald', action: 'Supportive care, normothermia, serial neurological exams every 4–6h for first 24h. Therapeutic hypothermia NOT routinely indicated.' },
      2: { title: 'Sarnat Stage II (Moderate HIE)', tone: 'amber', action: 'ELIGIBLE FOR THERAPEUTIC HYPOTHERMIA (33.5°C × 72h) if ≥36 wks, ≥1.8 kg, <6 hrs postnatal age, and perinatal acidosis (pH ≤7.0 or BE ≤-16). Urgent NICU referral.' },
      3: { title: 'Sarnat Stage III (Severe HIE)', tone: 'rose', action: 'SEVERE HIE — URGENT NICU / THERAPEUTIC HYPOTHERMIA EVALUATION (if <6 hrs, ≥36 wks, ≥1.8 kg), airway/ventilation support, seizure control (Phenobarbitone 20 mg/kg IV load).' }
    };
    return { stage, counts, ...labels[stage], ref: 'SA Paediatric STG 5th Ed (Sec 19.3 Hypoxic-Ischaemic Encephalopathy) & CHBAH NICU' };
  }

  function renderView() {
    const tabs = [
      { id: 'bilirubin', label: 'Bilirubin (PT / Exchange)', icon: 'sun' },
      { id: 'gir', label: 'TPN / Fluids & GIR', icon: 'droplets' },
      { id: 'resus', label: 'Resus & Line Depths', icon: 'ruler' },
      { id: 'sarnat', label: 'Sarnat HIE Scorer', icon: 'brain' }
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
              <input type="number" min="23" max="42" step="1" value="${esc(ui.gaWks)}" oninput="NEONATAL_MODULE.set('gaWks', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" />
            </label>
            <label class="space-y-1">
              <span class="font-bold text-slate-700">Postnatal Age (0–336 hrs)</span>
              <input type="number" min="0" max="336" step="1" value="${esc(ui.pnaHrs)}" oninput="NEONATAL_MODULE.set('pnaHrs', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" />
            </label>
            <label class="space-y-1">
              <span class="font-bold text-slate-700">Total Serum Bilirubin (µmol/L)</span>
              <input type="number" min="1" max="1000" step="1" value="${esc(ui.tsbUmol)}" oninput="NEONATAL_MODULE.set('tsbUmol', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" />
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
            <div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(r.ref)}</div>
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
              <label class="space-y-1"><span class="font-bold text-slate-700">Weight (kg)</span><input type="number" min="0.35" max="10" step="0.05" value="${esc(ui.girWt)}" oninput="NEONATAL_MODULE.set('girWt', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
              <label class="space-y-1"><span class="font-bold text-slate-700">TFI (mL/kg/d)</span><input type="number" min="20" max="220" step="5" value="${esc(ui.tfiMlKgDay)}" oninput="NEONATAL_MODULE.set('tfiMlKgDay', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
              <label class="space-y-1"><span class="font-bold text-slate-700">Dextrose (%)</span><input type="number" min="0" max="30" step="0.5" value="${esc(ui.dexPct)}" oninput="NEONATAL_MODULE.set('dexPct', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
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
              <label class="space-y-1"><span class="font-bold text-slate-700">Target %</span><input type="number" min="5" max="25" step="0.5" value="${esc(ui.mixTargetPct)}" oninput="NEONATAL_MODULE.set('mixTargetPct', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
              <label class="space-y-1"><span class="font-bold text-slate-700">Total Vol (mL)</span><input type="number" min="10" max="1000" step="10" value="${esc(ui.mixTotalMl)}" oninput="NEONATAL_MODULE.set('mixTotalMl', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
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
      panel = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div>
            <h3 class="font-extrabold text-base text-slate-900">Neonatal Resuscitation, ETT &amp; Umbilical Line Depths</h3>
            <p class="text-xs text-slate-500">SA Paediatric STG Sec 19.1 &amp; 19.10 • Shukla Umbilical Line Formulae</p>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <label class="space-y-1"><span class="font-bold text-slate-700">Birth / Current Weight (kg)</span><input type="number" min="0.35" max="6" step="0.1" value="${esc(ui.resusWt)}" oninput="NEONATAL_MODULE.set('resusWt', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Gestation (wks)</span><input type="number" min="22" max="43" step="1" value="${esc(ui.resusGa)}" oninput="NEONATAL_MODULE.set('resusGa', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
          </div>
          ${!r.valid ? `<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(r.error)}</div>` : `
            <div class="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200"><div class="text-teal-700 font-semibold">Uncuffed ETT Size</div><div class="text-xl font-extrabold text-teal-950">${r.ettSize}</div><div class="text-[11px] text-teal-700">Oral lip depth (6 + wt): <strong>${r.ettDepthCm} cm</strong></div></div>
              <div class="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-indigo-700 font-semibold">UVC Depth (Shukla)</div><div class="text-xl font-extrabold text-indigo-950">${r.uvcDepthCm} cm</div><div class="text-[11px] text-indigo-700">(1.5 × wt) + 5.5 cm (+ stump)</div></div>
              <div class="p-3.5 rounded-xl bg-violet-50 border border-violet-200"><div class="text-violet-700 font-semibold">UAC High Position (T6–T9)</div><div class="text-xl font-extrabold text-violet-950">${r.uacHighCm} cm</div><div class="text-[11px] text-violet-700">Low (L3–L4): <strong>${r.uacLowCm} cm</strong></div></div>
              <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-700 font-semibold">IV/UVC Adrenaline (1:10,000)</div><div class="text-xl font-extrabold text-rose-950">${r.adrenalineMinMl}–${r.adrenalineMaxMl} mL</div><div class="text-[11px] text-rose-700">0.1–0.3 mL/kg (10–30 mcg/kg)</div></div>
              <div class="p-3.5 rounded-xl bg-sky-50 border border-sky-200"><div class="text-sky-700 font-semibold">0.9% NaCl Volume Bolus</div><div class="text-xl font-extrabold text-sky-950">${r.salineBolusMl} mL</div><div class="text-[11px] text-sky-700">10 mL/kg over 5–10 min</div></div>
              <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200"><div class="text-amber-800 font-semibold">10% Dextrose Bolus (SA STG)</div><div class="text-xl font-extrabold text-amber-950">${r.dex10BolusMl} mL</div><div class="text-[11px] text-amber-800">2 mL/kg IV slow push (Sec 19.10)</div></div>
            </div>
            <div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(r.ref)}</div>
          `}
        </div>
      `;
    } else if (ui.tab === 'sarnat') {
      const r = calcSarnat(ui.sarnat);
      const domains = [
        { key: 'consciousness', name: '1. Level of Consciousness', opts: ['Hyperalert / irritable', 'Lethargic / obtunded', 'Stupor / coma'] },
        { key: 'activity', name: '2. Spontaneous Activity', opts: ['Normal / jittery', 'Decreased', 'Absent'] },
        { key: 'posture', name: '3. Posture', opts: ['Mild distal flexion', 'Strong distal flexion', 'Decerebrate / frog-leg'] },
        { key: 'tone', name: '4. Muscle Tone', opts: ['Normal / slightly increased', 'Hypotonic (focal/general)', 'Flaccid'] },
        { key: 'reflexes', name: '5. Primitive Reflexes (Suck/Moro)', opts: ['Suck weak; Moro strong', 'Suck weak/absent; Moro incomplete', 'Both absent'] },
        { key: 'autonomic', name: '6. Autonomic (Pupils / HR / Resp)', opts: ['Dilated / Tachycardia / Regular', 'Constricted / Bradycardia / Periodic', 'Skew/fixed / Variable HR / Apnoea'] }
      ];
      const bannerCls = r.stage === 3 ? 'bg-rose-600 text-white' : (r.stage === 2 ? 'bg-amber-500 text-slate-950' : 'bg-emerald-600 text-white');
      panel = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="p-4 rounded-xl ${bannerCls} space-y-1">
            <div class="text-base font-extrabold">${esc(r.title)}</div>
            <div class="text-xs opacity-95">${esc(r.action)}</div>
          </div>
          <div class="space-y-2.5">
            ${domains.map(d => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div class="text-xs font-extrabold text-slate-800 mb-2">${esc(d.name)}</div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  ${d.opts.map((opt, idx) => {
                    const val = idx + 1;
                    const active = ui.sarnat[d.key] === val;
                    return `<button type="button" onclick="NEONATAL_MODULE.setSarnat('${d.key}', ${val})" class="px-3 py-2 rounded-lg border text-left font-semibold transition ${active ? 'bg-teal-700 text-white border-teal-700 shadow-sm' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'}">Stage ${val}: ${esc(opt)}</button>`;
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
            <h2 class="text-xl font-extrabold text-slate-900">Neonatology Clinical Workbench</h2>
            <p class="text-xs text-slate-500">SA Paediatric STG Ch 19 • Bilirubin Thresholds, TPN/GIR &amp; Dextrose Mixer, Resus/Lines, and Sarnat HIE</p>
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
    setTab(t) { ui.tab = t; rerender(); },
    set(k, v) { ui[k] = v; rerender(); },
    setSarnat(k, v) { ui.sarnat[k] = v; rerender(); },
    calcBilirubin,
    calcGir,
    calcResus,
    calcSarnat
  };
})();
