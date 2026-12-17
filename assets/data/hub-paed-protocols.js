/* ==========================================================================
   Mayat Study Hub v26.0 — SA Paediatric Protocols Dataset
   1. Paediatric Burns (Lund–Browder, Parkland, Inhalational, SA Burn Unit)
   2. NAI (Child Abuse) & Sexual Assault (Form 22, Skeletal Survey, J88, 28d PEP)
   3. Acute Rheumatic Fever / RHD (Revised Jones) & Kawasaki Disease
   4. Paediatric Pain Ladder & Procedural Sedation (Ketamine / Midazolam)
   Grounded in SA Paediatric Hospital Level STG & EML (5th Ed) & SA NDoH 2026 HIV.
   Zero Raw LaTeX • Clean Unicode • Zero Fabricated Citations
   ========================================================================== */
(function () {
  'use strict';

  window.HUB_PAED_PROTOCOLS = {
    burns: {
      lundBrowderAgeBands: [
        { id: 'lt1', label: '< 1 Year', headMax: 19, thighMax: 5.5, legMax: 5 },
        { id: '1to4', label: '1–4 Years', headMax: 17, thighMax: 6.5, legMax: 5 },
        { id: '5to9', label: '5–9 Years', headMax: 13, thighMax: 8, legMax: 5.5 },
        { id: '10to14', label: '10–14 Years', headMax: 11, thighMax: 8.5, legMax: 6 },
        { id: 'ge15', label: '≥ 15 Years / Adult', headMax: 9, thighMax: 9.5, legMax: 7 }
      ],
      inhalationalRedFlags: [
        'Enclosed-space fire or explosion; singed nasal hairs or eyebrows; carbonaceous soot in mouth/sputum.',
        'Hoarse voice, inspiratory stridor, brassy cough, or progressive dyspnoea (airway oedema peaks at 12–24 h — intubate EARLY!).',
        'Altered mental state or unexplained metabolic/lactic acidosis (suspect carbon monoxide or cyanide poisoning — give 100% O₂).'
      ],
      referralCriteria: [
        'Partial/full-thickness burns > 10% TBSA in children (or > 5% full-thickness at any age).',
        'Burns involving face, hands, feet, genitalia/perineum, or major joints (functional/cosmetic risk).',
        'Circumferential burns of limbs or chest (urgent escharotomy assessment).',
        'Electrical burns, chemical burns, inhalational injury, or suspected Non-Accidental Injury (NAI).'
      ],
      source: 'SA Paediatric Hospital Level STG (Ch. 21 Trauma & Burns) & APLS 7e'
    },

    naiPep: {
      form22Triggers: [
        'Mandatory statutory reporting (Children’s Act 38 of 2005, Section 110): ANY healthcare practitioner who suspects physical abuse, sexual abuse, or deliberate neglect MUST complete Form 22 and report to a designated Child Protection Organisation / DSD / SAPS.',
        'Physical red flags: bruising in a non-mobile infant (“those who don’t cruise rarely bruise”), TEN-4-FACESp (Torso, Ear, Neck in ≤ 4 y), patterned/cigarette/immersion burns (glove/stocking, spared creases), posterior rib fractures, metaphyseal corner fractures, unexplained subdural haemorrhage / retinal haemorrhages.'
      ],
      skeletalSurveyRules: [
        'Mandatory full skeletal survey in ALL children < 2 years with suspected physical abuse (including an oblique chest view for rib fractures; repeat in 11–14 days if initial survey equivocal).',
        'In children 2–5 years: targeted radiographs based on clinical tenderness/history (full skeletal survey if developmentally delayed or unable to localise pain).',
        'Always check FBC, coagulation (PT/aPTT/INR), Ca²⁺/PO₄³⁻/ALP/Vit D, and LFTs/amylase/lipase (occult abdominal trauma).'
      ],
      pepRegimen28d: [
        'Initiate HIV Post-Exposure Prophylaxis (PEP) as soon as possible, strictly within 72 hours of exposure, for a full 28-day course (after baseline rapid HIV test / PCR if < 2 y).',
        '≥ 30 kg AND ≥ 10 years (with eGFR > 80 / Cr < 85): TLD (TDF/3TC/DTG 300/300/50 mg) 1 tablet once daily × 28 days.',
        '25 to < 30 kg (or ≥ 30 kg if < 10 y / renal concern): ALD (ABC/3TC/DTG 600/300/50 mg) 1 tablet once daily × 28 days.',
        '< 25 kg (≥ 2 kg, ≥ 4 w, ≥ 37 w CGA): pALD (ABC/3TC/DTG 60/30/5 mg dispersible tablets) weight-band dosed once daily in water × 28 days.'
      ],
      stiAndForensic: [
        'Forensic J88 Form: Document exact verbatim quotes from the child/caregiver in quotation marks, precise anatomical measurements, and neutral objective findings — NEVER write “alleged rape confirmed”; state clinical findings and whether consistent/non-specific.',
        'STI prophylaxis (sexual assault): Ceftriaxone 50 mg/kg IM/IV single dose (max 250–500 mg) + Azithromycin 20 mg/kg PO single dose (max 1 g) + Metronidazole 15 mg/kg/day div Q8H × 7 d (or 2 g stat if ≥ 45 kg).',
        'Post-menarchal girls: Pregnancy test + emergency contraception (Levonorgestrel 1.5 mg PO stat within 120 h); check Hep B immunity/vaccinate.'
      ],
      source: 'SA Children’s Act Form 22, SA NDoH 2026 HIV Consolidated Guidelines (PEP) & SA STG Ch. 21'
    },

    arfKawasaki: {
      jonesHighRiskSA: {
        title: 'Acute Rheumatic Fever (ARF) — Revised Jones Criteria (Moderate/High-Risk SA Population)',
        major: [
          'Carditis (clinical OR subclinical echocardiographic valvulitis — mitral/aortic regurgitation).',
          'Arthritis: Monoarthritis, polyarthritis, OR polyarthralgia (all count as Major in high-risk SA populations!).',
          'Sydenham chorea (purposeless involuntary movements, emotional lability).',
          'Erythema marginatum (evanescent pink rings on trunk) & Subcutaneous nodules (firm, painless over extensor surfaces).'
        ],
        minor: [
          'Monoarthralgia (if arthritis not used as Major).',
          'Fever ≥ 38.0°C (high-risk cutoff; ≥ 38.5°C in low-risk).',
          'ESR ≥ 30 mm/h (high-risk cutoff) OR CRP ≥ 30 mg/L.',
          'Prolonged PR interval on ECG (after accounting for age, if carditis not used as Major).'
        ],
        diagnosisRule: 'Requires evidence of preceding Group A Strep (elevated ASOT/anti-DNase B, positive throat culture/RAT) PLUS 2 Major OR 1 Major + 2 Minor criteria.',
        prophylaxis: 'Secondary prophylaxis: IM Benzathine Penicillin G every 28 days (or 21 days in severe RHD): < 30 kg = 600,000 IU (0.6 MU) IM; ≥ 30 kg = 1,200,000 IU (1.2 MU) IM. Duration: ≥ 10 y or until age 21 (no carditis), until age 25–30 (carditis without RHD), lifelong or ≥ age 40 (established RHD).'
      },
      kawasaki: {
        title: 'Kawasaki Disease — SA STG Diagnostic & IVIG Protocol',
        criteria: 'Fever ≥ 5 days PLUS ≥ 4 of 5: (1) Bilateral non-purulent conjunctivitis, (2) Oral mucosal changes (strawberry tongue, cracked red lips), (3) Polymorphous rash, (4) Extremity erythema/oedema → periungual desquamation, (5) Cervical lymphadenopathy ≥ 1.5 cm (often unilateral). Remember Incomplete Kawasaki in infants < 6 mo with prolonged unexplained fever + coronary aneurysms on Echo!',
        treatment: [
          'IVIG 2 g/kg as a SINGLE infusion over 10–12 hours (start within 10 days of fever onset — or later if fever/inflammation persists) to prevent coronary artery aneurysms.',
          'Oral Aspirin: High-dose 30–50 mg/kg/day divided Q6H until afebrile for 48–72 h, then low-dose antiplatelet 3–5 mg/kg/day once daily for 6–8 weeks (or lifelong if coronary aneurysms persist).',
          'Defer live viral vaccines (MMR/Varicella) for 11 months after high-dose IVIG.'
        ]
      },
      source: 'SA Paediatric Hospital Level STG (Ch. 4 Cardiology) & AHA/WHF Revised Jones Criteria'
    },

    painSedation: {
      analgesiaLadder: [
        { step: 'Step 1 (Mild Pain)', drugs: 'Paracetamol 15 mg/kg PO/IV Q6H (max 60–75 mg/kg/d; max 4 g/d) ± Ibuprofen 5–10 mg/kg PO Q8H (avoid in < 3 mo, dehydration, AKI, bleeding, or varicella).' },
        { step: 'Step 2 (Moderate Pain)', drugs: 'Paracetamol + Ibuprofen + Oral Morphine 0.2–0.3 mg/kg Q4–6H (or Tramadol only in older children per local formulary — NEVER codeine in < 12 y).' },
        { step: 'Step 3 (Severe Pain)', drugs: 'IV Morphine 0.05–0.1 mg/kg slowly Q4H (or infusion 10–40 mcg/kg/hr) OR IV/Intranasal Fentanyl 1–1.5 mcg/kg (IN max 100 mcg; preserves haemodynamics).' }
      ],
      proceduralSedation: [
        {
          drug: 'Ketamine (Dissociative Sedation & Analgesia)',
          dose: 'IV: 1–1.5 mg/kg slowly over 1–2 min (repeat 0.5 mg/kg PRN); IM: 3–4 mg/kg.',
          notes: 'Preserves airway reflexes and BP. Contraindicated: < 3 months (laryngospasm risk), active psychosis, severe uncontrolled hypertension, raised IOP/open globe injury, or anterior mediastinal mass.'
        },
        {
          drug: 'Midazolam (Anxiolysis / Adjunct)',
          dose: 'IV: 0.05–0.1 mg/kg slowly (max 5 mg); Intranasal/Buccal: 0.2–0.3 mg/kg (max 10 mg).',
          notes: 'NO analgesic effect — combine with analgesia for painful procedures. Watch for respiratory depression/apnoea especially with opioids (keep Flumazenil 10 mcg/kg available).'
        }
      ],
      safetyRules: [
        'Pre-sedation checklist: SOAPME (Suction, Oxygen, Airway bag-valve-mask + ETT, Pharmacy/reversal drugs, Monitoring SpO₂/ECG/ETCO₂, Equipment).',
        'Fasting guidance (elective vs urgent): 2 h clear fluids, 4 h breast milk, 6 h solids/formula (for true emergencies, balance aspiration risk vs urgency).'
      ],
      source: 'SA Paediatric Hospital Level STG (Ch. 22 Pain & Palliative Care / Ch. 23 PICU)'
    }
  };
})();
