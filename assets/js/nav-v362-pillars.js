/* ============================================================================
 * Mayat Study Hub v36.2 — 6-Pillar Bottom-Tab + Unified Sub-Tab Navigation
 *   1. Ward        — Live bedside patient care & calculators
 *   2. Resus       — Zero-scroll emergency cockpit (Red)
 *   3. Guidelines  — SA STG & EML, PHC 2026 Appendices, CHBAH, Unified HIV/TB & Refs
 *   4. Skills      — Clinical examination, procedures, sound lab, ECG & practicals
 *   5. Study       — Books, chapters, Nelson's, Unified Neonatology & AI Tutor
 *   6. Exam        — Unified MCQ/Quiz/Mock Engine, SRS, OSCE, Cases & Progress
 *
 * Includes:
 *   • Sticky Command Search (Cmd/Ctrl+K or 1-tap on mobile) across all 57 tools,
 *     all 435 SA STG sections + 4 PHC Appendices, and all 210 Formulary drugs.
 *   • Top-4 Pinned Favourites on Home Dashboard (customisable, localStorage).
 *   • 4 Unified Merged Tab Switchers (HIV/TB, Reference Libraries, Neonatology, Exam Engine).
 *   • 100% backward compatible with all 57 views, bookmarks, and deep links.
 * ============================================================================ */
(function () {
  'use strict';

  const PINS_KEY = 'mayat_v362_top4_pins';
  const LAST_PILLAR_VIEW_KEY = 'mayat_v362_pillar_last_view';

  const DEFAULT_PINS = ['dosing-calculator', 'stg-eml', 'ward-rounds', 'mcq-bank'];

  const PILLARS = [
    {
      id: 'ward',
      label: 'Ward',
      shortLabel: 'Ward',
      defaultView: 'ward-rounds',
      isResus: false,
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 7v11m0-4h18m0 4v-6a3 3 0 0 0-3-3H7a4 4 0 0 0-4 4"/><circle cx="7" cy="9" r="2"/></svg>',
      items: [
        { view: 'ward-rounds', label: 'Ward Rounds' },
        { view: 'dosing-calculator', label: 'Dosing (210)' },
        { view: 'fluids-dka', label: 'Fluids, SAM & DKA' },
        { view: 'ventilators', label: 'Ventilators' },
        { view: 'blood-gas', label: 'Blood Gas Lab' },
        { view: 'bedside-scores', label: 'Scores & EPI-SA' },
        { view: 'growth-bp', label: 'Growth, BP & Renal' },
        { view: 'road-to-health', label: 'Road to Health' },
        { view: 'iv-clash-guard', label: 'IV Clash Guard' },
        { view: 'scanner', label: 'Snap & Analyze' },
        { view: 'realtime-pt', label: 'Real Time PT' },
        { view: 'trajectory-engine', label: 'Serial Trajectory (Δ)' }
      ]
    },
    {
      id: 'resus',
      label: 'Resus',
      shortLabel: 'Resus',
      defaultView: 'crash-card',
      isResus: true,
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83"/><circle cx="12" cy="12" r="4"/></svg>',
      items: [
        { view: 'crash-card', label: 'Crash Card & Infusions' },
        { view: 'apls', label: 'APLS (7th Ed)' },
        { view: 'tox-blood', label: 'Tox & Blood' },
        { view: 'abx-stewardship', label: 'Empiric Sepsis & Abx' },
        { view: 'palf-guide', label: 'Acute Liver Failure' },
        { view: 'specialty-emergencies', label: 'Haem-Onc, Endo & Renal' },
        { view: 'neonatal-workbench', label: 'NICU Resus (STG Ch.19)' }
      ]
    },
    {
      id: 'guidelines',
      label: 'Guidelines',
      shortLabel: 'Guides',
      defaultView: 'stg-eml',
      isResus: false,
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 7h8M8 11h6"/></svg>',
      items: [
        { view: 'stg-eml', label: 'SA STG & EML (Jul 2026)' },
        { view: 'chbah-2024', label: 'CHBAH 2024' },
        { view: 'paed-protocols', label: 'Burns, NAI, ARF & Pain' },
        { view: 'hiv-tb', label: 'HIV & TB Hub' },
        { view: 'ref-library', label: 'Reference Library' }
      ]
    },
    {
      id: 'skills',
      label: 'Clinical Skills',
      shortLabel: 'Skills',
      defaultView: 'clinical-skills',
      isResus: false,
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>',
      items: [
        { view: 'clinical-skills', label: 'Clinical Skills (Dangor)' },
        { view: 'bedside-manual', label: 'How to Approach a Patient' },
        { view: 'exam-lab', label: 'Clinical Exam Lab' },
        { view: 'procedures', label: 'Procedures (50+ Skills)' },
        { view: 'sound-lab', label: 'Auscultation Sound Lab' },
        { view: 'growth-detective', label: 'Growth & OFC Detective' },
        { view: 'ecg', label: 'ECG Mastery' },
        { view: 'toolkit', label: 'Registrar Toolkit' }
      ]
    },
    {
      id: 'study',
      label: 'Study',
      shortLabel: 'Study',
      defaultView: 'library',
      isResus: false,
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
      items: [
        { view: 'library', label: 'Study Library' },
        { view: 'lets-study', label: 'Guided Chapters (25)' },
        { view: 'nelson-7e', label: 'Nelson’s Essentials' },
        { view: 'neonatal', label: 'Neonatology Hub' },
        { view: 'specialists', label: 'Specialist Notes' },
        { view: 'ai-tutor', label: 'Paediatric AI Tutor' },
        { view: 'bookmarks', label: 'Bookmarks & Notes' }
      ]
    },
    {
      id: 'exam',
      label: 'Exam',
      shortLabel: 'Exam',
      defaultView: 'mcq-bank',
      isResus: false,
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
      items: [
        { view: 'mcq-bank', label: 'MCQ / Quiz / Mock' },
        { view: 'flashcards', label: 'Flashcards (SRS)' },
        { view: 'cases', label: 'Clinical Cases' },
        { view: 'osce', label: 'OSCE & Viva Prep' },
        { view: 'high-yield', label: 'Wits High-Yield' },
        { view: 'biostats-ebm', label: 'Biostats & EBM' },
        { view: 'wits-mmed', label: 'Wits MMed' },
        { view: 'ddx-framework', label: 'DDx Framework' },
        { view: 'safety-triage', label: '5-Bed Triage Drill' },
        { view: 'tracker', label: 'Progress Tracker' },
        { view: 'planner', label: 'Revision Planner' },
        { view: 'account', label: 'Profile & Sync' }
      ]
    }
  ];

  // 4 Unified Merged Tab Switchers for overlapping pairs/groups
  const MERGED_GROUPS = [
    {
      id: 'hiv-tb-unified',
      title: 'Unified HIV & TB Hub',
      views: ['hiv-tb', 'tb-hiv-corner'],
      tabs: [
        { view: 'hiv-tb', label: 'HIV / ART & TB Dosing (SA 2026)' },
        { view: 'tb-hiv-corner', label: 'TB & HIV Guides & Flashcards' },
        { action: 'phc-arv', label: 'PHC Annexure A ARV Chart ↗' }
      ]
    },
    {
      id: 'ref-unified',
      title: 'Unified Reference Library',
      views: ['ref-library', 'reference'],
      tabs: [
        { view: 'ref-library', label: 'Master Reference Library (133 Sources)' },
        { view: 'reference', label: 'Quick Guidelines & Sources' }
      ]
    },
    {
      id: 'neo-unified',
      title: 'Unified Neonatology Hub',
      views: ['neonatal-workbench', 'neonatal', 'neonatal-imaging'],
      tabs: [
        { view: 'neonatal-workbench', label: 'NICU Workbench (STG Ch. 19)' },
        { view: 'neonatal', label: 'Neonatal Teaching (CHBAH)' },
        { view: 'neonatal-imaging', label: 'Neonatal Imaging (17 Ch)' }
      ]
    },
    {
      id: 'exam-unified',
      title: 'Unified Exam Engine',
      views: ['mcq-bank', 'quizzes', 'mock-exam'],
      tabs: [
        { view: 'mcq-bank', label: 'MCQ Question Bank' },
        { view: 'quizzes', label: 'Interactive Quizzes' },
        { view: 'mock-exam', label: '50-Q Mock Exam' }
      ]
    }
  ];

  // Map every single one of the 57 views to its pillar
  const VIEW_TO_PILLAR = {};
  PILLARS.forEach(p => {
    p.items.forEach(it => {
      if (!VIEW_TO_PILLAR[it.view]) VIEW_TO_PILLAR[it.view] = p.id;
    });
  });
  // Explicit overrides for merged secondary views
  VIEW_TO_PILLAR['tb-hiv-corner'] = 'guidelines';
  VIEW_TO_PILLAR['reference'] = 'guidelines';
  VIEW_TO_PILLAR['neonatal-imaging'] = 'study';
  VIEW_TO_PILLAR['quizzes'] = 'exam';
  VIEW_TO_PILLAR['mock-exam'] = 'exam';

  let _activeView = 'dashboard';
  let _cmdOpen = false;
  let _cmdQuery = '';
  let _cmdResults = [];
  let _cmdIdx = 0;
  let _pinEditorOpen = false;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function getTop4Pins() {
    const saved = readJson(PINS_KEY, null);
    if (Array.isArray(saved) && saved.length === 4) return saved;
    return DEFAULT_PINS.slice();
  }

  function getAllToolsCatalog() {
    const out = [];
    const seen = new Set();
    const navBtns = document.querySelectorAll('#mainNav button[data-view]');
    navBtns.forEach(btn => {
      const view = btn.getAttribute('data-view');
      if (!view || seen.has(view)) return;
      seen.add(view);
      const span = btn.querySelector('span.truncate') || btn.querySelector('span');
      const label = (span ? span.textContent : btn.textContent || view).trim().replace(/\s+/g, ' ');
      const pillarId = VIEW_TO_PILLAR[view] || 'ward';
      const pillar = PILLARS.find(p => p.id === pillarId);
      out.push({ view, label, pillarLabel: pillar ? pillar.label : 'Hub' });
    });
    if (!out.length) {
      PILLARS.forEach(p => p.items.forEach(it => {
        if (!seen.has(it.view)) {
          seen.add(it.view);
          out.push({ view: it.view, label: it.label, pillarLabel: p.label });
        }
      }));
    }
    return out;
  }

  function getToolLabel(viewId) {
    const catalog = getAllToolsCatalog();
    const hit = catalog.find(t => t.view === viewId);
    if (hit) return hit.label;
    for (const p of PILLARS) {
      const it = p.items.find(x => x.view === viewId);
      if (it) return it.label;
    }
    return viewId;
  }

  function getActivePillarId(viewId) {
    if (!viewId || viewId === 'dashboard') return null;
    return VIEW_TO_PILLAR[viewId] || 'ward';
  }

  function navigateTo(viewId) {
    if (window.HUB && typeof window.HUB.navigate === 'function') {
      window.HUB.navigate(viewId);
    }
  }

  function openPillar(pillarId) {
    const p = PILLARS.find(x => x.id === pillarId);
    if (!p) return;
    const lastMap = readJson(LAST_PILLAR_VIEW_KEY, {});
    const target = (lastMap[pillarId] && VIEW_TO_PILLAR[lastMap[pillarId]] === pillarId)
      ? lastMap[pillarId]
      : p.defaultView;
    navigateTo(target);
  }

  function renderPillarStrip() {
    let strip = document.getElementById('pillarNavStrip');
    const main = document.getElementById('mainContent');
    const viewRoot = document.getElementById('viewRoot');
    if (!main || !viewRoot) return;
    if (!strip) {
      strip = document.createElement('div');
      strip.id = 'pillarNavStrip';
      strip.className = 'no-print';
      if (document.body && document.body.classList && document.body.classList.contains('v37-cockpit-active')) return;
      const bedStrip = document.getElementById('wardBedStripRoot');
      main.insertBefore(strip, bedStrip || viewRoot);
    }

    const activePillarId = getActivePillarId(_activeView);
    const activePillar = PILLARS.find(p => p.id === activePillarId) || null;

    const desktopRow = `
      <div class="pillar-desktop-row" role="navigation" aria-label="Primary 6-Pillar Navigation">
        <button type="button" onclick="NAV_V362.goHome()" class="pillar-btn ${_activeView === 'dashboard' ? 'active' : ''}">
          <span>Home</span>
        </button>
        ${PILLARS.map(p => `
          <button type="button" onclick="NAV_V362.openPillar('${p.id}')" class="pillar-btn ${p.isResus ? 'pillar-resus' : ''} ${activePillarId === p.id ? 'active' : ''}">
            <span class="w-4 h-4 inline-flex items-center justify-center">${p.icon}</span>
            <span>${esc(p.label)}</span>
          </button>
        `).join('')}
        <button type="button" onclick="NAV_V362.openCommandSearch()" class="ml-auto px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs transition" title="Quick Command Search (Cmd/Ctrl+K)">
          <span>Quick Jump</span>
          <kbd class="px-1.5 py-0.5 rounded bg-slate-700 text-[10px] font-mono text-teal-300">⌘K</kbd>
        </button>
      </div>
    `;

    const subTabRow = activePillar ? `
      <div class="pillar-subtabs" role="tablist" aria-label="${esc(activePillar.label)} Sub-Tabs">
        <span class="text-[10px] font-black uppercase tracking-wider px-1.5 ${activePillar.isResus ? 'text-rose-700' : 'text-teal-700'} shrink-0">${esc(activePillar.label)}</span>
        ${activePillar.items.map(it => {
          const isMergedHit = MERGED_GROUPS.some(g => g.views.includes(it.view) && g.views.includes(_activeView));
          const isActive = _activeView === it.view || isMergedHit;
          return `
            <button type="button" role="tab" aria-selected="${isActive ? 'true' : 'false'}"
              onclick="HUB.navigate('${esc(it.view)}')"
              class="pillar-subtab-btn ${activePillar.isResus ? 'resus-sub' : ''} ${isActive ? 'active' : ''}">
              ${esc(it.label)}
            </button>
          `;
        }).join('')}
      </div>
    ` : '';

    strip.innerHTML = desktopRow + subTabRow;
    strip.style.display = (desktopRow || subTabRow) ? '' : 'none';
  }

  function renderMobileBottomBar() {
    let bar = document.getElementById('mobilePillarBar');
    if (!bar) {
      bar = document.createElement('nav');
      bar.id = 'mobilePillarBar';
      bar.setAttribute('aria-label', '6-Pillar Mobile Navigation');
      document.body.appendChild(bar);
    }
    const activePillarId = getActivePillarId(_activeView);
    bar.innerHTML = PILLARS.map(p => `
      <button type="button" onclick="NAV_V362.openPillar('${p.id}')"
        class="mob-pillar-btn ${p.isResus ? 'mob-resus' : ''} ${activePillarId === p.id ? 'active' : ''}"
        aria-label="${esc(p.label)}">
        ${p.icon}
        <span>${esc(p.shortLabel)}</span>
        <span class="mob-pill-dot"></span>
      </button>
    `).join('');
  }

  function injectMergedGroupTabs() {
    const viewRoot = document.getElementById('viewRoot');
    if (!viewRoot) return;
    const existing = document.getElementById('mergedPairTabs');
    if (existing) existing.remove();

    const grp = MERGED_GROUPS.find(g => g.views.includes(_activeView));
    if (!grp) return;

    const div = document.createElement('div');
    div.id = 'mergedPairTabs';
    div.className = 'no-print';
    div.innerHTML = `
      <span class="text-[11px] font-black uppercase tracking-wider text-teal-900 mr-1">${esc(grp.title)}:</span>
      ${grp.tabs.map(t => {
        if (t.action === 'phc-arv') {
          return `<button type="button" onclick="window.STG_MODULE && STG_MODULE.openPhcAppendix('phc_app4_paed_dosing')" class="merged-tab-btn">${esc(t.label)}</button>`;
        }
        const isActive = _activeView === t.view;
        return `<button type="button" onclick="HUB.navigate('${esc(t.view)}')" class="merged-tab-btn ${isActive ? 'active' : ''}">${esc(t.label)}</button>`;
      }).join('')}
    `;
    viewRoot.prepend(div);
  }

  function injectHomePinnedStrip() {
    const viewRoot = document.getElementById('viewRoot');
    if (!viewRoot) return;
    const existing = document.getElementById('homePinnedStrip');
    if (existing) existing.remove();
    if (_activeView !== 'dashboard') return;

    const pins = getTop4Pins();
    const wrap = document.createElement('section');
    wrap.id = 'homePinnedStrip';
    wrap.className = 'no-print';
    wrap.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div>
          <span class="text-[10px] font-black uppercase tracking-wider text-teal-700">Your Top 4 One-Tap Shortcuts</span>
          <h2 class="text-sm font-extrabold text-slate-900">Pinned Favourites</h2>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="NAV_V362.openCommandSearch()" class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold">Search All 57 Tools • ⌘K</button>
          <button type="button" onclick="NAV_V362.openPinEditor()" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold border border-slate-200">Edit Pins</button>
        </div>
      </div>
      <div class="pinned-grid">
        ${pins.map((v, idx) => {
          const pId = VIEW_TO_PILLAR[v] || 'ward';
          const p = PILLARS.find(x => x.id === pId);
          return `
            <button type="button" onclick="HUB.navigate('${esc(v)}')" class="pinned-card">
              <span class="text-[10px] font-black uppercase ${p && p.isResus ? 'text-rose-700' : 'text-teal-700'}">#${idx + 1} • ${esc(p ? p.label : 'Hub')}</span>
              <span class="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">${esc(getToolLabel(v))}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
    viewRoot.prepend(wrap);
  }

  function injectMobileCommandBtn() {
    const topBar = document.getElementById('v9TopBar');
    if (!topBar || document.getElementById('v362CmdTriggerBtn')) return;
    const btnGroup = topBar.querySelector('div.flex.flex-wrap');
    if (!btnGroup) return;
    const btn = document.createElement('button');
    btn.id = 'v362CmdTriggerBtn';
    btn.type = 'button';
    btn.onclick = () => openCommandSearch();
    btn.className = 'px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-[11px] inline-flex items-center gap-1 shadow-xs transition';
    btn.title = 'Quick Command Search across all 57 tools, 435 STG sections & 210 drugs (Cmd/Ctrl+K)';
    btn.innerHTML = '<span>⌘K Jump</span>';
    btnGroup.prepend(btn);
  }

  // ---- Command Search Palette (57 Tools + 435 STG Sections + 4 PHC Appendices + 210 Drugs) ----
  function computeCommandResults(q) {
    const query = String(q || '').trim().toLowerCase();
    const results = [];

    // 1. All 57 Tools
    const tools = getAllToolsCatalog();
    tools.forEach(t => {
      if (!query || (t.label + ' ' + t.view + ' ' + t.pillarLabel).toLowerCase().includes(query)) {
        results.push({
          group: 'Tools & Modules',
          title: t.label,
          sub: `${t.pillarLabel} Pillar`,
          run: () => navigateTo(t.view)
        });
      }
    });

    // 2. PHC 2026 Appendices
    const phcLinks = [
      { key: 'phc_app4_paed_dosing', title: 'PHC App IV: 31 Paediatric Weight-Band Tables + Annexure A ARVs', kw: 'phc appendix iv dosing weight band arv dolutegravir rifampicin' },
      { key: 'phc_app1_asthma_pef', title: 'PHC App I: Asthma PEF Calculator & Monitoring (100–180 cm)', kw: 'phc appendix i asthma peak flow pef reversibility diurnal act' },
      { key: 'phc_app2_resp_devices', title: 'PHC App II: Spacers, Inhalers (A–E) & Jet Nebuliser Protocol', kw: 'phc appendix ii spacer mdi dpi nebuliser inhaler technique' },
      { key: 'phc_app5_comparative_doses', title: 'PHC App V: Comparative ICS (>=12 yr) & Statin/PI-ARV Doses', kw: 'phc appendix v ics beclometasone budesonide statin atorvastatin protease inhibitor' }
    ];
    phcLinks.forEach(a => {
      if (!query || (a.title + ' ' + a.kw).toLowerCase().includes(query)) {
        results.push({
          group: 'PHC 2026 Appendices',
          title: a.title,
          sub: 'Interactive SA NDoH PHC Appendix',
          run: () => window.STG_MODULE && window.STG_MODULE.openPhcAppendix(a.key)
        });
      }
    });

    // 3. All 210 Dosing Formulary Drugs
    const formulary = (window.HUB_DOSING_FORMULARY && window.HUB_DOSING_FORMULARY.drugs) || [];
    if (query.length >= 2) {
      let drugHits = 0;
      for (const dr of formulary) {
        const hay = `${dr.name || ''} ${dr.brands || ''} ${dr.category || ''}`.toLowerCase();
        if (hay.includes(query)) {
          results.push({
            group: 'Formulary Drugs (210)',
            title: dr.name,
            sub: `${dr.category || 'Drug'}${dr.brands ? ' • ' + dr.brands : ''}`,
            run: () => {
              navigateTo('dosing-calculator');
              setTimeout(() => {
                if (window.DOSING_CALC && typeof window.DOSING_CALC.selectDrug === 'function') {
                  window.DOSING_CALC.selectDrug(dr.id);
                }
              }, 30);
            }
          });
          if (++drugHits >= 8) break;
        }
      }
    }

    // 4. All 435 SA STG & EML Sections
    const stgSections = (window.HUB_STG_EML && window.HUB_STG_EML.sections) || [];
    if (query.length >= 2) {
      let stgHits = 0;
      for (const s of stgSections) {
        const hay = `${s.sectionNum || ''} ${s.title || ''} ${s.icd10 || ''} ${s.chapterTitle || ''}`.toLowerCase();
        if (hay.includes(query)) {
          results.push({
            group: 'SA STG & EML Sections (435)',
            title: `Sec ${s.sectionNum}: ${s.title}`,
            sub: `Ch ${s.chapterNum}: ${s.chapterTitle} • STG p. ${s.stgPageStart}`,
            run: () => window.STG_MODULE && window.STG_MODULE.jumpToSectionNum(s.sectionNum)
          });
          if (++stgHits >= 8) break;
        }
      }
    }

    return results.slice(0, query ? 24 : 12);
  }

  function renderCommandModal() {
    let modal = document.getElementById('cmdPaletteModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'cmdPaletteModal';
      modal.className = 'hidden';
      modal.onclick = (e) => { if (e.target === modal) closeCommandSearch(); };
      document.body.appendChild(modal);
    }
    if (!_cmdOpen) {
      modal.classList.add('hidden');
      return;
    }
    modal.classList.remove('hidden');
    _cmdResults = computeCommandResults(_cmdQuery);
    if (_cmdIdx >= _cmdResults.length) _cmdIdx = 0;

    modal.innerHTML = `
      <div class="cmd-panel" role="dialog" aria-modal="true" aria-label="Quick Command Search">
        <div class="p-3.5 border-b border-slate-200 flex items-center gap-2">
          <input id="v362CmdInput" type="search" value="${esc(_cmdQuery)}"
            placeholder="Jump to any of 57 tools, 435 STG sections, or 210 drugs..."
            class="flex-1 px-3 py-2 rounded-xl border-2 border-teal-600 bg-slate-50 focus:bg-white text-sm font-semibold text-slate-900 focus:outline-none" />
          <button type="button" onclick="NAV_V362.closeCommandSearch()" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-700">Esc</button>
        </div>
        <div class="overflow-y-auto p-2.5 space-y-1 flex-1">
          ${_cmdResults.map((r, i) => `
            <button type="button" onclick="NAV_V362.runCmdIndex(${i})" class="cmd-item ${i === _cmdIdx ? 'selected' : ''}">
              <div class="min-w-0">
                <div class="text-xs sm:text-sm font-extrabold text-slate-900 truncate">${esc(r.title)}</div>
                <div class="text-[11px] text-slate-500 truncate">${esc(r.sub)}</div>
              </div>
              <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-extrabold shrink-0">${esc(r.group)}</span>
            </button>
          `).join('') || '<div class="p-6 text-center text-xs text-slate-500">No matching tool, STG section, or drug found.</div>'}
        </div>
      </div>
    `;

    const inp = document.getElementById('v362CmdInput');
    if (inp) {
      inp.focus();
      try { const len = inp.value.length; inp.setSelectionRange(len, len); } catch (e) {}
      inp.oninput = (e) => { _cmdQuery = e.target.value; _cmdIdx = 0; renderCommandModal(); };
      inp.onkeydown = (e) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); _cmdIdx = Math.min(_cmdResults.length - 1, _cmdIdx + 1); renderCommandModal(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); _cmdIdx = Math.max(0, _cmdIdx - 1); renderCommandModal(); }
        else if (e.key === 'Enter' && _cmdResults[_cmdIdx]) { e.preventDefault(); runCmdIndex(_cmdIdx); }
        else if (e.key === 'Escape') { e.preventDefault(); closeCommandSearch(); }
      };
    }
  }

  function openCommandSearch() {
    _cmdOpen = true;
    _cmdQuery = '';
    _cmdIdx = 0;
    renderCommandModal();
  }

  function closeCommandSearch() {
    _cmdOpen = false;
    renderCommandModal();
  }

  function runCmdIndex(idx) {
    const item = _cmdResults[idx];
    closeCommandSearch();
    if (item && typeof item.run === 'function') item.run();
  }

  // ---- Top-4 Pin Editor Modal ----
  function renderPinEditor() {
    let modal = document.getElementById('pinEditorModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'pinEditorModal';
      modal.className = 'hidden fixed inset-0 z-[95] bg-slate-950/60 flex items-center justify-center p-4';
      modal.onclick = (e) => { if (e.target === modal) closePinEditor(); };
      document.body.appendChild(modal);
    }
    if (!_pinEditorOpen) {
      modal.classList.add('hidden');
      return;
    }
    modal.classList.remove('hidden');
    const pins = getTop4Pins();
    const tools = getAllToolsCatalog();
    modal.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-5 space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-black text-slate-900">Choose Your Top 4 Pinned Favourites</h3>
          <button type="button" onclick="NAV_V362.closePinEditor()" class="px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-bold text-slate-700">Close</button>
        </div>
        <div class="space-y-2.5">
          ${[0, 1, 2, 3].map(slot => `
            <div>
              <label class="block text-[10px] font-extrabold uppercase text-slate-500 mb-1">Shortcut #${slot + 1}</label>
              <select id="v362PinSlot${slot}" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-900">
                ${tools.map(t => `<option value="${esc(t.view)}" ${pins[slot] === t.view ? 'selected' : ''}>${esc(t.label)} (${esc(t.pillarLabel)})</option>`).join('')}
              </select>
            </div>
          `).join('')}
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" onclick="NAV_V362.resetPins()" class="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700">Reset Defaults</button>
          <button type="button" onclick="NAV_V362.savePins()" class="px-4 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold">Save Top 4</button>
        </div>
      </div>
    `;
  }

  function openPinEditor() { _pinEditorOpen = true; renderPinEditor(); }
  function closePinEditor() { _pinEditorOpen = false; renderPinEditor(); }
  function savePins() {
    const next = [0, 1, 2, 3].map(i => {
      const el = document.getElementById('v362PinSlot' + i);
      return el ? el.value : DEFAULT_PINS[i];
    });
    writeJson(PINS_KEY, next);
    closePinEditor();
    injectHomePinnedStrip();
  }
  function resetPins() {
    writeJson(PINS_KEY, DEFAULT_PINS.slice());
    closePinEditor();
    injectHomePinnedStrip();
  }

  function onViewChanged(viewId) {
    _activeView = viewId || 'dashboard';
    const pId = getActivePillarId(_activeView);
    if (pId) {
      const lastMap = readJson(LAST_PILLAR_VIEW_KEY, {});
      lastMap[pId] = _activeView;
      writeJson(LAST_PILLAR_VIEW_KEY, lastMap);
    }
    renderPillarStrip();
    renderMobileBottomBar();
    // Allow app.js view render to finish, then inject merged tabs or home pins
    setTimeout(() => {
      injectMergedGroupTabs();
      injectHomePinnedStrip();
    }, 0);
  }

  function hookHubNavigate() {
    if (!window.HUB || typeof window.HUB.navigate !== 'function' || window.HUB._v362Hooked) return;
    window.HUB._v362Hooked = true;
    const origNav = window.HUB.navigate.bind(window.HUB);
    window.HUB.navigate = function (view, opts) {
      const res = origNav(view, opts);
      onViewChanged(view);
      return res;
    };
  }

  function init() {
    injectMobileCommandBtn();
    hookHubNavigate();
    renderPillarStrip();
    renderMobileBottomBar();
    injectHomePinnedStrip();

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (_cmdOpen) closeCommandSearch();
        else openCommandSearch();
      }
    });

    // Retry hook briefly in case app.js finishes async init
    let tries = 0;
    const timer = setInterval(() => {
      hookHubNavigate();
      injectMobileCommandBtn();
      if ((window.HUB && window.HUB._v362Hooked) || ++tries > 20) clearInterval(timer);
    }, 150);
  }

  window.NAV_V362 = {
    PILLARS,
    MERGED_GROUPS,
    VIEW_TO_PILLAR,
    openPillar,
    goHome: () => navigateTo('dashboard'),
    openCommandSearch,
    closeCommandSearch,
    runCmdIndex,
    openPinEditor,
    closePinEditor,
    savePins,
    resetPins,
    computeCommandResults,
    onViewChanged
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
