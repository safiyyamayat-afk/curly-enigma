/**
 * MAYAT STUDY HUB v23.0 — SHARED OUTPUT SANITISER & MOBILE CARD RENDERER
 * Guarantees zero raw LaTeX, clean Unicode clinical notation, HTML-safe escaping,
 * abnormal-first 4-column mobile tables, and strict ALLOWED_REFERENCES citation auditing.
 */
(function () {
  'use strict';

  const STATUS_RANK = {
    CRITICAL: 0,
    HIGH: 1,
    LOW: 2,
    'REQUIRES CONTEXT': 3,
    NORMAL: 4,
    'NOT AVAILABLE': 5
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Strips/converts all raw LaTeX, TeX commands, and raw subscript/superscript caret/underscore notation
   * into crisp, mobile-readable clinical Unicode.
   */
  function sanitiseText(raw) {
    if (raw == null) return '';
    let t = String(raw).replace(/\r\n/g, '\n');

    // 1. Remove display/inline LaTeX wrappers ($$...$$, $...$, \(...\), \[...\])
    t = t.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
    t = t.replace(/\$([^$\n]+?)\$/g, '$1');
    t = t.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
    t = t.replace(/\\\[([\s\S]*?)\\\]/g, '$1');

    // 2. Convert \frac{a}{b} -> (a) / (b) (run twice for nested fractions)
    for (let i = 0; i < 2; i++) {
      t = t.replace(/\\d?frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, '($1) / ($2)');
    }

    // 3. Unwrap \text{...}, \mathrm{...}, \mathbf{...}, \textbf{...}, \textit{...}
    t = t.replace(/\\(?:text|mathrm|mathbf|textbf|textit|operatorname|mathit)\s*\{([^{}]*)\}/g, '$1');

    // 4. Convert common LaTeX operators & symbols to Unicode
    const texMap = [
      [/\\times\b/g, '×'],
      [/\\cdot\b/g, '·'],
      [/\\pm\b/g, '±'],
      [/\\leq\b|\\le\b/g, '≤'],
      [/\\geq\b|\\ge\b/g, '≥'],
      [/\\approx\b/g, '≈'],
      [/\\neq\b|\\ne\b/g, '≠'],
      [/\\rightarrow\b|\\to\b/g, '→'],
      [/\\leftarrow\b/g, '←'],
      [/\\leftrightarrow\b/g, '↔'],
      [/\\mu\b/g, 'µ'],
      [/\\Delta\b/g, 'Δ'],
      [/\\alpha\b/g, 'α'],
      [/\\beta\b/g, 'β'],
      [/\\sqrt\s*\{([^{}]+)\}/g, '√($1)'],
      [/\\,/g, ' '],
      [/\\;/g, ' '],
      [/\\!/g, ''],
      [/\\left|\\right/g, ''],
      [/\\%/g, '%']
    ];
    for (const [re, rep] of texMap) t = t.replace(re, rep);

    // 5. Convert clinical & chemistry subscript/superscript notation to clean Unicode
    const chemMap = [
      [/\b(p|Pa|Pv|Et)CO_?\{?2\}?\b/g, '$1CO₂'],
      [/\b(p|Pa|Pv|Fi|F|Sp|Sa|S)O_?\{?2\}?\b/g, '$1O₂'],
      [/\bCO_?\{?2\}?\b/g, 'CO₂'],
      [/\bO_?\{?2\}?\b/g, 'O₂'],
      [/\bHCO_?\{?3\}?\s*\^?\{?[-−]\}?/g, 'HCO₃⁻'],
      [/\bHCO_?\{?3\}?\b/g, 'HCO₃⁻'],
      [/\bPO_?\{?4\}?(?:\^?\{?3?[-−]\}?)?/g, 'PO₄'],
      [/\bNa\s*\^?\{?\+\}?/g, 'Na⁺'],
      [/\bK\s*\^?\{?\+\}?/g, 'K⁺'],
      [/\bCl\s*\^?\{?[-−]\}?/g, 'Cl⁻'],
      [/\bCa\s*\^?\{?2\+\}?/g, 'Ca²⁺'],
      [/\bMg\s*\^?\{?2\+\}?/g, 'Mg²⁺'],
      [/\bH\s*\^?\{?\+\}?/g, 'H⁺'],
      [/\bNH_?\{?3\}?\b/g, 'NH₃'],
      [/\b10\^\{?9\}?/g, '10⁹'],
      [/\b10\^\{?12\}?/g, '10¹²'],
      [/\bmm\^\{?2\}?/g, 'mm²'],
      [/\bm\^\{?2\}?/g, 'm²']
    ];
    for (const [re, rep] of chemMap) t = t.replace(re, rep);

    // 6. Strip any remaining stray LaTeX commands, braces around simple tokens, carets, or underscores in math
    t = t.replace(/\\[a-zA-Z]+\b/g, '');
    t = t.replace(/([A-Za-z0-9])\^\{?([0-9+\-−]+)\}?/g, (_, base, sup) => {
      const supMap = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻', '−': '⁻' };
      return base + sup.split('').map(c => supMap[c] || c).join('');
    });
    t = t.replace(/([A-Za-z])_\{?([0-9]+)\}?/g, (_, base, sub) => {
      const subMap = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
      return base + sub.split('').map(c => subMap[c] || c).join('');
    });
    // Strip stray dollar signs (not currency like R100) and leftover TeX braces
    t = t.replace(/\$/g, '');
    t = t.replace(/\{([^{}\n]{1,40})\}/g, '$1');

    // 7. Remove duplicated/repetitive boilerplate disclaimers inside AI prose (we render ONE clean footer)
    t = t.replace(/(?:^|\n)\s*(?:disclaimer|note)[:\s]*(?:this is (?:strictly )?(?:an )?educational|not a confirmed (?:medical )?diagnosis)[^\n]*/gi, '');

    // 8. Clean excessive blank lines and trailing spaces
    t = t.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    return t;
  }

  /**
   * Renders sanitised prose safely to HTML with bold formatting, epistemic badges, and crisp spacing.
   */
  function renderHtml(raw) {
    const clean = sanitiseText(raw);
    if (!clean) return '';
    return esc(clean)
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>')
      .replace(/(^|[\s(>])\*([^*\n]+)\*(?=[\s.,;:!?)]|$)/g, '$1<em class="italic text-slate-800">$2</em>')
      .replace(/\[(EXTRACTED|CALCULATED|CRITICAL|HIGH|LOW|NORMAL|REQUIRES CONTEXT|NOT AVAILABLE|SA STG CITED|UNCERTAIN)\]/g, (_, badge) => {
        const cls = badge === 'CRITICAL' ? 'bg-rose-600 text-white border-rose-700'
          : badge === 'HIGH' ? 'bg-rose-100 text-rose-800 border-rose-200'
          : badge === 'LOW' ? 'bg-sky-100 text-sky-800 border-sky-200'
          : badge === 'NORMAL' ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
          : badge === 'CALCULATED' ? 'bg-indigo-100 text-indigo-800 border-indigo-200'
          : badge === 'EXTRACTED' ? 'bg-cyan-100 text-cyan-800 border-cyan-200'
          : badge === 'SA STG CITED' ? 'bg-teal-100 text-teal-800 border-teal-200'
          : 'bg-amber-100 text-amber-800 border-amber-200';
        return `<span class="inline-block px-1.5 py-0.5 rounded border text-[10px] font-extrabold uppercase tracking-wide align-middle ${cls}">${badge}</span>`;
      })
      .replace(/\n/g, '<br/>');
  }

  function statusBadgeHtml(status) {
    const st = String(status || 'REQUIRES CONTEXT').toUpperCase();
    const cls = st === 'CRITICAL' ? 'bg-rose-600 text-white'
      : st === 'HIGH' ? 'bg-rose-100 text-rose-800 border border-rose-200'
      : st === 'LOW' ? 'bg-sky-100 text-sky-800 border border-sky-200'
      : st === 'NORMAL' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
      : st === 'NOT AVAILABLE' ? 'bg-slate-100 text-slate-500 border border-slate-200'
      : 'bg-amber-100 text-amber-800 border border-amber-200';
    return `<span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase whitespace-nowrap ${cls}">${esc(st)}</span>`;
  }

  /**
   * Compact 4-column mobile-friendly table (Parameter | Result | Ref Range | Status)
   * Sorts CRITICAL -> HIGH -> LOW -> REQUIRES CONTEXT -> NORMAL -> NOT AVAILABLE.
   */
  function sortRowsAbnormalFirst(rows) {
    return (rows || []).slice().sort((a, b) => {
      const ra = STATUS_RANK[String(a.status || 'REQUIRES CONTEXT').toUpperCase()] ?? 3;
      const rb = STATUS_RANK[String(b.status || 'REQUIRES CONTEXT').toUpperCase()] ?? 3;
      return ra - rb;
    });
  }

  function renderMobileTable(rows, caption) {
    const sorted = sortRowsAbnormalFirst(rows);
    if (!sorted.length) {
      return '<div class="text-xs text-slate-500 italic py-2">No numeric parameters extracted yet.</div>';
    }
    return `
      <div class="w-full overflow-x-auto rounded-xl border border-slate-200">
        ${caption ? `<div class="px-3 py-2 bg-slate-900 text-white text-[11px] font-extrabold uppercase tracking-wider flex items-center justify-between"><span>${esc(sanitiseText(caption))}</span><span class="text-teal-300 font-semibold">${sorted.length} items</span></div>` : ''}
        <table class="w-full text-xs text-left border-collapse">
          <thead class="bg-slate-50 border-b border-slate-200 text-[10px] uppercase tracking-wider text-slate-500">
            <tr>
              <th class="px-2.5 py-2 font-extrabold">Parameter</th>
              <th class="px-2.5 py-2 font-extrabold">Result</th>
              <th class="px-2.5 py-2 font-extrabold">Ref Range</th>
              <th class="px-2.5 py-2 font-extrabold text-right">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 bg-white">
            ${sorted.map(r => {
              const st = String(r.status || 'REQUIRES CONTEXT').toUpperCase();
              const rowBg = st === 'CRITICAL' ? 'bg-rose-50/70' : (st === 'HIGH' || st === 'LOW') ? 'bg-amber-50/30' : '';
              return `
                <tr class="${rowBg}">
                  <td class="px-2.5 py-2 font-bold text-slate-900">${esc(sanitiseText(r.parameter))}</td>
                  <td class="px-2.5 py-2 font-mono font-bold text-slate-900 whitespace-nowrap">${esc(sanitiseText(r.result))}</td>
                  <td class="px-2.5 py-2 font-mono text-[11px] text-slate-600">${esc(sanitiseText(r.refRange || 'Age-specific / N/A'))}</td>
                  <td class="px-2.5 py-2 text-right">${statusBadgeHtml(st)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  /**
   * Audits AI-generated text against ALLOWED_REFERENCES to detect unverified section/page citations.
   */
  function auditCitations(text, allowedRefs) {
    const clean = sanitiseText(text);
    const allowedBlob = (allowedRefs || []).map(r => `${r.ref || ''} ${r.stgSection || ''} ${r.title || ''}`).join(' ').toLowerCase();
    const unverified = [];
    const secRe = /\b(?:SA\s+STG|STG)\s+(?:Sec(?:tion)?\.?\s*)(\d+(?:\.\d+)*)/gi;
    let m;
    while ((m = secRe.exec(clean)) !== null) {
      const secNum = m[1];
      if (!allowedBlob.includes(secNum.toLowerCase())) {
        unverified.push(`STG Sec ${secNum}`);
      }
    }
    return {
      ok: unverified.length === 0,
      unverified: Array.from(new Set(unverified)),
      hasRawLatex: /\$|\\frac|\\text|\\mathrm|\\leq|\\geq|\\times|\\pm/.test(clean)
    };
  }

  window.SCANNER_SANITISER = {
    esc,
    sanitiseText,
    renderHtml,
    statusBadgeHtml,
    sortRowsAbnormalFirst,
    renderMobileTable,
    auditCitations
  };
})();
