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
    const dark = isDark();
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
        <button type="button" class="v37-icon-btn" onclick="COCKPIT_V37.toggleTheme()" aria-label="Toggle dark mode" title="Toggle Light / Dark Mode">${dark ? sunSvg : moonSvg}</button>
        <button type="button" class="v37-icon-btn" onclick="COCKPIT_V37.openSearch()" aria-label="Global Search" title="Search across all calculators, notes, uploads & MCQs (⌘K)">${searchSvg}</button>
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
    if (!tab || !tab.pills || !tab.pills.length) {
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
          { label: 'CXR Snap Reader (Isolated)', desc: 'Upload CXR · RDS/MAS/TTN', view: 'cxr-snap' },
          { label: 'Neonatal & Paediatric CXR Atlas', desc: '17-chapter imaging atlas', view: 'neonatal-imaging' }
        ],
        pearls: [
          'Check rotation (medial clavicles equidistant) and inspiration (≥6 anterior ribs) before calling cardiomegaly.',
          'ETT tip sits mid-trachea (T2–T3); UVC at IVC–RA junction (T8–T9); UAC high tip at T6–T9.'
        ]
      },
      {
        title: '4. Imaging (Ultrasound, CT & MRI)',
        sub: 'Cranial ultrasound (IVH/PVL), abdominal US (intussusception, pyloric stenosis), renal/VCUG, and neuroimaging cues.',
        actions: [
          { label: '17-Chapter Imaging Guide', desc: 'CUS · abdominal · neuro', view: 'neonatal-imaging' },
          { label: 'Growth & OFC Detective', desc: 'Head circumference trends', view: 'growth-detective' }
        ],
        pearls: [
          'Prioritise radiation-free ultrasound first in children (intussusception target sign, pyloric muscle >3 mm / length >15 mm).'
        ]
      },
      {
        title: '5. 50 Procedures & APLS (7th Ed)',
        sub: 'Step-by-step procedural checklists (LP, UVC/UAC, IO, chest drain, intubation) and 35 APLS 7e emergency algorithms.',
        actions: [
          { label: '50 Paediatric & Neonatal Procedures', desc: 'LP · UVC/UAC · ICD · IO', view: 'procedures' },
          { label: 'APLS (7th Ed) — 35 Algorithms', desc: 'Resus · choking · anaphylaxis', view: 'apls' }
        ],
        pearls: [
          'Always verify contraindications before LP (raised ICP, focal neurology, coagulopathy, cardiorespiratory instability).'
        ]
      },
      {
        title: 'ABG Analyser',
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
                <button type="button" onclick="COCKPIT_V37.openView('${a.view}')"
                  style="display:flex;align-items:center;justify-content:space-between;width:100%;min-height:46px;padding:10px 12px;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-app);text-align:left;cursor:pointer;gap:10px;">
                  <div class="v40-min0">
                    <div style="font-size:0.85rem;font-weight:700;color:var(--text-primary);">${esc(a.label)}</div>
                    <div style="font-size:0.73rem;color:var(--text-secondary);">${esc(a.desc)}</div>
                  </div>
                  <span style="font-size:0.88rem;font-weight:800;color:var(--accent-text);flex-shrink:0;">→</span>
                </button>
              `).join('')}
            </div>
            <div style="margin-top:10px;border-top:1px solid var(--border-subtle);padding-top:8px;">
              <button type="button" onclick="COCKPIT_V37.toggleAccordion(this)" aria-expanded="false"
                style="display:flex;align-items:center;justify-content:space-between;width:100%;min-height:44px;padding:6px 4px;background:transparent;border:none;cursor:pointer;font-size:0.76rem;font-weight:700;color:var(--accent-text);">
                <span>Show bedside pearls</span>
                <span data-chev="1">▾</span>
              </button>
              <div class="hidden" style="padding:4px 4px 2px;">
                <ul class="list-disc pl-5 space-y-1 text-xs" style="color:var(--text-secondary);">
                  ${sec.pearls.map(p => `<li>${esc(p)}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ---- Dedicated Dr van Wyk's Clinical Notes & Wits Teaching View (Separate from Wits MMed) ----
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

  // ---- Dedicated STUDY Tab (Exact Order: 1. Hero Search + Resume, 2. Must-Knows & Charts Grid, 3. Core Library & All 133 Uploads, 4. Wits MMed Research LAST) ----
  function renderStudyHub() {
    const resume = readJson(RESUME_STUDY_KEY, null);
    const refCount = (window.HUB_REF_LIBRARY && window.HUB_REF_LIBRARY.entries) ? window.HUB_REF_LIBRARY.entries.length : 133;

    const mustKnowCards = [
      { title: 'APLS (Emergency Algorithms)', sub: '35 structured algorithms & resus', featured: true, action: "COCKPIT_V37.openView('apls')" },
      { title: 'Neurodevelopment Chart', sub: '0–60 mo milestones & red flags', action: "COCKPIT_V37.openChartModal('neurodev')" },
      { title: 'Normal Vitals by Age', sub: 'APLS 7e HR · RR · SBP · ETT', action: "COCKPIT_V37.openChartModal('vitals')" },
      { title: 'Growth / RTHB & Z-Scores', sub: 'WHO Z-scores · MUAC · RTHB', action: "COCKPIT_V37.openView('road-to-health')" },
      { title: 'BP Centiles Chart', sub: 'Paediatric BP by age & height', action: "COCKPIT_V37.openPill('growth-bp', 'bp')" },
      { title: 'Phototherapy & Jaundice', sub: 'Gestation TSB thresholds', action: "COCKPIT_V37.openChartModal('jaundice')" },
      { title: 'SA EPI Vaccination', sub: 'Birth to 12y NDoH schedule', action: "COCKPIT_V37.openChartModal('epi')" },
      { title: 'HIV & TB Weight-Bands', sub: 'SA 2026 ART & TB tables', action: "COCKPIT_V37.openView('hiv-tb')" },
      { title: 'Fluids, DKA & SAM Table', sub: '4-2-1 · SAM 15 mL/kg · K⁺', action: "COCKPIT_V37.openChartModal('fluids')" },
      { title: 'GCS, AVPU & Thomson', sub: 'Coma, HIE, PRAM & Westley', action: "COCKPIT_V37.openChartModal('scores')" },
      { title: 'ECG Age Intervals', sub: 'Park’s HR · PR · QRS · QTc', action: "COCKPIT_V37.openChartModal('ecg')" },
      { title: 'Blood Gas & Acid-Base', sub: 'Winter’s · AG · Corr Na⁺', action: "COCKPIT_V37.openChartModal('bloodgas')" }
    ];

    return `
      <div class="space-y-5">
        <!-- 1. HERO SEARCH BAR + SLIM RESUME LINE -->
        <section class="v37-hero-search-wrap" aria-label="Study Search">
          <label for="v37StudyHeroSearch" style="display:block;font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:var(--accent-text);margin-bottom:6px;">Study Search</label>
          <input id="v37StudyHeroSearch" type="search" class="v37-hero-search-input"
            placeholder="What do you want to study? (e.g. DKA, jaundice, asthma, ECG, milestones…)"
            oninput="COCKPIT_V37.handleStudyHeroSearch(this.value)" />
          <div id="v37StudyHeroResults" class="hidden"></div>
          ${resume ? `
            <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;font-size:0.78rem;color:var(--text-secondary);line-height:1.35;" class="break-words">
                Continue where you left off: <b style="color:var(--text-primary);">${esc(resume.label)}</b>
              </div>
              <button type="button" class="v37-btn-ghost" style="min-height:38px;padding:4px 12px;font-size:0.76rem;flex-shrink:0;" onclick="COCKPIT_V37.openView('${esc(resume.view)}')">Resume →</button>
            </div>
          ` : ''}
        </section>

        <!-- 1B. CROSS-TAB ACADEMIC PROGRESS, SPACED RECALL & REFLECTION LOG (v41.0) -->
        <section class="v37-card" aria-label="Academic Progress and Reflection">
          ${(() => {
            const nStudied = readJson('mayat_nelson_studied_v12_8', {});
            const nStudiedCnt = Object.keys(nStudied).filter(k => nStudied[k]).length;
            const nQuiz = readJson('mayat_nelson_quiz_v12_6', {});
            const nQuizAns = Object.keys(nQuiz).length;
            const neoDone = readJson('mayat_neo_done_v1', {});
            const neoCnt = Object.keys(neoDone).filter(k => neoDone[k]).length;
            const reflections = readJson(REFLECTIONS_KEY, []);
            const nPct = Math.round((nStudiedCnt / 204) * 100);
            return `
              <div class="v37-card-header" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
                <div>
                  <div style="font-size:0.9rem;font-weight:800;color:var(--text-primary);">Academic Progress &amp; Learning Loop</div>
                  <div style="font-size:0.74rem;color:var(--text-secondary);">Live cross-tab progress across Nelson 8e, Neonatology, MCQs &amp; Metacognitive Error Log.</div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button type="button" class="v37-btn-ghost" style="min-height:38px;padding:4px 10px;font-size:0.74rem;" onclick="COCKPIT_V37.openView('mcq-bank')">Practice MCQs →</button>
                  <button type="button" class="v37-btn-ghost" style="min-height:38px;padding:4px 10px;font-size:0.74rem;" onclick="COCKPIT_V37.openView('flashcards')">SRS Recall →</button>
                </div>
              </div>
              <div class="v41-progress-strip">
                <button type="button" onclick="COCKPIT_V37.openView('nelson-7e')" class="v41-metric-card">
                  <span class="v41-metric-label">Nelson 8e Chapters</span>
                  <span class="v41-metric-val tabular-num">${nStudiedCnt} / 204 <small>(${nPct}%)</small></span>
                </button>
                <button type="button" onclick="COCKPIT_V37.openView('nelson-7e')" class="v41-metric-card">
                  <span class="v41-metric-label">Nelson 8e Quizzes</span>
                  <span class="v41-metric-val tabular-num">${nQuizAns} / 130 <small>answered</small></span>
                </button>
                <button type="button" onclick="COCKPIT_V37.openView('neonatal-workbench')" class="v41-metric-card">
                  <span class="v41-metric-label">Neonatology Units</span>
                  <span class="v41-metric-val tabular-num">${neoCnt} <small>completed</small></span>
                </button>
                <div class="v41-metric-card">
                  <span class="v41-metric-label">Error Reflections</span>
                  <span class="v41-metric-val tabular-num">${reflections.length} <small>logged</small></span>
                </div>
              </div>
              <div style="border-top:1px solid var(--border-subtle);">
                <button type="button" onclick="COCKPIT_V37.toggleAccordion(this)" aria-expanded="false" class="w-full min-h-[44px] px-4 py-2.5 text-left flex items-center justify-between gap-2 text-xs font-bold v40-btn-plain" style="color:var(--accent-text);background:var(--bg-subtle);">
                  <span>Error Analysis &amp; Study Reflection Log (${reflections.length})</span>
                  <span data-chev="1" style="font-size:0.85rem;">▾</span>
                </button>
                <div class="hidden p-4 space-y-3" style="background:var(--bg-app);">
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
              </div>
            `;
          })()}
        </section>

        <!-- 2. QUICK-ACCESS MUST-KNOWS & CHARTS GRID -->
        <section aria-label="Must-Knows and Charts">
          <div style="margin-bottom:8px;">
            <h2 style="font-size:0.95rem;font-weight:800;color:var(--text-primary);">Must-Knows &amp; Clinical Charts</h2>
            <p style="font-size:0.76rem;color:var(--text-secondary);">One-tap high-yield algorithms, milestones, vitals, and South African reference charts.</p>
          </div>
          <div class="v37-mustknow-grid">
            ${mustKnowCards.map(c => `
              <button type="button" onclick="${c.action}" class="v37-mk-card ${c.featured ? 'featured' : ''}">
                <span class="v37-mk-title">${esc(c.title)}</span>
                <span class="v37-mk-sub">${esc(c.sub)}</span>
              </button>
            `).join('')}
          </div>
        </section>

        <!-- 3. CORE CLINICAL LIBRARY & ALL 133 UPLOADS (VAN WYK STRICTLY HERE) -->
        <section class="v37-card" aria-label="Core Clinical Library and Uploads">
          <div class="v37-card-header">
            <div>
              <div style="font-size:0.95rem;font-weight:800;">Core Clinical Library &amp; All ${refCount} Uploads</div>
              <div style="font-size:0.78rem;color:var(--text-secondary);">SA NDoH STG &amp; EML (Jul 2026) + PHC Appendices, Dr van Wyk’s Notes &amp; Methods, Bara 2024, Nelson’s, Dangor, NICD, SAPA, WHO, Gomella’s, Talley &amp; O’Connor’s &amp; all uploaded PDFs.</div>
            </div>
          </div>
          <div style="padding:12px 16px;display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="v37-btn-primary" onclick="COCKPIT_V37.openView('stg-eml')">SA STG &amp; EML + PHC Apps →</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('phc-paeds-2024')">PHC Paeds 2024 (Bites, Skin, ENT)</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('vanwyk-hub')">Dr van Wyk’s Clinical Notes →</button>
              <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('mindmap')">Visual Mind Maps</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('chbah-2024')">Bara (CHBAH) 2024</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('nelson-7e')">Nelson’s Essentials (8th Ed)</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('clinical-skills')">Dangor Clinical Skills</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('library')">Study Notes Library</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('ddx-framework')">HOD DDx Framework</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('flashcards')">Flashcards · OSCE</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('ref-library')">Master Reference Library (${refCount})</button>
          </div>
          <div style="border-top:1px solid var(--border-subtle);">
            <button type="button" onclick="COCKPIT_V37.toggleAccordion(this)" aria-expanded="false" class="w-full min-h-[46px] px-4 py-3 text-left flex items-center justify-between gap-2 text-xs font-bold" style="color:var(--accent-text);background:var(--bg-subtle);cursor:pointer;">
              <span>Browse All ${refCount} Indexed Books, Guidelines &amp; Uploaded PDFs</span>
              <span data-chev="1" style="font-size:0.85rem;">▾</span>
            </button>
            <div class="hidden p-3 space-y-2" style="background:var(--bg-app);">
              ${(() => {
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
                    <button type="button" onclick="COCKPIT_V37.toggleAccordion(this)" aria-expanded="false" class="w-full min-h-[44px] px-3 py-2.5 text-left flex items-center justify-between gap-2 v40-btn-plain" >
                      <span style="font-weight:700;font-size:0.8rem;color:var(--text-primary);">${esc(cat)}</span>
                      <span class="tabular-num" style="font-size:0.72rem;color:var(--accent-text);background:var(--accent-soft);padding:2px 8px;border-radius:999px;flex-shrink:0;">${byCat[cat].length}</span>
                    </button>
                    <div class="hidden px-3 pb-2.5 divide-y" style="border-top:1px solid var(--border-subtle);border-color:var(--border-subtle);">
                      ${byCat[cat].map(it => {
                        const targetView = (Array.isArray(it.topics) && it.topics[0] && it.topics[0].view) ? it.topics[0].view : 'ref-library';
                        return `<button type="button" onclick="COCKPIT_V37.openView('${esc(targetView)}')" class="w-full text-left py-2.5 min-h-[44px] flex items-center justify-between gap-2 text-xs hover:opacity-80 v40-btn-plain" >
                          <span><b style="color:var(--text-primary);">${esc(it.title || it.filename)}</b>${it.author ? '<span style="color:var(--text-muted);"> · ' + esc(it.author) + '</span>' : ''}</span>
                          <span style="color:var(--accent-text);font-weight:700;white-space:nowrap;">Open →</span>
                        </button>`;
                      }).join('')}
                    </div>
                  </div>
                `).join('');
              })()}
            </div>
          </div>
        </section>

        <!-- 4. WITS MMED RESEARCH (STRICTLY LAST ON THE PAGE — COLLAPSED BY DEFAULT) -->
        <section class="v37-card" aria-label="Wits MMed Research">
          <button type="button" onclick="COCKPIT_V37.toggleAccordion(this)" aria-expanded="false" class="w-full min-h-[52px] px-4 py-3 text-left flex items-center justify-between gap-2 v40-btn-plain" >
            <div>
              <div style="font-size:0.92rem;font-weight:800;color:var(--text-primary);">Wits MMed Research</div>
              <div class="v40-muted-sm">Research methodology, biostatistics, HREC protocol checklists &amp; dissertation prep.</div>
            </div>
            <span data-chev="1" style="font-size:0.88rem;color:var(--accent-text);font-weight:800;flex-shrink:0;">▾</span>
          </button>
          <div class="hidden" style="border-top:1px solid var(--border-subtle);padding:12px 16px;">
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <button type="button" class="v37-btn-primary" onclick="COCKPIT_V37.openView('wits-mmed')">Open Wits MMed Research →</button>
              <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('biostats-ebm')">Biostats &amp; EBM Drill</button>
              <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('high-yield')">Wits High-Yield Centre</button>
            </div>
            <div style="font-size:0.76rem;color:var(--text-secondary);line-height:1.45;">
              <b>Protocol Milestones:</b> PICO framing → Literature review → Wits HREC ethics submission → REDCap data capture → Biostatistics (sample size, parametric vs non-parametric, regression) → Submissible manuscript.
            </div>
          </div>
        </section>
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
    announceLive('Study reflection saved.');
    if (_activeView === 'study-hub' && window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }
  function removeReflection(id) {
    if (typeof window.confirm === 'function' && !window.confirm('Remove this reflection entry?')) return;
    const list = readJson(REFLECTIONS_KEY, []).filter(r => r.id !== id);
    writeJson(REFLECTIONS_KEY, list);
    announceLive('Study reflection removed.');
    if (_activeView === 'study-hub' && window.HUB && typeof window.HUB.renderCurrentView === 'function') {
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
    renderVanWykHub,
    onViewChanged
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
