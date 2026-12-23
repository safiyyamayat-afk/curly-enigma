/* ==========================================================================
   Mayat Study Hub v23.1 — SA Paediatric & Neonatal Ventilator Mastery &
   Bedside Workbench (window.VENTILATOR_MODULE + window.HUB_VENT_BRIDGE)
   - Single Source of Truth for OI, OSI, P/F, S/F, PALICC-2 PARDS, Driving
     Pressure, Static Compliance, A-a Gradient, HFNC Flow, SA Initial
     Settings, Bedside Adjustment Rules, and CXR Ventilator Implications.
   - POPIA-Safe: HUB_VENT_BRIDGE uses sessionStorage ONLY (auto-clears on
     tab close; never writes patient values to localStorage).
   - Zero Raw LaTeX • Clean Unicode • RED/AMBER/NEUTRAL + Status Text
   ========================================================================== */
(function () {
  'use strict';

  const BRIDGE_KEY = 'mayat_vent_bridge_v1';

  /* ------------------------------------------------------------------------
     POPIA-SAFE SESSION BRIDGE (sessionStorage ONLY)
     ------------------------------------------------------------------------ */
  const HUB_VENT_BRIDGE = {
    savePayload(payload) {
      try {
        if (typeof sessionStorage === 'undefined') return false;
        const clean = Object.assign({ ts: Date.now() }, payload || {});
        sessionStorage.setItem(BRIDGE_KEY, JSON.stringify(clean));
        return true;
      } catch (_) {
        return false;
      }
    },
    loadPayload() {
      try {
        if (typeof sessionStorage === 'undefined') return null;
        const raw = sessionStorage.getItem(BRIDGE_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (_) {
        return null;
      }
    },
    clearPayload() {
      try {
        if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem(BRIDGE_KEY);
      } catch (_) {}
    },
    openFromScanner(payload, targetTab) {
      const p = Object.assign({}, payload || {});
      if (targetTab) p.targetTab = targetTab;
      this.savePayload(p);
      if (window.VENTILATOR_MODULE && typeof window.VENTILATOR_MODULE.applyBridgePayload === 'function') {
        window.VENTILATOR_MODULE.applyBridgePayload(p);
      }
      if (window.HUB && typeof window.HUB.navigate === 'function') {
        window.HUB.navigate('ventilators');
      }
    }
  };

  /* ------------------------------------------------------------------------
     INTERNAL STATE (UI Only — No Patient Data in localStorage)
     ------------------------------------------------------------------------ */
  const state = {
    activeTab: 'understand', // understand | initial | niv | hfov | adjust | calc
    // Tab 2: SA Initial Settings
    initAgeGroup: 'toddler',
    initWeightKg: '',
    initPathology: 'restrictive',
    // Tab 3: HFNC Calculator
    hfncWeightKg: '',
    // Tab 5: Live Bedside Adjuster + Extubation Checklist
    adjMode: 'conventional', // niv | conventional | hfov
    adjProblem: 'low_pao2',  // low_pao2 | high_pao2 | high_pco2 | low_pco2 | high_pressure | on_target
    extChecks: {},
    // Tab 6: Live Ventilator Calculations & PALICC-2 PARDS
    calcMode: 'imv',         // imv | niv
    calcMap: '14',
    calcFio2: '60',
    calcPao2: '65',
    calcPao2Unit: 'mmHg',    // mmHg | kPa
    calcSpo2: '93',
    calcPplat: '24',
    calcPeep: '8',
    calcVtMl: '90',
    calcPaco2: '45',
    calcRr: '24',
    calcWeightKg: '',
    calcAltitude: 'highveld', // highveld (PB 625 mmHg) | sea_level (PB 760 mmHg)
    // Bridge banner state
    bridgeNote: '',
    // Tab 7: Dial the Vent Simulator
    dialScenarioIdx: 0,
    dialPip: 22,
    dialPeep: 5,
    dialRate: 18,
    dialTi: 0.65,
    dialFio2: 45
  };

  const DIAL_SCENARIOS = [
    {
      id: 'pards_hypovent',
      unit: 'PICU • 14 kg Toddler (Severe Bronchiolitis / PARDS)',
      alarm: 'ALARM: Low Minute Ventilation & Hypoxaemia (pH 7.18, pCO₂ 68 mmHg, SpO₂ 86%)',
      init: { pip: 22, peep: 5, rate: 18, ti: 0.65, fio2: 45 },
      basePh: 7.18, basePco2: 68, baseSpo2: 86,
      complianceNote: 'Stiff, derecruited lung — needs PEEP recruitment + safe ΔP (≤ 15 cmH₂O) and higher Rate to clear CO₂ without barotrauma.',
      targets: { phMin: 7.25, phMax: 7.40, pco2Max: 55, spo2Min: 90, dpMax: 15, ieMax: 0.5 },
      pearl: 'To drop pCO₂ from 68 → <55 mmHg safely, raise Rate and/or keep ΔP (PIP − PEEP) ≤ 15 cmH₂O. To lift SpO₂ from 86% → ≥90%, recruit with PEEP (8–10) and titrate FiO₂ rather than pushing PIP > 30.'
    },
    {
      id: 'status_asthmaticus',
      unit: 'PICU • 24 kg Child (Status Asthmaticus — Dynamic Hyperinflation)',
      alarm: 'ALARM: High Peak Pressure 38 cmH₂O • Auto-PEEP / Air-Trapping (pH 7.19, pCO₂ 66 mmHg, SpO₂ 89%)',
      init: { pip: 34, peep: 8, rate: 28, ti: 0.90, fio2: 55 },
      basePh: 7.19, basePco2: 66, baseSpo2: 89,
      complianceNote: 'Severe expiratory flow limitation — high Rate + long Tᵢ leaves too little expiratory time (Tₑ), causing breath-stacking and auto-PEEP!',
      targets: { phMin: 7.22, phMax: 7.38, pco2Max: 60, spo2Min: 90, dpMax: 15, ieMax: 0.34 },
      pearl: 'In asthma, DROP the Rate (12–16/min) and SHORTEN Tᵢ (0.6–0.7 s) so I:E ≤ 1:2 (Tᵢ/Ttot ≤ 0.33). Accept permissive hypercapnia (pH ≥ 7.22) while keeping ΔP ≤ 15 cmH₂O.'
    },
    {
      id: 'nicu_rds',
      unit: 'NICU • 1.2 kg Preterm (29 wk RDS post-surfactant)',
      alarm: 'ALARM: Over-distension Risk & Hypocarbia (pH 7.51, pCO₂ 27 mmHg, SpO₂ 99%)',
      init: { pip: 24, peep: 6, rate: 52, ti: 0.45, fio2: 65 },
      basePh: 7.51, basePco2: 27, baseSpo2: 99,
      complianceNote: 'Compliance just improved sharply after surfactant! Current ΔP (18 cmH₂O) and Rate 52 are blowing off CO₂ (cerebral vasoconstriction / PVL risk) and causing hyperoxia (ROP risk).',
      targets: { phMin: 7.25, phMax: 7.38, pco2Max: 52, spo2Min: 90, dpMax: 14, ieMax: 0.45 },
      pearl: 'Wean PIP promptly (keep ΔP ≤ 12–14 cmH₂O), reduce Rate (35–42/min) to let pCO₂ rise to 38–50 mmHg, and wean FiO₂ to target preterm SpO₂ 90–95%.'
    },
    {
      id: 'septic_ards',
      unit: 'PICU • 18 kg Child (Septic Shock + Pulmonary Oedema)',
      alarm: 'ALARM: Refractory Hypoxaemia & Acidosis (pH 7.20, pCO₂ 58 mmHg, SpO₂ 84%)',
      init: { pip: 21, peep: 4, rate: 20, ti: 0.65, fio2: 50 },
      basePh: 7.20, basePco2: 58, baseSpo2: 84,
      complianceNote: 'PEEP 4 is far too low for alveolar oedema — alveoli collapse on every expiration.',
      targets: { phMin: 7.25, phMax: 7.40, pco2Max: 52, spo2Min: 92, dpMax: 15, ieMax: 0.5 },
      pearl: 'Increase PEEP (8–10 cmH₂O) to raise Mean Airway Pressure and recruit alveoli, adjust PIP in tandem so ΔP = PIP − PEEP stays ≤ 15 cmH₂O, and raise FiO₂ + Rate.'
    }
  ];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function num(val) {
    if (window.HUB_CALC && typeof window.HUB_CALC.safeNum === 'function') {
      return window.HUB_CALC.safeNum(val);
    }
    if (val === '' || val === null || val === undefined) return null;
    const n = Number(String(val).replace(',', '.').trim());
    return Number.isFinite(n) ? n : null;
  }
  function reqWt(val) {
    if (window.HUB_CALC && typeof window.HUB_CALC.requireWeight === 'function') {
      return window.HUB_CALC.requireWeight(val, 0.4, 130);
    }
    const n = num(val);
    if (n === null || n < 0.4 || n > 130) return { valid: false, error: 'Enter a valid patient weight (0.4–130 kg) — no silent default assumed.' };
    return { valid: true, weightKg: n };
  }

  function round1(n) {
    return Number.isFinite(n) ? Math.round(n * 10) / 10 : null;
  }

  function round2(n) {
    return Number.isFinite(n) ? Math.round(n * 100) / 100 : null;
  }

  function badgeHtml(tone, text) {
    const cls = tone === 'red'
      ? 'bg-rose-100 text-rose-900 border-rose-300'
      : tone === 'amber'
        ? 'bg-amber-100 text-amber-900 border-amber-300'
        : 'bg-slate-100 text-slate-800 border-slate-300';
    return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-extrabold border ${cls}">${esc(text)}</span>`;
  }

  /* ------------------------------------------------------------------------
     SINGLE-SOURCE-OF-TRUTH DETERMINISTIC ENGINES
     ------------------------------------------------------------------------ */

  /**
   * 1. SA Initial Ventilator Settings Generator (Zero NaN)
   */
  function calcInitialSettings(opts) {
    const o = opts || {};
    const data = window.HUB_VENTILATORS || {};
    const ageList = (data.tab2 && data.tab2.ageGroups) || [];
    const ageObj = ageList.find((a) => a.id === o.ageGroup) || ageList[3] || {
      id: 'toddler', label: 'Young Child (1–5 y)', defaultWt: 14, rrBase: 22, rrRange: '20–28', tiBase: 0.7, tiRange: '0.60–0.80', spo2Target: '92–97%', ettUncuffed: 'Age/4 + 4 mm', ettCuffed: 'Age/4 + 3.5 mm', depthRule: 'Age/2 + 12 cm (or ID × 3)'
    };
    const wChk = reqWt(o.weightKg);
    if (!wChk.valid) {
      return { valid: false, error: wChk.error, warnings: [wChk.error], ageLabel: ageObj.label, weightKg: null };
    }
    const wt = wChk.weightKg;
    const pathology = o.pathology || 'normal';

    let mode = (ageObj.id === 'preterm' || ageObj.id === 'term')
      ? 'PC-AC / SIMV + Volume Guarantee (if flow sensor available; else TCPL SIMV + monitor expired Vₜ)'
      : 'PRVC (or Pressure Control SIMV + PS)';
    let vtMinPerKg = 6;
    let vtMaxPerKg = 8;
    let pipStart = (ageObj.id === 'preterm') ? '14–18 cmH₂O' : (ageObj.id === 'term' ? '16–20 cmH₂O' : '18–22 cmH₂O');
    let pipCap = '< 28–30 cmH₂O (strict lung-protective cap)';
    let peep = '5 cmH₂O';
    let rr = ageObj.rrBase;
    let ti = ageObj.tiBase;
    let ieTarget = '1:2';
    let fio2Start = 'Start 40–60% (or 100% in arrest/resuscitation) and titrate down promptly';
    let spo2Target = ageObj.spo2Target;
    let co2Rule = 'Target normocarbia (PaCO₂ 35–45 mmHg / 4.7–6.0 kPa; pH 7.35–7.45).';
    let co2Tone = 'neutral';
    let co2Badge = 'NORMAL / STANDARD';
    let warnings = [];
    let source = 'Dr R. Saggers (SA Neonatal), Dr D. Demopoulos (SA PICU) & SA STG Ch. 23 (2023)';

    if (pathology === 'restrictive') {
      vtMinPerKg = 4;
      vtMaxPerKg = 6;
      pipStart = (ageObj.id === 'preterm') ? '16–20 cmH₂O' : '20–26 cmH₂O';
      pipCap = 'Keep PIP / Pplat ≤ 28 cmH₂O and Driving Pressure (ΔP) ≤ 15 cmH₂O';
      peep = (ageObj.id === 'preterm' || ageObj.id === 'term') ? '5–7 cmH₂O (open-lung neonatal)' : '8–12 cmH₂O (titrate in 2–3 cmH₂O steps up to 15–20 in severe PARDS)';
      rr = Math.round(ageObj.rrBase * 1.15);
      ieTarget = '1:1.5 to 1:2';
      spo2Target = (ageObj.id === 'preterm') ? '90–94% (ROP limit)' : '92–97% (88–92% in severe PARDS)';
      co2Rule = 'PERMISSIVE HYPERCAPNIA SAFE: allow PaCO₂ to rise gently while pH ≥ 7.20–7.25 to avoid volutrauma (avoid hypocarbia <35 mmHg in preterms).';
      co2Tone = 'amber';
      co2Badge = 'PERMISSIVE HYPERCAPNIA';
      warnings.push('Short time constant (τ): restrictive lungs empty fast but collapse easily without adequate PEEP.');
    } else if (pathology === 'obstructive') {
      mode = 'Pressure Control (PC) or PRVC — low rate, prolonged expiration';
      vtMinPerKg = 5;
      vtMaxPerKg = 8;
      pipStart = '20–26 cmH₂O (watch Pplat < 30 cmH₂O; high PIP may reflect airway resistance)';
      pipCap = 'Keep Pplat < 30 cmH₂O; tolerate higher PIP only if Pplat is safe';
      peep = '3–5 cmH₂O (SA Dr Demopoulos — low PEEP to avoid worsening air trapping)';
      rr = Math.max(8, Math.round(ageObj.rrBase * 0.65));
      ti = round2(Math.max(0.4, ageObj.tiBase * 0.9));
      ieTarget = '1:3 to 1:4 (prolonged expiratory time)';
      co2Rule = 'PERMISSIVE HYPERCAPNIA SAFE (pH ≥ 7.20): NEVER increase RR to chase high PaCO₂ in asthma — it worsens auto-PEEP and causes cardiac arrest.';
      co2Tone = 'red';
      co2Badge = 'CRITICAL — AVOID AUTO-PEEP';
      warnings.push('Long time constant (τ): watch expiratory flow–time curve to confirm flow returns to zero before next breath.');
      warnings.push('SA Sedation Pearl (Dr Demopoulos & SA STG 23.2): Use Ketamine + Fentanyl; AVOID Morphine (histamine release). Give IV MgSO₄ 50 mg/kg over 20 min.');
      warnings.push('SA vs US Note: SA practice uses Vₜ 5–8 mL/kg + PEEP 3–5 cmH₂O (Dr Demopoulos), whereas US Duke 2022 describes Vₜ 8–12 mL/kg + zero PEEP under NMB.');
    } else if (pathology === 'raised_icp') {
      vtMinPerKg = 6;
      vtMaxPerKg = 8;
      pipStart = '18–22 cmH₂O';
      pipCap = 'Keep PIP < 28 cmH₂O and PEEP < 10 cmH₂O (avoid impeding cerebral venous return)';
      peep = '5–8 cmH₂O (strictly < 10 cmH₂O per SA STG Ch. 23.7)';
      spo2Target = '> 94% and < 100% (SA STG Ch. 23.7 — avoid both hypoxia & hyperoxia)';
      co2Rule = 'CRITICAL — PERMISSIVE HYPERCAPNIA CONTRAINDICATED (SA STG Ch. 23.7): Strictly target PaCO₂ 35–40 mmHg (4.7–6.0 kPa). Avoid prophylactic < 35 mmHg (transient herniation rescue never < 30 mmHg).';
      co2Tone = 'red';
      co2Badge = 'CRITICAL — STRICT NORMOCARBIA';
      warnings.push('SA STG Ch. 23.7 Neuro-Protection: Head-of-bed 30° midline, avoid tight ETT ties, avoid routine suctioning, target CPP 40–50 mmHg, prevent the 5 Hs.');
      source = 'SA Paediatric STG Ch. 23.7 (2023) & Dr D. Demopoulos (SA PICU)';
    } else if (pathology === 'mas_pphn') {
      vtMinPerKg = 4;
      vtMaxPerKg = 6;
      pipStart = '18–24 cmH₂O';
      pipCap = 'Keep PIP < 28–30 cmH₂O; escalate early to HFOV if PIP > 28–30 or MAP > 10';
      peep = '5–6 cmH₂O (avoid overdistension/air trapping in MAS)';
      rr = Math.min(45, Math.max(30, ageObj.rrBase));
      ti = 0.4;
      ieTarget = '1:2 to 1:3 (allow emptying in patchy MAS)';
      spo2Target = 'Pre-ductal SpO₂ 95–98% (reduce hypoxic pulmonary vasoconstriction)';
      co2Rule = 'CRITICAL — AVOID ACIDOSIS & HYPERCAPNIA IN PPHN: Target pH 7.35–7.45 and PaCO₂ 35–45 mmHg (acidosis worsens pulmonary vascular resistance).';
      co2Tone = 'red';
      co2Badge = 'CRITICAL — PPHN TARGETS';
      warnings.push('Monitor pre- and post-ductal SpO₂ differential (>5–10% suggests R→L ductal shunt). Minimise handling/suctioning.');
      source = 'Dr R. Saggers (SA Neonatal) & SA Paediatric STG Ch. 19';
    }

    const vtMinMl = Math.round(wt * vtMinPerKg);
    const vtMaxMl = Math.round(wt * vtMaxPerKg);

    // ETT estimation (Mogane, Leballo & Motshabi-Chakane Ch. 13)
    let ettEst = ageObj.ettCuffed;
    let depthEst = ageObj.depthRule;
    if (ageObj.id === 'preterm') {
      ettEst = wt < 1.0 ? '2.5 mm uncuffed' : (wt < 2.0 ? '2.5–3.0 mm uncuffed' : '3.0 mm uncuffed');
      depthEst = `${round1(wt + 6)} cm at lip (Wt + 6 cm)`;
    } else if (ageObj.id === 'term') {
      ettEst = '3.5 mm uncuffed (or 3.0 mm microcuff)';
      depthEst = `${round1(wt + 6)} cm at lip (Wt + 6 cm)`;
    } else if (ageObj.id === 'infant') {
      ettEst = '3.5 mm uncuffed / 3.0 mm cuffed';
      depthEst = `${round1(wt / 5 + 12)} cm oral (or ID × 3)`;
    } else if (ageObj.id === 'toddler') {
      ettEst = 'Uncuffed: Age/4 + 4 • Cuffed: Age/4 + 3.5 (e.g. 4.0–4.5 mm)';
      depthEst = 'Age/2 + 12 cm (or ID × 3)';
    } else if (ageObj.id === 'child') {
      ettEst = 'Uncuffed: Age/4 + 4 • Cuffed: Age/4 + 3.5 (e.g. 5.5–6.0 mm)';
      depthEst = 'Age/2 + 12 cm (or ID × 3)';
    } else {
      ettEst = '6.5–7.5 mm cuffed (keep cuff pressure < 20 cmH₂O)';
      depthEst = 'ID × 3 cm (~20–22 cm oral)';
    }

    return {
      valid: true,
      ageGroup: ageObj.id,
      ageLabel: ageObj.label,
      weightKg: round1(wt),
      pathology,
      mode,
      vtPerKg: `${vtMinPerKg}–${vtMaxPerKg} mL/kg`,
      vtMlRange: `${vtMinMl}–${vtMaxMl} mL`,
      vtMinMl,
      vtMaxMl,
      pipStart,
      pipCap,
      peep,
      rr: `${rr} breaths/min`,
      rrNum: rr,
      ti: `${ti} s (age range ${ageObj.tiRange} s)`,
      ieTarget,
      fio2Start,
      spo2Target,
      co2Rule,
      co2Tone,
      co2Badge,
      ettEst,
      depthEst,
      warnings,
      source
    };
  }

  /**
   * 2. SA Paediatric HFNC Flow Calculator (Duke et al. / Cheema & Rossouw 2017)
   *    2 L/kg/min for first 10 kg + 0.5 L/kg/min for each kg > 10 kg (cap 60 L/min)
   */
  function calcHfncFlow(weightKg) {
    const wChk = reqWt(weightKg);
    if (!wChk.valid) {
      return { valid: false, error: wChk.error };
    }
    const wt = wChk.weightKg;
    let flow = wt <= 10 ? wt * 2 : (20 + (wt - 10) * 0.5);
    const capped = flow > 60;
    if (capped) flow = 60;
    flow = round1(flow);
    const cannulaNote = wt < 4
      ? 'Neonatal/premature cannula (leave ~50% nares open; consider Bubble CPAP if neonate)'
      : wt <= 12
        ? 'Infant/paediatric nasal cannula (prongs ≤ 50% of internal nares diameter)'
        : 'Paediatric/adult nasal cannula (prongs ≤ 50% of internal nares diameter)';
    return {
      valid: true,
      weightKg: round1(wt),
      flowLpm: flow,
      capped,
      tempTarget: '34–37°C (100% humidified)',
      cannulaNote,
      reassessWindow: '60–90 minutes (check HR/RR drop ≥ 15–20% and FiO₂ ≤ 40–50%)',
      source: 'Duke et al. in Cheema & Rossouw (UCT/RCWMCH, 2017) & Mogane Ch. 13'
    };
  }

  /**
   * 3. Deterministic Ventilator Calculations Engine (Single Source of Truth)
   *    Computes OI, OSI (valid only if SpO₂ ≤ 97%), P/F, S/F, Driving Pressure,
   *    Static Compliance, A-a Gradient, Minute Ventilation.
   */
  function calcVentMetrics(inputs) {
    const inp = inputs || {};
    const mapVal = num(inp.map);
    let fio2Raw = num(inp.fio2);
    // Accept FiO2 either as 0.21-1.00 or 21-100
    const fio2Frac = fio2Raw == null ? null : (fio2Raw > 1 ? fio2Raw / 100 : fio2Raw);
    const fio2Pct = fio2Frac == null ? null : round1(fio2Frac * 100);

    const pao2Raw = num(inp.pao2);
    const pao2Unit = (inp.pao2Unit === 'kPa') ? 'kPa' : 'mmHg';
    const pao2MmHg = pao2Raw == null ? null : (pao2Unit === 'kPa' ? round1(pao2Raw * 7.50062) : round1(pao2Raw));

    const spo2 = num(inp.spo2);
    const pplat = num(inp.pplat);
    const peep = num(inp.peep);
    const vtMl = num(inp.vtMl);
    const paco2Raw = num(inp.paco2);
    const paco2MmHg = paco2Raw == null ? null : (pao2Unit === 'kPa' ? round1(paco2Raw * 7.50062) : round1(paco2Raw));
    const rr = num(inp.rr);
    const wt = num(inp.weightKg);
    const altitude = inp.altitude === 'sea_level' ? 'sea_level' : 'highveld';
    const pb = altitude === 'sea_level' ? 760 : 625; // SA Highveld (Johannesburg/Pretoria) PB ≈ 625 mmHg

    // Oxygenation Index: OI = (MAP × FiO2_frac × 100) / PaO2(mmHg)
    const oi = (mapVal != null && mapVal > 0 && fio2Frac != null && fio2Frac > 0 && pao2MmHg != null && pao2MmHg > 0)
      ? round1((mapVal * fio2Frac * 100) / pao2MmHg)
      : null;

    // Oxygenation Saturation Index: OSI = (MAP × FiO2_frac × 100) / SpO2 — VALID ONLY WHEN SpO2 ≤ 97%
    const osiValid = spo2 != null && spo2 > 0 && spo2 <= 97;
    const osi = (osiValid && mapVal != null && mapVal > 0 && fio2Frac != null && fio2Frac > 0)
      ? round1((mapVal * fio2Frac * 100) / spo2)
      : null;
    const osiInvalidReason = (spo2 != null && spo2 > 97)
      ? `SpO₂ is ${spo2}% (> 97%): OSI & S/F are invalid on the flat part of the O₂–Hb curve. Wean FiO₂ until SpO₂ ≤ 97% or use PaO₂ / OI.`
      : null;

    // P/F Ratio = PaO2(mmHg) / FiO2_frac
    const pf = (pao2MmHg != null && pao2MmHg > 0 && fio2Frac != null && fio2Frac > 0)
      ? Math.round(pao2MmHg / fio2Frac)
      : null;

    // S/F Ratio = SpO2 / FiO2_frac — VALID ONLY WHEN SpO2 ≤ 97%
    const sf = (osiValid && fio2Frac != null && fio2Frac > 0)
      ? Math.round(spo2 / fio2Frac)
      : null;

    // Driving Pressure: ΔP = Pplat - PEEP (VILI warning > 15 cmH₂O)
    const drivingPressure = (pplat != null && peep != null && pplat >= peep)
      ? round1(pplat - peep)
      : null;
    const drivingPressureFlag = drivingPressure == null
      ? null
      : (drivingPressure > 15
        ? { tone: 'red', badge: 'CRITICAL — VILI RISK', text: `Driving pressure ${drivingPressure} cmH₂O exceeds 15 cmH₂O lung-protective limit — reduce Vₜ or optimise PEEP.` }
        : { tone: 'neutral', badge: 'NORMAL / PROTECTIVE', text: `Driving pressure ${drivingPressure} cmH₂O is within the ≤ 15 cmH₂O lung-protective target.` });

    // Static Compliance: Cstat = Vt (mL) / ΔP (cmH2O)
    const cstat = (vtMl != null && vtMl > 0 && drivingPressure != null && drivingPressure > 0)
      ? round2(vtMl / drivingPressure)
      : null;
    const cstatPerKg = (cstat != null && wt != null && wt > 0) ? round2(cstat / wt) : null;

    // A-a Gradient: PAO2 = FiO2 × (PB - 47) - (PaCO2 / 0.8); A-a = PAO2 - PaO2
    let pao2Alveolar = null;
    let aaGradient = null;
    if (fio2Frac != null && pao2MmHg != null && paco2MmHg != null) {
      pao2Alveolar = round1(fio2Frac * (pb - 47) - (paco2MmHg / 0.8));
      aaGradient = round1(pao2Alveolar - pao2MmHg);
    }

    // Minute Ventilation (L/min) & mL/kg/min
    const minuteVentLpm = (vtMl != null && rr != null && vtMl > 0 && rr > 0)
      ? round2((vtMl * rr) / 1000)
      : null;
    const minuteVentMlKgMin = (vtMl != null && rr != null && wt != null && wt > 0)
      ? Math.round((vtMl * rr) / wt)
      : null;

    return {
      map: mapVal,
      fio2Frac,
      fio2Pct,
      pao2MmHg,
      pao2Unit,
      spo2,
      pplat,
      peep,
      vtMl,
      paco2MmHg,
      altitude,
      pb,
      oi,
      osi,
      osiValid,
      osiInvalidReason,
      pf,
      sf,
      drivingPressure,
      drivingPressureFlag,
      cstat,
      cstatPerKg,
      pao2Alveolar,
      aaGradient,
      minuteVentLpm,
      minuteVentMlKgMin
    };
  }

  /**
   * 4. PALICC-2 PARDS Severity Classifier (IMV & NIV)
   *    IMV: OI ≥ 4 or OSI ≥ 5 → Mild/Mod (<16 / <12) vs Severe (≥16 / ≥12)
   *    NIV (CPAP/BiPAP ≥ 5 cmH₂O): P/F ≤ 300 or S/F ≤ 250 → Mild/Mod (>100 / >150) vs Severe (≤100 / ≤150)
   */
  function classifyPards(opts) {
    const o = opts || {};
    const mode = o.mode === 'niv' ? 'niv' : 'imv';
    const oi = num(o.oi);
    const osi = num(o.osi);
    const pf = num(o.pf);
    const sf = num(o.sf);
    const peep = num(o.peep);

    if (mode === 'imv') {
      if (oi != null) {
        if (oi >= 16) {
          return {
            mode: 'imv',
            metricUsed: `OI ${oi}`,
            severity: 'Severe PARDS',
            tone: 'red',
            badge: 'CRITICAL — SEVERE PARDS',
            summary: `OI ${oi} (≥ 16) meets PALICC-2 Severe PARDS criteria.`,
            action: 'Strict Vₜ 4–6 mL/kg, Pplat ≤ 28 cmH₂O, ΔP ≤ 15 cmH₂O, titrate PEEP, prone positioning 12–16 h/day, target SpO₂ 88–92%, discuss HFOV / iNO / PICU escalation.'
          };
        }
        if (oi >= 4) {
          return {
            mode: 'imv',
            metricUsed: `OI ${oi}`,
            severity: 'Mild / Moderate PARDS',
            tone: 'amber',
            badge: 'WARNING — MILD/MOD PARDS',
            summary: `OI ${oi} (4 to < 16) meets PALICC-2 Mild/Moderate PARDS criteria.`,
            action: 'Lung-protective Vₜ 4–6 mL/kg, ΔP ≤ 15 cmH₂O, titrate PEEP (8–15 cmH₂O), target SpO₂ 92–97%, conservative fluid balance.'
          };
        }
        return {
          mode: 'imv',
          metricUsed: `OI ${oi}`,
          severity: 'Not PARDS (OI < 4)',
          tone: 'neutral',
          badge: 'NORMAL / BELOW PARDS',
          summary: `OI ${oi} (< 4) is below PALICC-2 IMV PARDS threshold.`,
          action: 'Continue lung-protective ventilation and trend oxygenation.'
        };
      }
      if (osi != null) {
        if (osi >= 12) {
          return {
            mode: 'imv',
            metricUsed: `OSI ${osi}`,
            severity: 'Severe PARDS',
            tone: 'red',
            badge: 'CRITICAL — SEVERE PARDS',
            summary: `OSI ${osi} (≥ 12) meets PALICC-2 Severe PARDS criteria.`,
            action: 'Strict Vₜ 4–6 mL/kg, ΔP ≤ 15 cmH₂O, prone positioning, target SpO₂ 88–92%, escalate to PICU intensivist / consider HFOV.'
          };
        }
        if (osi >= 5) {
          return {
            mode: 'imv',
            metricUsed: `OSI ${osi}`,
            severity: 'Mild / Moderate PARDS',
            tone: 'amber',
            badge: 'WARNING — MILD/MOD PARDS',
            summary: `OSI ${osi} (5 to < 12) meets PALICC-2 Mild/Moderate PARDS criteria.`,
            action: 'Lung-protective Vₜ 4–6 mL/kg, titrate PEEP, target SpO₂ 92–97%, monitor OI trend.'
          };
        }
        return {
          mode: 'imv',
          metricUsed: `OSI ${osi}`,
          severity: 'Not PARDS (OSI < 5)',
          tone: 'neutral',
          badge: 'NORMAL / BELOW PARDS',
          summary: `OSI ${osi} (< 5) is below PALICC-2 IMV PARDS threshold.`,
          action: 'Continue lung-protective ventilation and trend SpO₂/MAP.'
        };
      }
      return {
        mode: 'imv',
        metricUsed: 'None',
        severity: 'Insufficient Data',
        tone: 'neutral',
        badge: 'REQUIRES CONTEXT',
        summary: 'Enter MAP, FiO₂, and PaO₂ (or SpO₂ ≤ 97%) to compute OI/OSI for IMV PALICC-2 classification.',
        action: 'Verify MAP and arterial gas or SpO₂ ≤ 97%.'
      };
    }

    // NIV Mode (requires CPAP/BiPAP ≥ 5 cmH₂O)
    const peepWarning = (peep != null && peep < 5)
      ? ' Note: PALICC-2 NIV-PARDS formally requires full-face NIV or CPAP ≥ 5 cmH₂O.'
      : '';
    if (pf != null) {
      if (pf <= 100) {
        return {
          mode: 'niv',
          metricUsed: `P/F ${pf}`,
          severity: 'Severe NIV-PARDS',
          tone: 'red',
          badge: 'CRITICAL — SEVERE NIV-PARDS',
          summary: `P/F ${pf} (≤ 100) meets PALICC-2 Severe NIV-PARDS criteria.${peepWarning}`,
          action: 'PALICC advises AGAINST delaying intubation with NIV in severe PARDS — prepare for controlled RSI (SA STG Ch. 23.1).'
        };
      }
      if (pf <= 300) {
        return {
          mode: 'niv',
          metricUsed: `P/F ${pf}`,
          severity: 'Mild / Moderate NIV-PARDS',
          tone: 'amber',
          badge: 'WARNING — MILD/MOD NIV-PARDS',
          summary: `P/F ${pf} (101–300) meets PALICC-2 Mild/Moderate NIV-PARDS criteria.${peepWarning}`,
          action: 'Strict 60–90 min NIV reassessment; escalate promptly if HR/RR fail to fall or FiO₂ > 50%.'
        };
      }
      return {
        mode: 'niv',
        metricUsed: `P/F ${pf}`,
        severity: 'Not NIV-PARDS (P/F > 300)',
        tone: 'neutral',
        badge: 'NORMAL / BELOW PARDS',
        summary: `P/F ${pf} (> 300) is above the PALICC-2 NIV-PARDS threshold.`,
        action: 'Continue current non-invasive support and reassess WOB.'
      };
    }
    if (sf != null) {
      if (sf <= 150) {
        return {
          mode: 'niv',
          metricUsed: `S/F ${sf}`,
          severity: 'Severe NIV-PARDS',
          tone: 'red',
          badge: 'CRITICAL — SEVERE NIV-PARDS',
          summary: `S/F ${sf} (≤ 150) meets PALICC-2 Severe NIV-PARDS criteria (Cheema & Rossouw: S/F < 150 at 30 min predicts NIV failure).${peepWarning}`,
          action: 'Do NOT delay intubation in severe PARDS — prepare controlled RSI immediately.'
        };
      }
      if (sf <= 250) {
        return {
          mode: 'niv',
          metricUsed: `S/F ${sf}`,
          severity: 'Mild / Moderate NIV-PARDS',
          tone: 'amber',
          badge: 'WARNING — MILD/MOD NIV-PARDS',
          summary: `S/F ${sf} (151–250) meets PALICC-2 Mild/Moderate NIV-PARDS criteria.${peepWarning}`,
          action: 'Close 60–90 min reassessment; have intubation kit ready.'
        };
      }
      return {
        mode: 'niv',
        metricUsed: `S/F ${sf}`,
        severity: 'Not NIV-PARDS (S/F > 250)',
        tone: 'neutral',
        badge: 'NORMAL / BELOW PARDS',
        summary: `S/F ${sf} (> 250) is above the PALICC-2 NIV-PARDS threshold.`,
        action: 'Continue current NIV and monitor trend.'
      };
    }
    return {
      mode: 'niv',
      metricUsed: 'None',
      severity: 'Insufficient Data',
      tone: 'neutral',
      badge: 'REQUIRES CONTEXT',
      summary: 'Enter FiO₂ and PaO₂ (or SpO₂ ≤ 97%) to classify NIV-PARDS.',
      action: 'Confirm CPAP/NIV ≥ 5 cmH₂O and SpO₂ ≤ 97% (or arterial PaO₂).'
    };
  }

  /**
   * 5. Live Bedside "How To Adjust" Engine (Single Source of Truth)
   */
  function getBedsideAdjustment(opts) {
    const o = opts || {};
    const mode = o.mode || 'conventional'; // niv | conventional | hfov
    const problem = o.problem || 'low_pao2'; // low_pao2 | high_pao2 | high_pco2 | low_pco2 | high_pressure | on_target

    const MATRIX = {
      niv: {
        low_pao2: {
          tone: 'red', badge: 'CRITICAL — ADJUST / ESCALATE',
          dial: 'Bubble CPAP: ↑ FiO₂ in 5–10% steps and ↑ PEEP by 1 cmH₂O (up to 7–8 cmH₂O) after confirming bubbling & prong seal. HFNC: verify target flow (2 L/kg/min first 10 kg) & ↑ FiO₂.',
          why: 'Oxygenation on NIV depends on FiO₂ and functional residual capacity recruitment (PEEP).',
          trap: 'TRAP: Starting or pushing Bubble CPAP to ≥ 8 cmH₂O triples neonatal pneumothorax risk; if FiO₂ > 40–60% on PEEP 7–8 (or S/F < 150 on HFNC), STOP escalating NIV and intubate.',
          source: 'Cheema & Rossouw (2017) & Dr R. Saggers (SA Neonatal)'
        },
        high_pao2: {
          tone: 'amber', badge: 'WARNING — WEAN FiO₂ FIRST',
          dial: '↓ FiO₂ in 5–10% steps down to ≤ 30% BEFORE weaning PEEP (keep PEEP 5 cmH₂O until FiO₂ < 30%).',
          why: 'Prevents hyperoxic lung injury and Retinopathy of Prematurity (ROP) in preterm neonates (target SpO₂ 90–94%).',
          trap: 'TRAP: Dropping PEEP before FiO₂ causes rapid alveolar derecruitment and rebound hypoxia.',
          source: 'Dr R. Saggers (SA Neonatal)'
        },
        high_pco2: {
          tone: 'red', badge: 'CRITICAL — CHECK LEAK & ESCALATE',
          dial: 'Check nasal prong size/mouth leak, suction gently, decompress stomach (OG/NGT). If pH < 7.20–7.25 or rising PaCO₂ (> 60–65 mmHg) or apnoeas → INTUBATE.',
          why: 'Bubble CPAP and HFNC do NOT provide active tidal volume ventilation — they only offload WOB and wash out dead space.',
          trap: 'TRAP: Cranking up HFNC flow beyond formula cap or leaving a tiring child on CPAP with pH < 7.25 leads to hypoxic arrest.',
          source: 'Dr R. Saggers (SA) & Cheema & Rossouw (2017)'
        },
        low_pco2: {
          tone: 'amber', badge: 'WARNING — ASSESS DRIVE',
          dial: 'DO NOT turn off CPAP prematurely; check for pain, fever, sepsis, or metabolic acidosis driving tachypnoea.',
          why: 'Patient controls their own minute ventilation on CPAP/HFNC — low pCO₂ reflects high respiratory drive (often compensation for metabolic acidosis like DKA or shock).',
          trap: 'TRAP: Sedating tachypnoea that is compensating for metabolic acidosis can precipitate fatal respiratory arrest.',
          source: 'Dr D. Demopoulos (SA PICU)'
        },
        high_pressure: {
          tone: 'red', badge: 'CRITICAL — CHECK CIRCUIT & PNEUMOTHORAX',
          dial: 'Check Bubble CPAP water-bottle depth (should be 5–6 cmH₂O), drain water condensate, check flow rate (6–8 L/min), and immediately examine/transilluminate chest for pneumothorax.',
          why: 'Excessive bubbling/flow or kinked expiratory tubing creates unintended high PEEP and barotrauma.',
          trap: 'TRAP: Missing a tension pneumothorax in a neonate on Bubble CPAP.',
          source: 'Cheema & Rossouw (2017)'
        },
        on_target: {
          tone: 'neutral', badge: 'NORMAL / HOLD & REASSESS',
          dial: 'DO NOT change settings abruptly — hold current support, check nasal septum every 4 h, and assess weaning readiness if FiO₂ ≤ 25–30% on PEEP 4–5.',
          why: 'Unnecessary dial changes cause derecruitment or swings in PaO₂/SpO₂.',
          trap: 'Keep OG/NG tube open to air to prevent CPAP belly.',
          source: 'Dr R. Saggers (SA) & Cheema & Rossouw (2017)'
        }
      },
      conventional: {
        low_pao2: {
          tone: 'red', badge: 'CRITICAL — ADJUST OXYGENATION',
          dial: '↑ FiO₂ immediately for safety, then ↑ PEEP by 2–3 cmH₂O (target 8–15 cmH₂O in PARDS; 5–7 cmH₂O in neonates) to raise MAP. Verify ETT position & CXR.',
          why: 'Oxygenation is governed by FiO₂ and Mean Airway Pressure (PEEP + Tᵢ). Recruiting collapsed alveoli allows FiO₂ to be weaned < 60%.',
          trap: 'TRAP: Raising PEEP in a hypovolaemic patient or overdistended lung drops venous return and worsens O₂ delivery. Check PIP/Pplat stays < 28–30 cmH₂O (ΔP ≤ 15).',
          source: 'Dr D. Demopoulos (SA PICU) & Dr R. Saggers (SA Neonatal)'
        },
        high_pao2: {
          tone: 'amber', badge: 'WARNING — WEAN FiO₂ FIRST',
          dial: '↓ FiO₂ by 5–10% steps until FiO₂ ≤ 40–50% (target SpO₂ 90–94% preterm; 92–97% child; >94% & <100% TBI). Only wean PEEP once FiO₂ < 40–50%.',
          why: 'High FiO₂ causes absorption atelectasis, oxidative lung injury, and ROP in preterm neonates.',
          trap: 'TRAP: Leaving FiO₂ at 100% after intubation once SpO₂ is 100%.',
          source: 'Dr R. Saggers (SA) & SA STG Ch. 23.7'
        },
        high_pco2: {
          tone: 'amber', badge: 'WARNING / ADJUST VENTILATION',
          dial: 'NON-OBSTRUCTED lungs: ↑ RR by 2–4 breaths/min OR ↑ PIP/ΔP by 2 cmH₂O (keeping Vₜ 4–6 mL/kg ARDS / 6–8 normal, PIP < 28–30). OBSTRUCTED (Asthma/Bronchiolitis): DO NOT ↑ RR — ↓ RR to lengthen Tₑ (I:E 1:4) and accept permissive hypercapnia (pH ≥ 7.20).',
          why: 'CO₂ clearance = RR × (Vₜ − Vd). In asthma, raising RR shortens expiration, worsens auto-PEEP, and raises CO₂ even further.',
          trap: 'TRAP: Permissive hypercapnia is CONTRAINDICATED in Raised ICP (target PaCO₂ 35–40 mmHg per SA STG 23.7) and PPHN.',
          source: 'Dr D. Demopoulos (SA PICU) & SA STG Ch. 23.7'
        },
        low_pco2: {
          tone: 'amber', badge: 'WARNING — PREVENT HYPOCARBIA',
          dial: '↓ RR by 2–4 breaths/min and/or ↓ PIP/Vₜ by 1–2 cmH₂O (or 0.5–1 mL/kg). Check if patient is over-triggering due to metabolic acidosis or agitation.',
          why: 'Hypocarbia (PaCO₂ < 35 mmHg) causes cerebral vasoconstriction — increases PVL in preterm neonates and cerebral ischaemia in TBI.',
          trap: 'TRAP: Never ignore PaCO₂ < 30 mmHg in a preterm neonate or head-injured child.',
          source: 'Dr R. Saggers (SA Neonatal) & SA STG Ch. 23.7'
        },
        high_pressure: {
          tone: 'red', badge: 'CRITICAL — RUN DOPES NOW',
          dial: 'DISCONNECT ventilator & hand-bag with 100% O₂ immediately! Run DOPES: Displaced ETT, Obstructed ETT (pass suction catheter), Pneumothorax, Equipment failure, Stacked breaths (auto-PEEP).',
          why: 'Sudden high PIP with desaturation is a mechanical or pleural emergency until proven otherwise.',
          trap: 'TRAP: NEVER sedate or paralyse a "fighting" child before ruling out hypoxia, blocked/displaced ETT, pneumothorax, or inadequate settings (Dr Demopoulos).',
          source: 'Dr D. Demopoulos (SA PICU) & Mogane Ch. 13 Table 13.4'
        },
        on_target: {
          tone: 'neutral', badge: 'NORMAL / HOLD & PLAN WEAN',
          dial: 'HOLD current settings — confirm ΔP ≤ 15 cmH₂O, PIP < 28–30 cmH₂O, HOB 30–45°, daily sedation vacation, and screen for SBT/extubation readiness.',
          why: 'Stable lung-protective gas exchange with low support is the signal to start structured weaning.',
          trap: 'Avoid prolonged unnecessary ventilation (increases VAP and subglottic oedema).',
          source: 'Dr D. Demopoulos (SA PICU)'
        }
      },
      hfov: {
        low_pao2: {
          tone: 'red', badge: 'CRITICAL — ↑ MAP / FiO₂ (HFOV)',
          dial: '↑ FiO₂ and/or ↑ MAP by 1–2 cmH₂O (confirm CXR shows < 8 posterior ribs — NOT overdistended). Keep I-time fixed at 33%.',
          why: 'On HFOV, oxygenation is decoupled from ventilation and controlled strictly by MAP (lung recruitment) and FiO₂.',
          trap: 'TRAP: Raising MAP when the lung is already hyperinflated (> 9–10 posterior ribs) compresses pulmonary capillaries, drops cardiac output, and WORSENS hypoxia!',
          source: 'Dr D. Demopoulos (SA PICU) & Dr R. Saggers (SA Neonatal)'
        },
        high_pao2: {
          tone: 'amber', badge: 'WARNING — WEAN FiO₂ THEN MAP',
          dial: '↓ FiO₂ first until ≤ 40–50%, then ↓ MAP in 1–2 cmH₂O steps (check CXR for > 9–10 posterior ribs / flattened diaphragms).',
          why: 'Prevents hyperoxia/ROP and relieves lung overdistension while preserving recruitment.',
          trap: 'TRAP: Dropping MAP too fast causes abrupt alveolar collapse.',
          source: 'Dr D. Demopoulos (SA PICU)'
        },
        high_pco2: {
          tone: 'red', badge: 'CRITICAL — ↑ ΔP OR ↓ Hz (HFOV)',
          dial: '1st: ↑ Amplitude (ΔP) by 2–4 cmH₂O until adequate chest wiggle returns. 2nd: ↓ Frequency (Hz) by 1–2 Hz. Also check ETT patency & cuff leak.',
          why: 'HFOV CO₂ clearance ∝ f × Vₜ². LOWERING Hz gives a longer piston stroke, increasing Vₜ (squared effect) and clearing MORE CO₂ — the exact opposite of conventional ventilation.',
          trap: 'TRAP: Raising Hz when CO₂ is high shrinks Vₜ and makes hypercapnia WORSE!',
          source: 'Dr D. Demopoulos (SA) & Alibrahim et al. (Duke, 2022)'
        },
        low_pco2: {
          tone: 'amber', badge: 'WARNING — ↓ ΔP OR ↑ Hz (HFOV)',
          dial: '1st: ↓ Amplitude (ΔP) by 2–4 cmH₂O. 2nd: ↑ Frequency (Hz) by 1–2 Hz.',
          why: 'Reduces delivered oscillatory tidal volume (Vₜ) to protect cerebral perfusion (especially in preterm neonates).',
          trap: 'TRAP: Check blood gas 20–30 minutes after every HFOV adjustment — CO₂ can drop rapidly.',
          source: 'Dr R. Saggers (SA) & Dr D. Demopoulos (SA)'
        },
        high_pressure: {
          tone: 'red', badge: 'CRITICAL — CHECK CHEST WIGGLE & DOPES',
          dial: 'If chest wiggle suddenly disappears or SpO₂ crashes: disconnect HFOV and hand-bag with 100% O₂, pass suction catheter (blocked ETT), and rule out pneumothorax immediately.',
          why: 'Loss of chest wiggle on HFOV means zero alveolar ventilation (blocked/displaced ETT or tension pneumothorax).',
          trap: 'TRAP: Do NOT just turn up Amplitude when chest wiggle vanishes — check the ETT first!',
          source: 'Dr D. Demopoulos (SA PICU) & Mogane Ch. 13'
        },
        on_target: {
          tone: 'neutral', badge: 'NORMAL / HOLD & MONITOR CXR',
          dial: 'HOLD settings — confirm chest wiggle symmetry, CXR inflation at 8–9 posterior ribs, and plan transition back to conventional ventilation once MAP ≤ 12–14 (child) or ≤ 8–10 (neonate) on FiO₂ ≤ 40%.',
          why: 'HFOV maintains open-lung recruitment with minimal cyclic stretch.',
          trap: 'Always verify ETT depth & suction with closed inline system to avoid derecruitment.',
          source: 'Dr D. Demopoulos (SA PICU)'
        }
      }
    };

    const m = MATRIX[mode] || MATRIX.conventional;
    return Object.assign({ mode, problem }, m[problem] || m.low_pao2);
  }

  /**
   * 6. CXR-to-Ventilator Implication Evaluator (Used by Scanner CXR Output)
   */
  function evaluateCxrForVent(text) {
    const raw = String(text || '');
    const t = raw.toLowerCase();
    const findings = [];

    if (/\b(pneumothorax|tension pneumo|air leak|pneumomediastinum|subcutaneous emphysema|absent lung markings|visceral pleural line)\b/i.test(t)) {
      findings.push({
        id: 'pneumothorax',
        tone: 'red',
        badge: 'CRITICAL — AIR LEAK / PNEUMOTHORAX',
        title: 'Pneumothorax / Air Leak Detected — Immediate DOPES & Decompression',
        action: 'If ventilated & unstable: disconnect and hand-bag with 100% O₂, perform needle decompression + intercostal drain, and immediately lower PIP/PEEP/MAP once decompressed.',
        targetTab: 'adjust',
        targetMode: 'conventional',
        targetProblem: 'high_pressure',
        ctaLabel: 'Open RED DOPES & High-Pressure Crash Strip →'
      });
    }

    if (/\b(ett|endotracheal|tracheal tube).*(right mainstem|mainstem|carina|low|deep|high|malposition|displaced|oesophag|esophag)\b/i.test(t) ||
        /\b(right mainstem intubation|ett tip at carina|ett malposition)\b/i.test(t)) {
      findings.push({
        id: 'ett_malposition',
        tone: 'red',
        badge: 'CRITICAL — ETT MALPOSITION',
        title: 'Endotracheal Tube Malposition Detected',
        action: 'Reposition ETT immediately (target mid-trachea, T2–T3 / ~1–2 cm above carina; verify depth = Wt+6 cm neonate or Age/2+12 cm child) and re-check bilateral air entry & ETCO₂.',
        targetTab: 'adjust',
        targetMode: 'conventional',
        targetProblem: 'high_pressure',
        ctaLabel: 'Open DOPES & Airway Depth Check →'
      });
    }

    if (/\b(hyperinflat|overdisten|over-disten|flattened diaphragm|flat hemidiaphragm|> ?9 posterior|> ?10 posterior|10 posterior ribs|11 posterior ribs|air trapping)\b/i.test(t)) {
      findings.push({
        id: 'hyperinflation',
        tone: 'amber',
        badge: 'WARNING — HYPERINFLATION / OVERDISTENSION',
        title: 'Hyperinflation (>9–10 Posterior Ribs / Flattened Diaphragms)',
        action: 'On HFOV: ↓ MAP by 1–2 cmH₂O (target 8–9 posterior ribs) to prevent reduced cardiac output. On Conventional/Asthma: ↓ RR and lengthen expiratory time (I:E 1:3–1:4) to eliminate auto-PEEP; keep PEEP 3–5 cmH₂O.',
        targetTab: 'adjust',
        targetMode: 'conventional',
        targetProblem: 'high_pco2',
        ctaLabel: 'Open Hyperinflation / Auto-PEEP Adjuster →'
      });
    }

    if (/\b(under-?inflat|hypoinflat|atelectasis|collapse|low lung volume|< ?7 posterior|6 posterior ribs|5 posterior ribs|white-?out|ground[- ]glass|air bronchogram)\b/i.test(t)) {
      findings.push({
        id: 'underinflation',
        tone: 'amber',
        badge: 'WARNING — UNDER-INFLATION / ATELECTASIS',
        title: 'Under-Inflation (<7 Posterior Ribs) / Atelectasis / RDS Pattern',
        action: 'Recruit alveoli: on Conventional ↑ PEEP in 2–3 cmH₂O steps (or Bubble CPAP 5–6 cmH₂O in neonates); on HFOV ↑ MAP by 1–2 cmH₂O targeting 8–9 posterior ribs. Consider surfactant in preterm RDS.',
        targetTab: 'initial',
        targetMode: 'conventional',
        targetProblem: 'low_pao2',
        ctaLabel: 'Open SA Lung-Protective Recruitment Settings →'
      });
    }

    if (/\b(bilateral infiltrate|bilateral alveolar|diffuse bilateral|pards|ards|pulmonary oedema|pulmonary edema|bat-?wing|patchy bilateral|consolidation)\b/i.test(t)) {
      findings.push({
        id: 'pards_infiltrates',
        tone: 'amber',
        badge: 'WARNING — PARENCHYMAL / PARDS RISK',
        title: 'Parenchymal Infiltrates / Possible PARDS Pattern',
        action: 'Calculate OI/OSI (IMV) or P/F & S/F (NIV) against PALICC-2 PARDS thresholds; enforce strict lung-protective Vₜ 4–6 mL/kg, Pplat ≤ 28 cmH₂O, and Driving Pressure ΔP ≤ 15 cmH₂O.',
        targetTab: 'calc',
        targetMode: 'imv',
        targetProblem: 'low_pao2',
        ctaLabel: 'Open PALICC-2 PARDS & OI/OSI Engine →'
      });
    }

    return findings;
  }

  /* ------------------------------------------------------------------------
     BRIDGE PAYLOAD INGESTION
     ------------------------------------------------------------------------ */
  function applyBridgePayload(payload) {
    if (!payload || typeof payload !== 'object') return;
    if (payload.targetTab) state.activeTab = payload.targetTab;
    if (payload.weightKg != null && payload.weightKg !== '') {
      state.initWeightKg = String(payload.weightKg);
      state.hfncWeightKg = String(payload.weightKg);
      state.calcWeightKg = String(payload.weightKg);
    }
    if (payload.fio2 != null && payload.fio2 !== '') state.calcFio2 = String(payload.fio2);
    if (payload.pao2 != null && payload.pao2 !== '') state.calcPao2 = String(payload.pao2);
    if (payload.pao2Unit) state.calcPao2Unit = payload.pao2Unit === 'kPa' ? 'kPa' : 'mmHg';
    if (payload.paco2 != null && payload.paco2 !== '') state.calcPaco2 = String(payload.paco2);
    if (payload.spo2 != null && payload.spo2 !== '') state.calcSpo2 = String(payload.spo2);
    if (payload.map != null && payload.map !== '') state.calcMap = String(payload.map);
    if (payload.peep != null && payload.peep !== '') state.calcPeep = String(payload.peep);
    if (payload.altitude) state.calcAltitude = payload.altitude === 'sea_level' ? 'sea_level' : 'highveld';
    if (payload.calcMode) state.calcMode = payload.calcMode === 'niv' ? 'niv' : 'imv';
    if (payload.adjMode) state.adjMode = payload.adjMode;
    if (payload.adjProblem) state.adjProblem = payload.adjProblem;
    state.bridgeNote = payload.note || 'Pre-filled from Scanner (session-only, POPIA-safe — auto-clears on tab close).';
  }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  /* ------------------------------------------------------------------------
     6-TAB MOBILE-FIRST UI RENDERERS
     ------------------------------------------------------------------------ */

  function renderTab1Understand(data) {
    const t1 = data.tab1;
    return `
      <div class="space-y-5">
        <!-- Core Pulmonary Mechanics -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          ${t1.mechanicsCards.map((c) => `
            <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between space-y-2.5">
              <div class="space-y-2">
                <div class="flex items-start justify-between gap-2">
                  <h3 class="text-sm font-extrabold text-slate-900">${esc(c.title)}</h3>
                  ${badgeHtml(c.tone, c.badge)}
                </div>
                <p class="text-xs text-slate-700 leading-relaxed">${esc(c.summary)}</p>
                <ul class="list-disc pl-4 space-y-1 text-xs text-slate-600">
                  ${c.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
                </ul>
              </div>
              <div class="pt-2 border-t border-slate-100 text-[11px] text-slate-500 font-medium">Source: ${esc(c.source)}</div>
            </div>
          `).join('')}
        </div>

        <!-- The Golden Rule: Oxygenation vs Ventilation -->
        <div class="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-base font-extrabold tracking-tight">The Golden Rule of Ventilation: Two Separate Jobs</h3>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-500/20 text-teal-200 border border-teal-400/30">SA PICU &amp; NICU Core</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="rounded-xl bg-sky-950/70 border border-sky-500/30 p-3.5 space-y-2">
              <div class="text-xs font-extrabold text-sky-300 uppercase tracking-wide">${esc(t1.goldenRule.oxygenation.title)}</div>
              <div class="flex flex-wrap gap-1.5">
                ${t1.goldenRule.oxygenation.controls.map((k) => `<span class="px-2 py-0.5 rounded-lg bg-sky-500/20 text-sky-100 text-xs font-bold">${esc(k)}</span>`).join('')}
              </div>
              <p class="text-xs text-slate-200 leading-relaxed">${esc(t1.goldenRule.oxygenation.principle)}</p>
              <div class="text-[11px] text-sky-300/80">Source: ${esc(t1.goldenRule.oxygenation.source)}</div>
            </div>
            <div class="rounded-xl bg-emerald-950/70 border border-emerald-500/30 p-3.5 space-y-2">
              <div class="text-xs font-extrabold text-emerald-300 uppercase tracking-wide">${esc(t1.goldenRule.ventilation.title)}</div>
              <div class="flex flex-wrap gap-1.5">
                ${t1.goldenRule.ventilation.controls.map((k) => `<span class="px-2 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-100 text-xs font-bold">${esc(k)}</span>`).join('')}
              </div>
              <p class="text-xs text-slate-200 leading-relaxed">${esc(t1.goldenRule.ventilation.principle)}</p>
              <div class="text-[11px] text-emerald-300/80">Source: ${esc(t1.goldenRule.ventilation.source)}</div>
            </div>
          </div>
        </div>

        <!-- Breath Phases -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-extrabold text-slate-900">Anatomy of a Single Breath (Trigger → Limit → Cycle → Baseline)</h3>
            <span class="text-[11px] text-slate-500">Alibrahim et al. (Duke, 2022) — Mechanics</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            ${t1.breathPhases.map((p) => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div class="text-xs font-extrabold text-teal-800">${esc(p.phase)}</div>
                <p class="text-xs text-slate-700 leading-relaxed">${esc(p.meaning)}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Modes Demystified (SA Ventilator Mapping) -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-extrabold text-slate-900">Modes Demystified &amp; SA Ward Ventilator Names (Servo-i/u • Dräger • SLE)</h3>
            ${badgeHtml('neutral', 'NORMAL / EXPLANATORY')}
          </div>
          <div class="space-y-2.5">
            ${t1.modesTable.map((m) => `
              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-extrabold text-slate-900">${esc(m.mode)}</span>
                  <span class="text-[11px] font-semibold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-lg">${esc(m.saMachines)}</span>
                </div>
                <p class="text-xs text-slate-700"><strong>How it works:</strong> ${esc(m.howItWorks)}</p>
                <p class="text-xs text-slate-600"><strong>Clinical trade-offs:</strong> ${esc(m.prosCons)}</p>
                <div class="text-[11px] text-slate-500">Source: ${esc(m.source)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Waveforms, Loops & Asynchrony Decoder -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-extrabold text-slate-900">Bedside Waveforms, Loops &amp; Patient–Ventilator Asynchrony Decoder</h3>
            ${badgeHtml('amber', 'WARNING / RECOGNIZE EARLY')}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${t1.waveformsDecoder.map((w) => `
              <div class="p-3.5 rounded-xl border ${w.tone === 'red' ? 'bg-rose-50/70 border-rose-200' : 'bg-amber-50/60 border-amber-200'} space-y-1.5">
                <div class="flex items-start justify-between gap-2">
                  <span class="text-xs font-extrabold text-slate-900">${esc(w.finding)}</span>
                  ${badgeHtml(w.tone, w.tone === 'red' ? 'CRITICAL' : 'WARNING / ADJUST')}
                </div>
                <p class="text-xs text-slate-700"><strong>Screen clue:</strong> ${esc(w.visualClue)}</p>
                <p class="text-xs text-slate-700"><strong>Meaning:</strong> ${esc(w.clinicalMeaning)}</p>
                <p class="text-xs font-semibold text-slate-900"><strong>Bedside action:</strong> ${esc(w.action)}</p>
                <div class="text-[11px] text-slate-500">Source: ${esc(w.source)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- VILI, Permissive Hypercapnia & Transparent SA vs US Note -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          ${t1.viliCards.map((v, idx) => `
            <div class="bg-white rounded-2xl border ${idx === 1 ? 'border-rose-200' : 'border-slate-200'} p-4 shadow-sm space-y-2">
              <h3 class="text-sm font-extrabold text-slate-900">${esc(v.title)}</h3>
              <ul class="list-disc pl-4 space-y-1.5 text-xs text-slate-700 leading-relaxed">
                ${v.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}
              </ul>
              <div class="pt-2 border-t border-slate-100 text-[11px] text-slate-500">Source: ${esc(v.source)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderTab2Initial(data) {
    const t2 = data.tab2;
    const res = calcInitialSettings({
      ageGroup: state.initAgeGroup,
      weightKg: state.initWeightKg,
      pathology: state.initPathology
    });

    return `
      <div class="space-y-5">
        <!-- Input Panel -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">SA Initial Ventilator Settings Generator</h3>
              <p class="text-xs text-slate-500">Deterministic South African starting parameters — zero NaN, capped to lung-protective limits.</p>
            </div>
            ${badgeHtml('neutral', 'SA PRIMARY PROTOCOL')}
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Age Group</label>
              <select onchange="VENTILATOR_MODULE.setInitAgeGroup(this.value)" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900">
                ${t2.ageGroups.map((a) => `<option value="${esc(a.id)}" ${state.initAgeGroup === a.id ? 'selected' : ''}>${esc(a.label)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Weight (kg)</label>
              <input type="text" inputmode="decimal" value="${esc(state.initWeightKg)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="VENTILATOR_MODULE.setInitWeight(this.value)" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-mono font-bold text-slate-900" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Primary Lung Pathology</label>
              <select onchange="VENTILATOR_MODULE.setInitPathology(this.value)" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900">
                ${t2.pathologies.map((p) => `<option value="${esc(p.id)}" ${state.initPathology === p.id ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>

        <!-- Deterministic Settings Output Card -->
        ${!res.valid ? (window.HUB_CALC && window.HUB_CALC.renderInlineWeightUnlock ? window.HUB_CALC.renderInlineWeightUnlock({
            id: 'ventUnlock',
            title: 'Enter Patient Weight to Unlock Ventilator Settings',
            error: res.error,
            value: state.weightKg,
            onSubmit: "VENTILATOR_MODULE.setWeight(this.value)"
          }) : `<div class="p-4 rounded-2xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">${esc(res.error)}</div>`) : `
        <div class="bg-white rounded-2xl border-2 ${res.co2Tone === 'red' ? 'border-rose-300' : res.co2Tone === 'amber' ? 'border-amber-300' : 'border-teal-300'} p-4 sm:p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
            <div>
              <div class="text-xs font-bold text-teal-700 uppercase">${esc(res.ageLabel)} • ${esc(res.weightKg)} kg</div>
              <h4 class="text-base font-extrabold text-slate-900">${esc(res.mode)}</h4>
            </div>
            ${badgeHtml(res.co2Tone, res.co2Badge)}
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div class="p-3 rounded-xl bg-teal-50 border border-teal-200">
              <div class="text-[11px] font-bold text-teal-800 uppercase">Target Vₜ</div>
              <div class="text-base font-extrabold text-slate-900">${esc(res.vtMlRange)}</div>
              <div class="text-[11px] text-slate-600">${esc(res.vtPerKg)}</div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[11px] font-bold text-slate-600 uppercase">Starting PIP</div>
              <div class="text-sm font-extrabold text-slate-900">${esc(res.pipStart)}</div>
              <div class="text-[11px] text-slate-600">${esc(res.pipCap)}</div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[11px] font-bold text-slate-600 uppercase">PEEP</div>
              <div class="text-sm font-extrabold text-slate-900">${esc(res.peep)}</div>
              <div class="text-[11px] text-slate-600">Titrate to recruitment</div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[11px] font-bold text-slate-600 uppercase">Rate (RR) &amp; Tᵢ</div>
              <div class="text-sm font-extrabold text-slate-900">${esc(res.rr)}</div>
              <div class="text-[11px] text-slate-600">Tᵢ ${esc(res.ti)} • I:E ${esc(res.ieTarget)}</div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3 rounded-xl bg-sky-50 border border-sky-200 space-y-1">
              <div class="text-xs font-extrabold text-sky-900">FiO₂ &amp; SpO₂ Target</div>
              <p class="text-xs text-slate-700"><strong>SpO₂ Target:</strong> ${esc(res.spo2Target)}</p>
              <p class="text-xs text-slate-600">${esc(res.fio2Start)}</p>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div class="text-xs font-extrabold text-slate-900">Airway Sizing (Mogane Ch. 13)</div>
              <p class="text-xs text-slate-700"><strong>ETT:</strong> ${esc(res.ettEst)}</p>
              <p class="text-xs text-slate-600"><strong>Oral Depth:</strong> ${esc(res.depthEst)} • Cuff &lt; 20 cmH₂O</p>
            </div>
          </div>

          <div class="p-3.5 rounded-xl ${res.co2Tone === 'red' ? 'bg-rose-50 border border-rose-200 text-rose-950' : res.co2Tone === 'amber' ? 'bg-amber-50 border border-amber-200 text-amber-950' : 'bg-slate-50 border border-slate-200 text-slate-800'} text-xs font-semibold">
            <strong>PaCO₂ / Permissive Hypercapnia Rule:</strong> ${esc(res.co2Rule)}
          </div>

          ${res.warnings.length ? `
            <ul class="list-disc pl-5 space-y-1 text-xs text-slate-700">
              ${res.warnings.map((w) => `<li>${esc(w)}</li>`).join('')}
            </ul>
          ` : ''}

          ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox([
            `Patient: ${res.ageLabel} • Weight: ${res.weightKg} kg • Mode: ${res.mode}`,
            `Tidal Volume (Vₜ): ${res.vtPerKg} × ${res.weightKg} kg = ${res.vtMlRange}`,
            `Pressures: Starting PIP ${res.pipStart} (${res.pipCap}) • PEEP ${res.peep}`,
            `Rate & Timing: RR ${res.rr} • Tᵢ ${res.ti} • Target I:E ${res.ieTarget}`,
            `Airway (Mogane Ch. 13): ETT ${res.ettEst} • Oral Depth ${res.depthEst}`
          ], ['Keep driving pressure ΔP ≤ 15 cmH₂O', 'Cuff pressure < 20 cmH₂O', 'HUB_CALC 0.4–130 kg']) : ''}
          ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA STG/EML Jul 2026 (Ch. 23) • Mogane Ch. 13 • PALICC-2 • Bara PICU') : `<div class="text-[11px] text-slate-500">Source: ${esc(res.source)}</div>`}
        </div>

        `}

        <!-- RSI & Sedation Quick Reference + 1-Click Dosing Calculator Link -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm font-extrabold text-slate-900">SA STG Ch. 23.1 &amp; 23.2 — RSI &amp; Analgosedation Infusions</h3>
              <p class="text-xs text-slate-500">Cricoid pressure NOT recommended; waveform ETCO₂ strongly recommended.</p>
            </div>
            <button type="button" onclick="HUB.navigate('dosing-calculator')" class="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-sm transition">
              Open Exact Weight Dosing Calculator (210 Drugs) →
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${t2.rsiAndSedation.map((d) => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-0.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-extrabold text-slate-900">${esc(d.drug)}</span>
                  <span class="text-xs font-mono font-extrabold text-emerald-800">${esc(d.dose)}</span>
                </div>
                <p class="text-[11px] text-slate-600">${esc(d.notes)}</p>
                <div class="text-[10px] text-slate-400">${esc(d.source)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderTab3Niv(data) {
    const cpap = data.tab3.bubbleCpap;
    const hfnc = data.tab3.hfnc;
    const hfncCalc = calcHfncFlow(state.hfncWeightKg);

    return `
      <div class="space-y-5">
        <!-- Paediatric HFNC Deterministic Calculator -->
        <div class="bg-white rounded-2xl border border-teal-200 p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">SA Paediatric HFNC Flow Calculator</h3>
              <p class="text-xs text-slate-500">${esc(hfnc.formulaText)}</p>
            </div>
            ${badgeHtml('neutral', 'SA PICU STANDARD')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Child Weight (kg)</label>
              <input type="text" inputmode="decimal" step="0.1" min="1" max="120" value="${esc(state.hfncWeightKg)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="VENTILATOR_MODULE.setHfncWeight(this.value)" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-mono font-bold text-slate-900" />
            </div>
            <div class="sm:col-span-2 p-3.5 rounded-xl bg-teal-50 border border-teal-200">
              ${hfncCalc.valid ? `
                <div class="flex flex-wrap items-baseline justify-between gap-2">
                  <span class="text-xs font-bold text-teal-800 uppercase">Target HFNC Flow (${esc(hfncCalc.weightKg)} kg)</span>
                  <span class="text-xl font-extrabold text-teal-950 font-mono">${esc(hfncCalc.flowLpm)} L/min${hfncCalc.capped ? ' (capped)' : ''}</span>
                </div>
                <p class="text-xs text-slate-700 mt-1"><strong>Temp:</strong> ${esc(hfncCalc.tempTarget)} • <strong>Interface:</strong> ${esc(hfncCalc.cannulaNote)}</p>
              ` : `<p class="text-xs font-semibold text-rose-700">${esc(hfncCalc.error)}</p>`}
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div class="text-xs font-extrabold text-slate-900">How HFNC Works (Dysart Mechanisms)</div>
              <ul class="list-disc pl-4 space-y-1 text-xs text-slate-700">
                ${hfnc.mechanisms.map((m) => `<li>${esc(m)}</li>`).join('')}
              </ul>
            </div>
            <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-extrabold text-amber-950">Mandatory 60–90 Min Responder Check</span>
                ${badgeHtml('amber', 'WARNING / REASSESS')}
              </div>
              <ul class="list-disc pl-4 space-y-1 text-xs text-amber-950">
                ${hfnc.responderCheck.map((r) => `<li>${esc(r)}</li>`).join('')}
              </ul>
            </div>
          </div>
          <div class="text-[11px] text-slate-500">Source: ${esc(hfnc.source)}</div>
        </div>

        <!-- SA Neonatal Bubble CPAP Protocol -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">SA Neonatal Bubble CPAP Protocol</h3>
              <p class="text-xs text-slate-500">Submersion depth = cmH₂O PEEP • Gentle continuous bubbling = intact seal.</p>
            </div>
            ${badgeHtml('neutral', 'SA NEONATAL PRIMARY')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            ${cpap.setup.map((s) => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div class="text-[11px] font-bold text-slate-500 uppercase">${esc(s.label)}</div>
                <div class="text-xs font-extrabold text-slate-900">${esc(s.value)}</div>
                <p class="text-[11px] text-slate-600">${esc(s.note)}</p>
              </div>
            `).join('')}
          </div>

          <div class="space-y-2">
            <h4 class="text-xs font-extrabold text-slate-900 uppercase tracking-wide">Bedside Bubble CPAP Troubleshooting</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              ${cpap.troubleshooting.map((tr) => `
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div class="text-xs font-extrabold text-rose-800">${esc(tr.issue)}</div>
                  <p class="text-xs text-slate-600"><strong>Cause:</strong> ${esc(tr.cause)}</p>
                  <p class="text-xs text-slate-800 font-semibold"><strong>Fix:</strong> ${esc(tr.fix)}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-extrabold text-rose-900">CPAP Failure / Intubation Triggers</span>
                ${badgeHtml('red', 'CRITICAL — INTUBATE')}
              </div>
              <ul class="list-disc pl-4 space-y-1 text-xs text-rose-950">
                ${cpap.failureCriteria.map((f) => `<li>${esc(f)}</li>`).join('')}
              </ul>
            </div>
            <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-extrabold text-emerald-900">Bubble CPAP Weaning Criteria</span>
                ${badgeHtml('neutral', 'NORMAL / WEAN')}
              </div>
              <ul class="list-disc pl-4 space-y-1 text-xs text-emerald-950">
                ${cpap.weaningCriteria.map((w) => `<li>${esc(w)}</li>`).join('')}
              </ul>
            </div>
          </div>
          <div class="text-[11px] text-slate-500">Source: ${esc(cpap.source)}</div>
        </div>

        <!-- Delivery-Room Neonatal Ventilation (SA RCSA / SAPA Manual) -->
        ${(() => {
          const dr = window.HUB_NEONATAL_RESUS && window.HUB_NEONATAL_RESUS.deliveryRoomVentilation;
          const spo2 = (window.HUB_NEONATAL_RESUS && window.HUB_NEONATAL_RESUS.preductalSpo2) || [];
          const ett = (window.HUB_NEONATAL_RESUS && window.HUB_NEONATAL_RESUS.ettTable) || [];
          if (!dr) return '';
          return `
            <div class="bg-white rounded-2xl border border-teal-200 p-4 sm:p-5 shadow-sm space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 class="text-base font-extrabold text-slate-900">${esc(dr.title)}</h3>
                  <p class="text-xs text-slate-500">T-Piece (Neopuff PIP 20–25 / PEEP 5) vs Self-Inflating Bag, Pre-ductal SpO₂, 4 Fs, Rule of 5 Suction, Rule of Three CPR &amp; DOPES</p>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-[11px] font-bold">${esc(dr.badge || 'SA NEONATAL RESUS')}</span>
              </div>

              ${spo2.length ? `
                <div>
                  <div class="text-[11px] font-extrabold text-slate-700 uppercase tracking-wide mb-1.5">Pre-Ductal SpO₂ Targets (Right Hand / Ear)</div>
                  <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-xs">
                    ${spo2.map(s => `
                      <div class="p-2 rounded-xl bg-teal-50 border border-teal-200 text-center">
                        <div class="text-[11px] font-bold text-teal-800">${esc(s.time)}</div>
                        <div class="font-extrabold text-teal-950">${esc(s.target)}</div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                ${(dr.cards || []).map(c => `
                  <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div class="font-extrabold text-slate-900">${esc(c.title)}</div>
                    <ul class="list-disc pl-4 space-y-1 text-slate-700">
                      ${(c.bullets || []).map(b => `<li>${esc(b)}</li>`).join('')}
                    </ul>
                  </div>
                `).join('')}
              </div>

              ${ett.length ? `
                <div class="overflow-x-auto">
                  <div class="text-[11px] font-extrabold text-slate-700 uppercase tracking-wide mb-1.5">Neonatal ETT Size &amp; Oral Lip Depth (Weight kg + 6 cm)</div>
                  <table class="w-full text-xs border border-slate-200 rounded-xl overflow-hidden">
                    <thead class="bg-slate-100 text-slate-700">
                      <tr><th class="px-3 py-1.5 text-left font-bold">Birth Weight</th><th class="px-3 py-1.5 text-left font-bold">ETT Size (Uncuffed)</th><th class="px-3 py-1.5 text-left font-bold">Lip Depth</th></tr>
                    </thead>
                    <tbody class="divide-y divide-slate-200 bg-white">
                      ${ett.map(row => `<tr><td class="px-3 py-1.5 font-semibold text-slate-800">${esc(row.wt)}</td><td class="px-3 py-1.5 font-extrabold text-teal-800">${esc(row.size)}</td><td class="px-3 py-1.5 font-semibold text-slate-700">${esc(row.depth)}</td></tr>`).join('')}
                    </tbody>
                  </table>
                </div>
              ` : ''}

              <div class="text-[11px] text-slate-500">Source: ${esc(dr.source)}</div>
            </div>
          `;
        })()}
      </div>
    `;
  }

  function renderTab4Hfov(data) {
    const t4 = data.tab4;
    return `
      <div class="space-y-5">
        <!-- Escalation Triggers -->
        <div class="bg-rose-50 rounded-2xl border border-rose-200 p-4 shadow-sm space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-extrabold text-rose-950">When to Escalate to HFOV (Oscillator)</h3>
            ${badgeHtml('red', 'CRITICAL — RESCUE MODE')}
          </div>
          <ul class="list-disc pl-5 space-y-1 text-xs text-rose-950">
            ${t4.triggers.map((tr) => `<li>${esc(tr)}</li>`).join('')}
          </ul>
        </div>

        <!-- Decoupled Control Grid (PROMINENT) -->
        <div class="bg-white rounded-2xl border-2 border-slate-300 p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">HFOV Decoupled Control Grid (Why ↓ Hz Clears MORE CO₂)</h3>
              <p class="text-xs text-slate-500">Oxygenation (MAP + FiO₂) and Ventilation (ΔP + Hz) are completely separated on HFOV.</p>
            </div>
            ${badgeHtml('amber', 'WARNING — OPPOSITE HZ RULE')}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${t4.decoupledGrid.map((g) => `
              <div class="p-3.5 rounded-xl border ${g.tone === 'red' ? 'bg-rose-50/70 border-rose-200' : 'bg-amber-50/70 border-amber-200'} space-y-1.5">
                <div class="flex items-start justify-between gap-2">
                  <span class="text-xs font-extrabold text-slate-900">${esc(g.goal)}</span>
                  ${badgeHtml(g.tone, g.tone === 'red' ? 'CRITICAL' : 'WARNING / ADJUST')}
                </div>
                <div class="text-xs font-extrabold text-teal-900 bg-white/80 rounded-lg px-2.5 py-1.5 border border-slate-200">${esc(g.primaryDial)}</div>
                <p class="text-xs text-slate-700 leading-relaxed">${esc(g.why)}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Initial HFOV Setup Parameters -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <h3 class="text-sm font-extrabold text-slate-900">SA HFOV Initial Setup &amp; Bedside Targets</h3>
          <div class="space-y-2">
            ${t4.initialSetup.map((row) => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-extrabold text-slate-900">${esc(row.param)}</span>
                  <span class="text-xs font-bold text-teal-800">${esc(row.setting)}</span>
                </div>
                <p class="text-xs text-slate-600">${esc(row.detail)}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Gas Exchange Physics -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
          <h3 class="text-sm font-extrabold text-slate-900">How HFOV Moves Gas When Vₜ &lt; Anatomical Dead Space</h3>
          <ul class="list-disc pl-5 space-y-1 text-xs text-slate-700">
            ${t4.mechanisms.map((m) => `<li>${esc(m)}</li>`).join('')}
          </ul>
          <div class="text-[11px] text-slate-500 pt-1">Source: ${esc(t4.source)}</div>
        </div>
      </div>
    `;
  }

  function renderTab5Adjust(data) {
    const t5 = data.tab5;
    const adj = getBedsideAdjustment({ mode: state.adjMode, problem: state.adjProblem });
    const modes = [
      { id: 'niv', label: 'Bubble CPAP / HFNC' },
      { id: 'conventional', label: 'Conventional Ventilator' },
      { id: 'hfov', label: 'Oscillator (HFOV)' }
    ];
    const problems = [
      { id: 'low_pao2', label: 'Low PaO₂ / SpO₂' },
      { id: 'high_pao2', label: 'High PaO₂ / SpO₂' },
      { id: 'high_pco2', label: 'High pCO₂ / Acidosis' },
      { id: 'low_pco2', label: 'Low pCO₂ (Hypocarbia)' },
      { id: 'high_pressure', label: 'High Pressure / Sudden Desat' },
      { id: 'on_target', label: 'On Target / Ready to Wean' }
    ];
    const totalChecks = t5.extubationChecklist.length;
    const doneChecks = t5.extubationChecklist.filter((c) => state.extChecks[c.id]).length;

    return `
      <div class="space-y-5">
        <!-- RED DOPES Emergency Crash Strip -->
        <div class="bg-rose-950 text-white rounded-2xl p-4 sm:p-5 shadow-md border-2 border-rose-500 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-base font-extrabold tracking-tight text-rose-100">EMERGENCY CRASH STRIP — DOPES</h3>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-rose-500 text-white">CRITICAL — DISCONNECT &amp; HAND-BAG 100% O₂</span>
          </div>
          <p class="text-xs font-semibold text-rose-100 bg-rose-900/80 border border-rose-500/40 rounded-xl p-3">${esc(t5.dopesGoldenRule)}</p>
          <div class="grid grid-cols-1 sm:grid-cols-5 gap-2">
            ${t5.dopes.map((d) => `
              <div class="p-2.5 rounded-xl bg-rose-900/70 border border-rose-500/30 space-y-1">
                <div class="text-xs font-extrabold text-rose-200"><span class="inline-block w-5 h-5 text-center rounded bg-rose-500 text-white mr-1">${esc(d.letter)}</span>${esc(d.title)}</div>
                <p class="text-[11px] text-rose-100/90 leading-snug">${esc(d.check)}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 2-Step Live Bedside Adjuster -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
          <div>
            <h3 class="text-base font-extrabold text-slate-900">Live 2-Step "How To Adjust" Bedside Engine</h3>
            <p class="text-xs text-slate-500">Pick current support mode + blood gas / bedside problem for exact SA dial moves, physiology WHY, and clinical traps.</p>
          </div>

          <div class="space-y-2.5">
            <div>
              <div class="text-[11px] font-bold text-slate-500 uppercase mb-1.5">Step 1: Current Respiratory Support</div>
              <div class="flex flex-wrap gap-2">
                ${modes.map((m) => `
                  <button type="button" onclick="VENTILATOR_MODULE.setAdjMode('${m.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${state.adjMode === m.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}">${esc(m.label)}</button>
                `).join('')}
              </div>
            </div>
            <div>
              <div class="text-[11px] font-bold text-slate-500 uppercase mb-1.5">Step 2: Bedside / Blood Gas Problem</div>
              <div class="flex flex-wrap gap-2">
                ${problems.map((p) => `
                  <button type="button" onclick="VENTILATOR_MODULE.setAdjProblem('${p.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${state.adjProblem === p.id ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300 hover:bg-teal-50'}">${esc(p.label)}</button>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="p-4 rounded-2xl border-2 ${adj.tone === 'red' ? 'bg-rose-50 border-rose-300' : adj.tone === 'amber' ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-300'} space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-extrabold text-slate-900 uppercase">Recommended Bedside Action</span>
              ${badgeHtml(adj.tone, adj.badge)}
            </div>
            <p class="text-sm font-extrabold text-slate-900 leading-snug">${esc(adj.dial)}</p>
            <p class="text-xs text-slate-700"><strong>WHY (Physiology):</strong> ${esc(adj.why)}</p>
            <p class="text-xs font-semibold text-rose-900 bg-white/80 rounded-xl p-2.5 border border-rose-200">${esc(adj.trap)}</p>
            <div class="text-[11px] text-slate-500">Source: ${esc(adj.source)}</div>
          </div>
        </div>

        <!-- Interactive SA PICU Weaning & Extubation Readiness Checklist -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm font-extrabold text-slate-900">SA PICU &amp; Neonatal Extubation Readiness Checklist</h3>
              <p class="text-xs text-slate-500">Tick all 6 criteria before planned extubation (Dr D. Demopoulos &amp; Dr R. Saggers).</p>
            </div>
            ${badgeHtml(doneChecks === totalChecks ? 'neutral' : 'amber', `${doneChecks}/${totalChecks} CRITERIA MET`)}
          </div>
          <div class="space-y-2">
            ${t5.extubationChecklist.map((c) => `
              <label class="flex items-start gap-2.5 p-2.5 rounded-xl border ${state.extChecks[c.id] ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-200'} cursor-pointer">
                <input type="checkbox" ${state.extChecks[c.id] ? 'checked' : ''} onchange="VENTILATOR_MODULE.toggleExtCheck('${c.id}')" class="mt-0.5 rounded border-slate-300 text-teal-700" />
                <span class="text-xs text-slate-800">${esc(c.label)}</span>
              </label>
            `).join('')}
          </div>

          <div class="pt-2 border-t border-slate-100 space-y-2">
            <div class="text-xs font-extrabold text-slate-900 uppercase">Post-Extubation Stridor / Airway Oedema (SA STG Ch. 23.10)</div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              ${t5.postExtubationDrugs.map((d) => `
                <div class="p-3 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
                  <div class="text-xs font-extrabold text-slate-900">${esc(d.drug)}</div>
                  <div class="text-xs font-mono font-extrabold text-amber-950">${esc(d.dose)}</div>
                  <p class="text-[11px] text-slate-700">${esc(d.notes)}</p>
                  <div class="text-[10px] text-slate-500">${esc(d.source)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderTab6Calc(data) {
    const t6 = data.tab6;
    const m = calcVentMetrics({
      map: state.calcMap,
      fio2: state.calcFio2,
      pao2: state.calcPao2,
      pao2Unit: state.calcPao2Unit,
      spo2: state.calcSpo2,
      pplat: state.calcPplat,
      peep: state.calcPeep,
      vtMl: state.calcVtMl,
      paco2: state.calcPaco2,
      rr: state.calcRr,
      weightKg: state.calcWeightKg,
      altitude: state.calcAltitude
    });
    const pards = classifyPards({
      mode: state.calcMode,
      oi: m.oi,
      osi: m.osi,
      pf: m.pf,
      sf: m.sf,
      peep: m.peep
    });

    return `
      <div class="space-y-5">
        <!-- Input Grid -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">Ventilator Calculations &amp; PALICC-2 PARDS Engine</h3>
              <p class="text-xs text-slate-500">Single source of truth shared with the Scanner. Computes OI, OSI (SpO₂ ≤ 97%), P/F, S/F, ΔP, Cstat, A–a gradient, and V̇E.</p>
            </div>
            <div class="flex gap-1.5">
              <button type="button" onclick="VENTILATOR_MODULE.setCalcField('calcMode','imv')" class="px-3 py-1 rounded-xl text-xs font-bold border ${state.calcMode === 'imv' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-300'}">IMV (OI / OSI)</button>
              <button type="button" onclick="VENTILATOR_MODULE.setCalcField('calcMode','niv')" class="px-3 py-1 rounded-xl text-xs font-bold border ${state.calcMode === 'niv' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-300'}">NIV (P/F / S/F)</button>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            <div>
              <label class="block text-[11px] font-bold text-slate-600">MAP (cmH₂O)</label>
              <input type="text" inputmode="decimal" step="0.1" value="${esc(state.calcMap)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="VENTILATOR_MODULE.setCalcField('calcMap', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono font-bold" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600">FiO₂ (%)</label>
              <input type="text" inputmode="decimal" min="21" max="100" value="${esc(state.calcFio2)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="VENTILATOR_MODULE.setCalcField('calcFio2', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono font-bold" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600">PaO₂ (${esc(state.calcPao2Unit)})</label>
              <input type="text" inputmode="decimal" step="0.1" value="${esc(state.calcPao2)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="VENTILATOR_MODULE.setCalcField('calcPao2', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono font-bold" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600">Gas Unit</label>
              <select onchange="VENTILATOR_MODULE.setCalcField('calcPao2Unit', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-bold bg-white">
                <option value="mmHg" ${state.calcPao2Unit === 'mmHg' ? 'selected' : ''}>mmHg</option>
                <option value="kPa" ${state.calcPao2Unit === 'kPa' ? 'selected' : ''}>kPa</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600">SpO₂ (%)</label>
              <input type="text" inputmode="decimal" min="50" max="100" value="${esc(state.calcSpo2)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="VENTILATOR_MODULE.setCalcField('calcSpo2', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono font-bold" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600">Altitude (A–a)</label>
              <select onchange="VENTILATOR_MODULE.setCalcField('calcAltitude', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-bold bg-white">
                <option value="highveld" ${state.calcAltitude === 'highveld' ? 'selected' : ''}>SA Highveld (625)</option>
                <option value="sea_level" ${state.calcAltitude === 'sea_level' ? 'selected' : ''}>Coastal (760)</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600">Pplat (cmH₂O)</label>
              <input type="text" inputmode="decimal" step="0.1" value="${esc(state.calcPplat)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="VENTILATOR_MODULE.setCalcField('calcPplat', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono font-bold" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600">PEEP (cmH₂O)</label>
              <input type="text" inputmode="decimal" step="0.1" value="${esc(state.calcPeep)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="VENTILATOR_MODULE.setCalcField('calcPeep', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono font-bold" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600">Vₜ (mL)</label>
              <input type="text" inputmode="decimal" step="1" value="${esc(state.calcVtMl)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="VENTILATOR_MODULE.setCalcField('calcVtMl', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono font-bold" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600">PaCO₂ (${esc(state.calcPao2Unit)})</label>
              <input type="text" inputmode="decimal" step="0.1" value="${esc(state.calcPaco2)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="VENTILATOR_MODULE.setCalcField('calcPaco2', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono font-bold" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600">RR (/min)</label>
              <input type="text" inputmode="decimal" step="1" value="${esc(state.calcRr)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="VENTILATOR_MODULE.setCalcField('calcRr', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono font-bold" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600">Weight (kg)</label>
              <input type="text" inputmode="decimal" step="0.1" value="${esc(state.calcWeightKg)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="VENTILATOR_MODULE.setCalcField('calcWeightKg', this.value)" class="mt-0.5 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono font-bold" />
            </div>
          </div>
        </div>

        <!-- PALICC-2 PARDS Classification Banner -->
        <div class="p-4 sm:p-5 rounded-2xl border-2 ${pards.tone === 'red' ? 'bg-rose-50 border-rose-300' : pards.tone === 'amber' ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-300'} space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-base font-extrabold text-slate-900">PALICC-2 PARDS Classification: ${esc(pards.severity)}</h4>
            ${badgeHtml(pards.tone, pards.badge)}
          </div>
          <p class="text-xs font-semibold text-slate-800">${esc(pards.summary)}</p>
          <p class="text-xs text-slate-700"><strong>Clinical Action:</strong> ${esc(pards.action)}</p>
        </div>

        ${m.osiInvalidReason ? `
          <div class="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs font-semibold text-amber-950">
            <strong>SpO₂ Validity Guardrail:</strong> ${esc(m.osiInvalidReason)}
          </div>
        ` : ''}

        <!-- Calculated Metrics Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
            <div class="text-[11px] font-bold text-slate-500 uppercase">Oxygenation Index (OI)</div>
            <div class="text-lg font-extrabold font-mono text-slate-900">${m.oi != null ? esc(m.oi) : '—'}</div>
            <div class="text-[11px] text-slate-500">Mild/Mod 4–15.9 • Severe ≥ 16</div>
          </div>
          <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
            <div class="text-[11px] font-bold text-slate-500 uppercase">OSI (SpO₂ ≤ 97%)</div>
            <div class="text-lg font-extrabold font-mono text-slate-900">${m.osi != null ? esc(m.osi) : 'Invalid / —'}</div>
            <div class="text-[11px] text-slate-500">Mild/Mod 5–11.9 • Severe ≥ 12</div>
          </div>
          <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
            <div class="text-[11px] font-bold text-slate-500 uppercase">P/F &amp; S/F Ratio</div>
            <div class="text-lg font-extrabold font-mono text-slate-900">${m.pf != null ? esc(m.pf) : '—'} / ${m.sf != null ? esc(m.sf) : '—'}</div>
            <div class="text-[11px] text-slate-500">NIV PARDS ≤ 300 / ≤ 250</div>
          </div>
          <div class="p-3.5 rounded-xl bg-white border ${m.drivingPressure != null && m.drivingPressure > 15 ? 'border-rose-300 bg-rose-50/50' : 'border-slate-200'} shadow-sm">
            <div class="text-[11px] font-bold text-slate-500 uppercase">Driving Pressure (ΔP)</div>
            <div class="text-lg font-extrabold font-mono text-slate-900">${m.drivingPressure != null ? esc(m.drivingPressure) + ' cmH₂O' : '—'}</div>
            <div class="text-[11px] ${m.drivingPressure != null && m.drivingPressure > 15 ? 'text-rose-700 font-bold' : 'text-slate-500'}">${m.drivingPressure != null && m.drivingPressure > 15 ? 'CRITICAL: > 15 VILI risk' : 'Target ≤ 15 cmH₂O'}</div>
          </div>
          <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
            <div class="text-[11px] font-bold text-slate-500 uppercase">Static Compliance (Cstat)</div>
            <div class="text-base font-extrabold font-mono text-slate-900">${m.cstat != null ? esc(m.cstat) + ' mL/cmH₂O' : '—'}</div>
            <div class="text-[11px] text-slate-500">${m.cstatPerKg != null ? esc(m.cstatPerKg) + ' mL/cmH₂O/kg' : 'Normal ~1–2 mL/cmH₂O/kg'}</div>
          </div>
          <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
            <div class="text-[11px] font-bold text-slate-500 uppercase">A–a Gradient (${m.pb} mmHg)</div>
            <div class="text-base font-extrabold font-mono text-slate-900">${m.aaGradient != null ? esc(m.aaGradient) + ' mmHg' : '—'}</div>
            <div class="text-[11px] text-slate-500">PAO₂ ${m.pao2Alveolar != null ? esc(m.pao2Alveolar) : '—'} mmHg</div>
          </div>
          <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm sm:col-span-2">
            <div class="text-[11px] font-bold text-slate-500 uppercase">Minute Ventilation (V̇E)</div>
            <div class="text-base font-extrabold font-mono text-slate-900">${m.minuteVentLpm != null ? esc(m.minuteVentLpm) + ' L/min' : '—'}${m.minuteVentMlKgMin != null ? ' (' + esc(m.minuteVentMlKgMin) + ' mL/kg/min)' : ''}</div>
            <div class="text-[11px] text-slate-500">Typical paediatric V̇E ~150–250 mL/kg/min (higher in neonates)</div>
          </div>
        </div>

        <!-- PALICC-2 Reference Table -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2.5">
          <div class="text-xs font-extrabold text-slate-900 uppercase">PALICC-2 PARDS Reference Thresholds</div>
          <p class="text-xs text-slate-600">${esc(t6.palicc2Note)} ${esc(t6.osiRule)}</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <div class="text-[11px] font-extrabold text-slate-700 uppercase">Invasive Mechanical Ventilation (IMV)</div>
              ${t6.imvThresholds.map((r) => `
                <div class="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs flex flex-col gap-0.5">
                  <div class="flex items-center justify-between gap-2"><strong>${esc(r.severity)}</strong>${badgeHtml(r.tone, `OI ${r.oi} • OSI ${r.osi}`)}</div>
                  <span class="text-[11px] text-slate-600">${esc(r.action)}</span>
                </div>
              `).join('')}
            </div>
            <div class="space-y-1.5">
              <div class="text-[11px] font-extrabold text-slate-700 uppercase">Non-Invasive Ventilation (NIV / CPAP ≥ 5)</div>
              ${t6.nivThresholds.map((r) => `
                <div class="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs flex flex-col gap-0.5">
                  <div class="flex items-center justify-between gap-2"><strong>${esc(r.severity)}</strong>${badgeHtml(r.tone, `P/F ${r.pf} • S/F ${r.sf}`)}</div>
                  <span class="text-[11px] text-slate-600">${esc(r.action)}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function computeDialOutcome(sc) {
    const dp = Math.round((state.dialPip - state.dialPeep) * 10) / 10;
    const tTot = 60 / Math.max(8, state.dialRate);
    const tExp = Math.max(0.1, tTot - state.dialTi);
    const ieFrac = state.dialTi / tTot;
    const ieRatioStr = state.dialTi <= tExp
      ? '1 : ' + (tExp / Math.max(0.1, state.dialTi)).toFixed(1)
      : (state.dialTi / tExp).toFixed(1) + ' : 1 (Inverse!)';

    const initDp = Math.max(4, sc.init.pip - sc.init.peep);
    const initMv = initDp * sc.init.rate;
    const curMv = Math.max(20, dp * state.dialRate);

    // Physiological model: alveolar ventilation scales with (ΔP * Rate), penalised if severe air-trapping (ieFrac > sc.targets.ieMax)
    const trapPenalty = ieFrac > sc.targets.ieMax ? 1 + (ieFrac - sc.targets.ieMax) * 1.4 : 1;
    let simPco2 = Math.round((sc.basePco2 * (initMv / curMv) * trapPenalty) * 10) / 10;
    simPco2 = Math.max(20, Math.min(95, simPco2));

    // Henderson-Hasselbalch approximation around scenario baseline
    const simPh = Math.round((sc.basePh + 0.008 * (sc.basePco2 - simPco2)) * 100) / 100;

    // Oxygenation scales with PEEP recruitment + FiO2
    const peepDelta = state.dialPeep - sc.init.peep;
    const fio2Delta = state.dialFio2 - sc.init.fio2;
    let simSpo2 = Math.round(sc.baseSpo2 + peepDelta * 1.9 + fio2Delta * 0.24 - (dp < 8 ? (8 - dp) * 1.2 : 0));
    simSpo2 = Math.max(65, Math.min(100, simSpo2));

    const dpSafe = dp >= 6 && dp <= sc.targets.dpMax;
    const phSafe = simPh >= sc.targets.phMin && simPh <= sc.targets.phMax;
    const pco2Safe = simPco2 <= sc.targets.pco2Max && simPco2 >= 32;
    const spo2Safe = simSpo2 >= sc.targets.spo2Min && (sc.id !== 'nicu_rds' || simSpo2 <= 95);
    const ieSafe = ieFrac <= sc.targets.ieMax;
    const allSafe = dpSafe && phSafe && pco2Safe && spo2Safe && ieSafe;

    return { dp, tTot, tExp, ieFrac, ieRatioStr, simPco2, simPh, simSpo2, dpSafe, phSafe, pco2Safe, spo2Safe, ieSafe, allSafe };
  }

  function renderTab7DialSim() {
    const sc = DIAL_SCENARIOS[state.dialScenarioIdx] || DIAL_SCENARIOS[0];
    const out = computeDialOutcome(sc);

    return `
      <div class="space-y-4">
        <div class="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-teal-500/25 text-teal-200 border border-teal-400/30">${esc(sc.unit)}</span>
              <h3 class="text-base sm:text-lg font-extrabold mt-1">“Dial the Vent” Live Gas &amp; Lung-Protective Simulator</h3>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${DIAL_SCENARIOS.map((s, idx) => `
                <button type="button" onclick="VENTILATOR_MODULE.setDialScenario(${idx})" class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${idx === state.dialScenarioIdx ? 'bg-teal-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">Case ${idx + 1}</button>
              `).join('')}
            </div>
          </div>
          <div class="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-xs font-bold text-rose-200">${esc(sc.alarm)}</div>
          <p class="text-xs text-slate-300">${esc(sc.complianceNote)}</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <!-- Left: Interactive Vent Dials -->
          <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="text-sm font-extrabold text-slate-900">Adjust Ventilator Controls</h4>
              <button type="button" onclick="VENTILATOR_MODULE.resetDialScenario()" class="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700">Reset to Baseline</button>
            </div>

            ${[
              { key: 'dialPip', label: 'PIP (Peak Inspiratory Pressure)', unit: 'cmH₂O', min: 12, max: 38, step: 1, val: state.dialPip },
              { key: 'dialPeep', label: 'PEEP (Positive End-Expiratory Pressure)', unit: 'cmH₂O', min: 4, max: 14, step: 1, val: state.dialPeep },
              { key: 'dialRate', label: 'Ventilator Rate (f)', unit: '/min', min: 10, max: 60, step: 1, val: state.dialRate },
              { key: 'dialTi', label: 'Inspiratory Time (Tᵢ)', unit: 'sec', min: 0.30, max: 1.20, step: 0.05, val: state.dialTi },
              { key: 'dialFio2', label: 'FiO₂', unit: '%', min: 21, max: 100, step: 5, val: state.dialFio2 }
            ].map((ctrl) => `
              <div class="space-y-1">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-slate-800">${esc(ctrl.label)}</span>
                  <span class="font-mono font-extrabold text-teal-800">${ctrl.key === 'dialTi' ? Number(ctrl.val).toFixed(2) : ctrl.val} ${esc(ctrl.unit)}</span>
                </div>
                <input type="range" min="${ctrl.min}" max="${ctrl.max}" step="${ctrl.step}" value="${ctrl.val}" oninput="VENTILATOR_MODULE.setDialParam('${ctrl.key}', this.value)" class="w-full accent-teal-700 cursor-pointer" />
              </div>
            `).join('')}
          </div>

          <!-- Right: Live Simulated Monitor & Lung-Protective Check -->
          <div class="lg:col-span-5 space-y-4">
            <div class="bg-slate-950 text-white rounded-2xl p-4 sm:p-5 space-y-3 border ${out.allSafe ? 'border-emerald-500' : 'border-slate-800'}">
              <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold uppercase tracking-wider text-teal-300">Live ABG &amp; Mechanics</span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${out.allSafe ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'}">${out.allSafe ? 'TARGETS MET (SAFE)' : 'ADJUST SETTINGS'}</span>
              </div>

              <div class="grid grid-cols-2 gap-2.5">
                <div class="p-3 rounded-xl bg-slate-900 border ${out.phSafe ? 'border-emerald-500/50' : 'border-rose-500/50'}">
                  <div class="text-[10px] text-slate-400 font-bold">Simulated pH</div>
                  <div class="text-xl font-mono font-extrabold ${out.phSafe ? 'text-emerald-300' : 'text-rose-300'}">${out.simPh.toFixed(2)}</div>
                  <div class="text-[10px] text-slate-400">Target ${sc.targets.phMin}–${sc.targets.phMax}</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-900 border ${out.pco2Safe ? 'border-emerald-500/50' : 'border-rose-500/50'}">
                  <div class="text-[10px] text-slate-400 font-bold">Simulated pCO₂</div>
                  <div class="text-xl font-mono font-extrabold ${out.pco2Safe ? 'text-emerald-300' : 'text-rose-300'}">${out.simPco2} <span class="text-xs">mmHg</span></div>
                  <div class="text-[10px] text-slate-400">Target 32–${sc.targets.pco2Max}</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-900 border ${out.spo2Safe ? 'border-emerald-500/50' : 'border-rose-500/50'}">
                  <div class="text-[10px] text-slate-400 font-bold">Simulated SpO₂</div>
                  <div class="text-xl font-mono font-extrabold ${out.spo2Safe ? 'text-emerald-300' : 'text-rose-300'}">${out.simSpo2}%</div>
                  <div class="text-[10px] text-slate-400">${sc.id === 'nicu_rds' ? 'Preterm 90–95%' : 'Target ≥ ' + sc.targets.spo2Min + '%'}</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-900 border ${out.dpSafe ? 'border-emerald-500/50' : 'border-rose-500/50'}">
                  <div class="text-[10px] text-slate-400 font-bold">Driving Pressure (ΔP)</div>
                  <div class="text-xl font-mono font-extrabold ${out.dpSafe ? 'text-emerald-300' : 'text-rose-300'}">${out.dp} <span class="text-xs">cmH₂O</span></div>
                  <div class="text-[10px] text-slate-400">Safe ≤ ${sc.targets.dpMax} cmH₂O</div>
                </div>
              </div>

              <div class="p-3 rounded-xl bg-slate-900 border ${out.ieSafe ? 'border-slate-700' : 'border-rose-500'} flex items-center justify-between text-xs">
                <span class="text-slate-300">I:E Ratio (Tₑ ${out.tExp.toFixed(2)}s)</span>
                <span class="font-mono font-extrabold ${out.ieSafe ? 'text-teal-300' : 'text-rose-300'}">${esc(out.ieRatioStr)}</span>
              </div>
            </div>

            <div class="bg-teal-50 border border-teal-200 rounded-2xl p-4 text-xs text-teal-950 space-y-1">
              <div class="font-extrabold text-teal-900">Consultant Bedside Pearl</div>
              <p class="leading-relaxed">${esc(sc.pearl)}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderView() {
    const data = window.HUB_VENTILATORS;
    if (!data) {
      return '<div class="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-sm text-amber-900">Ventilator dataset is loading…</div>';
    }

    const tabs = [
      { id: 'understand', label: '1. Understand' },
      { id: 'initial',    label: '2. SA Initial Settings' },
      { id: 'niv',        label: '3. CPAP & HFNC' },
      { id: 'hfov',       label: '4. HFOV (Oscillator)' },
      { id: 'adjust',     label: '5. Adjust, DOPES & Wean' },
      { id: 'calc',       label: '6. OI / PARDS Calc' },
      { id: 'dial-sim',   label: '7. Dial the Vent Sim' }
    ];

    let body = '';
    if (state.activeTab === 'understand') body = renderTab1Understand(data);
    else if (state.activeTab === 'initial') body = renderTab2Initial(data);
    else if (state.activeTab === 'niv') body = renderTab3Niv(data);
    else if (state.activeTab === 'hfov') body = renderTab4Hfov(data);
    else if (state.activeTab === 'adjust') body = renderTab5Adjust(data);
    else if (state.activeTab === 'dial-sim') body = renderTab7DialSim();
    else body = renderTab6Calc(data);

    return `
      <div class="max-w-6xl mx-auto space-y-4">
        <!-- Hero Header -->
        <div class="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white rounded-2xl p-5 shadow-md space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-teal-500/20 text-teal-200 border border-teal-400/30">SA PRIMARY AUTHORITY</span>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/10 text-slate-200">SA STG Ch. 23 • Dr Saggers • Dr Demopoulos • UCT/RCWMCH • Mogane</span>
            </div>
            <button type="button" onclick="HUB.navigate('scanner')" class="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition">
              Scan ABG / CXR in Scanner →
            </button>
          </div>
          <div>
            <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">SA Paediatric &amp; Neonatal Ventilator Mastery &amp; Bedside Workbench</h2>
            <p class="text-xs sm:text-sm text-slate-300 mt-1">First-principles mechanics, South African initial settings, Bubble CPAP/HFNC, HFOV, live bedside adjuster, DOPES crash strip, and PALICC-2 PARDS engine.</p>
            <div class="mt-2">${window.PATIENT_CTX ? window.PATIENT_CTX.auditBadge('SA STG Ch. 23 • Cheema NIV • RCSA Neonatal • PALICC-2', 'Dec 2026') : ''}</div>
          </div>
        </div>

        ${state.bridgeNote ? `
          <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-teal-50 border border-teal-300 text-xs text-teal-950">
            <span><strong>Scanner Handoff Active:</strong> ${esc(state.bridgeNote)}</span>
            <button type="button" onclick="VENTILATOR_MODULE.clearBridge()" class="px-2.5 py-1 rounded-lg bg-white border border-teal-300 text-teal-900 font-bold hover:bg-teal-100">Clear Session Values</button>
          </div>
        ` : ''}

        <!-- 6-Tab Mobile-First Bar -->
        <div class="flex flex-wrap gap-1.5 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
          ${tabs.map((t) => `
            <button type="button" onclick="VENTILATOR_MODULE.setTab('${t.id}')" class="px-3 py-2 rounded-xl text-xs font-extrabold transition ${state.activeTab === t.id ? 'bg-teal-700 text-white shadow-sm' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'}">${esc(t.label)}</button>
          `).join('')}
        </div>

        <!-- Active Tab Body -->
        ${body}

        <!-- Verified Ingested Sources Footer -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
          <div class="text-xs font-extrabold text-slate-900 uppercase">Verified Local &amp; Ingested Clinical Sources (Zero Fabrication)</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            ${(data.sources || []).map((s) => `
              <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] space-y-0.5">
                <div class="font-extrabold text-slate-900">${esc(s.title)}</div>
                <div class="text-teal-800 font-semibold">${esc(s.tier)} • ${esc(s.author)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     PUBLIC API
     ------------------------------------------------------------------------ */
  const VENTILATOR_MODULE = {
    renderView,
    calcInitialSettings,
    calcHfncFlow,
    calcVentMetrics,
    classifyPards,
    getBedsideAdjustment,
    evaluateCxrForVent,
    applyBridgePayload,
    setTab(t) { state.activeTab = t; rerender(); },
    syncWeight(w) { state.weightKg = String(w); },
    resetFromPatient() { state.weightKg = ''; state.initWeightKg = ''; state.hfncWeightKg = ''; state.calcWeightKg = ''; },
    setInitAgeGroup(id) {
      state.initAgeGroup = id;
      const data = window.HUB_VENTILATORS;
      const found = data && data.tab2 && data.tab2.ageGroups.find((a) => a.id === id);
      if (found) state.initWeightKg = String(found.defaultWt);
      rerender();
    },
    setInitWeight(w) { state.initWeightKg = String(w || ''); rerender(); },
    setInitPathology(p) { state.initPathology = p; rerender(); },
    setHfncWeight(w) { state.hfncWeightKg = String(w || ''); rerender(); },
    setAdjMode(m) { state.adjMode = m; rerender(); },
    setAdjProblem(p) { state.adjProblem = p; rerender(); },
    toggleExtCheck(id) { state.extChecks[id] = !state.extChecks[id]; rerender(); },
    setCalcField(field, val) { state[field] = String(val == null ? '' : val); rerender(); },
    clearBridge() {
      HUB_VENT_BRIDGE.clearPayload();
      state.bridgeNote = '';
      rerender();
    },
    setDialScenario(idx) {
      const i = Math.max(0, Math.min(DIAL_SCENARIOS.length - 1, Number(idx) || 0));
      state.dialScenarioIdx = i;
      const sc = DIAL_SCENARIOS[i];
      state.dialPip = sc.init.pip;
      state.dialPeep = sc.init.peep;
      state.dialRate = sc.init.rate;
      state.dialTi = sc.init.ti;
      state.dialFio2 = sc.init.fio2;
      rerender();
    },
    setDialParam(key, val) {
      if (['dialPip', 'dialPeep', 'dialRate', 'dialTi', 'dialFio2'].includes(key)) {
        state[key] = parseFloat(val);
        rerender();
      }
    },
    resetDialScenario() { this.setDialScenario(state.dialScenarioIdx); },
    getState() { return Object.assign({}, state); }
  };

  window.HUB_VENT_BRIDGE = HUB_VENT_BRIDGE;
  window.VENTILATOR_MODULE = VENTILATOR_MODULE;
})();
