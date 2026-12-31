/* ==========================================================================
   Mayat Study Hub v25.1 — Haem-Onc, Endocrine & Acute Renal/HTN Emergencies
   Grounded in SA Paediatric Hospital Level STG & EML (Ch. 2, Ch. 6, Ch. 7,
   Ch. 11, Ch. 23) and SA Paediatric Oncology / Nephrology / Endocrine Protocols.
   Zero Raw LaTeX • Clean Unicode • Zero Fabricated Citations
   ========================================================================== */
(function () {
  'use strict';

  window.HUB_SPECIALTY_EMERGENCIES = {
    meta: {
      title: 'Haem-Onc, Endocrine & Renal Emergencies',
      subtitle: 'SA Paediatric Bedside Workbenches (Beyond Febrile Neutropenia & DKA)'
    },

    haemOnc: [
      {
        id: 'tls',
        name: 'Tumour Lysis Syndrome (TLS)',
        status: 'RED',
        badge: 'CRITICAL • NO K⁺ IN FLUIDS',
        recognition: 'High-turnover malignancy (Burkitt lymphoma, T-ALL, AML) — spontaneous or within 72 h of steroids/chemo. Cairo–Bishop lab criteria (≥ 2 abnormal): Hyperuricaemia, Hyperkalaemia, Hyperphosphataemia, Hypocalcaemia. Clinical TLS = lab TLS + AKI, arrhythmia, or seizure.',
        immediateActions: [
          'Hyperhydration: 3,000 mL/m²/day (2–3 L/m²/d) of K⁺-FREE, Ca²⁺-FREE isotonic dextrose-saline (e.g. 5% Dextrose in 0.45%–0.9% NaCl) targeting urine output ≥ 100 mL/m²/hr (≥ 2–3 mL/kg/hr).',
          'STRICTLY ZERO potassium and ZERO calcium in IV fluids (calcium precipitates with phosphate causing nephrocalcinosis — treat hypocalcaemia ONLY if symptomatic tetany/seizure/QTc prolongation!).',
          'Urate-lowering: Allopurinol 10 mg/kg/day PO div Q8H (max 800 mg/d) for low/intermediate risk; Rasburicase 0.2 mg/kg IV once daily for high-risk / established hyperuricaemia (EXCLUDE G6PD deficiency first; do NOT alkalinise urine if using rasburicase).',
          'Monitor U&E, PO₄³⁻, Ca²⁺, uric acid, LDH, ECG every 4–6 hours; escalate urgently to PICU/nephrology for CRRT if oliguria, refractory K⁺ > 6.0, or severe hyperphosphataemia.'
        ],
        source: 'SA Paediatric Hospital Level STG (Oncology / Ch. 23 PICU) & Cairo–Bishop Consensus'
      },
      {
        id: 'hyperleukocytosis',
        name: 'Hyperleukocytosis & Leukostasis (WBC > 100 × 10⁹/L)',
        status: 'RED',
        badge: 'AVOID PRBC TRANSFUSION',
        recognition: 'AML (symptomatic even at WBC > 50–100) or ALL (usually > 200–300): hypoxia/tachypnoea, headache, blurred vision, confusion, priapism, DIC/bleeding.',
        immediateActions: [
          'CRITICAL SAFETY RULE: DO NOT transfuse packed red cells unless Hb < 6–7 g/dL with symptomatic hypoxia — raising haematocrit spikes blood viscosity and precipitates fatal cerebral/pulmonary leukostasis (if unavoidable, give 5 mL/kg slowly).',
          'Start TLS hyperhydration (K⁺-free, 2,500–3,000 mL/m²/day) and avoid loop diuretics (haemoconcentration worsens viscosity).',
          'Transfuse platelets if < 20–30 × 10⁹/L (platelets do not significantly increase viscosity) and correct DIC (FFP/cryoprecipitate if bleeding).',
          'Urgent paediatric oncology referral for cytoreduction (steroids/hydroxyurea/low-dose chemo) ± leukapheresis.'
        ],
        source: 'SA Paediatric Oncology Emergency Guidelines'
      },
      {
        id: 'mediastinal_mass',
        name: 'Anterior Mediastinal Mass & SVC Syndrome',
        status: 'RED',
        badge: 'DO NOT LAY FLAT OR SEDATE',
        recognition: 'T-ALL, Hodgkin/Non-Hodgkin lymphoma: orthopnoea, stridor, wheeze unresponsive to bronchodilators, facial/neck plethora, dilated chest veins, worsening distress when supine.',
        immediateActions: [
          'ABSOLUTE AIRWAY RULE: NEVER lay the child flat and NEVER sedate, give general anaesthesia, or paralyse — loss of spontaneous chest wall tone causes complete extrinsic tracheal and cardiac compression that cannot be ventilated.',
          'Nurse strictly upright or in the child’s position of comfort (even prone/lateral); keep calm with parent present.',
          'Establish diagnosis via least invasive route under local anaesthesia (peripheral smear/flow cytometry, pleural tap, superficial lymph node biopsy).',
          'Urgent joint PICU + paediatric oncology + senior paediatric anaesthesia consult; empiric IV Dexamethasone/Methylprednisolone ONLY after oncology confirms life-threatening airway compromise (can obscure biopsy).'
        ],
        source: 'SA Paediatric Hospital Level STG & APLS Airway Safety'
      },
      {
        id: 'cord_compression',
        name: 'Malignant Spinal Cord Compression',
        status: 'AMBER',
        badge: 'URGENT MRI + STEROIDS',
        recognition: 'Back pain (red flag in any child!), leg weakness/refusal to walk, sensory level, loss of bladder/bowel control (late sign).',
        immediateActions: [
          'Give high-dose IV Dexamethasone loading 1–2 mg/kg (max 16 mg) stat, then 0.25–0.5 mg/kg IV Q6H (after oncology discussion if biopsy pending and stable).',
          'Arrange urgent whole-spine MRI (within hours) and urgent neurosurgery + paediatric oncology consultation.'
        ],
        source: 'SA Paediatric Oncology Emergency Guidelines'
      },
      {
        id: 'sickle_cell',
        name: 'Acute Sickle Cell Crises (ACS, Splenic Sequestration, Stroke)',
        status: 'RED',
        badge: 'TRANSFUSION TARGETS',
        recognition: 'Acute Chest Syndrome (new infiltrate + fever/hypoxia/chest pain), Splenic Sequestration (rapidly enlarging spleen + Hb drop > 2 g/dL + shock), Acute Stroke (focal deficit/seizure).',
        immediateActions: [
          'Acute Chest Syndrome: Oxygen to keep SpO₂ ≥ 95%, IV Ceftriaxone + Macrolide (Azithromycin/Erythromycin), cautious fluids (avoid overload), analgesia + incentive spirometry, simple PRBC (target Hb 9–10 g/dL, NEVER > 10–11 g/dL) or exchange transfusion if deteriorating.',
          'Splenic Sequestration: Urgent cautious PRBC 5–10 mL/kg (DO NOT over-transfuse — sequestered RBCs autotransfuse back from the spleen and can cause hyperviscosity/stroke!).',
          'Acute Stroke: Urgent exchange transfusion targeting HbS < 30% and Hb ~10 g/dL; urgent neuroimaging.'
        ],
        source: 'SA Paediatric Hospital Level STG (Ch. 2 Haematology)'
      }
    ],

    endocrine: [
      {
        id: 'adrenal_crisis',
        name: 'Adrenal Crisis / Congenital Adrenal Hyperplasia (CAH)',
        status: 'RED',
        badge: 'IV HYDROCORTISONE STAT',
        recognition: 'Shock out of proportion to illness, persistent hypoglycaemia, hyponatraemia (Na⁺ < 130), hyperkalaemia (K⁺ > 5.5), metabolic acidosis, virilised/ambiguous genitalia in neonate (salt-wasting 21-hydroxylase CAH at day 7–21) or child on chronic steroids.',
        immediateActions: [
          'Draw urgent baseline bloods (glucose, U&E, VBG, cortisol, ACTH, 17-OHP if neonate) — NEVER delay hydrocortisone waiting for results.',
          'IV Hydrocortisone stress bolus STAT: < 3 years = 25 mg IV; 3–12 years = 50 mg IV; > 12 years = 100 mg IV (or 2 mg/kg IV stat), followed by 50–100 mg/m²/day divided Q6H.',
          'Fluid resuscitation: 0.9% NaCl 10–20 mL/kg IV bolus (repeat if shocked) + 10% Dextrose 2 mL/kg IV bolus if glucose < 3.0 mmol/L (< 2.6 neonate), then 5%–10% Dextrose in 0.9% NaCl (ZERO K⁺).',
          'Hyperkalaemia: Hydrocortisone + saline lowers K⁺; if ECG changes or K⁺ ≥ 6.5, give 10% Calcium Gluconate 0.5 mL/kg IV + nebulised Salbutamol + Insulin-Dextrose.'
        ],
        source: 'SA Paediatric Hospital Level STG (Ch. 7 Endocrine) & APLS 7e'
      },
      {
        id: 'thyroid_storm',
        name: 'Paediatric Thyroid Storm',
        status: 'RED',
        badge: 'ANTITHYROID BEFORE IODINE',
        recognition: 'Hyperpyrexia, extreme tachycardia/arrhythmia, high-output cardiac failure, agitation/delirium, vomiting/diarrhoea in Graves disease.',
        immediateActions: [
          '1. Block synthesis FIRST: Carbimazole 0.5–1 mg/kg/day (or PTU in life-threatening storm if available) PO/NGT.',
          '2. Block hormone release (AT LEAST 1 HOUR AFTER antithyroid drug — NEVER before!): Lugol’s iodine 5–10 drops PO/NGT Q8H.',
          '3. Block peripheral adrenergic drive & T4→T3 conversion: Propranolol 0.5–1 mg/kg PO Q6–8H (caution in asthma/severe heart failure) PLUS IV Hydrocortisone 2 mg/kg Q6–8H.',
          'Active cooling + Paracetamol (NEVER aspirin — displaces T4 from binding proteins); treat precipitating infection.'
        ],
        source: 'SA Paediatric Hospital Level STG (Ch. 7 Endocrine)'
      },
      {
        id: 'hypocalcaemia',
        name: 'Severe Hypocalcaemic Tetany / Seizures / Laryngospasm',
        status: 'RED',
        badge: 'ECG MONITOR • SLOW IV',
        recognition: 'Ionised Ca²⁺ < 1.0 mmol/L (or corrected Ca²⁺ < 1.8 mmol/L): tetany, carpopedal spasm, stridor/laryngospasm, focal/generalised seizures, prolonged QTc (DiGeorge 22q11.2, rickets, neonatal hypoparathyroidism).',
        immediateActions: [
          'Give 10% Calcium Gluconate 0.5 mL/kg (max 20 mL) diluted 1:1 with 5% Dextrose or 0.9% NaCl IV SLOWLY over 10–15 minutes under continuous ECG monitoring (stop if HR drops / bradycardia).',
          'Check and correct Magnesium (Mg²⁺ < 0.7 mmol/L prevents PTH release and causes refractory hypocalcaemia — 50% MgSO₄ 0.1 mL/kg = 50 mg/kg IV over 20–30 min).',
          'Never infuse calcium through the same line as bicarbonate or phosphate (precipitates); beware extravasation necrosis.'
        ],
        source: 'SA Paediatric Hospital Level STG (Ch. 7 & Ch. 19 Neonatology)'
      }
    ],

    criticalSampleChecklist: [
      { id: 'cs_glu', label: 'Lab Plasma Glucose (fluoride oxalate)', note: 'Confirms true hypoglycaemia vs bedside glucometer error' },
      { id: 'cs_ins', label: 'Serum Insulin & C-Peptide (on ice)', note: 'Detectable insulin during hypoglycaemia = hyperinsulinism' },
      { id: 'cs_cort', label: 'Serum Cortisol & Growth Hormone (GH)', note: 'Low cortisol/GH during stress hypoglycaemia = hypopituitarism / adrenal insufficiency' },
      { id: 'cs_ket', label: 'Blood β-Hydroxybutyrate & Free Fatty Acids (FFA)', note: 'Low ketones + high FFA = fatty acid oxidation defect; low both = hyperinsulinism' },
      { id: 'cs_lac', label: 'Venous Blood Gas, Lactate & Ammonia (on ice)', note: 'Elevated lactate/ammonia → GSD, gluconeogenesis, organic acidaemia, UCD' },
      { id: 'cs_acyl', label: 'Acylcarnitine Profile (dried blood spot / plasma)', note: 'Screens MCAD and fatty acid oxidation disorders' },
      { id: 'cs_urine', label: 'First-Void Urine (Ketones, Reducing Substances, Organic Acids)', note: 'Collect first urine passed after event (even if 1–2 h later)' }
    ],

    renalHtn: [
      {
        id: 'htn_emergency',
        name: 'Paediatric Hypertensive Emergency (End-Organ Injury)',
        status: 'RED',
        badge: 'MAX 25% DROP IN FIRST 8 H',
        recognition: 'Severe BP (> 95th centile + 12 mmHg or Stage 2 HTN) WITH encephalopathy, seizures, visual loss, Bell palsy, pulmonary oedema/heart failure, or AKI.',
        immediateActions: [
          'CRITICAL CEILING: Reduce BP by NO MORE than 25% of the planned total reduction over the first 8 hours, then normalize gradually over 24–48 hours. Dropping BP too fast precipitates watershed cerebral infarction and permanent cortical blindness.',
          'First-line IV titration (PICU/High Care with arterial line or Q5–15 min NIBP): IV Labetalol 0.25–3 mg/kg/hr infusion (start 0.25–0.5 mg/kg/hr; avoid in asthma/heart failure) OR IV Hydralazine 0.1–0.2 mg/kg IV Q4–6H (max 20 mg) OR IV Nicardipine 0.5–5 mcg/kg/min.',
          'If fluid-overload AGN: add IV Furosemide 1–2 mg/kg stat.',
          'AVOID sublingual nifedipine (unpredictable catastrophic BP crashes).'
        ],
        source: 'SA Paediatric Hospital Level STG (Ch. 6 Nephrology & Ch. 23 PICU)'
      },
      {
        id: 'nephrotic',
        name: 'Nephrotic Syndrome — Steroids, Albumin & SBP',
        status: 'AMBER',
        badge: 'BSA PREDNISONE • SBP ALERT',
        recognition: 'Oedema, heavy proteinuria (3+/4+ or UPCR > 200 mg/mmol), hypoalbuminaemia (< 25 g/L), hyperlipidaemia. Screen for TB, HIV, Hep B/C, syphilis before steroids.',
        immediateActions: [
          'First-episode Steroid-Sensitive Nephrotic Syndrome: Oral Prednisone 60 mg/m²/day (max 60 mg/day) for 4–6 weeks, then 40 mg/m² on alternate days for 4–6 weeks (taper per SA STG).',
          '20% Human Albumin (0.5–1 g/kg = 2.5–5 mL/kg IV over 4 hours) + IV Furosemide 1 mg/kg mid/end infusion ONLY for symptomatic hypovolaemia (abdominal pain, oliguria, tachycardia, rising haematocrit) or disabling oedema — NEVER give albumin routinely for a low lab albumin alone (risks pulmonary oedema!).',
          'Spontaneous Bacterial Peritonitis (SBP): Fever + abdominal pain/tenderness in nephrotic child = medical emergency → blood culture + diagnostic paracentesis if safe + empiric IV Ceftriaxone 50–100 mg/kg/day.'
        ],
        source: 'SA Paediatric Hospital Level STG (Ch. 6 Nephrology)'
      },
      {
        id: 'hus_agn',
        name: 'Haemolytic Uraemic Syndrome (HUS) & Acute Glomerulonephritis (AGN)',
        status: 'AMBER',
        badge: 'NO ABX IN STEC-HUS',
        recognition: 'HUS triad: Microangiopathic haemolytic anaemia (schistocytes, high LDH), thrombocytopenia, AKI (often post-bloody diarrhoea). AGN: haematuria (tea/cola urine), oedema, hypertension, oliguria, low C3 (post-streptococcal).',
        immediateActions: [
          'STEC-HUS: Strict supportive care; AVOID antibiotics and antimotility agents (increase Shiga toxin release and HUS severity); avoid platelet transfusion unless active severe bleeding or invasive procedure; transfuse PRBC cautiously if Hb < 6–7 g/dL.',
          'Acute Post-Strep GN (AGN): Strict fluid restriction = insensible losses (400 mL/m²/day) + previous day’s urine output; IV Furosemide 1–2 mg/kg for hypertension/pulmonary oedema; oral Penicillin V/Amoxicillin for 10 days if active strep.',
          'Urgent Acute PD / CRRT Referral Triggers (AEIOU): Refractory metabolic Acidosis (pH < 7.15), refractory Electrolytes (K⁺ > 6.5 mmol/L), Intoxication, refractory fluid Overload (pulmonary oedema/HTN), Uraemic encephalopathy/pericarditis.'
        ],
        source: 'SA Paediatric Hospital Level STG (Ch. 6 Nephrology)'
      }
    ]
  };
})();
