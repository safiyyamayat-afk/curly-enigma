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
      '--- Live Dynamic Snapshot ---',
      'Subtype / Lesion: ' + valOrND(bed.subtypeId),
      'Live Vitals/Inputs: ' + (Object.keys(bed.dynamicInputs || {}).filter(k => String(bed.dynamicInputs[k] || '').trim()).map(k => k + '=' + bed.dynamicInputs[k]).join(', ') || 'NOT DOCUMENTED'),
      'Discharge Gate: ' + (function () { try { const ev = evaluateCondition(bed, profile); return ev.dischargeGate.hardLocked ? ('HARD SAFETY LOCK — ' + ev.dischargeGate.blockersRemaining + ' blockers') : (ev.dischargeGate.ready ? 'MEETS DISCHARGE CRITERIA' : ('NOT READY — ' + ev.dischargeGate.blockersRemaining + ' blockers')); } catch (_) { return 'NOT DOCUMENTED'; } })(),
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


  // ==================== v35.4 DYNAMIC SUBTYPE-AWARE ENGINE (SA STG-FIRST + LIVE OPTIMISATION & DISCHARGE GATE) ====================
  const UNIVERSAL_SA_DISCHARGE_CHECKS = [
    { id: 'u_rthb', label: 'SA Road to Health Booklet (RtHB) & EPI-SA immunisations checked/updated' },
    { id: 'u_hiv_tb', label: 'HIV & TB exposure/status addressed and documented' },
    { id: 'u_teachback', label: 'Caregiver syringe/medication dosing & danger-signs teach-back confirmed' },
    { id: 'u_social', label: 'Social vulnerability / CSG or CDG grant & safe home checked' },
    { id: 'u_followup', label: 'Follow-up date, clinic referral & discharge meds confirmed' }
  ];

  const DYNAMIC_FIELD_DEFS = {
    spo2: { label: 'SpO₂ (%)', type: 'number', step: '1', placeholder: 'e.g. 94' },
    rr: { label: 'RR (/min)', type: 'number', step: '1', placeholder: 'e.g. 38' },
    hr: { label: 'HR (/min)', type: 'number', step: '1', placeholder: 'e.g. 132' },
    temp: { label: 'Temp (°C)', type: 'number', step: '0.1', placeholder: 'e.g. 37.8' },
    hgt: { label: 'HGT / BG (mmol/L)', type: 'number', step: '0.1', placeholder: 'e.g. 5.4' },
    crt: { label: 'CRT (sec)', type: 'number', step: '0.5', placeholder: 'e.g. 2' },
    gcs: { label: 'GCS (3–15)', type: 'number', step: '1', placeholder: 'e.g. 15' },
    bp: { label: 'BP (mmHg)', type: 'text', placeholder: 'e.g. 95/60' },
    o2Mode: { label: 'O₂ / Support Mode', type: 'select', options: ['Room Air (RA)', 'Nasal Prongs (NP)', 'Face Mask / NRM', 'Airvo 2 HFNC', 'nCPAP / BiPAP', 'Intubated / MV'] },
    fio2: { label: 'FiO₂ (%) / Flow (L/min)', type: 'text', placeholder: 'e.g. 40% or 12 L/min' },
    currentAbx: { label: 'Current Antibiotic', type: 'text', placeholder: 'e.g. Amp+Gent / Co-amox' },
    abxHours: { label: 'Hours on IV Abx', type: 'number', step: '1', placeholder: 'e.g. 48' },
    hivStatus: { label: 'HIV Status', type: 'select', options: ['Unknown', 'Negative / Unexposed', 'HIV-Exposed (HEU)', 'HIV-Positive on ART', 'HIV-Positive (Not on ART)'] },
    asymmetry: { label: 'Asymmetric Air Entry / Dullness', type: 'select', options: ['No', 'Yes'] },
    apnoeas: { label: 'Apnoeas Present', type: 'select', options: ['No', 'Yes'] },
    feedIntake: { label: 'Oral Feed Intake', type: 'select', options: ['>75%', '50–75%', '<50%', 'NGT', 'IV Fluids Only'] },
    unnecessaryMeds: { label: 'On SABA / Steroids / Abx?', type: 'select', options: ['No', 'Yes — Review to Stop'] },
    speechWob: { label: 'Speech / WOB', type: 'select', options: ['Sentences (Mild)', 'Phrases (Mod)', 'Words (Severe)', 'Silent Chest / Exhausted'] },
    sabaSpacing: { label: 'Salbutamol Spacing', type: 'select', options: ['q4h', 'q3–4h', 'q2h', 'q1h', 'q20m', 'Continuous'] },
    ipratropium: { label: 'Ipratropium Given?', type: 'select', options: ['No', 'Yes'] },
    steroidMode: { label: 'Steroid Given', type: 'select', options: ['None', 'PO Prednisone', 'IV Hydrocortisone'] },
    mgso4Given: { label: 'IV MgSO₄ Given?', type: 'select', options: ['No', 'Yes'] },
    potassium: { label: 'K⁺ (mmol/L)', type: 'number', step: '0.1', placeholder: 'e.g. 3.8' },
    sodium: { label: 'Na⁺ (mmol/L)', type: 'number', step: '1', placeholder: 'e.g. 140' },
    ph: { label: 'Venous/Art pH', type: 'number', step: '0.01', placeholder: 'e.g. 7.18' },
    ketones: { label: 'Ketones (mmol/L)', type: 'number', step: '0.1', placeholder: 'e.g. 3.2' },
    gaWks: { label: 'GA (wks)', type: 'number', step: '1', placeholder: 'e.g. 38' },
    pnaHours: { label: 'PNA (hours)', type: 'number', step: '1', placeholder: 'e.g. 48' },
    tsb: { label: 'Current TSB (µmol/L)', type: 'number', step: '1', placeholder: 'e.g. 265' },
    priorTsb: { label: 'Prior TSB (µmol/L)', type: 'number', step: '1', placeholder: 'e.g. 220' },
    conjPct: { label: 'Conjugated %', type: 'number', step: '1', placeholder: 'e.g. 5' },
    photoLevel: { label: 'Phototherapy', type: 'select', options: ['None', 'Single', 'Double', 'Triple'] },
    wtLossPct: { label: '% Weight Loss', type: 'number', step: '0.5', placeholder: 'e.g. 6.5' },
    bindSigns: { label: 'BIND / Neuro Signs?', type: 'select', options: ['No', 'Yes'] },
    paleStools: { label: 'Pale Stools?', type: 'select', options: ['No', 'Yes'] },
    cultureStatus: { label: 'Culture / LP Status', type: 'select', options: ['Pending', 'Negative 48h', 'Positive', 'Not Sent'] },
    dehydration: { label: 'Dehydration Grade', type: 'select', options: ['None (Plan A)', 'Some (Plan B)', 'Severe (Plan C)', 'Shock'] },
    samPresent: { label: 'SAM Present?', type: 'select', options: ['No', 'Yes'] },
    currentFluid: { label: 'Current Fluid Mode', type: 'text', placeholder: 'e.g. ORS / RL / 5% DW' },
    bloodyStool: { label: 'Bloody Stools?', type: 'select', options: ['No', 'Yes'] },
    zincGiven: { label: 'Zinc Given?', type: 'select', options: ['No', 'Yes'] },
    oedema: { label: 'Oedema Grade', type: 'select', options: ['None', '+', '++', '+++'] },
    muac: { label: 'MUAC (cm)', type: 'number', step: '0.1', placeholder: 'e.g. 10.8' },
    hb: { label: 'Hb (g/dL)', type: 'number', step: '0.1', placeholder: 'e.g. 6.8' },
    samPhase: { label: 'SAM Phase', type: 'select', options: ['Stabilisation (F-75)', 'Transition', 'Rehabilitation (F-100/RUTF)'] },
    hydrationMode: { label: 'Rehydration Mode', type: 'select', options: ['ReSoMal / Oral', 'Half-strength Hydrol', 'NGT', 'IV Bolus (Check Lock!)'] },
    hrRrRising: { label: 'HR +25 or RR +5 on Fluids?', type: 'select', options: ['No', 'Yes'] },
    onIron: { label: 'Currently on Iron?', type: 'select', options: ['No', 'Yes'] },
    hivTbStatus: { label: 'HIV / TB Status', type: 'select', options: ['Unknown', 'Negative', 'HIV+ / TB Screen Done', 'On TB Rx / ART'] },
    inr: { label: 'INR', type: 'number', step: '0.1', placeholder: 'e.g. 2.1' },
    heGrade: { label: 'HE Grade', type: 'select', options: ['0 (None)', 'I', 'II', 'III', 'IV'] },
    fluidPct: { label: 'Fluid Rate (% Maint)', type: 'number', step: '5', placeholder: 'e.g. 80' },
    activeBleeding: { label: 'Active Bleeding?', type: 'select', options: ['No', 'Yes'] },
    wdgmcContacted: { label: 'WDGMC Transplant Called?', type: 'select', options: ['No', 'Yes'] },
    liverSpan: { label: 'Liver Span (cm below RCM)', type: 'number', step: '0.5', placeholder: 'e.g. 4' },
    scr: { label: 'Current SCr (µmol/L)', type: 'number', step: '1', placeholder: 'e.g. 95' },
    baselineScr: { label: 'Baseline SCr (µmol/L)', type: 'number', step: '1', placeholder: 'e.g. 32' },
    heightCm: { label: 'Height / Length (cm)', type: 'number', step: '0.5', placeholder: 'e.g. 85' },
    uop: { label: 'Urine Output (mL/kg/h)', type: 'number', step: '0.1', placeholder: 'e.g. 0.4' },
    albumin: { label: 'Albumin (g/L)', type: 'number', step: '1', placeholder: 'e.g. 16' },
    volumeStatus: { label: 'Volume Status', type: 'select', options: ['Euvolaemic', 'Depleted', 'Overloaded / Oedema'] },
    specimenMethod: { label: 'Urine Collection', type: 'select', options: ['Clean Catch', 'Catheter', 'SPA', 'Urine Bag (Invalid!)'] },
    toxicVomiting: { label: 'Toxic / Vomiting?', type: 'select', options: ['No', 'Yes'] },
    rashDay: { label: 'Day of Rash', type: 'number', step: '1', placeholder: 'e.g. 2' },
    stridor: { label: 'Stridor at Rest?', type: 'select', options: ['No', 'Yes'] },
    eyeSigns: { label: 'Corneal / Eye Signs?', type: 'select', options: ['No', 'Yes'] },
    vitADoses: { label: 'Vit A Doses Given', type: 'select', options: ['0', '1', '2'] },
    nmcDone: { label: 'NMC Notification Done?', type: 'select', options: ['No', 'Yes'] },
    tbRegimen: { label: 'TB Regimen', type: 'select', options: ['None', 'RHZ (4m SHINE)', 'RHZE', 'RHZEth (TBM)', 'DR-TB'] },
    onDtg: { label: 'On Dolutegravir (DTG)?', type: 'select', options: ['No', 'Yes — OD', 'Yes — BD (Rif Adjusted)'] },
    altVal: { label: 'ALT (U/L)', type: 'number', step: '1', placeholder: 'e.g. 38' },
    tddPerKg: { label: 'Current TDD (U/kg/d)', type: 'number', step: '0.1', placeholder: 'e.g. 0.7' },
    hypoEpisodes: { label: 'Hypo Episodes (<4 mmol/L)?', type: 'select', options: ['No', 'Yes'] },
    illnessPresent: { label: 'Intercurrent Illness?', type: 'select', options: ['No', 'Yes'] },
    benzoCount: { label: 'Benzodiazepine Doses Given', type: 'select', options: ['0', '1', '2', '≥3'] },
    gmfcs: { label: 'GMFCS Level', type: 'select', options: ['I', 'II', 'III', 'IV', 'V'] },
    cpTrigger: { label: 'Admission Trigger', type: 'select', options: ['Aspiration Pneumonia', 'Breakthrough Seizures', 'Status Dystonicus', 'GORD / Constipation', 'Nutrition / FTT'] },
    swallowSafety: { label: 'Swallow / Feeding', type: 'select', options: ['Safe Oral', 'NGT', 'PEG'] },
    cdgActive: { label: 'CDG Grant Active?', type: 'select', options: ['No', 'Pending', 'Yes'] },
    t21Reason: { label: 'Admission Reason', type: 'select', options: ['LRTI / OSA', 'CCF / AVSD', 'Neonatal Check', 'GI / Duodenal / Hirschsprung'] },
    echoDone: { label: 'Echo Done?', type: 'select', options: ['No', 'Booked', 'Yes'] },
    tshDone: { label: 'TSH / fT4 Checked?', type: 'select', options: ['No', 'Yes'] },
    fbcDone: { label: 'FBC / TMD Checked?', type: 'select', options: ['No', 'Yes'] },
    mcv: { label: 'MCV (fL)', type: 'number', step: '1', placeholder: 'e.g. 64' },
    wcc: { label: 'WCC (×10⁹/L)', type: 'number', step: '0.1', placeholder: 'e.g. 8.5' },
    anaemiaSymptoms: { label: 'Anaemia Symptoms', type: 'select', options: ['Well / Compensated', 'Tachycardia / CCF', 'Hypoxia / Shock'] },
    ironDose: { label: 'Elemental Iron (mg/kg/d)', type: 'number', step: '0.5', placeholder: 'e.g. 3' },
    cowsMilk: { label: 'Cow’s Milk >500 mL/d?', type: 'select', options: ['No', 'Yes'] },
    feverDays: { label: 'Days of Fever', type: 'number', step: '1', placeholder: 'e.g. 6' },
    kdCriteria: { label: 'KD Criteria Count', type: 'select', options: ['<4 (Incomplete Check)', '4/5', '5/5'] },
    ivigStatus: { label: 'IVIG 2 g/kg Status', type: 'select', options: ['Not yet', 'Running', 'Done', 'Refractory Fever >36h'] },
    aspirinMode: { label: 'Aspirin Dose Tier', type: 'select', options: ['None', 'High (30–50 mg/kg/d)', 'Low (3–5 mg/kg/d)'] },
    safePlaceConfirmed: { label: 'Safe Place Confirmed (SW/DSD)?', type: 'select', options: ['No', 'Yes'] },
    hoursSinceAssault: { label: 'Hours Since Assault', type: 'number', step: '1', placeholder: 'e.g. 18' },
    hivPepStarted: { label: 'HIV PEP Started (<72h)?', type: 'select', options: ['No', 'Yes', 'Not Indicated'] },
    form22Done: { label: 'Form 22 (Sec 110) Done?', type: 'select', options: ['No', 'Yes'] },
    j88Done: { label: 'J88 (Sec 54) Done?', type: 'select', options: ['No', 'Yes', 'N/A'] },
    swInvolved: { label: 'SW / DSD / TCC Involved?', type: 'select', options: ['No', 'Yes'] },
    tbsaPct: { label: '% TBSA Burn', type: 'number', step: '1', placeholder: 'e.g. 15' },
    hoursSinceBurn: { label: 'Hours Since Burn', type: 'number', step: '0.5', placeholder: 'e.g. 2' },
    currentMedsText: { label: 'Current Meds & Dosages', type: 'text', placeholder: 'Drug, dose, spacing, day' }
  };

  function numVal(v) {
    if (v === '' || v === null || v === undefined) return null;
    const n = Number(String(v).replace(',', '.').trim());
    return Number.isFinite(n) ? n : null;
  }

  function ageInMonths(bed) {
    const a = numVal(bed.age);
    if (a === null) return null;
    const u = String(bed.ageUnit || 'm').toLowerCase();
    if (u.startsWith('y')) return a * 12;
    if (u.startsWith('w')) return a / 4.345;
    if (u.startsWith('d')) return a / 30.4375;
    return a;
  }

  function lookupStgSection(sectionId) {
    if (!sectionId || typeof global === 'undefined') return null;
    const stg = global.HUB_STG_EML;
    if (!stg || !Array.isArray(stg.sections)) return null;
    return stg.sections.find(s => s.id === sectionId) || null;
  }

  function lookupFormularyDrug(nameQuery) {
    if (!nameQuery || typeof global === 'undefined') return null;
    const f = global.HUB_DOSING_FORMULARY;
    if (!f || !Array.isArray(f.drugs)) return null;
    const q = String(nameQuery).toLowerCase();
    return f.drugs.find(dr => String(dr.name || '').toLowerCase().includes(q)) || null;
  }

  function requireWeightStrict(val) {
    if (typeof global !== 'undefined' && global.HUB_CALC && typeof global.HUB_CALC.requireWeight === 'function') {
      const r = global.HUB_CALC.requireWeight(val, 0.4, 130);
      return r.valid
        ? { valid: true, weightKg: r.weightKg }
        : { valid: false, error: 'Enter weight (0.4–130 kg) to calculate exact doses' };
    }
    const w = validateWeight(val);
    return w.valid
      ? { valid: true, weightKg: w.weightKg }
      : { valid: false, error: 'Enter weight (0.4–130 kg) to calculate exact doses' };
  }

  function hollidaySegarDay(kg) {
    if (kg <= 10) return kg * 100;
    if (kg <= 20) return 1000 + (kg - 10) * 50;
    return 1500 + (kg - 20) * 20;
  }

  function evaluateCondition(bed, profile) {
    const schema = (profile && profile.dynamicSchema) || {};
    const dyn = bed.dynamicInputs || {};
    const subtypes = Array.isArray(schema.subtypes) ? schema.subtypes : [];
    const activeSubtypeId = bed.subtypeId || (subtypes[0] ? subtypes[0].id : '');
    const activeSubtype = subtypes.find(s => s.id === activeSubtypeId) || subtypes[0] || null;
    const stgSectionId = (activeSubtype && activeSubtype.sectionId) || schema.sectionId || null;
    const stgBadge = (activeSubtype && activeSubtype.stgBadge) || schema.stgBadge || 'Tertiary / Educational Interpretation — Verify in SA STG Explorer';
    const stgSectionObj = lookupStgSection(stgSectionId);
    const varianceNote = schema.varianceNote || '';

    const wRes = requireWeightStrict(bed.weightKg);
    const kg = wRes.valid ? wRes.weightKg : null;
    const ageM = ageInMonths(bed);
    const isNeonate = ageM !== null && ageM <= 1.0;

    const vitalFlags = [];
    const doseLines = [];
    const optimisations = [];

    const addOpt = (title, detail, severity, opts) => {
      const o = opts || {};
      optimisations.push({
        title,
        detail,
        severity: severity || 'INFO',
        stgRef: o.stgRef || stgBadge,
        sectionId: o.sectionId !== undefined ? o.sectionId : stgSectionId,
        varianceNote: o.varianceNote || '',
        addToPlanText: o.addToPlanText || (title + ': ' + detail)
      });
    };

    const addDose = (drug, calcText, note, formularyQuery) => {
      const fm = formularyQuery ? lookupFormularyDrug(formularyQuery) : null;
      const capTag = fm && fm.renalAdjust ? ' • Renal adjust' : '';
      doseLines.push({ drug, calcText, note: (note || '') + capTag });
    };

    const spo2 = numVal(dyn.spo2);
    const rr = numVal(dyn.rr);
    const hr = numVal(dyn.hr);
    const temp = numVal(dyn.temp);
    const hgt = numVal(dyn.hgt);
    const crt = numVal(dyn.crt);
    const gcs = numVal(dyn.gcs);

    if (spo2 !== null && spo2 < 92) {
      if (profile.id === 'heart-failure-chd' && activeSubtypeId === 'tof') {
        if (spo2 < 75) vitalFlags.push('SpO₂ ' + spo2 + '% (<75% baseline TOF — possible Tet spell!)');
      } else {
        vitalFlags.push('Hypoxaemia: SpO₂ ' + spo2 + '% (<92% target; preterm 90–95%)');
      }
    }
    if (temp !== null) {
      if (temp >= 38.0) vitalFlags.push('Fever: ' + temp.toFixed(1) + ' °C');
      if (temp < 36.0) vitalFlags.push('Hypothermia: ' + temp.toFixed(1) + ' °C');
    }
    if (hgt !== null && hgt < 3.0) vitalFlags.push('Hypoglycaemia: HGT ' + hgt + ' mmol/L (<3.0 mmol/L)');
    if (crt !== null && crt > 3) vitalFlags.push('Prolonged CRT: ' + crt + ' s (>3 s — poor perfusion)');
    if (gcs !== null && gcs < 13) vitalFlags.push('Reduced GCS: ' + gcs + '/15 (<13 — airway/CNS alert)');
    if (rr !== null) {
      const highRr = (ageM !== null && ageM < 2) ? 60 : (ageM !== null && ageM < 12) ? 50 : (ageM !== null && ageM < 60) ? 40 : 30;
      if (rr >= highRr) vitalFlags.push('Tachypnoea: RR ' + rr + '/min (≥' + highRr + '/min for age)');
    }
    if (hr !== null) {
      const highHr = (ageM !== null && ageM < 12) ? 160 : (ageM !== null && ageM < 60) ? 140 : 120;
      if (hr > highHr) vitalFlags.push('Tachycardia: HR ' + hr + '/min (>' + highHr + '/min for age)');
    }

    const pid = profile.id;

    if (pid === 'pneumonia-lrti') {
      if (kg) {
        addDose('IV Ampicillin', (50 * kg).toFixed(0) + ' mg IV q6h', '50 mg/kg/dose (SA STG Ch 15.1.1)', 'Ampicillin');
        addDose('IV/PO Co-amoxiclav', (30 * kg).toFixed(0) + ' mg q8h', '30 mg/kg/dose', 'Amoxicillin');
        addDose('PO Amoxicillin', (30 * kg).toFixed(0) + ' mg PO q8h', '30 mg/kg/dose (uncomplicated CAP)', 'Amoxicillin');
      }
      if (activeSubtypeId === 'pcp' || (dyn.hivStatus === 'HIV-Exposed (HEU)' && spo2 !== null && spo2 < 90)) {
        const tmpLoad = kg ? ((10 * kg).toFixed(0) + ' mg TMP IV load → ' + (5 * kg).toFixed(0) + ' mg TMP q6h') : 'Enter weight (0.4–130 kg) to calculate exact doses';
        const pred = kg ? (Math.min(40, 2 * kg).toFixed(0) + ' mg/day PO') : 'Enter weight';
        addOpt('Start Immediate PCP Bundle', 'Co-trimoxazole: ' + tmpLoad + ' + Prednisone ' + pred + ' (consider CMV Ganciclovir if severe/poor response).', 'CRITICAL', { stgRef: 'SA STG Ch 8 Sec 8.17', sectionId: 'stg-8-17' });
      }
      if ((numVal(dyn.abxHours) || 0) >= 48 && temp !== null && temp >= 38.0) {
        addOpt('Febrile >48h on IV Antibiotics', 'Order CXR / chest ultrasound to exclude empyema or effusion + TB screen (GeneXpert/Mantoux).', 'WARN', { stgRef: 'SA STG Ch 15 Sec 15.2.1', sectionId: 'stg-15-2-1' });
      }
      if (dyn.asymmetry === 'Yes') {
        addOpt('Asymmetric Air Entry / Dullness', 'Urgent bedside ultrasound / CXR for parapneumonic effusion or empyema.', 'WARN', { stgRef: 'SA STG Ch 15 Sec 15.2.1', sectionId: 'stg-15-2-1' });
      }
    }

    else if (pid === 'bronchiolitis') {
      if (ageM !== null && ageM < 1.5) addOpt('Young Infant (<6 Weeks) Apnoea Risk', 'Continuous pulse oximetry & apnoea monitoring mandatory; low threshold for HDU/nCPAP.', 'CRITICAL');
      if (kg) {
        const hfnc = kg <= 10 ? 2 * kg : 20 + 0.5 * (kg - 10);
        const circuit = kg < 13 ? 'Junior circuit (<13 kg)' : 'Adult circuit (≥13 kg)';
        addDose('Airvo 2 HFNC Flow (CHBAH)', Math.min(60, hfnc).toFixed(1) + ' L/min', circuit);
      }
      if (dyn.o2Mode === 'Airvo 2 HFNC' && String(dyn.fio2 || '').match(/([6-9]\d|100)/)) {
        addOpt('HFNC Failure Alert (FiO₂ >60%)', 'Escalate immediately to nCPAP / senior PICU review for impending respiratory failure.', 'CRITICAL');
      }
      if (dyn.apnoeas === 'Yes') addOpt('Active Apnoeas', 'Immediate senior review — consider caffeine/nCPAP/intubation.', 'CRITICAL');
      if (dyn.feedIntake === '<50%') addOpt('Oral Intake <50%', 'Prefer NGT feeds over IV fluids (safer in bronchiolitis; avoids hyponatraemia).', 'WARN');
      if (String(dyn.unnecessaryMeds || '').startsWith('Yes')) addOpt('De-escalate Unnecessary Therapy', 'Stop routine SABA, systemic steroids, and antibiotics in uncomplicated viral bronchiolitis.', 'INFO');
    }

    else if (pid === 'acute-asthma') {
      if (kg) {
        addDose('PO Prednisone', Math.min(40, 2 * kg).toFixed(0) + ' mg PO daily (range ' + (1 * kg).toFixed(0) + '–' + Math.min(40, 2 * kg).toFixed(0) + ' mg; max 40 mg)', '3–5 days', 'Prednisone');
        addDose('IV Hydrocortisone', (2 * kg).toFixed(0) + ' mg IV q6h', 'If unable to take PO', 'Hydrocortisone');
        addDose('IV MgSO₄', Math.min(2000, 50 * kg).toFixed(0) + ' mg IV over 20 min', '50 mg/kg (max 2 g)', 'Magnesium');
        addDose('IV Salbutamol (Load)', (15 * kg).toFixed(0) + ' mcg IV over 10 min', 'PICU/HDU severe refractory only', 'Salbutamol');
      }
      if (dyn.speechWob === 'Silent Chest / Exhausted' || dyn.sabaSpacing === 'Continuous') {
        addOpt('Life-Threatening Asthma Escalation', 'Give IV MgSO₄ 50 mg/kg (max 2 g) over 20m + IV Hydrocortisone + senior/PICU call for IV Salbutamol.', 'CRITICAL');
      } else if (dyn.sabaSpacing === 'q20m' || dyn.sabaSpacing === 'q1h') {
        addOpt('Frequent SABA — Escalate / Hold', 'Add Ipratropium if not given, give systemic steroid, keep continuous SpO₂; do NOT stretch until WOB improves.', 'WARN');
      } else if (dyn.sabaSpacing === 'q3–4h' || dyn.sabaSpacing === 'q4h') {
        addOpt('Ready to Stretch Spacing', 'If SpO₂ ≥92% on RA and minimal WOB, progress toward discharge with 3–5d oral steroid & ICS review.', 'GOOD');
      }
      const k = numVal(dyn.potassium);
      if (k !== null && k < 3.5) addOpt('Hypokalaemia Flag', 'K⁺ ' + k + ' mmol/L (<3.5) — driven by high-dose β₂-agonist. Replace potassium & recheck.', 'WARN');
    }

    else if (pid === 'neonatal-jaundice') {
      const pna = numVal(dyn.pnaHours);
      const tsb = numVal(dyn.tsb);
      const prior = numVal(dyn.priorTsb);
      const conj = numVal(dyn.conjPct);
      const wl = numVal(dyn.wtLossPct);
      if (pna !== null && pna < 24 && tsb !== null) addOpt('Jaundice <24 Hours', 'Pathological until proven otherwise — urgent haemolysis workup (blood group, Coombs/DAT, FBC/retic, sepsis).', 'CRITICAL');
      if (dyn.bindSigns === 'Yes') addOpt('BIND / Encephalopathy Signs', 'EMERGENCY: Start Triple Phototherapy immediately & prepare for Exchange Transfusion!', 'CRITICAL');
      if ((conj !== null && conj > 20) || dyn.paleStools === 'Yes') addOpt('Conjugated >20% / Pale Stools', 'Urgent biliary atresia / cholestasis workup — surgical referral for Kasai <60 days of age.', 'CRITICAL');
      if (wl !== null && wl > 10) addOpt('>10% Weight Loss', 'Check serum Na⁺ (hypernatraemic dehydration), assess latch/milk transfer, and boost feeds.', 'WARN');
      if (tsb !== null && prior !== null) {
        const delta = tsb - prior;
        addOpt('TSB Trend & Repeat Interval', 'Delta: ' + (delta > 0 ? '+' : '') + delta + ' µmol/L. ' + (delta > 0 ? 'Rising — escalate phototherapy & repeat q4–6h.' : 'Falling — continue & repeat q12–24h (plot on SA Bilirubin Plotter).'), delta > 0 ? 'WARN' : 'GOOD');
      }
    }

    else if (pid === 'psbi-neonatal-sepsis') {
      if (kg) {
        if (kg < 1.0) addDose('ELBW (<1000 g) Fluid', '5% Dextrose Water (NDoH Sono)', 'Avoid hyperglycaemia/osmotic diuresis');
        else addDose('≥1000 g Neonatal Fluid', (hollidaySegarDay(kg) / 24).toFixed(1) + ' mL/h baseline', '10% Neonatalyte per day of life (NDoH Sono)');
        addDose('Hypo Rescue (10% DW)', (2 * kg).toFixed(1) + ' mL IV', 'SA STG Ch 19.7.2 if HGT <2.6 mmol/L');
        if (activeSubtypeId === 'neo-meningitis') addDose('IV Meropenem (Meningitis)', (40 * kg).toFixed(0) + ' mg IV q8h', 'Doubled dose for CNS penetration (40 mg/kg/dose)', 'Meropenem');
      }
      addOpt('HARD SAFETY LOCK: Block Ceftriaxone', 'NEVER give Ceftriaxone to neonates ≤28 days (bilirubin displacement / Ca²⁺ precipitation). Use Cefotaxime instead.', 'CRITICAL');
      if (hgt !== null && hgt < 2.6) addOpt('Neonatal Hypoglycaemia', kg ? ('Give ' + (2 * kg).toFixed(1) + ' mL 10% DW IV immediately and recheck HGT in 30 min.') : 'Enter weight (0.4–130 kg) to calculate exact doses.', 'CRITICAL');
      if ((numVal(dyn.abxHours) || 0) >= 48 && dyn.cultureStatus === 'Negative 48h') addOpt('48–72h Antibiotic Stop Review', 'Culture negative at 48h: if clinically well & CRP/obs reassuring, stop antibiotics.', 'GOOD');
    }

    else if (pid === 'acute-diarrhoea-age') {
      const sam = dyn.samPresent === 'Yes';
      if (kg) {
        if (sam) {
          addOpt('SAM HARD-LOCK ACTIVATED', 'Do NOT give Plan C 20 mL/kg RL bolus! Switch to cautious SAM ReSoMal / half-strength Hydrol protocol.', 'CRITICAL', { stgRef: 'SA STG Ch 2 Sec 2.4.1', sectionId: 'stg-2-4-1', varianceNote: 'CHBAH uses half-strength Hydrol when ReSoMal is out of stock.' });
        } else {
          if (dyn.dehydration === 'Some (Plan B)') addDose('Plan B ORS', (75 * kg).toFixed(0) + ' mL PO/NGT over 4h', '75 mL/kg over 4 hours');
          if (dyn.dehydration === 'Severe (Plan C)' || dyn.dehydration === 'Shock') addDose('Plan C RL Bolus', (20 * kg).toFixed(0) + ' mL IV', '20 mL/kg isotonic bolus + reassess');
        }
        const zincDose = (ageM !== null && ageM < 6) ? '10 mg PO daily × 10–14d' : '20 mg PO daily × 10–14d';
        addDose('Oral Zinc', zincDose, 'SA STG Ch 2.2.4', 'Zinc');
      }
      const na = numVal(dyn.sodium);
      const k = numVal(dyn.potassium);
      if (na !== null && na >= 155) addOpt('Hypernatraemia (Na⁺ ≥155 mmol/L)', 'Slow 48-hour correction — max drop ≤0.5 mmol/L/h to prevent cerebral oedema.', 'CRITICAL');
      if (k !== null && k < 2.5) addOpt('Severe Hypokalaemia (K⁺ <2.5 mmol/L)', 'CHBAH K⁺ Rider / careful ECG-monitored replacement; check Mg²⁺.', 'CRITICAL');
      if (dyn.zincGiven === 'No') addOpt('Dispense Oral Zinc', 'Add Zinc (10 mg <6m; 20 mg ≥6m daily × 10–14 days) to shorten diarrhoea duration.', 'INFO');
    }

    else if (pid === 'sam') {
      const oed3 = dyn.oedema === '+++';
      if (kg) {
        const f75Day = (oed3 ? 100 : 130) * kg;
        addDose('F-75 Daily Volume', f75Day.toFixed(0) + ' mL/day (' + (f75Day / 8).toFixed(1) + ' mL q3h)', oed3 ? '100 mL/kg/d (+++ oedema)' : '130 mL/kg/d');
        addDose('Cautious PRBC (if Hb <4)', (10 * kg).toFixed(0) + ' mL over 3h', 'ONLY if Hb <4 g/dL (or 4–6 + shock/CCF) + Furosemide 1 mg/kg');
      }
      if (dyn.onIron === 'Yes' && dyn.samPhase === 'Stabilisation (F-75)') {
        addOpt('STOP IRON IN STABILISATION!', 'Elemental iron is CONTRAINDICATED during SAM stabilisation (drives free-radical sepsis & mortality). Hold until Rehab phase.', 'CRITICAL');
      }
      if (dyn.hrRrRising === 'Yes') {
        addOpt('STOP IV FLUIDS IMMEDIATELY!', 'HR +25/min or RR +5/min during rehydration signals fluid overload / CCF. Stop IV fluids and call senior!', 'CRITICAL');
      }
      const hb = numVal(dyn.hb);
      if (hb !== null && hb < 4) addOpt('Severe SAM Anaemia (Hb <4 g/dL)', kg ? ('Transfuse ' + (10 * kg).toFixed(0) + ' mL PRBC slowly over 3h + Furosemide ' + (1 * kg).toFixed(1) + ' mg IV.') : 'Enter weight (0.4–130 kg) to calculate exact doses.', 'CRITICAL');
      addOpt('Mandatory 03:00 AM HGT', 'Ensure overnight 3-hourly F-75 feeds and 03:00 AM glucose check to prevent silent hypothermia/hypoglycaemia.', 'INFO', { varianceNote: 'CHBAH uses half-strength Hydrol when ReSoMal is out of stock (primary: SA STG ReSoMal).' });
    }

    else if (pid === 'palf') {
      if (kg) {
        addDose('80% Maintenance Fluids', ((hollidaySegarDay(kg) * 0.8) / 24).toFixed(1) + ' mL/h', 'Fluid restriction to reduce cerebral oedema');
        addDose('IV Vitamin K', kg < 10 ? '5 mg IV daily × 3d' : '5–10 mg IV daily × 3d', 'Check INR response');
        addDose('IV Pantoprazole', (1 * kg).toFixed(1) + ' mg IV q12h', 'Stress ulcer prophylaxis', 'Pantoprazole');
      }
      const inr = numVal(dyn.inr);
      if ((inr !== null && inr >= 2.0) || (dyn.heGrade && dyn.heGrade !== '0 (None)')) addOpt('Urgent WDGMC Transplant Referral', 'INR ≥2.0 or any hepatic encephalopathy: contact WDGMC Liver Transplant team immediately.', 'CRITICAL');
      if (dyn.activeBleeding !== 'Yes') addOpt('DO NOT Give Routine FFP', 'Withhold FFP unless active bleeding or invasive procedure (FFP masks INR trend for transplant listing).', 'WARN');
      addOpt('AVOID Sodium Valproate', 'Valproate is strictly contraindicated in PALF / unexplained hepatopathy. Use Levetiracetam for seizures.', 'CRITICAL');
    }

    else if (pid === 'heart-failure-chd') {
      if (activeSubtypeId === 'lr-shunt') {
        if (kg) {
          addDose('60–80% Fluid Restriction', ((hollidaySegarDay(kg) * 0.6) / 24).toFixed(1) + '–' + ((hollidaySegarDay(kg) * 0.8) / 24).toFixed(1) + ' mL/h', 'Total daily enteral + IV');
          addDose('Furosemide', (1 * kg).toFixed(1) + ' mg q12h', '1 mg/kg/dose', 'Furosemide');
          addDose('Spironolactone', (1 * kg).toFixed(1) + '–' + (2 * kg).toFixed(1) + ' mg/kg/d', 'Divide q12h', 'Spironolactone');
        }
        if (isNeonate) addOpt('Avoid Enalapril in Neonates', 'High risk of severe hypotension & acute renal failure in neonates; use Captopril with Cardiology input.', 'WARN');
        addOpt('Fortified Feeds & Liver Span', 'Target Infatrini (1 kcal/mL) and track liver span (cm below RCM), daily weight & K⁺/Cr.', 'INFO');
      } else if (activeSubtypeId === 'tof') {
        addOpt('TOF Baseline SpO₂ Target 75–85%', 'Avoid excess high-flow O₂ unless needed; escalate immediately for hypercyanotic (Tet) spell.', 'WARN');
        if (kg) {
          addDose('Morphine / Ketamine (Spell)', 'Morphine ' + (0.05 * kg).toFixed(2) + '–' + (0.1 * kg).toFixed(2) + ' mg IV OR Ketamine ' + (0.5 * kg).toFixed(1) + '–' + (1 * kg).toFixed(1) + ' mg IV', 'Active Tet spell ladder');
          addDose('0.9% NaCl Bolus (Spell)', (10 * kg).toFixed(0) + '–' + (20 * kg).toFixed(0) + ' mL IV', 'Increase preload');
          addDose('Propranolol (Maintenance)', (0.5 * kg).toFixed(1) + '–' + (1 * kg).toFixed(1) + ' mg/kg/d', 'Oral prophylaxis', 'Propranolol');
        }
        const hb = numVal(dyn.hb);
        if (hb !== null && hb < 10) addOpt('Cyanotic CHD: Transfuse PRBC if Hb <10 g/dL', 'Current Hb ' + hb + ' g/dL — relative anaemia precipitates Tet spells!', 'CRITICAL');
      } else if (activeSubtypeId === 'duct-dep') {
        if (kg) {
          addDose('Prostin (PGE₁) Infusion', '0.05–0.1 mcg/kg/min', 'Keep ductus arteriosus open');
          addDose('Shock Bolus Cap', 'MAX ' + (5 * kg).toFixed(0) + '–' + (10 * kg).toFixed(0) + ' mL over 15 min', 'Cardiogenic shock cap (5–10 mL/kg)');
        }
        addOpt('PROSTIN APNOEA ALERT', 'Prepare intubation equipment immediately before starting PGE₁! Obtain 4-limb BP & urgent CMJAH/NMCH Cardiology.', 'CRITICAL');
      } else if (activeSubtypeId === 'myocarditis') {
        if (kg) {
          addDose('Fluid Bolus Cap', 'MAX ' + (5 * kg).toFixed(0) + '–' + (10 * kg).toFixed(0) + ' mL', 'Strict fluid lock');
          addDose('Dobutamine / IVIG', 'Dobutamine 5–20 mcg/kg/min | IVIG ' + (1 * kg).toFixed(1) + '–' + (2 * kg).toFixed(1) + ' g', 'Verify inotrope dilution badge');
        }
        addOpt('Avoid Steroids in Acute Viral Phase', 'Monitor Troponin T & arrhythmias; early PICU/Cardiology involvement.', 'WARN');
      } else if (activeSubtypeId === 'rhd') {
        if (kg) addDose('Benzathine Penicillin G IM q4w', kg < 20 ? '600 000 U IM q4w (<20 kg)' : '1.2 MU IM q4w (≥20 kg)', 'Secondary prophylaxis (SA STG Ch 4.4)');
        addOpt('ARF / RHD Notification', 'Complete SA Moderate/High-Risk Jones 2015 check, Category 2 NMC notification & RHD register.', 'INFO');
      } else if (activeSubtypeId === 'svt') {
        if (kg) {
          addDose('Shocked: Sync Cardioversion', '1st: ' + (1 * kg).toFixed(0) + ' J → 2nd: ' + (2 * kg).toFixed(0) + ' J → 3rd: ' + (4 * kg).toFixed(0) + ' J (max 200 J)', 'Synchronised!');
          addDose('Stable: Adenosine Rapid IV', '1st: ' + (0.1 * kg).toFixed(2) + ' mg → 2nd: ' + (0.2 * kg).toFixed(2) + ' mg → 3rd: ' + (0.3 * kg).toFixed(2) + ' mg', '100 → 200 → 300 mcg/kg');
        }
        addOpt('Vagal & WPW Safety', 'Use ice to face (NEVER eyeball pressure). Block Digoxin if WPW / pre-excitation suspected.', 'WARN');
      }
    }

    else if (pid === 'aki-renal') {
      const scr = numVal(dyn.scr);
      const bscr = numVal(dyn.baselineScr);
      const ht = numVal(dyn.heightCm);
      const k = numVal(dyn.potassium);
      if (scr !== null && ht !== null && scr > 0) {
        const egfr = (36.5 * ht) / scr;
        addDose('SI Revised Schwartz eGFR', egfr.toFixed(1) + ' mL/min/1.73m²', 'Formula: 36.5 × Ht [cm] / SCr [µmol/L] — DO NOT use US 0.413');
      }
      if (scr !== null && bscr !== null && bscr > 0) {
        const ratio = scr / bscr;
        const stage = ratio >= 3 ? 'KDIGO Stage 3' : ratio >= 2 ? 'KDIGO Stage 2' : ratio >= 1.5 ? 'KDIGO Stage 1' : 'No AKI by SCr ratio';
        addOpt('AKI Staging: ' + stage, 'SCr ratio ' + ratio.toFixed(2) + '× baseline (' + bscr + ' → ' + scr + ' µmol/L).', ratio >= 2 ? 'CRITICAL' : ratio >= 1.5 ? 'WARN' : 'GOOD');
      }
      if (activeSubtypeId === 'aki' && kg) addDose('Oliguric Insensible Allowance', (20 * kg).toFixed(0) + '–' + (30 * kg).toFixed(0) + ' mL/day + measured output', '20–30 mL/kg/d insensible');
      if (activeSubtypeId === 'nephrotic') {
        if (kg) {
          addDose('20% Albumin + Furosemide', 'Albumin ' + (1 * kg).toFixed(1) + ' g IV over 6h + Furosemide ' + (1 * kg).toFixed(1) + '–' + (2 * kg).toFixed(1) + ' mg IV', 'If severe symptomatic oedema/intravascular depletion');
          addDose('Prednisone (Induction)', Math.min(60, 2 * kg).toFixed(0) + ' mg/day PO', '2 mg/kg/d (max 60 mg)', 'Prednisone');
        }
        addOpt('Infection Flare Trap', 'Omit MMF during active infection — NEVER abruptly stop Prednisone (adrenal crisis risk)!', 'CRITICAL');
      }
      if (k !== null && k > 5.5) addOpt('Hyperkalaemia Alert (K⁺ >5.5 mmol/L)', 'Obtain ECG immediately & initiate SA STG hyperkalaemia protocol (Ca gluconate if ECG changes, salbutamol/insulin-dextrose).', 'CRITICAL');
    }

    else if (pid === 'uti') {
      if (kg) {
        if (!isNeonate) addDose('IV Ceftriaxone (≥29d)', (50 * kg).toFixed(0) + '–' + (75 * kg).toFixed(0) + ' mg/day IV', 'BLOCKED in neonates ≤28d', 'Ceftriaxone');
        addDose('IV Cefotaxime (Any age)', (100 * kg).toFixed(0) + '–' + (150 * kg).toFixed(0) + ' mg/day IV', 'Safe in neonates', 'Cefotaxime');
      }
      if (dyn.specimenMethod === 'Urine Bag (Invalid!)') addOpt('Invalid Urine Bag Sample', 'A urine bag CANNOT confirm UTI. Repeat via SPA, catheter, or clean catch before labelling UTI.', 'CRITICAL');
      addOpt('SA Resistance Guard', 'Avoid empiric Amoxicillin or Co-trimoxazole (high SA E. coli resistance). Step down to Cefalexin/Cefixime per culture.', 'WARN');
      if (ageM !== null && ageM < 24) addOpt('Renal Ultrasound Indicated (<2y)', 'Book renal/bladder US to screen for congenital anomalies (CAKUT/VUR).', 'INFO');
    }

    else if (pid === 'measles') {
      const vitA = (ageM !== null && ageM < 6) ? '50 000 IU' : (ageM !== null && ageM < 12) ? '100 000 IU' : '200 000 IU';
      addDose('Vitamin A (Days 1 & 2)', vitA + ' PO on Day 1 & Day 2', dyn.eyeSigns === 'Yes' ? '+ Day 14 dose (eye signs present!)' : 'Standard 2-dose SA STG schedule');
      if (dyn.nmcDone !== 'Yes') addOpt('Category 1 NMC Notification Pending', 'Maintain airborne N95 isolation and submit Category 1 NMC notification within 24 hours.', 'CRITICAL');
      if (dyn.eyeSigns === 'Yes') addOpt('Corneal / Eye Signs', 'Give 3rd Vitamin A dose on Day 14 + urgent Ophthalmology review & topical chloramphenicol.', 'CRITICAL');
    }

    else if (pid === 'tb-hiv-complication') {
      if (dyn.onDtg === 'Yes — OD' && dyn.tbRegimen && dyn.tbRegimen !== 'None') addOpt('DTG–Rifampicin Interaction!', 'Patient is on Rifampicin + OD DTG — DOUBLE DTG to TWICE DAILY (BD) for duration of TB tx + 2 weeks after.', 'CRITICAL');
      const alt = numVal(dyn.altVal);
      if (alt !== null && alt > 120) addOpt('Possible DILI (ALT >120 U/L)', 'Stop hepatotoxic RHZ immediately and switch to liver-sparing regimen while monitoring ALT/bilirubin.', 'CRITICAL');
    }

    else if (pid === 'meningitis') {
      if (isNeonate) addOpt('BLOCKED: Ceftriaxone in Neonate', 'Use Cefotaxime + Ampicillin in neonates ≤28 days.', 'CRITICAL');
      addOpt('Pre-Discharge Audiology & Weekly OFC', 'Do not discharge without booking hearing screen (audiology) and baseline head circumference.', 'INFO');
    }

    else if (pid === 'dka') {
      if (kg) addDose('Hypo Rescue (if BG <4)', (2 * kg).toFixed(1) + ' mL 10% DW IV', 'Do NOT stop insulin; verify SA STG Ch 7.6', 'Dextrose');
      const na = numVal(dyn.sodium);
      if (na !== null && hgt !== null && hgt > 5.6) addDose('Corrected Na⁺ (SI)', (na + 0.3 * (hgt - 5.6)).toFixed(1) + ' mmol/L', 'Formula: Na + 0.3 × (BG - 5.6)');
      if (hgt !== null && hgt <= 14) addOpt('2-Bag Dextrose Switch (BG ≤14 mmol/L)', 'Add dextrose-containing fluid bag (5–10%) to prevent hypoglycaemia while clearing ketones.', 'WARN');
      if (gcs !== null && gcs < 13) addOpt('Cerebral Oedema Alert', 'Administer hypertonic saline (3% or 5% NaCl per unit stock) or Mannitol IMMEDIATELY + call PICU!', 'CRITICAL', { varianceNote: 'SA STG hypoglycaemia: 2 mL/kg 10% DW vs APLS 3 mL/kg; check 3% vs 5% NaCl stock.' });
    }

    else if (pid === 't1dm-non-dka') {
      const tdd = numVal(dyn.tddPerKg) || 0.7;
      if (kg) {
        const totalU = tdd * kg;
        addDose('Total Daily Dose (' + tdd + ' U/kg/d)', totalU.toFixed(1) + ' U/day', 'Basal 40–50%: ' + (totalU * 0.45).toFixed(1) + ' U | Bolus 50–60%: ' + (totalU * 0.55).toFixed(1) + ' U');
        addDose('Severe Hypo IV Rescue', (2 * kg).toFixed(1) + ' mL 10% DW IV', 'Conscious mild hypo: 15 g fast oral carbs');
      }
      const ket = numVal(dyn.ketones);
      if (ket !== null && ket >= 3.0) addOpt('High Ketones (≥3.0 mmol/L)', 'Check venous blood gas immediately — escalate to DKA Engine if pH <7.3 or HCO₃ <15!', 'CRITICAL');
    }

    else if (pid === 'seizures-status-epilepticus') {
      if (dyn.benzoCount === '≥3') addOpt('Max 2 Benzodiazepines Exceeded!', 'Do NOT give a 3rd benzodiazepine (respiratory arrest risk) — escalate immediately to 2nd-line AED (Phenytoin in 0.9% NaCl ONLY or Levetiracetam/Phenobarbitone).', 'CRITICAL');
      if (ageM !== null && ageM < 18 && temp !== null && temp >= 38) addOpt('CHBAH <18m Febrile Seizure LP Rule', 'Low threshold to perform LP in infants <18 months with febrile seizure unless contraindicated.', 'INFO');
    }

    else if (pid === 'anaemia-ida') {
      const hb = numVal(dyn.hb);
      const wcc = numVal(dyn.wcc);
      const sam = dyn.samPresent === 'Yes';
      if (wcc !== null && wcc > 100) addOpt('HYPERLEUKOCYTOSIS (WCC >100) — BLOCK PRBC!', 'DO NOT transfuse packed red cells casually — high risk of fatal leukostasis. Urgent Haem-Onc call!', 'CRITICAL');
      else if (hb !== null && kg) {
        if (sam && hb < 4) addOpt('SAM Severe Anaemia (Hb <4 g/dL)', 'Cautious PRBC ' + (10 * kg).toFixed(0) + ' mL slowly over 3–4h + Furosemide ' + (1 * kg).toFixed(1) + ' mg IV.', 'CRITICAL');
        else if (!sam && hb < 7 && dyn.anaemiaSymptoms !== 'Well / Compensated') addOpt('Symptomatic Severe Anaemia (Hb <7 g/dL)', 'PRBC ' + (10 * kg).toFixed(0) + '–' + (15 * kg).toFixed(0) + ' mL over 3–4h.', 'CRITICAL');
      }
      if (sam) addOpt('STOP Iron in SAM Stabilisation', 'Withhold elemental iron until Rehabilitation phase.', 'CRITICAL');
      else if (kg && activeSubtypeId === 'ida') addDose('Elemental Iron (PO)', (3 * kg).toFixed(0) + '–' + (6 * kg).toFixed(0) + ' mg/day elemental', 'Continue 3 months after Hb normalises; limit cow’s milk <500 mL/d', 'Iron');
    }

    else if (pid === 'kawasaki-disease') {
      if (kg) {
        addDose('IVIG (2 g/kg)', (2 * kg).toFixed(1) + ' g IV over 10–12h', 'Single infusion');
        addDose('Aspirin High / Low', 'High: ' + (30 * kg).toFixed(0) + '–' + (50 * kg).toFixed(0) + ' mg/d | Low: ' + (3 * kg).toFixed(0) + '–' + (5 * kg).toFixed(0) + ' mg/d', 'Step down to low when afebrile ≥48h', 'Aspirin');
      }
      if (dyn.ivigStatus === 'Refractory Fever >36h') addOpt('Refractory Kawasaki (>36h Post-IVIG)', 'Give 2nd IVIG / Methylprednisolone + urgent Paediatric Cardiology consult.', 'CRITICAL');
      addOpt('Defer Live Vaccines for 11 Months', 'Measles / MR / MMR / Varicella MUST be deferred 11 months after IVIG — document clearly on SA RtHB!', 'WARN');
    }

    else if (pid === 'scan-social') {
      const hrs = numVal(dyn.hoursSinceAssault);
      if (activeSubtypeId === 'sexual' && hrs !== null) {
        const windows = [
          hrs <= 12 ? 'Oral ≤12h ✓' : 'Oral >12h',
          hrs <= 24 ? 'Anal ≤24h ✓' : 'Anal >24h',
          hrs <= 72 ? 'Genital pre-pubertal ≤72h ✓' : 'Genital pre-pubertal >72h',
          hrs <= 120 ? 'Genital pubertal ≤120h ✓' : 'Genital pubertal >120h'
        ];
        addOpt('SAECK Forensic Windows', windows.join(' • '), hrs <= 72 ? 'WARN' : 'INFO');
        if (hrs < 72 && dyn.hivPepStarted !== 'Yes') addOpt('START HIV PEP NOW (<72h Window!)', 'Time-critical 28-day HIV PEP + STI PEP + emergency contraception (if indicated).', 'CRITICAL');
      }
      if (kg) {
        const ceft = kg < 45 ? '125 mg IM stat' : '250 mg IM stat';
        addDose('STI PEP Bundle', 'Ceftriaxone ' + ceft + ' + Azithromycin ' + Math.min(1000, 20 * kg).toFixed(0) + ' mg PO stat + Metronidazole', 'Check age/weight & TCC protocol');
      }
      if (dyn.form22Done !== 'Yes') addOpt('MANDATORY: Complete Form 22 (Sec 110)', 'Omitting Form 22 mandatory reporting is a criminal offence under the Children’s Act.', 'CRITICAL');
      if (dyn.safePlaceConfirmed !== 'Yes') addOpt('HARD DISCHARGE LOCK: Unsafe / Unconfirmed Placement', 'NEVER discharge until Social Worker / DSD confirms safe home or Place of Safety court order.', 'CRITICAL');
    }

    else if (pid === 'burns') {
      const tbsa = numVal(dyn.tbsaPct);
      const hrs = numVal(dyn.hoursSinceBurn) || 0;
      if (kg && tbsa !== null && tbsa > 0) {
        const parkland = 4 * kg * tbsa;
        const rem8 = Math.max(1, 8 - hrs);
        addDose('Parkland Total (24h — SA STG)', parkland.toFixed(0) + ' mL RL (4 mL × kg × %TBSA)', 'First half over remaining 8h + maintenance');
        if (hrs < 8) addDose('First-Half Rate', ((parkland / 2) / rem8).toFixed(1) + ' mL/h', 'Over remaining ' + rem8.toFixed(1) + 'h (+ maintenance)');
      }
      if (dyn.form22Done !== 'Yes') addOpt('NAI / Form 22 Check', 'Always screen mechanism vs burn pattern for Non-Accidental Injury.', 'INFO');
    }

    else if (pid === 'general-abcde') {
      if (kg) {
        addDose('4/2/1 Maintenance', (hollidaySegarDay(kg) / 24).toFixed(1) + ' mL/h (' + hollidaySegarDay(kg).toFixed(0) + ' mL/d)', 'Check cardiac / SAM / renal lock before ordering');
        addDose('Standard Fluid Bolus', (20 * kg).toFixed(0) + ' mL isotonic (20 mL/kg)', 'Use 5–10 mL/kg if cardiac; avoid in SAM!');
      }
    }

    const dcChecked = bed.dischargeChecked || {};
    const condItems = (profile.dischargeCriteria || []).map((text, i) => ({
      id: 'dc_' + pid + '_' + i,
      label: text,
      isUniversal: false,
      checked: !!dcChecked['dc_' + pid + '_' + i]
    }));
    const univItems = UNIVERSAL_SA_DISCHARGE_CHECKS.map(u => ({
      id: u.id,
      label: u.label,
      isUniversal: true,
      checked: !!dcChecked[u.id]
    }));
    const allItems = [...condItems, ...univItems];
    const blockers = allItems.filter(it => !it.checked);
    const hardLocked = Boolean(schema.hardDischargeLock && blockers.length > 0) ||
      (pid === 'scan-social' && (dyn.safePlaceConfirmed !== 'Yes' || dyn.form22Done !== 'Yes'));

    return {
      weightCheck: wRes,
      activeSubtypeId,
      activeSubtype,
      subtypes,
      stgBadge,
      stgSectionId,
      stgSectionTitle: stgSectionObj ? stgSectionObj.title : '',
      varianceNote,
      vitalFlags,
      doseLines,
      optimisations,
      dischargeGate: {
        ready: blockers.length === 0 && !hardLocked,
        hardLocked,
        blockersRemaining: blockers.length,
        blockers,
        items: allItems
      }
    };
  }

  function setBedSubtype(bedId, subtypeId) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed.subtypeId = String(subtypeId || '');
    saveState(state);
    rerender();
  }

  function updateDynamicField(bedId, key, value, shouldRender) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    if (!bed.dynamicInputs || typeof bed.dynamicInputs !== 'object') bed.dynamicInputs = {};
    bed.dynamicInputs[key] = value;
    saveState(state);
    if (shouldRender !== false) rerender();
  }

  function toggleDischargeCheck(bedId, itemId) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    if (!bed.dischargeChecked || typeof bed.dischargeChecked !== 'object') bed.dischargeChecked = {};
    bed.dischargeChecked[itemId] = !bed.dischargeChecked[itemId];
    saveState(state);
    rerender();
  }

  function addOptimisationToPlan(bedId, text) {
    appendManagementConsideration(bedId, text);
  }

  function openInStgSection(sectionId) {
    if (!global.HUB || typeof global.HUB.navigate !== 'function') return;
    global.HUB.navigate('stg-eml');
    if (sectionId && global.STG_MODULE && typeof global.STG_MODULE.selectSection === 'function') {
      setTimeout(() => global.STG_MODULE.selectSection(sectionId), 60);
    }
  }

  function searchStgForDiagnosis(query) {
    if (global.SMART_SEARCH && typeof global.SMART_SEARCH.open === 'function') {
      global.SMART_SEARCH.open(query || '');
      return;
    }
    if (global.HUB && typeof global.HUB.navigate === 'function') {
      global.HUB.navigate('stg-eml');
    }
  }

  function renderDynamicWorkspaceHtml(bed, p) {
    const ev = evaluateCondition(bed, p);
    const schema = p.dynamicSchema || {};
    const fields = Array.isArray(schema.fields) ? schema.fields : ['spo2', 'rr', 'hr', 'temp', 'hgt', 'crt', 'gcs', 'bp', 'currentMedsText'];
    const dyn = bed.dynamicInputs || {};

    const subtypeHtml = ev.subtypes.length ? `
      <div class="space-y-1.5">
        <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Subtype / Lesion / Organ System (Reconfigures Targets &amp; Drugs)</div>
        <div class="flex flex-wrap gap-1.5">
          ${ev.subtypes.map(st => {
            const active = st.id === ev.activeSubtypeId;
            return `<button type="button" onclick="WARD_ROUND_MODULE.setBedSubtype('${esc(bed.id)}', '${esc(st.id)}')" class="min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-extrabold transition ${active ? 'bg-teal-700 border-teal-700 text-white shadow-sm' : 'bg-white border-slate-300 text-slate-700 hover:bg-teal-50'}">${esc(st.label)}</button>`;
          }).join('')}
        </div>
      </div>
    ` : '';

    const inputsHtml = fields.map(k => {
      const def = DYNAMIC_FIELD_DEFS[k] || { label: k, type: 'text', placeholder: '' };
      const val = dyn[k] !== undefined && dyn[k] !== null ? String(dyn[k]) : '';
      if (def.type === 'select') {
        return `<div>
          <label class="block text-[10px] font-bold uppercase text-slate-500 mb-0.5">${esc(def.label)}</label>
          <select onchange="WARD_ROUND_MODULE.updateDynamicField('${esc(bed.id)}', '${esc(k)}', this.value)" class="w-full min-h-[44px] px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-900">
            <option value="">— Select —</option>
            ${(def.options || []).map(opt => `<option value="${esc(opt)}" ${val === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
          </select>
        </div>`;
      }
      return `<div>
        <label class="block text-[10px] font-bold uppercase text-slate-500 mb-0.5">${esc(def.label)}</label>
        <input type="${def.type || 'text'}" ${def.step ? `step="${def.step}"` : ''} value="${esc(val)}" placeholder="${esc(def.placeholder || '')}"
          onchange="WARD_ROUND_MODULE.updateDynamicField('${esc(bed.id)}', '${esc(k)}', this.value)"
          class="w-full min-h-[44px] px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-900" />
      </div>`;
    }).join('');

    const dcBadge = ev.dischargeGate.hardLocked
      ? `<span class="px-2.5 py-1 rounded-full bg-rose-600 text-white text-[11px] font-extrabold">HARD SAFETY LOCK — ${ev.dischargeGate.blockersRemaining} Blockers</span>`
      : ev.dischargeGate.ready
        ? '<span class="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-extrabold">MEETS DISCHARGE CRITERIA ✓</span>'
        : `<span class="px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 text-[11px] font-extrabold">NOT READY — ${ev.dischargeGate.blockersRemaining} Blockers Remaining</span>`;

    return `
      <!-- LIVE DYNAMIC CLINICAL ENGINE -->
      <div class="bg-white border-2 border-teal-500/70 rounded-3xl p-4 sm:p-5 shadow-sm space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-700">Live Bedside Optimisation Engine</div>
            <div class="flex flex-wrap items-center gap-2 mt-1">
              <span class="px-2 py-0.5 rounded-md bg-teal-100 border border-teal-300 text-teal-900 text-[10px] font-extrabold">${esc(ev.stgBadge)}</span>
              ${ev.stgSectionId
                ? `<button type="button" onclick="WARD_ROUND_MODULE.openInStgSection('${esc(ev.stgSectionId)}')" class="text-[11px] font-extrabold text-sky-700 hover:underline">Open in SA STG Explorer →</button>`
                : `<button type="button" onclick="WARD_ROUND_MODULE.searchStgForDiagnosis('${esc(bed.diagnosis || p.name)}')" class="text-[11px] font-extrabold text-sky-700 hover:underline">Search SA STG &amp; CHBAH 2024 →</button>`
              }
            </div>
            ${ev.varianceNote ? `<div class="mt-1.5 text-[11px] px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-300 text-amber-900"><strong>Tertiary / Unit Variance:</strong> ${esc(ev.varianceNote)}</div>` : ''}
          </div>
          ${!ev.weightCheck.valid ? `<span class="px-2.5 py-1 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 text-[11px] font-extrabold">${esc(ev.weightCheck.error)}</span>` : `<span class="px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-[11px] font-extrabold">Weight: ${ev.weightCheck.weightKg} kg</span>`}
        </div>

        ${subtypeHtml}

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
          ${inputsHtml}
        </div>

        ${ev.vitalFlags.length ? `
          <div class="p-3 rounded-2xl bg-rose-50 border border-rose-300 space-y-1">
            <div class="text-[11px] font-extrabold uppercase text-rose-800">Abnormal Vital Flags</div>
            <div class="flex flex-wrap gap-1.5">
              ${ev.vitalFlags.map(vf => `<span class="px-2 py-0.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold">${esc(vf)}</span>`).join('')}
            </div>
          </div>
        ` : ''}

        ${ev.doseLines.length ? `
          <div class="space-y-1.5">
            <div class="text-[11px] font-extrabold uppercase text-slate-600">Actual Weight-Based Doses &amp; Targets</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${ev.doseLines.map(dl => `
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-2">
                  <div>
                    <div class="text-xs font-extrabold text-slate-900">${esc(dl.drug)}: <span class="text-teal-700">${esc(dl.calcText)}</span></div>
                    ${dl.note ? `<div class="text-[10px] text-slate-600 mt-0.5">${esc(dl.note)}</div>` : ''}
                  </div>
                  <button type="button" onclick="WARD_ROUND_MODULE.addOptimisationToPlan('${esc(bed.id)}', '${esc((dl.drug + ': ' + dl.calcText).replace(/'/g, ''))}')" class="shrink-0 min-h-[36px] px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[10px] font-extrabold">+ Add to Plan</button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${ev.optimisations.length ? `
          <div class="space-y-2">
            <div class="text-[11px] font-extrabold uppercase text-slate-600">Live Optimisations &amp; Next Clinical Step</div>
            ${ev.optimisations.map(opt => {
              const cls = opt.severity === 'CRITICAL' ? 'bg-rose-50 border-rose-300 text-rose-950' : opt.severity === 'WARN' ? 'bg-amber-50 border-amber-300 text-amber-950' : opt.severity === 'GOOD' ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-sky-50 border-sky-200 text-sky-950';
              return `<div class="p-3 rounded-2xl border ${cls} space-y-1">
                <div class="flex flex-wrap items-start justify-between gap-2">
                  <div class="text-xs font-extrabold">${esc(opt.title)}</div>
                  <button type="button" onclick="WARD_ROUND_MODULE.addOptimisationToPlan('${esc(bed.id)}', '${esc(opt.addToPlanText.replace(/'/g, ''))}')" class="min-h-[36px] px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-extrabold">+ Add to Plan</button>
                </div>
                <div class="text-xs">${esc(opt.detail)}</div>
                <div class="flex flex-wrap items-center gap-2 pt-0.5 text-[10px]">
                  <span class="font-bold opacity-80">${esc(opt.stgRef)}</span>
                  ${opt.sectionId ? `<button type="button" onclick="WARD_ROUND_MODULE.openInStgSection('${esc(opt.sectionId)}')" class="underline font-bold">Open in SA STG Explorer →</button>` : ''}
                  ${opt.varianceNote ? `<span class="px-1.5 py-0.5 rounded bg-amber-200/80 text-amber-950 font-semibold">Tertiary / Unit Variance: ${esc(opt.varianceNote)}</span>` : ''}
                </div>
              </div>`;
            }).join('')}
          </div>
        ` : ''}
      </div>

      <!-- DYNAMIC DISCHARGE READINESS GATE -->
      <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">When to Discharge &amp; Points to Consider</div>
            <div class="text-xs text-slate-500">Interactive condition-specific + universal South African discharge gate</div>
          </div>
          ${dcBadge}
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          ${ev.dischargeGate.items.map(it => `
            <label class="flex items-start gap-2.5 p-2.5 rounded-xl border min-h-[44px] cursor-pointer ${it.checked ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-slate-50 border-slate-200 text-slate-800'}">
              <input type="checkbox" ${it.checked ? 'checked' : ''} onchange="WARD_ROUND_MODULE.toggleDischargeCheck('${esc(bed.id)}', '${esc(it.id)}')" class="mt-0.5 w-4 h-4 accent-teal-700" />
              <span class="text-xs font-semibold">${it.isUniversal ? '<span class="text-[10px] font-extrabold uppercase text-teal-700 mr-1">[SA]</span>' : ''}${esc(it.label)}</span>
            </label>
          `).join('')}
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

        ${renderDynamicWorkspaceHtml(bed, p)}

        <!-- 1. What Matters Today (Collapsed Reference Summary) -->
        <details class="bg-slate-50 border border-slate-200 rounded-2xl p-3">
          <summary class="cursor-pointer text-xs font-extrabold uppercase tracking-wider text-teal-800">Reference Summary ▾</summary>
          <div class="mt-3">
        <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
          <h4 class="text-sm font-extrabold uppercase tracking-wider text-teal-800">1. What Matters Today</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <div class="font-extrabold text-slate-900 mb-1">Main Problem</div>
              <p class="text-slate-700 leading-relaxed">${esc((p.whatMattersToday && p.whatMattersToday.mainProblem) || p.baselineReason || '')}</p>
            </div>
            <div class="p-3 rounded-2xl bg-rose-50/70 border border-rose-200">
              <div class="font-extrabold text-rose-900 mb-1">Key Severity Indicators</div>
              <p class="text-rose-950 leading-relaxed">${esc((p.whatMattersToday && (p.whatMattersToday.severityIndicators || p.whatMattersToday.keyRisks)) || '')}</p>
            </div>
            <div class="p-3 rounded-2xl bg-amber-50/70 border border-amber-200">
              <div class="font-extrabold text-amber-950 mb-1">Active Risks</div>
              <p class="text-amber-950 leading-relaxed">${esc((p.whatMattersToday && (p.whatMattersToday.activeRisks || p.whatMattersToday.keyRisks)) || '')}</p>
            </div>
            <div class="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200">
              <div class="font-extrabold text-emerald-950 mb-1">Improvement vs. Deterioration</div>
              <p class="text-emerald-950 leading-relaxed">${esc((p.whatMattersToday && (p.whatMattersToday.improvementVsDeterioration || p.whatMattersToday.reviewPriorities)) || '')}</p>
            </div>
          </div>
        </div>

          </div>
        </details>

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
    openLinkedTool,
    evaluateCondition,
    setBedSubtype,
    updateDynamicField,
    toggleDischargeCheck,
    addOptimisationToPlan,
    openInStgSection,
    searchStgForDiagnosis
  };
})(typeof window !== 'undefined' ? window : globalThis);
