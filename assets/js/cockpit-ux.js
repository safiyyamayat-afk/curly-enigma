/* Mayat Study Hub v35.0 — Clinical Cockpit UX
 * 1-Tap Emergency/Resus Mode, Pinned/Recent Sidebar Strip, Collapsible Sidebar Folders,
 * Personal Ward Pearls, Weak Spots/Ward Review Queue, 1-Click JSON Backup/Restore,
 * and Clinical Governance / Flag Discrepancy QA Tool.
 */
(function () {
  'use strict';

  const KEYS = {
    PINNED: 'mayat_pinned_views_v1',
    RECENT: 'mayat_recent_views_v1',
    GROUPS: 'mayat_nav_groups_v1',
    PEARLS: 'mayat_ward_pearls_v1',
    SEARCHES: 'mayat_recent_searches_v1',
    QA_FLAGS: 'mayat_qa_flags_v1'
  };

  const RESUS_VIEWS = new Set([
    'bedside-manual',
    'neonatal-workbench',
    'crash-card',
    'apls',
    'dosing-calculator',
    'fluids-dka',
    'ventilators',
    'tox-blood',
    'abx-stewardship',
    'blood-gas',
    'palf-guide',
    'specialty-emergencies'
  ]);

  let _resusActive = false;
  let _currentView = 'dashboard';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escJsAttr(s) {
    return String(s == null ? '' : s)
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/"/g, '&quot;')
      .replace(/\r?\n/g, ' ');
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
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function getViewLabel(viewId) {
    const btn = document.querySelector(`#mainNav button[data-view="${CSS.escape(viewId)}"]`);
    if (!btn) return viewId;
    const span = btn.querySelector('span.truncate') || btn.querySelector('span');
    return (span ? span.textContent : btn.textContent || viewId).trim().replace(/\s+/g, ' ');
  }

  function injectStyles() {
    if (document.getElementById('cockpitUxStyles')) return;
    const style = document.createElement('style');
    style.id = 'cockpitUxStyles';
    style.textContent = `
      body.resus-cockpit-mode #mainNav button[data-view]:not(.resus-allowed) { display: none !important; }
      body.resus-cockpit-mode #mainNav .cockpit-nav-group.resus-empty { display: none !important; }
      body.resus-cockpit-mode #v9TopBar { border-color: #e11d48 !important; box-shadow: 0 0 0 2px rgba(225,29,72,0.18) !important; }
      .cockpit-group-btn { width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 4px 10px; border-radius: 8px; cursor: pointer; transition: background 0.15s; }
      .cockpit-group-btn:hover { background: rgba(148,163,184,0.12); }
      .cockpit-group-items.collapsed { display: none; }
      .cockpit-chevron { transition: transform 0.18s ease; display: inline-block; font-size: 10px; opacity: 0.75; }
      .cockpit-group-btn[aria-expanded="false"] .cockpit-chevron { transform: rotate(-90deg); }
    `;
    document.head.appendChild(style);
  }

  function initCollapsibleNav() {
    const nav = document.getElementById('mainNav');
    if (!nav || nav.dataset.cockpitInit === '1') return;
    nav.dataset.cockpitInit = '1';

    const savedState = readJson(KEYS.GROUPS, {});
    const sections = Array.from(nav.children).filter(el => el.tagName === 'DIV');

    // Insert Pinned & Recent container right after section 0 (Core Essentials)
    const quickStrip = document.createElement('div');
    quickStrip.id = 'cockpitQuickStrip';
    quickStrip.className = 'space-y-1 pt-1';
    if (sections.length > 0 && sections[0].nextSibling) {
      nav.insertBefore(quickStrip, sections[0].nextSibling);
    } else {
      nav.appendChild(quickStrip);
    }

    sections.forEach((sec, idx) => {
      if (idx === 0) {
        // Core Essentials stays always open
        sec.querySelectorAll('button[data-view]').forEach(b => {
          if (RESUS_VIEWS.has(b.getAttribute('data-view'))) b.classList.add('resus-allowed');
        });
        return;
      }
      const labelDiv = sec.firstElementChild;
      if (!labelDiv || labelDiv.tagName !== 'DIV') return;
      const buttons = Array.from(sec.querySelectorAll(':scope > button[data-view]'));
      if (buttons.length === 0) return;

      const title = labelDiv.textContent.trim();
      const groupId = 'grp-' + idx + '-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24);
      sec.classList.add('cockpit-nav-group');
      sec.dataset.groupId = groupId;

      let hasResus = false;
      buttons.forEach(b => {
        if (RESUS_VIEWS.has(b.getAttribute('data-view'))) {
          b.classList.add('resus-allowed');
          hasResus = true;
        }
      });
      if (!hasResus) sec.classList.add('resus-empty');

      // Default: keep group 1 (On-Call Emergency) open, collapse others unless user opened them
      const isOpen = savedState[groupId] !== undefined ? !!savedState[groupId] : (idx === 1);

      const headerBtn = document.createElement('button');
      headerBtn.type = 'button';
      headerBtn.className = 'cockpit-group-btn text-[10px] font-bold uppercase tracking-wider text-teal-400/90';
      headerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      headerBtn.innerHTML = `<span class="truncate">${esc(title)}</span><span class="flex items-center gap-1.5 shrink-0"><span class="px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-400 text-[9px]">${buttons.length}</span><span class="cockpit-chevron">▾</span></span>`;

      const wrap = document.createElement('div');
      wrap.className = 'cockpit-group-items space-y-0.5 mt-0.5' + (isOpen ? '' : ' collapsed');
      buttons.forEach(b => wrap.appendChild(b));

      headerBtn.addEventListener('click', function () {
        const nowOpen = wrap.classList.contains('collapsed');
        wrap.classList.toggle('collapsed', !nowOpen);
        headerBtn.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
        const st = readJson(KEYS.GROUPS, {});
        st[groupId] = nowOpen;
        writeJson(KEYS.GROUPS, st);
      });

      sec.replaceChild(headerBtn, labelDiv);
      sec.appendChild(wrap);
    });

    renderQuickStrip();
  }

  function renderQuickStrip() {
    const strip = document.getElementById('cockpitQuickStrip');
    if (!strip) return;
    const pinned = readJson(KEYS.PINNED, []);
    const recent = readJson(KEYS.RECENT, []).filter(v => !pinned.includes(v) && v !== 'bedside-manual' && v !== 'neonatal-workbench' && v !== 'dashboard').slice(0, 4);
    const isCurrentPinned = pinned.includes(_currentView);

    if (!pinned.length && !recent.length) {
      strip.innerHTML = `
        <div class="px-2.5 py-1.5 rounded-lg bg-slate-800/60 border border-slate-800 flex items-center justify-between gap-2">
          <span class="text-[10px] text-slate-400">Pin your current rotation tabs</span>
          <button type="button" onclick="COCKPIT_UX.togglePinCurrent()" class="text-[10px] font-bold text-teal-300 hover:text-teal-200">☆ Pin Tab</button>
        </div>`;
      return;
    }

    strip.innerHTML = `
      <div class="px-2 pb-0.5 flex items-center justify-between">
        <span class="text-[10px] font-bold uppercase tracking-wider text-amber-300/90">Pinned &amp; Recent</span>
        <button type="button" onclick="COCKPIT_UX.togglePinCurrent()" class="text-[10px] font-bold ${isCurrentPinned ? 'text-amber-300' : 'text-slate-400 hover:text-teal-300'}" title="Pin or unpin the active tab">${isCurrentPinned ? '★ Pinned' : '☆ Pin Active'}</button>
      </div>
      <div class="flex flex-wrap gap-1 px-1">
        ${pinned.map(v => `
          <button type="button" onclick="HUB.navigate('${escJsAttr(v)}')" class="px-2 py-1 rounded-md bg-amber-950/60 border border-amber-500/40 hover:bg-amber-900/60 text-amber-100 text-[10px] font-bold truncate max-w-[125px]" title="${esc(getViewLabel(v))}">★ ${esc(getViewLabel(v))}</button>`).join('')}
        ${recent.map(v => `
          <button type="button" onclick="HUB.navigate('${escJsAttr(v)}')" class="px-2 py-1 rounded-md bg-slate-800/90 hover:bg-slate-700 text-slate-200 text-[10px] font-semibold truncate max-w-[125px]" title="${esc(getViewLabel(v))}">${esc(getViewLabel(v))}</button>`).join('')}
      </div>`;
  }

  function recordViewVisit(viewId) {
    if (!viewId) return;
    _currentView = viewId;
    const recent = readJson(KEYS.RECENT, []).filter(v => v !== viewId);
    recent.unshift(viewId);
    writeJson(KEYS.RECENT, recent.slice(0, 6));

    // Auto-expand the sidebar group containing this view
    const btn = document.querySelector(`#mainNav button[data-view="${CSS.escape(viewId)}"]`);
    if (btn) {
      const grp = btn.closest('.cockpit-nav-group');
      if (grp) {
        const wrap = grp.querySelector('.cockpit-group-items');
        const hdr = grp.querySelector('.cockpit-group-btn');
        if (wrap && wrap.classList.contains('collapsed')) {
          wrap.classList.remove('collapsed');
          if (hdr) hdr.setAttribute('aria-expanded', 'true');
        }
      }
    }
    renderQuickStrip();
  }

  function togglePinCurrent() {
    if (!_currentView) return;
    let pinned = readJson(KEYS.PINNED, []);
    if (pinned.includes(_currentView)) {
      pinned = pinned.filter(v => v !== _currentView);
    } else {
      pinned.unshift(_currentView);
      pinned = pinned.slice(0, 8);
    }
    writeJson(KEYS.PINNED, pinned);
    renderQuickStrip();
  }

  function toggleResusMode(forceState) {
    _resusActive = typeof forceState === 'boolean' ? forceState : !_resusActive;
    document.body.classList.toggle('resus-cockpit-mode', _resusActive);
    const btn = document.getElementById('cockpitResusBtn');
    if (btn) {
      btn.className = _resusActive
        ? 'px-2.5 py-1 rounded-lg bg-rose-600 text-white font-extrabold text-[11px] flex items-center gap-1 shadow-md ring-2 ring-rose-300 transition'
        : 'px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-300 font-extrabold text-[11px] flex items-center gap-1 transition';
      btn.innerHTML = _resusActive ? '<span>🚨 Exit Resus</span>' : '<span>🚨 Resus Mode</span>';
    }
    let banner = document.getElementById('resusModeBanner');
    if (_resusActive) {
      if (!banner) {
        banner = document.createElement('div');
        banner.id = 'resusModeBanner';
        banner.className = 'no-print mb-4 px-4 py-2.5 rounded-2xl bg-rose-700 text-white flex flex-wrap items-center justify-between gap-2 text-xs shadow-md';
        banner.innerHTML = `
          <div class="font-bold">🚨 ON-CALL RESUS MODE — Showing Emergency, APLS, Neonatology &amp; Weight-Based Dosing Only</div>
          <div class="flex items-center gap-2">
            <button type="button" onclick="HUB.navigate('crash-card')" class="px-2.5 py-1 rounded-lg bg-white text-rose-800 font-extrabold">Crash Card</button>
            <button type="button" onclick="HUB.navigate('dosing-calculator')" class="px-2.5 py-1 rounded-lg bg-rose-900 text-white font-bold">Dosing Calc</button>
            <button type="button" onclick="COCKPIT_UX.toggleResusMode(false)" class="px-2.5 py-1 rounded-lg bg-rose-950/70 hover:bg-rose-950 text-rose-100 font-bold">Exit ✕</button>
          </div>`;
        const main = document.getElementById('mainContent');
        const topBar = document.getElementById('v9TopBar');
        if (main && topBar && topBar.nextSibling) main.insertBefore(banner, topBar.nextSibling);
      }
      banner.classList.remove('hidden');
      // Expand all resus-containing sidebar groups so emergency tools are 1 tap away
      document.querySelectorAll('#mainNav .cockpit-nav-group:not(.resus-empty) .cockpit-group-items').forEach(w => w.classList.remove('collapsed'));
    } else if (banner) {
      banner.classList.add('hidden');
    }
  }

  function injectTopbarAndFooterControls() {
    // 1. Add Resus Mode button to desktop topbar
    const topBar = document.getElementById('v9TopBar');
    if (topBar && !document.getElementById('cockpitResusBtn')) {
      const btnGroup = topBar.querySelector('div.flex.flex-wrap');
      if (btnGroup) {
        const resusBtn = document.createElement('button');
        resusBtn.id = 'cockpitResusBtn';
        resusBtn.type = 'button';
        resusBtn.className = 'px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-300 font-extrabold text-[11px] flex items-center gap-1 transition';
        resusBtn.title = 'Strip sidebar down to 2 a.m. emergency, APLS, neonatology & dosing tools';
        resusBtn.innerHTML = '<span>🚨 Resus Mode</span>';
        resusBtn.addEventListener('click', () => toggleResusMode());
        btnGroup.insertBefore(resusBtn, btnGroup.firstChild);
      }
    }

    // 2. Add Cockpit Utility Bar (Pearls • Review • Backup • Flag QA) to Sidebar Footer
    const sidebar = document.getElementById('sidebar');
    if (sidebar && !document.getElementById('cockpitSidebarTools')) {
      const footerBox = sidebar.lastElementChild;
      if (footerBox) {
        const bar = document.createElement('div');
        bar.id = 'cockpitSidebarTools';
        bar.className = 'grid grid-cols-4 gap-1 pt-1.5 border-t border-slate-800/80';
        bar.innerHTML = `
          <button type="button" onclick="COCKPIT_UX.openPearlsModal()" class="px-1.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-[10px] font-bold text-center" title="Personal Ward Pearls">📝 Pearls</button>
          <button type="button" onclick="COCKPIT_UX.openReviewModal()" class="px-1.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 text-[10px] font-bold text-center" title="Ward Searches & Weak Spots Review">🎯 Review</button>
          <button type="button" onclick="COCKPIT_UX.openBackupModal()" class="px-1.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-[10px] font-bold text-center" title="1-Click Export & Restore All Local Data">💾 Backup</button>
          <button type="button" onclick="COCKPIT_UX.openFlagModal()" class="px-1.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-300 text-[10px] font-bold text-center" title="Flag Clinical Discrepancy or STG Update">🛡️ QA</button>
        `;
        footerBox.appendChild(bar);
      }
    }
  }

  function ensureCockpitModal() {
    let el = document.getElementById('cockpitToolModal');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'cockpitToolModal';
    el.className = 'hidden fixed inset-0 z-[75] bg-slate-900/65 flex items-center justify-center p-3 overflow-y-auto';
    el.addEventListener('click', e => { if (e.target === el) closeCockpitModal(); });
    document.body.appendChild(el);
    return el;
  }

  function closeCockpitModal() {
    const el = document.getElementById('cockpitToolModal');
    if (el) el.classList.add('hidden');
  }

  // --- 1. PERSONAL WARD PEARLS MODAL ---
  function openPearlsModal() {
    const el = ensureCockpitModal();
    const pearls = readJson(KEYS.PEARLS, []);
    const activeLabel = getViewLabel(_currentView);
    el.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl max-h-[85vh] flex flex-col overflow-hidden">
        <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">Personal Clinical Memory</div>
            <h3 class="text-base font-extrabold">My Ward Pearls (${pearls.length})</h3>
          </div>
          <button type="button" onclick="COCKPIT_UX.closeModal()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold">Close ✕</button>
        </div>
        <form onsubmit="COCKPIT_UX.savePearlForm(event)" class="p-4 bg-amber-50/70 border-b border-amber-200 space-y-2">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input id="pearlTopicIn" type="text" value="${esc(activeLabel)}" placeholder="Topic (e.g. Raised ALP)" class="px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-xs font-semibold text-slate-900" required />
            <input id="pearlTextIn" type="text" placeholder="Consultant ward pearl / teaching point..." class="sm:col-span-2 px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-xs text-slate-900" required />
          </div>
          <div class="flex justify-end">
            <button type="submit" class="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold">+ Save Ward Pearl</button>
          </div>
        </form>
        <div class="flex-1 overflow-y-auto p-4 space-y-2">
          ${pearls.length ? pearls.map(p => `
            <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs font-extrabold text-teal-900">${esc(p.topic || 'General')}</div>
                <div class="text-xs text-slate-800 mt-0.5">${esc(p.text)}</div>
                <div class="text-[10px] text-slate-400 mt-1">${p.createdAt ? new Date(p.createdAt).toLocaleDateString() : ''}</div>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="COCKPIT_UX.closeModal(); if(window.UNIFIED_TOPIC_VIEW) UNIFIED_TOPIC_VIEW.open('${escJsAttr(p.topic || '')}');" class="px-2 py-1 rounded bg-teal-700 text-white text-[10px] font-bold">Open</button>
                <button type="button" onclick="COCKPIT_UX.deletePearl('${escJsAttr(p.id)}')" class="px-2 py-1 rounded bg-rose-100 text-rose-700 text-[10px] font-bold">✕</button>
              </div>
            </div>`).join('') : '<div class="text-xs text-slate-500 text-center py-6">No ward pearls saved yet. Add consultant teaching points here—they are automatically indexed in Global Search.</div>'}
        </div>
      </div>`;
    el.classList.remove('hidden');
  }

  function savePearlForm(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    const topic = (document.getElementById('pearlTopicIn')?.value || '').trim();
    const text = (document.getElementById('pearlTextIn')?.value || '').trim();
    if (!text) return;
    const arr = readJson(KEYS.PEARLS, []);
    arr.unshift({ id: 'pearl-' + Date.now(), topic: topic || 'General', view: _currentView, text, createdAt: new Date().toISOString() });
    writeJson(KEYS.PEARLS, arr);
    if (window.SMART_SEARCH && window.SMART_SEARCH.invalidate) window.SMART_SEARCH.invalidate();
    openPearlsModal();
  }

  function deletePearl(id) {
    const arr = readJson(KEYS.PEARLS, []).filter(p => p.id !== id);
    writeJson(KEYS.PEARLS, arr);
    if (window.SMART_SEARCH && window.SMART_SEARCH.invalidate) window.SMART_SEARCH.invalidate();
    openPearlsModal();
  }

  // --- 2. WEAK SPOTS & RECENT WARD SEARCHES REVIEW ---
  function trackSearch(raw) {
    const q = String(raw || '').trim();
    if (q.length < 3) return;
    const list = readJson(KEYS.SEARCHES, []);
    const low = q.toLowerCase();
    const existing = list.find(x => x.q.toLowerCase() === low);
    if (existing) {
      existing.count = (existing.count || 1) + 1;
      existing.lastAt = Date.now();
    } else {
      list.unshift({ q, count: 1, lastAt: Date.now() });
    }
    list.sort((a, b) => (b.lastAt || 0) - (a.lastAt || 0));
    writeJson(KEYS.SEARCHES, list.slice(0, 25));
  }

  function openReviewModal() {
    const el = ensureCockpitModal();
    const searches = readJson(KEYS.SEARCHES, []).slice(0, 12);
    el.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl max-h-[85vh] flex flex-col overflow-hidden">
        <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-teal-300">Spaced Review Queue</div>
            <h3 class="text-base font-extrabold">Recent Ward Searches &amp; High-Yield Topics</h3>
          </div>
          <button type="button" onclick="COCKPIT_UX.closeModal()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold">Close ✕</button>
        </div>
        <div class="flex-1 overflow-y-auto p-4 space-y-3">
          <div class="text-xs text-slate-600">Tap any topic you looked up on the ward to open its <strong>Unified Topic View</strong> (SA STG + Lab DDx + Notes + MCQs).</div>
          ${searches.length ? `<div class="space-y-1.5">
            ${searches.map(s => `
              <div class="p-2.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
                <div>
                  <div class="text-xs font-extrabold text-slate-900">${esc(s.q)}</div>
                  <div class="text-[10px] text-slate-500">Searched ${s.count || 1}×</div>
                </div>
                <div class="flex gap-1.5">
                  <button type="button" onclick="COCKPIT_UX.closeModal(); if(window.UNIFIED_TOPIC_VIEW) UNIFIED_TOPIC_VIEW.open('${escJsAttr(s.q)}');" class="px-2.5 py-1 rounded-lg bg-teal-700 text-white text-[11px] font-bold">Unified View →</button>
                  <button type="button" onclick="COCKPIT_UX.closeModal(); if(window.UNIFIED_TOPIC_VIEW) UNIFIED_TOPIC_VIEW.open('${escJsAttr(s.q)}','mcqs');" class="px-2.5 py-1 rounded-lg bg-indigo-700 text-white text-[11px] font-bold">MCQs</button>
                </div>
              </div>`).join('')}
          </div>` : '<div class="text-xs text-slate-500 text-center py-6">No recent ward searches recorded yet. Search for <b>raised ALP</b> or <b>pneumonia</b> in the top bar to start building your review queue.</div>'}
        </div>
      </div>`;
    el.classList.remove('hidden');
  }

  // --- 3. 1-CLICK BACKUP & RESTORE MODAL ---
  function openBackupModal() {
    const el = ensureCockpitModal();
    let keyCount = 0;
    try { keyCount = localStorage.length; } catch (e) {}
    el.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden">
        <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-sky-300">Zero Data Loss Protection</div>
            <h3 class="text-base font-extrabold">Backup &amp; Restore All Local Progress</h3>
          </div>
          <button type="button" onclick="COCKPIT_UX.closeModal()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold">Close ✕</button>
        </div>
        <div class="p-5 space-y-4 text-xs text-slate-700">
          <p>Exports <strong>all ${keyCount} saved records</strong>—including your Wits MMed checklists (<code>mayat_wits_mmed_hub_v2</code>), MCQ history, bookmarks, pinned tabs, and personal Ward Pearls—into a single <code>.json</code> file so a Safari cache clear or phone upgrade never wipes your work.</p>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="COCKPIT_UX.exportBackup()" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-xs shadow-sm">⬇ Download Backup (.json)</button>
            <label class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-extrabold text-xs cursor-pointer">
              ⬆ Restore from Backup (.json)
              <input type="file" accept="application/json,.json" class="hidden" onchange="COCKPIT_UX.importBackup(event)" />
            </label>
          </div>
          <div id="backupStatusMsg" class="text-[11px] font-semibold text-teal-800"></div>
        </div>
      </div>`;
    el.classList.remove('hidden');
  }

  function exportBackup() {
    try {
      const dump = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        dump[k] = localStorage.getItem(k);
      }
      const payload = {
        app: 'Mayat Study Hub',
        version: 'v' + ((window.HUB_CONFIG && window.HUB_CONFIG.version) || '35.0'),
        exportedAt: new Date().toISOString(),
        data: dump
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Mayat_Study_Hub_Backup_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      const msg = document.getElementById('backupStatusMsg');
      if (msg) msg.textContent = `✓ Exported ${Object.keys(dump).length} local records successfully.`;
    } catch (e) {
      const msg = document.getElementById('backupStatusMsg');
      if (msg) msg.textContent = 'Export failed: ' + e.message;
    }
  }

  function importBackup(ev) {
    const file = ev && ev.target && ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const data = parsed.data || parsed;
        let restored = 0;
        Object.keys(data).forEach(k => {
          if (typeof data[k] === 'string') {
            localStorage.setItem(k, data[k]);
            restored++;
          }
        });
        const msg = document.getElementById('backupStatusMsg');
        if (msg) msg.textContent = `✓ Restored ${restored} records! Reloading app...`;
        setTimeout(() => window.location.reload(), 900);
      } catch (err) {
        const msg = document.getElementById('backupStatusMsg');
        if (msg) msg.textContent = 'Invalid backup file: ' + err.message;
      }
    };
    reader.readAsText(file);
  }

  // --- 4. CLINICAL GOVERNANCE & QA FLAG MODAL ---
  function openFlagModal() {
    const el = ensureCockpitModal();
    const flags = readJson(KEYS.QA_FLAGS, []);
    el.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden">
        <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-rose-300">Clinical Governance &amp; Safety QA</div>
            <h3 class="text-base font-extrabold">Flag Clinical Discrepancy / STG Update</h3>
          </div>
          <button type="button" onclick="COCKPIT_UX.closeModal()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold">Close ✕</button>
        </div>
        <div class="p-4 space-y-3 text-xs">
          <div class="p-2.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-950">
            <strong>Active Clinical Baseline:</strong> SA Paediatric Hospital Level STGs &amp; EML (5th Ed., Updated March 2026) • App <strong>v${esc((window.HUB_CONFIG && window.HUB_CONFIG.version) || '35.0')}</strong> • Always verify paediatric doses independently at the bedside.
          </div>
          <form onsubmit="COCKPIT_UX.submitQaFlag(event)" class="space-y-2">
            <div class="text-[11px] font-bold text-slate-700">Active View: <span class="text-teal-800">${esc(getViewLabel(_currentView))} (${esc(_currentView)})</span></div>
            <textarea id="qaFlagNote" rows="3" placeholder="Describe the discrepancy, outdated dose, or STG page update..." class="w-full p-2.5 rounded-xl border border-slate-300 text-xs" required></textarea>
            <button type="submit" class="px-4 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white font-bold text-xs">Save QA Flag &amp; Copy Report</button>
          </form>
          ${flags.length ? `<div class="pt-2 border-t border-slate-200 space-y-1.5 max-h-40 overflow-y-auto">
            <div class="text-[10px] font-extrabold uppercase text-slate-500">Logged QA Items (${flags.length})</div>
            ${flags.slice(0, 6).map(f => `<div class="p-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px]"><b>${esc(f.view)}</b>: ${esc(f.note)}</div>`).join('')}
          </div>` : ''}
        </div>
      </div>`;
    el.classList.remove('hidden');
  }

  function submitQaFlag(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    const note = (document.getElementById('qaFlagNote')?.value || '').trim();
    if (!note) return;
    const entry = { id: 'qa-' + Date.now(), view: _currentView, label: getViewLabel(_currentView), version: 'v' + ((window.HUB_CONFIG && window.HUB_CONFIG.version) || '35.0'), note, at: new Date().toISOString() };
    const flags = readJson(KEYS.QA_FLAGS, []);
    flags.unshift(entry);
    writeJson(KEYS.QA_FLAGS, flags.slice(0, 50));
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(`[Mayat Hub v${(window.HUB_CONFIG && window.HUB_CONFIG.version) || '35.0'} QA Flag] View: ${entry.label} (${entry.view}) | ${entry.note}`);
      }
    } catch (e) {}
    openFlagModal();
  }

  function hookNavigation() {
    document.addEventListener('click', function (e) {
      const btn = e.target && e.target.closest ? e.target.closest('button[data-view]') : null;
      if (btn) {
        const v = btn.getAttribute('data-view');
        if (v) recordViewVisit(v);
      }
    });
    if (window.HUB && typeof window.HUB.navigate === 'function' && !window.HUB._cockpitWrapped) {
      const origNav = window.HUB.navigate.bind(window.HUB);
      window.HUB.navigate = function (viewId) {
        recordViewVisit(viewId);
        return origNav.apply(window.HUB, arguments);
      };
      window.HUB._cockpitWrapped = true;
    }
  }

  function init() {
    injectStyles();
    initCollapsibleNav();
    injectTopbarAndFooterControls();
    hookNavigation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.COCKPIT_UX = {
    init,
    toggleResusMode,
    togglePinCurrent,
    trackSearch,
    openPearlsModal,
    savePearlForm,
    deletePearl,
    openReviewModal,
    openBackupModal,
    exportBackup,
    importBackup,
    openFlagModal,
    submitQaFlag,
    closeModal: closeCockpitModal
  };
})();
