/* Mayat Study Hub v35.1 — CHBAH 2024 Protocols, Safety-Gated Calculators, Balanced MCQs & Flashcards */
(function () {
  'use strict';

  const LS_ANTIBIOGRAM = 'mayat_unit_antibiogram_v1';
  const LS_ROTATION = 'mayat_active_hospital_v1';
  const LS_ROTATION_LEGACY = 'mayat_wits_rotation_v1';
  const LS_TRANSFER = 'mayat_transfer_checklist_v1';
  const LS_FC_MASTERED = 'mayat_chbah_fc_mastered_v1';

  const TRANSFER_ITEMS = [
    'Airway patent / ETT depth confirmed on CXR & taped',
    '2 patent IV lines (or IO) + warmed maintenance/resuscitation fluids running',
    'Bedside HGT (mmol/L) & Temp (°C) documented within 30 min of departure',
    'Bloods/cultures drawn, NHLS barcodes & referral letter/imaging printed',
    'Accepting registrar name, hospital, and time logged'
  ];

  const HOSPITAL_PRESETS = {
    CHBAH: {
      code: 'CHBAH',
      label: 'CHBAH (Bara)',
      unit: 'CHBAH Paediatrics (Chris Hani Baragwanath Academic Hospital)',
      profileBadge: 'CHBAH-Specific',
      profileSummary: 'Ward 36A (Inpatient/SAM) vs. Ward 39 Sleepover (PSSW 48h / GEU 72h) • Half-strength Hydrol stockout rule when ReSoMal unavailable • HSCC ext 8755 • NHLS Micro (IE >5d) ext 8003.',
      haiFirstLine: 'Piperacillin-Tazobactam (Tazocin) + Amikacin (Cefepime/Ceftazidime if Tazocin stockout)',
      mrsaPolicy: 'MRSA uncommon — NO routine empiric Vancomycin; reserve for SSTI, central/PD lines, or prior MRSA.',
      esblCarbapenem: 'Meropenem 20 mg/kg q8h (40 mg/kg q8h meningitis) only for septic shock, known ESBL, or failed Tazocin + Amikacin.',
      amsRounds: 'Wed 09:00 Burns (biweekly) • Wed 10:00 Neonatal • Thu 09:00 Haem-Onc • Thu 14:00 Gen Paeds Day-3 Review',
      keyExts: 'HSCC HIV Clinic ext 8755 • NHLS Micro ext 8003 • Ward 36A (Inpatient/SAM) • Ward 39 Sleepover (PSSW 48h / GEU 72h)',
      escalationTriggers: 'Escalate PALF/Liver Transplant to WDGMC; Complex CHD/Cardiac Surgery to CMJAH/NMCH.'
    },
    CMJAH: {
      code: 'CMJAH',
      label: 'CMJAH (Joburg Gen)',
      unit: 'CMJAH Paediatrics (Charlotte Maxeke Johannesburg Academic Hospital)',
      profileBadge: 'CMJAH Tertiary Subspecialties',
      profileSummary: 'Subspecialty Tertiary Hub: Paediatric Cardiology, Nephrology & Dialysis, Haem-Onc, Paediatric Surgery, Tertiary NICU & Subspecialty PICU.',
      haiFirstLine: 'Piperacillin-Tazobactam + Amikacin (verify current CMJAH PICU/NICU ESBL antibiogram)',
      mrsaPolicy: 'Add Vancomycin for suspected CLABSI, SSTI, MRSA colonisation, or severe septic shock per CMJAH Paed ID.',
      esblCarbapenem: 'Meropenem 20–40 mg/kg q8h for septic shock, known ESBL Klebsiella/Acinetobacter, or failed 1st-line HAI.',
      amsRounds: 'CMJAH Paed ID / NICU / PICU Weekly AMS Stewardship Rounds (confirm local ward timetable)',
      keyExts: 'Micro: [Add local ext] • Pharmacy: [Add local ext] • PICU: [Add local ext] • Subspecialties (Cardio/Renal/Haem-Onc/Surg): [Add local ext]',
      escalationTriggers: 'Quaternary Liver Transplant / PALF → WDGMC; Complex Cardiac / Cath Lab coordination with NMCH.'
    },
    RMMCH: {
      code: 'RMMCH',
      label: 'RMMCH (Rahima Moosa)',
      unit: 'RMMCH Paediatrics (Rahima Moosa Mother & Child Hospital)',
      profileBadge: 'RMMCH Maternal-Child & NICU',
      profileSummary: 'High-volume Maternal-Child, Neonatal ICU, Kangaroo Mother Care (KMC), Empilweni HIV Clinic & Paediatric Casualty hub.',
      haiFirstLine: 'Piperacillin-Tazobactam + Amikacin (or unit LONS protocol per RMMCH NICU antibiogram)',
      mrsaPolicy: 'Reserve Vancomycin for central lines, SSTI, or culture-confirmed MRSA/CoNS.',
      esblCarbapenem: 'Meropenem 20–40 mg/kg q8h for septic shock, ESBL outbreak, or failed 1st-line HAI; discuss with Paed ID.',
      amsRounds: 'RMMCH Neonatal & General Paediatrics Weekly AMS Review (editable below)',
      keyExts: 'Micro: [Add local ext] • Pharmacy: [Add local ext] • NICU/KMC: [Add local ext] • Paeds Casualty: [Add local ext]',
      escalationTriggers: 'Early Transfer Triggers → CHBAH/CMJAH/NMCH: Paediatric surgery, dialysis/RRT, subspecialty PICU/ventilation overflow, complex CHD, or PALF (WDGMC).'
    }
  };
  const DEFAULT_ANTIBIOGRAM = HOSPITAL_PRESETS.CHBAH;

  function loadRotation() {
    try {
      const r = localStorage.getItem(LS_ROTATION) || localStorage.getItem(LS_ROTATION_LEGACY);
      if (r && HOSPITAL_PRESETS[r]) return r;
    } catch (_) {}
    return 'CHBAH';
  }

  function loadTransferState() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_TRANSFER) || '{}');
      return {
        checks: raw.checks || {},
        acceptingReg: raw.acceptingReg || '',
        acceptingHosp: raw.acceptingHosp || '',
        acceptingTime: raw.acceptingTime || ''
      };
    } catch (_) {
      return { checks: {}, acceptingReg: '', acceptingHosp: '', acceptingTime: '' };
    }
  }

  function saveTransferState(obj) {
    try { localStorage.setItem(LS_TRANSFER, JSON.stringify(obj)); } catch (_) {}
  }

  // Pure, testable clinical calculation engine with hard-wired safety guardrails
  const CALC_ENGINE = {
    // ISPAD / CHBAH Table 2 DKA Max Drip Rate (mL/h) lookup [CHBAH 2024 pp. 107–108]
    dkaMaxDripRate(wtKg) {
      const w = Number(wtKg);
      if (!w || w <= 0) return { valid: false, error: 'Enter weight > 0 kg' };
      // Anchors from CHBAH/ISPAD Table 2: 4kg=22, 10kg=48, 20kg=84, 30kg=112, 32kg=120, >32kg capped at 2× Holliday-Segar
      const hsMaintHr = this.hollidaySegarHourly(w);
      if (w <= 4) return { valid: true, maxMlHr: 22, rule: 'ISPAD Table 2 floor (4 kg = 22 mL/h)' };
      if (w > 32) {
        const cap = Math.min(Math.round(hsMaintHr * 2), 224);
        return { valid: true, maxMlHr: cap, rule: 'ISPAD >32 kg cap: 2× maintenance (max 224 mL/h at 80 kg)' };
      }
      // Piecewise linear interpolation matching ISPAD Table 2
      const pts = [[4, 22], [10, 48], [20, 84], [30, 112], [32, 120]];
      for (let i = 0; i < pts.length - 1; i++) {
        if (w >= pts[i][0] && w <= pts[i + 1][0]) {
          const t = (w - pts[i][0]) / (pts[i + 1][0] - pts[i][0]);
          const val = Math.round(pts[i][1] + t * (pts[i + 1][1] - pts[i][1]));
          return { valid: true, maxMlHr: val, rule: 'ISPAD Table 2 weight-based DKA fluid cap' };
        }
      }
      return { valid: true, maxMlHr: Math.round(hsMaintHr * 2), rule: '2× maintenance cap' };
    },

    hollidaySegarHourly(wtKg) {
      const w = Number(wtKg);
      if (!w || w <= 0) return 0;
      if (w <= 10) return w * 4;
      if (w <= 20) return 40 + (w - 10) * 2;
      return 60 + (w - 20) * 1;
    },

    // Hard-wired Safety-Gated Fluid & Resuscitation Engine
    calcSafeFluids(wtKg, flags) {
      const w = Number(wtKg);
      const f = flags || {};
      if (!w || w <= 0) return { valid: false, error: 'Enter valid weight (kg)' };
      const warnings = [];
      if (w > 120) warnings.push('10-FOLD PLAUSIBILITY ALERT: Weight >120 kg — verify weight in kg (not grams or lbs)!');
      if (w < 0.4) warnings.push('10-FOLD PLAUSIBILITY ALERT: Weight <0.4 kg — verify weight in kg!');

      const baseHr = this.hollidaySegarHourly(w);
      const baseDay = Math.round(baseHr * 24);
      let locked = false;
      let lockReason = '';
      let bolusText = `10–20 mL/kg isotonic crystalloid (${Math.round(w * 10)}–${Math.round(w * 20)} mL 0.9% NaCl / Balsol / RL over 15–20 min; reassess after every bolus)`;
      let maintHr = baseHr;
      let maintDay = baseDay;
      let fluidChoice = 'Isotonic balanced crystalloid + 5% Dextrose (e.g. Balsol/NS + Dextrose)';
      let citation = '[CHBAH | 2024 | Sepsis & Fluids | pp. 117, 223]';

      const activeLocks = [];
      if (f.sam) {
        activeLocks.push('SAM HARD-LOCK: Standard 20 mL/kg rapid boluses BLOCKED — use ½ DD or RL+5%D 15 mL/kg (' + Math.round(w * 15) + ' mL) over 1h; STOP if HR +25 or RR +5 [CHBAH 2024 p. 178].');
        bolusText = `SAM SHOCK ONLY: ½ DD or RL+5%D at 15 mL/kg (${Math.round(w * 15)} mL) over 1 HOUR. Reassess q5–10 min — STOP IMMEDIATELY if HR +25 bpm or RR +5/min!`;
        fluidChoice = 'Oral/NG: Half-strength Hydrol (Na 43, K 20) 5 mL/kg q30m × 2h then 5–10 mL/kg/h × 10h';
        maintHr = +(baseHr * 0.7).toFixed(1);
        maintDay = Math.round(maintHr * 24);
        citation = '[CHBAH | 2024 | Ch. 37 SAM | p. 178]';
      }
      if (f.cardiac) {
        activeLocks.push('CARDIAC FAILURE / SHOCK LOCK: Cap bolus at 5–10 mL/kg (' + Math.round(w * 5) + '–' + Math.round(w * 10) + ' mL) over 15 min & restrict maintenance to 60–80% [CHBAH 2024 pp. 76, 78].');
        if (!f.sam) {
          bolusText = `CAUTIOUS BOLUS ONLY: 5–10 mL/kg 0.9% NaCl (${Math.round(w * 5)}–${Math.round(w * 10)} mL) over 15 min — check liver edge & lung bases immediately.`;
          maintHr = Math.min(maintHr, +(baseHr * 0.7).toFixed(1));
          maintDay = Math.round(maintHr * 24);
          citation = '[CHBAH | 2024 | Ch. 11–12 Cardiac Failure/Shock | pp. 76, 78]';
        }
      }
      if (f.aki) {
        activeLocks.push('OLIGURIC AKI LOCK: Restrict to insensible losses (20–30 mL/kg/d = ' + Math.round(w * 25) + ' mL/d) + K-free fluid [CHBAH 2024 p. 23].');
        maintDay = Math.min(maintDay, Math.round(w * 25));
        maintHr = +(maintDay / 24).toFixed(1);
        fluidChoice = 'Potassium-free fluid until K+ <4.5 mmol/L & urine output confirmed';
        if (!f.sam && !f.cardiac) {
          bolusText = `Volume-replete oliguric AKI: NO routine boluses (Furosemide 5 mg/kg = ${Math.round(w * 5)} mg IV ONLY if fluid overloaded).`;
          citation = '[CHBAH | 2024 | Ch. 1 AKI | p. 23]';
        }
      }
      if (f.dka) {
        const cap = this.dkaMaxDripRate(w);
        activeLocks.push('DKA ISPAD LOCK: Rehydrate evenly over 48h capped at ' + cap.maxMlHr + ' mL/h; Insulin 0.1 U/kg/h (' + +(w * 0.1).toFixed(2) + ' U/h) AFTER bolus (NO IV bolus) [CHBAH 2024 pp. 106–110].');
        if (!f.sam && !f.cardiac && !f.aki) {
          bolusText = `10–20 mL/kg 0.9% NaCl (${Math.round(w * 10)}–${Math.round(w * 20)} mL) over 20–30 min (20 mL/kg fast ONLY if shock). Start Insulin 0.1 U/kg/h (${+(w * 0.1).toFixed(2)} U/h) AFTER bolus — NO IV bolus!`;
          maintHr = cap.maxMlHr;
          maintDay = Math.round(cap.maxMlHr * 24);
          fluidChoice = '0.9% NaCl → switch to RHS (5% dextrose) when Glucose ≤14 mmol/L (+ KCl per K+ tier)';
          citation = '[CHBAH | 2024 | Ch. 19 DKA | pp. 106–110]';
        }
      }
      if (f.meningitis) {
        activeLocks.push('MENINGITIS / SIADH / PALF LOCK: Restrict maintenance to 60–80% if SIADH or cerebral oedema risk [CHBAH 2024 pp. 174, 183].');
        maintHr = Math.min(maintHr, +(baseHr * 0.75).toFixed(1));
        maintDay = Math.round(maintHr * 24);
      }
      if (f.neonate) {
        const isElbw = w < 1.0;
        activeLocks.push(isElbw
          ? 'ELBW NEONATE (<1000g) LOCK: Use 5% Dextrose Water (NOT 10% Neonatalyte) to prevent hyperglycaemia/IVH [NDoH Sono Apr 2024 p. 21].'
          : 'NEONATE (≥1000g) LOCK: Start 10% Neonatalyte (non-K Day 1) at 60–80 mL/kg/day [NDoH Sono Apr 2024 p. 21].');
        if (!f.sam && !f.aki && !f.dka) {
          fluidChoice = isElbw ? '5% Dextrose Water (NDoH Sono Apr 2024 p. 21)' : '10% Neonatalyte (non-K Day 1)';
          maintDay = Math.round(w * 60);
          maintHr = +(maintDay / 24).toFixed(1);
          bolusText = `Neonatal shock bolus: 10 mL/kg 0.9% NaCl (${Math.round(w * 10)} mL) over 20–30 min.`;
          citation = '[NDoH Sono | Apr 2024 | p. 21]';
        }
      }
      locked = activeLocks.length > 0;
      const multiSystemConflict = activeLocks.length >= 2;
      if (multiSystemConflict) {
        warnings.push('MULTI-SYSTEM FLUID CONFLICT (' + activeLocks.length + ' active locks): Senior Registrar / Consultant bedside review REQUIRED before running fluids!');
      }
      lockReason = activeLocks.join(' | ');

      return {
        valid: true, locked, multiSystemConflict, activeLocks, lockReason, warnings,
        baseHr: +baseHr.toFixed(1), baseDay,
        maintHr, maintDay, bolusText, fluidChoice, citation
      };
    },

    // Revised Schwartz eGFR with SI/US unit guard & AKI/SAM warning
    calcSchwartz(heightCm, scrVal, unit, flags) {
      const h = Number(heightCm);
      const s = Number(scrVal);
      const f = flags || {};
      if (!h || h <= 0 || !s || s <= 0) return { valid: false, error: 'Enter valid height (cm) and serum creatinine' };
      const k = unit === 'mgdl' ? 0.413 : 36.5;
      const egfr = +((k * h) / s).toFixed(1);
      const alerts = [];
      if (unit === 'umol' && s < 10) {
        alerts.push('UNIT PLAUSIBILITY ALERT: SCr <10 µmol/L is unusually low — did you enter mg/dL while µmol/L is selected?');
      }
      if (unit === 'mgdl' && s > 15) {
        alerts.push('UNIT PLAUSIBILITY ALERT: SCr >15 mg/dL is unusually high — did you enter µmol/L while mg/dL is selected?');
      }
      if (f.aki || f.sam) {
        alerts.push('CLINICAL INVALIDATION GUARDRAIL: Revised Schwartz eGFR assumes steady-state creatinine and normal muscle mass — UNRELIABLE in evolving AKI or SAM! Do NOT dose Vancomycin/Aminoglycosides by eGFR alone; monitor daily SCr & pre-3rd dose TDM troughs [CHBAH 2024 pp. 23, 191].');
      }
      let stage = 'Normal / Mildly reduced (≥90)';
      if (egfr < 15) stage = 'Kidney Failure (<15) — Urgent Nephrology/RRT consult';
      else if (egfr < 35) stage = 'Severely reduced (<35 — KDIGO Stage 3 threshold in children)';
      else if (egfr < 60) stage = 'Moderately reduced (35–59) — Renal dose-adjust antibiotics';
      else if (egfr < 90) stage = 'Mildly reduced (60–89)';
      return {
        valid: true, egfr, stage, k, alerts,
        typoNote: 'Safety Catch: CHBAH 2024 p. 23 prints 0.413 next to µmol/L (print typo). Correct SI constant is 36.5 for µmol/L (0.413 is for mg/dL).'
      };
    },

    // CHBAH Vasoactive SS/DS/QS Dilution Calculator [CHBAH 2024 p. 228]
    calcVasoactive(wtKg, drug, strength, doseMcgKgMin) {
      const w = Number(wtKg);
      const d = Number(doseMcgKgMin);
      if (!w || w <= 0 || !d || d <= 0) return { valid: false, error: 'Enter valid weight & dose' };
      // Concentration in mcg/mL from CHBAH p. 228
      const table = {
        epinephrine: {
          label: 'Epinephrine (Adrenaline)',
          SS: { conc: 25, prep: '5 mg in 200 mL (25 mcg/mL)' },
          DS: { conc: 50, prep: '10 mg in 200 mL (50 mcg/mL)' },
          QS: { conc: 100, prep: '20 mg in 200 mL (100 mcg/mL)' },
          maxSafe: 1.0
        },
        norepinephrine: {
          label: 'Norepinephrine (Noradrenaline)',
          SS: { conc: 25, prep: '4 mg in 160 mL (25 mcg/mL)' },
          DS: { conc: 50, prep: '8 mg in 160 mL (50 mcg/mL)' },
          QS: { conc: 100, prep: '16 mg in 160 mL (100 mcg/mL)' },
          maxSafe: 1.0
        },
        dobutamine: {
          label: 'Dobutamine',
          SS: { conc: 1250, prep: '250 mg in 200 mL (1250 mcg/mL)' },
          DS: { conc: 2500, prep: '500 mg in 200 mL (2500 mcg/mL)' },
          QS: { conc: 2500, prep: '500 mg in 200 mL (DS max for Dobutamine)' },
          maxSafe: 20.0
        }
      };
      const cfg = table[drug] || table.epinephrine;
      const st = cfg[strength] || cfg.SS;
      // mL/h = (wt * dose_mcg_kg_min * 60) / conc_mcg_mL
      const mlHr = +((w * d * 60) / st.conc).toFixed(2);
      const alerts = [];
      if (d > cfg.maxSafe) {
        alerts.push(`MAX DOSE ALERT: ${d} mcg/kg/min exceeds standard CHBAH upper range (${cfg.maxSafe} mcg/kg/min) — verify decimal place!`);
      }
      if ((drug === 'epinephrine' || drug === 'norepinephrine') && d >= 0.25) {
        alerts.push(`HYDROCORTISONE THRESHOLD REACHED (≥0.25 mcg/kg/min): Add IV Hydrocortisone 50 mg/m²/d or 0.5–1 mg/kg q6h (${+(w * 0.5).toFixed(1)}–${+(w * 1).toFixed(1)} mg q6h, max 200 mg/d) [CHBAH 2024 p. 225].`);
      }
      return {
        valid: true, drugLabel: cfg.label, prep: st.prep, conc: st.conc, mlHr, alerts,
        sepsisNote: 'CHBAH 2024 Sepsis Guardrail (p. 224): Dopamine is NOT recommended in paediatric septic shock (increased mortality). Use Adrenaline or Noradrenaline first-line.'
      };
    },

    // DKA & Electrolyte Safety Calculator [CHBAH 2024 pp. 105–111, 158]
    calcDkaElectrolytes(wtKg, na, glu, kVal) {
      const w = Number(wtKg);
      const n = Number(na);
      const g = Number(glu);
      const k = Number(kVal);
      if (!w || w <= 0 || !n || !g) return { valid: false, error: 'Enter valid weight, Na, and Glucose' };
      const corrNa = +(n + 1.6 * ((g - 5.6) / 5.6)).toFixed(1);
      const effOsm = +(2 * n + g).toFixed(1);
      const ispadCap = this.dkaMaxDripRate(w);
      let kTier = '20 mmol/L (K 4.1–5.5 mmol/L)';
      if (k < 3.0) kTier = '40 mmol/L (K <3.0 mmol/L — severe hypokalaemia; hold insulin if K <2.5 until K+ running!)';
      else if (k <= 4.0) kTier = '30 mmol/L (K 3.0–4.0 mmol/L)';
      else if (k > 5.5) kTier = '0 mmol/L (HOLD K+ — K >5.5 mmol/L; recheck q2h)';
      // 20 mL K+ Rider: (Wt * 0.3 * 4) / 2 mL of 10% KCl (2 mmol/mL) topped to 20 mL 5% DW @ 5 mL/h x 4h
      const kRiderMmol = +(w * 0.3 * 4).toFixed(1);
      const kRiderKclMl = +(kRiderMmol / 2).toFixed(2);
      const kRiderD5wMl = +(20 - kRiderKclMl).toFixed(2);
      const htsMin = +(w * 3).toFixed(1);
      const htsMax = +(w * 5).toFixed(1);
      const manMin = +(w * 0.5).toFixed(1);
      const manMax = +(w * 1.0).toFixed(1);
      return {
        valid: true, corrNa, effOsm,
        hhsFlag: g > 33.3 && effOsm > 320,
        ispadCap, kTier,
        kRider: {
          mmolTotal: kRiderMmol,
          kcl10Ml: kRiderKclMl,
          d5wMl: kRiderD5wMl,
          exceeds20: kRiderKclMl >= 18
        },
        cerebralOedema: {
          hts: `${htsMin}–${htsMax} mL of 5% NaCl IV over 30 min`,
          mannitol: `${manMin}–${manMax} g Mannitol IV over 20 min`
        }
      };
    },

    // HFNC Airvo 2 & Flow Calculator [CHBAH 2024 pp. 27, 137–139]
    calcHfnc(wtKg, fio2Pct) {
      const w = Number(wtKg);
      const fi = Number(fio2Pct) || 40;
      if (!w || w <= 0) return { valid: false, error: 'Enter valid weight (kg)' };
      let flow = 0;
      if (w < 30) {
        flow = w <= 10 ? +(w * 2).toFixed(1) : +(20 + (w - 10) * 0.5).toFixed(1);
      } else {
        flow = Math.min(+(w * 1).toFixed(1), 60);
      }
      let circuit = 'Adult Circuit (>13 kg)';
      if (w < 8) { circuit = 'Junior Circuit (<13 kg, 34°C locked, max 25 L/min) — Infant PURPLE prongs (<8 kg)'; flow = Math.min(flow, 25); }
      else if (w <= 13) { circuit = 'Junior Circuit (<13 kg, 34°C locked, max 25 L/min) — Paediatric GREEN prongs (8–13 kg)'; flow = Math.min(flow, 25); }
      const intubateAlert = fi > 60;
      return {
        valid: true, flow, circuit, intubateAlert,
        humidifier: 'STERILE WATER ONLY (never 0.9% NaCl — ruins heater plate)',
        reviewNote: 'Mandatory 1-hour review: failure of RR/HR to drop at 60–90 min or CRS ≥6 = HFNC failure.'
      };
    }
  };

  window.CHBAH_CALC_ENGINE = CALC_ENGINE;

  // UI State
  const state = {
    subtab: 'protocols', // protocols | calculators | mcqs | flashcards | audit
    specFilter: 'all',
    searchQuery: '',
    openProtId: null,
    // Safety context flags
    flags: { sam: false, meningitis: false, dka: false, aki: false, cardiac: false, neonate: false },
    // Calculator inputs
    calcWt: '',
    calcHt: 90,
    calcScr: 85,
    calcScrUnit: 'umol',
    vasoDrug: 'epinephrine',
    vasoStrength: 'SS',
    vasoDose: 0.2,
    dkaNa: 132,
    dkaGlu: 24,
    dkaK: 3.4,
    hfncFio2: 50,
    refTableKey: 'iv_fluids',
    // MCQ state
    mcqFilter: 'all',
    mcqAnswers: {},
    // Flashcard state
    fcFilter: 'all',
    fcIndex: 0,
    fcFlipped: false,
    // Antibiogram editor
    editingAbg: false
  };

  function linkCite(s) {
    if (window.REF_LIB && typeof window.REF_LIB.linkifyCitations === 'function') {
      return window.REF_LIB.linkifyCitations(s);
    }
    return esc(s);
  }
  function renderFooter(items, heading) {
    if (window.REF_LIB && typeof window.REF_LIB.renderSourcesFooter === 'function') {
      return window.REF_LIB.renderSourcesFooter(items, heading);
    }
    return '';
  }

  function getActiveWeight() {
    if (state.calcWt !== '' && state.calcWt !== null && state.calcWt !== undefined) return state.calcWt;
    try {
      if (window.PATIENT_CTX && typeof window.PATIENT_CTX.get === 'function') {
        const ctx = window.PATIENT_CTX.get();
        if (ctx && ctx.weightKg > 0) return ctx.weightKg;
      }
    } catch (_) {}
    return '';
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getData() {
    return window.HUB_CHBAH_2024 || { meta: {}, sources: [], protocols: [], protocol_updates: [], reference_tables: {}, mcqs: [], flashcards: [] };
  }

  function loadAntibiogram(rotCode) {
    const rot = rotCode || loadRotation();
    const base = HOSPITAL_PRESETS[rot] || DEFAULT_ANTIBIOGRAM;
    try {
      const raw = localStorage.getItem(LS_ANTIBIOGRAM + '_' + rot) || (rot === 'CHBAH' ? localStorage.getItem(LS_ANTIBIOGRAM) : null);
      if (raw) return Object.assign({}, base, JSON.parse(raw));
    } catch (_) {}
    return Object.assign({}, base);
  }

  function loadMastered() {
    try {
      return JSON.parse(localStorage.getItem(LS_FC_MASTERED) || '{}');
    } catch (_) { return {}; }
  }

  function saveMastered(obj) {
    try { localStorage.setItem(LS_FC_MASTERED, JSON.stringify(obj)); } catch (_) {}
  }

  function rerender() {
    const host = document.getElementById('chbahModuleRoot');
    if (host) {
      host.outerHTML = renderView();
    } else if (typeof window.render === 'function') {
      window.render();
    }
  }

  function renderHeader(data) {
    const tabs = [
      { id: 'protocols', icon: '🏥', label: `Protocols & Wits (${data.protocols.length})` },
      { id: 'calculators', icon: '🛡️', label: 'Safety Calculators & Charts' },
      { id: 'mcqs', icon: '📝', label: `Balanced MCQs (${data.mcqs.length})` },
      { id: 'flashcards', icon: '⚡', label: `Flashcards (${data.flashcards.length})` },
      { id: 'audit', icon: '🔄', label: `Conflict Audit (${data.protocol_updates.length})` }
    ];
    return `
      <div class="rounded-2xl bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white p-5 shadow-lg border border-teal-800/60">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-200 text-[11px] font-extrabold uppercase tracking-wider mb-2">
              v35.1 • CHBAH 2024 + NDoH Sono 2024 + Nuttall + WHO ETAT
            </div>
            <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight">CHBAH 2024 Paediatric Protocols &amp; Safety-Gated Clinical Hub</h1>
            <p class="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl">
              Exhaustive Chris Hani Baragwanath Academic Hospital (2024) protocols, hard-wired calculator safety guardrails, Wits tertiary escalation notes, strictly balanced 25%-per-letter MCQs, and active-recall flashcards.
            </p>
          </div>
          <div class="flex flex-col items-end gap-2">
            <div class="inline-flex items-center gap-1 rounded-xl bg-white/10 border border-white/20 p-1 text-[11px] font-extrabold" role="group" aria-label="Active Wits Hospital">
              <span class="px-1.5 text-[10px] uppercase tracking-wider text-teal-200">Site:</span>
              ${['CHBAH', 'CMJAH', 'RMMCH'].map(code => `
                <button type="button" onclick="CHBAH_MODULE.setRotation('${code}')"
                  class="px-2.5 py-1 rounded-lg transition ${loadRotation() === code ? 'bg-teal-400 text-slate-950 shadow-sm' : 'text-slate-200 hover:bg-white/15'}">
                  ${code}
                </button>
              `).join('')}
            </div>
            <div class="flex flex-wrap gap-1.5 text-[11px] font-bold">
            <span class="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15">44 CHBAH Chapters</span>
            <span class="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-200">10A/10B/10C/10D MCQs</span>
            <span class="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/30 text-amber-200">12 Protocol Updates</span>
          </div>
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/10">
          ${tabs.map(t => `
            <button type="button" onclick="CHBAH_MODULE.setSubtab('${t.id}')"
              class="px-3 py-2 rounded-xl text-xs font-extrabold transition ${state.subtab === t.id
                ? 'bg-teal-500 text-slate-950 shadow-sm'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'}">
              ${t.icon} ${esc(t.label)}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderHospitalSwitcherPill(darkBg) {
    const activeRot = loadRotation();
    return `
      <div class="inline-flex items-center gap-1 rounded-xl ${darkBg ? 'bg-white/10 border border-white/20' : 'bg-white border border-amber-300'} p-0.5 text-[11px] font-extrabold" role="group" aria-label="Wits Hospital Rotation">
        ${['CHBAH', 'CMJAH', 'RMMCH'].map(code => `
          <button type="button" onclick="CHBAH_MODULE.setRotation('${code}')"
            class="px-2.5 py-1 rounded-lg transition ${activeRot === code
              ? (darkBg ? 'bg-teal-400 text-slate-950 shadow-sm' : 'bg-teal-700 text-white shadow-sm')
              : (darkBg ? 'text-slate-200 hover:bg-white/15' : 'text-slate-700 hover:bg-amber-50')}">
            ${code}
          </button>
        `).join('')}
      </div>
    `;
  }

  function renderTransferSafetyCard(compact) {
    const tState = loadTransferState();
    const doneCount = TRANSFER_ITEMS.filter((_, idx) => !!tState.checks[idx]).length;
    return `
      <div class="rounded-2xl bg-white border border-indigo-200 p-4 space-y-3 shadow-xs">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 rounded bg-indigo-900 text-teal-300 text-[10px] font-extrabold uppercase">Wits Quaternary Referral Map</span>
              <span class="px-2 py-0.5 rounded ${doneCount === TRANSFER_ITEMS.length ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'} text-[10px] font-extrabold">Transfer Ready: ${doneCount}/${TRANSFER_ITEMS.length}</span>
            </div>
            <h3 class="text-sm font-extrabold text-slate-900 mt-1">Quaternary Escalation &amp; Inter-Facility Transfer Safety Checklist</h3>
          </div>
          <button type="button" onclick="CHBAH_MODULE.resetTransferChecklist()" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-bold">
            ↺ Reset for New Transfer
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
          <div class="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-200">
            <div class="text-[10px] font-extrabold uppercase text-indigo-800">PALF / Liver Transplant</div>
            <div class="font-extrabold text-slate-900 mt-0.5">WDGMC (Wits Donald Gordon)</div>
            <div class="text-[11px] text-slate-600">Early discuss INR ≥2.0 (uncorrected) or hepatic encephalopathy.</div>
          </div>
          <div class="p-2.5 rounded-xl bg-teal-50/70 border border-teal-200">
            <div class="text-[10px] font-extrabold uppercase text-teal-800">Complex CHD / Cardiac Surg / Subspecialty PICU</div>
            <div class="font-extrabold text-slate-900 mt-0.5">CMJAH / NMCH</div>
            <div class="text-[11px] text-slate-600">Duct-dependent CHD (PGE1 running), cardiac cath, subspecialty PICU.</div>
          </div>
          <div class="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200">
            <div class="text-[10px] font-extrabold uppercase text-amber-900">Neonatal Surgery / High-Risk Neonates (&lt;1800g or &lt;34w)</div>
            <div class="font-extrabold text-slate-900 mt-0.5">CHBAH / CMJAH / RMMCH NICU</div>
            <div class="text-[11px] text-slate-600">NEC perforation, surgical anomalies, surfactant/CPAP/NICU escalation.</div>
          </div>
        </div>

        <div class="space-y-1.5 pt-1 border-t border-slate-100">
          <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">1-Tap Inter-Facility Transfer Safety Checklist</div>
          ${TRANSFER_ITEMS.map((txt, idx) => {
            const checked = !!tState.checks[idx];
            return `
              <label class="flex items-start gap-2.5 p-2 rounded-xl border ${checked ? 'bg-emerald-50/70 border-emerald-300' : 'bg-slate-50 border-slate-200'} cursor-pointer text-xs">
                <input type="checkbox" ${checked ? 'checked' : ''} onchange="CHBAH_MODULE.toggleTransferCheck(${idx})" class="mt-0.5 w-4 h-4 accent-teal-700 shrink-0" />
                <span class="${checked ? 'line-through text-slate-500' : 'text-slate-800 font-semibold'}">${esc(txt)}</span>
              </label>
            `;
          }).join('')}
          ${!compact ? `
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-xs">
              <input type="text" value="${esc(tState.acceptingReg)}" onchange="CHBAH_MODULE.setTransferField('acceptingReg', this.value)" placeholder="Accepting registrar name" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white" />
              <input type="text" value="${esc(tState.acceptingHosp)}" onchange="CHBAH_MODULE.setTransferField('acceptingHosp', this.value)" placeholder="Receiving hospital (WDGMC/CMJAH/NMCH)" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white" />
              <input type="text" value="${esc(tState.acceptingTime)}" onchange="CHBAH_MODULE.setTransferField('acceptingTime', this.value)" placeholder="Time accepted (e.g. 14:35)" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white" />
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderAntibiogramCard() {
    const activeRot = loadRotation();
    const abg = loadAntibiogram(activeRot);
    const preset = HOSPITAL_PRESETS[activeRot] || DEFAULT_ANTIBIOGRAM;
    if (state.editingAbg) {
      return `
        <div class="rounded-2xl bg-amber-50 border border-amber-300 p-4 space-y-2.5">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-extrabold text-amber-950">✏️ Edit ${activeRot} Unit Antibiogram &amp; Local Extension Directory</h3>
            <button type="button" onclick="CHBAH_MODULE.toggleEditAbg(false)" class="text-xs font-bold text-slate-600 hover:text-slate-900">Cancel</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            <label class="block"><span class="font-bold text-slate-700">Unit / Hospital (${activeRot} Slot)</span>
              <input id="abgUnit" value="${esc(abg.unit)}" class="mt-1 w-full px-2.5 py-1.5 rounded-lg border border-amber-300 bg-white font-semibold" /></label>
            <label class="block"><span class="font-bold text-slate-700">First-Line Empiric HAI</span>
              <input id="abgHai" value="${esc(abg.haiFirstLine)}" class="mt-1 w-full px-2.5 py-1.5 rounded-lg border border-amber-300 bg-white" /></label>
            <label class="block"><span class="font-bold text-slate-700">MRSA / Vancomycin Policy</span>
              <input id="abgMrsa" value="${esc(abg.mrsaPolicy)}" class="mt-1 w-full px-2.5 py-1.5 rounded-lg border border-amber-300 bg-white" /></label>
            <label class="block"><span class="font-bold text-slate-700">Carbapenem / ESBL / CRE Escalation</span>
              <input id="abgEsbl" value="${esc(abg.esblCarbapenem)}" class="mt-1 w-full px-2.5 py-1.5 rounded-lg border border-amber-300 bg-white" /></label>
            <label class="block"><span class="font-bold text-slate-700">AMS Rounds Schedule</span>
              <input id="abgRounds" value="${esc(abg.amsRounds)}" class="mt-1 w-full px-2.5 py-1.5 rounded-lg border border-amber-300 bg-white" /></label>
            <label class="block"><span class="font-bold text-slate-700">Local Extension Directory (Micro, Pharmacy, PICU, Subspecialties)</span>
              <input id="abgExts" value="${esc(abg.keyExts)}" class="mt-1 w-full px-2.5 py-1.5 rounded-lg border border-amber-300 bg-white" /></label>
          </div>
          <div class="flex gap-2 pt-1">
            <button type="button" onclick="CHBAH_MODULE.saveAntibiogram()" class="px-3 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-extrabold">Save ${activeRot} Slot Locally</button>
            <button type="button" onclick="CHBAH_MODULE.resetAntibiogram()" class="px-3 py-1.5 rounded-lg bg-slate-200 text-slate-800 text-xs font-bold">Reset ${activeRot} to Default</button>
          </div>
        </div>
      `;
    }
    return `
      <div class="space-y-3">
        <div class="rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 p-4 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-amber-600 text-white text-[10px] font-extrabold uppercase">Wits Circuit Rotation</span>
              ${renderHospitalSwitcherPill(false)}
              <span class="px-2 py-0.5 rounded bg-slate-900 text-teal-300 text-[10px] font-extrabold">${esc(preset.profileBadge)}</span>
            </div>
            <button type="button" onclick="CHBAH_MODULE.toggleEditAbg(true)" class="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 text-[11px] font-extrabold hover:bg-amber-100">
              ✏️ Edit ${activeRot} Antibiogram &amp; Exts
            </button>
          </div>
          <div class="text-xs sm:text-sm font-extrabold text-slate-900">${esc(abg.unit)}</div>
          <div class="p-2.5 rounded-xl bg-white/80 border border-amber-200/80 text-xs text-slate-800">
            ${activeRot === 'CHBAH' ? '<span class="px-1.5 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-900 font-extrabold text-[10px] mr-1.5">CHBAH-Specific</span>' : ''}
            <strong>Operational Profile:</strong> ${esc(preset.profileSummary)}
            <div class="text-[11px] text-indigo-900 font-semibold mt-1"><strong>Escalation Triggers:</strong> ${esc(preset.escalationTriggers)}</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-800">
            <div><strong>HAI 1st-Line:</strong> ${esc(abg.haiFirstLine)}</div>
            <div><strong>MRSA Policy:</strong> ${esc(abg.mrsaPolicy)}</div>
            <div><strong>ESBL/CRE Escalation:</strong> ${esc(abg.esblCarbapenem)}</div>
            <div><strong>AMS Rounds:</strong> ${activeRot === 'CHBAH' ? '<span class="px-1.5 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-900 font-extrabold text-[10px] mr-1">CHBAH-Specific</span>' : ''}${esc(abg.amsRounds)}</div>
            <div class="md:col-span-2 text-slate-700"><strong>Local Extension Directory:</strong> ${activeRot === 'CHBAH' ? '<span class="px-1.5 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-900 font-extrabold text-[10px] mr-1">CHBAH-Specific</span>' : ''}${esc(abg.keyExts)}</div>
          </div>
        </div>
        ${renderTransferSafetyCard(false)}
      </div>
    `;
  }

  function renderProtocolsTab(data) {
    const specs = Array.from(new Set(data.protocols.map(x => x.primary_label))).sort();
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = data.protocols.filter(item => {
      if (state.specFilter !== 'all' && item.primary_label !== state.specFilter) return false;
      if (!q) return true;
      const hay = (item.title + ' ' + item.primary_label + ' ' + item.secondary_label + ' ' + item.source_tag + ' ' +
        item.key_rules.join(' ') + ' ' + item.red_flags.join(' ') + ' ' + (item.wits_tertiary_note || '')).toLowerCase();
      return hay.includes(q);
    });

    return `
      <div class="space-y-4">
        ${renderAntibiogramCard()}
        <div class="rounded-2xl bg-white border border-slate-200 p-3.5 shadow-xs flex flex-wrap items-center gap-2.5">
          <input type="search" value="${esc(state.searchQuery)}" oninput="CHBAH_MODULE.setSearch(this.value)"
            placeholder="Filter CHBAH 2024 protocols, drug doses, labs, ext 8755, Alteplase, Monogen..."
            class="flex-1 min-w-[220px] px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-teal-500" />
          <select onchange="CHBAH_MODULE.setSpecFilter(this.value)" class="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50">
            <option value="all">All Specialties (${data.protocols.length})</option>
            ${specs.map(s => `<option value="${esc(s)}" ${state.specFilter === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
          </select>
          <span class="text-xs font-bold text-slate-500">${filtered.length} matching</span>
        </div>

        <div class="grid grid-cols-1 gap-3">
          ${filtered.map(item => {
            const isOpen = state.openProtId === item.id || filtered.length <= 3;
            return `
              <div id="prot-${esc(item.id)}" class="rounded-2xl bg-white border ${isOpen ? 'border-teal-400 shadow-md' : 'border-slate-200 hover:border-slate-300'} overflow-hidden transition">
                <button type="button" onclick="CHBAH_MODULE.toggleProtocol('${esc(item.id)}')"
                  class="w-full p-4 text-left flex flex-wrap items-start justify-between gap-2 bg-slate-50/70 hover:bg-slate-50">
                  <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span class="px-2 py-0.5 rounded bg-teal-100 text-teal-900 text-[10px] font-extrabold uppercase">${esc(item.primary_label)}</span>
                      <span class="px-2 py-0.5 rounded bg-slate-200 text-slate-700 text-[10px] font-bold">${esc(item.secondary_label)}</span>
                      <span class="px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 text-[10px] font-bold">${esc(item.asset_type)}</span>
                      ${item.protocol_update ? `<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-extrabold">PROTOCOL UPDATE</span>` : ''}
                    </div>
                    <h3 class="text-sm sm:text-base font-extrabold text-slate-900">${esc(item.title)}</h3>
                    <div class="text-[11px] font-semibold text-slate-500">${linkCite(item.source_tag)}</div>
                  </div>
                  <span class="text-xs font-extrabold text-teal-700 shrink-0">${isOpen ? 'Hide ▲' : 'Open ▼'}</span>
                </button>
                ${isOpen ? `
                  <div class="p-4 border-t border-slate-100 space-y-3 text-xs sm:text-sm text-slate-800">
                    ${item.protocol_update ? `
                      <div class="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs font-bold">
                        🔄 ${esc(item.protocol_update)}
                      </div>` : ''}
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">Clinical Protocol &amp; Exact Dosing</div>
                      <button type="button" onclick="if(window.MINDMAP_MODULE)MINDMAP_MODULE.openFromDom(document.querySelector('#prot-${esc(item.id)} h3')?.textContent || 'CHBAH 2024 Protocol', '#prot-${esc(item.id)}', 'CHBAH (Bara) 2024')" class="px-3 py-1.5 min-h-[44px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold">View as Mind Map</button>
                    </div>
                    <div>
                      <ul class="space-y-1.5 list-disc pl-5">
                        ${item.key_rules.map(r => {
                          const isChbahOnly = /ext\s*(8755|8003)|Ward\s*36A|Ward\s*39\s*(Sleepover|GEU)|PSSW|CHBAH AMS Rounds|Half-strength Hydrol/i.test(r);
                          const badge = isChbahOnly ? '<span class="inline-block mr-1.5 px-1.5 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-900 font-extrabold text-[10px] align-middle" title="CHBAH-local extension or ward flow — adapt for CMJAH/RMMCH rotations">CHBAH-Specific</span>' : '';
                          return `<li class="leading-relaxed">${badge}${linkCite(r)}</li>`;
                        }).join('')}
                      </ul>
                    </div>
                    ${item.red_flags && item.red_flags.length ? `
                      <div class="p-3 rounded-xl bg-red-50 border border-red-200 space-y-1">
                        <div class="text-[11px] font-extrabold uppercase tracking-wider text-red-800">⚠️ High-Yield Red Flags &amp; Do-Not-Miss Traps</div>
                        ${item.red_flags.map(rf => `<div class="text-xs text-red-950 font-semibold">• ${esc(rf)}</div>`).join('')}
                      </div>` : ''}
                    ${item.wits_tertiary_note ? `
                      <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200">
                        <div class="flex flex-wrap items-center gap-2">
                          <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-900">🏥 Wits / CHBAH Tertiary Escalation Note</div>
                          ${/ext\s*(8755|8003)|Ward\s*36A|Ward\s*39\s*(Sleepover|GEU)|CHBAH-specific/i.test(item.wits_tertiary_note || '') ? '<span class="px-1.5 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-900 font-extrabold text-[10px]" title="CHBAH-local extension or ward flow — adapt for CMJAH/RMMCH rotations">CHBAH-Specific</span>' : ''}
                        </div>
                        <div class="text-xs text-indigo-950 mt-0.5">${esc(item.wits_tertiary_note)}</div>
                      </div>` : ''}
                    ${renderFooter([{ ref: item.source_tag, pages: item.source_tag }], 'Source Document(s) for This Protocol')}
                    ${item.cross_links && item.cross_links.length ? `
                      <div class="flex flex-wrap items-center gap-1.5 pt-1">
                        <span class="text-[11px] font-extrabold text-slate-500">Cross-Links:</span>
                        ${item.cross_links.map(cl => `
                          <button type="button" onclick="CHBAH_MODULE.jumpCrossLink('${esc(cl)}')"
                            class="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-teal-100 text-slate-700 hover:text-teal-900 text-[11px] font-bold border border-slate-200">
                            🔗 ${esc(cl)}
                          </button>
                        `).join('')}
                      </div>` : ''}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderCalculatorsTab(data) {
    const f = state.flags;
    const activeWt = getActiveWeight();
    const fl = CALC_ENGINE.calcSafeFluids(activeWt, f);
    const sc = CALC_ENGINE.calcSchwartz(state.calcHt, state.calcScr, state.calcScrUnit, f);
    const va = CALC_ENGINE.calcVasoactive(activeWt, state.vasoDrug, state.vasoStrength, state.vasoDose);
    const dk = CALC_ENGINE.calcDkaElectrolytes(activeWt, state.dkaNa, state.dkaGlu, state.dkaK);
    const hf = CALC_ENGINE.calcHfnc(activeWt, state.hfncFio2);
    const tbl = data.reference_tables[state.refTableKey] || data.reference_tables.iv_fluids;

    const flagDefs = [
      { k: 'sam', label: 'SAM (Malnutrition)' },
      { k: 'dka', label: 'DKA' },
      { k: 'aki', label: 'Oliguric AKI' },
      { k: 'cardiac', label: 'Cardiac Failure / Shock' },
      { k: 'meningitis', label: 'Meningitis / SIADH / PALF' },
      { k: 'neonate', label: 'Neonate (<28d)' }
    ];

    return `
      <div class="space-y-4">
        <!-- Active Pre-Calculation Clinical Safety Guardrail Bar -->
        <div class="rounded-2xl bg-rose-950 text-white p-4 border-2 border-rose-500/70 shadow-md">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div>
              <div class="text-xs font-extrabold uppercase tracking-wider text-rose-300">🛡️ Hard-Wired Pre-Calculation Safety Guardrails</div>
              <div class="text-xs text-rose-100">Toggle active clinical conditions BEFORE calculating — fluid boluses, maintenance rates, &amp; eGFR automatically lock to CHBAH 2024 safety limits.</div>
            </div>
            <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-xl">
              <label class="text-xs font-bold text-rose-100">Patient Weight (kg):</label>
              <input type="text" inputmode="decimal" step="0.1" min="0.3" max="150" value="${esc(activeWt)}" placeholder="Enter kg"
                onchange="CHBAH_MODULE.setCalcField('calcWt', this.value)"
                class="w-20 px-2 py-1 rounded-lg bg-white text-slate-900 text-xs font-extrabold" />
              <button type="button" onclick="CHBAH_MODULE.clearPatient()" class="px-2 py-1 rounded-lg bg-rose-700 hover:bg-rose-600 text-white text-[10px] font-extrabold">Clear</button>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            ${flagDefs.map(fd => `
              <button type="button" onclick="CHBAH_MODULE.toggleFlag('${fd.k}')"
                class="px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${f[fd.k]
                  ? 'bg-rose-500 text-white border-white shadow-sm'
                  : 'bg-white/10 text-rose-100 border-rose-400/40 hover:bg-white/20'}">
                ${f[fd.k] ? '🔒 ' : '○ '}${esc(fd.label)}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <!-- Calc 1: Safety-Gated Fluid & Resuscitation -->
          <div class="rounded-2xl bg-white border ${fl.locked ? 'border-rose-400 ring-2 ring-rose-100' : 'border-slate-200'} p-4 space-y-2.5 shadow-xs">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-extrabold text-slate-900">1. Safety-Gated Fluid &amp; Resuscitation Engine</h3>
              <span class="text-[10px] font-extrabold px-2 py-0.5 rounded ${fl.locked ? 'bg-rose-100 text-rose-800' : 'bg-teal-100 text-teal-800'}">
                ${fl.locked ? 'SAFETY LOCK ACTIVE' : 'STANDARD'}
              </span>
            </div>
            ${fl.valid ? `
              ${fl.warnings.map(w => `<div class="p-2 rounded-lg bg-red-600 text-white text-xs font-extrabold">🚨 ${esc(w)}</div>`).join('')}
              ${fl.locked ? `<div class="p-2.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 text-xs font-extrabold">🔒 ${esc(fl.lockReason)}</div>` : ''}
              <div class="grid grid-cols-2 gap-2 text-xs">
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="text-[10px] font-bold text-slate-500 uppercase">Active Maintenance Rate</div>
                  <div class="text-lg font-extrabold text-teal-800">${fl.maintHr} mL/h</div>
                  <div class="text-[11px] text-slate-600">${fl.maintDay} mL/day (100% H-S: ${fl.baseHr} mL/h)</div>
                </div>
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="text-[10px] font-bold text-slate-500 uppercase">Fluid Choice</div>
                  <div class="text-xs font-bold text-slate-800 mt-0.5">${esc(fl.fluidChoice)}</div>
                </div>
              </div>
              <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
                <strong>Shock / Bolus Protocol:</strong> ${esc(fl.bolusText)}
              </div>
              <div class="text-[11px] font-semibold text-slate-500">${linkCite(fl.citation)}</div>
            ` : `<div class="text-xs text-rose-700 font-bold">${esc(fl.error)}</div>`}
          </div>

          <!-- Calc 2: Revised Schwartz eGFR + AKI/SAM Guardrail -->
          <div class="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5 shadow-xs">
            <h3 class="text-sm font-extrabold text-slate-900">2. Revised Schwartz eGFR &amp; TDM Guardrail</h3>
            <div class="grid grid-cols-3 gap-2 text-xs">
              <label class="block"><span class="font-bold text-slate-600">Height (cm)</span>
                <input type="text" inputmode="decimal" step="0.5" value="${esc(state.calcHt)}" onchange="CHBAH_MODULE.setCalcField('calcHt', this.value)"
                  class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold" /></label>
              <label class="block"><span class="font-bold text-slate-600">Serum Cr</span>
                <input type="text" inputmode="decimal" step="0.1" value="${esc(state.calcScr)}" onchange="CHBAH_MODULE.setCalcField('calcScr', this.value)"
                  class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold" /></label>
              <label class="block"><span class="font-bold text-slate-600">Unit</span>
                <select onchange="CHBAH_MODULE.setCalcField('calcScrUnit', this.value)" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold bg-slate-50">
                  <option value="umol" ${state.calcScrUnit === 'umol' ? 'selected' : ''}>µmol/L (SA SI)</option>
                  <option value="mgdl" ${state.calcScrUnit === 'mgdl' ? 'selected' : ''}>mg/dL (US)</option>
                </select></label>
            </div>
            ${sc.valid ? `
              <div class="p-3 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-between">
                <div>
                  <div class="text-[10px] font-bold text-teal-800 uppercase">Estimated GFR (k = ${sc.k})</div>
                  <div class="text-xl font-extrabold text-teal-950">${sc.egfr} mL/min/1.73m²</div>
                </div>
                <div class="text-xs font-bold text-teal-900 text-right max-w-[55%]">${esc(sc.stage)}</div>
              </div>
              ${sc.alerts.map(a => `<div class="p-2 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 text-xs font-bold">⚠️ ${esc(a)}</div>`).join('')}
              <div class="p-2 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950"><strong>${esc(sc.typoNote)}</strong></div>
            ` : `<div class="text-xs text-rose-700 font-bold">${esc(sc.error)}</div>`}
          </div>

          <!-- Calc 3: CHBAH Vasoactive SS/DS/QS Dilution Calculator -->
          <div class="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5 shadow-xs">
            <h3 class="text-sm font-extrabold text-slate-900">3. CHBAH Vasoactive Dilution Calculator (p. 228)</h3>
            <div class="grid grid-cols-3 gap-2 text-xs">
              <label class="block"><span class="font-bold text-slate-600">Drug</span>
                <select onchange="CHBAH_MODULE.setCalcField('vasoDrug', this.value)" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold bg-slate-50">
                  <option value="epinephrine" ${state.vasoDrug === 'epinephrine' ? 'selected' : ''}>Epinephrine</option>
                  <option value="norepinephrine" ${state.vasoDrug === 'norepinephrine' ? 'selected' : ''}>Norepinephrine</option>
                  <option value="dobutamine" ${state.vasoDrug === 'dobutamine' ? 'selected' : ''}>Dobutamine</option>
                </select></label>
              <label class="block"><span class="font-bold text-slate-600">Strength</span>
                <select onchange="CHBAH_MODULE.setCalcField('vasoStrength', this.value)" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold bg-slate-50">
                  <option value="SS" ${state.vasoStrength === 'SS' ? 'selected' : ''}>Single (SS)</option>
                  <option value="DS" ${state.vasoStrength === 'DS' ? 'selected' : ''}>Double (DS)</option>
                  <option value="QS" ${state.vasoStrength === 'QS' ? 'selected' : ''}>Quad (QS)</option>
                </select></label>
              <label class="block"><span class="font-bold text-slate-600">mcg/kg/min</span>
                <input type="text" inputmode="decimal" step="0.05" min="0.01" value="${esc(state.vasoDose)}" onchange="CHBAH_MODULE.setCalcField('vasoDose', this.value)"
                  class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold" /></label>
            </div>
            ${va.valid ? `
              <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-between">
                <div>
                  <div class="text-[10px] font-bold text-indigo-800 uppercase">Infusion Rate (${esc(va.drugLabel)})</div>
                  <div class="text-xl font-extrabold text-indigo-950">${va.mlHr} mL/h</div>
                </div>
                <div class="text-xs font-bold text-indigo-900 text-right">${esc(va.prep)}</div>
              </div>
              ${va.alerts.map(a => `<div class="p-2 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 text-xs font-extrabold">🚨 ${esc(a)}</div>`).join('')}
              <div class="p-2 rounded-lg bg-red-50 border border-red-200 text-[11px] font-extrabold text-red-900">⚠️ HIGH-ALERT INFUSION: Independent 2-person calculation &amp; pump rate check required before starting.</div>
              <div class="text-[11px] font-semibold text-slate-600">${esc(va.sepsisNote)}</div>
            ` : `<div class="text-xs text-rose-700 font-bold">${esc(va.error)}</div>`}
          </div>

          <!-- Calc 4: DKA & 20 mL K+ Rider Calculator -->
          <div class="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5 shadow-xs">
            <h3 class="text-sm font-extrabold text-slate-900">4. DKA, ISPAD Cap &amp; 20 mL K+ Rider (pp. 105–158)</h3>
            <div class="grid grid-cols-3 gap-2 text-xs">
              <label class="block"><span class="font-bold text-slate-600">Measured Na</span>
                <input type="text" inputmode="decimal" step="1" value="${esc(state.dkaNa)}" onchange="CHBAH_MODULE.setCalcField('dkaNa', this.value)"
                  class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold" /></label>
              <label class="block"><span class="font-bold text-slate-600">Glucose (mmol/L)</span>
                <input type="text" inputmode="decimal" step="0.5" value="${esc(state.dkaGlu)}" onchange="CHBAH_MODULE.setCalcField('dkaGlu', this.value)"
                  class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold" /></label>
              <label class="block"><span class="font-bold text-slate-600">Serum K+</span>
                <input type="text" inputmode="decimal" step="0.1" value="${esc(state.dkaK)}" onchange="CHBAH_MODULE.setCalcField('dkaK', this.value)"
                  class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold" /></label>
            </div>
            ${dk.valid ? `
              <div class="grid grid-cols-3 gap-2 text-xs">
                <div class="p-2 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="text-[10px] font-bold text-slate-500">Corrected Na</div>
                  <div class="text-base font-extrabold text-slate-900">${dk.corrNa} mmol/L</div>
                </div>
                <div class="p-2 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="text-[10px] font-bold text-slate-500">Eff. Osmolality</div>
                  <div class="text-base font-extrabold ${dk.hhsFlag ? 'text-rose-700' : 'text-slate-900'}">${dk.effOsm} mOsm</div>
                </div>
                <div class="p-2 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="text-[10px] font-bold text-slate-500">ISPAD Max Drip</div>
                  <div class="text-base font-extrabold text-teal-800">${dk.ispadCap.maxMlHr} mL/h</div>
                </div>
              </div>
              <div class="text-xs p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-950">
                <strong>DKA K+ Tier:</strong> ${esc(dk.kTier)}<br/>
                <strong>20 mL K+ Rider (if K &lt;2.5, ECG monitor):</strong> Draw <strong>${dk.kRider.kcl10Ml} mL</strong> of 10% KCl (2 mmol/mL) + ${dk.kRider.d5wMl} mL 5% DW → infuse @ <strong>5 mL/h × 4h</strong> (0.3 mmol/kg/h).<br/>
                <strong>Cerebral Oedema Rescue:</strong> ${esc(dk.cerebralOedema.hts)} OR ${esc(dk.cerebralOedema.mannitol)}.
              </div>
            ` : ''}
          </div>

          <!-- Calc 5: HFNC Airvo 2 Calculator -->
          <div class="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5 shadow-xs lg:col-span-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-extrabold text-slate-900">5. HFNC Airvo 2 Flow, Circuit &amp; Intubation Trigger (pp. 27, 137–139)</h3>
              <div class="flex items-center gap-2 text-xs">
                <span class="font-bold text-slate-600">Current FiO2 (%):</span>
                <input type="text" inputmode="decimal" min="21" max="100" step="5" value="${esc(state.hfncFio2)}" onchange="CHBAH_MODULE.setCalcField('hfncFio2', this.value)"
                  class="w-20 px-2 py-1 rounded-lg border border-slate-300 font-extrabold" />
              </div>
            </div>
            ${hf.valid ? `
              <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                <div class="p-2.5 rounded-xl bg-teal-50 border border-teal-200">
                  <div class="text-[10px] font-bold text-teal-800 uppercase">Target HFNC Flow (${activeWt || '—'} kg)</div>
                  <div class="text-xl font-extrabold text-teal-950">${hf.flow} L/min</div>
                </div>
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 md:col-span-2">
                  <div class="text-[10px] font-bold text-slate-500 uppercase">Circuit &amp; Prong Size</div>
                  <div class="text-xs font-extrabold text-slate-900 mt-0.5">${esc(hf.circuit)}</div>
                  <div class="text-[11px] text-slate-600 mt-0.5">${esc(hf.humidifier)}</div>
                </div>
              </div>
              ${hf.intubateAlert ? `
                <div class="p-3 rounded-xl bg-red-600 text-white text-xs font-extrabold">
                  🚨 HARD-WIRED INTUBATION TRIGGER: FiO2 ${state.hfncFio2}% EXCEEDS 60% LIMIT! CHBAH Airvo 2 Protocol (p. 139): If FiO2 &gt;60% is needed to maintain SpO2 &gt;92%, DO NOT linger on HFNC — prepare for NIV / Intubation immediately!
                </div>
              ` : `<div class="text-[11px] font-semibold text-slate-600">${esc(hf.reviewNote)}</div>`}
            ` : ''}
          </div>
        </div>

        ${renderFooter([
          { ref: '[CHBAH | 2024 | AKI | p. 23]', pages: 'Ch. 1 AKI p. 23' },
          { ref: '[CHBAH | 2024 | DKA | p. 107]', pages: 'Ch. 19 DKA pp. 103–112' },
          { ref: '[CHBAH | 2024 | SAM | p. 178]', pages: 'Ch. 37 SAM p. 178' },
          { ref: '[CHBAH | 2024 | Sepsis | p. 228]', pages: 'Ch. 50 Vasoactive Dilutions p. 228' },
          { ref: '[NDoH Sono | Apr 2024 | p. 21]', pages: 'ELBW 5% DW vs ≥1000g Neonatalyte p. 21' }
        ], 'Source Documents for Safety-Gated Calculators')}

        <!-- Reference Comparison Charts -->
        <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-extrabold text-slate-900">📊 High-Yield Clinical Reference Charts</h3>
            <div class="flex flex-wrap gap-1.5">
              ${Object.keys(data.reference_tables).map(k => `
                <button type="button" onclick="CHBAH_MODULE.setRefTable('${k}')"
                  class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold border ${state.refTableKey === k
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">
                  ${esc(k.replace('_', ' ').toUpperCase())}
                </button>
              `).join('')}
            </div>
          </div>
          <div class="text-xs font-extrabold text-teal-900">${linkCite(tbl.title)}</div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead>
                <tr class="bg-slate-100 text-slate-700">
                  ${tbl.headers.map(h => `<th class="p-2 border border-slate-200 font-extrabold">${esc(h)}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${tbl.rows.map(row => `
                  <tr class="odd:bg-white even:bg-slate-50/70">
                    ${row.map((cell, i) => `<td class="p-2 border border-slate-200 ${i === 0 ? 'font-extrabold text-slate-900' : 'text-slate-700'}">${esc(cell)}</td>`).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderMcqsTab(data) {
    const specs = Array.from(new Set(data.mcqs.map(x => x.primary_label))).sort();
    const list = state.mcqFilter === 'all' ? data.mcqs : data.mcqs.filter(m => m.primary_label === state.mcqFilter);
    let answered = 0, correct = 0;
    data.mcqs.forEach(m => {
      if (state.mcqAnswers[m.id]) {
        answered++;
        if (state.mcqAnswers[m.id] === m.correct_key) correct++;
      }
    });
    const dist = data.meta.mcq_answer_distribution || { A: 10, B: 10, C: 10, D: 10 };

    return `
      <div class="space-y-4">
        <div class="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-sm font-extrabold text-slate-900">CHBAH 2024 + NDoH + Nuttall + WHO Balanced MCQ Bank</div>
            <div class="text-xs text-slate-600 mt-0.5">
              Strict Anti-Skew Distribution: <strong>A=${dist.A} (25%) • B=${dist.B} (25%) • C=${dist.C} (25%) • D=${dist.D} (25%)</strong> — Full per-option rationales &amp; exact page citations.
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-3 py-1 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-xs font-extrabold">Score: ${correct}/${answered} answered</span>
            <select onchange="CHBAH_MODULE.setMcqFilter(this.value)" class="px-2.5 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50">
              <option value="all">All Specialties (${data.mcqs.length})</option>
              ${specs.map(s => `<option value="${esc(s)}" ${state.mcqFilter === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
            </select>
            ${answered > 0 ? `<button type="button" onclick="CHBAH_MODULE.resetMcqs()" class="px-2.5 py-1.5 rounded-xl bg-slate-100 text-xs font-bold text-slate-700 hover:bg-slate-200">Reset</button>` : ''}
          </div>
        </div>

        <div class="space-y-3">
          ${list.map((m, idx) => {
            const chosen = state.mcqAnswers[m.id];
            return `
              <div class="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 shadow-xs">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="px-2 py-0.5 rounded bg-slate-900 text-white text-[10px] font-extrabold">Q${idx + 1}</span>
                    <span class="px-2 py-0.5 rounded bg-teal-100 text-teal-900 text-[10px] font-extrabold">${esc(m.primary_label)}</span>
                    <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">${esc(m.secondary_label)}</span>
                  </div>
                  <span class="text-[11px] font-semibold text-slate-500">${linkCite(m.source_tag)}</span>
                </div>
                <div class="text-sm font-bold text-slate-900 leading-relaxed">${esc(m.stem)}</div>
                <div class="grid grid-cols-1 gap-2">
                  ${['A', 'B', 'C', 'D'].map(letter => {
                    let cls = 'bg-slate-50 border-slate-200 hover:border-teal-400 text-slate-800';
                    if (chosen) {
                      if (letter === m.correct_key) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                      else if (letter === chosen) cls = 'bg-rose-50 border-rose-500 text-rose-950';
                      else cls = 'bg-slate-50/60 border-slate-200 text-slate-500';
                    }
                    return `
                      <button type="button" onclick="CHBAH_MODULE.answerMcq('${esc(m.id)}', '${letter}')"
                        class="w-full text-left p-2.5 rounded-xl border text-xs sm:text-sm transition flex items-start gap-2.5 ${cls}">
                        <span class="px-2 py-0.5 rounded-md bg-white border border-slate-300 text-xs font-extrabold shrink-0">${letter}</span>
                        <span>${esc(m.options[letter])}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
                ${chosen ? `
                  <div class="p-3 rounded-xl ${chosen === m.correct_key ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'} border text-xs space-y-1.5">
                    <div class="font-extrabold ${chosen === m.correct_key ? 'text-emerald-900' : 'text-amber-950'}">
                      ${chosen === m.correct_key ? '✅ Correct' : `❌ Incorrect — Correct Answer: ${m.correct_key}`} • ${linkCite(m.source_tag)}
                    </div>
                    <div class="text-slate-800"><strong>Why ${m.correct_key} is right:</strong> ${esc(m.explanation_correct)}</div>
                    <div class="pt-1 border-t border-slate-200/80 space-y-1 text-slate-700">
                      ${Object.keys(m.distractor_rationales).sort().map(dk => `
                        <div><strong>Why ${dk} is wrong:</strong> ${esc(m.distractor_rationales[dk])}</div>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderFlashcardsTab(data) {
    const specs = Array.from(new Set(data.flashcards.map(x => x.primary_label))).sort();
    const deck = state.fcFilter === 'all' ? data.flashcards : data.flashcards.filter(c => c.primary_label === state.fcFilter);
    const idx = Math.min(state.fcIndex, Math.max(0, deck.length - 1));
    const card = deck[idx];
    const mastered = loadMastered();
    const masteredCount = data.flashcards.filter(c => mastered[c.id]).length;

    return `
      <div class="space-y-4">
        <div class="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-sm font-extrabold text-slate-900">Active-Recall Flashcard Deck (${deck.length} cards)</div>
            <div class="text-xs text-slate-600">Mastered: <strong>${masteredCount}/${data.flashcards.length}</strong> • Tap card to flip</div>
          </div>
          <select onchange="CHBAH_MODULE.setFcFilter(this.value)" class="px-2.5 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50">
            <option value="all">All Specialties (${data.flashcards.length})</option>
            ${specs.map(s => `<option value="${esc(s)}" ${state.fcFilter === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
          </select>
        </div>

        ${card ? `
          <div class="max-w-2xl mx-auto space-y-3">
            <div onclick="CHBAH_MODULE.flipFc()"
              class="cursor-pointer rounded-3xl p-6 sm:p-8 min-h-[220px] flex flex-col justify-between shadow-md border-2 transition ${state.fcFlipped
                ? 'bg-teal-950 text-white border-teal-500'
                : 'bg-white text-slate-900 border-slate-200 hover:border-teal-400'}">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap gap-1.5">
                  <span class="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${state.fcFlipped ? 'bg-teal-500/30 text-teal-200' : 'bg-teal-100 text-teal-900'}">${esc(card.primary_label)}</span>
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold ${state.fcFlipped ? 'bg-white/10 text-slate-200' : 'bg-slate-100 text-slate-700'}">${esc(card.secondary_label)}</span>
                </div>
                <span class="text-xs font-extrabold ${state.fcFlipped ? 'text-teal-300' : 'text-slate-400'}">Card ${idx + 1} / ${deck.length}</span>
              </div>
              <div class="my-5 text-base sm:text-lg font-extrabold leading-relaxed">
                ${state.fcFlipped ? linkCite(card.back) : esc(card.front)}
              </div>
              <div class="flex items-center justify-between text-[11px] font-bold ${state.fcFlipped ? 'text-teal-300' : 'text-slate-400'}">
                <span>${state.fcFlipped ? 'ANSWER & SOURCE CITATION' : 'CLINICAL CUE — TAP TO REVEAL ANSWER'}</span>
                <span>${mastered[card.id] ? '✅ Mastered' : '○ Studying'}</span>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2">
              <button type="button" onclick="CHBAH_MODULE.stepFc(-1)" class="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-900 text-xs font-extrabold">← Previous</button>
              <div class="flex gap-2">
                <button type="button" onclick="CHBAH_MODULE.toggleFcMastered('${esc(card.id)}')"
                  class="px-4 py-2 rounded-xl text-xs font-extrabold ${mastered[card.id] ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-900 border border-emerald-300'}">
                  ${mastered[card.id] ? '✅ Mastered' : 'Mark Mastered'}
                </button>
                <button type="button" onclick="CHBAH_MODULE.flipFc()" class="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-extrabold">Flip Card</button>
              </div>
              <button type="button" onclick="CHBAH_MODULE.stepFc(1)" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold">Next →</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderAuditTab(data) {
    return `
      <div class="space-y-4">
        <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-3">
          <div>
            <h3 class="text-sm sm:text-base font-extrabold text-slate-900">🔄 Version &amp; Conflict Audit ([PROTOCOL UPDATE] Log)</h3>
            <p class="text-xs text-slate-600">Every clinical conflict between newer SA Paediatric STG Jul 2026 / CHBAH 2024 / NDoH Sono Apr 2024 and older WHO 2013 / Nuttall MIMS 2014 / Nov 2022 drafts.</p>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead>
                <tr class="bg-slate-900 text-white">
                  <th class="p-2.5 border border-slate-700">Topic</th>
                  <th class="p-2.5 border border-slate-700">Superseded / Old Rule</th>
                  <th class="p-2.5 border border-slate-700">Active SA / CHBAH Rule [PROTOCOL UPDATE]</th>
                  <th class="p-2.5 border border-slate-700">Bedside Impact</th>
                </tr>
              </thead>
              <tbody>
                ${data.protocol_updates.map(u => `
                  <tr class="odd:bg-white even:bg-slate-50">
                    <td class="p-2.5 border border-slate-200 font-extrabold text-slate-900">${esc(u.topic)}<div class="text-[10px] text-teal-700 font-bold mt-0.5">${esc(u.specialty)}</div></td>
                    <td class="p-2.5 border border-slate-200 text-slate-600 line-through decoration-rose-400/70">${linkCite(u.old_rule)}</td>
                    <td class="p-2.5 border border-slate-200 text-emerald-950 font-semibold bg-emerald-50/40">${linkCite(u.new_rule)}</td>
                    <td class="p-2.5 border border-slate-200 text-slate-800">${esc(u.impact)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-2.5">
          <h3 class="text-sm font-extrabold text-slate-900">✅ Zero-Omission Source Coverage Audit</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            ${data.sources.map(s => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div class="font-extrabold text-slate-900">${esc(s.title)}</div>
                <div class="text-slate-600 mt-0.5">${esc(s.edition)}</div>
                <div class="mt-1 inline-block px-2 py-0.5 rounded bg-teal-100 text-teal-900 text-[10px] font-extrabold">${esc(s.status)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderView() {
    const data = getData();
    let body = '';
    if (state.subtab === 'protocols') body = renderProtocolsTab(data);
    else if (state.subtab === 'calculators') body = renderCalculatorsTab(data);
    else if (state.subtab === 'mcqs') body = renderMcqsTab(data);
    else if (state.subtab === 'flashcards') body = renderFlashcardsTab(data);
    else body = renderAuditTab(data);

    return `<div id="chbahModuleRoot" class="space-y-4 max-w-6xl mx-auto pb-8">${renderHeader(data)}${body}</div>`;
  }

  window.CHBAH_MODULE = {
    renderView,
    setSubtab(tab) { state.subtab = tab; rerender(); },
    setSpecFilter(v) { state.specFilter = v; rerender(); },
    setSearch(v) { state.searchQuery = v; rerender(); },
    toggleProtocol(id) { state.openProtId = state.openProtId === id ? null : id; rerender(); },
    openProtocolById(id) {
      state.subtab = 'protocols';
      state.specFilter = 'all';
      state.searchQuery = '';
      state.openProtId = id;
      rerender();
      setTimeout(() => {
        const el = document.getElementById('prot-' + id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    },
    jumpCrossLink(target) {
      const data = getData();
      if (data.protocols.some(p => p.id === target)) {
        this.openProtocolById(target);
      } else if (typeof window.setView === 'function') {
        window.setView(target);
      }
    },
    toggleFlag(k) { state.flags[k] = !state.flags[k]; rerender(); },
    setCalcField(k, v) { state[k] = v; rerender(); },
    setRefTable(k) { state.refTableKey = k; rerender(); },
    setMcqFilter(v) { state.mcqFilter = v; rerender(); },
    answerMcq(id, letter) { state.mcqAnswers[id] = letter; rerender(); },
    resetMcqs() { state.mcqAnswers = {}; rerender(); },
    setFcFilter(v) { state.fcFilter = v; state.fcIndex = 0; state.fcFlipped = false; rerender(); },
    flipFc() { state.fcFlipped = !state.fcFlipped; rerender(); },
    stepFc(delta) {
      const data = getData();
      const deck = state.fcFilter === 'all' ? data.flashcards : data.flashcards.filter(c => c.primary_label === state.fcFilter);
      if (!deck.length) return;
      state.fcIndex = (state.fcIndex + delta + deck.length) % deck.length;
      state.fcFlipped = false;
      rerender();
    },
    toggleFcMastered(id) {
      const m = loadMastered();
      m[id] = !m[id];
      saveMastered(m);
      rerender();
    },
    toggleEditAbg(val) { state.editingAbg = !!val; rerender(); },
    setRotation(code) {
      if (!HOSPITAL_PRESETS[code]) return;
      try { localStorage.setItem(LS_ROTATION, code); } catch (_) {}
      state.editingAbg = false;
      rerender();
      if (window.WARD_BEDS_MODULE && typeof window.WARD_BEDS_MODULE.notifyChange === 'function' && !document.getElementById('chbahModuleRoot')) {
        window.WARD_BEDS_MODULE.notifyChange();
      }
    },
    getRotation() { return loadRotation(); },
    getHospitalPreset(code) { return HOSPITAL_PRESETS[code || loadRotation()] || DEFAULT_ANTIBIOGRAM; },
    loadAntibiogram(code) { return loadAntibiogram(code); },
    renderHospitalSwitcherPill,
    renderTransferSafetyCard,
    toggleTransferCheck(idx) {
      const t = loadTransferState();
      t.checks[idx] = !t.checks[idx];
      saveTransferState(t);
      rerender();
      if (!document.getElementById('chbahModuleRoot') && window.WARD_BEDS_MODULE && typeof window.WARD_BEDS_MODULE.notifyChange === 'function') {
        window.WARD_BEDS_MODULE.notifyChange();
      }
    },
    setTransferField(field, val) {
      const t = loadTransferState();
      t[field] = val;
      saveTransferState(t);
    },
    resetTransferChecklist() {
      saveTransferState({ checks: {}, acceptingReg: '', acceptingHosp: '', acceptingTime: '' });
      rerender();
      if (!document.getElementById('chbahModuleRoot') && window.WARD_BEDS_MODULE && typeof window.WARD_BEDS_MODULE.notifyChange === 'function') {
        window.WARD_BEDS_MODULE.notifyChange();
      }
    },
    saveAntibiogram() {
      const rot = loadRotation();
      const base = HOSPITAL_PRESETS[rot] || DEFAULT_ANTIBIOGRAM;
      const obj = {
        unit: (document.getElementById('abgUnit') || {}).value || base.unit,
        haiFirstLine: (document.getElementById('abgHai') || {}).value || base.haiFirstLine,
        mrsaPolicy: (document.getElementById('abgMrsa') || {}).value || base.mrsaPolicy,
        esblCarbapenem: (document.getElementById('abgEsbl') || {}).value || base.esblCarbapenem,
        amsRounds: (document.getElementById('abgRounds') || {}).value || base.amsRounds,
        keyExts: (document.getElementById('abgExts') || {}).value || base.keyExts
      };
      try { localStorage.setItem(LS_ANTIBIOGRAM + '_' + rot, JSON.stringify(obj)); } catch (_) {}
      state.editingAbg = false;
      rerender();
    },
    resetAntibiogram() {
      const rot = loadRotation();
      try {
        localStorage.removeItem(LS_ANTIBIOGRAM + '_' + rot);
        if (rot === 'CHBAH') localStorage.removeItem(LS_ANTIBIOGRAM);
      } catch (_) {}
      state.editingAbg = false;
      rerender();
    }
  };
})();
