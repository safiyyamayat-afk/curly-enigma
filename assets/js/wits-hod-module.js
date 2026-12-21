/* ============================================================================
   Mayat Study Hub v35.0 — Wits Paediatrics HOD Edition Module
   (window.WITS_HOD_MODULE)
   Provides:
   - FC Paed(SA) Part II Viva Traps (6 Core Topics × 5 Traps = 30 Oral Traps)
   - SA-Contextualised SPIKES Communication Scripts (3 Scenarios)
   - Interactive Long-Case Biopsychosocial Formulation Builder (1-Tap Copy)
   - SA Children's Act & Adolescent HEADSS Quick Card
   - Paediatric Palliative Care & End-of-Life Bundle (PatchSA / SA STG)
   - 1-Tap Procedure Consent & Post-Procedure Checklists (LP, ICD, BMA, UVC/UAC, Exchange)
   - SA Consultant Ward Pearls Card (15 High-Yield Bedside Pearls)
   Zero Raw LaTeX • Clean Unicode • Local-Only POPIA-Safe State
   ============================================================================ */
(function (global) {
  'use strict';

  const FORMULATION_KEY = 'mayat_hod_longcase_v1';

  const state = {
    vivaTopic: 'dka',
    revealedTraps: {},
    spikesTab: 'bad-news',
    procTab: 'lp',
    procChecked: {},
    longCase: loadLongCase()
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadLongCase() {
    try {
      const raw = global.localStorage && global.localStorage.getItem(FORMULATION_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      problems: '',
      nutrition: '',
      neurodev: '',
      social: ''
    };
  }

  function saveLongCase() {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(FORMULATION_KEY, JSON.stringify(state.longCase));
      }
    } catch (e) {}
  }

  /* --------------------------------------------------------------------------
     1. FC PAED(SA) PART II VIVA TRAPS (6 CORE REGISTRAR TOPICS × 5 TRAPS)
     -------------------------------------------------------------------------- */
  const VIVA_TOPICS = [
    {
      id: 'dka',
      title: 'DKA (Diabetic Ketoacidosis)',
      ref: 'SA STG Ch. 7.5.2.2 • ISPAD • CHBAH 2024',
      traps: [
        {
          num: 1,
          title: 'Trap 1: The Premature IV Insulin Bolus',
          scenario: 'A 6-year-old presents with pH 7.08, glucose 28 mmol/L, and ketones +++. The intern asks if they should give a stat IV insulin bolus of 0.1 U/kg right now to bring the sugar down fast.',
          answer: 'Absolutely not. NEVER give an IV insulin bolus in paediatric DKA, and delay starting the continuous insulin infusion (0.05–0.1 U/kg/h) until 1 hour AFTER isotonic fluid resuscitation has commenced. Early rapid osmolar shifts and premature insulin boluses significantly increase the risk of fatal cerebral oedema.'
        },
        {
          num: 2,
          title: 'Trap 2: The "Normal" Serum Potassium Trap',
          scenario: 'Admission K⁺ is 4.4 mmol/L and the child has passed urine. The intern wants to withhold KCl until K⁺ drops below 3.5 mmol/L.',
          answer: 'Every child in DKA is profoundly total-body potassium depleted despite a normal or slightly elevated admission K⁺ (from acidosis-driven extracellular shift). Once insulin starts and acidosis corrects, K⁺ plummets rapidly causing lethal arrhythmias. Add KCl (40 mmol/L) to maintenance fluids as soon as K⁺ < 5.5 mmol/L and urine output is confirmed.'
        },
        {
          num: 3,
          title: 'Trap 3: Stopping Insulin When Glucose Hits 13 mmol/L',
          scenario: 'At hour 6, glucose is 12.8 mmol/L, but pH is still 7.18 and anion gap is 22. The nurse asks to stop the insulin drip to prevent hypoglycaemia.',
          answer: 'Never stop the insulin infusion while ketoacidosis persists (pH < 7.30, HCO₃⁻ < 15, open anion gap). Instead, add 5% (or 10%) dextrose to the maintenance fluid (2-bag system) once glucose falls below 14–15 mmol/L (or falls >5 mmol/L/h) so insulin can continue clearing ketones safely.'
        },
        {
          num: 4,
          title: 'Trap 4: Routine Bicarbonate for pH 7.02',
          scenario: 'The child’s pH is 7.02 with Kussmaul breathing. Should you give 1 mmol/kg of 8.5% NaHCO₃?',
          answer: 'No. Routine IV sodium bicarbonate is contraindicated in paediatric DKA — it causes paradoxical CNS acidosis, hypokalaemia, impaired oxygen delivery, and increases cerebral oedema risk. Bicarbonate is reserved exclusively for PICU rescue in life-threatening hyperkalaemia or refractory shock with pH < 6.9.'
        },
        {
          num: 5,
          title: 'Trap 5: Delaying Osmotherapy for a CT Scan',
          scenario: 'At hour 10, the child develops a severe headache, vomiting, HR drops from 130 to 72 bpm, and GCS falls from 15 to 11. The MO books an urgent CT brain before giving hypertonic saline.',
          answer: 'Cerebral oedema is a clinical diagnosis and an immediate bedside emergency. Treat IMMEDIATELY at the bedside BEFORE any CT: elevate head 30°, reduce fluid rate by 1/3, give hypertonic saline (SA STG: 5% NaCl 3 mL/kg IV over 10–15 min, or unit-stocked 3% NaCl 3–5 mL/kg) OR Mannitol 0.5–1 g/kg IV, and call PICU. Only image after stabilisation.'
        }
      ]
    },
    {
      id: 'sam',
      title: 'Severe Acute Malnutrition (SAM)',
      ref: 'SA STG Ch. 2.4.1 • WHO 10-Step • CHBAH 2024',
      traps: [
        {
          num: 1,
          title: 'Trap 1: The Fatal 20 mL/kg Saline Bolus',
          scenario: 'An 18-month-old with bipedal oedema and diarrhoea has sunken eyes and dry mucosae. The casualty doctor orders 20 mL/kg 0.9% NaCl IV stat.',
          answer: 'Fatal trap. SAM hearts have reduced myocardial mass and impaired sodium-pump handling; routine 20 mL/kg IV boluses precipitate lethal pulmonary oedema and heart failure. Rehydrate orally/via NGT with ReSoMal (5 mL/kg q30min × 2h, then 5–10 mL/kg/h; or half-strength Hydrol if ReSoMal is out of stock). Give IV fluids ONLY in true decompensated shock: 15 mL/kg over 1 hour (Half-Strength Darrows/5% Dextrose or Ringer’s Lactate + 5% Dextrose) while monitoring HR/RR every 15 min.'
        },
        {
          num: 2,
          title: 'Trap 2: Starting Iron on Day 1',
          scenario: 'Admission Hb is 7.2 g/dL in a kwashiorkor toddler. The intern prescribes oral ferrous sulphate on Day 1.',
          answer: 'Strictly withhold iron during the stabilisation phase. In SAM, transferrin is low so free unbound iron promotes bacterial overgrowth (worsening Gram-negative sepsis) and oxidative cellular injury. Start iron ONLY in the rehabilitation phase once appetite returns, oedema resolves, and the child is gaining weight on F-100/RUTF.'
        },
        {
          num: 3,
          title: 'Trap 3: Giving Furosemide for Nutritional Oedema',
          scenario: 'The child has +++ bilateral pitting oedema to the thighs. Should you give IV Furosemide 1 mg/kg to offload the oedema?',
          answer: 'Never give diuretics for nutritional oedema in SAM. The oedema reflects hypoalbuminaemia, endothelial leak, and intracellular potassium depletion — the child is often intravascularly depleted. Furosemide worsens hypovolaemia and hypokalaemia and can trigger shock and death.'
        },
        {
          num: 4,
          title: 'Trap 4: Waiting for Fever Before Giving Antibiotics',
          scenario: 'The child is afebrile (36.1 °C) with a normal WCC of 7.8. Can you hold off on antibiotics?',
          answer: 'No. Children with SAM have blunted inflammatory and febrile responses and frequently harbour occult Gram-negative bacteraemia without fever or leukocytosis. Every inpatient with complicated SAM receives empiric broad-spectrum IV antibiotics on admission (SA STG: Ampicillin + Gentamicin, or Ceftriaxone/Cefotaxime if septic/meningitis suspected) plus mandatory HIV and TB screening.'
        },
        {
          num: 5,
          title: 'Trap 5: Transfusing 15–20 mL/kg PRBC for Hb 5.5 g/dL',
          scenario: 'A stable SAM child without cardiac failure has Hb 5.5 g/dL. Should you transfuse 15 mL/kg packed red cells?',
          answer: 'No. In SAM, transfuse ONLY if Hb < 4 g/dL (or 4–6 g/dL WITH respiratory distress/heart failure). When indicated, give a cautious maximum of 10 mL/kg PRBC slowly over 3–4 hours with IV Furosemide 1 mg/kg at the start, and withhold feeds during the transfusion.'
        }
      ]
    },
    {
      id: 'palf',
      title: 'Paediatric Acute Liver Failure (PALF)',
      ref: 'SA STG Ch. 1.7 / Ch. 18 • WDGMC Transplant Criteria',
      traps: [
        {
          num: 1,
          title: 'Trap 1: Correcting INR 3.8 with Routine FFP',
          scenario: 'A 4-year-old with viral hepatitis A has INR 3.8 and no active bleeding. The registrar wants to transfuse FFP 15 mL/kg to normalise the INR.',
          answer: 'Do not give prophylactic FFP in PALF without active bleeding or an invasive procedure. FFP obliterates the single most important prognostic marker for liver transplant listing (serial INR trend), adds volume/sodium load that worsens cerebral oedema, and risks TRALI. Give IV Vitamin K₁ (0.3 mg/kg, max 10 mg × 3 days) first to exclude vitamin K deficiency.'
        },
        {
          num: 2,
          title: 'Trap 2: Missing Encephalopathy in Infants',
          scenario: 'A 10-month-old with acute hepatitis has INR 2.4. The MO says there is no hepatic encephalopathy because the baby has no asterixis.',
          answer: 'Asterixis and West Haven grading do not apply to infants and young children. Early paediatric hepatic encephalopathy presents subtly as inconsolable crying, sleep-wake inversion, irritability, or poor feeding. Moreover, PALF is defined in children as INR ≥ 2.0 (uncorrected by Vitamin K) EVEN WITHOUT encephalopathy (or INR ≥ 1.5 WITH encephalopathy).'
        },
        {
          num: 3,
          title: 'Trap 3: Sedating an Agitated PALF Child with Midazolam',
          scenario: 'The child with Grade II hepatic encephalopathy becomes agitated at night. The intern charts IV Midazolam 0.1 mg/kg.',
          answer: 'Avoid benzodiazepines and sedatives in non-intubated PALF patients. Impaired hepatic clearance prolongs coma, masks progression to Grade III–IV encephalopathy and herniation, and precipitates respiratory arrest. Check glucose immediately (hypoglycaemia mimics agitation!), nurse 30° head-up, and escalate to PICU for controlled intubation if Grade III–IV.'
        },
        {
          num: 4,
          title: 'Trap 4: Late Referral to Wits Donald Gordon (WDGMC)',
          scenario: 'You decide to wait until the child reaches Grade IV coma before contacting the WDGMC Paediatric Liver Transplant team.',
          answer: 'Unacceptable delay. Contact the WDGMC / tertiary hepatology transplant unit EARLY — as soon as INR ≥ 2.0 (post Vitamin K), ANY encephalopathy develops, lactate rises, or non-paracetamol King’s College / LIU criteria are approached. Early discussion enables safe transfer before cerebral oedema or multi-organ failure makes the child untransplantable.'
        },
        {
          num: 5,
          title: 'Trap 5: Forgetting Empiric NAC & Metabolic/Toxin Mimics',
          scenario: 'The child’s Hepatitis A IgM is pending and paracetamol history is denied. Should you still check paracetamol/toxins and consider NAC?',
          answer: 'Yes. Always take a non-judgemental history for paracetamol, traditional/herbal remedies (muthi/impila), mushrooms, and valproate/INH/ART hepatotoxicity, and send serum paracetamol regardless of history. Start IV N-acetylcysteine (NAC) early for suspected paracetamol toxicity and discuss empiric NAC in indeterminate PALF per hepatology guidance, while maintaining high-GIR dextrose (preventing hypoglycaemia) and broad-spectrum antimicrobial cover.'
        }
      ]
    },
    {
      id: 'status',
      title: 'Status Epilepticus',
      ref: 'SA STG Ch. 13.2.1 • APLS 7e • CHBAH 2024',
      traps: [
        {
          num: 1,
          title: 'Trap 1: Giving a 3rd & 4th Dose of Benzodiazepine',
          scenario: 'The child received buccal midazolam at the clinic and IV lorazepam 0.1 mg/kg in casualty, and is still convulsing 5 minutes later. The intern draws up a third dose of lorazepam.',
          answer: 'Stop at TWO total doses of benzodiazepine (including pre-hospital doses!). A third dose rarely terminates status and sharply increases the risk of apnoea, hypotension, and unplanned intubation. Move immediately to a 2nd-line IV loading agent (Phenobarbitone 20 mg/kg, Phenytoin 20 mg/kg, or Levetiracetam 40–60 mg/kg per SA STG / unit stock).'
        },
        {
          num: 2,
          title: 'Trap 2: Missing Hypoglycaemia or Hyponatraemia',
          scenario: 'A 9-month-old with gastroenteritis has refractory seizures despite lorazepam and phenobarbitone. No bedside glucose or blood gas has been checked.',
          answer: 'Always check bedside capillary glucose (mmol/L) within the first 2 minutes of every convulsion — treat <3.0 mmol/L (<2.6 neonate) immediately with 10% dextrose 2 mL/kg IV. In refractory infant seizures, check a VBG immediately for hyponatraemia (Na⁺ <125 mmol/L → treat with 3–5 mL/kg 3% NaCl or 3 mL/kg 5% NaCl) and hypocalcaemia.'
        },
        {
          num: 3,
          title: 'Trap 3: Rapid Phenytoin Push in Dextrose',
          scenario: 'The nurse mixes Phenytoin 20 mg/kg into 5% Dextrose and plans to push it over 5 minutes.',
          answer: 'Two critical medication-safety errors: (1) Phenytoin precipitates in dextrose — it MUST be diluted ONLY in 0.9% NaCl; (2) Infusing faster than 1 mg/kg/min (minimum 20 minutes) causes fatal bradyarrhythmias, AV block, and severe hypotension. Continuous ECG and BP monitoring are mandatory, and watch for extravasation (purple glove syndrome).'
        },
        {
          num: 4,
          title: 'Trap 4: Sodium Valproate in an Infant < 2 Years',
          scenario: 'A 10-month-old with unexplained developmental delay and status epilepticus needs a 2nd-line AED. The registrar suggests IV Sodium Valproate.',
          answer: 'Avoid Sodium Valproate in children <2 years with unexplained seizures or developmental delay due to the risk of fatal valproate-induced hepatotoxicity in undiagnosed mitochondrial (POLG) or inborn metabolic disorders. Use Phenobarbitone, Levetiracetam, or Phenytoin instead.'
        },
        {
          num: 5,
          title: 'Trap 5: Forgetting Pyridoxine in Neonatal Refractory Seizures',
          scenario: 'A 6-day-old term neonate continues seizing despite phenobarbitone 40 mg/kg total and levetiracetam, with normal glucose, Ca²⁺, Mg²⁺, and septic screen.',
          answer: 'Always consider Pyridoxine-dependent epilepsy (PDE) in refractory neonatal seizures. Administer IV Pyridoxine 100 mg (with cardiorespiratory/apnoea monitoring — can cause transient hypotonia/apnoea) and consider pyridoxal-5-phosphate / folinic acid in consultation with paediatric neurology.'
        }
      ]
    },
    {
      id: 'neonatal-sepsis',
      title: 'Neonatal Sepsis (EONS / LONS)',
      ref: 'SA STG Ch. 19.5 • CHBAH Neonatal Protocols',
      traps: [
        {
          num: 1,
          title: 'Trap 1: Prescribing Ceftriaxone to a Neonate',
          scenario: 'A 12-day-old jaundiced neonate presents with lethargy and apnoea. The MO charts IV Ceftriaxone 100 mg/kg.',
          answer: 'Ceftriaxone is strictly contraindicated in neonates (especially hyperbilirubinaemic or receiving IV calcium): (1) displaces bilirubin from albumin → kernicterus; (2) precipitates irreversibly with IV calcium (TPN, Ringer’s Lactate) causing fatal pulmonary/renal emboli; (3) causes biliary sludging. Use Cefotaxime + Ampicillin (or unit LONS regimen).'
        },
        {
          num: 2,
          title: 'Trap 2: Using EONS Antibiotics for a Day-10 NICU Baby',
          scenario: 'A 1.1 kg preterm baby in NICU on Day 10 develops new apnoeas, feed intolerance, and mottled perfusion. The intern restarts Ampicillin + Gentamicin.',
          answer: 'Late-onset neonatal sepsis (>72 hours in hospital) in SA public NICUs is dominated by nosocomial Gram-negatives (ESBL Klebsiella pneumoniae, Acinetobacter, Pseudomonas), CoNS, and MRSA — Ampicillin + Gentamicin will fail. Draw blood cultures immediately and start unit-antibiogram LONS cover (e.g., Piperacillin-Tazobactam + Amikacin, or Meropenem ± Vancomycin if ESBL/line sepsis suspected).'
        },
        {
          num: 3,
          title: 'Trap 3: Trusting a Flat Fontanelle to Exclude Meningitis',
          scenario: 'A septic 9-day-old has a soft, flat anterior fontanelle and no neck stiffness. Can you skip the lumbar puncture?',
          answer: 'Never. Up to 40% of neonates with confirmed bacterial meningitis have a flat fontanelle and zero meningism. Perform an LP in every neonate with suspected LONS, positive blood culture, or neurological signs once cardiorespiratory stability allows — meningitis changes antibiotic choice, dosing, and duration (14–21 days).'
        },
        {
          num: 4,
          title: 'Trap 4: Forgetting the 48-Hour Stewardship Stop Rule',
          scenario: 'A term baby started on Ampicillin + Gentamicin for maternal prolonged ROM is completely well at 48 hours with negative blood culture and normal serial CRP. Should you complete 5–7 days "just to be safe"?',
          answer: 'No. Stop empiric antibiotics at 36–48 hours if the blood culture is negative, serial CRPs are normal, and the baby is clinically well. Unnecessary prolonged neonatal antibiotics increase NEC, invasive fungal sepsis, late-onset resistant sepsis, and mortality.'
        },
        {
          num: 5,
          title: 'Trap 5: Missing Hypothermia & Maternal Syphilis/HIV',
          scenario: 'A 4-day-old presents with temp 35.1 °C, grunting, and snuffles. You treat sepsis, but did you check maternal booking AND repeat 32–36 week RPR and HIV?',
          answer: 'Always verify BOTH booking and third-trimester (32–36w) maternal RPR and HIV results (seroconversion in late pregnancy is common in SA!). Treat hypothermia aggressively (KMC/radiant warmer — cold stress drives hypoxia and hypoglycaemia), and if congenital syphilis is possible, give IV Benzylpenicillin for 10 days.'
        }
      ]
    },
    {
      id: 'nephrotic',
      title: 'Nephrotic Syndrome',
      ref: 'SA STG Ch. 6.4 • CHBAH Renal Protocols',
      traps: [
        {
          num: 1,
          title: 'Trap 1: Giving Furosemide Alone to an Intravascularly Depleted Child',
          scenario: 'A 4-year-old with massive anasarca (albumin 11 g/L) has tachycardia (HR 148), CRT 4 s, abdominal pain, and oliguria. The intern prescribes IV Furosemide 2 mg/kg.',
          answer: 'Dangerous trap! Severe hypoalbuminaemia causes intravascular hypovolaemia despite massive third-space oedema. Giving Furosemide alone worsens hypovolaemic shock, acute kidney injury, and renal vein/cerebral venous sinus thrombosis. Resuscitate intravascular volume carefully (20% salt-poor Albumin 0.5–1 g/kg over 2–4h with Furosemide 1 mg/kg mid/end-infusion ONLY once perfusion is restored, or isotonic crystalloid if shocked).'
        },
        {
          num: 2,
          title: 'Trap 2: Missing Spontaneous Bacterial Peritonitis (SBP)',
          scenario: 'A child with relapsing nephrotic syndrome develops fever 38.4 °C and diffuse abdominal tenderness. The intern attributes the pain to ascites.',
          answer: 'Fever plus abdominal pain in nephrotic syndrome is Spontaneous Bacterial Peritonitis (SBP — classically Streptococcus pneumoniae or Gram-negative bacilli) until proven otherwise. Perform diagnostic ascitic tap if safe, draw blood cultures, and start empiric IV Ceftriaxone/Cefotaxime immediately.'
        },
        {
          num: 3,
          title: 'Trap 3: Steroid Dosing by Oedematous Weight & Missing Secondary SA Causes',
          scenario: 'A 9-year-old presents with new nephrotic syndrome, microscopic haematuria, BP 135/90, and low C3. Should you start oral Prednisone 2 mg/kg on current oedematous weight?',
          answer: 'Two traps: (1) Always calculate Prednisone (60 mg/m²/day or 2 mg/kg/day, max 60 mg) on DRY/ideal weight (not oedematous weight); (2) Atypical features (age <1y or >8–10y, persistent hypertension, macroscopic haematuria, low C3/C4, renal dysfunction) require screening for SA secondary causes (HIVAN, Hep B, Syphilis, SLE, PIGN) and early Paediatric Nephrology referral for renal biopsy.'
        },
        {
          num: 4,
          title: 'Trap 4: Giving Live Vaccines on High-Dose Prednisone',
          scenario: 'The mother asks for the child’s 18-month measles booster while on Prednisone 2 mg/kg/day.',
          answer: 'Live attenuated vaccines (Measles, Varicella, BCG, Rotavirus, OPV) are contraindicated while on high-dose steroids (≥2 mg/kg/day or ≥20 mg/day for ≥14 days) — defer until ≥1 month after stopping steroids. DO ensure inactivated Pneumococcal (PCV/PPSV23) and annual influenza vaccination, and give VZIG/IV Acyclovir urgently if exposed to chickenpox.'
        },
        {
          num: 5,
          title: 'Trap 5: Forgetting Venous Thromboembolism & Renal Protection',
          scenario: 'A nephrotic child develops sudden flank pain, macroscopic haematuria, and worsening leg swelling (or severe headache). What is your immediate differential?',
          answer: 'Hypercoagulability (urinary loss of antithrombin III, protein S, raised fibrinogen, haemoconcentration) causes renal vein thrombosis (flank pain + haematuria), DVT/PE, or cerebral venous sinus thrombosis (headache/seizures). Avoid unnecessary femoral/central lines, keep mobile, prevent dehydration, and discuss anticoagulation (LMWH) with Paediatric Nephrology.'
        }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     2. SA-CONTEXTUALISED SPIKES COMMUNICATION SCRIPTS (3 SCENARIOS)
     -------------------------------------------------------------------------- */
  const SPIKES_SCRIPTS = [
    {
      id: 'bad-news',
      label: 'Breaking Bad News (T21 / Malignancy / EoL)',
      title: 'Breaking Bad News — New Trisomy 21, Childhood Malignancy, or Brain Death / Withdrawal of Care',
      context: 'CMSA FC Paed(SA) Part II Communication Station • SA Public Sector Context (Interpreter, Extended Family, PatchSA)',
      steps: [
        { letter: 'S', name: 'Setting Up', script: 'Arrange a private, quiet room; silence bleeps/phone; invite the caregiver’s chosen support person (partner, gogo/aunt). Confirm preferred home language — use a trained interpreter (never a child/cleaner). Sit at eye level with tissues ready.' },
        { letter: 'P', name: 'Perception', script: '"Before I share the results, could you tell me what you have understood so far about why [Child’s name] is in hospital and what the doctors have been worried about?"' },
        { letter: 'I', name: 'Invitation', script: '"I have the results of the tests/scans we discussed. Would you like me to explain everything clearly now, or is there someone else you want here with you?"' },
        { letter: 'K', name: 'Knowledge (Warning Shot + Plain Language)', script: 'Give a gentle warning shot: "I am very sorry — the results are not what we had hoped for." Pause. State the diagnosis clearly without jargon: • Trisomy 21: "Your baby has Down syndrome (Trisomy 21). First, congratulations on your baby — let’s talk about what this means and how we will support [Name] to thrive." • Malignancy: "The bone marrow test shows leukaemia, which is a cancer of the blood — it is NOT caused by anything you did or didn’t do, and in children we have effective treatments." • Brain Death / EoL: "Despite everything we have done in ICU, [Name]’s brain has suffered irreversible injury and cannot recover. Our focus now is comfort, dignity, and keeping [Name] free of pain."' },
        { letter: 'E', name: 'Emotions (NURSE Empathy)', script: 'Pause and allow silence/tears. Name & validate: "I can see how shocking and heartbreaking this is. It is completely understandable to feel overwhelmed." Explicitly absolve parental guilt ("Nothing you did caused this").' },
        { letter: 'S', name: 'Strategy & Summary', script: 'Agree on concrete next 24–48h steps: MDT referrals (Genetics/Cardiology echo for T21; Paediatric Oncology; Social Worker for CDG grant; PatchSA/palliative team for EoL), written summary, follow-up meeting time, and check understanding: "What feels most important to ask right now?"' }
      ]
    },
    {
      id: 'hiv-disclosure',
      label: 'Paediatric HIV Disclosure (Older Child)',
      title: 'Paediatric HIV Disclosure to an Older Child (SA NDoH HIV Disclosure Guidelines)',
      context: 'Partial disclosure (5–7 yrs) → Full disclosure by 8–10 yrs (mandatory before adolescence to protect ART adherence & prevent horizontal transmission)',
      steps: [
        { letter: 'S', name: 'Setting Up & Caregiver Preparation', script: 'Meet the caregiver ALONE first to explore fears (stigma, blame, school gossip, anger) and assess the child’s cognitive maturity. Emphasise that children who know their status have significantly better ART adherence and lower anxiety than children who guess in silence.' },
        { letter: 'P', name: 'Perception (Child’s Own Words)', script: 'With caregiver present, ask the child gently: "You come to clinic and take your medicine every day — what do you think these medicines are helping your body do?"' },
        { letter: 'I', name: 'Invitation & Pacing', script: 'Check readiness with both caregiver and child: "You are growing up and doing so well with your tablets. Would it help if we explain the exact name of the germ your medicine keeps asleep?"' },
        { letter: 'K', name: 'Knowledge (Child-Friendly Explanation)', script: 'Use age-appropriate metaphors (soldier cells / CD4 vs sleepy virus): "Inside your blood there is a germ called HIV. Your daily ART medicine puts the HIV germ to sleep so your soldier cells stay strong, you can play sport, go to school, grow up, and live a long, healthy life. You CANNOT catch or pass it by hugging, sharing cups, or playing."' },
        { letter: 'E', name: 'Emotions & Safe Space', script: 'Normalise feelings: "It is okay to feel surprised, sad, or have lots of questions. You are still the exact same brave [Name], and you did nothing wrong." Agree on safe-disclosure boundaries ("Who is safe to talk to about your medicine — mom/gogo/doctor").' },
        { letter: 'S', name: 'Strategy & Ongoing Support', script: 'Schedule a 2–4 week follow-up check-in (disclosure is a process, not a single event), connect to Adolescent HIV Youth Club / peer support (e.g., HSCC teen club), review TLD/ART adherence, and screen caregiver wellbeing.' }
      ]
    },
    {
      id: 'vaccine-hesitancy',
      label: 'Addressing Vaccine Hesitancy',
      title: 'Addressing Vaccine Hesitancy (EPI-SA & Road-to-Health Booklet)',
      context: 'Empathetic, non-confrontational presumptive + motivational interviewing approach (never shame or dismiss caregiver concerns)',
      steps: [
        { letter: 'S', name: 'Setting Up (Alliance First)', script: 'Start from shared ground: "I can tell how much you care about keeping [Name] safe and healthy — we both want the exact same thing."' },
        { letter: 'P', name: 'Perception (Listen Without Interrupting)', script: '"Many parents hear worrying things on WhatsApp or from neighbours. What specific concerns or questions have you heard about the clinic vaccines?"' },
        { letter: 'I', name: 'Invitation (Ask Permission to Share)', script: '"Thank you for telling me honestly. Would it be okay if I share what we see here in the hospital and what the science shows about that specific concern?"' },
        { letter: 'K', name: 'Knowledge (Tailored, Myth-Specific Facts)', script: 'Address ONLY their stated concern clearly: • Autism/MMR: "Large studies of over 1 million children confirm vaccines do NOT cause autism." • Too many shots: "A baby’s immune system meets thousands of germs daily; EPI-SA vaccines use tiny safe pieces to train immunity without causing measles pneumonia, meningitis, or polio." • Fever/side effects: "Mild fever or a sore leg for 24–48h means the body is building protection — treat with weight-based paracetamol."' },
        { letter: 'E', name: 'Emotions & Respect', script: 'Validate fear without validating misinformation: "It makes total sense that you want to be 100% sure before putting anything into your baby’s body."' },
        { letter: 'S', name: 'Strategy & Catch-Up Plan', script: 'Offer a clear, low-friction catch-up schedule on the SA Road-to-Health Booklet (RtHB) today (or start with highest-priority vaccines like Measles/PCV/Hexaxim if caregiver prefers staged catch-up) and keep the door open warmly.' }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     3. SA CHILDREN'S ACT & ADOLESCENT HEADSS QUICK CARD
     -------------------------------------------------------------------------- */
  const CHILDRENS_ACT_RULES = [
    { item: 'Medical Treatment (Consent)', rule: 'Age ≥ 12 years (with sufficient maturity & mental capacity) may consent independently — Children’s Act 38 of 2005, s129(2).' },
    { item: 'Surgical Operation', rule: 'Age ≥ 12 years (with sufficient maturity) may consent ONLY WITH parental/guardian assistance — s129(3).' },
    { item: 'HIV Testing', rule: 'Age ≥ 12 years may consent independently; < 12 years if of sufficient maturity to understand benefits, risks & social implications — s130.' },
    { item: 'Contraceptives & Condoms', rule: 'Age ≥ 12 years — may NOT be refused condoms; other contraceptives provided after proper medical advice & exam without parental consent — s134.' },
    { item: 'Termination of Pregnancy (TOP)', rule: 'ANY age (Choice on Termination of Pregnancy Act 92 of 1996) — clinician MUST advise consulting a parent/trusted adult, but may NOT require parental consent or refuse care.' },
    { item: 'Emergency Life-Saving Care', rule: 'Hospital Superintendent / Clinical Manager may consent if parent unavailable or unreasonably refuses life-saving treatment (e.g., blood transfusion) — s129(6)–(10).' },
    { item: 'Mandatory Reporting (Form 22 & J88)', rule: 'Mandatory statutory duty to report suspected physical/sexual abuse or deliberate neglect on Form 22 (DSD / designated child protection org / SAPS) and document forensic injuries on J88 (s110). Sexual Offences Act: consensual peer sex 12–15 yrs is not reportable unless ≥2 yr age gap / coercion.' }
  ];

  const HEADSS_DOMAINS = [
    { k: 'H', name: 'Home', q: 'Who lives at home, primary caregiver, housing stability, food security, safety/domestic violence, adult TB contacts?' },
    { k: 'E', name: 'Education / Employment', q: 'School grade, attendance, recent drop in marks, bullying, learning difficulties, after-school care?' },
    { k: 'A', name: 'Activities & Peers', q: 'Friends, sport, church/community, screen/social media use, cyberbullying?' },
    { k: 'D', name: 'Drugs & Alcohol', q: 'Tobacco/vaping, alcohol, dagga, nyaope/tik, cough syrup (codeine) — self or peers?' },
    { k: 'S', name: 'Sexuality', q: 'Relationships, sexual activity, contraception/condoms, STI symptoms, pregnancy, coercion/abuse (confidentiality explained first)?' },
    { k: 'S', name: 'Suicide / Depression / Safety', q: 'Mood, sleep, hopelessness, self-harm or suicidal thoughts, road/neighbourhood safety, helmet/seatbelt?' }
  ];

  /* --------------------------------------------------------------------------
     4. PAEDIATRIC PALLIATIVE CARE & END-OF-LIFE BUNDLE (PATCHSA / SA STG)
     -------------------------------------------------------------------------- */
  const PALLIATIVE_LADDER = [
    { symptom: 'Pain & Dyspnoea (Opioid-Naïve — Oral)', rx: 'Oral Morphine (immediate release): 0.2–0.3 mg/kg/dose q4h PRN/regular (neonates: 0.05–0.1 mg/kg q4–6h). Titrate by 30–50% until comfortable; ALWAYS co-prescribe a stimulant/osmotic laxative (e.g., Lactulose/Senna).' },
    { symptom: 'Pain & Dyspnoea (IV / Subcutaneous)', rx: 'Morphine IV/SC bolus: 0.05–0.1 mg/kg q2–4h (or continuous SC/IV infusion 10–40 mcg/kg/h; neonates 5–20 mcg/kg/h). SC butterfly cannula avoids painful repeated IV cannulation in end-of-life care.' },
    { symptom: 'Terminal Agitation, Anxiety & Seizures', rx: 'Midazolam: Buccal/IN 0.2–0.3 mg/kg PRN, or IV/SC 0.05–0.1 mg/kg q2–4h (or continuous SC/IV infusion 20–60 mcg/kg/h). Combines smoothly with morphine for terminal dyspnoea/air hunger.' },
    { symptom: 'Terminal Secretions ("Death Rattle")', rx: 'Reposition semi-prone/lateral, gentle oral suction only (avoid deep traumatic suctioning), reduce unnecessary IV fluids. Hyoscine butylbromide (Buscopan) 0.3–0.5 mg/kg/dose SC/IV q6–8h (max 20 mg) OR Atropine 1% eye drops 1–2 drops sublingually q4–6h PRN.' },
    { symptom: 'Goals-of-Care & DNACPR Documentation', rx: 'Document senior consultant + family consensus clearly in notes: (1) Ceiling of care (comfort-focused / no CPR / no escalation to ventilation); (2) Symptoms to treat actively (pain, dyspnoea, secretions, seizures); (3) Spiritual/cultural wishes, sibling/family presence, and PatchSA / Palliative Care team referral.' }
  ];

  /* --------------------------------------------------------------------------
     5. 1-TAP PROCEDURE CONSENT & POST-PROCEDURE CHECKLISTS
     -------------------------------------------------------------------------- */
  const PROCEDURES_CHECKLIST = [
    {
      id: 'lp',
      name: 'Lumbar Puncture (LP)',
      cutoffs: 'Platelets ≥ 50 × 10⁹/L • INR ≤ 1.5 • Normal aPTT • No raised ICP / focal signs / haemodynamic instability',
      consent: [
        'Explain why LP is needed (confirm meningitis/TBM to choose exact antibiotics & duration).',
        'Explain positioning (curled on side/sitting) and pain relief (topical EMLA/sucrose/local anaesthetic).',
        'State common/rare risks: local backache/bruising, post-LP headache, failed/bloody tap, rare infection/bleeding; emphasise needle enters BELOW the spinal cord (L3–L4 / L4–L5) so it does not paralyse the child.'
      ],
      postChecklist: [
        'Label 3–4 tubes at bedside (Chemistry, MCS, Viral PCR / Xpert Ultra) + send PAIRED blood glucose.',
        'Check puncture site for CSF leak or bleeding; apply sterile dressing.',
        'Monitor HR, RR, SpO₂, BP, and neurological obs (GCS, pupils, limb movement) q15min × 1h then hourly × 4h.',
        'Allow comfortable position & feeds once alert; give weight-based paracetamol if irritable/headache.'
      ]
    },
    {
      id: 'icd',
      name: 'Intercostal Drain (ICD)',
      cutoffs: 'Platelets ≥ 50 × 10⁹/L • INR ≤ 1.5 (do NOT delay life-saving needle decompression for tension pneumothorax!)',
      consent: [
        'Explain urgent need to drain air (pneumothorax) or fluid/pus (empyema/effusion) so the lung can re-expand.',
        'Explain analgesia/procedural sedation + local anaesthetic infiltration down to parietal pleura (4th–5th ICS, mid-axillary line, Triangle of Safety).',
        'Risks: bleeding, infection, pain, subcutaneous emphysema, tube dislodgement/blockage, rare lung/organ injury or re-expansion pulmonary oedema.'
      ],
      postChecklist: [
        'Confirm underwater seal swing/bubbling immediately; keep bottle BELOW chest level at all times (never clamp a bubbling drain!).',
        'Secure drain with stay suture + Sleek/mesentery tape; obtain upright/supine CXR to confirm tip position & lung re-expansion.',
        'Record initial & hourly drainage volume (clamp temporarily ONLY if massive effusion drains >10–15 mL/kg rapidly to prevent re-expansion oedema).',
        'Regular multimodal analgesia + SpO₂/RR/HR monitoring q15min × 1h then hourly.'
      ]
    },
    {
      id: 'bma',
      name: 'Bone Marrow Aspirate (BMA)',
      cutoffs: 'Platelets ≥ 20 × 10⁹/L (≥ 50 for trephine biopsy; transfuse platelets if active bleeding) • INR ≤ 1.5',
      consent: [
        'Explain diagnostic need (confirm leukaemia/aplastic anaemia/storage disorder or staging) from posterior superior iliac spine (or proximal tibia in young infants).',
        'Explain deep procedural sedation / general anaesthesia + local anaesthetic.',
        'Risks: local soreness/bruising for 2–3 days, bleeding/haematoma, rare infection, dry tap requiring repeat/trephine.'
      ],
      postChecklist: [
        'Apply firm direct pressure over puncture site for ≥ 5–10 minutes until haemostasis is completely secured; apply pressure dressing.',
        'Monitor recovery from sedation (airway, SpO₂, HR, BP, Aldrete/awake status) q15min until fully alert.',
        'Inspect dressing for oozing at 15, 30, 60 min and 4 hours (especially if thrombocytopaenic).',
        'Verify smear slides + EDTA/heparin tubes (immunophenotyping, cytogenetics, TB/fungal culture if indicated) reached NHLS Haem-Onc lab.'
      ]
    },
    {
      id: 'uvc-uac',
      name: 'UVC / UAC (Neonatal Umbilical Lines)',
      cutoffs: 'Verify indication (ELBW/shock/exchange/frequent ABGs); check birth weight for Shukla/Dunn depth formula before sterile prep',
      consent: [
        'Explain painless placement via the umbilical stump vessels (no nerve endings in cord) for reliable fluids, medications, or blood pressure/gas monitoring.',
        'Risks: malposition (hepatic/portal vein or intracardiac), catheter-related bloodstream infection, thrombosis/vasospasm (blanched leg/buttock in UAC), bleeding if dislodged.'
      ],
      postChecklist: [
        'Verify tip position on AP + lateral CXR/AXR BEFORE infusing hyperosmolar/vasoactive fluids: UVC at IVC–RA junction (T8–T9, just above diaphragm); UAC high (T6–T9) or low (L3–L4).',
        'Check lower limb, gluteal, and toe perfusion/colour & femoral pulses immediately and hourly (REMOVE UAC immediately if persistent blanching/cyanosis!).',
        'Confirm zero bleeding at stump, secure with purse-string + goal-post tape, and document exact cm mark at skin.',
        'Review daily for early removal (target UAC ≤ 5d, UVC ≤ 7–10d) to prevent CLABSI and portal vein thrombosis.'
      ]
    },
    {
      id: 'exchange',
      name: 'Neonatal Exchange Transfusion',
      cutoffs: 'Irradiated, CMV-negative, leukocyte-depleted O-neg (or compatible) whole/reconstituted blood • Double volume = 160 mL/kg • Dedicated blood warmer + continuous ECG/SpO₂',
      consent: [
        'Explain emergency need to rapidly remove toxic unconjugated bilirubin (preventing kernicterus/ABE) or severe anaemia/polycythaemia.',
        'Explain umbilical venous catheterisation and slow 5–10 mL push-pull aliquots over 1.5–2 hours.',
        'Risks: hypocalcaemia/arrhythmias, hypoglycaemia, hyperkalaemia, thrombocytopaenia, NEC/bowel ischaemia, infection, catheter complications.'
      ],
      postChecklist: [
        'Send POST-exchange labs on final aliquot: Total/Conjugated Bilirubin, Hb/FBC (platelets), U&E (K⁺), ionised Ca²⁺, and bedside glucose.',
        'Resume intensive phototherapy IMMEDIATELY (rebound bilirubin rises within 4–6h; repeat SBR at 4–6 hours).',
        'Keep NPO for 4–6 hours post-exchange and monitor abdominal girth/tenderness closely (NEC vigilance).',
        'Monitor HR, RR, SpO₂, BP, temp, and HGT hourly × 4h; book formal pre-discharge ABR hearing screen.'
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     6. SA CONSULTANT WARD PEARLS CARD (15 HIGH-YIELD SA WARD PEARLS)
     -------------------------------------------------------------------------- */
  const CONSULTANT_PEARLS = [
    { num: 1, title: 'Repeat 32–36 Week Maternal RPR & HIV', pearl: 'Never rely only on the booking bloods on the antenatal card — late-pregnancy seroconversion is common in SA. Always check the 32–36w repeat RPR and delivery HIV PCR/ELISA on every sick neonate.' },
    { num: 2, title: 'ESBL / CRE Unit Outbreak Vigilance', pearl: 'In SA public NICUs/PICUs, Klebsiella pneumoniae and Acinetobacter baumannii are frequently ESBL/CRE. Enforce strict alcohol hand-rub, bare-below-the-elbows, cohorting, and 48h antibiotic stewardship reviews.' },
    { num: 3, title: 'KMC & Rewarming Before Panicking on Cold Stress', pearl: 'A hypothermic neonate (<36.5 °C) will appear mottled, tachypnoeic, lethargic, and hypoglycaemic. Rewarm actively (KMC / radiant warmer) and check HGT immediately alongside your septic screen.' },
    { num: 4, title: 'Physical Road-to-Health Booklet (RtHB) Discharge Gate', pearl: 'Never sign a discharge summary without physically holding and completing the caregiver’s RtHB — plot weight/length/MUAC, verify EPI-SA catch-up, Vitamin A/deworming, and HIV/TB exposure status.' },
    { num: 5, title: 'Screen Adult Lodgers for TB', pearl: 'When a child is admitted with pneumonia, SAM, or failure to thrive, always ask the mother/lodger about chronic cough (>2 weeks), night sweats, or weight loss — diagnosing the adult index case saves the whole household.' },
    { num: 6, title: 'Non-Judgemental Muthi / Enema Question', pearl: 'Ask warmly and without judgement: "Have you tried any traditional remedies, herbal mixtures, or enemas at home to help the baby?" Critical in acute liver failure, AKI, metabolic acidosis, and necrotising colitis.' },
    { num: 7, title: 'Strip the Child for Pedal Oedema & MUAC Before AGE Boluses', pearl: 'Never order a 20 mL/kg IV saline bolus for diarrhoea until you have removed socks/shoes to check for bilateral pitting oedema and measured MUAC — missing kwashiorkor/SAM turns a routine bolus fatal.' },
    { num: 8, title: 'Palpate the Liver on Every "Wheezer"', pearl: 'Not every wheezing infant has bronchiolitis or asthma — a 3–4 cm smooth tender liver with gallop rhythm and sweating on feeds is Congestive Cardiac Failure (VSD/PDA/cardiomyopathy) until proven otherwise.' },
    { num: 9, title: 'Respect Quiet Tachypnoea', pearl: 'Deep, effortless, rapid breathing with a clear chest (Kussmaul respiration) is NOT pneumonia — check a capillary glucose and VBG immediately for DKA, severe metabolic acidosis, sepsis, or salicylate/muthi toxicity.' },
    { num: 10, title: 'SA State-Hospital Stockout Plan Bs', pearl: 'Know your local ward substitutes before 02:00 AM: Half-Strength Hydrol (Na 43, K 20 mmol/L) when ReSoMal is out of stock; 3% vs 5% NaCl ampoule verification; oral/NGT alternatives when IV formulations are constrained.' },
    { num: 11, title: 'NHLS Specimen Discipline', pearl: 'Prevent rejected samples at 03:00 AM: check minimum paediatric fill volumes, match barcode to patient ID at bedside, send paired blood glucose with every LP, and phone NHLS Micro directly for urgent Gram stains or >5-day IE blood cultures.' },
    { num: 12, title: 'HIV-Exposed Hypoxic Infant = PCP / CMV Reflex', pearl: 'In an HIV-exposed or HIV-infected infant (especially 2–6 months) with severe hypoxia out of proportion to chest signs, start high-dose Co-trimoxazole + Prednisone empirically for PJP (and consider Ganciclovir for CMV pneumonitis) without waiting for PCR.' },
    { num: 13, title: 'The Syringe Teach-Back Test Before Discharge', pearl: 'Before discharging any child on liquid medications (ART, TB meds, anticonvulsants, antibiotics), hand the caregiver an actual oral syringe and watch them draw up the exact mL dose — catches 10-fold dosing errors instantly.' },
    { num: 14, title: 'Birth Certificate, CSG & CDG Social Check', pearl: 'Ask every caregiver: "Does the child have a birth certificate and Child Support Grant (CSG)?" For chronic disability/severe illness requiring full-time care (CP, severe CHD, oncology), refer to Social Work early for a Care Dependency Grant (CDG).' },
    { num: 15, title: 'SA Homemade ORS Recipe (When Packets Run Out)', pearl: 'Teach every caregiver the exact SA STG/IMCI homemade sugar-salt solution: 1 litre of clean boiled-and-cooled water + 8 level teaspoons of sugar + ½ level teaspoon of salt (taste: no saltier than tears).' }
  ];

  /* --------------------------------------------------------------------------
     RENDERERS
     -------------------------------------------------------------------------- */
  function renderVivaTraps() {
    const active = VIVA_TOPICS.find(t => t.id === state.vivaTopic) || VIVA_TOPICS[0];
    return `
      <div id="hodVivaRoot" class="space-y-4 fade-in">
        <div class="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white rounded-2xl p-5 shadow-md space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/20 text-amber-200 border border-amber-400/30">FC Paed(SA) Part II • Oral Exam Survival</span>
              <h3 class="text-lg sm:text-xl font-extrabold mt-1">Core Registrar Viva Traps (6 Topics × 5 High-Stakes Traps)</h3>
              <p class="text-xs text-slate-300 mt-0.5">Say your registrar answer out loud before clicking reveal — grounded in SA NDoH STG (March 2026) &amp; Wits/CHBAH 2024 standards.</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${VIVA_TOPICS.map(t => `
              <button type="button" onclick="WITS_HOD_MODULE.setVivaTopic('${t.id}')"
                class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${t.id === active.id ? 'bg-teal-500 text-slate-950 shadow-sm' : 'bg-white/10 text-slate-200 hover:bg-white/20'}">
                ${esc(t.title)}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="flex items-center justify-between px-1">
          <div>
            <h4 class="text-base font-extrabold text-slate-900">${esc(active.title)} — 5 Examiner Traps</h4>
            <div class="text-[11px] font-semibold text-teal-700">${esc(active.ref)}</div>
          </div>
          <button type="button" onclick="WITS_HOD_MODULE.revealAllTraps('${active.id}')" class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700">Reveal All 5</button>
        </div>

        <div class="space-y-3">
          ${active.traps.map(tr => {
            const key = active.id + '_' + tr.num;
            const open = !!state.revealedTraps[key];
            return `
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2.5">
                <div class="flex flex-wrap items-start justify-between gap-2">
                  <div class="space-y-1">
                    <span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-extrabold uppercase">${esc(tr.title)}</span>
                    <p class="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">${esc(tr.scenario)}</p>
                  </div>
                  <button type="button" onclick="WITS_HOD_MODULE.toggleTrap('${key}')"
                    class="px-3 py-1.5 rounded-xl text-xs font-extrabold shrink-0 transition ${open ? 'bg-slate-800 text-white' : 'bg-teal-700 hover:bg-teal-800 text-white'}">
                    ${open ? 'Hide Answer' : 'Reveal Examiner Answer'}
                  </button>
                </div>
                ${open ? `
                  <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs sm:text-sm text-teal-950 leading-relaxed">
                    <strong class="text-teal-900">Examiner-Grade Response:</strong> ${esc(tr.answer)}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function buildLongCaseText() {
    const lc = state.longCase;
    const val = (v) => (String(v || '').trim() ? String(v).trim() : '[NOT YET ENTERED]');
    return [
      'FC PAED(SA) PART II — LONG-CASE BIOPSYCHOSOCIAL FORMULATION',
      '============================================================',
      '',
      '1. RANKED MEDICAL PROBLEM LIST (Active Acute → Chronic/Underlying):',
      val(lc.problems),
      '',
      '2. NUTRITION, GROWTH, RtHB & EPI-SA:',
      val(lc.nutrition),
      '',
      '3. NEURODEVELOPMENT & SCHOOLING:',
      val(lc.neurodev),
      '',
      '4. SOCIAL DETERMINANTS (Birth Cert, CSG vs CDG, Caregiver TB Screen, Down-Referral):',
      val(lc.social)
    ].join('\n');
  }

  function renderSpikesAndLongCase() {
    const activeScript = SPIKES_SCRIPTS.find(s => s.id === state.spikesTab) || SPIKES_SCRIPTS[0];
    const lc = state.longCase;
    return `
      <div id="hodSpikesRoot" class="space-y-6 fade-in">
        <!-- PART A: SPIKES Communication Scripts -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 text-[10px] font-extrabold uppercase">CMSA Communication &amp; Counselling Stations</span>
              <h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-1">SA-Contextualised SPIKES Scripts</h3>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${SPIKES_SCRIPTS.map(s => `
                <button type="button" onclick="WITS_HOD_MODULE.setSpikesTab('${s.id}')"
                  class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${s.id === activeScript.id ? 'bg-indigo-700 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
                  ${esc(s.label)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div class="text-sm font-extrabold text-slate-900">${esc(activeScript.title)}</div>
            <div class="text-[11px] font-semibold text-indigo-800 mt-0.5">${esc(activeScript.context)}</div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${activeScript.steps.map(st => `
              <div class="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-lg bg-indigo-700 text-white text-xs font-extrabold flex items-center justify-center shrink-0">${esc(st.letter)}</span>
                  <span class="text-xs font-extrabold text-slate-900">${esc(st.name)}</span>
                </div>
                <p class="text-xs text-slate-700 leading-relaxed">${esc(st.script)}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- PART B: Interactive Long-Case Biopsychosocial Formulation Builder -->
        <div class="bg-white rounded-2xl border border-teal-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="px-2 py-0.5 rounded bg-teal-100 text-teal-900 text-[10px] font-extrabold uppercase">FC Paed(SA) Part II Long Case</span>
              <h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-1">Biopsychosocial Formulation Builder</h3>
              <p class="text-xs text-slate-600">Structure your 35-minute long-case presentation cleanly across all 4 examiner-scored domains (saved locally on device; POPIA-safe — no patient names).</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="WITS_HOD_MODULE.copyLongCase()" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold">Copy Formulation</button>
              <button type="button" onclick="WITS_HOD_MODULE.clearLongCase()" class="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700">Clear</button>
            </div>
          </div>
          <div id="hodCopyMsg" class="text-xs font-bold text-emerald-700 empty:hidden"></div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <label class="block space-y-1">
              <span class="font-extrabold text-slate-800">1. Ranked Medical Problem List</span>
              <span class="block text-[11px] text-slate-500">Acute life-threatening → active complications → chronic/underlying aetiology (e.g., HIV/TB/CHD)</span>
              <textarea rows="4" oninput="WITS_HOD_MODULE.setLongCaseField('problems', this.value)" placeholder="1. Acute decompensated CCF secondary to large VSD&#10;2. Severe acute malnutrition (WHZ -3.4 SD)&#10;3. HIV-exposed uninfected..." class="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white">${esc(lc.problems)}</textarea>
            </label>
            <label class="block space-y-1">
              <span class="font-extrabold text-slate-800">2. Nutrition, Growth, RtHB &amp; EPI-SA</span>
              <span class="block text-[11px] text-slate-500">WAZ / HAZ / WHZ / MUAC / OFC, feeding history, Vitamin A/deworming, EPI-SA catch-up gaps</span>
              <textarea rows="4" oninput="WITS_HOD_MODULE.setLongCaseField('nutrition', this.value)" placeholder="WAZ -2.8, HAZ -2.1, WHZ -3.2, MUAC 10.8 cm; RtHB seen — missed 9m measles &amp; 18m booster..." class="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white">${esc(lc.nutrition)}</textarea>
            </label>
            <label class="block space-y-1">
              <span class="font-extrabold text-slate-800">3. Neurodevelopment &amp; Schooling</span>
              <span class="block text-[11px] text-slate-500">Gross/fine motor, speech/language, vision/hearing screen, school grade &amp; missed days, rehab (PT/OT/SLT)</span>
              <textarea rows="4" oninput="WITS_HOD_MODULE.setLongCaseField('neurodev', this.value)" placeholder="Mild global delay (walking at 18m, 3 single words); audiology booked post-meningitis; OT/SLT referral..." class="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white">${esc(lc.neurodev)}</textarea>
            </label>
            <label class="block space-y-1">
              <span class="font-extrabold text-slate-800">4. Social Determinants &amp; Down-Referral</span>
              <span class="block text-[11px] text-slate-500">Birth certificate, CSG vs CDG grant, caregiver TB screening, transport/fridge/water, local clinic down-referral feasibility</span>
              <textarea rows="4" oninput="WITS_HOD_MODULE.setLongCaseField('social', this.value)" placeholder="Lives with mother &amp; gogo (formal house, running water); has birth cert + CSG; mother screened for TB (neg); Social Work referral for CDG; down-refer to local CHC with syringe teach-back..." class="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white">${esc(lc.social)}</textarea>
            </label>
          </div>
        </div>
      </div>
    `;
  }

  function renderChildrensActCard() {
    return `
      <div class="space-y-4 fade-in">
        <div class="bg-white rounded-2xl border border-teal-200 p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="px-2 py-0.5 rounded bg-teal-100 text-teal-900 text-[10px] font-extrabold uppercase">SA Medico-Legal Bedside Quick Card</span>
              <h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-1">SA Children’s Act (38 of 2005) — Consent, TOP, Form 22 &amp; J88</h3>
            </div>
          </div>
          <div class="overflow-x-auto rounded-xl border border-slate-200">
            <table class="w-full text-xs text-left border-collapse">
              <thead class="bg-slate-900 text-white">
                <tr>
                  <th class="px-3 py-2 font-bold">Clinical / Statutory Domain</th>
                  <th class="px-3 py-2 font-bold">South African Legal Threshold &amp; Bedside Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                ${CHILDRENS_ACT_RULES.map((r, i) => `
                  <tr class="${i % 2 ? 'bg-slate-50' : 'bg-white'}">
                    <td class="px-3 py-2 font-extrabold text-slate-900 whitespace-nowrap align-top">${esc(r.item)}</td>
                    <td class="px-3 py-2 text-slate-700 leading-relaxed">${esc(r.rule)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-indigo-200 p-5 shadow-sm space-y-3">
          <div>
            <span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 text-[10px] font-extrabold uppercase">Adolescent Psychosocial Assessment</span>
            <h3 class="text-base font-extrabold text-slate-900 mt-1">HEADSS Screen (Interview Adolescent Alone with Clear Confidentiality Limits)</h3>
            <p class="text-xs text-slate-600 mt-0.5">State confidentiality upfront: everything stays private EXCEPT risk of harm to self, harm to others, or ongoing abuse/neglect.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            ${HEADSS_DOMAINS.map(d => `
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-lg bg-indigo-700 text-white text-xs font-extrabold flex items-center justify-center">${esc(d.k)}</span>
                  <span class="text-xs font-extrabold text-slate-900">${esc(d.name)}</span>
                </div>
                <p class="text-xs text-slate-700 leading-relaxed">${esc(d.q)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderPalliativeCard() {
    return `
      <div class="bg-white rounded-2xl border border-purple-200 p-5 shadow-sm space-y-4 fade-in">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="px-2 py-0.5 rounded bg-purple-100 text-purple-900 text-[10px] font-extrabold uppercase">PatchSA • SA Paediatric STG Ch. 20</span>
            <h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-1">Paediatric Palliative Care &amp; End-of-Life Symptom Bundle</h3>
            <p class="text-xs text-slate-600 mt-0.5">Compassionate symptom control for life-limiting illness and end-of-life care. Always verify weight-based doses independently and involve Palliative Care / PatchSA early.</p>
          </div>
        </div>
        <div class="space-y-2.5">
          ${PALLIATIVE_LADDER.map(row => `
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div class="text-xs font-extrabold text-purple-900">${esc(row.symptom)}</div>
              <p class="text-xs text-slate-800 leading-relaxed">${esc(row.rx)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderProcedureConsentCard() {
    const active = PROCEDURES_CHECKLIST.find(p => p.id === state.procTab) || PROCEDURES_CHECKLIST[0];
    return `
      <div id="hodProcConsentRoot" class="bg-white rounded-2xl border border-teal-200 p-4 sm:p-5 shadow-sm space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="px-2 py-0.5 rounded bg-teal-100 text-teal-900 text-[10px] font-extrabold uppercase">1-Tap Bedside Governance</span>
            <h3 class="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">Procedure Consent, Coagulation Cut-Offs &amp; Post-Procedure Checklists</h3>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${PROCEDURES_CHECKLIST.map(p => `
              <button type="button" onclick="WITS_HOD_MODULE.setProcTab('${p.id}')"
                class="px-2.5 py-1 rounded-lg text-xs font-extrabold transition ${p.id === active.id ? 'bg-teal-700 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
                ${esc(p.name)}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950">
          <strong>Pre-Procedure Safety &amp; Coag Cut-Offs:</strong> ${esc(active.cutoffs)}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div class="font-extrabold text-slate-900 uppercase text-[11px] tracking-wider">Parent Consent Talking Points</div>
            <ul class="list-disc pl-4 space-y-1 text-slate-700 leading-relaxed">
              ${active.consent.map(c => `<li>${esc(c)}</li>`).join('')}
            </ul>
          </div>
          <div class="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1.5">
            <div class="font-extrabold text-teal-900 uppercase text-[11px] tracking-wider">Mandatory Post-Procedure Monitoring</div>
            <div class="space-y-1.5">
              ${active.postChecklist.map((item, idx) => {
                const ck = active.id + '_' + idx;
                const checked = !!state.procChecked[ck];
                return `
                  <label class="flex items-start gap-2 cursor-pointer text-slate-800 leading-relaxed">
                    <input type="checkbox" ${checked ? 'checked' : ''} onchange="WITS_HOD_MODULE.toggleProcCheck('${ck}')" class="mt-0.5 accent-teal-600" />
                    <span class="${checked ? 'line-through text-slate-500' : ''}">${esc(item)}</span>
                  </label>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderConsultantPearlsCard() {
    return `
      <div class="space-y-4 fade-in">
        <div class="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white rounded-2xl p-5 shadow-md">
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-teal-500/20 text-teal-200 border border-teal-400/30">Wits Paediatrics HOD Edition</span>
          <h3 class="text-lg sm:text-xl font-extrabold mt-1">15 High-Yield South African Consultant Ward Pearls</h3>
          <p class="text-xs text-slate-300 mt-0.5">The exact bedside habits that prevent fatal ward errors and distinguish safe South African paediatric registrars.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          ${CONSULTANT_PEARLS.map(p => `
            <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-1.5">
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-lg bg-teal-700 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">${p.num}</span>
                <h4 class="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">${esc(p.title)}</h4>
              </div>
              <p class="text-xs text-slate-700 leading-relaxed">${esc(p.pearl)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function rerenderHost(id, html) {
    const el = global.document && global.document.getElementById(id);
    if (el) el.outerHTML = html;
  }

  global.WITS_HOD_MODULE = {
    VIVA_TOPICS,
    SPIKES_SCRIPTS,
    CHILDRENS_ACT_RULES,
    HEADSS_DOMAINS,
    PALLIATIVE_LADDER,
    PROCEDURES_CHECKLIST,
    CONSULTANT_PEARLS,
    renderVivaTraps,
    renderSpikesAndLongCase,
    renderChildrensActCard,
    renderPalliativeCard,
    renderProcedureConsentCard,
    renderConsultantPearlsCard,
    setVivaTopic(id) {
      state.vivaTopic = id;
      rerenderHost('hodVivaRoot', renderVivaTraps());
    },
    toggleTrap(key) {
      state.revealedTraps[key] = !state.revealedTraps[key];
      rerenderHost('hodVivaRoot', renderVivaTraps());
    },
    revealAllTraps(topicId) {
      const t = VIVA_TOPICS.find(x => x.id === topicId);
      if (t) t.traps.forEach(tr => { state.revealedTraps[topicId + '_' + tr.num] = true; });
      rerenderHost('hodVivaRoot', renderVivaTraps());
    },
    setSpikesTab(id) {
      state.spikesTab = id;
      rerenderHost('hodSpikesRoot', renderSpikesAndLongCase());
    },
    setLongCaseField(field, val) {
      state.longCase[field] = val;
      saveLongCase();
    },
    copyLongCase() {
      const txt = buildLongCaseText();
      if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === 'function') {
        global.navigator.clipboard.writeText(txt).then(() => {
          const el = global.document && global.document.getElementById('hodCopyMsg');
          if (el) {
            el.textContent = '✓ Long-case biopsychosocial formulation copied to clipboard.';
            setTimeout(() => { el.textContent = ''; }, 2500);
          }
        }).catch(() => {});
      }
    },
    clearLongCase() {
      state.longCase = { problems: '', nutrition: '', neurodev: '', social: '' };
      saveLongCase();
      rerenderHost('hodSpikesRoot', renderSpikesAndLongCase());
    },
    setProcTab(id) {
      state.procTab = id;
      rerenderHost('hodProcConsentRoot', renderProcedureConsentCard());
    },
    toggleProcCheck(key) {
      state.procChecked[key] = !state.procChecked[key];
      rerenderHost('hodProcConsentRoot', renderProcedureConsentCard());
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
