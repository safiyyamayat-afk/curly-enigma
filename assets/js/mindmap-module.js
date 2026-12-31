/* ============================================================================
 * Mayat Study Hub v40.2 — Universal Offline Note-to-Mind-Map Engine
 *   • Deterministic offline parser (parseNoteToTree): HTML / Markdown / bullets
 *     → Central Topic → Main Branches → Leaf Nodes
 *   • Semantic clinical auto-tagging (red / amber / teal / slate via tokens.css)
 *   • Interactive collapsible Tree | Outline views (390px mobile-first, zero CDN)
 *   • Hub Note Picker (Dr van Wyk, STG/EML, Bara 2024, Nelson's, Study Notes)
 *     + "Paste Any Note" tab + one-tap "View as Mind Map" from any Study note
 *   • Expand All | Collapse All | Copy Outline | Save PNG (offline <canvas>)
 * ============================================================================ */
(function () {
  'use strict';

  const DEFAULT_SAMPLE = {
    title: 'Diabetic Ketoacidosis (DKA) — SA STG / ISPAD',
    source: 'SA Paediatric STG / ISPAD 2022',
    body: `# Diagnosis & Classification
- Triad: Hyperglycaemia (>11.1 mmol/L), ketonaemia/ketonuria, venous pH <7.30 or HCO3 <15 mmol/L
- Mild: pH <7.30 / HCO3 <15 | Moderate: pH <7.20 / HCO3 <10 | Severe: pH <7.10 / HCO3 <5

# Red Flags & Emergencies (Cerebral Oedema)
- Never give IV insulin bolus (increases cerebral oedema risk)
- Warning signs: headache, bradycardia, rising BP, altered sensorium, cranial nerve palsy
- Emergency treatment: Mannitol 0.5–1 g/kg IV over 15 min OR 3% NaCl 2.5–5 mL/kg IV; elevate head 30°

# Initial Resuscitation & Fluids (2-Bag System)
- Shock bolus ONLY if haemodynamically unstable: 10 mL/kg 0.9% NaCl over 30–60 min
- Rehydrate evenly over 48 hours using Holliday-Segar maintenance + deficit (minus bolus)
- Start Potassium (40 mmol/L) once K+ <5.5 mmol/L and urine output confirmed

# Insulin Infusion & Monitoring
- Start Actrapid 0.05–0.1 U/kg/hr IV AFTER 1 hour of fluids (use 0.05 U/kg/hr in <5 yrs or mild DKA)
- Monitor HGT hourly, VBG & electrolytes every 2–4 hours, strict neurological observations hourly
- Switch to 5%–10% Dextrose bag when HGT falls below 14–15 mmol/L (keep insulin running until acidosis clears)`
  };

  const state = {
    viewMode: 'classic', // backwards compatibility with library toggle
    activeTab: 'hub',    // 'hub' | 'paste'
    displayMode: 'tree', // 'tree' | 'outline'
    searchQuery: '',
    selectedNoteKey: 'sample:dka',
    currentTitle: DEFAULT_SAMPLE.title,
    currentSource: DEFAULT_SAMPLE.source,
    currentBody: DEFAULT_SAMPLE.body,
    pasteTitle: '',
    pasteText: '',
    collapsed: {},       // branchId -> boolean
    toastMsg: ''
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Auto-tag a branch heading/content with calm clinical semantic color.
   * red   = red flags / emergencies / contraindications / danger / avoid / never
   * amber = caution / monitor / side effects / complications / differential / risk
   * teal  = investigations / management / dosing / treatment / fluids / insulin / drugs
   * slate = definition / epidemiology / pathophysiology / overview / classification
   */
  function classifyBranchTone(label, items) {
    const hay = (String(label || '') + ' ' + (items || []).slice(0, 2).join(' ')).toLowerCase();
    if (/\b(red flag|emergenc|contraindicat|never|avoid|danger|shock|arrest|cerebral oedema|cerebral edema|fatal|critical|urgent|comatose|intubat|anaphylax|bleed|toxic)\b/.test(hay)) {
      return 'red';
    }
    if (/\b(caution|monitor|side effect|adverse|complicat|differential|ddx|warning|risk|pitfall|watch|pearl|follow[- ]?up|prognos|escalat)\b/.test(hay)) {
      return 'amber';
    }
    if (/\b(manag|treat|dosing|dose|fluid|insulin|antibiotic|drug|rx|therap|investigat|workup|lab|resuscitat|protocol|bolus|infusion|ventilat|airway|step|action|rx|oxygen)\b/.test(hay)) {
      return 'teal';
    }
    return 'slate';
  }

  const TONE_LABELS = {
    red: 'Red Flag / Emergency',
    amber: 'Caution / Monitor',
    teal: 'Management / Ix',
    slate: 'Overview / Core'
  };

  function stripHtmlToStructuredLines(html) {
    if (!html || !/<[a-z][\s\S]*>/i.test(html)) return String(html || '');
    let s = String(html);
    s = s.replace(/<script[\s\S]*?<\/script>/gi, '');
    s = s.replace(/<style[\s\S]*?<\/style>/gi, '');
    s = s.replace(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/gi, '\n# $1\n');
    s = s.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '\n- $1\n');
    s = s.replace(/<(?:p|div|tr|br)\b[^>]*>/gi, '\n');
    s = s.replace(/<(?:strong|b)[^>]*>([\s\S]*?)<\/(?:strong|b)>/gi, '**$1**');
    s = s.replace(/<[^>]+>/g, ' ');
    s = s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    return s;
  }

  function cleanText(s) {
    return String(s || '')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/__([^_]+)__/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Deterministic Offline Parser: converts headings (h1–h4, markdown #),
   * bold labels, and bullets/numbered lists into:
   *   { title, branches: [ { id, title, tone, toneLabel, children: [string...] } ] }
   */
  function parseNoteToTree(title, rawInput) {
    const structured = stripHtmlToStructuredLines(rawInput || '');
    const rawLines = structured.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const branches = [];
    let current = null;

    function pushBranch(heading) {
      const h = cleanText(heading).replace(/^#+\s*/, '').replace(/:$/, '').trim();
      if (!h) return;
      current = { id: 'b' + branches.length, title: h, children: [] };
      branches.push(current);
    }

    function pushLeaf(item) {
      const txt = cleanText(item).replace(/^[-*•▪▸►–—]\s*/, '').replace(/^\d+[\.)]\s*/, '').trim();
      if (!txt || txt.length < 2) return;
      if (!current) pushBranch('Key Clinical Points');
      // Avoid exact duplicate of branch title
      if (txt.toLowerCase() === current.title.toLowerCase()) return;
      if (current.children.length < 18) current.children.push(txt);
    }

    for (let i = 0; i < rawLines.length; i++) {
      const line = rawLines[i];
      // Markdown heading (# ## ### ####)
      if (/^#{1,4}\s+/.test(line)) {
        pushBranch(line);
        continue;
      }
      // Bullet or numbered item
      if (/^([-*•▪▸►–—]|\d+[\.)])\s+/.test(line)) {
        pushLeaf(line);
        continue;
      }
      // Standalone bold header line e.g. **Management:** or **Red Flags**
      const boldOnly = line.match(/^\*\*([^*]{3,80})\*\*:?\s*(.*)$/);
      if (boldOnly) {
        if (!boldOnly[2] || boldOnly[2].length < 3) {
          pushBranch(boldOnly[1]);
        } else if (!current) {
          pushBranch(boldOnly[1]);
          pushLeaf(boldOnly[2]);
        } else {
          pushLeaf(`${boldOnly[1]}: ${boldOnly[2]}`);
        }
        continue;
      }
      // Short ALL-CAPS or Title Case header ending with ":" (<= 65 chars, no trailing value)
      if (line.length <= 65 && /:$/.test(line) && !/[.?!]/.test(line)) {
        pushBranch(line);
        continue;
      }
      // Colon-separated short heading + detail when starting fresh or after many items
      const colonSplit = line.match(/^([A-Z][A-Za-z0-9\s/&-]{2,42}):\s+(.+)$/);
      if (colonSplit && (!current || current.children.length >= 6)) {
        pushBranch(colonSplit[1]);
        pushLeaf(colonSplit[2]);
        continue;
      }
      // Regular paragraph sentence -> split long paragraphs into concise leaves
      if (line.length > 220) {
        const sents = line.split(/(?<=[.!?])\s+/).filter(Boolean);
        sents.forEach(pushLeaf);
      } else {
        pushLeaf(line);
      }
    }

    // Fallback if a single huge block with no headings produced only 1 branch with many leaves
    if (branches.length === 1 && branches[0].children.length > 8) {
      const all = branches[0].children;
      const chunked = [];
      const labels = ['Core Principles', 'Clinical Assessment', 'Management & Dosing', 'Monitoring & Follow-Up'];
      const per = Math.ceil(all.length / Math.min(4, Math.ceil(all.length / 4)));
      for (let i = 0; i < all.length; i += per) {
        chunked.push({
          id: 'b' + chunked.length,
          title: labels[chunked.length] || `Section ${chunked.length + 1}`,
          children: all.slice(i, i + per)
        });
      }
      branches.length = 0;
      chunked.forEach(b => branches.push(b));
    }

    if (!branches.length) {
      branches.push({
        id: 'b0',
        title: 'Overview',
        children: ['Paste headings, bullet points, or clinical notes to generate an interactive mind map.']
      });
    }

    const finalBranches = branches.slice(0, 14).map((b, idx) => {
      const tone = classifyBranchTone(b.title, b.children);
      return {
        id: 'b' + idx,
        title: b.title,
        tone,
        toneLabel: TONE_LABELS[tone],
        children: b.children
      };
    });

    return {
      title: cleanText(title) || 'Clinical Mind Map',
      branches: finalBranches
    };
  }

  /**
   * Gather existing Hub notes dynamically for the searchable Hub Note Picker.
   */
  function collectHubNotes() {
    const list = [
      { key: 'sample:dka', title: DEFAULT_SAMPLE.title, source: DEFAULT_SAMPLE.source, body: DEFAULT_SAMPLE.body }
    ];
    try {
      // 1. Study Notes v356 (includes Dr van Wyk & Intense Registrar Notes)
      const v356 = window.HUB_STUDY_NOTES_V356;
      const arr356 = Array.isArray(v356) ? v356 : (v356 && Array.isArray(v356.notes) ? v356.notes : []);
      arr356.forEach((n, idx) => {
        if (!n || !n.title) return;
        const bodyParts = [];
        if (n.summary) bodyParts.push('# Summary\n' + n.summary);
        if (Array.isArray(n.sections)) {
          n.sections.forEach(sec => {
            bodyParts.push('# ' + (sec.heading || sec.title || 'Section'));
            if (sec.body) bodyParts.push(sec.body);
            if (Array.isArray(sec.bullets)) sec.bullets.forEach(b => bodyParts.push('- ' + b));
            if (Array.isArray(sec.points)) sec.points.forEach(b => bodyParts.push('- ' + b));
          });
        }
        if (n.content) bodyParts.push(n.content);
        if (n.body) bodyParts.push(n.body);
        list.push({
          key: 'v356:' + (n.id || idx),
          title: n.title,
          source: n.source || 'Registrar Study Notes',
          body: bodyParts.join('\n') || n.title
        });
      });

      // 2. HUB_DB.study_notes (Core Library & Dr van Wyk)
      const dbNotes = (window.HUB_DB && Array.isArray(window.HUB_DB.study_notes)) ? window.HUB_DB.study_notes : [];
      dbNotes.slice(0, 60).forEach((n, idx) => {
        if (!n || !n.title) return;
        const body = n.content || n.summary || n.body || (Array.isArray(n.key_points) ? n.key_points.map(p => '- ' + p).join('\n') : '');
        list.push({
          key: 'db:' + (n.id || idx),
          title: n.title,
          source: n.source || n.specialty_id || 'Study Library',
          body: body || n.title
        });
      });

      // 3. SA STG 2026 sections (first 40 high-yield)
      const stgSecs = (window.HUB_STG_2026 && Array.isArray(window.HUB_STG_2026.sections)) ? window.HUB_STG_2026.sections : [];
      stgSecs.slice(0, 40).forEach((sec, idx) => {
        if (!sec || !sec.title) return;
        list.push({
          key: 'stg:' + (sec.id || idx),
          title: `SA STG ${sec.section || ''}: ${sec.title}`.trim(),
          source: 'SA STG & EML 2026',
          body: sec.content || sec.summary || sec.text || sec.title
        });
      });
    } catch (_) {}
    return list;
  }

  function treeToOutlineText(tree) {
    const lines = [tree.title.toUpperCase(), ''];
    tree.branches.forEach((b, i) => {
      lines.push(`${i + 1}. ${b.title} [${b.toneLabel}]`);
      b.children.forEach(ch => lines.push(`   - ${ch}`));
      lines.push('');
    });
    return lines.join('\n').trim();
  }

  function exportPng(tree) {
    if (typeof document === 'undefined') return;
    try {
      const width = 1100;
      const pad = 28;
      const lineH = 22;
      const colW = width - pad * 2;
      // Estimate height
      let totalH = 110;
      tree.branches.forEach(b => {
        totalH += 44 + Math.max(1, b.children.length) * (lineH + 6) + 18;
      });
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = Math.min(4800, Math.max(420, totalH));
      const ctx = canvas.getContext('2d');
      const isDark = document.documentElement.classList.contains('dark') || document.body.classList.contains('dark-mode');

      ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Central Topic Header
      ctx.fillStyle = '#0f766e';
      ctx.fillRect(pad, pad, colW, 56);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px system-ui, -apple-system, sans-serif';
      ctx.fillText(tree.title.slice(0, 82), pad + 18, pad + 35);

      const toneColors = {
        red:   { bar: '#e11d48', bg: isDark ? '#2c1018' : '#fff1f2', fg: isDark ? '#fecdd3' : '#881337' },
        amber: { bar: '#d97706', bg: isDark ? '#2a1f0b' : '#fffbeb', fg: isDark ? '#fde68a' : '#78350f' },
        teal:  { bar: '#0d9488', bg: isDark ? '#0d2b2e' : '#f0fdfa', fg: isDark ? '#99f6e4' : '#115e59' },
        slate: { bar: '#64748b', bg: isDark ? '#1e293b' : '#ffffff', fg: isDark ? '#e2e8f0' : '#0f172a' }
      };

      let y = pad + 76;
      tree.branches.forEach(b => {
        const pal = toneColors[b.tone] || toneColors.slate;
        const boxH = 38 + Math.max(1, b.children.length) * (lineH + 4) + 10;
        ctx.fillStyle = pal.bg;
        ctx.fillRect(pad, y, colW, boxH);
        ctx.fillStyle = pal.bar;
        ctx.fillRect(pad, y, 6, boxH);

        ctx.fillStyle = pal.fg;
        ctx.font = 'bold 15px system-ui, -apple-system, sans-serif';
        ctx.fillText(`${b.title}  (${b.toneLabel})`.slice(0, 96), pad + 18, y + 24);

        ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.font = '13px system-ui, -apple-system, sans-serif';
        let cy = y + 46;
        (b.children.length ? b.children : ['—']).forEach(ch => {
          ctx.fillText(('• ' + ch).slice(0, 118), pad + 26, cy);
          cy += lineH + 4;
        });
        y += boxH + 12;
      });

      const a = document.createElement('a');
      a.download = (tree.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 48) || 'mindmap') + '.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
      if (window.HUB && typeof window.HUB.toast === 'function') window.HUB.toast('Mind Map PNG saved');
    } catch (_) {
      if (window.HUB && typeof window.HUB.toast === 'function') window.HUB.toast('PNG export unavailable in this browser');
    }
  }

  function renderTreeBranch(branch) {
    const isCollapsed = !!state.collapsed[branch.id];
    const count = branch.children.length;
    return `
      <div class="v402-mm-branch v402-mm-tone-${branch.tone}">
        <button type="button" class="v402-mm-branch-btn" aria-expanded="${!isCollapsed}" onclick="MINDMAP_MODULE.toggleBranch('${branch.id}')">
          <span class="v402-mm-dot" aria-hidden="true"></span>
          <span class="v402-mm-branch-title">${esc(branch.title)}</span>
          <span class="v402-mm-tag">${esc(branch.toneLabel)}</span>
          <span class="v402-mm-count">${count}</span>
          <span class="v402-mm-chev" aria-hidden="true">${isCollapsed ? '▸' : '▾'}</span>
        </button>
        ${!isCollapsed && count ? `
          <ul class="v402-mm-leaves">
            ${branch.children.map(leaf => `<li class="v402-mm-leaf">${esc(leaf)}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    `;
  }

  function renderOutlineBranch(branch, idx) {
    const isCollapsed = !!state.collapsed[branch.id];
    return `
      <div class="v402-mm-outline-sec v402-mm-tone-${branch.tone}">
        <button type="button" class="v402-mm-outline-head" aria-expanded="${!isCollapsed}" onclick="MINDMAP_MODULE.toggleBranch('${branch.id}')">
          <span>${idx + 1}. ${esc(branch.title)}</span>
          <span class="v402-mm-tag">${esc(branch.toneLabel)}</span>
        </button>
        ${!isCollapsed ? `
          <ul class="v402-mm-outline-list">
            ${branch.children.map(leaf => `<li>${esc(leaf)}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    `;
  }

  function renderView() {
    const notes = collectHubNotes();
    const q = state.searchQuery.trim().toLowerCase();
    const filteredNotes = q
      ? notes.filter(n => (n.title + ' ' + n.source).toLowerCase().includes(q))
      : notes;

    const tree = parseNoteToTree(state.currentTitle, state.currentBody);

    return `
      <div class="v402-mm-root space-y-4">
        <!-- Header -->
        <div class="v37-card v40-card-pad">
          <div class="v40-card-head">
            <div class="v40-min0">
              <div class="v40-eyebrow">Visual Mind Maps · 100% Offline Engine</div>
              <h1 class="v40-title">Any Note → Interactive Mind Map</h1>
              <p class="v40-subtitle">Convert any hub study note or pasted bullet list into a color-coded, collapsible clinical tree.</p>
            </div>
          </div>

          <!-- Source Mode Tabs: Hub Note Picker | Paste Any Note -->
          <div class="v402-mm-tabs" role="tablist">
            <button type="button" role="tab" aria-selected="${state.activeTab === 'hub'}" onclick="MINDMAP_MODULE.setTab('hub')" class="v402-mm-tab ${state.activeTab === 'hub' ? 'is-active' : ''}">Hub Note Picker (${notes.length})</button>
            <button type="button" role="tab" aria-selected="${state.activeTab === 'paste'}" onclick="MINDMAP_MODULE.setTab('paste')" class="v402-mm-tab ${state.activeTab === 'paste' ? 'is-active' : ''}">Paste Any Note</button>
          </div>

          ${state.activeTab === 'hub' ? `
            <div class="v402-mm-picker">
              <input type="text" placeholder="Filter hub notes (e.g. DKA, Van Wyk, STG, asthma, jaundice…)" value="${esc(state.searchQuery)}" oninput="MINDMAP_MODULE.setSearch(this.value)" class="v402-mm-input" />
              <select id="mmHubNoteSelect" aria-label="Select a hub study note" onchange="MINDMAP_MODULE.selectHubNote(this.value)" class="v402-mm-select">
                ${filteredNotes.slice(0, 80).map(n => `<option value="${esc(n.key)}" ${n.key === state.selectedNoteKey ? 'selected' : ''}>${esc(n.title)} — ${esc(n.source)}</option>`).join('')}
              </select>
            </div>
          ` : `
            <div class="v402-mm-paste">
              <input id="mmPasteTitle" type="text" placeholder="Central topic title (e.g. Acute Severe Asthma)" value="${esc(state.pasteTitle)}" oninput="MINDMAP_MODULE.setPasteField('pasteTitle', this.value)" class="v402-mm-input" />
              <textarea id="mmPasteBody" rows="6" placeholder="# Red Flags&#10;- Silent chest, cyanosis, exhaustion&#10;# Management&#10;- Salbutamol nebulisation back-to-back&#10;- Prednisone 2 mg/kg PO stat" oninput="MINDMAP_MODULE.setPasteField('pasteText', this.value)" class="v402-mm-textarea">${esc(state.pasteText)}</textarea>
              <div class="v40-row-wrap">
                <button type="button" onclick="MINDMAP_MODULE.generateFromPaste()" class="v402-mm-btn-primary">Generate Mind Map</button>
                <button type="button" onclick="MINDMAP_MODULE.loadSample()" class="v402-mm-btn-ghost">Load DKA Sample</button>
              </div>
            </div>
          `}
        </div>

        <!-- Toolbar -->
        <div class="v402-mm-toolbar">
          <div class="v402-mm-seg" role="group" aria-label="View mode">
            <button type="button" onclick="MINDMAP_MODULE.setDisplayMode('tree')" class="v402-mm-seg-btn ${state.displayMode === 'tree' ? 'is-active' : ''}">Tree</button>
            <button type="button" onclick="MINDMAP_MODULE.setDisplayMode('outline')" class="v402-mm-seg-btn ${state.displayMode === 'outline' ? 'is-active' : ''}">Outline</button>
          </div>
          <div class="v40-row-wrap">
            <button type="button" onclick="MINDMAP_MODULE.expandAll()" class="v402-mm-btn-ghost">Expand All</button>
            <button type="button" onclick="MINDMAP_MODULE.collapseAll()" class="v402-mm-btn-ghost">Collapse All</button>
            <button type="button" onclick="MINDMAP_MODULE.copyOutline()" class="v402-mm-btn-ghost">Copy Outline</button>
            <button type="button" onclick="MINDMAP_MODULE.savePng()" class="v402-mm-btn-ghost">Save PNG</button>
          </div>
        </div>

        <!-- Color Legend -->
        <div class="v402-mm-legend">
          <span class="v402-mm-leg v402-mm-tone-red">● Red Flags / Emergency</span>
          <span class="v402-mm-leg v402-mm-tone-amber">● Caution / Monitor</span>
          <span class="v402-mm-leg v402-mm-tone-teal">● Management / Ix</span>
          <span class="v402-mm-leg v402-mm-tone-slate">● Overview / Core</span>
        </div>

        <!-- Rendered Mind Map -->
        <div class="v37-card v40-card-pad v402-mm-canvas">
          <div class="v402-mm-center">
            <div class="v402-mm-center-title">${esc(tree.title)}</div>
            ${state.currentSource ? `<div class="v402-mm-center-src">${esc(state.currentSource)} · ${tree.branches.length} branches</div>` : ''}
          </div>

          ${state.displayMode === 'tree' ? `
            <div class="v402-mm-tree">
              ${tree.branches.map(renderTreeBranch).join('')}
            </div>
          ` : `
            <div class="v402-mm-outline">
              ${tree.branches.map((b, i) => renderOutlineBranch(b, i)).join('')}
            </div>
          `}
        </div>
      </div>
    `;
  }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    } else {
      const root = typeof document !== 'undefined' && document.getElementById('viewRoot');
      if (root) root.innerHTML = renderView();
    }
  }

  function openFromNote(title, body, sourceLabel) {
    state.currentTitle = String(title || 'Clinical Note').trim();
    state.currentBody = String(body || '').trim() || state.currentTitle;
    state.currentSource = String(sourceLabel || 'Study Note').trim();
    state.activeTab = 'hub';
    state.collapsed = {};
    if (window.COCKPIT_V37 && typeof window.COCKPIT_V37.openView === 'function') {
      window.COCKPIT_V37.openView('mindmap');
    } else if (window.HUB && typeof window.HUB.navigate === 'function') {
      window.HUB.navigate('mindmap');
    } else {
      rerender();
    }
  }

  function openFromDom(title, selector, sourceLabel) {
    let body = '';
    if (typeof document !== 'undefined') {
      const el = selector ? document.querySelector(selector) : document.getElementById('viewRoot');
      if (el) body = el.innerHTML || el.textContent || '';
    }
    openFromNote(title || 'Study Note', body, sourceLabel || 'Study Library');
  }

  window.MINDMAP_MODULE = {
    renderView,
    parseNoteToTree,
    openFromNote,
    openFromDom,
    getViewMode() { return state.viewMode; },
    setViewMode(mode, silent) {
      state.viewMode = (mode === 'mindmap') ? 'mindmap' : 'classic';
      if (!silent) rerender();
    },
    setTab(t) { state.activeTab = (t === 'paste') ? 'paste' : 'hub'; rerender(); },
    setDisplayMode(m) { state.displayMode = (m === 'outline') ? 'outline' : 'tree'; rerender(); },
    setSearch(q) {
      state.searchQuery = String(q || '');
      const sel = typeof document !== 'undefined' && document.getElementById('mmHubNoteSelect');
      if (sel) {
        const notes = collectHubNotes();
        const flt = state.searchQuery.trim().toLowerCase();
        const filtered = flt ? notes.filter(n => (n.title + ' ' + n.source).toLowerCase().includes(flt)) : notes;
        sel.innerHTML = filtered.slice(0, 80).map(n => `<option value="${esc(n.key)}" ${n.key === state.selectedNoteKey ? 'selected' : ''}>${esc(n.title)} — ${esc(n.source)}</option>`).join('') || '<option value="">No matching hub notes</option>';
        return;
      }
      rerender();
    },
    selectHubNote(key) {
      const notes = collectHubNotes();
      const found = notes.find(n => n.key === key);
      if (!found) return;
      state.selectedNoteKey = found.key;
      state.currentTitle = found.title;
      state.currentSource = found.source;
      state.currentBody = found.body;
      state.collapsed = {};
      rerender();
    },
    setPasteField(k, v) { state[k] = String(v || ''); },
    generateFromPaste() {
      const titleEl = typeof document !== 'undefined' && document.getElementById('mmPasteTitle');
      const bodyEl = typeof document !== 'undefined' && document.getElementById('mmPasteBody');
      const t = (titleEl ? titleEl.value : state.pasteTitle).trim() || 'Custom Clinical Mind Map';
      const b = (bodyEl ? bodyEl.value : state.pasteText).trim();
      if (!b) {
        if (window.HUB && typeof window.HUB.toast === 'function') window.HUB.toast('Paste note text or bullet points first');
        return;
      }
      state.pasteTitle = t;
      state.pasteText = b;
      state.currentTitle = t;
      state.currentSource = 'Custom Pasted Note';
      state.currentBody = b;
      state.collapsed = {};
      rerender();
    },
    loadSample() {
      state.selectedNoteKey = 'sample:dka';
      state.currentTitle = DEFAULT_SAMPLE.title;
      state.currentSource = DEFAULT_SAMPLE.source;
      state.currentBody = DEFAULT_SAMPLE.body;
      state.pasteTitle = DEFAULT_SAMPLE.title;
      state.pasteText = DEFAULT_SAMPLE.body;
      state.collapsed = {};
      rerender();
    },
    toggleBranch(id) { state.collapsed[id] = !state.collapsed[id]; rerender(); },
    expandAll() { state.collapsed = {}; rerender(); },
    collapseAll() {
      const tree = parseNoteToTree(state.currentTitle, state.currentBody);
      state.collapsed = {};
      tree.branches.forEach(b => { state.collapsed[b.id] = true; });
      rerender();
    },
    copyOutline() {
      const tree = parseNoteToTree(state.currentTitle, state.currentBody);
      const txt = treeToOutlineText(tree);
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => {
          if (window.HUB && typeof window.HUB.toast === 'function') window.HUB.toast('Outline copied to clipboard');
        }).catch(() => {});
      }
      return txt;
    },
    savePng() {
      const tree = parseNoteToTree(state.currentTitle, state.currentBody);
      exportPng(tree);
    }
  };
})();
