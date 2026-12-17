/* Mayat Study Hub v28.3 — Comprehensive Paediatric Lab Abnormalities & Clinical Differential Quick-Reference Database
 * Grounded in SA Paediatric Hospital Level STG & EML (5th Ed, Mar 2026), CHBAH NICU/PICU, Nelson Essentials/22e, and CMSA FCPaed(SA) Part II.
 */
window.HUB_LAB_DDX = [
  {
    id: 'lab-raised-alp',
    title: 'Raised ALP (Alkaline Phosphatase)',
    category: 'Bone & Hepatobiliary',
    aliases: ['raised alp', 'high alp', 'elevated alp', 'alkaline phosphatase', 'hyperphosphatasaemia', 'alp level', 'increased alp', 'bone enzyme'],
    summary: 'In paediatrics, ALP originates primarily from **bone (osteoblasts)** and **biliary epithelium** (plus small intestinal/placental fractions). Always pair ALP with **GGT, Ca²⁺, PO₄³⁻, PTH, and 25(OH)D** to separate **bone vs hepatobiliary vs benign transient** causes.',
    causes: [
      { group: 'Physiological & Benign (Always Exclude First!)', items: ['Normal childhood/adolescent growth spurt (pubertal ALP can be 2–3× adult ULN!)', 'Benign Transient Hyperphosphatasaemia of Infancy & Childhood (BTH): healthy child <5 yr post-viral illness, isolated ALP >5× ULN (often >1,000 U/L), normal Ca/PO₄/PTH/GGT/LFTs, normal X-rays — resolves spontaneously in 3–4 months!'] },
      { group: 'Bone / Metabolic Bone Disease (Normal GGT)', items: ['Vitamin D-deficiency / Nutritional Rickets (↓25(OH)D, ↑PTH, ↓PO₄, normal/↓Ca, ↑↑ALP; cupping/fraying wrists)', 'Osteopenia of Prematurity (VLBW preterm at 4–8 wks: ALP >800–1,000 U/L, PO₄ <1.8 mmol/L)', 'X-linked Hypophosphataemic Rickets (XLH: normal Ca/PTH/25(OH)D, ↓PO₄, ↑ALP, ↑FGF23)', 'Renal Osteodystrophy / Secondary Hyperparathyroidism (CKD: ↑Cr, ↑PO₄, ↓Ca, ↑PTH, ↑ALP)', 'Healing fractures (including NAI!), Osteomyelitis, Bone tumours (Osteosarcoma/Ewing), Hyperthyroidism'] },
      { group: 'Hepatobiliary / Cholestatic (Raised GGT + Conjugated Bilirubin)', items: ['Biliary Atresia (neonate >14d with pale stools, conjugated jaundice, ↑↑GGT + ↑ALP — Kasai <60 days!)', 'Choledochal cyst, Alagille syndrome, Inspissated bile syndrome, TPN-associated cholestasis', 'Drug-induced cholestasis (rifampicin/TB DILI, co-amoxiclav, erythromycin, anticonvulsants)', 'Infiltrative liver disease (disseminated TB, lymphoma, hepatic abscess/granulomas)'] }
    ],
    keyTests: 'GGT (separates liver vs bone), Split Bilirubin & ALT/AST, Calcium, Phosphate, PTH, 25(OH) Vitamin D, Urea & Creatinine, Left wrist/knee X-ray (if rickets/osteopenia suspected). Repeat ALP in 6–12 weeks if BTH suspected.',
    redFlags: 'Conjugated hyperbilirubinaemia + pale stools in infant <60d (Biliary Atresia); hypocalcaemic seizures/tetany in severe rickets; bone pain + cytopenias (malignancy); fractures of differing ages (NAI — Form 22).',
    relatedView: 'library',
    relatedSpec: 'endocrinology',
    ref: 'SA NDoH Paediatric STG (Mar 2026) & Nelson Textbook of Pediatrics 22e'
  },
  {
    id: 'lab-low-alp',
    title: 'Low ALP (Alkaline Phosphatase)',
    category: 'Bone & Hepatobiliary',
    aliases: ['low alp', 'reduced alp', 'decreased alp', 'hypophosphatasia', 'wilson low alp'],
    summary: 'A strikingly **low ALP** is easily overlooked on lab printouts but is a classic fellowship clue for **Wilson disease** (in acute liver failure), **hypophosphatasia**, **severe malnutrition/zinc deficiency**, or **hypothyroidism**.',
    causes: [
      { group: 'Critical / Exam-High-Yield Causes', items: ['Wilson Disease presenting as Acute Liver Failure (ALP : Total Bilirubin ratio <4 + Coombs-negative haemolysis!)', 'Hypophosphatasia (ALPL mutation: ↓ALP, ↑PLP/Vitamin B6, premature loss of deciduous teeth, rickets-like bones, neonatal pyridoxine-responsive seizures)', 'Severe Acute Malnutrition (SAM) & Zinc or Magnesium deficiency (Zn²⁺/Mg²⁺ are cofactors for ALP)', 'Congenital / Acquired Hypothyroidism (↓bone turnover)', 'EDTA blood tube contamination (chelates Mg²⁺/Zn²⁺ — falsely low ALP + falsely ↓Ca²⁺ + ↑↑K⁺!)'] }
    ],
    keyTests: 'Check for EDTA contamination (↑K⁺ + ↓Ca²⁺), Caeruloplasmin/Copper/DAT if liver failure, TSH/fT4, Serum Zinc, Vitamin B6 (PLP) if hypophosphatasia suspected.',
    redFlags: 'Acute liver failure with low ALP and DAT-negative haemolysis = Wilson disease emergency (urgent hepatology/transplant consult).',
    relatedView: 'palf-guide',
    relatedSpec: 'gastroenterology',
    ref: 'SA Paediatric STG Ch. 2 & Nelson 22e'
  },
  {
    id: 'lab-cholestasis-ggt',
    title: 'Raised GGT & Conjugated Hyperbilirubinaemia (Cholestasis)',
    category: 'Bone & Hepatobiliary',
    aliases: ['raised ggt', 'high ggt', 'conjugated bilirubin', 'direct bilirubin', 'cholestasis', 'pale stools', 'acholic stools', 'biliary atresia'],
    summary: 'Conjugated bilirubin **>17–20 µmol/L** (or **>20% of total**) is **ALWAYS pathological** — never breast-milk or physiological jaundice. Any infant jaundiced >14 days (term) or >21 days (preterm) needs an immediate split bilirubin.',
    causes: [
      { group: 'Obstructive / Extrahepatic (High GGT)', items: ['Biliary Atresia (thriving infant, pale acholic stools, dark urine, firm liver, ↑↑GGT — urgent Kasai <60 days!)', 'Choledochal cyst, Gallstones/sludge, Inspissated bile syndrome'] },
      { group: 'Infectious & Metabolic (SA High-Priority)', items: ['Congenital Syphilis, CMV, HIV, Toxoplasmosis, HSV, Neonatal Sepsis / UTI (E. coli)', 'Galactosaemia (E. coli sepsis, hypoglycaemia, cataracts, reducing substances+ — STOP milk!)', 'Tyrosinaemia Type 1 (↑↑AFP, coagulopathy, succinylacetone+), Alpha-1-Antitrypsin deficiency (PiZZ), Hypothyroidism, Cystic Fibrosis'] },
      { group: 'Low / Normal GGT Cholestasis (Exam Trap!)', items: ['PFIC Type 1 (Byler) & Type 2 (BSEP deficiency) — severe pruritus & cholestasis with LOW/NORMAL GGT!', 'Inborn errors of bile acid synthesis'] }
    ],
    keyTests: 'Split bilirubin, GGT, ALT/AST, INR, Albumin, Glucose, Blood/Urine cultures, Maternal/infant RPR & HIV, CMV PCR, TSH/fT4, Fasting (>4h) hepatobiliary ultrasound (triangular cord sign / ghost gallbladder).',
    redFlags: 'Pale clay-coloured stools (inspect nappy yourself!), coagulopathy (give IV Vitamin K immediately!), hypoglycaemia, or sepsis.',
    relatedView: 'palf-guide',
    relatedSpec: 'gastroenterology',
    ref: 'SA NDoH Paediatric STG Sec 2.3.2 (Mar 2026)'
  },
  {
    id: 'lab-raised-ast-alt',
    title: 'Raised AST / ALT (Transaminitis & Acute Hepatitis)',
    category: 'Bone & Hepatobiliary',
    aliases: ['raised alt', 'raised ast', 'high alt', 'high ast', 'transaminitis', 'elevated liver enzymes', 'abnormal lft', 'raised lft', 'hepatitis'],
    summary: 'ALT is relatively liver-specific; **AST is also abundant in skeletal muscle, myocardium, and RBCs** — always check **CK** when AST >> ALT or isolated AST elevation occurs (Duchenne muscular dystrophy / myositis / haemolysis!).',
    causes: [
      { group: 'Marked Elevation (>1,000 U/L)', items: ['Paracetamol toxicity (SA STG 20-hr 2-bag IV NAC!) & Traditional/herbal toxins (Impila / Callilepis laureola in SA!)', 'Ischaemic / Hypoxic hepatitis ("shock liver" post-arrest, cardiogenic/septic shock)', 'Acute viral hepatitis (Hep A, Hep B, HSV in neonates, EBV, CMV, Adenovirus)', 'Autoimmune hepatitis flare, Wilson disease'] },
      { group: 'Mild-to-Moderate Elevation (<500 U/L)', items: ['TB Drug-Induced Liver Injury (DILI — Isoniazid, Rifampicin, Pyrazinamide; check SA STG stop criteria: ALT >5× ULN asymptomatic or >3× ULN + symptoms/jaundice!)', 'ART hepatotoxicity (NVP/EFV), Anticonvulsants (Valproate — exclude POLG mitochondrial!), Co-trimoxazole', 'MASLD (obesity/insulin resistance), Coeliac disease, Chronic viral hepatitis (HBV/HCV), HIV/TB infiltration'] },
      { group: 'Non-Hepatic AST Elevation (Check CK!)', items: ['Duchenne/Becker Muscular Dystrophy (DMD — CK >10,000!), Viral myositis, Rhabdomyolysis, Haemolysis'] }
    ],
    keyTests: 'INR (true synthetic function — defines PALF if INR ≥1.5 + enceph or ≥2.0!), Glucose, Bilirubin, Albumin, Ammonia, Viral hepatitis serology (HAV IgM, HBsAg, HSV PCR if neonate), CK (if AST > ALT), Paracetamol level.',
    redFlags: 'INR ≥1.5 with encephalopathy OR INR ≥2.0 (uncorrected by Vitamin K) = Paediatric Acute Liver Failure (PALF) — urgent PICU/hepatology referral & 2-bag IV NAC.',
    relatedView: 'palf-guide',
    relatedSpec: 'gastroenterology',
    ref: 'SA NDoH Paediatric STG Sec 2.3.9 (Mar 2026)'
  },
  {
    id: 'lab-hyponatraemia',
    title: 'Hyponatraemia (Low Na⁺ < 135 mmol/L)',
    category: 'Electrolytes & Acid-Base',
    aliases: ['hyponatraemia', 'hyponatremia', 'low sodium', 'low na', 'siadh', 'cerebral salt wasting', 'csw'],
    summary: 'Always check **glucose** (pseudohyponatraemia in DKA: Corrected Na⁺ = Measured Na + 0.3 × [Gluc − 5.5]) and **volume status** first. Never raise Na⁺ by more than **8–10 mmol/L per 24h** (ODS risk), except acute **3% NaCl rescue** for seizures.',
    causes: [
      { group: 'Hypovolaemic (Dehydrated — Replace with 0.9% NaCl)', items: ['Gastroenteritis / Diarrhoea / Vomiting (with hypotonic oral/IV fluids)', 'Cerebral Salt Wasting (CSW — classic in SA TBM! Polyuria >3–4 mL/kg/h + Urine Na⁺ >40–100 + hypovolaemia; fluid restriction is FATAL!)', 'Salt-losing Congenital Adrenal Hyperplasia (21-OHase CAH: Day 7–14 neonate, ↓Na⁺ + ↑K⁺ + acidosis + hypoglycaemia)', 'Diuretics, Renal salt wasting, Burns, Cystic Fibrosis'] },
      { group: 'Euvolaemic (Fluid Restrict to 60–75% Maintenance)', items: ['SIADH (CNS infections/TBM, pneumonia/bronchiolitis, post-op pain/nausea, vincristine): Urine Osm >100, Urine Na⁺ >30–40, low uric acid', 'Iatrogenic hypotonic IV fluids (0.18% NaCl / 5% Dextrose), Water intoxication (over-diluted formula!)'] },
      { group: 'Hypervolaemic (Oedematous — Fluid/Salt Restrict + Treat Cause)', items: ['Nephrotic syndrome, Congestive heart failure, Cirrhosis/Liver failure, AKI/CKD'] }
    ],
    keyTests: 'Serum Osmolality, Urine Osmolality & Urine Na⁺, Glucose, U&E (check K⁺ for CAH!), Volume status & Urine output (mL/kg/h).',
    redFlags: 'Na⁺ <125 mmol/L with seizures or coma → IV **3% NaCl 3–5 mL/kg over 15–30 min** (SA ward mix: 445 mL 0.9% NaCl + 55 mL 20% NaCl).',
    relatedView: 'fluids-dka',
    relatedSpec: 'nephrology',
    ref: 'SA NDoH Paediatric STG Ch. 6 & Ch. 10 (Mar 2026)'
  },
  {
    id: 'lab-hypernatraemia',
    title: 'Hypernatraemia (High Na⁺ > 145–150 mmol/L)',
    category: 'Electrolytes & Acid-Base',
    aliases: ['hypernatraemia', 'hypernatremia', 'high sodium', 'high na', 'raised sodium', 'diabetes insipidus'],
    summary: 'Driven by **free-water loss** or **excess sodium intake**. Rapid correction causes **fatal cerebral oedema and seizures** — cap Na⁺ fall strictly at **≤ 0.5 mmol/L/hr (≤ 10–12 mmol/L per 24h)** over 48–72 hours.',
    causes: [
      { group: 'Water Deficit > Sodium Loss (Most Common)', items: ['Hypernatraemic gastroenteritis / fever / high insensible losses (preterm under radiant warmer)', 'Inadequate breastfeeding in first week of life (neonatal hypernatraemic dehydration — >10–15% weight loss!)', 'Central or Nephrogenic Diabetes Insipidus (polyuria >4 mL/kg/h, dilute urine <300 mOsm/kg despite high serum Na⁺)'] },
      { group: 'Sodium Excess', items: ['Incorrectly mixed formula or home-made salt-sugar solution (excess salt!)', 'Excess IV NaHCO₃ or hypertonic saline administration', 'Salt poisoning (consider NAI if extreme unexplained Na⁺ >160 + normal kidneys!)'] }
    ],
    keyTests: 'Serial Na⁺ q2–4h during correction, Urine Osmolality & Specific Gravity, Urine Output, Glucose, U&E, Calcium.',
    redFlags: 'Na⁺ >160 mmol/L, doughy skin, seizures during rehydration (cerebral oedema from dropping Na⁺ too fast — give 3% NaCl rescue!).',
    relatedView: 'fluids-dka',
    relatedSpec: 'nephrology',
    ref: 'SA NDoH Paediatric STG Ch. 2 & Ch. 6 (Mar 2026)'
  },
  {
    id: 'lab-hyperkalaemia',
    title: 'Hyperkalaemia (High K⁺ > 5.5 mmol/L; Emergency > 6.5)',
    category: 'Electrolytes & Acid-Base',
    aliases: ['hyperkalaemia', 'hyperkalemia', 'high potassium', 'high k', 'raised potassium', 'peaked t waves'],
    summary: 'Always perform an **immediate 12-lead ECG** (peaked T waves → prolonged PR → wide QRS → sine wave → VF/asystole) and confirm true vs **pseudohyperkalaemia** (haemolysed heel-prick/capillary sample) — **NEVER delay treatment if ECG changes exist!**',
    causes: [
      { group: 'Impaired Renal Excretion', items: ['AKI / CKD (STEC-HUS, PSGN, PUV, ATN)', 'Congenital Adrenal Hyperplasia (21-OHase salt-losing crisis) / Adrenal insufficiency', 'Drugs: Spironolactone, ACEi (Enalapril/Captopril), NSAIDs, Co-trimoxazole, Tacrolimus/Cyclosporine', 'Type 4 Renal Tubular Acidosis'] },
      { group: 'Cellular Shift / Tissue Breakdown', items: ['Tumour Lysis Syndrome (ALL, Burkitt lymphoma: ↑K⁺, ↑PO₄, ↑Uric acid, ↓Ca²⁺)', 'Rhabdomyolysis, Crush injury, Severe burns, Massive haemolysis/transfusion', 'Severe metabolic acidosis, Insulin deficiency (DKA at presentation)'] },
      { group: 'Pseudohyperkalaemia', items: ['Haemolysed capillary/heel-prick sample, prolonged tourniquet, EDTA tube contamination, extreme thrombocytosis/leukocytosis'] }
    ],
    keyTests: 'Immediate ECG, Repeat free-flowing venous K⁺ (do not delay if ECG abnormal), U&E/Cr, VBG, Ca²⁺/PO₄/Uric acid/LDH, CK.',
    redFlags: 'K⁺ >6.5 mmol/L or ANY ECG change → **5-Step Rescue**: (1) **10% Calcium Gluconate 0.5 mL/kg IV** over 5–10 min (cardioprotection!), (2) Nebulised Salbutamol, (3) IV Dextrose + Insulin (0.1 U/kg + 2–5 mL/kg 10% Dex), (4) IV NaHCO₃ if acidotic, (5) Furosemide / Kayexalate / Urgent Dialysis.',
    relatedView: 'fluids-dka',
    relatedSpec: 'nephrology',
    ref: 'SA NDoH Paediatric STG Ch. 6 (Mar 2026)'
  },
  {
    id: 'lab-hypokalaemia',
    title: 'Hypokalaemia (Low K⁺ < 3.5 mmol/L; Severe < 2.5)',
    category: 'Electrolytes & Acid-Base',
    aliases: ['hypokalaemia', 'hypokalemia', 'low potassium', 'low k', 'u waves'],
    summary: 'Check **ECG** (flattened T waves, ST depression, U waves, prolonged QT, arrhythmias) and **Serum Magnesium** (hypomagnesaemia makes hypokalaemia refractory!). In DKA, **HOLD insulin if K⁺ < 3.0 mmol/L** until K⁺ is replaced.',
    causes: [
      { group: 'GI & Nutritional Losses (Most Common in SA)', items: ['Acute/persistent gastroenteritis & vomiting', 'Severe Acute Malnutrition (SAM — total body K⁺ depleted even if serum looks normal!)', 'Pyloric stenosis (hypochloraemic hypokalaemic metabolic alkalosis)'] },
      { group: 'Renal Losses', items: ['Loop & thiazide diuretics (Furosemide, Hydrochlorothiazide), Amphotericin B, Aminoglycosides', 'Renal Tubular Acidosis (Type 1 Distal & Type 2 Proximal — hyperchloraemic NAGMA + ↓K⁺)', 'Bartter & Gitelman syndromes (hypokalaemic metabolic alkalosis + normal BP)', 'Hyperaldosteronism / Conn / Liddle / 11β-OHase CAH (hypokalaemic alkalosis + HTN)'] },
      { group: 'Intracellular Shift', items: ['DKA insulin therapy, Refeeding syndrome (SAM!), High-dose Salbutamol (status asthmaticus), Alkalosis'] }
    ],
    keyTests: 'ECG, U&E, Magnesium, Phosphate (refeeding!), VBG (acidosis vs alkalosis), Blood Pressure, Urine K⁺/Cl⁻.',
    redFlags: 'K⁺ <2.5 mmol/L, muscle weakness/ileus, or arrhythmias → Peripheral IV KCl **NEVER >40 mmol/L** and **NEVER >0.5 mmol/kg/hr** (ECG monitor!). NEVER give IV KCl as a bolus!',
    relatedView: 'fluids-dka',
    relatedSpec: 'nephrology',
    ref: 'SA NDoH Paediatric STG Ch. 2, Ch. 6 & Ch. 7 (Mar 2026)'
  },
  {
    id: 'lab-hypocalcaemia',
    title: 'Hypocalcaemia (Low Ionised Ca²⁺ < 1.0 mmol/L / Total < 2.1)',
    category: 'Electrolytes & Acid-Base',
    aliases: ['hypocalcaemia', 'hypocalcemia', 'low calcium', 'low ca', 'tetany', 'chvostek', 'trousseau', 'digeorge'],
    summary: 'Always check **ionised Ca²⁺** (on blood gas) or **albumin-corrected Ca²⁺** (`Measured Ca + 0.02 × [40 − Albumin]`) plus **Magnesium** and **Phosphate**.',
    causes: [
      { group: 'Neonatal Causes', items: ['Early (<72h): Prematurity, Infant of Diabetic Mother (IDM), Perinatal asphyxia/HIE', 'Late (>72h): DiGeorge syndrome (22q11.2 — CATCH-22!), Maternal Vitamin D deficiency, High-phosphate cow’s milk formula, Hypomagnesaemia'] },
      { group: 'Infancy & Childhood', items: ['Vitamin D-deficiency Rickets (↑PTH, ↑↑ALP, ↓PO₄, ↓25(OH)D)', 'Hypoparathyroidism (autoimmune/APS-1, post-thyroidectomy, activating CaSR mutation: ↓PTH, ↑PO₄)', 'Tumour Lysis Syndrome & CKD (↑↑PO₄ binds Ca²⁺ — NEVER give IV Ca²⁺ for asymptomatic TLS hypocalcaemia!)', 'Citrate chelation (massive blood transfusion / exchange transfusion), Acute pancreatitis, Sepsis'] }
    ],
    keyTests: 'Ionised Ca²⁺, Albumin, PO₄, Mg²⁺, PTH, 25(OH)D, ALP, U&E/Cr, ECG (prolonged QTc!).',
    redFlags: 'Seizures, laryngospasm, tetany, or QTc prolongation → **10% Calcium Gluconate 0.5 mL/kg (max 10 mL) diluted 1:1 IV slowly over 10 min with ECG monitoring** (watch for bradycardia & extravasation necrosis!).',
    relatedView: 'specialty-emergencies',
    relatedSpec: 'endocrinology',
    ref: 'SA NDoH Paediatric STG Ch. 7 & Ch. 19 (Mar 2026)'
  },
  {
    id: 'lab-hypercalcaemia',
    title: 'Hypercalcaemia (High Total Ca²⁺ > 2.75 mmol/L)',
    category: 'Electrolytes & Acid-Base',
    aliases: ['hypercalcaemia', 'hypercalcemia', 'high calcium', 'high ca', 'williams syndrome'],
    summary: 'Rare in children compared to adults, so always investigate systematically using **PTH** to divide into PTH-dependent vs PTH-independent causes.',
    causes: [
      { group: 'PTH-Independent (Suppressed PTH)', items: ['Vitamin D intoxication (iatrogenic overdosing) or Granulomatous disease (TB, Sarcoidosis, Subcutaneous fat necrosis of the newborn!)', 'Williams Syndrome (7q11.23 — elfin facies, supravalvular AS, cocktail-party personality, infantile hypercalcaemia)', 'Malignancy (ALL, Lymphoma, Neuroblastoma, Rhabdomyosarcoma — PTHrP or lytic bone lesions)', 'Prolonged immobilisation, Thiazides, Milk-alkali, Idiopathic infantile hypercalcaemia (CYP24A1)'] },
      { group: 'PTH-Dependent (High / Inappropriately Normal PTH)', items: ['Primary hyperparathyroidism (MEN 1/2A), Familial Hypocalciuric Hypercalcaemia (FHH — low urine Ca:Cr ratio!), Neonatal severe hyperparathyroidism'] }
    ],
    keyTests: 'Ionised Ca²⁺, PTH, 25(OH)D, 1,25(OH)₂D, PO₄, ALP, Urine Ca:Cr ratio, CXR/TB screen, FBC/smear, ECG (short QTc!).',
    redFlags: 'Ca²⁺ >3.5 mmol/L, lethargy/coma, pancreatitis, AKI → Aggressive **0.9% NaCl hyperhydration** (avoid furosemide until euvolaemic!), then Calcitonin / Bisphosphonate (Pamidronate/Zoledronate) or Steroids (granulomatous/Vit D).',
    relatedView: 'specialty-emergencies',
    relatedSpec: 'endocrinology',
    ref: 'Nelson Textbook of Pediatrics 22e & SA Paediatric STGs'
  },
  {
    id: 'lab-hypophosphataemia',
    title: 'Hypophosphataemia (Low Phosphate / PO₄)',
    category: 'Electrolytes & Acid-Base',
    aliases: ['hypophosphataemia', 'hypophosphatemia', 'low phosphate', 'low po4', 'refeeding syndrome', 'rickets phosphate'],
    summary: 'The biochemical hallmark of **Refeeding Syndrome** (especially in SA children with **SAM** or Anorexia Nervosa) and **Rickets / Osteopenia of Prematurity**.',
    causes: [
      { group: 'Intracellular Shift (Acute & Life-Threatening)', items: ['Refeeding Syndrome (SAM Days 2–5 after starting feeds, or Anorexia Nervosa: insulin surge crashes PO₄, K⁺, Mg²⁺ → heart failure, arrhythmias, respiratory arrest!)', 'DKA recovery phase (insulin therapy), Respiratory alkalosis'] },
      { group: 'Renal Wasting & Metabolic Bone Disease', items: ['Vitamin D-deficiency Rickets (secondary ↑PTH causes phosphaturia)', 'X-linked Hypophosphataemic Rickets (XLH — ↑FGF23, ↓TmP/GFR, normal Ca/PTH)', 'Fanconi Syndrome / Type 2 Proximal RTA (Cystinosis, Tenofovir [TDF] nephrotoxicity in HIV!)', 'Osteopenia of Prematurity (VLBW <1,500g: PO₄ <1.8 mmol/L + ALP >800)'] }
    ],
    keyTests: 'PO₄, K⁺, Mg²⁺, Ca²⁺, ALP, PTH, 25(OH)D, Urine phosphate & glycosuria/aminoaciduria (Fanconi), TmP/GFR.',
    redFlags: 'PO₄ <0.5 mmol/L in SAM/refeeding → Slow feeds, give oral/IV phosphate + K⁺ + Mg²⁺ + Thiamine, continuous cardiac monitoring.',
    relatedView: 'fluids-dka',
    relatedSpec: 'gastroenterology',
    ref: 'SA NDoH Paediatric STG Ch. 2 (SAM) & Nelson 22e'
  },
  {
    id: 'lab-hagma',
    title: 'High Anion Gap Metabolic Acidosis (HAGMA — AG > 12–16)',
    category: 'Electrolytes & Acid-Base',
    aliases: ['hagma', 'high anion gap', 'metabolic acidosis', 'lactic acidosis', 'mudpiles', 'ketoacidosis'],
    summary: 'Anion Gap = `Na⁺ − (Cl⁻ + HCO₃⁻)` (normal 8–12 mmol/L; add 2.5 for each 10 g/L drop in albumin below 40). Remember **MUDPILES / GOLDMARK** and check **lactate, glucose, ketones, creatinine, and ammonia** immediately.',
    causes: [
      { group: 'Common Paediatric Ward Causes (SA)', items: ['Lactic acidosis: Shock (septic, hypovolaemic, cardiogenic, duct-dependent CHD!), severe anaemia, hypoxia, seizures, liver failure, HIV NRTI toxicity', 'Diabetic Ketoacidosis (DKA: Glucose >11, pH <7.3, HCO₃ <15, ketonaemia)', 'Uraemia / Severe AKI & CKD (STEC-HUS, ATN)', 'Poisonings: Paracetamol (5-oxoproline), Iron, Isoniazid, Salicylates, Methanol/Ethylene glycol (check osmolar gap!)'] },
      { group: 'Neonatal / Metabolic Emergencies', items: ['Organic acidaemias (Propionic, Methylmalonic, Isovaleric — HAGMA + ketonuria + ↑NH₃ + cytopenias!)', 'Mitochondrial disorders (high lactate:pyruvate ratio), GSD Type I'] }
    ],
    keyTests: 'VBG/ABG, Lactate, Glucose, Blood ketones (β-OHB), U&E/Cr, Albumin, Ammonia (if neonate/unexplained), Serum Osmolality (osmolar gap), Toxicology screen.',
    redFlags: 'pH <7.10, rising lactate, Kussmaul breathing, shock, or neonatal ketonuria → Resuscitate ABCs, treat underlying cause (avoid routine NaHCO₃ in DKA or lactic acidosis!).',
    relatedView: 'blood-gas',
    relatedSpec: 'picu',
    ref: 'SA Highveld Blood Gas Guide & SA Paediatric STG (Mar 2026)'
  },
  {
    id: 'lab-nagma',
    title: 'Normal Anion Gap Metabolic Acidosis (NAGMA / Hyperchloraemic)',
    category: 'Electrolytes & Acid-Base',
    aliases: ['nagma', 'normal anion gap', 'hyperchloraemic acidosis', 'rta', 'renal tubular acidosis'],
    summary: 'Driven by **bicarbonate loss** (gut or kidney) or **excess chloride load** (0.9% NaCl). Check **K⁺**, **Urine pH**, and **Urine Anion Gap** (`UNa + UK − UCl`: negative = GI loss; positive = RTA!).',
    causes: [
      { group: 'GI & Iatrogenic Causes (Most Common)', items: ['Acute or chronic diarrhoea (massive stool HCO₃⁻ loss — negative Urine AG)', 'Iatrogenic hyperchloraemic acidosis from large-volume 0.9% NaCl (classic in DKA at Hour 12–18 once ketones clear!)', 'Small bowel/pancreatic fistula, ureterosigmoidostomy'] },
      { group: 'Renal Tubular Acidosis (Positive Urine AG)', items: ['Type 1 Distal RTA: ↓K⁺, Urine pH ALWAYS >5.5 despite acidosis, nephrocalcinosis/stones, FTT', 'Type 2 Proximal RTA (Fanconi): ↓K⁺, glycosuria (normal BG), phosphaturia (rickets), aminoaciduria (Cystinosis, TDF, Wilson)', 'Type 4 RTA: ↑K⁺ (hypoaldosteronism / obstructive uropathy PUV / CAH)'] }
    ],
    keyTests: 'U&E + Cl⁻ + HCO₃⁻, Urine pH (fresh), Urine electrolytes (Urine AG), Urine dipstick/glucose/phosphate, Renal ultrasound (nephrocalcinosis).',
    redFlags: 'In DKA, do NOT keep running high-dose IV insulin solely for hyperchloraemic NAGMA once β-OHB <1.0 and AG is normal!',
    relatedView: 'blood-gas',
    relatedSpec: 'nephrology',
    ref: 'SA Paediatric STG Ch. 6 & Ch. 7 (Mar 2026)'
  },
  {
    id: 'lab-metabolic-alkalosis',
    title: 'Metabolic Alkalosis (High pH > 7.45 & High HCO₃⁻ > 26)',
    category: 'Electrolytes & Acid-Base',
    aliases: ['metabolic alkalosis', 'high bicarb', 'high hco3', 'pyloric stenosis', 'bartter', 'gitelman'],
    summary: 'In paediatrics, think **Hypertrophic Pyloric Stenosis** in any vomiting 3–8 week infant, **diuretics**, **Cystic Fibrosis**, or **Bartter/Gitelman** (check **Urine Cl⁻** and **Blood Pressure**!).',
    causes: [
      { group: 'Chloride-Responsive (Urine Cl⁻ < 20 mmol/L — Fix with 0.9% NaCl + KCl)', items: ['Hypertrophic Pyloric Stenosis (3–8 wk infant: projectile non-bilious vomiting, hypochloraemic hypokalaemic metabolic alkalosis + paradoxical aciduria!)', 'Prolonged vomiting / High-output NG suction', 'Cystic Fibrosis (Pseudo-Bartter syndrome — salt loss in sweat!)', 'Past loop/thiazide diuretic use'] },
      { group: 'Chloride-Resistant (Urine Cl⁻ > 20 mmol/L)', items: ['Normal BP: Bartter syndrome (hypercalciuria/nephrocalcinosis), Gitelman syndrome (hypocalciuria + ↓Mg²⁺), active diuretics', 'High BP: Primary hyperaldosteronism (Conn), Liddle syndrome, 11β-OHase / 17α-OHase CAH, Cushing syndrome'] }
    ],
    keyTests: 'U&E + Cl⁻, VBG, Blood Pressure, Urine Cl⁻ & Ca:Cr ratio, Mg²⁺, Pyloric US (if 3–8 wk vomiting), Sweat Chloride.',
    redFlags: 'Pyloric stenosis is a **MEDICAL emergency first** — NEVER send to theatre until Cl⁻ >95–100 mmol/L and pH <7.45 using 0.9% NaCl + KCl!',
    relatedView: 'blood-gas',
    relatedSpec: 'gastroenterology',
    ref: 'SA Paediatric STG & Nelson 22e'
  },
  {
    id: 'lab-hypoglycaemia',
    title: 'Hypoglycaemia (Low Glucose / HGT < 2.6–2.8 mmol/L)',
    category: 'Electrolytes & Acid-Base',
    aliases: ['hypoglycaemia', 'hypoglycemia', 'low glucose', 'low hgt', 'low sugar', 'critical sample', 'hyperinsulinism'],
    summary: 'Treat immediately (**2 mL/kg 10% Dextrose IV** in SA STG; **5 mL/kg** in SAM), but **ALWAYS draw the Critical Sample BEFORE giving dextrose** if unexplained/recurrent!',
    causes: [
      { group: 'Neonatal Causes (< 2.8 mmol/L symptomatic)', items: ['Depleted stores: Preterm, SGA/IUGR, Hypothermia, Sepsis, Perinatal asphyxia/HIE', 'Hyperinsulinism (NON-ketotic, GIR >10–12 mg/kg/min!): Infant of Diabetic Mother (IDM), Beckwith-Wiedemann syndrome, Congenital Hyperinsulinism'] },
      { group: 'Childhood — Ketotic vs Non-Ketotic', items: ['Ketotic: Accelerated starvation / Idiopathic ketotic hypoglycaemia (toddler 1–5 yr), SAM, Sepsis, Malaria, GH or Cortisol deficiency (hypopituitarism/CAH), GSD Type I/III', 'Non-Ketotic (LOW ketones + LOW FFA = Hyperinsulinism; LOW ketones + HIGH FFA = Fatty Acid Oxidation Defect [MCADD/VLCAD]!)', 'Toxic/Liver: Acute liver failure (PALF), Alcohol/Ethanol, Sulfonylureas, Beta-blockers, Quinine'] }
    ],
    keyTests: 'CRITICAL SAMPLE AT TIME OF HYPOGLYCAEMIA: Lab Glucose, Insulin & C-peptide, β-OHB (ketones) & FFA, Cortisol & GH, Lactate, Ammonia, Acylcarnitine, Urine organic acids.',
    redFlags: 'GIR >10–12 mg/kg/min needed to maintain euglycaemia = Hyperinsulinism (urgent endocrine consult; Diazoxide / Glucagon). Never give Intralipid until FAOD excluded.',
    relatedView: 'specialty-emergencies',
    relatedSpec: 'endocrinology',
    ref: 'SA NDoH Paediatric STG Ch. 7 & Ch. 19 (Mar 2026)'
  },
  {
    id: 'lab-hyperammonaemia',
    title: 'Hyperammonaemia (Raised Ammonia / NH₃)',
    category: 'Metabolic & Liver',
    aliases: ['hyperammonaemia', 'hyperammonemia', 'high ammonia', 'raised ammonia', 'nh3', 'urea cycle defect', 'ucd'],
    summary: 'Collect **free-flowing venous/arterial blood on ICE** and rush to lab. In a collapsed term neonate after 24–72h of feeding, **extreme NH₃ (>300–1,000 µmol/L) + respiratory alkalosis = Urea Cycle Defect** until proven otherwise!',
    causes: [
      { group: 'Inborn Errors of Metabolism (Neonate / Infant)', items: ['Urea Cycle Defects (OTC, CPS1, Citrullinaemia, ASS/ASL): ↑↑↑NH₃, respiratory alkalosis, normal glucose/lactate', 'Organic Acidaemias (PA, MMA, IVA): ↑↑NH₃ + SEVERE HAGMA + ketonuria + cytopenias', 'Fatty Acid Oxidation Defects (MCADD/VLCAD): mild–mod ↑NH₃ + hypoketotic hypoglycaemia', 'Transient Hyperammonaemia of the Newborn (THAN — preterm with RDS, onset <24h)'] },
      { group: 'Acquired / Hepatic Causes', items: ['Paediatric Acute Liver Failure (PALF — NH₃ >150–200 µmol/L predicts cerebral oedema & herniation!)', 'Sodium Valproate toxicity (hyperammonaemic encephalopathy even with normal LFTs!)', 'Reye syndrome, Severe sepsis, Portosystemic shunt, Poor sample technique (tourniquet/delayed processing)'] }
    ],
    keyTests: 'Ammonia (on ice), VBG, Lactate, Glucose, Ketones, LFTs & INR, Plasma amino acids, Urine organic acids & orotic acid, Acylcarnitine.',
    redFlags: 'NH₃ >200 µmol/L with encephalopathy → **STOP all protein**, start **10% Dextrose (GIR 8–10 mg/kg/min)**, ammonia scavengers (Sodium benzoate / Sodium phenylbutyrate + L-Arginine), prepare **haemodialysis/CVVH if NH₃ >400–500**.',
    relatedView: 'palf-guide',
    relatedSpec: 'endocrinology',
    ref: 'SA Paediatric STG Ch. 2 & ERN Ch. 16'
  },
  {
    id: 'lab-microcytic-anaemia',
    title: 'Microcytic Anaemia (Low MCV & Low Hb)',
    category: 'Haematology & Coagulation',
    aliases: ['microcytic anaemia', 'microcytic anemia', 'low mcv', 'iron deficiency', 'thalassaemia', 'mentzer index', 'low hb'],
    summary: 'Use the **Mentzer Index (`MCV ÷ RBC`)**: **>13 favours Iron Deficiency Anaemia (IDA)** (high RDW, low ferritin); **<13 favours Thalassaemia trait** (normal RDW, high RBC count). Remember MCV LLN ≈ `70 + age (years)`.',
    causes: [
      { group: 'TAILS Mnemonic', items: ['Iron Deficiency Anaemia (IDA — #1 in SA: excess cow’s milk >500 mL/day, poor weaning diet, hookworm/GI blood loss, coeliac disease, menorrhagia)', 'Thalassaemia (α- or β-thalassaemia trait/major — normal/high ferritin, elevated HbA2 >3.5% in β-trait)', 'Anaemia of Chronic Disease / Inflammation (TB, HIV, JIA, IBD, CKD — normal/high ferritin, low transferrin/TIBC)', 'Lead poisoning (basophilic stippling on smear, constipation, encephalopathy, pica)', 'Sideroblastic anaemia (rare; ring sideroblasts)'] }
    ],
    keyTests: 'FBC + Reticulocytes + Peripheral Smear, Ferritin + CRP (ferritin is an acute-phase reactant!), Iron/TIBC, Stool for occult blood/parasites, Hb electrophoresis (if Mentzer <13 or refractory to iron).',
    redFlags: 'Hb <5–6 g/dL with cardiac failure/shock (in SAM: transfuse 10 mL/kg PRBC slowly over 3–4h + Furosemide ONLY if Hb <4 g/dL or <6 with distress!).',
    relatedView: 'library',
    relatedSpec: 'haematology-oncology',
    ref: 'SA NDoH Paediatric STG Ch. 3 (Mar 2026)'
  },
  {
    id: 'lab-haemolytic-anaemia',
    title: 'Haemolytic Anaemia (↑Reticulocytes, ↑LDH, ↑Unconjugated Bilirubin, ↓Haptoglobin)',
    category: 'Haematology & Coagulation',
    aliases: ['haemolytic anaemia', 'hemolytic anemia', 'haemolysis', 'schistocytes', 'g6pd', 'sickle cell', 'aiha', 'coombs', 'spherocytosis'],
    summary: 'Divide immediately by **Direct Antiglobulin Test (DAT / Coombs)** into **Immune (DAT+)** vs **Non-Immune (DAT−)** and inspect the **peripheral smear** (spherocytes, schistocytes, bite cells, sickle cells).',
    causes: [
      { group: 'DAT-Positive (Immune Haemolysis)', items: ['Isoimmune Haemolytic Disease of the Newborn (Rh / ABO incompatibility — jaundice <24h!)', 'Autoimmune Haemolytic Anaemia (AIHA — warm IgG post-viral/SLE/Evans syndrome; cold IgM post-Mycoplasma/EBV)', 'Transfusion reaction, Drug-induced immune haemolysis'] },
      { group: 'DAT-Negative (Non-Immune)', items: ['Microangiopathic (MAHA — Schistocytes!): **STEC-HUS** (bloody diarrhoea + thrombocytopenia + AKI), TTP, DIC, Malignant HTN', 'Membrane defects: Hereditary Spherocytosis (↑MCHC, osmotic fragility/EMA binding, gallstones, aplastic Parvovirus B19 crisis)', 'Enzyme defects: **G6PD Deficiency** (bite/blister cells, Heinz bodies — triggered by infection, co-trimoxazole, rasburicase, fava beans), Pyruvate kinase deficiency', 'Haemoglobinopathies: Sickle Cell Disease (HbSS), Thalassaemia major', 'Infections & Liver: **Malaria** (P. falciparum!), Wilson disease (DAT− haemolysis + low ALP + ALF!)'] }
    ],
    keyTests: 'FBC + Retics + Peripheral Blood Smear, DAT (Coombs), LDH, Haptoglobin, Split Bilirubin, Malaria RDT/smear, U&E/Cr (HUS!), G6PD level (test post-crisis), Hb electrophoresis.',
    redFlags: 'Schistocytes + thrombocytopenia + AKI = STEC-HUS (AVOID antibiotics & avoid routine platelet transfusions!). Rapid splenic enlargement + shock in HbSS = Splenic Sequestration.',
    relatedView: 'tox-blood',
    relatedSpec: 'haematology-oncology',
    ref: 'SA NDoH Paediatric STG Ch. 3 (Mar 2026)'
  },
  {
    id: 'lab-thrombocytopenia',
    title: 'Thrombocytopenia (Low Platelets < 150 × 10⁹/L)',
    category: 'Haematology & Coagulation',
    aliases: ['thrombocytopenia', 'low platelets', 'low plt', 'petechiae', 'purpura', 'itp'],
    summary: 'Check the **other two cell lines (Hb & WCC)** and **peripheral smear** first! Isolated thrombocytopenia in a well child = **Acute ITP**; bi-/pancytopenia, bone pain, or hepatosplenomegaly = **exclude Leukaemia (ALL)!**',
    causes: [
      { group: 'Increased Destruction (Normal Marrow)', items: ['Immune Thrombocytopenia (ITP — well child post-viral, isolated ↓Plt; watch-and-wait if mild cutaneous!)', 'HIV-associated thrombocytopenia (ALWAYS test HIV in SA!), SLE / Evans syndrome', 'Consumption: **Sepsis / DIC**, **STEC-HUS** (MAHA + AKI), Kasabach-Merritt (giant haemangioma), HIT', 'Neonatal: NAIT (alloimmune — intracranial haemorrhage risk!), Maternal ITP, TORCH/Syphilis/Sepsis, NEC'] },
      { group: 'Decreased Production (Check Smear & Marrow!)', items: ['Malignancy: Acute Leukaemia (ALL/AML), Neuroblastoma marrow infiltration', 'Aplastic anaemia, Fanconi anaemia, Congenital (TAR syndrome, **Wiskott-Aldrich** [small MPV platelets + eczema!])', 'Nutritional (B12/Folate), Drugs (Valproate, Chemotherapy, Co-trimoxazole)'] },
      { group: 'Sequestration / Artefact', items: ['Hypersplenism (portal hypertension / cirrhosis / malaria), EDTA platelet clumping (check smear!)'] }
    ],
    keyTests: 'FBC + Peripheral Blood Smear (blasts, schistocytes, platelet clumping, MPV), HIV ELISA/PCR, PT/aPTT/Fibrinogen/D-dimer (if unwell), U&E/Cr (HUS), LDH/Uric acid.',
    redFlags: 'NEVER give steroids for presumed ITP if blasts, bone pain, hepatosplenomegaly, or lymphadenopathy exist (masks ALL!). Wet purpura / mucosal bleeding / ICH → IVIG + Methylprednisolone + Platelets.',
    relatedView: 'specialty-emergencies',
    relatedSpec: 'haematology-oncology',
    ref: 'SA NDoH Paediatric STG Ch. 3 (Mar 2026)'
  },
  {
    id: 'lab-coagulopathy',
    title: 'Prolonged PT/INR and/or aPTT (Coagulopathy)',
    category: 'Haematology & Coagulation',
    aliases: ['prolonged inr', 'high inr', 'prolonged aptt', 'prolonged pt', 'coagulopathy', 'bleeding disorder', 'haemophilia', 'vitamin k deficiency'],
    summary: 'Use the 4-box coagulation grid: **Isolated ↑aPTT** = intrinsic pathway (Haemophilia A/B, vWD, heparin, lupus anticoagulant → do **50:50 mixing study**); **Isolated ↑PT/INR** = Factor VII / early Vitamin K deficiency / liver; **Both ↑** = DIC, Liver failure, Vitamin K deficiency.',
    causes: [
      { group: 'Isolated Prolonged aPTT (Normal PT & Platelets)', items: ['Haemophilia A (Factor VIII) & Haemophilia B (Factor IX) — X-linked, haemarthrosis/deep bleeds; corrects on 50:50 mix', 'von Willebrand Disease (vWD — mucocutaneous bleeding, epistaxis, menorrhagia)', 'Factor XI/XII deficiency (FXII does NOT bleed!), Heparin contamination, Lupus anticoagulant (does NOT correct on 50:50 mix)'] },
      { group: 'Prolonged PT/INR + aPTT', items: ['Vitamin K Deficiency Bleeding (VKDB — missed IM Vitamin K at birth, cholestasis/biliary atresia, malabsorption)', 'Acute or Chronic Liver Failure (PALF: INR ≥1.5 + enceph or ≥2.0 uncorrected by Vit K!)', 'DIC (Sepsis, meningococcaemia, trauma, HIE, snakebite — ↓Plt, ↓Fibrinogen, ↑↑D-dimer)', 'Warfarin / Rat-poison (superwarfarin) ingestion, Boomslang envenomation (SA!)'] }
    ],
    keyTests: 'FBC/Plt, PT/INR, aPTT, Fibrinogen, D-dimer, 50:50 mixing study (if isolated ↑aPTT), Factor VIII/IX & vWF assays, LFTs.',
    redFlags: 'Give **IV Vitamin K** early in cholestasis/suspected VKDB; avoid prophylactic FFP in non-bleeding PALF (masks INR trend); avoid IM injections & NSAIDs in haemophilia.',
    relatedView: 'tox-blood',
    relatedSpec: 'haematology-oncology',
    ref: 'SA NDoH Paediatric STG Ch. 3 (Mar 2026)'
  },
  {
    id: 'lab-pancytopenia',
    title: 'Pancytopenia (Low Hb + Low WCC + Low Platelets)',
    category: 'Haematology & Coagulation',
    aliases: ['pancytopenia', 'bicytopenia', 'aplastic anaemia', 'leukaemia', 'hlh', 'mas'],
    summary: 'Pancytopenia in a child is **Acute Leukaemia or Bone Marrow Failure** until proven otherwise — check the **reticulocyte count** and **peripheral smear** urgently.',
    causes: [
      { group: 'Marrow Infiltration / Malignancy', items: ['Acute Lymphoblastic Leukaemia (ALL) / AML (bone pain, pallor, HSM, blasts on smear)', 'Lymphoma, Neuroblastoma, Disseminated TB (marrow granulomas in SA!), HLH / Macrophage Activation Syndrome (↑↑ferritin, ↓ESR, ↑triglycerides)'] },
      { group: 'Marrow Failure / Suppression', items: ['Acquired Aplastic Anaemia (post-viral hepatitis, drugs, idiopathic)', 'Inherited: Fanconi Anaemia (café-au-lait, radial ray/thumb anomalies, short stature, DEB chromosome breakage test!), Shwachman-Diamond', 'Severe infections (HIV, Parvovirus B19, CMV, EBV, Sepsis), Megaloblastic anaemia (B12/Folate), Drugs (Chemotherapy, Co-trimoxazole, AZT, Chloramphenicol)'] },
      { group: 'Peripheral Destruction', items: ['Hypersplenism (portal hypertension, chronic malaria, Gaucher), SLE, Severe DIC'] }
    ],
    keyTests: 'FBC + Reticulocytes + Peripheral Smear, HIV ELISA/PCR, B12/Folate, LDH, Uric acid, Ferritin/Fibrinogen/Triglycerides (HLH), CXR (mediastinal mass!), Bone Marrow Aspirate & Trephine.',
    redFlags: 'Fever ≥38.0°C + ANC <0.5 = **Febrile Neutropenia** → IV antipseudomonal β-lactam (Pip-Tazo/Cefepime/Meropenem) **WITHIN 60 MINUTES**! Screen for TLS & mediastinal mass before any sedation.',
    relatedView: 'specialty-emergencies',
    relatedSpec: 'haematology-oncology',
    ref: 'SA NDoH Paediatric STG Ch. 3 (Mar 2026)'
  },
  {
    id: 'lab-lymphopenia-neutropenia',
    title: 'Lymphopenia (< 2.5 × 10⁹/L in Infant) & Neutropenia',
    category: 'Immunology & ID',
    aliases: ['lymphopenia', 'low lymphocytes', 'neutropenia', 'low neutrophils', 'scid', 'febrile neutropenia'],
    summary: 'In any infant <6 months, **Absolute Lymphocyte Count (ALC) < 2.5 × 10⁹/L** is a **SCID red flag** until proven otherwise! Always check **HIV** first in South Africa.',
    causes: [
      { group: 'Lymphopenia', items: ['HIV infection (CD4 depletion — ALWAYS exclude first in SA!)', 'SCID (Severe Combined Immunodeficiency — absent thymus, opportunistic PJP/CMV, disseminated BCG-osis!)', 'DiGeorge (22q11.2), Wiskott-Aldrich, Ataxia-Telangiectasia, SAM, Steroids/Immunosuppressants, Protein-losing enteropathy/chylothorax'] },
      { group: 'Neutropenia (ANC < 1.5; Severe < 0.5)', items: ['Post-viral transient neutropenia (most common benign cause in well toddlers!)', 'Sepsis (especially neonatal GBS/Gram-negative sepsis — ominous!), HIV, TB, Typhoid', 'Drug-induced (Chemotherapy, Co-trimoxazole, Valproate, Carbimazole, Clozapine), Autoimmune neutropenia of infancy', 'Severe Congenital Neutropenia (Kostmann), Cyclic neutropenia, Shwachman-Diamond, Organic acidaemias'] }
    ],
    keyTests: 'FBC + Manual differential + Smear, HIV PCR/ELISA, Lymphocyte subsets (CD3/CD4/CD8/CD19/CD56), Quantitative IgG/IgA/IgM, CXR (thymic shadow).',
    redFlags: 'Suspected SCID → **NO live vaccines (BCG/OPV/RV/MR)**, **ONLY irradiated CMV-negative blood products**, start PJP prophylaxis & urgent immunology consult.',
    relatedView: 'library',
    relatedSpec: 'allergy-immunology',
    ref: 'SA NDoH Paediatric STG & ERN Ch. 14'
  },
  {
    id: 'lab-eosinophilia',
    title: 'Eosinophilia (Absolute Eosinophil Count > 0.5 × 10⁹/L)',
    category: 'Immunology & ID',
    aliases: ['eosinophilia', 'high eosinophils', 'raised eosinophils', 'parasites', 'atopy', 'dress'],
    summary: 'Remember **NAACP / CHINA**: **Atopy** and **Helminth/Parasitic infections** account for >90% of paediatric eosinophilia in South Africa, while marked eosinophilia (>1.5) + rash/fever/hepatitis = **DRESS** or **Visceral Larva Migrans**.',
    causes: [
      { group: 'Common SA Causes', items: ['Atopic disease: Atopic dermatitis/eczema, Asthma, Allergic rhinitis, Eosinophilic oesophagitis', 'Helminth / Parasitic infections: Schistosomiasis (Bilharzia — haematuria/swimming in dams!), Toxocara (Visceral Larva Migrans — extreme eosinophilia + hepatomegaly!), Ascaris, Strongyloides, Hookworm, Cysticercosis'] },
      { group: 'Drugs, Immunodeficiency & Malignancy', items: ['Drug hypersensitivity / DRESS syndrome (anticonvulsants, co-trimoxazole, abacavir/nevirapine, rifampicin)', 'Primary Immunodeficiencies: Hyper-IgE (Job) syndrome, Omenn syndrome (SCID), Wiskott-Aldrich', 'Malignancy (Hodgkin lymphoma, ALL), Vasculitis (EGPA), Adrenal insufficiency'] }
    ],
    keyTests: 'Stool O&P ×3, Urine microscopy/Bilharzia serology, Toxocara serology, Total IgE, LFTs & U&E (if DRESS suspected), CXR.',
    redFlags: 'Fever + facial oedema + widespread rash + eosinophilia + ↑ALT/Cr 2–6 wks after starting drug = **DRESS** (stop culprit drug immediately!).',
    relatedView: 'library',
    relatedSpec: 'allergy-immunology',
    ref: 'SA Paediatric STG & Nelson 22e'
  },
  {
    id: 'lab-ferritin-esr-crp',
    title: 'Extreme Hyperferritinaemia, High CRP / ESR & Falling ESR Trap',
    category: 'Rheumatology & ID',
    aliases: ['high ferritin', 'raised ferritin', 'high crp', 'high esr', 'falling esr', 'mas', 'hlh', 'sjia'],
    summary: 'A **skyrocketing Ferritin (>684–10,000 ng/mL)** paired with a **PARADOXICALLY FALLING ESR** (due to fibrinogen consumption!) is the classic bedside signature of **Macrophage Activation Syndrome (MAS / Secondary HLH)**.',
    causes: [
      { group: 'Hyperferritinaemia & MAS / HLH', items: ['Macrophage Activation Syndrome (complicating sJIA, SLE, Kawasaki, EBV/HIV): unremitting fever, cytopenias, ↑↑ferritin, ↑triglycerides, ↓fibrinogen, ↓ESR, ↑AST/LDH', 'Primary (Familial) HLH, Severe bacterial sepsis / Disseminated TB, Iron overload (repeated transfusions in Thalassaemia/SCD), Acute liver necrosis'] },
      { group: 'Markedly Raised ESR (>100 mm/h) / CRP', items: ['Infections: Disseminated/Pulmonary TB, Osteomyelitis/Septic arthritis, Infective endocarditis, Deep abscess', 'Rheumatological: Acute Rheumatic Fever (ESR ≥30 / CRP ≥30 minor criterion!), Kawasaki disease, sJIA, SLE, Takayasu arteritis', 'Malignancy: Lymphoma, Leukaemia, Neuroblastoma'] }
    ],
    keyTests: 'FBC/smear, Ferritin, Fibrinogen, Triglycerides, ESR, CRP, LDH, LFTs, Blood cultures, HIV/TB workup, Echo (if Kawasaki/IE/ARF).',
    redFlags: 'MAS/HLH is rapidly fatal without urgent **IV pulse Methylprednisolone (30 mg/kg/d × 3d)** + Cyclosporine A / Anakinra and PICU support.',
    relatedView: 'library',
    relatedSpec: 'rheumatology',
    ref: 'SA Paediatric STG & ERN Ch. 23'
  },
  {
    id: 'lab-aki-creatinine',
    title: 'Raised Creatinine & Acute Kidney Injury (KDIGO AKI)',
    category: 'Renal & Urine',
    aliases: ['raised creatinine', 'high creatinine', 'aki', 'acute kidney injury', 'low egfr', 'oliguria', 'anuria', 'renal failure'],
    summary: 'Remember a **6-month-old’s normal Cr is 15–35 µmol/L** — so a Cr of 65 µmol/L is **Stage 2–3 AKI**, not "normal"! Calculate bedside Schwartz eGFR (`36.5 × Height[cm] / Cr[µmol/L]`) and check **AEIOU dialysis indications**.',
    causes: [
      { group: 'Pre-Renal (Most Common — Reversible if Caught Early)', items: ['Gastroenteritis / Dehydration, Septic or hypovolaemic shock, Burns, Nephrotic syndrome hypovolaemia, Heart failure, NSAIDs/ACEi'] },
      { group: 'Intrinsic Renal', items: ['STEC-HUS (MAHA + thrombocytopenia + AKI post bloody diarrhoea — #1 intrinsic AKI in toddlers!)', 'Acute Tubular Necrosis (ATN — prolonged shock, nephrotoxins: Aminoglycosides, Vancomycin, Amphotericin B, Contrast, Herbal toxins/Impila in SA!)', 'Glomerulonephritis: Post-Streptococcal GN (PSGN — low C3, cola urine, HTN!), SLE nephritis, RPGN, IgA Vasculitis', 'Tumour Lysis Syndrome (urate/CaPO₄ crystals), Acute Interstitial Nephritis'] },
      { group: 'Post-Renal (Obstruction — Always Do Renal/Bladder US!)', items: ['Posterior Urethral Valves (PUV in boys!), Bilateral PUJ obstruction, Neurogenic bladder, Stones, Tumour compression'] }
    ],
    keyTests: 'U&E/Cr, VBG, Ca²⁺/PO₄/Uric acid, FBC + Smear (schistocytes!), Urine dipstick + microscopy (RBC casts), C3/C4 & ASOT, Urgent Renal & Bladder Ultrasound.',
    redFlags: '**AEIOU Dialysis**: Refractory **A**cidosis (pH <7.15), **E**lectrolytes (K⁺ >6.5 / ECG changes), **I**ntoxication, Fluid **O**verload (pulmonary oedema/HTN), **U**raemia (encephalopathy/pericarditis). Adjust renally cleared drugs immediately!',
    relatedView: 'growth-bp',
    relatedSpec: 'nephrology',
    ref: 'SA NDoH Paediatric STG Ch. 6 (Mar 2026) & KDIGO'
  },
  {
    id: 'lab-haematuria',
    title: 'Haematuria (Cola-Coloured / Macroscopic or Microscopic)',
    category: 'Renal & Urine',
    aliases: ['haematuria', 'hematuria', 'blood in urine', 'cola urine', 'red urine', 'psgn', 'bilharzia'],
    summary: 'Distinguish **Glomerular** (tea/cola-coloured, painless, dysmorphic RBCs, RBC casts, proteinuria, oedema/HTN) from **Non-Glomerular** (bright red, clots, dysuria, normal RBCs). Always confirm true RBCs on microscopy (rule out myoglobin/haemoglobin/rifampicin/beetroot!).',
    causes: [
      { group: 'Glomerular Causes', items: ['Post-Streptococcal Glomerulonephritis (PSGN — 1–3 wks post-pharyngitis/impetigo, LOW C3 normalising in 6–8 wks, HTN, oedema)', 'IgA Nephropathy (synpharyngitic — 1–2 days after URTI, normal C3) & IgA Vasculitis / HSP', 'Alport Syndrome (X-linked: sensorineural deafness + lenticonus + family history of CKD)', 'SLE Nephritis (low C3 & C4), MPGN, Thin Basement Membrane Disease (benign familial)'] },
      { group: 'Non-Glomerular (SA High-Yield)', items: ['Schistosomiasis (S. haematobium / Bilharzia — terminal painless haematuria in SA!)', 'UTI (bacterial/adenovirus haemorrhagic cystitis), Hypercalciuria / Renal stones', 'Wilms Tumour (flank mass + haematuria), Trauma, Coagulopathy, Renal Vein Thrombosis (neonate!), Nutcracker syndrome'] }
    ],
    keyTests: 'Blood Pressure!, Urine dipstick + microscopy (RBC casts, Schistosoma ova!), Urine Ca:Cr & Protein:Cr, U&E/Cr, C3/C4, ASOT/Anti-DNase B, Renal/Bladder Ultrasound.',
    redFlags: 'Hypertensive emergency (PRES/seizures), acute pulmonary oedema, oliguria/AKI, or persistent low C3 >8 weeks (biopsy!).',
    relatedView: 'growth-bp',
    relatedSpec: 'nephrology',
    ref: 'SA NDoH Paediatric STG Ch. 6 (Mar 2026)'
  },
  {
    id: 'lab-proteinuria',
    title: 'Proteinuria & Nephrotic Syndrome',
    category: 'Renal & Urine',
    aliases: ['proteinuria', 'nephrotic syndrome', 'oedema', 'edema', 'hypoalbuminaemia', 'albumin', 'upcr'],
    summary: 'Nephrotic syndrome = **Heavy proteinuria** (3+/4+ dipstick or uPCR >200 mg/mmol) + **Hypoalbuminaemia** (<25 g/L) + **Generalised oedema** (+ hyperlipidaemia). First check an **early-morning urine** to exclude benign orthostatic proteinuria in adolescents.',
    causes: [
      { group: 'Primary Nephrotic Syndrome', items: ['Minimal Change Nephrotic Syndrome (MCNS — 85%, age 1–10 yr, normal BP/C3/Cr, steroid-sensitive)', 'FSGS (more common in older children & Black SA children — higher steroid resistance!), Membranoproliferative GN'] },
      { group: 'Secondary Causes (Mandatory SA Screen!)', items: ['HIV-Associated Nephropathy (HIVAN), Hepatitis B (membranous GN), Congenital Syphilis, Malaria (P. malariae)', 'SLE Nephritis, IgA Vasculitis/HSP, Post-infectious GN, Drugs (NSAIDs)'] },
      { group: 'Benign / Transient', items: ['Orthostatic (postural) proteinuria (adolescents: early-morning uPCR <20 mg/mmol!), Fever, Exercise, UTI'] }
    ],
    keyTests: 'Early-morning uPCR, Albumin, U&E/Cr, Cholesterol, C3/C4, HIV, HBsAg, RPR, Urine microscopy, Blood Pressure.',
    redFlags: 'Spontaneous Bacterial Peritonitis (abdominal pain + fever → IV Ceftriaxone!), hypovolaemic shock (abdominal pain/tachycardia — cautious 20% Albumin + Furosemide ONLY if shocked/severe!), Renal vein thrombosis/DVT.',
    relatedView: 'specialty-emergencies',
    relatedSpec: 'nephrology',
    ref: 'SA NDoH Paediatric STG Ch. 6 & KDIGO 2021'
  },
  {
    id: 'lab-prolonged-jaundice',
    title: 'Prolonged Neonatal Jaundice (> 14 Days Term / > 21 Days Preterm)',
    category: 'Neonatology & Liver',
    aliases: ['prolonged jaundice', 'neonatal jaundice', 'yellow baby', 'split bilirubin', 'unconjugated jaundice'],
    summary: 'MANDATORY FIRST STEP: **Split (Total + Conjugated) Bilirubin** and **inspect the stool colour yourself**. Never reassure as breast-milk jaundice without proving bilirubin is unconjugated!',
    causes: [
      { group: 'Unconjugated (Conjugated < 20% and < 20 µmol/L)', items: ['Breast-milk jaundice (well thriving baby, yellow stools, resolves by 6–12 wks — diagnosis of exclusion!)', 'Congenital Hypothyroidism (constipation, umbilical hernia, large fontanelle, hypotonia — NEVER miss in SA!)', 'Haemolysis (G6PD, Hereditary Spherocytosis, Rh/ABO, Cephalhaematoma/SAH resorption)', 'UTI / Occult sepsis, Crigler-Najjar / Gilbert syndrome, Pyloric stenosis'] },
      { group: 'Conjugated (ALWAYS Pathological!)', items: ['Biliary Atresia (pale stools, dark urine, ↑GGT — Kasai <60 days!)', 'Congenital Syphilis / CMV / TORCH / Sepsis, Galactosaemia, Tyrosinaemia, A1AT deficiency, Alagille, PFIC, TPN cholestasis'] }
    ],
    keyTests: 'Split Bilirubin, LFTs + GGT, FBC + Retics + Smear + DAT, TSH & Free T4, Urine MC&S + Reducing substances, Maternal/baby RPR & HIV.',
    redFlags: 'Pale acholic stools, dark urine staining nappy, bleeding (VKDB → give IV Vitamin K!), lethargy/poor feeding, or high conjugated fraction.',
    relatedView: 'neonatal-workbench',
    relatedSpec: 'neonatology',
    ref: 'SA NDoH Paediatric STG Ch. 19 & NICE CG98'
  },
  {
    id: 'clin-hsm',
    title: 'Hepatosplenomegaly (HSM) & Isolated Hepatomegaly / Splenomegaly',
    category: 'Clinical Differentials',
    aliases: ['hepatosplenomegaly', 'hepatomegaly', 'splenomegaly', 'enlarged liver', 'enlarged spleen', 'hsm', 'big liver'],
    summary: 'Organise by **5 mechanisms**: Infection, Malignancy/Haematology, Congestion/Portal HTN, Storage/Metabolic, and Infiltration/Inflammation. Always measure **true liver span** (percuss upper border!) and check for **palmar/nail stigmata, pallor, jaundice, and lymph nodes**.',
    causes: [
      { group: 'Infectious & Inflammatory (SA Core)', items: ['Disseminated TB, HIV, Congenital TORCH/Syphilis (neonates), Viral hepatitis, EBV/CMV', 'Malaria (hyperreactive malarial splenomegaly), Schistosomiasis (periportal fibrosis), Infective endocarditis'] },
      { group: 'Haematology & Oncology', items: ['Acute Leukaemia (ALL/AML), Lymphoma (Burkitt/Hodgkin), Neuroblastoma, Hepatoblastoma', 'Chronic haemolytic anaemias (Sickle cell sequestration, Thalassaemia major, Hereditary spherocytosis), HLH/MAS'] },
      { group: 'Congestive, Portal HTN & Storage', items: ['Congestive Heart Failure (smooth tender hepatomegaly — check JVP, gallop, murmur!)', 'Portal hypertension (EHPVO post-UVC!, Biliary atresia, Cirrhosis), Budd-Chiari', 'Storage: GSD I (massive liver, NO spleen + hypoglycaemia!), Gaucher (massive spleen), Niemann-Pick, MPS, Wilson disease'] }
    ],
    keyTests: 'FBC + Retics + Smear, LFTs + INR + Albumin, HIV & TB screen, Viral/TORCH/Malaria serology, Abdominal Ultrasound + Portal Doppler.',
    redFlags: 'Cytopenias/bone pain (ALL), INR ≥1.5–2.0 (PALF), ascites/haematemesis (varices), or developmental regression (storage disease).',
    relatedView: 'ddx-framework',
    relatedSpec: 'gastroenterology',
    ref: 'Wits Clinical Exam Guide & SA Paediatric STGs'
  },
  {
    id: 'clin-lymphadenopathy',
    title: 'Lymphadenopathy (Cervical / Generalised / Supraclavicular)',
    category: 'Clinical Differentials',
    aliases: ['lymphadenopathy', 'swollen glands', 'lymph nodes', 'supraclavicular', 'scrofula', 'tb adenitis'],
    summary: '**Supraclavicular or epitrochlear nodes are ALWAYS pathological** (malignancy/TB until proven otherwise). In South Africa, persistent firm/matted cervical nodes >2 cm for >2–4 weeks require **TB FNAB + HIV test** (or **excisional biopsy** if lymphoma suspected!).',
    causes: [
      { group: 'Infectious (Most Common in SA)', items: ['Reactive viral URTI / EBV / CMV (soft, mobile, <1.5–2 cm)', 'Mycobacterium tuberculosis (TB lymphadenitis / scrofula — matted, non-tender, sinus tract; also BCG adenitis in R axilla!)', 'HIV (persistent generalised lymphadenopathy — PGL), Bacterial adenitis (S. aureus/GAS — tender, warm, fluctuant), Bartonella (cat scratch), Syphilis, Toxoplasmosis'] },
      { group: 'Malignancy & Inflammatory', items: ['Lymphoma (Hodgkin / Burkitt / NHL — rubbery, non-tender, B-symptoms, mediastinal mass on CXR!), Leukaemia (ALL/AML), Metastatic Neuroblastoma/Rhabdomyosarcoma', 'Kawasaki Disease (unilateral cervical ≥1.5 cm + fever ≥5d), sJIA, SLE, Rosai-Dorfman, Kikuchi, Drug (Phenytoin)'] }
    ],
    keyTests: 'FBC + Smear, LDH & Uric acid, HIV ELISA/PCR, CXR (hilar nodes / mediastinal mass!), TB FNAB (Xpert Ultra + culture + cytology) or Excisional biopsy (for lymphoma!).',
    redFlags: 'Supraclavicular node, hard/fixed/matted >2 cm, B-symptoms (weight loss, night sweats), hepatosplenomegaly, cytopenias, or mediastinal mass (AVOID general anaesthesia/supine!).',
    relatedView: 'library',
    relatedSpec: 'haematology-oncology',
    ref: 'SA NDoH Paediatric STG Ch. 3 & Ch. 10 (Mar 2026)'
  },
  {
    id: 'clin-stridor',
    title: 'Acute & Chronic Stridor (Upper Airway Obstruction)',
    category: 'Clinical Differentials',
    aliases: ['stridor', 'croup', 'epiglottitis', 'laryngomalacia', 'barking cough', 'upper airway'],
    summary: '**Stridor** = high-pitched inspiratory (or biphasic) extrathoracic airway noise. Keep the child **calm on the parent’s lap** — **NEVER examine the throat** if epiglottitis is suspected!',
    causes: [
      { group: 'Acute Stridor', items: ['Viral Croup (Laryngotracheobronchitis — 6m–3y, barking cough, hoarse → **Oral Dexamethasone 0.15–0.6 mg/kg** + Nebulised Adrenaline if stridor at rest; observe ≥4h!)', 'Inhaled Foreign Body (sudden choking in toddler — rigid bronchoscopy)', 'Bacterial Tracheitis (toxic, high fever, poor response to adrenaline, purulent secretions — IV Ceftriaxone + Cloxacillin + airway!)', 'Epiglottitis (drooling, tripod, toxic, muffled voice — secure airway in theatre!), Retropharyngeal abscess, Anaphylaxis (IM Adrenaline!)'] },
      { group: 'Chronic / Congenital Stridor', items: ['Laryngomalacia (#1 in infants: worse supine/crying/feeding, improves prone, resolves by 18–24m)', 'Subglottic stenosis (post-intubation!), Subglottic haemangioma (beard-distribution haemangioma → oral Propranolol!), Vocal cord palsy, Vascular ring, Laryngeal papillomatosis'] }
    ],
    keyTests: 'Clinical diagnosis first (Westley Croup Score, SpO₂); AVOID distress/X-rays in unstable airway! ENT microlaryngobronchoscopy if chronic/atypical.',
    redFlags: 'Stridor at rest with severe indrawing, silent chest/exhaustion, cyanosis, drooling/tripod posture → Call senior Anaesthetics/ENT immediately.',
    relatedView: 'bedside-scores',
    relatedSpec: 'pulmonology',
    ref: 'SA NDoH Paediatric STG Sec 15.5.2 (Mar 2026)'
  },
  {
    id: 'clin-chronic-cough',
    title: 'Chronic Cough (> 4 Weeks) in South African Children',
    category: 'Clinical Differentials',
    aliases: ['chronic cough', 'wet cough', 'bronchiectasis', 'pibo', 'pertussis', 'tb cough'],
    summary: 'First separate **WET/productive** (suppurative: TB, PBB, bronchiectasis, HIV-CLD, CF, PCD) vs **DRY** (asthma, post-viral, habit, UACS). In SA, **CXR (AP + Lateral) + HIV test + TB workup** are mandatory!',
    causes: [
      { group: 'SA High-Priority Infectious', items: ['Pulmonary Tuberculosis (endobronchial compression, hilar nodes, cavitary/miliary TB)', 'HIV-associated Chronic Lung Disease (LIP, obliterative bronchiolitis, bronchiectasis)', 'Protracted Bacterial Bronchitis (PBB — wet cough clearing with 2–4 wks Amoxicillin-Clavulanate), Pertussis'] },
      { group: 'Airway, Structural & Aspiration', items: ['Asthma (nocturnal/exercise dry cough + wheeze + atopy + bronchodilator response)', 'Post-Infectious Bronchiolitis Obliterans (PIBO — post-adenovirus/measles, fixed obstruction, mosaic perfusion on HRCT)', 'Bronchiectasis, Cystic Fibrosis, Primary Ciliary Dyskinesia (situs inversus), Retained Foreign Body, Recurrent aspiration (CP/TOF/GORD)'] }
    ],
    keyTests: 'CXR (AP + Lateral), HIV test, 2× Induced sputum / Gastric aspirate / Stool Xpert Ultra + TB culture, Spirometry (≥5–6 yr), Sweat chloride / HRCT if wet cough persists.',
    redFlags: 'Digital clubbing, failure to thrive, haemoptysis, hypoxia, cor pulmonale (loud P2/RV heave), or unilateral wheeze (foreign body!).',
    relatedView: 'ddx-framework',
    relatedSpec: 'pulmonology',
    ref: 'SA NDoH Paediatric STG Ch. 10 & Ch. 15 (Mar 2026)'
  },
  {
    id: 'clin-short-stature',
    title: 'Short Stature (Height < −2 SD / < 3rd Centile)',
    category: 'Clinical Differentials',
    aliases: ['short stature', 'stunting', 'growth failure', 'turner', 'growth hormone', 'bone age'],
    summary: 'Plot **Height, Weight, Growth Velocity (<4–5 cm/yr = pathological!)**, and **Mid-Parental Height** (`Boys: [M+F+13]/2; Girls: [M+F−13]/2`). **Weight > Height = Endocrine**; **Weight < Height = Systemic/Nutritional**. **ALWAYS karyotype any girl with unexplained short stature (Turner 45,X)!**',
    causes: [
      { group: 'Normal Variants (Normal Growth Velocity ≥ 5 cm/yr)', items: ['Familial Short Stature (bone age = chronological age; tracks within MPH target)', 'Constitutional Delay of Growth & Puberty (CDGP — bone age delayed matching height age; late bloomer, normal final height)'] },
      { group: 'Pathological — Proportionate', items: ['Nutritional/Systemic (Weight < Height): Chronic malnutrition/stunting, HIV, TB, Coeliac disease, IBD, CKD/RTA, CHD, Cystic fibrosis', 'Endocrine (Weight > Height): Hypothyroidism, Growth Hormone Deficiency, Cushing syndrome, Pseudohypoparathyroidism', 'Syndromic/SGA: **Turner syndrome (45,X)**, Noonan, Russell-Silver, Prader-Willi, FASD, Psychosocial deprivation'] },
      { group: 'Pathological — Disproportionate (Check Upper:Lower Segment Ratio)', items: ['Achondroplasia (short limbs, trident hands, frontal bossing), Rickets, Skeletal dysplasias, Spinal irradiation'] }
    ],
    keyTests: 'Plotted RTHB/WHO Z-scores, Bone age (left wrist X-ray), FBC, U&E/HCO₃ (RTA!), TSH/fT4, IGF-1, Coeliac serology, HIV, Karyotype (all girls!).',
    redFlags: 'Crossing downward across 2+ centiles, velocity <4 cm/yr, headache/visual field defect/DI (craniopharyngioma/pituitary tumour!), or dysmorphism.',
    relatedView: 'growth-bp',
    relatedSpec: 'endocrinology',
    ref: 'SA Paediatric STG Ch. 7 & ERN Ch. 8'
  },
  {
    id: 'clin-ftt',
    title: 'Failure to Thrive (FTT) / Growth Faltering & SAM',
    category: 'Clinical Differentials',
    aliases: ['failure to thrive', 'ftt', 'growth faltering', 'poor weight gain', 'malnutrition', 'sam', 'wasting'],
    summary: 'Check **WHZ (< −3 = SAM)**, **MUAC (< 11.5 cm = SAM)**, and **bilateral pitting oedema (SAM)** immediately. In South Africa, **24-hour dietary/social history + HIV + TB screen** are non-negotiable.',
    causes: [
      { group: 'Inadequate Intake (Most Common)', items: ['Food insecurity, poverty, lack of SASSA Child Support Grant, caregiver depression/neglect', 'Over-diluted formula, poor breastfeeding latch, delayed complementary feeds, dysphagia/CP/cleft palate'] },
      { group: 'Malabsorption / Excess Loss', items: ['Persistent diarrhoea, Giardiasis, Coeliac disease, Cow’s milk protein allergy, Cystic fibrosis, Chronic cholestasis, Severe GORD'] },
      { group: 'Increased Demand / Defective Utilisation', items: ['HIV, Tuberculosis, Congenital Heart Disease (sweating/tachypnoea on feeds!), Chronic lung disease (BPD/PIBO)', 'Renal Tubular Acidosis (NAGMA!), CKD, Endocrine (T1DM, hyperthyroidism), Genetic/IEM'] }
    ],
    keyTests: 'WHO Z-scores + MUAC, 24h feeding recall, HIV & TB screen, FBC/Ferritin, U&E/HCO₃ (RTA), LFTs/Albumin, TSH, Urine dipstick & MC&S.',
    redFlags: 'Complicated SAM (oedema +++, failed appetite test, shock, hypoglycaemia, hypothermia, severe anaemia) → Immediate inpatient admission (WHO 10 Steps: F-75, broad-spectrum Abx, NO iron, NO furosemide!).',
    relatedView: 'fluids-dka',
    relatedSpec: 'gastroenterology',
    ref: 'SA NDoH Paediatric STG Ch. 2 (Mar 2026)'
  },
  {
    id: 'clin-floppy-infant',
    title: 'Floppy Infant (Neonatal / Infantile Hypotonia)',
    category: 'Clinical Differentials',
    aliases: ['floppy infant', 'floppy baby', 'hypotonia', 'sma', 'prader willi', 'central hypotonia', 'peripheral hypotonia'],
    summary: 'First separate **Central (80% — hypotonic > weak, antigravity movement preserved, brisk/normal reflexes, dysmorphism/seizures)** from **Peripheral / Neuromuscular (20% — profoundly weak, frog-leg, bell chest, absent reflexes, alert social face!)**.',
    causes: [
      { group: 'Central Hypotonia (Brain / Systemic — Brisk/Normal Reflexes)', items: ['HIE / Perinatal asphyxia, Intracranial haemorrhage, CNS infection/Sepsis, Congenital hypothyroidism', 'Genetic/Syndromic: **Trisomy 21 (Down)**, **Prader-Willi Syndrome** (15q11–13: severe neonatal hypotonia + poor suck → later hyperphagia!), Zellweger, Brain malformations'] },
      { group: 'Peripheral Hypotonia (Motor Unit — Profound Weakness + Areflexia)', items: ['Anterior Horn Cell: **Spinal Muscular Atrophy (SMA Type 1 — SMN1: alert eyes, bell-shaped chest, tongue fasciculations, absent DTRs!)**', 'NMJ: Transient neonatal Myasthenia Gravis (maternal AChR Ab), Infant Botulism (constipation, ptosis, weak cry, honey exposure)', 'Muscle: Congenital Myotonic Dystrophy (maternal handshake myotonia!), Congenital Myopathies, **Pompe Disease** (GSD II — massive cardiomegaly + short PR on ECG!)'] }
    ],
    keyTests: 'CK, TSH/fT4, Glucose/Lactate/Ammonia, Brain MRI, ECG/Echo (Pompe!), SMN1 genetic test (SMA), Methylation MLPA (Prader-Willi), Karyotype/CMA, Maternal exam (myotonia!).',
    redFlags: 'Weak cry, pooling secretions, paradoxical abdominal breathing (diaphragmatic weakness/respiratory failure), or absent gag reflex (aspiration risk!).',
    relatedView: 'library',
    relatedSpec: 'neurology',
    ref: 'Wits Clinical Exam Guide & ERN Ch. 19'
  },
  {
    id: 'clin-acute-limp',
    title: 'The Limping Child (Acute & Chronic Limp)',
    category: 'Clinical Differentials',
    aliases: ['limp', 'limping child', 'septic arthritis', 'transient synovitis', 'scfe', 'perthes', 'hip pain', 'kocher'],
    summary: '**ALWAYS examine the HIP in a child presenting with KNEE pain!** Rule out **Septic Arthritis** (Kocher criteria + CRP) and **SCFE** (strict non-weight-bearing!) immediately.',
    causes: [
      { group: 'Orthopaedic & Oncological Emergencies (Never Miss!)', items: ['Septic Arthritis / Acute Osteomyelitis (Kocher: fever >38.5°C, non-weight-bearing, ESR >40, WCC >12 + CRP >20 → urgent surgical washout + IV Cloxacillin!)', 'Slipped Capital Femoral Epiphysis (SCFE — 10–15 yr obese or endocrine: hip/knee pain, externally rotated leg, frog-leg lateral X-ray → STRICT non-weight-bearing + pinning!)', 'Malignancy: **ALL / Osteosarcoma / Ewing sarcoma** (night pain, bone pain, systemic symptoms, cytopenias!), NAI / Toddler’s fracture'] },
      { group: 'Subacute / Inflammatory / SA-Specific', items: ['Transient Synovitis (3–8 yr, well, afebrile, post-URTI, normal CRP/WCC — NSAIDs + 24–48h safety net)', 'Perthes Disease (4–9 yr boys, insidious limp, restricted abduction/internal rotation)', 'TB Hip / TB Spine (Pott’s disease — chronic monoarthritis/gibbus in SA!), JIA (morning stiffness >30m), ARF (migratory arthritis), Discitis'] }
    ],
    keyTests: 'FBC + Smear, CRP & ESR, Blood culture, Hip Ultrasound (effusion), AP + Frog-leg Lateral Pelvis X-ray, TB workup if chronic.',
    redFlags: 'Fever + refusal to bear weight (Septic arthritis), night bone pain/pallor (ALL), or adolescent hip/knee pain (SCFE — put in wheelchair immediately!).',
    relatedView: 'library',
    relatedSpec: 'surgery',
    ref: 'SA NDoH Paediatric STG & ERN Ch. 21'
  },
  {
    id: 'clin-fuo',
    title: 'Fever of Unknown Origin (FUO / Persistent Fever > 8–14 Days)',
    category: 'Clinical Differentials',
    aliases: ['fuo', 'fever of unknown origin', 'persistent fever', 'prolonged fever', 'kawasaki', 'enteric fever'],
    summary: 'In South Africa, **Extrapulmonary/Disseminated TB**, **HIV/OIs**, **Infective Endocarditis**, **Kawasaki Disease**, **sJIA**, and **Leukaemia/Lymphoma** lead the differential.',
    causes: [
      { group: 'Infections (SA Core)', items: ['Extrapulmonary / Disseminated TB (miliary, abdominal splenic microabscesses, TBM, TB pericarditis)', 'HIV seroconversion / Opportunistic infections, Infective Endocarditis (RHD/CHD!), Deep abscess (liver/psoas), Osteomyelitis', 'Enteric fever (Salmonella Typhi), **Malaria** (always check travel to Limpopo/Mpumalanga/KZN/Mozambique!), Brucellosis, EBV/CMV, Cat-scratch'] },
      { group: 'Rheumatological & Malignancy', items: ['Kawasaki Disease (fever ≥5d + ≥4/5 CRASH criteria — incomplete Kawasaki in infants <6m!)', 'Systemic JIA (quotidian fever + salmon rash + ↑ferritin), Paediatric SLE, PAN', 'Acute Leukaemia (ALL/AML), Lymphoma (Hodgkin/Burkitt), Neuroblastoma, IBD (Crohn’s), Drug fever'] }
    ],
    keyTests: 'FBC + Smear (blasts & malaria!), 3× Blood cultures, Urine MC&S, ESR/CRP/Ferritin, LDH/Uric acid, HIV test, CXR + Abdominal US (splenic microabscesses/nodes) + TB workup, Echocardiogram.',
    redFlags: 'Bone pain/cytopenias/HSM (malignancy), fever ≥5d with mucocutaneous signs (Kawasaki → IVIG <10 days!), new murmur (IE), or quotidian fever + falling ESR (MAS!).',
    relatedView: 'ddx-framework',
    relatedSpec: 'infectious-diseases',
    ref: 'SA NDoH Paediatric STG Ch. 10 & ERN Ch. 15'
  },
  {
    id: 'clin-bilious-vomiting',
    title: 'Bilious (Green) Vomiting in a Neonate or Infant',
    category: 'Clinical Differentials',
    aliases: ['bilious vomiting', 'green vomit', 'malrotation', 'volvulus', 'duodenal atresia', 'intestinal obstruction', 'nec'],
    summary: '**GREEN (bilious) vomiting in any neonate or infant is Malrotation with Midgut Volvulus (gut necrosis in hours!) until proven otherwise** — surgical emergency!',
    causes: [
      { group: 'True Surgical Emergencies', items: ['Malrotation with Midgut Volvulus (US **whirlpool sign**, SMV left of SMA; UGI corkscrew duodenum → ZERO-DELAY Ladd procedure!)', 'Necrotising Enterocolitis (NEC — preterm, distension, bloody stools, pneumatosis intestinalis)', 'Intussusception (5–18m, paroxysmal colic, lethargy, redcurrant jelly stool, US target sign)', 'Incarcerated inguinal hernia (ALWAYS check groins!), Hirschsprung-associated enterocolitis (HAEC)'] },
      { group: 'Congenital Obstructions', items: ['Duodenal Atresia (Day 1–2, **double-bubble** + Trisomy 21 in 30% — check Echo!), Jejunal/Ileal atresia (triple-bubble), Meconium ileus (Cystic Fibrosis!), Annular pancreas'] }
    ],
    keyTests: 'Immediate NBM + large-bore NG tube on free drainage + IV resuscitation + Supine/Decubitus AXR + Urgent Doppler Abdominal US / Upper GI contrast + Immediate Paediatric Surgery consult!',
    redFlags: 'Shock, bloody stools, abdominal tenderness/erythema, or metabolic acidosis/rising lactate = bowel ischaemia/perforation → immediate laparotomy.',
    relatedView: 'neonatal-workbench',
    relatedSpec: 'surgery',
    ref: 'SA Paediatric STG & ERN Ch. 25'
  },
  {
    "id": "clin-cyanosis-neonate",
    "title": "Cyanotic Neonate & Failed Hyperoxia Test (Central Cyanosis)",
    "category": "Cardiology & Neonatology",
    "aliases": [
      "cyanosis",
      "blue baby",
      "cyanotic neonate",
      "cyanotic chd",
      "hyperoxia test",
      "low spo2",
      "desaturation",
      "5 ts",
      "pge1",
      "duct dependent"
    ],
    "summary": "Central cyanosis (tongue/mucosa; SpO₂ <85–90% or >3% pre-/post-ductal gradient) requires immediate separation of **cardiac (duct-dependent CHD)** vs **respiratory/PPHN** vs **methaemoglobinaemia**. If duct-dependent CHD cannot be excluded, **start IV Prostaglandin E1 (PGE1) immediately** (watch for apnoea!).",
    "causes": [
      {
        "group": "Cyanotic CHD — The 5 Ts + Duct-Dependent Lesions",
        "items": [
          "**Transposition of Great Arteries (TGA):** well/tachypnoeic blue baby, 'egg-on-a-string' CXR, fails hyperoxia test — needs PGE1 + urgent balloon atrial septostomy",
          "**Tetralogy of Fallot (TOF) / Pulmonary Atresia:** boot-shaped heart, oligemic lung fields, hypercyanotic 'Tet spells' (knee-chest, O₂, morphine, fluid, beta-blocker)",
          "**Tricuspid Atresia** (left axis deviation on ECG!), **Truncus Arteriosus**, **Total Anomalous Pulmonary Venous Return (TAPVR)** (obstructed TAPVR = severe pulmonary oedema — PGE1 may worsen!)",
          "**HLHS / Critical CoA / Critical AS:** grey/shocked neonate at Day 3–14 when duct closes (absent femoral pulses)"
        ]
      },
      {
        "group": "Pulmonary, PPHN & Haematological",
        "items": [
          "**PPHN (Persistent Pulmonary Hypertension):** MAS, HIE, GBS sepsis, CDH — labile SpO₂ with **>5–10% pre-/post-ductal gradient** (right hand > foot)",
          "**Parenchymal / Airway:** RDS, pneumonia, pneumothorax, CDH, choanal atresia",
          "**Methaemoglobinaemia:** chocolate-brown blood, SpO₂ stuck ~85%, normal PaO₂ on ABG (Rx: Methylene Blue — check G6PD!)"
        ]
      }
    ],
    "keyTests": "Pre- & post-ductal SpO₂ (right hand vs foot), 4-limb BP, CXR, ECG, ABG + Hyperoxia test (100% O₂ for 10 min: PaO₂ <13.3 kPa / 100 mmHg strongly favours cyanotic CHD), urgent Echocardiography.",
    "redFlags": "Shock with absent/weak femoral pulses (duct-dependent systemic circulation), severe refractory hypoxaemia (TGA/obstructed TAPVR), apnoea on PGE1 (prepare intubation).",
    "relatedView": "neonatal-workbench",
    "relatedSpec": "cardiology",
    "ref": "SA Paediatric STG Ch. 4 & APLS 7e"
  },
  {
    "id": "clin-heart-failure",
    "title": "Paediatric Heart Failure & Cardiomegaly",
    "category": "Cardiology",
    "aliases": [
      "heart failure",
      "ccf",
      "chf",
      "cardiomegaly",
      "gallop rhythm",
      "tachycardia hepatomegaly",
      "dilated cardiomyopathy",
      "myocarditis"
    ],
    "summary": "In infants, heart failure presents with **sweating/fatigue during feeds, tachypnoea, tachycardia, hepatomegaly, and poor weight gain** — NOT peripheral oedema or basal crackles alone. Always stratify by **age of onset**.",
    "causes": [
      {
        "group": "Age-Stratified Structural CHD",
        "items": [
          "**Week 1 (Neonate):** Duct-dependent systemic obstruction (HLHS, Critical CoA, Critical AS), large AV malformation (Vein of Galen), severe neonatal asphyxia/myocarditis",
          "**Weeks 4–8 (Infant):** Large Left-to-Right shunts as PVR drops — **VSD, PDA, AVSD** (especially Trisomy 21), Truncus arteriosus",
          "**Months 2–6:** ALCAPA (anomalous left coronary artery — crying/sweating feeds, deep Q waves I/aVL/V5-6!)"
        ]
      },
      {
        "group": "Acquired & High-Output (SA High-Priority)",
        "items": [
          "**Acute Rheumatic Fever / RHD** (mitral/aortic regurgitation — SA classic in school-aged children!)",
          "**Viral Myocarditis / Dilated Cardiomyopathy / HIV Cardiomyopathy** (enterovirus, parvovirus, COVID/MIS-C)",
          "**Arrhythmias:** Incessant SVT / ectopic atrial tachycardia (tachycardia-induced CMP)",
          "**High-output:** Severe anaemia (Hb <4–5 g/dL), thyrotoxicosis, severe sepsis, beriberi (thiamine)"
        ]
      }
    ],
    "keyTests": "CXR (cardiothoracic ratio >0.60 infant / >0.50 child, pulmonary plethora vs oedema), 12-lead ECG, Echocardiography, FBC, U&E, Troponin/BNP, HIV ELISA, ASO/Anti-DNase B if ARF suspected.",
    "redFlags": "Cardiogenic shock (cold extremities, weak pulses, lactate ↑, hepatomegaly) — AVOID large 20 mL/kg fluid boluses (use cautious 5–10 mL/kg + early inotropes/furosemide).",
    "relatedView": "crash-card",
    "relatedSpec": "cardiology",
    "ref": "SA Paediatric STG Ch. 4 (Mar 2026)"
  },
  {
    "id": "clin-hypertension",
    "title": "Paediatric Hypertension & Hypertensive Emergency",
    "category": "Cardiology & Nephrology",
    "aliases": [
      "hypertension",
      "high bp",
      "high blood pressure",
      "hypertensive emergency",
      "hypertensive crisis",
      "encephalopathy bp",
      "coarctation"
    ],
    "summary": "Unlike adults, paediatric hypertension is **secondary until proven otherwise (>80%)**, with **renal parenchymal disease (~70%)** the #1 cause. In hypertensive emergency (encephalopathy/seizures/LVF), lower BP by **no more than 25% of the planned reduction in the first 8 hours** to prevent watershed stroke/blindness.",
    "causes": [
      {
        "group": "Renal & Renovascular (>80% of Secondary HTN)",
        "items": [
          "**Acute Glomerulonephritis (PSGN):** cola urine, periorbital oedema, ↓C3, ↑ASO — classic SA emergency!",
          "**HUS, CKD / Reflux nephropathy / Polycystic kidney disease**",
          "**Renovascular (Renal Artery Stenosis):** fibromuscular dysplasia, **Takayasu arteritis** (important in SA!), NF1, umbilical artery catheter thrombosis in neonates"
        ]
      },
      {
        "group": "Cardiac, Endocrine & Drugs",
        "items": [
          "**Coarctation of the Aorta (CoA):** upper limb BP >20 mmHg higher than lower limb, weak/delayed femorals",
          "**Endocrine:** Phaeochromocytoma/paraganglioma (sweating, palpitations, pallor), Cushing syndrome, CAH (11β-OHase), hyperthyroidism, Conn syndrome",
          "**Drugs/Other:** Steroids, calcineurin inhibitors (tacrolimus/ciclosporin), stimulants, raised ICP (Cushing triad)"
        ]
      }
    ],
    "keyTests": "Manual 4-limb BP with correct cuff (bladder width ≥40% mid-arm circumference), Urine dipstick + microscopy + UPCR, U&E/Cr, Renin/Aldosterone, Renal Doppler US, ECG + Echo (LVH), Fundoscopy.",
    "redFlags": "BP >95th centile + 12 mmHg with seizures, visual loss (PRES), facial palsy, pulmonary oedema, or AKI = Hypertensive Emergency (IV Labetalol / Nicardipine; never sublingual nifedipine!).",
    "relatedView": "specialty-emergencies",
    "relatedSpec": "nephrology",
    "ref": "SA Paediatric STG Ch. 4 & Ch. 6 & AAP BP Guidelines"
  },
  {
    "id": "clin-syncope",
    "title": "Syncope & Presyncope in Children (Benign vs Cardiac Red Flags)",
    "category": "Cardiology",
    "aliases": [
      "syncope",
      "fainting",
      "collapse",
      "blackout",
      "vasovagal",
      "long qt",
      "lqts",
      "hcm",
      "sudden death"
    ],
    "summary": "Most paediatric syncope is benign **vasovagal (neurocardiogenic)**, but every child with syncope MUST get a **12-lead ECG** (calculate QTc!) and targeted red-flag history to catch lethal channelopathies and cardiomyopathies.",
    "causes": [
      {
        "group": "Benign / Autonomic (Most Common)",
        "items": [
          "**Vasovagal / Neurocardiogenic:** prolonged standing, heat, fear/pain, prodrome of dizziness/tunnel vision/nausea, rapid recovery",
          "**Orthostatic hypotension / Dehydration / Anaemia**",
          "**Breath-holding spells** (toddlers 6 mo–5 yr: cyanotic or pallid after crying/minor trauma — check iron deficiency!)"
        ]
      },
      {
        "group": "Cardiac Red Flags (NEVER MISS!)",
        "items": [
          "**Channelopathies:** Long QT Syndrome (QTc >460 ms; syncope during swimming/startle/exercise!), Brugada, CPVT",
          "**Structural / Obstruction:** Hypertrophic Cardiomyopathy (HCM), Critical Aortic Stenosis, Pulmonary Hypertension, Anomalous Coronary Artery",
          "**Arrhythmias:** WPW / SVT, Complete Heart Block, ARVC, Myocarditis"
        ]
      }
    ],
    "keyTests": "12-lead ECG (manually measure QTc = QT / √RR in Lead II/V5; look for delta waves, LVH, Brugada, T-wave inversions), lying & standing BP, HGT, FBC/Ferritin; Echo/Holter/exercise ECG if any red flag.",
    "redFlags": "Syncope DURING exercise (not after), syncope while supine, no prodrome/injury, loud noise/startle trigger, palpitations/chest pain, or family history of sudden unexplained death <40 yr / drowning / SIDS.",
    "relatedView": "ecg-mastery",
    "relatedSpec": "cardiology",
    "ref": "SA Paediatric STG & Paediatric ECG Mastery"
  },
  {
    "id": "clin-murmur",
    "title": "Paediatric Heart Murmurs — Innocent vs Pathological",
    "category": "Cardiology",
    "aliases": [
      "murmur",
      "heart murmur",
      "innocent murmur",
      "stills murmur",
      "vsd murmur",
      "pda murmur",
      "systolic murmur",
      "diastolic murmur"
    ],
    "summary": "Up to 50–70% of healthy children have an **innocent murmur** (the 7 S's: Soft ≤2/6, Short, Systolic, Symptomless, Single S2, Small area, Sensitive to posture). **Any diastolic, pansystolic, grade ≥3/6, thrill, or abnormal S2 murmur is pathological.**",
    "causes": [
      {
        "group": "Innocent Murmurs (Normal Heart)",
        "items": [
          "**Still's Murmur (2–7 yr):** musical/vibratory, LSE, louder supine, softens on standing",
          "**Venous Hum (3–6 yr):** continuous infraclavicular murmur that **disappears when supine or turning head / compressing IJV**",
          "**Peripheral Pulmonary Stenosis (neonate <6 mo):** soft systolic radiating to axillae/back",
          "**Innocent Pulmonary Flow Murmur:** soft ESM at ULSE, normal split S2"
        ]
      },
      {
        "group": "Pathological Murmurs (Classic Signatures)",
        "items": [
          "**Pansystolic:** VSD (LLSE, harsh), Mitral Regurgitation (apex → axilla, RHD!), Tricuspid Regurgitation",
          "**Ejection Systolic:** Aortic Stenosis (URSE → carotids), Pulmonary Stenosis (ULSE), ASD (wide fixed split S2 + flow ESM)",
          "**Continuous:** PDA (machinery murmur under left clavicle, bounding pulses, wide pulse pressure)",
          "**Diastolic (ALWAYS pathological):** Aortic Regurgitation (early diastolic, LLSE), Mitral Stenosis (mid-diastolic rumble, apex)"
        ]
      }
    ],
    "keyTests": "Pre-/post-ductal SpO₂, 4-limb BP & femoral pulses, 12-lead ECG, CXR, Echocardiography for any pathological feature or neonate with persistent murmur.",
    "redFlags": "Diastolic murmur, pansystolic murmur, grade ≥3/6 or palpable thrill, fixed split or single loud S2, weak/absent femorals, cyanosis, or signs of heart failure.",
    "relatedView": "sound-lab",
    "relatedSpec": "cardiology",
    "ref": "SA Paediatric STG Ch. 4 & Nelson Essentials"
  },
  {
    "id": "clin-tachycardia",
    "title": "Paediatric Tachyarrhythmias — SVT vs Sinus Tachycardia vs VT",
    "category": "Cardiology & Emergency",
    "aliases": [
      "svt",
      "supraventricular tachycardia",
      "tachycardia",
      "vt",
      "ventricular tachycardia",
      "adenosine",
      "arrhythmia",
      "fast heart rate"
    ],
    "summary": "Separate **Sinus Tachycardia** (rate <220 infant / <180 child, variable R-R, normal P waves, clear trigger like fever/shock) from **SVT** (narrow QRS, fixed R-R, rate >220 infant / >180 child, absent/abnormal P waves) and **VT** (wide QRS >80–90 ms).",
    "causes": [
      {
        "group": "Narrow-Complex Tachycardia",
        "items": [
          "**Sinus Tachycardia:** fever, hypovolaemia/sepsis, pain, hypoxia, anaemia, salbutamol, thyrotoxicosis (treat underlying cause!)",
          "**SVT (AVRT / WPW / AVNRT):** abrupt onset/offset; stable → vagal (ice-bag to face 15–20s in infants, Valsalva) → **IV Adenosine 0.1 mg/kg rapid push + flush** (then 0.2 → 0.3 mg/kg, max 12 mg)",
          "**Atrial Flutter / Ectopic Atrial Tachycardia:** sawtooth waves, fixed/variable AV block"
        ]
      },
      {
        "group": "Wide-Complex Tachycardia (Treat as VT Until Proven Otherwise!)",
        "items": [
          "**VT (with pulse):** myocarditis, LQTS/Torsades (give **MgSO₄ 50 mg/kg**!), hyperkalaemia (give **Ca Gluconate**!), post-CHD repair, TCA/drug toxicity",
          "**Unstable SVT or VT (shock/ALOC):** Immediate **Synchronised DC Cardioversion 1 J/kg** (then 2 J/kg) — do NOT delay for IV access!"
        ]
      }
    ],
    "keyTests": "12-lead ECG (plus rhythm strip during adenosine!), check post-conversion ECG for **WPW delta wave** or **Long QT**, U&E/K⁺/Ca²⁺/Mg²⁺, Blood gas, Echo.",
    "redFlags": "Shock/poor perfusion/ALOC (immediate synchronised cardioversion 1 J/kg!), wide-complex tachycardia (never give verapamil in infants <1 yr — causes cardiovascular collapse!).",
    "relatedView": "crash-card",
    "relatedSpec": "cardiology",
    "ref": "APLS 7e & SA Paediatric STG Ch. 23"
  },
  {
    "id": "clin-afp",
    "title": "Acute Flaccid Paralysis (AFP — Notifiable in South Africa!)",
    "category": "Neurology",
    "aliases": [
      "afp",
      "acute flaccid paralysis",
      "gbs",
      "guillain barre",
      "weakness",
      "ascending paralysis",
      "transverse myelitis",
      "polio",
      "botulism"
    ],
    "summary": "Every child <15 yr with acute onset (<4 wks) flaccid weakness is a **Category 1 Notifiable Medical Condition (NICD)** requiring **2 stool specimens 24–48 hrs apart within 14 days** (on ice!) to exclude Poliovirus — alongside urgent neuro-airway protection.",
    "causes": [
      {
        "group": "Peripheral Nerve & Neuromuscular Junction",
        "items": [
          "**Guillain-Barré Syndrome (GBS / AIDP):** ascending symmetric weakness, areflexia, albuminocytologic dissociation (↑CSF protein, normal WCC), autonomic instability (Rx: **IVIG 2 g/kg over 2–5 days**)",
          "**Botulism** (infant honey/soil: descending paralysis, ptosis, constipation, poor gag), **Tick paralysis** (search scalp hair!), **Myasthenia gravis**, **OP poisoning**"
        ]
      },
      {
        "group": "Spinal Cord & Anterior Horn (Rule Out Surgical Compression!)",
        "items": [
          "**Spinal Cord Compression (EMERGENCY!):** epidural abscess, TB spine (Pott disease — SA!), neuroblastoma/lymphoma, trauma — sensory level + bladder/bowel dysfunction",
          "**Acute Transverse Myelitis:** sensory level + sphincter involvement (MRI spine + IV Methylprednisolone)",
          "**Anterior Horn:** Poliovirus, Non-polio Enterovirus (EV-D68 / EV-A71 — Acute Flaccid Myelitis)",
          "**Muscle / Metabolic:** Hypokalaemia (K⁺ <2.5!), viral myositis, periodic paralysis"
        ]
      }
    ],
    "keyTests": "2× Stool samples 24–48h apart (NICD Polio surveillance!), Peak Expiratory Flow / Single-breath count / FVC (monitor respiratory failure!), Urgent MRI Spine if sensory level/sphincter/asymmetry, U&E/K⁺/CK, LP (after cord compression excluded).",
    "redFlags": "Bulbar weakness (drooling, weak cough, nasal voice), falling single-breath count/FVC (intubate early!), sensory level or urinary retention (urgent MRI spine for cord compression).",
    "relatedView": "specialty-emergencies",
    "relatedSpec": "neurology",
    "ref": "SA NDoH / NICD AFP Surveillance & SA STG Ch. 13"
  },
  {
    "id": "clin-ataxia",
    "title": "Acute & Chronic Ataxia in Children",
    "category": "Neurology",
    "aliases": [
      "ataxia",
      "unsteady gait",
      "cerebellar",
      "cerebellitis",
      "wobbly",
      "opsoclonus myoclonus",
      "drunk walk"
    ],
    "summary": "Acute ataxia in a previously well toddler is most often **post-infectious acute cerebellar ataxia (varicella/viral)** or **accidental drug ingestion** — but you must always exclude **posterior fossa tumour, GBS/Miller Fisher, and opsoclonus-myoclonus (neuroblastoma)**.",
    "causes": [
      {
        "group": "Acute Ataxia (Hours to Days)",
        "items": [
          "**Acute Post-Infectious Cerebellar Ataxia (APCA):** 1–3 wks post-varicella/viral illness, afebrile, alert, normal MRI/CSF — self-limiting",
          "**Drug / Toxin Ingestion:** anticonvulsants (phenytoin, carbamazepine, valproate), antihistamines, alcohol, benzodiazepines, lead",
          "**Miller Fisher Variant GBS:** ataxia + ophthalmoplegia + areflexia!",
          "**CNS Infection / Vascular:** Meningitis/TBM, viral cerebellitis (swollen cerebellum → herniation risk!), vertebral dissection, basilar migraine"
        ]
      },
      {
        "group": "Subacute / Chronic / Recurrent Ataxia",
        "items": [
          "**Posterior Fossa Tumour:** medulloblastoma, pilocytic astrocytoma, ependymoma (morning vomiting, headache, papilloedema, cranial nerve palsies)",
          "**Opsoclonus-Myoclonus-Ataxia Syndrome (OMAS):** 'dancing eyes, dancing feet' — **screen for occult Neuroblastoma** (urine VMA/HVA + chest/abdo MRI)!",
          "**Genetic / Metabolic:** Friedreich ataxia (areflexia, cardiomyopathy, diabetes), Ataxia-Telangiectasia (↑AFP, telangiectasia, IgA↓), Vitamin E/B12 deficiency, IEM (MSUD, PDH)"
        ]
      }
    ],
    "keyTests": "Neuroimaging (MRI brain preferred; CT if acute raised ICP/herniation concern), Urine tox screen / anticonvulsant levels, HGT/ammonia/lactate, LP (only after imaging rules out mass/cerebellar swelling), Urine VMA/HVA if OMAS.",
    "redFlags": "Altered consciousness, headache/morning vomiting, papilloedema, focal/asymmetric signs, cranial nerve palsies, or areflexia (Miller Fisher GBS).",
    "relatedView": "library",
    "relatedSpec": "neurology",
    "ref": "SA Paediatric STG Ch. 13 & Nelson 22e"
  },
  {
    "id": "clin-headache",
    "title": "Paediatric Headaches & Raised ICP Red Flags",
    "category": "Neurology",
    "aliases": [
      "headache",
      "migraine",
      "raised icp",
      "papilloedema",
      "brain tumour",
      "vp shunt",
      "shunt block"
    ],
    "summary": "Most recurrent childhood headaches are **migraine** or **tension-type**, but any **early-morning headache with vomiting, waking from sleep, occipital location, papilloedema, or progressive worsening** mandates urgent neuroimaging.",
    "causes": [
      {
        "group": "Primary Headaches",
        "items": [
          "**Migraine (with/without aura):** bilateral/frontal in children, throbbing, photophobia/phonophobia, nausea, relieved by sleep, family history",
          "**Tension-type headache:** band-like, worse afternoon/school stress, no vomiting/red flags"
        ]
      },
      {
        "group": "Secondary / Dangerous Causes (Must Exclude!)",
        "items": [
          "**Space-Occupying Lesion (Brain Tumour / Abscess):** progressive, worse lying down/coughing/morning, vomiting, ataxia, visual/CN VI palsy, growth arrest",
          "**CNS Infection:** **TB Meningitis (SA #1 subacute!)**, bacterial/viral meningitis, cerebral malaria, sinusitis with intracranial extension",
          "**Hydrocephalus / VP Shunt Malfunction:** irritability, vomiting, sunsetting eyes, bulging fontanelle, bradycardia",
          "**Idiopathic Intracranial Hypertension (IIH):** obese adolescent female, papilloedema, CN VI palsy, normal MRI, opening pressure >28 cmH₂O",
          "**Hypertensive Encephalopathy / Carbon Monoxide / SAH**"
        ]
      }
    ],
    "keyTests": "BP measurement, full fundoscopy (papilloedema), cranial nerve & cerebellar exam, OFC/growth plot; Urgent CT/MRI brain if any red flag present.",
    "redFlags": "Age <3–5 yr, occipital headache, waking from sleep, morning vomiting, worsening with Valsalva/cough, papilloedema, diplopia/CN VI palsy, ataxia, VP shunt in situ, or immunocompromised/HIV.",
    "relatedView": "library",
    "relatedSpec": "neurology",
    "ref": "SA Paediatric STG Ch. 13 & APLS 7e"
  },
  {
    "id": "clin-coma-aloc",
    "title": "Acute Coma & Decreased Level of Consciousness (ALOC)",
    "category": "Neurology & Emergency",
    "aliases": [
      "coma",
      "aloc",
      "dloc",
      "decreased level of consciousness",
      "unresponsive",
      "encephalopathy",
      "gcs",
      "avpu",
      "unconscious"
    ],
    "summary": "Immediate ABC + **HGT (NEVER EVER miss hypoglycaemia!)** + temperature + pupils + meningism. In South Africa, top reversible/lethal causes are **hypoglycaemia, bacterial/TB meningitis, cerebral malaria, DKA, toxins, and NAI/AHT**.",
    "causes": [
      {
        "group": "Infectious & Inflammatory (SA Priorities)",
        "items": [
          "**Bacterial Meningitis / Septic Shock** (give IV Ceftriaxone stat — do NOT delay for LP/CT!)",
          "**TB Meningitis (TBM):** subacute prodrome, hyponatraemia (SIADH/CSW), CN palsies, hydrocephalus",
          "**Cerebral Malaria** (travel to Mpumalanga/Limpopo/KZN/Mozambique — rapid test + smear + IV Artesunate!)",
          "**Viral Encephalitis (HSV — start IV Aciclovir!), ADEM, Autoimmune Encephalitis**"
        ]
      },
      {
        "group": "Metabolic, Toxic & Structural",
        "items": [
          "**Metabolic:** Hypoglycaemia, **DKA / Cerebral Oedema**, Hyponatraemia/Hypernatraemia, **PALF / Hepatic Encephalopathy**, Hyperammonaemia/IEM, Uraemia",
          "**Toxic:** Organophosphates, alcohol/ethanol, opioids, tricyclics, isoniazid, traditional remedies (Impila), carbon monoxide",
          "**Trauma / Structural:** **Non-Accidental Injury / Abusive Head Trauma (retinal haemorrhages!)**, intracranial haemorrhage, VP shunt block, non-convulsive status epilepticus"
        ]
      }
    ],
    "keyTests": "Bedside HGT stat, Blood gas + Lactate + Na⁺/K⁺/Ca²⁺, FBC/CRP/Blood culture, LFT/INR/Ammonia, Malaria RDT/smear (if any exposure), Urine ketones/tox, Urgent CT Brain (before LP if GCS <13, focal signs, papilloedema, or shock!).",
    "redFlags": "GCS ≤8 (intubate!), Cushing triad (bradycardia + hypertension + irregular breathing = herniation → 3% NaCl 3–5 mL/kg + 30° head-up!), unequal/fixed pupils, purpuric rash.",
    "relatedView": "crash-card",
    "relatedSpec": "neurology",
    "ref": "APLS 7e & SA Paediatric STG Ch. 13 & Ch. 23"
  },
  {
    "id": "clin-microcephaly",
    "title": "Microcephaly (OFC < −2 SD; Severe < −3 SD)",
    "category": "Neurology & Neonatology",
    "aliases": [
      "microcephaly",
      "small head",
      "small ofc",
      "head circumference small",
      "craniosynostosis"
    ],
    "summary": "Always measure **both parents' head circumferences** and plot serial OFC on WHO/Fenton charts to separate **primary (congenital) vs secondary (acquired/postnatal)** microcephaly and **familial** small head.",
    "causes": [
      {
        "group": "Primary / Congenital Microcephaly (Present at Birth)",
        "items": [
          "**Congenital Infections (TORCH):** CMV (#1 infectious — periventricular calcifications + SNHL!), Toxoplasmosis (diffuse calcifications), Rubella, Zika, Syphilis, HIV",
          "**Teratogens:** **Fetal Alcohol Spectrum Disorder (FASD — major SA burden!)**, maternal PKU, valproate/phenytoin, radiation",
          "**Genetic / Chromosomal:** Trisomy 21/18/13, Cornelia de Lange, Cri-du-chat, Seckel, Primary autosomal recessive microcephaly, Brain malformations (holoprosencephaly, lissencephaly)"
        ]
      },
      {
        "group": "Secondary / Acquired Microcephaly (Normal OFC at Birth, Decelerates)",
        "items": [
          "**Perinatal Brain Injury:** HIE, severe IVH/PVL, neonatal meningitis, severe hypoglycaemia",
          "**Metabolic / Neurodegenerative:** **Rett syndrome** (girls: deceleration at 6–18 mo + hand-wringing + regression!), Angelman, untreated HIV encephalopathy, severe SAM",
          "**Craniosynostosis** (premature suture fusion — abnormal head shape + ridging along suture!)"
        ]
      }
    ],
    "keyTests": "Serial OFC + parental OFCs, Maternal/infant HIV & RPR, Urine/saliva CMV PCR (<21d of life!), Cranial US / MRI brain, Ophthalmology (chorioretinitis/cataracts), Audiology, Genetics/karyotype.",
    "redFlags": "Decelerating OFC with developmental regression (Rett / HIV / metabolic), abnormal ridged suture with raised ICP (craniosynostosis), chorioretinitis/petechiae/HSM (congenital CMV/Toxo).",
    "relatedView": "growth-detective",
    "relatedSpec": "neurology",
    "ref": "WHO Growth Standards & Nelson 22e"
  },
  {
    "id": "clin-macrocephaly",
    "title": "Macrocephaly & Hydrocephalus (OFC > +2 SD or Crossing Centiles)",
    "category": "Neurology & Neonatology",
    "aliases": [
      "macrocephaly",
      "large head",
      "big head",
      "hydrocephalus",
      "bulging fontanelle",
      "sunsetting eyes",
      "crossing ofc"
    ],
    "summary": "Distinguish **Benign Familial Macrocephaly** (normal neuro exam, large parental OFC, parallel curve) from **Hydrocephalus** (rapidly crossing centiles, bulging fontanelle, split sutures, sunsetting eyes, dilated scalp veins).",
    "causes": [
      {
        "group": "Hydrocephalus (Increased CSF — Urgent Neurosurgical Eval!)",
        "items": [
          "**Communicating:** **TB Meningitis (SA classic!)**, post-haemorrhagic (preterm IVH!), post-bacterial meningitis, achondroplasia",
          "**Non-Communicating (Obstructive):** Aqueductal stenosis (X-linked), Dandy-Walker malformation, Chiari II (spina bifida), posterior fossa tumour/cyst"
        ]
      },
      {
        "group": "Megalencephaly, Subdural Collections & Skull Thickening",
        "items": [
          "**Subdural Haematoma / Effusion:** **Non-Accidental Injury (NAI / AHT — check retinae & skeletal survey!)**, Glutaric Aciduria Type 1 (macrocephaly + acute dystonia!)",
          "**Benign Familial Macrocephaly / Benign Enlargement of Subarachnoid Space (BESS):** normal development, resolves by 2 yr",
          "**Syndromic / Storage:** Neurofibromatosis Type 1 (NF1), Sotos, Tuberous Sclerosis, Canavan/Alexander, Mucopolysaccharidoses (MPS)",
          "**Bone Thickening:** Rickets (frontal bossing), Thalassaemia/severe haemolytic anaemia, Osteopetrosis"
        ]
      }
    ],
    "keyTests": "Serial OFC plot + parental OFCs, Fontanelle & suture check, Cranial US (if fontanelle open) or MRI/CT Brain, Fundoscopy (papilloedema or retinal haemorrhages).",
    "redFlags": "Crossing ≥2 major centiles rapidly, tense bulging fontanelle, sunsetting eyes, vomiting/lethargy, bradycardia, or retinal haemorrhages (NAI).",
    "relatedView": "growth-detective",
    "relatedSpec": "neurology",
    "ref": "SA Paediatric STG Ch. 13 & Growth Detective"
  },
  {
    "id": "clin-neonatal-seizures",
    "title": "Neonatal Seizures (< 28 Days)",
    "category": "Neonatology & Neurology",
    "aliases": [
      "neonatal seizures",
      "newborn fits",
      "neonate convulsion",
      "subtle seizures",
      "jitteriness",
      "phenobarbitone load"
    ],
    "summary": "Neonatal seizures are often **subtle** (lip-smacking, eye deviation, bicycling, apnoea) — distinguish from **jitteriness** (stimulus-sensitive, stops when limb gently held, no autonomic/eye changes). Check **HGT & Ca²⁺/Na⁺ immediately**; 1st-line drug is **IV Phenobarbitone 20 mg/kg**.",
    "causes": [
      {
        "group": "Timing Gives the Diagnosis!",
        "items": [
          "**< 24 Hours:** **HIE (#1 cause overall!)**, Hypoglycaemia, Intracranial haemorrhage (IVH/subarachnoid), Sepsis/meningitis, Local anaesthetic toxicity, Pyridoxine-dependent epilepsy",
          "**Days 2–4:** **Bacterial Meningitis (GBS, E. coli, Listeria)**, Hypocalcaemia/Hypomagnesaemia (IDM, DiGeorge), Hyponatraemia, Arterial ischaemic stroke (focal clonic in well term neonate!), Drug withdrawal (NAS)",
          "**Day 4–28:** Late-onset sepsis/HSV encephalitis, **Inborn Errors of Metabolism** (UCD/hyperammonaemia, MSUD, NKH, organic acidaemias), Brain malformations, Benign familial neonatal epilepsy"
        ]
      },
      {
        "group": "Immediate SA NICU Management Sequence",
        "items": [
          "1. ABC + **HGT stat** (if <2.6 mmol/L → 2 mL/kg 10% Dextrose IV)",
          "2. Check **Ionised Ca²⁺, Mg²⁺, Na⁺** (correct hypocalcaemia/hyponatraemia immediately)",
          "3. Septic screen + **Empiric IV Ampicillin + Gentamicin/Cefotaxime** (+ Aciclovir if HSV risk)",
          "4. **IV Phenobarbitone 20 mg/kg** over 20 min (repeat 10–20 mg/kg → max 40 mg/kg) → 2nd-line **Levetiracetam / Phenytoin** → refractory: **IV Pyridoxine 100 mg** trial"
        ]
      }
    ],
    "keyTests": "HGT, Blood gas + Ionised Ca²⁺ + Na⁺ + Lactate, Mg²⁺, Septic screen (FBC, CRP, Blood culture, LP when stable), Ammonia, Cranial US, aEEG / cEEG, MRI brain.",
    "redFlags": "Refractory seizures (consider Pyridoxine-dependent epilepsy / IEM / HSV encephalitis), encephalopathy + high ammonia, or focal seizures in well neonate (perinatal stroke).",
    "relatedView": "neonatal-workbench",
    "relatedSpec": "neonatology",
    "ref": "SA Paediatric STG Ch. 19 & CHBAH NICU Protocol"
  },
  {
    "id": "clin-regression",
    "title": "Developmental Regression (Loss of Previously Acquired Milestones)",
    "category": "Neurology & Development",
    "aliases": [
      "regression",
      "losing milestones",
      "neurodegenerative",
      "metabolic regression",
      "rett",
      "sspe",
      "hiv encephalopathy",
      "west syndrome"
    ],
    "summary": "**True loss of previously mastered skills is NEVER normal** and is a paediatric neurology red flag requiring urgent separation of **treatable causes (HIV, TBM, West syndrome/epileptic encephalopathy, Wilson, B12/thyroid)** from **genetic neurodegenerative disorders**.",
    "causes": [
      {
        "group": "Treatable / Acquired Causes (Exclude First!)",
        "items": [
          "**HIV Encephalopathy** (SA priority — microcephaly, spastic diplegia/quadriplegia, loss of milestones — start/optimise ART!)",
          "**Epileptic Encephalopathies:** **Infantile Spasms / West Syndrome** (hypsarrhythmia!), Landau-Kleffner syndrome (language regression + sleep EEG spikes!)",
          "**Infectious / Inflammatory:** Subacute **TB Meningitis**, **SSPE** (years after measles — myoclonus + cognitive decline + periodic EEG!), Autoimmune/NMDA encephalitis",
          "**Metabolic / Nutritional:** **Wilson disease** (older child: school decline, dysarthria, dystonia, Kayser-Fleischer rings), Severe Vitamin B12 deficiency, Hypothyroidism"
        ]
      },
      {
        "group": "Genetic Neurodegenerative (Grey vs White Matter)",
        "items": [
          "**Grey Matter (early seizures, dementia, cherry-red spot):** Tay-Sachs, Batten (NCL), Rett syndrome (girls 6–18 mo: hand-wringing + microcephaly)",
          "**White Matter / Leukodystrophies (early spasticity, optic atrophy, ataxia):** Metachromatic leukodystrophy, Krabbe, X-linked Adrenoleukodystrophy (boys: adrenal insufficiency + school decline!)"
        ]
      }
    ],
    "keyTests": "HIV ELISA/PCR, EEG (awake + sleep — rule out West/LKS/SSPE), MRI Brain, Ophthalmology (cherry-red spot, optic atrophy, Kayser-Fleischer rings), B12/TSH, Lactate/Ammonia/Urine organic acids/VLCFA/Caeruloplasmin.",
    "redFlags": "Rapid regression over weeks, infantile spasms (clusters on waking), vision/hearing loss, hepatosplenomegaly, or new focal/pyramidal signs.",
    "relatedView": "library",
    "relatedSpec": "neurology",
    "ref": "SA Paediatric STG Ch. 13 & Nelson 22e"
  },
  {
    "id": "clin-wheeze",
    "title": "Acute & Recurrent Wheeze in Infants & Children",
    "category": "Respiratory",
    "aliases": [
      "wheeze",
      "wheezing",
      "bronchospasm",
      "asthma",
      "bronchiolitis",
      "viral wheeze",
      "foreign body",
      "happy wheezer"
    ],
    "summary": "Not all that wheezes is asthma! In South Africa, always check for **TB hilar lymph node airway compression**, **inhaled foreign body** (asymmetric/monophonic wheeze), **HIV-related chronic lung disease/BO**, and **heart failure ('cardiac asthma')**.",
    "causes": [
      {
        "group": "Acute Wheeze",
        "items": [
          "**Acute Viral Bronchiolitis (<1–2 yr):** RSV/rhinovirus, coryza → tachypnoea, wheeze + fine crackles, supportive O₂/HFNC/hydration (no routine salbutamol/steroids)",
          "**Acute Asthma / Viral-Induced Wheeze:** PRAM score, inhaled Salbutamol + Ipratropium + Oral Prednisone (2 mg/kg, max 40 mg) → IV MgSO₄ 50 mg/kg if severe",
          "**Inhaled Foreign Body:** sudden choking episode, unilateral decreased air entry or focal monophonic wheeze, hyperinflation on expiratory CXR",
          "**Anaphylaxis** (IM Adrenaline 0.01 mL/kg 1:1,000!) & **Heart Failure**"
        ]
      },
      {
        "group": "Recurrent / Persistent / Atypical Wheeze (SA Red Flags)",
        "items": [
          "**TB Endobronchial / Hilar Lymph Node Compression** (unilateral/persistent wheeze + weight loss/TB contact!)",
          "**Post-Infectious Bronchiolitis Obliterans (PIBO)** (post-adenovirus/measles — mosaic perfusion on HRCT)",
          "**Structural / Congenital:** Tracheobronchomalacia, Vascular ring (double aortic arch), Cystic Fibrosis, BPD, GORD/aspiration, Primary Ciliary Dyskinesia"
        ]
      }
    ],
    "keyTests": "SpO₂ & PRAM score, CXR (if first severe episode, focal signs, fever, or poor response to bronchodilators), TB workup (Mantoux/Xpert), Spirometry (>5–6 yr) or bronchoscopy if FB/compression suspected.",
    "redFlags": "Silent chest, cyanosis, exhaustion/drowsiness, asymmetric/unilateral wheeze (FB or TB node!), failure to thrive, or digital clubbing.",
    "relatedView": "bedside-scores",
    "relatedSpec": "pulmonology",
    "ref": "SA Paediatric STG Ch. 15 & GINA 2025"
  },
  {
    "id": "clin-haemoptysis",
    "title": "Haemoptysis (Coughing Up Blood) in Children",
    "category": "Respiratory",
    "aliases": [
      "haemoptysis",
      "hemoptysis",
      "coughing blood",
      "bloody sputum",
      "pulmonary haemorrhage"
    ],
    "summary": "True haemoptysis is uncommon in young children (who usually swallow sputum); first exclude **epistaxis** and **haematemesis** (GI bleed: acidic, coffee-ground, melena). In South Africa, **PTB and post-TB/HIV bronchiectasis** are leading causes.",
    "causes": [
      {
        "group": "Infectious & Suppurative (SA Most Common)",
        "items": [
          "**Pulmonary Tuberculosis (PTB):** cavitary adolescent TB, endobronchial TB, Rasmussen aneurysm",
          "**Bronchiectasis:** post-TB, HIV-associated chronic lung disease, Cystic Fibrosis, post-adenovirus/measles",
          "**Necrotising Pneumonia / Lung Abscess** (S. aureus, Klebsiella, anaerobes)"
        ]
      },
      {
        "group": "Vascular, Airway & Systemic",
        "items": [
          "**Retained Foreign Body** (granulation tissue erosion)",
          "**Cardiovascular:** **Mitral Stenosis / RHD**, Eisenmenger syndrome, Pulmonary AV malformation, Pulmonary embolism",
          "**Diffuse Alveolar Haemorrhage:** Idiopathic pulmonary haemosiderosis (iron-deficiency anaemia + diffuse infiltrates), Heiner syndrome (cow's milk allergy), SLE / ANCA vasculitis / Goodpasture",
          "**Coagulopathy / Thrombocytopenia**"
        ]
      }
    ],
    "keyTests": "ABC + Crossmatch + FBC/INR/aPTT, CXR, Sputum Xpert Ultra + MC&S + AFB, Echo (if RHD/PAH), CT Angiography / Bronchoscopy for massive haemoptysis (>8 mL/kg/24h).",
    "redFlags": "Massive haemoptysis (airway asphyxiation risk — position bleeding side DOWN, intubate, urgent interventional radiology/cardiothoracic consult!), hypoxia, or shock.",
    "relatedView": "tb-hiv-corner",
    "relatedSpec": "pulmonology",
    "ref": "SA Paediatric STG Ch. 15 & 2024 SA Paediatric TB Guidelines"
  },
  {
    "id": "clin-pleural-effusion",
    "title": "Pleural Effusion & Empyema (Transudate vs Exudate)",
    "category": "Respiratory",
    "aliases": [
      "pleural effusion",
      "empyema",
      "fluid on lung",
      "chylothorax",
      "tb effusion",
      "lights criteria",
      "ada pleural"
    ],
    "summary": "Use **bedside ultrasound** to confirm size and septations before tapping. In South Africa, unilateral exudative effusion is most often **parapneumonic/empyema** (neutrophilic, low pH/glucose) or **TB pleuritis** (lymphocytic, **ADA >40 U/L**) — always exclude **T-ALL/lymphoma**!",
    "causes": [
      {
        "group": "Exudate (Protein >30 g/L or Pleural:Serum Protein >0.5 / LDH >0.6)",
        "items": [
          "**Parapneumonic Effusion / Empyema:** S. pneumoniae, S. aureus, H. influenzae — pus or pH <7.2 / glucose <2.2 / LDH >1,000 = **needs chest drain + IV antibiotics** (+/- fibrinolytics/VATS)",
          "**TB Pleuritis (SA classic in >5 yr!):** straw-coloured, **>80% lymphocytes, ADA >40 U/L**, Xpert Ultra + TB culture",
          "**Malignancy:** **T-ALL / Non-Hodgkin Lymphoma** (check mediastinum & FBC/smear before sedating!)",
          "**Chylothorax:** milky fluid, triglycerides >1.1 mmol/L, >80% lymphocytes (post-cardiac surgery, trauma, congenital)"
        ]
      },
      {
        "group": "Transudate (Usually Bilateral; Protein <25–30 g/L)",
        "items": [
          "**Nephrotic Syndrome**, **Heart Failure (RHD/CHD)**, **Severe Acute Malnutrition (Kwashiorkor)**, **Chronic Liver Disease / Cirrhosis**"
        ]
      }
    ],
    "keyTests": "CXR + Bedside Thoracic Ultrasound (loculations!), Diagnostic tap (Protein, LDH, Glucose, pH, Cell count & diff, Gram stain/MC&S, ADA, Xpert Ultra, Cytology, Triglycerides if milky), paired serum Protein/LDH.",
    "redFlags": "Mediastinal shift/tension physiology (urgent decompression!), anterior mediastinal mass on CXR (NEVER sedate/lay flat — T-ALL!), or septic shock.",
    "relatedView": "tb-hiv-corner",
    "relatedSpec": "pulmonology",
    "ref": "SA Paediatric STG Ch. 15 & BTS Pleural Infection Guidelines"
  },
  {
    "id": "clin-clubbing",
    "title": "Digital Clubbing in Paediatrics",
    "category": "Respiratory & Cardiology",
    "aliases": [
      "clubbing",
      "digital clubbing",
      "drumstick fingers",
      "schamroth",
      "finger clubbing"
    ],
    "summary": "Loss of the **Schamroth diamond window** and fluctuant nail bed is a high-yield long-case sign pointing to **chronic suppurative lung disease (SA: post-TB/HIV bronchiectasis, CF)**, **cyanotic CHD/IE**, or **chronic liver/GI disease**.",
    "causes": [
      {
        "group": "Pulmonary (Most Common in SA)",
        "items": [
          "**Bronchiectasis** (post-TB, HIV-associated chronic lung disease / LIP, post-measles/adenovirus)",
          "**Cystic Fibrosis (CF)**, **Empyema / Lung Abscess**, **Interstitial Lung Disease**, **Primary Ciliary Dyskinesia**"
        ]
      },
      {
        "group": "Cardiac & GI / Hepatobiliary",
        "items": [
          "**Cardiac:** Cyanotic CHD (TOF, TGA, Eisenmenger), **Infective Endocarditis** (clubbing + fever + new murmur + splenomegaly!)",
          "**GI / Liver:** **Cirrhosis / Biliary Atresia** (especially with **Hepatopulmonary Syndrome** — orthodeoxia!), Inflammatory Bowel Disease (Crohn's/UC), Coeliac disease",
          "**Other:** Familial/idiopathic clubbing (diagnosis of exclusion), Graves' thyroid acropachy"
        ]
      }
    ],
    "keyTests": "Resting & upright SpO₂ (check orthodeoxia!), CXR +/- HRCT chest, Sputum MC&S + Xpert, HIV test, Sweat chloride (CF), Echo (if murmur/cyanosis), LFTs.",
    "redFlags": "Clubbing + fever + new murmur = Infective Endocarditis until proven otherwise (3× blood cultures before antibiotics!); clubbing + worsening dyspnoea upright = Hepatopulmonary Syndrome.",
    "relatedView": "library",
    "relatedSpec": "pulmonology",
    "ref": "CMSA FCPaed(SA) Clinical Exam & Nelson 22e"
  },
  {
    "id": "clin-chronic-diarrhoea",
    "title": "Chronic / Persistent Diarrhoea (> 14 Days) & Malabsorption",
    "category": "Gastroenterology",
    "aliases": [
      "chronic diarrhoea",
      "chronic diarrhea",
      "persistent diarrhoea",
      "malabsorption",
      "steatorrhoea",
      "coeliac",
      "toddlers diarrhoea"
    ],
    "summary": "Separate **osmotic** (stops with fasting, stool reducing substances+, acidic pH <5.5) vs **secretory** (continues fasting, high stool Na⁺) vs **steatorrhoea** (pale, bulky, foul, floating) vs **inflammatory** (blood/mucus). In SA, always check **HIV, SAM, TB, and opportunistic parasites**.",
    "causes": [
      {
        "group": "SA High-Priority Infectious & Post-Infectious",
        "items": [
          "**Post-Infectious Enteropathy / Secondary Lactose Intolerance** (post-rotavirus/bacterial AGE)",
          "**Opportunistic / Chronic Infections:** **HIV Enteropathy**, *Giardia lamblia*, *Cryptosporidium* (HIV!), *Isospora*, CMV colitis, Abdominal TB, *C. difficile* (post-antibiotics)"
        ]
      },
      {
        "group": "Malabsorption, Allergy & Inflammatory",
        "items": [
          "**Cow's Milk Protein Allergy (CMPA):** infant with diarrhoea/blood/mucus, eczema, FTT",
          "**Coeliac Disease:** onset after gluten introduction (>6 mo), abdominal distension, wasted buttocks, iron-deficiency anaemia (↑tTG-IgA + total IgA)",
          "**Cystic Fibrosis:** steatorrhoea, FTT, recurrent chest infections, rectal prolapse (↓faecal elastase)",
          "**Inflammatory Bowel Disease (Crohn's / UC):** bloody diarrhoea, weight loss, ↑CRP/ESR/faecal calprotectin, perianal disease",
          "**Benign:** **Toddler's Diarrhoea** (1–4 yr, thriving child, undigested peas/carrots, excess fruit juice — normal growth!)"
        ]
      }
    ],
    "keyTests": "Growth plot (thriving vs FTT!), HIV ELISA/PCR, Stool MC&S + O&P (Cryptosporidium/Giardia) + Reducing substances + Faecal elastase + Calprotectin, FBC/Ferritin/Albumin/Vitamins, tTG-IgA + Total IgA.",
    "redFlags": "Weight loss / SAM (manage under SA SAM protocol + Zinc + Vit A!), nocturnal diarrhoea, blood/mucus, perianal fistula/tags, or hypokalaemic shock.",
    "relatedView": "fluids-dka",
    "relatedSpec": "gastroenterology",
    "ref": "SA Paediatric STG Ch. 2 (Mar 2026)"
  },
  {
    "id": "clin-gi-bleed",
    "title": "Upper & Lower GI Bleeding (Haematemesis / Melaena / Haematochezia)",
    "category": "Gastroenterology",
    "aliases": [
      "gi bleed",
      "ugib",
      "lgib",
      "haematemesis",
      "melaena",
      "melena",
      "blood in stool",
      "rectal bleeding",
      "haematochezia",
      "varices",
      "meckel",
      "intussusception"
    ],
    "summary": "Resuscitate haemodynamics first (2× large-bore IVs, FBC/INR/crossmatch). **Age + presence of pain/shock** narrows the cause fast: swallowed maternal blood/NEC in neonates, intussusception/Meckel in toddlers, varices/ulcers/IBD in older children.",
    "causes": [
      {
        "group": "Upper GI Bleeding (Haematemesis / Melaena — Proximal to Ligament of Treitz)",
        "items": [
          "**Oesophageal Varices (Portal Hypertension):** massive painless bleed + splenomegaly (extrahepatic portal vein thrombosis post-UVC, biliary atresia cirrhosis — IV Octreotide + PPI + urgent banding!)",
          "**Gastritis / Peptic Ulcer Disease:** NSAIDs, *H. pylori*, PICU stress ulcer, burns (Curling)",
          "**Mallory-Weiss Tear** (forceful vomiting), **Oesophagitis**, **Swallowed Maternal Blood** (neonate — Apt test!)"
        ]
      },
      {
        "group": "Lower GI Bleeding (Bright Red Blood / Currant Jelly)",
        "items": [
          "**Neonate:** **NEC** (preterm, distension, pneumatosis!), Malrotation/Volvulus, VKDB (missed Vit K!), Cow's milk colitis, Anal fissure",
          "**Infant / Toddler:** **Intussusception** (intermittent colic, lethargy, 'redcurrant jelly' late!), **Meckel Diverticulum** (painless massive maroon bleed — Tc-99m Meckel scan!), Anal fissure (hard stools), Juvenile polyp",
          "**Child / Adolescent:** Infectious dysentery (*Shigella, Campylobacter, E. coli O157* — watch for HUS!), **HSP**, **IBD (UC/Crohn's)**"
        ]
      }
    ],
    "keyTests": "FBC, INR/aPTT, LFTs, U&E (↑Urea:Cr ratio in UGIB!), Group & Crossmatch, Abdominal US (intussusception target sign!), Stool MC&S, Meckel scan or Endoscopy as indicated.",
    "redFlags": "Shock/tachycardia (Hb lags behind acute blood loss!), bilious vomiting/peritonism (volvulus/NEC/intussusception), splenomegaly/jaundice (varices!), or coagulopathy (give IV Vit K + FFP).",
    "relatedView": "tox-blood",
    "relatedSpec": "gastroenterology",
    "ref": "SA Paediatric STG Ch. 2 & Nelson 22e"
  },
  {
    "id": "clin-constipation",
    "title": "Constipation & Delayed Passage of Meconium (> 48 Hours)",
    "category": "Gastroenterology",
    "aliases": [
      "constipation",
      "delayed meconium",
      "hirschsprung",
      "encopresis",
      "soiling",
      "hard stools",
      "meconium ileus"
    ],
    "summary": "**>95% of childhood constipation is functional** (stool withholding, overflow soiling/encopresis — Rx: PEG 3350 disimpaction + long-term maintenance). **Delayed meconium >48h** or onset <1 mo is **Hirschsprung / CF / Hypothyroidism** until proven otherwise!",
    "causes": [
      {
        "group": "Functional Constipation (>95% of Cases)",
        "items": [
          "Stool-withholding cycle triggered by painful stool, toilet training, cow's milk excess, or school avoidance",
          "Overflow faecal incontinence (soiling/encopresis) often mistaken for diarrhoea!"
        ]
      },
      {
        "group": "Organic Red Flags (MUST EXCLUDE!)",
        "items": [
          "**Hirschsprung Disease:** delayed meconium >48h, abdominal distension, empty rectum + explosive gush of stool/gas on PR, risk of lethal **Hirschsprung-associated enterocolitis** (rectal suction biopsy = absent ganglion cells!)",
          "**Cystic Fibrosis** (meconium ileus in neonate, DIOS in older child)",
          "**Anorectal Malformation** (anteriorly displaced/imperforate anus — ALWAYS inspect perineum!), **Spinal Dysraphism** (sacral dimple/hair tuft/absent anal wink)",
          "**Endocrine / Metabolic:** Hypothyroidism, Hypercalcaemia, Hypokalaemia, Coeliac disease, Lead poisoning"
        ]
      }
    ],
    "keyTests": "Thorough perineal & spine exam (no routine AXR for simple functional constipation!), TSH/fT4, Ca²⁺, tTG-IgA if red flags; Contrast enema + Rectal suction biopsy if Hirschsprung suspected.",
    "redFlags": "Failure to pass meconium within 48 hours of birth, ribbon stools, bilious vomiting, severe distension, fever/foul explosive diarrhoea (Hirschsprung enterocolitis!), FTT, or abnormal spine/lower limb neurology.",
    "relatedView": "library",
    "relatedSpec": "gastroenterology",
    "ref": "SA Paediatric STG Ch. 2 & NICE Constipation Guidelines"
  },
  {
    "id": "clin-ascites",
    "title": "Ascites & Abdominal Distension (SAAG Framework)",
    "category": "Gastroenterology & Nephrology",
    "aliases": [
      "ascites",
      "abdominal distension",
      "swollen abdomen",
      "saag",
      "sbp",
      "spontaneous bacterial peritonitis",
      "tb peritonitis"
    ],
    "summary": "Calculate **SAAG (Serum Albumin − Ascitic Albumin)** to separate **Portal Hypertension (SAAG ≥11 g/L)** from **Non-Portal causes (SAAG <11 g/L)**. Any child with ascites + fever/abdominal pain needs an **urgent diagnostic tap for SBP (PMN ≥250 cells/µL)**.",
    "causes": [
      {
        "group": "High SAAG (≥ 11 g/L — Portal Hypertension)",
        "items": [
          "**Cirrhosis / Chronic Liver Disease** (biliary atresia, autoimmune hepatitis, Wilson, HBV)",
          "**Budd-Chiari Syndrome / Veno-Occlusive Disease**, **Heart Failure / Constrictive Pericarditis** (SA: TB pericarditis!)"
        ]
      },
      {
        "group": "Low SAAG (< 11 g/L — Non-Portal / Peritoneal)",
        "items": [
          "**Nephrotic Syndrome** (very common in paeds — high risk of *S. pneumoniae* SBP!)",
          "**TB Peritonitis** (SA classic: doughy abdomen, lymphocytic ascites, **ADA >39 U/L**, omental caking on US!)",
          "**Kwashiorkor / SAM** & **Protein-Losing Enteropathy**, **Malignancy** (Burkitt lymphoma, neuroblastoma), **Chylous Ascites** (milky, TG >2.2 mmol/L), **Pancreatic / Urinary Ascites**"
        ]
      }
    ],
    "keyTests": "Abdominal US + Doppler, Diagnostic paracentesis (Cell count & PMN, Albumin [paired with serum], Protein, Gram stain/MC&S into blood culture bottles, ADA, Xpert Ultra, Cytology), Urine dipstick/UPCR, LFT/INR.",
    "redFlags": "Fever, tenderness, worsening encephalopathy, or AKI = **Spontaneous Bacterial Peritonitis** (start IV Ceftriaxone/Cefotaxime immediately after tap!).",
    "relatedView": "specialty-emergencies",
    "relatedSpec": "gastroenterology",
    "ref": "SA Paediatric STG Ch. 2 & Ch. 6"
  },
  {
    "id": "clin-acute-abdomen",
    "title": "Acute Abdomen & Severe Abdominal Pain in Children",
    "category": "Gastroenterology & Surgery",
    "aliases": [
      "acute abdomen",
      "abdominal pain",
      "appendicitis",
      "torsion",
      "peritonitis",
      "guarded abdomen"
    ],
    "summary": "Always check **testes/inguinal hernias**, **basal lungs (lower-lobe pneumonia mimics appendicitis!)**, **urine dipstick (UTI/DKA)**, and **pregnancy test in post-menarchal girls**. Early surgical review saves bowel and gonads.",
    "causes": [
      {
        "group": "Surgical Emergencies (Time-Critical!)",
        "items": [
          "**Acute Appendicitis** (periumbilical → RIF pain, anorexia, vomiting, guarding; high perforation rate in <5 yr!)",
          "**Intussusception** (3 mo–3 yr: episodic severe colic drawing legs up, lethargy, late redcurrant jelly stool — US target sign + air enema!)",
          "**Malrotation with Midgut Volvulus** (bilious vomiting — surgical emergency!)",
          "**Incarcerated Inguinal Hernia**, **Testicular Torsion** (6-hr salvage window!), **Ovarian Torsion / Ectopic Pregnancy**, **NEC** (neonate)"
        ]
      },
      {
        "group": "Medical Mimics (DO NOT OPERATE!)",
        "items": [
          "**DKA** (severe abdominal pain + Kussmaul breathing — check HGT & ketones!)",
          "**Lower-Lobe Pneumonia**, **UTI / Pyelonephritis**, **HSP (IgA Vasculitis)** (pain may precede rash; risk of intussusception!)",
          "**Acute Pancreatitis** (epigastric pain → back, ↑lipase >3× ULN), **Sickle Cell Vaso-occlusive Crisis**, **Mesenteric Adenitis / Constipation**"
        ]
      }
    ],
    "keyTests": "Bedside HGT + Urine dipstick (+ β-hCG if adolescent female), FBC/CRP, U&E, Lipase/LFTs, Abdominal Ultrasound (appendix/intussusception/ovaries/testes), CXR if respiratory signs.",
    "redFlags": "Bilious vomiting, involuntary guarding/rigidity, haemodynamic instability, scrotal swelling/tenderness, or severe pain out of proportion to exam.",
    "relatedView": "library",
    "relatedSpec": "gastroenterology",
    "ref": "SA Paediatric STG Ch. 2 & APLS 7e"
  },
  {
    "id": "clin-polyuria-polydipsia",
    "title": "Polyuria (> 4 mL/kg/hr) & Polydipsia",
    "category": "Endocrinology & Nephrology",
    "aliases": [
      "polyuria",
      "polydipsia",
      "drinking lots",
      "peeing lots",
      "diabetes insipidus",
      "avp deficiency",
      "nocturia",
      "enuresis secondary"
    ],
    "summary": "First exclude **Diabetes Mellitus / DKA** (bedside HGT + urine glucose/ketones) and **UTI**. Then measure **paired early-morning serum & urine osmolality + Na⁺** to separate **Diabetes Insipidus (AVP-D / AVP-R)** from **Primary Polydipsia**.",
    "causes": [
      {
        "group": "Osmotic Diuresis",
        "items": [
          "**Type 1 Diabetes Mellitus / DKA** (high HGT, glycosuria, ketonuria, weight loss — #1 must-not-miss!)",
          "**Renal Tubular Disorders:** Fanconi syndrome, CKD/polyuric AKI recovery, post-obstructive diuresis"
        ]
      },
      {
        "group": "Water Diuresis (Urine Osmolality < 300 mOsm/kg)",
        "items": [
          "**Central Diabetes Insipidus (AVP-Deficiency):** craniopharyngioma, Langerhans Cell Histiocytosis (LCH!), TBM/meningitis, post-neurosurgery, septo-optic dysplasia — **responds to Desmopressin (DDAVP)**!",
          "**Nephrogenic DI (AVP-Resistance):** X-linked AVPR2/AQP2 mutation, **hypercalcaemia, hypokalaemia**, lithium, amphotericin B, obstructive uropathy — **no response to DDAVP**",
          "**Primary (Psychogenic) Polydipsia:** low-normal serum Na⁺ & osmolality; concentrates urine on supervised water deprivation test"
        ]
      }
    ],
    "keyTests": "HGT + Urine dipstick (glucose, ketones, specific gravity), Paired early-morning Serum Na⁺/Osmolality + Urine Osmolality, U&E/Ca²⁺/K⁺; Pituitary MRI if Central DI confirmed.",
    "redFlags": "Hypernatraemia + dilute urine (Uosm < Sosm) = Diabetes Insipidus (never restrict water without strict inpatient monitoring!), new secondary enuresis + weight loss (T1DM!), or visual field defect/headache (craniopharyngioma).",
    "relatedView": "fluids-dka",
    "relatedSpec": "endocrinology",
    "ref": "SA Paediatric STG Ch. 7 & Nelson 22e"
  },
  {
    "id": "clin-precocious-puberty",
    "title": "Precocious Puberty (< 8 yr Girls / < 9 yr Boys)",
    "category": "Endocrinology",
    "aliases": [
      "precocious puberty",
      "early puberty",
      "early breasts",
      "early periods",
      "pubic hair early",
      "thelarche",
      "adrenarche"
    ],
    "summary": "Separate **Central (GnRH-dependent, ↑LH/FSH, concordant)** vs **Peripheral (GnRH-independent, suppressed LH/FSH)** vs **Benign Normal Variants (premature thelarche/adrenarche)**. **Precocious puberty in a BOY is pathological (CNS tumour/CAH) until proven otherwise!**",
    "causes": [
      {
        "group": "Central (True / GnRH-Dependent — ↑Basal/Stimulated LH)",
        "items": [
          "**Idiopathic** (~80–90% in girls 6–8 yr; RARE in boys!)",
          "**CNS Pathology (MANDATORY MRI in all boys & girls <6 yr!):** Hypothalamic hamartoma (gelastic seizures!), optic glioma (NF1), hydrocephalus, post-TBM/meningitis, cranial radiation"
        ]
      },
      {
        "group": "Peripheral (GnRH-Independent — Suppressed LH/FSH) & Benign Variants",
        "items": [
          "**Congenital Adrenal Hyperplasia (CAH):** pubic hair, tall/advanced bone age, prepubertal testes (<4 mL) in boys!",
          "**McCune-Albright Syndrome:** café-au-lait macules ('coast of Maine') + fibrous dysplasia + ovarian cysts",
          "**Tumours / Exogenous:** hCG-secreting tumour, adrenal/ovarian/Leydig cell tumour, severe untreated primary hypothyroidism (Van Wyk-Grumbach!), exogenous oestrogen/testosterone",
          "**Benign Variants:** Isolated premature thelarche (<2 yr, normal bone age/growth velocity) or premature adrenarche (body odour/pubic hair, bone age normal/+1 yr)"
        ]
      }
    ],
    "keyTests": "Tanner staging + Testicular volume (orchidometer: ≥4 mL = central in boys!), Growth velocity, Left hand/wrist X-ray (**Bone Age**), LH, FSH, Oestradiol/Testosterone, 17-OHP, TSH/fT4, Pelvic US, Brain MRI (all boys + girls <6 yr or rapid progression).",
    "redFlags": "Any boy <9 yr with precocious puberty, girl <6 yr, rapid progression/bone age >2 SD advanced, headaches/visual changes, or virilisation in a girl (clitoromegaly → CAH/adrenal tumour!).",
    "relatedView": "library",
    "relatedSpec": "endocrinology",
    "ref": "SA Paediatric STG Ch. 7 & Nelson 22e"
  },
  {
    "id": "clin-delayed-puberty",
    "title": "Delayed Puberty (No Breast > 13 yr Girls / Testes < 4 mL > 14 yr Boys)",
    "category": "Endocrinology",
    "aliases": [
      "delayed puberty",
      "no periods",
      "primary amenorrhoea",
      "short delayed puberty",
      "cdgp",
      "turner",
      "klinefelter",
      "kallmann"
    ],
    "summary": "Check **LH & FSH** first to divide **Hypergonadotropic (gonadal failure — Turner/Klinefelter)** from **Hypogonadotropic / Functional (CDGP, chronic illness, pituitary)**. In SA, always exclude **HIV, TB, SAM, IBD, and Turner syndrome**.",
    "causes": [
      {
        "group": "Constitutional & Functional Hypogonadotropic (Low/Normal LH/FSH)",
        "items": [
          "**Constitutional Delay of Growth & Puberty (CDGP):** #1 in boys, family history of 'late bloomer', delayed bone age = height age, normal growth velocity",
          "**Chronic Illness / Under-nutrition:** **HIV, TB, SAM, IBD/Crohn's, Coeliac, CKD, Asthma/steroids**, anorexia nervosa, elite athletics"
        ]
      },
      {
        "group": "Permanent Hypogonadotropic vs Hypergonadotropic (High LH/FSH)",
        "items": [
          "**Hypogonadotropic (Central):** **Kallmann syndrome** (anosmia!), craniopharyngioma/pituitary tumour, panhypopituitarism, Prader-Willi",
          "**Hypergonadotropic (Primary Gonadal Failure — ↑↑LH/FSH):** **Turner Syndrome (45,X — short girl, webbed neck, wide-spaced nipples, CoA!)**, **Klinefelter Syndrome (47,XXY — tall boy, small firm testes!)**, post-chemotherapy/radiation, galactosaemia"
        ]
      }
    ],
    "keyTests": "Growth chart + mid-parental height + Tanner stage, Bone age X-ray, LH, FSH, Testosterone/Oestradiol, TSH/fT4, Prolactin, IGF-1, FBC/ESR/CRP/tTG-IgA/HIV, **Karyotype** (mandatory in any short girl with delayed puberty!).",
    "redFlags": "Primary amenorrhoea at >15 yr, short girl with high FSH (Turner syndrome — screen heart/CoA & kidneys!), headache/visual field loss (craniopharyngioma), or anosmia (Kallmann).",
    "relatedView": "library",
    "relatedSpec": "endocrinology",
    "ref": "SA Paediatric STG Ch. 7 & Nelson 22e"
  },
  {
    "id": "clin-dsd-ambiguous",
    "title": "Ambiguous Genitalia / Differences of Sex Development (DSD)",
    "category": "Endocrinology & Neonatology",
    "aliases": [
      "ambiguous genitalia",
      "dsd",
      "cah",
      "congenital adrenal hyperplasia",
      "salt wasting",
      "21 hydroxylase",
      "virilised female",
      "intersex"
    ],
    "summary": "This is a **medical & psychosocial emergency**: **NEVER guess or assign sex at delivery** — reassure parents the baby is healthy and needs urgent tests. The #1 life-threatening cause is **Salt-Wasting CAH (21-Hydroxylase Deficiency)** presenting with **↓Na⁺, ↑K⁺, acidosis, hypoglycaemia, shock at Day 7–14**!",
    "causes": [
      {
        "group": "46,XX DSD (Virilised Genetic Female — Palpable Gonads Usually ABSENT)",
        "items": [
          "**Congenital Adrenal Hyperplasia (CAH — >90% 21-OHase deficiency):** clitoromegaly, fused labia, hyperpigmentation, **salt-wasting adrenal crisis Day 7–14** (↑↑17-OHP!)",
          "Maternal virilising tumour / androgen exposure, Aromatase deficiency"
        ]
      },
      {
        "group": "46,XY DSD & Sex Chromosome DSD",
        "items": [
          "**46,XY DSD (Undervirilised Male):** Androgen Insensitivity Syndrome (CAIS/PAIS), 5α-Reductase deficiency, Leydig cell hypoplasia, Gonadal dysgenesis",
          "**Sex Chromosome DSD:** **Ovotesticular DSD** (relatively common in Southern Africa!), Mixed gonadal dysgenesis (45,X/46,XY)"
        ]
      }
    ],
    "keyTests": "Check for **palpable gonads** (in labioscrotal folds/inguinal), Daily **U&E (Na⁺/K⁺) + HGT + Blood gas** from Day 3–14, **17-OH Progesterone** (after 48h of life), Rapid **FISH/QF-PCR (SRY) + Karyotype**, Pelvic Ultrasound (uterus present?), Testosterone/DHT/Cortisol/ACTH.",
    "redFlags": "Vomiting, lethargy, weight loss, **hyponatraemia + hyperkalaemia + hypoglycaemia** = **CAH Salt-Wasting Crisis** (IV 0.9% NaCl bolus + **IV Hydrocortisone 25 mg stat** + treat hyperkalaemia!).",
    "relatedView": "specialty-emergencies",
    "relatedSpec": "endocrinology",
    "ref": "SA Paediatric STG Ch. 7 & Pediatric Endocrine Society DSD Guidelines"
  },
  {
    "id": "lab-thyroid-tsh",
    "title": "Abnormal Thyroid Function (High/Low TSH & Congenital Hypothyroidism)",
    "category": "Endocrinology",
    "aliases": [
      "high tsh",
      "low tsh",
      "hypothyroidism",
      "hyperthyroidism",
      "graves",
      "congenital hypothyroidism",
      "thyroid storm",
      "tft"
    ],
    "summary": "**Congenital Hypothyroidism** is the #1 preventable cause of intellectual disability — treat immediately with **Levothyroxine 10–15 mcg/kg/day** (SA does not have universal newborn screening in all public facilities, so maintain high clinical suspicion!).",
    "causes": [
      {
        "group": "Hypothyroidism (High TSH + Low fT4 = Primary; Low/Normal TSH + Low fT4 = Central)",
        "items": [
          "**Congenital Hypothyroidism:** prolonged jaundice, hoarse cry, umbilical hernia, large posterior fontanelle, macroglossia, constipation, hypotonia (85% thyroid dysgenesis, 15% dyshormonogenesis)",
          "**Acquired Primary:** **Hashimoto autoimmune thyroiditis** (anti-TPO+, goitre, decelerating height with preserved/gaining weight!), iodine deficiency, Trisomy 21/Turner syndrome",
          "**Central (Pituitary/Hypothalamic):** low fT4 with inappropriately normal/low TSH — **ALWAYS check morning Cortisol before starting Thyroxine** (risk of precipitating adrenal crisis!)"
        ]
      },
      {
        "group": "Hyperthyroidism (Suppressed TSH + High fT4/fT3) & Traps",
        "items": [
          "**Graves' Disease:** goitre, tachycardia, weight loss, tremor, heat intolerance, ophthalmopathy, ↑TRAb (Rx: Carbimazole + Propranolol)",
          "**Neonatal Thyrotoxicosis:** maternal Graves' (transplacental TRAb — tachycardia, irritability, failure to thrive, high-output CCF!)",
          "**Sick Euthyroid (Non-Thyroidal Illness):** low fT3/fT4, normal/low TSH during PICU/SAM illness — do NOT treat; repeat when recovered!"
        ]
      }
    ],
    "keyTests": "TSH, Free T4 (and Free T3 if hyperthyroid), Anti-TPO / TRAb antibodies, Knee X-ray (absent distal femoral epiphysis in congenital hypothyroidism) or Thyroid US/Tc-99m scan (do NOT delay Levothyroxine!).",
    "redFlags": "Thyroid storm (fever, extreme tachycardia, delirium, CCF — Propranolol + Carbimazole + Lugol's iodine + Hydrocortisone!), or starting Thyroxine in central hypothyroidism before excluding adrenal insufficiency.",
    "relatedView": "specialty-emergencies",
    "relatedSpec": "endocrinology",
    "ref": "SA Paediatric STG Ch. 7 (Mar 2026)"
  },
  {
    "id": "lab-raised-lactate",
    "title": "Raised Lactate / Lactic Acidosis (> 2 mmol/L; Severe > 4–5)",
    "category": "Metabolic & Emergency",
    "aliases": [
      "raised lactate",
      "high lactate",
      "lactic acidosis",
      "elevated lactate",
      "lactate level",
      "hyperlactataemia"
    ],
    "summary": "First exclude a **poorly collected / prolonged tourniquet venous sample**. True hyperlactataemia splits into **Type A (tissue hypoxia/hypoperfusion — emergency!)** vs **Type B (impaired clearance/mitochondrial/drugs/IEM)**.",
    "causes": [
      {
        "group": "Type A — Tissue Hypoxia / Hypoperfusion (Treat Shock Stat!)",
        "items": [
          "**Shock (Septic, Hypovolaemic, Cardiogenic, Duct-Dependent CHD!)** — serial lactate clearance tracks resuscitation!",
          "**Severe Hypoxaemia / Respiratory Failure**, **Severe Anaemia (Hb <4)**, **Status Epilepticus** (transient post-ictal lactate clears within 1–2h!)",
          "**Bowel Ischaemia (NEC, Volvulus)**, **Carbon Monoxide / Cyanide**"
        ]
      },
      {
        "group": "Type B — Non-Hypoxic (Normal Perfusion)",
        "items": [
          "**Acute Liver Failure (PALF):** impaired hepatic lactate clearance (Cori cycle)",
          "**Inborn Errors of Metabolism (IEM):** Mitochondrial respiratory chain defects, PDH deficiency, Pyruvate carboxylase, **GSD Type I (hypoglycaemia + hepatomegaly + ↑lactate + ↑uric acid + ↑TG!)**, Organic acidaemias",
          "**Drugs / Toxins:** High-dose **Salbutamol** (classic in severe asthma — don't confuse with worsening shock!), Linezolid, NRTIs (stavudine/zidovudine), Metformin, Ethanol, Thiamine deficiency",
          "**Malignancy:** Leukaemia/Lymphoma (Warburg effect)"
        ]
      }
    ],
    "keyTests": "Free-flowing ABG/VBG + Serial Lactate (repeat at 1–2h!), HGT, LFT/INR, FBC, Ammonia, Urine organic acids & Lactate:Pyruvate ratio if persistent unexplained Type B.",
    "redFlags": "Rising or non-clearing lactate >4 mmol/L despite resuscitation (occult shock, duct-dependent CHD, ischaemic bowel/NEC, or PALF/IEM).",
    "relatedView": "blood-gas",
    "relatedSpec": "icu",
    "ref": "SA Paediatric STG Ch. 23 & Blood Gas Lab"
  },
  {
    "id": "clin-oedema",
    "title": "Generalised Oedema (Anasarca) in Children",
    "category": "Nephrology & Nutrition",
    "aliases": [
      "oedema",
      "edema",
      "anasarca",
      "puffy eyes",
      "periorbital oedema",
      "swollen body",
      "swollen legs",
      "kwashiorkor oedema"
    ],
    "summary": "A **urine dipstick + BP + MUAC/skin check** separates the big four South African causes in 60 seconds: **Nephrotic Syndrome (3+/4+ protein, normal BP)**, **Kwashiorkor/SAM (flaky paint dermatosis, hair changes, trace/neg protein)**, **PSGN (haematuria + high BP)**, and **Heart Failure (hepatomegaly + gallop)**.",
    "causes": [
      {
        "group": "Renal & Nutritional (SA Big Three)",
        "items": [
          "**Nephrotic Syndrome:** periorbital → generalised pitting oedema, 3+/4+ proteinuria (UPCR >200 mg/mmol), Albumin <25 g/L, ↑cholesterol (watch for **intravascular hypovolaemia & SBP**!)",
          "**Kwashiorkor / Oedematous SAM:** bilateral pitting pedal oedema (Grade +/++/+++), apathy, flaky paint skin, flag sign hair, hepatomegaly — **NEVER give furosemide in SAM!**",
          "**Acute Glomerulonephritis (PSGN):** mild periorbital oedema, **hypertension**, cola urine, oliguria"
        ]
      },
      {
        "group": "Cardiac, Hepatic, GI & Allergic",
        "items": [
          "**Heart Failure:** tachycardia, hepatomegaly, cardiomegaly, RHD/CHD/myocarditis",
          "**Chronic Liver Disease / Cirrhosis:** ascites > peripheral oedema, jaundice, splenomegaly, ↓INR/Albumin",
          "**Protein-Losing Enteropathy:** low albumin + low globulins/lymphopenia (constrictive pericarditis, lymphangiectasia, IBD, severe enteropathy)",
          "**Angioedema:** asymmetric, non-pitting, lips/eyelids/airway (allergic vs C1-esterase inhibitor deficiency)"
        ]
      }
    ],
    "keyTests": "Urine dipstick + UPCR + microscopy, Blood Pressure, Serum Albumin, Total Protein, U&E/Cr, Cholesterol, C3/ASO (if haematuria/HTN), LFTs, HIV, CXR/Echo if cardiac signs.",
    "redFlags": "NEVER give IV furosemide for Kwashiorkor oedema (causes fatal hypovolaemic shock!); in Nephrotic Syndrome, abdominal pain/fever = SBP or hypovolaemic crisis (give **20% Albumin 1 g/kg** BEFORE furosemide if shocked!).",
    "relatedView": "specialty-emergencies",
    "relatedSpec": "nephrology",
    "ref": "SA Paediatric STG Ch. 6 & Ch. 2.4.1 (SAM)"
  },
  {
    "id": "clin-arthritis",
    "title": "Acute & Chronic Joint Swelling (Monoarthritis vs Polyarthritis)",
    "category": "Rheumatology & Orthopaedics",
    "aliases": [
      "arthritis",
      "joint swelling",
      "swollen joint",
      "monoarthritis",
      "polyarthritis",
      "jia",
      "septic arthritis",
      "rheumatic fever",
      "sle"
    ],
    "summary": "An **acute hot, swollen single joint with fever is Septic Arthritis until proven otherwise** (urgent arthrocentesis + IV antibiotics + surgical washout!). Chronic/migratory/polyarticular patterns point to **JIA, ARF, SLE, HSP, or Leukaemia**.",
    "causes": [
      {
        "group": "Monoarthritis (1 Joint)",
        "items": [
          "**Septic Arthritis (EMERGENCY!):** *S. aureus*, *Kingella kingae* (<4 yr), GBS (neonate) — inability to bear weight, fever, ↑CRP/ESR (Kocher criteria)",
          "**Trauma / Haemarthrosis** (Haemophilia A/B — check aPTT!)",
          "**TB Arthritis** (SA classic: chronic indolent monoarthritis — hip/knee/spine, 'cold' swelling!), **Oligoarticular JIA** (≤4 joints >6 wks — screen eyes for silent **uveitis**!)"
        ]
      },
      {
        "group": "Polyarthritis / Migratory Arthritis (≥ 2–5 Joints)",
        "items": [
          "**Acute Rheumatic Fever (ARF — SA Priority!):** **migratory** large-joint polyarthritis, dramatic response to NSAIDs/aspirin, revised Jones criteria (carditis, chorea, ↑ASO)",
          "**JIA (Polyarticular / Systemic JIA):** ≥6 wks duration, morning stiffness; sJIA = quotidian fever + salmon rash + serositis (watch for **MAS**!)",
          "**HSP (IgA Vasculitis)** (ankles/knees + palpable purpura), **SLE** (adolescent girl, malar rash, cytopenias, nephritis, ANA/dsDNA+), **Reactive / Viral Arthritis** (Parvovirus, HIV, Post-streptococcal)",
          "**Malignancy Mimic:** **Acute Leukaemia** (nocturnal bone pain, metaphyseal tenderness, cytopenias, ↑LDH — ALWAYS check FBC & smear before steroids!)"
        ]
      }
    ],
    "keyTests": "FBC + Peripheral Smear (exclude leukaemia before steroids!), CRP, ESR, Blood culture, Joint aspirate (WCC >50,000 PMN + Gram/MC&S + TB Xpert), ASO/Anti-DNase B + ECG/Echo (ARF), ANA/RF/dsDNA, Joint US/X-ray.",
    "redFlags": "NEVER start corticosteroids for suspected JIA/ARF until **Acute Leukaemia** and **Septic Arthritis / TB** have been excluded!",
    "relatedView": "paed-protocols",
    "relatedSpec": "rheumatology",
    "ref": "SA Paediatric STG Ch. 12 & Ch. 4 (ARF)"
  },
  {
    "id": "clin-petechiae-purpura",
    "title": "Petechiae, Purpura & Non-Blanching Rash",
    "category": "Haematology & Emergency",
    "aliases": [
      "petechiae",
      "purpura",
      "non blanching rash",
      "meningococcaemia",
      "hsp",
      "iga vasculitis",
      "itp",
      "bruising"
    ],
    "summary": "A **non-blanching rash (glass test) in a febrile/unwell child is Meningococcal Septicaemia until proven otherwise** — give **IV/IM Ceftriaxone immediately**! If afebrile & well, separate **thrombocytopenia (ITP/leukaemia)** from **normal platelets (HSP/vasculitis/NAI)**.",
    "causes": [
      {
        "group": "Febrile / Unwell Child (EMERGENCY!)",
        "items": [
          "**Meningococcaemia (*N. meningitidis*) / Sepsis with DIC:** rapid spread, purpura fulminans, shock, prolonged INR/aPTT, ↓platelets — **IV Ceftriaxone stat!**",
          "**Other Sepsis / Infections:** Pneumococcal sepsis, **Tick Bite Fever / Rickettsia** (eschar + rash — Doxycycline!), Viral haemorrhagic fever, Infective Endocarditis, Congenital TORCH ('blueberry muffin' neonate)"
        ]
      },
      {
        "group": "Afebrile / Well Child (Check Platelets & Coags!)",
        "items": [
          "**Low Platelets:** **Primary ITP** (well toddler post-viral, isolated Plt <20, normal Hb/WCC/smear), **Acute Leukaemia** (pallor, HSM, bone pain, blasts), **HUS** (microangiopathic haemolysis + AKI!)",
          "**Normal Platelets:** **HSP / IgA Vasculitis** (palpable purpura on **buttocks & legs**, arthralgia, abdo pain, nephritis — monitor BP & urine for 6 mo!), **Mechanical** (SVC distribution above nipple line from violent vomiting/coughing), **NAI** (patterned bruising, TEN-4-FACESp — Form 22!)"
        ]
      }
    ],
    "keyTests": "FBC + Peripheral Smear (mandatory!), INR/aPTT/Fibrinogen/D-dimer, CRP, Blood culture, U&E/Cr, Urine dipstick & BP (HSP/HUS).",
    "redFlags": "Fever + non-blanching rash (Ceftriaxone stat!), mucosal/GI/CNS bleeding, hepatosplenomegaly/lymphadenopathy (leukaemia), or bruising in a non-cruising infant (<4 mo = NAI until proven otherwise!).",
    "relatedView": "abx-stewardship",
    "relatedSpec": "haematology",
    "ref": "SA Paediatric STG Ch. 8 & APLS 7e"
  },
  {
    "id": "lab-csf-lp",
    "title": "CSF / Lumbar Puncture Interpretation (Bacterial vs Viral vs TB Meningitis)",
    "category": "Infectious Diseases & Neurology",
    "aliases": [
      "csf",
      "lp",
      "lumbar puncture",
      "meningitis csf",
      "tbm csf",
      "pleocytosis",
      "csf protein",
      "csf glucose"
    ],
    "summary": "Always pair CSF glucose with a **simultaneous blood glucose** (normal CSF:blood ratio ≥0.6; **<0.5 is abnormal**). In South Africa, **lymphocytic CSF + high protein (>1 g/L) + low glucose** is **TB Meningitis (TBM)** until proven otherwise!",
    "causes": [
      {
        "group": "Classic CSF Profiles",
        "items": [
          "**Bacterial Meningitis:** WCC 100–10,000+ (**>80% polymorphs**), Protein **↑↑ (>1.0 g/L)**, Glucose **↓↓ (<2.2 or <40% blood)**, Gram stain/culture+ (note: early/partially treated may have lower WCC!)",
          "**TB Meningitis (TBM — SA High-Yield!):** WCC 10–500 (**lymphocyte-predominant**; early can be PMN!), Protein **↑↑ (1.0–5.0 g/L, cobweb clot)**, Glucose **↓↓ (<2.2 or <50% blood)**, Xpert Ultra + TB culture",
          "**Viral Meningitis (Enterovirus/HSV):** WCC 10–500 (lymphocytes; very early can be PMN), Protein **normal/mildly ↑ (0.4–0.8 g/L)**, Glucose **NORMAL (>60% blood)**",
          "**Normal Neonate (<28d):** WCC up to **20–30**, Protein up to **1.0–1.5 g/L** (higher in preterms!)"
        ]
      },
      {
        "group": "Contraindications to LP (Defer LP — Give IV Antibiotics First!)",
        "items": [
          "GCS <13 or falling GCS, focal neurology, unequal pupils, papilloedema, Cushing triad",
          "Septic shock / haemodynamic instability, respiratory compromise, coagulopathy (Plt <50 or INR >1.5), local skin infection, recent prolonged seizure (<30 min)"
        ]
      }
    ],
    "keyTests": "Paired blood glucose, CSF cell count (PMN/Lymph/RBC), Protein, Glucose, Gram stain + MC&S, Bacterial PCR, Viral PCR (HSV/Enterovirus), **Xpert MTB/RIF Ultra** + TB culture, CrAg (if advanced HIV).",
    "redFlags": "NEVER delay IV Ceftriaxone (or IV Aciclovir / RHZEth+Prednisone) waiting for an LP or CT scan! Traumatic tap does NOT rule out meningitis.",
    "relatedView": "tb-hiv-corner",
    "relatedSpec": "infectious_diseases",
    "ref": "SA Paediatric STG Ch. 8 & 2024 SA Paediatric TB Guidelines"
  },
  {
    "id": "lab-macrocytic-anaemia",
    "title": "Macrocytic Anaemia (High MCV) — Megaloblastic vs Non-Megaloblastic",
    "category": "Haematology",
    "aliases": [
      "macrocytic anaemia",
      "high mcv",
      "megaloblastic",
      "b12 deficiency",
      "folate deficiency",
      "diamond blackfan"
    ],
    "summary": "Check the **reticulocyte count** and **peripheral smear** first! High reticulocytes (haemolysis/bleeding) falsely raise MCV; **hypersegmented neutrophils (≥6 lobes)** confirm true **megaloblastic anaemia (B12 or Folate)**.",
    "causes": [
      {
        "group": "Megaloblastic (Hypersegmented Neutrophils + Oval Macrocytes)",
        "items": [
          "**Vitamin B12 Deficiency:** exclusively breastfed infant of vegan/B12-deficient mother (developmental regression + hypotonia + hyperpigmented knuckles!), terminal ileal disease/Crohn's, pernicious anaemia",
          "**Folate Deficiency:** severe malnutrition (SAM), goat's milk feeding, chronic haemolysis (sickle cell/haemolytic anaemia), coeliac disease",
          "**Drugs:** **Co-trimoxazole**, Methotrexate, Zidovudine (AZT), Hydroxyurea, Phenytoin/Valproate"
        ]
      },
      {
        "group": "Non-Megaloblastic & Bone Marrow Failure",
        "items": [
          "**Reticulocytosis** (young RBCs are larger — haemolysis or acute blood loss recovery!)",
          "**Bone Marrow Failure Syndromes:** **Diamond-Blackfan Anaemia** (pure red cell aplasia <1 yr, triphalangeal thumb, ↑eADA), **Fanconi Anaemia** (pancytopenia, café-au-lait, radial ray defects, short stature!)",
          "**Systemic:** Hypothyroidism, Chronic liver disease, Trisomy 21 (physiological macrocytosis)"
        ]
      }
    ],
    "keyTests": "FBC + Reticulocytes + Peripheral Smear, Serum Vitamin B12, Red Cell Folate, TSH/fT4, LFTs, LDH/Bilirubin; Bone marrow / DEB chromosomal breakage (Fanconi) if marrow failure.",
    "redFlags": "NEVER give Folate alone to a B12-deficient child (worsens subacute combined degeneration / neurological damage!). Check for neurological regression or pancytopenia.",
    "relatedView": "library",
    "relatedSpec": "haematology",
    "ref": "SA Paediatric STG Ch. 3 & Nelson 22e"
  },
  {
    "id": "lab-raised-ck",
    "title": "Raised CK (Creatine Kinase) & Rhabdomyolysis",
    "category": "Neurology & Nephrology",
    "aliases": [
      "raised ck",
      "high ck",
      "creatine kinase",
      "rhabdomyolysis",
      "myositis",
      "duchenne",
      "dmd",
      "dark urine myoglobin"
    ],
    "summary": "A mildly elevated CK (300–2,000 U/L) occurs with viral myositis or exercise; **CK >5,000–10,000 U/L** signals either **Rhabdomyolysis** (acute AKI + hyperkalaemia emergency!) or **Duchenne/Becker Muscular Dystrophy (DMD)** (also causes isolated **↑AST/ALT**!).",
    "causes": [
      {
        "group": "Acute Rhabdomyolysis (Urine Dipstick Blood+++ With NO RBCs on Microscopy!)",
        "items": [
          "**Severe Viral Myositis** (Influenza A/B — classic calf pain + toe-walking in 5–9 yr old!)",
          "**Trauma / Crush Injury / Burns / Prolonged Seizures (Status Epilepticus) / Heatstroke**",
          "**Metabolic Myopathies:** Fatty acid oxidation defects (CPT2, VLCAD), McArdle disease (triggered by exercise/fasting)",
          "**Drugs / Toxins:** Neuroleptic malignant syndrome, Malignant hyperthermia (suxamethonium/halothane!), snakebite/envenomation, severe hypokalaemia/hypophosphataemia"
        ]
      },
      {
        "group": "Chronic Neuromuscular & Inflammatory",
        "items": [
          "**Duchenne / Becker Muscular Dystrophy (DMD/BMD):** boy 2–5 yr, Gower's sign, calf pseudohypertrophy, **CK 10,000–50,000 U/L** (often picked up incidentally on 'raised LFTs'!)",
          "**Juvenile Dermatomyositis (JDM):** proximal weakness + Gottron papules + heliotrope rash",
          "**Hypothyroidism** (can cause marked CK elevation!)"
        ]
      }
    ],
    "keyTests": "Serum CK, U&E/K⁺/Cr/PO₄³⁻/Ca²⁺/Uric acid, Urine dipstick + microscopy (myoglobinuria = heme+ without RBCs), Blood gas, ECG (if K⁺ ↑), Dystrophin gene/MLPA if DMD suspected.",
    "redFlags": "CK >5,000 U/L + dark tea-coloured urine = **Rhabdomyolysis** (aggressive IV 0.9% NaCl at 2–3× maintenance to target urine output ≥2–3 mL/kg/hr + monitor K⁺/ECG closely!).",
    "relatedView": "library",
    "relatedSpec": "neurology",
    "ref": "SA Paediatric STG Ch. 6 & Ch. 13"
  },
  {
    "id": "clin-mediastinal-mass",
    "title": "Mediastinal Mass & Superior Vena Cava (SVC) Syndrome",
    "category": "Oncology & Emergency",
    "aliases": [
      "mediastinal mass",
      "svc syndrome",
      "superior vena cava",
      "widened mediastinum",
      "orthopnoea mass",
      "t-all",
      "neuroblastoma"
    ],
    "summary": "An **anterior mediastinal mass (usually T-ALL or Lymphoma)** is a **true oncologic airway emergency**: **NEVER lay the child flat, NEVER sedate or intubate lightly** — loss of respiratory muscle tone causes catastrophic, un-ventilatable tracheal collapse!",
    "causes": [
      {
        "group": "By Anatomical Compartment (Lateral CXR / CT)",
        "items": [
          "**Anterior Mediastinum (4 Ts):** **T-ALL / Non-Hodgkin Lymphoma / Hodgkin Lymphoma** (#1 pathological!), Normal large **Thymus** (<2 yr — 'sail sign', scalloped borders, asymptomatic), **Teratoma / Germ cell tumour**, **Thyroid**",
          "**Middle Mediastinum:** **TB Hilar/Subcarinal Lymphadenopathy (SA #1!)**, Bronchogenic cyst, Lymphoma, Vascular anomaly",
          "**Posterior Mediastinum:** **Neuroblastoma / Ganglioneuroblastoma (#1!)** — check for dumbbell spinal cord compression!"
        ]
      },
      {
        "group": "SVC / Superior Mediastinal Syndrome Signs",
        "items": [
          "Facial/neck/upper-limb plethora & oedema, engorged neck/chest veins, **orthopnoea, stridor, wheeze, cough worse supine**",
          "Always screen for **Tumour Lysis Syndrome** (↑K⁺, ↑PO₄³⁻, ↑Uric acid, ↓Ca²⁺) immediately!"
        ]
      }
    ],
    "keyTests": "Keep child **UPRIGHT (sitting/45°)**! FBC + Peripheral Smear (often diagnostic without biopsy!), LDH, Uric acid, U&E/PO₄³⁻/Ca²⁺, Pleural fluid or superficial node biopsy under **local anaesthesia** if possible; Echo/CT only if child tolerates.",
    "redFlags": "Orthopnoea, stridor, or >50% tracheal compression = **DO NOT GIVE GA/SEDATION**; start urgent oncology consult + TLS hyperhydration + emergency IV Dexamethasone if life-threatening airway obstruction (only after oncology discussion!).",
    "relatedView": "specialty-emergencies",
    "relatedSpec": "haematology",
    "ref": "SA Paediatric STG Ch. 3 & Haem-Onc Emergencies"
  },
  {
    "id": "clin-recurrent-infections",
    "title": "Recurrent / Severe Infections (SPUR — Secondary vs Primary Immunodeficiency)",
    "category": "Immunology & ID",
    "aliases": [
      "recurrent infections",
      "immunodeficiency",
      "pid",
      "iei",
      "scid",
      "cgd",
      "spur",
      "xla",
      "digeorge",
      "wiskott"
    ],
    "summary": "Use **SPUR** (Severe, Persistent, Unusual organisms, Recurrent) to flag immunodeficiency. In South Africa, **always exclude Secondary Immunodeficiency first (HIV, SAM, TB, structural lung disease)** before diagnosing an Inborn Error of Immunity (PID).",
    "causes": [
      {
        "group": "Secondary Immunodeficiency (SA Most Common!)",
        "items": [
          "**HIV Infection** (vertical or acquired — check HIV PCR/ELISA!), **Severe Acute Malnutrition (SAM)**",
          "**Structural / Anatomic:** Cystic Fibrosis, Bronchiectasis, Primary Ciliary Dyskinesia, VUR, Asplenia (sickle cell), Immunosuppressive drugs"
        ]
      },
      {
        "group": "Primary Immunodeficiency (PID / IEI — Organism Gives the Defect!)",
        "items": [
          "**T-Cell / Combined (SCID, DiGeorge):** onset <6 mo, **ALC <2.5 × 10⁹/L**, absent thymic shadow, **PCP, disseminated BCG-osis (SA clue!), persistent oral thrush/CMV/diarrhoea** — NEVER give live vaccines (BCG/OPV/Rotavirus/MMR)!",
          "**B-Cell / Antibody (XLA, CVID, IgA def):** onset >6 mo (when maternal IgG wanes), recurrent sinopulmonary infections (*S. pneumoniae, H. influenzae*), absent tonsils (XLA)",
          "**Phagocyte (CGD, LAD):** catalase-positive abscesses (*S. aureus, Serratia, Burkholderia, Aspergillus*), delayed cord separation + huge WCC without pus (LAD)",
          "**Complement (C5–C9):** recurrent *Neisseria meningitidis*"
        ]
      }
    ],
    "keyTests": "HIV PCR/ELISA, FBC + **Absolute Lymphocyte & Neutrophil Counts**, Quantitative **IgG, IgA, IgM, IgE**, CXR (thymic shadow!), Vaccine antibody titres (tetanus/Hib), Lymphocyte subsets (CD3/CD4/CD8/CD19/CD56), DHR oxidative burst (CGD), CH50.",
    "redFlags": "Infant <6 mo with **ALC <2.5 × 10⁹/L**, absent thymus, or **BCG-osis** = **SCID emergency** (irradiated CMV-negative blood only, PCP prophylaxis, urgent immunology referral, NO live vaccines!).",
    "relatedView": "library",
    "relatedSpec": "immunology",
    "ref": "SA Paediatric STG Ch. 8 & SA PID Consensus"
  },
  {
    "id": "clin-neonatal-rd",
    "title": "Neonatal Respiratory Distress (Tachypnoea, Grunting, Recession)",
    "category": "Neonatology",
    "aliases": [
      "neonatal respiratory distress",
      "newborn tachypnoea",
      "rds",
      "ttn",
      "mas",
      "pneumothorax neonate",
      "grunting neonate"
    ],
    "summary": "Any neonate with RR >60, grunting, flaring, or recession needs **warmth, SpO₂ monitoring, HGT, and early CPAP** (avoiding hyperoxia — target **SpO₂ 90–95%** in preterms). Gestation, birth history, and CXR rapidly separate the cause.",
    "causes": [
      {
        "group": "Pulmonary Causes (Gestation & History Clues)",
        "items": [
          "**RDS (Hyaline Membrane Disease):** preterm (<34w) or IDM, early grunting, **ground-glass reticulogranular CXR + air bronchograms** — early CPAP + Surfactant (MIST/LISA/INSURE)",
          "**TTN (Transient Tachypnoea of Newborn):** term/late-preterm post-elective C-section, fluid in horizontal fissure, hyperinflated lungs — resolves in 24–72h",
          "**Meconium Aspiration Syndrome (MAS):** term/post-term, meconium-stained liquor, patchy bilateral infiltrates + hyperinflation — high risk of **PPHN & Pneumothorax**!",
          "**Congenital Pneumonia / Early-Onset Sepsis (GBS, E. coli):** PROM >18h, maternal fever/chorioamnionitis — **ALWAYS start IV Ampicillin + Gentamicin** (can mimic RDS identically!)"
        ]
      },
      {
        "group": "Surgical, Air Leak & Cardiac Emergencies",
        "items": [
          "**Tension Pneumothorax:** sudden deterioration, asymmetric chest/transillumination — urgent needle decompression (2nd ICS MCL / 4th–5th ICS AAL)!",
          "**Congenital Diaphragmatic Hernia (CDH):** scaphoid abdomen, bowel loops in left chest — **NO bag-mask ventilation** (intubate immediately + NG tube decompression!)",
          "**Tracheo-oesophageal Fistula (TOF/OA)** (frothy secretions, coiled NG tube), **Cyanotic CHD / PPHN**, **Metabolic Acidosis / Hypothermia / Anaemia**"
        ]
      }
    ],
    "keyTests": "Pre-/post-ductal SpO₂, HGT, Blood gas, CXR, FBC/CRP/Blood culture (start empiric Ampicillin + Gentamicin unless sepsis clearly excluded!).",
    "redFlags": "Sudden collapse on CPAP/vent (pneumothorax!), scaphoid abdomen (CDH — do NOT bag-mask!), or refractory hypoxaemia with >5–10% pre-/post-ductal gradient (PPHN/CHD).",
    "relatedView": "neonatal-workbench",
    "relatedSpec": "neonatology",
    "ref": "SA Paediatric STG Ch. 19 & CHBAH NICU Guidelines"
  },
  {
    "id": "clin-neonatal-apnoea",
    "title": "Neonatal Apnoea & Bradycardia (Pause > 20s or < 20s + Desat/HR < 100)",
    "category": "Neonatology",
    "aliases": [
      "neonatal apnoea",
      "apnea of prematurity",
      "newborn stops breathing",
      "apnoea bradycardia",
      "caffeine citrate"
    ],
    "summary": "**Apnoea of Prematurity** (<34w gestation, onset Day 2–7) is a **diagnosis of exclusion** — **apnoea on Day 1 or in a term infant is NEVER physiological** and demands an immediate septic, metabolic, and neurological workup.",
    "causes": [
      {
        "group": "Primary / Developmental",
        "items": [
          "**Apnoea of Prematurity (<34w):** immature brainstem respiratory drive — Rx: **IV/PO Caffeine Citrate 20 mg/kg load → 5–10 mg/kg/day** + Bubble CPAP"
        ]
      },
      {
        "group": "Secondary / Pathological (ALWAYS EXCLUDE FIRST!)",
        "items": [
          "**Sepsis / Meningitis / NEC (#1 secondary cause — especially sudden new apnoea in a stable preterm!)**",
          "**Metabolic / Thermal:** Hypoglycaemia, Hypothermia OR Hyperthermia, Hypocalcaemia, Hyponatraemia, Acidosis, Severe Anaemia",
          "**Neurological:** **Subtle Neonatal Seizures**, Intraventricular Haemorrhage (IVH), HIE",
          "**Respiratory / Drug / Cardiac:** **RSV Bronchiolitis / Pertussis** (can present with pure apnoea before cough!), **PGE1 infusion**, Maternal opioids/MgSO₄, PDA, Upper airway obstruction/neck flexion"
        ]
      }
    ],
    "keyTests": "Immediate HGT, Temp, Blood gas + Na⁺/Ca²⁺/Hb, Septic screen (FBC, CRP, Blood culture +/- LP), Cranial US, CXR/AXR (if NEC/RDS suspected), RSV/Pertussis PCR if community-onset.",
    "redFlags": "Apnoea in a term neonate, Day-1 apnoea, apnoea with abdominal distension (NEC), or sudden cluster of apnoeas in a previously stable preterm (late-onset sepsis until proven otherwise!).",
    "relatedView": "neonatal-workbench",
    "relatedSpec": "neonatology",
    "ref": "SA Paediatric STG Ch. 19 & CHBAH NICU Protocol"
  },
  {
    "id": "clin-neonatal-hypothermia",
    "title": "Neonatal Hypothermia (Temp < 36.5°C; Severe < 32°C)",
    "category": "Neonatology",
    "aliases": [
      "neonatal hypothermia",
      "cold baby",
      "low temperature neonate",
      "cold stress",
      "rewarming neonate"
    ],
    "summary": "Hypothermia drives **hypoglycaemia, metabolic acidosis, PPHN, coagulopathy, and mortality** in newborns (especially VLBW/SGA). **Warmth + HGT + Septic Screen** go together every time.",
    "causes": [
      {
        "group": "Environmental & Prematurity",
        "items": [
          "Delivery room / transport heat loss (evaporation, conduction, convection, radiation)",
          "Prematurity / VLBW / SGA (high surface-area-to-mass ratio, minimal brown fat)"
        ]
      },
      {
        "group": "Pathological Causes (Must Exclude!)",
        "items": [
          "**Neonatal Sepsis / Meningitis (#1 pathological cause — neonates get cold, not febrile!)**",
          "**Hypoglycaemia** (no substrate for brown-fat thermogenesis!), **HIE / CNS Injury**, **Congenital Hypothyroidism**, **Shock / Severe Hypoxia**"
        ]
      }
    ],
    "keyTests": "Bedside HGT stat, Axillary/rectal temperature, Blood gas (lactate/acidosis), Septic screen (FBC, CRP, Blood culture), TSH/fT4 if persistent.",
    "redFlags": "Temp <32°C (severe hypothermia — rewarm **gradually at ~0.5–1°C/hr** under radiant warmer/incubator while monitoring HGT, BP, and apnoea; KMC for mild/moderate stable infants!).",
    "relatedView": "neonatal-workbench",
    "relatedSpec": "neonatology",
    "ref": "SA Paediatric STG Ch. 19 & WHO Thermal Protection"
  },
  {
    "id": "lab-polycythaemia-neonate",
    "title": "Neonatal Polycythaemia (Venous Hct > 65% / Hb > 22 g/dL)",
    "category": "Neonatology & Haematology",
    "aliases": [
      "polycythaemia",
      "polycythemia",
      "high hct",
      "high haemoglobin neonate",
      "hyperviscosity",
      "plethoric neonate"
    ],
    "summary": "Always confirm a high capillary heel-prick Hct with a **free-flowing venous Hct** (capillary reads 5–15% higher!). Hyperviscosity causes **hypoglycaemia, jaundice, lethargy, jitteriness, NEC, and thrombosis**.",
    "causes": [
      {
        "group": "Increased Erythropoiesis (Chronic Intrauterine Hypoxia)",
        "items": [
          "**SGA / IUGR** (placental insufficiency, maternal pre-eclampsia/smoking)",
          "**Infant of Diabetic Mother (IDM)**",
          "**Chromosomal / Endocrine:** Trisomy 21, 18, 13, Beckwith-Wiedemann, Congenital thyrotoxicosis/CAH"
        ]
      },
      {
        "group": "Erythrocyte Transfusion & Volume Contraction",
        "items": [
          "**Delayed Cord Clamping / Umbilical Cord Milking**",
          "**Twin-to-Twin Transfusion Syndrome (TTTS — recipient twin!)**, Maternal-fetal transfusion",
          "**Dehydration** (pseudopolycythaemia — excessive breastfed weight loss!)"
        ]
      }
    ],
    "keyTests": "Venous Hct/FBC, **Serial HGTs (very high risk of hypoglycaemia!)**, Bilirubin, Ionised Ca²⁺, U&E.",
    "redFlags": "Symptomatic hyperviscosity (lethargy, seizures, respiratory distress, NEC, renal vein thrombosis) with venous Hct >65% OR asymptomatic venous Hct ≥70% → **Partial Exchange Transfusion (PET) with 0.9% NaCl** to target Hct 55%.",
    "relatedView": "neonatal-workbench",
    "relatedSpec": "neonatology",
    "ref": "CHBAH NICU Protocol & Nelson 22e"
  },
  {
    "id": "clin-vesicular-bullous",
    "title": "Vesicular, Bullous & Desquamating Rashes in Children",
    "category": "Dermatology & ID",
    "aliases": [
      "vesicular rash",
      "bullous rash",
      "blisters",
      "sjs",
      "ten",
      "ssss",
      "eczema herpeticum",
      "stevens johnson",
      "scalded skin"
    ],
    "summary": "Check **mucous membranes (mouth, eyes, genitalia)** and **Nikolsky sign** immediately! **SJS/TEN** (mucosal necrosis — stop offending drug!), **SSSS** (spares mucosa!), and **Eczema Herpeticum** (punched-out monomorphic erosions — IV Aciclovir stat!) are the big three dermatological emergencies.",
    "causes": [
      {
        "group": "Dermatological Emergencies (Admit & Treat Stat!)",
        "items": [
          "**SJS / TEN:** dusky targets/blisters + **≥2 mucosal surfaces (oral/ocular/genital)**, Nikolsky+, triggered by **Co-trimoxazole, Nevirapine, Carbamazepine/Phenytoin/Lamotrigine, NSAIDs, Mycoplasma** — stop drug, burns-unit fluid/eye care!",
          "**Staphylococcal Scalded Skin Syndrome (SSSS):** <5 yr, tender erythroderma → superficial peeling, **Nikolsky+**, **SPARES MUCOUS MEMBRANES** (Rx: IV Cloxacillin + Clindamycin!)",
          "**Eczema Herpeticum (HSV):** child with atopic eczema + fever + clustered vesicles / punched-out erosions — **IV Aciclovir stat** (+ ophthalmology if periorbital!)"
        ]
      },
      {
        "group": "Infectious & Congenital",
        "items": [
          "**Varicella (Chickenpox):** crops in all stages (vesicles + crusts); **Herpes Zoster** (dermatomal — check HIV in children!)",
          "**Bullous Impetigo** (*S. aureus*, localised honey crusts/flaccid bullae), **Hand-Foot-Mouth Disease** (Coxsackie — grey oval vesicles palms/soles/mouth)",
          "**Neonatal:** **Congenital Syphilis** (bullous palms/soles + snuffles + HSM — IV Benzylpenicillin!), Neonatal HSV, Epidermolysis Bullosa"
        ]
      }
    ],
    "keyTests": "Swabs for HSV PCR & Bacterial MC&S, FBC/CRP/U&E/LFTs, Maternal/infant RPR (if neonate), Ophthalmology review if ocular involvement (SJS/TEN or periorbital HSV).",
    "redFlags": "Mucosal ulceration/eye involvement (SJS/TEN — urgent ophthalmology to prevent blindness!), periorbital vesicles (HSV keratitis), hypotension/secondary sepsis, or neonate with vesicles (start IV Aciclovir!).",
    "relatedView": "paed-protocols",
    "relatedSpec": "dermatology",
    "ref": "SA Paediatric STG Ch. 5 (Mar 2026)"
  },
  {
    "id": "clin-erythematous-rash",
    "title": "Febrile Maculopapular / Exanthematous Rashes",
    "category": "Infectious Diseases & Dermatology",
    "aliases": [
      "febrile rash",
      "maculopapular rash",
      "measles",
      "scarlet fever",
      "roseola",
      "tick bite fever",
      "kawasaki rash",
      "exanthem"
    ],
    "summary": "Check **immunisation status (RTHB)**, **mucosal signs (Koplik spots, strawberry tongue, conjunctivitis)**, **palms/soles involvement**, and **tick eschar**. **Measles** is Category 1 Notifiable in SA (isolate + **Vitamin A**!).",
    "causes": [
      {
        "group": "SA High-Priority Notifiable & Treatable",
        "items": [
          "**Measles (Notifiable!):** 3 Cs (Cough, Coryza, Conjunctivitis), **Koplik spots**, cephalocaudal confluent rash — **Isolate + 2 doses Vitamin A**!",
          "**Kawasaki Disease / MIS-C:** fever ≥5d + polymorphous rash + bilateral non-purulent conjunctivitis + cracked lips/strawberry tongue + swollen hands/feet + cervical node (**IVIG 2 g/kg + Aspirin**!)",
          "**African Tick Bite Fever (*Rickettsia*):** fever + headache + **black eschar** + maculopapular/vesicular rash involving palms/soles (**Doxycycline** — safe in all ages for short course!)",
          "**Scarlet Fever (GAS):** sandpaper rash, circumoral pallor, Pastia lines, strawberry tongue (**Penicillin/Amoxicillin**!)"
        ]
      },
      {
        "group": "Common Viral & Drug Reactions",
        "items": [
          "**Roseola (HHV-6):** 3–5 days high fever → **fever drops abruptly as rash appears** on trunk!",
          "**Parvovirus B19:** 'slapped cheek' → lacy reticular rash (causes aplastic crisis in haemolytic anaemia!)",
          "**Rubella, Enterovirus, EBV** (amoxicillin rash!), **HIV Seroconversion**, **DRESS Syndrome** (rash + fever + eosinophilia + hepatitis/nephritis 2–6 wks after anticonvulsant/co-trimoxazole/abacavir!)"
        ]
      }
    ],
    "keyTests": "Measles IgM + throat swab (NICD!), FBC/CRP/LFTs/U&E, Blood culture, Echo if Kawasaki suspected, HIV test if indicated.",
    "redFlags": "Non-blanching petechiae (meningococcaemia!), mucosal necrosis (SJS/TEN!), shock/myocarditis (MIS-C/Kawasaki shock), or respiratory distress/pneumonia in Measles.",
    "relatedView": "paed-protocols",
    "relatedSpec": "infectious_diseases",
    "ref": "SA Paediatric STG Ch. 8 & NICD Guidelines"
  },
  {
    "id": "clin-toxidromes",
    "title": "Paediatric Toxidromes & Emergency Antidotes",
    "category": "Toxicology & Emergency",
    "aliases": [
      "toxidrome",
      "toxidromes",
      "cholinergic",
      "anticholinergic",
      "sympathomimetic",
      "opioid overdose",
      "organophosphate",
      "poisoning",
      "pinpoint pupils"
    ],
    "summary": "Check **pupils, vitals (HR/BP/RR/Temp), skin (wet vs dry), and bowel sounds** to identify the toxidrome immediately. In South Africa, **Organophosphates, Paraffin, Paracetamol, Iron, and Amitriptyline/TCAs** top PICU admissions.",
    "causes": [
      {
        "group": "Cholinergic vs Anticholinergic (Opposite Twins!)",
        "items": [
          "**Cholinergic (Organophosphates / Carbamates — SA #1 PICU toxin!):** **SLUDGE + Killer Bs** (Bronchorrhoea, Bronchospasm, Bradycardia), **pinpoint pupils (miosis)**, fasciculations, wet/diaphoretic — **Decontaminate + IV Atropine doubling doses** (0.02–0.05 mg/kg q3–5 min until lungs DRY!) + Obidoxime/Pralidoxime",
          "**Anticholinergic (Atropine, Datura/Malpitte, Antihistamines, TCAs):** 'Hot as a hare, blind as a bat (mydriasis), dry as a bone, red as a beet, mad as a hatter', urinary retention, absent bowel sounds (TCAs: wide QRS >100 ms → **IV Sodium Bicarbonate 1–2 mEq/kg**!)"
        ]
      },
      {
        "group": "Opioid, Sympathomimetic, Sedative & Serotonin",
        "items": [
          "**Opioid (Morphine, Codeine, Tramadol, Tilidine):** **pinpoint pupils**, RR ↓/apnoea, coma — **IV Naloxone 0.01–0.1 mg/kg**!",
          "**Sympathomimetic (Cocaine, Tik/Methamphetamine, Ephedrine):** dilated pupils, tachycardia, hypertension, hyperthermia, diaphoretic, agitation — **Benzodiazepines** (avoid beta-blockers alone!)",
          "**Sedative-Hypnotic (Benzos, Ethanol, Barbiturates):** normal/small pupils, ataxia, slurred speech, respiratory depression — supportive ABC",
          "**Serotonin Syndrome:** hyperreflexia + **inducible clonus** + hyperthermia + diaphoresis (SSRIs, tramadol, linezolid) — Benzodiazepines + Cyproheptadine"
        ]
      }
    ],
    "keyTests": "HGT stat, 12-lead ECG (QRS >100 ms & QTc!), ABG/Lactate, U&E (Anion gap & Osmolar gap), Paracetamol/Salicylate levels, Serum Pseudocholinesterase (OPs), CXR (paraffin aspiration — never induce vomiting/charcoal!).",
    "redFlags": "QRS >100 ms (TCA — NaHCO₃ stat!), bronchorrhoea/hypoxia (OP — Atropine stat!), respiratory depression (Naloxone!), or button battery in oesophagus (Honey 10 mL q10 min if >1 yr + urgent endoscopic removal <2 hr!).",
    "relatedView": "tox-blood",
    "relatedSpec": "toxicology",
    "ref": "SA Paediatric STG Ch. 20 & Poisons Information Helpline (0861 555 777)"
  },
  {
    "id": "clin-shock-types",
    "title": "Paediatric Shock — Classification & SA Resuscitation Guardrails",
    "category": "Emergency & PICU",
    "aliases": [
      "shock",
      "septic shock",
      "hypovolaemic shock",
      "cardiogenic shock",
      "distributive shock",
      "obstructive shock",
      "poor perfusion",
      "hypotension"
    ],
    "summary": "**Hypotension is a LATE, pre-terminal sign in children** — diagnose shock early by **tachycardia, cool/mottled extremities, CRT >2–3s, weak pulses, ALOC, oliguria, and ↑lactate**. Always adjust fluid strategy for **SAM, Severe Anaemia, Malaria, and Cardiogenic Shock**!",
    "causes": [
      {
        "group": "The 4 Shock Types",
        "items": [
          "**Hypovolaemic:** AGE/dehydration, haemorrhage, burns, DKA — **10–20 mL/kg isotonic crystalloid** (0.9% NaCl / Ringer's Lactate), reassess after every bolus! (In **SAM:** only 15 mL/kg over 1 hr if shocked, max 2 boluses, then blood!)",
          "**Distributive:** **Septic Shock** (warm or cold — IV Ceftriaxone/broad-spectrum Abx within 1 hr + early **Adrenaline/Noradrenaline** if fluid-refractory after 40 mL/kg!), **Anaphylaxis** (IM Adrenaline stat!), Neurogenic",
          "**Cardiogenic:** Myocarditis, CHD/RHD, arrhythmia, post-arrest — hepatomegaly, gallop, crackles — **cautious 5–10 mL/kg** + early **Adrenaline/Dobutamine/Milrinone**",
          "**Obstructive:** Tension pneumothorax (decompress!), Cardiac tamponade, **Duct-dependent CHD** (PGE1!), Massive PE"
        ]
      },
      {
        "group": "SA Fluid-Bolus Danger Zones (FEAST / SA STG!)",
        "items": [
          "**SAM (Kwashiorkor/Marasmus):** High risk of fatal pulmonary oedema — slow 15 mL/kg over 1 hr only for true shock!",
          "**Severe Anaemia (Hb <4–5) / Malaria:** Avoid large crystalloid boluses — give cautious PRBC 5–10 mL/kg!",
          "**DKA:** Only 10 mL/kg if shocked — excess boluses increase cerebral oedema risk!"
        ]
      }
    ],
    "keyTests": "HGT stat, Blood gas + Lactate, FBC/Crossmatch, U&E/Ca²⁺ (correct hypocalcaemia — needed for inotrope response!), Blood culture, CXR/Echo/Bedside US (IVC & lungs).",
    "redFlags": "Worsening tachypnoea, new crackles, or enlarging liver during fluid boluses = **STOP FLUIDS & START INOTROPES** immediately!",
    "relatedView": "crash-card",
    "relatedSpec": "icu",
    "ref": "APLS 7e, SA Paediatric STG Ch. 23 & Surviving Sepsis Paeds"
  },
  {
    "id": "lab-raised-uric-acid-ldh",
    "title": "Raised Uric Acid, LDH & Tumour Lysis Syndrome (TLS)",
    "category": "Oncology & Metabolic",
    "aliases": [
      "raised uric acid",
      "high uric acid",
      "hyperuricaemia",
      "high ldh",
      "raised ldh",
      "tumour lysis",
      "tumor lysis",
      "tls",
      "rasburicase"
    ],
    "summary": "Massive cell breakdown releases intracellular **K⁺, PO₄³⁻, and Uric Acid** while **Ca²⁺ drops** (precipitates with PO₄³⁻ → AKI, seizures, arrhythmias). High-risk tumours: **Burkitt lymphoma (SA classic!), T-ALL, AML with WCC >100**.",
    "causes": [
      {
        "group": "Cairo-Bishop Laboratory TLS (≥ 2 Abnormalities)",
        "items": [
          "**↑Uric Acid** (>476 µmol/L or 25% rise), **↑Potassium** (>6.0 mmol/L), **↑Phosphate** (>2.1 mmol/L in children), **↓Calcium** (secondary — DO NOT treat asymptomatic hypocalcaemia, worsens CaPO₄ nephrocalcinosis!)",
          "**Clinical TLS:** Lab TLS + AKI (↑Cr), cardiac arrhythmia/sudden death, or seizure"
        ]
      },
      {
        "group": "Immediate SA Oncology Management",
        "items": [
          "**Hyperhydration:** **3 L/m²/day** (or 120–150 mL/kg/day if <10 kg) with **K⁺-FREE, Ca²⁺-FREE** fluid — target urine output ≥100 mL/m²/hr!",
          "**Urate-Lowering:** Low/intermediate risk → **Oral Allopurinol** (blocks new uric acid); High risk / established TLS → **IV Rasburicase 0.2 mg/kg** (**CONTRAINDICATED in G6PD deficiency** — causes severe haemolysis/methaemoglobinaemia!)",
          "**Non-TLS High Uric Acid:** AKI/CKD, GSD Type I, Lesch-Nyhan (self-mutilation + gout), severe dehydration, Pyrazinamide (TB drug — asymptomatic hyperuricaemia common!)"
        ]
      }
    ],
    "keyTests": "4–6 hourly U&E, K⁺, PO₄³⁻, Ca²⁺, Uric Acid, LDH, Cr, Blood gas, Strict urine output, Continuous ECG monitoring, **G6PD screen before Rasburicase**!",
    "redFlags": "NEVER add K⁺ or Ca²⁺ to TLS fluids; NEVER give Rasburicase in G6PD deficiency; avoid urinary alkalinisation (worsens CaPO₄ crystal precipitation!).",
    "relatedView": "specialty-emergencies",
    "relatedSpec": "haematology",
    "ref": "SA Paediatric STG Ch. 3 & Haem-Onc Emergencies"
  },
  {
    "id": "lab-hypomagnesaemia",
    "title": "Hypomagnesaemia (Low Mg²⁺ < 0.7 mmol/L)",
    "category": "Electrolytes & Acid-Base",
    "aliases": [
      "hypomagnesaemia",
      "hypomagnesemia",
      "low magnesium",
      "low mg",
      "mgso4",
      "refractory hypocalcaemia",
      "refractory hypokalaemia"
    ],
    "summary": "**Refractory hypocalcaemia and refractory hypokalaemia WILL NOT CORRECT until you replace Magnesium!** Mg²⁺ is required for PTH secretion/action and Na⁺/K⁺-ATPase.",
    "causes": [
      {
        "group": "GI & Nutritional Losses (SA Very Common!)",
        "items": [
          "**Severe Acute Malnutrition (SAM) & Refeeding Syndrome** (why SA SAM protocol gives IM/PO MgSO₄!)",
          "**Chronic Diarrhoea, Malabsorption, Short Bowel Syndrome, Fistulae, PPIs**"
        ]
      },
      {
        "group": "Renal Losses & Drugs",
        "items": [
          "**Drugs:** **Aminoglycosides (Gentamicin/Amikacin), Amphotericin B**, Loop/Thiazide diuretics, Cisplatin, Tacrolimus/Ciclosporin",
          "**Tubulopathies & Endocrine:** **Gitelman syndrome** (hypokalaemic alkalosis + hypomagnesaemia + hypocalciuria!), Bartter syndrome, DKA, Post-AKI diuresis"
        ]
      }
    ],
    "keyTests": "Serum Mg²⁺, Ionised Ca²⁺, K⁺, PO₄³⁻, 12-lead ECG (prolonged QTc, **Torsades de Pointes**!).",
    "redFlags": "Torsades de Pointes, seizures, or tetany → **IV MgSO₄ 50%: 0.1–0.2 mL/kg (50–100 mg/kg; max 2 g) diluted, infused slowly over 20–60 min** with ECG monitoring!",
    "relatedView": "fluids-dka",
    "relatedSpec": "endocrinology",
    "ref": "SA Paediatric STG Ch. 2.4.1 & Ch. 7"
  },
  {
    "id": "lab-hyperphosphataemia",
    "title": "Hyperphosphataemia (High Phosphate / PO₄³⁻)",
    "category": "Electrolytes & Acid-Base",
    "aliases": [
      "hyperphosphataemia",
      "hyperphosphatemia",
      "high phosphate",
      "raised phosphate",
      "high po4"
    ],
    "summary": "Note that **normal paediatric phosphate is higher than adults** (infants up to 2.1–2.4 mmol/L!). Pathological hyperphosphataemia chelates Ca²⁺ → **symptomatic hypocalcaemic tetany/seizures** and vascular/renal calcification.",
    "causes": [
      {
        "group": "Decreased Renal Excretion & Endocrine",
        "items": [
          "**AKI & CKD** (decreased GFR → secondary hyperparathyroidism & renal osteodystrophy)",
          "**Hypoparathyroidism (DiGeorge / 22q11.2, post-thyroidectomy, autoimmune)** & **Pseudohypoparathyroidism** (↓Ca²⁺, ↑PO₄³⁻, normal Cr!)",
          "**Excess Phosphate Intake:** Phosphate enemas (lethal in infants/Hirschsprung!), cow's milk in young neonates"
        ]
      },
      {
        "group": "Massive Cellular Shift / Breakdown",
        "items": [
          "**Tumour Lysis Syndrome (TLS)**, **Rhabdomyolysis**, **Massive Haemolysis**, **Severe Acidosis (DKA)**",
          "**Vitamin D Intoxication** (↑Ca²⁺ + ↑PO₄³⁻ + suppressed PTH)"
        ]
      }
    ],
    "keyTests": "U&E/Cr, Ionised Ca²⁺, PTH, 25(OH)D, CK, LDH, Uric Acid, ECG (prolonged QTc from secondary hypocalcaemia).",
    "redFlags": "Hypocalcaemic seizures/tetany/laryngospasm, AKI/oliguria, or Ca × PO₄ product >4.5–5.5 mmol²/L² (metastatic calcification — needs phosphate binders / dialysis in severe AKI/TLS!).",
    "relatedView": "specialty-emergencies",
    "relatedSpec": "nephrology",
    "ref": "SA Paediatric STG Ch. 6 & Ch. 7"
  },
  {
    "id": "lab-hypoalbuminaemia",
    "title": "Hypoalbuminaemia (Low Albumin < 30–35 g/L)",
    "category": "Metabolic & Liver",
    "aliases": [
      "hypoalbuminaemia",
      "hypoalbuminemia",
      "low albumin",
      "low protein",
      "corrected calcium albumin"
    ],
    "summary": "Albumin is a **negative acute-phase reactant** (drops fast in sepsis/inflammation!). Always **correct total Calcium** (`Corr Ca = Ca + 0.02 × (40 − Albumin)`) and separate **urinary loss, GI loss, malnutrition, vs impaired liver synthesis**.",
    "causes": [
      {
        "group": "Increased Loss (Renal, GI, Skin)",
        "items": [
          "**Nephrotic Syndrome:** massive proteinuria (UPCR >200 mg/mmol), Albumin <25 g/L, ↑cholesterol",
          "**Protein-Losing Enteropathy (PLE):** low albumin + low globulins/IgG + lymphopenia (IBD, coeliac, lymphangiectasia, Fontan/constrictive pericarditis)",
          "**Severe Burns** & **Capillary Leak (Sepsis / Dengue / MIS-C)**"
        ]
      },
      {
        "group": "Decreased Synthesis",
        "items": [
          "**Kwashiorkor / SAM** (nutritional + inflammatory — note: albumin alone does NOT diagnose SAM; use WHZ/MUAC/oedema!)",
          "**Chronic Liver Disease / Cirrhosis / PALF** (paired with ↑INR & ↓urea — albumin has a 21-day half-life so drops more in chronic than hyperacute liver failure!)"
        ]
      }
    ],
    "keyTests": "Urine dipstick + UPCR, LFTs + INR, Total Protein (Globulins), CRP, FBC (lymphocytes), Stool α1-antitrypsin (if PLE suspected), Ionised Ca²⁺.",
    "redFlags": "Albumin <15–20 g/L in Nephrotic Syndrome carries high risk of **thrombosis (renal vein/sagittal sinus)**, **SBP**, and **hypovolaemic shock**.",
    "relatedView": "specialty-emergencies",
    "relatedSpec": "nephrology",
    "ref": "SA Paediatric STG Ch. 6 & Nelson 22e"
  },
  {
    "id": "lab-respiratory-acidosis-alkalosis",
    "title": "Respiratory Acidosis (↑PaCO₂) & Respiratory Alkalosis (↓PaCO₂)",
    "category": "Electrolytes & Acid-Base",
    "aliases": [
      "respiratory acidosis",
      "respiratory alkalosis",
      "high pco2",
      "high paco2",
      "hypercapnia",
      "low pco2",
      "hypocapnia",
      "co2 retention"
    ],
    "summary": "Remember **Highveld (Johannesburg) baseline PaCO₂ is ~33–35 mmHg (4.4–4.7 kPa)**! In severe asthma or bronchiolitis, a **'normal' or rising PaCO₂ (>40–45 mmHg / >5.5–6.0 kPa) is an impending respiratory arrest red flag!**",
    "causes": [
      {
        "group": "Respiratory Acidosis (↑PaCO₂ — Hypoventilation / Pump Failure)",
        "items": [
          "**Impending Airway/Pulmonary Exhaustion:** Severe acute asthma, severe bronchiolitis, severe pneumonia/ARDS, BPD (chronic — compensated with ↑HCO₃⁻!)",
          "**Upper Airway Obstruction:** Severe croup, epiglottitis, foreign body, laryngomalacia/OSA",
          "**CNS / Neuromuscular Pump Failure:** Opioid/benzo overdose, status epilepticus, raised ICP, **GBS / SMA / DMD / Botulism**, severe kyphoscoliosis"
        ]
      },
      {
        "group": "Respiratory Alkalosis (↓PaCO₂ — Hyperventilation)",
        "items": [
          "**Early Sepsis / Fever**, **Hypoxia** (pneumonia, PE, heart failure, severe anaemia)",
          "**Early Salicylate (Aspirin) Toxicity** (mixed respiratory alkalosis + HAGMA!)",
          "**Liver Failure / Hyperammonaemia** (direct brainstem stimulation!), **CNS lesion**, **Anxiety / Pain**, **Excessive mechanical ventilation**"
        ]
      }
    ],
    "keyTests": "ABG/VBG (check pH, PaCO₂, HCO₃⁻, PaO₂, Lactate), SpO₂, CXR, Electrolytes (K⁺, PO₄³⁻, Mg²⁺), Toxicology/Salicylate level if mixed HAGMA + respiratory alkalosis.",
    "redFlags": "Rising PaCO₂ with falling pH (<7.25) and drowsiness/exhaustion = **prepare urgent intubation/ventilatory support** (or CPAP/BiPAP/HFNC escalation).",
    "relatedView": "blood-gas",
    "relatedSpec": "icu",
    "ref": "SA Highveld Blood Gas Lab & SA Paediatric STG Ch. 23"
  }
];
