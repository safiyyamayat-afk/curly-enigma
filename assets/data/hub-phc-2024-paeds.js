/* Mayat Study Hub v40.4 — SA PHC STG & EML 8th Edition (2024) Paediatric Quick-Reference Extracts
 * Curated outpatient, clinic & emergency-room paediatric guidance (non-dosing-calculator companion).
 * Source: National Department of Health, South Africa — Primary Healthcare Standard Treatment Guidelines
 *         and Essential Medicines List, 8th Edition (2024).
 */
(function () {
  window.HUB_PHC_2024_PAEDS = {
    meta: {
      title: 'SA PHC STG & EML (8th Ed, 2024) — Paediatric Quick-Reference',
      shortTitle: 'PHC Paeds 2024',
      edition: '8th Edition (2024)',
      publisher: 'National Department of Health (NDoH), South Africa',
      sourceUrl: 'https://www.health.gov.za/wp-content/uploads/2025/07/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-8th-Edition-2024.pdf',
      scopeNote: 'Curated outpatient, clinic & acute-care paediatric topics (bites, stings, minor trauma, skin/parasites, ENT/eye/dental, GI/worms, EPI catch-up, enuresis & helplines). Hospital inpatient dosing calculators remain in Dosing / SA STG Hospital.'
    },
    categories: [
      { id: 'all', label: 'All Topics' },
      { id: 'bites', label: 'Bites & Stings' },
      { id: 'trauma', label: 'Trauma, Burns & Emergencies' },
      { id: 'skin', label: 'Skin & Parasites' },
      { id: 'ent-eye-dental', label: 'ENT, Eye & Dental' },
      { id: 'gi-infections', label: 'GI, Worms & Infections' },
      { id: 'outpatient', label: 'EPI, Enuresis & Helplines' }
    ],
    entries: [
      {
        id: 'phc-animal-bite',
        section: '21.3.1.1',
        category: 'bites',
        title: 'Animal Bites & Rabies PEP (Dog, Cat, Bat, Monkey)',
        keywords: 'animal bite dog bite cat bite bat bite monkey bite rabies pep rig hrig erig rabigam kamrab equirab vaccine tetanus wound wash suture amox clav augmentin',
        summary: 'Rabies & tetanus are notifiable. Wash thoroughly 15 min with soap & running water. Avoid primary suturing. Stratify Rabies PEP Category 1–3; infiltrate RIG into wound only; give rabies vaccine IM anterolateral thigh (NEVER buttocks).',
        assessment: [
          'Rabies & tetanus are notifiable medical conditions. Assess wound depth, neurovascular/tendon involvement, and hand/face location.',
          'Observe domestic dog/cat for 10 days if possible; if euthanised, do NOT shoot in the head (preserve brain for State Vet rabies testing).',
          'Category 1 (touching/feeding animal, licks on intact skin): NO PEP — wash exposed skin thoroughly.',
          'Category 2 (nibbling of uncovered skin, minor scratches/abrasions WITHOUT bleeding, bruising): Wound care + full Rabies Vaccine course (add RIG ONLY if severely immunocompromised).',
          'Category 3 (single/multiple transdermal bites or scratches with ANY bleeding, contamination of mucous membranes with saliva, licks on broken skin, or ANY bat contact): Wound care + RIG + full Rabies Vaccine course.'
        ],
        management: [
          'Immediate wound care: Flush & wash thoroughly with soap under running water for at least 15 minutes. Disinfect with chlorhexidine 0.05% aqueous or povidone-iodine 10%.',
          'Suturing: AVOID primary suturing (traps virus & bacteria) unless urgent haemostasis is required. Review at 48 hours for secondary closure if clean.',
          'Rabies Immunoglobulin (RIG — Doctor prescribed, Category 3): HRIG (Rabigam / KamRAB 150 IU/mL) 20 IU/kg OR ERIG (Equirab 200 IU/mL) 40 IU/kg. Infiltrate as much as anatomically feasible IN AND AROUND the wound(s) ONLY (no longer inject remainder at a distant IM site; dilute with 0.9% NaCl if large/multiple wounds). NOT indicated if >7 days since 1st vaccine dose or if prior complete PEP/PrEP.',
          'Rabies Vaccine (children): 1 ampoule IM into the ANTEROLATERAL THIGH (older children: deltoid; NEVER gluteus maximus/buttocks) on Day 0, Day 3, Day 7, and 4th dose between Day 14–28. If previously immunised >3 months ago: 2 booster doses on Day 0 & Day 3 (no RIG). If within 3 months: wound care only.',
          'Tetanus prophylaxis: Tetanus Toxoid (TT) 0.5 mL IM if not immunised within the last 5 years.',
          'Antibiotics (ONLY for broken skin / puncture / crush / hand wounds): Children ≤35 kg: Amoxicillin/clavulanic acid 15–25 mg/kg/dose (amoxicillin component) PO 8-hourly × 5 days (>35 kg: 875/125 mg 12-hourly × 5 days). Severe penicillin allergy: Azithromycin 10 mg/kg PO daily × 3 days PLUS Metronidazole 7.5 mg/kg/dose PO 8-hourly × 5 days.'
        ],
        redFlags: [
          'ANY bat contact (even without visible bite mark) = Category 3 (RIG + Vaccine).',
          'NEVER inject rabies vaccine into the buttocks (poor seroconversion → fatal vaccine failure).',
          'Do NOT close animal bite wounds with tissue glue or primary sutures.'
        ],
        referral: [
          'All deep/large wounds requiring surgical debridement or suturing, or active haemorrhage/shock.',
          'All possible Category 2/3 rabies exposures if RIG or rabies vaccine is not stocked on site.',
          'All hand bites, facial wounds, joint/tendon involvement, or severe/non-responding infection.'
        ],
        hotlines: ['NICD Rabies & Outbreak Hotline: 082 883 9920 / 062 204 6411']
      },
      {
        id: 'phc-human-bite',
        section: '21.3.1.2',
        category: 'bites',
        title: 'Human Bites (Paediatric & Fight Bites)',
        keywords: 'human bite kid bite child bit another child school creche fight bite knuckle hep b hepatitis hiv pep suture amox clav',
        summary: 'High polymicrobial infection risk (anaerobes + Eikenella + Staph/Strep). Wash 5–10 min, do NOT suture (except head/face), give Amox/Clav × 5d, check TT & Hepatitis B PEP if bleeding. HIV PEP is NOT indicated.',
        assessment: [
          'Inspect carefully for skin breach, depth, underlying tendon/joint capsule breach (especially clenched-fist / hand bites), and foreign bodies (tooth fragments).',
          'Determine child’s Tetanus and Hepatitis B immunisation status and whether bleeding occurred.'
        ],
        management: [
          'Wound care: Wash thoroughly with soap and running water for 5–10 minutes. Clean with chlorhexidine 0.05% aqueous or povidone-iodine 10%.',
          'Suturing: Do NOT suture human bites (except selected head/face wounds by doctor). Leave open and review at 48 hours.',
          'Antibiotics (broken skin): Children ≤35 kg: Amoxicillin/clavulanic acid 15–25 mg/kg/dose (amox component) PO 8-hourly × 5 days (>35 kg: 875/125 mg 12-hourly × 5 days). Severe penicillin allergy: Azithromycin 10 mg/kg daily × 3 days PLUS Metronidazole 7.5 mg/kg/dose 8-hourly × 5 days.',
          'Tetanus: TT 0.5 mL IM if not immunised within 5 years.',
          'Blood-borne virus PEP: Give Hepatitis B PEP (see Section 21.3.6.3) if the bite is severe enough to cause bleeding and child is unimmunised/unknown. HIV PEP is NOT indicated (risk of HIV transmission via human biting is negligible).'
        ],
        redFlags: [
          'Hand / knuckle bites carry high risk of septic arthritis, tenosynovitis, and deep space infection.',
          'Do NOT prescribe routine HIV PEP for simple human bites unless significant blood-to-broken-skin/mucosal exposure occurred.'
        ],
        referral: [
          'All hand bites, deep/large wounds, facial bites needing specialist closure, shock/bleeding, or severe/spreading infection.'
        ]
      },
      {
        id: 'phc-insect-scorpion-spider',
        section: '21.3.1.3',
        category: 'bites',
        title: 'Insect Stings, Scorpion Stings & Spider Bites',
        keywords: 'insect sting bee wasp scorpion sting spider bite black widow button sac violin cytotoxic neurotoxic antivenom lidocaine calamine',
        summary: 'Exclude anaphylaxis first. Local: calamine, ice, analgesia (lidocaine 2% ring block for severe scorpion pain). NO prophylactic antibiotics for cytotoxic spider lesions. Watch children closely for neurotoxic agitation/restlessness.',
        assessment: [
          'Screen immediately for anaphylaxis (wheeze, stridor, urticaria, angioedema, hypotension → IM Adrenaline 0.01 mg/kg immediately).',
          'Distinguish local reaction vs cytotoxic spider lesion (violaceous/blistering/necrotic ulcer — sac/violin spider) vs neurotoxic envenomation (black button spider, thick-tailed Parabuthus scorpion).',
          'In children, early neurotoxicity often presents as unexplained agitation, inconsolable crying, restlessness, hypersalivation, sweating, muscle cramps, ptosis, dysphagia, or dyspnoea.'
        ],
        management: [
          'Remove bee stinger by scraping gently (do not squeeze venom sac). Clean wound with chlorhexidine 0.05%.',
          'Local itching/swelling: Calamine lotion topically. Severe itch (children ≥2 years ONLY): Chlorphenamine 0.1 mg/kg/dose PO 6–8 hourly (avoid <2 years).',
          'Pain: Paracetamol 10–15 mg/kg PO 6-hourly. For very painful scorpion sting: Lidocaine 2% (without adrenaline) 2 mL infiltrated around sting site + ice pack.',
          'Antibiotics: AVOID prophylactic antibiotics for cytotoxic spider bites — treat ONLY if true secondary bacterial cellulitis develops.',
          'Tetanus: TT 0.5 mL IM if not immunised within 5 years.'
        ],
        redFlags: [
          'Neurotoxic signs in children: agitation/restlessness, ptosis, hypersalivation, dysphagia, double vision, muscle cramps, urinary retention, or respiratory distress → urgent hospital referral for antivenom.',
          'Do NOT give chlorphenamine to children <2 years.'
        ],
        referral: [
          'All neurotoxic or systemic signs (bring spider/scorpion safely in a sealed container if already captured).',
          'Anaphylaxis (after emergency stabilisation), severe local necrosis, or secondary cellulitis not responding.'
        ],
        hotlines: [
          'Poisons Information Helpline (24h): 0861 555 777',
          'SAVP Antivenom Unit: (011) 386 6062 / 6063 / 6078 (After-hours: 071 680 9897)'
        ]
      },
      {
        id: 'phc-snakebite',
        section: '21.3.1.4',
        category: 'bites',
        title: 'Snakebites (Cytotoxic, Neurotoxic & Haemotoxic)',
        keywords: 'snakebite snake bite puff adder cobra mamba boomslang rinkhals stiletto berg adder antivenom venom eye crepe bandage',
        summary: 'NEVER use a tourniquet, incise, or suck venom. Immobilise limb; crepe bandage ONLY for neurotoxic bites. Avoid NSAIDs. Antivenom dose is IDENTICAL for children and adults. Refer all bites/suspected bites.',
        assessment: [
          '3 SA Syndromes: (1) Cytotoxic (puff adder, Gaboon adder, Mozambique spitting cobra, stiletto, rinkhals) — severe pain, progressive swelling & blisters within 10–30 min. (2) Neurotoxic (black/green mamba, Cape/snouted/forest cobra, berg adder, rinkhals) — ptosis, dysphagia, slurred speech, weakness, respiratory paralysis within 15–30 min (minimal local pain). (3) Haemotoxic (boomslang, vine snake) — delayed bleeding from gums/venepuncture sites hours to days later.',
          'Mark leading edge of swelling with a pen and time-stamp every 30–60 minutes to track progression (>2.5 cm/hr = rapid).'
        ],
        management: [
          'DO NOT apply a tourniquet, do NOT place restrictive bandages on head/neck/trunk, do NOT incise/squeeze wound, and do NOT suck venom.',
          'Remove rings, bangles, and tight clothing early. Clean with chlorhexidine 0.05%. Immobilise affected limb in a neutral splint.',
          'Pressure immobilisation (wide crepe bandage at sprained-ankle tension, from below bite to 10–15 cm proximal) ONLY for suspected neurotoxic bites (mamba/non-spitting cobra).',
          'Venom in eye (spitting cobra / rinkhals): Irrigate immediately for 15–20 minutes with water or 0.9% NaCl (may instil 1 drop tetracaine 1% for blepharospasm), then refer.',
          'Analgesia: Paracetamol (AVOID NSAIDs/aspirin due to antiplatelet & renal toxicity).',
          'Antivenom (hospital): Dose is the SAME for children and adults (neutralises injected venom volume, not patient weight). Polyvalent antivenom does NOT cover berg adder or stiletto snake. Indications: ANY neurotoxicity; OR severe progressive cytotoxicity (whole hand/foot <1h, knee/elbow <6h, whole limb <12h, progression >2.5 cm/h, airway threat, compartment syndrome).'
        ],
        redFlags: [
          'Unidentified snake: observe for 24 hours (asymptomatic at 6–8 hours usually harmless, EXCEPT boomslang/vine snake delayed coagulopathy).',
          'Prepare for anaphylaxis whenever antivenom is administered in hospital.'
        ],
        referral: [
          'Refer ALL confirmed or likely snakebites and all venom-in-eye exposures urgently.'
        ],
        hotlines: [
          'Poisons Information Helpline (24h): 0861 555 777',
          'SAVP Antivenom: (011) 386 6062 / 6063 / 6078 (After-hours: 071 680 9897)'
        ]
      },
      {
        id: 'phc-soft-tissue-glue',
        section: '21.3.7',
        category: 'trauma',
        title: 'Soft Tissue Lacerations & Tissue Glue (Adhesive)',
        keywords: 'laceration cut wound tissue glue adhesive histoacryl dermabond suture lidocaine local anaesthetic trauma forehead chin',
        summary: 'Tissue adhesive is ideal for clean, low-tension paediatric lacerations <4 cm (e.g. forehead/chin). NEVER use on bites, punctures, contaminated wounds, hands/feet/joints, or mucosa. Lidocaine plain max 3 mg/kg.',
        assessment: [
          'Check ABCDE first: paediatric minimum systolic BP floor = 70 + (2 × age in years). Children <2 years with major injury require admission.',
          'Assess neurovascular status, tendon function, foreign bodies (glass/gravel), and tetanus status before wound closure.'
        ],
        management: [
          'Tissue Adhesive (Glue) Indications: Clean, uncomplicated, linear, low-tension wounds <4 cm with easily apposed edges.',
          'Tissue Glue Contraindications (DO NOT USE): Bite wounds, puncture wounds, contaminated/infected wounds, high-tension areas (hands, feet, over joints), oral/mucous membranes, moist/hairy areas (axillae, perineum), hairline or vermilion lip border.',
          'Glue Technique: Achieve haemostasis first. Hold edges neatly apposed; apply 3 thin layers over the wound surface (not inside the wound); allow 2.5 minutes for full bond. No dressing needed; keep dry for 24h; adhesive sloughs naturally in 5–10 days.',
          'Local anaesthetic (if suturing): Lidocaine without adrenaline maximum dose = 3 mg/kg (do NOT exceed).'
        ],
        redFlags: [
          'Do NOT glue animal or human bites, deep punctures, or wounds over mobile joints.',
          'Check for occult non-accidental injury (NAI) if history does not match injury pattern or child is non-mobile.'
        ],
        referral: [
          'Deep lacerations involving nerves, tendons, arteries, joints, eyelids, vermilion border, or children <2 years with major trauma.'
        ]
      },
      {
        id: 'phc-choking-etat',
        section: '21.1.5 / 21.2.1.1',
        category: 'trauma',
        title: 'Choking (FBAO) & Rapid Paediatric ETAT Triage',
        keywords: 'choking fbao foreign body airway back blows chest thrusts abdominal thrusts heimlich etat emergency triage priority signs',
        summary: 'Infant <1y: 5 back blows + 5 chest thrusts (NO abdominal thrusts). Child ≥1y: 5 back blows + 5 abdominal thrusts. Use ETAT ABCD emergency signs for immediate resuscitation.',
        assessment: [
          'Effective cough (crying/speaking/loud cough) → encourage coughing and monitor closely; do NOT slap back.',
          'Ineffective/silent cough, cyanosis, inability to breathe → immediate FBAO relief.',
          'ETAT Emergency Signs (Immediate Rx): Obstructed airway/central cyanosis/severe respiratory distress; Cold hands + CRT >3s + weak fast pulse (shock); Coma/convulsing; Severe dehydration (lethargy, sunken eyes, very slow skin pinch).'
        ],
        management: [
          'Conscious Infant (<1 year): 5 firm back blows (head lower than chest, supported on forearm) alternating with 5 chest thrusts (2 fingers, lower sternum). NEVER perform abdominal thrusts in infants.',
          'Conscious Child (≥1 year): 5 back blows alternating with 5 abdominal thrusts (Heimlich manoeuvre).',
          'Unconscious / becomes unresponsive: Lay flat, call for help, open airway, look for visible object (remove ONLY if clearly seen — NO blind finger sweeps), start CPR (5 rescue breaths then 15:2 compressions).',
          'ETAT Priority Signs (3Ts & 3Ps + MOB): Tiny baby (<2 mo), Temperature (very high), Trauma; Pallor (severe), Poisoning, Pain (severe); Malnutrition (visible severe wasting/oedema), Oedema both feet, Burns/Restless/Irritable/Lethargic/Referral note.'
        ],
        redFlags: [
          'NEVER do blind finger sweeps (pushes object deeper into larynx).',
          'Every child who received abdominal thrusts requires medical review for occult abdominal injury.'
        ],
        referral: [
          'All children with persistent stridor/wheeze, suspected aspirated foreign body, or after abdominal thrusts/unconsciousness.'
        ]
      },
      {
        id: 'phc-burns-7cs',
        section: '21.3.2',
        category: 'trauma',
        title: 'Paediatric Burns — PHC 7Cs & Transfer Criteria',
        keywords: 'burn scald hot water kettle 7cs cool cling wrap tbsa inhalation transfer criteria blister',
        summary: 'Cool with cool running tap water for 20 min (within 3h). Never apply ice, butter, eggs, or toothpaste. Cover with clean cling wrap/moist gauze, give early analgesia, and refer >10% TBSA or special areas.',
        assessment: [
          'Assess airway for inhalation injury (singed nasal hairs, soot in mouth, hoarse voice, stridor, enclosed-space fire).',
          'Estimate %TBSA (child’s own palm + fingers ≈ 1% TBSA; do not count simple erythema) and depth.'
        ],
        management: [
          'The 7Cs: (1) Clothing/jewellery — remove carefully (do not peel adherent melted fabric). (2) Cooling — cool running tap water for 20 minutes (prevent hypothermia in small children; keep rest of body warm). (3) Cleaning — gentle 0.9% NaCl or chlorhexidine 0.05%. (4) Chemoprophylaxis — TT 0.5 mL IM if >5y; NO routine prophylactic systemic antibiotics. (5) Covering — loose clean plastic cling wrap (longitudinally, not tightly circumferential) or paraffin gauze. (6) Comforting — early analgesia (paracetamol + morphine if severe). (7) Criteria for referral + IV fluids (Ringer’s lactate if >10% TBSA).',
          'Small superficial minor burns (<5% TBSA, non-special area): keep clean, leave small intact blisters alone, dress with paraffin gauze, review in 48h.'
        ],
        redFlags: [
          'Immersion scald with sharp glove/stocking line, symmetrical buttock burns, or delayed presentation → assess for Non-Accidental Injury (NAI).',
          'Circumferential burns of limbs or chest risk compartment syndrome / restricted breathing.'
        ],
        referral: [
          'All paediatric burns >10% TBSA, all infants <1 year, full-thickness burns >5%.',
          'Burns to face, eyes, ears, hands, feet, genitalia/perineum, or across major joints.',
          'All circumferential, inhalation, electrical, chemical burns, or suspected NAI.'
        ]
      },
      {
        id: 'phc-poisoning-firstaid',
        section: '21.3.3',
        category: 'trauma',
        title: 'Paediatric Poisoning First-Aid, Charcoal & Antidotes',
        keywords: 'poisoning overdose ingestion paraffin kerosene bleach corrosive organophosphate amitriptyline paracetamol charcoal atropine naloxone',
        summary: 'Call Poisons Helpline 0861 555 777. Never induce vomiting. Activated charcoal 1 g/kg within 1h ONLY if airway protected and substance binds charcoal (NEVER for paraffin/corrosives/iron).',
        assessment: [
          'Stabilise ABCDE + check fingerprick glucose immediately (hypoglycaemia mimics many toxidromes).',
          'Identify substance, maximum possible dose ingested (count missing tablets/mL), and exact time of ingestion.'
        ],
        management: [
          'NEVER induce vomiting (no salt water, ipecac, or fingers in throat).',
          'Activated Charcoal: 1 g/kg PO (max 50 g) within 1 hour of significant ingestion ONLY if child is alert with protected airway. CONTRAINDICATED in: paraffin/hydrocarbons, strong acids/alkalis (corrosives), iron/lithium/heavy metals, alcohols, or decreased LOC.',
          'Paraffin / Hydrocarbon ingestion: Do NOT give charcoal or gastric lavage (aspiration pneumonitis risk). Observe ≥6h; CXR + SpO2 if coughing, tachypnoea, or fever.',
          'Organophosphate poisoning (SLUDGE + pinpoint pupils + bronchorrhoea): Decontaminate skin/clothes (wear gloves!), give Atropine 0.05 mg/kg IV/IM and double every 5 min until secretions dry.',
          'Opioid overdose (respiratory depression + pinpoint pupils): Naloxone 0.1 mg/kg IV/IM/IO.',
          'Paracetamol overdose: Toxic single ingestion ≥200 mg/kg in children (check 4-hour level in hospital for NAC).'
        ],
        redFlags: [
          'One tablet of sulfonylurea, TCA (amitriptyline), calcium-channel blocker, chloroquine, or camphor can be lethal in a toddler ("one pill can kill").'
        ],
        referral: [
          'Refer all symptomatic poisonings, toxic-dose ingestions, intentional self-harm, and any suspected paraffin pneumonitis.'
        ],
        hotlines: ['Poisons Information Helpline (24h): 0861 555 777']
      },
      {
        id: 'phc-child-sexual-assault',
        section: '21.3.6.2',
        category: 'trauma',
        title: 'Child Sexual Assault & Abuse (PEP, J88 & Form 22)',
        keywords: 'sexual assault rape child abuse nai form 22 j88 pep emergency contraception tanner childline thuthuzela',
        summary: 'Do NOT wash child before forensic exam. Offer HIV PEP within 72h, STI prophylaxis, Hepatitis B vaccination, and emergency contraception if Tanner ≥III. Mandatory Form 22 reporting.',
        assessment: [
          'Prioritise emotional safety, privacy, and medical stabilisation (bleeding/trauma).',
          'Preserve forensic evidence: advise caregiver/child NOT to bathe, wash, or change clothes before J88 / Thuthuzela Care Centre exam (within 72–96h).'
        ],
        management: [
          'HIV PEP: Start as soon as possible (within 72 hours of exposure) for 28 days (perform baseline HIV test first; do not delay starter pack while awaiting results).',
          'Emergency Contraception: Offer to adolescent girls at Tanner Stage ≥III (or post-menarche) presenting within 5 days (120 hours).',
          'STI prophylaxis & Hepatitis B: Age/weight-appropriate STI syndromic cover + Hepatitis B vaccine if unimmunised/unknown.',
          'Mandatory Statutory Reporting: Complete Form 22 (Children’s Act) to Social Development / designated child protection organisation and refer to Thuthuzela Care Centre / FCS unit.'
        ],
        redFlags: [
          'Never discharge a child back into an unsafe home — involve social worker / SAPS FCS immediately.',
          'Lice on eyelashes or anogenital warts/STIs in a young child require formal child protection assessment.'
        ],
        referral: [
          'Urgent referral to Thuthuzela Care Centre / designated forensic medical examiner (J88), social worker, and paediatric team.'
        ],
        hotlines: ['Childline South Africa (24h): 116 / 0800 055 555', 'GBV Command Centre: 0800 428 428']
      },
      {
        id: 'phc-impetigo-boils-cellulitis',
        section: '5.4.1–5.4.3',
        category: 'skin',
        title: 'Impetigo, Boils (Abscess) & Cellulitis',
        keywords: 'impetigo honey crust boil abscess furuncle cellulitis skin infection flucloxacillin cephalexin mupirocin povidone iodine',
        summary: 'Impetigo: soak off crusts, povidone-iodine/topical antiseptic for mild localised lesions; oral flucloxacillin/cephalexin if extensive. Fluctuant boil → I&D. Facial/periorbital cellulitis → urgent hospital referral.',
        assessment: [
          'Impetigo: golden/honey-coloured crusted plaques or bullae (Staph aureus / Group A Strep). Check for underlying scabies or eczema.',
          'Boil/abscess: distinguish indurated (not ready) vs fluctuant (ready for incision & drainage).',
          'Cellulitis: spreading erythema, warmth, tenderness, oedema; outline border with pen and check for systemic fever/toxicity.'
        ],
        management: [
          'Localised mild impetigo: Wash daily with soap & water, soak off crusts gently with warm 0.9% NaCl, apply povidone-iodine 10% cream/ointment. Trim nails; keep child home until 24–48h after starting treatment.',
          'Extensive/bullous impetigo or cellulitis: Oral Flucloxacillin (or Cephalexin if flucloxacillin suspension unpalatable/unavailable) × 5 days. Severe penicillin allergy: Azithromycin or Clindamycin per weight band.',
          'Fluctuant boil/abscess: Incision & drainage + saline packing (antibiotics ONLY if surrounding cellulitis, fever, immunocompromised, or facial danger triangle).'
        ],
        redFlags: [
          'Periorbital/orbital cellulitis, facial danger-triangle abscess, rapidly spreading erythema, crepitus, severe pain out of proportion (necrotising fasciitis), or systemic sepsis → urgent referral.'
        ],
        referral: [
          'All facial/periorbital cellulitis, systemically unwell children, neonates/young infants, deep abscesses, or failure to respond within 48h.'
        ]
      },
      {
        id: 'phc-tinea',
        section: '5.5.2',
        category: 'skin',
        title: 'Ringworm & Tinea (Capitis, Corporis & Pedis)',
        keywords: 'ringworm tinea capitis scalp kerion tinea corporis pedis athlete foot fungal griseofulvin clotrimazole',
        summary: 'Tinea capitis (scalp) ALWAYS requires oral antifungal therapy (topical creams alone do NOT penetrate hair shafts). Tinea corporis/pedis responds to topical clotrimazole 1% BD × 2–4 weeks.',
        assessment: [
          'Tinea capitis: scaly patchy alopecia, broken hairs ("black dots"), occipital lymphadenopathy, or boggy tender kerion.',
          'Tinea corporis: annular erythematous plaque with raised scaly active border and central clearing.'
        ],
        management: [
          'Tinea corporis / pedis: Clotrimazole 1% cream applied twice daily (extending 1–2 cm beyond border) for 2–4 weeks (continue 1 week after clearing). Avoid topical steroids alone (causes tinea incognito).',
          'Tinea capitis (scalp): Requires ORAL antifungal (e.g. Griseofulvin/terbinafine per local EML/doctor prescription) for 6–8 weeks + selenium sulphide shampoo to reduce spore shedding. Do NOT share combs, hats, or pillows.'
        ],
        redFlags: [
          'Kerion (boggy, pustular, tender scalp mass) is often misdiagnosed as a bacterial abscess — do NOT incise and drain; needs oral antifungal + doctor review.'
        ],
        referral: [
          'Tinea capitis needing doctor-prescribed oral therapy, kerion, extensive/refractory tinea, or immunocompromised child.'
        ]
      },
      {
        id: 'phc-head-lice',
        section: '5.7.1',
        category: 'skin',
        title: 'Head Lice & Eyelash Lice (Pediculosis)',
        keywords: 'head lice nits pediculosis permethrin comb eyelash lice pubic lice sexual abuse',
        summary: 'Permethrin 5% lotion + methodical fine-tooth wet combing every 5 days × 3 weeks. Never use household insect sprays. Eyelash lice in children → yellow petroleum jelly + REFER to exclude sexual abuse.',
        assessment: [
          'Head lice: itchy scalp, fixed white nits glued to hair shafts near scalp (unlike dandruff which brushes off easily), bite marks/excoriations at nape.',
          'Check for secondary impetigo from scratching.'
        ],
        management: [
          'Permethrin 5% lotion: Apply to towel-dried or dry hair, comb thoroughly until scalp covered. Divide into sections and comb out paralysed lice/nits with a fine lice comb (rinse comb in white bowl of hot water between strokes). Leave on up to 1 hour, then wash out with normal shampoo.',
          'Repeat every 5 days for 3 weeks to catch newly hatched nymphs. Treat close household contacts simultaneously.',
          'NEVER use commercial insect sprays (toxic). Lotions are toxic if swallowed; avoid eyes and broken skin.',
          'Eyelash / eyebrow lice: Apply YELLOW petroleum jelly (not white) to eyelid margins daily for 10 days to smother lice/nits — do not apply inside eye.'
        ],
        redFlags: [
          'Lice infestation of the eyelashes (Pthirus pubis) in children is a red flag for possible sexual abuse → mandatory referral.'
        ],
        referral: [
          'Eyelash lice in children (exclude suspected sexual abuse) or secondary infection not responding to treatment.'
        ]
      },
      {
        id: 'phc-scabies',
        section: '5.7.2',
        category: 'skin',
        title: 'Scabies (Paediatric Age-Specific Regimen)',
        keywords: 'scabies sarcoptes itch night burrows permethrin benzoyl benzoate benzyl benzoate palms soles baby',
        summary: 'Intense nocturnal itch + household contacts affected; in infants look on palms, soles & scalp. <6y: Permethrin 5% overnight (or diluted benzoyl benzoate). ≥6y: Benzoyl benzoate 25% or Permethrin 5%. Treat ALL close contacts simultaneously.',
        assessment: [
          'Intense pruritus worse at night; burrows in finger/toe webs, wrists, elbows, buttocks, axillae.',
          'In small babies: vesicles/pustules frequently involve palms, soles, and scalp.'
        ],
        management: [
          'General: Treat ALL close household contacts simultaneously even if asymptomatic. Cut nails short. Wash linen & underclothes in hot water; dry bedding in direct sunlight.',
          'Children <6 years: Permethrin 5% lotion undiluted to whole body (neck to feet; include scalp/face avoiding eyes/mouth in infants if affected), leave overnight (8–12h), wash off next morning.',
          'If Permethrin unavailable in <6 years: Benzoyl benzoate 25% lotion DILUTED — 0–1 year: 1 part lotion + 3 parts water (6%); 1–6 years: 1 part lotion + 1 part water (12.5%).',
          'Children ≥6 years & adults: Benzoyl benzoate 25% lotion OR Permethrin 5% lotion overnight (8–12h). May repeat after 1 week.',
          'Counsel family: Post-scabetic itching can persist 2–3 weeks after successful cure (does not mean treatment failed). Treat secondary impetigo separately.'
        ],
        redFlags: [
          'Both permethrin and benzoyl benzoate are toxic if swallowed; avoid eyes and open sores.',
          'Crusted (Norwegian) scabies in HIV/immunocompromised children requires hospital referral.'
        ],
        referral: [
          'Crusted scabies, infants with severe secondary sepsis/cellulitis, or treatment failure after verified household-wide treatment.'
        ]
      },
      {
        id: 'phc-sandworm',
        section: '5.7.3',
        category: 'skin',
        title: 'Sandworm (Cutaneous Larva Migrans)',
        keywords: 'sandworm creeping eruption cutaneous larva migrans ancylostoma braziliense hookworm beach soil albendazole',
        summary: 'Winding, intensely itchy serpiginous skin track from dog/cat hookworm larvae in soil/sand. Treat with oral Albendazole daily × 3 days (<2y: 200 mg; ≥2y: 400 mg) + chlorphenamine for itch.',
        assessment: [
          'Characteristic winding, thread-like raised erythematous trail (moves a few mm/day) on feet, legs, buttocks, or back after playing barefoot/sitting in soil or sand contaminated by dog/cat faeces.'
        ],
        management: [
          'Albendazole, oral: Children <2 years: 200 mg daily for 3 days. Children ≥2 years & adults: 400 mg daily for 3 days.',
          'Pruritus: Chlorphenamine 0.1 mg/kg/dose PO 6–8 hourly (≥2 years; sedating — often evening dose suffices). Calamine lotion for <2 years.',
          'Advise footwear on soil/sand and regular deworming of household dogs/cats.'
        ],
        redFlags: [
          'Watch for secondary bacterial impetigo/cellulitis from scratching.'
        ],
        referral: [
          'Failure to resolve after 3-day albendazole course or severe secondary cellulitis.'
        ]
      },
      {
        id: 'phc-nappy-rash-eczema',
        section: '5.8–5.9 / 5.10.4 / 5.12',
        category: 'skin',
        title: 'Nappy Rash, Atopic Eczema, Papular Urticaria & Molluscum',
        keywords: 'nappy rash diaper dermatitis candida zinc castor oil clotrimazole eczema atopic hydrocortisone papular urticaria molluscum warts',
        summary: 'Irritant nappy rash spares flexures → zinc & castor oil. If flexures involved → suspect Candida → clotrimazole 1% beneath zinc & castor oil. Refer if no improvement after 3 days.',
        assessment: [
          'Irritant nappy rash: convex surfaces in contact with nappy, SPARING skin folds/flexures.',
          'Candida nappy rash: beefy red, INVOLVING flexures, often with satellite papules/pustules.',
          'Atopic eczema: dry itchy flexural rash (cheeks/extensors in infants from ~3 mo); Papular urticaria: recurrent itchy insect-bite papules on exposed limbs; Molluscum: pearly umbilicated dome papules.'
        ],
        management: [
          'Nappy rash: Frequent nappy changes, avoid waterproof plastic pants, air-dry area. Apply Zinc & castor oil ointment after every nappy change.',
          'If flexures involved (Candida): Apply Clotrimazole 1% cream BENEATH zinc & castor oil ointment at every nappy change until resolved.',
          'Atopic eczema: Liberal bland emollient (aqueous cream as soap substitute + emulsifying ointment/petrolatum) + Hydrocortisone 1% cream BD to active flares. Avoid perfumed soaps; trim nails.',
          'Molluscum contagiosum: Benign, self-limiting (6–18 months); reassure and avoid squeezing/scratching (spreads via autoinoculation). Do not apply potent steroids.'
        ],
        redFlags: [
          'Weeping yellow crusts/punched-out vesicles on eczema → secondary bacterial infection or eczema herpeticum (urgent referral).',
          'Severe refractory nappy rash with diarrhoea/alopecia → consider zinc deficiency or Langerhans cell histiocytosis.'
        ],
        referral: [
          'Nappy rash with no improvement after 3 days; severe moist/weeping eczema or eczema not improving after 1 week; giant/extensive molluscum in HIV.'
        ]
      },
      {
        id: 'phc-aom-csom-oe',
        section: '19.4.1–19.4.3',
        category: 'ent-eye-dental',
        title: 'Acute Otitis Media (AOM), CSOM (Dry Mopping) & Otitis Externa',
        keywords: 'ear infection otitis media aom csom chronic discharging ear dry mopping wick otitis externa earache mastoiditis amoxicillin',
        summary: 'AOM: Amoxicillin 45 mg/kg/dose 12h × 5d. CSOM (discharge >2w): DRY MOPPING with cloth wick is the mainstay; oral antibiotics are ineffective; do NOT send ear pus swabs; exclude TB & HIV.',
        assessment: [
          'AOM: red bulging tympanic membrane with loss of light reflex, ear pain, fever (~50%), acute perforation. Mild redness or ear-rubbing alone are NOT reliable signs.',
          'CSOM: purulent ear discharge with perforated drum for >2 weeks. Always consider HIV and TB (if cough, weight loss, FTT).',
          'Otitis externa: pain on pulling pinna / tragal tenderness, oedematous canal.'
        ],
        management: [
          'AOM: Amoxicillin 45 mg/kg/dose PO 12-hourly × 5 days (review at Day 5; extend 5 days or switch to Amox/Clav if amoxicillin used in prior 30 days or poor response). Paracetamol for pain. Do NOT plug ear with cotton wool or instil unprescribed drops.',
          'CSOM (>2 weeks): Dry mopping is the single most important treatment — roll clean absorbent cloth/tissue into a wick, twist gently into ear canal, remove, repeat with fresh dry wick until wick comes out dry (3–4×/day). Do NOT send external canal pus swabs for routine MC+S or TB culture. Keep ear dry during bathing/swimming. Check HIV status.',
          'Otitis externa: Clean canal gently, keep dry, acetic acid 2% ear drops (only if drum intact).'
        ],
        redFlags: [
          'Painful swelling/tenderness behind the ear (mastoiditis), facial nerve palsy, neck stiffness, vomiting, or drowsiness → urgent hospital referral.'
        ],
        referral: [
          'Suspected mastoiditis or meningitis, all sick/toxic children, persistent CSOM not drying with proper dry mopping, or suspected hearing loss.'
        ]
      },
      {
        id: 'phc-tonsillitis-sinusitis',
        section: '19.5–19.6',
        category: 'ent-eye-dental',
        title: 'Acute Tonsillitis (ARF Prevention) & Bacterial Sinusitis',
        keywords: 'tonsillitis pharyngitis sore throat strep rheumatic fever arf benzathine penicillin sinusitis runny nose',
        summary: 'Treat bacterial tonsillitis in SA children (3–15y) aggressively with single-dose Benzathine Penicillin IM or 10-day oral penicillin/amoxicillin to prevent Acute Rheumatic Fever. Bacterial sinusitis is uncommon <5y.',
        assessment: [
          'Tonsillitis: fever, sore throat, enlarged inflamed tonsils with exudate, tender anterior cervical nodes, absence of cough/coryza.',
          'Acute bacterial sinusitis: deterioration of a common cold after 5–7 days, unilateral purulent nasal discharge, facial/sinus tenderness, headache. Rare <5 years (sinuses not yet developed).'
        ],
        management: [
          'Acute Tonsillitis (ARF prevention): Benzathine benzylpenicillin IM single dose (<30 kg: 600 000 IU; ≥30 kg: 1.2 MU) — preferred for guaranteed compliance — OR Phenoxymethylpenicillin / Amoxicillin PO for full 10 days. Severe penicillin allergy: Azithromycin 10 mg/kg daily × 3 days.',
          'Bacterial Sinusitis: Children ≤3y: Amoxicillin 45 mg/kg/dose 12h × 5d; >3y: Amoxicillin 500 mg 8h × 5d. Oxymetazoline nose drops max 5 days (avoid rebound congestion).',
          'Supportive: Paracetamol analgesia, warm saline gargles (older children), adequate oral fluids.'
        ],
        redFlags: [
          'Drooling, stridor, trismus, unilateral peritonsillar bulge/uvular deviation (quinsy), or inability to swallow fluids → urgent referral.',
          'Periorbital swelling with sinusitis → orbital cellulitis emergency.'
        ],
        referral: [
          'Peritonsillar abscess (quinsy), airway obstruction, inability to swallow, recurrent sinusitis (check HIV), or suspected ARF.'
        ]
      },
      {
        id: 'phc-eye-newborn-trauma',
        section: '18.1–18.3',
        category: 'ent-eye-dental',
        title: 'Conjunctivitis (incl. Newborn) & Eye Chemical Burn / Trauma',
        keywords: 'conjunctivitis pink eye sticky eye newborn ophthalmia neonatorum gonococcal chloramphenicol ceftriaxone eye chemical burn foreign body',
        summary: 'Newborn purulent conjunctivitis = emergency (0.9% NaCl washes 2–3h + Ceftriaxone 50 mg/kg IM stat + treat parents + refer). Chemical eye burn = irrigate immediately ≥20–30 min. NEVER use urine or breastmilk in eyes.',
        assessment: [
          'Newborn (<28d): distinguish mild sticky eye (S. aureus / blocked duct) vs profuse purulent discharge + swollen eyelids (N. gonorrhoeae — threatens corneal perforation & blindness).',
          'Older child: check visual acuity, pupil symmetry, corneal clarity (fluorescein if available), and photophobia/severe pain (corneal ulcer/uveitis).'
        ],
        management: [
          'Newborn sticky eye (no pus/swelling): Clean gently with clean damp swab + Chloramphenicol 1% eye ointment 6-hourly × 7 days.',
          'Newborn purulent discharge: 0.9% NaCl eye washes immediately then 2–3 hourly + Ceftriaxone 50 mg/kg IM stat (max 125 mg) + treat BOTH parents for gonorrhoea/chlamydia + refer urgently if swollen lids or corneal haze.',
          'Older child bacterial conjunctivitis: Chloramphenicol 1% eye ointment 6-hourly × 7 days. Advise handwashing, no sharing ointments, NEVER put urine or milk in eyes.',
          'Eye Chemical Burn (alkali/acid/venom): Irrigate IMMEDIATELY with copious water or 0.9% NaCl for 20–30 minutes (evert eyelids to flush trapped particles), then refer urgently.',
          'Penetrating eye injury / embedded FB: Do NOT pull out embedded object or press on globe; place rigid eye shield and refer immediately.'
        ],
        redFlags: [
          'Corneal haziness/opacity, severe eye pain, photophobia, reduced vision, unilateral red eye, hyphaema, or penetrating trauma → same-day ophthalmology referral.'
        ],
        referral: [
          'All newborn purulent conjunctivitis with swollen lids/corneal haze, suspected gonococcal conjunctivitis, chemical burns, penetrating trauma, or bacterial conjunctivitis not improving after 5 days.'
        ]
      },
      {
        id: 'phc-dental-teething-oral',
        section: '1.1–1.6',
        category: 'ent-eye-dental',
        title: 'Infant Teething, Oral Thrush, Oral Herpes & Dental Abscess',
        keywords: 'teething infant gum gel oral thrush candida nystatin herpes gingivostomatitis aphthous ulcer dental abscess toothache',
        summary: 'Teething: cold teething ring + paracetamol if distressed — NEVER use oral local anaesthetic gels in infants. Oral thrush: Nystatin drops after feeds. Herpetic gingivostomatitis: hydration + analgesia (watch dehydration).',
        assessment: [
          'Infant teething: mild gum swelling, drooling, chewing. High fever (>38.5°C), diarrhoea, or lethargy are NOT caused by teething — look for another infection!',
          'Oral thrush: white curdy plaques that bleed/leave erythematous base when scraped (consider HIV if persistent/recurrent beyond infancy).',
          'Herpetic gingivostomatitis: painful oral/gingival vesicles & ulcers + fever + refusal to drink.'
        ],
        management: [
          'Infant Teething (1.6): Clean cooled teething ring to chew; Paracetamol 10–15 mg/kg PO 6-hourly if distressed. DO NOT prescribe oral topical local anaesthetic gels (benzocaine/lidocaine risk methaemoglobinaemia/seizures/toxicity in infants).',
          'Oral Thrush (1.2): Nystatin oral suspension 100 000 IU (1 mL) 6-hourly after feeds (coat mouth) for 7 days; sterilise teats/dummies; treat maternal nipple thrush if breastfeeding.',
          'Oral Herpes / Aphthous Ulcers (1.4–1.5): Gentle oral hygiene, cool soft diet/fluids, Paracetamol for pain. Watch urine output closely.',
          'Dental Abscess (1.1.1): Analgesia + urgent dental referral for drainage/extraction. Add oral Amoxicillin (+ Metronidazole if severe/spreading) ONLY if facial swelling, fever, or systemic signs.'
        ],
        redFlags: [
          'Facial swelling spreading to floor of mouth (Ludwig angina) or periorbital region, trismus, fever, or inability to drink/dehydration → urgent hospital referral.'
        ],
        referral: [
          'All dental abscesses to dentist; spreading facial cellulitis, dehydrated child with oral herpes, or recurrent severe oral thrush (test HIV).'
        ]
      },
      {
        id: 'phc-worms-helminths',
        section: '2.11 / 3.2',
        category: 'gi-infections',
        title: 'Helminths (Pinworm, Roundworm, Hookworm, Tapeworm) & Deworming',
        keywords: 'worms helminths pinworm threadworm roundworm ascaris hookworm tapeworm mebendazole albendazole praziquantel deworming itchy bottom',
        summary: 'Routine & empiric deworming (roundworm/pinworm/hookworm): Albendazole single dose (1–2y: 200 mg; ≥2y: 400 mg) OR Mebendazole (1–2y: 100 mg 12h × 3d; >2y: 500 mg stat). Tapeworm requires Praziquantel (not killed by mebendazole/albendazole single dose).',
        assessment: [
          'Pinworm (Enterobius): intense perianal itching at night; treat whole household + repeat in 2 weeks.',
          'Roundworm (Ascaris): visible worm passed in stool/vomit; heavy burden can cause intestinal obstruction.',
          'Tapeworm (Taenia): flat white mobile segments in stool/underwear.'
        ],
        management: [
          'Non-tapeworm helminths (Ascaris, pinworm, hookworm, whipworm): Albendazole PO single dose — 1–2 years: 200 mg; ≥2 years: 400 mg. OR Mebendazole PO — 1–2 years: 100 mg 12-hourly × 3 days; >2 years: 500 mg single dose.',
          'Pinworm hygiene: Cut nails short, morning shower/wash perianal area, hot-wash bedding/pyjamas, treat entire household, repeat dose at 2 weeks.',
          'Tapeworm (2.11.1): Praziquantel / Niclosamide per PHC STG weight dosing (note: routine mebendazole/albendazole will NOT eradicate tapeworm).',
          'Routine PHC preventive schedule: 6-monthly deworming from 1–5 years + 6-monthly Vitamin A (6–11 mo: 100 000 IU; 12 mo–5y: 200 000 IU).'
        ],
        redFlags: [
          'Abdominal distension, bilious vomiting, severe colicky pain, or obstipation → suspect Ascaris bolus bowel obstruction (urgent surgical referral).'
        ],
        referral: [
          'Suspected bowel obstruction, severe anaemia/malnutrition, or persistent worms after appropriate therapy.'
        ]
      },
      {
        id: 'phc-gi-outpatient',
        section: '2.3 / 2.5.1 / 2.8 / 2.9.2',
        category: 'gi-infections',
        title: 'Infant GOR/GORD, Constipation, Anal Fissure & Persistent Diarrhoea',
        keywords: 'reflux gor gord possetting spitting up constipation anal fissure bleeding stool persistent diarrhoea sss sugar salt solution zinc vitamin a',
        summary: 'Happy spitter GOR needs reassurance only (no PPI). Constipation + painful bleeding → anal fissure (stool softener + sitz bath). Persistent diarrhoea (7–14d): SSS, Vitamin A, Zinc 10 mg/d × 14d, amasi/yoghurt & HIV check.',
        assessment: [
          'Physiological GOR ("happy spitter"): effortless regurgitation with normal weight gain and no distress. Red flags (bilious vomit, forceful projectile vomit at 3–6w, haematemesis, FTT, apnoea) → GORD / pyloric stenosis / surgical cause.',
          'Constipation / Anal fissure: hard infrequent stools, withholding posture, bright red streaks of blood on stool/wipe.',
          'Persistent diarrhoea: diarrhoea lasting 7–14 days — assess hydration, nutrition/MUAC, and HIV status.'
        ],
        management: [
          'Infant GOR: Reassure parents, avoid overfeeding, keep upright 20–30 min after feeds, avoid tobacco smoke exposure. Always sleep baby SUPINE on firm flat surface.',
          'Constipation & Anal Fissure: Increase dietary fibre & water, regular toilet sitting after meals, warm sitz baths for painful fissure, stool softener (lactulose) until soft painless stools established.',
          'Homemade Sugar-Salt Solution (SSS): ½ level 5 mL medicine measure salt + 8 level 5 mL measures sugar dissolved in 1 L boiled cooled water.',
          'Persistent Diarrhoea (7–14d): Prevent dehydration (ORS/SSS), continue breastfeeding (or replace cow’s milk with amasi/maas/yoghurt if replacement fed), small frequent meals (6×/day), Vitamin A stat + Elemental Zinc 10 mg/day × 14 days, review in 5 days.'
        ],
        redFlags: [
          'Bilious (green) vomiting, projectile non-bilious vomiting in 2–8w infant, abdominal distension, delayed meconium (>48h), or diarrhoea in infant <2 months → urgent referral.'
        ],
        referral: [
          'Persistent diarrhoea still present at 5-day follow-up, child <2 months, dehydration, malnutrition, or suspected surgical/organic constipation.'
        ]
      },
      {
        id: 'phc-tick-bite-exanthems',
        section: '10.2 / 10.8 / 10.10 / 10.12 / 10.14',
        category: 'gi-infections',
        title: 'Tick Bite Fever, Chickenpox, Measles, Mumps & Bilharzia',
        keywords: 'tick bite fever eschar rickettsia azithromycin doxycycline chickenpox varicella aspirin reye measles vitamin a mumps bilharzia schistosomiasis',
        summary: 'Tick bite fever (eschar + fever + headache + rash): <45 kg Azithromycin 10 mg/kg × 3d; ≥45 kg Doxycycline. Chickenpox: NEVER give aspirin <16y (Reye syndrome). Measles: notify immediately + Vitamin A × 2 days.',
        assessment: [
          'Tick Bite Fever (10.14): fever, severe headache, myalgia, regional lymphadenopathy, black necrotic ESCHAR at bite site (check scalp, groin, axillae, behind ears) ± maculopapular rash (including palms/soles).',
          'Chickenpox (10.2): intensely itchy crops of papules → vesicles ("dewdrop on rose petal") → crusts in different stages.',
          'Measles (10.8 — NOTIFIABLE): fever + generalised maculopapular rash + ≥1 of cough, coryza, conjunctivitis.',
          'Bilharzia (10.12): terminal painless haematuria after freshwater swimming in endemic SA areas (KZN, Limpopo, Mpumalanga, Eastern Cape).'
        ],
        management: [
          'Tick Bite Fever: Do NOT delay treatment waiting for serology! Children <45 kg: Azithromycin 10 mg/kg PO daily × 3 days (or Doxycycline in severe/older child per doctor). ≥45 kg & adults: Doxycycline 100 mg PO 12-hourly × 5–7 days.',
          'Chickenpox: Calamine lotion, trim nails, paracetamol for fever. NEVER give aspirin to children <16 years (Reye syndrome risk). Isolate until all vesicles crusted.',
          'Measles: Notify immediately, isolate, give Vitamin A on Day 1 & Day 2 (6–11 mo: 100 000 IU; ≥12 mo: 200 000 IU), treat complications (pneumonia, otitis, corneal ulcer).',
          'Mumps (10.10): Supportive analgesia + fluids; isolate 5 days from parotid swelling onset. Bilharzia: Praziquantel 40 mg/kg PO single dose.'
        ],
        redFlags: [
          'Tick bite fever with confusion, petechiae, jaundice, or shock → severe rickettsiosis (urgent hospital IV/doxycycline).',
          'Chickenpox in neonates, immunocompromised/HIV children, or with pneumonia/ataxia → urgent referral for IV aciclovir.'
        ],
        referral: [
          'Severe/complicated tick bite fever, measles with pneumonia/stridor/eye signs, immunocompromised chickenpox, or mumps meningitis/orchitis.'
        ]
      },
      {
        id: 'phc-epi-catchup-enuresis-pain',
        section: '13.1–13.6 / 8.9 / 20.1',
        category: 'outpatient',
        title: 'EPI-SA Catch-Up Rules, Nocturnal Enuresis (>5y) & Child Pain Scales',
        keywords: 'epi vaccine immunisation catch up missed dose contraindication cold chain aefi enuresis bedwetting urine dipstick pain r-flacc faces',
        summary: 'EPI Catch-up: NEVER restart an interrupted vaccine schedule; mild URTI/diarrhoea/low fever are NOT contraindications. Enuresis (>5y): urine dipstick on ALL, exclude DM/UTI/trauma, NO diapers or punishment.',
        assessment: [
          'EPI-SA Catch-Up (Ch. 13): Always check Road to Health Booklet (RtHB) at every visit. Minimum interval between doses of same antigen is 4 weeks. Never restart a series regardless of delay.',
          'Nocturnal Enuresis (8.9): Bedwetting in children >5 years. Differentiate monosymptomatic nocturnal enuresis vs daytime wetting/bladder dysfunction. Exclude diabetes mellitus, UTI, and physical/emotional trauma — do a URINE DIPSTICK on every child.',
          'Paediatric Pain Assessment (20.1): Use R-FLACC (Face, Legs, Activity, Cry, Consolability) for infants/preverbal/neurologically impaired children, and Revised Faces Pain Scale (FPS-R) for children ≥4 years.'
        ],
        management: [
          'EPI Non-Contraindications (VACCINATE AS NORMAL): Mild URTI/coryza, mild diarrhoea, low-grade fever (<38.5°C), malnutrition, stable HIV, family history of seizures, or current antibiotic use. Cold chain: strictly 2–8°C (never freeze DTaP/Hexaxim/HepB/PCV). Report all serious AEFIs.',
          'Enuresis General Measures: Motivate, counsel & reassure child and parents. Explicitly advise AGAINST punishment and scolding. Spread fluid intake evenly through the day. Diapers are NOT advised (lowers self-esteem).',
          'Paediatric Pain Ladder: Mild → Paracetamol 10–15 mg/kg 6h ± Ibuprofen (≥3 mo, well hydrated); Moderate/Severe → add oral/IV morphine per weight + non-pharmacological comfort (breastfeeding/sucrose in infants, distraction, parent presence).'
        ],
        redFlags: [
          'Secondary enuresis (previously dry >6 months) → actively exclude new-onset Type 1 Diabetes (polyuria/polydipsia), UTI, constipation, or child abuse/emotional trauma.'
        ],
        referral: [
          'Enuresis with suspected systemic illness, CKD, daytime incontinence/neurogenic bladder, or persistent distressing enuresis >7–8 years.'
        ]
      },
      {
        id: 'phc-sa-helplines',
        section: 'Front Matter (pp. lxi–lxii)',
        category: 'outpatient',
        title: 'Essential South African Paediatric Clinical Helplines (2024)',
        keywords: 'helpline hotline phone number poison nicd rabies antivenom savp childline hiv tb emergency contact',
        summary: 'Verified 24-hour South African clinical consultation & emergency numbers from the NDoH PHC STG & EML 8th Edition (2024).',
        assessment: [
          'Keep these numbers one tap away during casualty, clinic, and ward calls — especially for bites, envenomation, poisoning, rabies PEP, and child protection.'
        ],
        management: [
          'Poisons Information Helpline (24h National): 0861 555 777',
          'NICD Rabies & Outbreak Clinical Hotline (24h): 082 883 9920 / 062 204 6411',
          'SAVP Antivenom (Snake / Spider / Scorpion): (011) 386 6062 / 6063 / 6078 (After-hours: 071 680 9897)',
          'Childline South Africa (Child Abuse / Crisis, 24h): 116 or 0800 055 555',
          'National HIV & TB Healthcare Worker Hotline (MIC, UCT): 0800 212 506 / 021 406 6782',
          'Lifeline South Africa (24h Counselling): 0861 322 322',
          'GBV Command Centre (24h): 0800 428 428'
        ],
        redFlags: [
          'For acute snakebite, scorpion/spider envenomation, or uncertain Rabies Category 2/3 PEP, phone early while stabilising the child.'
        ],
        referral: [
          'Use these lines for immediate specialist guidance prior to or during inter-facility transfer.'
        ]
      }
    ]
  };
})();
