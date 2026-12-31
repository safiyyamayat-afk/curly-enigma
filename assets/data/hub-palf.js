/* ==========================================================================
   Mayat Study Hub v25.0 — Paediatric Acute Liver Failure (PALF) Dataset
   Grounded strictly in:
   - SA Paediatric Hospital Level STG & EML (Ch. 2.3.9 Acute Liver Failure,
     Ch. 8 Infectious Diseases, Ch. 18 Poisoning, Ch. 19 Neonatology)
   - PALFSG Diagnostic Criteria & NASPGHAN Position Statement
   Zero Raw LaTeX • Clean Unicode • Zero Fabricated Citations
   ========================================================================== */
(function () {
  'use strict';

  window.HUB_PALF = {
    meta: {
      title: 'Paediatric Acute Liver Failure (PALF)',
      subtitle: 'South African Hospital Level STG 2.3.9 • Bedside & Exam Master Guide',
      source: 'SA Paediatric Hospital Level STG & EML (Section 2.3.9, Ch. 8, Ch. 18, Ch. 19)'
    },

    fiveS: [
      {
        letter: 'S',
        title: 'Sugar (Hypoglycaemia)',
        detail: 'Loss of hepatic glycogenolysis and gluconeogenesis causes sudden, severe, silent hypoglycaemia — can mimic or worsen encephalopathy.'
      },
      {
        letter: 'S',
        title: 'Synthesis (Coagulopathy)',
        detail: 'Rapid fall in clotting factors (especially Factor VII and Factor V) drives a rising INR that fails to correct after IV Vitamin K₁.'
      },
      {
        letter: 'S',
        title: 'Sensorium (Hepatic Encephalopathy)',
        detail: 'Early signs in infants and young children are subtle: inconsolable crying, irritability, poor feeding, or reversal of sleep–wake cycle.'
      },
      {
        letter: 'S',
        title: 'Substances (Ammonia, Lactate, Bilirubin)',
        detail: 'Failure to clear ammonia precipitates astrocyte swelling and cerebral oedema; rising lactate reflects mitochondrial/hepatic clearance failure.'
      },
      {
        letter: 'S',
        title: 'Systemic Failure (Inflammatory Storm)',
        detail: 'Sepsis-like vasoplegia, acute kidney injury (hepatorenal or direct toxin), refractory coagulopathy, and multi-organ dysfunction.'
      }
    ],

    diagnosticCriteria: {
      headline: 'PALFSG & SA STG 2.3.9 Criteria (ALL 3 Required)',
      criteria: [
        'Biochemical evidence of acute liver injury (typically markedly elevated AST/ALT, conjugated hyperbilirubinaemia, or acute synthetic dysfunction).',
        'No known pre-existing chronic liver disease (excluding acute-on-chronic decompensation such as Wilson disease or autoimmune hepatitis presenting acutely).',
        'Hepatic-based coagulopathy NOT corrected by parenteral Vitamin K₁: INR ≥ 1.5 (PT ≥ 15 s) WITH clinical hepatic encephalopathy, OR INR ≥ 2.0 (PT ≥ 20 s) WITHOUT hepatic encephalopathy.'
      ],
      pearls: [
        {
          title: 'Encephalopathy is NOT mandatory in children',
          detail: 'Unlike adult King’s College definitions, a child with INR ≥ 2.0 after Vitamin K₁ has PALF even if completely alert.'
        },
        {
          title: 'Normal albumin does NOT exclude PALF',
          detail: 'Albumin has a half-life of ~20 days — it often stays normal in hyperacute liver failure. Check Factor V (Vitamin K-independent) to confirm true synthetic failure.'
        },
        {
          title: 'Classic Exam Trap: Falling ALT + Rising INR',
          detail: 'A dropping transaminase alongside a climbing INR and rising bilirubin is NOT recovery — it signifies massive hepatocyte collapse with fewer viable cells left to leak enzyme.'
        }
      ]
    },

    aetiologyNeonatal: [
      {
        code: 'G',
        name: 'GALD (Gestational Alloimmune Liver Disease / Neonatal Haemochromatosis)',
        pattern: 'In-utero onset: liver failure at birth or first days of life, IUGR, ascites, oedema, very high INR with surprisingly modest ALT, markedly elevated ferritin and AFP.',
        action: 'Confirm extrahepatic iron deposition (abdominal MRI showing pancreatic/myocardial iron, or buccal/salivary gland biopsy). Treat urgently with IVIG 1 g/kg ± double-volume exchange transfusion. Counsel mother: antenatal IVIG from 14 weeks prevents recurrence in future pregnancies.'
      },
      {
        code: 'A',
        name: 'Abnormal Sugars — Classic Galactosaemia (GALT Deficiency)',
        pattern: 'Well at birth, then acute deterioration after starting breast milk or lactose formula: jaundice, coagulopathy, vomiting, cataracts, and Gram-negative (E. coli) sepsis.',
        action: 'STOP all lactose/breast milk immediately and switch to soy/lactose-free formula. Draw RBC GALT enzyme assay BEFORE any packed red cell transfusion (donor RBCs produce false-normal results). Treat empiric E. coli sepsis.'
      },
      {
        code: 'L',
        name: 'Low Oxygen (Perinatal Asphyxia / HIE / Shock Liver)',
        pattern: 'History of perinatal hypoxia, duct-dependent CHD, or shock; abrupt sky-high AST/ALT (>1,000 IU/L) and LDH that peaks at 24–48 h and typically improves rapidly if perfusion is restored.',
        action: 'Restore cardiac output, oxygenation, and euglycaemia; exclude duct-dependent congenital heart disease (pre-/post-ductal SpO₂, 4-limb BP, prostaglandin E₁ if suspected).'
      },
      {
        code: 'M',
        name: 'Mitochondrial Hepatopathies (DGUOK, MPV17, POLG)',
        pattern: 'Persistent severe lactic acidosis despite adequate perfusion, hypotonia, nystagmus (DGUOK), seizures/Alpers syndrome (POLG), hypoglycaemia.',
        action: 'Check blood/CSF lactate, acylcarnitine profile, and genetics. ABSOLUTE CONTRAINDICATION: NEVER give sodium valproate in suspected mitochondrial/POLG disease (precipitates fatal liver failure).'
      },
      {
        code: 'I',
        name: 'Infections — Disseminated Neonatal HSV (Must-Not-Miss)',
        pattern: 'Onset day 5–21: sky-high AST/ALT, severe coagulopathy, thrombocytopenia, fever or hypothermia, shock. Absence of skin vesicles DOES NOT exclude HSV (present in <50%).',
        action: 'Start empiric IV Aciclovir 20 mg/kg Q8H infused over 1 hour (minimum 21 days for disseminated/CNS disease) in EVERY neonate with unexplained ALF, alongside broad-spectrum antibiotics.'
      },
      {
        code: 'S&H',
        name: 'Succinylacetone (Tyrosinaemia Type I) & Neonatal HLH',
        pattern: 'Tyrosinaemia I (FAH deficiency): severe coagulopathy out of proportion to modest ALT, very high AFP, renal Fanconi syndrome/rickets. HLH: persistent fever, splenomegaly, cytopenias, hyperferritinaemia, hypertriglyceridaemia, hypofibrinogenaemia.',
        action: 'Tyrosinaemia I: best diagnostic test is blood/urine succinylacetone; treat with nitisinone (~1 mg/kg/day) + tyrosine/phenylalanine-restricted diet. HLH: consult paediatric haematology/oncology urgently (HLH-2004/dexamethasone/etoposide).'
      }
    ],

    aetiologyOlder: [
      {
        name: 'Hepatitis A Virus (HAV)',
        regionNote: 'Leading infectious cause in South African children',
        clues: 'Prodromal fever, nausea, dark urine, tender hepatomegaly; IgM anti-HAV positive.',
        management: 'Supportive ICU care, strict hypoglycaemia and HE monitoring, early transplant liaison if INR ≥ 2.0 or encephalopathy develops.'
      },
      {
        name: 'Paracetamol (Acetaminophen) Overdose',
        regionNote: 'Acute single ingestion or staggered therapeutic excess',
        clues: 'Very high AST/ALT (>1,000–10,000 IU/L) with initially modest bilirubin; metabolic/lactic acidosis in severe toxicity.',
        management: 'Immediate SA STG Ch. 18 20-hour 2-bag IV N-acetylcysteine (NAC): 200 mg/kg over 4 h then 100 mg/kg over 16 h. Do NOT delay NAC waiting for paracetamol level if staggered overdose or established liver injury.'
      },
      {
        name: 'Impila (Callilepis laureola) & Traditional Toxins',
        regionNote: 'Critical South African herbal toxin (atractyloside)',
        clues: 'Abrupt severe hypoglycaemia, metabolic acidosis, acute liver failure, and acute kidney injury — often WITHOUT prominent jaundice at presentation.',
        management: 'Aggressive dextrose resuscitation (10% Dex bolus + high-GIR infusion), renal/ICU support, check for concomitant sepsis; high mortality without early tertiary ICU transfer.'
      },
      {
        name: 'Wilson Disease (ATP7B)',
        regionNote: 'Consider in any child ≥ 3–5 years with ALF',
        clues: 'Coombs-negative haemolytic anaemia, disproportionately low ALP (ALP:total bilirubin ratio < 4), AST > ALT (ratio > 2.2), low caeruloplasmin, Kayser-Fleischer rings.',
        management: 'Urgent transplant referral (medical therapy alone rarely rescues fulminant Wilson ALF); plasmapheresis/CRRT as bridge to remove copper.'
      },
      {
        name: 'Autoimmune Hepatitis (AIH)',
        regionNote: 'Can present acutely with high IgG & autoantibodies',
        clues: 'Elevated total IgG, positive ANA/ASMA (Type 1) or anti-LKM1 (Type 2); exclude viral and toxin causes.',
        management: 'Discuss early with paediatric hepatology regarding corticosteroid trial vs urgent transplant evaluation (avoid prolonged high-dose steroids if severe sepsis or Grade 3–4 HE).'
      },
      {
        name: 'Indeterminate PALF (30–50% of cases)',
        regionNote: 'Most common overall PALFSG category',
        clues: 'Extensive viral, metabolic, toxic, and autoimmune screen negative (includes activated CD8 T-cell hepatitis and adenovirus/AAV2 associations).',
        management: 'Protocolised supportive care, early transplant centre discussion, avoid unindicated hepatotoxins.'
      }
    ],

    liverBundle: [
      {
        letter: 'L',
        title: 'Labs & Baseline Workup',
        items: [
          'Immediate bedside glucose (fingerprick Q1–2H) + venous/arterial blood gas with lactate.',
          'INR/PT, aPTT, fibrinogen, Factor V (if available), FBC + differential + peripheral smear, U&E, creatinine, Ca²⁺/Mg²⁺/PO₄³⁻, LFTs (AST, ALT, ALP, GGT, total & conjugated bilirubin, albumin).',
          'Venous/arterial ammonia (on ice, non-tourniquet, run within 15 min), blood cultures, paracetamol level, HAV IgM, HBsAg, HIV status.',
          'Age-targeted: Neonate → HSV PCR (blood/surface/CSF if safe), GALT (pre-transfusion!), succinylacetone, ferritin, AFP, acylcarnitine. Child ≥ 3 y → Coombs test, caeruloplasmin, ANA/ASMA/LKM1, IgG.'
        ]
      },
      {
        letter: 'I',
        title: 'IV Access & Empiric Anti-Infectives',
        items: [
          'Two reliable IV lines; avoid unnecessary arterial/central punctures until coagulopathy assessed (prefer ultrasound-guided compressible sites).',
          'Start broad-spectrum empiric IV antibiotics early (SA STG: 3rd-generation cephalosporin e.g. Cefotaxime or Ceftriaxone; add Ampicillin in neonates) — bacterial sepsis frequently complicates and mimics deterioration.',
          'Add empiric IV Aciclovir 20 mg/kg Q8H over 1 hour in EVERY neonate/young infant with unexplained ALF.'
        ]
      },
      {
        letter: 'V',
        title: 'Vitamin K₁ (IV Only) — NEVER Routine FFP',
        items: [
          'Give IV Vitamin K₁ 0.3 mg/kg (max 10 mg; 1 mg in term neonate) slowly IV — NEVER IM (risk of deep haematoma). Repeat INR 4–6 hours later to confirm Vitamin K-unresponsive PALF.',
          'DO NOT give routine FFP to “fix” an isolated high INR: FFP masks the most important prognostic marker (INR trend), causes volume overload/TRALI, and does not reduce spontaneous bleeding.',
          'Reserve blood products (FFP 10–15 mL/kg, cryoprecipitate if fibrinogen < 1.0 g/L, platelets if < 20–50 × 10⁹/L) ONLY for active clinically significant bleeding or prior to an invasive procedure.'
        ]
      },
      {
        letter: 'E',
        title: 'Euglycaemia (Prevent Silent Hypoglycaemia)',
        items: [
          'Treat hypoglycaemia (< 2.6 mmol/L in neonates, < 3.0 mmol/L in children) immediately with 10% Dextrose 2 mL/kg IV bolus.',
          'Start continuous dextrose-containing maintenance fluids (often 10% Dextrose in 0.45%–0.9% NaCl) targeting blood glucose 5–8 mmol/L; neonatal GIR 6–8 mg/kg/min (may need 10–12 mg/kg/min via central line).',
          'Avoid hypotonic fluids (risk of hyponatraemia worsening cerebral oedema); maintain serum Na⁺ 140–145 mmol/L.'
        ]
      },
      {
        letter: 'R',
        title: 'Resuscitate Carefully & Refer Early',
        items: [
          'Restrict total maintenance fluids to ~65–75% of Holliday-Segar once euvolaemic to reduce cerebral oedema risk, while replacing true shock deficits judiciously.',
          'Contact the regional paediatric hepatology / PICU / liver transplant centre (e.g. Wits Donald Gordon / Red Cross / regional tertiary PICU) on DAY 1 — do not wait for Grade 3–4 encephalopathy.',
          'Avoid sedatives (benzodiazepines, opioids) unless intubated, as they obscure neurological assessment and precipitate respiratory arrest.'
        ]
      }
    ],

    ammoniaBands: [
      {
        band: '< 100 µmol/L',
        status: 'NEUTRAL',
        label: 'Baseline / Monitor',
        action: 'Serial venous/arterial ammonia (on ice) every 6–12 h, maintain euglycaemia and serum Na⁺ 140–145 mmol/L, treat sepsis aggressively.'
      },
      {
        band: '100–149 µmol/L',
        status: 'AMBER',
        label: 'Increased Risk',
        action: 'Escalate neuro-observations (hourly GCS / West Haven paediatric grading), nurse head-up 30° midline, avoid fever/hypoxia/hyponatraemia, discuss early with PICU.'
      },
      {
        band: '150–200 µmol/L',
        status: 'AMBER',
        label: 'Urgent Cerebral Oedema Risk',
        action: 'PICU admission mandatory; prepare for airway protection if Grade 3–4 HE, target Na⁺ 145–150 mmol/L with 3% NaCl infusion, initiate early CRRT discussion with PICU/nephrology.'
      },
      {
        band: '> 200 µmol/L',
        status: 'RED',
        label: 'Critical — High Herniation Risk',
        action: 'Immediate neuroprotective PICU management: intubate for Grade 3–4 HE (PaCO₂ 35–40 mmHg, avoid prolonged hyperventilation), treat raised ICP surges with 3% NaCl 2–5 mL/kg IV over 10–15 min or Mannitol 0.5–1 g/kg IV (if serum osmolality < 320 mOsm/kg & renal function intact), commence urgent CRRT.'
      }
    ],

    nacSaStgCh18: {
      title: 'SA Paediatric STG Ch. 18 — 20-Hour 2-Bag IV N-Acetylcysteine (NAC)',
      summary: 'Standard South African paediatric 2-bag IV NAC protocol reduces anaphylactoid reactions compared with legacy 3-bag regimens while delivering the same 300 mg/kg total dose over 20 hours.',
      bag1: {
        label: 'Bag 1 (Loading — 4 Hours)',
        doseMgKg: 200,
        diluentMlKg: 7,
        durationHours: 4,
        diluent: '5% Dextrose (or 0.9% NaCl if diabetic/hyperglycaemic)'
      },
      bag2: {
        label: 'Bag 2 (Maintenance — 16 Hours)',
        doseMgKg: 100,
        diluentMlKg: 14,
        durationHours: 16,
        diluent: '5% Dextrose (or 0.9% NaCl)'
      },
      totalMgKg: 300,
      continuationRule: 'Check INR, ALT/AST, and paracetamol level 2 hours before completing Bag 2 (at 18 h). If ALT/AST is rising, INR > 1.3, or paracetamol remains detectable, continue Bag 2 (100 mg/kg over 16 h) repeatedly until liver injury resolves.',
      nonParacetamolRule: 'NASPGHAN & SA STG Guidance: Routine IV NAC is NOT recommended for non-paracetamol PALF (no proven transplant-free survival benefit in randomised paediatric trials; reserve for paracetamol toxicity or indeterminate cases only if specifically directed by paediatric hepatology).'
    },

    referralTriggers: [
      'INR ≥ 2.0 (uncorrected by IV Vitamin K₁) regardless of encephalopathy grade.',
      'INR ≥ 1.5 WITH ANY degree of hepatic encephalopathy (including infant irritability/sleep-wake reversal).',
      'Rising INR or falling transaminases with climbing bilirubin (hepatocyte exhaustion).',
      'Ammonia > 150 µmol/L, persistent hypoglycaemia requiring high GIR, or refractory metabolic/lactic acidosis (lactate > 4 mmol/L).',
      'Acute kidney injury, disseminated HSV/GALD/Tyrosinaemia I/Wilson disease, or Impila/paracetamol poisoning with synthetic failure.'
    ],

    miniExam: [
      {
        id: 'palf-q1',
        stem: 'A 4-year-old boy presents with 5 days of jaundice and vomiting (HAV IgM positive). He is alert, playful, and oriented (no encephalopathy). Labs: AST 2,400 IU/L, ALT 2,950 IU/L, Total Bilirubin 145 µmol/L, Albumin 37 g/L, INR 2.3 (remains 2.2 six hours after IV Vitamin K₁ 0.3 mg/kg). Does he meet diagnostic criteria for Paediatric Acute Liver Failure (PALF)?',
        options: [
          'No — hepatic encephalopathy is mandatory for the diagnosis of PALF in children over 2 years.',
          'No — his normal serum albumin (37 g/L) confirms preserved hepatic synthetic function.',
          'Yes — INR ≥ 2.0 uncorrected by Vitamin K₁ meets PALF criteria even without encephalopathy.',
          'No — INR must exceed 3.0 in acute viral hepatitis before diagnosing PALF.'
        ],
        correct: 2,
        explanation: 'Under PALFSG and SA STG 2.3.9 criteria, PALF is diagnosed with acute liver injury, no known chronic liver disease, and Vitamin K-unresponsive coagulopathy of INR ≥ 1.5 WITH encephalopathy OR INR ≥ 2.0 WITHOUT encephalopathy. Albumin has a ~20-day half-life and is often normal in hyperacute liver failure.'
      },
      {
        id: 'palf-q2',
        stem: 'A 9-day-old term neonate presents with lethargy, poor feeding, fever (38.3°C), hepatomegaly, AST 3,800 IU/L, ALT 2,900 IU/L, platelets 42 × 10⁹/L, and INR 3.1. Skin examination shows NO vesicles. Which immediate empiric therapy MUST be started alongside broad-spectrum antibiotics and IV Vitamin K₁?',
        options: [
          'IV N-acetylcysteine 200 mg/kg over 4 hours',
          'IV Aciclovir 20 mg/kg every 8 hours infused over 1 hour',
          'Oral Lactulose 1 mL/kg Q8H and routine FFP 15 mL/kg Q12H',
          'IV Sodium Valproate loading for seizure prophylaxis'
        ],
        correct: 1,
        explanation: 'Disseminated neonatal HSV is a must-not-miss cause of neonatal ALF characterized by sky-high transaminases and thrombocytopenia; skin vesicles are absent in >50% of cases. Empiric IV Aciclovir 20 mg/kg Q8H (over 1 hour, ≥21 days if confirmed) must be started immediately. Routine FFP is avoided unless actively bleeding, and valproate is contraindicated in unexplained neonatal ALF (fatal in POLG mitochondrial disease).'
      },
      {
        id: 'palf-q3',
        stem: 'On Day 3 of admission for PALF, a 6-year-old girl’s ALT drops from 3,100 IU/L to 420 IU/L, while her INR rises from 2.1 to 3.8 and total bilirubin climbs from 130 to 260 µmol/L. She has no active bleeding. What is the correct interpretation and immediate coagulation management?',
        options: [
          'The liver is recovering as transaminases are falling; give FFP 15 mL/kg to normalise INR.',
          'Hepatocyte collapse (deteriorating synthetic failure); do NOT give routine FFP — escalate urgently for PICU and transplant review.',
          'Cholestatic transition phase; repeat IM Vitamin K₁ 10 mg and observe on the general ward.',
          'Paracetamol rebound injury; give FFP 20 mL/kg and withhold dextrose infusions.'
        ],
        correct: 1,
        explanation: 'Falling ALT with rising INR and climbing bilirubin is a classic sign of massive hepatocyte exhaustion (fewer viable hepatocytes left to release ALT), NOT recovery. Routine FFP is contraindicated in the absence of active bleeding or invasive procedures because it masks prognostic INR trends and causes fluid overload. Never give Vitamin K₁ intramuscularly.'
      },
      {
        id: 'palf-q4',
        stem: 'A 12-day-old breastfed neonate presents with progressive conjugated jaundice, vomiting, bilateral cataracts, E. coli bacteraemia, and INR 2.6. Packed red cells are ordered for Hb 6.8 g/dL. What critical diagnostic and immediate dietary steps are required?',
        options: [
          'Transfuse packed red cells first, then draw RBC GALT enzyme assay tomorrow, and continue expressed breast milk.',
          'Draw RBC GALT enzyme assay BEFORE packed red cell transfusion, and stop ALL breast milk/lactose immediately.',
          'Start nitisinone 1 mg/kg/day immediately and continue breast milk until urine succinylacetone returns.',
          'Give IVIG 1 g/kg immediately and continue lactose-containing formula.'
        ],
        correct: 1,
        explanation: 'Classic Galactosaemia (GALT deficiency) presents after milk exposure with liver failure, cataracts, and E. coli sepsis. All lactose/breast milk must be stopped immediately, and the RBC GALT enzyme sample MUST be drawn BEFORE any RBC transfusion because donor RBCs contain normal GALT and cause a false-normal result.'
      },
      {
        id: 'palf-q5',
        stem: 'A 15 kg 3-year-old child presents 6 hours after an acute paracetamol ingestion of 280 mg/kg with a toxic 4-hour level. Using the South African Paediatric STG Ch. 18 20-hour 2-bag IV NAC regimen, what are the exact Bag 1 and Bag 2 doses?',
        options: [
          'Bag 1: 2,250 mg over 1 h; Bag 2: 750 mg over 4 h; Bag 3: 1,500 mg over 16 h',
          'Bag 1: 3,000 mg (200 mg/kg) over 4 h in 105 mL 5% Dex; Bag 2: 1,500 mg (100 mg/kg) over 16 h in 210 mL 5% Dex',
          'Bag 1: 1,500 mg (100 mg/kg) over 4 h; Bag 2: 3,000 mg (200 mg/kg) over 16 h',
          'Bag 1: 4,500 mg (300 mg/kg) over 20 h as a single continuous infusion'
        ],
        correct: 1,
        explanation: 'The SA Paediatric STG Ch. 18 20-hour 2-bag IV NAC regimen delivers Bag 1 = 200 mg/kg over 4 hours diluted in 7 mL/kg 5% Dextrose (15 kg → 3,000 mg in 105 mL over 4 h), followed by Bag 2 = 100 mg/kg over 16 hours diluted in 14 mL/kg 5% Dextrose (15 kg → 1,500 mg in 210 mL over 16 h). Total = 300 mg/kg (4,500 mg) over 20 hours.'
      }
    ],

    rapidRevision: [
      'PALF Definition (SA STG 2.3.9): Acute liver injury + no chronic liver disease + Vit K-unresponsive INR ≥ 1.5 WITH HE, or INR ≥ 2.0 WITHOUT HE.',
      'Danger Trend: Falling ALT + rising INR + rising bilirubin = worsening hepatocyte loss (NOT recovery).',
      'Neonatal GAL-MISH: GALD (IVIG 1 g/kg ± exchange, antenatal IVIG prevents recurrence), Abnormal sugars/Galactosaemia (stop lactose, GALT BEFORE RBCs), Low O₂, Mitochondrial (NO valproate in POLG), Infections (empiric IV Aciclovir 20 mg/kg Q8H even without vesicles), Succinylacetone/Tyrosinaemia I (nitisinone) & HLH.',
      'SA Older Child Must-Not-Miss: HAV, Paracetamol (2-bag 20h IV NAC: 200 mg/kg over 4h + 100 mg/kg over 16h), Impila (Callilepis laureola — hypoglycaemia + AKI + ALF often without jaundice), Wilson (Coombs-neg haemolysis, low ALP), AIH.',
      'Coagulation Golden Rule: Give IV Vitamin K₁ (0.3 mg/kg, max 10 mg; 1 mg term neonate) — NEVER IM. Do NOT give routine FFP unless active bleeding or invasive procedure.',
      'Ammonia & ICP: >100 µmol/L increased risk, 150–200 urgent, >200 critical cerebral oedema → target Na⁺ 140–145 (up to 145–150 in raised ICP), 3% NaCl 2–5 mL/kg or Mannitol 0.5–1 g/kg, early CRRT.'
    ]
  };
})();
