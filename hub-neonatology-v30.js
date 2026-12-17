/* Mayat Study Hub v30.0 — South African STG Ch. 19 (Mar 2026) First Neonatology Dataset */
window.HUB_NEONATOLOGY_V30 = {
  "meta": {
    "version": "v30.0",
    "authority": "SA Paediatric Hospital Level STGs & EML (5th Ed, Updated March 2026) — Chapter 19: Prematurity and Neonatal Conditions",
    "secondaryRef": "Gomella's Neonatology (8th Ed.) — Pathophysiology, Procedures & On-Call Frameworks (Never overrides SA STG)",
    "unitStandard": "South African SI units first (mmol/L, µmol/L, kPa); US units in parentheses only for textbook cross-reference"
  },
  "conditions": [
    {
      "id": "neo-jaundice",
      "title": "Neonatal Jaundice (Unconjugated & Conjugated Hyperbilirubinaemia)",
      "stgRef": "SA STG Ch. 19.2.1 (P58)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Haematology / Hepatobiliary",
      "keywords": [
        "jaundice",
        "bilirubin",
        "tsb",
        "phototherapy",
        "exchange transfusion",
        "kernicterus",
        "abo",
        "rhesus",
        "g6pd",
        "cholestasis",
        "biliary atresia",
        "horn"
      ],
      "overview": {
        "standard": "Yellow discolouration of skin and mucous membranes from hyperbilirubinaemia [SA STG]. Distinguish physiological jaundice (onset >24–36h, peak <275 µmol/L in term, rise ≤85 µmol/L/24h or ≤17 µmol/L/hr, resolves ≤10d term / ≤14d preterm) from pathological jaundice (onset <24h, prolonged >14d term / >21d preterm, conjugated >20% of total or ≥30 µmol/L, or rapid rise >17 µmol/L/hr) [SA STG].",
        "deepDive": "Unconjugated bilirubin is lipid-soluble and crosses an immature or damaged blood-brain barrier (especially with hypoxia, acidosis, hypoglycaemia, hypothermia, hypoalbuminaemia, prematurity, or sepsis), causing acute bilirubin encephalopathy and kernicterus (basal ganglia/globus pallidus, subthalamic nuclei, brainstem auditory nuclei) [SA STG] [Gomella's]. Conjugated hyperbilirubinaemia (≥30 µmol/L or >20% total) is ALWAYS pathological and demands urgent exclusion of biliary atresia before 60 days of life (Kasai portoenterostomy window) [SA STG]."
      },
      "pathophysiology": {
        "standard": "Haem catabolism via haem oxygenase produces biliverdin → unconjugated bilirubin, bound to albumin for hepatic uptake (ligandin) and UGT1A1 conjugation to water-soluble bilirubin diglucuronide excreted in bile [Gomella's]. Neonates have higher RBC mass/shorter RBC lifespan (70–90d), immature hepatic UGT1A1 activity, and increased enterohepatic circulation via intestinal β-glucuronidase [Gomella's].",
        "deepDive": "Three mechanisms drive unconjugated hyperbilirubinaemia: (1) Overproduction/haemolysis (Rh isoimmunisation, ABO incompatibility, G6PD deficiency, hereditary spherocytosis, cephalohaematoma/subgaleal bleed, polycythaemia, sepsis); (2) Defective conjugation (prematurity, hypothyroidism, Crigler-Najjar/Gilbert, asphyxia/hypoglycaemia); (3) Enhanced enterohepatic circulation (breastfeeding-associated dehydration/delayed meconium passage, intestinal obstruction) [SA STG] [Gomella's]. Phototherapy (400–500 nm blue-green light) converts Z,Z-bilirubin into water-soluble photoisomers (lumirubin — irreversible structural isomerisation, primary excretion route) and configurational isomers excreted in bile/urine without hepatic conjugation [Gomella's]."
      },
      "presentation": {
        "standard": "Cephalocaudal progression of jaundice (face → trunk → extremities), but visual assessment is unreliable — always measure Total Serum Bilirubin (TSB) [SA STG]. Conjugated jaundice presents after week 2 with green-yellow skin, dark bile-stained urine, pale acholic stools, and hepatomegaly [SA STG].",
        "deepDive": "Acute Bilirubin Encephalopathy (ABE) progresses through Phase 1 (lethargy, hypotonia, poor suck — reversible), Phase 2 (hypertonia, opisthotonus/retrocollis, high-pitched cry, fever — urgent exchange), and Phase 3 (hypotonic coma, apnoea, seizures, death) [Gomella's]. Note: skin colour during phototherapy NEVER reflects TSB level or treatment efficacy [SA STG]."
      },
      "investigations": {
        "standard": "[SA STG First] Total and conjugated serum bilirubin (TSB in µmol/L), maternal and infant blood group & Rh, Direct Coombs Test (DAT), FBC + reticulocyte count + peripheral smear (haemolysis), blood glucose, and sepsis workup if unwell [SA STG]. For prolonged jaundice (>14d term / >21d preterm): split bilirubin, TSH/fT4, urine MCS, G6PD screen, and stool colour check [SA STG].",
        "deepDive": "[SA STG First] For conjugated hyperbilirubinaemia (≥30 µmol/L or >20% total): LFTs (GGT, ALP, ALT, AST), INR/PT, albumin, TORCH/syphilis serology (RPR), HIV PCR, urine reducing substances (galactosaemia), fasting abdominal ultrasound (triangular cord sign / gallbladder), and early hepatology/paediatric surgery referral for HIDA/intraoperative cholangiogram [SA STG] [Gomella's]."
      },
      "management": {
        "standard": "[SA STG First] Plot TSB (µmol/L) against postnatal age (hours) and gestation/birthweight on the SA STG Ch. 19 chart (Horn et al., SAMJ 2006) [SA STG]. Start phototherapy (400–500 nm fluorescent/LED, ≤45 cm above infant, eyes covered, undressed, check irradiance every 200–300h) [SA STG]. Maintain thermoneutrality, hydration, and frequent feeds; correct hypoxia, hypoglycaemia, hypothermia, acidosis, and anaemia [SA STG].",
        "deepDive": "[SA STG First] Escalate to intensive phototherapy and prepare for double-volume exchange transfusion (160 mL/kg) if TSB reaches exchange threshold or signs of ABE appear [SA STG]. In confirmed Rh or ABO haemolysis (DAT positive) with TSB rising >17 µmol/L/hr despite intensive phototherapy or approaching exchange: administer IVIG (in consultation with specialist) [SA STG]. Rh-negative mothers of Rh-positive babies require Anti-D IM within 72h of delivery [SA STG]."
      },
      "dosing": {
        "standard": "[SA STG First] • IVIG (Rh/ABO haemolysis, DAT+, rising >17 µmol/L/hr or near exchange): 500 mg/kg IV over 1 hour; may repeat once after 6–8 hours (specialist consult) [SA STG].\n• Maternal Anti-D immunoglobulin: 100 mcg IM within 72 hours of birth [SA STG].\n• Exchange transfusion volume: 2 × blood volume (2 × 80 mL/kg = 160 mL/kg) O-negative or crossmatched irradiated/leucodepleted blood [SA STG] [Gomella's].",
        "deepDive": "Check TSB 4–6 hourly on intensive phototherapy (or 2–4 hourly if approaching exchange). Stop phototherapy when TSB falls safely below treatment line (typically ≥50 µmol/L below threshold); check rebound TSB 12–24h later in haemolytic/preterm infants [SA STG] [Gomella's]. For conjugated cholestasis: fat-soluble vitamins (A, D, E, K) and MCT-enriched formula under specialist guidance [SA STG]."
      },
      "redFlags": [
        "Jaundice within the first 24 hours of life (ALWAYS pathological — exclude Rh/ABO haemolysis, G6PD, congenital infection) [SA STG]",
        "Rate of TSB rise >17 µmol/L/hour or >85 µmol/L/24 hours [SA STG]",
        "Any neurological sign of Acute Bilirubin Encephalopathy (opisthotonus, high-pitched cry, lethargy, seizures) → IMMEDIATE exchange transfusion regardless of TSB [SA STG]",
        "Pale acholic stools or conjugated bilirubin ≥30 µmol/L (>20% total) → urgent biliary atresia workup [SA STG]"
      ],
      "quickGuide": [
        "SI Units ONLY: 17.1 µmol/L = 1 mg/dL (275 µmol/L ≈ 16 mg/dL; 340 µmol/L ≈ 20 mg/dL)",
        "Pathological if: <24h, >14d term (>21d preterm), conjugated ≥30 µmol/L or >20%, rise >17 µmol/L/hr [SA STG]",
        "IVIG 500 mg/kg IV over 1h (repeat once at 6–8h) for DAT+ Rh/ABO haemolysis rising >17 µmol/L/hr [SA STG]",
        "Phototherapy distance ≤45 cm, wavelength 400–500 nm, eyes shielded; never judge TSB by skin colour on phototherapy [SA STG]"
      ],
      "recall": [
        {
          "q": "A 16-hour-old term infant (O-positive mother, A-positive baby, DAT+) has TSB 245 µmol/L rising at 22 µmol/L/hr despite intensive phototherapy. What SA STG medication reduces need for exchange transfusion?",
          "a": "IV Immunoglobulin (IVIG) 500 mg/kg IV over 1 hour (may repeat once after 6–8 hours in specialist consultation) [SA STG Ch. 19.2.1]."
        },
        {
          "q": "What two conjugated bilirubin cutoffs define pathological conjugated hyperbilirubinaemia in SA STG Ch. 19?",
          "a": "Conjugated bilirubin ≥30 µmol/L OR >20% of total serum bilirubin [SA STG Ch. 19.2.1]."
        }
      ]
    },
    {
      "id": "neo-rds",
      "title": "Respiratory Distress Syndrome (RDS / Surfactant Deficiency)",
      "stgRef": "SA STG Ch. 19.2.2 (P22.0)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Respiratory",
      "keywords": [
        "rds",
        "surfactant",
        "hmd",
        "cpap",
        "lisa",
        "insure",
        "preterm",
        "grunting",
        "ground glass",
        "beractant",
        "poractant"
      ],
      "overview": {
        "standard": "Pulmonary surfactant deficiency primarily affecting preterm infants (<34 weeks, inversely proportional to GA) and infants of diabetic mothers [SA STG]. Presents immediately or within hours of birth with ≥2 signs of respiratory distress: tachypnoea ≥60/min, expiratory grunting, intercostal/sternal retractions, and central cyanosis in room air [SA STG].",
        "deepDive": "Type II pneumocytes begin producing surfactant (dipalmitoylphosphatidylcholine + SP-A/B/C/D) around 24 weeks, maturing after 34–35 weeks. Surfactant lowers alveolar surface tension (Laplace's law: P = 2T/r), preventing end-expiratory collapse. Without it, diffuse microatelectasis causes V/Q mismatch, intrapulmonary right-to-left shunting, hypoxaemia, hypercapnia, pulmonary vasoconstriction, and hyaline membrane formation [Gomella's]."
      },
      "pathophysiology": {
        "standard": "Insufficient surfactant increases alveolar surface tension → diffuse alveolar collapse at end-expiration → reduced FRC and compliance → high work of breathing, grunting (auto-PEEP via partial glottic closure), hypoxaemia, and respiratory acidosis [Gomella's].",
        "deepDive": "Hypoxaemia and acidosis induce pulmonary arteriolar vasoconstriction (raising PVR → right-to-left shunting across PDA/PFO). Capillary endothelial damage leaks plasma proteins into alveoli, which inactivate remaining surfactant and form eosinophilic hyaline membranes. Antenatal corticosteroids (betamethasone/dexamethasone) accelerate Type II pneumocyte maturation and lung fluid clearance [Gomella's]."
      },
      "presentation": {
        "standard": "Onset at birth or within 4 hours: tachypnoea (≥60/min), nasal flaring, expiratory grunting, subcostal/intercostal/sternal recessions, and cyanosis [SA STG]. Worsens over 24–48h if untreated, then improves around 48–72h with diuresis and endogenous surfactant production [Gomella's].",
        "deepDive": "Auscultation reveals reduced air entry bilaterally with fine crackles. Rapid deterioration or sudden asymmetry suggests tension pneumothorax, pulmonary haemorrhage, PDA shunting, or congenital pneumonia (especially GBS — radiographically indistinguishable from RDS) [SA STG] [Gomella's]."
      },
      "investigations": {
        "standard": "[SA STG First] Chest X-ray (low lung volumes, diffuse reticulogranular 'ground-glass' appearance, air bronchograms, blurred cardiac/diaphragmatic borders), blood gas (kPa/mmHg), preductal SpO2, haematocrit, blood glucose, temperature, and blood culture (cannot exclude GBS pneumonia clinically/radiographically) [SA STG].",
        "deepDive": "[SA STG First] Echocardiography if available to exclude congenital heart disease and assess PDA/PPHN [SA STG]. Monitor preductal SpO2 target 90–95% (avoid hyperoxia >95% in preterms to prevent ROP) and PaO2 8.0–10.5 kPa (60–80 mmHg) [SA STG]."
      },
      "management": {
        "standard": "[SA STG First] Admit to neonatal high care/NICU; minimal handling; thermoneutral environment (room 26–28°C, skin 36.5–37.5°C); prone positioning if non-intubated [SA STG]. Mild RDS: nasal CPAP 4–6 cmH2O [SA STG]. Moderate RDS: early rescue surfactant via INSURE ('in-out' intubation + CPAP) or LISA (size 8 feeding tube on CPAP over 5 min if competent) [SA STG]. Severe RDS: intubate, give surfactant, and mechanically ventilate (or INSURE → nCPAP if ventilator unavailable) [SA STG].",
        "deepDive": "[SA STG First] Target preductal SpO2 90–95%, PaO2 8.0–10.5 kPa (60–80 mmHg), PaCO2 <7.3 kPa (55 mmHg) [SA STG]. Start empiric sepsis antibiotics (Ampicillin + Gentamicin) while cultures pending because congenital GBS pneumonia mimics RDS [SA STG]. Transfuse PRBC 10–15 mL/kg over 3–4h per SA STG Harrison et al. (SAMJ 2013) restrictive preterm thresholds; give NaHCO3 4.2% ONLY if pH ≤7.0 persists after optimising ventilation, perfusion, and Hb [SA STG]."
      },
      "dosing": {
        "standard": "[SA STG First] • Nasal CPAP: 4–6 cmH2O (titrate FiO2 for SpO2 90–95%) [SA STG].\n• Surfactant (specialist consult): Poractant alfa (Curosurf) 100–200 mg/kg (1.25–2.5 mL/kg) OR Beractant (Survanta) 100 mg/kg (4 mL/kg) endotracheally via INSURE/LISA/ETT [SA STG / Local SA NICU formulary — verify stock concentration].\n• Metabolic acidosis (ONLY if pH ≤7.0 refractory to ventilation/volume): Sodium bicarbonate 4.2% IV (1 mmol = 2 mL); mmol = Base Excess × 0.3 × weight (kg); give ½ correction slowly; NEVER mix with Ca++ [SA STG].",
        "deepDive": "PRBC transfusion: 10–15 mL/kg IV over 3–4 hours if below SA STG restrictive preterm threshold [SA STG]. Start Caffeine citrate (20 mg/kg load, 5 mg/kg/day maintenance) in preterms <32 wks / <1500 g to prevent apnoea and facilitate extubation [SA STG]."
      },
      "redFlags": [
        "Sudden desaturation, bradycardia, shifted apex/mediastinum, asymmetric chest rise → Tension pneumothorax (transilluminate + immediate needle thoracocentesis 2nd ICS MCL) [SA STG]",
        "Pink frothy ETT secretions + acute desaturation + drop in Hb → Pulmonary haemorrhage (increase PEEP, suction gently, check PDA/coags/PRBC)",
        "SpO2 persistently >95% on supplemental O2 in preterm → high risk of Retinopathy of Prematurity (ROP) [SA STG]"
      ],
      "quickGuide": [
        "Target SpO2 90–95% (PaO2 8.0–10.5 kPa / 60–80 mmHg) [SA STG]",
        "Mild RDS: nCPAP 4–6 cmH2O; Moderate: INSURE or LISA (size 8 tube over 5 min) → nCPAP; Severe: Intubate + Surfactant + IPPV [SA STG]",
        "Always cover empirically for GBS pneumonia (Ampicillin + Gentamicin) until blood cultures negative [SA STG]",
        "NaHCO3 4.2% ONLY if pH ≤7.0 refractory to ventilation & perfusion; NEVER infuse with calcium [SA STG]"
      ],
      "recall": [
        {
          "q": "What is the target preductal SpO2 range for a preterm neonate with RDS in SA STG Ch. 19?",
          "a": "90–95% (PaO2 8.0–10.5 kPa / 60–80 mmHg) to prevent both hypoxia and ROP [SA STG Ch. 19.2.2]."
        },
        {
          "q": "How is LISA surfactant administered per SA STG Ch. 19.2.2?",
          "a": "While the baby remains on nasal CPAP, a size 8 feeding tube is passed into the trachea and surfactant is administered slowly over 5 minutes by a competent clinician [SA STG Ch. 19.2.2]."
        }
      ]
    },
    {
      "id": "neo-ttn-mas",
      "title": "Transient Tachypnoea of the Newborn (TTN) & Meconium Aspiration Syndrome (MAS)",
      "stgRef": "SA STG Ch. 19.2.2 (P22.1 / P24.0)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Respiratory",
      "keywords": [
        "ttn",
        "mas",
        "meconium",
        "pphn",
        "transient tachypnoea",
        "caesarean",
        "wet lung",
        "air leak"
      ],
      "overview": {
        "standard": "TTN ('wet lung') is delayed clearance of foetal lung fluid, typically in term/late-preterm infants delivered by elective caesarean section without labour, resolving within 24–72h [SA STG] [Gomella's]. MAS occurs in term/post-term infants who aspirate meconium-stained amniotic fluid, causing airway obstruction, chemical pneumonitis, surfactant inactivation, air leaks, and PPHN [SA STG] [Gomella's].",
        "deepDive": "During labour, catecholamine surges switch foetal pulmonary epithelial Na+ channels (ENaC) from Cl- secretion to Na+ reabsorption, clearing alveolar fluid into lymphatics. Absent labour (elective CS) leaves fluid in alveoli/interstitium (TTN). In MAS, intrauterine hypoxia stimulates gasping and meconium passage; meconium causes ball-valve partial obstruction (hyperinflation/pneumothorax), complete obstruction (atelectasis), sterile chemical pneumonitis, and direct surfactant inactivation [Gomella's]."
      },
      "pathophysiology": {
        "standard": "TTN: retained interstitial/alveolar fluid reduces lung compliance → tachypnoea without severe hypoxaemia [Gomella's]. MAS: mechanical ball-valve obstruction + chemical inflammation + surfactant inactivation → severe V/Q mismatch, air trapping, pneumothorax, and persistent pulmonary hypertension of the newborn (PPHN) [Gomella's].",
        "deepDive": "In MAS-associated PPHN, hypoxia and acidosis keep pulmonary vascular resistance (PVR) suprasystemic, causing right-to-left shunting across the PDA (pre- vs post-ductal SpO2 difference >5–10%) and PFO, producing refractory labile hypoxaemia [Gomella's]."
      },
      "presentation": {
        "standard": "TTN: early tachypnoea (60–100/min), mild grunting/recessions, minimal O2 need (FiO2 <0.40), benign course resolving in 48–72h [Gomella's]. MAS: meconium-stained skin/nails/cord, barrel-shaped chest, coarse crackles, severe respiratory distress, cyanosis, and labile SpO2 [SA STG] [Gomella's].",
        "deepDive": "TTN is a diagnosis of exclusion — if distress worsens after 6 hours or FiO2 >0.40 is required, suspect sepsis, RDS, CHD, or pneumothorax [SA STG]. In MAS, check preductal (right hand) vs postductal (foot) SpO2 to detect ductal right-to-left shunting (PPHN) [Gomella's]."
      },
      "investigations": {
        "standard": "[SA STG First] CXR: TTN shows hyperinflation, perihilar streaky opacities, fluid in horizontal fissure, flattened diaphragms; MAS shows patchy asymmetric coarse infiltrates, hyperinflation, atelectasis, and air leaks (pneumothorax/pneumomediastinum) [Gomella's]. Blood gas (kPa/mmHg), pre/postductal SpO2, blood glucose, haematocrit, blood culture [SA STG].",
        "deepDive": "[SA STG First] Echocardiography in severe MAS to assess tricuspid regurgitation jet (RVSP), ventricular function, and shunting across PDA/PFO (PPHN vs cyanotic CHD) [SA STG] [Gomella's]."
      },
      "management": {
        "standard": "[SA STG First] Delivery room: routine endotracheal suctioning for meconium-stained non-vigorous newborns is NO LONGER recommended — initiate standard resuscitation/PPV immediately [SA STG 19.1]. TTN: supportive O2/nCPAP to keep SpO2 90–95%, thermoneutrality, IV fluids if RR >60–70/min [SA STG]. MAS: O2/CPAP/ventilation (avoid high PEEP if air trapping), empiric antibiotics (Ampicillin + Gentamicin), surfactant if severe RDS-like inactivation, minimal handling [SA STG] [Gomella's].",
        "deepDive": "[SA STG First] For MAS with PPHN: maintain normothermia, normoglycaemia (2.6–6.8 mmol/L), normal pH (7.35–7.45), normocalcaemia, Hct ≥40%, systemic BP support (Dopamine 5–15 mcg/kg/min), and early tertiary referral for inhaled nitric oxide (iNO) / HFOV [SA STG] [Gomella's]."
      },
      "dosing": {
        "standard": "[SA STG First] • Empiric antibiotics (MAS / unexcluded pneumonia): Ampicillin 50 mg/kg IV q8h (>34 wks) + Gentamicin 5 mg/kg IV q24h (≥32 wks, wk 1) [SA STG].\n• Inotrope if hypotensive: Dopamine 5–15 mcg/kg/min IV infusion [SA STG].",
        "deepDive": "Avoid aggressive hyperventilation (PaCO2 <4.5 kPa) which causes cerebral vasoconstriction; aim for PaCO2 5.0–6.0 kPa and pH 7.35–7.45 [SA STG] [Gomella's]."
      },
      "redFlags": [
        "Preductal (right hand) SpO2 >5–10% higher than postductal (foot) SpO2 → PPHN or duct-dependent left heart lesion",
        "Sudden deterioration in MAS → Pneumothorax (ball-valve air trapping) — urgent decompression [SA STG]",
        "TTN not improving by 24–48h or needing FiO2 >0.40 → Re-evaluate for sepsis, pneumonia, CHD, or metabolic acidosis"
      ],
      "quickGuide": [
        "Do NOT routinely intubate/suction trachea for meconium — start PPV immediately if apnoeic/HR <100 [SA STG 19.1]",
        "TTN CXR: fluid in horizontal fissure + perihilar streaking + hyperinflation; resolves <72h",
        "MAS CXR: patchy asymmetric coarse infiltrates + hyperinflation; high risk of pneumothorax & PPHN"
      ],
      "recall": [
        {
          "q": "Should a non-vigorous term newborn delivered through thick meconium undergo routine endotracheal suctioning before PPV?",
          "a": "No — routine tracheal suctioning is no longer recommended; proceed immediately with standard resuscitation and positive-pressure ventilation if breathing is inadequate or HR <100 bpm [SA STG Ch. 19.1 / RCSA]."
        }
      ]
    },
    {
      "id": "neo-sepsis",
      "title": "Neonatal Septicaemia (Early- & Late-Onset Sepsis)",
      "stgRef": "SA STG Ch. 19.5.2 (P36.9)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Infectious Diseases",
      "keywords": [
        "sepsis",
        "septicaemia",
        "eos",
        "los",
        "gbs",
        "e coli",
        "ampicillin",
        "gentamicin",
        "piperacillin",
        "tazobactam",
        "amikacin",
        "amphotericin",
        "metronidazole",
        "shock"
      ],
      "overview": {
        "standard": "Bacterial or fungal bloodstream invasion in the first 28 days of life, potentially spreading to meninges, lungs, bone, or kidneys [SA STG]. Early-onset sepsis (EOS, <72h) is vertically acquired (GBS, E. coli, Listeria); Late-onset sepsis (LOS, ≥72h) is nosocomial/community acquired (CoNS, S. aureus, Klebsiella, Acinetobacter, Pseudomonas, Candida) [SA STG] [Gomella's].",
        "deepDive": "Neonates have immature innate and adaptive immunity (low complement, reduced neutrophil chemotaxis/reserves, low IgM, and in preterms <32 wks low transplacental IgG). Clinical signs are notoriously non-specific; high index of suspicion and immediate empiric IV antibiotics after blood culture save lives [SA STG] [Gomella's]."
      },
      "pathophysiology": {
        "standard": "Pathogen PAMPs activate TLR-mediated cytokine cascades (TNF-α, IL-1β, IL-6) causing endothelial leak, vasodilation or cold vasoconstricted shock, myocardial depression, DIC, hypoglycaemia, and metabolic acidosis [Gomella's].",
        "deepDive": "In South African NICUs, multidrug-resistant Gram-negatives (ESBL Klebsiella, Acinetobacter baumannii, Serratia) and Candida species are major drivers of LOS mortality — making unit antibiograms, strict hand hygiene, and timely escalation to SA STG 2nd-line therapy critical [SA STG]."
      },
      "presentation": {
        "standard": "Non-specific signs: temperature instability (hypothermia more common than fever in preterms), lethargy, poor feeding, apnoea, tachypnoea, tachycardia, vasomotor mottling/prolonged CRT, abdominal distension, jaundice, petechiae, hypotonia, seizures, hypoglycaemia, or shock [SA STG].",
        "deepDive": "Sclerema neonatorum (waxy, hard skin tightening over buttocks/thighs) is a late ominous sign of severe neonatal sepsis with high mortality [SA STG]. Always evaluate for concurrent meningitis — clinical signs overlap completely [SA STG]."
      },
      "investigations": {
        "standard": "[SA STG First] Blood culture (≥1 mL aerobic bottle before antibiotics — never delay antibiotics if venepuncture fails), CSF microscopy/culture/chemistry (LP when haemodynamically stable), FBC + differential (I:T ratio >0.2, neutropenia, thrombocytopenia), CRP (and procalcitonin if available), blood glucose, blood gas, and CXR if respiratory signs [SA STG].",
        "deepDive": "[SA STG First] Serial CRP at 24–48h has high negative predictive value to support stopping empiric antibiotics at 48–72h if blood culture is negative and infant is clinically well [SA STG]. Check U&E, LFTs, and coagulation screen in septic shock/DIC [SA STG]."
      },
      "management": {
        "standard": "[SA STG First] Admit to neonatal high care/NICU; neutral thermal environment (36.5–37.5°C); IV maintenance fluids; O2 for SpO2 90–95% (PaO2 8.0–10.5 kPa); ventilate if PaCO2 >7.5 kPa (55 mmHg); maintain glucose 2.6–6.8 mmol/L, pH 7.35–7.45, Hct ≥40% [SA STG]. Start 1st-line IV Ampicillin + Gentamicin immediately; escalate to 2nd-line Piperacillin/tazobactam + Amikacin if deteriorating/nosocomial [SA STG].",
        "deepDive": "[SA STG First] Reassess antibiotics at 48–72h with culture results (shorten duration if culture-negative and clinically improved) [SA STG]. Add Amphotericin B deoxycholate if fungal sepsis suspected/proven; add Metronidazole if intra-abdominal/anaerobic sepsis (NOT needed if already on piperacillin/tazobactam + amikacin) [SA STG]. Support BP with Dopamine 5–15 mcg/kg/min if BP <60/40 term or <50/35 preterm (target MAP ≥ GA + 5–10 mmHg) [SA STG]."
      },
      "dosing": {
        "standard": "[SA STG First — Empiric 1st Line (5–7 days)]\n• Gentamicin IV: <32 wks: 5 mg/kg q36h (wk 1); ≥32 wks: 5 mg/kg q24h (wk 1). TDM trough <1 mg/L, peak >8 mg/L [SA STG].\n• Ampicillin IV: ≤34 wks & ≤7d: 50 mg/kg q12h; ≤34 wks & 8–28d: 75 mg/kg q12h; >34 wks & ≤28d: 50 mg/kg q8h [SA STG].\n[SA STG First — Empiric 2nd Line (7 days)]\n• Piperacillin/tazobactam IV: <7d: 50–100 mg/kg q12h; >7d: 50–100 mg/kg q6–8h [SA STG].\n• Amikacin IV: 15 mg/kg q24h (TDM where available) [SA STG].",
        "deepDive": "[SA STG First — Targeted Escalation]\n• Fungal (Candida): Amphotericin B deoxycholate IV 1–1.5 mg/kg/day in 5% dextrose over 4h for 14 days (monitor U&E/K+) [SA STG].\n• Anaerobic (if not on pip-tazo): Metronidazole IV load 15 mg/kg over 60 min, then 7.5 mg/kg q12h (≤4 wks) or q8h (>4 wks) for 10 days [SA STG].\n• Inotrope: Dopamine IV 5–15 mcg/kg/min continuous infusion [SA STG]."
      },
      "redFlags": [
        "Cold extremities, CRT >3s, tachycardia, hypotension (MAP < GA + 5 mmHg), rising lactate → Septic shock (10–20 mL/kg NaCl 0.9% over 5–10 min + Dopamine) [SA STG]",
        "Failure to improve within 48–72h on 1st-line therapy → Escalate to Piperacillin/tazobactam + Amikacin & check LP/unit antibiogram [SA STG]",
        "Thrombocytopenia + prolonged INR/aPTT + bleeding → DIC (FFP 20 mL/kg, platelets, Vitamin K1 1 mg IM) [SA STG]"
      ],
      "quickGuide": [
        "1st-line EOS: Ampicillin (GA/PNA-stratified) + Gentamicin (5 mg/kg q36h if <32w; q24h if ≥32w) [SA STG]",
        "2nd-line / Nosocomial LOS: Piperacillin/tazobactam + Amikacin 15 mg/kg q24h (covers anaerobes — no extra metronidazole needed) [SA STG]",
        "Fungal sepsis: Amphotericin B deoxycholate 1–1.5 mg/kg/day over 4h × 14 days [SA STG]",
        "Target glucose 2.6–6.8 mmol/L, SpO2 90–95%, Hct 40%, MAP ≥ GA + 5–10 mmHg [SA STG]"
      ],
      "recall": [
        {
          "q": "What is the SA STG Ch. 19.5.2 Gentamicin dosing interval in the first week of life for a 29-week preterm vs a 38-week term neonate?",
          "a": "<32 weeks: 5 mg/kg IV every 36 hours; ≥32 weeks: 5 mg/kg IV every 24 hours [SA STG Ch. 19.5.2]."
        },
        {
          "q": "Does a neonate on SA STG 2nd-line Piperacillin/tazobactam + Amikacin need additional Metronidazole for anaerobic cover?",
          "a": "No — SA STG Ch. 19.5.2 explicitly notes that no additional anaerobic cover is needed on piperacillin/tazobactam + amikacin."
        }
      ]
    },
    {
      "id": "neo-meningitis",
      "title": "Neonatal Bacterial Meningitis",
      "stgRef": "SA STG Ch. 19.5.1 (G01)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Infectious Diseases / Neurology",
      "keywords": [
        "meningitis",
        "lp",
        "lumbar puncture",
        "csf",
        "cefotaxime",
        "ampicillin",
        "gbs",
        "e coli",
        "fontanelle"
      ],
      "overview": {
        "standard": "Bacterial infection of the meninges in the first 28 days of life, most commonly caused by Group B β-haemolytic Streptococcus (type III) and E. coli (K1 antigen), or S. epidermidis/S. aureus with neural tube defects or VP shunts [SA STG]. Always consider HIV infection in neonates with meningitis [SA STG].",
        "deepDive": "Up to 25–30% of neonates with bacteraemia have concurrent meningitis, often without a bulging fontanelle or neck stiffness. Delayed CSF sterilisation increases risk of ventriculitis, subdural effusion, cerebral infarction, hydrocephalus, deafness, blindness, and neurodevelopmental disability [SA STG] [Gomella's]."
      },
      "pathophysiology": {
        "standard": "Haematogenous seeding of the choroid plexus and meninges triggers intense subarachnoid inflammation, vasculitis, cerebral oedema, SIADH, and impaired CSF resorption [Gomella's].",
        "deepDive": "Bacterial cell wall lysis releases endotoxin/teichoic acid → microglial cytokine storm → blood-brain barrier breakdown → vasogenic and cytotoxic oedema, venous sinus thrombosis, and focal ischaemic strokes [Gomella's]."
      },
      "presentation": {
        "standard": "Indistinguishable from sepsis: temperature instability, lethargy, irritability, high-pitched cry, poor feeding, vomiting, apnoea, altered consciousness, full/bulging fontanelle (late), and seizures [SA STG].",
        "deepDive": "Neck stiffness is usually ABSENT in neonates. New-onset focal seizures or rising head circumference during treatment suggests ventriculitis, brain abscess, subdural empyema, or post-meningitic hydrocephalus [SA STG] [Gomella's]."
      },
      "investigations": {
        "standard": "[SA STG First] Lumbar puncture: turbid/purulent CSF, protein >1.0 g/L, WCC >6 cells/mm³ (polymorph predominance), CSF glucose <2/3 of paired blood glucose, Gram stain & MCS [SA STG]. Blood culture, FBC, CRP, glucose, U&E (watch for SIADH hyponatraemia), HIV PCR, and cranial ultrasound during treatment [SA STG].",
        "deepDive": "[SA STG First] Defer LP ONLY if the neonate is haemodynamically unstable, has severe respiratory distress, coagulopathy, or focal signs of raised ICP — NEVER delay IV antibiotics for LP [SA STG]. Note: Ceftriaxone is CONTRAINDICATED in neonates (especially hyperbilirubinaemic or receiving IV calcium) — use Cefotaxime [SA STG]."
      },
      "management": {
        "standard": "[SA STG First] Admit to high care/NICU; neutral thermal environment; IV Cefotaxime (21 days) PLUS IV Ampicillin (14 days) [SA STG]. Avoid fluid overload (do not exceed total daily maintenance fluid requirement for age) [SA STG]. Treat seizures per SA STG 19.6.2 (Phenobarbitone) [SA STG]. Perform cranial ultrasound during therapy and arrange neurodevelopmental & audiology follow-up [SA STG].",
        "deepDive": "[SA STG First] Reassess antibiotics at 72–96h with CSF/blood culture results [SA STG]. If no response and cultures negative, consider viral (HSV — aciclovir), fungal (Candida), or resistant nosocomial Gram-negative meningitis (meropenem in specialist consult) [SA STG] [Gomella's]."
      },
      "dosing": {
        "standard": "[SA STG First]\n• Cefotaxime IV (over 30 min) for 21 days:\n  - <32 wks & <14d: 50 mg/kg q12h | 14–28d: 50 mg/kg q8h\n  - ≥32 wks & ≤7d: 50 mg/kg q12h | 8–28d: 50 mg/kg q8h [SA STG]\n• PLUS Ampicillin IV for 14 days:\n  - ≤34 wks & ≤7d: 50 mg/kg q12h | 8–28d: 75 mg/kg q12h\n  - >34 wks & ≤28d: 50 mg/kg q8h [SA STG]",
        "deepDive": "NEVER substitute ceftriaxone for cefotaxime in neonates (risk of fatal calcium-ceftriaxone precipitation in lungs/kidneys and bilirubin displacement from albumin) [SA STG]."
      },
      "redFlags": [
        "Apnoea, bradycardia, bulging tense fontanelle, rapidly rising head circumference → Raised ICP / hydrocephalus / ventriculitis (urgent cranial US & neurosurgery consult) [SA STG]",
        "Hyponatraemia (<130 mmol/L) with low urine output → SIADH (strict fluid restriction to maintenance, monitor Na+ q6–8h) [SA STG]",
        "Never use Ceftriaxone in neonates — ALWAYS use Cefotaxime [SA STG]"
      ],
      "quickGuide": [
        "SA STG CSF criteria: Protein >1.0 g/L, WCC >6 cells/mm³ (PMN), Glucose <2/3 blood glucose [SA STG]",
        "Empiric regimen: Cefotaxime (21 days) + Ampicillin (14 days) — GA/PNA-stratified [SA STG]",
        "Mandatory: Cranial ultrasound during treatment + HIV check + audiology/neurodevelopmental follow-up [SA STG]"
      ],
      "recall": [
        {
          "q": "What are the SA STG Ch. 19.5.1 empiric antibiotics and durations for neonatal bacterial meningitis?",
          "a": "Cefotaxime IV (50 mg/kg/dose GA/PNA-stratified) for 21 days PLUS Ampicillin IV (GA/PNA-stratified) for 14 days [SA STG Ch. 19.5.1]."
        }
      ]
    },
    {
      "id": "neo-hie",
      "title": "Hypoxic-Ischaemic Encephalopathy (HIE) & Therapeutic Hypothermia",
      "stgRef": "SA STG Ch. 19.6.1 (P91.6)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Neurology",
      "keywords": [
        "hie",
        "asphyxia",
        "thompson",
        "cooling",
        "hypothermia",
        "encephalopathy",
        "sarnat",
        "perinatal asphyxia"
      ],
      "overview": {
        "standard": "Brain injury following perinatal hypoxia-ischaemia, staged clinically using the Thompson Score (0–22) for severity and long-term prognostication [SA STG]. Term/near-term infants (≥36 wks, ≥2000 g) with moderate HIE (Stage 2) benefit from therapeutic hypothermia initiated within 6 hours of birth [SA STG].",
        "deepDive": "HIE evolves in two phases: Primary Energy Failure (acute hypoxia → ATP depletion, Na+/K+ pump failure, excitotoxic glutamate influx, cytotoxic oedema) followed by a 1–6 hour Latent Phase (therapeutic window for cooling) and Secondary Energy Failure (6–72h: mitochondrial dysfunction, free radicals, apoptosis, seizures) [Gomella's]."
      },
      "pathophysiology": {
        "standard": "Impaired placental gas exchange causes foetal hypoxaemia, hypercapnia, and lactic acidosis → diving reflex shunts blood to brain/heart/adrenals until cardiovascular decompensation → neuronal necrosis and delayed apoptosis [Gomella's].",
        "deepDive": "Therapeutic hypothermia (33.5–34.5°C for 72h) reduces cerebral metabolic rate by ~5–7% per °C, blunts glutamate excitotoxicity, suppresses free radical/caspase-3 apoptosis, and preserves blood-brain barrier integrity [Gomella's]. Multi-organ injury commonly affects kidneys (ATN), heart (myocardial ischaemia), liver (transaminitis), gut (NEC), and marrow (coagulopathy) [Gomella's]."
      },
      "presentation": {
        "standard": "Low Apgars, delayed onset of respiration, cord/early arterial pH <7.0 or BE ≤-12 to -16 mmol/L, followed by encephalopathy assessed daily with the 9-item SA STG Thompson Score: Limb tone, LOC, Visible fits, Posture, Moro, Grasp, Suck, Respiratory effort, Fontanelle [SA STG].",
        "deepDive": "Thompson Score interpretation: 0 = normal; 1–10 = mild HIE (usually favourable outcome); 11–14 = moderate HIE (high risk, cooling window); ≥15 = severe HIE (high mortality/severe neurodisability). Peak score >15 or persistent score >10 at day 7 predicts poor outcome [SA STG]."
      },
      "investigations": {
        "standard": "[SA STG First] Cord or 1st-hour arterial blood gas (pH, BE, lactate), serial blood glucose (keep 2.6–6.0 mmol/L), FBC/Hct (keep ≥40%), U&E/creatinine, Ca2+/Mg2+, LFTs, coagulation screen, and daily Thompson Score [SA STG].",
        "deepDive": "[SA STG First] Amplitude-integrated EEG (aEEG) if available to monitor background pattern (CNV/DNV vs burst suppression/flat trace) and subclinical seizures; cranial ultrasound (exclude haemorrhage/malformation) and MRI brain at day 5–10 where available [Gomella's]."
      },
      "management": {
        "standard": "[SA STG First] Resuscitate; strictly AVOID hyperthermia; admit to high care/NICU [SA STG]. Mild HIE: nurse at lower range of neutral thermal environment [SA STG]. Moderate HIE (≥36 wks, ≥2000 g, <6h old, no exclusions): whole-body cooling to rectal 33.5–34.5°C (or head cooling 34–35°C) for 72 hours, then slow rewarming at 0.5°C/hr to 36.5–37.0°C [SA STG]. Restrict fluids to 40 mL/kg/day for first 24–48h [SA STG].",
        "deepDive": "[SA STG First — Cooling Exclusions]: (1) BW <2000 g; (2) GA <36 wks; (3) >6h old; (4) Suspected coagulopathy; (5) Life-threatening CHD or PPHN; (6) Major congenital malformation / imperforate anus / lethal chromosomal anomaly; (7) Imminent death [SA STG]. Maintain glucose 2.6–6.0 mmol/L, Hct ≥40%, BP 70/35 term (MAP ≥ GA + 5–10 mmHg), ventilate if PaO2 <8 kPa (60 mmHg) or PaCO2 >7.3 kPa (55 mmHg) [SA STG]."
      },
      "dosing": {
        "standard": "[SA STG First]\n• Fluid restriction: 40 mL/kg/day (first 24–48h) to prevent cerebral oedema [SA STG].\n• Seizures: Phenobarbitone IV 20 mg/kg load over 10 min (see Neonatal Seizures 19.6.2) [SA STG].\n• Hypotension: Dopamine IV 5–15 mcg/kg/min [SA STG].",
        "deepDive": "During therapeutic hypothermia, drug clearance (especially aminoglycosides, phenobarbitone, morphine) is reduced — monitor renal function and drug levels closely [Gomella's]. Rewarm strictly at ≤0.5°C/hr (rapid rewarming causes vasodilation, hypotension, and rebound seizures) [SA STG]."
      },
      "redFlags": [
        "Hyperthermia (>37.5°C) dramatically worsens secondary neuronal death — turn off radiant warmer if cooling candidate [SA STG]",
        "Rapid rewarming (>0.5°C/hr) → hypotension, rebound seizures, hyperkalaemia [SA STG]",
        "Oliguria (<1 mL/kg/hr) + rising creatinine → hypoxic ATN / SIADH (strict 40 mL/kg/day fluid restriction, avoid nephrotoxins) [SA STG]"
      ],
      "quickGuide": [
        "SA STG Cooling Eligibility: ≥36 wks + ≥2000 g + <6h of birth + Moderate HIE (no exclusions) [SA STG]",
        "Target core (rectal) temp: 33.5–34.5°C whole body (34–35°C head) × 72h → rewarm 0.5°C/hr [SA STG]",
        "Fluid restrict to 40 mL/kg/day for first 24–48h; glucose 2.6–6.0 mmol/L; Hct ≥40% [SA STG]",
        "Use built-in SA STG Thompson Score Calculator (0–22) daily"
      ],
      "recall": [
        {
          "q": "What are the SA STG Ch. 19.6.1 target temperature, duration, and rewarming rate for whole-body therapeutic hypothermia?",
          "a": "Rectal temperature 33.5–34.5°C for 72 hours (initiated within 6h of birth in ≥36 wks & ≥2000 g), then rewarm slowly at 0.5°C/hour to 36.5–37.0°C [SA STG Ch. 19.6.1]."
        },
        {
          "q": "What is the SA STG fluid intake target in the first 24–48 hours of HIE?",
          "a": "Restrict total IV fluids to 40 mL/kg/day in the first 24–48 hours to avoid cerebral oedema [SA STG Ch. 19.6.1]."
        }
      ]
    },
    {
      "id": "neo-seizures",
      "title": "Neonatal Seizures",
      "stgRef": "SA STG Ch. 19.6.2 (P90)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Neurology",
      "keywords": [
        "seizures",
        "convulsions",
        "fits",
        "phenobarbitone",
        "midazolam",
        "lidocaine",
        "lignocaine",
        "jitteriness",
        "subtle seizures"
      ],
      "overview": {
        "standard": "Paroxysmal electroclinical events usually secondary to an underlying biochemical disturbance (hypoglycaemia, hypocalcaemia, hypomagnesaemia, hyponatraemia) or acute brain insult (HIE, meningitis, ICH, IEM, NAS, pyridoxine deficiency) [SA STG]. Seizures persist when limbs are gently flexed/held (unlike jitteriness) [SA STG].",
        "deepDive": "Because neonatal cortical myelination and dendritic arborisation are incomplete, generalised tonic-clonic seizures are rare; subtle seizures (ocular deviation, eyelid fluttering, cycling/swimming, lip-smacking, apnoea, autonomic shifts) predominate [SA STG] [Gomella's]."
      },
      "pathophysiology": {
        "standard": "Immature neonatal neurons have high intracellular Cl-, making GABA initially excitatory, alongside abundant NMDA/AMPA glutamate receptors — lowering seizure threshold during hypoxia, hypoglycaemia, or inflammation [Gomella's].",
        "deepDive": "Prolonged seizures deplete cerebral ATP and glucose, worsen lactic acidosis, and cause excitotoxic injury independently of the primary cause — necessitating urgent metabolic correction AND prompt anticonvulsant therapy [Gomella's]."
      },
      "presentation": {
        "standard": "Five SA STG categories: Subtle (tonic eye deviation, swimming arms, cycling legs, eyelid fluttering, chewing/sucking, apnoea, vasomotor shifts), Tonic-clonic, Focal clonic, Myoclonic, and Tonic posturing [SA STG].",
        "deepDive": "Timing clue: Day 1 = HIE, ICH, hypoglycaemia, early hypocalcaemia, GBS meningitis; Days 2–4 = meningitis, hypocalcaemia, IEM, NAS, benign familial; >Day 5 = late hypocalcaemia, meningitis, cortical dysplasia, kernicterus [Gomella's]."
      },
      "investigations": {
        "standard": "[SA STG First] IMMEDIATE bedside blood glucose (exclude <2.6 mmol/L FIRST!), serum Ca2+ (total & ionised), Mg2+, Na+/K+, blood gas, FBC, CRP, blood culture, and LP (meningitis) [SA STG].",
        "deepDive": "[SA STG First] Cranial ultrasound (IVH/parenchymal bleed); if refractory or unexplained: ammonia, lactate, urine organic acids / plasma amino acids (IEM), TORCH/syphilis, and aEEG/EEG [Gomella's]."
      },
      "management": {
        "standard": "[SA STG First] ABCs (airway, O2, cardiorespiratory monitoring), neutral thermal environment, IMMEDIATELY correct hypoglycaemia (<2.6 mmol/L) or hypocalcaemia (<1.8 mmol/L / iCa <0.7 mmol/L) before or alongside anticonvulsants [SA STG]. 1st-line anticonvulsant: Phenobarbitone IV; 2nd-line (refractory, ICU/high-care required): Midazolam IV infusion OR Lidocaine IV (term normothermic) [SA STG].",
        "deepDive": "[SA STG First] Seizures refractory to phenobarbitone require high care/ICU admission as cardiorespiratory support is usually needed [SA STG]. If refractory to standard therapy with no metabolic/structural cause, consider pyridoxine (Vitamin B6) trial under specialist guidance [SA STG] [Gomella's]."
      },
      "dosing": {
        "standard": "[SA STG First]\n• 1st Line — Phenobarbitone IV: Loading 20 mg/kg over 10 min. Refractory: additional 10 mg/kg/dose up to total 40 mg/kg. Maintenance: 4 mg/kg/day IV/oral starting 12–24h after loading [SA STG].\n• 2nd Line — Midazolam IV: Loading 0.05 mg/kg over 10 min, then continuous infusion 0.03–0.3 mg/kg/hour [SA STG].\n• OR 2nd Line (term normothermic neonates) — Lidocaine (lignocaine) IV: Loading 2 mg/kg over 10 min (followed by specialist-directed tapering infusion; ECG monitoring; NEVER combine with phenytoin) [SA STG].",
        "deepDive": "If hypoglycaemic: Dextrose 10% 2.5 mL/kg IV bolus then 6–12 mg/kg/min infusion [SA STG]. If hypocalcaemic with seizures: Calcium gluconate 10% 100–200 mg/kg (1–2 mL/kg) IV diluted 1:1 over 10 min (ECG monitor; correct Mg2+ first with MgSO4 50% 0.25 mL/kg IV if low) [SA STG]."
      },
      "redFlags": [
        "Never give anticonvulsants without checking bedside blood glucose FIRST [SA STG]",
        "Respiratory depression/apnoea after Phenobarbitone or Midazolam → have bag-mask/intubation equipment at bedside [SA STG]",
        "Lidocaine is contraindicated in congenital heart block/arrhythmias and must NEVER be co-administered with phenytoin [SA STG]"
      ],
      "quickGuide": [
        "Seizure vs Jitteriness: Seizures persist on gentle limb flexion & have autonomic/ocular signs [SA STG]",
        "1st-line: Phenobarbitone 20 mg/kg IV over 10 min (+10 mg/kg aliquots up to 40 mg/kg); maint 4 mg/kg/day [SA STG]",
        "2nd-line (ICU): Midazolam 0.05 mg/kg load → 0.03–0.3 mg/kg/hr OR Lidocaine 2 mg/kg load (term normothermic) [SA STG]"
      ],
      "recall": [
        {
          "q": "What is the maximum total loading dose of Phenobarbitone in SA STG Ch. 19.6.2 before escalating to 2nd-line therapy?",
          "a": "40 mg/kg total (initial 20 mg/kg IV over 10 min, plus additional 10 mg/kg doses up to 40 mg/kg) [SA STG Ch. 19.6.2]."
        }
      ]
    },
    {
      "id": "neo-hypoglycaemia",
      "title": "Neonatal Hypoglycaemia & Infant of a Diabetic Mother (IDM)",
      "stgRef": "SA STG Ch. 19.7.2 & 19.7.3 (P70.4 / P70.1)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Metabolic / Endocrine",
      "keywords": [
        "hypoglycaemia",
        "glucose",
        "gir",
        "dextrose",
        "idm",
        "diabetic mother",
        "hyperinsulinism",
        "sga",
        "macrosomia"
      ],
      "overview": {
        "standard": "Defined in SA STG as whole blood glucose <2.6 mmol/L [SA STG]. High-risk groups (preterm, SGA, LGA, IDM, sepsis, asphyxia, hypothermia, polycythaemia, Rh disease) require regular blood glucose screening at least 2-hourly [SA STG].",
        "deepDive": "Persistent or severe neonatal hypoglycaemia (<2.6 mmol/L) causes selective neuronal necrosis in the parieto-occipital cortex and basal ganglia, risking epilepsy and neurodevelopmental impairment. IDMs develop transient hyperinsulinism from maternal hyperglycaemia driving foetal β-cell hyperplasia [Gomella's]."
      },
      "pathophysiology": {
        "standard": "At birth, abrupt cessation of transplacental glucose requires glycogenolysis and gluconeogenesis. Preterm/SGA infants have depleted hepatic glycogen/fat stores; IDMs have hyperinsulinism suppressing glycogenolysis, lipolysis, and ketogenesis (depriving the brain of alternative ketone fuels) [Gomella's].",
        "deepDive": "Infants of diabetic mothers also face macrosomia (birth trauma/shoulder dystocia), delayed surfactant maturation (insulin antagonises cortisol → RDS), polycythaemia/hyperviscosity, hypocalcaemia, hypomagnesaemia, hypertrophic cardiomyopathy (transient septal hypertrophy), and sacral agenesis/CHD [SA STG] [Gomella's]."
      },
      "presentation": {
        "standard": "Often asymptomatic (detected on routine screening). Symptomatic signs: lethargy, poor feeding, hypotonia, jitteriness, irritability, apnoea, respiratory distress, seizures, coma, cardiac failure, metabolic acidosis [SA STG].",
        "deepDive": "High GIR requirement (>12 mg/kg/min) or hypoglycaemia persisting beyond 48–72 hours signals congenital hyperinsulinism, hypopituitarism/adrenal insufficiency, or an inborn error of metabolism (fatty acid oxidation defect, galactosaemia, GSD) [Gomella's]."
      },
      "investigations": {
        "standard": "[SA STG First] Whole blood glucose (heel prick) <2.6 mmol/L — treat immediately and confirm with laboratory plasma glucose if persistent [SA STG]. Screen all at-risk neonates at least 2-hourly [SA STG].",
        "deepDive": "[SA STG First] If persistent/refractory (GIR >12 mg/kg/min): draw a 'critical sample' DURING hypoglycaemia (lab glucose, insulin, C-peptide, cortisol, GH, β-hydroxybutyrate/free fatty acids, lactate, ammonia, acylcarnitine profile, urine ketones) [Gomella's]."
      },
      "management": {
        "standard": "[SA STG First] Determine and treat underlying cause (warm if hypothermic, treat sepsis). Feed enterally (oral/OGT) if asymptomatic and no contraindication [SA STG]. If symptomatic or persistent <2.6 mmol/L: Dextrose 10% IV bolus 2.5 mL/kg (250 mg/kg) — DO NOT REPEAT BOLUS — immediately followed by continuous Dextrose 10% infusion at GIR 6–12 mg/kg/min [SA STG].",
        "deepDive": "[SA STG First] If heel-prick glucose remains <2.6 mmol/L despite 10% dextrose up to 12 mg/kg/min: escalate to Dextrose 15% via CENTRAL line (UVC/PICC) at ≥15 mg/kg/min [SA STG]. Re-check blood glucose 30 min after intervention, then 1–2 hourly until stable ≥2.6 mmol/L [SA STG]. Note: max peripheral dextrose concentration is 12.5%."
      },
      "dosing": {
        "standard": "[SA STG First]\n• IV Bolus: Dextrose 10%, 2.5 mL/kg (250 mg/kg) IV once — DO NOT repeat bolus (causes rebound hyperinsulinism) [SA STG].\n• Continuous Infusion: Dextrose 10% IV at GIR 6–12 mg/kg/min [SA STG].\n• Refractory (<2.6 mmol/L): Dextrose 15% via CENTRAL LINE at ≥15 mg/kg/min [SA STG].\n• SA STG GIR Formula: GIR (mg/kg/min) = (% Dextrose × mL/hr) ÷ (weight kg × 6) [SA STG].",
        "deepDive": "If GIR >12–15 mg/kg/min persists despite central dextrose: specialist consult for glucagon/hydrocortisone/diazoxide workup of congenital hyperinsulinism [Gomella's — Not in SA STG]."
      },
      "redFlags": [
        "DO NOT repeat Dextrose 10% boluses — repeated boluses trigger insulin surges and rebound hypoglycaemia [SA STG]",
        "NEVER infuse >12.5% dextrose via a peripheral IV line (extravasation necrosis) — use UVC/central line for 15% dextrose [SA STG]",
        "Symptomatic hypoglycaemia (seizures/apnoea/coma) → immediate IV bolus + infusion, never wait for lab confirmation [SA STG]"
      ],
      "quickGuide": [
        "SA STG Threshold: Whole blood glucose <2.6 mmol/L [SA STG]",
        "Bolus: Dextrose 10% 2.5 mL/kg IV ONCE (do not repeat) → Infusion GIR 6–12 mg/kg/min [SA STG]",
        "GIR = (% Dex × mL/hr) ÷ (Weight kg × 6); max peripheral Dex = 12.5%; ≥15% needs central line [SA STG]"
      ],
      "recall": [
        {
          "q": "What is the exact SA STG Ch. 19.7.2 IV Dextrose 10% bolus volume for neonatal hypoglycaemia, and why should it not be repeated?",
          "a": "2.5 mL/kg (250 mg/kg) IV ONCE, followed by a continuous infusion at 6–12 mg/kg/min. Do not repeat the bolus because rapid glucose spikes provoke rebound insulin release [SA STG Ch. 19.7.2]."
        }
      ]
    },
    {
      "id": "neo-hypocalcaemia",
      "title": "Neonatal Hypocalcaemia",
      "stgRef": "SA STG Ch. 19.7.1 (P71.1)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Metabolic / Endocrine",
      "keywords": [
        "hypocalcaemia",
        "calcium",
        "calcium gluconate",
        "magnesium",
        "tetany",
        "qtc",
        "digeorge"
      ],
      "overview": {
        "standard": "Total serum calcium <1.8 mmol/L OR ionised calcium <0.7 mmol/L [SA STG]. Divided into Early (<72h: prematurity, RDS, asphyxia, IDM, sepsis) and Late (>72h: maternal hyperparathyroidism, congenital hypoparathyroidism/22q11.2, renal failure, hypomagnesaemia, high-phosphate feeds, Vitamin D deficiency) [SA STG].",
        "deepDive": "Active placental Ca2+ transport peaks in the 3rd trimester; abrupt loss at birth causes physiological nadir at 24–48h before neonatal PTH surges. Preterms, IDMs (maternal hypomagnesaemia suppresses neonatal PTH), and asphyxiated infants (calcitonin surge + acidosis correction) are especially vulnerable [Gomella's]."
      },
      "pathophysiology": {
        "standard": "Low extracellular ionised Ca2+ lowers neuronal Na+ channel activation threshold → neuromuscular hyperexcitability (jitteriness, tetany, laryngospasm, seizures) and prolonged cardiac repolarisation (prolonged QTc) [Gomella's].",
        "deepDive": "Hypomagnesaemia impairs both PTH secretion and end-organ PTH receptor sensitivity — hypocalcaemia will NOT correct until hypomagnesaemia is corrected first [SA STG]."
      },
      "presentation": {
        "standard": "Apnoea, irritability, jitteriness, high-pitched cry, seizures, or prolonged QTc interval on ECG [SA STG].",
        "deepDive": "In late-onset hypocalcaemia (>72h), inspect for 22q11.2 (DiGeorge) features: conotruncal CHD, absent thymic shadow on CXR, dysmorphic facies, palatal anomaly [Gomella's]."
      },
      "investigations": {
        "standard": "[SA STG First] Total serum Ca2+ (<1.8 mmol/L), ionised Ca2+ (<0.7 mmol/L), serum Mg2+, phosphate, albumin, blood glucose, and ECG (QTc) [SA STG].",
        "deepDive": "For persistent/late hypocalcaemia: PTH, 25-OH Vitamin D, maternal Ca2+/PTH, renal function, CXR (thymus), and 22q11.2 FISH/microarray if syndromic [Gomella's]."
      },
      "management": {
        "standard": "[SA STG First] Always check and correct hypomagnesaemia BEFORE administering 10% calcium gluconate [SA STG]. Treat symptomatic hypocalcaemia with IV Calcium gluconate 10% under continuous ECG monitoring (stop if bradycardia <100 bpm) [SA STG].",
        "deepDive": "[SA STG First] Extravasation of IV calcium causes severe tissue necrosis — verify line patency before every dose and NEVER infuse in the same line as sodium bicarbonate or phosphate [SA STG]."
      },
      "dosing": {
        "standard": "[SA STG First]\n• Symptomatic hypocalcaemia: Calcium gluconate 10% IV, 100–200 mg/kg/dose (1–2 mL/kg/dose) 6–8 hourly [SA STG].\n• Acute hypocalcaemia with seizures: Calcium gluconate 10% IV infusion, 100–200 mg/kg (1–2 mL/kg) diluted 1:1 with 5% dextrose or NaCl 0.9%, over 10 minutes; repeat in 15 min if necessary [SA STG].\n• Hypomagnesaemia (correct BEFORE calcium): Magnesium sulphate 50% IV, 0.25 mL/kg [SA STG].\n• Conversion: 1 mL Calcium gluconate 10% = 100 mg = 10 mg elemental Ca = 0.23 mmol Ca [SA STG].",
        "deepDive": "Dilute MgSO4 appropriately and infuse slowly with cardiorespiratory monitoring; monitor serum Ca2+ and Mg2+ until deficits resolve [SA STG]."
      },
      "redFlags": [
        "Bradycardia or arrhythmia during IV calcium infusion → STOP infusion immediately [SA STG]",
        "Extravasation of IV calcium → severe calcinosis cutis / skin necrosis (use secure IV/central access)",
        "Incompatible with Sodium Bicarbonate (precipitates) [SA STG]"
      ],
      "quickGuide": [
        "SA STG Cutoffs: Total Ca <1.8 mmol/L OR Ionised Ca <0.7 mmol/L [SA STG]",
        "Correct Mg2+ FIRST: MgSO4 50% IV 0.25 mL/kg [SA STG]",
        "Seizures: Calcium gluconate 10% 100–200 mg/kg (1–2 mL/kg) diluted 1:1 IV over 10 min with ECG monitor [SA STG]"
      ],
      "recall": [
        {
          "q": "What electrolyte must be corrected BEFORE administering 10% calcium gluconate in SA STG Ch. 19.7.1, and at what dose?",
          "a": "Hypomagnesaemia — Magnesium sulphate 50% IV, 0.25 mL/kg [SA STG Ch. 19.7.1]."
        }
      ]
    },
    {
      "id": "neo-nec",
      "title": "Necrotising Enterocolitis (NEC)",
      "stgRef": "SA STG Ch. 19.3.1 (P77)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Gastrointestinal / Surgical",
      "keywords": [
        "nec",
        "necrotising enterocolitis",
        "pneumatosis",
        "bells",
        "metronidazole",
        "perforation",
        "pencil drain",
        "bloody stools"
      ],
      "overview": {
        "standard": "Acute ischaemic-inflammatory bowel wall necrosis predominantly affecting preterm infants (risk factors: prematurity, early formula feeding, rapid feed advancement, hypoxia/asphyxia, hypotension/shock, sepsis, PDA, polycythaemia) [SA STG]. Staged by Modified Bell's Criteria (Stage 1A/1B suspected, 2A/2B definite, 3A/3B advanced/perforated) [SA STG].",
        "deepDive": "Exclusive human breastmilk (mother's own milk or donor EBM) is the single strongest protective factor against NEC. Formula feeding lacks secretory IgA, lactoferrin, HMOs, and growth factors, predisposing immature gut mucosa to TLR4-mediated ischaemic necrosis [Gomella's]."
      },
      "pathophysiology": {
        "standard": "Triad of immature intestinal barrier/motility + mucosal ischaemia + abnormal bacterial colonisation → transmural inflammation, gas-forming bacterial invasion of bowel wall (pneumatosis intestinalis), portal venous gas, gangrene, and perforation [Gomella's].",
        "deepDive": "Terminal ileum and proximal colon are most affected (watershed mesenteric perfusion). Translocation of Gram-negative/anaerobic bacteria drives septic shock, metabolic acidosis, thrombocytopenia, and DIC [Gomella's]."
      },
      "presentation": {
        "standard": "Early (non-specific): feeding intolerance, gastric aspirates, bilious vomiting, temperature instability, apnoea, lethargy [SA STG]. Progressive: abdominal distension, ileus, bloody stools, abdominal wall erythema/oedema (cellulitis), tenderness/peritonitis, shock [SA STG].",
        "deepDive": "Modified Bell's Staging: Stage 1A/1B (systemic instability + distension/aspirates ± occult/gross blood; normal/mildly dilated AXR); Stage 2A/2B (definite NEC: pneumatosis intestinalis ± portal venous gas, metabolic acidosis, thrombocytopenia); Stage 3A/3B (hypotension, DIC, peritonitis; 3B = pneumoperitoneum) [SA STG]."
      },
      "investigations": {
        "standard": "[SA STG First] Abdominal X-ray (supine AP + left lateral decubitus or cross-table lateral to detect free air): dilated fixed bowel loops, bowel wall thickening, pneumatosis intestinalis, portal venous gas, pneumoperitoneum [SA STG]. Blood culture (before antibiotics), FBC/platelets, CRP, blood gas (metabolic acidosis), U&E, glucose, coagulation screen [SA STG].",
        "deepDive": "Serial AXRs every 6–8 hours in Stage 2/3 to detect perforation early. Falling platelets, worsening metabolic acidosis, hyponatraemia, and rising lactate are strong markers of bowel necrosis even before free air appears [Gomella's]."
      },
      "management": {
        "standard": "[SA STG First] Nil per mouth (NPO) + large-bore OGT on free drainage/gentle suction (gastric decompression); IV fluids/TPN (replace third-space losses); haemodynamic & respiratory support; blood culture then broad-spectrum IV antibiotics (Ampicillin + Gentamicin + Metronidazole — or Piperacillin/tazobactam + Amikacin if nosocomial) [SA STG]. Early paediatric surgery referral for all confirmed cases [SA STG].",
        "deepDive": "[SA STG First — Pre-Transfer Peritoneal Pencil Drain]: If bowel perforation (Stage 3B) or progressive deterioration requires tertiary transfer for definitive surgery, insert a ~5 mm peritoneal pencil drain in the RLQ/LLQ under sterile local anaesthesia (1.5–2 cm intra-peritoneal, secure with 4-0 suture, collect fluid for MCS, cover with gauze/urine bag) to decompress abdominal compartment syndrome before transport [SA STG Ch. 19.3.1]."
      },
      "dosing": {
        "standard": "[SA STG First — NEC Antibiotics (7 days, adjust to cultures)]\n• Ampicillin IV (GA/PNA-stratified: 50 mg/kg q12h if ≤34w ≤7d; 75 mg/kg q12h if ≤34w 8–28d; 50 mg/kg q8h if >34w)\n• PLUS Gentamicin IV 5 mg/kg once daily (TDM trough <1 mg/L, peak >8 mg/L)\n• PLUS Metronidazole IV load 15 mg/kg over 60 min, then 7.5 mg/kg q12h (<4 wks) or q8h (≥4 wks) [SA STG].\n(If nosocomial / on Piperacillin/tazobactam + Amikacin: no extra Metronidazole needed) [SA STG].",
        "deepDive": "NPO duration: 7–10 days for Stage 2A/2B medical NEC, 10–14 days for Stage 3/surgical NEC; restart slow trophic EBM feeds once clinically resolved [Gomella's]."
      },
      "redFlags": [
        "Pneumoperitoneum (free air on AXR — Rigler sign, football sign, or air under diaphragm on decubitus) → IMMEDIATE surgical emergency / pre-transfer peritoneal pencil drain [SA STG]",
        "Abdominal wall erythema/induration + fixed tender loop + shock/thrombocytopenia → Probable bowel necrosis [SA STG]",
        "Never feed an infant with suspected NEC — keep strictly NPO with OGT decompression [SA STG]"
      ],
      "quickGuide": [
        "Medical NEC: NPO + OGT decompression + IV fluids/TPN + Ampicillin + Gentamicin + Metronidazole (7d) [SA STG]",
        "AXR triad: Pneumatosis intestinalis → Portal venous gas → Pneumoperitoneum (always get decubitus/shoot-through lateral) [SA STG]",
        "Perforation before tertiary transfer: SA STG bedside peritoneal pencil drain (~5 mm, 1.5–2 cm in cavity, 4-0 suture) [SA STG]"
      ],
      "recall": [
        {
          "q": "What are the SA STG Ch. 19.3.1 target Gentamicin trough and peak therapeutic levels?",
          "a": "Trough (immediately pre-dose) <1 mg/L; Peak (1 hour post-infusion/bolus) >8 mg/L [SA STG Ch. 19.3.1]."
        }
      ]
    },
    {
      "id": "neo-pda",
      "title": "Patent Ductus Arteriosus (PDA) in the Newborn",
      "stgRef": "SA STG Ch. 19.3.2 (Q25.0)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Cardiovascular",
      "keywords": [
        "pda",
        "patent ductus",
        "ibuprofen",
        "furosemide",
        "bounding pulses",
        "murmur",
        "preterm"
      ],
      "overview": {
        "standard": "Extra-uterine persistence of the foetal vessel connecting the pulmonary artery to the descending aorta [SA STG]. Risk factors: prematurity, hypoxia, RDS, sepsis, fluid overload, anaemia, PPHN [SA STG]. Observe asymptomatic PDAs; treat haemodynamically significant symptomatic PDAs in consultation with a specialist [SA STG].",
        "deepDive": "In term infants, rising PaO2 and falling PGE2 cause functional ductal closure within 24–48h and anatomical fibrosis by 2–3 weeks. Preterm ductal smooth muscle is less O2-responsive and hypersensitive to circulating PGE2 [Gomella's]."
      },
      "pathophysiology": {
        "standard": "As PVR falls postnatally, left-to-right ductal shunting causes pulmonary overcirculation (pulmonary oedema, worsening ventilation, pulmonary haemorrhage) and diastolic systemic 'steal' (reduced mesenteric/renal/cerebral perfusion → NEC, AKI, IVH) [SA STG] [Gomella's].",
        "deepDive": "Wide pulse pressure (>25 mmHg) and bounding pulses result from rapid diastolic runoff from the aorta into the low-resistance pulmonary circuit. High haematocrit (≥40%) increases blood viscosity and limits left-to-right shunt volume [SA STG] [Gomella's]."
      },
      "presentation": {
        "standard": "Systolic or continuous ('machinery') murmur at upper left sternal border, hyperactive precordium, bounding peripheral pulses, wide pulse pressure, rising O2/ventilator needs, apnoea, or cardiac failure [SA STG].",
        "deepDive": "A large PDA in an ELBW infant may be 'silent' (no murmur) due to laminar flow — suspect when unable to wean off CPAP/ventilator at day 4–7 [Gomella's]."
      },
      "investigations": {
        "standard": "[SA STG First] Echocardiography to confirm PDA, assess haemodynamic significance (LA:Ao ratio >1.4, diastolic flow reversal in descending aorta), and EXCLUDE duct-dependent congenital heart disease before closing [SA STG]. CXR (cardiomegaly, pulmonary plethora), FBC (Hct), U&E/creatinine [SA STG].",
        "deepDive": "NEVER administer ibuprofen/indomethacin without confirming normal intracardiac anatomy on echo — closing a PDA in duct-dependent CHD (e.g. CoA, HLHS, pulmonary atresia) is fatal [SA STG] [Gomella's]."
      },
      "management": {
        "standard": "[SA STG First] Restrict fluids to 80% of maintenance (avoid over-restriction/poor growth); keep Hct ≥40% and Hb ≥13 g/dL; monitor cardiac/renal function and UOP; neutral thermal environment [SA STG]. Specialist-directed oral Ibuprofen for closure in preterms <14 days old; Furosemide if cardiac failure [SA STG].",
        "deepDive": "[SA STG First] Contraindications to Ibuprofen: thrombocytopenia (<50), active bleeding (IVH/GI/pulmonary), NEC/suspected NEC, renal failure/oliguria, severe hyperbilirubinaemia, duct-dependent CHD [SA STG]. Surgical ligation/device closure if refractory to medical therapy [Gomella's]."
      },
      "dosing": {
        "standard": "[SA STG First — Specialist Consult]\n• PDA Closure (<14 days old): Ibuprofen oral — Dose 1: 10 mg/kg; then at 24h: 5 mg/kg; then at 48h: 5 mg/kg (3 doses total) [SA STG].\n• Cardiac failure diuretic: Furosemide IV/oral 1 mg/kg/24 hours [SA STG].",
        "deepDive": "Paracetamol (15 mg/kg q6h × 3 days) is used in some tertiary centres when ibuprofen is contraindicated [Not in SA STG — specialist consult only]."
      },
      "redFlags": [
        "NEVER give ibuprofen without echo excluding duct-dependent CHD [SA STG]",
        "Active IVH, NEC, thrombocytopenia, or renal failure → Ibuprofen CONTRAINDICATED [SA STG]",
        "Pulmonary haemorrhage or refractory heart failure → urgent tertiary cardiology/surgical referral"
      ],
      "quickGuide": [
        "Conservative: Fluid restrict to 80% maintenance + keep Hct ≥40% (Hb ≥13 g/dL) [SA STG]",
        "Medical closure (<14d, echo-confirmed): Oral Ibuprofen 10 mg/kg → 5 mg/kg (24h) → 5 mg/kg (48h) [SA STG]",
        "Cardiac failure: Furosemide 1 mg/kg/24h [SA STG]"
      ],
      "recall": [
        {
          "q": "What is the SA STG Ch. 19.3.2 oral Ibuprofen regimen for PDA closure in a preterm neonate <14 days old?",
          "a": "10 mg/kg first dose, followed 24 hours later by 5 mg/kg, and another 5 mg/kg 24 hours after that (10–5–5 mg/kg q24h) [SA STG Ch. 19.3.2]."
        }
      ]
    },
    {
      "id": "neo-apnoea",
      "title": "Apnoea of Prematurity & Neonatal Apnoea",
      "stgRef": "SA STG Ch. 19.3.4 (P28.3)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Respiratory / Neurology",
      "keywords": [
        "apnoea",
        "apnea",
        "caffeine",
        "caffeine citrate",
        "aminophylline",
        "bradycardia",
        "preterm"
      ],
      "overview": {
        "standard": "Cessation of respiration >20 seconds (with/without cyanosis, pallor, or bradycardia) OR <20 seconds accompanied by cyanosis, pallor, or bradycardia (HR <100 bpm) [SA STG]. In a previously well neonate, new apnoea may be the FIRST sign of serious underlying disease (sepsis, hypoglycaemia, IVH, meningitis, PDA) [SA STG].",
        "deepDive": "Classified as Central (immature brainstem respiratory centre, sepsis, IVH, hypoglycaemia, sedatives), Obstructive (obligate nose breathers — choanal atresia, secretions, neck flexion/extension), Reflex/Vagal (NGT insertion, suctioning, GOR), or Mixed (most common in preterms) [SA STG]."
      },
      "pathophysiology": {
        "standard": "Preterm brainstem chemoreceptors show a blunted ventilatory response to hypercapnia and a paradoxical biphasic response to hypoxia (brief hyperventilation followed by sustained respiratory depression) [Gomella's].",
        "deepDive": "Caffeine (methylxanthine) antagonises inhibitory adenosine A1/A2A receptors in the medullary respiratory centre, increasing CO2 sensitivity, diaphragmatic contractility, and minute ventilation while reducing periodic breathing [Gomella's]."
      },
      "presentation": {
        "standard": "Apnoea of prematurity typically begins on days 2–7 in infants <34 weeks; onset in first 24 hours or in a term infant is NEVER benign apnoea of prematurity — aggressively exclude sepsis, HIE, seizures, CHD, or airway anomaly [SA STG] [Gomella's].",
        "deepDive": "Differentiate from periodic breathing (brief 5–10s pauses without bradycardia or desaturation — benign and requires no treatment) [Gomella's]."
      },
      "investigations": {
        "standard": "[SA STG First] Bedside blood glucose, temperature, SpO2, FBC/Hct (anaemia), CRP, blood culture (± LP if sepsis suspected), electrolytes (Ca2+/Na+), blood gas, and cranial ultrasound if <32 wks or acute onset [SA STG].",
        "deepDive": "Review maternal/neonatal medications (opioids, phenobarbitone, MgSO4) and check airway patency (choanal atresia, neck positioning) [SA STG]."
      },
      "management": {
        "standard": "[SA STG First] Gentle tactile stimulation; clear airway/neutral 'sniffing' head position; bag-mask ventilation if unresponsive; identify and treat underlying cause (sepsis, hypoglycaemia, anaemia, hypothermia) [SA STG]. Pharmacotherapy: Caffeine citrate (oral strongly recommended / IV); Aminophylline only if caffeine unavailable [SA STG]. Add nasal CPAP 4–6 cmH2O if recurrent; refer/ventilate if refractory [SA STG].",
        "deepDive": "[SA STG First] Continue caffeine/aminophylline until the neonate is apnoea-free for 7 consecutive days (typically ~34–35 weeks PMA) [SA STG]."
      },
      "dosing": {
        "standard": "[SA STG First]\n• Caffeine citrate (oral strongly recommended / IV): Loading 20 mg/kg; Maintenance 5 mg/kg every 24 hours starting 24h after loading. (Note: 20 mg caffeine citrate = 10 mg caffeine base) [SA STG].\n• Alternative ONLY if caffeine unavailable — Aminophylline IV/oral: Loading 8 mg/kg (IV over 30 min); Maintenance 1.5–3 mg/kg/dose 8 hourly starting 8h after loading (target blood level 10–12 µg/mL) [SA STG].",
        "deepDive": "Watch for tachycardia (>180 bpm), jitteriness, and feeding intolerance with methylxanthines — hold dose if HR >180–200 bpm and check levels (aminophylline) [Gomella's]."
      },
      "redFlags": [
        "Apnoea in a TERM infant or within the first 24 hours of life → NOT apnoea of prematurity (rule out sepsis, meningitis, HIE, seizures, hypoglycaemia) [SA STG]",
        "Recurrent life-threatening apnoea despite caffeine + nCPAP → Intubate & ventilate / refer [SA STG]"
      ],
      "quickGuide": [
        "Definition: >20s pause OR <20s with bradycardia (<100 bpm), cyanosis, or pallor [SA STG]",
        "1st-line: Caffeine citrate 20 mg/kg load → 5 mg/kg q24h (20 mg citrate = 10 mg base) [SA STG]",
        "Continue until apnoea-free for 7 days [SA STG]"
      ],
      "recall": [
        {
          "q": "What is the SA STG Ch. 19.3.4 Caffeine citrate loading and maintenance dose, and when can it be stopped?",
          "a": "Loading 20 mg/kg (oral preferred or IV), maintenance 5 mg/kg q24h starting 24h later; continue until apnoea-free for 7 days [SA STG Ch. 19.3.4]."
        }
      ]
    },
    {
      "id": "neo-syphilis-pmtct",
      "title": "Early Congenital Syphilis, HIV/PMTCT & Hepatitis B Exposure",
      "stgRef": "SA STG Ch. 19.5.4, 19.5.6 & 19.5.7 (A50.9)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Infectious Diseases / Perinatal",
      "keywords": [
        "syphilis",
        "rpr",
        "penicillin",
        "benzathine",
        "procaine",
        "hiv",
        "pmtct",
        "nevirapine",
        "azt",
        "hepatitis b",
        "hbig"
      ],
      "overview": {
        "standard": "Early congenital syphilis (NOTIFIABLE condition) results from transplacental Treponema pallidum transmission; treat all asymptomatic babies of untreated/partially treated seropositive mothers AND all symptomatic babies [SA STG]. HIV-exposed neonates require birth HIV PCR and risk-stratified ARV prophylaxis per SA National Consolidated HIV Guidelines / SA STG 19.5.6; HBsAg-positive mothers' babies require Hep B vaccine + HBIG at birth [SA STG].",
        "deepDive": "In South Africa, vertical syphilis, HIV, and Hepatitis B prevention are core delivery-room checks on every admission. Maternal syphilis treatment is only adequate if ≥3 weekly doses of Benzathine penicillin were completed ≥30 days before delivery [SA STG]."
      },
      "pathophysiology": {
        "standard": "Spirochaetes cross the placenta from any trimester, causing obliterative endarteritis, placentomegaly (large pale greasy placenta), hepatosplenomegaly, metaphysitis/periostitis, pneumonia alba, and neurosyphilis [SA STG] [Gomella's].",
        "deepDive": "Infants born to mothers with high HIV viral load (>50–1000 copies/mL) or late ART initiation carry elevated vertical transmission risk, requiring dual prophylaxis (NVP + AZT) and immediate birth PCR [SA STG]."
      },
      "presentation": {
        "standard": "Congenital syphilis: often asymptomatic at birth; symptomatic signs within 3 months include snuffles (bloodstained mucopurulent rhinitis), palmar-plantar bullous rash/desquamation, hepatosplenomegaly, jaundice, oedema/nephrosis, anaemia/thrombocytopenia, pseudoparalysis (Parrot's), hydrops, pneumonia alba [SA STG].",
        "deepDive": "Long-bone X-ray shows translucent metaphyseal bands, Wimberger sign (medial proximal tibial erosion), osteochondritis, and periostitis [SA STG]."
      },
      "investigations": {
        "standard": "[SA STG First] Syphilis: paired maternal & infant RPR/VDRL (infant titre ≥4-fold higher than maternal confirms infection), long-bone X-rays, FBC, LFTs, CSF VDRL/cell count if symptomatic [SA STG]. HIV: birth HIV DNA PCR for all HIV-exposed neonates [SA STG].",
        "deepDive": "Follow up treated congenital syphilis infants at 3 months post-treatment with repeat non-treponemal serology until non-reactive [SA STG]. Ensure maternal and partner treatment [SA STG]."
      },
      "management": {
        "standard": "[SA STG First — Congenital Syphilis]\n• Asymptomatic, well baby (mother seropositive/unknown, untreated or partially treated): Benzathine benzylpenicillin IM 50 000 units/kg single dose (anterolateral thigh) [SA STG].\n• Symptomatic baby: Procaine penicillin IM 50 000 units/kg daily × 10 days OR Benzylpenicillin (Penicillin G) IV 50 000 units/kg q12h × 10 days [SA STG].\n• Hepatitis B exposure: Hep B vaccine IM + HBIG IM (separate sites) within 12h of birth [SA STG].",
        "deepDive": "[SA STG First — HIV PMTCT]: Verify current SA National HIV Consolidated Guidelines (2026) risk stratification: Low-risk HIV-exposed neonate → Nevirapine (NVP) daily × 6 weeks; High-risk (maternal VL ≥50 copies/mL or unknown/late ART) → NVP × 12 weeks + AZT × 6 weeks, with birth PCR + 10-week PCR [SA STG / NDoH HIV 2026]."
      },
      "dosing": {
        "standard": "[SA STG First]\n• Syphilis (Asymptomatic): Benzathine benzylpenicillin IM 50 000 units/kg single dose (NEVER IV!) [SA STG].\n• Syphilis (Symptomatic): Benzylpenicillin (Pen G) IV 50 000 units/kg q12h × 10d OR Procaine penicillin IM 50 000 units/kg daily × 10d (NEVER IV!) [SA STG].\n• HIV Low-risk: NVP oral daily × 6 wks (BW ≥2.5 kg: 15 mg; 2.0–2.49 kg: 10 mg; <2 kg: 2 mg/kg for 2 wks then 4 mg/kg) [SA STG / NDoH].",
        "deepDive": "CAUTION: Procaine penicillin and benzathine benzylpenicillin MUST NEVER be given intravenously (fatal embolic/cardiac arrest risk) [SA STG]."
      },
      "redFlags": [
        "NEVER administer Benzathine or Procaine penicillin IV — strictly IM anterolateral thigh [SA STG]",
        "Congenital syphilis is a NOTIFIABLE medical condition in South Africa [SA STG]",
        "Missed birth HIV PCR or delayed HBIG (>12h) misses critical vertical prevention windows [SA STG]"
      ],
      "quickGuide": [
        "Asymptomatic syphilis exposure: Single-dose Benzathine penicillin 50 000 U/kg IM [SA STG]",
        "Symptomatic congenital syphilis: Pen G 50 000 U/kg IV q12h × 10d (or Procaine pen 50 000 U/kg IM daily × 10d) [SA STG]",
        "Hep B exposed: Hep B vaccine + HBIG IM within 12h at separate thighs [SA STG]"
      ],
      "recall": [
        {
          "q": "What is the SA STG Ch. 19.5.4 treatment for a symptomatic neonate with early congenital syphilis?",
          "a": "Benzylpenicillin (Penicillin G) IV 50 000 units/kg 12-hourly for 10 days OR Procaine penicillin IM 50 000 units/kg daily for 10 days (never IV) [SA STG Ch. 19.5.4]."
        }
      ]
    },
    {
      "id": "neo-vkdb-nas",
      "title": "Haemorrhagic Disease of the Newborn (VKDB) & Neonatal Abstinence Syndrome (NAS)",
      "stgRef": "SA STG Ch. 19.8.1 & 19.10 (P53 / P96.1)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Haematology / Toxicology",
      "keywords": [
        "vkdb",
        "vitamin k",
        "haemorrhagic disease",
        "bleeding",
        "ffp",
        "nas",
        "abstinence",
        "finnegan",
        "morphine",
        "withdrawal"
      ],
      "overview": {
        "standard": "VKDB (19.8.1) is bleeding from deficiency of Vitamin K-dependent factors II, VII, IX, X in newborns who missed birth Vitamin K1 prophylaxis (Early <24h maternal anticonvulsants/warfarin; Classical days 2–7; Late 1–4 months exclusively breastfed, often ICH) [SA STG]. NAS (19.10) is postnatal withdrawal in 55–94% of newborns exposed in utero to opioids or illicit substances [SA STG].",
        "deepDive": "Breastmilk contains very low Vitamin K, and newborn gut flora producing Vitamin K2 is not yet established. Every newborn in South Africa must receive IM Vitamin K1 at birth (1 mg term, 0.5 mg preterm) [SA STG]. In NAS, structured 4-hourly Modified Finnegan scoring guides non-pharmacological soothing vs oral morphine/phenobarbitone [SA STG]."
      },
      "pathophysiology": {
        "standard": "VKDB: failure of γ-carboxylation of Factors II, VII, IX, X (and Proteins C/S) prolongs PT/INR with normal platelets and fibrinogen [SA STG]. NAS: abrupt cessation of transplacental opioids/substances causes noradrenergic locus coeruleus hyperactivity (CNS irritability, autonomic instability, GI hypermotility) [Gomella's].",
        "deepDive": "In VKDB with melaena in a well newborn, always exclude swallowed maternal blood using the Apt-Downey test (alkali denaturation: foetal Hb stays pink, maternal Hb turns yellow-brown) [SA STG]."
      },
      "presentation": {
        "standard": "VKDB: GI bleeding (haematemesis/melaena), umbilical stump oozing, epistaxis, cephalohaematoma/subgaleal bleed, or ICH [SA STG]. NAS: high-pitched cry, tremors, hypertonia, poor sleep, frantic sucking, vomiting/diarrhoea, sneezing, yawning, sweating, fever, or seizures [SA STG].",
        "deepDive": "NAS onset: heroin 24–48h, methadone 48–72h (up to 7d); observe at-risk infants 4-hourly (1h post-feed) for at least 72 hours [SA STG]."
      },
      "investigations": {
        "standard": "[SA STG First] VKDB: Prolonged PT & INR, normal platelets, normal fibrinogen, normal thrombin time; Apt test for melaena [SA STG]. NAS: Modified Finnegan score 4-hourly, urine toxicology within 48h (with maternal consent) / meconium screen, check maternal HIV/Hep B status [SA STG].",
        "deepDive": "If aPTT is also prolonged or platelets are low, investigate DIC, sepsis, liver failure, or congenital factor deficiency (haemophilia) rather than isolated VKDB [SA STG]."
      },
      "management": {
        "standard": "[SA STG First — VKDB]: Vitamin K1 1 mg IM single dose + FFP (or lyophilised plasma) 20 mL/kg IV over 1h + PRBC 10 mL/kg IV over 1h if Hct <40% or Hb <13 g/dL [SA STG].\n[SA STG First — NAS]: Non-pharmacological (swaddling, quiet dim room, on-demand feeding — breastfeeding is NOT contraindicated unless maternal illicit use/HIV contraindication); Morphine sulphate for opioid withdrawal or Phenobarbitone for seizures/non-opioid withdrawal [SA STG].",
        "deepDive": "[SA STG First — NAS Weaning]: Decrease DOSE, NOT dose interval [SA STG]. Morphine: after 24–48h control, reduce by 10–20% every 24–48h until 20 mcg/kg, stop at 10 mcg/kg/day, observe 48h post-stop [SA STG]. Phenobarbitone: reduce by 2 mg/kg/dose every 48h [SA STG]."
      },
      "dosing": {
        "standard": "[SA STG First]\n• Vitamin K1 Prophylaxis (birth): Term 1 mg IM; Preterm 0.5 mg IM [SA STG].\n• Active VKDB: Vitamin K1 1 mg IM + FFP 20 mL/kg IV over 1h (+ PRBC 10 mL/kg if Hb <13 g/dL) [SA STG].\n• NAS Opioid withdrawal: Morphine sulphate 100 mcg/kg stat oral/IV (then maintenance/wean per Finnegan score) [SA STG].\n• NAS Seizures: Phenobarbitone 20 mg/kg oral load, then 4 mg/kg/day in 2 divided doses starting 24h later [SA STG].",
        "deepDive": "Continue NAS observations for 48 hours after discontinuing medication and ensure Hepatitis B immunisation is given [SA STG]."
      },
      "redFlags": [
        "Late VKDB (1–4 months, missed birth Vit K) commonly presents with catastrophic intracranial haemorrhage [SA STG]",
        "NAS with repeated seizures → urgent referral & full neonatal seizure workup (exclude meningitis/hypoglycaemia) [SA STG]"
      ],
      "quickGuide": [
        "Birth Vit K1 prophylaxis: Term 1 mg IM; Preterm 0.5 mg IM [SA STG]",
        "Active VKDB: Vit K1 1 mg IM + FFP 20 mL/kg IV over 1h [SA STG]",
        "NAS: 4-hourly Finnegan × ≥72h; Morphine 100 mcg/kg stat; wean DOSE (10–20% q24–48h), NOT interval [SA STG]"
      ],
      "recall": [
        {
          "q": "When weaning Morphine for Neonatal Abstinence Syndrome per SA STG Ch. 19.10, do you reduce the dose or lengthen the dosing interval?",
          "a": "Decrease the DOSE (by 10–20% every 24–48 hours after 24–48h control), NOT the dosing interval [SA STG Ch. 19.10]."
        }
      ]
    },
    {
      "id": "neo-chd-hf",
      "title": "Neonatal Heart Failure & Cyanotic Congenital Heart Disease",
      "stgRef": "SA STG Ch. 19.4.1 & 19.4.2 (P29.0 / Q24.9)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Cardiovascular",
      "keywords": [
        "heart failure",
        "cyanotic chd",
        "prostaglandin",
        "pge1",
        "alprostadil",
        "hyperoxia",
        "duct dependent",
        "coarctation",
        "tga"
      ],
      "overview": {
        "standard": "Neonatal heart failure (19.4.1) arises from left-sided outflow obstruction (CoA, interrupted aortic arch, critical AS, HLHS), large L→R shunts (VSD, PDA), or acquired causes (sepsis, fluid overload, hypoglycaemia, severe anaemia) [SA STG]. Cyanotic CHD (19.4.2) presents with central cyanosis refractory to O2 (TGA, TOF, pulmonary/tricuspid atresia, TAPVC, truncus) [SA STG].",
        "deepDive": "Duct-dependent lesions crash catastrophically between days 2–14 as the ductus arteriosus closes: duct-dependent systemic circulation (CoA/HLHS) mimics septic shock with absent femoral pulses and severe lactic acidosis; duct-dependent pulmonary circulation (PA/severe TOF) causes profound cyanosis [Gomella's]."
      },
      "pathophysiology": {
        "standard": "In duct-dependent CHD, survival depends on maintaining ductal patency with Prostaglandin E1 (Alprostadil) until specialist cardiology/surgical intervention [SA STG] [Gomella's].",
        "deepDive": "The hyperoxia test (100% O2 for 10 min) helps distinguish parenchymal lung disease (PaO2 rises >20 kPa / 150 mmHg) from fixed right-to-left cardiac shunt (PaO2 remains <13.3 kPa / 100 mmHg), though severe PPHN can also fail [Gomella's]."
      },
      "presentation": {
        "standard": "Heart failure: tachypnoea, tachycardia, hepatomegaly, gallop rhythm, poor feeding/sweating, weak/absent femoral pulses (CoA) [SA STG]. Cyanotic CHD: central cyanosis (lips/tongue) with minimal distress ('happy tachypnoea'), SpO2 <85% unresponsive to O2, pre/postductal SpO2 differential [SA STG].",
        "deepDive": "ALWAYS palpate brachial AND femoral pulses simultaneously and measure 4-limb blood pressures (>20 mmHg upper > lower limb systolic gradient suggests coarctation) [Gomella's]."
      },
      "investigations": {
        "standard": "[SA STG First] Preductal (right hand) & postductal (foot) SpO2, 4-limb BP, CXR (heart size, pulmonary vascularity), ECG, arterial blood gas (kPa/mmHg), glucose, Ca2+, Hb/Hct, and urgent Echocardiography [SA STG].",
        "deepDive": "Avoid excessive O2 in suspected duct-dependent systemic lesions (e.g. HLHS) as hyperoxia accelerates ductal constriction and lowers PVR, stealing systemic output [Gomella's]."
      },
      "management": {
        "standard": "[SA STG First] Stabilise ABCs, neutral thermal environment, correct hypoglycaemia/acidosis/anaemia; urgent paediatric cardiology consult & transfer [SA STG]. Heart failure: Furosemide 1 mg/kg IV/oral, cautious fluid restriction, inotropes if shock [SA STG]. Suspected duct-dependent CHD: start Prostaglandin E1 (Alprostadil) infusion immediately in specialist consult [SA STG].",
        "deepDive": "Monitor closely for PGE1-induced apnoea (10–15% — prepare for intubation, especially before air/road transport), hypotension, fever, and flushing [SA STG] [Gomella's]."
      },
      "dosing": {
        "standard": "[SA STG First — Specialist Consult]\n• Prostaglandin E1 (Alprostadil) IV continuous infusion: 0.05–0.1 mcg/kg/min initially until duct opens (SpO2/perfusion improves), then titrate down to lowest effective maintenance (0.01–0.05 mcg/kg/min) [SA STG / Verify local NICU dilution].\n• Furosemide (heart failure): 1 mg/kg/dose IV/oral [SA STG].",
        "deepDive": "Keep PGE1 on a dedicated IV line; never flush the PGE1 line with boluses (causes acute hypotension/apnoea) [Gomella's]."
      },
      "redFlags": [
        "Collapsed 5-day-old neonate with absent femoral pulses & severe metabolic acidosis → Duct-dependent CoA/HLHS (give PGE1 + treat sepsis concurrently) [SA STG]",
        "PGE1 infusion causes dose-dependent APNOEA — always have intubation kit ready before starting or transporting [SA STG]"
      ],
      "quickGuide": [
        "Check 4-limb BP + pre/postductal SpO2 + femoral pulses in EVERY shocked or cyanotic neonate",
        "Suspected duct-dependent CHD: Alprostadil (PGE1) 0.05–0.1 mcg/kg/min IV (watch for apnoea!) [SA STG]",
        "Urgent tertiary paediatric cardiology referral for echocardiography [SA STG]"
      ],
      "recall": [
        {
          "q": "What is the most critical acute side effect to anticipate when starting a Prostaglandin E1 (Alprostadil) infusion in a neonate?",
          "a": "Apnoea (plus hypotension and fever) — prepare intubation equipment and secure airway before transport [SA STG / Gomella's]."
        }
      ]
    },
    {
      "id": "neo-preterm-rop",
      "title": "Preterm Neonate Care, UGA/SGA & Retinopathy of Prematurity (ROP)",
      "stgRef": "SA STG Ch. 19.3, 19.3.3 & 19.9",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "category": "Preterm / Growth",
      "keywords": [
        "preterm",
        "vlbw",
        "elbw",
        "sga",
        "uga",
        "rop",
        "retinopathy",
        "kmc",
        "kangaroo",
        "ballard"
      ],
      "overview": {
        "standard": "Preterm (<37 wks), VLBW (<1500 g), ELBW (<1000 g), and Underweight for Gestational Age (UGA/SGA <10th centile) neonates require structured thermoregulation, gentle respiratory support (target SpO2 90–95%), early EBM trophic feeding, infection control, KMC, and scheduled ROP screening [SA STG].",
        "deepDive": "SA ROP Screening Guidelines (aligned with SA STG 19.3.3): screen all infants <32 weeks GA OR birthweight <1500 g (and selected 1500–2000 g with unstable course/prolonged O2) at 4–6 weeks chronological age or 31–33 weeks PMA (whichever is later) [SA STG]."
      },
      "pathophysiology": {
        "standard": "Preterm organs are structurally immature (surfactant deficiency, germinal matrix fragility → IVH, immature retinal vascularisation → ROP, low glycogen/brown fat → hypoglycaemia/hypothermia) [Gomella's].",
        "deepDive": "ROP develops in 2 phases: Phase 1 (hyperoxia suppresses VEGF → retinal vascular arrest) followed by Phase 2 (hypoxic peripheral retina overproduces VEGF → pathological neovascularisation, vitreous haemorrhage, and retinal detachment) [Gomella's]."
      },
      "presentation": {
        "standard": "Assess GA accurately using New Ballard Score (neuromuscular + physical maturity) [SA STG 19.1]. Monitor daily weight (expect up to 10–15% physiological loss in preterms in week 1, then gain 15–20 g/kg/day), head circumference, and length [SA STG] [Gomella's].",
        "deepDive": "SGA/UGA infants (<10th centile) are at high risk of hypoglycaemia, hypothermia, polycythaemia/hyperviscosity, hypocalcaemia, and meconium aspiration [SA STG 19.9]."
      },
      "investigations": {
        "standard": "[SA STG First] New Ballard Score, routine 2-hourly blood glucose (first 24–48h), Hct (exclude polycythaemia Hct >65% in SGA), cranial ultrasound (days 3–7 & day 28 in <32 wks / <1500 g), and dilated ophthalmology ROP screening [SA STG].",
        "deepDive": "Screen for osteopenia of prematurity (ALP, PO4, Ca2+ at 4–6 weeks in VLBW) and hearing screening before discharge [Gomella's]."
      },
      "management": {
        "standard": "[SA STG First] Strict SpO2 targeting 90–95% (never unregulated 100% O2); thermoneutrality / KMC once stable; early mother's own EBM; Vitamin K1 0.5 mg IM at birth; Caffeine citrate for <32 wks; iron & multivitamin supplementation once on full enteral feeds [SA STG].",
        "deepDive": "Discharge criteria: sustained weight gain (~15–20 g/kg/day) and weight ≥1800 g (unit-dependent), maintaining temperature in open cot/KMC, full oral/cup/breast feeds without apnoea for 7 days, Road-to-Health Booklet vaccines given, and ROP/hearing/neurodevelopmental follow-up booked [SA STG]."
      },
      "dosing": {
        "standard": "[SA STG First]\n• Birth Vitamin K1 (preterm): 0.5 mg IM single dose [SA STG].\n• Caffeine citrate (<32 wks / apnoea): 20 mg/kg load, then 5 mg/kg/day [SA STG].\n• Elemental iron prophylaxis (from 2–4 wks once on full feeds): 2–4 mg/kg/day oral [SA STG / Verify local formulary].",
        "deepDive": "Avoid unnecessary blood draws (iatrogenic anaemia) and use SA STG restrictive preterm PRBC transfusion thresholds [SA STG]."
      },
      "redFlags": [
        "SpO2 >95% on O2 in a preterm <32 wks → high risk of blinding ROP [SA STG]",
        "Missed ROP ophthalmology appointment at 4–6 weeks → irreversible retinal detachment [SA STG]"
      ],
      "quickGuide": [
        "Always determine GA via New Ballard Score [SA STG Ch. 19]",
        "Preterm SpO2 target: 90–95% STRICTLY [SA STG]",
        "ROP screen: <32 wks OR <1500 g at 4–6 wks postnatal age (or 31–33 wks PMA) [SA STG]"
      ],
      "recall": [
        {
          "q": "What is the SA STG birth Vitamin K1 dose for a preterm neonate vs a term neonate?",
          "a": "Preterm: 0.5 mg IM single dose; Full term: 1 mg IM single dose [SA STG Ch. 19.8.1]."
        }
      ]
    },
    {
      "id": "neo-tetanus",
      "title": "Neonatal Tetanus",
      "stgRef": "SA STG Ch. 19.5.5 (A33)",
      "tags": [
        "[SA STG]"
      ],
      "category": "Infectious Diseases",
      "keywords": [
        "tetanus",
        "trismus",
        "opisthotonus",
        "umbilical",
        "clostridium"
      ],
      "overview": {
        "standard": "NOTIFIABLE acute spastic paralytic illness caused by Clostridium tetani neurotoxin (tetanospasmin), usually from contaminated umbilical stump in infants of unimmunised mothers [SA STG].",
        "deepDive": "Presents classically around day 3–14 with inability to suck/swallow (masseter spasm/trismus) despite hunger, fever 40–41°C, generalised rigidity, clenched fists, fanned toes, and painful stimulus-provoked opisthotonic spasms WITHOUT loss of consciousness [SA STG]."
      },
      "pathophysiology": {
        "standard": "Tetanospasmin travels retrogradely along motor axons to the spinal cord/brainstem, blocking inhibitory GABA and glycine release → unopposed motor neuron firing and autonomic storms [Gomella's].",
        "deepDive": "Laryngeal spasms cause acute airway obstruction and asphyxia — airway protection and spasm control in ICU are life-saving [SA STG]."
      },
      "presentation": {
        "standard": "Day 3+ onset of trismus (cannot suck), risus sardonicus, fever 40–41°C, rigid board-like abdomen, stimulus-triggered opisthotonic spasms (painful, alert — NOT true seizures), dirty/discharging umbilicus [SA STG].",
        "deepDive": "Differentiate from neonatal seizures: in tetanus, consciousness is preserved during spasms and spasms are triggered by touch/noise/light [SA STG]."
      },
      "investigations": {
        "standard": "[SA STG First] Clinical diagnosis — do NOT delay treatment for cultures. Check blood glucose, electrolytes, blood gas, and exclude meningitis if uncertain [SA STG].",
        "deepDive": "Notify immediately via SA Notifiable Medical Conditions (NMC) system [SA STG]."
      },
      "management": {
        "standard": "[SA STG First] URGENT telephonic specialist consultation & ICU transfer; nurse in dark quiet room with minimal handling; airway/ventilation support; neutralise unbound toxin (Human Tetanus Immunoglobulin), eradicate bacteria (Metronidazole/Penicillin), control spasms (benzodiazepines/MgSO4 in ICU), and clean umbilical stump [SA STG].",
        "deepDive": "Preventable by maternal TT/Tdap immunisation and clean cord care (chlorhexidine/dry cord care) [SA STG]."
      },
      "dosing": {
        "standard": "[SA STG First] Seek urgent specialist/ICU guidance: Human Tetanus Immunoglobulin (HTIG) IM + Metronidazole IV (15 mg/kg load, then 7.5 mg/kg q12h) + Diazepam/Midazolam infusion for spasms [SA STG — verify exact HTIG dose in local formulary/ICU].",
        "deepDive": "Natural tetanus infection does NOT confer immunity — immunise infant per EPI-SA schedule after recovery and immunise mother [SA STG]."
      },
      "redFlags": [
        "Laryngeal spasm → sudden asphyxia/cardiac arrest (early ICU intubation) [SA STG]",
        "Notifiable medical condition — notify immediately [SA STG]"
      ],
      "quickGuide": [
        "Classic triad: Day 3–14 inability to suck (trismus) + painful stimulus-triggered opisthotonus (alert!) + unimmunised mother [SA STG]",
        "Dark quiet room + urgent ICU referral + HTIG + Metronidazole + spasm control [SA STG]"
      ],
      "recall": [
        {
          "q": "How do neonatal tetanus spasms differ clinically from true neonatal seizures in SA STG Ch. 19.5.5?",
          "a": "Tetanus spasms are painful, triggered by touch/noise, and occur WITHOUT loss of consciousness [SA STG Ch. 19.5.5]."
        }
      ]
    }
  ],
  "onCallProblems": [
    {
      "id": "oc-desat",
      "title": "Acute Desaturation / Cyanosis",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "urgency": "CRITICAL",
      "immediateActions": [
        "Look at the BABY first (not just the monitor): check colour, chest rise, air entry, heart rate, and probe placement.",
        "If intubated, run DOPE immediately: Displaced ETT → Obstructed ETT (suction) → Pneumothorax (asymmetric chest/transilluminate) → Equipment failure (O2 supply/ventilator — switch to T-piece/bag-mask!).",
        "If on CPAP/room air: open airway (neutral sniffing position), gentle suction if secretions, give blow-by O2 or PPV if apnoeic/HR <100 bpm [SA STG 19.1]."
      ],
      "differentials": [
        "Tension pneumothorax",
        "Displaced/blocked ETT or CPAP prongs",
        "Apnoea of prematurity / sepsis",
        "PPHN (pre > postductal SpO2 >5–10%)",
        "Duct-dependent cyanotic CHD",
        "Pulmonary haemorrhage / worsening RDS"
      ],
      "workup": "Pre- & postductal SpO2, bilateral auscultation, chest transillumination, blood gas (kPa/mmHg), CXR, blood glucose, FBC/Hct.",
      "escalation": "Needle thoracocentesis (2nd ICS MCL) if tension pneumothorax; intubate if refractory hypoxia/apnoea; start PGE1 (0.05–0.1 mcg/kg/min) if suspected duct-dependent CHD [SA STG]."
    },
    {
      "id": "oc-apnoea",
      "title": "Apnoea & Bradycardia",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "urgency": "CRITICAL",
      "immediateActions": [
        "Gentle tactile stimulation (rub back/flick soles); position head neutral (avoid neck flexion/hyperextension).",
        "Clear nasal/oropharyngeal secretions gently (avoid deep pharyngeal suction — triggers vagal bradycardia).",
        "If no immediate recovery or HR <100 bpm: start PPV with T-piece/bag-mask at 40–60 breaths/min [SA STG 19.1]."
      ],
      "differentials": [
        "Apnoea of prematurity (<34 wks, days 2–7)",
        "Neonatal sepsis / meningitis (ALWAYS exclude!)",
        "Hypoglycaemia (<2.6 mmol/L)",
        "Hypothermia / hyperthermia",
        "IVH / neonatal seizures",
        "PDA / anaemia / GOR / maternal drugs (opioids, MgSO4)"
      ],
      "workup": "Immediate bedside glucose, temperature, SpO2, FBC/Hct, CRP, blood culture (± LP), electrolytes (Ca2+/Na+), blood gas.",
      "escalation": "Load Caffeine citrate 20 mg/kg (maint 5 mg/kg q24h) [SA STG 19.3.4]; start nCPAP 4–6 cmH2O; intubate & ventilate if recurrent life-threatening episodes."
    },
    {
      "id": "oc-hypoglycaemia",
      "title": "Hypoglycaemia (Blood Glucose < 2.6 mmol/L)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "urgency": "CRITICAL",
      "immediateActions": [
        "Assess symptoms immediately (lethargy, jitteriness, apnoea, hypotonia, seizures).",
        "Symptomatic OR persistent <2.6 mmol/L: give Dextrose 10% IV bolus 2.5 mL/kg (250 mg/kg) ONCE — DO NOT repeat bolus [SA STG 19.7.2].",
        "Immediately start continuous Dextrose 10% IV infusion at GIR 6–12 mg/kg/min [SA STG 19.7.2]."
      ],
      "differentials": [
        "Prematurity / SGA / IUGR (low glycogen)",
        "Infant of diabetic mother (hyperinsulinism)",
        "Sepsis / hypothermia / perinatal asphyxia",
        "Polycythaemia / Rh haemolysis",
        "Congenital hyperinsulinism / IEM / hypopituitarism (if GIR >12 mg/kg/min)"
      ],
      "workup": "Re-check heel-prick glucose in 30 min, then 1–2 hourly; send lab glucose + critical sample if GIR >12 mg/kg/min; check temperature & sepsis screen.",
      "escalation": "If glucose stays <2.6 mmol/L on 10% dextrose up to 12 mg/kg/min → insert central line (UVC) and escalate to Dextrose 15% at ≥15 mg/kg/min [SA STG 19.7.2]."
    },
    {
      "id": "oc-hypotension",
      "title": "Hypotension & Poor Perfusion / Shock",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "urgency": "CRITICAL",
      "immediateActions": [
        "Verify cuff size & BP (SA STG targets: term ≥60/40 [70/35 in HIE], preterm ≥50/35; MAP ≥ GA in weeks + 5–10 mmHg) [SA STG 19.5.2].",
        "Check CRT (>3s), pulses (incl. femorals!), lactate, urine output, heart rate, and skin mottling.",
        "If hypovolaemic/septic shock: NaCl 0.9% 10–20 mL/kg slow IV over 5–10 min (caution: max 10 mL/kg in ELBW/cardiac failure) [SA STG 19.1]."
      ],
      "differentials": [
        "Septic shock (EOS/LOS)",
        "Hypovolaemia (antepartum haemorrhage, subgaleal bleed, NEC third-spacing)",
        "Cardiogenic shock (HIE myocardial dysfunction, duct-dependent CoA/HLHS, SVT)",
        "Tension pneumothorax / high mean airway pressure impeding venous return",
        "Adrenal insufficiency (CAH)"
      ],
      "workup": "Blood gas + lactate, FBC/Hct, glucose, Ca2+, U&E, blood culture, 4-limb BP, CXR, echocardiography.",
      "escalation": "Start Dopamine IV infusion 5–15 mcg/kg/min [SA STG 19.5.2]; PRBC 10–15 mL/kg if acute blood loss/Hct <40%; PGE1 if absent femoral pulses/duct-dependent CHD."
    },
    {
      "id": "oc-temperature",
      "title": "Hypothermia (<36.5°C) & Hyperthermia (>37.5°C)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "urgency": "URGENT",
      "immediateActions": [
        "Hypothermia (<36.5°C): dry immediately, hat + pre-warmed incubator/radiant warmer or skin-to-skin KMC (plastic wrap for <32 wks in DR). Rewarm gradually (~0.5–1°C/hr) while monitoring glucose & BP.",
        "Hyperthermia (>37.5°C): check incubator/warmer probe detachment FIRST (environmental overheating is most common!), unbundle, reduce warmer output — especially critical in HIE where hyperthermia worsens brain injury [SA STG 19.6.1]."
      ],
      "differentials": [
        "Environmental cold stress / radiant warmer probe failure",
        "Neonatal sepsis / meningitis (hypothermia OR fever)",
        "Hypoglycaemia / asphyxia / CNS haemorrhage",
        "Dehydration / hypernatraemia",
        "Maternal chorioamnionitis / NAS"
      ],
      "workup": "Core vs skin temperature, blood glucose (cold stress rapidly depletes glycogen!), sepsis screen (FBC, CRP, blood culture) if persistent after environmental correction.",
      "escalation": "Start empiric Ampicillin + Gentamicin if temperature instability persists or any sepsis red flag is present [SA STG 19.5.2]."
    },
    {
      "id": "oc-resp-distress",
      "title": "New-Onset or Worsening Respiratory Distress",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "urgency": "URGENT",
      "immediateActions": [
        "Assess ≥2 SA STG signs: RR ≥60/min, expiratory grunting, intercostal/sternal recessions, central cyanosis [SA STG 19.2.2].",
        "Apply SpO2 probe (preductal right hand), target SpO2 90–95%; start nasal CPAP 4–6 cmH2O if grunting/retractions [SA STG 19.2.2].",
        "Keep NPO if RR >60–70/min and start IV maintenance fluids; maintain thermoneutrality."
      ],
      "differentials": [
        "RDS (preterm/IDM)",
        "TTN (elective CS)",
        "MAS (meconium)",
        "Congenital pneumonia (GBS)",
        "Pneumothorax",
        "CHD / heart failure / PPHN",
        "Extrapulmonary: sepsis, metabolic acidosis, hypoglycaemia, anaemia, CDH"
      ],
      "workup": "CXR, blood gas (kPa/mmHg), blood glucose, Hct, temperature, blood culture, echo if cardiac suspected [SA STG 19.2.2].",
      "escalation": "Surfactant (INSURE/LISA) for RDS; empiric Ampicillin + Gentamicin; intubate if PaCO2 >7.3–7.5 kPa (55 mmHg), refractory hypoxia, or severe apnoea [SA STG]."
    },
    {
      "id": "oc-abdo-bilious",
      "title": "Abdominal Distension & Bilious Vomiting",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "urgency": "CRITICAL",
      "immediateActions": [
        "STOP all enteral feeds immediately (strictly NPO)!",
        "Insert size 8–10 Fr orogastric tube (OGT) on free drainage + gentle aspiration to decompress stomach.",
        "Establish IV access, start maintenance fluids + replace gastric/third-space losses, assess perfusion & shock."
      ],
      "differentials": [
        "Necrotising enterocolitis (NEC) — especially preterm [SA STG 19.3.1]",
        "Malrotation with midgut volvulus (SURGICAL EMERGENCY in any neonate with bilious vomiting!)",
        "Sepsis-induced ileus",
        "Intestinal atresia / meconium ileus / Hirschsprung disease",
        "CPAP belly (benign gaseous distension — soft, non-tender, normal stools)"
      ],
      "workup": "Supine AP + left lateral decubitus AXR (pneumatosis, free air, double-bubble, dilated loops), blood culture, FBC/platelets, CRP, blood gas, U&E, glucose.",
      "escalation": "Start SA STG NEC antibiotics (Ampicillin + Gentamicin + Metronidazole) [SA STG 19.3.1]; URGENT paediatric surgery consult (bilious vomiting = malrotation/volvulus until proven otherwise); peritoneal pencil drain if perforated NEC awaiting transfer [SA STG]."
    },
    {
      "id": "oc-seizures-jitter",
      "title": "Jitteriness vs Neonatal Seizures",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "urgency": "CRITICAL",
      "immediateActions": [
        "Perform gentle passive limb flexion: jitteriness STOPS when held and is stimulus-sensitive with no eye/autonomic signs; seizures PERSIST despite restraint [SA STG 19.6.2].",
        "Check bedside blood glucose IMMEDIATELY (<2.6 mmol/L → Dextrose 10% 2.5 mL/kg IV) [SA STG 19.7.2].",
        "Ensure open airway, O2, cardiorespiratory monitor, and IV access."
      ],
      "differentials": [
        "HIE (most common day 1)",
        "Hypoglycaemia (<2.6 mmol/L) / Hypocalcaemia (<1.8 mmol/L) / Hypomagnesaemia / Hyponatraemia",
        "Neonatal meningitis / sepsis / HSV encephalitis",
        "Intracranial haemorrhage / stroke",
        "NAS / IEM / Pyridoxine dependency"
      ],
      "workup": "Immediate glucose, total & ionised Ca2+, Mg2+, Na+, blood gas, FBC, CRP, blood culture, LP, cranial ultrasound [SA STG 19.6.2].",
      "escalation": "Phenobarbitone 20 mg/kg IV over 10 min (+10 mg/kg doses up to 40 mg/kg); refractory → ICU + Midazolam 0.05 mg/kg load then 0.03–0.3 mg/kg/hr OR Lidocaine 2 mg/kg IV (term normothermic) [SA STG 19.6.2]."
    },
    {
      "id": "oc-acidosis-abg",
      "title": "Metabolic Acidosis & Abnormal Blood Gases",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "urgency": "URGENT",
      "immediateActions": [
        "Assess ABCs, perfusion, BP, SpO2, and respiratory effort first — NEVER blindly give sodium bicarbonate!",
        "Check if respiratory (PaCO2 >7.3 kPa / 55 mmHg → optimise CPAP/ventilation) or metabolic (high anion gap: lactate/sepsis/shock/duct-dependent CHD/IEM vs normal AG: renal/GI bicarbonate loss).",
        "Optimise oxygenation, ventilation, intravascular volume (NaCl 0.9% 10–20 mL/kg if hypovolaemic), Hct (≥40%), and blood glucose."
      ],
      "differentials": [
        "Perinatal asphyxia / HIE",
        "Septic shock / NEC",
        "Duct-dependent systemic CHD (CoA/HLHS)",
        "Severe anaemia / hypovolaemia",
        "Inborn error of metabolism (organic acidaemia, lactic acidosis, UCD)",
        "Renal tubular acidosis (preterm bicarbonate wasting)"
      ],
      "workup": "Repeat arterial/capillary gas (pH, PaCO2 kPa, HCO3, BE, lactate), U&E (calculate anion gap), glucose, FBC/Hct, 4-limb BP, blood culture, ammonia if unexplained.",
      "escalation": "SA STG Ch. 19.2.2: Give Sodium bicarbonate 4.2% IV (1 mmol = 2 mL; mmol = BE × 0.3 × kg; give ½ correction slowly; NEVER mix with Ca++) ONLY if pH ≤7.0 persists despite optimising PaO2, PaCO2, BP, hydration, and anaemia."
    },
    {
      "id": "oc-oliguria",
      "title": "Oliguria (< 1 mL/kg/hr) & Acute Kidney Injury",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "urgency": "URGENT",
      "immediateActions": [
        "Confirm timing: normal term newborns may not void until 24h (up to 48h rarely), but oliguria <1 mL/kg/hr after day 1 requires urgent evaluation.",
        "Palpate/scan bladder (exclude urinary retention / posterior urethral valves in boys!) and review fluid chart, weight change, BP, and nephrotoxic drugs (gentamicin, amikacin, ibuprofen, amphotericin)."
      ],
      "differentials": [
        "Pre-renal: dehydration, hypovolaemia, septic shock, PDA steal, heart failure",
        "Intrinsic renal: hypoxic-ischaemic ATN (HIE), nephrotoxins (aminoglycosides/ibuprofen), renal vein thrombosis, congenital renal dysplasia",
        "Post-renal: posterior urethral valves (PUV), neurogenic bladder",
        "SIADH (HIE / meningitis — low UOP + hyponatraemia)"
      ],
      "workup": "Weigh nappies strictly, bladder scan/catheter if distended, U&E/creatinine (watch K+!), blood gas, urine dipstick/osmolality, gentamicin/amikacin trough level, renal ultrasound.",
      "escalation": "If hypovolaemic: NaCl 0.9% 10 mL/kg IV bolus. If intrinsic AKI/ATN: restrict fluids to insensible loss (30–40 mL/kg/day) + urine output, STOP potassium in IV fluids, hold/adjust nephrotoxins, monitor K+ for hyperkalaemia, refer to paediatric nephrology."
    }
  ],
  "perinatalCare": [
    {
      "id": "peri-resus",
      "title": "Delivery Room Resuscitation [SA STG 19.1 / RCSA]",
      "tags": [
        "[SA STG]"
      ],
      "summary": "Be prepared, check equipment & emergency drugs before delivery. Evaluate every 30 seconds using 3 questions: (1) Good tone? (2) Breathing adequately (not gasping)? (3) Heart rate >100 bpm?",
      "points": [
        "Initial Steps (0–30s): Dry, warm (plastic bag/wrap without drying if <32 wks), position airway neutral, clear secretions ONLY if obstructing, gentle tactile stimulation.",
        "Ventilation (Golden Minute — 30–60s): If apnoeic/gasping or HR <100 bpm → start PPV (T-piece or self-inflating bag) at 40–60 breaths/min. Start with room air (21% O2) in term (≥35 wks) and 21–30% O2 in preterm (<35 wks); titrate to targeted preductal SpO2 (1 min: 60–65%, 3 min: 70–75%, 5 min: 80–85%, 10 min: 85–95%) [SA STG / RCSA].",
        "Ventilation Corrective Steps (MR SOPA): Mask adjustment, Reposition airway, Suction mouth/nose, Open mouth, Pressure increase, Alternative airway (ETT/LMA).",
        "Chest Compressions: ONLY if HR <60 bpm despite 30 seconds of EFFECTIVE PPV (confirm chest rise). Ratio 3:1 (90 compressions + 30 breaths = 120 events/min) using 2-thumb encircling technique; increase FiO2 to 100%.",
        "Medications (HR still <60 bpm despite 60s effective PPV + compressions): Adrenaline 1:10 000 IV (UVC) 0.1 mL/kg (repeat up to 3×) or ET 1 mL/kg; NaCl 0.9% 10–20 mL/kg slow IV (5–10 min) if hypovolaemia; Dextrose 10% 2.5–5 mL/kg IV if hypoglycaemia [SA STG 19.1]."
      ]
    },
    {
      "id": "peri-golden-hour",
      "title": "Golden Hour Stabilization (First 60 Minutes — Preterm / VLBW / ELBW)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "summary": "Structured first-hour bundle reduces IVH, BPD, hypothermia, and hypoglycaemia in preterm infants.",
      "points": [
        "0–10 min: Delayed cord clamping (30–60s if vigorous), plastic wrap + hat (<32 wks), DR temp 26–28°C, early nCPAP 5 cmH2O if breathing with distress, preductal SpO2 probe on right hand.",
        "10–30 min: Transfer in pre-warmed transport incubator; confirm skin temp 36.5–37.5°C; secure IV/UVC access; check blood glucose immediately (<2.6 mmol/L → treat); start 10% dextrose / starter TPN at 60–80 mL/kg/day.",
        "30–60 min: Blood culture + 1st-line antibiotics (Ampicillin + Gentamicin) if sepsis risk/RDS; INSURE/LISA surfactant if RDS needing FiO2 >0.30–0.40 on CPAP; Vitamin K1 0.5 mg IM (<37 wks) or 1 mg IM (term); load Caffeine citrate 20 mg/kg if <32 wks; update parents."
      ]
    },
    {
      "id": "peri-thermo",
      "title": "Thermoregulation & Neutral Thermal Environment (NTE)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "summary": "Cold stress drives non-shivering brown-fat thermogenesis, consuming O2 and glucose and causing acidosis, pulmonary vasoconstriction, and hypoglycaemia.",
      "points": [
        "Target temperature: Axillary / anterior abdominal wall skin 36.5–37.5°C; delivery room / nursery room temperature 26–28°C [SA STG 19.2.2].",
        "Four mechanisms of heat loss: Evaporation (dry immediately / plastic wrap <32 wks), Conduction (pre-warmed mattress/linens), Convection (closed incubator, eliminate drafts), Radiation (double-walled incubator, keep away from cold windows).",
        "Kangaroo Mother Care (KMC): Gold-standard continuous skin-to-skin thermal & growth care for stable LBW/preterm infants in South African hospitals."
      ]
    },
    {
      "id": "peri-stratified",
      "title": "Stratified Care: Term vs Late Preterm vs VLBW vs ELBW & UGA/SGA",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "summary": "Tailor fluid volume, monitoring, and screening to gestational age and birthweight stratum.",
      "points": [
        "Term (≥37 wks, ≥2500 g): Day 1 TFI 60 mL/kg/day (or demand breastfeeds), Vitamin K1 1 mg IM, routine newborn exam, check HIV/syphilis/Hep B maternal status.",
        "Late Preterm (34+0 to 36+6 wks): High risk of 'hidden' hypothermia, hypoglycaemia (screen 2-hourly), feeding fatigue, TTN/RDS, and late-peaking jaundice (days 5–7) — do NOT discharge early without feeding/jaundice plan.",
        "VLBW (<1500 g) & ELBW (<1000 g): Day 1 TFI 80–100 mL/kg/day (higher transepidermal water loss in humidified incubator 70–80%), strict SpO2 90–95%, Caffeine citrate, cranial US (day 3–7 & 28), ROP screen (4–6 wks), restrictive PRBC transfusion thresholds [SA STG].",
        "UGA / SGA (<10th centile — SA STG 19.9): 2-hourly blood glucose screening, early feeds, thermal support, check Hct (polycythaemia >65%), screen for congenital infections (syphilis/CMV/HIV)."
      ]
    },
    {
      "id": "peri-nutrition",
      "title": "Enteral & Parenteral Nutrition Progression",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "summary": "Mother's own expressed breastmilk (EBM) is the universal 1st-choice enteral feed in SA NICUs to prevent NEC.",
      "points": [
        "Day 1 TFI: Term 60 mL/kg/day; 1500–2500 g: 60–80 mL/kg/day; <1500 g: 80–100 mL/kg/day. Advance by 15–20 mL/kg/day to 150–180 mL/kg/day (monitor daily weight & Na+).",
        "Trophic Feeds (Minimal Enteral Nutrition): Start EBM 10–20 mL/kg/day within 24h in stable preterms to stimulate gut maturation; advance by 15–30 mL/kg/day as tolerated.",
        "Feeding Schedule: 2-hourly (12 feeds/day) for <1250–1500 g; 3-hourly (8 feeds/day) for ≥1500 g. Full enteral target: 150–180 mL/kg/day (~110–130 kcal/kg/day with breastmilk fortifier in <1500 g).",
        "TPN: Start amino acids + dextrose on Day 1 and lipids on Day 1–2 if NPO or <1500 g unable to advance enterally; monitor triglycerides, LFTs (TPN cholestasis), and electrolytes."
      ]
    },
    {
      "id": "peri-kmc-discharge",
      "title": "Kangaroo Mother Care (KMC) & Discharge / Follow-Up Criteria",
      "tags": [
        "[SA STG]"
      ],
      "summary": "Safe transition from NICU/high care to KMC ward and home reduces readmission and mortality.",
      "points": [
        "KMC Eligibility: Haemodynamically stable, off CPAP/ventilation (low-flow O2 permissible in some KMC wards), tolerating enteral feeds, mother/caregiver trained in positioning, airway safety, and danger signs.",
        "Discharge Checklist: Sustained weight gain (15–20 g/kg/day) & weight ≥1800 g (per unit policy); stable temp in open cot; full breast/cup feeds; apnoea-free ≥7 days off caffeine; BCG + OPV0 + Road-to-Health Booklet completed; HIV PCR result & PMTCT supply verified; ROP, audiology, and high-risk neurodevelopmental clinic booked [SA STG]."
      ]
    }
  ],
  "procedures": [
    {
      "id": "proc-intubation-surfactant",
      "title": "Endotracheal Intubation & INSURE / LISA Surfactant [SA STG 19.2.2]",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "indications": "Ineffective/prolonged PPV, need for chest compressions, severe RDS/apnoea/respiratory failure (PaCO2 >7.3–7.5 kPa), diaphragmatic hernia, surfactant administration.",
      "contraindications": "No absolute contraindication in emergency; avoid prolonged hypoxic attempts (>30 seconds per attempt).",
      "landmarks": "ETT ID: <1 kg = 2.5 mm; 1–2 kg = 3.0 mm; 2–3 kg = 3.5 mm; >3 kg = 3.5–4.0 mm. Oral depth at lip (cm) = Weight (kg) + 6 cm (or NTL + 1 cm). Tip on CXR: T1–T2 (mid-trachea, above carina).",
      "equipment": "Miller blade (00 for ELBW, 0 for preterm, 1 for term), uncuffed ETT + stylet (tip NOT past ETT end), T-piece/bag-mask, O2, suction (8–10 Fr), colorimetric CO2 detector, tape/securement, stethoscope.",
      "steps": [
        "Pre-oxygenate (keep SpO2 90–95%); position head in neutral 'sniffing' position with small shoulder roll.",
        "Hold laryngoscope in left hand, sweep tongue left, advance Miller blade tip into vallecula or lift epiglottis directly; lift along handle axis (NEVER lever on gums).",
        "Insert ETT under direct vision until vocal cord guide sits at cords (attempt ≤30s); verify bilateral chest rise, equal breath sounds, rising HR, and CO2 colour change.",
        "INSURE: give surfactant down ETT, brief gentle PPV, then extubate to nCPAP 4–6 cmH2O. LISA (SA STG 19.2.2): keep baby on CPAP, pass size 8 feeding tube through cords, instil surfactant slowly over 5 min, remove tube."
      ],
      "complications": "Oesophageal/right mainstem intubation, hypoxia/bradycardia, airway trauma, pneumothorax, accidental extubation. Always confirm ETT depth on CXR."
    },
    {
      "id": "proc-uvc",
      "title": "Umbilical Venous Catheterisation (UVC)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "indications": "Emergency delivery-room adrenaline/fluid access, central dextrose ≥12.5–15% (SA STG 19.7.2), inotropes, TPN, double-volume exchange transfusion.",
      "contraindications": "Omphalitis, omphalocele/gastroschisis, peritonitis, NEC (relative — avoid low-lying liver tip).",
      "landmarks": "Single large thin-walled oval umbilical vein (usually 12 o'clock). Emergency low-lying depth: 2–4 cm (just until brisk blood return). High central depth (cm) = (1.5 × Weight kg) + 5.5 cm (plus stump length). Target CXR tip: IVC–RA junction at T8–T9 (just above diaphragm).",
      "equipment": "Sterile gown/gloves/drape, 2% chlorhexidine (caution <28 wks — wipe off excess), 3.5 Fr (<1.5 kg) or 5 Fr (≥1.5 kg) single/double-lumen UVC pre-flushed with NaCl 0.9%, umbilical tape, scalpel, iris forceps, 3-0 silk suture.",
      "steps": [
        "Strict sterile prep; tie loose umbilical tape around base of cord (for haemostasis).",
        "Cut cord cleanly 1–1.5 cm above skin; identify single patulous vein (vs 2 thick-walled arteries).",
        "Gently dilate lumen if needed; advance pre-flushed UVC smoothly to calculated depth while aspirating gently.",
        "Verify free blood return; secure with purse-string/goalpost tape; ALWAYS confirm tip at T8–T9 on AP + lateral CXR before infusing hypertonic dextrose/inotropes."
      ],
      "complications": "Hepatic malposition (portal venous necrosis/abscess — NEVER infuse >12.5% dextrose or Ca++ into a liver tip!), cardiac tamponade/arrhythmia (tip too deep in RA), thrombosis, CLABSI."
    },
    {
      "id": "proc-uac",
      "title": "Umbilical Arterial Catheterisation (UAC)",
      "tags": [
        "[Gomella's]"
      ],
      "indications": "Frequent arterial blood gas sampling and continuous invasive arterial blood pressure monitoring in critically ill/ventilated neonates.",
      "contraindications": "Omphalitis, NEC, peritonitis, abdominal wall defect, lower-limb vascular compromise.",
      "landmarks": "Two small thick-walled muscular arteries. High position (preferred — T6–T9): Depth (cm) = (3 × Weight kg) + 9 cm (+ stump). Low position (L3–L4, below renal arteries): Depth (cm) = Weight (kg) + 7 cm. NEVER leave tip between T10–L2 (renal/mesenteric arteries).",
      "equipment": "Sterile UAC tray, 3.5 Fr (<1.5 kg) or 5 Fr (≥1.5 kg) end-hole catheter pre-flushed with heparinised saline, iris forceps, umbilical tape, suture.",
      "steps": [
        "Strict sterile technique; cut cord 1–1.5 cm above skin; stabilise artery wall with iris forceps.",
        "Gently dilate constricted arterial lumen with closed tips of curved iris forceps for 15–30s.",
        "Advance pre-flushed catheter smoothly (gentle steady pressure past 1–2 cm turn into internal iliac artery; NEVER force).",
        "Confirm pulsatile arterial return, secure, and verify tip at T6–T9 (high) or L3–L4 (low) on X-ray; monitor toes/buttocks continuously for blanching."
      ],
      "complications": "Vasospasm/thrombosis (blanched toes → warm contralateral foot or REMOVE immediately!), haemorrhage, renal/mesenteric ischaemia, infection. NEVER infuse boluses/drugs/blood/Ca++ via UAC."
    },
    {
      "id": "proc-lp",
      "title": "Neonatal Lumbar Puncture (LP) [SA STG 19.5.1]",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "indications": "Suspected neonatal meningitis, culture-positive sepsis, unexplained seizures/apnoea/lethargy.",
      "contraindications": "Cardiorespiratory instability (defer LP — NEVER delay IV antibiotics!), coagulopathy/platelets <50, local skin infection over L3–L5, signs of raised ICP/herniation.",
      "landmarks": "L3–L4 or L4–L5 interspace (line joining iliac crests = L4; conus medullaris ends at L3 in neonates — stay LOW at L4–L5!).",
      "equipment": "Sterile gloves/drape, chlorhexidine, 22G–25G 1.5-inch spinal needle WITH stylet (never hollow butterfly without stylet — epidermoid tumour risk), 3 sterile CSF tubes, SpO2 monitor.",
      "steps": [
        "Monitor SpO2/HR throughout; assistant holds infant in lateral decubitus or sitting position — AVOID extreme neck flexion (causes hypoxia/apnoea!).",
        "Strict sterile prep; palpate L4–L5 interspace; insert spinal needle midline aimed slightly toward umbilicus.",
        "Advance slowly ~1–1.5 cm (pop is often absent in neonates); remove stylet periodically to check for CSF.",
        "Collect 3–5 drops per tube (biochemistry/glucose + paired blood glucose, cell count, Gram stain/MCS); reinsert stylet before withdrawing needle; apply sterile dressing."
      ],
      "complications": "Apnoea/desaturation from positioning, traumatic tap, post-LP CSF leak, epidermoid tumour (if stylet omitted)."
    },
    {
      "id": "proc-pneumothorax",
      "title": "Needle Thoracocentesis & Intercostal Chest Drain (Pneumothorax)",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "indications": "Tension pneumothorax (acute desaturation, bradycardia, hypotension, shifted mediastinum) or symptomatic pneumothorax on ventilation/CPAP [SA STG 19.2.2].",
      "contraindications": "No contraindication in life-threatening tension pneumothorax; confirm not congenital diaphragmatic hernia (CDH) on CXR if stable.",
      "landmarks": "Emergency needle decompression: 2nd intercostal space, midclavicular line (superior border of 3rd rib). Definitive chest drain: 4th–5th ICS, anterior-to-midaxillary line (safe triangle, avoiding breast bud).",
      "equipment": "Emergency: 22–24G IV cannula or butterfly + 3-way tap + 20 mL syringe. Drain: 8–12 Fr neonatal chest tube, sterile prep, local anaesthetic, underwater seal drainage bottle, 4-0 suture.",
      "steps": [
        "Emergency: Prep 2nd ICS MCL; insert 22–24G cannula perpendicular over upper border of 3rd rib while aspirating; rush of air confirms decompression; connect 3-way tap and aspirate until stable.",
        "Definitive drain: Sterile prep + lignocaine 1% (max 3 mg/kg); small skin incision at 5th ICS anterior axillary line; blunt dissection with mosquito forceps over upper border of rib into pleura.",
        "Advance 8–10 Fr chest tube anteriorly/superiorly 2–3 cm inside chest; connect to underwater seal (bubbling/swinging confirms placement); suture securely and confirm on CXR."
      ],
      "complications": "Lung laceration, intercostal vessel injury, phrenic nerve injury, breast bud injury (stay lateral to nipple line), re-expansion oedema."
    },
    {
      "id": "proc-nec-drain",
      "title": "Pre-Transfer Peritoneal Pencil Drain for Perforated NEC [SA STG 19.3.1]",
      "tags": [
        "[SA STG]"
      ],
      "indications": "Bowel perforation (pneumoperitoneum) or progressive deterioration in NEC requiring abdominal decompression prior to transfer to tertiary paediatric surgery [SA STG 19.3.1].",
      "contraindications": "Do not delay definitive laparotomy if paediatric surgery is immediately on-site and infant is stable.",
      "landmarks": "Right or left lower quadrant (lateral to rectus muscle, halfway between umbilicus and ASIS, avoiding liver/spleen).",
      "equipment": "Sterile drape/gloves, antiseptic, local anaesthetic, scalpel, mosquito forceps/clamp, ~5 mm sterile pencil drain (Penrose/soft drain), 4-0 PDS/silk suture, sterile specimen pot, gauze/urine bag.",
      "steps": [
        "Strict sterile prep and local infiltration in RLQ/LLQ; make small (~5–8 mm) skin incision.",
        "Use mosquito forceps to bluntly dissect down to peritoneum; pierce peritoneum with gentle stab using closed forceps and slightly stretch puncture site [SA STG 19.3.1].",
        "Note character of draining fluid (meconium/faeculent/air/blood) and send sample for microscopy and culture [SA STG 19.3.1].",
        "Insert ~5 mm pencil drain 1.5–2 cm into peritoneal cavity using forceps; fix to skin with 4-0 stitch (e.g. PDS); cover with gauze pad or urine collecting bag [SA STG 19.3.1]."
      ],
      "complications": "Bowel/vessel injury, drain dislodgement, ongoing fluid/protein loss (replace IV crystalloid/colloid aggressively during transfer)."
    },
    {
      "id": "proc-exchange",
      "title": "Double-Volume Exchange Transfusion [SA STG 19.2.1]",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "indications": "TSB at/above SA STG Ch. 19 exchange threshold, or ANY clinical sign of Acute Bilirubin Encephalopathy regardless of TSB [SA STG 19.2.1].",
      "contraindications": "No absolute contraindication in ABE; stabilise airway/hypoglycaemia/hypothermia concurrently.",
      "landmarks": "UVC (preferred single-catheter push-pull or UVC-in / UAC-out isovolumetric). Total volume = 2 × 80 mL/kg = 160 mL/kg (replaces ~85% of neonatal RBCs).",
      "equipment": "Fresh (<5–7d), irradiated, leucodepleted, CMV-negative, O-negative (or ABO/Rh crossmatched against mother) whole blood/reconstituted PRBC+FFP (Hct ~45–50%), blood warmer (37°C), exchange set with 4-way stopcock, waste bag, ECG/SpO2 monitor, calcium gluconate 10% at bedside.",
      "steps": [
        "Keep NPO + OGT; baseline labs (TSB, FBC, Ca2+, glucose, K+, blood gas); warm blood gently to 37°C.",
        "Use aliquot volumes of 5 mL/kg (max 5–10 mL in VLBW, 10–20 mL in term) over 2–3 min per cycle (total procedure ~60–90 min).",
        "Gently agitate blood bag every 15 min to prevent RBC settling; monitor HR, SpO2, BP, and temp continuously.",
        "Send post-exchange TSB, FBC, glucose, K+, and Ca2+ (citrate binds Ca2+); resume intensive phototherapy immediately and monitor for rebound TSB at 4–6h."
      ],
      "complications": "Hypocalcaemia, hyperkalaemia, hypoglycaemia, thrombocytopenia, NEC, catheter sepsis, air embolism, volume overload/shock."
    },
    {
      "id": "proc-iv-io-ogt",
      "title": "Peripheral IV, Intraosseous (IO) Access & Oro-/Nasogastric Tube",
      "tags": [
        "[SA STG]",
        "[Gomella's]"
      ],
      "indications": "IV/IO: fluids, antibiotics, dextrose, resuscitation when UVC unavailable. OGT/NGT: enteral EBM feeding (<32–34 wks), gastric decompression (NEC/CPAP/CDH).",
      "contraindications": "IO: fracture/infection at site. NGT: avoid nasal route in neonates with respiratory distress (obligate nose breathers — prefer OGT!).",
      "landmarks": "IO: Proximal anteromedial tibia, 1–2 cm below tibial tuberosity. OGT depth: tip of nose/lip → earlobe → midpoint between xiphoid and umbilicus (NEMU).",
      "equipment": "IV: 24G–26G cannula. IO: neonatal/15G–18G IO needle. OGT: 5–6 Fr (<1.5 kg) or 8 Fr (≥1.5 kg) feeding tube, pH strip, syringe.",
      "steps": [
        "Peripheral IV: transilluminate dorsum of hand/foot/scalp; insert 24G cannula at shallow 15° angle; confirm easy flush without blanching (remember: max peripheral dextrose = 12.5%).",
        "IO (emergency if UVC/IV fails): sterile prep, insert perpendicular at anteromedial proximal tibia with gentle twisting until pop/loss of resistance; confirm marrow aspirate/free flush.",
        "OGT: measure NEMU length; insert gently via mouth; confirm placement by aspirating gastric content (pH ≤5.5) and observing absence of coughing/desaturation; mark cm at lip and tape securely."
      ],
      "complications": "Extravasation necrosis (especially Ca++ / >12.5% dextrose), compartment syndrome (IO), oesophageal perforation or vagal bradycardia (OGT)."
    }
  ],
  "emergencyDrDrugs": [
    {
      "drug": "Adrenaline (Epinephrine) 1:10 000",
      "indication": "Asystole / HR <60 bpm despite 60s effective PPV + compressions",
      "dose": "IV (UVC): 0.1 mL/kg (0.01 mg/kg) — repeat up to 3×; ET: 1 mL/kg (0.1 mg/kg)",
      "route": "IV (preferred) / ET",
      "notes": "Flush IV with 0.5–1 mL NaCl 0.9%. NEVER confuse 1:1000 with 1:10 000!",
      "source": "[SA STG 19.1]"
    },
    {
      "drug": "Sodium Chloride 0.9% (Normal Saline)",
      "indication": "Hypovolaemia / acute blood loss / poor perfusion",
      "dose": "10–20 mL/kg slow IV over 5–10 minutes",
      "route": "IV / UVC",
      "notes": "Use 10 mL/kg cautiously in preterm <32 wks (IVH risk).",
      "source": "[SA STG 19.1]"
    },
    {
      "drug": "Dextrose 10% Water",
      "indication": "Hypoglycaemia (<2.6 mmol/L)",
      "dose": "2.5 mL/kg (250 mg/kg) IV bolus (DR range 2.5–5 mL/kg) — DO NOT repeat bolus",
      "route": "IV / UVC",
      "notes": "Follow immediately with continuous 10% dextrose infusion 6–12 mg/kg/min.",
      "source": "[SA STG 19.1 / 19.7.2]"
    },
    {
      "drug": "Naloxone",
      "indication": "Maternal opiate administration + apnoeic infant (ONLY after PPV established)",
      "dose": "0.1 mg/kg",
      "route": "ET / IV / SC / IM",
      "notes": "Contraindicated in infants of opioid-dependent mothers (precipitates acute withdrawal/seizures).",
      "source": "[SA STG 19.1]"
    },
    {
      "drug": "Vitamin K1 (Phytomenadione)",
      "indication": "Universal birth prophylaxis against VKDB",
      "dose": "Term: 1 mg IM; Preterm: 0.5 mg IM (single dose)",
      "route": "IM (anterolateral thigh)",
      "notes": "Administer after initial stabilization; oral prophylaxis not recommended.",
      "source": "[SA STG 19.8.1]"
    }
  ],
  "formulary": [
    {
      "id": "drug-ampicillin",
      "name": "Ampicillin",
      "drugClass": "Beta-lactam (Aminopenicillin) — cell wall synthesis inhibitor",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.5.1, 19.5.2, 19.3.1)",
      "indication": "1st-line empiric neonatal sepsis (with Gentamicin), meningitis (with Cefotaxime), NEC (with Gentamicin + Metronidazole)",
      "route": "IV (slow bolus over 3–5 min or 15–30 min infusion)",
      "stratifiedDosing": "≤34 wks & ≤7 days: 50 mg/kg/dose q12h | ≤34 wks & 8–28 days: 75 mg/kg/dose q12h | >34 wks & ≤28 days: 50 mg/kg/dose q8h",
      "duration": "Sepsis: 5–7 days; NEC: 7 days; Meningitis: 14 days",
      "maxDose": "Use higher meningitis/8–28d dosing strictly per GA/PNA table; adjust in severe renal impairment",
      "adjustments": "Extend interval in oliguric AKI / HIE renal injury; use birthweight in week 1, working weight thereafter (if >BW).",
      "adverseTdm": "Rash, diarrhoea, seizures with massive overdose/renal failure; no routine TDM.",
      "contraindications": "Severe beta-lactam anaphylaxis (extremely rare in neonates)."
    },
    {
      "id": "drug-gentamicin",
      "name": "Gentamicin",
      "drugClass": "Aminoglycoside — 30S ribosomal protein synthesis inhibitor (bactericidal)",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.5.2, 19.3.1)",
      "indication": "1st-line empiric neonatal sepsis (with Ampicillin) & NEC",
      "route": "IV (infuse over 30 min) or IM",
      "stratifiedDosing": "Week 1: <32 wks GA: 5 mg/kg/dose q36h | ≥32 wks GA: 5 mg/kg/dose q24h (NEC: 5 mg/kg q24h)",
      "duration": "5–7 days (stop at 48–72h if cultures negative & well)",
      "maxDose": "Adjust based on TDM trough/peak levels",
      "adjustments": "HIGH RISK in HIE/therapeutic hypothermia & oliguric AKI — extend interval to q36–48h and check trough before 2nd/3rd dose!",
      "adverseTdm": "Nephrotoxicity, ototoxicity. SA STG TDM targets: Trough (pre-dose) <1 mg/L; Peak (1h post-dose) >8 mg/L.",
      "contraindications": "Avoid co-administration with furosemide/vancomycin without close renal & TDM monitoring; do not mix in same syringe as ampicillin."
    },
    {
      "id": "drug-cefotaxime",
      "name": "Cefotaxime",
      "drugClass": "3rd-generation Cephalosporin — cell wall inhibitor (excellent CSF penetration)",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.5.1)",
      "indication": "1st-line neonatal bacterial meningitis (with Ampicillin)",
      "route": "IV over 30 minutes",
      "stratifiedDosing": "<32 wks & <14d: 50 mg/kg q12h | <32 wks & 14–28d: 50 mg/kg q8h | ≥32 wks & ≤7d: 50 mg/kg q12h | ≥32 wks & 8–28d: 50 mg/kg q8h",
      "duration": "21 days for neonatal bacterial meningitis",
      "maxDose": "50 mg/kg/dose",
      "adjustments": "Reduce frequency in severe renal failure; safe in neonatal jaundice & with IV calcium (unlike ceftriaxone).",
      "adverseTdm": "Neutropenia, eosinophilia, fungal overgrowth, ESBL selection; monitor FBC.",
      "contraindications": "NEVER substitute Ceftriaxone in neonates (bilirubin displacement + fatal Ca-ceftriaxone precipitates)."
    },
    {
      "id": "drug-piptazo",
      "name": "Piperacillin / Tazobactam",
      "drugClass": "Antipseudomonal Ureidopenicillin + Beta-lactamase inhibitor",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.5.2)",
      "indication": "2nd-line empiric / nosocomial neonatal sepsis (with Amikacin)",
      "route": "IV infusion over 30 minutes",
      "stratifiedDosing": "<7 days PNA: 50–100 mg/kg/dose q12h | >7 days PNA: 50–100 mg/kg/dose q6–8h (expressed as piperacillin component)",
      "duration": "7 days (reassess with cultures)",
      "maxDose": "100 mg/kg/dose",
      "adjustments": "Extend interval in renal impairment; provides full anaerobic cover — NO additional metronidazole needed [SA STG].",
      "adverseTdm": "Thrombocytopenia, elevated transaminases, hypokalaemia; monitor FBC & U&E.",
      "contraindications": "Beta-lactam hypersensitivity."
    },
    {
      "id": "drug-amikacin",
      "name": "Amikacin",
      "drugClass": "Aminoglycoside — 30S ribosomal inhibitor (active against gentamicin-resistant Gram-negatives)",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.5.2)",
      "indication": "2nd-line empiric / nosocomial neonatal sepsis (with Piperacillin/tazobactam)",
      "route": "IV infusion over 30 minutes",
      "stratifiedDosing": "15 mg/kg/dose every 24 hours (extend interval to q36–48h in ELBW/renal impairment per TDM)",
      "duration": "7 days",
      "maxDose": "15 mg/kg/dose (verify TDM)",
      "adjustments": "Extend interval in HIE/hypothermia & AKI; do TDM where available [SA STG].",
      "adverseTdm": "Nephrotoxicity, ototoxicity; monitor creatinine & TDM trough (<5 mg/L) / peak (20–30 mg/L).",
      "contraindications": "Avoid concurrent nephrotoxins without TDM."
    },
    {
      "id": "drug-metronidazole",
      "name": "Metronidazole",
      "drugClass": "Nitroimidazole — anaerobic bactericidal DNA disruptor",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.3.1, 19.5.2)",
      "indication": "NEC & intra-abdominal/anaerobic neonatal sepsis (NOT needed if already on Piperacillin/tazobactam + Amikacin)",
      "route": "IV infusion over 60 minutes (or oral)",
      "stratifiedDosing": "Loading dose: 15 mg/kg IV over 60 min; Maintenance: ≤4 wks PNA: 7.5 mg/kg q12h | >4 wks PNA: 7.5 mg/kg q8h",
      "duration": "NEC: 7 days; Intra-abdominal sepsis: 10 days",
      "maxDose": "7.5 mg/kg/dose maintenance",
      "adjustments": "Hepatically metabolised — reduce/extend interval in severe hepatic dysfunction or ELBW <28 wks.",
      "adverseTdm": "Dark urine, GI upset, rare neurotoxicity with prolonged courses.",
      "contraindications": "Not required when already receiving piperacillin/tazobactam [SA STG]."
    },
    {
      "id": "drug-amphotericin",
      "name": "Amphotericin B Deoxycholate",
      "drugClass": "Polyene antifungal — binds fungal ergosterol",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.5.2)",
      "indication": "Proven or strongly suspected neonatal fungal (Candida) septicaemia",
      "route": "IV infusion in 5% Dextrose Water over 4 hours (NEVER mix in NaCl 0.9% — precipitates!)",
      "stratifiedDosing": "1–1.5 mg/kg/day IV once daily over 4 hours",
      "duration": "14 days (from last negative blood culture)",
      "maxDose": "1.5 mg/kg/day",
      "adjustments": "Monitor renal function (creatinine) and serum K+/Mg2+ daily — supplement K+ as needed [SA STG].",
      "adverseTdm": "Nephrotoxicity, hypokalaemia, hypomagnesaemia, anaemia, infusion reactions.",
      "contraindications": "Incompatible with saline/electrolyte solutions — flush line with 5% dextrose."
    },
    {
      "id": "drug-penicillin-g",
      "name": "Benzylpenicillin (Penicillin G) / Benzathine / Procaine",
      "drugClass": "Natural Penicillin — anti-treponemal bactericidal",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.5.4)",
      "indication": "Early congenital syphilis (symptomatic vs asymptomatic exposure)",
      "route": "Pen G: IV | Benzathine & Procaine: STRICTLY IM anterolateral thigh (NEVER IV!)",
      "stratifiedDosing": "Asymptomatic exposure: Benzathine benzylpenicillin 50 000 units/kg IM single dose | Symptomatic: Pen G 50 000 units/kg IV q12h × 10d OR Procaine penicillin 50 000 units/kg IM daily × 10d",
      "duration": "Asymptomatic: 1 dose; Symptomatic: 10 days",
      "maxDose": "50 000 units/kg/dose",
      "adjustments": "If any dose missed >24h in symptomatic 10-day course, restart course.",
      "adverseTdm": "Jarisch-Herxheimer reaction (fever/hypotension in first 24h), local IM pain.",
      "contraindications": "Procaine & Benzathine penicillin MUST NEVER be given IV (fatal embolic arrest) [SA STG]."
    },
    {
      "id": "drug-caffeine",
      "name": "Caffeine Citrate",
      "drugClass": "Methylxanthine — adenosine receptor antagonist / respiratory stimulant",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.3.4)",
      "indication": "Apnoea of prematurity (and extubation facilitation in <32 wks)",
      "route": "Oral (strongly recommended — extemporaneously compounded) or IV over 30 min",
      "stratifiedDosing": "Loading: 20 mg/kg once; Maintenance: 5 mg/kg every 24 hours starting 24h after load (20 mg caffeine citrate = 10 mg caffeine base)",
      "duration": "Continue until apnoea-free for 7 consecutive days",
      "maxDose": "Verify citrate vs base salt carefully (2:1 ratio) to prevent 2-fold overdose!",
      "adjustments": "Long half-life (~70–100h in preterms); hold dose if resting HR >180–200 bpm.",
      "adverseTdm": "Tachycardia, jitteriness, feeding intolerance, diuresis; routine TDM usually not required.",
      "contraindications": "Severe tachyarrhythmia."
    },
    {
      "id": "drug-aminophylline",
      "name": "Aminophylline",
      "drugClass": "Methylxanthine (use ONLY if Caffeine Citrate unavailable)",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.3.4)",
      "indication": "Alternative for apnoea of prematurity when caffeine is unavailable",
      "route": "IV (load over 30 min) or oral",
      "stratifiedDosing": "Loading: 8 mg/kg; Maintenance: 1.5–3 mg/kg/dose every 8 hours starting 8h after load",
      "duration": "Continue until apnoea-free for 7 days",
      "maxDose": "Titrate to blood level",
      "adjustments": "Narrow therapeutic window — monitor HR & blood levels closely.",
      "adverseTdm": "Target blood level 10–12 µg/mL [SA STG]; tachycardia, seizures, vomiting, hyperglycaemia.",
      "contraindications": "Avoid if caffeine citrate is available (caffeine is safer & once-daily)."
    },
    {
      "id": "drug-phenobarbitone",
      "name": "Phenobarbitone (Phenobarbital)",
      "drugClass": "Barbiturate — GABA-A receptor agonist",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.6.2, 19.10)",
      "indication": "1st-line neonatal seizures; NAS seizures/non-opioid withdrawal",
      "route": "IV (loading over 10 min) or oral (maintenance / NAS)",
      "stratifiedDosing": "Seizures: Load 20 mg/kg IV over 10 min; refractory: add 10 mg/kg doses up to 40 mg/kg total; Maintenance 4 mg/kg/day IV/oral starting 12–24h later. NAS: 20 mg/kg oral load → 4 mg/kg/day in 2 divided doses",
      "duration": "Short-term for acute provoked seizures; wean by 2 mg/kg/dose q48h in NAS [SA STG]",
      "maxDose": "40 mg/kg cumulative loading dose",
      "adjustments": "Reduced clearance in HIE/therapeutic hypothermia & hepatic impairment.",
      "adverseTdm": "Respiratory depression/apnoea, sedation, hypotension; monitor cardiorespiratory status.",
      "contraindications": "Porphyria; always have airway/PPV support at bedside."
    },
    {
      "id": "drug-midazolam",
      "name": "Midazolam",
      "drugClass": "Short-acting Benzodiazepine — GABA-A modulator",
      "stgTier": "SA STG",
      "level": "Hospital Level — High Care / ICU (Ch. 19.6.2)",
      "indication": "2nd-line neonatal seizures refractory to phenobarbitone",
      "route": "IV (load over 10 min, then continuous infusion)",
      "stratifiedDosing": "Loading: 0.05 mg/kg IV over 10 min; Continuous infusion: 0.03–0.3 mg/kg/hour",
      "duration": "ICU/high-care titration until seizure control",
      "maxDose": "0.3 mg/kg/hour",
      "adjustments": "Accumulates in preterm infants & hepatic/renal impairment — titrate to minimum effective rate.",
      "adverseTdm": "Apnoea, hypotension (especially rapid bolus in preterms), myoclonus.",
      "contraindications": "Requires high-care/ICU cardiorespiratory & ventilatory backup [SA STG]."
    },
    {
      "id": "drug-lidocaine",
      "name": "Lidocaine (Lignocaine)",
      "drugClass": "Class Ib Sodium Channel Blocker",
      "stgTier": "SA STG",
      "level": "Hospital Level — High Care / ICU (Ch. 19.6.2)",
      "indication": "2nd-line refractory neonatal seizures in TERM NORMOTHERMIC neonates",
      "route": "IV infusion under continuous ECG monitoring",
      "stratifiedDosing": "Loading: 2 mg/kg IV over 10 minutes (followed by specialist-directed tapering infusion — verify local ICU protocol)",
      "duration": "Short tapering infusion (24–36h) per specialist",
      "maxDose": "Reduce dosing strictly if hypothermic/preterm — SA STG restricts standard dose to term normothermic",
      "adjustments": "Hepatically cleared — high toxicity risk during therapeutic hypothermia!",
      "adverseTdm": "Cardiac arrhythmias (bradycardia, AV block, VT), hypotension, paradoxical seizures at toxic levels.",
      "contraindications": "NEVER combine with Phenytoin; contraindicated in congenital heart block/arrhythmias."
    },
    {
      "id": "drug-dextrose10",
      "name": "Dextrose 10% (and 15% Central)",
      "drugClass": "Carbohydrate / Hypertonic Glucose Solution",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.7.2)",
      "indication": "Neonatal hypoglycaemia (<2.6 mmol/L)",
      "route": "10%–12.5%: Peripheral IV or UVC | 15%: CENTRAL LINE ONLY (UVC/PICC)",
      "stratifiedDosing": "Bolus: 10% Dextrose 2.5 mL/kg (250 mg/kg) IV ONCE (do NOT repeat) → Infusion: 6–12 mg/kg/min (10% Dex); refractory: 15% Dex ≥15 mg/kg/min via central line",
      "duration": "Until blood glucose stable ≥2.6 mmol/L on enteral feeds",
      "maxDose": "Peripheral line max 12.5% dextrose concentration",
      "adjustments": "Check heel-prick glucose 30 min after change, then 1–2 hourly.",
      "adverseTdm": "Rebound hypoglycaemia (if bolus repeated), hyperglycaemia/osmotic diuresis, extravasation necrosis (>12.5% peripheral).",
      "contraindications": "NEVER infuse 15% or 50% dextrose peripherally."
    },
    {
      "id": "drug-calcium-gluconate",
      "name": "Calcium Gluconate 10%",
      "drugClass": "Electrolyte / Mineral Supplement",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.7.1)",
      "indication": "Symptomatic neonatal hypocalcaemia (Total Ca <1.8 mmol/L or iCa <0.7 mmol/L) & hypocalcaemic seizures",
      "route": "IV (dilute 1:1 with 5% dextrose or NaCl 0.9% for acute seizure infusion over 10 min)",
      "stratifiedDosing": "Symptomatic: 100–200 mg/kg/dose (1–2 mL/kg) IV q6–8h | Seizures: 100–200 mg/kg IV over 10 min (repeat in 15 min if needed). 1 mL = 100 mg = 10 mg elemental Ca = 0.23 mmol",
      "duration": "Until Ca2+ normalised & oral intake established",
      "maxDose": "200 mg/kg/dose",
      "adjustments": "ALWAYS correct hypomagnesaemia FIRST (MgSO4 50% 0.25 mL/kg IV) [SA STG].",
      "adverseTdm": "Bradycardia/asystole (continuous ECG monitor — stop if HR <100!), severe extravasation tissue necrosis.",
      "contraindications": "NEVER mix with Sodium Bicarbonate or Phosphate; NEVER co-infuse with Ceftriaxone."
    },
    {
      "id": "drug-mgso4",
      "name": "Magnesium Sulphate 50%",
      "drugClass": "Electrolyte Supplement",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.7.1)",
      "indication": "Hypomagnesaemia (especially before treating refractory neonatal hypocalcaemia)",
      "route": "IV (diluted, slow infusion with monitoring)",
      "stratifiedDosing": "0.25 mL/kg IV of 50% MgSO4 solution (= 125 mg/kg MgSO4) [SA STG 19.7.1]",
      "duration": "Monitor serum Mg2+ until deficit corrected",
      "maxDose": "Monitor Mg2+ levels & deep tendon reflexes/respiration",
      "adjustments": "Caution in renal failure / oliguria (renally excreted).",
      "adverseTdm": "Hypotension, respiratory depression, hypotonia, bradycardia.",
      "contraindications": "Hypermagnesaemia, heart block."
    },
    {
      "id": "drug-ibuprofen",
      "name": "Ibuprofen (Oral — PDA Closure)",
      "drugClass": "NSAID — Cyclooxygenase (COX) inhibitor reducing PGE2",
      "stgTier": "SA STG",
      "level": "Hospital Level — Specialist Consult (Ch. 19.3.2)",
      "indication": "Closure of echo-confirmed haemodynamically significant PDA in preterm neonates <14 days old",
      "route": "Oral (via OGT)",
      "stratifiedDosing": "Dose 1: 10 mg/kg; Dose 2 (at 24h): 5 mg/kg; Dose 3 (at 48h): 5 mg/kg",
      "duration": "3 doses over 48 hours",
      "maxDose": "10–5–5 mg/kg course",
      "adjustments": "Monitor urine output, creatinine, platelets, and stool occult blood before each dose.",
      "adverseTdm": "Oliguria/AKI, GI bleeding/perforation, platelet dysfunction, bilirubin displacement.",
      "contraindications": "Duct-dependent CHD (MUST do echo first!), thrombocytopenia, active bleeding/IVH, NEC, renal failure [SA STG]."
    },
    {
      "id": "drug-furosemide",
      "name": "Furosemide",
      "drugClass": "Loop Diuretic — NKCC2 inhibitor",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.3.2, 19.4.1)",
      "indication": "Neonatal cardiac failure / pulmonary oedema / PDA-related fluid overload",
      "route": "IV (slow) or oral",
      "stratifiedDosing": "1 mg/kg/24 hours (may give q12–24h in term infants; q24–48h in preterms)",
      "duration": "Short-term symptom control",
      "maxDose": "1–2 mg/kg/dose (specialist)",
      "adjustments": "Long half-life in preterms (<32 wks) — risk of ototoxicity & nephrocalcinosis with chronic use.",
      "adverseTdm": "Hypokalaemia, hyponatraemia, metabolic alkalosis, ototoxicity (synergistic with aminoglycosides), nephrocalcinosis.",
      "contraindications": "Anuria, hypovolaemia."
    },
    {
      "id": "drug-dopamine",
      "name": "Dopamine",
      "drugClass": "Catecholamine Inotrope / Vasopressor",
      "stgTier": "SA STG",
      "level": "Hospital Level — High Care / ICU (Ch. 19.5.2)",
      "indication": "Neonatal hypotension (term <60/40, preterm <50/35, or MAP < GA + 5–10 mmHg) refractory to cautious volume",
      "route": "Continuous IV infusion (central line / UVC preferred; short-term secure peripheral only with vigilant extravasation checks)",
      "stratifiedDosing": "5–15 mcg/kg/minute continuous IV infusion (titrate to MAP ≥ GA + 5–10 mmHg)",
      "duration": "Continue as long as needed to maintain perfusion/BP; wean gradually",
      "maxDose": "15–20 mcg/kg/min",
      "adjustments": "Verify stock concentration & infusion rate with built-in Infusion Converter (watch mcg vs mg 1000-fold error!).",
      "adverseTdm": "Tachycardia, arrhythmias, peripheral vasoconstriction, severe extravasation ischaemia, raised PVR at high doses.",
      "contraindications": "Uncorrected tachyarrhythmia; do not infuse through UAC."
    },
    {
      "id": "drug-ivig",
      "name": "Immunoglobulin (IVIG)",
      "drugClass": "Polyclonal Human IgG — blocks reticuloendothelial Fc receptors",
      "stgTier": "SA STG",
      "level": "Hospital Level — Specialist Consult (Ch. 19.2.1)",
      "indication": "Confirmed Rh or ABO isoimmune haemolysis (DAT+) with TSB rising >17 µmol/L/hr despite intensive phototherapy or approaching exchange threshold",
      "route": "IV infusion over 1 hour",
      "stratifiedDosing": "500 mg/kg IV over 1 hour; may repeat ONCE after 6–8 hours [SA STG 19.2.1]",
      "duration": "1–2 doses",
      "maxDose": "500 mg/kg/dose (max 2 doses)",
      "adjustments": "Continue intensive phototherapy during & after infusion; monitor TSB 4-hourly.",
      "adverseTdm": "Infusion reactions, rare NEC association (monitor abdomen), fluid overload.",
      "contraindications": "IgA deficiency with anti-IgA antibodies (not relevant in neonates)."
    },
    {
      "id": "drug-morphine-nas",
      "name": "Morphine Sulphate (NAS / Analgesia)",
      "drugClass": "Opioid Agonist",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.10)",
      "indication": "Opioid Neonatal Abstinence Syndrome (NAS); procedural/ventilator analgesia (ICU)",
      "route": "Oral or IV (according to clinical status)",
      "stratifiedDosing": "NAS Opioid Withdrawal: 100 mcg/kg (0.1 mg/kg) stat oral/IV; titrate per Modified Finnegan score; wean DOSE by 10–20% every 24–48h (NOT interval) until 20 mcg/kg, stop at 10 mcg/kg/day [SA STG 19.10]",
      "duration": "Wean after 24–48h stability; observe 48h after stopping",
      "maxDose": "Double-check mcg vs mg! 100 mcg/kg = 0.1 mg/kg (10-fold error risk!)",
      "adjustments": "Prolonged clearance in preterms & HIE/hypothermia.",
      "adverseTdm": "Respiratory depression, apnoea, constipation, hypotension, urinary retention.",
      "contraindications": "Unmonitored respiratory depression."
    },
    {
      "id": "drug-nahco3",
      "name": "Sodium Bicarbonate 4.2%",
      "drugClass": "Alkalinising Agent (Last-Resort Acidosis Buffer)",
      "stgTier": "SA STG",
      "level": "Hospital Level (Ch. 19.2.2)",
      "indication": "Severe refractory metabolic acidosis (pH ≤7.0) ONLY after optimising PaO2, PaCO2, BP, hydration, and anaemia",
      "route": "Slow IV infusion (diluted; NEVER bolus rapidly in preterms — IVH risk)",
      "stratifiedDosing": "4.2% solution (1 mmol = 2 mL): mmol needed = Base Excess × 0.3 × weight (kg); give ½ correction initially slowly [SA STG 19.2.2]",
      "duration": "Single half-correction then reassess blood gas",
      "maxDose": "Do NOT use for respiratory acidosis (worsens intracellular CO2!)",
      "adjustments": "Ensure adequate ventilation first so generated CO2 can be exhaled.",
      "adverseTdm": "Hypernatraemia, hyperosmolarity → IVH in preterms, paradoxical CNS acidosis, hypocalcaemia, extravasation.",
      "contraindications": "NEVER infuse with Calcium-containing solutions (precipitates!) [SA STG]."
    }
  ],
  "notInStgBlock": [
    {
      "drug": "Levetiracetam (Neonatal Seizures)",
      "status": "[Not in SA STG]",
      "note": "Used in some international/tertiary NICUs as 2nd-line seizure therapy (40–60 mg/kg load), but SA STG Ch. 19.6.2 specifies Phenobarbitone (1st-line) → Midazolam or Lidocaine (2nd-line). Follow SA STG unless directed by tertiary paediatric neurologist."
    },
    {
      "drug": "Paracetamol IV/Oral for PDA Closure",
      "status": "[Not in SA STG]",
      "note": "Used as off-label alternative when NSAIDs are contraindicated (15 mg/kg q6h × 3d), but SA STG Ch. 19.3.2 specifies oral Ibuprofen (10–5–5 mg/kg). Specialist consult only."
    },
    {
      "drug": "Inhaled Nitric Oxide (iNO) & Sildenafil for PPHN",
      "status": "[Not in SA STG — Tertiary ICU Only]",
      "note": "Tertiary NICU rescue therapy for severe PPHN (OI >20–25). Stabilise per SA STG and refer early."
    },
    {
      "drug": "Glucagon / Diazoxide (Refractory Hyperinsulinaemic Hypoglycaemia)",
      "status": "[Not in SA STG — Tertiary Endo]",
      "note": "Used only after specialist endocrine workup of congenital hyperinsulinism when central 15% dextrose ≥15 mg/kg/min fails."
    }
  ],
  "referenceNorms": {
    "vitals": [
      {
        "group": "ELBW / <28 wks",
        "hr": "130–170 bpm",
        "rr": "40–60 /min",
        "map": "≥ GA + 5 mmHg (≥30–33 mmHg)",
        "spo2": "90–95% [SA STG]",
        "temp": "36.5–37.5°C"
      },
      {
        "group": "Preterm 28–34 wks",
        "hr": "120–160 bpm",
        "rr": "40–60 /min",
        "map": "≥ GA + 5–10 mmHg (≥35–42 mmHg)",
        "spo2": "90–95% [SA STG]",
        "temp": "36.5–37.5°C"
      },
      {
        "group": "Late Preterm 34–36 wks",
        "hr": "120–160 bpm",
        "rr": "40–60 /min",
        "map": "≥ 40–45 mmHg (BP ≥50/35)",
        "spo2": "90–95% [SA STG]",
        "temp": "36.5–37.5°C"
      },
      {
        "group": "Term ≥37 wks",
        "hr": "100–160 bpm",
        "rr": "30–60 /min",
        "map": "≥ 45–55 mmHg (BP ≥60/40; HIE 70/35)",
        "spo2": "95–100% (room air) / 90–95% (on O2)",
        "temp": "36.5–37.5°C"
      }
    ],
    "labsSI": [
      {
        "param": "Blood Glucose (Whole blood)",
        "siRange": "2.6–6.8 mmol/L [SA STG]",
        "usRef": "(47–122 mg/dL)",
        "note": "<2.6 mmol/L = Hypoglycaemia (treat immediately)"
      },
      {
        "param": "Total Serum Bilirubin (Term peak)",
        "siRange": "<275 µmol/L (physiological) [SA STG]",
        "usRef": "(<16 mg/dL)",
        "note": "Plot by hours of life & GA on SA STG chart; 1 mg/dL = 17.1 µmol/L"
      },
      {
        "param": "Conjugated Bilirubin",
        "siRange": "<30 µmol/L AND <20% of TSB [SA STG]",
        "usRef": "(<1.75 mg/dL)",
        "note": "≥30 µmol/L or >20% = ALWAYS pathological"
      },
      {
        "param": "Total Serum Calcium",
        "siRange": "1.8–2.6 mmol/L [SA STG]",
        "usRef": "(7.2–10.4 mg/dL)",
        "note": "<1.8 mmol/L = Hypocalcaemia"
      },
      {
        "param": "Ionised Calcium",
        "siRange": "0.7–1.3 mmol/L (target >1.0) [SA STG]",
        "usRef": "(2.8–5.2 mg/dL)",
        "note": "<0.7 mmol/L = Acute hypocalcaemia"
      },
      {
        "param": "Serum Sodium (Na+)",
        "siRange": "135–145 mmol/L",
        "usRef": "(135–145 mEq/L)",
        "note": "Monitor daily in ELBW (high transepidermal water loss)"
      },
      {
        "param": "Serum Potassium (K+)",
        "siRange": "3.5–5.5 mmol/L (up to 6.0 in ELBW wk 1)",
        "usRef": "(3.5–5.5 mEq/L)",
        "note": "Exclude haemolysed heel-prick sample before treating"
      },
      {
        "param": "Haemoglobin / Haematocrit",
        "siRange": "Hb 14–20 g/dL | Hct 45–65%",
        "usRef": "(Maintain ≥40% in sick neonates [SA STG])",
        "note": "Hct >65% = Polycythaemia"
      },
      {
        "param": "CSF (Neonatal Meningitis Cutoff)",
        "siRange": "WCC ≤6/mm³ | Protein ≤1.0 g/L | Gluc ≥2/3 blood [SA STG]",
        "usRef": "(SA STG Ch. 19.5.1)",
        "note": "Preterms may have slightly higher baseline CSF protein up to 1.5 g/L"
      }
    ],
    "bloodGasSI": [
      {
        "param": "pH (Arterial)",
        "target": "7.35–7.45 (permissive ≥7.25 in preterm ventilation)",
        "critical": "pH ≤7.00 refractory → consider NaHCO3 4.2% [SA STG]"
      },
      {
        "param": "PaO2",
        "target": "8.0–10.5 kPa (60–80 mmHg) [SA STG]",
        "critical": "<8.0 kPa (60 mmHg) = hypoxaemia; >12 kPa = ROP risk in preterm"
      },
      {
        "param": "PaCO2",
        "target": "4.7–6.0 kPa (35–45 mmHg; permissive up to 7.3 kPa)",
        "critical": ">7.3–7.5 kPa (55 mmHg) → ventilatory support [SA STG]"
      },
      {
        "param": "HCO3- / Base Excess",
        "target": "HCO3 20–24 mmol/L | BE -4 to +4 mmol/L",
        "critical": "BE ≤-12 mmol/L at birth = significant perinatal acidosis"
      },
      {
        "param": "Unit Conversion",
        "target": "1 kPa = 7.5 mmHg  |  mmHg × 0.133 = kPa [SA STG]",
        "critical": "Always verify kPa vs mmHg before calculating OI or A–a gradient!"
      }
    ],
    "transfusionThresholds": [
      {
        "scenario": "Ventilated / Severe Cardiopulmonary Disease (Week 1)",
        "hb": "< 11.5–12.0 g/dL (Hct <35–40%)",
        "volume": "PRBC 10–15 mL/kg IV over 3–4h [SA STG]"
      },
      {
        "scenario": "On CPAP / Supplemental O2 (Week 1–2)",
        "hb": "< 10.0 g/dL (Hct <30%)",
        "volume": "PRBC 10–15 mL/kg IV over 3–4h [SA STG]"
      },
      {
        "scenario": "Stable Preterm on Room Air (Week 1–2)",
        "hb": "< 8.5–9.0 g/dL",
        "volume": "PRBC 10–15 mL/kg IV over 3–4h [SA STG]"
      },
      {
        "scenario": "Stable Preterm on Room Air (≥Week 3–4)",
        "hb": "< 7.5 g/dL (if symptomatic/poor weight gain/apnoea)",
        "volume": "PRBC 10–15 mL/kg IV over 3–4h [SA STG]"
      },
      {
        "scenario": "Acute Bleeding / Shock / Sick Sepsis / HIE / PDA",
        "hb": "Keep Hct ≥40% (Hb ≥13 g/dL) [SA STG]",
        "volume": "PRBC 10–15 mL/kg (faster if shock/bleeding)"
      }
    ]
  }
};
