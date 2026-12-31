/* Talley & O'Connor Clinical Examination (Ch 37–38) — SA-Aligned Visual Atlas & Interactive Summary Cards */
(function () {
  'use strict';

  const VISUAL_ATLAS = [
  {
    "id": "toc-fig-37-1a",
    "figure": "Fig 37.1 (Boys HC 0–5y)",
    "imgKey": "t37_1a.webp",
    "title": "WHO Head Circumference-for-Age Chart (Boys, Birth–5 Years)",
    "specialty_id": "neurodevelopment",
    "cross_tags": [
      "social-community",
      "neurology",
      "neonatology"
    ],
    "hubSection": "Growth & Development / SA Road to Health Booklet",
    "sourcePage": 9,
    "revealPrompt": "What anthropometric parameter is plotted here, and what single-measurement Z-score defines microcephaly vs macrocephaly?",
    "seeing": "WHO Child Growth Standards head circumference (OFC) curves for boys from birth to 5 years.",
    "elicit": "Use a non-stretchable tape across the supraorbital ridges anteriorly and the widest occipital prominence posteriorly; take the largest of three measurements to the nearest 0.1 cm.",
    "differentials": "Microcephaly (<-2 SD: congenital CMV/HIV/FASD, HIE, craniosynostosis); Macrocephaly (>+2 SD: hydrocephalus, familial megalencephaly, Sotos/storage disease).",
    "pearl": "Always measure parental OFCs before diagnosing pathological macrocephaly; crossing upward ≥2 major lines demands urgent neuroimaging for hydrocephalus (e.g. TB meningitis in SA).",
    "saNote": "SA Road to Health Booklet (RtHB) uses WHO Z-score lines (-3, -2, 0, +2, +3 SD) rather than Australian percentile charts.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open WHO Growth & OFC Plotter"
    }
  },
  {
    "id": "toc-fig-37-1b",
    "figure": "Fig 37.1 (Girls HC 0–5y)",
    "imgKey": "t37_1b.webp",
    "title": "WHO Head Circumference-for-Age Chart (Girls, Birth–5 Years)",
    "specialty_id": "neurodevelopment",
    "cross_tags": [
      "social-community",
      "neurology"
    ],
    "hubSection": "Growth & Development / SA Road to Health Booklet",
    "sourcePage": 10,
    "revealPrompt": "How does postnatal OFC velocity change from the first 3 months to 12 months, and why does deceleration matter?",
    "seeing": "WHO head circumference-for-age standards for girls (0–5 years), showing steepest velocity in the first 6 months.",
    "elicit": "Plot serial OFC measurements alongside weight and length on the RtHB; calculate growth velocity (~2 cm/mo in months 0–3, ~1 cm/mo in months 4–6, ~0.5 cm/mo in months 7–12).",
    "differentials": "Acquired microcephaly (Rett syndrome in girls, severe malnutrition, HIV encephalopathy); Communicating hydrocephalus (post-meningitic/TBM).",
    "pearl": "In a girl with normal birth OFC followed by head-growth deceleration and hand-wringing regression at 6–18 months, think Rett syndrome.",
    "saNote": "SA RtHB mandates OFC plotting at birth, 6 weeks, 10 weeks, 14 weeks, 6 months, and every well-child visit up to 2 years.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open WHO Growth & OFC Plotter"
    }
  },
  {
    "id": "toc-fig-37-1c",
    "figure": "Fig 37.1 (Boys Length/Height 0–5y)",
    "imgKey": "t37_1c.webp",
    "title": "WHO Length/Height-for-Age Chart (Boys, Birth–5 Years)",
    "specialty_id": "endocrinology",
    "cross_tags": [
      "social-community",
      "gastroenterology"
    ],
    "hubSection": "Endocrinology / Growth & Short Stature",
    "sourcePage": 11,
    "revealPrompt": "At what exact age do you switch from supine length to standing height, and what Z-score defines stunting?",
    "seeing": "WHO length (0–2y) and standing height (2–5y) standards for boys, illustrating the 0.7 cm transition step at 24 months.",
    "elicit": "Measure supine length with an infantometer (<2 years, two people: crown against fixed headboard, knees extended, feet dorsiflexed); switch to calibrated wall stadiometer ≥2 years.",
    "differentials": "Stunting (HAZ <-2 SD: chronic malnutrition, HIV, coeliac/chronic GI disease, GH deficiency, hypothyroidism, familial short stature, CDGP).",
    "pearl": "Stunting (HAZ <-2 SD) reflects chronic nutritional or endocrine insult; always compute Mid-Parental Height (MPH) and Upper:Lower segment ratio.",
    "saNote": "SA STG/RtHB defines moderate stunting as HAZ <-2 SD and severe stunting as HAZ <-3 SD.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open Growth, MPH & U:L Calculator"
    }
  },
  {
    "id": "toc-fig-37-1d",
    "figure": "Fig 37.1 (Girls Length/Height 0–5y)",
    "imgKey": "t37_1d.webp",
    "title": "WHO Length/Height-for-Age Chart (Girls, Birth–5 Years)",
    "specialty_id": "endocrinology",
    "cross_tags": [
      "social-community",
      "subspecialties"
    ],
    "hubSection": "Endocrinology / Growth & Short Stature",
    "sourcePage": 12,
    "revealPrompt": "What chromosomal condition must be excluded in EVERY girl with unexplained short stature even without classic stigmata?",
    "seeing": "WHO length/height-for-age curves for girls from birth to 5 years.",
    "elicit": "Plot height velocity over ≥6 months; if a child <2 years is measured standing, add 0.7 cm to convert to length (and subtract 0.7 cm if >2 years is measured supine).",
    "differentials": "Turner syndrome (45,X — karyotype mandatory in any unexplained short girl), hypothyroidism, chronic malnutrition/HIV, skeletal dysplasia.",
    "pearl": "In FC Paed(SA) exams, never forget karyotype for Turner syndrome in a short girl whose height falls well below her MPH target range.",
    "saNote": "SA STG Growth Monitoring uses WHO Z-scores; refer HAZ <-3 SD or crossing downwards across 2 Z-score lines.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open Growth & MPH Calculator"
    }
  },
  {
    "id": "toc-fig-37-1e",
    "figure": "Fig 37.1 (Boys Weight 0–5y)",
    "imgKey": "t37_1e.webp",
    "title": "WHO Weight-for-Age Chart (Boys, Birth–5 Years)",
    "specialty_id": "gastroenterology",
    "cross_tags": [
      "social-community",
      "hiv-tb"
    ],
    "hubSection": "Nutrition, SAM & Growth Faltering",
    "sourcePage": 13,
    "revealPrompt": "Which anthropometric index (WAZ vs WHZ/MUAC) diagnoses Severe Acute Malnutrition (SAM) in South Africa?",
    "seeing": "WHO weight-for-age curves for boys (0–5 years), used to track underweight (WAZ <-2 SD) and growth faltering.",
    "elicit": "Weigh infants naked on a calibrated digital pan scale; weigh older children in light underwear only. Always plot weight-for-length/height (WHZ) and MUAC alongside WAZ.",
    "differentials": "Underweight / Growth faltering: inadequate intake, HIV/TB, chronic diarrhoea/malabsorption, CHD (increased metabolic demand), neglect.",
    "pearl": "Bilateral pitting oedema (kwashiorkor) falsely inflates weight — ALWAYS examine ankles/shins for oedema before interpreting WAZ or WHZ!",
    "saNote": "SA STG defines SAM (6–59m) as WHZ <-3 SD, OR MUAC <11.5 cm, OR bilateral pitting oedema (any grade).",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open WHO Z-Score & SAM Checker"
    }
  },
  {
    "id": "toc-fig-37-1f",
    "figure": "Fig 37.1 (Girls Weight 0–5y)",
    "imgKey": "t37_1f.webp",
    "title": "WHO Weight-for-Age Chart (Girls, Birth–5 Years)",
    "specialty_id": "gastroenterology",
    "cross_tags": [
      "social-community",
      "hiv-tb"
    ],
    "hubSection": "Nutrition, SAM & Growth Faltering",
    "sourcePage": 14,
    "revealPrompt": "What does sequential crossing of weight first, then length, then head circumference signify?",
    "seeing": "WHO weight-for-age chart for girls (birth–5 years).",
    "elicit": "Compare weight trajectory against length and OFC trajectories on the RtHB to classify acute vs chronic nutritional vs endocrine/genetic faltering.",
    "differentials": "Caloric/nutritional deficit (weight drops first → length → OFC spared until severe); Endocrine cause (length drops before weight); Congenital/genetic (all 3 low from birth).",
    "pearl": "In SA IMCI/RtHB, flat growth line (no weight gain over 2 consecutive monthly visits) is an early warning sign requiring feeding assessment and TB/HIV screening.",
    "saNote": "SA RtHB requires plotting every visit and checking the 'Growth Faltering' action box.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open WHO Z-Score Calculator"
    }
  },
  {
    "id": "toc-fig-37-1g",
    "figure": "Fig 37.1 (Boys BMI 0–5y)",
    "imgKey": "t37_1g.webp",
    "title": "WHO BMI-for-Age Chart (Boys, Birth–5 Years)",
    "specialty_id": "endocrinology",
    "cross_tags": [
      "social-community",
      "gastroenterology"
    ],
    "hubSection": "Endocrinology / Childhood Obesity & Nutrition",
    "sourcePage": 15,
    "revealPrompt": "What BMI-for-age Z-scores define overweight vs obesity in children under 5 years vs 5–19 years?",
    "seeing": "WHO BMI-for-age curves for boys (0–5 years), showing the physiological adiposity peak around 9 months and rebound around 5–6 years.",
    "elicit": "Calculate BMI = weight (kg) / height (m)² and plot on age- and sex-specific WHO charts (never use adult cut-offs of 25/30 in children).",
    "differentials": "Exogenous obesity (tall for age, normal neurodevelopment) vs Pathological/syndromic obesity (short stature: hypothyroidism, Cushing, GH deficiency, Prader–Willi).",
    "pearl": "Tall obese child = exogenous obesity until proven otherwise; SHORT obese child = endocrine or syndromic cause until proven otherwise!",
    "saNote": "WHO/SA standards: <5 years overweight >+2 SD, obese >+3 SD; 5–19 years overweight >+1 SD, obese >+2 SD.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open BMI & Growth Calculator"
    }
  },
  {
    "id": "toc-fig-37-1h",
    "figure": "Fig 37.1 (Girls BMI 0–5y)",
    "imgKey": "t37_1h.webp",
    "title": "WHO BMI-for-Age Chart (Girls, Birth–5 Years)",
    "specialty_id": "endocrinology",
    "cross_tags": [
      "social-community"
    ],
    "hubSection": "Endocrinology / Childhood Obesity & Nutrition",
    "sourcePage": 16,
    "revealPrompt": "What bedside dermatological sign on the neck/axillae signals insulin resistance in an obese child?",
    "seeing": "WHO BMI-for-age curves for girls (0–5 years).",
    "elicit": "Combine BMI-for-age with waist circumference, BP centile, and inspection for acanthosis nigricans, violaceous striae, and hepatomegaly (MASLD).",
    "differentials": "Nutritional obesity with metabolic syndrome, Cushing syndrome (moon facies, proximal myopathy, growth arrest), hypothyroidism.",
    "pearl": "Early adiposity rebound (<5 years) strongly predicts adolescent and adult obesity and type 2 diabetes risk.",
    "saNote": "SA STG recommends screening obese children (>+2 SD) for hypertension, dyslipidaemia, and HbA1c/fasting glucose.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open BMI & BP Calculator"
    }
  },
  {
    "id": "toc-fig-37-2",
    "figure": "Fig 37.2",
    "imgKey": "t37_2.webp",
    "title": "Measuring Triceps Skinfold Thickness & MUAC",
    "specialty_id": "gastroenterology",
    "cross_tags": [
      "social-community",
      "endocrinology"
    ],
    "hubSection": "Nutritional Assessment & Anthropometry",
    "sourcePage": 8,
    "revealPrompt": "Where is the exact anatomical landmark for MUAC and triceps skinfold, and what is the SA SAM MUAC cut-off?",
    "seeing": "Measurement of triceps skinfold thickness using Harpenden/skinfold callipers at the posterior midpoint of the upper arm.",
    "elicit": "Locate the midpoint between the acromion and olecranon with the arm relaxed at the side. Pinch a vertical fold of skin + subcutaneous fat (excluding triceps muscle) and apply callipers 1 cm below fingers.",
    "differentials": "Severe acute malnutrition (marasmus: depleted subcutaneous fat stores), chronic malabsorption (CF, coeliac, HIV enteropathy), lipodystrophy.",
    "pearl": "Subcutaneous fat loss is checked at triceps, buccal pads (last to go), buttocks (baggy-pants sign), and thighs.",
    "saNote": "[SA Compliance Note] Talley & O'Connor (p. 8) cites MUAC <11 cm; South African NDoH STG & WHO standards strictly define SAM as MUAC <11.5 cm (and MAM as 11.5–12.4 cm) in children 6–59 months!",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open MUAC & SAM Checker"
    }
  },
  {
    "id": "toc-fig-37-3",
    "figure": "Fig 37.3",
    "imgKey": "t37_3.webp",
    "title": "Paediatric Blood Pressure Cuff Sizing & Auscultatory Technique",
    "specialty_id": "cardiology",
    "cross_tags": [
      "nephrology",
      "social-community"
    ],
    "hubSection": "Cardiovascular & Nephrology / Blood Pressure",
    "sourcePage": 18,
    "revealPrompt": "What are the exact bladder width and length rules for a paediatric BP cuff, and what error occurs if the cuff is too small?",
    "seeing": "(a–b) Selecting cuff bladder width = 40% of mid-upper arm circumference (midway acromion–olecranon) and length covering 80–100% of arm circumference; (c) Auscultation over brachial artery in cubital fossa.",
    "elicit": "Measure on the RIGHT upper arm (avoids falsely low left-arm reading in coarctation) after 5 min quiet rest, arm supported at heart level. Confirm elevated oscillometric readings manually by auscultation (Korotkoff K1/K5).",
    "differentials": "Coarctation of the aorta (4-limb BP: right arm > leg by >20 mmHg), renal parenchymal disease (PSGN, HUS, scarring — #1 cause of severe paediatric HTN in SA), renovascular HTN.",
    "pearl": "Too-small cuff = FALSELY HIGH BP; too-large cuff = FALSELY LOW BP. Always check 4-limb BP in any child with hypertension or weak femoral pulses.",
    "saNote": "SA STG uses AAP/Kaelber height- and age-stratified BP centiles (≥95th centile on 3 occasions = hypertension; ≥95th + 12 mmHg = Stage 2).",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "bp",
      "label": "Open Paediatric BP Centile Calculator"
    }
  },
  {
    "id": "toc-fig-37-4",
    "figure": "Fig 37.4",
    "imgKey": "t37_4.webp",
    "title": "Age-Stratified Heart Rate Centiles (Birth to 18 Years — Fleming et al.)",
    "specialty_id": "cardiology",
    "cross_tags": [
      "emergency",
      "picu",
      "social-community"
    ],
    "hubSection": "Vital Signs & Cardiovascular Assessment",
    "sourcePage": 19,
    "revealPrompt": "Why is persistent tachycardia a critical early warning sign in children compared to hypotension?",
    "seeing": "Evidence-based heart rate centile curves (1st, 10th, 25th, 50th, 75th, 90th, 99th) from birth to 18 years (Fleming et al., Lancet 2011), peaking around 1–3 months (~145 bpm median) then declining steadily.",
    "elicit": "Count radial (or brachial/apical in infants) pulse for a full 60 seconds when the child is calm/asleep. Assess rate, rhythm (sinus arrhythmia is normal!), volume, character, and radio-femoral delay.",
    "differentials": "Sinus tachycardia (fever: ~10 bpm/°C, shock, hypoxia, pain, anaemia, myocarditis); SVT (>220 bpm in infants, >180 bpm in children, fixed rate); Bradycardia (pre-terminal hypoxia, raised ICP/Cushing, heart block).",
    "pearl": "Hypotension is a LATE, pre-arrest sign in children because they maintain BP via intense vasoconstriction and tachycardia — treat tachycardia + prolonged CRT BEFORE BP drops!",
    "saNote": "SA APLS / ETAT and CHBAH triage charts integrate age-stratified HR thresholds with CRT >2–3 s to detect compensated shock early.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "vitals",
      "label": "Open Interactive Vitals Centile Graph"
    }
  },
  {
    "id": "toc-fig-37-5",
    "figure": "Fig 37.5",
    "imgKey": "t37_5.webp",
    "title": "Age-Stratified Respiratory Rate Centiles (Birth to 18 Years — Fleming et al.)",
    "specialty_id": "pulmonology",
    "cross_tags": [
      "emergency",
      "picu",
      "social-community"
    ],
    "hubSection": "Vital Signs & Respiratory Assessment",
    "sourcePage": 20,
    "revealPrompt": "What are the SA IMCI fast-breathing thresholds by age (<2m, 2–12m, 1–5y)?",
    "seeing": "Age-stratified respiratory rate centiles (1st–99th) from birth to 18 years (Fleming et al., Lancet 2011), falling rapidly from median ~44/min in neonates to ~22/min by age 5.",
    "elicit": "Count chest/abdominal wall excursions for a FULL 60 seconds while the child is quiet or asleep (infants have periodic breathing; 15-second counts are inaccurate).",
    "differentials": "Pneumonia/bronchiolitis (SA #1 cause), metabolic acidosis (DKA/Kussmaul breathing — 'quiet tachypnoea' with clear chest!), cardiac failure, severe anaemia, fever.",
    "pearl": "'Quiet tachypnoea' (fast deep breathing WITHOUT recessions or wheeze) = metabolic acidosis (DKA, sepsis, salicylate) or severe anaemia until proven otherwise.",
    "saNote": "SA IMCI / STG fast-breathing cut-offs: <2 months ≥60/min; 2–11 months ≥50/min; 12–59 months ≥40/min.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "vitals",
      "label": "Open Interactive Vitals Centile Graph"
    }
  },
  {
    "id": "toc-fig-37-6",
    "figure": "Fig 37.6",
    "imgKey": "t37_6.webp",
    "title": "Calculating the Beighton Hypermobility Score (9-Point Scale)",
    "specialty_id": "rheumatology",
    "cross_tags": [
      "social-community",
      "subspecialties"
    ],
    "hubSection": "Rheumatology & pGALS / Joint Hypermobility",
    "sourcePage": 21,
    "revealPrompt": "What are the 5 manoeuvres (9 points) of the Beighton score, and what cut-off indicates generalised joint hypermobility in children?",
    "seeing": "Five-part visual guide to the 9-point Beighton score: (1) palms flat on floor with knees straight (1 pt), (2) elbow hyperextension >10° (1 each), (3) knee hyperextension >10° (1 each), (4) thumb apposition to volar forearm (1 each), (5) 5th MCP passive dorsiflexion >90° (1 each).",
    "elicit": "Perform gently without forcing joints in children >5 years (younger children are physiologically flexible); combine with full pGALS screen.",
    "differentials": "Benign joint hypermobility syndrome, Ehlers–Danlos syndrome (check skin hyperextensibility, atrophic scars), Marfan syndrome (tall, lens subluxation, aortic root dilation, arachnodactyly).",
    "pearl": "In prepubertal children, a Beighton score ≥6/9 is typically used for generalised hypermobility (≥5/9 in adolescents/adults). Always screen for Marfan red flags (tall arm span > height, pectus, murmur).",
    "saNote": "SA pGALS teaching emphasises checking for warm swollen joints (septic arthritis, JIA, acute rheumatic fever — high SA priority) before attributing pain to hypermobility.",
    "workbenchLink": {
      "view": "bedside-scores",
      "tab": "milestones",
      "label": "Open Bedside Scores & Exam Tools"
    }
  },
  {
    "id": "toc-fig-37-7",
    "figure": "Fig 37.7",
    "imgKey": "t37_7.webp",
    "title": "Genu Varum (Bow Legs) — Physiological vs Pathological",
    "specialty_id": "rheumatology",
    "cross_tags": [
      "endocrinology",
      "surgery",
      "social-community"
    ],
    "hubSection": "Musculoskeletal & Rickets / Lower Limb Alignment",
    "sourcePage": 22,
    "revealPrompt": "Up to what age is symmetrical genu varum physiological, and what 3 red flags demand X-ray and rickets workup?",
    "seeing": "(a–b) Bilateral genu varum (bow legs) with increased intercondylar distance; (c) Spontaneous physiological correction with growth.",
    "elicit": "Stand child with medial malleoli touching and measure the intercondylar distance (ICD) between knees; inspect for asymmetry, lateral thrust during gait, and rachitic rosary/wrist widening.",
    "differentials": "Physiological bowing (<2 years, symmetrical, painless), Vitamin D / Calcium-deficiency Rickets (very common in SA!), Blount disease (tibia vara — unilateral or progressive >2y in early-walking obese toddlers), skeletal dysplasia.",
    "pearl": "Unilateral bowing, progressive bowing after 2 years, short stature, or ICD >6 cm is ALWAYS pathological — order knee/wrist X-rays + Ca/PO4/ALP/PTH/25-OH-Vit D.",
    "saNote": "SA STG Rickets workup: check wrist/knee X-ray (cupping, fraying, splaying), serum Ca, PO4, ALP, and treat with oral calciferol + calcium.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open Growth & U:L Segment Ratio"
    }
  },
  {
    "id": "toc-fig-37-8",
    "figure": "Fig 37.8",
    "imgKey": "t37_8.webp",
    "title": "Genu Valgum (Knock-Knees)",
    "specialty_id": "rheumatology",
    "cross_tags": [
      "endocrinology",
      "surgery"
    ],
    "hubSection": "Musculoskeletal / Lower Limb Alignment",
    "sourcePage": 22,
    "revealPrompt": "What is the normal age window for physiological genu valgum, and how do you quantify its severity?",
    "seeing": "Symmetrical genu valgum (knock-knees) in a young child with increased intermalleolar distance.",
    "elicit": "Stand child with knees gently touching (patellae facing forward) and measure the intermalleolar distance (IMD) between medial malleoli.",
    "differentials": "Physiological genu valgum (peaks ages 3–4y, resolves by 7–8y), Rickets (including hypophosphataemic rickets), post-traumatic proximal tibial physeal overgrowth (Cozen fracture), skeletal dysplasia.",
    "pearl": "Persistence beyond age 7–8 years, asymmetry, pain, or IMD >8–10 cm warrants orthopaedic and metabolic bone evaluation.",
    "saNote": "Exclude nutritional rickets and renal osteodystrophy (check ALP, renal function) per SA STG before reassuring.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open Growth & Anthropometry"
    }
  },
  {
    "id": "toc-fig-37-9",
    "figure": "Fig 37.9",
    "imgKey": "t37_9.webp",
    "title": "In-Toeing (Metatarsus Adductus / Varus)",
    "specialty_id": "surgery",
    "cross_tags": [
      "rheumatology",
      "neonatology"
    ],
    "hubSection": "Paediatric Orthopaedics / Gait Variants",
    "sourcePage": 23,
    "revealPrompt": "What are the 3 anatomical levels that cause in-toeing by age (infant, toddler, young child)?",
    "seeing": "Bilateral in-toeing posture of the feet in a standing child.",
    "elicit": "Assess rotational profile: foot border curvature (metatarsus adductus, infants), thigh-foot angle (internal tibial torsion, ages 1–3y), and hip internal vs external rotation (femoral anteversion / W-sitting, ages 3–7y).",
    "differentials": "Metatarsus adductus (flexible resolves spontaneously; rigid needs casting), internal tibial torsion, persistent femoral anteversion, cerebral palsy (spastic diplegia).",
    "pearl": "Reassure parents for flexible symmetrical in-toeing without tripping/neurological signs; special shoes/braces do NOT alter physiological rotational variants.",
    "saNote": "Always inspect spine and neurological tone to rule out spastic diplegic CP or tethered cord.",
    "workbenchLink": {
      "view": "bedside-scores",
      "tab": "milestones",
      "label": "Open Developmental Milestones Explorer"
    }
  },
  {
    "id": "toc-fig-37-10",
    "figure": "Fig 37.10",
    "imgKey": "t37_10.webp",
    "title": "Leg Length Discrepancy — Standing Block Method",
    "specialty_id": "surgery",
    "cross_tags": [
      "rheumatology",
      "subspecialties"
    ],
    "hubSection": "Paediatric Orthopaedics / Limb Asymmetry",
    "sourcePage": 23,
    "revealPrompt": "What is the most reliable bedside method for measuring true leg length discrepancy, and what overgrowth syndrome causes hemihypertrophy?",
    "seeing": "Standing child with wooden blocks placed under the shorter limb until the posterior iliac crests are level.",
    "elicit": "Measure true length (ASIS → medial malleolus) and apparent length (umbilicus → medial malleolus), then confirm functionally by placing graduated blocks under the shorter foot until iliac crests are level.",
    "differentials": "Hemihypertrophy (Beckwith–Wiedemann syndrome — screen for Wilms tumour!), missed DDH, Perthes disease, physeal growth arrest post-septic arthritis/trauma, polio/hemiplegic CP.",
    "pearl": "True discrepancy >2 cm is clinically significant. Any child with isolated hemihypertrophy or Beckwith–Wiedemann needs 3-monthly abdominal ultrasound + AFP screening for Wilms tumour and hepatoblastoma.",
    "saNote": "In SA, missed septic arthritis of the hip/knee in infancy is a major preventable cause of severe limb-length discrepancy.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open Growth & Segment Calculator"
    }
  },
  {
    "id": "toc-fig-37-11",
    "figure": "Fig 37.11",
    "imgKey": "t37_11.webp",
    "title": "Thoracic Kyphosis (Scheuermann's Disease vs TB Gibbus)",
    "specialty_id": "surgery",
    "cross_tags": [
      "hiv-tb",
      "rheumatology"
    ],
    "hubSection": "Spine Examination & TB Spine (Pott Disease)",
    "sourcePage": 24,
    "revealPrompt": "How do you distinguish flexible postural kyphosis from fixed structural kyphosis (Scheuermann's or TB gibbus) at the bedside?",
    "seeing": "Sharp angular break in the thoracic contour during forward flexion indicating fixed structural kyphosis.",
    "elicit": "Observe spine from the side standing and during forward flexion (Adam's test), then ask the child to hyperextend — postural roundback corrects completely; structural kyphosis stays rigid.",
    "differentials": "Spinal TB / Pott disease (sharp focal gibbus — MUST exclude in South Africa!), Scheuermann's kyphosis (adolescents, ≥3 wedged vertebrae), congenital hemivertebra, mucopolysaccharidosis (Hurler).",
    "pearl": "In South Africa, an angular thoracic gibbus with back pain, constitutional symptoms, or lower-limb UMN signs is SPINAL TB (Pott disease) until proven otherwise — never delay MRI/X-ray!",
    "saNote": "[SA Compliance Note] Always screen structural kyphosis in SA children for TB spine (Pott disease) with neurological exam, CXR, GeneXpert/TST, and spine imaging.",
    "workbenchLink": {
      "view": "bedside-scores",
      "tab": "gcs",
      "label": "Open Neurological & Bedside Scores"
    }
  },
  {
    "id": "toc-fig-37-12",
    "figure": "Fig 37.12",
    "imgKey": "t37_12.webp",
    "title": "Right Thoracic Idiopathic Scoliosis",
    "specialty_id": "surgery",
    "cross_tags": [
      "rheumatology",
      "neurology"
    ],
    "hubSection": "Spine Examination / Scoliosis Red Flags",
    "sourcePage": 24,
    "revealPrompt": "What curve direction or clinical findings make scoliosis a RED FLAG for intraspinal pathology (e.g. syringomyelia/tumour)?",
    "seeing": "Right-convex thoracic scoliosis with shoulder height asymmetry, prominent right scapula, and asymmetric waist creases.",
    "elicit": "Stand child with feet together, inspect shoulder/scapular/pelvic symmetry, then perform Adam's forward-bend test looking for a unilateral rib hump (structural) vs disappearing curve (functional/LLD).",
    "differentials": "Adolescent idiopathic scoliosis (typically right thoracic, painless, girls > boys); Left thoracic or painful or early-onset (<8y) scoliosis (intraspinal tumour, syrinx, tethered cord, NF1, Marfan, neuromuscular).",
    "pearl": "RED FLAGS demanding urgent spinal MRI: LEFT thoracic curve, rapid progression, pain, onset <8 years, abnormal abdominal reflexes, or foot cavus/neurological deficit.",
    "saNote": "Check for café-au-lait macules (NF1) and Marfan features; refer Cobb angle >20° to orthopaedic spine clinic.",
    "workbenchLink": {
      "view": "bedside-scores",
      "tab": "gcs",
      "label": "Open Bedside Exam Tools"
    }
  },
  {
    "id": "toc-fig-37-13",
    "figure": "Fig 37.13",
    "imgKey": "t37_13.webp",
    "title": "Infantile Haemangioma — Natural Evolution (2w → 2m → 18m → 6y)",
    "specialty_id": "subspecialties",
    "cross_tags": [
      "neonatology",
      "haematology-oncology"
    ],
    "hubSection": "Dermatology / Vascular Anomalies",
    "sourcePage": 26,
    "revealPrompt": "What is the first-line medical therapy for high-risk proliferating infantile haemangiomas, and which anatomical locations are high-risk?",
    "seeing": "Four-stage evolution of a cheek infantile haemangioma: (a) nascent patch at 2 weeks, (b) rapid proliferative phase at 2 months, (c) early involution at 18 months, (d) near-complete involution at 6 years.",
    "elicit": "Document size, depth (superficial strawberry vs deep bluish), ulceration, and high-risk sites: periocular (amblyopia), 'beard' distribution (subglottic airway haemangioma!), nasal tip, lumbosacral midline (spinal dysraphism), or ≥5 cutaneous lesions (screen liver!).",
    "differentials": "Infantile haemangioma (appears postnatally, GLUT1+, proliferates 1st year then involutes) vs Vascular malformation (present at birth, grows proportionally, never involutes) vs Kaposiform haemangioendothelioma (Kasabach–Merritt consumptive coagulopathy).",
    "pearl": "Beard-area haemangioma + biphasic stridor in a 6–12 week infant = subglottic haemangioma! Oral propranolol (2–3 mg/kg/day) is transformative first-line therapy.",
    "saNote": "SA tertiary dermatology/paediatric protocols initiate oral propranolol with baseline HR/BP/glucose monitoring and ECG if bradycardia or family history.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "vitals",
      "label": "Check Infant Baseline HR & BP"
    }
  },
  {
    "id": "toc-fig-37-14",
    "figure": "Fig 37.14",
    "imgKey": "t37_14.webp",
    "title": "Hypopigmented Ash-Leaf Macule in Tuberous Sclerosis (TSC)",
    "specialty_id": "neurology",
    "cross_tags": [
      "subspecialties",
      "neurodevelopment"
    ],
    "hubSection": "Neurocutaneous Syndromes / Tuberous Sclerosis",
    "sourcePage": 27,
    "revealPrompt": "How many hypopigmented macules (and of what minimum size) constitute a major diagnostic criterion for Tuberous Sclerosis?",
    "seeing": "Well-demarcated, lance-ovate ('ash-leaf') hypopigmented macule on the trunk.",
    "elicit": "Examine the entire skin under good lighting AND Wood's UV lamp (365 nm — dramatically enhances hypopigmented macules, especially in fair skin; easily visible in darker skin tones).",
    "differentials": "Tuberous sclerosis complex (≥3 macules ≥5 mm = major criterion; West syndrome / infantile spasms!), naevus depigmentosus (isolated, benign), pityriasis alba, vitiligo.",
    "pearl": "In ANY infant presenting with infantile spasms (West syndrome), strip them completely and search for ash-leaf spots — vigabatrin is specifically first-line for TSC-associated infantile spasms!",
    "saNote": "SA Neurology STG: TSC workup includes MRI brain (subependymal nodules/SEGA), cardiac echo (rhabdomyoma), renal US (angiomyolipomas/cysts), and ophthalmology.",
    "workbenchLink": {
      "view": "bedside-scores",
      "tab": "milestones",
      "label": "Open Neurodevelopmental Tracker"
    }
  },
  {
    "id": "toc-fig-37-15",
    "figure": "Fig 37.15",
    "imgKey": "t37_15.webp",
    "title": "Facial Angiofibromas (Adenoma Sebaceum) in Tuberous Sclerosis",
    "specialty_id": "neurology",
    "cross_tags": [
      "subspecialties"
    ],
    "hubSection": "Neurocutaneous Syndromes / Tuberous Sclerosis",
    "sourcePage": 27,
    "revealPrompt": "At what age do facial angiofibromas typically appear in TSC, and what topical targeted therapy reduces them?",
    "seeing": "Multiple pink-red papules symmetrically distributed across the malar cheeks and nasolabial folds (facial angiofibromas).",
    "elicit": "Inspect malar cheeks, nose, and chin in children >3–5 years; differentiate from acne vulgaris (no comedones) and check for periungual fibromas (Koenen tumours) and shagreen patch.",
    "differentials": "Tuberous sclerosis complex (TSC1/TSC2 — mTOR hyperactivation), acne vulgaris, trichoepitheliomas.",
    "pearl": "Facial angiofibromas rarely appear before age 3–5 years — their absence in an infant does NOT exclude TSC! Topical sirolimus (mTOR inhibitor) significantly regresses lesions.",
    "saNote": "Refer confirmed TSC to paediatric neurology/genetics for multidisciplinary surveillance (SEGA, renal AML, cardiac rhabdomyoma).",
    "workbenchLink": {
      "view": "bedside-scores",
      "tab": "milestones",
      "label": "Open Developmental Red Flags"
    }
  },
  {
    "id": "toc-fig-37-16",
    "figure": "Fig 37.16",
    "imgKey": "t37_16.webp",
    "title": "Cutaneous Hallmarks of Tuberous Sclerosis (Ash-Leaf, Confetti, Shagreen, Gingival)",
    "specialty_id": "neurology",
    "cross_tags": [
      "subspecialties"
    ],
    "hubSection": "Neurocutaneous Syndromes / Tuberous Sclerosis",
    "sourcePage": 28,
    "revealPrompt": "Identify all four cutaneous/oral manifestations shown (a–d) and state which one has a leathery 'orange-peel' texture on the lower back.",
    "seeing": "(a) Ash-leaf macules (present at birth/infancy), (b) Confetti-like hypopigmented lesions, (c) Shagreen patch (connective-tissue naevus on lumbosacral back with peau d'orange texture), (d) Gingival fibromas.",
    "elicit": "Perform a full mucocutaneous survey including oral mucosa/gums (check dental enamel pits too!), nails (Koenen periungual fibromas), and lumbosacral skin.",
    "differentials": "Tuberous sclerosis complex (autosomal dominant, 2/3 de novo mutations), phenytoin-induced gingival hyperplasia (for d).",
    "pearl": "Knowing the chronological evolution of TSC skin signs (ash-leaf at birth → shagreen/angiofibromas in early childhood → periungual fibromas in adolescence) is classic FC Paed(SA) Part II territory.",
    "saNote": "Always examine parents' skin and Wood's lamp before counselling recurrence risk (autosomal dominant with variable expressivity).",
    "workbenchLink": {
      "view": "bedside-scores",
      "tab": "milestones",
      "label": "Open Neurodevelopment Explorer"
    }
  },
  {
    "id": "toc-fig-37-17",
    "figure": "Fig 37.17",
    "imgKey": "t37_17.webp",
    "title": "Café-au-Lait Macules in Neurofibromatosis Type 1 (NF1)",
    "specialty_id": "neurology",
    "cross_tags": [
      "subspecialties",
      "haematology-oncology"
    ],
    "hubSection": "Neurocutaneous Syndromes / NF1",
    "sourcePage": 29,
    "revealPrompt": "What exact count and diameter of café-au-lait macules meet NIH/revised diagnostic criteria for NF1 (prepubertal vs postpubertal)?",
    "seeing": "Multiple uniform, smooth-bordered ('coast of California') light-to-dark brown café-au-lait macules on the thigh.",
    "elicit": "Count and measure the largest diameter of every macule across the whole body; check axillae/inguinal folds for freckling, eyes for Lisch nodules (slit-lamp), BP (renal artery stenosis/phaeochromocytoma), and spine/tibiae.",
    "differentials": "NF1 (≥6 macules >5 mm prepubertal or >15 mm postpubertal), McCune–Albright syndrome (jagged 'coast of Maine' borders, fibrous dysplasia, precocious puberty), Legius syndrome (SPRED1 — CALMs + freckling without tumours).",
    "pearl": "1–2 café-au-lait spots are normal in up to 15% of healthy children; ≥6 is NF1 until proven otherwise. Always measure BP at EVERY NF1 clinic visit (renal artery stenosis!).",
    "saNote": "SA NF1 follow-up: annual BP, visual acuity/optic pathway glioma surveillance (especially <7y), growth/puberty, spine check, and learning assessment.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "bp",
      "label": "Check Paediatric BP Centiles"
    }
  },
  {
    "id": "toc-fig-37-18",
    "figure": "Fig 37.18",
    "imgKey": "t37_18.webp",
    "title": "Cutaneous Neurofibromas in NF1",
    "specialty_id": "neurology",
    "cross_tags": [
      "subspecialties"
    ],
    "hubSection": "Neurocutaneous Syndromes / NF1",
    "sourcePage": 29,
    "revealPrompt": "How does a plexiform neurofibroma differ clinically and prognostically from a discrete cutaneous neurofibroma?",
    "seeing": "Multiple soft, fleshy, dome-shaped cutaneous neurofibromas over the trunk.",
    "elicit": "Palpate lesions for 'button-hole' invagination (cutaneous neurofibroma) vs deep, ill-defined 'bag-of-worms' thickening with overlying hyperpigmentation/hypertrichosis (plexiform neurofibroma).",
    "differentials": "NF1 cutaneous neurofibromas (usually appear in late childhood/adolescence), plexiform neurofibroma (8–13% lifetime risk of malignant peripheral nerve sheath tumour — MPNST!), lipomas.",
    "pearl": "Rapid growth, new persistent pain, or neurological deficit in a plexiform neurofibroma = RED FLAG for malignant transformation (MPNST) — urgent MRI!",
    "saNote": "Genetic counselling: autosomal dominant (100% penetrance, 50% de novo) with 50% recurrence risk for affected individuals.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "bp",
      "label": "Open BP & Growth Workbench"
    }
  },
  {
    "id": "toc-fig-37-19",
    "figure": "Fig 37.19",
    "imgKey": "t37_19.webp",
    "title": "Bilateral Axillary Freckling (Crowe's Sign) in NF1",
    "specialty_id": "neurology",
    "cross_tags": [
      "subspecialties"
    ],
    "hubSection": "Neurocutaneous Syndromes / NF1",
    "sourcePage": 29,
    "revealPrompt": "What is the eponymous name for axillary/inguinal freckling in NF1, and by what age does it usually appear?",
    "seeing": "Clustered 1–3 mm hyperpigmented freckle-like macules in a non-sun-exposed axillary fold (Crowe's sign).",
    "elicit": "Always lift both arms to inspect the axillae and inspect the inguinal folds in any child with multiple café-au-lait macules.",
    "differentials": "NF1 (pathognomonic non-sun-exposed intertriginous freckling, usually appears by 3–5 years), Legius syndrome.",
    "pearl": "Crowe's sign + ≥6 café-au-lait macules confirms clinical NF1 in early childhood long before cutaneous neurofibromas or Lisch nodules develop!",
    "saNote": "Screen for optic pathway glioma (formal ophthalmology visual acuity/fields every 6–12 months until age 8).",
    "workbenchLink": {
      "view": "bedside-scores",
      "tab": "milestones",
      "label": "Open Developmental & Vision Check"
    }
  },
  {
    "id": "toc-fig-37-20",
    "figure": "Fig 37.20",
    "imgKey": "t37_20.webp",
    "title": "Craniosynostosis vs Positional Plagiocephaly — Comprehensive Diagnostic Atlas (a–t)",
    "specialty_id": "neurology",
    "cross_tags": [
      "surgery",
      "neonatology",
      "subspecialties"
    ],
    "hubSection": "Head Shape, Sutures & Syndromic Craniosynostosis",
    "sourcePage": 30,
    "revealPrompt": "How do you distinguish positional plagiocephaly ('parallelogram') from unilateral lambdoid synostosis ('trapezoid') from the vertex view?",
    "seeing": "Complete 20-panel craniosynostosis atlas: major cranial sutures, sagittal synostosis (scaphocephaly), metopic (trigonocephaly), bicoronal (brachycephaly), unicoronal (anterior plagiocephaly), syndromic forms (Pfeiffer, Apert — mitten syndactyly, Crouzon, Saethre–Chotzen), positional plagiocephaly, and 3D CT/clover-leaf skull.",
    "elicit": "Inspect head shape from ABOVE (vertex view), front, and profile; palpate suture ridges (raised bony ridge in synostosis) and anterior fontanel; check ear position and hands/feet for syndactyly (Apert/Pfeiffer!).",
    "differentials": "Positional plagiocephaly (ipsilateral ear shifted ANTERIORLY + parallelogram shape — benign, responds to tummy time/repositioning) vs Lambdoid synostosis (ipsilateral ear shifted POSTERIORLY + trapezoid shape) vs Syndromic synostosis (FGFR2/3 mutations: risk of raised ICP, OSA, proptosis).",
    "pearl": "Virchow's law: skull growth is arrested PERPENDICULAR to the fused suture and compensates PARALLEL to it. Always check hands/feet in craniosynostosis (mitten syndactyly = Apert; broad thumbs/great toes = Pfeiffer).",
    "saNote": "Refer suspected true craniosynostosis early (<3–6 months) to tertiary SA craniofacial/neurosurgery for timely surgical remodelling and ICP/airway/ophthalmology protection.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Exam Walkthrough"
    }
  },
  {
    "id": "toc-fig-37-21",
    "figure": "Fig 37.21",
    "imgKey": "t37_21.webp",
    "title": "Webbed Neck (Pterygium Colli) in Turner Syndrome",
    "specialty_id": "endocrinology",
    "cross_tags": [
      "cardiology",
      "subspecialties"
    ],
    "hubSection": "Genetics & Endocrinology / Turner Syndrome",
    "sourcePage": 31,
    "revealPrompt": "What congenital cardiac defect and what renal anomaly must be screened in every patient with Turner syndrome?",
    "seeing": "Prominent lateral neck webbing (pterygium colli) and low posterior hairline in Turner syndrome (45,X).",
    "elicit": "Examine neck from behind for webbing and low hairline; check 4-limb BP and femoral pulses (coarctation!), chest width (shield chest), carrying angle (cubitus valgus), and 4th metacarpal length.",
    "differentials": "Turner syndrome (45,X — girls), Noonan syndrome (PTPN11 — boys OR girls, pulmonary stenosis rather than coarctation!), Klippel–Feil syndrome (fused cervical vertebrae).",
    "pearl": "Turner = LEFT-sided heart lesions (bicuspid aortic valve, coarctation of the aorta) + horseshoe kidney; Noonan = RIGHT-sided heart lesions (pulmonary valve stenosis, HCM)!",
    "saNote": "SA baseline Turner workup: karyotype, echocardiography + 4-limb BP, renal ultrasound, TFTs, coeliac screen, audiology, and paediatric endocrinology referral for GH & oestrogen therapy.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "bp",
      "label": "Check 4-Limb BP & Growth"
    }
  },
  {
    "id": "toc-fig-37-22",
    "figure": "Fig 37.22",
    "imgKey": "t37_22.webp",
    "title": "Eustachian Tube Anatomy — Infant/Child vs Adult",
    "specialty_id": "infectious-diseases",
    "cross_tags": [
      "pulmonology",
      "social-community"
    ],
    "hubSection": "ENT & Ear Infections / Pathophysiology of AOM",
    "sourcePage": 32,
    "revealPrompt": "What three anatomical features of the paediatric Eustachian tube predispose infants to recurrent Acute Otitis Media?",
    "seeing": "Anatomical comparison showing the infant Eustachian tube is shorter, wider, and more horizontal than the steeper, narrower adult tube.",
    "elicit": "Always inspect both ears at the END of the paediatric exam (can distress toddlers) in any febrile child or child with URTI/irritability.",
    "differentials": "Acute otitis media (S. pneumoniae, H. influenzae, M. catarrhalis), otitis media with effusion (glue ear), chronic suppurative otitis media (CSOM — very high SA burden, check HIV/TB).",
    "pearl": "Because the infant tube is short and horizontal, nasopharyngeal secretions and bottle-feeding supine easily reflux into the middle ear — counsel upright feeding!",
    "saNote": "SA STG AOM: high-dose amoxicillin (90 mg/kg/day divided 12-hourly for 5–7 days) + analgesia; check for mastoiditis (postauricular erythema/protruding pinna) requiring IV ceftriaxone + ENT.",
    "workbenchLink": {
      "view": "dosing-calculator",
      "tab": "dosing",
      "label": "Open Amoxicillin Dose Calculator"
    }
  },
  {
    "id": "toc-fig-37-23",
    "figure": "Fig 37.23",
    "imgKey": "t37_23.webp",
    "title": "Correct Paediatric Otoscopy Hand Positioning & Pneumatic Insufflation",
    "specialty_id": "infectious-diseases",
    "cross_tags": [
      "social-community"
    ],
    "hubSection": "ENT Examination Technique / Otoscopy",
    "sourcePage": 32,
    "revealPrompt": "Which direction do you pull the pinna in a child <2 years vs >2 years, and why must your little finger be braced against the cheek?",
    "seeing": "Examiner holding the otoscope like a pen with the ulnar border/little finger braced firmly against the child's cheek while the other hand retracts the pinna and holds the pneumatic insufflator bulb.",
    "elicit": "Seat child on parent's lap (one arm hugs child's arms/chest, other holds head against chest). Use the LARGEST speculum that fits comfortably. Pull pinna DOWN & BACK (<2y) or UP & BACK (>2y). Brace finger on cheek so if the child jerks, the speculum moves WITH the head!",
    "differentials": "Otoscopy pitfalls: crying alone causes mild peripheral TM erythema (does NOT equal AOM without bulging/effusion!); wax impaction; foreign body.",
    "pearl": "Bracing your hand on the child's cheek is an OSCE/CCA safety checkpoint — examiners immediately dock marks if you hold the otoscope unbraced like a hammer!",
    "saNote": "Use pneumatic otoscopy to confirm impaired TM mobility (the most sensitive sign of middle-ear effusion).",
    "workbenchLink": {
      "view": "bedside-scores",
      "tab": "milestones",
      "label": "Open Paediatric Exam Tools"
    }
  },
  {
    "id": "toc-fig-37-24",
    "figure": "Fig 37.24",
    "imgKey": "t37_24.webp",
    "title": "Normal Tympanic Membrane Anatomical Landmarks",
    "specialty_id": "infectious-diseases",
    "cross_tags": [
      "social-community"
    ],
    "hubSection": "ENT Examination / Normal Otoscopy",
    "sourcePage": 33,
    "revealPrompt": "Name the 5 key landmarks of a normal pearly-grey tympanic membrane (and which quadrant contains the cone of light).",
    "seeing": "Normal translucent pearly-grey tympanic membrane showing pars flaccida, short process and manubrium (handle) of malleus, umbo, pars tensa, incus shadow, and anteroinferior cone of light.",
    "elicit": "Systematically describe 4 features (C-L-P-M): Colour (pearly grey), Landmarks (malleus handle/light reflex), Position (neutral, not bulging or retracted), and Mobility (brisk on insufflation).",
    "differentials": "Normal TM vs Otitis media with effusion (retracted, amber/dull, air-fluid levels, immobile) vs Tympanosclerosis (white chalky plaques, normal hearing) vs Cholesteatoma (attic/pars flaccida pearly mass).",
    "pearl": "The cone of light always points ANTEROINFERIORLY (5 o'clock in right ear, 7 o'clock in left ear) — if you see it pointing right, you are looking at the right ear!",
    "saNote": "Always check pars flaccida (attic) in children with chronic discharge (CSOM) to exclude cholesteatoma.",
    "workbenchLink": {
      "view": "dosing-calculator",
      "tab": "dosing",
      "label": "Open SA STG Antibiotic Dosing"
    }
  },
  {
    "id": "toc-fig-37-25",
    "figure": "Fig 37.25",
    "imgKey": "t37_25.webp",
    "title": "Acute Otitis Media (AOM) — Bulging TM, Air-Fluid Bubbles & Purulent Effusion",
    "specialty_id": "infectious-diseases",
    "cross_tags": [
      "social-community"
    ],
    "hubSection": "ENT / Acute Otitis Media",
    "sourcePage": 33,
    "revealPrompt": "What is the single most specific otoscopic sign distinguishing true Acute Otitis Media from benign crying-induced redness?",
    "seeing": "(a) Bulging, opaque, erythematous TM with obliterated landmarks; (b) Air-fluid level and bubbles behind translucent TM (early AOM/OME); (c) Yellow-white purulent middle-ear effusion with peripheral injection and bulging.",
    "elicit": "Look specifically for moderate-to-severe BULGING of the TM (loss of malleus landmarks) and decreased mobility — redness alone without bulging is NOT AOM.",
    "differentials": "Acute otitis media (bulging + acute pain/fever), Otitis media with effusion (no acute pain/bulging, dull/retracted + bubbles), Bullous myringitis, Acute mastoiditis (postauricular tenderness/swelling).",
    "pearl": "In an exam spotter, BULGING + loss of landmarks + impaired mobility = AOM. Always palpate the mastoid process behind the pinna to rule out mastoiditis!",
    "saNote": "SA STG: Treat AOM with Amoxicillin 90 mg/kg/day (2 divided doses) × 5–7d (or Ceftriaxone IM if vomiting/severe); if discharging >14 days = CSOM (dry mopping + topical ciprofloxacin drops, check HIV/TB).",
    "workbenchLink": {
      "view": "dosing-calculator",
      "tab": "dosing",
      "label": "Open Amoxicillin Dose Calculator"
    }
  },
  {
    "id": "toc-fig-37-26",
    "figure": "Fig 37.26",
    "imgKey": "t37_26.webp",
    "title": "Pharyngotonsillitis — Erythema, GAS Palatal Petechiae & Exudative Tonsillitis",
    "specialty_id": "infectious-diseases",
    "cross_tags": [
      "cardiology",
      "social-community"
    ],
    "hubSection": "ENT & Rheumatic Fever Prevention / Pharyngitis",
    "sourcePage": 34,
    "revealPrompt": "Why is primary antibiotic treatment of Group A Streptococcal (GAS) pharyngitis CRITICAL in South Africa?",
    "seeing": "(a) Diffuse pharyngeal erythema; (b) Soft-palate petechiae + intense erythema strongly suggestive of Group A β-haemolytic Streptococcus (GAS); (c) Exudative tonsillitis (GAS or EBV/adenovirus).",
    "elicit": "Inspect mouth/throat LAST. Check anterior pillars, soft palate (petechiae, bifid uvula = submucous cleft!), tonsil symmetry (unilateral medial displacement + trismus = peritonsillar abscess/quinsy!), and tender anterior cervical nodes.",
    "differentials": "GAS pharyngitis (ages 3–15y, fever, exudate, palatal petechiae, NO cough/rhinorrhoea), Viral pharyngitis (adenovirus, EBV infectious mononucleosis — generalised nodes/HSM), Diphtheria (adherent grey pseudomembrane — check EPI-SA vaccination!).",
    "pearl": "NEVER use a tongue depressor in a toxic, drooling, sitting-forward child with stridor (epiglottitis risk!). In SA, treat clinical GAS pharyngitis aggressively to prevent Acute Rheumatic Fever and RHD.",
    "saNote": "[SA Compliance Note] SA NDoH STG recommends single-dose IM Benzathine Penicillin G (600,000 IU <30 kg; 1.2 MU ≥30 kg) OR 10 days oral Phenoxymethylpenicillin/Amoxicillin for GAS pharyngitis to prevent ARF/RHD.",
    "workbenchLink": {
      "view": "dosing-calculator",
      "tab": "dosing",
      "label": "Open Penicillin / Amox Dosing"
    }
  },
  {
    "id": "toc-fig-37-27",
    "figure": "Fig 37.27",
    "imgKey": "t37_27.webp",
    "title": "Age-Appropriate Paediatric Visual Acuity Charts (Snellen, Tumbling E, Lea/Kay Pictures)",
    "specialty_id": "neurodevelopment",
    "cross_tags": [
      "neurology",
      "subspecialties"
    ],
    "hubSection": "Ophthalmology & Sensory Screening",
    "sourcePage": 38,
    "revealPrompt": "At what age should monocular visual acuity be screened routinely, and what does a ≥2-line interocular difference indicate?",
    "seeing": "Age-stratified visual acuity tools: Snellen letter chart (≥5–6y), Tumbling E / HOTV matching (3–5y), and Kay/Lea picture matching cards (2.5–4y).",
    "elicit": "Test EACH eye separately (occlude the fellow eye gently with a patch/hand without peeking) at the calibrated distance (3 m or 6 m). In infants, test fix-and-follow, red reflex, and cover-uncover test for strabismus.",
    "differentials": "Amblyopia ('lazy eye' — strabismic, anisometropic, or deprivation from congenital cataract), refractive error, optic pathway glioma (NF1), retinoblastoma (leucocoria/strabismus).",
    "pearl": "Any fixed strabismus after 3–4 months of age OR a ≥2-line visual acuity difference between eyes demands ophthalmology referral BEFORE age 7–8 years to prevent permanent amblyopia.",
    "saNote": "SA Integrated School Health Programme (ISHP) & RtHB mandate visual screening at 3–5 years and Grade 1.",
    "workbenchLink": {
      "view": "bedside-scores",
      "tab": "milestones",
      "label": "Open Vision & Milestones Explorer"
    }
  },
  {
    "id": "toc-fig-37-28",
    "figure": "Fig 37.28",
    "imgKey": "t37_28.webp",
    "title": "Gower's Sign — Classic 9-Panel Sequence (Proximal Myopathy / DMD)",
    "specialty_id": "neurology",
    "cross_tags": [
      "neurodevelopment",
      "rheumatology"
    ],
    "hubSection": "Neurology / Proximal Myopathy & Duchenne Muscular Dystrophy",
    "sourcePage": 40,
    "revealPrompt": "What muscle groups are weak in a positive Gower's sign, and what is the single highest-yield first-line blood test?",
    "seeing": "Nine-panel sequence of a boy rising from supine on the floor: rolls prone, pushes onto hands and knees, extends knees to 'tripod', then walks hands up his shins and thighs to push his trunk upright.",
    "elicit": "Ask the child to lie flat on the floor and stand up as fast as they can without holding furniture. Also inspect calves for pseudohypertrophy (fibrofatty replacement) and watch for waddling Trendelenburg gait.",
    "differentials": "Duchenne muscular dystrophy (X-linked dystrophin, boys 2–5y, CK >10,000–20,000 U/L!), Becker MD, Juvenile dermatomyositis (Gottron papules, heliotrope rash), SMA type 3 (Kugelberg–Welander), rickets/hypokalaemic myopathy.",
    "pearl": "A mildly positive Gower's manoeuvre can be normal under 2.5–3 years, but after age 3 it is ALWAYS pathological — order a serum Creatine Kinase (CK) immediately! (Note: elevated AST/ALT in DMD comes from muscle, not liver!)",
    "saNote": "SA Neurology STG: Elevated CK (>10× ULN) → MLPA dystrophin genetic testing, baseline cardiac echo/ECG, corticosteroid initiation (prednisone/deflazacort) at plateau phase (~4–6y), physiotherapy.",
    "workbenchLink": {
      "view": "bedside-scores",
      "tab": "milestones",
      "label": "Open Gross Motor Red Flags"
    }
  },
  {
    "id": "toc-fig-37-29",
    "figure": "Fig 37.29",
    "imgKey": "t37_29.webp",
    "title": "The 180° Hypotonia Examination (Pull-to-Sit, Scarf Sign, Shoulder & Ventral Suspension)",
    "specialty_id": "neurology",
    "cross_tags": [
      "neonatology",
      "neurodevelopment"
    ],
    "hubSection": "Neurology / Approach to the Floppy Infant",
    "sourcePage": 41,
    "revealPrompt": "How do you clinically distinguish CENTRAL (brain/UMN) from PERIPHERAL (LMN/nerve/muscle) hypotonia at the bedside?",
    "seeing": "Four classic hypotonia manoeuvres: (a) Pull-to-sit showing marked head lag; (b) Positive scarf sign (elbow crosses midline past opposite nipple); (c) Shoulder/vertical suspension ('slipping through hands'); (d) Ventral suspension (inverted-U 'rag doll' drape).",
    "elicit": "Assess posture at rest (frog-leg), passive tone (scarf sign, popliteal angle, heel-to-ear), active tone (pull-to-sit, ventral/vertical suspension), antigravity power, and deep tendon reflexes (DTRs).",
    "differentials": "Central hypotonia (70–80%: HIE, Down/Prader–Willi syndrome, hypothyroidism, sepsis, brain malformation — preserved antigravity movement, normal/brisk DTRs, dysmorphism/seizures) vs Peripheral hypotonia (SMA type 1, congenital myopathy/myotonic dystrophy, botulism — profound weakness, ABSENT DTRs, tongue fasciculations, alert face!).",
    "pearl": "GOLDEN RULE for FC Paed(SA): 'Weakness OUT OF PROPORTION to alertness + ABSENT reflexes + tongue fasciculations' = Peripheral (SMA type 1) until proven otherwise!",
    "saNote": "Always exclude treatable causes first in SA: sepsis, hypoglycaemia, electrolyte disturbance, congenital hypothyroidism (TSH/fT4), and HIV encephalopathy.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Ballard & Newborn Tone Check"
    }
  },
  {
    "id": "toc-fig-37-30",
    "figure": "Fig 37.30",
    "imgKey": "t37_30.webp",
    "title": "Systematic Head & Neck Lymph Node Groups",
    "specialty_id": "haematology-oncology",
    "cross_tags": [
      "hiv-tb",
      "infectious-diseases"
    ],
    "hubSection": "Haematology-Oncology & TB / Lymphadenopathy",
    "sourcePage": 46,
    "revealPrompt": "Which single head/neck lymph node group is ALWAYS pathological in children and demands urgent biopsy/imaging?",
    "seeing": "Anatomical map of cervical lymph node chains: occipital, postauricular, preauricular, submental, submandibular, tonsillar/jugulodigastric, superficial & deep cervical (anterior/posterior to SCM), and supraclavicular.",
    "elicit": "Stand behind (or in front of) the seated child with neck slightly flexed to relax SCM; palpate systematically with finger pads: occipital → postauricular → preauricular → submental → submandibular → anterior cervical → posterior cervical → supraclavicular. Record site, size (cm), consistency, tenderness, mobility, and overlying skin.",
    "differentials": "Reactive viral/bacterial URTI (small <1–1.5 cm, mobile, rubbery), TB lymphadenitis (matted, painless, cold abscess/sinus — #1 chronic cervical mass in SA!), Lymphoma (firm/rubbery, painless, supraclavicular, B symptoms), HIV PGL, Kawasaki disease (unilateral ≥1.5 cm).",
    "pearl": "SUPRACLAVICULAR nodes (especially left Virchow's node) and EPITROCHLEAR nodes are ALWAYS pathological — investigate immediately for lymphoma, TB, or malignancy!",
    "saNote": "[SA Compliance Note] In South Africa, painless matted cervical nodes >2 cm persisting >2–4 weeks require TB workup (FNA for GeneXpert Ultra + AFB + cytology, CXR, HIV test) and excision biopsy if lymphoma suspected.",
    "workbenchLink": {
      "view": "hiv-tb",
      "tab": "tb",
      "label": "Open SA TB & HIV Workbench"
    }
  },
  {
    "id": "toc-fig-37-31",
    "figure": "Fig 37.31",
    "imgKey": "t37_31.webp",
    "title": "Palpating Epitrochlear & Axillary Lymph Nodes",
    "specialty_id": "haematology-oncology",
    "cross_tags": [
      "hiv-tb",
      "infectious-diseases"
    ],
    "hubSection": "Haematology-Oncology / Lymphadenopathy Exam",
    "sourcePage": 47,
    "revealPrompt": "How do you position the child's arm to palpate the epitrochlear node, and what causes epitrochlear lymphadenopathy?",
    "seeing": "Anatomical location and palpation sites for epitrochlear nodes (3 cm proximal to medial epicondyle) and axillary node groups (apical, central, lateral, pectoral, subscapular).",
    "elicit": "Epitrochlear: flex child's elbow to 90°, support forearm with one hand, palpate 2–3 cm above the medial epicondyle in the groove between biceps and triceps. Axilla: support relaxed arm in slight abduction and sweep all 4 walls + apex.",
    "differentials": "Epitrochlear (>0.5 cm): HIV, congenital/secondary syphilis, lymphoma/leukaemia, cat-scratch disease, hand/forearm infection. Axillary: BCG lymphadenitis (ipsilateral right axilla in SA!), TB, lymphoma, cat-scratch.",
    "pearl": "In SA infants, always check the RIGHT axilla for ipsilateral BCG lymphadenitis (BCG is given into the right deltoid at birth per EPI-SA!).",
    "saNote": "BCG is given intradermally into the right deltoid at birth in SA; non-suppurative ipsilateral axillary nodes <1.5 cm are managed conservatively (exclude HIV/disseminated BCG disease!).",
    "workbenchLink": {
      "view": "hiv-tb",
      "tab": "tb",
      "label": "Open SA HIV/TB Tools"
    }
  },
  {
    "id": "toc-fig-37-33",
    "figure": "Fig 37.33",
    "imgKey": "t37_33.webp",
    "title": "Tanner Sexual Maturity Rating (SMR) Stages 1–5 — Female Breast Development",
    "specialty_id": "endocrinology",
    "cross_tags": [
      "social-community"
    ],
    "hubSection": "Endocrinology / Puberty & Precocious/Delayed Puberty",
    "sourcePage": 63,
    "revealPrompt": "What age defines precocious vs delayed puberty in girls, and what is the first clinical sign of true central puberty in girls?",
    "seeing": "Tanner breast stages B1 (prepubertal), B2 (breast bud — subareolar palpable disc, first sign of puberty), B3 (further enlargement without contour separation), B4 (areola/papilla form secondary mound), B5 (mature adult contour).",
    "elicit": "Ensure chaperone, privacy, and verbal consent/explanation. Distinguish true glandular breast bud (firm subareolar disc) from lipomastia (soft adipose tissue in obese girls).",
    "differentials": "Precocious puberty (thelarche <8 years: idiopathic central, CNS tumour/hamartoma, McCune–Albright, ovarian cyst); Delayed puberty (no B2 by 13 years: Turner syndrome, constitutional delay, chronic illness/HIV/malnutrition, hypogonadotropic hypogonadism).",
    "pearl": "Peak height velocity in girls occurs EARLY (Tanner B2–B3), BEFORE menarche (usually B4). Once menarche starts, only ~5–7 cm of linear growth remains!",
    "saNote": "SA Endocrinology referral criteria: breast budding <8y (precocious) or absent breast development by 13y / primary amenorrhoea by 15y (delayed).",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open Growth & MPH Calculator"
    }
  },
  {
    "id": "toc-fig-37-34",
    "figure": "Fig 37.34",
    "imgKey": "t37_34.webp",
    "title": "Tanner Sexual Maturity Rating (SMR) Stages 2–5 — Pubic Hair (Boys & Girls)",
    "specialty_id": "endocrinology",
    "cross_tags": [
      "social-community"
    ],
    "hubSection": "Endocrinology / Puberty & Adrenarche",
    "sourcePage": 63,
    "revealPrompt": "What is the first clinical sign of true central puberty in BOYS (and what orchidometer volume confirms it)?",
    "seeing": "Tanner pubic hair stages PH2 (sparse, slightly pigmented hair at base of penis/labia) through PH5 (adult triangular distribution spreading to medial thighs) in boys (a) and girls (b).",
    "elicit": "Grade pubic hair separately from breast/genital stage (pubic hair reflects ADRENAL/gonadal androgens; breast/testes reflect HPG axis). In boys, measure testicular volume with a Prader orchidometer (≥4 mL = onset of central puberty).",
    "differentials": "Premature adrenarche (isolated PH2/body odour without breast bud or testicular volume ≥4 mL — benign variant), Congenital Adrenal Hyperplasia (CAH — check 17-OHP, bone age!), Leydig cell tumour, precocious puberty in boys (<9y).",
    "pearl": "In BOYS, precocious puberty (<9 years) has a MUCH higher risk of CNS pathology (~50%!) than in girls — always image the brain (MRI pituitary/hypothalamus)! Testicular volume <4 mL with virilisation = peripheral androgen source (CAH/adrenal tumour).",
    "saNote": "SA STG: Boys with testicular volume <4 mL at age 14 years = delayed puberty (evaluate LH/FSH, testosterone, karyotype for Klinefelter 47,XXY, bone age).",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open Growth & Puberty Calculator"
    }
  },
  {
    "id": "toc-fig-37-35",
    "figure": "Fig 37.35",
    "imgKey": "t37_35.webp",
    "title": "Child Protection Forensic Bodygram Documentation Chart",
    "specialty_id": "social-community",
    "cross_tags": [
      "emergency",
      "surgery"
    ],
    "hubSection": "Child Protection, NAI & SA Children's Act",
    "sourcePage": 65,
    "revealPrompt": "Recall the TEN-4-FACESp bruising rule and state the mandatory South African statutory forms for suspected child abuse.",
    "seeing": "Standardised anterior/posterior/lateral paediatric Bodygram for exact forensic mapping of bruises, burns, patterned marks, and scars.",
    "elicit": "Document EVERY mark with exact anatomical location, dimensions (cm), shape/pattern, colour (never guess exact age from colour alone!), plus verbatim caregiver explanation and developmental plausibility. Examine ears, frenulum, fundi, and scalp.",
    "differentials": "Non-accidental injury (TEN-4-FACESp: Torso/Ear/Neck in ≤4y, ANY bruise in non-cruising infant <4–6m; Frenulum/Angle of jaw/Cheeks/Eyelids/Subconjunctivae), bleeding disorder (ITP, haemophilia, vWD — always send FBC/INR/aPTT!), Mongolian spots (document at birth to avoid misdiagnosis!).",
    "pearl": "'Those who don't cruise rarely bruise!' Any unexplained bruise in a pre-mobile infant, torn labial/lingual frenulum, or bilateral retinal haemorrhages demands immediate child protection admission + skeletal survey + CT head.",
    "saNote": "[SA Compliance Note] Under Section 110 of the South African Children's Act 38 of 2005, healthcare workers have a MANDATORY legal duty to complete Form 22 (report to DSD/designated child protection organisation/SAPS) and J88 (forensic medical report for SAPS) — never discharge to an unsafe home!",
    "workbenchLink": {
      "view": "safety-triage",
      "tab": "triage",
      "label": "Open Ward Safety & Triage"
    }
  },
  {
    "id": "toc-fig-38-1",
    "figure": "Fig 38.1",
    "imgKey": "t38_1.webp",
    "title": "Normal Umbilical Cord Cross-Section (2 Arteries, 1 Vein)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "nephrology",
      "cardiology"
    ],
    "hubSection": "Neonatology / Delivery Room & Umbilical Examination",
    "sourcePage": 71,
    "revealPrompt": "What is the clinical significance of a Single Umbilical Artery (SUA — 2-vessel cord)?",
    "seeing": "Normal 3-vessel umbilical cord cross-section: one larger thin-walled umbilical vein (oxygenated blood to fetus) and two smaller thick-walled umbilical arteries.",
    "elicit": "Count umbilical vessels immediately at delivery on the freshly cut cord surface before drying/clamping obscures the lumen.",
    "differentials": "Single umbilical artery (SUA, ~0.5–1% of births): associated with renal anomalies (most common — VUR, renal agenesis), VACTERL association, CHD, trisomy 18, and IUGR.",
    "pearl": "An isolated SUA in an otherwise completely normal newborn has a good prognosis, but ALWAYS perform a meticulous head-to-toe exam for VACTERL/cardiac defects and consider renal ultrasound.",
    "saNote": "SA STG/CHBAH Neonatal Care: Apply 4% chlorhexidine gel or keep cord clean and dry per facility protocol; inspect daily for periumbilical erythema (omphalitis).",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Check Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-2",
    "figure": "Fig 38.2",
    "imgKey": "t38_2.webp",
    "title": "WHO 5 Moments for Hand Hygiene & Neonatal Unit PPE",
    "specialty_id": "neonatology",
    "cross_tags": [
      "infectious-diseases",
      "picu"
    ],
    "hubSection": "Neonatology / IPC & Late-Onset Sepsis Prevention",
    "sourcePage": 73,
    "revealPrompt": "Name all 5 WHO Moments for Hand Hygiene in the NICU — why is bare-below-the-elbows critical before touching a neonate?",
    "seeing": "(a) WHO 5 Moments for Hand Hygiene diagram around a neonatal cot; (b) Appropriate PPE (gown, gloves, bare below elbows) for NICU/isolation care.",
    "elicit": "Perform alcohol handrub or soap-and-water wash: (1) Before touching patient, (2) Before clean/aseptic procedure, (3) After body fluid exposure risk, (4) After touching patient, (5) After touching patient surroundings. Clean stethoscope diaphragm with alcohol swab between every baby!",
    "differentials": "Healthcare-associated late-onset neonatal sepsis (LONS >72h): Klebsiella pneumoniae (ESBL/CRE — major SA NICU outbreak pathogen!), Acinetobacter baumannii, MRSA, CoNS, Candida.",
    "pearl": "In SA NICUs, multidrug-resistant Klebsiella/Acinetobacter outbreaks are overwhelmingly hand-borne — IPC compliance is the single most effective life-saving intervention in neonatology.",
    "saNote": "SA NDoH National IPC Strategic Framework enforces strict bare-below-the-elbows, alcohol rub at every incubator, and dedicated stethoscopes in NICU.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "oncall",
      "label": "Open NICU On-Call Sepsis Guide"
    }
  },
  {
    "id": "toc-fig-38-3a",
    "figure": "Fig 38.3 (Boys HC 0–2y)",
    "imgKey": "t38_3a.webp",
    "title": "WHO Term Infant Head Circumference Chart (Boys, 0–2 Years)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "neurodevelopment",
      "neurology"
    ],
    "hubSection": "Neonatology / Neonatal Anthropometry",
    "sourcePage": 74,
    "revealPrompt": "Which growth chart should be used for PRETERM neonates (<37 weeks GA) instead of WHO term charts?",
    "seeing": "WHO head circumference-for-age chart for term boys from birth to 24 months.",
    "elicit": "Measure OFC daily/weekly in NICU (especially post-IVH for post-haemorrhagic ventricular dilatation!). Use Fenton or INTERGROWTH-21st charts for preterm infants until 40–50 weeks PMA, then switch to WHO charts using corrected age.",
    "differentials": "Symmetric IUGR (OFC, length, weight all <10th centile: TORCH, chromosomal, early insult) vs Asymmetric IUGR (head-sparing: placental insufficiency/pre-eclampsia).",
    "pearl": "Rapid OFC increase >1–2 cm/week in a preterm with IVH signals post-haemorrhagic hydrocephalus — order cranial ultrasound immediately!",
    "saNote": "SA NICUs (CHBAH/Groote Schuur) use Fenton 2013 / INTERGROWTH-21st preterm charts until term-equivalent age, then SA RtHB WHO charts (corrected for prematurity until 2 years).",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Neonatal Growth & Wt-Loss Calc"
    }
  },
  {
    "id": "toc-fig-38-3b",
    "figure": "Fig 38.3 (Girls HC 0–2y)",
    "imgKey": "t38_3b.webp",
    "title": "WHO Term Infant Head Circumference Chart (Girls, 0–2 Years)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "neurodevelopment"
    ],
    "hubSection": "Neonatology / Neonatal Anthropometry",
    "sourcePage": 75,
    "revealPrompt": "What is the normal term newborn head circumference range at 40 weeks gestation?",
    "seeing": "WHO head circumference-for-age standards for term girls (0–24 months).",
    "elicit": "Remember that moulding and caput succedaneum distort birth OFC — re-measure on day 2–3 once moulding resolves.",
    "differentials": "Congenital microcephaly (CMV, Zika, rubella, HIV, FASD, trisomy 13/18), macrocephaly (hydrocephalus, achondroplasia, benign familial).",
    "pearl": "Term newborn median OFC is ~34–35 cm (normal range ~32–37 cm). Always plot birth weight, length, and OFC together to classify SGA/AGA/LGA.",
    "saNote": "Plot birth OFC on the SA RtHB and record HIV-exposure status and maternal RPR/syphilis results.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Neonatal Growth Calculator"
    }
  },
  {
    "id": "toc-fig-38-3c",
    "figure": "Fig 38.3 (Boys Length 0–2y)",
    "imgKey": "t38_3c.webp",
    "title": "WHO Term Infant Length-for-Age Chart (Boys, 0–2 Years)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "endocrinology"
    ],
    "hubSection": "Neonatology / Neonatal Anthropometry",
    "sourcePage": 76,
    "revealPrompt": "How does ponderal index or length-for-age help classify symmetrical vs asymmetrical IUGR?",
    "seeing": "WHO supine length-for-age chart for boys (0–24 months).",
    "elicit": "Use a rigid newborn infantometer (stadiometer board) with an assistant holding the head in the Frankfort plane while extending knees gently.",
    "differentials": "Symmetrical SGA (reduced length + weight + OFC: chromosomal, TORCH, maternal alcohol/smoking) vs Asymmetrical SGA (spared length/OFC, wasted soft tissue: uteroplacental insufficiency).",
    "pearl": "Symmetric SGA carries a higher risk of underlying congenital infection (CMV/syphilis/rubella) or genetic syndrome — examine carefully for petechiae, HSM, chorioretinitis, and dysmorphism.",
    "saNote": "SA STG: Every SGA newborn (<10th centile) requires early blood glucose monitoring (risk of hypoglycaemia <2.6 mmol/L) and thermal protection (Kangaroo Mother Care).",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Neonatal Growth & GIR Calc"
    }
  },
  {
    "id": "toc-fig-38-3d",
    "figure": "Fig 38.3 (Girls Length 0–2y)",
    "imgKey": "t38_3d.webp",
    "title": "WHO Term Infant Length-for-Age Chart (Girls, 0–2 Years)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "endocrinology"
    ],
    "hubSection": "Neonatology / Neonatal Anthropometry",
    "sourcePage": 77,
    "revealPrompt": "What is the expected linear growth in the first year of life?",
    "seeing": "WHO length-for-age chart for girls (birth to 24 months).",
    "elicit": "Measure supine length at birth and every RtHB visit; term newborns average ~50 cm and grow ~25 cm in year 1 (~75 cm at 12 months).",
    "differentials": "SGA without catch-up by age 2y (indication for endocrine assessment), skeletal dysplasia (short limbs, disproportionate U:L ratio), congenital hypothyroidism.",
    "pearl": "Rule of thumb: birth ~50 cm → 1 year ~75 cm → 4 years ~100 cm (double birth length!).",
    "saNote": "Record birth length on SA RtHB and monitor catch-up growth in LBW/preterm infants.",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "growth",
      "label": "Open WHO Z-Score Calculator"
    }
  },
  {
    "id": "toc-fig-38-3e",
    "figure": "Fig 38.3 (Boys Weight 0–6m)",
    "imgKey": "t38_3e.webp",
    "title": "WHO Infant Weight-for-Age Chart (Boys, Birth–6 Months)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "gastroenterology"
    ],
    "hubSection": "Neonatology / Early Postnatal Weight Loss & Catch-Up",
    "sourcePage": 78,
    "revealPrompt": "What percentage postnatal weight loss in a term newborn is physiological, and by what day should birth weight be regained?",
    "seeing": "WHO weight-for-age standards for boys (0–6 months), highlighting rapid early weight gain (~150–200 g/week).",
    "elicit": "Calculate percentage weight loss = [(Birth wt − Current wt) / Birth wt] × 100. Up to 7–10% loss by day 3–4 is physiological; regain birth weight by day 10–14.",
    "differentials": "Weight loss >10% in term newborn: inadequate breastfeeding/latch, hypernatraemic dehydration (check Na+!), galactosaemia, congenital adrenal hyperplasia (salt-wasting), sepsis, CHD.",
    "pearl": "Weight loss >10% in a breastfed newborn at day 5–7 with lethargy/jaundice = check serum sodium immediately for hypernatraemic dehydration!",
    "saNote": "SA STG/RtHB: Exclusive breastfeeding for 6 months (including HIV-exposed infants on maternal ART + infant NVP/AZT prophylaxis).",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Neonatal % Weight Loss Calc"
    }
  },
  {
    "id": "toc-fig-38-3f",
    "figure": "Fig 38.3 (Girls Weight 0–6m)",
    "imgKey": "t38_3f.webp",
    "title": "WHO Infant Weight-for-Age Chart (Girls, Birth–6 Months)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "gastroenterology"
    ],
    "hubSection": "Neonatology / Early Postnatal Weight Gain",
    "sourcePage": 79,
    "revealPrompt": "What is the expected daily weight gain target for a growing preterm vs term infant?",
    "seeing": "WHO weight-for-age standards for girls from birth to 6 months.",
    "elicit": "Track daily weight in NICU (target 15–20 g/kg/day in growing preterms; ~25–30 g/day in term infants in months 0–3; doubles birth weight by 4–5 months, triples by 12 months).",
    "differentials": "Poor neonatal weight gain: feeding technique/latch, cardiac failure (sweating/tiring with feeds), UTI/sepsis, pyloric stenosis (3–6w projectile non-bilious vomiting), metabolic error.",
    "pearl": "An infant who sweats on the forehead and tires halfway through feeds = congestive cardiac failure (e.g. large VSD/PDA) until proven otherwise!",
    "saNote": "SA KMC (Kangaroo Mother Care) guidelines: discharge preterm infants when clinically stable, gaining ≥15 g/kg/day consistently, and mother confident in KMC/cup feeding.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Neonatal Growth Calculator"
    }
  },
  {
    "id": "toc-fig-38-4",
    "figure": "Fig 38.4",
    "imgKey": "t38_4.webp",
    "title": "Neonatal Brachial Plexus Palsies — Erb–Duchenne (C5–C6) & Klumpke (C8–T1)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "neurology",
      "surgery"
    ],
    "hubSection": "Neonatology / Birth Trauma & Peripheral Nerve Injury",
    "sourcePage": 81,
    "revealPrompt": "Contrast the limb posture, grasp reflex, Moro reflex, and associated nerve injuries in Erb's (C5–C6) vs Klumpke's (C8–T1) palsy.",
    "seeing": "(a) Classic Erb–Duchenne 'waiter's tip' posture (shoulder adducted & internally rotated, elbow extended, forearm pronated, wrist flexed; palmar grasp INTACT, Moro asymmetric); (b–c) Klumpke palsy with claw hand and absent grasp.",
    "elicit": "Observe spontaneous limb movement, elicit Moro (asymmetric) and palmar grasp (intact in Erb, absent in Klumpke), palpate clavicle (associated fracture!), check pupils/eyelids (Horner syndrome = T1 sympathetic injury!), and watch respiratory effort (C4 phrenic nerve = diaphragmatic paralysis!).",
    "differentials": "Erb–Duchenne palsy (shoulder dystocia/macrosomia — 90% recover spontaneously with gentle ROM physio), Klumpke palsy (breech/hyperabduction, Horner syndrome), Clavicular fracture (pseudoparalysis with crepitus), Neonatal septic arthritis/osteomyelitis of shoulder.",
    "pearl": "ALWAYS check for ipsilateral HORNER SYNDROME (ptosis, miosis, anhidrosis = C8–T1 root avulsion — poor prognosis) and PHRENIC NERVE PALSY (respiratory distress + elevated hemidiaphragm on CXR)!",
    "saNote": "SA neonatal follow-up: gentle passive ROM exercises after 7–10 days; refer to paediatric orthopaedics/plastic surgery if NO biceps recovery by 3 months of age.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Exam Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-5",
    "figure": "Fig 38.5",
    "imgKey": "t38_5.webp",
    "title": "Cephalohaematoma (Subperiosteal Haemorrhage)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "haematology-oncology"
    ],
    "hubSection": "Neonatology / Birth Trauma & Scalp Swellings",
    "sourcePage": 82,
    "revealPrompt": "Compare Caput Succedaneum, Cephalohaematoma, and Subgaleal Haemorrhage on suture-line crossing, timing, and shock risk.",
    "seeing": "Well-demarcated fluctuant parietal swelling strictly bounded by cranial suture lines (subperiosteal bleeding).",
    "elicit": "Palpate edges gently to determine if swelling crosses sutures, check head circumference serially, and monitor for hyperbilirubinaemia (breakdown of extravasated RBCs) and underlying linear skull fracture.",
    "differentials": "Caput succedaneum (subcutaneous oedema, crosses sutures, present at birth, resolves 24–48h); Cephalohaematoma (subperiosteal, DOES NOT cross sutures, appears hours after birth, resolves weeks — NEVER aspirate!); Subgaleal haemorrhage (crosses sutures, boggy/fluctuant, expanding OFC + hypovolaemic shock/DIC — LIFE-THREATENING emergency!).",
    "pearl": "NEVER aspirate a cephalohaematoma (risk of osteomyelitis/meningitis). In vacuum-assisted deliveries, ALWAYS watch for SUBGALEAL HAEMORRHAGE (expanding OFC + pallor/tachycardia + boggy scalp crossing sutures = immediate blood resuscitation!).",
    "saNote": "SA STG/CHBAH: Any vacuum delivery requires serial OFC + HR/perfusion monitoring for 24h to catch subgaleal haemorrhage early; monitor TSB (µmol/L) for jaundice.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open SA Bilirubin & Newborn Tools"
    }
  },
  {
    "id": "toc-fig-38-6",
    "figure": "Fig 38.6",
    "imgKey": "t38_6.webp",
    "title": "Neonatal Right Facial Nerve (CN VII) Palsy",
    "specialty_id": "neonatology",
    "cross_tags": [
      "neurology"
    ],
    "hubSection": "Neonatology / Birth Trauma & Cranial Nerves",
    "sourcePage": 82,
    "revealPrompt": "How do you distinguish traumatic CN VII palsy from Asymmetric Crying Facies (Cayler cardiofacial syndrome)?",
    "seeing": "Newborn crying with inability to close the right eye, flattened right nasolabial fold, and mouth drawn toward the intact left side (right peripheral CN VII palsy).",
    "elicit": "Observe face at rest AND while crying: check forehead wrinkling, eye closure, and nasolabial fold. Inspect cornea for exposure keratitis and check palate/ears/heart.",
    "differentials": "Traumatic peripheral CN VII palsy (forceps/sacral promontory compression — usually recovers in weeks; protect cornea with lubricant!), Asymmetric crying facies (hypoplasia of depressor anguli oris — eye closure & forehead NORMAL; screen for 22q11.2/CHD!), Möbius syndrome (bilateral CN VI + VII).",
    "pearl": "If the newborn's EYE CLOSES NORMALLY and only the lower lip fails to pull down when crying = Asymmetric Crying Facies (depressor anguli oris hypoplasia) → examine the HEART (Cayler cardiofacial / 22q11.2 deletion)!",
    "saNote": "Prescribe preservative-free artificial tears/lubricant ointment to prevent corneal ulceration while traumatic CN VII recovers.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Exam Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-7",
    "figure": "Fig 38.7",
    "imgKey": "t38_7.webp",
    "title": "Forms of Spina Bifida (Meningocele, Myelomeningocele, Myelocystocele, Myelocele)",
    "specialty_id": "neurology",
    "cross_tags": [
      "neonatology",
      "surgery"
    ],
    "hubSection": "Neonatology & Neurosurgery / Neural Tube Defects",
    "sourcePage": 83,
    "revealPrompt": "What is the immediate delivery-room management of an open myelomeningocele, and what associated CNS anomaly occurs in >80%?",
    "seeing": "Four anatomical variants of open spinal dysraphism: (a) meningocele (meninges + CSF only, no neural tissue), (b) myelomeningocele (meninges + spinal cord/nerve roots), (c) myelocystocele, (d) myelocele (exposed neural placode).",
    "elicit": "Nurse prone/lateral, cover defect immediately with sterile saline-soaked gauze + plastic wrap (LATEX-FREE gloves!), document exact motor/sensory level (Table 38.5), anal tone, clubfeet, and baseline OFC (Chiari II malformation + hydrocephalus!).",
    "differentials": "Myelomeningocele (neurogenic bladder, paraplegia, Chiari II/hydrocephalus), Meningocele (intact neurology), Sacrococcygeal teratoma (distal to sacrum, check serum AFP).",
    "pearl": "STRICT LATEX PRECAUTIONS from day 1 of life in all spina bifida patients (high lifetime risk of life-threatening latex anaphylaxis!).",
    "saNote": "SA NDoH mandates folic acid fortification & preconception folate (400 µg/day; 5 mg/day if prior NTD). Refer urgently for neurosurgical closure within 24–48h + IV antibiotics if leaking.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Exam Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-8",
    "figure": "Fig 38.8",
    "imgKey": "t38_8.webp",
    "title": "Simple Low Sacral Dimple vs Cutaneous Markers of Occult Spinal Dysraphism",
    "specialty_id": "neonatology",
    "cross_tags": [
      "neurology",
      "surgery"
    ],
    "hubSection": "Neonatology / Spine & Sacral Dimple Red Flags",
    "sourcePage": 83,
    "revealPrompt": "What 4 features distinguish a benign simple coccygeal dimple from a high-risk dimple needing spinal ultrasound/MRI?",
    "seeing": "Simple, shallow midline coccygeal dimple located within the gluteal cleft with a visible intact floor.",
    "elicit": "Gently spread the gluteal cleft under bright light to inspect the base of the dimple, measure diameter and distance from the anal verge, and look for associated cutaneous stigmata.",
    "differentials": "Simple benign sacral dimple (<5 mm wide, <2.5 cm from anus, midline, visible floor, NO other skin markers — no imaging needed!) vs Occult spinal dysraphism / tethered cord / dermal sinus tract (deep/blind-ending, >5 mm, >2.5 cm above anus, hairy tuft/faun tail, haemangioma, lipoma, deviated gluteal cleft).",
    "pearl": "Rule of 2.5 & 5: Dimple >2.5 cm above the anal verge, >5 mm diameter, non-visible floor, or ANY overlying hairy tuft/haemangioma/lipoma/deviated cleft = spinal ultrasound (<3–4m before ossification) or MRI!",
    "saNote": "Spinal ultrasound is most accurate before 3 months of age (unossified posterior vertebral arches) — perform early in SA before discharge if high-risk.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Check Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-9",
    "figure": "Fig 38.9",
    "imgKey": "t38_9.webp",
    "title": "Benign Neonatal Skin Findings (a–f: Erythema Toxicum, Sebaceous Hyperplasia, Milia, Naevus Simplex, Dermal Melanocytosis)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "subspecialties",
      "social-community"
    ],
    "hubSection": "Neonatology / Benign Newborn Rashes vs Sepsis",
    "sourcePage": 85,
    "revealPrompt": "Which benign neonatal pustular rash contains EOSINOPHILS on Wright stain and spares the palms and soles — vs what two serious infections INVOLVE palms/soles?",
    "seeing": "Six classic benign newborn findings: (a) Erythema toxicum neonatorum (flea-bitten erythematous macules with central yellow-white papule/pustule, spares palms/soles); (b) Sebaceous hyperplasia (tiny yellow papules on nose); (c–d) Milia (keratin cysts); (e) Naevus simplex ('stork bite'/'salmon patch' on glabella/eyelids/nape); (f) Congenital dermal melanocytosis ('Mongolian spots' over lumbosacral/gluteal area).",
    "elicit": "Check distribution (palms/soles involved?), infant well-being/temperature, and blanching. ALWAYS document dermal melanocytosis (Mongolian spots) in the birth record/RtHB so they are never mistaken for NAI bruises later!",
    "differentials": "Benign (erythema toxicum, transient neonatal pustular melanosis, milia) vs Dangerous mimics: Congenital syphilis (bullae/desquamation on PALMS & SOLES + snuffles/HSM!), Neonatal HSV (grouped vesicles on erythematous base — emergency IV acyclovir!), Staph bullous impetigo.",
    "pearl": "Palms/soles involvement, vesicles, unwell baby, or pustules on day 1 with systemic signs = NEVER assume erythema toxicum — exclude HSV, congenital syphilis, and Staph sepsis!",
    "saNote": "[SA Compliance Note] Congenital syphilis remains a high-yield SA differential for palmar/plantar rash in neonates — always verify maternal RPR/TPHA & treatment status (≥30 days before delivery).",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Exam Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-10",
    "figure": "Fig 38.10",
    "imgKey": "t38_10.webp",
    "title": "Superficial Nascent & Deep Proliferating Neonatal Haemangioma",
    "specialty_id": "neonatology",
    "cross_tags": [
      "subspecialties"
    ],
    "hubSection": "Neonatology / Vascular Lesions",
    "sourcePage": 86,
    "revealPrompt": "What syndrome is associated with a large segmental facial haemangioma (>5 cm), and what investigations are required?",
    "seeing": "(a) Early superficial nascent telangiectatic haemangioma; (b) Deep subcutaneous proliferating haemangioma with bluish hue.",
    "elicit": "Assess depth, size, segmental vs focal pattern, and functional compromise (vision, airway, feeding, ulceration, high-output heart failure).",
    "differentials": "PHACE syndrome (Posterior fossa malformations, Haemangioma >5 cm facial, Arterial anomalies, Cardiac/CoA, Eye anomalies), LUMBAR syndrome (lumbosacral segmental haemangioma), venous/lymphatic malformation.",
    "pearl": "Segmental facial haemangioma (>5 cm) = think PHACE (MRI/MRA brain + echo + ophthalmology BEFORE starting propranolol if severe cerebrovascular stenosis!). ≥5 cutaneous haemangiomas = abdominal US for hepatic haemangiomas.",
    "saNote": "Refer high-risk/segmental neonatal haemangiomas early (<4–6 weeks, before peak proliferation) to paediatric dermatology.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Check Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-11",
    "figure": "Fig 38.11",
    "imgKey": "t38_11.webp",
    "title": "Neonatal Petechiae & Cutis Marmorata (Mottling)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "haematology-oncology",
      "infectious-diseases"
    ],
    "hubSection": "Neonatology / Sepsis, TORCH & Shock Signs",
    "sourcePage": 87,
    "revealPrompt": "When are petechiae in a newborn benign vs a red flag for TORCH infection, sepsis, or NAIT?",
    "seeing": "(a) Non-blanching pinpoint petechiae; (b) Reticulated violaceous mottling of the skin (cutis marmorata).",
    "elicit": "Perform the glass-tumbler blanching test; note whether petechiae are restricted to head/neck (birth trauma/nuchal cord) or generalised on trunk/limbs; assess temperature, CRT, pulses, and hepatosplenomegaly.",
    "differentials": "Generalised petechiae: Neonatal sepsis/DIC, Congenital TORCH (CMV 'blueberry muffin', rubella, syphilis), Neonatal Alloimmune Thrombocytopenia (NAIT — severe thrombocytopenia in well newborn!). Mottling: cold stress (resolves on warming) vs septic/cardiogenic shock (persistent + CRT >3 s).",
    "pearl": "Petechiae ONLY above the nipple line after a tight nuchal cord or rapid delivery can be benign; petechiae BELOW the nipple line = FBC/platelets + septic/TORCH workup immediately!",
    "saNote": "SA STG: Any mottled newborn with CRT >3 s, temp <36.0°C or >37.5°C, or generalised petechiae requires immediate sepsis workup and empiric IV Ampicillin + Gentamicin.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "oncall",
      "label": "Open Neonatal Sepsis & Shock Guide"
    }
  },
  {
    "id": "toc-fig-38-12",
    "figure": "Fig 38.12",
    "imgKey": "t38_12.webp",
    "title": "Calculation of Anterior Fontanel Area & Differential of Large/Bulging Fontanel",
    "specialty_id": "neonatology",
    "cross_tags": [
      "neurology",
      "endocrinology"
    ],
    "hubSection": "Neonatology / Fontanel & Cranial Assessment",
    "sourcePage": 90,
    "revealPrompt": "State the formula for anterior fontanel size, normal closure age, and 4 causes of a LARGE non-bulging fontanel.",
    "seeing": "Diamond-shaped anterior fontanel showing anteroposterior (AC) and transverse (BX) diameters; Area = (AC × BX) / 2.",
    "elicit": "Palpate with the infant CALM and held UPRIGHT (crying/supine causes physiological bulging!). Normal width is ~1–4 cm; closes between 9–18 months (posterior fontanel closes by 6–8 weeks).",
    "differentials": "Bulging fontanel: meningitis, hydrocephalus, intracranial haemorrhage, venous sinus thrombosis. Large non-bulging fontanel ('CHARD'): Congenital hypothyroidism, Hydrocephalus (early), Achondroplasia, Rickets/Russell–Silver, Down syndrome (Trisomy 21).",
    "pearl": "A large fontanel + umbilical hernia + prolonged jaundice + macroglossia + hypotonia = CONGENITAL HYPOTHYROIDISM until proven otherwise (check TSH/fT4 — preventable intellectual disability!).",
    "saNote": "South Africa does NOT have universal newborn bloodspot screening in the public sector — clinical vigilance for congenital hypothyroidism (large fontanel + prolonged jaundice) is life-changing!",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Exam Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-13",
    "figure": "Fig 38.13",
    "imgKey": "t38_13.webp",
    "title": "Neonatal Subconjunctival Haemorrhage & Forehead Petechiae",
    "specialty_id": "neonatology",
    "cross_tags": [
      "subspecialties"
    ],
    "hubSection": "Neonatology / Eye Examination & Birth Findings",
    "sourcePage": 91,
    "revealPrompt": "What causes neonatal subconjunctival haemorrhage, and what reassurance do you give parents?",
    "seeing": "Bright red scleral crescent of subconjunctival haemorrhage with facial petechiae following cephalic pressure during delivery.",
    "elicit": "Inspect sclerae, corneae, and conjunctivae while holding the baby upright (infants spontaneously open their eyes when tilted upright/gently rocked!). Check red reflex bilaterally.",
    "differentials": "Benign birth-related subconjunctival haemorrhage (resolves completely in 1–2 weeks without treatment) vs Coagulopathy (Vitamin K deficiency bleeding — check if IM Vit K 1 mg was given at birth!) vs NAI (in older infants!).",
    "pearl": "Reassure parents that newborn subconjunctival haemorrhage is completely harmless and clears within 10–14 days — but verify that birth Vitamin K was administered.",
    "saNote": "SA STG/CHBAH mandates IM Vitamin K1 (1 mg term, 0.5 mg <1.5 kg) at birth for all newborns to prevent VKDB.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Check Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-14",
    "figure": "Fig 38.14",
    "imgKey": "t38_14.webp",
    "title": "Corneal Haziness (Congenital Glaucoma) vs Leucocoria (Cataract / Retinoblastoma)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "haematology-oncology",
      "subspecialties"
    ],
    "hubSection": "Neonatology & Oncology / Red Reflex & Eye Emergencies",
    "sourcePage": 91,
    "revealPrompt": "What are the 3 classic triad signs of congenital glaucoma, and what are the top 2 diagnoses for a white pupillary reflex (leucocoria)?",
    "seeing": "(a) Cloudy/hazy enlarged cornea (buphthalmos) characteristic of congenital glaucoma; (b) White opacity behind the pupil (leucocoria) indicating congenital cataract or retinoblastoma.",
    "elicit": "Dim room lights, set direct ophthalmoscope to '0' dioptres at ~30–45 cm, and view BOTH pupils simultaneously (Brückner test) for symmetrical bright red/orange-yellow reflex.",
    "differentials": "Leucocoria (absent/white red reflex): Retinoblastoma (URGENT life- & sight-saving referral!), Congenital cataract (galactosaemia, rubella, trisomy 21, hereditary — operate <6–8 weeks to prevent amblyopia!), ROP, Coats disease. Corneal haze: Congenital glaucoma (epiphora, photophobia, blepharospasm + buphthalmos).",
    "pearl": "An ABSENT or WHITE red reflex is a NEVER-MISS emergency in FC Paed(SA) — urgent same-week ophthalmology referral (retinoblastoma until proven otherwise!).",
    "saNote": "SA RtHB requires red reflex screening at birth, 6 weeks, and every infant visit; treat galactosaemia immediately (stop lactose!) if bilateral oil-drop cataracts + jaundice + E. coli sepsis.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Check Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-15",
    "figure": "Fig 38.15",
    "imgKey": "t38_15.webp",
    "title": "Acute Dacryocystitis in a 4-Week-Old Infant",
    "specialty_id": "infectious-diseases",
    "cross_tags": [
      "neonatology",
      "subspecialties"
    ],
    "hubSection": "Neonatology & ENT/Eye Infections",
    "sourcePage": 92,
    "revealPrompt": "How does acute dacryocystitis differ from simple benign congenital nasolacrimal duct obstruction (NLDO)?",
    "seeing": "Erythematous, tense, tender swelling over the medial canthus / nasolacrimal sac with periorbital erythema in a young infant.",
    "elicit": "Inspect medial canthus for erythema/swelling/fluctuance, check ocular motility and pupillary reflexes (exclude orbital cellulitis!), and assess systemic toxicity/fever.",
    "differentials": "Acute dacryocystitis (infected dacryocystocele — requires IV antibiotics + ophthalmology to prevent orbital cellulitis/sepsis!), Simple NLDO ('sticky eye' without erythema/swelling — Crigler massage, resolves 90% by 12m), Ophthalmia neonatorum (Chlamydia/Gonococcus!).",
    "pearl": "Simple sticky eye with clear conjunctiva = benign NLDO; medial canthal swelling + redness = ACUTE DACRYOCYSTITIS (admit for IV antibiotics!).",
    "saNote": "SA STG Ophthalmia Neonatorum: profuse purulent conjunctivitis in days 1–5 = Neisseria gonorrhoeae (single-dose IV/IM Ceftriaxone + saline irrigation + treat parents) + cover Chlamydia (oral azithromycin/erythromycin).",
    "workbenchLink": {
      "view": "dosing-calculator",
      "tab": "dosing",
      "label": "Open Neonatal Antibiotic Dosing"
    }
  },
  {
    "id": "toc-fig-38-16",
    "figure": "Fig 38.16",
    "imgKey": "t38_16.webp",
    "title": "Low-Set, Posteriorly Rotated Hypoplastic Ear (Microtia)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "nephrology",
      "subspecialties"
    ],
    "hubSection": "Neonatology & Genetics / Dysmorphology",
    "sourcePage": 92,
    "revealPrompt": "What exact anatomical line defines a 'low-set ear', and what two organ systems must be evaluated when microtia/ear tags are found?",
    "seeing": "Small, malformed, low-set right pinna positioned entirely below the horizontal canthal-occipital line.",
    "elicit": "Draw an imaginary horizontal line from the inner and outer canthi of the eye to the occiput: normally ≥30% of the pinna lies ABOVE this line. Check patency of the external auditory canal and inspect for preauricular pits/tags.",
    "differentials": "CHARGE syndrome, Treacher Collins, Goldenhar (oculo-auriculo-vertebral) syndrome, Branchio-oto-renal (BOR) syndrome, Trisomy 18/21.",
    "pearl": "Ears and kidneys develop concurrently in embryogenesis — malformed/low-set ears + preauricular pits/tags + dysmorphism warrant BOTH formal hearing screening (ABR/OAE) AND renal ultrasound!",
    "saNote": "Refer any neonate with microtia/atresia or syndromic ear anomalies for early audiology (OAE/AABR) to prevent speech delay.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Check Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-17",
    "figure": "Fig 38.17",
    "imgKey": "t38_17.webp",
    "title": "Neonatal Oral Examination — Epstein's Pearls & Ankyloglossia (Tongue-Tie)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "surgery",
      "gastroenterology"
    ],
    "hubSection": "Neonatology / Oral & Palate Examination",
    "sourcePage": 94,
    "revealPrompt": "Why must you BOTH visually inspect AND digitally palpate the hard and soft palate in every newborn?",
    "seeing": "(a) Epstein's pearls — benign white keratin inclusion cysts along the midline palatal raphe; (b) Ankyloglossia — short tight lingual frenulum tethering the tongue tip ('heart-shaped' tongue on protrusion).",
    "elicit": "Inspect the palate under direct light (uvula symmetry, Epstein's pearls) AND gently insert a gloved little finger to feel the suck reflex AND palpate the posterior hard/soft palate for a submucous cleft palate!",
    "differentials": "Epstein's pearls (benign, resolve spontaneously — do NOT confuse with oral candidiasis/thrush which wipes off leaving bleeding mucosa!), Ankyloglossia (frenotomy ONLY if impairing breastfeeding latch/maternal pain), Cleft palate / Pierre Robin sequence (micrognathia + glossoptosis + U-shaped cleft).",
    "pearl": "A submucous cleft palate is INVISIBLE without looking for a bifid uvula and palpating the notch at the posterior hard palate — always inspect AND palpate!",
    "saNote": "SA lactation support first for mild tongue-tie; refer for simple frenotomy only when feeding/weight gain is impaired.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Exam Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-18",
    "figure": "Fig 38.18",
    "imgKey": "t38_18.webp",
    "title": "Turner Syndrome — Newborn Presentation (Webbed Neck, Shield Chest, Lymphoedema) & Childhood Hairline",
    "specialty_id": "neonatology",
    "cross_tags": [
      "endocrinology",
      "cardiology"
    ],
    "hubSection": "Neonatology & Genetics / Newborn Turner Syndrome",
    "sourcePage": 94,
    "revealPrompt": "What classic neonatal limb finding (often resolving in infancy) is a hallmark clue to Turner syndrome at birth?",
    "seeing": "(a) Newborn with Turner syndrome showing redundant nuchal skin/webbed neck, broad 'shield' chest with widely spaced nipples, and low hairline; (b) Older child with low posterior trident hairline.",
    "elicit": "In any female newborn with puffy non-pitting oedema of the dorsum of hands and feet (congenital lymphoedema) or redundant neck folds, examine femoral pulses immediately for coarctation of the aorta!",
    "differentials": "Turner syndrome (45,X), Noonan syndrome (PTPN11 — males or females), Milroy hereditary lymphoedema.",
    "pearl": "Puffy dorsum of hands & feet + redundant neck skin in a newborn GIRL = Turner syndrome → check 4-limb BP, femoral pulses, echo, renal US, and karyotype!",
    "saNote": "Early neonatal diagnosis allows life-saving detection of coarctation of the aorta before ductal closure (day 3–14).",
    "workbenchLink": {
      "view": "growth-bp",
      "tab": "bp",
      "label": "Open 4-Limb BP & Vitals"
    }
  },
  {
    "id": "toc-fig-38-19",
    "figure": "Fig 38.19",
    "imgKey": "t38_19.webp",
    "title": "Pectus Excavatum (Funnel Chest)",
    "specialty_id": "pulmonology",
    "cross_tags": [
      "cardiology",
      "surgery"
    ],
    "hubSection": "Respiratory & Chest Wall Examination",
    "sourcePage": 95,
    "revealPrompt": "Which connective-tissue syndromes are associated with pectus excavatum/carinatum, and what benign cardiac finding can pectus excavatum mimic?",
    "seeing": "Symmetric concave depression of the lower sternum (pectus excavatum / funnel chest).",
    "elicit": "Inspect chest wall symmetry, rib flaring (Harrison sulcus in chronic severe asthma/rickets), pectus depth, and apical beat displacement.",
    "differentials": "Isolated benign pectus excavatum (most common), Marfan syndrome, Noonan syndrome, Ehlers–Danlos, Poland syndrome (absent pectoralis major + ipsilateral syndactyly), Jeune asphyxiating thoracic dystrophy.",
    "pearl": "Pectus excavatum displaces the heart leftward and can produce an innocent pulmonary flow murmur and pseudo-cardiomegaly on AP CXR — always screen for Marfan stigmata!",
    "saNote": "Assess for exercise intolerance or cardiopulmonary compression; reassure if isolated and mild.",
    "workbenchLink": {
      "view": "sound-lab",
      "tab": "murmur",
      "label": "Open Interactive Murmur Visualiser"
    }
  },
  {
    "id": "toc-fig-38-20",
    "figure": "Fig 38.20",
    "imgKey": "t38_20.webp",
    "title": "Beckwith–Wiedemann Syndrome (Macroglossia, Macrosomia, Omphalocele/Diastasis)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "endocrinology",
      "haematology-oncology"
    ],
    "hubSection": "Neonatology & Genetics / Overgrowth Syndromes",
    "sourcePage": 100,
    "revealPrompt": "What is the immediate life-threatening metabolic emergency in a newborn with Beckwith–Wiedemann syndrome, and what long-term cancer surveillance is mandatory?",
    "seeing": "Newborn with Beckwith–Wiedemann syndrome demonstrating prominent macroglossia and abdominal wall rectus diastasis.",
    "elicit": "Check blood glucose IMMEDIATELY (hyperinsulinaemic hypoglycaemia!), inspect ear lobes for linear creases/posterior helical pits, measure limbs for hemihypertrophy, and assess airway patency (macroglossia).",
    "differentials": "Beckwith–Wiedemann syndrome (11p15 imprinting: macrosomia, macroglossia, omphalocele/umbilical hernia, ear creases, hypoglycaemia), Infant of Diabetic Mother (IDM), Congenital hypothyroidism (macroglossia + umbilical hernia, NOT macrosomic/ear creases).",
    "pearl": "BWS triad of action: (1) Immediate glucose monitoring for hyperinsulinaemic hypoglycaemia; (2) Airway/feeding support for macroglossia; (3) 3-monthly abdominal US + AFP until age 7–8y for Wilms tumour & hepatoblastoma!",
    "saNote": "SA STG Neonatal Hypoglycaemia: maintain blood glucose ≥2.6 mmol/L (≥3.3 mmol/L in persistent hyperinsulinism) with IV dextrose/GIR escalation.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Neonatal GIR Calculator"
    }
  },
  {
    "id": "toc-fig-38-21",
    "figure": "Fig 38.21",
    "imgKey": "t38_21.webp",
    "title": "Omphalitis (Neonatal Emergency) vs Benign Umbilical Hernia",
    "specialty_id": "neonatology",
    "cross_tags": [
      "surgery",
      "infectious-diseases"
    ],
    "hubSection": "Neonatology & Surgery / Umbilical Pathology",
    "sourcePage": 100,
    "revealPrompt": "Why is omphalitis treated as an immediate inpatient IV antibiotic emergency whereas an umbilical hernia is managed conservatively?",
    "seeing": "(a) Omphalitis — spreading periumbilical erythema, oedema, warmth, and purulent cord discharge; (b) Benign reducible umbilical hernia with normal overlying skin.",
    "elicit": "Inspect the umbilical stump and surrounding skin (>0.5 cm erythema/induration = omphalitis!), check for abdominal wall crepitus/necrotising fasciitis, and gently reduce umbilical hernias to gauge fascial ring size.",
    "differentials": "Omphalitis (S. aureus, E. coli, Klebsiella — risk of portal vein thrombosis, necrotising fasciitis, sepsis → urgent IV Cloxacillin + Gentamicin/Cefotaxime!), Umbilical granuloma (moist pink friable tissue after cord falls off — treat with table salt/silver nitrate), Patent urachus / vitelline duct (urine/faeces draining from cord!), Benign umbilical hernia (very common in African infants — spontaneously closes by 3–5y; rarely incarcerates!).",
    "pearl": "In South Africa, benign umbilical hernias are extremely common and resolve spontaneously by age 4–5 years — NEVER tape/coin-strap them! Conversely, spreading periumbilical redness = OMPHALITIS = admit immediately for IV antibiotics!",
    "saNote": "SA STG Omphalitis: Admit, blood culture + pus swab, IV Ampicillin + Gentamicin + Cloxacillin (or Cefotaxime + Cloxacillin) + surgical consult if rapid spread/necrosis.",
    "workbenchLink": {
      "view": "dosing-calculator",
      "tab": "dosing",
      "label": "Open Neonatal Antibiotic Dosing"
    }
  },
  {
    "id": "toc-fig-38-22",
    "figure": "Fig 38.22",
    "imgKey": "t38_22.webp",
    "title": "Developmental Dysplasia of the Hip (DDH) — Limited Abduction, Galeazzi Sign & Asymmetric Creases",
    "specialty_id": "neonatology",
    "cross_tags": [
      "surgery",
      "rheumatology"
    ],
    "hubSection": "Neonatology & Orthopaedics / Hip Screening (Barlow, Ortolani, Galeazzi)",
    "sourcePage": 102,
    "revealPrompt": "Contrast the Barlow vs Ortolani manoeuvres (exact direction of force & what each detects) and name the 4 classic DDH risk factors ('4 Fs').",
    "seeing": "Clinical signs of DDH in an older infant (>3 months, when Barlow/Ortolani become negative due to contracture): (a) asymmetric limited hip abduction (<60°); (b) positive Galeazzi sign (uneven knee height with hips/knees flexed); (c) asymmetric gluteal/thigh skin creases.",
    "elicit": "Newborn (<3m, baby calm on firm surface, ONE hip at a time): BARLOW (adduct + gentle posterior pressure → dislocatable hip 'clunks' OUT); ORTOLANI (abduct + gentle anterior lift over greater trochanter → dislocated hip 'clunks' IN — 'Ortolani = In/Open'). Older infant (>3m): check limited abduction & Galeazzi sign!",
    "differentials": "DDH (risk factors: Breech presentation, Family history, Firstborn Female, Oligohydramnios/Foot deformity), Proximal focal femoral deficiency, Septic hip dislocation.",
    "pearl": "A high-pitched soft 'click' is benign ligamentous snapping; a palpable low-pitched 'CLUNK' of the femoral head crossing the acetabular rim is positive! After 3 months, Barlow/Ortolani lose sensitivity — rely on limited abduction and Galeazzi sign!",
    "saNote": "SA RtHB mandates hip examination at birth AND at the 6-week clinic visit. Hip ultrasound is diagnostic <4–6 months; pelvic X-ray >4–6 months (once femoral head ossifies). Early Pavlik harness prevents surgery.",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Check Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-23",
    "figure": "Fig 38.23",
    "imgKey": "t38_23.webp",
    "title": "Complex Syndactyly of the Hand",
    "specialty_id": "surgery",
    "cross_tags": [
      "neonatology",
      "subspecialties"
    ],
    "hubSection": "Neonatology & Genetics / Upper Limb Malformations",
    "sourcePage": 103,
    "revealPrompt": "What two major syndromes feature syndactyly as a key diagnostic clue, and what is the difference between simple and complex syndactyly?",
    "seeing": "Fusion of adjacent digits involving bony/nail-plate union (complex syndactyly) with flexion posture.",
    "elicit": "Count all digits on both hands and feet, test passive separation, examine palmar creases, thumbs (absent/hypoplastic = Fanconi anaemia, Holt–Oram, TAR!), and chest wall (Poland syndrome = unilateral absent pectoralis major + symbrachydactyly).",
    "differentials": "Simple syndactyly (skin/soft tissue only) vs Complex syndactyly (bony fusion — Apert syndrome 'mitten hands' + craniosynostosis!), Poland syndrome, Amniotic band sequence, Smith–Lemli–Opitz (2–3 toe syndactyly!).",
    "pearl": "2–3 toe syndactyly + microcephaly + cleft palate + ambiguous genitalia = Smith–Lemli–Opitz syndrome (cholesterol synthesis defect). Thumb aplasia/triphalangeal thumb = screen for Fanconi anaemia and Holt–Oram (ASD/VSD)!",
    "saNote": "Refer complex hand syndactyly early to paediatric hand/plastic surgery (usually released around 6–18 months to preserve growth and pinch grasp).",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Exam Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-24",
    "figure": "Fig 38.24",
    "imgKey": "t38_24.webp",
    "title": "Neonatal Foot Deformities — Metatarsus Adductus, Talipes Equinovarus (CAVE) & Congenital Vertical Talus",
    "specialty_id": "neonatology",
    "cross_tags": [
      "surgery",
      "rheumatology"
    ],
    "hubSection": "Neonatology & Orthopaedics / Clubfoot & Foot Anomalies",
    "sourcePage": 104,
    "revealPrompt": "What does the CAVE mnemonic stand for in Talipes Equinovarus (clubfoot), and what is the gold-standard treatment?",
    "seeing": "(a–b) Metatarsus adductus (forefoot adduction only, normal hindfoot); (c) Structural Talipes Equinovarus (clubfoot: Cavus, Adductus, Varus, Equinus); (d) Congenital vertical talus ('rocker-bottom' rigid flatfoot).",
    "elicit": "Test PASSIVE CORRECTABILITY: positional talipes easily dorsiflexes past neutral to touch the anterior shin; true structural clubfoot is rigid and cannot be passively corrected. ALWAYS examine the spine (spina bifida!) and hips (DDH!) in every baby with clubfoot.",
    "differentials": "Positional talipes (flexible, resolves with stretching), Structural idiopathic clubfoot (Ponseti serial casting starting in first weeks of life!), Syndromic clubfoot (arthrogryposis, spina bifida, Trisomy 18), Congenital vertical talus (Trisomy 13/18, myelomeningocele).",
    "pearl": "Remember CAVE in exact Ponseti correction order: Cavus → Adductus → Varus → Equinus (often with percutaneous Achilles tenotomy + boots-and-bar brace). Rocker-bottom foot = think Trisomy 18 or spinal dysraphism!",
    "saNote": "South Africa has a nationwide Ponseti clubfoot clinic network (Steps SA / public tertiary ortho) — refer structural clubfoot within the first 1–2 weeks of life!",
    "workbenchLink": {
      "view": "neonatal-workbench",
      "tab": "calculators",
      "label": "Open Newborn Exam Walkthrough"
    }
  },
  {
    "id": "toc-fig-38-25",
    "figure": "Fig 38.25",
    "imgKey": "t38_25.webp",
    "title": "Physiological Frog-Like Hypotonic Posture in an Extreme Preterm Infant",
    "specialty_id": "neonatology",
    "cross_tags": [
      "neurology"
    ],
    "hubSection": "Neonatology / Gestational Age & Ballard Tone Maturation",
    "sourcePage": 106,
    "revealPrompt": "In what anatomical direction does fetal flexor tone mature between 28 and 40 weeks gestation?",
    "seeing": "Extreme preterm infant lying in an extended 'frog-like' posture with minimal flexor tone in all four limbs.",
    "elicit": "Compare resting posture against gestational age using the New Ballard Score: flexor tone develops CAUDOCEPHALAD (lower limbs flex first around 32–34w, then upper limbs by 36–40w).",
    "differentials": "Physiological prematurity (<30–32 weeks: normal for GA!) vs Pathological hypotonia in a term newborn (HIE, sepsis, SMA, Prader–Willi, Down syndrome, congenital myopathy).",
    "pearl": "A frog-leg posture is completely NORMAL at 28 weeks gestation — the exact same posture in a 40-week term newborn is severely abnormal!",
    "saNote": "Use the New Ballard Score within 12–24 hours of birth when maternal dates/early ultrasound are uncertain (common in SA unbooked deliveries).",
    "workbenchLink": {
      "view": "bedside-scores",
      "tab": "ballard",
      "label": "Open New Ballard Score Calculator"
    }
  },
  {
    "id": "toc-fig-38-26",
    "figure": "Fig 38.26",
    "imgKey": "t38_26.webp",
    "title": "Spinal Muscular Atrophy (SMA) Type 1 (Werdnig–Hoffmann) — Severe Floppy Infant",
    "specialty_id": "neurology",
    "cross_tags": [
      "neonatology",
      "pulmonology"
    ],
    "hubSection": "Neurology / Floppy Infant & Anterior Horn Cell Disease",
    "sourcePage": 106,
    "revealPrompt": "What 4 bedside clinical signs clinch SMA Type 1 (Werdnig–Hoffmann) over central hypotonia?",
    "seeing": "Six-week-old infant with SMA Type 1 showing (a) profound inverted-U drape on ventral suspension and (b) complete head lag on pull-to-sit, with alert bright facies.",
    "elicit": "Examine: (1) alert, bright facial expression (spares cortex & extraocular muscles!), (2) profound symmetrical proximal > distal weakness with frog-leg posture & bell-shaped chest (diaphragmatic breathing), (3) ABSENT deep tendon reflexes (areflexia), and (4) TONGUE FASCICULATIONS (inspect tongue AT REST inside mouth, never while crying!).",
    "differentials": "SMA Type 1 (SMN1 exon 7 deletion — autosomal recessive), Congenital myotonic dystrophy (maternal myotonia — shake mum's hand!), Prader–Willi syndrome (preserved DTRs, almond eyes, cryptorchidism), Pompe disease (cardiomegaly + short PR on ECG + macroglossia!), Infant botulism (constipation + pupillary/bulbar palsy).",
    "pearl": "ALWAYS inspect the resting tongue for fasciculations and check DTRs in every floppy infant: Alert face + Areflexia + Bell-shaped chest + Tongue fasciculations = SMA Type 1 → send SMN1 deletion genetics (avoid unnecessary muscle biopsy!).",
    "saNote": "In SA, SMN1 deletion testing is available via NHLS genetics; early multidisciplinary palliative/respiratory/feeding care and genetic counselling (25% recurrence risk) are essential.",
    "workbenchLink": {
      "view": "bedside-scores",
      "tab": "milestones",
      "label": "Open Neuromuscular Red Flags"
    }
  }
];

  const SUMMARY_CARDS = [
  {
    "id": "sc-syn-down",
    "category": "syndromes",
    "title": "Down Syndrome (Trisomy 21)",
    "specialty_id": "subspecialties",
    "cross_tags": [
      "neonatology",
      "cardiology",
      "endocrinology"
    ],
    "front": "Hypotonia, upslanting palpebral fissures, epicanthic folds, flat nasal bridge, Brushfield spots, protruding tongue, single palmar crease, sandal gap.",
    "facies": "Brachycephaly, flat facial profile, upslanting palpebral fissures, epicanthic folds, small ears, open mouth with relative macroglossia.",
    "clues": "Generalised neonatal hypotonia, redundant nuchal skin, clinodactyly of 5th finger, single transverse palmar crease, wide 1st–2nd toe sandal gap.",
    "organs": "CHD in ~40–50% (AVSD #1, VSD, PDA, ToF); duodenal atresia ('double bubble') / Hirschsprung; hypothyroidism; atlantoaxial instability; transient myeloproliferative disorder / AML (AMKL); OSA & hearing loss.",
    "saWorkup": "SA Baseline: Karyotype (exclude Robertsonian translocation for recurrence counselling!), EARLY echocardiogram (<6w, risk of rapid Eisenmenger!), newborn & annual TSH/fT4, FBC (TMD), red reflex, audiology, Down-specific growth chart + SA RtHB."
  },
  {
    "id": "sc-syn-turner",
    "category": "syndromes",
    "title": "Turner Syndrome (45,X)",
    "specialty_id": "endocrinology",
    "cross_tags": [
      "cardiology",
      "neonatology",
      "nephrology"
    ],
    "front": "Short girl, webbed neck (pterygium colli), low posterior hairline, shield chest, cubitus valgus, newborn hand/foot lymphoedema.",
    "facies": "Webbed neck, low hairline, micrognathia, high-arched palate, prominent/low-set ears, ptosis.",
    "clues": "Congenital non-pitting lymphoedema of hands/feet at birth, short 4th metacarpal, hyperconvex nails, multiple naevi, primary amenorrhoea/delayed puberty.",
    "organs": "Left-sided CHD (bicuspid aortic valve ~30%, coarctation of aorta ~10–15%, aortic root dilation), horseshoe kidney, autoimmune thyroiditis, coeliac disease, sensorineural hearing loss, ovarian dysgenesis.",
    "saWorkup": "SA Baseline: Karyotype (mandatory in ANY unexplained short girl!), 4-limb BP + echocardiogram, renal ultrasound, TSH/TPO antibodies, coeliac serology, audiology, paediatric endocrinology (GH + pubertal oestrogen)."
  },
  {
    "id": "sc-syn-noonan",
    "category": "syndromes",
    "title": "Noonan Syndrome (RASopathy — PTPN11)",
    "specialty_id": "cardiology",
    "cross_tags": [
      "endocrinology",
      "haematology-oncology",
      "subspecialties"
    ],
    "front": "'Turner-like' phenotype in BOYS or GIRLS: webbed neck, pectus excavatum/carinatum, hypertelorism, ptosis, cryptorchidism, pulmonary stenosis.",
    "facies": "Triangular face, hypertelorism, downslanting palpebral fissures, ptosis, low-set posteriorly rotated ears, webbed neck.",
    "clues": "Short stature, superior pectus carinatum / inferior pectus excavatum, cryptorchidism in boys, easy bruising/bleeding (Factor XI / platelet defect).",
    "organs": "RIGHT-sided CHD: Pulmonary valve stenosis (dysplastic valve #1), hypertrophic cardiomyopathy (HCM), ASD; lymphatic dysplasia (chylothorax); JMML risk.",
    "saWorkup": "SA Baseline: Echocardiogram + ECG (left/extreme axis deviation classic!), coagulation profile before surgery (FXI/vWF/platelets), renal US, audiology, ophthalmology, RASopathy genetics."
  },
  {
    "id": "sc-syn-williams",
    "category": "syndromes",
    "title": "Williams–Beuren Syndrome (7q11.23 del)",
    "specialty_id": "cardiology",
    "cross_tags": [
      "endocrinology",
      "neurodevelopment",
      "subspecialties"
    ],
    "front": "'Elfin' facies, periorbital fullness, stellate iris, wide mouth with full lips, overly friendly 'cocktail-party' personality, supravalvular aortic stenosis.",
    "facies": "Periorbital fullness, stellate/lacy iris pattern, upturned short nose, long philtrum, wide mouth with thick lips, small widely spaced teeth.",
    "clues": "Hoarse voice, hyperacusis (hypersensitivity to sound), gregarious social personality with visuospatial learning difficulty, infant colic/feeding issues.",
    "organs": "Supravalvular aortic stenosis (SVAS — elastin gene ELN!), peripheral pulmonary artery stenosis, renal artery stenosis (hypertension!), infantile hypercalcaemia + nephrocalcinosis.",
    "saWorkup": "SA Baseline: FISH/CMA for 7q11.23 deletion, 4-limb BP + echocardiogram, serum Ca/PO4/PTH + urine Ca:Cr + renal US, TFTs. Avoid Vitamin D excess if hypercalcaemic; high anaesthesia risk (coronary ostial stenosis!)."
  },
  {
    "id": "sc-syn-digeorge",
    "category": "syndromes",
    "title": "DiGeorge / 22q11.2 Deletion Syndrome (CATCH-22)",
    "specialty_id": "cardiology",
    "cross_tags": [
      "allergy-immunology",
      "endocrinology",
      "neonatology"
    ],
    "front": "Conotruncal CHD (ToF, interrupted aortic arch, truncus), neonatal hypocalcaemic seizures, absent thymic shadow, cleft palate, tubular nose.",
    "facies": "Hooded eyelids, tubular/bulbous nasal tip, small mouth, micrognathia, small folded ears, asymmetric crying facies (Cayler).",
    "clues": "Hypernasal speech (velopharyngeal insufficiency / submucous cleft), neonatal tetany/seizures, recurrent viral/fungal infections.",
    "organs": "Conotruncal CHD (Interrupted aortic arch type B, Truncus arteriosus, Tetralogy of Fallot, R-sided aortic arch), parathyroid hypoplasia (hypocalcaemia), thymic aplasia/hypoplasia (T-cell deficiency), renal anomalies, psychiatric risk in adolescence.",
    "saWorkup": "SA Baseline: FISH/MLPA 22q11.2, ionised Ca/Mg/PO4/PTH, echocardiogram, CXR (thymic shadow), lymphocyte subsets (CD3/CD4/CD8). CRITICAL: Give IRRADIATED CMV-negative blood products & withhold live vaccines (BCG, OPV, Rotavirus, MR) until T-cell count verified!"
  },
  {
    "id": "sc-syn-fasd",
    "category": "syndromes",
    "title": "Fetal Alcohol Spectrum Disorder (FASD) — SA Priority",
    "specialty_id": "neurodevelopment",
    "cross_tags": [
      "social-community",
      "neonatology"
    ],
    "hubSection": "Neurodevelopment & SA Community Paediatrics",
    "front": "3 Cardinal Facial Features: short palpebral fissures, smooth philtrum, thin upper vermilion border + pre/postnatal growth deficiency + microcephaly/neurobehavioural deficits.",
    "facies": "Short palpebral fissures (≤10th centile), smooth/flattened philtrum (Lip-Philtrum Guide 4–5), thin upper lip vermilion, epicanthic folds, upturned nose.",
    "clues": "Symmetric IUGR/microcephaly, hockey-stick palmar crease, clinodactyly, ADHD/executive dysfunction, poor impulse control.",
    "organs": "CNS structural/functional deficits (corpus callosum hypoplasia, intellectual disability), VSD/ASD, renal/ocular anomalies.",
    "saWorkup": "SA Priority (world's highest prevalence in parts of Western/Northern Cape): Multidisciplinary neurodevelopmental assessment, vision/hearing screen, cardiac exam, early OT/speech/remedial support, compassionate non-stigmatising maternal support."
  },
  {
    "id": "sc-syn-prader-willi",
    "category": "syndromes",
    "title": "Prader–Willi Syndrome (15q11–13 Paternal Loss)",
    "specialty_id": "endocrinology",
    "cross_tags": [
      "neurology",
      "neonatology"
    ],
    "front": "Severe neonatal central hypotonia & poor feeding → switches in early childhood to insatiable hyperphagia, morbid obesity, short stature, small hands/feet.",
    "facies": "Narrow bifrontal diameter, almond-shaped eyes, thin downturned upper lip, fair skin/hair (hypopigmentation).",
    "clues": "Severe floppy newborn requiring NG feeds + weak cry + cryptorchidism/hypoplastic genitalia; later hyperphagia, skin-picking, behavioural outbursts.",
    "organs": "Hypothalamic dysfunction (GH deficiency, hypogonadotropic hypogonadism, central adrenal insufficiency), severe OSA, type 2 diabetes, scoliosis.",
    "saWorkup": "SA Baseline: DNA methylation analysis of 15q11–13 (detects >99% of deletions, maternal UPD & imprinting defects!), sleep study before GH therapy, endocrine panel, strict early dietary/behavioural management."
  },
  {
    "id": "sc-syn-marfan",
    "category": "syndromes",
    "title": "Marfan Syndrome (FBN1 — Fibrillin-1)",
    "specialty_id": "cardiology",
    "cross_tags": [
      "rheumatology",
      "endocrinology"
    ],
    "front": "Tall asthenic habitus, arm span > height (>1.05), arachnodactyly (thumb/wrist signs), pectus deformity, upward lens subluxation, aortic root dilation.",
    "facies": "Dolichocephaly, malar hypoplasia, enophthalmos, retrognathia, high-arched palate with dental crowding.",
    "clues": "Positive Walker–Murdoch wrist sign & Steinberg thumb sign, reduced U:L segment ratio (<0.85), pes planus, striae atrophicae, dural ectasia, spontaneous pneumothorax.",
    "organs": "Progressive aortic root dilatation/dissection (leading cause of death!), mitral valve prolapse/regurgitation, UPWARD/superotemporal ectopia lentis (vs downward in homocystinuria!).",
    "saWorkup": "SA Baseline: Revised Ghent criteria, baseline + serial echocardiography (aortic root Z-score — start losartan/beta-blocker early!), slit-lamp ophthalmology, avoid contact/isometric sports, exclude homocystinuria (plasma homocysteine)."
  },
  {
    "id": "sc-syn-bws",
    "category": "syndromes",
    "title": "Beckwith–Wiedemann Syndrome (11p15)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "endocrinology",
      "haematology-oncology"
    ],
    "front": "Macrosomia, macroglossia, omphalocele/umbilical hernia, anterior ear-lobe creases, hemihypertrophy, neonatal hyperinsulinaemic hypoglycaemia.",
    "facies": "Macroglossia, facial naevus simplex (glabella), linear ear-lobe creases and posterior helical pits, midface hypoplasia.",
    "clues": "Birth weight >97th centile, abdominal wall defect (omphalocele/diastasis), lateralised overgrowth (hemihypertrophy), visceromegaly.",
    "organs": "Neonatal hyperinsulinaemic hypoglycaemia (~50%), embryonal tumour predisposition (~8–10%: Wilms tumour, hepatoblastoma, neuroblastoma).",
    "saWorkup": "SA Baseline: Urgent newborn glucose monitoring (treat <2.6 mmol/L!), 3-monthly abdominal ultrasound (until age 7–8y) + 3-monthly serum AFP (until age 4y), genetics (11p15 methylation)."
  },
  {
    "id": "sc-syn-charge-vacterl",
    "category": "syndromes",
    "title": "CHARGE Syndrome & VACTERL Association",
    "specialty_id": "neonatology",
    "cross_tags": [
      "cardiology",
      "surgery",
      "subspecialties"
    ],
    "front": "CHARGE (CHD7): Coloboma, Heart, Atresia choanae, Retardation, Genital, Ear. VACTERL (≥3): Vertebral, Anal, Cardiac, TEF, Renal, Limb.",
    "facies": "CHARGE: square face, facial palsy, cup-shaped/lop ears, iris/retinal coloboma, choanal atresia (cyclical cyanosis relieved by crying!).",
    "clues": "VACTERL: imperforate anus, inability to pass NGT (oesophageal atresia/TEF — frothy saliva!), radial ray/thumb defect, single umbilical artery.",
    "organs": "CHARGE: semicircular canal hypoplasia (balance/deafness), CHD, hypogonadotropic hypogonadism. VACTERL: hemivertebrae, renal agenesis/VUR, VSD/ToF.",
    "saWorkup": "SA Baseline: Pass 6–8 Fr NGT (rules out choanal atresia & OA/TEF!), spine/CXR, echocardiogram, renal US, ophthalmology (coloboma), audiology, CHD7 genetics for CHARGE."
  },
  {
    "id": "sc-syn-fragilex-angelman",
    "category": "syndromes",
    "title": "Fragile X (FMR1) & Angelman Syndrome",
    "specialty_id": "neurodevelopment",
    "cross_tags": [
      "neurology",
      "subspecialties"
    ],
    "front": "Fragile X: boy with long face, large ears, macro-orchidism (post-puberty), ASD/ID. Angelman: happy puppet, frequent laughter, ataxia, absent speech, seizures.",
    "facies": "Fragile X: elongated face, prominent forehead/jaw, large everted ears. Angelman: wide smiling mouth, prognathia, spaced teeth, hypopigmentation.",
    "clues": "Fragile X: joint hypermobility, mitral valve prolapse, ADHD/autism (most common inherited ID!). Angelman: hand-flapping, fascination with water, severe microcephaly, EEG high-amplitude delta.",
    "organs": "Fragile X: neurodevelopmental/behavioural; FMR1 premutation carrier risk (FXTAS/POI in relatives). Angelman: refractory epilepsy (80–90%).",
    "saWorkup": "SA Baseline: Fragile X PCR/Southern blot (CGG repeats — first-line genetic test in boys with unexplained ID/ASD!); 15q11–13 methylation/UBE3A for Angelman."
  },
  {
    "id": "sc-syn-t18-t13",
    "category": "syndromes",
    "title": "Trisomy 18 (Edwards) & Trisomy 13 (Patau)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "cardiology",
      "neurology"
    ],
    "front": "T18: IUGR, clenched fists (2nd/5th overlapping 3rd/4th), rocker-bottom feet, micrognathia, prominent occiput. T13: midline defects — holoprosencephaly, cleft lip/palate, cutis aplasia, polydactyly.",
    "facies": "T18: prominent occiput, small mouth/jaw, low-set ears, short sternum. T13: sloping forehead, microphthalmia/coloboma, severe bilateral cleft lip/palate, scalp cutis aplasia.",
    "clues": "T18: overlapping fingers, rocker-bottom feet, single umbilical artery. T13: postaxial polydactyly, capillary haemangiomas, apnoea/seizures.",
    "organs": "Both have severe CHD (VSD/PDA/polyvalvular disease), CNS malformations, renal anomalies, and high early infant mortality.",
    "saWorkup": "SA Baseline: Urgent karyotype/QF-PCR, echocardiogram, compassionate multidisciplinary family counselling & palliative/goals-of-care planning per SA neonatal ethics."
  },
  {
    "id": "sc-met-mps",
    "category": "metabolic",
    "title": "Mucopolysaccharidoses (Hurler MPS I / Hunter MPS II)",
    "specialty_id": "endocrinology",
    "cross_tags": [
      "neurodevelopment",
      "cardiology",
      "subspecialties"
    ],
    "front": "Progressive coarse facies (normal at birth!), macrocephaly, hepatosplenomegaly, joint stiffness/claw hands, umbilical/inguinal hernias, dysostosis multiplex.",
    "facies": "Thickened eyebrows, depressed nasal bridge, thickened lips, macroglossia, corneal clouding (Hurler YES; Hunter NO!).",
    "clues": "Thoracolumbar gibbus, recurrent otitis/airway obstruction/OSA, developmental regression (Hurler & severe Hunter); X-linked Hunter has ivory pebbled skin lesions on scapulae.",
    "organs": "Valvular heart disease/cardiomyopathy, severe difficult airway (cervical myelopathy/odontoid hypoplasia — high anaesthetic mortality!), hydrocephalus, hepatosplenomegaly.",
    "saWorkup": "SA Baseline: Urine GAGs (glycosaminoglycans) + leukocyte enzyme assay (α-L-iduronidase / iduronate-2-sulfatase), skeletal survey (J-shaped sella, paddle ribs, bullet metacarpals), echo, audiology, airway alert!"
  },
  {
    "id": "sc-met-galactosaemia",
    "category": "metabolic",
    "title": "Classic Galactosaemia (GALT Deficiency) — Neonatal Emergency",
    "specialty_id": "neonatology",
    "cross_tags": [
      "gastroenterology",
      "infectious-diseases"
    ],
    "front": "Neonate after starting milk feeds: conjugated jaundice, hepatomegaly, coagulopathy, hypoglycaemia, 'oil-drop' cataracts, E. coli neonatal sepsis!",
    "facies": "No dysmorphism; icteric, lethargic, bilateral central 'oil-drop' cataracts on red reflex / slit-lamp.",
    "clues": "Acute liver failure + non-glucose reducing substances in urine (Clinitest positive, glucose dipstick negative!) after lactose-containing breastmilk or formula.",
    "organs": "Acute fulminant liver failure, E. coli septicaemia (impaired neutrophil function), cataracts, renal Fanconi tubulopathy, long-term ovarian insufficiency/speech dyspraxia.",
    "saWorkup": "SA Emergency: STOP ALL LACTOSE IMMEDIATELY (switch to soy formula — life-saving even while awaiting confirmation!), treat E. coli sepsis (IV Cefotaxime/Amp+Gent), send RBC GALT enzyme assay (BEFORE blood transfusion!) + urine reducing substances."
  },
  {
    "id": "sc-met-odours",
    "category": "metabolic",
    "title": "Metabolic Odours & Acute Neonatal Encephalopathy (MSUD, PKU, IVA, UCD)",
    "specialty_id": "neonatology",
    "cross_tags": [
      "neurology",
      "emergency"
    ],
    "front": "Well term newborn → acute encephalopathy/sepsis-mimic at days 2–7: Maple syrup/burnt sugar = MSUD; Sweaty feet = Isovaleric acidaemia; Musty/mousy = PKU; Cat urine = 3-MCC.",
    "facies": "Non-dysmorphic term newborn (key differentiator from syndromes!) with rapid progression from poor feeding → lethargy → boxing/pedalling seizures → coma/apnoea.",
    "clues": "MSUD: sweet maple-syrup cerumen/urine + ketonuria (unusual in neonates!). Organic acidaemias (IVA/MMA/PA): high-anion-gap metabolic acidosis + ketosis + neutropenia/thrombocytopenia + hyperammonaemia. Urea Cycle Defects (OTC): respiratory alkalosis + extreme hyperammonaemia (>500 µmol/L) WITHOUT acidosis!",
    "organs": "Cerebral oedema, multiorgan decompensation, irreversible neurological injury if ammonia/leucine not cleared rapidly.",
    "saWorkup": "SA Metabolic Emergency Screen ('G-A-L-A-K'): Glucose, Ammonia (ice-chilled, arterial/free-flowing venous!), Lactate, ABG (anion gap), Urine Ketones + Organic Acids + Plasma Amino Acids. STOP protein, start high-GIR 10% dextrose + lipids, sodium benzoate/carglumic acid/dialysis."
  },
  {
    "id": "sc-met-cherry-red",
    "category": "metabolic",
    "title": "Cherry-Red Macular Spot & Neurodegenerative Clues (Tay–Sachs, Niemann–Pick, Menkes)",
    "specialty_id": "neurology",
    "cross_tags": [
      "gastroenterology",
      "subspecialties"
    ],
    "front": "Cherry-red spot WITHOUT hepatosplenomegaly = Tay–Sachs; Cherry-red spot WITH massive hepatosplenomegaly = Niemann–Pick A / GM1. Kinky brittle hair + hypotonia + seizures = Menkes!",
    "facies": "Tay–Sachs: doll-like face, exaggerated startle to sound (hyperacusis), macrocephaly, regression from 6m. Menkes: chubby pale cheeks, sparse twisted pili torti hair, hypothermia.",
    "clues": "Always examine fundi + liver/spleen + hair shaft in any child with developmental regression! Zellweger (peroxisomal): severe hypotonia, giant fontanel, high forehead, hepatomegaly, stippled patellae.",
    "organs": "Progressive CNS grey-matter degeneration (seizures, blindness, spasticity); Niemann–Pick/Gaucher: massive HSM + pancytopenia + interstitial lung disease.",
    "saWorkup": "SA Baseline: Fundoscopy, leukocyte lysosomal enzyme panel (hexosaminidase A, sphingomyelinase), serum copper & caeruloplasmin (low in Menkes!), VLCFA (elevated in Zellweger/X-ALD), MRI brain."
  },
  {
    "id": "sc-met-hypothyroid-pompe",
    "category": "metabolic",
    "title": "Congenital Hypothyroidism & Infantile Pompe Disease (GSD II)",
    "specialty_id": "endocrinology",
    "cross_tags": [
      "neonatology",
      "cardiology",
      "neurology"
    ],
    "front": "Hypothyroidism: prolonged jaundice, large fontanel, umbilical hernia, coarse cry, constipation, hypotonia. Pompe: floppy infant + macroglossia + MASSIVE cardiomegaly + short PR/giant QRS!",
    "facies": "Hypothyroidism: puffy eyelids, coarse features, macroglossia, mottled dry skin. Pompe: hypotonic alert infant with protruding large tongue.",
    "clues": "Both cause hypotonia + macroglossia — an ECG & CXR immediately separate Pompe (massive globular heart, short PR interval, huge biventricular voltages!) from hypothyroidism.",
    "organs": "Hypothyroidism: irreversible intellectual disability if levothyroxine delayed >2–4 weeks! Pompe: severe hypertrophic cardiomyopathy & respiratory failure.",
    "saWorkup": "SA Baseline: Urgent TSH & free T4 (start Levothyroxine 10–15 µg/kg/day immediately!). For suspected Pompe: CXR, ECG, CK (elevated), echo, dried blood spot acid α-glucosidase (GAA) enzyme."
  },
  {
    "id": "sc-exam-reflexes",
    "category": "rapid_exam",
    "title": "Neonatal Primitive Reflexes — Onset, Disappearance & Red Flags",
    "specialty_id": "neonatology",
    "cross_tags": [
      "neurology",
      "neurodevelopment"
    ],
    "front": "Moro (0–4m), Palmar grasp (0–4m), ATNR (1–6m), Rooting/Suck (0–4m), Stepping (0–2m), Parachute (appears 8–9m, persists for life!).",
    "facies": "Evaluate primitive reflexes at the END of the newborn exam (disturbs the baby); explain Moro to parents beforehand.",
    "clues": "Moro: symmetrical abduction/extension then adduction/embrace — ASYMMETRIC = Erb palsy or clavicular fracture; ABSENT = severe HIE/CNS depression; PERSISTENT >6m = Cerebral Palsy! Obligatory/persistent ATNR >6m = spastic CP (prevents rolling/midline hand use).",
    "organs": "Brainstem/spinal reflex maturation reflects descending cortical inhibition; failure to integrate primitive reflexes is an early bedside hallmark of Cerebral Palsy.",
    "saWorkup": "Parachute reflex (protective arm extension when lowered head-first) appears at 8–9 months — asymmetry detects hemiplegic CP early! Document on SA RtHB developmental milestones."
  },
  {
    "id": "sc-exam-murmurs",
    "category": "rapid_exam",
    "title": "Paediatric Murmur Differentiation — Innocent (7 S's) vs Pathological (CARDIO)",
    "specialty_id": "cardiology",
    "cross_tags": [
      "neonatology",
      "social-community"
    ],
    "front": "Innocent 7 S's: Soft (≤2/6), Systolic (never diastolic!), Short, Single S2 (normal split), Symptomless, Sensitive to position (louder supine), Sweet/vibratory (Still's).",
    "facies": "Always inspect for cyanosis, clubbing, dysmorphism (Down/Turner/Noonan/Williams/DiGeorge), respiratory effort, and hepatomegaly BEFORE picking up the stethoscope.",
    "clues": "4 Classic Innocent Murmurs: (1) Still's (ages 2–7y, vibratory/musical LLSB, quieter sitting/standing); (2) Venous hum (continuous supraclavicular, OBLITERATED by lying flat or gentle jugular compression!); (3) Pulmonary flow murmur (LUSB soft ESM); (4) Peripheral pulmonary stenosis (newborns <6m, radiates to axillae/back, resolves by 6m). Pathological Red Flags: ANY diastolic murmur, pansystolic, ≥3/6 or thrill, fixed split S2 (ASD), click, weak femorals (CoA), cyanosis, FTT.",
    "organs": "VSD (harsh pansystolic LLSB), PDA (continuous machinery LUSB + bounding pulses), ASD (ESM LUSB + wide FIXED split S2), ToF (harsh ESM LUSB + single S2 + cyanosis/spells), CoA (interscapular ESM + weak/delayed femorals + R arm > leg BP).",
    "saWorkup": "SA Clinical Rule: If a murmur violates ANY of the 7 S's, check 4-limb BP + pre/post-ductal SpO2 (R hand vs foot), ECG, CXR, and refer for paediatric echocardiography."
  },
  {
    "id": "sc-exam-innocent-vs-path",
    "category": "rapid_exam",
    "title": "Innocent Normal Variants vs Pathological Signs in Paediatrics",
    "specialty_id": "social-community",
    "cross_tags": [
      "neonatology",
      "rheumatology",
      "cardiology"
    ],
    "front": "Avoid over-investigating normal paediatric physiology while never missing red flags: sinus arrhythmia, physiological bowing, benign nodes, stork bites, Mongolian spots.",
    "facies": "Normal variants: Sinus arrhythmia (HR speeds up on inspiration), split S2 on inspiration, liver edge palpable 1–2 cm below RCM in infants/toddlers, small (<1 cm) mobile cervical/inguinal nodes.",
    "clues": "Orthopaedic normal variants: symmetrical genu varum (<2y), genu valgum (3–7y), flexible flat feet (arch appears on tiptoe!), symmetrical in-toeing. Skin normal variants: erythema toxicum, milia, naevus simplex, Mongolian spots.",
    "organs": "Pathological flips: fixed S2 split, supraclavicular/epitrochlear nodes, unilateral bowing or bowing >2y, rigid flat foot, bruising in non-cruising infant, weight loss >10% in neonate, bilious vomiting (malrotation/volvulus until proven otherwise!).",
    "saWorkup": "SA CCA/OSCE Pearl: Examiners love candidates who confidently reassure normal variants (saving unnecessary tests) while immediately flagging true red flags."
  },
  {
    "id": "sc-exam-rashes",
    "category": "rapid_exam",
    "title": "Paediatric Exanthems & Rash Pattern Recognition (SA High-Yield)",
    "specialty_id": "infectious-diseases",
    "cross_tags": [
      "subspecialties",
      "allergy-immunology",
      "emergency"
    ],
    "front": "Non-blanching petechiae/purpura + fever = Meningococcaemia until proven otherwise! Compare Measles, Scarlet Fever, Kawasaki, Varicella, SJS/TEN.",
    "facies": "Measles: 3 C's (Cough, Coryza, Conjunctivitis) + Koplik spots → blotchy maculopapular rash spreading cephalocaudally (behind ears down). Kawasaki: fever ≥5d + bilateral non-purulent conjunctivitis + strawberry tongue/cracked lips + polymorphous rash + swollen hands/feet + cervical node ≥1.5 cm.",
    "clues": "Scarlet fever (GAS): rough 'sandpaper' blanching rash + Pastia lines + strawberry tongue + circumoral pallor. Varicella: crops of lesions in ALL stages (macule → papule → vesicle 'dewdrop on rose petal' → crust). Roseola (HHV-6): 3 days high fever in well infant → rash appears AS fever resolves!",
    "organs": "Meningococcaemia (rapid septic shock/DIC — give IV/IM Ceftriaxone IMMEDIATELY!), Kawasaki (coronary artery aneurysms — IVIG 2 g/kg + aspirin!), Measles (pneumonia, vitamin A deficiency blindness, SSPE).",
    "saWorkup": "SA STG: Measles is a Category 1 Notifiable Medical Condition (NMC) — isolate, notify immediately, give high-dose Vitamin A (50,000 IU <6m; 100,000 IU 6–11m; 200,000 IU ≥12m) on days 1 & 2!"
  }
];

  // Interactive UI State & Renderer embedded directly inside existing Study Library views (ZERO new tabs)
  const uiState = {
    quizMode: false,
    revealed: {},
    flipped: {},
    cardFilter: 'all'
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getAtlasForSpec(specId) {
    const primary = VISUAL_ATLAS.filter(item => item.specialty_id === specId);
    const cross = VISUAL_ATLAS.filter(item => item.specialty_id !== specId && (item.cross_tags || []).includes(specId));
    return { primary, cross, all: [...primary, ...cross] };
  }

  function getCardsForSpec(specId) {
    const primary = SUMMARY_CARDS.filter(c => c.specialty_id === specId);
    const cross = SUMMARY_CARDS.filter(c => c.specialty_id !== specId && (c.cross_tags || []).includes(specId));
    return [...primary, ...cross];
  }

  function openWorkbenchTool(view, tab) {
    if (window.HUB && typeof window.HUB.jumpFromGlobalSearch === 'function') {
      window.HUB.jumpFromGlobalSearch(view);
    } else if (window.HUB && typeof window.HUB.setView === 'function') {
      window.HUB.setView(view);
    }
    setTimeout(() => {
      if (view === 'growth-bp' && window.GROWTH_BP_MODULE && typeof window.GROWTH_BP_MODULE.setTab === 'function' && tab) {
        window.GROWTH_BP_MODULE.setTab(tab);
      } else if (view === 'bedside-scores' && window.BEDSIDE_SCORES_MODULE && typeof window.BEDSIDE_SCORES_MODULE.setTab === 'function' && tab) {
        window.BEDSIDE_SCORES_MODULE.setTab(tab);
      } else if (view === 'neonatal-workbench' && window.NEONATAL_MODULE && typeof window.NEONATAL_MODULE.setTab === 'function' && tab) {
        window.NEONATAL_MODULE.setTab(tab);
      } else if (view === 'sound-lab' && window.SOUND_LAB_MODULE && typeof window.SOUND_LAB_MODULE.setMode === 'function' && tab) {
        window.SOUND_LAB_MODULE.setMode(tab);
      }
    }, 80);
  }

  function rerenderContainer(specId) {
    const el = document.getElementById('talley-spec-hub-' + specId);
    if (el) {
      el.outerHTML = renderSpecialtyExamHub(specId);
    }
  }

  function renderSpecialtyExamHub(specId) {
    const atlas = getAtlasForSpec(specId);
    const cards = getCardsForSpec(specId);
    if (!atlas.all.length && !cards.length) return '';

    const IMAGES = window.HUB_IMAGES || {};
    const filteredCards = uiState.cardFilter === 'all' ? cards : cards.filter(c => c.category === uiState.cardFilter);

    // Quick Workbench deep-links contextual to this specialty
    const wbLinks = [];
    const seenWb = new Set();
    atlas.all.forEach(a => {
      if (a.workbenchLink) {
        const k = a.workbenchLink.view + ':' + (a.workbenchLink.tab || '');
        if (!seenWb.has(k)) { seenWb.add(k); wbLinks.push(a.workbenchLink); }
      }
    });

    const catBadge = (cat) => {
      if (cat === 'syndromes') return '<span class="px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-[10px] font-bold uppercase">Syndrome</span>';
      if (cat === 'metabolic') return '<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-bold uppercase">Metabolic</span>';
      return '<span class="px-2 py-0.5 rounded bg-teal-100 text-teal-800 text-[10px] font-bold uppercase">Rapid Exam</span>';
    };

    return `
      <div id="talley-spec-hub-${esc(specId)}" class="space-y-4">
        <!-- Contextual Workbench Deep-Link Bar -->
        ${wbLinks.length ? `
          <div class="bg-gradient-to-r from-slate-900 to-teal-950 text-white rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-wider text-teal-300">Zero-to-Hero Interactive Workbench Links</span>
              <p class="text-xs text-slate-300">Jump directly from study notes to live curves, calculators &amp; bedside exam visualisers.</p>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${wbLinks.slice(0, 5).map(l => `
                <button type="button" onclick="HUB_TALLEY_EXAM.openWorkbenchTool('${esc(l.view)}','${esc(l.tab || '')}')" class="px-3 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-extrabold transition shadow-sm">${esc(l.label)} →</button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Interactive High-Yield Summary Cards -->
        ${cards.length ? `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h4 class="font-extrabold text-sm text-slate-900">High-Yield Interactive Summary Cards (${cards.length})</h4>
                <p class="text-xs text-slate-500">Click any card to flip/reveal full head-to-toe clues, organ anomalies &amp; SA baseline workup.</p>
              </div>
              <div class="flex flex-wrap gap-1">
                ${[['all','All'],['syndromes','Syndromes'],['metabolic','Metabolic'],['rapid_exam','Rapid Exam']].map(([k,lbl]) => `
                  <button type="button" onclick="HUB_TALLEY_EXAM.setCardFilter('${esc(specId)}','${k}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${uiState.cardFilter === k ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">${lbl}</button>
                `).join('')}
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${filteredCards.map(c => {
                const isOpen = !!uiState.flipped[c.id];
                return `
                  <div id="talley-card-${esc(c.id)}" class="rounded-xl border ${isOpen ? 'border-teal-400 bg-teal-50/40' : 'border-slate-200 bg-slate-50/60 hover:border-teal-300'} p-4 transition cursor-pointer" onclick="HUB_TALLEY_EXAM.toggleCard('${esc(specId)}','${esc(c.id)}')">
                    <div class="flex items-start justify-between gap-2 mb-2">
                      <div class="font-bold text-sm text-slate-900">${esc(c.title)}</div>
                      <div class="flex items-center gap-1.5 shrink-0">${catBadge(c.category)}<span class="text-[11px] text-teal-700 font-bold">${isOpen ? '▲ Hide' : '▼ Flip'}</span></div>
                    </div>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(c.front)}</p>
                    ${isOpen ? `
                      <div class="mt-3 pt-3 border-t border-teal-200/80 space-y-2 text-xs text-slate-800">
                        <div><strong class="text-teal-900">Classic Facies / Presentation:</strong> ${esc(c.facies)}</div>
                        <div><strong class="text-teal-900">Head-to-Toe Clues:</strong> ${esc(c.clues)}</div>
                        <div><strong class="text-teal-900">Internal Organ Anomalies / Risks:</strong> ${esc(c.organs)}</div>
                        <div class="p-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-950"><strong>[SA Compliance &amp; Workup]:</strong> ${esc(c.saWorkup)}</div>
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Exhaustive Clinical Visual Atlas with Test-Yourself / Reveal Sign Toggle -->
        ${atlas.all.length ? `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h4 class="font-extrabold text-sm text-slate-900">Interactive Clinical Examination Visual Atlas (${atlas.all.length} Figures)</h4>
                <p class="text-xs text-slate-500">Talley &amp; O'Connor Clinical Examination (SA-Aligned) • Click any photo to zoom, or enable Test-Yourself Mode to practice spotting signs.</p>
              </div>
              <button type="button" onclick="HUB_TALLEY_EXAM.toggleQuizMode('${esc(specId)}')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition shadow-sm ${uiState.quizMode ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-white hover:bg-slate-800'}">
                ${uiState.quizMode ? '👁 Test-Yourself ON (Click to Show All Labels)' : '🎯 Enable Test-Yourself / Hide Signs Mode'}
              </button>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
              ${atlas.all.map(item => {
                const imgSrc = IMAGES[item.imgKey] || ('assets/img/hub/' + item.imgKey);
                const hidden = uiState.quizMode && !uiState.revealed[item.id];
                return `
                  <div id="talley-img-${esc(item.id)}" class="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50/40 flex flex-col">
                    <div class="px-3.5 py-2.5 bg-slate-900 text-white flex items-center justify-between gap-2">
                      <div class="text-xs font-bold truncate">${hidden ? ('Spotter Challenge — ' + esc(item.figure)) : esc(item.figure + ': ' + item.title)}</div>
                      <span class="text-[10px] px-2 py-0.5 rounded bg-teal-600/90 text-white shrink-0">p.${item.sourcePage}</span>
                    </div>
                    <div class="bg-white p-2 flex items-center justify-center border-b border-slate-100">
                      <img loading="lazy" src="${esc(imgSrc)}" alt="${esc(hidden ? 'Clinical spotter image' : item.title)}" class="max-h-60 w-auto object-contain rounded cursor-zoom-in" onclick="if(window.HUB&&HUB.openImageModal)HUB.openImageModal('${esc(item.imgKey)}','${esc(hidden ? 'Spotter Challenge (' + item.figure + ')' : item.figure + ': ' + item.title)}')" />
                    </div>
                    <div class="p-3.5 text-xs space-y-2 flex-1 flex flex-col justify-between">
                      ${hidden ? `
                        <div class="space-y-2.5">
                          <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 font-semibold">
                            🎯 Spotter Prompt: ${esc(item.revealPrompt)}
                          </div>
                          <button type="button" onclick="HUB_TALLEY_EXAM.revealItem('${esc(specId)}','${esc(item.id)}')" class="w-full py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-xs transition">Reveal Clinical Sign &amp; 4-Part Visual Note</button>
                        </div>
                      ` : `
                        <div class="space-y-1.5 text-slate-700 leading-relaxed">
                          <div><strong class="text-slate-900">1. What You Are Seeing:</strong> ${esc(item.seeing)}</div>
                          <div><strong class="text-slate-900">2. How to Elicit / Examine:</strong> ${esc(item.elicit)}</div>
                          <div><strong class="text-slate-900">3. Key Differentials (SA):</strong> ${esc(item.differentials)}</div>
                          <div><strong class="text-teal-900">4. Bedside / Exam Pearl:</strong> ${esc(item.pearl)}</div>
                          ${item.saNote ? `<div class="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 text-[11px]"><strong>[SA Compliance Note]</strong> ${esc(item.saNote)}</div>` : ''}
                        </div>
                        <div class="pt-2 mt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2">
                          ${item.workbenchLink ? `<button type="button" onclick="HUB_TALLEY_EXAM.openWorkbenchTool('${esc(item.workbenchLink.view)}','${esc(item.workbenchLink.tab || '')}')" class="text-[11px] font-bold text-teal-700 hover:text-teal-900 underline">${esc(item.workbenchLink.label)} →</button>` : '<span></span>'}
                          ${uiState.quizMode ? `<button type="button" onclick="HUB_TALLEY_EXAM.hideItem('${esc(specId)}','${esc(item.id)}')" class="text-[11px] font-semibold text-slate-500 hover:text-slate-800">Hide Sign</button>` : ''}
                        </div>
                      `}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  window.HUB_TALLEY_EXAM = {
    meta: {
      source: "Talley & O'Connor's Clinical Examination (Ch 37–38, Paediatric & Neonatal Examination) — SA STG/EML & RtHB Aligned",
      totalFigures: VISUAL_ATLAS.length,
      totalSummaryCards: SUMMARY_CARDS.length,
      redactedFiguresExcluded: ["Figure 37.32 (p. 61, Hypospadias — redacted/blacked out in source PDF)"]
    },
    visualAtlas: VISUAL_ATLAS,
    summaryCards: SUMMARY_CARDS,
    renderSpecialtyExamHub,
    openWorkbenchTool,
    toggleQuizMode(specId) {
      uiState.quizMode = !uiState.quizMode;
      uiState.revealed = {};
      rerenderContainer(specId);
    },
    revealItem(specId, id) {
      uiState.revealed[id] = true;
      rerenderContainer(specId);
    },
    hideItem(specId, id) {
      delete uiState.revealed[id];
      rerenderContainer(specId);
    },
    toggleCard(specId, id) {
      uiState.flipped[id] = !uiState.flipped[id];
      rerenderContainer(specId);
    },
    setCardFilter(specId, filter) {
      uiState.cardFilter = filter;
      rerenderContainer(specId);
    },
    jumpToCard(specId, cardId) {
      uiState.flipped[cardId] = true;
      uiState.cardFilter = 'all';
      if (window.HUB && typeof window.HUB.openMappedResource === 'function') {
        window.HUB.openMappedResource('library', specId, '', 0);
      }
      setTimeout(() => {
        rerenderContainer(specId);
        const el = document.getElementById('talley-card-' + cardId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 180);
    },
    jumpToImage(specId, imgId) {
      uiState.revealed[imgId] = true;
      if (window.HUB && typeof window.HUB.openMappedResource === 'function') {
        window.HUB.openMappedResource('library', specId, '', 0);
      }
      setTimeout(() => {
        rerenderContainer(specId);
        const el = document.getElementById('talley-img-' + imgId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 180);
    }
  };
})();
