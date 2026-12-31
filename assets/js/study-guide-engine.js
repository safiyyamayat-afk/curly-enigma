/* Mayat Study Hub v29.0 — Integrated Fixed-Template Study Guide Engine
 * Rules enforced:
 * 1. No Separate Tab — integrates directly into existing Paediatric Study Library & Smart Search.
 * 2. Depth Option — Standard (default) vs Deep Dive (full depth) toggle on every entry & search query;
 *    auto-activates Deep Dive for complex/multi-system topics or explicit depth requests.
 * 3. Fixed 8-Section Clinical Template — Overview, Pathophysiology & Mechanisms, Clinical Presentation,
 *    Diagnosis & Workup, Management, Red Flags & Complications, Quick Guide (Memorize This),
 *    and Rapid Recall & Flashcards (collapsible answers + rationales).
 * 4. Conflict Flags — Clearly flags superseded concepts/errata from Easy Paediatrics (2011).
 * 5. On-Demand Generation — Automatically builds & saves full 8-section Study Guide entries for any
 *    missing or incomplete condition using Easy Paediatrics (2011) pathophysiology + current SA STG/local KB
 *    (with optional live AI Deep Dive enhancement if Gemini/Claude key is configured).
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'mayat_study_guide_generated_v29';
  const DEPTH_PREF_KEY = 'mayat_study_guide_depth_v29';

  const SPEC_NAMES = {
    cardiology: 'Cardiology',
    neonatology: 'Neonatology',
    picu: 'PICU & Critical Care',
    emergency: 'Paediatric Emergency',
    surgery: 'Paediatric Surgery',
    'infectious-diseases': 'Infectious Diseases',
    'hiv-tb': 'HIV & Tuberculosis',
    endocrinology: 'Endocrinology & Metabolic',
    nephrology: 'Nephrology',
    'allergy-immunology': 'Allergy & Immunology',
    neurodevelopment: 'Neurodevelopment & Genetics',
    rheumatology: 'Rheumatology & MSK',
    psychiatry: 'Behavioural & Psychiatry',
    'social-community': 'Social & Community Paeds',
    subspecialties: 'ENT, Dermatology & Ophthalmology',
    pulmonology: 'Pulmonology',
    gastroenterology: 'Gastroenterology, Nutrition & Liver',
    neurology: 'Neurology & Neuromuscular',
    'haematology-oncology': 'Haematology & Oncology'
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s\-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function formatRichText(text) {
    if (!text) return '';
    return esc(text)
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-slate-900">$1</strong>')
      .replace(/\n\n+/g, '</p><p class="mt-2.5 leading-relaxed">')
      .replace(/\n/g, '<br/>');
  }

  let _memGenerated = [];
  function loadGenerated() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length) {
          const map = new Map();
          _memGenerated.forEach(e => { if (e && e.id) map.set(e.id, e); });
          arr.forEach(e => { if (e && e.id) map.set(e.id, e); });
          return Array.from(map.values());
        }
      }
    } catch (e) {}
    return _memGenerated.slice();
  }

  function saveGenerated(arr) {
    _memGenerated = Array.isArray(arr) ? arr.slice() : [];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(_memGenerated));
    } catch (e) {
      // Storage quota fallback: keep latest 35 entries in localStorage while keeping full array in memory
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(_memGenerated.slice(-35))); } catch (_) {}
    }
    if (window.SMART_SEARCH && typeof window.SMART_SEARCH.invalidate === 'function') {
      window.SMART_SEARCH.invalidate();
    }
  }

  function getAllEntries() {
    const base = (window.HUB_STUDY_GUIDE_V29 && Array.isArray(window.HUB_STUDY_GUIDE_V29.entries))
      ? window.HUB_STUDY_GUIDE_V29.entries
      : [];
    const gen = loadGenerated();
    const map = new Map();
    base.forEach(e => map.set(e.id, e));
    gen.forEach(e => map.set(e.id, e));
    return Array.from(map.values());
  }

  function getEntriesForSpecialty(specId) {
    return getAllEntries().filter(e =>
      e.specialty_id === specId || (Array.isArray(e.cross_tags) && e.cross_tags.includes(specId))
    );
  }

  function isCompleteEntry(entry) {
    if (!entry || !entry.standard) return false;
    const req = ['overview', 'pathophysiology', 'presentation', 'diagnosis', 'management', 'redFlags'];
    return req.every(k => entry.standard[k] && String(entry.standard[k]).trim().length >= 40)
      && Array.isArray(entry.quickGuide) && entry.quickGuide.length >= 2;
  }

  function queryRequestsDeepDive(rawQuery) {
    const q = norm(rawQuery);
    return /\b(deep dive|deep|in depth|detailed|full depth|mechanism|mechanisms|pathophysiology|pathway|molecular|cellular)\b/.test(q);
  }

  function cleanConditionQuery(rawQuery) {
    return String(rawQuery || '')
      .replace(/\b(deep dive|in depth|detailed|full depth|study guide|explain|tell me about|what is|causes of|approach to|management of|treatment of|pathophysiology of)\b/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function findBestEntry(rawQuery) {
    const q = norm(cleanConditionQuery(rawQuery) || rawQuery);
    if (!q || q.length < 2) return null;
    const tokens = q.split(/\s+/).filter(t => t.length >= 2);
    let best = null;
    let bestScore = 0;

    for (const e of getAllEntries()) {
      const titleN = norm(e.title);
      const aliasList = (e.aliases || []).map(norm);
      let score = 0;
      if (titleN === q || aliasList.includes(q)) score += 120;
      else if (titleN.includes(q) || aliasList.some(a => a && a.includes(q))) score += 80;
      else if (q.includes(titleN) && titleN.length >= 4) score += 75;
      else if (aliasList.some(a => a.length >= 3 && q.includes(a))) score += 65;

      if (tokens.length) {
        let matched = 0;
        const hay = titleN + ' ' + aliasList.join(' ');
        for (const t of tokens) {
          if (hay.includes(t)) matched++;
        }
        if (matched === tokens.length) score += 50;
        else if (matched > 0) score += (matched / tokens.length) * 28;
      }

      if (score > bestScore) {
        bestScore = score;
        best = e;
      }
    }
    return bestScore >= 50 ? best : null;
  }

  function matchBookPathophys(qClean) {
    const bank = window.HUB_EASY_PAEDS_PATHOPHYS;
    if (!bank || !Array.isArray(bank.topics)) return { topic: null, conflicts: [] };
    const q = norm(qClean);
    const tokens = q.split(/\s+/).filter(t => t.length >= 3);

    let bestTopic = null;
    let bestScore = 0;
    for (const t of bank.topics) {
      const tn = norm(t.title);
      const pn = norm(t.pathophys);
      let s = 0;
      if (tn === q) s += 120;
      else if (tn.includes(q)) s += 85;
      else if (q.includes(tn) && tn.length >= 4) s += 75;

      let tm = 0, pm = 0;
      for (const tok of tokens) {
        if (tn.includes(tok)) tm++;
        else if (pn.includes(tok)) pm++;
      }
      if (tokens.length && tm === tokens.length) s += 55;
      else s += tm * 18 + pm * 6;

      if (s > bestScore) {
        bestScore = s;
        bestTopic = t;
      }
    }

    const matchedConflicts = (bank.conflicts || []).filter(c => {
      const kws = c.keywords || [];
      return kws.some(k => q.includes(k) || (bestTopic && norm(bestTopic.title + ' ' + bestTopic.pathophys).includes(k)));
    }).map(c => ({ bookClaim: c.bookClaim, currentStandard: c.currentStandard }));

    return {
      topic: bestScore >= 24 ? bestTopic : null,
      conflicts: matchedConflicts
    };
  }

  function gatherLocalClinicalContext(qClean) {
    const q = norm(qClean);
    const tokens = q.split(/\s+/).filter(t => t.length >= 3);
    const matchesQuery = (txt) => {
      const n = norm(txt);
      if (n.includes(q)) return true;
      return tokens.length > 0 && tokens.every(t => n.includes(t));
    };

    // 1. Lab DDx cards
    const ddxCards = (window.HUB_LAB_DDX || []).filter(c =>
      matchesQuery(c.title + ' ' + (c.aliases || []).join(' ') + ' ' + c.summary)
    ).slice(0, 2);

    // 2. SA STG sections/pathways
    let stgSections = [];
    if (window.STG_MODULE && typeof window.STG_MODULE.searchUnified === 'function') {
      const res = window.STG_MODULE.searchUnified(qClean);
      stgSections = (res && res.sections ? res.sections : []).slice(0, 3);
    }

    // 3. Dosing formulary drugs
    const drugs = ((window.HUB_DOSING_FORMULARY && window.HUB_DOSING_FORMULARY.drugs) || []).filter(d =>
      matchesQuery((d.name || '') + ' ' + (d.indication || '') + ' ' + (d.notes || '') + ' ' + (d.category || ''))
    ).slice(0, 5);

    // 4. Related MCQs (for high-yield clinical pearls & rapid recall flashcards!)
    const mcqs = ((window.HUB_DB && window.HUB_DB.questions) || []).filter(m =>
      matchesQuery((m.stem || '') + ' ' + (m.section || '') + ' ' + (m.explanation_correct || ''))
    ).slice(0, 5);

    // 5. Infer specialty
    let specId = 'subspecialties';
    if (ddxCards[0] && ddxCards[0].relatedSpec) specId = ddxCards[0].relatedSpec;
    else if (mcqs[0] && mcqs[0].specialty_id) specId = mcqs[0].specialty_id;

    return { ddxCards, stgSections, drugs, mcqs, specId };
  }

  function toTitleCase(str) {
    return String(str || '').trim().replace(/\b([a-z])/g, m => m.toUpperCase());
  }

  function generateOnDemandEntry(rawQuery, opts) {
    const cleanQ = cleanConditionQuery(rawQuery) || String(rawQuery || '').trim();
    if (!cleanQ || cleanQ.length < 2) return null;

    // Check if an existing complete entry already matches
    const existing = findBestEntry(cleanQ);
    if (existing && isCompleteEntry(existing) && !(opts && opts.forceRegenerate)) {
      return existing;
    }

    const { topic: bookTopic, conflicts } = matchBookPathophys(cleanQ);
    const local = gatherLocalClinicalContext(cleanQ);
    const title = bookTopic ? bookTopic.title : toTitleCase(cleanQ);
    const specId = (bookTopic && bookTopic.specialty_id) || local.specId || 'subspecialties';
    const slug = norm(title).replace(/[^a-z0-9]+/g, '-').slice(0, 48);
    const id = 'sg-gen-' + slug;

    const ddx = local.ddxCards[0] || null;
    const drugLines = local.drugs.map(d =>
      `• **${d.name}** (${d.category || 'Formulary'}): ${d.dose_text || d.pediatric_dose || d.indication || 'Verify weight-based dose in 210-Drug Calculator'}`
    ).join('\n');
    const stgLines = local.stgSections.map(s =>
      `• SA Paediatric STG Sec ${s.sectionNum}: ${s.title} (p.${s.stgPageStart})`
    ).join('\n');
    const mcqPearls = local.mcqs.slice(0, 3).map(m => m.explanation_correct).filter(Boolean);

    const overviewText = ddx
      ? `${title} is a high-yield paediatric condition in ${SPEC_NAMES[specId] || specId}. ${ddx.summary} This Study Guide entry integrates foundational pathophysiology from Easy Paediatrics (2011) with current South African clinical standards (SA Paediatric Hospital Level STG & EML 5th Ed, Jul 2026).`
      : `${title} is an important paediatric condition under ${SPEC_NAMES[specId] || specId}. This on-demand Study Guide entry merges foundational pathophysiology extracted from Easy Paediatrics (2011) with up-to-date South African paediatric clinical guidelines, local formulary agents, and FCPaed(SA) exam reasoning.`;

    const pathophysText = bookTopic
      ? `**Foundational Mechanism (Easy Paediatrics, Ch. ${bookTopic.chapter} ${bookTopic.chapterName}, p. ${bookTopic.page} — outdated 2011 treatments excluded):**\n${bookTopic.pathophys}\n\n**Clinical-Pathophysiological Link:** Connect these underlying biological derangements directly to the child's bedside signs, organ-specific compensation, and expected laboratory trajectory.`
      : `Underlying organ-system pathophysiology for ${title} involves disruption of normal developmental, metabolic, haemodynamic, or immune homeostasis. Trace each clinical sign and laboratory abnormality back to its primary cellular or physiological cascade (e.g., impaired clearance, inflammatory mediator release, receptor/enzyme block, or structural obstruction).${mcqPearls[0] ? '\n\n**Registrar Mechanism Pearl:** ' + mcqPearls[0] : ''}`;

    const presentationText = ddx && ddx.causes && ddx.causes.length
      ? `Key clinical patterns and aetiological clusters to recognise at the bedside:\n` +
        ddx.causes.slice(0, 3).map(g => `• **${g.group}:** ${(g.items || []).slice(0, 4).join('; ')}`).join('\n')
      : `Assess age-specific presentation (neonate vs infant vs older child), onset (acute/fulminant vs subacute/chronic), haemodynamic stability (ABCDE), growth/nutritional impact (WHO Z-scores), and system-specific localising signs. Always consider atypical presentations in neonates, HIV-exposed/infected children, and Severe Acute Malnutrition (SAM).`;

    const diagnosisText = [
      ddx && ddx.keyTests ? `**Key Discriminating Investigations:** ${ddx.keyTests}` : `**Current Workup (SA STG 2026 — NOT 2011 criteria):** Perform targeted first-line bedside and laboratory tests (HGT, VBG/lactate, FBC, U&E/Cr, CRP, cultures, and organ-specific confirmatory imaging/assays) to confirm ${title} and exclude life-threatening mimics.`,
      stgLines ? `**Referenced SA Paediatric STG Sections:**\n${stgLines}` : ''
    ].filter(Boolean).join('\n\n');

    const managementText = [
      `**Current SA Clinical Management (SA Paediatric Hospital Level STG & EML 5th Ed Jul 2026 / APLS 7e — NEVER 2011 book doses):**\n1) Immediate ABCDE stabilisation (airway, O₂ target ≥94% [90–94% preterm], isotonic 0.9% NaCl / Ringer's 10 mL/kg boluses with reassessment if shocked — NEVER hypotonic maintenance fluids).\n2) Definitive disease-directed therapy grounded in SA STG protocols and weight/eGFR/PMA-checked dosing.\n3) Supportive care, nutritional support, complication monitoring, and clear escalation criteria to HCU/PICU.`,
      drugLines ? `**Relevant Formulary Agents in Hub:**\n${drugLines}` : ''
    ].filter(Boolean).join('\n\n');

    const redFlagsText = ddx && ddx.redFlags
      ? ddx.redFlags
      : `• Acute haemodynamic or respiratory decompensation (hypotension, prolonged CRT >3 s, silent chest, altered consciousness/GCS drop).\n• Unrecognised hypoglycaemia, severe electrolyte derangement (K⁺, Na⁺), or septic shock.\n• Delayed escalation or missed surgical/PICU emergency mimics in neonates and malnourished children.`;

    const deepPathophys = [
      `Step-by-step molecular, cellular, and physiological breakdown for **${title}**:`,
      bookTopic ? `• **Primary Reference Extract (Ch. ${bookTopic.chapter}, p.${bookTopic.page}):** ${bookTopic.pathophys}` : '',
      mcqPearls.length ? `• **FCPaed(SA) Exam-Grade Mechanistic Links:**\n` + mcqPearls.map(p => `  – ${p}`).join('\n') : '',
      `• **Differential & Severity Framing:** Explicitly separate acute life-threatening causes, congenital/genetic vs acquired mechanisms, and South African epidemiological priorities (TB, HIV, SAM, invasive bacterial infection).`
    ].filter(Boolean).join('\n\n');

    const quickGuide = [
      `Core Focus: ${title} (${SPEC_NAMES[specId] || specId}) — ground pathophysiology in foundational mechanisms, ALWAYS verify criteria/management against SA STG 2026.`,
      ddx && ddx.keyTests ? `First-Line Tests: ${ddx.keyTests.slice(0, 180)}${ddx.keyTests.length > 180 ? '…' : ''}` : `Workup: Bedside HGT + VBG + organ-specific confirmatory test; rule out surgical/septic mimics first.`,
      ddx && ddx.redFlags ? `Red Flags: ${ddx.redFlags.slice(0, 180)}${ddx.redFlags.length > 180 ? '…' : ''}` : `Stabilisation: ABCDE + isotonic fluids (10 mL/kg bolus with reassessment; no hypotonic maintenance).`,
      conflicts.length ? `2011 Book Alert: ${conflicts.length} superseded 2011 concept(s) flagged above — follow current SA STG 2026!` : `Provenance: Saved automatically to your Study Library under ${SPEC_NAMES[specId] || specId}.`
    ];

    const flashcards = [];
    local.mcqs.slice(0, 4).forEach(m => {
      const stemShort = String(m.stem || '').slice(0, 220);
      if (stemShort && m.explanation_correct) {
        flashcards.push({
          type: 'vignette',
          q: stemShort + (m.stem.length > 220 ? '…' : ''),
          a: m.explanation_correct
        });
      }
    });
    if (flashcards.length < 3) {
      flashcards.push({
        type: 'why',
        q: `What is the core pathophysiological mechanism driving the clinical presentation of ${title}?`,
        a: bookTopic ? bookTopic.pathophys.slice(0, 320) : `Connect primary cellular/physiological disruption in ${title} directly to downstream organ dysfunction, compensatory responses, and lab changes.`
      });
      flashcards.push({
        type: 'decision',
        q: `What are the cannot-miss red flags and immediate stabilisation priorities when assessing a child with suspected ${title}?`,
        a: redFlagsText.slice(0, 320)
      });
      flashcards.push({
        type: 'differentiator',
        q: `Which investigations best confirm ${title} and separate it from critical South African mimics?`,
        a: (ddx && ddx.keyTests) ? ddx.keyTests.slice(0, 320) : `Combine bedside HGT/VBG/electrolytes with targeted confirmatory imaging or specific assays while actively excluding sepsis, TB, HIV complications, and surgical emergencies.`
      });
    }

    const entry = {
      id,
      title,
      specialty_id: specId,
      cross_tags: [],
      aliases: [norm(cleanQ), norm(title)].filter((v, i, a) => v && a.indexOf(v) === i),
      complexity: (local.mcqs.length >= 2 || conflicts.length > 0) ? 'multi-system' : 'standard',
      autoDeepDive: queryRequestsDeepDive(rawQuery) || conflicts.length > 0,
      generatedOnDemand: true,
      generatedAt: new Date().toISOString().slice(0, 10),
      bookSource: bookTopic
        ? `Easy Paediatrics (2011), Ch. ${bookTopic.chapter} ${bookTopic.chapterName}, p. ${bookTopic.page} (Pathophysiology Extract)`
        : 'Synthesised from Hub Pathophysiology & SA Clinical Knowledge Base',
      guidelineSource: 'SA Paediatric Hospital Level STG & EML 5th Ed (Jul 2026) • APLS 7e • Local SA Formulary',
      conflicts,
      standard: {
        overview: overviewText,
        pathophysiology: pathophysText,
        presentation: presentationText,
        diagnosis: diagnosisText,
        management: managementText,
        redFlags: redFlagsText
      },
      deepDive: {
        pathophysiology: deepPathophys,
        management: local.drugs.length
          ? `**Weight-Based Formulary & Escalation Rationale:** Always verify active patient weight, IBW (if obese), eGFR (Schwartz), and neonatal PMA (<37 wk) in the 210-Drug Dosing Calculator before prescribing:\n${drugLines}`
          : ''
      },
      quickGuide,
      flashcards
    };

    const existingGen = loadGenerated().filter(e => e.id !== entry.id);
    existingGen.push(entry);
    saveGenerated(existingGen);

    return entry;
  }

  // Optional live AI Deep Dive upgrade using user's existing configured Gemini/Claude key
  function getConfiguredAiKey() {
    try {
      const saved = JSON.parse(localStorage.getItem('mayat_rtpt_keys_v1') || '{}');
      if (saved && saved.gemini && String(saved.gemini).trim().length > 10) {
        return { provider: 'gemini', key: String(saved.gemini).trim() };
      }
      if (saved && saved.claude && String(saved.claude).trim().length > 10) {
        return { provider: 'claude', key: String(saved.claude).trim() };
      }
    } catch (e) {}
    return null;
  }

  async function enhanceEntryWithAi(entryId) {
    const entry = getAllEntries().find(e => e.id === entryId);
    if (!entry) return;
    const creds = getConfiguredAiKey();
    if (!creds) {
      alert('No AI API key found in browser storage. Add your Gemini or Claude key in Real Time PT Settings to enable live AI Deep Dive enhancement (offline Study Guide generation still works 100% locally!).');
      return;
    }

    const statusEl = document.getElementById('sg-ai-status-' + entryId);
    if (statusEl) statusEl.innerHTML = '<span class="text-teal-700 font-bold animate-pulse">Synthesising full fellowship-depth Deep Dive (SA STG 2026)…</span>';

    const prompt = `You are a senior South African Paediatric Consultant (FCPaed SA) updating Mayat Study Hub.
Expand the Study Guide entry for "${entry.title}" into a COMPLETE, UNABRIDGED, FELLOWSHIP-DEPTH JSON object using SA Paediatric Hospital Level STG & EML 5th Ed (Jul 2026), APLS 7e, and current international guidelines. NEVER use outdated 2011 treatments.
Foundational pathophysiology from Easy Paediatrics (2011) to integrate (flag any superseded concepts cleanly):
${entry.standard.pathophysiology}

Return STRICT JSON ONLY with keys:
{
  "standard": { "overview": "", "pathophysiology": "", "presentation": "", "diagnosis": "", "management": "", "redFlags": "" },
  "deepDive": { "pathophysiology": "", "presentation": "", "diagnosis": "", "management": "" },
  "conflicts": [{ "bookClaim": "", "currentStandard": "" }],
  "quickGuide": ["bullet 1", "bullet 2", "bullet 3", "bullet 4"],
  "flashcards": [{ "type": "flashcard|why|differentiator|decision|vignette", "q": "", "a": "" }]
}
Do NOT compress or skim. Include 6-8 high-yield flashcards/rapid-recall items.`;

    try {
      let textOut = '';
      if (creds.provider === 'gemini') {
        const model = localStorage.getItem('mayat_scanner_working_model_v1') || 'gemini-2.5-flash';
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(creds.key)}`;
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
          })
        });
        const data = await resp.json();
        textOut = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0].text) || '';
      } else {
        const resp = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': creds.key,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true'
          },
          body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 4096,
            messages: [{ role: 'user', content: prompt }]
          })
        });
        const data = await resp.json();
        textOut = (data.content && data.content[0] && data.content[0].text) || '';
      }

      const jsonMatch = textOut.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('No JSON returned');
      const parsed = JSON.parse(jsonMatch[0]);
      const updated = Object.assign({}, entry, {
        standard: Object.assign({}, entry.standard, parsed.standard || {}),
        deepDive: Object.assign({}, entry.deepDive || {}, parsed.deepDive || {}),
        conflicts: (Array.isArray(parsed.conflicts) && parsed.conflicts.length) ? parsed.conflicts : entry.conflicts,
        quickGuide: (Array.isArray(parsed.quickGuide) && parsed.quickGuide.length) ? parsed.quickGuide : entry.quickGuide,
        flashcards: (Array.isArray(parsed.flashcards) && parsed.flashcards.length) ? parsed.flashcards : entry.flashcards,
        aiEnhanced: true,
        autoDeepDive: true
      });
      const existingGen = loadGenerated().filter(e => e.id !== updated.id);
      existingGen.push(updated);
      saveGenerated(existingGen);
      openEntryModal(updated.id, { mode: 'deep' });
    } catch (err) {
      if (statusEl) statusEl.innerHTML = `<span class="text-rose-700 font-semibold">Live AI enhancement failed (${esc(err.message)}). Offline SA Study Guide remains saved.</span>`;
    }
  }

  // Track active depth mode per entry in memory
  const _entryModes = {};

  function getEntryMode(entry, overrideMode) {
    if (overrideMode === 'standard' || overrideMode === 'deep') {
      _entryModes[entry.id] = overrideMode;
      return overrideMode;
    }
    if (_entryModes[entry.id]) return _entryModes[entry.id];
    const globalPref = (() => { try { return localStorage.getItem(DEPTH_PREF_KEY); } catch (e) { return null; } })();
    if (globalPref === 'deep') return 'deep';
    return entry.autoDeepDive ? 'deep' : 'standard';
  }

  function renderConflictBox(conflicts) {
    if (!Array.isArray(conflicts) || !conflicts.length) return '';
    return `
      <div class="rounded-xl border-2 border-amber-300 bg-amber-50/90 p-3.5 space-y-2">
        <div class="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-900">
          <span>✓ SA STG Approved Clinical Standard (Outdated Conflicts Skipped)</span>
        </div>
        ${conflicts.map(c => `
          <div class="text-xs bg-white/90 rounded-lg p-2.5 border border-amber-200 space-y-1">
            <div class="text-emerald-900"><strong>Current Standard:</strong> ${formatRichText(c.currentStandard)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderFlashcardItem(fc, idx) {
    const typeBadges = {
      flashcard: ['Front / Back', 'bg-indigo-100 text-indigo-800'],
      why: ['Mechanism "Why"', 'bg-teal-100 text-teal-800'],
      differentiator: ['Diagnostic Differentiator', 'bg-sky-100 text-sky-800'],
      decision: ['Management Decision', 'bg-amber-100 text-amber-900'],
      vignette: ['Mini-Vignette', 'bg-rose-100 text-rose-800']
    };
    const [label, cls] = typeBadges[fc.type] || typeBadges.flashcard;
    return `
      <details class="group rounded-xl border border-slate-200 bg-white overflow-hidden">
        <summary class="cursor-pointer list-none px-3.5 py-2.5 flex items-start justify-between gap-2 hover:bg-slate-50 transition">
          <div class="space-y-1">
            <span class="inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${cls}">Q${idx + 1} • ${esc(label)}</span>
            <div class="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">${formatRichText(fc.q)}</div>
          </div>
          <span class="shrink-0 text-[11px] font-bold text-teal-700 bg-teal-50 px-2 py-1 rounded-lg group-open:hidden">Reveal Answer</span>
          <span class="shrink-0 text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-lg hidden group-open:inline">Hide</span>
        </summary>
        <div class="px-3.5 py-3 bg-emerald-50/70 border-t border-emerald-200 text-xs sm:text-sm text-slate-800 leading-relaxed">
          <div class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 mb-1">Answer &amp; Clinical Rationale</div>
          <p>${formatRichText(fc.a)}</p>
        </div>
      </details>
    `;
  }

  function renderSectionBlock(num, title, subtitle, stdText, deepText, mode, accent) {
    const hasDeep = deepText && String(deepText).trim().length > 0;
    const isDeep = mode === 'deep';
    return `
      <div class="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-lg ${accent} text-white text-xs font-extrabold flex items-center justify-center shrink-0">${num}</span>
            <div>
              <h5 class="text-sm font-extrabold text-slate-900">${esc(title)}</h5>
              ${subtitle ? `<div class="text-[10px] text-slate-500">${esc(subtitle)}</div>` : ''}
            </div>
          </div>
          ${hasDeep && isDeep ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">Deep Dive Expanded</span>` : ''}
        </div>
        <div class="text-xs sm:text-sm text-slate-700 leading-relaxed">
          <p>${formatRichText(stdText)}</p>
        </div>
        ${hasDeep && isDeep ? `
          <div class="mt-2.5 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 text-xs sm:text-sm text-slate-800 space-y-1.5">
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-900">Deep Dive • Molecular / Mechanistic / Stepwise Reasoning</div>
            <p class="leading-relaxed">${formatRichText(deepText)}</p>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderEntryBodyHtml(entry, mode, containerType) {
    const s = entry.standard || {};
    const d = entry.deepDive || {};
    const isDeep = mode === 'deep';
    const toggleFn = containerType === 'modal'
      ? `STUDY_GUIDE_ENGINE.setModalMode('${esc(entry.id)}',`
      : `STUDY_GUIDE_ENGINE.setInlineMode('${esc(entry.id)}',`;

    const hasAiKey = !!getConfiguredAiKey();

    return `
      <div class="space-y-3.5">
        <!-- Depth Toggle & Provenance Bar -->
        <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-100 border border-slate-200">
          <div class="flex items-center gap-1.5">
            <span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mr-1">Depth:</span>
            <button type="button" onclick="${toggleFn}'standard')" class="px-3 py-1 rounded-lg text-xs font-bold transition ${!isDeep ? 'bg-teal-700 text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'}">Standard</button>
            <button type="button" onclick="${toggleFn}'deep')" class="px-3 py-1 rounded-lg text-xs font-bold transition ${isDeep ? 'bg-indigo-700 text-white shadow-sm' : 'bg-white text-indigo-800 border border-indigo-300 hover:bg-indigo-50'}">Deep Dive (Go Deeper)</button>
            ${entry.autoDeepDive ? `<span class="hidden sm:inline text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">Multi-System Auto-Depth</span>` : ''}
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            ${entry.generatedOnDemand ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">Saved On-Demand Entry</span>` : ''}
            ${hasAiKey ? `<button type="button" onclick="STUDY_GUIDE_ENGINE.enhanceEntryWithAi('${esc(entry.id)}')" class="px-2.5 py-1 rounded-lg bg-fuchsia-700 hover:bg-fuchsia-800 text-white text-[11px] font-bold">⚡ Enhance with Live AI</button>` : ''}
          </div>
        </div>
        <div id="sg-ai-status-${esc(entry.id)}" class="text-xs"></div>

        <!-- Provenance Strip -->
        <div class="flex flex-wrap gap-2 text-[11px]">
          <span class="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-600"><strong>Pathophysiology Base:</strong> ${esc(entry.bookSource || 'Easy Paediatrics (2011)')}</span>
          <span class="px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 text-teal-900"><strong>Current Criteria &amp; Rx:</strong> ${esc(entry.guidelineSource || 'SA Paediatric STG & EML (Jul 2026)')}</span>
        </div>

        <!-- Rule 4: Conflict Flags -->
        ${renderConflictBox(entry.conflicts)}

        <!-- Rule 3: Fixed 8-Section Clinical Template -->
        ${renderSectionBlock(1, 'Overview', 'Definition, classification & big-picture clinical framing', s.overview, d.overview, mode, 'bg-slate-800')}
        ${renderSectionBlock(2, 'Pathophysiology & Mechanisms', 'Biological cascades & "why" links to signs/labs (Easy Paediatrics 2011 integrated, outdated concepts updated)', s.pathophysiology, d.pathophysiology, mode, 'bg-indigo-700')}
        ${renderSectionBlock(3, 'Clinical Presentation', 'Typical features, progression, subtypes & atypical variants', s.presentation, d.presentation, mode, 'bg-sky-700')}
        ${renderSectionBlock(4, 'Diagnosis & Workup', 'Current SA STG / international criteria, investigations & differentials (NOT 2011 book)', s.diagnosis, d.diagnosis, mode, 'bg-teal-700')}
        ${renderSectionBlock(5, 'Management', 'Current stabilisation, definitive therapy, escalation & monitoring (SA STG Jul 2026)', s.management, d.management, mode, 'bg-emerald-700')}
        ${renderSectionBlock(6, 'Red Flags & Complications', 'Cannot-miss emergencies, acute decompensation triggers & critical actions', s.redFlags, d.redFlags, mode, 'bg-rose-700')}

        <!-- Section 7: Quick Guide (Memorize This) -->
        <div class="rounded-xl border-2 border-teal-300 bg-teal-50/70 p-4 space-y-2">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-lg bg-teal-700 text-white text-xs font-extrabold flex items-center justify-center shrink-0">7</span>
            <h5 class="text-sm font-extrabold text-teal-950">Quick Guide (Memorize This)</h5>
          </div>
          <ul class="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-800">
            ${(entry.quickGuide || []).map(b => `<li class="leading-snug">${formatRichText(b)}</li>`).join('')}
          </ul>
        </div>

        <!-- Section 8: Rapid Recall & Flashcards -->
        ${Array.isArray(entry.flashcards) && entry.flashcards.length ? `
          <div class="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-lg bg-indigo-700 text-white text-xs font-extrabold flex items-center justify-center shrink-0">8</span>
                <div>
                  <h5 class="text-sm font-extrabold text-indigo-950">Rapid Recall &amp; Flashcards (${entry.flashcards.length} Active-Recall Items)</h5>
                  <div class="text-[10px] text-indigo-700">Click any question to reveal the answer &amp; clinical rationale</div>
                </div>
              </div>
            </div>
            <div class="space-y-2">
              ${entry.flashcards.map((fc, i) => renderFlashcardItem(fc, i)).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // Render directly inside existing Paediatric Study Library (Rule 1: NO SEPARATE TAB!)
  function renderSpecialtyGuides(specId) {
    const entries = getEntriesForSpecialty(specId);
    const specLabel = SPEC_NAMES[specId] || specId;
    return `
      <div class="space-y-3" id="sg-v29-spec-block-${esc(specId)}">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 class="font-extrabold text-sm text-slate-900">Integrated Clinical Study Guide — ${esc(specLabel)} (${entries.length})</h4>
            <p class="text-[11px] text-slate-500">Fixed 8-section clinical template • Standard &amp; Deep Dive modes • Easy Paediatrics pathophysiology merged with SA STG (Jul 2026)</p>
          </div>
          <div class="flex items-center gap-1.5">
            <input id="sg-quick-gen-${esc(specId)}" type="text" placeholder="Add/generate any ${esc(specLabel)} condition..." class="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white w-56" onkeydown="if(event.key==='Enter'){STUDY_GUIDE_ENGINE.generateFromInput('sg-quick-gen-${esc(specId)}')}" />
            <button type="button" onclick="STUDY_GUIDE_ENGINE.generateFromInput('sg-quick-gen-${esc(specId)}')" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shrink-0">+ Generate</button>
          </div>
        </div>
        ${entries.length ? entries.map(entry => {
          const mode = getEntryMode(entry);
          const isCross = entry.specialty_id !== specId;
          const hasConflicts = Array.isArray(entry.conflicts) && entry.conflicts.length > 0;
          return `
            <details id="sg-entry-${esc(entry.id)}" class="group bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <summary class="cursor-pointer list-none px-5 py-4 bg-gradient-to-r from-slate-900 to-teal-950 text-white flex flex-wrap items-center justify-between gap-3 hover:opacity-95 transition">
                <div>
                  <div class="flex flex-wrap items-center gap-1.5 mb-1">
                    <span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-teal-500 text-slate-950 uppercase">8-Section Study Guide</span>
                    ${entry.autoDeepDive ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/30 text-indigo-200 border border-indigo-400/40">Deep Dive Ready</span>` : ''}
                    ${hasConflicts ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/25 text-amber-200 border border-amber-400/40">⚠ 2011 Conflict Flagged</span>` : ''}
                    ${entry.generatedOnDemand ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/25 text-emerald-200">On-Demand Saved</span>` : ''}
                    ${isCross ? `<span class="text-[10px] px-2 py-0.5 rounded bg-slate-700 text-slate-200">Cross-tagged from ${esc(SPEC_NAMES[entry.specialty_id] || entry.specialty_id)}</span>` : ''}
                  </div>
                  <h5 class="font-extrabold text-base leading-snug">${esc(entry.title)}</h5>
                  <p class="text-[11px] text-slate-300 mt-0.5">${esc(entry.bookSource || '')}</p>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <span class="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-bold group-open:hidden">Open Guide ▼</span>
                  <span class="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-bold hidden group-open:inline">Collapse ▲</span>
                </div>
              </summary>
              <div id="sg-inline-body-${esc(entry.id)}" class="p-4 sm:p-5 bg-slate-50/70">
                ${renderEntryBodyHtml(entry, mode, 'inline')}
              </div>
            </details>
          `;
        }).join('') : `
          <div class="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-xs text-slate-600">
            No pre-expanded 8-section entries pinned to <strong>${esc(specLabel)}</strong> yet — type any condition in the box above or in the Global Search bar to generate and save a full 8-section Study Guide entry on the fly (pulling Easy Paediatrics pathophysiology + SA STG 2026).
          </div>
        `}
      </div>
    `;
  }

  function setInlineMode(entryId, mode) {
    const entry = getAllEntries().find(e => e.id === entryId);
    if (!entry) return;
    _entryModes[entryId] = mode;
    const body = document.getElementById('sg-inline-body-' + entryId);
    if (body) body.innerHTML = renderEntryBodyHtml(entry, mode, 'inline');
  }

  function openEntryModal(entryId, opts) {
    const entry = (entryId && typeof entryId === 'object')
      ? entryId
      : (getAllEntries().find(e => e.id === entryId) || _memGenerated.find(e => e.id === entryId));
    if (!entry) return;
    if (window.SMART_SEARCH && typeof window.SMART_SEARCH.close === 'function') {
      window.SMART_SEARCH.close();
    }
    const mode = getEntryMode(entry, opts && opts.mode);

    let modal = document.getElementById('studyGuideV29Modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'studyGuideV29Modal';
      modal.className = 'fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-5';
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="bg-slate-50 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[92vh] flex flex-col border border-slate-200 overflow-hidden">
        <div class="bg-gradient-to-r from-slate-900 to-teal-950 text-white px-5 py-4 flex items-start justify-between gap-3 shrink-0">
          <div>
            <div class="flex flex-wrap items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-teal-300">
              <span>${esc(SPEC_NAMES[entry.specialty_id] || entry.specialty_id)}</span>
              <span>•</span>
              <span>Integrated Study Guide (8-Section Template)</span>
            </div>
            <h3 class="text-base sm:text-lg font-extrabold leading-snug mt-0.5">${esc(entry.title)}</h3>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" onclick="document.getElementById('studyGuideV29Modal')?.remove();if(window.HUB&&HUB.openTopicRevisionNote){HUB.openTopicRevisionNote('${esc(entry.specialty_id)}');}" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold">Open in Library</button>
            <button type="button" onclick="document.getElementById('studyGuideV29Modal')?.remove()" class="px-2.5 py-1 rounded-lg bg-rose-600/80 hover:bg-rose-600 text-xs font-bold">✕</button>
          </div>
        </div>
        <div id="sg-modal-body-${esc(entry.id)}" class="p-4 sm:p-5 overflow-y-auto flex-1">
          ${renderEntryBodyHtml(entry, mode, 'modal')}
        </div>
      </div>
    `;
  }

  function setModalMode(entryId, mode) {
    const entry = getAllEntries().find(e => e.id === entryId);
    if (!entry) return;
    _entryModes[entryId] = mode;
    const body = document.getElementById('sg-modal-body-' + entryId);
    if (body) body.innerHTML = renderEntryBodyHtml(entry, mode, 'modal');
  }

  function generateAndOpen(rawQuery, opts) {
    const entry = generateOnDemandEntry(rawQuery, opts);
    if (!entry) return null;
    const mode = (opts && opts.mode) || (queryRequestsDeepDive(rawQuery) ? 'deep' : (entry.autoDeepDive ? 'deep' : 'standard'));
    openEntryModal(entry.id, { mode });
    // Refresh Study Library if currently open
    if (window.HUB && typeof window.HUB.refreshStudyLibraryIfActive === 'function') {
      window.HUB.refreshStudyLibraryIfActive();
    }
    return entry;
  }

  function generateFromInput(inputId) {
    const el = document.getElementById(inputId);
    if (!el || !el.value.trim()) return;
    const q = el.value.trim();
    el.value = '';
    generateAndOpen(q);
  }

  window.STUDY_GUIDE_ENGINE = {
    getAllEntries,
    getEntriesForSpecialty,
    isCompleteEntry,
    findBestEntry,
    queryRequestsDeepDive,
    matchBookPathophys,
    generateOnDemandEntry,
    generateAndOpen,
    generateFromInput,
    enhanceEntryWithAi,
    renderSpecialtyGuides,
    openEntryModal,
    setInlineMode,
    setModalMode
  };
})();
