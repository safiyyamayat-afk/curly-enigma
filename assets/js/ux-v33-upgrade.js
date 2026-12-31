/* Mayat Study Hub v33.0 — Smoothness, Night-Shift Dark Mode, Ward Focus, Unified CHBAH MCQs & Keyboard Shortcuts */
(function () {
  'use strict';

  const LS_NIGHT = 'mayat_night_mode_v1';
  const LS_WARD_FOCUS = 'mayat_ward_focus_v1';

  // Top 9 Bedside Essentials (preserves How to Approach #1 and Neonatology #2 at top of sidebar)
  const WARD_CORE_VIEWS = new Set([
    'bedside-manual',
    'neonatal-workbench',
    'chbah-2024',
    'dosing-calculator',
    'fluids-dka',
    'apls',
    'blood-gas',
    'stg-eml',
    'crash-card'
  ]);

  function isNight() {
    try { return localStorage.getItem(LS_NIGHT) === '1'; } catch (_) { return false; }
  }

  function isWardFocus() {
    try { return localStorage.getItem(LS_WARD_FOCUS) === '1'; } catch (_) { return false; }
  }

  function applyNightMode(on) {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('night-shift', !!on);
    const btn = document.getElementById('uxNightToggleBtn');
    if (btn) btn.innerHTML = on ? '☀️ Day' : '🌙 Night';
  }

  function applyWardFocus(on) {
    if (typeof document === 'undefined') return;
    document.body.classList.toggle('ward-focus-mode', !!on);
    const nav = document.getElementById('mainNav');
    if (nav) {
      nav.querySelectorAll('button[data-view]').forEach(b => {
        if (WARD_CORE_VIEWS.has(b.getAttribute('data-view'))) {
          b.setAttribute('data-ward-core', 'true');
        }
      });
    }
    const btn = document.getElementById('uxWardFocusBtn');
    if (btn) {
      btn.innerHTML = on ? '📚 Full Hub (55)' : '🏥 Ward Focus (9)';
      btn.className = on
        ? 'px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-[11px] transition'
        : 'px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-200 font-bold text-[11px] transition';
    }
  }

  // Merge all 40 balanced CHBAH 2024 MCQs into HUB_DB.questions so Exam Lab & Weak Spots include them seamlessly
  function mergeChbahMcqsIntoHubDb() {
    if (!window.HUB_DB || !Array.isArray(window.HUB_DB.questions)) return 0;
    if (!window.HUB_CHBAH_2024 || !Array.isArray(window.HUB_CHBAH_2024.mcqs)) return 0;
    const existing = new Set(window.HUB_DB.questions.map(q => q.id));
    let added = 0;
    window.HUB_CHBAH_2024.mcqs.forEach((m, idx) => {
      if (existing.has(m.id)) return;
      const optsArr = ['A', 'B', 'C', 'D'].map(k => ({
        key: k,
        text: m.options[k],
        is_correct: k === m.correct_key,
        explanation: k === m.correct_key ? m.explanation_correct : (m.distractor_rationales[k] || '')
      }));
      const pageMatch = String(m.source_tag || '').match(/\bpp?\.?\s*(\d+)/i);
      window.HUB_DB.questions.push({
        id: m.id,
        specialty_id: m.specialty_id,
        subspecialty: m.secondary_label,
        section: `CHBAH 2024 — ${m.secondary_label}`,
        source_document: m.source_tag,
        source_question_number: idx + 1,
        source_page: pageMatch ? parseInt(pageMatch[1], 10) : 1,
        stem: m.stem,
        options: optsArr,
        correct_key: m.correct_key,
        explanation_correct: `${m.explanation_correct} (${m.source_tag})`,
        images: [],
        review_flags: [],
        origin: 'chbah-2024'
      });
      existing.add(m.id);
      added++;
    });
    if (window.HUB_RADIOLOGY_V35 && Array.isArray(window.HUB_RADIOLOGY_V35.mcqs)) {
      window.HUB_RADIOLOGY_V35.mcqs.forEach(q => {
        if (existing.has(q.id)) return;
        window.HUB_DB.questions.push(q);
        existing.add(q.id);
        added++;
      });
    }
    // Tag existing/current questions as Practice Questions
    window.HUB_DB.questions.forEach(q => {
      if (!q.question_tier) q.question_tier = (q.origin === 'fc-paed-part2-intense-v35.5' || q.origin === 'fc-paed-part2-visual-300-v35.6') ? 'exam_prep' : 'practice';
    });
    if (window.HUB_FC_PAED_PART2_INTENSE && Array.isArray(window.HUB_FC_PAED_PART2_INTENSE.mcqs)) {
      window.HUB_FC_PAED_PART2_INTENSE.mcqs.forEach(q => {
        q.question_tier = 'exam_prep';
        if (existing.has(q.id)) return;
        window.HUB_DB.questions.push(q);
        existing.add(q.id);
        added++;
      });
    }
    if (window.HUB_STUDY_NOTES_V356 && Array.isArray(window.HUB_STUDY_NOTES_V356) && Array.isArray(window.HUB_DB.study_notes)) {
      const existingNotes = new Set(window.HUB_DB.study_notes.map(n => n.id));
      window.HUB_STUDY_NOTES_V356.forEach(n => {
        if (existingNotes.has(n.id)) return;
        window.HUB_DB.study_notes.push(n);
        existingNotes.add(n.id);
      });
    }
    // Fisher-Yates randomise merged questions so new Exam Prep and current Practice questions are interleaved
    if (added > 0 && !window.HUB_DB._shuffledV355) {
      const arr = window.HUB_DB.questions;
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
      }
      window.HUB_DB._shuffledV355 = true;
    }
    if (added > 0 && window.HUB_DB.meta) {
      window.HUB_DB.meta.total_mcqs = window.HUB_DB.questions.length;
      window.HUB_DB.meta.total_questions = window.HUB_DB.questions.length;
    }
    return added;
  }

  function injectHeaderControls() {
    if (typeof document === 'undefined') return;
    const profileBtn = document.getElementById('userProfilePill');
    if (!profileBtn || document.getElementById('uxNightToggleBtn')) return;
    const parent = profileBtn.parentElement;
    if (!parent) return;

    const wardBtn = document.createElement('button');
    wardBtn.type = 'button';
    wardBtn.id = 'uxWardFocusBtn';
    wardBtn.title = 'Toggle between Top 9 Bedside Essentials and all 55 views (Shift+W)';
    wardBtn.onclick = () => window.UX_V33.toggleWardFocus();

    const nightBtn = document.createElement('button');
    nightBtn.type = 'button';
    nightBtn.id = 'uxNightToggleBtn';
    nightBtn.title = 'Toggle Night-Shift Dark Mode (Shift+N)';
    nightBtn.className = 'px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-200 font-bold text-[11px] transition';
    nightBtn.onclick = () => window.UX_V33.toggleNightMode();

    const helpBtn = document.createElement('button');
    helpBtn.type = 'button';
    helpBtn.id = 'uxShortcutsBtn';
    helpBtn.title = 'Keyboard Shortcuts (?)';
    helpBtn.className = 'hidden sm:inline-flex px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-[11px] border border-slate-300';
    helpBtn.textContent = '⌨️ ?';
    helpBtn.onclick = () => window.UX_V33.showShortcutsModal();

    parent.insertBefore(wardBtn, profileBtn);
    parent.insertBefore(nightBtn, profileBtn);
    parent.insertBefore(helpBtn, profileBtn);

    applyNightMode(isNight());
    applyWardFocus(isWardFocus());
  }

  function showShortcutsModal() {
    if (typeof document === 'undefined') return;
    const existing = document.getElementById('uxShortcutsModal');
    if (existing) { existing.remove(); return; }
    const m = document.createElement('div');
    m.id = 'uxShortcutsModal';
    m.className = 'fixed inset-0 z-[96] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4';
    m.onclick = (e) => { if (e.target === m) m.remove(); };
    m.innerHTML = `
      <div class="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl p-5 space-y-3 text-xs">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-extrabold text-slate-900">⌨️ Quick Keyboard Shortcuts (v33.0)</h3>
          <button type="button" onclick="document.getElementById('uxShortcutsModal')?.remove()" class="px-2 py-1 rounded-lg bg-slate-100 font-extrabold">✕</button>
        </div>
        <div class="space-y-2 text-slate-700">
          <div class="flex justify-between p-2 rounded-lg bg-slate-50"><span>Focus Global Search</span><kbd class="px-2 py-0.5 rounded bg-slate-900 text-white font-mono">/</kbd></div>
          <div class="flex justify-between p-2 rounded-lg bg-slate-50"><span>Toggle Night-Shift Dark Mode</span><kbd class="px-2 py-0.5 rounded bg-slate-900 text-white font-mono">Shift + N</kbd></div>
          <div class="flex justify-between p-2 rounded-lg bg-slate-50"><span>Toggle Ward Focus (Top 9 Tools)</span><kbd class="px-2 py-0.5 rounded bg-slate-900 text-white font-mono">Shift + W</kbd></div>
          <div class="flex justify-between p-2 rounded-lg bg-slate-50"><span>CHBAH Flashcards: Prev / Next / Flip</span><kbd class="px-2 py-0.5 rounded bg-slate-900 text-white font-mono">← / → / Space</kbd></div>
          <div class="flex justify-between p-2 rounded-lg bg-slate-50"><span>Close Any Modal</span><kbd class="px-2 py-0.5 rounded bg-slate-900 text-white font-mono">Esc</kbd></div>
        </div>
      </div>
    `;
    document.body.appendChild(m);
  }

  function bindKeyboardShortcuts() {
    if (typeof document === 'undefined') return;
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable);

      if (e.key === 'Escape') {
        ['uxShortcutsModal', 'refInspectModal', 'smartSearchLabModal'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.remove();
        });
        const imgM = document.getElementById('imgModal');
        if (imgM && !imgM.classList.contains('hidden')) imgM.classList.add('hidden');
        return;
      }

      if (typing) return;

      if (e.key === '/') {
        const search = document.querySelector('input[type="search"], #globalSearchInput, #smartSearchInput');
        if (search) { e.preventDefault(); search.focus(); }
      } else if (e.shiftKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        window.UX_V33.toggleNightMode();
      } else if (e.shiftKey && e.key.toLowerCase() === 'w') {
        e.preventDefault();
        window.UX_V33.toggleWardFocus();
      } else if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        showShortcutsModal();
      } else if (document.getElementById('chbahModuleRoot') && window.CHBAH_MODULE) {
        if (e.key === 'ArrowRight') window.CHBAH_MODULE.stepFc(1);
        else if (e.key === 'ArrowLeft') window.CHBAH_MODULE.stepFc(-1);
        else if (e.key === ' ' && document.getElementById('chbahModuleRoot').innerText.includes('Active-Recall Flashcard Deck')) {
          e.preventDefault();
          window.CHBAH_MODULE.flipFc();
        }
      }
    });
  }

  function boot() {
    mergeChbahMcqsIntoHubDb();
    injectHeaderControls();
    bindKeyboardShortcuts();
  }

  window.UX_V33 = {
    boot,
    mergeChbahMcqsIntoHubDb,
    toggleNightMode() {
      const next = !isNight();
      try { localStorage.setItem(LS_NIGHT, next ? '1' : '0'); } catch (_) {}
      applyNightMode(next);
    },
    toggleWardFocus() {
      const next = !isWardFocus();
      try { localStorage.setItem(LS_WARD_FOCUS, next ? '1' : '0'); } catch (_) {}
      applyWardFocus(next);
    },
    showShortcutsModal
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  }
})();
