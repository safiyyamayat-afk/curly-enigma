/* Mayat Study Hub v31.0 — Unified Topic View
 * Consolidates SA STG, Lab DDx, Study Notes/Nelson, Formulary/Dosing, MCQs, and Personal Ward Pearls
 * into a single tabbed clinical drawer for any searched condition or abnormal lab result.
 */
(function () {
  'use strict';

  const PEARLS_KEY = 'mayat_ward_pearls_v1';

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

  function getPearls() {
    try {
      const raw = localStorage.getItem(PEARLS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function savePearls(arr) {
    try {
      localStorage.setItem(PEARLS_KEY, JSON.stringify(arr));
      if (window.SMART_SEARCH && typeof window.SMART_SEARCH.invalidate === 'function') {
        window.SMART_SEARCH.invalidate();
      }
    } catch (e) {}
  }

  function matchPearlsForTopic(topic) {
    const q = String(topic || '').trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(t => t.length >= 2);
    return getPearls().filter(p => {
      const hay = ((p.topic || '') + ' ' + (p.text || '') + ' ' + (p.view || '')).toLowerCase();
      return hay.includes(q) || (tokens.length > 0 && tokens.every(t => hay.includes(t)));
    });
  }

  function ensureModal() {
    let el = document.getElementById('unifiedTopicModal');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'unifiedTopicModal';
    el.className = 'hidden fixed inset-0 z-[70] bg-slate-900/65 backdrop-blur-xs flex items-start sm:items-center justify-center p-2 sm:p-4 overflow-y-auto';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Unified Clinical Topic View');
    el.addEventListener('click', function (e) {
      if (e.target === el) close();
    });
    document.body.appendChild(el);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && el && !el.classList.contains('hidden')) {
        close();
      }
    });
    return el;
  }

  let _state = { topic: '', activeTab: 'stg', data: null };

  function gatherTopicData(topic) {
    const ss = window.SMART_SEARCH;
    const res = ss && typeof ss.query === 'function'
      ? ss.query(topic)
      : { pq: { clean: topic, direction: null, corePhrase: topic, expandedGroups: [] }, items: [], stg: { sections: [], drugs: [], pathways: [] }, bg: [] };
    const inst = ss && typeof ss.resolveInstantAnswers === 'function'
      ? ss.resolveInstantAnswers(topic)
      : { tools: [], neoDrugs: [], paedDrugs: [] };

    const items = res.items || [];
    const ddx = items.filter(x => x.doc.cat === 'ddx').slice(0, 12);
    const guidelines = items.filter(x => x.doc.cat === 'guidelines' || x.doc.cat === 'tools').slice(0, 14);
    const notes = items.filter(x => x.doc.cat === 'notes').slice(0, 18);
    const drugs = items.filter(x => x.doc.cat === 'drugs').slice(0, 14);
    const mcqs = items.filter(x => x.doc.cat === 'mcqs').slice(0, 20);
    const stg = res.stg || { sections: [], drugs: [], pathways: [] };
    const bg = res.bg || [];

    const stgCount = (stg.sections || []).length + (stg.pathways || []).length + bg.length + guidelines.length;
    const ddxCount = ddx.length;
    const notesCount = notes.length;
    const drugsCount = (inst.neoDrugs || []).length + (inst.paedDrugs || []).length + (stg.drugs || []).length + drugs.length;
    const mcqsCount = mcqs.length;
    const pearls = matchPearlsForTopic(topic);

    return { pq: res.pq, stg, bg, ddx, guidelines, notes, drugs, mcqs, inst, pearls, counts: { stg: stgCount, ddx: ddxCount, notes: notesCount, drugs: drugsCount, mcqs: mcqsCount } };
  }

  function pickDefaultTab(data, preferredTab) {
    if (preferredTab && data.counts[preferredTab] > 0) return preferredTab;
    const isLabQuery = !!(data.pq && data.pq.direction) || (data.ddx.length > 0 && data.ddx[0].doc.cardRef && data.ddx[0].score >= 160);
    if (isLabQuery && data.counts.ddx > 0) return 'ddx';
    if (data.counts.stg > 0) return 'stg';
    if (data.counts.notes > 0) return 'notes';
    if (data.counts.ddx > 0) return 'ddx';
    if (data.counts.drugs > 0) return 'drugs';
    if (data.counts.mcqs > 0) return 'mcqs';
    return 'stg';
  }

  function formatInlineBold(s) {
    return esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  }

  function renderTabBody(tab, data) {
    if (tab === 'stg') {
      let html = '';
      if ((data.stg.sections || []).length) {
        html += `<div class="space-y-2 mb-4">
          <div class="text-[11px] font-extrabold uppercase tracking-wide text-teal-800">SA Paediatric Hospital Level STG &amp; EML (Mar 2026)</div>
          ${data.stg.sections.map(s => `
            <div class="p-3 rounded-xl border border-teal-200 bg-teal-50/50 flex flex-wrap items-start justify-between gap-2">
              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="px-1.5 py-0.5 rounded bg-teal-700 text-white text-[10px] font-extrabold">SA STG Sec ${esc(s.sectionNum)}</span>
                  ${s.stgPageStart ? `<span class="text-[10px] font-semibold text-teal-800">p.${esc(s.stgPageStart)}</span>` : ''}
                </div>
                <div class="text-sm font-extrabold text-slate-900 mt-1">${esc(s.title)}</div>
                ${s.summary ? `<p class="text-xs text-slate-700 mt-1 leading-relaxed">${esc(String(s.summary).slice(0, 260))}</p>` : ''}
              </div>
              <button type="button" onclick="UNIFIED_TOPIC_VIEW.close(); STG_MODULE.openDrawer('section','${escJsAttr(s.id)}');" class="shrink-0 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Open STG →</button>
            </div>`).join('')}
        </div>`;
      }
      if ((data.stg.pathways || []).length) {
        html += `<div class="space-y-2 mb-4">
          <div class="text-[11px] font-extrabold uppercase tracking-wide text-rose-800">SA STG Emergency Pathways</div>
          ${data.stg.pathways.map(pw => `
            <div class="p-3 rounded-xl border border-rose-200 bg-rose-50/50 flex items-center justify-between gap-2">
              <div>
                <span class="px-1.5 py-0.5 rounded bg-rose-700 text-white text-[10px] font-extrabold">STG Pathway ${esc(pw.stgSection)}</span>
                <div class="text-sm font-bold text-slate-900 mt-1">${esc(pw.title)}</div>
              </div>
              <button type="button" onclick="UNIFIED_TOPIC_VIEW.close(); STG_MODULE.openDrawer('pathway','${escJsAttr(pw.id)}');" class="shrink-0 px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold">Open Pathway →</button>
            </div>`).join('')}
        </div>`;
      }
      if (data.bg.length) {
        html += `<div class="space-y-2 mb-4">
          <div class="text-[11px] font-extrabold uppercase tracking-wide text-cyan-800">Blood Gas &amp; Acid-Base Lab</div>
          ${data.bg.map(b => `
            <div class="p-3 rounded-xl border border-cyan-200 bg-cyan-50/50 flex items-center justify-between gap-2">
              <div>
                <div class="text-sm font-bold text-slate-900">${esc(b.title)}</div>
                <div class="text-xs text-slate-600">${esc(b.sub || '')}</div>
              </div>
              <button type="button" onclick="UNIFIED_TOPIC_VIEW.close(); BLOOD_GAS_MODULE.openFromSearch('${escJsAttr(b.type)}','${escJsAttr(b.id || '')}');" class="shrink-0 px-3 py-1.5 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white text-xs font-bold">Open Lab →</button>
            </div>`).join('')}
        </div>`;
      }
      if (data.guidelines.length) {
        html += `<div class="space-y-2">
          <div class="text-[11px] font-extrabold uppercase tracking-wide text-slate-700">Protocols, APLS &amp; Clinical Workbenches</div>
          ${data.guidelines.map(({ doc }) => `
            <div class="p-3 rounded-xl border border-slate-200 bg-white hover:border-teal-300 transition flex flex-wrap items-start justify-between gap-2">
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5">
                  <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold uppercase">${esc(doc.badge)}</span>
                  ${doc.sub ? `<span class="text-[11px] text-slate-500 truncate">${esc(doc.sub)}</span>` : ''}
                </div>
                <div class="text-sm font-bold text-slate-900 mt-1">${esc(doc.title)}</div>
                ${doc.rawText ? `<p class="text-xs text-slate-600 mt-1 line-clamp-2">${esc(String(doc.rawText).replace(/\*\*([^*]+)\*\*/g, '$1').slice(0, 220))}</p>` : ''}
              </div>
              <button type="button" onclick="UNIFIED_TOPIC_VIEW.close(); ${doc.action}" class="shrink-0 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-teal-700 text-white text-xs font-bold">Open →</button>
            </div>`).join('')}
        </div>`;
      }
      return html || '<div class="text-sm text-slate-500 py-8 text-center">No SA STG or protocol matches for this topic. Check Study Notes or Lab DDx.</div>';
    }

    if (tab === 'ddx') {
      if (!data.ddx.length) {
        return '<div class="text-sm text-slate-500 py-8 text-center">No specific Lab DDx card matched. Try searching a lab abnormality like <b>raised ALP</b>, <b>low Na</b>, or <b>high K</b>.</div>';
      }
      return `<div class="space-y-4">
        ${data.ddx.map(({ doc }) => {
          const c = doc.cardRef;
          if (!c) {
            return `<div class="p-3 rounded-xl border border-amber-200 bg-amber-50/40 flex items-start justify-between gap-2">
              <div>
                <div class="text-sm font-bold text-slate-900">${esc(doc.title)}</div>
                <p class="text-xs text-slate-600 mt-1">${esc(String(doc.rawText || '').slice(0, 220))}</p>
              </div>
              <button type="button" onclick="UNIFIED_TOPIC_VIEW.close(); ${doc.action}" class="shrink-0 px-3 py-1.5 rounded-lg bg-amber-700 text-white text-xs font-bold">Open →</button>
            </div>`;
          }
          return `<div class="rounded-2xl border-2 border-teal-200 bg-white p-4 space-y-3 shadow-xs">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span class="px-2 py-0.5 rounded bg-teal-700 text-white text-[10px] font-extrabold uppercase">${esc(c.category || 'Lab DDx')}</span>
                <h4 class="text-base font-extrabold text-slate-900 mt-1">${esc(c.title)}</h4>
              </div>
              <button type="button" onclick="UNIFIED_TOPIC_VIEW.close(); SMART_SEARCH.openLabModal('${escJsAttr(c.id)}');" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Full Modal →</button>
            </div>
            <p class="text-xs sm:text-sm text-slate-800 leading-relaxed bg-teal-50/60 p-3 rounded-xl border border-teal-100">${formatInlineBold(c.summary || '')}</p>
            ${(c.causes || []).length ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              ${c.causes.map(g => `<div class="rounded-xl border border-slate-200 p-3 bg-slate-50/60">
                <div class="text-xs font-extrabold text-teal-900 mb-1.5">${esc(g.group)}</div>
                <ul class="list-disc pl-4 text-xs text-slate-700 space-y-1">
                  ${(g.items || []).map(it => `<li>${formatInlineBold(it)}</li>`).join('')}
                </ul>
              </div>`).join('')}
            </div>` : ''}
            ${(c.workup || []).length ? `<div class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3">
              <div class="text-xs font-extrabold text-indigo-900 mb-1">First-Line Bedside Workup</div>
              <ul class="list-disc pl-4 text-xs text-slate-800 space-y-0.5">
                ${c.workup.map(w => `<li>${formatInlineBold(w)}</li>`).join('')}
              </ul>
            </div>` : ''}
            ${c.redFlags ? `<div class="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900"><b>Red Flags:</b> ${formatInlineBold(c.redFlags)}</div>` : ''}
          </div>`;
        }).join('')}
      </div>`;
    }

    if (tab === 'notes') {
      if (!data.notes.length) {
        return '<div class="text-sm text-slate-500 py-8 text-center">No study notes matched directly. Check the SA STG &amp; Protocols or Lab DDx tab.</div>';
      }
      return `<div class="space-y-2.5">
        ${data.notes.map(({ doc }) => {
          const preview = String(doc.rawText || doc.body || '').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
          return `<div class="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 transition space-y-2">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[10px] font-extrabold uppercase">${esc(doc.badge)}</span>
                  ${doc.sub ? `<span class="text-[11px] text-slate-500">${esc(doc.sub)}</span>` : ''}
                </div>
                <div class="text-sm font-extrabold text-slate-900 mt-1">${esc(doc.title)}</div>
              </div>
              <button type="button" onclick="UNIFIED_TOPIC_VIEW.close(); ${doc.action}" class="shrink-0 px-3 py-1.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold">Open Note →</button>
            </div>
            ${preview ? `<p class="text-xs text-slate-700 leading-relaxed">${esc(preview.slice(0, 380))}${preview.length > 380 ? '…' : ''}</p>` : ''}
          </div>`;
        }).join('')}
      </div>`;
    }

    if (tab === 'drugs') {
      let html = '';
      if ((data.inst.neoDrugs || []).length) {
        html += `<div class="space-y-2 mb-4">
          <div class="text-[11px] font-extrabold uppercase tracking-wide text-emerald-800">Neonatal Formulary [SA STG Ch. 19]</div>
          ${data.inst.neoDrugs.map(d => `
            <div class="p-3 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-1">
              <div class="flex items-center justify-between gap-2">
                <div class="text-sm font-extrabold text-slate-900">${esc(d.name)}</div>
                <button type="button" onclick="UNIFIED_TOPIC_VIEW.close(); HUB.navigate('neonatal-workbench'); if(window.NEONATAL_MODULE) NEONATAL_MODULE.openDrug('${escJsAttr(d.name)}');" class="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-bold">Full Neonatal Card →</button>
              </div>
              <div class="text-xs font-bold text-teal-900">${esc(d.stratifiedDosing || '')}</div>
              <div class="text-[11px] text-slate-600">${esc(d.route || '')} • ${esc(d.level || '')}</div>
            </div>`).join('')}
        </div>`;
      }
      if ((data.stg.drugs || []).length) {
        html += `<div class="space-y-2 mb-4">
          <div class="text-[11px] font-extrabold uppercase tracking-wide text-teal-800">SA STG &amp; EML Drug Directory</div>
          ${data.stg.drugs.map(dr => `
            <div class="p-3 rounded-xl border border-teal-200 bg-white flex items-center justify-between gap-2">
              <div>
                <div class="text-sm font-bold text-slate-900">${esc(dr.genericName)}</div>
                <div class="text-xs text-slate-600">${esc(dr.drugClass || '')}</div>
              </div>
              <button type="button" onclick="UNIFIED_TOPIC_VIEW.close(); STG_MODULE.openDrawer('drug','${escJsAttr(dr.id)}');" class="px-3 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-bold">STG Drug →</button>
            </div>`).join('')}
        </div>`;
      }
      if (data.drugs.length) {
        html += `<div class="space-y-2">
          <div class="text-[11px] font-extrabold uppercase tracking-wide text-sky-800">Paediatric Dosing Formulary</div>
          ${data.drugs.map(({ doc }) => `
            <div class="p-3 rounded-xl border border-slate-200 bg-white flex items-start justify-between gap-2">
              <div class="min-w-0 flex-1">
                <div class="text-sm font-bold text-slate-900">${esc(doc.title)} <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-100 text-sky-800">${esc(doc.badge)}</span></div>
                <div class="text-xs text-slate-600 mt-0.5">${esc(String(doc.rawText || doc.sub || '').slice(0, 220))}</div>
              </div>
              <button type="button" onclick="UNIFIED_TOPIC_VIEW.close(); ${doc.action}" class="shrink-0 px-3 py-1.5 rounded-lg bg-indigo-700 text-white text-xs font-bold">Dose →</button>
            </div>`).join('')}
        </div>`;
      }
      return html || '<div class="text-sm text-slate-500 py-8 text-center">No specific formulary entries matched this topic.</div>';
    }

    if (tab === 'mcqs') {
      if (!data.mcqs.length) {
        return '<div class="text-sm text-slate-500 py-8 text-center">No practice MCQs matched this topic.</div>';
      }
      return `<div class="space-y-2">
        ${data.mcqs.map(({ doc }, idx) => `
          <div class="p-3 rounded-xl border border-slate-200 bg-white hover:border-teal-300 transition flex items-start justify-between gap-3">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5">
                <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">MCQ #${idx + 1}</span>
                <span class="text-[11px] text-slate-500 truncate">${esc(doc.sub || '')}</span>
              </div>
              <div class="text-xs sm:text-sm font-semibold text-slate-900 mt-1 leading-snug">${esc(doc.title)}</div>
            </div>
            <button type="button" onclick="UNIFIED_TOPIC_VIEW.close(); ${doc.action}" class="shrink-0 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Practice →</button>
          </div>`).join('')}
      </div>`;
    }

    return '';
  }

  function render() {
    const modal = ensureModal();
    const { topic, activeTab, data } = _state;
    const tabs = [
      { id: 'stg', label: 'SA STG & Protocols', count: data.counts.stg },
      { id: 'ddx', label: 'Lab DDx & Approach', count: data.counts.ddx },
      { id: 'notes', label: 'Study Notes & Nelson', count: data.counts.notes },
      { id: 'drugs', label: 'Formulary & Dosing', count: data.counts.drugs },
      { id: 'mcqs', label: 'Practice MCQs', count: data.counts.mcqs }
    ];

    modal.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden my-auto">
        <div class="px-5 py-4 bg-slate-900 text-white flex flex-wrap items-start justify-between gap-3">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-teal-300">
              <span>Unified Clinical Topic View</span>
              <span>•</span>
              <span class="px-1.5 py-0.5 rounded bg-teal-800/80 text-teal-200">SA STG Mar 2026 Verified</span>
            </div>
            <h2 class="text-lg sm:text-xl font-extrabold text-white mt-1 truncate">${esc(topic)}</h2>
          </div>
          <button type="button" onclick="UNIFIED_TOPIC_VIEW.close()" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold" aria-label="Close Unified Topic View">Close ✕</button>
        </div>

        <div class="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-1.5">
          ${tabs.map(t => `
            <button type="button" onclick="UNIFIED_TOPIC_VIEW.setTab('${t.id}')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 ${activeTab === t.id ? 'bg-teal-700 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'}">
              <span>${esc(t.label)}</span>
              <span class="px-1.5 py-0.5 rounded-full text-[10px] ${activeTab === t.id ? 'bg-teal-800 text-teal-100' : 'bg-slate-100 text-slate-600'}">${t.count}</span>
            </button>`).join('')}
        </div>

        <div class="px-4 py-2 bg-amber-50/70 border-b border-amber-200/80 flex flex-wrap items-center justify-between gap-2">
          <div class="text-[11px] text-amber-950 font-semibold flex-1 min-w-[200px]">
            ${data.pearls.length
              ? `<span class="font-extrabold">My Ward Pearls (${data.pearls.length}):</span> ${data.pearls.map(p => `<span class="inline-block bg-white border border-amber-200 rounded px-1.5 py-0.5 mr-1 mt-0.5">${esc(p.text)}</span>`).join('')}`
              : `<span class="text-amber-800">No personal ward pearls saved for "${esc(topic)}" yet.</span>`}
          </div>
          <form onsubmit="UNIFIED_TOPIC_VIEW.addPearl(event)" class="flex items-center gap-1.5 shrink-0">
            <input id="unifiedPearlInput" type="text" placeholder="Add consultant pearl..." class="px-2.5 py-1 rounded-lg border border-amber-300 bg-white text-xs text-slate-800 focus:outline-none focus:border-teal-600 w-44 sm:w-56" />
            <button type="submit" class="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold">+ Save</button>
          </form>
        </div>

        <div class="flex-1 overflow-y-auto p-4 sm:p-5 bg-slate-50/40">
          ${renderTabBody(activeTab, data)}
        </div>
      </div>
    `;
    modal.classList.remove('hidden');
  }

  function open(topic, preferredTab) {
    const clean = String(topic || '').trim();
    if (!clean) return;
    if (window.SMART_SEARCH && typeof window.SMART_SEARCH.close === 'function') {
      window.SMART_SEARCH.close();
    }
    const data = gatherTopicData(clean);
    _state = {
      topic: clean,
      activeTab: pickDefaultTab(data, preferredTab),
      data
    };
    render();
  }

  function setTab(tabId) {
    _state.activeTab = tabId;
    render();
  }

  function addPearl(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    const inp = document.getElementById('unifiedPearlInput');
    const txt = inp ? inp.value.trim() : '';
    if (!txt) return;
    const arr = getPearls();
    arr.unshift({
      id: 'pearl-' + Date.now(),
      topic: _state.topic,
      text: txt,
      createdAt: new Date().toISOString()
    });
    savePearls(arr);
    _state.data.pearls = matchPearlsForTopic(_state.topic);
    render();
  }

  function close() {
    const el = document.getElementById('unifiedTopicModal');
    if (el) el.classList.add('hidden');
  }

  window.UNIFIED_TOPIC_VIEW = {
    open,
    setTab,
    addPearl,
    close,
    getPearls,
    savePearls
  };
})();
