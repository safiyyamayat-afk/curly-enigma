/* ==========================================================================
   Mayat Study Hub v26.0 — SA Paediatric Protocols Workbench
   (window.PAED_PROTOCOLS_MODULE)
   1. Paediatric Burns (Age-Adjusted Lund–Browder + Parkland + Maint)
   2. NAI (Form 22 / Skeletal Survey) & Sexual Assault (J88 / 28-Day HIV PEP)
   3. Acute Rheumatic Fever / RHD & Kawasaki Disease
   4. Paediatric Pain Ladder & Procedural Sedation
   Zero Raw LaTeX • Clean Unicode • Teal Theme
   ========================================================================== */
(function () {
  'use strict';

  const state = {
    activeTab: 'burns', // burns | nai-pep | arf-kawasaki | pain-sedation
    weightKg: '',
    burnAgeBand: '1to4',
    hoursSinceBurn: '1',
    fluidsAlreadyGivenMl: '0',
    burnHeadPct: '0',
    burnAntTrunkPct: '9',
    burnPostTrunkPct: '0',
    burnArmsPct: '4.5',
    burnThighsPct: '0',
    burnLegsPct: '0',
    burnGenitaliaPct: '0'
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function num(v, fb) {
    if (window.HUB_CALC && typeof window.HUB_CALC.safeNum === 'function') {
      const n = window.HUB_CALC.safeNum(v, 0);
      return n !== null ? n : fb;
    }
    const n = Number(String(v == null ? '' : v).replace(',', '.').trim());
    return Number.isFinite(n) && n >= 0 ? n : fb;
  }
  function reqWt(v) {
    if (window.HUB_CALC && typeof window.HUB_CALC.requireWeight === 'function') {
      return window.HUB_CALC.requireWeight(v, 0.4, 130);
    }
    const n = Number(String(v == null ? '' : v).replace(',', '.').trim());
    if (!Number.isFinite(n) || n < 0.4 || n > 130) return { valid: false, error: 'Enter a valid patient weight (0.4–130 kg) — no silent default assumed.' };
    return { valid: true, weightKg: n };
  }

  function r1(n) { return Math.round(n * 10) / 10; }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  /**
   * Deterministic Lund–Browder + Parkland Burns Calculator
   */
  function calcBurnsParkland(params) {
    const w = reqWt(params && params.weightKg);
    if (!w.valid) return { valid: false, error: w.error };
    const wt = w.weightKg;
    const hrs = Math.min(23.5, Math.max(0, num(params.hoursSinceBurn, 1)));
    const alreadyMl = Math.max(0, num(params.fluidsAlreadyGivenMl, 0));

    const tbsa = Math.min(100, r1(
      num(params.burnHeadPct, 0) +
      num(params.burnAntTrunkPct, 0) +
      num(params.burnPostTrunkPct, 0) +
      num(params.burnArmsPct, 0) +
      num(params.burnThighsPct, 0) +
      num(params.burnLegsPct, 0) +
      num(params.burnGenitaliaPct, 0)
    ));

    const total24hRlMl = Math.round(4 * wt * tbsa);
    const first8hTargetMl = Math.round(total24hRlMl / 2);
    const next16hTargetMl = total24hRlMl - first8hTargetMl;

    const remainingFirst8hHrs = Math.max(0.5, 8 - hrs);
    const remainingFirst8hMl = Math.max(0, first8hTargetMl - alreadyMl);
    const first8hRateMlHr = hrs < 8 ? Math.round(remainingFirst8hMl / remainingFirst8hHrs) : 0;
    const next16hRateMlHr = Math.round(next16hTargetMl / 16);

    // Holliday-Segar dextrose maintenance (critical in < 20 kg children alongside Parkland RL)
    let maintDayMl = 0;
    if (wt <= 10) maintDayMl = wt * 100;
    else if (wt <= 20) maintDayMl = 1000 + (wt - 10) * 50;
    else maintDayMl = 1500 + (wt - 20) * 20;
    const maintRateMlHr = r1(maintDayMl / 24);

    return {
      valid: true,
      weightKg: r1(wt),
      tbsa,
      total24hRlMl,
      first8hTargetMl,
      next16hTargetMl,
      remainingFirst8hMl,
      first8hRateMlHr,
      next16hRateMlHr,
      maintRateMlHr,
      needsParkland: tbsa >= 10,
      targetUrineMlHr: `${r1(wt * 1)}–${r1(wt * 2)} mL/hr`
    };
  }

  function calcProtocolsDoses(weightKg) {
    const w = reqWt(weightKg);
    if (!w.valid) return { valid: false, error: w.error };
    const wt = w.weightKg;
    const pepRegimen = wt >= 30
      ? 'TLD (TDF/3TC/DTG 300/300/50 mg) 1 tab OD × 28 d (if ≥ 10 y & eGFR > 80)'
      : wt >= 25
        ? 'ALD (ABC/3TC/DTG 600/300/50 mg) 1 tab OD × 28 d'
        : 'pALD (ABC/3TC/DTG 60/30/5 mg DT in water) weight-band OD × 28 d';
    return {
      valid: true,
      weightKg: r1(wt),
      pepRegimen,
      ceftriaxoneStiMg: Math.min(500, Math.round(wt * 50)),
      azithroStiMg: Math.min(1000, Math.round(wt * 20)),
      benzPenMu: wt < 30 ? '600,000 IU (0.6 MU) IM' : '1,200,000 IU (1.2 MU) IM',
      ivigKawasakiG: r1(wt * 2),
      aspirinHighMinMg: Math.round(wt * 30),
      aspirinHighMaxMg: Math.round(wt * 50),
      aspirinLowMinMg: Math.round(wt * 3),
      aspirinLowMaxMg: Math.round(wt * 5),
      paraMg: Math.min(1000, Math.round(wt * 15)),
      ibuMinMg: Math.min(400, Math.round(wt * 5)),
      ibuMaxMg: Math.min(400, Math.round(wt * 10)),
      morphineIvMinMg: r1(wt * 0.05),
      morphineIvMaxMg: Math.min(10, r1(wt * 0.1)),
      ketamineIvMinMg: r1(wt * 1),
      ketamineIvMaxMg: r1(wt * 1.5),
      midazIvMinMg: r2(wt * 0.05),
      midazIvMaxMg: Math.min(5, r2(wt * 0.1))
    };
  }

  function r2(n) { return Math.round(n * 100) / 100; }

  function renderView() {
    const data = window.HUB_PAED_PROTOCOLS;
    if (!data) return '<div class="p-6 text-sm text-slate-600">Loading Paediatric Protocols…</div>';

    const tabs = [
      { id: 'burns', label: '1. Paediatric Burns' },
      { id: 'nai-pep', label: '2. NAI & Sexual Assault PEP' },
      { id: 'arf-kawasaki', label: '3. ARF/RHD & Kawasaki' },
      { id: 'pain-sedation', label: '4. Pain & Sedation' },
      { id: 'palliative', label: '5. Palliative & EoL (PatchSA)' },
      { id: 'childrens-act', label: '6. Children’s Act & HEADSS' }
    ];

    const d = calcProtocolsDoses(state.weightKg);
    let body = '';

    if (!d.valid && ['burns', 'nai-pep', 'arf-kawasaki', 'pain-sedation'].includes(state.activeTab)) {
      body = `${(window.HUB_CALC && window.HUB_CALC.renderInlineWeightUnlock) ? window.HUB_CALC.renderInlineWeightUnlock({ id: "PAED_PROTOCOLS_MODULE_unlock", title: "Enter Weight to Unlock Burns & Protocol Doses", error: d.error, value: state.weightKg, onSubmit: "PAED_PROTOCOLS_MODULE.setField('weightKg', this.value)" }) : esc(d.error)}`;
    } else if (state.activeTab === 'burns') {
      const band = data.burns.lundBrowderAgeBands.find(b => b.id === state.burnAgeBand) || data.burns.lundBrowderAgeBands[1];
      const b = calcBurnsParkland(state);
      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="text-sm font-extrabold text-slate-900">Age-Adjusted Lund–Browder TBSA% &amp; Parkland Calculator</h3>
                <p class="text-xs text-slate-500">Select age band (head shrinks from 19% in &lt;1 y to 9% in ≥15 y; legs expand accordingly).</p>
              </div>
              <span class="px-2.5 py-1 rounded-full text-xs font-extrabold ${b.needsParkland ? 'bg-rose-100 text-rose-800' : 'bg-teal-100 text-teal-800'}">
                Total TBSA: ${b.tbsa}% ${b.needsParkland ? '• PARKLAND RESUS REQUIRED' : '• < 10% (Oral / Maint)'}
              </span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Lund–Browder Age Band</label>
                <select onchange="PAED_PROTOCOLS_MODULE.setField('burnAgeBand', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-bold bg-white">
                  ${data.burns.lundBrowderAgeBands.map(ab => `<option value="${ab.id}" ${state.burnAgeBand === ab.id ? 'selected' : ''}>${esc(ab.label)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Hours Since Burn</label>
                <input type="text" inputmode="decimal" min="0" max="23" step="0.1" value="${esc(state.hoursSinceBurn)}" onchange="PAED_PROTOCOLS_MODULE.setField('hoursSinceBurn', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-bold" />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">RL Already Given (mL)</label>
                <input type="text" inputmode="decimal" min="0" max="10000" step="50" value="${esc(state.fluidsAlreadyGivenMl)}" onchange="PAED_PROTOCOLS_MODULE.setField('fluidsAlreadyGivenMl', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-bold" />
              </div>
              <div class="rounded-xl bg-teal-50 border border-teal-200 p-2">
                <div class="text-[10px] font-bold uppercase text-teal-800">Target Urine Output</div>
                <div class="text-sm font-extrabold font-mono text-teal-950">${esc(b.targetUrineMlHr)}</div>
              </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-xs">
              ${[
                { k: 'burnHeadPct', label: `Head/Neck (max ${band.headMax}%)`, max: band.headMax },
                { k: 'burnAntTrunkPct', label: 'Ant Trunk (max 13%)', max: 13 },
                { k: 'burnPostTrunkPct', label: 'Post Trunk (max 13%)', max: 13 },
                { k: 'burnArmsPct', label: 'Arms (max 19%)', max: 19 },
                { k: 'burnThighsPct', label: `Thighs (max ${band.thighMax * 2}%)`, max: band.thighMax * 2 },
                { k: 'burnLegsPct', label: `Lower Legs (max ${band.legMax * 2}%)`, max: band.legMax * 2 },
                { k: 'burnGenitaliaPct', label: 'Perineum (max 1%)', max: 1 }
              ].map(f => `
                <div>
                  <label class="block text-[10px] font-bold text-slate-600 mb-0.5">${esc(f.label)}</label>
                  <input type="text" inputmode="decimal" min="0" max="${f.max}" step="0.1" value="${esc(state[f.k])}" onchange="PAED_PROTOCOLS_MODULE.setField('${f.k}', this.value)" class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-mono font-bold" />
                </div>
              `).join('')}
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div class="rounded-xl bg-teal-50/70 border border-teal-200 p-3.5">
                <div class="text-[10px] font-bold uppercase text-teal-800">First 8 Hours (From Time of Burn)</div>
                <div class="text-lg font-extrabold font-mono text-slate-900">${b.first8hRateMlHr} mL/hr RL</div>
                <div class="text-xs text-slate-700">Remaining: ${b.remainingFirst8hMl.toLocaleString()} mL of ${b.first8hTargetMl.toLocaleString()} mL half-total.</div>
              </div>
              <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <div class="text-[10px] font-bold uppercase text-slate-600">Next 16 Hours (Hours 8–24)</div>
                <div class="text-lg font-extrabold font-mono text-slate-900">${b.next16hRateMlHr} mL/hr RL</div>
                <div class="text-xs text-slate-700">${b.next16hTargetMl.toLocaleString()} mL (Total 24 h RL: ${b.total24hRlMl.toLocaleString()} mL).</div>
              </div>
              <div class="rounded-xl bg-amber-50 border border-amber-200 p-3.5">
                <div class="text-[10px] font-bold uppercase text-amber-900">+ Dextrose Maintenance (&lt; 20 kg)</div>
                <div class="text-lg font-extrabold font-mono text-amber-950">${b.maintRateMlHr} mL/hr</div>
                <div class="text-xs text-amber-900">5% Dex in 0.45%–0.9% NaCl (prevents hypoglycaemia).</div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-white rounded-2xl border-l-4 border-l-rose-600 border border-slate-200 p-4 shadow-sm space-y-2">
              <h3 class="text-sm font-extrabold text-rose-900">Inhalational Injury Red Flags (Intubate Early!)</h3>
              <ul class="list-disc pl-5 space-y-1 text-xs text-slate-700">${data.burns.inhalationalRedFlags.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
            <div class="bg-white rounded-2xl border-l-4 border-l-teal-600 border border-slate-200 p-4 shadow-sm space-y-2">
              <h3 class="text-sm font-extrabold text-slate-900">SA Burn Unit Referral Criteria</h3>
              <ul class="list-disc pl-5 space-y-1 text-xs text-slate-700">${data.burns.referralCriteria.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      `;
    } else if (state.activeTab === 'nai-pep') {
      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-teal-200 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="rounded-xl bg-teal-50/70 border border-teal-200 p-3">
              <div class="text-[10px] font-bold uppercase text-teal-800">28-Day HIV PEP (${d.weightKg} kg)</div>
              <div class="text-xs font-extrabold text-slate-900 mt-0.5">${esc(d.pepRegimen)}</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div class="text-[10px] font-bold uppercase text-slate-600">STI Prophylaxis (Stat)</div>
              <div class="text-xs font-bold text-slate-900 mt-0.5">Ceftriaxone ${d.ceftriaxoneStiMg} mg IM/IV + Azithromycin ${d.azithroStiMg} mg PO + Metronidazole</div>
            </div>
            <div class="rounded-xl bg-rose-50 border border-rose-200 p-3">
              <div class="text-[10px] font-bold uppercase text-rose-800">Mandatory Statutory Forms</div>
              <div class="text-xs font-bold text-rose-950 mt-0.5">Form 22 (Children’s Act) + Form J88 (Forensic) • Skeletal Survey if &lt; 2 y</div>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
              <h3 class="text-sm font-extrabold text-slate-900">Form 22 &amp; NAI Physical Red Flags</h3>
              <ul class="list-disc pl-5 space-y-1.5 text-xs text-slate-700">${data.naiPep.form22Triggers.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
              <h3 class="text-sm font-extrabold text-slate-900">Skeletal Survey &amp; Occult Trauma Workup</h3>
              <ul class="list-disc pl-5 space-y-1.5 text-xs text-slate-700">${data.naiPep.skeletalSurveyRules.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
              <h3 class="text-sm font-extrabold text-slate-900">28-Day Paediatric HIV PEP (SA 2026)</h3>
              <ul class="list-disc pl-5 space-y-1.5 text-xs text-slate-700">${data.naiPep.pepRegimen28d.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
              <h3 class="text-sm font-extrabold text-slate-900">Forensic J88 &amp; STI Prophylaxis</h3>
              <ul class="list-disc pl-5 space-y-1.5 text-xs text-slate-700">${data.naiPep.stiAndForensic.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      `;
    } else if (state.activeTab === 'palliative') {
      body = window.WITS_HOD_MODULE ? window.WITS_HOD_MODULE.renderPalliativeCard() : '<div class="p-4 text-xs text-slate-600">Loading Palliative Care Bundle…</div>';
    } else if (state.activeTab === 'childrens-act') {
      body = window.WITS_HOD_MODULE ? window.WITS_HOD_MODULE.renderChildrensActCard() : '<div class="p-4 text-xs text-slate-600">Loading Children’s Act Quick Card…</div>';
    } else if (state.activeTab === 'arf-kawasaki') {
      const arf = data.arfKawasaki.arf || data.arfKawasaki.jonesHighRiskSA;
      const kaw = data.arfKawasaki.kawasaki;
      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-teal-200 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="rounded-xl bg-teal-50/70 border border-teal-200 p-3">
              <div class="text-[10px] font-bold uppercase text-teal-800">RHD Benzathine Penicillin (${d.weightKg} kg)</div>
              <div class="text-sm font-extrabold font-mono text-slate-900 mt-0.5">${esc(d.benzPenMu)}</div>
              <div class="text-[11px] text-slate-600">Every 28 days (or 21 d if severe RHD)</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div class="text-[10px] font-bold uppercase text-slate-600">Kawasaki IVIG (2 g/kg)</div>
              <div class="text-sm font-extrabold font-mono text-slate-900 mt-0.5">${d.ivigKawasakiG} g IV over 10–12 h</div>
              <div class="text-[11px] text-slate-600">Defer MMR/Varicella for 11 mo post-IVIG</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div class="text-[10px] font-bold uppercase text-slate-600">Kawasaki Aspirin</div>
              <div class="text-xs font-extrabold text-slate-900 mt-0.5">Acute: ${d.aspirinHighMinMg}–${d.aspirinHighMaxMg} mg/d div Q6H</div>
              <div class="text-[11px] text-slate-600">Maintenance: ${d.aspirinLowMinMg}–${d.aspirinLowMaxMg} mg OD × 6–8 w</div>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-2.5">
              <h3 class="text-sm font-extrabold text-slate-900">${esc(arf.title)}</h3>
              <div class="text-xs text-slate-700"><strong>Major:</strong><ul class="list-disc pl-5 mt-1 space-y-1">${arf.major.map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>
              <div class="text-xs text-slate-700"><strong>Minor (SA High-Risk Cutoffs):</strong><ul class="list-disc pl-5 mt-1 space-y-1">${arf.minor.map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>
              <div class="rounded-xl bg-teal-50 border border-teal-200 p-2.5 text-xs text-teal-950"><strong>Rule &amp; Prophylaxis:</strong> ${esc(arf.diagnosisRule)} ${esc(arf.prophylaxis)}</div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-2.5">
              <h3 class="text-sm font-extrabold text-slate-900">${esc(kaw.title)}</h3>
              <p class="text-xs text-slate-700 leading-relaxed"><strong>Diagnostic Criteria:</strong> ${esc(kaw.criteria)}</p>
              <ul class="list-disc pl-5 space-y-1.5 text-xs text-slate-800">${kaw.treatment.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      `;
    } else {
      body = `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-teal-200 p-4 shadow-sm grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="rounded-xl bg-teal-50/70 border border-teal-200 p-3">
              <div class="text-[10px] font-bold uppercase text-teal-800">Paracetamol (15 mg/kg)</div>
              <div class="text-base font-extrabold font-mono text-slate-900">${d.paraMg} mg Q6H</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div class="text-[10px] font-bold uppercase text-slate-600">Ibuprofen (5–10 mg/kg)</div>
              <div class="text-base font-extrabold font-mono text-slate-900">${d.ibuMinMg}–${d.ibuMaxMg} mg Q8H</div>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div class="text-[10px] font-bold uppercase text-slate-600">IV Morphine (0.05–0.1)</div>
              <div class="text-base font-extrabold font-mono text-slate-900">${d.morphineIvMinMg}–${d.morphineIvMaxMg} mg IV</div>
            </div>
            <div class="rounded-xl bg-amber-50 border border-amber-200 p-3">
              <div class="text-[10px] font-bold uppercase text-amber-900">IV Ketamine (1–1.5 mg/kg)</div>
              <div class="text-base font-extrabold font-mono text-amber-950">${d.ketamineIvMinMg}–${d.ketamineIvMaxMg} mg IV</div>
              <div class="text-[10px] text-amber-800">Midazolam IV: ${d.midazIvMinMg}–${d.midazIvMaxMg} mg</div>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2.5">
              <h3 class="text-sm font-extrabold text-slate-900">SA Paediatric Analgesia Ladder</h3>
              ${data.painSedation.analgesiaLadder.map(l => `
                <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs">
                  <div class="font-extrabold text-teal-900">${esc(l.step)}</div>
                  <div class="text-slate-700 mt-0.5">${esc(l.drugs)}</div>
                </div>
              `).join('')}
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2.5">
              <h3 class="text-sm font-extrabold text-slate-900">Procedural Sedation &amp; SOAPME Safety</h3>
              ${data.painSedation.proceduralSedation.map(p => `
                <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs">
                  <div class="font-extrabold text-slate-900">${esc(p.drug)}</div>
                  <div class="font-semibold text-teal-800 mt-0.5">${esc(p.dose)}</div>
                  <div class="text-slate-600 mt-0.5">${esc(p.notes)}</div>
                </div>
              `).join('')}
              <ul class="list-disc pl-5 space-y-1 text-xs text-slate-700">${data.painSedation.safetyRules.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="space-y-5">
        <div class="bg-slate-900 text-white rounded-2xl p-5 shadow-sm border border-slate-800">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-teal-300">SA Paediatric Hospital Level STG • Weight-Calculated</div>
              <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5">Burns, NAI/PEP, ARF/Kawasaki &amp; Pain</h2>
              <p class="text-xs sm:text-sm text-slate-300 mt-1">Lund–Browder Parkland fluids, Form 22 / J88 / 28-day PEP, Revised Jones &amp; Kawasaki IVIG, and analgesia/sedation.</p>
            </div>
            <div class="flex items-center gap-2 bg-slate-800/80 p-2.5 rounded-xl border border-slate-700">
              <label class="text-[11px] font-bold text-teal-300 uppercase">Weight (kg):</label>
              <input type="text" inputmode="decimal" min="1" max="120" step="0.1" value="${esc(state.weightKg)}" onchange="PAED_PROTOCOLS_MODULE.setField('weightKg', this.value)" class="w-20 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-600 text-white text-sm font-mono font-extrabold" />
            </div>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
          ${tabs.map(t => `
            <button type="button" onclick="PAED_PROTOCOLS_MODULE.setTab('${t.id}')"
              class="px-3 py-2 rounded-lg text-xs font-bold transition ${state.activeTab === t.id ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
              ${esc(t.label)}
            </button>
          `).join('')}
        </div>

        ${body}
        ${d.valid && window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? (() => {
          const bW = calcBurnsParkland(state);
          return window.HUB_CALC.calcWorkingBox('paed-proto-work', [
            `Active Weight: ${d.weightKg} kg (HUB_CALC bounds 0.4–130 kg)`,
            state.activeTab === 'burns' && bW.valid
              ? `Parkland RL (24h): 4 mL × ${d.weightKg} kg × ${bW.tbsa}% TBSA = ${bW.total24hMl} mL (First 8h: ${bW.first8hTargetMl} mL → ${bW.first8hRateMlHr} mL/h; Next 16h: ${bW.next16hRateMlHr} mL/h)`
              : `Kawasaki IVIG (2 g/kg): ${d.ivigGrams} g • High-dose Aspirin: ${d.aspirinHighDayMg} mg/day • Paracetamol (15 mg/kg): ${d.paracetamolMg} mg`
          ]);
        })() : ''}
        ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA STG/EML Jul 2026 • Bara • Red Cross Burns • Revised Jones / AHA') : ''}
      </div>
    `;
  }

  window.PAED_PROTOCOLS_MODULE = {
    renderView,
    calcBurnsParkland,
    calcProtocolsDoses,
    setTab(t) { state.activeTab = t; rerender(); },
    setField(k, v) { state[k] = String(v); rerender(); },
    setWeight(w, opts) { state.weightKg = String(w || ''); if (!opts || !opts.silent) rerender(); }
  };
})();
