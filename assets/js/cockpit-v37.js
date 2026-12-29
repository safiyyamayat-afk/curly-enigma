/* ============================================================================
 * Mayat Study Hub v41.0 — Calm Clinical Cockpit (5-Tab Mobile-First Architecture)
 *   Tabs: Ward | Calcs | How To | Study | MCQs
 *   • Slim Header (App mark + Sun/Moon Dark Mode toggle + Global Search ⌘K)
 *   • Persistent Collapsible Active Patient Bar (localStorage + dynamic Calcs sync)
 *   • Dedicated How To Hub (Examine, ECGs, CXRs, Imaging, 50 Procedures)
 *   • Calm Study Hub (Hero Search + Continue where you left off + Must-Knows & Charts + Core Library / Van Wyk → Wits MMed last)
 *   • Cross-Hub Grouped Global Search (Calculators | Notes & Uploads | How To | MCQs)
 *   • Preserves HUB_CALC.requireWeight (zero unsafe default weights!)
 * ============================================================================ */
(function () {
  'use strict';

  const ACTIVE_PT_KEY = 'mayat_active_patient_v37';
  const RESUME_STUDY_KEY = 'mayat_study_resume_v37';
  const REFLECTIONS_KEY = 'mayat_study_reflections_v41';
  function announceLive(msg) { const el = document.getElementById('v41AriaLive'); if (el) { el.textContent = ''; setTimeout(() => { el.textContent = String(msg || ''); }, 30); } }

  const TABS = [
    {
      id: 'ward',
      label: 'Ward',
      selectorTitle: 'All Ward Tools',
      defaultView: 'ward-rounds',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 7v11m0-4h18m0 4v-6a3 3 0 0 0-3-3H7a4 4 0 0 0-4 4"/><circle cx="7" cy="9" r="2"/></svg>',
      pills: [
        { view: 'ward-rounds', label: '1–20 Bed Rounder', desc: 'Severity-ordered beds' },
        { view: 'realtime-pt', label: 'Real Time PT', desc: 'Live bedside co-pilot' },
        { view: 'scanner', label: 'Snap & Analyze', desc: 'Labs & photo triage' },
        { view: 'safety-triage', label: '5-Bed Triage', desc: '30-sec safety drill' }
      ]
    },
    {
      id: 'calcs',
      label: 'Calcs',
      selectorTitle: 'All Calculators',
      defaultView: 'crash-card',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="10" y2="15"/><line x1="14" y1="15" x2="16" y2="15"/></svg>',
      pills: [
        { view: 'crash-card', label: 'Airway / Crash Card', desc: 'ETT, depth, 200 J' },
        { view: 'ventilators', label: 'Ventilator Settings', desc: 'PICU · NICU physiology' },
        { view: 'dosing-calculator', subKey: 'formulary', label: 'Dosing Calculator', desc: '210 drugs · SA EML' },
        { view: 'dosing-calculator', subKey: 'converter', label: 'Stock Converter', desc: 'Syrup & vial mL' },
        { view: 'fluids-dka', subKey: 'dka', label: 'Fluids & DKA', desc: '2-Bag · electrolytes' },
        { view: 'fluids-dka', subKey: 'sam', label: 'SAM (Malnutrition)', desc: '15 mL/kg SAM lock' },
        { view: 'abg-analyser', label: 'ABG Analyser (Snap)', desc: 'Printout OCR · Winters’' },
        { view: 'blood-gas', label: 'Blood Gas Lab', desc: 'Anion gap · 7-step ABG' },
        { view: 'iv-clash-guard', label: 'IV Y-Site Clash Guard', desc: 'Compatibility & PK' },
        { view: 'neonatal-workbench', label: 'NICU Calcs', desc: 'GIR · bili · fluids' },
        { view: 'road-to-health', label: 'RTHB / Road to Health', desc: 'Growth · MUAC · EPI' },
        { view: 'growth-bp', subKey: 'growth', label: 'Growth & Z-Scores', desc: 'WHO term & preterm' },
        { view: 'growth-bp', subKey: 'bp', label: 'BP Centiles', desc: 'Paediatric BP norms' },
        { view: 'growth-bp', subKey: 'renal', label: 'Renal / eGFR', desc: 'Schwartz 36.5 · AKI' },
        { view: 'hiv-tb', label: 'HIV & TB Weight-Band', desc: 'SA 2026 ART & TB' },
        { view: 'bedside-scores', label: 'Bedside Scores & EPI-SA', desc: 'Ballard · PRAM · GCS' },
        { view: 'tox-blood', label: 'Tox & Blood Products', desc: 'NAC · atropine · PRBC' },
        { view: 'abx-stewardship', label: 'Empiric Sepsis & Abx', desc: 'SA STG sepsis doses' },
        { view: 'specialty-emergencies', label: 'Haem-Onc / Endo / BSA', desc: 'BSA · TLS · endocrine' },
        { view: 'paed-protocols', label: 'Burns (Parkland) & Pain', desc: 'Parkland · sedation' },
        { view: 'trajectory-engine', label: 'Trajectory (Δ T1→T2)', desc: 'Serial clinical trend' },
        { view: 'palf-guide', label: 'PALF (Acute Liver Failure)', desc: 'INR · NH3 · transplant criteria' }
      ]
    },
    {
      id: 'howto',
      label: 'How To',
      selectorTitle: 'All How To Guides',
      defaultView: 'howto-hub',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>',
      pills: [
        { view: 'howto-hub', label: 'How To Hub', desc: 'All practical checklists' },
        { view: 'clinical-skills', label: 'Examine a Patient', desc: 'Talley & Dangor skills' },
        { view: 'ecg', label: 'ECGs', desc: 'Paediatric rhythm & QTc' },
        { view: 'procedures', subKey: 'bedside-procedures', label: '50 Procedures', desc: 'LP · UVC · IO · ICD · full book' },
        { view: 'procedures', subKey: 'xrays', label: 'Paediatric Chest X-Rays (CXR)', desc: 'Systematic CXR · TB · CHD · lines' },
        { view: 'procedures', subKey: 'cranial-ultrasound', label: 'Neonatal Cranial Ultrasound', desc: 'CUS windows · IVH · RI calc' },
        { view: 'procedures', subKey: 'echocardiography', label: 'Echocardiography', desc: 'Windows · views · CHD echo' },
        { view: 'neonatal-imaging', label: 'Neonatal Imaging (17 Ch)', desc: 'Riccabona 10 collapsible modules' },
        { view: 'apls', label: 'APLS (7th Ed)', desc: '35 emergency algorithms' },
        { view: 'abg-analyser', label: 'ABG Analyser (Snap)', desc: 'Printout upload · Winters’' },
        { view: 'cxr-snap', label: 'CXR Snap Reader', desc: 'Isolated CXR checklist' },
        { view: 'ecg-snap', label: 'ECG Snap Reader', desc: 'Isolated age-based ECG' },
        { view: 'sound-lab', label: 'Sound Lab', desc: 'Heart & lung sounds' }
      ]
    },
    {
      id: 'study',
      label: 'Study',
      selectorTitle: 'All Study Sections',
      defaultView: 'study-hub',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
      pills: [
        { view: 'study-hub', label: 'Study Hub', desc: 'Resume & all shelves' },
        { view: 'stg-eml', label: 'SA STG & PHC Apps', desc: 'Jul 2026 · 435 sec' },
        { view: 'library', subKey: 'core', label: 'Clinical Notes / Core Library', desc: 'Registrar study notes' },
        { view: 'vanwyk-hub', label: 'Dr van Wyk’s Clinical Notes', desc: 'Wits DKA & endocrine teaching' },
        { view: 'phc-paeds-2024', label: 'PHC Paeds 2024', desc: 'Bites · skin · ENT · primary care' },
        { view: 'chbah-2024', label: 'Bara (CHBAH) 2024', desc: 'Hospital protocols' },
        { view: 'nelson-7e', label: 'Nelson’s Essentials (8th Ed)', desc: '26 sections · 204 ch · 2019' },
        { view: 'mindmap', label: 'Visual Mind Maps', desc: 'Any note → interactive map' },
        { view: 'flashcards', label: 'Flashcards & SRS', desc: 'Spaced repetition · OSCE' },
        { view: 'ref-library', label: 'Master Reference Library', desc: 'All indexed books & PDFs' },
        { view: 'wits-mmed', label: 'Wits MMed Research', desc: 'Protocol · biostats · HREC' }
      ]
    },
    {
      id: 'mcqs',
      label: 'MCQs',
      selectorTitle: 'MCQ Bank',
      defaultView: 'mcq-bank',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
      pills: [
        { view: 'mcq-bank', label: 'MCQ Bank & Practice', desc: 'Filter by system · rationale' },
        { view: 'mock-exam', label: 'Timed Mock Exam', desc: 'FC Paed SA exam simulation' },
        { view: 'flashcards', label: 'Flashcards & Spaced Recall', desc: 'Active recall · SRS review' },
        { view: 'nelson-7e', label: 'Nelson 8e Section Quizzes', desc: '130 chapter-linked MCQs' }
      ]
    }
  ];

  const VIEW_TO_TAB = {
    'ward-rounds': 'ward', 'realtime-pt': 'ward', 'scanner': 'ward', 'safety-triage': 'ward',
    'crash-card': 'calcs', 'ventilators': 'calcs', 'dosing-calculator': 'calcs', 'fluids-dka': 'calcs',
    'blood-gas': 'calcs', 'iv-clash-guard': 'calcs', 'neonatal-workbench': 'calcs', 'road-to-health': 'calcs',
    'growth-bp': 'calcs', 'hiv-tb': 'calcs', 'bedside-scores': 'calcs', 'tox-blood': 'calcs',
    'abx-stewardship': 'calcs', 'specialty-emergencies': 'calcs', 'paed-protocols': 'calcs',
    'trajectory-engine': 'calcs', 'palf-guide': 'calcs', 'stock-converter': 'calcs',
    'howto-hub': 'howto', 'abg-analyser': 'howto', 'cxr-snap': 'howto', 'ecg-snap': 'howto', 'apls': 'howto', 'clinical-skills': 'howto', 'bedside-manual': 'howto', 'exam-lab': 'howto',
    'ecg': 'howto', 'neonatal-imaging': 'howto', 'procedures': 'howto', 'sound-lab': 'howto',
    'growth-detective': 'howto', 'toolkit': 'howto',
    'study-hub': 'study', 'vanwyk-hub': 'study', 'dashboard': 'study', 'library': 'study', 'stg-eml': 'study', 'chbah-2024': 'study',
    'tb-hiv-corner': 'study', 'ref-library': 'study', 'reference': 'study', 'lets-study': 'study',
    'nelson-7e': 'study', 'neonatal': 'study', 'specialists': 'study', 'wits-mmed': 'study',
    'biostats-ebm': 'study', 'ddx-framework': 'study', 'high-yield': 'study', 'flashcards': 'study',
    'cases': 'study', 'osce': 'study', 'ai-tutor': 'study', 'bookmarks': 'study', 'tracker': 'study',
    'planner': 'study', 'account': 'study', 'mindmap': 'study', 'phc-paeds-2024': 'study',
    'mcq-bank': 'mcqs', 'quizzes': 'mcqs', 'mock-exam': 'mcqs'
  };

  let _selectorOpen = false;
  let _activeSubKey = '';
  let _activeView = 'dashboard';
  let _sheetOpen = false;
  let _searchOpen = false;
  let _searchQuery = '';
  let _studySegment = 'charts';
  let _studyFilterOpen = false;
  let _studyErrorsOpen = false;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function readJson(key, fallback) {
    try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; } catch (e) { return fallback; }
  }
  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  // ---- Reactive ActivePatient Store (Zero unsafe default weights!) ----
  const ActivePatient = {
    get() {
      return readJson(ACTIVE_PT_KEY, {
        bed: '', age: '', weightKg: '', heightCm: '', egfr: '',
        diagnosis: '', vitals: '',
        flags: { allergyBetaLactam: false, g6pd: false, activeBleed: false, ivCalcium: false }
      });
    },
    set(next) {
      const prev = this.get();
      const flags = Object.assign(
        { allergyBetaLactam: false, g6pd: false, activeBleed: false, ivCalcium: false },
        prev.flags || {},
        next.flags || {}
      );
      const clean = {
        bed: String(next.bed != null ? next.bed : prev.bed || '').trim(),
        age: String(next.age != null ? next.age : prev.age || '').trim(),
        weightKg: String(next.weightKg != null ? next.weightKg : prev.weightKg || '').trim(),
        heightCm: String(next.heightCm != null ? next.heightCm : prev.heightCm || '').trim(),
        egfr: String(next.egfr != null ? next.egfr : prev.egfr || '').trim(),
        diagnosis: String(next.diagnosis != null ? next.diagnosis : prev.diagnosis || '').trim(),
        vitals: String(next.vitals != null ? next.vitals : prev.vitals || '').trim(),
        flags
      };
      writeJson(ACTIVE_PT_KEY, clean);
      this.syncToCalculators(clean);
      renderSlimHeader();
      renderSlimHeader();
      renderPatientBar();
      if (window.HUB && typeof window.HUB.renderCurrentView === 'function' && VIEW_TO_TAB[_activeView] === 'calcs') {
        try { window.HUB.renderCurrentView(); } catch (e) {}
      }
      return clean;
    },
    clear() {
      writeJson(ACTIVE_PT_KEY, {
        bed: '', age: '', weightKg: '', heightCm: '', egfr: '',
        diagnosis: '', vitals: '',
        flags: { allergyBetaLactam: false, g6pd: false, activeBleed: false, ivCalcium: false }
      });
      if (window.PATIENT_CTX && typeof window.PATIENT_CTX.clear === 'function') {
        try { window.PATIENT_CTX.clear(); } catch (e) {}
      }
      if (window.CRASH_CARD_MODULE && typeof window.CRASH_CARD_MODULE.setWeight === 'function') {
        try { window.CRASH_CARD_MODULE.setWeight(''); } catch (e) {}
      }
      renderSlimHeader();
      renderPatientBar();
      if (window.HUB && typeof window.HUB.renderCurrentView === 'function' && VIEW_TO_TAB[_activeView] === 'calcs') {
        try { window.HUB.renderCurrentView(); } catch (e) {}
      }
    },
    hasData(p) {
      const pt = p || this.get();
      const f = pt.flags || {};
      return !!(pt.bed || pt.age || pt.weightKg || pt.heightCm || pt.egfr || pt.diagnosis || pt.vitals || f.allergyBetaLactam || f.g6pd || f.activeBleed || f.ivCalcium);
    },
    summaryText(p) {
      const pt = p || this.get();
      if (!this.hasData(pt)) return 'No Active Patient — Tap to set Weight, Age, Flags & @Work Beds';
      const parts = [];
      if (pt.bed) parts.push(/^bed/i.test(pt.bed) ? pt.bed : `Bed ${pt.bed}`);
      if (pt.age) parts.push(pt.age);
      if (pt.weightKg) parts.push(`${pt.weightKg} kg`);
      if (pt.egfr) parts.push(`eGFR ${pt.egfr}`);
      if (pt.diagnosis) parts.push(pt.diagnosis);
      const f = pt.flags || {};
      const activeFlags = [];
      if (f.allergyBetaLactam) activeFlags.push('β-Lactam Allergy');
      if (f.g6pd) activeFlags.push('G6PD');
      if (f.activeBleed) activeFlags.push('Bleed');
      if (f.ivCalcium) activeFlags.push('IV Ca²⁺');
      if (activeFlags.length) parts.push(activeFlags.join('/'));
      return parts.join(' · ');
    },
    syncToCalculators(pt) {
      const w = parseFloat(String(pt.weightKg || '').replace(',', '.'));
      const validW = (isFinite(w) && w >= 0.4 && w <= 130) ? String(w) : '';
      let ageVal = '', ageUnit = 'years', ageYearsStr = '';
      const m = String(pt.age || '').match(/([\d.]+)\s*(d|day|days|wk|week|mo|mth|month|months|y|yr|year|years)?/i);
      if (m) {
        ageVal = m[1];
        const num = parseFloat(m[1]);
        const u = (m[2] || 'yr').toLowerCase();
        if (u.startsWith('d')) { ageUnit = 'days'; ageYearsStr = String((num / 365).toFixed(3)); }
        else if (u.startsWith('w')) { ageVal = String(Math.round(num * 7)); ageUnit = 'days'; ageYearsStr = String((num / 52).toFixed(3)); }
        else if (u.startsWith('m')) { ageUnit = 'months'; ageYearsStr = String((num / 12).toFixed(2)); }
        else { ageUnit = 'years'; ageYearsStr = String(num); }
      }
      if (window.PATIENT_CTX && typeof window.PATIENT_CTX.set === 'function') {
        try {
          window.PATIENT_CTX.set('weightKg', validW);
          if (ageVal) { window.PATIENT_CTX.set('ageVal', ageVal); window.PATIENT_CTX.set('ageUnit', ageUnit); }
          if (pt.heightCm) window.PATIENT_CTX.set('heightCm', String(pt.heightCm));
          if (pt.egfr) window.PATIENT_CTX.set('egfr', String(pt.egfr));
          const f = pt.flags || {};
          const cur = (typeof window.PATIENT_CTX.get === 'function') ? window.PATIENT_CTX.get() : {};
          if (typeof window.PATIENT_CTX.toggleFlag === 'function') {
            if (Boolean(cur.penicillinAllergy) !== Boolean(f.allergyBetaLactam)) window.PATIENT_CTX.toggleFlag('penicillinAllergy');
            if (Boolean(cur.g6pd) !== Boolean(f.g6pd)) window.PATIENT_CTX.toggleFlag('g6pd');
            if (Boolean(cur.activeBleed) !== Boolean(f.activeBleed)) window.PATIENT_CTX.toggleFlag('activeBleed');
            if (Boolean(cur.ivCalcium) !== Boolean(f.ivCalcium)) window.PATIENT_CTX.toggleFlag('ivCalcium');
          }
        } catch (e) {}
      }
      if (window.CRASH_CARD_MODULE && typeof window.CRASH_CARD_MODULE.setWeight === 'function') {
        try {
          window.CRASH_CARD_MODULE.setWeight(validW);
          if (ageYearsStr && typeof window.CRASH_CARD_MODULE.setAge === 'function') window.CRASH_CARD_MODULE.setAge(ageYearsStr);
        } catch (e) {}
      }
      if (window.DOSING_CALC && typeof window.DOSING_CALC.syncFromPatient === 'function' && validW) {
        try { window.DOSING_CALC.syncFromPatient({ weightKg: validW, ageVal, ageUnit, heightCm: pt.heightCm, egfr: pt.egfr }); } catch (e) {}
      }
      if (window.FLUIDS_DKA_MODULE && typeof window.FLUIDS_DKA_MODULE.syncFromPatient === 'function' && validW) {
        try { window.FLUIDS_DKA_MODULE.syncFromPatient({ weightKg: validW, heightCm: pt.heightCm }); } catch (e) {}
      }
    }
  };

  function recordStudyResume(viewId, label) {
    if (!viewId || viewId === 'study-hub' || viewId === 'dashboard' || viewId === 'howto-hub') return;
    if (VIEW_TO_TAB[viewId] === 'study' || VIEW_TO_TAB[viewId] === 'howto') {
      writeJson(RESUME_STUDY_KEY, { view: viewId, label: label || viewId, ts: Date.now() });
    }
  }

  function isDark() {
    return document.documentElement.classList.contains('dark') || document.body.classList.contains('dark');
  }

  function toggleTheme() {
    if (window.HUB && typeof window.HUB.toggleDarkMode === 'function') {
      window.HUB.toggleDarkMode();
    } else {
      document.documentElement.classList.toggle('dark');
      document.body.classList.toggle('dark');
    }
    renderSlimHeader();
  }

  function openView(viewId, opts) {
    const prevView = _activeView;
    const preserveScroll = opts && opts.preserveScroll;
    if (viewId === 'howto-hub' || viewId === 'study-hub' || viewId === 'vanwyk-hub' || viewId === 'abg-analyser' || viewId === 'cxr-snap' || viewId === 'ecg-snap') {
      _activeView = viewId;
      renderAllChrome();
      const root = document.getElementById('viewRoot');
      if (root) {
        if ((viewId === 'abg-analyser' || viewId === 'cxr-snap' || viewId === 'ecg-snap') && window.BEDSIDE_ANALYSERS) {
          if (prevView !== viewId) window.BEDSIDE_ANALYSERS.resetOnSwitch(viewId);
          root.innerHTML = viewId === 'abg-analyser' ? window.BEDSIDE_ANALYSERS.renderAbgAnalyser()
            : (viewId === 'cxr-snap' ? window.BEDSIDE_ANALYSERS.renderCxrSnap() : window.BEDSIDE_ANALYSERS.renderEcgSnap());
        } else {
          root.innerHTML = viewId === 'howto-hub' ? renderHowToHub() : (viewId === 'vanwyk-hub' ? renderVanWykHub() : renderStudyHub());
        }
      }
      if (!preserveScroll && prevView !== viewId) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      return;
    }
    if (window.HUB && typeof window.HUB.navigate === 'function') {
      window.HUB.navigate(viewId);
    }
  }

  function openPill(viewId, subKey) {
    _activeSubKey = subKey || '';
    _selectorOpen = false;
    openView(viewId);
    if (viewId === 'fluids-dka' && window.FLUIDS_DKA_MODULE && typeof window.FLUIDS_DKA_MODULE.set === 'function') {
      if (subKey === 'sam') {
        window.FLUIDS_DKA_MODULE.set('tab', 'fluids');
        window.FLUIDS_DKA_MODULE.set('samMode', true);
      } else if (subKey === 'dka') {
        window.FLUIDS_DKA_MODULE.set('samMode', false);
        window.FLUIDS_DKA_MODULE.set('tab', 'dka');
      }
    } else if (viewId === 'dosing-calculator' && window.DOSING_CALC && typeof window.DOSING_CALC.setSubTab === 'function') {
      if (subKey === 'converter') window.DOSING_CALC.setSubTab('converter');
      else if (subKey === 'formulary') window.DOSING_CALC.setSubTab('formulary');
    } else if (viewId === 'procedures' && subKey && window.HUB && typeof window.HUB.setProcMod === 'function') {
      try { window.HUB.setProcMod(subKey); } catch (e) {}
    }
    if (viewId === 'growth-bp' && window.GROWTH_BP_MODULE && typeof window.GROWTH_BP_MODULE.setTab === 'function') {
      if (subKey === 'growth' || subKey === 'bp' || subKey === 'renal') {
        window.GROWTH_BP_MODULE.setTab(subKey);
      }
    }
    renderSubPills();
  }

  function toggleSelector() {
    _selectorOpen = !_selectorOpen;
    renderSubPills();
  }

  function openTab(tabId) {
    const t = TABS.find(x => x.id === tabId);
    if (!t) return;
    openView(t.defaultView);
  }

  function openInCalcs(calcView) {
    const pt = ActivePatient.get();
    ActivePatient.syncToCalculators(pt);
    openView(calcView || 'crash-card');
  }

  // ---- Slim Header ----
  function renderSlimHeader() {
    const main = document.getElementById('mainContent');
    if (!main) return;
    let hdr = document.getElementById('v37SlimHeader');
    if (!hdr) {
      hdr = document.createElement('header');
      hdr.id = 'v37SlimHeader';
      hdr.className = 'no-print';
      main.prepend(hdr);
    }
    const activeTab = VIEW_TO_TAB[_activeView] || 'study';
    const isStudyHome = _activeView === 'study-hub';
    const dark = isDark();
    const pt = ActivePatient.get();
    const hasPt = ActivePatient.hasData(pt);
    const ptChipText = hasPt
      ? [pt.weightKg ? `${pt.weightKg} kg` : '', pt.bed ? (/^bed/i.test(pt.bed) ? pt.bed : `Bed ${pt.bed}`) : '', pt.age || ''].filter(Boolean).slice(0, 2).join(' · ') || 'Active Pt'
      : '+ Set Patient';
    const sunSvg = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>';
    const moonSvg = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    const searchSvg = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';

    hdr.innerHTML = `
      <button type="button" class="v37-brand" onclick="COCKPIT_V37.openTab('study')" aria-label="Mayat Study Hub Home">
        <span class="v37-brand-dot"></span>
        <span>Mayat Study Hub</span>
      </button>
      <nav class="v37-desktop-tabs" aria-label="Primary 5-Tab Navigation">
        ${TABS.map(t => `
          <button type="button" onclick="COCKPIT_V37.openTab('${t.id}')" class="v37-dtab ${activeTab === t.id ? 'active' : ''}" ${t.id === activeTab ? 'aria-current="page"' : ''}>${esc(t.label)}</button>
        `).join('')}
      </nav>
      <div class="v37-header-actions">
        ${isStudyHome ? `<button type="button" class="v415-hdr-pt-chip ${hasPt ? 'has-pt' : ''}" onclick="COCKPIT_V37.openPatientSheet()" aria-label="Set or edit active patient">${esc(ptChipText)}</button>` : ''}
        <button type="button" class="v37-icon-btn" onclick="COCKPIT_V37.toggleTheme()" aria-label="Toggle dark mode" title="Toggle Light / Dark Mode">${dark ? sunSvg : moonSvg}</button>
        ${!isStudyHome ? `<button type="button" class="v37-icon-btn" onclick="COCKPIT_V37.openSearch()" aria-label="Global Search" title="Search across all calculators, notes, uploads & MCQs (⌘K)">${searchSvg}</button>` : ''}
      </div>
    `;
  }

  // ---- Persistent Collapsible Active Patient Bar ----
  function renderPatientBar() {
    const main = document.getElementById('mainContent');
    const hdr = document.getElementById('v37SlimHeader');
    if (!main || !hdr) return;
    let bar = document.getElementById('v37PatientBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'v37PatientBar';
      bar.className = 'no-print';
      bar.setAttribute('role', 'button');
      bar.setAttribute('tabindex', '0');
      bar.onclick = () => openPatientSheet();
      bar.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPatientSheet(); } };
      hdr.insertAdjacentElement('afterend', bar);
    }
    if (_activeView === 'study-hub') {
      bar.style.display = 'none';
      return;
    }
    bar.style.display = 'flex';
    const pt = ActivePatient.get();
    const active = ActivePatient.hasData(pt);
    bar.innerHTML = `
      <div class="v37-pt-summary">
        <span class="v37-pt-pill">${active ? 'Active Patient' : 'Set Patient'}</span>
        <span class="truncate">${esc(ActivePatient.summaryText(pt))}</span>
      </div>
      <span class="v40-accent-link">Edit ⌄</span>
    `;
  }

  // ---- Expandable Dropdown / Accordion Tool Selector (Zero Horizontal Scroll) ----
  function renderSubPills() {
    const main = document.getElementById('mainContent');
    const ptBar = document.getElementById('v37PatientBar');
    if (!main || !ptBar) return;
    let wrap = document.getElementById('v37SubPillRow');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'v37SubPillRow';
      wrap.className = 'no-print';
      ptBar.insertAdjacentElement('afterend', wrap);
    }
    const activeTabId = VIEW_TO_TAB[_activeView] || 'study';
    const tab = TABS.find(t => t.id === activeTabId);
    if (_activeView === 'study-hub' || !tab || !tab.pills || !tab.pills.length) {
      wrap.style.display = 'none';
      wrap.innerHTML = '';
      return;
    }
    wrap.style.display = 'block';
    const isActivePill = (p) => _activeView === p.view && (!p.subKey || _activeSubKey === p.subKey || (!_activeSubKey && (p.subKey === 'dka' || p.subKey === 'growth' || p.subKey === 'formulary' || p.subKey === 'core')));
    const activePill = tab.pills.find(isActivePill) || tab.pills[0];

    wrap.innerHTML = `
      <div class="v37-selector">
        <button type="button" class="v37-selector-toggle" aria-expanded="${_selectorOpen ? 'true' : 'false'}" onclick="COCKPIT_V37.toggleSelector()">
          <span class="v37-selector-active-label">${esc(activePill.label)}</span>
          <span class="v37-selector-badge">${esc(tab.selectorTitle || tab.label)} (${tab.pills.length}) ${_selectorOpen ? '▴' : '▾'}</span>
        </button>
        ${_selectorOpen ? `
          <div class="v37-selector-panel" role="menu" aria-label="${esc(tab.selectorTitle || tab.label)}">
            ${tab.pills.map(p => {
              const act = isActivePill(p);
              return `
                <button type="button" role="menuitem" onclick="COCKPIT_V37.openPill('${p.view}', '${p.subKey || ''}')" class="v37-selector-item ${act ? 'active' : ''}">
                  <div class="v40-min0">
                    <div class="v37-selector-item-title">${esc(p.label)}</div>
                    ${p.desc ? `<div class="v37-selector-item-desc">${esc(p.desc)}</div>` : ''}
                  </div>
                  <span style="font-size:0.74rem;font-weight:800;color:var(--accent-text);flex-shrink:0;">${act ? 'Active' : 'Open →'}</span>
                </button>
              `;
            }).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  // ---- Fixed 5-Tab Bottom Navigation Bar ----
  function renderBottomNav() {
    let nav = document.getElementById('v37BottomNav');
    if (!nav) {
      nav = document.createElement('nav');
      nav.id = 'v37BottomNav';
      nav.setAttribute('aria-label', '5-Tab Clinical Navigation');
      document.body.appendChild(nav);
    }
    const activeTab = VIEW_TO_TAB[_activeView] || 'study';
    nav.innerHTML = TABS.map(t => `
      <button type="button" onclick="COCKPIT_V37.openTab('${t.id}')" class="v37-btab ${activeTab === t.id ? 'active' : ''}" aria-label="${esc(t.label)}" ${t.id === activeTab ? 'aria-current="page"' : ''}>
        ${t.icon}
        <span>${esc(t.label)}</span>
        <span class="v37-btab-ind"></span>
      </button>
    `).join('');
  }

  // ---- Consolidated Active Patient Quick-Edit Sheet (with Height/IBW, eGFR, Flags & @Work Beds) ----
  let _sheetDraftFlags = null;

  function renderPatientSheet() {
    let modal = document.getElementById('v37PatientSheet');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'v37PatientSheet';
      modal.className = 'v37-modal-backdrop hidden';
      modal.onclick = (e) => { if (e.target === modal) closePatientSheet(); };
      document.body.appendChild(modal);
    }
    if (!_sheetOpen) { modal.classList.add('hidden'); return; }
    modal.classList.remove('hidden');
    const pt = ActivePatient.get();
    const f = _sheetDraftFlags || Object.assign({ allergyBetaLactam: false, g6pd: false, activeBleed: false, ivCalcium: false }, pt.flags || {});
    _sheetDraftFlags = f;
    const savedBeds = (window.WARD_BEDS_MODULE && typeof window.WARD_BEDS_MODULE.getBeds === 'function')
      ? (window.WARD_BEDS_MODULE.getBeds() || [])
      : [];

    modal.innerHTML = `
      <div class="v37-sheet" role="dialog" aria-modal="true" aria-label="Edit Active Patient">
        <div class="v37-card-header">
          <div>
            <div style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:var(--accent-text);">Active Patient Context</div>
            <div style="font-size:1rem;font-weight:800;">Single Source for All Calculators &amp; Safety Checks</div>
          </div>
          <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.closePatientSheet()">Close</button>
        </div>
        <div style="padding:16px;overflow-y:auto;" class="space-y-3">
          <div class="v40-grid-2">
            <div>
              <label class="v40-field-label-md">Weight (kg · 0.4–130)</label>
              <input id="v37PtWeight" type="text" inputmode="decimal" step="0.1" min="0.4" max="130" class="v37-input tabular-num" style="text-align:left;" value="${esc(pt.weightKg)}" placeholder="e.g. 9.2" />
            </div>
            <div>
              <label class="v40-field-label-md">Age / PMA</label>
              <input id="v37PtAge" class="v37-input" value="${esc(pt.age)}" placeholder="e.g. 14 mo or 32w" />
            </div>
          </div>
          <div class="v40-grid-2">
            <div>
              <label class="v40-field-label-md">Height / IBW (cm)</label>
              <input id="v37PtHeight" type="text" inputmode="decimal" step="0.5" min="30" max="200" class="v37-input tabular-num" style="text-align:left;" value="${esc(pt.heightCm || '')}" placeholder="Optional" />
            </div>
            <div>
              <label class="v40-field-label-md">eGFR (mL/min/1.73m²)</label>
              <input id="v37PtEgfr" type="text" inputmode="decimal" step="1" min="5" max="200" class="v37-input tabular-num" style="text-align:left;" value="${esc(pt.egfr || '')}" placeholder="Optional" />
            </div>
          </div>
          <div class="v40-grid-2">
            <div>
              <label class="v40-field-label-md">Bed / Location</label>
              <input id="v37PtBed" class="v37-input" value="${esc(pt.bed)}" placeholder="e.g. Bed 4" />
            </div>
            <div>
              <label class="v40-field-label-md">Condition / Diagnosis</label>
              <input id="v37PtDx" class="v37-input" value="${esc(pt.diagnosis)}" placeholder="e.g. DKA, SAM, Sepsis" />
            </div>
          </div>
          <div>
            <label style="display:block;font-size:0.75rem;font-weight:700;color:var(--text-secondary);margin-bottom:6px;">Clinical Safety Flags</label>
            <div class="v40-row-wrap">
              <button type="button" class="v37-flag-chip ${f.allergyBetaLactam ? 'active' : ''}" onclick="COCKPIT_V37.toggleSheetFlag('allergyBetaLactam')">${f.allergyBetaLactam ? '✓ ' : ''}Allergy / β-Lactam</button>
              <button type="button" class="v37-flag-chip ${f.g6pd ? 'active' : ''}" onclick="COCKPIT_V37.toggleSheetFlag('g6pd')">${f.g6pd ? '✓ ' : ''}G6PD</button>
              <button type="button" class="v37-flag-chip ${f.activeBleed ? 'active' : ''}" onclick="COCKPIT_V37.toggleSheetFlag('activeBleed')">${f.activeBleed ? '✓ ' : ''}Active Bleed</button>
              <button type="button" class="v37-flag-chip ${f.ivCalcium ? 'active' : ''}" onclick="COCKPIT_V37.toggleSheetFlag('ivCalcium')">${f.ivCalcium ? '✓ ' : ''}IV Ca²⁺</button>
            </div>
          </div>
          <div>
            <label class="v40-field-label-md">Key Vitals / Labs</label>
            <input id="v37PtVitals" class="v37-input" value="${esc(pt.vitals)}" placeholder="e.g. HR 156, RR 44, SpO2 94%, pH 7.12" />
          </div>
          <div style="padding:10px 12px;border-radius:10px;background:var(--bg-subtle);border:1px solid var(--border-subtle);">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
              <span style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--accent-text);">@Work Beds Quick-Switcher (${savedBeds.length})</span>
              <button type="button" class="v37-btn-ghost" style="min-height:36px;padding:4px 10px;font-size:0.74rem;" onclick="COCKPIT_V37.closePatientSheet(); COCKPIT_V37.openView('ward-rounds');">+ Ward Beds →</button>
            </div>
            ${savedBeds.length ? `
              <div class="v40-row-wrap">
                ${savedBeds.map((b, idx) => `
                  <button type="button" class="v37-btn-ghost" style="min-height:40px;font-size:0.75rem;" onclick="COCKPIT_V37.selectWorkBed(${idx})">${esc(b.label || ('Bed ' + (idx + 1)))}${b.weightKg ? ' · ' + esc(b.weightKg) + ' kg' : ''}</button>
                `).join('')}
              </div>
            ` : '<div class="v40-muted-sm">No saved @Work Beds yet — add beds in the Ward tab to switch here in 1 tap.</div>'}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:6px;">
            <button type="button" class="v37-btn-primary" style="flex:1;" onclick="COCKPIT_V37.savePatientSheet(false)">Save Patient</button>
            <button type="button" class="v37-btn-primary" style="flex:1;background:#0F172A;" onclick="COCKPIT_V37.savePatientSheet(true)">Open in Calcs →</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.clearPatientSheet()">Clear</button>
          </div>
        </div>
      </div>
    `;
  }

  function toggleSheetFlag(flagKey) {
    if (!_sheetDraftFlags) _sheetDraftFlags = Object.assign({ allergyBetaLactam: false, g6pd: false, activeBleed: false, ivCalcium: false }, ActivePatient.get().flags || {});
    _sheetDraftFlags[flagKey] = !_sheetDraftFlags[flagKey];
    renderPatientSheet();
  }

  function selectWorkBed(idx) {
    const beds = (window.WARD_BEDS_MODULE && typeof window.WARD_BEDS_MODULE.getBeds === 'function') ? (window.WARD_BEDS_MODULE.getBeds() || []) : [];
    const b = beds[idx];
    if (!b) return;
    ActivePatient.set({
      bed: b.label || ('Bed ' + (idx + 1)),
      weightKg: b.weightKg || '',
      age: b.age || '',
      diagnosis: b.diagnosis || b.condition || ''
    });
    closePatientSheet();
  }

  function openPatientSheet() { _sheetDraftFlags = null; _sheetOpen = true; renderPatientSheet(); }
  function closePatientSheet() { _sheetOpen = false; _sheetDraftFlags = null; renderPatientSheet(); }
  function savePatientSheet(goCalcs) {
    const pt = ActivePatient.set({
      bed: (document.getElementById('v37PtBed') || {}).value,
      weightKg: (document.getElementById('v37PtWeight') || {}).value,
      age: (document.getElementById('v37PtAge') || {}).value,
      heightCm: (document.getElementById('v37PtHeight') || {}).value,
      egfr: (document.getElementById('v37PtEgfr') || {}).value,
      diagnosis: (document.getElementById('v37PtDx') || {}).value,
      vitals: (document.getElementById('v37PtVitals') || {}).value,
      flags: _sheetDraftFlags || ActivePatient.get().flags
    });
    closePatientSheet();
    if (goCalcs) {
      const dx = (pt.diagnosis || '').toLowerCase();
      if (/sam|malnutrit/.test(dx)) openPill('fluids-dka', 'sam');
      else if (/dka|fluid|dehydrat/.test(dx)) openPill('fluids-dka', 'dka');
      else if (/vent|rds|bronchiol|intubat/.test(dx)) openInCalcs('ventilators');
      else openInCalcs('crash-card');
    }
  }
  function clearPatientSheet() { ActivePatient.clear(); closePatientSheet(); }

  // ---- Dedicated HOW TO Tab (5 Clean Scannable Sections with Collapsible Accordions) ----
  function renderHowToHub() {
    const sections = [
      {
        title: '1. Examine a Patient',
        sub: 'Talley & O’Connor neonatal & paediatric exam steps, Dangor clinical skills, developmental milestones & normal cues.',
        actions: [
          { label: 'Clinical Skills (Dangor)', desc: 'Wits bedside checklists', view: 'clinical-skills' },
          { label: 'How to Approach a Patient', desc: '11-module registrar guide', view: 'bedside-manual' },
          { label: 'Clinical Exam Lab', desc: 'Interactive OSCE signs', view: 'exam-lab' },
          { label: 'Auscultation Sound Lab', desc: 'Heart & lung audio', view: 'sound-lab' }
        ],
        pearls: [
          'General inspection first (work of breathing, perfusion, interaction, nutrition/MUAC) before touching the child.',
          'Always anchor heart rate, respiratory rate, BP centiles, and head circumference (OFC) to exact age-specific norms.'
        ]
      },
      {
        title: '2. ECGs',
        sub: 'Systematic paediatric ECG reading framework, Park’s age-based intervals & axes, arrhythmias, and isolated ECG Snap.',
        actions: [
          { label: 'ECG Snap Reader (Isolated)', desc: 'Upload 12-lead · Park’s norms', view: 'ecg-snap' },
          { label: 'ECG Mastery (0→Pro)', desc: 'Interactive wave & rhythm guide', view: 'ecg' }
        ],
        pearls: [
          'Read systematically: Calibration (25 mm/s, 10 mm/mV) → Rate → Rhythm → P axis → PR → QRS → QTc → Hypertrophy → ST/T.',
          'Upright T wave in V1 after Day 7 until ~8 years suggests RVH until proven otherwise.'
        ]
      },
      {
        title: '3. Chest X-Rays (CXRs)',
        sub: 'Systematic paediatric CXR reading: projection, tubes/lines, thymic sail sign, CTR, infiltrates, TB & RDS/MAS/TTN.',
        actions: [
          { label: 'Paediatric Chest X-Rays (CXR)', desc: 'Systematic CXR · TB · CHD · lines', view: 'procedures', subKey: 'xrays' },
          { label: 'CXR Snap Reader (Isolated)', desc: 'Upload CXR · RDS/MAS/TTN', view: 'cxr-snap' }
        ],
        pearls: [
          'Check rotation (medial clavicles equidistant) and inspiration (≥6 anterior ribs) before calling cardiomegaly.',
          'ETT tip sits mid-trachea (T2–T3); UVC at IVC–RA junction (T8–T9); UAC high tip at T6–T9.'
        ]
      },
      {
        title: '4. Echocardiography',
        sub: 'Paediatric & neonatal bedside echo windows (subcostal, PLAX, PSAX, apical 4-chamber, suprasternal), CHD screening & PDA/PPHN assessment.',
        actions: [
          { label: 'Paediatric & Neonatal Echocardiography', desc: 'Windows · views · CHD & PPHN guide', view: 'procedures', subKey: 'echocardiography' }
        ],
        pearls: [
          'Always begin with subcostal views in neonates/infants to establish abdominal situs, IVC/aorta position, and atrial septum.',
          'Document ductal shunting direction (L→R vs bidirectional vs R→L) and tricuspid regurgitation jet to estimate RVSP/PPHN.'
        ]
      },
      {
        title: '5. Cranial Ultrasound & Neonatal Imaging',
        sub: 'Neonatal cranial ultrasound (IVH/PVL & ACA RI calculator), 17-chapter neonatal imaging guide, and head circumference detective.',
        actions: [
          { label: 'Neonatal Cranial Ultrasound (CUS)', desc: 'CUS windows · IVH grading · RI calc', view: 'procedures', subKey: 'cranial-ultrasound' },
          { label: 'Neonatal Imaging (17-Chapter Guide)', desc: 'Riccabona 10 collapsible modules', view: 'neonatal-imaging' },
          { label: 'Growth & OFC Detective', desc: 'Head circumference trends', view: 'growth-detective' }
        ],
        pearls: [
          'Prioritise radiation-free ultrasound first in children (intussusception target sign, pyloric muscle >3 mm / length >15 mm).',
          'In preterm neonates, combine anterior fontanelle sector/linear views with the mastoid window to visualise posterior fossa haemorrhage.'
        ]
      },
      {
        title: '6. 50 Procedures & APLS (7th Ed)',
        sub: 'Step-by-step procedural checklists (LP, UVC/UAC, IO, chest drain, intubation) and 35 APLS 7e emergency algorithms.',
        actions: [
          { label: '50 Paediatric & Neonatal Procedures', desc: 'Clean inline-expandable list · LP · UVC · IO · ICD', view: 'procedures', subKey: 'bedside-procedures' },
          { label: 'APLS (7th Ed) — 35 Algorithms', desc: 'Resus · choking · anaphylaxis', view: 'apls' }
        ],
        pearls: [
          'Always verify contraindications before LP (raised ICP, focal neurology, coagulopathy, cardiorespiratory instability).'
        ]
      },
      {
        title: '7. ABG Analyser',
        sub: 'Upload ABG thermal printout or enter values manually for HAGMA/NAGMA, Winters’ compensation & SA NDoH STG/PICU recipe.',
        actions: [
          { label: 'Open ABG Analyser (Isolated)', desc: 'Printout upload · Winters’ · STG recipe', view: 'abg-analyser' },
          { label: '7-Step Blood Gas Lab', desc: 'Reference acid-base zones', view: 'blood-gas' }
        ],
        pearls: [
          'Winters’ formula: Expected pCO₂ = (1.5 × HCO₃⁻ + 8) ± 2 mmHg. Measured pCO₂ above expected = respiratory fatigue/failure.',
          'Do NOT give NaHCO₃ routinely in metabolic acidosis unless pH < 6.9 with refractory shock.'
        ]
      }
    ];

    return `
      <div class="space-y-4">
        <div>
          <h1 style="font-size:1.25rem;font-weight:800;color:var(--text-primary);">How To — Practical Clinical Skills &amp; Analysers</h1>
          <p style="font-size:0.82rem;color:var(--text-secondary);">Clean, isolated step-by-step guides and bedside analysers with zero cross-leak.</p>
        </div>
        ${sections.map(sec => `
          <div class="v37-card" style="padding:16px;">
            <div style="padding-bottom:10px;border-bottom:1px solid var(--border-subtle);">
              <div style="font-size:0.96rem;font-weight:800;color:var(--text-primary);">${esc(sec.title)}</div>
              <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:2px;">${esc(sec.sub)}</div>
            </div>
            <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
              ${sec.actions.map(a => `
                <button type="button" onclick="${a.subKey ? `COCKPIT_V37.openPill('${a.view}', '${a.subKey}')` : `COCKPIT_V37.openView('${a.view}')`}"
                  style="display:flex;align-items:center;justify-content:space-between;width:100%;min-height:46px;padding:10px 12px;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-app);text-align:left;cursor:pointer;gap:10px;">
                  <div class="v40-min0">
                    <div style="font-size:0.85rem;font-weight:700;color:var(--text-primary);">${esc(a.label)}</div>
                    <div style="font-size:0.73rem;color:var(--text-secondary);">${esc(a.desc)}</div>
                  </div>
                  <span style="font-size:0.85rem;font-weight:800;color:var(--accent-text);flex-shrink:0;">→</span>
                </button>
              `).join('')}
            </div>
            <details class="v37-disclosure" style="margin:12px -16px -16px;">
              <summary>Show bedside pearls ⌄</summary>
              <div class="v37-disclosure-body space-y-1.5">
                ${sec.pearls.map(p => `<div>• ${esc(p)}</div>`).join('')}
              </div>
            </details>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderVanWykHub() {
    const refEntries = ((window.HUB_REF_LIBRARY && window.HUB_REF_LIBRARY.entries) || [])
      .filter(e => /wyk|rmmch|dka|insulin/i.test((e.title || '') + ' ' + (e.filename || '') + ' ' + (e.author || '')));
    const dbNotes = ((window.HUB_DB && window.HUB_DB.study_notes) || [])
      .filter(n => /dka|insulin|endo/i.test((n.id || '') + ' ' + (n.title || '')));

    return `
      <div class="space-y-4">
        <div class="flex items-center justify-between gap-2">
          <div>
            <div style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--accent-text);">Clinical Notes · Core Library</div>
            <h1 style="font-size:1.25rem;font-weight:800;color:var(--text-primary);">Dr van Wyk’s Clinical Notes &amp; Wits Teaching</h1>
            <p style="font-size:0.82rem;color:var(--text-secondary);">Paediatric DKA, RMMCH 2026 Two-Bag Protocol, clinical insulin kinetics &amp; Wits registrar teaching (separate from Wits MMed Research).</p>
          </div>
          <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('study-hub')">← Study</button>
        </div>

        <div class="v37-card">
          <div class="v37-card-header">
            <div>
              <div style="font-size:0.95rem;font-weight:800;">Interactive Teaching &amp; Bedside DKA Tools</div>
              <div style="font-size:0.78rem;color:var(--text-secondary);">Jump straight into the 2026 RMMCH Protocol, Two-Bag DKA Calculator, or Dr van Wyk’s 2025 Wits Teaching &amp; Quiz.</div>
            </div>
          </div>
          <div style="padding:12px 16px;display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="v37-btn-primary" onclick="COCKPIT_V37.openPill('fluids-dka', 'dka')">Open Fluids &amp; DKA 2-Bag Calculator →</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('mcq-bank')">Endocrinology Part II MCQs</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('chbah-2024')">CHBAH 2024 DKA Protocol</button>
            <button type="button" class="v37-btn-ghost" onclick="if(window.MINDMAP_MODULE)MINDMAP_MODULE.openFromNote('Dr van Wyk: Paediatric DKA & Endocrine Teaching', (window.HUB_DB&&window.HUB_DB.study_notes||[]).filter(n=>/dka|insulin|endo/i.test((n.id||'')+' '+(n.title||''))).map(n=>'# '+n.title+'\n'+(n.content||n.summary||'')).join('\n\n') || '# DKA\n- Hyperglycaemia, ketonaemia, acidosis', 'Dr van Wyk Clinical Notes')">View as Mind Map</button>
          </div>
        </div>

        <div class="v37-card">
          <div class="v37-card-header">
            <div style="font-size:0.92rem;font-weight:800;">Integrated Study Notes (${dbNotes.length})</div>
          </div>
          <div class="divide-y" style="border-color:var(--border-subtle);">
            ${dbNotes.map(n => `
              <button type="button" onclick="if(window.HUB && window.HUB.openMappedResource){window.HUB.openMappedResource('library','endocrinology','${esc(n.id)}',0);}else{COCKPIT_V37.openView('library');}" class="v37-row w-full text-left v40-btn-plain-bottom" >
                <div class="v40-min0">
                  <div style="font-size:0.86rem;font-weight:700;color:var(--text-primary);">${esc(n.title)}</div>
                  <div class="v40-muted-sm">${esc(n.specialty_id || 'Endocrinology & DKA')}</div>
                </div>
                <span class="v40-accent-link">Read →</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="v37-card">
          <div class="v37-card-header">
            <div style="font-size:0.92rem;font-weight:800;">Uploaded Slides, Protocols &amp; PDFs (${refEntries.length})</div>
          </div>
          <div class="divide-y" style="border-color:var(--border-subtle);">
            ${refEntries.map(r => `
              <button type="button" onclick="COCKPIT_V37.openView('ref-library')" class="v37-row w-full text-left v40-btn-plain-bottom" >
                <div class="v40-min0">
                  <div style="font-size:0.85rem;font-weight:700;color:var(--text-primary);">${esc(r.title || r.filename)}</div>
                  <div style="font-size:0.74rem;color:var(--text-secondary);">${esc(r.filename || '')}</div>
                </div>
                <span class="v40-accent-link">Library →</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // ---- Full-Width Reference Chart Modal (Zero Scroll-Jump on Close) ----
  let _activeChartId = null;
  let _chartSavedScrollY = 0;

  function buildChartContent(chartId) {
    if (chartId === 'neurodev') {
      return {
        title: 'Neurodevelopment Milestones & SA Red Flags',
        sub: 'Gross motor, fine motor, speech/language & social milestones (0–60 mo)',
        actionLabel: 'Open Road to Health / Dev →',
        actionView: 'road-to-health',
        html: `
          <div class="cockpit-table-wrap">
            <table class="v37-chart-table">
              <thead><tr><th>Age</th><th>Gross Motor</th><th>Fine Motor / Vision</th><th>Speech &amp; Hearing</th><th>Social</th><th>Red Flag (Refer)</th></tr></thead>
              <tbody>
                <tr><td class="tabular-num" style="text-align:left;">6 wk</td><td>Head lifts 45° prone</td><td>Fixes &amp; follows to midline</td><td>Startles to sound</td><td>Social smile</td><td>No smile by 8 wk</td></tr>
                <tr><td class="tabular-num" style="text-align:left;">3 mo</td><td>Good head control</td><td>Hands to midline, grasps rattle</td><td>Coos &amp; laughs</td><td>Recognises caregiver</td><td>Persistent head lag</td></tr>
                <tr><td class="tabular-num" style="text-align:left;">6 mo</td><td>Rolls, sits with support</td><td>Palmar grasp, transfers hand-to-hand</td><td>Turns to sound, babbles</td><td>Reaches for familiar faces</td><td>Hand preference &lt;12 mo</td></tr>
                <tr><td class="tabular-num" style="text-align:left;">9 mo</td><td>Sits unsupported, crawls</td><td>Immature pincer grasp</td><td>Mama/dada non-specific</td><td>Stranger anxiety, waves</td><td>Not sitting by 9 mo</td></tr>
                <tr><td class="tabular-num" style="text-align:left;">12 mo</td><td>Cruises / stands alone</td><td>Mature pincer, bangs blocks</td><td>1–3 meaningful words</td><td>Drinks cup, points</td><td>No babble/pointing</td></tr>
                <tr><td class="tabular-num" style="text-align:left;">18 mo</td><td>Walks independently</td><td>Tower of 3–4 blocks, scribbles</td><td>10–20 words, 1-step cmd</td><td>Symbolic play, spoon</td><td>Not walking by 18 mo</td></tr>
                <tr><td class="tabular-num" style="text-align:left;">24 mo</td><td>Runs, kicks ball</td><td>Tower of 6 blocks, vertical line</td><td>50+ words, 2-word phrases</td><td>Parallel play</td><td>No 2-word phrases</td></tr>
                <tr><td class="tabular-num" style="text-align:left;">36 mo</td><td>Pedals tricycle, stairs alt</td><td>Copies circle, tower of 9</td><td>3–4 word sentences</td><td>Interactive play, shares</td><td>Unintelligible speech</td></tr>
                <tr><td class="tabular-num" style="text-align:left;">48–60 mo</td><td>Hops, skips</td><td>Copies cross (4y) / triangle (5y)</td><td>Tells stories, counts</td><td>Dresses self, rules play</td><td>Any skill regression (urgent)</td></tr>
              </tbody>
            </table>
          </div>
        `
      };
    }
    if (chartId === 'vitals') {
      const rows = (window.HUB_APLS && Array.isArray(window.HUB_APLS.aideMemoireRows)) ? window.HUB_APLS.aideMemoireRows : [];
      return {
        title: 'Normal Paediatric Vitals & APLS 7e Aide Memoire',
        sub: 'Age-specific RR, HR, SBP, ETT size/depth & defibrillation energy',
        actionLabel: 'Open APLS 7e Algorithms →',
        actionView: 'apls',
        html: `
          <div class="cockpit-table-wrap">
            <table class="v37-chart-table">
              <thead><tr><th>Age</th><th>Wt (kg)</th><th>RR (/min)</th><th>HR (/min)</th><th>SBP (mmHg)</th><th>ETT / Depth</th><th>Defib</th></tr></thead>
              <tbody>
                ${rows.map(r => `
                  <tr>
                    <td><b>${esc(r.age)}</b></td>
                    <td class="tabular-num">${esc(r.wt)}</td>
                    <td class="tabular-num">${esc(r.rr)}</td>
                    <td class="tabular-num">${esc(r.hr)}</td>
                    <td class="tabular-num">${esc(r.sbp)}</td>
                    <td class="tabular-num">${esc(r.ett)}</td>
                    <td class="tabular-num">${esc(r.defib)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `
      };
    }
    if (chartId === 'jaundice') {
      return {
        title: 'Neonatal Jaundice & Phototherapy Thresholds (SA / NICE)',
        sub: 'Total Serum Bilirubin (µmol/L) by gestation & postnatal age — always verify exact gestation curve',
        actionLabel: 'Open NICU Workbench →',
        actionView: 'neonatal-workbench',
        html: `
          <div class="cockpit-table-wrap">
            <table class="v37-chart-table">
              <thead><tr><th>Postnatal Age</th><th>Term ≥38 wk Photo</th><th>Term ≥38 wk Exchange</th><th>35 wk Photo</th><th>30 wk Photo</th></tr></thead>
              <tbody>
                <tr><td>24 hours</td><td class="tabular-num">200 µmol/L</td><td class="tabular-num">300 µmol/L</td><td class="tabular-num">150 µmol/L</td><td class="tabular-num">120 µmol/L</td></tr>
                <tr><td>48 hours</td><td class="tabular-num">250 µmol/L</td><td class="tabular-num">350 µmol/L</td><td class="tabular-num">200 µmol/L</td><td class="tabular-num">160 µmol/L</td></tr>
                <tr><td>72 hours</td><td class="tabular-num">300 µmol/L</td><td class="tabular-num">400 µmol/L</td><td class="tabular-num">250 µmol/L</td><td class="tabular-num">200 µmol/L</td></tr>
                <tr><td>≥96 hours</td><td class="tabular-num">350 µmol/L</td><td class="tabular-num">450 µmol/L</td><td class="tabular-num">300 µmol/L</td><td class="tabular-num">250 µmol/L</td></tr>
              </tbody>
            </table>
          </div>
          <p style="font-size:0.75rem;color:var(--text-secondary);margin-top:10px;"><b>Red flags:</b> Jaundice &lt;24 h (always pathological — haemolysis/sepsis), conjugated fraction &gt;20% (biliary atresia), acute bilirubin encephalopathy (immediate exchange transfusion).</p>
        `
      };
    }
    if (chartId === 'epi') {
      return {
        title: 'South African EPI-SA Immunisation Schedule',
        sub: 'SA NDoH Road to Health Booklet schedule (Birth to 12 years)',
        actionLabel: 'Open Road to Health →',
        actionView: 'road-to-health',
        html: `
          <div class="cockpit-table-wrap">
            <table class="v37-chart-table">
              <thead><tr><th>Age</th><th>Vaccines Given</th><th>Route / Site</th></tr></thead>
              <tbody>
                <tr><td><b>Birth</b></td><td>BCG, OPV (0)</td><td>ID R arm · Oral</td></tr>
                <tr><td><b>6 weeks</b></td><td>OPV (1), RV (1), DTaP-IPV-Hib-HBV (1), PCV (1)</td><td>Oral · IM thighs</td></tr>
                <tr><td><b>10 weeks</b></td><td>DTaP-IPV-Hib-HBV (2)</td><td>IM L thigh</td></tr>
                <tr><td><b>14 weeks</b></td><td>RV (2), DTaP-IPV-Hib-HBV (3), PCV (2)</td><td>Oral · IM thighs</td></tr>
                <tr><td><b>6 months</b></td><td>Measles (1)</td><td>SC L thigh</td></tr>
                <tr><td><b>9 months</b></td><td>PCV (3)</td><td>IM R thigh</td></tr>
                <tr><td><b>12 months</b></td><td>Measles (2)</td><td>SC R arm</td></tr>
                <tr><td><b>18 months</b></td><td>DTaP-IPV-Hib-HBV (4)</td><td>IM L arm</td></tr>
                <tr><td><b>6 &amp; 12 years</b></td><td>Td booster (6y &amp; 12y) · HPV (Grade 5 girls)</td><td>IM deltoid</td></tr>
              </tbody>
            </table>
          </div>
        `
      };
    }
    if (chartId === 'fluids') {
      return {
        title: 'Fluids, DKA & SAM Quick Reference Table',
        sub: 'Holliday-Segar 4-2-1, SAM fluid hard-lock & DKA potassium rules',
        actionLabel: 'Open Fluids & DKA Engine →',
        actionView: 'fluids-dka',
        html: `
          <div class="cockpit-table-wrap">
            <table class="v37-chart-table">
              <thead><tr><th>Scenario</th><th>Rule / Rate</th><th>Critical Guardrail</th></tr></thead>
              <tbody>
                <tr><td><b>Maintenance (4-2-1)</b></td><td class="tabular-num">4 / 2 / 1 mL/kg/h</td><td>First 10 kg ×4, next 10 kg ×2, &gt;20 kg ×1</td></tr>
                <tr><td><b>Septic Shock (Non-SAM)</b></td><td class="tabular-num">10 mL/kg isotonic</td><td>Reassess perfusion/liver/crepitations after each bolus</td></tr>
                <tr><td><b>SAM Shock Hard-Lock</b></td><td class="tabular-num">15 mL/kg over 1 h</td><td>NEVER give 20 mL/kg rapid bolus; use ½ Darrow’s/5% DW or Ringers + 5% DW</td></tr>
                <tr><td><b>DKA Bolus &amp; Fluids</b></td><td class="tabular-num">10 mL/kg 0.9% NaCl</td><td>ISPAD Table 2 caps; 2-Bag system; add 40 mmol/L KCl once K⁺ &lt;5.5 &amp; urine output</td></tr>
                <tr><td><b>Oliguric AKI</b></td><td class="tabular-num">20–30 mL/kg/day</td><td>Insensible allowance + measured output replacement</td></tr>
              </tbody>
            </table>
          </div>
        `
      };
    }
    if (chartId === 'scores') {
      return {
        title: 'Paediatric Bedside Scores (GCS, AVPU, Thomson, PRAM)',
        sub: 'Rapid bedside escalation thresholds',
        actionLabel: 'Open Bedside Scores →',
        actionView: 'bedside-scores',
        html: `
          <div class="cockpit-table-wrap">
            <table class="v37-chart-table">
              <thead><tr><th>Score</th><th>Domain</th><th>Action Threshold</th></tr></thead>
              <tbody>
                <tr><td><b>AVPU</b></td><td>Rapid coma screen</td><td><b>P or U</b> ≈ GCS ≤8 → protect airway</td></tr>
                <tr><td><b>Paed GCS</b></td><td>Eye (4) + Verbal (5) + Motor (6)</td><td class="tabular-num">≤8 intubate · drop ≥2 urgent CT/neuro</td></tr>
                <tr><td><b>Thomson HIE</b></td><td>Neonatal encephalopathy (0–22)</td><td class="tabular-num">≥11 severe · ≥15 high mortality/disability</td></tr>
                <tr><td><b>PRAM (Asthma)</b></td><td>0–12 (scalene, retractions, air entry, wheeze, SpO₂)</td><td class="tabular-num">0–3 mild · 4–7 mod · 8–12 severe (IV MgSO₄)</td></tr>
                <tr><td><b>Westley (Croup)</b></td><td>0–17 (stridor, retractions, air entry, cyanosis, LOC)</td><td class="tabular-num">≥8 severe → neb adrenaline + dexamethasone</td></tr>
              </tbody>
            </table>
          </div>
        `
      };
    }
    if (chartId === 'ecg') {
      return {
        title: 'Paediatric ECG Age-Based Intervals (Park’s)',
        sub: 'Normal HR, PR, QRS, QTc & QRS axis by age',
        actionLabel: 'Open ECG Mastery →',
        actionView: 'ecg',
        html: `
          <div class="cockpit-table-wrap">
            <table class="v37-chart-table">
              <thead><tr><th>Age</th><th>HR (/min)</th><th>QRS Axis</th><th>PR (ms)</th><th>QRS Max (ms)</th></tr></thead>
              <tbody>
                <tr><td>0–7 days</td><td class="tabular-num">95–160</td><td class="tabular-num">+60° to +180°</td><td class="tabular-num">80–160</td><td class="tabular-num">75</td></tr>
                <tr><td>1–12 mo</td><td class="tabular-num">105–180</td><td class="tabular-num">+10° to +125°</td><td class="tabular-num">70–150</td><td class="tabular-num">80</td></tr>
                <tr><td>1–5 yr</td><td class="tabular-num">75–140</td><td class="tabular-num">0° to +110°</td><td class="tabular-num">80–160</td><td class="tabular-num">85</td></tr>
                <tr><td>5–12 yr</td><td class="tabular-num">65–120</td><td class="tabular-num">0° to +110°</td><td class="tabular-num">90–170</td><td class="tabular-num">90</td></tr>
                <tr><td>&gt;12 yr</td><td class="tabular-num">55–100</td><td class="tabular-num">0° to +100°</td><td class="tabular-num">120–200</td><td class="tabular-num">100</td></tr>
              </tbody>
            </table>
          </div>
          <p style="font-size:0.75rem;color:var(--text-secondary);margin-top:10px;"><b>QTc (Bazett):</b> Normal &lt;440 ms (&lt;490 ms in first 6 mo); <b>&gt;460 ms</b> prolonged; <b>&gt;500 ms</b> high Torsades risk. Upright T in V1 after day 7 = RVH until proven otherwise.</p>
        `
      };
    }
    return {
      title: 'Blood Gas & Acid-Base Quick Reference',
      sub: 'Winter’s formula, Anion Gap, Corrected Na⁺ & Delta Ratio',
      actionLabel: 'Open Blood Gas Lab →',
      actionView: 'blood-gas',
      html: `
        <div class="cockpit-table-wrap">
          <table class="v37-chart-table">
            <thead><tr><th>Formula</th><th>Equation (SI)</th><th>Normal / Target</th></tr></thead>
            <tbody>
              <tr><td><b>Anion Gap</b></td><td class="tabular-num">Na⁺ − (Cl⁻ + HCO₃⁻)</td><td class="tabular-num">8–12 mmol/L</td></tr>
              <tr><td><b>Albumin-Corrected AG</b></td><td class="tabular-num">AG + 0.25 × (40 − Alb g/L)</td><td class="tabular-num">8–12 mmol/L</td></tr>
              <tr><td><b>Winter’s (Expected PaCO₂)</b></td><td class="tabular-num">(1.5 × HCO₃⁻ + 8) ± 2 mmHg</td><td>÷ 7.5 for kPa</td></tr>
              <tr><td><b>Corrected Na⁺ (DKA)</b></td><td class="tabular-num">Na⁺ + 0.3 × (Glucose − 5.5)</td><td class="tabular-num">135–145 mmol/L</td></tr>
              <tr><td><b>Effective Osmolality</b></td><td class="tabular-num">2 × Na⁺ + Glucose</td><td class="tabular-num">275–295 mOsm/kg</td></tr>
            </tbody>
          </table>
        </div>
      `
    };
  }

  function renderChartModal() {
    let modal = document.getElementById('v37ChartModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'v37ChartModal';
      modal.className = 'v37-modal-backdrop hidden';
      modal.onclick = (e) => { if (e.target === modal) closeChartModal(); };
      document.body.appendChild(modal);
    }
    if (!_activeChartId) { modal.classList.add('hidden'); return; }
    modal.classList.remove('hidden');
    const c = buildChartContent(_activeChartId);
    modal.innerHTML = `
      <div class="v37-sheet" role="dialog" aria-modal="true" aria-label="${esc(c.title)}" style="max-width:720px;max-height:88vh;">
        <div class="v37-card-header">
          <div class="v40-min0">
            <div style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:var(--accent-text);">Must-Know Reference Chart</div>
            <div style="font-size:1rem;font-weight:800;color:var(--text-primary);">${esc(c.title)}</div>
            <div style="font-size:0.76rem;color:var(--text-secondary);">${esc(c.sub)}</div>
          </div>
          <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.closeChartModal()">Close</button>
        </div>
        <div style="padding:14px 16px;overflow-y:auto;flex:1;">
          ${c.html}
        </div>
        <div style="padding:12px 16px;border-top:1px solid var(--border-subtle);display:flex;justify-content:space-between;gap:8px;">
          <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.closeChartModal()">Back to Study</button>
          <button type="button" class="v37-btn-primary" onclick="COCKPIT_V37.closeChartModal(); COCKPIT_V37.openView('${esc(c.actionView)}');">${esc(c.actionLabel)}</button>
        </div>
      </div>
    `;
  }

  function openChartModal(chartId) {
    _chartSavedScrollY = window.scrollY;
    _activeChartId = chartId;
    renderChartModal();
  }

  function closeChartModal() {
    _activeChartId = null;
    renderChartModal();
    requestAnimationFrame(() => window.scrollTo({ top: _chartSavedScrollY, behavior: 'instant' }));
  }

  // ---- Live Inline Study Hero Search ----
  function handleStudyHeroSearch(val) {
    const box = document.getElementById('v37StudyHeroResults');
    if (!box) return;
    const q = String(val || '').trim();
    if (!q) {
      box.innerHTML = '';
      box.classList.add('hidden');
      return;
    }
    const grouped = (window.SMART_SEARCH && typeof window.SMART_SEARCH.searchGrouped === 'function')
      ? window.SMART_SEARCH.searchGrouped(q)
      : { calculators: [], notesAndUploads: [], howTo: [], wardAndSim: [], mcqs: [] };
    window._v37LastGroupedSearch = grouped;
    const groups = [
      { key: 'notesAndUploads', title: 'Study Notes, Books & Uploads', items: grouped.notesAndUploads || [] },
      { key: 'howTo', title: 'APLS, Exam & Procedures', items: grouped.howTo || [] },
      { key: 'calculators', title: 'Related Calculators', items: grouped.calculators || [] },
      { key: 'wardAndSim', title: 'Ward Checklists', items: grouped.wardAndSim || [] },
      { key: 'mcqs', title: 'Related Part II MCQs', items: grouped.mcqs || [] }
    ].filter(g => g.items.length);
    box.classList.remove('hidden');
    if (!groups.length) {
      box.innerHTML = `<div style="padding:12px;font-size:0.8rem;color:var(--text-muted);text-align:center;">No matches for "${esc(q)}".</div>`;
      return;
    }
    box.innerHTML = groups.map(g => `
      <div style="margin-top:10px;">
        <div style="font-size:0.68rem;font-weight:800;text-transform:uppercase;letter-spacing:0.05em;color:var(--accent-text);margin-bottom:4px;">${esc(g.title)} (${g.items.length})</div>
        <div class="v37-card">
          ${g.items.slice(0, 5).map((it, idx) => `
            <button type="button" onclick="COCKPIT_V37.runSearchHit('${g.key}', ${idx})" class="v37-row w-full text-left v40-btn-plain-bottom" >
              <div class="v40-min0">
                <div style="font-size:0.83rem;font-weight:700;color:var(--text-primary);">${esc(it.title)}</div>
                <div style="font-size:0.73rem;color:var(--text-secondary);">${esc(it.subtitle || '')}</div>
              </div>
              <span style="font-size:0.72rem;font-weight:700;color:var(--accent-text);flex-shrink:0;">Open →</span>
            </button>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  // ---- Dedicated STUDY Tab (v41.5 Clean Mobile Redesign — Zero Scroll Fatigue, 100% Feature Parity) ----
  function setStudySegment(seg) {
    if (seg !== 'charts' && seg !== 'library' && seg !== 'mmed') return;
    _studySegment = seg;
    if (_activeView === 'study-hub') {
      const root = document.getElementById('viewRoot');
      if (root) root.innerHTML = renderStudyHub();
    }
  }

  function toggleStudyFilter() {
    _studyFilterOpen = !_studyFilterOpen;
    const panel = document.getElementById('v415StudySectionsDrawer');
    const btn = document.getElementById('v415StudyFilterBtn');
    if (panel) panel.classList.toggle('hidden', !_studyFilterOpen);
    if (btn) {
      btn.classList.toggle('active', _studyFilterOpen);
      btn.setAttribute('aria-expanded', _studyFilterOpen ? 'true' : 'false');
    }
  }

  function toggleStudyErrors() {
    _studyErrorsOpen = !_studyErrorsOpen;
    const panel = document.getElementById('v415ErrorsDrawer');
    const tile = document.getElementById('v415ErrorsTile');
    if (panel) panel.classList.toggle('hidden', !_studyErrorsOpen);
    if (tile) {
      tile.classList.toggle('is-open', _studyErrorsOpen);
      tile.setAttribute('aria-expanded', _studyErrorsOpen ? 'true' : 'false');
    }
  }

  function miniRingSvg(pct) {
    const r = 8;
    const c = 2 * Math.PI * r;
    const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
    const offset = c - (clamped / 100) * c;
    return `<svg class="v415-ring" viewBox="0 0 20 20" aria-hidden="true"><circle class="v415-ring-track" cx="10" cy="10" r="${r}"/><circle class="v415-ring-fill" cx="10" cy="10" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"/></svg>`;
  }

  function renderStudyHub() {
    const resume = readJson(RESUME_STUDY_KEY, null) || { view: 'stg-eml', label: 'STG & EML' };
    const refCount = (window.HUB_REF_LIBRARY && window.HUB_REF_LIBRARY.entries) ? window.HUB_REF_LIBRARY.entries.length : 133;
    const nTotal = (window.HUB_NELSON_8E && window.HUB_NELSON_8E.meta && window.HUB_NELSON_8E.meta.chaptersCount) ? window.HUB_NELSON_8E.meta.chaptersCount : 204;

    const nStudied = readJson('mayat_nelson_studied_v12_8', {});
    const nStudiedCnt = Object.keys(nStudied).filter(k => nStudied[k]).length;
    const nQuiz = readJson('mayat_nelson_quiz_v12_6', {});
    const nQuizAns = Object.keys(nQuiz).length;
    const neoDone = readJson('mayat_neo_done_v1', {});
    const neoCnt = Object.keys(neoDone).filter(k => neoDone[k]).length;
    const reflections = readJson(REFLECTIONS_KEY, []);

    const nPct = Math.round((nStudiedCnt / nTotal) * 100);
    const qPct = Math.round((nQuizAns / 130) * 100);
    const neoPct = Math.min(100, Math.round((neoCnt / 20) * 100));
    const errPct = Math.min(100, reflections.length * 10);

    const studyTabObj = TABS.find(t => t.id === 'study');
    const studyPills = (studyTabObj && studyTabObj.pills) || [];

    // Crisp 18px teal line icons
    const ic = {
      search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
      sliders: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="var(--bg-surface)"/><circle cx="15" cy="17" r="2.2" fill="var(--bg-surface)"/></svg>',
      bookmark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
      loop: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" stroke-width="2.2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>',
      mcq: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
      srs: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="4" width="12" height="14" rx="2"/><path d="M4 8v10a2 2 0 0 0 2 2h10"/></svg>',
      pulse: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="2 12 6 12 9 4 14 20 17 12 22 12"/></svg>',
      brain: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.5 2a3.5 3.5 0 0 0-3.2 4.9A3.5 3.5 0 0 0 4 10.5 3.5 3.5 0 0 0 6.5 14a3.5 3.5 0 0 0 5.5 2.8V2z"/><path d="M14.5 2a3.5 3.5 0 0 1 3.2 4.9A3.5 3.5 0 0 1 20 10.5a3.5 3.5 0 0 1-2.5 3.5 3.5 3.5 0 0 1-5.5 2.8V2z"/></svg>',
      vitals: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="2 12 6 12 9 5 14 19 17 12 22 12"/></svg>',
      growth: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 16c3-1 6-4 10-10"/></svg>',
      bp: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 12l4-4"/><circle cx="12" cy="12" r="1.5"/></svg>',
      sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2"/></svg>',
      syringe: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2l4 4"/><path d="M17 7l3-3"/><path d="M19 9L8.7 19.3a1 1 0 0 1-.7.3H4v-4a1 1 0 0 1 .3-.7L15 5"/><path d="M9 11l4 4"/></svg>',
      shield: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      drop: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
      eye: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
      flask: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6m-5 0v6l-4.5 9A2 2 0 0 0 7.3 21h9.4a2 2 0 0 0 1.8-3L14 9V3"/></svg>',
      book: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      stethoscope: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>',
      map: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><circle cx="4" cy="6" r="2"/><circle cx="20" cy="6" r="2"/><circle cx="20" cy="18" r="2"/><line x1="6" y1="7" x2="9.5" y2="10"/><line x1="18" y1="7" x2="14.5" y2="10"/><line x1="18" y1="17" x2="14.5" y2="14"/></svg>',
      list: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
      grad: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
      chart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
      check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'
    };

    const chartCards = [
      { title: 'Neurodevelopment', sub: 'Milestones & reflexes', icon: ic.brain, action: "COCKPIT_V37.openChartModal('neurodev')" },
      { title: 'Normal Vitals', sub: 'Paediatric references', icon: ic.vitals, action: "COCKPIT_V37.openChartModal('vitals')" },
      { title: 'Growth & Z-Scores', sub: 'WHO percentiles & RTHB', icon: ic.growth, action: "COCKPIT_V37.openView('road-to-health')" },
      { title: 'BP Centiles', sub: 'Age & height thresholds', icon: ic.bp, action: "COCKPIT_V37.openPill('growth-bp', 'bp')" },
      { title: 'Phototherapy', sub: 'Bilirubin nomograms', icon: ic.sun, action: "COCKPIT_V37.openChartModal('jaundice')" },
      { title: 'SA EPI Vaccines', sub: 'National schedule', icon: ic.syringe, action: "COCKPIT_V37.openChartModal('epi')" },
      { title: 'HIV & TB Bands', sub: 'SA 2026 ART & TB', icon: ic.shield, action: "COCKPIT_V37.openView('hiv-tb')" },
      { title: 'Fluids, DKA & SAM', sub: '4-2-1 · SAM 15 mL/kg', icon: ic.drop, action: "COCKPIT_V37.openChartModal('fluids')" },
      { title: 'GCS, AVPU & Thomson', sub: 'Coma, HIE & PRAM', icon: ic.eye, action: "COCKPIT_V37.openChartModal('scores')" },
      { title: 'ECG Age Intervals', sub: 'Park’s HR, PR & QTc', icon: ic.vitals, action: "COCKPIT_V37.openChartModal('ecg')" },
      { title: 'Blood Gas & ABG', sub: 'Winter’s · AG · Corr Na⁺', icon: ic.flask, action: "COCKPIT_V37.openChartModal('bloodgas')" }
    ];

    const big4Refs = [
      { tag: 'SA National', title: 'SA STG & EML', sub: 'Jul 2026 · PHC Apps', primary: true, action: "COCKPIT_V37.openView('stg-eml')" },
      { tag: 'Hospital', title: 'Bara (CHBAH) 2024', sub: 'Paeds & NICU protocols', primary: false, action: "COCKPIT_V37.openView('chbah-2024')" },
      { tag: 'Textbook', title: 'Nelson’s 8th Ed', sub: `26 sec · ${nTotal} chapters`, primary: false, action: "COCKPIT_V37.openView('nelson-7e')" },
      { tag: 'NICU', title: 'Gomella’s Neonatology', sub: 'SA STG Ch. 19 · NICU', primary: false, action: "COCKPIT_V37.openView('neonatal-workbench')" }
    ];

    const libraryDirectory = [
      { tag: 'Primary Care', title: 'PHC Paeds 2024', sub: 'Bites, skin & ENT', icon: ic.shield, action: "COCKPIT_V37.openView('phc-paeds-2024')" },
      { tag: 'Wits Teaching', title: 'Dr van Wyk’s Notes', sub: 'DKA & endocrine', icon: ic.book, action: "COCKPIT_V37.openView('vanwyk-hub')" },
      { tag: 'Exam & OSCE', title: 'Dangor Clinical Skills', sub: 'Bedside exam guide', icon: ic.stethoscope, action: "COCKPIT_V37.openView('clinical-skills')" },
      { tag: 'Core Notes', title: 'Study Notes Library', sub: 'Registrar summaries', icon: ic.list, action: "COCKPIT_V37.openView('library')" },
      { tag: 'Visual', title: 'Visual Mind Maps', sub: 'Interactive maps', icon: ic.map, action: "COCKPIT_V37.openView('mindmap')" },
      { tag: 'Reasoning', title: 'HOD DDx Framework', sub: 'Symptom differentials', icon: ic.brain, action: "COCKPIT_V37.openView('ddx-framework')" },
      { tag: 'Active Recall', title: 'Flashcards · OSCE', sub: 'SRS & ward stations', icon: ic.srs, action: "COCKPIT_V37.openView('flashcards')" },
      { tag: 'Full Index', title: `Master Library (${refCount})`, sub: 'All books & PDFs', icon: ic.book, action: "COCKPIT_V37.openView('ref-library')" }
    ];

    const renderShelfBrowser = () => {
      const entries = (window.HUB_REF_LIBRARY && window.HUB_REF_LIBRARY.entries) || [];
      const classifyShelf = (e) => {
        const raw = (e.category || (Array.isArray(e.topics) && e.topics[0] && e.topics[0].label) || '').toLowerCase();
        const title = ((e.title || '') + ' ' + (e.filename || '') + ' ' + (e.author || '')).toLowerCase();
        const txt = raw + ' ' + title;
        if (txt.includes('apls') || txt.includes('crash') || txt.includes('etat') || txt.includes('emergency') || txt.includes('resus')) return 'Emergency, APLS & Resuscitation';
        if (txt.includes('stg') || txt.includes('eml') || txt.includes('phc') || txt.includes('ndoh') || txt.includes('dosing')) return 'SA NDoH STG, EML & Dosing Guidelines';
        if (txt.includes('chbah') || txt.includes('bara') || txt.includes('rmmch')) return 'CHBAH (Bara) & SA Hospital Protocols';
        if (txt.includes('neonat') || txt.includes('nicu') || txt.includes('sono') || txt.includes('cranial') || txt.includes('gomella')) return 'Neonatology & NICU';
        if (txt.includes('pulmon') || txt.includes('bronchio') || txt.includes('asthma') || txt.includes('ventilat') || txt.includes('picu') || txt.includes('critical care') || txt.includes('blood gas')) return 'Pulmonology, PICU & Ventilation';
        if (txt.includes('cardio') || txt.includes('ecg') || txt.includes('parks')) return 'Cardiology & ECGs';
        if (txt.includes('endocrin') || txt.includes('dka') || txt.includes('fluid') || txt.includes('diabet') || txt.includes('wyk')) return 'Endocrinology, Fluids & DKA';
        if (txt.includes('hiv') || txt.includes('tb') || txt.includes('infect') || txt.includes('meningitis') || txt.includes('exanthem') || txt.includes('ebv') || txt.includes('pep')) return 'Infectious Diseases, HIV & TB';
        if (txt.includes('gastro') || txt.includes('liver') || txt.includes('palf') || txt.includes('hepat') || txt.includes('nutrition') || txt.includes('sam')) return 'Gastroenterology, Hepatology & Nutrition';
        if (txt.includes('neuro') || txt.includes('psych') || txt.includes('develop')) return 'Neurology, Neurodevelopment & Psychiatry';
        if (txt.includes('exam') || txt.includes('talley') || txt.includes('dangor') || txt.includes('osce') || txt.includes('procedure') || txt.includes('approach') || txt.includes('ddx')) return 'Clinical Examination, OSCE & Procedures';
        if (txt.includes('nelson') || txt.includes('coovadia') || txt.includes('textbook') || txt.includes('study notes') || txt.includes('mcq') || txt.includes('subspecialt') || txt.includes('nephro') || txt.includes('haemat') || txt.includes('allergy') || txt.includes('rheum') || txt.includes('ortho') || txt.includes('social') || txt.includes('biostat') || txt.includes('ambulatory')) return 'Core Textbooks, Subspecialties & Study Notes';
        return 'General Reference & Clinical Guides';
      };
      const byCat = {};
      entries.forEach(e => { const c = classifyShelf(e); (byCat[c] = byCat[c] || []).push(e); });
      return Object.keys(byCat).sort().map(cat => `
        <div style="border:1px solid var(--border-subtle);border-radius:10px;background:var(--bg-surface);overflow:hidden;">
          <button type="button" onclick="COCKPIT_V37.toggleAccordion(this)" aria-expanded="false" class="w-full min-h-[44px] px-3 py-2.5 text-left flex items-center justify-between gap-2 v40-btn-plain">
            <span style="font-weight:700;font-size:0.8rem;color:var(--text-primary);">${esc(cat)}</span>
            <span class="tabular-num" style="font-size:0.72rem;color:var(--accent-text);background:var(--accent-soft);padding:2px 8px;border-radius:999px;flex-shrink:0;">${byCat[cat].length}</span>
          </button>
          <div class="hidden px-3 pb-2.5 divide-y" style="border-top:1px solid var(--border-subtle);border-color:var(--border-subtle);">
            ${byCat[cat].map(it => {
              const targetView = (Array.isArray(it.topics) && it.topics[0] && it.topics[0].view) ? it.topics[0].view : 'ref-library';
              return `<button type="button" onclick="COCKPIT_V37.openView('${esc(targetView)}')" class="w-full text-left py-2.5 min-h-[44px] flex items-center justify-between gap-2 text-xs hover:opacity-80 v40-btn-plain">
                <span><b style="color:var(--text-primary);">${esc(it.title || it.filename)}</b>${it.author ? '<span style="color:var(--text-muted);"> · ' + esc(it.author) + '</span>' : ''}</span>
                <span style="color:var(--accent-text);font-weight:700;white-space:nowrap;">Open →</span>
              </button>`;
            }).join('')}
          </div>
        </div>
      `).join('');
    };

    const renderTabPanel = () => {
      if (_studySegment === 'library') {
        return `
          <div class="space-y-3" role="tabpanel" aria-label="Library Resources">
            <!-- Core Big 4 Quick-Access Buttons -->
            <div class="v415-big4-grid">
              ${big4Refs.map(b => `
                <button type="button" onclick="${b.action}" class="v415-big4-btn ${b.primary ? 'is-primary' : ''}">
                  <span class="v415-big4-tag">${esc(b.tag)}</span>
                  <div>
                    <div class="v415-big4-title">${esc(b.title)}</div>
                    <div class="v415-big4-sub">${esc(b.sub)}</div>
                  </div>
                </button>
              `).join('')}
            </div>

            <!-- Uniform 2-Column Directory Grid -->
            <div class="v415-grid-2">
              ${libraryDirectory.map(item => `
                <button type="button" onclick="${item.action}" class="v415-chart-card">
                  <span class="v415-card-icon">${item.icon}</span>
                  <div class="v415-card-body">
                    <span class="v415-cat-tag">${esc(item.tag)}</span>
                    <div class="v415-card-title">${esc(item.title)}</div>
                    <div class="v415-card-sub">${esc(item.sub)}</div>
                  </div>
                </button>
              `).join('')}
            </div>

            <!-- Full-Width Browse All 133 Indexed Books, Guidelines & PDFs -->
            <div class="v415-browse-all-wrap">
              <button type="button" onclick="COCKPIT_V37.toggleAccordion(this)" aria-expanded="false" class="v415-browse-all-btn">
                <span>Browse All ${refCount} Indexed Books, Guidelines &amp; PDFs</span>
                <span data-chev="1" style="font-size:0.9rem;">▾</span>
              </button>
              <div class="hidden p-3 space-y-2" style="background:var(--bg-app);border-top:1px solid var(--border-subtle);">
                ${renderShelfBrowser()}
              </div>
            </div>
          </div>
        `;
      }

      if (_studySegment === 'mmed') {
        return `
          <div class="space-y-3" role="tabpanel" aria-label="MMed Research">
            <button type="button" onclick="COCKPIT_V37.openView('wits-mmed')" class="v415-apls-banner">
              <div style="display:flex;align-items:center;gap:12px;min-width:0;position:relative;z-index:1;">
                <span class="v415-apls-icon">${ic.grad}</span>
                <div style="min-width:0;">
                  <div class="v415-apls-title">Wits MMed Research Hub</div>
                  <div class="v415-apls-sub">Protocol builder · HREC ethics · Dissertation prep</div>
                </div>
              </div>
              <span style="font-size:1.1rem;font-weight:700;opacity:0.9;position:relative;z-index:1;">›</span>
            </button>

            <div class="v415-grid-2">
              <button type="button" onclick="COCKPIT_V37.openView('biostats-ebm')" class="v415-chart-card">
                <span class="v415-card-icon">${ic.chart}</span>
                <div class="v415-card-body">
                  <span class="v415-cat-tag">Biostats</span>
                  <div class="v415-card-title">Biostatistics &amp; EBM</div>
                  <div class="v415-card-sub">Sample size, tests &amp; NNT</div>
                </div>
              </button>
              <button type="button" onclick="COCKPIT_V37.openView('wits-mmed')" class="v415-chart-card">
                <span class="v415-card-icon">${ic.check}</span>
                <div class="v415-card-body">
                  <span class="v415-cat-tag">Ethics</span>
                  <div class="v415-card-title">HREC Checklists</div>
                  <div class="v415-card-sub">Wits HREC &amp; consent</div>
                </div>
              </button>
              <button type="button" onclick="COCKPIT_V37.openView('high-yield')" class="v415-chart-card">
                <span class="v415-card-icon">${ic.book}</span>
                <div class="v415-card-body">
                  <span class="v415-cat-tag">FC Paed</span>
                  <div class="v415-card-title">Wits High-Yield</div>
                  <div class="v415-card-sub">Exam &amp; research pearls</div>
                </div>
              </button>
              <button type="button" onclick="COCKPIT_V37.openView('wits-mmed')" class="v415-chart-card">
                <span class="v415-card-icon">${ic.list}</span>
                <div class="v415-card-body">
                  <span class="v415-cat-tag">Writing</span>
                  <div class="v415-card-title">Dissertation Prep</div>
                  <div class="v415-card-sub">Submissible manuscript</div>
                </div>
              </button>
            </div>

            <div class="v415-loop-card">
              <div style="font-size:0.86rem;font-weight:800;color:var(--text-primary);">MMed Protocol Milestones</div>
              <div class="v415-mmed-steps">
                <div class="v415-mmed-step"><b>1. PICO Framing</b>Research question &amp; aims</div>
                <div class="v415-mmed-step"><b>2. Lit Review</b>PubMed &amp; SA context</div>
                <div class="v415-mmed-step"><b>3. Wits HREC</b>Ethics &amp; hospital approval</div>
                <div class="v415-mmed-step"><b>4. REDCap</b>Data capture &amp; cleaning</div>
                <div class="v415-mmed-step"><b>5. Biostats</b>Parametric &amp; regression</div>
                <div class="v415-mmed-step"><b>6. Manuscript</b>Submissible paper &amp; viva</div>
              </div>
            </div>
          </div>
        `;
      }

      // Default Tab 1: Clinical Charts (12)
      return `
        <div class="space-y-3" role="tabpanel" aria-label="Clinical Charts">
          <!-- Full-Width Dark Teal Priority Banner: APLS Emergency Algorithms -->
          <button type="button" onclick="COCKPIT_V37.openView('apls')" class="v415-apls-banner">
            <svg class="v415-apls-wave" viewBox="0 0 200 70" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path d="M0 38 H36 L44 38 L52 14 L60 58 L68 28 L74 38 H112 L120 38 L128 18 L136 54 L144 30 L150 38 H200"/>
            </svg>
            <div style="display:flex;align-items:center;gap:12px;min-width:0;position:relative;z-index:1;">
              <span class="v415-apls-icon">${ic.pulse}</span>
              <div style="min-width:0;">
                <div class="v415-apls-title">APLS Emergency Algorithms</div>
                <div class="v415-apls-sub">· 35 protocols</div>
              </div>
            </div>
            <span style="font-size:1.15rem;font-weight:700;opacity:0.9;position:relative;z-index:1;">›</span>
          </button>

          <!-- Remaining 11 Charts in Uniform 2-Column White Icon Cards -->
          <div class="v415-grid-2">
            ${chartCards.map(c => `
              <button type="button" onclick="${c.action}" class="v415-chart-card">
                <span class="v415-card-icon">${c.icon}</span>
                <div class="v415-card-body">
                  <div class="v415-card-title">${esc(c.title)}</div>
                  <div class="v415-card-sub">${esc(c.sub)}</div>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    };

    return `
      <div class="v415-study-root">
        <!-- 1. UNIFIED ROUNDED SEARCH BAR + FILTER DRAWER -->
        <section aria-label="Study Search">
          <div class="v415-search-shell">
            <span class="v415-search-icon" aria-hidden="true">${ic.search}</span>
            <input id="v37StudyHeroSearch" type="search" class="v415-search-input"
              placeholder="Search DKA, jaundice, STG, ${refCount} PDFs..."
              aria-label="Search Study Hub"
              oninput="COCKPIT_V37.handleStudyHeroSearch(this.value)" />
            <button id="v415StudyFilterBtn" type="button" class="v415-filter-btn ${_studyFilterOpen ? 'active' : ''}"
              onclick="COCKPIT_V37.toggleStudyFilter()"
              aria-label="Browse all study sections" aria-expanded="${_studyFilterOpen ? 'true' : 'false'}"
              title="All Study Sections (${studyPills.length})">
              ${ic.sliders}
            </button>
          </div>

          <div id="v415StudySectionsDrawer" class="v415-sections-drawer ${_studyFilterOpen ? '' : 'hidden'}" role="menu" aria-label="All Study Sections">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding:0 4px;">
              <span style="font-size:0.72rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:var(--accent-text);">All Study Sections (${studyPills.length})</span>
              <button type="button" onclick="COCKPIT_V37.toggleStudyFilter()" style="font-size:0.74rem;font-weight:700;color:var(--text-secondary);background:none;border:none;cursor:pointer;min-height:32px;padding:0 6px;">Close</button>
            </div>
            <div class="v415-sections-grid">
              ${studyPills.map(p => `
                <button type="button" role="menuitem" onclick="COCKPIT_V37.openPill('${p.view}', '${p.subKey || ''}')" class="v37-selector-item ${p.view === 'study-hub' ? 'active' : ''}">
                  <div class="v40-min0">
                    <div class="v37-selector-item-title">${esc(p.label)}</div>
                    ${p.desc ? `<div class="v37-selector-item-desc">${esc(p.desc)}</div>` : ''}
                  </div>
                  <span style="font-size:0.72rem;font-weight:800;color:var(--accent-text);flex-shrink:0;">Open →</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div id="v37StudyHeroResults" class="hidden"></div>
        </section>

        <!-- 2. SLIM SINGLE-LINE CONTINUE STRIP -->
        <button type="button" class="v415-continue-strip" onclick="COCKPIT_V37.openView('${esc(resume.view)}')">
          <span class="v415-continue-left">
            ${ic.bookmark}
            <span class="truncate">Continue: <strong>${esc(resume.label)}</strong></span>
          </span>
          <span class="v415-continue-cta">Resume →</span>
        </button>

        <!-- 3. COMPACT LEARNING LOOP SUMMARY CARD -->
        <section class="v415-loop-card" aria-label="Learning Loop">
          <div class="v415-loop-head">
            <div class="v415-loop-title">${ic.loop}<span>Learning Loop</span></div>
          </div>

          <div class="v415-loop-grid">
            <button type="button" onclick="COCKPIT_V37.openView('nelson-7e')" class="v415-loop-metric" title="Nelson 8th Edition Chapters Studied">
              <span class="v415-loop-mlabel">Nelson 8e</span>
              <div class="v415-loop-mrow">
                <span class="v415-loop-mval">${nStudiedCnt}/${nTotal}</span>
                ${miniRingSvg(nPct)}
              </div>
            </button>
            <button type="button" onclick="COCKPIT_V37.openView('nelson-7e')" class="v415-loop-metric" title="Nelson 8th Edition Section Quizzes">
              <span class="v415-loop-mlabel">Quizzes</span>
              <div class="v415-loop-mrow">
                <span class="v415-loop-mval">${nQuizAns}/130</span>
                ${miniRingSvg(qPct)}
              </div>
            </button>
            <button type="button" onclick="COCKPIT_V37.openView('neonatal-workbench')" class="v415-loop-metric" title="Neonatology Units Completed">
              <span class="v415-loop-mlabel">Neonates</span>
              <div class="v415-loop-mrow">
                <span class="v415-loop-mval">${neoCnt}</span>
                ${miniRingSvg(neoPct)}
              </div>
            </button>
            <button id="v415ErrorsTile" type="button" onclick="COCKPIT_V37.toggleStudyErrors()" aria-expanded="${_studyErrorsOpen ? 'true' : 'false'}" class="v415-loop-metric ${_studyErrorsOpen ? 'is-open' : ''}" title="Open Error Analysis & Study Reflection Log">
              <span class="v415-loop-mlabel">Errors</span>
              <div class="v415-loop-mrow">
                <span class="v415-loop-mval">${reflections.length}</span>
                ${miniRingSvg(errPct)}
              </div>
            </button>
          </div>

          <div class="v415-loop-actions">
            <button type="button" class="v415-btn-solid" onclick="COCKPIT_V37.openView('mcq-bank')">${ic.mcq}<span>Practice MCQs</span></button>
            <button type="button" class="v415-btn-outline" onclick="COCKPIT_V37.openView('flashcards')">${ic.srs}<span>SRS Recall</span></button>
          </div>

          <!-- Collapsible Error Analysis & Study Reflection Log (Toggled by Tapping Errors) -->
          <div id="v415ErrorsDrawer" class="${_studyErrorsOpen ? '' : 'hidden'} pt-3 space-y-3" style="border-top:1px solid var(--border-subtle);">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span style="font-size:0.78rem;font-weight:800;color:var(--accent-text);">Error Analysis &amp; Study Reflection Log (${reflections.length})</span>
              <button type="button" onclick="COCKPIT_V37.toggleStudyErrors()" style="font-size:0.74rem;font-weight:700;color:var(--text-secondary);background:none;border:none;cursor:pointer;min-height:32px;padding:0 6px;">Hide ▴</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input id="v41RefTopic" type="text" maxlength="120" placeholder="Topic (e.g. DKA K+ replacement, Nelson Ch. 171)" class="v41-input" aria-label="Reflection topic" />
              <select id="v41RefType" class="v41-input" aria-label="Error category">
                <option value="Knowledge Gap">Knowledge Gap</option>
                <option value="SA STG vs US Difference">SA STG vs US Difference</option>
                <option value="Calculation / Dose Trap">Calculation / Dose Trap</option>
                <option value="Misread Stem / Exam Technique">Misread Stem / Exam Technique</option>
              </select>
              <button type="button" class="v37-btn-primary" onclick="COCKPIT_V37.addReflection()">Save Reflection</button>
            </div>
            <textarea id="v41RefNote" rows="2" maxlength="400" placeholder="Key takeaway or rule to remember next time..." class="v41-input w-full" aria-label="Reflection takeaway"></textarea>
            <div id="v41RefFeedback" class="text-xs font-semibold" style="color:var(--accent-text);"></div>
            ${reflections.length ? `
              <div class="space-y-2 max-h-60 overflow-y-auto">
                ${reflections.slice(0, 15).map(r => `
                  <div class="v41-reflection-box">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                      <div>
                        <span class="v41-ref-badge">${esc(r.type)}</span>
                        <strong style="font-size:0.8rem;color:var(--text-primary);margin-left:6px;">${esc(r.topic)}</strong>
                        <span style="font-size:0.7rem;color:var(--text-muted);margin-left:6px;">${esc(r.date)}</span>
                      </div>
                      <button type="button" aria-label="Remove reflection" onclick="COCKPIT_V37.removeReflection('${esc(r.id)}')" style="font-size:0.72rem;color:var(--text-muted);min-height:32px;padding:2px 8px;border-radius:6px;border:1px solid var(--border-subtle);background:transparent;cursor:pointer;">Remove</button>
                    </div>
                    <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;line-height:1.45;">${esc(r.note)}</div>
                  </div>
                `).join('')}
              </div>
            ` : '<p style="font-size:0.76rem;color:var(--text-secondary);">No reflections logged yet. After missing an MCQ or reviewing a difficult ward case, log the error type and 1-sentence takeaway here for targeted revision.</p>'}
          </div>
        </section>

        <!-- 4. STICKY 3-TAB SEGMENTED CONTROL -->
        <div class="v415-seg-sticky">
          <div class="v415-seg-bar" role="tablist" aria-label="Study Hub Sections">
            <button type="button" role="tab" aria-selected="${_studySegment === 'charts' ? 'true' : 'false'}" class="v415-seg-btn ${_studySegment === 'charts' ? 'active' : ''}" onclick="COCKPIT_V37.setStudySegment('charts')">Clinical Charts (12)</button>
            <button type="button" role="tab" aria-selected="${_studySegment === 'library' ? 'true' : 'false'}" class="v415-seg-btn ${_studySegment === 'library' ? 'active' : ''}" onclick="COCKPIT_V37.setStudySegment('library')">Library (${refCount})</button>
            <button type="button" role="tab" aria-selected="${_studySegment === 'mmed' ? 'true' : 'false'}" class="v415-seg-btn ${_studySegment === 'mmed' ? 'active' : ''}" onclick="COCKPIT_V37.setStudySegment('mmed')">MMed Research</button>
          </div>
        </div>

        <!-- 5. ACTIVE SEGMENT PANEL -->
        ${renderTabPanel()}
      </div>
    `;
  }

  // ---- Global Cross-Hub Grouped Search Modal ----
  function renderSearchModal() {
    let modal = document.getElementById('v37SearchModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'v37SearchModal';
      modal.className = 'v37-modal-backdrop hidden';
      modal.onclick = (e) => { if (e.target === modal) closeSearch(); };
      document.body.appendChild(modal);
    }
    if (!_searchOpen) { modal.classList.add('hidden'); return; }
    modal.classList.remove('hidden');

    const grouped = (window.SMART_SEARCH && typeof window.SMART_SEARCH.searchGrouped === 'function')
      ? window.SMART_SEARCH.searchGrouped(_searchQuery)
      : { calculators: [], notesAndUploads: [], howTo: [], mcqs: [] };

    const groups = [
      { key: 'calculators', title: 'Calculators & Presets', items: grouped.calculators || [] },
      { key: 'notesAndUploads', title: 'Study Library, Books & All Uploads', items: grouped.notesAndUploads || [] },
      { key: 'howTo', title: 'How To / Practical Skills', items: grouped.howTo || [] },
      { key: 'wardAndSim', title: 'Ward & Simulator', items: grouped.wardAndSim || [] },
      { key: 'mcqs', title: 'MCQs (FC Paed(SA) Part II)', items: grouped.mcqs || [] }
    ];
    const totalHits = groups.reduce((s, g) => s + g.items.length, 0);

    modal.innerHTML = `
      <div class="v37-sheet" style="max-width:640px;" role="dialog" aria-modal="true" aria-label="Global Hub Search">
        <div style="padding:12px 14px;border-bottom:1px solid var(--border-subtle);display:flex;gap:8px;align-items:center;">
          <input id="v37SearchInput" type="search" class="v37-input" value="${esc(_searchQuery)}"
            placeholder="Search DKA, adrenaline, Van Wyk, LP, RDS, STG..." />
          <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.closeSearch()">Esc</button>
        </div>
        <div style="padding:12px 14px;overflow-y:auto;flex:1;" class="space-y-4">
          ${!_searchQuery.trim() ? `
            <div style="font-size:0.8rem;color:var(--text-secondary);">Try searching <b>DKA</b>, <b>adrenaline</b>, <b>paracetamol</b>, <b>Van Wyk</b>, <b>oedema</b>, or <b>LP</b> — searches every calculator, book, uploaded PDF, How To guide, and Part II MCQ at once.</div>
          ` : (totalHits === 0 ? `
            <div style="text-align:center;padding:24px;font-size:0.85rem;color:var(--text-muted);">No matches for "${esc(_searchQuery)}".</div>
          ` : groups.filter(g => g.items.length).map(g => `
            <div>
              <div style="font-size:0.7rem;font-weight:800;text-transform:uppercase;letter-spacing:0.05em;color:var(--accent-text);margin-bottom:6px;">${esc(g.title)} (${g.items.length})</div>
              <div class="v37-card">
                ${g.items.map((it, idx) => `
                  <button type="button" onclick="COCKPIT_V37.runSearchHit('${g.key}', ${idx})" class="v37-row" style="width:100%;text-align:left;background:transparent;border-left:none;border-right:none;border-top:none;cursor:pointer;">
                    <div class="v40-min0">
                      <div style="font-size:0.85rem;font-weight:700;color:var(--text-primary);">${esc(it.title)}</div>
                      <div class="v40-muted-sm">${esc(it.subtitle || '')}</div>
                    </div>
                    <span style="font-size:0.72rem;font-weight:700;color:var(--accent-text);flex-shrink:0;">Open →</span>
                  </button>
                `).join('')}
              </div>
            </div>
          `).join(''))}
        </div>
      </div>
    `;

    window._v37LastGroupedSearch = grouped;
    const inp = document.getElementById('v37SearchInput');
    if (inp) {
      inp.focus();
      try { const l = inp.value.length; inp.setSelectionRange(l, l); } catch (e) {}
      inp.oninput = (e) => { _searchQuery = e.target.value; renderSearchModal(); };
      inp.onkeydown = (e) => { if (e.key === 'Escape') closeSearch(); };
    }
  }

  function openSearch() { _searchOpen = true; _searchQuery = ''; renderSearchModal(); }
  function closeSearch() { _searchOpen = false; renderSearchModal(); }
  function runSearchHit(groupKey, idx) {
    const g = window._v37LastGroupedSearch && window._v37LastGroupedSearch[groupKey];
    const item = g && g[idx];
    closeSearch();
    if (!item) return;
    if (typeof item.action === 'function') {
      item.action();
    } else if (item.view) {
      openView(item.view);
    }
  }

  // ---- Progressive Disclosure Footer on Calcs Views ----
  function injectCalcSafetyDisclosure() {
    if (VIEW_TO_TAB[_activeView] !== 'calcs') return;
    const root = document.getElementById('viewRoot');
    if (!root || document.getElementById('v37CalcSafetyDisclosure')) return;
    const d = document.createElement('details');
    d.id = 'v37CalcSafetyDisclosure';
    d.className = 'v37-card v37-disclosure mt-4';
    d.innerHTML = `
      <summary>Show calculation &amp; safety notes ⌄</summary>
      <div class="v37-disclosure-body space-y-1.5">
        <div><b>Weight Safety Guardrail:</b> Deterministic weight validation enforces <b>0.4–130 kg</b> with zero silent default weights (<code>HUB_CALC.requireWeight</code>).</div>
        <div><b>Emergency Caps:</b> Defibrillation 4 J/kg capped at <b>200 J</b>; synchronised cardioversion capped at <b>200 J</b>; neonatal ETT sizing guarded against stale age inputs.</div>
        <div><b>South African References:</b> NDoH Paediatric Hospital Level STG &amp; EML (July 2026), PHC 2025–2029 Appendices I–V, CHBAH 2024 PICU/NICU Protocols, and APLS 7th Edition. Always verify independently at the bedside.</div>
      </div>
    `;
    root.appendChild(d);
  }

  function toggleAccordion(btn) {
    if (!btn || !btn.nextElementSibling) return;
    const panel = btn.nextElementSibling;
    const nowOpen = panel.classList.contains('hidden');
    panel.classList.toggle('hidden');
    btn.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
    const chev = btn.querySelector('[data-chev]');
    if (chev) chev.textContent = nowOpen ? '▴' : '▾';
  }

  function keepScrollAnchor(el) {
    if (!el || typeof window === 'undefined') return;
    const savedY = window.scrollY;
    requestAnimationFrame(() => {
      if (Math.abs(window.scrollY - savedY) > 120) {
        window.scrollTo({ top: savedY, behavior: 'instant' });
      }
    });
  }

  function renderAllChrome() {
    document.body.classList.add('v37-cockpit-active');
    renderSlimHeader();
    renderPatientBar();
    renderSubPills();
    renderBottomNav();
  }

  function onViewChanged(viewId) {
    _activeView = viewId || 'dashboard';
    recordStudyResume(_activeView, _activeView.replace(/-/g, ' '));
    renderAllChrome();
    setTimeout(() => {
      injectCalcSafetyDisclosure();
    }, 0);
  }

  function hookHubNavigate() {
    if (!window.HUB || typeof window.HUB.navigate !== 'function' || window.HUB._v37Hooked) return;
    window.HUB._v37Hooked = true;
    const origNav = window.HUB.navigate.bind(window.HUB);
    window.HUB.navigate = function (view, opts) {
      const res = origNav(view, opts);
      onViewChanged(view);
      return res;
    };
  }

  function init() {
    hookHubNavigate();
    renderAllChrome();
    // Sync any persisted Active Patient to calculators on boot (only if valid weight was saved)
    const pt = ActivePatient.get();
    if (ActivePatient.hasData(pt)) ActivePatient.syncToCalculators(pt);

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (_searchOpen) closeSearch();
        else openSearch();
      }
    });

    let tries = 0;
    const t = setInterval(() => {
      hookHubNavigate();
      if ((window.HUB && window.HUB._v37Hooked) || ++tries > 20) clearInterval(t);
    }, 150);
  }

  function addReflection() {
    const tEl = document.getElementById('v41RefTopic');
    const tyEl = document.getElementById('v41RefType');
    const nEl = document.getElementById('v41RefNote');
    const fb = document.getElementById('v41RefFeedback');
    const topic = tEl ? tEl.value.trim() : '';
    const type = tyEl ? tyEl.value : 'Knowledge Gap';
    const note = nEl ? nEl.value.trim() : '';
    if (!topic || !note) {
      if (fb) fb.textContent = 'Please enter both a topic and a short takeaway before saving.';
      announceLive('Please enter both a topic and a takeaway.');
      return;
    }
    const list = readJson(REFLECTIONS_KEY, []);
    list.unshift({ id: 'ref_' + Date.now(), topic, type, note, date: new Date().toISOString().slice(0, 10) });
    writeJson(REFLECTIONS_KEY, list.slice(0, 100));
    _studyErrorsOpen = true;
    announceLive('Study reflection saved.');
    if (_activeView === 'study-hub') { const r = document.getElementById('viewRoot'); if (r) r.innerHTML = renderStudyHub(); } else if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }
  function removeReflection(id) {
    if (typeof window.confirm === 'function' && !window.confirm('Remove this reflection entry?')) return;
    const list = readJson(REFLECTIONS_KEY, []).filter(r => r.id !== id);
    writeJson(REFLECTIONS_KEY, list);
    _studyErrorsOpen = true;
    announceLive('Study reflection removed.');
    if (_activeView === 'study-hub') { const r = document.getElementById('viewRoot'); if (r) r.innerHTML = renderStudyHub(); } else if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  window.COCKPIT_V37 = {
    addReflection,
    removeReflection,
    announceLive,
    TABS,
    VIEW_TO_TAB,
    ActivePatient,
    openTab,
    openView,
    openPill,
    toggleSelector,
    toggleSheetFlag,
    selectWorkBed,
    toggleAccordion,
    openChartModal,
    closeChartModal,
    handleStudyHeroSearch,
    keepScrollAnchor,
    openInCalcs,
    toggleTheme,
    openPatientSheet,
    closePatientSheet,
    savePatientSheet,
    clearPatientSheet,
    openSearch,
    closeSearch,
    runSearchHit,
    renderHowToHub,
    renderStudyHub,
    setStudySegment,
    toggleStudyFilter,
    toggleStudyErrors,
    renderVanWykHub,
    onViewChanged
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
