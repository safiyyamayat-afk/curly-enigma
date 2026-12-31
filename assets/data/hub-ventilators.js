/* ==========================================================================
   Mayat Study Hub v23.1 — SA Paediatric & Neonatal Ventilator Knowledge Dataset
   Source Hierarchy:
     1. PRIMARY AUTHORITY (South African):
        - Dr Robin Saggers: "Neonatal Ventilation: Latest Updates" (SA Neonatal Fellow)
        - Dr Despina Demopoulos: "Ventilating Children — A Quick Recap" (SA Paed Intensivist)
        - SA Paediatric Hospital Level STG & EML, Ch. 23: Paediatric Intensive Care (2023)
        - Mogane, Leballo & Motshabi-Chakane: Ch. 13 "The Paediatric Airway & Intubation"
          (Paediatric Anaesthesia for Southern Africa)
        - Dr Baljit Cheema (UCT) & Dr Beyra Rossouw (RCWMCH):
          "Non-Invasive Ventilation during Paediatric Retrieval: A Systematised Review" (2017)
        - Local Hub Datasets: hub-stg-eml.js, hub-apls.js, hub-dosing-formulary.js
     2. SECONDARY EDUCATIONAL DEPTH (American — Mechanics & Pathophysiology ONLY):
        - Alibrahim, Rehder, Miller & Rotta (Duke Univ., Pediatr Clin N Am 69, 2022):
          "Mechanical Ventilation and Respiratory Support in the PICU"
   Zero Raw LaTeX • Clean Unicode • Zero Fabricated Citations
   ========================================================================== */
(function () {
  'use strict';

  const HUB_VENTILATORS = {
    version: '23.1',
    updated: '2026-12',
    sources: [
      {
        id: 'SA_SAGGERS',
        tier: 'SA Primary',
        title: 'Neonatal Ventilation: Latest Updates',
        author: 'Dr Robin Saggers (SA Neonatal Fellow)',
        scope: 'Neonatal intubation triggers, VTV vs PLV (Cochrane 2017), neonatal lung-protective targets, rescue HFV triggers, SA flow-sensor realities, neonatal extubation.'
      },
      {
        id: 'SA_DEMOPOULOS',
        tier: 'SA Primary',
        title: 'Ventilating Children — A Quick Recap',
        author: 'Dr Despina Demopoulos (SA Paediatric Intensivist)',
        scope: 'Paediatric Ti by age, PIP/ΔP < 30 cmH₂O, ARDS & asthma settings, HFOV MAP +2–4 cmH₂O & 33% I-time, waveforms/loops, VAP bundle, 2-hour SBT/extubation failure criteria.'
      },
      {
        id: 'SA_STG_CH23',
        tier: 'SA Primary',
        title: 'SA Paediatric Hospital Level STG & EML — Ch. 23: Paediatric Intensive Care (2023)',
        author: 'National Department of Health, South Africa',
        scope: 'Sec 23.1 RSI (7 Ps & induction/NMB doses), Sec 23.2 Analgosedation infusions, Sec 23.7 TBI/Raised ICP targets (PaCO₂ 35–40 mmHg / 4.7–6 kPa, PEEP < 10), Sec 23.10 Dexamethasone & Nebulised Adrenaline.'
      },
      {
        id: 'SA_MOGANE_AIRWAY',
        tier: 'SA Primary',
        title: 'Ch. 13: The Paediatric Airway and Intubation (Paediatric Anaesthesia for Southern Africa)',
        author: 'P. Mogane, G. Leballo & P. Motshabi-Chakane',
        scope: 'Developmental airway physiology (O₂ consumption 6–7 mL/kg/min, CC > FRC, Poiseuille R ∝ 1/r⁴), ETT size & depth formulas, cuff pressure < 20 cmH₂O, DOPES Table 13.4, difficult airway plans A–D.'
      },
      {
        id: 'SA_CHEEMA_NIV',
        tier: 'SA Primary',
        title: 'Non-Invasive Ventilation during Paediatric Retrieval: A Systematised Review (2017)',
        author: 'Dr Baljit Cheema (UCT) & Dr Beyra Rossouw (RCWMCH)',
        scope: 'Bubble CPAP liquid-seal mechanism (5–6 cmH₂O start; 8 vs 5 triples neonatal pneumothorax), HFNC flow formula (2 L/kg/min first 10 kg + 0.5 L/kg/min >10 kg), NIV failure predictors, PALICC NIV limits.'
      },
      {
        id: 'SA_RCSA_NEONATAL',
        tier: 'SA Primary',
        title: 'Neonatal Resuscitation Manual (6th Ed) — SAPA / Resuscitation Council of Southern Africa (RCSA) / USANA / PPASA',
        author: 'Ballot, Velaphi, Saloojee et al. (South Africa)',
        scope: 'Delivery-room neonatal ventilation: T-Piece (Neopuff PIP 20–25 / PEEP 5) vs Self-Inflating Bag, pre-ductal SpO₂ targets (1–10 min), 4 Fs bag-mask traps, Rule of 5 suction, Rule of Three 3:1 CPR, ETT size/depth (Wt + 6 cm), DOPES.'
      },
      {
        id: 'US_ALIBRAHIM_2022',
        tier: 'US Secondary (Pathophysiology & Mechanics Only)',
        title: 'Mechanical Ventilation and Respiratory Support in the PICU (Pediatr Clin N Am 69, 2022)',
        author: 'Alibrahim, Rehder, Miller & Rotta (Duke University)',
        scope: 'Time constant (τ = R × C), breath phases (Trigger/Flow/Limit/Cycle), 5 triggering asynchronies + flow/cycling asynchrony, HFOV gas-exchange physics, VILI mechanisms. Never overrides SA settings or drugs.'
      }
    ],

    /* --------------------------------------------------------------------
       TAB 1: UNDERSTAND VENTILATORS (FIRST-PRINCIPLES MECHANICS)
       -------------------------------------------------------------------- */
    tab1: {
      mechanicsCards: [
        {
          id: 'compliance',
          title: 'Compliance (C = ΔV / ΔP)',
          badge: 'NORMAL / EXPLANATORY',
          tone: 'neutral',
          summary: 'How easily the lung stretches per unit pressure (mL/cmH₂O). Stiff lungs (RDS, ARDS, pneumonia, pulmonary oedema) have LOW compliance — small volume gain for each cmH₂O of pressure.',
          bullets: [
            'Static Compliance: Cstat = Vₜ / (Pplat − PEEP). Reflects true alveolar stiffness (no airflow).',
            'Dynamic Compliance: Cdyn = Vₜ / (PIP − PEEP). Drops with either stiff alveoli OR high airway resistance (bronchospasm, secretions, kinked ETT).',
            'Bedside pearl: High PIP with normal Pplat (PIP − Pplat > 5 cmH₂O) = airway resistance problem, NOT stiff lungs.'
          ],
          source: 'Alibrahim et al. (Duke, 2022) & Dr D. Demopoulos (SA PICU)'
        },
        {
          id: 'resistance',
          title: 'Airway Resistance (R) & Poiseuille Law',
          badge: 'WARNING / ADJUST',
          tone: 'amber',
          summary: 'R = 8ηL / πr⁴. Halving airway radius increases resistance 16-fold. In infants, 1 mm of subglottic oedema cuts cross-sectional area by ~75%.',
          bullets: [
            'High-resistance diseases: status asthmaticus, bronchiolitis, croup, secretions, small/kinked ETT.',
            'Consequence: Prolongs expiratory emptying → incomplete exhalation → dynamic hyperinflation (auto-PEEP / breath stacking).',
            'Fix: Lower RR and lengthen expiratory time (I:E 1:3 to 1:4), treat bronchospasm/secretions — NEVER crank up RR to blow off CO₂ in asthma.'
          ],
          source: 'Mogane, Leballo & Motshabi-Chakane Ch. 13 (SA) & Dr D. Demopoulos (SA PICU)'
        },
        {
          id: 'time_constant',
          title: 'Time Constant (τ = R × C)',
          badge: 'NORMAL / EXPLANATORY',
          tone: 'neutral',
          summary: 'Time (seconds) needed for the lung to passively fill or empty 63% of its volume. Full emptying (>98%) requires 3–5 time constants (typically 4τ).',
          bullets: [
            'Restrictive / Stiff Lungs (RDS, ARDS, Pneumonia): LOW C → SHORT τ (empties fast). Tolerates higher RR and shorter Tₑ; needs PEEP to prevent derecruitment.',
            'Obstructive Lungs (Asthma, Bronchiolitis, BPD): HIGH R → LONG τ (empties slowly). Needs slow RR and long Tₑ (I:E 1:3 to 1:4) so alveoli finish emptying.',
            'If expiratory time Tₑ < 3τ, gas traps on every breath → auto-PEEP → hypotension + barotrauma + missed triggers.'
          ],
          source: 'Alibrahim et al. (Duke, 2022) & Dr R. Saggers (SA Neonatal)'
        }
      ],
      goldenRule: {
        oxygenation: {
          title: 'OXYGENATION (PaO₂ / SpO₂)',
          controls: ['FiO₂', 'Mean Airway Pressure (MAP)', 'PEEP', 'Inspiratory Time (Tᵢ)'],
          principle: 'Driven by FiO₂ and alveolar recruitment (MAP). Raising PEEP or Tᵢ recruits collapsed alveoli and increases MAP; on HFOV, oxygenation is strictly controlled by MAP and FiO₂.',
          source: 'Dr D. Demopoulos (SA PICU) & Dr R. Saggers (SA Neonatal)'
        },
        ventilation: {
          title: 'VENTILATION / CO₂ CLEARANCE (PaCO₂ / pH)',
          controls: ['Minute Ventilation = RR × Vₜ', 'PIP / ΔP (in PC modes)', 'HFOV: Amplitude (ΔP) & Frequency (Hz)'],
          principle: 'Driven by alveolar minute ventilation (RR × [Vₜ − Vd]). Increase RR (if not obstructed) or ΔP/Vₜ to blow off CO₂. On HFOV, LOWERING Hz increases Vₜ and clears MORE CO₂.',
          source: 'Dr D. Demopoulos (SA PICU) & Dr R. Saggers (SA Neonatal)'
        }
      },
      modesTable: [
        {
          mode: 'Pressure Control (PC / TCPL)',
          howItWorks: 'Set PIP (or ΔP above PEEP), PEEP, Tᵢ, RR. Decelerating flow. Vₜ varies with compliance/resistance.',
          saMachines: 'Servo-i/u: PC • Dräger Babylog/Evita: PC-AC / SIPPV • SLE: CMV / PTV',
          prosCons: 'Caps peak pressure (safe vs barotrauma), compensates for uncuffed ETT leaks. Risk: silent hypoventilation or volutrauma when compliance changes rapidly (e.g. post-surfactant).',
          source: 'Dr R. Saggers (SA) & Dr D. Demopoulos (SA)'
        },
        {
          mode: 'Volume Control (VC)',
          howItWorks: 'Set Vₜ, PEEP, RR, flow/Tᵢ. Constant (square) flow. PIP varies with compliance/resistance.',
          saMachines: 'Servo-i/u: VC • Dräger Evita: VC-AC / IPPV',
          prosCons: 'Guarantees minute ventilation. Risk: high PIP spikes if ETT kinks or compliance falls; unreliable with large uncuffed ETT leaks.',
          source: 'Dr D. Demopoulos (SA) & Alibrahim et al. (2022)'
        },
        {
          mode: 'PRVC / Volume Guarantee (VTV)',
          howItWorks: 'Dual-control: set target Vₜ (e.g. 4–6 mL/kg) and Pmax. Ventilator auto-adjusts PIP breath-by-breath using decelerating flow.',
          saMachines: 'Servo-i/u: PRVC • Dräger Babylog: PC-AC + VG • SLE: TTV+',
          prosCons: 'Best of both worlds. Neonatal Cochrane 2017 (Klingenberg): VTV vs PLV cuts death/BPD (RR 0.73, NNTB 8), pneumothorax (RR 0.52), hypocarbia (RR 0.49), severe IVH/PVL (RR 0.47). SA reality: if flow sensor is missing/broken, fall back to TCPL + close expired Vₜ watch.',
          source: 'Dr R. Saggers (SA Neonatal) & Cochrane 2017'
        },
        {
          mode: 'SIMV + PSV vs A/C (SIPPV)',
          howItWorks: 'SIMV delivers set mandatory breaths; extra patient breaths get PSV (or none). A/C (SIPPV) gives every triggered breath full mandatory support.',
          saMachines: 'Servo-i/u: SIMV (PC/PRVC)+PS • Dräger: PC-SIMV / PC-AC • SLE: SIMV / PTV',
          prosCons: 'A/C lowers work of breathing in tiny neonates (consistent Vₜ). SIMV + PSV is widely used in SA PICUs/NICUs for weaning down mandatory rate (e.g. to 15–20/min in neonates) before extubation.',
          source: 'Dr R. Saggers (SA) & Dr D. Demopoulos (SA)'
        },
        {
          mode: 'CPAP / PSV (Spontaneous)',
          howItWorks: 'Patient triggers every breath (no backup mandatory rate unless apnoea backup activates). Pressure support boosts each spontaneous breath to overcome ETT resistance.',
          saMachines: 'Servo-i/u: PS/CPAP • Dräger: SPN-CPAP/PS • SLE: CPAP',
          prosCons: 'Ideal for extubation readiness / 2-hour Spontaneous Breathing Trial (CPAP ≤ 5 cmH₂O or low PS 6–8 cmH₂O).',
          source: 'Dr D. Demopoulos (SA PICU)'
        }
      ],
      breathPhases: [
        { phase: '1. Trigger', meaning: 'What starts inspiration — Time (mandatory rate) or Patient (flow trigger preferred over pressure trigger in children/neonates because it requires less effort).' },
        { phase: '2. Limit (Target)', meaning: 'What caps inspiration — Pressure (PIP in PC/PRVC) or Flow/Volume (in VC). Does NOT end the breath.' },
        { phase: '3. Cycle', meaning: 'What ends inspiration and opens the expiratory valve — Time (Tᵢ in PC/PRVC), Volume (VC), or Flow drop (usually 25% of peak inspiratory flow in PSV).' },
        { phase: '4. Baseline', meaning: 'PEEP — positive pressure held at end-expiration to keep alveoli open above closing capacity.' }
      ],
      waveformsDecoder: [
        {
          finding: 'Auto-PEEP (Air Trapping / Breath Stacking)',
          visualClue: 'Expiratory flow–time waveform does NOT return to zero (baseline) before the next breath starts.',
          clinicalMeaning: 'Incomplete lung emptying (long τ or excessive RR). Causes hypotension (↓ venous return), barotrauma, and missed triggers.',
          action: 'Decrease RR, shorten Tᵢ slightly to lengthen Tₑ (I:E 1:3–1:4), treat bronchospasm/secretions. In severe asthma, disconnect briefly for manual chest decompression.',
          tone: 'red',
          source: 'Dr D. Demopoulos (SA) & Alibrahim et al. (2022)'
        },
        {
          finding: 'PV Loop: Upright (>45°) vs Flat vs "Beaking"',
          visualClue: 'Slope of Pressure–Volume loop = Compliance. Flat/lying down = stiff lung. "Bird-beak" tail at top right = overdistension (pressure rises steeply with almost no extra volume).',
          clinicalMeaning: 'Upright (>45°) = good compliance. Beaking = volutrauma/barotrauma in progress.',
          action: 'If beaking is seen, immediately reduce PIP or Vₜ (target ΔP < 15 cmH₂O, PIP < 28–30 cmH₂O).',
          tone: 'amber',
          source: 'Dr D. Demopoulos (SA PICU)'
        },
        {
          finding: 'Secretions / Water in Circuit',
          visualClue: 'Sawtooth / jagged oscillations on the expiratory flow–time curve and flow–volume loop.',
          clinicalMeaning: 'Airway secretions, bronchospasm, or condensate pooling in ventilator tubing.',
          action: 'Drain circuit water traps; perform inline suctioning if clinically indicated (avoid routine suctioning in raised ICP).',
          tone: 'amber',
          source: 'Dr D. Demopoulos (SA PICU)'
        },
        {
          finding: 'Air Leak (Uncuffed ETT / Cuff Leak / Circuit)',
          visualClue: 'Volume–time curve or PV loop fails to return to zero on expiration (open loop); expired Vₜ < inspired Vₜ by >15–20%.',
          clinicalMeaning: 'Leak around ETT, deflated cuff, loose circuit connection, or bronchopleural fistula.',
          action: 'Check circuit connections, ETT depth, and cuff pressure (<20 cmH₂O). Note: small leak (10–15%) is acceptable in uncuffed neonatal ETTs if gas exchange is stable.',
          tone: 'amber',
          source: 'Dr D. Demopoulos (SA) & Mogane Ch. 13 (SA)'
        },
        {
          finding: '5 Triggering Asynchronies + Flow & Cycling Asynchrony',
          visualClue: 'Missed (ineffective) trigger: dip in pressure/flow without breath. Autotriggering: extra breaths with no patient effort (leak/water/cardiac oscillation). Double triggering: 2 stacked breaths in 1 effort. Flow asynchrony: concave "M-shaped" scooping on pressure–time curve.',
          clinicalMeaning: 'Patient is hungry for flow/volume, Tᵢ is too short, or trigger sensitivity/auto-PEEP is blocking breaths. NEVER reflexively paralyse a child "fighting" the ventilator.',
          action: 'Check Hypoxia → Blocked/displaced tube → Inadequate settings (match Tᵢ, increase flow/rise time, check trigger sensitivity, relieve auto-PEEP) BEFORE adding sedation.',
          tone: 'red',
          source: 'Alibrahim et al. (Duke, 2022) & Dr D. Demopoulos (SA PICU)'
        }
      ],
      viliCards: [
        {
          title: 'The 4 Mechanisms of VILI (Lung Protection)',
          points: [
            'Volutrauma (overstretching alveoli): keep Vₜ 4–6 mL/kg in RDS/ARDS (6–8 mL/kg normal lungs).',
            'Barotrauma (excess transpulmonary pressure): keep PIP / Pplat < 28–30 cmH₂O and Driving Pressure (ΔP = Pplat − PEEP) ≤ 15 cmH₂O.',
            'Atelectrauma (cyclic opening/closing): apply adequate PEEP (5–6 cmH₂O normal; 8–15+ cmH₂O titrated in ARDS) to keep alveoli open.',
            'Biotrauma & Oxygen Toxicity (ROP in preterms): titrate FiO₂ to target SpO₂ (90–94% preterm neonate; 92–97% mild/mod PARDS; 88–92% severe PARDS; >94% & <100% TBI).'
          ],
          source: 'Dr R. Saggers (SA), Dr D. Demopoulos (SA) & Alibrahim et al. (2022)'
        },
        {
          title: 'Permissive Hypercapnia — When Safe vs Contraindicated',
          points: [
            'SAFE (ARDS, Asthma, Neonatal RDS/BPD): Allow PaCO₂ to rise gently (e.g. 45–60+ mmHg) provided pH stays ≥ 7.20–7.25 and haemodynamics are stable — protects lungs from volutrauma.',
            'CONTRAINDICATED — Raised ICP / TBI (SA STG Ch. 23.7): Hypercapnia dilates cerebral vessels and spikes ICP. Strictly target PaCO₂ 35–40 mmHg (4.7–6.0 kPa); avoid prophylactic < 35 mmHg.',
            'CONTRAINDICATED — Severe Pulmonary Hypertension / Neonatal PPHN: Acidosis & hypercapnia worsen pulmonary vasoconstriction — keep pH 7.35–7.45 and normocarbia.',
            'CAUTION — Preterm Neonates (<32w): Avoid BOTH severe hypocarbia (<35 mmHg → cerebral vasoconstriction & PVL) and rapid CO₂ swings (IVH risk).'
          ],
          source: 'SA STG Ch. 23.7 (2023), Dr R. Saggers (SA) & Dr D. Demopoulos (SA)'
        },
        {
          title: 'Transparent Note: SA Practice vs US Resource Differences',
          points: [
            'Status Asthmaticus: US Duke 2022 describes Vₜ 8–12 mL/kg with zero PEEP under neuromuscular blockade in near-fatal asthma. SA practice (Dr Demopoulos) uses lung-protective Vₜ 5–8 mL/kg, PIP < 30 cmH₂O, low PEEP 3–5 cmH₂O, slow RR, long I:E (1:4), and avoids routine paralysis.',
            'Neonatal Volume Guarantee: US NICUs run routine VTV/VG; SA units (Dr Saggers) recommend VTV/VG where available, but explicitly teach monitoring expired Vₜ on TCPL SIMV when flow sensors are unavailable.',
            'This workbench ALWAYS enforces South African settings, thresholds, and SA STG Ch. 23 drug doses.'
          ],
          source: 'SA Primary Sources vs Alibrahim et al. (Duke, 2022)'
        }
      ]
    },

    /* --------------------------------------------------------------------
       TAB 2: SA INITIAL SETTINGS PROFILES & AIRWAY FORMULAS
       -------------------------------------------------------------------- */
    tab2: {
      ageGroups: [
        { id: 'preterm', label: 'Preterm Neonate (<37w)', defaultWt: 1.5, rrBase: 45, rrRange: '40–60', tiBase: 0.35, tiRange: '0.30–0.40', spo2Target: '90–94% (ROP limit)', ettUncuffed: '2.5–3.0 mm', ettCuffed: 'Usually uncuffed (<3 kg)', depthRule: 'Weight (kg) + 6 cm (lip)' },
        { id: 'term', label: 'Term Neonate (0–28d)', defaultWt: 3.5, rrBase: 40, rrRange: '30–50', tiBase: 0.40, tiRange: '0.35–0.45', spo2Target: '92–96% (95–98% PPHN)', ettUncuffed: '3.5 mm', ettCuffed: '3.0 mm (microcuff if needed)', depthRule: 'Weight (kg) + 6 cm (lip) (~9–9.5 cm)' },
        { id: 'infant', label: 'Infant (1–12 mo)', defaultWt: 7.0, rrBase: 30, rrRange: '25–35', tiBase: 0.55, tiRange: '0.50–0.65', spo2Target: '92–97%', ettUncuffed: '3.5–4.0 mm', ettCuffed: '3.0–3.5 mm', depthRule: 'ID × 3 cm (or Wt/5 + 12)' },
        { id: 'toddler', label: 'Young Child (1–5 y)', defaultWt: 14.0, rrBase: 22, rrRange: '20–28', tiBase: 0.70, tiRange: '0.60–0.80', spo2Target: '92–97%', ettUncuffed: 'Age/4 + 4 mm', ettCuffed: 'Age/4 + 3.5 mm (Motoyama)', depthRule: 'Age/2 + 12 cm (or ID × 3)' },
        { id: 'child', label: 'Older Child (5–12 y)', defaultWt: 25.0, rrBase: 18, rrRange: '15–22', tiBase: 0.80, tiRange: '0.70–0.90', spo2Target: '92–97%', ettUncuffed: 'Age/4 + 4 mm', ettCuffed: 'Age/4 + 3.5 mm (Motoyama)', depthRule: 'Age/2 + 12 cm (or ID × 3)' },
        { id: 'adolescent', label: 'Adolescent (>12 y)', defaultWt: 50.0, rrBase: 14, rrRange: '12–16', tiBase: 1.00, tiRange: '0.90–1.10', spo2Target: '92–97%', ettUncuffed: 'Cuffed preferred', ettCuffed: '6.5–7.5 mm', depthRule: 'ID × 3 cm (~20–22 cm)' }
      ],
      pathologies: [
        { id: 'normal', label: 'Normal Lungs (Post-op / Seizure / Airway)' },
        { id: 'restrictive', label: 'Restrictive (RDS / Pneumonia / PARDS)' },
        { id: 'obstructive', label: 'Obstructive (Status Asthmaticus / Bronchiolitis)' },
        { id: 'raised_icp', label: 'Raised ICP / Traumatic Brain Injury (SA STG 23.7)' },
        { id: 'mas_pphn', label: 'Neonatal MAS / PPHN' }
      ],
      rsiAndSedation: [
        { drug: 'Ketamine (RSI Induction)', dose: '1–2 mg/kg IV', notes: 'Preferred in shock, asthma, and haemodynamic instability. Preserves airway reflexes & BP.', source: 'SA STG Ch. 23.1 (2023)' },
        { drug: 'Propofol (RSI Induction)', dose: '1–3.5 mg/kg IV', notes: 'Avoid in shock/hypotension (causes vasodilation & myocardial depression).', source: 'SA STG Ch. 23.1 (2023)' },
        { drug: 'Fentanyl (RSI Adjunct)', dose: '1–5 mcg/kg IV', notes: 'Blunts sympathetic/ICP surge during laryngoscopy; give slowly to avoid chest wall rigidity.', source: 'SA STG Ch. 23.1 (2023)' },
        { drug: 'Etomidate (RSI Induction)', dose: '0.3 mg/kg IV (max 20 mg)', notes: 'Haemodynamically stable; avoid in septic shock (adrenal suppression).', source: 'SA STG Ch. 23.1 (2023)' },
        { drug: 'Rocuronium (NMB)', dose: '1 mg/kg IV', notes: 'Preferred non-depolarising NMB when suxamethonium is contraindicated (burns, crush, hyperkalaemia, neuromuscular disease).', source: 'SA STG Ch. 23.1 (2023)' },
        { drug: 'Suxamethonium (NMB)', dose: '1–2 mg/kg IV', notes: 'Check absolute contraindications (K⁺ > 5.5, burns >24h, denervation, malignant hyperthermia).', source: 'SA STG Ch. 23.1 (2023)' },
        { drug: 'Morphine Infusion (Sedation)', dose: '20–80 mcg/kg/h IV', notes: 'Titrate to COMFORT-B / RASS every 4–8 h. Avoid in severe asthma (histamine release — prefer fentanyl + ketamine).', source: 'SA STG Ch. 23.2 (2023) & Dr Demopoulos' },
        { drug: 'Fentanyl Infusion (Sedation)', dose: '1–4 mcg/kg/h IV', notes: 'Haemodynamically stable analgesia; preferred in asthma & shock.', source: 'SA STG Ch. 23.2 (2023)' },
        { drug: 'Midazolam Infusion (Sedation)', dose: '50–200 mcg/kg/h IV', notes: 'Combine with opioid analgesia; perform daily sedation vacation when stable.', source: 'SA STG Ch. 23.2 (2023)' },
        { drug: 'Ketamine Infusion (Sedation)', dose: '5–40 mcg/kg/min IV', notes: 'Bronchodilator effect — ideal in status asthmaticus.', source: 'SA STG Ch. 23.2 (2023)' }
      ]
    },

    /* --------------------------------------------------------------------
       TAB 3: SA NON-INVASIVE SUPPORT (BUBBLE CPAP & HFNC)
       -------------------------------------------------------------------- */
    tab3: {
      bubbleCpap: {
        setup: [
          { label: 'Starting Pressure (PEEP)', value: '5–6 cmH₂O (typical range 4–8 cmH₂O)', note: 'Submersion depth of expiratory limb in water bottle = cmH₂O. Starting at 8 vs 5 cmH₂O triples neonatal pneumothorax risk.' },
          { label: 'Flow Rate', value: '6–8 L/min (blended O₂/Air)', note: 'Just enough flow to maintain gentle, continuous bubbling throughout inspiration and expiration.' },
          { label: 'Humidification', value: 'Heated & humidified to 37°C', note: 'Cold, dry gas causes mucosal drying, thick secretions, and hypothermia in neonates.' },
          { label: 'Target SpO₂', value: '90–94% (preterm) • 92–96% (term)', note: 'Titrate FiO₂ down promptly once SpO₂ > 94% in preterms to prevent ROP.' },
          { label: 'Mandatory Adjunct', value: 'Open-ended OG/NG tube to decompress stomach', note: 'Prevents CPAP belly, diaphragmatic splinting, and aspiration.' }
        ],
        troubleshooting: [
          { issue: 'No Bubbling in Water Chamber', cause: 'Circuit disconnection, open mouth leak, undersized nasal prongs, or flow too low.', fix: 'Check all tubing joints → gently close mouth (chin strap only if safe) → size up prongs so they snugly fill nares without blanching septum → confirm flow ≥ 6 L/min.' },
          { issue: 'Vigorous / Excessive Bubbling', cause: 'Flow rate set too high (adds unintended extra PEEP / resistance).', fix: 'Turn flow down to minimum needed for gentle continuous bubbling (usually 6–8 L/min).' },
          { issue: 'Nasal Septal Blanching / Trauma', cause: 'Prongs too tight, touching columella, or poor bonnet/strap tension.', fix: 'Keep 2 mm gap between prong bridge and columella; apply hydrocolloid dressing; inspect nares every 4 hours.' },
          { issue: 'Rising FiO₂ / Worsening WOB', cause: 'Atelectasis, secretions, pneumothorax, or CPAP failure.', fix: 'Suction gently, verify bubbling & PEEP 6–7 cmH₂O, transilluminate/CXR for pneumothorax, check gas — prepare to intubate if failure criteria met.' }
        ],
        failureCriteria: [
          'FiO₂ > 40–60% required on PEEP 7–8 cmH₂O to maintain target SpO₂ (Dr Saggers: FiO₂ > 40% on nCPAP / PaO₂ < 50 mmHg).',
          'Recurrent or severe apnoeas requiring bag-mask ventilation (despite caffeine in preterms).',
          'Respiratory acidosis: pH < 7.20–7.25 with rising PaCO₂ (> 60–65 mmHg).',
          'Exhaustion, severe subcostal/sternal recessions, or haemodynamic instability.'
        ],
        weaningCriteria: [
          'Stable on PEEP 4–5 cmH₂O with FiO₂ ≤ 25–30% for 12–24 hours.',
          'Minimal work of breathing, normal respiratory rate, and no apnoea/bradycardia episodes.',
          'Step down to low-flow nasal prongs or room air with close SpO₂/WOB observation.'
        ],
        source: 'Cheema & Rossouw (UCT/RCWMCH, 2017) & Dr R. Saggers (SA Neonatal)'
      },
      hfnc: {
        formulaText: '2 L/kg/min for the first 10 kg + 0.5 L/kg/min for each kg above 10 kg (Duke et al., cited in Cheema & Rossouw 2017; SA PICU standard; typical cap 50–60 L/min).',
        mechanisms: [
          'Anatomical nasopharyngeal dead-space washout (clears CO₂ and improves alveolar FiO₂).',
          'Reduces inspiratory nasopharyngeal resistance (matches peak inspiratory flow).',
          'Delivers warm (33–37°C), 100% humidified gas — reduces metabolic cost of conditioning gas.',
          'Generates modest, variable distending pressure (approx. 2–5 cmH₂O if mouth closed; NOT reliable PEEP in severe PARDS).'
        ],
        responderCheck: [
          'Reassess strictly at 60–90 minutes after starting HFNC.',
          'GOOD RESPONDER: Heart rate and respiratory rate fall by ≥ 15–20%, work of breathing visibly eases, and FiO₂ drops ≤ 40–50%.',
          'NON-RESPONDER / ESCALATE EARLY: No drop in HR or RR by 60 min, FiO₂ > 50% at 2 h, S/F ratio < 150 at 30 min (PARDS), rising pCO₂ (> 7 mmHg rise), or falling level of consciousness → escalate to CPAP/NIV or intubate. PALICC advises against delaying intubation with NIV in severe PARDS.'
        ],
        source: 'Cheema & Rossouw (UCT/RCWMCH, 2017) & Mogane Ch. 13 (SA)'
      }
    },

    /* --------------------------------------------------------------------
       TAB 4: HFOV (OSCILLATOR) SETUP & MASTERY
       -------------------------------------------------------------------- */
    tab4: {
      triggers: [
        'Neonates (Dr Saggers): Rescue HFV when PIP > 28–30 cmH₂O or MAP > 10 cmH₂O on conventional ventilation, or severe air-leak syndrome / refractory PPHN.',
        'Paediatrics (Dr Demopoulos): Refractory hypoxaemia in severe PARDS despite lung-protective conventional ventilation (high FiO₂ > 60%, Pplat/PIP > 30 cmH₂O, rising OI ≥ 16).'
      ],
      initialSetup: [
        { param: 'Mean Airway Pressure (MAP)', setting: '2–4 cmH₂O ABOVE conventional MAP (typically 12–16 cmH₂O neonate; 18–26 cmH₂O child)', detail: 'Goal is optimal alveolar recruitment without overdistension — check CXR 1–2 h post-start targeting 8–9 posterior ribs.' },
        { param: 'Frequency (Hz)', setting: 'Preterm <1.5 kg: 12–15 Hz • Term neonate: 10–12 Hz • Infant (<10 kg): 8–10 Hz • Child (10–30 kg): 6–8 Hz • >30 kg: 5–6 Hz', detail: '1 Hz = 60 breaths/min. Smaller lungs use higher Hz. Remember: LOWERING Hz INCREASES Vₜ and lowers PaCO₂!' },
        { param: 'Amplitude (ΔP / Power)', setting: 'Start 20–30 cmH₂O (or ~2× MAP) and titrate to visible chest wiggle', detail: 'Target chest wiggle from clavicles to umbilicus/mid-thigh (neonate: nipple line to umbilicus). Always verify with blood gas after 20–30 min.' },
        { param: 'Inspiratory Time (%)', setting: '33% (I:E = 1:2)', detail: 'Standard fixed setting on Sensormedics / SLE HFOV to allow passive active-assisted exhalation and prevent gas trapping.' },
        { param: 'Bias Flow', setting: '20–40 L/min (paeds) • 10–20 L/min (neonates)', detail: 'Must be sufficient to maintain set MAP and flush CO₂ from the circuit.' }
      ],
      decoupledGrid: [
        { goal: 'PaO₂ / SpO₂ TOO LOW (Hypoxaemia)', primaryDial: '↑ FiO₂ and/or ↑ MAP (by 1–2 cmH₂O)', why: 'Oxygenation on HFOV is driven strictly by MAP (lung volume/recruitment) and FiO₂. Confirm CXR shows < 8 posterior ribs before raising MAP further (overdistension drops cardiac output and worsens hypoxia!).', tone: 'red' },
        { goal: 'PaO₂ / SpO₂ TOO HIGH (Hyperoxia)', primaryDial: '↓ FiO₂ first (until < 0.40–0.60), then ↓ MAP (by 1–2 cmH₂O)', why: 'Prevent oxygen toxicity/ROP first; once FiO₂ is safely low, wean MAP gently to avoid overdistension (>9–10 ribs) and derecruitment.', tone: 'amber' },
        { goal: 'PaCO₂ TOO HIGH (Hypercapnia)', primaryDial: '1st: ↑ Amplitude (ΔP) by 2–4 cmH₂O • 2nd: ↓ Frequency (Hz) by 1–2 Hz', why: 'CO₂ clearance on HFOV is proportional to f × Vₜ² — Vₜ has a SQUARED effect! Lowering Hz gives a longer stroke time, delivering a larger Vₜ and clearing MORE CO₂ (opposite of conventional ventilation). Also check for ETT cuff leak or suction.', tone: 'red' },
        { goal: 'PaCO₂ TOO LOW (Hypocarbia)', primaryDial: '1st: ↓ Amplitude (ΔP) by 2–4 cmH₂O • 2nd: ↑ Frequency (Hz) by 1–2 Hz', why: 'Reduces stroke volume (Vₜ) and protects preterm brains from hypocarbic vasoconstriction (PVL risk).', tone: 'amber' }
      ],
      mechanisms: [
        'Pendelluft: asynchronous gas redistribution between lung units with different time constants.',
        'Taylor Dispersion & Convective Streaming: axial core flow moves fresh gas inward while outer laminar layer moves CO₂ outward.',
        'Cardiogenic Mixing: mechanical agitation from cardiac contractions enhances peripheral gas diffusion.',
        'Direct Alveolar Ventilation (proximal units) & Molecular Diffusion.'
      ],
      source: 'Dr D. Demopoulos (SA PICU), Dr R. Saggers (SA Neonatal) & Alibrahim et al. (Duke, 2022)'
    },

    /* --------------------------------------------------------------------
       TAB 5: DOPES, WEANING & POST-EXTUBATION PROTOCOLS
       -------------------------------------------------------------------- */
    tab5: {
      dopes: [
        { letter: 'D', title: 'Displaced ETT', check: 'Check lip depth, bilateral air entry, waveform capnography (ETCO₂). If absent ETCO₂ or unilateral breath sounds → pull back if right mainstem, or remove and bag-mask if oesophageal/dislodged.' },
        { letter: 'O', title: 'Obstructed ETT', check: 'Secretions, blood clot, kinked tube, biting. Pass a suction catheter — if it will NOT pass, the tube is blocked; replace ETT immediately.' },
        { letter: 'P', title: 'Pneumothorax', check: 'Sudden hypoxia + high PIP + hypotension + shifted trachea/absent unilateral breath sounds (transilluminate in neonates). Needle decompress immediately (2nd ICS MCL or 4th/5th ICS anterior-mid axillary) then intercostal drain.' },
        { letter: 'E', title: 'Equipment Failure', check: 'Disconnect patient and hand-bag with 100% O₂ via self-inflating bag/T-piece! Check wall O₂ supply, circuit leak, humidifier, ventilator power/valves.' },
        { letter: 'S', title: 'Stacked Breaths (Auto-PEEP) / Stomach', check: 'In asthma/bronchiolitis: disconnect ETT for 10–15 s and gently compress chest to release trapped air. Also decompress distended stomach (OG/NG tube).' }
      ],
      dopesGoldenRule: 'When in doubt, DISCONNECT the ventilator and hand-bag with 100% O₂. "It is rare for a child to fight ventilation — always check Hypoxia, Blocked/Displaced tube, and Inadequate settings BEFORE sedating or paralysing." (Dr D. Demopoulos & Mogane Ch. 13)',
      extubationChecklist: [
        { id: 'ext_cause', label: 'Primary pathology resolving (infective/haemodynamic stability, no escalating inotropes)' },
        { id: 'ext_oxy', label: 'Oxygenation low: FiO₂ ≤ 40% with PEEP ≤ 5–6 cmH₂O maintaining target SpO₂' },
        { id: 'ext_vent', label: 'Low ventilatory support: SIMV rate weaned (neonate 15–20/min; child low PS 6–8 cmH₂O) with normal pH/pCO₂' },
        { id: 'ext_neuro', label: 'Awake, intact cough/gag reflex, able to protect airway, sedation weaned / NMB reversed' },
        { id: 'ext_leak', label: 'ETT cuff leak present (esp. after prolonged intubation or upper airway swelling)' },
        { id: 'ext_sbt', label: 'Passed 2-hour Spontaneous Breathing Trial (CPAP ≤ 5 cmH₂O or T-piece): no HR rise >40 bpm, pH ≥ 7.32, ETCO₂ rise <10 mmHg, SpO₂ drop <5% (Dr Demopoulos)' }
      ],
      postExtubationDrugs: [
        {
          drug: 'Nebulised Adrenaline (Post-Extubation Stridor)',
          dose: '2–5 mL of 1 mg/mL (1:1000) undiluted via nebuliser',
          notes: 'Rapid α-adrenergic mucosal vasoconstriction for upper airway oedema/stridor. Monitor HR and observe for rebound stridor over 2–4 hours.',
          source: 'SA Paediatric STG Ch. 23.10 (2023)'
        },
        {
          drug: 'IV Dexamethasone (Airway Oedema)',
          dose: '0.6 mg/kg IV stat, then 0.15 mg/kg IV Q6H',
          notes: 'Give 4–6 hours before planned extubation in high-risk children (absent cuff leak, traumatic/prolonged intubation) or immediately for post-extubation stridor.',
          source: 'SA Paediatric STG Ch. 23.10 (2023)'
        }
      ]
    },

    /* --------------------------------------------------------------------
       TAB 6: PALICC-2 PARDS & CALCULATOR REFERENCE NOTES
       -------------------------------------------------------------------- */
    tab6: {
      palicc2Note: 'PALICC-2 (2023) defines Paediatric ARDS (PARDS) within 7 days of a known clinical insult, excluding perinatal lung disease and cardiac failure/fluid overload as sole cause, with new pulmonary infiltrate(s) consistent with acute parenchymal disease.',
      imvThresholds: [
        { severity: 'At Risk / Not PARDS', oi: '< 4', osi: '< 5', tone: 'neutral', action: 'Continue lung-protective support; monitor trend.' },
        { severity: 'Mild / Moderate PARDS', oi: '4 to < 16', osi: '5 to < 12', tone: 'amber', action: 'Strict Vₜ 4–6 mL/kg, Pplat ≤ 28 cmH₂O, ΔP ≤ 15 cmH₂O, titrate PEEP (8–15 cmH₂O), target SpO₂ 92–97%, conservative fluids.' },
        { severity: 'Severe PARDS', oi: '≥ 16', osi: '≥ 12', tone: 'red', action: 'Escalate to PICU intensivist: higher PEEP titration, prone positioning (12–16 h/day), short-course NMB if dyssynchrony, consider HFOV / iNO / ECMO referral. Target SpO₂ 88–92%.' }
      ],
      nivThresholds: [
        { severity: 'Not NIV-PARDS', pf: '> 300', sf: '> 250', tone: 'neutral', action: 'Requires full-face NIV or CPAP ≥ 5 cmH₂O to classify NIV-PARDS.' },
        { severity: 'Mild / Moderate NIV-PARDS', pf: '101–300', sf: '151–250', tone: 'amber', action: 'Close 60–90 min reassessment on CPAP/BiPAP; have intubation equipment at bedside.' },
        { severity: 'Severe NIV-PARDS', pf: '≤ 100', sf: '≤ 150', tone: 'red', action: 'PALICC recommends AGAINST delaying intubation with NIV in severe PARDS — prepare for controlled RSI.' }
      ],
      osiRule: 'OSI and S/F ratio are ONLY valid when SpO₂ ≤ 97% (above 97%, the oxyhaemoglobin dissociation curve is flat and PaO₂ cannot be reliably inferred).'
    }
  };

  window.HUB_VENTILATORS = HUB_VENTILATORS;
})();
