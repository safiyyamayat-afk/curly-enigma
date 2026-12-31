/* Mayat Study Hub v29.0 — Intelligent Unified Clinical Search Engine
 * Natural-language intent parsing, directional lab recognition, 110+ SA paediatric clinical synonyms,
 * typo tolerance, highlighted snippets, category filters, and 100% unified indexing across all 18 data files.
 */
(function () {
  'use strict';

  const STOP_WORDS = new Set([
    'a', 'an', 'the', 'of', 'in', 'on', 'at', 'to', 'for', 'with', 'by', 'from', 'as', 'is', 'are', 'was', 'were',
    'be', 'been', 'being', 'what', 'which', 'who', 'why', 'how', 'when', 'where', 'can', 'could', 'should', 'would',
    'do', 'does', 'did', 'my', 'me', 'i', 'you', 'we', 'it', 'this', 'that', 'these', 'those', 'and', 'or', 'but',
    'if', 'then', 'about', 'into', 'over', 'after', 'before', 'between', 'causes', 'cause', 'level', 'levels',
    'value', 'values', 'count', 'counts', 'test', 'tests', 'result', 'results', 'paediatric', 'pediatric',
    'paeds', 'peds', 'child', 'children', 'kid', 'kids', 'patient', 'pt', 'approach', 'workup', 'ddx',
    'differential', 'differentials', 'manage', 'management', 'treat', 'treatment', 'rx', 'tx', 'dx', 'diagnosis',
    'dose', 'dosing', 'guideline', 'guidelines', 'protocol', 'protocols', 'tell', 'show', 'find', 'give', 'list'
  ]);

  const HIGH_WORDS = new Set(['raised', 'high', 'elevated', 'increased', 'hyper', 'up', 'excess', 'prolonged', 'markedly']);
  const LOW_WORDS = new Set(['low', 'reduced', 'decreased', 'hypo', 'down', 'deficient', 'deficiency', 'dropped', 'falling']);

  const CLINICAL_SYNONYMS = [
    // Lab markers & enzymes
    ['alp', 'alk phos', 'alkphos', 'alkaline phosphatase', 'hyperphosphatasaemia', 'transient hyperphosphatasaemia', 'rickets', 'osteopenia', 'cholestasis', 'bth'],
    ['ggt', 'gamma gt', 'cholestasis', 'biliary atresia', 'conjugated bilirubin'],
    ['alt', 'ast', 'transaminitis', 'transaminases', 'lft', 'lfts', 'liver enzymes', 'hepatitis'],
    ['bilirubin', 'tsb', 'jaundice', 'icterus', 'yellow', 'hyperbilirubinaemia', 'phototherapy', 'kernicterus'],
    ['na', 'sodium', 'hyponatraemia', 'hyponatremia', 'hypernatraemia', 'hypernatremia', 'siadh', 'csw'],
    ['k', 'potassium', 'hyperkalaemia', 'hyperkalemia', 'hypokalaemia', 'hypokalemia'],
    ['ca', 'calcium', 'hypocalcaemia', 'hypocalcemia', 'hypercalcaemia', 'hypercalcemia', 'tetany'],
    ['po4', 'phosphate', 'phosphorus', 'hypophosphataemia', 'hypophosphatemia', 'refeeding'],
    ['mg', 'magnesium', 'hypomagnesaemia', 'mgso4'],
    ['glucose', 'hgt', 'sugar', 'blood sugar', 'hypoglycaemia', 'hypoglycemia', 'hyperglycaemia', 'dka', 'gir'],
    ['nh3', 'ammonia', 'hyperammonaemia', 'hyperammonemia', 'urea cycle', 'ucd'],
    ['cr', 'creatinine', 'egfr', 'gfr', 'aki', 'ckd', 'renal failure', 'kidney', 'schwartz', 'kdigo'],
    ['hb', 'haemoglobin', 'hemoglobin', 'anaemia', 'anemia', 'pallor', 'mcv', 'microcytic', 'haemolytic', 'hemolytic'],
    ['plt', 'platelets', 'platelet', 'thrombocytopenia', 'thrombocytopaenia', 'itp', 'petechiae', 'purpura'],
    ['wcc', 'wbc', 'neutropenia', 'lymphopenia', 'pancytopenia', 'eosinophilia', 'leukaemia', 'leukemia'],
    ['inr', 'pt', 'aptt', 'ptt', 'coagulopathy', 'bleeding', 'haemophilia', 'hemophilia', 'dic', 'vkdb'],
    ['ferritin', 'esr', 'crp', 'mas', 'hlh', 'sjia', 'macrophage activation'],
    ['abg', 'vbg', 'blood gas', 'acidosis', 'alkalosis', 'anion gap', 'hagma', 'nagma', 'bicarb', 'hco3', 'lactate'],
    ['urine', 'haematuria', 'hematuria', 'proteinuria', 'nephrotic', 'nephritic', 'psgn', 'uti', 'rta'],
    // Core SA Paeds conditions & acronyms
    ['sam', 'severe acute malnutrition', 'kwashiorkor', 'marasmus', 'f75', 'f100', 'resomal', 'muac', 'refeeding'],
    ['dka', 'diabetic ketoacidosis', 'two bag', 'insulin', 'cerebral oedema', 'cerebral edema', 'ispad'],
    ['hie', 'hypoxic ischaemic encephalopathy', 'thompson', 'cooling', 'therapeutic hypothermia', 'asphyxia'],
    ['nec', 'necrotising enterocolitis', 'necrotizing enterocolitis', 'pneumatosis', 'bell'],
    ['rds', 'respiratory distress syndrome', 'surfactant', 'mist', 'lisa', 'cpap', 'hmd'],
    ['ttn', 'transient tachypnoea', 'double lung point'],
    ['mas', 'meconium aspiration', 'pphn'],
    ['cdh', 'congenital diaphragmatic hernia', 'bochdalek'],
    ['tb', 'tuberculosis', 'tbm', 'tb meningitis', 'xpert', 'rifampicin', 'isoniazid', 'rhze', 'rhzeth', 'miliary', 'tpt'],
    ['hiv', 'art', 'arv', 'vtp', 'pmtct', 'ald', 'tld', 'pdtg', 'dolutegravir', 'iris', 'eid', 'cotrimoxazole'],
    ['arf', 'rhd', 'rheumatic fever', 'rheumatic heart', 'jones', 'benzathine'],
    ['kawasaki', 'ivig', 'coronary aneurysm', 'mucocutaneous'],
    ['hus', 'haemolytic uraemic', 'hemolytic uremic', 'schistocytes', 'stec'],
    ['all', 'leukaemia', 'leukemia', 'tls', 'tumour lysis', 'tumor lysis', 'rasburicase', 'febrile neutropenia'],
    ['scid', 'pid', 'iei', 'cgd', 'digeorge', 'wiskott', 'immunodeficiency', 'spur'],
    ['nai', 'child abuse', 'non accidental', 'form 22', 'j88', 'pep', 'skeletal survey', 'aht'],
    ['ftt', 'failure to thrive', 'growth faltering', 'poor weight gain'],
    ['gdd', 'developmental delay', 'milestones', 'autism', 'asd', 'cp', 'cerebral palsy'],
    ['seizure', 'seizures', 'fits', 'convulsion', 'status epilepticus', 'epilepsy', 'infantile spasms', 'west'],
    ['stridor', 'croup', 'epiglottitis', 'laryngomalacia', 'westley', 'barking cough'],
    ['asthma', 'wheeze', 'bronchospasm', 'pram', 'gina', 'salbutamol', 'ipratropium'],
    ['pneumonia', 'cap', 'lrti', 'community acquired pneumonia', 'pjp', 'pcp', 'pneumocystis', 'empyema', 'pleural effusion', 'consolidation'],
    ['bronchiolitis', 'rsv', 'viral wheeze', 'pibo', 'bronchiectasis'],
    ['meningitis', 'lp', 'lumbar puncture', 'csf', 'bacterial meningitis', 'encephalitis'],
    ['sepsis', 'septic shock', 'bacteraemia', 'sir', 'sirs', 'empiric antibiotics'],
    ['chd', 'congenital heart', 'tof', 'tetralogy', 'tet spell', 'vsd', 'asd', 'avsd', 'pda', 'tga', 'coa', 'coarctation', 'svt', 'adenosine'],
    ['palf', 'acute liver failure', 'liver failure', 'nac', 'acetylcysteine', 'impila', 'wilson'],
    ['cah', 'congenital adrenal hyperplasia', 'adrenal crisis', 'hydrocortisone', '21 hydroxylase'],
    ['gbs', 'guillain barre', 'afp', 'acute flaccid paralysis', 'dmd', 'duchenne', 'sma', 'floppy'],
    ['sjs', 'ten', 'stevens johnson', 'ssss', 'scalded skin', 'eczema herpeticum', 'kerion', 'tinea'],
    ['limp', 'septic arthritis', 'transient synovitis', 'scfe', 'perthes', 'kocher', 'osteomyelitis'],
    ['volvulus', 'malrotation', 'bilious vomiting', 'intussusception', 'pyloric stenosis', 'hirschsprung', 'duodenal atresia'],
    ['epi', 'vaccine', 'vaccines', 'immunisation', 'immunization', 'catch up', 'hexavalent', 'measles', 'tdap', 'bcg', 'pcv', 'rotavirus', 'rthb'],
    ['burns', 'parkland', 'lund browder', 'tbsa'],
    ['poisoning', 'toxicology', 'overdose', 'organophosphate', 'atropine', 'paraffin', 'snakebite', 'antivenom', 'button battery'],
    // SA / UK <-> US spellings & drugs
    ['aciclovir', 'acyclovir'],
    ['adrenaline', 'epinephrine'],
    ['noradrenaline', 'norepinephrine'],
    ['paracetamol', 'acetaminophen', 'panado'],
    ['colestyramine', 'cholestyramine'],
    ['furosemide', 'frusemide', 'lasix'],
    ['lignocaine', 'lidocaine'],
    ['salbutamol', 'albuterol', 'ventolin'],
    ['phenobarbitone', 'phenobarbital'],
    ['co-trimoxazole', 'cotrimoxazole', 'tmp-smx', 'bactrim'],
    ['co-amoxiclav', 'amoxicillin-clavulanate', 'amoxicillin/clavulanate', 'augmentin'],
    ['oedema', 'edema'],
    ['diarrhoea', 'diarrhea'],
    ['haemorrhage', 'hemorrhage'],
    ['ibuprofen', 'brufen'],
    ['ceftriaxone', 'rocephin'],
    ['cefotaxime', 'claforan'],
    ['meropenem', 'merrem'],
    ['piperacillin-tazobactam', 'pip-tazo', 'tazocin'],
    ['cyanosis', 'blue baby', 'hyperoxia', 'duct dependent', 'pge1'],
    ['heart failure', 'ccf', 'chf', 'cardiomegaly', 'myocarditis'],
    ['hypertension', 'high bp', 'blood pressure', 'coarctation'],
    ['syncope', 'fainting', 'collapse', 'blackout', 'lqts', 'long qt', 'hcm'],
    ['murmur', 'stills', 'pansystolic', 'diastolic'],
    ['tachycardia', 'svt', 'vt', 'arrhythmia', 'adenosine'],
    ['ataxia', 'cerebellitis', 'unsteady', 'wobbly', 'opsoclonus'],
    ['headache', 'migraine', 'icp', 'papilloedema', 'shunt'],
    ['coma', 'aloc', 'dloc', 'unresponsive', 'unconscious', 'encephalopathy'],
    ['microcephaly', 'macrocephaly', 'hydrocephalus', 'ofc', 'fontanelle'],
    ['regression', 'neurodegenerative', 'rett', 'sspe'],
    ['haemoptysis', 'hemoptysis', 'coughing blood'],
    ['effusion', 'empyema', 'chylothorax', 'ada', 'pleural'],
    ['clubbing', 'schamroth'],
    ['constipation', 'meconium', 'hirschsprung', 'encopresis'],
    ['ascites', 'saag', 'sbp', 'peritonitis'],
    ['gi bleed', 'ugib', 'lgib', 'haematemesis', 'melaena', 'melena', 'meckel', 'varices'],
    ['polyuria', 'polydipsia', 'diabetes insipidus', 'ddavp', 'enuresis'],
    ['precocious', 'puberty', 'thelarche', 'adrenarche', 'turner', 'klinefelter', 'kallmann'],
    ['dsd', 'ambiguous genitalia', 'intersex', 'virilised', 'salt wasting'],
    ['thyroid', 'tsh', 'ft4', 'hypothyroidism', 'hyperthyroidism', 'graves', 'levothyroxine'],
    ['lactate', 'lactic acidosis', 'hyperlactataemia'],
    ['oedema', 'edema', 'anasarca', 'puffy'],
    ['arthritis', 'joint swelling', 'jia', 'sle', 'monoarthritis', 'polyarthritis'],
    ['petechiae', 'purpura', 'non blanching', 'meningococcaemia', 'hsp', 'bruising'],
    ['csf', 'lp', 'lumbar puncture', 'pleocytosis'],
    ['ck', 'creatine kinase', 'rhabdomyolysis', 'myositis'],
    ['mediastinal', 'svc', 'superior vena cava', 'thymus', 'neuroblastoma'],
    ['apnoea', 'apnea', 'caffeine', 'bradycardia'],
    ['hypothermia', 'cold stress', 'cold baby', 'rewarming'],
    ['polycythaemia', 'polycythemia', 'hyperviscosity', 'plethoric'],
    ['rash', 'vesicular', 'bullous', 'blisters', 'measles', 'scarlet', 'roseola', 'tick bite'],
    ['toxidrome', 'cholinergic', 'anticholinergic', 'opioid', 'naloxone', 'pinpoint pupils'],
    ['shock', 'septic shock', 'cardiogenic', 'hypovolaemic', 'hypotension'],
    ['uric acid', 'ldh', 'hyperuricaemia', 'tls', 'tumour lysis'],
    ['albumin', 'hypoalbuminaemia', 'hypoalbuminemia'],
    ['pco2', 'paco2', 'hypercapnia', 'hypocapnia', 'respiratory acidosis', 'respiratory alkalosis']
  ];

  // Build fast token -> synonyms lookup
  const SYN_MAP = new Map();
  CLINICAL_SYNONYMS.forEach(group => {
    group.forEach(term => {
      const k = term.toLowerCase();
      if (!SYN_MAP.has(k)) SYN_MAP.set(k, new Set());
      group.forEach(other => SYN_MAP.get(k).add(other.toLowerCase()));
    });
  });

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function escJsAttr(s) {
    return esc(String(s == null ? '' : s).replace(/['"`\\\r\n]/g, ' ').replace(/\s+/g, ' ').trim());
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[⁺⁻²³⁴]/g, '')
      .replace(/[^a-z0-9\s\-\/\+\.]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function editDist(a, b) {
    if (a === b) return 0;
    const al = a.length, bl = b.length;
    if (Math.abs(al - bl) > 2) return 3;
    const prev = new Array(bl + 1);
    const curr = new Array(bl + 1);
    for (let j = 0; j <= bl; j++) prev[j] = j;
    for (let i = 1; i <= al; i++) {
      curr[0] = i;
      let minRow = curr[0];
      for (let j = 1; j <= bl; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
        if (curr[j] < minRow) minRow = curr[j];
      }
      if (minRow > 2) return 3;
      for (let j = 0; j <= bl; j++) prev[j] = curr[j];
    }
    return prev[bl];
  }

  function parseQuery(raw) {
    const clean = norm(raw);
    const rawTokens = clean.split(/\s+/).filter(Boolean);
    let direction = null; // 'high' | 'low' | null
    const coreTokens = [];
    for (const t of rawTokens) {
      if (HIGH_WORDS.has(t)) { direction = direction || 'high'; continue; }
      if (LOW_WORDS.has(t)) { direction = direction || 'low'; continue; }
      if (STOP_WORDS.has(t)) continue;
      if (t.length >= 2 || t === 'k') coreTokens.push(t);
    }
    // If user typed only stopwords/direction words, fall back to rawTokens
    const effectiveTokens = coreTokens.length ? coreTokens : rawTokens.filter(t => t.length >= 2);

    // Build directional phrases (e.g. "raised alp", "high alp", "low na")
    const dirPhrases = [];
    if (direction && effectiveTokens.length) {
      const lead = effectiveTokens.join(' ');
      const prefixes = direction === 'high' ? ['raised', 'high', 'elevated', 'hyper', 'prolonged'] : ['low', 'hypo', 'reduced', 'decreased'];
      prefixes.forEach(p => dirPhrases.push(p + ' ' + lead));
    }

    // Build synonym expansion per core token & for whole core phrase
    const corePhrase = effectiveTokens.join(' ');
    const expandedGroups = effectiveTokens.map(tok => {
      const set = new Set([tok]);
      if (SYN_MAP.has(tok)) {
        SYN_MAP.get(tok).forEach(s => set.add(s));
      }
      // Also check prefix / multiword synonym matches if corePhrase is a known key
      if (corePhrase && SYN_MAP.has(corePhrase)) {
        SYN_MAP.get(corePhrase).forEach(s => set.add(s));
      }
      return Array.from(set);
    });

    // Primary search strings for STG_MODULE / BLOOD_GAS_MODULE
    const stgQueries = [];
    if (corePhrase) stgQueries.push(corePhrase);
    dirPhrases.forEach(p => { if (!stgQueries.includes(p)) stgQueries.push(p); });
    effectiveTokens.forEach(t => { if (t.length >= 3 && !stgQueries.includes(t)) stgQueries.push(t); });
    expandedGroups.forEach(g => g.slice(0, 4).forEach(s => { if (s.length >= 3 && !stgQueries.includes(s)) stgQueries.push(s); }));

    return { raw, clean, direction, coreTokens: effectiveTokens, corePhrase, dirPhrases, expandedGroups, stgQueries };
  }

  function flattenText(obj, depth) {
    if (!obj || depth > 5) return '';
    if (typeof obj === 'string') return obj.replace(/<[^>]+>/g, ' ');
    if (typeof obj === 'number') return String(obj);
    if (Array.isArray(obj)) return obj.map(x => flattenText(x, depth + 1)).join(' ');
    if (typeof obj === 'object') {
      const out = [];
      for (const k of Object.keys(obj)) {
        if (k === 'img' || k === 'image' || k === 'image_key' || k === 'fig' || k === 'id' || k === 'url') continue;
        out.push(flattenText(obj[k], depth + 1));
      }
      return out.join(' ');
    }
    return '';
  }

  // Unified Lazy-Cached Index
  let _index = null;
  let _indexSig = '';

  function computeDataSig() {
    return [
      window.HUB_LAB_DDX ? window.HUB_LAB_DDX.length : 0,
      window.STUDY_GUIDE_ENGINE ? window.STUDY_GUIDE_ENGINE.getAllEntries().length : 0,
      window.HUB_EASY_PAEDS_PATHOPHYS && window.HUB_EASY_PAEDS_PATHOPHYS.topics ? window.HUB_EASY_PAEDS_PATHOPHYS.topics.length : 0,
      window.HUB_DB && window.HUB_DB.questions ? window.HUB_DB.questions.length : 0,
      window.HUB_DB && window.HUB_DB.study_notes ? window.HUB_DB.study_notes.length : 0,
      window.HUB_DOSING_FORMULARY && window.HUB_DOSING_FORMULARY.drugs ? window.HUB_DOSING_FORMULARY.drugs.length : 0,
      window.HUB_NEONATOLOGY_V30 && window.HUB_NEONATOLOGY_V30.conditions ? window.HUB_NEONATOLOGY_V30.conditions.length : 0,
      window.HUB_CURATED ? Object.keys(window.HUB_CURATED).length : 0,
      (window.HUB_NELSON_8E || window.HUB_NELSON_7E) && (window.HUB_NELSON_8E || window.HUB_NELSON_7E).sections ? (window.HUB_NELSON_8E || window.HUB_NELSON_7E).sections.length : 0,
      window.HUB_STG_EML ? 1 : 0,
      window.HUB_CHBAH_2024 ? window.HUB_CHBAH_2024.protocols.length : 0,
      window.HUB_APLS && window.HUB_APLS.algorithms ? window.HUB_APLS.algorithms.length : 0,
      window.SA_REGISTRAR_MANUAL ? Object.keys(window.SA_REGISTRAR_MANUAL).length : 0,
      window.HUB_PHC_2024_PAEDS && window.HUB_PHC_2024_PAEDS.entries ? window.HUB_PHC_2024_PAEDS.entries.length : 0
    ].join(':');
  }

  const WORKBENCH_LIST = [
    { view: 'dosing-calculator', title: '210-Drug SA Paediatric Dosing Calculator (IBW, eGFR & PMA Guards)', kw: 'dosing calculator drug formulary mg kg ibw egfr renal neonatal pma cap max dose' },
    { view: 'bedside-scores', title: 'Bedside Clinical Scores & 2024 EPI-SA Catch-Up Engine (PRAM, Westley, GCS, PEWS)', kw: 'scores pram asthma westley croup gcs pews epi vaccine catch up immunisation mr tdap hexavalent' },
    { view: 'biostats-ebm', title: 'Biostatistics & EBM Calculator (2×2 Table, NNT, LR+, Sn/Sp)', kw: 'biostats ebm sensitivity specificity ppv npv nnt arr likelihood ratio odds ratio relative risk' },
    { view: 'scanner', title: 'Multimodal Clinical Image Analysis Scanner (Snap, Upload & Analyze)', kw: 'scanner snap camera photo upload analyze cxr chest x-ray ecg blood gas lab fbc ue lft crp pdf document vision' },
    { view: 'neonatal-workbench', title: 'Neonatology Workbench (Bilirubin PT/ET, TPN/GIR, SA Neonatal Resus, Thompson HIE)', kw: 'neonatal bilirubin phototherapy exchange gir tpn dextrose thompson hie uvc uac ett' },
    { view: 'fluids-dka', title: 'Fluids, SAM Safety, Hypernatraemia & DKA Two-Bag Engine (SA STG)', kw: 'fluids maintenance holliday segar deficit sam malnutrition resomal f75 f100 dka diabetic ketoacidosis two bag insulin potassium kcl sodium hypernatraemia 3% nacl' },
    { view: 'ventilators', title: 'SA Paediatric & Neonatal Ventilator Mastery & Bedside Workbench', kw: 'ventilator ventilation cpap bubble cpap hfnc hfov oscillator pards palicc oi osi peep pip driving pressure compliance dopes extubation intubation rsi' },
    { view: 'ward-rounds', title: 'Start Ward Rounds — Beds 1–20+ Prioritisation, Rounding Cards & SOAP Notes', kw: 'start ward rounds bed list triage prioritise unstable red flag soap note rounding card handover bronchiolitis sam dka psbi sepsis jaundice' },
    { view: 'crash-card', title: 'Paediatric Crash Card, CPR Timer & Syringe-Driver Infusions (APLS 7e)', kw: 'crash cardiac arrest cpr timer adrenaline defib joules status epilepticus anaphylaxis infusion syringe driver noradrenaline dobutamine dopamine milrinone pge1 morphine fentanyl midazolam ketamine' },
    { view: 'tox-blood', title: 'SA Paediatric Toxicology, Envenomation & Blood Products (SA STG Ch. 20)', kw: 'toxicology poisoning organophosphate atropine doubling paracetamol nac acetylcysteine paraffin caustic snakebite scorpion antivenom blood transfusion packed red cells platelets ffp cryo exchange' },
    { view: 'abx-stewardship', title: 'SA Empiric Sepsis & Antimicrobial Stewardship Selector', kw: 'sepsis antibiotics antimicrobial stewardship neonatal early onset late onset hai esbl mrsa meningitis ceftriaxone cefotaxime ampicillin gentamicin pip tazo amikacin meropenem vancomycin sam febrile neutropenia' },
    { view: 'tb-hiv-corner', title: 'TB & HIV Corner (SA 2026 Consolidated HIV & 2024 Paediatric TB)', kw: 'tb hiv aids pald ald tld hei 50 cpt ahd dtg creatinine dlt drt adrec shine 4 month symptom score 11 tbm miliary hydrocephalus hyponatraemia bcg repeat dili' },
    { view: 'palf-guide', title: 'Paediatric Acute Liver Failure (PALF) — SA STG 2.3.9 & 2-Bag IV NAC', kw: 'palf acute liver failure inr vitamin k ffp gald galactosaemia hsv aciclovir tyrosinaemia succinylacetone hlh impila wilson ammonia cerebral oedema nac 2 bag 20 hour gir' },
    { view: 'realtime-pt', title: 'Real Time PT — See the Patient With Me (SA STG + AI Co-Pilot)', kw: 'real time pt patient bedside co pilot weight age height bsa vitals sbar' },
    { view: 'specialty-emergencies', title: 'Haem-Onc, Endocrine & Acute Renal/HTN Emergencies (BSA Auto-Calc)', kw: 'haem onc tumour lysis tls rasburicase hyperleukocytosis mediastinal mass svc cord compression sickle cell adrenal crisis cah hydrocortisone critical sample hypoglycaemia thyroid storm hypocalcaemia hypertensive emergency 25% nephrotic prednisone albumin sbp hus agn' },
    { view: 'growth-bp', title: 'Growth Z-Scores (WHO LMS), Paediatric BP Centiles & Schwartz eGFR / KDIGO AKI', kw: 'growth z score waz haz baz muac stunting bp blood pressure hypertension egfr schwartz aki kdigo renal creatinine urine' },
    { view: 'hiv-tb', title: 'SA Paediatric HIV/ART (2026 ALD/TLD) & TB/TBM/TPT Prescriber', kw: 'hiv art ald tld pdtg dolutegravir rifampicin tb tuberculosis ds-tb tbm meningitis tpt 3hp 3rh pmtct cotrimoxazole' },
    { view: 'paed-protocols', title: 'Paediatric Burns, NAI/J88/PEP, ARF/RHD, Kawasaki & Pain/Sedation', kw: 'burns lund browder parkland tbsa nai child abuse form 22 skeletal survey j88 pep ald tld rheumatic fever jones benzathine kawasaki ivig aspirin pain sedation ketamine midazolam' },
    { view: 'apls', title: 'APLS 7th Edition Algorithms & Visual Charts (35 Algorithms)', kw: 'apls algorithm bls als choking fbao bradycardia tachycardia shock trauma anaphylaxis asthma' },
    { view: 'blood-gas', title: 'Blood Gas Lab (SA Highveld Guide — Acid-Base & Anion Gap)', kw: 'blood gas abg vbg acid base hagma nagma anion gap delta winter respiratory acidosis alkalosis' },
    { view: 'sound-lab', title: 'Paediatric Auscultation & Airway Sound Lab', kw: 'auscultation sound lab stridor wheeze crepitations vsd murmur pda machinery s3 gallop' },
    { view: 'safety-triage', title: 'Spot the Fatal Order & 5-Bed Emergency Triage Sorter', kw: 'fatal order ward round safety radar 5 bed triage sorter nicu picu prioritisation' },
    { view: 'iv-clash-guard', title: 'Live IV Y-Site & PK Interaction Clash Guard', kw: 'iv y site compatibility precipitation ceftriaxone calcium dtg rifampicin magnesium adrenaline bicarbonate valproate' },
    { view: 'trajectory-engine', title: 'Serial Trajectory Engine (Time-1 vs Time-2 Delta Brain)', kw: 'serial trajectory delta abg dka anion gap sodium correction rate palf alt inr' },
    { view: 'growth-detective', title: 'Growth & OFC Curve Detective (20s WHO Pattern Drill)', kw: 'growth curve ofc head circumference hydrocephalus tbm faltering short stature microcephaly' },
    { view: 'abg-analyser', title: '6. ABG Analyser (Thermal Printout Upload, Winters & SA PICU Recipe)', kw: 'abg analyser arterial blood gas venous blood gas vbg acid base hagma nagma anion gap winters lactate thermal printout kpa mmhg' },
    { view: 'cxr-snap', title: 'Chest X-Ray (CXR) Snap — Paediatric CXR Systematic Reader', kw: 'cxr snap chest x-ray chest radiograph neonatal rds mas ttn thymic sail ett position pneumothorax effusion' },
    { view: 'ecg-snap', title: 'ECG Snap — Paediatric ECG & Park Age-Based Intervals', kw: 'ecg snap ekg rhythm rate axis qtc bazett pr interval hypertrophy paediatric intervals svt' },
    { view: 'road-to-health', title: 'Road to Health Booklet (RtHB) & Live WHO/Fenton Growth Graph', kw: 'rthb road to health growth chart z-score waz haz whz wfa wfh lfa muac ofc fenton epi catch up' },
    { view: 'mindmap', title: 'Visual Mind Maps & Concept Maps', kw: 'mind map mindmap concept map visual summary overview diagram' },
    { view: 'stock-converter', title: 'Stock Converter (Syrup mL, mg to mL & Vial Dilution)', kw: 'stock converter syrup ml mg to ml vial dilution concentration suspension draw up' },
    { view: 'phc-paeds-2024', title: 'PHC Paeds 2024 Quick-Reference (Bites, Stings, Skin, ENT, Eye, Worms, EPI)', kw: 'phc 2024 primary healthcare stg eml bites stings dog bite human bite rabies snakebite scorpion spider scabies lice sandworm nappy rash tissue glue teething enuresis helplines' }
  ];

  function buildIndex() {
    const sig = computeDataSig();
    if (_index && _indexSig === sig) return _index;

    const docs = [];
    const add = (doc) => {
      doc._title = norm(doc.title);
      doc._kw = norm(doc.kw || '');
      doc._body = norm(doc.body || '');
      doc._titleWords = doc._title.split(/\s+/).filter(w => w.length >= 3);
      doc._kwWords = doc._kw.split(/\s+/).filter(w => w.length >= 3);
      docs.push(doc);
    };

    // 0. Integrated 8-Section Study Guide Entries (v29.0 Pre-Authored + Saved On-Demand)
    if (window.STUDY_GUIDE_ENGINE && typeof window.STUDY_GUIDE_ENGINE.getAllEntries === 'function') {
      window.STUDY_GUIDE_ENGINE.getAllEntries().forEach(entry => {
        const s = entry.standard || {};
        const d = entry.deepDive || {};
        const bodyStr = [s.overview, s.pathophysiology, s.presentation, s.diagnosis, s.management, s.redFlags, d.pathophysiology, d.management, (entry.quickGuide || []).join(' ')].filter(Boolean).join(' ');
        add({
          cat: 'notes',
          badge: entry.autoDeepDive ? 'Study Guide • Deep Dive' : 'Study Guide (8-Sec)',
          id: entry.id,
          title: entry.title,
          sub: entry.specialty_id,
          kw: (entry.aliases || []).join(' ') + ' ' + entry.specialty_id + ' study guide pathophysiology',
          body: bodyStr,
          rawText: s.overview || s.pathophysiology || '',
          sgRef: entry,
          action: `STUDY_GUIDE_ENGINE.openEntryModal('${esc(entry.id)}')`
        });
      });
    }

    // 0b. Easy Paediatrics topics remain inside Study Guide Engine (do not hijack direct hub search)

    // 0c. SA PHC STG & EML 8th Edition (2024) Paediatric Quick-Reference Extracts
    if (window.HUB_PHC_2024_PAEDS && Array.isArray(window.HUB_PHC_2024_PAEDS.entries)) {
      window.HUB_PHC_2024_PAEDS.entries.forEach(entry => {
        const bodyStr = [
          entry.summary || '',
          (entry.assessment || []).join(' '),
          (entry.management || []).join(' '),
          (entry.redFlags || []).join(' '),
          (entry.referral || []).join(' '),
          (entry.hotlines || []).join(' ')
        ].filter(Boolean).join(' ');
        add({
          cat: 'guidelines',
          badge: 'SA PHC 2024 Paeds',
          id: entry.id,
          title: entry.title,
          sub: 'SA PHC STG & EML 2024 • Sec ' + entry.section,
          kw: (entry.keywords || '') + ' phc 2024 ' + (entry.section || '') + ' ' + (entry.category || ''),
          body: bodyStr,
          rawText: entry.summary || bodyStr.slice(0, 400),
          action: `if(window.PHC_PAEDS_MODULE)PHC_PAEDS_MODULE.openEntry('${esc(entry.id)}');SMART_SEARCH.close();`
        });
      });
    }

    // 1. Instant Lab & Clinical DDx Cards (hub-lab-ddx.js)
    (window.HUB_LAB_DDX || []).forEach(card => {
      const bodyStr = (card.summary || '') + ' ' +
        (card.causes || []).map(c => c.group + ' ' + (c.items || []).join(' ')).join(' ') + ' ' +
        (card.keyTests || '') + ' ' + (card.redFlags || '');
      add({
        cat: 'ddx',
        badge: 'Instant Lab & DDx',
        id: card.id,
        title: card.title,
        sub: card.category,
        kw: (card.aliases || []).join(' ') + ' ' + card.category,
        body: bodyStr,
        rawText: card.summary + ' ' + (card.causes || []).map(c => (c.items || []).join('; ')).join(' '),
        cardRef: card,
        action: `SMART_SEARCH.openLabModal('${esc(card.id)}')`
      });
    });

    // 2. Workbenches & Calculators
    const TABBED_WORKBENCHES = new Set(['paed-protocols', 'palf-guide', 'fluids-dka', 'tb-hiv-corner', 'tox-blood', 'specialty-emergencies', 'bedside-scores', 'crash-card', 'ventilators']);
    WORKBENCH_LIST.forEach(w => {
      if (TABBED_WORKBENCHES.has(w.view)) return;
      add({
        cat: 'tools',
        badge: 'Clinical Workbench',
        id: 'wb-' + w.view,
        title: w.title,
        sub: 'Interactive Ward Calculator / Tool',
        kw: w.kw,
        body: w.kw,
        rawText: w.title,
        action: `HUB.jumpFromGlobalSearch('${esc(w.view)}')`
      });
    });

    // 3. 210-Drug Dosing Formulary (+ 533 indications!)
    const formDrugs = (window.HUB_DOSING_FORMULARY && window.HUB_DOSING_FORMULARY.drugs) || [];
    formDrugs.forEach(d => {
      const indText = (d.indications || []).map(i => (i.indication || '') + ' ' + (i.route || '') + ' ' + (i.doseText || '') + ' ' + (i.note || '')).join(' • ');
      const brands = Array.isArray(d.brands) ? d.brands.join(' ') : (d.brands || '');
      add({
        cat: 'drugs',
        badge: '210-Drug Formulary',
        id: d.id,
        title: d.name + (d.category ? ` (${d.category})` : ''),
        sub: (d.indications || []).slice(0, 2).map(i => i.indication).join(' • ') || d.category || '',
        kw: [d.name, d.genericName, brands, d.category, (d.indications || []).map(i => i.indication).join(' ')].join(' '),
        body: indText,
        rawText: indText,
        action: `SMART_SEARCH.openDrug('${esc(d.id)}')`
      });
    });

    // 4. All 41 Study Notes in HUB_DB.study_notes
    const db = window.HUB_DB || {};
    (db.study_notes || []).forEach(n => {
      const fullTxt = flattenText(n.sections || n.content || n.body || n.summary || '', 0).slice(0, 12000);
      add({
        cat: 'notes',
        badge: 'Study Note',
        id: 'note-' + n.id,
        title: n.title,
        sub: n.specialty_id || 'Study Library',
        kw: (n.specialty_id || '') + ' ' + (n.tags || []).join(' '),
        body: fullTxt,
        rawText: fullTxt,
        action: `HUB.openTopicRevisionNote('${esc(n.specialty_id || 'neonatology')}','${escJsAttr(n.title || '')}');SMART_SEARCH.close();`
      });
    });

    // 5. All 25 ERN "Let's Study" Chapters
    const cur = window.HUB_CURATED || {};
    ((cur.lets_study_ern && cur.lets_study_ern.chapters) || []).forEach(ch => {
      const chBody = [
        ch.overview || '',
        ch.high_yield_summary || '',
        (ch.exam_pearls || []).join(' '),
        flattenText(ch.sections || [], 0),
        flattenText(ch.sa_guideline_deltas || [], 0)
      ].join(' ').slice(0, 14000);
      add({
        cat: 'notes',
        badge: "LET'S STUDY (ERN)",
        id: 'ern-' + ch.ch,
        title: `ERN Ch. ${ch.ch}: ${ch.title}`,
        sub: ch.mapped_specialty_id || '',
        kw: ch.title + ' ' + (ch.mapped_specialty_id || '') + ' ' + (ch.sections || []).map(s => s.heading || '').join(' '),
        body: chBody,
        rawText: chBody,
        action: `HUB.openLetsStudyChapter(${Number(ch.ch)});SMART_SEARCH.close();`
      });
    });

    // 6. Nelson Essentials 8e (2019) (Chapters + Card Body Content!)
    (((window.HUB_NELSON_8E || window.HUB_NELSON_7E) && (window.HUB_NELSON_8E || window.HUB_NELSON_7E).sections) || []).forEach(sec => {
      (sec.chapters || []).forEach(ch => {
        const cardText = flattenText(ch.cards || ch.sections || ch.content || '', 0).slice(0, 10000);
        add({
          cat: 'notes',
          badge: 'Nelson Essentials',
          id: `nel-${sec.secNum}-${ch.num}`,
          title: `Ch. ${ch.num}: ${ch.title}`,
          sub: `Sec ${sec.secNum}: ${sec.title}`,
          kw: ch.title + ' ' + sec.title,
          body: cardText,
          rawText: cardText,
          action: `HUB.setNelsonSec(${Number(sec.secNum)});HUB.setNelsonChap(${Number(ch.num)});HUB.jumpFromGlobalSearch('nelson-7e');`
        });
      });
    });

    // 7. APLS 7e Algorithms (35 algorithms)
    ((window.HUB_APLS && window.HUB_APLS.algorithms) || []).forEach(a => {
      const txt = flattenText(a, 0).slice(0, 5000);
      add({
        cat: 'guidelines',
        badge: 'APLS 7e Algorithm',
        id: 'apls-' + (a.id || a.title),
        title: a.title || a.name || 'APLS Algorithm',
        sub: a.category || 'APLS 7th Edition',
        kw: (a.title || '') + ' ' + (a.category || '') + ' apls',
        body: txt,
        rawText: txt,
        action: `HUB.jumpFromGlobalSearch('apls');if(window.APLS_MODULE&&APLS_MODULE.openAlgorithmByKey)APLS_MODULE.openAlgorithmByKey('${escJsAttr(a.id || a.title || '')}');SMART_SEARCH.close();`
      });
    });

    // 8. Exact Tab-Mapped Clinical Workbenches & Protocols (Every item opens its exact tab!)
    const exactTabEntries = [
      // Paediatric Protocols (paed-protocols)
      { id: 'tab-paed-burns', cat: 'guidelines', badge: 'SA Paed Protocol', title: 'Paediatric Burns (Lund-Browder, Parkland Fluid & Transfer Criteria)', sub: 'Paed Protocols • Tab 1', kw: 'burns scald parkland lund browder escharotomy inhalation burn transfer', data: window.HUB_PAED_PROTOCOLS && window.HUB_PAED_PROTOCOLS.burns, action: `HUB.jumpFromGlobalSearch('paed-protocols');if(window.PAED_PROTOCOLS_MODULE)PAED_PROTOCOLS_MODULE.setTab('burns');SMART_SEARCH.close();` },
      { id: 'tab-paed-nai-pep', cat: 'guidelines', badge: 'SA Paed Protocol', title: 'Child Abuse, Non-Accidental Injury (NAI), Form 22, J88 & Sexual Assault PEP', sub: 'Paed Protocols • Tab 2', kw: 'child abuse physical abuse sexual abuse neglect non accidental injury nai j88 form 22 children act pep post exposure prophylaxis skeletal survey', data: window.HUB_PAED_PROTOCOLS && window.HUB_PAED_PROTOCOLS.naiPep, action: `HUB.jumpFromGlobalSearch('paed-protocols');if(window.PAED_PROTOCOLS_MODULE)PAED_PROTOCOLS_MODULE.setTab('nai-pep');SMART_SEARCH.close();` },
      { id: 'tab-paed-arf-kawasaki', cat: 'guidelines', badge: 'SA Paed Protocol', title: 'Acute Rheumatic Fever (ARF/RHD) & Kawasaki Disease (SA STG)', sub: 'Paed Protocols • Tab 3', kw: 'arf rhd acute rheumatic fever jones criteria benzathine penicillin kawasaki ivig aspirin coronary aneurysm', data: window.HUB_PAED_PROTOCOLS && window.HUB_PAED_PROTOCOLS.arfKawasaki, action: `HUB.jumpFromGlobalSearch('paed-protocols');if(window.PAED_PROTOCOLS_MODULE)PAED_PROTOCOLS_MODULE.setTab('arf-kawasaki');SMART_SEARCH.close();` },
      { id: 'tab-paed-pain-sedation', cat: 'guidelines', badge: 'SA Paed Protocol', title: 'Paediatric Pain Ladder & Procedural Sedation (Ketamine / Midazolam)', sub: 'Paed Protocols • Tab 4', kw: 'pain analgesia sedation ketamine midazolam fentanyl morphine flacc faces procedural', data: window.HUB_PAED_PROTOCOLS && window.HUB_PAED_PROTOCOLS.painSedation, action: `HUB.jumpFromGlobalSearch('paed-protocols');if(window.PAED_PROTOCOLS_MODULE)PAED_PROTOCOLS_MODULE.setTab('pain-sedation');SMART_SEARCH.close();` },
      // PALF Guide (palf-guide)
      { id: 'tab-palf-overview', cat: 'guidelines', badge: 'PALF Guide', title: 'Paediatric Acute Liver Failure (PALF): Criteria, Coagulopathy & 5 S’s', sub: 'PALF Guide • Tab 1', kw: 'palf acute liver failure hepatitis inr encephalopathy coagulopathy liver', data: window.HUB_PALF && window.HUB_PALF.overview, action: `HUB.jumpFromGlobalSearch('palf-guide');if(window.PALF_MODULE)PALF_MODULE.setTab('overview');SMART_SEARCH.close();` },
      { id: 'tab-palf-aetiology', cat: 'guidelines', badge: 'PALF Guide', title: 'PALF Aetiology (GAL-MISH, Neonatal & Paediatric Liver Causes)', sub: 'PALF Guide • Tab 2', kw: 'palf liver aetiology gal mish neonatal hepatitis galactosaemia tyrosinaemia wilson paracetamol liver', data: window.HUB_PALF && [window.HUB_PALF.aetiologyNeonatal, window.HUB_PALF.aetiologyOlder], action: `HUB.jumpFromGlobalSearch('palf-guide');if(window.PALF_MODULE)PALF_MODULE.setTab('aetiology');SMART_SEARCH.close();` },
      { id: 'tab-palf-management', cat: 'guidelines', badge: 'PALF Guide', title: 'PALF LIVER Bundle, Hepatic Encephalopathy & ICP Management', sub: 'PALF Guide • Tab 3', kw: 'palf liver bundle hepatic encephalopathy ammonia lactulose icp hypertonic saline transplant', data: window.HUB_PALF && window.HUB_PALF.liverBundle, action: `HUB.jumpFromGlobalSearch('palf-guide');if(window.PALF_MODULE)PALF_MODULE.setTab('management');SMART_SEARCH.close();` },
      { id: 'tab-palf-nac', cat: 'guidelines', badge: 'PALF Guide', title: 'PALF 2-Bag IV N-Acetylcysteine (NAC) & Hepatology Doses', sub: 'PALF Guide • Tab 4', kw: 'nac n acetylcysteine paracetamol liver failure infusion 2 bag', data: window.HUB_PALF && window.HUB_PALF.nacProtocol, action: `HUB.jumpFromGlobalSearch('palf-guide');if(window.PALF_MODULE)PALF_MODULE.setTab('nac-calc');SMART_SEARCH.close();` },
      // Fluids, DKA & Electrolytes (fluids-dka)
      { id: 'tab-fluids-main', cat: 'tools', badge: 'Fluids & SAM Engine', title: 'IV Fluids, Maintenance (Holliday-Segar), Dehydration Deficit & SAM Safety', sub: 'Fluids & DKA • Tab 1', kw: 'iv fluids maintenance holliday segar dehydration deficit sam resomal shock bolus', data: null, action: `HUB.jumpFromGlobalSearch('fluids-dka');if(window.FLUIDS_DKA_MODULE)FLUIDS_DKA_MODULE.setTab('fluids');SMART_SEARCH.close();` },
      { id: 'tab-fluids-dka', cat: 'tools', badge: 'DKA Two-Bag Engine', title: 'Diabetic Ketoacidosis (DKA) Two-Bag IV Fluid & Insulin Engine', sub: 'Fluids & DKA • Tab 2', kw: 'dka diabetic ketoacidosis two bag insulin cerebral oedema ketones', data: null, action: `HUB.jumpFromGlobalSearch('fluids-dka');if(window.FLUIDS_DKA_MODULE)FLUIDS_DKA_MODULE.setTab('dka');SMART_SEARCH.close();` },
      { id: 'tab-fluids-elec', cat: 'tools', badge: 'Electrolytes Guardrails', title: 'Sodium & Potassium Guardrails (Hyponatraemia, Hypernatraemia, 3% NaCl & KCl)', sub: 'Fluids & DKA • Tab 3', kw: 'sodium na hyponatraemia hypernatraemia hypertonic saline 3% nacl potassium kcl hypokalaemia hyperkalaemia osmolality', data: null, action: `HUB.jumpFromGlobalSearch('fluids-dka');if(window.FLUIDS_DKA_MODULE)FLUIDS_DKA_MODULE.setTab('electrolytes');SMART_SEARCH.close();` },
      // TB & HIV Corner (tb-hiv-corner)
      { id: 'tab-hiv-2026', cat: 'guidelines', badge: 'TB & HIV 2026', title: '2026 SA Consolidated Paediatric HIV Guide (ART, pDTG, PMTCT & PEP)', sub: 'TB & HIV Corner • Tab 1', kw: 'hiv aids art pdtg dolutegravir abacavir lamivudine pmtct vertical transmission pep pcp', data: window.HUB_TB_HIV_CORNER && window.HUB_TB_HIV_CORNER.hiv, action: `HUB.jumpFromGlobalSearch('tb-hiv-corner');if(window.TB_HIV_CORNER_MODULE)TB_HIV_CORNER_MODULE.setTab('hiv-guide');SMART_SEARCH.close();` },
      { id: 'tab-tb-2024', cat: 'guidelines', badge: 'TB & HIV 2026', title: '2024 SA Paediatric TB Guide, TBM, DR-TB & Weight-Band Calculator', sub: 'TB & HIV Corner • Tab 2', kw: 'tb tuberculosis tbm tb meningitis rhz rhze rifampicin isoniazid pyrazinamide ethambutol weight band', data: window.HUB_TB_HIV_CORNER && window.HUB_TB_HIV_CORNER.tb, action: `HUB.jumpFromGlobalSearch('tb-hiv-corner');if(window.TB_HIV_CORNER_MODULE)TB_HIV_CORNER_MODULE.setTab('tb-guide');SMART_SEARCH.close();` },
      // Tox & Blood (tox-blood)
      { id: 'tab-tox-op', cat: 'guidelines', badge: 'Toxicology', title: 'Organophosphate & Carbamate Poisoning (Atropine Titration Protocol)', sub: 'Tox & Blood • Tab 1', kw: 'organophosphate carbamate poisoning atropine cholinergic sludgem', data: window.HUB_CRASH_TOX_ABX && window.HUB_CRASH_TOX_ABX.organophosphate, action: `HUB.jumpFromGlobalSearch('tox-blood');if(window.TOX_BLOOD_MODULE)TOX_BLOOD_MODULE.setTab('organophosphate');SMART_SEARCH.close();` },
      { id: 'tab-tox-pcm', cat: 'guidelines', badge: 'Toxicology', title: 'Paracetamol Overdose & 2-Bag IV NAC Protocol', sub: 'Tox & Blood • Tab 2', kw: 'paracetamol acetaminophen panado overdose poisoning nac rumack matthew', data: window.HUB_CRASH_TOX_ABX && window.HUB_CRASH_TOX_ABX.paracetamol, action: `HUB.jumpFromGlobalSearch('tox-blood');if(window.TOX_BLOOD_MODULE)TOX_BLOOD_MODULE.setTab('paracetamol');SMART_SEARCH.close();` },
      { id: 'tab-tox-paraffin', cat: 'guidelines', badge: 'Toxicology', title: 'Paraffin Ingestion & Caustic / Corrosive Poisoning', sub: 'Tox & Blood • Tab 3', kw: 'paraffin kerosene hydrocarbon caustic alkali acid corrosive poisoning', data: window.HUB_CRASH_TOX_ABX && window.HUB_CRASH_TOX_ABX.paraffin, action: `HUB.jumpFromGlobalSearch('tox-blood');if(window.TOX_BLOOD_MODULE)TOX_BLOOD_MODULE.setTab('paraffin');SMART_SEARCH.close();` },
      { id: 'tab-tox-venom', cat: 'guidelines', badge: 'Toxicology', title: 'SA Snakebite & Scorpion Envenomation (SAVP Antivenom)', sub: 'Tox & Blood • Tab 4', kw: 'snakebite puff adder black mamba cobra boomslang scorpion envenomation antivenom savp', data: window.HUB_CRASH_TOX_ABX && window.HUB_CRASH_TOX_ABX.envenomation, action: `HUB.jumpFromGlobalSearch('tox-blood');if(window.TOX_BLOOD_MODULE)TOX_BLOOD_MODULE.setTab('envenomation');SMART_SEARCH.close();` },
      { id: 'tab-tox-blood', cat: 'tools', badge: 'Transfusion', title: 'Paediatric Blood Products & Transfusion Volume Calculator', sub: 'Tox & Blood • Tab 5', kw: 'blood transfusion packed red cells prbc platelets ffp cryoprecipitate reaction', data: window.HUB_CRASH_TOX_ABX && window.HUB_CRASH_TOX_ABX.blood, action: `HUB.jumpFromGlobalSearch('tox-blood');if(window.TOX_BLOOD_MODULE)TOX_BLOOD_MODULE.setTab('blood');SMART_SEARCH.close();` },
      // Specialty Emergencies (specialty-emergencies)
      { id: 'tab-spem-haem', cat: 'guidelines', badge: 'Specialty Emergency', title: 'Haematology-Oncology Emergencies (Tumour Lysis, Febrile Neutropenia, Hyperleukocytosis)', sub: 'Specialty Emergencies • Tab 1', kw: 'tumour lysis syndrome tls febrile neutropenia hyperleukocytosis svco spinal cord compression oncology', data: window.HUB_SPECIALTY_EMERGENCIES && window.HUB_SPECIALTY_EMERGENCIES.haemOnc, action: `HUB.jumpFromGlobalSearch('specialty-emergencies');if(window.SPECIALTY_EMERGENCIES_MODULE)SPECIALTY_EMERGENCIES_MODULE.setTab('haem-onc');SMART_SEARCH.close();` },
      { id: 'tab-spem-endo', cat: 'guidelines', badge: 'Specialty Emergency', title: 'Endocrine Emergencies (Adrenal Crisis, CAH, Hypoglycaemia & Thyroid Storm)', sub: 'Specialty Emergencies • Tab 2', kw: 'adrenal crisis cah congenital adrenal hyperplasia hydrocortisone hypoglycaemia thyroid storm', data: window.HUB_SPECIALTY_EMERGENCIES && window.HUB_SPECIALTY_EMERGENCIES.endocrine, action: `HUB.jumpFromGlobalSearch('specialty-emergencies');if(window.SPECIALTY_EMERGENCIES_MODULE)SPECIALTY_EMERGENCIES_MODULE.setTab('endocrine');SMART_SEARCH.close();` },
      { id: 'tab-spem-renal', cat: 'guidelines', badge: 'Specialty Emergency', title: 'Acute Renal Emergencies, AKI, Hypertensive Crisis & Hyperkalaemia', sub: 'Specialty Emergencies • Tab 3', kw: 'aki acute kidney injury hypertensive crisis emergency hyperkalaemia psgn nephrotic', data: window.HUB_SPECIALTY_EMERGENCIES && window.HUB_SPECIALTY_EMERGENCIES.renalHtn, action: `HUB.jumpFromGlobalSearch('specialty-emergencies');if(window.SPECIALTY_EMERGENCIES_MODULE)SPECIALTY_EMERGENCIES_MODULE.setTab('renal-htn');SMART_SEARCH.close();` },
      // Crash Card (crash-card)
      { id: 'tab-crash-arrest', cat: 'tools', badge: 'Crash Card', title: 'Paediatric Cardiac Arrest, Defibrillation & Resuscitation Timer', sub: 'Crash Card • Tab 1', kw: 'cardiac arrest cpr adrenaline defibrillation shockable rosc', data: null, action: `HUB.jumpFromGlobalSearch('crash-card');if(window.CRASH_CARD_MODULE)CRASH_CARD_MODULE.setTab('arrest');SMART_SEARCH.close();` },
      { id: 'tab-crash-status', cat: 'tools', badge: 'Crash Card', title: 'Status Epilepticus Stepwise Protocol (Midazolam, Phenobarbitone, Levetiracetam)', sub: 'Crash Card • Tab 2', kw: 'status epilepticus seizure convulsion midazolam lorazepam phenytoin phenobarbitone levetiracetam', data: null, action: `HUB.jumpFromGlobalSearch('crash-card');if(window.CRASH_CARD_MODULE)CRASH_CARD_MODULE.setTab('status');SMART_SEARCH.close();` },
      { id: 'tab-crash-anaph', cat: 'tools', badge: 'Crash Card', title: 'Anaphylaxis Emergency Management (IM Adrenaline 1:1000)', sub: 'Crash Card • Tab 3', kw: 'anaphylaxis im adrenaline epinephrine allergy angioedema', data: null, action: `HUB.jumpFromGlobalSearch('crash-card');if(window.CRASH_CARD_MODULE)CRASH_CARD_MODULE.setTab('anaphylaxis');SMART_SEARCH.close();` },
      { id: 'tab-crash-inf', cat: 'tools', badge: 'Crash Card', title: 'Syringe-Driver Inotrope & Sedation Infusions (50 mL Calculator)', sub: 'Crash Card • Tab 4', kw: 'infusion syringe driver inotrope adrenaline noradrenaline dopamine dobutamine milrinone morphine', data: null, action: `HUB.jumpFromGlobalSearch('crash-card');if(window.CRASH_CARD_MODULE)CRASH_CARD_MODULE.setTab('infusions');SMART_SEARCH.close();` },
      // Bedside Scores (bedside-scores)
      { id: 'tab-score-ballard', cat: 'tools', badge: 'Bedside Score', title: 'New Ballard Score (Neonatal Gestational Age Assessment)', sub: 'Bedside Scores • Tab 1', kw: 'ballard gestational age preterm maturity score', data: null, action: `HUB.jumpFromGlobalSearch('bedside-scores');if(window.BEDSIDE_SCORES_MODULE)BEDSIDE_SCORES_MODULE.setTab('ballard');SMART_SEARCH.close();` },
      { id: 'tab-score-gcs', cat: 'tools', badge: 'Bedside Score', title: 'Paediatric & Infant Glasgow Coma Scale (GCS)', sub: 'Bedside Scores • Tab 2', kw: 'gcs glasgow coma scale avpu head injury coma', data: null, action: `HUB.jumpFromGlobalSearch('bedside-scores');if(window.BEDSIDE_SCORES_MODULE)BEDSIDE_SCORES_MODULE.setTab('gcs');SMART_SEARCH.close();` },
      { id: 'tab-score-croup', cat: 'tools', badge: 'Bedside Score', title: 'Westley Croup Severity Score & Dexamethasone / Nebulised Adrenaline', sub: 'Bedside Scores • Tab 3', kw: 'westley croup stridor barking cough dexamethasone nebulised adrenaline', data: null, action: `HUB.jumpFromGlobalSearch('bedside-scores');if(window.BEDSIDE_SCORES_MODULE)BEDSIDE_SCORES_MODULE.setTab('croup');SMART_SEARCH.close();` },
      { id: 'tab-score-pram', cat: 'tools', badge: 'Bedside Score', title: 'PRAM Acute Asthma Severity Score & Management', sub: 'Bedside Scores • Tab 4', kw: 'pram asthma wheeze salbutamol ipratropium magnesium', data: null, action: `HUB.jumpFromGlobalSearch('bedside-scores');if(window.BEDSIDE_SCORES_MODULE)BEDSIDE_SCORES_MODULE.setTab('pram');SMART_SEARCH.close();` },
      { id: 'tab-score-episa', cat: 'tools', badge: 'Bedside Score', title: 'EPI-SA Immunisation Schedule & Catch-Up Planner', sub: 'Bedside Scores • Tab 5', kw: 'epi sa vaccine immunisation catch up bcg polio dtap pcv rotavirus measles', data: null, action: `HUB.jumpFromGlobalSearch('bedside-scores');if(window.BEDSIDE_SCORES_MODULE)BEDSIDE_SCORES_MODULE.setTab('episa');SMART_SEARCH.close();` },
      { id: 'tab-score-surf', cat: 'tools', badge: 'Bedside Score', title: 'Neonatal RDS & Surfactant Eligibility Score (SA STG)', sub: 'Bedside Scores • Tab 6', kw: 'rds surfactant cpap preterm respiratory distress', data: null, action: `HUB.jumpFromGlobalSearch('bedside-scores');if(window.BEDSIDE_SCORES_MODULE)BEDSIDE_SCORES_MODULE.setTab('surfactant');SMART_SEARCH.close();` },
      // Wits MMed (Paediatrics) Hub — 5 Exact Sub-Tabs
      { id: 'tab-mmed-walkthrough', cat: 'guidelines', badge: 'Wits MMed', title: 'Wits MMed (Paediatrics): 10-Module Walkthrough & July 2025 Submission Pinboard', sub: 'Wits MMed • Tab 1', kw: 'wits mmed paediatrics walkthrough hpcsa socm gsrc fgsc turnitin ulwazi trree ai policy appendix b c15', data: null, action: `HUB.jumpFromGlobalSearch('wits-mmed');if(window.WITS_MMED_MODULE)WITS_MMED_MODULE.setTab('walkthrough');SMART_SEARCH.close();` },
      { id: 'tab-mmed-simulator', cat: 'tools', badge: 'Wits MMed Simulator', title: 'Wits MMed 7-Stage Mini Protocol Simulator (Power/EPV, REDCap, Stats, Ethics, Synopsis)', sub: 'Wits MMed • Tab 2', kw: 'wits mmed protocol simulator redcap epv sample size power pubmed wiredspace synopsis appendix b1 budget gantt ethics waiver', data: null, action: `HUB.jumpFromGlobalSearch('wits-mmed');if(window.WITS_MMED_MODULE)WITS_MMED_MODULE.setTab('simulator');SMART_SEARCH.close();` },
      { id: 'tab-mmed-topics', cat: 'notes', badge: 'Wits MMed Archive', title: 'Last 5 Years Wits Paediatrics MMed Archive (2021–2025) & Neonatology Topic Bank', sub: 'Wits MMed • Tab 3', kw: 'wits mmed past topics archive wiredspace neonatology topic bank vlbw nec cre bpd rop aki kmc pda', data: null, action: `HUB.jumpFromGlobalSearch('wits-mmed');if(window.WITS_MMED_MODULE)WITS_MMED_MODULE.setTab('topics');SMART_SEARCH.close();` },
      { id: 'tab-mmed-hod', cat: 'tools', badge: 'Wits MMed HOD', title: 'Wits MMed HOD Governance, Deadline Calculator, HREC 5-Year Tracker & Oral Defence', sub: 'Wits MMed • Tab 4', kw: 'wits mmed hod deadline calculator hrec 5 year tracker assessor revisions authorship dhet sajch samj oral defence examiner qa', data: null, action: `HUB.jumpFromGlobalSearch('wits-mmed');if(window.WITS_MMED_MODULE)WITS_MMED_MODULE.setTab('hod');SMART_SEARCH.close();` },
      { id: 'tab-mmed-checklists', cat: 'guidelines', badge: 'Wits MMed Checklists', title: 'Wits MMed Submission & Compliance Checklists (Part I, Ethics/NHRD/CEO, Part II)', sub: 'Wits MMed • Tab 5', kw: 'wits mmed checklist submission pack part 1 part 2 nhrd hospital ceo aarms hrec clearance', data: null, action: `HUB.jumpFromGlobalSearch('wits-mmed');if(window.WITS_MMED_MODULE)WITS_MMED_MODULE.setTab('checklists');SMART_SEARCH.close();` },
      // Ventilator Guide (ventilators)
      { id: 'tab-vent-guide', cat: 'guidelines', badge: 'Ventilator Guide', title: 'Paediatric & Neonatal Mechanical Ventilation, CPAP & HFNC Guide', sub: 'Ventilator Workbench', kw: 'ventilator ventilation cpap hfnc intubation peep pip simv hfov', data: window.HUB_VENTILATORS, action: `HUB.jumpFromGlobalSearch('ventilators');SMART_SEARCH.close();` }
    ];
    // CHBAH 2024 + NDoH Sono 2024 + Nuttall + WHO ETAT Protocols (v32.0)
    if (window.HUB_CHBAH_2024 && Array.isArray(window.HUB_CHBAH_2024.protocols)) {
      window.HUB_CHBAH_2024.protocols.forEach(function(p) {
        items.push({
          id: 'chbah-' + p.id,
          cat: 'guidelines',
          badge: 'CHBAH 2024',
          title: p.title,
          sub: p.primary_label + ' • ' + p.source_tag,
          kw: [p.title, p.primary_label, p.secondary_label, p.source_tag, (p.key_rules || []).join(' '), (p.red_flags || []).join(' '), p.wits_tertiary_note || ''].join(' ').toLowerCase(),
          action: "HUB.jumpFromGlobalSearch('chbah-2024');if(window.CHBAH_MODULE)CHBAH_MODULE.openProtocolById('" + p.id + "');SMART_SEARCH.close();"
        });
      });
    }

    exactTabEntries.forEach(item => {
      const body = item.data ? flattenText(item.data, 0).slice(0, 6000) : item.kw;
      add({
        cat: item.cat,
        badge: item.badge,
        id: item.id,
        title: item.title,
        sub: item.sub,
        kw: item.kw,
        body,
        rawText: body,
        action: item.action
      });
    });

    // 9. Curated Modules: DDx Frameworks, Clinical Cases, Algorithms, Mnemonics, Glossary, Specialist Modules, Neonatal Teaching, Neonatal Imaging, Wits Exam, Data Stations
    ((cur.v9_extensions && cur.v9_extensions.ddx_frameworks) || []).forEach(d => {
      const txt = flattenText(d, 0);
      add({
        cat: 'ddx',
        badge: 'DDx Framework',
        id: 'ddx-' + d.id,
        title: d.complaint,
        sub: d.specialty_id || 'Differential Framework',
        kw: d.complaint + ' ' + (d.specialty_id || ''),
        body: txt,
        rawText: txt,
        action: `HUB.setDdx('${esc(d.id)}');HUB.jumpFromGlobalSearch('ddx-framework')`
      });
    });
    (cur.clinical_cases || []).forEach(c => {
      const txt = flattenText(c, 0).slice(0, 4000);
      add({
        cat: 'notes',
        badge: 'Clinical Case',
        id: 'case-' + (c.id || c.title),
        title: c.title,
        sub: c.source || 'Interactive Case',
        kw: c.title + ' ' + (c.source || ''),
        body: txt,
        rawText: txt,
        action: `HUB.jumpFromGlobalSearch('cases','','${escJsAttr(c.title || '')}')`
      });
    });
    ((cur.v9_extensions && cur.v9_extensions.algorithm_library) || []).forEach(a => {
      const txt = flattenText(a, 0);
      add({
        cat: 'guidelines',
        badge: 'SA Algorithm',
        id: 'alg-' + a.id,
        title: a.title,
        sub: a.specialty || a.source || '',
        kw: a.title + ' ' + (a.specialty || ''),
        body: txt,
        rawText: txt,
        action: `HUB.setToolkitTab('algorithms');HUB.jumpFromGlobalSearch('toolkit','','${escJsAttr(a.title || '')}')`
      });
    });
    ((cur.v9_extensions && cur.v9_extensions.mnemonics_library) || []).forEach((m, i) => {
      add({
        cat: 'notes',
        badge: 'Mnemonic',
        id: 'mnem-' + i,
        title: m.title,
        sub: m.specialty || '',
        kw: m.title + ' ' + (m.specialty || ''),
        body: m.body || '',
        rawText: m.body || '',
        action: `HUB.setToolkitTab('mnemonics');HUB.jumpFromGlobalSearch('toolkit','','${escJsAttr(m.title || '')}')`
      });
    });
    ((cur.v9_extensions && cur.v9_extensions.paed_glossary) || []).forEach((g, i) => {
      add({
        cat: 'notes',
        badge: 'Glossary',
        id: 'gloss-' + i,
        title: g.term,
        sub: g.cat || 'Paediatric Glossary',
        kw: g.term + ' ' + (g.cat || ''),
        body: g.def || '',
        rawText: g.def || '',
        action: `HUB.setToolkitTab('glossary');HUB.jumpFromGlobalSearch('toolkit','','${escJsAttr(g.term || '')}')`
      });
    });
    ((cur.v10_fellowship && cur.v10_fellowship.specialist_modules) || []).forEach(sm => {
      const txt = flattenText(sm, 0);
      add({
        cat: 'notes',
        badge: 'Specialist Module',
        id: 'sp-' + sm.id,
        title: sm.title,
        sub: sm.ref || 'Fellowship Specialist',
        kw: sm.title + ' ' + (sm.specialty_id || ''),
        body: txt,
        rawText: txt,
        action: `HUB.jumpFromGlobalSearch('specialists','','${escJsAttr(sm.title || '')}')`
      });
    });
    ((cur.v10_fellowship && cur.v10_fellowship.data_stations) || []).forEach(ds => {
      const txt = flattenText(ds, 0);
      add({
        cat: 'notes',
        badge: 'Data Station',
        id: 'ds-' + ds.id,
        title: ds.title,
        sub: ds.category || 'Fellowship Oral Data',
        kw: ds.title + ' ' + (ds.category || ''),
        body: txt,
        rawText: txt,
        action: `HUB.jumpFromGlobalSearch('exam-lab','','${escJsAttr(ds.title || '')}')`
      });
    });
    ((cur.neonatal_teaching && cur.neonatal_teaching.modules) || []).forEach(m => {
      const txt = flattenText(m, 0).slice(0, 5000);
      add({
        cat: 'notes',
        badge: 'CHBAH Neonatal',
        id: 'neot-' + m.id,
        title: m.title,
        sub: m.badge || 'CHBAH Curriculum',
        kw: m.title + ' ' + (m.short_title || ''),
        body: txt,
        rawText: txt,
        action: `HUB.jumpFromGlobalSearch('neonatal','','${escJsAttr(m.title || '')}')`
      });
    });
    ((cur.neonatal_imaging_rad && cur.neonatal_imaging_rad.theory_modules) || []).forEach(m => {
      const txt = flattenText(m, 0).slice(0, 6000);
      add({
        cat: 'notes',
        badge: 'Neonatal Imaging',
        id: 'neoi-' + m.id,
        title: m.title,
        sub: m.chapters || 'Riccabona Atlas',
        kw: m.title + ' ' + (m.specialty_id || ''),
        body: txt,
        rawText: txt,
        action: `HUB.jumpFromGlobalSearch('procedures','','${escJsAttr(m.title || '')}')`
      });
    });

    // 10. All 1,551 MCQs in HUB_DB.questions
    (db.questions || []).forEach(q => {
      const optTxt = (q.options || []).map(o => o.text || '').join(' ');
      const bodyTxt = (q.stem || '') + ' ' + optTxt + ' ' + (q.explanation_correct || '');
      add({
        cat: 'mcqs',
        badge: 'MCQ',
        id: q.id,
        title: (q.stem || '').replace(/\s+/g, ' ').slice(0, 110) + ((q.stem || '').length > 110 ? '...' : ''),
        sub: (q.specialty_id || '') + (q.section ? ' • ' + q.section : ''),
        kw: (q.specialty_id || '') + ' ' + (q.section || ''),
        body: bodyTxt,
        rawText: (q.stem || '') + ' ' + (q.explanation_correct || ''),
        action: `HUB.openSpecificMcq('${esc(q.id)}');SMART_SEARCH.close();`
      });
    });


    // 19. SA STG-First Neonatology Hub v30.0 (Conditions, On-Call, Perinatal, Procedures, Formulary)
    const neoV30 = window.HUB_NEONATOLOGY_V30;
    if (neoV30) {
      const addNeo = (id, cat, badge, title, subtitle, text, action) => {
        add({ id, cat, badge, title, sub: subtitle, kw: title + ' neonatal neonate newborn nicu stg ch 19 ' + subtitle, body: text, rawText: text, action });
      };
      (neoV30.conditions || []).forEach(c => {
        addNeo('neo-cond-' + c.id, 'guidelines', 'Neonatology [SA STG]', c.title, `${c.stgRef} • ${c.category}`,
          [c.overview && c.overview.standard, c.management && c.management.standard, c.dosing && c.dosing.standard, (c.keywords || []).join(' '), (c.quickGuide || []).join(' ')].filter(Boolean).join(' '),
          `HUB.navigate('neonatal-workbench');if(window.NEONATAL_MODULE)NEONATAL_MODULE.openCondition('${c.id}');SMART_SEARCH.close();`);
      });
      (neoV30.onCallProblems || []).forEach(o => {
        addNeo('neo-oc-' + o.id, 'guidelines', 'Neonatal On-Call', 'On-Call: ' + o.title, `${o.urgency} • SA STG Ch. 19 + Gomella's`,
          (o.immediateActions || []).join(' ') + ' ' + (o.differentials || []).join(' ') + ' ' + (o.escalation || ''),
          `HUB.navigate('neonatal-workbench');if(window.NEONATAL_MODULE)NEONATAL_MODULE.openOnCall('${esc(o.id)}');SMART_SEARCH.close();`);
      });
      (neoV30.perinatalCare || []).forEach(p => {
        addNeo('neo-peri-' + p.id, 'guidelines', 'Perinatal / Preterm', p.title, 'SA STG Ch. 19 Delivery Room & Preterm Care',
          (p.summary || '') + ' ' + (p.points || []).join(' '),
          `HUB.navigate('neonatal-workbench');if(window.NEONATAL_MODULE)NEONATAL_MODULE.openPerinatal('${esc(p.id)}');SMART_SEARCH.close();`);
      });
      (neoV30.procedures || []).forEach(pr => {
        addNeo('neo-proc-' + pr.id, 'tools', 'Neonatal Procedure', pr.title, 'Step-by-Step SA Hospital Procedure',
          [pr.indications, pr.landmarks, (pr.steps || []).join(' ')].filter(Boolean).join(' '),
          `HUB.navigate('neonatal-workbench');if(window.NEONATAL_MODULE)NEONATAL_MODULE.openProcedure('${esc(pr.id)}');SMART_SEARCH.close();`);
      });
      (neoV30.formulary || []).forEach(d => {
        addNeo('neo-drug-' + d.id, 'drugs', 'Neonatal Drug [SA STG]', d.name + ' (Neonatal)', `${d.level} • ${d.route}`,
          `${d.indication} ${d.stratifiedDosing} ${d.duration} ${d.adverseTdm} ${d.contraindications}`,
          `HUB.navigate('neonatal-workbench');if(window.NEONATAL_MODULE)NEONATAL_MODULE.openDrug('${d.name.replace(/'/g, '')}');SMART_SEARCH.close();`);
      });
    }

    // 14. Personal Ward Pearls (mayat_ward_pearls_v1)
    try {
      const rawPearls = localStorage.getItem('mayat_ward_pearls_v1');
      const pearls = rawPearls ? JSON.parse(rawPearls) : [];
      if (Array.isArray(pearls)) {
        pearls.forEach(p => {
          if (!p || !p.text) return;
          const t = p.topic || p.view || 'Ward Pearl';
          const title = 'Ward Pearl: ' + t;
          const body = String(p.text || '');
          const _t = norm(title);
          const _k = norm(t + ' pearl consultant note ' + (p.view || ''));
          const _b = norm(body);
          docs.push({
            id: p.id || ('pearl-' + Math.random().toString(36).slice(2, 8)),
            cat: 'notes',
            badge: 'My Ward Pearl',
            title,
            sub: 'Personal Ward Teaching Note',
            rawText: body,
            body,
            action: `if(window.UNIFIED_TOPIC_VIEW){UNIFIED_TOPIC_VIEW.open('${escJsAttr(t)}');}SMART_SEARCH.close();`,
            _title: _t,
            _kw: _k,
            _body: _b,
            _titleWords: _t.split(' ').filter(Boolean),
            _kwWords: _k.split(' ').filter(Boolean)
          });
        });
      }
    } catch (e) {}


    // Talley & O'Connor Clinical Examination (Ch 37–38, SA-Aligned): Visual Atlas, Summary Cards & Interactive Workbench Tools
    if (window.HUB_TALLEY_EXAM) {
      const te = window.HUB_TALLEY_EXAM;
      (te.visualAtlas || []).forEach(v => {
        add({
          id: 'talley-atlas-' + v.id,
          cat: 'notes',
          badge: 'Clinical Visual Atlas',
          title: v.figure + ': ' + v.title,
          sub: (v.hubSection || 'Clinical Examination') + ' • Talley & O\'Connor p.' + v.sourcePage,
          kw: [v.figure, v.title, v.hubSection, v.specialty_id, (v.cross_tags || []).join(' '), v.seeing, v.elicit, v.differentials, v.pearl, v.saNote || ''].join(' '),
          rawText: [v.seeing, v.elicit, v.differentials, v.pearl, v.saNote || ''].join(' '),
          action: `HUB_TALLEY_EXAM.jumpToImage('${v.specialty_id}','${v.id}');SMART_SEARCH.close();`
        });
      });
      (te.summaryCards || []).forEach(c => {
        add({
          id: 'talley-card-' + c.id,
          cat: 'notes',
          badge: c.category === 'syndromes' ? 'Syndrome Card' : c.category === 'metabolic' ? 'Metabolic Card' : 'Exam Summary Card',
          title: c.title,
          sub: 'Interactive Flip Summary Card • SA-Aligned',
          kw: [c.title, c.category, c.specialty_id, (c.cross_tags || []).join(' '), c.front, c.facies, c.clues, c.organs, c.saWorkup].join(' '),
          rawText: [c.front, c.facies, c.clues, c.organs, c.saWorkup].join(' '),
          action: `HUB_TALLEY_EXAM.jumpToCard('${c.specialty_id}','${c.id}');SMART_SEARCH.close();`
        });
      });
      const talleyWorkbenchTools = [
        { id: 'talley-wb-vitals', title: 'Age-Stratified Normal Vitals Centiles (HR/RR Fleming Curves) & MPH / U:L Segment Ratio', sub: 'Growth & BP Workbench', kw: 'vitals heart rate respiratory rate centiles fleming curves temperature capillary refill mph mid parental height upper lower segment ratio imci fast breathing', view: 'growth-bp', tab: 'vitals' },
        { id: 'talley-wb-murmur', title: 'Interactive Murmur Timing, Intensity & Radiation Visualiser (7 S\'s & CARDIO)', sub: 'Sound Lab Workbench', kw: 'murmur innocent still venous hum vsd asd pda aortic stenosis mitral regurgitation coarctation phonocardiogram timing radiation precordium', view: 'sound-lab', tab: 'murmur' },
        { id: 'talley-wb-milestones', title: 'Interactive Developmental Milestones Domain Explorer (6w–5y + Red Flags)', sub: 'Bedside Scores Workbench', kw: 'developmental milestones gross motor fine motor speech hearing social red flags hand preference regression cerebral palsy autism rthb', view: 'bedside-scores', tab: 'milestones' },
        { id: 'talley-wb-resp-dehyd', title: 'Bedside Respiratory Distress (Cardiac vs Resp) & WHO/SA STG Dehydration Scorer (Plan A/B/C)', sub: 'Bedside Scores Workbench', kw: 'respiratory distress cardiac vs respiratory dehydration plan a b c ors ringers lactate skin pinch sunken eyes grunting imci', view: 'bedside-scores', tab: 'resp-dehyd' },
        { id: 'talley-wb-newborn', title: 'Step-by-Step Newborn Examination Walkthrough (NIPE / SA Birth & 6-Week RtHB Check)', sub: 'Neonatal Workbench', kw: 'newborn check examination walkthrough nipe barlow ortolani red reflex palate femorals single umbilical artery omphalitis presentation template', view: 'neonatal-workbench', tab: 'calculators' }
      ];
      talleyWorkbenchTools.forEach(t => {
        add({
          id: t.id,
          cat: 'tools',
          badge: 'Interactive Workbench',
          title: t.title,
          sub: t.sub,
          kw: t.kw,
          rawText: t.title + ' ' + t.kw,
          action: `HUB_TALLEY_EXAM.openWorkbenchTool('${t.view}','${t.tab}');SMART_SEARCH.close();`
        });
      });
    }

    _index = docs;
    _indexSig = sig;
    return _index;
  }

  function scoreDoc(doc, pq) {
    let score = 0;
    let matchedGroups = 0;

    // 1. Exact directional phrase boost (huge win for "raised alp", "low sodium", "high potassium")
    for (const dp of pq.dirPhrases) {
      if (doc._title.includes(dp)) { score += 160; }
      else if (doc._kw.includes(dp)) { score += 120; }
      else if (doc._body.includes(dp)) { score += 45; }
    }

    const wordStartRe = (s) => new RegExp('(?:^|[^a-z0-9])' + s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

    // 2. Exact core phrase match (word-start boundary so "liver" never matches "deliver")
    if (pq.corePhrase && pq.corePhrase.length >= 2) {
      const pRe = wordStartRe(pq.corePhrase);
      if (doc._title === pq.corePhrase) score += 200;
      else if (pRe.test(doc._title)) score += 110;
      else if (pRe.test(doc._kw)) score += 75;
      else if (pRe.test(doc._body)) score += 35;
    }

    // 3. Per-token + synonym group scoring (word-boundary accurate so "liver" != "deliver")
    for (const group of pq.expandedGroups) {
      let groupBest = 0;
      const primary = group[0];
      for (let i = 0; i < group.length; i++) {
        const term = group[i];
        const isPrimary = i === 0;
        const mult = isPrimary ? 1.0 : 0.65;
        if (term.length <= 3) {
          const re = new RegExp('(?:^|[^a-z0-9])' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:$|[^a-z0-9])');
          if (re.test(doc._title)) groupBest = Math.max(groupBest, 70 * mult);
          else if (re.test(doc._kw)) groupBest = Math.max(groupBest, 50 * mult);
          else if (re.test(doc._body)) groupBest = Math.max(groupBest, 22 * mult);
        } else {
          const re = wordStartRe(term);
          if (re.test(doc._title)) groupBest = Math.max(groupBest, 65 * mult);
          else if (re.test(doc._kw)) groupBest = Math.max(groupBest, 45 * mult);
          else if (re.test(doc._body)) groupBest = Math.max(groupBest, 18 * mult);
        }
      }
      // Typo tolerance on primary token (length >= 4) against title/kw words if not matched yet
      if (groupBest === 0 && primary.length >= 4) {
        const maxD = primary.length >= 7 ? 2 : 1;
        for (const w of doc._titleWords) {
          if (editDist(primary, w) <= maxD) { groupBest = 42; break; }
        }
        if (groupBest === 0) {
          for (const w of doc._kwWords) {
            if (editDist(primary, w) <= maxD) { groupBest = 28; break; }
          }
        }
      }
      if (groupBest > 0) {
        matchedGroups++;
        score += groupBest;
      }
    }

    if (matchedGroups === 0) return 0;

    // Require high coverage when multiple core tokens exist, unless a strong phrase matched
    if (pq.expandedGroups.length >= 2) {
      const ratio = matchedGroups / pq.expandedGroups.length;
      if (ratio === 1) score += 35;
      else if (ratio >= 0.5) score *= 0.65;
      else return 0;
    }

    // v31.0 Clinical Priority Hierarchy: Lab DDx & SA STG/Notes always outrank MCQs
    if (doc.cat === 'ddx' && doc.cardRef) score += 85;
    else if (doc.cat === 'ddx') score += 40;
    else if (doc.cat === 'guidelines') score += 48;
    else if (doc.cat === 'notes') {
      score += 36;
      const b = String(doc.badge || '').toLowerCase();
      if (b.includes('sa stg') || b.includes('nelson') || b.includes('registrar') || b.includes('ward pearl')) score += 16;
    } else if (doc.cat === 'drugs') score += 22;
    else if (doc.cat === 'tools') score += 18;
    else if (doc.cat === 'mcqs') score = Math.max(1, score - 18);

    return score;
  }

  function makeSnippet(rawText, pq) {
    if (!rawText) return '';
    const plain = String(rawText).replace(/\*\*([^*]+)\*\*/g, '$1').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const low = plain.toLowerCase();
    let idx = -1;
    let hitTerm = '';
    for (const g of pq.expandedGroups) {
      for (const t of g) {
        if (t.length < 2) continue;
        const pos = t.length <= 3
          ? low.search(new RegExp('(?:^|[^a-z0-9])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:$|[^a-z0-9])'))
          : low.indexOf(t);
        if (pos !== -1) { idx = pos; hitTerm = t; break; }
      }
      if (idx !== -1) break;
    }
    const start = idx === -1 ? 0 : Math.max(0, idx - 42);
    const end = Math.min(plain.length, start + 145);
    let snip = (start > 0 ? '…' : '') + plain.slice(start, end) + (end < plain.length ? '…' : '');
    let safe = esc(snip);
    if (hitTerm) {
      try {
        const re = new RegExp('(' + hitTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
        safe = safe.replace(re, '<mark class="bg-amber-100 text-slate-900 px-0.5 rounded font-semibold">$1</mark>');
      } catch (e) {}
    }
    return safe;
  }

  // Active UI State
  let _activeCat = 'all';
  let _lastQuery = '';
  let _focusIdx = -1;

  function query(raw) {
    const pq = parseQuery(raw);
    if (!pq.clean || pq.clean.length < 2) return { pq, items: [], stg: { sections: [], drugs: [], pathways: [] }, bg: [] };

    const docs = buildIndex();
    const scored = [];
    for (let i = 0; i < docs.length; i++) {
      const s = scoreDoc(docs[i], pq);
      if (s > 0) scored.push({ doc: docs[i], score: s });
    }
    scored.sort((a, b) => b.score - a.score);

    // Also query STG_MODULE & BLOOD_GAS_MODULE using cleaned/expanded terms
    const stg = { sections: [], drugs: [], pathways: [] };
    if (window.STG_MODULE && typeof window.STG_MODULE.searchUnified === 'function') {
      const seenSec = new Set(), seenDr = new Set(), seenPw = new Set();
      for (const sq of pq.stgQueries.slice(0, 6)) {
        const res = window.STG_MODULE.searchUnified(sq);
        (res.sections || []).forEach(x => { if (!seenSec.has(x.id)) { seenSec.add(x.id); stg.sections.push(x); } });
        (res.drugs || []).forEach(x => { if (!seenDr.has(x.id)) { seenDr.add(x.id); stg.drugs.push(x); } });
        (res.pathways || []).forEach(x => { if (!seenPw.has(x.id)) { seenPw.add(x.id); stg.pathways.push(x); } });
        if (stg.sections.length >= 4 && stg.drugs.length >= 4) break;
      }
      stg.sections = stg.sections.slice(0, 4);
      stg.drugs = stg.drugs.slice(0, 4);
      stg.pathways = stg.pathways.slice(0, 3);
    }

    const bg = [];
    if (window.BLOOD_GAS_MODULE && typeof window.BLOOD_GAS_MODULE.searchUnified === 'function') {
      const seenBg = new Set();
      for (const sq of pq.stgQueries.slice(0, 4)) {
        (window.BLOOD_GAS_MODULE.searchUnified(sq) || []).forEach(x => {
          const k = (x.type || '') + ':' + (x.id || x.title);
          if (!seenBg.has(k)) { seenBg.add(k); bg.push(x); }
        });
        if (bg.length >= 3) break;
      }
    }

    return { pq, items: scored, stg, bg };
  }


  // v30.0 INSTANT ANSWER ENGINE: Immediate Tool/Calculator Launch + Live Drug Dose Cards
  const INSTANT_TOOLS = [
    { id: 'dosing-calc', title: 'Paediatric & Neonatal Dosing Calculator', sub: 'Weight-based mg/kg, stock mL, renal & SA STG guardrails', keys: ['dosing calculator', 'dose calculator', 'drug calculator', 'dosing', 'formulary calculator', 'mg/kg'], action: "HUB.navigate('dosing-calculator'); SMART_SEARCH.close();" },
    { id: 'neo-hub', title: 'Neonatology Hub (SA STG Ch. 19 First)', sub: 'Conditions, On-Call, DR/Preterm, Procedures, Formulary & 7 Calculators', keys: ['neonatology', 'neonatal hub', 'nicu', 'newborn', 'neonate'], action: "HUB.navigate('neonatal-workbench'); SMART_SEARCH.close();" },
    { id: 'neo-jaundice', title: 'Neonatal Jaundice / Phototherapy & Exchange Calculator', sub: 'SA STG Ch. 19.2.1 (Horn et al.) SI µmol/L thresholds', keys: ['jaundice calculator', 'bilirubin calculator', 'phototherapy', 'exchange transfusion', 'tsb'], action: "HUB.navigate('neonatal-workbench'); NEONATAL_MODULE.openCalc('bilirubin'); SMART_SEARCH.close();" },
    { id: 'neo-gir', title: 'Neonatal Fluids, GIR, Dextrose Mixer & Feeds Calculator', sub: 'TFI mL/kg/d, GIR mg/kg/min, Dextrose mixing, Enteral feeds & UOP', keys: ['gir', 'gir calculator', 'dextrose mixer', 'neonatal fluids', 'enteral feeds', 'urine output'], action: "HUB.navigate('neonatal-workbench'); NEONATAL_MODULE.openCalc('fluids'); SMART_SEARCH.close();" },
    { id: 'neo-resus', title: 'Neonatal Airway, Resuscitation & Lines (ETT / UVC / UAC)', sub: 'SA STG Ch. 19.1 Adrenaline, Bolus, ETT size/depth & UVC/UAC', keys: ['neonatal resus', 'ett', 'uvc', 'uac', 'umbilical', 'resuscitation calculator'], action: "HUB.navigate('neonatal-workbench'); NEONATAL_MODULE.openCalc('resus'); SMART_SEARCH.close();" },
    { id: 'neo-thompson', title: 'Thompson HIE Score & Cooling Eligibility [SA STG 19.6.1]', sub: '9-item SA STG Thompson Score (0–22) + 72h cooling criteria', keys: ['thompson', 'thompson score', 'hie score', 'cooling', 'sarnat'], action: "HUB.navigate('neonatal-workbench'); NEONATAL_MODULE.openCalc('scores','thompson'); SMART_SEARCH.close();" },
    { id: 'neo-apgar-ballard', title: 'Apgar, New Ballard GA, NAS Finnegan & N-PASS Pain Scores', sub: 'Interactive neonatal bedside clinical scoring suite', keys: ['apgar', 'ballard', 'new ballard', 'finnegan', 'nas score', 'n-pass', 'neonatal pain'], action: "HUB.navigate('neonatal-workbench'); NEONATAL_MODULE.openCalc('scores','apgar'); SMART_SEARCH.close();" },
    { id: 'neo-resp', title: 'Neonatal OI, A–a Gradient, P/F, Silverman-Anderson & Downes', sub: 'SI kPa/mmHg oxygenation indices & respiratory distress scores', keys: ['oxygenation index', 'oi calculator', 'a-a gradient', 'silverman', 'downes', 'p/f ratio'], action: "HUB.navigate('neonatal-workbench'); NEONATAL_MODULE.openCalc('resp'); SMART_SEARCH.close();" },
    { id: 'neo-growth', title: 'Neonatal PMA, Corrected Age & Growth Velocity (g/kg/day)', sub: 'GA/PMA, % weight loss & daily weight gain calculator', keys: ['pma', 'corrected age', 'weight loss', 'weight gain', 'g/kg/day'], action: "HUB.navigate('neonatal-workbench'); NEONATAL_MODULE.openCalc('growth'); SMART_SEARCH.close();" },
    { id: 'neo-drugconv', title: 'Neonatal Drug Volume & Continuous Infusion Converter', sub: 'mg/kg → mL vial converter + mcg/kg/min ↔ mL/hr with 10-fold guards', keys: ['infusion calculator', 'infusion converter', 'mcg/kg/min', 'ml/hr', 'vial converter', 'stock converter'], action: "HUB.navigate('neonatal-workbench'); NEONATAL_MODULE.openCalc('drugconv'); SMART_SEARCH.close();" },
    { id: 'crash-card', title: 'Paediatric Crash Card & Resuscitation Tape (APLS 7e)', sub: 'Weight-based RSI, arrest drugs, defibrillation & blood products', keys: ['crash card', 'apls', 'resus tape', 'rsi', 'defib', 'cardiac arrest'], action: "HUB.navigate('crash-card'); SMART_SEARCH.close();" },
    { id: 'fluids-dka', title: 'IV Fluids, Holliday-Segar & RMMCH/SA DKA Calculator', sub: 'Maintenance, deficit, shock bolus & DKA insulin/potassium engine', keys: ['fluids calculator', 'dka calculator', 'holliday', 'maintenance fluids', 'dka'], action: "HUB.navigate('fluids-dka'); SMART_SEARCH.close();" },
    { id: 'blood-gas', title: 'SA Blood Gas Interpreter (kPa & mmHg)', sub: 'Acid-base, Winters, anion gap, delta ratio & neonatal gas', keys: ['blood gas', 'abg', 'vbg', 'anion gap', 'acidosis'], action: "HUB.navigate('blood-gas'); SMART_SEARCH.close();" },
    { id: 'ventilators', title: 'Paediatric & Neonatal Ventilator Workbench', sub: 'Initial settings, tidal volume, OI & troubleshooting', keys: ['ventilator', 'ventilation', 'cpap', 'peep', 'pip'], action: "HUB.navigate('ventilators'); SMART_SEARCH.close();" },
    { id: 'stg-eml', title: 'SA Paediatric STG & EML (Jul 2026) Browser', sub: 'Full South African Hospital Level Standard Treatment Guidelines', keys: ['stg', 'eml', 'sa stg', 'standard treatment'], action: "HUB.navigate('stg-eml'); SMART_SEARCH.close();" },
    { id: 'growth-bp', title: 'Growth Percentiles & Paediatric BP Calculator', sub: 'WHO Z-scores, mid-parental height & BP centiles', keys: ['growth chart', 'bp calculator', 'blood pressure', 'z score', 'centile'], action: "HUB.navigate('growth-bp'); SMART_SEARCH.close();" }
  ];

  function resolveInstantAnswers(raw) {
    const q = String(raw || '').trim().toLowerCase();
    if (q.length < 2) return { tools: [], neoDrugs: [], paedDrugs: [] };

    // 1. Match Instant Tools / Calculators
    const tools = INSTANT_TOOLS.filter(t =>
      t.keys.some(k => q.includes(k) || k.includes(q)) ||
      t.title.toLowerCase().includes(q)
    ).slice(0, 3);

    // 2. Match Neonatal Formulary Drugs [SA STG Ch. 19]
    const neoForm = (window.HUB_NEONATOLOGY_V30 && window.HUB_NEONATOLOGY_V30.formulary) || [];
    const neoDrugs = neoForm.filter(d => {
      const nm = d.name.toLowerCase();
      return nm.includes(q) || q.includes(nm.split(/[\s/(]/)[0]) && nm.split(/[\s/(]/)[0].length >= 4;
    }).slice(0, 2);

    // 3. Match General Paediatric Formulary Drugs
    const pDrugs = (window.HUB_DOSING_FORMULARY && window.HUB_DOSING_FORMULARY.drugs) || [];
    const paedDrugs = pDrugs.filter(d => {
      const nm = (d.name || '').toLowerCase();
      const aliases = (d.aliases || []).map(a => String(a).toLowerCase());
      return nm.includes(q) || aliases.some(a => a.includes(q)) || (q.length >= 4 && nm.split(/[\s/(]/)[0] === q);
    }).slice(0, 2);

    return { tools, neoDrugs, paedDrugs };
  }

  function renderInstantAnswersBlock(raw) {
    const { tools, neoDrugs, paedDrugs } = resolveInstantAnswers(raw);
    if (!tools.length && !neoDrugs.length && !paedDrugs.length) return '';
    const activeWt = (window.PATIENT_CTX && window.PATIENT_CTX.get && window.PATIENT_CTX.get().weightKg) ? Number(window.PATIENT_CTX.get().weightKg) : null;

    let out = '<div class="my-2 space-y-2">';
    if (tools.length) {
      out += `<div class="rounded-xl bg-teal-50 border-2 border-teal-300 p-2.5 space-y-1.5">
        <div class="text-[10px] font-black uppercase tracking-wide text-teal-900">⚡ Instant Tool / Calculator Jump</div>
        ${tools.map(t => `
          <button type="button" data-search-item="1" onclick="${t.action}" class="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white hover:bg-teal-700 hover:text-white border border-teal-200 transition group">
            <div><div class="text-xs font-extrabold">${esc(t.title)}</div><div class="text-[10px] opacity-75">${esc(t.sub)}</div></div>
            <span class="text-xs font-black shrink-0">Open →</span>
          </button>`).join('')}
      </div>`;
    }
    if (neoDrugs.length || paedDrugs.length) {
      out += `<div class="rounded-xl bg-emerald-50 border-2 border-emerald-300 p-2.5 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] font-black uppercase tracking-wide text-emerald-900">💊 Instant SA STG Drug Dosing</span>
          ${activeWt ? `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-700 text-white">Active Pt: ${activeWt} kg</span>` : ''}
        </div>
        ${neoDrugs.map(d => `
          <div class="bg-white rounded-lg p-2.5 border border-emerald-200 text-xs space-y-1">
            <div class="flex items-center justify-between gap-2">
              <div class="font-black text-slate-900">${esc(d.name)} <span class="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded">Neonatal [SA STG]</span></div>
              <button type="button" onclick="HUB.navigate('neonatal-workbench'); NEONATAL_MODULE.openDrug('${escJsAttr(d.name)}'); SMART_SEARCH.close();" class="px-2 py-0.5 rounded bg-teal-700 text-white text-[10px] font-bold hover:bg-teal-800">Full Card →</button>
            </div>
            <div class="text-[11px] font-bold text-teal-900">${esc(d.stratifiedDosing)}</div>
            <div class="text-[10px] text-slate-600">${esc(d.route)} • ${esc(d.level)}</div>
          </div>`).join('')}
        ${paedDrugs.map(d => {
          const doseText = d.doseSummary || d.standardDose || (d.indications && d.indications[0] && (d.indications[0].doseText || d.indications[0].regimen)) || 'Open Dosing Calculator for weight-based calculation';
          return `
          <div class="bg-white rounded-lg p-2.5 border border-emerald-200 text-xs space-y-1">
            <div class="flex items-center justify-between gap-2">
              <div class="font-black text-slate-900">${esc(d.name)} <span class="text-[10px] font-extrabold text-sky-800 bg-sky-100 px-1.5 py-0.5 rounded">Paeds Formulary</span></div>
              <button type="button" onclick="SMART_SEARCH.openDrug('${escJsAttr(d.id || d.name)}')" class="px-2 py-0.5 rounded bg-indigo-700 text-white text-[10px] font-bold hover:bg-indigo-800">Calculate Dose →</button>
            </div>
            <div class="text-[11px] font-bold text-slate-800">${esc(String(doseText).slice(0, 220))}</div>
          </div>`;
        }).join('')}
      </div>`;
    }
    out += '</div>';
    return out;
  }

  function renderResults(raw, box) {
    _lastQuery = raw;
    _focusIdx = -1;
    const { pq, items, stg, bg } = query(raw);

    // Group counts for filter pills
    const counts = { all: 0, ddx: 0, drugs: 0, guidelines: 0, notes: 0, mcqs: 0, tools: 0 };
    items.forEach(({ doc }) => {
      if (counts[doc.cat] !== undefined) counts[doc.cat]++;
    });
    counts.guidelines += stg.sections.length + stg.pathways.length + bg.length;
    counts.drugs += stg.drugs.length;
    counts.all = counts.ddx + counts.drugs + counts.guidelines + counts.notes + counts.mcqs + counts.tools;

    const instantHtml0 = renderInstantAnswersBlock(raw);
    if (counts.all === 0 && !instantHtml0) {
      const canGen = !!(window.STUDY_GUIDE_ENGINE && raw.trim().length >= 3);
      box.innerHTML = `
        <div class="text-xs text-slate-600 py-4 px-3 text-center space-y-2.5">
          <div class="font-bold text-slate-800">No existing entry for "${esc(raw)}" yet</div>
          ${canGen ? `
            <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-left space-y-2">
              <div class="text-[11px] font-extrabold text-indigo-900">On-Demand Study Guide Generator (8-Section Template • SA STG 2026)</div>
              <p class="text-[11px] text-slate-700">Automatically build &amp; save a complete Study Guide entry for <strong>${esc(raw)}</strong> pulling foundational pathophysiology + current South African clinical standards.</p>
              <div class="flex flex-wrap gap-2">
                <button type="button" data-search-item="1" onclick="STUDY_GUIDE_ENGINE.generateAndOpen('${esc(raw)}', {mode:'standard'})" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Generate Standard Guide</button>
                <button type="button" onclick="STUDY_GUIDE_ENGINE.generateAndOpen('${esc(raw)}', {mode:'deep'})" class="px-3 py-1.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold">Generate Deep Dive (Full Depth)</button>
                <button type="button" onclick="HUB.navigate('neonatal-workbench'); if(window.NEONATAL_MODULE) NEONATAL_MODULE.generateAndOpen('${escJsAttr(raw)}'); SMART_SEARCH.close();" class="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold">Generate Neonatal [SA STG] Entry</button>
              </div>
            </div>
          ` : `<div class="text-[11px] text-slate-500">Try a lab marker (e.g. <b>raised ALP</b>, <b>low Na</b>, <b>high K</b>), a disease (<b>biliary atresia</b>, <b>Kawasaki</b>, <b>DKA</b>), or a drug name.</div>`}
        </div>`;
      box.classList.remove('hidden');
      return;
    }

    const pills = [
      { id: 'all', label: `All (${counts.all})` },
      { id: 'ddx', label: `Quick DDx (${counts.ddx})` },
      { id: 'drugs', label: `Drugs (${counts.drugs})` },
      { id: 'guidelines', label: `Guidelines (${counts.guidelines})` },
      { id: 'notes', label: `Notes & Books (${counts.notes})` },
      { id: 'mcqs', label: `MCQs (${counts.mcqs})` },
      { id: 'tools', label: `Tools (${counts.tools})` }
    ].filter(p => p.id === 'all' || counts[p.id] > 0);

    if (_activeCat !== 'all' && counts[_activeCat] === 0) _activeCat = 'all';

    let html = `
      <div class="sticky top-0 bg-white/95 backdrop-blur pb-2 border-b border-slate-100 z-10 space-y-1.5">
        <div class="flex flex-wrap items-center justify-between gap-1.5">
          <div class="flex flex-wrap gap-1">
            ${pills.map(p => `<button type="button" onclick="SMART_SEARCH.setCat('${p.id}')" class="px-2 py-0.5 rounded-full text-[10px] font-bold transition ${_activeCat === p.id ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">${esc(p.label)}</button>`).join('')}
          </div>
          <span class="text-[10px] text-slate-400 hidden sm:inline">↑↓ navigate • Enter open • Esc close</span>
        </div>
        ${pq.coreTokens.length && pq.corePhrase !== pq.clean ? `<div class="text-[10px] text-teal-700 font-medium">Understood: <b>${esc((pq.direction ? pq.direction + ' ' : '') + pq.corePhrase)}</b></div>` : ''}
      </div>`;

    if (window.COCKPIT_UX && typeof window.COCKPIT_UX.trackSearch === 'function') {
      window.COCKPIT_UX.trackSearch(raw);
    }

    const showCat = (c) => _activeCat === 'all' || _activeCat === c;

    // v31.0 Unified Topic View Launcher (consolidates STG + Lab DDx + Notes + Dosing + MCQs in 1 screen)
    if (counts.all > 0 && window.UNIFIED_TOPIC_VIEW) {
      const stgTotal = stg.sections.length + stg.pathways.length + bg.length;
      html += `
        <div class="rounded-xl bg-slate-900 text-white px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 shadow-sm">
          <div class="min-w-0">
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-teal-300">Unified Clinical Topic View</div>
            <div class="text-xs font-bold text-white truncate">"${esc(raw.trim())}" <span class="font-normal text-slate-300">• STG (${stgTotal + counts.guidelines}) • DDx (${counts.ddx}) • Notes (${counts.notes}) • Drugs (${counts.drugs}) • MCQs (${counts.mcqs})</span></div>
          </div>
          <button type="button" data-search-item="1" onclick="UNIFIED_TOPIC_VIEW.open('${escJsAttr(raw.trim())}')" class="shrink-0 px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-extrabold transition">Open Unified View →</button>
        </div>`;
    }

    html += renderInstantAnswersBlock(raw);

    // Top Integrated Study Guide v29.0 Card OR On-Demand Generator Banner (Rules 2 & 5)
    if (window.STUDY_GUIDE_ENGINE && (_activeCat === 'all' || _activeCat === 'notes')) {
      const matchedSg = window.STUDY_GUIDE_ENGINE.findBestEntry(raw);
      const wantDeep = window.STUDY_GUIDE_ENGINE.queryRequestsDeepDive(raw);
      if (matchedSg && window.STUDY_GUIDE_ENGINE.isCompleteEntry(matchedSg)) {
        html += `
          <div class="rounded-xl border-2 border-indigo-200 bg-indigo-50/70 p-3 space-y-2">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span class="inline-block px-1.5 py-0.5 rounded bg-indigo-700 text-white text-[9px] font-extrabold uppercase tracking-wider">8-Section Study Guide • ${esc(matchedSg.specialty_id)}</span>
                ${matchedSg.conflicts && matchedSg.conflicts.length ? `<span class="inline-block ml-1 px-1.5 py-0.5 rounded bg-amber-200 text-amber-900 text-[9px] font-extrabold uppercase">✓ SA STG Approved</span>` : ''}
                <h4 class="text-xs sm:text-sm font-extrabold text-slate-900 mt-1">${esc(matchedSg.title)}</h4>
              </div>
              <div class="flex flex-wrap gap-1.5 shrink-0">
                <button type="button" data-search-item="1" onclick="STUDY_GUIDE_ENGINE.openEntryModal('${esc(matchedSg.id)}', {mode:'standard'})" class="px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-bold shadow-sm">Standard</button>
                <button type="button" onclick="STUDY_GUIDE_ENGINE.openEntryModal('${esc(matchedSg.id)}', {mode:'deep'})" class="px-2.5 py-1 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-[11px] font-bold shadow-sm">${wantDeep ? '⚡ Deep Dive (Auto)' : 'Deep Dive →'}</button>
              </div>
            </div>
            <p class="text-[11px] text-slate-700 line-clamp-2 leading-snug">${esc((matchedSg.standard && matchedSg.standard.overview) || '')}</p>
          </div>`;
      }
    }

    // Top Instant Lab / DDx Answer Card (preview right inside dropdown!)
    const topInstant = items.find(x => x.doc.cat === 'ddx' && x.doc.cardRef && x.score >= 45);
    if (topInstant && showCat('ddx')) {
      const c = topInstant.doc.cardRef;
      const topGroups = (c.causes || []).slice(0, 2);
      html += `
        <div class="rounded-xl border-2 border-teal-200 bg-teal-50/60 p-3 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="inline-block px-1.5 py-0.5 rounded bg-teal-700 text-white text-[9px] font-extrabold uppercase tracking-wider">Instant Bedside Answer • ${esc(c.category)}</span>
              <h4 class="text-xs sm:text-sm font-extrabold text-slate-900 mt-1">${esc(c.title)}</h4>
            </div>
            <button type="button" data-search-item="1" onclick="SMART_SEARCH.openLabModal('${esc(c.id)}')" class="shrink-0 px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-bold shadow-sm">Full Card →</button>
          </div>
          <p class="text-[11px] text-slate-700 leading-snug">${esc(c.summary).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            ${topGroups.map(g => `
              <div class="bg-white/90 rounded-lg p-2 border border-teal-100">
                <div class="text-[10px] font-extrabold text-teal-900 mb-0.5">${esc(g.group)}</div>
                <ul class="list-disc pl-3.5 text-[10px] text-slate-700 space-y-0.5">
                  ${(g.items || []).slice(0, 3).map(it => `<li>${esc(it).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')}</li>`).join('')}
                </ul>
              </div>`).join('')}
          </div>
          <div class="text-[10px] text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-2 py-1"><b>Red Flags:</b> ${esc(c.redFlags).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')}</div>
        </div>`;
    }

    const badgeColor = (cat) => {
      if (cat === 'ddx') return 'bg-amber-100 text-amber-900';
      if (cat === 'guidelines') return 'bg-teal-100 text-teal-900';
      if (cat === 'notes') return 'bg-indigo-100 text-indigo-900';
      if (cat === 'drugs') return 'bg-emerald-100 text-emerald-900';
      if (cat === 'tools') return 'bg-sky-100 text-sky-900';
      return 'bg-slate-100 text-slate-700';
    };

    const renderGroup = (catKey, heading, colorClass, limit, skipId, collapsible) => {
      if (!showCat(catKey)) return '';
      const list = items.filter(x => x.doc.cat === catKey && x.doc.id !== skipId).slice(0, _activeCat === catKey ? 18 : limit);
      if (!list.length) return '';
      const rows = list.map(({ doc }) => {
        const snip = makeSnippet(doc.rawText || doc.body, pq);
        return `
          <button type="button" data-search-item="1" onclick="${doc.action}" class="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-100 focus:bg-teal-50 focus:outline-none transition block border border-transparent hover:border-slate-200">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-slate-900 truncate">${esc(doc.title)}</span>
              <span class="shrink-0 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${badgeColor(doc.cat)}">${esc(doc.badge)}</span>
            </div>
            ${doc.sub ? `<div class="text-[10px] font-semibold text-teal-800 mt-0.5 truncate">Opens → ${esc(doc.sub)}</div>` : ''}
            ${snip ? `<div class="text-[11px] text-slate-600 line-clamp-2 mt-0.5 leading-snug">${snip}</div>` : ''}
          </button>`;
      }).join('');
      if (collapsible && _activeCat === 'all') {
        return `
          <details class="rounded-xl border border-slate-200 bg-slate-50/70 px-2.5 py-1.5">
            <summary class="cursor-pointer text-[10px] font-extrabold uppercase ${colorClass} select-none py-0.5">${heading} — Tap to expand</summary>
            <div class="space-y-0.5 mt-1.5">${rows}</div>
          </details>`;
      }
      return `
        <div>
          <div class="text-[10px] font-extrabold uppercase ${colorClass} mb-1">${heading}</div>
          <div class="space-y-0.5">${rows}</div>
        </div>`;
    };

    // SHELF 1: SA Paediatric STG & EML + Blood Gas Lab (ALWAYS #1 for conditions)
    if (showCat('guidelines') && (stg.sections.length || stg.pathways.length || bg.length)) {
      html += `<div class="rounded-xl border border-teal-200 bg-teal-50/40 p-2">
        <div class="text-[10px] font-extrabold uppercase text-teal-900 mb-1">1. SA Paediatric STG &amp; EML (Jul 2026) + Blood Gas Lab</div>
        <div class="space-y-1">`;
      stg.sections.forEach(s => {
        const sSnip = s.summary ? `<div class="text-[11px] text-slate-600 line-clamp-2 mt-0.5">${esc(String(s.summary).slice(0, 160))}</div>` : '';
        html += `<button type="button" data-search-item="1" onclick="STG_MODULE.openDrawer('section','${escJsAttr(s.id)}');SMART_SEARCH.close();" class="w-full text-left px-2.5 py-1.5 rounded-lg bg-white hover:bg-teal-50 border border-teal-100 block">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-slate-900 truncate">Sec ${esc(s.sectionNum)}: ${esc(s.title)}</span>
            <span class="shrink-0 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-teal-700 text-white">SA STG p.${esc(s.stgPageStart || '')}</span>
          </div>
          ${sSnip}
        </button>`;
      });
      stg.pathways.forEach(pw => {
        html += `<button type="button" data-search-item="1" onclick="STG_MODULE.openDrawer('pathway','${escJsAttr(pw.id)}');SMART_SEARCH.close();" class="w-full text-left px-2.5 py-1.5 rounded-lg bg-white hover:bg-rose-50 border border-rose-100 block">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-slate-900 truncate">${esc(pw.title)}</span>
            <span class="shrink-0 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-rose-700 text-white">STG Pathway ${esc(pw.stgSection)}</span>
          </div>
        </button>`;
      });
      bg.forEach(b => {
        html += `<button type="button" data-search-item="1" onclick="BLOOD_GAS_MODULE.openFromSearch('${escJsAttr(b.type)}','${escJsAttr(b.id || '')}');SMART_SEARCH.close();" class="w-full text-left px-2.5 py-1.5 rounded-lg bg-white hover:bg-cyan-50 border border-cyan-100 block">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-900 truncate">${esc(b.title)}</span>
            <span class="shrink-0 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-cyan-700 text-white">Blood Gas</span>
          </div>
          <div class="text-[10px] text-slate-600">${esc(b.sub || '')}</div>
        </button>`;
      });
      html += `</div></div>`;
    }

    // SHELF 2: Study Notes, Nelson 8e, Neonatology & Registrar Manual (ALWAYS ABOVE MCQs!)
    html += renderGroup('notes', '2. Study Notes, Nelson 8e, Neonatology & Ward Pearls', 'text-indigo-800', 7);

    // SHELF 3: Quick Clinical Differentials & Lab Guides
    html += renderGroup('ddx', '3. Lab Differentials & Bedside Approaches', 'text-amber-800', 5, topInstant ? topInstant.doc.id : null);

    // SHELF 4: APLS, Protocols & Emergency Guides
    html += renderGroup('guidelines', '4. APLS, Protocols & Emergency Guides', 'text-rose-800', 5);

    // SHELF 5: Clinical Workbenches & Calculators
    html += renderGroup('tools', '5. Clinical Workbenches & Calculators', 'text-sky-800', 4);

    // SHELF 6: Dosing Formulary & SA STG Drugs
    html += renderGroup('drugs', '6. Dosing Formulary (Click to Dose)', 'text-emerald-800', 5);
    if (showCat('drugs') && stg.drugs.length) {
      html += `<div><div class="text-[10px] font-extrabold uppercase text-emerald-700 mb-1">SA STG &amp; EML Drug Directory</div><div class="space-y-0.5">${stg.drugs.map(dr => `<button type="button" data-search-item="1" onclick="STG_MODULE.openDrawer('drug','${escJsAttr(dr.id)}');SMART_SEARCH.close();" class="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-emerald-50 text-xs font-semibold"><b>${esc(dr.genericName)}</b> — <span class="text-slate-600">${esc(dr.drugClass)}</span></button>`).join('')}</div></div>`;
    }

    // SHELF 7: Practice MCQs (ALWAYS BELOW STUDY NOTES — collapsible in All view so they never drown out notes)
    html += renderGroup('mcqs', `7. Practice MCQs (${counts.mcqs} matches)`, 'text-slate-600', 6, null, true);

    box.innerHTML = html;
    box.classList.remove('hidden');
  }

  function findExactDestinations(topicTitle, preferredSpec, excludeDocId) {
    const q = String(topicTitle || '').trim();
    if (!q) return [];
    const results = [];
    const seen = new Set();
    const pushDest = (key, badge, title, sub, excerpt, action, score) => {
      if (!action || seen.has(key)) return;
      seen.add(key);
      results.push({ key, badge, title, sub, excerpt: String(excerpt || '').slice(0, 260), action, score });
    };

    const pq = parseQuery(q);
    const ql = q.toLowerCase();

    // 1. Neonatology Hub v30 exact matches (Conditions, On-Call, Perinatal, Procedures, Formulary)
    const neoDB = window.HUB_NEONATOLOGY_V30;
    if (neoDB) {
      (neoDB.conditions || []).forEach(c => {
        const tl = (c.title || '').toLowerCase();
        const kw = (c.keywords || []).join(' ').toLowerCase();
        if (tl.includes(ql) || ql.includes(tl.split('(')[0].trim()) || (pq.corePhrase.length >= 3 && (tl.includes(pq.corePhrase) || kw.includes(pq.corePhrase)))) {
          pushDest('neo-c-' + c.id, 'Neonatology [SA STG]', c.title, `${c.stgRef || 'Ch. 19'} • Deep Dive`,
            (c.overview && (c.overview.deep || c.overview.standard)) || '',
            `HUB.navigate('neonatal-workbench');if(window.NEONATAL_MODULE){NEONATAL_MODULE.set('depth','deep');NEONATAL_MODULE.openCondition('${esc(c.id)}');}`, 140);
        }
      });
      (neoDB.onCallProblems || []).forEach(o => {
        const tl = (o.title || '').toLowerCase();
        if (tl.includes(ql) || (pq.corePhrase.length >= 3 && tl.includes(pq.corePhrase))) {
          pushDest('neo-oc-' + o.id, 'Neonatal On-Call', o.title, `${o.urgency} • SA STG Ch. 19`,
            (o.immediateActions || []).slice(0, 2).join(' • '),
            `HUB.navigate('neonatal-workbench');if(window.NEONATAL_MODULE)NEONATAL_MODULE.openOnCall('${esc(o.id)}');`, 135);
        }
      });
    }

    // 2. SA STG & EML Sections, Pathways, Drugs
    if (window.STG_MODULE && typeof window.STG_MODULE.searchUnified === 'function') {
      const stgQueries = [q, pq.corePhrase, ...pq.coreTokens.filter(t => t.length >= 4)].filter(Boolean);
      for (const sq of stgQueries.slice(0, 3)) {
        const res = window.STG_MODULE.searchUnified(sq);
        if (!res) continue;
        (res.sections || []).slice(0, 3).forEach((s, idx) => {
          pushDest('stg-s-' + s.id, 'SA STG Section', `Sec ${s.sectionNum}: ${s.title}`, `SA Paediatric STG (p.${s.stgPageStart || '?'})`,
            s.summary || s.keyPoints || '',
            `STG_MODULE.openDrawer('section','${esc(s.id)}');`, 130 - idx * 8);
        });
        (res.pathways || []).slice(0, 2).forEach((pw, idx) => {
          pushDest('stg-p-' + pw.id, 'SA STG Pathway', `Sec ${pw.stgSection}: ${pw.title}`, 'Stepwise STG Management Pathway',
            pw.summary || '',
            `STG_MODULE.openDrawer('pathway','${esc(pw.id)}');`, 128 - idx * 8);
        });
        (res.drugs || []).slice(0, 2).forEach((dr, idx) => {
          pushDest('stg-d-' + dr.id, 'SA EML Drug', dr.genericName, dr.drugClass || 'SA EML Formulary',
            dr.indications || dr.dosing || '',
            `STG_MODULE.openDrawer('drug','${esc(dr.id)}');`, 122 - idx * 8);
        });
      }
    }

    // 3. Blood Gas Lab
    if (window.BLOOD_GAS_MODULE && typeof window.BLOOD_GAS_MODULE.searchUnified === 'function') {
      (window.BLOOD_GAS_MODULE.searchUnified(pq.corePhrase || q) || []).slice(0, 2).forEach((b, idx) => {
        pushDest('bg-' + b.type + '-' + b.id, 'Blood Gas Lab', b.title, b.sub || 'Interactive Blood Gas Case',
          b.sub || '',
          `BLOOD_GAS_MODULE.openFromSearch('${esc(b.type)}','${esc(b.id || '')}');`, 120 - idx * 6);
      });
    }

    // 4. Ranked exact hub index items (excluding generic STUDY_GUIDE_ENGINE modals & lab cards)
    const idx = buildIndex();
    const scored = [];
    for (const doc of idx) {
      if (doc.id === excludeDocId) continue;
      if (doc.cardRef) continue;
      if (!doc.action || doc.action.includes('STUDY_GUIDE_ENGINE')) continue;
      const sc = scoreDoc(doc, pq);
      if (sc >= 35) scored.push({ doc, sc });
    }
    scored.sort((a, b) => b.sc - a.sc);
    scored.slice(0, 6).forEach(({ doc, sc }) => {
      pushDest('idx-' + doc.id, doc.badge || 'Hub Section', doc.title, doc.sub || '',
        makeSnippet(doc.rawText || doc.body, pq).replace(/<[^>]+>/g, ''),
        doc.action, Math.min(118, sc));
    });

    // 5. Fallback to specialty revision note scrolled to topic ONLY if no exact section matched
    if (!results.length && preferredSpec) {
      pushDest('spec-' + preferredSpec, 'Specialty Note', `${preferredSpec} — ${q}`, 'Focused Specialty Revision',
        '', `HUB.openTopicRevisionNote('${esc(preferredSpec)}','${escJsAttr(q)}');`, 50);
    }

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, 6);
  }

  function renderInDepthPanelHtml(topicTitle, preferredSpec, excludeDocId) {
    const dests = findExactDestinations(topicTitle, preferredSpec, excludeDocId);
    if (!dests.length) {
      return `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">No separate hub section matched directly. Use the search bar to explore related SA STG sections, Nelson chapters, or ERN notes.</div>`;
    }
    return `
      <div class="rounded-xl border-2 border-indigo-200 bg-indigo-50/70 p-3.5 space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-900">⚡ Direct Exact Places on the Hub (${dests.length} matched)</div>
          <span class="text-[10px] font-semibold text-indigo-700">Tap any item to jump straight there</span>
        </div>
        <div class="space-y-1.5">
          ${dests.map(d => `
            <button type="button" onclick="document.getElementById('smartSearchLabModal')?.remove();document.getElementById('smartSearchUniversalModal')?.remove();SMART_SEARCH.close();${d.action}" class="w-full text-left bg-white hover:bg-teal-50 border border-indigo-100 hover:border-teal-300 rounded-xl p-2.5 transition flex items-start justify-between gap-2 shadow-xs">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="px-1.5 py-0.5 rounded bg-teal-700 text-white text-[9px] font-extrabold uppercase">${esc(d.badge)}</span>
                  <span class="text-xs font-extrabold text-slate-900">${esc(d.title)}</span>
                </div>
                ${d.sub ? `<div class="text-[10px] text-slate-500 mt-0.5">${esc(d.sub)}</div>` : ''}
                ${d.excerpt ? `<div class="text-[11px] text-slate-700 mt-1 line-clamp-2 leading-snug">${esc(d.excerpt)}</div>` : ''}
              </div>
              <span class="shrink-0 text-[11px] font-extrabold text-teal-700 mt-0.5">Go →</span>
            </button>`).join('')}
        </div>
      </div>`;
  }

  function toggleCardInDepth(panelId, topicTitle, preferredSpec, excludeDocId) {
    const el = document.getElementById(panelId);
    if (!el) {
      openExactPlace(topicTitle, preferredSpec, excludeDocId);
      return;
    }
    if (!el.classList.contains('hidden')) {
      el.classList.add('hidden');
      return;
    }
    el.innerHTML = renderInDepthPanelHtml(topicTitle, preferredSpec, excludeDocId);
    el.classList.remove('hidden');
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  const ALLOWED_ACTION_TARGETS = {
    HUB: () => window.HUB,
    STG_MODULE: () => window.STG_MODULE,
    NEONATAL_MODULE: () => window.NEONATAL_MODULE,
    BLOOD_GAS_MODULE: () => window.BLOOD_GAS_MODULE,
    CHBAH_MODULE: () => window.CHBAH_MODULE,
    APLS_MODULE: () => window.APLS_MODULE,
    STUDY_GUIDE_ENGINE: () => window.STUDY_GUIDE_ENGINE,
    SMART_SEARCH: () => window.SMART_SEARCH,
    HUB_TALLEY_EXAM: () => window.HUB_TALLEY_EXAM,
    UNIFIED_TOPIC_VIEW: () => window.UNIFIED_TOPIC_VIEW,
    FLUIDS_DKA_MODULE: () => window.FLUIDS_DKA_MODULE,
    CRASH_CARD_MODULE: () => window.CRASH_CARD_MODULE,
    PAED_PROTOCOLS_MODULE: () => window.PAED_PROTOCOLS_MODULE,
    PALF_MODULE: () => window.PALF_MODULE,
    TB_HIV_CORNER_MODULE: () => window.TB_HIV_CORNER_MODULE,
    TOX_BLOOD_MODULE: () => window.TOX_BLOOD_MODULE,
    SPECIALTY_EMERGENCIES_MODULE: () => window.SPECIALTY_EMERGENCIES_MODULE,
    BEDSIDE_SCORES_MODULE: () => window.BEDSIDE_SCORES_MODULE,
    WITS_MMED_MODULE: () => window.WITS_MMED_MODULE,
    VENTILATOR_MODULE: () => window.VENTILATOR_MODULE
  };

  function parseCallArgs(rawArgs) {
    const args = [];
    let i = 0;
    const s = String(rawArgs || '').trim();
    while (i < s.length) {
      while (i < s.length && (s[i] === ' ' || s[i] === ',')) i++;
      if (i >= s.length) break;
      const ch = s[i];
      if (ch === "'" || ch === '"') {
        const q = ch;
        i++;
        let val = '';
        while (i < s.length && s[i] !== q) {
          if (s[i] === '\\' && i + 1 < s.length) {
            i++;
            val += s[i];
          } else {
            val += s[i];
          }
          i++;
        }
        i++;
        args.push(val);
      } else {
        let end = i;
        while (end < s.length && s[end] !== ',') end++;
        const tok = s.slice(i, end).trim();
        if (tok === 'true') args.push(true);
        else if (tok === 'false') args.push(false);
        else if (tok === 'null') args.push(null);
        else if (tok !== '' && !Number.isNaN(Number(tok))) args.push(Number(tok));
        else args.push(tok);
        i = end + 1;
      }
    }
    return args;
  }

  function executeSafeAction(actionStr) {
    if (!actionStr || typeof actionStr !== 'string') return false;
    // Dispatch allowlisted MODULE.method(args) calls via static lookup
    const callRe = /\b([A-Z][A-Z0-9_]*)\.([a-zA-Z_][a-zA-Z0-9_]*)\(([^)]*)\)/g;
    let m;
    let invoked = false;
    while ((m = callRe.exec(actionStr)) !== null) {
      const targetGetter = ALLOWED_ACTION_TARGETS[m[1]];
      if (!targetGetter) continue;
      const target = targetGetter();
      if (!target || typeof target[m[2]] !== 'function') continue;
      const args = parseCallArgs(m[3]);
      target[m[2]](...args);
      invoked = true;
    }
    return invoked;
  }

  function openExactPlace(topicTitle, preferredSpec, excludeDocId) {
    document.getElementById('smartSearchLabModal')?.remove();
    document.getElementById('smartSearchUniversalModal')?.remove();
    close();
    const dests = findExactDestinations(topicTitle, preferredSpec, excludeDocId);
    if (dests.length && dests[0].action) {
      try {
        if (executeSafeAction(dests[0].action)) return;
      } catch (e) {}
    }
    if (preferredSpec && window.HUB && typeof window.HUB.openTopicRevisionNote === 'function') {
      window.HUB.openTopicRevisionNote(preferredSpec, topicTitle);
    }
  }

  function openLabModal(cardId) {
    const card = (window.HUB_LAB_DDX || []).find(c => c.id === cardId);
    if (!card) return;
    close();
    let modal = document.getElementById('smartSearchLabModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'smartSearchLabModal';
      modal.className = 'fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5';
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
      document.body.appendChild(modal);
    }
    const fmt = (t) => esc(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    const safeTitle = escJsAttr(card.title);
    const safeSpec = escJsAttr(card.relatedSpec || '');
    const topDest = findExactDestinations(card.title, card.relatedSpec || '', 'lab-' + card.id)[0] || null;
    modal.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto border border-slate-200">
        <div class="sticky top-0 bg-teal-800 text-white px-5 py-3.5 rounded-t-2xl flex items-start justify-between gap-3">
          <div>
            <div class="text-[10px] font-bold uppercase tracking-wider text-teal-200">${esc(card.category)} • SA Paediatric Quick Reference</div>
            <h3 class="text-base sm:text-lg font-extrabold leading-snug mt-0.5">${esc(card.title)}</h3>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" onclick="SMART_SEARCH.toggleCardInDepth('labCardInDepthPanel','${safeTitle}','${safeSpec}','lab-${esc(card.id)}')" class="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-black shadow-sm">⚡ More In-Depth</button>
            <button type="button" onclick="document.getElementById('smartSearchLabModal')?.remove()" class="px-2.5 py-1 rounded-lg bg-teal-900/80 hover:bg-teal-950 text-xs font-bold">✕</button>
          </div>
        </div>
        <div class="p-5 space-y-4 text-xs sm:text-sm text-slate-700">
          <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-slate-800 leading-relaxed">${fmt(card.summary)}</div>
          <div class="space-y-3">
            ${(card.causes || []).map(g => `
              <div class="rounded-xl border border-slate-200 p-3.5 bg-slate-50/70">
                <div class="text-xs font-extrabold text-teal-900 uppercase tracking-wide mb-1.5">${esc(g.group)}</div>
                <ul class="list-disc pl-4 space-y-1 text-xs leading-relaxed">
                  ${(g.items || []).map(it => `<li>${fmt(it)}</li>`).join('')}
                </ul>
              </div>`).join('')}
          </div>
          <div class="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5">
            <div class="text-[11px] font-extrabold uppercase text-sky-900 mb-1">Key Discriminating Tests</div>
            <p class="text-xs leading-relaxed text-slate-800">${fmt(card.keyTests)}</p>
          </div>
          <div class="rounded-xl border border-rose-200 bg-rose-50 p-3.5">
            <div class="text-[11px] font-extrabold uppercase text-rose-900 mb-1">Cannot-Miss Red Flags &amp; Immediate Action</div>
            <p class="text-xs leading-relaxed text-rose-950">${fmt(card.redFlags)}</p>
          </div>
          <div id="labCardInDepthPanel" class="hidden"></div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <span class="text-[10px] text-slate-500">Ref: ${esc(card.ref || 'SA NDoH Paediatric STGs (Jul 2026)')}</span>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="SMART_SEARCH.toggleCardInDepth('labCardInDepthPanel','${safeTitle}','${safeSpec}','lab-${esc(card.id)}')" class="px-3 py-1.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold shadow-sm">⚡ More In-Depth</button>
              ${topDest ? `<button type="button" onclick="document.getElementById('smartSearchLabModal')?.remove();SMART_SEARCH.close();${topDest.action}" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Go to ${esc(topDest.badge)} →</button>` : ''}
              ${(() => {
                if (!card.relatedView || card.relatedView === 'library') return '';
                let extraTab = '';
                const cid = String(card.id || '').toLowerCase();
                if (card.relatedView === 'fluids-dka' && /natr|kalae|electrol|sodium|potass/.test(cid)) extraTab = "if(window.FLUIDS_DKA_MODULE)FLUIDS_DKA_MODULE.setTab('electrolytes');";
                else if (card.relatedView === 'palf-guide' && /ast|alt|ammon|album|jaund/.test(cid)) extraTab = "if(window.PALF_MODULE)PALF_MODULE.setTab('management');";
                return `<button type="button" onclick="document.getElementById('smartSearchLabModal')?.remove();HUB.jumpFromGlobalSearch('${esc(card.relatedView)}','${safeSpec}');${extraTab}" class="px-3 py-1.5 rounded-lg border border-teal-300 text-teal-800 hover:bg-teal-50 text-xs font-bold">Open Workbench →</button>`;
              })()}
            </div>
          </div>
        </div>
      </div>`;
  }

  function openMoreInDepth(topicTitle, docId) {
    openExactPlace(topicTitle, '', docId || '');
  }

  function openUniversalCard(docId) {
    const idx = buildIndex();
    const doc = idx.find(d => d.id === docId);
    if (!doc) return;
    close();
    let modal = document.getElementById('smartSearchUniversalModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'smartSearchUniversalModal';
      modal.className = 'fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5';
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
      document.body.appendChild(modal);
    }
    const rawBody = String(doc.rawText || doc.body || '').trim();
    const paragraphs = rawBody.split(/\n+/).filter(Boolean).slice(0, 14);
    const safeTitle = escJsAttr(doc.title || 'Clinical Reference');
    const safeId = escJsAttr(doc.id || '');
    modal.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[88vh] flex flex-col border border-slate-200 overflow-hidden">
        <div class="sticky top-0 bg-gradient-to-r from-teal-900 to-slate-900 text-white px-5 py-3.5 flex items-start justify-between gap-3">
          <div class="min-w-0">
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-teal-200">${esc(doc.badge || 'Clinical Card')} • ${esc(doc.sub || 'SA Paediatric Study Hub')}</div>
            <h3 class="text-base sm:text-lg font-black leading-snug mt-0.5">${esc(doc.title)}</h3>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" onclick="SMART_SEARCH.toggleCardInDepth('universalCardInDepthPanel','${safeTitle}','','${safeId}')" class="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-black shadow-sm">⚡ More In-Depth</button>
            <button type="button" onclick="document.getElementById('smartSearchUniversalModal')?.remove()" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold">✕</button>
          </div>
        </div>
        <div class="p-5 overflow-y-auto space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
          ${paragraphs.length ? paragraphs.map(p => `<p class="bg-slate-50/80 rounded-xl p-3 border border-slate-200/80">${esc(p)}</p>`).join('') : '<p class="text-slate-500">Tap "Go to Exact Place" below to open this section directly.</p>'}
          <div id="universalCardInDepthPanel" class="hidden"></div>
        </div>
        <div class="px-5 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <span class="text-[10px] font-semibold text-slate-500">SA Paediatric STG &amp; EML (Jul 2026) First • Direct Card View</span>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="SMART_SEARCH.toggleCardInDepth('universalCardInDepthPanel','${safeTitle}','','${safeId}')" class="px-3 py-1.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold shadow-sm">⚡ More In-Depth</button>
            ${doc.action ? `<button type="button" onclick="document.getElementById('smartSearchUniversalModal')?.remove();SMART_SEARCH.close();${doc.action}" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Go to Exact Place →</button>` : ''}
          </div>
        </div>
      </div>`;
  }

  function openDrug(drugId) {
    close();
    if (window.HUB && typeof window.HUB.jumpFromGlobalSearch === 'function') {
      window.HUB.jumpFromGlobalSearch('dosing-calculator');
    }
    setTimeout(() => {
      if (window.DOSING_CALC && typeof window.DOSING_CALC.selectDrug === 'function') {
        window.DOSING_CALC.selectDrug(drugId);
      }
    }, 60);
  }

  function close() {
    const box = document.getElementById('globalSearchResults');
    if (box) box.classList.add('hidden');
  }

  function setCat(cat) {
    _activeCat = cat;
    const box = document.getElementById('globalSearchResults');
    if (box && _lastQuery) renderResults(_lastQuery, box);
  }

  function handleKeydown(e) {
    const box = document.getElementById('globalSearchResults');
    if (!box || box.classList.contains('hidden')) return;
    const items = Array.from(box.querySelectorAll('[data-search-item="1"]'));
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      _focusIdx = (_focusIdx + 1) % items.length;
      items[_focusIdx].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      _focusIdx = (_focusIdx - 1 + items.length) % items.length;
      items[_focusIdx].focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
  }


  function expandTermsV37(raw) {
    const base = String(raw || '').trim().toLowerCase();
    if (!base) return [];
    const stopTok = new Set(['the','and','for','with','from','van','how','what']);
    const tokens = base.split(/[\s,\/\-]+/).filter(t => t.length >= 2 && !stopTok.has(t));
    const out = new Set(tokens);
    out.add(base);
    const extraPairs = [
      ['adrenaline', 'epinephrine'],
      ['paracetamol', 'acetaminophen', 'panado'],
      ['oedema', 'edema'],
      ['salbutamol', 'albuterol', 'ventolin'],
      ['paediatric', 'pediatric'],
      ['haemoglobin', 'hemoglobin'],
      ['diarrhoea', 'diarrhea'],
      ['lignocaine', 'lidocaine'],
      ['furosemide', 'frusemide', 'lasix'],
      ['psbi', 'possible serious bacterial infection', 'neonatal sepsis', 'sepsis'],
      ['uti', 'urinary tract infection'],
      ['dka', 'diabetic ketoacidosis', 'ketoacidosis'],
      ['sam', 'severe acute malnutrition', 'kwashiorkor', 'marasmus'],
      ['wits mmed', 'research methods', 'biostatistics', 'dissertation', 'hrec'],
      ['van wyk', 'dr van wyk', 'wits teaching', 'dka']
    ];
    for (const grp of [...CLINICAL_SYNONYMS, ...extraPairs]) {
      if (grp.some(term => base === term || tokens.includes(term) || (term.length >= 4 && base.includes(term)))) {
        grp.forEach(term => out.add(term));
      }
    }
    return Array.from(out);
  }

  function editDist1(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, diffs = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; }
      else {
        if (++diffs > 1) return false;
        if (a.length > b.length) i++;
        else if (b.length > a.length) j++;
        else { i++; j++; }
      }
    }
    return diffs + (a.length - i) + (b.length - j) <= 1;
  }

  function matchTermsDynamic(hay, terms) {
    const h = String(hay || '').toLowerCase();
    if (!h) return false;
    for (const t of terms) {
      if (h.includes(t)) return true;
    }
    // Lightweight 1-edit fuzzy check for typos on tokens >= 5 chars
    const longTerms = terms.filter(t => t.length >= 5 && !t.includes(' '));
    if (longTerms.length) {
      const words = h.split(/[^a-z0-9]+/);
      for (const lt of longTerms) {
        for (const w of words) {
          if (w.length >= 5 && editDist1(lt, w)) return true;
        }
      }
    }
    return false;
  }

  function pushUnique(arr, seen, item, cap) {
    if (arr.length >= cap) return;
    const key = (item.title || '') + '|' + (item.view || '');
    if (seen.has(key)) return;
    seen.add(key);
    arr.push(item);
  }

  function searchGrouped(rawQuery) {
    const q = String(rawQuery || '').trim();
    const res = { calculators: [], notesAndUploads: [], howTo: [], wardAndSim: [], mcqs: [] };
    if (!q) return res;
    const terms = expandTermsV37(q);
    const seenC = new Set(), seenN = new Set(), seenH = new Set(), seenW = new Set(), seenM = new Set();

    // 1. CALCULATORS & PRESETS (Dynamically scanned from Calc Engines, 210-drug Formulary, PHC App IV, Ventilators)
    const calcModules = [
      { title: 'Airway / Crash Card & Infusions', subtitle: 'ETT cuffed/uncuffed, lip depth, Adrenaline, Defib (max 200 J), infusions', view: 'crash-card', kw: 'airway crash ett intubation adrenaline epinephrine defib cardioversion amiodarone shock arrest resuscitation dka' },
      { title: 'Ventilator Cockpit (PICU · NICU)', subtitle: 'TV, PIP/PEEP, rate, I:E & lung physiology presets', view: 'ventilators', kw: 'ventilator ventilation picu nicu rds bronchiolitis asthma peep pip cpap hfnc' },
      { title: 'Dosing Calculator & Stock Converter', subtitle: '210 drugs · mg to mL SA vials/syrups & weight bands', view: 'dosing-calculator', kw: 'dosing dose drug formulary syrup vial ml antibiotic paracetamol salbutamol ceftriaxone insulin' },
      { title: 'Fluids, SAM, DKA & Na⁺/KCl Engine', subtitle: 'Maintenance, deficit, SAM lockout, DKA 2-Bag, Na+ correction & KCl caps', view: 'fluids-dka', kw: 'dka diabetic ketoacidosis fluid fluids sam malnutrition dehydration bolus maintenance potassium kcl sodium hyponatraemia hypernatraemia dysnatraemia electrolyte oedema edema' },
      { title: 'Blood Gas Lab (ABG / VBG)', subtitle: 'Anion gap, Winter formula, corrected Na+ & compensation', view: 'blood-gas', kw: 'blood gas abg vbg acidosis alkalosis anion gap lactate potassium sodium dka ketoacidosis' },
      { title: 'Growth, BP & Renal (SI eGFR)', subtitle: 'Z-scores, BP centiles & Revised Schwartz (36.5) eGFR', view: 'growth-bp', kw: 'growth bp blood pressure egfr renal aki schwartz kdigo z-score sam malnutrition' },
      { title: 'HIV / ART & TB Weight-Band Dosing', subtitle: 'SA 2026 paediatric ART & TB weight-band regimens', view: 'hiv-tb', kw: 'hiv art arv tb tuberculosis dolutegravir rifampicin weight band' },
      { title: 'Neonatology Workbench (NICU)', subtitle: 'Neonatal fluids, phototherapy, glucose GIR & resuscitation', view: 'neonatal-workbench', kw: 'neonate neonatal nicu bilirubin phototherapy gir rds hie surfactant psbi' },
      { title: 'Road to Health (RtHB) Live Growth Graph', subtitle: 'Clean WHO/Fenton Z-scores (WFA, WFH, LFA, MUAC, OFC)', view: 'road-to-health', kw: 'rthb road to health growth chart z-score wfa wfh lfa waz haz whz muac ofc fenton' },
      { title: 'Stock Converter (Syrup mL / Vial Dilution)', subtitle: 'Convert target mg/mcg into exact mL from SA syrups & vials', view: 'stock-converter', kw: 'stock converter syrup ml mg to ml vial dilution suspension draw up' },
      { title: '6. ABG Analyser (mmHg & kPa)', subtitle: 'Blood gas printout OCR, Winters’ formula & SA STG/PICU recipe', view: 'abg-analyser', kw: 'abg analyser arterial blood gas venous blood gas vbg acid base thermal printout kpa mmhg winters' },
      { title: 'Chest X-Ray (CXR) Snap', subtitle: 'Systematic paediatric CXR reader (lines, thymus, RDS/MAS/TTN)', view: 'cxr-snap', kw: 'cxr snap chest x-ray chest radiograph neonatal rds mas ttn thymic sail' },
      { title: 'ECG Snap (Paediatric Intervals)', subtitle: 'Rate, rhythm, axis, QTc & Park’s age-based normal ranges', view: 'ecg-snap', kw: 'ecg snap ekg rhythm qtc paediatric intervals pr qrs' },
      { title: 'Visual Mind Maps & Concept Maps', subtitle: 'Interactive visual summaries across paediatric topics', view: 'mindmap', kw: 'mind map mindmap concept map visual summary' }
    ];
    const qLow = q.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim();
    const qTokens = qLow.split(' ').filter(Boolean);
    const scoredCalcs = [];
    calcModules.forEach((c, idx) => {
      const hay = c.title + ' ' + c.subtitle + ' ' + c.kw;
      if (!matchTermsDynamic(hay, terms)) return;
      const tLow = c.title.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim();
      const kwLow = c.kw.toLowerCase();
      let sc = 10;
      if (tLow === qLow || tLow.includes(qLow) || kwLow.includes(qLow)) sc += 50;
      if (qTokens.length > 0 && qTokens.every(tok => tLow.includes(tok))) sc += 30;
      else if (qTokens.length > 0 && qTokens.every(tok => kwLow.includes(tok))) sc += 20;
      if (c.view === qLow.replace(/\s+/g, '-')) sc += 50;
      scoredCalcs.push({ c, sc, idx });
    });
    scoredCalcs.sort((a, b) => (b.sc - a.sc) || (a.idx - b.idx));
    scoredCalcs.forEach(({ c }) => {
      pushUnique(res.calculators, seenC, { title: c.title, subtitle: c.subtitle, view: c.view }, 10);
    });
    const formDrugs = (window.HUB_DOSING_FORMULARY && window.HUB_DOSING_FORMULARY.drugs) || [];
    for (const dr of formDrugs) {
      if (matchTermsDynamic(`${dr.name} ${dr.brands || ''} ${dr.category || ''} ${(dr.indications || []).map(i => i.indication).join(' ')}`, terms)) {
        pushUnique(res.calculators, seenC, {
          title: `${dr.name} (Dosing & mL Converter)`,
          subtitle: `${dr.category || 'Formulary'}${dr.brands ? ' · ' + dr.brands : ''}`,
          action: () => openDrug(dr.id)
        }, 10);
      }
    }
    const phcDrugs = (window.HUB_PHC_APPENDICES_2026 && window.HUB_PHC_APPENDICES_2026.appendix4_paediatric_dosing && window.HUB_PHC_APPENDICES_2026.appendix4_paediatric_dosing.drugs) || [];
    for (const pd of phcDrugs) {
      if (matchTermsDynamic(`${pd.name} ${pd.indications || ''} ${pd.regimen || ''}`, terms)) {
        pushUnique(res.calculators, seenC, {
          title: `PHC App IV: ${pd.name}`,
          subtitle: pd.regimen || 'SA NDoH PHC Weight-Band Table',
          action: () => window.STG_MODULE && window.STG_MODULE.openPhcAppendix('phc_app4_paed_dosing')
        }, 10);
      }
    }

    // 2. STUDY LIBRARY, BOOKS & ALL UPLOADS (Dynamically scanned from all 133 PDFs, STG 435 sections, CHBAH Bara, Nelson, APLS, Study Guides, Notes, Pathophys, Specialty Emergencies, MMed)
    const phcPaedsEntries = (window.HUB_PHC_2024_PAEDS && window.HUB_PHC_2024_PAEDS.entries) || [];
    for (const pe of phcPaedsEntries) {
      const hay = `${pe.title || ''} ${pe.section || ''} ${pe.keywords || ''} ${pe.summary || ''} ${(pe.assessment || []).join(' ')} ${(pe.management || []).join(' ')} ${(pe.redFlags || []).join(' ')} phc 2024`;
      if (matchTermsDynamic(hay, terms)) {
        pushUnique(res.notesAndUploads, seenN, {
          id: pe.id,
          title: `PHC 2024 Paeds (${pe.section}): ${pe.title}`,
          subtitle: pe.summary || 'SA NDoH PHC STG & EML 8th Ed (2024)',
          action: () => window.PHC_PAEDS_MODULE && window.PHC_PAEDS_MODULE.openEntry(pe.id)
        }, 14);
      }
    }
    const refEntries = (window.HUB_REF_LIBRARY && window.HUB_REF_LIBRARY.entries) || [];
    for (const r of refEntries) {
      const hay = `${r.title || ''} ${r.filename || ''} ${r.category || ''} ${r.author || ''} ${r.topics || ''} ${r.notes || ''}`;
      if (matchTermsDynamic(hay, terms)) {
        pushUnique(res.notesAndUploads, seenN, {
          title: r.title || r.filename,
          subtitle: `Book / Uploaded PDF · ${r.category || 'Reference Library'}`,
          view: 'ref-library'
        }, 14);
      }
    }
    const stgSecs = (window.HUB_STG_EML && window.HUB_STG_EML.sections) || [];
    for (const s of stgSecs) {
      if (matchTermsDynamic(`${s.sectionNum} ${s.title} ${s.icd10 || ''} ${s.chapterTitle || ''}`, terms)) {
        pushUnique(res.notesAndUploads, seenN, {
          title: `SA STG Sec ${s.sectionNum}: ${s.title}`,
          subtitle: `Ch ${s.chapterNum}: ${s.chapterTitle} · STG p.${s.stgPageStart}`,
          action: () => window.STG_MODULE && window.STG_MODULE.jumpToSectionNum(s.sectionNum)
        }, 14);
      }
    }
    const chbahProtos = (window.HUB_CHBAH_2024 && (window.HUB_CHBAH_2024.protocols || [])) || [];
    for (const cp of chbahProtos) {
      if (matchTermsDynamic(`${cp.title || ''} ${cp.category || ''} ${cp.summary || ''} ${cp.source || ''} bara chbah`, terms)) {
        pushUnique(res.notesAndUploads, seenN, {
          title: `Bara / CHBAH 2024: ${cp.title}`,
          subtitle: cp.category || 'CHBAH Paediatric Protocol',
          view: 'chbah-2024'
        }, 14);
      }
    }
    const sgList = (window.HUB_STUDY_GUIDE_V29 && window.HUB_STUDY_GUIDE_V29.entries) || [];
    for (const sg of sgList) {
      if (matchTermsDynamic(`${sg.title || ''} ${sg.specialty || sg.category || ''} ${sg.summary || ''} ${sg.keyPoints || ''}`, terms)) {
        pushUnique(res.notesAndUploads, seenN, {
          title: `Study Guide: ${sg.title}`,
          subtitle: sg.specialty || sg.category || 'Registrar Study Guide',
          view: 'library'
        }, 14);
      }
    }
    const dbNotes = (window.HUB_DB && window.HUB_DB.study_notes) || [];
    for (const dn of dbNotes) {
      if (matchTermsDynamic(`${dn.title || ''} ${dn.specialty_id || ''} ${dn.summary || ''} ${(dn.tags || []).join(' ')}`, terms)) {
        pushUnique(res.notesAndUploads, seenN, {
          title: `Study Note: ${dn.title}`,
          subtitle: `${dn.specialty_id || 'Paediatrics'} · Study Library`,
          view: 'library'
        }, 14);
      }
    }
    const sn356 = Array.isArray(window.HUB_STUDY_NOTES_V356) ? window.HUB_STUDY_NOTES_V356 : [];
    for (const sn of sn356) {
      const pageTitles = (sn.pages || []).map(p => (p.title || '') + ' ' + (p.subtitle || '')).join(' ');
      if (matchTermsDynamic(`${sn.title || ''} ${sn.specialty_id || ''} ${pageTitles}`, terms)) {
        pushUnique(res.notesAndUploads, seenN, {
          title: `Registrar Notes: ${sn.title || sn.specialty_id}`,
          subtitle: 'STG + Nelson Intense Notes',
          view: 'library'
        }, 14);
      }
    }
    const nelsonList = Array.isArray((window.HUB_NELSON_8E || window.HUB_NELSON_7E)) ? (window.HUB_NELSON_8E || window.HUB_NELSON_7E) : (((window.HUB_NELSON_8E || window.HUB_NELSON_7E) && (window.HUB_NELSON_8E || window.HUB_NELSON_7E).sections) || []);
    const PACK_META = [
      { ch: 62, sec: 11, label: 'Ch. 62: Jaundice & Neonatal Hyperbilirubinaemia (100 Hard MCQs)', kw: 'jaundice bilirubin phototherapy kernicterus neonatal hyperbilirubinaemia biliary atresia' },
      { ch: 78, sec: 14, label: 'Ch. 78: Asthma (100 Hard MCQs)', kw: 'asthma wheeze bronchodilator salbutamol status asthmaticus respiratory' },
      { ch: 100, sec: 16, label: 'Ch. 100: Meningitis (100 Hard MCQs)', kw: 'meningitis csf lp lumbar puncture ceftriaxone pneumococcus meningococcus listeria gbs infectious diseases' },
      { ch: 124, sec: 16, label: 'Ch. 124: Tuberculosis (100 Hard MCQs)', kw: 'tuberculosis tb tbm miliary ghon xpert ultra rifampicin isoniazid pyrazinamide ethionamide shine bcg iris hiv' },
      { ch: 136, sec: 18, label: 'Ch. 136: Respiratory Tract & Lung (100 Hard MCQs)', kw: 'pneumonia bronchiolitis croup stridor effusion empyema respiratory lung' },
      { ch: 143, sec: 19, label: 'Ch. 143: Acyanotic Congenital Heart Disease (100 Hard MCQs)', kw: 'vsd asd pda coarctation acyanotic chd cardiology heart murmur eisenmenger' },
      { ch: 144, sec: 19, label: 'Ch. 144: Cyanotic Congenital Heart Disease (100 Hard MCQs)', kw: 'tetralogy fallot tof tga transposition cyanotic chd cardiology tet spell prostaglandin' },
      { ch: 162, sec: 22, label: 'Ch. 162: Nephrotic Syndrome & Proteinuria (100 Hard MCQs)', kw: 'nephrotic syndrome proteinuria minimal change fsgs oedema albumin nephrology' },
      { ch: 163, sec: 22, label: 'Ch. 163: Glomerulonephritis & Haematuria (100 Hard MCQs)', kw: 'glomerulonephritis psgn haematuria iga nephropathy hus alport nephrology' },
      { ch: 165, sec: 22, label: 'Ch. 165: Acute & Chronic Renal Failure (100 Hard MCQs)', kw: 'aki ckd renal failure kdigo schwartz dialysis hyperkalaemia nephrology' },
      { ch: 171, sec: 23, label: 'Ch. 171: Diabetes Mellitus & DKA (100 Hard MCQs)', kw: 'diabetes dka ketoacidosis insulin cerebral oedema endocrine endocrinology' },
      { ch: 172, sec: 23, label: 'Ch. 172: Hypoglycaemia (100 Hard MCQs)', kw: 'hypoglycaemia glucose hyperinsulinism ketotic endocrine endocrinology' },
      { ch: 178, sec: 23, label: 'Ch. 178: Adrenal Gland Dysfunction (100 Hard MCQs)', kw: 'adrenal cah 21-hydroxylase cortisol addison cushing endocrine endocrinology' },
      { ch: 181, sec: 24, label: 'Ch. 181: Seizures (100 Hard MCQs)', kw: 'seizures epilepsy status epilepticus febrile west infantile spasms absence dravet neurology phenobarbitone' },
      { ch: 73, sec: 13, label: 'Ch. 73: Lymphocyte Disorders & PIDs (100 Hard MCQs)', kw: 'immunology pid scid xla btk cvid hyper-igm digeorge wiskott aldrich ataxia telangiectasia cgd lad complement hae ipex alps bcg-osis' },
      { ch: 89, sec: 15, label: 'Ch. 89: Juvenile Idiopathic Arthritis & Rheumatology (100 Hard MCQs)', kw: 'rheumatology jia uveitis systemic jia mas kawasaki hsp iga vasculitis sle lupus nephritis jdm dermatomyositis takayasu fmf pfapa crps pgals' },
      { ch: 150, sec: 20, label: 'Ch. 150: Anemia & Haematology (100 Hard MCQs)', kw: 'haematology anemia anaemia iron deficiency thalassaemia sickle cell g6pd spherocytosis dba fanconi itp haemophilia dic aiha sanbs' },
      { ch: 155, sec: 21, label: 'Ch. 155: Leukemia & Paediatric Oncology (100 Hard MCQs)', kw: 'oncology leukemia leukaemia all aml apml atra jmml cml tumour lysis tls rasburicase leukostasis febrile neutropenia typhlitis burkitt wilms neuroblastoma' }
    ];
    for (const pm of PACK_META) {
      if (matchTermsDynamic(`${pm.label} ${pm.kw} ch ${pm.ch} chapter ${pm.ch} nelson mcq`, terms)) {
        pushUnique(res.mcqs, seenM, {
          title: `★ ${pm.label}`,
          subtitle: 'Nelson 8e Hardened Pathology & Pathophysiology Pack (SA STG)',
          action: () => window.HUB && typeof window.HUB.openNelsonChapterDirect === 'function'
            ? window.HUB.openNelsonChapterDirect(pm.sec, pm.ch, 'mcqs')
            : (window.HUB && window.HUB.navigate('nelson-7e'))
        }, 12);
      }
    }
    for (const ns of nelsonList) {
      const chs = Array.isArray(ns.chapters) ? ns.chapters : [];
      for (const ch of chs) {
        const cardHeadings = (ch.cards || []).map(c => c.heading || '').join(' ');
        const hay = `ch ${ch.num} chapter ${ch.num} ${ch.title || ''} ${ns.title || ''} ${cardHeadings} ${ch.saStgNote || ''} nelson`;
        if (matchTermsDynamic(hay, terms)) {
          pushUnique(res.notesAndUploads, seenN, {
            title: `Nelson 8e Ch. ${ch.num}: ${ch.title || 'Chapter'}`,
            subtitle: `Sec ${ns.secNum}: ${ns.title || ''}${ch.saStgNote ? ' · SA STG' : ''}`,
            action: () => window.HUB && typeof window.HUB.openNelsonChapterDirect === 'function'
              ? window.HUB.openNelsonChapterDirect(ns.secNum, ch.num, 'teach')
              : (window.HUB && window.HUB.navigate('nelson-7e'))
          }, 14);
        }
      }
      if (matchTermsDynamic(`${ns.title || ''} ${ns.subtitle || ''} ${ns.summary || ''} nelson`, terms)) {
        pushUnique(res.notesAndUploads, seenN, {
          title: `Nelson’s Sec ${ns.secNum || ''}: ${ns.title || 'Section'}`,
          subtitle: 'Nelson’s Essentials of Pediatrics (8th Ed)',
          view: 'nelson-7e'
        }, 14);
      }
    }
    const aplsAlgs = (window.HUB_APLS && (window.HUB_APLS.algorithms || window.HUB_APLS.chapters)) || [];
    for (const a of aplsAlgs) {
      if (matchTermsDynamic(`${a.title || ''} ${a.category || ''} ${a.summary || ''} apls`, terms)) {
        pushUnique(res.notesAndUploads, seenN, {
          title: `APLS 7e: ${a.title}`,
          subtitle: 'Advanced Paediatric Life Support Algorithm',
          view: 'apls'
        }, 14);
      }
    }
    const specEm = window.HUB_SPECIALTY_EMERGENCIES || {};
    for (const grpKey of ['haemOnc', 'endocrine', 'renalHtn']) {
      const arr = Array.isArray(specEm[grpKey]) ? specEm[grpKey] : [];
      for (const item of arr) {
        if (matchTermsDynamic(`${item.title || item.name || ''} ${item.summary || ''} ${item.presentation || ''}`, terms)) {
          pushUnique(res.notesAndUploads, seenN, {
            title: `Specialty Emergency: ${item.title || item.name}`,
            subtitle: 'Paediatric Specialty Emergencies',
            view: 'specialty-emergencies'
          }, 14);
        }
      }
    }
    const pathoTopics = (window.HUB_EASY_PAEDS_PATHOPHYS && window.HUB_EASY_PAEDS_PATHOPHYS.topics) || [];
    for (const pt of pathoTopics) {
      if (matchTermsDynamic(`${pt.title || ''} ${pt.system || ''} ${pt.summary || ''}`, terms)) {
        pushUnique(res.notesAndUploads, seenN, {
          title: `Pathophysiology: ${pt.title}`,
          subtitle: 'Easy Paediatrics Pathophysiology',
          view: 'pathophysiology'
        }, 14);
      }
    }
    if (matchTermsDynamic('wits mmed research methods protocol biostatistics dissertation ethics hrec', terms)) {
      pushUnique(res.notesAndUploads, seenN, {
        title: 'Wits MMed Research',
        subtitle: 'Research methodology, biostatistics, Wits HREC protocol & dissertation prep',
        view: 'wits-mmed'
      }, 14);
    }
    if (matchTermsDynamic('van wyk dr van wyk wits teaching clinical notes dka rmmch', terms)) {
      pushUnique(res.notesAndUploads, seenN, {
        title: 'Dr van Wyk’s Clinical Notes & Wits Teaching',
        subtitle: 'Core Clinical Library · Paediatric & DKA Clinical Notes (separate from MMed)',
        view: 'vanwyk-hub'
      }, 14);
    }

    // 3. HOW TO / PRACTICAL SKILLS (Dynamically scanned from SA_REGISTRAR_MANUAL, Talley Exam Atlas, Radiology v35, Neonatology Procedures, Lab DDx, Blood Gas, ECG)
    const regMan = window.SA_REGISTRAR_MANUAL || {};
    for (const ex of (regMan.systematicExams || [])) {
      if (matchTermsDynamic(`${ex.title || ex.name || ''} ${ex.system || ''} ${ex.summary || ''} ${JSON.stringify(ex.steps || '').slice(0, 600)} examine`, terms)) {
        pushUnique(res.howTo, seenH, {
          title: `Examine: ${ex.title || ex.name}`,
          subtitle: 'Systematic Paediatric Clinical Examination',
          view: 'clinical-skills'
        }, 10);
      }
    }
    for (const pr of (regMan.presentations || [])) {
      if (matchTermsDynamic(`${pr.title || pr.name || ''} ${pr.system || ''} ${pr.approach || ''} ${(pr.differentials || []).join(' ')}`, terms)) {
        pushUnique(res.howTo, seenH, {
          title: `Clinical Approach: ${pr.title || pr.name}`,
          subtitle: 'SA Registrar Manual · Bedside Examination & Workup',
          view: 'clinical-skills'
        }, 10);
      }
    }
    for (const inv of (regMan.investigations || [])) {
      if (matchTermsDynamic(`${inv.title || inv.name || ''} ${inv.summary || ''} ${JSON.stringify(inv.pearls || '').slice(0, 400)}`, terms)) {
        pushUnique(res.howTo, seenH, {
          title: `How To Interpret: ${inv.title || inv.name}`,
          subtitle: 'Bedside Investigations, Blood Gas & Imaging',
          view: 'clinical-skills'
        }, 10);
      }
    }
    for (const em of (regMan.emergencies || [])) {
      if (matchTermsDynamic(`${em.title || em.name || ''} ${em.summary || ''} ${JSON.stringify(em.steps || '').slice(0, 500)}`, terms)) {
        pushUnique(res.howTo, seenH, {
          title: `Emergency Drill: ${em.title || em.name}`,
          subtitle: 'Registrar Emergency Procedure & Stabilization',
          view: 'clinical-skills'
        }, 10);
      }
    }
    const neoProcs = (window.HUB_NEONATOLOGY_V30 && window.HUB_NEONATOLOGY_V30.procedures) || [];
    for (const np of neoProcs) {
      if (matchTermsDynamic(`${np.title || np.name || ''} ${np.indications || ''} ${np.category || ''} procedure`, terms)) {
        pushUnique(res.howTo, seenH, {
          title: `Procedure: ${np.title || np.name}`,
          subtitle: 'Neonatal & Paediatric Procedures Checklist',
          view: 'procedures'
        }, 10);
      }
    }
    const talleyCards = (window.HUB_TALLEY_EXAM && (window.HUB_TALLEY_EXAM.summaryCards || window.HUB_TALLEY_EXAM.visualAtlas)) || [];
    const talleyArr = Array.isArray(talleyCards) ? talleyCards : Object.values(talleyCards);
    for (const tl of talleyArr) {
      if (!tl || typeof tl !== 'object') continue;
      if (matchTermsDynamic(`${tl.title || tl.name || ''} ${tl.system || ''} ${tl.summary || ''} talley exam examine`, terms)) {
        pushUnique(res.howTo, seenH, {
          title: `Talley Exam: ${tl.title || tl.name}`,
          subtitle: 'Talley & O’Connor / Dangor Clinical Examination',
          view: 'clinical-skills'
        }, 10);
      }
    }
    const radPearls = (window.HUB_RADIOLOGY_V35 && window.HUB_RADIOLOGY_V35.pearls) || [];
    for (const rd of radPearls) {
      if (matchTermsDynamic(`${rd.title || ''} ${rd.modality || ''} ${rd.findings || ''} ${rd.condition || ''} cxr xray imaging`, terms)) {
        pushUnique(res.howTo, seenH, {
          title: `Imaging / CXR: ${rd.title || rd.condition}`,
          subtitle: rd.modality || 'Paediatric & Neonatal Imaging Guide',
          view: 'neonatal-imaging'
        }, 10);
      }
    }
    const bgDiffs = (window.HUB_BLOOD_GAS && window.HUB_BLOOD_GAS.differentials) || [];
    for (const bg of bgDiffs) {
      if (matchTermsDynamic(`${bg.title || bg.pattern || ''} ${bg.causes || ''} ${bg.notes || ''}`, terms)) {
        pushUnique(res.howTo, seenH, {
          title: `Blood Gas Pattern: ${bg.title || bg.pattern}`,
          subtitle: 'How To Read ABG / VBG & Electrolyte Shifts',
          view: 'blood-gas'
        }, 10);
      }
    }
    if (matchTermsDynamic('ecg ekg rhythm arrhythmia svt qtc hyperkalaemia hypokalaemia potassium dka parks', terms)) {
      pushUnique(res.howTo, seenH, {
        title: 'ECGs — Systematic Paediatric Reading Guide',
        subtitle: 'Age-based intervals, axes, SVT, LQTS & K+ / electrolyte patterns',
        view: 'ecg'
      }, 10);
    }

    // 4. WARD & SIMULATOR (Dynamically scanned from ROUNDING_CONDITIONS)
    const rcObj = window.HUB_ROUNDING_CONDITIONS || window.ROUNDING_CONDITIONS || {};
    const rcList = Array.isArray(rcObj.CONDITIONS) ? rcObj.CONDITIONS : (Array.isArray(rcObj) ? rcObj : (Array.isArray(rcObj.conditions) ? rcObj.conditions : Object.values(rcObj)));
    for (const cond of rcList) {
      if (!cond || typeof cond !== 'object') continue;
      if (matchTermsDynamic(`${cond.name || cond.label || cond.title || ''} ${cond.category || ''} ${(cond.redFlags || []).join(' ')}`, terms)) {
        pushUnique(res.wardAndSim, seenW, {
          title: `Ward Checklist: ${cond.name || cond.label || cond.title}`,
          subtitle: '1–20 Bed Ward Rounder & Red-Flag Escalation',
          view: 'ward-rounds'
        }, 6);
      }
    }
    if (matchTermsDynamic('ward round bed triage simulator real time pt scanner', terms)) {
      pushUnique(res.wardAndSim, seenW, {
        title: '1–20 Bed Ward Rounder & Clinical Simulator',
        subtitle: 'Severity-ordered bed list, live co-pilot & 5-bed triage drill',
        view: 'ward-rounds'
      }, 6);
    }

    // 5. MCQs (Dynamically scanned across all 2,301 kept FC Paed(SA) Part II MCQs)
    const allMcqs = [
      ...((window.HUB_DB && window.HUB_DB.questions) || []),
      ...((window.HUB_FC_PAED_PART2_INTENSE && window.HUB_FC_PAED_PART2_INTENSE.mcqs) || [])
    ];
    for (const m of allMcqs) {
      if (seenM.has(m.id)) continue;
      if (matchTermsDynamic(`${m.stem || ''} ${m.section || ''} ${m.specialty_id || ''} ${m.source_document || ''}`, terms)) {
        seenM.add(m.id);
        res.mcqs.push({
          title: (m.stem || '').replace(/\s+/g, ' ').slice(0, 96) + '…',
          subtitle: `Part II MCQ · ${m.specialty_id}`,
          action: () => {
            if (window.HUB && typeof window.HUB.navigate === 'function') {
              window.HUB.navigate('mcq-bank');
              if (typeof window.HUB.openMcqCategory === 'function') window.HUB.openMcqCategory(m.specialty_id);
            }
          }
        });
        if (res.mcqs.length >= 6) break;
      }
    }

    return res;
  }

  window.SMART_SEARCH = {
    parseQuery,
    resolveInstantAnswers,
    query,
    searchGrouped,
    renderResults,
    buildIndex,
    openLabModal,
    openUniversalCard,
    openMoreInDepth,
    openExactPlace,
    toggleCardInDepth,
    openDrug,
    close,
    setCat,
    handleKeydown,
    invalidate: () => { _index = null; _indexSig = ''; }
  };
})();
