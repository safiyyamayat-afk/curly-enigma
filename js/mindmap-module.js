/* ============================================================================
 * MAYAT STUDY HUB v17.0 — INTERACTIVE INTERCONNECTED STUDY NOTES MIND MAP
 * Visual, exploratory knowledge graph connecting all 19 paediatric specialties,
 * existing study notes, subtopics, clinical guides, MCQs, Blood Gas & STG.
 * 100% preserves all existing study notes and documents without rewriting them.
 * ============================================================================ */
(function () {
  'use strict';

  const SPEC_META = {
    'neonatology':        { short: 'Neonatology',       color: '#0d9488', bg: '#f0fdfa', border: '#5eead4', icon: 'assets/img/illustrations/radiant-warmer.webp', links: ['cardiology', 'pulmonology', 'neurology', 'gastroenterology', 'picu'] },
    'cardiology':         { short: 'Cardiology & ECG',  color: '#e11d48', bg: '#fff1f2', border: '#fda4af', icon: 'assets/img/illustrations/stethoscope-ecg.webp',      links: ['neonatology', 'pulmonology', 'picu', 'nephrology', 'rheumatology'] },
    'pulmonology':        { short: 'Pulmonology',       color: '#0284c7', bg: '#f0f9ff', border: '#7dd3fc', icon: 'assets/img/illustrations/respiratory-droplets.webp',      links: ['neonatology', 'cardiology', 'emergency', 'allergy-immunology', 'hiv-tb'] },
    'picu':               { short: 'PICU',              color: '#dc2626', bg: '#fef2f2', border: '#fca5a5', icon: 'assets/img/illustrations/neonatal-resus.webp',      links: ['emergency', 'neonatology', 'cardiology', 'endocrinology', 'neurology'] },
    'emergency':          { short: 'Emergency',         color: '#ea580c', bg: '#fff7ed', border: '#fdba74', icon: 'assets/img/illustrations/paed-baby-cross.webp',      links: ['picu', 'pulmonology', 'neurology', 'endocrinology', 'infectious-diseases'] },
    'endocrinology':      { short: 'Endocrinology',     color: '#7c3aed', bg: '#f5f3ff', border: '#c4b5fd', icon: 'assets/img/illustrations/blood-gas-analyser.webp',   links: ['picu', 'emergency', 'neonatology', 'nephrology', 'gastroenterology'] },
    'neurology':          { short: 'Neurology',         color: '#4f46e5', bg: '#eef2ff', border: '#a5b4fc', icon: 'assets/img/illustrations/lumbar-puncture.webp',      links: ['neonatology', 'infectious-diseases', 'neurodevelopment', 'emergency', 'picu'] },
    'infectious-diseases':{ short: 'Infectious Dis.',   color: '#059669', bg: '#ecfdf5', border: '#6ee7b7', icon: 'assets/img/illustrations/viral-infection.webp',             links: ['hiv-tb', 'neurology', 'emergency', 'pulmonology', 'haematology-oncology'] },
    'hiv-tb':             { short: 'HIV & TB',          color: '#b45309', bg: '#fffbeb', border: '#fcd34d', icon: 'assets/img/illustrations/chest-xray-monitor.webp',   links: ['infectious-diseases', 'pulmonology', 'neurology', 'gastroenterology', 'social-community'] },
    'gastroenterology':   { short: 'GI & Nutrition',    color: '#d97706', bg: '#fffbeb', border: '#fde68a', icon: 'assets/img/illustrations/nausea-vomiting.webp',     links: ['neonatology', 'surgery', 'endocrinology', 'hiv-tb', 'social-community'] },
    'nephrology':         { short: 'Nephrology',        color: '#0891b2', bg: '#ecfeff', border: '#67e8f9', icon: 'assets/img/illustrations/blood-gas-analyser.webp',   links: ['cardiology', 'endocrinology', 'rheumatology', 'picu', 'infectious-diseases'] },
    'haematology-oncology':{ short: 'Haem & Onc',       color: '#9333ea', bg: '#faf5ff', border: '#d8b4fe', icon: 'assets/img/illustrations/heel-prick.webp',       links: ['infectious-diseases', 'emergency', 'neonatology', 'surgery'] },
    'surgery':            { short: 'Paed Surgery',      color: '#be123c', bg: '#fff1f2', border: '#fda4af', icon: 'assets/img/illustrations/gi-anatomy-child.webp',     links: ['neonatology', 'gastroenterology', 'emergency', 'haematology-oncology'] },
    'allergy-immunology': { short: 'Allergy & Imm.',    color: '#2563eb', bg: '#eff6ff', border: '#93c5fd', icon: 'assets/img/illustrations/nasal-spray.webp',      links: ['pulmonology', 'infectious-diseases', 'rheumatology'] },
    'neurodevelopment':   { short: 'Neurodev.',         color: '#0d9488', bg: '#f0fdfa', border: '#99f6e4', icon: 'assets/img/illustrations/crawling-baby.webp',        links: ['neurology', 'neonatology', 'psychiatry', 'social-community'] },
    'rheumatology':       { short: 'Rheumatology',      color: '#c026d3', bg: '#fdf4ff', border: '#f0abfc', icon: 'assets/img/illustrations/systemic-illness.webp',     links: ['cardiology', 'nephrology', 'allergy-immunology', 'infectious-diseases'] },
    'psychiatry':         { short: 'Psychiatry',        color: '#6366f1', bg: '#eef2ff', border: '#c7d2fe', icon: 'assets/img/illustrations/crawling-baby.webp',        links: ['neurodevelopment', 'neurology', 'social-community'] },
    'social-community':   { short: 'Social & Biostats', color: '#15803d', bg: '#f0fdf4', border: '#86efac', icon: 'assets/img/illustrations/injection-site.webp',        links: ['hiv-tb', 'gastroenterology', 'neurodevelopment', 'psychiatry'] },
    'subspecialties':     { short: 'Subspecialties',    color: '#475569', bg: '#f8fafc', border: '#cbd5e1', icon: 'assets/img/illustrations/swaddled-baby.webp',        links: ['neurology', 'allergy-immunology', 'gastroenterology', 'cardiology'] }
  };

  const ui = {
    viewMode: 'mindmap', // 'mindmap' | 'classic'
    focusedSpecId: null, // null = overview of all 19 specialties; string = expanded specialty branch
    expandedNoteId: null, // expanded note showing subtopic page nodes
    activeReader: null, // { type: 'note'|'guide'|'section', specId, noteId, pageNum, sectionName, guideKey }
    query: '',
    zoom: 1,
    panX: 0,
    panY: 0,
    showCrossLinks: true
  };

  let dragState = { active: false, startX: 0, startY: 0, origX: 0, origY: 0 };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getDB() { return window.HUB_DB || { specialties: [], study_notes: [], questions: [] }; }

  function getSpecMeta(id) {
    return SPEC_META[id] || { short: id, color: '#0f766e', bg: '#f0fdfa', border: '#99f6e4', icon: 'assets/img/illustrations/paed-anatomy-boy.webp', links: [] };
  }

  function getNotesForSpec(specId) {
    const db = getDB();
    const primary = (db.study_notes || []).filter(n => n.specialty_id === specId);
    const cross = (db.study_notes || []).filter(n => n.specialty_id !== specId && (n.cross_tags || []).includes(specId));
    return { primary, cross, all: [...primary, ...cross] };
  }

  function getGuidesForSpec(specId) {
    const cg = window.HUB_CLINICAL_GUIDES || {};
    const out = [];
    if (cg.cranial_us && (specId === 'neonatology' || specId === 'neurology' || specId === 'picu')) {
      out.push({ key: 'cranial_us', title: cg.cranial_us.title || 'Neonatal Cranial Ultrasound Guide', badge: 'Imaging Guide' });
    }
    if (cg.picu_stg_ch23 && (specId === 'picu' || specId === 'emergency' || specId === 'cardiology')) {
      out.push({ key: 'picu_stg_ch23', title: cg.picu_stg_ch23.title || 'PICU STG Chapter 23 Guide', badge: 'PICU Guide' });
    }
    if (cg.meningitis_masterclass && (specId === 'neurology' || specId === 'infectious-diseases' || specId === 'emergency' || specId === 'neonatology')) {
      out.push({ key: 'meningitis_masterclass', title: cg.meningitis_masterclass.title || 'Paediatric Meningitis Masterclass', badge: 'Masterclass' });
    }
    return out;
  }

  function getSyllabusSections(specId) {
    const db = getDB();
    const qs = (db.questions || []).filter(q => q.specialty_id === specId);
    const map = {};
    qs.forEach(q => {
      const sec = q.section || 'General';
      map[sec] = (map[sec] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count }));
  }

  function getConnectedSpecialties(specId) {
    const db = getDB();
    const set = new Set(getSpecMeta(specId).links || []);
    // Also add real cross-tags from DB.study_notes
    (db.study_notes || []).forEach(n => {
      if (n.specialty_id === specId && Array.isArray(n.cross_tags)) {
        n.cross_tags.forEach(t => { if (t !== specId) set.add(t); });
      } else if (Array.isArray(n.cross_tags) && n.cross_tags.includes(specId)) {
        if (n.specialty_id !== specId) set.add(n.specialty_id);
      }
    });
    return [...set].map(id => db.specialties.find(s => s.id === id)).filter(Boolean);
  }

  function searchMindMap(rawQ) {
    const q = (rawQ || '').trim().toLowerCase();
    if (q.length < 2) return null;
    const db = getDB();
    const results = [];
    (db.specialties || []).forEach(s => {
      if (s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)) {
        results.push({ type: 'specialty', specId: s.id, title: s.name, sub: 'Specialty Node', score: 3 });
      }
    });
    (db.study_notes || []).forEach(n => {
      const titleHit = (n.title || '').toLowerCase().includes(q);
      if (titleHit) {
        results.push({ type: 'note', specId: n.specialty_id, noteId: n.id, pageNum: 1, title: n.title, sub: `${(db.specialties.find(s => s.id === n.specialty_id) || {}).name || n.specialty_id} • ${n.num_pages} pages`, score: 2 });
      }
      (n.pages || []).forEach(pg => {
        if ((pg.heading || '').toLowerCase().includes(q) || (!titleHit && (pg.content || '').toLowerCase().includes(q))) {
          results.push({
            type: 'page',
            specId: n.specialty_id,
            noteId: n.id,
            pageNum: pg.page,
            title: pg.heading || `Page ${pg.page}`,
            sub: `${n.title} (p.${pg.page})`,
            score: (pg.heading || '').toLowerCase().includes(q) ? 2.5 : 1
          });
        }
      });
    });
    return results.sort((a, b) => b.score - a.score).slice(0, 18);
  }

  function rerender() {
    const root = document.getElementById('mindmapRoot');
    if (root) {
      root.innerHTML = renderInner();
      bindCanvasEvents();
      if (window.lucide) window.lucide.createIcons();
    } else if (window.HUB && typeof window.HUB.render === 'function') {
      window.HUB.render();
    }
  }

  function renderOverviewCanvas() {
    const db = getDB();
    const specs = db.specialties || [];
    const W = 1040, H = 640;
    const cx = W / 2, cy = H / 2;
    const rx = 400, ry = 248;

    // Compute radial coordinates for all 19 specialty nodes
    const positions = {};
    specs.forEach((s, idx) => {
      const angle = (idx / specs.length) * Math.PI * 2 - Math.PI / 2;
      // Slightly stagger radius on alternating nodes so labels never collide
      const rScale = (idx % 2 === 0) ? 1.0 : 0.84;
      positions[s.id] = {
        x: Math.round(cx + Math.cos(angle) * rx * rScale),
        y: Math.round(cy + Math.sin(angle) * ry * rScale)
      };
    });

    // Build cross-specialty dashed links
    const crossEdges = [];
    if (ui.showCrossLinks) {
      const seen = new Set();
      specs.forEach(s => {
        const meta = getSpecMeta(s.id);
        (meta.links || []).forEach(targetId => {
          if (!positions[targetId]) return;
          const pair = [s.id, targetId].sort().join('--');
          if (seen.has(pair)) return;
          seen.add(pair);
          const p1 = positions[s.id], p2 = positions[targetId];
          // Curve gently toward center
          const mx = (p1.x + p2.x) / 2 * 0.72 + cx * 0.28;
          const my = (p1.y + p2.y) / 2 * 0.72 + cy * 0.28;
          crossEdges.push(`<path d="M ${p1.x} ${p1.y} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${p2.x} ${p2.y}" fill="none" stroke="#94a3b8" stroke-opacity="0.32" stroke-width="1.3" stroke-dasharray="4 4" />`);
        });
      });
    }

    // Build hub-to-specialty primary curves
    const hubEdges = specs.map(s => {
      const p = positions[s.id];
      const meta = getSpecMeta(s.id);
      return `<line x1="${cx}" y1="${cy}" x2="${p.x}" y2="${p.y}" stroke="${meta.color}" stroke-opacity="0.28" stroke-width="2" />`;
    }).join('');

    const q = (ui.query || '').trim().toLowerCase();

    const nodesHtml = specs.map(s => {
      const p = positions[s.id];
      const meta = getSpecMeta(s.id);
      const notes = getNotesForSpec(s.id);
      const qsCount = (db.questions || []).filter(qq => qq.specialty_id === s.id).length;
      const isMatch = q.length >= 2 && (
        s.name.toLowerCase().includes(q) ||
        notes.all.some(n => (n.title || '').toLowerCase().includes(q) || (n.pages || []).some(pg => (pg.heading || '').toLowerCase().includes(q)))
      );
      const dimmed = q.length >= 2 && !isMatch;
      return `
        <button type="button"
          onclick="MINDMAP_MODULE.focusSpecialty('${esc(s.id)}')"
          style="left:${p.x}px; top:${p.y}px; transform:translate(-50%,-50%); border-color:${isMatch ? '#0d9488' : meta.border}; background:${meta.bg};"
          class="absolute group px-3 py-2 rounded-2xl border-2 shadow-sm hover:shadow-lg hover:scale-105 transition-all text-left flex items-center gap-2 max-w-[168px] ${isMatch ? 'ring-4 ring-teal-400/50 z-20' : 'z-10'} ${dimmed ? 'opacity-35' : ''}">
          <img loading="lazy" src="${meta.icon}" alt="" class="w-7 h-7 object-contain shrink-0" />
          <div class="min-w-0">
            <div class="text-[11px] font-extrabold leading-tight truncate" style="color:${meta.color}">${esc(meta.short)}</div>
            <div class="text-[9px] font-bold text-slate-600 mt-0.5">${notes.all.length} notes • ${qsCount} Q</div>
          </div>
        </button>
      `;
    }).join('');

    return `
      <div id="mmCanvasViewport" class="relative w-full h-[640px] rounded-2xl border border-slate-200 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:22px_22px] bg-slate-50/70 overflow-hidden select-none cursor-grab active:cursor-grabbing">
        <div id="mmCanvasStage" style="width:${W}px; height:${H}px; transform: translate(${ui.panX}px, ${ui.panY}px) scale(${ui.zoom}); transform-origin: center center;" class="relative mx-auto transition-transform duration-150">
          <svg width="${W}" height="${H}" class="absolute inset-0 pointer-events-none">
            ${crossEdges.join('')}
            ${hubEdges}
          </svg>
          <!-- Center Hub Node -->
          <div style="left:${cx}px; top:${cy}px; transform:translate(-50%,-50%);" class="absolute z-20 w-44 h-44 rounded-full bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 text-white shadow-xl border-4 border-teal-400/60 flex flex-col items-center justify-center text-center p-3">
            <img loading="lazy" src="assets/img/illustrations/paed-anatomy-boy.webp" alt="" class="w-12 h-12 object-contain mb-1 bg-white/95 rounded-full p-1 shadow" />
            <div class="text-xs font-black tracking-tight leading-tight">Paediatrics<br/>Mind Map</div>
            <div class="text-[10px] text-teal-200 font-semibold mt-0.5">${specs.length} Specialties • Click any node</div>
          </div>
          ${nodesHtml}
        </div>
        <div class="absolute bottom-3 left-3 px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur border border-slate-200 text-[11px] font-semibold text-slate-600 shadow-sm pointer-events-none">
          Click any specialty to expand its topics, subtopics &amp; cross-specialty connections • Drag to pan
        </div>
      </div>
    `;
  }

  function renderFocusedBranch() {
    const db = getDB();
    const spec = (db.specialties || []).find(s => s.id === ui.focusedSpecId) || db.specialties[0];
    const meta = getSpecMeta(spec.id);
    const notes = getNotesForSpec(spec.id);
    const guides = getGuidesForSpec(spec.id);
    const syllabus = getSyllabusSections(spec.id);
    const connected = getConnectedSpecialties(spec.id);
    const specQsCount = (db.questions || []).filter(q => q.specialty_id === spec.id).length;

    return `
      <div class="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <!-- Left/Main Interactive Branch Tree -->
        <div class="${ui.activeReader ? 'xl:col-span-6' : 'xl:col-span-12'} bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px] bg-slate-50/70 rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-5">
          <!-- Breadcrumb & Root Specialty Node -->
          <div class="flex flex-wrap items-center justify-between gap-3">
            <button type="button" onclick="MINDMAP_MODULE.backToOverview()" class="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-xs font-extrabold text-slate-800 shadow-sm flex items-center gap-1.5">
              ← Back to Full 19-Specialty Mind Map
            </button>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" onclick="HUB.practiceSpecialty('${esc(spec.id)}')" class="px-3 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Practice ${specQsCount} MCQs</button>
              <button type="button" onclick="HUB.startQuiz('random20','${esc(spec.id)}')" class="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">20-Q Quiz</button>
            </div>
          </div>

          <!-- Central Focused Specialty Hub Card -->
          <div class="rounded-2xl p-4 border-2 shadow-sm flex flex-wrap items-center justify-between gap-3" style="background:${meta.bg}; border-color:${meta.border};">
            <div class="flex items-center gap-3">
              <img loading="lazy" src="${meta.icon}" alt="" class="w-14 h-14 object-contain bg-white rounded-2xl p-1.5 shadow-sm border border-slate-200 shrink-0" />
              <div>
                <div class="text-[10px] font-extrabold uppercase tracking-wider" style="color:${meta.color}">Focused Specialty Node</div>
                <h3 class="text-lg font-black text-slate-900">${esc(spec.name)}</h3>
                <div class="text-xs text-slate-600 font-semibold">${notes.all.length} Study Notes • ${guides.length} Clinical Guides • ${syllabus.length} Syllabus Topics • ${connected.length} Cross-Specialty Links</div>
              </div>
            </div>
            <button type="button" onclick="HUB.generateTopicRevisionDoc('${esc(spec.id)}'); MINDMAP_MODULE.setViewMode('classic');" class="px-3 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-extrabold text-slate-800 shadow-sm">
              12-Section Synthesis →
            </button>
          </div>

          <!-- Level 2: Connected Study Notes & Expandable Subtopic Branches -->
          <div class="space-y-3 pl-3 sm:pl-5 border-l-4" style="border-color:${meta.color}">
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Study Note Nodes (Click a topic to expand subtopics or open notes)</div>

            ${notes.all.length ? notes.all.map(n => {
              const isExpanded = ui.expandedNoteId === n.id;
              const isCross = n.specialty_id !== spec.id;
              const pages = n.pages || [];
              return `
                <div class="relative bg-white rounded-2xl border-2 transition ${isExpanded ? 'border-teal-500 shadow-md' : 'border-slate-200 hover:border-teal-300 shadow-sm'} overflow-hidden">
                  <div class="p-3.5 flex flex-wrap items-center justify-between gap-2">
                    <button type="button" onclick="MINDMAP_MODULE.toggleNoteBranch('${esc(n.id)}')" class="flex-1 text-left flex items-center gap-2.5 min-w-0">
                      <span class="w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${isExpanded ? 'bg-teal-700 text-white' : 'bg-teal-50 text-teal-800 border border-teal-200'}">${isExpanded ? '▾' : '▸'}</span>
                      <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-1.5">
                          <span class="text-sm font-extrabold text-slate-900">${esc(n.title)}</span>
                          ${isCross ? `<span class="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 text-[10px] font-bold">Linked from ${esc((db.specialties.find(x => x.id === n.specialty_id) || {}).name || n.specialty_id)}</span>` : ''}
                        </div>
                        <div class="text-[11px] text-slate-500 mt-0.5">${pages.length} subtopic sections • ${esc(n.jurisdiction || 'SA')}</div>
                      </div>
                    </button>
                    <button type="button" onclick="MINDMAP_MODULE.openNotePage('${esc(spec.id)}', '${esc(n.id)}', 1)" class="px-3 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shrink-0">
                      Open Note
                    </button>
                  </div>

                  ${isExpanded ? `
                    <div class="px-4 pb-4 pt-2 bg-teal-50/40 border-t border-teal-100">
                      <div class="text-[10px] font-extrabold uppercase tracking-wider text-teal-800 mb-2">Subtopic Nodes — Click any branch to read immediately</div>
                      <div class="flex flex-wrap gap-2">
                        ${pages.map(pg => {
                          const isActive = ui.activeReader && ui.activeReader.noteId === n.id && ui.activeReader.pageNum === pg.page;
                          return `
                            <button type="button" onclick="MINDMAP_MODULE.openNotePage('${esc(spec.id)}', '${esc(n.id)}', ${pg.page})"
                              class="px-3 py-1.5 rounded-xl text-xs font-bold border transition text-left ${isActive ? 'bg-slate-900 text-white border-slate-900 shadow' : 'bg-white hover:bg-teal-50 text-slate-800 border-teal-200'}">
                              <span class="opacity-65 mr-1">§${pg.page}</span> ${esc(pg.heading || ('Section ' + pg.page))}
                            </button>
                          `;
                        }).join('')}
                      </div>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('') : `
              <div class="p-4 rounded-2xl bg-white border border-slate-200 text-xs text-slate-600">
                All <b>${specQsCount} MCQs</b> and syllabus sections for <b>${esc(spec.name)}</b> are connected below, along with linked cross-specialty notes and SA STG &amp; EML guidelines.
              </div>
            `}

            <!-- Structured Clinical Guides -->
            ${guides.length ? `
              <div class="pt-1 space-y-2">
                <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Connected Clinical Guides &amp; Diagrams</div>
                <div class="flex flex-wrap gap-2">
                  ${guides.map(g => `
                    <button type="button" onclick="MINDMAP_MODULE.openClinicalGuide('${esc(spec.id)}', '${esc(g.key)}')" class="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-xs font-extrabold text-indigo-950 flex items-center gap-2 transition">
                      <span class="px-1.5 py-0.5 rounded bg-indigo-700 text-white text-[10px]">${esc(g.badge)}</span>
                      <span>${esc(g.title)}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Syllabus Topic Nodes (Clickable to practice or filter) -->
            ${syllabus.length ? `
              <div class="pt-1 space-y-2">
                <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Syllabus Topic Clusters (${syllabus.length})</div>
                <div class="flex flex-wrap gap-1.5">
                  ${syllabus.map(sec => `
                    <button type="button" onclick="HUB.practiceSpecialty('${esc(spec.id)}')" class="px-2.5 py-1 rounded-full bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-xs font-semibold text-slate-700 transition">
                      ${esc(sec.name)} <span class="text-[10px] font-bold text-teal-700">(${sec.count})</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Cross-Specialty Connections -->
            ${connected.length ? `
              <div class="pt-2 border-t border-slate-200/80 space-y-2">
                <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Cross-Specialty Connections (Click to jump across the map)</div>
                <div class="flex flex-wrap gap-2">
                  ${connected.map(cs => {
                    const cm = getSpecMeta(cs.id);
                    return `
                      <button type="button" onclick="MINDMAP_MODULE.focusSpecialty('${esc(cs.id)}')"
                        style="background:${cm.bg}; border-color:${cm.border}; color:${cm.color};"
                        class="px-3 py-1.5 rounded-xl border text-xs font-extrabold hover:shadow-md transition flex items-center gap-1.5">
                        <span>⇄</span>
                        <span>${esc(cs.name)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Connected SA STG & EML Guidelines -->
            ${window.STG_MODULE && typeof window.STG_MODULE.renderStgLinksForSpecialty === 'function' ? window.STG_MODULE.renderStgLinksForSpecialty(spec.id) : ''}
          </div>
        </div>

        <!-- Right Slide-In Study Note Reader -->
        ${ui.activeReader ? renderReaderPanel() : ''}
      </div>
    `;
  }

  function renderReaderPanel() {
    const db = getDB();
    const r = ui.activeReader;
    if (!r) return '';

    if (r.type === 'note') {
      const note = (db.study_notes || []).find(n => n.id === r.noteId);
      if (!note) return '';
      const pages = note.pages || [];
      const pg = pages.find(p => p.page === r.pageNum) || pages[0];
      const pgIdx = pages.indexOf(pg);
      const prevPg = pgIdx > 0 ? pages[pgIdx - 1] : null;
      const nextPg = pgIdx < pages.length - 1 ? pages[pgIdx + 1] : null;
      const formattedBody = (window.HUB && typeof window.HUB.formatStudyNotes === 'function')
        ? window.HUB.formatStudyNotes(pg.content)
        : `<div class="whitespace-pre-line text-sm text-slate-700 leading-relaxed">${esc(pg.content)}</div>`;

      return `
        <div class="xl:col-span-6 bg-white rounded-2xl border-2 border-teal-500 shadow-lg overflow-hidden flex flex-col max-h-[82vh]">
          <div class="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-2 shrink-0">
            <div class="min-w-0">
              <div class="text-[10px] font-extrabold uppercase tracking-wider text-teal-300">${esc(note.title)} • Section ${pg.page} of ${pages.length}</div>
              <h4 class="text-sm font-extrabold truncate mt-0.5">${esc(pg.heading || ('Section ' + pg.page))}</h4>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" onclick="HUB.toggleBookmark('${esc(note.id)}','note')" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold">☆ Save</button>
              <button type="button" onclick="MINDMAP_MODULE.closeReader()" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold">✕ Close</button>
            </div>
          </div>

          <!-- Subtopic Quick Switcher Bar -->
          <div class="px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0 text-xs">
            <button type="button" ${prevPg ? `onclick="MINDMAP_MODULE.openNotePage('${esc(r.specId)}','${esc(note.id)}',${prevPg.page})"` : 'disabled'} class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-bold ${prevPg ? 'hover:bg-slate-100 text-slate-800' : 'opacity-40 cursor-not-allowed'}">← Prev Section</button>
            <span class="font-bold text-slate-600">Section ${pg.page} / ${pages.length}</span>
            <button type="button" ${nextPg ? `onclick="MINDMAP_MODULE.openNotePage('${esc(r.specId)}','${esc(note.id)}',${nextPg.page})"` : 'disabled'} class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-bold ${nextPg ? 'hover:bg-slate-100 text-slate-800' : 'opacity-40 cursor-not-allowed'}">Next Section →</button>
          </div>

          <div class="p-5 overflow-y-auto flex-1">
            ${formattedBody}
          </div>
        </div>
      `;
    }

    if (r.type === 'guide') {
      const cg = window.HUB_CLINICAL_GUIDES || {};
      const g = cg[r.guideKey];
      if (!g) return '';
      const secs = g.sections || g.modules || [];
      return `
        <div class="xl:col-span-6 bg-white rounded-2xl border-2 border-indigo-500 shadow-lg overflow-hidden flex flex-col max-h-[82vh]">
          <div class="px-4 py-3.5 bg-indigo-950 text-white flex items-center justify-between gap-2 shrink-0">
            <div class="min-w-0">
              <div class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-300">Connected Clinical Guide</div>
              <h4 class="text-sm font-extrabold truncate mt-0.5">${esc(g.title || r.guideKey)}</h4>
            </div>
            <button type="button" onclick="MINDMAP_MODULE.closeReader()" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold shrink-0">✕ Close</button>
          </div>
          <div class="p-5 overflow-y-auto flex-1 space-y-4">
            ${g.subtitle ? `<p class="text-xs font-semibold text-slate-600">${esc(g.subtitle)}</p>` : ''}
            ${secs.map(s => `
              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div class="text-xs font-extrabold text-indigo-900">${esc(s.heading || s.title || '')}</div>
                ${Array.isArray(s.bullets) ? `<ul class="list-disc pl-4 space-y-1 text-xs text-slate-700 leading-relaxed">${s.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` :
                  (s.body ? `<div class="text-xs text-slate-700 leading-relaxed">${(window.HUB && window.HUB.formatStudyNotes) ? window.HUB.formatStudyNotes(s.body) : esc(s.body)}</div>` : '')}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    return '';
  }

  function renderInner() {
    const searchHits = searchMindMap(ui.query);
    return `
      <div class="space-y-4">
        <!-- Top Mind Map Toolbar -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <img loading="lazy" src="assets/img/illustrations/paed-anatomy-boy.webp" alt="" class="w-10 h-10 object-contain bg-teal-50 rounded-xl p-1 border border-teal-200 shrink-0" />
              <div>
                <h2 class="text-lg sm:text-xl font-black text-slate-900">Interactive Paediatric Study Mind Map</h2>
                <p class="text-xs text-slate-500">Explore all 19 specialties visually — click any node to expand subtopics, open full study notes &amp; jump across connected topics</p>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" onclick="MINDMAP_MODULE.setViewMode('mindmap')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${ui.viewMode === 'mindmap' ? 'bg-teal-700 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">Mind Map</button>
              <button type="button" onclick="MINDMAP_MODULE.setViewMode('classic')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${ui.viewMode === 'classic' ? 'bg-teal-700 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">Classic Notes View</button>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <input id="mmSearchInput" type="search" value="${esc(ui.query)}" oninput="MINDMAP_MODULE.setQuery(this.value)" placeholder="Search any specialty, condition, study note, or subtopic (e.g. jaundice, DKA, TOF, meningitis, asthma)..." class="flex-1 min-w-[220px] px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-teal-500" />
            ${!ui.focusedSpecId ? `
              <button type="button" onclick="MINDMAP_MODULE.zoomIn()" class="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-700" title="Zoom in">+</button>
              <button type="button" onclick="MINDMAP_MODULE.zoomOut()" class="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-700" title="Zoom out">−</button>
              <button type="button" onclick="MINDMAP_MODULE.resetView()" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700">Reset</button>
              <button type="button" onclick="MINDMAP_MODULE.toggleCrossLinks()" class="px-3 py-2 rounded-xl border text-xs font-bold ${ui.showCrossLinks ? 'bg-teal-50 border-teal-300 text-teal-800' : 'bg-white border-slate-300 text-slate-600'}">${ui.showCrossLinks ? 'Links: ON' : 'Links: OFF'}</button>
            ` : ''}
          </div>

          ${searchHits && searchHits.length ? `
            <div class="p-3 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2">
              <div class="text-[10px] font-extrabold uppercase tracking-wider text-teal-800">Matching Mind Map Nodes (${searchHits.length}) — Click to jump</div>
              <div class="flex flex-wrap gap-1.5">
                ${searchHits.map(h => `
                  <button type="button" onclick="${h.type === 'specialty' ? `MINDMAP_MODULE.focusSpecialty('${esc(h.specId)}')` : `MINDMAP_MODULE.openNotePage('${esc(h.specId)}','${esc(h.noteId)}',${h.pageNum || 1})`}"
                    class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-teal-100 border border-teal-200 text-left transition">
                    <div class="text-xs font-bold text-slate-900">${esc(h.title)}</div>
                    <div class="text-[10px] text-slate-500">${esc(h.sub)}</div>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : (ui.query.trim().length >= 2 ? `<div class="text-xs text-slate-500">No matching nodes found for "${esc(ui.query)}".</div>` : '')}
        </div>

        <!-- Mind Map Canvas OR Focused Branch -->
        ${ui.focusedSpecId ? renderFocusedBranch() : renderOverviewCanvas()}
      </div>
    `;
  }

  function bindCanvasEvents() {
    const vp = document.getElementById('mmCanvasViewport');
    if (!vp) return;
    vp.onmousedown = (e) => {
      if (e.target.closest('button')) return;
      dragState = { active: true, startX: e.clientX, startY: e.clientY, origX: ui.panX, origY: ui.panY };
    };
    window.onmousemove = (e) => {
      if (!dragState.active) return;
      ui.panX = dragState.origX + (e.clientX - dragState.startX);
      ui.panY = dragState.origY + (e.clientY - dragState.startY);
      const st = document.getElementById('mmCanvasStage');
      if (st) st.style.transform = `translate(${ui.panX}px, ${ui.panY}px) scale(${ui.zoom})`;
    };
    window.onmouseup = () => { dragState.active = false; };
  }

  function renderView() {
    setTimeout(bindCanvasEvents, 30);
    return `<div id="mindmapRoot">${renderInner()}</div>`;
  }

  window.MINDMAP_MODULE = {
    renderView,
    getViewMode() { return ui.viewMode; },
    setViewMode(mode) {
      ui.viewMode = mode;
      if (window.HUB && typeof window.HUB.render === 'function') window.HUB.render();
      else rerender();
    },
    setQuery(val) {
      ui.query = val;
      rerender();
      const el = document.getElementById('mmSearchInput');
      if (el) { el.focus(); el.setSelectionRange(val.length, val.length); }
    },
    focusSpecialty(specId) {
      ui.focusedSpecId = specId;
      const notes = getNotesForSpec(specId).all;
      ui.expandedNoteId = notes.length ? notes[0].id : null;
      ui.activeReader = null;
      rerender();
    },
    backToOverview() {
      ui.focusedSpecId = null;
      ui.expandedNoteId = null;
      ui.activeReader = null;
      rerender();
    },
    toggleNoteBranch(noteId) {
      ui.expandedNoteId = (ui.expandedNoteId === noteId) ? null : noteId;
      rerender();
    },
    openNotePage(specId, noteId, pageNum) {
      ui.focusedSpecId = specId;
      ui.expandedNoteId = noteId;
      ui.activeReader = { type: 'note', specId, noteId, pageNum: pageNum || 1 };
      rerender();
    },
    openClinicalGuide(specId, guideKey) {
      ui.focusedSpecId = specId;
      ui.activeReader = { type: 'guide', specId, guideKey };
      rerender();
    },
    closeReader() {
      ui.activeReader = null;
      rerender();
    },
    zoomIn() { ui.zoom = Math.min(1.5, +(ui.zoom + 0.12).toFixed(2)); rerender(); },
    zoomOut() { ui.zoom = Math.max(0.65, +(ui.zoom - 0.12).toFixed(2)); rerender(); },
    resetView() { ui.zoom = 1; ui.panX = 0; ui.panY = 0; rerender(); },
    toggleCrossLinks() { ui.showCrossLinks = !ui.showCrossLinks; rerender(); }
  };
})();
