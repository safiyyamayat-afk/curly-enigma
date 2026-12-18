/* Mayat Study Hub v35.0 — Phase 3 Extraction of Final 10 Reference Sources (128/128 Integrated)
 * Sources: Mogane/Leballo/Motshabi-Chakane SA Paediatric Airway (REF-201), Demopoulos SA PICU Ventilation (REF-16H00-FRI-DEMOPO),
 * Alibrahim PICU Resp Support (REF-58), Lambrechts & Fourie UCT/RCWMCH Paediatric ECG (REF-MAIN), Kashiram SA DCH CXR Tutorial (REF-RADIOLOGY),
 * Riccabona Imaging in Neonates 2023 (RICCABONA-NEO), ESR Paediatric Radiology eBook (REF-ESR-MODERN-EBOOK),
 * Miley Paediatric MSK Radiology (REF-MILEY-PED-RADIOL), Deal Pediatric ECG Guide (REF-L-G-0000597322-0), & CXR Print Stub (REF-PEDIATRIC-CHEST).
 */
window.HUB_RADIOLOGY_V35 = {
  meta: {
    version: '35.0',
    sourcesIntegrated: 10,
    totalLibraryIntegrated: '128/128',
    mcqCount: 16,
    flashcardCount: 16
  },
  pearls: [
    {
      id: 'v35-airway-sa',
      sourceId: 'REF-201',
      title: 'Paediatric Airway & Intubation — Southern Africa (Mogane, Leballo & Motshabi-Chakane)',
      citation: '[Paediatric Anaesthesia for Southern Africa | Ch. 13 | pp. 1–14]',
      points: [
        'Pre-intubation history must specifically screen birth/developmental history, syndromic craniofacial features, neuromuscular weakness, BMI, and obstructive sleep/mouth-breathing symptoms (p. 2–3).',
        'Point-of-care airway ultrasonography is a non-invasive adjunct for assessing subglottic diameter, ETT size selection, and tracheal vs oesophageal placement (p. 4).',
        'SA airway approach prioritises meticulous pre-oxygenation, age-appropriate uncuffed/cuffed ETT sizing, and early recognition of syndromic difficult airways.'
      ]
    },
    {
      id: 'v35-picu-vent-sa',
      sourceId: 'REF-16H00-FRI-DEMOPO',
      title: 'Ventilating Children — SA PICU Recap (Dr Despina Demopoulos)',
      citation: '[Demopoulos PICU Ventilation | SA Recap | pp. 1–107]',
      points: [
        'Core principle: children are neither small adults nor big neonates — respiratory disorders are the leading cause of PICU respiratory failure, with ~30% (range 20–64%) of PICU patients ventilated for a mean of 5–6 days (pp. 3–4).',
        'Match ventilation mode and I:E ratio to disease physiology (restrictive ARDS vs obstructive asthma/bronchiolitis vs normal-lung neurological failure) rather than fixed default settings (p. 2).'
      ]
    },
    {
      id: 'v35-picu-niv',
      sourceId: 'REF-58',
      title: 'PICU Mechanical Ventilation & NIV (Alibrahim, Rehder, Miller & Rotta)',
      citation: '[Alibrahim PICU Respiratory Support | pp. 1–19]',
      points: [
        'CPAP is strictly NOT true non-invasive ventilation because minute volume during CPAP is generated solely by the patient, whereas BiPAP provides active inspiratory pressure support (IPAP above EPAP) to unload fatigued respiratory muscles and augment tidal volume (pp. 3–4).',
        'Both CPAP and BiPAP maintain end-expiratory lung volume (FRC), reduce airway resistance, and recruit collapsed alveoli; select children may require light sedation for interface tolerance (pp. 3–4).'
      ]
    },
    {
      id: 'v35-uct-ecg',
      sourceId: 'REF-MAIN',
      title: 'Paediatric ECG Interpretation — Red Cross / UCT South Africa (Lambrechts & Fourie)',
      citation: '[Lambrechts & Fourie | UCT/RCWMCH SA | pp. 1–12]',
      points: [
        'Always verify patient age, paper speed (25 mm/s), calibration (10 mm/mV), and paediatric lead placement before interpretation — failure to check technical settings causes misdiagnosis (pp. 2–3).',
        'Normal physiological transition from neonatal RV dominance to adult LV dominance mandates age-specific reference ranges (p. 2).',
        'QRS axis classification: Normal −30° to +90°, Right axis +90° to +180°, Left axis −30° to −120°, North-West axis −120° to −180°, Superior axis −30° to −180° (p. 4).'
      ]
    },
    {
      id: 'v35-dch-cxr',
      sourceId: 'REF-RADIOLOGY',
      title: 'Paediatric Chest X-Rays — SA DCH Tutorial (Avani Kashiram, Sep 2025)',
      citation: '[Kashiram DCH CXR Tutorial | Sep 2025 | pp. 1–30]',
      points: [
        'Key CXR indications in acute wheeze/distress: unilateral clinical findings (exclude inhaled foreign body), unexplained severe respiratory distress (exclude pneumothorax/congenital lesion), and selective first-time wheeze without asthma history (p. 3).',
        'Routine CXR is NOT required in typical uncomplicated bronchiolitis; differentiate bronchiolitis, asthma, and bacterial pneumonia clinically first (pp. 2–4).'
      ]
    },
    {
      id: 'v35-riccabona-neo',
      sourceId: 'RICCABONA-NEO',
      title: 'Imaging in Neonates (Michael Riccabona, Springer 2023)',
      citation: '[Riccabona | Imaging in Neonates | Springer 2023 | pp. 1–480]',
      points: [
        'Neonates require dedicated radiation-minimising protocols prioritising bedside ultrasonography (cranial, lung, abdominal/NEC, renal) as first-line modality before ionising radiography or CT (pp. 1–5).',
        'Serial cranial US through the anterior and mastoid fontanelles detects GMH-IVH, periventricular leukomalacia, and posterior fossa haemorrhage without moving unstable preterm infants.'
      ]
    },
    {
      id: 'v35-esr-alara',
      sourceId: 'REF-ESR-MODERN-EBOOK',
      title: 'Paediatric Radiology & Radiation Protection (ESR Modern eBook)',
      citation: '[ESR Modern eBook | Paediatric Radiology | pp. 2–123]',
      points: [
        'ALARA (As Low As Reasonably Achievable): children have higher radiosensitivity and longer post-exposure lifespan than adults, mandating justification and non-ionising alternatives (US/MRI) whenever diagnostic equivalence exists (pp. 2–5).'
      ]
    },
    {
      id: 'v35-miley-msk',
      sourceId: 'REF-MILEY-PED-RADIOL',
      title: 'Paediatric Musculoskeletal Radiology & Marrow Conversion (Miley 2021)',
      citation: '[Miley | Pediatric Radiology Overview | 2021 | pp. 1–52]',
      points: [
        'The physis appears as a radiolucent line in skeletally immature bone and progressively thins and fuses with maturity (p. 2).',
        'MRI Bone Marrow Conversion: Infants (<1 yr) show diffuse red marrow except ossified epiphyses/apophyses; Children (1–10 yrs) show yellow marrow conversion distally below knees/elbows and in diaphyses (p. 4).',
        'MRI/CT indications include suspected bone tumour, leukaemia marrow infiltration, osteomyelitis/septic arthritis, complex physeal fractures, and spinal dysraphism (p. 3).'
      ]
    },
    {
      id: 'v35-deal-ecg',
      sourceId: 'REF-L-G-0000597322-0',
      title: 'Pediatric ECG Interpretation: Illustrative Guide (Deal & Johnsrude 2004)',
      citation: '[Deal & Johnsrude | Pediatric ECG Guide | 2004 | pp. 1–27]',
      points: [
        'Structured self-evaluation ECG method: systematically assess rate, rhythm, P-wave axis, PR/QRS/QTc intervals, chamber hypertrophy, and repolarisation against paediatric norms before pattern matching (pp. 1–6).'
      ]
    },
    {
      id: 'v35-cxr-stub',
      sourceId: 'REF-PEDIATRIC-CHEST',
      title: 'Pediatric Chest Radiographs — Common & Less Common Errors (Cataloged Reference Note)',
      citation: '[Pediatric Chest Radiographs Errors | Print Stub | p. 1]',
      points: [
        'Uploaded file is a 1-page browser print-preview stub; core paediatric CXR interpretation pitfalls (rotation, expiratory thymus pseudocardiomegaly, unilateral hyperlucency) are covered via Brody CXR & Kashiram DCH CXR Tutorial.'
      ]
    }
  ],
  mcqs: [
    {
      id: 'v35-rad-q01',
      specialty_id: 'critical-care',
      subspecialty: 'PICU Respiratory Support',
      section: 'Phase 3 — PICU Ventilation & NIV',
      source_document: 'Alibrahim PICU Respiratory Support (58.pdf)',
      source_question_number: 1,
      source_page: 3,
      stem: 'Which physiological statement accurately distinguishes CPAP from BiPAP in a child with acute respiratory distress in the PICU?',
      options: [
        { key: 'A', text: 'During CPAP, minute volume is generated solely by the patient whereas BiPAP adds inspiratory pressure support.', is_correct: true, explanation: 'Alibrahim et al. (p. 3) note CPAP is not true NIV because minute volume is generated exclusively by the patient, whereas BiPAP augments tidal volume via IPAP above EPAP.' },
        { key: 'B', text: 'CPAP delivers active inspiratory pressure cycling whereas BiPAP maintains only a single continuous airway pressure.', is_correct: false, explanation: 'This reverses CPAP and BiPAP mechanics; BiPAP cycles between EPAP and higher IPAP.' },
        { key: 'C', text: 'Neither CPAP nor BiPAP affects functional residual capacity or end-expiratory alveolar recruitment in children.', is_correct: false, explanation: 'Both CPAP and BiPAP maintain or increase end-expiratory lung volume (FRC) and recruit alveoli.' },
        { key: 'D', text: 'BiPAP requires endotracheal intubation before EPAP and IPAP pressure levels can be independently adjusted.', is_correct: false, explanation: 'BiPAP is a non-invasive ventilation modality delivered via mask or nasal interface without intubation.' }
      ],
      correct_key: 'A',
      explanation_correct: 'CPAP maintains a single continuous distending pressure so the patient generates 100% of minute ventilation; BiPAP adds active inspiratory pressure support (IPAP > EPAP) to unload fatigued respiratory muscles [Alibrahim PICU Resp Support | p. 3].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q02',
      specialty_id: 'cardiology',
      subspecialty: 'Paediatric ECG (SA UCT/RCWMCH)',
      section: 'Phase 3 — Paediatric ECG Interpretation',
      source_document: 'Lambrechts & Fourie UCT/RCWMCH Paediatric ECG (main.pdf)',
      source_question_number: 2,
      source_page: 4,
      stem: 'Using the Groote Schuur / Red Cross War Memorial Children’s Hospital paediatric ECG axis definitions, a QRS axis of −60° is classified as:',
      options: [
        { key: 'A', text: 'Normal physiological neonatal QRS axis', is_correct: false, explanation: 'Normal axis is −30° to +90°, and neonates physiologically show right axis deviation (+90° to +180°).' },
        { key: 'B', text: 'Left axis deviation (−30° to −120°)', is_correct: true, explanation: 'Lambrechts & Fourie (p. 4) define left axis deviation as −30° to −120° (classic in AVSD and tricuspid atresia).' },
        { key: 'C', text: 'Right axis deviation (+90° to +180°)', is_correct: false, explanation: 'Right axis lies in the positive +90° to +180° quadrant, not −60°.' },
        { key: 'D', text: 'North-West indeterminate axis (−120° to −180°)', is_correct: false, explanation: 'North-West axis lies strictly between −120° and −180°, not at −60°.' }
      ],
      correct_key: 'B',
      explanation_correct: 'Per Lambrechts & Fourie (UCT/RCWMCH, p. 4), normal QRS axis is −30° to +90°, right axis is +90° to +180°, left axis is −30° to −120°, and north-west axis is −120° to −180° [Lambrechts & Fourie | p. 4].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q03',
      specialty_id: 'pulmonology',
      subspecialty: 'Paediatric CXR (SA DCH)',
      section: 'Phase 3 — Chest X-Ray Indications',
      source_document: 'Kashiram SA DCH CXR Tutorial (Radiology.pdf)',
      source_question_number: 3,
      source_page: 3,
      stem: 'A 2-year-old presents with sudden-onset unilateral wheeze and reduced air entry on the right after playing unattended. What is the primary indication for an urgent chest radiograph?',
      options: [
        { key: 'A', text: 'Confirm uncomplicated viral bronchiolitis before giving nebulised adrenaline', is_correct: false, explanation: 'Routine CXR is not indicated for typical bronchiolitis, and unilateral findings point away from viral bronchiolitis.' },
        { key: 'B', text: 'Establish baseline lung volumes before starting inhaled corticosteroid therapy', is_correct: false, explanation: 'Baseline CXR is unnecessary for routine asthma initiation and misses the acute unilateral red flag.' },
        { key: 'C', text: 'Evaluate unilateral airway findings for an inhaled foreign body or air trapping', is_correct: true, explanation: 'Unilateral wheeze or asymmetric air entry is a classic indication for CXR to evaluate for foreign body aspiration (p. 3).' },
        { key: 'D', text: 'Measure cardiothoracic ratio to exclude chronic dilated cardiomyopathy first', is_correct: false, explanation: 'Sudden unilateral wheeze with focal reduced air entry indicates focal airway obstruction, not cardiomyopathy.' }
      ],
      correct_key: 'C',
      explanation_correct: 'In the SA DCH CXR Tutorial (Kashiram, p. 3), unilateral clinical findings in a wheezing child are a key indication for CXR to evaluate for an inhaled foreign body, alongside unexplained severe distress (pneumothorax) [Kashiram DCH CXR | p. 3].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q04',
      specialty_id: 'musculoskeletal',
      subspecialty: 'Paediatric MSK Radiology',
      section: 'Phase 3 — Paediatric Bone Marrow MRI',
      source_document: 'Miley Pediatric Radiology Overview (miley_ped.radiology.pdf)',
      source_question_number: 4,
      source_page: 4,
      stem: 'On paediatric musculoskeletal MRI, what is the expected physiological distribution of bone marrow in a healthy 6-month-old infant?',
      options: [
        { key: 'A', text: 'Complete fatty yellow marrow throughout the axial and appendicular skeleton', is_correct: false, explanation: 'Adult fatty marrow distribution does not occur in infancy; infants retain predominantly haematopoietic red marrow.' },
        { key: 'B', text: 'Yellow marrow throughout the femoral shafts with red marrow confined to epiphyses', is_correct: false, explanation: 'This reverses normal physiology: ossified epiphyses convert to yellow marrow first while diaphyses remain red in infancy.' },
        { key: 'C', text: 'Patchy focal red marrow restricted exclusively to the distal phalanges and tarsals', is_correct: false, explanation: 'Distal extremities convert to yellow marrow earliest during childhood, not red marrow.' },
        { key: 'D', text: 'Diffuse red marrow throughout the skeleton except in ossified epiphyses and apophyses', is_correct: true, explanation: 'Miley (p. 4) notes infants <1 year have diffuse red marrow except in ossified epiphyses and apophyses, converting distally from 1–10 years.' }
      ],
      correct_key: 'D',
      explanation_correct: 'Infants (<1 year) physiologically have diffuse haematopoietic red marrow except in ossified epiphyses and apophyses; between 1 and 10 years yellow marrow conversion progresses below knees/elbows and into diaphyses [Miley Pediatric Radiology | p. 4].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q05',
      specialty_id: 'emergency',
      subspecialty: 'SA Paediatric Airway',
      section: 'Phase 3 — Airway & Intubation',
      source_document: 'Paediatric Anaesthesia for Southern Africa Ch. 13 (201.pdf)',
      source_question_number: 5,
      source_page: 4,
      stem: 'According to the Southern African Paediatric Anaesthesia chapter on airway management, which non-invasive bedside imaging modality is increasingly used to assess subglottic diameter and airway anatomy pre-intubation?',
      options: [
        { key: 'A', text: 'Point-of-care airway ultrasonography', is_correct: true, explanation: 'Mogane et al. (p. 4) highlight ultrasonography as a non-invasive modality for paediatric airway assessment.' },
        { key: 'B', text: 'Routine lateral neck CT angiography', is_correct: false, explanation: 'CT angiography carries high ionising radiation and sedation risk and is not a routine bedside airway screen.' },
        { key: 'C', text: 'Supine fluoroscopic barium swallow', is_correct: false, explanation: 'Barium swallow evaluates oesophageal pathology rather than subglottic ETT sizing.' },
        { key: 'D', text: 'Bilateral pulmonary ventilation-perfusion scan', is_correct: false, explanation: 'V/Q scanning assesses pulmonary embolism and has no role in pre-intubation airway assessment.' }
      ],
      correct_key: 'A',
      explanation_correct: 'Point-of-care airway ultrasonography is a safe, non-invasive bedside tool for evaluating paediatric airway anatomy, subglottic diameter, and endotracheal tube placement [Paediatric Anaesthesia for Southern Africa | Ch. 13 | p. 4].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q06',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal Imaging (Riccabona)',
      section: 'Phase 3 — Neonatal Radiation Safety',
      source_document: 'Riccabona Imaging in Neonates 2023 (RICCABONA-NEO)',
      source_question_number: 6,
      source_page: 5,
      stem: 'When evaluating a 29-week preterm neonate for suspected intraventricular haemorrhage and necrotising enterocolitis, which imaging strategy aligns best with Riccabona (2023) and ESR ALARA principles?',
      options: [
        { key: 'A', text: 'Immediate head and abdominal CT scan on day 1 of life', is_correct: false, explanation: 'CT exposes radiosensitive preterm neonates to high ionising radiation and transport instability.' },
        { key: 'B', text: 'Bedside cranial and abdominal ultrasonography as first-line imaging', is_correct: true, explanation: 'Bedside ultrasound avoids ionising radiation and incubator transport while sensitively detecting IVH, PVL, and bowel wall changes in NEC.' },
        { key: 'C', text: 'Daily serial skull radiographs and barium enema studies', is_correct: false, explanation: 'Skull X-rays cannot detect IVH, and barium enema is contraindicated in suspected NEC due to perforation risk.' },
        { key: 'D', text: 'Defer all imaging until term-equivalent age at 40 weeks', is_correct: false, explanation: 'Delaying imaging misses acute Grade III/IV IVH, post-haemorrhagic hydrocephalus, and surgical NEC.' }
      ],
      correct_key: 'B',
      explanation_correct: 'Both Riccabona (2023) and the ESR Paediatric Radiology eBook prioritise bedside non-ionising ultrasonography (cranial, abdominal, lung, renal) as first-line imaging in vulnerable neonates [Riccabona 2023 | p. 5; ESR eBook | p. 2].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q07',
      specialty_id: 'critical-care',
      subspecialty: 'SA PICU Ventilation',
      section: 'Phase 3 — PICU Epidemiology',
      source_document: 'Demopoulos SA PICU Ventilation (16h00-fri-demopoulos_1.zp84956.pdf)',
      source_question_number: 7,
      source_page: 4,
      stem: 'In Dr Despina Demopoulos’s South African PICU ventilation review, approximately what proportion of PICU admissions require mechanical ventilation and for what average duration?',
      options: [
        { key: 'A', text: 'About 5% of admissions for an average of 12–18 hours', is_correct: false, explanation: 'This substantially underestimates PICU mechanical ventilation prevalence and duration.' },
        { key: 'B', text: 'About 85% of admissions for an average of 21–28 days', is_correct: false, explanation: 'Most PICU stays are shorter and only roughly a third require invasive mechanical ventilation.' },
        { key: 'C', text: 'About 30% of admissions (range 20–64%) for a mean of 5–6 days', is_correct: true, explanation: 'Demopoulos (p. 4) reports that an average PICU mechanically ventilates ~30% (20–64%) of patients for a mean of 5–6 days.' },
        { key: 'D', text: 'About 50% of admissions exclusively for post-operative cardiac recovery', is_correct: false, explanation: 'Respiratory disorders, not post-op cardiac care, are the main cause of PICU respiratory failure (p. 4).' }
      ],
      correct_key: 'C',
      explanation_correct: 'Respiratory disorders are the main cause of paediatric respiratory failure, with an average PICU mechanically ventilating ~30% (range 20–64%) of its patients for a mean of 5–6 days [Demopoulos PICU Ventilation | p. 4].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q08',
      specialty_id: 'cardiology',
      subspecialty: 'Paediatric ECG Technical Audit',
      section: 'Phase 3 — ECG Technical Checklist',
      source_document: 'Lambrechts & Fourie UCT/RCWMCH Paediatric ECG (main.pdf)',
      source_question_number: 8,
      source_page: 3,
      stem: 'Before calculating heart rate and QTc on a child’s 12-lead ECG, what is the mandatory first technical verification per the UCT/Red Cross paediatric ECG checklist?',
      options: [
        { key: 'A', text: 'Confirm echocardiographic ejection fraction before reading the tracing', is_correct: false, explanation: 'ECG technical verification is performed immediately at the bedside without waiting for echo.' },
        { key: 'B', text: 'Repeat the tracing at double paper speed (50 mm/s) for all infants', is_correct: false, explanation: 'Standard paper speed is 25 mm/s; doubling speed without noting it causes halving errors in rate calculation.' },
        { key: 'C', text: 'Exclude lead V1 and V2 because right precordial leads are unreliable under 5 years', is_correct: false, explanation: 'Right precordial leads (V1, V4R) are essential for evaluating physiological neonatal RV dominance and RVH.' },
        { key: 'D', text: 'Verify patient age, lead placement, paper speed (25 mm/s), and calibration (10 mm/mV)', is_correct: true, explanation: 'Lambrechts & Fourie (p. 3) stress verifying patient identity/age, lead placement, standardisation, and paper speed to avoid misdiagnosis.' }
      ],
      correct_key: 'D',
      explanation_correct: 'Failure to check patient age, lead placement, calibration (10 mm/mV), and paper speed (25 mm/s) leads to erroneous heart rate, voltage hypertrophy, and interval diagnoses [Lambrechts & Fourie | p. 3].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q09',
      specialty_id: 'pulmonology',
      subspecialty: 'Paediatric Radiation Protection',
      section: 'Phase 3 — ESR ALARA Principles',
      source_document: 'ESR Modern eBook Paediatric Radiology (ESR_Modern_eBook_22.pdf)',
      source_question_number: 9,
      source_page: 2,
      stem: 'Why does the European Society of Radiology (ESR) emphasise stricter ALARA justification for CT imaging in children compared with older adults?',
      options: [
        { key: 'A', text: 'Children have higher tissue radiosensitivity and a longer post-exposure lifespan for stochastic effects', is_correct: true, explanation: 'Rapidly dividing paediatric tissues are more radiosensitive and children live decades longer to manifest radiation-induced malignancy.' },
        { key: 'B', text: 'Paediatric CT scanners cannot acquire diagnostic images at reduced tube current settings', is_correct: false, explanation: 'Modern paediatric CT protocols actively reduce kVp/mAs to weight-based low-dose tiers.' },
        { key: 'C', text: 'Ultrasound and MRI are contraindicated in children under 5 years due to thermal injury', is_correct: false, explanation: 'Ultrasound and MRI are the preferred non-ionising alternatives in children.' },
        { key: 'D', text: 'Ionising radiation causes deterministic skin burns after a single plain chest radiograph', is_correct: false, explanation: 'A single CXR delivers a very low dose far below deterministic skin injury thresholds; the concern is cumulative stochastic risk.' }
      ],
      correct_key: 'A',
      explanation_correct: 'Children have higher radiosensitivity in rapidly dividing tissues and a longer remaining lifespan, making justification and substitution with ultrasound/MRI essential under ALARA [ESR Modern eBook | p. 2].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q10',
      specialty_id: 'musculoskeletal',
      subspecialty: 'Paediatric Skeletal Development',
      section: 'Phase 3 — Physis & Growth Plate',
      source_document: 'Miley Pediatric Radiology Overview (miley_ped.radiology.pdf)',
      source_question_number: 10,
      source_page: 2,
      stem: 'On a plain radiograph of a skeletally immature child’s extremity, how does a normal growth plate (physis) appear and how does it evolve with maturity?',
      options: [
        { key: 'A', text: 'As a dense sclerotic band that widens progressively until early adulthood', is_correct: false, explanation: 'The normal physis is radiolucent (cartilaginous) and narrows—not widens—with skeletal maturity.' },
        { key: 'B', text: 'As a radiolucent line between metaphysis and epiphysis that thins and disappears on fusion', is_correct: true, explanation: 'Miley (p. 2) describes the physis as a radiolucent line that progressively thins and disappears as the metaphysis and epiphysis fuse.' },
        { key: 'C', text: 'As a calcified periosteal rim visible only after a Salter-Harris injury occurs', is_correct: false, explanation: 'Periosteal reaction is pathological (trauma, infection, tumour), whereas the physis is normal anatomy.' },
        { key: 'D', text: 'As a lucent cortical defect restricted exclusively to the mid-diaphysis of long bones', is_correct: false, explanation: 'The physis sits between the metaphysis and epiphysis, not the mid-diaphysis.' }
      ],
      correct_key: 'B',
      explanation_correct: 'In skeletally immature bone, the cartilaginous physis appears as a radiolucent line between metaphysis and epiphysis, thinning and disappearing as endochondral ossification completes fusion [Miley Pediatric Radiology | p. 2].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q11',
      specialty_id: 'pulmonology',
      subspecialty: 'Bronchiolitis CXR Stewardship',
      section: 'Phase 3 — SA DCH CXR Tutorial',
      source_document: 'Kashiram SA DCH CXR Tutorial (Radiology.pdf)',
      source_question_number: 11,
      source_page: 2,
      stem: 'A 5-month-old infant presents with profuse coryza, tachypnoea, diffuse bilateral wheezes, and fine crackles with normal tone and colour. Which imaging action is most appropriate?',
      options: [
        { key: 'A', text: 'Order routine AP and lateral chest radiographs immediately on arrival', is_correct: false, explanation: 'Classic uncomplicated bronchiolitis is a clinical diagnosis; routine CXR increases unnecessary antibiotic prescribing.' },
        { key: 'B', text: 'Perform urgent high-resolution chest CT to exclude interstitial lung disease', is_correct: false, explanation: 'HRCT is inappropriate for acute viral bronchiolitis.' },
        { key: 'C', text: 'Manage clinically as bronchiolitis without routine CXR unless red flags or asymmetry emerge', is_correct: true, explanation: 'Typical bilateral bronchiolitis does not require routine CXR; reserve CXR for unilateral findings, unexplained severe distress, or atypical course (pp. 2–3).' },
        { key: 'D', text: 'Order a barium swallow to exclude vascular ring before giving oxygen', is_correct: false, explanation: 'Acute coryza with diffuse wheezes and crackles is viral bronchiolitis, not a vascular ring.' }
      ],
      correct_key: 'C',
      explanation_correct: 'Uncomplicated viral bronchiolitis (coryza, bilateral wheezes/crackles in an infant) is diagnosed clinically; reserve CXR for unilateral findings, unexplained severe distress, or diagnostic uncertainty [Kashiram DCH CXR | pp. 2–3].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q12',
      specialty_id: 'emergency',
      subspecialty: 'Pre-Intubation Airway History',
      section: 'Phase 3 — SA Paediatric Airway',
      source_document: 'Paediatric Anaesthesia for Southern Africa Ch. 13 (201.pdf)',
      source_question_number: 12,
      source_page: 2,
      stem: 'During pre-intubation airway assessment of a child in a Southern African hospital, which history element specifically flags a high risk of difficult laryngoscopy or post-extubation obstruction?',
      options: [
        { key: 'A', text: 'History of uncomplicated seasonal allergic rhinitis alone', is_correct: false, explanation: 'Mild allergic rhinitis does not predict difficult laryngoscopy or anatomical airway obstruction.' },
        { key: 'B', text: 'Prior completed childhood EPI-SA immunisation schedule', is_correct: false, explanation: 'Up-to-date immunisations are protective (e.g. against Hib epiglottitis) rather than a difficult airway risk.' },
        { key: 'C', text: 'Mild uncomplicated gastroenteritis resolved 3 months earlier', is_correct: false, explanation: 'Resolved gastroenteritis has no bearing on upper airway anatomy.' },
        { key: 'D', text: 'Craniofacial syndrome, neuromuscular weakness, prior neonatal intubation, or OSA/mouth-breathing', is_correct: true, explanation: 'Mogane et al. (pp. 2–3) highlight birth/intubation history, syndromic variations, neuromuscular weakness, BMI, and mouth-breathing/OSA.' }
      ],
      correct_key: 'D',
      explanation_correct: 'A targeted airway history must screen birth/intubation history (subglottic stenosis), syndromic craniofacial anatomy, neuromuscular weakness, BMI, and mouth-breathing/OSA [Paediatric Anaesthesia for Southern Africa | Ch. 13 | pp. 2–3].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q13',
      specialty_id: 'cardiology',
      subspecialty: 'Paediatric ECG Systematic Method',
      section: 'Phase 3 — Deal & Johnsrude ECG Guide',
      source_document: 'Deal & Johnsrude Pediatric ECG Guide (L-G-0000597322-0)',
      source_question_number: 13,
      source_page: 3,
      stem: 'A registrar interprets a 2-week-old neonate’s ECG showing upright T waves in V1 and a dominant R wave in V1 as "pathological right ventricular hypertrophy". What is the key error?',
      options: [
        { key: 'A', text: 'Upright T waves in V1 after day 7 of life ARE abnormal, whereas a dominant R wave in V1 is normal in a neonate', is_correct: true, explanation: 'Dominant R in V1 is physiological in neonates, but T waves in V1 must invert by day 7; persistent upright T in V1 at 2 weeks actually IS a key RVH sign!' },
        { key: 'B', text: 'Both upright T waves and dominant R waves in V1 remain normal until 12 years of age', is_correct: false, explanation: 'T waves in V1 invert after the first week of life and stay inverted until adolescence.' },
        { key: 'C', text: 'Neonates physiologically have deep S waves in V1 and tall R waves in V6 from birth', is_correct: false, explanation: 'That is the mature adult LV-dominant pattern, not the neonatal RV-dominant pattern.' },
        { key: 'D', text: 'Lead V1 cannot be interpreted in neonates under 1 month of age', is_correct: false, explanation: 'Lead V1 is one of the most informative leads for neonatal RV dominance and pathological RVH.' }
      ],
      correct_key: 'A',
      explanation_correct: 'In neonates, a dominant R wave in V1 reflects physiological in-utero RV dominance, but T waves in V1 should invert by day 7 of life—persistent upright T waves in V1 at 2 weeks are a classic red flag for pathological RVH [Lambrechts & Fourie | p. 2; Deal ECG Guide | p. 3].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q14',
      specialty_id: 'musculoskeletal',
      subspecialty: 'Paediatric MRI/CT Indications',
      section: 'Phase 3 — Miley MSK Guidelines',
      source_document: 'Miley Pediatric Radiology Overview (miley_ped.radiology.pdf)',
      source_question_number: 14,
      source_page: 3,
      stem: 'Which paediatric clinical scenario is a clear indication for MRI rather than repeat plain radiography per paediatric musculoskeletal imaging guidelines?',
      options: [
        { key: 'A', text: 'Uncomplicated greenstick fracture of the mid-radius in a 6-year-old', is_correct: false, explanation: 'Simple diaphyseal greenstick fractures are managed with plain radiographs alone.' },
        { key: 'B', text: 'Suspected osteomyelitis, bone marrow infiltration in leukaemia, or spinal dysraphism', is_correct: true, explanation: 'Miley (p. 3) lists bone tumour/leukaemia marrow evaluation, infection, complex fractures, and spinal anomalies as key MRI indications.' },
        { key: 'C', text: 'Isolated Osgood-Schlatter tenderness over the tibial tubercle in an active 13-year-old', is_correct: false, explanation: 'Osgood-Schlatter disease is a clinical diagnosis that rarely requires MRI.' },
        { key: 'D', text: 'Routine follow-up of a healed clavicular birth fracture at 6 weeks of age', is_correct: false, explanation: 'Healed neonatal clavicular fractures remodel completely without advanced imaging.' }
      ],
      correct_key: 'B',
      explanation_correct: 'MRI is indicated in paediatric MSK medicine for suspected osteomyelitis/septic arthritis, bone tumour or leukaemia marrow infiltration, internal joint derangement, and spinal anomalies [Miley Pediatric Radiology | p. 3].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q15',
      specialty_id: 'critical-care',
      subspecialty: 'PICU BiPAP Settings',
      section: 'Phase 3 — Alibrahim NIV',
      source_document: 'Alibrahim PICU Respiratory Support (58.pdf)',
      source_question_number: 15,
      source_page: 4,
      stem: 'When initiating BiPAP in a child with severe acute respiratory distress, what is the primary physiological role of the pressure difference (IPAP minus EPAP)?',
      options: [
        { key: 'A', text: 'It eliminates the need for any supplemental oxygen regardless of hypoxaemia', is_correct: false, explanation: 'FiO2 and EPAP govern oxygenation; pressure support alone does not replace O2 therapy.' },
        { key: 'B', text: 'It prevents gastric insufflation at all inspiratory pressures above 25 cmH2O', is_correct: false, explanation: 'High IPAP (>20 cmH2O) actually increases the risk of gastric insufflation and aspiration.' },
        { key: 'C', text: 'It provides inspiratory pressure support to augment tidal volume and reduce work of breathing', is_correct: true, explanation: 'In BiPAP, IPAP − EPAP is the driving pressure support that boosts tidal volume, clears CO2, and unloads fatigued respiratory muscles (pp. 3–4).' },
        { key: 'D', text: 'It abolishes endogenous hypoxic pulmonary vasoconstriction in pulmonary hypertension', is_correct: false, explanation: 'BiPAP pressure support targets ventilation/work of breathing, not direct pulmonary vasodilation.' }
      ],
      correct_key: 'C',
      explanation_correct: 'During BiPAP, EPAP maintains end-expiratory alveolar recruitment (oxygenation/FRC) while the delta pressure (IPAP − EPAP) delivers inspiratory support to augment tidal volume and clear CO2 [Alibrahim PICU Resp Support | pp. 3–4].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    },
    {
      id: 'v35-rad-q16',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal Lung & Cranial US',
      section: 'Phase 3 — Riccabona Neonatal Imaging',
      source_document: 'Riccabona Imaging in Neonates 2023 (RICCABONA-NEO)',
      source_question_number: 16,
      source_page: 4,
      stem: 'Which statement best reflects the modern role of bedside ultrasonography in a South African tertiary NICU?',
      options: [
        { key: 'A', text: 'Ultrasound is restricted solely to antenatal obstetrics and has no postnatal NICU utility', is_correct: false, explanation: 'Postnatal bedside US is the cornerstone of modern neonatal neuroimaging, lung, and abdominal assessment.' },
        { key: 'B', text: 'Ultrasound replaces blood cultures when diagnosing late-onset neonatal sepsis', is_correct: false, explanation: 'Microbiological cultures remain mandatory for sepsis; imaging is strictly adjunctive.' },
        { key: 'C', text: 'Ultrasound requires general anaesthesia in preterm neonates to obtain diagnostic cranial views', is_correct: false, explanation: 'Bedside cranial US is painless and performed directly inside the incubator without sedation.' },
        { key: 'D', text: 'Bedside US safely evaluates brain, lungs, bowel (NEC), and line tips without radiation or transport', is_correct: true, explanation: 'Riccabona (2023) highlights bedside US across neonatal brain, chest/lung, bowel, renal, and vascular line assessment with zero ionising radiation.' }
      ],
      correct_key: 'D',
      explanation_correct: 'Bedside ultrasonography in NICU safely evaluates cranial pathology (IVH/PVL), lung aeration, NEC bowel perfusion/pneumatosis, renal tract, and central line tips without radiation or risky transport [Riccabona 2023 | pp. 4–5].',
      images: [],
      review_flags: [],
      origin: 'v35-phase3'
    }
  ],
  flashcards: [
    { id: 'v35-fc-01', topic: 'PICU NIV', front: 'Why is CPAP NOT strictly "true NIV" compared to BiPAP?', back: 'In CPAP, minute volume is generated 100% by the patient; BiPAP adds active inspiratory pressure support (IPAP − EPAP) to augment tidal volume & unload muscles. [Alibrahim PICU Resp Support | p. 3]' },
    { id: 'v35-fc-02', topic: 'SA Paediatric ECG', front: 'UCT / Red Cross QRS Axis Zones (Normal, RAD, LAD, NW)?', back: 'Normal: −30° to +90° | RAD: +90° to +180° | LAD: −30° to −120° | North-West: −120° to −180°. [Lambrechts & Fourie UCT/RCWMCH | p. 4]' },
    { id: 'v35-fc-03', topic: 'SA Paediatric ECG', front: '4 mandatory technical checks before reading any child’s ECG?', back: '1) Patient ID & exact age, 2) Correct paediatric lead placement, 3) Calibration (10 mm/mV), 4) Paper speed (25 mm/s). [Lambrechts & Fourie | p. 3]' },
    { id: 'v35-fc-04', topic: 'SA DCH CXR', front: 'Top 2 acute wheeze indications where a paediatric CXR IS indicated?', back: '1) Unilateral clinical findings (rule out inhaled foreign body / air trapping), 2) Unexplained severe respiratory distress (rule out pneumothorax). Routine CXR is NOT needed in classic bronchiolitis. [Kashiram DCH CXR | p. 3]' },
    { id: 'v35-fc-05', topic: 'SA Paediatric Airway', front: 'Non-invasive bedside imaging adjunct for paediatric subglottic diameter & ETT check?', back: 'Point-of-care airway ultrasonography. [Paediatric Anaesthesia for Southern Africa | Ch. 13 | p. 4]' },
    { id: 'v35-fc-06', topic: 'SA PICU Ventilation', front: 'Average % of PICU patients mechanically ventilated & mean duration?', back: '~30% (range 20–64%) of PICU admissions for a mean of 5–6 days; respiratory disorders are the #1 cause. [Demopoulos SA PICU | p. 4]' },
    { id: 'v35-fc-07', topic: 'Paediatric MSK MRI', front: 'Normal MRI bone marrow pattern in Infants (<1 yr) vs Children (1–10 yrs)?', back: 'Infants (<1 yr): diffuse red marrow except ossified epiphyses/apophyses. Children (1–10 yrs): yellow marrow conversion below knees/elbows & in diaphyses. [Miley Pediatric Radiology | p. 4]' },
    { id: 'v35-fc-08', topic: 'Paediatric Radiology', front: 'Why are ALARA & US/MRI substitution stricter in children than adults?', back: 'Higher radiosensitivity of rapidly dividing tissues + longer remaining lifespan for stochastic malignancy risk. [ESR Modern eBook | p. 2]' },
    { id: 'v35-fc-09', topic: 'Neonatal Imaging', front: 'First-line imaging modality for IVH, PVL, and suspected NEC in unstable preterm neonates?', back: 'Bedside ultrasonography (zero ionising radiation, no incubator transport). [Riccabona Imaging in Neonates 2023 | pp. 4–5]' },
    { id: 'v35-fc-10', topic: 'Neonatal ECG', front: 'When should T waves in lead V1 invert after birth, and what does persistent upright T in V1 mean?', back: 'T waves in V1 must invert by Day 7 of life; persistent upright T in V1 beyond 1 week (until adolescence) is a classic red flag for pathological RVH. [Lambrechts & Fourie | p. 2; Deal ECG Guide | p. 3]' },
    { id: 'v35-fc-11', topic: 'Paediatric MSK', front: 'How does the normal physis appear on plain X-ray?', back: 'Radiolucent line between metaphysis and epiphysis that thins and disappears as skeletal fusion completes. [Miley Pediatric Radiology | p. 2]' },
    { id: 'v35-fc-12', topic: 'SA Paediatric Airway', front: 'Key pre-intubation history red flags for difficult paediatric airway?', back: 'Birth/prior neonatal intubation (subglottic stenosis), craniofacial syndromes, neuromuscular weakness, high BMI, and OSA/mouth-breathing. [Paediatric Anaesthesia for Southern Africa | Ch. 13 | pp. 2–3]' },
    { id: 'v35-fc-13', topic: 'PICU NIV', front: 'Roles of EPAP vs (IPAP − EPAP) on paediatric BiPAP?', back: 'EPAP maintains FRC/alveolar recruitment (oxygenation); (IPAP − EPAP) delivers inspiratory pressure support to boost tidal volume & clear CO2. [Alibrahim PICU Resp Support | pp. 3–4]' },
    { id: 'v35-fc-14', topic: 'Paediatric MSK MRI', front: '4 high-yield paediatric MSK indications for MRI over plain X-ray?', back: '1) Bone tumour / leukaemia marrow infiltration, 2) Osteomyelitis / septic arthritis, 3) Complex physeal fractures / internal joint derangement, 4) Spinal dysraphism. [Miley Pediatric Radiology | p. 3]' },
    { id: 'v35-fc-15', topic: 'SA PICU Ventilation', front: 'Demopoulos foundational rule of paediatric mechanical ventilation?', back: 'Children are neither small adults nor big neonates — tailor mode, tidal volume, and I:E ratio to underlying lung mechanics (ARDS vs asthma vs normal lung). [Demopoulos SA PICU | pp. 2–3]' },
    { id: 'v35-fc-16', topic: 'Paediatric ECG', front: 'Systematic 6-step order for reading a paediatric ECG (Deal & Johnsrude)?', back: '1) Rate & rhythm, 2) P-wave axis, 3) PR / QRS / QTc intervals, 4) QRS axis (age-normed), 5) Chamber hypertrophy (RVH/LVH), 6) ST-T repolarisation. [Deal & Johnsrude | p. 3]' }
  ]
};
