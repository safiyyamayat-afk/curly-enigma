/* Mayat Study Hub — At Work: Start Ward Rounds Workflow (Stages A–D) */
(function (global) {
  'use strict';

  const STORAGE_BASE = 'mayat_hub_ward_rounds_v1';
  const DEFAULT_BED_COUNT = 20;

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
        id: 'general-paediatric-abcde',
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
      version: 1,
      stage: 'entry', // 'entry' | 'prioritised' | 'card' | 'management'
      activeBedId: null,
      showOnlyOccupied: false,
      prioritisedOrder: [], // optional manual clinician order of bedIds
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
   * Optional manualOrder: clinician up/down override list of bedIds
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
    const acuityStr = bed.acuity ? bed.acuity : 'NOT DOCUMENTED (Auto-prioritised by condition)';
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
  }

  function findBed(state, bedId) {
    return (state.beds || []).find(b => b.id === bedId) || null;
  }

  // ==================== STATE MUTATIONS ====================
  function updateBedField(bedId, field, value) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed[field] = value;
    state.prioritisedOrder = []; // reset manual order when clinical inputs change
    saveState(state);
    if (field === 'acuity' || field === 'weightKg' || field === 'diagnosis') {
      // Lightweight re-render only on blur/change, not on every keystroke
      rerender();
    }
  }

  function updateBedFieldSilent(bedId, field, value) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed[field] = value;
    saveState(state);
  }

  function updateBedDetail(bedId, key, value, shouldRender) {
    const state = loadState();
    const bed = findBed(state, bedId);
    if (!bed) return;
    bed.details = bed.details || {};
    bed.details[key] = value;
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

  function toggleShowOnlyOccupied() {
    const state = loadState();
    state.showOnlyOccupied = !state.showOnlyOccupied;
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

  function moveBedEntry(bedId, dir) {
    const state = loadState();
    const idx = state.beds.findIndex(b => b.id === bedId);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= state.beds.length) return;
    const tmp = state.beds[idx];
    state.beds[idx] = state.beds[target];
    state.beds[target] = tmp;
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

  function startRounds() {
    const state = loadState();
    const occupied = state.beds.filter(isBedOccupied);
    if (!occupied.length) {
      if (typeof global.alert === 'function') {
        global.alert('Enter at least one patient working diagnosis (e.g., Bed 1: Bronchiolitis) before starting rounds.');
      }
      return;
    }
    state.stage = 'prioritised';
    saveState(state);
    rerender();
    if (typeof global.scrollTo === 'function') global.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function endRounds(skipConfirm) {
    if (!skipConfirm && typeof global.confirm === 'function') {
      if (!global.confirm('End Rounds and clear all beds from this session? This cannot be undone.')) return;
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
        target.ageUnit = sb.ageUnit === 'yrs' ? 'y' : (sb.ageUnit === 'mos' ? 'm' : (sb.ageUnit === 'wks' ? 'w' : 'd'));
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
        label: 'RED • SEE FIRST'
      };
    }
    if (tier === 'AMBER') {
      return {
        badge: 'bg-amber-500 text-slate-950 border-amber-600',
        soft: 'bg-amber-50 border-amber-300 text-amber-950',
        border: 'border-l-4 border-l-amber-500 border-amber-200 bg-amber-50/25',
        label: 'AMBER • HIGH WATCH'
      };
    }
    return {
      badge: 'bg-emerald-600 text-white border-emerald-700',
      soft: 'bg-emerald-50 border-emerald-300 text-emerald-950',
      border: 'border-l-4 border-l-emerald-600 border-emerald-200 bg-emerald-50/20',
      label: 'GREEN • ROUTINE'
    };
  }

  function renderStepper(state) {
    const occupiedCount = state.beds.filter(isBedOccupied).length;
    const steps = [
      { id: 'entry', num: '1', label: 'Patient List', enabled: true },
      { id: 'prioritised', num: '2', label: 'Round Order (' + occupiedCount + ')', enabled: occupiedCount > 0 },
      { id: 'card', num: '3', label: 'Rounding Card', enabled: !!state.activeBedId },
      { id: 'management', num: '4', label: 'Management & Note', enabled: !!state.activeBedId }
    ];
    return `
      <div class="flex flex-wrap items-center gap-1.5 bg-white border border-slate-200 rounded-2xl p-2 shadow-sm">
        ${steps.map(s => {
          const active = state.stage === s.id;
          const cls = active
            ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
            : (s.enabled
              ? 'bg-slate-50 hover:bg-teal-50 text-slate-700 border-slate-200'
              : 'bg-slate-50 text-slate-400 border-slate-100 cursor-not-allowed opacity-60');
          return `<button type="button" ${s.enabled ? `onclick="WARD_ROUND_MODULE.setStage('${s.id}')"` : 'disabled'} class="flex-1 min-w-[110px] px-3 py-2 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${cls}">
            <span class="w-5 h-5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'} text-[11px] flex items-center justify-center font-extrabold">${s.num}</span>
            <span>${esc(s.label)}</span>
          </button>`;
        }).join('')}
      </div>
    `;
  }

  // ==================== STAGE A: FAST-ENTRY PATIENT LIST ====================
  function renderStageA(state) {
    const data = getData();
    const occupiedCount = state.beds.filter(isBedOccupied).length;
    const visibleBeds = state.showOnlyOccupied ? state.beds.filter(isBedOccupied) : state.beds;
    const savedWorkBedsCount = (global.WARD_BEDS_MODULE && typeof global.WARD_BEDS_MODULE.getBeds === 'function')
      ? global.WARD_BEDS_MODULE.getBeds().length
      : 0;

    const datalistHtml = `
      <datalist id="wr-condition-datalist">
        ${(data.CONDITIONS || []).map(c => `<option value="${esc(c.name)}"></option>`).join('')}
      </datalist>
    `;

    const rowsHtml = visibleBeds.map((bed, idx) => {
      const occ = isBedOccupied(bed);
      const wCheck = validateWeight(bed.weightKg);
      const flags = Array.isArray(bed.redFlags) ? bed.redFlags : [];
      const d = bed.details || {};
      const hasDetails = Boolean(d.background || d.obs || d.respSupport || d.feedingHydration || d.results || d.overnightEvents || d.outstandingTasks || d.seniorReview);

      return `
        <div class="rounded-2xl border ${occ ? 'border-teal-300 bg-white shadow-sm' : 'border-slate-200 bg-slate-50/70'} p-3 sm:p-4 space-y-3 transition">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-lg ${occ ? 'bg-teal-700 text-white' : 'bg-slate-200 text-slate-700'} text-xs font-extrabold">${esc(bed.bedLabel)}</span>
              ${d.seniorReview ? '<span class="px-2 py-0.5 rounded-full bg-purple-100 text-purple-900 border border-purple-300 text-[10px] font-extrabold">SENIOR REVIEW</span>' : ''}
              ${flags.length ? `<span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300 text-[10px] font-extrabold">${flags.length} RED FLAG${flags.length > 1 ? 'S' : ''}</span>` : ''}
            </div>
            <div class="flex items-center gap-1">
              <button type="button" onclick="WARD_ROUND_MODULE.moveBedEntry('${esc(bed.id)}', -1)" title="Move Up" class="px-2 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-600">↑</button>
              <button type="button" onclick="WARD_ROUND_MODULE.moveBedEntry('${esc(bed.id)}', 1)" title="Move Down" class="px-2 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-600">↓</button>
              <button type="button" onclick="WARD_ROUND_MODULE.toggleDetailsDrawer('${esc(bed.id)}')" class="px-2.5 py-1 rounded-lg border ${bed.detailsOpen || hasDetails ? 'border-teal-400 bg-teal-50 text-teal-900' : 'border-slate-200 bg-white text-slate-700'} hover:bg-teal-50 text-[11px] font-bold">
                ${bed.detailsOpen ? 'Hide Details ▴' : (hasDetails ? 'Details ✓ ▾' : 'Details ▾')}
              </button>
              ${occ ? `<button type="button" onclick="WARD_ROUND_MODULE.clearBed('${esc(bed.id)}')" class="px-2 py-1 rounded-lg border border-amber-200 bg-white hover:bg-amber-50 text-amber-800 text-[11px] font-semibold">Clear</button>` : ''}
              ${state.beds.length > 1 ? `<button type="button" onclick="WARD_ROUND_MODULE.removeBed('${esc(bed.id)}')" title="Remove Bed" class="px-2 py-1 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-rose-700 text-[11px] font-semibold">✕</button>` : ''}
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <div class="sm:col-span-5">
              <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Working Diagnosis (Search or Free-Text)</label>
              <input type="text" list="wr-condition-datalist" value="${esc(bed.diagnosis)}"
                placeholder="e.g., Bronchiolitis, SAM, DKA, PSBI..."
                oninput="WARD_ROUND_MODULE.updateBedFieldSilent('${esc(bed.id)}', 'diagnosis', this.value)"
                onchange="WARD_ROUND_MODULE.updateBedField('${esc(bed.id)}', 'diagnosis', this.value)"
                class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>

            <div class="sm:col-span-3">
              <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Quick Acuity (Optional)</label>
              <select onchange="WARD_ROUND_MODULE.updateBedField('${esc(bed.id)}', 'acuity', this.value)"
                class="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="" ${!bed.acuity ? 'selected' : ''}>Auto (by condition)</option>
                <option value="UNSTABLE" ${bed.acuity === 'UNSTABLE' ? 'selected' : ''}>Unstable (Red Flag)</option>
                <option value="CONCERNING" ${bed.acuity === 'CONCERNING' ? 'selected' : ''}>Concerning</option>
                <option value="STABLE" ${bed.acuity === 'STABLE' ? 'selected' : ''}>Stable</option>
              </select>
            </div>

            <div class="sm:col-span-2">
              <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Age (Opt.)</label>
              <div class="flex gap-1">
                <input type="text" inputmode="decimal" value="${esc(bed.age)}" placeholder="e.g. 6"
                  oninput="WARD_ROUND_MODULE.updateBedFieldSilent('${esc(bed.id)}', 'age', this.value)"
                  class="w-full min-w-0 px-2 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold" />
                <select onchange="WARD_ROUND_MODULE.updateBedFieldSilent('${esc(bed.id)}', 'ageUnit', this.value)"
                  class="px-1.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold">
                  <option value="d" ${bed.ageUnit === 'd' ? 'selected' : ''}>d</option>
                  <option value="w" ${bed.ageUnit === 'w' ? 'selected' : ''}>w</option>
                  <option value="m" ${bed.ageUnit === 'm' ? 'selected' : ''}>m</option>
                  <option value="y" ${bed.ageUnit === 'y' ? 'selected' : ''}>y</option>
                </select>
              </div>
            </div>

            <div class="sm:col-span-2">
              <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Weight kg (Opt.)</label>
              <input type="text" inputmode="decimal" value="${esc(bed.weightKg)}" placeholder="0.4–130"
                oninput="WARD_ROUND_MODULE.updateBedFieldSilent('${esc(bed.id)}', 'weightKg', this.value)"
                onchange="WARD_ROUND_MODULE.updateBedField('${esc(bed.id)}', 'weightKg', this.value)"
                class="w-full px-2.5 py-2 rounded-xl border ${(!wCheck.empty && !wCheck.valid) ? 'border-rose-500 bg-rose-50 text-rose-900' : 'border-slate-300 bg-white'} text-xs font-semibold" />
              ${(!wCheck.empty && !wCheck.valid) ? `<div class="text-[10px] font-bold text-rose-700 mt-0.5">${esc(wCheck.error)}</div>` : ''}
            </div>
          </div>

          <div class="space-y-1">
            <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500">1-Tap Red-Flag Chips (Optional — Immediately Overrides Priority to RED)</div>
            <div class="flex flex-wrap gap-1.5">
              ${(data.RED_FLAG_CHIPS || []).map(chip => {
                const active = flags.includes(chip.id);
                return `<button type="button" onclick="WARD_ROUND_MODULE.toggleRedFlag('${esc(bed.id)}', '${esc(chip.id)}')"
                  class="px-2.5 py-1 rounded-full border text-[11px] font-bold transition ${active ? 'bg-rose-600 text-white border-rose-700 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300 hover:bg-rose-50'}">
                  ${active ? '● ' : ''}${esc(chip.label)}
                </button>`;
              }).join('')}
            </div>
          </div>

          ${bed.detailsOpen ? `
            <div class="pt-3 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-slate-50/80 -mx-3 sm:-mx-4 px-3 sm:px-4 pb-2 rounded-b-2xl">
              <div>
                <label class="block font-bold text-slate-700 mb-1">Clinical Background &amp; Comorbidities</label>
                <textarea rows="2" placeholder="HIV/TB exposure, prematurity, CHD, prior admissions..."
                  oninput="WARD_ROUND_MODULE.updateBedDetail('${esc(bed.id)}', 'background', this.value, false)"
                  class="w-full px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white">${esc(d.background)}</textarea>
              </div>
              <div>
                <label class="block font-bold text-slate-700 mb-1">Observations &amp; Trends (SI units: °C, mmol/L, SpO₂ %)</label>
                <textarea rows="2" placeholder="HR, RR, SpO₂, Temp °C, BP, Glucose mmol/L, CRT..."
                  oninput="WARD_ROUND_MODULE.updateBedDetail('${esc(bed.id)}', 'obs', this.value, false)"
                  class="w-full px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white">${esc(d.obs)}</textarea>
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
                <label class="block font-bold text-slate-700 mb-1">Investigation Results (SI units: mmol/L, µmol/L)</label>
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
                <input type="text" value="${esc(d.outstandingTasks)}" placeholder="Chase 48h BC, repeat TSB, dietician review..."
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
      `;
    }).join('');

    return `
      ${datalistHtml}
      <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="text-base font-extrabold text-slate-900">Stage A — Fast-Entry Ward Patient List</h3>
            <p class="text-xs text-slate-600">Type just a working diagnosis per occupied bed and tap <strong>Start Rounds</strong> — empty beds are automatically skipped. Add red flags, acuity, weight, or details anytime.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            ${savedWorkBedsCount > 0 ? `<button type="button" onclick="WARD_ROUND_MODULE.importFromSavedWardBeds()" class="px-3 py-2 rounded-xl border border-teal-300 bg-teal-50 hover:bg-teal-100 text-teal-900 text-xs font-bold">Import @Work Beds (${savedWorkBedsCount})</button>` : ''}
            <button type="button" onclick="WARD_ROUND_MODULE.toggleShowOnlyOccupied()" class="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold">
              ${state.showOnlyOccupied ? 'Show All Beds (' + state.beds.length + ')' : 'Occupied Only (' + occupiedCount + ')'}
            </button>
            <button type="button" onclick="WARD_ROUND_MODULE.addBed()" class="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold">+ Add Bed</button>
            <button type="button" onclick="WARD_ROUND_MODULE.startRounds()" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold shadow-sm">
              Start Rounds (${occupiedCount}) →
            </button>
          </div>
        </div>

        <div class="space-y-3">
          ${rowsHtml || '<div class="p-6 text-center text-xs text-slate-500 border border-dashed border-slate-300 rounded-2xl">No occupied beds yet. Tap "Show All Beds" to enter patients.</div>'}
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
          <button type="button" onclick="WARD_ROUND_MODULE.addBed()" class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold">+ Add Bed ${state.beds.length + 1}</button>
          <button type="button" onclick="WARD_ROUND_MODULE.startRounds()" class="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-extrabold shadow-md">
            Start Rounds &amp; Prioritise (${occupiedCount} Bed${occupiedCount === 1 ? '' : 's'}) →
          </button>
        </div>
      </div>
    `;
  }

  // ==================== STAGE B: PRIORITISED ROUND LIST & DASHBOARD ====================
  function renderStageB(state) {
    const list = prioritiseBeds(state.beds, state.prioritisedOrder);
    const total = list.length;
    const redCount = list.filter(x => x.tier === 'RED').length;
    const amberCount = list.filter(x => x.tier === 'AMBER').length;
    const greenCount = list.filter(x => x.tier === 'GREEN').length;
    const reviewedCount = list.filter(x => x.bed.reviewed).length;
    const awaitingCount = total - reviewedCount;
    const tasksCount = list.filter(x => String((x.bed.details && x.bed.details.outstandingTasks) || (x.bed.management && x.bed.management.tasks) || '').trim()).length;
    const seniorCount = list.filter(x => x.bed.details && x.bed.details.seniorReview).length;

    const cardsHtml = list.map((item, idx) => {
      const b = item.bed;
      const tc = tierClasses(item.tier);
      const wCheck = validateWeight(b.weightKg);
      const obsText = String((b.details && b.details.obs) || '').trim();
      const tasksText = String((b.management && b.management.tasks) || (b.details && b.details.outstandingTasks) || '').trim();

      return `
        <div class="rounded-2xl border ${tc.border} p-4 shadow-sm space-y-3 ${b.reviewed ? 'opacity-75' : ''}">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2 py-0.5 rounded-md bg-slate-900 text-white text-xs font-extrabold">#${idx + 1}</span>
                <span class="font-extrabold text-base text-slate-900">${esc(b.bedLabel)}</span>
                <span class="px-2.5 py-0.5 rounded-full border text-[11px] font-extrabold ${tc.badge}">${tc.label}</span>
                ${b.reviewed ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] font-extrabold">✓ REVIEWED${b.reviewedAt ? ' ' + esc(b.reviewedAt) : ''}</span>` : ''}
                ${b.details && b.details.seniorReview ? '<span class="px-2 py-0.5 rounded-full bg-purple-100 text-purple-900 border border-purple-300 text-[10px] font-extrabold">SENIOR REVIEW</span>' : ''}
              </div>
              <div class="text-sm font-extrabold text-slate-900">
                ${esc(b.diagnosis || 'No working diagnosis entered')}
                ${item.isCustom ? '<span class="ml-1.5 px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 text-[10px] font-bold">Custom • ABCDE Template</span>' : ''}
              </div>
              <div class="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span><strong>Age:</strong> ${String(b.age || '').trim() ? esc(b.age + ' ' + b.ageUnit) : '<span class="font-bold text-slate-400">NOT ENTERED</span>'}</span>
                <span>•</span>
                <span><strong>Weight:</strong> ${wCheck.valid ? esc(wCheck.weightKg + ' kg') : (wCheck.empty ? '<span class="font-bold text-slate-400">NOT ENTERED</span>' : '<span class="font-bold text-rose-700">INVALID (' + esc(b.weightKg) + ')</span>')}</span>
                <span>•</span>
                <span><strong>Obs:</strong> ${obsText ? esc(obsText) : '<span class="font-bold text-amber-800">NOT ENTERED</span>'}</span>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" onclick="WARD_ROUND_MODULE.movePrioritisedBed('${esc(b.id)}', -1)" title="Move earlier in round" class="px-2 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700">↑</button>
              <button type="button" onclick="WARD_ROUND_MODULE.movePrioritisedBed('${esc(b.id)}', 1)" title="Move later in round" class="px-2 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700">↓</button>
              <button type="button" onclick="WARD_ROUND_MODULE.toggleReviewed('${esc(b.id)}')" class="px-3 py-1.5 rounded-xl border ${b.reviewed ? 'border-emerald-400 bg-emerald-50 text-emerald-900' : 'border-slate-300 bg-white hover:bg-emerald-50 text-slate-800'} text-xs font-bold">
                ${b.reviewed ? '✓ Reviewed' : 'Mark Reviewed'}
              </button>
              <button type="button" onclick="WARD_ROUND_MODULE.setStage('card', '${esc(b.id)}')" class="px-3.5 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold shadow-sm">
                Open Rounding Card →
              </button>
            </div>
          </div>

          <div class="p-2.5 rounded-xl border ${tc.soft} text-xs flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="font-extrabold uppercase tracking-wider text-[10px] mr-1.5">Why This Priority (${esc(item.reasonSource)}):</span>
              <span>${esc(item.reasonText)}</span>
            </div>
            ${tasksText ? `<span class="px-2 py-0.5 rounded-lg bg-white/80 border border-slate-300 text-[11px] font-bold text-slate-800">Task: ${esc(tasksText)}</span>` : ''}
          </div>

          ${state.prioritisedOrder && state.prioritisedOrder.length ? `
            <div class="flex items-center gap-2 text-[11px]">
              <span class="font-bold text-slate-500 shrink-0">Clinician override reason (opt.):</span>
              <input type="text" value="${esc(b.manualOverrideReason)}" placeholder="e.g., Parent present now / awaiting consultant..."
                oninput="WARD_ROUND_MODULE.setManualOverrideReason('${esc(b.id)}', this.value)"
                class="flex-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-xs" />
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    return `
      <div class="space-y-4">
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          <div class="bg-white border border-slate-200 rounded-2xl p-3 text-center shadow-sm">
            <div class="text-[10px] font-bold uppercase text-slate-500">Occupied Beds</div>
            <div class="text-xl font-extrabold text-slate-900">${total}</div>
          </div>
          <div class="bg-rose-50 border border-rose-200 rounded-2xl p-3 text-center shadow-sm">
            <div class="text-[10px] font-bold uppercase text-rose-700">RED / AMBER / GREEN</div>
            <div class="text-base font-extrabold mt-0.5"><span class="text-rose-700">${redCount}</span> / <span class="text-amber-700">${amberCount}</span> / <span class="text-emerald-700">${greenCount}</span></div>
          </div>
          <div class="bg-white border border-slate-200 rounded-2xl p-3 text-center shadow-sm">
            <div class="text-[10px] font-bold uppercase text-slate-500">Awaiting Review</div>
            <div class="text-xl font-extrabold text-teal-800">${awaitingCount}</div>
          </div>
          <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-center shadow-sm">
            <div class="text-[10px] font-bold uppercase text-emerald-700">Reviewed</div>
            <div class="text-xl font-extrabold text-emerald-800">${reviewedCount}</div>
          </div>
          <div class="bg-white border border-slate-200 rounded-2xl p-3 text-center shadow-sm">
            <div class="text-[10px] font-bold uppercase text-slate-500">With Tasks</div>
            <div class="text-xl font-extrabold text-slate-800">${tasksCount}</div>
          </div>
          <div class="bg-purple-50 border border-purple-200 rounded-2xl p-3 text-center shadow-sm">
            <div class="text-[10px] font-bold uppercase text-purple-700">Senior Review</div>
            <div class="text-xl font-extrabold text-purple-900">${seniorCount}</div>
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">Stage B — Prioritised Rounding Order</h3>
              <p class="text-xs text-slate-600">Two-layer ranking: live red flags &amp; clinical status override baseline condition risk. Use ↑ / ↓ to apply clinician override.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              ${state.prioritisedOrder && state.prioritisedOrder.length ? `<button type="button" onclick="WARD_ROUND_MODULE.resetPrioritisedOrder()" class="px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-xs font-bold">Reset Auto Order</button>` : ''}
              <button type="button" onclick="WARD_ROUND_MODULE.setStage('entry')" class="px-3.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold">← Edit Bed List</button>
            </div>
          </div>

          <div class="space-y-3">
            ${cardsHtml || '<div class="p-6 text-center text-xs text-slate-500">No occupied beds. Return to Stage A to add patients.</div>'}
          </div>
        </div>
      </div>
    `;
  }

  // ==================== STAGE C: INDIVIDUAL PATIENT ROUNDING CARD ====================
  function renderStageC(state) {
    const bed = findBed(state, state.activeBedId);
    if (!bed) return renderStageB(state);
    const meta = prioritiseBeds([bed])[0];
    const p = meta.profile;
    const tc = tierClasses(meta.tier);
    const wCheck = validateWeight(bed.weightKg);
    const checkedMap = bed.checklistChecked || {};
    const checkedCount = (p.checklist || []).filter(c => !!checkedMap[c.id]).length;

    return `
      <div class="space-y-4">
        <div class="bg-white border ${tc.border} rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-1 rounded-xl bg-slate-900 text-white text-xs font-extrabold">${esc(bed.bedLabel)}</span>
                <span class="px-2.5 py-1 rounded-full border text-[11px] font-extrabold ${tc.badge}">${tc.label}</span>
                ${meta.isCustom ? '<span class="px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 text-[10px] font-bold">General ABCDE Fallback</span>' : ''}
              </div>
              <h3 class="text-lg font-extrabold text-slate-900">${esc(bed.diagnosis || p.name)}</h3>
              <div class="text-xs text-slate-600 flex flex-wrap gap-3">
                <span><strong>Age:</strong> ${String(bed.age || '').trim() ? esc(bed.age + ' ' + bed.ageUnit) : 'NOT ENTERED'}</span>
                <span><strong>Weight:</strong> ${wCheck.valid ? esc(wCheck.weightKg + ' kg') : 'NOT ENTERED'}</span>
                <span><strong>Priority Basis:</strong> ${esc(meta.reasonSource)} — ${esc(meta.reasonText)}</span>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="WARD_ROUND_MODULE.setStage('prioritised')" class="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700">← Round List</button>
              <button type="button" onclick="WARD_ROUND_MODULE.toggleReviewed('${esc(bed.id)}')" class="px-3 py-2 rounded-xl border ${bed.reviewed ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-slate-300 bg-white text-slate-800'} text-xs font-bold">
                ${bed.reviewed ? '✓ Reviewed' : 'Mark Reviewed'}
              </button>
              <button type="button" onclick="WARD_ROUND_MODULE.setStage('management', '${esc(bed.id)}')" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold shadow-sm">
                Proceed to Management →
              </button>
            </div>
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

        <!-- 4. Escalation & Discharge Criteria -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-white border border-rose-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2">
            <h4 class="text-sm font-extrabold uppercase tracking-wider text-rose-800">4A. Escalation Triggers (HCU / PICU / Senior)</h4>
            <ul class="list-disc pl-4 space-y-1.5 text-xs text-slate-800">
              ${(p.escalationTriggers || []).map(t => `<li>${esc(t)}</li>`).join('')}
            </ul>
          </div>
          <div class="bg-white border border-emerald-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2">
            <h4 class="text-sm font-extrabold uppercase tracking-wider text-emerald-800">4B. Discharge / Step-Down Criteria</h4>
            <ul class="list-disc pl-4 space-y-1.5 text-xs text-slate-800">
              ${(p.dischargeCriteria || []).map(c => `<li>${esc(c)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <!-- 5. Guideline Source Hierarchy & Provenance -->
        <div class="bg-slate-900 text-slate-100 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-teal-300">5. Guideline Source Hierarchy &amp; Provenance (SA Authority First)</h4>
            <span class="text-[11px] text-slate-400">SI Units Only • Verify local hospital antibiogram</span>
          </div>
          <div class="space-y-2 text-xs">
            ${(p.references || []).map(ref => `
              <div class="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-0.5">
                <div class="font-bold text-white">${esc(ref.sourceTitle)}</div>
                <div class="text-slate-300">${esc(ref.issuingBody)} • ${esc(ref.edition)}</div>
                <div class="text-teal-300 font-semibold">Section: ${esc(ref.section)} <span class="ml-1.5 px-2 py-0.5 rounded bg-teal-900/80 text-teal-200 text-[10px]">${esc(ref.statementType)}</span></div>
                ${ref.url ? `<a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer" class="inline-block text-[11px] text-sky-300 hover:underline mt-0.5">Open SA NDoH STG &amp; EML Portal ↗</a>` : ''}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="flex justify-end">
          <button type="button" onclick="WARD_ROUND_MODULE.setStage('management', '${esc(bed.id)}')" class="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-extrabold shadow-md">
            Proceed to Management &amp; Draft Note →
          </button>
        </div>
      </div>
    `;
  }

  // ==================== STAGE D: PROCEED TO MANAGEMENT & DRAFT NOTES ====================
  function renderStageD(state) {
    const bed = findBed(state, state.activeBedId);
    if (!bed) return renderStageB(state);
    const meta = prioritiseBeds([bed])[0];
    const p = meta.profile;
    const m = bed.management || {};
    const wCheck = validateWeight(bed.weightKg);
    const draftText = bed.draftNote || generateDraftNote(bed, meta);

    return `
      <div class="space-y-5">
        <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-teal-700">Stage D • Management &amp; Ward-Round Documentation</div>
            <h3 class="text-lg font-extrabold text-slate-900">${esc(bed.bedLabel)} — ${esc(bed.diagnosis || p.name)}</h3>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" onclick="WARD_ROUND_MODULE.setStage('card', '${esc(bed.id)}')" class="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700">← Rounding Card</button>
            <button type="button" onclick="WARD_ROUND_MODULE.toggleReviewed('${esc(bed.id)}')" class="px-3 py-2 rounded-xl border ${bed.reviewed ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-slate-300 bg-white text-slate-800'} text-xs font-bold">
              ${bed.reviewed ? '✓ Marked Reviewed' : 'Mark Reviewed'}
            </button>
            <button type="button" onclick="WARD_ROUND_MODULE.setStage('prioritised')" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">Back to Round Order</button>
          </div>
        </div>

        <!-- Contextual Linked Hub Tools -->
        <div class="bg-white border border-teal-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 class="text-sm font-extrabold text-slate-900">Contextual Bedside Calculators &amp; Workbenches</h4>
              <p class="text-xs text-slate-600">Only tools relevant to <strong>${esc(p.name)}</strong> are linked. Weight is auto-passed <strong>only</strong> if valid (0.4–130 kg).</p>
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-extrabold ${wCheck.valid ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-amber-100 text-amber-950 border border-amber-300'}">
              ${wCheck.valid ? 'Weight Ready: ' + esc(wCheck.weightKg) + ' kg' : 'Weight Missing — Enter in Calculator'}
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

        <!-- Sub-panel A: Management Workspace -->
        <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-4">
          <h4 class="text-sm font-extrabold uppercase tracking-wider text-teal-800">A. Structured Management Workspace</h4>

          ${(p.managementConsiderations && p.managementConsiderations.length) ? `
            <div class="p-3 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-1.5 text-xs">
              <div class="font-extrabold text-teal-950">SA STG Management Considerations (Tap to add to Plan):</div>
              <div class="space-y-1.5">
                ${p.managementConsiderations.map((mc, i) => `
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
              <input type="text" value="${esc(m.problemList || bed.diagnosis)}" placeholder="Active problems..."
                oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'problemList', this.value)"
                class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Current Status</label>
              <input type="text" value="${esc(m.status)}" placeholder="Improving / Static / Deteriorating..."
                oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'status', this.value)"
                class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Investigation Review</label>
              <textarea rows="2" placeholder="Results reviewed & pending..."
                oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'ixReview', this.value)"
                class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white">${esc(m.ixReview)}</textarea>
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Management Plan</label>
              <textarea rows="2" placeholder="Fluids, antibiotics, oxygen, feeds..."
                oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'plan', this.value)"
                class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white">${esc(m.plan)}</textarea>
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Monitoring Plan</label>
              <input type="text" value="${esc(m.monitoring)}" placeholder="Obs frequency, HGT, weight, strict I&O..."
                oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'monitoring', this.value)"
                class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Outstanding Tasks</label>
              <input type="text" value="${esc(m.tasks || (bed.details && bed.details.outstandingTasks) || '')}" placeholder="Bloods, consults, caregiver counselling..."
                oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'tasks', this.value)"
                class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Escalation Plan</label>
              <input type="text" value="${esc(m.escalation)}" placeholder="Criteria to call registrar / PICU..."
                oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'escalation', this.value)"
                class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Review Timeframe</label>
              <input type="text" value="${esc(m.reviewTimeframe)}" placeholder="e.g., Reassess in 2h / 4h / next morning round"
                oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'reviewTimeframe', this.value)"
                class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
            <div class="md:col-span-2">
              <label class="block font-bold text-slate-700 mb-1">Discharge Planning (RtHB, TTOs, Danger Signs, Follow-Up)</label>
              <input type="text" value="${esc(m.dischargePlan)}" placeholder="Road to Health Booklet check, immunisations, clinic follow-up..."
                oninput="WARD_ROUND_MODULE.updateManagementField('${esc(bed.id)}', 'dischargePlan', this.value)"
                class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white" />
            </div>
          </div>
        </div>

        <!-- Sub-panel B: Draft Today's Notes -->
        <div class="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <h4 class="text-sm font-extrabold uppercase tracking-wider text-slate-900">B. Draft Today's Ward-Round Note</h4>
              <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-400 text-[10px] font-extrabold">DRAFT — REVIEW BEFORE FILING</span>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span id="wr-copy-status" class="text-xs font-bold text-emerald-700"></span>
              <button type="button" onclick="WARD_ROUND_MODULE.regenerateDraftNote('${esc(bed.id)}')" class="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700">Sync From Entered Data</button>
              <button type="button" onclick="WARD_ROUND_MODULE.copyDraftNote('${esc(bed.id)}')" class="px-4 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold shadow-sm">Copy Plain Text</button>
            </div>
          </div>
          <p class="text-[11px] text-slate-500">Zero-Invention Rule: Generated strictly from entered data and checked checklist items. Every blank field outputs <code>NOT DOCUMENTED</code>.</p>
          <textarea rows="18" oninput="WARD_ROUND_MODULE.updateDraftNote('${esc(bed.id)}', this.value)"
            class="w-full p-3.5 rounded-2xl border border-slate-300 bg-slate-50 font-mono text-xs text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal-500">${esc(draftText)}</textarea>
        </div>
      </div>
    `;
  }

  // ==================== MAIN VIEW ====================
  function renderView() {
    const state = loadState();
    const occupiedCount = state.beds.filter(isBedOccupied).length;
    let bodyHtml = '';
    if (state.stage === 'prioritised') bodyHtml = renderStageB(state);
    else if (state.stage === 'card') bodyHtml = renderStageC(state);
    else if (state.stage === 'management') bodyHtml = renderStageD(state);
    else bodyHtml = renderStageA(state);

    return `
      <div class="space-y-4">
        <div class="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white rounded-3xl p-5 shadow-md flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="text-[11px] font-bold uppercase tracking-wider text-teal-300">@Work • Paediatric Ward Rounding Engine</div>
            <h2 class="text-xl font-extrabold tracking-tight">Start Ward Rounds</h2>
            <p class="text-xs text-slate-300">Fast bed entry (Beds 1–20+) • Two-layer SA clinical prioritisation • Condition rounding cards • Zero-invention SOAP notes.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" onclick="HUB.navigate('dashboard')" class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold">← @Work Command</button>
            <button type="button" onclick="WARD_ROUND_MODULE.endRounds()" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-sm">
              End Rounds / Clear All (${occupiedCount})
            </button>
          </div>
        </div>

        ${renderStepper(state)}
        ${bodyHtml}
      </div>
    `;
  }

  global.WARD_ROUND_MODULE = {
    renderView,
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
    toggleShowOnlyOccupied,
    addBed,
    removeBed,
    clearBed,
    moveBedEntry,
    movePrioritisedBed,
    resetPrioritisedOrder,
    setManualOverrideReason,
    toggleReviewed,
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
