/* Mayat Study Hub v40.4 — SA PHC STG & EML (8th Ed, 2024) Paediatric Quick-Reference Module
 * Zero-glitch iOS in-place search, category filter, Mind Map integration & direct Global Search jumps.
 */
(function () {
  const state = {
    query: '',
    category: 'all',
    openId: 'phc-animal-bite'
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getData() {
    return window.HUB_PHC_2024_PAEDS || { meta: {}, categories: [], entries: [] };
  }

  function getFilteredEntries() {
    const data = getData();
    const q = state.query.trim().toLowerCase();
    return (data.entries || []).filter(e => {
      if (state.category !== 'all' && e.category !== state.category) return false;
      if (!q) return true;
      const hay = [
        e.section, e.title, e.keywords, e.summary,
        ...(e.assessment || []), ...(e.management || []),
        ...(e.redFlags || []), ...(e.referral || []), ...(e.hotlines || [])
      ].join(' ').toLowerCase();
      return q.split(/\s+/).every(tok => !tok || hay.includes(tok));
    });
  }

  function buildMindMapBody(entry) {
    const lines = [];
    if (entry.summary) lines.push('# Key Takeaway', '- ' + entry.summary);
    if (entry.assessment && entry.assessment.length) {
      lines.push('# Assessment & Triage', ...entry.assessment.map(x => '- ' + x));
    }
    if (entry.management && entry.management.length) {
      lines.push('# PHC Management', ...entry.management.map(x => '- ' + x));
    }
    if (entry.redFlags && entry.redFlags.length) {
      lines.push('# Red Flags & Pitfalls', ...entry.redFlags.map(x => '- ' + x));
    }
    if (entry.referral && entry.referral.length) {
      lines.push('# Referral Criteria', ...entry.referral.map(x => '- ' + x));
    }
    if (entry.hotlines && entry.hotlines.length) {
      lines.push('# SA Clinical Helplines', ...entry.hotlines.map(x => '- ' + x));
    }
    return lines.join('\n');
  }

  function renderCardsHtml(filtered) {
    if (!filtered.length) {
      return `
        <div class="rounded-2xl bg-white border border-slate-200 p-6 text-center text-xs text-slate-600 font-semibold">
          No matching SA PHC 2024 paediatric topics for "${esc(state.query)}". Try searching <b>bite</b>, <b>rabies</b>, <b>snake</b>, <b>scabies</b>, <b>lice</b>, <b>sandworm</b>, <b>tissue glue</b>, <b>teething</b>, or <b>enuresis</b>.
        </div>`;
    }
    const autoExpand = filtered.length <= 2;
    return filtered.map(item => {
      const isOpen = autoExpand || state.openId === item.id;
      return `
        <div id="phc-card-${esc(item.id)}" class="rounded-2xl bg-white border ${isOpen ? 'border-teal-500 shadow-md' : 'border-slate-200 hover:border-slate-300'} overflow-hidden transition">
          <button type="button" onclick="PHC_PAEDS_MODULE.toggleEntry('${esc(item.id)}')"
            class="w-full p-4 min-h-[52px] text-left flex items-start justify-between gap-3 bg-slate-50/70 hover:bg-slate-50">
            <div class="space-y-1 min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2 py-0.5 rounded bg-teal-700 text-white text-[10px] font-extrabold">PHC 2024 • Sec ${esc(item.section)}</span>
                <span class="px-2 py-0.5 rounded bg-slate-200 text-slate-700 text-[10px] font-bold uppercase">${esc(item.category)}</span>
              </div>
              <h3 class="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">${esc(item.title)}</h3>
              <p class="text-xs text-slate-600 leading-relaxed">${esc(item.summary)}</p>
            </div>
            <span class="text-xs font-extrabold text-teal-700 shrink-0 pt-1">${isOpen ? 'Hide ▲' : 'Open ▼'}</span>
          </button>
          ${isOpen ? `
            <div class="p-4 border-t border-slate-200 space-y-3.5 text-xs sm:text-sm text-slate-800">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">SA NDoH PHC STG &amp; EML (8th Ed, 2024)</span>
                <button type="button" onclick="PHC_PAEDS_MODULE.openAsMindMap('${esc(item.id)}')"
                  class="px-3 py-1.5 min-h-[44px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold">
                  View as Mind Map
                </button>
              </div>

              ${item.hotlines && item.hotlines.length ? `
                <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 space-y-1">
                  <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-800">24-Hour SA Clinical Helplines</div>
                  ${item.hotlines.map(h => `<div class="text-xs font-extrabold text-indigo-950">• ${esc(h)}</div>`).join('')}
                </div>` : ''}

              ${item.assessment && item.assessment.length ? `
                <div class="space-y-1.5">
                  <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">Assessment &amp; Classification</div>
                  <ul class="list-disc pl-5 space-y-1.5">
                    ${item.assessment.map(a => `<li class="leading-relaxed">${esc(a)}</li>`).join('')}
                  </ul>
                </div>` : ''}

              ${item.management && item.management.length ? `
                <div class="space-y-1.5">
                  <div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">Practical PHC / Casualty Management</div>
                  <ul class="list-disc pl-5 space-y-1.5">
                    ${item.management.map(m => `<li class="leading-relaxed">${esc(m)}</li>`).join('')}
                  </ul>
                </div>` : ''}

              ${item.redFlags && item.redFlags.length ? `
                <div class="p-3 rounded-xl bg-red-50 border border-red-200 space-y-1">
                  <div class="text-[11px] font-extrabold uppercase tracking-wider text-red-800">Red Flags &amp; Do-Not-Miss Pitfalls</div>
                  ${item.redFlags.map(rf => `<div class="text-xs font-semibold text-red-950">• ${esc(rf)}</div>`).join('')}
                </div>` : ''}

              ${item.referral && item.referral.length ? `
                <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
                  <div class="text-[11px] font-extrabold uppercase tracking-wider text-amber-900">When to Refer</div>
                  ${item.referral.map(r => `<div class="text-xs font-semibold text-amber-950">• ${esc(r)}</div>`).join('')}
                </div>` : ''}
            </div>` : ''}
        </div>`;
    }).join('');
  }

  function patchResultsInPlace() {
    if (typeof document === 'undefined') return false;
    const listEl = document.getElementById('phcPaedsList');
    const cntEl = document.getElementById('phcPaedsCount');
    if (!listEl) return false;
    const filtered = getFilteredEntries();
    listEl.innerHTML = renderCardsHtml(filtered);
    if (cntEl) cntEl.textContent = filtered.length + ' topics';
    return true;
  }

  function renderView() {
    const data = getData();
    const meta = data.meta || {};
    const filtered = getFilteredEntries();
    return `
      <div id="phcPaedsRoot" class="space-y-4 max-w-5xl mx-auto pb-8">
        <div class="rounded-2xl bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white p-5 shadow-lg border border-teal-800/60">
          <div class="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-200 text-[11px] font-extrabold uppercase tracking-wider mb-2">
            SA NDoH PHC STG &amp; EML • 8th Edition (2024) • Paediatric Extracts
          </div>
          <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight">PHC Paeds 2024 Quick-Reference (${(data.entries || []).length} Topics)</h1>
          <p class="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl">
            ${esc(meta.scopeNote || 'Curated outpatient & acute-care paediatric topics extracted from the 2024 SA PHC STG & EML.')}
          </p>
        </div>

        <div class="rounded-2xl bg-white border border-slate-200 p-3.5 shadow-xs space-y-3">
          <div class="flex flex-wrap items-center gap-2.5">
            <input id="phcPaedsSearchInput" type="search" value="${esc(state.query)}"
              oninput="PHC_PAEDS_MODULE.setQuery(this.value)"
              placeholder="Search bites, rabies, snake, scorpion, tissue glue, scabies, lice, sandworm, teething, enuresis..."
              class="flex-1 min-w-[220px] min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500" />
            <span id="phcPaedsCount" class="text-xs font-extrabold text-slate-600 px-2">${filtered.length} topics</span>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${(data.categories || []).map(c => `
              <button type="button" onclick="PHC_PAEDS_MODULE.setCategory('${esc(c.id)}')"
                class="px-3 py-1.5 min-h-[44px] rounded-xl text-xs font-extrabold border transition ${state.category === c.id ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">
                ${esc(c.label)}
              </button>`).join('')}
          </div>
        </div>

        <div id="phcPaedsList" class="space-y-3">
          ${renderCardsHtml(filtered)}
        </div>
      </div>`;
  }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    } else if (typeof document !== 'undefined') {
      const root = document.getElementById('phcPaedsRoot');
      if (root) root.outerHTML = renderView();
    }
  }

  window.PHC_PAEDS_MODULE = {
    renderView,
    setQuery(v) {
      state.query = String(v || '');
      if (!patchResultsInPlace()) rerender();
    },
    setCategory(cat) {
      state.category = cat || 'all';
      rerender();
    },
    toggleEntry(id) {
      state.openId = (state.openId === id) ? null : id;
      if (!patchResultsInPlace()) rerender();
    },
    openEntry(id) {
      state.query = '';
      state.category = 'all';
      state.openId = id || 'phc-animal-bite';
      if (window.COCKPIT_V37 && typeof window.COCKPIT_V37.openView === 'function') {
        window.COCKPIT_V37.openView('phc-paeds-2024');
      } else if (window.HUB && typeof window.HUB.navigate === 'function') {
        window.HUB.navigate('phc-paeds-2024');
      } else {
        rerender();
      }
      setTimeout(() => {
        if (typeof document !== 'undefined') {
          const el = document.getElementById('phc-card-' + state.openId);
          if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
    },
    openAsMindMap(id) {
      const entry = (getData().entries || []).find(e => e.id === id);
      if (entry && window.MINDMAP_MODULE && typeof window.MINDMAP_MODULE.openFromNote === 'function') {
        window.MINDMAP_MODULE.openFromNote(
          entry.title,
          buildMindMapBody(entry),
          'SA PHC STG & EML 2024 • Sec ' + entry.section
        );
      }
    }
  };
})();
