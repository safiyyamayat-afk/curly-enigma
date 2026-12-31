window.MAYAT_SUPABASE_CONFIG = window.MAYAT_SUPABASE_CONFIG || { url: "", anonKey: "" };

(function () {
    'use strict';

    const STORAGE_KEY = 'mayat_fcpaed_hub_state_v1';
    const DB = window.HUB_DB;
    // v41.8: Merge curated FCPaed Hard-Mode vignettes, clean PDF line-break glitches, and classify difficulty tiers
    if (DB && Array.isArray(DB.questions)) {
      if (Array.isArray(window.HUB_FCPAED_HARD_MCQS) && window.HUB_FCPAED_HARD_MCQS.length) {
        const existingIds = new Set(DB.questions.map(q => q.id));
        const toAdd = window.HUB_FCPAED_HARD_MCQS.filter(q => !existingIds.has(q.id));
        if (toAdd.length) DB.questions = toAdd.concat(DB.questions);
      }
      // v41.9: Purge low-quality / basic / strawman / length-giveaway / QA-flagged questions from active bank
      const v419StrawRe = /\b(?:monotherapy without|lecture the|refuse to provide|abrupt discontinuation|wait until age|do nothing|reassure and discharge|ignore the|strictly contraindicated in all|stop all|send home without|tell the parents to|scold the|punish the|discharge immediately without|withhold all fluids|give no treatment|never treat|reassure parents that|observe at home without|no follow-up|always fatal|never indicated in any)\b/i;
      const v419BasicRe = /^(?:which of the following|what is the (?:most common|first-line|definition|normal)|the most common cause)/i;
      const v419BeforeCount = DB.questions.length;
      DB.questions = DB.questions.filter(q => {
        if (String(q.id || '').startsWith('FCP_HARD_')) return true;
        const opts = q.options || [];
        if (opts.length !== 4) return false;
        const ans = opts.find(o => o.is_correct || o.key === q.correct_key);
        const others = opts.filter(o => o !== ans);
        if (!ans || others.length < 3) return false;
        const stem = String(q.stem || '').trim();
        const wCount = stem.split(/\s+/).length;
        const isStraw = others.some(o => v419StrawRe.test(o.text || ''));
        const maxOtherLen = Math.max(...others.map(o => (o.text || '').length), 1);
        const isLenGiveaway = (ans.text || '').length > maxOtherLen * 1.12;
        const isShort = wCount < 30;
        const isFlagged = Array.isArray(q.review_flags) && q.review_flags.length > 0;
        const isBasicRecall = v419BasicRe.test(stem) && wCount < 38;
        const weakExp = !(q.explanation_correct && q.explanation_correct.length >= 40) && !(ans.explanation && ans.explanation.length >= 40);
        return !(isStraw || isLenGiveaway || isShort || isFlagged || isBasicRecall || weakExp);
      });
      window.HUB_V419_PURGED_COUNT = Math.max(0, v419BeforeCount - DB.questions.length);

      DB.questions.forEach(q => {
        if (typeof q.stem === 'string' && /\n\s*n\s*\n/.test(q.stem)) {
          q.stem = q.stem.replace(/\s*\n\s*n\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
        }
        if (!q.difficulty) {
          const hasLabs = /\b(?:pH|HCO3|HCO₃|Na\+|Na⁺|K\+|K⁺|Hb|Plt|CRP|Creat|Gluc|Lactate|mmol\/L|µmol\/L|g\/dL|mmHg|SpO2|SpO₂)\b/i.test(q.stem || '');
          const wCount = (q.stem || '').trim().split(/\s+/).length;
          q.difficulty = (hasLabs && wCount >= 38) ? 'FCPaed Hard' : 'Registrar Core';
        }
      });
    }
    let mcqStruckOut = {};
    let v418ShowMasteryGrid = true;

    function extractSiVitalsLabs(q) {
      if (q && Array.isArray(q.vitalsLabs) && q.vitalsLabs.length) return q.vitalsLabs.slice(0, 4);
      const s = (q && q.stem) ? q.stem : '';
      if (!s) return [];
      const found = [];
      const patterns = [
        ['pH', /\bpH\s*[:=]?\s*(6\.\d+|7\.\d+)/i],
        ['HCO₃⁻', /\bHCO[3₃][⁻\-]?\s*[:=]?\s*(\d+(?:\.\d+)?(?:\s*mmol\/L)?)/i],
        ['Na⁺', /\b(?:serum\s+)?Na[⁺\+]?\s*[:=]?\s*(\d+(?:\.\d+)?\s*mmol\/L|\d{3})/i],
        ['K⁺', /\b(?:serum\s+)?K[⁺\+]?\s*[:=]?\s*(\d+\.\d+(?:\s*mmol\/L)?)/i],
        ['Gluc', /\b(?:glucose|gluc)\s*[:=]?\s*(\d+(?:\.\d+)?\s*mmol\/L)/i],
        ['Hb', /\bHb\s*[:=]?\s*(\d+(?:\.\d+)?\s*g\/dL)/i],
        ['Plt', /\b(?:platelets?|plt)\s*[:=]?\s*(\d+(?:\s*×\s*10[9⁹]\/L)?)/i],
        ['Creat', /\bcreatinine\s*[:=]?\s*(\d+(?:\.\d+)?\s*[µu]mol\/L)/i],
        ['CRP', /\bCRP\s*[:=]?\s*(\d+(?:\.\d+)?\s*mg\/L)/i],
        ['INR', /\bINR\s*[:=]?\s*(\d+\.\d+)/i],
        ['SpO₂', /\bSpO[2₂]\s*[:=]?\s*(\d{2,3}%)/i],
        ['BP', /\bBP\s*[:=]?\s*(\d{2,3}\/\d{2,3})/i],
        ['HR', /\bHR\s*[:=]?\s*(\d{2,3}(?:\/min|\s*bpm)?)/i],
        ['Temp', /\b(?:temp(?:erature)?|fever)\s*[:=]?\s*(3[5-9]\.\d°?C|4[0-2]\.\d°?C)/i]
      ];
      for (const [label, rx] of patterns) {
        const m = s.match(rx);
        if (m && m[1]) {
          found.push({ label, val: m[1].trim() });
          if (found.length >= 4) break;
        }
      }
      return found.length >= 2 ? found : [];
    }
    let CURATED = window.HUB_CURATED || {};
    const IMAGES = window.HUB_IMAGES || {};

    // Hardened on-demand data script loader (v25.2 — timeout + unversioned retry + zero infinite spinner)
    const _loadedDataScripts = new Map();
    window.loadDataScript = function loadDataScript(src, readyCheck) {
      if (typeof readyCheck === 'function' && readyCheck()) return Promise.resolve();
      if (_loadedDataScripts.has(src)) return _loadedDataScripts.get(src);

      const loadOnce = (url) => new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = url;
        s.async = true;
        let done = false;
        const timer = setTimeout(() => {
          if (done) return;
          done = true;
          try { s.remove(); } catch (_) {}
          reject(new Error('Timeout loading ' + url));
        }, 20000);
        s.onload = () => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          if (typeof readyCheck === 'function' && !readyCheck()) {
            try { s.remove(); } catch (_) {}
            reject(new Error('Dataset script loaded but global not initialized: ' + url));
            return;
          }
          s.dataset.loaded = '1';
          resolve();
        };
        s.onerror = () => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          try { s.remove(); } catch (_) {}
          reject(new Error('Network error loading ' + url));
        };
        document.head.appendChild(s);
      });

      const bareUrl = String(src).split('?')[0];
      const p = loadOnce(src)
        .catch(() => (bareUrl !== src ? loadOnce(bareUrl) : Promise.reject(new Error('Failed to load ' + src))))
        .catch((err) => {
          _loadedDataScripts.delete(src);
          throw err;
        });
      _loadedDataScripts.set(src, p);
      return p;
    };

    const _hubVer = (window.HUB_CONFIG && window.HUB_CONFIG.version) || '23.0';
    const LAZY_SCRIPTS = {
      curated: `./assets/data/hub-curated.js?v=${_hubVer}`,
      nelson: `./assets/data/hub-nelson-7e.js?v=${_hubVer}`,
      stg: `./assets/data/hub-stg-eml.js?v=${_hubVer}`
    };

    const VIEW_LAZY_DEPS = {
      'nelson-7e': ['nelson'],
      'stg-eml': ['stg'],
      'flashcards': ['curated'],
      'high-yield': ['curated'],
      'cases': ['curated'],
      'osce': ['curated'],
      'clinical-skills': ['curated'],
      'neonatal': ['curated'],
      'ecg': ['curated'],
      'procedures': ['curated'],
      'reference': ['curated'],
      'ddx-framework': ['curated'],
      'toolkit': ['curated'],
      'exam-lab': ['curated'],
      'ai-tutor': ['curated'],
      'specialists': ['curated'],
      'lets-study': ['curated'],
      'neonatal-imaging': ['curated']
    };

    function isDatasetReady(key) {
      if (key === 'curated') return !!(window.HUB_CURATED && window.HUB_CURATED.clinical_cases);
      if (key === 'nelson') return !!(window.HUB_NELSON_7E && window.HUB_NELSON_7E.sections);
      if (key === 'stg') return !!(window.HUB_STG_EML && window.HUB_STG_EML.sections);
      return true;
    }

    function ensureDatasets(keys) {
      const missing = (keys || []).filter(k => !isDatasetReady(k));
      if (!missing.length) {
        if (window.HUB_CURATED && CURATED !== window.HUB_CURATED) syncCuratedData();
        return null;
      }
      return Promise.all(missing.map(k => window.loadDataScript(LAZY_SCRIPTS[k], () => isDatasetReady(k)))).then(() => {
        if (window.HUB_CURATED && CURATED !== window.HUB_CURATED) syncCuratedData();
      });
    }

    let _curatedFlashcardsMerged = false;
    function syncCuratedData() {
      CURATED = window.HUB_CURATED || CURATED;
      if (!_curatedFlashcardsMerged && Array.isArray(CURATED.compendium_flashcards) && CURATED.compendium_flashcards.length) {
        ALL_FLASHCARDS.unshift(...CURATED.compendium_flashcards);
        _curatedFlashcardsMerged = true;
      }
      if (typeof activeCase !== 'undefined' && !activeCase.caseId && Array.isArray(CURATED.clinical_cases) && CURATED.clinical_cases[0]) {
        activeCase.caseId = CURATED.clinical_cases[0].id;
      }
      if (typeof activeOsce !== 'undefined' && !activeOsce.stationId && Array.isArray(CURATED.osce_stations) && CURATED.osce_stations[0]) {
        activeOsce.stationId = CURATED.osce_stations[0].id;
      }
    }

    // Build unified Flashcards array dynamically (MCQ-derived immediately + SA Neonatal Resus/Thompson + Compendium cards)
    const ALL_FLASHCARDS = [
      ...((window.HUB_NEONATAL_RESUS && Array.isArray(window.HUB_NEONATAL_RESUS.flashcards)) ? window.HUB_NEONATAL_RESUS.flashcards : []),
      ...(Array.isArray(CURATED.compendium_flashcards) ? CURATED.compendium_flashcards : []),
      ...DB.questions.map(q => {
        const correctOpt = q.options.find(o => o.is_correct);
        const front = q.stem;
        const back = `Answer: ${correctOpt ? correctOpt.text : ''}\n\nKey Rationale: ${q.explanation_correct}`;
        const cardType = /(year-old|month-old|week-old|day-old|neonate|infant|presents)/i.test(front) ? 'Clinical Scenario' : 'Core Concept';
        return {
          id: 'fc-' + q.id,
          specialty_id: q.specialty_id,
          section: q.section,
          card_type: cardType,
          front,
          back,
          source_document: q.source_document,
          source_question_number: q.source_question_number,
          source_page: q.source_page,
          origin: 'source_derived'
        };
      })
    ];

    const DEFAULT_STATE = {
      attempts: {},         // qid -> { selected, correct, attemptsCount, wrongCount, lastAt }
      bookmarks: {},        // id -> { type: 'mcq'|'note', savedAt }
      notes: {},            // id -> string
      srs: {},              // fcid -> { interval, ease, reps, dueAt, status: 'known'|'revise' }
      completedSpecs: {},   // specId -> true
      examHistory: [],      // [{ id, date, scope, total, correct, pct, durationSec, bySpec, items }]
      recentTopics: [],     // [{ specId, label, at }]
      studySeconds: 0,
      examDate: '',
      customPacks: [],      // imported extra questions/notes
      procChecklist: {},    // stepKey -> true
      neoImgProgress: { readMods: {}, imgScores: {} },
      simHistory: [],
      spotterScores: {},
      serialLabProgress: {},
      procQuizAnswers: {},  // qid -> chosenIdx
      procLogbook: {},      // procId -> true
      readerSize: 'md',     // 'sm' | 'md' | 'lg'
      topicStatus: {},      // specId -> 'not_started'|'in_progress'|'completed'|'needs_revision'
      customTopicNotes: {}, // specId -> user-edited structured markdown/text note
      customMcqs: [],       // user-authored registrar MCQs
      customFlashcards: [], // user-authored/generated flashcards
      flaggedQuestions: {}, // qid -> { reason, flaggedAt }
      dailyGoalMcqs: 25,
      dailyGoalMins: 45,
      streakDays: 0,
      lastStudyDate: '',
      lastSession: { view: 'dashboard', specId: 'cardiology', updatedAt: null },
      darkMode: false,
      highlights: [],       // [{ id, topic, text, savedAt }]
      draftContent: [],     // [{ id, type: 'mcq'|'flashcard'|'case', specialty_id, title, payload, status: 'draft'|'published', createdAt }]
      planPaused: false,
      weeklySchedule: [],
      ernProgress: {},      // chNum -> { status, readSections: [], note: '', updatedAt }
      updatedAt: 0
    };

    // v9 Multi-User Profile + Real Supabase Cloud Sync Layer
    const ACCOUNTS_KEY = 'mayat_fcpaed_accounts_v9';
    const ACTIVE_USER_KEY = 'mayat_fcpaed_active_user_v9';
    const SUPA_CFG_KEY = 'mayat_fcpaed_supa_cfg_v9';
    let supaClient = null;
    let supaUser = null;
    let syncMeta = { mode: 'local', status: 'Saved', lastSavedAt: null, error: '' };
    let v9Ui = {
      ddxId: 'ddx-neo-resp',
      toolkitTab: 'calculators',
      toolkitSearch: '',
      calcWt: 14,
      calcAgeYr: 3,
      calcHt: 95,
      calcCr: 45,
      calcDeficitPct: 7,
      calcNa: 132,
      calcCl: 98,
      calcHco3: 10,
      calcGluc: 24,
      calcAlb: 36,
      calcFio2: 0.6,
      calcMap: 14,
      calcPao2: 65,
      calcGaWks: 30,
      calcChronoWks: 16,
      quizCustomCount: 20,
      quizCustomDiff: 'all',
      quizCustomSpec: 'all',
      quizUnseenFirst: true,
      quizTier: 'practice',
      examTier: 'exam_prep',
      fcRandomize: false,
      genNoteSpec: null,
      genNoteFilter: '',
      editingGenNote: false,
      ttsSpeaking: false,
      ttsRate: 1.0,
      authTab: 'login',
      qaAuditResults: null
    };

    function getSupaConfig() {
      if (window.MAYAT_SUPABASE_CONFIG && window.MAYAT_SUPABASE_CONFIG.url && window.MAYAT_SUPABASE_CONFIG.anonKey) {
        return window.MAYAT_SUPABASE_CONFIG;
      }
      try {
        const raw = localStorage.getItem(SUPA_CFG_KEY);
        return raw ? JSON.parse(raw) : { url: '', anonKey: '' };
      } catch (e) { return { url: '', anonKey: '' }; }
    }

    function initSupabaseClient() {
      const cfg = getSupaConfig();
      if (cfg.url && cfg.anonKey && window.supabase && typeof window.supabase.createClient === 'function') {
        try {
          supaClient = window.supabase.createClient(cfg.url.trim(), cfg.anonKey.trim());
          return true;
        } catch (e) { supaClient = null; }
      }
      return false;
    }

    function getLocalAccounts() {
      try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]'); } catch (e) { return []; }
    }
    function saveLocalAccounts(list) {
      try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list)); } catch (e) {}
    }
    function getActiveUser() {
      if (supaUser) {
        return {
          id: supaUser.id,
          email: supaUser.email,
          name: (supaUser.user_metadata && supaUser.user_metadata.display_name) || supaUser.email.split('@')[0],
          mode: 'cloud'
        };
      }
      try {
        const raw = localStorage.getItem(ACTIVE_USER_KEY);
        if (raw) return JSON.parse(raw);
      } catch (e) {}
      return { id: 'default', email: 'local@device', name: 'Registrar (Local)', mode: 'local' };
    }
    function userStorageKey() {
      const u = getActiveUser();
      return u.id === 'default' ? STORAGE_KEY : `${STORAGE_KEY}_u_${u.id}`;
    }
    async function sha256Hex(str) {
      try {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      } catch (e) {
        let h = 0; for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
        return 'fallback_' + Math.abs(h).toString(16);
      }
    }
    function updateTopBarUI() {
      const u = getActiveUser();
      const pill = document.getElementById('userProfilePill');
      if (pill) pill.textContent = u.name;
      const badge = document.getElementById('syncStatusBadge');
      const sPill = document.getElementById('sidebarSyncPill');
      if (badge) {
        const tStr = syncMeta.lastSavedAt ? new Date(syncMeta.lastSavedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
        if (supaUser) {
          badge.className = 'px-2.5 py-1 rounded-lg bg-sky-50 text-sky-800 border border-sky-200 font-semibold text-[11px]';
          badge.textContent = `${syncMeta.status} • Cloud${tStr ? ' ' + tStr : ''}`;
          if (sPill) { sPill.textContent = 'Cloud'; sPill.className = 'text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 shrink-0'; }
        } else {
          badge.className = 'px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold text-[11px]';
          badge.textContent = `Saved • Local${tStr ? ' ' + tStr : ''}`;
          if (sPill) { sPill.textContent = 'Local'; }
        }
      }
      const tBtn = document.getElementById('themeToggleBtn');
      if (tBtn) tBtn.textContent = state.darkMode ? 'Light' : 'Dark';
      document.documentElement.classList.toggle('dark', !!state.darkMode);
    }

    let cloudSaveTimer = null;
    async function pushStateToCloud(immediate = false) {
      if (!supaClient || !supaUser) return;
      const run = async () => {
        syncMeta.status = 'Syncing...';
        updateTopBarUI();
        try {
          const { error } = await supaClient.from('user_progress').upsert({
            user_id: supaUser.id,
            display_name: getActiveUser().name,
            state_json: state,
            updated_at: new Date().toISOString()
          }, { onConflict: 'user_id' });
          if (error) throw error;
          syncMeta.status = 'Synced';
          syncMeta.lastSavedAt = Date.now();
          syncMeta.error = '';
        } catch (e) {
          syncMeta.status = 'Sync Error';
          syncMeta.error = e.message || String(e);
        }
        updateTopBarUI();
      };
      if (immediate) { clearTimeout(cloudSaveTimer); await run(); }
      else { clearTimeout(cloudSaveTimer); cloudSaveTimer = setTimeout(run, 900); }
    }

    async function pullStateFromCloud() {
      if (!supaClient || !supaUser) return;
      try {
        const { data, error } = await supaClient.from('user_progress').select('state_json, updated_at').eq('user_id', supaUser.id).maybeSingle();
        if (error) throw error;
        if (data && data.state_json) {
          const remoteState = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), data.state_json);
          const remoteTs = remoteState.updatedAt || Date.parse(data.updated_at || '') || 0;
          const localTs = state.updatedAt || 0;
          if (remoteTs >= localTs || Object.keys(state.attempts || {}).length === 0) {
            state = remoteState;
            try { localStorage.setItem(userStorageKey(), JSON.stringify(state)); } catch (e) {}
          } else {
            // Merge attempts/bookmarks safely if local is newer
            state.attempts = Object.assign({}, remoteState.attempts, state.attempts);
            state.bookmarks = Object.assign({}, remoteState.bookmarks, state.bookmarks);
            state.notes = Object.assign({}, remoteState.notes, state.notes);
            await pushStateToCloud(true);
          }
          syncMeta.status = 'Synced';
          syncMeta.lastSavedAt = Date.now();
          syncMeta.error = '';
          updateTopBarUI();
          render();
        }
      } catch (e) {
        syncMeta.error = e.message || String(e);
      }
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(userStorageKey());
        if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
        const parsed = JSON.parse(raw);
        return Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed);
      } catch (e) {
        return JSON.parse(JSON.stringify(DEFAULT_STATE));
      }
    }

    function updateStudyStreak() {
      const today = new Date().toISOString().slice(0, 10);
      if (state.lastStudyDate === today) return;
      if (state.lastStudyDate) {
        const diffDays = Math.round((new Date(today) - new Date(state.lastStudyDate)) / 86400000);
        state.streakDays = diffDays === 1 ? (state.streakDays || 0) + 1 : 1;
      } else {
        state.streakDays = 1;
      }
      state.lastStudyDate = today;
    }

    function saveState(immediateCloud = false) {
      state.updatedAt = Date.now();
      state.lastSession = { view: currentView, specId: activeSpecId, updatedAt: state.updatedAt };
      updateStudyStreak();
      try {
        localStorage.setItem(userStorageKey(), JSON.stringify(state));
        syncMeta.lastSavedAt = Date.now();
        if (!supaUser) syncMeta.status = 'Saved';
      } catch (e) {}
      updateTopBarUI();
      if (supaClient && supaUser) pushStateToCloud(immediateCloud);
    }

    // Clinically safe option shuffling (locks order if dependent options like 'All of the above' exist)
    const DEPENDENT_OPT_RE = /\b(all of the above|none of the above|both [a-e] and [a-e]|options? [a-e] and [a-e]|all of these|none of these)\b/i;
    function safeShuffleOptions(options) {
      if (!Array.isArray(options) || options.length <= 1) return options || [];
      if (options.some(o => DEPENDENT_OPT_RE.test(String(o.text || '')))) return options.slice();
      return shuffleArr(options);
    }

    // Transparent Registrar-to-Fellowship difficulty classifier
    function getQuestionDifficulty(q) {
      if (q.difficulty) return q.difficulty;
      const blob = ((q.stem || '') + ' ' + (q.explanation_correct || '')).toLowerCase();
      if ((q.images && q.images.length) || /(ecmo|mas |hlh|sarnat|thompson|resistive index|eisenmenger|kanamycin|bedaquiline|dialysis|pphn|bpd|srns|kdigo|ispad|anakinra|cyclosporine|qtc|wpw|long qt)/.test(blob)) {
        return 'Fellowship';
      }
      if (/(dose|mg\/kg|mcg\/kg|ml\/kg|mmol\/l|stage |protocol|algorithm|first-line|second-line|contraindicat|differential|next step|most appropriate)/.test(blob) || (q.stem || '').length > 260) {
        return 'Senior Registrar';
      }
      return 'Registrar Core';
    }

    // Unified dynamic question & flashcard getters (retaining 100% of 1,411 MCQs + user-created MCQs)
    function getAllQuestions() {
      return [...DB.questions, ...(state.customMcqs || [])];
    }
    function isExamPrepMcq(q) {
      return !!(q && (q.question_tier === 'exam_prep' || q.origin === 'fc-paed-part2-intense-v35.5' || q.origin === 'fc-paed-part2-visual-300-v35.6'));
    }
    function filterMcqsByTier(list, tier) {
      if (!tier || tier === 'all') return list;
      if (tier === 'exam_prep') return list.filter(isExamPrepMcq);
      if (tier === 'practice') return list.filter(q => !isExamPrepMcq(q));
      return list;
    }
    function getAllFlashcards() {
      return [...ALL_FLASHCARDS, ...(state.customFlashcards || [])];
    }

    let state = loadState();

    function getHubCounts() {
      const ecgMod = (CURATED.procedures_imaging && CURATED.procedures_imaging.modules || []).find(m => m.id === 'paediatric-ecg');
      const ecgQuizCount = (ecgMod && ecgMod.quiz_cases && ecgMod.quiz_cases.length)
        || (ecgMod && ecgMod.zero_to_pro_basics && ecgMod.zero_to_pro_basics.quiz_cases && ecgMod.zero_to_pro_basics.quiz_cases.length)
        || 0;
      return {
        mcqs: DB.questions.length,
        mcqsActive: getAllQuestions ? getAllQuestions().length : DB.questions.length,
        notes: DB.study_notes.length,
        cases: (CURATED.clinical_cases || []).length,
        osce: (CURATED.osce_stations || []).length,
        images: Object.keys(IMAGES || {}).length,
        compendiumFlashcards: (CURATED.compendium_flashcards || []).length,
        totalFlashcards: ALL_FLASHCARDS.length,
        guidelines: (CURATED.v9_extensions?.verified_guidelines_registry || []).length,
        ecgQuizCount
      };
    }

    function formatCitationLabel(raw) {
      if (!raw) return '';
      const s = String(raw);
      if (!s.toLowerCase().includes('.pdf')) return s;
      return s
        .replace(/\.pdf/gi, '')
        .replace(/_/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    let currentView = 'dashboard';
    let activeProcMod = 'bedside-procedures';
    let activeProcTab = 'perform';
    let activeProcProbe = 'sector';
    let activeProcPathology = 'gm-ivh';
    let riCalc = { psv: 53.7, edv: 18.2, age: 'term', compRi: '', compSec: '' };
    let bassanCalc = { extent: 0, lat: 0, shift: 0 };
    let ecgCalc = { ageId: '8-12y', sex: 'm', rrMm: 15, qtMm: 10.5 };
    let dkaCalc = { wt: 22, severity: 'moderate', rehydHrs: 24, hgt: 18, na: 136, cl: 102, insulinRate: 0.1, bolusSub: true };
    let muirChecks = {};
    let procBookCat = 'all';
    let procBookQuery = '';
    let activeProcSheetId = 'proc-01';
    let activeSpecId = DB.specialties[0].id;
    let activeBankFilters = { spec: 'all', subspec: 'all', section: 'all', mode: 'all', tier: 'all', query: '', page: 1, ernChapter: null };
    let v39ExamBuilder = { open: false, specs: [], count: 20, mode: 'timed', pool: 'all' };
    let activeLetsStudy = { tab: 'chapters', chNum: 1, query: '', statusFilter: 'all' };
    let activeQuiz = null;    // { title, mode, questions, idx, answers, shuffleMap }
    let activeExam = null;    // { id, scope, questions, idx, answers, flagged, remainingSec, submitted, timerHandle }
    let activeFc = { deckSpec: 'all', filter: 'due', idx: 0, flipped: false, queue: [], ernChapter: null };
    let activeCase = { caseId: (CURATED.clinical_cases && CURATED.clinical_cases[0] ? CURATED.clinical_cases[0].id : ''), stageIdx: 0, chosen: {} };
    let activeEcgStage = 'stage1';
    let activeEcgAtlasIdx = 0;
    let activeOsceMode = 'approach';
    let activeOscePlaybook = 'pb-history';
    let activeWitsSys = 'wits-cardio';
    let activeOsce = { stationId: (CURATED.osce_stations && CURATED.osce_stations[0] ? CURATED.osce_stations[0].id : ''), checked: {}, timerSec: 480, timerRunning: false, timerHandle: null };
    let activeRefFilter = { cat: 'all', query: '' };
    let activeCharts = [];

    // Utilities
    // Verifiable primary clinical guidelines (chapter-specific SA NDoH STGs + official clinical societies)
    // CMSA is strictly limited to exam-structure/carousel items, NEVER clinical content!
    const STG_URL = 'https://www.health.gov.za/wp-content/uploads/2026/03/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf';
    const VERIFIED_REFS = {
      stg_ch1:   { label: 'SA NDoH Paediatric STGs Ch 1: Emergencies & Shock (Jul 2026)', url: STG_URL },
      stg_ch2:   { label: 'SA NDoH Paediatric STGs Ch 2: GI, Liver & SAM (Jul 2026)', url: STG_URL },
      stg_ch3:   { label: 'SA NDoH Paediatric STGs Ch 3: Haematology & Blood (Jul 2026)', url: STG_URL },
      stg_ch4:   { label: 'SA NDoH Paediatric STGs Ch 4: Cardiology & RHD (Jul 2026)', url: STG_URL },
      stg_ch5:   { label: 'SA NDoH Paediatric STGs Ch 5: Dermatology (Jul 2026)', url: STG_URL },
      stg_ch6:   { label: 'SA NDoH Paediatric STGs Ch 6: Renal & Electrolytes (Jul 2026)', url: STG_URL },
      stg_ch7:   { label: 'SA NDoH Paediatric STGs Ch 7: Endocrinology (Jul 2026)', url: STG_URL },
      stg_ch10:  { label: 'SA NDoH Paediatric STGs Ch 10: Tuberculosis (Jul 2026)', url: STG_URL },
      stg_ch12:  { label: 'SA NDoH Paediatric STGs Ch 12: Rheumatology & MSK (Jul 2026)', url: STG_URL },
      stg_ch13:  { label: 'SA NDoH Paediatric STGs Ch 13: Neurology & Development (Jul 2026)', url: STG_URL },
      stg_ch15:  { label: 'SA NDoH Paediatric STGs Ch 15: Respiratory (Jul 2026)', url: STG_URL },
      stg_ch16:  { label: 'SA NDoH Paediatric STGs Ch 16: ENT (Jul 2026)', url: STG_URL },
      stg_ch18:  { label: 'SA NDoH Paediatric STGs Ch 18: Poisoning (Jul 2026)', url: STG_URL },
      stg_ch19:  { label: 'SA NDoH Paediatric STGs Ch 19: Neonatology (Jul 2026)', url: STG_URL },
      stg_all:   { label: 'SA NDoH Paediatric Hospital STGs & EML (Jul 2026)', url: STG_URL },
      art_2023:  { label: 'SA NDoH 2023 ART & VTP Clinical Guidelines', url: 'https://knowledgehub.health.gov.za/system/files/elibdownloads/2023-07/National%20ART%20Clinical%20Guideline%20AR%204.5%2020230713%20Version%204%20WEB.pdf' },
      sahcs_pep: { label: 'SAHCS 2023 Post-Exposure Prophylaxis (PEP) Guidelines', url: 'https://sahivsoc.org/Files/SAHCS%202023%20PEP%20guidelines.pdf' },
      sti_sa:    { label: 'SA NDoH STI Syndromic Management Guidelines', url: 'https://www.health.gov.za/wp-content/uploads/2020/11/sti-guidelines-27-08-19.pdf' },
      who_mec:   { label: 'WHO Medical Eligibility Criteria for Contraception (MEC)', url: 'https://www.who.int/publications/i/item/9789241549158' },
      hpcsa_eth: { label: 'HPCSA Ethical Guidelines Booklets (1–16)', url: 'https://www.hpcsa.co.za/ethics' },
      child_act: { label: "SA Children's Act 38 of 2005 (Dept. of Justice)", url: 'https://www.justice.gov.za/legislation/acts/2005-038%20childrensact.pdf' },
      epi_sa:    { label: 'SA NDoH Revised EPI-SA 2024 Schedule & Catch-Up', url: 'https://knowledgehub.health.gov.za/system/files/2024-05/VACCINE%20HESITANCY%20WEBINAR_OVERVIEW%20OF%20EPI_MAY_2024_FINAL.pdf' },
      rcsa_neo:  { label: 'RCSA Newborn Resuscitation Algorithm (2025/2026)', url: 'https://resus.co.za/back-office/uploads/pdf/pdf_20260325_125323.pdf' },
      ispad:     { label: 'ISPAD 2024 Clinical Practice Consensus Guidelines', url: 'https://www.ispad.org/resources/ispad-clinical-practice-consensus-guidelines.html' },
      gina:      { label: 'GINA 2026 Global Strategy for Asthma', url: 'https://ginasthma.org/2026-gina-strategy-report/' },
      nice_cg98: { label: 'NICE CG98 Neonatal Jaundice Guideline', url: 'https://www.nice.org.uk/guidance/cg98' },
      ase_tte:   { label: 'ASE 2024 Pediatric TTE Guidelines (Lopez et al., PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/38309834/' },
      cmsa_exam: { label: 'CMSA FC Paed(SA) Part II CCA Exam Structure (2024)', url: 'https://cmsa.co.za/wp-content/uploads/2024/02/FC_PaedSA_Part_II_-_CCA_Guideline_26_2_2024.pdf' }
    };

    function getVerifiedRef(item) {
      const spec = (item.specialty_id || '').toLowerCase();
      const txt = ((item.source_document || '') + ' ' + (item.section || '') + ' ' + (item.title || '') + ' ' + (item.front || '') + ' ' + (item.stem || '')).toLowerCase();
      // 1. Exam-structure-ONLY items (never clinical topics!)
      if (/8-station|carousel|5-minute reading|automatic fail killer|anchor statement/.test(txt)) return VERIFIED_REFS.cmsa_exam;
      // 2. Specific clinical guidelines by topic
      if (/ase 2024|echocardiogra|tte/.test(txt)) return VERIFIED_REFS.ase_tte;
      if (/post-exposure prophylaxis|pep|sexual assault|thuthuzela|j88/.test(txt)) return VERIFIED_REFS.sahcs_pep;
      if (/children.?s act|form 22|form 36|s129|s130|s134|s110|ctop|corporal punishment|criminal capacity|foster|child protection|nai|abusive head trauma|sentinel injury/.test(txt)) return VERIFIED_REFS.child_act;
      if (/hpcsa|duty of candour|open disclosure|confidentiality|withholding|withdrawing|palliative|spikes|perverse incentive|popia|brain death|distributive justice/.test(txt)) return VERIFIED_REFS.hpcsa_eth;
      if (/epi-sa|immunis|vaccin|cold chain|aefi|rotavirus|bcg|hexavalent|measles-rubella|shake test/.test(txt)) return VERIFIED_REFS.epi_sa;
      if (/vaginal discharge syndrome|genital ulcer syndrome|vds|gus|syphilis|gonorrhoea|chlamydia|sti syndromic/.test(txt)) return VERIFIED_REFS.sti_sa;
      if (/contracep|who mec|implanon|dmpa|cocp|iud|migraine with aura|larc/.test(txt)) return VERIFIED_REFS.who_mec;
      if (/vtp|pmtct|dolutegravir|dtg|tld|viral load|iris|infant hiv|art clinical|paediatric hiv/.test(txt)) return VERIFIED_REFS.art_2023;
      if (/tuberculosis|tb|tbm|xpert|gastric aspirate|induced sputum|3rh|3hp|2hrze/.test(txt)) return VERIFIED_REFS.stg_ch10;
      if (/jaundice|phototherapy|bilirubin|kernicterus/.test(txt)) return VERIFIED_REFS.nice_cg98;
      if (/resuscitation|golden minute|apgar|hbb|neopuff/.test(txt)) return VERIFIED_REFS.rcsa_neo;
      if (/ispad|dka|diabetes|t1dm|mody|cfrd|insulin pump|hyperinsulinism/.test(txt)) return VERIFIED_REFS.ispad;
      if (/asthma|spacer|pmdi|salbutamol|budesonide|gina/.test(txt)) return VERIFIED_REFS.gina;
      if (/paraffin|organophosphate|paracetamol|iron tablet|amitriptyline|poisoning|toxidrome/.test(txt)) return VERIFIED_REFS.stg_ch18;
      // 3. Chapter-specific SA NDoH Paediatric STGs by specialty
      if (spec === 'neonatology') return VERIFIED_REFS.stg_ch19;
      if (spec === 'cardiology') return VERIFIED_REFS.stg_ch4;
      if (spec === 'pulmonology') return VERIFIED_REFS.stg_ch15;
      if (spec === 'gastroenterology') return VERIFIED_REFS.stg_ch2;
      if (spec === 'nephrology') return VERIFIED_REFS.stg_ch6;
      if (spec === 'endocrinology') return VERIFIED_REFS.stg_ch7;
      if (spec === 'haematology-oncology') return VERIFIED_REFS.stg_ch3;
      if (spec === 'neurology' || spec === 'neurodevelopment') return VERIFIED_REFS.stg_ch13;
      if (spec === 'rheumatology') return VERIFIED_REFS.stg_ch12;
      if (spec === 'emergency' || spec === 'picu') return VERIFIED_REFS.stg_ch1;
      if (spec === 'hiv-tb') return VERIFIED_REFS.art_2023;
      return VERIFIED_REFS.stg_all;
    }

    function verifiedRefBadge(item, darkBg = false) {
      const ref = getVerifiedRef(item || {});
      const cls = darkBg
        ? 'inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-500/20 hover:bg-teal-500/30 text-teal-200 border border-teal-400/30 text-[11px] font-semibold transition'
        : 'inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-[11px] font-semibold transition';
      return `<a href="${ref.url}" target="_blank" rel="noopener noreferrer" class="${cls}" title="Open verifiable primary clinical guideline">${esc(ref.label)} &#8599;</a>`;
    }

    function esc(str) {
      if (str === null || str === undefined) return '';
      return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function formatInlineLead(escapedLine) {
      let s = escapedLine.replace(/\*\*([^*]+)\*\*/g, '<strong class="sr-lead">$1</strong>');
      return s.replace(/^([A-Za-z0-9][A-Za-z0-9\s\/&(),–—\-]{1,42}:)(\s+)/, '<strong class="sr-lead">$1</strong>$2');
    }

    function formatStudyNotes(rawText) {
      if (!rawText) return '';
      // Normalize line endings, fix hyphenated line-wraps, and separate inline bullets
      let text = String(rawText)
        .replace(/\r\n/g, '\n')
        .replace(/([a-z])-\n([a-z])/g, '$1$2')
        .replace(/\s+[•▪►●]\s+/g, '\n• ');

      const rawLines = text.split('\n');

      // Step 1: Unwrap hard PDF line-breaks that continue the SAME paragraph or bullet
      const blocks = [];
      const isNewBlockStart = (s) => {
        if (!s) return true;
        if (/^[•\-\*▪►●]\s+/.test(s)) return true;
        if (/^\d+\.\s+/.test(s)) return true;
        if (/^[A-Z]\.\s+[A-Z]/.test(s)) return true;
        if (s.length >= 4 && s.length <= 72 && s === s.toUpperCase() && /[A-Z]{3,}/.test(s) && !/^\d/.test(s)) return true;
        if (/^(SECTION|PART|TABLE|KEY TAKEAWAYS|SUMMARY|MANAGEMENT|DIAGNOSIS|CLINICAL|PATHOPHYSIOLOGY|INVESTIGATIONS|COMPLICATIONS|PROGNOSIS|DIFFERENTIAL|TREATMENT|MONITORING|RED FLAGS|EXAM PEARLS)\b/i.test(s) && s.length <= 68 && !/[.!?]$/.test(s)) return true;
        return false;
      };

      const isHeadingBlock = (s) => {
        if (/^[A-Z]\.\s+[A-Z]{2,}/.test(s) && s.length <= 85) return true;
        if (/^\d+\.\s+[A-Z]/.test(s) && s.length <= 105 && !/[.!?]$/.test(s) && !/:\s+\S/.test(s)) return true;
        if (s.length >= 4 && s.length <= 72 && s === s.toUpperCase() && /[A-Z]{3,}/.test(s) && !/^\d/.test(s)) return true;
        return false;
      };

      let forceBreak = true;
      for (let i = 0; i < rawLines.length; i++) {
        const ln = rawLines[i].trim();
        if (!ln) {
          forceBreak = true;
          continue;
        }
        if (forceBreak || blocks.length === 0 || isNewBlockStart(ln) || isHeadingBlock(blocks[blocks.length - 1])) {
          blocks.push(ln);
        } else {
          // Join wrapped continuation line onto the previous paragraph/bullet seamlessly
          const prev = blocks[blocks.length - 1];
          blocks[blocks.length - 1] = prev.endsWith('-') ? (prev + ln) : (prev + ' ' + ln);
        }
        forceBreak = false;
      }

      // Step 2: Render clean, flowing HTML blocks
      let out = [];
      let inUl = false;
      let inOl = false;

      const closeLists = () => {
        if (inUl) { out.push('</ul>'); inUl = false; }
        if (inOl) { out.push('</ol>'); inOl = false; }
      };

      for (let i = 0; i < blocks.length; i++) {
        const ln = blocks[i];

        // Numbered or Lettered Major Section Heading (e.g. "1. Epidemiology & Clinical Classification (...)" or "A. ATRIAL SEPTAL DEFECT (ASD)")
        const isLetterHead = /^[A-Z]\.\s+[A-Z]{2,}/.test(ln) && ln.length <= 95;
        const isNumSecHead = /^\d+\.\s+[A-Z]/.test(ln) && ln.length <= 110 && !/[.]$/.test(ln) && !/:\s+\S/.test(ln) && (i + 1 < blocks.length && /^[•\-\*▪►●]/.test(blocks[i + 1]));
        if (isLetterHead || isNumSecHead) {
          closeLists();
          out.push(`<h5 class="sr-sec-head">${esc(ln)}</h5>`);
          continue;
        }

        // Numbered step (e.g., "1. Verify patient ID...")
        const olMatch = ln.match(/^\d+\.\s+(.+)$/);
        if (olMatch) {
          if (inUl) { out.push('</ul>'); inUl = false; }
          if (!inOl) { out.push('<ol class="sr-olist">'); inOl = true; }
          out.push(`<li>${formatInlineLead(esc(olMatch[1]))}</li>`);
          continue;
        }

        // Bullet line (•, -, *, ▪, ►)
        const ulMatch = ln.match(/^[•\-\*▪►●]\s+(.+)$/);
        if (ulMatch) {
          if (inOl) { out.push('</ol>'); inOl = false; }
          if (!inUl) { out.push('<ul class="sr-list">'); inUl = true; }
          out.push(`<li>${formatInlineLead(esc(ulMatch[1]))}</li>`);
          continue;
        }

        // ALL-CAPS or explicit subheading
        const isAllCaps = ln.length >= 4 && ln.length <= 72 && ln === ln.toUpperCase() && /[A-Z]{3,}/.test(ln) && !/^\d/.test(ln);
        const isSectionTitle = ln.length >= 4 && ln.length <= 68 && !/[.!?]$/.test(ln) && (
          /^(SECTION|PART|TABLE|KEY TAKEAWAYS|SUMMARY|MANAGEMENT|DIAGNOSIS|CLINICAL|PATHOPHYSIOLOGY|INVESTIGATIONS|COMPLICATIONS|PROGNOSIS|DIFFERENTIAL|TREATMENT|MONITORING|RED FLAGS|EXAM PEARLS)\b/i.test(ln)
        );
        if (isAllCaps || isSectionTitle) {
          closeLists();
          out.push(`<h6 class="sr-subhead">${esc(ln)}</h6>`);
          continue;
        }

        // Regular prose paragraph: convert dense/multi-sentence/semicolon blocks into clean vertical bullets
        const denseBullets = ln.length > 150 ? splitToCleanBullets(ln) : [ln];
        if (denseBullets.length >= 2) {
          if (inOl) { out.push('</ol>'); inOl = false; }
          if (!inUl) { out.push('<ul class="sr-list">'); inUl = true; }
          denseBullets.forEach(b => out.push(`<li>${formatInlineLead(esc(b))}</li>`));
        } else {
          closeLists();
          out.push(`<p>${formatInlineLead(esc(ln))}</p>`);
        }
      }
      closeLists();
      const sz = state.readerSize || 'md';
      return `<div class="study-reader sz-${sz}">${out.join('')}</div>`;
    }

    function renderReaderToolbar(extraHtml = '') {
      const sz = state.readerSize || 'md';
      return `
        <div class="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs">
          <div class="flex items-center gap-1.5">
            <span class="font-semibold text-slate-600 mr-1">Text Size:</span>
            <button type="button" data-reader-sz="sm" class="px-2.5 py-1 rounded-md font-semibold transition ${sz === 'sm' ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'} min-h-[44px]">A</button>
            <button type="button" data-reader-sz="md" class="px-2.5 py-1 rounded-md font-semibold transition ${sz === 'md' ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'} min-h-[44px]">A+</button>
            <button type="button" data-reader-sz="lg" class="px-2.5 py-1 rounded-md font-semibold transition ${sz === 'lg' ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'} min-h-[44px]">A++</button>
          </div>
          ${extraHtml}
        </div>
      `;
    }


    function specName(id) {
      const s = DB.specialties.find(x => x.id === id);
      return s ? s.name : id;
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('hidden');
      clearTimeout(t._to);
      t._to = setTimeout(() => t.classList.add('hidden'), 2600);
    }

    function askConfirm(title, body, onYes) {
      const m = document.getElementById('confirmModal');
      document.getElementById('confirmTitle').textContent = title;
      document.getElementById('confirmBody').textContent = body;
      m.classList.remove('hidden');
      const ok = document.getElementById('confirmOk');
      const cancel = document.getElementById('confirmCancel');
      const cleanup = () => m.classList.add('hidden');
      ok.onclick = () => { cleanup(); onYes(); };
      cancel.onclick = cleanup;
    }

    function openImageModal(imgKey, caption) {
      const src = IMAGES[imgKey];
      if (!src) return;
      const box = document.getElementById('imgModalContainer');
      if (box) {
        box.innerHTML = '';
        const img = document.createElement('img');
        img.id = 'imgModalEl';
        img.src = src;
        img.alt = caption || 'Clinical diagram or ECG';
        img.className = 'max-w-full h-auto rounded-lg shadow';
        box.appendChild(img);
      }
      document.getElementById('imgModalCaption').textContent = caption || imgKey;
      document.getElementById('imgModal').classList.remove('hidden');
    }

    document.getElementById('closeImgModal').addEventListener('click', () => {
      document.getElementById('imgModal').classList.add('hidden'); const box = document.getElementById('imgModalContainer'); if (box) box.innerHTML = '';
    });
    document.getElementById('imgModal').addEventListener('click', (e) => {
      if (e.target.id === 'imgModal') document.getElementById('imgModal').classList.add('hidden');
    });

    function recordRecent(specId, label) {
      state.recentTopics = [{ specId, label, at: Date.now() }, ...state.recentTopics.filter(x => x.label !== label)].slice(0, 6);
      saveState();
    }

    function shuffleArr(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    function formatMMSS(sec) {
      const s = Math.max(0, Math.floor(sec));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
    }

    // Study time tracker (active session)
    setInterval(() => {
      state.studySeconds += 1;
      const fmt = formatMMSS(state.studySeconds);
      const d = document.getElementById('desktopStudyTimer');
      const m = document.getElementById('mobileStudyTimer');
      if (d) d.textContent = fmt;
      if (m) m.textContent = fmt;
      if (state.studySeconds % 15 === 0) saveState();
    }, 1000);

    // Metrics computation (strictly from real recorded user activity)
    function getStats() {
      const qIds = Object.keys(state.attempts);
      const attempted = qIds.length;
      let correct = 0;
      let incorrectIds = [];
      const bySpec = {};
      DB.specialties.forEach(s => { bySpec[s.id] = { total: 0, attempted: 0, correct: 0, wrong: 0 }; });
      DB.questions.forEach(q => {
        if (bySpec[q.specialty_id]) bySpec[q.specialty_id].total++;
        const a = state.attempts[q.id];
        if (a) {
          if (bySpec[q.specialty_id]) bySpec[q.specialty_id].attempted++;
          if (a.correct) {
            correct++;
            if (bySpec[q.specialty_id]) bySpec[q.specialty_id].correct++;
          } else {
            incorrectIds.push(q.id);
            if (bySpec[q.specialty_id]) bySpec[q.specialty_id].wrong++;
          }
        }
      });
      const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
      const now = Date.now();
      let fcKnown = 0, fcRevise = 0, fcDue = 0;
      ALL_FLASHCARDS.forEach(fc => {
        const s = state.srs[fc.id];
        if (!s) { fcDue++; }
        else {
          if (s.status === 'known') fcKnown++;
          else fcRevise++;
          if (!s.dueAt || s.dueAt <= now) fcDue++;
        }
      });
      const weakSpecs = DB.specialties.filter(s => {
        const b = bySpec[s.id];
        return b && b.attempted >= 3 && (b.correct / b.attempted) < 0.7;
      });
      return {
        totalMcqs: DB.questions.length,
        attempted,
        correct,
        accuracy,
        incorrectIds,
        bookmarksCount: Object.keys(state.bookmarks).length,
        examsCount: state.examHistory.length,
        fcKnown,
        fcRevise,
        fcDue,
        bySpec,
        weakSpecs
      };
    }

    // Navigation & Mobile Drawer
    const sidebar = document.getElementById('sidebar');
    const mobileOverlay = document.getElementById('mobileOverlay');
    function openDrawer() { sidebar.classList.remove('-translate-x-full');
      const mb = document.getElementById('mobileMenuBtn'); if (mb) mb.setAttribute('aria-expanded', 'true'); mobileOverlay.classList.remove('hidden'); }
    function closeDrawer() { sidebar.classList.add('-translate-x-full');
      const mb = document.getElementById('mobileMenuBtn'); if (mb) mb.setAttribute('aria-expanded', 'false'); mobileOverlay.classList.add('hidden'); }
    document.getElementById('mobileMenuBtn').addEventListener('click', openDrawer);
    document.getElementById('closeSidebarBtn').addEventListener('click', closeDrawer);
    mobileOverlay.addEventListener('click', closeDrawer);

    function destroyCharts() {
      activeCharts.forEach(c => { try { c.destroy(); } catch (e) {} });
      activeCharts = [];
    }

    function navigate(view, opts = {}) {
      const isTopLevelViewChange = view !== currentView;
      if (activeExam && activeExam.timerHandle && view !== 'mock-exam') {
        clearInterval(activeExam.timerHandle);
        activeExam.timerHandle = null;
      }
      if (activeOsce && activeOsce.timerHandle && view !== 'osce') {
        clearInterval(activeOsce.timerHandle);
        activeOsce.timerHandle = null;
        activeOsce.timerRunning = false;
      }
      currentView = view;
      // Clear global search input & close dropdown on navigation (Phase 2.7)
      const gsInput = document.getElementById('globalSearchInput');
      const gsDrop = document.getElementById('globalSearchResults');
      if (gsInput) gsInput.value = '';
      if (gsDrop) gsDrop.classList.add('hidden');

      document.querySelectorAll('#mainNav .nav-item').forEach(btn => {
        const isCur = btn.dataset.view === view;
        btn.classList.toggle('active', isCur);
        if (isCur) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
      });
      if (!opts.skipHash) {
        const nextHash = '#' + view;
        if (window.location.hash !== nextHash) {
          window.location.hash = nextHash;
        }
      }
      closeDrawer();
      render();
      if (isTopLevelViewChange) window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    document.querySelectorAll('#mainNav .nav-item').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.view));
    });

    // Global helper functions exposed for clean dynamic buttons
    // Bedside Examination & Anti-Freeze Manual UI State
    let bmTab = 'antifreeze';
    let nelsonSecNum = 1;
    let nelsonChapFilter = 'FIRST';
    let nelsonQuery = '';
    let nelsonPacksOpen = false;
    let nelsonShowStgMaster = false;
    let nelsonRecallMode = false;
    let nelsonOpenCards = {};
    let nelsonTeachCollapsed = {};
    let nelsonQuizAnswers = {};
    let nelsonStudiedChaps = {};
    try { nelsonQuizAnswers = JSON.parse(localStorage.getItem('mayat_nelson_quiz_v12_6') || '{}'); } catch (e) { nelsonQuizAnswers = {}; }
    try { nelsonStudiedChaps = JSON.parse(localStorage.getItem('mayat_nelson_studied_v12_8') || '{}'); } catch (e) { nelsonStudiedChaps = {}; }
    function saveNelsonQuizState() {
      try { localStorage.setItem('mayat_nelson_quiz_v12_6', JSON.stringify(nelsonQuizAnswers)); } catch (e) {}
    }
    function saveNelsonStudiedState() {
      try { localStorage.setItem('mayat_nelson_studied_v12_8', JSON.stringify(nelsonStudiedChaps)); } catch (e) {}
    }

    // === v42.0 Deep Nelson 8e Segmented Reader & On-Demand 100-MCQ Chapter Loader ===
    let nelsonReaderTab = 'teach'; // 'teach' | 'diagrams' | 'stg' | 'mcqs'
    let nelsonSiStgMode = true;
    try {
      const savedSi = localStorage.getItem('mayat_nelson_si_stg_v42');
      if (savedSi !== null) nelsonSiStgMode = (savedSi === '1');
    } catch (e) {}
    const NELSON_CHAPTER_MCQ_PACKS = {
      171: {
        count: 100,
        secNum: 23,
        specialtyId: 'endocrinology',
        label: 'Diabetes Mellitus & DKA (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch171.js?v=43.2'
      },
      172: {
        count: 100,
        secNum: 23,
        specialtyId: 'endocrinology',
        label: 'Hypoglycaemia (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch172.js?v=43.2'
      },
      62: {
        count: 100,
        secNum: 11,
        specialtyId: 'neonatology',
        label: 'Neonatal Anaemia & Hyperbilirubinaemia (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch62.js?v=43.2'
      },
      78: {
        count: 100,
        secNum: 14,
        specialtyId: 'respiratory',
        label: 'Asthma (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch78.js?v=43.2'
      },
      136: {
        count: 100,
        secNum: 18,
        specialtyId: 'respiratory',
        label: 'Lower Airway, Parenchymal & Pulmonary Vascular Diseases (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch136.js?v=43.2'
      },
      143: {
        count: 100,
        secNum: 19,
        specialtyId: 'cardiology',
        label: 'Acyanotic Congenital Heart Disease (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch143.js?v=43.2'
      },
      144: {
        count: 100,
        secNum: 19,
        specialtyId: 'cardiology',
        label: 'Cyanotic Congenital Heart Disease (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch144.js?v=43.2'
      },
      162: {
        count: 100,
        secNum: 22,
        specialtyId: 'nephrology',
        label: 'Nephrotic Syndrome & Proteinuria (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch162.js?v=43.2'
      },
      163: {
        count: 100,
        secNum: 22,
        specialtyId: 'nephrology',
        label: 'Glomerulonephritis & Haematuria (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch163.js?v=43.2'
      },
      165: {
        count: 100,
        secNum: 22,
        specialtyId: 'nephrology',
        label: 'Acute & Chronic Renal Failure (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch165.js?v=43.2'
      },
      100: {
        count: 100,
        secNum: 16,
        specialtyId: 'infectious-diseases',
        label: 'Meningitis (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch100.js?v=43.2'
      },
      124: {
        count: 100,
        secNum: 16,
        specialtyId: 'hiv-tb',
        label: 'Tuberculosis (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch124.js?v=43.2'
      },
      178: {
        count: 100,
        secNum: 23,
        specialtyId: 'endocrinology',
        label: 'Adrenal Gland Dysfunction (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch178.js?v=43.2'
      },
      181: {
        count: 100,
        secNum: 24,
        specialtyId: 'neurology',
        label: 'Seizures (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch181.js?v=43.2'
      },
      73: {
        count: 100,
        secNum: 13,
        specialtyId: 'allergy_immunology',
        label: 'Lymphocyte Disorders & PIDs (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch73.js?v=43.2'
      },
      89: {
        count: 100,
        secNum: 15,
        specialtyId: 'rheumatology',
        label: 'Juvenile Idiopathic Arthritis & Rheumatology (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch89.js?v=43.2'
      },
      150: {
        count: 100,
        secNum: 20,
        specialtyId: 'haematology',
        label: 'Anemia & Haematology (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch150.js?v=43.2'
      },
      155: {
        count: 100,
        secNum: 21,
        specialtyId: 'oncology',
        label: 'Leukemia & Paediatric Oncology (Pathology & Pathophysiology)',
        file: 'assets/data/nelson-mcqs/ch155.js?v=43.2'
      }
    };
    let nelsonChMcqLoading = {};

    function getNelsonSectionSpecialtyId(secNum) {
      const map = {
        1: 'general', 2: 'developmental', 3: 'developmental', 4: 'neonatology',
        5: 'adolescent', 6: 'emergency', 7: 'genetics', 8: 'metabolic',
        9: 'neonatology', 10: 'allergy_immunology', 11: 'rheumatology', 12: 'infectious',
        13: 'gastroenterology', 14: 'respiratory', 15: 'cardiology', 16: 'haematology',
        17: 'oncology', 18: 'nephrology', 19: 'endocrinology', 20: 'neurology',
        21: 'dermatology', 22: 'orthopaedics', 23: 'endocrinology', 24: 'emergency',
        25: 'general', 26: 'general'
      };
      return map[Number(secNum)] || 'general';
    }

    function applyNelsonSiStgTransforms(escapedHtml) {
      if (!escapedHtml || !nelsonSiStgMode) return escapedHtml;
      let out = escapedHtml;
      // US -> South African STG drug names
      out = out.replace(/\b(E|e)pinephrine\b/g, (_, c) => (c === 'E' ? 'Adrenaline' : 'adrenaline') + '<span class="nelson-si-tag">SA</span>');
      out = out.replace(/\b(A|a)cetaminophen\b/g, (_, c) => (c === 'A' ? 'Paracetamol' : 'paracetamol') + '<span class="nelson-si-tag">SA</span>');
      out = out.replace(/\b(A|a)lbuterol\b/g, (_, c) => (c === 'A' ? 'Salbutamol' : 'salbutamol') + '<span class="nelson-si-tag">SA</span>');
      out = out.replace(/\b(M|m)eperidine\b/g, (_, c) => (c === 'M' ? 'Pethidine' : 'pethidine') + '<span class="nelson-si-tag">SA</span>');
      out = out.replace(/\b(P|p)henobarbital\b/g, (_, c) => (c === 'P' ? 'Phenobarbitone' : 'phenobarbitone') + '<span class="nelson-si-tag">SA</span>');
      // US -> SI unit annotations
      out = out.replace(/\bmEq\/L\b/g, 'mmol/L<span class="nelson-si-tag">SI</span>');
      out = out.replace(/(\d+(?:\.\d+)?)\s*°F\b/g, (m, fVal) => {
        const cVal = ((parseFloat(fVal) - 32) * 5 / 9).toFixed(1);
        return `${m}<span class="nelson-si-tag">${cVal} °C</span>`;
      });
      // Glucose mg/dL -> mmol/L inline annotation when glucose context is nearby
      if (/glucose|glyc|dka|diabetes|hypoglyc|hyperglyc|insulin|keton/i.test(out)) {
        out = out.replace(/(\d+(?:\.\d+)?)\s*mg\/dL\b/g, (m, mgVal) => {
          const n = parseFloat(mgVal);
          if (n >= 20 && n <= 1200) {
            return `${m}<span class="nelson-si-tag">${(n / 18).toFixed(1)} mmol/L</span>`;
          }
          return m;
        });
      }
      // Subtle scannable highlights for high-yield clinical cues (safe on escaped text)
      out = out.replace(/\b(pathognomonic|contraindicated|first-line|gold standard|hallmark|cerebral oedema|cerebral edema|anaphylaxis|ketoacidosis|septic shock|status epilepticus|hypotension|hypoglycaemia|hypoglycemia|hyperkalaemia|hyperkalemia|red flag)\b/gi, '<strong class="nelson-hl">$1</strong>');
      return out;
    }

    function formatNelsonProse(rawText) {
      if (!rawText) return '';
      return applyNelsonSiStgTransforms(esc(rawText));
    }

    function formatNelsonHtml(htmlSnippet) {
      if (!htmlSnippet || !nelsonSiStgMode) return htmlSnippet || '';
      // Transform only text segments outside HTML tags so markup stays 100% intact
      return String(htmlSnippet).split(/(<[^>]+>)/g).map((part, idx) => (idx % 2 === 1 ? part : applyNelsonSiStgTransforms(part))).join('');
    }

    // === v12.9 Intelligent MCQ-to-Study-Notes Integration ===
    let mcqReturnContext = null;
    let mcqHighlightTarget = null; // { type: 'nelson'|'lets-study'|'library', domId: '...' }

    function ensureRevisionTelemetry() {
      if (!state.revisionTelemetry || typeof state.revisionTelemetry !== 'object') {
        state.revisionTelemetry = { notesOpened: [], sectionsReviewed: {}, sectionBookmarks: {} };
      }
      if (!Array.isArray(state.revisionTelemetry.notesOpened)) state.revisionTelemetry.notesOpened = [];
      if (!state.revisionTelemetry.sectionsReviewed || typeof state.revisionTelemetry.sectionsReviewed !== 'object') state.revisionTelemetry.sectionsReviewed = {};
      if (!state.revisionTelemetry.sectionBookmarks || typeof state.revisionTelemetry.sectionBookmarks !== 'object') state.revisionTelemetry.sectionBookmarks = {};
      return state.revisionTelemetry;
    }

    function getRecommendedStudyLinks(qId) {
      const M = window.HUB_MCQ_NOTE_MAP && window.HUB_MCQ_NOTE_MAP.map;
      if (!M || !M[qId]) return [];
      return Array.isArray(M[qId]) ? M[qId] : [];
    }

    function getRevisionActivitySummary() {
      const tel = ensureRevisionTelemetry();
      const allQs = (DB && DB.questions) || [];
      let totalWrongEver = 0;
      let stillWrong = 0;
      let remediatedCorrect = 0;
      allQs.forEach(q => {
        const a = state.attempts && state.attempts[q.id];
        if (a && a.wrongCount >= 1) {
          totalWrongEver++;
          if (a.correct) remediatedCorrect++;
          else stillWrong++;
        }
      });
      return {
        totalWrongEver,
        stillWrong,
        remediatedCorrect,
        notesOpenedCount: tel.notesOpened.length,
        sectionsReviewedCount: Object.keys(tel.sectionsReviewed).length,
        bookmarkedSectionsCount: Object.keys(tel.sectionBookmarks).length,
        recentOpened: tel.notesOpened.slice(-8).reverse(),
        bookmarkedList: Object.entries(tel.sectionBookmarks).map(([k, v]) => ({ key: k, ...v })).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0))
      };
    }

    function renderMcqReturnBanner() {
      if (!mcqReturnContext) return '';
      const tel = ensureRevisionTelemetry();
      const isReviewed = !!(mcqReturnContext.bookmarkKey && tel.sectionsReviewed[mcqReturnContext.bookmarkKey]);
      const isBookmarked = !!(mcqReturnContext.bookmarkKey && tel.sectionBookmarks[mcqReturnContext.bookmarkKey]);
      const viewLabel = mcqReturnContext.fromView === 'quizzes' ? 'Interactive Quiz'
        : (mcqReturnContext.fromView === 'mock-exam' ? '50-Q Mock Exam' : 'MCQ Question Bank');
      return `
        <div class="sticky top-2 z-30 mb-4 p-3.5 rounded-2xl bg-slate-900 text-white shadow-lg border border-amber-400/50 flex flex-wrap items-center justify-between gap-2.5">
          <div class="min-w-0">
            <div class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-amber-300">
              <span>Targeted Revision Active • Session Preserved</span>
            </div>
            <div class="text-xs sm:text-sm font-semibold text-white truncate mt-0.5">
              Reviewing for ${esc(mcqReturnContext.specName)} MCQ — ${esc(mcqReturnContext.targetTitle)}
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" onclick="HUB.markCurrentRevisionReviewed()" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${isReviewed ? 'bg-emerald-600 text-white' : 'bg-white/10 hover:bg-white/20 text-emerald-200 border border-emerald-400/40'} min-h-[44px]">
              ${isReviewed ? '✓ Section Reviewed' : 'Mark Section Reviewed'}
            </button>
            <button type="button" onclick="HUB.toggleCurrentRevisionBookmark()" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${isBookmarked ? 'bg-amber-400 text-slate-950' : 'bg-white/10 hover:bg-white/20 text-amber-200 border border-amber-400/40'} min-h-[44px]">
              ${isBookmarked ? '★ Saved' : '☆ Bookmark'}
            </button>
            <button type="button" onclick="HUB.returnToOriginMcq()" class="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow min-h-[44px]">
              ← Return to ${esc(viewLabel)}
            </button>
          </div>
        </div>
      `;
    }

    function openMappedStudyTarget(target, originQId) {
      if (!target) return;
      const tel = ensureRevisionTelemetry();
      if (originQId) {
        const qObj = (DB.questions || []).find(x => x.id === originQId);
        mcqReturnContext = {
          fromView: currentView,
          qId: originQId,
          specName: qObj ? specName(qObj.specialty_id) : '',
          scrollY: window.scrollY || 0,
          targetTitle: target.title + (target.sectionLabel ? ' — ' + target.sectionLabel : ''),
          bookmarkKey: target.bookmarkKey,
          target: target,
          openedAt: Date.now()
        };
        tel.notesOpened.push({
          qId: originQId,
          bookmarkKey: target.bookmarkKey,
          source: target.source,
          badge: target.badge,
          title: target.title,
          sectionLabel: target.sectionLabel,
          target: target,
          openedAt: Date.now()
        });
        if (tel.notesOpened.length > 200) tel.notesOpened = tel.notesOpened.slice(-200);
        saveState();
      }

      if (target.source === 'nelson') {
        nelsonSecNum = Number(target.secNum) || 1;
        nelsonChapFilter = Number(target.chNum) || 'FIRST';
        const cIdx = Number(target.cardIdx) || 0;
        nelsonOpenCards[target.chNum + '_' + cIdx] = true;
        mcqHighlightTarget = { type: 'nelson', domId: 'nelson-card-' + target.chNum + '-' + cIdx };
        navigate('nelson-7e');
      } else if (target.source === 'lets-study') {
        activeLetsStudy.chNum = Number(target.ernCh) || 1;
        activeLetsStudy.tab = 'reader';
        if (!state.ernProgress) state.ernProgress = {};
        if (!state.ernProgress[activeLetsStudy.chNum]) {
          state.ernProgress[activeLetsStudy.chNum] = { status: 'in_progress', readSections: [], note: '', updatedAt: Date.now() };
          saveState();
        }
        const sIdx = Number(target.ernSecIdx);
        mcqHighlightTarget = {
          type: 'lets-study',
          domId: (sIdx >= 0) ? ('ern-sec-' + target.ernCh + '-' + sIdx) : ('ern-ch-top-' + target.ernCh)
        };
        navigate('lets-study');
      } else if (target.source === 'library') {
        activeSpecId = target.specId || activeSpecId;
        mcqHighlightTarget = { type: 'library', domId: 'lib-note-' + target.noteId };
        navigate('library');
      }

      // Smoothly scroll to the exact highlighted subsection after render
      setTimeout(() => {
        if (mcqHighlightTarget && mcqHighlightTarget.domId) {
          const el = document.getElementById(mcqHighlightTarget.domId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 120);
    }

    function getEcosystemStudyLinksForSpecialty(specId) {
      const links = [];
      // 1. Existing Study Library compendium for this specialty
      const libNote = (DB.study_notes || []).find(n => n.specialty_id === specId) ||
                      (DB.study_notes || []).find(n => (n.cross_tags || []).includes(specId));
      if (libNote) {
        links.push({
          badge: 'Study Library',
          title: libNote.title,
          onclick: `HUB.openMappedResource('library', '${specId}', '${libNote.id}', 0)`
        });
      }
      // 2. Existing LET'S STUDY (ERN) chapter for this specialty
      const ernCh = (CURATED.lets_study_ern && CURATED.lets_study_ern.chapters || []).find(c => c.mapped_specialty_id === specId);
      if (ernCh) {
        links.push({
          badge: "LET'S STUDY",
          title: `ERN Ch. ${ernCh.ch}: ${ernCh.title}`,
          onclick: `HUB.openMappedResource('lets-study', '', '', ${ernCh.ch})`
        });
      }
      // 3. Existing Nelson Essentials section for this specialty
      const specToNel = {
        'allergy-immunology': 14, 'cardiology': 19, 'endocrinology': 23, 'gastroenterology': 17,
        'hiv-tb': 16, 'infectious-diseases': 16, 'nephrology': 22, 'neurodevelopment': 2,
        'neurology': 24, 'picu': 8, 'emergency': 8, 'surgery': 17, 'haematology-oncology': 20,
        'pulmonology': 18, 'rheumatology': 15, 'psychiatry': 4, 'social-community': 1, 'neonatology': 11, 'subspecialties': 9
      };
      const nelSecNum = specToNel[specId];
      const nelSec = nelSecNum && window.HUB_NELSON_7E && window.HUB_NELSON_7E.sections.find(s => s.secNum === nelSecNum);
      if (nelSec) {
        links.push({
          badge: 'Nelson Essentials',
          title: `Sec ${nelSec.secNum}: ${nelSec.title}`,
          onclick: `HUB.openMappedResource('nelson', '', '', ${nelSec.secNum})`
        });
      }
      return links;
    }

    function renderEcosystemStudyBar(specId, label) {
      const links = getEcosystemStudyLinksForSpecialty(specId);
      if (!links.length) return '';
      return `
        <div class="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2">
          <div class="text-[11px] font-extrabold uppercase tracking-wide text-indigo-900">${esc(label || 'Connected Study Notes & Revision Resources')}</div>
          <div class="flex flex-wrap gap-2">
            ${links.map(lk => `
              <button type="button" onclick="${lk.onclick}" class="px-3 py-1.5 rounded-lg bg-white hover:bg-indigo-100 border border-indigo-200 text-xs font-bold text-slate-800 shadow-sm transition min-h-[44px]">
                <span class="text-indigo-700">${esc(lk.badge)}:</span> ${esc(lk.title)} →
              </button>
            `).join('')}
            <button type="button" onclick="HUB.startQuiz('random20', '${esc(specId)}')" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-sm transition min-h-[44px]">
              Practice ${esc(specName(specId))} MCQs →
            </button>
          </div>
          ${window.STG_MODULE ? window.STG_MODULE.renderStgLinksForSpecialty(specId) : ''}
        </div>
      `;
    }

    function renderEvidenceBasedRevisionPanel() {
      const rev = getRevisionActivitySummary();
      const st = getStats();
      const wrongBySpec = {};
      (DB.questions || []).forEach(q => {
        const a = state.attempts && state.attempts[q.id];
        if (a && a.wrongCount >= 1) {
          if (!wrongBySpec[q.specialty_id]) wrongBySpec[q.specialty_id] = { specId: q.specialty_id, misses: 0, stillWrong: 0, sampleQId: q.id };
          wrongBySpec[q.specialty_id].misses += a.wrongCount;
          if (!a.correct) wrongBySpec[q.specialty_id].stillWrong++;
        }
      });
      const topGapSpecs = Object.values(wrongBySpec).sort((a, b) => b.stillWrong - a.stillWrong || b.misses - a.misses).slice(0, 3);
      const hasActivity = st.attempted > 0 || rev.notesOpenedCount > 0 || rev.sectionsReviewedCount > 0;

      return `
        <div class="bg-white rounded-2xl border border-indigo-200 p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700">Unified Ecosystem • Real Recorded Activity Only</span>
              <h3 class="text-base font-extrabold text-slate-900">Evidence-Based Revision Recommendations</h3>
            </div>
            <button type="button" onclick="HUB.navigate('tracker')" class="text-xs font-bold text-teal-700 hover:underline">Full Analytics →</button>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-lg font-extrabold text-slate-900">${st.attempted > 0 ? st.accuracy + '%' : '—'}</div>
              <div class="text-[11px] font-semibold text-slate-600">MCQ Accuracy (${st.attempted} done)</div>
            </div>
            <div class="p-3 rounded-xl bg-rose-50 border border-rose-200">
              <div class="text-lg font-extrabold text-rose-700">${rev.stillWrong}</div>
              <div class="text-[11px] font-semibold text-rose-900">Active Missed MCQs</div>
            </div>
            <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200">
              <div class="text-lg font-extrabold text-indigo-700">${rev.sectionsReviewedCount}</div>
              <div class="text-[11px] font-semibold text-indigo-900">Study Sections Reviewed</div>
            </div>
            <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
              <div class="text-lg font-extrabold text-emerald-700">${rev.remediatedCorrect}</div>
              <div class="text-[11px] font-semibold text-emerald-900">Remediated (Wrong → Right)</div>
            </div>
          </div>

          ${!hasActivity ? `
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
              No simulated readiness score is shown here. Complete your first MCQ quiz or open a study section to generate personalised, evidence-based revision recommendations from your real performance.
            </div>
          ` : (topGapSpecs.length ? `
            <div class="space-y-2">
              <div class="text-xs font-extrabold uppercase tracking-wide text-slate-500">Priority Knowledge Gaps to Close Next</div>
              ${topGapSpecs.map(g => {
                const links = getRecommendedStudyLinks(g.sampleQId);
                return `
                  <div class="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div class="text-xs text-slate-800">
                      <span class="font-extrabold text-slate-900">${esc(specName(g.specId))}:</span>
                      You have ${g.stillWrong} active missed question${g.stillWrong === 1 ? '' : 's'} (${g.misses} total misses). Review the linked study material and re-attempt to lock in mastery.
                    </div>
                    <div class="flex flex-wrap gap-1.5 shrink-0">
                      ${links.length ? `<button type="button" onclick="HUB.reviewStudySectionFromMcq('${g.sampleQId}', 0)" class="px-3 py-1.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold min-h-[44px]">Review Study Material →</button>` : ''}
                      <button type="button" onclick="HUB.startQuiz('incorrect', '${g.specId}')" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold min-h-[44px]">Re-attempt Missed</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `
            <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold">
              Great work — you have no unresolved repeated mistakes right now. Try a Mixed-Specialty Registrar Quiz or a 50-Q Mock Exam to test new areas.
            </div>
          `)}
        </div>
      `;
    }

    function renderRecommendedStudyMaterial(q) {
      const links = getRecommendedStudyLinks(q.id);
      const tel = ensureRevisionTelemetry();

      const stgMcqBlock = (window.STG_MODULE ? window.STG_MODULE.renderStgLinksForMcq(q.id) : '');
      if (!links.length) {
        return `
          <div class="mt-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div class="text-xs font-extrabold uppercase tracking-wide text-slate-700">Recommended Study Material</div>
            <p class="text-xs text-slate-600">No directly linked study note available yet.</p>
          </div>
          ${stgMcqBlock}
        `;
      }

      return `
        <div class="mt-2.5 p-4 rounded-xl bg-indigo-50/80 border-2 border-indigo-200 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-xs font-extrabold uppercase tracking-wide text-indigo-900">Recommended Study Material</div>
              <p class="text-[11px] text-indigo-900/80 mt-0.5">1. Review why your answer was wrong → 2. Open the exact study section below → 3. Consolidate → 4. Return to this MCQ with your session preserved.</p>
            </div>
            <span class="px-2 py-0.5 rounded-full bg-indigo-700 text-white text-[10px] font-extrabold">${links.length} Verified ${links.length === 1 ? 'Link' : 'Links'}</span>
          </div>
          <div class="space-y-2">
            ${links.map((lk, idx) => {
              const isRev = !!(lk.bookmarkKey && tel.sectionsReviewed[lk.bookmarkKey]);
              const isBm = !!(lk.bookmarkKey && tel.sectionBookmarks[lk.bookmarkKey]);
              const badgeCls = lk.source === 'library'
                ? 'bg-teal-100 text-teal-900 border-teal-300'
                : (lk.source === 'lets-study' ? 'bg-amber-100 text-amber-900 border-amber-300' : 'bg-indigo-100 text-indigo-900 border-indigo-300');
              return `
                <div class="p-3 rounded-xl bg-white border border-indigo-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div class="min-w-0 space-y-0.5">
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span class="px-2 py-0.5 rounded-md border text-[10px] font-extrabold uppercase tracking-wide ${badgeCls}">${esc(lk.badge)}</span>
                      <span class="text-[11px] font-semibold text-slate-500">${esc(specName(q.specialty_id))}</span>
                      ${isRev ? '<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">✓ Reviewed</span>' : ''}
                    </div>
                    <div class="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">${esc(lk.title)}</div>
                    <div class="text-xs text-slate-600 leading-snug">Section: <span class="font-semibold text-slate-800">${esc(lk.sectionLabel)}</span></div>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                    <button type="button" onclick="HUB.reviewStudySectionFromMcq('${q.id}', ${idx})" class="px-3.5 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-extrabold shadow-sm transition">
                      Review This Section →
                    </button>
                    <button type="button" onclick="HUB.toggleSectionBookmark('${q.id}', ${idx})" class="px-2.5 py-2 rounded-xl border text-xs font-bold transition ${isBm ? 'bg-amber-50 border-amber-400 text-amber-900' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'}" title="Bookmark this study section for later revision">
                      ${isBm ? '★ Saved' : '☆ Save'}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
        ${stgMcqBlock}
      `;
    }
    let bmAgeCode = '3A';
    let bmSysCode = '4A';
    let bmDomain = 'ALL';
    let bmQuery = '';
    let bmExpandedPres = null;
    let bmScenarioSub = 'osce';
    let bmRapidQuery = '';
    let bmRevealedTemplates = {};
    let bmColdCallIdx = null;
    let bmWardSub = 'ward';
    let bmExpandedOsce = { 1: true };

    let offlineCacheStatus = '';
    async function cacheAllOffline() {
      const urls = [
        './', './index.html', './manifest.webmanifest', './assets/css/styles.css?v=26.0',
        './assets/vendor/tailwind.min.js', './assets/vendor/chart.umd.min.js',
        './assets/vendor/lucide.min.js', './assets/vendor/supabase.min.js',
        './assets/img/icon-192.png', './assets/img/icon-512.png', './assets/img/naushad-family-hero.webp?v=25.0',
        './assets/js/app.js?v=26.0', './assets/js/ventilator-module.js?v=26.0',
        './assets/js/tb-hiv-corner-module.js?v=26.0', './assets/js/paed-protocols-module.js?v=26.0',
        './assets/js/sound-lab-module.js?v=26.0', './assets/js/safety-triage-module.js?v=26.0',
        './assets/js/iv-clash-guard-module.js?v=26.0', './assets/js/trajectory-engine-module.js?v=26.0',
        './assets/js/growth-detective-module.js?v=26.0', './assets/js/palf-module.js?v=26.0',
        './assets/js/specialty-emergencies-module.js?v=26.0', './assets/js/realtime-pt-module.js?v=26.0',
        './assets/js/crash-card-module.js?v=26.0', './assets/js/tox-blood-module.js?v=26.0',
        './assets/js/abx-stewardship-module.js?v=26.0', './assets/js/blood-gas-module.js?v=26.0',
        './assets/js/scanner-module.js?v=26.0', './assets/js/scanner-kb.js?v=26.0',
        './assets/js/scanner-sanitiser.js?v=26.0',
        './assets/data/hub-paed-protocols.js?v=26.0', './assets/data/hub-tb-hiv-corner.js?v=26.0',
        './assets/data/hub-ventilators.js?v=26.0', './assets/data/hub-palf.js?v=26.0',
        './assets/data/hub-specialty-emergencies.js?v=26.0', './assets/data/hub-crash-tox-abx.js?v=26.0',
        './assets/data/hub-blood-gas.js?v=26.0', './assets/data/hub-apls.js?v=26.0',
        './assets/data/hub-dosing-formulary.js?v=26.0', './assets/data/hub-registrar-manual.js?v=26.0',
        './assets/data/hub-clinical-guides.js?v=26.0', './assets/data/hub-db.js?v=26.0',
        './assets/data/hub-nelson-7e.js?v=26.0', './assets/data/hub-stg-eml.js?v=26.0',
        './assets/data/hub-curated.js?v=26.0', './assets/data/hub-mcq-note-map.js?v=26.0',
        './assets/data/hub-images.js?v=26.0'
      ];
      offlineCacheStatus = 'Caching all ward files…';
      render();
      try {
        if ('caches' in window) {
          const cache = await caches.open('mayat-hub-v26.0');
          let ok = 0;
          for (const u of urls) {
            try {
              const r = await fetch(u, { cache: 'no-cache' });
              if (r && r.ok) { await cache.put(u, r.clone()); ok++; }
            } catch (_) {}
          }
          offlineCacheStatus = 'Offline Ready (' + ok + '/' + urls.length + ' cached)';
          if (typeof showToast === 'function') showToast(offlineCacheStatus);
        }
        if (navigator.serviceWorker && navigator.serviceWorker.controller) {
          navigator.serviceWorker.controller.postMessage({ type: 'CACHE_ALL_OFFLINE', urls });
        }
      } catch (e) {
        offlineCacheStatus = 'Offline cache updated locally';
      }
      render();
    }

    window.HUB = {
      setProcMod(modId) { if (modId) { activeProcMod = modId; } if (currentView === 'procedures') render(); },
      refreshStudyLibraryIfActive() { if (currentView === 'library') render(); },
      renderCurrentView() { render(); },
      cacheAllOffline,
      openImagingScanner() {
        if (window.SCANNER_MODULE && typeof window.SCANNER_MODULE.setCategory === 'function') {
          window.SCANNER_MODULE.setCategory('cxr');
        }
        navigate('scanner');
      },
      openEcgScanner() {
        if (window.SCANNER_MODULE && typeof window.SCANNER_MODULE.setCategory === 'function') {
          window.SCANNER_MODULE.setCategory('ecg');
        }
        navigate('scanner');
      },
      openVentDialSim() {
        if (window.VENTILATOR_MODULE && typeof window.VENTILATOR_MODULE.setTab === 'function') {
          window.VENTILATOR_MODULE.setTab('dial-sim');
        }
        navigate('ventilators');
      },
      setBmTab(t) { bmTab = t; render(); },
      setNelsonSec(num) { nelsonSecNum = Number(num) || 1; nelsonChapFilter = 'FIRST'; nelsonOpenCards = {}; nelsonShowStgMaster = false; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); },
      setNelsonChap(val) { nelsonChapFilter = val === 'ALL' ? 'ALL' : Number(val); render(); },
      setNelsonQuery(q) {
        nelsonQuery = q || '';
        const inp = document.getElementById('nelsonSearchInput');
        if (inp && inp.value !== nelsonQuery) inp.value = nelsonQuery;
        const box = document.getElementById('nelsonSearchResultsWrap');
        if (box && typeof renderNelson7e === 'function') {
          const tmp = document.createElement('div');
          tmp.innerHTML = renderNelson7e();
          const fresh = tmp.querySelector('#nelsonSearchResultsWrap');
          if (fresh) { box.innerHTML = fresh.innerHTML; return; }
        }
        render();
      },
      toggleNelsonPacks() {
        nelsonPacksOpen = !nelsonPacksOpen;
        render();
      },
      toggleNelsonRecall() { nelsonRecallMode = !nelsonRecallMode; render(); },
      toggleNelsonCard(cardKey) { nelsonOpenCards[cardKey] = (nelsonOpenCards[cardKey] === false) ? true : (nelsonOpenCards[cardKey] === true ? false : false); render(); },
      toggleNelsonTeachMe(chNum) { nelsonTeachCollapsed[chNum] = !nelsonTeachCollapsed[chNum]; render(); },
      setNelsonReaderTab(tab) {
        nelsonReaderTab = tab || 'teach';
        render();
      },
      toggleNelsonSiStg() {
        nelsonSiStgMode = !nelsonSiStgMode;
        try { localStorage.setItem('mayat_nelson_si_stg_v42', nelsonSiStgMode ? '1' : '0'); } catch (e) {}
        render();
        showToast(nelsonSiStgMode ? 'SI · SA STG mode ON (adrenaline, paracetamol, salbutamol, SI units)' : 'US Textbook mode (original Nelson 8e wording)');
      },
      openNelsonChapterDirect(secNum, chNum, tab) {
        nelsonSecNum = Number(secNum) || 1;
        nelsonChapFilter = Number(chNum);
        if (tab) nelsonReaderTab = tab;
        nelsonQuery = '';
        nelsonPacksOpen = false;
        nelsonOpenCards = {};
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      loadAndStartNelsonChMcqs(chNum, mode, count) {
        const num = Number(chNum);
        const pack = NELSON_CHAPTER_MCQ_PACKS[num];
        if (!pack) { showToast('Chapter MCQ pack not yet installed.'); return; }
        const launch = (qs) => {
          if (!Array.isArray(qs) || !qs.length) { showToast('Could not load chapter MCQs.'); return; }
          // Merge into DB.questions (deduped) so attempts, review, and mastery tracking work seamlessly
          const existingIds = new Set((DB.questions || []).map(q => q.id));
          qs.forEach(q => {
            if (!existingIds.has(q.id)) {
              DB.questions.push(q);
              existingIds.add(q.id);
            }
          });
          const qCount = Math.min(Number(count) || 15, qs.length);
          const mins = mode === 'timed' ? Math.max(20, Math.round(qCount * 1.2)) : 0;
          this.startV39Exam({
            customPool: qs,
            mode: mode || 'instant',
            count: qCount,
            mins: mins,
            pool: (mode === 'instant' && qCount < qs.length) ? 'unseen' : 'all',
            title: `Nelson Ch. ${num}: ${pack.label} (${qCount} Q)`
          });
        };
        if (window.HUB_NELSON_CH_MCQS && Array.isArray(window.HUB_NELSON_CH_MCQS[num]) && window.HUB_NELSON_CH_MCQS[num].length) {
          launch(window.HUB_NELSON_CH_MCQS[num]);
          return;
        }
        if (nelsonChMcqLoading[num]) return;
        nelsonChMcqLoading[num] = true;
        render();
        const sc = document.createElement('script');
        sc.src = pack.file;
        sc.onload = () => {
          nelsonChMcqLoading[num] = false;
          const loaded = window.HUB_NELSON_CH_MCQS && window.HUB_NELSON_CH_MCQS[num];
          if (loaded && loaded.length) {
            launch(loaded);
          } else {
            render();
            showToast('Chapter MCQ pack loaded empty — please refresh.');
          }
        };
        sc.onerror = () => {
          nelsonChMcqLoading[num] = false;
          render();
          showToast('Could not load ' + pack.file + ' — check that assets/data/nelson-mcqs/ch' + num + '.js is uploaded.');
        };
        document.head.appendChild(sc);
      },
      openNelsonDiagram(chNum, figIdx) {
        const N = window.HUB_NELSON_8E || window.HUB_NELSON_7E;
        if (!N || !N.sections) return;
        let fig = null, chTitle = '';
        for (const s of N.sections) {
          const c = (s.chapters || []).find(x => x.num === Number(chNum));
          if (c && c.diagrams && c.diagrams[figIdx]) { fig = c.diagrams[figIdx]; chTitle = c.title; break; }
        }
        if (!fig) return;
        let modal = document.getElementById('nelsonDiagramLightbox');
        if (!modal) {
          modal = document.createElement('div');
          modal.id = 'nelsonDiagramLightbox';
          modal.className = 'nelson-lightbox';
          modal.setAttribute('role', 'dialog');
          modal.setAttribute('aria-modal', 'true');
          modal.onclick = function(e) { if (e.target === modal) HUB.closeNelsonDiagram(); };
          document.body.appendChild(modal);
        }
        modal.innerHTML = `
          <div class="nelson-lightbox-panel" onclick="event.stopPropagation()">
            <div class="flex items-center justify-between gap-3 pb-3 border-b border-slate-200">
              <div class="min-w-0">
                <span class="inline-block px-2 py-0.5 rounded-md bg-teal-700 text-white text-[11px] font-extrabold uppercase tracking-wide">${esc(fig.figId || 'Figure')}</span>
                <span class="ml-1.5 text-xs font-bold text-slate-500">Ch. ${chNum}: ${esc(chTitle)} · PDF p. ${fig.pdfPage || ''}</span>
              </div>
              <button type="button" onclick="HUB.closeNelsonDiagram()" aria-label="Close diagram" class="min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-base flex items-center justify-center shrink-0">✕</button>
            </div>
            <div class="my-3 rounded-xl bg-white border border-slate-200 p-2 flex items-center justify-center overflow-auto max-h-[62vh]">
              <img src="${esc(fig.src)}" alt="${esc(fig.caption || fig.figId)}" class="max-w-full h-auto rounded-lg object-contain" />
            </div>
            <div class="space-y-2 text-xs sm:text-sm">
              <p class="font-bold text-slate-900 leading-relaxed">${esc(fig.caption || '')}</p>
              ${fig.context ? `<div class="p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-950 leading-relaxed"><strong class="text-teal-800">Clinical Context:</strong> ${esc(fig.context)}</div>` : ''}
            </div>
          </div>
        `;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      },
      closeNelsonDiagram() {
        const modal = document.getElementById('nelsonDiagramLightbox');
        if (modal) modal.style.display = 'none';
        document.body.style.overflow = '';
      },
      setAllNelsonCards(chNum, openState) {
        const N = window.HUB_NELSON_8E || window.HUB_NELSON_7E;
        const sec = N && N.sections.find(s => s.secNum === nelsonSecNum);
        const ch = sec && sec.chapters.find(c => c.num === chNum);
        if (ch && ch.cards) { ch.cards.forEach((_, ci) => { nelsonOpenCards[chNum + '_' + ci] = !!openState; }); }
        render();
      },
      toggleNelsonStudied(chNum) {
        nelsonStudiedChaps[chNum] = !nelsonStudiedChaps[chNum];
        saveNelsonStudiedState();
        render();
      },
      revealRecallTerm(el) { if (el && el.classList) el.classList.toggle('revealed'); },
      toggleNelsonStgMaster() { nelsonShowStgMaster = !nelsonShowStgMaster; render(); },
      scrollToNelsonQuiz() { const el = document.getElementById('nelsonSectionQuiz'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
      reviewStudySectionFromMcq(qId, linkIdx) {
        const links = getRecommendedStudyLinks(qId);
        const target = links[Number(linkIdx) || 0];
        if (!target) return;
        openMappedStudyTarget(target, qId);
      },
      openSavedStudySection(bookmarkKey) {
        const tel = ensureRevisionTelemetry();
        const item = tel.sectionBookmarks[bookmarkKey] || (tel.notesOpened.slice().reverse().find(x => x.bookmarkKey === bookmarkKey));
        if (item && item.target) {
          mcqReturnContext = null;
          openMappedStudyTarget(item.target, null);
        }
      },
      toggleSectionBookmark(qId, linkIdx) {
        const links = getRecommendedStudyLinks(qId);
        const lk = links[Number(linkIdx) || 0];
        if (!lk || !lk.bookmarkKey) return;
        const tel = ensureRevisionTelemetry();
        if (tel.sectionBookmarks[lk.bookmarkKey]) {
          delete tel.sectionBookmarks[lk.bookmarkKey];
          showToast('Removed study section bookmark.');
        } else {
          tel.sectionBookmarks[lk.bookmarkKey] = {
            title: lk.title,
            sectionLabel: lk.sectionLabel,
            badge: lk.badge,
            source: lk.source,
            target: lk,
            savedAt: Date.now()
          };
          showToast('Study section bookmarked for revision!');
        }
        saveState();
        render();
      },
      toggleCurrentRevisionBookmark() {
        if (!mcqReturnContext || !mcqReturnContext.bookmarkKey || !mcqReturnContext.target) return;
        const tel = ensureRevisionTelemetry();
        const k = mcqReturnContext.bookmarkKey;
        const t = mcqReturnContext.target;
        if (tel.sectionBookmarks[k]) {
          delete tel.sectionBookmarks[k];
          showToast('Removed study section bookmark.');
        } else {
          tel.sectionBookmarks[k] = { title: t.title, sectionLabel: t.sectionLabel, badge: t.badge, source: t.source, target: t, savedAt: Date.now() };
          showToast('Study section bookmarked for revision!');
        }
        saveState();
        render();
      },
      markCurrentRevisionReviewed() {
        if (!mcqReturnContext || !mcqReturnContext.bookmarkKey || !mcqReturnContext.target) return;
        const tel = ensureRevisionTelemetry();
        const k = mcqReturnContext.bookmarkKey;
        const t = mcqReturnContext.target;
        tel.sectionsReviewed[k] = { title: t.title, sectionLabel: t.sectionLabel, badge: t.badge, source: t.source, target: t, reviewedAt: Date.now() };
        saveState();
        showToast('Marked study section as reviewed ✓');
        render();
      },
      openMappedResource(source, specId, noteId, num) {
        mcqReturnContext = null;
        if (source === 'library') {
          activeSpecId = specId || activeSpecId;
          mcqHighlightTarget = noteId ? { type: 'library', domId: 'lib-note-' + noteId } : null;
          navigate('library');
          if (noteId) setTimeout(() => { const el = document.getElementById('lib-note-' + noteId); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 120);
        } else if (source === 'lets-study') {
          activeLetsStudy.chNum = Number(num) || 1;
          activeLetsStudy.tab = 'reader';
          navigate('lets-study');
        } else if (source === 'nelson') {
          nelsonSecNum = Number(num) || 1;
          nelsonChapFilter = 'FIRST';
          navigate('nelson-7e');
        }
      },
      returnToOriginMcq() {
        if (!mcqReturnContext) return;
        const ctx = mcqReturnContext;
        mcqReturnContext = null;
        mcqHighlightTarget = null;
        navigate(ctx.fromView || 'mcq-bank');
        setTimeout(() => {
          const qCard = document.getElementById('mcq-card-' + ctx.qId);
          if (qCard) qCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          else if (ctx.scrollY) window.scrollTo({ top: ctx.scrollY, behavior: 'smooth' });
        }, 100);
      },
      answerNelsonQuiz(secNum, qIdx, optIdx) {
        const key = secNum + '_' + qIdx;
        if (nelsonQuizAnswers[key] !== undefined) return;
        nelsonQuizAnswers[key] = optIdx;
        saveNelsonQuizState();
        render();
      },
      resetNelsonQuiz(secNum) {
        for (let i = 0; i < 10; i++) delete nelsonQuizAnswers[secNum + '_' + i];
        saveNelsonQuizState();
        render();
      },
      setBmAge(c) { bmAgeCode = c; render(); },
      setBmSys(c) { bmSysCode = c; render(); },
      setBmDomain(d) { bmDomain = d; bmExpandedPres = null; render(); },
      setBmQuery(q) {
        bmQuery = q || '';
        const box = document.getElementById('bmPresList');
        const cnt = document.getElementById('bmPresCount');
        if (box && typeof renderBedsideManual === 'function') {
          const tmp = document.createElement('div');
          tmp.innerHTML = renderBedsideManual();
          const fresh = tmp.querySelector('#bmPresList');
          const freshCnt = tmp.querySelector('#bmPresCount');
          if (fresh) {
            box.innerHTML = fresh.innerHTML;
            if (cnt && freshCnt) cnt.textContent = freshCnt.textContent;
            return;
          }
        }
        render();
      },
      toggleBmPres(code) { bmExpandedPres = (bmExpandedPres === code) ? null : code; render(); },
      setBmScenarioSub(s) { bmScenarioSub = s; render(); },
      setBmRapidQuery(q) {
        bmRapidQuery = q || '';
        const box = document.getElementById('bmRapidList');
        if (box && typeof renderBedsideManual === 'function') {
          const tmp = document.createElement('div');
          tmp.innerHTML = renderBedsideManual();
          const fresh = tmp.querySelector('#bmRapidList');
          if (fresh) { box.innerHTML = fresh.innerHTML; return; }
        }
        render();
      },
      toggleBmTemplate(idx) { bmRevealedTemplates[idx] = !bmRevealedTemplates[idx]; render(); },
      revealAllBmTemplates(show) {
        const list = (window.SA_REGISTRAR_MANUAL && window.SA_REGISTRAR_MANUAL.antiFreeze && window.SA_REGISTRAR_MANUAL.antiFreeze.verbalTemplates) || [];
        list.forEach((_, i) => { bmRevealedTemplates[i] = !!show; });
        render();
      },
      randomColdCall() {
        const list = (window.SA_REGISTRAR_MANUAL && window.SA_REGISTRAR_MANUAL.antiFreeze && window.SA_REGISTRAR_MANUAL.antiFreeze.verbalTemplates) || [];
        if (!list.length) return;
        let next = Math.floor(Math.random() * list.length);
        if (list.length > 1 && next === bmColdCallIdx) next = (next + 1) % list.length;
        bmColdCallIdx = next;
        bmRevealedTemplates[next] = false;
        render();
      },
      toggleBmOsce(num) { bmExpandedOsce[num] = !bmExpandedOsce[num]; render(); },
      setBmWardSub(s) { bmWardSub = s; render(); },
      setNeoModule(id) { activeNeoModule = id; render(); },
      setNeoWeight(val) { neoResusWeight = parseFloat(val) || 3.0; render(); },
      setThompson(k, val) { neoThompson[k] = Number(val) || 0; render(); },
      answerNeoCheck(qKey, optIdx) { neoQuizAnswers[qKey] = optIdx; render(); },
      toggleNeoDone(id, goNext, nextId) {
        if (!neoDoneModules.includes(id)) neoDoneModules.push(id);
        else if (!goNext) neoDoneModules = neoDoneModules.filter(x => x !== id);
        saveNeoDone();
        if (goNext && nextId) { activeNeoModule = nextId; window.scrollTo({ top: 0, behavior: 'smooth' }); }
        render();
      },
      openChbahNotes() {
        activeSpecId = 'neonatology';
        HUB.navigate('library');
      },
      openNeonatalFlashcards() {
        activeFc.deckSpec = 'neonatology';
        activeFc.filter = 'all';
        activeFc.idx = 0;
        activeFc.flipped = false;
        HUB.navigate('flashcards');
      },
      setEcgStage(st) { activeEcgStage = st; render(); },
      setEcgAtlas(idx) { activeEcgAtlasIdx = idx; render(); },
      updateEcgCalc(k, val) { ecgCalc[k] = val; render(); },
      setOsceMode(m) { activeOsceMode = m; render(); },
      setOscePlaybook(id) { activeOscePlaybook = id; render(); },
      openOsceFlashcards() {
        activeFc.deckSpec = 'social-community';
        activeFc.filter = 'all';
        activeFc.idx = 0;
        activeFc.flipped = false;
        HUB.navigate('flashcards');
      },
      openOsceNotes() {
        activeSpecId = 'social-community';
        HUB.navigate('library');
      },
      setWitsSys(id) { activeWitsSys = id; render(); },
      setSkillsSubtab(t) { activeSkillsSubtab = t; render(); },
      setSkillsSys(id) { activeSkillsSys = id; render(); },
      toggleSkillCheck(k) { skillsChecked[k] = !skillsChecked[k]; saveSkillsChecked(); render(); },
      openEcgFlashcards() {
        activeFc.deckSpec = 'cardiology';
        activeFc.filter = 'all';
        activeFc.idx = 0;
        activeFc.flipped = false;
        HUB.navigate('flashcards');
      },
      openEcgMcqs() { HUB.practiceSpecialty('cardiology'); },
      openDangorFlashcards() {
        activeFc.deckSpec = 'social-community';
        activeFc.filter = 'all';
        activeFc.idx = 0;
        activeFc.flipped = false;
        HUB.navigate('flashcards');
      },
      openDangorMcqs() { HUB.practiceSpecialty('social-community'); },

      navigate,
      formatStudyNotes,
      openImageModal,
      openSpecialty(specId) {
        activeSpecId = specId;
        recordRecent(specId, specName(specId));
        navigate('library');
      },
      practiceSpecialty(specId) {
        activeBankFilters = { spec: specId, subspec: 'all', section: 'all', mode: 'all', query: '', exactId: null, page: 1, ernChapter: null };
        recordRecent(specId, specName(specId) + ' MCQs');
        navigate('mcq-bank');
      },
      openSpecificMcq(qId) {
        const q = (DB.questions || []).find(x => x.id === qId);
        activeBankFilters = { spec: q ? q.specialty_id : 'all', subspec: 'all', section: 'all', mode: 'all', query: '', exactId: qId, page: 1, ernChapter: null };
        navigate('mcq-bank');
      },
      setLetsStudyTab(tab) {
        activeLetsStudy.tab = tab;
        render();
      },
      setLetsStudyFilter(status) {
        activeLetsStudy.statusFilter = status;
        render();
      },
      setLetsStudyQuery(q) {
        activeLetsStudy.query = q;
        const box = document.getElementById('ernChapterGrid');
        if (box && typeof renderLetsStudy === 'function') {
          const tmp = document.createElement('div');
          tmp.innerHTML = renderLetsStudy();
          const fresh = tmp.querySelector('#ernChapterGrid');
          if (fresh) { box.innerHTML = fresh.innerHTML; return; }
        }
        render();
      },
      openLetsStudyChapter(chNum) {
        activeLetsStudy.chNum = Number(chNum);
        activeLetsStudy.tab = 'reader';
        if (!state.ernProgress) state.ernProgress = {};
        if (!state.ernProgress[chNum]) {
          state.ernProgress[chNum] = { status: 'in_progress', readSections: [], note: '', updatedAt: Date.now() };
          saveState();
        }
        const chObj = (CURATED.lets_study_ern && CURATED.lets_study_ern.chapters || []).find(c => c.ch === Number(chNum));
        if (chObj) recordRecent(chObj.mapped_specialty_id, 'ERN Ch ' + chNum + ': ' + chObj.title);
        navigate('lets-study');
      },
      setErnStatus(chNum, status) {
        if (!state.ernProgress) state.ernProgress = {};
        const cur = state.ernProgress[chNum] || { status: 'not_started', readSections: [], note: '', updatedAt: 0 };
        cur.status = status;
        cur.updatedAt = Date.now();
        state.ernProgress[chNum] = cur;
        saveState();
        showToast('Chapter ' + chNum + ' marked: ' + status.replace('_', ' '));
        render();
      },
      toggleErnSection(chNum, secIdx) {
        if (!state.ernProgress) state.ernProgress = {};
        const cur = state.ernProgress[chNum] || { status: 'in_progress', readSections: [], note: '', updatedAt: 0 };
        const arr = Array.isArray(cur.readSections) ? cur.readSections : [];
        if (arr.includes(secIdx)) cur.readSections = arr.filter(x => x !== secIdx);
        else cur.readSections = [...arr, secIdx];
        if (cur.status === 'not_started') cur.status = 'in_progress';
        cur.updatedAt = Date.now();
        state.ernProgress[chNum] = cur;
        saveState();
        render();
      },
      saveErnNote(chNum, val) {
        if (!state.ernProgress) state.ernProgress = {};
        const cur = state.ernProgress[chNum] || { status: 'in_progress', readSections: [], note: '', updatedAt: 0 };
        cur.note = val;
        cur.updatedAt = Date.now();
        state.ernProgress[chNum] = cur;
        saveState();
      },
      practiceErnChapter(chNum) {
        activeBankFilters = { spec: 'all', subspec: 'all', section: 'all', mode: 'all', query: '', page: 1, ernChapter: Number(chNum) };
        navigate('mcq-bank');
      },
      clearErnMcqFilter() {
        activeBankFilters.ernChapter = null;
        render();
      },
      flashcardsErnChapter(chNum) {
        activeFc = { deckSpec: 'all', filter: 'all', idx: 0, flipped: false, queue: [], ernChapter: Number(chNum) };
        navigate('flashcards');
      },
      clearErnFcFilter() {
        activeFc.ernChapter = null;
        render();
      },
      openLinkedCase(caseId) {
        activeCase = { caseId, stageIdx: 0, chosen: {} };
        navigate('cases');
      },
      quizWeakErnChapters() {
        const chs = (CURATED.lets_study_ern && CURATED.lets_study_ern.chapters) || [];
        const weakNums = chs.filter(c => {
          const p = (state.ernProgress || {})[c.ch];
          if (p && p.status === 'needs_revision') return true;
          const mIds = c.linked_mcq_ids || [];
          const att = mIds.filter(id => state.attempts[id]);
          const corr = att.filter(id => state.attempts[id].correct);
          return att.length === 0 || (corr.length / att.length) < 0.7;
        }).map(c => c.ch);
        let pool = DB.questions.filter(q => weakNums.includes(q.ern_chapter));
        if (!pool.length) pool = DB.questions.filter(q => q.ern_chapter);
        pool = shuffleArr(pool).slice(0, 20);
        const shuffleMap = {};
        pool.forEach(q => { shuffleMap[q.id] = safeShuffleOptions(q.options); });
        activeQuiz = { title: 'LET’S STUDY Weak-Topics ERN Quiz (' + pool.length + ' Q)', mode: 'ern_weak', questions: pool, idx: 0, answers: {}, shuffleMap };
        navigate('quizzes');
      },
      printErnChapter(chNum) {
        window.print();
      },
      startQuiz(mode, specId = 'all', tierOverride = null) {
        const tier = tierOverride || v9Ui.quizTier || 'practice';
        let pool = filterMcqsByTier(getAllQuestions(), tier);
        if (specId !== 'all') pool = pool.filter(q => q.specialty_id === specId);
        if (!pool.length) { showToast('No questions found in this track/specialty.'); return; }
        let title = 'Practice Quiz';
        let count = 20;

        if (mode === 'random20') {
          title = specId === 'all' ? 'Random 20-Question Quiz (All Specialties)' : `Random 20-Q Quiz: ${specName(specId)}`;
          // Anti-repetition weighting: unseen first, then previously wrong, then oldest attempted
          pool.sort((a, b) => {
            const aa = state.attempts[a.id], bb = state.attempts[b.id];
            const scoreA = !aa ? 0 : (!aa.correct ? 1 : 2);
            const scoreB = !bb ? 0 : (!bb.correct ? 1 : 2);
            if (scoreA !== scoreB) return scoreA - scoreB;
            return Math.random() - 0.5;
          });
          pool = shuffleArr(pool.slice(0, Math.min(20, pool.length)));
        } else if (mode === 'mixed') {
          title = 'Mixed-Specialty Registrar Quiz (25 Questions)';
          pool = shuffleArr(pool).slice(0, 25);
        } else if (mode === 'incorrect') {
          title = 'Mistake Bank — Incorrect Questions Quiz';
          pool = shuffleArr(pool.filter(q => state.attempts[q.id] && !state.attempts[q.id].correct));
          if (!pool.length) { showToast('No incorrect questions recorded yet — answer some MCQs first!'); return; }
          pool = pool.slice(0, 25);
        } else if (mode === 'difficult') {
          title = 'High-Difficulty & Visual/ECG Quiz';
          pool = shuffleArr(pool.filter(q => (q.images && q.images.length) || (state.attempts[q.id] && state.attempts[q.id].wrongCount > 0) || q.review_flags.length)).slice(0, 20);
        } else if (mode === 'revision') {
          title = 'Smart Revision Quiz (Weak & Unseen Topics)';
          const stats = getStats();
          const weakIds = new Set(stats.weakSpecs.map(s => s.id));
          let weakPool = pool.filter(q => weakIds.has(q.specialty_id) || !state.attempts[q.id]);
          pool = shuffleArr(weakPool.length ? weakPool : pool).slice(0, 20);
        } else if (mode === 'topic') {
          const tierLbl = tier === 'exam_prep' ? 'Exam Prep' : (tier === 'practice' ? 'Practice' : 'Mixed');
          title = `${tierLbl} Topic Drill: ${specName(specId)}`;
          pool = shuffleArr(pool).slice(0, 25);
        }

        // Pre-shuffle option order per question while preserving per-option explanations
        const shuffleMap = {};
        pool.forEach(q => { shuffleMap[q.id] = safeShuffleOptions(q.options); });
        activeQuiz = { title, mode, questions: pool, idx: 0, answers: {}, shuffleMap };
        navigate('quizzes');
      },
      startMockExam(scope = 'all', mins = 60, tierOverride = null) {
        const tier = tierOverride || v9Ui.examTier || 'exam_prep';
        let pool = filterMcqsByTier(getAllQuestions(), tier);
        if (scope !== 'all') pool = pool.filter(q => q.specialty_id === scope);
        if (!pool.length) { showToast('No questions match that exam pool/scope.'); return; }
        const selected = shuffleArr(pool).slice(0, Math.min(50, pool.length));
        const shuffleMap = {};
        selected.forEach(q => { shuffleMap[q.id] = safeShuffleOptions(q.options); });
        if (activeExam && activeExam.timerHandle) clearInterval(activeExam.timerHandle);
        activeExam = {
          id: 'exam-' + Date.now(),
          scope,
          questions: selected,
          shuffleMap,
          idx: 0,
          answers: {},
          flagged: {},
          totalSec: mins * 60,
          remainingSec: mins * 60,
          submitted: false,
          reviewFilter: 'all',
          timerHandle: null
        };
        activeExam.timerHandle = setInterval(() => {
          if (!activeExam || activeExam.submitted) { clearInterval(activeExam.timerHandle); return; }
          activeExam.remainingSec--;
          const el = document.getElementById('examCountdown');
          if (el) el.textContent = formatMMSS(activeExam.remainingSec);
          if (activeExam.remainingSec <= 0) {
            clearInterval(activeExam.timerHandle);
            window.HUB.submitMockExam(true);
          }
        }, 1000);
        navigate('mock-exam');
      },
      submitMockExam(auto = false) {
        if (!activeExam || activeExam.submitted) return;
        const doSubmit = () => {
          clearInterval(activeExam.timerHandle);
          activeExam.submitted = true;
          let correct = 0;
          const bySpec = {};
          const items = [];
          activeExam.questions.forEach(q => {
            const selKey = activeExam.answers[q.id] || null;
            const isCorrect = selKey === q.correct_key;
            if (isCorrect) correct++;
            if (!bySpec[q.specialty_id]) bySpec[q.specialty_id] = { total: 0, correct: 0 };
            bySpec[q.specialty_id].total++;
            if (isCorrect) bySpec[q.specialty_id].correct++;
            // Record real attempt into global state (feeds Mistake Bank & Analytics)
            const prev = state.attempts[q.id] || { attemptsCount: 0, wrongCount: 0 };
            state.attempts[q.id] = {
              selected: selKey,
              correct: isCorrect,
              attemptsCount: prev.attemptsCount + 1,
              wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
              lastAt: Date.now()
            };
            items.push({ id: q.id, selected: selKey, correct: isCorrect });
          });
          const pct = Math.round((correct / activeExam.questions.length) * 100);
          state.examHistory.unshift({
            id: activeExam.id,
            date: new Date().toLocaleDateString('en-ZA', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
            scope: activeExam.scope === 'all' ? 'Full Curriculum (All 19 Modules)' : specName(activeExam.scope),
            total: activeExam.questions.length,
            correct,
            pct,
            durationSec: activeExam.totalSec - activeExam.remainingSec,
            bySpec
          });
          saveState();
          render();
          showToast(auto ? 'Time expired — Mock Examination automatically graded.' : `Mock Examination graded: ${correct}/${activeExam.questions.length} (${pct}%)`);
        };
        if (auto) { doSubmit(); return; }
        const unanswered = activeExam.questions.filter(q => !activeExam.answers[q.id]).length;
        askConfirm(
          'Submit 50-Question Mock Examination?',
          unanswered > 0 ? `You still have ${unanswered} unanswered question(s). Once submitted, answers and explanations will be revealed and saved to your exam history.` : 'All questions answered. Ready to submit and view your score, topic breakdown, and full explanations?',
          doSubmit
        );
      },
      toggleBookmark(id, type = 'mcq') {
        if (state.bookmarks[id]) { delete state.bookmarks[id]; showToast('Removed from Bookmarks'); }
        else { state.bookmarks[id] = { type, savedAt: Date.now() }; showToast('Saved to Bookmarks'); }
        saveState();
        render();
      },
      savePersonalNote(id, text) {
        const clean = (text || '').trim();
        if (clean) state.notes[id] = clean;
        else delete state.notes[id];
        saveState();
        showToast('Personal note saved');
      },
      toggleSpecComplete(specId) {
        if (state.completedSpecs[specId]) delete state.completedSpecs[specId];
        else state.completedSpecs[specId] = true;
        saveState();
        render();
      },
      exportBackup() {
        return HUB.exportBackupJson();
      },
      resetProgress() {
        askConfirm('Reset All Study Progress?', 'This clears all recorded MCQ attempts, mock exam history, flashcard intervals, bookmarks, and personal notes. Original study content remains intact.', () => {
          state = JSON.parse(JSON.stringify(DEFAULT_STATE));
          saveState();
          render();
          showToast('All study progress reset');
        });
      }
    };

    // ================= VIEW RENDERERS =================

    function renderDashboard() {
      if (document.documentElement.classList.contains('ward-mode') && window.WARD_BEDS_MODULE && typeof window.WARD_BEDS_MODULE.renderWardCommandCenter === 'function') {
        return window.WARD_BEDS_MODULE.renderWardCommandCenter();
      }
      const st = getStats();
      const tbHivStats = (window.TB_HIV_CORNER_MODULE && typeof window.TB_HIV_CORNER_MODULE.getSummaryStats === 'function')
        ? window.TB_HIV_CORNER_MODULE.getSummaryStats()
        : { mcqTotal: 50, mcqAttempted: 0, mcqCorrect: 0, mcqMissed: 0, mcqAccuracy: 0, fcTotal: 50, fcMastered: 0, fcDue: 50 };

      // Smart "Suggested Topic to Approach Today"
      const dailySuggestion = (() => {
        if (st.weakSpecs.length) {
          const w = st.weakSpecs[0];
          const b = st.bySpec[w.id] || { correct: 0, attempted: 0 };
          const pct = b.attempted ? Math.round((b.correct / b.attempted) * 100) : 0;
          return {
            tag: 'Weak Topic Priority',
            title: w.name,
            detail: `Current accuracy is ${pct}% (${b.correct}/${b.attempted}). A focused 20-question drill will close this gap.`,
            cta: 'Start Focused Drill',
            fn: `HUB.startQuiz('random20', '${w.id}')`
          };
        }
        if (st.incorrectIds.length >= 5) {
          return {
            tag: 'Incorrect Bank Review',
            title: `Review ${st.incorrectIds.length} Missed Questions`,
            detail: 'Active recall on previously missed registrar MCQs gives the fastest exam score gain.',
            cta: 'Review Missed MCQs',
            fn: `HUB.startQuiz('incorrect')`
          };
        }
        if (tbHivStats.mcqAttempted < tbHivStats.mcqTotal) {
          return {
            tag: 'High-Yield SA Priority',
            title: 'TB & HIV Corner (2026 HIV & 2024 TB)',
            detail: `${tbHivStats.mcqAttempted}/${tbHivStats.mcqTotal} registrar MCQs completed • ${tbHivStats.fcMastered}/${tbHivStats.fcTotal} flashcards mastered. Tackle pALD, HEI ≥50, SHINE 4-month & TBM.`,
            cta: 'Open TB & HIV Corner',
            fn: `HUB.navigate('tb-hiv-corner')`
          };
        }
        return {
          tag: 'Suggested Today',
          title: 'Paediatric Acute Liver Failure (SA STG 2.3.9)',
          detail: 'Master PALFSG criteria, neonatal GAL-MISH, LIVER stabilisation bundle, and the SA 20-hour 2-bag IV NAC protocol.',
          cta: 'Open PALF Guide',
          fn: `HUB.navigate('palf-guide')`
        };
      })();

      const examCountdownHtml = (() => {
        if (!state.examDate) return `<button type="button" onclick="HUB.navigate('planner')" class="text-xs font-semibold text-teal-700 hover:underline">Set exam date →</button>`;
        const diff = Math.ceil((new Date(state.examDate) - new Date()) / 86400000);
        return `<span class="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200">${diff > 0 ? diff + ' days to exam' : 'Exam day reached'}</span>`;
      })();

      // Progress Graph metrics (0–100 scale, clean teal SVG chart)
      const mcqCovPct = st.totalMcqs ? Math.min(100, Math.round((st.attempted / st.totalMcqs) * 100)) : 0;
      const accPct = st.attempted ? st.accuracy : 0;
      const tbHivPct = tbHivStats.mcqTotal ? Math.round((tbHivStats.mcqAttempted / tbHivStats.mcqTotal) * 100) : 0;
      const fcTotalAll = Math.max(1, ALL_FLASHCARDS.length + tbHivStats.fcTotal);
      const fcMasteredPct = Math.min(100, Math.round(((st.fcKnown + tbHivStats.fcMastered) / fcTotalAll) * 100));
      const lastExamPct = state.examHistory && state.examHistory.length ? state.examHistory[0].pct : 0;

      const bars = [
        { label: 'MCQ Bank', pct: mcqCovPct, sub: `${st.attempted}/${st.totalMcqs}` },
        { label: 'Accuracy', pct: accPct, sub: st.attempted ? `${accPct}%` : '—' },
        { label: 'TB & HIV', pct: tbHivPct, sub: `${tbHivStats.mcqAttempted}/50` },
        { label: 'Flashcards', pct: fcMasteredPct, sub: `${st.fcKnown + tbHivStats.fcMastered}` },
        { label: 'Last Exam', pct: lastExamPct, sub: st.examsCount ? `${lastExamPct}%` : '—' }
      ];

      const svgBars = bars.map((b, idx) => {
        const x = 18 + idx * 72;
        const barH = Math.max(6, Math.round((b.pct / 100) * 96));
        const y = 112 - barH;
        const fill = idx === 1 ? '#0f766e' : idx === 2 ? '#0d9488' : '#14b8a6';
        return `
          <g>
            <rect x="${x}" y="16" width="44" height="96" rx="8" fill="#f1f5f9"></rect>
            <rect x="${x}" y="${y}" width="44" height="${barH}" rx="8" fill="${fill}"></rect>
            <text x="${x + 22}" y="${Math.max(12, y - 4)}" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">${b.pct}%</text>
            <text x="${x + 22}" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">${b.label}</text>
            <text x="${x + 22}" y="141" text-anchor="middle" font-size="9" fill="#64748b">${b.sub}</text>
          </g>
        `;
      }).join('');

      return `
        <div class="space-y-6">
          <!-- Simple, Warm, Personalised Hero for Naushad Mayat -->
          <div class="bg-white rounded-3xl border border-teal-100 shadow-sm p-5 sm:p-7 overflow-hidden">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div class="lg:col-span-7 space-y-5">
                <div class="space-y-1.5">
                  <div class="flex flex-wrap items-center gap-2">
                    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] font-bold tracking-wide">
                      <span class="w-2 h-2 rounded-full bg-teal-600"></span>
                      <span>Mayat Study Hub v35.5 • 100% Offline Ward</span>
                    </div>
                    <button type="button" onclick="HUB.cacheAllOffline()" class="px-3 py-1 rounded-full bg-slate-900 hover:bg-teal-800 text-white text-[11px] font-bold transition min-h-[44px]">
                      ${offlineCacheStatus ? esc(offlineCacheStatus) : 'Cache All for Offline Ward'}
                    </button>
                  </div>
                  <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight pt-1">Hello Naushad Mayat</h2>
                  <p class="text-sm sm:text-base font-semibold text-teal-700">There’s a lot that needs to be done</p>
                  <p class="text-sm text-slate-600 pt-1">What are you doing today?</p>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  <button type="button" onclick="HUB.navigate('library')" class="px-4 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm shadow-sm transition text-left">
                    <div>Let’s Learn</div>
                    <div class="text-[11px] font-normal text-teal-100 mt-0.5">Library • Nelson • ECG</div>
                  </button>
                  <button type="button" onclick="HUB.navigate('bedside-manual')" class="px-4 py-3 rounded-2xl bg-teal-50 hover:bg-teal-100 text-teal-950 border border-teal-200 font-bold text-xs sm:text-sm transition text-left">
                    <div>Approach a Patient</div>
                    <div class="text-[11px] font-normal text-teal-700 mt-0.5">Bedside clinical guides</div>
                  </button>
                  <button type="button" onclick="HUB.navigate('mcq-bank')" class="px-4 py-3 rounded-2xl bg-teal-50 hover:bg-teal-100 text-teal-950 border border-teal-200 font-bold text-xs sm:text-sm transition text-left">
                    <div>Exam / Quiz</div>
                    <div class="text-[11px] font-normal text-teal-700 mt-0.5">${st.totalMcqs.toLocaleString()} MCQs • Mock</div>
                  </button>
                  <button type="button" onclick="HUB.navigate('tb-hiv-corner')" class="px-4 py-3 rounded-2xl bg-white hover:bg-teal-50 text-slate-900 border border-slate-200 hover:border-teal-300 font-bold text-xs sm:text-sm transition text-left">
                    <div>TB &amp; HIV Corner</div>
                    <div class="text-[11px] font-normal text-slate-500 mt-0.5">2026 HIV • 2024 TB • 50 MCQ</div>
                  </button>
                  <button type="button" onclick="HUB.navigate('realtime-pt')" class="px-4 py-3 rounded-2xl bg-white hover:bg-teal-50 text-slate-900 border border-teal-300 hover:border-teal-500 font-bold text-xs sm:text-sm transition text-left">
                    <div>Real Time PT</div>
                    <div class="text-[11px] font-normal text-teal-700 mt-0.5">See the patient with me</div>
                  </button>
                  <button type="button" onclick="HUB.navigate('crash-card')" class="px-4 py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 font-bold text-xs sm:text-sm transition text-left">
                    <div>Crash</div>
                    <div class="text-[11px] font-normal text-rose-700 mt-0.5">CPR Timer • Infusions</div>
                  </button>
                </div>
              </div>

              <div class="lg:col-span-5 flex justify-center">
                <div class="relative rounded-2xl bg-teal-50/40 border border-teal-100 p-3 flex items-center justify-center max-w-xs w-full">
                  <img src="./assets/img/naushad-family-hero.webp?v=25.0" alt="Time to work — Naushad Mayat and family" class="naushad-family-float max-h-64 sm:max-h-72 w-auto object-contain rounded-xl select-none" />
                </div>
              </div>
            </div>
          </div>

          <!-- Progress Graph + Suggested Topic to Approach Today -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 class="font-extrabold text-sm text-slate-900">Your Progress</h3>
                  <p class="text-xs text-slate-500">Live tracker across MCQs, TB &amp; HIV Corner, flashcards &amp; exams</p>
                </div>
                <button type="button" onclick="HUB.navigate('tracker')" class="text-xs font-bold text-teal-700 hover:underline">Full Tracker →</button>
              </div>
              <div class="w-full overflow-x-auto">
                <svg viewBox="0 0 380 150" class="w-full h-40 max-w-lg mx-auto" role="img" aria-label="Study progress bar chart">
                  ${svgBars}
                </svg>
              </div>
              <div class="grid grid-cols-4 gap-2 pt-1 border-t border-slate-100 text-center">
                <div>
                  <div class="text-xs font-extrabold text-teal-700">${st.attempted}</div>
                  <div class="text-[10px] text-slate-500">MCQs Done</div>
                </div>
                <div>
                  <div class="text-xs font-extrabold text-teal-700">${st.attempted ? st.accuracy + '%' : '—'}</div>
                  <div class="text-[10px] text-slate-500">Accuracy</div>
                </div>
                <div>
                  <div class="text-xs font-extrabold text-teal-700">${tbHivStats.mcqAttempted}/50</div>
                  <div class="text-[10px] text-slate-500">TB &amp; HIV MCQ</div>
                </div>
                <div>
                  <div class="text-xs font-extrabold text-teal-700">${st.bookmarksCount}</div>
                  <div class="text-[10px] text-slate-500">Bookmarks</div>
                </div>
              </div>
            </div>

            <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4">
              <div class="space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-100 text-teal-800">${esc(dailySuggestion.tag)}</span>
                  ${examCountdownHtml}
                </div>
                <h3 class="text-base font-extrabold text-slate-900">Suggested Topic to Approach</h3>
                <div class="rounded-xl bg-teal-50/60 border border-teal-200 p-3.5 space-y-1.5">
                  <div class="text-sm font-extrabold text-teal-950">${esc(dailySuggestion.title)}</div>
                  <p class="text-xs text-slate-700 leading-relaxed">${esc(dailySuggestion.detail)}</p>
                </div>
                <button type="button" onclick="${dailySuggestion.fn}" class="w-full py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm transition">
                  ${esc(dailySuggestion.cta)} →
                </button>
              </div>

              <div class="pt-3 border-t border-slate-100 space-y-1.5">
                <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Recently Studied</div>
                ${state.recentTopics.length ? `
                  <div class="flex flex-wrap gap-1.5">
                    ${state.recentTopics.slice(0, 3).map(r => `
                      <button type="button" onclick="HUB.openSpecialty('${r.specId}')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-teal-50 hover:text-teal-800 text-xs font-semibold text-slate-700 transition min-h-[44px]">
                        ${esc(r.label)}
                      </button>
                    `).join('')}
                  </div>
                ` : `<div class="text-xs text-slate-500">Start any topic or quiz to populate your recent list.</div>`}
              </div>
            </div>
          </div>

          <!-- Clean Bedside Workbenches Strip (Teal Unified) -->
          <div class="space-y-2.5">
            <div class="flex items-center justify-between">
              <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500">Bedside Workbenches &amp; New Guides</h3>
              <button type="button" onclick="HUB.navigate('palf-guide')" class="text-xs font-bold text-teal-700 hover:underline">Acute Liver Failure Guide →</button>
            </div>
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <button type="button" onclick="HUB.navigate('tb-hiv-corner')" class="text-left p-3.5 rounded-xl bg-white border border-teal-200 hover:border-teal-500 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-teal-900">TB &amp; HIV Corner</div>
                <div class="text-[11px] text-slate-500">2026 HIV • 2024 TB • 50 MCQ • 50 Cards</div>
              </button>
              <button type="button" onclick="HUB.navigate('palf-guide')" class="text-left p-3.5 rounded-xl bg-white border border-teal-200 hover:border-teal-500 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-teal-900">Acute Liver Failure</div>
                <div class="text-[11px] text-slate-500">STG 2.3.9 • GAL-MISH • 2-Bag NAC</div>
              </button>
              <button type="button" onclick="HUB.navigate('specialty-emergencies')" class="text-left p-3.5 rounded-xl bg-white border border-teal-200 hover:border-teal-500 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-teal-900">Haem-Onc, Endo &amp; Renal</div>
                <div class="text-[11px] text-slate-500">TLS • Adrenal • Critical Sample • HTN</div>
              </button>
              <button type="button" onclick="HUB.navigate('tox-blood')" class="text-left p-3.5 rounded-xl bg-white border border-slate-200 hover:border-teal-400 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-slate-900">Tox &amp; Blood Products</div>
                <div class="text-[11px] text-slate-500">OP Atropine • 2-Bag NAC • PRBC/FFP</div>
              </button>
              <button type="button" onclick="HUB.navigate('abx-stewardship')" class="text-left p-3.5 rounded-xl bg-white border border-slate-200 hover:border-teal-400 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-slate-900">Empiric Sepsis &amp; Abx</div>
                <div class="text-[11px] text-slate-500">Neonatal EOS/HAI • Meningitis • SAM</div>
              </button>
              <button type="button" onclick="HUB.navigate('ventilators')" class="text-left p-3.5 rounded-xl bg-white border border-slate-200 hover:border-teal-400 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-slate-900">Ventilators (PICU/NICU)</div>
                <div class="text-[11px] text-slate-500">SA Settings • CPAP/HFNC • HFOV • DOPES</div>
              </button>
              <button type="button" onclick="HUB.navigate('fluids-dka')" class="text-left p-3.5 rounded-xl bg-white border border-slate-200 hover:border-teal-400 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-slate-900">Fluids, SAM &amp; DKA</div>
                <div class="text-[11px] text-slate-500">Holliday-Segar • SAM Lockout • 2-Bag DKA</div>
              </button>
              <button type="button" onclick="HUB.navigate('neonatal-workbench')" class="text-left p-3.5 rounded-xl bg-white border border-slate-200 hover:border-teal-400 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-slate-900">Neonatology Workbench</div>
                <div class="text-[11px] text-slate-500">Bilirubin PT/ET • GIR • SA Resus • Thompson HIE</div>
              </button>
              <button type="button" onclick="HUB.navigate('dosing-calculator')" class="text-left p-3.5 rounded-xl bg-white border border-slate-200 hover:border-teal-400 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-slate-900">Dosing Calculator</div>
                <div class="text-[11px] text-slate-500">210 SA Paediatric Formulary Drugs</div>
              </button>
              <button type="button" onclick="HUB.navigate('paed-protocols')" class="text-left p-3.5 rounded-xl bg-white border border-teal-200 hover:border-teal-500 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-teal-900">Burns, NAI, ARF &amp; Pain</div>
                <div class="text-[11px] text-slate-500">Lund–Browder • J88/PEP • Jones • Sedation</div>
              </button>
              <button type="button" onclick="HUB.navigate('iv-clash-guard')" class="text-left p-3.5 rounded-xl bg-white border border-teal-200 hover:border-teal-500 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-teal-900">IV Y-Site &amp; PK Clash</div>
                <div class="text-[11px] text-slate-500">Ceftriaxone+Ca • DTG+Rif • Valproate</div>
              </button>
              <button type="button" onclick="HUB.navigate('trajectory-engine')" class="text-left p-3.5 rounded-xl bg-white border border-teal-200 hover:border-teal-500 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-teal-900">Serial Trajectory (Δ)</div>
                <div class="text-[11px] text-slate-500">T1→T2 ΔNa⁺ • DKA AG • PALF ALT/INR</div>
              </button>
              <button type="button" onclick="HUB.navigate('growth-detective')" class="text-left p-3.5 rounded-xl bg-white border border-teal-200 hover:border-teal-500 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-teal-900">Growth &amp; OFC Detective</div>
                <div class="text-[11px] text-slate-500">20s WHO Centile Pattern Drill</div>
              </button>
              <button type="button" onclick="HUB.navigate('sound-lab')" class="text-left p-3.5 rounded-xl bg-white border border-slate-200 hover:border-teal-400 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-slate-900">Auscultation Sound Lab</div>
                <div class="text-[11px] text-slate-500">Stridor • Wheeze • VSD • PDA • S3</div>
              </button>
              <button type="button" onclick="HUB.openVentDialSim()" class="text-left p-3.5 rounded-xl bg-white border border-slate-200 hover:border-teal-400 shadow-sm transition space-y-0.5">
                <div class="text-xs font-extrabold text-slate-900">Dial the Vent Sim</div>
                <div class="text-[11px] text-slate-500">Fix ABG with ΔP ≤ 15 cmH₂O</div>
              </button>
            </div>
          </div>

          <!-- Merged Missed-Question & SRS Review Queue (Main + TB & HIV Corner) -->
          <div class="bg-white rounded-2xl border border-teal-200 p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-700">Unified Active-Recall &amp; SRS Queue</div>
              <div class="text-sm font-extrabold text-slate-900 mt-0.5">
                ${st.incorrectIds.length + (tbHivStats.mcqMissed || 0)} Missed MCQs (${st.incorrectIds.length} Main • ${tbHivStats.mcqMissed || 0} TB/HIV) • ${(tbHivStats.fcDue != null ? tbHivStats.fcDue : 50)} TB/HIV Cards Due
              </div>
              <p class="text-xs text-slate-500">Missed TB &amp; HIV Corner MCQs and unmastered flashcards sync straight into your Dashboard review queue.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              ${st.incorrectIds.length ? `<button type="button" onclick="HUB.startQuiz('incorrect')" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Drill Main Missed (${st.incorrectIds.length})</button>` : ''}
              ${(tbHivStats.mcqMissed || 0) ? `<button type="button" onclick="TB_HIV_CORNER_MODULE.openMissedQueue()" class="px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold">Drill TB/HIV Missed (${tbHivStats.mcqMissed})</button>` : ''}
              <button type="button" onclick="TB_HIV_CORNER_MODULE.openDueFlashcards()" class="px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200 text-xs font-bold">TB/HIV SRS Cards (${tbHivStats.fcDue != null ? tbHivStats.fcDue : 50} due)</button>
            </div>
          </div>
        </div>
      `;
    }
    function renderLibrary() {
      if (!mcqHighlightTarget && window.MINDMAP_MODULE && window.MINDMAP_MODULE.getViewMode() === 'mindmap') {
        return `<div class="space-y-4">${renderMcqReturnBanner()}${window.MINDMAP_MODULE.renderView()}</div>`;
      }
      const spec = DB.specialties.find(s => s.id === activeSpecId) || DB.specialties[0];
      const specQs = DB.questions.filter(q => q.specialty_id === spec.id);
      const sections = [...new Set(specQs.map(q => q.section))];
      const primaryNotes = DB.study_notes.filter(n => n.specialty_id === spec.id);
      const crossNotes = DB.study_notes.filter(n => n.specialty_id !== spec.id && (n.cross_tags || []).includes(spec.id));
      const allNotesForSpec = [...primaryNotes, ...crossNotes];
      const done = !!state.completedSpecs[spec.id];

      return `
        <div class="space-y-5">
          ${renderMcqReturnBanner()}
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="flex flex-wrap items-center gap-2.5">
                <h2 class="text-xl font-extrabold text-slate-900">Paediatric Study Library</h2>
                <button type="button" onclick="if(window.MINDMAP_MODULE)MINDMAP_MODULE.setViewMode('mindmap')" class="px-3 py-1 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold shadow-sm min-h-[44px]">← Open Interactive Mind Map</button>
              </div>
              <p class="text-xs text-slate-500">19 specialty hubs linking verbatim SA compendia, topic sections, MCQs, flashcards, and source references</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <select id="libSpecSelect" class="px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-800">
                ${DB.specialties.map(s => `<option value="${s.id}" ${s.id === spec.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
              </select>
              <select onchange="HUB.setTopicStatus('${spec.id}', this.value)" class="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800">
                ${[
                  ['not_started', 'Status: Not Started'],
                  ['in_progress', 'Status: In Progress'],
                  ['completed', 'Status: Completed ✓'],
                  ['needs_revision', 'Status: Needs Revision ⚠']
                ].map(([val, lbl]) => {
                  const curSt = (state.topicStatus && state.topicStatus[spec.id]) || (done ? 'completed' : 'not_started');
                  return `<option value="${val}" ${curSt === val ? 'selected' : ''}>${lbl}</option>`;
                }).join('')}
              </select>
            </div>
          </div>

          <!-- v9 Automatic 12-Section Topic Revision Document Panel -->
          <div class="bg-gradient-to-r from-teal-900 to-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span class="text-[10px] font-bold uppercase tracking-wider text-teal-300">Central Topic Learning Engine • Registrar → Fellowship</span>
                <h3 class="text-lg font-extrabold">${esc(spec.name)} — Auto-Synthesised 12-Section Revision Document</h3>
                <p class="text-xs text-slate-300">Consolidates ${specQs.length} MCQs, explanations, flashcards, clinical cases &amp; SA compendia with provenance tags, gap flags, Audio Revision &amp; PDF export.</p>
              </div>
              <div class="flex flex-wrap gap-2 no-print">
                <button type="button" onclick="HUB.generateTopicRevisionDoc('${spec.id}')" class="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-extrabold shadow">Generate Complete Topic Revision Document</button>
                <button type="button" onclick="HUB.askTutorAboutTopic('${spec.id}')" class="px-3 py-2 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-xs font-semibold">Ask AI Tutor</button>
                <button type="button" onclick="HUB.saveSelectedHighlight('${spec.id}')" class="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold">Highlight Selection</button>
                <button type="button" onclick="HUB.exportTopicPdf()" class="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold">Export PDF</button>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2 no-print">
              <input id="genNoteFilterInput" type="text" value="${esc(v9Ui.genNoteFilter || '')}" placeholder="Optional subtopic focus (e.g. jaundice, sepsis, DKA, asthma, TBM)..." class="flex-1 min-w-[220px] px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-400" />
              <button type="button" onclick="HUB.toggleAudioRevision('${spec.id}')" class="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold min-h-[44px]">${v9Ui.ttsSpeaking ? 'Stop Audio' : 'Listen (Audio Revision)'}</button>
              <select onchange="HUB.setTtsRate(this.value)" class="px-2 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white">
                ${[0.85, 1.0, 1.25, 1.5].map(r => `<option value="${r}" ${v9Ui.ttsRate === r ? 'selected' : ''}>${r}x</option>`).join('')}
              </select>
            </div>
          </div>

          ${v9Ui.genNoteSpec === spec.id ? renderGeneratedTopicNote(spec) : ''}

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h3 class="text-lg font-bold text-slate-900">${esc(spec.name)}</h3>
                <p class="text-xs text-slate-500">${specQs.length} verified MCQs across ${sections.length} syllabus sections • ${allNotesForSpec.length} linked SA compendia/guides</p>
              </div>
              <div class="flex flex-wrap gap-2 no-print">
                <button type="button" onclick="HUB.practiceSpecialty('${spec.id}')" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold">Open MCQ Bank (${specQs.length})</button>
                <button type="button" onclick="HUB.startQuiz('random20', '${spec.id}')" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">Random 20-Q Quiz</button>
                <button type="button" onclick="HUB.startMockExam('${spec.id}', 60)" class="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold">Specialty Mock Exam</button>
              </div>
            </div>

            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Syllabus Sections in This Module</h4>
              <div class="flex flex-wrap gap-2">
                ${sections.map(sec => `
                  <span class="px-3 py-1 rounded-full bg-teal-50 text-teal-900 border border-teal-100 text-xs font-medium">${esc(sec)}</span>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Linked Compendia / Study Notes -->
          <div class="space-y-4">
            ${renderStructuredClinicalGuidesForSpec(spec.id)}
            ${window.HUB_TALLEY_EXAM ? HUB_TALLEY_EXAM.renderSpecialtyExamHub(spec.id) : ''}
            <h4 class="font-bold text-sm text-slate-900">Detailed Study Notes &amp; Compendia (${allNotesForSpec.length})</h4>
            ${allNotesForSpec.length ? allNotesForSpec.map(n => `
              <div id="lib-note-${n.id}" class="bg-white rounded-2xl border border-slate-200 ${mcqHighlightTarget && mcqHighlightTarget.domId === ('lib-note-' + n.id) ? 'mcq-target-highlight' : ''} shadow-sm overflow-hidden">
                <div class="px-5 py-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div class="flex items-center gap-2 mb-1">
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-600 text-white uppercase">Source Verbatim</span>
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-400/30">Jurisdiction: ${esc(n.jurisdiction)}</span>
                      ${n.specialty_id !== spec.id ? `<span class="text-[10px] px-2 py-0.5 rounded bg-slate-700 text-slate-200">Cross-tagged from ${esc(specName(n.specialty_id))}</span>` : ''}
                    </div>
                    <h5 class="font-bold text-base">${esc(n.title)}</h5>
                    <p class="text-xs text-slate-300 mt-0.5">Source: ${esc(n.source_document)} (${n.num_pages} pages)</p><div class="mt-1.5">${verifiedRefBadge(n, true)}</div>
                  </div>
                  <div class="flex flex-wrap items-center gap-2">
                    <button type="button" onclick="if(window.MINDMAP_MODULE)MINDMAP_MODULE.openFromDom(document.querySelector('#lib-note-${n.id} h5')?.textContent || 'Study Note', '#lib-note-${n.id}', 'Study Library')" class="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-teal-600 hover:bg-teal-500 text-white min-h-[44px]">View as Mind Map</button>
                    <button type="button" onclick="HUB.toggleBookmark('${n.id}', 'note')" class="px-3 py-1.5 rounded-lg text-xs font-semibold ${state.bookmarks[n.id] ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'} min-h-[44px]">
                      ${state.bookmarks[n.id] ? '★ Bookmarked' : '☆ Bookmark'}
                    </button>
                  </div>
                </div>
                ${renderReaderToolbar(`
                  <div class="flex items-center gap-2">
                    <button type="button" data-expand-note="${n.id}" class="px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold min-h-[44px]">Expand All</button>
                    <button type="button" data-collapse-note="${n.id}" class="px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold min-h-[44px]">Collapse All</button>
                  </div>
                `)}
                <!-- Quick Jump Section Navigation -->
                <div class="px-5 py-3 bg-white border-b border-slate-100 flex flex-wrap gap-1.5 items-center">
                  <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">Jump to:</span>
                  ${n.pages.map(pg => `
                    <button type="button" data-jump-page="note-${n.id}-p${pg.page}" class="px-2.5 py-1 rounded-full bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-100 text-xs font-medium transition min-h-[44px]">
                      p.${pg.page}: ${esc(pg.heading.slice(0, 32))}${pg.heading.length > 32 ? '…' : ''}
                    </button>
                  `).join('')}
                </div>
                <div id="note-body-${n.id}" class="divide-y divide-slate-200 bg-slate-50/50">
                  ${n.pages.map(pg => `
                    <details id="note-${n.id}-p${pg.page}" class="group px-5 sm:px-7 py-5" ${pg.page === 1 ? 'open' : ''}>
                      <summary class="cursor-pointer list-none flex items-center justify-between gap-3 font-bold text-base text-slate-900 hover:text-teal-700">
                        <span class="flex items-center gap-2.5">
                          <span class="px-2 py-0.5 rounded-md bg-teal-100 text-teal-800 text-xs font-extrabold">Page ${pg.page}</span>
                          <span>${esc(pg.heading)}</span>
                        </span>
                        <span class="text-xs text-slate-400 group-open:rotate-180 transition shrink-0">▼</span>
                      </summary>
                      <div class="mt-4 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">${formatStudyNotes(pg.content)}</div>
                    </details>
                  `).join('')}
                </div>
              </div>
            `).join('') : `
              <div class="bg-white rounded-xl border border-slate-200 p-5 text-sm text-slate-600">
                <p>No standalone study-note compendium is attached to <strong>${esc(spec.name)}</strong> yet — all <strong>${specQs.length} senior registrar MCQs</strong> and their detailed, guideline-referenced explanations are fully searchable and active in the MCQ Bank and Flashcards. You can also import additional JSON note packs anytime in <strong>Bookmarks &amp; Notes</strong>.</p>
              </div>
            `}
          </div>
        </div>
      `;
    }

    function renderQuestionCard(q, opts) {
      const { orderedOptions, selectedKey, revealAnswer, onSelectPrefix, showBookmark = true } = opts;
      const isBookmarked = !!state.bookmarks[q.id];
      const hasNote = !!state.notes[q.id];
      const visualHtml = (q.images && q.images.length) ? `
        <div class="my-3 flex flex-wrap gap-3">
          ${q.images.map(imgKey => IMAGES[imgKey] ? `
            <div class="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm max-w-full">
              <img loading="lazy" src="${IMAGES[imgKey]}" alt="Clinical visual for Q${q.source_question_number}" class="max-h-72 max-w-full h-auto cursor-zoom-in object-contain mx-auto" onclick="HUB.openImageModal('${imgKey}', '${esc(formatCitationLabel(q.source_document))} — Q${q.source_question_number} (p.${q.source_page})')" />
              <div class="px-3 py-1.5 bg-slate-50 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                <span>Click image to zoom full-size</span>
                <span>p.${q.source_page}</span>
              </div>
            </div>
          ` : '').join('')}
        </div>
      ` : '';

      const flagsHtml = (q.review_flags && q.review_flags.length) ? `
        <div class="mb-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          <div class="font-bold flex items-center gap-1.5"><span>⚠ Source Review Flag (Original Text Preserved)</span></div>
          <ul class="list-disc pl-4 mt-1 space-y-0.5">${q.review_flags.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
        </div>
      ` : '';

      const labels = ['A', 'B', 'C', 'D'];
      const siStrip = extractSiVitalsLabs(q);
      const siStripHtml = siStrip.length ? `
        <div class="v418-si-strip grid grid-cols-2 sm:grid-cols-4 gap-2 my-3 p-2.5 rounded-xl bg-[#F0F7F7] border border-[#D8E9E8]">
          ${siStrip.map(item => `
            <div class="text-center px-1.5 py-1 rounded-lg bg-white/80 border border-[#E5ECEB]">
              <div class="text-[10px] font-bold uppercase tracking-wide text-slate-500">${esc(item.label)}</div>
              <div class="text-xs sm:text-sm font-extrabold text-slate-900 mt-0.5">${esc(item.val)}</div>
            </div>
          `).join('')}
        </div>
      ` : '';

      const optionsHtml = orderedOptions.map((opt, idx) => {
        const dispLetter = labels[idx] || opt.key;
        const isSelected = selectedKey === opt.key;
        const strikeKey = q.id + '__' + opt.key;
        const isStruck = !revealAnswer && !!mcqStruckOut[strikeKey];
        let cls = 'border-[#E5ECEB] hover:border-[#0F6E6E]/50 hover:bg-teal-50/30 bg-white';
        if (revealAnswer) {
          if (opt.is_correct) cls = 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-400';
          else if (isSelected && !opt.is_correct) cls = 'border-rose-400 bg-rose-50 ring-1 ring-rose-300';
          else cls = 'border-slate-200 bg-slate-50/60 opacity-80';
        } else if (isSelected) {
          cls = 'border-[#0F6E6E] bg-[#EBF5F5] ring-1 ring-[#0F6E6E]/30';
        } else if (isStruck) {
          cls = 'border-slate-200 bg-slate-50/70 opacity-50';
        }
        return `
          <div class="v418-opt-row flex items-stretch rounded-xl border ${cls} transition overflow-hidden">
            <button type="button" data-q-select="${onSelectPrefix}" data-qid="${q.id}" data-optkey="${opt.key}" class="flex-1 text-left p-3.5 flex items-start gap-3 min-w-0">
              <span class="w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${revealAnswer && opt.is_correct ? 'bg-emerald-600 text-white' : (isSelected ? 'bg-[#0F6E6E] text-white' : 'bg-slate-100 text-slate-700')}">${dispLetter}</span>
              <span class="text-sm text-slate-800 leading-snug ${isStruck ? 'line-through text-slate-400' : ''}">${esc(opt.text)}</span>
            </button>
            ${!revealAnswer ? `
              <button type="button" onclick="HUB.toggleMcqStrike('${q.id}', '${opt.key}', event)" title="${isStruck ? 'Restore option' : 'Cross out distractor'}" aria-label="${isStruck ? 'Restore option ' + dispLetter : 'Strike out option ' + dispLetter}" class="v418-strike-btn px-3 min-w-[44px] flex items-center justify-center border-l border-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-100/70 transition ${isStruck ? 'text-rose-500 bg-rose-50/50' : ''}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>
              </button>
            ` : ''}
          </div>
        `;
      }).join('');

      let explanationHtml = '';
      if (revealAnswer) {
        const correctOpt = orderedOptions.find(o => o.is_correct);
        const correctIdx = orderedOptions.findIndex(o => o.is_correct);
        const isUserCorrect = selectedKey === q.correct_key;
        explanationHtml = `
          <div class="mt-4 rounded-xl border ${isUserCorrect ? 'border-emerald-200 bg-emerald-50/60' : 'border-rose-200 bg-rose-50/60'} p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="font-bold text-sm ${isUserCorrect ? 'text-emerald-800' : 'text-rose-800'}">
                ${selectedKey ? (isUserCorrect ? '✓ Correct!' : '✗ Incorrect') : 'Model Answer'} — Correct Option: ${labels[correctIdx] || q.correct_key}
              </div>
              <div class="flex flex-wrap items-center gap-2"><span class="text-[11px] text-slate-500">Source: ${esc(formatCitationLabel(q.source_document))} • Q${q.source_question_number} (p.${q.source_page})</span>${verifiedRefBadge(q)}</div>
            </div>
            ${q.teachingHook ? `
              <div class="v418-teach-hook p-3 rounded-xl bg-[#0F6E6E] text-white text-xs sm:text-sm leading-relaxed shadow-xs">
                <div class="text-[10px] font-extrabold uppercase tracking-wider text-teal-200 mb-0.5">Mastery Takeaway · Lock This Rule In</div>
                <div class="font-semibold">${esc(q.teachingHook)}</div>
              </div>
            ` : ''}
            <div class="text-sm text-slate-800 bg-white rounded-lg p-3.5 border border-slate-200">
              <div class="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">Why ${labels[correctIdx] || q.correct_key} is correct</div>
              <p class="leading-relaxed">${esc(correctOpt ? correctOpt.explanation : q.explanation_correct)}</p>
            </div>
            <div class="space-y-1.5">
              <div class="text-xs font-bold uppercase tracking-wider text-slate-500">Why other options are incorrect</div>
              ${orderedOptions.filter(o => !o.is_correct).map(o => {
                const oIdx = orderedOptions.findIndex(x => x.key === o.key);
                return `
                  <div class="text-xs text-slate-700 bg-white/80 rounded-lg px-3 py-2 border border-slate-200/80">
                    <span class="font-bold text-slate-900">Option ${labels[oIdx] || o.key}:</span> ${esc(o.explanation || 'Incorrect distractor.')}
                  </div>
                `;
              }).join('')}
            </div>
            ${selectedKey && !isUserCorrect ? `
              ${renderRecommendedStudyMaterial(q)}
              <div class="mt-2 p-3 rounded-xl bg-amber-50 border border-amber-300 space-y-2">
                <div class="text-xs font-bold text-amber-900 flex items-center justify-between gap-2">
                  <span>Auto-Remediation: Added to Error Notebook — Close This Gap Now</span>
                  <span class="text-[10px] px-2 py-0.5 rounded bg-amber-200 text-amber-900">Topic Linked</span>
                </div>
                <div class="flex flex-wrap gap-2">
                  <button type="button" onclick="HUB.openTopicRevisionNote('${q.specialty_id}')" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold min-h-[44px]">Open ${esc(specName(q.specialty_id))} Revision Note</button>
                  <button type="button" onclick="HUB.openRelatedFlashcards('${q.specialty_id}')" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold min-h-[44px]">Drill Related Flashcards</button>
                  <button type="button" onclick="HUB.createFlashcardFromMcq('${q.id}')" class="px-3 py-1.5 rounded-lg border border-teal-300 bg-white hover:bg-teal-50 text-teal-900 text-xs font-semibold min-h-[44px]">+ Save as Flashcard</button>
                  <button type="button" onclick="HUB.askTutorAboutMcq('${q.id}')" class="px-3 py-1.5 rounded-lg bg-fuchsia-700 hover:bg-fuchsia-800 text-white text-xs font-semibold min-h-[44px]">Ask AI Tutor</button>
                  <button type="button" onclick="HUB.flagQuestionForQa('${q.id}')" class="px-3 py-1.5 rounded-lg border border-rose-300 bg-white hover:bg-rose-50 text-rose-800 text-xs font-semibold min-h-[44px]">${(state.flaggedQuestions && state.flaggedQuestions[q.id]) ? 'Flagged for QA' : 'Flag Error/Outdated'}</button>
                </div>
              </div>
            ` : `
              <div class="mt-2 flex flex-wrap gap-2 pt-1">
                <button type="button" onclick="HUB.openTopicRevisionNote('${q.specialty_id}')" class="px-2.5 py-1 rounded-lg border border-teal-200 bg-white hover:bg-teal-50 text-teal-800 text-[11px] font-semibold min-h-[44px]">Linked Topic Note</button>
                <button type="button" onclick="HUB.createFlashcardFromMcq('${q.id}')" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[11px] font-semibold min-h-[44px]">+ Add Flashcard</button>
                <button type="button" onclick="HUB.flagQuestionForQa('${q.id}')" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 text-slate-600 text-[11px] font-semibold min-h-[44px]">${(state.flaggedQuestions && state.flaggedQuestions[q.id]) ? 'Flagged for QA' : 'Flag for QA'}</button>
              </div>
            `}
          </div>
        `;
      }

      return `
        <div id="mcq-card-${q.id}" class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs">
          <div class="flex items-center justify-between gap-2 mb-3">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2.5 py-0.5 rounded-full bg-[#EBF5F5] text-[#0F6E6E] border border-[#CBE4E3] text-xs font-bold">${esc(specName(q.specialty_id))}</span>
              ${q.difficulty === 'FCPaed Hard' ? `<span class="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-extrabold uppercase tracking-wide">FCPaed Hard</span>` : ''}
            </div>
            ${showBookmark ? `
              <button type="button" onclick="HUB.toggleBookmark('${q.id}', 'mcq')" class="text-xs font-semibold px-2.5 py-1 rounded-lg border ${isBookmarked ? 'bg-amber-50 border-amber-300 text-amber-800' : 'border-slate-200 text-slate-500 hover:bg-slate-50'} min-h-[44px]">
                ${isBookmarked ? '★ Saved' : '☆ Bookmark'}
              </button>
            ` : ''}
          </div>
          ${flagsHtml}
          <p class="text-sm sm:text-base font-medium text-slate-900 leading-relaxed mb-2">${esc(q.stem)}</p>
          ${siStripHtml}
          ${visualHtml}
          <div class="space-y-2 mt-3">${optionsHtml}</div>
          ${explanationHtml}
          ${showBookmark && revealAnswer ? `
            <div class="mt-3 pt-3 border-t border-slate-100">
              <label class="text-[11px] font-semibold text-slate-500 block mb-1">Personal Study Note ${hasNote ? '(Saved)' : ''}</label>
              <div class="flex gap-2">
                <input type="text" data-note-input="${q.id}" value="${esc(state.notes[q.id] || '')}" placeholder="Add your own memory hook or SA clinic pearl..." class="flex-1 text-xs px-3 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:border-teal-500" />
                <button type="button" data-save-note="${q.id}" class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 text-white hover:bg-slate-700 min-h-[44px]">Save</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    function renderMcqBank() {
      const f = activeBankFilters;
      const catCounts = {};
      DB.questions.forEach(q => {
        catCounts[q.specialty_id] = (catCounts[q.specialty_id] || 0) + 1;
      });
      const categories = (DB.specialties || []).filter(s => (catCounts[s.id] || 0) > 0);

      const filtered = DB.questions.filter(q => {
        if (f.exactId && q.id !== f.exactId) return false;
        if (f.spec && f.spec !== 'all' && q.specialty_id !== f.spec) return false;
        if (f.mode === 'unseen' && state.attempts[q.id]) return false;
        if (f.mode === 'incorrect' && !(state.attempts[q.id] && !state.attempts[q.id].correct)) return false;
        return true;
      });

      const perPage = 10;
      const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
      if (f.page > totalPages) f.page = totalPages;
      const slice = filtered.slice((f.page - 1) * perPage, f.page * perPage);
      const activeCatObj = categories.find(c => c.id === f.spec);

      return `
        <div class="space-y-4">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h2 class="text-lg sm:text-xl font-extrabold text-slate-900">${activeCatObj ? esc(activeCatObj.name) : 'MCQ Question Bank'}</h2>
            <span class="text-xs font-semibold text-slate-500">${filtered.length.toLocaleString()} vetted registrar questions${window.HUB_V419_PURGED_COUNT ? ' · ' + window.HUB_V419_PURGED_COUNT + ' weak/basic removed' : ''}</span>
          </div>

          <!-- v41.8: FCPaed Registrar Hard-Mode Priority Banner -->
          <div class="rounded-2xl bg-gradient-to-r from-[#0F6E6E] via-[#115E59] to-[#0D4F4F] text-white p-4 sm:p-5 shadow-sm space-y-3">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span class="inline-block px-2 py-0.5 rounded-full bg-white/15 text-teal-100 text-[10px] font-extrabold uppercase tracking-wider">CMSA FCPaed · Multi-Step SBA · 0% Length Giveaways</span>
                <h3 class="text-base sm:text-lg font-extrabold mt-1">FCPaed Registrar Hard Mode</h3>
                <p class="text-xs text-teal-100/90 mt-0.5 leading-relaxed">Timed &amp; Learn-as-You-Go multi-step clinical vignettes with embedded SI vitals/labs strips, 4 equal-length options (A–D), tap-to-strike-out distractors, and 4-option teardowns.</p>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button type="button" onclick="HUB.startV39Exam({ mode: 'timed', hardOnly: true, count: 20, mins: 25, specs: [], pool: 'all', title: 'FCPaed Hard Mode (20 Q · Timed)' })" class="min-h-[44px] px-4 py-2.5 rounded-xl bg-white text-[#0F6E6E] hover:bg-teal-50 text-xs sm:text-sm font-extrabold flex items-center justify-between gap-2 shadow-xs transition">
                <span>Timed Hard Exam (20 Q · 25 min)</span>
                <span aria-hidden="true">→</span>
              </button>
              <button type="button" onclick="HUB.startV39Exam({ mode: 'instant', hardOnly: true, count: 15, specs: [], pool: 'unseen', title: 'FCPaed Hard Learn Mode (Instant Teaching)' })" class="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs sm:text-sm font-extrabold flex items-center justify-between gap-2 transition">
                <span>Hard Learn Mode (Instant Teaching)</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <!-- v41.8: Master a Topic -> Pro Tracker Grid -->
          <div class="bg-white rounded-2xl border border-[#E5ECEB] p-4 shadow-xs space-y-3">
            <div class="flex items-center justify-between gap-2">
              <div>
                <div class="text-[11px] font-extrabold uppercase tracking-wide text-[#0F6E6E]">Master a Topic · Become a Pro</div>
                <p class="text-xs text-slate-500 mt-0.5">Pick any specialty to launch a Learn-as-You-Go Mastery Drill (Hard vignettes first + 4-option teardowns). Hit ≥80% on 10+ questions for Pro.</p>
              </div>
              <button type="button" onclick="HUB.toggleMasteryGrid()" class="min-h-[44px] px-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 shrink-0">${v418ShowMasteryGrid ? 'Hide ▾' : 'Show ▸'}</button>
            </div>
            ${v418ShowMasteryGrid ? `
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                ${categories.map(s => {
                  const sQs = DB.questions.filter(q => q.specialty_id === s.id);
                  const hardCnt = sQs.filter(q => q.difficulty === 'FCPaed Hard').length;
                  const attempted = sQs.filter(q => !!state.attempts[q.id]);
                  const correct = attempted.filter(q => state.attempts[q.id].correct).length;
                  const acc = attempted.length ? Math.round((correct / attempted.length) * 100) : 0;
                  const tier = (attempted.length >= 10 && acc >= 80) ? { lbl: '★ Pro', cls: 'bg-emerald-100 text-emerald-800 border-emerald-200' }
                    : (attempted.length >= 5 && acc >= 65) ? { lbl: 'Registrar', cls: 'bg-teal-50 text-[#0F6E6E] border-teal-200' }
                    : (attempted.length > 0) ? { lbl: 'Learning', cls: 'bg-amber-50 text-amber-800 border-amber-200' }
                    : { lbl: 'Unstarted', cls: 'bg-slate-100 text-slate-500 border-slate-200' };
                  const pct = Math.min(100, Math.round((attempted.length / Math.max(10, sQs.length)) * 100));
                  return `
                    <div class="v418-mastery-card p-3 rounded-xl bg-[#F6F8F9] border border-[#E5ECEB] flex flex-col justify-between gap-2">
                      <div class="flex items-start justify-between gap-2">
                        <div class="min-w-0">
                          <div class="text-xs font-extrabold text-slate-900 leading-snug">${esc(s.name)}</div>
                          <div class="text-[11px] text-slate-500 mt-0.5">${attempted.length}/${sQs.length} done${attempted.length ? ' · ' + acc + '% acc' : ''}${hardCnt ? ' · ' + hardCnt + ' hard' : ''}</div>
                        </div>
                        <span class="px-2 py-0.5 rounded-full border text-[10px] font-extrabold shrink-0 ${tier.cls}">${tier.lbl}</span>
                      </div>
                      <div class="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden"><div class="h-full bg-[#0F6E6E] transition-all" style="width:${pct}%"></div></div>
                      <div class="flex items-center gap-1.5 pt-0.5">
                        <button type="button" onclick="HUB.startTopicMastery('${s.id}')" class="flex-1 min-h-[38px] px-2.5 py-1.5 rounded-lg bg-[#0F6E6E] hover:bg-[#0D5A5A] text-white text-[11px] font-extrabold transition">Learn &amp; Master →</button>
                        <button type="button" onclick="HUB.openMcqCategory('${s.id}')" class="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-[11px] font-bold">Browse</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>

          <!-- v39.0: 3-Pill Exam Mode Selector Row -->
          <div class="v39-exam-pills" role="group" aria-label="MCQ Exam Modes">
            <button type="button" class="v39-exam-pill v39-exam-pill--primary" onclick="HUB.startV39Exam({ mode: 'timed', count: 50, mins: 60, specs: [], pool: 'all', title: 'FC Paed(SA) Part II Mock Exam (50 Q)' })">
              <span><span>Run Exam</span><span class="v39-exam-pill-sub">50 Q · 60 min timed</span></span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" class="v39-exam-pill" onclick="HUB.startV39Exam({ mode: 'timed', count: 20, mins: 25, specs: [], pool: 'all', title: 'Mini Exam Sprint (20 Q)' })">
              <span><span>Run Mini Exam</span><span class="v39-exam-pill-sub">20 Q · 25 min sprint</span></span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" class="v39-exam-pill ${v39ExamBuilder.open ? 'v39-exam-pill--active' : ''}" aria-expanded="${v39ExamBuilder.open ? 'true' : 'false'}" onclick="HUB.toggleCustomExamSheet()">
              <span><span>Choose Your Exam</span><span class="v39-exam-pill-sub">Custom topics &amp; rules</span></span>
              <span aria-hidden="true">${v39ExamBuilder.open ? '▴' : '▾'}</span>
            </button>
          </div>

          ${v39ExamBuilder.open ? `
            <div class="v39-exam-sheet space-y-3.5" role="region" aria-label="Custom Exam Builder">
              <div class="flex items-center justify-between gap-2">
                <div>
                  <h3 class="text-sm font-extrabold text-slate-900">Build Your Custom Exam</h3>
                  <p class="text-xs text-slate-500">Pick one or more categories (or leave unselected for all kept Part II categories).</p>
                </div>
                <button type="button" onclick="HUB.toggleCustomExamSheet()" class="min-h-[44px] px-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50">Close</button>
              </div>

              <div>
                <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Categories (${v39ExamBuilder.specs.length ? v39ExamBuilder.specs.length + ' selected' : 'All ' + categories.length})</div>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" onclick="HUB.toggleCustomExamCat('all')" class="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold border transition ${v39ExamBuilder.specs.length === 0 ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'} min-h-[44px]">All Categories</button>
                  ${categories.map(s => {
                    const sel = v39ExamBuilder.specs.includes(s.id);
                    return `<button type="button" onclick="HUB.toggleCustomExamCat('${s.id}')" class="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${sel ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'} min-h-[44px]">${esc(s.name)} <span class="opacity-70">${catCounts[s.id]}</span></button>`;
                  }).join('')}
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Question Count</div>
                  <div class="grid grid-cols-4 gap-1.5">
                    ${[10, 20, 30, 50].map(n => `
                      <button type="button" onclick="HUB.setCustomExamOpt('count', ${n})" class="min-h-[44px] rounded-xl text-xs font-extrabold border transition ${v39ExamBuilder.count === n ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">${n}</button>
                    `).join('')}
                  </div>
                </div>
                <div>
                  <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Mode</div>
                  <div class="grid grid-cols-2 gap-1.5">
                    ${[['instant', 'Instant Feedback'], ['timed', 'Timed']].map(([mId, mLbl]) => `
                      <button type="button" onclick="HUB.setCustomExamOpt('mode', '${mId}')" class="min-h-[44px] px-2 rounded-xl text-xs font-extrabold border transition ${v39ExamBuilder.mode === mId ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">${mLbl}</button>
                    `).join('')}
                  </div>
                </div>
                <div>
                  <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Question Pool</div>
                  <div class="grid grid-cols-3 gap-1.5">
                    ${[['all', 'All'], ['unseen', 'Unanswered'], ['incorrect', 'Missed']].map(([pId, pLbl]) => `
                      <button type="button" onclick="HUB.setCustomExamOpt('pool', '${pId}')" class="min-h-[44px] px-2 rounded-xl text-xs font-extrabold border transition ${v39ExamBuilder.pool === pId ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">${pLbl}</button>
                    `).join('')}
                  </div>
                </div>
              </div>

              <div class="flex flex-wrap items-center justify-end gap-2 pt-1">
                <button type="button" onclick="HUB.launchV39CustomExam()" class="min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-extrabold">Start Custom Exam →</button>
              </div>
            </div>
          ` : ''}

          <div class="bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 shadow-xs space-y-2.5">
            <div class="sm:hidden">
              <label for="bankSpec" class="sr-only">Select Category</label>
              <select id="bankSpec" class="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-800 bg-white">
                <option value="all" ${(!f.spec || f.spec === 'all') ? 'selected' : ''}>All Categories (${DB.questions.length.toLocaleString()})</option>
                ${categories.map(s => `<option value="${s.id}" ${f.spec === s.id ? 'selected' : ''}>${esc(s.name)} (${catCounts[s.id]})</option>`).join('')}
              </select>
            </div>
            <div class="hidden sm:flex flex-wrap gap-1.5" role="tablist" aria-label="MCQ Categories">
              <button type="button" onclick="HUB.openMcqCategory('all')" class="px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${(!f.spec || f.spec === 'all') ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'} min-h-[44px]">
                All Categories <span class="opacity-70 ml-0.5">${DB.questions.length.toLocaleString()}</span>
              </button>
              ${categories.map(s => `
                <button type="button" onclick="HUB.openMcqCategory('${s.id}')" class="px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${f.spec === s.id ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'} min-h-[44px]">
                  ${esc(s.name)} <span class="opacity-70 ml-0.5">${catCounts[s.id]}</span>
                </button>
              `).join('')}
            </div>
            ${(f.spec && f.spec !== 'all') ? `
              <div class="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div class="inline-flex rounded-lg bg-slate-100 p-0.5" role="group" aria-label="Question status">
                  ${[['all', 'All'], ['unseen', 'Unanswered'], ['incorrect', 'Missed']].map(([mId, mLbl]) => `
                    <button type="button" onclick="HUB.setMcqQuickMode('${mId}')" class="px-3 py-1.5 rounded-md font-bold transition ${(f.mode || 'all') === mId ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'} min-h-[44px]">${mLbl}</button>
                  `).join('')}
                </div>
                <div class="inline-flex rounded-lg bg-slate-100 p-0.5" role="group" aria-label="Answer mode">
                  <button type="button" class="px-3 py-1.5 rounded-md font-bold bg-white text-teal-800 shadow-xs min-h-[44px]">Instant Feedback</button>
                  <button type="button" onclick="HUB.startTimedCategoryQuiz('${f.spec}', 20)" class="px-3 py-1.5 rounded-md font-bold text-slate-600 hover:text-slate-900 min-h-[44px]">Timed 20-Q →</button>
                </div>
              </div>
            ` : ''}
          </div>

          <div class="space-y-4">
            ${slice.length ? slice.map(q => {
              const att = state.attempts[q.id];
              return renderQuestionCard(q, {
                orderedOptions: q.options,
                selectedKey: att ? att.selected : null,
                revealAnswer: !!att,
                onSelectPrefix: 'bank'
              });
            }).join('') : `<div class="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">No questions in this category.</div>`}
          </div>

          ${totalPages > 1 ? `
            <div class="flex items-center justify-between bg-white rounded-xl border border-slate-200 px-4 py-3 text-sm">
              <button type="button" id="bankPrev" ${f.page <= 1 ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg border border-slate-300 disabled:opacity-40 font-medium min-h-[44px]">← Previous</button>
              <span class="text-xs font-medium text-slate-600">Page ${f.page} of ${totalPages}</span>
              <button type="button" id="bankNext" ${f.page >= totalPages ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg border border-slate-300 disabled:opacity-40 font-medium">Next →</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    function renderQuizzes() {
      if (!activeQuiz) {
        return `
          <div class="space-y-5">
            <div>
              <h2 class="text-xl font-extrabold text-slate-900">Interactive Quiz Engine (Registrar → Fellowship)</h2>
              <p class="text-xs text-slate-500">Clinically safe option randomisation, anti-repetition weighting, difficulty filtering, and automatic wrong-answer remediation</p>
            </div>

            <!-- Custom Randomised Session Builder -->
            <div class="bg-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-teal-300">Custom Randomised Session Builder</span>
                  <h3 class="font-bold text-base">Configure Your Exact Registrar Drill</h3>
                </div>
                <span class="text-xs text-slate-300">${getAllQuestions().length.toLocaleString()} total MCQs available</span>
              </div>
              <div class="flex flex-wrap items-center gap-2 text-xs pb-1">
                <span class="font-bold text-slate-300">Quiz Pool:</span>
                ${[
                  ['practice', 'Practice Questions (Current Bank)'],
                  ['exam_prep', 'Exam Prep (880 FC Paed II + 300 Visuals)'],
                  ['all', 'All Mixed (Randomised)']
                ].map(([tId, tLbl]) => `
                  <button type="button" onclick="HUB.setQuizTier('${tId}')" class="px-3 py-1 rounded-full font-bold border transition ${(v9Ui.quizTier || 'practice') === tId ? (tId === 'exam_prep' ? 'bg-rose-600 text-white border-rose-500' : 'bg-teal-600 text-white border-teal-500') : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'} min-h-[44px]">${tLbl}</button>
                `).join('')}
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 text-xs">
                <select id="qBuilderTier" class="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white">
                  <option value="practice" ${(v9Ui.quizTier || 'practice') === 'practice' ? 'selected' : ''}>Practice Questions</option>
                  <option value="exam_prep" ${v9Ui.quizTier === 'exam_prep' ? 'selected' : ''}>Exam Prep (FC Paed II)</option>
                  <option value="all" ${v9Ui.quizTier === 'all' ? 'selected' : ''}>All Mixed (Randomised)</option>
                </select>
                <select id="qBuilderSpec" class="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white">
                  <option value="all" ${v9Ui.quizCustomSpec === 'all' ? 'selected' : ''}>All 19 Specialties (Mixed)</option>
                  ${DB.specialties.map(s => `<option value="${s.id}" ${v9Ui.quizCustomSpec === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
                </select>
                <select id="qBuilderDiff" class="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white">
                  <option value="all" ${v9Ui.quizCustomDiff === 'all' ? 'selected' : ''}>All Difficulty Levels</option>
                  <option value="Registrar Core" ${v9Ui.quizCustomDiff === 'Registrar Core' ? 'selected' : ''}>Registrar Core</option>
                  <option value="Senior Registrar" ${v9Ui.quizCustomDiff === 'Senior Registrar' ? 'selected' : ''}>Senior Registrar</option>
                  <option value="Fellowship" ${v9Ui.quizCustomDiff === 'Fellowship' ? 'selected' : ''}>Fellowship / Complex</option>
                </select>
                <select id="qBuilderCount" class="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white">
                  ${[10, 20, 30, 50, 100].map(n => `<option value="${n}" ${v9Ui.quizCustomCount === n ? 'selected' : ''}>${n} Questions</option>`).join('')}
                </select>
                <label class="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 cursor-pointer">
                  <input id="qBuilderUnseen" type="checkbox" ${v9Ui.quizUnseenFirst ? 'checked' : ''} class="accent-teal-500" />
                  <span>Unseen First</span>
                </label>
                <button type="button" onclick="HUB.launchCustomQuiz()" class="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold">Start Custom Quiz</button>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              ${[
                { mode: 'random20', title: 'Random 20-Question Quiz', desc: '20 unique questions with anti-repetition weighting & shuffled options across all specialties.', badge: 'Most Popular', btn: 'Start 20-Q Quiz' },
                { mode: 'mixed', title: 'Mixed-Specialty Registrar Quiz', desc: '25 questions drawn randomly across the full 19-module paediatric curriculum.', badge: 'Broad', btn: 'Start 25-Q Mixed' },
                { mode: 'incorrect', title: 'Mistake Bank Quiz', desc: 'Targeted drill exclusively from questions you previously answered incorrectly.', badge: 'High Yield', btn: 'Drill Mistakes' },
                { mode: 'difficult', title: 'Visual, ECG & Difficult Quiz', desc: '20 high-complexity questions featuring calibrated ECGs, diagrams, and challenging cases.', badge: 'ECG & Visual', btn: 'Start Visual Quiz' },
                { mode: 'revision', title: 'Smart Revision Quiz', desc: 'Prioritises your weakest specialties (<70% accuracy) and unseen syllabus areas.', badge: 'Adaptive', btn: 'Start Revision' }
              ].map(c => `
                <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4">
                  <div>
                    <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800">${c.badge}</span>
                    <h3 class="font-bold text-base text-slate-900 mt-2">${c.title}</h3>
                    <p class="text-xs text-slate-600 mt-1 leading-relaxed">${c.desc}</p>
                  </div>
                  <button type="button" onclick="HUB.startQuiz('${c.mode}', 'all')" class="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold">${c.btn}</button>
                </div>
              `).join('')}

              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4">
                <div>
                  <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800">Focused</span>
                  <h3 class="font-bold text-base text-slate-900 mt-2">Topic-Specific Quiz</h3>
                  <p class="text-xs text-slate-600 mt-1">Pick any of the 19 specialties for a focused 20-question randomised drill.</p>
                  <select id="quizTopicSelect" class="mt-3 w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white">
                    ${DB.specialties.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}
                  </select>
                </div>
                <button type="button" id="startTopicQuizBtn" class="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold">Launch Topic Quiz</button>
              </div>
            </div>
          </div>
        `;
      }

      const q = activeQuiz.questions[activeQuiz.idx];
      const answeredCount = Object.keys(activeQuiz.answers).length;
      const correctCount = activeQuiz.questions.filter(x => activeQuiz.answers[x.id] === x.correct_key).length;
      const selKey = activeQuiz.answers[q.id] || null;
      const ordered = activeQuiz.shuffleMap[q.id] || q.options;

      return `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="font-bold text-base text-slate-900">${esc(activeQuiz.title)}</h2>
              <p class="text-xs text-slate-500">Question ${activeQuiz.idx + 1} of ${activeQuiz.questions.length} • Score: ${correctCount}/${answeredCount} answered</p>
            </div>
            <div class="flex gap-2">
              <button type="button" id="quizExitBtn" class="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 min-h-[44px]">Change Mode</button>
            </div>
          </div>

          <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div class="h-full bg-teal-600 transition-all" style="width:${Math.round(((activeQuiz.idx + 1) / activeQuiz.questions.length) * 100)}%"></div>
          </div>

          ${renderQuestionCard(q, {
            orderedOptions: ordered,
            selectedKey: selKey,
            revealAnswer: !!selKey,
            onSelectPrefix: 'quiz'
          })}

          <div class="flex items-center justify-between">
            <button type="button" id="quizPrevBtn" ${activeQuiz.idx === 0 ? 'disabled' : ''} class="px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold disabled:opacity-40">← Previous</button>
            ${activeQuiz.idx < activeQuiz.questions.length - 1
              ? `<button type="button" id="quizNextBtn" class="px-5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold">Next Question →</button>`
              : `<button type="button" id="quizFinishBtn" class="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold">Finish Quiz (${correctCount}/${activeQuiz.questions.length})</button>`}
          </div>
        </div>
      `;
    }

    function renderMockExam() {
      if (!activeExam) {
        return `
          <div class="space-y-6">
            <div class="bg-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-teal-300">Paediatric Written Examination Simulation</span>
                  <h3 class="font-bold text-base">Two-Paper Blueprint Simulator &amp; Custom Timed Exam</h3>
                </div>
                <span class="text-xs text-slate-300">Tracks time-per-question &amp; topics losing the most marks</span>
              </div>
              <div class="flex flex-wrap items-center gap-2 text-xs pb-1">
                <span class="font-bold text-slate-300">Exam Question Bank:</span>
                ${[
                  ['exam_prep', 'Exam Prep • 880 FC Paed II + Visuals (Default)'],
                  ['all', 'All Mixed (Exam Prep + Practice Randomised)'],
                  ['practice', 'Practice Questions (Current Bank)']
                ].map(([tId, tLbl]) => `
                  <button type="button" onclick="HUB.setExamTier('${tId}')" class="px-3 py-1 rounded-full font-bold border transition ${(v9Ui.examTier || 'exam_prep') === tId ? (tId === 'exam_prep' ? 'bg-rose-600 text-white border-rose-500' : 'bg-teal-600 text-white border-teal-500') : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'} min-h-[44px]">${tLbl}</button>
                `).join('')}
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                <button type="button" onclick="HUB.startBlueprintExam('paper1', 100, 180)" class="p-3 rounded-xl bg-teal-700 hover:bg-teal-600 text-left font-bold">CMSA Paper 1 (100 Q • 3 Hr)<div class="font-normal text-[11px] text-teal-100 mt-0.5">General, Neonatology, ID, HIV/TB, Community</div></button>
                <button type="button" onclick="HUB.startBlueprintExam('paper2', 100, 180)" class="p-3 rounded-xl bg-indigo-700 hover:bg-indigo-600 text-left font-bold">CMSA Paper 2 (100 Q • 3 Hr)<div class="font-normal text-[11px] text-indigo-100 mt-0.5">Subspecialties, Data, PICU, Cardiology, Ethics</div></button>
                <button type="button" onclick="HUB.startBlueprintExam('full100', 50, 90)" class="p-3 rounded-xl bg-rose-700 hover:bg-rose-600 text-left font-bold">Half-Paper Sprint (50 Q • 90 min)<div class="font-normal text-[11px] text-rose-100 mt-0.5">Weighted CMSA mix + Fatigue Curve analytics</div></button>
                <div class="p-2.5 rounded-xl bg-slate-800 border border-slate-700 space-y-1.5">
                  <div class="flex gap-1.5">
                    <input id="custExamCount" type="text" inputmode="decimal" min="10" max="150" value="30" class="w-1/2 px-2 py-1 rounded bg-slate-900 border border-slate-600 text-white" title="Questions" />
                    <input id="custExamMins" type="text" inputmode="decimal" min="10" max="240" value="45" class="w-1/2 px-2 py-1 rounded bg-slate-900 border border-slate-600 text-white" title="Minutes" />
                  </div>
                  <button type="button" onclick="HUB.startBlueprintExam('custom', Number(document.getElementById('custExamCount').value)||30, Number(document.getElementById('custExamMins').value)||45)" class="w-full py-1 rounded bg-amber-500 text-slate-950 font-bold min-h-[44px]">Launch Custom</button>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">Formal Examination Mode</span>
                  <h2 class="text-xl font-extrabold text-slate-900 mt-2">50-Question Paediatric Mock Examination</h2>
                  <p class="text-sm text-slate-600 mt-1">Timed exam simulation. Answers and explanations are strictly withheld until submission, followed by percentage score, topic-by-topic breakdown, weak-area detection, and full wrong-answer review.</p>
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div>
                  <label class="text-xs font-semibold text-slate-600 block mb-1">Exam Scope</label>
                  <select id="examScopeSelect" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white">
                    <option value="all">Full Curriculum (All 19 Specialties)</option>
                    ${DB.specialties.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="text-xs font-semibold text-slate-600 block mb-1">Time Limit</label>
                  <select id="examMinsSelect" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white">
                    <option value="60" selected>60 Minutes (Standard)</option>
                    <option value="75">75 Minutes</option>
                    <option value="90">90 Minutes (Extended)</option>
                  </select>
                </div>
                <div class="flex items-end">
                  <button type="button" id="launchExamBtn" class="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold shadow">Start 50-Q Mock Exam</button>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 class="font-bold text-base text-slate-900 mb-3">Saved Mock Examination History (${state.examHistory.length})</h3>
              ${state.examHistory.length ? `
                <div class="overflow-x-auto">
                  <table class="w-full text-xs text-left">
                    <thead class="bg-slate-50 text-slate-500 uppercase">
                      <tr><th class="px-3 py-2">Date</th><th class="px-3 py-2">Scope</th><th class="px-3 py-2">Score</th><th class="px-3 py-2">Duration</th></tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${state.examHistory.map(h => `
                        <tr>
                          <td class="px-3 py-2.5 text-slate-600">${esc(h.date)}</td>
                          <td class="px-3 py-2.5 font-medium text-slate-900">${esc(h.scope)}</td>
                          <td class="px-3 py-2.5"><span class="font-bold ${h.pct >= 60 ? 'text-emerald-700' : 'text-rose-700'}">${h.correct}/${h.total} (${h.pct}%)</span></td>
                          <td class="px-3 py-2.5 font-mono text-slate-500">${formatMMSS(h.durationSec)}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              ` : `<p class="text-xs text-slate-500">No mock examinations completed yet. Your real scores and topic breakdowns will appear here automatically after submission.</p>`}
            </div>
          </div>
        `;
      }

      // Post-Submission Results & Review View
      if (activeExam.submitted) {
        const total = activeExam.questions.length;
        const correct = activeExam.questions.filter(q => activeExam.answers[q.id] === q.correct_key).length;
        const pct = Math.round((correct / total) * 100);
        const bySpec = {};
        activeExam.questions.forEach(q => {
          if (!bySpec[q.specialty_id]) bySpec[q.specialty_id] = { total: 0, correct: 0 };
          bySpec[q.specialty_id].total++;
          if (activeExam.answers[q.id] === q.correct_key) bySpec[q.specialty_id].correct++;
        });
        const reviewList = activeExam.questions.filter(q => {
          if (activeExam.reviewFilter === 'wrong') return activeExam.answers[q.id] !== q.correct_key;
          return true;
        });

        return `
          <div class="space-y-5">
            <div class="bg-slate-900 text-white rounded-2xl p-6 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div class="text-xs text-teal-300 font-semibold uppercase">Mock Examination Results</div>
                <h2 class="text-3xl font-extrabold mt-1">${correct} / ${total} (${pct}%)</h2>
                ${renderExamFatigueAndDomainAnalytics(activeExam, bySpec)}
                <p class="text-xs text-slate-300 mt-1">${pct >= 65 ? 'Strong postgraduate benchmark performance.' : 'Review your incorrect answers below — all missed items have been added to your Mistake Bank.'}</p>
              </div>
              <div class="flex gap-2">
                <button type="button" id="examResetBtn" class="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold">New Mock Exam</button>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 class="font-bold text-sm text-slate-900 mb-3">Topic-by-Topic Performance</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                ${Object.entries(bySpec).map(([sid, v]) => {
                  const p = Math.round((v.correct / v.total) * 100);
                  return `
                    <div class="p-3 rounded-xl border ${p < 65 ? 'border-rose-200 bg-rose-50/60' : 'border-slate-200 bg-slate-50'}">
                      <div class="font-semibold text-slate-900">${esc(specName(sid))}</div>
                      <div class="flex justify-between mt-1">
                        <span class="${p < 65 ? 'text-rose-700 font-bold' : 'text-emerald-700 font-bold'}">${v.correct}/${v.total} (${p}%)</span>
                        ${p < 65 ? `<span class="text-rose-700 font-semibold">Weak Area</span>` : ''}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="flex items-center gap-2">
              <button type="button" data-exam-rev="wrong" class="px-3.5 py-2 rounded-xl text-xs font-semibold ${activeExam.reviewFilter === 'wrong' ? 'bg-rose-700 text-white' : 'bg-white border border-slate-300 text-slate-700'}">Wrong Answers Only (${total - correct})</button>
              <button type="button" data-exam-rev="all" class="px-3.5 py-2 rounded-xl text-xs font-semibold ${activeExam.reviewFilter === 'all' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-300 text-slate-700'}">All Questions (${total})</button>
            </div>

            <div class="space-y-4">
              ${reviewList.map(q => renderQuestionCard(q, {
                orderedOptions: activeExam.shuffleMap[q.id] || q.options,
                selectedKey: activeExam.answers[q.id] || null,
                revealAnswer: true,
                onSelectPrefix: 'exam_locked'
              })).join('')}
            </div>
          </div>
        `;
      }

      // Active Timed Exam In-Progress (Strictly Withholds Answers)
      const q = activeExam.questions[activeExam.idx];
      const answeredCount = Object.keys(activeExam.answers).length;
      return `
        <div class="space-y-4">
          <div class="bg-slate-900 text-white rounded-2xl p-4 shadow flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-xs text-teal-300 font-semibold">FORMAL EXAMINATION IN PROGRESS — ANSWERS WITHHELD</div>
              <div class="text-sm font-bold">Question ${activeExam.idx + 1} of ${activeExam.questions.length} • ${answeredCount} answered</div>
            </div>
            <div class="flex items-center gap-3">
              <span id="examCountdown" class="font-mono text-lg font-extrabold px-3 py-1 rounded-lg bg-slate-800 text-amber-300">${formatMMSS(activeExam.remainingSec)}</span>
              <button type="button" onclick="HUB.submitMockExam(false)" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">Submit Exam</button>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div class="lg:col-span-3 space-y-4">
              ${renderQuestionCard(q, {
                orderedOptions: activeExam.shuffleMap[q.id] || q.options,
                selectedKey: activeExam.answers[q.id] || null,
                revealAnswer: false,
                onSelectPrefix: 'exam',
                showBookmark: false
              })}
              <div class="flex items-center justify-between">
                <button type="button" id="examPrevBtn" ${activeExam.idx === 0 ? 'disabled' : ''} class="px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold disabled:opacity-40">← Previous</button>
                <button type="button" id="examFlagBtn" class="px-3.5 py-2 rounded-xl border text-xs font-semibold ${activeExam.flagged[q.id] ? 'bg-amber-100 border-amber-400 text-amber-900' : 'bg-white border-slate-300 text-slate-700'}">${activeExam.flagged[q.id] ? '⚑ Flagged for Review' : '⚐ Flag Question'}</button>
                <button type="button" id="examNextBtn" ${activeExam.idx >= activeExam.questions.length - 1 ? 'disabled' : ''} class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold disabled:opacity-40">Next →</button>
              </div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm h-fit">
              <div class="text-xs font-bold text-slate-700 mb-2.5">Question Navigator</div>
              <div class="grid grid-cols-5 gap-1.5">
                ${activeExam.questions.map((item, i) => {
                  const ans = !!activeExam.answers[item.id];
                  const flg = !!activeExam.flagged[item.id];
                  const cur = i === activeExam.idx;
                  let cls = 'bg-slate-100 text-slate-700';
                  if (ans) cls = 'bg-teal-600 text-white';
                  if (flg) cls = 'bg-amber-400 text-slate-950 font-bold';
                  if (cur) cls += ' ring-2 ring-slate-900';
                  return `<button type="button" data-exam-jump="${i}" class="h-8 rounded-lg text-xs font-semibold ${cls}">${i + 1}</button>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function buildFcQueue() {
      const now = Date.now();
      let pool = getAllFlashcards().filter(c => {
        if (activeFc.ernChapter) return c.ern_chapter === activeFc.ernChapter;
        return activeFc.deckSpec === 'all' || c.specialty_id === activeFc.deckSpec;
      });
      if (activeFc.filter === 'due') pool = pool.filter(c => !state.srs[c.id] || !state.srs[c.id].dueAt || state.srs[c.id].dueAt <= now);
      else if (activeFc.filter === 'revise') pool = pool.filter(c => state.srs[c.id] && state.srs[c.id].status === 'revise');
      else if (activeFc.filter === 'bookmarked') pool = pool.filter(c => state.bookmarks && state.bookmarks[c.id]);
      else if (activeFc.filter === 'compendium') pool = pool.filter(c => c.card_type === 'Compendium High-Yield' || c.card_type === 'Comparison Card');
      if (v9Ui.fcRandomize) pool = shuffleArr(pool);
      activeFc.queue = pool;
      if (activeFc.idx >= pool.length) activeFc.idx = 0;
    }

    function renderFlashcards() {
      buildFcQueue();
      const card = activeFc.queue[activeFc.idx];
      const ernFcBanner = activeFc.ernChapter ? `
        <div class="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="font-semibold text-amber-900">Filtering Flashcards by LET’S STUDY — ERN Chapter ${activeFc.ernChapter}</div>
          <div class="flex items-center gap-2">
            <button type="button" onclick="HUB.openLetsStudyChapter(${activeFc.ernChapter})" class="px-2.5 py-1 rounded-lg bg-amber-600 text-white font-semibold hover:bg-amber-700 min-h-[44px]">← Back to Ch. ${activeFc.ernChapter}</button>
            <button type="button" onclick="HUB.clearErnFcFilter()" class="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 font-semibold hover:bg-amber-100 min-h-[44px]">Show All Flashcards</button>
          </div>
        </div>` : '';
      return `
        <div class="space-y-5">
          ${ernFcBanner}
          ${card && card.specialty_id && window.STG_MODULE ? `<div class="bg-white border border-teal-200 rounded-xl px-3.5 py-2">${window.STG_MODULE.renderStgLinksForSpecialty(card.specialty_id)}</div>` : ''}
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 class="text-xl font-extrabold text-slate-900">Spaced Repetition Flashcards (SM&#8209;2)</h2>
              <p class="text-xs text-slate-500">${ALL_FLASHCARDS.length.toLocaleString()} deduplicated, source-traced cards (MCQs + SA Compendia)</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <select id="fcDeckSelect" class="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-medium">
                <option value="all">All 19 Specialties (Mixed)</option>
                ${DB.specialties.map(s => `<option value="${s.id}" ${activeFc.deckSpec === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
              </select>
              <select id="fcFilterSelect" class="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-medium">
                <option value="due" ${activeFc.filter === 'due' ? 'selected' : ''}>Due for Review</option>
                <option value="revise" ${activeFc.filter === 'revise' ? 'selected' : ''}>Needs Revision Only</option>
                <option value="bookmarked" ${activeFc.filter === 'bookmarked' ? 'selected' : ''}>Bookmarked Cards</option>
                <option value="compendium" ${activeFc.filter === 'compendium' ? 'selected' : ''}>Compendium High-Yield &amp; Comparisons</option>
                <option value="all" ${activeFc.filter === 'all' ? 'selected' : ''}>All Cards in Deck</option>
              </select>
              <button type="button" onclick="HUB.toggleFcRandomize()" class="px-3 py-2 rounded-xl border text-xs font-semibold ${v9Ui.fcRandomize ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300'}">${v9Ui.fcRandomize ? 'Shuffled ✓' : 'Shuffle Deck'}</button>
            </div>
          </div>

          ${card ? `
            <div class="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden">
              <div class="px-5 py-3 bg-slate-900 text-white flex items-center justify-between text-xs">
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded bg-teal-600 font-semibold">${esc(specName(card.specialty_id))}</span>
                  <span class="text-slate-300">${esc(card.card_type)}</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <button type="button" onclick="HUB.toggleBookmark('${card.id}', 'flashcard')" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 font-semibold">${(state.bookmarks && state.bookmarks[card.id]) ? '★ Saved' : '☆ Save'}</button>
                  <span class="font-mono text-teal-300">Card ${activeFc.idx + 1} / ${activeFc.queue.length}</span>
                </div>
              </div>
              <div class="p-6 sm:p-8 min-h-[260px] flex flex-col justify-between gap-6">
                <div>
                  <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Prompt / Clinical Scenario</div>
                  <p class="text-base font-medium text-slate-900 leading-relaxed">${esc(card.front)}</p>
                </div>

                ${activeFc.flipped ? `
                  <div class="p-5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2 fade-in">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-teal-800">Answer &amp; Source Rationale</div>
                    <div class="text-sm text-slate-800 prose-note">${esc(card.back)}</div>
                    <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-2 border-t border-teal-200/60"><span>Source: ${esc(card.source_document)} • p.${card.source_page}${card.source_question_number ? ` (Q${card.source_question_number})` : ''}</span>${verifiedRefBadge(card)}</div>
                  </div>
                ` : `
                  <div class="text-center pt-4">
                    <button type="button" id="fcFlipBtn" class="px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow">Reveal Answer</button>
                  </div>
                `}
              </div>

              ${activeFc.flipped ? `
                <div class="px-6 py-4 bg-slate-50 border-t border-slate-200">
                  <div class="text-[11px] text-center text-slate-500 mb-2.5 font-medium">Rate recall to schedule next SM&#8209;2 spaced repetition interval:</div>
                  <div class="grid grid-cols-4 gap-2 text-xs font-semibold">
                    <button type="button" data-fc-rate="1" class="py-2.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900">Again<br><span class="font-normal text-[10px]">Needs Revision</span></button>
                    <button type="button" data-fc-rate="2" class="py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900">Hard<br><span class="font-normal text-[10px]">1 day</span></button>
                    <button type="button" data-fc-rate="3" class="py-2.5 rounded-xl bg-teal-100 hover:bg-teal-200 text-teal-900">Good<br><span class="font-normal text-[10px]">3–6 days</span></button>
                    <button type="button" data-fc-rate="4" class="py-2.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900">Easy<br><span class="font-normal text-[10px]">Known (10d+)</span></button>
                  </div>
                </div>
              ` : ''}
            </div>
          ` : `
            <div class="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
              <div class="text-lg font-bold text-emerald-700">All caught up for this filter!</div>
              <p class="text-xs text-slate-500">Switch to "All Cards in Deck" or choose another specialty to keep reviewing.</p>
            </div>
          `}
        </div>
      `;
    }

    function renderHighYield() {
      return `
        <div class="space-y-6">
          <div>
            <h2 class="text-xl font-extrabold text-slate-900">High-Yield Revision Centre</h2>
            <p class="text-xs text-slate-500">Verbatim comparative exam matrices and 3-column rapid-revision sheets extracted directly from your South African compendia</p>
          </div>

          <div class="space-y-4">
            <h3 class="font-bold text-sm uppercase tracking-wider text-teal-800">3-Column Last-Minute Rapid Sheets (Source Verbatim)</h3>
            <div class="grid grid-cols-1 gap-4">
              ${CURATED.rapid_three_col.map(r => `
                <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div class="px-5 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
                    <div class="font-bold text-sm">${esc(r.title)}</div>
                    <span class="text-[11px] text-teal-300">${esc(r.source)}</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 text-xs">
                    <div class="p-4 bg-teal-50/40">
                      <div class="font-extrabold text-teal-900 uppercase tracking-wider mb-2">What You Must Know</div>
                      <ul class="list-disc pl-4 space-y-1.5 text-slate-700">${r.know.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
                    </div>
                    <div class="p-4 bg-rose-50/40">
                      <div class="font-extrabold text-rose-900 uppercase tracking-wider mb-2">What You Must Recognise Urgently</div>
                      <ul class="list-disc pl-4 space-y-1.5 text-slate-700">${r.recognise.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
                    </div>
                    <div class="p-4 bg-indigo-50/40">
                      <div class="font-extrabold text-indigo-900 uppercase tracking-wider mb-2">What You Must Do</div>
                      <ul class="list-disc pl-4 space-y-1.5 text-slate-700">${r.do.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="space-y-4">
            <h3 class="font-bold text-sm uppercase tracking-wider text-teal-800">Master Comparative Exam Matrices (Source Verbatim)</h3>
            ${CURATED.high_yield_matrices.map(m => `
              <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div class="px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <h4 class="font-bold text-sm text-slate-900">${esc(m.title)}</h4>
                  <span class="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600">${esc(m.source)}</span>
                </div>
                <div class="overflow-x-auto">
                  <table class="w-full text-xs text-left">
                    <thead class="bg-slate-50 text-slate-600 font-semibold">
                      <tr>${m.headers.map(h => `<th class="px-3 py-2.5 border-b border-slate-200">${esc(h)}</th>`).join('')}</tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${m.rows.map(row => `<tr>${row.map((cell, ci) => `<td class="px-3 py-2.5 align-top ${ci === 0 ? 'font-bold text-slate-900 whitespace-nowrap' : 'text-slate-700'}">${esc(cell)}</td>`).join('')}</tr>`).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function renderCases() {
      const c = CURATED.clinical_cases.find(x => x.id === activeCase.caseId) || CURATED.clinical_cases[0];
      return `
        <div class="space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 class="text-xl font-extrabold text-slate-900">Clinical Case Simulator</h2>
              <p class="text-xs text-slate-500">Progressive registrar-level cases grounded in your uploaded SA guidelines — make a decision at each stage before revealing examiner feedback</p>
            </div>
            <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200">Educational Synthesis (Source-Grounded)</span>
          </div>

          ${renderEcosystemStudyBar(c.specialty_id, 'Connected Study Notes for This Clinical Case')}

          <div class="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div class="space-y-2">
              ${CURATED.clinical_cases.map(item => `
                <button type="button" data-case-pick="${item.id}" class="w-full text-left p-3.5 rounded-xl border text-xs transition ${item.id === c.id ? 'bg-teal-700 text-white border-teal-700 shadow' : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'}">
                  <div class="font-bold">${esc(item.title)}</div>
                  <div class="mt-1 ${item.id === c.id ? 'text-teal-200' : 'text-slate-500'}">${esc(specName(item.specialty_id))} • ${item.stages.length} stages</div>
                </button>
              `).join('')}
            </div>

            <div class="lg:col-span-3 space-y-4">
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                <div class="border-b border-slate-100 pb-3">
                  <h3 class="font-bold text-lg text-slate-900">${esc(c.title)}</h3>
                  <p class="text-xs text-slate-500 mt-0.5">Source basis: ${esc(c.source)}</p>
                </div>

                ${c.stages.slice(0, activeCase.stageIdx + 1).map((st, sIdx) => {
                  const chosenKey = c.id + '-' + sIdx;
                  const chosen = activeCase.chosen[chosenKey];
                  const answered = chosen !== undefined;
                  return `
                    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 fade-in">
                      <div class="text-xs font-extrabold uppercase tracking-wider text-teal-800">${esc(st.stage)}</div>
                      <p class="text-sm text-slate-800 leading-relaxed">${esc(st.reveal)}</p>
                      <div class="text-sm font-semibold text-slate-900 pt-1">${esc(st.prompt)}</div>
                      <div class="space-y-2">
                        ${st.choices.map((ch, ci) => {
                          let cls = 'bg-white border-slate-300 hover:border-teal-500';
                          if (answered) {
                            if (ci === st.correct_idx) cls = 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-400';
                            else if (ci === chosen) cls = 'bg-rose-50 border-rose-400';
                            else cls = 'bg-white/60 border-slate-200 opacity-70';
                          }
                          return `<button type="button" data-case-choice="${chosenKey}|${ci}" class="w-full text-left p-3 rounded-xl border text-xs sm:text-sm ${cls}">${esc(ch)}</button>`;
                        }).join('')}
                      </div>
                      ${answered ? `
                        <div class="p-3.5 rounded-xl bg-white border border-teal-200 space-y-2 text-xs">
                          <div class="font-bold ${chosen === st.correct_idx ? 'text-emerald-700' : 'text-rose-700'}">${chosen === st.correct_idx ? '✓ Optimal Registrar Decision' : '✗ Review Model Approach'}</div>
                          <p class="text-slate-800 leading-relaxed"><strong>Model Answer:</strong> ${esc(st.model_answer)}</p>
                          <p class="text-amber-900 bg-amber-50 p-2.5 rounded-lg border border-amber-200"><strong>Examiner Feedback:</strong> ${esc(st.examiner_feedback)}</p>
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}

                <div class="flex justify-between pt-2">
                  <button type="button" id="caseResetBtn" class="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50">Restart Case</button>
                  ${activeCase.stageIdx < c.stages.length - 1 ? `
                    <button type="button" id="caseNextStageBtn" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Reveal Next Stage →</button>
                  ` : `<span class="text-xs font-bold text-emerald-700 self-center">✓ Final stage reached</span>`}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderOsce() {
      const s = CURATED.osce_stations.find(x => x.id === activeOsce.stationId) || CURATED.osce_stations[0];
      const checkedCount = s.checklist.filter((_, i) => activeOsce.checked[s.id + '-' + i]).length;
      const pct = Math.round((checkedCount / s.checklist.length) * 100);
      const wits = CURATED.wits_clinical_exam;
      const cca = CURATED.cca_osce_guide;
      const modeSwitch = `
        <div class="flex flex-wrap gap-2 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm w-fit">
          <button type="button" onclick="HUB.setOsceMode('approach')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${activeOsceMode === 'approach' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-100'} min-h-[44px]">1. How to Approach OSCE</button>
          <button type="button" onclick="HUB.setOsceMode('playbooks')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${activeOsceMode === 'playbooks' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-100'} min-h-[44px]">2. Station Playbooks (8 Stations)</button>
          <button type="button" onclick="HUB.setOsceMode('stations')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${activeOsceMode === 'stations' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-100'} min-h-[44px]">3. Timed Practice (${CURATED.osce_stations.length})</button>
          <button type="button" onclick="HUB.setOsceMode('wits')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${activeOsceMode === 'wits' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-100'} min-h-[44px]">4. Wits Exam (Dangor)</button>
          <button type="button" onclick="HUB.setOsceMode('voice-sim')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${activeOsceMode === 'voice-sim' ? 'bg-rose-700 text-white' : 'text-rose-700 bg-rose-50 hover:bg-rose-100'} min-h-[44px]">5. Voice/Timer Simulator (35m / 8m)</button>
          <button type="button" onclick="HUB.setOsceMode('viva-traps')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${activeOsceMode === 'viva-traps' ? 'bg-amber-600 text-white' : 'text-amber-900 bg-amber-50 hover:bg-amber-100'} min-h-[44px]">6. Viva Traps (6 Topics)</button>
          <button type="button" onclick="HUB.setOsceMode('spikes-longcase')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${activeOsceMode === 'spikes-longcase' ? 'bg-indigo-700 text-white' : 'text-indigo-800 bg-indigo-50 hover:bg-indigo-100'} min-h-[44px]">7. SPIKES &amp; Long-Case</button>
        </div>
      `;
      if (activeOsceMode === 'voice-sim') {
        return `<div class="space-y-5 fade-in">${modeSwitch}${renderVoiceTimerSim()}</div>`;
      }
      if (activeOsceMode === 'viva-traps') {
        return `<div class="space-y-5 fade-in">${modeSwitch}${window.WITS_HOD_MODULE ? window.WITS_HOD_MODULE.renderVivaTraps() : ''}</div>`;
      }
      if (activeOsceMode === 'spikes-longcase') {
        return `<div class="space-y-5 fade-in">${modeSwitch}${window.WITS_HOD_MODULE ? window.WITS_HOD_MODULE.renderSpikesAndLongCase() : ''}</div>`;
      }
      if (activeOsceMode === 'approach' && cca) {
        return `
          <div class="space-y-5 fade-in">
            <div class="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white rounded-2xl p-6 shadow-md space-y-4">
              <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-500/20 text-teal-200 border border-teal-400/30">CMSA FC PAED(SA) PART II • CCA / OSCE MASTER APPROACH</span>
                  <div class="flex items-center gap-3 mt-2"><img loading="lazy" src="assets/img/illustrations/otoscope.webp" alt="" class="w-11 h-11 object-contain bg-white/95 rounded-xl p-1.5 shadow shrink-0" /><h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">How to Approach &amp; Pass the 8-Station CCA / OSCE</h2></div>
                  <p class="text-xs sm:text-sm text-slate-200 mt-1 max-w-3xl leading-relaxed">${esc(cca.source)}</p>
                </div>
                <div class="flex flex-wrap gap-2 shrink-0">
                  <button type="button" onclick="HUB.openOsceFlashcards()" class="px-3.5 py-2 rounded-xl bg-teal-500 hover:bg-teal-600 text-slate-950 text-xs font-extrabold transition">OSCE Flashcards</button>
                  <button type="button" onclick="HUB.openOsceNotes()" class="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition">Vol 1 &amp; 2 Study Notes</button>
                </div>
              </div>
              <div>${modeSwitch}</div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-sm font-extrabold text-slate-900 mb-3">The 8-Station CCA Carousel (Exact Durations &amp; What Passes vs Fails)</h3>
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left border-collapse">
                  <thead><tr class="bg-slate-100 text-slate-700"><th class="px-3 py-2 font-bold border-b border-slate-200">CCA Station</th><th class="px-3 py-2 font-bold border-b border-slate-200">Duration</th><th class="px-3 py-2 font-bold border-b border-slate-200">Core Examiner Focus</th></tr></thead>
                  <tbody class="divide-y divide-slate-100">
                    ${cca.carousel.map(r => `<tr class="hover:bg-slate-50"><td class="px-3 py-2 font-bold text-slate-900">${esc(r.station)}</td><td class="px-3 py-2 font-semibold text-teal-700 whitespace-nowrap">${esc(r.duration)}</td><td class="px-3 py-2 text-slate-700">${esc(r.focus)}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h3 class="text-sm font-extrabold text-slate-900">CMSA Anchor Statement Rules &amp; Automatic Fail Killers</h3>
                <ul class="space-y-2 text-xs text-slate-700 leading-relaxed list-disc pl-5">
                  ${cca.anchor_rules.map(r => `<li>${r}</li>`).join('')}
                </ul>
              </div>
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h3 class="text-sm font-extrabold text-slate-900">5-Minute Reading Time Master Routine</h3>
                <ul class="space-y-2 text-xs text-slate-700 leading-relaxed">
                  ${cca.five_min_routine.map(r => `<li class="p-2.5 rounded-xl bg-teal-50/70 border border-teal-200">${r}</li>`).join('')}
                </ul>
                <div class="p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs">
                  <div class="font-extrabold text-teal-300 mb-1">60-Second Consultant Summary Template</div>
                  <p class="italic leading-relaxed">${esc(cca.consultant_summary_template)}</p>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-sm font-extrabold text-slate-900 mb-3">CMSA Written &amp; Clinical Blueprint Weighting</h3>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                ${cca.blueprint.map(b => `
                  <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div class="flex items-center justify-between gap-2 mb-1">
                      <span class="text-xs font-extrabold text-slate-900">${esc(b.domain)}</span>
                      <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-teal-100 text-teal-800">${esc(b.share)}</span>
                    </div>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(b.topics)}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      }
      if (activeOsceMode === 'playbooks' && cca) {
        const pbs = cca.playbooks || [];
        const curPb = pbs.find(p => p.id === activeOscePlaybook) || pbs[0];
        return `
          <div class="space-y-5 fade-in">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 class="text-xl font-extrabold text-slate-900">Station-by-Station CCA / OSCE Playbooks</h2>
                <p class="text-xs text-slate-500">Divided cleanly across all 8 CMSA stations, 9 Short Cases &amp; 3 Practical Skills.</p>
              </div>
              ${modeSwitch}
            </div>
            <div class="flex flex-wrap gap-2">
              ${pbs.map(p => `
                <button type="button" onclick="HUB.setOscePlaybook('${p.id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold border transition ${curPb.id === p.id ? 'bg-teal-700 text-white border-teal-700 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">${esc(p.short)}</button>
              `).join('')}
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <h3 class="text-lg font-extrabold text-slate-900">${esc(curPb.title)}</h3>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-100 text-teal-800">${esc(curPb.badge)}</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                ${(curPb.sections || []).map(sec => `
                  <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div class="text-xs font-extrabold uppercase tracking-wider text-teal-800">${esc(sec.heading)}</div>
                    <ul class="space-y-2 text-xs text-slate-800 leading-relaxed list-disc pl-5">
                      ${(sec.bullets || []).map(b => `<li>${b}</li>`).join('')}
                    </ul>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      }
      if (activeOsceMode === 'wits' && wits) {
        const curSys = (wits.systems || []).find(x => x.id === activeWitsSys) || wits.systems[0];
        return `
          <div class="space-y-5 fade-in">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 class="text-xl font-extrabold text-slate-900">Wits Paediatric Clinical Examination &amp; Assessment Guide</h2>
                <p class="text-xs text-slate-500">${esc(wits.source)}</p>
              </div>
              ${modeSwitch}
            </div>
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-sm font-extrabold text-teal-900 mb-3">The Wits 5-Step Bedside System &amp; 'Making an Assessment' Pyramid</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                ${(wits.five_step_framework || []).map(f => `
                  <div class="p-3.5 rounded-xl bg-teal-50/50 border border-teal-100">
                    <div class="font-bold text-xs text-teal-950 mb-1">${esc(f.step)}</div>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(f.detail)}</p>
                  </div>
                `).join('')}
              </div>
              <div class="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
                <div class="font-bold">Bedside Dos &amp; Don'ts (Wits):</div>
                ${(wits.golden_rules || []).map(r => `<div>${esc(r)}</div>`).join('')}
              </div>
            </div>
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div class="flex flex-wrap gap-2">
                ${(wits.systems || []).map(sys => `
                  <button type="button" onclick="HUB.setWitsSys('${sys.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${curSys.id === sys.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'} min-h-[44px]">${esc(sys.title)}</button>
                `).join('')}
              </div>
              <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 leading-relaxed"><span class="font-bold">Key Peripheral / Synthesis Clues:</span> ${esc(curSys.key_clues)}</div>
              <div class="space-y-2">
                ${(curSys.central_steps || []).map((st, i) => `
                  <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex gap-3 items-start">
                    <span class="w-6 h-6 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0">${i + 1}</span>
                    <p class="text-xs text-slate-800 leading-relaxed">${esc(st)}</p>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-sm font-extrabold text-slate-900 mb-3">High-Yield OSCE Reference Charts (Developmental Delay Algorithm, Ballard Score &amp; Clubbing)</h3>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                ${(wits.visuals || []).map(v => IMAGES[v.fig] ? `
                  <figure class="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden flex flex-col">
                    <img loading="lazy" src="${IMAGES[v.fig]}" alt="${esc(v.caption)}" data-zoom-img="${esc(v.fig)}" data-zoom-cap="${esc(v.caption)}" class="w-full h-64 object-contain bg-white p-2 cursor-zoom-in" />
                    <figcaption class="p-3 text-xs text-slate-700 leading-relaxed border-t border-slate-200 flex-1">${esc(v.caption)}</figcaption>
                  </figure>
                ` : '').join('')}
              </div>
            </div>
          </div>
        `;
      }
      return `
        <div class="space-y-5">
          ${renderEcosystemStudyBar(s.specialty_id, 'Connected Study Notes for Active OSCE Station (' + s.title + ')')}
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 class="text-xl font-extrabold text-slate-900">OSCE &amp; Viva Preparation (${CURATED.osce_stations.length} Stations)</h2>
              <div class="mt-2">${modeSwitch}</div>
              <p class="text-xs text-slate-500">Timed clinical stations with candidate instructions, interactive examiner marking checklists, model answers, and common mistakes</p>
            </div>
            <div class="flex items-center gap-2 bg-slate-900 text-white px-3.5 py-2 rounded-xl">
              <span id="osceTimerDisplay" class="font-mono font-bold text-amber-300">${formatMMSS(activeOsce.timerSec)}</span>
              <button type="button" id="osceTimerToggle" class="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-xs font-semibold min-h-[44px]">${activeOsce.timerRunning ? 'Pause' : 'Start Timer'}</button>
              <button type="button" id="osceTimerReset" class="px-2 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-xs min-h-[44px]">Reset</button>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div class="space-y-2">
              ${CURATED.osce_stations.map(st => `
                <button type="button" data-osce-pick="${st.id}" class="w-full text-left p-3 rounded-xl border text-xs transition ${st.id === s.id ? 'bg-teal-700 text-white border-teal-700 shadow' : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'}">
                  <div class="text-[10px] uppercase font-bold ${st.id === s.id ? 'text-teal-200' : 'text-teal-700'}">${esc(st.category)}</div>
                  <div class="font-bold mt-0.5">${esc(st.title)}</div>
                </button>
              `).join('')}
            </div>

            <div class="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div class="border-b border-slate-100 pb-3">
                <div class="flex flex-wrap items-center gap-2 text-[11px] mb-1">
                  <span class="px-2 py-0.5 rounded bg-teal-50 text-teal-800 font-bold">${esc(s.category)}</span>
                  <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600">${s.duration_min} min station</span>
                </div>
                <h3 class="text-lg font-bold text-slate-900">${esc(s.title)}</h3>
                <p class="text-xs text-slate-500 mt-0.5">Source basis: ${esc(s.source)}</p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div class="p-4 rounded-xl bg-teal-50/60 border border-teal-100">
                  <div class="font-bold text-teal-900 uppercase mb-1">Candidate Instructions</div>
                  <p class="text-slate-800 leading-relaxed">${esc(s.candidate_instructions)}</p>
                </div>
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="font-bold text-slate-900 uppercase mb-1">Clinical Scenario</div>
                  <p class="text-slate-700 leading-relaxed">${esc(s.scenario)}</p>
                </div>
              </div>

              <div class="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5">
                <div class="flex items-center justify-between">
                  <div class="text-xs font-bold uppercase tracking-wider text-slate-800">Interactive Examiner Marking Checklist</div>
                  <span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${pct >= 70 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">Score: ${checkedCount}/${s.checklist.length} (${pct}%)</span>
                </div>
                <div class="space-y-1.5">
                  ${s.checklist.map((item, i) => {
                    const key = s.id + '-' + i;
                    const chk = !!activeOsce.checked[key];
                    return `
                      <label class="flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 cursor-pointer text-xs">
                        <input type="checkbox" data-osce-chk="${key}" ${chk ? 'checked' : ''} class="mt-0.5 rounded text-teal-700 focus:ring-teal-600" />
                        <span class="${chk ? 'line-through text-slate-400' : 'text-slate-700'}">${esc(item)}</span>
                      </label>
                    `;
                  }).join('')}
                </div>
              </div>

              <details class="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 text-xs">
                <summary class="cursor-pointer font-bold text-emerald-900">Reveal Model Approach, Model Answer &amp; Common Mistakes</summary>
                <div class="mt-3 space-y-2 text-slate-800 leading-relaxed">
                  <p><strong>Expected Approach:</strong> ${esc(s.expected_approach)}</p>
                  <p><strong>Model Answer:</strong> ${esc(s.model_answer)}</p>
                  <p class="text-rose-900 bg-rose-50 p-2.5 rounded-lg border border-rose-200"><strong>Common Candidate Mistakes:</strong> ${esc(s.common_mistakes)}</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      `;
    }

    function renderReference() {
      const cats = [...new Set(CURATED.reference_tables.map(r => r.category))];
      const filtered = CURATED.reference_tables.filter(r => {
        if (activeRefFilter.cat !== 'all' && r.category !== activeRefFilter.cat) return false;
        if (activeRefFilter.query) {
          const q = activeRefFilter.query.toLowerCase();
          const blob = (r.title + ' ' + r.rows.flat().join(' ')).toLowerCase();
          if (!blob.includes(q)) return false;
        }
        return true;
      });

      return `
        <div class="space-y-5">
          <div>
            <h2 class="text-xl font-extrabold text-slate-900">Searchable Clinical Reference Library</h2>
            <p class="text-xs text-slate-500">Strictly source-derived South African &amp; international clinical tables, schedules, dosing, and formulas — zero invented ranges or doses</p>
          </div>

          <!-- Dedicated Verified Guideline & Textbook Registry -->
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-5 py-3.5 bg-teal-900 text-white flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-bold text-sm">Verified Authoritative Guideline &amp; Textbook Registry</h3>
                <p class="text-[11px] text-teal-200">SA NDoH STGs, WHO, Professional Society Guidelines, Nelson 22nd Ed., Park's 7th Ed. — with Publication Date, Version &amp; Last Verified Date</p>
              </div>
              <span class="text-[11px] px-2.5 py-1 rounded-lg bg-teal-800 text-teal-100 font-semibold">${(CURATED.v9_extensions?.verified_guidelines_registry || []).length} Verified Sources</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-xs text-left">
                <thead class="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th class="px-4 py-2.5 font-bold">Guideline / Reference</th>
                    <th class="px-4 py-2.5 font-bold">Specialty</th>
                    <th class="px-4 py-2.5 font-bold">Published</th>
                    <th class="px-4 py-2.5 font-bold">Version</th>
                    <th class="px-4 py-2.5 font-bold">Last Verified</th>
                    <th class="px-4 py-2.5 font-bold">Source</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${(CURATED.v9_extensions?.verified_guidelines_registry || []).filter(g => {
                    if (!activeRefFilter.query) return true;
                    const q = activeRefFilter.query.toLowerCase();
                    return (g.title + ' ' + g.body + ' ' + g.specialty + ' ' + g.version).toLowerCase().includes(q);
                  }).map(g => `
                    <tr class="hover:bg-slate-50">
                      <td class="px-4 py-2.5"><div class="font-bold text-slate-900">${esc(g.title)}</div><div class="text-[11px] text-slate-500">${esc(g.body)}</div></td>
                      <td class="px-4 py-2.5 text-slate-700">${esc(g.specialty)}</td>
                      <td class="px-4 py-2.5 whitespace-nowrap text-slate-700">${esc(g.pub_date)}</td>
                      <td class="px-4 py-2.5 text-slate-700">${esc(g.version)}</td>
                      <td class="px-4 py-2.5 whitespace-nowrap"><span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-semibold">${esc(g.lastVerified || g.last_verified || 'Not yet verified')}</span></td>
                      <td class="px-4 py-2.5 whitespace-nowrap"><a href="${esc(g.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${esc(g.title)} (opens in new tab)" class="text-teal-700 hover:underline font-semibold">Open ↗</a></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col sm:flex-row gap-3">
            <input id="refSearch" type="text" value="${esc(activeRefFilter.query)}" placeholder="Search guidelines, vaccines, milestones, doses, formulas, MUAC..." class="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-teal-600" />
            <select id="refCat" class="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white">
              <option value="all">All Categories</option>
              ${cats.map(c => `<option value="${c}" ${activeRefFilter.cat === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          </div>

          <div class="space-y-4">
            ${filtered.map(r => `
              <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div class="px-5 py-3.5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div class="flex items-center gap-2 mb-0.5">
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-600">${esc(r.category)}</span>
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-400/30">Jurisdiction: ${esc(r.jurisdiction)}</span>
                    </div>
                    <h3 class="font-bold text-sm">${esc(r.title)}</h3>
                  </div>
                  <span class="text-[11px] text-slate-300">${esc(r.source)}</span>
                </div>
                <div class="overflow-x-auto">
                  <table class="w-full text-xs text-left">
                    <thead class="bg-slate-50 text-slate-600 font-semibold">
                      <tr>${r.headers.map(h => `<th class="px-3 py-2.5 border-b border-slate-200">${esc(h)}</th>`).join('')}</tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${r.rows.map(row => `<tr>${row.map((cell, ci) => `<td class="px-3 py-2.5 align-top ${ci === 0 ? 'font-bold text-slate-900' : 'text-slate-700'}">${esc(cell)}</td>`).join('')}</tr>`).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Source Guideline Citations from PDFs -->
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h3 class="font-bold text-sm text-slate-900">Source Guideline Directories Extracted from Uploaded MCQ Banks</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              ${Object.entries(DB.source_references || {}).map(([fname, text]) => `
                <details class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <summary class="cursor-pointer font-semibold text-slate-800">${esc(fname)}</summary>
                  <div class="mt-2 text-slate-600 prose-note">${esc(text)}</div>
                </details>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function renderTracker() {
      const st = getStats();
      const repeatWrong = DB.questions.filter(q => state.attempts[q.id] && state.attempts[q.id].wrongCount >= 1)
        .sort((a, b) => state.attempts[b.id].wrongCount - state.attempts[a.id].wrongCount).slice(0, 10);

      return `
        <div class="space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-xl font-extrabold text-slate-900">Performance Tracker</h2>
              <p class="text-xs text-slate-500">100% real recorded study activity — zero simulated or invented statistics</p>
            </div>
            <span class="text-xs font-mono bg-slate-900 text-teal-300 px-3 py-1.5 rounded-xl">Active Study Time: ${formatMMSS(state.studySeconds)}</span>
          </div>

          <!-- Transparent Readiness & Study Streak Row -->
          ${(() => {
            const totalQs = getAllQuestions().length;
            const covPct = totalQs ? Math.round((st.attempted / totalQs) * 100) : 0;
            const fcKnown = Object.values(state.srs || {}).filter(x => x.status === 'known').length;
            const fcPct = getAllFlashcards().length ? Math.round((fcKnown / getAllFlashcards().length) * 100) : 0;
            const readiness = Math.round(0.5 * st.accuracy + 0.3 * covPct + 0.2 * fcPct);
            return `
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-1.5">
                  <div class="flex items-center justify-between"><span class="text-xs font-bold text-slate-500 uppercase">Transparent Progress Index</span><span class="text-xl font-extrabold text-teal-700">${readiness}%</span></div>
                  <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-teal-600" style="width:${readiness}%"></div></div>
                  <p class="text-[11px] text-slate-500 leading-snug">Formula: 50% MCQ Accuracy (${st.accuracy}%) + 30% Bank Coverage (${covPct}%) + 20% Flashcard Mastery (${fcPct}%). No hidden weighting.</p>
                </div>
                <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-1.5">
                  <div class="flex items-center justify-between"><span class="text-xs font-bold text-slate-500 uppercase">Study Streak &amp; Daily Target</span><span class="text-xl font-extrabold text-amber-600">${state.streakDays || 1} day${(state.streakDays || 1) === 1 ? '' : 's'}</span></div>
                  <div class="flex items-center gap-2 text-xs text-slate-600">
                    <span>Goal:</span>
                    <input type="text" inputmode="decimal" min="5" max="200" value="${state.dailyGoalMcqs || 25}" onchange="HUB.setDailyGoals(this.value, null)" class="w-16 px-2 py-0.5 rounded border border-slate-200 text-xs" /> MCQs /
                    <input type="text" inputmode="decimal" min="10" max="300" value="${state.dailyGoalMins || 45}" onchange="HUB.setDailyGoals(null, this.value)" class="w-16 px-2 py-0.5 rounded border border-slate-200 text-xs" /> min
                  </div>
                </div>
                <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between">
                  <div>
                    <span class="text-xs font-bold text-slate-500 uppercase">Weakness-Based Revision</span>
                    <p class="text-xs text-slate-700 mt-1">${st.weakSpecs.length ? `Priority gaps: <b>${st.weakSpecs.slice(0, 3).map(w => esc(w.name) + ' (' + w.acc + '%)').join(', ')}</b>` : 'Answer more MCQs across specialties to unlock weakness targeting.'}</p>
                  </div>
                  <button type="button" onclick="HUB.startQuiz('revision', 'all')" class="mt-2 w-full py-1.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold min-h-[44px]">Launch Targeted Weakness Quiz</button>
                </div>
              </div>
            `;
          })()}

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 class="font-bold text-sm text-slate-900 mb-3">Accuracy % by Specialty</h3>
              <div class="relative h-72"><canvas id="specAccChart"></canvas></div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 class="font-bold text-sm text-slate-900 mb-3">Mock Examination Score Trend</h3>
              <div class="relative h-72"><canvas id="examTrendChart"></canvas></div>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 class="font-bold text-sm text-slate-900 mb-3">Frequently Missed Questions (${repeatWrong.length})</h3>
            ${repeatWrong.length ? `
              <div class="space-y-2 text-xs">
                ${repeatWrong.map(q => `
                  <div class="p-3 rounded-xl bg-rose-50/60 border border-rose-100 flex items-center justify-between gap-3">
                    <div class="min-w-0">
                      <div class="font-semibold text-slate-900 truncate">${esc(q.stem)}</div>
                      <div class="text-rose-700 mt-0.5">${esc(specName(q.specialty_id))} • Missed ${state.attempts[q.id].wrongCount}x</div>
                    </div>
                    <button type="button" onclick="HUB.practiceSpecialty('${q.specialty_id}')" class="px-3 py-1.5 rounded-lg bg-rose-700 text-white font-semibold shrink-0 min-h-[44px]">Review</button>
                  </div>
                `).join('')}
              </div>
            ` : `<p class="text-xs text-slate-500">No missed questions recorded yet. As you practise MCQs and Mock Exams, missed questions will be prioritised here automatically.</p>`}
          </div>
        </div>
      `;
    }

    function mountTrackerCharts() {
      destroyCharts();
      const st = getStats();
      const c1 = document.getElementById('specAccChart');
      if (c1 && window.Chart) {
        const labels = DB.specialties.map(s => s.short);
        const vals = DB.specialties.map(s => {
          const b = st.bySpec[s.id];
          return b && b.attempted ? Math.round((b.correct / b.attempted) * 100) : 0;
        });
        activeCharts.push(new Chart(c1, {
          type: 'bar',
          data: { labels, datasets: [{ label: 'Accuracy %', data: vals, backgroundColor: vals.map(v => v >= 70 ? '#0f766e' : (v > 0 ? '#e11d48' : '#e2e8f0')), borderRadius: 6 }] },
          options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } }, plugins: { legend: { display: false } } }
        }));
      }
      const c2 = document.getElementById('examTrendChart');
      if (c2 && window.Chart) {
        const hist = state.examHistory.slice().reverse();
        activeCharts.push(new Chart(c2, {
          type: 'line',
          data: {
            labels: hist.length ? hist.map((_, i) => 'Exam ' + (i + 1)) : ['No Exams Yet'],
            datasets: [{ label: 'Score %', data: hist.length ? hist.map(h => h.pct) : [0], borderColor: '#0f766e', backgroundColor: 'rgba(15,118,110,0.12)', fill: true, tension: 0.3 }]
          },
          options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } } }
        }));
      }
    }

    function renderPlanner() {
      const st = getStats();
      const completedCount = Object.keys(state.completedSpecs).length;
      const orderedSpecs = DB.specialties.slice().sort((a, b) => {
        const ba = st.bySpec[a.id], bb = st.bySpec[b.id];
        const accA = ba.attempted ? (ba.correct / ba.attempted) : 0.5;
        const accB = bb.attempted ? (bb.correct / bb.attempted) : 0.5;
        return accA - accB;
      });
      const topPriority = orderedSpecs[0];

      return `
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 class="font-bold text-base text-slate-900">Automated Weekly Revision Schedule &amp; Plan Controls</h3>
                  <p class="text-xs text-slate-500">Generates a weakness-weighted 7-day fellowship study timetable from your actual MCQ gaps &amp; exam date.</p>
                </div>
                <div class="flex flex-wrap gap-2 text-xs">
                  <button type="button" onclick="HUB.generateWeeklySchedule()" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold">Auto-Generate Weekly Plan</button>
                  <button type="button" onclick="HUB.togglePlanPaused()" class="px-3.5 py-2 rounded-xl border font-semibold ${state.planPaused ? 'bg-amber-100 border-amber-300 text-amber-900' : 'border-slate-300 text-slate-700'}">${state.planPaused ? 'Plan Paused — Resume' : 'Pause Study Plan'}</button>
                  <button type="button" onclick="HUB.exportTopicPdf()" class="px-3.5 py-2 rounded-xl bg-slate-900 text-white font-semibold">Print Progress Report</button>
                </div>
              </div>
              ${(state.weeklySchedule && state.weeklySchedule.length) ? `
                <div class="grid grid-cols-1 md:grid-cols-7 gap-2 pt-2">
                  ${state.weeklySchedule.map(d => `
                    <div class="p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs space-y-1">
                      <div class="font-extrabold text-teal-800">${esc(d.day)}</div>
                      <div class="font-bold text-slate-900 leading-snug">${esc(d.topic)}</div>
                      <div class="text-[11px] text-slate-600">${esc(d.task)}</div>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>

        <div class="space-y-5">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 class="text-xl font-extrabold text-slate-900">Personal Revision Planner</h2>
              <p class="text-xs text-slate-500">Balances all 19 paediatric modules, prioritises weak topics, and schedules daily active recall</p>
            </div>
            <div class="flex items-center gap-2">
              <label class="text-xs font-semibold text-slate-600">Target Exam Date:</label>
              <input id="examDateInput" type="date" value="${esc(state.examDate)}" class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs bg-white" />
            </div>
          </div>

          <div class="bg-teal-900 text-white rounded-2xl p-5 shadow-sm space-y-3">
            <div class="text-xs font-bold uppercase tracking-wider text-teal-300">Suggested Daily Revision Session</div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <button type="button" onclick="HUB.startQuiz('random20', '${topPriority.id}')" class="p-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-left transition">
                <div class="font-bold text-sm">1. 20 Priority MCQs</div>
                <div class="text-teal-200 mt-1">Focus: ${esc(topPriority.name)}</div>
              </button>
              <button type="button" onclick="HUB.navigate('flashcards')" class="p-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-left transition">
                <div class="font-bold text-sm">2. Spaced Repetition Cards</div>
                <div class="text-teal-200 mt-1">${st.fcDue} cards due in queue</div>
              </button>
              <button type="button" onclick="HUB.navigate('cases')" class="p-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-left transition">
                <div class="font-bold text-sm">3. 1 Case or OSCE Station</div>
                <div class="text-teal-200 mt-1">Active clinical reasoning drill</div>
              </button>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-bold text-sm text-slate-900">Curriculum Completion Checklist (${completedCount}/19 Modules)</h3>
              <span class="text-xs text-slate-500">Sorted by priority</span>
            </div>
            <div class="divide-y divide-slate-100">
              ${orderedSpecs.map(s => {
                const b = st.bySpec[s.id];
                const acc = b.attempted ? Math.round((b.correct / b.attempted) * 100) + '% acc' : 'Not started';
                const done = !!state.completedSpecs[s.id];
                return `
                  <div class="py-2.5 flex items-center justify-between gap-3 text-xs">
                    <label class="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" ${done ? 'checked' : ''} onchange="HUB.toggleSpecComplete('${s.id}')" class="rounded text-teal-700" />
                      <span class="font-semibold ${done ? 'line-through text-slate-400' : 'text-slate-800'}">${esc(s.name)}</span>
                    </label>
                    <div class="flex items-center gap-3">
                      <span class="text-slate-500">${b.attempted}/${b.total} MCQs • ${acc}</span>
                      <button type="button" onclick="HUB.openSpecialty('${s.id}')" class="text-teal-700 font-semibold hover:underline">Study</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function renderBookmarks() {
      const bmIds = Object.keys(state.bookmarks);
      const bmQuestions = DB.questions.filter(q => state.bookmarks[q.id]);
      const bmNotes = DB.study_notes.filter(n => state.bookmarks[n.id]);
      const noteEntries = Object.entries(state.notes);

      return `
        <div class="space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-xl font-extrabold text-slate-900">Bookmarks, Personal Notes &amp; Data Manager</h2>
              <p class="text-xs text-slate-500">Manage your personalised revision collection, export/restore backups, or import additional JSON question/note packs</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="HUB.exportBackup()" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold">Export Progress JSON</button>
              <label class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer">
                Import Backup / Pack JSON
                <input id="importJsonInput" type="file" accept=".json" class="hidden" />
              </label>
              <button type="button" onclick="HUB.resetProgress()" class="px-3.5 py-2 rounded-xl border border-rose-300 text-rose-700 hover:bg-rose-50 text-xs font-semibold">Reset Progress</button>
            </div>
          </div>
          ${(() => {
            const rev = getRevisionActivitySummary();
            if (!rev.bookmarkedList.length) return '';
            return `
              <div class="bg-white rounded-2xl border border-indigo-200 p-5 shadow-sm space-y-3">
                <div class="flex items-center justify-between">
                  <h3 class="text-sm font-extrabold text-slate-900">Bookmarked Study Sections (${rev.bookmarkedList.length})</h3>
                  <span class="text-[11px] font-semibold text-indigo-700">Saved from Incorrect MCQs</span>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  ${rev.bookmarkedList.map(item => `
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                      <div class="min-w-0">
                        <span class="text-[10px] font-extrabold uppercase text-indigo-700">${esc(item.badge)}</span>
                        <div class="text-xs font-bold text-slate-900 leading-snug break-words">${esc(item.title)}</div>
                        <div class="text-[11px] text-slate-600 leading-snug break-words">${esc(item.sectionLabel)}</div>
                      </div>
                      <button type="button" onclick="HUB.openSavedStudySection('${esc(item.key)}')" class="px-3 py-1.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold shrink-0 min-h-[44px]">Open →</button>
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
          })()}

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h3 class="font-bold text-sm text-slate-900">Bookmarked MCQs (${bmQuestions.length}) &amp; Compendia (${bmNotes.length})</h3>
            ${bmIds.length ? `
              <div class="space-y-2.5 text-xs">
                ${bmNotes.map(n => `
                  <div class="p-3 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-between gap-3">
                    <div>
                      <div class="font-bold text-teal-900">${esc(n.title)}</div>
                      <div class="text-teal-700">Study Compendium • ${esc(specName(n.specialty_id))}</div>
                    </div>
                    <div class="flex gap-2">
                      <button type="button" onclick="HUB.openSpecialty('${n.specialty_id}')" class="px-2.5 py-1 rounded-lg bg-teal-700 text-white font-semibold min-h-[44px]">Open</button>
                      <button type="button" onclick="HUB.toggleBookmark('${n.id}', 'note')" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-slate-700 min-h-[44px]">Remove</button>
                    </div>
                  </div>
                `).join('')}
                ${bmQuestions.map(q => `
                  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                    <div class="min-w-0">
                      <div class="font-semibold text-slate-900 truncate">${esc(q.stem)}</div>
                      <div class="text-slate-500 mt-0.5">${esc(specName(q.specialty_id))} • Q${q.source_question_number} (p.${q.source_page})</div>
                    </div>
                    <div class="flex gap-2 shrink-0">
                      <button type="button" onclick="HUB.practiceSpecialty('${q.specialty_id}')" class="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-semibold min-h-[44px]">Open</button>
                      <button type="button" onclick="HUB.toggleBookmark('${q.id}', 'mcq')" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-slate-700 min-h-[44px]">Remove</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `<p class="text-xs text-slate-500">No bookmarks saved yet. Click "☆ Bookmark" on any MCQ or Compendium to build your personalised revision collection.</p>`}
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h3 class="font-bold text-sm text-slate-900">Your Personal Study Notes (${noteEntries.length})</h3>
            ${noteEntries.length ? `
              <div class="space-y-2 text-xs">
                ${noteEntries.map(([id, txt]) => `
                  <div class="p-3 rounded-xl bg-amber-50/50 border border-amber-200">
                    <div class="font-bold text-slate-700 mb-1">${esc(id)}</div>
                    <div class="text-slate-800">${esc(txt)}</div>
                  </div>
                `).join('')}
              </div>
            ` : `<p class="text-xs text-slate-500">No personal notes added yet. After answering any MCQ, use the personal note box below the explanation to record your own clinical pearls.</p>`}
          </div>
        </div>
      `;
    }


    
    // ================= CLINICAL SKILLS (WITS — DANGOR, SHAW & LALA) =================
    let activeSkillsSubtab = 'systems';
    let activeSkillsSys = 'wits-cardio';
    let skillsChecked = (() => {
      try { return JSON.parse(localStorage.getItem('mayat_dangor_checks_v1') || '{}'); } catch { return {}; }
    })();
    function saveSkillsChecked() {
      try { localStorage.setItem('mayat_dangor_checks_v1', JSON.stringify(skillsChecked)); } catch {}
    }

    function renderClinicalSkills() {
      const w = CURATED.wits_clinical_exam;
      if (!w) return '<div class="p-6 text-sm text-slate-600">Clinical Skills module not found.</div>';
      const subtabs = [
        { id: 'history', label: '1. History, Dos/Don\'ts & 5-Step Approach' },
        { id: 'systems', label: '2. All 6 Systems (Full Depth)' },
        { id: 'partb', label: '3. Part B: Vitals, Cutoffs & Signs Glossary' },
        { id: 'assess', label: '4. Making an Assessment & Milestones' }
      ];

      const header = `
        <div class="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white rounded-2xl p-6 shadow-md">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-2">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">WITS PAEDIATRICS CLINICAL SKILLS</span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/10 text-slate-200">Z. Dangor • D. Shaw • S.G. Lala (Full 46-Page Book)</span>
              </div>
              <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Paediatric Clinical Examination &amp; Assessment Mastery</h2>
              <p class="text-xs sm:text-sm text-slate-200 mt-1 max-w-3xl leading-relaxed">Complete bedside examination handbook: IMCI danger signs, 5 A's, Vitals [007], Arm-to-Arm peripheral sweep, Central I-PPA across all 6 systems, Part B vital cutoffs &amp; signs glossary, and the Wits Assessment formula.</p>
            </div>
            <div class="flex flex-wrap gap-2 shrink-0">
              <button type="button" onclick="HUB.openDangorFlashcards()" class="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-extrabold transition">Dangor Flashcards</button>
              <button type="button" onclick="HUB.openDangorMcqs()" class="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition">Clinical Skills MCQs</button>
            </div>
          </div>
          <div class="flex flex-wrap gap-2 mt-4">
            ${subtabs.map(t => `
              <button type="button" onclick="HUB.setSkillsSubtab('${t.id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${activeSkillsSubtab === t.id ? 'bg-white text-slate-900 shadow' : 'bg-white/10 text-slate-200 hover:bg-white/20'}">${t.label}</button>
            `).join('')}
          </div>
        </div>
      `;

      let content = '';
      if (activeSkillsSubtab === 'history') {
        const h = w.history_taking || {};
        content = `
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="text-sm font-extrabold text-slate-900">Bedside Philosophy &amp; Dos / Don'ts (pp. 4–6)</h3>
              <ul class="space-y-2 text-xs text-slate-700 leading-relaxed list-disc pl-5">
                ${(w.philosophy_dos_donts || []).map(x => `<li>${x}</li>`).join('')}
              </ul>
              <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200">
                <div class="text-xs font-extrabold text-rose-800 mb-1.5">4 IMCI Danger Signs — Screen FIRST in Every History (p. 8)</div>
                <ul class="list-disc pl-5 text-xs text-rose-950 space-y-1">
                  ${(h.imci_danger_signs || []).map(x => `<li>${esc(x)}</li>`).join('')}
                </ul>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="text-sm font-extrabold text-slate-900">The Wits 5-Step Examination Framework (pp. 10–11)</h3>
              <div class="space-y-2 text-xs text-slate-700">
                <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div class="font-extrabold text-emerald-900 mb-1">Step 1: The 5 A's (Before Undressing the Child)</div>
                  <ul class="list-disc pl-5 space-y-1">${(w.five_as || []).map(x => `<li>${x}</li>`).join('')}</ul>
                </div>
                <div class="p-3 rounded-xl bg-cyan-50 border border-cyan-200">
                  <div class="font-extrabold text-cyan-900 mb-1">Step 2: Vitals [007]</div>
                  <div class="flex flex-wrap gap-1.5 mt-1">${(w.vitals_007 || []).map(v => `<span class="px-2 py-0.5 rounded bg-white border border-cyan-200 text-cyan-900 font-semibold">${esc(v)}</span>`).join('')}</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <strong>Step 3:</strong> Peripheral [Arm-to-Arm Sweep] &rarr; <strong>Step 4:</strong> Central [I-PPA: Inspection, Palpation, Percussion, Auscultation] &rarr; <strong>Step 5:</strong> Expected Complications &amp; Associated Systems.
                </div>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="text-sm font-extrabold text-slate-900">12-Part Paediatric History &amp; Road to Health Booklet (pp. 8–9)</h3>
              <ul class="space-y-1 text-xs text-slate-700 list-none">
                ${(h.twelve_sections || []).map(x => `<li class="py-1 border-b border-slate-100 last:border-0">${esc(x)}</li>`).join('')}
              </ul>
              <div class="p-3 rounded-xl bg-amber-50 border border-amber-200">
                <div class="text-xs font-extrabold text-amber-900 mb-1">Road to Health Booklet (RTHB) 7-Point Check</div>
                <div class="flex flex-wrap gap-1.5">${(h.rthb_checklist || []).map(x => `<span class="px-2 py-0.5 rounded bg-white border border-amber-200 text-amber-950 text-[11px] font-medium">${esc(x)}</span>`).join('')}</div>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="text-sm font-extrabold text-slate-900">Age-Specific Feeding History (p. 9)</h3>
              <div class="space-y-2.5">
                ${(h.feeding_by_age || []).map(f => `
                  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div class="text-xs font-extrabold text-emerald-800">${esc(f.age)}</div>
                    <p class="text-xs text-slate-700 mt-0.5 leading-relaxed">${esc(f.detail)}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      } else if (activeSkillsSubtab === 'systems') {
        const systems = w.systems || [];
        const cur = systems.find(s => s.id === activeSkillsSys) || systems[0];
        const allItems = [...(cur.arm_to_arm || []), ...(cur.central_steps || []), ...(cur.putting_it_together || [])];
        const doneN = allItems.filter((_, i) => skillsChecked[cur.id + '-' + i]).length;
        const pct = allItems.length ? Math.round((doneN / allItems.length) * 100) : 0;

        content = `
          <div class="space-y-4">
            <div class="flex flex-wrap gap-2">
              ${systems.map(s => `
                <button type="button" onclick="HUB.setSkillsSys('${s.id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold border transition ${cur.id === s.id ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">${esc(s.title)}</button>
              `).join('')}
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <h3 class="text-lg font-extrabold text-slate-900">${esc(cur.title)}</h3>
                  <p class="text-xs text-slate-500">Tick each step as you practise on the ward or rehearse for OSCEs.</p>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <div class="text-xs font-bold text-emerald-700">${doneN}/${allItems.length} practised (${pct}%)</div>
                </div>
              </div>

              ${cur.key_clues && (Array.isArray(cur.key_clues) ? cur.key_clues.length : String(cur.key_clues).trim()) ? `
                <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
                  <div class="text-xs font-extrabold text-amber-900 mb-1.5">High-Yield Peripheral Syndromes &amp; Key Clues</div>
                  ${Array.isArray(cur.key_clues)
                    ? `<ul class="list-disc pl-5 text-xs text-amber-950 space-y-1">${cur.key_clues.map(c => `<li>${esc(c)}</li>`).join('')}</ul>`
                    : `<p class="text-xs text-amber-950 leading-relaxed">${esc(cur.key_clues)}</p>`}
                </div>
              ` : ''}

              <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-800">Arm-to-Arm Peripheral Sweep &amp; Special Tests</div>
                  ${(cur.arm_to_arm || []).map((item, idx) => {
                    const ck = cur.id + '-' + idx;
                    const on = !!skillsChecked[ck];
                    return `<label class="flex items-start gap-2.5 text-xs text-slate-800 cursor-pointer py-1"><input type="checkbox" ${on ? 'checked' : ''} onchange="HUB.toggleSkillCheck('${ck}')" class="mt-0.5 rounded text-emerald-600"><span class="leading-relaxed ${on ? 'line-through text-slate-400' : ''}">${item}</span></label>`;
                  }).join('')}
                </div>

                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div class="text-xs font-extrabold uppercase tracking-wider text-teal-800">Central Examination (I-PPA)</div>
                  ${(cur.central_steps || []).map((item, idx) => {
                    const realIdx = (cur.arm_to_arm || []).length + idx;
                    const ck = cur.id + '-' + realIdx;
                    const on = !!skillsChecked[ck];
                    return `<label class="flex items-start gap-2.5 text-xs text-slate-800 cursor-pointer py-1"><input type="checkbox" ${on ? 'checked' : ''} onchange="HUB.toggleSkillCheck('${ck}')" class="mt-0.5 rounded text-teal-600"><span class="leading-relaxed ${on ? 'line-through text-slate-400' : ''}">${esc(item)}</span></label>`;
                  }).join('')}
                </div>
              </div>

              <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-900">Putting It All Together &amp; Associated Systems</div>
                ${(cur.putting_it_together || []).map((item, idx) => {
                  const realIdx = (cur.arm_to_arm || []).length + (cur.central_steps || []).length + idx;
                  const ck = cur.id + '-' + realIdx;
                  const on = !!skillsChecked[ck];
                  return `<label class="flex items-start gap-2.5 text-xs text-emerald-950 cursor-pointer py-1"><input type="checkbox" ${on ? 'checked' : ''} onchange="HUB.toggleSkillCheck('${ck}')" class="mt-0.5 rounded text-emerald-700"><span class="leading-relaxed ${on ? 'line-through text-emerald-700/50' : ''}">${item}</span></label>`;
                }).join('')}
              </div>
            </div>
          </div>
        `;
      } else if (activeSkillsSubtab === 'partb') {
        const pb = w.part_b || {};
        const vc = pb.vital_cutoffs || { headers: [], rows: [] };
        content = `
          <div class="space-y-5">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h3 class="text-sm font-extrabold text-slate-900 mb-3">Dangor Vital Sign Upper Limits by Age (pp. 38–39)</h3>
                <table class="w-full text-xs text-left border-collapse">
                  <thead><tr class="bg-slate-100">${vc.headers.map(h => `<th class="px-3 py-2 font-bold border-b border-slate-200">${esc(h)}</th>`).join('')}</tr></thead>
                  <tbody class="divide-y divide-slate-100">${vc.rows.map(r => `<tr>${r.map((c, i) => `<td class="px-3 py-2 ${i === 0 ? 'font-bold text-slate-900' : 'font-semibold text-emerald-800'}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
                </table>
                <div class="mt-3 space-y-1.5 text-xs text-slate-700">
                  ${(pb.measurement_rules || []).map(r => `<div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">${r}</div>`).join('')}
                </div>
              </div>

              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h3 class="text-sm font-extrabold text-slate-900 mb-3">Paediatric Age Classifications (p. 38)</h3>
                <div class="grid grid-cols-2 gap-2">
                  ${(pb.age_classifications || []).map(([k, v]) => `
                    <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                      <div class="text-xs font-extrabold text-slate-900">${esc(k)}</div>
                      <div class="text-xs text-slate-600">${esc(v)}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-sm font-extrabold text-slate-900 mb-3">Complete Peripheral Physical Signs Glossary (pp. 40–41)</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${(pb.signs_glossary || []).map(g => `
                  <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div class="text-xs font-extrabold text-emerald-800 mb-1">${esc(g.group)}</div>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(g.items)}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      } else {
        const pb = w.part_b || {};
        const ma = pb.making_assessment || {};
        content = `
          <div class="space-y-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="text-sm font-extrabold text-slate-900">Making a Wits Paediatric Assessment (p. 42)</h3>
              <ul class="space-y-2 text-xs text-slate-700 leading-relaxed">
                ${(ma.steps || []).map(s => `<li class="p-3 rounded-xl bg-slate-50 border border-slate-200">${s}</li>`).join('')}
              </ul>
              <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
                <div class="font-extrabold text-emerald-800 mb-1">Worked Wits Bedside Assessment Example</div>
                <p class="italic leading-relaxed">"${esc(ma.worked_example || '')}"</p>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-sm font-extrabold text-slate-900 mb-3">Appendix 1: Normal Developmental Milestones &amp; Warning Signs (p. 44)</h3>
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-100 text-slate-700">
                      <th class="px-2.5 py-2 font-bold border-b border-slate-200">Age</th>
                      <th class="px-2.5 py-2 font-bold border-b border-slate-200">Gross Motor</th>
                      <th class="px-2.5 py-2 font-bold border-b border-slate-200">Fine Motor / Vision</th>
                      <th class="px-2.5 py-2 font-bold border-b border-slate-200">Hearing &amp; Speech</th>
                      <th class="px-2.5 py-2 font-bold border-b border-slate-200">Social</th>
                      <th class="px-2.5 py-2 font-bold border-b border-slate-200 text-rose-700">Warning Signs</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${(pb.appendix_milestones || []).map(row => `
                      <tr class="hover:bg-slate-50">
                        ${row.map((cell, i) => `<td class="px-2.5 py-2 align-top ${i === 0 ? 'font-bold text-slate-900 whitespace-nowrap' : i === 5 ? 'text-rose-700 font-medium' : 'text-slate-700'}">${esc(cell)}</td>`).join('')}
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `;
      }

      return `<div class="space-y-5 fade-in">${header}${content}</div>`;
    }

    // ================= NEONATAL TEACHING (CHBAH GUIDED CURRICULUM) =================
    let activeNeoModule = 'neo-m1';
    let neoQuizAnswers = {};
    let neoDoneModules = (() => {
      try { return JSON.parse(localStorage.getItem('mayat_neo_done_v1') || '[]'); } catch { return []; }
    })();
    let neoResusWeight = 3.0;
    let neoThompson = { tone: 0, loc: 0, fits: 0, posture: 0, moro: 0, grasp: 0, suck: 0, resp: 0, font: 0 };

    function saveNeoDone() {
      try { localStorage.setItem('mayat_neo_done_v1', JSON.stringify(neoDoneModules)); } catch {}
    }

    function renderNeonatalTeaching() {
      const data = CURATED.neonatal_teaching;
      if (!data || !data.modules) return '<div class="p-6 text-sm text-slate-600">Neonatal Teaching module not found.</div>';
      const mods = data.modules;
      const cur = mods.find(m => m.id === activeNeoModule) || mods[0];
      const curIdx = mods.findIndex(m => m.id === cur.id);
      const nextMod = curIdx < mods.length - 1 ? mods[curIdx + 1] : null;
      const doneCount = neoDoneModules.length;
      const pct = Math.round((doneCount / mods.length) * 100);
      const isDone = neoDoneModules.includes(cur.id);

      const headerHtml = `
        <div class="bg-gradient-to-r from-slate-900 via-cyan-950 to-teal-950 rounded-2xl p-5 sm:p-6 text-white shadow-lg">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div class="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-200 text-[11px] font-bold mb-2">
                <span>CHBAH 4th Ed Guided Track</span><span>•</span><span>${doneCount}/${mods.length} Modules Done (${pct}%)</span>
              </div>
              <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">${esc(data.title)}</h2>
              <p class="text-xs sm:text-sm text-cyan-100/90 mt-1 max-w-2xl">${esc(data.subtitle)}</p>
            </div>
            <div class="flex flex-wrap gap-2 shrink-0">
              <button type="button" onclick="HUB.openChbahNotes()" class="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition flex items-center gap-1.5">
                <i data-lucide="book-open" class="w-3.5 h-3.5"></i><span>CHBAH Study Notes</span>
              </button>
              <button type="button" onclick="HUB.openNeonatalFlashcards()" class="px-3.5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-bold transition flex items-center gap-1.5">
                <i data-lucide="layers" class="w-3.5 h-3.5"></i><span>45 CHBAH Flashcards</span>
              </button>
            </div>
          </div>
          <div class="mt-4 w-full h-2 rounded-full bg-white/15 overflow-hidden">
            <div class="h-full bg-cyan-400 transition-all duration-300" style="width:${pct}%"></div>
          </div>
          <div class="mt-4 flex flex-wrap gap-1.5">
            ${mods.map(m => {
              const active = m.id === cur.id;
              const mDone = neoDoneModules.includes(m.id);
              return `<button type="button" onclick="HUB.setNeoModule('${m.id}')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${active ? 'bg-white text-cyan-950 shadow' : 'bg-white/10 text-cyan-100 hover:bg-white/20'} min-h-[44px]">
                ${mDone ? '<span class="text-emerald-500 font-bold">✓</span>' : ''}<span>${esc(m.short_title)}</span>
              </button>`;
            }).join('')}
          </div>
        </div>
      `;

      // Optional interactive calculator
      let calcHtml = '';
      if (cur.calculator === 'resus') {
        const w = Math.max(0.4, Math.min(6.0, Number(neoResusWeight) || 3.0));
        const adrLo = (w * 0.1).toFixed(2), adrHi = (w * 0.3).toFixed(2);
        const nsVol = (w * 10).toFixed(1);
        const d10Vol = (w * 2).toFixed(1);
        const nalVol = (w * 0.25).toFixed(2);
        calcHtml = `
          <div class="bg-cyan-50/80 border border-cyan-200 rounded-2xl p-4 sm:p-5 space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h4 class="font-bold text-sm text-cyan-950">Interactive Bedside Resuscitation Drug &amp; Fluid Calculator</h4>
                <p class="text-xs text-cyan-800">Enter birthweight (kg) for instant CHBAH resuscitation doses:</p>
              </div>
              <div class="flex items-center gap-2">
                <label class="text-xs font-bold text-cyan-950" for="neoWeightInput">Weight (kg):</label>
                <input id="neoWeightInput" type="text" inputmode="decimal" step="0.1" min="0.4" max="6.0" value="${w.toFixed(1)}" onchange="HUB.setNeoWeight(this.value)" class="w-24 px-2.5 py-1.5 rounded-lg border border-cyan-300 bg-white text-sm font-bold text-slate-900" />
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
              <div class="bg-white rounded-xl p-3 border border-cyan-200">
                <div class="text-[10px] font-bold uppercase text-rose-700">IV Adrenaline (1:10,000)</div>
                <div class="text-base font-extrabold text-slate-900 mt-0.5">${adrLo}–${adrHi} mL</div>
                <div class="text-[11px] text-slate-500">0.1–0.3 mL/kg + 0.5–1 mL NS flush</div>
              </div>
              <div class="bg-white rounded-xl p-3 border border-cyan-200">
                <div class="text-[10px] font-bold uppercase text-amber-700">ETT Adrenaline (1:1000)</div>
                <div class="text-base font-extrabold text-slate-900 mt-0.5">${adrLo}–${adrHi} mL</div>
                <div class="text-[11px] text-slate-500">Neat 1:1000 + 0.5 mL flush</div>
              </div>
              <div class="bg-white rounded-xl p-3 border border-cyan-200">
                <div class="text-[10px] font-bold uppercase text-sky-700">Normal Saline Bolus</div>
                <div class="text-base font-extrabold text-slate-900 mt-0.5">${nsVol} mL</div>
                <div class="text-[11px] text-slate-500">10 mL/kg over 5–10 min</div>
              </div>
              <div class="bg-white rounded-xl p-3 border border-cyan-200">
                <div class="text-[10px] font-bold uppercase text-emerald-700">10% Dextrose Bolus</div>
                <div class="text-base font-extrabold text-slate-900 mt-0.5">${d10Vol} mL</div>
                <div class="text-[11px] text-slate-500">2 mL/kg if glucose &lt;2.8</div>
              </div>
              <div class="bg-white rounded-xl p-3 border border-cyan-200">
                <div class="text-[10px] font-bold uppercase text-indigo-700">Naloxone (0.4 mg/mL)</div>
                <div class="text-base font-extrabold text-slate-900 mt-0.5">${nalVol} mL</div>
                <div class="text-[11px] text-slate-500">0.1 mg/kg if narcotics &lt;4h</div>
              </div>
            </div>
          </div>
        `;
      } else if (cur.calculator === 'thompson') {
        const thFields = [
          { k: 'tone', label: 'Tone', opts: ['0: Normal', '1: Hyper', '2: Hypo', '3: Flaccid'] },
          { k: 'loc', label: 'LOC', opts: ['0: Normal', '1: Hyperalert/stare', '2: Lethargic', '3: Comatose'] },
          { k: 'fits', label: 'Fits', opts: ['0: None', '1: <3/day', '2: >2/day'] },
          { k: 'posture', label: 'Posture', opts: ['0: Normal', '1: Fisting/cycling', '2: Strong distal flex', '3: Decerebrate'] },
          { k: 'moro', label: 'Moro', opts: ['0: Normal', '1: Partial', '2: Absent'] },
          { k: 'grasp', label: 'Grasp', opts: ['0: Normal', '1: Poor', '2: Absent'] },
          { k: 'suck', label: 'Suck', opts: ['0: Normal', '1: Poor', '2: Absent/bites'] },
          { k: 'resp', label: 'Respiration', opts: ['0: Normal', '1: Hyperventilation', '2: Brief apnoea', '3: IPPV/apnoea'] },
          { k: 'font', label: 'Fontanelle', opts: ['0: Normal', '1: Full, not tense', '2: Tense'] }
        ];
        const total = Object.values(neoThompson).reduce((a, b) => a + Number(b || 0), 0);
        let band = 'Normal (<7)', bandCls = 'bg-emerald-100 text-emerald-900 border-emerald-300', thNote = 'Observe & routine care.';
        if (total >= 15) { band = 'Severe HIE (≥15)'; bandCls = 'bg-rose-100 text-rose-900 border-rose-300'; thNote = 'Meets clinical criterion (Thompson >10) for Therapeutic Hypothermia if ≤6h, ≥36w, ≥2000g & abnormal aEEG!'; }
        else if (total >= 11) { band = 'Moderate HIE (11–14)'; bandCls = 'bg-amber-100 text-amber-900 border-amber-300'; thNote = 'Meets clinical criterion (Thompson >10) for Therapeutic Hypothermia — check aEEG & gas!'; }
        else if (total >= 7) { band = 'Mild HIE (7–10)'; bandCls = 'bg-sky-100 text-sky-900 border-sky-300'; thNote = 'Monitor closely & repeat Thompson serially within 6h window.'; }
        calcHtml = `
          <div class="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-4 sm:p-5 space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h4 class="font-bold text-sm text-indigo-950">Interactive Bedside Thompson HIE Score Calculator (Max 22)</h4>
                <p class="text-xs text-indigo-800">Select each clinical domain to compute HIE severity &amp; cooling eligibility:</p>
              </div>
              <div class="px-3.5 py-2 rounded-xl border font-extrabold text-sm ${bandCls}">
                Score: ${total} / 22 — ${band}
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              ${thFields.map(f => `
                <label class="bg-white rounded-xl p-2.5 border border-indigo-200 flex flex-col gap-1">
                  <span class="font-bold text-slate-700">${f.label}</span>
                  <select onchange="HUB.setThompson('${f.k}', this.value)" class="rounded-lg border border-slate-300 px-2 py-1 text-xs bg-slate-50 font-medium">
                    ${f.opts.map((o, idx) => `<option value="${idx}" ${Number(neoThompson[f.k]) === idx ? 'selected' : ''}>${o}</option>`).join('')}
                  </select>
                </label>
              `).join('')}
            </div>
            <div class="text-xs font-semibold text-indigo-950 bg-white/90 rounded-xl px-3.5 py-2.5 border border-indigo-200">
              Bedside Action: ${thNote}
            </div>
          </div>
        `;
      }

      // Figures (click-to-zoom)
      const figs = [cur.figure, cur.figure2].filter(Boolean);
      const figHtml = figs.length ? `
        <div class="grid grid-cols-1 ${figs.length > 1 ? 'md:grid-cols-2' : ''} gap-4">
          ${figs.map(fg => {
            const src = (typeof IMAGES !== 'undefined' && IMAGES[fg.file]) ? IMAGES[fg.file] : '';
            if (!src) return '';
            return `
              <div class="bg-white rounded-2xl border border-slate-200 p-3 shadow-sm">
                <img loading="lazy" src="${src}" data-zoom-img="${src}" alt="${esc(fg.caption)}" class="w-full max-h-[420px] object-contain rounded-xl cursor-zoom-in bg-slate-50 border border-slate-100" />
                <p class="text-[11px] text-slate-600 mt-2 font-medium text-center">${esc(fg.caption)}</p>
              </div>
            `;
          }).join('')}
        </div>
      ` : '';

      // Teaching steps
      const stepsHtml = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          ${cur.steps.map((st, idx) => `
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-cyan-300 transition">
              <div class="flex items-center gap-2.5 mb-3">
                <span class="w-6 h-6 rounded-full bg-cyan-100 text-cyan-800 text-xs font-extrabold flex items-center justify-center shrink-0">${idx + 1}</span>
                <h4 class="font-bold text-sm text-slate-900">${esc(st.title)}</h4>
              </div>
              <ul class="space-y-2 text-[13.5px] leading-relaxed text-slate-700 list-disc pl-5">
                ${st.bullets.map(b => `<li>${b}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      `;

      // Mini Check Yourself
      const qcHtml = (cur.quick_check && cur.quick_check.length) ? `
        <div class="bg-slate-900 rounded-2xl p-5 text-white space-y-4">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-sm text-cyan-300 uppercase tracking-wide">Quick Bedside Check Yourself</h4>
            <span class="text-[11px] text-slate-400">Instant CHBAH feedback</span>
          </div>
          <div class="space-y-4">
            ${cur.quick_check.map((qc, qi) => {
              const qKey = cur.id + '-' + qi;
              const picked = neoQuizAnswers[qKey];
              const answered = picked !== undefined;
              return `
                <div class="bg-slate-800/80 rounded-xl p-4 border border-slate-700 space-y-3">
                  <p class="text-sm font-semibold text-white leading-relaxed">${qi + 1}. ${esc(qc.q)}</p>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${qc.options.map((opt, oi) => {
                      let cls = 'bg-slate-900/70 border-slate-700 text-slate-200 hover:border-cyan-400';
                      if (answered) {
                        if (oi === qc.ans) cls = 'bg-emerald-900/60 border-emerald-400 text-emerald-100 font-semibold';
                        else if (oi === picked) cls = 'bg-rose-900/60 border-rose-400 text-rose-100';
                        else cls = 'bg-slate-900/40 border-slate-800 text-slate-500';
                      }
                      return `<button type="button" onclick="HUB.answerNeoCheck('${qKey}', ${oi})" class="text-left px-3 py-2.5 rounded-xl border text-xs transition">${String.fromCharCode(65 + oi)}. ${esc(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${answered ? `<div class="p-3 rounded-xl bg-cyan-950/80 border border-cyan-700 text-xs text-cyan-100 leading-relaxed"><strong class="text-cyan-300">CHBAH Bedside Pearl:</strong> ${esc(qc.exp)}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : '';

      // Footer navigation
      const footerHtml = `
        <div class="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div class="text-xs text-slate-500">Source: ${esc(data.source)}</div>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="HUB.toggleNeoDone('${cur.id}', false)" class="px-4 py-2 rounded-xl text-xs font-bold border transition ${isDone ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'}">
              ${isDone ? '✓ Completed' : 'Mark Complete'}
            </button>
            ${nextMod ? `<button type="button" onclick="HUB.toggleNeoDone('${cur.id}', true, '${nextMod.id}')" class="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-700 hover:bg-cyan-800 text-white shadow transition">
              Complete &amp; Next: ${esc(nextMod.short_title)} →
            </button>` : `<button type="button" onclick="HUB.openNeonatalFlashcards()" class="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow transition">
              Finished Track! Drill 45 CHBAH Flashcards →
            </button>`}
          </div>
        </div>
      `;

      return `
        <div class="space-y-5 fade-in">
          ${headerHtml}
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div class="flex flex-wrap items-center gap-2 mb-1.5">
              <span class="px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-900 text-[10px] font-extrabold uppercase tracking-wider">${esc(cur.badge)}</span>
              <span class="text-xs text-slate-500">Est. ${esc(cur.time_est)}</span>
            </div>
            <h3 class="text-lg sm:text-xl font-extrabold text-slate-900">${esc(cur.title)}</h3>
            <p class="text-sm text-slate-600 mt-1 leading-relaxed">${esc(cur.hook)}</p>
          </div>
          ${calcHtml}
          ${figHtml}
          ${stepsHtml}
          ${qcHtml}
          ${footerHtml}
        </div>
      `;
    }

    function renderEcgMastery() {
      const mod = (CURATED.procedures_imaging.modules || []).find(m => m.id === 'paediatric-ecg');
      if (!mod) return '<div class="p-6 text-sm text-slate-600">ECG Mastery module not found.</div>';
      const zp = mod.zero_to_pro_basics || {};
      const stages = [
        { id: 'stage1', label: '1. Start Here (Basics & Calc)', icon: 'zap' },
        { id: 'stage2', label: '2. 7-Step Method', icon: 'list-checks' },
        { id: 'stage3', label: '3. Normal ECGs by Age', icon: 'calendar' },
        { id: 'stage4', label: '4. VH, SVT/VT & Pacers', icon: 'heart-pulse' },
        { id: 'stage5', label: '5. Worked Cases (3)', icon: 'file-text' },
        { id: 'stage6', label: `6. ECG Quiz (${(mod.quiz || []).length})`, icon: 'check-circle-2' },
        { id: 'stage7', label: "7. Park's 7th Ed. Deep-Dive", icon: 'award' }
      ];

      const headerHtml = `
        <div class="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white rounded-2xl p-6 shadow-md">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/20 text-rose-200 border border-rose-400/30">ZERO → PAEDIATRIC CARDIOLOGIST</span>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/10 text-slate-200">Mikrou 2021 • Deal Atlas • UTSW Bootcamp</span>
            </div>
            <button type="button" onclick="HUB.openEcgScanner()" class="px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-extrabold shadow-sm transition min-h-[44px]">
              Photo &amp; Analyse ECG (9-Step Book Review) →
            </button>
          </div>
          <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Paediatric 12-Lead ECG Mastery</h2>
          <p class="text-xs sm:text-sm text-slate-200 mt-1.5 max-w-3xl leading-relaxed">Built so you can start knowing nothing about ECGs and walk out reading paediatric tracings like a cardiology registrar—from grid math and live QTc calculation through normal age evolution (1 day → 5 years), chamber hypertrophy, SVT/VT, pacemakers, worked patient tracings, and 12 diagnostic quiz cases.</p>
        </div>
        <div class="flex flex-wrap gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
          ${stages.map(s => `
            <button type="button" onclick="HUB.setEcgStage('${s.id}')" class="flex-1 min-w-[140px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${activeEcgStage === s.id ? 'bg-rose-700 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-100'}">
              <i data-lucide="${s.icon}" class="w-3.5 h-3.5 shrink-0"></i><span>${s.label}</span>
            </button>
          `).join('')}
        </div>
      `;

      let body = '';
      if (activeEcgStage === 'stage1') {
        const rr = Number(ecgCalc.rrMm) || 15;
        const qt = Number(ecgCalc.qtMm) || 9;
        const hr = Math.round(1500 / rr);
        const rrSec = rr * 0.04;
        const qtMs = qt * 40;
        const qtc = Math.round(qtMs / Math.sqrt(rrSec));
        let qtcBadge = '<span class="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">Normal (≤440 ms)</span>';
        if (qtc > 460) qtcBadge = '<span class="px-2 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800">PROLONGED (>460 ms — Exclude LQTS!)</span>';
        else if (qtc > 440) qtcBadge = '<span class="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">Borderline (441–460 ms — Repeat / Follow-up)</span>';
        else if (qtc < 370) qtcBadge = '<span class="px-2 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800">SHORT (<370 ms — Consider SQTS!)</span>';

        body = `
          <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 class="text-base font-bold text-slate-900 mb-3">Stage 1: Absolute Basics (Assume Zero Prior ECG Knowledge)</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${(zp.core_physics || []).map(p => `
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="font-bold text-sm text-rose-900 mb-1">${esc(p.title)}</div>
                  <p class="text-xs text-slate-700 leading-relaxed">${esc(p.body)}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bg-white rounded-xl border border-rose-200 p-5 shadow-sm">
            <h3 class="text-base font-bold text-slate-900 mb-1">Interactive Bedside Heart Rate &amp; Bazett QTc Calculator</h3>
            <p class="text-xs text-slate-500 mb-3">Count small squares (1 mm = 40 ms at 25 mm/s) directly off the ECG strip — HR = 1500 / RR(mm) • QTc = QT / √RR(sec)</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">R–R Interval (small squares / mm)</label>
                <input type="text" inputmode="decimal" min="4" max="50" step="0.1" value="${rr}" onkeydown="if(event.key==='Enter')this.blur()" onchange="HUB.updateEcgCalc('rrMm', this.value)" class="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">QT Interval in Lead II (small squares / mm)</label>
                <input type="text" inputmode="decimal" min="4" max="25" step="0.1" value="${qt}" onkeydown="if(event.key==='Enter')this.blur()" onchange="HUB.updateEcgCalc('qtMm', this.value)" class="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold" />
              </div>
              <div class="p-3.5 rounded-xl bg-slate-900 text-white space-y-1">
                <div class="flex justify-between text-xs"><span class="text-slate-300">Heart Rate:</span><span class="font-extrabold text-teal-300">${hr} bpm</span></div>
                <div class="flex justify-between text-xs"><span class="text-slate-300">Raw QT / RR:</span><span>${qtMs} ms / ${rrSec.toFixed(2)} s</span></div>
                <div class="flex justify-between text-sm pt-1 border-t border-slate-700"><span class="font-bold">Bazett QTc:</span><span class="font-extrabold text-rose-300">${qtc} ms</span></div>
              </div>
            </div>
            <div class="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span class="font-semibold text-slate-600">Interpretation:</span> ${qtcBadge}
              <span class="text-slate-500">(Normal ≤440 ms; up to 450 ms adolescent girls, ≤460 ms neonates)</span>
            </div>
          </div>

          <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 class="text-base font-bold text-slate-900 mb-3">Paediatric 12-Lead (+ V3R/V4R) Lead Placement &amp; Axis Quadrant</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${mod.how_to_obtain?.leads_fig && IMAGES[mod.how_to_obtain.leads_fig] ? `<figure class="bg-slate-50 rounded-xl border border-slate-200 p-3"><img loading="lazy" src="${IMAGES[mod.how_to_obtain.leads_fig]}" data-zoom-img="${esc(mod.how_to_obtain.leads_fig)}" data-zoom-cap="Paediatric 12-Lead (+V3R/V4R) Lead Placement" class="w-full max-h-60 object-contain rounded cursor-zoom-in" /><figcaption class="text-xs text-slate-600 mt-2">Paediatric chest lead placement (always add right-sided V4R/V3R in infants &amp; CHD!).</figcaption></figure>` : ''}
              ${mod.how_to_obtain?.axis_fig && IMAGES[mod.how_to_obtain.axis_fig] ? `<figure class="bg-slate-50 rounded-xl border border-slate-200 p-3"><img loading="lazy" src="${IMAGES[mod.how_to_obtain.axis_fig]}" data-zoom-img="${esc(mod.how_to_obtain.axis_fig)}" data-zoom-cap="Frontal Plane QRS Axis Quadrant" class="w-full max-h-60 object-contain rounded cursor-zoom-in" /><figcaption class="text-xs text-slate-600 mt-2">QRS Axis using Leads I &amp; aVF: Both (+) = Normal (0° to +90°); I (−), aVF (+) = RAD (normal in neonates!); I (+), aVF (−) = LAD / Superior axis (think AVSD, tricuspid atresia!).</figcaption></figure>` : ''}
            </div>
          </div>
        `;
      } else if (activeEcgStage === 'stage2') {
        body = `
          <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 class="text-base font-bold text-slate-900 mb-1">Stage 2: The 7-Step Paediatric Cardiologist's Reading Sequence</h3>
            <p class="text-xs text-slate-500 mb-4">Never skip a step—follow this exact order on every OSCE viva and ward ECG (Mikrou 2021 + Deal 2004).</p>
            <div class="space-y-3">
              ${(mod.systematic_steps || []).map((st, idx) => `
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex gap-3.5 items-start">
                  <span class="w-7 h-7 rounded-full bg-rose-700 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
                  <div>
                    <div class="font-bold text-sm text-slate-900">${esc(st.title || st.step || '')}</div>
                    <p class="text-xs text-slate-700 leading-relaxed mt-1">${esc(st.detail || '')}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      
        if (mod.lgi_flowchart) {
          const lf = mod.lgi_flowchart;
          const lfSrc = (typeof IMAGES !== 'undefined' && IMAGES[lf.img]) ? IMAGES[lf.img] : '';
          body += `
            <div class="mt-5 bg-white rounded-2xl border border-rose-200 p-5 shadow-sm space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="font-extrabold text-base text-slate-900">${esc(lf.title)}</h3>
                <span class="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-bold">LGI + BJA 2020</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
                ${lfSrc ? `<div class="bg-slate-50 rounded-xl p-2 border border-slate-200"><img loading="lazy" src="${lfSrc}" data-zoom-img="${lfSrc}" alt="LGI Paediatric ECG Flowchart" class="w-full max-h-[380px] object-contain rounded-lg cursor-zoom-in" /><p class="text-[11px] text-slate-500 text-center mt-1.5">Click to zoom LGI 1-Page Paediatric ECG Quick Flowchart</p></div>` : ''}
                <div class="space-y-2.5 text-xs leading-relaxed">
                  <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-950"><strong>Evans' Rule — RVH:</strong> ${esc(lf.evans_rvh)}</div>
                  <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-950"><strong>Evans' Rule — LVH:</strong> ${esc(lf.evans_lvh)}</div>
                  <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950"><strong>Neonate QTc (Fridericia):</strong> ${esc(lf.fridericia)}</div>
                  <div class="p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-950"><strong>DMD ECG Hallmarks:</strong> ${esc(lf.dmd_ecg)}</div>
                </div>
              </div>
            </div>
          `;
        }
      } else if (activeEcgStage === 'stage3') {
        const norms = mod.age_norms || [];
        const selNorm = norms.find(n => n.id === ecgCalc.ageId) || norms[0];
        const atlas = zp.normal_evolution_atlas || [];
        const selAtlas = atlas[activeEcgAtlasIdx] || atlas[0];
        body = `
          <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 class="text-base font-bold text-slate-900 mb-1">Interactive Age-Adjusted Paediatric ECG Normal Values (Rijnbeek / Mikrou Tables 1–7)</h3>
            <p class="text-xs text-slate-500 mb-3">Select the patient's age band to see exact 2nd–98th centile limits:</p>
            <div class="flex flex-wrap gap-1.5 mb-4">
              ${norms.map(n => `<button type="button" onclick="HUB.updateEcgCalc('ageId', '${n.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${selNorm && selNorm.id === n.id ? 'bg-rose-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'} min-h-[44px]">${esc(n.label)}</button>`).join('')}
            </div>
            ${selNorm ? `
              <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
                <div class="p-3 rounded-xl bg-teal-50 border border-teal-100"><div class="text-slate-500 font-semibold">Heart Rate</div><div class="font-extrabold text-sm text-teal-900 mt-0.5">${esc(selNorm.hr)}</div></div>
                <div class="p-3 rounded-xl bg-teal-50 border border-teal-100"><div class="text-slate-500 font-semibold">QRS Axis</div><div class="font-extrabold text-sm text-teal-900 mt-0.5">${esc(selNorm.axis)}</div></div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500 font-semibold">PR Interval (ms)</div><div class="font-bold text-slate-900 mt-0.5">♂ ${esc(selNorm.pr_m)}<br>♀ ${esc(selNorm.pr_f)}</div></div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500 font-semibold">QRS Duration (ms)</div><div class="font-bold text-slate-900 mt-0.5">♂ ${esc(selNorm.qrs_m)}<br>♀ ${esc(selNorm.qrs_f)}</div></div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500 font-semibold">RV1 98th (mm)</div><div class="font-bold text-slate-900 mt-0.5">♂ ${esc(selNorm.rv1_m)} | ♀ ${esc(selNorm.rv1_f)}</div></div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500 font-semibold">SV6 98th (mm)</div><div class="font-bold text-slate-900 mt-0.5">♂ ${esc(selNorm.sv6_m)} | ♀ ${esc(selNorm.sv6_f)}</div></div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500 font-semibold">RV6 98th (mm)</div><div class="font-bold text-slate-900 mt-0.5">♂ ${esc(selNorm.rv6_m)} | ♀ ${esc(selNorm.rv6_f)}</div></div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500 font-semibold">R/S Ratio V1</div><div class="font-bold text-slate-900 mt-0.5">♂ ${esc(selNorm.rsv1_m)}<br>♀ ${esc(selNorm.rsv1_f)}</div></div>
              </div>
            ` : ''}
          </div>

          <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 class="text-base font-bold text-slate-900 mb-1">Real Normal 12-Lead ECG Evolution Atlas (Deal, Johnsrude &amp; Buck)</h3>
            <p class="text-xs text-slate-500 mb-3">Train your eye by stepping through real normal tracings from Day 1 of life → 5 Years old:</p>
            <div class="flex flex-wrap gap-2 mb-4">
              ${atlas.map((a, idx) => `<button type="button" onclick="HUB.setEcgAtlas(${idx})" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${activeEcgAtlasIdx === idx ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'} min-h-[44px]">${esc(a.age)}</button>`).join('')}
            </div>
            ${selAtlas ? `
              <div class="space-y-3">
                ${IMAGES[selAtlas.fig] ? `<div class="bg-white rounded-xl border border-slate-200 p-2 overflow-hidden"><img loading="lazy" src="${IMAGES[selAtlas.fig]}" alt="${esc(selAtlas.age)}" data-zoom-img="${esc(selAtlas.fig)}" data-zoom-cap="Normal ECG: ${esc(selAtlas.age)}" class="w-full max-h-[420px] object-contain mx-auto cursor-zoom-in" /></div>` : ''}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200"><div class="font-bold text-teal-950 mb-1">This Tracing's Key Features:</div><p class="text-slate-700 leading-relaxed">${esc(selAtlas.tracing_notes)}</p></div>
                  <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200"><div class="font-bold text-amber-950 mb-1">Expected Normal Range (${esc(selAtlas.age)}):</div><p class="text-slate-700 leading-relaxed">${esc(selAtlas.norms)}</p></div>
                </div>
              </div>
            ` : ''}
          </div>
        `;
      } else if (activeEcgStage === 'stage4') {
        const ht = zp.hypertrophy_tables || {};
        const am = zp.arrhythmia_mastery || {};
        body = `
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-sm font-extrabold text-rose-900 mb-2">Right Ventricular Hypertrophy (RVH — Deal Table 2 / Mikrou Box 2)</h3>
              <ul class="space-y-1.5 text-xs text-slate-700 list-disc pl-4">${(ht.rvh || []).map(x => `<li class="leading-relaxed">${esc(x)}</li>`).join('')}</ul>
            </div>
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-sm font-extrabold text-teal-900 mb-2">Left Ventricular Hypertrophy (LVH — Deal Table 3 / Mikrou Box 1)</h3>
              <ul class="space-y-1.5 text-xs text-slate-700 list-disc pl-4">${(ht.lvh || []).map(x => `<li class="leading-relaxed">${esc(x)}</li>`).join('')}</ul>
              <div class="mt-3 p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed"><span class="font-bold">BVH (Katz–Wachtel):</span> ${esc(ht.bvh || '')}</div>
            </div>
          </div>

          <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 class="text-sm font-extrabold text-slate-900 mb-2">Atrial Enlargement (Evaluate Only in Sinus Rhythm)</h3>
            <ul class="space-y-1.5 text-xs text-slate-700 list-disc pl-4">${(ht.atrial || []).map(x => `<li class="leading-relaxed">${esc(x)}</li>`).join('')}</ul>
          </div>

          <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h3 class="text-base font-bold text-slate-900">SVT Classification &amp; Wide-QRS Tachycardia (Deal Table 1 &amp; Appendix 2)</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              ${(am.svt_classes || []).map(c => `
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="font-bold text-xs text-rose-900 mb-1">${esc(c.group)}</div>
                  <p class="text-xs text-slate-700 leading-relaxed">${esc(c.items)}</p>
                </div>
              `).join('')}
            </div>
            <div class="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-1.5 text-xs text-rose-950">
              <div class="font-bold">Wide-QRS Tachycardia: Distinguishing VT from SVT with Aberrancy</div>
              ${(am.vt_vs_svt || []).map(x => `<p class="leading-relaxed">• ${esc(x)}</p>`).join('')}
            </div>
          </div>

          <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 class="text-base font-bold text-slate-900 mb-2">Paediatric Pacemaker 5-Letter Code (NASPE / BPEG — Deal Table 4)</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${(am.pacemakers || []).map(p => `
                <div class="p-3.5 rounded-xl bg-teal-50/60 border border-teal-100">
                  <div class="font-bold text-xs text-teal-950">${esc(p.pos)}</div>
                  <p class="text-xs text-slate-700 leading-relaxed mt-1">${esc(p.detail)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      
        if (mod.svt_mechanism_table && mod.svt_mechanism_table.length) {
          body += `
            <div class="mt-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="font-extrabold text-base text-slate-900">Re-entry vs Automatic SVT / JET &amp; Adenosine Response (BJA 2020)</h3>
                <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">Critical Distinction</span>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-100 text-slate-700">
                      <th class="p-2.5 border border-slate-200">Arrhythmia</th>
                      <th class="p-2.5 border border-slate-200">Mechanism</th>
                      <th class="p-2.5 border border-slate-200">Adenosine Effect</th>
                      <th class="p-2.5 border border-slate-200">Bedside Management</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${mod.svt_mechanism_table.map(r => `
                      <tr class="border-b border-slate-200">
                        <td class="p-2.5 border border-slate-200 font-bold text-slate-900">${esc(r.type)}</td>
                        <td class="p-2.5 border border-slate-200 text-slate-700">${esc(r.mechanism)}</td>
                        <td class="p-2.5 border border-slate-200 font-semibold text-rose-800">${esc(r.adenosine)}</td>
                        <td class="p-2.5 border border-slate-200 text-slate-700">${esc(r.notes)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        }
        if (mod.bja_pattern_gallery && mod.bja_pattern_gallery.length) {
          body += `
            <div class="mt-5 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="font-extrabold text-base text-slate-900">Real Abnormal Paediatric ECG Pattern Atlas (BJA 2020 &amp; Dr Boatey-Oduro)</h3>
                <span class="text-xs text-slate-500">Click any tracing to zoom full screen</span>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                ${mod.bja_pattern_gallery.map(item => {
                  const src = (typeof IMAGES !== 'undefined' && IMAGES[item.img]) ? IMAGES[item.img] : '';
                  return `
                    <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
                      ${src ? `<div class="bg-slate-50 p-2 border-b border-slate-100"><img loading="lazy" src="${src}" data-zoom-img="${src}" alt="${esc(item.title)}" class="w-full h-40 object-contain cursor-zoom-in" /></div>` : ''}
                      <div class="p-3.5 space-y-1.5 flex-1 flex flex-col">
                        <span class="self-start px-2 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-bold uppercase">${esc(item.tag)}</span>
                        <h4 class="font-bold text-xs text-slate-900">${esc(item.title)}</h4>
                        <p class="text-[11.5px] text-slate-700 leading-relaxed">${esc(item.finding)}</p>
                        <p class="text-[11px] text-teal-900 bg-teal-50 border border-teal-100 rounded-lg p-2 mt-auto"><strong>Pearl:</strong> ${esc(item.pearl)}</p>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }
      } else if (activeEcgStage === 'stage5') {
        body = `
          <div class="space-y-4">
            ${(zp.mikrou_worked_cases || []).map(wc => `
              <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div class="px-5 py-3.5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
                  <h3 class="font-bold text-sm">${esc(wc.title)}</h3>
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/20 text-rose-200">Worked Tracing</span>
                </div>
                <div class="p-5 space-y-4">
                  <p class="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200"><span class="font-bold text-slate-900">Clinical Scenario:</span> ${esc(wc.vignette)}</p>
                  ${wc.fig && IMAGES[wc.fig] ? `<div class="bg-white rounded-xl border border-slate-200 p-2"><img loading="lazy" src="${IMAGES[wc.fig]}" alt="${esc(wc.title)}" data-zoom-img="${esc(wc.fig)}" data-zoom-cap="${esc(wc.title)}" class="w-full max-h-80 object-contain mx-auto cursor-zoom-in" /></div>` : ''}
                  <details class="group rounded-xl border border-teal-200 bg-teal-50/40">
                    <summary class="cursor-pointer px-4 py-3 font-bold text-xs sm:text-sm text-teal-900 flex items-center justify-between">
                      <span>Reveal Step-by-Step Cardiologist Interpretation &amp; Diagnosis</span>
                      <span class="text-xs font-semibold text-teal-700">Click to expand</span>
                    </summary>
                    <div class="px-4 pb-4 space-y-2.5 text-xs text-slate-800 border-t border-teal-100 pt-3">
                      <ul class="space-y-1.5 list-disc pl-4">${(wc.walkthrough || []).map(w => `<li class="leading-relaxed">${esc(w)}</li>`).join('')}</ul>
                      <div class="p-3 rounded-lg bg-emerald-100/70 border border-emerald-300 text-emerald-950 font-bold">Diagnosis: ${esc(wc.diagnosis)}</div>
                      <div class="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-950 leading-relaxed"><span class="font-bold">Clinical Action:</span> ${esc(wc.management)}</div>
                    </div>
                  </details>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      } else if (activeEcgStage === 'stage6') {
        const answeredCount = (mod.quiz || []).filter(q => state.procQuizAnswers[q.id] !== undefined).length;
        const correctCount = (mod.quiz || []).filter(q => state.procQuizAnswers[q.id] === q.correct).length;
        body = `
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="font-bold text-slate-900 text-sm">Paediatric ECG Diagnostic Quiz (${(mod.quiz || []).length} Cases)</h3>
              <p class="text-xs text-slate-500">Test your mastery across normal age norms, LQTS, RVH, ALCAPA, ORT vs AVNRT, Katz–Wachtel BVH, Complete Heart Block &amp; Pacemakers</p>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-xs font-bold px-3 py-1.5 rounded-lg bg-rose-50 text-rose-800 border border-rose-200">Score: ${correctCount}/${answeredCount} answered</span>
              ${answeredCount > 0 ? `<button type="button" data-reset-proc-quiz="${mod.id}" class="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 min-h-[44px]">Reset Quiz</button>` : ''}
            </div>
          </div>
          <div class="space-y-4">
            ${(mod.quiz || []).map((q, qi) => {
              const userAns = state.procQuizAnswers[q.id];
              const isAnswered = userAns !== undefined;
              const imgSrc = q.fig ? IMAGES[q.fig] : null;
              return `
                <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                  <div class="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <span class="font-bold text-xs sm:text-sm text-slate-900">ECG Question ${qi + 1}</span>
                    ${isAnswered ? (userAns === q.correct ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">Correct</span>' : '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800">Review Explanation</span>') : '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-200 text-slate-700">Unanswered</span>'}
                  </div>
                  <div class="p-4 space-y-3">
                    ${imgSrc ? `<div class="bg-white rounded-xl border border-slate-200 p-2"><img loading="lazy" src="${imgSrc}" data-zoom-img="${esc(q.fig)}" data-zoom-cap="ECG Question ${qi + 1}" class="w-full max-h-72 object-contain mx-auto cursor-zoom-in" /></div>` : ''}
                    <p class="text-sm font-medium text-slate-800 leading-relaxed">${esc(q.prompt || '')}</p>
                    <div class="space-y-2">
                      ${(q.options || []).map((opt, oi) => {
                        let cls = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                        if (isAnswered) {
                          if (oi === q.correct) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                          else if (oi === userAns) cls = 'border-rose-400 bg-rose-50 text-rose-950';
                          else cls = 'border-slate-200 bg-slate-50/50 text-slate-400';
                        }
                        return `<button type="button" data-proc-quiz-qid="${q.id}" data-proc-quiz-opt="${oi}" class="w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition ${cls}"><span class="font-bold mr-1.5">${String.fromCharCode(65 + oi)}.</span>${esc(opt)}</button>`;
                      }).join('')}
                    </div>
                    ${isAnswered ? `<div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 space-y-1"><div class="font-bold">Cardiologist Breakdown:</div><p class="leading-relaxed">${esc(q.explanation || '')}</p><div class="text-[11px] text-teal-700 pt-1">Source: ${esc(q.source || '')}</div></div>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }

      else if (activeEcgStage === 'stage7') {
        const pm = mod.parks_mastery || {};
        const nt = pm.age_norms_table || { headers: [], rows: [] };
        body = `
          <div class="space-y-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-rose-600">Park's Pediatric Cardiology (7th Ed. 2021 • SA STG Ch 4 Aligned)</span>
                <h3 class="text-lg font-extrabold text-slate-900 mt-0.5">Paediatric ECG Deep-Dive: Age Norms, CHD Signatures &amp; Arrhythmias</h3>
                <p class="text-xs text-slate-600 mt-1">High-yield reference tables and exam traps integrated directly from Park's Ch 2, 3, 24 &amp; 25.</p>
              </div>
              <div class="flex flex-wrap gap-2 shrink-0">
                <button type="button" onclick="HUB.openEcgFlashcards()" class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition min-h-[44px]">ECG Flashcards</button>
                <button type="button" onclick="HUB.openEcgMcqs()" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition min-h-[44px]">Cardiology &amp; ECG MCQs</button>
                <button type="button" onclick="HUB.openSpecialty('cardiology')" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition min-h-[44px]">Park's Study Notes</button>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h4 class="text-sm font-extrabold text-slate-900 mb-3">1. Age-Specific Normal ECG Values (Park's Tables 3.1–3.3 &amp; 24.1)</h4>
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-100 text-slate-700">
                      ${nt.headers.map(h => `<th class="px-3 py-2 font-bold border-b border-slate-200">${esc(h)}</th>`).join('')}
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${nt.rows.map(r => `<tr class="hover:bg-slate-50">${r.map((c, idx) => `<td class="px-3 py-2 ${idx === 0 ? 'font-bold text-slate-900' : 'text-slate-700'}">${esc(c)}</td>`).join('')}</tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div class="mt-3 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-950">
                <strong>Newborn RVH Clues (when physiological RV dominance masks RVH):</strong>
                <ul class="list-disc pl-5 mt-1 space-y-0.5">
                  ${(pm.newborn_rvh_clues || []).map(c => `<li>${esc(c)}</li>`).join('')}
                </ul>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h4 class="text-sm font-extrabold text-slate-900 mb-3">2. Classic Congenital Heart Disease (CHD) ECG Signatures</h4>
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-100 text-slate-700">
                      <th class="px-3 py-2 font-bold border-b border-slate-200">Lesion</th>
                      <th class="px-3 py-2 font-bold border-b border-slate-200">Axis</th>
                      <th class="px-3 py-2 font-bold border-b border-slate-200">Classic ECG Signature</th>
                      <th class="px-3 py-2 font-bold border-b border-slate-200">Exam Pearl</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${(pm.chd_signatures || []).map(row => `
                      <tr class="hover:bg-slate-50">
                        <td class="px-3 py-2 font-bold text-slate-900">${esc(row.lesion)}</td>
                        <td class="px-3 py-2 font-semibold text-rose-700">${esc(row.axis)}</td>
                        <td class="px-3 py-2 text-slate-800">${esc(row.signature)}</td>
                        <td class="px-3 py-2 text-slate-600">${esc(row.pearl)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${(pm.electrolyte_channelopathy_cards || []).map(card => `
                <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                  <div class="text-xs font-extrabold uppercase tracking-wide text-${card.tone === 'rose' ? 'rose-700' : card.tone === 'amber' ? 'amber-700' : card.tone === 'indigo' ? 'indigo-700' : 'teal-700'} mb-1.5">${esc(card.title)}</div>
                  <p class="text-xs text-slate-700 leading-relaxed">${esc(card.body)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      return `<div class="space-y-5 fade-in">${headerHtml}${body}</div>`;
    }

    function renderProcedures() {
      const proc = CURATED.procedures_imaging || { modules: [] };
      const mods = (proc.modules || []).filter(m => m.id !== 'paediatric-dka');
      const mod = mods.find(m => m.id === activeProcMod) || mods.find(m => m.id === 'bedside-procedures') || mods[0];
      if (!mod) return `<div class="p-6 bg-white rounded-xl border border-slate-200">No procedures loaded.</div>`;

      const imgTag = (fname, caption, cls = 'w-full rounded-lg border border-slate-200 bg-black object-contain max-h-72 cursor-zoom-in') => {
        const src = IMAGES[fname];
        if (!src) return '';
        return `
          <figure class="space-y-1.5">
            <img loading="lazy" src="${src}" alt="${esc(caption)}" data-zoom-img="${esc(fname)}" data-zoom-cap="${esc(caption)}" class="${cls}" />
            <figcaption class="text-[11px] text-slate-500 leading-snug">${esc(caption)} <span class="text-teal-700 font-medium">(Click to zoom)</span></figcaption>
          </figure>
        `;
      };

      let bodyHtml = '';
      if (mod.status !== 'active') {
        bodyHtml = `
          <div class="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center space-y-3">
            <div class="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto">
              <i data-lucide="folder-plus" class="w-6 h-6"></i>
            </div>
            <h3 class="text-lg font-bold text-slate-900">${esc(mod.title)}</h3>
            <p class="text-sm text-slate-600 max-w-xl mx-auto">${esc(mod.summary)}</p>
            <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
              Ready for your next upload (Echo, X-Rays, or Procedure PDFs)
            </div>
          </div>
        `;
      } else if (mod.id === 'paediatric-ecg') {
        const subTabs = [
          { id: 'perform', label: '1. How To Obtain & Physiology', icon: 'sliders' },
          { id: 'read', label: '2. How To Read & QTc Calc', icon: 'activity' },
          { id: 'pathology', label: '3. What To Look For', icon: 'eye' },
          { id: 'quiz', label: `4. ECG Cases Quiz (${mod.quiz.length})`, icon: 'check-circle-2' }
        ];
        const subTabBar = `
          <div class="flex flex-wrap gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
            ${subTabs.map(t => `
              <button type="button" data-proc-tab="${t.id}" class="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${activeProcTab === t.id ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-100'}">
                <i data-lucide="${t.icon}" class="w-4 h-4 shrink-0"></i><span>${t.label}</span>
              </button>
            `).join('')}
          </div>
        `;

        if (activeProcTab === 'perform') {
          const ho = mod.how_to_obtain;
          bodyHtml = `
            ${subTabBar}
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h3 class="font-bold text-base text-slate-900">Paediatric Lead Placement (Including V4R)</h3>
                <div class="space-y-2">
                  ${ho.lead_placement.map(l => `
                    <div class="p-2.5 rounded-lg ${l.lead.includes('V4R') ? 'bg-teal-50 border border-teal-200' : 'bg-slate-50 border border-slate-200'} text-xs flex gap-2">
                      <span class="font-bold text-teal-900 shrink-0 min-w-[85px]">${esc(l.lead)}</span>
                      <span class="text-slate-700">${esc(l.pos)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h3 class="font-bold text-base text-slate-900">Lead Placement Diagram</h3>
                ${imgTag(ho.leads_fig, 'Paediatric precordial lead positions including V4R (5th ICS right mid-clavicular line)', 'w-full rounded-lg border border-slate-200 bg-white object-contain max-h-72 cursor-zoom-in')}
              </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h3 class="font-bold text-base text-slate-900">Calibration &amp; Heart Rate Methods</h3>
                <div class="space-y-2 text-xs">
                  ${ho.calibration_and_rate.map(c => `
                    <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <div class="font-bold text-slate-900">${esc(c.label)}</div>
                      <div class="text-slate-700 mt-0.5">${esc(c.value)}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h3 class="font-bold text-base text-slate-900">Developmental Cardiac Physiology Pearls</h3>
                <ul class="space-y-2 text-xs text-slate-700">
                  ${ho.physiology_pearls.map(p => `<li class="p-3 rounded-lg bg-amber-50/70 border border-amber-200 text-amber-950">${esc(p)}</li>`).join('')}
                </ul>
              </div>
            </div>
          `;
        } else if (activeProcTab === 'read') {
          const norm = mod.age_norms.find(a => a.id === ecgCalc.ageId) || mod.age_norms[7];
          const isM = ecgCalc.sex === 'm';
          const rrMm = parseFloat(ecgCalc.rrMm);
          const qtMm = parseFloat(ecgCalc.qtMm);
          const hr = rrMm > 0 ? Math.round(1500 / rrMm) : null;
          const rrSec = rrMm > 0 ? (rrMm * 0.04) : null;
          const qtSec = qtMm > 0 ? (qtMm * 0.04) : null;
          const qtcMs = (rrSec > 0 && qtSec > 0) ? Math.round((qtSec / Math.sqrt(rrSec)) * 1000) : null;

          let qtcBadge = 'bg-slate-100 text-slate-700', qtcMsg = 'Enter R–R and QT in small squares (mm)';
          if (qtcMs !== null) {
            const upperNorm = ecgCalc.ageId === '0-1m' ? 460 : (ecgCalc.ageId === '12-16y' && !isM ? 450 : 440);
            if (qtcMs < 370) { qtcBadge = 'bg-rose-100 text-rose-800'; qtcMsg = `Short QTc (${qtcMs} ms < 370 ms) — Suspect Short QT Syndrome if symptomatic / FHx of sudden death`; }
            else if (qtcMs > 460) { qtcBadge = 'bg-rose-100 text-rose-800'; qtcMsg = `PROLONGED QTc (${qtcMs} ms > 460 ms) — Evaluate for Congenital LQTS, drugs, myocarditis, hypocalcaemia!`; }
            else if (qtcMs > 440) { qtcBadge = 'bg-amber-100 text-amber-800'; qtcMsg = `Borderline QTc (${qtcMs} ms, 440–460 ms; upper norm for group: ${upperNorm} ms) — Warrants follow-up`; }
            else { qtcBadge = 'bg-emerald-100 text-emerald-800'; qtcMsg = `Normal QTc (${qtcMs} ms ≤ ${upperNorm} ms)`; }
          }

          bodyHtml = `
            ${subTabBar}
            <!-- Live Paediatric ECG Norms & Bazett QTc Calculator -->
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 class="font-bold text-base text-slate-900">Live Paediatric ECG Norms Lookup &amp; Bazett QTc Calculator</h3>
                  <p class="text-xs text-slate-500">Rijnbeek / Fleming age &amp; sex norms + manual Bazett formula <code class="bg-slate-100 px-1.5 py-0.5 rounded">QTc = QT / √RR</code> (always measure yourself!)</p>
                </div>
                <div class="flex flex-wrap gap-1.5 text-[11px]">
                  <button type="button" data-ecg-preset="lqts" class="px-2 py-1 rounded bg-rose-100 text-rose-900 hover:bg-rose-200 font-medium min-h-[44px]">Case 1 LQTS (540ms)</button>
                  <button type="button" data-ecg-preset="norm5" class="px-2 py-1 rounded bg-emerald-100 text-emerald-900 hover:bg-emerald-200 font-medium min-h-[44px]">Normal 5-yr-old</button>
                  <button type="button" data-ecg-preset="sqt" class="px-2 py-1 rounded bg-amber-100 text-amber-900 hover:bg-amber-200 font-medium min-h-[44px]">Short QT (&lt;370ms)</button>
                </div>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <label class="space-y-1">
                  <span class="font-semibold text-slate-700">Age Band</span>
                  <select id="ecgAge" class="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white">
                    ${mod.age_norms.map(a => `<option value="${a.id}" ${a.id === ecgCalc.ageId ? 'selected' : ''}>${esc(a.label)}</option>`).join('')}
                  </select>
                </label>
                <label class="space-y-1">
                  <span class="font-semibold text-slate-700">Sex</span>
                  <select id="ecgSex" class="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white">
                    <option value="m" ${isM ? 'selected' : ''}>Male (♂)</option>
                    <option value="f" ${!isM ? 'selected' : ''}>Female (♀)</option>
                  </select>
                </label>
                <label class="space-y-1">
                  <span class="font-semibold text-slate-700">R–R Interval (small boxes)</span>
                  <input id="ecgRr" type="text" inputmode="decimal" step="0.1" value="${esc(ecgCalc.rrMm)}" class="w-full px-2.5 py-2 rounded-lg border border-slate-300" />
                </label>
                <label class="space-y-1">
                  <span class="font-semibold text-slate-700">QT Interval (small boxes)</span>
                  <input id="ecgQt" type="text" inputmode="decimal" step="0.1" value="${esc(ecgCalc.qtMm)}" class="w-full px-2.5 py-2 rounded-lg border border-slate-300" />
                </label>
              </div>

              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="space-y-1">
                  <span class="inline-block px-2.5 py-1 rounded-full text-xs font-bold ${qtcBadge}">${esc(qtcMsg)}</span>
                  <div class="text-xs text-slate-600">RR = ${rrSec ? rrSec.toFixed(2) + ' s' : '—'} • QT = ${qtSec ? Math.round(qtSec*1000) + ' ms' : '—'} • Calculated HR = <strong>${hr ? hr + ' bpm' : '—'}</strong></div>
                </div>
                <div class="text-right font-mono">
                  <div class="text-xs text-slate-500">Bazett QTc</div>
                  <div class="text-2xl font-extrabold text-slate-900">${qtcMs !== null ? qtcMs + ' ms' : '—'}</div>
                </div>
              </div>

              <!-- Selected Age/Sex Reference Card -->
              <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
                <div class="p-3 rounded-lg bg-teal-50 border border-teal-100"><div class="text-[11px] text-teal-700 font-semibold">Heart Rate</div><div class="font-bold text-slate-900 mt-0.5">${esc(norm.hr)}</div></div>
                <div class="p-3 rounded-lg bg-teal-50 border border-teal-100"><div class="text-[11px] text-teal-700 font-semibold">QRS Axis</div><div class="font-bold text-slate-900 mt-0.5">${esc(norm.axis)}</div></div>
                <div class="p-3 rounded-lg bg-slate-50 border border-slate-200"><div class="text-[11px] text-slate-500 font-semibold">PR (ms, 2–98%)</div><div class="font-bold text-slate-900 mt-0.5">${esc(isM ? norm.pr_m : norm.pr_f)}</div></div>
                <div class="p-3 rounded-lg bg-slate-50 border border-slate-200"><div class="text-[11px] text-slate-500 font-semibold">QRS (ms) / BBB</div><div class="font-bold text-slate-900 mt-0.5">${esc(isM ? norm.qrs_m : norm.qrs_f)} | BBB ${esc(norm.bbb)}</div></div>
                <div class="p-3 rounded-lg bg-amber-50 border border-amber-200"><div class="text-[11px] text-amber-800 font-semibold">RVH 98th (mm)</div><div class="font-bold text-slate-900 mt-0.5">R V1 &gt;${isM ? norm.rv1_m : norm.rv1_f} | S V6 &gt;${isM ? norm.sv6_m : norm.sv6_f}</div><div class="text-[10px] text-slate-600">R/S V1: ${esc(isM ? norm.rsv1_m : norm.rsv1_f)}</div></div>
                <div class="p-3 rounded-lg bg-indigo-50 border border-indigo-200"><div class="text-[11px] text-indigo-800 font-semibold">LVH 98th (mm)</div><div class="font-bold text-slate-900 mt-0.5">R V6 &gt;${isM ? norm.rv6_m : norm.rv6_f} | S V1 &gt;${isM ? norm.sv1_m : norm.sv1_f}</div><div class="text-[10px] text-slate-600">R/S V6: ${esc(isM ? norm.rsv6_m : norm.rsv6_f)}</div></div>
              </div>
            </div>

            <!-- 7-Step Approach + Axis Diagram -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div class="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-2.5">
                <h3 class="font-bold text-base text-slate-900">Systematic 7-Step Paediatric ECG Approach</h3>
                ${mod.systematic_steps.map(s => `
                  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                    <div class="flex items-center gap-2"><span class="w-5 h-5 rounded-full bg-teal-700 text-white text-[11px] font-bold flex items-center justify-center shrink-0">${s.step}</span><strong class="text-slate-900 text-sm">${esc(s.title)}</strong></div>
                    <p class="text-slate-700 leading-relaxed pl-7">${esc(s.detail)}</p>
                  </div>
                `).join('')}
              </div>
              <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h3 class="font-bold text-base text-slate-900">QRS Axis Quadrant Wheel</h3>
                ${imgTag(mod.how_to_obtain.axis_fig, 'QRS axis determination using leads I and aVF (Normal / RAD / LAD / Extreme)', 'w-full rounded-lg border border-slate-200 bg-white object-contain max-h-72 cursor-zoom-in')}
              </div>
            </div>
          `;
        } else if (activeProcTab === 'pathology') {
          bodyHtml = `
            ${subTabBar}
            <div class="space-y-5">
              ${mod.pathology_cards.map(c => `
                <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                  <div class="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-2.5">
                    <h3 class="text-base font-extrabold text-slate-900">${esc(c.title)}</h3>
                    <span class="text-xs px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 font-semibold">${esc(c.badge)}</span>
                  </div>
                  <ul class="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    ${c.points.map(pt => `<li>${esc(pt)}</li>`).join('')}
                  </ul>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    ${c.figs.map(f => imgTag(f.fig, f.cap, 'w-full rounded-lg border border-slate-200 bg-white object-contain max-h-64 cursor-zoom-in')).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          `;
        } else if (activeProcTab === 'quiz') {
          const qs = mod.quiz || [];
          const ansMap = state.procQuizAnswers || {};
          const attempted = qs.filter(q => ansMap[q.id] !== undefined).length;
          const correct = qs.filter(q => ansMap[q.id] === q.correct).length;
          bodyHtml = `
            ${subTabBar}
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex items-center justify-between flex-wrap gap-3">
              <div>
                <h3 class="font-bold text-base text-slate-900">Paediatric ECG Case Interpretation Quiz (Mikrou 2021)</h3>
                <p class="text-xs text-slate-500">Click any 12-lead ECG to inspect full-screen before choosing your answer.</p>
              </div>
              <div class="flex items-center gap-3">
                <span class="px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold">Score: ${correct}/${attempted} (${attempted ? Math.round((correct/attempted)*100) : 0}%)</span>
                <button type="button" id="procQuizResetBtn" class="text-xs px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium min-h-[44px]">Reset Quiz</button>
              </div>
            </div>
            <div class="space-y-5">
              ${qs.map((q, qi) => {
                const chosen = ansMap[q.id];
                const isAnswered = chosen !== undefined;
                const isRight = chosen === q.correct;
                const src = IMAGES[q.fig] || '';
                return `
                  <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">ECG Case ${qi + 1} of ${qs.length}</span>
                      ${isAnswered ? `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${isRight ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${isRight ? 'Correct' : 'Review'}</span>` : ''}
                    </div>
                    ${src ? `<img loading="lazy" src="${src}" alt="ECG Case ${qi + 1}" data-zoom-img="${esc(q.fig)}" data-zoom-cap="${esc(isAnswered ? q.source : 'ECG Case ' + (qi + 1))}" class="w-full rounded-xl border border-slate-200 bg-white object-contain max-h-72 cursor-zoom-in" />` : ''}
                    <p class="text-sm font-semibold text-slate-900 leading-snug">${esc(q.prompt)}</p>
                    <div class="space-y-2">
                      ${q.options.map((opt, oi) => {
                        let cls = 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800';
                        if (isAnswered) {
                          if (oi === q.correct) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                          else if (oi === chosen) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                          else cls = 'bg-slate-50 border-slate-200 text-slate-500';
                        }
                        return `<button type="button" data-proc-quiz-qid="${q.id}" data-proc-quiz-opt="${oi}" class="w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition ${cls}"><span class="font-bold mr-1.5">${String.fromCharCode(65 + oi)}.</span>${esc(opt)}</button>`;
                      }).join('')}
                    </div>
                    ${isAnswered ? `<div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 space-y-1"><div class="font-bold">Examiner Breakdown:</div><p class="leading-relaxed">${esc(q.explanation)}</p><div class="text-[11px] text-teal-700 pt-1">Source: ${esc(q.source)}</div></div>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }
      } else if (mod.id === 'paediatric-dka') {
        const subTabs = [
          { id: 'perform', label: '1. Bedside DKA Calculator', icon: 'calculator' },
          { id: 'read', label: '2. RMMCH Protocol & Monitoring', icon: 'clipboard-list' },
          { id: 'pathology', label: '3. Cerebral Injury (Muir)', icon: 'alert-triangle' },
          { id: 'quiz', label: `4. Transition & DKA Quiz (${mod.quiz.length})`, icon: 'check-circle-2' }
        ];
        const subTabBar = `
          <div class="flex flex-wrap gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
            ${subTabs.map(t => `
              <button type="button" data-proc-tab="${t.id}" class="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${activeProcTab === t.id ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-100'}">
                <i data-lucide="${t.icon}" class="w-4 h-4 shrink-0"></i><span>${t.label}</span>
              </button>
            `).join('')}
          </div>
        `;

        if (activeProcTab === 'perform') {
          bodyHtml = `
            ${subTabBar}
            <div class="bg-white rounded-2xl border border-teal-200 p-6 shadow-sm space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span class="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-900 text-[11px] font-extrabold">Single Source of Truth</span>
                  <h3 class="font-extrabold text-lg text-slate-900 mt-1">Paediatric DKA Two-Bag Engine (SA STG Sec 7.5.2.2 &amp; RMMCH 2026)</h3>
                  <p class="text-xs text-slate-600 mt-0.5">All DKA fluid calculations, Two-Bag 3-way tap splits, insulin infusion rates, Corrected Na⁺, Effective Osmolality, and cerebral oedema rescue doses now live in the unified <strong>Fluids, SAM &amp; DKA Engine</strong>.</p>
                </div>
                <div class="flex flex-wrap gap-2">
                  <button type="button" onclick="FLUIDS_DKA_MODULE.openDka()" class="px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold shadow">Open in Fluids &amp; DKA Engine →</button>
                  <button type="button" data-zoom-img="${esc(mod.flowchart_fig)}" data-zoom-cap="Official RMMCH Paediatric DKA Protocol (Reviewed 26 February 2026)" class="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800">View Official RMMCH 1-Pager</button>
                </div>
              </div>
            </div>
          `;
        } else if (activeProcTab === 'read') {
          const doneCount = mod.monitoring_checklist.filter((_, idx) => state.procChecklist && state.procChecklist['dka-' + idx]).length;
          const pctDone = Math.round((doneCount / mod.monitoring_checklist.length) * 100);
          bodyHtml = `
            ${subTabBar}
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              ${mod.diagnosis_triad.map(d => `
                <div class="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-1">
                  <div class="text-xs font-bold uppercase text-teal-800">${esc(d.title)}</div>
                  <p class="text-xs text-slate-700 leading-relaxed">${esc(d.criteria)}</p>
                </div>
              `).join('')}
            </div>

            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="font-bold text-base text-slate-900">DKA Severity Classification &amp; Electrolyte Rules</h3>
                <button type="button" data-zoom-img="${esc(mod.flowchart_fig)}" data-zoom-cap="RMMCH Paediatric DKA Protocol (Reviewed 26 February 2026)" class="text-xs font-semibold text-teal-700 hover:underline">Zoom Official RMMCH Flowchart</button>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left border-collapse">
                  <thead><tr class="bg-slate-100 text-slate-700"><th class="p-2.5 font-bold">Severity</th><th class="p-2.5 font-bold">pH</th><th class="p-2.5 font-bold">HCO₃⁻</th><th class="p-2.5 font-bold">Est. Deficit</th><th class="p-2.5 font-bold">Clinical Features &amp; Action</th></tr></thead>
                  <tbody class="divide-y divide-slate-200">
                    ${mod.severity_table.map(r => `<tr><td class="p-2.5 font-bold text-slate-900">${esc(r.level)}</td><td class="p-2.5 font-mono">${esc(r.ph)}</td><td class="p-2.5 font-mono">${esc(r.hco3)}</td><td class="p-2.5 font-semibold text-teal-800">${esc(r.deficit)}</td><td class="p-2.5 text-slate-700">${esc(r.clinical)}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                ${mod.electrolyte_rules.map(e => `
                  <div class="p-3.5 rounded-xl ${e.ion.includes('NEVER') ? 'bg-rose-50 border border-rose-200 md:col-span-2' : 'bg-slate-50 border border-slate-200'} text-xs space-y-1">
                    <div class="font-bold ${e.ion.includes('NEVER') ? 'text-rose-900' : 'text-slate-900'}">${esc(e.ion)}</div>
                    <p class="text-slate-700 leading-relaxed">${esc(e.rule)}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="font-bold text-base text-slate-900">Interactive Bedside DKA Management Checklist</h3>
                <div class="flex items-center gap-3">
                  <span class="text-xs font-bold text-teal-700">${doneCount}/${mod.monitoring_checklist.length} (${pctDone}%)</span>
                  <button type="button" id="procResetCheckBtn" class="text-xs px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 min-h-[44px]">Reset</button>
                </div>
              </div>
              <div class="space-y-2">
                ${mod.monitoring_checklist.map((step, idx) => {
                  const key = 'dka-' + idx;
                  const checked = !!(state.procChecklist && state.procChecklist[key]);
                  return `<label class="flex items-start gap-3 p-3 rounded-lg border ${checked ? 'bg-emerald-50/70 border-emerald-200' : 'bg-white border-slate-200 hover:bg-slate-50'} cursor-pointer"><input type="checkbox" data-proc-check="${key}" ${checked ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded accent-teal-700 shrink-0" /><span class="text-xs sm:text-sm ${checked ? 'line-through text-slate-500' : 'text-slate-800'}"><strong>Step ${idx + 1}:</strong> ${esc(step)}</span></label>`;
                }).join('')}
              </div>
            </div>
          `;
        } else if (activeProcTab === 'pathology') {
          const mc = mod.muir_criteria;
          const nDiag = mc.diagnostic.filter((_, i) => muirChecks['d-' + i]).length;
          const nMaj = mc.major.filter((_, i) => muirChecks['m-' + i]).length;
          const nMin = mc.minor.filter((_, i) => muirChecks['n-' + i]).length;
          const met = nDiag >= 1 || nMaj >= 2 || (nMaj >= 1 && nMin >= 2);

          bodyHtml = `
            ${subTabBar}
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 class="font-bold text-base text-slate-900">Interactive Muir Bedside Criteria for DKA Cerebral Injury (Oedema)</h3>
                  <p class="text-xs text-slate-500">Threshold: <strong>1 Diagnostic</strong> OR <strong>2 Major</strong> OR <strong>1 Major + 2 Minor</strong> (92% sensitivity, 4% false-positive rate).</p>
                </div>
                <span class="px-3 py-1 rounded-full text-xs font-extrabold ${met ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700'}">
                  ${met ? 'CRITERIA MET — TREAT IMMEDIATELY!' : `Selected: ${nDiag} Diag • ${nMaj} Major • ${nMin} Minor`}
                </span>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div class="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-2">
                  <div class="font-bold text-rose-900">Diagnostic Criteria (1 sufficient)</div>
                  ${mc.diagnostic.map((c, i) => `<label class="flex items-start gap-2 cursor-pointer"><input type="checkbox" data-muir="d-${i}" ${muirChecks['d-' + i] ? 'checked' : ''} class="mt-0.5 accent-rose-700" /><span>${esc(c)}</span></label>`).join('')}
                </div>
                <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
                  <div class="font-bold text-amber-900">Major Criteria (2, or 1 + 2 Minor)</div>
                  ${mc.major.map((c, i) => `<label class="flex items-start gap-2 cursor-pointer"><input type="checkbox" data-muir="m-${i}" ${muirChecks['m-' + i] ? 'checked' : ''} class="mt-0.5 accent-amber-700" /><span>${esc(c)}</span></label>`).join('')}
                </div>
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div class="font-bold text-slate-900">Minor Criteria</div>
                  ${mc.minor.map((c, i) => `<label class="flex items-start gap-2 cursor-pointer"><input type="checkbox" data-muir="n-${i}" ${muirChecks['n-' + i] ? 'checked' : ''} class="mt-0.5 accent-teal-700" /><span>${esc(c)}</span></label>`).join('')}
                </div>
              </div>

              <div class="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-2">
                <div class="font-bold text-sm text-rose-950">Emergency Cerebral Injury Management (RMMCH 2026)</div>
                <ol class="list-decimal pl-5 space-y-1 text-xs text-rose-950">
                  ${mc.emergency_steps.map(s => `<li>${esc(s)}</li>`).join('')}
                </ol>
              </div>

              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div class="font-bold text-xs uppercase text-slate-700">9 Key Risk Factors for Cerebral Oedema</div>
                <div class="flex flex-wrap gap-2">${mc.risk_factors.map(r => `<span class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs text-slate-800">${esc(r)}</span>`).join('')}</div>
              </div>
            </div>
          `;
        } else if (activeProcTab === 'quiz') {
          const qs = mod.quiz || [];
          const ansMap = state.procQuizAnswers || {};
          const attempted = qs.filter(q => ansMap[q.id] !== undefined).length;
          const correct = qs.filter(q => ansMap[q.id] === q.correct).length;
          bodyHtml = `
            ${subTabBar}
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex items-center justify-between flex-wrap gap-3">
              <div>
                <h3 class="font-bold text-base text-slate-900">RMMCH DKA &amp; Transition Registrar Quiz</h3>
                <p class="text-xs text-slate-500">Grounded in the 2026 RMMCH Protocol, Two-Bag Chart &amp; Dr van Wyk's 2025 Wits Teaching.</p>
              </div>
              <div class="flex items-center gap-3">
                <span class="px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold">Score: ${correct}/${attempted} (${attempted ? Math.round((correct/attempted)*100) : 0}%)</span>
                <button type="button" id="procQuizResetBtn" class="text-xs px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium min-h-[44px]">Reset Quiz</button>
              </div>
            </div>
            <div class="space-y-4">
              ${qs.map((q, qi) => {
                const chosen = ansMap[q.id];
                const isAnswered = chosen !== undefined;
                const isRight = chosen === q.correct;
                return `
                  <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">DKA Question ${qi + 1} of ${qs.length}</span>
                      ${isAnswered ? `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${isRight ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${isRight ? 'Correct' : 'Review'}</span>` : ''}
                    </div>
                    <p class="text-sm font-semibold text-slate-900 leading-snug">${esc(q.prompt)}</p>
                    <div class="space-y-2">
                      ${q.options.map((opt, oi) => {
                        let cls = 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800';
                        if (isAnswered) {
                          if (oi === q.correct) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                          else if (oi === chosen) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                          else cls = 'bg-slate-50 border-slate-200 text-slate-500';
                        }
                        return `<button type="button" data-proc-quiz-qid="${q.id}" data-proc-quiz-opt="${oi}" class="w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition ${cls}"><span class="font-bold mr-1.5">${String.fromCharCode(65 + oi)}.</span>${esc(opt)}</button>`;
                      }).join('')}
                    </div>
                    ${isAnswered ? `<div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 space-y-1"><div class="font-bold">Examiner Breakdown:</div><p class="leading-relaxed">${esc(q.explanation)}</p><div class="text-[11px] text-teal-700 pt-1">Source: ${esc(q.source)}</div></div>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }
      } else if (mod.id === 'xrays') {
        const subTabs = [
          { id: 'perform', label: '1. Indications, ALARA & I ♥ RICE', icon: 'sliders' },
          { id: 'read', label: '2. How To Read, Thymus & Lines', icon: 'activity' },
          { id: 'pathology', label: '3. Chest Patterns & Emergencies', icon: 'eye' },
          { id: 'msk_abdo', label: '4. MSK, Fractures & Abdomen', icon: 'layers' },
          { id: 'quiz', label: `5. X-Ray Cases Quiz (${(mod.quiz || []).length})`, icon: 'check-circle-2' }
        ];
        const subTabBar = `
          <div class="flex flex-wrap gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
            ${subTabs.map(t => `
              <button type="button" data-proc-tab="${t.id}" class="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${activeProcTab === t.id ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-100'}">
                <i data-lucide="${t.icon}" class="w-4 h-4 shrink-0"></i><span>${t.label}</span>
              </button>
            `).join('')}
          </div>
        `;

        if (activeProcTab === 'perform') {
          const radBrody = mod.radiation_and_brody_rules || {};
          bodyHtml = `
            ${subTabBar}
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-base font-bold text-slate-900 mb-1">Evidence-Based CXR Indications (When NOT to Order vs When to Order)</h3>
              <p class="text-xs text-slate-500 mb-3">Kashiram DCH Tutorial (2025) & SA Registrar Sheet #22</p>
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th class="p-2.5 font-semibold">Condition / Aetiology</th>
                      <th class="p-2.5 font-semibold text-rose-700">When NOT to Order CXR</th>
                      <th class="p-2.5 font-semibold text-emerald-700">When to Order CXR</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${(mod.indications_table || []).map(row => `
                      <tr class="hover:bg-slate-50">
                        <td class="p-2.5 font-semibold text-slate-900">${esc(row.aetiology || row.scenario || '')}</td>
                        <td class="p-2.5 text-rose-800 leading-relaxed">${esc(row.no_cxr || '')}</td>
                        <td class="p-2.5 text-slate-700 leading-relaxed">${esc(row.order_cxr || row.guidance || '')}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-base font-bold text-slate-900 mb-3">Technical Quality Check: <span class="text-teal-700">I ♥ RICE</span></h3>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                ${(mod.i_love_rice || []).map(item => `
                  <div class="p-3.5 rounded-xl bg-teal-50/60 border border-teal-100">
                    <div class="font-bold text-sm text-teal-900 mb-1">${esc(item.letter || '')}</div>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(item.check || item.detail || '')}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            ${radBrody.alara_points ? `
              <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <h3 class="text-base font-bold text-slate-900 mb-1">Radiation Protection: ALARA & Justification (ESR 2025)</h3>
                <p class="text-xs text-slate-500 mb-3">European Society of Radiology Modern Radiology eBook — Paediatric Radiology</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${radBrody.alara_points.map(pt => `
                    <div class="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                      <div class="font-bold text-sm text-amber-950 mb-1">${esc(pt.title)}</div>
                      <p class="text-xs text-slate-700 leading-relaxed">${esc(pt.body)}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${radBrody.brody_golden_rules ? `
              <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <h3 class="text-base font-bold text-slate-900 mb-1">Dr Alan Brody's Golden Rules of Paediatric CXR Interpretation</h3>
                <p class="text-xs text-slate-500 mb-3">Cincinnati Children's Hospital — Key Age, Volume, Thymus & Hidden-Zone Pearls</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                  ${radBrody.brody_golden_rules.map(pt => `
                    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div class="font-bold text-sm text-slate-900 mb-1">${esc(pt.title)}</div>
                      <p class="text-xs text-slate-700 leading-relaxed">${esc(pt.body)}</p>
                    </div>
                  `).join('')}
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  ${(radBrody.visuals || []).map(v => IMAGES[v.fig] ? `
                    <figure class="bg-slate-900 rounded-xl overflow-hidden border border-slate-700">
                      <img loading="lazy" src="${IMAGES[v.fig]}" alt="${esc(v.caption)}" data-zoom-img="${esc(v.fig)}" data-zoom-cap="${esc(v.caption)}" class="w-full max-h-64 object-contain bg-black p-2 cursor-zoom-in" />
                      <figcaption class="p-3 text-xs text-slate-200 leading-relaxed">${esc(v.caption)}</figcaption>
                    </figure>
                  ` : '').join('')}
                </div>
              </div>
            ` : ''}
          `;
        } else if (activeProcTab === 'read') {
          const esrLines = mod.esr_chest_and_lines || {};
          bodyHtml = `
            ${subTabBar}
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-base font-bold text-slate-900 mb-3">Systematic Paediatric CXR Reading Checklist</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${(mod.reading_checklist || []).map((st, idx) => {
                  const isStr = typeof st === 'string';
                  return `
                    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex gap-3">
                      <span class="w-6 h-6 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
                      <div class="text-xs text-slate-700 leading-relaxed">${isStr ? esc(st) : `<div class="font-bold text-sm text-slate-900">${esc(st.step || '')}</div><p class="mt-0.5">${esc(st.detail || '')}</p>`}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-base font-bold text-slate-900 mb-3">Neonatal & PICU Lines, Tubes & Catheters — Exact Target Positions</h3>
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th class="p-2.5 font-semibold">Line / Tube</th>
                      <th class="p-2.5 font-semibold">Optimal Tip Position</th>
                      <th class="p-2.5 font-semibold">Danger / Malposition Signs</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${(mod.lines_table || []).map(r => `
                      <tr class="hover:bg-slate-50">
                        <td class="p-2.5 font-bold text-teal-800">${esc(r.line || r.device || '')}</td>
                        <td class="p-2.5 text-slate-800">${esc(r.target || r.optimal || '')}</td>
                        <td class="p-2.5 text-rose-700">${esc(r.pitfall || '')}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            ${esrLines.neonatal_lines_pearls ? `
              <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                <h3 class="text-base font-bold text-slate-900 mb-1">ESR 2025 Paediatric Chest, Lines & Emergency Signs</h3>
                <p class="text-xs text-slate-500 mb-3">High-yield pearls from European Society of Radiology Modern Radiology eBook (2025)</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                  ${esrLines.neonatal_lines_pearls.map(pt => `
                    <div class="p-4 rounded-xl bg-teal-50/50 border border-teal-100">
                      <div class="font-bold text-sm text-teal-950 mb-1">${esc(pt.title)}</div>
                      <p class="text-xs text-slate-700 leading-relaxed">${esc(pt.body)}</p>
                    </div>
                  `).join('')}
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  ${(esrLines.visuals || []).map(v => IMAGES[v.fig] ? `
                    <figure class="bg-slate-900 rounded-xl overflow-hidden border border-slate-700">
                      <img loading="lazy" src="${IMAGES[v.fig]}" alt="${esc(v.caption)}" data-zoom-img="${esc(v.fig)}" data-zoom-cap="${esc(v.caption)}" class="w-full h-48 object-contain bg-black p-2 cursor-zoom-in" />
                      <figcaption class="p-3 text-xs text-slate-200 leading-relaxed">${esc(v.caption)}</figcaption>
                    </figure>
                  ` : '').join('')}
                </div>
              </div>
            ` : ''}

            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-base font-bold text-slate-900 mb-3">Radiographic Nomenclature (How to Describe Findings in the Paediatric OSCE)</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${(mod.nomenclature || []).map(n => `
                  <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div class="font-bold text-sm text-slate-900">${esc(n.term || '')}</div>
                    <p class="text-xs text-slate-600 leading-relaxed mt-1">${esc(n.desc || n.meaning || '')}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        } else if (activeProcTab === 'pathology') {
          bodyHtml = `
            ${subTabBar}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${(mod.sa_patterns || []).map(pat => `
                <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
                  ${pat.fig && IMAGES[pat.fig] ? `<div class="bg-black p-2 flex justify-center"><img loading="lazy" src="${IMAGES[pat.fig]}" alt="${esc(pat.name || pat.title || '')}" data-zoom-img="${esc(pat.fig)}" data-zoom-cap="${esc(pat.name || pat.title || '')}" class="max-h-56 object-contain rounded cursor-zoom-in" /></div>` : ''}
                  <div class="p-4 flex-1 space-y-2">
                    <div class="flex items-center justify-between gap-2">
                      <h4 class="font-bold text-sm text-slate-900">${esc(pat.name || pat.title || '')}</h4>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800">${esc(pat.tag || 'High-Yield')}</span>
                    </div>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(pat.desc || pat.features || '')}</p>
                    ${pat.pearl ? `<div class="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950"><span class="font-bold">Exam Pearl:</span> ${esc(pat.pearl)}</div>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          `;
        } else if (activeProcTab === 'msk_abdo') {
          const ma = mod.msk_and_abdo || {};
          bodyHtml = `
            ${subTabBar}
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-base font-bold text-slate-900 mb-1">Paediatric Fractures, Growth Plates (SALTR) & Elbow CRITOE</h3>
              <p class="text-xs text-slate-500 mb-3">Miley Pediatric Radiology (2021) & ESR Modern Radiology eBook (2025)</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${(ma.fractures_and_salter_harris || []).map(item => `
                  <div class="p-4 rounded-xl bg-teal-50/50 border border-teal-100">
                    <div class="font-bold text-sm text-teal-950 mb-1">${esc(item.title)}</div>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(item.body)}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-base font-bold text-slate-900 mb-1">Hip, Spine, Bone Infection, NAT & Paediatric Bone Lesions</h3>
              <p class="text-xs text-slate-500 mb-3">DDH • Perthes • Osteomyelitis/Brodie • Scoliosis Red Flags • Child Abuse (CML) • LCH & 'Do Not Touch' Lesions</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${(ma.hip_spine_infection_tumours || []).map(item => `
                  <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div class="font-bold text-sm text-slate-900 mb-1">${esc(item.title)}</div>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(item.body)}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-base font-bold text-slate-900 mb-1">Paediatric Abdominal X-Ray, Neonatal GI Obstruction & Tumours</h3>
              <p class="text-xs text-slate-500 mb-3">ESR Modern Radiology eBook (2025): Double/Triple Bubble • Malrotation • HPS • Intussusception • CAKUT • Neuroblastoma vs Wilms</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${(ma.paediatric_abdomen || []).map(item => `
                  <div class="p-4 rounded-xl bg-amber-50/60 border border-amber-200">
                    <div class="font-bold text-sm text-amber-950 mb-1">${esc(item.title)}</div>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(item.body)}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 class="text-base font-bold text-slate-900 mb-3">Key MSK & Abdominal Reference Radiographs</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                ${(ma.visuals || []).map(v => IMAGES[v.fig] ? `
                  <figure class="bg-slate-900 rounded-xl overflow-hidden border border-slate-700 flex flex-col">
                    <img loading="lazy" src="${IMAGES[v.fig]}" alt="${esc(v.caption)}" data-zoom-img="${esc(v.fig)}" data-zoom-cap="${esc(v.caption)}" class="w-full h-52 object-contain bg-black p-2 cursor-zoom-in" />
                    <figcaption class="p-3 text-xs text-slate-200 leading-relaxed flex-1">${esc(v.caption)}</figcaption>
                  </figure>
                ` : '').join('')}
              </div>
            </div>
          `;
        } else {
          const answeredCount = (mod.quiz || []).filter(q => state.procQuizAnswers[q.id] !== undefined).length;
          const correctCount = (mod.quiz || []).filter(q => state.procQuizAnswers[q.id] === q.correct).length;
          bodyHtml = `
            ${subTabBar}
            <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 class="font-bold text-slate-900 text-sm">Interactive Paediatric X-Ray & Radiology Spot-Diagnosis Quiz (${(mod.quiz || []).length} Cases)</h3>
                <p class="text-xs text-slate-500">Covers Kashiram CXR + Brody 5-Child Diagnostic Test + ESR 2025 Chest/GI/NAT + Miley MSK/Salter-Harris/SCFE/Scoliosis</p>
              </div>
              <div class="flex items-center gap-3">
                <span class="text-xs font-bold px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 border border-teal-200">Score: ${correctCount}/${answeredCount} answered</span>
                ${answeredCount > 0 ? `<button type="button" data-reset-proc-quiz="${mod.id}" class="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 min-h-[44px]">Reset Quiz</button>` : ''}
              </div>
            </div>
            <div class="space-y-4">
              ${(mod.quiz || []).map((q, qi) => {
                const userAns = state.procQuizAnswers[q.id];
                const isAnswered = userAns !== undefined;
                const imgSrc = q.fig ? IMAGES[q.fig] : null;
                const qText = q.prompt || q.stem || '';
                const qTitle = q.title || `Paediatric CXR Case ${qi + 1}`;
                return `
                  <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                    <div class="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                      <span class="font-bold text-xs sm:text-sm text-slate-900">Case ${qi + 1}: ${esc(qTitle)}</span>
                      ${isAnswered ? (userAns === q.correct ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">Correct</span>' : '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800">Review Explanation</span>') : '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-200 text-slate-700">Unanswered</span>'}
                    </div>
                    <div class="p-4 grid grid-cols-1 ${imgSrc ? 'lg:grid-cols-12' : ''} gap-4 items-start">
                      ${imgSrc ? `<div class="lg:col-span-5 bg-black rounded-xl p-2 flex items-center justify-center"><img loading="lazy" src="${imgSrc}" alt="${esc(qTitle)}" data-zoom-img="${esc(q.fig)}" data-zoom-cap="${esc(qTitle)}" class="max-h-72 w-full object-contain rounded cursor-zoom-in" /></div>` : ''}
                      <div class="${imgSrc ? 'lg:col-span-7' : ''} space-y-3">
                        <p class="text-sm font-medium text-slate-800 leading-relaxed">${esc(qText)}</p>
                        <div class="space-y-2">
                          ${(q.options || []).map((opt, oi) => {
                            let cls = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                            if (isAnswered) {
                              if (oi === q.correct) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                              else if (oi === userAns) cls = 'border-rose-400 bg-rose-50 text-rose-950';
                              else cls = 'border-slate-200 bg-slate-50/50 text-slate-400';
                            }
                            return `<button type="button" data-proc-quiz-qid="${q.id}" data-proc-quiz-opt="${oi}" class="w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition ${cls}"><span class="font-bold mr-1.5">${String.fromCharCode(65 + oi)}.</span>${esc(opt)}</button>`;
                          }).join('')}
                        </div>
                        ${isAnswered ? `<div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 space-y-1"><div class="font-bold">Examiner Breakdown:</div><p class="leading-relaxed">${esc(q.explanation || '')}</p><div class="text-[11px] text-teal-700 pt-1">Source: ${esc(q.source || '')}</div></div>` : ''}
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }
      } else if (mod.id === 'bedside-procedures') {
        const procs = mod.procedures || [];
        const logMap = state.procLogbook || {};
        const loggedCount = procs.filter(p => logMap[p.id]).length;
        const cats = ['all', ...Array.from(new Set(procs.map(p => p.category)))];
        const q = (procBookQuery || '').trim().toLowerCase();
        const filtered = procs.filter(p => {
          if (procBookCat !== 'all' && p.category !== procBookCat) return false;
          if (q && !(p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || (p.summary || '').toLowerCase().includes(q))) return false;
          return true;
        });

        // Return standalone clean 50 Procedures view immediately (zero coupled imaging/X-ray/echo chrome!)
        return `
          <div class="space-y-4">
            <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 class="text-lg font-extrabold text-slate-900">50 Paediatric Procedures</h2>
                  <p class="text-xs text-slate-500">Tap any procedure below to expand full step-by-step instructions in place • ${loggedCount}/${procs.length} logged competent</p>
                </div>
                <div class="flex items-center gap-1.5">
                  <button type="button" onclick="document.querySelectorAll('#v41ProcList details').forEach(d=>d.open=true)" class="px-2.5 py-1.5 min-h-[38px] rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold">Expand All</button>
                  <button type="button" onclick="document.querySelectorAll('#v41ProcList details').forEach(d=>d.open=false)" class="px-2.5 py-1.5 min-h-[38px] rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold">Collapse All</button>
                </div>
              </div>
              <input id="procBookSearch" type="search" value="${esc(procBookQuery)}" placeholder="Search 50 procedures (e.g. LP, UVC, IO, ICD, catheter, intubation)..." class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-300 text-sm" />
              <div class="flex flex-wrap gap-1.5">
                ${cats.map(c => `
                  <button type="button" data-proc-cat="${esc(c)}" class="px-3 py-1.5 min-h-[38px] rounded-lg text-xs font-semibold border transition ${procBookCat === c ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">
                    ${c === 'all' ? `All (${procs.length})` : esc(c)}
                  </button>
                `).join('')}
              </div>
            </div>

            <div id="v41ProcList" class="space-y-2">
              ${filtered.length ? filtered.map(p => {
                const isDone = !!logMap[p.id];
                return `
                  <details class="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                    <summary class="px-4 py-3 cursor-pointer select-none min-h-[52px] flex items-center justify-between gap-3 hover:bg-slate-50 transition">
                      <div class="flex items-center gap-2.5 min-w-0">
                        <span class="w-7 h-7 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 flex items-center justify-center text-xs font-extrabold shrink-0">${p.sheet_num}</span>
                        <div class="min-w-0">
                          <div class="text-sm font-extrabold text-slate-900 leading-snug break-words">${esc(p.title)}</div>
                          <div class="text-[11px] font-medium text-slate-500 leading-snug">${esc(p.category)}</div>
                        </div>
                      </div>
                      <div class="flex items-center gap-2 shrink-0">
                        ${isDone ? '<span class="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">✓ Logged</span>' : ''}
                        <span class="text-xs font-extrabold text-teal-700">▾</span>
                      </div>
                    </summary>
                    <div class="px-4 pb-4 pt-3 border-t border-slate-100 space-y-3 bg-slate-50/40">
                      <div class="flex justify-end">
                        <button type="button" data-proc-log="${p.id}" class="px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-bold transition ${isDone ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-slate-900 text-white hover:bg-slate-800'}">
                          ${isDone ? '✓ Competency Logged' : 'Mark Logbook Competent'}
                        </button>
                      </div>
                      <div class="space-y-3">
                        ${(p.sections || []).map(sec => {
                          const hU = (sec.heading || '').toUpperCase();
                          let boxCls = 'bg-white border-slate-200';
                          let badgeCls = 'text-teal-800';
                          if (hU.includes('HOW TO')) { boxCls = 'bg-teal-50/40 border-teal-200'; badgeCls = 'text-teal-900'; }
                          else if (hU.includes('MISHAP') || hU.includes('COMPLICATION')) { boxCls = 'bg-rose-50/40 border-rose-200'; badgeCls = 'text-rose-900'; }
                          else if (hU.includes('NEONATAL VS OLDER')) { boxCls = 'bg-indigo-50/40 border-indigo-200'; badgeCls = 'text-indigo-900'; }
                          else if (hU.includes('PEARL')) { boxCls = 'bg-amber-50/50 border-amber-200'; badgeCls = 'text-amber-900'; }
                          return `
                            <div class="p-4 rounded-xl border ${boxCls} space-y-2 shadow-sm">
                              <div class="text-xs font-extrabold uppercase tracking-wider ${badgeCls} pb-1 border-b border-slate-200/70">${esc(sec.heading)}</div>
                              ${formatStudyNotes(sec.body)}
                            </div>
                          `;
                        }).join('')}
                      </div>
                    </div>
                  </details>
                `;
              }).join('') : `<div class="p-6 bg-white rounded-xl border border-slate-200 text-sm text-slate-500 text-center">No procedures match "${esc(procBookQuery)}".</div>`}
            </div>
          </div>
        `;
      } else if (mod.id === 'echocardiography') {
        const subTabs = [
          { id: 'perform', label: '1. Setup, Orientation & Windows', icon: 'sliders' },
          { id: 'read', label: '2. Segmental Protocol & Atlas', icon: 'activity' },
          { id: 'pathology', label: '3. Function, Valves & Criticals', icon: 'eye' },
          { id: 'quiz', label: `4. Echo MCQs (${mod.quiz.length})`, icon: 'check-circle-2' }
        ];
        const subTabBar = `
          <div class="flex flex-wrap gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
            ${subTabs.map(t => `
              <button type="button" data-proc-tab="${t.id}" class="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${activeProcTab === t.id ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-100'}">
                <i data-lucide="${t.icon}" class="w-4 h-4 shrink-0"></i><span>${t.label}</span>
              </button>
            `).join('')}
          </div>
        `;

        if (activeProcTab === 'perform') {
          const sw = mod.setup_and_windows;
          bodyHtml = `
            ${subTabBar}
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="font-bold text-base text-slate-900">Why Paediatric TTE Differs From Adult TTE (ASE 2024 Key Rules)</h3>
              <ul class="space-y-2 text-xs text-slate-700">
                ${sw.key_pediatric_differences.map(d => `<li class="p-3 rounded-lg bg-teal-50/70 border border-teal-100 text-teal-950">${esc(d)}</li>`).join('')}
              </ul>
            </div>
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="font-bold text-base text-slate-900">Acoustic Windows &amp; Patient Positioning</h3>
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left border-collapse">
                  <thead><tr class="bg-slate-100 text-slate-700"><th class="p-2.5 font-bold">Window</th><th class="p-2.5 font-bold">Positioning</th><th class="p-2.5 font-bold">Primary Diagnostic Utility</th></tr></thead>
                  <tbody class="divide-y divide-slate-200">
                    ${sw.positioning.map(p => `<tr><td class="p-2.5 font-bold text-slate-900">${esc(p.window)}</td><td class="p-2.5 text-teal-800 font-medium">${esc(p.pos)}</td><td class="p-2.5 text-slate-700">${esc(p.utility)}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950"><strong>Agitated Saline ('Bubble') Study &amp; UEAs:</strong> ${esc(sw.bubble_study)}</div>
            </div>
          `;
        } else if (activeProcTab === 'read') {
          const doneCount = mod.segmental_checklist.filter((_, idx) => state.procChecklist && state.procChecklist['echo-' + idx]).length;
          const pctDone = Math.round((doneCount / mod.segmental_checklist.length) * 100);
          bodyHtml = `
            ${subTabBar}
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="font-bold text-base text-slate-900">ACPC Segmental Pediatric TTE Checklist (Table 10)</h3>
                <div class="flex items-center gap-3">
                  <span class="text-xs font-bold text-teal-700">${doneCount}/${mod.segmental_checklist.length} (${pctDone}%)</span>
                  <button type="button" id="procResetCheckBtn" class="text-xs px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 min-h-[44px]">Reset</button>
                </div>
              </div>
              <div class="space-y-2">
                ${mod.segmental_checklist.map((step, idx) => {
                  const key = 'echo-' + idx;
                  const checked = !!(state.procChecklist && state.procChecklist[key]);
                  return `<label class="flex items-start gap-3 p-3 rounded-lg border ${checked ? 'bg-emerald-50/70 border-emerald-200' : 'bg-white border-slate-200 hover:bg-slate-50'} cursor-pointer"><input type="checkbox" data-proc-check="${key}" ${checked ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded accent-teal-700 shrink-0" /><span class="text-xs sm:text-sm ${checked ? 'line-through text-slate-500' : 'text-slate-800'}">${esc(step)}</span></label>`;
                }).join('')}
              </div>
            </div>

            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="font-bold text-base text-slate-900">ASE 2024 Standard Pediatric Views &amp; Doppler Reference Atlas</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${mod.reference_gallery.map(g => `
                  <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div class="font-bold text-xs text-slate-900">${esc(g.title)}</div>
                    ${imgTag(g.fig, g.cap, 'w-full rounded-lg border border-slate-200 bg-black object-contain max-h-60 cursor-zoom-in')}
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        } else if (activeProcTab === 'pathology') {
          bodyHtml = `
            ${subTabBar}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${mod.function_and_critical.quant_highlights.map(q => `
                <div class="bg-white rounded-xl border ${q.topic.includes('Critical') ? 'border-rose-300 bg-rose-50/40' : 'border-slate-200'} p-5 shadow-sm space-y-2">
                  <h4 class="font-bold text-sm ${q.topic.includes('Critical') ? 'text-rose-900' : 'text-teal-900'}">${esc(q.topic)}</h4>
                  <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${esc(q.detail)}</p>
                </div>
              `).join('')}
            </div>
          `;
        } else if (activeProcTab === 'quiz') {
          const qs = mod.quiz || [];
          const ansMap = state.procQuizAnswers || {};
          const attempted = qs.filter(q => ansMap[q.id] !== undefined).length;
          const correct = qs.filter(q => ansMap[q.id] === q.correct).length;
          bodyHtml = `
            ${subTabBar}
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex items-center justify-between flex-wrap gap-3">
              <div>
                <h3 class="font-bold text-base text-slate-900">Paediatric Echocardiography Registrar MCQs (ASE 2024)</h3>
                <p class="text-xs text-slate-500">Also added to your main Cardiology MCQ Bank &amp; Mock Exams.</p>
              </div>
              <div class="flex items-center gap-3">
                <span class="px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold">Score: ${correct}/${attempted} (${attempted ? Math.round((correct/attempted)*100) : 0}%)</span>
                <button type="button" id="procQuizResetBtn" class="text-xs px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium min-h-[44px]">Reset Quiz</button>
              </div>
            </div>
            <div class="space-y-5">
              ${qs.map((q, qi) => {
                const chosen = ansMap[q.id];
                const isAnswered = chosen !== undefined;
                const isRight = chosen === q.correct;
                const src = IMAGES[q.fig] || '';
                return `
                  <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">Echo Q${qi + 1} of ${qs.length}</span>
                      ${isAnswered ? `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${isRight ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${isRight ? 'Correct' : 'Review'}</span>` : ''}
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
                      <div>${src ? `<img loading="lazy" src="${src}" alt="Echo Case ${qi + 1}" data-zoom-img="${esc(q.fig)}" data-zoom-cap="${esc(isAnswered ? q.source : 'Echo Reference Figure ' + (qi + 1))}" class="w-full rounded-xl border border-slate-200 bg-black object-contain max-h-64 cursor-zoom-in" />` : ''}</div>
                      <div class="space-y-3">
                        <p class="text-sm font-semibold text-slate-900 leading-snug">${esc(q.prompt)}</p>
                        <div class="space-y-2">
                          ${q.options.map((opt, oi) => {
                            let cls = 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800';
                            if (isAnswered) {
                              if (oi === q.correct) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                              else if (oi === chosen) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                              else cls = 'bg-slate-50 border-slate-200 text-slate-500';
                            }
                            return `<button type="button" data-proc-quiz-qid="${q.id}" data-proc-quiz-opt="${oi}" class="w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition ${cls}"><span class="font-bold mr-1.5">${String.fromCharCode(65 + oi)}.</span>${esc(opt)}</button>`;
                          }).join('')}
                        </div>
                        ${isAnswered ? `<div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 space-y-1"><div class="font-bold">Examiner Breakdown:</div><p class="leading-relaxed">${esc(q.explanation)}</p><div class="text-[11px] text-teal-700 pt-1">Source: ${esc(q.source)}</div></div>` : ''}
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }
      } else {
        // Active Cranial Ultrasound module
        const subTabs = [
          { id: 'perform', label: '1. How To Perform', icon: 'sliders' },
          { id: 'read', label: '2. How To Read & RI Calc', icon: 'activity' },
          { id: 'pathology', label: '3. What To Look For', icon: 'eye' },
          { id: 'quiz', label: `4. Spot the Finding (${mod.image_quiz.length})`, icon: 'check-circle-2' }
        ];

        const subTabBar = `
          <div class="flex flex-wrap gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
            ${subTabs.map(t => `
              <button type="button" data-proc-tab="${t.id}" class="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${activeProcTab === t.id ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-100'}">
                <i data-lucide="${t.icon}" class="w-4 h-4 shrink-0"></i><span>${t.label}</span>
              </button>
            `).join('')}
          </div>
        `;

        if (activeProcTab === 'perform') {
          const hp = mod.how_to_perform;
          const activeProbe = hp.transducers.find(p => p.id === activeProcProbe) || hp.transducers[0];
          const doneCount = hp.bedside_checklist.filter((_, idx) => state.procChecklist && state.procChecklist['cus-' + idx]).length;
          const pctDone = Math.round((doneCount / hp.bedside_checklist.length) * 100);

          bodyHtml = `
            ${subTabBar}
            <!-- Screening Schedule -->
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="font-bold text-base text-slate-900">When To Scan: Screening &amp; Surveillance Protocol</h3>
                <span class="text-xs px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 font-semibold">Zero Contraindications • Bedside</span>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                ${hp.screening_schedule.map(s => `
                  <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div class="text-xs font-bold uppercase tracking-wide text-teal-800">${esc(s.group)}</div>
                    <div class="text-sm font-bold text-slate-900">${esc(s.timing)}</div>
                    <p class="text-xs text-slate-600 leading-relaxed">${esc(s.rationale)}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Interactive Transducer Selector -->
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <h3 class="font-bold text-base text-slate-900">Interactive Probe &amp; Mode Selector</h3>
              <div class="flex flex-wrap gap-2">
                ${hp.transducers.map(p => `
                  <button type="button" data-proc-probe="${p.id}" class="px-3 py-2 rounded-lg text-xs font-semibold border transition ${activeProbe.id === p.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">
                    ${esc(p.name)}
                  </button>
                `).join('')}
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start pt-1">
                <div class="space-y-3 text-sm">
                  <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-100">
                    <div class="text-xs font-bold uppercase text-teal-800 mb-1">Best For</div>
                    <div class="text-slate-900 font-medium">${esc(activeProbe.best_for)}</div>
                  </div>
                  <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div class="text-xs font-bold uppercase text-slate-600 mb-1">How To Optimise</div>
                    <div class="text-slate-700 text-xs leading-relaxed">${esc(activeProbe.how_to)}</div>
                  </div>
                  <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
                    <div class="text-xs font-bold uppercase text-amber-800 mb-1">Key Limitation / Pitfall</div>
                    <div class="text-amber-950 text-xs leading-relaxed">${esc(activeProbe.limitation)}</div>
                  </div>
                </div>
                <div>${imgTag(activeProbe.fig, activeProbe.fig_caption)}</div>
              </div>
            </div>

            <!-- Acoustic Windows -->
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <h3 class="font-bold text-base text-slate-900">Acoustic Windows &amp; Sweep Technique</h3>
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
                <div class="space-y-3">
                  ${hp.acoustic_windows.map(w => `
                    <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2 text-xs">
                      <div class="font-bold text-sm text-slate-900">${esc(w.name)}</div>
                      <div><span class="font-semibold text-slate-700">Landmark:</span> ${esc(w.location)}</div>
                      <div><span class="font-semibold text-slate-700">Coronal Sweep:</span> ${esc(w.coronal_sweep)}</div>
                      <div><span class="font-semibold text-slate-700">Sagittal / Axial:</span> ${esc(w.sagittal_sweep)}</div>
                      <div class="p-2.5 rounded-lg bg-teal-50 text-teal-900 border border-teal-100"><span class="font-bold">Registrar Pearl:</span> ${esc(w.pro_tip)}</div>
                    </div>
                  `).join('')}
                </div>
                <div>${imgTag(hp.windows_fig, hp.windows_fig_caption, 'w-full rounded-lg border border-slate-200 bg-white object-contain max-h-96 cursor-zoom-in')}</div>
              </div>
            </div>

            <!-- Interactive Bedside Scanning Checklist -->
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 class="font-bold text-base text-slate-900">Interactive Bedside Scanning Checklist</h3>
                  <p class="text-xs text-slate-500">Tick each step as you practise or perform a complete scan (saved locally).</p>
                </div>
                <div class="flex items-center gap-3">
                  <span class="text-xs font-bold text-teal-700">${doneCount}/${hp.bedside_checklist.length} (${pctDone}%)</span>
                  <button type="button" id="procResetCheckBtn" class="text-xs px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 min-h-[44px]">Reset</button>
                </div>
              </div>
              <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-teal-600 transition-all" style="width:${pctDone}%"></div></div>
              <div class="space-y-2 pt-1">
                ${hp.bedside_checklist.map((step, idx) => {
                  const key = 'cus-' + idx;
                  const checked = !!(state.procChecklist && state.procChecklist[key]);
                  return `
                    <label class="flex items-start gap-3 p-3 rounded-lg border ${checked ? 'bg-emerald-50/70 border-emerald-200' : 'bg-white border-slate-200 hover:bg-slate-50'} cursor-pointer transition">
                      <input type="checkbox" data-proc-check="${key}" ${checked ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded accent-teal-700 shrink-0" />
                      <span class="text-xs sm:text-sm ${checked ? 'line-through text-slate-500' : 'text-slate-800'}"><strong class="text-slate-900">Step ${idx + 1}:</strong> ${esc(step)}</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        } else if (activeProcTab === 'read') {
          const hr = mod.how_to_read;
          const psvVal = parseFloat(riCalc.psv);
          const edvVal = parseFloat(riCalc.edv);
          const validRi = !isNaN(psvVal) && psvVal > 0 && !isNaN(edvVal);
          const riNum = validRi ? ((psvVal - edvVal) / psvVal) : null;
          const riStr = riNum !== null ? riNum.toFixed(2) : '—';

          let riBadge = 'bg-slate-100 text-slate-700';
          let riHeadline = 'Enter PSV and EDV to compute ACA Resistive Index';
          let riDetail = '';
          if (riNum !== null) {
            const norms = {
              preterm: [0.70, 0.85, 'Preterm normal: 0.70–0.80 (<0.85)'],
              term: [0.65, 0.75, 'Term newborn normal: 0.70–0.75'],
              yr1: [0.55, 0.65, '1-year-old normal: ~0.60'],
              gt2: [0.45, 0.60, '>2 years normal: 0.45–0.60']
            }[riCalc.age] || [0.70, 0.75, 'Term normal: 0.70–0.75'];

            if (riNum < 0.55 && (riCalc.age === 'preterm' || riCalc.age === 'term')) {
              riBadge = 'bg-rose-100 text-rose-800';
              riHeadline = `Markedly Low RI (${riStr}) — Acute Vasodilation / HII Alert`;
              riDetail = `Below 0.55 in a neonate (${norms[2]}). In the first 24–72 hours following HII, ACA RI <0.55 correlates with poor neurodevelopmental prognosis.`;
            } else if (riNum < norms[0]) {
              riBadge = 'bg-amber-100 text-amber-800';
              riHeadline = `Low RI (${riStr}) — Increased End-Diastolic Flow`;
              riDetail = `Below expected age range (${norms[2]}). Consider cerebral vasodilation (acute hypoxia/ischaemia or hypercapnia).`;
            } else if (riNum > norms[1]) {
              riBadge = 'bg-rose-100 text-rose-800';
              riHeadline = `Elevated RI (${riStr}) — Check ICP vs PDA!`;
              riDetail = `Above expected age range (${norms[2]}). ${edvVal <= 0 ? 'Absent/reversed diastolic flow detected! ' : ''}Differentiate raised ICP (check ventricular dilation & fontanel compression) from haemodynamically significant PDA (normal ventricles + extracardiac L→R diastolic steal).`;
            } else {
              riBadge = 'bg-emerald-100 text-emerald-800';
              riHeadline = `Normal Resting ACA RI (${riStr})`;
              riDetail = `Within expected baseline (${norms[2]}). Note: in ventriculomegaly, a normal resting RI does not exclude raised ICP — add the anterior fontanel compression test.`;
            }
          }

          let compFeedback = '';
          const cRi = (window.HUB_CALC && window.HUB_CALC.safeNum) ? window.HUB_CALC.safeNum(riCalc.compRi) : parseFloat(String(riCalc.compRi||'').replace(',', '.'));
          const cSec = (window.HUB_CALC && window.HUB_CALC.safeNum) ? window.HUB_CALC.safeNum(riCalc.compSec) : parseFloat(String(riCalc.compSec||'').replace(',', '.'));
          if (riNum !== null && riNum > 0 && !isNaN(cRi) && cRi > 0) {
            const pctJump = Math.round(((cRi - riNum) / riNum) * 100);
            const abnormal = pctJump > 45 || (!isNaN(cSec) && cSec > 5);
            compFeedback = `
              <div class="p-3 rounded-lg border text-xs ${abnormal ? 'bg-rose-50 border-rose-200 text-rose-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}">
                <strong>Fontanel Compression Test:</strong> RI changed by <strong>${pctJump >= 0 ? '+' : ''}${pctJump}%</strong>${!isNaN(cSec) ? ` (elevated for ${cSec}s)` : ''}.
                ${abnormal ? 'Suggestive of <strong>baseline elevated ICP / impaired autoregulation</strong> (>45% rise or sustained >5s) — predicts benefit from ventricular shunting (precedes clinical signs by days–weeks).' : 'Consistent with <strong>intact cerebral autoregulation</strong> (normalises within 5 seconds).'}
              </div>
            `;
          }

          bodyHtml = `
            ${subTabBar}
            <!-- Interactive ACA Resistive Index Calculator -->
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 class="font-bold text-base text-slate-900">Interactive ACA Resistive Index (RI) &amp; Compression Interpreter</h3>
                  <p class="text-xs text-slate-500">Formula: <code class="bg-slate-100 px-1.5 py-0.5 rounded">RI = (PSV − EDV) / PSV</code> (sampled along genu of corpus callosum in midline sagittal view)</p>
                </div>
                <div class="flex flex-wrap gap-1.5 text-[11px]">
                  <button type="button" data-ri-preset="preterm" class="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 font-medium min-h-[44px]">Preterm Normal</button>
                  <button type="button" data-ri-preset="hii" class="px-2 py-1 rounded bg-amber-100 hover:bg-amber-200 text-amber-900 font-medium min-h-[44px]">Acute HII</button>
                  <button type="button" data-ri-preset="icp" class="px-2 py-1 rounded bg-rose-100 hover:bg-rose-200 text-rose-900 font-medium min-h-[44px]">Raised ICP</button>
                  <button type="button" data-ri-preset="pda" class="px-2 py-1 rounded bg-purple-100 hover:bg-purple-200 text-purple-900 font-medium min-h-[44px]">PDA Pitfall</button>
                </div>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                <label class="space-y-1">
                  <span class="font-semibold text-slate-700">Patient Age</span>
                  <select id="riAge" class="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white">
                    <option value="preterm" ${riCalc.age === 'preterm' ? 'selected' : ''}>Preterm (&lt;37w)</option>
                    <option value="term" ${riCalc.age === 'term' ? 'selected' : ''}>Term Newborn</option>
                    <option value="yr1" ${riCalc.age === 'yr1' ? 'selected' : ''}>Infant (1 year)</option>
                    <option value="gt2" ${riCalc.age === 'gt2' ? 'selected' : ''}>Child (&gt;2 years)</option>
                  </select>
                </label>
                <label class="space-y-1">
                  <span class="font-semibold text-slate-700">PSV (cm/s)</span>
                  <input id="riPsv" type="text" inputmode="decimal" step="0.1" value="${esc(riCalc.psv)}" class="w-full px-2.5 py-2 rounded-lg border border-slate-300" />
                </label>
                <label class="space-y-1">
                  <span class="font-semibold text-slate-700">EDV (cm/s)</span>
                  <input id="riEdv" type="text" inputmode="decimal" step="0.1" value="${esc(riCalc.edv)}" class="w-full px-2.5 py-2 rounded-lg border border-slate-300" />
                </label>
                <label class="space-y-1">
                  <span class="font-semibold text-slate-700">Compression RI (opt)</span>
                  <input id="riComp" type="text" inputmode="decimal" step="0.01" placeholder="e.g. 0.91" value="${esc(riCalc.compRi)}" class="w-full px-2.5 py-2 rounded-lg border border-slate-300" />
                </label>
                <label class="space-y-1">
                  <span class="font-semibold text-slate-700">Duration &gt;5s? (sec)</span>
                  <input id="riSec" type="text" inputmode="decimal" step="1" placeholder="e.g. 10" value="${esc(riCalc.compSec)}" class="w-full px-2.5 py-2 rounded-lg border border-slate-300" />
                </label>
              </div>
              <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div class="flex items-center justify-between flex-wrap gap-2">
                  <span class="px-2.5 py-1 rounded-full text-xs font-bold ${riBadge}">${esc(riHeadline)}</span>
                  <span class="text-lg font-extrabold font-mono text-slate-900">RI = ${riStr}</span>
                </div>
                <p class="text-xs text-slate-700 leading-relaxed">${esc(riDetail)}</p>
                ${compFeedback}
              </div>

              <!-- Age Norms Table -->
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-100 text-slate-700">
                      <th class="p-2.5 font-bold rounded-tl-lg">Age Group</th>
                      <th class="p-2.5 font-bold">Normal ACA RI</th>
                      <th class="p-2.5 font-bold rounded-tr-lg">Physiologic Note (Riedesel 2018)</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200">
                    ${hr.doppler_norms.map(n => `
                      <tr>
                        <td class="p-2.5 font-semibold text-slate-900">${esc(n.age)}</td>
                        <td class="p-2.5 font-mono font-bold text-teal-800">${esc(n.ri_range)}</td>
                        <td class="p-2.5 text-slate-600">${esc(n.notes)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- 7-Step Systematic Reading Framework -->
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="font-bold text-base text-slate-900">Systematic 7-Point CUS Reading Framework</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${hr.systematic_steps.map(s => `
                  <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
                    <div class="flex items-center gap-2">
                      <span class="w-6 h-6 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0">${s.step}</span>
                      <h4 class="font-bold text-sm text-slate-900">${esc(s.title)}</h4>
                    </div>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(s.what_to_check)}</p>
                    <div class="text-[11px] p-2 rounded-lg bg-rose-50 border border-rose-100 text-rose-900"><strong>Red Flag:</strong> ${esc(s.red_flag)}</div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Ventricular Measurement Guide & Normal Reference Gallery -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h3 class="font-bold text-base text-slate-900">How To Measure Ventricles (Foramen of Monro)</h3>
                ${imgTag(hr.measurement_fig, hr.measurement_caption)}
              </div>
              <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h3 class="font-bold text-base text-slate-900">Key Doppler Patterns &amp; Pitfalls</h3>
                <div class="space-y-2.5">
                  ${hr.doppler_patterns.map(dp => `
                    <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1">
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-bold text-slate-900">${esc(dp.pattern)}</span>
                        <button type="button" data-zoom-img="${esc(dp.fig)}" data-zoom-cap="${esc(dp.pattern + ' — ' + dp.clinical)}" class="text-teal-700 hover:underline font-semibold shrink-0">View Scan</button>
                      </div>
                      <div class="text-slate-600"><em>Mechanism:</em> ${esc(dp.mechanism)}</div>
                      <div class="text-slate-800">${esc(dp.clinical)}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="font-bold text-base text-slate-900">Normal Anatomy &amp; Baseline Doppler Reference Atlas</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                ${hr.normal_gallery.map(g => `
                  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div class="font-bold text-xs text-slate-900">${esc(g.title)}</div>
                    ${imgTag(g.fig, g.caption, 'w-full rounded-lg border border-slate-200 bg-black object-contain max-h-56 cursor-zoom-in')}
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        } else if (activeProcTab === 'pathology') {
          const paths = mod.what_to_look_for;
          const p = paths.find(x => x.id === activeProcPathology) || paths[0];
          const bTotal = (bassanCalc.extent || 0) + (bassanCalc.lat || 0) + (bassanCalc.shift || 0);

          bodyHtml = `
            ${subTabBar}
            <!-- Pathology Selector Pills -->
            <div class="flex flex-wrap gap-2">
              ${paths.map(item => `
                <button type="button" data-proc-path="${item.id}" class="px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${p.id === item.id ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">
                  ${esc(item.title.split('(')[0].trim())}
                </button>
              `).join('')}
            </div>

            <!-- Selected Pathology Deep-Dive -->
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-5">
              <div class="flex items-start justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
                <div>
                  <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full ${p.badge_color} mb-1.5">${esc(p.badge)}</span>
                  <h3 class="text-lg font-extrabold text-slate-900">${esc(p.title)}</h3>
                </div>
              </div>

              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <strong class="text-slate-900">Pathophysiology &amp; Clinical Context:</strong> ${esc(p.key_biology)}
              </div>

              <!-- Grades / Subtypes with Zoomable Scans -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${p.grades.map(g => `
                  <div class="p-4 rounded-xl border border-slate-200 bg-white space-y-2.5 flex flex-col justify-between">
                    <div class="space-y-1.5">
                      <div class="font-bold text-sm text-teal-900">${esc(g.grade)}</div>
                      <p class="text-xs text-slate-700 leading-relaxed"><strong>What to look for:</strong> ${esc(g.criteria)}</p>
                      <p class="text-xs text-slate-600"><strong>Prognosis / Action:</strong> ${esc(g.prognosis)}</p>
                    </div>
                    ${imgTag(g.fig, g.grade + ' — ' + p.title, 'w-full rounded-lg border border-slate-200 bg-black object-contain max-h-56 cursor-zoom-in')}
                  </div>
                `).join('')}
              </div>

              ${p.has_bassan_calc ? `
                <!-- Interactive Bassan PVHI Severity Score Calculator -->
                <div class="p-5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-3">
                  <div class="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h4 class="font-bold text-sm text-teal-950">Interactive Bassan PVHI Severity Score (0–3)</h4>
                      <p class="text-xs text-teal-800">Divides the sagittal hemisphere into 5 territories (involved = internal echogenicity ≥5 mm).</p>
                    </div>
                    <span class="px-3 py-1 rounded-full font-extrabold text-sm ${bTotal === 0 ? 'bg-emerald-100 text-emerald-900' : bTotal === 1 ? 'bg-amber-100 text-amber-900' : 'bg-rose-100 text-rose-900'}">
                      Total Score: ${bTotal} / 3
                    </span>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div class="p-3 rounded-lg bg-white border border-teal-100 space-y-1.5">
                      <div class="font-bold text-slate-900">1. Extent of Injury</div>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="bassanExtent" data-bassan="extent" value="0" ${bassanCalc.extent === 0 ? 'checked' : ''} /> Localized (1 territory) — 0</label>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="bassanExtent" data-bassan="extent" value="1" ${bassanCalc.extent === 1 ? 'checked' : ''} /> Extensive (≥2 territories) — 1</label>
                    </div>
                    <div class="p-3 rounded-lg bg-white border border-teal-100 space-y-1.5">
                      <div class="font-bold text-slate-900">2. Laterality</div>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="bassanLat" data-bassan="lat" value="0" ${bassanCalc.lat === 0 ? 'checked' : ''} /> Unilateral — 0</label>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="bassanLat" data-bassan="lat" value="1" ${bassanCalc.lat === 1 ? 'checked' : ''} /> Bilateral — 1</label>
                    </div>
                    <div class="p-3 rounded-lg bg-white border border-teal-100 space-y-1.5">
                      <div class="font-bold text-slate-900">3. Midline Shift (Coronal)</div>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="bassanShift" data-bassan="shift" value="0" ${bassanCalc.shift === 0 ? 'checked' : ''} /> Absent — 0</label>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="bassanShift" data-bassan="shift" value="1" ${bassanCalc.shift === 1 ? 'checked' : ''} /> Present — 1</label>
                    </div>
                  </div>
                  <p class="text-xs text-teal-950 font-medium">
                    ${bTotal === 0 ? 'Score 0/3: Localized, unilateral PVHI without midline shift — lower relative severity within Grade 4 PVHI, still requires serial CUS and neurodevelopmental follow-up.' : bTotal === 1 ? 'Score 1/3: Moderate PVHI severity — increased risk of adverse long-term motor/cognitive outcome.' : 'Score ' + bTotal + '/3: High PVHI severity — Bassan et al. showed higher total scores strongly correlate with poorer long-term neurodevelopmental outcomes.'}
                  </p>
                </div>
              ` : ''}

              ${p.extra_figs && p.extra_figs.length ? `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  ${p.extra_figs.map(ef => `
                    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <div class="font-bold text-xs text-slate-900">${esc(ef.title)}</div>
                      ${imgTag(ef.fig, ef.caption, 'w-full rounded-lg border border-slate-200 bg-white object-contain max-h-60 cursor-zoom-in')}
                    </div>
                  `).join('')}
                </div>
              ` : ''}

              <!-- Exam Traps -->
              <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
                <div class="text-xs font-bold uppercase tracking-wide text-amber-900">High-Yield Exam Traps &amp; Differentiators</div>
                <ul class="list-disc pl-5 space-y-1 text-xs text-amber-950">
                  ${p.exam_traps.map(t => `<li>${esc(t)}</li>`).join('')}
                </ul>
              </div>
            </div>
          `;
        } else if (activeProcTab === 'quiz') {
          const qs = mod.image_quiz || [];
          const ansMap = state.procQuizAnswers || {};
          const attempted = qs.filter(q => ansMap[q.id] !== undefined).length;
          const correct = qs.filter(q => ansMap[q.id] === q.correct).length;

          bodyHtml = `
            ${subTabBar}
            <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex items-center justify-between flex-wrap gap-3">
              <div>
                <h3 class="font-bold text-base text-slate-900">Spot the Finding — Interactive Cranial Ultrasound Image Quiz</h3>
                <p class="text-xs text-slate-500">Captions are hidden until you answer. Click any scan to inspect full-screen.</p>
              </div>
              <div class="flex items-center gap-3">
                <span class="px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold">Score: ${correct}/${attempted} (${attempted ? Math.round((correct/attempted)*100) : 0}%)</span>
                <button type="button" id="procQuizResetBtn" class="text-xs px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium min-h-[44px]">Reset Quiz</button>
              </div>
            </div>

            <div class="space-y-5">
              ${qs.map((q, qi) => {
                const chosen = ansMap[q.id];
                const isAnswered = chosen !== undefined;
                const isRight = chosen === q.correct;
                const src = IMAGES[q.fig] || '';
                return `
                  <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">Case ${qi + 1} of ${qs.length}</span>
                      ${isAnswered ? `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${isRight ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${isRight ? 'Correct' : 'Review'}</span>` : ''}
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
                      <div>
                        ${src ? `<img loading="lazy" src="${src}" alt="Ultrasound Case ${qi + 1}" data-zoom-img="${esc(q.fig)}" data-zoom-cap="${esc(isAnswered ? q.source : 'Case ' + (qi + 1) + ' — Click outside to close')}" class="w-full rounded-xl border border-slate-200 bg-black object-contain max-h-72 cursor-zoom-in" />` : ''}
                        <div class="text-[11px] text-slate-500 mt-1">Click image to zoom full-screen</div>
                      </div>
                      <div class="space-y-3">
                        <p class="text-sm font-semibold text-slate-900 leading-snug">${esc(q.prompt)}</p>
                        <div class="space-y-2">
                          ${q.options.map((opt, oi) => {
                            let cls = 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800';
                            if (isAnswered) {
                              if (oi === q.correct) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                              else if (oi === chosen) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                              else cls = 'bg-slate-50 border-slate-200 text-slate-500';
                            }
                            return `
                              <button type="button" data-proc-quiz-qid="${q.id}" data-proc-quiz-opt="${oi}" class="w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition ${cls}">
                                <span class="font-bold mr-1.5">${String.fromCharCode(65 + oi)}.</span>${esc(opt)}
                              </button>
                            `;
                          }).join('')}
                        </div>
                        ${isAnswered ? `
                          <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 space-y-1">
                            <div class="font-bold">Examiner Breakdown:</div>
                            <p class="leading-relaxed">${esc(q.explanation)}</p>
                            <div class="text-[11px] text-teal-700 pt-1">Source: ${esc(q.source)}</div>
                          </div>
                        ` : ''}
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }
      }

      return `
        <div class="space-y-5">
          <!-- Header Banner -->
          <div class="bg-gradient-to-r from-slate-900 via-teal-900 to-teal-800 text-white rounded-2xl p-6 shadow-md">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div class="space-y-1">
                <div class="inline-flex items-center gap-2 text-xs font-semibold text-teal-200">
                  <span class="px-2 py-0.5 rounded bg-white/10">Procedures &amp; Imaging Hub</span>
                  <span>How To Perform • How To Read • What To Look For</span>
                </div>
                <h2 class="text-2xl font-extrabold tracking-tight">${esc(mod.title)}</h2>
                <p class="text-xs sm:text-sm text-teal-100 max-w-3xl leading-relaxed">${esc(mod.summary)}</p>
                ${mod.source_citation ? `<p class="text-[11px] text-teal-300 pt-1">Source: ${esc(mod.source_citation)}</p>` : ''}
              </div>
              ${mod.id === 'xrays' ? `<button type="button" onclick="HUB.openImagingScanner()" class="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-extrabold shadow-sm shrink-0 transition">Photo &amp; Analyse X-Ray (7-Step Book Review) →</button>` : ''}
            </div>
          </div>

          ${bodyHtml}
        </div>
      `;
    }

    // ================= v9 AUTO-GENERATED 12-SECTION TOPIC REVISION ENGINE =================
    function buildStructuredTopicNote(spec, filterTerm = '') {
      const ft = (filterTerm || '').trim().toLowerCase();
      const specQs = getAllQuestions().filter(q => {
        if (q.specialty_id !== spec.id) return false;
        if (!ft) return true;
        return ((q.stem || '') + ' ' + (q.section || '') + ' ' + (q.explanation_correct || '')).toLowerCase().includes(ft);
      });
      const specFcs = getAllFlashcards().filter(c => {
        if (c.specialty_id !== spec.id) return false;
        if (!ft) return true;
        return ((c.front || '') + ' ' + (c.back || '')).toLowerCase().includes(ft);
      });
      const specCases = (CURATED.clinical_cases || []).filter(c => c.specialty_id === spec.id || (c.specialty_id === spec.id.replace('-', '_')));
      const specCompendia = DB.study_notes.filter(n => n.specialty_id === spec.id || (n.cross_tags || []).includes(spec.id));

      const buckets = {
        overview: [], epi: [], path: [], clin: [], ddx: [], ix: [], diag: [], mgmt: [], comp: [], prog: [], pearls: []
      };
      const seen = new Set();
      const addItem = (bucket, text, tag, refObj) => {
        const clean = String(text || '').replace(/\s+/g, ' ').trim();
        if (!clean || clean.length < 18) return;
        const key = clean.slice(0, 75).toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        buckets[bucket].push({ text: clean, tag, ref: refObj || null });
      };

      const reviewFlags = [];
      specQs.forEach(q => {
        if (q.review_flags && q.review_flags.length) reviewFlags.push(`Q${q.source_question_number} (${q.section}): ${q.review_flags.join('; ')}`);
        const expl = q.explanation_correct || '';
        const corr = (q.options || []).find(o => o.is_correct);
        const snippet = `${q.section ? q.section + ' — ' : ''}${corr ? corr.text + ': ' : ''}${expl}`;
        const low = snippet.toLowerCase();
        const ref = getVerifiedRef(q);
        if (/(manage|treat|first-line|dose|mg\/kg|infusion|antibiotic|steroid|art |regimen|resuscitat|ventilat|phototherapy)/.test(low)) addItem('mgmt', snippet, 'From Q-Bank', ref);
        else if (/(investigat|diagnos|criteria|score|confirm|gold standard|test|csf|x-ray|hrct|echo|ecg|biopsy|ultrasound)/.test(low)) addItem('ix', snippet, 'From Q-Bank', ref);
        else if (/(complicat|risk of|sequelae|mortality|herniation|oedema|thrombosis|shock|iris)/.test(low)) addItem('comp', snippet, 'From Q-Bank', ref);
        else if (/(differential|distinguish|versus|vs\.|unlike|exclude)/.test(low)) addItem('ddx', snippet, 'From Q-Bank', ref);
        else if (/(pathophys|aetiolog|caus|mechanism|mutation|deficiency|organism|pathogen)/.test(low)) addItem('path', snippet, 'From Q-Bank', ref);
        else if (/(epidemiol|prevalen|risk factor|south africa|sa |incidence)/.test(low)) addItem('epi', snippet, 'From Q-Bank', ref);
        else if (/(present|sign|symptom|triad|exam|murmur|rash|fever)/.test(low)) addItem('clin', snippet, 'From Q-Bank', ref);
        else if (/(prognos|follow-up|monitor|outcome|survive|screen)/.test(low)) addItem('prog', snippet, 'From Q-Bank', ref);
        else addItem('overview', snippet, 'From Q-Bank', ref);
      });

      specFcs.filter(c => c.origin !== 'source_derived').slice(0, 25).forEach(c => {
        addItem('pearls', `${c.front} -> ${String(c.back || '').slice(0, 220)}`, 'From Flashcards', getVerifiedRef(c));
      });
      specCases.forEach(cs => {
        (cs.stages || []).forEach(st => {
          if (st.examiner_feedback) addItem('pearls', `[Case: ${cs.title}] ${st.examiner_feedback}`, 'From Clinical Case', null);
          if (st.model_answer) addItem('mgmt', `[Case: ${cs.title}] ${st.model_answer}`, 'From Clinical Case', null);
        });
      });
      specCompendia.forEach(n => {
        (n.pages || []).slice(0, 2).forEach(pg => {
          const firstLine = String(pg.content || pg.text || '').split('\n').find(l => l.trim().length > 35);
          if (firstLine) addItem('overview', `[${n.title}] ${firstLine.trim()}`, 'From Compendium', getVerifiedRef(n));
        });
      });

      const sections = [
        { num: 1, title: 'Overview & Definition', items: buckets.overview.slice(0, 8) },
        { num: 2, title: 'Epidemiology & SA Risk Factors', items: buckets.epi.slice(0, 6) },
        { num: 3, title: 'Aetiology & Pathophysiology', items: buckets.path.slice(0, 8) },
        { num: 4, title: 'Clinical Presentation', items: buckets.clin.slice(0, 8) },
        { num: 5, title: 'Differential Diagnosis', items: buckets.ddx.slice(0, 8) },
        { num: 6, title: 'Investigations & Diagnostic Criteria', items: buckets.ix.slice(0, 10) },
        { num: 7, title: 'Management Principles (SA NDoH STG-Aligned)', items: buckets.mgmt.slice(0, 12) },
        { num: 8, title: 'Complications', items: buckets.comp.slice(0, 8) },
        { num: 9, title: 'Prognosis & Follow-Up', items: buckets.prog.slice(0, 6) },
        { num: 10, title: 'High-Yield Paediatric Examination Points & Flashcard Pearls', items: buckets.pearls.slice(0, 10) }
      ];
      const gaps = sections.filter(s => s.items.length === 0).map(s => s.title);
      const specRef = getVerifiedRef({ specialty_id: spec.id });
      return { spec, filterTerm, totalQs: specQs.length, totalFcs: specFcs.length, totalCases: specCases.length, totalCompendia: specCompendia.length, sections, gaps, reviewFlags, specRef };
    }

    function renderGeneratedTopicNote(spec) {
      const doc = buildStructuredTopicNote(spec, v9Ui.genNoteFilter || '');
      const savedCustom = (state.customTopicNotes && state.customTopicNotes[spec.id]) || '';
      return `
        <div id="generatedTopicDoc" class="bg-white rounded-2xl border-2 border-teal-500/40 p-6 shadow-md space-y-5 fade-in">
          <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-1">
                <span class="px-2.5 py-0.5 rounded-full bg-teal-700 text-white text-[11px] font-bold">Auto-Synthesised Fellowship Study Note</span>
                ${doc.filterTerm ? `<span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">Subtopic: ${esc(doc.filterTerm)}</span>` : ''}
                <span class="text-[11px] text-slate-500">Integrated from ${doc.totalQs} MCQs • ${doc.totalFcs} Flashcards • ${doc.totalCases} Cases • ${doc.totalCompendia} SA Compendia</span>
              </div>
              <h3 class="text-xl font-extrabold text-slate-900">${esc(spec.name)} — Structured Revision Document</h3>
            </div>
            <div class="flex flex-wrap gap-2 no-print">
              <button type="button" onclick="HUB.toggleEditGenNote()" class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold hover:bg-slate-50 min-h-[44px]">${v9Ui.editingGenNote ? 'Done Editing' : 'Add / Edit Personal Notes'}</button>
              <button type="button" onclick="HUB.exportTopicPdf()" class="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 min-h-[44px]">Print / Save PDF</button>
              <button type="button" onclick="HUB.closeGenNote()" class="px-3 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-500 hover:bg-slate-50 min-h-[44px]">Hide</button>
            </div>
          </div>

          ${doc.gaps.length ? `
            <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
              <div class="font-bold">Safeguard — Content Coverage Gaps Detected (No Facts Invented):</div>
              <p class="mt-0.5">The current bank has limited dedicated items for: <b>${esc(doc.gaps.join(', '))}</b>. Cross-check these sections directly against the linked SA NDoH Paediatric STG below.</p>
            </div>
          ` : ''}

          ${doc.reviewFlags.length ? `
            <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
              <div class="font-bold">Verification / Source Conflict Flags (${doc.reviewFlags.length}):</div>
              <ul class="list-disc pl-4 mt-1 space-y-0.5">${doc.reviewFlags.slice(0, 5).map(f => `<li>${esc(f)}</li>`).join('')}</ul>
            </div>
          ` : ''}

          <div class="study-reader sz-${state.readerSize || 'md'} space-y-4">
            ${doc.sections.filter(s => s.items.length > 0).map(s => `
              <div>
                <h4 class="sr-sec-head">${s.num}. ${esc(s.title)}</h4>
                <ul class="sr-list">
                  ${s.items.map(it => `
                    <li>
                      <span class="inline-block text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-teal-800 mr-1.5">${esc(it.tag)}</span>
                      ${esc(it.text)}
                    </li>
                  `).join('')}
                </ul>
              </div>
            `).join('')}

            <div>
              <h4 class="sr-sec-head">11. Verified South African &amp; Primary References</h4>
              <p class="text-xs text-slate-700">Primary Guideline: <a href="${esc(doc.specRef.url)}" target="_blank" rel="noopener noreferrer" class="text-teal-700 font-bold underline">${esc(doc.specRef.label)} ↗</a> • Verified 2026-12-11.</p>
            </div>
          </div>

          ${(v9Ui.editingGenNote || savedCustom) ? `
            <div class="pt-4 border-t border-slate-200 space-y-2">
              <div class="text-xs font-bold text-slate-700 uppercase tracking-wider">Your Personal Registrar Annotations for ${esc(spec.name)}</div>
              ${v9Ui.editingGenNote ? `
                <textarea id="customTopicNoteArea" rows="5" placeholder="Add your own ward round pearls, consultant preferences, or SA STG page notes..." class="w-full p-3 rounded-xl border border-slate-300 text-sm">${esc(savedCustom)}</textarea>
                <button type="button" onclick="HUB.saveCustomTopicNote('${spec.id}')" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Save Annotations to Profile</button>
              ` : `<div class="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 text-sm whitespace-pre-wrap">${esc(savedCustom)}</div>`}
            </div>
          ` : ''}
        </div>
      `;
    }

    // ================= v9 VIEW 1: STRUCTURED DDx FRAMEWORK GENERATOR =================
    function renderDdxFramework() {
      const list = (CURATED.v9_extensions && CURATED.v9_extensions.ddx_frameworks) || [];
      const cur = list.find(d => d.id === v9Ui.ddxId) || list[0];
      if (!cur) return '<div class="p-6 bg-white rounded-2xl">No DDx frameworks loaded.</div>';
      return `
        <div class="space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-xl font-extrabold text-slate-900">Structured Differential Diagnosis Framework</h2>
              <p class="text-xs text-slate-500">Select a high-yield paediatric presenting complaint for a fellowship-level surgical-sieve differential, red flags &amp; SA first-line workup</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="HUB.openTopicRevisionNote('${cur.specialty_id}')" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold">Open Linked Topic Note</button>
              <button type="button" onclick="HUB.startQuiz('random20', '${cur.specialty_id}')" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">Drill ${esc(specName(cur.specialty_id))} MCQs</button>
            </div>
          </div>

          <div class="flex flex-wrap gap-2">
            ${list.map(d => `
              <button type="button" onclick="HUB.setDdx('${d.id}')" class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${d.id === cur.id ? 'bg-teal-700 text-white border-teal-700 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'} min-h-[44px]">
                ${esc(d.complaint)}
              </button>
            `).join('')}
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div class="border-b border-slate-100 pb-3">
              <span class="text-[11px] font-bold uppercase tracking-wider text-teal-700">${esc(specName(cur.specialty_id))} • Fellowship Approach</span>
              <h3 class="text-xl font-extrabold text-slate-900">${esc(cur.complaint)}</h3>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div class="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-1.5">
                <div class="text-xs font-extrabold uppercase tracking-wider text-rose-800">Immediate Red Flags (Do Not Miss)</div>
                <ul class="list-disc pl-4 text-xs text-rose-950 space-y-1">${cur.red_flags.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
              </div>
              <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 space-y-1.5">
                <div class="text-xs font-extrabold uppercase tracking-wider text-teal-800">First-Line South African Investigations</div>
                <ul class="list-disc pl-4 text-xs text-teal-950 space-y-1">${cur.first_line_ix.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${cur.categories.map(cat => `
                <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                  <h4 class="font-bold text-sm text-slate-900 border-b border-slate-200 pb-1.5">${esc(cat.group)}</h4>
                  <ul class="list-disc pl-4 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                    ${cat.items.map(it => `<li>${esc(it)}</li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    // ================= v9 VIEW 2: REGISTRAR CLINICAL TOOLKIT (8 TOOLS) =================
    function renderToolkit() {
      const ext = CURATED.v9_extensions || {};
      const tab = v9Ui.toolkitTab;
      const tabs = [
        ['calculators', 'Clinical Calculators'],
        ['errors', `Error Notebook (${Object.values(state.attempts || {}).filter(a => !a.correct).length})`],
        ['custom-mcq', `Create MCQs (${(state.customMcqs || []).length})`],
        ['glossary', 'Glossary & Abbr'],
        ['mnemonics', 'Mnemonics'],
        ['algorithms', 'Algorithms'],
        ['groups', 'Study Groups'],
        ['qa', `Content QA (${Object.keys(state.flaggedQuestions || {}).length})`]
      ];

      let body = '';
      if (tab === 'calculators') {
        const oi = Number(v9Ui.calcPao2) > 0 ? ((Number(v9Ui.calcFio2) * Number(v9Ui.calcMap) * 100) / Number(v9Ui.calcPao2)).toFixed(1) : '—';
        body = `
          <div class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <button type="button" onclick="HUB.navigate('fluids-dka')" class="text-left p-4 rounded-2xl bg-white border border-sky-200 hover:border-sky-400 shadow-sm space-y-1">
                <div class="text-xs font-extrabold text-sky-900">Fluids, SAM &amp; DKA Engine →</div>
                <div class="text-[11px] text-slate-600">Holliday-Segar maintenance, deficit, SAM bolus lockout, DKA Two-Bag, Corrected Na⁺ &amp; KCl caps.</div>
              </button>
              <button type="button" onclick="HUB.navigate('growth-bp')" class="text-left p-4 rounded-2xl bg-white border border-emerald-200 hover:border-emerald-400 shadow-sm space-y-1">
                <div class="text-xs font-extrabold text-emerald-900">Growth, BP &amp; Renal →</div>
                <div class="text-[11px] text-slate-600">WHO LMS Z-scores, preterm corrected age, BP centiles, Bedside Schwartz eGFR &amp; KDIGO AKI.</div>
              </button>
              <button type="button" onclick="HUB.navigate('neonatal-workbench')" class="text-left p-4 rounded-2xl bg-white border border-cyan-200 hover:border-cyan-400 shadow-sm space-y-1">
                <div class="text-xs font-extrabold text-cyan-900">Neonatology Workbench →</div>
                <div class="text-[11px] text-slate-600">Bilirubin PT/ET thresholds, TPN/GIR &amp; dextrose mixer, ETT/UVC/UAC depths &amp; Sarnat HIE.</div>
              </button>
              <button type="button" onclick="HUB.navigate('hiv-tb')" class="text-left p-4 rounded-2xl bg-white border border-amber-200 hover:border-amber-400 shadow-sm space-y-1">
                <div class="text-xs font-extrabold text-amber-900">HIV / ART &amp; TB Prescriber →</div>
                <div class="text-[11px] text-slate-600">2026 NDoH ALD/TLD, 2024 DS-TB/TBM/TPT &amp; automatic Rifampicin + DTG guardrail.</div>
              </button>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3 max-w-xl">
              <h3 class="font-bold text-sm text-teal-800">NICU / PICU Oxygenation Index (OI)</h3>
              <div class="grid grid-cols-3 gap-2 text-xs">
                <label>FiO2 (0.21–1.0)<input type="text" inputmode="decimal" step="0.05" min="0.21" max="1" value="${v9Ui.calcFio2}" onkeydown="if(event.key==='Enter')this.blur()" onchange="HUB.setCalc('calcFio2', this.value)" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300" /></label>
                <label>MAP (cmH2O)<input type="text" inputmode="decimal" min="1" max="50" value="${v9Ui.calcMap}" onkeydown="if(event.key==='Enter')this.blur()" onchange="HUB.setCalc('calcMap', this.value)" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300" /></label>
                <label>PaO2 (mmHg)<input type="text" inputmode="decimal" min="10" max="600" value="${v9Ui.calcPao2}" onkeydown="if(event.key==='Enter')this.blur()" onchange="HUB.setCalc('calcPao2', this.value)" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300" /></label>
              </div>
              <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs flex items-center justify-between">
                <span>Oxygenation Index = (FiO2 × MAP × 100) / PaO2</span>
                <span class="font-extrabold text-rose-900 text-base">${oi} ${Number(oi) >= 16 ? '(Severe PARDS)' : (Number(oi) >= 8 ? '(Moderate)' : '(Mild)')}</span>
              </div>
            </div>
          </div>
        `;
      } else if (tab === 'errors') {
        const wrongQs = getAllQuestions().filter(q => state.attempts[q.id] && !state.attempts[q.id].correct);
        body = `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-bold text-base text-slate-900">Personal Error Notebook (${wrongQs.length} Incorrect MCQs)</h3>
                <p class="text-xs text-slate-500">Every incorrectly answered MCQ is automatically collected here with direct topic remediation links.</p>
              </div>
              ${wrongQs.length ? `<button type="button" onclick="HUB.startQuiz('incorrect', 'all')" class="px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold">Re-Test All ${wrongQs.length} Errors</button>` : ''}
            </div>
            ${wrongQs.length ? `
              <div class="space-y-3">
                ${wrongQs.slice(0, 40).map(q => {
                  const att = state.attempts[q.id];
                  const corr = (q.options || []).find(o => o.is_correct);
                  return `
                    <div class="p-4 rounded-xl border border-rose-200 bg-rose-50/40 space-y-2 text-xs">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="font-bold text-teal-800">${esc(specName(q.specialty_id))} • ${esc(q.section)}</span>
                        <span class="text-rose-700 font-semibold">Missed ${att.wrongCount || 1}× • Your pick: ${esc(att.selected || '—')} | Correct: ${esc(q.correct_key)}</span>
                      </div>
                      <p class="text-slate-900 font-medium">${esc(q.stem)}</p>
                      <p class="text-emerald-900 bg-white p-2.5 rounded-lg border border-emerald-200"><b>Correct (${esc(q.correct_key)}):</b> ${esc(corr ? corr.text : '')} — ${esc(q.explanation_correct)}</p>
                      <div class="flex flex-wrap gap-2">
                        <button type="button" onclick="HUB.openTopicRevisionNote('${q.specialty_id}')" class="px-2.5 py-1 rounded-lg bg-teal-700 text-white font-semibold min-h-[44px]">Open Topic Note</button>
                        <button type="button" onclick="HUB.openRelatedFlashcards('${q.specialty_id}')" class="px-2.5 py-1 rounded-lg bg-slate-800 text-white font-semibold min-h-[44px]">Related Flashcards</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `<p class="text-sm text-slate-500 py-6 text-center">Zero errors recorded yet. As you complete MCQs, any missed question will automatically appear here.</p>`}
          </div>
        `;
      } else if (tab === 'custom-mcq') {
        body = `
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="font-bold text-base text-slate-900">Author a Personal Registrar-Level MCQ</h3>
              <div class="space-y-2.5 text-xs">
                <select id="cmSpec" class="w-full px-3 py-2 rounded-xl border border-slate-300">${DB.specialties.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select>
                <input id="cmSection" type="text" placeholder="Subtopic / Section (e.g. Neonatal Sepsis)" class="w-full px-3 py-2 rounded-xl border border-slate-300" />
                <textarea id="cmStem" rows="3" placeholder="Clinical vignette & question stem..." class="w-full px-3 py-2 rounded-xl border border-slate-300"></textarea>
                <input id="cmOptA" type="text" placeholder="Option A" class="w-full px-3 py-1.5 rounded-xl border border-slate-300" />
                <input id="cmOptB" type="text" placeholder="Option B" class="w-full px-3 py-1.5 rounded-xl border border-slate-300" />
                <input id="cmOptC" type="text" placeholder="Option C" class="w-full px-3 py-1.5 rounded-xl border border-slate-300" />
                <input id="cmOptD" type="text" placeholder="Option D" class="w-full px-3 py-1.5 rounded-xl border border-slate-300" />
                <select id="cmCorrect" class="w-full px-3 py-2 rounded-xl border border-slate-300">
                  <option value="A">Correct Option: A</option><option value="B">Correct Option: B</option><option value="C">Correct Option: C</option><option value="D">Correct Option: D</option>
                </select>
                <textarea id="cmExpl" rows="2" placeholder="SA NDoH STG / Primary Guideline explanation..." class="w-full px-3 py-2 rounded-xl border border-slate-300"></textarea>
                <button type="button" onclick="HUB.saveCustomMcq()" class="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold">Save Custom MCQ to My Bank</button>
              </div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="font-bold text-base text-slate-900">My Personal MCQs (${(state.customMcqs || []).length})</h3>
              ${(state.customMcqs || []).length ? (state.customMcqs || []).map(m => `
                <div class="p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                  <div class="flex justify-between"><span class="font-bold text-teal-800">${esc(specName(m.specialty_id))} • ${esc(m.section)}</span><button type="button" onclick="HUB.deleteCustomMcq('${m.id}')" class="text-rose-600 font-semibold">Delete</button></div>
                  <p class="text-slate-800">${esc(m.stem)}</p>
                  <div class="text-emerald-700 font-semibold">Answer: ${esc(m.correct_key)}</div>
                </div>
              `).join('') : '<p class="text-xs text-slate-500">No custom MCQs yet. Questions you create here are automatically included in Random &amp; Topic quizzes and saved to your profile.</p>'}
            </div>
          </div>
        `;
      } else if (tab === 'glossary') {
        const q = (v9Ui.toolkitSearch || '').toLowerCase();
        const gloss = (ext.paed_glossary || []).filter(g => !q || (g.term + ' ' + g.def + ' ' + g.cat).toLowerCase().includes(q));
        const abbrs = (ext.paed_abbreviations || []).filter(a => !q || (a.abbr + ' ' + a.full + ' ' + a.ctx).toLowerCase().includes(q));
        body = `
          <div class="space-y-4">
            <input type="search" value="${esc(v9Ui.toolkitSearch || '')}" oninput="HUB.setToolkitSearch(this.value)" placeholder="Filter glossary terms or SA paediatric abbreviations (e.g. VTP, MAS, OI, TBM, HUS)..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm" />
            <div id="v9ToolkitResults" class="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2.5">
                <h3 class="font-bold text-sm text-teal-800">Paediatric Fellowship Glossary (${gloss.length})</h3>
                ${gloss.map(g => `<div class="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs"><div class="flex justify-between"><b class="text-slate-900">${esc(g.term)}</b><span class="text-[10px] text-teal-700 font-semibold">${esc(g.cat)}</span></div><p class="text-slate-600 mt-1">${esc(g.def)}</p></div>`).join('')}
              </div>
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2">
                <h3 class="font-bold text-sm text-indigo-800">SA Paediatric Abbreviation Library (${abbrs.length})</h3>
                ${abbrs.map(a => `<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs flex gap-3"><span class="font-extrabold text-indigo-800 w-16 shrink-0">${esc(a.abbr)}</span><div><div class="font-semibold text-slate-900">${esc(a.full)}</div><div class="text-[11px] text-slate-500">${esc(a.ctx)}</div></div></div>`).join('')}
              </div>
            </div>
          </div>
        `;
      } else if (tab === 'mnemonics') {
        body = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${(ext.mnemonics_library || []).map(m => `
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-1.5">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">${esc(m.specialty)}</span>
                <h3 class="font-bold text-sm text-slate-900">${esc(m.title)}</h3>
                <p class="text-xs text-slate-700 leading-relaxed">${esc(m.body)}</p>
              </div>
            `).join('')}
          </div>
        `;
      } else if (tab === 'algorithms') {
        body = `
          <div class="space-y-4">
            ${(ext.algorithm_library || []).map(alg => `
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-900">${esc(alg.specialty)}</span>
                    <h3 class="font-bold text-base text-slate-900 mt-1">${esc(alg.title)}</h3>
                  </div>
                  <span class="text-[11px] text-slate-500">${esc(alg.source)}</span>
                </div>
                <div class="space-y-2">
                  ${alg.steps.map(st => `<div class="p-3 rounded-xl bg-slate-50 border-l-4 border-teal-600 text-xs text-slate-800 leading-relaxed">${esc(st)}</div>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        `;
      } else if (tab === 'groups') {
        body = `
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="font-bold text-base text-slate-900">Create a Shared Registrar Study Group Challenge</h3>
              <p class="text-xs text-slate-500">Generate a deterministic Challenge Code so your entire registrar study group attempts the exact same randomised MCQ paper and compares scores.</p>
              <div class="grid grid-cols-2 gap-2 text-xs">
                <select id="grpSpec" class="px-3 py-2 rounded-xl border border-slate-300"><option value="all">All 19 Specialties</option>${DB.specialties.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select>
                <select id="grpCount" class="px-3 py-2 rounded-xl border border-slate-300"><option value="15">15 MCQs</option><option value="25" selected>25 MCQs</option><option value="50">50 MCQs</option></select>
              </div>
              <button type="button" onclick="HUB.generateGroupChallenge()" class="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Generate &amp; Copy Challenge Code</button>
              <textarea id="grpCodeOut" rows="3" readonly placeholder="Challenge code will appear here..." class="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] font-mono"></textarea>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 class="font-bold text-base text-slate-900">Join a Colleague's Study Group Paper</h3>
              <p class="text-xs text-slate-500">Paste a Challenge Code shared on WhatsApp/email to launch the exact same randomised paper immediately.</p>
              <textarea id="grpCodeIn" rows="4" placeholder="Paste Challenge Code (MAYAT-GRP-...) here..." class="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-mono"></textarea>
              <button type="button" onclick="HUB.joinGroupChallenge()" class="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">Launch Shared Paper Now</button>
            </div>
          </div>
        `;
      } else if (tab === 'qa') {
        const flags = Object.entries(state.flaggedQuestions || {});
        body = `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-bold text-base text-slate-900">Content Quality Control &amp; Administrative Audit</h3>
                <p class="text-xs text-slate-500">Audit all ${getAllQuestions().length.toLocaleString()} MCQs for duplicates, missing explanations, or user-flagged outdated items.</p>
              </div>
              <button type="button" onclick="HUB.runLiveQaAudit()" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Run Automated Bank Audit</button>
            </div>
            ${v9Ui.qaAuditResults ? `
              <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs space-y-1">
                <div class="font-bold text-emerald-900">Audit Completed (${v9Ui.qaAuditResults.checkedAt}):</div>
                <div>Total MCQs Audited: <b>${v9Ui.qaAuditResults.total}</b> • Exact Duplicate Stems: <b>${v9Ui.qaAuditResults.dups}</b> • Missing Explanations: <b>${v9Ui.qaAuditResults.missingExpl}</b> • Missing Verified Reference: <b>${v9Ui.qaAuditResults.missingRef}</b></div>
              </div>
            ` : ''}
            <div class="pt-2 border-t border-slate-100">
              <h4 class="font-bold text-xs uppercase text-slate-500 mb-2">Draft AI / User Clinical Content Awaiting Admin Approval (${(state.draftContent || []).filter(d => d.status === 'draft').length})</h4>
              ${(state.draftContent || []).filter(d => d.status === 'draft').length ? (state.draftContent || []).filter(d => d.status === 'draft').map(d => `
                <div class="p-3 rounded-xl border border-fuchsia-200 bg-fuchsia-50/40 text-xs mb-2 flex flex-wrap justify-between items-start gap-2">
                  <div class="flex-1 min-w-[200px]">
                    <span class="px-2 py-0.5 rounded bg-fuchsia-200 text-fuchsia-900 font-bold uppercase text-[10px]">DRAFT • ${esc(d.type)}</span>
                    <b class="ml-1.5 text-slate-900">${esc(d.title)}</b>
                    <div class="text-slate-600 mt-1">${esc(String(d.summary || '').slice(0, 180))}</div>
                  </div>
                  <div class="flex gap-1.5">
                    <button type="button" onclick="HUB.approveDraftItem('${d.id}')" class="px-3 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold min-h-[44px]">Approve &amp; Publish</button>
                    <button type="button" onclick="HUB.rejectDraftItem('${d.id}')" class="px-2.5 py-1 rounded-lg border border-rose-300 text-rose-700 font-semibold min-h-[44px]">Reject</button>
                  </div>
                </div>
              `).join('') : '<p class="text-xs text-slate-500">No draft items pending administrator review. Any AI-generated MCQ or flashcard appears here before publishing.</p>'}
            </div>
            <div>
              <h4 class="font-bold text-xs uppercase text-slate-500 mb-2">User-Flagged Questions (${flags.length})</h4>
              ${flags.length ? flags.map(([qid, info]) => {
                const q = getAllQuestions().find(x => x.id === qid);
                return `<div class="p-3 rounded-xl border border-amber-200 bg-amber-50/50 text-xs mb-2 flex justify-between gap-3"><div><b>${esc(qid)}</b> (${q ? esc(specName(q.specialty_id)) : ''}): ${esc(info.reason)}<div class="text-slate-600 mt-0.5">${q ? esc(q.stem.slice(0, 140)) + '...' : ''}</div></div><button type="button" onclick="HUB.resolveFlag('${qid}')" class="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 font-semibold h-fit min-h-[44px]">Resolve</button></div>`;
              }).join('') : '<p class="text-xs text-slate-500">No questions currently flagged. Use "Flag for QA" on any MCQ to queue it for editorial review.</p>'}
            </div>
          </div>
        `;
      }

      return `
        <div class="space-y-5">
          <div>
            <h2 class="text-xl font-extrabold text-slate-900">Registrar Clinical Toolkit</h2>
            <p class="text-xs text-slate-500">Calculators, Error Notebook, Custom MCQ Creator, SA Glossary &amp; Abbreviations, Mnemonics, Algorithms, Study Groups &amp; Content QA</p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${tabs.map(([id, label]) => `
              <button type="button" onclick="HUB.setToolkitTab('${id}')" class="px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${tab === id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">${label}</button>
            `).join('')}
          </div>
          ${body}
        </div>
      `;
    }

    // ================= v9 VIEW 3: MULTI-USER PROFILES & SUPABASE CLOUD SYNC =================
    const SUPABASE_SQL_SCHEMA = `-- Run once in Supabase SQL Editor (Free Tier)
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  state_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.user_progress enable row level security;
create policy "Users manage own progress only"
  on public.user_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);`;

    function renderAccountView() {
      const u = getActiveUser();
      const cfg = getSupaConfig();
      const localAccounts = getLocalAccounts();
      const cloudReady = !!(cfg.url && cfg.anonKey);
      return `
        <div class="space-y-5">
          <div>
            <h2 class="text-xl font-extrabold text-slate-900">User Profiles &amp; Cross-Device Cloud Sync</h2>
            <p class="text-xs text-slate-500">Independent accounts with isolated progress, automatic saving, manual backup/restore, and real Supabase PostgreSQL + Row-Level Security cloud sync</p>
          </div>

          <!-- Active Session Card -->
          <div class="bg-slate-900 text-white rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-wider text-teal-300">${supaUser ? 'Cloud Authenticated (Supabase RLS)' : 'Local Device Profile'}</span>
              <h3 class="text-lg font-extrabold">${esc(u.name)} <span class="text-xs font-normal text-slate-300">(${esc(u.email)})</span></h3>
              <p class="text-xs text-slate-400 mt-0.5">${Object.keys(state.attempts || {}).length} MCQs recorded • ${Object.keys(state.bookmarks || {}).length} bookmarks • ${syncMeta.lastSavedAt ? 'Last saved ' + new Date(syncMeta.lastSavedAt).toLocaleTimeString() : 'Auto-save active'}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="HUB.manualSaveProgress()" class="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold">Save Progress Now</button>
              <button type="button" onclick="HUB.resumePreviousSession()" class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold">Resume Previous Session</button>
              <button type="button" onclick="HUB.exportBackupJson()" class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold">Export Backup JSON</button>
              <label class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer">Import Backup<input type="file" accept=".json" onchange="HUB.importBackupJson(this)" class="hidden" /></label>
              ${(supaUser || u.id !== 'default') ? `<button type="button" onclick="HUB.logoutUser()" class="px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold">Log Out</button>` : ''}
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <!-- Sign In / Sign Up Panel -->
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div class="flex items-center justify-between">
                <h3 class="font-bold text-base text-slate-900">${cloudReady ? 'Cloud Account (Email & Password)' : 'Multi-User Account (Local / Cloud Ready)'}</h3>
                <div class="flex gap-1 text-xs">
                  <button type="button" onclick="HUB.setAuthTab('login')" class="px-2.5 py-1 rounded-lg font-semibold ${v9Ui.authTab === 'login' ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700'} min-h-[44px]">Log In</button>
                  <button type="button" onclick="HUB.setAuthTab('signup')" class="px-2.5 py-1 rounded-lg font-semibold ${v9Ui.authTab === 'signup' ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700'} min-h-[44px]">Create Account</button>
                </div>
              </div>
              <div class="space-y-2.5 text-xs">
                ${v9Ui.authTab === 'signup' ? `<input id="authName" type="text" placeholder="Display Name (e.g. Dr S. Mayat)" class="w-full px-3 py-2 rounded-xl border border-slate-300" />` : ''}
                <input id="authEmail" type="email" placeholder="Email address" class="w-full px-3 py-2 rounded-xl border border-slate-300" />
                <div class="relative">
                  <input id="authPass" type="password" aria-label="Password" placeholder="Password (min 6 characters)" class="w-full px-3 py-2 pr-16 rounded-xl border border-slate-300" />
                  <button id="toggleAuthPassBtn" type="button" onclick="HUB.togglePasswordVisibility()" aria-label="Show password" aria-pressed="false" class="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded-lg text-[11px] font-bold text-slate-600 hover:bg-slate-100 min-h-[44px]">Show</button>
                </div>
                <button type="button" onclick="HUB.submitAuth('${v9Ui.authTab}')" class="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold">${v9Ui.authTab === 'signup' ? 'Create Account & Isolate Progress' : 'Log In'}</button>
                ${cloudReady ? `<button type="button" onclick="HUB.requestPasswordReset()" class="w-full py-1.5 text-teal-700 font-semibold hover:underline min-h-[44px]">Forgot password? Send Cloud Recovery Email</button>` : ''}
              </div>
              ${localAccounts.length ? `
                <div class="pt-3 border-t border-slate-100">
                  <div class="text-[11px] font-bold text-slate-500 uppercase mb-1.5">Saved Local Profiles on This Device (${localAccounts.length})</div>
                  <div class="flex flex-wrap gap-1.5">${localAccounts.map(a => `<span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold">${esc(a.name)} (${esc(a.email)})</span>`).join('')}</div>
                </div>
              ` : ''}
            </div>

            <!-- Real Cross-Device Cloud Sync Setup (Supabase Free Tier) -->
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div class="flex items-center justify-between gap-2">
                <h3 class="font-bold text-slate-900 text-sm">Cloud Synchronisation Status</h3>
                <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full ${cloudReady ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'}">${cloudReady ? 'Cloud Sync Active ✓' : 'Local Device Mode'}</span>
              </div>
              <p class="text-xs text-slate-600 leading-relaxed">${cloudReady
                ? 'Your progress automatically synchronises across your computer, tablet, and phone via encrypted cloud storage.'
                : 'Your study progress is automatically saved on this device after every question and session. To transfer progress between devices right now, use the Export / Import Backup buttons above.'}</p>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
                <strong>Privacy &amp; Data Isolation:</strong> Each profile maintains isolated MCQ attempts, flashcards, bookmarks, and exam history. Administrators can configure optional cloud sync via the repository documentation.
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // Attach v9 methods onto window.HUB
    Object.assign(window.HUB, {
      toggleDarkMode() { state.darkMode = !state.darkMode; saveState(); render(); },
      togglePasswordVisibility() {
        const inp = document.getElementById('authPass');
        const btn = document.getElementById('toggleAuthPassBtn');
        if (!inp || !btn) return;
        const showing = inp.type === 'text';
        inp.type = showing ? 'password' : 'text';
        btn.textContent = showing ? 'Show' : 'Hide';
        btn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
        btn.setAttribute('aria-pressed', showing ? 'false' : 'true');
      },
      manualSaveProgress() { saveState(true); showToast(supaUser ? 'Progress synced to Cloud!' : 'Progress saved locally!'); },
      resumePreviousSession() {
        const ls = state.lastSession;
        if (ls && ls.specId) activeSpecId = ls.specId;
        navigate((ls && ls.view && ls.view !== 'account') ? ls.view : 'library');
        showToast('Resumed previous study session');
      },
      setTopicStatus(specId, status) {
        if (!state.topicStatus) state.topicStatus = {};
        state.topicStatus[specId] = status;
        state.completedSpecs[specId] = (status === 'completed');
        saveState(); render();
      },
      scrollToExactAnchor(anchorText) {
        const needle = String(anchorText || '').trim().toLowerCase();
        if (!needle || needle.length < 2) return;
        const tokens = needle.split(/[^a-z0-9]+/).filter(t => t.length >= 3);
        setTimeout(() => {
          const root = document.getElementById('mainContent') || document.querySelector('main') || document.body;
          const candidates = Array.from(root.querySelectorAll('h1, h2, h3, h4, summary, [data-anchor], .rounded-2xl, .rounded-xl'));
          let bestEl = null, bestScore = 0;
          for (const el of candidates) {
            if (!el.offsetParent && el.tagName !== 'SUMMARY') continue;
            const txt = (el.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
            if (!txt || txt.length > 500) continue;
            let sc = 0;
            if (txt === needle) sc += 120;
            else if (txt.includes(needle)) sc += 80;
            else if (tokens.length) {
              let hits = 0;
              for (const t of tokens) if (txt.includes(t)) hits++;
              if (hits === tokens.length) sc += 55;
              else if (hits >= Math.ceil(tokens.length * 0.6)) sc += 30 * (hits / tokens.length);
            }
            if (sc > 0 && /^H[1-4]$|^SUMMARY$/.test(el.tagName)) sc += 25;
            if (sc > bestScore) { bestScore = sc; bestEl = el; }
          }
          if (bestEl) {
            const det = bestEl.closest('details');
            if (det) det.open = true;
            const target = bestEl.closest('.rounded-2xl, .rounded-xl, details') || bestEl;
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            target.classList.add('ring-4', 'ring-teal-400', 'transition-all');
            setTimeout(() => target.classList.remove('ring-4', 'ring-teal-400'), 2200);
          }
        }, 90);
      },
      openTopicRevisionNote(specId, anchorText) {
        activeSpecId = specId;
        v9Ui.genNoteSpec = specId;
        v9Ui.genNoteFilter = '';
        if (window.MINDMAP_MODULE && typeof window.MINDMAP_MODULE.setViewMode === 'function') {
          window.MINDMAP_MODULE.setViewMode('classic', true);
        }
        navigate('library');
        if (anchorText) {
          this.scrollToExactAnchor(anchorText);
        } else {
          setTimeout(() => { const el = document.getElementById('generatedTopicDoc'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 60);
        }
      },
      generateTopicRevisionDoc(specId) {
        const inp = document.getElementById('genNoteFilterInput');
        v9Ui.genNoteFilter = inp ? inp.value.trim() : '';
        v9Ui.genNoteSpec = specId;
        v9Ui.editingGenNote = false;
        render();
        showToast('Generated structured 12-section revision document');
      },
      closeGenNote() { v9Ui.genNoteSpec = null; render(); },
      toggleEditGenNote() { v9Ui.editingGenNote = !v9Ui.editingGenNote; render(); },
      saveCustomTopicNote(specId) {
        const el = document.getElementById('customTopicNoteArea');
        if (!state.customTopicNotes) state.customTopicNotes = {};
        state.customTopicNotes[specId] = el ? el.value : '';
        v9Ui.editingGenNote = false;
        saveState(); render(); showToast('Personal topic annotations saved');
      },
      exportTopicPdf() { window.print(); },
      toggleAudioRevision(specId) {
        if (!('speechSynthesis' in window)) { showToast('Audio Revision (TTS) not supported in this browser'); return; }
        if (v9Ui.ttsSpeaking) {
          window.speechSynthesis.cancel();
          v9Ui.ttsSpeaking = false;
          render();
          return;
        }
        const spec = DB.specialties.find(s => s.id === specId) || DB.specialties[0];
        const doc = buildStructuredTopicNote(spec, v9Ui.genNoteFilter || '');
        const spokenText = `${spec.name} Revision Summary. ` + doc.sections.filter(s => s.items.length).map(s => `${s.title}. ` + s.items.slice(0, 3).map(i => i.text).join('. ')).join('. ');
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(spokenText.slice(0, 4500));
        utt.rate = v9Ui.ttsRate || 1.0;
        utt.onend = () => { v9Ui.ttsSpeaking = false; render(); };
        v9Ui.ttsSpeaking = true;
        window.speechSynthesis.speak(utt);
        render();
        showToast('Audio Revision started');
      },
      setTtsRate(val) { v9Ui.ttsRate = parseFloat(val) || 1.0; },
      openRelatedFlashcards(specId) {
        activeFc.deckSpec = specId;
        activeFc.filter = 'all';
        activeFc.idx = 0;
        activeFc.flipped = false;
        navigate('flashcards');
      },
      toggleFcRandomize() { v9Ui.fcRandomize = !v9Ui.fcRandomize; activeFc.idx = 0; activeFc.flipped = false; render(); },
      createFlashcardFromMcq(qid) {
        const q = getAllQuestions().find(x => x.id === qid);
        if (!q) return;
        const norm = (q.stem || '').trim().toLowerCase().slice(0, 80);
        if ((state.customFlashcards || []).some(c => c.front.trim().toLowerCase().slice(0, 80) === norm)) {
          showToast('Flashcard already exists in your custom deck (duplicate prevented)');
          return;
        }
        const corr = (q.options || []).find(o => o.is_correct);
        if (!state.customFlashcards) state.customFlashcards = [];
        state.customFlashcards.push({
          id: 'cfc-' + Date.now(),
          specialty_id: q.specialty_id,
          section: q.section,
          card_type: 'Custom From MCQ',
          front: q.stem,
          back: `Answer: ${corr ? corr.text : q.correct_key}\n\nRationale: ${q.explanation_correct}`,
          source_document: q.source_document || 'Personal Bank',
          source_page: q.source_page || '—',
          origin: 'user_created'
        });
        saveState();
        showToast('Added flashcard to your SRS deck!');
      },
      flagQuestionForQa(qid) {
        if (!state.flaggedQuestions) state.flaggedQuestions = {};
        if (state.flaggedQuestions[qid]) {
          delete state.flaggedQuestions[qid];
          saveState(); render(); showToast('QA flag removed'); return;
        }
        state.flaggedQuestions[qid] = { reason: 'Flagged by registrar for guideline/accuracy review', flaggedAt: new Date().toISOString() };
        saveState(); render(); showToast('Question flagged for QA review (see Registrar Toolkit → Content QA)');
      },
      resolveFlag(qid) {
        if (state.flaggedQuestions) delete state.flaggedQuestions[qid];
        saveState(); render(); showToast('QA flag resolved');
      },
      launchCustomQuiz() {
        const spec = document.getElementById('qBuilderSpec')?.value || 'all';
        const diff = document.getElementById('qBuilderDiff')?.value || 'all';
        const tier = document.getElementById('qBuilderTier')?.value || v9Ui.quizTier || 'practice';
        const cnt = parseInt(document.getElementById('qBuilderCount')?.value || '20', 10);
        const unseen = !!document.getElementById('qBuilderUnseen')?.checked;
        v9Ui.quizCustomSpec = spec; v9Ui.quizCustomDiff = diff; v9Ui.quizTier = tier; v9Ui.quizCustomCount = cnt; v9Ui.quizUnseenFirst = unseen;
        let pool = filterMcqsByTier(getAllQuestions(), tier);
        if (spec !== 'all') pool = pool.filter(q => q.specialty_id === spec);
        if (diff !== 'all') pool = pool.filter(q => getQuestionDifficulty(q) === diff);
        if (!pool.length) { showToast('No MCQs match that exact filter combination.'); return; }
        if (unseen) {
          pool.sort((a, b) => {
            const sa = !state.attempts[a.id] ? 0 : (!state.attempts[a.id].correct ? 1 : 2);
            const sb = !state.attempts[b.id] ? 0 : (!state.attempts[b.id].correct ? 1 : 2);
            return sa !== sb ? sa - sb : Math.random() - 0.5;
          });
          pool = shuffleArr(pool.slice(0, Math.min(cnt, pool.length)));
        } else {
          pool = shuffleArr(pool).slice(0, Math.min(cnt, pool.length));
        }
        const shuffleMap = {};
        pool.forEach(q => { shuffleMap[q.id] = safeShuffleOptions(q.options); });
        activeQuiz = { title: `Custom ${pool.length}-Q Quiz (${spec === 'all' ? 'All Specialties' : specName(spec)} • ${diff === 'all' ? 'All Levels' : diff})`, mode: 'custom', questions: pool, idx: 0, answers: {}, shuffleMap };
        navigate('quizzes');
      },
      setDailyGoals(mcqs, mins) {
        if (mcqs !== null) state.dailyGoalMcqs = Math.max(5, parseInt(mcqs, 10) || 25);
        if (mins !== null) state.dailyGoalMins = Math.max(10, parseInt(mins, 10) || 45);
        saveState(); showToast('Daily study target updated');
      },
      setDdx(id) { v9Ui.ddxId = id; render(); },
      setToolkitTab(t) { v9Ui.toolkitTab = t; render(); },
      setToolkitSearch(v) {
        v9Ui.toolkitSearch = v;
        const box = document.getElementById('v9ToolkitResults');
        if (box && typeof renderToolkit === 'function') {
          const tmp = document.createElement('div');
          tmp.innerHTML = renderToolkit();
          const fresh = tmp.querySelector('#v9ToolkitResults');
          if (fresh) { box.innerHTML = fresh.innerHTML; return; }
        }
        render();
      },
      setCalc(k, v) { v9Ui[k] = parseFloat(v) || 0; render(); },
      saveCustomMcq() {
        const stem = (document.getElementById('cmStem')?.value || '').trim();
        const a = (document.getElementById('cmOptA')?.value || '').trim();
        const b = (document.getElementById('cmOptB')?.value || '').trim();
        const c = (document.getElementById('cmOptC')?.value || '').trim();
        const d = (document.getElementById('cmOptD')?.value || '').trim();
        const corr = document.getElementById('cmCorrect')?.value || 'A';
        const expl = (document.getElementById('cmExpl')?.value || '').trim();
        const spec = document.getElementById('cmSpec')?.value || DB.specialties[0].id;
        const sec = (document.getElementById('cmSection')?.value || 'Personal Registrar MCQ').trim();
        if (!stem || !a || !b) { showToast('Please enter at least a stem and Options A & B'); return; }
        const opts = [{ key: 'A', text: a }, { key: 'B', text: b }, ...(c ? [{ key: 'C', text: c }] : []), ...(d ? [{ key: 'D', text: d }] : [])]
          .map(o => ({ key: o.key, text: o.text, is_correct: o.key === corr, explanation: o.key === corr ? expl : '' }));
        if (!state.customMcqs) state.customMcqs = [];
        state.customMcqs.push({
          id: 'cmcq-' + Date.now(), specialty_id: spec, section: sec, source_document: 'Personal Registrar Bank',
          source_question_number: String(state.customMcqs.length + 1), source_page: 'Custom',
          stem, options: opts, correct_key: corr, explanation_correct: expl || 'Personal registrar note.', images: [], review_flags: [], origin: 'user_created'
        });
        saveState(); render(); showToast('Custom MCQ saved to your bank!');
      },
      deleteCustomMcq(id) {
        state.customMcqs = (state.customMcqs || []).filter(m => m.id !== id);
        saveState(); render(); showToast('Custom MCQ deleted');
      },
      generateGroupChallenge() {
        const spec = document.getElementById('grpSpec')?.value || 'all';
        const cnt = parseInt(document.getElementById('grpCount')?.value || '25', 10);
        let pool = DB.questions.filter(q => spec === 'all' || q.specialty_id === spec);
        const ids = shuffleArr(pool).slice(0, Math.min(cnt, pool.length)).map(q => q.id);
        const payload = btoa(unescape(encodeURIComponent(JSON.stringify({ v: 9, spec, ids }))));
        const code = 'MAYAT-GRP-' + payload;
        const out = document.getElementById('grpCodeOut');
        if (out) out.value = code;
        try { navigator.clipboard.writeText(code); } catch (e) {}
        showToast(`Challenge Code copied (${ids.length} MCQs)! Share with your study group.`);
      },
      joinGroupChallenge() {
        const raw = (document.getElementById('grpCodeIn')?.value || '').trim();
        if (!raw.startsWith('MAYAT-GRP-')) { showToast('Invalid Challenge Code'); return; }
        try {
          const obj = JSON.parse(decodeURIComponent(escape(atob(raw.replace('MAYAT-GRP-', '')))));
          const qMap = new Map(DB.questions.map(q => [q.id, q]));
          const pool = (obj.ids || []).map(id => qMap.get(id)).filter(Boolean);
          if (!pool.length) { showToast('No matching MCQs found in code'); return; }
          const shuffleMap = {};
          pool.forEach(q => { shuffleMap[q.id] = safeShuffleOptions(q.options); });
          activeQuiz = { title: `Study Group Shared Paper (${pool.length} MCQs)`, mode: 'group', questions: pool, idx: 0, answers: {}, shuffleMap };
          navigate('quizzes');
          showToast('Joined shared Study Group paper!');
        } catch (e) { showToast('Could not decode Challenge Code'); }
      },
      runLiveQaAudit() {
        const all = getAllQuestions();
        const seen = new Set(); let dups = 0, missingExpl = 0, missingRef = 0;
        all.forEach(q => {
          const k = (q.stem || '').trim().toLowerCase();
          if (seen.has(k)) dups++; else seen.add(k);
          if (!q.explanation_correct || q.explanation_correct.length < 15) missingExpl++;
          const r = getVerifiedRef(q);
          if (!r || !r.url) missingRef++;
        });
        v9Ui.qaAuditResults = { total: all.length, dups, missingExpl, missingRef, checkedAt: new Date().toLocaleTimeString() };
        render(); showToast('Automated bank QA audit complete');
      },
      setAuthTab(t) { v9Ui.authTab = t; render(); },
      async submitAuth(mode) {
        const email = (document.getElementById('authEmail')?.value || '').trim().toLowerCase();
        const pass = document.getElementById('authPass')?.value || '';
        const name = (document.getElementById('authName')?.value || '').trim() || email.split('@')[0];
        if (!email || pass.length < 6) { showToast('Enter a valid email and password (min 6 chars)'); return; }
        if (supaClient) {
          try {
            if (mode === 'signup') {
              const { data, error } = await supaClient.auth.signUp({ email, password: pass, options: { data: { display_name: name } } });
              if (error) throw error;
              if (data.user) { supaUser = data.user; state = loadState(); await pushStateToCloud(true); }
              showToast('Cloud account created! Check email if confirmation is enabled.');
            } else {
              const { data, error } = await supaClient.auth.signInWithPassword({ email, password: pass });
              if (error) throw error;
              supaUser = data.user;
              state = loadState();
              await pullStateFromCloud();
              showToast(`Welcome back, ${getActiveUser().name} (Cloud Synced)`);
            }
            updateTopBarUI(); render(); return;
          } catch (e) { showToast('Cloud auth error: ' + (e.message || e)); return; }
        }
        // Local multi-profile mode (salted SHA-256 hash)
        const accounts = getLocalAccounts();
        const passHash = await sha256Hex(email + '::mayat_v9::' + pass);
        if (mode === 'signup') {
          if (accounts.some(a => a.email === email)) { showToast('Account already exists — switch to Log In'); return; }
          const acc = { id: 'loc_' + Date.now(), email, name, passHash };
          accounts.push(acc);
          saveLocalAccounts(accounts);
          try { localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify({ id: acc.id, email: acc.email, name: acc.name, mode: 'local' })); } catch (e) {}
          state = loadState(); saveState(); updateTopBarUI(); render();
          showToast(`Local profile created for ${acc.name}`);
        } else {
          const found = accounts.find(a => a.email === email && a.passHash === passHash);
          if (!found) { showToast('Invalid email or password for local profile'); return; }
          try { localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify({ id: found.id, email: found.email, name: found.name, mode: 'local' })); } catch (e) {}
          state = loadState(); updateTopBarUI(); render();
          showToast(`Logged in as ${found.name}`);
        }
      },
      async requestPasswordReset() {
        const email = (document.getElementById('authEmail')?.value || '').trim();
        if (!supaClient || !email) { showToast('Enter your email above to receive a reset link'); return; }
        const { error } = await supaClient.auth.resetPasswordForEmail(email);
        showToast(error ? error.message : 'Password recovery email sent!');
      },
      async logoutUser() {
        if (supaClient && supaUser) { await supaClient.auth.signOut(); supaUser = null; }
        try { localStorage.removeItem(ACTIVE_USER_KEY); } catch (e) {}
        state = loadState(); activeQuiz = null; activeExam = null;
        updateTopBarUI(); render(); showToast('Logged out safely — user progress isolated');
      },
      saveSupaConfig() {
        const url = (document.getElementById('supaUrlInput')?.value || '').trim();
        const anonKey = (document.getElementById('supaKeyInput')?.value || '').trim();
        try { localStorage.setItem(SUPA_CFG_KEY, JSON.stringify({ url, anonKey })); } catch (e) {}
        if (initSupabaseClient()) { showToast('Supabase Cloud connected! You can now Sign Up / Log In.'); render(); }
        else showToast('Please enter both a valid Supabase Project URL and Anon Key.');
      },
      copySupaSql() {
        try { navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA); } catch (e) {}
        showToast('SQL schema copied to clipboard!');
      },
      exportBackupJson() {
        const ver = (window.HUB_CONFIG && window.HUB_CONFIG.version) || '35.0';
        const moduleStorage = {};
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith('mayat_') && k !== 'mayat_rtpt_keys_v1' && k !== 'mayat_fcpaed_supa_cfg_v9') {
              moduleStorage[k] = localStorage.getItem(k);
            }
          }
        } catch (_) {}
        const payload = {
          app: 'MayatStudyHub',
          schemaVersion: 3,
          version: ver,
          exportedAt: new Date().toISOString(),
          user: getActiveUser(),
          state,
          moduleStorage,
          wardBeds: (window.WARD_BEDS_MODULE && typeof window.WARD_BEDS_MODULE.exportBedsForBackup === 'function') ? window.WARD_BEDS_MODULE.exportBedsForBackup() : null
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
        a.download = `mayat_study_hub_v${ver}_backup_${getActiveUser().name.replace(/[^a-z0-9]/gi, '_')}.json`;
        a.click();
        showToast(`Progress backup (v${ver}) downloaded`);
      },
      importBackupJson(input) {
        const file = input && input.files && input.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            if (!parsed || typeof parsed !== 'object') throw new Error('Backup must be a JSON object');
            const incoming = parsed.state && typeof parsed.state === 'object' ? parsed.state : parsed;
            const validKeys = ['attempts', 'flashcardProgress', 'bookmarks', 'notes', 'examHistory'];
            const hasKnownKey = validKeys.some(k => Object.prototype.hasOwnProperty.call(incoming, k));
            if (!hasKnownKey) throw new Error('Schema mismatch: missing Mayat Study Hub progress fields');
            if (incoming.attempts && typeof incoming.attempts !== 'object') throw new Error('Invalid attempts structure');
            if (incoming.flashcardProgress && typeof incoming.flashcardProgress !== 'object') throw new Error('Invalid flashcardProgress structure');
            state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), incoming);
            if (parsed.moduleStorage && typeof parsed.moduleStorage === 'object') {
              Object.entries(parsed.moduleStorage).forEach(([k, v]) => {
                if (k.startsWith('mayat_') && k !== 'mayat_rtpt_keys_v1' && k !== 'mayat_fcpaed_supa_cfg_v9' && typeof v === 'string') {
                  try { localStorage.setItem(k, v); } catch (_) {}
                }
              });
            }
            if (parsed.wardBeds && window.WARD_BEDS_MODULE && typeof window.WARD_BEDS_MODULE.importBedsFromBackup === 'function') {
              window.WARD_BEDS_MODULE.importBedsFromBackup(parsed.wardBeds);
            }
            saveState(true); render(); showToast('Full progress backup (all modules) validated & restored!');
          } catch (e) { showToast('Import rejected: ' + (e.message || 'Invalid backup JSON')); }
        };
        reader.readAsText(file);
      },
      setMcqQuickMode(mode) {
        activeBankFilters.mode = mode;
        activeBankFilters.page = 1;
        render();
      },
      openMcqCategory(catId) { activeBankFilters.exactId = null; activeBankFilters.spec = catId || 'all'; activeBankFilters.subspec = 'all'; activeBankFilters.mode = 'all'; activeBankFilters.tier = 'all'; activeBankFilters.query = ''; activeBankFilters.page = 1; render(); },
      toggleCustomExamSheet() {
        v39ExamBuilder.open = !v39ExamBuilder.open;
        render();
      },
      toggleCustomExamCat(catId) {
        if (!catId || catId === 'all') {
          v39ExamBuilder.specs = [];
        } else {
          const i = v39ExamBuilder.specs.indexOf(catId);
          if (i >= 0) v39ExamBuilder.specs.splice(i, 1);
          else v39ExamBuilder.specs.push(catId);
        }
        render();
      },
      setCustomExamOpt(k, v) {
        v39ExamBuilder[k] = v;
        render();
      },
      launchV39CustomExam() {
        const count = Number(v39ExamBuilder.count) || 20;
        const mins = Math.max(10, Math.round(count * 1.2));
        const specLabel = v39ExamBuilder.specs.length
          ? `${v39ExamBuilder.specs.length} Selected Categor${v39ExamBuilder.specs.length === 1 ? 'y' : 'ies'}`
          : 'All Categories';
        v39ExamBuilder.open = false;
        this.startV39Exam({
          mode: v39ExamBuilder.mode || 'timed',
          count,
          mins,
          specs: v39ExamBuilder.specs.slice(),
          pool: v39ExamBuilder.pool || 'all',
          title: `Custom Exam · ${specLabel} (${count} Q)`
        });
      },
      toggleMcqStrike(qid, optKey, ev) {
        if (ev && ev.stopPropagation) ev.stopPropagation();
        const k = qid + '__' + optKey;
        mcqStruckOut[k] = !mcqStruckOut[k];
        render();
      },
      toggleMasteryGrid() {
        v418ShowMasteryGrid = !v418ShowMasteryGrid;
        render();
      },
      startTopicMastery(specId) {
        const sObj = (DB.specialties || []).find(s => s.id === specId);
        const sName = sObj ? sObj.name : specId;
        this.startV39Exam({
          mode: 'instant',
          prioritiseHard: true,
          count: 15,
          specs: [specId],
          pool: 'unseen',
          title: `Topic Mastery: ${sName} (Learn → Pro)`
        });
      },
      startV39Exam(opts) {
        const cfg = opts || {};
        const specs = Array.isArray(cfg.specs) ? cfg.specs.filter(s => s && s !== 'all') : [];
        const poolMode = cfg.pool || 'all';
        const count = Number(cfg.count) || 20;
        const mode = cfg.mode || 'timed';
        let pool = (Array.isArray(cfg.customPool) && cfg.customPool.length) ? cfg.customPool.slice() : (DB.questions || []).slice();
        if (!cfg.customPool && specs.length) pool = pool.filter(q => specs.includes(q.specialty_id));
        if (cfg.hardOnly) {
          const hardPool = pool.filter(q => q.difficulty === 'FCPaed Hard');
          if (hardPool.length) pool = hardPool;
        }
        if (poolMode === 'unseen') {
          const unseen = pool.filter(q => !state.attempts[q.id]);
          if (unseen.length) pool = unseen;
        } else if (poolMode === 'incorrect') {
          pool = pool.filter(q => state.attempts[q.id] && !state.attempts[q.id].correct);
        }
        if (!pool.length) {
          showToast('No questions match that selection — try switching pool to All.');
          return;
        }
        let selected;
        if (cfg.hardOnly || cfg.prioritiseHard) {
          const curated = shuffleArr(pool.filter(q => String(q.id).startsWith('FCP_HARD_')));
          const rest = shuffleArr(pool.filter(q => !String(q.id).startsWith('FCP_HARD_')));
          selected = curated.concat(rest).slice(0, Math.min(count, pool.length));
        } else {
          selected = shuffleArr(pool).slice(0, Math.min(count, pool.length));
        }
        const shuffleMap = {};
        selected.forEach(q => { shuffleMap[q.id] = safeShuffleOptions(q.options); });
        if (mode === 'instant') {
          activeQuiz = {
            title: cfg.title || `Custom Instant Feedback (${selected.length} Q)`,
            mode: 'practice',
            questions: selected,
            idx: 0,
            answers: {},
            shuffleMap
          };
          navigate('quizzes');
          return;
        }
        const mins = Number(cfg.mins) || Math.max(10, Math.round(selected.length * 1.2));
        if (activeExam && activeExam.timerHandle) clearInterval(activeExam.timerHandle);
        activeExam = {
          id: 'exam-' + Date.now(),
          scope: specs.length === 1 ? specs[0] : (specs.length > 1 ? specs.join(', ') : 'all'),
          title: cfg.title || `Timed Exam (${selected.length} Q)`,
          questions: selected,
          shuffleMap,
          idx: 0,
          answers: {},
          flagged: {},
          totalSec: mins * 60,
          remainingSec: mins * 60,
          submitted: false,
          reviewFilter: 'all',
          timerHandle: null
        };
        activeExam.timerHandle = setInterval(() => {
          if (!activeExam || activeExam.submitted) { clearInterval(activeExam.timerHandle); return; }
          activeExam.remainingSec--;
          const el = document.getElementById('examCountdown');
          if (el) el.textContent = formatMMSS(activeExam.remainingSec);
          if (activeExam.remainingSec <= 0) {
            clearInterval(activeExam.timerHandle);
            window.HUB.submitMockExam(true);
          }
        }, 1000);
        navigate('mock-exam');
      },
      setMcqBankTier(tier) {
        activeBankFilters.tier = tier || 'all';
        activeBankFilters.page = 1;
        render();
      },
      shuffleMcqBank() {
        const arr = DB.questions;
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
        }
        activeBankFilters.page = 1;
        render();
        showToast('Questions randomised across Practice & Exam Prep');
      },
      setQuizTier(tier) {
        v9Ui.quizTier = tier || 'practice';
        render();
      },
      setExamTier(tier) {
        v9Ui.examTier = tier || 'exam_prep';
        render();
      },
      renderCurrentView() { render(); },
      getActiveUser() { return getActiveUser(); },
      setAppMode(mode, fromGate) {
        const isWork = mode === 'work' || mode === 'ward';
        document.documentElement.classList.toggle('ward-mode', isWork);
        document.documentElement.classList.toggle('home-mode', !isWork);
        try {
          localStorage.setItem('mayat_work_mode_v21', isWork ? 'ward' : 'home');
          sessionStorage.setItem('mayat_mode_selected_v26_1', '1');
        } catch (e) {}
        const hBtn = document.getElementById('modeBtnHome');
        const wBtn = document.getElementById('modeBtnWork');
        if (hBtn && wBtn) {
          hBtn.className = !isWork
            ? 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition flex items-center gap-1 bg-teal-700 text-white shadow-sm'
            : 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition flex items-center gap-1 text-slate-700 hover:text-slate-900';
          wBtn.className = isWork
            ? 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition flex items-center gap-1 bg-teal-700 text-white shadow-sm'
            : 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition flex items-center gap-1 text-slate-700 hover:text-slate-900';
        }
        // Hide empty sidebar section containers in current mode
        const nav = document.getElementById('mainNav');
        if (nav) {
          nav.querySelectorAll(':scope > div').forEach(sec => {
            const items = Array.from(sec.querySelectorAll('.nav-item'));
            const anyVisible = items.some(it => {
              const g = it.getAttribute('data-mode-group') || 'home';
              return g === 'both' || (isWork ? g === 'ward' : g === 'home');
            });
            sec.style.display = anyVisible ? '' : 'none';
          });
        }
        if (fromGate) {
          currentView = 'dashboard';
        }
        if (isWork && window.WARD_BEDS_MODULE && typeof window.WARD_BEDS_MODULE.syncActiveBedToModules === 'function') {
          window.WARD_BEDS_MODULE.syncActiveBedToModules();
        }
        render();
        if (!fromGate) {
          showToast(isWork ? '@Work Mode: Ward beds, dosing & bedside tools active' : '@Home Mode: Study guides, books, MCQs & SRS active');
        }
      },
      selectEntryMode(mode) {
        this.setAppMode(mode, true);
      },
      toggleWorkMode() {
        const isWork = document.documentElement.classList.contains('ward-mode');
        this.setAppMode(isWork ? 'home' : 'work', false);
      },
      onWardBedChanged() {
        const stripRoot = document.getElementById('wardBedStripRoot');
        const isCockpit = !!(document.body && document.body.classList && document.body.classList.contains('v37-cockpit-active'));
        if (stripRoot && isCockpit) { stripRoot.innerHTML = ''; } else if (stripRoot && document.documentElement.classList.contains('ward-mode') && window.WARD_BEDS_MODULE && currentView !== 'dashboard' && currentView !== 'account') {
          stripRoot.innerHTML = window.WARD_BEDS_MODULE.renderBedStrip();
        }
        if (currentView === 'dashboard' || ['dosing-calculator', 'fluids-dka', 'crash-card', 'abx-stewardship', 'paed-protocols', 'realtime-pt'].includes(currentView)) {
          render();
        }
      },
      openEmergency(key) {
        if (key === 'dka') {
          if (window.FLUIDS_DKA_MODULE) window.FLUIDS_DKA_MODULE.openDka();
          else navigate('fluids-dka');
          return;
        }
        if (window.APLS_MODULE && typeof window.APLS_MODULE.openAlgorithmByKey === 'function') {
          const map = {
            'cardiac-arrest': 'asystole|cardiac-arrest|vf-pvt',
            'status-epilepticus': 'convulsing|status-epilepticus|seizure',
            'anaphylaxis': 'anaphylaxis'
          };
          window.APLS_MODULE.openAlgorithmByKey(map[key] || key);
        } else {
          navigate('apls');
        }
      },
      jumpFromGlobalSearch(view, specId, anchorText) {
        const box = document.getElementById('globalSearchResults');
        if (box) box.classList.add('hidden');
        const inp = document.getElementById('globalSearchInput');
        if (inp) inp.value = '';
        if (specId) activeSpecId = specId;
        if (view === 'library' && window.MINDMAP_MODULE && typeof window.MINDMAP_MODULE.setViewMode === 'function') {
          window.MINDMAP_MODULE.setViewMode('classic', true);
        }
        navigate(view);
        if (anchorText) this.scrollToExactAnchor(anchorText);
      }
    });

    // Global Search handler (v21.0: Fuzzy Matching + SA/UK <-> US Medical Synonym Map)
    const MEDICAL_SYNONYMS = [
      ['aciclovir', 'acyclovir'],
      ['adrenaline', 'epinephrine'],
      ['noradrenaline', 'norepinephrine'],
      ['paracetamol', 'acetaminophen', 'panado'],
      ['colestyramine', 'cholestyramine'],
      ['furosemide', 'frusemide', 'lasix'],
      ['lignocaine', 'lidocaine'],
      ['salbutamol', 'albuterol', 'ventolin'],
      ['phenobarbitone', 'phenobarbital'],
      ['co-trimoxazole', 'cotrimoxazole', 'tmp-smx', 'bactrim'],
      ['co-amoxiclav', 'amoxicillin/clavulanate', 'augmentin'],
      ['oedema', 'edema'],
      ['anaemia', 'anemia'],
      ['diarrhoea', 'diarrhea'],
      ['paediatric', 'pediatric'],
      ['haemorrhage', 'hemorrhage'],
      ['leukaemia', 'leukemia'],
      ['ibuprofen', 'brufen'],
      ['ceftriaxone', 'rocephin']
    ];

    function expandSearchTerms(rawQuery) {
      const base = rawQuery.trim().toLowerCase();
      const terms = new Set([base]);
      MEDICAL_SYNONYMS.forEach(group => {
        if (group.some(w => base.includes(w) || w.includes(base))) {
          group.forEach(w => {
            terms.add(w);
            group.forEach(orig => {
              if (base.includes(orig)) terms.add(base.replace(orig, w));
            });
          });
        }
      });
      return Array.from(terms);
    }

    function fuzzyMatches(haystack, terms) {
      const h = (haystack || '').toLowerCase();
      for (const t of terms) {
        if (h.includes(t)) return true;
        const toks = t.split(/\s+/).filter(x => x.length >= 2);
        if (toks.length > 1 && toks.every(tok => h.includes(tok))) return true;
      }
      return false;
    }

    window.HUB_SEARCH_SYNONYMS = MEDICAL_SYNONYMS;

    (function initGlobalSearch() {
      const inp = document.getElementById('globalSearchInput');
      const box = document.getElementById('globalSearchResults');
      if (!inp || !box) return;
      // Restore saved @Home/@Work mode & show Entry Gate once per session
      try {
        const savedMode = localStorage.getItem('mayat_work_mode_v21') === 'ward' ? 'work' : 'home';
        const seenGate = sessionStorage.getItem('mayat_mode_selected_v26_1') === '1';
        if (typeof HUB.setAppMode === 'function') {
          const isWork = savedMode === 'work';
          document.documentElement.classList.toggle('ward-mode', isWork);
          document.documentElement.classList.toggle('home-mode', !isWork);
          const hBtn = document.getElementById('modeBtnHome');
          const wBtn = document.getElementById('modeBtnWork');
          if (hBtn && wBtn) {
            hBtn.className = !isWork
              ? 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition flex items-center gap-1 bg-teal-700 text-white shadow-sm'
              : 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition flex items-center gap-1 text-slate-700 hover:text-slate-900';
            wBtn.className = isWork
              ? 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition flex items-center gap-1 bg-teal-700 text-white shadow-sm'
              : 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition flex items-center gap-1 text-slate-700 hover:text-slate-900';
          }
          const nav = document.getElementById('mainNav');
          if (nav) {
            nav.querySelectorAll(':scope > div').forEach(sec => {
              const items = Array.from(sec.querySelectorAll('.nav-item'));
              const anyVisible = items.some(it => {
                const g = it.getAttribute('data-mode-group') || 'home';
                return g === 'both' || (isWork ? g === 'ward' : g === 'home');
              });
              sec.style.display = anyVisible ? '' : 'none';
            });
          }
        }
        // v39.0: Open straight into the app — no blocking startup modal.
      } catch (e) {}

      const WORKBENCH_INDEX = [
        { view: 'scanner', title: 'Multimodal Clinical Image Analysis Scanner (Snap, Upload & Analyze)', kw: 'scanner snap camera photo upload analyze cxr chest x-ray ecg blood gas lab fbc ue lft crp pdf document vision' },
        { view: 'neonatal-workbench', title: 'Neonatology Workbench (Bilirubin PT/ET, TPN/GIR, SA Neonatal Resus, Thompson HIE)', kw: 'neonatal bilirubin phototherapy exchange gir tpn dextrose sarnat hie uvc uac ett' },
        { view: 'fluids-dka', title: 'Fluids, SAM Safety & DKA Two-Bag Engine (SA STG Sec 2.4.1 & 7.5.2.2)', kw: 'fluids maintenance holliday segar deficit sam malnutrition resomal f75 f100 dka diabetic ketoacidosis two bag insulin potassium kcl sodium' },
        { view: 'ventilators', title: 'SA Paediatric & Neonatal Ventilator Mastery & Bedside Workbench (SA STG Ch. 23)', kw: 'ventilator ventilation cpap bubble cpap hfnc hfov oscillator pards palicc oi osi peep pip driving pressure compliance dopes extubation intubation rsi' },
        { view: 'crash-card', title: 'Paediatric Crash Card, CPR Timer & Syringe-Driver Infusions (SA STG Ch. 23 & APLS 7e)', kw: 'crash cardiac arrest cpr timer adrenaline defib joules status epilepticus anaphylaxis infusion syringe driver noradrenaline dobutamine dopamine milrinone pge1 morphine fentanyl midazolam ketamine' },
        { view: 'tox-blood', title: 'SA Paediatric Toxicology, Envenomation & Blood Products (SA STG Ch. 20)', kw: 'toxicology poisoning organophosphate atropine doubling paracetamol nac acetylcysteine paraffin caustic snakebite scorpion antivenom blood transfusion packed red cells platelets ffp cryo exchange' },
        { view: 'abx-stewardship', title: 'SA Empiric Sepsis & Antimicrobial Stewardship Selector (SA STG)', kw: 'sepsis antibiotics antimicrobial stewardship neonatal early onset late onset hai esbl mrsa meningitis ceftriaxone cefotaxime ampicillin gentamicin pip tazo amikacin meropenem vancomycin sam febrile neutropenia' },
        { view: 'tb-hiv-corner', title: 'TB & HIV Corner (SA 2026 Consolidated HIV & 2024 Paediatric TB • 50 MCQs & 50 Flashcards)', kw: 'tb hiv aids pald ald tld hei 50 cpt ahd dtg creatinine dlt drt adrec shine 4 month symptom score 11 tbm miliary hydrocephalus hyponatraemia table 10 bcg repeat dili mcq flashcards' },
        { view: 'palf-guide', title: 'Paediatric Acute Liver Failure (PALF) — SA STG 2.3.9 & 2-Bag IV NAC', kw: 'palf acute liver failure inr vitamin k ffp gald galactosaemia hsv aciclovir tyrosinaemia succinylacetone hlh impila wilson ammonia cerebral oedema nac 2 bag 20 hour gir' },
        { view: 'realtime-pt', title: 'Real Time PT — See the Patient With Me (SA STG + AI Co-Pilot)', kw: 'real time pt patient bedside co pilot weight age height bsa vitals sbar gemini pro openai claude stg' },
        { view: 'specialty-emergencies', title: 'Haem-Onc, Endocrine & Acute Renal/HTN Emergencies (BSA Auto-Calc)', kw: 'haem onc tumour lysis tls rasburicase hyperleukocytosis mediastinal mass svc cord compression sickle cell adrenal crisis cah hydrocortisone critical sample hypoglycaemia thyroid storm hypocalcaemia hypertensive emergency 25% nephrotic prednisone albumin sbp hus agn' },
        { view: 'growth-bp', title: 'Growth Z-Scores (WHO LMS), Paediatric BP Centiles & Schwartz eGFR / KDIGO AKI', kw: 'growth z score waz haz baz muac stunting bp blood pressure hypertension egfr schwartz aki kdigo renal creatinine urine' },
        { view: 'hiv-tb', title: 'SA Paediatric HIV/ART (2026 ALD/TLD) & TB/TBM/TPT Prescriber', kw: 'hiv art ald tld pdtg dolutegravir rifampicin tb tuberculosis ds-tb tbm meningitis tpt 3hp 3rh pmtct cotrimoxazole' },
        { view: 'paed-protocols', title: 'Paediatric Burns, NAI/J88/PEP, ARF/RHD, Kawasaki & Pain/Sedation', kw: 'burns lund browder parkland tbsa nai child abuse form 22 skeletal survey j88 pep ald tld rheumatic fever jones benzathine kawasaki ivig aspirin pain sedation ketamine midazolam' },
        { view: 'sound-lab', title: 'Paediatric Auscultation & Airway Sound Lab (Ear Training)', kw: 'auscultation sound lab stridor wheeze crepitations vsd murmur pda machinery s3 gallop ear training' },
        { view: 'safety-triage', title: 'Spot the Fatal Order & 5-Bed Emergency Triage Sorter (Ward/NICU/PICU)', kw: 'fatal order ward round safety radar 5 bed triage sorter nicu picu prioritisation' },
        { view: 'iv-clash-guard', title: 'Live IV Y-Site & PK Interaction Clash Guard', kw: 'iv y site compatibility precipitation ceftriaxone calcium dtg rifampicin magnesium adrenaline bicarbonate valproate mitochondrial' },
        { view: 'trajectory-engine', title: 'Serial Trajectory Engine (Time-1 vs Time-2 Delta Brain)', kw: 'serial trajectory delta abg dka anion gap sodium correction rate palf alt inr' },
        { view: 'growth-detective', title: 'Growth & OFC Curve Detective (20s WHO Pattern Drill)', kw: 'growth curve ofc head circumference hydrocephalus tbm faltering short stature microcephaly' }
      ];

      let _searchDebounce = null;
      const runGlobalSearch = () => {
        const rawQ = inp.value.trim();
        if (rawQ.length < 2) { box.classList.add('hidden'); return; }
        const pendingSearch = ensureDatasets(['nelson', 'stg', 'curated']);
        if (pendingSearch) {
          pendingSearch.then(() => {
            if (window.SMART_SEARCH && typeof window.SMART_SEARCH.invalidate === 'function') {
              window.SMART_SEARCH.invalidate();
            }
            if (inp.value.trim() === rawQ) runGlobalSearch();
          }).catch(() => {});
        }
        if (window.SMART_SEARCH && typeof window.SMART_SEARCH.renderResults === 'function') {
          window.SMART_SEARCH.renderResults(rawQ, box);
          return;
        }
        box.innerHTML = '<div class="text-xs text-slate-500 py-2 text-center">Search engine loading…</div>';
        box.classList.remove('hidden');
      };
      inp.addEventListener('input', () => {
        clearTimeout(_searchDebounce);
        _searchDebounce = setTimeout(runGlobalSearch, 60);
      });
      inp.addEventListener('focus', () => {
        if (inp.value.trim().length >= 2) runGlobalSearch();
      });
      inp.addEventListener('keydown', (e) => {
        if (window.SMART_SEARCH && typeof window.SMART_SEARCH.handleKeydown === 'function') {
          window.SMART_SEARCH.handleKeydown(e);
        }
      });
      box.addEventListener('keydown', (e) => {
        if (window.SMART_SEARCH && typeof window.SMART_SEARCH.handleKeydown === 'function') {
          window.SMART_SEARCH.handleKeydown(e);
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
          const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
          const editable = document.activeElement && document.activeElement.isContentEditable;
          if (tag !== 'input' && tag !== 'textarea' && tag !== 'select' && !editable) {
            e.preventDefault();
            inp.focus();
            inp.select();
          }
        }
      });
      document.addEventListener('click', e => { if (!box.contains(e.target) && e.target !== inp) box.classList.add('hidden'); });
    })();

    // Auto-init Supabase session on startup if configured
    (async function bootCloudSync() {
      updateTopBarUI();
      if (initSupabaseClient() && supaClient) {
        try {
          const { data } = await supaClient.auth.getSession();
          if (data && data.session && data.session.user) {
            supaUser = data.session.user;
            state = loadState();
            await pullStateFromCloud();
            updateTopBarUI();
          }
        } catch (e) {}
      }
    })();

    // ================= v10 STATE & 3 NEW FELLOWSHIP HUBS =================
    let v10Ui = {
      labTab: 'data',
      dataIdx: 0,
      dataReveal: false,
      dataTimerSec: 600,
      dataTimerHandle: null,
      rthbAnswers: {},
      dosingIdx: 0,
      dosingReveal: false,
      vivaIdx: 0,
      vivaSec: 60,
      vivaHandle: null,
      vivaRecording: false,
      vivaAudioUrl: '',
      vivaChecked: {},
      specModId: 'sp-pharm',
      tutorQuery: '',
      tutorDepth: 'fellowship', // 'simple' | 'fellowship'
      tutorHistory: [],
      tutorApiKey: ''
    };
    let mediaRec = null;
    let mediaChunks = [];

    // 1. FELLOWSHIP EXAM LAB (5 Labs)
    function renderExamLab() {
      const f = CURATED.v10_fellowship || {};
      const tab = v10Ui.labTab;
      const tabs = [
        ['data', '1. Timed Data & SAQs (7)'],
        ['viva', '2. Oral Viva & Audio Recorder'],
        ['rthb', '3. RTHB & EPI-SA Catch-Up'],
        ['dosing', '4. SA EML Dosing Rapid-Fire'],
        ['deltas', '5. SA Guideline Deltas (2023–26)'],
        ['spotter', '6. 60-Sec Visual Spotter (15)'],
        ['serial-labs', '7. Dynamic Serial Labs (48h)'],
        ['blood-gas', '8. Interactive Blood Gas Lab']
      ];

      let body = '';
      if (tab === 'data') {
        const list = f.data_stations || [];
        const cur = list[v10Ui.dataIdx] || list[0];
        body = `
          <div class="space-y-4">
            <div class="flex flex-wrap gap-1.5">
              ${list.map((d, i) => `<button type="button" onclick="HUB.setDataStation(${i})" class="px-3 py-1.5 rounded-xl text-xs font-semibold border ${i === v10Ui.dataIdx ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'} min-h-[44px]">S${i + 1}: ${esc(d.category)}</button>`).join('')}
            </div>
            ${cur ? `
              <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-900">${esc(cur.category)}</span>
                    <h3 class="text-lg font-extrabold text-slate-900 mt-1">${esc(cur.title)}</h3>
                  </div>
                  <div class="flex items-center gap-2">
                    <span id="dataTimerDisp" class="font-mono text-sm font-bold px-3 py-1 rounded-xl bg-slate-900 text-teal-300">${formatMMSS(v10Ui.dataTimerSec)}</span>
                    <button type="button" onclick="HUB.toggleDataTimer()" class="px-3 py-1.5 rounded-xl bg-teal-700 text-white text-xs font-bold min-h-[44px]">${v10Ui.dataTimerHandle ? 'Pause' : 'Start 10m Timer'}</button>
                    <button type="button" onclick="HUB.resetDataTimer()" class="px-2.5 py-1.5 rounded-xl border border-slate-300 text-xs min-h-[44px]">Reset</button>
                  </div>
                </div>
                <p class="text-sm text-slate-800 leading-relaxed">${esc(cur.vignette)}</p>
                <div class="overflow-x-auto">
                  <table class="w-full text-xs text-left border border-slate-200 rounded-xl overflow-hidden">
                    <thead class="bg-slate-900 text-white"><tr>${cur.table_headers.map(h => `<th class="px-3 py-2 font-bold">${esc(h)}</th>`).join('')}</tr></thead>
                    <tbody class="divide-y divide-slate-200">${cur.table_rows.map(r => `<tr class="hover:bg-slate-50">${r.map((c, ci) => `<td class="px-3 py-2 ${ci === 0 ? 'font-bold text-slate-900' : 'text-slate-700'}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
                  </table>
                </div>
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div class="text-xs font-bold uppercase text-slate-500">Examiner SAQ Prompts</div>
                  ${cur.questions.map(q => `<div class="text-sm font-semibold text-slate-900">${esc(q)}</div>`).join('')}
                  <textarea rows="4" placeholder="Draft your concise fellowship-level answers & calculations here before revealing the consultant rubric..." class="mt-2 w-full p-3 rounded-xl border border-slate-300 bg-white text-xs"></textarea>
                </div>
                <div class="flex flex-wrap gap-2">
                  <button type="button" onclick="HUB.toggleDataReveal()" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">${v10Ui.dataReveal ? 'Hide Consultant Marking Rubric' : 'Reveal Consultant Marking Rubric'}</button>
                  <button type="button" onclick="HUB.openTopicRevisionNote('${cur.specialty_id}')" class="px-3.5 py-2 rounded-xl border border-teal-300 text-teal-800 text-xs font-semibold hover:bg-teal-50">Open Linked Topic Note</button>
                </div>
                ${v10Ui.dataReveal ? `
                  <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2 fade-in">
                    <div class="text-xs font-extrabold uppercase text-emerald-900">Consultant Model Rubric &amp; Marking Key</div>
                    <ul class="list-disc pl-4 text-xs text-emerald-950 space-y-1.5 leading-relaxed">${cur.rubric.map(r => `<li>${formatInlineLead(esc(r))}</li>`).join('')}</ul>
                    <div class="text-[11px] text-emerald-800 pt-1 border-t border-emerald-200">Reference: ${esc(cur.ref)}</div>
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </div>
        `;
      } else if (tab === 'viva') {
        const list = f.viva_scenarios || [];
        const cur = list[v10Ui.vivaIdx] || list[0];
        body = `
          <div class="space-y-4">
            <div class="flex flex-wrap gap-2">
              ${list.map((v, i) => `<button type="button" onclick="HUB.setVivaIdx(${i})" class="px-3 py-1.5 rounded-xl text-xs font-semibold border ${i === v10Ui.vivaIdx ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-200'} min-h-[44px]">${esc(v.type)}</button>`).join('')}
            </div>
            ${cur ? `
              <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-900">${esc(cur.type)}</span>
                    <h3 class="text-lg font-extrabold text-slate-900 mt-1">${esc(cur.title)}</h3>
                  </div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span id="vivaTimerDisp" class="font-mono text-sm font-bold px-3 py-1 rounded-xl bg-slate-900 text-amber-300">${formatMMSS(v10Ui.vivaSec)}</span>
                    <button type="button" onclick="HUB.startVivaTimer(60)" class="px-2.5 py-1.5 rounded-xl bg-teal-700 text-white text-xs font-bold min-h-[44px]">60s Summary</button>
                    <button type="button" onclick="HUB.startVivaTimer(300)" class="px-2.5 py-1.5 rounded-xl bg-slate-800 text-white text-xs font-bold min-h-[44px]">5m Viva</button>
                    <button type="button" onclick="HUB.toggleVivaRecord()" class="px-3 py-1.5 rounded-xl ${v10Ui.vivaRecording ? 'bg-rose-600 text-white animate-pulse' : 'bg-rose-100 text-rose-900'} text-xs font-bold min-h-[44px]">${v10Ui.vivaRecording ? 'Stop Recording' : 'Record Voice'}</button>
                  </div>
                </div>
                <p class="text-sm text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">${esc(cur.prompt)}</p>
                ${v10Ui.vivaAudioUrl ? `<div class="p-3 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-between gap-3"><span class="text-xs font-bold text-sky-900">Your Recorded Presentation (Play back &amp; critique against anchors below):</span><audio controls src="${v10Ui.vivaAudioUrl}" class="h-8"></audio></div>` : ''}
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                    <div class="text-xs font-extrabold uppercase text-emerald-900">CMSA Anchor Statements (Self-Check)</div>
                    ${cur.anchors.map((a, ai) => {
                      const k = cur.id + '_' + ai;
                      return `<label class="flex items-start gap-2 text-xs text-emerald-950 cursor-pointer"><input type="checkbox" ${v10Ui.vivaChecked[k] ? 'checked' : ''} onchange="HUB.toggleVivaCheck('${k}')" class="mt-0.5 accent-emerald-700" /><span>${esc(a)}</span></label>`;
                    }).join('')}
                  </div>
                  <div class="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-2">
                    <div class="text-xs font-extrabold uppercase text-rose-900">Automatic-Fail Killers (Avoid!)</div>
                    <ul class="list-disc pl-4 text-xs text-rose-950 space-y-1.5">${cur.killers.map(k => `<li>${esc(k)}</li>`).join('')}</ul>
                  </div>
                </div>
              </div>
            ` : ''}
          </div>
        `;
      } else if (tab === 'rthb') {
        body = `
          <div class="space-y-4">
            ${(f.rthb_scenarios || []).map(sc => {
              const picked = v10Ui.rthbAnswers[sc.id];
              return `
                <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                  <h3 class="font-bold text-base text-slate-900">${esc(sc.title)}</h3>
                  <p class="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">${esc(sc.vignette)}</p>
                  <div class="text-xs font-bold text-teal-800">${esc(sc.question)}</div>
                  <div class="space-y-2">
                    ${sc.choices.map((ch, ci) => {
                      let cls = 'border-slate-200 hover:border-teal-400 bg-white';
                      if (picked !== undefined) {
                        if (ci === sc.correct_idx) cls = 'border-emerald-500 bg-emerald-50 font-semibold';
                        else if (ci === picked) cls = 'border-rose-400 bg-rose-50';
                      }
                      return `<button type="button" onclick="HUB.answerRthb('${sc.id}', ${ci})" class="w-full text-left p-3 rounded-xl border text-xs ${cls}">${esc(ch)}</button>`;
                    }).join('')}
                  </div>
                  ${picked !== undefined ? `<div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950">${formatInlineLead(esc(sc.explanation))}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else if (tab === 'dosing') {
        const list = f.dosing_drills || [];
        const cur = list[v10Ui.dosingIdx] || list[0];
        body = cur ? `
          <div class="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden">
            <div class="px-5 py-3 bg-slate-900 text-white flex items-center justify-between text-xs">
              <span class="px-2 py-0.5 rounded bg-teal-600 font-bold">${esc(cur.cat)}</span>
              <span class="font-mono text-teal-300">SA EML Rapid-Fire ${v10Ui.dosingIdx + 1} / ${list.length}</span>
            </div>
            <div class="p-6 space-y-5">
              <p class="text-base font-bold text-slate-900">${esc(cur.q)}</p>
              ${v10Ui.dosingReveal ? `
                <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-950 font-medium fade-in">${esc(cur.a)}</div>
              ` : `
                <button type="button" onclick="HUB.revealDosing()" class="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Reveal Exact SA EML Dose</button>
              `}
              <div class="flex justify-between pt-3 border-t border-slate-100 text-xs">
                <button type="button" onclick="HUB.stepDosing(-1)" class="px-3.5 py-2 rounded-xl border border-slate-300 font-semibold">← Previous</button>
                <button type="button" onclick="HUB.stepDosing(1)" class="px-3.5 py-2 rounded-xl bg-slate-900 text-white font-semibold">Next Dose →</button>
              </div>
            </div>
          </div>
        ` : '';
      } else if (tab === 'deltas') {
        body = `
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-5 py-3.5 bg-teal-900 text-white">
              <h3 class="font-bold text-sm">South African Guideline Delta Tracker (2023–2026)</h3>
              <p class="text-[11px] text-teal-200">High-yield shifts where older notes or international texts conflict with current South African paediatric expectations</p>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-xs text-left">
                <thead class="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr><th class="px-4 py-2.5 font-bold">Clinical Domain</th><th class="px-4 py-2.5 font-bold">Older / Outdated Practice</th><th class="px-4 py-2.5 font-bold">Current SA Practice (2023–2026)</th><th class="px-4 py-2.5 font-bold">Guideline Source</th></tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${(f.sa_guideline_deltas || []).map(d => `
                    <tr class="hover:bg-slate-50">
                      <td class="px-4 py-3 font-bold text-slate-900">${esc(d.domain)}</td>
                      <td class="px-4 py-3 text-rose-800 bg-rose-50/40">${esc(d.old)}</td>
                      <td class="px-4 py-3 text-emerald-950 bg-emerald-50/40">${formatInlineLead(esc(d.current))}</td>
                      <td class="px-4 py-3 text-slate-600 font-medium">${esc(d.ref)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }

      if (tab === 'spotter') {
        body = renderSpotterLab();
      } else if (tab === 'serial-labs') {
        body = renderSerialLabInterpreter();
      } else if (tab === 'blood-gas') {
        body = window.BLOOD_GAS_MODULE ? window.BLOOD_GAS_MODULE.renderView() : '';
      }
      return `
        <div class="space-y-5">
          <div>
            <h2 class="text-xl font-extrabold text-slate-900">Paediatric Clinical Exam Lab</h2>
            <p class="text-xs text-slate-500">Timed written data interpretation, oral viva recorder, RTHB/EPI-SA catch-up simulator, SA EML rapid-fire dosing, and 2023–2026 SA guideline deltas</p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${tabs.map(([id, lbl]) => `<button type="button" onclick="HUB.setLabTab('${id}')" class="px-3.5 py-2 rounded-xl text-xs font-semibold border ${tab === id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">${lbl}</button>`).join('')}
          </div>
          ${body}
        </div>
      `;
    }

    // 2. AI CLINICAL TUTOR (Grounded Instant Engine + Optional Live Gemini API + Draft Workflow)
    function renderAiTutor() {
      return `
        <div class="space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-xl font-extrabold text-slate-900">AI Clinical Tutor (Registrar → Fellowship)</h2>
              <p class="text-xs text-slate-500">Grounded in your ${getHubCounts().mcqs.toLocaleString()} MCQs, ${getHubCounts().notes} SA Compendia &amp; specialist notes, ${getHubCounts().cases} cases &amp; ${getHubCounts().guidelines} SA guidelines — works offline immediately, with optional live Gemini API mode</p>
            </div>
            <div class="flex items-center gap-2 text-xs">
              <button type="button" onclick="HUB.setTutorDepth('simple')" class="px-3 py-1.5 rounded-xl border font-semibold ${v10Ui.tutorDepth === 'simple' ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300'} min-h-[44px]">Simpler Explanation</button>
              <button type="button" onclick="HUB.setTutorDepth('fellowship')" class="px-3 py-1.5 rounded-xl border font-semibold ${v10Ui.tutorDepth === 'fellowship' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-300'} min-h-[44px]">Fellowship Deep-Dive</button>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <button type="button" onclick="HUB.runTutorAction('gaps')" class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 font-bold text-left hover:bg-rose-100">Diagnose My Knowledge Gaps<div class="font-normal text-[11px] text-rose-700">Based on your MCQ errors</div></button>
            <button type="button" onclick="HUB.runTutorAction('draft_mcq')" class="p-3 rounded-xl bg-fuchsia-50 border border-fuchsia-200 text-fuchsia-900 font-bold text-left hover:bg-fuchsia-100">Generate Draft Topic MCQ<div class="font-normal text-[11px] text-fuchsia-700">Queues for Admin QA approval</div></button>
            <button type="button" onclick="HUB.runTutorAction('ddx')" class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-bold text-left hover:bg-amber-100">Build DDx Table<div class="font-normal text-[11px] text-amber-700">From your query below</div></button>
            <button type="button" onclick="HUB.runTutorAction('guideline')" class="p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 font-bold text-left hover:bg-teal-100">Summarise SA Guideline<div class="font-normal text-[11px] text-teal-700">Current SA NDoH / ISPAD / GINA</div></button>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <div class="flex gap-2">
              <input id="tutorPromptInput" type="text" value="${esc(v10Ui.tutorQuery || '')}" placeholder="Ask any paediatric clinical concept (e.g. 'Explain CSW vs SIADH in TBM', 'DKA cerebral oedema', 'Tet spell physiology')..." class="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-teal-600" />
              <button type="button" onclick="HUB.submitTutorPrompt()" class="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold">Ask Tutor</button>
            </div>
            <details class="text-xs text-slate-500">
              <summary class="cursor-pointer font-semibold text-slate-600">Optional: Connect Live Gemini API Key (for open-ended conversational tutoring)</summary>
              <div class="mt-2 flex gap-2">
                <input id="tutorApiKeyInput" type="password" value="${esc(v10Ui.tutorApiKey || '')}" placeholder="Paste Gemini API Key (stored in browser memory only)" class="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs" />
                <button type="button" onclick="HUB.saveTutorApiKey()" class="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-semibold min-h-[44px]">Set Key</button>
              </div>
            </details>
          </div>

          <div class="space-y-3">
            ${v10Ui.tutorHistory.length ? v10Ui.tutorHistory.slice().reverse().map(msg => `
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2 fade-in">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                  <span class="font-bold text-sm text-slate-900">Q: ${esc(msg.q)}</span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-fuchsia-100 text-fuchsia-900">${esc(msg.mode)}</span>
                </div>
                <div class="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">${formatInlineLead(esc(msg.a))}</div>
                ${msg.ref ? `<div class="text-[11px] text-teal-800 pt-1.5 border-t border-slate-100">Grounded Reference: <a href="${esc(msg.ref.url)}" target="_blank" rel="noopener noreferrer" class="underline font-bold">${esc(msg.ref.label)} ↗</a></div>` : ''}
              </div>
            `).join('') : `
              <div class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
                Ask any paediatric concept above—or click <b>Ask AI Tutor</b> directly inside any Study Note or MCQ—for instant SA-guideline-grounded explanations.
              </div>
            `}
          </div>
        </div>
      `;
    }

    // 3. 14 POSTGRADUATE SPECIALIST MODULES
    function renderSpecialists() {
      const mods = (CURATED.v10_fellowship && CURATED.v10_fellowship.specialist_modules) || [];
      const cur = mods.find(m => m.id === v10Ui.specModId) || mods[0];
      return `
        <div class="space-y-5">
          <div>
            <h2 class="text-xl font-extrabold text-slate-900">Postgraduate Specialist Modules (14 Disciplines)</h2>
            <p class="text-xs text-slate-500">Registrar-to-fellowship subspecialty chapters with South African clinical considerations, examination pearls, and direct MCQ links</p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${mods.map(m => `<button type="button" onclick="HUB.setSpecMod('${m.id}')" class="px-3 py-1.5 rounded-xl text-xs font-semibold border ${cur && m.id === cur.id ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'} min-h-[44px]">${esc(m.title)}</button>`).join('')}
          </div>
          ${cur ? `
            <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">Paediatric Specialist Chapter • Reviewed 2026-12-11</span>
                  <h3 class="text-xl font-extrabold text-slate-900 mt-1">${esc(cur.title)}</h3>
                </div>
                <div class="flex flex-wrap gap-2 no-print">
                  <button type="button" onclick="HUB.startQuiz('random20', '${cur.specialty_id}')" class="px-3 py-1.5 rounded-xl bg-teal-700 text-white text-xs font-bold min-h-[44px]">Practice MCQs</button>
                  <button type="button" onclick="HUB.openRelatedFlashcards('${cur.specialty_id}')" class="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold min-h-[44px]">Flashcards</button>
                  <button type="button" onclick="if(window.MINDMAP_MODULE)MINDMAP_MODULE.openFromDom(document.querySelector('#viewRoot h3')?.textContent || 'Specialist Module', '#viewRoot', 'Specialist Modules')" class="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-extrabold min-h-[44px]">View as Mind Map</button>
                  <button type="button" onclick="HUB.exportTopicPdf()" class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold min-h-[44px]">Print PDF</button>
                </div>
              </div>
              <div class="study-reader sz-${state.readerSize || 'md'} space-y-4">
                <div><h4 class="sr-sec-head">Core Postgraduate Principles &amp; Clinical Management</h4><p>${esc(cur.summary)}</p></div>
                <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 text-sm"><div class="text-xs font-extrabold uppercase text-teal-800 mb-1">South African Clinical Considerations</div><p class="m-0 text-teal-950">${esc(cur.sa_notes)}</p></div>
                <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5"><div class="text-xs font-extrabold uppercase text-amber-900">Fellowship Examination Pearls</div><ul class="sr-list m-0">${cur.pearls.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
                <div class="text-xs text-slate-500">Authoritative Reference: <b>${esc(cur.ref)}</b></div>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    // Attach v10 HUB actions
    Object.assign(window.HUB, {
      setLabTab(t) { v10Ui.labTab = t; render(); },
      setDataStation(i) { v10Ui.dataIdx = i; v10Ui.dataReveal = false; HUB.resetDataTimer(); render(); },
      toggleDataReveal() { v10Ui.dataReveal = !v10Ui.dataReveal; render(); },
      toggleDataTimer() {
        if (v10Ui.dataTimerHandle) { clearInterval(v10Ui.dataTimerHandle); v10Ui.dataTimerHandle = null; render(); return; }
        v10Ui.dataTimerHandle = setInterval(() => {
          v10Ui.dataTimerSec = Math.max(0, v10Ui.dataTimerSec - 1);
          const el = document.getElementById('dataTimerDisp');
          if (el) el.textContent = formatMMSS(v10Ui.dataTimerSec);
          if (v10Ui.dataTimerSec === 0) { clearInterval(v10Ui.dataTimerHandle); v10Ui.dataTimerHandle = null; showToast('Data station time is up! Reveal the consultant rubric.'); }
        }, 1000);
        render();
      },
      resetDataTimer() { if (v10Ui.dataTimerHandle) { clearInterval(v10Ui.dataTimerHandle); v10Ui.dataTimerHandle = null; } v10Ui.dataTimerSec = 600; },
      setVivaIdx(i) { v10Ui.vivaIdx = i; v10Ui.vivaAudioUrl = ''; render(); },
      toggleVivaCheck(k) { v10Ui.vivaChecked[k] = !v10Ui.vivaChecked[k]; render(); },
      startVivaTimer(sec) {
        if (v10Ui.vivaHandle) clearInterval(v10Ui.vivaHandle);
        v10Ui.vivaSec = sec;
        v10Ui.vivaHandle = setInterval(() => {
          v10Ui.vivaSec = Math.max(0, v10Ui.vivaSec - 1);
          const el = document.getElementById('vivaTimerDisp');
          if (el) el.textContent = formatMMSS(v10Ui.vivaSec);
          if (v10Ui.vivaSec === 0) { clearInterval(v10Ui.vivaHandle); v10Ui.vivaHandle = null; showToast('Viva time elapsed!'); }
        }, 1000);
        render();
      },
      async toggleVivaRecord() {
        if (v10Ui.vivaRecording && mediaRec) { mediaRec.stop(); v10Ui.vivaRecording = false; render(); return; }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          mediaChunks = [];
          mediaRec = new MediaRecorder(stream);
          mediaRec.ondataavailable = e => { if (e.data.size > 0) mediaChunks.push(e.data); };
          mediaRec.onstop = () => {
            v10Ui.vivaAudioUrl = URL.createObjectURL(new Blob(mediaChunks, { type: 'audio/webm' }));
            stream.getTracks().forEach(t => t.stop());
            render();
          };
          mediaRec.start();
          v10Ui.vivaRecording = true;
          render();
          showToast('Recording oral presentation...');
        } catch (e) { showToast('Microphone permission unavailable — use the 60s timer & anchor checklist to practise aloud.'); }
      },
      answerRthb(id, ci) { v10Ui.rthbAnswers[id] = ci; render(); },
      revealDosing() { v10Ui.dosingReveal = true; render(); },
      stepDosing(delta) {
        const n = (CURATED.v10_fellowship?.dosing_drills || []).length || 1;
        v10Ui.dosingIdx = (v10Ui.dosingIdx + delta + n) % n;
        v10Ui.dosingReveal = false;
        render();
      },
      setSpecMod(id) { v10Ui.specModId = id; render(); },
      setTutorDepth(d) { v10Ui.tutorDepth = d; render(); },
      saveTutorApiKey() { v10Ui.tutorApiKey = (document.getElementById('tutorApiKeyInput')?.value || '').trim(); showToast(v10Ui.tutorApiKey ? 'Gemini API Key set for this session' : 'Using offline grounded Tutor'); },
      askTutorAboutMcq(qid) {
        const q = getAllQuestions().find(x => x.id === qid);
        if (!q) return;
        v10Ui.tutorQuery = `Explain why the correct answer holds and why distractors fail: ${q.stem.slice(0, 140)}`;
        navigate('ai-tutor');
        HUB.submitTutorPrompt(q);
      },
      askTutorAboutTopic(specId) {
        v10Ui.tutorQuery = `Give a high-yield South African paediatric synthesis of ${specName(specId)}`;
        navigate('ai-tutor');
        HUB.submitTutorPrompt();
      },
      async submitTutorPrompt(explicitMcq = null) {
        const inp = document.getElementById('tutorPromptInput');
        const qText = (inp ? inp.value : v10Ui.tutorQuery || '').trim();
        if (!qText) { showToast('Enter a paediatric question or topic first'); return; }
        v10Ui.tutorQuery = qText;
        const depth = v10Ui.tutorDepth;

        // If user supplied a Gemini API key, call live Gemini API with SA grounding
        if (v10Ui.tutorApiKey) {
          try {
            showToast('Consulting Gemini Clinical Tutor...');
            const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(v10Ui.tutorApiKey)}`, {
              method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ contents: [{ parts: [{ text: `You are a South African Paediatric Consultant Tutor. Depth: ${depth === 'simple' ? 'Clear, simplified clinical overview' : 'Postgraduate registrar-to-fellowship deep dive citing current SA NDoH STGs (Jul 2026), SA 2023 VTP/ART, EPI-SA 2024, ISPAD 2024, GINA 2026'}. Question: ${qText}` }] }] })
            });
            const data = await resp.json();
            const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (txt) {
              v10Ui.tutorHistory.push({ q: qText, a: txt, mode: `Live Gemini (${depth})`, ref: null });
              render(); return;
            }
          } catch (e) { showToast('Live API unavailable — falling back to Grounded Offline Tutor'); }
        }

        // Built-in Grounded Offline Clinical Tutor (zero API key required)
        if (explicitMcq) {
          const corr = (explicitMcq.options || []).find(o => o.is_correct);
          const wrongs = (explicitMcq.options || []).filter(o => !o.is_correct).map(o => `• **Option ${o.key}** (${o.text}): ${o.explanation || 'Does not match the primary clinical presentation or SA guideline.'}`).join('\n');
          const ans = `**Correct Answer (${explicitMcq.correct_key}):** ${corr ? corr.text : ''}\n\n**Clinical Mechanism & SA Rationale:** ${explicitMcq.explanation_correct}\n\n**Why Distractors Are Incorrect:**\n${wrongs}`;
          v10Ui.tutorHistory.push({ q: qText, a: ans, mode: `Grounded Tutor (${depth})`, ref: getVerifiedRef(explicitMcq) });
          render(); return;
        }

        const tokens = qText.toLowerCase().split(/[^a-z0-9]+/).filter(t => t.length >= 3);
        const scoreBlob = (str) => tokens.reduce((acc, t) => acc + (str.includes(t) ? 1 : 0), 0);
        const topMcqs = getAllQuestions().map(m => ({ m, s: scoreBlob((m.stem + ' ' + m.section + ' ' + m.explanation_correct).toLowerCase()) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, depth === 'simple' ? 2 : 5);
        const topSpec = (CURATED.v10_fellowship?.specialist_modules || []).map(m => ({ m, s: scoreBlob((m.title + ' ' + m.summary + ' ' + m.sa_notes).toLowerCase()) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s)[0];
        let parts = [];
        if (topSpec) parts.push(`**Specialist Synthesis (${topSpec.m.title}):** ${topSpec.m.summary}\n• **SA Consideration:** ${topSpec.m.sa_notes}`);
        if (topMcqs.length) {
          parts.push(`**Key Points from Your Paediatric Question Bank (${topMcqs.length} matched items):**\n` + topMcqs.map((x, i) => `${i + 1}. **${x.m.section}**: ${x.m.explanation_correct}`).join('\n'));
        }
        if (!parts.length) parts.push('No exact keyword match in the offline bank—try searching a specific condition (e.g., DKA, TBM, TOF, HIE, nephrotic, asthma, SAM, Kawasaki) or connect an optional Gemini API key above.');
        const bestRef = topMcqs[0] ? getVerifiedRef(topMcqs[0].m) : null;
        v10Ui.tutorHistory.push({ q: qText, a: parts.join('\n\n'), mode: `Grounded Offline (${depth})`, ref: bestRef });
        render();
      },
      runTutorAction(kind) {
        const st = getStats();
        if (kind === 'gaps') {
          const weakTxt = st.weakSpecs.length ? st.weakSpecs.map(w => `• **${w.name}**: ${w.acc}% accuracy (${w.attempted} attempted)`).join('\n') : 'No weak specialties yet (<70%) — complete more MCQs across topics so I can map your exact gaps.';
          v10Ui.tutorHistory.push({ q: 'Identify my current knowledge gaps', a: `**Performance-Driven Knowledge Gap Diagnosis:**\nOverall Accuracy: **${st.accuracy}%** across **${st.attempted}** attempted MCQs.\n\n**Priority Topics Needing Revision:**\n${weakTxt}`, mode: 'Performance Analytics', ref: null });
          render();
        } else if (kind === 'draft_mcq') {
          const spec = DB.specialties.find(s => s.id === activeSpecId) || DB.specialties[0];
          const srcQ = DB.questions.find(q => q.specialty_id === spec.id);
          if (!state.draftContent) state.draftContent = [];
          const draftId = 'draft-' + Date.now();
          state.draftContent.push({
            id: draftId, type: 'mcq', specialty_id: spec.id,
            title: `Draft Fellowship MCQ — ${spec.name}`,
            summary: srcQ ? `Derived revision check on ${srcQ.section}: ${srcQ.explanation_correct.slice(0, 140)}...` : `Custom draft MCQ for ${spec.name}`,
            payload: srcQ ? { stem: `[Revision Variant] Regarding ${srcQ.section} in South African paediatric practice: ${srcQ.stem}`, options: srcQ.options, correct_key: srcQ.correct_key, explanation_correct: srcQ.explanation_correct, section: srcQ.section } : null,
            status: 'draft', createdAt: new Date().toISOString()
          });
          saveState();
          v10Ui.tutorHistory.push({ q: `Generate draft MCQ for ${spec.name}`, a: `Created **Draft MCQ** for **${spec.name}** and queued it in **Registrar Toolkit → Content QA** for explicit Administrator Approval before publishing.`, mode: 'Draft Workflow', ref: getVerifiedRef({ specialty_id: spec.id }) });
          render();
        } else if (kind === 'ddx') {
          navigate('ddx-framework');
        } else if (kind === 'guideline') {
          navigate('reference');
        }
      },
      approveDraftItem(id) {
        const item = (state.draftContent || []).find(d => d.id === id);
        if (!item) return;
        item.status = 'published';
        if (item.type === 'mcq' && item.payload) {
          if (!state.customMcqs) state.customMcqs = [];
          state.customMcqs.push(Object.assign({ id: 'pub-' + Date.now(), specialty_id: item.specialty_id, source_document: 'Approved AI Draft', source_question_number: '1', source_page: 'Approved', images: [], review_flags: [], origin: 'approved_draft' }, item.payload));
        }
        saveState(); render(); showToast('Draft approved & published to your active bank!');
      },
      rejectDraftItem(id) {
        state.draftContent = (state.draftContent || []).filter(d => d.id !== id);
        saveState(); render(); showToast('Draft rejected & removed');
      },
      saveSelectedHighlight(specId) {
        const sel = (window.getSelection ? window.getSelection().toString() : '').trim();
        if (sel.length < 8) { showToast('Select/highlight a passage of text in the note first, then click Highlight Selection.'); return; }
        if (!state.highlights) state.highlights = [];
        state.highlights.push({ id: 'hl-' + Date.now(), topic: specName(specId), text: sel.slice(0, 400), savedAt: new Date().toISOString() });
        if (!state.notes['hl_' + specId]) state.notes['hl_' + specId] = sel.slice(0, 300);
        else state.notes['hl_' + specId] += ' | ' + sel.slice(0, 200);
        saveState(); showToast('Passage highlighted & saved to your Bookmarks/Notes!');
      },
      startBlueprintExam(kind, count, mins, tierOverride = null) {
        const p1 = new Set(['neonatology', 'cardiology', 'pulmonology', 'picu', 'emergency', 'surgery']);
        const tier = tierOverride || v9Ui.examTier || 'exam_prep';
        let pool = filterMcqsByTier(getAllQuestions(), tier);
        if (kind === 'paper1') pool = pool.filter(q => p1.has(q.specialty_id));
        else if (kind === 'paper2') pool = pool.filter(q => !p1.has(q.specialty_id));
        const selected = shuffleArr(pool).slice(0, Math.min(count, pool.length));
        const shuffleMap = {};
        selected.forEach(q => { shuffleMap[q.id] = safeShuffleOptions(q.options); });
        if (activeExam && activeExam.timerHandle) clearInterval(activeExam.timerHandle);
        activeExam = {
          id: 'exam-' + Date.now(), scope: kind.toUpperCase(), questions: selected, shuffleMap,
          idx: 0, answers: {}, flagged: {}, remainingSec: mins * 60, totalSec: mins * 60, submitted: false, timerHandle: null
        };
        activeExam.timerHandle = setInterval(() => {
          if (!activeExam || activeExam.submitted) return;
          activeExam.remainingSec = Math.max(0, activeExam.remainingSec - 1);
          const el = document.getElementById('examCountdown');
          if (el) el.textContent = formatMMSS(activeExam.remainingSec);
          if (activeExam.remainingSec === 0) window.HUB.submitMockExam(true);
        }, 1000);
        navigate('mock-exam');
        showToast(`Started ${kind.toUpperCase()} (${selected.length} MCQs • ${mins} min)`);
      },
      generateWeeklySchedule() {
        const st = getStats();
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const priority = [...st.weakSpecs.map(w => w.name), ...DB.specialties.map(s => s.name)];
        const uniq = [...new Set(priority)].slice(0, 7);
        state.weeklySchedule = days.map((d, i) => ({
          day: d,
          topic: uniq[i] || 'Mixed Revision',
          task: i === 5 ? '50-Q Blueprint Mock + Error Notebook' : (i === 6 ? 'Viva Audio Drill + 30 SRS Flashcards' : `Topic Revision Note + ${state.dailyGoalMcqs || 25} MCQs + 1 Data Station`)
        }));
        saveState(); render(); showToast('Generated 7-day weakness-weighted fellowship schedule!');
      },
      togglePlanPaused() { state.planPaused = !state.planPaused; saveState(); render(); showToast(state.planPaused ? 'Study plan paused' : 'Study plan resumed'); }
    });

    // ================= MASTER RENDER & EVENT BINDING =================


    function splitToCleanBullets(rawText) {
      if (!rawText) return [];
      let s = String(rawText)
        .replace(/\s*Page\s+\d+\s+of\s+\d+(?:South African Paediatric Registrar's Clinical Examination & Reasoning Manual|Mayat Study Notes[^\n.]*)?/gi, ' ')
        .replace(/\r\n/g, '\n')
        .replace(/([a-z])-\n([a-z])/g, '$1$2')
        .trim();
      if (!s) return [];

      // Normalize inline numbered markers (1) ... (2) ... and inline bullets
      s = s.replace(/\s+\((\d+)\)\s+/g, '\n$1. ');
      s = s.replace(/\s+[•▪►●»]\s+/g, '\n• ');

      // Step 1: Intelligently unwrap hard PDF line-wraps so sentences & parentheticals stay continuous
      const rawLines = s.split('\n');
      const unwrapped = [];
      let blankPrev = true;
      const isNewLogicalStart = (ln, prev) => {
        if (!ln) return true;
        if (/^[•\-\*▪►●»]\s+/.test(ln)) return true;
        if (/^\d+\.\s+/.test(ln)) return true;
        if (ln.length >= 4 && ln.length <= 72 && ln === ln.toUpperCase() && /[A-Z]{3,}/.test(ln)) return true;
        if (prev && /[.!?:]$/.test(prev.trim()) && /^[A-Z]/.test(ln)) {
          // Only break if parentheses are balanced in prev
          const opens = (prev.match(/\(/g) || []).length;
          const closes = (prev.match(/\)/g) || []).length;
          if (opens <= closes) return true;
        }
        return false;
      };

      for (let i = 0; i < rawLines.length; i++) {
        const ln = rawLines[i].trim();
        if (!ln) { blankPrev = true; continue; }
        const prev = unwrapped.length ? unwrapped[unwrapped.length - 1] : '';
        const forceJoin = prev && (/^\d+\.$/.test(prev.trim()) || /^[a-z]/.test(ln) || ((prev.match(/\(/g) || []).length > (prev.match(/\)/g) || []).length));
        if (!forceJoin && (blankPrev || !unwrapped.length || isNewLogicalStart(ln, prev))) {
          unwrapped.push(ln);
        } else {
          unwrapped[unwrapped.length - 1] = prev.endsWith('-') ? (prev + ln) : (prev + ' ' + ln);
        }
        blankPrev = false;
      }

      // Helper: split sentences ONLY outside parentheses so parenthetical explanations stay intact
      const splitSentencesSafe = (txt) => {
        const res = [];
        let cur = '';
        let depth = 0;
        for (let i = 0; i < txt.length; i++) {
          const ch = txt[i];
          if (ch === '(') depth++;
          else if (ch === ')' && depth > 0) depth--;
          cur += ch;
          if (depth === 0 && (ch === '.' || ch === '!' || ch === '?') && i + 2 < txt.length && txt[i + 1] === ' ') {
            const rest = txt.slice(i + 2);
            // Avoid splitting after common abbreviations (e.g., i.e., vs., Dr., Fig., Ch., Sec., p., approx.)
            if (!/^\d+\.$/.test(cur.trim()) && !/(?:\be\.g|\bi\.e|\bvs|\bDr|\bProf|\bFig|\bCh|\bSec|\bapprox|\betc|\bp|\bno|\bSt)\.$/i.test(cur.trim()) &&
                /^(?:[A-Z0-9“"'(]|pH\b|mEq\b|mmol\b)/.test(rest)) {
              res.push(cur.trim());
              cur = '';
              i++; // skip the space
            }
          }
        }
        if (cur.trim()) res.push(cur.trim());
        return res;
      };

      // Step 2: Break only truly dense multi-sentence blocks cleanly on complete thoughts
      const out = [];
      for (const part of unwrapped) {
        const cleaned = part.replace(/^[•▪►●»\-]\s+/, '').trim();
        if (!cleaned) continue;
        // Keep numbered step items intact unless very long (>320 chars)
        const isNumStep = /^\d+\.\s+/.test(cleaned);
        if (cleaned.length > (isNumStep ? 340 : 200)) {
          const sents = splitSentencesSafe(cleaned);
          if (sents.length >= 2) {
            // Group very short adjacent sentences (<70 chars) so bullets feel substantive & continuous
            let buf = '';
            sents.forEach(st => {
              if (!buf) { buf = st; }
              else if (buf.length < 75 && (buf.length + st.length) < 220 && !/^\d+\.\s+/.test(st)) {
                buf += ' ' + st;
              } else {
                out.push(buf);
                buf = st;
              }
            });
            if (buf) out.push(buf);
            continue;
          }
        }
        out.push(cleaned);
      }
      return out;
    }

    function renderVerticalBulletList(rawText, textCls) {
      const items = splitToCleanBullets(rawText);
      if (!items.length) return '';
      const cls = textCls || 'text-xs text-slate-700 leading-relaxed';
      return '<ul class="list-disc pl-4 space-y-1.5 ' + cls + '">' +
        items.map(it => {
          const m = it.match(/^([^:]{2,46}):\s+(.+)$/);
          if (m) return '<li><strong class="text-slate-900 font-bold">' + esc(m[1]) + ':</strong> ' + esc(m[2]) + '</li>';
          return '<li>' + esc(it) + '</li>';
        }).join('') + '</ul>';
    }

    function formatBmParagraphs(text) {
      if (!text) return '';
      return renderVerticalBulletList(text, 'text-sm text-slate-700 leading-relaxed');
    }


    function renderNelson7e() {
      const N = window.HUB_NELSON_7E;
      if (!N || !N.sections) {
        return '<div class="bg-white rounded-2xl border border-slate-200 p-6 text-sm text-slate-700">Nelson Essentials 8th Edition dataset is loading. Please refresh the page.</div>';
      }

      const activeSec = N.sections.find(s => s.secNum === nelsonSecNum) || N.sections[0];
      const qTerm = (nelsonQuery || '').trim().toLowerCase();

      // Default to first chapter of section so user never gets hit by a 70,000-word scroll wall (can still click "All Chapters" anytime!)
      const activeChapNum = (nelsonChapFilter === 'FIRST')
        ? (activeSec.chapters[0] ? activeSec.chapters[0].num : 'ALL')
        : nelsonChapFilter;

      // Progress stats
      let completedQuizzes = 0;
      let totalStudied = 0;
      N.sections.forEach(sec => {
        const answered = (sec.quiz || []).filter((_, qi) => nelsonQuizAnswers[sec.secNum + '_' + qi] !== undefined).length;
        if (answered === (sec.quiz || []).length && answered > 0) completedQuizzes++;
        sec.chapters.forEach(ch => { if (nelsonStudiedChaps[ch.num]) totalStudied++; });
      });
      const secStudiedCount = activeSec.chapters.filter(c => nelsonStudiedChaps[c.num]).length;
      const secPct = activeSec.chapters.length ? Math.round((secStudiedCount / activeSec.chapters.length) * 100) : 0;

      // Global search across all 26 sections & 204 chapters
      let searchResultsHtml = '';
      if (qTerm.length >= 2) {
        const matches = [];
        N.sections.forEach(sec => {
          sec.chapters.forEach(ch => {
            const cardTitles = (ch.cards || []).map(c => c.heading).join(' ');
            const hay = ('ch ' + ch.num + ' ch. ' + ch.num + ' chapter ' + ch.num + ' ' + sec.title + ' ' + ch.title + ' ' + cardTitles + ' ' + (ch.saStgNote || '')).toLowerCase();
            if (hay.includes(qTerm)) {
              matches.push({ secNum: sec.secNum, secTitle: sec.title, ch });
            }
          });
        });
        searchResultsHtml = `
          <div class="bg-white rounded-2xl border border-indigo-200 p-4 shadow-sm space-y-2.5">
            <div class="flex items-center justify-between">
              <div class="text-xs font-extrabold uppercase tracking-wide text-indigo-800">Chapter &amp; Topic Search (${matches.length} found)</div>
              <button type="button" onclick="HUB.setNelsonQuery('')" class="text-xs text-slate-500 hover:text-slate-800 font-semibold">Clear</button>
            </div>
            ${matches.length ? `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
                ${matches.slice(0, 40).map(m => `
                  <button type="button" onclick="HUB.openNelsonChapterDirect(${m.secNum}, ${m.ch.num}, 'teach')" class="p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 text-left transition">
                    <div class="text-[11px] font-bold text-indigo-700">Section ${m.secNum}: ${esc(m.secTitle)}</div>
                    <div class="text-xs font-bold text-slate-900">Ch. ${m.ch.num}: ${esc(m.ch.title)} ${m.ch.saStgNote ? '<span class="ml-1 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px]">SA STG</span>' : ''}</div>
                  </button>
                `).join('')}
              </div>
            ` : '<p class="text-xs text-slate-500">No matching chapters found. Try another keyword (e.g., DKA, malaria, asthma, meningitis, HIV, TB, fluids).</p>'}
          </div>
        `;
      }

      const visibleChapters = activeChapNum === 'ALL'
        ? activeSec.chapters
        : activeSec.chapters.filter(c => c.num === activeChapNum);

      // Build End-of-Section Quiz HTML
      const quizList = activeSec.quiz || [];
      let secAnswered = 0;
      let secCorrect = 0;
      quizList.forEach((qObj, qi) => {
        const chosen = nelsonQuizAnswers[activeSec.secNum + '_' + qi];
        if (chosen !== undefined) {
          secAnswered++;
          if (chosen === qObj.ans) secCorrect++;
        }
      });

      const quizHtml = `
        <div id="nelsonSectionQuiz" class="bg-white rounded-2xl border-2 border-indigo-200 p-5 sm:p-6 shadow-sm space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[11px] font-extrabold uppercase tracking-wide">End-of-Section Mastery Quiz</span>
              <h3 class="text-lg font-extrabold text-slate-900 mt-1">Section ${activeSec.secNum}: ${esc(activeSec.title)}</h3>
              <p class="text-xs text-slate-600">5 high-yield South African paediatric STG clinical questions testing this section.</p>
            </div>
            <div class="flex items-center gap-2">
              <span class="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-extrabold">Score: ${secCorrect} / ${quizList.length} ${secAnswered < quizList.length ? '(' + secAnswered + ' answered)' : '✓'}</span>
              ${secAnswered > 0 ? `<button type="button" onclick="HUB.resetNelsonQuiz(${activeSec.secNum})" class="px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold min-h-[44px]">Reset</button>` : ''}
            </div>
          </div>

          <div class="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2">
            <div><strong>🇿🇦 SA Guideline Precedence Notice — US Reference (Nelson 8e, 2019):</strong> Verify US drug names (<em>epinephrine→adrenaline, acetaminophen→paracetamol, albuterol→salbutamol, meperidine→pethidine</em>) and US units (<em>mg/dL, mEq/L, °F</em>) against <strong>SA Paediatric STG/EML (2026)</strong> &amp; <strong>CHBAH 2024</strong>.</div>
            <button type="button" onclick="HUB.navigate('stg-eml')" class="px-2.5 py-1 rounded-lg bg-teal-700 text-white font-bold text-[11px] min-h-[44px]">Open SA STG</button>
          </div>

          <div class="space-y-4">
            ${quizList.map((qObj, qi) => {
              const chosen = nelsonQuizAnswers[activeSec.secNum + '_' + qi];
              const isAnswered = chosen !== undefined;
              return `
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div class="text-sm font-bold text-slate-900 leading-snug">
                    <span class="inline-block px-2 py-0.5 mr-1.5 rounded bg-indigo-700 text-white text-xs font-extrabold">Q${qi + 1}</span>
                    ${esc(qObj.q)}
                  </div>
                  <div class="space-y-2">
                    ${qObj.options.map((opt, oi) => {
                      let cls = 'bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 text-slate-800';
                      let badge = String.fromCharCode(65 + oi);
                      if (isAnswered) {
                        if (oi === qObj.ans) {
                          cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                          badge = '✓';
                        } else if (oi === chosen) {
                          cls = 'bg-rose-50 border-rose-400 text-rose-950';
                          badge = '✗';
                        } else {
                          cls = 'bg-white border-slate-200 text-slate-500 opacity-75';
                        }
                      }
                      return `
                        <button type="button" ${isAnswered ? 'disabled' : ''} onclick="HUB.answerNelsonQuiz(${activeSec.secNum}, ${qi}, ${oi})" class="w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition flex items-start gap-2.5 ${cls}">
                          <span class="w-5 h-5 rounded-md bg-slate-900/10 flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5">${badge}</span>
                          <span class="leading-relaxed">${esc(opt)}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                  ${isAnswered ? `
                    <div class="p-3.5 rounded-xl ${chosen === qObj.ans ? 'bg-emerald-50 border border-emerald-200 text-emerald-950' : 'bg-amber-50 border border-amber-200 text-amber-950'} text-xs sm:text-sm leading-relaxed">
                      <span class="font-extrabold uppercase text-[11px] tracking-wide block mb-1">${chosen === qObj.ans ? 'Correct — Clinical & SA STG Pearl' : 'Explanation & SA STG Pearl'}</span>
                      ${esc(qObj.exp)}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>

          ${activeSec.secNum < 26 ? `
            <div class="pt-2 flex justify-end">
              <button type="button" onclick="HUB.setNelsonSec(${activeSec.secNum + 1})" class="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-extrabold shadow">Continue to Section ${activeSec.secNum + 1} →</button>
            </div>
          ` : ''}
        </div>
      `;

      return `
        <div class="space-y-5 ${nelsonRecallMode ? 'nelson-recall-active' : ''}" onclick="if(event.target && event.target.classList && event.target.classList.contains('nelson-key')) HUB.revealRecallTerm(event.target)">
          ${renderMcqReturnBanner()}
          <!-- Hero Header -->
          <div class="bg-gradient-to-r from-slate-900 via-indigo-950 to-teal-950 text-white rounded-2xl p-5 sm:p-6 shadow-md space-y-3.5">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200 text-[11px] font-bold uppercase tracking-wide">Deep Segmented Reader · SI &amp; SA STG Live Toggle</div>
                <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight mt-1.5">Nelson Essentials of Pediatrics (8th Ed · 2019)</h1>
                <p class="text-xs sm:text-sm text-slate-300 mt-0.5">204 Comprehensive Teach Me Guides • 209 Textbook Diagrams + 204 Visual Flows • Live SI/SA STG Converter • 1,800 Hardened Pathophysiology MCQs (18 Chapters)</p>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" onclick="HUB.toggleNelsonSiStg()" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition border ${nelsonSiStgMode ? 'bg-teal-400 text-slate-950 border-teal-300 shadow' : 'bg-white/10 hover:bg-white/20 text-white border-white/20'} min-h-[44px]">
                  ${nelsonSiStgMode ? '🇿🇦 SI · SA STG: ON' : '🇺🇸 US Textbook Mode'}
                </button>
                <button type="button" id="nelsonPacksToggleBtn" onclick="HUB.toggleNelsonPacks()" class="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold shadow min-h-[44px]">★ 100-Q Packs (18 · 1,800 Q) ${nelsonPacksOpen ? '▴' : '▾'}</button>
                <span class="px-2.5 py-1.5 rounded-xl bg-white/10 text-xs font-bold text-teal-200 border border-white/15">Studied: ${totalStudied}/204</span>
                <button type="button" onclick="HUB.toggleNelsonRecall()" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition border ${nelsonRecallMode ? 'bg-amber-400 text-slate-950 border-amber-300 shadow' : 'bg-white/10 hover:bg-white/20 text-white border-white/20'} min-h-[44px]">
                  ${nelsonRecallMode ? 'Recall Blur: ON' : 'Recall Blur: OFF'}
                </button>
                <button type="button" onclick="if(window.MINDMAP_MODULE)MINDMAP_MODULE.openFromDom('Nelson: ' + (document.querySelector('#viewRoot h2, #viewRoot h3')?.textContent || 'Chapter'), '#viewRoot', 'Nelson’s Essentials')" class="px-3 py-1.5 min-h-[44px] rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-extrabold shadow">View as Mind Map</button>
                <button type="button" onclick="HUB.scrollToNelsonQuiz()" class="px-3 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-extrabold shadow min-h-[44px]">Section ${activeSec.secNum} Quiz</button>
              </div>
            </div>
            <div class="relative">
              <input id="nelsonSearchInput" type="search" value="${esc(nelsonQuery)}" oninput="HUB.setNelsonQuery(this.value)" placeholder="Search any of the 204 chapters, topics, or SA STG updates (e.g., fluids, DKA, meningitis, TB, HIV, asthma, Kawasaki)..." class="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-300 text-xs sm:text-sm focus:outline-none focus:bg-white focus:text-slate-900 focus:placeholder-slate-400" />
            </div>
          </div>

          ${nelsonPacksOpen ? `
          <div id="nelsonPacksDrawer" class="bg-white rounded-2xl border border-amber-200 p-4 shadow-sm space-y-3">
            <div class="flex items-center justify-between">
              <div class="text-xs font-extrabold uppercase tracking-wide text-amber-900">★ Hardened 100-MCQ Registrar Packs (18 Chapters · 1,800 Qs)</div>
              <button type="button" onclick="HUB.toggleNelsonPacks()" class="text-xs font-bold text-slate-500 hover:text-slate-800">Close ✕</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
              <div class="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1.5">
                <div class="font-extrabold text-amber-900 uppercase text-[10px] tracking-wide">Endocrine &amp; DKA (300 Q)</div>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" onclick="HUB.openNelsonChapterDirect(23, 171, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-amber-100 border border-amber-300 text-slate-900 font-bold">Ch 171 · Diabetes/DKA</button>
                  <button type="button" onclick="HUB.openNelsonChapterDirect(23, 172, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-amber-100 border border-amber-300 text-slate-900 font-bold">Ch 172 · Hypoglycaemia</button>
                  <button type="button" onclick="HUB.openNelsonChapterDirect(23, 178, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-amber-100 border border-amber-300 text-slate-900 font-bold">Ch 178 · Adrenal</button>
                </div>
              </div>
              <div class="p-2.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-1.5">
                <div class="font-extrabold text-sky-900 uppercase text-[10px] tracking-wide">Respiratory &amp; Asthma (200 Q)</div>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" onclick="HUB.openNelsonChapterDirect(14, 78, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-sky-100 border border-sky-300 text-slate-900 font-bold">Ch 78 · Asthma</button>
                  <button type="button" onclick="HUB.openNelsonChapterDirect(18, 136, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-sky-100 border border-sky-300 text-slate-900 font-bold">Ch 136 · Resp Control</button>
                </div>
              </div>
              <div class="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                <div class="font-extrabold text-emerald-900 uppercase text-[10px] tracking-wide">Neonatology &amp; Cardiology (300 Q)</div>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" onclick="HUB.openNelsonChapterDirect(11, 62, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 text-slate-900 font-bold">Ch 62 · Jaundice</button>
                  <button type="button" onclick="HUB.openNelsonChapterDirect(19, 143, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-rose-100 border border-rose-300 text-slate-900 font-bold">Ch 143 · Acyanotic CHD</button>
                  <button type="button" onclick="HUB.openNelsonChapterDirect(19, 144, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-rose-100 border border-rose-300 text-slate-900 font-bold">Ch 144 · Cyanotic CHD</button>
                </div>
              </div>
              <div class="p-2.5 rounded-xl bg-violet-50/70 border border-violet-200 space-y-1.5">
                <div class="font-extrabold text-violet-900 uppercase text-[10px] tracking-wide">Nephrology (300 Q)</div>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" onclick="HUB.openNelsonChapterDirect(22, 162, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-violet-100 border border-violet-300 text-slate-900 font-bold">Ch 162 · Nephrotic</button>
                  <button type="button" onclick="HUB.openNelsonChapterDirect(22, 163, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-violet-100 border border-violet-300 text-slate-900 font-bold">Ch 163 · GN &amp; Haematuria</button>
                  <button type="button" onclick="HUB.openNelsonChapterDirect(22, 165, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-violet-100 border border-violet-300 text-slate-900 font-bold">Ch 165 · AKI &amp; CKD</button>
                </div>
              </div>
              <div class="p-2.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1.5">
                <div class="font-extrabold text-teal-900 uppercase text-[10px] tracking-wide">Neurology &amp; Infectious Diseases (300 Q)</div>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" onclick="HUB.openNelsonChapterDirect(24, 181, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-indigo-100 border border-indigo-300 text-slate-900 font-bold">Ch 181 · Seizures</button>
                  <button type="button" onclick="HUB.openNelsonChapterDirect(16, 100, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-teal-100 border border-teal-300 text-slate-900 font-bold">Ch 100 · Meningitis</button>
                  <button type="button" onclick="HUB.openNelsonChapterDirect(16, 124, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-teal-100 border border-teal-300 text-slate-900 font-bold">Ch 124 · Tuberculosis</button>
                </div>
              </div>
              <div class="p-2.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-1.5">
                <div class="font-extrabold text-rose-900 uppercase text-[10px] tracking-wide">Haematology &amp; Oncology (200 Q)</div>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" onclick="HUB.openNelsonChapterDirect(20, 150, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-rose-100 border border-rose-300 text-slate-900 font-bold">Ch 150 · Anemia</button>
                  <button type="button" onclick="HUB.openNelsonChapterDirect(21, 155, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-rose-100 border border-rose-300 text-slate-900 font-bold">Ch 155 · Leukemia</button>
                </div>
              </div>
              <div class="p-2.5 rounded-xl bg-fuchsia-50/70 border border-fuchsia-200 space-y-1.5">
                <div class="font-extrabold text-fuchsia-900 uppercase text-[10px] tracking-wide">Immunology &amp; Rheumatology (200 Q)</div>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" onclick="HUB.openNelsonChapterDirect(13, 73, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-fuchsia-100 border border-fuchsia-300 text-slate-900 font-bold">Ch 73 · Lymphocytes &amp; PID</button>
                  <button type="button" onclick="HUB.openNelsonChapterDirect(15, 89, 'mcqs')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-fuchsia-100 border border-fuchsia-300 text-slate-900 font-bold">Ch 89 · JIA &amp; Rheum</button>
                </div>
              </div>
            </div>
          </div>
          ` : ''}
          <div id="nelsonSearchResultsWrap">${searchResultsHtml}</div>

          <!-- 26-Section Selector Grid -->
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2.5">
            <div class="flex items-center justify-between">
              <h2 class="text-xs font-extrabold uppercase tracking-wide text-slate-500">Select Section (1–26)</h2>
              <span class="text-[11px] text-slate-500 font-semibold">Tap any section to study bulleted chapters + take its 5-Q quiz</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-1.5">
              ${N.sections.map(sec => {
                const isAct = sec.secNum === activeSec.secNum;
                const qDone = (sec.quiz || []).filter((_, qi) => nelsonQuizAnswers[sec.secNum + '_' + qi] !== undefined).length === (sec.quiz || []).length;
                return `
                  <button type="button" onclick="HUB.setNelsonSec(${sec.secNum})" class="px-2.5 py-2 rounded-xl border text-left transition text-xs ${isAct ? 'bg-indigo-700 border-indigo-700 text-white shadow-sm' : 'bg-slate-50 hover:bg-indigo-50 border-slate-200 text-slate-800'}">
                    <div class="flex items-center justify-between gap-1">
                      <span class="font-extrabold ${isAct ? 'text-indigo-200' : 'text-indigo-700'}">Sec ${sec.secNum}</span>
                      <span class="text-[10px] ${isAct ? 'text-indigo-200' : 'text-slate-400'}">${qDone ? '✓ Quiz' : 'Ch ' + sec.chStart + '–' + sec.chEnd}</span>
                    </div>
                    <div class="font-bold leading-snug break-words mt-0.5">${esc(sec.title)}</div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Active Section Header, Progress & SA STG Updates -->
          <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
            <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div class="space-y-1">
                <div class="text-xs font-extrabold uppercase tracking-wide text-indigo-700">Section ${activeSec.secNum} of 26 • Chapters ${activeSec.chStart}–${activeSec.chEnd} • 8e PDF pp. ${esc(activeSec.pdfPageRange8e || activeSec.pageRange)}</div>
                <h2 class="text-xl font-extrabold text-slate-900">${esc(activeSec.title)}</h2>
                <div class="flex items-center gap-3 pt-1">
                  <div class="w-36 h-2 rounded-full bg-slate-200 overflow-hidden"><div class="h-full bg-emerald-600 transition-all" style="width:${secPct}%"></div></div>
                  <span class="text-xs font-bold text-slate-600">${secStudiedCount}/${activeSec.chapters.length} chapters studied (${secPct}%)</span>
                </div>
              </div>
              <div class="flex flex-wrap gap-2">
                ${activeSec.secNum > 1 ? `<button type="button" onclick="HUB.setNelsonSec(${activeSec.secNum - 1})" class="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 min-h-[44px]">← Sec ${activeSec.secNum - 1}</button>` : ''}
                ${activeSec.secNum < 26 ? `<button type="button" onclick="HUB.setNelsonSec(${activeSec.secNum + 1})" class="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 min-h-[44px]">Sec ${activeSec.secNum + 1} →</button>` : ''}
              </div>
            </div>

            <!-- Section-Level South African STG Alert Box -->
            <div class="p-4 sm:p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 space-y-2.5">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded-md bg-emerald-700 text-white text-[11px] font-extrabold uppercase tracking-wide">🇿🇦 SA STG &amp; EML Updates (2023–2026)</span>
                <span class="text-xs font-bold text-emerald-900">Key South African Differences for Section ${activeSec.secNum}</span>
              </div>
              ${activeSec.saStgHtml}
            </div>

            <!-- Chapter Picker Pills (1 chapter at a time by default for clean focus, or All Chapters) -->
            <div class="space-y-2 pt-1">
              <div class="text-xs font-extrabold uppercase tracking-wide text-slate-500">Pick a Chapter to Study (${activeSec.chapters.length} Chapters)</div>
              <div class="flex flex-wrap gap-1.5">
                ${activeSec.chapters.map(ch => {
                  const isActCh = activeChapNum === ch.num;
                  const isDone = !!nelsonStudiedChaps[ch.num];
                  return `
                    <button type="button" onclick="HUB.setNelsonChap(${ch.num})" class="px-3 py-1.5 rounded-xl text-xs font-bold transition border ${isActCh ? 'bg-indigo-700 border-indigo-700 text-white shadow-sm' : (isDone ? 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700')} min-h-[44px]">
                      ${isDone ? '✓ ' : ''}Ch ${ch.num}: ${esc(ch.title)}${NELSON_CHAPTER_MCQ_PACKS[ch.num] ? ' ★100Q' : ''}${(ch.diagrams && ch.diagrams.length) ? ' · ' + ch.diagrams.length + ' fig' : ''}${ch.saStgNote ? ' 🇿🇦' : ''}
                    </button>
                  `;
                }).join('')}
                <button type="button" onclick="HUB.setNelsonChap('ALL')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition border ${activeChapNum === 'ALL' ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-300 hover:bg-slate-100 text-slate-700'} min-h-[44px]">Show All ${activeSec.chapters.length}</button>
              </div>
            </div>
          </div>

          <!-- Interactive Bulleted Chapter Cards -->
          <div class="space-y-5">
            ${visibleChapters.map(ch => {
              const isDone = !!nelsonStudiedChaps[ch.num];
              const chIdx = activeSec.chapters.findIndex(x => x.num === ch.num);
              const nextCh = (chIdx >= 0 && chIdx + 1 < activeSec.chapters.length) ? activeSec.chapters[chIdx + 1] : null;
              return `
                <article id="nelson-ch-${ch.num}" class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
                  ${ch.editionChangeNote ? `
                    <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-950 leading-relaxed">
                      <span class="inline-block px-2 py-0.5 mr-1.5 rounded bg-indigo-700 text-white text-[10px] font-extrabold uppercase tracking-wide">7e → 8e Edition Update</span>
                      ${esc(ch.editionChangeNote)}
                    </div>
                  ` : ''}
                  <div class="border-b border-slate-100 pb-3.5 flex flex-wrap items-center justify-between gap-2.5">
                    <div>
                      ${ch.pdfPage8e ? `<span class="inline-block mb-1 px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-bold">Nelson 8e (2019) · PDF p. ${ch.pdfPage8e}</span>` : ''}
                      <span class="text-xs font-extrabold uppercase tracking-wide text-indigo-700">Chapter ${ch.num} • Book p. ${ch.page} • ${(ch.cards || []).length} Topic Cards • ${ch.bulletCount} Key Bullets</span>
                      <h3 class="text-lg font-extrabold text-slate-900 mt-0.5">${esc(ch.title)}</h3>
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5">
                      <button type="button" onclick="HUB.setAllNelsonCards(${ch.num}, true)" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold min-h-[44px]">Expand All</button>
                      <button type="button" onclick="HUB.setAllNelsonCards(${ch.num}, false)" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold min-h-[44px]">Collapse All</button>
                      <button type="button" onclick="HUB.toggleNelsonStudied(${ch.num})" class="px-3 py-1 rounded-lg text-xs font-extrabold transition ${isDone ? 'bg-emerald-600 text-white' : 'bg-slate-900 hover:bg-slate-800 text-white'} min-h-[44px]">${isDone ? '✓ Studied' : 'Mark Studied'}</button>
                    </div>
                  </div>

                  <!-- v42.0 Sticky 4-Tab Segmented Deep Reader Bar -->
                  ${(() => {
                    const tm = ch.teachMe || {};
                    const diags = ch.diagrams || [];
                    const flow = ch.visualFlow || [];
                    const chPack = NELSON_CHAPTER_MCQ_PACKS[ch.num] || null;
                    const secSpecId = getNelsonSectionSpecialtyId(activeSec.secNum);
                    const chTab = nelsonReaderTab || 'teach';
                    const sections = [
                      { key: 'overview', label: '1. Big Picture & Core Concept', accent: 'teal', text: tm.overview },
                      { key: 'pathophysiology', label: '2. Pathophysiology & Mechanism', accent: 'indigo', text: tm.pathophysiology },
                      { key: 'clinical', label: '3. Clinical Presentation & Exam Clues', accent: 'amber', text: tm.clinical },
                      { key: 'diagnosis', label: '4. Diagnostic Workup & Differential', accent: 'sky', text: tm.diagnosis },
                      { key: 'management', label: '5. Management, Complications & Prognosis', accent: 'emerald', text: tm.management }
                    ].filter(x => x.text && x.text.trim().length > 20);
                    const flowColors = ['#0F6E6E', '#4338CA', '#B45309', '#047857'];

                    // Compute Ch. MCQ mastery stats if pack exists
                    let chAttempted = 0, chCorrect = 0;
                    if (chPack) {
                      const prefix = 'NELSON_CH' + ch.num + '_Q';
                      Object.keys(state.attempts || {}).forEach(qid => {
                        if (qid.startsWith(prefix)) {
                          chAttempted++;
                          if (state.attempts[qid] && state.attempts[qid].correct) chCorrect++;
                        }
                      });
                    }
                    const chAcc = chAttempted ? Math.round((chCorrect / chAttempted) * 100) : 0;
                    const chIsPro = chAttempted >= 20 && chAcc >= 80;

                    return `
                      <div class="space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <div class="nelson-seg-bar flex-1 min-w-[260px]" role="tablist" aria-label="Chapter ${ch.num} Reader Tabs">
                            <button type="button" role="tab" aria-selected="${chTab === 'teach'}" onclick="HUB.setNelsonReaderTab('teach')" class="nelson-seg-btn ${chTab === 'teach' ? 'active' : ''}">Teach Me</button>
                            <button type="button" role="tab" aria-selected="${chTab === 'diagrams'}" onclick="HUB.setNelsonReaderTab('diagrams')" class="nelson-seg-btn ${chTab === 'diagrams' ? 'active' : ''}">Diagrams (${diags.length})</button>
                            <button type="button" role="tab" aria-selected="${chTab === 'stg'}" onclick="HUB.setNelsonReaderTab('stg')" class="nelson-seg-btn ${chTab === 'stg' ? 'active' : ''}">SA STG Diffs</button>
                            <button type="button" role="tab" aria-selected="${chTab === 'mcqs'}" onclick="HUB.setNelsonReaderTab('mcqs')" class="nelson-seg-btn ${chTab === 'mcqs' ? 'active' : ''}">${chPack ? '100 MCQs ★' : 'Chapter MCQs'}</button>
                          </div>
                          <button type="button" onclick="HUB.toggleNelsonSiStg()" class="px-3 py-2 rounded-xl text-[11px] font-extrabold border transition min-h-[40px] shrink-0 ${nelsonSiStgMode ? 'bg-teal-50 border-teal-300 text-[#0F6E6E]' : 'bg-slate-100 border-slate-200 text-slate-600'}">
                            ${nelsonSiStgMode ? 'SI · SA STG: ON' : 'US Units: ON'}
                          </button>
                        </div>

                        ${chTab === 'teach' ? `
                          <!-- TAB 1: COMPREHENSIVE TEACH ME + FULL CONDITION CARDS -->
                          <div class="space-y-4">
                            ${ch.saStgNote ? `
                              <div class="p-3.5 rounded-xl bg-amber-50 border-l-4 border-amber-500 text-xs sm:text-sm text-amber-950 leading-relaxed">
                                <span class="font-extrabold text-amber-900 uppercase text-[11px] tracking-wide block mb-0.5">🇿🇦 SA STG Clinical Precedence (Ch. ${ch.num})</span>
                                ${formatNelsonHtml(ch.saStgNote.replace(/\*\*(.+?)\*\*/g, '<strong class="nelson-key">$1</strong>'))}
                              </div>
                            ` : ''}

                            <div class="nelson-teach-card rounded-2xl border border-teal-200 bg-[#F6F8F9] overflow-hidden">
                              <div class="px-4 py-3 bg-gradient-to-r from-[#0F6E6E] to-[#115E59] text-white flex items-center justify-between gap-2">
                                <div class="min-w-0">
                                  <div class="text-[10px] font-extrabold uppercase tracking-wider text-teal-100">Comprehensive Textbook Teaching Guide · Nelson 8e</div>
                                  <div class="text-sm sm:text-base font-extrabold leading-snug mt-0.5">Teach Me: ${esc(ch.title)}</div>
                                </div>
                                ${diags.length ? `<button type="button" onclick="HUB.setNelsonReaderTab('diagrams')" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-extrabold text-white shrink-0">${diags.length} Fig${diags.length > 1 ? 's' : ''} →</button>` : ''}
                              </div>
                              <div class="p-4 sm:p-5 space-y-3.5">
                                ${sections.map(sec => `
                                  <div class="p-3.5 sm:p-4 rounded-xl bg-white border border-[#E5ECEB] shadow-sm space-y-1.5">
                                    <div class="text-[11px] font-extrabold uppercase tracking-wide text-${sec.accent}-800 flex items-center gap-1.5">
                                      <span class="w-2 h-2 rounded-full bg-${sec.accent}-600 inline-block"></span>
                                      ${sec.label}
                                    </div>
                                    <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${formatNelsonProse(sec.text)}</p>
                                  </div>
                                `).join('')}

                                ${flow.length ? `
                                  <div class="p-3.5 sm:p-4 rounded-xl bg-white border border-[#E5ECEB] space-y-2.5">
                                    <div class="flex items-center justify-between gap-2">
                                      <div class="text-[11px] font-extrabold uppercase tracking-wide text-[#0F6E6E]">Visual Concept Flow · Clinical Reasoning Map</div>
                                      <span class="text-[10px] font-bold text-slate-400">Ch. ${ch.num}</span>
                                    </div>
                                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                                      ${flow.map((step, si) => `
                                        <div class="relative p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-1.5" style="border-top: 3px solid ${flowColors[si % 4]}">
                                          <div class="text-[11px] font-extrabold" style="color:${flowColors[si % 4]}">${esc(step.stage)}</div>
                                          <div class="text-xs text-slate-700 leading-snug">${formatNelsonProse(step.detail)}</div>
                                        </div>
                                      `).join('')}
                                    </div>
                                  </div>
                                ` : ''}

                                ${(ch.pearls && ch.pearls.length) ? `
                                  <div class="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-1.5">
                                    <div class="text-[11px] font-extrabold uppercase tracking-wide text-indigo-900">High-Yield Exam &amp; Ward Pearls (Ch. ${ch.num})</div>
                                    <ul class="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                                      ${ch.pearls.map(p => `<li>${formatNelsonHtml(p)}</li>`).join('')}
                                    </ul>
                                  </div>
                                ` : ''}
                              </div>
                            </div>

                            <!-- Complete Subtopic & Condition Detail Cards (Nothing Skimped) -->
                            <div class="space-y-2.5">
                              <div class="flex items-center justify-between gap-2 px-1">
                                <span class="text-xs font-extrabold uppercase tracking-wide text-slate-500">Complete Chapter Subtopics (${(ch.cards || []).length} Cards · ${ch.bulletCount} Details)</span>
                                <div class="flex items-center gap-1.5">
                                  <button type="button" onclick="HUB.setAllNelsonCards(${ch.num}, true)" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold">Expand All</button>
                                  <button type="button" onclick="HUB.setAllNelsonCards(${ch.num}, false)" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold">Collapse</button>
                                </div>
                              </div>
                              ${(ch.cards || []).map((card, ci) => {
                                const cKey = ch.num + '_' + ci;
                                const isOpen = (nelsonOpenCards[cKey] !== undefined) ? nelsonOpenCards[cKey] : (ci < 2);
                                return `
                                  <div id="nelson-card-${ch.num}-${ci}" class="rounded-xl border ${isOpen ? 'border-teal-300 bg-white' : 'border-slate-200 bg-slate-50/70'} ${mcqHighlightTarget && mcqHighlightTarget.domId === ('nelson-card-' + ch.num + '-' + ci) ? 'mcq-target-highlight' : ''} overflow-hidden transition">
                                    <button type="button" onclick="HUB.toggleNelsonCard('${cKey}')" class="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-slate-50 transition">
                                      <div class="flex items-center gap-2 min-w-0">
                                        <span class="w-5 h-5 rounded-md ${isOpen ? 'bg-teal-700 text-white' : 'bg-slate-200 text-slate-700'} flex items-center justify-center text-[11px] font-extrabold shrink-0">${ci + 1}</span>
                                        <div class="min-w-0">
                                          <span class="block text-sm font-extrabold text-slate-900 leading-snug break-words">${esc(card.heading)}</span>
                                          ${card.preview ? `<span class="block text-[11px] font-medium text-slate-500 leading-snug mt-0.5 break-words">${esc(card.preview)}</span>` : ''}
                                        </div>
                                      </div>
                                      <div class="flex items-center gap-2 shrink-0">
                                        <span class="text-[11px] font-semibold text-slate-500">${card.bullets.length} pts</span>
                                        <span class="text-xs font-extrabold text-teal-700">${isOpen ? '▾' : '▸'}</span>
                                      </div>
                                    </button>
                                    ${isOpen ? `
                                      <div class="px-4 pb-4 pt-1 border-t border-slate-100 space-y-3">
                                        ${card.bullets.length ? `
                                          <ul class="list-disc pl-5 space-y-2 text-sm text-slate-700 leading-relaxed">
                                            ${card.bullets.map(b => `<li>${formatNelsonHtml(b)}</li>`).join('')}
                                          </ul>
                                        ` : ''}
                                        ${(card.tables && card.tables.length) ? `
                                          <div class="space-y-2 pt-1">
                                            ${card.tables.map(t => `<div class="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed">${formatNelsonHtml(t)}</div>`).join('')}
                                          </div>
                                        ` : ''}
                                      </div>
                                    ` : ''}
                                  </div>
                                `;
                              }).join('')}
                            </div>
                          </div>
                        ` : ''}

                        ${chTab === 'diagrams' ? `
                          <!-- TAB 2: ZOOMABLE TEXTBOOK DIAGRAMS & VISUAL CONCEPT FLOW -->
                          <div class="space-y-4">
                            ${diags.length ? `
                              <div class="space-y-2.5">
                                <div class="flex items-center justify-between gap-2">
                                  <div class="text-xs font-extrabold uppercase tracking-wide text-[#0F6E6E]">Nelson 8e Textbook Figures (${diags.length})</div>
                                  <span class="text-xs font-semibold text-slate-500">Tap any diagram to open full-screen zoom</span>
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                  ${diags.map((fig, fi) => `
                                    <div class="nelson-diagram-card rounded-xl bg-white border border-[#E5ECEB] shadow-sm overflow-hidden flex flex-col">
                                      <button type="button" onclick="HUB.openNelsonDiagram(${ch.num}, ${fi})" class="w-full bg-slate-50 hover:bg-teal-50/40 p-3 flex items-center justify-center border-b border-slate-100 transition group">
                                        <img src="${esc(fig.src)}" alt="${esc(fig.caption || fig.figId)}" loading="lazy" class="max-h-64 w-auto object-contain rounded-lg group-hover:scale-[1.01] transition" />
                                      </button>
                                      <div class="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                                        <div class="space-y-1">
                                          <div class="flex items-center justify-between gap-2">
                                            <span class="px-2 py-0.5 rounded bg-teal-50 text-[#0F6E6E] border border-teal-200 text-[10px] font-extrabold uppercase">${esc(fig.figId || 'Figure')}</span>
                                            <span class="text-[10px] font-semibold text-slate-400">PDF p. ${fig.pdfPage || ''}</span>
                                          </div>
                                          <p class="text-xs font-bold text-slate-900 leading-snug">${formatNelsonProse(fig.caption || '')}</p>
                                          ${fig.context ? `<p class="text-[11px] text-slate-600 leading-relaxed pt-0.5">${formatNelsonProse(fig.context)}</p>` : ''}
                                        </div>
                                        <button type="button" onclick="HUB.openNelsonDiagram(${ch.num}, ${fi})" class="mt-2 self-start text-xs font-extrabold text-[#0F6E6E] hover:underline">Zoom Full Diagram ↗</button>
                                      </div>
                                    </div>
                                  `).join('')}
                                </div>
                              </div>
                            ` : `
                              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-600">
                                Chapter ${ch.num} has no standalone bitmap figure in Nelson 8e — use the <strong>4-Stage Clinical Reasoning Flow</strong> and reference tables below.
                              </div>
                            `}

                            ${flow.length ? `
                              <div class="p-4 rounded-xl bg-white border border-[#E5ECEB] space-y-2.5">
                                <div class="text-xs font-extrabold uppercase tracking-wide text-[#0F6E6E]">Visual Concept Flow · Chapter ${ch.num}</div>
                                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                                  ${flow.map((step, si) => `
                                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1" style="border-top: 3px solid ${flowColors[si % 4]}">
                                      <div class="text-[11px] font-extrabold" style="color:${flowColors[si % 4]}">${esc(step.stage)}</div>
                                      <div class="text-xs text-slate-700 leading-snug">${formatNelsonProse(step.detail)}</div>
                                    </div>
                                  `).join('')}
                                </div>
                              </div>
                            ` : ''}

                            ${(tm.keyTables && tm.keyTables.length) ? `
                              <div class="p-4 rounded-xl bg-white border border-[#E5ECEB] space-y-2">
                                <div class="text-xs font-extrabold uppercase tracking-wide text-slate-600">Official Nelson 8e Reference Tables in Chapter ${ch.num}</div>
                                <div class="flex flex-wrap gap-1.5">
                                  ${tm.keyTables.map(tb => `<span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold leading-snug">${esc(tb)}</span>`).join('')}
                                </div>
                              </div>
                            ` : ''}
                          </div>
                        ` : ''}

                        ${chTab === 'stg' ? `
                          <!-- TAB 3: SOUTH AFRICAN STG & EML CLINICAL DIFFS -->
                          <div class="space-y-3.5">
                            ${ch.saStgNote ? `
                              <div class="p-4 rounded-xl bg-amber-50 border-2 border-amber-300 text-xs sm:text-sm text-amber-950 leading-relaxed space-y-1">
                                <div class="font-extrabold text-amber-900 uppercase text-[11px] tracking-wide">🇿🇦 Chapter ${ch.num} Specific SA STG / EML Requirement</div>
                                <div>${formatNelsonHtml(ch.saStgNote.replace(/\*\*(.+?)\*\*/g, '<strong class="nelson-key">$1</strong>'))}</div>
                              </div>
                            ` : ''}

                            <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-300 space-y-2">
                              <div class="flex flex-wrap items-center justify-between gap-2">
                                <span class="px-2 py-0.5 rounded-md bg-emerald-700 text-white text-[11px] font-extrabold uppercase">Section ${activeSec.secNum} SA STG &amp; EML Precedence (2023–2026)</span>
                                <button type="button" onclick="HUB.navigate('stg-eml')" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold min-h-[38px]">Open Full SA STG →</button>
                              </div>
                              <div class="text-xs sm:text-sm text-emerald-950 leading-relaxed">${activeSec.saStgHtml}</div>
                            </div>

                            <div class="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                              <div class="text-xs font-extrabold uppercase tracking-wide text-[#0F6E6E]">US Nelson 8e → South African SI &amp; Drug Quick-Check</div>
                              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                                <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200"><strong>Drugs:</strong> Epinephrine → <strong>Adrenaline</strong> · Acetaminophen → <strong>Paracetamol</strong> · Albuterol → <strong>Salbutamol</strong> · Meperidine → <strong>Pethidine</strong></div>
                                <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200"><strong>Units:</strong> Glucose mg/dL ÷ 18 = <strong>mmol/L</strong> · mEq/L → <strong>mmol/L</strong> · Bilirubin mg/dL × 17.1 = <strong>µmol/L</strong> · (°F − 32) × 5/9 = <strong>°C</strong></div>
                              </div>
                            </div>
                          </div>
                        ` : ''}

                        ${chTab === 'mcqs' ? `
                          <!-- TAB 4: CHAPTER 100-MCQ PATHOPHYSIOLOGY PACK LAUNCHER -->
                          <div class="space-y-3.5">
                            ${chPack ? `
                              <div class="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-[#0F3D3E] to-[#0F6E6E] text-white space-y-4 shadow-md">
                                <div class="flex flex-wrap items-start justify-between gap-3">
                                  <div class="space-y-1">
                                    <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] font-extrabold uppercase">FCPaed Registrar Pathophysiology Pack · 100 Hard MCQs</div>
                                    <h4 class="text-lg font-extrabold tracking-tight">Chapter ${ch.num}: ${esc(chPack.label)}</h4>
                                    <p class="text-xs text-teal-100 leading-relaxed">100 distinct pathology &amp; pathophysiology vignettes • 4 equal-length options (A–D) • 0% length giveaways • Embedded SI vitals/labs strip • Tap-to-strike-out distractors • Full 4-option teardowns.</p>
                                  </div>
                                  <div class="px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-right shrink-0">
                                    <div class="text-[10px] font-bold uppercase text-teal-200">Chapter Mastery</div>
                                    <div class="text-base font-extrabold">${chAttempted} / ${chPack.count} ${chIsPro ? '<span class="text-amber-300">★ Pro</span>' : ''}</div>
                                    <div class="text-[11px] text-teal-100">${chAttempted ? chAcc + '% accuracy' : 'Not started yet'}</div>
                                  </div>
                                </div>
                                <div class="w-full h-2 rounded-full bg-white/15 overflow-hidden">
                                  <div class="h-full bg-amber-400 transition-all" style="width:${Math.min(100, Math.round((chAttempted / chPack.count) * 100))}%"></div>
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                  <button type="button" ${nelsonChMcqLoading[ch.num] ? 'disabled' : ''} onclick="HUB.loadAndStartNelsonChMcqs(${ch.num}, 'instant', 15)" class="px-4 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm transition shadow min-h-[48px]">
                                    ${nelsonChMcqLoading[ch.num] ? 'Loading 100 MCQs…' : 'Learn Mode · 15 Q (Instant)'}
                                  </button>
                                  <button type="button" ${nelsonChMcqLoading[ch.num] ? 'disabled' : ''} onclick="HUB.loadAndStartNelsonChMcqs(${ch.num}, 'timed', 25)" class="px-4 py-3 rounded-xl bg-white hover:bg-teal-50 text-slate-900 font-extrabold text-xs sm:text-sm transition shadow min-h-[48px]">
                                    Timed Exam · 25 Q (30 min)
                                  </button>
                                  <button type="button" ${nelsonChMcqLoading[ch.num] ? 'disabled' : ''} onclick="HUB.loadAndStartNelsonChMcqs(${ch.num}, 'instant', 100)" class="px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-extrabold text-xs sm:text-sm transition min-h-[48px]">
                                    Full 100-Q Gauntlet
                                  </button>
                                </div>
                              </div>
                            ` : `
                              <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                  <div>
                                    <span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[10px] font-extrabold uppercase">Dedicated 100-MCQ Pack Queued</span>
                                    <h4 class="text-sm sm:text-base font-extrabold text-slate-900 mt-1">Practice Chapter ${ch.num} &amp; Section ${activeSec.secNum} Now</h4>
                                    <p class="text-xs text-slate-600 mt-0.5">Dedicated 100-MCQ pathophysiology packs are rolling out in parts (Ch. 171 Diabetes Mellitus is live now!). Meanwhile, drill this specialty's vetted FCPaed Hard MCQs or the Section ${activeSec.secNum} Mastery Quiz:</p>
                                  </div>
                                </div>
                                <div class="flex flex-wrap gap-2">
                                  <button type="button" onclick="HUB.startTopicMastery('${secSpecId}')" class="px-4 py-2.5 rounded-xl bg-[#0F6E6E] hover:bg-[#0D5A5A] text-white text-xs font-extrabold min-h-[44px]">Launch Specialty Hard MCQs →</button>
                                  <button type="button" onclick="HUB.scrollToNelsonQuiz()" class="px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-extrabold min-h-[44px]">Section ${activeSec.secNum} 5-Q Quiz</button>
                                  <button type="button" onclick="HUB.openNelsonChapterDirect(23, 171, 'mcqs')" class="px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-xs font-extrabold min-h-[44px]">Try Ch. 171 · 100 Hard MCQs ★</button>
                                </div>
                              </div>
                            `}
                          </div>
                        ` : ''}
                      </div>
                    `;
                  })()}

                  <!-- Chapter Bottom Nav -->
                  <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <button type="button" onclick="HUB.toggleNelsonStudied(${ch.num})" class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${isDone ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-emerald-700 hover:bg-emerald-800 text-white'}">${isDone ? '✓ Chapter Marked Studied' : 'Mark Chapter Studied ✓'}</button>
                    <div class="flex items-center gap-2">
                      ${nextCh ? `<button type="button" onclick="HUB.setNelsonChap(${nextCh.num}); window.scrollTo({top: 0, behavior: 'smooth'});" class="px-3.5 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-extrabold">Next: Ch ${nextCh.num} →</button>` : `<button type="button" onclick="HUB.scrollToNelsonQuiz()" class="px-3.5 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-extrabold">Take Section ${activeSec.secNum} Quiz →</button>`}
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>

          <!-- End-of-Section Interactive Quiz -->
          ${quizHtml}
        </div>
      `;
    }

    function renderBedsideManual() {
      const M = window.SA_REGISTRAR_MANUAL;
      if (!M) {
        return '<div class="bg-white rounded-2xl border border-slate-200 p-6 text-sm text-slate-700">Bedside Examination Manual dataset is loading. Please refresh the page.</div>';
      }

      const tabs = [
        { id: 'safety', label: 'Fatal Order & 5-Bed Triage' },
        { id: 'antifreeze', label: 'Anti-Freeze & Cold-Call' },
        { id: 'age', label: 'Age-Based Exam (0–18 yr)' },
        { id: 'systematic', label: 'Systematic Exam (4A–4F)' },
        { id: 'presentations', label: '98 Presenting Complaints' },
        { id: 'scenarios', label: '33 Scenarios & 13 OSCEs' },
        { id: 'ward', label: 'Ward Rounds, Emergencies & Labs' },
        { id: 'consultant-pearls', label: 'SA Consultant Ward Pearls (15)' },
        { id: 'childrens-act', label: 'Children’s Act & HEADSS' }
      ];

      let bodyHtml = '';

      if (bmTab === 'consultant-pearls') {
        bodyHtml = window.WITS_HOD_MODULE ? window.WITS_HOD_MODULE.renderConsultantPearlsCard() : '';
      } else if (bmTab === 'childrens-act') {
        bodyHtml = window.WITS_HOD_MODULE ? window.WITS_HOD_MODULE.renderChildrensActCard() : '';
      } else if (bmTab === 'safety') {
        bodyHtml = `<div id="safetyTriageInlineHost">${window.SAFETY_TRIAGE_MODULE ? window.SAFETY_TRIAGE_MODULE.renderInlineWidget() : '<div class="p-6 text-sm text-slate-600">Loading Safety &amp; Triage Drills…</div>'}</div>`;
      } else if (bmTab === 'antifreeze') {
        const af = M.antiFreeze;
        const coldCallItem = (bmColdCallIdx !== null && af.verbalTemplates[bmColdCallIdx]) ? af.verbalTemplates[bmColdCallIdx] : null;
        bodyHtml = `
          <div class="space-y-6">
            <!-- Cold-Call Simulator Banner -->
            <div class="bg-white rounded-2xl border border-emerald-200 p-5 shadow-sm space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div class="flex items-center gap-2.5"><img loading="lazy" src="assets/img/illustrations/stethoscope-ecg.webp" alt="" class="w-9 h-9 object-contain bg-teal-50 border border-teal-200 rounded-xl p-1 shrink-0" /><h2 class="text-base font-bold text-slate-900">Consultant Cold-Call Drill — Don't Freeze Under Pressure</h2></div>
                  <p class="text-xs text-slate-600 mt-0.5">Hit the button below to simulate a consultant putting you on the spot on ward rounds or in the CMSA viva. Say your 7-step opening out loud before revealing the registrar template.</p>
                </div>
                <div class="flex flex-wrap gap-2">
                  <button type="button" onclick="HUB.setBmTab('safety')" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shrink-0">Fatal Order &amp; 5-Bed Triage →</button>
                  <button type="button" onclick="HUB.randomColdCall()" class="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shrink-0">Put Me on the Spot</button>
                </div>
              </div>
              ${coldCallItem ? `
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <div class="text-xs font-bold uppercase tracking-wide text-emerald-700">Consultant asks:</div>
                  <div class="text-sm font-bold text-slate-900">${esc(coldCallItem.question)}</div>
                  <div class="flex flex-wrap gap-2">
                    <button type="button" onclick="HUB.toggleBmTemplate(${bmColdCallIdx})" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold min-h-[44px]">${bmRevealedTemplates[bmColdCallIdx] ? 'Hide Model Verbal Opening' : 'Reveal Model Verbal Opening'}</button>
                  </div>
                  ${bmRevealedTemplates[bmColdCallIdx] ? `<div class="p-3.5 rounded-lg bg-white border border-emerald-200 text-sm text-slate-800 leading-relaxed">${esc(coldCallItem.template)}</div>` : ''}
                </div>
              ` : ''}
            </div>

            <!-- 7-Step Anti-Freeze Mental Framework -->
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div>
                <h2 class="text-base font-bold text-slate-900">The 7-Step Anti-Freeze Mental Framework</h2>
                <p class="text-xs text-slate-600 mt-0.5">Run this exact 7-step mental scaffold in your head in 5 seconds before speaking whenever asked "How do you examine this child?"</p>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${af.sevenSteps.map(s => `
                  <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div class="flex items-center gap-2">
                      <span class="px-2 py-0.5 rounded-md bg-teal-700 text-white text-xs font-bold">${esc(s.num)}</span>
                      <h3 class="text-sm font-bold text-slate-900">${esc(s.title)}</h3>
                    </div>
                    <p class="text-xs font-semibold text-teal-800">${esc(s.short)}</p>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(s.detail)}</p>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- 7 Registrar Verbal Templates -->
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 class="text-base font-bold text-slate-900">7 Registrar-Level Verbal Templates for Sudden Consultant Questions</h2>
                  <p class="text-xs text-slate-600 mt-0.5">Practice your response first, then reveal the exact consultant-grade verbal bridge.</p>
                </div>
                <div class="flex gap-2">
                  <button type="button" onclick="HUB.revealAllBmTemplates(true)" class="px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 min-h-[44px]">Reveal All</button>
                  <button type="button" onclick="HUB.revealAllBmTemplates(false)" class="px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 min-h-[44px]">Hide All</button>
                </div>
              </div>
              <div class="space-y-2.5">
                ${af.verbalTemplates.map((t, idx) => `
                  <div class="rounded-xl border border-slate-200 overflow-hidden">
                    <button type="button" onclick="HUB.toggleBmTemplate(${idx})" class="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100 text-left flex items-center justify-between gap-3">
                      <span class="text-sm font-semibold text-slate-900">${idx + 1}. ${esc(t.question)}</span>
                      <span class="text-xs font-bold text-teal-700 shrink-0">${bmRevealedTemplates[idx] ? 'Hide' : 'Reveal'}</span>
                    </button>
                    ${bmRevealedTemplates[idx] ? `
                      <div class="px-4 py-3 bg-white border-t border-slate-200 text-sm text-slate-800 leading-relaxed">${esc(t.template)}</div>
                    ` : ''}
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- 5 Fatal Pitfalls & 8 High-Speed Checklists -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div class="bg-white rounded-2xl border border-rose-200 p-5 shadow-sm space-y-3">
                <h2 class="text-base font-bold text-rose-800">5 Fatal Pitfalls That Immediately Fail Registrars</h2>
                <div class="space-y-2.5">
                  ${af.fatalPitfalls.map((p, i) => `
                    <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 space-y-1">
                      <div class="text-xs font-bold text-rose-900">${i + 1}. ${esc(p.title)}</div>
                      <p class="text-xs text-slate-700 leading-relaxed">${esc(p.detail)}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h2 class="text-base font-bold text-slate-900">8 High-Speed Bedside Mental Checklists</h2>
                <div class="space-y-2.5">
                  ${af.bedsideChecklists.map(c => `
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                      <div class="text-xs font-bold text-teal-800">${esc(c.trigger)}</div>
                      <p class="text-xs text-slate-700 leading-relaxed">${esc(c.algorithm)}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (bmTab === 'age') {
        const age = M.ageApproach;
        const activeCh = age.chapters.find(c => c.code === bmAgeCode) || age.chapters[0];
        bodyHtml = `
          <div class="space-y-6">
            <!-- Master Vitals Reference -->
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div>
                <div class="flex items-center gap-2.5"><img loading="lazy" src="assets/img/illustrations/crawling-baby.webp" alt="" class="w-10 h-10 object-contain bg-teal-50 border border-teal-200 rounded-xl p-1 shrink-0" /><h2 class="text-base font-bold text-slate-900">Master Age-Specific Paediatric Vitals &amp; Examination Reference</h2></div>
                <p class="text-xs text-slate-600 mt-0.5">${esc(age.altitudeNote)}</p>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-100 text-slate-800 border-b border-slate-200">
                      <th class="py-2 px-2.5 font-bold">Age Bracket</th>
                      <th class="py-2 px-2.5 font-bold">HR (bpm)</th>
                      <th class="py-2 px-2.5 font-bold">RR (/min)</th>
                      <th class="py-2 px-2.5 font-bold">SBP (mmHg)</th>
                      <th class="py-2 px-2.5 font-bold">Temp &amp; CRT</th>
                      <th class="py-2 px-2.5 font-bold">Growth Metrics</th>
                      <th class="py-2 px-2.5 font-bold">HC / SpO₂</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200">
                    ${age.vitalsTable.map(r => `
                      <tr class="hover:bg-slate-50">
                        <td class="py-2 px-2.5 font-semibold text-slate-900">${esc(r.age)}</td>
                        <td class="py-2 px-2.5 text-slate-700">${esc(r.hr)}</td>
                        <td class="py-2 px-2.5 text-slate-700">${esc(r.rr)}</td>
                        <td class="py-2 px-2.5 text-slate-700">${esc(r.sbp)}</td>
                        <td class="py-2 px-2.5 text-slate-700">${esc(r.temp_crt)}</td>
                        <td class="py-2 px-2.5 text-slate-700">${esc(r.growth)}</td>
                        <td class="py-2 px-2.5 text-slate-700">${esc(r.hc_spo2)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- 7 Age-Bracket Selector & 14 Bedside Steps -->
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div class="flex flex-wrap gap-2">
                ${age.chapters.map(c => `
                  <button type="button" onclick="HUB.setBmAge('${esc(c.code)}')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${c.code === activeCh.code ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'} min-h-[44px]">${esc(c.title)}</button>
                `).join('')}
              </div>
              <div class="pt-1">
                <h3 class="text-base font-bold text-slate-900 mb-3">${esc(activeCh.title)} — 14-Step Bedside Examination</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${activeCh.items.map(it => `
                    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                      <div class="flex items-center gap-2">
                        <span class="px-1.5 py-0.5 rounded bg-slate-900 text-white text-[11px] font-bold">${it.num}</span>
                        <span class="text-xs font-bold text-slate-900">${esc(it.label)}</span>
                      </div>
                      ${renderVerticalBulletList(it.content, "text-xs text-slate-700 leading-relaxed")}
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (bmTab === 'systematic') {
        const activeSys = M.systematicExams.find(s => s.code === bmSysCode) || M.systematicExams[0];
        bodyHtml = `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div class="flex flex-wrap gap-2">
              ${M.systematicExams.map(s => `
                <button type="button" onclick="HUB.setBmSys('${esc(s.code)}')" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${s.code === activeSys.code ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'} min-h-[44px]">${esc(s.title)}</button>
              `).join('')}
            </div>
            <div class="space-y-4 pt-1">
              <h2 class="text-base font-bold text-slate-900">${esc(activeSys.title)}</h2>
              ${activeSys.structuredSections ? `
                <div class="space-y-4">
                  ${activeSys.structuredSections.map(sec => `
                    <div class="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm">
                      <div class="px-4 py-2.5 bg-slate-900 text-white flex items-center gap-2.5">
                        <span class="px-2 py-0.5 rounded-md bg-teal-600 text-white text-[11px] font-extrabold uppercase tracking-wide">${esc(sec.step)}</span>
                        <h3 class="text-sm font-bold">${esc(sec.heading)}</h3>
                      </div>
                      <div class="p-4 divide-y divide-slate-100 space-y-4">
                        ${sec.items.map((it, idx) => `
                          <div class="${idx > 0 ? 'pt-4' : ''} space-y-2.5">
                            <h4 class="text-sm font-extrabold text-teal-900">${esc(it.sub)}</h4>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                                <div class="text-[11px] font-extrabold uppercase tracking-wide text-slate-600 mb-1.5">What to Look For &amp; Technique</div>
                                <ul class="list-disc pl-4 space-y-1 text-xs sm:text-sm text-slate-800 leading-relaxed">
                                  ${it.technique.map(t => `<li>${esc(t)}</li>`).join('')}
                                </ul>
                              </div>
                              <div class="p-3 rounded-xl bg-amber-50/70 border border-amber-200">
                                <div class="text-[11px] font-extrabold uppercase tracking-wide text-amber-900 mb-1.5">Abnormal Findings &amp; SA Differentials</div>
                                <ul class="list-disc pl-4 space-y-1 text-xs sm:text-sm text-slate-800 leading-relaxed">
                                  ${it.abnormal.map(a => `<li>${esc(a)}</li>`).join('')}
                                </ul>
                              </div>
                            </div>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  `).join('')}
                </div>
              ` : `<div class="space-y-3">${formatBmParagraphs(activeSys.body)}</div>`}
              ${activeSys.mistakesList ? `
                <div class="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-2">
                  <div class="text-xs font-bold uppercase tracking-wide text-rose-800">Common Registrar Mistakes to Avoid</div>
                  <ul class="list-disc pl-5 space-y-1 text-sm text-slate-800 leading-relaxed">
                    ${activeSys.mistakesList.map(m => `<li>${esc(m)}</li>`).join('')}
                  </ul>
                </div>
              ` : (activeSys.mistakes ? `
                <div class="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-1.5">
                  <div class="text-xs font-bold uppercase tracking-wide text-rose-800">Common Registrar Mistakes to Avoid</div>
                  <div class="text-sm text-slate-800 leading-relaxed whitespace-pre-line">${esc(activeSys.mistakes)}</div>
                </div>
              ` : '')}
              ${activeSys.presentation ? `
                <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 space-y-1.5">
                  <div class="text-xs font-bold uppercase tracking-wide text-teal-800">Verbatim Consultant Presentation Template</div>
                  <div class="text-sm text-slate-800 leading-relaxed whitespace-pre-line">${esc(activeSys.presentation)}</div>
                </div>
              ` : ''}
            </div>
          </div>
        `;
      } else if (bmTab === 'presentations') {
        const q = bmQuery.trim().toLowerCase();
        const filtered = M.presentations.filter(p => {
          if (bmDomain !== 'ALL' && p.domainCode !== bmDomain) return false;
          if (!q) return true;
          const hay = (p.code + ' ' + p.title + ' ' + p.domain + ' ' + Object.values(p.sections || {}).join(' ')).toLowerCase();
          return hay.includes(q);
        });
        const secLabels = [
          ['abcde', '1. Immediate Stabilization (ABCDE)'],
          ['history', '2. Key Focused History'],
          ['exam', '3. Targeted Bedside Examination'],
          ['ddx', '4. Differential Diagnosis'],
          ['red_flags', '5. Red Flags'],
          ['investigations', '6. Rational Investigations'],
          ['management', '7. Initial SA Management'],
          ['escalation', '8. Escalation & Consultant Presentation'],
          ['qa_traps', '9. Consultant Q&A & Exam Traps']
        ];
        bodyHtml = `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 class="text-base font-bold text-slate-900">98 Presenting-Complaint Approaches (10 Paediatric Domains)</h2>
                <p class="text-xs text-slate-600 mt-0.5">Filter by domain or search any symptom, sign, differential, or red flag across all ${M.presentations.length} structured syndrome entries.</p>
              </div>
              <span id="bmPresCount" class="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold">${filtered.length} shown</span>
            </div>
            <div>
              <label for="bmPresSearch" class="sr-only">Search presenting complaints</label>
              <input id="bmPresSearch" aria-label="Search presenting complaints" type="search" value="${esc(bmQuery)}" oninput="HUB.setBmQuery(this.value)" placeholder="Search e.g. stridor, bilious vomiting, DKA, murmur, jaundice, seizure, SAM..." class="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 text-sm focus:outline-none focus:border-teal-600 focus:bg-white" />
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" onclick="HUB.setBmDomain('ALL')" class="px-2.5 py-1 rounded-lg text-xs font-bold ${bmDomain === 'ALL' ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'} min-h-[44px]">All Domains (${M.presentations.length})</button>
              ${M.domains.map(d => `
                <button type="button" onclick="HUB.setBmDomain('${esc(d.code)}')" class="px-2.5 py-1 rounded-lg text-xs font-bold ${bmDomain === d.code ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'} min-h-[44px]">${esc(d.code)} ${esc(d.name)}</button>
              `).join('')}
            </div>
            <div id="bmPresList" class="space-y-2.5">
              ${filtered.length ? filtered.map(p => {
                const isOpen = bmExpandedPres === p.code;
                return `
                  <div class="rounded-xl border border-slate-200 overflow-hidden">
                    <button type="button" onclick="HUB.toggleBmPres('${esc(p.code)}')" class="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100 text-left flex items-center justify-between gap-3">
                      <div class="min-w-0">
                        <span class="inline-block px-2 py-0.5 rounded bg-teal-700 text-white text-[11px] font-bold mr-2">${esc(p.code)}</span>
                        <span class="text-sm font-bold text-slate-900">${esc(p.title)}</span>
                        <span class="ml-2 text-xs text-slate-600">(${esc(p.domain)})</span>
                      </div>
                      <span class="text-xs font-bold text-teal-700 shrink-0">${isOpen ? 'Collapse' : 'Open 9-Step'}</span>
                    </button>
                    ${isOpen ? `
                      <div class="p-4 bg-white border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-3">
                        ${secLabels.map(([k, lbl]) => p.sections && p.sections[k] ? `
                          <div class="p-3 rounded-xl ${k === 'red_flags' ? 'bg-rose-50 border border-rose-200' : (k === 'qa_traps' ? 'bg-amber-50 border border-amber-200' : 'bg-slate-50 border border-slate-200')} space-y-1">
                            <div class="text-xs font-bold ${k === 'red_flags' ? 'text-rose-800' : (k === 'qa_traps' ? 'text-amber-800' : 'text-teal-800')}">${esc(lbl)}</div>
                            ${renderVerticalBulletList(p.sections[k], "text-xs text-slate-800 leading-relaxed")}
                          </div>
                        ` : '').join('')}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('') : '<p class="text-sm text-slate-600 py-4 text-center">No matching presenting complaints found. Try clearing your search filter.</p>'}
            </div>
          </div>
        `;
      } else if (bmTab === 'scenarios') {
        const rq = bmRapidQuery.trim().toLowerCase();
        const rapidFiltered = M.scenarios.rapid.filter(r => !rq || (r.summary || '').toLowerCase().includes(rq) || String(r.num).includes(rq));
        bodyHtml = `
          <div class="space-y-4">
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="HUB.setBmScenarioSub('osce')" class="px-3.5 py-2 rounded-xl text-xs font-bold ${bmScenarioSub === 'osce' ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'}">13 CMSA CCA / OSCE Stations</button>
              <button type="button" onclick="HUB.setBmScenarioSub('deep')" class="px-3.5 py-2 rounded-xl text-xs font-bold ${bmScenarioSub === 'deep' ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'}">3 Deep-Dive Bedside Walkthroughs</button>
              <button type="button" onclick="HUB.setBmScenarioSub('rapid')" class="px-3.5 py-2 rounded-xl text-xs font-bold ${bmScenarioSub === 'rapid' ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'}">30 Rapid SA Scenarios</button>
            </div>

            ${bmScenarioSub === 'osce' ? `
              <div class="space-y-3">
                ${M.osceStations.map(st => {
                  const open = !!bmExpandedOsce[st.num];
                  return `
                    <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                      <button type="button" onclick="HUB.toggleBmOsce(${st.num})" class="w-full px-5 py-3.5 bg-slate-50 hover:bg-slate-100 text-left flex items-center justify-between gap-3">
                        <div>
                          <span class="inline-block px-2 py-0.5 rounded bg-indigo-700 text-white text-[11px] font-bold mr-2">Station ${st.num}</span>
                          <span class="text-sm font-bold text-slate-900">${esc(st.title)}</span>
                        </div>
                        <span class="text-xs font-bold text-teal-700 shrink-0">${open ? 'Collapse' : 'Expand Station'}</span>
                      </button>
                      ${open ? `
                        <div class="p-5 space-y-3 border-t border-slate-200">
                          <div class="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200">
                            <div class="text-xs font-bold text-indigo-800 mb-1">Candidate Instructions</div>
                            <p class="text-xs text-slate-800 leading-relaxed whitespace-pre-line">${esc(st.instructions)}</p>
                          </div>
                          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                              <div class="text-xs font-bold text-teal-800 mb-1">Step-by-Step Execution</div>
                              ${renderVerticalBulletList(st.execution, "text-xs text-slate-800 leading-relaxed")}
                            </div>
                            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                              <div class="text-xs font-bold text-teal-800 mb-1">Expected Findings</div>
                              ${renderVerticalBulletList(st.findings, "text-xs text-slate-800 leading-relaxed")}
                            </div>
                            <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                              <div class="text-xs font-bold text-emerald-800 mb-1">CMSA Marking Rubric</div>
                              ${renderVerticalBulletList(st.rubric, "text-xs text-slate-800 leading-relaxed")}
                            </div>
                            <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200">
                              <div class="text-xs font-bold text-teal-800 mb-1">Model Verbal Presentation</div>
                              <p class="text-xs text-slate-800 leading-relaxed whitespace-pre-line">${esc(st.presentation)}</p>
                            </div>
                          </div>
                          <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
                            <div class="text-xs font-bold text-amber-800 mb-1">Examiner Interrogation Q&amp;A</div>
                            <p class="text-xs text-slate-800 leading-relaxed whitespace-pre-line">${esc(st.examiner_qa)}</p>
                          </div>
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            ` : bmScenarioSub === 'deep' ? `
              <div class="space-y-4">
                ${M.scenarios.deep.map(d => `
                  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                    <h3 class="text-base font-bold text-slate-900">Scenario ${d.num}: ${esc(d.title)}</h3>
                    <div class="space-y-2.5">${formatBmParagraphs(d.body)}</div>
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                <div>
                  <label for="bmRapidSearch" class="sr-only">Search rapid scenarios</label>
                  <input id="bmRapidSearch" aria-label="Search rapid scenarios" type="search" value="${esc(bmRapidQuery)}" oninput="HUB.setBmRapidQuery(this.value)" placeholder="Filter 30 rapid SA scenarios (e.g. Kwashiorkor, TB, HIV, Rheumatic, DKA, Pyloric)..." class="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 text-sm focus:outline-none focus:border-teal-600 focus:bg-white" />
                </div>
                <div id="bmRapidList" class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${rapidFiltered.map(r => `
                    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                      <span class="inline-block px-2 py-0.5 rounded bg-slate-900 text-white text-[11px] font-bold">Scenario ${r.num}</span>
                      <p class="text-xs text-slate-800 leading-relaxed whitespace-pre-line">${esc(r.summary)}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            `}
          </div>
        `;
      } else if (bmTab === 'ward') {
        const w = M.wardRounds;
        bodyHtml = `
          <div class="space-y-4">
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="HUB.setBmWardSub('ward')" class="px-3.5 py-2 rounded-xl text-xs font-bold ${bmWardSub === 'ward' ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'}">14-Point Ward Rounds</button>
              <button type="button" onclick="HUB.setBmWardSub('emergencies')" class="px-3.5 py-2 rounded-xl text-xs font-bold ${bmWardSub === 'emergencies' ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'}">13 SA Emergencies</button>
              <button type="button" onclick="HUB.setBmWardSub('labs')" class="px-3.5 py-2 rounded-xl text-xs font-bold ${bmWardSub === 'labs' ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'}">18 Key Investigations</button>
              <button type="button" onclick="HUB.setBmWardSub('guidelines')" class="px-3.5 py-2 rounded-xl text-xs font-bold ${bmWardSub === 'guidelines' ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'}">11 Official SA Guidelines</button>
            </div>

            ${bmWardSub === 'ward' ? `
              <div class="space-y-4">
                <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                  <h2 class="text-base font-bold text-slate-900">14-Point Registrar Ward-Round Presentation Structure</h2>
                  <ol class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-800">
                    ${w.structure14.map((item, i) => `
                      <li class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2">
                        <span class="px-1.5 py-0.5 rounded bg-teal-700 text-white text-[11px] font-bold shrink-0">${i + 1}</span>
                        <span class="leading-relaxed">${esc(item)}</span>
                      </li>
                    `).join('')}
                  </ol>
                </div>
                <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                  <h3 class="text-sm font-bold text-slate-900">Handling Consultant Interruptions Smoothly</h3>
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                    ${w.interruptions.map(it => `
                      <div class="p-3.5 rounded-xl bg-teal-50 border border-teal-200 space-y-1">
                        <div class="text-xs font-bold text-teal-900">${esc(it.scenario)}</div>
                        <p class="text-xs text-slate-800 leading-relaxed">${esc(it.response)}</p>
                      </div>
                    `).join('')}
                  </div>
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div class="bg-white rounded-2xl border border-emerald-200 p-4 shadow-sm space-y-1.5">
                    <div class="text-xs font-bold uppercase text-emerald-800">Good Registrar Presentation</div>
                    <p class="text-xs text-slate-800 leading-relaxed whitespace-pre-line">${esc(w.goodExample)}</p>
                  </div>
                  <div class="bg-white rounded-2xl border border-rose-200 p-4 shadow-sm space-y-1.5">
                    <div class="text-xs font-bold uppercase text-rose-800">Bad Example: Too Long / Unfocused</div>
                    <p class="text-xs text-slate-800 leading-relaxed whitespace-pre-line">${esc(w.badLongExample)}</p>
                  </div>
                  <div class="bg-white rounded-2xl border border-amber-200 p-4 shadow-sm space-y-1.5">
                    <div class="text-xs font-bold uppercase text-amber-800">Bad Example: Too Short / Unsafe</div>
                    <p class="text-xs text-slate-800 leading-relaxed whitespace-pre-line">${esc(w.badShortExample)}</p>
                  </div>
                </div>
              </div>
            ` : bmWardSub === 'emergencies' ? `
              <div class="space-y-4">
                <div class="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-950 leading-relaxed">
                  <strong>Mandatory Safety Rule:</strong> ${esc(M.meta.safetyRule)}
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${M.emergencies.map(em => `
                    <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-1.5">
                      <div class="flex items-center gap-2">
                        <span class="px-2 py-0.5 rounded bg-rose-700 text-white text-[11px] font-bold">${em.num}</span>
                        <h3 class="text-sm font-bold text-slate-900">${esc(em.title)}</h3>
                      </div>
                      <p class="text-xs text-slate-700 leading-relaxed whitespace-pre-line">${esc(em.content)}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : bmWardSub === 'labs' ? `
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm overflow-x-auto">
                <h2 class="text-base font-bold text-slate-900 mb-3">Rational Investigation Strategy &amp; Interpretation (18 Core Paediatric Tests)</h2>
                <table class="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-100 text-slate-800 border-b border-slate-200">
                      <th class="py-2 px-2.5 font-bold">#</th>
                      <th class="py-2 px-2.5 font-bold">Investigation</th>
                      <th class="py-2 px-2.5 font-bold">When to Order vs Skip</th>
                      <th class="py-2 px-2.5 font-bold">How to Interpret</th>
                      <th class="py-2 px-2.5 font-bold">Immediate Action</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200">
                    ${M.investigations.map(inv => `
                      <tr class="hover:bg-slate-50 align-top">
                        <td class="py-2 px-2.5 font-bold text-slate-900">${inv.num}</td>
                        <td class="py-2 px-2.5 font-semibold text-slate-900">${esc(inv.name)}</td>
                        <td class="py-2 px-2.5 text-slate-700">${esc(inv.order_skip)}</td>
                        <td class="py-2 px-2.5 text-slate-700">${esc(inv.interpret)}</td>
                        <td class="py-2 px-2.5 text-slate-700">${esc(inv.action)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            ` : `
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h2 class="text-base font-bold text-slate-900">Verified Official South African &amp; International Guidelines Directory</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${M.saGuidelines.map(g => `
                    <a href="${esc(g.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(g.title)} (opens in new tab)" class="p-3.5 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 transition flex items-center justify-between gap-3">
                      <span class="text-xs font-bold text-slate-900">${esc(g.title)}</span>
                      <span class="text-xs font-bold text-teal-700 shrink-0">Open ↗</span>
                    </a>
                  `).join('')}
                </div>
              </div>
            `}
          </div>
        `;
      }

      return `
        <div class="space-y-5">
          <!-- Hero Header -->
          <div class="rounded-2xl bg-gradient-to-r from-slate-900 via-teal-950 to-emerald-950 text-white p-6 shadow-md space-y-2">
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white font-bold">SA Registrar Bedside Manual</span>
              <span class="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-100 font-semibold">11 Modules • 98 Presentations • 13 CMSA OSCEs</span>
            </div>
            <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight">Approaching a Patient — How to Examine &amp; Never Freeze</h1>
            <p class="text-xs sm:text-sm text-slate-200 max-w-3xl leading-relaxed">${esc(M.meta.subtitle)} Anchored to ${esc(M.meta.evidenceAnchor)}.</p>
          </div>

          <!-- 6-Tab Navigation -->
          <div class="flex flex-wrap gap-2" role="tablist" aria-label="Bedside examination manual sections">
            ${tabs.map(t => `
              <button type="button" role="tab" aria-selected="${bmTab === t.id ? 'true' : 'false'}" onclick="HUB.setBmTab('${t.id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${bmTab === t.id ? 'bg-teal-700 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'}">${esc(t.label)}</button>
            `).join('')}
          </div>

          ${bodyHtml}
        </div>
      `;
    }

    function renderLetsStudy() {
      const ern = CURATED.lets_study_ern;
      if (!ern || !Array.isArray(ern.chapters)) {
        return `<div class="bg-white border border-slate-200 rounded-2xl p-6 text-slate-600">LET’S STUDY data module not loaded.</div>`;
      }
      const chapters = ern.chapters;
      const meta = ern.meta || {};
      const progMap = state.ernProgress || {};
      const guidelinesReg = (CURATED.v9_extensions && CURATED.v9_extensions.verified_guidelines_registry) || [];

      const statusMeta = {
        not_started: { label: 'Not Started', cls: 'bg-slate-100 text-slate-600 border-slate-200' },
        in_progress: { label: 'In Progress', cls: 'bg-sky-50 text-sky-700 border-sky-200' },
        needs_revision: { label: 'Needs Revision', cls: 'bg-rose-50 text-rose-700 border-rose-200' },
        confident: { label: 'Confident', cls: 'bg-amber-50 text-amber-800 border-amber-200' },
        mastered: { label: 'Mastered', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' }
      };

      function getChapterStats(ch) {
        const p = progMap[ch.ch] || { status: 'not_started', readSections: [], note: '' };
        const mIds = ch.linked_mcq_ids || [];
        const mAtt = mIds.filter(id => state.attempts[id]);
        const mCorr = mAtt.filter(id => state.attempts[id].correct);
        const fIds = ch.linked_fc_ids || [];
        const fKnown = fIds.filter(id => state.srs[id] && state.srs[id].status === 'known');
        const mcqPct = mAtt.length ? Math.round((mCorr.length / mAtt.length) * 100) : null;
        const needsRev = (p.status === 'needs_revision') || (mcqPct !== null && mcqPct < 70);
        return { p, mTotal: mIds.length, mAtt: mAtt.length, mCorr: mCorr.length, mcqPct, fTotal: fIds.length, fKnown: fKnown.length, needsRev };
      }

      let masteredCount = 0, revQueueCount = 0, totalErnAtt = 0, totalErnCorr = 0;
      chapters.forEach(ch => {
        const st = getChapterStats(ch);
        if (st.p.status === 'mastered' || st.p.status === 'confident') masteredCount++;
        if (st.needsRev) revQueueCount++;
        totalErnAtt += st.mAtt;
        totalErnCorr += st.mCorr;
      });
      const overallPct = Math.round((masteredCount / chapters.length) * 100);
      const ernMcqAcc = totalErnAtt ? Math.round((totalErnCorr / totalErnAtt) * 100) + '%' : '—';

      const tabBtn = (id, label, badge) => {
        const active = activeLetsStudy.tab === id;
        return `<button type="button" onclick="HUB.setLetsStudyTab('${id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${active ? 'bg-teal-700 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'}">
          <span>${label}</span>${badge !== undefined ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] ${active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}">${badge}</span>` : ''}
        </button>`;
      };

      // Hero header
      let bodyHtml = `
        <div class="space-y-5">
          <div class="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-sm border border-teal-900/60">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div class="space-y-1.5">
                <div class="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  <span class="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/30">LET’S STUDY • REGISTRAR TO FELLOWSHIP</span>
                  <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">SA NDoH STGs (Jul 2026) Prioritised</span>
                </div>
                <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Essential Revision Notes in Paediatrics — Integrated Study Hub</h2>
                <p class="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">${esc(meta.adaptation_note || '')}</p>
              </div>
              <div class="flex flex-wrap gap-2 shrink-0">
                <button type="button" onclick="HUB.quizWeakErnChapters()" class="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow transition flex items-center gap-1.5">
                  <i data-lucide="zap" class="w-3.5 h-3.5"></i><span>Quiz Weak Topics</span>
                </button>
                <button type="button" onclick="HUB.openLetsStudyChapter(${activeLetsStudy.chNum || 1})" class="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow transition flex items-center gap-1.5">
                  <i data-lucide="book-open" class="w-3.5 h-3.5"></i><span>Resume Ch. ${activeLetsStudy.chNum || 1}</span>
                </button>
              </div>
            </div>

            <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
              <div class="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                <div class="text-[11px] text-slate-300 font-medium">Chapter Mastery</div>
                <div class="text-lg font-extrabold mt-0.5">${masteredCount} / ${chapters.length} <span class="text-xs font-semibold text-teal-300">(${overallPct}%)</span></div>
                <div class="w-full h-1.5 bg-white/15 rounded-full mt-2 overflow-hidden"><div class="h-full bg-teal-400 rounded-full" style="width:${overallPct}%"></div></div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10 cursor-pointer hover:bg-white/15 transition" onclick="HUB.setLetsStudyTab('revision')">
                <div class="text-[11px] text-slate-300 font-medium">Revision Priority Queue</div>
                <div class="text-lg font-extrabold mt-0.5 text-rose-300">${revQueueCount} <span class="text-xs font-semibold text-slate-200">flagged</span></div>
                <div class="text-[11px] text-slate-300 mt-1">Needs revision or &lt;70% MCQs</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                <div class="text-[11px] text-slate-300 font-medium">ERN Linked MCQs &amp; Cards</div>
                <div class="text-lg font-extrabold mt-0.5 text-emerald-300">${meta.total_ern_mcqs || 50} MCQs • ${meta.total_ern_flashcards || 75} Cards</div>
                <div class="text-[11px] text-slate-300 mt-1">Accuracy: ${ernMcqAcc} (${totalErnAtt} attempted)</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                <div class="text-[11px] text-slate-300 font-medium">2012 Book → SA/Current Flags</div>
                <div class="text-lg font-extrabold mt-0.5 text-amber-300">${meta.total_guideline_deltas || 29} Updates</div>
                <div class="text-[11px] text-slate-300 mt-1">Outdated UK rules flagged clearly</div>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap gap-2">
              ${tabBtn('chapters', 'All 25 Chapters', chapters.length)}
              ${tabBtn('reader', 'Chapter Reader (Ch. ' + (activeLetsStudy.chNum || 1) + ')')}
              ${tabBtn('mapping', 'Chapter-to-Hub Mapping', '25 → 19')}
              ${tabBtn('revision', 'Needs Revision Queue', revQueueCount)}
            </div>
          </div>
      `;

      // SUB-TAB 1: ALL 25 CHAPTERS GRID
      if (activeLetsStudy.tab === 'chapters') {
        const q = (activeLetsStudy.query || '').trim().toLowerCase();
        const sf = activeLetsStudy.statusFilter || 'all';
        const filtered = chapters.filter(ch => {
          const st = getChapterStats(ch);
          if (sf !== 'all' && st.p.status !== sf) return false;
          if (q) {
            const blob = (ch.title + ' ' + ch.authors + ' ' + ch.overview + ' ' + specName(ch.mapped_specialty_id) + ' ' + (ch.sections || []).map(s => s.heading).join(' ')).toLowerCase();
            if (!blob.includes(q)) return false;
          }
          return true;
        });

        bodyHtml += `
          <div class="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div class="relative flex-1 max-w-md">
              <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-2.5"></i>
              <input id="ernSearchInput" type="text" value="${esc(activeLetsStudy.query || '')}" oninput="HUB.setLetsStudyQuery(this.value)" placeholder="Search 25 ERN chapters, topics, SA guidelines..." class="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div class="flex flex-wrap gap-1.5 text-[11px]">
              ${['all','not_started','in_progress','needs_revision','confident','mastered'].map(k => `
                <button type="button" onclick="HUB.setLetsStudyFilter('${k}')" class="px-2.5 py-1.5 rounded-lg font-semibold border transition ${sf === k ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'} min-h-[44px]">${k === 'all' ? 'All (25)' : statusMeta[k].label}</button>
              `).join('')}
            </div>
          </div>

          <div id="ernChapterGrid" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            ${filtered.map(ch => {
              const st = getChapterStats(ch);
              const sm = statusMeta[st.p.status] || statusMeta.not_started;
              const deltas = (ch.sa_guideline_deltas || []).length;
              return `
                <div class="bg-white border border-slate-200 rounded-2xl p-4 hover:border-teal-400 hover:shadow-md transition flex flex-col justify-between gap-3">
                  <div class="space-y-2">
                    <div class="flex items-start justify-between gap-2">
                      <span class="px-2 py-0.5 rounded-lg bg-slate-900 text-white text-[11px] font-bold">Ch. ${ch.ch} • ${esc(ch.pdf_pages)}</span>
                      <span class="px-2 py-0.5 rounded-lg text-[10px] font-bold border ${sm.cls}">${sm.label}</span>
                    </div>
                    <div>
                      <h3 class="font-extrabold text-slate-900 text-base leading-snug cursor-pointer hover:text-teal-700" onclick="HUB.openLetsStudyChapter(${ch.ch})">${esc(ch.title)}</h3>
                      <div class="text-[11px] text-slate-500 mt-0.5">Mapped to: <span class="font-semibold text-teal-700">${esc(specName(ch.mapped_specialty_id))}</span></div>
                    </div>
                    <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed">${esc(ch.overview)}</p>
                    <div class="flex flex-wrap gap-1.5 pt-1 text-[10px] font-semibold">
                      ${deltas ? `<span class="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">⚠ ${deltas} SA/Current Update${deltas > 1 ? 's' : ''}</span>` : ''}
                      <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">${st.mTotal} ERN MCQs${st.mcqPct !== null ? ' (' + st.mcqPct + '%)' : ''}</span>
                      <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">${st.fTotal} Cards</span>
                      <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">${(ch.linked_case_ids || []).length} Case${(ch.linked_case_ids || []).length !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                  <div class="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                    <button type="button" onclick="HUB.openLetsStudyChapter(${ch.ch})" class="flex-1 px-3 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs transition min-h-[44px]">Study Notes</button>
                    <button type="button" onclick="HUB.practiceErnChapter(${ch.ch})" class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition min-h-[44px]" title="Chapter MCQs">MCQs</button>
                    <button type="button" onclick="HUB.flashcardsErnChapter(${ch.ch})" class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition min-h-[44px]" title="Chapter Flashcards">Cards</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }

      // SUB-TAB 2: FULL REGISTRAR CHAPTER READER
      else if (activeLetsStudy.tab === 'reader') {
        const ch = chapters.find(c => c.ch === Number(activeLetsStudy.chNum)) || chapters[0];
        const st = getChapterStats(ch);
        const sm = statusMeta[st.p.status] || statusMeta.not_started;
        const readSet = new Set(st.p.readSections || []);
        const prevCh = ch.ch > 1 ? ch.ch - 1 : null;
        const nextCh = ch.ch < 25 ? ch.ch + 1 : null;
        const linkedCases = (ch.linked_case_ids || []).map(cid => CURATED.clinical_cases.find(x => x.id === cid)).filter(Boolean);
        const linkedGuides = (ch.guideline_refs || []).map(idx => guidelinesReg[idx]).filter(Boolean);

        bodyHtml += `
          ${renderMcqReturnBanner()}
          <div id="ern-ch-top-${ch.ch}" class="grid grid-cols-1 xl:grid-cols-4 gap-5">
            <!-- Left Chapter Switcher Sidebar (Desktop) -->
            <div class="xl:col-span-1 space-y-3">
              <div class="bg-white border border-slate-200 rounded-2xl p-3 max-h-[75vh] overflow-y-auto">
                <div class="text-xs font-extrabold text-slate-500 uppercase tracking-wider px-2 pb-2 border-b border-slate-100">All 25 Chapters</div>
                <div class="mt-2 space-y-1">
                  ${chapters.map(c => {
                    const cst = getChapterStats(c);
                    const isCur = c.ch === ch.ch;
                    const dotCls = cst.p.status === 'mastered' ? 'bg-emerald-500' : cst.p.status === 'confident' ? 'bg-amber-500' : cst.p.status === 'needs_revision' ? 'bg-rose-500' : cst.p.status === 'in_progress' ? 'bg-sky-500' : 'bg-slate-300';
                    return `<button type="button" onclick="HUB.openLetsStudyChapter(${c.ch})" class="w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition ${isCur ? 'bg-teal-700 text-white font-bold' : 'hover:bg-slate-100 text-slate-700'}">
                      <span class="leading-snug break-words"><span class="opacity-75 mr-1">${c.ch}.</span>${esc(c.title)}</span>
                      <span class="w-2 h-2 rounded-full shrink-0 ${isCur ? 'bg-white' : dotCls}"></span>
                    </button>`;
                  }).join('')}
                </div>
              </div>
            </div>

            <!-- Main Chapter Content -->
            <div class="xl:col-span-3 space-y-5">
              <!-- Chapter Header & Cross-Module Launchpad -->
              <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span class="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white">ERN Chapter ${ch.ch} • ${esc(ch.pdf_pages)}</span>
                      <span class="px-2.5 py-0.5 rounded-lg bg-teal-50 text-teal-800 border border-teal-200">${esc(specName(ch.mapped_specialty_id))}</span>
                      <span class="px-2.5 py-0.5 rounded-lg border ${sm.cls}">${sm.label}</span>
                    </div>
                    <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">${esc(ch.title)}</h2>
                    <div class="text-xs text-slate-500 mt-0.5">Book Chapter Authors: ${esc(ch.authors)} • Original Registrar Synthesis + SA/Current Guidelines</div>
                  </div>
                  <div class="flex items-center gap-1.5">
                    ${prevCh ? `<button type="button" onclick="HUB.openLetsStudyChapter(${prevCh})" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 min-h-[44px]">← Ch. ${prevCh}</button>` : ''}
                    ${nextCh ? `<button type="button" onclick="HUB.openLetsStudyChapter(${nextCh})" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 min-h-[44px]">Ch. ${nextCh} →</button>` : ''}
                    <button type="button" onclick="HUB.printErnChapter(${ch.ch})" class="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1 min-h-[44px]"><i data-lucide="printer" class="w-3.5 h-3.5"></i><span>Print</span></button>
                  </div>
                </div>

                <!-- Mastery Status Selector -->
                <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 text-xs">
                  <span class="font-bold text-slate-500 mr-1">My Progress:</span>
                  ${['not_started','in_progress','needs_revision','confident','mastered'].map(k => `
                    <button type="button" onclick="HUB.setErnStatus(${ch.ch}, '${k}')" class="px-2.5 py-1 rounded-lg font-semibold border transition ${st.p.status === k ? 'bg-teal-700 text-white border-teal-700' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'} min-h-[44px]">${statusMeta[k].label}</button>
                  `).join('')}
                </div>

                <!-- Cross-Module Topic Launchpad -->
                <div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2.5">
                  <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Integrated Topic Launchpad (Linked MCQs, Flashcards, Cases &amp; Existing Hub Modules)</div>
                  <div class="flex flex-wrap gap-2">
                    <button type="button" onclick="HUB.practiceErnChapter(${ch.ch})" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition min-h-[44px]">Practice Ch. ${ch.ch} ERN MCQs (${st.mTotal})</button>
                    <button type="button" onclick="HUB.practiceSpecialty('${ch.mapped_specialty_id}')" class="px-3 py-1.5 rounded-lg bg-white border border-teal-300 text-teal-800 hover:bg-teal-50 text-xs font-bold transition min-h-[44px]">All ${esc(specName(ch.mapped_specialty_id))} MCQs</button>
                    <button type="button" onclick="HUB.flashcardsErnChapter(${ch.ch})" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition min-h-[44px]">Study Ch. ${ch.ch} Flashcards (${st.fTotal})</button>
                    ${linkedCases.map(lc => `<button type="button" onclick="HUB.openLinkedCase('${lc.id}')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition min-h-[44px]">Case: ${esc(lc.title.length > 38 ? lc.title.slice(0,38)+'…' : lc.title)}</button>`).join('')}
                  </div>
                  ${(ch.existing_hub_links && ch.existing_hub_links.length) ? `
                    <div class="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-200/80 text-[11px]">
                      <span class="font-bold text-slate-500">Existing Hub Links (No Duplication):</span>
                      ${ch.existing_hub_links.map(lk => `<button type="button" onclick="${lk.spec ? `HUB.openSpecialty('${lk.spec}')` : `HUB.navigate('${lk.view}')`}" class="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 hover:border-teal-400 hover:text-teal-800 font-semibold">${esc(lk.label)} →</button>`).join('')}
                    </div>
                  ` : ''}
                </div>
              </div>

              <!-- Outdated 2012 Book vs Current / South African Guideline Alerts -->
              ${(ch.sa_guideline_deltas && ch.sa_guideline_deltas.length) ? `
                <div class="bg-amber-50/80 border-2 border-amber-300 rounded-2xl p-5 space-y-3">
                  <div class="flex items-center gap-2 text-amber-900 font-extrabold text-sm">
                    <i data-lucide="alert-triangle" class="w-4 h-4 text-amber-600"></i>
                    <span>Guideline Update Alerts: 2012 UK Book vs Current South African / International Standards</span>
                  </div>
                  <div class="space-y-3">
                    ${ch.sa_guideline_deltas.map(d => `
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 bg-white rounded-xl p-3.5 border border-amber-200">
                        <div class="space-y-1">
                          <div class="text-[10px] font-extrabold uppercase tracking-wider text-rose-700">⚠ Outdated / UK-Specific in 2012 Book</div>
                          <p class="text-xs text-slate-700 leading-relaxed">${esc(d.book_claim)}</p>
                        </div>
                        <div class="space-y-1 md:border-l md:border-slate-200 md:pl-3">
                          <div class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">✓ Current SA / Authoritative Standard</div>
                          <p class="text-xs text-slate-800 font-medium leading-relaxed">${esc(d.current_update)}</p>
                          <div class="text-[10px] text-teal-700 font-semibold pt-0.5">Source: ${esc(d.source)}</div>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <!-- Structured Registrar Study Sections -->
              <div class="space-y-4">
                ${(ch.sections || []).map((sec, idx) => {
                  const isRead = readSet.has(idx);
                  return `
                    <div id="ern-sec-${ch.ch}-${idx}" class="bg-white border ${isRead ? 'border-emerald-300' : 'border-slate-200'} ${mcqHighlightTarget && mcqHighlightTarget.domId === ('ern-sec-' + ch.ch + '-' + idx) ? 'mcq-target-highlight' : ''} rounded-2xl p-5 space-y-3 shadow-sm">
                      <div class="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                        <h3 class="font-extrabold text-slate-900 text-base">${esc(sec.heading)}</h3>
                        <button type="button" onclick="HUB.toggleErnSection(${ch.ch}, ${idx})" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${isRead ? 'bg-emerald-50 text-emerald-700 border-emerald-300' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'} min-h-[44px]">${isRead ? '✓ Studied' : 'Mark Studied'}</button>
                      </div>
                      ${sec.bullets ? `
                        <ul class="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                          ${sec.bullets.map(b => `<li>${esc(b)}</li>`).join('')}
                        </ul>
                      ` : ''}
                      ${sec.table ? `
                        <div class="overflow-x-auto rounded-xl border border-slate-200">
                          <table class="w-full text-left text-xs border-collapse">
                            <thead class="bg-slate-900 text-white">
                              <tr>${sec.table.headers.map(h => `<th class="px-3 py-2.5 font-bold">${esc(h)}</th>`).join('')}</tr>
                            </thead>
                            <tbody class="divide-y divide-slate-200 bg-white">
                              ${sec.table.rows.map((row, rIdx) => `
                                <tr class="${rIdx % 2 === 1 ? 'bg-slate-50/70' : ''}">
                                  ${row.map((cell, cIdx) => `<td class="px-3 py-2.5 align-top leading-relaxed ${cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-700'}">${esc(cell)}</td>`).join('')}
                                </tr>
                              `).join('')}
                            </tbody>
                          </table>
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>

              <!-- High-Yield Summary & Fellowship Exam Pearls -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="bg-teal-50 border border-teal-200 rounded-2xl p-4 space-y-2">
                  <div class="text-xs font-extrabold uppercase tracking-wider text-teal-800 flex items-center gap-1.5"><i data-lucide="sparkles" class="w-4 h-4"></i><span>High-Yield Clinical Summary</span></div>
                  <p class="text-xs sm:text-sm text-teal-950 leading-relaxed">${esc(ch.high_yield_summary)}</p>
                </div>
                <div class="bg-indigo-50 border border-indigo-200 rounded-2xl p-4 space-y-2">
                  <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-800 flex items-center gap-1.5"><i data-lucide="graduation-cap" class="w-4 h-4"></i><span>FC Paed(SA) &amp; MRCPCH Exam Pearls</span></div>
                  <ul class="space-y-1.5 text-xs sm:text-sm text-indigo-950 list-disc pl-4 leading-relaxed">
                    ${(ch.exam_pearls || []).map(p => `<li>${esc(p)}</li>`).join('')}
                  </ul>
                </div>
              </div>

              <!-- Verified Authoritative Guidelines & Personal Revision Note -->
              <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                ${linkedGuides.length ? `
                  <div class="space-y-2">
                    <div class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Linked Authoritative Guidelines</div>
                    <div class="flex flex-wrap gap-2">
                      ${linkedGuides.map(g => `<a href="${esc(g.url)}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-xs font-semibold text-slate-800 hover:text-teal-800 transition flex items-center gap-1.5"><span>${esc(g.title)} (${esc(g.pub_date)})</span><i data-lucide="external-link" class="w-3 h-3"></i></a>`).join('')}
                    </div>
                  </div>
                ` : ''}
                <div class="space-y-1.5 pt-2 border-t border-slate-100">
                  <label class="text-xs font-extrabold uppercase tracking-wider text-slate-500">My Personal Chapter Annotations (Auto-Saved)</label>
                  <textarea rows="3" oninput="HUB.saveErnNote(${ch.ch}, this.value)" placeholder="Add your personal ward pearls, consultant viva points, or reminders for Ch. ${ch.ch}..." class="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500">${esc(st.p.note || '')}</textarea>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      // SUB-TAB 3: CHAPTER-TO-HUB MAPPING MATRIX
      else if (activeLetsStudy.tab === 'mapping') {
        bodyHtml += `
          <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div class="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-extrabold text-slate-900 text-base">Complete 25-Chapter Mapping Matrix (ERN 3rd Ed. → Mayat Study Hub)</h3>
                <p class="text-xs text-slate-500">Every chapter mapped to its Study Hub specialty, existing modules (preventing duplication), linked MCQs/flashcards/cases, and SA guideline updates.</p>
              </div>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-slate-900 text-white">
                  <tr>
                    <th class="px-3 py-2.5 font-bold">Ch. &amp; PDF Pages</th>
                    <th class="px-3 py-2.5 font-bold">ERN Book Chapter</th>
                    <th class="px-3 py-2.5 font-bold">Mapped Hub Specialty</th>
                    <th class="px-3 py-2.5 font-bold">Linked Resources</th>
                    <th class="px-3 py-2.5 font-bold">SA/Guideline Flags</th>
                    <th class="px-3 py-2.5 font-bold">Status</th>
                    <th class="px-3 py-2.5 font-bold">Action</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  ${chapters.map((ch, idx) => {
                    const st = getChapterStats(ch);
                    const sm = statusMeta[st.p.status] || statusMeta.not_started;
                    return `
                      <tr class="${idx % 2 === 1 ? 'bg-slate-50/70' : ''} hover:bg-teal-50/40">
                        <td class="px-3 py-2.5 font-bold text-slate-900 whitespace-nowrap">Ch. ${ch.ch} <span class="text-slate-500 font-normal">(${esc(ch.pdf_pages)})</span></td>
                        <td class="px-3 py-2.5 font-semibold text-slate-900">${esc(ch.title)}</td>
                        <td class="px-3 py-2.5 text-teal-800 font-semibold">${esc(specName(ch.mapped_specialty_id))}</td>
                        <td class="px-3 py-2.5 text-slate-600 whitespace-nowrap">${st.mTotal} MCQs • ${st.fTotal} Cards • ${(ch.linked_case_ids||[]).length} Case(s)</td>
                        <td class="px-3 py-2.5"><span class="px-2 py-0.5 rounded bg-amber-50 text-amber-800 font-bold border border-amber-200">${(ch.sa_guideline_deltas||[]).length} flagged</span></td>
                        <td class="px-3 py-2.5"><span class="px-2 py-0.5 rounded text-[10px] font-bold border ${sm.cls}">${sm.label}</span></td>
                        <td class="px-3 py-2.5 whitespace-nowrap"><button type="button" onclick="HUB.openLetsStudyChapter(${ch.ch})" class="px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-bold text-[11px] min-h-[44px]">Study →</button></td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }

      // SUB-TAB 4: REVISION PRIORITY QUEUE
      else if (activeLetsStudy.tab === 'revision') {
        const revList = chapters.map(ch => ({ ch, st: getChapterStats(ch) })).filter(x => x.st.needsRev || x.st.p.status === 'not_started');
        bodyHtml += `
          <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 class="font-extrabold text-slate-900 text-base">Topics Requiring Further Revision</h3>
                <p class="text-xs text-slate-500">Automatically prioritises chapters marked "Needs Revision", chapters with &lt;70% linked MCQ accuracy, and chapters not yet started.</p>
              </div>
              <button type="button" onclick="HUB.quizWeakErnChapters()" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm">Launch Targeted Weak-Topic Quiz</button>
            </div>
            ${revList.length === 0 ? `<div class="p-6 text-center text-sm text-emerald-700 font-bold bg-emerald-50 rounded-xl border border-emerald-200">Outstanding work! All 25 chapters are studied and above 70% accuracy.</div>` : `
              <div class="space-y-2.5">
                ${revList.map(({ ch, st }) => {
                  const reason = st.p.status === 'needs_revision' ? 'Marked Needs Revision' : (st.mcqPct !== null && st.mcqPct < 70) ? `MCQ Accuracy ${st.mcqPct}% (<70%)` : 'Not Started Yet';
                  return `
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border ${st.needsRev ? 'border-rose-200 bg-rose-50/40' : 'border-slate-200 bg-slate-50/50'}">
                      <div>
                        <div class="flex items-center gap-2">
                          <span class="font-extrabold text-slate-900 text-sm">Ch. ${ch.ch}: ${esc(ch.title)}</span>
                          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${st.needsRev ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-700'}">${reason}</span>
                        </div>
                        <div class="text-xs text-slate-500 mt-0.5">${esc(specName(ch.mapped_specialty_id))} • ${esc(ch.pdf_pages)} • ${(ch.sa_guideline_deltas||[]).length} SA guideline alerts</div>
                      </div>
                      <div class="flex flex-wrap gap-1.5 shrink-0">
                        <button type="button" onclick="HUB.openLetsStudyChapter(${ch.ch})" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold min-h-[44px]">Revise Notes</button>
                        <button type="button" onclick="HUB.practiceErnChapter(${ch.ch})" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 text-xs font-bold min-h-[44px]">MCQs</button>
                        <button type="button" onclick="HUB.flashcardsErnChapter(${ch.ch})" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 text-xs font-bold min-h-[44px]">Cards</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>
        `;
      }

      bodyHtml += `</div>`;
      return bodyHtml;
    }


    // =========================================================================
    // V12 ENGINE: NEONATAL IMAGING & RADIOLOGY + 4 EXAM-DAY SIMULATORS
    // =========================================================================
    const v12Ui = {
      neoTab: 'theory',
      neoModId: 1,
      imgCaseIdx: 0,
      imgBlinded: true,
      imgCompare: false,
      imgActiveSpot: null,
      imgAnswers: {},
      neoMcqIdx: 0,
      neoMcqAnswers: {},
      neoFcIdx: 0,
      neoFcFlipped: false,
      // Voice/Timer CCA Simulator
      simIdx: 0,
      simRunning: false,
      simElapsed: 0,
      simVoice: true,
      simTimer: null,
      simSpoken: {},
      simRubric: {},
      simGrade: '',
      // 60-Sec Visual Spotter
      spotCat: 'All',
      spotIdx: 0,
      spotSec: 60,
      spotRunning: false,
      spotTimer: null,
      spotRevealed: false,
      // Dynamic Serial Lab Interpreter
      labScenIdx: 0,
      labHistory: {},   // scenId -> [ { t, ..., feedback, optimal } ]
      labStepIdx: {}    // scenId -> int
    };

    function ensureV12State() {
      if (!state.neoImgProgress) state.neoImgProgress = { readMods: {}, imgScores: {} };
      if (!state.neoImgProgress.readMods) state.neoImgProgress.readMods = {};
      if (!state.neoImgProgress.imgScores) state.neoImgProgress.imgScores = {};
      if (!Array.isArray(state.simHistory)) state.simHistory = [];
      if (!state.spotterScores) state.spotterScores = {};
      if (!state.serialLabProgress) state.serialLabProgress = {};
    }

    function speakTextV12(txt) {
      if (!v12Ui.simVoice || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(txt);
        u.rate = 1.02;
        u.lang = 'en-ZA';
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }

    function renderExamFatigueAndDomainAnalytics(exam, bySpec) {
      if (!exam || !exam.questions || !exam.questions.length) return '';
      const qs = exam.questions;
      const third = Math.max(1, Math.ceil(qs.length / 3));
      const buckets = [
        { label: 'Hour 1 (Early)', slice: qs.slice(0, third) },
        { label: 'Hour 2 (Mid)', slice: qs.slice(third, third * 2) },
        { label: 'Hour 3 (Late)', slice: qs.slice(third * 2) }
      ].filter(b => b.slice.length > 0).map(b => {
        const c = b.slice.filter(q => exam.answers[q.id] === q.correct_key).length;
        return { label: b.label, pct: Math.round((c / b.slice.length) * 100), c, n: b.slice.length };
      });
      const lost = Object.entries(bySpec)
        .map(([sid, st]) => ({ sid, wrong: st.total - st.correct, total: st.total }))
        .filter(x => x.wrong > 0)
        .sort((a, b) => b.wrong - a.wrong)
        .slice(0, 4);
      const elapsed = Math.max(1, (exam.totalSec || 5400) - (exam.remainingSec || 0));
      const secPerQ = Math.round(elapsed / qs.length);

      return `
        <div class="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="bg-slate-800/80 border border-slate-700 rounded-xl p-3 space-y-2">
            <div class="flex items-center justify-between font-bold text-teal-300">
              <span>Exam-Fatigue Curve (Accuracy by Block)</span>
              <span class="text-slate-300 font-normal">Avg ${secPerQ}s / Q</span>
            </div>
            <div class="space-y-1.5">
              ${buckets.map(b => `
                <div>
                  <div class="flex justify-between text-[11px] text-slate-200"><span>${b.label}</span><span class="font-bold">${b.pct}% (${b.c}/${b.n})</span></div>
                  <div class="w-full h-2 bg-slate-700 rounded-full overflow-hidden mt-0.5">
                    <div class="h-full ${b.pct >= 65 ? 'bg-emerald-400' : b.pct >= 50 ? 'bg-amber-400' : 'bg-rose-400'}" style="width:${b.pct}%"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="bg-slate-800/80 border border-slate-700 rounded-xl p-3 space-y-1.5">
            <div class="font-bold text-rose-300">Top Marks-Lost-by-Domain</div>
            ${lost.length ? lost.map(x => `
              <div class="flex justify-between text-[11px] text-slate-200 border-b border-slate-700/60 pb-1">
                <span class="capitalize">${esc(x.sid.replace(/-/g, ' '))}</span>
                <span class="font-bold text-rose-300">-${x.wrong} marks (${x.total - x.wrong}/${x.total})</span>
              </div>
            `).join('') : '<div class="text-emerald-300 text-[11px]">Zero marks lost — fellowship distinction!</div>'}
          </div>
        </div>
      `;
    }

    function renderVoiceTimerSim() {
      ensureV12State();
      const simData = (CURATED.v12_simulators && CURATED.v12_simulators.cca_voice_cases) || [];
      const cur = simData[v12Ui.simIdx] || simData[0];
      if (!cur) return '<div class="p-6 bg-white rounded-2xl border">Simulator data unavailable.</div>';
      const remaining = Math.max(0, cur.total_sec - v12Ui.simElapsed);
      const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
      const ss = String(remaining % 60).padStart(2, '0');
      const inViva = v12Ui.simElapsed >= cur.clerking_sec;
      const duePrompts = cur.interruptions.filter(p => v12Ui.simElapsed >= p.at_sec);
      const checkedRubric = cur.rubric.filter((_, i) => v12Ui.simRubric[cur.id + '-' + i]).length;

      return `
        <div class="space-y-4">
          <div class="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white rounded-2xl p-5 shadow-md space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-500/30 text-rose-200">CMSA Exam-Day Simulation</span>
                <h3 class="text-lg font-extrabold mt-1">Interactive Long-Case (35m) &amp; Short-Case (8m) Voice/Timer Simulator</h3>
                <p class="text-xs text-slate-300">Live Examiner Interruption Prompts every 2 minutes + CMSA Pass / Borderline / Fail self-grading rubric.</p>
              </div>
              <div class="text-right">
                <div class="text-[10px] uppercase tracking-wider ${inViva ? 'text-amber-300' : 'text-emerald-300'} font-bold">${inViva ? 'EXAMINER VIVA PHASE' : 'CLERKING / EXAM PHASE'}</div>
                <div id="v12SimClock" class="text-3xl font-mono font-extrabold text-white">${mm}:${ss}</div>
              </div>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${simData.map((c, idx) => `
                <button type="button" onclick="HUB.v12SelectSim(${idx})" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${idx === v12Ui.simIdx ? 'bg-white text-slate-900' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'} min-h-[44px]">
                  ${esc(c.type)}: ${esc(c.specialty)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-900">${esc(cur.type)}</span>
                  <h4 class="font-extrabold text-slate-900 text-base mt-1">${esc(cur.title)}</h4>
                </div>
                <div class="flex flex-wrap gap-2">
                  <button type="button" onclick="HUB.v12ToggleSim()" class="px-4 py-2 rounded-xl text-xs font-bold text-white ${v12Ui.simRunning ? 'bg-amber-600 hover:bg-amber-500' : 'bg-teal-700 hover:bg-teal-600'}">
                    ${v12Ui.simRunning ? 'Pause Timer' : (v12Ui.simElapsed > 0 ? 'Resume' : 'Start Case')}
                  </button>
                  <button type="button" onclick="HUB.v12JumpSim(120)" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700">+2 Min Jump</button>
                  <button type="button" onclick="HUB.v12ResetSim()" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700">Reset</button>
                  <button type="button" onclick="HUB.v12ToggleVoice()" class="px-3 py-2 rounded-xl text-xs font-bold border ${v12Ui.simVoice ? 'bg-sky-50 border-sky-300 text-sky-900' : 'bg-white border-slate-200 text-slate-500'}">
                    Voice: ${v12Ui.simVoice ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>

              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800">
                <div class="text-[11px] font-bold uppercase text-slate-500 mb-1">Candidate Brief</div>
                ${esc(cur.candidate_brief)}
              </div>

              <div class="space-y-2">
                <div class="flex items-center justify-between">
                  <h5 class="font-bold text-sm text-slate-900">Live Examiner Interruption Feed (${duePrompts.length} / ${cur.interruptions.length} triggered)</h5>
                  <span class="text-[11px] text-slate-500">Use "+2 Min Jump" to preview prompts rapidly</span>
                </div>
                ${duePrompts.length ? duePrompts.slice().reverse().map(p => `
                  <div class="p-3.5 rounded-xl border ${p.phase === 'Viva' ? 'bg-rose-50 border-rose-200 text-rose-950' : 'bg-amber-50 border-amber-200 text-amber-950'} text-xs space-y-1">
                    <div class="font-extrabold uppercase tracking-wider text-[10px]">${esc(p.phase)} • ${Math.floor(p.at_sec/60)} min mark</div>
                    <div class="font-semibold text-sm">${esc(p.prompt)}</div>
                  </div>
                `).join('') : '<div class="p-4 rounded-xl border border-dashed border-slate-300 text-xs text-slate-500">Start the case timer (or click "+2 Min Jump") — live Examiner Interruption Prompts will fire automatically and speak aloud if Voice is ON.</div>'}
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div>
                <h5 class="font-extrabold text-sm text-slate-900">CMSA Examiner Self-Grading Rubric</h5>
                <p class="text-[11px] text-slate-500 mt-0.5">Tick criteria achieved (${checkedRubric}/${cur.rubric.length}), then log your global CMSA grade.</p>
              </div>
              <div class="space-y-2">
                ${cur.rubric.map((item, i) => {
                  const key = cur.id + '-' + i;
                  const on = !!v12Ui.simRubric[key];
                  return `
                    <label class="flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer text-xs ${on ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-slate-50 border-slate-200 text-slate-700'}">
                      <input type="checkbox" ${on ? 'checked' : ''} onchange="HUB.v12ToggleRubric('${key}')" class="mt-0.5 rounded text-teal-600" />
                      <span>${esc(item)}</span>
                    </label>
                  `;
                }).join('')}
              </div>
              <div class="pt-2 border-t border-slate-100 space-y-2">
                <div class="text-[11px] font-bold text-slate-700">Record CMSA Global Descriptor:</div>
                <div class="grid grid-cols-3 gap-1.5">
                  <button type="button" onclick="HUB.v12SaveSimGrade('Clear Pass')" class="py-2 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white">Clear Pass</button>
                  <button type="button" onclick="HUB.v12SaveSimGrade('Borderline')" class="py-2 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950">Borderline</button>
                  <button type="button" onclick="HUB.v12SaveSimGrade('Fail / Needs Work')" class="py-2 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white">Fail</button>
                </div>
                ${state.simHistory.length ? `
                  <div class="mt-2 pt-2 border-t border-slate-100 space-y-1">
                    <div class="text-[10px] font-bold uppercase text-slate-500">Recent Logged Runs (${state.simHistory.length})</div>
                    ${state.simHistory.slice(0, 3).map(h => `
                      <div class="flex justify-between text-[11px] text-slate-600">
                        <span class="leading-snug break-words pr-2">${esc(h.title)}</span>
                        <span class="font-bold shrink-0 ${h.grade === 'Clear Pass' ? 'text-emerald-700' : h.grade === 'Borderline' ? 'text-amber-700' : 'text-rose-700'}">${esc(h.grade)} (${h.score})</span>
                      </div>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderSpotterLab() {
      ensureV12State();
      const all = (CURATED.v12_simulators && CURATED.v12_simulators.spotter_slides) || [];
      const cats = ['All', ...Array.from(new Set(all.map(s => s.category)))];
      const list = v12Ui.spotCat === 'All' ? all : all.filter(s => s.category === v12Ui.spotCat);
      const cur = list[v12Ui.spotIdx] || list[0];
      if (!cur) return '';
      const imgSrc = cur.image_key && IMAGES[cur.image_key] ? IMAGES[cur.image_key] : null;
      const scored = Object.keys(state.spotterScores).length;
      const correctCnt = Object.values(state.spotterScores).filter(Boolean).length;

      return `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <h3 class="font-extrabold text-slate-900 text-base">Timed 60-Second FC Paed(SA) Imaging &amp; Morphology Spotter</h3>
              <p class="text-xs text-slate-600">High-yield visual stations: Neonatal/Paed CXR &amp; AXR, Dysmorphology, Dark-Skin Dermatology (Phototypes V–VI), Smears/Marrow &amp; CSF Tables.</p>
            </div>
            <div class="flex items-center gap-3">
              <div class="text-xs font-bold text-slate-600">Score: <span class="text-teal-700">${correctCnt}/${scored}</span></div>
              <div id="v12SpotClock" class="px-3.5 py-1.5 rounded-xl font-mono font-extrabold text-lg ${v12Ui.spotSec <= 15 ? 'bg-rose-100 text-rose-800' : 'bg-slate-900 text-teal-300'}">${v12Ui.spotSec}s</div>
              <button type="button" onclick="HUB.v12ToggleSpotTimer()" class="px-3.5 py-2 rounded-xl text-xs font-bold text-white ${v12Ui.spotRunning ? 'bg-amber-600' : 'bg-teal-700'}">${v12Ui.spotRunning ? 'Pause' : 'Start 60s'}</button>
            </div>
          </div>

          <div class="flex flex-wrap gap-1.5">
            ${cats.map(c => `<button type="button" onclick="HUB.v12SetSpotCat('${c.replace(/'/g, "\\'")}')" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${v12Ui.spotCat === c ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'} min-h-[44px]">${esc(c)}</button>`).join('')}
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-bold px-2.5 py-0.5 rounded bg-sky-100 text-sky-900">${esc(cur.category)}</span>
                <span class="text-xs font-bold text-slate-500">Slide ${v12Ui.spotIdx + 1} of ${list.length}</span>
              </div>
              ${imgSrc ? `
                <div class="rounded-xl overflow-hidden border border-slate-200 bg-slate-950 flex items-center justify-center p-2">
                  <img loading="lazy" src="${imgSrc}" alt="${esc(cur.title)}" class="max-h-80 w-auto object-contain rounded" />
                </div>
              ` : `
                <div class="rounded-xl border-2 border-slate-800 bg-slate-900 text-slate-100 p-5 space-y-2 min-h-[220px] flex flex-col justify-center">
                  <div class="text-[10px] font-bold uppercase tracking-wider text-amber-300">Structured Visual / Lab Plate</div>
                  <div class="text-sm leading-relaxed font-medium">${esc(cur.visual_card)}</div>
                </div>
              `}
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                <strong>Clinical Stem:</strong> ${esc(cur.clues)}
              </div>
            </div>

            <div class="flex flex-col justify-between space-y-4">
              <div class="space-y-3">
                <h4 class="font-extrabold text-slate-900 text-lg">${esc(cur.title)}</h4>
                <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-sm font-bold text-amber-950">${esc(cur.question)}</div>
                ${!v12Ui.spotRevealed ? `
                  <button type="button" onclick="HUB.v12RevealSpot()" class="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm">Reveal Spot Diagnosis &amp; Examiner Pearl</button>
                ` : `
                  <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                    <div class="text-[10px] font-bold uppercase text-emerald-700">Definitive Spot Diagnosis &amp; Action</div>
                    <div class="text-sm font-bold text-emerald-950">${esc(cur.answer)}</div>
                    <div class="text-xs text-slate-700 pt-2 border-t border-emerald-200"><strong>Examiner Pearl:</strong> ${esc(cur.pearl)}</div>
                  </div>
                  <div class="grid grid-cols-2 gap-2">
                    <button type="button" onclick="HUB.v12MarkSpot('${cur.id}', true, ${list.length})" class="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">I Got It Right → Next</button>
                    <button type="button" onclick="HUB.v12MarkSpot('${cur.id}', false, ${list.length})" class="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold">Missed / Review → Next</button>
                  </div>
                `}
              </div>
              <div class="flex justify-between pt-3 border-t border-slate-100">
                <button type="button" onclick="HUB.v12NavSpot(-1, ${list.length})" class="px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 min-h-[44px]">← Prev Slide</button>
                <button type="button" onclick="HUB.v12NavSpot(1, ${list.length})" class="px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 min-h-[44px]">Next Slide →</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderSerialLabSvg(scen, points) {
      const W = 540, H = 220, padL = 44, padR = 18, padT = 18, padB = 30;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const n = Math.max(2, scen.steps.length + 1);
      const xFor = i => padL + (i / (n - 1)) * plotW;

      const paths = scen.metrics.map(m => {
        const yFor = v => padT + plotH - ((Math.max(m.min, Math.min(m.max, v)) - m.min) / (m.max - m.min)) * plotH;
        const pts = points.map((p, i) => `${xFor(i).toFixed(1)},${yFor(p[m.key]).toFixed(1)}`).join(' ');
        const dots = points.map((p, i) => `
          <circle cx="${xFor(i).toFixed(1)}" cy="${yFor(p[m.key]).toFixed(1)}" r="4.5" fill="${m.color}" stroke="#fff" stroke-width="1.5" />
          <text x="${xFor(i).toFixed(1)}" y="${(yFor(p[m.key]) - 8).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="${m.color}">${p[m.key]}</text>
        `).join('');
        return `<polyline fill="none" stroke="${m.color}" stroke-width="2.6" points="${pts}" />${dots}`;
      }).join('');

      const xLabels = points.map((p, i) => `<text x="${xFor(i).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">${esc(p.t)}</text>`).join('');

      return `
        <svg viewBox="0 0 ${W} ${H}" class="w-full h-auto bg-slate-50 rounded-xl border border-slate-200">
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H-padB}" stroke="#cbd5e1" stroke-width="1" />
          <line x1="${padL}" y1="${H-padB}" x2="${W-padR}" y2="${H-padB}" stroke="#cbd5e1" stroke-width="1" />
          <line x1="${padL}" y1="${padT + plotH*0.33}" x2="${W-padR}" y2="${padT + plotH*0.33}" stroke="#e2e8f0" stroke-dasharray="4 4" />
          <line x1="${padL}" y1="${padT + plotH*0.66}" x2="${W-padR}" y2="${padT + plotH*0.66}" stroke="#e2e8f0" stroke-dasharray="4 4" />
          ${paths}
          ${xLabels}
        </svg>
      `;
    }

    function renderSerialLabInterpreter() {
      ensureV12State();
      const scens = (CURATED.v12_simulators && CURATED.v12_simulators.serial_lab_scenarios) || [];
      const cur = scens[v12Ui.labScenIdx] || scens[0];
      if (!cur) return '';
      if (!v12Ui.labHistory[cur.id]) v12Ui.labHistory[cur.id] = [cur.initial_point];
      const pts = v12Ui.labHistory[cur.id];
      const stepIdx = v12Ui.labStepIdx[cur.id] || 0;
      const curStep = cur.steps[stepIdx];
      const lastPt = pts[pts.length - 1];

      return `
        <div class="space-y-4">
          <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-extrabold text-slate-900 text-base">Dynamic 48-Hour Serial Lab Trend Interpreter</h3>
              <p class="text-xs text-slate-600">Every clinical management choice dynamically alters the next 6-hour lab trajectory on the live SVG chart.</p>
            </div>
            <button type="button" onclick="HUB.v12ResetSerialLab('${cur.id}')" class="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 min-h-[44px]">Restart Scenario</button>
          </div>

          <div class="flex flex-wrap gap-1.5">
            ${scens.map((s, i) => `<button type="button" onclick="HUB.v12SetSerialLab(${i})" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${i === v12Ui.labScenIdx ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'} min-h-[44px]">${i+1}. ${esc(s.specialty)}</button>`).join('')}
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="space-y-3">
              <div>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-violet-100 text-violet-900">${esc(cur.specialty)}</span>
                <h4 class="font-extrabold text-slate-900 text-base mt-1">${esc(cur.title)}</h4>
                <p class="text-xs text-slate-600 mt-0.5">${esc(cur.patient)}</p>
              </div>
              <div class="flex flex-wrap gap-3 text-[11px] font-bold">
                ${cur.metrics.map(m => `<span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${m.color}"></span>${esc(m.label)} (${esc(m.unit || 'units')})</span>`).join('')}
              </div>
              ${renderSerialLabSvg(cur, pts)}
              <div class="overflow-x-auto">
                <table class="w-full text-xs border border-slate-200 rounded-lg overflow-hidden">
                  <thead class="bg-slate-100 text-slate-700">
                    <tr>
                      <th class="px-2 py-1.5 text-left">Time</th>
                      ${cur.metrics.map(m => `<th class="px-2 py-1.5 text-right">${esc(m.label)}</th>`).join('')}
                    </tr>
                  </thead>
                  <tbody>
                    ${pts.map(p => `
                      <tr class="border-t border-slate-200">
                        <td class="px-2 py-1.5 font-bold">${esc(p.t)}</td>
                        ${cur.metrics.map(m => `<td class="px-2 py-1.5 text-right font-mono font-semibold" style="color:${m.color}">${p[m.key]}</td>`).join('')}
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="space-y-4">
              ${lastPt.feedback ? `
                <div class="p-4 rounded-xl border text-xs leading-relaxed ${lastPt.optimal ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-rose-50 border-rose-300 text-rose-950'}">
                  <div class="font-extrabold uppercase text-[10px] mb-1">${lastPt.optimal ? '✓ Safe Physiological Response' : '⚠ Adverse Physiological Deterioration'}</div>
                  ${esc(lastPt.feedback)}
                </div>
              ` : `
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                  <strong>Baseline Note:</strong> ${esc(cur.initial_point.note)}
                </div>
              `}

              ${curStep ? `
                <div class="space-y-3">
                  <div class="text-xs font-extrabold uppercase tracking-wider text-teal-800">${esc(curStep.time_label)}</div>
                  <div class="text-sm font-bold text-slate-900">${esc(curStep.prompt)}</div>
                  <div class="space-y-2.5">
                    ${curStep.choices.map((ch, ci) => `
                      <button type="button" onclick="HUB.v12PickSerialChoice('${cur.id}', ${stepIdx}, ${ci})" class="w-full text-left p-3.5 rounded-xl border border-slate-200 hover:border-teal-500 hover:bg-teal-50/50 text-xs font-medium text-slate-800 transition">
                        ${esc(ch.label)}
                      </button>
                    `).join('')}
                  </div>
                </div>
              ` : `
                <div class="p-5 rounded-xl bg-teal-50 border border-teal-200 space-y-2">
                  <div class="font-extrabold text-teal-900 text-sm">48-Hour Trend Simulation Complete!</div>
                  <p class="text-xs text-teal-800">Inspect the SVG trajectory above or restart to compare optimal vs hazardous management pathways.</p>
                  <button type="button" onclick="HUB.v12ResetSerialLab('${cur.id}')" class="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">Replay / Test Alternate Pathway</button>
                </div>
              `}
            </div>
          </div>
        </div>
      `;
    }


    // =========================================================================
    // v12.5 COMPREHENSIVE CLINICAL GUIDES RENDERERS (ASUM Cranial US, SA PICU Ch 23, SA Meningitis)
    // =========================================================================
    const cgUi = {
      cranialSub: 'overview',
      harrisChecks: {},
      vivaOpen: {},
      picuDrugQ: '',
      inoDrug: 'Adrenaline',
      inoWeight: '10',
      inoDose: '0.1'
    };

    function cgFmt(s) {
      return esc(String(s || '')).replace(/\*\*([^*]+)\*\*/g, '<strong class="text-slate-900">$1</strong>');
    }

    function renderCgBlocks(blocks, prefix) {
      return (blocks || []).map((b, bi) => {
        if (b.type === 'numbered') {
          return `
            <div class="space-y-2">
              ${b.heading ? `<h5 class="font-extrabold text-xs uppercase tracking-wider text-teal-900">${esc(b.heading)}</h5>` : ''}
              <ol class="list-decimal list-inside space-y-1.5 text-sm text-slate-700 leading-relaxed">
                ${(b.items || []).map(it => `<li class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">${cgFmt(it)}</li>`).join('')}
              </ol>
            </div>
          `;
        }
        if (b.type === 'bullets') {
          return `
            <div class="space-y-2">
              ${b.heading ? `<h5 class="font-extrabold text-xs uppercase tracking-wider text-slate-800">${esc(b.heading)}</h5>` : ''}
              <ul class="space-y-1.5 text-sm text-slate-700 leading-relaxed">
                ${(b.items || []).map(it => `<li class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex gap-2"><span class="text-teal-700 font-bold shrink-0">•</span><span>${cgFmt(it)}</span></li>`).join('')}
              </ul>
            </div>
          `;
        }
        if (b.type === 'callout') {
          const tones = {
            rose: 'bg-rose-50 border-rose-200 text-rose-950',
            amber: 'bg-amber-50 border-amber-200 text-amber-950',
            sky: 'bg-sky-50 border-sky-200 text-sky-950',
            teal: 'bg-teal-50 border-teal-200 text-teal-950'
          };
          const cls = tones[b.tone] || tones.amber;
          return `
            <div class="p-4 rounded-xl border ${cls} space-y-2">
              ${b.heading ? `<h5 class="font-extrabold text-xs uppercase tracking-wider">${esc(b.heading)}</h5>` : ''}
              <ul class="space-y-1.5 text-xs sm:text-sm leading-relaxed">
                ${(b.items || []).map(it => `<li>${esc(it).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')}</li>`).join('')}
              </ul>
            </div>
          `;
        }
        if (b.type === 'table') {
          return `
            <div class="space-y-2">
              ${b.heading ? `<h5 class="font-extrabold text-xs uppercase tracking-wider text-slate-800">${esc(b.heading)}</h5>` : ''}
              <div class="overflow-x-auto rounded-xl border border-slate-200">
                <table class="w-full text-xs">
                  <thead class="bg-slate-900 text-white">
                    <tr>${(b.headers || []).map(h => `<th class="px-3 py-2 text-left font-bold">${esc(h)}</th>`).join('')}</tr>
                  </thead>
                  <tbody>
                    ${(b.rows || []).map((r, ri) => `
                      <tr class="${ri % 2 ? 'bg-slate-50' : 'bg-white'} border-t border-slate-200">
                        ${r.map((c, ci) => `<td class="px-3 py-2 align-top ${ci === 0 ? 'font-bold text-slate-900' : 'text-slate-700'}">${cgFmt(c)}</td>`).join('')}
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        }
        if (b.type === 'inotrope_calc') {
          const concs = { Adrenaline: 100, Dobutamine: 2500, Dopamine: 1000, Phenylephrine: 100 };
          const w = parseFloat(cgUi.inoWeight) || 0;
          const d = parseFloat(cgUi.inoDose) || 0;
          const conc = concs[cgUi.inoDrug] || 100;
          const rate = (w > 0 && d > 0) ? ((d * w * 60) / conc).toFixed(2) : '0.00';
          return `
            <div class="p-4 rounded-xl bg-sky-50 border border-sky-200 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="text-xs font-extrabold uppercase tracking-wider text-sky-900">${esc(b.heading)}</div>
                <span class="px-2 py-0.5 rounded-full bg-sky-900 text-sky-100 text-[10px] font-extrabold">DILUTION STANDARD: SA STG Ch. 23 50 mL Fixed</span>
              </div>
              <div class="text-[11px] font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                ⚠ Verify dilution standard before setting pump: this uses <strong>SA STG Ch. 23 50 mL Fixed Concentration</strong> (distinct from <strong>CHBAH 200 mL / 160 mL Bags</strong> and <strong>50 mL Weight-Based Syringes</strong>).
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end">
                <label class="text-xs font-semibold text-slate-700">Agent
                  <select id="cgInoDrug" onchange="HUB.cgUpdateIno()" class="mt-1 w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900">
                    ${Object.keys(concs).map(k => `<option value="${k}" ${cgUi.inoDrug === k ? 'selected' : ''}>${k} (${concs[k]} mcg/mL)</option>`).join('')}
                  </select>
                </label>
                <label class="text-xs font-semibold text-slate-700">Weight (kg)
                  <input id="cgInoWeight" type="text" inputmode="decimal" step="0.1" min="0.5" value="${esc(cgUi.inoWeight)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="HUB.cgUpdateIno()" class="mt-1 w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900" />
                </label>
                <label class="text-xs font-semibold text-slate-700">Dose (mcg/kg/min)
                  <input id="cgInoDose" type="text" inputmode="decimal" step="0.05" min="0.01" value="${esc(cgUi.inoDose)}" onkeydown="if(event.key==='Enter')this.blur()" onchange="HUB.cgUpdateIno()" class="mt-1 w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900" />
                </label>
                <div class="p-2.5 rounded-lg bg-slate-900 text-white text-center">
                  <div class="text-[10px] uppercase tracking-wider text-sky-300 font-bold">Infusion Rate</div>
                  <div id="cgInoResult" class="text-lg font-extrabold text-white">${rate} mL/hr</div>
                </div>
              </div>
              <p class="text-[11px] text-slate-600">Educational revision calculator based on SA STG Ch. 23.8 formula: (mcg/kg/min × kg × 60) ÷ standard concentration. Always verify against bedside unit protocol.</p>
            </div>
          `;
        }
        if (b.type === 'drug_table') {
          const q = (cgUi.picuDrugQ || '').trim().toLowerCase();
          const list = (b.drugs || []).filter(dr => !q || (dr.agent + ' ' + dr.ind + ' ' + dr.dose + ' ' + dr.incompat).toLowerCase().includes(q));
          return `
            <div class="space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <input id="cgPicuDrugSearch" type="search" value="${esc(cgUi.picuDrugQ)}" oninput="HUB.cgFilterPicuDrugs(this.value)" aria-label="Filter PICU medications" placeholder="Search 13 ICU drugs by name, indication, dose, or incompatibility..." class="flex-1 min-w-[240px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-900" />
                <span id="cgPicuDrugCount" class="text-xs font-bold text-slate-600">Showing ${list.length} / ${(b.drugs || []).length} drugs</span>
              </div>
              <div id="cgPicuDrugRows" class="overflow-x-auto rounded-xl border border-slate-200">
                <table class="w-full text-xs">
                  <thead class="bg-slate-900 text-white">
                    <tr>
                      <th class="px-3 py-2 text-left font-bold">Agent &amp; Formulation</th>
                      <th class="px-3 py-2 text-left font-bold">Indications &amp; Route</th>
                      <th class="px-3 py-2 text-left font-bold">Dose &amp; Dilution</th>
                      <th class="px-3 py-2 text-left font-bold">Compatible / Incompatible</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${list.map((dr, ri) => `
                      <tr class="${ri % 2 ? 'bg-slate-50' : 'bg-white'} border-t border-slate-200">
                        <td class="px-3 py-2 align-top"><div class="font-bold text-slate-900">${esc(dr.agent)}</div><div class="text-[11px] text-slate-500 mt-0.5">${esc(dr.comp)}</div></td>
                        <td class="px-3 py-2 align-top text-slate-700"><div>${esc(dr.ind)}</div><div class="text-[11px] font-semibold text-teal-800 mt-0.5">Route: ${esc(dr.route)}</div></td>
                        <td class="px-3 py-2 align-top text-slate-800 font-medium">${esc(dr.dose)}</td>
                        <td class="px-3 py-2 align-top text-[11px]"><div class="text-emerald-800"><strong>Compat:</strong> ${esc(dr.compat)}</div>${dr.incompat && dr.incompat !== '—' ? `<div class="text-rose-800 mt-0.5"><strong>Incompat:</strong> ${esc(dr.incompat)}</div>` : ''}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        }
        return '';
      }).join('');
    }

    function renderCranialUsGuide() {
      const g = window.HUB_CLINICAL_GUIDES && window.HUB_CLINICAL_GUIDES.cranial_us;
      if (!g) return '<div class="p-5 bg-white rounded-2xl border">ASUM Cranial Ultrasound Guide unavailable.</div>';
      const subTabs = [
        ['overview', '1. 6-Step Approach & Core'],
        ['planes', '2. Views & Landmarks (Tables 1–3)'],
        ['grading', '3. PVL & GMH/IVH (Tables 4–7)'],
        ['variants', '4. Artefacts & Variants (10)'],
        ['atlas', '5. 37-Figure Sign Atlas'],
        ['viva', '6. Self-Check & Refs (21)']
      ];
      let subBody = '';
      if (cgUi.cranialSub === 'overview') {
        subBody = `
          <div class="space-y-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h4 class="font-extrabold text-sm uppercase tracking-wider text-sky-900">Systematic 6-Step Approach to Documentation of Cranial Ultrasound Findings</h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${g.systematic_steps.map(st => `
                  <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded-md bg-sky-700 text-white text-xs font-extrabold">Step ${st.num}</span><span class="font-bold text-sm text-slate-900">${esc(st.title)}</span></div>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(st.summary)}</p>
                  </div>
                `).join('')}
              </div>
            </div>
            ${g.core_sections.map(sec => `
              <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-2.5">
                <h4 class="font-extrabold text-base text-slate-900">${esc(sec.title)}</h4>
                <ul class="space-y-2 text-sm text-slate-700 leading-relaxed">
                  ${sec.bullets.map(b => `<li class="p-3 rounded-xl bg-slate-50 border border-slate-200/80">${cgFmt(b)}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        `;
      } else if (cgUi.cranialSub === 'planes') {
        const t1 = g.tables.table1_coronal;
        const t2 = g.tables.table2_sagittal;
        const t3 = g.tables.table3_supplemental;
        subBody = `
          <div class="space-y-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <h4 class="font-extrabold text-base text-slate-900">${esc(t1.title)}</h4>
              <div class="overflow-x-auto rounded-xl border border-slate-200">
                <table class="w-full text-xs">
                  <thead class="bg-slate-900 text-white">
                    <tr><th class="px-3 py-2 text-left">Coronal Section</th><th class="px-3 py-2 text-left">Hallmark Skull / Midline Sign</th><th class="px-3 py-2 text-left">Key Structures Visualised</th></tr>
                  </thead>
                  <tbody>
                    ${t1.sections.map((r, ri) => `
                      <tr class="${ri % 2 ? 'bg-slate-50' : 'bg-white'} border-t border-slate-200">
                        <td class="px-3 py-2.5 font-bold text-slate-900 align-top">${esc(r.section)} <span class="text-sky-700">(${esc(r.fig)})</span></td>
                        <td class="px-3 py-2.5 text-slate-700 align-top">${cgFmt(r.hallmark)}</td>
                        <td class="px-3 py-2.5 text-slate-700 align-top">${esc(r.structures)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                ${Object.entries(t1.grouped_structures).map(([grp, items]) => `
                  <div class="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-1.5">
                    <div class="font-extrabold text-xs uppercase tracking-wider text-sky-900">${esc(grp)}</div>
                    <ul class="list-disc list-inside space-y-1 text-xs text-slate-700">${items.map(it => `<li>${cgFmt(it)}</li>`).join('')}</ul>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h4 class="font-extrabold text-base text-slate-900">${esc(t2.title)}</h4>
              <div class="overflow-x-auto rounded-xl border border-slate-200">
                <table class="w-full text-xs">
                  <thead class="bg-slate-900 text-white"><tr><th class="px-3 py-2 text-left">Sagittal Section</th><th class="px-3 py-2 text-left">Skull Base Hallmark</th><th class="px-3 py-2 text-left">Structures Visualised</th></tr></thead>
                  <tbody>
                    ${t2.rows.map((r, ri) => `
                      <tr class="${ri % 2 ? 'bg-slate-50' : 'bg-white'} border-t border-slate-200">
                        <td class="px-3 py-2.5 font-bold text-slate-900 align-top">${esc(r.section)}</td>
                        <td class="px-3 py-2.5 text-slate-700 align-top">${cgFmt(r.hallmark)}</td>
                        <td class="px-3 py-2.5 text-slate-700 align-top"><ul class="list-disc list-inside space-y-0.5">${r.structures.map(s => `<li>${cgFmt(s)}</li>`).join('')}</ul></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h4 class="font-extrabold text-base text-slate-900">${esc(t3.title)}</h4>
              <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1 text-xs text-amber-950">
                <div class="font-extrabold uppercase">Most Common Clinical Applications</div>
                <ul class="list-disc list-inside space-y-1">${t3.key_applications.map(k => `<li>${esc(k).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')}</li>`).join('')}</ul>
              </div>
              <div class="overflow-x-auto rounded-xl border border-slate-200">
                <table class="w-full text-xs">
                  <thead class="bg-slate-900 text-white"><tr><th class="px-3 py-2 text-left">Supplemental Window / View</th><th class="px-3 py-2 text-left">Structures Seen</th></tr></thead>
                  <tbody>
                    ${t3.rows.map((r, ri) => `
                      <tr class="${ri % 2 ? 'bg-slate-50' : 'bg-white'} border-t border-slate-200">
                        <td class="px-3 py-2.5 font-bold text-slate-900 align-top">${esc(r.view)}</td>
                        <td class="px-3 py-2.5 text-slate-700 align-top"><ul class="list-disc list-inside space-y-0.5">${r.structures.map(s => `<li>${esc(s)}</li>`).join('')}</ul></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `;
      } else if (cgUi.cranialSub === 'grading') {
        const t4 = g.tables.table4_pvl;
        const t5 = g.tables.table5_blush_vs_pvl;
        const t6 = g.tables.table6_papile;
        const t7 = g.tables.table7_harris;
        subBody = `
          <div class="space-y-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h4 class="font-extrabold text-base text-slate-900">${esc(t4.title)}</h4>
              <div class="overflow-x-auto rounded-xl border border-slate-200">
                <table class="w-full text-xs">
                  <thead class="bg-slate-900 text-white"><tr><th class="px-3 py-2 text-left">Grade</th><th class="px-3 py-2 text-left">Description</th><th class="px-3 py-2 text-left">Ultrasound Findings &amp; Differentials</th></tr></thead>
                  <tbody>
                    ${t4.rows.map((r, ri) => `
                      <tr class="${ri % 2 ? 'bg-slate-50' : 'bg-white'} border-t border-slate-200">
                        <td class="px-3 py-2.5 font-extrabold text-sky-800 align-top">${esc(r.grade)}</td>
                        <td class="px-3 py-2.5 font-semibold text-slate-900 align-top">${esc(r.description)}</td>
                        <td class="px-3 py-2.5 text-slate-700 align-top">${cgFmt(r.findings)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h4 class="font-extrabold text-base text-slate-900">${esc(t5.title)}</h4>
              <div class="overflow-x-auto rounded-xl border border-slate-200">
                <table class="w-full text-xs">
                  <thead class="bg-slate-900 text-white"><tr><th class="px-3 py-2 text-left">Feature</th><th class="px-3 py-2 text-left">Physiological Periventricular Blush (Fig 14)</th><th class="px-3 py-2 text-left">Mild PVL</th></tr></thead>
                  <tbody>
                    ${t5.rows.map((r, ri) => `
                      <tr class="${ri % 2 ? 'bg-slate-50' : 'bg-white'} border-t border-slate-200">
                        <td class="px-3 py-2.5 font-bold text-slate-900 align-top">${esc(r[0])}</td>
                        <td class="px-3 py-2.5 text-emerald-900 align-top">${cgFmt(r[1])}</td>
                        <td class="px-3 py-2.5 text-rose-900 align-top">${cgFmt(r[2])}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h4 class="font-extrabold text-base text-slate-900">${esc(t6.title)}</h4>
              <div class="overflow-x-auto rounded-xl border border-slate-200">
                <table class="w-full text-xs">
                  <thead class="bg-slate-900 text-white"><tr><th class="px-3 py-2 text-left">Grade</th><th class="px-3 py-2 text-left">Pathology</th><th class="px-3 py-2 text-left">Ultrasound Findings</th></tr></thead>
                  <tbody>
                    ${t6.rows.map((r, ri) => `
                      <tr class="${ri % 2 ? 'bg-slate-50' : 'bg-white'} border-t border-slate-200">
                        <td class="px-3 py-2.5 font-extrabold text-rose-800 align-top">${esc(r[0])}</td>
                        <td class="px-3 py-2.5 font-semibold text-slate-900 align-top">${esc(r[1])}</td>
                        <td class="px-3 py-2.5 text-slate-700 align-top">${esc(r[2])}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h4 class="font-extrabold text-base text-slate-900">${esc(t7.title)}</h4>
                <button type="button" onclick="HUB.cgResetHarris()" class="px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 min-h-[44px]">Reset Worksheet</button>
              </div>
              <p class="text-xs text-slate-600">Interactive practice datasheet: click findings below to structure a reproducible, observer-independent cranial US report.</p>
              <div class="space-y-2">
                ${t7.items.map((it, idx) => `
                  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div><span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-sky-100 text-sky-900 mr-1.5">${esc(it.region)}</span><span class="text-xs font-bold text-slate-900">${esc(it.finding)}</span></div>
                    <div class="flex flex-wrap gap-1.5">
                      ${it.options.map(opt => {
                        const sel = cgUi.harrisChecks[idx] === opt;
                        return `<button type="button" onclick="HUB.cgToggleHarris(${idx}, '${opt.replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${sel ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'} min-h-[44px]">${esc(opt)}</button>`;
                      }).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
              <div class="p-3.5 rounded-xl bg-sky-50 border border-sky-200 space-y-1 text-xs text-sky-950">
                <div class="font-extrabold uppercase">Visual Ventricular Dilatation Severity Guide (Table 7 Diagram)</div>
                <ul class="list-disc list-inside space-y-0.5">${t7.dilatation_guide.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
              </div>
            </div>
          </div>
        `;
      } else if (cgUi.cranialSub === 'variants') {
        subBody = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${g.artefacts_variants.map((v, vi) => `
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-1.5">
                <div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-extrabold">#${vi + 1}</span><h4 class="font-bold text-sm text-slate-900">${esc(v.name)}</h4></div>
                <p class="text-xs text-slate-700 leading-relaxed">${cgFmt(v.clue)}</p>
              </div>
            `).join('')}
          </div>
        `;
      } else if (cgUi.cranialSub === 'atlas') {
        subBody = `
          <div class="space-y-4">
            <div class="p-3.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-700">
              Complete indexed sonographic sign reference for all <strong>37 ASUM CCPU Figures</strong> (structured descriptions keyed to the original ASUM 06/24 style guide; raw copyrighted images are not redistributed).
            </div>
            ${g.figure_atlas.map(grp => `
              <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
                <h4 class="font-extrabold text-sm text-sky-900 uppercase tracking-wider">${esc(grp.group)}</h4>
                <ul class="space-y-1.5 text-xs text-slate-700">
                  ${grp.items.map(it => `<li class="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">${cgFmt(it)}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        `;
      } else {
        subBody = `
          <div class="space-y-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h4 class="font-extrabold text-base text-slate-900">ASUM CCPU Cranial US — High-Yield Viva Self-Check (${g.self_check.length} Questions)</h4>
              ${g.self_check.map((sc, si) => {
                const key = 'cus-' + si;
                const open = !!cgUi.vivaOpen[key];
                return `
                  <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div class="flex items-start justify-between gap-3">
                      <div class="font-bold text-sm text-slate-900">${si + 1}. ${esc(sc.q)}</div>
                      <button type="button" onclick="HUB.cgToggleViva('${key}')" class="px-3 py-1 rounded-lg text-xs font-bold shrink-0 ${open ? 'bg-slate-900 text-white' : 'bg-teal-700 text-white hover:bg-teal-600'} min-h-[44px]">${open ? 'Hide Answer' : 'Reveal Answer'}</button>
                    </div>
                    ${open ? `<div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 leading-relaxed">${cgFmt(sc.a)}</div>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
              <h4 class="font-extrabold text-sm uppercase tracking-wider text-slate-800">ASUM CCPU Peer-Reviewed References (${g.references.length})</h4>
              <ol class="space-y-1 text-xs text-slate-600 leading-relaxed">
                ${g.references.map(r => `<li>${esc(r)}</li>`).join('')}
              </ol>
            </div>
          </div>
        `;
      }

      return `
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-sky-200 p-5 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-sky-700 text-white">ASUM CCPU Style Guide (06/24)</span>
              <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-900">7 Complete Tables • 10 Variants • 37-Figure Index</span>
            </div>
            <h3 class="text-xl font-extrabold text-slate-900">${esc(g.title)}</h3>
            <p class="text-xs text-slate-600">${esc(g.subtitle)}</p>
            <div class="flex flex-wrap gap-1.5 pt-1">
              ${subTabs.map(([id, lbl]) => `<button type="button" onclick="HUB.cgSetCranialSub('${id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${cgUi.cranialSub === id ? 'bg-sky-700 text-white border-sky-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'} min-h-[44px]">${lbl}</button>`).join('')}
            </div>
          </div>
          ${subBody}
        </div>
      `;
    }

    function renderStructuredClinicalGuidesForSpec(specId) {
      const out = [];
      if (window.STUDY_GUIDE_ENGINE && typeof window.STUDY_GUIDE_ENGINE.renderSpecialtyGuides === 'function') {
        out.push(window.STUDY_GUIDE_ENGINE.renderSpecialtyGuides(specId));
      }
      const cg = window.HUB_CLINICAL_GUIDES;
      if (!cg) return out.join('');

      // Cross-link card in Neonatology to ASUM Cranial US in Neonatal Imaging & Radiology
      if (specId === 'neonatology' && cg.cranial_us) {
        out.push(`
          <div class="bg-gradient-to-r from-sky-900 to-slate-900 text-white rounded-2xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-500/20 text-sky-200">New v12.5 • ASUM CCPU (06/24)</span>
              <h5 class="font-extrabold text-base mt-1">${esc(cg.cranial_us.title)}</h5>
              <p class="text-xs text-slate-300 mt-0.5">6-step cranial US documentation, Coronal C1–C6 &amp; Sagittal/Supplemental Tables 1–3, PVL/Papile/Harris Tables 4–7, 10 variants &amp; 37-figure atlas.</p>
            </div>
            <button type="button" onclick="HUB.openClinicalGuide('cranial_us')" class="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs shadow shrink-0">Open in Neonatal Imaging →</button>
          </div>
        `);
      }

      const candidates = [cg.picu_stg_ch23, cg.meningitis_masterclass].filter(Boolean);
      candidates.forEach(guide => {
        const isPrimary = guide.specialty_id === specId;
        const isCross = !isPrimary && (guide.cross_tags || []).includes(specId);
        if (!isPrimary && !isCross) return;
        const isMen = guide.id === 'sa-meningitis-registrar-masterclass';
        out.push(`
          <div id="cg-card-${guide.id}" class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-5 py-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="flex flex-wrap items-center gap-2 mb-1">
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-600 text-white uppercase">Complete Registrar Guide • v12.5</span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-400/30">${esc(guide.jurisdiction)}</span>
                  ${isCross ? `<span class="text-[10px] px-2 py-0.5 rounded bg-slate-700 text-slate-200">Cross-tagged from ${esc(specName(guide.specialty_id))}</span>` : ''}
                </div>
                <h5 class="font-extrabold text-base">${esc(guide.title)}</h5>
                <p class="text-xs text-slate-300 mt-0.5">${esc(guide.source)}</p>
              </div>
              <button type="button" onclick="HUB.toggleBookmark('${guide.id}', 'note')" class="px-3 py-1.5 rounded-lg text-xs font-semibold ${state.bookmarks[guide.id] ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'} min-h-[44px]">
                ${state.bookmarks[guide.id] ? '★ Bookmarked' : '☆ Bookmark'}
              </button>
            </div>
            ${guide.notice ? `<div class="px-5 py-2.5 bg-amber-50 border-b border-amber-200 text-xs text-amber-950 font-medium">${esc(guide.notice)}</div>` : ''}
            <div class="px-5 py-3 bg-white border-b border-slate-100 flex flex-wrap gap-1.5 items-center">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">Jump to:</span>
              ${guide.sections.map(sec => `
                <button type="button" data-jump-page="cg-${guide.id}-${sec.id}" class="px-2.5 py-1 rounded-full bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-100 text-xs font-semibold transition min-h-[44px]">${esc(sec.code)}: ${esc(sec.title.slice(0, 28))}${sec.title.length > 28 ? '…' : ''}</button>
              `).join('')}
              ${isMen ? `<button type="button" data-jump-page="cg-${guide.id}-viva" class="px-2.5 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 text-xs font-bold transition min-h-[44px]">6. Viva Traps (5)</button>` : ''}
            </div>
            <div class="divide-y divide-slate-200 bg-slate-50/50">
              ${guide.sections.map((sec, si) => `
                <details id="cg-${guide.id}-${sec.id}" class="group px-5 sm:px-7 py-5" ${si === 0 ? 'open' : ''}>
                  <summary class="cursor-pointer list-none flex items-center justify-between gap-3 font-bold text-base text-slate-900 hover:text-teal-700">
                    <span class="flex items-center gap-2.5">
                      <span class="px-2 py-0.5 rounded-md bg-teal-100 text-teal-900 text-xs font-extrabold">${esc(sec.code)}</span>
                      <span>${esc(sec.title)}</span>
                    </span>
                    <span class="text-xs text-slate-400 group-open:rotate-180 transition shrink-0">▼</span>
                  </summary>
                  <div class="mt-4 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
                    ${sec.intro ? `<p class="text-sm text-slate-700 leading-relaxed">${cgFmt(sec.intro)}</p>` : ''}
                    ${renderCgBlocks(sec.blocks, guide.id + '-' + sec.id)}
                  </div>
                </details>
              `).join('')}
              ${isMen ? `
                <details id="cg-${guide.id}-viva" class="group px-5 sm:px-7 py-5" open>
                  <summary class="cursor-pointer list-none flex items-center justify-between gap-3 font-bold text-base text-slate-900 hover:text-rose-700">
                    <span class="flex items-center gap-2.5">
                      <span class="px-2 py-0.5 rounded-md bg-rose-100 text-rose-900 text-xs font-extrabold">6–7</span>
                      <span>5 Registrar Viva Traps (Interactive) &amp; 'MENINGES' Rapid Summary</span>
                    </span>
                    <span class="text-xs text-slate-400 group-open:rotate-180 transition shrink-0">▼</span>
                  </summary>
                  <div class="mt-4 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
                    <div class="space-y-2.5">
                      ${guide.viva_traps.map(tr => {
                        const key = 'men-trap-' + tr.num;
                        const open = !!cgUi.vivaOpen[key];
                        return `
                          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                            <div class="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <div class="text-xs font-extrabold uppercase text-rose-800">${esc(tr.title)}</div>
                                <p class="text-sm font-semibold text-slate-900 mt-0.5">"${esc(tr.scenario)}"</p>
                              </div>
                              <button type="button" onclick="HUB.cgToggleViva('${key}')" class="px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 ${open ? 'bg-slate-900 text-white' : 'bg-teal-700 text-white hover:bg-teal-600'} min-h-[44px]">${open ? 'Hide Perfect Answer' : 'Reveal Perfect Answer'}</button>
                            </div>
                            ${open ? `<div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-950 leading-relaxed"><strong>Perfect Registrar Answer:</strong> "${esc(tr.answer)}"</div>` : ''}
                          </div>
                        `;
                      }).join('')}
                    </div>
                    <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 space-y-2">
                      <h5 class="font-extrabold text-xs uppercase tracking-wider text-teal-900">7. Rapid Viva Summary: "MENINGES"</h5>
                      <ul class="space-y-1 text-xs sm:text-sm text-teal-950">
                        ${guide.rapid_summary_meninges.map(m => `<li>${esc(m).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')}</li>`).join('')}
                      </ul>
                    </div>
                  </div>
                </details>
              ` : ''}
              ${guide.references && guide.references.length ? `
                <div class="px-5 sm:px-7 py-3 bg-white text-[11px] text-slate-500">
                  <strong>References:</strong> ${guide.references.map(r => esc(r)).join(' • ')}
                </div>
              ` : ''}
            </div>
          </div>
        `);
      });
      return out.join('');
    }

    function renderNeonatalImaging() {
      ensureV12State();
      const data = CURATED.neonatal_imaging_rad;
      if (!data) return '<div class="p-6 bg-white rounded-2xl border">Neonatal Imaging data unavailable.</div>';
      const mods = data.theory_modules || [];
      const icases = data.interactive_cases || [];
      const neoMcqs = DB.questions.filter(q => q.neo_img_mod != null);
      const neoFcs = (CURATED.compendium_flashcards || []).filter(c => c.neo_img_mod != null);
      const neoCases = (CURATED.clinical_cases || []).filter(c => c.neo_img_mod != null);

      const readCount = Object.values(state.neoImgProgress.readMods).filter(Boolean).length;
      const imgTried = Object.keys(state.neoImgProgress.imgScores).length;
      const imgRight = Object.values(state.neoImgProgress.imgScores).filter(Boolean).length;
      const tabs = [
        ['theory', `1. Theory (${mods.length} Modules • 17 Ch)`],
        ['interactive', `2. Interactive Image Lab (${icases.length})`],
        ['cases', `3. Clinical Cases (${neoCases.length})`],
        ['practice', `4. MCQs (${neoMcqs.length}) & Flashcards (${neoFcs.length})`],
        ['progress', '5. Progress & Weak Topics'],
        ['cranial-us', '6. Cranial US Guide (ASUM)']
      ];

      let body = '';
      if (v12Ui.neoTab === 'theory') {
        const curMod = mods.find(m => m.id === v12Ui.neoModId) || mods[0];
        const isDone = !!state.neoImgProgress.readMods[curMod.id];
        body = `
          <div class="space-y-4">
            <details class="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <summary class="px-4 py-3 text-xs font-extrabold text-slate-900 cursor-pointer select-none min-h-[46px] flex items-center justify-between gap-2">
                <span>Active Module: <span class="text-teal-700">Mod ${curMod.id} — ${esc(curMod.title)}</span></span>
                <span class="px-2.5 py-1 rounded-full bg-slate-100 text-teal-800 text-[11px] font-bold shrink-0">All ${mods.length} Modules ▾</span>
              </summary>
              <div class="p-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                ${mods.map(m => {
                  const done = !!state.neoImgProgress.readMods[m.id];
                  return `
                    <button type="button" onclick="HUB.v12SetNeoMod(${m.id})" class="w-full text-left p-3 min-h-[44px] rounded-xl border text-xs transition ${m.id === curMod.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">
                      <div class="flex items-center justify-between gap-1">
                        <span class="font-bold text-[10px] ${m.id === curMod.id ? 'text-sky-300' : 'text-sky-700'}">Mod ${m.id} • ${esc(m.chapters)}</span>
                        ${done ? '<span class="text-emerald-400 font-bold">✓</span>' : ''}
                      </div>
                      <div class="font-semibold mt-0.5 leading-snug">${esc(m.title)}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </details>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
              <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span class="text-[11px] font-bold px-2.5 py-0.5 rounded bg-sky-100 text-sky-900">Riccabona (2023) • ${esc(curMod.chapters)}</span>
                  <h3 class="text-xl font-extrabold text-slate-900 mt-1.5">${esc(curMod.title)}</h3>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" onclick="document.querySelectorAll('#viewRoot details.v41-neo-sec').forEach(d=>d.open=true)" class="px-2.5 py-1.5 min-h-[40px] rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold">Expand All</button>
                  <button type="button" onclick="document.querySelectorAll('#viewRoot details.v41-neo-sec').forEach(d=>d.open=false)" class="px-2.5 py-1.5 min-h-[40px] rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold">Collapse All</button>
                  <button type="button" onclick="HUB.v12ToggleNeoModDone(${curMod.id})" class="px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-bold border ${isDone ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}">
                    ${isDone ? '✓ Module Completed' : 'Mark Module Complete'}
                  </button>
                </div>
              </div>

              <details class="v41-neo-sec rounded-xl border border-slate-200 bg-slate-50/60" open>
                <summary class="px-4 py-3 font-extrabold text-xs sm:text-sm text-slate-900 uppercase tracking-wider cursor-pointer select-none min-h-[44px] flex items-center justify-between">
                  <span>Registrar-Level Core Concepts (${curMod.key_concepts.length})</span>
                  <span class="text-teal-700 text-xs">▾</span>
                </summary>
                <ul class="p-3 pt-1 space-y-2 text-sm text-slate-700 leading-relaxed">
                  ${curMod.key_concepts.map(c => `<li class="p-3 rounded-xl bg-white border border-slate-200">${esc(c).replace(/\*\*([^*]+)\*\*/g, '<strong class="text-slate-900">$1</strong>')}</li>`).join('')}
                </ul>
              </details>

              <details class="v41-neo-sec rounded-xl bg-teal-50/70 border border-teal-200">
                <summary class="px-4 py-3 font-extrabold text-xs uppercase tracking-wider text-teal-900 cursor-pointer select-none min-h-[44px] flex items-center justify-between">
                  <span>Systematic Image Reading Checklist (${curMod.systematic_checklist.length} steps)</span>
                  <span class="text-teal-700 text-xs">▾</span>
                </summary>
                <ol class="px-4 pb-4 pt-1 list-decimal list-inside space-y-1 text-xs text-teal-950 font-medium">
                  ${curMod.systematic_checklist.map(s => `<li>${esc(s)}</li>`).join('')}
                </ol>
              </details>

              ${curMod.comparison_table ? `
                <div class="space-y-2">
                  <h4 class="font-extrabold text-xs uppercase tracking-wider text-slate-800">High-Yield Comparison Matrix</h4>
                  <div class="overflow-x-auto rounded-xl border border-slate-200">
                    <table class="w-full text-xs">
                      <thead class="bg-slate-900 text-white">
                        <tr>${curMod.comparison_table.headers.map(h => `<th class="px-3 py-2 text-left font-bold">${esc(h)}</th>`).join('')}</tr>
                      </thead>
                      <tbody>
                        ${curMod.comparison_table.rows.map((r, ri) => `
                          <tr class="${ri % 2 ? 'bg-slate-50' : 'bg-white'} border-t border-slate-200">
                            ${r.map((cell, ci) => `<td class="px-3 py-2 ${ci === 0 ? 'font-bold text-slate-900' : 'text-slate-700'}">${esc(cell)}</td>`).join('')}
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>
              ` : ''}

              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
                  <div class="text-[11px] font-extrabold uppercase text-amber-900">FC Paed(SA) Examination Pearls</div>
                  <ul class="list-disc list-inside text-xs text-amber-950 space-y-1">
                    ${curMod.exam_pearls.map(p => `<li>${esc(p).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')}</li>`).join('')}
                  </ul>
                </div>
                <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                  <div class="text-[11px] font-extrabold uppercase text-emerald-900">South African Guideline Verification</div>
                  <p class="text-xs text-emerald-950 leading-relaxed">${esc(curMod.sa_adaptation)}</p>
                </div>
              </div>

              ${curMod.id === 4 ? `
                <div class="p-4 rounded-xl bg-sky-50 border border-sky-200 flex flex-wrap items-center justify-between gap-2">
                  <div class="text-xs text-sky-950"><strong>ASUM CCPU Cranial Ultrasound Style Guide (06/24):</strong> Complete 6-step approach, Coronal C1–C6 &amp; Sagittal/Supplemental Tables 1–3, PVL/Papile/Harris Tables 4–7, 10 variants &amp; 37-figure atlas.</div>
                  <button type="button" onclick="HUB.v12SetNeoTab('cranial-us')" class="px-3 py-1.5 rounded-lg bg-sky-700 text-white text-xs font-bold hover:bg-sky-600 shrink-0 min-h-[44px]">Open ASUM Cranial US Guide →</button>
                </div>
              ` : ''}
              <div class="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
                <button type="button" onclick="HUB.v12SetNeoTab('interactive')" class="px-3.5 py-2 rounded-xl bg-sky-700 text-white text-xs font-bold hover:bg-sky-600">Open Interactive Image Lab →</button>
                <button type="button" onclick="HUB.v12SetNeoTab('practice')" class="px-3.5 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold hover:bg-teal-600">Practice Linked MCQs &amp; Flashcards →</button>
              </div>
            </div>
          </div>
        `;
      } else if (v12Ui.neoTab === 'interactive') {
        const cur = icases[v12Ui.imgCaseIdx] || icases[0];
        const imgSrc = IMAGES[cur.image_key] || '';
        const cmpSrc = cur.compare_image_key ? (IMAGES[cur.compare_image_key] || '') : '';
        const ans = v12Ui.imgAnswers[cur.id];
        const answered = ans !== undefined;
        const showPins = !v12Ui.imgBlinded || answered;
        const activeSpot = cur.hotspots[v12Ui.imgActiveSpot] || null;

        body = `
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm">
              <div class="flex flex-wrap gap-1.5">
                ${icases.map((c, idx) => {
                  const st = state.neoImgProgress.imgScores[c.id];
                  return `<button type="button" onclick="HUB.v12SetImgCase(${idx})" class="px-2.5 py-1 rounded-lg text-xs font-bold border ${idx === v12Ui.imgCaseIdx ? 'bg-slate-900 text-white border-slate-900' : (st === true ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : st === false ? 'bg-rose-50 border-rose-300 text-rose-800' : 'bg-white border-slate-200 text-slate-700')} min-h-[44px]">#${idx+1}</button>`;
                }).join('')}
              </div>
              <div class="flex flex-wrap gap-2">
                <button type="button" onclick="HUB.v12ToggleBlinded()" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${v12Ui.imgBlinded ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-sky-50 border-sky-300 text-sky-900'} min-h-[44px]">
                  Mode: ${v12Ui.imgBlinded ? 'Blinded Exam' : 'Guided Labels'}
                </button>
                ${cmpSrc ? `<button type="button" onclick="HUB.v12ToggleCompare()" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${v12Ui.imgCompare ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-200'} min-h-[44px]">Side-by-Side Compare</button>` : ''}
              </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-[11px] font-bold px-2.5 py-0.5 rounded bg-sky-100 text-sky-900">${esc(cur.modality)}</span>
                  <span class="text-xs text-slate-500">Click numbered pins to inspect anatomical structures</span>
                </div>
                <div class="grid ${v12Ui.imgCompare && cmpSrc ? 'grid-cols-2 gap-2' : 'grid-cols-1'}">
                  <div class="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center">
                    <img loading="lazy" src="${imgSrc}" alt="${esc(cur.title)}" class="w-full h-auto max-h-96 object-contain" />
                    ${showPins ? cur.hotspots.map((h, hi) => `
                      <button type="button" onclick="HUB.v12PickSpot(${hi})" style="left:${h.x}%;top:${h.y}%;" class="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full font-extrabold text-xs shadow-lg border-2 border-white transition ${v12Ui.imgActiveSpot === hi ? 'bg-amber-400 text-slate-950 scale-110' : 'bg-sky-600/90 text-white hover:bg-sky-500'}" title="${esc(h.label)}">${hi+1}</button>
                    `).join('') : ''}
                  </div>
                  ${v12Ui.imgCompare && cmpSrc ? `
                    <div class="rounded-xl overflow-hidden border border-teal-300 bg-slate-950 flex flex-col">
                      <div class="bg-teal-900 text-teal-100 text-[10px] font-bold px-2.5 py-1">${esc(cur.compare_label || 'Reference Comparison')}</div>
                      <img loading="lazy" src="${cmpSrc}" alt="Comparison" class="w-full h-auto max-h-80 object-contain my-auto" />
                    </div>
                  ` : ''}
                </div>
                ${showPins && activeSpot ? `
                  <div class="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-950">
                    <div class="font-extrabold text-sky-900">Pin ${v12Ui.imgActiveSpot + 1}: ${esc(activeSpot.label)}</div>
                    <div class="mt-1">${esc(activeSpot.finding)}</div>
                  </div>
                ` : (!showPins ? '<div class="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-2.5">Blinded Exam Mode active — answer the question first (or switch to Guided Labels) to unlock interactive hotspot pins!</div>' : '')}
              </div>

              <div class="space-y-4">
                <div>
                  <h4 class="font-extrabold text-slate-900 text-lg">${v12Ui.imgBlinded && !answered ? `Blinded Image Case #${v12Ui.imgCaseIdx + 1}` : esc(cur.title)}</h4>
                  <p class="text-sm text-slate-700 mt-1.5 leading-relaxed">${esc(cur.vignette)}</p>
                </div>
                <div class="font-bold text-sm text-slate-900">${esc(cur.question)}</div>
                <div class="space-y-2">
                  ${cur.options.map((opt, oi) => {
                    let cls = 'bg-white border-slate-200 hover:border-sky-400 text-slate-800';
                    if (answered) {
                      if (oi === cur.correct_idx) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                      else if (oi === ans) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                      else cls = 'bg-slate-50 border-slate-200 text-slate-500';
                    }
                    return `<button type="button" onclick="HUB.v12AnswerImgCase('${cur.id}', ${oi}, ${cur.correct_idx})" class="w-full text-left p-3 rounded-xl border text-xs transition ${cls}"><span class="font-bold mr-1.5">${String.fromCharCode(65+oi)}.</span>${esc(opt)}</button>`;
                  }).join('')}
                </div>
                ${answered ? `
                  <div class="p-4 rounded-xl border text-xs leading-relaxed ${ans === cur.correct_idx ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-rose-50 border-rose-200 text-rose-950'}">
                    <div class="font-extrabold mb-1">${ans === cur.correct_idx ? '✓ Correct Interpretation!' : '✗ Review Teaching Point:'}</div>
                    ${esc(cur.explanation).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')}
                  </div>
                ` : ''}
                <div class="flex justify-between pt-2 border-t border-slate-100">
                  <button type="button" onclick="HUB.v12SetImgCase(${(v12Ui.imgCaseIdx - 1 + icases.length) % icases.length})" class="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold min-h-[44px]">← Prev Image</button>
                  <button type="button" onclick="HUB.v12SetImgCase(${(v12Ui.imgCaseIdx + 1) % icases.length})" class="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold min-h-[44px]">Next Image →</button>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (v12Ui.neoTab === 'cases') {
        body = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${neoCases.map(c => `
              <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-3">
                <div>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-100 text-sky-900">Module ${c.neo_img_mod} • ${esc(c.specialty_id)}</span>
                  <h4 class="font-extrabold text-slate-900 text-base mt-1.5">${esc(c.title)}</h4>
                  <p class="text-xs text-slate-600 mt-1">${esc(c.stages[0].reveal)}</p>
                </div>
                <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span class="text-[11px] text-slate-500">${c.stages.length} interactive stages</span>
                  <button type="button" onclick="HUB.openCaseById('${c.id}')" class="px-3.5 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold min-h-[44px]">Launch Case →</button>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      } else if (v12Ui.neoTab === 'practice') {
        const q = neoMcqs[v12Ui.neoMcqIdx] || neoMcqs[0];
        const qAns = v12Ui.neoMcqAnswers[q.id];
        const fc = neoFcs[v12Ui.neoFcIdx] || neoFcs[0];
        body = `
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-900">Neonatal Imaging MCQ ${v12Ui.neoMcqIdx+1}/${neoMcqs.length}</span>
                  <h4 class="font-extrabold text-slate-900 text-sm mt-1">${esc(q.section)}</h4>
                </div>
                <div class="flex gap-1.5">
                  <button type="button" onclick="HUB.v12NavNeoMcq(-1, ${neoMcqs.length})" class="px-2.5 py-1 rounded-lg border text-xs font-bold min-h-[44px]">←</button>
                  <button type="button" onclick="HUB.v12NavNeoMcq(1, ${neoMcqs.length})" class="px-2.5 py-1 rounded-lg border text-xs font-bold min-h-[44px]">→</button>
                </div>
              </div>
              ${q.images && q.images[0] && IMAGES[q.images[0]] ? `<img loading="lazy" src="${IMAGES[q.images[0]]}" alt="Clinical image" class="max-h-48 w-auto mx-auto rounded-lg border border-slate-200" />` : ''}
              <p class="text-sm font-semibold text-slate-800 leading-relaxed">${esc(q.stem)}</p>
              <div class="space-y-2">
                ${q.options.map(o => {
                  let cls = 'bg-white border-slate-200 hover:border-teal-400';
                  if (qAns) {
                    if (o.key === q.correct_key) cls = 'bg-emerald-50 border-emerald-500 font-bold text-emerald-950';
                    else if (o.key === qAns) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                  }
                  return `<button type="button" onclick="HUB.v12AnswerNeoMcq('${q.id}', '${o.key}', '${q.correct_key}')" class="w-full text-left p-3 rounded-xl border text-xs ${cls}"><strong>${o.key}.</strong> ${esc(o.text)}</button>`;
                }).join('')}
              </div>
              ${qAns ? `<div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed"><strong>Explanation:</strong> ${esc(q.explanation_correct).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')}</div>` : ''}
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-4">
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">Flashcard ${v12Ui.neoFcIdx+1}/${neoFcs.length} • ${esc(fc.section)}</span>
                  <div class="flex gap-1.5">
                    <button type="button" onclick="HUB.v12NavNeoFc(-1, ${neoFcs.length})" class="px-2.5 py-1 rounded-lg border text-xs font-bold min-h-[44px]">←</button>
                    <button type="button" onclick="HUB.v12NavNeoFc(1, ${neoFcs.length})" class="px-2.5 py-1 rounded-lg border text-xs font-bold min-h-[44px]">→</button>
                  </div>
                </div>
                <div onclick="HUB.v12FlipNeoFc()" class="cursor-pointer min-h-[240px] p-6 rounded-2xl border-2 flex flex-col justify-center items-center text-center transition ${v12Ui.neoFcFlipped ? 'bg-teal-950 text-white border-teal-700' : 'bg-gradient-to-br from-sky-50 to-white border-sky-200 text-slate-900'}">
                  <div class="text-[10px] font-bold uppercase tracking-wider mb-2 ${v12Ui.neoFcFlipped ? 'text-teal-300' : 'text-sky-700'}">${v12Ui.neoFcFlipped ? 'ANSWER (Riccabona p.' + fc.source_page + ')' : 'QUESTION — TAP TO FLIP'}</div>
                  <div class="text-base font-bold leading-relaxed">${esc(v12Ui.neoFcFlipped ? fc.back : fc.front).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')}</div>
                </div>
              </div>
              <div class="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
                <button type="button" onclick="HUB.v12FlipNeoFc()" class="flex-1 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">Flip Card</button>
                <button type="button" onclick="HUB.v12JumpToSpotter()" class="px-3.5 py-2 rounded-xl bg-rose-700 text-white text-xs font-bold">60-Sec Visual Spotter →</button>
              </div>
            </div>
          </div>
        `;
      } else {
        const weakMods = mods.filter(m => !state.neoImgProgress.readMods[m.id]).slice(0, 4);
        body = `
          <div class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                <div class="text-xs text-slate-500 font-semibold">Theory Modules Completed</div>
                <div class="text-2xl font-extrabold text-slate-900 mt-1">${readCount} / ${mods.length}</div>
              </div>
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                <div class="text-xs text-slate-500 font-semibold">Interactive Image Lab Accuracy</div>
                <div class="text-2xl font-extrabold text-sky-700 mt-1">${imgTried ? Math.round((imgRight / imgTried) * 100) + '%' : '—'} <span class="text-xs font-normal text-slate-500">(${imgRight}/${imgTried})</span></div>
              </div>
              <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                <div class="text-xs text-slate-500 font-semibold">Textbook Coverage</div>
                <div class="text-2xl font-extrabold text-emerald-700 mt-1">17 / 17 Ch</div>
              </div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h4 class="font-extrabold text-sm text-slate-900">Recommended Next Revision Topics</h4>
              ${weakMods.length ? weakMods.map(m => `
                <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <div><span class="font-bold text-sky-800">Mod ${m.id} (${esc(m.chapters)}):</span> ${esc(m.title)}</div>
                  <button type="button" onclick="HUB.v12OpenNeoMod(${m.id})" class="px-3 py-1 rounded-lg bg-slate-900 text-white font-bold min-h-[44px]">Study Now →</button>
                </div>
              `).join('') : '<div class="text-xs text-emerald-700 font-bold">All 10 Neonatal Imaging modules completed! Practice the 60-Second Visual Spotter for exam speed.</div>'}
            </div>
          </div>
        `;
      }
      if (v12Ui.neoTab === 'cranial-us') {
        body = renderCranialUsGuide();
      }

      return `
        <div class="space-y-5 fade-in">
          <div class="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white rounded-2xl p-6 shadow-md space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-sky-500/20 text-sky-300">Riccabona (Springer 2023) • SA NDoH / CHBAH Aligned</span>
              <button type="button" onclick="navigate('procedures')" class="text-xs font-bold text-teal-300 hover:underline">Need Procedural Skills? Open Procedures (50+ Skills) →</button>
            </div>
            <h2 class="text-2xl font-extrabold">${esc(data.meta.title)}</h2>
            <p class="text-xs text-slate-300 max-w-3xl">${esc(data.meta.primary_textbook)} — ${esc(data.meta.sa_alignment_note)}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${tabs.map(([id, lbl]) => `<button type="button" onclick="HUB.v12SetNeoTab('${id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold border ${v12Ui.neoTab === id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">${lbl}</button>`).join('')}
          </div>
          ${body}
        </div>
      `;
    }

    // Attach v12 methods onto window.HUB cleanly
    Object.assign(window.HUB, {
      v12SetNeoTab(t) { v12Ui.neoTab = t; render(); },
      v12SetNeoMod(id) { v12Ui.neoModId = id; render(); },
      v12OpenNeoMod(id) { v12Ui.neoModId = id; v12Ui.neoTab = 'theory'; render(); },
      v12ToggleNeoModDone(id) { ensureV12State(); state.neoImgProgress.readMods[id] = !state.neoImgProgress.readMods[id]; saveState(); render(); },
      v12SetImgCase(idx) { v12Ui.imgCaseIdx = idx; v12Ui.imgActiveSpot = null; render(); },
      v12ToggleBlinded() { v12Ui.imgBlinded = !v12Ui.imgBlinded; render(); },
      v12ToggleCompare() { v12Ui.imgCompare = !v12Ui.imgCompare; render(); },
      v12PickSpot(i) { v12Ui.imgActiveSpot = i; render(); },
      v12AnswerImgCase(cid, oi, correctIdx) {
        ensureV12State();
        v12Ui.imgAnswers[cid] = oi;
        state.neoImgProgress.imgScores[cid] = (oi === correctIdx);
        saveState();
        render();
      },
      v12NavNeoMcq(delta, len) { v12Ui.neoMcqIdx = (v12Ui.neoMcqIdx + delta + len) % len; render(); },
      v12AnswerNeoMcq(qid, key, correctKey) {
        v12Ui.neoMcqAnswers[qid] = key;
        if (!state.attempts[qid]) state.attempts[qid] = { selected: key, correct: key === correctKey, attemptsCount: 1, wrongCount: key === correctKey ? 0 : 1, lastAt: Date.now() };
        else { state.attempts[qid].selected = key; state.attempts[qid].correct = key === correctKey; state.attempts[qid].attemptsCount++; if (key !== correctKey) state.attempts[qid].wrongCount++; state.attempts[qid].lastAt = Date.now(); }
        saveState();
        render();
      },
      v12NavNeoFc(delta, len) { v12Ui.neoFcIdx = (v12Ui.neoFcIdx + delta + len) % len; v12Ui.neoFcFlipped = false; render(); },
      v12FlipNeoFc() { v12Ui.neoFcFlipped = !v12Ui.neoFcFlipped; render(); },
      v12JumpToSpotter() { v10Ui.labTab = 'spotter'; navigate('exam-lab'); },
      openCaseById(cid) {
        if (typeof activeCaseId !== 'undefined') activeCaseId = cid;
        navigate('cases');
      },
      // Voice/Timer CCA Simulator
      v12SelectSim(idx) { clearInterval(v12Ui.simTimer); v12Ui.simRunning = false; v12Ui.simIdx = idx; v12Ui.simElapsed = 0; v12Ui.simSpoken = {}; render(); },
      v12ToggleVoice() { v12Ui.simVoice = !v12Ui.simVoice; render(); },
      v12ResetSim() { clearInterval(v12Ui.simTimer); v12Ui.simRunning = false; v12Ui.simElapsed = 0; v12Ui.simSpoken = {}; render(); },
      v12JumpSim(sec) {
        const cur = CURATED.v12_simulators.cca_voice_cases[v12Ui.simIdx];
        v12Ui.simElapsed = Math.min(cur.total_sec, v12Ui.simElapsed + sec);
        cur.interruptions.forEach(p => {
          const k = cur.id + '-' + p.at_sec;
          if (v12Ui.simElapsed >= p.at_sec && !v12Ui.simSpoken[k]) { v12Ui.simSpoken[k] = true; speakTextV12(p.prompt); }
        });
        render();
      },
      v12ToggleSim() {
        const cur = CURATED.v12_simulators.cca_voice_cases[v12Ui.simIdx];
        if (v12Ui.simRunning) { clearInterval(v12Ui.simTimer); v12Ui.simRunning = false; render(); return; }
        v12Ui.simRunning = true;
        v12Ui.simTimer = setInterval(() => {
          v12Ui.simElapsed++;
          const rem = Math.max(0, cur.total_sec - v12Ui.simElapsed);
          const el = document.getElementById('v12SimClock');
          if (el) el.textContent = String(Math.floor(rem / 60)).padStart(2, '0') + ':' + String(rem % 60).padStart(2, '0');
          let hit = false;
          cur.interruptions.forEach(p => {
            const k = cur.id + '-' + p.at_sec;
            if (v12Ui.simElapsed >= p.at_sec && !v12Ui.simSpoken[k]) { v12Ui.simSpoken[k] = true; hit = true; speakTextV12(p.prompt); }
          });
          if (rem <= 0) { clearInterval(v12Ui.simTimer); v12Ui.simRunning = false; hit = true; }
          if (hit) render();
        }, 1000);
        render();
      },
      v12ToggleRubric(k) { v12Ui.simRubric[k] = !v12Ui.simRubric[k]; render(); },
      v12SaveSimGrade(grade) {
        ensureV12State();
        const cur = CURATED.v12_simulators.cca_voice_cases[v12Ui.simIdx];
        const done = cur.rubric.filter((_, i) => v12Ui.simRubric[cur.id + '-' + i]).length;
        state.simHistory.unshift({ id: cur.id, title: cur.title, grade, score: `${done}/${cur.rubric.length}`, at: new Date().toISOString() });
        state.simHistory = state.simHistory.slice(0, 20);
        saveState();
        render();
      },
      // 60-Sec Visual Spotter
      v12SetSpotCat(c) { clearInterval(v12Ui.spotTimer); v12Ui.spotRunning = false; v12Ui.spotCat = c; v12Ui.spotIdx = 0; v12Ui.spotSec = 60; v12Ui.spotRevealed = false; render(); },
      v12ToggleSpotTimer() {
        if (v12Ui.spotRunning) { clearInterval(v12Ui.spotTimer); v12Ui.spotRunning = false; render(); return; }
        if (v12Ui.spotSec <= 0) v12Ui.spotSec = 60;
        v12Ui.spotRunning = true;
        v12Ui.spotTimer = setInterval(() => {
          v12Ui.spotSec--;
          const el = document.getElementById('v12SpotClock');
          if (el) el.textContent = v12Ui.spotSec + 's';
          if (v12Ui.spotSec <= 0) { clearInterval(v12Ui.spotTimer); v12Ui.spotRunning = false; v12Ui.spotRevealed = true; render(); }
        }, 1000);
        render();
      },
      v12RevealSpot() { clearInterval(v12Ui.spotTimer); v12Ui.spotRunning = false; v12Ui.spotRevealed = true; render(); },
      v12NavSpot(d, len) { clearInterval(v12Ui.spotTimer); v12Ui.spotRunning = false; v12Ui.spotIdx = (v12Ui.spotIdx + d + len) % len; v12Ui.spotSec = 60; v12Ui.spotRevealed = false; render(); },
      v12MarkSpot(sid, ok, len) { ensureV12State(); state.spotterScores[sid] = ok; saveState(); HUB.v12NavSpot(1, len); },
      // Dynamic Serial Lab Interpreter
      v12SetSerialLab(idx) { v12Ui.labScenIdx = idx; render(); },
      v12ResetSerialLab(sid) { delete v12Ui.labHistory[sid]; v12Ui.labStepIdx[sid] = 0; render(); },
      v12PickSerialChoice(sid, stepIdx, choiceIdx) {
        ensureV12State();
        const scen = CURATED.v12_simulators.serial_lab_scenarios.find(s => s.id === sid);
        if (!scen) return;
        const ch = scen.steps[stepIdx].choices[choiceIdx];
        if (!v12Ui.labHistory[sid]) v12Ui.labHistory[sid] = [scen.initial_point];
        v12Ui.labHistory[sid].push(Object.assign({}, ch.next, { feedback: ch.feedback, optimal: ch.optimal }));
        v12Ui.labStepIdx[sid] = stepIdx + 1;
        state.serialLabProgress[sid] = { stepsDone: stepIdx + 1, lastOptimal: ch.optimal };
        saveState();
        render();
      },
      // v12.5 Clinical Guides interactive helpers
      openClinicalGuide(key) {
        if (key === 'cranial_us') {
          v12Ui.neoTab = 'cranial-us';
          navigate('neonatal-imaging');
        } else if (key === 'picu_stg_ch23') {
          activeSpecId = 'picu';
          navigate('library');
        } else if (key === 'meningitis_masterclass') {
          activeSpecId = 'infectious-diseases';
          navigate('library');
        }
      },
      cgSetCranialSub(sub) { cgUi.cranialSub = sub; render(); },
      cgToggleHarris(idx, opt) { cgUi.harrisChecks[idx] = (cgUi.harrisChecks[idx] === opt) ? null : opt; render(); },
      cgResetHarris() { cgUi.harrisChecks = {}; render(); },
      cgToggleViva(k) { cgUi.vivaOpen[k] = !cgUi.vivaOpen[k]; render(); },
      cgUpdateIno() {
        const dEl = document.getElementById('cgInoDrug');
        const wEl = document.getElementById('cgInoWeight');
        const dsEl = document.getElementById('cgInoDose');
        const rEl = document.getElementById('cgInoResult');
        if (dEl) cgUi.inoDrug = dEl.value;
        if (wEl) cgUi.inoWeight = wEl.value;
        if (dsEl) cgUi.inoDose = dsEl.value;
        const concs = { Adrenaline: 100, Dobutamine: 2500, Dopamine: 1000, Phenylephrine: 100 };
        const w = parseFloat(cgUi.inoWeight) || 0;
        const d = parseFloat(cgUi.inoDose) || 0;
        const conc = concs[cgUi.inoDrug] || 100;
        if (rEl) rEl.textContent = (w > 0 && d > 0 ? ((d * w * 60) / conc).toFixed(2) : '0.00') + ' mL/hr';
      },
      cgFilterPicuDrugs(val) {
        cgUi.picuDrugQ = val || '';
        const g = window.HUB_CLINICAL_GUIDES && window.HUB_CLINICAL_GUIDES.picu_stg_ch23;
        const drugs = g && g.sections.find(s => s.id === '23.10')?.blocks?.[0]?.drugs || [];
        const q = cgUi.picuDrugQ.trim().toLowerCase();
        const list = drugs.filter(dr => !q || (dr.agent + ' ' + dr.ind + ' ' + dr.dose + ' ' + dr.incompat).toLowerCase().includes(q));
        const cnt = document.getElementById('cgPicuDrugCount');
        if (cnt) cnt.textContent = `Showing ${list.length} / ${drugs.length} drugs`;
        const box = document.getElementById('cgPicuDrugRows');
        if (box) {
          box.innerHTML = `<table class="w-full text-xs"><thead class="bg-slate-900 text-white"><tr><th class="px-3 py-2 text-left font-bold">Agent &amp; Formulation</th><th class="px-3 py-2 text-left font-bold">Indications &amp; Route</th><th class="px-3 py-2 text-left font-bold">Dose &amp; Dilution</th><th class="px-3 py-2 text-left font-bold">Compatible / Incompatible</th></tr></thead><tbody>${list.map((dr, ri) => `<tr class="${ri % 2 ? 'bg-slate-50' : 'bg-white'} border-t border-slate-200"><td class="px-3 py-2 align-top"><div class="font-bold text-slate-900">${esc(dr.agent)}</div><div class="text-[11px] text-slate-500 mt-0.5">${esc(dr.comp)}</div></td><td class="px-3 py-2 align-top text-slate-700"><div>${esc(dr.ind)}</div><div class="text-[11px] font-semibold text-teal-800 mt-0.5">Route: ${esc(dr.route)}</div></td><td class="px-3 py-2 align-top text-slate-800 font-medium">${esc(dr.dose)}</td><td class="px-3 py-2 align-top text-[11px]"><div class="text-emerald-800"><strong>Compat:</strong> ${esc(dr.compat)}</div>${dr.incompat && dr.incompat !== '—' ? `<div class="text-rose-800 mt-0.5"><strong>Incompat:</strong> ${esc(dr.incompat)}</div>` : ''}</td></tr>`).join('')}</tbody></table>`;
        }
      }
    });

    function render() {
      const root = document.getElementById('viewRoot');
      const deps = VIEW_LAZY_DEPS[currentView];
      if (deps) {
        const pending = ensureDatasets(deps);
        if (pending) {
          const requestedView = currentView;
          root.innerHTML = '<div class="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2 shadow-sm"><div class="inline-block w-6 h-6 border-2 border-teal-600 border-t-transparent rounded-full animate-spin"></div><div class="text-sm font-bold text-slate-800">Loading module dataset…</div><div class="text-xs text-slate-500">Loaded on demand for faster mobile performance</div></div>';
          pending.then(() => {
            if (currentView !== requestedView) return;
            if (deps.every(k => isDatasetReady(k))) {
              render();
            } else {
              root.innerHTML = '<div class="bg-white border border-rose-200 rounded-2xl p-6 text-center space-y-3 shadow-sm"><div class="text-sm font-extrabold text-rose-900">Module dataset did not finish loading</div><div class="text-xs text-slate-600">Tap Retry below (or hard-refresh once to clear old offline cache).</div><button type="button" onclick="HUB.renderCurrentView()" class="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold">Retry Loading</button></div>';
            }
          }).catch((err) => {
            if (currentView === requestedView) {
              root.innerHTML = '<div class="bg-white border border-rose-200 rounded-2xl p-6 text-center space-y-3 shadow-sm"><div class="text-sm font-extrabold text-rose-900">Could not load module dataset</div><div class="text-xs text-slate-600">' + esc(err && err.message ? err.message : 'Check your connection or confirm assets/data/ files are uploaded to GitHub.') + '</div><button type="button" onclick="HUB.renderCurrentView()" class="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold">Retry Loading</button></div>';
            }
          });
          return;
        }
      }
      if (currentView === 'dosing-calculator' && !isDatasetReady('stg')) {
        ensureDatasets(['stg'])?.then(() => { if (currentView === 'dosing-calculator') render(); }).catch(() => {});
      }
      if (currentView === 'blood-gas' && (!isDatasetReady('curated') || !isDatasetReady('stg'))) {
        ensureDatasets(['curated', 'stg'])?.then(() => { if (currentView === 'blood-gas') render(); }).catch(() => {});
      }
      if (currentView === 'scanner' && (!isDatasetReady('stg') || !isDatasetReady('curated') || !isDatasetReady('nelson'))) {
        ensureDatasets(['stg', 'curated', 'nelson'])?.then(() => { if (currentView === 'scanner') render(); }).catch(() => {});
      }
      const stripRoot = document.getElementById('wardBedStripRoot');
      if (stripRoot) {
        const isCockpit = !!(document.body && document.body.classList && document.body.classList.contains('v37-cockpit-active'));
        if (isCockpit) {
          stripRoot.innerHTML = '';
        } else if (document.documentElement.classList.contains('ward-mode') && window.WARD_BEDS_MODULE && currentView !== 'dashboard' && currentView !== 'account') {
          stripRoot.innerHTML = window.WARD_BEDS_MODULE.renderBedStrip();
        } else {
          stripRoot.innerHTML = '';
        }
      }
      const WARD_CTX_VIEWS = new Set([
        'dosing-calculator', 'fluids-dka', 'crash-card', 'neonatal-workbench', 'ventilators',
        'apls', 'blood-gas', 'growth-bp', 'road-to-health', 'hiv-tb', 'tox-blood', 'abx-stewardship', 'bedside-scores',
        'palf-guide', 'specialty-emergencies', 'paed-protocols'
      ]);
      const _injectPatientBar = () => {
        if (WARD_CTX_VIEWS.has(currentView) && window.PATIENT_CTX && typeof window.PATIENT_CTX.renderBar === 'function') {
          root.innerHTML = window.PATIENT_CTX.renderBar() + root.innerHTML;
        }
      };
      if (currentView === 'dashboard') root.innerHTML = renderDashboard();
      else if (currentView === 'library') root.innerHTML = renderLibrary();
      else if (currentView === 'mcq-bank') root.innerHTML = renderMcqBank();
      else if (currentView === 'quizzes') root.innerHTML = renderQuizzes();
      else if (currentView === 'mock-exam') root.innerHTML = renderMockExam();
      else if (currentView === 'flashcards') root.innerHTML = renderFlashcards();
      else if (currentView === 'high-yield') root.innerHTML = renderHighYield();
      else if (currentView === 'cases') root.innerHTML = renderCases();
      else if (currentView === 'osce') root.innerHTML = renderOsce();
      else if (currentView === 'clinical-skills') root.innerHTML = renderClinicalSkills();
      else if (currentView === 'neonatal') root.innerHTML = renderNeonatalTeaching();
      else if (currentView === 'ecg') root.innerHTML = renderEcgMastery();
      else if (currentView === 'procedures') root.innerHTML = renderProcedures();
      else if (currentView === 'reference') root.innerHTML = renderReference();
      else if (currentView === 'tracker') { root.innerHTML = renderTracker(); mountTrackerCharts(); }
      else if (currentView === 'planner') root.innerHTML = renderPlanner();
      else if (currentView === 'bookmarks') root.innerHTML = renderBookmarks();
      else if (currentView === 'ddx-framework') root.innerHTML = renderDdxFramework();
      else if (currentView === 'toolkit') root.innerHTML = renderToolkit();
      else if (currentView === 'account') root.innerHTML = renderAccountView();
      else if (currentView === 'exam-lab') root.innerHTML = renderExamLab();
      else if (currentView === 'ai-tutor') root.innerHTML = renderAiTutor();
      else if (currentView === 'specialists') root.innerHTML = renderSpecialists();
      else if (currentView === 'lets-study') root.innerHTML = renderLetsStudy();
      else if (currentView === 'neonatal-imaging') root.innerHTML = renderNeonatalImaging();
      else if (currentView === 'bedside-manual') root.innerHTML = renderBedsideManual();
      else if (currentView === 'nelson-7e') root.innerHTML = renderNelson7e();
      else if (currentView === 'stg-eml') root.innerHTML = (window.STG_MODULE ? window.STG_MODULE.renderView() : '');
      else if (currentView === 'chbah-2024') root.innerHTML = (window.CHBAH_MODULE ? window.CHBAH_MODULE.renderView() : '');
      else if (currentView === 'ref-library') root.innerHTML = (window.REF_LIBRARY_MODULE ? window.REF_LIBRARY_MODULE.renderView() : '');
      else if (currentView === 'dosing-calculator') root.innerHTML = (window.DOSING_CALC ? window.DOSING_CALC.renderView() : '');
      else if (currentView === 'apls') root.innerHTML = (window.APLS_MODULE ? window.APLS_MODULE.renderView() : '');
      else if (currentView === 'blood-gas') root.innerHTML = (window.BLOOD_GAS_MODULE ? window.BLOOD_GAS_MODULE.renderView() : '');
      else if (currentView === 'neonatal-workbench') root.innerHTML = (window.NEONATAL_MODULE ? window.NEONATAL_MODULE.renderView() : '');
      else if (currentView === 'fluids-dka') root.innerHTML = (window.FLUIDS_DKA_MODULE ? window.FLUIDS_DKA_MODULE.renderView() : '');
      else if (currentView === 'ventilators') root.innerHTML = (window.VENTILATOR_MODULE ? window.VENTILATOR_MODULE.renderView() : '');
      else if (currentView === 'crash-card') root.innerHTML = (window.CRASH_CARD_MODULE ? window.CRASH_CARD_MODULE.renderView() : '');
      else if (currentView === 'ward-rounds') root.innerHTML = (window.WARD_ROUND_MODULE ? window.WARD_ROUND_MODULE.renderView() : '');
      else if (currentView === 'tox-blood') root.innerHTML = (window.TOX_BLOOD_MODULE ? window.TOX_BLOOD_MODULE.renderView() : '');
      else if (currentView === 'abx-stewardship') root.innerHTML = (window.ABX_STEWARDSHIP_MODULE ? window.ABX_STEWARDSHIP_MODULE.renderView() : '');
      else if (currentView === 'tb-hiv-corner') root.innerHTML = (window.TB_HIV_CORNER_MODULE ? window.TB_HIV_CORNER_MODULE.renderView() : '');
      else if (currentView === 'palf-guide') root.innerHTML = (window.PALF_MODULE ? window.PALF_MODULE.renderView() : '');
      else if (currentView === 'realtime-pt') root.innerHTML = (window.REALTIME_PT_MODULE ? window.REALTIME_PT_MODULE.renderView() : '');
      else if (currentView === 'specialty-emergencies') root.innerHTML = (window.SPECIALTY_EMERGENCIES_MODULE ? window.SPECIALTY_EMERGENCIES_MODULE.renderView() : '');
      else if (currentView === 'growth-bp') root.innerHTML = (window.GROWTH_BP_MODULE ? window.GROWTH_BP_MODULE.renderView() : '');
      else if (currentView === 'road-to-health') root.innerHTML = (window.RTHB_MODULE ? window.RTHB_MODULE.renderView() : '');
      else if (currentView === 'hiv-tb') root.innerHTML = (window.HIV_TB_MODULE ? window.HIV_TB_MODULE.renderView() : '');
      else if (currentView === 'scanner') root.innerHTML = (window.SCANNER_MODULE ? window.SCANNER_MODULE.renderView() : '');
      else if (currentView === 'paed-protocols') root.innerHTML = (window.PAED_PROTOCOLS_MODULE ? window.PAED_PROTOCOLS_MODULE.renderView() : '');
      else if (currentView === 'sound-lab') root.innerHTML = (window.SOUND_LAB_MODULE ? window.SOUND_LAB_MODULE.renderView() : '');
      else if (currentView === 'safety-triage') root.innerHTML = (window.SAFETY_TRIAGE_MODULE ? window.SAFETY_TRIAGE_MODULE.renderView() : '');
      else if (currentView === 'iv-clash-guard') root.innerHTML = (window.IV_CLASH_GUARD_MODULE ? window.IV_CLASH_GUARD_MODULE.renderView() : '');
      else if (currentView === 'trajectory-engine') root.innerHTML = (window.TRAJECTORY_ENGINE_MODULE ? window.TRAJECTORY_ENGINE_MODULE.renderView() : '');
      else if (currentView === 'growth-detective') root.innerHTML = (window.GROWTH_DETECTIVE_MODULE ? window.GROWTH_DETECTIVE_MODULE.renderView() : '');
      else if (currentView === 'bedside-scores') root.innerHTML = (window.BEDSIDE_SCORES_MODULE ? window.BEDSIDE_SCORES_MODULE.renderView() : '');
      else if (currentView === 'biostats-ebm') root.innerHTML = (window.BIOSTATS_EBM_MODULE ? window.BIOSTATS_EBM_MODULE.renderView() : '');
      else if (currentView === 'mindmap') root.innerHTML = (window.MINDMAP_MODULE ? window.MINDMAP_MODULE.renderView() : '');
      else if (currentView === 'phc-paeds-2024') root.innerHTML = (window.PHC_PAEDS_MODULE ? window.PHC_PAEDS_MODULE.renderView() : '');
      else if (currentView === 'wits-mmed') {
        if (window.WITS_MMED_MODULE && typeof window.WITS_MMED_MODULE.renderView === 'function') {
          root.innerHTML = window.WITS_MMED_MODULE.renderView();
          if (typeof window.WITS_MMED_MODULE.mount === 'function') window.WITS_MMED_MODULE.mount();
        } else {
          root.innerHTML = '<div class="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm"><div class="text-sm font-bold text-slate-800">Loading Wits MMed (Paediatrics) Hub...</div><div class="text-xs text-slate-500 mt-1">If this persists, verify assets/js/wits-mmed-module.js is uploaded and hard-refresh.</div></div>';
          if (!document.getElementById('wits-mmed-fallback-loader')) {
            const sc = document.createElement('script');
            sc.id = 'wits-mmed-fallback-loader';
            sc.src = './assets/js/wits-mmed-module.js?v=31.0';
            sc.onload = () => { if (currentView === 'wits-mmed') render(); };
            document.body.appendChild(sc);
          }
        }
      }

      _injectPatientBar();
      if (window.lucide) window.lucide.createIcons();
      bindDynamicEvents();
    }

    function bindDynamicEvents() {
      // Procedures & Imaging interactive handlers
      document.querySelectorAll('[data-proc-mod]').forEach(btn => {
        btn.onclick = () => { if (btn.dataset.procMod === 'paediatric-ecg') { navigate('ecg'); return; } activeProcMod = btn.dataset.procMod; render(); };
      });
      document.querySelectorAll('[data-proc-tab]').forEach(btn => {
        btn.onclick = () => { activeProcTab = btn.dataset.procTab; render(); };
      });
      document.querySelectorAll('[data-proc-probe]').forEach(btn => {
        btn.onclick = () => { activeProcProbe = btn.dataset.procProbe; render(); };
      });
      document.querySelectorAll('[data-proc-path]').forEach(btn => {
        btn.onclick = () => { activeProcPathology = btn.dataset.procPath; render(); };
      });
      document.querySelectorAll('[data-proc-check]').forEach(cb => {
        cb.onchange = () => {
          if (!state.procChecklist) state.procChecklist = {};
          state.procChecklist[cb.dataset.procCheck] = cb.checked;
          saveState();
          render();
        };
      });
      const resetChk = document.getElementById('procResetCheckBtn');
      if (resetChk) resetChk.onclick = () => { state.procChecklist = {}; saveState(); render(); };

      // ACA RI Calculator inputs & presets
      const bindRi = (id, key) => {
        const el = document.getElementById(id);
        if (el) el.onchange = (e) => { riCalc[key] = e.target.value; render(); };
      };
      bindRi('riAge', 'age'); bindRi('riPsv', 'psv'); bindRi('riEdv', 'edv'); bindRi('riComp', 'compRi'); bindRi('riSec', 'compSec');
      document.querySelectorAll('[data-ri-preset]').forEach(btn => {
        btn.onclick = () => {
          const p = btn.dataset.riPreset;
          if (p === 'preterm') riCalc = { age: 'preterm', psv: 36.2, edv: 6.0, compRi: 0.81, compSec: 4 };
          else if (p === 'hii') riCalc = { age: 'term', psv: 64.5, edv: 31.0, compRi: '', compSec: '' };
          else if (p === 'icp') riCalc = { age: 'preterm', psv: 74.8, edv: 6.8, compRi: 0.91, compSec: 10 };
          else if (p === 'pda') riCalc = { age: 'term', psv: 32.5, edv: 2.4, compRi: '', compSec: '' };
          render();
        };
      });

      // Bassan PVHI Score radio buttons
      document.querySelectorAll('[data-bassan]').forEach(rad => {
        rad.onchange = () => {
          bassanCalc[rad.dataset.bassan] = parseInt(rad.value, 10) || 0;
          render();
        };
      });

      // Spot the Finding Image Quiz
      document.querySelectorAll('[data-proc-quiz-qid]').forEach(btn => {
        btn.onclick = () => {
          const qid = btn.dataset.procQuizQid;
          const opt = parseInt(btn.dataset.procQuizOpt, 10);
          if (!state.procQuizAnswers) state.procQuizAnswers = {};
          if (state.procQuizAnswers[qid] !== undefined) return;
          state.procQuizAnswers[qid] = opt;
          saveState();
          render();
        };
      });
      document.querySelectorAll('[data-reset-proc-quiz]').forEach(btn => {
        btn.onclick = () => {
          const mid = btn.dataset.resetProcQuiz;
          const mod = (CURATED.procedures_imaging?.modules || []).find(m => m.id === mid);
          if (mod && state.procQuizAnswers) {
            const qlist = mod.quiz || mod.image_quiz || [];
            qlist.forEach(q => { delete state.procQuizAnswers[q.id]; });
            saveState();
            render();
          }
        };
      });
      const resetQuiz = document.getElementById('procQuizResetBtn');
      if (resetQuiz) resetQuiz.onclick = () => { state.procQuizAnswers = {}; saveState(); render(); };

      // Paediatric ECG Calculator inputs & presets
      const bindEcg = (id, key) => {
        const el = document.getElementById(id);
        if (el) el.onchange = (e) => { ecgCalc[key] = e.target.value; render(); };
      };
      bindEcg('ecgAge', 'ageId'); bindEcg('ecgSex', 'sex'); bindEcg('ecgRr', 'rrMm'); bindEcg('ecgQt', 'qtMm');
      document.querySelectorAll('[data-ecg-preset]').forEach(btn => {
        btn.onclick = () => {
          const p = btn.dataset.ecgPreset;
          if (p === 'lqts') ecgCalc = { ageId: '8-12y', sex: 'm', rrMm: 15, qtMm: 10.5 };
          else if (p === 'norm5') ecgCalc = { ageId: '3-5y', sex: 'f', rrMm: 15, qtMm: 8.0 };
          else if (p === 'sqt') ecgCalc = { ageId: '12-16y', sex: 'm', rrMm: 20, qtMm: 8.0 };
          render();
        };
      });

      // DKA Bedside Calculator inputs
      const bindDka = (id, key) => {
        const el = document.getElementById(id);
        if (el) el.onchange = (e) => { dkaCalc[key] = e.target.value; render(); };
      };
      bindDka('dkaWt', 'wt'); bindDka('dkaSev', 'severity'); bindDka('dkaHrs', 'rehydHrs');
      bindDka('dkaHgt', 'hgt'); bindDka('dkaNa', 'na'); bindDka('dkaCl', 'cl'); bindDka('dkaIns', 'insulinRate');

      // Muir Criteria Checkboxes
      document.querySelectorAll('[data-muir]').forEach(cb => {
        cb.onchange = () => { muirChecks[cb.dataset.muir] = cb.checked; render(); };
      });

      // 50-Procedure SA Registrar Handbook bindings
      const pSearch = document.getElementById('procBookSearch');
      if (pSearch) pSearch.oninput = (e) => { procBookQuery = e.target.value; render(); document.getElementById('procBookSearch').focus(); };
      document.querySelectorAll('[data-proc-cat]').forEach(btn => {
        btn.onclick = () => { procBookCat = btn.dataset.procCat; render(); };
      });
      document.querySelectorAll('[data-proc-sheet]').forEach(btn => {
        btn.onclick = () => { activeProcSheetId = btn.dataset.procSheet; render(); };
      });
      document.querySelectorAll('[data-proc-log]').forEach(btn => {
        btn.onclick = () => {
          if (!state.procLogbook) state.procLogbook = {};
          const pid = btn.dataset.procLog;
          state.procLogbook[pid] = !state.procLogbook[pid];
          saveState();
          render();
        };
      });

      // Study Notes Reader controls (Text Size, Expand/Collapse All, Quick Jump)
      document.querySelectorAll('[data-reader-sz]').forEach(btn => {
        btn.onclick = () => { state.readerSize = btn.dataset.readerSz; saveState(); render(); };
      });
      document.querySelectorAll('[data-expand-note]').forEach(btn => {
        btn.onclick = () => {
          const box = document.getElementById('note-body-' + btn.dataset.expandNote);
          if (box) box.querySelectorAll('details').forEach(d => d.open = true);
        };
      });
      document.querySelectorAll('[data-collapse-note]').forEach(btn => {
        btn.onclick = () => {
          const box = document.getElementById('note-body-' + btn.dataset.collapseNote);
          if (box) box.querySelectorAll('details').forEach(d => d.open = false);
        };
      });
      document.querySelectorAll('[data-jump-page]').forEach(btn => {
        btn.onclick = () => {
          const target = document.getElementById(btn.dataset.jumpPage);
          if (target) {
            target.open = true;
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        };
      });

      // Zoomable scan modal triggers
      document.querySelectorAll('[data-zoom-img]').forEach(el => {
        el.onclick = () => openImageModal(el.dataset.zoomImg, el.dataset.zoomCap || 'Clinical Scan');
      });

            // Study Library selector
      const libSel = document.getElementById('libSpecSelect');
      if (libSel) libSel.onchange = (e) => { activeSpecId = e.target.value; recordRecent(activeSpecId, specName(activeSpecId)); render(); };

      // MCQ Bank filters
      const bSearch = document.getElementById('bankSearch');
      if (bSearch) bSearch.oninput = (e) => { activeBankFilters.exactId = null; activeBankFilters.query = e.target.value; activeBankFilters.page = 1; render(); document.getElementById('bankSearch').focus(); };
      const bSpec = document.getElementById('bankSpec');
      if (bSpec) bSpec.onchange = (e) => { activeBankFilters.exactId = null; activeBankFilters.spec = e.target.value; activeBankFilters.subspec = 'all'; activeBankFilters.page = 1; render(); };
      const bSub = document.getElementById('bankSubspec');
      if (bSub) bSub.onchange = (e) => { activeBankFilters.subspec = e.target.value; activeBankFilters.page = 1; render(); };
      const bMode = document.getElementById('bankMode');
      if (bMode) bMode.onchange = (e) => { activeBankFilters.exactId = null; activeBankFilters.mode = e.target.value; activeBankFilters.page = 1; render(); };
      const bClr = document.getElementById('bankClearBtn');
      if (bClr) bClr.onclick = () => { activeBankFilters = { spec: 'all', subspec: 'all', section: 'all', mode: 'all', tier: 'all', query: '', exactId: null, page: 1 }; render(); };
      const bPrev = document.getElementById('bankPrev');
      if (bPrev) bPrev.onclick = () => { activeBankFilters.page = Math.max(1, activeBankFilters.page - 1); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
      const bNext = document.getElementById('bankNext');
      if (bNext) bNext.onclick = () => { activeBankFilters.page++; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };

      // MCQ Option selection (Bank, Quiz, Exam)
      document.querySelectorAll('[data-q-select]').forEach(btn => {
        btn.onclick = () => {
          const mode = btn.dataset.qSelect;
          const qid = btn.dataset.qid;
          const optKey = btn.dataset.optkey;
          if (mode === 'exam_locked') return;
          const q = DB.questions.find(x => x.id === qid);
          if (!q) return;

          if (mode === 'bank') {
            const isCorrect = optKey === q.correct_key;
            const prev = state.attempts[qid] || { attemptsCount: 0, wrongCount: 0 };
            state.attempts[qid] = {
              selected: optKey,
              correct: isCorrect,
              attemptsCount: prev.attemptsCount + 1,
              wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
              lastAt: Date.now()
            };
            recordRecent(q.specialty_id, specName(q.specialty_id) + ' MCQs');
            saveState();
            render();
          } else if (mode === 'quiz' && activeQuiz) {
            if (activeQuiz.answers[qid]) return;
            activeQuiz.answers[qid] = optKey;
            const isCorrect = optKey === q.correct_key;
            const prev = state.attempts[qid] || { attemptsCount: 0, wrongCount: 0 };
            state.attempts[qid] = {
              selected: optKey,
              correct: isCorrect,
              attemptsCount: prev.attemptsCount + 1,
              wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
              lastAt: Date.now()
            };
            saveState();
            render();
          } else if (mode === 'exam' && activeExam && !activeExam.submitted) {
            activeExam.answers[qid] = optKey;
            render();
          }
        };
      });

      // Personal Note Save buttons
      document.querySelectorAll('[data-save-note]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.dataset.saveNote;
          const inp = document.querySelector(`[data-note-input="${id}"]`);
          if (inp) window.HUB.savePersonalNote(id, inp.value);
        };
      });

      // Quiz controls
      const startTopic = document.getElementById('startTopicQuizBtn');
      if (startTopic) startTopic.onclick = () => window.HUB.startQuiz('random20', document.getElementById('quizTopicSelect').value);
      const qExit = document.getElementById('quizExitBtn');
      if (qExit) qExit.onclick = () => { activeQuiz = null; render(); };
      const qPrev = document.getElementById('quizPrevBtn');
      if (qPrev) qPrev.onclick = () => { activeQuiz.idx = Math.max(0, activeQuiz.idx - 1); render(); };
      const qNext = document.getElementById('quizNextBtn');
      if (qNext) qNext.onclick = () => { activeQuiz.idx = Math.min(activeQuiz.questions.length - 1, activeQuiz.idx + 1); render(); };
      const qFin = document.getElementById('quizFinishBtn');
      if (qFin) qFin.onclick = () => {
        const c = activeQuiz.questions.filter(x => activeQuiz.answers[x.id] === x.correct_key).length;
        showToast(`Quiz complete: ${c}/${activeQuiz.questions.length} (${Math.round((c / activeQuiz.questions.length) * 100)}%)`);
        activeQuiz = null;
        render();
      };

      // Mock Exam controls
      const launchExam = document.getElementById('launchExamBtn');
      if (launchExam) launchExam.onclick = () => window.HUB.startMockExam(document.getElementById('examScopeSelect').value, parseInt(document.getElementById('examMinsSelect').value, 10));
      const ePrev = document.getElementById('examPrevBtn');
      if (ePrev) ePrev.onclick = () => { activeExam.idx = Math.max(0, activeExam.idx - 1); render(); };
      const eNext = document.getElementById('examNextBtn');
      if (eNext) eNext.onclick = () => { activeExam.idx = Math.min(activeExam.questions.length - 1, activeExam.idx + 1); render(); };
      const eFlag = document.getElementById('examFlagBtn');
      if (eFlag) eFlag.onclick = () => {
        const q = activeExam.questions[activeExam.idx];
        activeExam.flagged[q.id] = !activeExam.flagged[q.id];
        render();
      };
      document.querySelectorAll('[data-exam-jump]').forEach(btn => {
        btn.onclick = () => { activeExam.idx = parseInt(btn.dataset.examJump, 10); render(); };
      });
      document.querySelectorAll('[data-exam-rev]').forEach(btn => {
        btn.onclick = () => { activeExam.reviewFilter = btn.dataset.examRev; render(); };
      });
      const eReset = document.getElementById('examResetBtn');
      if (eReset) eReset.onclick = () => { activeExam = null; render(); };

      // Flashcards controls
      const fcDeck = document.getElementById('fcDeckSelect');
      if (fcDeck) fcDeck.onchange = (e) => { activeFc.deckSpec = e.target.value; activeFc.idx = 0; activeFc.flipped = false; render(); };
      const fcFilt = document.getElementById('fcFilterSelect');
      if (fcFilt) fcFilt.onchange = (e) => { activeFc.filter = e.target.value; activeFc.idx = 0; activeFc.flipped = false; render(); };
      const fcFlip = document.getElementById('fcFlipBtn');
      if (fcFlip) fcFlip.onclick = () => { activeFc.flipped = true; render(); };
      document.querySelectorAll('[data-fc-rate]').forEach(btn => {
        btn.onclick = () => {
          const rating = parseInt(btn.dataset.fcRate, 10);
          const card = activeFc.queue[activeFc.idx];
          if (!card) return;
          const prev = state.srs[card.id] || { interval: 0, ease: 2.5, reps: 0 };
          let interval = 1, ease = prev.ease || 2.5, reps = prev.reps || 0, status = 'known';
          const baseInt = Math.max(1, prev.interval || 1);
          if (rating === 1) { interval = 0; reps = 0; ease = Math.max(1.3, +(ease - 0.2).toFixed(2)); status = 'revise'; }
          else if (rating === 2) { interval = reps === 0 ? 1 : Math.max(1, Math.round(baseInt * 1.2)); reps++; ease = Math.max(1.3, +(ease - 0.15).toFixed(2)); status = 'revise'; }
          else if (rating === 3) { interval = reps === 0 ? 1 : (reps === 1 ? 6 : Math.round(baseInt * ease)); reps++; status = 'known'; }
          else { interval = reps === 0 ? 4 : Math.round(baseInt * ease * 1.3); reps++; ease = +(ease + 0.15).toFixed(2); status = 'known'; }
          state.srs[card.id] = { interval, ease, reps, status, dueAt: Date.now() + interval * 86400000 };
          saveState();
          activeFc.flipped = false;
          if (activeFc.filter === 'all') activeFc.idx = (activeFc.idx + 1) % Math.max(1, activeFc.queue.length);
          render();
        };
      });

      // Clinical Cases controls
      document.querySelectorAll('[data-case-pick]').forEach(btn => {
        btn.onclick = () => { activeCase = { caseId: btn.dataset.casePick, stageIdx: 0, chosen: {} }; render(); };
      });
      document.querySelectorAll('[data-case-choice]').forEach(btn => {
        btn.onclick = () => {
          const [key, idxStr] = btn.dataset.caseChoice.split('|');
          activeCase.chosen[key] = parseInt(idxStr, 10);
          render();
        };
      });
      const cNext = document.getElementById('caseNextStageBtn');
      if (cNext) cNext.onclick = () => { activeCase.stageIdx++; render(); };
      const cReset = document.getElementById('caseResetBtn');
      if (cReset) cReset.onclick = () => { activeCase.stageIdx = 0; activeCase.chosen = {}; render(); };

      // OSCE controls
      document.querySelectorAll('[data-osce-pick]').forEach(btn => {
        btn.onclick = () => {
          if (activeOsce.timerHandle) clearInterval(activeOsce.timerHandle);
          const st = CURATED.osce_stations.find(x => x.id === btn.dataset.oscePick);
          activeOsce = { stationId: btn.dataset.oscePick, checked: {}, timerSec: (st ? st.duration_min : 8) * 60, timerRunning: false, timerHandle: null };
          render();
        };
      });
      document.querySelectorAll('[data-osce-chk]').forEach(chk => {
        chk.onchange = () => { activeOsce.checked[chk.dataset.osceChk] = chk.checked; render(); };
      });
      const oToggle = document.getElementById('osceTimerToggle');
      if (oToggle) oToggle.onclick = () => {
        if (activeOsce.timerRunning) {
          clearInterval(activeOsce.timerHandle);
          activeOsce.timerRunning = false;
          render();
        } else {
          activeOsce.timerRunning = true;
          activeOsce.timerHandle = setInterval(() => {
            activeOsce.timerSec = Math.max(0, activeOsce.timerSec - 1);
            const el = document.getElementById('osceTimerDisplay');
            if (el) el.textContent = formatMMSS(activeOsce.timerSec);
            if (activeOsce.timerSec <= 0) {
              clearInterval(activeOsce.timerHandle);
              activeOsce.timerRunning = false;
              showToast('OSCE station timer finished!');
              render();
            }
          }, 1000);
          render();
        }
      };
      const oReset = document.getElementById('osceTimerReset');
      if (oReset) oReset.onclick = () => {
        clearInterval(activeOsce.timerHandle);
        const st = CURATED.osce_stations.find(x => x.id === activeOsce.stationId);
        activeOsce.timerSec = (st ? st.duration_min : 8) * 60;
        activeOsce.timerRunning = false;
        render();
      };

      // Reference Library filters
      const rSearch = document.getElementById('refSearch');
      if (rSearch) rSearch.oninput = (e) => { activeRefFilter.query = e.target.value; render(); document.getElementById('refSearch').focus(); };
      const rCat = document.getElementById('refCat');
      if (rCat) rCat.onchange = (e) => { activeRefFilter.cat = e.target.value; render(); };

      // Planner Exam Date
      const dInp = document.getElementById('examDateInput');
      if (dInp) dInp.onchange = (e) => { state.examDate = e.target.value; saveState(); showToast('Exam target date saved'); render(); };

      // JSON Importer (Progress Backup OR Additional Question/Note Packs)
      const imp = document.getElementById('importJsonInput');
      if (imp) imp.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            if (parsed.state) {
              state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed.state);
              saveState();
              render();
              showToast('Progress backup restored successfully');
            } else if (Array.isArray(parsed.questions) || Array.isArray(parsed.study_notes)) {
              if (Array.isArray(parsed.questions)) {
                const existing = new Set(DB.questions.map(q => q.id));
                parsed.questions.forEach(q => { if (!existing.has(q.id)) DB.questions.push(q); });
              }
              if (Array.isArray(parsed.study_notes)) {
                const existingN = new Set(DB.study_notes.map(n => n.id));
                parsed.study_notes.forEach(n => { if (!existingN.has(n.id)) DB.study_notes.push(n); });
              }
              render();
              showToast('Study pack imported into active session!');
            } else {
              showToast('Unrecognised JSON format');
            }
          } catch (err) {
            showToast('Failed to parse JSON file');
          }
        };
        reader.readAsText(file);
      };
    }

    // Initial boot

    (function syncDynamicHeaderStats() {
      const c = getHubCounts();
      const el = document.getElementById('sidebarDbStat');
      if (el) el.textContent = `${c.mcqs.toLocaleString()} MCQs • ${c.cases} Cases`;
    })();

    // Hash-based SPA routing bootstrap
    function routeFromHash() {
      const raw = (window.location.hash || '').replace(/^#/, '').trim();
      if (!raw) return false;
      if (raw.startsWith('module/')) {
        const slug = raw.slice('module/'.length);
        if (DB.specialties.some(s => s.id === slug)) {
          activeSpecId = slug;
          navigate('library', { skipHash: true });
          return true;
        }
      }
      const validViews = new Set([
        'dashboard', 'lets-study', 'bedside-manual', 'nelson-7e', 'library', 'mcq-bank', 'quizzes', 'mock-exam',
        'flashcards', 'high-yield', 'cases', 'osce', 'clinical-skills', 'neonatal', 'bedside-scores', 'biostats-ebm', 'wits-mmed',
        'ecg', 'neonatal-imaging', 'procedures', 'reference', 'tracker', 'planner',
        'exam-lab', 'ai-tutor', 'specialists', 'ddx-framework', 'toolkit', 'bookmarks', 'account', 'paed-protocols', 'sound-lab', 'safety-triage', 'iv-clash-guard', 'trajectory-engine', 'growth-detective', 'tb-hiv-corner', 'palf-guide', 'specialty-emergencies', 'realtime-pt', 'ventilators', 'crash-card', 'tox-blood', 'abx-stewardship', 'fluids-dka', 'neonatal-workbench', 'growth-bp', 'road-to-health', 'hiv-tb', 'dosing-calculator', 'apls', 'blood-gas', 'stg-eml', 'chbah-2024', 'scanner'
      ]);
      const target = raw === 'ecg-mastery' ? 'ecg' : raw;
      if (validViews.has(target)) {
        navigate(target, { skipHash: true });
        return true;
      }
      return false;
    }
    window.addEventListener('hashchange', () => { routeFromHash(); });
    if (!routeFromHash()) {
      render();
    }

    // Service Worker registration (relative ./sw.js works under /curly-enigma/ and /)
    if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js?v=30.3', { updateViaCache: 'none' })
          .then((reg) => {
            try { reg.update(); } catch (e) {}
            reg.addEventListener('updatefound', () => {
              const nw = reg.installing;
              if (!nw) return;
              nw.addEventListener('statechange', () => {
                if (nw.state === 'installed' && navigator.serviceWorker.controller) {
                  const banner = document.getElementById('swUpdateBanner');
                  if (banner) banner.classList.remove('hidden');
                }
              });
            });
          })
          .catch(() => {});
      });
      let swReloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!swReloaded) { swReloaded = true; window.location.reload(); }
      });
    }

  })();
