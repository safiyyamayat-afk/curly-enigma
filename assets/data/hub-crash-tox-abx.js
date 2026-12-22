/* ==========================================================================
   Mayat Study Hub v24.0 — SA Paediatric Crash Card, Syringe-Driver Infusions,
   Toxicology, Blood Products & Empiric Antimicrobial Stewardship Dataset
   Grounded strictly in:
     - SA Paediatric Hospital Level STG & EML (2023 / 5th Ed)
     - SA APLS 7th Edition
     - SA Paediatric STG Ch. 8 (Infections), Ch. 19 (Neonatology), Ch. 23 (PICU)
   Zero Raw LaTeX • Clean Unicode • Zero Fabricated Citations
   ========================================================================== */
(function () {
  'use strict';

  const HUB_CRASH_TOX_ABX = {
    version: '24.0',

    /* ----------------------------------------------------------------------
       1. CRASH CARD — SYRINGE-DRIVER INFUSION RECIPES (SA PICU / STG Ch. 23)
       Formula: totalMgIn50mL so that 1 mL/h delivers targetRatePerKg
         - For mcg/kg/min: mg in 50 mL = 3 × weight(kg) × (mcg/kg/min per 1 mL/h)
           (Proof: mg/50 mL = (mg × 1000 mcg) / 50 mL = 20 × mg mcg/mL;
            at 1 mL/h = 20 × mg / 60 mcg/min = mg / 3 mcg/min → divide by wt = mcg/kg/min)
         - For mcg/kg/h: mg in 50 mL = (50 / 1000) × weight(kg) × (mcg/kg/h per 1 mL/h)
           = 0.05 × weight(kg) × (mcg/kg/h per 1 mL/h)
       ---------------------------------------------------------------------- */
    infusions: [
      {
        id: 'adrenaline',
        name: 'Adrenaline (Epinephrine)',
        category: 'Inotrope / Vasopressor',
        unit: 'mcg/kg/min',
        ratePerMlHr: 0.1,
        rangeText: '0.05–1.0 mcg/kg/min (0.5–10 mL/h)',
        formulaType: 'mcg_kg_min',
        dilutionStandard: '50 mL Weight-Based Syringe',
        diluent: '0.9% NaCl or 5% Dextrose to 50 mL (50 mL Weight-Based Syringe)',
        lineNote: 'Central line preferred (dilute peripheral short-term only in shock while gaining central access).',
        source: 'SA Paediatric STG Ch. 23 & APLS 7e'
      },
      {
        id: 'noradrenaline',
        name: 'Noradrenaline (Norepinephrine)',
        category: 'Vasopressor',
        unit: 'mcg/kg/min',
        ratePerMlHr: 0.1,
        rangeText: '0.05–1.0 mcg/kg/min (0.5–10 mL/h)',
        formulaType: 'mcg_kg_min',
        diluent: '5% Dextrose (or 0.9% NaCl) to 50 mL',
        lineNote: 'Central line strongly preferred — warm septic shock vasopressor.',
        source: 'SA Paediatric STG Ch. 23 & APLS 7e'
      },
      {
        id: 'dobutamine',
        name: 'Dobutamine',
        category: 'Inotrope',
        unit: 'mcg/kg/min',
        ratePerMlHr: 1.0,
        rangeText: '2–20 mcg/kg/min (2–20 mL/h)',
        formulaType: 'mcg_kg_min',
        dilutionStandard: '50 mL Weight-Based Syringe',
        diluent: '0.9% NaCl or 5% Dextrose to 50 mL (50 mL Weight-Based Syringe)',
        lineNote: 'Peripheral or central line; monitor for tachycardia & hypotension.',
        source: 'SA Paediatric STG Ch. 23'
      },
      {
        id: 'dopamine',
        name: 'Dopamine',
        category: 'Inotrope / Vasopressor',
        unit: 'mcg/kg/min',
        ratePerMlHr: 1.0,
        rangeText: '5–20 mcg/kg/min (5–20 mL/h)',
        formulaType: 'mcg_kg_min',
        dilutionStandard: '50 mL Weight-Based Syringe',
        diluent: '0.9% NaCl or 5% Dextrose to 50 mL (50 mL Weight-Based Syringe)',
        lineNote: 'Adrenaline/noradrenaline now preferred over dopamine in paediatric septic shock (SA STG / APLS 7e).',
        source: 'SA Paediatric STG Ch. 23 & APLS 7e'
      },
      {
        id: 'milrinone',
        name: 'Milrinone',
        category: 'Inodilator',
        unit: 'mcg/kg/min',
        ratePerMlHr: 0.1,
        rangeText: '0.25–0.75 mcg/kg/min (2.5–7.5 mL/h)',
        formulaType: 'mcg_kg_min',
        dilutionStandard: '50 mL Weight-Based Syringe',
        diluent: '0.9% NaCl or 5% Dextrose to 50 mL (50 mL Weight-Based Syringe)',
        lineNote: 'Watch for hypotension (avoid loading bolus if borderline BP); renally cleared.',
        source: 'SA PICU Formulary'
      },
      {
        id: 'pge1',
        name: 'Prostaglandin E₁ (Alprostadil)',
        category: 'Duct-Dependent CHD',
        unit: 'mcg/kg/min',
        ratePerMlHr: 0.01,
        rangeText: '0.01–0.05 mcg/kg/min (1–5 mL/h; up to 0.1)',
        formulaType: 'mcg_kg_min',
        dilutionStandard: '50 mL Weight-Based Syringe',
        diluent: '0.9% NaCl or 5% Dextrose to 50 mL (50 mL Weight-Based Syringe; total mcg = mg × 1000)',
        lineNote: 'CRITICAL: Prepare for apnoea (have intubation equipment at bedside), hypotension, and fever.',
        source: 'SA Paediatric STG Ch. 19 & APLS 7e'
      },
      {
        id: 'morphine',
        name: 'Morphine Infusion',
        category: 'Analgosedation',
        unit: 'mcg/kg/h',
        ratePerMlHr: 20,
        rangeText: '20–80 mcg/kg/h (1–4 mL/h)',
        formulaType: 'mcg_kg_hr',
        dilutionStandard: '50 mL Weight-Based Syringe',
        diluent: '0.9% NaCl or 5% Dextrose to 50 mL (50 mL Weight-Based Syringe)',
        lineNote: 'Titrate to COMFORT-B / RASS every 4–8 h. Avoid in severe asthma (use fentanyl + ketamine).',
        source: 'SA Paediatric STG Ch. 23.2 (2023)'
      },
      {
        id: 'fentanyl',
        name: 'Fentanyl Infusion',
        category: 'Analgosedation',
        unit: 'mcg/kg/h',
        ratePerMlHr: 1,
        rangeText: '1–4 mcg/kg/h (1–4 mL/h)',
        formulaType: 'mcg_kg_hr',
        dilutionStandard: '50 mL Weight-Based Syringe',
        diluent: '0.9% NaCl or 5% Dextrose to 50 mL (50 mL Weight-Based Syringe; convert mg × 1000 = mcg)',
        lineNote: 'Haemodynamically stable analgesia; preferred in shock and status asthmaticus.',
        source: 'SA Paediatric STG Ch. 23.2 (2023)'
      },
      {
        id: 'midazolam',
        name: 'Midazolam Infusion',
        category: 'Sedation / Status Epilepticus',
        unit: 'mcg/kg/h',
        ratePerMlHr: 50,
        rangeText: '50–200 mcg/kg/h (1–4 mL/h)',
        formulaType: 'mcg_kg_hr',
        dilutionStandard: '50 mL Weight-Based Syringe',
        diluent: '0.9% NaCl or 5% Dextrose to 50 mL (50 mL Weight-Based Syringe)',
        lineNote: 'Combine with opioid analgesia when ventilated; daily sedation vacation when stable.',
        source: 'SA Paediatric STG Ch. 23.2 (2023)'
      },
      {
        id: 'ketamine',
        name: 'Ketamine Infusion',
        category: 'Sedation / Bronchodilator',
        unit: 'mcg/kg/min',
        ratePerMlHr: 5,
        rangeText: '5–40 mcg/kg/min (1–8 mL/h)',
        formulaType: 'mcg_kg_min',
        dilutionStandard: '50 mL Weight-Based Syringe',
        diluent: '0.9% NaCl or 5% Dextrose to 50 mL (50 mL Weight-Based Syringe)',
        lineNote: 'Ideal in status asthmaticus and haemodynamic instability.',
        source: 'SA Paediatric STG Ch. 23.2 (2023)'
      }
    ],

    /* ----------------------------------------------------------------------
       2. STATUS EPILEPTICUS & ANAPHYLAXIS (SA STG & APLS 7e)
       ---------------------------------------------------------------------- */
    statusEpilepticusSteps: [
      { time: '0–5 min', title: 'Airway, High-Flow O₂ & Bedside HGT', detail: 'Check blood glucose IMMEDIATELY. If HGT < 2.6 mmol/L (or < 3.0 symptomatic), give 10% Dextrose 2 mL/kg IV (200 mg/kg; max 250 mL) immediately.' },
      { time: '5 min (1st Line)', title: 'Benzodiazepine (Max 2 Doses Total)', detail: 'IV/IO access: Lorazepam 0.1 mg/kg IV (max 4 mg) OR Midazolam 0.1–0.15 mg/kg IV (max 10 mg) OR Diazepam 0.2 mg/kg IV. No IV: Buccal Midazolam 0.3–0.5 mg/kg (max 10 mg) or IM Midazolam 0.2 mg/kg.' },
      { time: '15–20 min (2nd Line)', title: 'Long-Acting Anticonvulsant', detail: 'Phenobarbitone 20 mg/kg IV over 20 min (preferred in neonates & infants per SA STG) OR Phenytoin 20 mg/kg IV over 20 min (ECG monitoring, 0.9% NaCl only) OR Levetiracetam 40–60 mg/kg IV (max 3 g) over 10–15 min.' },
      { time: '35–40 min (Refractory)', title: 'PICU / RSI & Anaesthetic Infusion', detail: 'Prepare controlled RSI (SA STG Ch. 23.1), secure airway, and initiate Midazolam infusion (50–200 mcg/kg/h) or Ketamine/Thiopentone per PICU consultant.' }
    ],

    anaphylaxisSteps: [
      { step: '1. IM Adrenaline FIRST (Never Delay)', detail: '0.01 mL/kg of 1:1,000 (10 mcg/kg) IM into anterolateral mid-thigh (max 0.5 mg / 0.5 mL). Repeat every 5 minutes if no improvement.' },
      { step: '2. Airway, Position & High-Flow O₂', detail: 'Lay flat with legs elevated (never stand child up!). High-flow O₂ via non-rebreather. Call senior airway help early if stridor/hoarseness.' },
      { step: '3. Fluid Bolus for Shock', detail: '0.9% NaCl 10–20 mL/kg IV/IO rapid bolus; reassess perfusion and repeat if hypotensive.' },
      { step: '4. Refractory Shock / Bronchospasm', detail: 'Start IV Adrenaline infusion (0.05–1 mcg/kg/min) if ≥ 2 IM doses fail. Nebulised salbutamol for wheeze; nebulised adrenaline (2–5 mL of 1:1,000) for upper airway stridor.' },
      { step: '5. Adjuncts (ONLY After Adrenaline)', detail: 'IV Hydrocortisone 4 mg/kg (max 100 mg) for biphasic reaction prophylaxis; observe ≥ 6–12 hours; prescribe adrenaline auto-injector & allergy action plan.' }
    ],

    /* ----------------------------------------------------------------------
       3. SA PAEDIATRIC TOXICOLOGY & ENVENOMATION
       ---------------------------------------------------------------------- */
    toxicology: {
      organophosphate: {
        title: 'Organophosphate / Carbamate Poisoning (SA High-Priority)',
        recognition: 'SLUDGE / DUMBELS cholinergic toxidrome: pinpoint pupils (miosis), bronchorrhoea, bronchospasm, bradycardia, sweating, fasciculations, seizures, coma.',
        protocol: [
          'PPE & Decontamination FIRST: Gloves/apron, remove all contaminated clothing, wash skin/hair thoroughly with soap & water.',
          'Airway & Oxygen BEFORE Atropine: Suction copious secretions; give 100% O₂ (atropine in severe hypoxia risks VF).',
          'Atropine Doubling Protocol: Start 0.02–0.05 mg/kg IV (min 0.1 mg, max 2 mg initial). Reassess every 5 minutes — if secretions/wheeze/bradycardia persist, DOUBLE the previous dose until full atropinisation.',
          'Endpoints of Atropinisation (Target ALL 3): Clear chest on auscultation (dry lungs), HR > 100–120 bpm, systolic BP adequate. (Pupil size is NOT an endpoint!)',
          'Maintenance Infusion (SA STG Sec 18.1.9, Jul 2026): Once atropinised (double q3–5 min with NO max dose, e.g. 10 kg: 0.5→1→2→4→8 mg), start undiluted IV atropine infusion (0.5 mg/mL, or 1 mg/mL if high dose) via syringe driver at 10–20% of total loading dose/hr. Wean over ≥24 hours (never stop abruptly). Tachycardia & dilated pupils are NOT contraindications in acute resuscitation.',
          'Oximes (Pralidoxime / Obidoxime): Discuss with Poison Information Helpline (0861 555 777) for confirmed organophosphate with nicotinic weakness; avoid suxamethonium during RSI (prolonged paralysis).'
        ],
        source: 'SA Paediatric STG & Western Cape / Red Cross Poison Information Centre'
      },
      paracetamol: {
        title: 'Paracetamol (Acetaminophen) Overdose — SA STG Ch. 18 20-Hour 2-Bag IV NAC (200 mg/kg over 4h + 100 mg/kg over 16h)',
        threshold: 'Plot serum paracetamol at ≥ 4 hours post single acute ingestion on the Rumack-Matthew nomogram (treatment line: 150 mcg/mL = 1,000 µmol/L at 4 h). Start NAC empirically if > 150 mg/kg ingested and 4h level will be delayed beyond 8 hours, or in staggered overdose / elevated ALT.',
        source: 'SA Paediatric STG Ch. 18 (Poisoning, July 2026)'
      },
      paraffinAndCaustics: {
        title: 'Paraffin (Hydrocarbon) & Caustic Ingestions',
        rules: [
          'NEVER induce vomiting, NEVER perform gastric lavage, and NEVER give activated charcoal (aspiration pneumonitis / perforation risk).',
          'Paraffin: Observe minimum 6 hours with SpO₂ and respiratory rate. If asymptomatic with normal SpO₂ and clear chest at 6 h → safe to discharge. If tachypnoea, cough, fever, or hypoxia → admit, O₂, supportive care; routine antibiotics & steroids are NOT indicated unless secondary bacterial infection develops.',
          'Caustics (bleach/drain cleaner/battery acid): Keep NPO, check airway/stridor, IV fluids & analgesia, urgent paediatric surgical/GI consult for endoscopy within 12–24 h if symptomatic or strong alkali/acid ingested. Button battery in oesophagus = TRUE SURGICAL EMERGENCY (< 2 h).'
        ],
        source: 'SA Paediatric STG Ch. 18 (Poisoning, July 2026)'
      },
      envenomation: {
        title: 'SA Snakebite & Scorpion Envenomation',
        syndromes: [
          { type: 'Cytotoxic (Puff Adder, Mozambique Spitting Cobra)', signs: 'Rapidly progressive painful swelling, blistering, necrosis, compartment-like swelling (rarely true compartment syndrome).', action: 'Immobilise limb, analgesia, IV fluids, mark swelling edge hourly. SAIMR Polyvalent Antivenom ONLY if progressive swelling (> half limb in 6 h / crossing major joint), systemic shock, or coagulopathy.' },
          { type: 'Neurotoxic (Black Mamba, Cape Cobra)', signs: 'Ptosis, diplopia, bulbar palsy, pooling secretions, rapid descending respiratory paralysis.', action: 'EARLY airway protection & mechanical ventilation + urgent SAIMR Polyvalent Antivenom (pre-load adrenaline readiness for anaphylaxis).' },
          { type: 'Haemotoxic (Boomslang, Vine Snake)', signs: 'Delayed (6–48 h) incoagulable blood, oozing from puncture sites, haematuria, intracranial bleed.', action: '20-minute whole blood clotting test (WBCT) + INR/fibrinogen. Boomslang requires SAIMR Monovalent Boomslang Antivenom (polyvalent does NOT cover boomslang!).' },
          { type: 'Scorpion Sting (Parabuthus — thick tail, small pincers)', signs: 'Severe local pain, hypersalivation, dysphagia, autonomic storm, hypertension/arrhythmias, respiratory failure.', action: 'Analgesia, airway support, benzodiazepines for agitation; SAIMR Scorpion Antivenom for systemic neurotoxicity/bulbar signs.' }
        ],
        helpline: 'SA National Poisons Information Helpline (24/7): 0861 555 777',
        source: 'SA Paediatric STG Ch. 18 (Poisoning / Envenomation, July 2026) & African Snakebite Institute / SAIMR'
      }
    },

    /* ----------------------------------------------------------------------
       4. SA PAEDIATRIC BLOOD PRODUCTS & TRANSFUSION
       ---------------------------------------------------------------------- */
    bloodProducts: [
      { id: 'prbc_std', name: 'Packed Red Blood Cells (Standard)', minMlKg: 10, maxMlKg: 15, rate: 'Over 3–4 hours (max 4 h per unit)', notes: 'Expected Hb rise ~2–3 g/dL per 10–15 mL/kg. Verify crossmatch & vitals at 15 min.' },
      { id: 'prbc_sam', name: 'Packed Red Blood Cells (SAM / Severe Anaemia / Heart Failure)', minMlKg: 5, maxMlKg: 10, rate: 'Slowly over 3–4 hours (with IV Furosemide 1 mg/kg at start in SAM/CCF per SA STG)', notes: 'CRITICAL SAM RULE: Never exceed 10 mL/kg in SAM (risk of fatal fluid overload & heart failure).' },
      { id: 'platelets', name: 'Platelets (Paediatric / Apheresis)', minMlKg: 10, maxMlKg: 15, rate: 'Over 30–60 minutes (max 1 adult unit)', notes: 'Indicated if active bleeding with Plt < 50, or prophylactic Plt < 10–20 (or < 50 pre-LP/surgery).' },
      { id: 'ffp', name: 'Fresh Frozen Plasma (FFP)', minMlKg: 10, maxMlKg: 15, rate: 'Over 30–60 minutes', notes: 'Active bleeding with coagulopathy (INR > 1.5 / prolonged aPTT) or DIC.' },
      { id: 'cryo', name: 'Cryoprecipitate', minMlKg: 5, maxMlKg: 10, rate: 'Over 30 minutes', notes: 'Hypofibrinogenaemia (< 1.0–1.5 g/L) with active bleeding / DIC.' },
      { id: 'exchange', name: 'Neonatal Double-Volume Exchange Transfusion', minMlKg: 160, maxMlKg: 160, rate: '2 × blood volume (80 mL/kg × 2) in 5–10 mL aliquots over 1–2 h', notes: 'For severe neonatal hyperbilirubinaemia / ABE per SA Neonatal Bilirubin charts.' }
    ],

    /* ----------------------------------------------------------------------
       5. SA EMPIRIC SEPSIS & ANTIMICROBIAL STEWARDSHIP (SA STG)
       ---------------------------------------------------------------------- */
    abxScenarios: [
      {
        id: 'neo_early',
        title: 'Early-Onset Neonatal Sepsis (< 72 hours of life)',
        organisms: 'GBS, E. coli, Listeria monocytogenes',
        firstLine: [
          { drug: 'Ampicillin', doseMgKg: 50, freq: 'IV Q12H (<7d) or Q8H (≥7d) — double to 100 mg/kg for meningitis', note: 'Covers GBS & Listeria.' },
          { drug: 'Gentamicin', doseMgKg: 5, freq: 'IV Q24H (term) or Q36–48H (preterm <32w)', note: 'Check trough level before 3rd dose (< 1–2 mg/L); monitor creatinine/urine output.' }
        ],
        escalation: 'If meningitis suspected or deteriorating: add/switch to Cefotaxime 50 mg/kg IV Q8–12H (AVOID Ceftriaxone in neonates — displaces bilirubin & precipitates with IV calcium).',
        stewardship: 'Blood culture + LP (if stable) BEFORE first dose. Stop at 36–48 h if cultures negative and baby clinically well.',
        source: 'SA Paediatric STG Ch. 19 (Neonatology)'
      },
      {
        id: 'neo_late_hai',
        title: 'Late-Onset / Hospital-Acquired Neonatal Sepsis (≥ 72 h)',
        organisms: 'Klebsiella (ESBL), Acinetobacter, S. aureus (MRSA), CoNS, Pseudomonas',
        firstLine: [
          { drug: 'Piperacillin-Tazobactam', doseMgKg: 100, freq: 'IV Q8H (over 30 min)', note: 'SA NICU workhorse for HAI where ESBL prevalence is moderate.' },
          { drug: 'Amikacin', doseMgKg: 15, freq: 'IV Q24H (extend interval in preterm/renal impairment)', note: 'Check trough before 3rd dose; nephro/ototoxicity watch.' }
        ],
        escalation: 'Septic shock, meningitis, or known unit ESBL/CRKP: Meropenem 20 mg/kg IV Q8H (40 mg/kg Q8H for meningitis) + Vancomycin 15 mg/kg IV Q8–12H if line-related/MRSA suspected.',
        stewardship: 'Review cultures strictly at 48 h: stop Vancomycin if no Gram-positive/MRSA growth; narrow Meropenem immediately once sensitivities return.',
        source: 'SA Paediatric STG Ch. 19 & Ch. 23'
      },
      {
        id: 'paed_septic_shock',
        title: 'Community-Acquired Paediatric Septic Shock (> 1 month)',
        organisms: 'S. pneumoniae, N. meningitidis, S. aureus, Gram-negatives',
        firstLine: [
          { drug: 'Ceftriaxone', doseMgKg: 80, freq: 'IV daily (100 mg/kg/day for meningitis, max 4 g/day)', note: 'Give within 1 hour of recognising septic shock (APLS 7e / SA STG).' }
        ],
        escalation: 'Add Cloxacillin 50 mg/kg IV Q6H (or Vancomycin 15 mg/kg IV Q6H if MRSA/necrotising/shock) if staphylococcal focus suspected. Hospital-acquired shock: Meropenem 20 mg/kg IV Q8H + Amikacin 15 mg/kg IV daily.',
        stewardship: 'Collect blood culture before antibiotics without delaying > 15 min in shock. Reassess at 48 h for oral step-down or de-escalation.',
        source: 'SA Paediatric STG Ch. 8 & APLS 7e'
      },
      {
        id: 'paed_meningitis',
        title: 'Acute Bacterial Meningitis (> 1 month)',
        organisms: 'S. pneumoniae, N. meningitidis, H. influenzae',
        firstLine: [
          { drug: 'Ceftriaxone', doseMgKg: 100, freq: 'IV daily (or 50 mg/kg Q12H; max 4 g/day)', note: 'First dose immediately — never delay for CT or LP if unstable/raised ICP.' },
          { drug: 'Dexamethasone (Adjunct)', doseMgKg: 0.15, freq: 'IV Q6H for 4 days (give BEFORE or WITH 1st antibiotic dose)', note: 'Reduces hearing loss in Hib/pneumococcal meningitis; avoid in neonates.' }
        ],
        escalation: 'If HIV-exposed/infected or subacute (> 5 days) with basal enhancement/hydrocephalus: urgently investigate for TB Meningitis (SA STG TBM 4-drug regimen + prednisone).',
        stewardship: 'Perform LP when safe; tailor to CSF Gram stain, Xpert, and culture at 48 h.',
        source: 'SA Paediatric STG Ch. 8 & Ch. 13'
      },
      {
        id: 'sam_sepsis',
        title: 'Severe Acute Malnutrition (SAM) — Complicated / Sepsis',
        organisms: 'Gram-negatives (E. coli, Klebsiella, Salmonella), S. aureus',
        firstLine: [
          { drug: 'Ampicillin', doseMgKg: 50, freq: 'IV Q6H for 2 days (then oral Amoxicillin)', note: 'All complicated SAM children receive empiric IV antibiotics even without fever.' },
          { drug: 'Gentamicin', doseMgKg: 7.5, freq: 'IV/IM daily for 7 days (check renal function/urine output)', note: 'If septic shock or not improving at 48 h, escalate to Ceftriaxone 80 mg/kg IV daily.' }
        ],
        escalation: 'Remember SAM fluid lockout: NO routine 20 mL/kg boluses (use 10 mL/kg over 1 h only for true shock + monitor closely for overload).',
        stewardship: 'Screen actively for TB and HIV per SA Paediatric STG Ch. 2.',
        source: 'SA Paediatric STG Ch. 2 (SAM)'
      },
      {
        id: 'febrile_neutropenia',
        title: 'Febrile Neutropenia (ANC < 0.5 × 10⁹/L)',
        organisms: 'Pseudomonas aeruginosa, Enterobacterales, Viridans streptococci, S. aureus',
        firstLine: [
          { drug: 'Piperacillin-Tazobactam', doseMgKg: 100, freq: 'IV Q6–8H (max 4.5 g/dose)', note: 'Give within 60 minutes of fever (≥ 38.0°C sustained or ≥ 38.3°C once).' },
          { drug: 'Amikacin', doseMgKg: 15, freq: 'IV daily (add if septic shock or high-risk)', note: 'Check renal function & trough levels.' }
        ],
        escalation: 'If haemodynamically unstable, mucositis, or port-a-cath infection: switch to Meropenem 20 mg/kg IV Q8H + Vancomycin 15 mg/kg IV Q6H. Add antifungal if fever persists > 96 h.',
        stewardship: 'Peripheral + central line cultures before antibiotics; de-escalate once afebrile & ANC recovering.',
        source: 'SA Paediatric STG / Oncology Supportive Care'
      }
    ],
    stewardshipChecklist: [
      'Blood / CSF / urine cultures collected BEFORE first antibiotic dose (without delaying septic shock > 15 min).',
      'Neonatal safety check: NEVER give Ceftriaxone to neonates (use Cefotaxime).',
      'Renal dosing check: Verify creatinine / eGFR & urine output before dosing Gentamicin, Amikacin, Vancomycin, or Meropenem.',
      '48–72 Hour Hard Stop: Review cultures, stop empiric Vancomycin/Meropenem if negative, and step down to targeted narrow-spectrum or oral therapy.'
    ]
  };

  window.HUB_CRASH_TOX_ABX = HUB_CRASH_TOX_ABX;
})();
