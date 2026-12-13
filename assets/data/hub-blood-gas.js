/* ============================================================================
 * Mayat Study Hub v15.0 — Interactive Blood Gas Analysis Dataset
 * Primary Source: South_African_Blood_Gas_Interpretation_Guide.pdf (16 pages)
 *   "Blood Gas Interpretation & Clinical Action Guide — A Fool-Proof Tertiary
 *    Hospital Approach Integrating Boston, Copenhagen, and Stewart Frameworks
 *    with NDoH Standard Treatment Guidelines and Highveld Altitude Physiology"
 * ============================================================================ */
window.HUB_BLOOD_GAS = {
  meta: {
    title: "South African Tertiary Blood Gas Interpretation & Clinical Action Guide",
    subtitle: "Integrated Boston, Copenhagen (SBE) & Stewart (SID) Frameworks • Highveld (1 700 m) & NDoH STG Alignment",
    sourceFile: "South_African_Blood_Gas_Interpretation_Guide.pdf",
    sourcePages: 16,
    altitudeBaseline: "Johannesburg / Highveld (1 700 m; Patm 622 mmHg / 83 kPa)",
    reviewFlags: [
      {
        severity: "info",
        title: "Reconciled with Official NDoH Paediatric STG & EML (March 2026)",
        detail: "All linked clinical thresholds and section references have been reconciled against the official March 2026 SA Paediatric STG & EML (NEMLC 2025–2029 Review Cycle): Shock (1.1.8), Acute Diarrhoea & Acidosis (2.2.4), SAM Transfusion (2.4.1), Anaemia (Ch. 3 / 3.2), DKA (7.5.2.2), Hypoglycaemia (7.6 / 19.7.2), Hyperkalaemia (7.9), Hypokalaemia (7.10), Neonatal Jaundice (19.2.1), and Neonatal Respiratory Distress (19.2.2)."
      },
      {
        severity: "warning",
        title: "Pre-Analytical Printout Traps Highlighted in Source Notes",
        detail: "Radiometer ABL analyzers default to FO2(I) 21.0% unless manually entered, print Standard cHCO3-(P,st) instead of Actual cHCO3-(P) on some slips (Sample 1), and flag sensor calibration/instability errors in the Notes footer (0210, 0476, 0093). Always inspect Zone 0 before acting on any number."
      }
    ]
  },

  altitudeTable: [
    { param: "Atmospheric Pressure", seaLevel: "760 mmHg (101.3 kPa)", highveld: "622 mmHg (83 kPa)", implication: "Lowers inspired and alveolar PO2" },
    { param: "Normal Arterial PaO2 (Room Air)", seaLevel: "100 mmHg (13.3 kPa)", highveld: "77 mmHg (10.3 kPa)", implication: "PaO2 75–80 mmHg is normal on room air" },
    { param: "Normal Arterial PaCO2", seaLevel: "40 mmHg (5.3 kPa)", highveld: "35 mmHg (4.7 kPa)", implication: "PaCO2 45 mmHg is already elevated on the Highveld" },
    { param: "Normal Venous PvCO2", seaLevel: "45 mmHg (6.0 kPa)", highveld: "40 mmHg (5.3 kPa)", implication: "Venous CO2 runs ~5 mmHg above arterial" },
    { param: "Normal A–a Gradient", seaLevel: "< 15 mmHg (< 2 kPa)", highveld: "< 15 mmHg (< 2 kPa)", implication: "Unchanged by altitude; rises in V/Q mismatch or shunt" }
  ],

  sevenSteps: [
    { step: 1, title: "Verify Pre-Analytical Validity & Footer Flags", detail: "Check patient ID, arterial vs. venous/capillary source, true bedside FiO2/CPAP pressure, and footer error codes (0210 calibration error, 0476 unstable, 0093 above range). Confirm whether Actual HCO3- is printed or must be calculated via Henderson-Hasselbalch." },
    { step: 2, title: "Assess Oxygenation Against Altitude & Age Targets", detail: "Compare PaO2 to actual FiO2 (expected PaO2 at sea level ≈ FiO2% × 5; adjust down ~20% on the Highveld). In neonates, apply NDoH targets: PaO2 60–80 mmHg and SpO2 90–95% (preterm) or 92–98% (term). Avoid hyperoxaemia." },
    { step: 3, title: "Classify pH Without Stopping at Normal", detail: "Normal pH is 7.35–7.45 (<7.35 acidaemia; >7.45 alkalaemia). If pH is normal while pCO2, HCO3-, or SBE is markedly abnormal, suspect a mixed acid-base disorder, as physiological compensation rarely normalises pH completely." },
    { step: 4, title: "Identify the Primary Disorder & Test Compensation", detail: "Match pCO2 and Actual HCO3- / SBE (normal −3 to +3 mmol/L) to the pH shift. Always calculate expected compensation (Winter's formula in metabolic acidosis). Any actual pCO2 outside the predicted range diagnoses a second primary respiratory disorder." },
    { step: 5, title: "Calculate Albumin-Corrected Anion Gap, Delta Ratio & Stewart SID", detail: "Compute AG = Na+ − (Cl− + Actual HCO3−) and correct for low albumin. Cross-check with simplified Stewart SID (Na+ − Cl−; normal 35–38 mmol/L). Narrowed SID (<32) with normal AG proves hyperchloraemic NAGMA; raised AG (>12) triggers a Delta Ratio check." },
    { step: 6, title: "Audit Co-Oximetry, Electrolytes & Metabolites", detail: "Review Hb, FHbF (>80% neonatal), COHb/MetHb (<1.5%), K+ (acidaemia masks total-body K+ depletion), Na+, ionized Ca2+ (1.15–1.33 mmol/L), glucose, calibrated lactate, and neonatal bilirubin." },
    { step: 7, title: "Synthesise Serial Trends & Execute NDoH Clinical Action", detail: "Compare against prior gases. A rising pCO2 with falling pH in a child with metabolic acidosis signals impending respiratory exhaustion. Treat the underlying cause first (airway/CPAP, fluids, sepsis) before considering bicarbonate." }
  ],

  compensationFormulas: [
    { disorder: "Metabolic Acidosis", formula: "Expected PaCO2 = (1.5 × Actual HCO3−) + 8 ± 2", mixedClue: "PaCO2 higher = superimposed Resp. acidosis (fatigue); lower = primary Resp. alkalosis" },
    { disorder: "Metabolic Alkalosis", formula: "Expected PaCO2 = (0.7 × Actual HCO3−) + 20 ± 5", mixedClue: "PaCO2 higher = Resp. acidosis; lower = Resp. alkalosis" },
    { disorder: "Acute Resp. Acidosis", formula: "HCO3− rises by 1 mmol/L per 10 mmHg rise in PaCO2", mixedClue: "Greater HCO3− rise suggests chronicity or concurrent metabolic alkalosis" },
    { disorder: "Chronic Resp. Acidosis", formula: "HCO3− rises by 3.5–4 mmol/L per 10 mmHg rise in PaCO2", mixedClue: "Lower HCO3− than expected suggests concurrent metabolic acidosis" },
    { disorder: "Acute Resp. Alkalosis", formula: "HCO3− falls by 2 mmol/L per 10 mmHg drop in PaCO2", mixedClue: "Lower HCO3− suggests chronicity or concurrent metabolic acidosis" },
    { disorder: "Chronic Resp. Alkalosis", formula: "HCO3− falls by 4–5 mmol/L per 10 mmHg drop in PaCO2", mixedClue: "Higher HCO3− suggests concurrent metabolic alkalosis" }
  ],

  gapFormulas: [
    { metric: "Actual HCO3− (Henderson-Hasselbalch)", formula: "0.03 × pCO2 × 10^(pH − 6.1)", interpretation: "Use when slip prints only Standard HCO3− cHCO3-(P,st) (Sample 1)." },
    { metric: "Anion Gap (AG)", formula: "Na+ − (Cl− + Actual HCO3−)", interpretation: "Normal: 8–12 mmol/L. Above 12 = HAGMA." },
    { metric: "Albumin-Corrected AG", formula: "Measured AG + 0.25 × (40 − Albumin g/L)", interpretation: "Essential in neonates, sepsis, and malnutrition; low albumin masks HAGMA." },
    { metric: "Delta Ratio", formula: "(Corr. AG − 12) ÷ (24 − Actual HCO3−)", interpretation: "<0.4: pure NAGMA; 0.4–0.8: mixed HAGMA + NAGMA; 1–2: pure HAGMA; >2: HAGMA + metabolic alkalosis." },
    { metric: "Simplified Stewart SID", formula: "Na+ − Cl−", interpretation: "Normal: 35–38 mmol/L. Narrowed SID (<32) drives hyperchloraemic acidosis (every 1 mmol/L drop lowers SBE by ~1 mmol/L)." }
  ],

  differentials: [
    { cls: "HAGMA (AG > 12)", causes: "Lactic acidosis (sepsis, shock, hypoxia), DKA, renal failure (uraemia), toxins (paracetamol, salicylates, methanol/ethylene glycol, isoniazid), inborn errors of metabolism.", check: "Check calibrated lactate, bedside ketones/glucose, U&E, perfusion, and toxicology history." },
    { cls: "NAGMA (Normal AG, High Cl−)", causes: "Diarrhoeal HCO3− loss (acute gastroenteritis), 0.9% NaCl fluid resuscitation or flushes, preterm renal tubular immaturity / RTA, TPN amino acid chloride load.", check: "Audit total 0.9% NaCl intake, stool/stoma losses, urine pH/electrolytes, and SID." },
    { cls: "Metabolic Alkalosis", causes: "Cl−-responsive (urine Cl− < 20): vomiting, pyloric stenosis, NG suction, loop/thiazide diuretics, post-hypercapnia. Cl−-resistant (urine Cl− > 20): severe hypokalaemia, mineralocorticoid excess.", check: "Assess volume status, K+, Cl−, diuretic chart, and gastric/NG losses." }
  ],

  managementThresholds: [
    { domain: "Neonatal Oxygen & NCPAP", target: "NDoH Ch. 19: PaO2 60–80 mmHg, PaCO2 35–45 mmHg; SpO2 90–95% (preterm) or 92–98% (term). Start NCPAP at 4–6 cmH2O (up to 8 cmH2O) if good drive, PaCO2 ≤ 55 mmHg, unable to hold SpO2 90–95% on FiO2 ≥ 60%.", safety: "Always exclude pneumothorax before escalating CPAP. Wean FiO2 promptly when SpO2 > 95% in preterm infants to reduce ROP risk.", stgSec: "19.2.2" },
    { domain: "Resuscitation & Maintenance Fluids", target: "NDoH Paediatric STG includes Modified Ringer's Lactate alongside 0.9% NaCl for resuscitation. Maintenance uses isotonic 0.9% NaCl/5% Dextrose (replacing ½ Darrows/5% Dextrose).", safety: "Ceftriaxone Rule: In neonates ≤ 28 days old, avoid calcium-containing IV fluids (e.g., Ringer's Lactate) for 48 hours after ceftriaxone. Watch Cl− and SID closely on isotonic saline maintenance.", stgSec: "1.1.8" },
    { domain: "Sodium Bicarbonate", target: "Not routine therapy for metabolic acidosis or cardiac arrest (NDoH STG). Treat root cause (perfusion, sepsis, DKA insulin, diarrhoea, chloride load) first.", safety: "Reserved for life-threatening acidaemia (pH < 7.10, STG Sec 2.2.4), hyperkalaemia, or specific bicarbonate-wasting states — ONLY when ventilation is adequate to clear generated CO2 (risk of IVH in preterms).", stgSec: "2.2.4" },
    { domain: "Haemoglobin & Transfusion", target: "NDoH Paediatric STG (Ch. 3 / Sec 3.2): transfuse symptomatic anaemia (usually Hb < 7 g/dL). In SAM: transfuse only if symptomatic (Hb < 4 g/dL) or respiratory distress with low Hb (5 mL/kg packed red cells over 3 h + furosemide 1 mg/kg IV).", safety: "Do not transfuse a stable child with Hb 8.0 g/dL (Sample 2) purely on a blood gas number; investigate cause and confirm with formal FBC.", stgSec: "2.4.1" },
    { domain: "Potassium & Acid-Base", target: "Correct hypokalaemia aggressively in metabolic alkalosis (KCl + NaCl) and proactively in DKA or severe acidaemia once urine output is confirmed.", safety: "Acidaemia shifts K+ out of cells: a normal-low K+ (e.g. 3.7 mmol/L at pH 7.20 in Sample 4) will drop further as acidosis resolves.", stgSec: "7.9" }
  ],

  nineZones: [
    { zone: "Zone 0 (Start Here)", name: "Notes Footer", lines: "?, ‡, 0093, 0210, 0476", check: "Flag calibration errors, unstable electrodes, or values outside reportable range before trusting any number.", trap: "Acting on a bogus lactate (Sample 2) or unstable sensor." },
    { zone: "Zone 1", name: "Header Block", lines: "Patient ID, Sample type, T, FO2(I)", check: "Verify right patient, arterial vs. venous/capillary, and write actual bedside FiO2/NCPAP pressure on the slip.", trap: "Trusting the 21.0% machine default (Samples 1, 3, 4)." },
    { zone: "Zone 2", name: "Blood Gas Values", lines: "pH, pCO2, pO2", check: "Assess PaO2 against Highveld baseline (77 mmHg) or neonatal targets (60–80 mmHg); classify pH without stopping at normal.", trap: "Missing hyperoxaemia or a normal-pH mixed disorder." },
    { zone: "Zone 3", name: "Temp-Corrected", lines: "pH(T), pCO2(T), pO2(T)", check: "Matches Zone 2 at 37.0°C; note clinically only in therapeutic hypothermia or severe fever.", trap: "Confusing duplicate lines for a second sample." },
    { zone: "Zone 4", name: "Oximetry Values", lines: "ctHb, sO2, FO2Hb, FCOHb, FMetHb, FHbF", check: "Check Hb against NDoH transfusion triggers; screen COHb/MetHb (<1.5%); verify preterm sO2 (90–95%); spot neonatal FHbF >80%.", trap: "Missing ROP hyperoxia risk, occult anaemia, or dyshemoglobins." },
    { zone: "Zone 5", name: "Electrolytes", lines: "cK+, cNa+, cCa2+, cCl−", check: "Pull Na+ and Cl− for AG and SID (Na+ − Cl−); interpret K+ relative to pH; check ionized Ca2+ (1.15–1.33 mmol/L).", trap: "Missing hyperchloraemic NAGMA or masked K+ depletion." },
    { zone: "Zone 6", name: "Metabolites", lines: "cGlu, cLac, ctBil", check: "Rule out hypoglycaemia/DKA; correlate calibrated lactate with perfusion; plot neonatal ctBil on hour-specific phototherapy chart.", trap: "Missing neonatal jaundice or stress hyperglycaemia." },
    { zone: "Zone 7", name: "Oxygen Status", lines: "ctO2c, p50e/p50c", check: "Evaluate total O2 carrying capacity (falls with anaemia) and curve shift (low p50 in HbF/alkalosis; high p50 in acidaemia).", trap: "Ignoring poor O2 delivery when sO2 is 98% but Hb is 8.0." },
    { zone: "Zone 8", name: "Acid-Base Status", lines: "SBEc, cHCO3-(P)c vs. cHCO3-(P,st)c", check: "Use Actual HCO3− (compute via Henderson-Hasselbalch if omitted); run Winter's, Albumin-corrected AG, and Delta Ratio.", trap: "Using Standard HCO3− in Winter's/AG (Sample 1)." }
  ],

  practiceCases: [
    {
      id: "bg-sample-1",
      badge: "Original Ward Printout 1",
      title: "Sample 1: Mixed Hyperchloraemic NAGMA + Primary Respiratory Alkalosis",
      context: "Paediatric clerking sheet • Machine default FO2(I) 21.0% • Only Standard HCO3− (15.1) printed",
      trap: "Normal pH (7.388) hides severe dual pathology; using Standard HCO3− (15.1) instead of Actual HCO3− (10.7) distorts both AG and Winter's formula.",
      values: { sampleType: "arterial", altitude: "highveld", patientType: "paediatric", fio2: 21, ph: 7.388, pco2: 18.4, po2: 140, hco3: 15.1, hco3Type: "standard", sbe: -13.9, na: 135, cl: 115, k: 4.3, albumin: "", lac: 1.3, glu: 8.5, hb: 10.4, so2: 98.6, bil: 10, ca: 1.24, err0210: false, err0476: false, err0093: false, fhbfHigh: false },
      diagnosis: "Severe Normal Anion Gap (Hyperchloraemic) Metabolic Acidosis (SBE −13.9, Cl− 115, SID 20) + Primary Respiratory Alkalosis (pCO2 18.4 < Winter's 22.1–26.1) + Hyperoxaemia (pO2 140 proves supplemental O2 despite 21% default).",
      calculations: "Actual HCO3− = 0.03 × 18.4 × 10^(7.388 − 6.1) = 10.7 mmol/L | AG = 135 − (115 + 10.7) = 9.3 (Normal) | Stewart SID = 135 − 115 = 20 mmol/L (Narrowed) | Winter's Expected pCO2 = (1.5 × 10.7) + 8 ± 2 = 24.1 ± 2 (22.1–26.1 mmHg).",
      action: "Wean supplemental O2 to avoid hyperoxaemia. Switch 0.9% NaCl to Modified Ringer's Lactate if resuscitating (NDoH STG). Screen for gastroenteritis/diarrhoeal HCO3− loss or RTA, and identify hyperventilation driver (sepsis, pneumonia, salicylates, pain). Send serum albumin and U&E.",
      stgSec: "2.2.4"
    },
    {
      id: "bg-sample-2",
      badge: "Original Ward Printout 2",
      title: "Sample 2: Compensated Metabolic Alkalosis + Spurious Lactate Artifact",
      context: "Paediatric obs chart • Footer flags: 0093 (>15) AND 0210 (Calibration error) on cLac",
      trap: "Blank lactate flagged 0093 (>15) + 0210 (Calibration error) is physiologically incompatible with pH 7.446, SBE +6.6, and AG 9.2!",
      values: { sampleType: "arterial", altitude: "highveld", patientType: "paediatric", fio2: 21, ph: 7.446, pco2: 45.4, po2: 102, hco3: 30.8, hco3Type: "actual", sbe: 6.6, na: 141, cl: 101, k: 3.4, albumin: "", lac: 15.5, glu: 6.5, hb: 8.0, so2: 98.0, bil: 3, ca: 1.17, err0210: true, err0476: false, err0093: true, fhbfHigh: false },
      diagnosis: "Compensated Metabolic Alkalosis (actual pCO2 45.4 within expected 36.6–46.6 mmHg) + Borderline Hypokalaemia (K+ 3.4) + Moderate Anaemia (Hb 8.0 g/dL) + Spurious Lactate Artifact.",
      calculations: "AG = 141 − (101 + 30.8) = 9.2 mmol/L (Normal) | Expected pCO2 = (0.7 × 30.8) + 20 ± 5 = 41.6 ± 5 (36.6–46.6 mmHg) | Stewart SID = 141 − 101 = 40 mmol/L.",
      action: "Do NOT bolus fluids for an unverified lactate — check perfusion and repeat on a calibrated analyzer. Identify alkalosis cause (vomiting, pyloric stenosis, NG losses, loop diuretics) and replace KCl + NaCl. Work up Hb 8.0 g/dL (FBC, retics, iron studies) — do NOT transfuse if stable (above NDoH <7 g/dL trigger).",
      stgSec: "2.2.4"
    },
    {
      id: "bg-sample-3",
      badge: "Original Ward Printout 3",
      title: "Sample 3: Severe Hyperchloraemic NAGMA in a Neonate on NCPAP",
      context: "Arterial sample, neonate on NCPAP • FHbF > 80% • Footer flag: 0210 on cLac",
      trap: "Preterm sO2 97.9% exceeds NDoH 90–95% target (ROP risk) while FO2(I) prints default 21.0%; cLac 3.8 carries calibration error 0210.",
      values: { sampleType: "arterial", altitude: "highveld", patientType: "preterm", fio2: 21, ph: 7.283, pco2: 22.0, po2: 78.7, hco3: 10.1, hco3Type: "actual", sbe: -15.4, na: 134, cl: 119, k: 4.5, albumin: 20, lac: 3.8, glu: 8.6, hb: 12.8, so2: 97.9, bil: 77, ca: 1.47, err0210: true, err0476: false, err0093: false, fhbfHigh: true },
      diagnosis: "Severe Hyperchloraemic Normal Anion Gap Metabolic Acidosis (SBE −15.4, Cl− 119, SID 15) with appropriate respiratory compensation (pCO2 22.0 inside Winter's 21.2–25.2 mmHg).",
      calculations: "AG = 134 − (119 + 10.1) = 4.9 mmol/L (even with Albumin 20 g/L, Corr. AG = 9.9 → NAGMA) | Stewart SID = 134 − 119 = 15 mmol/L (Severely narrowed) | Winter's = (1.5 × 10.1) + 8 ± 2 = 23.2 ± 2 (21.2–25.2 mmHg).",
      action: "Wean FiO2 carefully if preterm (keep SpO2 90–95% to prevent ROP). Audit saline boluses, arterial line flushes, and TPN chloride load; screen for neonatal sepsis and preterm renal tubular immaturity. Plot bilirubin 77 µmol/L on NDoH hour-specific phototherapy chart.",
      stgSec: "19.2.2"
    },
    {
      id: "bg-sample-4",
      badge: "Original Ward Printout 4 — RED FLAG",
      title: "Sample 4 (Serial of Sample 3): Mixed NAGMA + Respiratory Fatigue on NCPAP",
      context: "Serial neonatal arterial gas • FHbF > 80% • Footer flags: 0210 & 0476 on cLac",
      trap: "pCO2 27.7 mmHg looks 'low' in isolation, but rose +5.7 mmHg from 22.0 while pH fell 7.283 → 7.201 and exceeds Winter's upper limit (25.6 mmHg) = impending respiratory exhaustion!",
      values: { sampleType: "arterial", altitude: "highveld", patientType: "preterm", fio2: 21, ph: 7.201, pco2: 27.7, po2: 76.2, hco3: 10.4, hco3Type: "actual", sbe: -16.0, na: 133, cl: 119, k: 3.7, albumin: "", lac: 1.5, glu: 7.9, hb: 11.8, so2: 96.9, bil: 58, ca: 1.47, err0210: true, err0476: true, err0093: false, fhbfHigh: true },
      diagnosis: "Mixed Severe Hyperchloraemic NAGMA + Superimposed Respiratory Acidosis (early respiratory fatigue on NCPAP) + Masked K+ drop (4.5 → 3.7 despite worsening acidaemia) + 1.0 g/dL Hb drop.",
      calculations: "AG = 133 − (119 + 10.4) = 3.6 mmol/L (NAGMA) | Stewart SID = 133 − 119 = 14 mmol/L | Winter's = (1.5 × 10.4) + 8 ± 2 = 23.6 ± 2 (21.6–25.6 mmHg) → Actual 27.7 mmHg is TOO HIGH.",
      action: "URGENT bedside respiratory assessment: check nasal prong seal, circuit leaks, secretions, PEEP (4–6 up to 8 cmH2O), work of breathing. Alert senior registrar/consultant for possible intubation. Cut Cl− load, watch K+ closely (will drop further as pH rises), investigate Hb drop, avoid routine NaHCO3 boluses (IVH risk).",
      stgSec: "19.2.2"
    },
    {
      id: "bg-case-dka",
      badge: "Applied SA Ward Case 5",
      title: "Paediatric DKA: Pure HAGMA with Masked Total-Body K+ Depletion",
      context: "8-year-old in Johannesburg casualty with Kussmaul breathing, polyuria, glucose 28.4 mmol/L, ketones 5.8 mmol/L",
      trap: "K+ 3.8 mmol/L at pH 7.12 represents severe total-body potassium depletion; starting insulin without KCl replacement risks fatal hypokalaemia.",
      values: { sampleType: "venous", altitude: "highveld", patientType: "paediatric", fio2: 21, ph: 7.12, pco2: 20.0, po2: 46, hco3: 6.5, hco3Type: "actual", sbe: -21.5, na: 132, cl: 98, k: 3.8, albumin: 32, lac: 2.1, glu: 28.4, hb: 13.1, so2: 78, bil: "", ca: 1.22, err0210: false, err0476: false, err0093: false, fhbfHigh: false },
      diagnosis: "Severe High Anion Gap Metabolic Acidosis (Measured AG 27.5; Albumin-corrected AG 29.5; Delta Ratio 1.0 → pure HAGMA) with appropriate respiratory compensation (Winter's 15.8–19.8; venous pCO2 ~20).",
      calculations: "AG = 132 − (98 + 6.5) = 27.5 | Corr. AG = 27.5 + 0.25 × (40 − 32) = 29.5 | Delta Ratio = (29.5 − 12) ÷ (24 − 6.5) = 1.0 (pure HAGMA) | Winter's = (1.5 × 6.5) + 8 ± 2 = 17.8 ± 2 (15.8–19.8 mmHg).",
      action: "Follow NDoH STG 7.5.2.2 DKA protocol: NaCl 0.9% fluid resuscitation, add KCl 15% 20 mL/L (40 mmol/L) unless anuric, short-acting insulin IV infusion 0.05–0.1 units/kg/h, switch to NaCl 0.45%/D5% or Two-Bag system when glucose ≤ 12 mmol/L. Avoid routine NaHCO3 (cerebral oedema risk).",
      stgSec: "7.5.2.2"
    }
  ],

  mcqs: [
    {
      id: "bg-mcq-1",
      stem: "A paediatric ward ABL printout in Johannesburg displays FO2(I) 21.0% and PaO2 140 mmHg. What is the most accurate pre-analytical conclusion?",
      options: [
        "Normal Highveld hyperventilation response on room air",
        "The patient is receiving supplemental oxygen and the default 21.0% FiO2 was not updated on the analyzer",
        "Calibration error 0210 on the oxygen electrode",
        "Venous sample inadvertently labelled as arterial"
      ],
      correct: 1,
      explanation: "At Johannesburg altitude (1 700 m; Patm 622 mmHg), normal room-air PaO2 is 77 mmHg (75–80 mmHg). A PaO2 of 140 mmHg is physiologically impossible on room air and proves the Default FiO2 Trap (Guide p. 2, Sample 1)."
    },
    {
      id: "bg-mcq-2",
      stem: "A blood gas slip prints only Standard Bicarbonate cHCO3-(P,st) = 15.1 mmol/L, with pH 7.388 and pCO2 18.4 mmHg. Which bicarbonate value must be used in Winter's formula and the Anion Gap?",
      options: [
        "Standard HCO3− (15.1 mmol/L) directly from the printout",
        "Standard Base Excess (−13.9 mmol/L) substituted for HCO3−",
        "Actual HCO3− computed via Henderson-Hasselbalch (0.03 × pCO2 × 10^(pH − 6.1) = 10.7 mmol/L)",
        "Fixed normal reference HCO3− of 24 mmol/L"
      ],
      correct: 2,
      explanation: "Standard HCO3− is normalised to pCO2 40 mmHg to remove respiratory effects. Using 15.1 instead of Actual HCO3− (10.7 mmol/L) falsely lowers the AG to 4.9 and distorts Winter's formula (Guide pp. 2 & 7, Sample 1)."
    },
    {
      id: "bg-mcq-3",
      stem: "On a paediatric observation blood gas, pH is 7.446, SBE is +6.6 mmol/L, AG is 9.2 mmol/L, and the lactate line is blank with footer codes 0093 (>15) and 0210 (Calibration error). What is the correct immediate bedside action?",
      options: [
        "Give an immediate 20 mL/kg NaCl 0.9% bolus for severe lactic acidosis",
        "Administer IV sodium bicarbonate 1 mmol/kg stat",
        "Do not bolus fluids for an unverified lactate; check clinical perfusion and repeat on a calibrated analyzer",
        "Start an adrenaline infusion for cryptic septic shock"
      ],
      correct: 2,
      explanation: "A true lactate > 15 mmol/L is physiologically incompatible with pH 7.446, SBE +6.6, and a normal AG of 9.2. Code 0210 confirms a sensor calibration error (Zone 0 catch, Guide pp. 2, 7–8, Sample 2)."
    },
    {
      id: "bg-mcq-4",
      stem: "At Johannesburg's elevation (1 700 m, Patm 622 mmHg), what is the normal baseline arterial PaCO2 and what does a PaCO2 of 45 mmHg represent?",
      options: [
        "Normal PaCO2 is 45 mmHg; 45 mmHg is completely normal",
        "Normal PaCO2 is 40 mmHg; 45 mmHg is normal",
        "Normal PaCO2 is 35 mmHg (4.7 kPa); 45 mmHg is already elevated on the Highveld",
        "Normal PaCO2 is 25 mmHg; 45 mmHg represents severe respiratory alkalosis"
      ],
      correct: 2,
      explanation: "Chronic hypoxic ventilatory drive at 1 700 m lowers normal arterial PaCO2 from 40 mmHg (sea level) to 35 mmHg (4.7 kPa), so 45 mmHg is already elevated (Guide pp. 2–3)."
    },
    {
      id: "bg-mcq-5",
      stem: "A preterm neonate on NCPAP has serial arterial gases: Gas 1 shows pH 7.283, pCO2 22.0, Actual HCO3− 10.1; Gas 2 shows pH 7.201, pCO2 27.7, Actual HCO3− 10.4. What does Winter's formula on Gas 2 prove?",
      options: [
        "Appropriate respiratory compensation because pCO2 27.7 is below 35 mmHg",
        "Superimposed primary respiratory acidosis (early respiratory fatigue on NCPAP), because 27.7 exceeds Winter's target 21.6–25.6 mmHg",
        "Primary respiratory alkalosis",
        "Pure metabolic alkalosis"
      ],
      correct: 1,
      explanation: "Winter's expected pCO2 = (1.5 × 10.4) + 8 ± 2 = 23.6 ± 2 (21.6–25.6 mmHg). Actual pCO2 27.7 mmHg is too high and rose +5.7 mmHg while pH dropped — a classic bedside red flag of respiratory exhaustion (Guide pp. 8–9, Sample 4)."
    },
    {
      id: "bg-mcq-6",
      stem: "A malnourished septic infant has Na+ 134, Cl− 106, Actual HCO3− 18, and Serum Albumin 16 g/L. What is the Albumin-Corrected Anion Gap and its classification?",
      options: [
        "10 mmol/L — pure NAGMA",
        "16 mmol/L — masked HAGMA uncovered by albumin correction",
        "28 mmol/L — pure metabolic alkalosis",
        "4 mmol/L — normal"
      ],
      correct: 1,
      explanation: "Measured AG = 134 − (106 + 18) = 10 mmol/L (appears normal). Albumin-Corrected AG = 10 + 0.25 × (40 − 16) = 10 + 6 = 16 mmol/L (> 12 = HAGMA). Low albumin masks HAGMA in neonates, sepsis, and malnutrition (Guide p. 5)."
    },
    {
      id: "bg-mcq-7",
      stem: "In the Simplified Stewart framework, what is the normal Strong Ion Difference (Na+ − Cl−), and what does a narrowed SID of 15 mmol/L with a normal Anion Gap prove?",
      options: [
        "Normal SID 35–38 mmol/L; SID 15 proves severe hyperchloraemic NAGMA",
        "Normal SID 8–12 mmol/L; SID 15 proves HAGMA",
        "Normal SID 20–24 mmol/L; SID 15 proves metabolic alkalosis",
        "Normal SID 45–50 mmol/L; SID 15 is a calibration error"
      ],
      correct: 0,
      explanation: "Normal simplified Stewart SID (Na+ − Cl−) is 35–38 mmol/L. A narrowed SID (<32) drives hyperchloraemic acidosis (every 1 mmol/L drop lowers SBE by ~1 mmol/L; Guide p. 5 & Sample 3)."
    },
    {
      id: "bg-mcq-8",
      stem: "Which Delta Ratio band indicates a MIXED High Anion Gap + Normal Anion Gap Metabolic Acidosis (HAGMA + NAGMA)?",
      options: [
        "< 0.4",
        "0.4 – 0.8",
        "1.0 – 2.0",
        "> 2.0"
      ],
      correct: 1,
      explanation: "Delta Ratio = (Corr. AG − 12) ÷ (24 − Actual HCO3−): <0.4 pure NAGMA; 0.4–0.8 mixed HAGMA + NAGMA; 1–2 pure HAGMA; >2 HAGMA + concurrent metabolic alkalosis (Guide p. 5)."
    },
    {
      id: "bg-mcq-9",
      stem: "Under South African NDoH Paediatric STG fluid safety rules, which statement about neonates ≤ 28 days receiving ceftriaxone is correct?",
      options: [
        "Modified Ringer's Lactate is preferred concurrently with ceftriaxone",
        "Avoid calcium-containing IV fluids (e.g. Ringer's Lactate) for 48 hours after ceftriaxone in neonates ≤ 28 days",
        "Give routine IV sodium bicarbonate with ceftriaxone",
        "Use ½ Darrows/5% Dextrose for all neonatal resuscitation"
      ],
      correct: 1,
      explanation: "NDoH Ceftriaxone Rule: in neonates ≤ 28 days old, avoid calcium-containing IV fluids (such as Ringer's Lactate) for 48 hours after ceftriaxone due to fatal ceftriaxone-calcium precipitation risk (Guide p. 10)."
    },
    {
      id: "bg-mcq-10",
      stem: "In Sample 4, the neonate's serum K+ dropped from 4.5 to 3.7 mmol/L despite worsening acidaemia (pH 7.283 → 7.201). Why is this clinically high risk?",
      options: [
        "K+ 3.7 mmol/L is hyperkalaemia requiring calcium gluconate",
        "Acidaemia shifts K+ out of cells, so a normal-low K+ at pH 7.20 masks significant total-body K+ depletion and will fall further as acidosis resolves",
        "Acidaemia shifts K+ into cells, so K+ will rebound to dangerous hyperkalaemia",
        "Potassium on ABL analyzers is always spurious when FHbF > 80%"
      ],
      correct: 1,
      explanation: "Acidaemia shifts K+ extracellularly; therefore a normal-low K+ (3.7 mmol/L at pH 7.20) signals severe total-body depletion and high risk of hypokalaemia once pH corrects (Guide pp. 9–10)."
    }
  ],

  flashcards: [
    { q: "What do Radiometer ABL error codes 0210, 0476, and 0093 mean?", a: "0210 = Sensor calibration error; 0476 = Unstable measurement; 0093 = Value above reportable range. Always inspect Zone 0 (Notes Footer) first!" },
    { q: "Formula to calculate Actual HCO3− when a printout only lists Standard HCO3−?", a: "Henderson-Hasselbalch: Actual HCO3− = 0.03 × pCO2 × 10^(pH − 6.1). Always use Actual HCO3− for Winter's formula and Anion Gap." },
    { q: "Johannesburg (1 700 m) vs Sea-Level normal arterial PaO2, PaCO2, and Patm?", a: "Highveld: Patm 622 mmHg (83 kPa), PaO2 77 mmHg (75–80), PaCO2 35 mmHg (4.7 kPa). Sea Level: Patm 760 mmHg, PaO2 100 mmHg, PaCO2 40 mmHg. A–a gradient < 15 mmHg at both." },
    { q: "Winter's Formula for expected respiratory compensation in Metabolic Acidosis?", a: "Expected PaCO2 = (1.5 × Actual HCO3−) + 8 ± 2 mmHg. Higher actual PaCO2 = superimposed respiratory acidosis (fatigue); lower = primary respiratory alkalosis." },
    { q: "Expected PaCO2 formula in Metabolic Alkalosis?", a: "Expected PaCO2 = (0.7 × Actual HCO3−) + 20 ± 5 mmHg." },
    { q: "Albumin-Corrected Anion Gap formula & why it matters in paediatrics?", a: "Corr. AG = Measured AG + 0.25 × (40 − Albumin g/L). Essential in neonates, sepsis, and malnutrition because low albumin masks HAGMA." },
    { q: "Delta Ratio formula and all 4 diagnostic bands?", a: "(Corr. AG − 12) ÷ (24 − Actual HCO3−): <0.4 pure NAGMA | 0.4–0.8 mixed HAGMA + NAGMA | 1–2 pure HAGMA | >2 HAGMA + metabolic alkalosis." },
    { q: "Simplified Stewart SID formula, normal range, and clinical meaning?", a: "SID = Na+ − Cl−. Normal: 35–38 mmol/L. Narrowed SID (<32) proves hyperchloraemic NAGMA (each 1 mmol/L drop lowers SBE by ~1 mmol/L)." },
    { q: "NDoH Chapter 19 Neonatal Oxygen & NCPAP targets?", a: "PaO2 60–80 mmHg; PaCO2 35–45 mmHg; SpO2 90–95% (preterm — prevents ROP) or 92–98% (term). Start NCPAP 4–6 cmH2O (up to 8 cmH2O) after excluding pneumothorax." },
    { q: "What does FHbF > 80% on an ABL printout indicate physiologically?", a: "Confirms neonatal blood. High Fetal Haemoglobin shifts the O2-Hb dissociation curve LEFT (lower p50), increasing oxygen affinity and altering tissue unloading." },
    { q: "NDoH Paediatric transfusion triggers (General vs SAM)?", a: "General Respiratory STG (Ch. 3 (Sec 3.2)): transfuse if Hb < 7 g/dL. In SAM: transfuse ONLY if symptomatic (Hb < 4 g/dL) or respiratory distress with low Hb (5 mL/kg packed red cells over 3h + furosemide 1 mg/kg IV)." },
    { q: "When is IV Sodium Bicarbonate considered under NDoH Paediatric STG?", a: "NOT routine in metabolic acidosis or cardiac arrest. Reserved for life-threatening acidaemia (pH < 7.10), hyperkalaemia, or bicarbonate-wasting states — ONLY when ventilation is adequate to clear generated CO2." }
  ],

  rapidDrills: [
    { id: "rd-1", prompt: "pH 7.388 | pCO2 18.4 | Actual HCO3− 10.7 | Na+ 135 | Cl− 115 | SBE −13.9", answer: "Mixed Hyperchloraemic NAGMA + Primary Respiratory Alkalosis", why: "Normal pH hides dual pathology! AG 9.3, SID 20 (NAGMA). Winter's = 22.1–26.1 → pCO2 18.4 is lower = added Resp. Alkalosis." },
    { id: "rd-2", prompt: "pH 7.201 | pCO2 27.7 (was 22.0) | Actual HCO3− 10.4 | Na+ 133 | Cl− 119 | SBE −16.0", answer: "Mixed Severe NAGMA + Superimposed Respiratory Acidosis (Fatigue!)", why: "AG 3.6, SID 14 (NAGMA). Winter's = 21.6–25.6 → pCO2 27.7 is TOO HIGH and rising = impending respiratory failure." },
    { id: "rd-3", prompt: "pH 7.446 | pCO2 45.4 | Actual HCO3− 30.8 | Na+ 141 | Cl− 101 | cLac 0093+0210", answer: "Compensated Metabolic Alkalosis + Spurious Lactate Error", why: "Expected pCO2 = (0.7×30.8)+20±5 = 36.6–46.6 (45.4 compensated). AG 9.2 + 0210 code proves lactate error." },
    { id: "rd-4", prompt: "pH 7.12 | pCO2 18.0 | Actual HCO3− 6.5 | Na+ 132 | Cl− 98 | Alb 32 | Glu 28.4", answer: "Pure HAGMA (DKA) with Appropriate Respiratory Compensation", why: "Corr. AG = 29.5 (>12), Delta Ratio = 1.0 (pure HAGMA), Winter's = 15.8–19.8 (pCO2 18.0 compensated)." },
    { id: "rd-5", prompt: "pH 7.283 | pCO2 22.0 | Actual HCO3− 10.1 | Na+ 134 | Cl− 119 | FHbF >80% | sO2 97.9%", answer: "Compensated Hyperchloraemic NAGMA + Preterm Hyperoxia Risk", why: "AG 4.9, SID 15 (NAGMA), Winter's = 21.2–25.2 (pCO2 22.0 compensated). Preterm sO2 97.9% exceeds 90–95% ROP target." }
  ]
};
