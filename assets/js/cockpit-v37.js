/* ============================================================================
 * Mayat Study Hub v37.0 — Calm Clinical Cockpit (5-Tab Mobile-First Architecture)
 *   Tabs: Ward | Calcs | How To | Study | MCQs
 *   • Slim Header (App mark + Sun/Moon Dark Mode toggle + Global Search ⌘K)
 *   • Persistent Collapsible Active Patient Bar (localStorage + dynamic Calcs sync)
 *   • Dedicated How To Hub (Examine, ECGs, CXRs, Imaging, 50 Procedures)
 *   • Calm Study Hub (Continue where you left off + Wits MMed + Core Library/Van Wyk + Library)
 *   • Cross-Hub Grouped Global Search (Calculators | Notes & Uploads | How To | MCQs)
 *   • Preserves HUB_CALC.requireWeight (zero unsafe default weights!)
 * ============================================================================ */
(function () {
  'use strict';

  const ACTIVE_PT_KEY = 'mayat_active_patient_v37';
  const RESUME_STUDY_KEY = 'mayat_study_resume_v37';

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
        { view: 'blood-gas', label: 'Blood Gas / ABG', desc: 'Anion gap · Winter’s' },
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
        { view: 'trajectory-engine', label: 'Trajectory (Δ T1→T2)', desc: 'Serial clinical trend' }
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
        { view: 'neonatal-imaging', label: 'CXRs & Imaging', desc: '17 imaging chapters' },
        { view: 'procedures', label: '50 Procedures', desc: 'LP · UVC · IO steps' },
        { view: 'apls', label: 'APLS (7th Ed)', desc: '35 emergency algorithms' },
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
<<<<<<< Updated upstream
        { view: 'library', subKey: 'vanwyk', label: 'Dr van Wyk’s Notes & Methods', desc: 'Clinical & DKA teaching' },
=======
        { view: 'vanwyk-hub', label: 'Dr van Wyk’s Clinical Notes', desc: 'Wits DKA & endocrine teaching' },
>>>>>>> Stashed changes
        { view: 'ref-library', label: 'All 133 Uploaded Books', desc: 'Master PDF library' },
        { view: 'chbah-2024', label: 'Bara (CHBAH) 2024', desc: 'Hospital protocols' },
        { view: 'nelson-7e', label: 'Nelson’s Essentials', desc: '26 study sections' },
        { view: 'wits-mmed', label: 'Wits MMed Research', desc: 'Protocol · biostats · HREC' }
      ]
    },
    {
      id: 'mcqs',
      label: 'MCQs',
      selectorTitle: 'MCQ Bank',
      defaultView: 'mcq-bank',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
      pills: []
    }
  ];

  const VIEW_TO_TAB = {
    'ward-rounds': 'ward', 'realtime-pt': 'ward', 'scanner': 'ward', 'safety-triage': 'ward',
    'crash-card': 'calcs', 'ventilators': 'calcs', 'dosing-calculator': 'calcs', 'fluids-dka': 'calcs',
    'blood-gas': 'calcs', 'iv-clash-guard': 'calcs', 'neonatal-workbench': 'calcs', 'road-to-health': 'calcs',
    'growth-bp': 'calcs', 'hiv-tb': 'calcs', 'bedside-scores': 'calcs', 'tox-blood': 'calcs',
    'abx-stewardship': 'calcs', 'specialty-emergencies': 'calcs', 'paed-protocols': 'calcs',
    'trajectory-engine': 'calcs', 'palf-guide': 'calcs',
    'howto-hub': 'howto', 'apls': 'howto', 'clinical-skills': 'howto', 'bedside-manual': 'howto', 'exam-lab': 'howto',
    'ecg': 'howto', 'neonatal-imaging': 'howto', 'procedures': 'howto', 'sound-lab': 'howto',
    'growth-detective': 'howto', 'toolkit': 'howto',
<<<<<<< Updated upstream
    'study-hub': 'study', 'dashboard': 'study', 'library': 'study', 'stg-eml': 'study', 'chbah-2024': 'study',
=======
    'study-hub': 'study', 'vanwyk-hub': 'study', 'dashboard': 'study', 'library': 'study', 'stg-eml': 'study', 'chbah-2024': 'study',
>>>>>>> Stashed changes
    'tb-hiv-corner': 'study', 'ref-library': 'study', 'reference': 'study', 'lets-study': 'study',
    'nelson-7e': 'study', 'neonatal': 'study', 'specialists': 'study', 'wits-mmed': 'study',
    'biostats-ebm': 'study', 'ddx-framework': 'study', 'high-yield': 'study', 'flashcards': 'study',
    'cases': 'study', 'osce': 'study', 'ai-tutor': 'study', 'bookmarks': 'study', 'tracker': 'study',
    'planner': 'study', 'account': 'study',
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
<<<<<<< Updated upstream
    if (viewId === 'howto-hub' || viewId === 'study-hub') {
=======
    if (viewId === 'howto-hub' || viewId === 'study-hub' || viewId === 'vanwyk-hub') {
>>>>>>> Stashed changes
      _activeView = viewId;
      renderAllChrome();
      const root = document.getElementById('viewRoot');
      if (root) {
        root.innerHTML = viewId === 'howto-hub' ? renderHowToHub() : (viewId === 'vanwyk-hub' ? renderVanWykHub() : renderStudyHub());
      }
      if (!preserveScroll && prevView !== viewId) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
<<<<<<< Updated upstream
      if (!preserveScroll && prevView !== viewId) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
=======
>>>>>>> Stashed changes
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
    } else if (viewId === 'growth-bp' && window.GROWTH_BP_MODULE && typeof window.GROWTH_BP_MODULE.setTab === 'function') {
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
          <button type="button" onclick="COCKPIT_V37.openTab('${t.id}')" class="v37-dtab ${activeTab === t.id ? 'active' : ''}">${esc(t.label)}</button>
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
      <span style="font-size:0.75rem;font-weight:700;color:var(--accent-text);flex-shrink:0;">Edit ⌄</span>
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
                  <div style="min-width:0;">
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
      <button type="button" onclick="COCKPIT_V37.openTab('${t.id}')" class="v37-btab ${activeTab === t.id ? 'active' : ''}" aria-label="${esc(t.label)}">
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
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div>
              <label style="display:block;font-size:0.75rem;font-weight:700;color:var(--text-secondary);margin-bottom:4px;">Weight (kg · 0.4–130)</label>
<<<<<<< Updated upstream
              <input id="v37PtWeight" type="number" inputmode="decimal" step="0.1" min="0.4" max="130" class="v37-input tabular-num" style="text-align:left;" value="${esc(pt.weightKg)}" placeholder="e.g. 9.2" />
=======
              <input id="v37PtWeight" type="text" inputmode="decimal" step="0.1" min="0.4" max="130" class="v37-input tabular-num" style="text-align:left;" value="${esc(pt.weightKg)}" placeholder="e.g. 9.2" />
            </div>
            <div>
              <label style="display:block;font-size:0.75rem;font-weight:700;color:var(--text-secondary);margin-bottom:4px;">Age / PMA</label>
              <input id="v37PtAge" class="v37-input" value="${esc(pt.age)}" placeholder="e.g. 14 mo or 32w" />
>>>>>>> Stashed changes
            </div>
            <div>
              <label style="display:block;font-size:0.75rem;font-weight:700;color:var(--text-secondary);margin-bottom:4px;">Age / PMA</label>
              <input id="v37PtAge" class="v37-input" value="${esc(pt.age)}" placeholder="e.g. 14 mo or 32w" />
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div>
              <label style="display:block;font-size:0.75rem;font-weight:700;color:var(--text-secondary);margin-bottom:4px;">Height / IBW (cm)</label>
<<<<<<< Updated upstream
              <input id="v37PtHeight" type="number" inputmode="decimal" step="0.5" min="30" max="200" class="v37-input tabular-num" style="text-align:left;" value="${esc(pt.heightCm || '')}" placeholder="Optional" />
            </div>
            <div>
              <label style="display:block;font-size:0.75rem;font-weight:700;color:var(--text-secondary);margin-bottom:4px;">eGFR (mL/min/1.73m²)</label>
              <input id="v37PtEgfr" type="number" inputmode="decimal" step="1" min="5" max="200" class="v37-input tabular-num" style="text-align:left;" value="${esc(pt.egfr || '')}" placeholder="Optional" />
=======
              <input id="v37PtHeight" type="text" inputmode="decimal" step="0.5" min="30" max="200" class="v37-input tabular-num" style="text-align:left;" value="${esc(pt.heightCm || '')}" placeholder="Optional" />
            </div>
            <div>
              <label style="display:block;font-size:0.75rem;font-weight:700;color:var(--text-secondary);margin-bottom:4px;">eGFR (mL/min/1.73m²)</label>
              <input id="v37PtEgfr" type="text" inputmode="decimal" step="1" min="5" max="200" class="v37-input tabular-num" style="text-align:left;" value="${esc(pt.egfr || '')}" placeholder="Optional" />
>>>>>>> Stashed changes
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div>
              <label style="display:block;font-size:0.75rem;font-weight:700;color:var(--text-secondary);margin-bottom:4px;">Bed / Location</label>
              <input id="v37PtBed" class="v37-input" value="${esc(pt.bed)}" placeholder="e.g. Bed 4" />
            </div>
            <div>
              <label style="display:block;font-size:0.75rem;font-weight:700;color:var(--text-secondary);margin-bottom:4px;">Condition / Diagnosis</label>
              <input id="v37PtDx" class="v37-input" value="${esc(pt.diagnosis)}" placeholder="e.g. DKA, SAM, Sepsis" />
            </div>
          </div>
          <div>
            <label style="display:block;font-size:0.75rem;font-weight:700;color:var(--text-secondary);margin-bottom:6px;">Clinical Safety Flags</label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <button type="button" class="v37-flag-chip ${f.allergyBetaLactam ? 'active' : ''}" onclick="COCKPIT_V37.toggleSheetFlag('allergyBetaLactam')">${f.allergyBetaLactam ? '✓ ' : ''}Allergy / β-Lactam</button>
              <button type="button" class="v37-flag-chip ${f.g6pd ? 'active' : ''}" onclick="COCKPIT_V37.toggleSheetFlag('g6pd')">${f.g6pd ? '✓ ' : ''}G6PD</button>
              <button type="button" class="v37-flag-chip ${f.activeBleed ? 'active' : ''}" onclick="COCKPIT_V37.toggleSheetFlag('activeBleed')">${f.activeBleed ? '✓ ' : ''}Active Bleed</button>
              <button type="button" class="v37-flag-chip ${f.ivCalcium ? 'active' : ''}" onclick="COCKPIT_V37.toggleSheetFlag('ivCalcium')">${f.ivCalcium ? '✓ ' : ''}IV Ca²⁺</button>
            </div>
          </div>
          <div>
            <label style="display:block;font-size:0.75rem;font-weight:700;color:var(--text-secondary);margin-bottom:4px;">Key Vitals / Labs</label>
            <input id="v37PtVitals" class="v37-input" value="${esc(pt.vitals)}" placeholder="e.g. HR 156, RR 44, SpO2 94%, pH 7.12" />
          </div>
          <div style="padding:10px 12px;border-radius:10px;background:var(--bg-subtle);border:1px solid var(--border-subtle);">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
              <span style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--accent-text);">@Work Beds Quick-Switcher (${savedBeds.length})</span>
              <button type="button" class="v37-btn-ghost" style="min-height:36px;padding:4px 10px;font-size:0.74rem;" onclick="COCKPIT_V37.closePatientSheet(); COCKPIT_V37.openView('ward-rounds');">+ Ward Beds →</button>
            </div>
            ${savedBeds.length ? `
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${savedBeds.map((b, idx) => `
                  <button type="button" class="v37-btn-ghost" style="min-height:40px;font-size:0.75rem;" onclick="COCKPIT_V37.selectWorkBed(${idx})">${esc(b.label || ('Bed ' + (idx + 1)))}${b.weightKg ? ' · ' + esc(b.weightKg) + ' kg' : ''}</button>
                `).join('')}
              </div>
            ` : '<div style="font-size:0.75rem;color:var(--text-secondary);">No saved @Work Beds yet — add beds in the Ward tab to switch here in 1 tap.</div>'}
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
        sub: 'Talley & O’Connor neonatal & paediatric exam steps, Dangor clinical skills, developmental milestones & normal vs. abnormal cues.',
        actions: [
          { label: 'Clinical Skills (Dangor) →', view: 'clinical-skills' },
          { label: 'How to Approach a Patient →', view: 'bedside-manual' },
          { label: 'Clinical Exam Lab →', view: 'exam-lab' },
          { label: 'Auscultation Sound Lab →', view: 'sound-lab' }
        ],
        pearls: [
          'General inspection first (work of breathing, perfusion, interaction, nutrition/MUAC) before touching the child.',
          'Always anchor heart rate, respiratory rate, BP centiles, and head circumference (OFC) to exact age-specific norms.',
          'Neonatal exam: screen red reflex, palate, femoral pulses, hips (Barlow/Ortolani), spine, and primitive reflexes.'
        ]
      },
      {
        title: '2. ECGs',
        sub: 'Systematic paediatric ECG reading framework, age-based intervals & axes, arrhythmias (SVT, LQTS, CHB), and visual traces.',
        actions: [
          { label: 'Open ECG Mastery (0→Pro) →', view: 'ecg' },
          { label: 'Snap & Analyze ECG →', view: 'scanner' }
        ],
        pearls: [
          'Read systematically: Calibration (25 mm/s, 10 mm/mV) → Rate → Rhythm → P axis → PR → QRS axis/duration → QTc (Bazett & Fridericia) → Hypertrophy → ST/T.',
          'Right-axis deviation and RV dominance are physiological in newborns; upright T wave in V1 after Day 7 until ~8 years suggests RVH.'
        ]
      },
      {
        title: '3. Chest X-Rays (CXRs)',
        sub: 'Systematic paediatric CXR reading: tubes/lines, thymic sail sign, cardiothoracic ratio, infiltrates, TB hilar patterns, and RDS/MAS/TTN.',
        actions: [
          { label: 'Neonatal & Paediatric CXR Atlas →', view: 'neonatal-imaging' },
          { label: 'Snap & Analyze CXR →', view: 'scanner' }
        ],
        pearls: [
          'Check rotation (medial clavicles equidistant) and inspiration (6 anterior ribs) before calling cardiomegaly or infiltrates.',
          'ETT tip sits mid-trachea (T2–T3); UVC tip at IVC–RA junction (T8–T9); UAC high tip at T6–T9 (never T11–L2 renal arteries).'
        ]
      },
      {
        title: '4. Imaging (Ultrasound, CT & MRI)',
        sub: 'Cranial ultrasound (IVH/PVL), abdominal US (intussusception, pyloric stenosis), renal/VCUG, and neuroimaging cues.',
        actions: [
          { label: 'Open 17-Chapter Imaging Guide →', view: 'neonatal-imaging' },
          { label: 'Growth & OFC Detective →', view: 'growth-detective' }
        ],
        pearls: [
          'Prioritise radiation-free ultrasound first in children (intussusception target sign, pyloric muscle ≥3 mm / length ≥15 mm, cranial US).',
          'Never delay emergent resuscitation or IV antibiotics for neuroimaging in unstable meningitis or raised ICP.'
        ]
      },
      {
        title: '5. 50 Procedures',
        sub: 'Step-by-step checklists (indications, contraindications, sizing/landmarks, equipment, complications): LP, UVC/UAC, IO, chest drain, intubation, central line, suprapubic tap.',
        actions: [
          { label: 'Open 50+ Procedures Checklists →', view: 'procedures' },
          { label: 'Airway / ETT Sizing Calc →', view: 'crash-card' },
          { label: 'Registrar Toolkit →', view: 'toolkit' }
        ],
        pearls: [
          'Lumbar puncture: L3–L4 or L4–L5 interspace; check contraindications (shock, focal signs, papilloedema, coagulopathy) first.',
          'Intraosseous (IO) access: proximal tibia 1–2 cm below tibial tuberosity on flat anteromedial surface; flush with 5–10 mL 0.9% NaCl.'
        ]
      }
    ];

    return `
      <div class="space-y-4">
        <div>
          <h1 style="font-size:1.25rem;font-weight:800;color:var(--text-primary);">How To — Practical Clinical Skills</h1>
          <p style="font-size:0.82rem;color:var(--text-secondary);">Five calm, scannable practical hubs with step-by-step checklists and mapped clinical visuals.</p>
        </div>
        ${sections.map((s, idx) => `
          <div class="v37-card">
            <div class="v37-card-header">
              <div>
                <div style="font-size:0.95rem;font-weight:800;color:var(--text-primary);">${esc(s.title)}</div>
                <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:2px;">${esc(s.sub)}</div>
              </div>
            </div>
            <div style="padding:12px 16px;display:flex;flex-wrap:wrap;gap:8px;">
              ${s.actions.map(a => `
                <button type="button" class="v37-btn-primary" style="min-height:44px;font-size:0.8rem;" onclick="COCKPIT_V37.openView('${a.view}')">${esc(a.label)}</button>
              `).join('')}
            </div>
            <details class="v37-disclosure" ${idx === 0 ? '' : ''}>
              <summary>Quick bedside checklist &amp; key cues ⌄</summary>
              <div class="v37-disclosure-body">
                <ul class="list-disc pl-5 space-y-1">
                  ${s.pearls.map(p => `<li>${esc(p)}</li>`).join('')}
                </ul>
              </div>
            </details>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ---- Dedicated STUDY Tab (Continue Where You Left Off + MMed/Van Wyk + Core Library & All Uploads) ----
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
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('procedures')">RMMCH DKA Masterclass &amp; Quiz</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('chbah-2024')">CHBAH 2024 DKA Protocol</button>
          </div>
        </div>

        <div class="v37-card">
          <div class="v37-card-header">
            <div style="font-size:0.92rem;font-weight:800;">Integrated Study Notes (${dbNotes.length})</div>
          </div>
          <div class="divide-y" style="border-color:var(--border-subtle);">
            ${dbNotes.map(n => `
              <button type="button" onclick="if(window.HUB && window.HUB.openMappedResource){window.HUB.openMappedResource('library','endocrinology','${esc(n.id)}',0);}else{COCKPIT_V37.openView('library');}" class="v37-row w-full text-left" style="background:transparent;border-left:none;border-right:none;border-top:none;cursor:pointer;">
                <div style="min-width:0;">
                  <div style="font-size:0.86rem;font-weight:700;color:var(--text-primary);">${esc(n.title)}</div>
                  <div style="font-size:0.75rem;color:var(--text-secondary);">${esc(n.specialty_id || 'Endocrinology & DKA')}</div>
                </div>
                <span style="font-size:0.75rem;font-weight:700;color:var(--accent-text);flex-shrink:0;">Read →</span>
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
              <button type="button" onclick="COCKPIT_V37.openView('ref-library')" class="v37-row w-full text-left" style="background:transparent;border-left:none;border-right:none;border-top:none;cursor:pointer;">
                <div style="min-width:0;">
                  <div style="font-size:0.85rem;font-weight:700;color:var(--text-primary);">${esc(r.title || r.filename)}</div>
                  <div style="font-size:0.74rem;color:var(--text-secondary);">${esc(r.filename || '')}</div>
                </div>
                <span style="font-size:0.75rem;font-weight:700;color:var(--accent-text);flex-shrink:0;">Library →</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderStudyHub() {
    const resume = readJson(RESUME_STUDY_KEY, null);
    const refCount = (window.HUB_REF_LIBRARY && window.HUB_REF_LIBRARY.entries) ? window.HUB_REF_LIBRARY.entries.length : 133;

    return `
      <div class="space-y-4">
        ${resume ? `
          <div class="v37-card" style="border-color:var(--accent-border);background:var(--accent-soft);">
            <div class="v37-row">
              <div>
                <div style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:var(--accent-text);">Continue Where You Left Off</div>
                <div style="font-size:0.92rem;font-weight:800;color:var(--text-primary);">${esc(resume.label)}</div>
              </div>
              <button type="button" class="v37-btn-primary" onclick="COCKPIT_V37.openView('${esc(resume.view)}')">Resume →</button>
            </div>
          </div>
        ` : ''}

        <div>
          <h1 style="font-size:1.25rem;font-weight:800;color:var(--text-primary);">Study, Uploads &amp; Wits MMed</h1>
          <p style="font-size:0.82rem;color:var(--text-secondary);">Calm reading with progressive disclosure across South African guidelines, textbooks, and your uploaded PDFs.</p>
        </div>

        <!-- 1. Wits MMed (Research Methods, Biostatistics & Dissertation Prep) -->
        <div class="v37-card">
          <div class="v37-card-header">
            <div>
              <div style="font-size:0.95rem;font-weight:800;">Wits MMed Research</div>
              <div style="font-size:0.78rem;color:var(--text-secondary);">Research methodology, biostatistics, Wits HREC protocol checklists, and dissertation prep.</div>
            </div>
          </div>
          <div style="padding:12px 16px;display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="v37-btn-primary" onclick="COCKPIT_V37.openView('wits-mmed')">Open Wits MMed Research →</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('biostats-ebm')">Biostats &amp; EBM Drill</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('high-yield')">Wits High-Yield Centre</button>
          </div>
          <details class="v37-disclosure">
            <summary>Standard vs. Deep Dive: MMed Protocol Milestones ⌄</summary>
            <div class="v37-disclosure-body">
              PICO framing → Literature review → Wits HREC ethics submission → REDCap data capture → Biostatistics (sample size, parametric vs non-parametric, regression) → Submissible manuscript.
            </div>
          </details>
        </div>

        <!-- 2. ECG & Diagnostic Theory -->
        <div class="v37-card">
          <div class="v37-card-header">
            <div>
              <div style="font-size:0.95rem;font-weight:800;">ECG &amp; Diagnostic Theory</div>
              <div style="font-size:0.78rem;color:var(--text-secondary);">Waveform physiology, systematic differential diagnosis (DDx), OSCE/viva cases, and SRS flashcards.</div>
            </div>
          </div>
          <div style="padding:12px 16px;display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="v37-btn-primary" onclick="COCKPIT_V37.openView('ecg')">ECG Mastery →</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('ddx-framework')">HOD DDx Framework</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('flashcards')">Flashcards (SRS)</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('osce')">OSCE &amp; Viva</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('cases')">Clinical Cases</button>
          </div>
        </div>

        <!-- 3. Core Library & All Uploads -->
        <div class="v37-card">
          <div class="v37-card-header">
            <div>
              <div style="font-size:0.95rem;font-weight:800;">Core Library &amp; All ${refCount} Uploads</div>
              <div style="font-size:0.78rem;color:var(--text-secondary);">SA NDoH STG &amp; EML (Jul 2026) + PHC 2026 Appendices, Bara 2024, Nelson’s, Dr van Wyk’s Clinical Notes, Dangor, NICD, SAPA, WHO &amp; all uploaded PDFs.</div>
            </div>
          </div>
          <div style="padding:12px 16px;display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="v37-btn-primary" onclick="COCKPIT_V37.openView('stg-eml')">SA STG &amp; EML + PHC Apps →</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('chbah-2024')">Bara (CHBAH) 2024</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('nelson-7e')">Nelson’s Essentials</button>
<<<<<<< Updated upstream
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('library')">Dr van Wyk’s Clinical Notes</button>
=======
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('vanwyk-hub')">Dr van Wyk’s Clinical Notes →</button>
>>>>>>> Stashed changes
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('library')">Study Library</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('hiv-tb')">HIV &amp; TB SA 2026</button>
            <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('ref-library')">Master Reference Library (${refCount})</button>
          </div>
          <details class="v37-disclosure" ontoggle="COCKPIT_V37.keepScrollAnchor(this)">
            <summary class="v37-shelf-summary">Browse All ${refCount} Indexed Books, Guidelines &amp; Uploaded PDFs ⌄</summary>
            <div class="v37-disclosure-body space-y-2">
              ${(() => {
                const entries = (window.HUB_REF_LIBRARY && window.HUB_REF_LIBRARY.entries) || [];
                const classifyShelf = (e) => {
                  const raw = (e.category || (Array.isArray(e.topics) && e.topics[0] && e.topics[0].label) || '').toLowerCase();
                  const title = ((e.title || '') + ' ' + (e.filename || '') + ' ' + (e.author || '')).toLowerCase();
                  const txt = raw + ' ' + title;
                  if (txt.includes('apls') || txt.includes('crash') || txt.includes('etat') || txt.includes('emergency') || txt.includes('resus')) return 'Emergency, APLS & Resuscitation';
                  if (txt.includes('stg') || txt.includes('eml') || txt.includes('phc') || txt.includes('ndoh') || txt.includes('dosing')) return 'SA NDoH STG, EML & Dosing Guidelines';
                  if (txt.includes('chbah') || txt.includes('bara') || txt.includes('rmmch')) return 'CHBAH (Bara) & SA Hospital Protocols';
                  if (txt.includes('neonat') || txt.includes('nicu') || txt.includes('sono') || txt.includes('cranial')) return 'Neonatology & NICU';
                  if (txt.includes('pulmon') || txt.includes('bronchio') || txt.includes('asthma') || txt.includes('ventilat') || txt.includes('picu') || txt.includes('critical care') || txt.includes('blood gas')) return 'Pulmonology, PICU & Ventilation';
                  if (txt.includes('cardio') || txt.includes('ecg') || txt.includes('parks')) return 'Cardiology & ECGs';
                  if (txt.includes('endocrin') || txt.includes('dka') || txt.includes('fluid') || txt.includes('diabet')) return 'Endocrinology, Fluids & DKA';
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
                  <details ontoggle="COCKPIT_V37.keepScrollAnchor(this)" style="border:1px solid var(--border-subtle);border-radius:10px;background:var(--bg-surface);">
                    <summary class="v37-shelf-summary" style="padding:10px 12px;font-weight:700;font-size:0.8rem;cursor:pointer;display:flex;justify-content:space-between;align-items:center;">
                      <span>${esc(cat)}</span>
                      <span class="tabular-num" style="font-size:0.72rem;color:var(--accent-text);background:var(--accent-soft);padding:2px 8px;border-radius:999px;">${byCat[cat].length}</span>
                    </summary>
                    <div class="px-3 pb-2.5 divide-y" style="border-color:var(--border-subtle);">
                      ${byCat[cat].map(it => {
                        const targetView = (Array.isArray(it.topics) && it.topics[0] && it.topics[0].view) ? it.topics[0].view : 'ref-library';
                        return `<button type="button" onclick="COCKPIT_V37.openView('${esc(targetView)}')" class="w-full text-left py-2.5 min-h-[44px] flex items-center justify-between gap-2 text-xs hover:opacity-80">
                          <span><b style="color:var(--text-primary);">${esc(it.title || it.filename)}</b>${it.author ? '<span style="color:var(--text-muted);"> · ' + esc(it.author) + '</span>' : ''}</span>
                          <span style="color:var(--accent-text);font-weight:700;white-space:nowrap;">Open →</span>
                        </button>`;
                      }).join('')}
                    </div>
                  </details>
                `).join('');
              })()}
            </div>
          </details>
          <details class="v37-disclosure">
            <summary>Acute Condition Quick-Links → Open Ventilator / Calc Preset ⌄</summary>
            <div class="v37-disclosure-body" style="display:flex;flex-wrap:wrap;gap:8px;">
              <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openInCalcs('fluids-dka')">DKA / SAM → Open Fluids &amp; DKA Preset →</button>
              <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openInCalcs('ventilators')">RDS / Bronchiolitis → Open Ventilator Preset →</button>
              <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openInCalcs('crash-card')">Shock / Arrest → Open Airway &amp; Crash Preset →</button>
              <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('apls')">APLS (7th Ed)</button>
              <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('palf-guide')">PALF</button>
              <button type="button" class="v37-btn-ghost" onclick="COCKPIT_V37.openView('abx-stewardship')">Empiric Sepsis &amp; Abx</button>
            </div>
          </details>
        </div>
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
                    <div style="min-width:0;">
                      <div style="font-size:0.85rem;font-weight:700;color:var(--text-primary);">${esc(it.title)}</div>
                      <div style="font-size:0.75rem;color:var(--text-secondary);">${esc(it.subtitle || '')}</div>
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

  window.COCKPIT_V37 = {
    TABS,
    VIEW_TO_TAB,
    ActivePatient,
    openTab,
    openView,
    openPill,
    toggleSelector,
    toggleSheetFlag,
    selectWorkBed,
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
