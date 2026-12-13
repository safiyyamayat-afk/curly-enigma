/* ============================================================================
 * MAYAT STUDY HUB v20.0 — NEUROLOGY DRUG TABLES & APLS 7th EDITION ADDITIONS
 * Appends Study Notes (Neurology & Emergency), 20 High-Yield MCQs, and 24 SRS
 * Flashcards directly into HUB_DB and HUB_CURATED on load.
 * ============================================================================ */
(function () {
  'use strict';

  const NEW_STUDY_NOTES = [
    {
      id: 'neuro-epilepsy-neurodev-drug-tables-kpc-2025',
      title: 'Epilepsy & Neurodevelopmental Clinic Drugs (KPC / KP Jan 25)',
      specialty_id: 'neurology',
      cross_tags: ['neurodevelopment', 'psychiatry', 'picu'],
      kind: 'study_notes',
      source_document: 'Drug Tables .pdf',
      num_pages: 4,
      jurisdiction: 'South Africa (KPC / KP Jan 25 — Prioritise SA STG where doses differ)',
      origin: 'source_verbatim',
      version: '20.0',
      last_clinical_review: '2026-12-13',
      status: 'active',
      pages: [
        {
          page: 1,
          heading: '1. First- & Second-Line Antiepileptic Drugs (Valproate, Carbamazepine, Levetiracetam, Topiramate, Lamotrigine, Phenobarbitone)',
          content: [
            '• **Sodium Valproate (Epilim)** — Broad spectrum (Inhibits Na+, activates Ca2+, elevates GABA).',
            '  - Formulations: CR Tab 200/300/500 mg (Q12H), Syrup 200 mg/5 mL (Q8H), Crushable tab (Q8H).',
            '  - Dose: Load 30 mg/kg stat; Start 20 mg/kg/day; Maint 20–30 mg/kg/day; Max 40 mg/kg/day (check level first; cap 600 mg BD / 1200 mg/24h).',
            '  - **Meropenem ICU Interaction:** Meropenem induces valproate metabolism — may need up to 60 mg/kg/day Q6H based on levels; takes 2 weeks off meropenem to normalise.',
            '  - Levels & Monitoring: Therapeutic 346–693 µmol/L (Toxic >1040 µmol/L). FBC Diff, U&E, LFT at 6 months then annually. Exclude liver dysfunction <2 years or suspected metabolic/mitochondrial disease.',
            '  - Key Side Effects & Cautions: Avoid <1 year & females of childbearing age (teratogenic). Weight gain, tremor, PALF/↑transaminases, idiosyncratic acute pancreatitis, pancytopenia.',
            '• **Carbamazepine (Tegretol / Degrenol state)** — Focal seizures ONLY (**exacerbates myoclonic & absence seizures**).',
            '  - Formulations: Tab 200/400 mg, Syrup 100 mg/5 mL. **Degrenol (state) is NOT controlled release — give Q8H** (Tegretol CR is Q12H).',
            '  - Dose: Start 5–7 mg/kg/day (+2.5–5 mg/kg/day q7d) → Maint 15–20 mg/kg/day (Max 600 mg BD / 1200 mg/day). Auto-induces own metabolism — start nocte → BD → TDS (lower AM, higher PM dose).',
            '  - Levels & Side Effects: Therapeutic 17–51 µmol/L (Toxic >63 µmol/L). STOP if rash (SJS — HLA risk in Asian ancestry). Diplopia, ataxia, hyponatraemia, ↑LFT, pancytopenia.',
            '• **Levetiracetam (Redilev)** — Broad spectrum (SV2A synaptic vesicles). Tabs 250/500 mg, Syrup 100 mg/mL.',
            '  - Neonates: Load 60 mg/kg → Start 40 mg/kg/day BD → Maint 40–60 mg/kg/day (Max 80 mg/kg/day).',
            '  - 1 mo–12 yr: Load 40 mg/kg → Start 20–40 mg/kg/day BD → Build 20→40→60 mg/kg (q5d outpt / q3d inpt) → Max 100 mg/kg/day or 3000 mg/day (1500 mg BD).',
            '  - **Renal & Behavioural Warning:** NEEDS RENAL DOSING! Acute/chronic RF & preteens/teens develop severe drowsiness, confusion, delirium, and psychosis with slow recovery.',
            '• **Topiramate (Topamax)** — Focal 2nd-line, drop attacks, refractory epilepsy, hydrocephalus (carbonic anhydrase inhibitor). Tabs 25/50/100 mg (**DO NOT crush, cut, or dissolve**).',
            '  - Dose: Start 0.5–1 mg/kg nocte → Build 1–3 mg/kg/wk (max 25 mg/24h nocte) → Maint 5–10 mg/kg/day BD (Max 200 mg BD).',
            '  - Key Side Effects: Cognitive & speech slowing (avoid in brighter verbal kids; good for severe ID/non-verbal), ↓appetite, teratogenic.',
            '• **Lamotrigine (Lamictin / Epitec / Lamorola)** — Broad-spectrum 2nd-line, Lennox-Gastaut (may worsen myoclonic/drops). Tabs 25/50/100 mg.',
            '  - Monotherapy / Enzyme Inducer: Start 0.5 mg/kg/day BD → +0.5 mg/kg/day q2wk → Maint 5–8 mg/kg/day BD (Max 200 mg/day).',
            '  - **With Valproate:** Start 0.2 mg/kg/day BD → +0.2 mg/kg/day q2wk → Maint 1–5 mg/kg/day BD (build slowly to prevent severe rash/SJS).',
            '• **Phenobarbitone** — Mainly neonatal seizures (not good for absences). Tab 30 mg. Load 20–40 mg/kg (neonates 40) → Maint 3.5–5 mg/kg nocte (or BD). C/I: porphyria.'
          ].join('\n')
        },
        {
          page: 2,
          heading: '2. Infantile Spasms & Benzodiazepine Bridging Drugs (Vigabatrin, Prednisolone, Clobazam, Clonazepam)',
          content: [
            '• **Vigabatrin (Sabril)** — Infantile spasms, TSC, resistant focal epilepsy (GABA transaminase inhibitor). Tab 500 mg.',
            '  - Dose: Day 1: 50 mg/kg/day → Day 2: 100 mg/kg/day → Day 3: 150 mg/kg/day (target 120–150; max 150–200 mg/kg/day; >50 kg: 2–3 g/day).',
            '  - Timing: Usually start 1–2 weeks after steroids (go slower q3d if already floppy or combined with steroids).',
            '  - Side Effects: Reversible basal ganglia hyperintensities (hypotonia, chorea, dystonia — treat dystonia with diazepam/clonidine); **IRREVERSIBLE peripheral visual field constriction** → mandatory 6-monthly Ophthalmology review.',
            '• **Prednisone / Prednisolone (Aspelone)** — Infantile Spasms (Prednisolone has better CNS penetration). Tab 5 mg, Syrup 3 mg/mL.',
            '  - Dose: 2 mg/kg/dose Q6H (max 15 mg/dose or 60 mg/24h) for 14 days → wean every 3 days: 15 mg Q8H (3d) → 15 mg Q12H (3d) → 15 mg daily (3d) → 10 mg daily (3d) → 5 mg daily (3d) → stop.',
            '  - **Mandatory Co-Prescribing:** ALL patients get Omeprazole (Losec) + Vitamin D 800 IU daily! Monitor BP & blood glucose; repeat EEG at 1 week (if hypsarrhythmia persists → add Vigabatrin).',
            '• **Clobazam (Urbanol)** — Bridging while titrating Lamotrigine; febrile seizure rescue/prevention. Tabs 5/10/20 mg.',
            '  - Dose: Start 0.2 mg/kg nocte → build after 5–7d into BD (higher PM, lower AM) → Max 1 mg/kg/day (absolute cap 30 mg/24h). Adjust in liver failure; watch for paradoxical agitation in ADHD.',
            '• **Clonazepam (Rivotril)** — Myoclonic jerks, startle myoclonus, dystonia (CP), holding drug. Tabs 0.5/1/2 mg (1 mg scores cleanly into quarters).',
            '  - Dose: Start 0.01–0.03 mg/kg/day (2–3 div) → Maint 0.1 mg/kg/day TDS (Max 0.2 mg/kg/day). SE: sedation, salivation. C/I: myasthenia gravis, sleep apnoea.'
          ].join('\n')
        },
        {
          page: 3,
          heading: '3. Antipsychotics, ADHD Medications & Spasticity/Movement Agents',
          content: [
            '• **Risperidone (Risperdal)** — Disruptive behaviour with subaverage IQ, conduct disorder, poor sleep. Tabs 0.5/1/2 mg, Syrup 1 mg/mL.',
            '  - Dose: Start 0.02 mg/kg/day → Maint 0.02–0.06 mg/kg/day (nocte or BD). Day 1–2: 0.01 → Day 3–7: 0.02 → Day 8–14: 0.04 → Day 15+: 0.06 mg/kg OD (full 10–60 kg mL & drops table in Dosing Calculator!).',
            '  - Monitoring: Interacts with ARVs & TB Rx. Check weight/BMI, BP, HGT every visit if ↑BMI. SE: EPS/dystonia, tardive dyskinesia, paradoxical agitation.',
            '• **Olanzapine (Zyprexa)** — Alternative to Risperidone (do NOT combine with Risperidone; works well with Ritalin), post-op delirium, last-resort dystonia.',
            '  - Dose: Start 2.5 mg daily (0.2–0.5 mg/kg/day) → Max <10 kg: 7.5 mg/d | 10–20 kg: 10 mg/d | >20 kg: 20 mg/d. SE: orthostatic hypotension, metabolic syndrome, ↑ALT, ↓seizure threshold.',
            '• **Aripiprazole** — ASD irritability, psychosis, Tourette’s/tics. Start 2 mg daily × 7d → +5 mg weekly+ → Max 20 mg daily. Drop dose if on Fluoxetine; extensive CYP interactions; ↑AST/ALT, akathisia, prolonged QT.',
            '• **Methylphenidate (Ritalin SA/LA, Concerta/Neucon)** — ADHD & Narcolepsy (**Start ONLY if >6 years AND >20 kg**).',
            '  - SA: 5 mg OD–BD (+5–10 mg weekly) or 0.25 mg/kg doubled weekly to 2 mg/kg (Max SA 60 mg/day; SR 54 mg [6–12y] / 72 mg [13–18y]). PR tabs CANNOT be crushed/cut/chewed; LA capsules can be sprinkled on yoghurt/apple sauce.',
            '  - Conversion: 5 mg Q8–12H → 18 mg PR | 10 mg → 36 mg PR | 15 mg → 54 mg PR | 20 mg → 72 mg PR.',
            '  - C/I: MAOIs, SSRIs (serotonin syndrome), glaucoma, CVD/prolonged QTc/arrhythmias/HTN, hyperthyroidism, psychosis. Evening rebound sleeplessness → trial small SA dose ~20h00.',
            '• **Atomoxetine (Strattera)** — Non-stimulant ADHD (swallow whole). <70 kg: Start 0.5 mg/kg/day × 7d → Maint 1.2 mg/kg/day (>70 kg: 40 → 80 mg/day). C/I: MAOIs, CVD/prolonged QTc, glaucoma.',
            '• **Baclofen** — Skeletal muscle spasticity. Start 0.3 mg/kg/day TDS → Maint 0.75–1.5 mg/kg/day (Max 1.5–1.7 mg/kg/24h). ALWAYS taper gradually over 1–2 weeks to prevent withdrawal.',
            '• **Clonidine (Menograine)** — Dystonia, tics, movement disorders, post-op pain/sedation, delirium. Start 1 mcg/kg/dose nocte (0.5 mcg/kg in bigger kids) → BD/TDS (delirium up to 4 mcg/kg/dose; higher PM dose). SE: bradycardia, hypotension. C/I: porphyria.'
          ].join('\n')
        }
      ]
    },
    {
      id: 'apls-7e-paediatric-emergencies-summary',
      title: 'APLS 7th Edition Paediatric Emergency Algorithms (2023 / 2024)',
      specialty_id: 'emergency',
      cross_tags: ['cardiology', 'neurology', 'picu', 'infectious-diseases', 'surgery'],
      kind: 'study_notes',
      source_document: 'APLS 7th Edition Algorithms (9 PDFs)',
      num_pages: 2,
      jurisdiction: 'APLS 7th Edition (Cross-Referenced with SA Paediatric STG & Bara PICU)',
      origin: 'source_verbatim',
      version: '20.0',
      last_clinical_review: '2026-12-13',
      status: 'active',
      pages: [
        {
          page: 1,
          heading: '1. Structured Approach, Arrhythmias (VF/pVT, VT, SVT) & Traumatic Cardiac Arrest',
          content: [
            '• **Structured Approach:** Prepare → IMMEDIATE (Primary survey ABCDE + Resuscitation) → FOCUSED (Secondary survey + Emergency treatment) → DETAILED REVIEW (Reassessment + Continuing stabilisation) → Transfer to definitive care.',
            '• **VF / Pulseless VT:** Shock **4 J/kg** → 2 min CPR → **Adrenaline 10 mcg/kg IV/IO** after 3rd shock then every alternate shock → **Amiodarone 5 mg/kg IV/IO** after 3rd and 5th shocks ONLY. Post-ROSC: SpO2 94–98%, normal PaCO2, avoid hypotension, TTM, glucose control.',
            '• **VT with Pulse:** Shock present (or no quick access) → Sedation/analgesia → Synchronised shock **1 J/kg → 2 J/kg → 4 J/kg** (+ expert advice/amiodarone). No shock + quick vascular access → **Amiodarone 5 mg/kg over 20 minutes** + expert advice.',
            '• **SVT (July 2024 Update):** Shock present → Vagal manoeuvre ONLY if no delay → Priority is **synchronised cardioversion (1 → 2 → 4 J/kg)**; give Adenosine only if defib not immediately available. No shock → Vagal manoeuvre → **Adenosine 100 mcg/kg (max 6 mg) → 2 min → 200 mcg/kg (max 12 mg) → 2 min → 300 mcg/kg (max 12 mg)** → expert advice/amiodarone.',
            '• **Traumatic Cardiac Arrest:** If traumatic cause LIKELY, **prioritise immediate life-saving interventions OVER chest compressions & defibrillation**: external haemorrhage control, oxygenation/ventilation, bilateral thoracostomies, massive haemorrhage protocol + warmed blood products, pelvic binder, surgical consultant. Consider **clamshell thoracotomy** if signs of life within preceding 10 minutes (especially penetrating trauma).'
          ].join('\n')
        },
        {
          page: 2,
          heading: '2. Status Epilepticus, Spinal Clearance, ASIA Dermatomes & Paediatric Sepsis Six',
          content: [
            '• **Status Epilepticus (APLS 7e):** Check ABCDE & **never forget glucose**.',
            '  - Step 1 (5 min) & Step 2 (10 min): Max **2 total benzodiazepine doses** (pre-hospital doses COUNT!): IV/IO Lorazepam 0.1 mg/kg (max 4 mg) OR IV/IO Midazolam 0.15 mg/kg (max 10 mg); if no access: Buccal/IN Midazolam ~0.3 mg/kg (max 10 mg) OR Rectal Diazepam ~0.5 mg/kg (max 20 mg).',
            '  - Step 3 (15 min): **Levetiracetam 40 mg/kg IV/IO (max 3 g) over 5 minutes**. *(SA STG Note: Prioritise SA STG local pathway [Phenytoin/Phenobarbitone/Levetiracetam per hospital availability] while knowing APLS 7e puts Levetiracetam at Step 3.)*',
            '  - Step 4 (10 min post-infusion; anaesthetic team MUST be present): If not ready for immediate RSI → **Phenytoin 20 mg/kg IV/IO (max 2 g) over 20 min** (or **Phenobarbitone 20 mg/kg [max 1 g] over 20 min** if already on phenytoin). Ongoing → **RSI** (Ketamine 1–2 mg/kg OR Thiopental 3–5 mg/kg OR Propofol).',
            '• **Spinal Clearance:** Maintain restriction until senior clearance. High-risk (GCS <13, intubated, focal neuro signs, paraesthesia) → CT C-spine. Dangerous mechanism (fall >1 m or >5 stairs, axial load, high-speed/rollover/ejection MVC, bike/horse) → C-spine imaging (MR/CT if focal signs; 3-view X-rays if none). Safe to test ROM → must actively rotate **45° left AND right** to clear clinically.',
            '• **ASIA Spinal Cord Injury (ISNCSCI):** Key myotomes C5–T1 (elbow flexors, wrist extensors, elbow extensors, finger flexors, little-finger abductors) & L2–S1 (hip flexors, knee extensors, ankle dorsiflexors, long toe extensors, ankle plantar flexors). AIS: A Complete | B Sensory Incomplete | C Motor Incomplete (<½ ≥3/5) | D Motor Incomplete (≥½ ≥3/5) | E Normal.',
            '• **Paediatric Sepsis Six (1-Hour Bundle for Red Flag):** (1) ST4+/Registrar attends & call Consultant; (2) O2 if SpO2 <92% or shock; (3) IV/IO access + bloods (cultures, VBG, glucose, lactate, FBC, U&E, LFT, CRP, clotting); (4) IV/IO max-dose broad-spectrum antibiotics; (5) IV/IO fluid bolus **10 mL/kg** if lactate >2 mmol/L (call PICU if >4 mmol/L); (6) Consider **inotropes** if physiology not restored after ≥20 mL/kg (10 mL/kg in neonates). *(SA STG Note: Strictly 10 mL/kg cautious fluid in SAM/severe anaemia.)*'
          ].join('\n')
        }
      ]
    }
  ];

  const NEW_MCQS = [
    {
      id: 'v20-neuro-q001',
      specialty_id: 'neurology',
      subspecialty: 'Epilepsy & Neurodevelopmental Clinic',
      section: 'Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25)',
      source_document: 'Drug Tables .pdf',
      source_question_number: 1,
      source_page: 1,
      stem: 'A 4-year-old child with well-controlled generalised epilepsy on Sodium Valproate (Epilim) 25 mg/kg/day is admitted to PICU with nosocomial sepsis and started on IV Meropenem. Forty-eight hours later she develops breakthrough cluster seizures. What is the pharmacological mechanism and expected management?',
      options: [
        { key: 'A', text: 'Meropenem induces valproate metabolism causing subtherapeutic levels; may need up to 60 mg/kg/day Q6H guided by levels (takes ~2 weeks to normalise after stopping meropenem).', is_correct: true, explanation: 'Carbapenems (especially meropenem) markedly drop valproate levels by inducing metabolism/inhibiting acylpeptide hydrolase; the Epilepsy Clinic Drug Table notes ICU kids on meropenem may require up to 60 mg/kg/day Q6H based on levels, taking 2 weeks off meropenem to normalise.' },
        { key: 'B', text: 'Meropenem inhibits valproate clearance causing acute valproate toxicity (>1040 µmol/L); withhold Epilim immediately.', is_correct: false, explanation: 'Meropenem causes a precipitous DROP in valproate concentration, not toxicity.' },
        { key: 'C', text: 'Meropenem displaces valproate from albumin without altering free levels; no dose change is needed.', is_correct: false, explanation: 'Meropenem causes clinically significant subtherapeutic valproate levels and breakthrough seizures.' },
        { key: 'D', text: 'Switch immediately to Carbamazepine as it has no interaction with carbapenems and treats all generalised seizures.', is_correct: false, explanation: 'Carbamazepine exacerbates myoclonic and absence seizures and is for focal seizures.' }
      ],
      correct_key: 'A',
      explanation_correct: 'Meropenem induces valproate metabolism causing rapid subtherapeutic levels; depending on levels, doses may need to be pushed up to 60 mg/kg/day Q6H (or an alternative AED added), and enzyme induction takes ~2 weeks to normalise after stopping meropenem.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-neuro-q002',
      specialty_id: 'neurology',
      subspecialty: 'Epilepsy & Neurodevelopmental Clinic',
      section: 'Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25)',
      source_document: 'Drug Tables .pdf',
      source_question_number: 2,
      source_page: 1,
      stem: 'A 7-year-old boy on state-supplied Degrenol (Carbamazepine) tablets 12-hourly has breakthrough focal seizures. Which prescribing detail from the SA Epilepsy Clinic Drug Table is most accurate?',
      options: [
        { key: 'A', text: 'Degrenol is NOT controlled release and should be given 8-hourly if uncontrolled; Carbamazepine also exacerbates myoclonic and absence seizures.', is_correct: true, explanation: 'Unlike Tegretol CR (Q12H), state-supplied Degrenol tablets are NOT controlled release and require Q8H dosing if uncontrolled. Carbamazepine is strictly for focal seizures and exacerbates myoclonic and absence seizures.' },
        { key: 'B', text: 'Degrenol is a sustained-release formulation that should only be given once daily nocte.', is_correct: false, explanation: 'Degrenol is immediate-release, not controlled release.' },
        { key: 'C', text: 'Carbamazepine is first-line for juvenile myoclonic epilepsy and childhood absence epilepsy.', is_correct: false, explanation: 'Carbamazepine exacerbates myoclonic and absence seizures.' },
        { key: 'D', text: 'Because Carbamazepine inhibits its own metabolism, start at the maximum dose of 20 mg/kg/day.', is_correct: false, explanation: 'Carbamazepine AUTO-INDUCES its own metabolism, so it must be built slowly (start 5–7 mg/kg/day) to avoid early drowsiness/ataxia.' }
      ],
      correct_key: 'A',
      explanation_correct: 'State-supplied Degrenol tablets are NOT controlled release and should be moved to 8-hourly dosing if seizures remain uncontrolled at 12-hourly intervals. Carbamazepine auto-induces its metabolism and exacerbates myoclonic and absence seizures.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-neuro-q003',
      specialty_id: 'neurology',
      subspecialty: 'Epilepsy & Neurodevelopmental Clinic',
      section: 'Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25)',
      source_document: 'Drug Tables .pdf',
      source_question_number: 3,
      source_page: 2,
      stem: 'A 14-year-old girl with chronic kidney disease (eGFR 28 mL/min) is started on standard-dose Levetiracetam (Redilev) 60 mg/kg/day. Five days later she becomes markedly drowsy, confused, delirious, and agitated with visual hallucinations. Which statement best explains this presentation?',
      options: [
        { key: 'A', text: 'Levetiracetam requires renal dose adjustment; patients with renal failure and preteens/teens are prone to severe drowsiness, confusion, delirium, and psychosis with prolonged recovery.', is_correct: true, explanation: 'Levetiracetam is renally excreted and requires renal dosing; both renal impairment and older children/adolescents carry high risk of severe neuropsychiatric toxicity (drowsiness, confusion, delirium, psychosis) with slow recovery.' },
        { key: 'B', text: 'Levetiracetam is 100% hepatically metabolised and never requires renal dose adjustment.', is_correct: false, explanation: 'Levetiracetam is predominantly renally cleared and strictly requires renal dose adjustment.' },
        { key: 'C', text: 'Younger infants tolerate Levetiracetam much worse than adolescents.', is_correct: false, explanation: 'Younger children tolerate Levetiracetam better than older kids/teens.' },
        { key: 'D', text: 'The loading dose in neonates is lower (20 mg/kg) than in older children (60 mg/kg).', is_correct: false, explanation: 'In the Epilepsy Clinic Table, neonates load at 60 mg/kg vs 40 mg/kg in 1 month–12 years.' }
      ],
      correct_key: 'A',
      explanation_correct: 'Levetiracetam requires renal dosing; patients with acute/chronic renal failure and preteens/teens can become profoundly drowsy, confused, delirious, and psychotic, taking a long time to recover.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-neuro-q004',
      specialty_id: 'neurology',
      subspecialty: 'Epilepsy & Neurodevelopmental Clinic',
      section: 'Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25)',
      source_document: 'Drug Tables .pdf',
      source_question_number: 4,
      source_page: 2,
      stem: 'Which antiepileptic drug is a carbonic anhydrase inhibitor (useful in children with hydrocephalus and drop attacks), MUST NOT be crushed, cut, or dissolved, and should be avoided in brighter verbal children due to cognitive and speech slowing?',
      options: [
        { key: 'A', text: 'Topiramate (Topamax)', is_correct: true, explanation: 'Topiramate inhibits Na+ channels, enhances GABA, and inhibits carbonic anhydrase (helpful in hydrocephalus and drop attacks). Tablets (25/50/100 mg) must NOT be crushed/cut/dissolved, and it causes marked speech/cognitive slowing and appetite loss.' },
        { key: 'B', text: 'Lamotrigine (Lamictin)', is_correct: false, explanation: 'Lamotrigine is a Na+ channel blocker; its major caution is slow titration to prevent rash/SJS.' },
        { key: 'C', text: 'Clobazam (Urbanol)', is_correct: false, explanation: 'Clobazam is a 1,5-benzodiazepine used for bridging and febrile seizure rescue.' },
        { key: 'D', text: 'Vigabatrin (Sabril)', is_correct: false, explanation: 'Vigabatrin is a GABA transaminase inhibitor used for infantile spasms/TSC.' }
      ],
      correct_key: 'A',
      explanation_correct: 'Topiramate (Topamax) is a carbonic anhydrase inhibitor useful for drop attacks, refractory seizures, and hydrocephalus; tablets must not be crushed, cut, or dissolved, and it commonly slows speech and concentration.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-neuro-q005',
      specialty_id: 'neurology',
      subspecialty: 'Epilepsy & Neurodevelopmental Clinic',
      section: 'Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25)',
      source_document: 'Drug Tables .pdf',
      source_question_number: 5,
      source_page: 3,
      stem: 'A 6-year-old boy with Lennox-Gastaut syndrome already taking Sodium Valproate is being initiated on adjunctive Lamotrigine (Lamictin). What is the correct starting dose and titration schedule?',
      options: [
        { key: 'A', text: 'Start 0.2 mg/kg/day in 2 divided doses, increasing by 0.2 mg/kg/day every 2 weeks toward 1–5 mg/kg/day.', is_correct: true, explanation: 'Because Valproate inhibits Lamotrigine glucuronidation, the starting dose is 0.2 mg/kg/day BD (+0.2 mg/kg/day every 2 weeks; maintenance 1–5 mg/kg/day) — less than half the monotherapy/enzyme-inducer dose (0.5 mg/kg/day) — to prevent severe rash/SJS.' },
        { key: 'B', text: 'Start 0.5 mg/kg/day in 2 divided doses, increasing by 0.5 mg/kg/day every week toward 5–8 mg/kg/day.', is_correct: false, explanation: '0.5 mg/kg/day q2wk (maint 5–8 mg/kg/day) is for monotherapy or with enzyme inducers (e.g. carbamazepine/phenytoin), NOT with valproate.' },
        { key: 'C', text: 'Load with 5 mg/kg/day stat because Valproate induces Lamotrigine clearance.', is_correct: false, explanation: 'Valproate INHIBITS Lamotrigine clearance; rapid loading causes life-threatening SJS/TEN.' },
        { key: 'D', text: 'Lamotrigine is strictly contraindicated with Valproate.', is_correct: false, explanation: 'Lamotrigine + Valproate is a synergistic combination when titrated slowly at 0.2 mg/kg/day.' }
      ],
      correct_key: 'A',
      explanation_correct: 'With concomitant Valproate (regardless of other drugs), Lamotrigine starts at 0.2 mg/kg/day in 2 divided doses, building by 0.2 mg/kg/day every 2 weeks to a maintenance of 1–5 mg/kg/day to prevent rash/SJS.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-neuro-q006',
      specialty_id: 'neurology',
      subspecialty: 'Epilepsy & Neurodevelopmental Clinic',
      section: 'Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25)',
      source_document: 'Drug Tables .pdf',
      source_question_number: 6,
      source_page: 4,
      stem: 'A 7-month-old infant with Infantile Spasms and hypsarrhythmia is started on the high-dose Prednisolone protocol (2 mg/kg/dose Q6H, max 15 mg/dose for 14 days). Which mandatory co-prescriptions and follow-up plan are required?',
      options: [
        { key: 'A', text: 'Omeprazole (Losec) + Vitamin D 800 IU daily, BP/glucose monitoring, repeat EEG after 1 week (add Vigabatrin if hypsarrhythmia persists), and 3-day stepwise wean after 14 days.', is_correct: true, explanation: 'All infants on high-dose steroids for infantile spasms receive Losec + Vitamin D 800 IU daily, BP & glucose monitoring, repeat EEG at 1 week to assess resolution of hypsarrhythmia (add Vigabatrin if unresolved), and a structured wean every 3 days after 14 days.' },
        { key: 'B', text: 'Abruptly stop Prednisolone on Day 14 without weaning to prevent adrenal suppression.', is_correct: false, explanation: 'High-dose steroids for 14 days cause adrenal suppression and MUST be weaned every 3 days (TDS → BD → Daily → 10 mg → 5 mg → stop).' },
        { key: 'C', text: 'Start Vigabatrin on Day 1 at 200 mg/kg/day without ophthalmology follow-up.', is_correct: false, explanation: 'Vigabatrin is escalated 50→100→150 mg/kg/day (usually 1–2 weeks after steroids to reduce basal ganglia hyperintensity risk) and requires 6-monthly ophthalmology review for irreversible peripheral visual field defects.' },
        { key: 'D', text: 'Give Carbamazepine first-line as it resolves hypsarrhythmia faster than steroids.', is_correct: false, explanation: 'Carbamazepine is ineffective and can worsen infantile spasms.' }
      ],
      correct_key: 'A',
      explanation_correct: 'High-dose Prednisolone (2 mg/kg Q6H, max 15 mg/dose or 60 mg/24h for 14 days, then weaned q3d) requires Omeprazole (Losec) + Vitamin D 800 IU daily, BP & sugar checks, and a repeat EEG at 1 week to decide if Vigabatrin is needed.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-neuro-q007',
      specialty_id: 'neurology',
      subspecialty: 'Epilepsy & Neurodevelopmental Clinic',
      section: 'Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25)',
      source_document: 'Drug Tables .pdf',
      source_question_number: 7,
      source_page: 4,
      stem: 'A 9-month-old infant with Tuberous Sclerosis Complex receiving Vigabatrin (Sabril) 150 mg/kg/day becomes acutely floppy, lethargic, and develops dystonic posturing. Which two adverse effects of Vigabatrin must every paediatric registrar recognise?',
      options: [
        { key: 'A', text: 'Reversible basal ganglia hyperintensities (causing hypotonia, chorea, dystonia — decrease dose & treat dystonia with diazepam/clonidine) AND irreversible peripheral visual field constriction (needs 6-monthly ophthalmology review).', is_correct: true, explanation: 'Vigabatrin causes reversible MRI basal ganglia hyperintensities (hypotonia, lethargy, chorea, dystonia — especially when combined with steroids) and irreversible peripheral retinopathy/visual field constriction requiring 6-monthly ophthalmology reviews.' },
        { key: 'B', text: 'Irreversible cerebellar atrophy and acute renal tubular necrosis.', is_correct: false, explanation: 'Vigabatrin’s signature toxicities are reversible basal ganglia changes and irreversible peripheral visual field defects.' },
        { key: 'C', text: 'Stevens-Johnson syndrome and reversible optic neuritis only.', is_correct: false, explanation: 'Vigabatrin retinopathy/visual field constriction is IRREVERSIBLE.' },
        { key: 'D', text: 'Hyponatraemia and severe gingival hyperplasia.', is_correct: false, explanation: 'Hyponatraemia is typical of carbamazepine; gingival hyperplasia is typical of phenytoin.' }
      ],
      correct_key: 'A',
      explanation_correct: 'Vigabatrin causes reversible basal ganglia hyperintensities (hypotonia, chorea, dystonia — manage by reducing dose and using diazepam/clonidine) and irreversible peripheral visual field defects requiring 6-monthly ophthalmology review.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-neuro-q008',
      specialty_id: 'neurodevelopment',
      subspecialty: 'ADHD & Child Psychiatry',
      section: 'Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25)',
      source_document: 'Drug Tables .pdf',
      source_question_number: 8,
      source_page: 7,
      stem: 'A 9-year-old boy (28 kg) with ADHD is well controlled on Methylphenidate (Ritalin SA) 10 mg 8–12 hourly, but the mother wants a once-daily prolonged-release (Concerta / Neucon) tablet. What is the correct equivalent PR tablet dose and key administration rule?',
      options: [
        { key: 'A', text: '36 mg PR daily mane; the PR tablet CANNOT be crushed, divided, or chewed (and Methylphenidate is only started in children >6 years and >20 kg).', is_correct: true, explanation: 'Per the Epilepsy & Neurodevelopmental Clinic conversion table, 10 mg SA 8–12 hourly converts to 36 mg PR daily mane (5 mg → 18 mg; 10 mg → 36 mg; 15 mg → 54 mg; 20 mg → 72 mg). Slow-release tablets cannot be crushed, cut, or chewed.' },
        { key: 'B', text: '18 mg PR daily nocte; cut the 36 mg tablet in half if needed.', is_correct: false, explanation: '18 mg corresponds to 5 mg SA 8–12 hourly, PR tablets are given mane, and PR tablets must never be cut or crushed.' },
        { key: 'C', text: '72 mg PR daily mane; combine with an SSRI to improve sleep.', is_correct: false, explanation: 'Max SR dose for 6–12 years is 54 mg/24h (72 mg is for 13–18y), and Methylphenidate must NOT be combined with SSRIs (serotonin syndrome) or MAOIs.' },
        { key: 'D', text: '54 mg PR daily mane; sprinkle the crushed Concerta tablet onto yoghurt.', is_correct: false, explanation: 'Only LA capsules (Ritalin LA / Medikinet MR) can be sprinkled onto yoghurt/apple sauce; Concerta/Neucon PR tablets cannot be crushed.' }
      ],
      correct_key: 'A',
      explanation_correct: '10 mg SA 8–12 hourly converts to 36 mg PR daily mane (max 54 mg/24h for 6–12 years). Slow-release tablets cannot be crushed, divided, or chewed; start Methylphenidate only if >6 years and >20 kg.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-neuro-q009',
      specialty_id: 'neurodevelopment',
      subspecialty: 'Neurodevelopmental Psychopharmacology',
      section: 'Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25)',
      source_document: 'Drug Tables .pdf',
      source_question_number: 9,
      source_page: 6,
      stem: 'A 10-year-old boy (30 kg) with intellectual disability and severe disruptive behaviour is initiated on Risperidone (Risperdal 1 mg/mL syrup) using the Neurodevelopmental Clinic titration table. What is his Day 1–2 dose and what routine clinic monitoring is mandatory?',
      options: [
        { key: 'A', text: '0.01 mg/kg OD = 0.3 mL (5 drops) on Days 1–2; monitor weight/BMI, BP, and HGT at every visit if BMI increases, and check for ARV/TB drug interactions.', is_correct: true, explanation: 'At 30 kg, Day 1–2 (0.01 mg/kg) = 0.3 mL (5 drops), building to Day 3–7: 0.6 mL (11 drops), Day 8–14: 1.2 mL (22 drops), Day 15+: 1.8 mL (33 drops). Always monitor BMI, BP, HGT, EPS, and ARV/TB interactions.' },
        { key: 'B', text: '0.06 mg/kg OD = 1.8 mL on Day 1; combine with Olanzapine for faster control.', is_correct: false, explanation: 'Start low at 0.01 mg/kg (Day 1–2) and titrate up to max 0.06 mg/kg; Olanzapine must NOT be used in conjunction with Risperidone.' },
        { key: 'C', text: '2.5 mg daily on Day 1; no metabolic monitoring is required in children.', is_correct: false, explanation: 'Second-generation antipsychotics cause significant weight gain, hypertension, and hyperglycaemia — BMI, BP, and HGT monitoring is essential.' },
        { key: 'D', text: '1.2 mg/kg/day divided BD; monitor serum drug levels monthly.', is_correct: false, explanation: '1.2 mg/kg/day is the maintenance dose of Atomoxetine, not Risperidone.' }
      ],
      correct_key: 'A',
      explanation_correct: 'For a 30 kg child, Risperidone 1 mg/mL syrup starts at 0.01 mg/kg (0.3 mL / 5 drops) on Days 1–2, titrating gradually up to 0.06 mg/kg (1.8 mL / 33 drops) by Day 15+, with mandatory BMI, BP, HGT, and ARV/TB interaction checks.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-neuro-q010',
      specialty_id: 'neurology',
      subspecialty: 'Spasticity & Movement Disorders',
      section: 'Epilepsy & Neurodevelopmental Clinic Drugs (KPC/KP Jan 25)',
      source_document: 'Drug Tables .pdf',
      source_question_number: 10,
      source_page: 8,
      stem: 'A 5-year-old boy with spastic quadriplegic cerebral palsy has been on maximum-dose Baclofen (1.5 mg/kg/day TDS) for 8 weeks without clinical improvement. What is the safest way to discontinue Baclofen?',
      options: [
        { key: 'A', text: 'Taper the dose gradually over 1–2 weeks to avoid acute Baclofen withdrawal.', is_correct: true, explanation: 'If no benefit is apparent within 6–8 weeks of achieving maximum Baclofen dosage (1.5–1.7 mg/kg/24h), discontinue by reducing the dose gradually over 1–2 weeks.' },
        { key: 'B', text: 'Stop abruptly today and replace immediately with high-dose Clonidine 4 mcg/kg TDS.', is_correct: false, explanation: 'Abrupt cessation of Baclofen precipitates severe withdrawal (rebound spasticity, seizures, hyperthermia, delirium).' },
        { key: 'C', text: 'Double the dose to 3 mg/kg/day for another 6 weeks before stopping.', is_correct: false, explanation: 'Maximum paediatric dose is 1.5–1.7 mg/kg/24h.' },
        { key: 'D', text: 'Continue indefinitely because Baclofen cannot be stopped once started.', is_correct: false, explanation: 'Baclofen can and should be tapered off over 1–2 weeks if ineffective after 6–8 weeks at max dose.' }
      ],
      correct_key: 'A',
      explanation_correct: 'Review Baclofen efficacy after 6–8 weeks at maximum dose (1.5–1.7 mg/kg/24h); if ineffective, ALWAYS taper gradually over 1–2 weeks to prevent withdrawal.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls-q001',
      specialty_id: 'cardiology',
      subspecialty: 'APLS 7th Edition',
      section: 'APLS 7e: VF / Pulseless VT Cardiac Arrest',
      source_document: 'Ventricular fibrillation and pulseless ventricular tachycardia 7e 2023.pdf',
      source_question_number: 11,
      source_page: 1,
      stem: 'A 5-year-old child (20 kg) is in refractory ventricular fibrillation during resuscitation. According to APLS 7th Edition (2023), when should IV/IO Adrenaline (10 mcg/kg) and Amiodarone (5 mg/kg) be administered?',
      options: [
        { key: 'A', text: 'Adrenaline 200 mcg IV/IO after the 3rd shock and then after every alternate shock; Amiodarone 100 mg IV/IO after the 3rd and 5th shocks ONLY.', is_correct: true, explanation: 'In APLS 7e VF/pVT: Shock 4 J/kg (80 J) → 2 min CPR → Adrenaline 10 mcg/kg (200 mcg = 2 mL of 1:10 000) after 3rd shock & every alternate shock; Amiodarone 5 mg/kg (100 mg) after 3rd and 5th shocks only.' },
        { key: 'B', text: 'Adrenaline after the 1st shock and every shock; Amiodarone after every shock.', is_correct: false, explanation: 'In shockable rhythms, Adrenaline starts after the 3rd shock (then alternate shocks) and Amiodarone is given only after the 3rd and 5th shocks.' },
        { key: 'C', text: 'Adrenaline 100 mcg/kg after the 2nd shock; Amiodarone 10 mg/kg after the 4th shock.', is_correct: false, explanation: 'Correct doses are Adrenaline 10 mcg/kg and Amiodarone 5 mg/kg.' },
        { key: 'D', text: 'Defibrillate at 2 J/kg escalating to 4 J/kg and give Adenosine after the 3rd shock.', is_correct: false, explanation: 'APLS 7e uses 4 J/kg for every shock in VF/pVT; Adenosine is for SVT, not VF.' }
      ],
      correct_key: 'A',
      explanation_correct: 'APLS 7e VF/pVT algorithm: Shock 4 J/kg, 2 min CPR cycles, Adrenaline 10 mcg/kg IV/IO after the 3rd shock and every alternate shock thereafter, and Amiodarone 5 mg/kg IV/IO after the 3rd and 5th shocks only.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls-q002',
      specialty_id: 'cardiology',
      subspecialty: 'APLS 7th Edition',
      section: 'APLS 7e (July 2024): Supraventricular Tachycardia',
      source_document: 'Supraventricular tachycardia 7e July 2024.pdf',
      source_question_number: 12,
      source_page: 1,
      stem: 'A 3-year-old boy (15 kg) presents with narrow-complex SVT at 250 bpm, BP 60/35 mmHg (<5th centile), CRT 4 seconds, and lethargy. The defibrillator is at the bedside. According to APLS 7th Edition (July 2024), what is the priority intervention?',
      options: [
        { key: 'A', text: 'Appropriate sedation/analgesia followed immediately by synchronised cardioversion at 1 J/kg (15 J), escalating to 2 J/kg (30 J), then expert advice & 4 J/kg (60 J).', is_correct: true, explanation: 'APLS 7e (July 2024) explicitly states: in a SHOCKED patient, the priority is synchronised cardioversion (1 J/kg → 2 J/kg → 4 J/kg). Give escalating Adenosine only if a defibrillator is not immediately available.' },
        { key: 'B', text: 'Give three escalating doses of IV Adenosine (100, 200, 300 mcg/kg) before using the defibrillator.', is_correct: false, explanation: 'In a shocked patient with a defibrillator available, synchronised cardioversion must NOT be delayed for Adenosine.' },
        { key: 'C', text: 'Deliver an unsynchronised shock at 4 J/kg immediately without sedation.', is_correct: false, explanation: 'SVT with shock requires SYNCHRONISED cardioversion starting at 1 J/kg with appropriate sedation/analgesia.' },
        { key: 'D', text: 'Start an Amiodarone infusion 5 mg/kg over 20 minutes as first-line therapy.', is_correct: false, explanation: 'Amiodarone is reserved for refractory SVT after expert advice, not first-line in shocked SVT.' }
      ],
      correct_key: 'A',
      explanation_correct: 'In shocked SVT (APLS 7e July 2024), synchronised cardioversion (1 J/kg → 2 J/kg → 4 J/kg with sedation/analgesia) is the immediate priority whenever a defibrillator is available.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls-q003',
      specialty_id: 'cardiology',
      subspecialty: 'APLS 7th Edition',
      section: 'APLS 7e (July 2024): Supraventricular Tachycardia',
      source_document: 'Supraventricular tachycardia 7e July 2024.pdf',
      source_question_number: 13,
      source_page: 1,
      stem: 'A 10-year-old girl (35 kg) has haemodynamically stable SVT (no shock) that persists after a vagal manoeuvre. What is the exact APLS 7th Edition escalating IV Adenosine regimen?',
      options: [
        { key: 'A', text: '100 mcg/kg (3.5 mg; max 6 mg) → wait 2 min → 200 mcg/kg (7 mg; max 12 mg) → wait 2 min → 300 mcg/kg (10.5 mg; max 12 mg).', is_correct: true, explanation: 'APLS 7e stable SVT Adenosine escalation: 100 mcg/kg (max 6 mg) → 2 min → 200 mcg/kg (max 12 mg) → 2 min → 300 mcg/kg (max 12 mg), followed by expert advice & consideration of Amiodarone if refractory.' },
        { key: 'B', text: '50 mcg/kg → wait 5 min → 100 mcg/kg → wait 5 min → 150 mcg/kg.', is_correct: false, explanation: 'APLS 7e and SA STG start at 100 mcg/kg and escalate every 2 minutes to 200 then 300 mcg/kg.' },
        { key: 'C', text: '200 mcg/kg (max 6 mg) → wait 1 min → 400 mcg/kg (max 18 mg).', is_correct: false, explanation: 'Incorrect starting dose and max caps.' },
        { key: 'D', text: '5 mg/kg IV over 20 minutes.', is_correct: false, explanation: '5 mg/kg over 20 minutes is the stable VT Amiodarone dose, not Adenosine.' }
      ],
      correct_key: 'A',
      explanation_correct: 'In stable SVT (no shock) refractory to vagal manoeuvres, APLS 7e gives Adenosine 100 mcg/kg (max 6 mg) → 2 min → 200 mcg/kg (max 12 mg) → 2 min → 300 mcg/kg (max 12 mg).',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls-q004',
      specialty_id: 'cardiology',
      subspecialty: 'APLS 7th Edition',
      section: 'APLS 7e: Ventricular Tachycardia',
      source_document: 'Ventricular tachycardia 7e 2023.pdf',
      source_question_number: 14,
      source_page: 1,
      stem: 'An 8-year-old boy (25 kg) has monomorphic ventricular tachycardia WITH a palpable pulse and NO signs of shock. Good IV access is already in place. Per APLS 7th Edition, what is the next appropriate step?',
      options: [
        { key: 'A', text: 'Give Amiodarone 5 mg/kg (125 mg) IV over 20 minutes, seek expert advice, and consider synchronised shock.', is_correct: true, explanation: 'In VT with a pulse and NO shock where adequate vascular access is quicker than obtaining a defibrillator, APLS 7e recommends Amiodarone 5 mg/kg over 20 minutes, seeking expert advice, and considering synchronised shock.' },
        { key: 'B', text: 'Immediately start chest compressions and follow the VF/pVT algorithm.', is_correct: false, explanation: 'A palpable pulse is present — VF/pVT applies only when there is NO pulse.' },
        { key: 'C', text: 'Give rapid IV push Amiodarone 5 mg/kg over 10 seconds.', is_correct: false, explanation: 'In VT with a pulse, Amiodarone is infused slowly over 20 minutes to avoid severe hypotension.' },
        { key: 'D', text: 'Give Adenosine 100 mcg/kg IV push.', is_correct: false, explanation: 'Adenosine is for SVT, not confirmed monomorphic VT.' }
      ],
      correct_key: 'A',
      explanation_correct: 'For VT with a palpable pulse and NO shock with adequate IV access, APLS 7e gives Amiodarone 5 mg/kg IV over 20 minutes, seeks expert advice, and considers synchronised cardioversion.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls-q005',
      specialty_id: 'emergency',
      subspecialty: 'APLS 7th Edition',
      section: 'APLS 7e: Paediatric Traumatic Cardiac Arrest',
      source_document: 'Traumatic cardiac arrest 7e 2023.pdf',
      source_question_number: 15,
      source_page: 1,
      stem: 'A 10-year-old boy arrives in cardiac arrest 6 minutes after a penetrating chest stab wound (last signs of life 6 minutes ago). According to APLS 7th Edition Paediatric Traumatic Cardiac Arrest, what is the core resuscitation priority?',
      options: [
        { key: 'A', text: 'Prioritise immediate life-saving interventions OVER chest compressions/defibrillation (haemorrhage control, O2/ventilation, bilateral thoracostomies, warmed blood/MHP, surgical call) and consider emergency clamshell thoracotomy (signs of life within 10 minutes).', is_correct: true, explanation: 'APLS 7e Paediatric Traumatic Cardiac Arrest explicitly prioritises reversible life-saving interventions over chest compressions/defibrillation, and recommends considering emergency clamshell thoracotomy if signs of life occurred within the preceding 10 minutes (especially in penetrating trauma).' },
        { key: 'B', text: 'Perform 10 minutes of uninterrupted chest compressions and 3 cycles of Adrenaline before considering thoracostomies.', is_correct: false, explanation: 'Standard CPR without reversing tension pneumothorax, tamponade, or massive haemorrhage is futile in traumatic arrest.' },
        { key: 'C', text: 'Infuse 60 mL/kg of cold 0.9% NaCl before activating the massive haemorrhage protocol.', is_correct: false, explanation: 'Use warmed blood and blood products immediately (balanced crystalloid only if blood is not immediately available).' },
        { key: 'D', text: 'Emergency thoracotomy is contraindicated in all paediatric penetrating chest trauma.', is_correct: false, explanation: 'Clamshell thoracotomy is specifically indicated for penetrating trauma with signs of life within the preceding 10 minutes.' }
      ],
      correct_key: 'A',
      explanation_correct: 'In likely paediatric traumatic cardiac arrest, immediately prioritise haemorrhage control, oxygenation/ventilation, bilateral thoracostomies, warmed blood/MHP, pelvic binder (blunt), and emergency clamshell thoracotomy if signs of life occurred within 10 minutes.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls-q006',
      specialty_id: 'neurology',
      subspecialty: 'APLS 7th Edition',
      section: 'APLS 7e: Status Epilepticus',
      source_document: 'Status epilepticus 7e 2023.pdf',
      source_question_number: 16,
      source_page: 1,
      stem: 'A 4-year-old child (16 kg) arrives seizing for 12 minutes. Paramedics already gave ONE dose of buccal Midazolam 5 mg pre-hospital. In ED you obtain IV access and give ONE dose of IV Lorazepam 0.1 mg/kg (1.6 mg). Five minutes later the child is still seizing (glucose 5.2 mmol/L). According to APLS 7th Edition, what is the next drug and dose?',
      options: [
        { key: 'A', text: 'Levetiracetam 40 mg/kg (640 mg; max 3 g) IV/IO over 5 minutes (Step 3) — because pre-hospital benzodiazepine doses count toward the maximum of 2 doses.', is_correct: true, explanation: 'APLS 7e explicitly rules that pre-hospital benzodiazepine doses COUNT toward the 2-dose maximum. After 2 total benzodiazepines, proceed directly to Step 3: Levetiracetam 40 mg/kg IV/IO (max 3 g) over 5 minutes. (Note: In SA hospitals without IV Levetiracetam, follow SA STG Phenytoin/Phenobarbitone 20 mg/kg.)' },
        { key: 'B', text: 'Give a third benzodiazepine dose (IV Diazepam 0.5 mg/kg) because pre-hospital doses do not count.', is_correct: false, explanation: 'Pre-hospital benzodiazepine doses strictly count toward the 2-dose maximum to prevent respiratory arrest.' },
        { key: 'C', text: 'Wait another 20 minutes before starting a second-line agent.', is_correct: false, explanation: 'Step 3 begins 5 minutes after the 2nd benzodiazepine dose.' },
        { key: 'D', text: 'Give Phenobarbitone 5 mg/kg PO.', is_correct: false, explanation: 'Step 4 (if still seizing 10 min after Step 3 and not ready for RSI) uses IV/IO Phenytoin 20 mg/kg (or Phenobarbitone 20 mg/kg if already on phenytoin) over 20 minutes.' }
      ],
      correct_key: 'A',
      explanation_correct: 'Pre-hospital benzodiazepines count toward the 2-dose maximum. APLS 7e Step 3 (5 min after 2nd benzo) is Levetiracetam 40 mg/kg IV/IO (max 3 g) over 5 minutes; Step 4 (10 min later) is Phenytoin 20 mg/kg (or Phenobarbitone 20 mg/kg) or immediate RSI.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls-q007',
      specialty_id: 'emergency',
      subspecialty: 'APLS 7th Edition',
      section: 'APLS 7e: Spinal Imaging, Referral & Clearance',
      source_document: 'Spinal imaging, referral and clearance 7e 2023.pdf',
      source_question_number: 17,
      source_page: 1,
      stem: 'A 9-year-old boy is brought in after a simple rear-end motor vehicle collision. He is alert (GCS 15), sitting comfortably in ED, walked at the scene, has NO dangerous mechanism, and NO midline cervical spine tenderness. What final test is required to clinically clear his cervical spine per APLS 7th Edition?',
      options: [
        { key: 'A', text: 'He must be able to actively rotate his head 45 degrees to the left AND 45 degrees to the right.', is_correct: true, explanation: 'When alert/co-operative, no dangerous mechanism, and safe to test range of movement, APLS 7e clears the cervical spine clinically if the child can actively rotate their head 45° to BOTH left and right.' },
        { key: 'B', text: 'Passive flexion-extension performed by the registrar.', is_correct: false, explanation: 'Never perform passive range of movement on a potentially injured cervical spine — only ACTIVE rotation.' },
        { key: 'C', text: 'Mandatory CT cervical spine for all children involved in any MVC.', is_correct: false, explanation: 'Simple rear-end MVC without dangerous mechanism or high-risk features does not require CT.' },
        { key: 'D', text: '3-view cervical spine X-rays are mandatory before removing immobilisation.', is_correct: false, explanation: 'X-rays are only indicated if he cannot rotate 45° bilaterally or has a dangerous mechanism/unsafe ROM criteria.' }
      ],
      correct_key: 'A',
      explanation_correct: 'In an alert child with no dangerous mechanism and safe ROM criteria, active bilateral head rotation of 45° left AND right clinically clears the cervical spine.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls-q008',
      specialty_id: 'neurology',
      subspecialty: 'APLS 7th Edition',
      section: 'APLS 7e: Spinal Dermatomes & ASIA (ISNCSCI)',
      source_document: 'Spinal dermatomes 7e 2023.pdf',
      source_question_number: 18,
      source_page: 2,
      stem: 'Following a thoracic spinal injury, a 13-year-old boy has normal motor and sensory function down to T10, preserved light touch and pinprick at S4–5, voluntary anal contraction present, and 4 out of 5 lower-limb key muscles graded 2/5 below the neurological level of injury. What is his ASIA Impairment Scale (AIS) grade?',
      options: [
        { key: 'A', text: 'AIS C (Motor Incomplete — less than half of key muscles below the single NLI have muscle grade ≥3).', is_correct: true, explanation: 'Sacral sparing (S4–5 sensation & VAC) confirms an INCOMPLETE injury (not A). Motor preservation below the NLI makes it Motor Incomplete (C or D); because fewer than half of key muscles below the NLI are ≥3/5, it is AIS C (AIS D requires ≥half to be ≥3/5).' },
        { key: 'B', text: 'AIS A (Complete spinal cord injury).', is_correct: false, explanation: 'AIS A requires complete absence of motor AND sensory function in S4–5 (no VAC, no DAP, all S4–5 sensory = 0).' },
        { key: 'C', text: 'AIS B (Sensory Incomplete).', is_correct: false, explanation: 'AIS B has sacral sensory sparing WITHOUT voluntary anal contraction and without motor function >3 levels below motor level.' },
        { key: 'D', text: 'AIS D (Motor Incomplete — at least half of key muscles ≥3/5).', is_correct: false, explanation: 'Here 4 of 5 key muscles are 2/5 (<half are ≥3/5), so it is AIS C.' }
      ],
      correct_key: 'A',
      explanation_correct: 'AIS C is Motor Incomplete with sacral sparing/motor function preserved where LESS than half of key muscles below the single NLI have a muscle grade ≥3/5.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls-q009',
      specialty_id: 'infectious-diseases',
      subspecialty: 'APLS 7th Edition',
      section: 'APLS 7e (May 2024): Paediatric Sepsis Six',
      source_document: 'Sepsis 7e May 2024.pdf',
      source_question_number: 19,
      source_page: 1,
      stem: 'A 7-week-old infant presents to ED with a rectal temperature of 38.3°C and mild irritability. All other vital signs are within normal limits. According to the APLS 7e (May 2024) Under-5 Paediatric Sepsis Screening Tool, how is this infant classified and what is the required timeframe?',
      options: [
        { key: 'A', text: 'RED FLAG SEPSIS (age <3 months with temperature ≥38°C) — complete ALL 6 actions of the Paediatric Sepsis Six within 1 HOUR.', is_correct: true, explanation: 'On the Under-5 Sepsis Screening Tool, ANY infant <3 months with temperature ≥38°C is an automatic RED FLAG SEPSIS requiring completion of the full Paediatric Sepsis Six bundle within 1 hour.' },
        { key: 'B', text: 'AMBER FLAG only — observe for 3 hours before taking blood cultures.', is_correct: false, explanation: '3–6 months with Temp ≥39°C is an Amber Flag; <3 months with Temp ≥38°C is a RED FLAG.' },
        { key: 'C', text: 'No flags — discharge home on oral Paracetamol.', is_correct: false, explanation: 'Fever ≥38°C in an infant <3 months is a high-risk sepsis red flag.' },
        { key: 'D', text: 'Give 40 mL/kg fluid bolus before calling a senior doctor.', is_correct: false, explanation: 'Sepsis Six uses 10 mL/kg fluid boluses (and considers inotropes after 10 mL/kg in neonates or ≥20 mL/kg in older children) with immediate ST4+/Consultant escalation.' }
      ],
      correct_key: 'A',
      explanation_correct: 'Temperature ≥38°C in an infant <3 months is a RED FLAG SEPSIS criterion on the APLS 7e Under-5 Sepsis Tool, mandating completion of all 6 Paediatric Sepsis Six actions within 1 hour.',
      images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls-q010',
      specialty_id: 'picu',
      subspecialty: 'APLS 7th Edition',
      section: 'APLS 7e (May 2024): Paediatric Sepsis Six',
      source_document: 'Sepsis 7e May 2024.pdf',
      source_question_number: 20,
      source_page: 2,
      stem: 'A 3-year-old boy (14 kg) with Red Flag Sepsis has received IV broad-spectrum antibiotics and has a venous lactate of 4.6 mmol/L. According to APLS 7th Edition Paediatric Sepsis Six, what are the fluid resuscitation and inotropic escalation triggers?',
      options: [
        { key: 'A', text: 'Give 10 mL/kg (140 mL) IV/IO fluid bolus without delay & call PICU (lactate >4 mmol/L); consider inotropic support if normal physiology is not restored after ≥20 mL/kg fluid (10 mL/kg in neonates).', is_correct: true, explanation: 'APLS 7e Sepsis Six Step 5–6: Lactate >2 mmol/L → 10 mL/kg bolus without delay; Lactate >4 mmol/L → fluid bolus & call PICU; consider inotropes if normal physiology not restored after ≥20 mL/kg fluid (10 mL/kg in neonates). (SA STG Note: Strictly cautious 10 mL/kg in SAM/severe anaemia.)' },
        { key: 'B', text: 'Withhold fluids until lactate exceeds 8 mmol/L.', is_correct: false, explanation: 'Fluids (10 mL/kg bolus) start immediately once lactate >2 mmol/L.' },
        { key: 'C', text: 'Give 60 mL/kg of 0.9% NaCl rapidly before considering inotropes.', is_correct: false, explanation: 'APLS 7e triggers early inotropic consideration after ≥20 mL/kg (10 mL/kg in neonates) to avoid fluid overload.' },
        { key: 'D', text: 'Monitor PEWS every 4 hours and review at consultant ward round.', is_correct: false, explanation: 'Monitor at least every 30 minutes using PEWS and escalate to Consultant immediately if Red Flags persist after 1 hour.' }
      ],
      correct_key: 'A',
      explanation_correct: 'In APLS 7e Paediatric Sepsis Six, lactate >2 mmol/L triggers a 10 mL/kg IV/IO bolus, lactate >4 mmol/L triggers fluid bolus + PICU call, and persistent abnormal physiology after ≥20 mL/kg (10 mL/kg in neonates) triggers inotropic support.',
      images: [], review_flags: [], origin: 'source_derived'
    }
  ];

  const NEW_FLASHCARDS = [
    { id: 'fc-v20-01', specialty_id: 'neurology', section: 'Epilepsy Clinic Drugs', card_type: 'Drug Table High-Yield', front: 'Sodium Valproate (Epilim): Maintenance dose, therapeutic level & Meropenem ICU interaction?', back: 'Load 30 mg/kg stat; Maint 20–30 mg/kg/day (max 40 mg/kg/day; 1200 mg/24h). Level: 346–693 µmol/L (Toxic >1040). Meropenem induces metabolism → may need up to 60 mg/kg/day Q6H (takes 2 wks off mero to normalise).', source_document: 'Drug Tables .pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-02', specialty_id: 'neurology', section: 'Epilepsy Clinic Drugs', card_type: 'Drug Table High-Yield', front: 'Carbamazepine (Degrenol state vs Tegretol CR): Which seizures does it EXACERBATE & how is Degrenol dosed?', back: 'EXACERBATES myoclonic & absence seizures (Focal seizures ONLY). Degrenol (state) is NOT controlled release → give Q8H if uncontrolled. Auto-induces own metabolism; therapeutic level 17–51 µmol/L; STOP if rash (SJS).', source_document: 'Drug Tables .pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-03', specialty_id: 'neurology', section: 'Epilepsy Clinic Drugs', card_type: 'Drug Table High-Yield', front: 'Levetiracetam (Redilev): Neonatal vs Child loading dose & critical renal/teen side effect?', back: 'Neonates: Load 60 mg/kg (maint 40–60, max 80 mg/kg/d). 1 mo–12 yr: Load 40 mg/kg (maint 40–60, max 100 mg/kg/d or 3000 mg/d). NEEDS RENAL DOSING! Renal failure & teens get severe drowsiness, confusion, delirium, psychosis.', source_document: 'Drug Tables .pdf', source_page: 2, origin: 'source_derived' },
    { id: 'fc-v20-04', specialty_id: 'neurology', section: 'Epilepsy Clinic Drugs', card_type: 'Drug Table High-Yield', front: 'Topiramate (Topamax): 3 key clinical pearls from the Epilepsy Clinic Table?', back: '1. Do NOT crush, cut, or dissolve tablets.\n2. Carbonic anhydrase inhibitor — good for drop attacks & hydrocephalus.\n3. Causes cognitive & speech slowing (avoid in brighter verbal kids; teratogenic).', source_document: 'Drug Tables .pdf', source_page: 2, origin: 'source_derived' },
    { id: 'fc-v20-05', specialty_id: 'neurology', section: 'Epilepsy Clinic Drugs', card_type: 'Drug Table High-Yield', front: 'Lamotrigine (Lamictin): Monotherapy/inducer starting dose vs concomitant Valproate starting dose?', back: 'Monotherapy / enzyme inducer: Start 0.5 mg/kg/day BD (+0.5 q2wk → maint 5–8 mg/kg/d).\nWith Valproate: Start 0.2 mg/kg/day BD (+0.2 q2wk → maint 1–5 mg/kg/d). Build slowly to prevent rash/SJS!', source_document: 'Drug Tables .pdf', source_page: 3, origin: 'source_derived' },
    { id: 'fc-v20-06', specialty_id: 'neurology', section: 'Epilepsy Clinic Drugs', card_type: 'Drug Table High-Yield', front: 'Vigabatrin (Sabril): Escalation schedule & two signature toxicities?', back: 'Day 1: 50 → Day 2: 100 → Day 3: 150 mg/kg/day (target 120–150).\n1. Reversible basal ganglia hyperintensities (floppy, chorea, dystonia — treat dystonia with diazepam/clonidine).\n2. IRREVERSIBLE peripheral visual field defects → 6-monthly Ophthalmology review.', source_document: 'Drug Tables .pdf', source_page: 4, origin: 'source_derived' },
    { id: 'fc-v20-07', specialty_id: 'neurology', section: 'Epilepsy Clinic Drugs', card_type: 'Drug Table High-Yield', front: 'Prednisolone (Aspelone) Infantile Spasms Protocol: Dose, wean, mandatory co-meds & EEG timing?', back: '2 mg/kg/dose Q6H (max 15 mg/dose or 60 mg/24h) × 14 days → wean every 3 days (TDS → BD → Daily → 10 mg → 5 mg → stop).\nALL get Omeprazole (Losec) + Vitamin D 800 IU daily! Repeat EEG at 1 week (add Vigabatrin if hypsarrhythmia persists).', source_document: 'Drug Tables .pdf', source_page: 4, origin: 'source_derived' },
    { id: 'fc-v20-08', specialty_id: 'neurology', section: 'Epilepsy Clinic Drugs', card_type: 'Drug Table High-Yield', front: 'Clobazam (Urbanol) vs Clonazepam (Rivotril): Main paediatric clinic uses & max doses?', back: 'Clobazam: Bridging (e.g. building Lamotrigine) & febrile seizure rescue; 0.2–1 mg/kg/day (max 30 mg/24h).\nClonazepam: Myoclonic jerks, startle myoclonus, CP dystonia; 0.01–0.03 → 0.1 mg/kg/day TDS (max 0.2 mg/kg/d). C/I: myasthenia, sleep apnoea.', source_document: 'Drug Tables .pdf', source_page: 5, origin: 'source_derived' },
    { id: 'fc-v20-09', specialty_id: 'neurodevelopment', section: 'Neurodev Clinic Drugs', card_type: 'Drug Table High-Yield', front: 'Risperidone (Risperdal 1 mg/mL): Titration schedule & mandatory clinic monitoring?', back: 'Day 1–2: 0.01 mg/kg OD → Day 3–7: 0.02 mg/kg → Day 8–14: 0.04 mg/kg → Day 15+: 0.06 mg/kg OD.\nMonitor Weight/BMI, BP, HGT every visit if ↑BMI, EPS/dystonia, and ARV/TB drug interactions.', source_document: 'Drug Tables .pdf', source_page: 6, origin: 'source_derived' },
    { id: 'fc-v20-10', specialty_id: 'neurodevelopment', section: 'Neurodev Clinic Drugs', card_type: 'Drug Table High-Yield', front: 'Olanzapine (Zyprexa) vs Aripiprazole: Key paediatric uses & major cautions?', back: 'Olanzapine: Alternative to Risperidone (do NOT combine), post-op delirium, dystonia; max <10 kg 7.5 mg, 10–20 kg 10 mg, >20 kg 20 mg.\nAripiprazole: ASD irritability, Tourette’s, psychosis; 2 mg → +5 mg wkly (max 20 mg); drop dose on Fluoxetine; prolonged QT, ↑AST/ALT.', source_document: 'Drug Tables .pdf', source_page: 6, origin: 'source_derived' },
    { id: 'fc-v20-11', specialty_id: 'neurodevelopment', section: 'Neurodev Clinic Drugs', card_type: 'Drug Table High-Yield', front: 'Methylphenidate (Ritalin / Concerta): Age/weight minimum, SA→PR conversion & rebound management?', back: 'Start ONLY if >6 years AND >20 kg. SA 5/10/15/20 mg Q8–12H → PR 18/36/54/72 mg daily mane (max SR 54 mg [6–12y], 72 mg [13–18y]). PR tabs cannot be crushed. C/I: MAOIs, SSRIs, CVD/prolonged QTc. Evening rebound → trial SA ~20h00.', source_document: 'Drug Tables .pdf', source_page: 7, origin: 'source_derived' },
    { id: 'fc-v20-12', specialty_id: 'neurology', section: 'Epilepsy Clinic Drugs', card_type: 'Drug Table High-Yield', front: 'Baclofen & Clonidine (Menograine): Maintenance doses & key safety rules?', back: 'Baclofen (spasticity): Start 0.3 → Maint 0.75–1.5 mg/kg/day TDS (max 1.7); ALWAYS taper over 1–2 wks.\nClonidine (dystonia/tics/delirium): Start 1 mcg/kg nocte (0.5 in bigger kids) → BD/TDS (delirium up to 4 mcg/kg/dose); watch bradycardia/hypotension; C/I porphyria.', source_document: 'Drug Tables .pdf', source_page: 8, origin: 'source_derived' },
    { id: 'fc-v20-13', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e: What are the 3 phases of the Structured Approach to Paediatric Emergencies?', back: '1. IMMEDIATE: Primary survey (ABCDE) → Resuscitation.\n2. FOCUSED: Secondary survey → Emergency treatment.\n3. DETAILED REVIEW: Reassessment & physiological system control → Continuing stabilisation → Transfer to definitive care.', source_document: 'Structured approach to paediatric emergencies 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-14', specialty_id: 'cardiology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e VF / Pulseless VT: Shock energy, Adrenaline timing, Amiodarone timing & Post-ROSC SpO2 target?', back: 'Shock: 4 J/kg every shock (2 min CPR cycles).\nAdrenaline 10 mcg/kg IV/IO: after 3rd shock, then every alternate shock.\nAmiodarone 5 mg/kg IV/IO: after 3rd and 5th shocks ONLY.\nPost-ROSC: SpO2 94–98%, normal PaCO2, avoid hypotension, TTM, glucose control.', source_document: 'Ventricular fibrillation and pulseless ventricular tachycardia 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-15', specialty_id: 'cardiology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e SVT (July 2024): Shocked vs Non-Shocked SVT management?', back: 'SHOCKED: Priority is synchronised cardioversion (sedation → 1 J/kg → 2 J/kg → expert advice & 4 J/kg); Adenosine only if defib not immediately available.\nNO SHOCK: Vagal manoeuvre → Adenosine 100 mcg/kg (max 6 mg) → 2 min → 200 mcg/kg (max 12 mg) → 2 min → 300 mcg/kg (max 12 mg).', source_document: 'Supraventricular tachycardia 7e July 2024.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-16', specialty_id: 'cardiology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e VT with Pulse: Management if Shock Present vs No Shock (with IV access)?', back: 'SHOCK PRESENT (or no quick IV): Sedation/analgesia → Synchronised shock 1 J/kg → 2 J/kg → expert advice + Amiodarone & 4 J/kg.\nNO SHOCK + quick IV access: Amiodarone 5 mg/kg IV over 20 minutes → seek expert advice & consider synchronised shock.', source_document: 'Ventricular tachycardia 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-17', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Traumatic Cardiac Arrest: What takes priority over CPR & when is Clamshell Thoracotomy considered?', back: 'Prioritise immediate life-saving interventions OVER chest compressions/defibrillation: external haemorrhage control, O2/ventilation, bilateral thoracostomies, MHP + warmed blood, pelvic binder, surgical consultant.\nEmergency clamshell thoracotomy: if signs of life in preceding 10 minutes (especially penetrating trauma).', source_document: 'Traumatic cardiac arrest 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-18', specialty_id: 'neurology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Status Epilepticus Steps 1–4 & Drug Doses (+ SA STG variance)?', back: 'Step 1 (5m) & Step 2 (10m) [MAX 2 benzos incl. pre-hospital]: IV Lorazepam 0.1 mg/kg (max 4 mg) / IV Midazolam 0.15 mg/kg / Buccal Midazolam 0.3 mg/kg / PR Diazepam 0.5 mg/kg.\nStep 3 (15m): Levetiracetam 40 mg/kg (max 3 g) over 5 min.\nStep 4 (+10m): Phenytoin 20 mg/kg (max 2 g) or Phenobarbitone 20 mg/kg (max 1 g) over 20 min → RSI (Ketamine 1–2 / Thiopental 3–5 mg/kg). (SA STG uses Phenytoin/Phenobarb per local IV Levetiracetam stock.)', source_document: 'Status epilepticus 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-19', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Spinal Clearance: What are the High-Risk features & Dangerous Mechanisms?', back: 'High-risk (if not alert → CT C-spine): GCS <13, intubated without prior clearance, focal peripheral neuro signs, limb paraesthesia.\nDangerous mechanisms: Fall >1 m or >5 stairs, axial load, high-speed/rollover/ejection MVC, motorised recreational vehicle, bicycle/horse accident.\nClinical clearance requires active rotation 45° left AND right.', source_document: 'Spinal imaging, referral and clearance 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-20', specialty_id: 'neurology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'ASIA Spinal Cord Injury: List the 10 Key Myotomes (C5–T1 and L2–S1).', back: 'Upper limb: C5 Elbow flexors | C6 Wrist extensors | C7 Elbow extensors | C8 Finger flexors | T1 Little-finger abductors.\nLower limb: L2 Hip flexors | L3 Knee extensors | L4 Ankle dorsiflexors | L5 Long toe extensors | S1 Ankle plantar flexors.', source_document: 'Spinal dermatomes 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-21', specialty_id: 'neurology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'ASIA Impairment Scale (AIS): Differentiate Grades A, B, C, D, and E.', back: 'A: Complete (no S4–5 sensory or motor/VAC/DAP).\nB: Sensory Incomplete (S4–5 sensory preserved, no motor >3 levels below).\nC: Motor Incomplete (<½ key muscles below NLI ≥3/5).\nD: Motor Incomplete (≥½ key muscles below NLI ≥3/5).\nE: Normal.', source_document: 'Spinal dermatomes 7e 2023.pdf', source_page: 2, origin: 'source_derived' },
    { id: 'fc-v20-22', specialty_id: 'infectious-diseases', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Paediatric Sepsis Six: List all 6 actions to complete within 1 HOUR.', back: '1. ST4+/Registrar attends & call Consultant.\n2. Oxygen if SpO2 <92% or shock.\n3. IV/IO access + bloods (cultures, VBG, glucose, lactate, FBC, U&E, LFT, CRP, clotting).\n4. IV/IO max-dose broad-spectrum antibiotics.\n5. IV/IO fluid bolus 10 mL/kg if lactate >2 mmol/L (call PICU if >4).\n6. Consider inotropes if physiology not restored after ≥20 mL/kg (10 mL/kg neonates).', source_document: 'Sepsis 7e May 2024.pdf', source_page: 2, origin: 'source_derived' },
    { id: 'fc-v20-23', specialty_id: 'infectious-diseases', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Sepsis Screening (Under 5): Fever age cut-offs for Red Flag vs Amber Flag?', back: 'Age <3 months with Temp ≥38°C = RED FLAG SEPSIS (1-hour Sepsis Six bundle).\nAge 3–6 months with Temp ≥39°C = AMBER FLAG (full bloods incl. VBG + senior review; abx ≤3h if needed).', source_document: 'Sepsis 7e May 2024.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-24', specialty_id: 'infectious-diseases', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Sepsis Screening (Age 12–15): Key Red Flag vital sign thresholds?', back: 'RR ≥25/min | HR ≥130/min | Systolic BP ≤90 mmHg (or drop >40 mmHg) | Needs ≥40% O2 to keep SpO2 ≥92% | No urine in 18h (<0.5 mL/kg/h) | Acutely altered mental state | Non-blanching/mottled/cyanotic rash.', source_document: 'Sepsis 7e May 2024.pdf', source_page: 5, origin: 'source_derived' }
  ];

  // Append safely without duplicates
  if (window.HUB_DB) {
    if (Array.isArray(window.HUB_DB.study_notes)) {
      const existingIds = new Set(window.HUB_DB.study_notes.map(n => n.id));
      NEW_STUDY_NOTES.forEach(n => { if (!existingIds.has(n.id)) window.HUB_DB.study_notes.push(n); });
    }
    if (Array.isArray(window.HUB_DB.questions)) {
      const existingQ = new Set(window.HUB_DB.questions.map(q => q.id));
      NEW_MCQS.forEach(q => { if (!existingQ.has(q.id)) window.HUB_DB.questions.push(q); });
    }
  }
  if (window.HUB_CURATED && Array.isArray(window.HUB_CURATED.compendium_flashcards)) {
    const existingFc = new Set(window.HUB_CURATED.compendium_flashcards.map(f => f.id));
    NEW_FLASHCARDS.forEach(f => { if (!existingFc.has(f.id)) window.HUB_CURATED.compendium_flashcards.push(f); });
  }

  // --- v20.1 BATCH 2 APLS 7e ADDITIONS (10 ALGORITHMS: NOTES, 10 MCQs, 10 FLASHCARDS) ---
  const BATCH2_STUDY_NOTES = [
    {
      id: 'apls-7e-newborn-tracheostomy-trauma-metabolic',
      title: 'APLS 7th Ed (Part 2): Newborn Resus, Tracheostomy, P-TRAUMATIC, MHP, POCUS, OP Poisoning, Hypothermia & Hyperkalaemia',
      specialty_id: 'neonatology',
      cross_tags: ['emergency', 'picu', 'neurology', 'surgery', 'nephrology'],
      kind: 'study_notes',
      source_document: 'APLS 7th Edition Algorithms Batch 2 (10 PDFs)',
      num_pages: 2,
      jurisdiction: 'APLS 7th Edition (Cross-Referenced with SA Paediatric STG & Bara PICU)',
      origin: 'source_verbatim',
      version: '20.1',
      last_clinical_review: '2026-12-13',
      status: 'active',
      pages: [
        {
          page: 1,
          heading: '1. Newborn Life Support, Tracheostomy Emergency & Seizure Red Flags',
          content: [
            '• **Newborn Life Support (RCUK 2021 / APLS 7e):** Delay cord clamping if possible; dry/warm (Preterm <32w: place UNDRIED in plastic wrap + radiant heat). Gasping/apnoea → 5 inflation breaths (30 cmH2O air; <32w: 25 cmH2O, O2 21–30% [28–31w] or 30% [<28w]) + PEEP 5–6 cmH2O. Pre-ductal SpO2: 2m 65% | 5m 85% | 10m 90%. HR <60 after 30s effective ventilation → 3:1 compressions + 100% O2.',
            '• **Paediatric Tracheostomy Emergency (NTSP):** High-flow O2 to BOTH tracheostomy AND face. Remove HME/speaking valve, change inner tube, test patency with suction catheter. Blocked → 3-step tube change (1st same size → 2nd half-size smaller → 3rd over suction catheter → if unsuccessful REMOVE TUBE). Not breathing → 5 rescue breaths (mouth/nose if upper airway patent; stoma if obstructed) → CPR 15:2; cover stoma during oral BVM/SGA.',
            '• **Red Flags in Child with Seizures:** Airway/resp failure, fluid-refractory shock, or raised ICP/trauma → Anaesthetise, Intubate, Ventilate, Reverse shock, Neuroprotect. Urgent actions: 10% glucose 3 mL/kg *(SA STG: 2 mL/kg)*, Na+ <125 → 3% NaCl 3–5 mL/kg, IV Ceftriaxone + Aciclovir, check ammonia, **DO NOT DO A LUMBAR PUNCTURE**. CT indications: new prolonged/focal/refractory seizure, new deficit, raised ICP, SOL, VP shunt, trauma, possible NAI (contrast if CVST/abscess).'
          ].join('\n')
        },
        {
          page: 2,
          heading: '2. P-TRAUMATIC, Massive Haemorrhage, POCUS, Organophosphate Poisoning, Hypothermic Arrest & Hyperkalaemia',
          content: [
            '• **P-TRAUMATIC (Feb 2024):** **T**XA 15 mg/kg (max 1 g) then 2 mg/kg/hr × 8h | **R**esuscitation (MHP, normotensive unless post-pubertal, limit crystalloid) | **A**void hypothermia (>36°C) | **U**nstable → Damage Control Surgery (<90 min) | **M**etabolic (lactate >5 or rising → stop surgery & PCCU) | **A**void vasoconstrictors (doubles mortality except SCI/TBI) | **T**est clotting (q15 mL/kg PRBC; Plt >75, INR/aPTTR ≤1.5, Fib >1.5 g/L) | **I**maging | **C**alcium gluconate 10% 0.5 mL/kg (ionised Ca >1.0; routinely after MHP pack 1).',
            '• **Massive Haemorrhage (MHP):** Triggered if haemorrhagic shock unresponsive to 20 mL/kg fluid. Do NOT wait for lab results! 1:1 warmed RBC + plasma 10 mL/kg + Platelets 10 mL/kg + Cryo 10 mL/kg + Ca2+. Aims: Hb >80 g/L, Plt >75, APTT/PT <1.5, Fib >1.5, iCa >1.0, Lactate <2.0, pH >7.35, Temp >36°C.',
            '• **POCUS (5 Zones):** Heart (≥2 views: filling, function, PA pressure, effusion/tamponade) | Lung (B-lines, absent sliding + lung point = pneumothorax, effusion, consolidation) | Fluid (subcostal IVC) | Abdomen (Morrison, splenorenal, Douglas, bladder, hydronephrosis) | Cranial (fontanelle: SDH, sagittal sinus thrombosis, IVH, Vein of Galen).',
            '• **Organophosphate Poisoning:** Decontaminate & bag clothes. Asymptomatic → observe 4h. Cholinergic symptoms → **Atropine 20 mcg/kg IV** (repeat until dry chest) + **Pralidoxime 30 mg/kg IV over 20m then 8 mg/kg/h (max 12 g/24h)**. *(SA STG/Bara: Atropine 0.02–0.05 mg/kg doubling q5–10m; never delay Atropine waiting for Pralidoxime.)*',
            '• **Hypothermic Cardiac Arrest (<30°C vs 30–35°C):** <30°C → max **3 DC shocks ONLY**, withhold Adrenaline & Amiodarone until >30°C, external + core rewarming. 30–35°C → DC shock q2m, **double Adrenaline interval (q8min)** until 35°C. Rewarm 0.25–0.5°C/h; resuscitate until ≥32°C.',
            '• **Hyperkalaemia:** Arrhythmia → **IV Calcium 0.1 mmol/kg** (~0.5 mL/kg 10% Ca gluconate). Nebulised **Salbutamol 2.5–10 mg**. Still high → check pH: **<7.34** → **NaHCO3 1–2 mmol/kg IV**; **>7.35** → **10% Glucose 5 mL/kg + Insulin 0.05 U/kg/h** *(Bara PICU: 0.1 U/kg)*. **Calcium Resonium 1 g/kg PO/PR** → plan dialysis.'
          ].join('\n')
        }
      ]
    }
  ];

  const BATCH2_MCQS = [
    {
      id: 'v20-apls2-q001', specialty_id: 'neonatology', subspecialty: 'APLS 7th Edition', section: 'APLS 7e: Newborn Life Support',
      source_document: 'Resuscitation Council UK newborn resuscitation 7e 2023.pdf', source_question_number: 21, source_page: 1,
      stem: 'A preterm infant at 29 weeks gestation is delivered apnoeic. According to the Resuscitation Council UK / APLS 7e Newborn Life Support algorithm, what are the correct thermal care, initial inflation pressure, and initial FiO2?',
      options: [
        { key: 'A', text: 'Place UNDRIED in plastic wrap under radiant heat; give 5 inflation breaths at 25 cmH2O with PEEP 5–6 cmH2O and initial FiO2 21–30%.', is_correct: true, explanation: 'Preterm <32w: place undried in plastic wrap + radiant heat, start inflation breaths at 25 cmH2O (vs 30 cmH2O term) with PEEP 5–6 cmH2O, and FiO2 21–30% for 28–31w (30% for <28w).' },
        { key: 'B', text: 'Dry thoroughly before wrapping; start inflation breaths at 35 cmH2O in 100% oxygen.', is_correct: false, explanation: 'Infants <32w are placed UNDRIED into plastic wrap; 100% O2 is reserved for chest compressions.' },
        { key: 'C', text: 'Begin 3:1 chest compressions immediately before giving inflation breaths.', is_correct: false, explanation: 'Effective ventilation (30 seconds with chest rise) ALWAYS precedes chest compressions.' },
        { key: 'D', text: 'Target pre-ductal SpO2 of 98% by 2 minutes of life.', is_correct: false, explanation: 'Acceptable pre-ductal SpO2 targets are 65% at 2 min, 85% at 5 min, and 90% at 10 min.' }
      ],
      correct_key: 'A', explanation_correct: 'Preterm <32 weeks are placed undried in plastic wrap under radiant heat, ventilated with 5 inflation breaths at 25 cmH2O (PEEP 5–6 cmH2O) and initial FiO2 21–30% (28–31w) or 30% (<28w).', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls2-q002', specialty_id: 'neurology', subspecialty: 'APLS 7th Edition', section: 'APLS 7e: Red Flags in Seizures',
      source_document: 'Red flags in the child with seizures 7e 2023.pdf', source_question_number: 22, source_page: 1,
      stem: 'A 2-year-old boy presents in status epilepticus with a serum sodium of 119 mmol/L and a right-sided focal motor seizure. According to APLS 7th Edition Red Flags in the Child with Seizures, which action is CONTRAINDICATED and what is the correct treatment for his hyponatraemia?',
      options: [
        { key: 'A', text: 'DO NOT perform a lumbar puncture; treat hyponatraemia (<125 mmol/L) with 3–5 mL/kg of 3% sodium chloride and arrange a CT scan.', is_correct: true, explanation: 'APLS 7e explicitly warns DO NOT DO A LUMBAR PUNCTURE during acute seizure red flags; treat Na+ <125 mmol/L with 3–5 mL/kg 3% NaCl, and new focal/prolonged seizures are clear indications for CT scan.' },
        { key: 'B', text: 'Perform an immediate lumbar puncture before giving antibiotics or 3% NaCl.', is_correct: false, explanation: 'LP is strictly contraindicated during acute status epilepticus/red flags.' },
        { key: 'C', text: 'Correct hyponatraemia with 20 mL/kg of 5% dextrose.', is_correct: false, explanation: '5% dextrose is hypotonic and worsens cerebral oedema and hyponatraemia.' },
        { key: 'D', text: 'CT scan is not indicated unless the child has a VP shunt.', is_correct: false, explanation: 'New focal seizure and new prolonged seizure are both independent CT indications.' }
      ],
      correct_key: 'A', explanation_correct: 'Never perform a lumbar puncture during acute seizure red flags; treat hyponatraemic seizures (<125 mmol/L) with 3–5 mL/kg 3% NaCl and perform CT imaging for new focal/prolonged seizures.', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls2-q003', specialty_id: 'emergency', subspecialty: 'APLS 7th Edition', section: 'APLS 7e: NTSP Tracheostomy Emergency',
      source_document: 'National Tracheostomy Safety Project tracheostomy emergency management 7e 2023.pdf', source_question_number: 23, source_page: 1,
      stem: 'A 3-year-old child with a tracheostomy develops sudden severe respiratory distress and cyanosis. You apply high-flow oxygen to BOTH the tracheostomy and the face, remove the speaking valve, and cannot pass a suction catheter. What is the exact NTSP / APLS 7e emergency tube change sequence?',
      options: [
        { key: 'A', text: 'Deflate cuff (if present): 1st try same-size tube → 2nd try half-size smaller tube → 3rd try over a suction catheter to guide → if unsuccessful, REMOVE THE TUBE.', is_correct: true, explanation: 'NTSP Paediatric Emergency Tracheostomy Change: deflate cuff → 1st same size → 2nd half-size smaller → 3rd over suction catheter → if unsuccessful, remove the obstructed tube and assess breathing / ventilate orally (covering stoma) or via stoma.' },
        { key: 'B', text: 'Leave the blocked tracheostomy tube in place and attempt high-pressure bagging through it.', is_correct: false, explanation: 'A blocked tube must be changed or removed immediately.' },
        { key: 'C', text: 'Apply oxygen ONLY to the tracheostomy stoma, never the face.', is_correct: false, explanation: 'Always apply high-flow oxygen to BOTH the tracheostomy AND the face.' },
        { key: 'D', text: 'Immediately attempt oral intubation with a tube one full size larger than the tracheostomy.', is_correct: false, explanation: 'Secondary emergency oral intubation uses an uncut ETT half a size SMALLER than the tracheostomy tube, advanced beyond the stoma.' }
      ],
      correct_key: 'A', explanation_correct: 'NTSP emergency tracheostomy change sequence: 1st same size → 2nd half-size smaller → 3rd over suction catheter → if unsuccessful, remove the tube and proceed to emergency oxygenation.', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls2-q004', specialty_id: 'surgery', subspecialty: 'APLS 7th Edition', section: 'APLS 7e: P-TRAUMATIC & Massive Haemorrhage',
      source_document: 'PTRAUMATIC 7e 2023 - Feb24.pdf', source_question_number: 24, source_page: 1,
      stem: 'In the APLS 7th Edition P-TRAUMATIC checklist (Feb 2024), what is the correct Tranexamic Acid (TXA) regimen, damage control surgery target time, and routine Calcium Gluconate rule?',
      options: [
        { key: 'A', text: 'TXA 15 mg/kg bolus (max 1 g) then 2 mg/kg/hr × 8h (max 125 mg/hr); Damage Control Surgery <90 min; 0.5 mL/kg 10% Calcium Gluconate over 10 min routinely after MHP pack 1 (keep ionised Ca >1.0 mmol/L).', is_correct: true, explanation: 'All three figures match APLS 7e P-TRAUMATIC verbatim (plus avoid vasoconstrictors as inappropriate use doubles mortality, and stop surgery if lactate >5 mmol/L or rising).' },
        { key: 'B', text: 'TXA 50 mg/kg bolus only; Damage Control Surgery <4 hours; avoid Calcium in trauma.', is_correct: false, explanation: 'TXA is 15 mg/kg bolus + 2 mg/kg/hr × 8h; DCS target is <90 min; Calcium is given routinely after MHP pack 1.' },
        { key: 'C', text: 'Start Noradrenaline early in all bleeding trauma children to maintain hypertension.', is_correct: false, explanation: 'P-TRAUMATIC specifically warns that inappropriate vasoconstrictors DOUBLE mortality (except SCI/TBI).' },
        { key: 'D', text: 'Target Fibrinogen >0.5 g/L and Platelets >20×10⁹/L.', is_correct: false, explanation: 'Targets are Platelets >75×10⁹/L, INR & aPTTR ≤1.5, and Fibrinogen >1.5 g/L.' }
      ],
      correct_key: 'A', explanation_correct: 'P-TRAUMATIC: TXA 15 mg/kg (max 1 g) + 2 mg/kg/hr × 8h; DCS <90 min; 0.5 mL/kg 10% Calcium Gluconate routinely after MHP pack 1 to maintain ionised Ca >1.0 mmol/L.', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls2-q005', specialty_id: 'emergency', subspecialty: 'APLS 7th Edition', section: 'APLS 7e: Major Trauma Calculations',
      source_document: 'Paediatric major trauma calculations 7e Oct 2024.pdf', source_question_number: 25, source_page: 1,
      stem: 'A 6-month-old infant (8 kg) sustains a major femur fracture and requires IV Paracetamol and IV Morphine analgesia. According to the APLS 7e (Oct 2024) Paediatric Major Trauma & Analgesia Calculations chart, what are the correct IV doses?',
      options: [
        { key: 'A', text: 'IV Paracetamol 80 mg (10 mg/kg because weight <10 kg) and IV Morphine 0.4–0.8 mg (50–100 mcg/kg).', is_correct: true, explanation: 'On the APLS 7e Major Trauma Chart, IV Paracetamol is 10 mg/kg for children <10 kg (80 mg for 8 kg) and 15 mg/kg for ≥10 kg (max 1 g); IV Morphine is 50–100 mcg/kg (0.4–0.8 mg for 8 kg).' },
        { key: 'B', text: 'IV Paracetamol 120 mg (15 mg/kg) and IV Morphine 2 mg.', is_correct: false, explanation: 'Under 10 kg, IV Paracetamol is reduced to 10 mg/kg (not 15 mg/kg), and 2 mg Morphine is a 2.5× overdose for an 8 kg infant.' },
        { key: 'C', text: 'IV Paracetamol 200 mg and IV Fentanyl 50 mcg.', is_correct: false, explanation: 'Fentanyl for 8 kg is 0.5–1 mcg/kg = 4–8 mcg (50–100 mcg is for >40 kg).' },
        { key: 'D', text: 'Intraosseous route is contraindicated for trauma analgesia.', is_correct: false, explanation: 'The chart explicitly states ALL listed doses can be given IV or IO.' }
      ],
      correct_key: 'A', explanation_correct: 'For an 8 kg infant (<10 kg), APLS 7e IV Paracetamol is 10 mg/kg (80 mg) and IV/IO Morphine is 50–100 mcg/kg (0.4–0.8 mg).', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls2-q006', specialty_id: 'picu', subspecialty: 'APLS 7th Edition', section: 'APLS 7e: POCUS Algorithm',
      source_document: 'Point of care ultrasound (POCUS) algorithm 7e 2023.pdf', source_question_number: 26, source_page: 1,
      stem: 'During bedside POCUS in a critically ill ventilated child with sudden hypoxia and hypotension, lung ultrasound demonstrates ABSENCE of pleural sliding with a visible lung point, and subcostal IVC shows fixed distension. What is the diagnosis and preload interpretation?',
      options: [
        { key: 'A', text: 'Pneumothorax (absent pleural sliding + lung point) with elevated preload / likely fluid non-responder (fixed IVC distension).', is_correct: true, explanation: 'Per the APLS 7e POCUS algorithm: absent pleural sliding with lung point = pneumothorax; fixed IVC distension = ↑preload (likely fluid non-responder, consistent with obstructive shock from tension pneumothorax).' },
        { key: 'B', text: 'Pulmonary oedema with hypovolaemic fluid responsiveness.', is_correct: false, explanation: 'Pulmonary oedema shows B-lines; hypovolaemia shows a collapsed IVC.' },
        { key: 'C', text: 'Normal lung aeration with normal respiratory IVC variation.', is_correct: false, explanation: 'Absent pleural sliding + lung point is specific for pneumothorax.' },
        { key: 'D', text: 'Isolated lobar consolidation requiring a 40 mL/kg fluid bolus.', is_correct: false, explanation: 'Fixed IVC distension indicates elevated preload / obstructive shock — decompress the pneumothorax.' }
      ],
      correct_key: 'A', explanation_correct: 'Absent pleural sliding with a lung point confirms pneumothorax, and fixed IVC distension indicates ↑preload (likely fluid non-responder).', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls2-q007', specialty_id: 'emergency', subspecialty: 'APLS 7th Edition', section: 'APLS 7e: Organophosphate Poisoning',
      source_document: 'Organophosphate poisoning 7e 2023.pdf', source_question_number: 27, source_page: 1,
      stem: 'A 4-year-old boy (15 kg) ingests an organophosphate pesticide and arrives with profuse salivation, sweating, pinpoint pupils, and severe bronchorrhoea. After decontamination and IV access, what is the APLS 7th Edition antidote regimen (and key SA hospital note)?',
      options: [
        { key: 'A', text: 'Atropine 20 mcg/kg (300 mcg) IV + Pralidoxime 30 mg/kg (450 mg) IV over 20 min then 8 mg/kg/h (max 12 g/24h), repeating Atropine 20 mcg/kg until symptoms resolve (SA note: never delay escalating Atropine if Pralidoxime is unavailable).', is_correct: true, explanation: 'APLS 7e Organophosphate algorithm: Atropine 20 mcg/kg IV + Pralidoxime 30 mg/kg over 20 min then 8 mg/kg/h (max 12 g/24h), repeating Atropine 20 mcg/kg until dry chest/resolved, then admit PCCU.' },
        { key: 'B', text: 'Observe for 4 hours without Atropine and discharge if pupils remain pinpoint.', is_correct: false, explanation: '4-hour observation is ONLY for completely asymptomatic exposures.' },
        { key: 'C', text: 'Give Flumazenil 10 mcg/kg IV and withhold Atropine until Pralidoxime arrives.', is_correct: false, explanation: 'Flumazenil is for benzodiazepine overdose; Atropine is immediately life-saving in organophosphate poisoning.' },
        { key: 'D', text: 'Give a single dose of Atropine 5 mcg/kg and never repeat it.', is_correct: false, explanation: 'Atropine must be repeated aggressively until bronchorrhoea/respiratory secretions clear.' }
      ],
      correct_key: 'A', explanation_correct: 'APLS 7e treats symptomatic organophosphate poisoning with Atropine 20 mcg/kg IV (repeated until symptoms resolve) plus Pralidoxime 30 mg/kg IV over 20 min then 8 mg/kg/h (max 12 g/24h); in SA state hospitals where oximes may be unavailable, escalate Atropine without delay.', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls2-q008', specialty_id: 'emergency', subspecialty: 'APLS 7th Edition', section: 'APLS 7e: Hypothermic Cardiac Arrest',
      source_document: 'Hypothermic child in cardiac arrest 7e v2 - Oct 2023.pdf', source_question_number: 28, source_page: 1,
      stem: 'A 6-year-old child pulled from icy water is in ventricular fibrillation with an oesophageal core temperature of 28.5°C. According to APLS 7th Edition (Oct 2023), how should defibrillation and resuscitation drugs be managed below 30°C vs between 30°C and 35°C?',
      options: [
        { key: 'A', text: 'Below 30°C: deliver 3 DC shocks ONLY (2 min CPR between) and WITHHOLD Adrenaline & Amiodarone until >30°C (external + core rewarming); between 30–35°C: DC shock q2min and DOUBLE the Adrenaline interval (every 8 min) until 35°C.', is_correct: true, explanation: 'APLS 7e Hypothermic Arrest: <30°C = max 3 DC shocks, NO Adrenaline/Amiodarone, external + core rewarming; 30–35°C = double Adrenaline interval (every 8 min) until 35°C; resuscitate until ≥32°C or cannot be raised.' },
        { key: 'B', text: 'Below 30°C: give double-dose Adrenaline every 2 minutes and continuous shocks.', is_correct: false, explanation: 'Drugs accumulate toxically below 30°C and myocardium is refractory after 3 shocks until rewarmed >30°C.' },
        { key: 'C', text: 'Rewarm rapidly at 5°C per hour using 50°C IV fluids.', is_correct: false, explanation: 'Target rewarming rate is 0.25–0.5°C/hr (IV fluids warmed to 39°C, ventilator gases/lavage 42°C) to reduce haemodynamic instability.' },
        { key: 'D', text: 'Stop resuscitation immediately if core temperature is below 30°C.', is_correct: false, explanation: 'Resuscitate until core temp ≥32°C or cannot be raised despite active rewarming.' }
      ],
      correct_key: 'A', explanation_correct: 'Below 30°C: max 3 DC shocks only, withhold Adrenaline & Amiodarone, and use external + core rewarming. Between 30°C and 35°C: double the Adrenaline interval (every 8 minutes) until 35°C.', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls2-q009', specialty_id: 'nephrology', subspecialty: 'APLS 7th Edition', section: 'APLS 7e: Hyperkalaemia',
      source_document: 'Hyperkalaemia 7e 2023.pdf', source_question_number: 29, source_page: 1,
      stem: 'A 5-year-old boy with acute kidney injury has serum K+ 7.3 mmol/L, peaked T waves with widened QRS complexes (arrhythmia), and arterial pH 7.26. Following the APLS 7th Edition Hyperkalaemia algorithm, what is the immediate first drug and how does blood pH guide subsequent therapy if K+ stays high after nebulised salbutamol?',
      options: [
        { key: 'A', text: 'Immediate IV Calcium 0.1 mmol/kg (~0.5 mL/kg 10% Calcium Gluconate) for myocardial stabilisation → Nebulised Salbutamol 2.5–10 mg → because pH is <7.34, give Sodium Bicarbonate 1–2 mmol/kg IV (vs Glucose 10% 5 mL/kg + Insulin 0.05 U/kg/h if pH >7.35), then Calcium Resonium 1 g/kg PO/PR & plan dialysis.', is_correct: true, explanation: 'APLS 7e Hyperkalaemia: Arrhythmia → IV Calcium 0.1 mmol/kg first; then Nebulised Salbutamol 2.5–10 mg; if K+ remains high, pH <7.34 → NaHCO3 1–2 mmol/kg IV, pH >7.35 → 10% Glucose 5 mL/kg + Insulin 0.05 U/kg/h IV; plus Calcium Resonium 1 g/kg PO/PR & dialysis.' },
        { key: 'B', text: 'Give oral Calcium Resonium first and avoid IV Calcium.', is_correct: false, explanation: 'ECG arrhythmia mandates immediate IV Calcium to prevent cardiac arrest.' },
        { key: 'C', text: 'Give Sodium Bicarbonate ONLY when pH is >7.35.', is_correct: false, explanation: 'Sodium Bicarbonate 1–2 mmol/kg IV is chosen when pH <7.34 (acidotic).' },
        { key: 'D', text: 'Give IV Insulin 0.5 units/kg bolus without glucose.', is_correct: false, explanation: 'Insulin must always be paired with 10% Glucose 5 mL/kg to prevent severe hypoglycaemia, and APLS 7e uses 0.05 U/kg/h (Bara PICU: 0.1 U/kg).' }
      ],
      correct_key: 'A', explanation_correct: 'Arrhythmia → IV Calcium 0.1 mmol/kg first → Nebulised Salbutamol 2.5–10 mg → pH <7.34 gives NaHCO3 1–2 mmol/kg IV (pH >7.35 gives 10% Glucose 5 mL/kg + Insulin 0.05 U/kg/h) → Calcium Resonium 1 g/kg PO/PR → plan dialysis.', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'v20-apls2-q010', specialty_id: 'surgery', subspecialty: 'APLS 7th Edition', section: 'APLS 7e: Massive Haemorrhage',
      source_document: 'Massive haemorrhage in trauma 7e 2023.pdf', source_question_number: 30, source_page: 1,
      stem: 'A 7-year-old boy in haemorrhagic shock after a pedestrian-vehicle accident fails to respond to 20 mL/kg of initial fluid. According to APLS 7th Edition Massive Haemorrhage in Trauma, which set of therapeutic resuscitation targets should guide ongoing blood product therapy?',
      options: [
        { key: 'A', text: 'Hb >80 g/L, Platelets >75×10⁹/L, APTT & PT ratio <1.5, Fibrinogen >1.5 g/L, Ionised Ca >1.0 mmol/L, Lactate <2.0 mmol/L, pH >7.35, Temp >36°C, avoid hyperkalaemia.', is_correct: true, explanation: 'These are the exact 9 therapeutic aims of the APLS 7e Massive Haemorrhage Protocol (using 1:1 warmed RBC + plasma 10 mL/kg, platelets 10 mL/kg, cryo 10 mL/kg, TXA, and calcium — without waiting for lab results to start).' },
        { key: 'B', text: 'Wait for full crossmatch and coagulation results before giving the first blood transfusion.', is_correct: false, explanation: 'APLS 7e explicitly warns: DO NOT wait for blood results before starting resuscitation.' },
        { key: 'C', text: 'Target Hb >140 g/L, Temp 34°C, and Lactate <6.0 mmol/L.', is_correct: false, explanation: 'Target is Hb >80 g/L, normothermia >36°C, and Lactate <2.0 mmol/L.' },
        { key: 'D', text: 'Give 60 mL/kg of 0.9% NaCl before declaring Massive Haemorrhage Protocol.', is_correct: false, explanation: 'Declare MHP once haemorrhagic shock has NO response to 20 mL/kg fluid.' }
      ],
      correct_key: 'A', explanation_correct: 'Declare MHP if haemorrhagic shock is unresponsive to 20 mL/kg fluid; transfuse 1:1 warmed RBC/plasma without waiting for labs, targeting Hb >80 g/L, Plt >75×10⁹/L, PT/APTT <1.5, Fib >1.5 g/L, iCa >1.0, Lactate <2.0, pH >7.35, Temp >36°C.', images: [], review_flags: [], origin: 'source_derived'
    }
  ];

  const BATCH2_FLASHCARDS = [
    { id: 'fc-v20-25', specialty_id: 'neonatology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'Newborn Life Support (<32w Preterm): Thermal care, inflation pressure, FiO2 & pre-ductal SpO2 targets?', back: 'Place UNDRIED in plastic wrap + radiant heat. 5 inflation breaths at 25 cmH2O (vs 30 cmH2O term) + PEEP 5–6 cmH2O. FiO2: 28–31w 21–30% | <28w 30%. Pre-ductal SpO2: 2m 65% | 5m 85% | 10m 90%.', source_document: 'Resuscitation Council UK newborn resuscitation 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-26', specialty_id: 'neurology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Red Flags in Seizures: Urgent interventions, forbidden procedure & CT indications?', back: 'Urgent: 10% glucose 3 mL/kg (SA STG: 2 mL/kg); Na+ <125 → 3% NaCl 3–5 mL/kg; IV Ceftriaxone + Aciclovir; check ammonia. FORBIDDEN: DO NOT DO A LUMBAR PUNCTURE! CT: new prolonged/focal/refractory seizure, new deficit, raised ICP, SOL, VP shunt, trauma, possible NAI (contrast if CVST/abscess).', source_document: 'Red flags in the child with seizures 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-27', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'NTSP Paediatric Tracheostomy Emergency: 3-step tube change rule & O2 delivery rule?', back: 'Apply high-flow O2 to BOTH tracheostomy AND face. If suction catheter won’t pass: 1st same-size tube → 2nd half-size smaller → 3rd over suction catheter → if unsuccessful REMOVE TUBE. Cover stoma during oral BVM/SGA; 5 rescue breaths then CPR 15:2.', source_document: 'National Tracheostomy Safety Project tracheostomy emergency management 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-28', specialty_id: 'surgery', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'Spell out the APLS 7e P-TRAUMATIC mnemonic (Feb 2024)!', back: 'T: TXA (15 mg/kg then 2 mg/kg/hr × 8h)\nR: Resuscitation (MHP, normotensive)\nA: Avoid hypothermia (>36°C)\nU: Unstable? Damage control surgery (<90m)\nM: Metabolic (lactate >5 → stop surgery)\nA: Avoid vasoconstrictors (doubles mortality)\nT: Test clotting (Plt >75, INR/aPTTR ≤1.5, Fib >1.5)\nI: Imaging\nC: Calcium gluconate (0.5 mL/kg 10%, iCa >1.0).', source_document: 'PTRAUMATIC 7e 2023 - Feb24.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-29', specialty_id: 'surgery', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Massive Haemorrhage Protocol (MHP): Trigger & 9 Therapeutic Aims?', back: 'Trigger: Haemorrhagic shock unresponsive to 20 mL/kg fluid (do NOT wait for labs!).\nAims: Hb >80 g/L | Plt >75×10⁹/L | APTT & PT <1.5 | Fibrinogen >1.5 g/L | Ionised Ca >1.0 mmol/L | Lactate <2.0 mmol/L | pH >7.35 | Temp >36°C | Avoid hyperkalaemia.', source_document: 'Massive haemorrhage in trauma 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-30', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Major Trauma Chart: Key weight cut-offs for IV Paracetamol, 10% Ca Gluconate, Morphine & Fentanyl?', back: 'IV Paracetamol: <10 kg = 10 mg/kg | ≥10 kg = 15 mg/kg (max 1 g).\n10% Ca Gluconate: 0.5 mL/kg (>20 kg: max 10 mL).\nMorphine: 50–100 mcg/kg (>40 kg: 2–10 mg).\nFentanyl: 0.5–1 mcg/kg (>40 kg: 50–100 mcg).', source_document: 'Paediatric major trauma calculations 7e Oct 2024.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-31', specialty_id: 'picu', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e POCUS Algorithm: What are the 5 anatomical zones & what confirms pneumothorax?', back: '5 zones: Heart (≥2 views), Lung, Fluid (subcostal IVC), Abdomen (Morrison/splenorenal/Douglas/bladder), Cranial (infant anterior fontanelle).\nPneumothorax: Absence of pleural sliding WITH a lung point.', source_document: 'Point of care ultrasound (POCUS) algorithm 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-32', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Organophosphate Poisoning: Atropine & Pralidoxime doses + observation time if asymptomatic?', back: 'Asymptomatic: observe 4h then discharge.\nSymptomatic: Atropine 20 mcg/kg IV (repeat until dry chest/resolved) + Pralidoxime 30 mg/kg IV over 20 min then 8 mg/kg/h (max 12 g/24h). SA Note: Never delay escalating Atropine if oximes are unavailable.', source_document: 'Organophosphate poisoning 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-33', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Hypothermic Cardiac Arrest: Defibrillation & Adrenaline rules for <30°C vs 30–35°C?', back: '<30°C: Max 3 DC shocks ONLY (2 min CPR between); WITHHOLD Adrenaline & Amiodarone until >30°C; external + core rewarming.\n30–35°C: DC shock q2m; DOUBLE Adrenaline interval (every 8 min) until 35°C.\nRewarm 0.25–0.5°C/h; resuscitate until ≥32°C.', source_document: 'Hypothermic child in cardiac arrest 7e v2 - Oct 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-34', specialty_id: 'nephrology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Hyperkalaemia: Arrhythmia drug, Salbutamol dose & pH cut-off for NaHCO3 vs Glucose-Insulin?', back: 'Arrhythmia → IV Calcium 0.1 mmol/kg (~0.5 mL/kg 10% Ca gluconate).\nNebulised Salbutamol 2.5–10 mg.\nStill high: pH <7.34 → NaHCO3 1–2 mmol/kg IV | pH >7.35 → 10% Glucose 5 mL/kg + Insulin 0.05 U/kg/h IV (Bara PICU: 0.1 U/kg).\nRemove K+: Calcium Resonium 1 g/kg PO/PR → dialysis.', source_document: 'Hyperkalaemia 7e 2023.pdf', source_page: 1, origin: 'source_derived' }
  ];

  if (window.HUB_DB) {
    if (Array.isArray(window.HUB_DB.study_notes)) {
      const existingIds = new Set(window.HUB_DB.study_notes.map(n => n.id));
      BATCH2_STUDY_NOTES.forEach(n => { if (!existingIds.has(n.id)) window.HUB_DB.study_notes.push(n); });
    }
    if (Array.isArray(window.HUB_DB.questions)) {
      const existingQ = new Set(window.HUB_DB.questions.map(q => q.id));
      BATCH2_MCQS.forEach(q => { if (!existingQ.has(q.id)) window.HUB_DB.questions.push(q); });
    }
  }
  if (window.HUB_CURATED && Array.isArray(window.HUB_CURATED.compendium_flashcards)) {
    const existingFc = new Set(window.HUB_CURATED.compendium_flashcards.map(f => f.id));
    BATCH2_FLASHCARDS.forEach(f => { if (!existingFc.has(f.id)) window.HUB_CURATED.compendium_flashcards.push(f); });
  }
})();


/* ============================================================================
 * BATCH 3 ADDITIONS (v20.2): APLS 7th Edition Airway, Coma, Arrest, Burns & Bradycardia
 * ============================================================================ */
(function () {
  'use strict';

  const BATCH3_STUDY_NOTES = [
    {
      id: 'note-apls-batch3-airway-burns-arrest',
      specialty_id: 'emergency',
      title: 'APLS 7th Ed (Batch 3): Airway Rescue, DOPES, Coma, Cardiac Arrest, Burns & Bradycardia',
      source_document: 'APLS 7th Edition (2023) — Batch 3 (10 Algorithms)',
      tags: ['APLS 7e', 'FBAO', 'Failed Intubation', 'DOPES', 'Coma', 'Cardiac Arrest', 'Burns', 'Lund-Browder', 'Bradycardia', 'SA STG Priority'],
      content: [
        '## 1. Foreign Body Airway Obstruction (Choking)',
        '- **Effective cough**: Encourage coughing and monitor continuously.',
        '- **Ineffective cough + Conscious**: Infant (<1 yr) = alternate **5 back blows → 5 chest thrusts** (NO abdominal thrusts). Child (≥1 yr) = alternate **5 back blows → 5 chest thrusts** (consider abdominal thrusts in older children).',
        '- **NEVER perform blind finger sweeps** in any age group.',
        '- **Unconscious**: Open airway → remove foreign body ONLY if clearly visible → attempt **5 rescue breaths** → Paediatric BLS (**15:2**). Admit after relief for observation; urgent ENT & Anaesthetics if unrelieved.',
        '',
        '## 2. Emergency Induction Checklist & Failed Intubation (Plan A → B → Surgical)',
        '- **4-Column Induction Checklist**: Prepare for Difficulty (Plan B/CICO, ECMO) | Equipment (ECG, BP, SpO2, **Capnography**, 2 laryngoscopes, cuffed/uncuffed ETTs, dilute adrenaline & fluid boluses) | Patient (pre-O2, NGT, IV/IO) | Team (Leader, 1st/2nd Intubator, Cricoid, Assistant, Drugs, MILS).',
        '- **Failed Intubation Plan A**: Direct laryngoscopy capped at **NOT MORE THAN 4 attempts**; optimise oxygenation, neck/head position, bougie, external laryngeal manipulation, NGT/OGT decompression.',
        '- **Unsuccessful Plan A → SGA (LMA/iGel) + 100% O2 + NGT/OGT** → **Plan B**: Video laryngoscopy (Airtraq/McGrath/Glidescope) or fibreoptic via LMA.',
        '- **ENT available**: Lindholm laryngoscope + Hopkins rod / Rigid bronchoscope. **No ENT / failed**: Open surgical airway (**Tracheotomy**; cricothyroidotomy ONLY if anatomy is clearly palpable in older children).',
        '',
        '## 3. DOPES — Sudden Deterioration in the Intubated Child',
        '- **D — Displaced ETT**: Endobronchial (unilateral breath sounds → withdraw slightly) or Oesophageal (no ETCO2 → remove immediately & mask ventilate).',
        '- **O — Obstructed ETT**: Kinked tube (straighten) or mucus/blood plug (suction full length; if unresolved remove & mask ventilate).',
        '- **P — Tension Pneumothorax**: High peak pressures, rapid ↓SpO2 & loss of cardiac output → immediate needle decompression.',
        '- **E — Equipment**: Disconnection, leak, O2 failure, deflated cuff → disconnect ventilator & hand-ventilate with 100% O2.',
        '- **S — Stomach / Abdominal Splinting**: ↓Tidal volumes & ↑airway pressures → decompress via OGT/NGT.',
        '',
        '## 4. Initial Management of Coma',
        '- Stabilise ABC + high-flow O2 (urgent intubation if insecure airway/inadequate breathing) → IV/IO access → **Check blood glucose immediately**.',
        '- **Hypoglycaemia (<2.8 mmol/L)**: **SA STG Priority = 2 mL/kg of 10% dextrose IV** *(APLS 7e lists 3 mL/kg 10% glucose)*.',
        '- **Unresponsive**: Consider intubation/ventilation + **Naloxone trial** (SA STG 18.1.10: 0.1 mg/kg IV; Bara PICU: 0.01 mg/kg IV).',
        '- Screen for **raised ICP** (do NOT perform LP!), give empiric IV Ceftriaxone + Aciclovir if CNS infection possible, arrange neuroimaging & specialist teams.',
        '',
        '## 5. Cardiac Arrest (Basic & Expanded) & Paediatric Bradycardia',
        '- **Arrest Sequence**: Unresponsive + not breathing normally → **5 rescue breaths** → **CPR 15:2** → ECG/defib.',
        '- **Non-Shockable (Asystole/PEA)**: **Adrenaline 10 mcg/kg IV/IO IMMEDIATELY**, then every 4 min.',
        '- **Shockable (VF/pVT)**: **Shock 4 J/kg** → 2 min CPR → Adrenaline 10 mcg/kg after 3rd shock then every alternate shock; **Amiodarone 5 mg/kg** after 3rd & 5th shocks ONLY.',
        '- **4Hs & 4Ts**: Hypoxia, Hypovolaemia, Hyperkalaemia/metabolic, Hypothermia | Tension pneumothorax, Tamponade, Toxins, Thromboembolic. **Post-ROSC**: SpO2 94–98%, normal PaCO2, normotension, TTM, glucose control.',
        '- **Bradycardia**: If **unresponsive & HR <60 bpm despite O2 → START CHEST COMPRESSIONS!** If shocked with pulse → treat hypoxia first → **Atropine 20 mcg/kg** (APLS max 1.2 mg; Bara PICU min 100 mcg, max 0.5 mg) → **Adrenaline 0.5 mcg/kg** titrated to effect → consider infusion/pacing.',
        '',
        '## 6. Paediatric Burns — Lund & Browder BSA & Parkland Fluids',
        '- **Lund & Browder Half-Head (A)**: Birth **9.5%** | 1y **8.5%** | 5y **6.5%** | 10y **5.5%** | 15y **4.5%** (each Thigh B: 2.75% → 4.5%; each Lower Leg C: 2.5% → 3.25%; Trunk 13% front + 13% back).',
        '- **SA Paediatric STG Priority (>10% TBSA)**: **Parkland 4 mL × kg × %TBSA** (Ringer’s Lactate) — half over first 8h **from time of burn**, half over next 16h + normal maintenance fluids (4-2-1 rule). *(APLS 7e / Mersey Burns example uses 3 mL × kg × %TBSA Hartmann’s).*'
      ].join('\n')
    }
  ];

  const BATCH3_MCQS = [
    {
      id: 'mcq-v20-31', specialty_id: 'emergency', source_document: 'Foreign body airway obstruction 7e 2023.pdf', source_page: 1,
      question_text: 'A conscious 8-month-old infant presents with sudden choking and an INEFFECTIVE silent cough. According to APLS 7th Edition, what is the correct immediate physical sequence?',
      options: [
        { key: 'A', text: 'Alternate 5 back blows and 5 chest thrusts; strictly avoid abdominal thrusts and blind finger sweeps.', is_correct: true, explanation: 'In conscious infants (<1 year) with an ineffective cough, alternate 5 back blows and 5 chest thrusts. Abdominal thrusts and blind finger sweeps are contraindicated.' },
        { key: 'B', text: 'Perform 5 abdominal thrusts (Heimlich manoeuvre) followed by a blind finger sweep of the oropharynx.', is_correct: false, explanation: 'Both abdominal thrusts in infants and blind finger sweeps are strictly contraindicated.' },
        { key: 'C', text: 'Encourage the infant to keep coughing and observe without physical intervention.', is_correct: false, explanation: 'Encouraging coughing applies only to an EFFECTIVE cough, not a silent/ineffective cough.' },
        { key: 'D', text: 'Start immediate 15:2 chest compressions without back blows.', is_correct: false, explanation: 'CPR 15:2 is initiated if the infant becomes unconscious.' }
      ],
      correct_key: 'A', explanation_correct: 'APLS 7e FBAO: Conscious infant with ineffective cough → alternate 5 back blows + 5 chest thrusts. Never use abdominal thrusts in infants or blind finger sweeps at any age.', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'mcq-v20-32', specialty_id: 'emergency', source_document: 'Failed intubation 7e 2023.pdf', source_page: 1,
      question_text: 'During an emergency paediatric intubation (Plan A direct laryngoscopy), what is the MAXIMUM number of direct laryngoscopy attempts permitted by the APLS 7th Edition Failed Intubation algorithm before escalating to a supraglottic airway?',
      options: [
        { key: 'A', text: 'Not more than 4 attempts, maintaining oxygenation between attempts.', is_correct: true, explanation: 'APLS 7e Failed Intubation explicitly limits Plan A direct laryngoscopy to not more than 4 attempts, then inserts a supraglottic airway (LMA/iGel) + 100% O2 + NGT/OGT decompression.' },
        { key: 'B', text: 'Up to 6 attempts provided SpO2 remains above 80%.', is_correct: false, explanation: 'Exceeding 4 attempts dramatically increases airway oedema and CICO risk.' },
        { key: 'C', text: 'Only 1 attempt before immediate surgical cricothyroidotomy.', is_correct: false, explanation: 'Plan A allows up to 4 optimised attempts, followed by SGA and Plan B (video/fibreoptic) before surgical airway.' },
        { key: 'D', text: 'Unlimited attempts as long as different clinicians try.', is_correct: false, explanation: 'Total direct laryngoscopy attempts are strictly capped at 4.' }
      ],
      correct_key: 'A', explanation_correct: 'Plan A direct laryngoscopy is capped at ≤4 attempts; if unsuccessful, insert an SGA (LMA/iGel), give 100% O2, pass an NGT/OGT, and progress to Plan B.', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'mcq-v20-33', specialty_id: 'picu', source_document: 'Failed intubation 7e 2023.pdf', source_page: 1,
      question_text: 'In a 3-year-old child with a "cannot intubate, cannot oxygenate" emergency where Plan A, SGA, and Plan B have failed and NO ENT expertise is available, what surgical airway does APLS 7th Edition recommend?',
      options: [
        { key: 'A', text: 'Open surgical tracheotomy (reserving cricothyroidotomy ONLY for older children with clearly palpable anatomy).', is_correct: true, explanation: 'APLS 7e specifies open surgical airway: Tracheotomy — cricothyroidotomy ONLY if anatomy is palpable in older children.' },
        { key: 'B', text: 'Blind percutaneous needle cricothyroidotomy as definitive lifelong airway.', is_correct: false, explanation: 'APLS 7e recommends open surgical tracheotomy in young children where cricothyroid membrane landmarks are not palpable.' },
        { key: 'C', text: 'Repeat direct laryngoscopy a 5th and 6th time with a larger uncuffed ETT.', is_correct: false, explanation: 'Further direct laryngoscopy worsens airway trauma and oedema.' },
        { key: 'D', text: 'Nasopharyngeal airway alone without positive-pressure ventilation.', is_correct: false, explanation: 'Inadequate in CICO.' }
      ],
      correct_key: 'A', explanation_correct: 'When ENT rigid bronchoscopy is unavailable or fails in a CICO emergency, APLS 7e recommends open surgical tracheotomy (cricothyroidotomy only if anatomy is palpable in older children).', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'mcq-v20-34', specialty_id: 'picu', source_document: 'DOPES 7e 2023.pdf', source_page: 1,
      question_text: 'A ventilated 2-year-old in PICU suddenly desaturates with high peak inspiratory pressures, absent left-sided breath sounds, and rapidly falling blood pressure. Using the APLS 7e DOPES framework, which letter and immediate intervention apply?',
      options: [
        { key: 'A', text: 'P (Tension Pneumothorax) — immediate needle decompression.', is_correct: true, explanation: 'High peak ventilator pressures + rapid desaturation + loss of cardiac output/hypotension = Tension Pneumothorax (P in DOPES) → immediate needle decompression.' },
        { key: 'B', text: 'S (Stomach splinting) — pass a nasogastric tube only.', is_correct: false, explanation: 'Stomach splinting causes abdominal distension and reduced tidal volumes, not sudden unilateral breath sounds with cardiovascular collapse.' },
        { key: 'C', text: 'E (Equipment) — increase ventilator PEEP to 15 cmH2O.', is_correct: false, explanation: 'Increasing PEEP in tension pneumothorax will precipitate cardiac arrest.' },
        { key: 'D', text: 'D (Endobronchial intubation) — advance the ETT 2 cm further.', is_correct: false, explanation: 'Advancing an ETT worsens right mainstem intubation; and severe hypotension points to tension pneumothorax.' }
      ],
      correct_key: 'A', explanation_correct: 'DOPES: Displaced ETT, Obstructed ETT, tension Pneumothorax (needle decompression), Equipment (hand-ventilate), Stomach/abdominal splinting (OGT/NGT).', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'mcq-v20-35', specialty_id: 'picu', source_document: 'DOPES 7e 2023.pdf', source_page: 1,
      question_text: 'Immediately after repositioning an intubated infant, the capnography (ETCO2) trace abruptly disappears and becomes completely flat while SpO2 begins to drop. Per APLS 7e DOPES, what is the most urgent action?',
      options: [
        { key: 'A', text: 'Suspect oesophageal displacement (D) — remove the ETT immediately, mask ventilate with 100% O2, and prepare to re-intubate.', is_correct: true, explanation: 'No ETCO2 waveform indicates oesophageal displacement (or cardiac arrest) — APLS DOPES mandates removing the ETT, mask ventilating, and re-intubating.' },
        { key: 'B', text: 'Wait 5 minutes to see if the capnograph recalibrates while leaving the ETT in place.', is_correct: false, explanation: 'Delaying removal of an oesophageal ETT causes hypoxic cardiac arrest.' },
        { key: 'C', text: 'Give a 20 mL/kg fluid bolus before checking the airway.', is_correct: false, explanation: 'Airway/ETCO2 loss is an immediate A/B emergency.' },
        { key: 'D', text: 'Administer nebulised adrenaline down the endotracheal tube.', is_correct: false, explanation: 'Incorrect and delays rescue oxygenation.' }
      ],
      correct_key: 'A', explanation_correct: 'In DOPES, loss of ETCO2 = oesophageal ETT displacement until proven otherwise → remove ETT, mask ventilate, and re-intubate.', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'mcq-v20-36', specialty_id: 'neurology', source_document: 'Coma 7e 2023.pdf', source_page: 1,
      question_text: 'A 4-year-old (16 kg) presents acutely comatose (AVPU = U) with a capillary blood glucose of 1.9 mmol/L. Comparing APLS 7th Edition Coma with the South African Paediatric STG, what IV 10% dextrose bolus should you prioritise in a South African hospital?',
      options: [
        { key: 'A', text: 'Prioritise SA Paediatric STG: 2 mL/kg of 10% dextrose IV (32 mL), noting that APLS 7e lists 3 mL/kg (48 mL) for glucose <2.8 mmol/L.', is_correct: true, explanation: 'SA Paediatric STG (Ch 1 & 7.6) uses 2 mL/kg of 10% dextrose IV bolus (with maintenance dextrose & HGT recheck), whereas APLS 7e Coma specifies 3 mL/kg of 10% glucose (<2.8 mmol/L).' },
        { key: 'B', text: 'Give 10 mL/kg of 50% dextrose undiluted via a peripheral cannula.', is_correct: false, explanation: 'Undiluted 50% dextrose causes severe tissue necrosis/hyperosmolarity and must never be given peripherally.' },
        { key: 'C', text: 'Perform an immediate lumbar puncture before correcting the blood glucose.', is_correct: false, explanation: 'Never delay hypoglycaemia treatment, and LP is contraindicated in coma/raised ICP.' },
        { key: 'D', text: 'Give oral sugar water via a spoon despite AVPU = U.', is_correct: false, explanation: 'High aspiration risk in a comatose child.' }
      ],
      correct_key: 'A', explanation_correct: 'SA Paediatric STG prioritises 2 mL/kg of 10% dextrose IV for hypoglycaemia (APLS 7e uses 3 mL/kg for <2.8 mmol/L), plus airway stabilisation, naloxone trial if unresponsive, and raised ICP assessment.', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'mcq-v20-37', specialty_id: 'emergency', source_document: 'Cardiac arrest, expanded 7e 2023.pdf', source_page: 1,
      question_text: 'During paediatric cardiac arrest resuscitation (APLS 7th Edition), how does the timing of the FIRST dose of IV/IO Adrenaline (10 mcg/kg) differ between Non-Shockable (Asystole/PEA) and Shockable (VF/pVT) rhythms?',
      options: [
        { key: 'A', text: 'Non-shockable: give Adrenaline IMMEDIATELY (then every 4 min). Shockable: give Adrenaline AFTER the 3rd shock (then every alternate shock), with Amiodarone 5 mg/kg after the 3rd & 5th shocks only.', is_correct: true, explanation: 'This is a core APLS 7e & SA STG Sec 1.1.4 distinction: immediate Adrenaline in Asystole/PEA vs after 3rd shock in VF/pVT (alongside Amiodarone 5 mg/kg after 3rd & 5th shocks).' },
        { key: 'B', text: 'Shockable: give Adrenaline immediately before the 1st shock; Non-shockable: wait until after 6 minutes of CPR.', is_correct: false, explanation: 'Reversed — in shockable rhythms, immediate defibrillation (4 J/kg) is the priority.' },
        { key: 'C', text: 'Give Amiodarone 5 mg/kg immediately in both Asystole and VF.', is_correct: false, explanation: 'Amiodarone is only for refractory shockable rhythms (after 3rd and 5th shocks).' },
        { key: 'D', text: 'Give Adrenaline 100 mcg/kg every 2 minutes regardless of rhythm.', is_correct: false, explanation: 'Standard paediatric arrest dose is 10 mcg/kg (0.1 mL/kg of 1:10 000) every 4 minutes.' }
      ],
      correct_key: 'A', explanation_correct: 'APLS 7e Cardiac Arrest: Non-shockable → Adrenaline 10 mcg/kg immediately then q4min. Shockable → 4 J/kg shocks, Adrenaline 10 mcg/kg after 3rd shock & every alternate shock, Amiodarone 5 mg/kg after 3rd & 5th shocks only.', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'mcq-v20-38', specialty_id: 'surgery', source_document: 'Burns 7e 2023.pdf', source_page: 1,
      question_text: 'A 2-year-old weighing 15 kg sustains a 20% TBSA hot-water scald 2 hours ago. Using the SA Paediatric STG Parkland formula (4 mL/kg/%), what total resuscitation volume is required in 24 hours, and at what hourly rate should the FIRST half run over the remaining 6 hours?',
      options: [
        { key: 'A', text: 'Total 1 200 mL Ringer’s Lactate; 1st half = 600 mL over the remaining 6 hours = 100 mL/hr (PLUS Holliday-Segar maintenance 50 mL/hr).', is_correct: true, explanation: 'SA STG Parkland: 4 × 15 × 20 = 1 200 mL total. Half = 600 mL in first 8h from time of burn; with 2h elapsed, 6h remain → 600 ÷ 6 = 100 mL/hr (plus maintenance 50 mL/hr). Note: APLS/Mersey 3 mL/kg/% would give 900 mL total (75 mL/hr).' },
        { key: 'B', text: 'Total 1 200 mL; run 600 mL over the next 8 hours from arrival = 75 mL/hr without maintenance.', is_correct: false, explanation: 'Always measure the first 8 hours from TIME OF BURN (subtract 2h elapsed), and children also require maintenance fluids.' },
        { key: 'C', text: 'Total 600 mL over 24 hours at a flat rate of 25 mL/hr.', is_correct: false, explanation: 'Underestimates Parkland resuscitation by half.' },
        { key: 'D', text: 'Total 2 400 mL over the first 4 hours.', is_correct: false, explanation: 'Causes severe fluid overload and pulmonary oedema.' }
      ],
      correct_key: 'A', explanation_correct: 'SA STG Ch 1 Burns uses Parkland 4 mL × kg × %TBSA (Ringer’s Lactate): half over first 8h from time of burn, half over next 16h, PLUS maintenance fluids (4-2-1 rule).', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'mcq-v20-39', specialty_id: 'surgery', source_document: 'Burns body surface area 7e 2023.pdf', source_page: 1,
      question_text: 'On the APLS 7th Edition Lund & Browder paediatric burns chart, how does the surface area of the ENTIRE HEAD (anterior + posterior = 2 × A) compare between a newborn (birth) and a 15-year-old?',
      options: [
        { key: 'A', text: 'Birth = 19% (9.5% front + 9.5% back) vs 15 years = 9% (4.5% front + 4.5% back).', is_correct: true, explanation: 'Lund & Browder A (each half head): Birth 9.5%, 1y 8.5%, 5y 6.5%, 10y 5.5%, 15y 4.5% — making total head 19% at birth vs 9% at 15 years.' },
        { key: 'B', text: 'Both newborns and 15-year-olds have a fixed head BSA of 9%.', is_correct: false, explanation: 'Using the adult 9% Rule of Nines severely underestimates infant head burns.' },
        { key: 'C', text: 'Birth = 9% vs 15 years = 19%.', is_correct: false, explanation: 'Reversed — infants have proportionally larger heads and smaller lower limbs.' },
        { key: 'D', text: 'Birth = 26% vs 15 years = 13%.', is_correct: false, explanation: '26% (13% front + 13% back) is the trunk, not the head.' }
      ],
      correct_key: 'A', explanation_correct: 'Lund & Browder head (A per side): Birth 9.5% (19% total) → 1y 8.5% (17%) → 5y 6.5% (13%) → 10y 5.5% (11%) → 15y 4.5% (9%).', images: [], review_flags: [], origin: 'source_derived'
    },
    {
      id: 'mcq-v20-40', specialty_id: 'cardiology', source_document: 'Bradycardia 7e 2023.pdf', source_page: 1,
      question_text: 'A 10-month-old infant with bronchiolitis becomes unresponsive with a heart rate of 52 bpm and poor perfusion despite high-flow oxygen. According to the APLS 7th Edition Bradycardia algorithm, what is the MOST URGENT intervention?',
      options: [
        { key: 'A', text: 'Start chest compressions (CPR) immediately while optimising oxygenation/ventilation.', is_correct: true, explanation: 'APLS 7e Bradycardia red box: If unresponsive & HR <60 bpm despite oxygen → START CHEST COMPRESSIONS immediately!' },
        { key: 'B', text: 'Give oral propranolol and observe for 15 minutes.', is_correct: false, explanation: 'Beta-blockers will worsen bradycardia and cause asystole.' },
        { key: 'C', text: 'Wait for a 12-lead ECG and cardiology consult before starting CPR.', is_correct: false, explanation: 'Never delay CPR in an unresponsive child with HR <60 bpm.' },
        { key: 'D', text: 'Deliver a 4 J/kg unsynchronised defibrillation shock.', is_correct: false, explanation: 'Bradycardia is not a shockable rhythm.' }
      ],
      correct_key: 'A', explanation_correct: 'APLS 7e Bradycardia: Unresponsive + HR <60 bpm despite oxygen = START CHEST COMPRESSIONS immediately. For shocked bradycardia with a pulse: treat hypoxia → Atropine 20 mcg/kg (max 1.2 mg) → Adrenaline 0.5 mcg/kg titrated.', images: [], review_flags: [], origin: 'source_derived'
    }
  ];

  const BATCH3_FLASHCARDS = [
    { id: 'fc-v20-35', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e FBAO (Choking): Conscious infant vs child sequence & forbidden manoeuvre?', back: 'Effective cough → encourage & monitor.\nIneffective cough + Conscious: Infant (<1y) = 5 back blows + 5 chest thrusts (NO abdominal thrusts). Child = 5 back blows + 5 chest thrusts (or abdominal thrusts in older child).\nFORBIDDEN: Blind finger sweeps! Unconscious → 5 rescue breaths → CPR 15:2.', source_document: 'Foreign body airway obstruction 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-36', specialty_id: 'picu', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Failed Intubation: Max Plan A attempts, Plan B rescue & surgical airway choice?', back: 'Plan A (Direct laryngoscopy): MAX 4 attempts (oxygenate between, bougie, ELM).\nUnsuccessful → SGA (LMA/iGel) + 100% O2 + NGT/OGT decompression.\nPlan B: Video laryngoscope (Airtraq/McGrath/Glidescope) or fibreoptic via LMA.\nENT available → Lindholm + Hopkins rod / Rigid bronchoscope. No ENT → Open surgical TRACHEOTOMY (cricothyroidotomy ONLY if palpable in older child).', source_document: 'Failed intubation 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-37', specialty_id: 'picu', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Emergency Induction Checklist: What are the 4 preparation columns?', back: '1. Prepare for DIFFICULTY (Plan B/CICO, circulatory collapse/ECMO, could we wake up?).\n2. Prepare EQUIPMENT (ECG/BP/SpO2/Capnography, bag/T-piece, suction, ETTs, 2 laryngoscopes, bougie, drugs incl. dilute adrenaline & fluid boluses).\n3. Prepare PATIENT (pre-O2, position, NGT, IV/IO, post-induction anaesthesia).\n4. Prepare TEAM (Leader, 1st/2nd Intubator, Cricoid, Assistant, Drugs, MILS).', source_document: 'Emergency induction 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-38', specialty_id: 'picu', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'Spell out DOPES (APLS 7e Table 17.3) for sudden deterioration in an intubated child!', back: 'D: Displaced ETT (endobronchial → withdraw; oesophageal/no ETCO2 → remove & mask ventilate)\nO: Obstructed ETT (kinked → straighten; plugged → suction or remove)\nP: tension Pneumothorax (high pressure + ↓SpO2/BP → needle decompression)\nE: Equipment (disconnect & hand-ventilate with 100% O2)\nS: Stomach/abdominal splinting (pass OGT/NGT).', source_document: 'DOPES 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-39', specialty_id: 'neurology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Coma Management: Hypoglycaemia threshold & SA STG vs APLS dextrose dose?', back: 'Check glucose immediately (<2.8 mmol/L or <50 mg/dL):\n• SA Paediatric STG Priority: 2 mL/kg of 10% dextrose IV.\n• APLS 7e Coma: 3 mL/kg of 10% glucose IV/IO.\nIf Unresponsive → consider intubation & Naloxone trial (STG 0.1 mg/kg IV); assess for raised ICP (NO LP!).', source_document: 'Coma 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-40', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Cardiac Arrest: Rescue breaths, CPR ratio, Shockable vs Non-Shockable drug timing?', back: 'Start with 5 rescue breaths → CPR 15:2.\nNon-shockable (Asystole/PEA): Adrenaline 10 mcg/kg IV/IO IMMEDIATELY then q4min.\nShockable (VF/pVT): Shock 4 J/kg → 2m CPR → Adrenaline 10 mcg/kg after 3rd shock & every alternate shock; Amiodarone 5 mg/kg after 3rd & 5th shocks ONLY.', source_document: 'Cardiac arrest, expanded 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-41', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Cardiac Arrest: 4Hs, 4Ts & Post-ROSC SpO2 target?', back: '4Hs: Hypoxia, Hypovolaemia, Hyperkalaemia/metabolic, Hypothermia.\n4Ts: Tension pneumothorax, Tamponade (cardiac), Toxic ingestion, Thromboembolic.\nPost-ROSC: Target SpO2 94–98%, normal PaCO2, avoid hypotension, targeted temperature management, glucose control.', source_document: 'Cardiac arrest, expanded 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-42', specialty_id: 'surgery', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'Lund & Browder Paediatric Burns Chart: Half-Head (A) % at Birth, 1y, 5y, 10y & 15y?', back: 'Half-Head (A — front OR back): Birth 9.5% | 1y 8.5% | 5y 6.5% | 10y 5.5% | 15y 4.5% (so total head = 19% at birth vs 9% at 15y).\nTrunk = 13% front + 13% back. Each Thigh (B): 2.75% → 3.25% → 4.0% → 4.5%.', source_document: 'Burns body surface area 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-43', specialty_id: 'surgery', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'Paediatric Burns Parkland Fluid Resuscitation: SA STG vs APLS/Mersey formula & timing rule?', back: '• SA Paediatric STG Priority (>10% TBSA): 4 mL × kg × %TBSA (Ringer’s Lactate).\n• APLS 7e / Mersey Burns: 3 mL × kg × %TBSA (Hartmann’s).\nGive HALF in first 8h from TIME OF BURN (subtract elapsed hours), HALF over next 16h + normal 4-2-1 maintenance fluids. Target urine output 1–2 mL/kg/hr.', source_document: 'Burns 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-44', specialty_id: 'cardiology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Bradycardia: When to start CPR immediately, Atropine dose & Adrenaline dose?', back: 'Unresponsive + HR <60 bpm despite oxygen → START CHEST COMPRESSIONS IMMEDIATELY!\nShocked with pulse: Treat hypoxia first → Atropine 20 mcg/kg IV/IO (APLS max 1.2 mg; Bara PICU min 100 mcg, max 0.5 mg) → Adrenaline 0.5 mcg/kg IV/IO titrated to effect → consider infusion / pacing.', source_document: 'Bradycardia 7e 2023.pdf', source_page: 1, origin: 'source_derived' }
  ];

  if (window.HUB_DB) {
    if (Array.isArray(window.HUB_DB.study_notes)) {
      const existingIds = new Set(window.HUB_DB.study_notes.map(n => n.id));
      BATCH3_STUDY_NOTES.forEach(n => { if (!existingIds.has(n.id)) window.HUB_DB.study_notes.push(n); });
    }
    if (Array.isArray(window.HUB_DB.questions)) {
      const existingQ = new Set(window.HUB_DB.questions.map(q => q.id));
      BATCH3_MCQS.forEach(q => { if (!existingQ.has(q.id)) window.HUB_DB.questions.push(q); });
    }
  }
  if (window.HUB_CURATED && Array.isArray(window.HUB_CURATED.compendium_flashcards)) {
    const existingFc = new Set(window.HUB_CURATED.compendium_flashcards.map(f => f.id));
    BATCH3_FLASHCARDS.forEach(f => { if (!existingFc.has(f.id)) window.HUB_CURATED.compendium_flashcards.push(f); });
  }
})();

/* ============================================================================
 * MAYAT STUDY HUB v20.3 — APLS 7e BATCH 4 (COMPLETE 35-ALGORITHM COMPENDIUM)
 * Study Note (21 -> 22), 8 FCPaed MCQs (1528 -> 1536), 8 SRS Flashcards (403 -> 411)
 * ============================================================================ */
(function () {
  'use strict';

  const BATCH4_STUDY_NOTES = [
    {
      id: 'note-apls-7e-batch4-complete',
      specialty_id: 'emergency',
      title: 'APLS 7th Edition (Batch 4 — Complete Compendium): Aide Memoire, BLS, Asystole/PEA, Arrhythmia, Anaphylaxis, Asthma, DKA & Trauma Fluids',
      source_document: '00-APLS_7e_algorithms_complete - 090925.pdf + APLS Aide Memoire - Sept 25.pdf + Batch 4 PDFs',
      summary: 'High-yield SA STG-prioritised revision notes completing all 35 APLS 7th Edition algorithms: Aide Memoire (Sept 2025), Paediatric BLS, Asystole/PEA, Arrhythmia Recognition, Anaphylaxis (Oct 2024), Acute Asthma, DKA (BSPED/APLS Oct 2024), and Trauma Blood/Fluid Resuscitation.',
      content: [
        '## 1. APLS Aide Memoire (Sept 2025) & SA STG Priority',
        '- **Cuffed ETT Sizing**: Birth 3.0 mm (uncuffed 2.5–3.0) at 9 cm; 1y 3.5 mm at 13 cm; 4y 4.5 mm at 14 cm; 6y 5.0 mm at 15 cm; 10y 6.0 mm at 17 cm; 12y 6.5 mm at 18 cm; 14y 7.0 mm at 21 cm.',
        '- **Core Emergency Formulas**: Defib 4 J/kg; Fluid bolus 10 mL/kg (max 500 mL); Adrenaline 0.1 mL/kg of 1:10 000 (10 mcg/kg); Lorazepam 0.1 mg/kg (max 4 mg).',
        '- **SA STG Variance (Hypoglycaemia)**: SA Paediatric STG prioritises **2 mL/kg of 10% dextrose IV** (whereas the APLS Aide Memoire lists 3 mL/kg of 10% glucose, max 100 mL).',
        '',
        '## 2. Paediatric BLS & Asystole / PEA',
        '- **Paediatric BLS**: Safety → Stimulate → Shout for help → Open airway → **5 initial rescue breaths** → **CPR 15:2** → Attach ECG/defibrillator.',
        '- **Asystole / PEA (Non-Shockable)**: Immediately recommence CPR + high-flow O2 + IV/IO access → **Adrenaline 10 mcg/kg IV/IO immediately and every 4 minutes** → reverse 4Hs & 4Ts.',
        '- **Post-ROSC Targets**: SpO2 94–98%, normal PaCO2, avoid hypotension, targeted temperature management, and normoglycaemia.',
        '',
        '## 3. Basic Arrhythmia Recognition',
        '- **Fast Rate Cut-offs**: >200 bpm in infants; >150 bpm in children.',
        '- **Fast + Regular + Broad QRS**: Ventricular Tachycardia (VT) until proven otherwise.',
        '- **Fast + Regular + Narrow QRS**: SVT vs Sinus Tachycardia.',
        '- **Fast + Irregular**: Commonly Atrial Fibrillation.',
        '- **Slow (<60 bpm)**: Regular = conduction abnormalities/fitness/preterminal; Irregular = vagally induced or preterminal hypoxia.',
        '',
        '## 4. Anaphylaxis (Oct 2024) — SA STG 1.1.3 Priority',
        '- **First-Line Life-Saving Drug**: **IM Adrenaline 10 mcg/kg (0.01 mL/kg of 1:1000)** into anterolateral thigh immediately (Auto-injector: <6y 150 mcg | 6–12y 300 mcg | ≥12y/adult 500 mcg).',
        '- **Targeted Rescue**: Stridor → Nebulised adrenaline; Wheeze → Nebulised salbutamol; Shock → IV access + 10 mL/kg crystalloid bolus.',
        '- **Reassess at 5–10 min**: Repeat IM adrenaline if inadequate response; escalate to refractory anaphylaxis protocol if failing after 2 doses.',
        '- **SA STG Adjuncts**: Hydrocortisone 5 mg/kg IV q4–6h; Chlorphenamine 0.1 mg/kg PO q6h (or Promethazine 0.25–0.5 mg/kg IV/IM ONLY if ≥2 years).',
        '',
        '## 5. Acute Asthma — SA STG 15.4.1 Priority',
        '- **SpO2 Cut-off**: 90–92% acceptable if improving, but **≤92% if deteriorating** triggers Severe Asthma management.',
        '- **Mild/Moderate**: Salbutamol MDI + spacer (6 puffs <6y; 10 puffs ≥6y; up to 3× in 1h) + oral steroid.',
        '- **Severe / Life-Threatening**: O2 + Neb Salbutamol (SA STG 0.15–0.3 mg/kg, max 5 mg, q20m ×3) + Ipratropium 250 mcg + Steroids (SA STG Prednisone 1–2 mg/kg PO or IV Hydrocortisone 2 mg/kg q6h) + consider Neb MgSO4 150 mg (APLS).',
        '- **Refractory / IV Rescue**: Continuous neb salbutamol → blood gas + IV access → **IV MgSO4 (SA STG 25–75 mg/kg over 20 min)**, IV steroids, CXR, PICU, IV salbutamol (SA STG 15 mcg/kg over 10 min) or IV aminophylline.',
        '',
        '## 6. Diabetic Ketoacidosis (DKA — BSPED/APLS Oct 2024) & SA STG 7.5.2.2',
        '- **Diagnosis & Grading**: Glucose >11 mmol/L, pH <7.3, blood ketones >3 mmol/L (urine ++). Severe pH <7.1 (10% dehyd); Moderate pH <7.2 (5%); Mild pH <7.3 (5%).',
        '- **Fluid Resuscitation**: Shocked → 10 mL/kg 0.9% NaCl/Plasma-Lyte 148 bolus (repeat as needed; senior/inotropes by 40 mL/kg). Not shocked → **SA STG: 10 mL/kg 0.9% NaCl over 1h** (APLS/BSPED: over 30 min).',
        '- **Insulin & Potassium**: Add 40 mmol/L K+ to maintenance/deficit fluids (once K+ normal & passing urine). Start **IV Insulin 0.05–0.1 U/kg/hr ONLY 1–2 hours AFTER fluids** (NO IV insulin bolus).',
        '- **Glucose Titration**: Add 5% dextrose when glucose <14 mmol/L; 10% dextrose if <6 mmol/L (do not drop insulin <0.05 U/kg/hr while ketones >1 mmol/L).',
        '- **Cerebral Oedema**: Headache, irritability, slowing HR, ↓GCS → **2.7%/3% NaCl 5 mL/kg OR 20% Mannitol 2.5–5 mL/kg IV**, senior review, **restrict IV fluids by 50%**.',
        '- **Stopping IV Insulin**: When well, tolerating oral fluids, and ketones <1 mmol/L → give S/C insulin FIRST, then stop IV insulin 1 hour later.',
        '',
        '## 7. Blood & Fluid Therapy in Severe Trauma Haemorrhage',
        '- **Simultaneous Control**: Identify & stop bleeding (' + "'Blood on the floor and FIVE more'" + ': chest, abdomen, pelvis, long bones, retroperitoneum).',
        '- **Haemostatic Resuscitation**: **10 mL/kg WARMED blood product** (or balanced crystalloid) + **TXA 15 mg/kg IV/IO (<3h)** then 2 mg/kg/hr → reassess → further 10 mL/kg warmed blood → **Activate Massive Haemorrhage Protocol (MHP)**.'
      ].join('\n'),
      key_points: [
        'SA STG prioritises 2 mL/kg 10% dextrose for hypoglycaemia (vs APLS Aide Memoire 3 mL/kg).',
        'Paediatric BLS starts with 5 rescue breaths followed by 15:2 CPR; Asystole/PEA gets IV/IO adrenaline immediately and every 4 minutes.',
        'IM Adrenaline 10 mcg/kg (0.01 mL/kg 1:1000) is the only first-line drug in anaphylaxis — repeat every 5–10 min if no improvement.',
        'In DKA, delay IV insulin (0.05–0.1 U/kg/hr) by 1–2h after starting fluids, never bolus insulin, and treat cerebral oedema with hypertonic saline/mannitol + 50% fluid restriction.',
        'In severe trauma shock, give 10 mL/kg WARMED blood + TXA 15 mg/kg (<3h) and activate MHP early.'
      ]
    }
  ];

  const BATCH4_MCQS = [
    {
      id: 'mcq-v20-41',
      specialty_id: 'emergency',
      section: 'APLS 7th Edition',
      difficulty: 'High-Yield',
      question: 'According to the APLS 7th Edition Aide Memoire (Sept 2025) compared with the South African Paediatric STG, what is the correct guide weight, cuffed ETT size, and SA STG hypoglycaemia 10% dextrose bolus for a 4-year-old child?',
      options: [
        '16 kg | 4.5 mm cuffed ETT (14 cm) | 32 mL (2 mL/kg SA STG; note APLS 48 mL at 3 mL/kg)',
        '12 kg | 4.0 mm cuffed ETT (13 cm) | 60 mL (5 mL/kg)',
        '20 kg | 5.0 mm cuffed ETT (15 cm) | 20 mL (1 mL/kg)',
        '16 kg | 5.5 mm uncuffed ETT (16 cm) | 80 mL (5 mL/kg)'
      ],
      correct_index: 0,
      explanation: 'APLS Aide Memoire (Sept 2025) lists 4 years = 16 kg, cuffed ETT 4.5 mm at 14 cm, 4 J/kg = 60 J, 10 mL/kg fluid = 160 mL. For hypoglycaemia, SA Paediatric STG prioritises 2 mL/kg 10% dextrose IV (32 mL), whereas APLS Aide Memoire lists 3 mL/kg (48 mL).',
      source_document: 'APLS Aide Memoire - Sept 25.pdf + SA STG'
    },
    {
      id: 'mcq-v20-42',
      specialty_id: 'emergency',
      section: 'APLS 7th Edition',
      difficulty: 'High-Yield',
      question: 'In APLS 7th Edition Paediatric Basic Life Support, after confirming unresponsiveness, calling for help, opening the airway, and finding no normal breathing or signs of life, what is the immediate next action?',
      options: [
        'Deliver 30 chest compressions before giving 2 breaths',
        'Deliver 5 initial rescue breaths, then reassess signs of life and start 15:2 CPR if still absent',
        'Administer IM adrenaline into the lateral thigh',
        'Perform a blind finger sweep to rule out a foreign body'
      ],
      correct_index: 1,
      explanation: 'Because paediatric cardiac arrest is predominantly hypoxic/asphyxial, APLS 7e Paediatric BLS mandates 5 initial rescue breaths followed by 15:2 chest compressions to breaths if signs of life remain absent.',
      source_document: 'Basic life support 7e 2023.pdf'
    },
    {
      id: 'mcq-v20-43',
      specialty_id: 'emergency',
      section: 'APLS 7th Edition',
      difficulty: 'High-Yield',
      question: 'A 5-year-old child (18 kg) is in cardiac arrest and the monitor shows PEA (non-shockable). IV access is already in place. When should Adrenaline be administered?',
      options: [
        'Only after 3 cycles of CPR',
        'Immediately at 10 mcg/kg (1.8 mL of 1:10 000) IV/IO and repeated every 4 minutes',
        'At 100 mcg/kg IV/IO every 2 minutes',
        'Only after giving Amiodarone 5 mg/kg IV'
      ],
      correct_index: 1,
      explanation: 'In Asystole and PEA (non-shockable arrest), give Adrenaline 10 mcg/kg (0.1 mL/kg of 1:10 000) IV/IO immediately once access is established, then every 4 minutes (alternate 2-minute CPR cycles), while aggressively reversing 4Hs and 4Ts.',
      source_document: 'Asystole and PEA 7e 2023.pdf'
    },
    {
      id: 'mcq-v20-44',
      specialty_id: 'cardiology',
      section: 'APLS 7th Edition',
      difficulty: 'High-Yield',
      question: 'Using the APLS 7th Edition Basic Recognition of Arrhythmia algorithm, how is a fast, regular, broad-complex tachycardia in a child classified?',
      options: [
        'Sinus tachycardia',
        'Atrial fibrillation',
        'Ventricular tachycardia (VT) until proven otherwise',
        'Vagally induced bradyarrhythmia'
      ],
      correct_index: 2,
      explanation: 'APLS 7e classifies Fast (>200 bpm infant / >150 bpm child) + Regular + Broad QRS as Ventricular Tachycardia (VT). Fast + Regular + Narrow QRS is SVT or sinus tachycardia; Fast + Irregular is commonly AF.',
      source_document: 'Arrhythmia 7e 2023.pdf'
    },
    {
      id: 'mcq-v20-45',
      specialty_id: 'emergency',
      section: 'APLS 7th Edition',
      difficulty: 'High-Yield',
      question: 'A 7-year-old child (23 kg) develops acute stridor, wheeze, and hypotension 3 minutes after IV ceftriaxone. What is the immediate first-line pharmacological intervention and auto-injector equivalent dose for this age?',
      options: [
        'IV Hydrocortisone 5 mg/kg first, followed by oral chlorphenamine',
        'IM Adrenaline 10 mcg/kg (0.23 mL of 1:1000; 6–12y auto-injector = 300 mcg) into anterolateral thigh, repeat at 5–10 min if no improvement',
        'IV Adrenaline 1:1000 undiluted bolus',
        'Nebulised salbutamol alone and observe for 30 minutes'
      ],
      correct_index: 1,
      explanation: 'Both APLS 7e (Oct 2024) and SA STG 1.1.3 mandate immediate IM Adrenaline 10 mcg/kg (0.01 mL/kg of 1:1000) into the anterolateral thigh (auto-injector: <6y 150 mcg, 6–12y 300 mcg, ≥12y 500 mcg), plus stridor/wheeze/shock rescue and reassessment at 5–10 minutes.',
      source_document: 'Anaphylaxis 7e Oct 2024.pdf + SA STG 1.1.3'
    },
    {
      id: 'mcq-v20-46',
      specialty_id: 'pulmonology',
      section: 'APLS 7th Edition',
      difficulty: 'High-Yield',
      question: 'A 6-year-old child (20 kg) with acute severe asthma has SpO2 90% and is deteriorating despite 3 back-to-back salbutamol + ipratropium nebulisations and systemic steroids. What is the next key escalation step?',
      options: [
        'Discharge home on salbutamol MDI 6 puffs PRN because SpO2 is 90%',
        'Start continuous nebulised salbutamol, obtain blood gas & IV access, and prepare IV MgSO4 (SA STG 25–75 mg/kg over 20 min) + senior/PICU review',
        'Give an IV beta-blocker to slow the heart rate',
        'Withhold oxygen to avoid suppressing hypoxic drive'
      ],
      correct_index: 1,
      explanation: 'In APLS 7e Asthma, SpO2 ≤92% in a deteriorating child mandates Severe Asthma escalation. When failing back-to-back nebulisers, start continuous nebulised salbutamol, obtain a blood gas and IV access, and escalate to senior/PICU review for IV MgSO4 (SA STG 25–75 mg/kg over 20 min), IV steroids, CXR, and IV salbutamol/aminophylline.',
      source_document: 'Asthma 7e 2023.pdf + SA STG 15.4.1'
    },
    {
      id: 'mcq-v20-47',
      specialty_id: 'endocrinology',
      section: 'APLS 7th Edition',
      difficulty: 'High-Yield',
      question: 'Four hours into treatment for severe DKA (pH 7.05), a 9-year-old child (28 kg) develops a severe headache, irritability, bradycardia (HR dropping from 128 to 68 bpm), and falling GCS. What is the immediate management?',
      options: [
        'Give an IV insulin bolus of 0.1 U/kg and increase maintenance IV fluids by 50%',
        'Treat immediately for cerebral oedema: give 2.7%/3% NaCl 5 mL/kg OR 20% Mannitol 2.5–5 mL/kg IV, call senior/PICU, and restrict IV fluids by 50%',
        'Perform an urgent lumbar puncture before giving any medication',
        'Stop insulin completely and give 20 mL/kg 0.9% NaCl rapid bolus'
      ],
      correct_index: 1,
      explanation: 'Headache, irritability, slowing heart rate (Cushing reflex), and falling GCS during DKA therapy indicate cerebral oedema — a medical emergency. Give 2.7%/3% hypertonic saline 5 mL/kg OR 20% mannitol 2.5–5 mL/kg IV immediately, alert senior/PICU, and restrict IV fluids by 50%.',
      source_document: 'Diabetic ketoacidosis 7e Oct 2024.pdf + SA STG 7.5.2.2'
    },
    {
      id: 'mcq-v20-48',
      specialty_id: 'surgery',
      section: 'APLS 7th Edition',
      difficulty: 'High-Yield',
      question: 'A 10-year-old child (30 kg) arrives 45 minutes after a high-speed pedestrian MVA with tachycardia, cold peripheries, and pelvic tenderness. According to APLS 7e Blood & Fluid Therapy in Trauma, what is the optimal initial resuscitation?',
      options: [
        'Give 40 mL/kg room-temperature 0.9% NaCl rapidly before considering blood',
        'Simultaneously control bleeding ("Blood on the floor and FIVE more"), give 10 mL/kg WARMED blood product (or balanced crystalloid) + TXA 15 mg/kg IV/IO bolus (<3h), reassess, and activate MHP if shock persists',
        'Give 5% dextrose 20 mL/kg and withhold TXA unless >6 hours post-injury',
        'Wait for formal cross-matched blood before giving any fluid or TXA'
      ],
      correct_index: 1,
      explanation: 'APLS 7e Trauma Haemorrhage emphasises damage-control resuscitation: simultaneous haemorrhage control, 10 mL/kg WARMED blood product (or balanced crystalloid), early TXA 15 mg/kg IV/IO (<3h, then 2 mg/kg/hr), reassessment, a second 10 mL/kg warmed blood bolus, and early Massive Haemorrhage Protocol (MHP) activation.',
      source_document: 'Blood and fluid therapy in severe uncontrolled haemorrhage after trauma 7e 2023.pdf'
    }
  ];

  const BATCH4_FLASHCARDS = [
    { id: 'fc-v20-45', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS Aide Memoire (Sept 2025): What is the key SA STG vs APLS dosing difference for hypoglycaemia?', back: '• SA Paediatric STG Priority: 2 mL/kg of 10% dextrose IV.\n• APLS 7e Aide Memoire: 3 mL/kg of 10% glucose IV/IO (max 100 mL).\nOther core Aide Memoire doses match: Defib 4 J/kg, Fluid 10 mL/kg, Adrenaline 0.1 mL/kg 1:10 000, Lorazepam 0.1 mg/kg (max 4 mg).', source_document: 'APLS Aide Memoire - Sept 25.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-46', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Paediatric BLS: Initial rescue breaths & compression-to-ventilation ratio?', back: 'Unresponsive + not breathing normally / no signs of life:\n1. Open airway & give 5 INITIAL RESCUE BREATHS.\n2. Still no signs of life → start CPR at 15:2 (100–120/min, ≥1/3 chest depth).\n3. Attach ECG/defibrillator ASAP.', source_document: 'Basic life support 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-47', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Asystole / PEA: Adrenaline timing, dose & post-ROSC SpO2 target?', back: 'Non-shockable arrest (Asystole/PEA):\n• Give Adrenaline 10 mcg/kg (0.1 mL/kg of 1:10 000) IV/IO IMMEDIATELY once access is secured, then every 4 minutes.\n• Reverse 4Hs & 4Ts.\n• Post-ROSC: Target SpO2 94–98%, normal PaCO2, avoid hypotension, TTM, glucose control.', source_document: 'Asystole and PEA 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-48', specialty_id: 'cardiology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Arrhythmia Recognition: Fast rate cut-offs & Broad vs Narrow regular rhythm?', back: 'Fast rate cut-offs: >200 bpm (infant) | >150 bpm (child). Slow: <60 bpm.\n• Fast + Regular + Broad QRS = VT.\n• Fast + Regular + Narrow QRS = SVT or Sinus Tachycardia.\n• Fast + Irregular = Commonly AF.', source_document: 'Arrhythmia 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-49', specialty_id: 'emergency', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Anaphylaxis (Oct 2024): First-line IM Adrenaline dose, auto-injector bands & reassessment interval?', back: 'IM Adrenaline 10 mcg/kg (0.01 mL/kg of 1:1000, max 0.5 mL) into anterolateral thigh.\nAuto-injector bands: <6y = 150 mcg | 6–12y = 300 mcg | ≥12y/adult = 500 mcg.\nReassess ABCDE at 5–10 min → repeat IM adrenaline if no improvement. SA STG 1.1.3 adjuncts: Hydrocortisone 5 mg/kg IV + Chlorphenamine (Promethazine ONLY if ≥2y).', source_document: 'Anaphylaxis 7e Oct 2024.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-50', specialty_id: 'pulmonology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Acute Asthma: SpO2 cut-off, MDI puffs (<6y vs ≥6y) & SA STG IV MgSO4 dose?', back: 'SpO2: 90% acceptable if improving, ≤92% if deteriorating = Severe Asthma.\nMild/Mod MDI+spacer: 6 puffs (<6y) / 10 puffs (≥6y), up to 3× in 1h.\nSevere: O2 + Neb Salbutamol + Ipratropium 250 mcg ×3 in 1h + Steroids (APLS option: Neb MgSO4 150 mg).\nRefractory IV Rescue (SA STG 15.4.1): IV MgSO4 25–75 mg/kg (max 2 g) over 20 min; IV Salbutamol 15 mcg/kg over 10 min.', source_document: 'Asthma 7e 2023.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-51', specialty_id: 'endocrinology', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e DKA (Oct 2024): Insulin start rule, dextrose thresholds & Cerebral Oedema rescue?', back: '• Start IV Insulin 0.05–0.1 U/kg/hr ONLY 1–2h AFTER fluids (NO IV bolus!).\n• Add 5% dextrose at glucose <14 mmol/L; 10% dextrose at <6 mmol/L.\n• Cerebral Oedema (headache, ↓HR, ↓GCS): 2.7%/3% NaCl 5 mL/kg OR 20% Mannitol 2.5–5 mL/kg IV + restrict IV fluids by 50%.\n• Stop IV insulin 1 hour AFTER giving S/C insulin.', source_document: 'Diabetic ketoacidosis 7e Oct 2024.pdf', source_page: 1, origin: 'source_derived' },
    { id: 'fc-v20-52', specialty_id: 'surgery', section: 'APLS 7th Edition', card_type: 'APLS 7e Algorithm', front: 'APLS 7e Trauma Haemorrhage: Bolus fluid choice, TXA window/dose & "FIVE more" cavities?', back: '• Give 10 mL/kg WARMED blood product (or balanced crystalloid) + TXA 15 mg/kg IV/IO (<3h, then 2 mg/kg/hr) → repeat 10 mL/kg warmed blood → Activate MHP.\n• "Blood on the floor and FIVE more": Chest, Abdomen, Pelvis, Long bones, Retroperitoneum (+ scalp/head in infants).', source_document: 'Blood and fluid therapy in severe uncontrolled haemorrhage after trauma 7e 2023.pdf', source_page: 1, origin: 'source_derived' }
  ];

  if (window.HUB_DB) {
    if (Array.isArray(window.HUB_DB.study_notes)) {
      const existingIds = new Set(window.HUB_DB.study_notes.map(n => n.id));
      BATCH4_STUDY_NOTES.forEach(n => { if (!existingIds.has(n.id)) window.HUB_DB.study_notes.push(n); });
    }
    if (Array.isArray(window.HUB_DB.questions)) {
      const existingQ = new Set(window.HUB_DB.questions.map(q => q.id));
      BATCH4_MCQS.forEach(q => { if (!existingQ.has(q.id)) window.HUB_DB.questions.push(q); });
    }
  }
  if (window.HUB_CURATED && Array.isArray(window.HUB_CURATED.compendium_flashcards)) {
    const existingFc = new Set(window.HUB_CURATED.compendium_flashcards.map(f => f.id));
    BATCH4_FLASHCARDS.forEach(f => { if (!existingFc.has(f.id)) window.HUB_CURATED.compendium_flashcards.push(f); });
  }
})();
