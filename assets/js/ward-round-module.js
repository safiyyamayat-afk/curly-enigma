/* Mayat Study Hub — At Work: Start Ward Rounds (Popup Fast-Entry -> First Priority Patient -> Full Workup & Draft Note) */
(function (global) {
  'use strict';

  const STORAGE_BASE = 'mayat_hub_ward_rounds_v1';
  const DEFAULT_BED_COUNT = 20;
  const POPUP_HOST_ID = 'wr-fast-entry-modal-host';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getData() {
    return global.HUB_ROUNDING_CONDITIONS || {
      STG_META: {},
      RED_FLAG_CHIPS: [],
      CONDITIONS: [],
      GENERAL_ABCDE_TEMPLATE: {
        id: 'general-abcde',
        name: 'General Paediatric Review (ABCDE)',
        baselineTier: 'AMBER',
        baselineRank: 55,
        baselineReason: 'Custom working diagnosis — assess & confirm acuity so it is not missed.',
        whatMattersToday: { mainProblem: '', severityIndicators: '', activeRisks: '', improvementVsDeterioration: '' },
        checklist: [],
        investigations: { indicated: [], avoidRoutine: [] },
        escalationTriggers: [],
        dischargeCriteria: [],
        managementConsiderations: [],
        references: [],
        linkedTools: []
      },
      matchCondition: function () { return null; }
    };
  }

  function validateWeight(rawVal) {
    const trimmed = String(rawVal == null ? '' : rawVal).trim();
    if (!trimmed) return { empty: true, valid: false, weightKg: null, error: '' };
    if (global.HUB_CALC && typeof global.HUB_CALC.requireWeight === 'function') {
      const res = global.HUB_CALC.requireWeight(trimmed, 0.4, 130);
      return { empty: false, valid: !!res.valid, weightKg: res.valid ? res.weightKg : null, error: res.error || '' };
    }
    const n = Number(trimmed);
    if (!Number.isFinite(n) || n < 0.4 || n > 130) {
      return { empty: false, valid: false, weightKg: null, error: 'Weight must be between 0.4 and 130 kg.' };
    }
    return { empty: false, valid: true, weightKg: n, error: '' };
  }

  function storageKey() {
    const pid = (global.WARD_BEDS_MODULE && typeof global.WARD_BEDS_MODULE.getProfileId === 'function')
      ? global.WARD_BEDS_MODULE.getProfileId()
      : 'default';
    return STORAGE_BASE + '_' + pid;
  }

  function createEmptyBed(num) {
    return {
      id: 'wr_bed_' + num + '_' + Math.random().toString(36).slice(2, 7),
      bedNumber: num,
      bedLabel: 'Bed ' + num,
      diagnosis: '',
      acuity: '', // '', 'UNSTABLE', 'CONCERNING', 'STABLE'
      redFlags: [],
      age: '',
      ageUnit: 'm',
      weightKg: '',
      detailsOpen: false,
      details: {
        background: '',
        obs: '',
        respSupport: '',
        feedingHydration: '',
        results: '',
        overnightEvents: '',
        outstandingTasks: '',
        seniorReview: false
      },
      reviewed: false,
      reviewedAt: '',
      manualOverrideReason: '',
      checklistChecked: {},
      management: {
        problemList: '',
        status: '',
        ixReview: '',
        plan: '',
        monitoring: '',
        tasks: '',
        escalation: '',
        reviewTimeframe: '',
        dischargePlan: ''
      },
      draftNote: '',
      draftNoteCustom: false
    };
  }

  function createInitialState() {
    const beds = [];
    for (let i = 1; i <= DEFAULT_BED_COUNT; i++) {
      beds.push(createEmptyBed(i));
    }
    return {
      version: 2,
      stage: 'entry', // 'entry' | 'card' | 'management' | 'prioritised'
      activeBedId: null,
      showQueuePanel: false,
      prioritisedOrder: [],
      beds: beds,
      updatedAt: new Date().toISOString()
    };
  }

  let _stateCache = null;

  function loadState() {
    if (_stateCache) return _stateCache;
    try {
      const raw = global.localStorage && global.localStorage.getItem(storageKey());
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.beds) && parsed.beds.length > 0) {
          _stateCache = parsed;
          return _stateCache;
        }
      }
    } catch (_) {}
    _stateCache = createInitialState();
    return _stateCache;
  }

  function saveState(state) {
    _stateCache = state;
    state.updatedAt = new Date().toISOString();
    try {
      if (global.localStorage) {
        global.localStorage.setItem(storageKey(), JSON.stringify(state));
      }
    } catch (_) {}
  }

  function isBedOccupied(bed) {
    if (!bed) return false;
    if (String(bed.diagnosis || '').trim()) return true;
    if (String(bed.acuity || '').trim()) return true;
    if (Array.isArray(bed.redFlags) && bed.redFlags.length > 0) return true;
    if (String(bed.weightKg || '').trim() || String(bed.age || '').trim()) return true;
    const d = bed.details || {};
    return Boolean(
      String(d.background || '').trim() ||
      String(d.obs || '').trim() ||
      String(d.respSupport || '').trim() ||
      String(d.feedingHydration || '').trim() ||
      String(d.results || '').trim() ||
      String(d.overnightEvents || '').trim() ||
      String(d.outstandingTasks || '').trim() ||
      d.seniorReview
    );
  }

  function resolveConditionProfile(diagnosisText) {
    const data = getData();
    const fallback = data.GENERAL_ABCDE_TEMPLATE;
    const matched = typeof data.matchCondition === 'function' ? data.matchCondition(diagnosisText) : null;
    if (matched && (!fallback || matched.id !== fallback.id)) {
      return { profile: matched, isCustom: false };
    }
    return { profile: fallback, isCustom: true };
  }

  function getRedFlagLabel(chipId) {
    const chips = getData().RED_FLAG_CHIPS || [];
    const found = chips.find(c => c.id === chipId);
    return found ? found.label : chipId;
  }

  /**
   * Two-Layer Smart Prioritisation Engine
   * Layer 1: Condition-based baseline priority (works with diagnosis alone)
   * Layer 2: Live clinical stability override (red flags & acuity status override baseline)
   */
  function prioritiseBeds(beds, manualOrder) {
    const occupied = (beds || []).filter(isBedOccupied);
    const orderMap = {};
    if (Array.isArray(manualOrder) && manualOrder.length > 0) {
      manualOrder.forEach((id, idx) => { orderMap[id] = idx; });
    }

    const evaluated = occupied.map((bed, originalIndex) => {
      const { profile, isCustom } = resolveConditionProfile(bed.diagnosis);
      const flags = Array.isArray(bed.redFlags) ? bed.redFlags : [];
      const acuity = String(bed.acuity || '').toUpperCase();

      // Layer 1: Baseline from condition
      let tier = profile.baselineTier || 'AMBER';
      let rankScore = typeof profile.baselineRank === 'number' ? profile.baselineRank : 55;
      let reasonSource = isCustom ? 'Custom diagnosis (default watch)' : 'Condition risk';
      let reasonText = profile.baselineReason || 'Assess & confirm clinical acuity.';
      let overriddenByLive = false;

      // Layer 2: Live Clinical Stability Override
      if (flags.length > 0) {
        tier = 'RED';
        rankScore = 1 - Math.min(flags.length, 8) * 0.05;
        overriddenByLive = true;
        const flagLabels = flags.map(getRedFlagLabel);
        reasonSource = 'Entered red flag' + (flags.length > 1 ? 's' : '');
        reasonText = 'Active red flag(s): ' + flagLabels.join(', ') + '.';
      } else if (acuity === 'UNSTABLE') {
        tier = 'RED';
        rankScore = 5;
        overriddenByLive = true;
        reasonSource = 'Entered status (Unstable)';
        reasonText = 'Marked Unstable (Red Flag) — prioritised above stable/routine beds.';
      } else if (acuity === 'CONCERNING') {
        tier = 'AMBER';
        rankScore = 35;
        overriddenByLive = true;
        reasonSource = 'Entered status (Concerning)';
        reasonText = 'Marked Concerning — high-priority watch overriding baseline.';
      } else if (acuity === 'STABLE') {
        tier = 'GREEN';
        rankScore = 85;
        overriddenByLive = true;
        reasonSource = 'Entered status (Stable)';
        reasonText = 'Marked Stable — routine review unless new concerns develop.';
      }

      const tierOrder = tier === 'RED' ? 0 : (tier === 'AMBER' ? 1 : 2);
      const hasManualPos = Object.prototype.hasOwnProperty.call(orderMap, bed.id);

      return {
        bed,
        profile,
        isCustom,
        tier,
        tierOrder,
        rankScore,
        reasonSource,
        reasonText,
        overriddenByLive,
        hasManualPos,
        manualPos: hasManualPos ? orderMap[bed.id] : 999999,
        originalIndex
      };
    });

    evaluated.sort((a, b) => {
      if (a.hasManualPos && b.hasManualPos) return a.manualPos - b.manualPos;
      if (a.tierOrder !== b.tierOrder) return a.tierOrder - b.tierOrder;
      if (a.rankScore !== b.rankScore) return a.rankScore - b.rankScore;
      return (a.bed.bedNumber || a.originalIndex) - (b.bed.bedNumber || b.originalIndex);
    });

    return evaluated;
  }

  /**
   * Zero-Invention Draft Clinical Note Generator
   * Strictly reflects entered data & checked items; every blank field outputs "NOT DOCUMENTED".
   */
  function generateDraftNote(bed, meta) {
    if (!bed) return '';
    const evaluated = meta || prioritiseBeds([bed])[0];
    const profile = evaluated ? evaluated.profile : resolveConditionProfile(bed.diagnosis).profile;
    const d = bed.details || {};
    const m = bed.management || {};
    const valOrND = (v) => {
      const t = String(v == null ? '' : v).trim();
      return t ? t : 'NOT DOCUMENTED';
    };

    const wCheck = validateWeight(bed.weightKg);
    const weightLine = wCheck.valid
      ? (wCheck.weightKg + ' kg')
      : (wCheck.empty ? 'NOT DOCUMENTED' : 'INVALID WEIGHT ENTERED (' + String(bed.weightKg).trim() + ' — verify 0.4–130 kg)');

    const ageStr = String(bed.age || '').trim() ? (String(bed.age).trim() + ' ' + (bed.ageUnit || 'm')) : 'NOT DOCUMENTED';
    const dxStr = valOrND(bed.diagnosis);
    const flags = Array.isArray(bed.redFlags) ? bed.redFlags : [];
    const flagsStr = flags.length ? flags.map(getRedFlagLabel).join('; ') : 'NOT DOCUMENTED';

    const checkedIds = bed.checklistChecked || {};
    const checkedItems = (profile.checklist || []).filter(item => !!checkedIds[item.id]);
    const checklistStr = checkedItems.length
      ? checkedItems.map(item => '  - [x] ' + item.domain + ': ' + item.label).join('\n')
      : '  NOT DOCUMENTED';

    const today = new Date().toISOString().slice(0, 10);
    const prioritySummary = evaluated
      ? (evaluated.tier + ' (' + evaluated.reasonSource + ': ' + evaluated.reasonText + ')')
      : 'NOT DOCUMENTED';

    const lines = [
      '=== DRAFT — REVIEW BEFORE FILING ===',
      'Date: ' + today + ' | ' + (bed.bedLabel || ('Bed ' + bed.bedNumber)),
      'Working Diagnosis: ' + dxStr,
      'Rounding Priority: ' + prioritySummary,
      'Age: ' + ageStr + ' | Weight: ' + weightLine,
      'Senior Review Flagged: ' + (d.seniorReview ? 'YES' : 'NO'),
      '',
      'S — SUBJECTIVE / OVERNIGHT & BACKGROUND',
      'Clinical Background / Comorbidities: ' + valOrND(d.background),
      'Overnight Events: ' + valOrND(d.overnightEvents),
      '',
      'O — OBJECTIVE & BEDSIDE REVIEW',
      'Observations & Trends: ' + valOrND(d.obs),
      'Respiratory / O2 Support: ' + valOrND(d.respSupport),
      'Feeding / Hydration / Urine Output: ' + valOrND(d.feedingHydration),
      'Investigation Results: ' + valOrND(d.results),
      'Daily Bedside Checklist Items Reviewed:',
      checklistStr,
      '',
      'A — ASSESSMENT',
      'Problem List: ' + valOrND(m.problemList || bed.diagnosis),
      'Current Clinical Status: ' + valOrND(m.status || (bed.acuity || '')),
      'Active Red Flags: ' + flagsStr,
      'Investigation Review: ' + valOrND(m.ixReview),
      '',
      'P — PLAN',
      'Management Plan: ' + valOrND(m.plan),
      'Monitoring Plan: ' + valOrND(m.monitoring),
      'Outstanding Tasks: ' + valOrND(m.tasks || d.outstandingTasks),
      'Escalation Plan: ' + valOrND(m.escalation),
      'Review Timeframe: ' + valOrND(m.reviewTimeframe),
      'Discharge Planning: ' + valOrND(m.dischargePlan),
      '===================================='
    ];
    return lines.join('\n');
  }

  function rerender() {
    if (global.HUB && typeof global.HUB.renderCurrentView === 'function') {
      global.HUB.renderCurrentView();
    }
    refreshPopupIfOpen();
  }

  function findBed(state, bedId) {
    return (state.beds || []).find(b => b.id === bedId) || null;
  }

  // ==================== POPUP MODAL (BEDS 1-20 FAST ENTRY) ====================
  function renderPopupHtml(state) {
    const data = getData();
    const occupiedCount = state.beds.filter(isBedOccupied).length;
    const savedWorkBedsCount = (global.WARD_BEDS_MODULE && typeof global.WARD_BEDS_MODULE.getBeds === 'function')
      ? global.WARD_BEDS_MODULE.getBeds().length
      : 0;

    return `
      <div id="wr-popup-backdrop" class="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4" onclick="if(event.target===this) WARD_ROUND_MODULE.closePopup()">
        <div class="w-full sm:max-w-xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 flex flex-col max-h-[92vh] overflow-hidden" onclick="event.stopPropagation()">
          <!-- Popup Header -->
          <div class="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
            <div>
              <div class="text-[10px] font-bold uppercase tracking-wider text-teal-300">@Work • Quick Ward List</div>
              <h3 class="text-lg font-extrabold tracking-tight">Start Ward Rounds (Beds 1–${state.beds.length})</h3>
              <p class="text-xs text-slate-300">Just type what's wrong in each occupied bed — we'll take you straight to the first patient to see.</p>
            </div>
            <button type="button" onclick="WARD_ROUND_MODULE.closePopup()" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-extrabold text-sm flex items-center justify-center shrink-0">✕</button>
          </div>

          <!-- Quick Toolbar -->
          <div class="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0 text-xs">
            <span id="wr-popup-count" class="font-extrabold text-teal-900">${occupiedCount} bed${occupiedCount === 1 ? '' : 's'} entered</span>
            <div class="flex items-center gap-1.5">
              ${savedWorkBedsCount > 0 ? `<button type="button" onclick="WARD_ROUND_MODULE.importFromSavedWardBeds()" class="px-2.5 py-1 rounded-lg border border-teal-300 bg-teal-50 hover:bg-teal-100 text-teal-900 font-bold">Import @Work (${savedWorkBedsCount})</button>` : ''}
              <button type="button" onclick="WARD_ROUND_MODULE.addBed()" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-bold">+ Bed ${state.beds.length + 1}</button>
              ${occupiedCount > 0 ? `<button type="button" onclick="WARD_ROUND_MODULE.endRounds()" class="px-2.5 py-1 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold">Clear All</button>` : ''}
            </div>
          </div>

          <datalist id="wr-popup-condition-datalist">
            ${(data.CONDITIONS || []).map(c => `<option value="${esc(c.name)}"></option>`).join('')}
          </datalist>

          <!-- Scrollable Beds 1-20 Simple List -->
          <div class="overflow-y-auto px-4 py-3 space-y-2 flex-1">
            ${state.beds.map((bed) => {
              const hasDx = Boolean(String(bed.diagnosis || '').trim());
              return `
                <div class="flex items-center gap-2">
                  <span class="w-16 shrink-0 px-2 py-2 rounded-xl text-center text-xs font-extrabold ${hasDx ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-600'}">${esc(bed.bedLabel)}</span>
                  <input type="text" list="wr-popup-condition-datalist" value="${esc(bed.diagnosis)}"
                    placeholder="What's wrong? (e.g., Bronchiolitis, SAM, DKA, PSBI...)"
                    oninput="WARD_ROUND_MODULE.onPopupDiagnosisInput('${esc(bed.id)}', this.value)"
                    class="flex-1 min-w-0 px-3 py-2 rounded-xl border ${hasDx ? 'border-teal-400 bg-teal-50/40' : 'border-slate-300 bg-white'} text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500" />
                  ${hasDx ? `<button type="button" onclick="WARD_ROUND_MODULE.clearBed('${esc(bed.id)}')" title="Clear bed" class="px-2 py-2 rounded-xl text-slate-400 hover:text-rose-600 text-xs font-bold">✕</button>` : ''}
                </div>
              `;
            }).join('')}
          </div>

          <!-- Sticky Start Round Footer -->
          <div class="p-4 bg-white border-t border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <button type="button" onclick="WARD_ROUND_MODULE.closePopup()" class="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold">Cancel</button>
            <button id="wr-popup-start-btn" type="button" onclick="WARD_ROUND_MODULE.startRounds()"
              class="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-extrabold shadow-md transition">
              Start Round → See First Patient (${occupiedCount})
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function openPopup() {
    if (!global.document || !global.document.body) return;
    let host = global.document.getElementById(POPUP_HOST_ID);
    if (!host) {
      host = global.document.createElement('div');
      host.id = POPUP_HOST_ID;
      global.document.body.appendChild(host);
    }
    host.innerHTML = renderPopupHtml(loadState());
  }

  function closePopup() {
    if (!global.document) return;
    const host = global.document.getElementById(POPUP_HOST_ID);
    if (host) host.innerHTML = '';
  }

  function refreshPopupIfOpen() {
    if (!global.document) return;
    const host = global.document.getElementById(POPUP_HOST_ID);
    if (host && host.innerHTML.trim()) {
      host.innerHTML = renderPopupHtml(loadState());
    }
  }

  function onPopupDiagnosisInput(bedId, value) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed.diagnosis = value;
    state.prioritisedOrder = [];
    saveState(state);
    // Update live count without losing input focus
    if (global.document) {
      const cnt = state.beds.filter(isBedOccupied).length;
      const cntEl = global.document.getElementById('wr-popup-count');
      if (cntEl) cntEl.textContent = cnt + ' bed' + (cnt === 1 ? '' : 's') + ' entered';
      const btnEl = global.document.getElementById('wr-popup-start-btn');
      if (btnEl) btnEl.textContent = 'Start Round → See First Patient (' + cnt + ')';
    }
  }

  // ==================== STATE MUTATIONS ====================
  function updateBedField(bedId, field, value) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed[field] = value;
    if (field === 'acuity' || field === 'diagnosis') {
      state.prioritisedOrder = [];
    }
    if (!bed.draftNoteCustom) {
      bed.draftNote = generateDraftNote(bed);
    }
    saveState(state);
    rerender();
  }

  function updateBedFieldSilent(bedId, field, value) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed[field] = value;
    if (!bed.draftNoteCustom) {
      bed.draftNote = generateDraftNote(bed);
    }
    saveState(state);
  }

  function updateBedDetail(bedId, key, value, shouldRender) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed.details = bed.details || {};
    bed.details[key] = value;
    if (!bed.draftNoteCustom) {
      bed.draftNote = generateDraftNote(bed);
    }
    saveState(state);
    if (shouldRender) rerender();
  }

  function updateManagementField(bedId, key, value) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed.management = bed.management || {};
    bed.management[key] = value;
    if (!bed.draftNoteCustom) {
      bed.draftNote = generateDraftNote(bed);
    }
    saveState(state);
  }

  function appendManagementConsideration(bedId, text) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed.management = bed.management || {};
    const cur = String(bed.management.plan || '').trim();
    if (!cur.includes(text)) {
      bed.management.plan = cur ? (cur + '\n• ' + text) : ('• ' + text);
    }
    if (!bed.draftNoteCustom) {
      bed.draftNote = generateDraftNote(bed);
    }
    saveState(state);
    rerender();
  }

  function toggleRedFlag(bedId, chipId) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed.redFlags = Array.isArray(bed.redFlags) ? bed.redFlags : [];
    const idx = bed.redFlags.indexOf(chipId);
    if (idx >= 0) bed.redFlags.splice(idx, 1);
    else bed.redFlags.push(chipId);
    state.prioritisedOrder = [];
    if (!bed.draftNoteCustom) {
      bed.draftNote = generateDraftNote(bed);
    }
    saveState(state);
    rerender();
  }

  function toggleDetailsDrawer(bedId) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed.detailsOpen = !bed.detailsOpen;
    saveState(state);
    rerender();
  }

  function addBed() {
    const state = loadState();
    const maxNum = state.beds.reduce((m, b) => Math.max(m, b.bedNumber || 0), 0);
    state.beds.push(createEmptyBed(maxNum + 1));
    saveState(state);
    rerender();
  }

  function removeBed(bedId) {
    const state = loadState();
    if (state.beds.length <= 1) return;
    state.beds = state.beds.filter(b => b.id !== bedId);
    state.prioritisedOrder = (state.prioritisedOrder || []).filter(id => id !== bedId);
    if (state.activeBedId === bedId) state.activeBedId = null;
    saveState(state);
    rerender();
  }

  function clearBed(bedId) {
    const state = loadState();
    const idx = state.beds.findIndex(b => b.id === bedId);
    if (idx < 0) return;
    const oldNum = state.beds[idx].bedNumber || (idx + 1);
    state.beds[idx] = createEmptyBed(oldNum);
    state.prioritisedOrder = (state.prioritisedOrder || []).filter(id => id !== bedId);
    saveState(state);
    rerender();
  }

  function movePrioritisedBed(bedId, dir) {
    const state = loadState();
    const list = prioritiseBeds(state.beds, state.prioritisedOrder);
    const ids = list.map(x => x.bed.id);
    const idx = ids.indexOf(bedId);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= ids.length) return;
    const tmp = ids[idx];
    ids[idx] = ids[target];
    ids[target] = tmp;
    state.prioritisedOrder = ids;
    saveState(state);
    rerender();
  }

  function resetPrioritisedOrder() {
    const state = loadState();
    state.prioritisedOrder = [];
    saveState(state);
    rerender();
  }

  function setManualOverrideReason(bedId, reason) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed.manualOverrideReason = reason;
    saveState(state);
  }

  function toggleReviewed(bedId) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed.reviewed = !bed.reviewed;
    bed.reviewedAt = bed.reviewed ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
    saveState(state);
    rerender();
  }

  function markReviewedAndNext(bedId) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (bed) {
      bed.reviewed = true;
      bed.reviewedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    const ranked = prioritiseBeds(state.beds, state.prioritisedOrder);
    const curIdx = ranked.findIndex(x => x.bed.id === bedId);
    // Find next unreviewed patient, or next in queue
    let nextItem = ranked.find((x, i) => i > curIdx && !x.bed.reviewed) || ranked.find(x => !x.bed.reviewed);
    if (nextItem) {
      state.activeBedId = nextItem.bed.id;
      state.stage = 'card';
    } else {
      state.stage = 'prioritised';
    }
    saveState(state);
    rerender();
    if (typeof global.scrollTo === 'function') global.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleChecklistItem(bedId, itemId) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed.checklistChecked = bed.checklistChecked || {};
    bed.checklistChecked[itemId] = !bed.checklistChecked[itemId];
    if (!bed.draftNoteCustom) {
      bed.draftNote = generateDraftNote(bed);
    }
    saveState(state);
    rerender();
  }

  function setStage(stage, bedId) {
    const state = loadState();
    state.stage = stage;
    if (bedId !== undefined) state.activeBedId = bedId;
    if (stage === 'management' && state.activeBedId) {
      const bed = findBed(state, state.activeBedId);
      if (bed && !bed.draftNoteCustom) {
        bed.draftNote = generateDraftNote(bed);
      }
    }
    saveState(state);
    rerender();
    if (typeof global.scrollTo === 'function') global.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Start Round: prioritises all entered beds and jumps STRAIGHT to Patient #1!
   */
  function startRounds() {
    const state = loadState();
    const ranked = prioritiseBeds(state.beds, state.prioritisedOrder);
    if (!ranked.length) {
      if (typeof global.alert === 'function') {
        global.alert("Enter what's wrong in at least one bed (e.g., Bed 1: Bronchiolitis) before starting the round.");
      }
      return;
    }
    const firstPatient = ranked.find(x => !x.bed.reviewed) || ranked[0];
    state.activeBedId = firstPatient.bed.id;
    state.stage = 'card';
    saveState(state);
    closePopup();
    if (global.HUB && typeof global.HUB.navigate === 'function') {
      global.HUB.navigate('ward-rounds');
    } else {
      rerender();
    }
    if (typeof global.scrollTo === 'function') global.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function endRounds(skipConfirm) {
    if (!skipConfirm && typeof global.confirm === 'function') {
      if (!global.confirm('End Rounds and clear all beds from this session?')) return;
    }
    const fresh = createInitialState();
    saveState(fresh);
    rerender();
  }

  function importFromSavedWardBeds() {
    if (!global.WARD_BEDS_MODULE || typeof global.WARD_BEDS_MODULE.getBeds !== 'function') return;
    const saved = global.WARD_BEDS_MODULE.getBeds();
    if (!saved || !saved.length) {
      if (typeof global.alert === 'function') global.alert('No saved beds found in @Work Persistent Ward Bed List.');
      return;
    }
    const state = loadState();
    saved.forEach((sb, i) => {
      while (state.beds.length <= i) state.beds.push(createEmptyBed(state.beds.length + 1));
      const target = state.beds[i];
      target.bedLabel = sb.bed || target.bedLabel;
      target.diagnosis = sb.dx || target.diagnosis;
      if (sb.weightKg) target.weightKg = String(sb.weightKg);
      if (sb.ageVal) {
        target.age = String(sb.ageVal);
        const rawUnit = String(sb.ageUnit || '').trim().toLowerCase();
        target.ageUnit = (rawUnit === 'years' || rawUnit === 'yrs' || rawUnit === 'y') ? 'y'
          : (rawUnit === 'months' || rawUnit === 'mos' || rawUnit === 'm') ? 'm'
          : (rawUnit === 'weeks' || rawUnit === 'wks' || rawUnit === 'w') ? 'w'
          : 'd';
      }
      if (sb.notes) target.details.background = sb.notes;
    });
    saveState(state);
    rerender();
  }

  function updateDraftNote(bedId, text) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed.draftNote = text;
    bed.draftNoteCustom = true;
    saveState(state);
  }

  function regenerateDraftNote(bedId) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed.draftNoteCustom = false;
    bed.draftNote = generateDraftNote(bed);
    saveState(state);
    rerender();
  }

  function copyDraftNote(bedId) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    const text = bed.draftNote || generateDraftNote(bed);
    if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === 'function') {
      global.navigator.clipboard.writeText(text).then(() => {
        const el = global.document && global.document.getElementById('wr-copy-status');
        if (el) {
          el.textContent = 'Copied plain text!';
          setTimeout(() => { el.textContent = ''; }, 2500);
        }
      }).catch(() => {
        if (typeof global.alert === 'function') global.alert('Copy failed — please select and copy the text box manually.');
      });
    }
  }

  /**
   * Contextual Hub Calculator Launcher
   * Strictly enforces HUB_CALC.requireWeight(0.4–130 kg): ONLY passes weight if valid.
   */
  function openLinkedTool(bedId, view, tab) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (bed) {
      const wCheck = validateWeight(bed.weightKg);
      if (wCheck.valid && global.PATIENT_CTX && typeof global.PATIENT_CTX.set === 'function') {
        const patch = { weightKg: wCheck.weightKg };
        const ageNum = Number(bed.age);
        if (String(bed.age || '').trim() && Number.isFinite(ageNum) && ageNum >= 0) {
          const unitMap = { d: 'days', w: 'wks', m: 'mos', y: 'yrs' };
          patch.ageVal = ageNum;
          patch.ageUnit = unitMap[bed.ageUnit] || 'mos';
        }
        global.PATIENT_CTX.set(patch);
      }
    }
    if (global.HUB && typeof global.HUB.navigate === 'function') {
      global.HUB.navigate(view);
      if (tab) {
        setTimeout(() => {
          if (view === 'fluids-dka' && global.FLUIDS_DKA_MODULE && typeof global.FLUIDS_DKA_MODULE.setTab === 'function') global.FLUIDS_DKA_MODULE.setTab(tab);
          if (view === 'crash-card' && global.CRASH_CARD_MODULE && typeof global.CRASH_CARD_MODULE.setTab === 'function') global.CRASH_CARD_MODULE.setTab(tab);
          if (view === 'paed-protocols' && global.PAED_PROTOCOLS_MODULE && typeof global.PAED_PROTOCOLS_MODULE.setTab === 'function') global.PAED_PROTOCOLS_MODULE.setTab(tab);
          if (view === 'neonatal-workbench' && global.NEONATAL_MODULE && typeof global.NEONATAL_MODULE.setTab === 'function') global.NEONATAL_MODULE.setTab(tab);
          if (view === 'bedside-scores' && global.BEDSIDE_SCORES_MODULE && typeof global.BEDSIDE_SCORES_MODULE.setTab === 'function') global.BEDSIDE_SCORES_MODULE.setTab(tab);
          if (view === 'growth-bp' && global.GROWTH_BP_MODULE && typeof global.GROWTH_BP_MODULE.setTab === 'function') global.GROWTH_BP_MODULE.setTab(tab);
          if (view === 'sound-lab' && global.SOUND_LAB_MODULE && typeof global.SOUND_LAB_MODULE.setTab === 'function') global.SOUND_LAB_MODULE.setTab(tab);
        }, 60);
      }
    }
  }

  // ==================== RENDERING HELPERS ====================
  function tierClasses(tier) {
    if (tier === 'RED') {
      return {
        badge: 'bg-rose-600 text-white border-rose-700',
        soft: 'bg-rose-50 border-rose-300 text-rose-900',
        border: 'border-l-4 border-l-rose-600 border-rose-200 bg-rose-50/30',
        dot: 'bg-rose-600',
        label: 'RED • SEE FIRST'
      };
    }
    if (tier === 'AMBER') {
      return {
        badge: 'bg-amber-500 text-slate-950 border-amber-600',
        soft: 'bg-amber-50 border-amber-300 text-amber-950',
        border: 'border-l-4 border-l-amber-500 border-amber-200 bg-amber-50/25',
        dot: 'bg-amber-500',
        label: 'AMBER • HIGH WATCH'
      };
    }
    return {
      badge: 'bg-emerald-600 text-white border-emerald-700',
      soft: 'bg-emerald-50 border-emerald-300 text-emerald-950',
      border: 'border-l-4 border-l-emerald-600 border-emerald-200 bg-emerald-50/20',
      dot: 'bg-emerald-600',
      label: 'GREEN • ROUTINE'
    };
  }

  function renderQueueStrip(state, ranked) {
    if (!ranked.length) return '';
    const reviewedCount = ranked.filter(x => x.bed.reviewed).length;
    return `
      <div class="bg-white border border-slate-200 rounded-2xl p-3 shadow-sm space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="font-extrabold text-slate-800">
            Round Queue (${reviewedCount}/${ranked.length} Reviewed)
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" onclick="WARD_ROUND_MODULE.openPopup()" class="px-2.5 py-1 rounded-lg border border-teal-300 bg-teal-50 hover:bg-teal-100 text-teal-900 font-bold">+ Edit Beds 1–20</button>
            <button type="button" onclick="WARD_ROUND_MODULE.setStage('prioritised')" class="px-2.5 py-1 rounded-lg border ${state.stage === 'prioritised' ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'} font-bold">Full Round Order</button>
          </div>
        </div>
        <div class="flex items-center gap-1.5 overflow-x-auto pb-1">
          ${ranked.map((item, idx) => {
            const isAct = state.activeBedId === item.bed.id && (state.stage === 'card' || state.stage === 'management');
            const tc = tierClasses(item.tier);
            return `
              <button type="button" onclick="WARD_ROUND_MODULE.setStage('card', '${esc(item.bed.id)}')"
                class="shrink-0 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 ${isAct ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : (item.bed.reviewed ? 'bg-emerald-50 border-emerald-300 text-emerald-900 opacity-80' : 'bg-slate-50 hover:bg-teal-50 border-slate-200 text-slate-800')}">
                <span class="w-2 h-2 rounded-full ${tc.dot}"></span>
                <span>#${idx + 1} ${esc(item.bed.bedLabel)}</span>
                <span class="opacity-75 max-w-[95px] truncate">${esc(item.bed.diagnosis)}</span>
                ${item.bed.reviewed ? '<span class="text-emerald-600 font-extrabold">✓</span>' : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // ==================== EMPTY LAUNCH VIEW (WHEN NO BEDS ENTERED YET) ====================
  function renderEmptyLaunch(state) {
    return `
      <div class="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 text-center shadow-sm space-y-4">
        <div class="w-14 h-14 mx-auto rounded-2xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center text-2xl font-extrabold">1–20</div>
        <div class="space-y-1 max-w-md mx-auto">
          <h3 class="text-lg font-extrabold text-slate-900">No Ward Round Started Yet</h3>
          <p class="text-xs text-slate-600">Open the quick Beds 1–20 popup, type what's wrong for each occupied bed, and tap <strong>Start Round</strong> — we'll jump straight to the sickest patient first and do their full bedside workup from there.</p>
        </div>
        <button type="button" onclick="WARD_ROUND_MODULE.openPopup()" class="px-5 py-3 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-extrabold shadow-md">
          Open Beds 1–20 Popup →
        </button>
      </div>
    `;
  }

  // ==================== FULL ROUND ORDER DASHBOARD (OPTIONAL OVERVIEW) ====================
  function renderPrioritisedList(state, ranked) {
    const total = ranked.length;
    const redCount = ranked.filter(x => x.tier === 'RED').length;
    const amberCount = ranked.filter(x => x.tier === 'AMBER').length;
    const greenCount = ranked.filter(x => x.tier === 'GREEN').length;
    const reviewedCount = ranked.filter(x => x.bed.reviewed).length;
    const seniorCount = ranked.filter(x => x.bed.details && x.bed.details.seniorReview).length;

    return `
      <div class="space-y-4">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div class="bg-white border border-slate-200 rounded-2xl p-3 text-center shadow-sm">
            <div class="text-[10px] font-bold uppercase text-slate-500">Occupied Beds</div>
            <div class="text-xl font-extrabold text-slate-900">${total}</div>
          </div>
          <div class="bg-rose-50 border border-rose-200 rounded-2xl p-3 text-center shadow-sm">
            <div class="text-[10px] font-bold uppercase text-rose-700">RED / AMBER / GREEN</div>
            <div class="text-base font-extrabold mt-0.5"><span class="text-rose-700">${redCount}</span> / <span class="text-amber-700">${amberCount}</span> / <span class="text-emerald-700">${greenCount}</span></div>
          </div>
          <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-center shadow-sm">
            <div class="text-[10px] font-bold uppercase text-emerald-700">Reviewed</div>
            <div class="text-xl font-extrabold text-emerald-800">${reviewedCount} / ${total}</div>
          </div>
          <div class="bg-purple-50 border border-purple-200 rounded-2xl p-3 text-center shadow-sm">
            <div class="text-[10px] font-bold uppercase text-purple-700">Senior Review</div>
            <div class="text-xl font-extrabold text-purple-900">${seniorCount}</div>
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">Prioritised Round Order</h3>
              <p class="text-xs text-slate-600">Tap any bed to do its full workup, or use ↑ / ↓ for clinician override.</p>
            </div>
            ${state.prioritisedOrder && state.prioritisedOrder.length ? `<button type="button" onclick="WARD_ROUND_MODULE.resetPrioritisedOrder()" class="px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-xs font-bold">Reset Auto Order</button>` : ''}
          </div>
          <div class="space-y-2.5">
            ${ranked.map((item, idx) => {
              const b = item.bed;
              const tc = tierClasses(item.tier);
              const wCheck = validateWeight(b.weightKg);
              const obsText = String((b.details && b.details.obs) || '').trim();
              return `
                <div class="rounded-2xl border ${tc.border} p-3.5 space-y-2 ${b.reviewed ? 'opacity-75' : ''}">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="space-y-0.5">
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="px-2 py-0.5 rounded-md bg-slate-900 text-white text-xs font-extrabold">#${idx + 1}</span>
                        <span class="font-extrabold text-sm text-slate-900">${esc(b.bedLabel)}</span>
                        <span class="px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${tc.badge}">${tc.label}</span>
                        ${b.reviewed ? '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">✓ REVIEWED</span>' : ''}
                      </div>
                      <div class="text-sm font-extrabold text-slate-900">${esc(b.diagnosis)}</div>
                      <div class="text-[11px] text-slate-600">
                        Age: <strong>${String(b.age || '').trim() ? esc(b.age + ' ' + b.ageUnit) : 'NOT ENTERED'}</strong> •
                        Wt: <strong>${wCheck.valid ? esc(wCheck.weightKg + ' kg') : 'NOT ENTERED'}</strong> •
                        Obs: <strong>${obsText ? esc(obsText) : 'NOT ENTERED'}</strong>
                      </div>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <button type="button" onclick="WARD_ROUND_MODULE.movePrioritisedBed('${esc(b.id)}', -1)" class="px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold">↑</button>
                      <button type="button" onclick="WARD_ROUND_MODULE.movePrioritisedBed('${esc(b.id)}', 1)" class="px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold">↓</button>
                      <button type="button" onclick="WARD_ROUND_MODULE.setStage('card', '${esc(b.id)}')" class="px-3.5 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold">Workup →</button>
                    </div>
                  </div>
                  <div class="text-[11px] px-2.5 py-1.5 rounded-xl border ${tc.soft}">
                    <strong>Why (${esc(item.reasonSource)}):</strong> ${esc(item.reasonText)}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // ==================== PATIENT WORKUP CARD (AGE, WEIGHT, RED FLAGS + CONDITION CHECKLIST) ====================
  function renderPatientWorkup(state, ranked) {
    const idx = ranked.findIndex(x => x.bed.id === state.activeBedId);
    const currentItem = idx >= 0 ? ranked[idx] : ranked[0];
    if (!currentItem) return renderEmptyLaunch(state);

    const bed = currentItem.bed;
    const p = currentItem.profile;
    const tc = tierClasses(currentItem.tier);
    const data = getData();
    const wCheck = validateWeight(bed.weightKg);
    const flags = Array.isArray(bed.redFlags) ? bed.redFlags : [];
    const d = bed.details || {};
    const checkedMap = bed.checklistChecked || {};
    const checkedCount = (p.checklist || []).filter(c => !!checkedMap[c.id]).length;
    const nextItem = ranked[idx + 1] || null;

    return `
      <div class="space-y-4">
        <!-- Patient Banner + Sub-Tabs (Workup vs Management & Note) -->
        <div class="bg-white border ${tc.border} rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-1 rounded-xl bg-slate-900 text-white text-xs font-extrabold">See #${idx + 1} of ${ranked.length} • ${esc(bed.bedLabel)}</span>
                <span class="px-2.5 py-1 rounded-full border text-[11px] font-extrabold ${tc.badge}">${tc.label}</span>
                ${currentItem.isCustom ? '<span class="px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 text-[10px] font-bold">General ABCDE Template</span>' : ''}
              </div>
              <h3 class="text-lg font-extrabold text-slate-900">${esc(bed.diagnosis || p.name)}</h3>
              <div class="text-xs px-2.5 py-1.5 rounded-xl border ${tc.soft} inline-block">
                <strong>Why first (${esc(currentItem.reasonSource)}):</strong> ${esc(currentItem.reasonText)}
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" onclick="WARD_ROUND_MODULE.setStage('card', '${esc(bed.id)}')" class="px-3 py-2 rounded-xl text-xs font-extrabold bg-teal-700 text-white shadow-sm">1. Bedside Workup</button>
              <button type="button" onclick="WARD_ROUND_MODULE.setStage('management', '${esc(bed.id)}')" class="px-3 py-2 rounded-xl text-xs font-extrabold border border-teal-300 bg-teal-50 hover:bg-teal-100 text-teal-900">2. Management &amp; Note →</button>
            </div>
          </div>

          <!-- BEDSIDE INTAKE: AGE, WEIGHT, ACUITY, RED FLAGS & DETAILS RIGHT HERE -->
          <div class="pt-3 border-t border-slate-200 space-y-3">
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">Bedside Patient Workup Details (Enter at Bedside)</div>
            <div class="grid grid-cols-2 sm:grid-cols-12 gap-2.5">
              <div class="col-span-2 sm:col-span-4">
                <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Working Diagnosis</label>
                <input type="text" value="${esc(bed.diagnosis)}"
                  onchange="WARD_ROUND_MODULE.updateBedField('${esc(bed.id)}', 'diagnosis', this.value)"
                  class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-900" />
              </div>
              <div class="col-span-1 sm:col-span-3">
                <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Age</label>
                <div class="flex gap-1">
                  <input type="text" inputmode="decimal" value="${esc(bed.age)}" placeholder="e.g. 8"
                    oninput="WARD_ROUND_MODULE.updateBedFieldSilent('${esc(bed.id)}', 'age', this.value)"
                    class="w-full min-w-0 px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold" />
                  <select onchange="WARD_ROUND_MODULE.updateBedFieldSilent('${esc(bed.id)}', 'ageUnit', this.value)"
                    class="px-2 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold">
                    <option value="d" ${bed.ageUnit === 'd' ? 'selected' : ''}>d</option>
                    <option value="w" ${bed.ageUnit === 'w' ? 'selected' : ''}>w</option>
                    <option value="m" ${bed.ageUnit === 'm' ? 'selected' : ''}>m</option>
                    <option value="y" ${bed.ageUnit === 'y' ? 'selected' : ''}>y</option>
                  </select>
                </div>
              </div>
              <div class="col-span-1 sm:col-span-2">
                <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Weight (kg)</label>
                <input type="text" inputmode="decimal" value="${esc(bed.weightKg)}" placeholder="0.4–130"
                  oninput="WARD_ROUND_MODULE.updateBedFieldSilent('${esc(bed.id)}', 'weightKg', this.value)"
                  onchange="WARD_ROUND_MODULE.updateBedField('${esc(bed.id)}', 'weightKg', this.value)"
                  class="w-full px-2.5 py-2 rounded-xl border ${(!wCheck.empty && !wCheck.valid) ? 'border-rose-500 bg-rose-50 text-rose-900' : 'border-slate-300 bg-white'} text-xs font-semibold" />
                ${(!wCheck.empty && !wCheck.valid) ? `<div class="text-[10px] font-bold text-rose-700 mt-0.5">${esc(wCheck.error)}</div>` : ''}
              </div>
              <div class="col-span-2 sm:col-span-3">
                <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Acuity Status</label>
                <select onchange="WARD_ROUND_MODULE.updateBedField('${esc(bed.id)}', 'acuity', this.value)"
                  class="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-800">
                  <option value="" ${!bed.acuity ? 'selected' : ''}>Auto (by condition)</option>
                  <option value="UNSTABLE" ${bed.acuity === 'UNSTABLE' ? 'selected' : ''}>Unstable (Red Flag)</option>
                  <option value="CONCERNING" ${bed.acuity === 'CONCERNING' ? 'selected' : ''}>Concerning</option>
                  <option value="STABLE" ${bed.acuity === 'STABLE' ? 'selected' : ''}>Stable</option>
                </select>
              </div>
            </div>

            <!-- 1-Tap Red-Flag Chips -->
            <div class="space-y-1">
              <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500">1-Tap Red Flags (Immediately Escalates Priority to RED)</div>
              <div class="flex flex-wrap gap-1.5">
                ${(data.RED_FLAG_CHIPS || []).map(chip => {
                  const active = flags.includes(chip.id);
                  return `<button type="button" onclick="WARD_ROUND_MODULE.toggleRedFlag('${esc(bed.id)}', '${esc(chip.id)}')"
                    ${chip.helper ? `title="${esc(chip.helper)}"` : ''}
                    class="px-2.5 py-1 rounded-full border text-[11px] font-bold transition text-left ${active ? 'bg-rose-600 text-white border-rose-700 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300 hover:bg-rose-50'}">
                    <span>${active ? '● ' : ''}${esc(chip.label)}</span>${chip.helper ? `<span class="block text-[9.5px] font-medium ${active ? 'text-rose-100' : 'text-slate-500'}">${esc(chip.helper)}</span>` : ''}
                  </button>`;
                }).join('')}
              </div>
            </div>

            <!-- Expandable Obs, Results, Overnight Events Drawer -->
            <div class="pt-1">
              <button type="button" onclick="WARD_ROUND_MODULE.toggleDetailsDrawer('${esc(bed.id)}')"
                class="w-full sm:w-auto px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800">
                ${bed.detailsOpen ? 'Hide Clinical Details (Obs, Results, Overnight) ▴' : 'Add Obs, O₂, Feeds, Results & Overnight Events ▾'}
              </button>
            </div>

            ${bed.detailsOpen ? `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <div>
                  <label class="block font-bold text-slate-700 mb-1">Observations &amp; Trends (SI: °C, mmol/L, SpO₂ %)</label>
                  <textarea rows="2" placeholder="HR, RR, SpO₂, Temp °C, BP, Glucose mmol/L, CRT..."
                    oninput="WARD_ROUND_MODULE.updateBedDetail('${esc(bed.id)}', 'obs', this.value, false)"
                    class="w-full px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white">${esc(d.obs)}</textarea>
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-1">Clinical Background &amp; Comorbidities</label>
                  <textarea rows="2" placeholder="HIV/TB exposure, prematurity, CHD, prior admissions..."
                    oninput="WARD_ROUND_MODULE.updateBedDetail('${esc(bed.id)}', 'background', this.value, false)"
                    class="w-full px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white">${esc(d.background)}</textarea>
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-1">Respiratory / O₂ Support</label>
                  <input type="text" value="${esc(d.respSupport)}" placeholder="Room air, NP O₂ L/min, HFNC, nCPAP..."
                    oninput="WARD_ROUND_MODULE.updateBedDetail('${esc(bed.id)}', 'respSupport', this.value, false)"
                    class="w-full px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white" />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-1">Feeding / Hydration / Urine Output</label>
                  <input type="text" value="${esc(d.feedingHydration)}" placeholder="F-75, NGT feeds, IV fluids, UOP mL/kg/h..."
                    oninput="WARD_ROUND_MODULE.updateBedDetail('${esc(bed.id)}', 'feedingHydration', this.value, false)"
                    class="w-full px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white" />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-1">Investigation Results (SI: mmol/L, µmol/L)</label>
                  <textarea rows="2" placeholder="TSB µmol/L, Na/K mmol/L, CRP, blood culture, CXR..."
                    oninput="WARD_ROUND_MODULE.updateBedDetail('${esc(bed.id)}', 'results', this.value, false)"
                    class="w-full px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white">${esc(d.results)}</textarea>
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-1">Overnight Events</label>
                  <textarea rows="2" placeholder="Desaturations, seizures, fever spikes, fluid boluses..."
                    oninput="WARD_ROUND_MODULE.updateBedDetail('${esc(bed.id)}', 'overnightEvents', this.value, false)"
                    class="w-full px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white">${esc(d.overnightEvents)}</textarea>
                </div>
                <div>
                  <label class="block font-bold text-slate-700 mb-1">Outstanding Tasks</label>
                  <input type="text" value="${esc(d.outstandingTasks)}" placeholder="Chase 48h BC, repeat TSB, dietician..."
                    oninput="WARD_ROUND_MODULE.updateBedDetail('${esc(bed.id)}', 'outstandingTasks', this.value, false)"
                    class="w-full px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white" />
                </div>
                <div class="flex items-center pt-4">
                  <label class="inline-flex items-center gap-2 cursor-pointer font-bold text-purple-900">
                    <input type="checkbox" ${d.seniorReview ? 'checked' : ''}
                      onchange="WARD_ROUND_MODULE.updateBedDetail('${esc(bed.id)}', 'seniorReview', this.checked, true)"
                      class="w-4 h-4 rounded text-purple-700" />
                    <span>Flag for Senior / Consultant Review</span>
                  </label>
                </div>
              </div>
            ` : ''}
          </div>
        </div>

        <!-- 1. What Matters Today -->
        <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
          <h4 class="text-sm font-extrabold uppercase tracking-wider text-teal-800">1. What Matters Today</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <div class="font-extrabold text-slate-900 mb-1">Main Problem</div>
              <p class="text-slate-700 leading-relaxed">${esc(p.whatMattersToday.mainProblem)}</p>
            </div>
            <div class="p-3 rounded-2xl bg-rose-50/70 border border-rose-200">
              <div class="font-extrabold text-rose-900 mb-1">Key Severity Indicators</div>
              <p class="text-rose-950 leading-relaxed">${esc(p.whatMattersToday.severityIndicators)}</p>
            </div>
            <div class="p-3 rounded-2xl bg-amber-50/70 border border-amber-200">
              <div class="font-extrabold text-amber-950 mb-1">Active Risks</div>
              <p class="text-amber-950 leading-relaxed">${esc(p.whatMattersToday.activeRisks)}</p>
            </div>
            <div class="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200">
              <div class="font-extrabold text-emerald-950 mb-1">Improvement vs. Deterioration</div>
              <p class="text-emerald-950 leading-relaxed">${esc(p.whatMattersToday.improvementVsDeterioration)}</p>
            </div>
          </div>
        </div>

        <!-- 2. Tailored Daily Bedside Checklist -->
        <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex items-center justify-between gap-2">
            <h4 class="text-sm font-extrabold uppercase tracking-wider text-teal-800">2. Tailored Daily Bedside Checklist</h4>
            <span class="px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-xs font-extrabold">${checkedCount} / ${(p.checklist || []).length} Checked</span>
          </div>
          <div class="space-y-2">
            ${(p.checklist || []).map(item => {
              const isChecked = !!checkedMap[item.id];
              return `
                <label class="flex items-start gap-3 p-3 rounded-2xl border cursor-pointer transition ${isChecked ? 'border-teal-400 bg-teal-50/60' : 'border-slate-200 bg-white hover:bg-slate-50'}">
                  <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="WARD_ROUND_MODULE.toggleChecklistItem('${esc(bed.id)}', '${esc(item.id)}')" class="mt-0.5 w-4 h-4 rounded text-teal-700 shrink-0" />
                  <div class="space-y-0.5 text-xs">
                    <div class="font-extrabold text-slate-900"><span class="text-teal-700">${esc(item.domain)}:</span> ${esc(item.label)}</div>
                    <div class="text-slate-600"><em>Why it matters:</em> ${esc(item.why)}</div>
                  </div>
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <!-- 3. Investigations -->
        <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
          <h4 class="text-sm font-extrabold uppercase tracking-wider text-teal-800">3. Investigations — Selective &amp; Guideline-Rooted</h4>
          <div class="space-y-2">
            ${(p.investigations && p.investigations.indicated || []).map(ix => `
              <div class="p-3 rounded-2xl border border-slate-200 bg-slate-50/70 text-xs space-y-1">
                <div class="font-extrabold text-slate-900">${esc(ix.test)}</div>
                <div class="text-slate-700"><strong>Clinical question:</strong> ${esc(ix.question)}</div>
                <div class="text-[11px] font-semibold text-teal-800">Source: ${esc(ix.indication)}</div>
              </div>
            `).join('')}
          </div>
          ${(p.investigations && p.investigations.avoidRoutine && p.investigations.avoidRoutine.length) ? `
            <div class="p-3.5 rounded-2xl border border-amber-300 bg-amber-50/70 text-xs space-y-1">
              <div class="font-extrabold text-amber-950 uppercase tracking-wider text-[11px]">Avoid Routine / Low-Value Testing</div>
              <ul class="list-disc pl-4 space-y-1 text-amber-950">
                ${p.investigations.avoidRoutine.map(a => `<li>${esc(a)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </div>

        <!-- 4. Escalation & Discharge -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-white border border-rose-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2">
            <h4 class="text-sm font-extrabold uppercase tracking-wider text-rose-800">4A. Escalation Triggers</h4>
            <ul class="list-disc pl-4 space-y-1.5 text-xs text-slate-800">
              ${(p.escalationTriggers || []).map(t => `<li>${esc(t)}</li>`).join('')}
            </ul>
          </div>
          <div class="bg-white border border-emerald-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2">
            <h4 class="text-sm font-extrabold uppercase tracking-wider text-emerald-800">4B. Discharge Criteria</h4>
            <ul class="list-disc pl-4 space-y-1.5 text-xs text-slate-800">
              ${(p.dischargeCriteria || []).map(c => `<li>${esc(c)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <!-- 5. SA Guideline Provenance -->
        <div class="bg-slate-900 text-slate-100 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2">
          <h4 class="text-xs font-extrabold uppercase tracking-wider text-teal-300">5. SA Guideline Source Hierarchy &amp; Provenance</h4>
          <div class="space-y-2 text-xs">
            ${(p.references || []).map(ref => `
              <div class="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-0.5">
                <div class="font-bold text-white">${esc(ref.sourceTitle)}</div>
                <div class="text-slate-300">${esc(ref.issuingBody)} • ${esc(ref.edition)}</div>
                <div class="text-teal-300 font-semibold">Section: ${esc(ref.section)} <span class="ml-1.5 px-2 py-0.5 rounded bg-teal-900/80 text-teal-200 text-[10px]">${esc(ref.statementType)}</span></div>
                ${ref.conflictNote ? `<div class="mt-1 px-2.5 py-1.5 rounded-xl bg-amber-900/40 border border-amber-500/40 text-amber-200 text-[11px]"><strong>Tertiary / Local Protocol Variance:</strong> ${esc(ref.conflictNote)}</div>` : ''}
                ${ref.url ? `<a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer" class="inline-block text-[11px] text-sky-300 hover:underline mt-0.5">Open SA NDoH STG &amp; EML Portal ↗</a>` : ''}
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Bottom Action Bar -->
        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button type="button" onclick="WARD_ROUND_MODULE.setStage('management', '${esc(bed.id)}')" class="flex-1 sm:flex-none px-5 py-3 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-extrabold shadow-md">
            Proceed to Management &amp; Draft Note →
          </button>
          <button type="button" onclick="WARD_ROUND_MODULE.markReviewedAndNext('${esc(bed.id)}')" class="flex-1 sm:flex-none px-4 py-3 rounded-2xl border border-emerald-500 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-extrabold">
            ${nextItem ? ('✓ Mark Reviewed & Next (' + esc(nextItem.bed.bedLabel) + ') →') : '✓ Mark Reviewed & Finish Round'}
          </button>
        </div>
      </div>
    `;
  }

  // ==================== STAGE D: MANAGEMENT & DRAFT NOTE ====================
  function renderManagementView(state, ranked) {
    const idx = ranked.findIndex(x => x.bed.id === state.activeBedId);
    const currentItem = idx >= 0 ? ranked[idx] : ranked[0];
    if (!currentItem) return renderEmptyLaunch(state);

    const bed = currentItem.bed;
    const p = currentItem.profile;
    const m = bed.management || {};
    const wCheck = validateWeight(bed.weightKg);
    const draftText = bed.draftNote || generateDraftNote(bed, currentItem);
    const nextItem = ranked[idx + 1] || null;

    return `
      <div class="space-y-4">
        <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-teal-700">Management &amp; Draft Note • Patient #${idx + 1} of ${ranked.length}</div>
            <h3 class="text-lg font-extrabold text-slate-900">${esc(bed.bedLabel)} — ${esc(bed.diagnosis || p.name)}</h3>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" onclick="WARD_ROUND_MODULE.setStage('card', '${esc(bed.id)}')" class="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700">← 1. Bedside Workup</button>
            <button type="button" onclick="WARD_ROUND_MODULE.markReviewedAndNext('${esc(bed.id)}')" class="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm">
              ${nextItem ? ('✓ Done & Next (' + esc(nextItem.bed.bedLabel) + ') →') : '✓ Done & View Summary'}
            </button>
          </div>
        </div>

        <!-- Contextual Calculators -->
        <div class="bg-white border border-teal-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 class="text-sm font-extrabold text-slate-900">Linked Bedside Calculators &amp; Workbenches</h4>
              <p class="text-xs text-slate-600">Only tools relevant to <strong>${esc(p.name)}</strong>. Weight passes automatically only when valid (0.4–130 kg).</p>
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-extrabold ${wCheck.valid ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-amber-100 text-amber-950 border border-amber-300'}">
              ${wCheck.valid ? 'Weight Ready: ' + esc(wCheck.weightKg) + ' kg' : 'Weight Missing — Enter in Workup or Calculator'}
            </span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            ${(p.linkedTools || []).map(tool => `
              <button type="button" onclick="WARD_ROUND_MODULE.openLinkedTool('${esc(bed.id)}', '${esc(tool.view)}', '${esc(tool.tab || '')}')"
                class="p-3 rounded-2xl border border-slate-200 hover:border-teal-500 bg-slate-50 hover:bg-teal-50/50 text-left transition space-y-1">
                <div class="font-extrabold text-xs text-teal-900 flex items-center justify-between">
                  <span>${esc(tool.label)}</span>
                  <span>↗</span>
                </div>
                <div class="text-[11px] text-slate-600"><strong>Inputs:</strong> ${esc(tool.requiredInputs)}</div>
                <div class="text-[10px] font-semibold text-slate-500">Units: ${esc(tool.units)}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Management Workspace -->
        <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-4">
          <h4 class="text-sm font-extrabold uppercase tracking-wider text-teal-800">A. Management Plan</h4>
          ${(p.managementConsiderations && p.managementConsiderations.length) ? `
            <div class="p-3 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-1.5 text-xs">
              <div class="font-extrabold text-teal-950">SA STG Management Considerations (Tap to add):</div>
              <div class="space-y-1.5">
                ${p.managementConsiderations.map(mc => `
                  <button type="button" onclick="WARD_ROUND_MODULE.appendManagementConsideration('${esc(bed.id)}', this.dataset.txt)" data-txt="${esc(mc)}"
                    class="w-full text-left p-2 rounded-xl bg-white hover:bg-teal-100/70 border border-teal-200 text-slate-800 text-xs transition">
                    <span class="font-extrabold text-teal-700 mr-1">+</span>${esc(mc)}
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div>
              <label class="block font-bold text-slate-700 mb-1">Problem List</label>
              <input type="text" value="${esc(m.problemList || bed.diagnosis)}" oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'problemList', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Current Status</label>
              <input type="text" value="${esc(m.status)}" placeholder="Improving / Static / Deteriorating..." oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'status', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Investigation Review</label>
              <textarea rows="2" oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'ixReview', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white">${esc(m.ixReview)}</textarea>
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Management Plan</label>
              <textarea rows="2" oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'plan', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white">${esc(m.plan)}</textarea>
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Monitoring Plan</label>
              <input type="text" value="${esc(m.monitoring)}" oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'monitoring', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Outstanding Tasks</label>
              <input type="text" value="${esc(m.tasks || (bed.details && bed.details.outstandingTasks) || '')}" oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'tasks', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Escalation Plan</label>
              <input type="text" value="${esc(m.escalation)}" oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'escalation', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Review Timeframe</label>
              <input type="text" value="${esc(m.reviewTimeframe)}" placeholder="e.g., Reassess in 2h / 4h" oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'reviewTimeframe', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
            <div class="md:col-span-2">
              <label class="block font-bold text-slate-700 mb-1">Discharge Planning (RtHB, TTOs, Follow-Up)</label>
              <input type="text" value="${esc(m.dischargePlan)}" oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'dischargePlan', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
          </div>
        </div>

        <!-- Draft Clinical Note -->
        <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <h4 class="text-sm font-extrabold uppercase tracking-wider text-slate-900">B. Draft Today's Note</h4>
              <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-400 text-[10px] font-extrabold">DRAFT — REVIEW BEFORE FILING</span>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span id="wr-copy-status" class="text-xs font-bold text-emerald-700"></span>
              <button type="button" onclick="WARD_ROUND_MODULE.regenerateDraftNote('${esc(bed.id)}')" class="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700">Sync From Entered Data</button>
              <button type="button" onclick="WARD_ROUND_MODULE.copyDraftNote('${esc(bed.id)}')" class="px-4 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold shadow-sm">Copy Plain Text</button>
            </div>
          </div>
          <p class="text-[11px] text-slate-500">Zero-Invention Rule: Generated strictly from entered data and checked items. Blank fields output <code>NOT DOCUMENTED</code>.</p>
          <textarea rows="16" oninput="WARD_ROUND_MODULE.updateDraftNote('${esc(bed.id)}', this.value)"
            class="w-full p-3.5 rounded-2xl border border-slate-300 bg-slate-50 font-mono text-xs text-slate-900 leading-relaxed">${esc(draftText)}</textarea>
        </div>
      </div>
    `;
  }

  // ==================== MAIN VIEW ====================
  function renderView() {
    const state = loadState();
    const ranked = prioritiseBeds(state.beds, state.prioritisedOrder);
    let bodyHtml = '';

    if (!ranked.length) {
      bodyHtml = renderEmptyLaunch(state);
    } else if (state.stage === 'prioritised') {
      bodyHtml = renderPrioritisedList(state, ranked);
    } else if (state.stage === 'management') {
      bodyHtml = renderManagementView(state, ranked);
    } else {
      bodyHtml = renderPatientWorkup(state, ranked);
    }

    return `
      <div class="space-y-4">
        <div class="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white rounded-3xl p-5 shadow-md flex flex-wrap items-center justify-between gap-3">
          <div class="space-y-0.5">
            <div class="text-[11px] font-bold uppercase tracking-wider text-teal-300">@Work • Ward Rounds</div>
            <h2 class="text-xl font-extrabold tracking-tight">Active Ward Round</h2>
            <p class="text-xs text-slate-300">Prioritised by SA paediatric acuity • Complete each patient's age, weight, checklist &amp; SOAP note at the bedside.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" onclick="WARD_ROUND_MODULE.openPopup()" class="px-3.5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-extrabold shadow-sm">Beds 1–20 Popup</button>
            <button type="button" onclick="HUB.navigate('dashboard')" class="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold">← @Work</button>
            <button type="button" onclick="WARD_ROUND_MODULE.endRounds()" class="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold">End Round</button>
          </div>
        </div>

        ${renderQueueStrip(state, ranked)}
        ${bodyHtml}
      </div>
    `;
  }

  global.WARD_ROUND_MODULE = {
    renderView,
    renderPopupHtml,
    openPopup,
    closePopup,
    onPopupDiagnosisInput,
    prioritiseBeds,
    generateDraftNote,
    validateWeight,
    isBedOccupied,
    resolveConditionProfile,
    loadState,
    saveState,
    createInitialState,
    createEmptyBed,
    updateBedField,
    updateBedFieldSilent,
    updateBedDetail,
    updateManagementField,
    appendManagementConsideration,
    toggleRedFlag,
    toggleDetailsDrawer,
    addBed,
    removeBed,
    clearBed,
    movePrioritisedBed,
    resetPrioritisedOrder,
    setManualOverrideReason,
    toggleReviewed,
    markReviewedAndNext,
    toggleChecklistItem,
    setStage,
    startRounds,
    endRounds,
    importFromSavedWardBeds,
    updateDraftNote,
    regenerateDraftNote,
    copyDraftNote,
    openLinkedTool
  };
})(typeof window !== 'undefined' ? window : globalThis);
