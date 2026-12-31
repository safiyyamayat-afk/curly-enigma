/* ============================================================================
 * MAYAT STUDY HUB v21.0 — SA PAEDIATRIC HIV / ART & TB PRESCRIBER
 * Grounded in SA NDoH Consolidated ART Clinical Guidelines (2026 / 2023),
 * SA NDoH Paediatric TB Guidelines (2024 DS-TB / 2023 RR-TB / 2023 TPT),
 * & SA Paediatric Hospital Level STG & EML (5th Ed) Ch 9 & Ch 10.
 * ============================================================================ */
(function () {
  'use strict';

  const ui = {
    tab: 'art',
    wtKg: '',
    ageYr: '',
    onRifampicin: false,
    pmtctRisk: 'high', // 'low' | 'high'
    tbMode: 'ds-tb', // 'ds-tb' | 'tbm' | 'tpt' | 'rr-tb'
    shortCourseChecks: {
      ageOk: true,
      nonSevere: true,
      smearNeg: true,
      noSam: true,
      noCavityTbm: true
    }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function validNum(val, min, max) {
    if (window.HUB_CALC && typeof window.HUB_CALC.safeNum === 'function') {
      return window.HUB_CALC.safeNum(val, min, max);
    }
    if (val === '' || val == null) return null;
    const n = Number(String(val).replace(',', '.').trim());
    if (!Number.isFinite(n) || n < min || n > max) return null;
    return n;
  }

  // Deterministic SA NDoH 2026 Paediatric ART & Cotrimoxazole Calculator
  function calcArt(wtKg, ageYr, onRifampicin) {
    const wt = validNum(wtKg, 1.5, 100);
    const age = validNum(ageYr, 0, 18);
    if (wt === null || age === null) {
      return { valid: false, error: 'Enter valid Weight (1.5–100 kg) and Age (0–18 years).' };
    }

    let regimenName = '';
    let backbone = '';
    let dtgDose = '';
    let dtgRifampicinDose = '';
    let isTld = false;

    if (wt < 3 || age < 0.08) {
      regimenName = 'Neonatal Regimen: AZT + 3TC + NVP';
      backbone = 'AZT 4 mg/kg BD + 3TC 2 mg/kg BD + NVP 6 mg/kg BD (transition to ALD once ≥3 kg & ≥4 weeks old).';
      dtgDose = 'Not yet eligible (<3 kg or <4 weeks).';
      dtgRifampicinDose = 'Consult paediatric ID specialist for neonatal TB-HIV co-treatment.';
    } else if (age >= 10 && wt >= 30) {
      isTld = true;
      regimenName = 'TLD (Tenofovir + Lamivudine + Dolutegravir FDC)';
      backbone = 'TDF 300 mg / 3TC 300 mg / DTG 50 mg FDC — 1 tablet PO ONCE daily.';
      dtgDose = 'Included in TLD FDC (DTG 50 mg OD).';
      dtgRifampicinDose = 'Add 1 extra DTG 50 mg tablet 12 hours after TLD (total DTG 50 mg BD) during Rifampicin + for 2 WEEKS after stopping Rifampicin!';
    } else {
      regimenName = 'ALD (Abacavir + Lamivudine + Paediatric Dolutegravir)';
      let abc3tc = '', pdtg = '', pdtgMg = 0;
      if (wt < 6) {
        abc3tc = 'ABC/3TC 120/60 mg dispersible: 0.5 tab BD (or 1 tab OD)';
        pdtg = 'pDTG 10 mg dispersible: 0.5 tab (5 mg) OD'; pdtgMg = 5;
      } else if (wt < 10) {
        abc3tc = 'ABC/3TC 120/60 mg dispersible: 1.5 tabs OD';
        pdtg = 'pDTG 10 mg dispersible: 1.5 tabs (15 mg) OD'; pdtgMg = 15;
      } else if (wt < 14) {
        abc3tc = 'ABC/3TC 120/60 mg dispersible: 2 tabs OD';
        pdtg = 'pDTG 10 mg dispersible: 2 tabs (20 mg) OD'; pdtgMg = 20;
      } else if (wt < 20) {
        abc3tc = 'ABC/3TC 120/60 mg dispersible: 2.5 tabs OD';
        pdtg = 'pDTG 10 mg dispersible: 2.5 tabs (25 mg) OD'; pdtgMg = 25;
      } else if (wt < 25) {
        abc3tc = 'ABC/3TC 120/60 mg dispersible: 3 tabs OD';
        pdtg = 'pDTG 10 mg: 3 tabs (30 mg) OD OR Adult DTG 50 mg film-coated tab OD'; pdtgMg = 30;
      } else {
        abc3tc = 'ABC 600 mg / 3TC 300 mg FDC: 1 tab OD';
        pdtg = 'DTG 50 mg film-coated tablet: 1 tab OD'; pdtgMg = 50;
      }
      backbone = abc3tc;
      dtgDose = pdtg;
      dtgRifampicinDose = `DOUBLE DOSE DTG: Give ${pdtgMg >= 50 ? 'DTG 50 mg' : pdtgMg + ' mg pDTG'} TWICE DAILY (Q12H) throughout Rifampicin + for 2 WEEKS after stopping Rifampicin!`;
    }

    // Cotrimoxazole Prophylaxis (SA NDoH weight bands)
    let ctx = '';
    if (wt < 5) ctx = '2.5 mL suspension (20/100 mg) PO OD';
    else if (wt < 15) ctx = '5 mL suspension (40/200 mg) OR 0.5 SS tab PO OD';
    else if (wt < 30) ctx = '10 mL suspension (80/400 mg) OR 1 SS tab PO OD';
    else ctx = '2 SS tabs (or 1 DS tab 160/800 mg) PO OD';

    return {
      valid: true, wt, age, onRifampicin: !!onRifampicin, isTld,
      regimenName, backbone, dtgDose, dtgRifampicinDose, ctx,
      doubleDtgTriggered: !!onRifampicin && wt >= 3 && age >= 0.08,
      ref: 'SA NDoH Consolidated ART Clinical Guidelines (2026) & SA Paediatric STG 5th Ed (Sec 9.1–9.5)'
    };
  }

  // Deterministic SA NDoH 2024 Paediatric DS-TB, TBM & TPT Calculator
  function calcTb(wtKg, ageYr, onDtg) {
    const wt = validNum(wtKg, 2, 100);
    const age = validNum(ageYr, 0, 18);
    if (wt === null || age === null) {
      return { valid: false, error: 'Enter valid Weight (2–100 kg) and Age (0–18 years).' };
    }

    let rhzTabs = '', rhTabs = '', ethTabs = '';
    if (wt < 4) {
      rhzTabs = 'Weight <4 kg: Individual weight-based dosing (R 15 / H 10 / Z 35 mg/kg/day) — consult specialist.';
      rhTabs = 'R 15 mg/kg + H 10 mg/kg daily.';
      ethTabs = 'E 20 mg/kg daily (if indicated).';
    } else if (wt < 8) {
      rhzTabs = '1 tab RHZ (75/50/150) dispersible OD';
      rhTabs = '1 tab RH (75/50) dispersible OD';
      ethTabs = '1 tab Ethambutol 100 mg OD (if HIV+ or extensive TB)';
    } else if (wt < 12) {
      rhzTabs = '2 tabs RHZ (75/50/150) dispersible OD';
      rhTabs = '2 tabs RH (75/50) dispersible OD';
      ethTabs = '2 tabs Ethambutol 100 mg OD (if HIV+ or extensive TB)';
    } else if (wt < 16) {
      rhzTabs = '3 tabs RHZ (75/50/150) dispersible OD';
      rhTabs = '3 tabs RH (75/50) dispersible OD';
      ethTabs = '3 tabs Ethambutol 100 mg OD (if HIV+ or extensive TB)';
    } else if (wt < 25) {
      rhzTabs = '4 tabs RHZ (75/50/150) dispersible OD';
      rhTabs = '4 tabs RH (75/50) dispersible OD';
      ethTabs = '1 tab Ethambutol 400 mg OD (if HIV+ or extensive TB)';
    } else if (wt < 38) {
      rhzTabs = '2 tabs Adult RHZE (150/75/400/275) OD';
      rhTabs = '2 tabs Adult RH (150/75) OD';
      ethTabs = 'Included in RHZE FDC';
    } else if (wt < 55) {
      rhzTabs = '3 tabs Adult RHZE (150/75/400/275) OD';
      rhTabs = '3 tabs Adult RH (150/75) OD';
      ethTabs = 'Included in RHZE FDC';
    } else {
      rhzTabs = '4 tabs Adult RHZE (150/75/400/275) OD';
      rhTabs = '4 tabs Adult RH (150/75) OD';
      ethTabs = 'Included in RHZE FDC';
    }

    // TBM 6-month high-dose regimen (SA STG Sec 10.5)
    const tbm = {
      rifampicinMg: Math.min(600, Math.round(wt * 20)),
      isoniazidMg: Math.min(400, Math.round(wt * 20)),
      pyrazinamideMg: Math.min(2000, Math.round(wt * 40)),
      ethionamideMg: Math.min(1000, Math.round(wt * 20)),
      prednisoneMg: Math.min(60, Math.round(wt * 2))
    };

    // TPT (2023 NDoH)
    const tptPreferred = (age >= 2 && wt >= 10)
      ? '3HP (Weekly Rifapentine + Isoniazid × 12 weeks) — preferred ≥2 yrs (NOTE: avoid 3HP with DTG if alternative needed, or use 6H/12H in HIV+ children on DTG).'
      : '3RH (Daily Rifampicin + Isoniazid dispersible × 3 months) OR 6H (Isoniazid 10 mg/kg/d × 6 months, max 300 mg).';

    return {
      valid: true, wt, age, onDtg: !!onDtg, rhzTabs, rhTabs, ethTabs, tbm, tptPreferred,
      inhTptMg: Math.min(300, Math.round(wt * 10)),
      ref: 'SA NDoH Paediatric TB Guidelines (2024 DS-TB / 2023 RR-TB / 2023 TPT) & SA STG Sec 10.1–10.7'
    };
  }

  function renderView() {
    const art = calcArt(ui.wtKg, ui.ageYr, ui.onRifampicin);
    const tb = calcTb(ui.wtKg, ui.ageYr, ui.onRifampicin);
    const shortEligible = Object.values(ui.shortCourseChecks).every(Boolean);

    const tabs = [
      { id: 'art', label: 'SA Paediatric ART (2026)', icon: 'shield' },
      { id: 'tb', label: 'SA Paediatric TB, TBM & TPT', icon: 'activity' }
    ];

    return `
      <div class="space-y-5">
        <div>
          <h2 class="text-xl font-extrabold text-slate-900">SA Paediatric HIV / ART &amp; TB Prescriber</h2>
          <p class="text-xs text-slate-500">2026 NDoH Consolidated ART (ALD/pDTG, TLD, VTP/PMTCT) • 2024 DS-TB (incl. 4-Month Non-Severe), TBM &amp; 2023 TPT</p>
        </div>

        <!-- Shared Patient Bar + Rifampicin-DTG Guardrail Toggle -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs items-end">
          <label class="space-y-1"><span class="font-bold text-slate-700">Child Weight (kg)</span><input type="text" inputmode="decimal" min="1.5" max="100" step="0.1" value="${esc(ui.wtKg)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="HIV_TB_MODULE.set('wtKg', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
          <label class="space-y-1"><span class="font-bold text-slate-700">Age (years)</span><input type="text" inputmode="decimal" min="0" max="18" step="0.01" value="${esc(ui.ageYr)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="HIV_TB_MODULE.set('ageYr', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
          <button type="button" onclick="HIV_TB_MODULE.toggleRif()" class="px-3.5 py-2.5 rounded-xl font-extrabold transition ${ui.onRifampicin ? 'bg-rose-600 text-white shadow' : 'bg-slate-100 text-slate-800 border border-slate-300 hover:bg-amber-50'}">
            ${ui.onRifampicin ? '⚠ Co-Treatment: Rifampicin + DTG ON' : 'Toggle Rifampicin + DTG Co-Tx'}
          </button>
        </div>

        ${ui.onRifampicin ? `
          <div class="p-4 rounded-2xl bg-rose-600 text-white shadow-md space-y-1">
            <div class="text-sm font-extrabold">⚠ AUTOMATIC RIFAMPICIN + DOLUTEGRAVIR (DTG) GUARDRAIL ACTIVE</div>
            <div class="text-xs opacity-95">${art.valid ? esc(art.dtgRifampicinDose) : 'Double DTG to 12-hourly (BD) during Rifampicin and for 2 WEEKS after stopping Rifampicin (SA NDoH 2026).'}</div>
          </div>
        ` : ''}

        <div class="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          ${tabs.map(t => `
            <button type="button" onclick="HIV_TB_MODULE.setTab('${t.id}')" class="flex-1 min-w-[160px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition ${ui.tab === t.id ? 'bg-teal-700 text-white shadow' : 'text-slate-700 hover:bg-slate-100'}">
              <i data-lucide="${t.icon}" class="w-4 h-4 shrink-0"></i><span>${esc(t.label)}</span>
            </button>
          `).join('')}
        </div>

        ${ui.tab === 'art' ? (
          !art.valid ? `<div class="p-4 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(art.error)}</div>` : `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-900 font-extrabold text-[11px]">First-Line ART (${art.wt} kg • ${art.age} y)</span>
                  ${art.isTld ? '<span class="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[10px]">TLD Eligible</span>' : '<span class="px-2 py-0.5 rounded bg-indigo-600 text-white font-bold text-[10px]">Paediatric ALD</span>'}
                </div>
                <div class="text-base font-extrabold text-slate-900">${esc(art.regimenName)}</div>
                <div class="p-3 rounded-xl bg-teal-50 border border-teal-200 space-y-1.5">
                  <div><strong>NRTI Backbone:</strong> ${esc(art.backbone)}</div>
                  <div><strong>Dolutegravir (DTG):</strong> ${esc(art.dtgDose)}</div>
                </div>
                <div class="p-3 rounded-xl bg-sky-50 border border-sky-200">
                  <div class="font-extrabold text-sky-900">Cotrimoxazole Prophylaxis (SA Weight Band)</div>
                  <div class="text-slate-800 mt-0.5">${esc(art.ctx)}</div>
                </div>
                ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox('hiv-art-work', [
                  `Patient: ${art.wt} kg • ${art.age} yrs (${art.isTld ? '≥30 kg & ≥10 y → Adult TLD eligible' : '<30 kg or <10 y → Paediatric ALD weight band'})`,
                  `NRTI Backbone: ${art.backbone}`,
                  `DTG Band: ${art.dtgDose}${ui.onRifampicin ? ' • Rifampicin active → 12-hourly DTG boost + 2 weeks post-Rif' : ''}`,
                  `CTX Prophylaxis: ${art.ctx}`
                ]) : ''}
                ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge("SA HIV/TB Guidelines 2026 • SA STG/EML Jul 2026 • WHO") : `<div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(art.ref)}</div>`}
              </div>

              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="font-extrabold text-sm text-slate-900">Vertical Transmission Prevention (PMTCT / VTP)</h3>
                  <div class="flex gap-1">
                    <button type="button" onclick="HIV_TB_MODULE.set('pmtctRisk','low')" class="px-2.5 py-1 rounded-lg font-bold ${ui.pmtctRisk === 'low' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}">Low Risk</button>
                    <button type="button" onclick="HIV_TB_MODULE.set('pmtctRisk','high')" class="px-2.5 py-1 rounded-lg font-bold ${ui.pmtctRisk === 'high' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700'}">High Risk</button>
                  </div>
                </div>
                ${ui.pmtctRisk === 'low' ? `
                  <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                    <div class="font-extrabold text-emerald-950">Low Risk (Maternal VL &lt;50 copies/mL at delivery)</div>
                    <div>• <strong>Nevirapine (NVP)</strong> syrup OD for <strong>6 weeks</strong> (≥2.5 kg: 15 mg [1.5 mL]; 2–2.49 kg: 10 mg [1 mL]; &lt;2 kg: 2 mg/kg).</div>
                    <div>• Birth HIV PCR + 10-week HIV PCR + 6-month &amp; 18-month testing.</div>
                  </div>
                ` : `
                  <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200 space-y-1.5">
                    <div class="font-extrabold text-rose-950">High Risk (Maternal VL ≥50 copies/mL, unknown, or &lt;12w ART)</div>
                    <div>• <strong>Nevirapine (NVP)</strong> OD for <strong>12 weeks</strong> (extended until maternal VL &lt;50 or breastfeeding stops) PLUS</div>
                    <div>• <strong>Zidovudine (AZT)</strong> BD for <strong>6 weeks</strong> (≥2.5 kg: 15 mg [1.5 mL] BD; 2–2.49 kg: 10 mg [1 mL] BD).</div>
                    <div>• Birth HIV PCR immediately + repeat at 10 weeks + 6 weeks post-cessation of NVP.</div>
                  </div>
                `}
              </div>
            </div>
          `
        ) : (
          !tb.valid ? `<div class="p-4 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(tb.error)}</div>` : `
            <div class="space-y-4 text-xs">
              <div class="flex flex-wrap gap-1.5">
                ${[['ds-tb','DS-TB (2024 FDC)'],['tbm','TB Meningitis (TBM)'],['tpt','TPT (3HP / 3RH / 6H)'],['rr-tb','RR/MDR-TB (2023)']].map(([id, lbl]) => `
                  <button type="button" onclick="HIV_TB_MODULE.set('tbMode','${id}')" class="px-3 py-1.5 rounded-xl font-bold border ${ui.tbMode === id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-300'}">${lbl}</button>
                `).join('')}
              </div>

              ${ui.tbMode === 'ds-tb' ? `
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                    <h3 class="font-extrabold text-sm text-slate-900">DS-TB Weight-Banded FDC (${tb.wt} kg)</h3>
                    <div class="p-3 rounded-xl bg-teal-50 border border-teal-200 space-y-1.5">
                      <div><strong>Intensive Phase (2 months):</strong> ${esc(tb.rhzTabs)}</div>
                      <div><strong>Continuation Phase (${shortEligible ? '2 months — 4m total' : '4 months — 6m total'}):</strong> ${esc(tb.rhTabs)}</div>
                      <div><strong>Ethambutol (if HIV+ or extensive):</strong> ${esc(tb.ethTabs)}</div>
                    </div>
                    ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox('hiv-tb-work', [
                      `Weight band: ${tb.wt} kg (SA NDoH 2024 Paediatric FDC RHZ 75/50/150 & RH 75/50)`,
                      `Intensive (2 mo): ${tb.rhzTabs}`,
                      `Continuation (${shortEligible ? '2 mo — 4m non-severe' : '4 mo — 6m standard'}): ${tb.rhTabs}`,
                      `Ethambutol (15–25 mg/kg): ${tb.ethTabs}`
                    ]) : ''}
                    ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge("SA HIV/TB Guidelines 2026 • SA STG/EML Jul 2026 • WHO") : `<div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(tb.ref)}</div>`}
                  </div>
                  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2.5">
                    <div class="flex items-center justify-between gap-2">
                      <h3 class="font-extrabold text-sm text-slate-900">4-Month Non-Severe TB Eligibility (2024 NDoH)</h3>
                      <span class="px-2.5 py-0.5 rounded-full font-extrabold text-[11px] ${shortEligible ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-slate-950'}">${shortEligible ? '4-Month Eligible ✓' : 'Use 6-Month Regimen'}</span>
                    </div>
                    ${[
                      ['ageOk', 'Age 3 months to 16 years'],
                      ['nonSevere', 'Non-severe intrathoracic TB (uncomplicated hilar nodes / <1 lobe) or peripheral lymph node TB'],
                      ['smearNeg', 'Smear-negative (or Xpert Ultra trace / very low / low)'],
                      ['noSam', 'No Severe Acute Malnutrition (SAM)'],
                      ['noCavityTbm', 'No cavitation, miliary TB, TBM, or osteoarticular TB']
                    ].map(([k, txt]) => `
                      <label class="flex items-start gap-2 cursor-pointer">
                        <input type="checkbox" ${ui.shortCourseChecks[k] ? 'checked' : ''} onchange="HIV_TB_MODULE.toggleShort('${k}')" class="mt-0.5 accent-teal-700" />
                        <span class="text-slate-700">${esc(txt)}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>
              ` : ui.tbMode === 'tbm' ? `
                <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                  <h3 class="font-extrabold text-sm text-rose-900">TB Meningitis (TBM) 6-Month High-Dose Regimen (${tb.wt} kg — SA STG Sec 10.5)</h3>
                  <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-700">Rifampicin (20 mg/kg)</div><div class="text-lg font-extrabold text-rose-950">${tb.tbm.rifampicinMg} mg OD</div><div class="text-[10px]">Max 600 mg</div></div>
                    <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-700">Isoniazid (20 mg/kg)</div><div class="text-lg font-extrabold text-rose-950">${tb.tbm.isoniazidMg} mg OD</div><div class="text-[10px]">Max 400 mg</div></div>
                    <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-700">Pyrazinamide (40 mg/kg)</div><div class="text-lg font-extrabold text-rose-950">${tb.tbm.pyrazinamideMg} mg OD</div><div class="text-[10px]">Max 2000 mg</div></div>
                    <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-700">Ethionamide (20 mg/kg)</div><div class="text-lg font-extrabold text-rose-950">${tb.tbm.ethionamideMg} mg OD</div><div class="text-[10px]">Max 1000 mg</div></div>
                    <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-amber-800">Prednisone (2 mg/kg)</div><div class="text-lg font-extrabold text-amber-950">${tb.tbm.prednisoneMg} mg OD</div><div class="text-[10px]">4 wks then taper 2 wks</div></div>
                  </div>
                  <div class="text-[11px] text-slate-600">Add Pyridoxine 12.5–25 mg OD. Total duration: 6 months (HIV-negative) or 9 months (HIV-positive). Source: ${esc(tb.ref)}</div>
                </div>
              ` : ui.tbMode === 'tpt' ? `
                <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                  <h3 class="font-extrabold text-sm text-slate-900">TB Preventive Therapy — TPT (SA NDoH 2023 Guidelines)</h3>
                  <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200"><strong>Recommended for ${tb.wt} kg / ${tb.age} y:</strong> ${esc(tb.tptPreferred)}</div>
                  <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><strong>Isoniazid Monotherapy (6H / 12H) Dose:</strong> ${tb.inhTptMg} mg PO OD (10 mg/kg, max 300 mg).</div>
                  <div class="text-[11px] text-slate-500 font-semibold">Source: ${esc(tb.ref)}</div>
                </div>
              ` : `
                <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2.5">
                  <h3 class="font-extrabold text-sm text-slate-900">SA NDoH 2023 Paediatric RR/MDR-TB All-Oral Regimen Principles</h3>
                  <ul class="list-disc pl-5 space-y-1 text-slate-700">
                    <li><strong>All-oral, injection-free regimens</strong> are mandatory in SA children (injectables like Amikacin/Kanamycin eliminated due to ototoxicity).</li>
                    <li><strong>Core Group A Drugs:</strong> Levofloxacin (15–20 mg/kg OD), Bedaquiline (approved all ages), Linezolid (10–15 mg/kg OD — monitor FBC/neuropathy).</li>
                    <li><strong>Group B Drugs:</strong> Clofazimine, Terizidone/Cycloserine, Delamanid (approved all ages).</li>
                    <li><strong>Duration:</strong> 6–9 months (non-severe) or 9–18 months (extensive/CNS RR-TB); manage in consultation with a designated SA DR-TB Centre of Excellence.</li>
                  </ul>
                  ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge("SA HIV/TB Guidelines 2026 • SA NDoH 2023 RR-TB • SA STG Sec 10.7") : `<div class="text-[11px] text-slate-500 font-semibold">Source: SA NDoH 2023 RR-TB Clinical Reference Guide &amp; SA STG Sec 10.7</div>`}
                </div>
              `}
            </div>
          `
        )}
      </div>
    `;
  }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') window.HUB.renderCurrentView();
  }

  window.HIV_TB_MODULE = {
    renderView,
    setTab(t) { ui.tab = t; rerender(); },
    set(k, v, opts) { ui[k] = v; if (!opts || !opts.silent) rerender(); },
    syncFromPatient(pt) {
      if (!pt) return;
      ui.wtKg = String(pt.weightKg || '');
      if (pt.ageYr != null && pt.ageYr !== '') ui.ageYr = String(pt.ageYr);
      else if (!pt.weightKg) ui.ageYr = '';
    },
    toggleRif() { ui.onRifampicin = !ui.onRifampicin; rerender(); },
    toggleShort(k) { ui.shortCourseChecks[k] = !ui.shortCourseChecks[k]; rerender(); },
    calcArt,
    calcTb
  };
})();
