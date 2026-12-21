/* ==========================================================================
   Mayat Study Hub v26.6 — SA Neonatal Resuscitation (RCSA/SAPA Manual)
   & South African Thompson HIE Score Dataset (MCQs, Flashcards & Protocols)
   Sources:
     - Neonatal Resuscitation Manual (6th Ed), SAPA / Resuscitation Council of
       Southern Africa (RCSA) / USANA / PPASA (Ballot, Velaphi, Saloojee et al.)
     - South African Thompson Score for Hypoxic-Ischaemic Encephalopathy (Max 22)
   Zero Raw LaTeX • Clean Unicode
   ========================================================================== */
(function () {
  'use strict';

  const THOMPSON_SIGNS = [
    { key: 'tone',          label: 'Tone',          opts: ['Normal', 'Hypertonia', 'Hypotonia', 'Flaccid'] },
    { key: 'consciousness', label: 'Consciousness', opts: ['Normal', 'Hyperalert, stare', 'Lethargic', 'Comatosed'] },
    { key: 'fits',          label: 'Fits',          opts: ['Normal', 'Infrequent (< 3/day)', 'Frequent (> 2/day)'] },
    { key: 'posture',       label: 'Posture',       opts: ['Normal', 'Fisting / cycling', 'Strong, distal flexion', 'Decerebrate'] },
    { key: 'moro',          label: 'Moro',          opts: ['Normal', 'Partial', 'Absent'] },
    { key: 'grasp',         label: 'Grasp',         opts: ['Normal', 'Poor', 'Absent'] },
    { key: 'suck',          label: 'Suck',          opts: ['Normal', 'Poor', 'Absent ± bites'] },
    { key: 'respiration',   label: 'Respiration',   opts: ['Normal', 'Hyperventilation', 'Brief apnoea', 'Apnoea'] },
    { key: 'fontanelle',    label: 'Fontanelle',    opts: ['Normal', 'Full, not tense', 'Tense'] }
  ];

  const PREDUCTAL_SPO2_TARGETS = [
    { time: '1 min',   target: '> 60%' },
    { time: '2 min',   target: '> 65%' },
    { time: '3 min',   target: '> 70%' },
    { time: '4 min',   target: '> 75%' },
    { time: '5 min',   target: '> 80%' },
    { time: '> 10 min', target: '90–95%' }
  ];

  const ETT_TABLE = [
    { wt: '< 1000 g',    size: '2.5 mm',       depth: '6.5–7 cm' },
    { wt: '1000–2000 g', size: '3.0 mm',       depth: '7–8 cm' },
    { wt: '2000–3000 g', size: '3.5 mm',       depth: '8–9 cm' },
    { wt: '3000–4500 g', size: '3.5–4.0 mm',   depth: '9–10.5 cm' }
  ];

  const DELIVERY_ROOM_VENTILATION = {
    title: 'Delivery-Room Neonatal Ventilation (SA RCSA / SAPA Manual)',
    badge: 'SA NEONATAL RESUS',
    source: 'SA Neonatal Resuscitation Manual (SAPA / RCSA / USANA / PPASA)',
    cards: [
      {
        title: 'T-Piece Resuscitator (Neopuff) vs Self-Inflating Bag',
        tone: 'teal',
        bullets: [
          'T-Piece (Neopuff) preferred: delivers pre-set PIP 20–25 cmH₂O and PEEP 5 cmH₂O (square pressure wave, consistent PEEP for preterm lungs).',
          'Self-inflating bag (Laerdal): has a 40 cmH₂O pop-off valve, delivers a peaked pressure wave, and cannot deliver PEEP without a PEEP valve. Bag alone ≈ 21% O₂; bag + O₂ (no reservoir) ≈ 40%; bag + O₂ + reservoir ≈ 100%.',
          'Start PPV in Room Air (21%) for term infants; 30–40% O₂ for preterm infants, guided by right-hand/ear pre-ductal SpO₂.',
          'Rate: 30–40 breaths/min ("bag, 2, 3"), aiming for gentle chest rise. Initial sustained inflation is NOT recommended.'
        ]
      },
      {
        title: '4 Common Bag-Mask Mistakes (4 Fs) & Troubleshooting',
        tone: 'amber',
        bullets: [
          'Too Flexed: pushing down on mask flexes neck & closes airway — use neutral position (folded towel under shoulders) + EC clamp (thumb/index on mask, middle finger under chin, never press trachea).',
          'Too Forceful: squeezing bag completely empty risks pneumothorax.',
          'Too Fast: prevents full expiration → over-distension / air trapping.',
          'Too Flimsy: poor seal / wrong mask size (Size 1 term, Size 0 preterm) → air leak.',
          'Prolonged bagging (> 10 min): pass an NGT to decompress gastric air splinting the diaphragm.'
        ]
      },
      {
        title: 'Airway Suctioning (Rule of 5) & Meconium',
        tone: 'slate',
        bullets: [
          'Rule of 5: Mouth FIRST, then nose (prevents aspiration); 8F or 10F catheter to max depth 5 cm for max 5 seconds; suction pressure ≤ 100 mmHg (13.3 kPa).',
          'Vigorous baby with meconium-stained liquor: do NOT intubate or suction trachea. Routine intrapartum oral/nasal suctioning at delivery of head is NOT recommended.',
          'Non-vigorous meconium baby needing PPV: only attempt direct laryngoscopy/tracheal suction if experienced intubator is present; stop immediately if HR drops and start PPV.'
        ]
      },
      {
        title: 'Intubation, Chest Compressions (Rule of 3) & DOPES',
        tone: 'rose',
        bullets: [
          'Straight blades: Size 0 (preterm), Size 1 (term). Lip depth = Weight (kg) + 6 cm. Max 20 seconds per attempt.',
          'Rule of Three Chest Compressions (start if HR < 60 after 30 s effective PPV + O₂): lower third of sternum below inter-nipple line, 1/3 AP depth, 3 compressions : 1 breath per 2 s cycle (= 90 compressions + 30 breaths/min). Hand-encircling two-thumb technique preferred; stop when HR > 60 bpm.',
          'DOPES (if intubated neonate deteriorates): Displaced tube, Obstructed tube, Pneumothorax (needs ICD), Equipment failure (O₂ > 5 L/min), Stomach distension (pass NGT).'
        ]
      }
    ]
  };

  const MCQS = [
    {
      id: 'neonatology-rcsa-q01',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal Resuscitation',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA) & Thompson HIE',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA / RCSA)',
      source_question_number: 1,
      source_page: 5,
      stem: 'A term newborn is delivered apnoeic and limp with a heart rate of 108/min. A junior colleague suggests waiting with gentle tactile stimulation because the heart rate is above 100/min and the baby may only be in primary apnoea. According to the SA Neonatal Resuscitation Manual (RCSA/SAPA), what is the correct principle?',
      options: [
        { key: 'A', text: 'Wait 60 seconds and repeat vigorous foot slapping because HR > 100/min confirms primary apnoea.', is_correct: false, explanation: 'Both primary and secondary apnoea can present with apnoea and HR > 100/min initially; excess tactile stimulation is harmful and delays resuscitation.' },
        { key: 'B', text: 'Assume all apnoeic newborns are in secondary apnoea and start positive-pressure ventilation immediately if gentle drying/stimulation fails.', is_correct: true, explanation: 'Clinically it is impossible to reliably distinguish primary from secondary apnoea at birth. A baby in secondary apnoea will not breathe spontaneously and will die without PPV — always assume secondary apnoea and start resuscitation immediately.' },
        { key: 'C', text: 'Wait for the 1-minute Apgar score before deciding whether to start bag-and-mask ventilation.', is_correct: false, explanation: 'The Apgar score is NEVER used to decide whether to initiate resuscitation; rapid assessment of breathing and HR drives action within the Golden Minute.' },
        { key: 'D', text: 'Administer intramuscular naloxone immediately before starting bag-and-mask ventilation.', is_correct: false, explanation: 'Naloxone is never part of initial resuscitation; ventilation and HR must be established first.' }
      ],
      correct_key: 'B',
      explanation_correct: 'Per the SA Neonatal Resuscitation Manual (Sec 1.2.3 & 1.4.5), primary and secondary apnoea cannot be reliably separated clinically at delivery. Assume all apnoeic infants are in secondary apnoea and initiate PPV immediately if they do not breathe after brief gentle drying/stimulation. Never wait for the 1-minute Apgar score.',
      images: [],
      review_flags: [],
      origin: 'source_derived'
    },
    {
      id: 'neonatology-rcsa-q02',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal Resuscitation',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA) & Thompson HIE',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA / RCSA)',
      source_question_number: 2,
      source_page: 12,
      stem: 'A 29-week preterm infant weighing 1 180 g is delivered in a labour ward kept at 24°C. Which thermoregulation and cord-management strategy aligns with the SA Neonatal Resuscitation Manual?',
      options: [
        { key: 'A', text: 'Dry thoroughly first, milk the umbilical cord 3 times, and wrap in a dry cotton towel.', is_correct: false, explanation: 'Cord milking is NOT recommended, and VLBW (< 1500 g / < 30 wks) infants should be placed straight into food-grade plastic wrap/bag without drying the torso.' },
        { key: 'B', text: 'Cover immediately in food-grade plastic wrap/bag (leaving face clear) under a radiant warmer aiming for 36.5–37.5°C; delay cord clamping 30–60 s only if not needing immediate resuscitation (do not milk cord).', is_correct: true, explanation: 'VLBW (< 1500 g / < 30 wks) infants are placed directly into food-grade plastic wrap/bag (face clear) to prevent evaporative heat loss, targeting normothermia 36.5–37.5°C. Delayed cord clamping (30–60 s, never milking) applies to babies not needing immediate resuscitation.' },
        { key: 'C', text: 'Target mild hypothermia of 35.0–35.5°C to protect the preterm brain from hypoxic injury.', is_correct: false, explanation: 'Normothermia (36.5–37.5°C) is mandatory in non-asphyxiated and preterm neonates; hypothermia worsens mortality and acidosis.' },
        { key: 'D', text: 'Use alcohol-based skin disinfectant on the umbilical stump and keep delivery room at 20°C.', is_correct: false, explanation: 'Delivery room temperature should be 23–25°C, and alcohol disinfectants can cause severe chemical burns in preterm skin.' }
      ],
      correct_key: 'B',
      explanation_correct: 'SA Neonatal Resuscitation Manual (Sec 1.4.1–1.4.2 & RCSA Algorithm): maintain normothermia 36.5–37.5°C in a 23–25°C draught-free room; place VLBW (< 1500 g / < 30 wks) infants straight into food-grade plastic wrap/bag with face uncovered; delay cord clamping 30–60 s in vigorous term/preterm infants and do NOT milk the cord.',
      images: [],
      review_flags: [],
      origin: 'source_derived'
    },
    {
      id: 'neonatology-rcsa-q03',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal Resuscitation',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA) & Thompson HIE',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA / RCSA)',
      source_question_number: 3,
      source_page: 13,
      stem: 'A newborn has copious oral and nasal secretions impeding airway patency. Which suctioning technique follows the SA Neonatal Resuscitation Manual "Rule of 5"?',
      options: [
        { key: 'A', text: 'Suction the nose first, then the mouth, to 10 cm depth for 10 seconds at 150 mmHg.', is_correct: false, explanation: 'Suctioning the nose first can trigger a gasp and aspiration of oral secretions; deep/prolonged high-pressure suction causes vagal bradycardia and laryngospasm.' },
        { key: 'B', text: 'Suction the mouth first, then the nose, using an 8F/10F catheter to max 5 cm depth for max 5 seconds at ≤ 100 mmHg (13.3 kPa).', is_correct: true, explanation: 'Rule of 5: mouth THEN nose, 8F/10F catheter, max depth 5 cm, max duration 5 seconds, max negative pressure 100 mmHg (13.3 kPa).' },
        { key: 'C', text: 'Hold the baby upside down by the ankles while suctioning the pharynx deeply.', is_correct: false, explanation: 'Never hold a newborn upside down to clear secretions.' },
        { key: 'D', text: 'Dry and stimulate the baby vigorously before clearing copious secretions from an apnoeic airway.', is_correct: false, explanation: 'In a non-breathing baby with obstructing secretions, clear the airway BEFORE drying so stimulation does not cause gasping and aspiration.' }
      ],
      correct_key: 'B',
      explanation_correct: 'SA Neonatal Resuscitation Manual (Sec 1.4.3): Rule of 5 — suction mouth THEN nose with an 8F or 10F catheter to max 5 cm depth for max 5 seconds at ≤ 100 mmHg (13.3 kPa). Deep vigorous suctioning triggers vagal bradycardia, laryngospasm, and delayed breathing.',
      images: [],
      review_flags: [],
      origin: 'source_derived'
    },
    {
      id: 'neonatology-rcsa-q04',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal Resuscitation',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA) & Thompson HIE',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA / RCSA)',
      source_question_number: 4,
      source_page: 14,
      stem: 'You attach a pulse oximeter to the right hand (pre-ductal) of a term infant who is breathing spontaneously after brief PPV. At 5 minutes of life, which pre-ductal SpO₂ target is expected on the SA RCSA Newborn Resuscitation Algorithm?',
      options: [
        { key: 'A', text: '> 60%', is_correct: false, explanation: '> 60% is the 1-minute pre-ductal target.' },
        { key: 'B', text: '> 70%', is_correct: false, explanation: '> 70% is the 3-minute pre-ductal target.' },
        { key: 'C', text: '> 80%', is_correct: true, explanation: 'SA RCSA pre-ductal SpO₂ targets (right hand or ear): 1 min > 60%, 2 min > 65%, 3 min > 70%, 4 min > 75%, 5 min > 80%, > 10 min 90–95%.' },
        { key: 'D', text: '98–100%', is_correct: false, explanation: 'Hyperoxia is harmful; even after 10 minutes, target SpO₂ is 90–95%.' }
      ],
      correct_key: 'C',
      explanation_correct: 'SA RCSA Newborn Resuscitation Algorithm (p. 14): Normal pre-ductal SpO₂ (right hand or ear) climbs gradually: 1 min > 60%, 2 min > 65%, 3 min > 70%, 4 min > 75%, 5 min > 80%, and > 10 min 90–95%.',
      images: [],
      review_flags: [],
      origin: 'source_derived'
    },
    {
      id: 'neonatology-rcsa-q05',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal Resuscitation',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA) & Thompson HIE',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA / RCSA)',
      source_question_number: 5,
      source_page: 18,
      stem: 'A 32-week preterm neonate requires positive-pressure ventilation at birth using a T-piece resuscitator (Neopuff). What are the recommended initial T-piece settings and ventilation rate in the SA Neonatal Resuscitation Manual?',
      options: [
        { key: 'A', text: 'PIP 20–25 cmH₂O, PEEP 5 cmH₂O, rate 30–40 breaths/min, starting at 30–40% O₂.', is_correct: true, explanation: 'Neopuff initial settings: PIP 20–25 cmH₂O (adjusted for gentle chest rise), PEEP 5 cmH₂O, rate 30–40/min ("bag, 2, 3"), starting at 30–40% O₂ in preterm infants (21% in term).' },
        { key: 'B', text: 'PIP 35–40 cmH₂O, PEEP 0 cmH₂O, rate 60 breaths/min with a 15-second initial sustained inflation.', is_correct: false, explanation: 'High PIP and zero PEEP injure preterm lungs, rate 60/min causes air trapping, and initial sustained inflation is NOT recommended.' },
        { key: 'C', text: 'PIP 12 cmH₂O, PEEP 8 cmH₂O, rate 20 breaths/min in 100% O₂.', is_correct: false, explanation: 'PEEP 8 cmH₂O triples neonatal pneumothorax risk and 100% O₂ causes hyperoxic lung/retinal injury.' },
        { key: 'D', text: 'Self-inflating Laerdal bag without reservoir at 50 breaths/min because it delivers square-wave PEEP.', is_correct: false, explanation: 'A self-inflating bag delivers a peaked pressure wave, cannot exceed 40% O₂ without a reservoir, and cannot deliver PEEP without a PEEP valve.' }
      ],
      correct_key: 'A',
      explanation_correct: 'SA Neonatal Resuscitation Manual (Sec 1.5.2 & 1.5.5): T-piece (Neopuff) delivers consistent square-wave PIP (start 20–25 cmH₂O) and PEEP (5 cmH₂O) at 30–40 breaths/min ("bag, 2, 3"). Start at 21% O₂ for term and 30–40% for preterm.',
      images: [],
      review_flags: [],
      origin: 'source_derived'
    },
    {
      id: 'neonatology-rcsa-q06',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal Resuscitation',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA) & Thompson HIE',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA / RCSA)',
      source_question_number: 6,
      source_page: 19,
      stem: 'Despite 30 seconds of effective bag-and-mask ventilation with supplemental oxygen and good chest rise, a term newborn’s heart rate is 48/min. Which chest compression technique and ratio ("Rule of Three") is indicated?',
      options: [
        { key: 'A', text: '15 compressions : 2 breaths over the upper sternum using one palm until HR > 100/min.', is_correct: false, explanation: '15:2 is for older paediatric CPR, not neonatal resuscitation.' },
        { key: 'B', text: '3 compressions : 1 breath (2-second cycle = 90 compressions + 30 breaths/min) over the lower third of the sternum to 1/3 AP depth using the hand-encircling two-thumb technique; stop when HR > 60/min.', is_correct: true, explanation: 'Rule of Three: lower third of sternum just below inter-nipple line, 1/3 AP chest depth, 3:1 ratio in a 2-second cycle (90:30/min), two-thumb encircling preferred (two-finger if solo or UVC being placed), stop once HR > 60/min.' },
        { key: 'C', text: '5 compressions : 1 breath to 1/2 AP chest depth; stop only when HR > 120/min.', is_correct: false, explanation: 'Incorrect ratio, excessive depth, and wrong stopping threshold (stop at HR > 60/min).' },
        { key: 'D', text: 'Start IV adrenaline immediately before initiating chest compressions.', is_correct: false, explanation: 'Ventilation → chest compressions (if HR < 60 after 30 s effective PPV + O₂) → adrenaline only if HR remains < 60 despite coordinated compressions + ventilation.' }
      ],
      correct_key: 'B',
      explanation_correct: 'SA Neonatal Resuscitation Manual (Sec 1.6.2): Start chest compressions when HR < 60 bpm after 30 s of effective PPV + O₂. Follow the Rule of Three: lower third of sternum, 1/3 depth, 3:1 ratio per 2 s cycle (90 compressions : 30 breaths/min). Stop compressions once HR > 60 bpm.',
      images: [],
      review_flags: [],
      origin: 'source_derived'
    },
    {
      id: 'neonatology-rcsa-q07',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal Resuscitation',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA) & Thompson HIE',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA / RCSA)',
      source_question_number: 7,
      source_page: 22,
      stem: 'A 2.5 kg newborn requires endotracheal intubation during resuscitation. Which ETT size, lip insertion depth, and maximum attempt duration are correct per the SA Neonatal Resuscitation Manual?',
      options: [
        { key: 'A', text: '2.5 mm ETT at 6.5 cm at the lip; max 45 seconds per attempt.', is_correct: false, explanation: '2.5 mm / 6.5–7 cm is for < 1000 g; max intubation attempt is 20 seconds.' },
        { key: 'B', text: '3.5 mm ETT at 8.5 cm at the lip (Weight kg + 6 cm); max 20 seconds per attempt.', is_correct: true, explanation: '2000–3000 g → 3.5 mm ETT, lip depth 8–9 cm (formula: Weight in kg + 6 = 2.5 + 6 = 8.5 cm). Limit each attempt to 20 seconds.' },
        { key: 'C', text: '4.0 mm cuffed ETT at 12 cm at the lip; max 30 seconds per attempt.', is_correct: false, explanation: 'Oversized and far too deep (will enter right main bronchus).' },
        { key: 'D', text: '3.0 mm ETT at 10 cm at the lip; continue attempting until intubated regardless of heart rate.', is_correct: false, explanation: 'If intubation fails within 20 s, resume bag-and-mask ventilation immediately.' }
      ],
      correct_key: 'B',
      explanation_correct: 'SA Neonatal Resuscitation Manual Table 3 (p. 22): < 1 kg = 2.5 mm (6.5–7 cm); 1–2 kg = 3.0 mm (7–8 cm); 2–3 kg = 3.5 mm (8–9 cm); 3–4.5 kg = 3.5–4.0 mm (9–10.5 cm). Lip depth = Weight (kg) + 6 cm. Allow max 20 s per attempt.',
      images: [],
      review_flags: [],
      origin: 'source_derived'
    },
    {
      id: 'neonatology-rcsa-q08',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal Resuscitation',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA) & Thompson HIE',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA / RCSA)',
      source_question_number: 8,
      source_page: 24,
      stem: 'A 3.0 kg term newborn remains with HR 40/min despite 60 seconds of coordinated chest compressions and effective ETT ventilation with 100% O₂. An emergency UVC is in place. What is the correct adrenaline preparation, IV dose, and flush per the SA Neonatal Resuscitation Manual?',
      options: [
        { key: 'A', text: 'Give 0.3–0.9 mL of 1:1 000 adrenaline IV undiluted.', is_correct: false, explanation: '1:1 000 is 10× too concentrated! Must dilute 1 mL of 1:1 000 with 9 mL NS to make 1:10 000.' },
        { key: 'B', text: 'Dilute 1 mL of 1:1 000 adrenaline with 9 mL NS (1:10 000), give 0.3–0.9 mL IV (0.1–0.3 mL/kg) followed by a 2 mL NS flush; repeat every 3–5 min if needed.', is_correct: true, explanation: 'IV/UVC Adrenaline 1:10 000 dose = 0.1–0.3 mL/kg (0.01–0.03 mg/kg). For 3.0 kg = 0.3–0.9 mL followed by 2 mL NS flush. Repeat q3–5 min. (ETT dose is higher at 1 mL/kg ONLY while establishing IV access.)' },
        { key: 'C', text: 'Give 3.0 mL of 1:10 000 adrenaline IV (1 mL/kg) immediately as first-line IV dose.', is_correct: false, explanation: '1 mL/kg (0.1 mg/kg) is the ETT-only bridge dose; high-dose IV adrenaline causes hypertension, myocardial damage, and worse neurological outcome.' },
        { key: 'D', text: 'Give sodium bicarbonate 8.5% undiluted via the ETT first to reverse acidosis.', is_correct: false, explanation: 'NEVER give sodium bicarbonate via the ETT (caustic) and never give 8.5% undiluted.' }
      ],
      correct_key: 'B',
      explanation_correct: 'SA Neonatal Resuscitation Manual (Sec 2.2.2 & Drug Formulary p. 29): Dilute 1 mL of 1:1 000 adrenaline with 9 mL NS → 1:10 000. IV/UVC dose: 0.1–0.3 mL/kg (0.01–0.03 mg/kg) + 2 mL NS flush, repeat q3–5 min. ETT bridge dose (only if no IV yet): 1 mL/kg (0.1 mg/kg) of 1:10 000.',
      images: [],
      review_flags: [],
      origin: 'source_derived'
    },
    {
      id: 'neonatology-rcsa-q09',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal Resuscitation',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA) & Thompson HIE',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA / RCSA)',
      source_question_number: 9,
      source_page: 18,
      stem: 'A term 3.2 kg neonate whose mother received IV pethidine 90 minutes before delivery has pink colour and HR 136/min on bag-and-mask ventilation, but remains persistently apnoeic. Which naloxone formulation, dose, and route is recommended by the SA Neonatal Resuscitation Manual?',
      options: [
        { key: 'A', text: 'Neonatal Narcan 0.02 mg/mL at 0.01 mg/kg via ETT.', is_correct: false, explanation: 'Neonatal Narcan should NOT be used (concentration too low to be practical), and the ETT route is NOT recommended for naloxone.' },
        { key: 'B', text: 'Adult Narcan (0.4 mg/mL) at 0.1 mg/kg (0.25 mL/kg = 0.8 mL) IM or IV, provided the mother does not have long-term opioid dependence; monitor for recurrent apnoea after 2 hours.', is_correct: true, explanation: 'Use Adult Narcan (0.4 mg/mL) at 0.1 mg/kg (0.25 mL/kg) IV, IM, or SC (NOT ETT) only AFTER ventilation/HR are established and ONLY if maternal opioid was given within 4 h (avoid if maternal chronic opioid abuse → acute neonatal withdrawal).' },
        { key: 'C', text: 'Adult Narcan 0.1 mg/kg given BEFORE establishing ventilation so the baby breathes spontaneously.', is_correct: false, explanation: 'Heart rate and oxygenation must ALWAYS be established by ventilation first.' },
        { key: 'D', text: 'Give naloxone routinely to all infants of mothers with chronic heroin/opioid use disorder.', is_correct: false, explanation: 'Contraindicated in chronic maternal opioid exposure — precipitates severe neonatal withdrawal seizures.' }
      ],
      correct_key: 'B',
      explanation_correct: 'SA Neonatal Resuscitation Manual (Sec 1.5.6 & p. 29): Adult Narcan (0.4 mg/mL) 0.1 mg/kg (0.25 mL/kg) IV/IM/SC (never ETT, never Neonatal Narcan) after adequate ventilation if maternal narcotic within 4 h; avoid in chronic maternal opioid use; repeat may be needed after 2 h.',
      images: [],
      review_flags: [],
      origin: 'source_derived'
    },
    {
      id: 'neonatology-rcsa-q10',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal Resuscitation',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA) & Thompson HIE',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA / RCSA)',
      source_question_number: 10,
      source_page: 26,
      stem: 'A newborn is delivered with a scaphoid abdomen, severe respiratory distress, and bowel sounds audible in the left hemithorax (suspected congenital diaphragmatic hernia). What is the immediate airway management in the delivery room?',
      options: [
        { key: 'A', text: 'Start prolonged bag-and-mask ventilation with high pressures to expand the hypoplastic lung.', is_correct: false, explanation: 'Bag-and-mask ventilation forces air into the intrathoracic gut, worsening lung compression and mediastinal shift!' },
        { key: 'B', text: 'Intubate the trachea immediately (avoiding bag-and-mask ventilation) and pass a large-bore NGT to decompress the stomach/bowel.', is_correct: true, explanation: 'In congenital diaphragmatic hernia (CDH), immediate endotracheal intubation prevents gastric/gut distension from bag-and-mask PPV, alongside NGT decompression.' },
        { key: 'C', text: 'Start nasal CPAP at 8 cmH₂O and delay intubation until a chest X-ray is done.', is_correct: false, explanation: 'CPAP/NIV distends the herniated bowel and worsens respiratory collapse.' },
        { key: 'D', text: 'Nurse prone with a Replogle tube on continuous suction in the upper oesophageal pouch.', is_correct: false, explanation: 'Prone + head up 20° + Replogle suction in the pouch is for oesophageal atresia / TOF, not CDH.' }
      ],
      correct_key: 'B',
      explanation_correct: 'SA Neonatal Resuscitation Manual (Sec 2.3.2.2): CDH requiring PPV MUST be intubated immediately to prevent air distension of the intrathoracic gut (plus NGT decompression). Contrast with OA/TOF (prone, head elevated 20°, Replogle double-lumen pouch suction).',
      images: [],
      review_flags: [],
      origin: 'source_derived'
    },
    {
      id: 'neonatology-rcsa-q11',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal HIE (South Africa)',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA) & Thompson HIE',
      source_document: 'SA Thompson HIE Score & Neonatal Resus Manual (p. 27)',
      source_question_number: 11,
      source_page: 27,
      stem: 'A 39-week, 3.2 kg infant born after placental abruption (cord pH 6.94) is assessed at 3 hours of life using the South African Thompson HIE Score: hypotonic (2), lethargic (2), frequent fits > 2/day (2), strong distal flexion (2), absent Moro (2), poor grasp (1), absent suck (2), brief apnoea (2), and full non-tense fontanelle (1). What is the Thompson score, severity, and priority neuroprotective management?',
      options: [
        { key: 'A', text: 'Thompson score 10 (Mild HIE) — routine ward observation only, no cooling indicated.', is_correct: false, explanation: 'Sum is 2+2+2+2+2+1+2+2+1 = 16 (Severe HIE).' },
        { key: 'B', text: 'Thompson score 16/22 (Severe HIE) — initiate therapeutic hypothermia within 6 hours of life (33–34°C for 72 hours, then rewarm ≤ 0.5°C/hour over 6–8 hours to 36.5°C in NICU) and maintain HGT 2.6–8 mmol/L.', is_correct: true, explanation: 'Total Thompson score = 16/22 (≥ 15 = Severe HIE; 11–14 = Moderate; 1–10 = Mild; SA cooling eligibility threshold ≥ 7 within 6 h). Cool to 33–34°C × 72 h, rewarm ≤ 0.5°C/hour over 6–8 hours to 36.5°C, and keep blood glucose 2.6–8 mmol/L.' },
        { key: 'C', text: 'Thompson score 16/22 (Severe HIE) — cool to 30°C for 24 hours and allow permissive hyperglycaemia > 12 mmol/L.', is_correct: false, explanation: 'Target cooling temperature is strictly 33–34°C for 72 hours, and BOTH hypo- and hyperglycaemia worsen neurological outcome (keep HGT 2.6–8 mmol/L).' },
        { key: 'D', text: 'Thompson score is not used in South Africa; wait 12 hours to perform a Sarnat stage before considering cooling.', is_correct: false, explanation: 'South Africa uses the 9-sign Thompson HIE score (max 22), and therapeutic hypothermia MUST start within 6 hours of life.' }
      ],
      correct_key: 'B',
      explanation_correct: 'In South Africa, HIE severity is scored with the 9-domain Thompson Score (max 22: 0 Normal, 1–10 Mild, 11–14 Moderate, 15–22 Severe; cooling threshold ≥ 7 within 6 h per SA NICU protocols). Per SA Neonatal Resus Manual (Sec 2.3.3.2–2.3.3.3), initiate therapeutic hypothermia within 6 h at 33–34°C × 72 h, rewarm ≤ 0.5°C/hour over 6–8 hours to 36.5°C, and maintain HGT 2.6–8 mmol/L.',
      images: [],
      review_flags: [],
      origin: 'source_derived'
    },
    {
      id: 'neonatology-rcsa-q12',
      specialty_id: 'neonatology',
      subspecialty: 'Neonatal Resuscitation Ethics',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA) & Thompson HIE',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA / RCSA)',
      source_question_number: 12,
      source_page: 28,
      stem: 'A preterm neonate of uncertain weight (looks ~850 g) is delivered apnoeic at a South African public hospital where NICU mechanical ventilation is rationed to infants ≥ 1 000 g. What does the SA Neonatal Resuscitation Manual advise regarding resuscitation vs NICU ventilation, and when is discontinuing resuscitation considered?',
      options: [
        { key: 'A', text: 'Withhold all resuscitation because the infant looks < 1 000 g and will not qualify for NICU ventilation.', is_correct: false, explanation: 'NICU ventilation rationing (< 1 000 g) must NOT be confused with delivery-room resuscitation (> 600 g is generally appropriate in SA public sector).' },
        { key: 'B', text: 'Resuscitate infants > 600 g (do not confuse NICU ventilation cut-off with resuscitation, and never "half resuscitate"); consider discontinuing only after 10 minutes of confirmed asystole (not on a single device) or Apgar 1–3 at 20 min with no spontaneous breathing after excluding maternal MgSO₄, benzodiazepines, and hypothermia.', is_correct: true, explanation: 'SA Neonatal Resus Manual (Sec 2.4): Resuscitation (> 600 g) is distinct from NICU ventilation rationing (< 1 000 g). Never "half resuscitate". Discontinuation is considered after 10 min confirmed asystole or Apgar 1–3 at 20 min without spontaneous effort after excluding reversible causes (maternal MgSO₄/benzodiazepines, hypothermia).' },
        { key: 'C', text: 'Perform "half resuscitation" with free-flow O₂ only until the baby is weighed.', is_correct: false, explanation: 'Manual explicitly warns: Do NOT "half resuscitate" or delay resuscitation — this worsens overall prognosis.' },
        { key: 'D', text: 'Stop resuscitation after 3 minutes of absent pulse oximeter signal alone.', is_correct: false, explanation: 'Never rely on a single feedback device (like a pulse oximeter) to diagnose asystole, and threshold is 10 minutes of confirmed asystole.' }
      ],
      correct_key: 'B',
      explanation_correct: 'SA Neonatal Resuscitation Manual (Sec 2.4–2.4.2): Do not confuse NICU ventilation cut-offs (< 1 000 g) with delivery-room resuscitation (> 600 g generally appropriate in SA public sector). Never "half resuscitate". Consider stopping after 10 min of confirmed asystole (never a single device) or Apgar 1–3 at 20 min after excluding maternal MgSO₄, benzodiazepines, and hypothermia.',
      images: [],
      review_flags: [],
      origin: 'source_derived'
    }
  ];

  const FLASHCARDS = [
    {
      id: 'fc-neo-rcsa-01',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation High-Yield',
      front: 'SA Neonatal Resuscitation: What is the Inverted Pyramid Concept?',
      back: 'From most common (top) to rarest (bottom):\n1. Assess response to birth (ALL)\n2. Keep warm, position, clear airway, dry & stimulate, O₂ as needed\n3. Effective ventilation: Bag-mask / ETT (most babies respond here!)\n4. Chest compressions (very few)\n5. Medications (rarest — indicates worst prognosis)',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 9,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-02',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation High-Yield',
      front: 'Primary vs Secondary Apnoea at birth — how do you distinguish them clinically?',
      back: 'You CANNOT reliably distinguish them clinically (both are apnoeic and HR may still be > 100/min).\nRULE: Assume ALL apnoeic newborns are in secondary apnoea and start PPV immediately if brief gentle stimulation fails. Never wait for the 1-minute Apgar score!',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 5,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-03',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation High-Yield',
      front: 'SA Neonatal Resuscitation: Delayed cord clamping & VLBW (< 1 500 g) thermoregulation rules?',
      back: '• Delayed cord clamping: 30–60 seconds for vigorous term & preterm infants NOT needing immediate resus. Do NOT milk the cord.\n• Normothermia target: 36.5–37.5°C (room 23–25°C).\n• VLBW (< 1 500 g / < 30 wks): place straight into food-grade plastic wrap/bag without drying torso (leave face clear).',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 12,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-04',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation High-Yield',
      front: 'What is the "Rule of 5" for neonatal airway suctioning?',
      back: '• Order: MOUTH first, then NOSE (prevents aspiration).\n• Catheter: 8F or 10F.\n• Depth: max 5 cm.\n• Duration: max 5 seconds.\n• Suction pressure: ≤ 100 mmHg (13.3 kPa).\n(Vigorous meconium baby = NO intubation/suction; no routine intrapartum suctioning.)',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 13,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-05',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation High-Yield',
      front: 'SA RCSA Normal Pre-Ductal SpO₂ Targets (Right Hand / Ear) after birth?',
      back: '• 1 min: > 60%\n• 2 min: > 65%\n• 3 min: > 70%\n• 4 min: > 75%\n• 5 min: > 80%\n• > 10 min: 90–95%\nStart PPV in Room Air (21%) for term; 30–40% O₂ for preterm.',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 14,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-06',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation High-Yield',
      front: 'T-Piece (Neopuff) vs Self-Inflating Bag (Laerdal) in neonatal resuscitation?',
      back: '• T-Piece (preferred): pre-set PIP 20–25 cmH₂O + PEEP 5 cmH₂O (square pressure wave, consistent PEEP).\n• Self-inflating bag: 40 cmH₂O pop-off, peaked pressure wave, NO PEEP without PEEP valve. O₂: no O₂ ≈ 21%, O₂ no reservoir ≈ 40%, O₂ + reservoir ≈ 100%.\n• Rate: 30–40/min ("bag, 2, 3"). Initial sustained inflation NOT recommended.',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 18,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-07',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation High-Yield',
      front: 'What are the "4 Fs" of common bag-and-mask ventilation mistakes + prolonged bagging rule?',
      back: '1. Too Flexed (pressing mask flexes neck → use neutral position + EC clamp)\n2. Too Forceful (emptying bag → pneumothorax)\n3. Too Fast (no expiratory time → over-distension)\n4. Too Flimsy (poor mask seal → air leak)\n• Prolonged bagging (> 10 min): pass an NGT to decompress gastric air!',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 17,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-08',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation High-Yield',
      front: 'What is the "Rule of Three" for neonatal chest compressions?',
      back: 'Start if HR < 60 bpm after 30 s effective PPV + O₂:\n(i) Lower 1/3 of sternum (just below inter-nipple line)\n(ii) 1/3 AP depth of chest\n(iii) 3 compressions : 1 breath per 2-second cycle (= 90 compressions + 30 breaths/min)\nHand-encircling two-thumb technique preferred; stop when HR > 60 bpm.',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 19,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-09',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation High-Yield',
      front: 'Neonatal ETT Size, Lip Depth Formula, Blade Size & Max Attempt Duration?',
      back: '• Lip depth (cm) = Weight (kg) + 6\n• < 1 kg: 2.5 mm (6.5–7 cm)\n• 1–2 kg: 3.0 mm (7–8 cm)\n• 2–3 kg: 3.5 mm (8–9 cm)\n• 3–4.5 kg: 3.5–4.0 mm (9–10.5 cm)\n• Straight blades: Size 0 (preterm), Size 1 (term). Max 20 s per attempt.',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 22,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-10',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation High-Yield',
      front: 'What does DOPES stand for when an intubated neonate fails to improve?',
      back: '• D — Displaced / dislodged tube\n• O — Obstructed tube (secretions / kink)\n• P — Pneumothorax (needs intercostal drain)\n• E — Equipment failure (O₂ supply > 5 L/min, torn bag)\n• S — Stomach distension (splinting diaphragm → pass NGT)',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 23,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-11',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation High-Yield',
      front: 'SA Neonatal Resuscitation Drug Formulary: Adrenaline, Saline, Dextrose, Bicarb & Naloxone?',
      back: '• Adrenaline 1:10 000 (1 mL 1:1000 + 9 mL NS): IV/UVC 0.1–0.3 mL/kg (+ 2 mL NS flush, q3–5 min); ETT bridge 1 mL/kg.\n• Normal Saline: 10 mL/kg IV over 5–10 min.\n• 10% Dextrose: 2–4 mL/kg IV/PO (keep post-resus HGT 2.6–8 mmol/L).\n• NaHCO₃ 4.25% (dilute 8.5% 1:1 WFI): 2 mL/kg slow IV push ONLY in prolonged arrest after ventilation; NEVER ETT.\n• Adult Naloxone (0.4 mg/mL — NEVER Neonatal Narcan): 0.1 mg/kg (0.25 mL/kg) IV/IM/SC after ventilation.',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 29,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-12',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation High-Yield',
      front: 'Emergency UVC insertion steps & Special Surgical Deliveries (CDH, OA/TOF, Gastroschisis)?',
      back: '• Emergency UVC: Cut cord 2 cm from base → 1 gaping vein + 2 tightly closed arteries → 5F saline-flushed catheter + 3-way tap → advance ONLY until blood draws back (if central line, X-ray tip in IVC, NEVER liver).\n• CDH: Immediate intubation (NO bag-mask!).\n• OA/TOF: Nurse prone, head up 20°, Replogle pouch suction.\n• Gastroschisis/Exomphalos: Prevent fluid/heat loss & shock.',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 26,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-13',
      specialty_id: 'neonatology',
      section: 'Thompson HIE Score (South Africa)',
      card_type: 'SA HIE High-Yield',
      front: 'List all 9 clinical signs of the South African Thompson HIE Score (Max 22).',
      back: '1. Tone (0–3: Normal / Hypertonia / Hypotonia / Flaccid)\n2. Consciousness (0–3: Normal / Hyperalert-stare / Lethargic / Comatosed)\n3. Fits (0–2: Normal / < 3/day / > 2/day)\n4. Posture (0–3: Normal / Fisting-cycling / Strong distal flexion / Decerebrate)\n5. Moro (0–2: Normal / Partial / Absent)\n6. Grasp (0–2: Normal / Poor / Absent)\n7. Suck (0–2: Normal / Poor / Absent ± bites)\n8. Respiration (0–3: Normal / Hyperventilation / Brief apnoea / Apnoea)\n9. Fontanelle (0–2: Normal / Full not tense / Tense)',
      source_document: 'South African Thompson HIE Score (Thompson et al., Acta Paediatr)',
      source_page: 1,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-14',
      specialty_id: 'neonatology',
      section: 'Thompson HIE Score (South Africa)',
      card_type: 'SA HIE High-Yield',
      front: 'Thompson HIE Score severity bands & SA Therapeutic Hypothermia protocol?',
      back: '• Bands (Max 22): 0 Normal | 1–10 Mild | 11–14 Moderate | 15–22 Severe.\n• SA Cooling Protocol: Start within 6 hours of life (Thompson ≥ 7 in SA cooling criteria / moderate–severe HIE, ≥ 36 wks), strict 33–34°C for 72 hours, then rewarm ≤ 0.5°C/hour over 6–8 hours to 36.5°C in NICU.\n• If cooling unavailable: strictly avoid hyperthermia & keep HGT 2.6–8 mmol/L.',
      source_document: 'Neonatal Resus course booklet 2023.pdf (p. 27) & SA Thompson HIE',
      source_page: 27,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-15',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation High-Yield',
      front: 'Post-resuscitation care: minimum observation duration, HGT target, and respiratory support?',
      back: '• Monitor EVERY resuscitated newborn for at least 6 hours.\n• Blood glucose target: 2.6–8 mmol/L (both hypo- and hyperglycaemia worsen neurological outcome).\n• Ongoing delivery-room respiratory distress: start CPAP initially rather than immediate intubation.\n• Document Apgars at 1, 5, 10 min and every 5 min until recovery or 30 min + time to spontaneous respiration (medico-legal).',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 27,
      origin: 'source_derived'
    },
    {
      id: 'fc-neo-rcsa-16',
      specialty_id: 'neonatology',
      section: 'SA Neonatal Resuscitation (RCSA/SAPA)',
      card_type: 'Neonatal Resuscitation Ethics',
      front: 'SA Neonatal Resuscitation Ethics: Weight cut-offs & when to consider stopping resuscitation?',
      back: '• Do NOT confuse NICU ventilation rationing (< 1 000 g) with resuscitation (> 600 g generally appropriate in SA public sector). Never "half resuscitate".\n• Non-initiation: < 23 wks, anencephaly, Trisomy 18.\n• Discontinuing: consider after 10 min confirmed asystole (never rely on a single device) OR Apgar 1–3 at 20 min with no spontaneous breathing (first exclude maternal MgSO₄, benzodiazepines, and hypothermia).',
      source_document: 'Neonatal Resus course booklet 2023.pdf (SAPA/RCSA)',
      source_page: 28,
      origin: 'source_derived'
    }
  ];

  // Auto-merge MCQs into HUB_DB.questions without duplicating
  if (typeof window !== 'undefined' && window.HUB_DB && Array.isArray(window.HUB_DB.questions)) {
    const existingIds = new Set(window.HUB_DB.questions.map(q => q.id));
    let added = 0;
    MCQS.forEach(q => {
      if (!existingIds.has(q.id)) {
        window.HUB_DB.questions.push(q);
        added++;
      }
    });
    if (added > 0 && Array.isArray(window.HUB_DB.specialties)) {
      const neoSpec = window.HUB_DB.specialties.find(s => s.id === 'neonatology');
      if (neoSpec && typeof neoSpec.question_count === 'number') {
        neoSpec.question_count += added;
      }
    }
  }

  window.HUB_NEONATAL_RESUS = {
    version: '26.6',
    thompsonSigns: THOMPSON_SIGNS,
    preductalSpo2: PREDUCTAL_SPO2_TARGETS,
    ettTable: ETT_TABLE,
    deliveryRoomVentilation: DELIVERY_ROOM_VENTILATION,
    mcqs: MCQS,
    flashcards: FLASHCARDS
  };
})();
