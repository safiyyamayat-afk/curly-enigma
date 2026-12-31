/* ============================================================================
 * MAYAT STUDY HUB v28.0 — BEDSIDE SCORES & EPI-SA CATCH-UP WORKBENCH
 * Grounded strictly in:
 *   - SA Paediatric Hospital Level STG & EML (5th Ed)
 *   - NDoH South Africa Expanded Programme on Immunisation (EPI-SA)
 *   - CHBAH (Bara) NICU & PICU Guidelines
 *   - New Ballard Score (Ballard et al., J Pediatr 1991), Paediatric GCS,
 *     Westley Croup Score, & PRAM Paediatric Asthma Score
 * ============================================================================ */
(function () {
  'use strict';

  const ui = {
    tab: 'ballard',
    msAge: '12m', msChecked: {}, rdSigns: {}, rdWt: '', // ballard | gcs | croup | pram | episa | surfactant
    wtKg: '12.0',
    ballard: {
      posture: 2, sqWin: 2, armRecoil: 2, popAngle: 2, scarf: 2, heelEar: 2,
      skin: 2, lanugo: 2, plantar: 2, breast: 2, eyeEar: 2, genital: 2
    },
    gcs: { ageGroup: 'ge2', eye: 4, verbal: 5, motor: 6 },
    croup: { stridor: 1, retractions: 1, airEntry: 1, cyanosis: 0, loc: 0 },
    pram: { scalene: 0, suprasternal: 0, wheezing: 1, airEntry: 1, spo2: 0 },
    epiAgeMonths: '14',
    epiGiven: {
      bcg: true, opv0: true, hepb0: true,
      w6: true, w10: false, w14: false,
      m6: false, m9: false, m12: false, m18: false,
      y6: false, hpv: false, y12: false
    },
    surf: { wtKg: '1.2', gaWks: '29', fio2Pct: '40', peep: '6' }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function num(v, fallback) {
    const n = Number(String(v == null ? '' : v).replace(',', '.'));
    return Number.isFinite(n) ? n : fallback;
  }

  // 1. New Ballard Score
  const BALLARD_NEURO = [
    { key: 'posture',   label: 'Posture',         opts: [[-1,'—'],[0,'Extended'],[1,'Sl. flexion'],[2,'Mod flexion'],[3,'Strong flex (arms ext)'],[4,'Full flexion']] },
    { key: 'sqWin',     label: 'Square Window',   opts: [[-1,'>90°'],[0,'90°'],[1,'60°'],[2,'45°'],[3,'30°'],[4,'0°']] },
    { key: 'armRecoil', label: 'Arm Recoil',      opts: [[0,'180°'],[1,'140–180°'],[2,'110–140°'],[3,'90–110°'],[4,'<90°']] },
    { key: 'popAngle',  label: 'Popliteal Angle', opts: [[-1,'180°'],[0,'160°'],[1,'140°'],[2,'120°'],[3,'100°'],[4,'90°'],[5,'<90°']] },
    { key: 'scarf',     label: 'Scarf Sign',      opts: [[-1,'Past opp axilla'],[0,'Opp axilla'],[1,'Mid-clavicular'],[2,'Midline'],[3,'Near ipsi axilla'],[4,'Not past ipsi']] },
    { key: 'heelEar',   label: 'Heel to Ear',     opts: [[-1,'Reaches ear'],[0,'Near ear'],[1,'To chest'],[2,'To umbilicus'],[3,'90°'],[4,'<90°']] }
  ];
  const BALLARD_PHYS = [
    { key: 'skin',    label: 'Skin',          opts: [[-1,'Sticky/friable'],[0,'Gelatinous/red'],[1,'Smooth/pink, veins'],[2,'Superficial peeling'],[3,'Cracking/pale'],[4,'Parchment/deep cracks'],[5,'Leathery/wrinkled']] },
    { key: 'lanugo',  label: 'Lanugo',        opts: [[-1,'None'],[0,'Sparse'],[1,'Abundant'],[2,'Thinning'],[3,'Bald areas'],[4,'Mostly bald']] },
    { key: 'plantar', label: 'Plantar Surface', opts: [[-1,'<40–50 mm'],[0,'>50 mm no crease'],[1,'Faint red marks'],[2,'Ant transv crease'],[3,'Creases ant 2/3'],[4,'Creases entire sole']] },
    { key: 'breast',  label: 'Breast',        opts: [[-1,'Imperceptible'],[0,'Barely perc'],[1,'Flat areola, no bud'],[2,'Stippled, 1–2 mm bud'],[3,'Raised, 3–4 mm bud'],[4,'Full areola, 5–10 mm']] },
    { key: 'eyeEar',  label: 'Eye / Ear',     opts: [[-1,'Lids fused'],[0,'Lids open, flat pinna'],[1,'Sl. curved, slow recoil'],[2,'Well-curved, ready recoil'],[3,'Formed & firm, instant'],[4,'Thick cartilage, stiff']] },
    { key: 'genital', label: 'Genitalia',     opts: [[-1,'Flat/smooth'],[0,'Empty scrotum / prom clitoris'],[1,'Upper canal / lab min small'],[2,'Descending / min=maj'],[3,'Testes down / maj large'],[4,'Pendulous / maj cover all']] }
  ];

  function calcBallard(b) {
    const src = b || ui.ballard;
    let total = 0;
    Object.keys(src).forEach(k => { total += Number(src[k]) || 0; });
    const gaWks = Math.max(20, Math.min(44, Math.round((2 * total + 120) / 5)));
    const termClass = gaWks < 28 ? 'Extremely Preterm (< 28w)'
      : (gaWks < 32 ? 'Very Preterm (28–31w)'
      : (gaWks < 37 ? 'Moderate/Late Preterm (32–36w)'
      : (gaWks <= 41 ? 'Term (37–41w)' : 'Post-Term (≥ 42w)')));
    return { total, gaWks, termClass };
  }

  // 2. Modified Paediatric GCS
  function calcGcs(g) {
    const src = g || ui.gcs;
    const total = (Number(src.eye) || 1) + (Number(src.verbal) || 1) + (Number(src.motor) || 1);
    const severity = total <= 8 ? 'Severe (≤ 8 — Intubate / Airway Protection)' : (total <= 12 ? 'Moderate (9–12 — Close Neuro Obs + CT/Cause)' : 'Mild (13–15)');
    const tone = total <= 8 ? 'rose' : (total <= 12 ? 'amber' : 'emerald');
    return { total, severity, tone };
  }

  // 3. Westley Croup Score
  function calcWestley(c, wtKg) {
    const src = c || ui.croup;
    const wt = Math.max(2, num(wtKg, 12));
    const total = (Number(src.stridor) || 0) + (Number(src.retractions) || 0) + (Number(src.airEntry) || 0) + (Number(src.cyanosis) || 0) + (Number(src.loc) || 0);
    const dexLow = +Math.min(10, wt * 0.15).toFixed(2);
    const dexHigh = +Math.min(10, wt * 0.6).toFixed(1);
    const nebAdr = +Math.min(5, wt * 0.5).toFixed(1);
    const dexRangeTxt = dexLow === dexHigh ? `${dexHigh} mg` : `${dexLow}–${dexHigh} mg`;
    let band = 'Mild Croup (0–2)', tone = 'emerald', action = `Single dose oral Dexamethasone ${dexRangeTxt} (0.15–0.6 mg/kg, max 10 mg; SA STG Sec 15.5.2: 0.5–0.6 mg/kg) or Prednisone 1–2 mg/kg; observe and discharge if settled.`;
    if (total >= 8) {
      band = 'Severe / Impending Airway Obstruction (≥ 8)';
      tone = 'rose';
      action = `MINIMAL HANDLING (do NOT agitate/examine throat). Give Nebulised Adrenaline 1:1000 ${nebAdr} mL (0.5 mL/kg, max 5 mL) + O₂ + Dexamethasone ${dexHigh} mg IV/IM/PO (0.6 mg/kg). Prepare emergency intubation (1 size smaller ETT) & ENT/PICU.`;
    } else if (total >= 3) {
      band = 'Moderate Croup (3–7)';
      tone = 'amber';
      action = `Give Dexamethasone ${dexHigh} mg PO/IM (0.6 mg/kg, max 10 mg) + Nebulised Adrenaline 1:1000 ${nebAdr} mL if stridor at rest or significant retractions. Observe ≥ 4 hours post-adrenaline for rebound.`;
    }
    return { total, band, tone, action, dexHigh, nebAdr };
  }

  // 4. PRAM Paediatric Asthma Score
  function calcPram(p, wtKg) {
    const src = p || ui.pram;
    const wt = Math.max(2, num(wtKg, 12));
    const total = (Number(src.scalene) || 0) + (Number(src.suprasternal) || 0) + (Number(src.wheezing) || 0) + (Number(src.airEntry) || 0) + (Number(src.spo2) || 0);
    const predMg = +Math.min(40, wt * 2).toFixed(0);
    const hydroMg = +Math.min(100, Math.round(wt * 4));
    const ageYrCtx = window.PATIENT_CTX && typeof window.PATIENT_CTX.getAgeYears === 'function' ? window.PATIENT_CTX.getAgeYears() : null;
    const isUnder5 = ageYrCtx != null ? ageYrCtx < 5 : wt < 20;
    const nebSalbMg = isUnder5 ? 2.5 : 5;
    const mgso4Mg = +Math.min(2000, wt * 50).toFixed(0);
    const mgso4Ml = +((mgso4Mg / 500)).toFixed(2); // 50% MgSO4 = 500 mg/mL
    let band = 'Mild Asthma (0–3)', tone = 'emerald', action = `Salbutamol MDI + Spacer 4–10 puffs q20min × 3 + Oral Prednisone ${predMg} mg (1–2 mg/kg, max 40 mg).`;
    if (total >= 8) {
      band = 'Severe / Life-Threatening Asthma (8–12)';
      tone = 'rose';
      action = `High-flow O₂ (target SpO₂ ≥ 94%), continuous/back-to-back Nebulised Salbutamol ${nebSalbMg} mg (${isUnder5 ? '< 5y' : '≥ 5y'}) + Ipratropium (250–500 mcg) q20min × 3, IV Hydrocortisone ${hydroMg} mg (4 mg/kg, max 100 mg; or Oral Prednisone ${predMg} mg), and IV MgSO₄ ${mgso4Mg} mg (${mgso4Ml} mL of 50% MgSO₄ diluted in 0.9% NaCl over 20 min, max 2 g).`;
    } else if (total >= 4) {
      band = 'Moderate Asthma (4–7)';
      tone = 'amber';
      action = `Salbutamol 6–10 puffs via spacer (or nebulised ${nebSalbMg} mg [${isUnder5 ? '< 5y' : '≥ 5y'}]) + Ipratropium q20min × 3 + Oral Prednisone ${predMg} mg (1–2 mg/kg, max 40 mg). Reassess PRAM at 1 hour.`;
    }
    return { total, band, tone, action, predMg, hydroMg, nebSalbMg, mgso4Mg, mgso4Ml };
  }

  // 5. EPI-SA Catch-Up Engine (2024 NDoH Revised EPI-SA)
  function calcEpiCatchUp(ageMonthsVal, given) {
    const ageM = Math.max(0, num(ageMonthsVal, 14));
    const g = given || ui.epiGiven;
    const dueToday = [];
    const followUp = [];
    const notes = [];

    if (!g.bcg) {
      if (ageM < 12) dueToday.push('BCG (0.05 mL intradermal right deltoid — give if < 12 months and no symptomatic HIV)');
      else notes.push('BCG omitted: Child ≥ 12 months (per EPI-SA guidelines, BCG is not given as catch-up ≥ 1 year).');
    }
    if (!g.opv0 && ageM < 1.5) dueToday.push('OPV-0 (2 drops oral at birth)');
    if (!g.hepb0 && ageM < 1.5) dueToday.push('HepB-0 Birth Dose (0.5 mL IM within 24h–6w per 2024 EPI-SA)');
    if (ageM >= 1.5 && ageM < 60 && !g.w6) dueToday.push('OPV-1 (2 drops oral — 6-week primary polio dose)');

    // Hexavalent (DTaP-IPV-Hib-HBV) 6w, 10w, 14w, 18m — strictly < 60 months (< 5 yrs)
    const hexPrimaryDone = (g.w6 ? 1 : 0) + (g.w10 ? 1 : 0) + (g.w14 ? 1 : 0);
    if (ageM >= 1.5 && ageM < 60) {
      if (hexPrimaryDone < 3) {
        dueToday.push(`Hexavalent (DTaP-IPV-Hib-HBV) Dose #${hexPrimaryDone + 1} (0.5 mL IM anterolateral thigh)`);
        if (3 - (hexPrimaryDone + 1) > 0) followUp.push(`Give remaining ${3 - (hexPrimaryDone + 1)} primary Hexavalent dose(s) at 4-week minimum intervals, then 18m booster 6–12 months after Dose #3.`);
      } else if (ageM >= 18 && !g.m18) {
        dueToday.push('Hexavalent (DTaP-IPV-Hib-HBV) 18-month Booster (0.5 mL IM)');
      }
    } else if (ageM >= 60 && hexPrimaryDone < 3) {
      notes.push('Hexavalent omitted (≥ 5 years): Use Tdap + HepB catch-up per 2024 NDoH EPI-SA (DTaP-IPV-Hib-HBV is < 5 yrs only).');
    }

    // Rotavirus (RV1 6w, RV2 14w) — strict max age 24 weeks (~5.5 months)
    if (ageM >= 1.5 && (!g.w6 || !g.w14)) {
      if (ageM <= 5.5) dueToday.push(`Rotavirus (${!g.w6 ? 'RV1' : 'RV2'} oral — only give if ≤ 24 weeks of age)`);
      else notes.push('Rotavirus omitted: Child > 24 weeks of age (EPI-SA upper age cut-off to avoid intussusception risk).');
    }

    // PCV (PCV-10 / PCV-13 interchangeable; 6w, 14w, 9m; catch-up up to 59–71m)
    const pcvDone = (g.w6 ? 1 : 0) + (g.w14 ? 1 : 0) + (g.m9 ? 1 : 0);
    if (ageM >= 1.5) {
      if (ageM < 12 && pcvDone < 3) {
        dueToday.push(`PCV (PCV-10/PCV-13 interchangeable) Dose #${pcvDone + 1} (0.5 mL IM)`);
        if (pcvDone + 1 < 3) followUp.push('Complete remaining PCV doses at ≥ 4-week intervals (booster at ≥ 9 months).');
      } else if (ageM >= 12 && ageM < 24 && pcvDone < 2) {
        dueToday.push('PCV (PCV-10/PCV-13) Catch-Up Dose #1 (0.5 mL IM)');
        followUp.push('Give 2nd PCV catch-up dose 8 weeks later (12–23 months schedule).');
      } else if (ageM >= 24 && ageM < 60 && pcvDone < 2) {
        dueToday.push('PCV (PCV-10/PCV-13) Catch-Up Single Dose (0.5 mL IM; 24–59m, or up to 71m if high-risk)');
      }
    }

    // Measles-Rubella (MR) at 6m & 12m (2024 EPI-SA)
    if (ageM >= 6 && !g.m6) {
      dueToday.push('Measles-Rubella (MR) #1 (0.5 mL SC — give today; if ≥ 12m, give MR #2 ≥ 4 weeks later)');
      if (ageM >= 12 && !g.m12) followUp.push('Schedule Measles-Rubella (MR) #2 at least 4 weeks after today.');
    } else if (ageM >= 12 && !g.m12) {
      dueToday.push('Measles-Rubella (MR) #2 (0.5 mL SC)');
    }

    // Tdap at 6y (72m) & 12y (144m, up to 15y / 180m) — never co-prescribed with Hexavalent
    if (ageM >= 72 && !g.y6) dueToday.push('Tdap (Tetanus-Diphtheria-acellular Pertussis) 6-year Booster (0.5 mL IM)');
    if (ageM >= 108 && !g.hpv) dueToday.push('HPV Vaccine (Grade 5 / ≥ 9 years — 0.5 mL IM per 2024 NDoH EPI-SA)');
    if (ageM >= 144 && ageM <= 180 && !g.y12) dueToday.push('Tdap 12-year Booster (0.5 mL IM; catch-up up to 15 years)');

    return { ageM, dueToday, followUp, notes };
  }

  // 6. Neonatal RDS & Surfactant (LISA / INSURE)
  function calcSurfactant(s) {
    const src = s || ui.surf;
    const wt = Math.max(0.4, num(src.wtKg, 1.2));
    const ga = Math.max(23, num(src.gaWks, 29));
    const fio2 = Math.max(21, num(src.fio2Pct, 40));
    const peep = Math.max(4, num(src.peep, 6));
    const eligible = fio2 >= 30 && peep >= 5 && ga <= 36;
    const poractant200 = +(wt * 2.5).toFixed(1); // 200 mg/kg = 2.5 mL/kg (80 mg/mL)
    const poractant100 = +(wt * 1.25).toFixed(1);
    const beractant100 = +(wt * 4).toFixed(1); // 100 mg/kg = 4 mL/kg (25 mg/mL)
    return { wt, ga, fio2, peep, eligible, poractant200, poractant100, beractant100 };
  }

  function renderView() {
    const tabs = [
      { id: 'ballard',    label: '1. Ballard GA' },
      { id: 'gcs',        label: '2. Paed GCS' },
      { id: 'croup',      label: '3. Westley Croup' },
      { id: 'pram',       label: '4. PRAM Asthma' },
      { id: 'episa',      label: '5. EPI-SA Catch-Up' },
      { id: 'surfactant', label: '6. RDS / Surfactant' },
      { id: 'milestones', label: '7. Milestones Explorer' },
      { id: 'resp-dehyd', label: '8. Resp & Dehydration' }
    ];

    const sharedWt = (window.PATIENT_CTX && window.PATIENT_CTX.get().weightKg) || ui.wtKg;
    let body = '';

    if (ui.tab === 'ballard') {
      const r = calcBallard(ui.ballard);
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">New Ballard Score (Gestational Age Assessment)</h3>
              <p class="text-xs text-slate-500">6 Neuromuscular + 6 Physical Maturity signs • Formula: GA = (2 × Score + 120) / 5</p>
            </div>
            <button type="button" onclick="BEDSIDE_SCORES_MODULE.resetBallard()" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700">Reset</button>
          </div>
          <div class="p-4 rounded-xl bg-teal-700 text-white flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-lg font-extrabold">Estimated GA: ${r.gaWks} weeks (${esc(r.termClass)})</div>
              <div class="text-xs opacity-90">Total Maturity Score: <strong>${r.total}</strong> (Range −10 to +50)</div>
            </div>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
            <div class="space-y-2">
              <div class="font-extrabold text-slate-800 uppercase tracking-wide">Neuromuscular Maturity</div>
              ${BALLARD_NEURO.map(f => `
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="font-bold text-slate-800 mb-1.5">${esc(f.label)}</div>
                  <div class="flex flex-wrap gap-1">
                    ${f.opts.map(([val, lbl]) => `
                      <button type="button" onclick="BEDSIDE_SCORES_MODULE.setBallard('${f.key}', ${val})" class="px-2 py-1 rounded-lg border text-[11px] font-semibold ${Number(ui.ballard[f.key]) === val ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300'}">${val}: ${esc(lbl)}</button>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
            <div class="space-y-2">
              <div class="font-extrabold text-slate-800 uppercase tracking-wide">Physical Maturity</div>
              ${BALLARD_PHYS.map(f => `
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="font-bold text-slate-800 mb-1.5">${esc(f.label)}</div>
                  <div class="flex flex-wrap gap-1">
                    ${f.opts.map(([val, lbl]) => `
                      <button type="button" onclick="BEDSIDE_SCORES_MODULE.setBallard('${f.key}', ${val})" class="px-2 py-1 rounded-lg border text-[11px] font-semibold ${Number(ui.ballard[f.key]) === val ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300'}">${val}: ${esc(lbl)}</button>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (ui.tab === 'gcs') {
      const r = calcGcs(ui.gcs);
      const isInfant = ui.gcs.ageGroup === 'lt2';
      const vOpts = isInfant
        ? [[5,'Coos / babbles'],[4,'Irritable cry'],[3,'Cries to pain'],[2,'Moans to pain'],[1,'None']]
        : [[5,'Oriented'],[4,'Confused'],[3,'Inappropriate words'],[2,'Incomprehensible sounds'],[1,'None']];
      const eOpts = [[4,'Spontaneous'],[3,'To speech'],[2,'To pain'],[1,'None']];
      const mOpts = [[6,'Obeys / normal spont.'],[5,'Localises pain'],[4,'Withdraws to pain'],[3,'Flexion (decorticate)'],[2,'Extension (decerebrate)'],[1,'None']];
      const bannerCls = r.tone === 'rose' ? 'bg-rose-600 text-white' : (r.tone === 'amber' ? 'bg-amber-500 text-slate-950' : 'bg-teal-700 text-white');
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="font-extrabold text-base text-slate-900">Modified Paediatric Glasgow Coma Scale (pGCS)</h3>
            <div class="inline-flex rounded-xl bg-slate-100 p-1 font-bold">
              <button type="button" onclick="BEDSIDE_SCORES_MODULE.setGcs('ageGroup','lt2')" class="px-3 py-1 rounded-lg ${isInfant ? 'bg-teal-700 text-white' : 'text-slate-700'}">&lt; 2 Years</button>
              <button type="button" onclick="BEDSIDE_SCORES_MODULE.setGcs('ageGroup','ge2')" class="px-3 py-1 rounded-lg ${!isInfant ? 'bg-teal-700 text-white' : 'text-slate-700'}">≥ 2 Years</button>
            </div>
          </div>
          <div class="p-4 rounded-xl ${bannerCls}">
            <div class="text-lg font-extrabold">pGCS ${r.total} / 15 — ${esc(r.severity)}</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            ${[['eye','Eye Opening (E)',eOpts],['verbal','Verbal Response (V)',vOpts],['motor','Motor Response (M)',mOpts]].map(([k, title, opts]) => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div class="font-extrabold text-slate-900">${title}</div>
                ${opts.map(([v, lbl]) => `
                  <button type="button" onclick="BEDSIDE_SCORES_MODULE.setGcs('${k}', ${v})" class="w-full text-left px-2.5 py-1.5 rounded-lg border font-semibold ${Number(ui.gcs[k]) === v ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300'}">${v}: ${esc(lbl)}</button>
                `).join('')}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (ui.tab === 'croup') {
      const r = calcWestley(ui.croup, sharedWt);
      const bannerCls = r.tone === 'rose' ? 'bg-rose-600 text-white' : (r.tone === 'amber' ? 'bg-amber-500 text-slate-950' : 'bg-teal-700 text-white');
      const fields = [
        ['stridor', 'Inspiratory Stridor', [[0,'None'],[1,'When agitated'],[2,'At rest']]],
        ['retractions', 'Retractions', [[0,'None'],[1,'Mild'],[2,'Moderate'],[3,'Severe']]],
        ['airEntry', 'Air Entry', [[0,'Normal'],[1,'Decreased'],[2,'Markedly decreased']]],
        ['cyanosis', 'Cyanosis', [[0,'None'],[4,'With agitation'],[5,'At rest']]],
        ['loc', 'Level of Consciousness', [[0,'Normal'],[5,'Disoriented / lethargic']]]
      ];
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">Westley Croup Score (SA STG Sec 17.1.3)</h3>
              <p class="text-slate-500">Calculates weight-based Dexamethasone &amp; Nebulised Adrenaline 1:1000</p>
            </div>
            <label class="flex items-center gap-1.5 font-bold">Wt (kg): <input type="text" inputmode="decimal" step="0.1" min="2" max="80" value="${esc(sharedWt)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="BEDSIDE_SCORES_MODULE.setWt(this.value)" class="w-20 px-2 py-1 rounded-lg border border-slate-300 font-bold" /></label>
          </div>
          <div class="p-4 rounded-xl ${bannerCls} space-y-1">
            <div class="text-lg font-extrabold">Westley Score ${r.total} / 17 — ${esc(r.band)}</div>
            <div class="opacity-95">${esc(r.action)}</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${fields.map(([k, title, opts]) => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div class="font-extrabold text-slate-900">${title}</div>
                <div class="flex flex-wrap gap-1.5">
                  ${opts.map(([v, lbl]) => `
                    <button type="button" onclick="BEDSIDE_SCORES_MODULE.setCroup('${k}', ${v})" class="px-2.5 py-1.5 rounded-lg border font-semibold ${Number(ui.croup[k]) === v ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300'}">${v}: ${esc(lbl)}</button>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (ui.tab === 'pram') {
      const r = calcPram(ui.pram, sharedWt);
      const bannerCls = r.tone === 'rose' ? 'bg-rose-600 text-white' : (r.tone === 'amber' ? 'bg-amber-500 text-slate-950' : 'bg-teal-700 text-white');
      const fields = [
        ['scalene', 'Scalene Muscle Contraction', [[0,'Absent'],[2,'Present']]],
        ['suprasternal', 'Suprasternal Retractions', [[0,'Absent'],[2,'Present']]],
        ['wheezing', 'Wheezing', [[0,'Absent'],[1,'Expiratory only'],[2,'Inspiratory & expiratory'],[3,'Audible without stethoscope / silent chest']]],
        ['airEntry', 'Air Entry', [[0,'Normal'],[1,'Decreased at bases'],[2,'Widespread decrease'],[3,'Absent / minimal']]],
        ['spo2', 'Oxygen Saturation (Room Air)', [[0,'≥ 95%'],[1,'92–94%'],[2,'< 92%']]]
      ];
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">PRAM Paediatric Asthma Severity Score (0–12)</h3>
              <p class="text-slate-500">SA Paediatric STG Acute Asthma • Auto-calculates Prednisone &amp; IV MgSO₄ 50%</p>
            </div>
            <label class="flex items-center gap-1.5 font-bold">Wt (kg): <input type="text" inputmode="decimal" step="0.1" min="2" max="80" value="${esc(sharedWt)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="BEDSIDE_SCORES_MODULE.setWt(this.value)" class="w-20 px-2 py-1 rounded-lg border border-slate-300 font-bold" /></label>
          </div>
          <div class="p-4 rounded-xl ${bannerCls} space-y-1">
            <div class="text-lg font-extrabold">PRAM Score ${r.total} / 12 — ${esc(r.band)}</div>
            <div class="opacity-95">${esc(r.action)}</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${fields.map(([k, title, opts]) => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div class="font-extrabold text-slate-900">${title}</div>
                <div class="flex flex-wrap gap-1.5">
                  ${opts.map(([v, lbl]) => `
                    <button type="button" onclick="BEDSIDE_SCORES_MODULE.setPram('${k}', ${v})" class="px-2.5 py-1.5 rounded-lg border font-semibold ${Number(ui.pram[k]) === v ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300'}">${v}: ${esc(lbl)}</button>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (ui.tab === 'episa') {
      const r = calcEpiCatchUp(ui.epiAgeMonths, ui.epiGiven);
      const boxes = [
        ['bcg','Birth: BCG'], ['opv0','Birth: OPV 0'], ['hepb0','Birth: HepB 0'], ['w6','6 wks: Hexa1 + RV1 + PCV1 + OPV1'],
        ['w10','10 wks: Hexa2'], ['w14','14 wks: Hexa3 + RV2 + PCV2'], ['m6','6 mos: MR 1'],
        ['m9','9 mos: PCV 3'], ['m12','12 mos: MR 2'], ['m18','18 mos: Hexa 4 (Booster)'],
        ['y6','6 yrs: Tdap'], ['hpv','9+ yrs (Gr 5): HPV'], ['y12','12 yrs: Tdap']
      ];
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-extrabold text-base text-slate-900">EPI-SA Catch-Up Immunisation Engine (NDoH South Africa)</h3>
              <p class="text-slate-500">Enter child's current age (months) and tick vaccines already received on the Road-to-Health Booklet</p>
            </div>
            <label class="flex items-center gap-1.5 font-bold">Age (months): <input type="text" inputmode="decimal" step="0.1" min="0" max="216" value="${esc(ui.epiAgeMonths)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="BEDSIDE_SCORES_MODULE.setEpiAge(this.value)" class="w-20 px-2 py-1 rounded-lg border border-slate-300 font-bold" /></label>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            ${boxes.map(([k, lbl]) => `
              <label class="flex items-center gap-2 p-2.5 rounded-xl border ${ui.epiGiven[k] ? 'bg-teal-50 border-teal-300 text-teal-950' : 'bg-slate-50 border-slate-200 text-slate-700'} font-semibold cursor-pointer">
                <input type="checkbox" ${ui.epiGiven[k] ? 'checked' : ''} onchange="BEDSIDE_SCORES_MODULE.toggleEpi('${k}')" class="accent-teal-700" />
                <span>${esc(lbl)}</span>
              </label>
            `).join('')}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 space-y-1.5">
              <div class="font-extrabold text-teal-950 uppercase">Give Today (Age ${r.ageM} months)</div>
              ${r.dueToday.length ? `<ul class="list-disc pl-4 space-y-1 text-teal-950 font-semibold">${r.dueToday.map(d => `<li>${esc(d)}</li>`).join('')}</ul>` : '<div class="font-bold text-teal-800">✓ Immunisations up to date for current age!</div>'}
            </div>
            <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
              <div class="font-extrabold text-amber-950 uppercase">Catch-Up Rules &amp; Upper Age Limits</div>
              ${[...r.followUp, ...r.notes].length ? `<ul class="list-disc pl-4 space-y-1 text-amber-950">${[...r.followUp, ...r.notes].map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : '<div class="text-amber-900">Standard EPI-SA intervals apply (minimum 4 weeks between primary doses). Never restart a series.</div>'}
            </div>
          </div>
        </div>
      `;
    } else if (ui.tab === 'surfactant') {
      const r = calcSurfactant(ui.surf);
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 text-xs">
          <div>
            <h3 class="font-extrabold text-base text-slate-900">Neonatal RDS &amp; Surfactant Criteria (LISA / INSURE — SA NICU)</h3>
            <p class="text-slate-500">CHBAH / SA Public NICU thresholds: CPAP 5–6 cmH₂O + FiO₂ ≥ 30–40% in preterm RDS</p>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label class="space-y-1"><span class="font-bold text-slate-700">Weight (kg)</span><input type="text" inputmode="decimal" step="0.1" min="0.4" max="5" value="${esc(ui.surf.wtKg)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="BEDSIDE_SCORES_MODULE.setSurf('wtKg', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">Gestation (wks)</span><input type="text" inputmode="decimal" step="1" min="23" max="42" value="${esc(ui.surf.gaWks)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="BEDSIDE_SCORES_MODULE.setSurf('gaWks', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">CPAP FiO₂ (%)</span><input type="text" inputmode="decimal" step="1" min="21" max="100" value="${esc(ui.surf.fio2Pct)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="BEDSIDE_SCORES_MODULE.setSurf('fio2Pct', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
            <label class="space-y-1"><span class="font-bold text-slate-700">CPAP PEEP (cmH₂O)</span><input type="text" inputmode="decimal" step="0.5" min="4" max="10" value="${esc(ui.surf.peep)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="BEDSIDE_SCORES_MODULE.setSurf('peep', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-semibold" /></label>
          </div>
          <div class="p-4 rounded-xl ${r.eligible ? 'bg-amber-500 text-slate-950' : 'bg-teal-700 text-white'} space-y-1">
            <div class="text-base font-extrabold">${r.eligible ? 'SURFACTANT INDICATED (CPAP ≥ 5 cmH₂O &amp; FiO₂ ≥ 30%)' : 'MONITOR ON CPAP — Below Surfactant Threshold'}</div>
            <div class="opacity-95">${r.eligible ? 'Give early rescue surfactant via LISA (Less Invasive Surfactant Administration on CPAP) or INSURE (Intubate–Surfactant–Extubate to CPAP).' : 'Continue Bubble CPAP 5–6 cmH₂O; escalate to surfactant if FiO₂ ≥ 30–40% to keep SpO₂ 90–95%.'}</div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200"><div class="font-bold text-teal-800">Poractant alfa (Curosurf) 200 mg/kg</div><div class="text-xl font-extrabold text-teal-950">${r.poractant200} mL</div><div class="text-[11px] text-teal-800">First dose (2.5 mL/kg) • Repeat 100 mg/kg (${r.poractant100} mL) q12h if FiO₂ remains ≥ 30–40%</div></div>
            <div class="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200"><div class="font-bold text-indigo-800">Beractant (Survanta) 100 mg/kg</div><div class="text-xl font-extrabold text-indigo-950">${r.beractant100} mL</div><div class="text-[11px] text-indigo-800">4 mL/kg intratracheal (warm to room temp, do NOT shake)</div></div>
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><div class="font-bold text-slate-800">LISA vs INSURE</div><div class="text-[11px] text-slate-700 mt-1"><strong>LISA:</strong> Thin catheter + Magill forceps while baby breathes spontaneously on CPAP + Caffeine.<br/><strong>INSURE:</strong> Intubate, give surfactant, extubate back to CPAP within 5–10 min if good drive.</div></div>
          </div>
        </div>
      `;
    


    } else if (ui.tab === 'milestones') {
      const MS_AGES = [
        { id: '6w',  label: '6 Weeks',   gm: 'Lifts head momentarily prone; head lag on pull-to-sit', fm: 'Fixes & follows face to midline (90°)', sh: 'Startles to loud sound; coos', ps: 'Social smile emerging (RED FLAG if absent by 8–10w!)', rf: 'No social smile by 8–10w; no response to loud sound; extreme floppiness.' },
        { id: '3m',  label: '3 Months',  gm: 'Holds head steady upright; lifts chest on forearms prone', fm: 'Follows 180°; regards own hands; holds rattle briefly', sh: 'Turns toward voice; laughs/coos musically', ps: 'Smiles responsively; enjoys social play', rf: 'No visual fix-and-follow by 3m; persistent tight fisting; absent head lift prone.' },
        { id: '6m',  label: '6 Months',  gm: 'No head lag on pull-to-sit; rolls front-to-back; sits with support', fm: 'Palmar grasp; transfers object hand-to-hand; mouths toys', sh: 'Babbles consonant-vowel sounds; turns to quiet sound', ps: 'Stranger awareness starting; reaches for familiar people', rf: 'Persistent head lag at 4–6m; NOT reaching for objects; persistent Moro/ATNR >6m!' },
        { id: '9m',  label: '9 Months',  gm: 'Sits unsupported steadily; crawls/commando-crawls; pulls to stand', fm: 'Inferior pincer grasp; bangs 2 cubes; pokes with index finger', sh: 'Polysyllabic babble (mama/dada non-specific); understands "no"', ps: 'Waves bye-bye; plays peek-a-boo; finger-feeds', rf: 'Not sitting unsupported by 9–10m; CLEAR HAND PREFERENCE <12m (= contralateral hemiplegic CP!); absent parachute reflex.' },
        { id: '12m', label: '12 Months', gm: 'Cruises furniture; stands alone / first independent steps', fm: 'Mature neat pincer grasp; casts objects; points with index finger', sh: '1–3 meaningful words; follows 1-step command with gesture', ps: 'Drinks from cup with help; claps hands; joint attention', rf: 'No babbling or pointing by 12m; not bearing weight on legs; no response to name.' },
        { id: '18m', label: '18 Months', gm: 'Walks independently well; climbs onto low chair; squats to pick up toy', fm: 'Builds tower of 3–4 blocks; scribbles spontaneously', sh: '6–20 single words; points to 2–3 body parts', ps: 'Uses spoon (messy); symbolic/pretend play (feeds teddy)', rf: 'NOT WALKING INDEPENDENTLY BY 18m (check CK in boys for DMD!); NO SINGLE WORDS by 18m (check hearing first!); no pretend play/eye contact (screen ASD!).' },
        { id: '2y',  label: '2 Years',   gm: 'Runs well; kicks ball; walks up/down stairs 2 feet per step', fm: 'Tower of 6–7 blocks; copies vertical line; turns pages singly', sh: '50+ words; combines 2-word phrases; follows 2-step commands', ps: 'Parallel play; removes simple clothing; dry by day starting', rf: 'NO 2-WORD PHRASES by 24m; unclear speech to caregivers; ANY LOSS OF SKILLS (regression) = urgent neurology referral!' },
        { id: '3y',  label: '3 Years',   gm: 'Rides tricycle; jumps with both feet; climbs stairs alternating feet', fm: 'Tower of 9 blocks; copies circle; holds pencil tripod', sh: '3–4 word sentences; asks "why/what"; 75% intelligible to strangers', ps: 'Interactive/imaginative play; shares turns; toilet trained by day', rf: 'Not speaking in sentences; poor social interaction; persistent toe-walking or Gower sign.' },
        { id: '5y',  label: '5 Years',   gm: 'Hops on one foot; skips; catches bounced ball', fm: 'Copies triangle/square; draws person (6+ parts); ties laces', sh: 'Fluent grammatical speech; tells stories; counts to 10+', ps: 'Dresses/undresses independently; follows group game rules', rf: 'Unintelligible speech; inability to hop/balance; school readiness or visual/hearing deficits.' }
      ];
      const cur = MS_AGES.find(a => a.id === ui.msAge) || MS_AGES[4];
      const domains = [
        { k: 'gm', name: 'Gross Motor', txt: cur.gm, col: 'teal' },
        { k: 'fm', name: 'Fine Motor & Vision', txt: cur.fm, col: 'sky' },
        { k: 'sh', name: 'Speech, Language & Hearing', txt: cur.sh, col: 'indigo' },
        { k: 'ps', name: 'Personal, Social & Self-Help', txt: cur.ps, col: 'emerald' }
      ];
      const missedCount = domains.filter(d => ui.msChecked[cur.id + ':' + d.k] === 'miss').length;
      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">Interactive Developmental Milestones Domain Explorer (Table 37.9 &amp; SA RtHB)</h3>
              <p class="text-xs text-slate-500">Select age (remember: correct for prematurity &lt;37w until age 2 years!) and mark each domain Met or Delayed to trigger SA red-flag guidance.</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${MS_AGES.map(a => `
              <button type="button" onclick="BEDSIDE_SCORES_MODULE.setMsAge('${a.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${ui.msAge === a.id ? 'bg-teal-700 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">${esc(a.label)}</button>
            `).join('')}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${domains.map(d => {
              const st = ui.msChecked[cur.id + ':' + d.k] || '';
              return `
                <div class="p-4 rounded-xl border ${st === 'miss' ? 'border-rose-300 bg-rose-50/60' : st === 'met' ? 'border-emerald-300 bg-emerald-50/50' : 'border-slate-200 bg-slate-50/40'} space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-extrabold uppercase tracking-wider text-slate-800">${esc(d.name)}</span>
                    <div class="flex gap-1">
                      <button type="button" onclick="BEDSIDE_SCORES_MODULE.setMsStatus('${cur.id}:${d.k}','met')" class="px-2 py-0.5 rounded text-[11px] font-bold ${st === 'met' ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-600'}">✓ Met</button>
                      <button type="button" onclick="BEDSIDE_SCORES_MODULE.setMsStatus('${cur.id}:${d.k}','miss')" class="px-2 py-0.5 rounded text-[11px] font-bold ${st === 'miss' ? 'bg-rose-600 text-white' : 'bg-white border border-slate-200 text-slate-600'}">⚠ Delayed</button>
                    </div>
                  </div>
                  <p class="text-xs text-slate-700 leading-relaxed">${esc(d.txt)}</p>
                </div>
              `;
            }).join('')}
          </div>
          <div class="p-4 rounded-xl ${missedCount > 0 ? 'bg-rose-50 border-rose-300 text-rose-950' : 'bg-amber-50 border-amber-200 text-amber-950'} border text-xs space-y-1">
            <div class="font-extrabold">${missedCount > 0 ? `🚨 ${missedCount} DOMAIN(S) FLAGGED DELAYED AT ${cur.label.toUpperCase()} — ACTION REQUIRED` : `Red-Flag Triggers at ${cur.label}:`}</div>
            <div>${esc(cur.rf)}</div>
            <div class="pt-1 font-semibold">[SA RtHB / Referral Rule]: Any regression at ANY age, delay in ≥2 domains (GDD), or speech delay → ALWAYS test HEARING &amp; VISION first, check HIV/TB/nutrition/TSH/CK (boys), and refer early to SA multidisciplinary neurodevelopmental / OT / speech therapy!</div>
          </div>
        </div>
      `;
    } else if (ui.tab === 'resp-dehyd') {
      const rSigns = [
        ['grunting', 'Grunting / Severe lower chest indrawing'],
        ['cyanosis', 'Central cyanosis or SpO2 <90% (<92% severe)'],
        ['stridor_rest', 'Stridor at rest / Drooling (Airway emergency!)'],
        ['lethargy', 'Unable to drink/feed, lethargy, or head bobbing'],
        ['cardiac_hsm', 'Hepatomegaly (>2–3 cm) / Gallop / Sweating with feeds (Cardiac clue!)']
      ];
      const dSome = [
        ['restless', 'Restless / irritable'],
        ['sunken', 'Sunken eyes'],
        ['thirsty', 'Drinks eagerly / thirsty'],
        ['pinch_slow', 'Skin pinch goes back slowly (<2s)']
      ];
      const dSev = [
        ['d_lethargic', 'Lethargic / unconscious / floppy'],
        ['d_cant_drink', 'Unable to drink or drinks poorly'],
        ['d_pinch_vslow', 'Skin pinch goes back VERY slowly (≥2s)'],
        ['d_shock', 'Shock signs: CRT >3s, weak pulse, cold extremities']
      ];
      const respScore = rSigns.filter(([k]) => ui.rdSigns[k]).length;
      const someCnt = dSome.filter(([k]) => ui.rdSigns[k]).length;
      const sevCnt = dSev.filter(([k]) => ui.rdSigns[k]).length;
      const wt = Number(ui.rdWt || sharedWt) || 0;
      const plan = sevCnt >= 2 || ui.rdSigns.d_shock ? 'PLAN C — SEVERE DEHYDRATION / SHOCK'
        : someCnt >= 2 ? 'PLAN B — SOME DEHYDRATION'
        : 'PLAN A — NO DEHYDRATION (HOME MANAGEMENT)';
      const fluidCalc = wt > 0
        ? (sevCnt >= 2 || ui.rdSigns.d_shock
            ? `Shock bolus (if CRT >3s): Ringer's Lactate 20 mL/kg = ${(wt*20).toFixed(0)} mL IV (reassess; CAUTIOUS 10 mL/kg if SAM!). Plan C total 100 mL/kg = ${(wt*100).toFixed(0)} mL IV Ringer's Lactate (30 mL/kg = ${(wt*30).toFixed(0)} mL then 70 mL/kg = ${(wt*70).toFixed(0)} mL over 2.5–5h by age).`
            : someCnt >= 2
              ? `Plan B Oral ORS: 75 mL/kg over 4 hours = ${(wt*75).toFixed(0)} mL (~${(wt*75/4).toFixed(0)} mL/hr) + Zinc (10 mg <6m; 20 mg ≥6m × 10–14d).`
              : `Plan A: Extra ORS after each loose stool (50–100 mL <2y; 100–200 mL ≥2y) + Zinc × 10–14d + continue breastfeeding.`)
        : 'Enter child weight (kg) above to calculate exact SA STG Plan A/B/C fluid volumes.';

      body = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">Bedside Respiratory Distress &amp; WHO/SA STG Dehydration Severity Scorer</h3>
              <p class="text-xs text-slate-500">Integrates Talley &amp; O'Connor Table 37.11 (Cardiac vs Respiratory Distress) with SA IMCI &amp; Hospital STG Plan A/B/C fluid therapy.</p>
            </div>
            <div class="flex items-center gap-2">
              <label class="text-xs font-bold text-slate-700">Weight (kg):</label>
              <input type="text" inputmode="decimal" step="0.1" value="${esc(ui.rdWt || sharedWt || '')}" placeholder="e.g. 10" onchange="BEDSIDE_SCORES_MODULE.setRdWt(this.value)" class="w-24 px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-bold" />
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
              <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-800">1. Respiratory Distress &amp; Cardiac Clues</h4>
              ${rSigns.map(([k, lbl]) => `
                <label class="flex items-center gap-2 text-xs text-slate-800 cursor-pointer">
                  <input type="checkbox" ${ui.rdSigns[k] ? 'checked' : ''} onchange="BEDSIDE_SCORES_MODULE.toggleRd('${k}')" class="accent-teal-700" />
                  <span>${esc(lbl)}</span>
                </label>
              `).join('')}
              <div class="mt-2 p-2.5 rounded-lg text-xs font-bold ${respScore > 0 ? 'bg-rose-50 border border-rose-200 text-rose-900' : 'bg-emerald-50 border border-emerald-200 text-emerald-900'}">
                ${respScore > 0 ? (ui.rdSigns.cardiac_hsm ? '🚨 RED FLAG: Consider CARDIAC distress (CCF/CHD) — cautious fluids, check 4-limb BP, echo/CXR!' : '🚨 SEVERE RESPIRATORY DISTRESS (SA IMCI Danger Sign) — Start O2 (target SpO2 ≥90–92%), escalate airway/CPAP/STG antibiotics!') : 'No danger signs ticked — assess RR against age centiles & wheeze/crackles.'}
              </div>
            </div>

            <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
              <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-800">2. WHO / SA STG Dehydration Assessment</h4>
              <div class="text-[11px] font-bold text-amber-800">Some Dehydration Signs (≥2 = Plan B):</div>
              ${dSome.map(([k, lbl]) => `
                <label class="flex items-center gap-2 text-xs text-slate-800 cursor-pointer">
                  <input type="checkbox" ${ui.rdSigns[k] ? 'checked' : ''} onchange="BEDSIDE_SCORES_MODULE.toggleRd('${k}')" class="accent-amber-600" />
                  <span>${esc(lbl)}</span>
                </label>
              `).join('')}
              <div class="text-[11px] font-bold text-rose-800 pt-1">Severe Dehydration / Shock Signs (≥2 or Shock = Plan C):</div>
              ${dSev.map(([k, lbl]) => `
                <label class="flex items-center gap-2 text-xs text-slate-800 cursor-pointer">
                  <input type="checkbox" ${ui.rdSigns[k] ? 'checked' : ''} onchange="BEDSIDE_SCORES_MODULE.toggleRd('${k}')" class="accent-rose-600" />
                  <span>${esc(lbl)}</span>
                </label>
              `).join('')}
              <div class="mt-2 p-2.5 rounded-lg text-xs ${sevCnt >= 2 || ui.rdSigns.d_shock ? 'bg-rose-100 border border-rose-300 text-rose-950' : someCnt >= 2 ? 'bg-amber-100 border border-amber-300 text-amber-950' : 'bg-emerald-50 border border-emerald-200 text-emerald-900'}">
                <div class="font-extrabold">${esc(plan)}</div>
                <div class="mt-1">${esc(fluidCalc)}</div>
              </div>
            </div>
          </div>
        </div>
      `;

    }

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h2 class="text-xl font-extrabold text-slate-900">Bedside Clinical Scores &amp; EPI-SA Catch-Up</h2>
              ${window.PATIENT_CTX ? window.PATIENT_CTX.auditBadge('SA STG 5th Ed • EPI-SA • CHBAH NICU', 'Dec 2026') : ''}
            </div>
            <p class="text-xs text-slate-500">New Ballard GA, Modified Paed GCS, Westley Croup, PRAM Asthma, EPI-SA Catch-Up &amp; Surfactant Criteria</p>
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          ${tabs.map(t => `
            <button type="button" onclick="BEDSIDE_SCORES_MODULE.setTab('${t.id}')" class="px-3 py-2 rounded-xl text-xs font-bold transition ${ui.tab === t.id ? 'bg-teal-700 text-white shadow' : 'text-slate-700 hover:bg-slate-100'}">${esc(t.label)}</button>
          `).join('')}
        </div>
        ${body}
        ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? (() => {
          const lines = [];
          if (ui.tab === 'ballard') {
            const bR = calcBallard(ui.ballard);
            lines.push(`New Ballard GA = (2 × ${bR.total} + 120) ÷ 5 = ${bR.gaWks} weeks (${bR.termClass})`);
          } else if (ui.tab === 'gcs') {
            const gR = calcGcs(ui.gcs);
            lines.push(`Paediatric GCS = E${ui.gcs.e} + V${ui.gcs.v} + M${ui.gcs.m} = ${gR.total}/15 (${gR.severity})`);
          } else if (ui.tab === 'croup') {
            const cR = calcWestley(ui.croup, sharedWt);
            lines.push(`Westley Croup Score = ${cR.total}/17 (${cR.severity}) • Weight ${sharedWt} kg`);
          } else if (ui.tab === 'pram') {
            const pR = calcPram(ui.pram, sharedWt);
            lines.push(`PRAM Asthma Score = ${pR.total}/12 (${pR.severity}) • Weight ${sharedWt} kg`);
          } else {
            lines.push(`Active score tab: ${ui.tab} • Shared patient weight: ${sharedWt || 'not set'} kg`);
          }
          return window.HUB_CALC.calcWorkingBox('bedside-score-work-' + ui.tab, lines);
        })() : ''}
        ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA STG/EML Jul 2026 • EPI-SA • WHO IMCI • CHBAH NICU') : ''}
      </div>
    `;
  }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') window.HUB.renderCurrentView();
  }

  window.BEDSIDE_SCORES_MODULE = {
    renderView,
    setTab(t) { ui.tab = t; rerender(); },
    setWt(w) { ui.wtKg = w; rerender(); },
    setBallard(k, v) { ui.ballard[k] = Number(v); rerender(); },
    resetBallard() { Object.keys(ui.ballard).forEach(k => { ui.ballard[k] = 2; }); rerender(); },
    setGcs(k, v) { ui.gcs[k] = k === 'ageGroup' ? v : Number(v); rerender(); },
    setCroup(k, v) { ui.croup[k] = Number(v); rerender(); },
    setPram(k, v) { ui.pram[k] = Number(v); rerender(); },
    setEpiAge(v) { ui.epiAgeMonths = v; rerender(); },
    toggleEpi(k) { ui.epiGiven[k] = !ui.epiGiven[k]; rerender(); },
    setSurf(k, v) { ui.surf[k] = v; rerender(); },
    setMsAge(a) { ui.msAge = a; rerender(); },
    setMsStatus(k, v) { ui.msChecked[k] = ui.msChecked[k] === v ? '' : v; rerender(); },
    toggleRd(k) { ui.rdSigns[k] = !ui.rdSigns[k]; rerender(); },
    setRdWt(w) { ui.rdWt = w; rerender(); },
    calcBallard,
    calcGcs,
    calcWestley,
    calcPram,
    calcEpiCatchUp,
    calcSurfactant
  };
})();
