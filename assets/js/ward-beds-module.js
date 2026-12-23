/* Mayat Study Hub v26.1 — Persistent Per-Profile Ward Bed List & @Work Command Center */
(function (global) {
  'use strict';

  const KEY_PREFIX = 'mayat_ward_beds_v1_';
  const PIN_PREFIX = 'mayat_ward_pin_v1_';
  const UNLOCK_PREFIX = 'mayat_ward_unlocked_v1_';

  const DEFAULT_STORE = {
    activeBedId: null,
    beds: []
  };

  function getProfileId() {
    try {
      if (global.HUB && typeof global.HUB.getActiveUser === 'function') {
        const u = global.HUB.getActiveUser();
        if (u && u.id) return String(u.id);
      }
    } catch (e) {}
    try {
      const raw = localStorage.getItem('mayat_fcpaed_active_user_v9');
      if (raw) {
        const u = JSON.parse(raw);
        if (u && u.id) return String(u.id);
      }
    } catch (e) {}
    return 'default';
  }

  function storageKey(pid) {
    return KEY_PREFIX + (pid || getProfileId());
  }

  function pinKey(pid) {
    return PIN_PREFIX + (pid || getProfileId());
  }

  function unlockKey(pid) {
    return UNLOCK_PREFIX + (pid || getProfileId());
  }

  function getStore(pid) {
    try {
      const raw = localStorage.getItem(storageKey(pid));
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STORE));
      const parsed = JSON.parse(raw);
      return {
        activeBedId: parsed.activeBedId || null,
        beds: Array.isArray(parsed.beds) ? parsed.beds : []
      };
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_STORE));
    }
  }

  function saveStore(store, pid) {
    try {
      localStorage.setItem(storageKey(pid), JSON.stringify(store));
    } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(msg) {
    if (global.HUB && typeof global.HUB.showToast === 'function') {
      global.HUB.showToast(msg);
    } else {
      const t = document.getElementById('toast');
      if (t) {
        t.textContent = msg;
        t.classList.remove('hidden');
        clearTimeout(t._wbTimer);
        t._wbTimer = setTimeout(() => t.classList.add('hidden'), 2600);
      }
    }
  }

  function getBeds() {
    return getStore().beds;
  }

  function getActiveBedId() {
    return getStore().activeBedId;
  }

  function getActiveBed() {
    const st = getStore();
    if (!st.activeBedId) return null;
    return st.beds.find(b => b.id === st.activeBedId) || null;
  }

  function setActiveBed(id) {
    const st = getStore();
    st.activeBedId = id && st.beds.some(b => b.id === id) ? id : null;
    saveStore(st);
    syncActiveBedToModules();
    notifyChange();
    return getActiveBed();
  }

  function clearActiveBed() {
    return setActiveBed(null);
  }

  function validateWeightKg(raw) {
    if (raw === null || raw === undefined || String(raw).trim() === '') return null;
    if (window.HUB_CALC && typeof window.HUB_CALC.requireWeight === 'function') {
      const res = window.HUB_CALC.requireWeight(raw, 0.4, 130);
      return res && res.valid ? Math.round(res.weightKg * 100) / 100 : null;
    }
    const n = Number(raw);
    if (!Number.isFinite(n) || n < 0.4 || n > 130) return null;
    return Math.round(n * 100) / 100;
  }

  function upsertBed(bedInput) {
    const st = getStore();
    const now = new Date().toISOString();
    const flags = Array.isArray(bedInput.flags) ? bedInput.flags.filter(Boolean) : [];
    const validatedWeightKg = validateWeightKg(bedInput.weightKg);
    const heightCm = parseFloat(bedInput.heightCm);
    const ageVal = parseFloat(bedInput.ageVal);

    const id = bedInput.id || ('bed_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6));
    const existingIdx = st.beds.findIndex(b => b.id === id);
    const prev = existingIdx >= 0 ? st.beds[existingIdx] : null;

    const record = {
      id,
      bed: String(bedInput.bed || 'Bed 1').trim(),
      initials: String(bedInput.initials || 'Pt').trim(),
      ageVal: Number.isFinite(ageVal) && ageVal >= 0 ? ageVal : 1,
      ageUnit: ['days', 'months', 'years'].includes(bedInput.ageUnit) ? bedInput.ageUnit : 'years',
      weightKg: validatedWeightKg,
      heightCm: Number.isFinite(heightCm) && heightCm > 0 ? Math.round(heightCm * 10) / 10 : null,
      dx: String(bedInput.dx || '').trim(),
      flags,
      notes: String(bedInput.notes || '').trim(),
      pinnedT1: bedInput.pinnedT1 !== undefined ? bedInput.pinnedT1 : (prev ? prev.pinnedT1 : null),
      updatedAt: now
    };

    if (existingIdx >= 0) st.beds[existingIdx] = record;
    else st.beds.unshift(record);

    if (bedInput.activate !== false) st.activeBedId = record.id;
    saveStore(st);
    syncActiveBedToModules();
    notifyChange();
    return record;
  }

  function deleteBed(id) {
    const st = getStore();
    st.beds = st.beds.filter(b => b.id !== id);
    if (st.activeBedId === id) {
      st.activeBedId = st.beds.length ? st.beds[0].id : null;
    }
    saveStore(st);
    syncActiveBedToModules();
    notifyChange();
  }

  function pinT1(payload) {
    const st = getStore();
    let target = st.beds.find(b => b.id === st.activeBedId);
    if (!target) {
      target = upsertBed({
        bed: 'Active Pt',
        initials: 'Scan Pt',
        weightKg: (payload && payload.weightKg !== undefined) ? payload.weightKg : null,
        ageVal: 2,
        ageUnit: 'years',
        dx: 'Pinned from Snap & Analyze',
        flags: [],
        activate: true
      });
      return pinT1(payload);
    }
    target.pinnedT1 = {
      type: (payload && payload.type) || 'abg',
      timestamp: (payload && payload.timestamp) || new Date().toISOString(),
      label: (payload && payload.label) || ('T1 @ ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })),
      values: (payload && payload.values) || {}
    };
    target.updatedAt = new Date().toISOString();
    saveStore(st);
    notifyChange();
    return target.pinnedT1;
  }

  function getAgeYears(bed) {
    const b = bed || getActiveBed();
    if (!b) return null;
    const v = parseFloat(b.ageVal) || 0;
    if (b.ageUnit === 'days') return Math.round((v / 365.25) * 100) / 100;
    if (b.ageUnit === 'months') return Math.round((v / 12) * 100) / 100;
    return v;
  }

  function getAgeMonths(bed) {
    const b = bed || getActiveBed();
    if (!b) return null;
    const v = parseFloat(b.ageVal) || 0;
    if (b.ageUnit === 'days') return Math.round((v / 30.4375) * 10) / 10;
    if (b.ageUnit === 'months') return v;
    return Math.round(v * 12 * 10) / 10;
  }

  function hasFlag(flagName, bed) {
    const b = bed || getActiveBed();
    if (!b || !Array.isArray(b.flags)) return false;
    return b.flags.includes(flagName);
  }

  function getSafetyGuardrailHtml(bed) {
    const b = bed || getActiveBed();
    if (!b || !Array.isArray(b.flags) || !b.flags.length) return '';
    const alerts = [];
    if (b.flags.includes('SAM')) {
      alerts.push(
        '<div class="px-3 py-2 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 text-xs flex items-start gap-2">' +
        '<span class="px-1.5 py-0.5 rounded bg-rose-700 text-white font-extrabold text-[10px] shrink-0">SAM LOCKOUT</span>' +
        '<span><strong>Severe Acute Malnutrition (SA STG 2.4.1):</strong> Avoid routine 20 mL/kg 0.9% NaCl bolus. Use ReSoMal 5 mL/kg q30min × 2h; IV only in true decompensated shock (15 mL/kg over 1h Half-Strength Darrows/5% Dextrose).</span>' +
        '</div>'
      );
    }
    if (b.flags.includes('Renal')) {
      alerts.push(
        '<div class="px-3 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs flex items-start gap-2">' +
        '<span class="px-1.5 py-0.5 rounded bg-amber-600 text-white font-extrabold text-[10px] shrink-0">RENAL ADJUST</span>' +
        '<span><strong>Renal Impairment / AKI Flag:</strong> Verify Schwartz eGFR (36.5 × Ht [cm] / SCr [µmol/L] — SI units; do not use US 0.413 constant). Adjust renally cleared antimicrobials (gentamicin/vancomycin/meropenem), avoid NSAIDs, and restrict fluids to 400 mL/m²/day + output if oliguric.</span>' +
        '</div>'
      );
    }
    if (b.flags.includes('Cyanotic CHD')) {
      alerts.push(
        '<div class="px-3 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs flex items-start gap-2">' +
        '<span class="px-1.5 py-0.5 rounded bg-amber-700 text-white font-extrabold text-[10px] shrink-0">CYANOTIC CHD</span>' +
        '<span><strong>Cyanotic / Duct-Dependent Lesion:</strong> Target SpO₂ 75–85%; avoid unindicated high FiO₂ (pulmonary overcirculation). Consider PGE₁ 0.01–0.05 mcg/kg/min if neonate.</span>' +
        '</div>'
      );
    }
    if (b.flags.includes('DKA')) {
      alerts.push(
        '<div class="px-3 py-2 rounded-xl bg-teal-50 border border-teal-300 text-teal-950 text-xs flex items-start gap-2">' +
        '<span class="px-1.5 py-0.5 rounded bg-teal-700 text-white font-extrabold text-[10px] shrink-0">DKA PROTOCOL</span>' +
        '<span><strong>DKA Active:</strong> NO IV insulin bolus! Start 2-bag system at 0.05–0.1 U/kg/h after 1h fluid resuscitation; monitor K⁺ and corrected Na⁺ q2h.</span>' +
        '</div>'
      );
    }
    return alerts.length ? ('<div class="space-y-1.5 mt-2">' + alerts.join('') + '</div>') : '';
  }

  function syncActiveBedToModules() {
    const b = getActiveBed();
    if (!b) return;
    const wt = b.weightKg;
    const ageYr = getAgeYears(b);
    const ageMo = getAgeMonths(b);
    try {
      if (global.CRASH_CARD_MODULE && typeof global.CRASH_CARD_MODULE.setWeight === 'function') {
        global.CRASH_CARD_MODULE.setWeight(wt, { silent: true });
      }
    } catch (e) {}
    try {
      if (global.DOSING_CALCULATOR_MODULE && typeof global.DOSING_CALCULATOR_MODULE.setPatientParams === 'function') {
        global.DOSING_CALCULATOR_MODULE.setPatientParams({ weightKg: wt, ageMonths: ageMo, isSam: hasFlag('SAM', b), isRenal: hasFlag('Renal', b) });
      }
    } catch (e) {}
    try {
      if (global.FLUIDS_DKA_MODULE && typeof global.FLUIDS_DKA_MODULE.setPatientParams === 'function') {
        global.FLUIDS_DKA_MODULE.setPatientParams({ weightKg: wt, isSam: hasFlag('SAM', b), isDka: hasFlag('DKA', b) });
      }
    } catch (e) {}
    try {
      if (global.ABX_STEWARDSHIP_MODULE && typeof global.ABX_STEWARDSHIP_MODULE.setWeight === 'function') {
        global.ABX_STEWARDSHIP_MODULE.setWeight(wt, { silent: true });
      }
    } catch (e) {}
    try {
      if (global.PAED_PROTOCOLS_MODULE && typeof global.PAED_PROTOCOLS_MODULE.setWeight === 'function') {
        global.PAED_PROTOCOLS_MODULE.setWeight(wt, { silent: true });
      }
    } catch (e) {}
    try {
      if (global.REALTIME_PT_MODULE && typeof global.REALTIME_PT_MODULE.syncFromBed === 'function') {
        global.REALTIME_PT_MODULE.syncFromBed(b);
      }
    } catch (e) {}
  }

  function notifyChange() {
    try {
      if (global.HUB && typeof global.HUB.onWardBedChanged === 'function') {
        global.HUB.onWardBedChanged();
      }
    } catch (e) {}
  }

  /* === Optional 4-Digit Quick Lock PIN for @Work === */
  function hasPin() {
    try { return /^\d{4}$/.test(localStorage.getItem(pinKey()) || ''); } catch (e) { return false; }
  }
  function isUnlocked() {
    if (!hasPin()) return true;
    try { return sessionStorage.getItem(unlockKey()) === '1'; } catch (e) { return true; }
  }
  function verifyPin(code) {
    try {
      const saved = localStorage.getItem(pinKey()) || '';
      if (saved && code === saved) {
        sessionStorage.setItem(unlockKey(), '1');
        return true;
      }
    } catch (e) {}
    return false;
  }
  function setPin(code) {
    if (!/^\d{4}$/.test(String(code || ''))) return false;
    try {
      localStorage.setItem(pinKey(), String(code));
      sessionStorage.setItem(unlockKey(), '1');
      return true;
    } catch (e) { return false; }
  }
  function clearPin() {
    try {
      localStorage.removeItem(pinKey());
      sessionStorage.removeItem(unlockKey());
    } catch (e) {}
  }
  function lockNow() {
    try { sessionStorage.removeItem(unlockKey()); } catch (e) {}
    notifyChange();
  }

  /* === SBAR Shift Handover Copy === */
  function buildSbarHandoverText() {
    const beds = getBeds();
    const nowStr = new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' });
    if (!beds.length) return `WARD HANDOVER (${nowStr}) — No saved ward beds.`;
    const lines = [`PAEDIATRIC WARD SHIFT HANDOVER (${nowStr}) — ${beds.length} bed(s)`];
    beds.forEach((b, idx) => {
      const flagsStr = b.flags && b.flags.length ? ` [${b.flags.join(', ')}]` : '';
      const t1Str = b.pinnedT1 ? ` | Pinned T1: ${b.pinnedT1.label}` : '';
      lines.push(
        `${idx + 1}. ${b.bed} — ${b.initials} (${b.ageVal} ${b.ageUnit}, ${b.weightKg != null ? b.weightKg + ' kg' : 'Wt needed'}${b.heightCm ? ', ' + b.heightCm + ' cm' : ''})${flagsStr}\n` +
        `   Dx: ${b.dx || '—'}\n` +
        `   Plan/Notes: ${b.notes || '—'}${t1Str}`
      );
    });
    return lines.join('\n\n');
  }

  function copyHandover() {
    const txt = buildSbarHandoverText();
    try { navigator.clipboard.writeText(txt); } catch (e) {}
    toast('Full ward SBAR handover copied to clipboard');
    return txt;
  }

  /* === UI State for Bed Modal / Inline Form === */
  let formOpen = false;
  let editingId = null;

  function openForm(id) {
    formOpen = true;
    editingId = id || null;
    notifyChange();
  }
  function closeForm() {
    formOpen = false;
    editingId = null;
    notifyChange();
  }

  function saveFromForm(formEl) {
    if (!formEl) return;
    const fd = new FormData(formEl);
    const flags = [];
    ['SAM', 'Renal', 'Cyanotic CHD', 'DKA'].forEach(f => {
      if (formEl.querySelector(`input[name="flag_${f.replace(/\s+/g, '_')}"]`)?.checked) flags.push(f);
    });
    const validWt = validateWeightKg(fd.get('weightKg'));
    if (validWt === null) {
      toast('Enter a valid patient weight between 0.4 and 130 kg (no silent default).');
      return;
    }
    upsertBed({
      id: editingId || undefined,
      bed: fd.get('bed'),
      initials: fd.get('initials'),
      ageVal: fd.get('ageVal'),
      ageUnit: fd.get('ageUnit'),
      weightKg: validWt,
      heightCm: fd.get('heightCm'),
      dx: fd.get('dx'),
      notes: fd.get('notes'),
      flags,
      activate: true
    });
    formOpen = false;
    editingId = null;
    toast('Bed saved to your profile (persists on device)');
  }

  function renderBedFormModal() {
    if (!formOpen) return '';
    const existing = editingId ? getBeds().find(b => b.id === editingId) : null;
    const f = existing || { bed: '', initials: '', ageVal: 2, ageUnit: 'years', weightKg: '', heightCm: '', dx: '', notes: '', flags: [] };
    const flagBoxes = ['SAM', 'Renal', 'Cyanotic CHD', 'DKA'].map(fl => {
      const checked = (f.flags || []).includes(fl) ? 'checked' : '';
      const nm = 'flag_' + fl.replace(/\s+/g, '_');
      return `<label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold cursor-pointer"><input type="checkbox" name="${nm}" ${checked} class="accent-teal-600" /><span>${fl}</span></label>`;
    }).join('');

    return `
      <div class="mt-3 p-4 rounded-2xl border border-teal-200 bg-white shadow-sm space-y-3">
        <div class="flex items-center justify-between">
          <h4 class="text-sm font-bold text-slate-900">${existing ? 'Edit Ward Bed' : 'Add Ward Bed (Saved to Profile)'}</h4>
          <button type="button" onclick="WARD_BEDS_MODULE.closeForm()" class="text-xs text-slate-500 hover:text-slate-800 font-semibold">Cancel</button>
        </div>
        <form onsubmit="event.preventDefault(); WARD_BEDS_MODULE.saveFromForm(this);" class="space-y-3 text-xs">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div><label class="block font-semibold text-slate-600 mb-1">Bed / Ward</label><input name="bed" required value="${esc(f.bed)}" placeholder="e.g. PICU-2" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300" /></div>
            <div><label class="block font-semibold text-slate-600 mb-1">Initials (POPIA)</label><input name="initials" required value="${esc(f.initials)}" placeholder="e.g. T.M." class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300" /></div>
            <div><label class="block font-semibold text-slate-600 mb-1">Weight (kg)</label><input name="weightKg" type="text" inputmode="decimal" step="0.01" min="0.4" max="130" required value="${f.weightKg != null ? esc(f.weightKg) : ''}" placeholder="0.4–130" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-bold text-teal-800" /></div>
            <div><label class="block font-semibold text-slate-600 mb-1">Height (cm, opt)</label><input name="heightCm" type="text" inputmode="decimal" step="0.1" min="30" max="200" value="${esc(f.heightCm || '')}" placeholder="e.g. 88" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300" /></div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div><label class="block font-semibold text-slate-600 mb-1">Age Value</label><input name="ageVal" type="text" inputmode="decimal" step="0.1" min="0" required value="${esc(f.ageVal)}" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300" /></div>
            <div><label class="block font-semibold text-slate-600 mb-1">Age Unit</label>
              <select name="ageUnit" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300">
                <option value="days" ${f.ageUnit === 'days' ? 'selected' : ''}>days</option>
                <option value="months" ${f.ageUnit === 'months' ? 'selected' : ''}>months</option>
                <option value="years" ${f.ageUnit === 'years' ? 'selected' : ''}>years</option>
              </select>
            </div>
            <div class="col-span-2"><label class="block font-semibold text-slate-600 mb-1">Working Diagnosis</label><input name="dx" value="${esc(f.dx)}" placeholder="e.g. Severe Pneumonia / DKA" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300" /></div>
          </div>
          <div>
            <div class="font-semibold text-slate-600 mb-1">Clinical Safety Flags (Auto-Guardrails)</div>
            <div class="flex flex-wrap gap-2">${flagBoxes}</div>
          </div>
          <div><label class="block font-semibold text-slate-600 mb-1">Round Plan / Notes</label><input name="notes" value="${esc(f.notes)}" placeholder="e.g. Repeat U&E at 14:00, check LP result" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300" /></div>
          <div class="flex justify-end gap-2">
            <button type="submit" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold">Save &amp; Lock Active Bed</button>
          </div>
        </form>
      </div>
    `;
  }

  function renderPinGate() {
    return `
      <div class="bg-white border border-teal-200 rounded-2xl p-6 text-center max-w-md mx-auto my-6 space-y-4 shadow-sm">
        <div class="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto font-extrabold text-lg">PIN</div>
        <h3 class="text-base font-extrabold text-slate-900">@Work Ward List Locked</h3>
        <p class="text-xs text-slate-600">Enter your 4-digit quick PIN to view saved patient beds on this device.</p>
        <form onsubmit="event.preventDefault(); const v = this.pin.value.trim(); if (WARD_BEDS_MODULE.verifyPin(v)) { WARD_BEDS_MODULE.notifyChange(); } else { alert('Incorrect 4-digit PIN'); }" class="flex items-center justify-center gap-2">
          <input name="pin" type="password" inputmode="numeric" maxlength="4" pattern="\\d{4}" required placeholder="••••" class="w-28 text-center tracking-widest font-mono text-lg px-3 py-2 rounded-xl border border-slate-300" />
          <button type="submit" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Unlock</button>
        </form>
      </div>
    `;
  }

  function renderBedStrip() {
    if (typeof document !== "undefined" && document.body && document.body.classList && document.body.classList.contains("v37-cockpit-active")) return "";
    if (hasPin() && !isUnlocked()) {
      return `
        <div class="no-print mb-4 px-3.5 py-2.5 rounded-2xl bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2 text-xs">
          <span><strong>@Work Bed List Locked</strong> (4-digit PIN active)</span>
          <button type="button" onclick="HUB.navigate('dashboard')" class="px-3 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 font-bold">Unlock in Ward Command</button>
        </div>
      `;
    }
    const beds = getBeds();
    const active = getActiveBed();
    const pills = beds.map(b => {
      const isAct = active && b.id === active.id;
      const cls = isAct
        ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
        : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400';
      return `<button type="button" onclick="WARD_BEDS_MODULE.setActiveBed('${esc(b.id)}')" class="px-2.5 py-1 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 ${cls}"><span>${esc(b.bed)}</span><span class="opacity-80 font-normal">${esc(b.initials)} • ${b.weightKg != null ? b.weightKg + 'kg' : 'Wt needed'}</span></button>`;
    }).join('');

    const activeSummary = active
      ? `<div class="flex flex-wrap items-center gap-2 text-xs text-slate-700">
           <span class="px-2 py-0.5 rounded-full bg-teal-100 text-teal-900 font-extrabold">LOCKED: ${esc(active.bed)} (${esc(active.initials)})</span>
           <span class="font-bold text-slate-900">${active.weightKg != null ? active.weightKg + ' kg' : 'Wt needed'}</span>
           <span>• ${active.ageVal} ${active.ageUnit}${active.heightCm ? ' • ' + active.heightCm + ' cm' : ''}</span>
           ${active.dx ? `<span class="text-slate-500 truncate max-w-xs">• ${esc(active.dx)}</span>` : ''}
           ${active.pinnedT1 ? `<span class="px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 font-bold">T1 Pinned (${esc(active.pinnedT1.label)})</span>` : ''}
           <button type="button" onclick="WARD_BEDS_MODULE.openForm('${esc(active.id)}')" class="text-teal-700 hover:underline font-semibold">Edit</button>
           <button type="button" onclick="WARD_BEDS_MODULE.clearActiveBed()" class="text-slate-500 hover:text-rose-700 font-semibold">Unlock</button>
         </div>`
      : `<div class="text-xs text-slate-500">No active bed locked — calculators use manual weight. Tap <strong>+ Add Bed</strong> to lock a patient across all tools.</div>`;

    return `
      <div id="wardBedStrip" class="no-print mb-4 bg-teal-50/70 border border-teal-200/90 rounded-2xl px-3.5 py-2.5 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-[11px] font-extrabold uppercase tracking-wider text-teal-800 mr-1">@Work Beds (${beds.length})</span>
            ${pills}
            <button type="button" onclick="WARD_BEDS_MODULE.openForm()" class="px-2.5 py-1 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold">+ Add Bed</button>
          </div>
          <div class="flex items-center gap-1.5">
            ${beds.length ? `<button type="button" onclick="WARD_BEDS_MODULE.copyHandover()" class="px-2.5 py-1 rounded-xl border border-teal-300 bg-white hover:bg-teal-50 text-teal-900 text-xs font-bold">Copy SBAR Handover</button>` : ''}
          </div>
        </div>
        ${activeSummary}
        ${getSafetyGuardrailHtml(active)}
        ${renderBedFormModal()}
      </div>
    `;
  }

  function renderWardCommandCenter() {
    if (hasPin() && !isUnlocked()) {
      return renderPinGate();
    }
    const beds = getBeds();
    const active = getActiveBed();
    const profileName = (global.HUB && typeof global.HUB.getActiveUser === 'function') ? global.HUB.getActiveUser().name : 'Naushad Mayat';

    const bedCards = beds.length
      ? beds.map(b => {
          const isAct = active && b.id === active.id;
          const ageHrs = b.updatedAt ? ((Date.now() - Date.parse(b.updatedAt)) / 3600000) : 0;
          const isStale = Number.isFinite(ageHrs) && ageHrs >= 48;
          const flagBadges = (b.flags || []).map(fl => {
            const c = fl === 'SAM' ? 'bg-rose-100 text-rose-800 border-rose-300' : (fl === 'Renal' ? 'bg-amber-100 text-amber-900 border-amber-300' : 'bg-teal-100 text-teal-900 border-teal-300');
            return `<span class="px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${c}">${esc(fl)}</span>`;
          }).join('');
          return `
            <div class="p-3.5 rounded-2xl border ${isAct ? 'border-teal-600 bg-teal-50/60 shadow-sm' : 'border-slate-200 bg-white'} space-y-2">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-extrabold text-sm text-slate-900">${esc(b.bed)}</span>
                    <span class="text-xs font-semibold text-slate-600">${esc(b.initials)}</span>
                    ${isAct ? '<span class="px-2 py-0.5 rounded-full bg-teal-700 text-white text-[10px] font-bold">ACTIVE</span>' : ''}
                    ${isStale ? `<button type="button" onclick="if(confirm('POPIA Hygiene: Discharge stale bed ${esc(b.bed)} (${esc(b.initials)}, >48h old)?')) WARD_BEDS_MODULE.deleteBed('${esc(b.id)}')" class="px-2 py-0.5 rounded-full bg-amber-100 border border-amber-400 text-amber-950 hover:bg-amber-200 text-[10px] font-extrabold transition" title="Saved bed is older than 48 hours — tap to discharge for POPIA hygiene">Stale Bed (&gt;48h) — Discharge?</button>` : ''}
                  </div>
                  <div class="text-xs font-bold text-teal-800 mt-0.5">${b.weightKg != null ? b.weightKg + ' kg' : 'Wt needed'} • ${b.ageVal} ${b.ageUnit}${b.heightCm ? ' • ' + b.heightCm + ' cm' : ''}</div>
                </div>
                <div class="flex items-center gap-1">
                  ${!isAct ? `<button type="button" onclick="WARD_BEDS_MODULE.setActiveBed('${esc(b.id)}')" class="px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-bold">Lock Bed</button>` : ''}
                  <button type="button" onclick="WARD_BEDS_MODULE.openForm('${esc(b.id)}')" class="px-2 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 text-[11px] font-semibold">Edit</button>
                  <button type="button" onclick="if(confirm('Discharge and remove ${esc(b.bed)} (${esc(b.initials)})?')) WARD_BEDS_MODULE.deleteBed('${esc(b.id)}')" class="px-2 py-1 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 text-[11px] font-semibold">Discharge</button>
                </div>
              </div>
              ${flagBadges ? `<div class="flex flex-wrap gap-1">${flagBadges}</div>` : ''}
              ${b.dx ? `<div class="text-xs text-slate-800"><strong>Dx:</strong> ${esc(b.dx)}</div>` : ''}
              ${b.notes ? `<div class="text-xs text-slate-600">${esc(b.notes)}</div>` : ''}
              ${b.pinnedT1 ? `<div class="text-[11px] text-sky-800 font-semibold">Pinned T1: ${esc(b.pinnedT1.label)}</div>` : ''}
            </div>
          `;
        }).join('')
      : `<div class="p-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-center text-xs text-slate-600 space-y-2">
           <p class="font-semibold text-slate-800">No ward beds saved on this profile yet.</p>
           <p>Add a patient bed to auto-fill Weight, Age, and SAM/Renal safety guardrails across Dosing, Fluids, Crash, Ventilators, and Real Time PT. Saved beds stay on your phone until you discharge them.</p>
           <button type="button" onclick="WARD_BEDS_MODULE.openForm()" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold">+ Add First Ward Bed</button>
         </div>`;

    const quickTools = [
      { view: 'ward-rounds', title: 'Start Ward Rounds', sub: 'Beds 1–20+ • Triage & Notes', cls: 'bg-teal-500 text-slate-950 border-teal-400' },
      { view: 'crash-card', title: 'Crash Card', sub: 'CPR Timer & Infusions', cls: 'bg-rose-700 text-white border-rose-700' },
      { view: 'scanner', title: 'Snap & Analyze', sub: 'ECG, CXR, ABG, Lab', cls: 'bg-teal-700 text-white border-teal-700' },
      { view: 'realtime-pt', title: 'Real Time PT', sub: 'Live Ward Co-Pilot', cls: 'bg-teal-600 text-white border-teal-600' },
      { view: 'dosing-calculator', title: 'Dosing Calculator', sub: '210 Drugs + mL Copy', cls: 'bg-white text-slate-900 border-slate-200 hover:border-teal-500' },
      { view: 'fluids-dka', title: 'Fluids, SAM & DKA', sub: '2-Bag & ReSoMal', cls: 'bg-white text-slate-900 border-slate-200 hover:border-teal-500' },
      { view: 'ventilators', title: 'Ventilators', sub: 'PICU/NICU + Dial Sim', cls: 'bg-white text-slate-900 border-slate-200 hover:border-teal-500' },
      { view: 'blood-gas', title: 'Blood Gas Lab', sub: 'ABG & Osmolarity', cls: 'bg-white text-slate-900 border-slate-200 hover:border-teal-500' },
      { view: 'paed-protocols', title: 'Burns, NAI, ARF, Pain', sub: 'Parkland, J88, PEP', cls: 'bg-white text-slate-900 border-slate-200 hover:border-teal-500' },
      { view: 'iv-clash-guard', title: 'IV Clash Guard', sub: 'Y-Site & PK Check', cls: 'bg-white text-slate-900 border-slate-200 hover:border-teal-500' },
      { view: 'trajectory-engine', title: 'Serial Trajectory (Δ)', sub: 'T1 → T2 Delta Brain', cls: 'bg-white text-slate-900 border-slate-200 hover:border-teal-500' },
      { view: 'abx-stewardship', title: 'Empiric Sepsis', sub: 'SA STG + mL Order', cls: 'bg-white text-slate-900 border-slate-200 hover:border-teal-500' },
      { view: 'neonatal-workbench', title: 'Neonatology', sub: 'Bilirubin, GIR, ETT', cls: 'bg-white text-slate-900 border-slate-200 hover:border-teal-500' },
      { view: 'road-to-health', title: 'Road to Health', sub: 'Plot WHO Curves & EPI', cls: 'bg-emerald-50 text-emerald-950 border-emerald-300 hover:border-emerald-500' }
    ];

    const pinSection = hasPin()
      ? `<div class="flex items-center gap-2 text-xs">
           <button type="button" onclick="WARD_BEDS_MODULE.lockNow()" class="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 font-bold text-slate-700">Lock @Work Now</button>
           <button type="button" onclick="if(confirm('Remove 4-digit PIN lock?')) { WARD_BEDS_MODULE.clearPin(); WARD_BEDS_MODULE.notifyChange(); }" class="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 font-semibold">Disable PIN</button>
         </div>`
      : `<form onsubmit="event.preventDefault(); const c = this.newpin.value.trim(); if(WARD_BEDS_MODULE.setPin(c)){ WARD_BEDS_MODULE.notifyChange(); } else { alert('Enter exactly 4 digits'); }" class="flex items-center gap-1.5 text-xs">
           <input name="newpin" type="password" inputmode="numeric" maxlength="4" pattern="\\d{4}" placeholder="4-digit PIN" class="w-24 px-2.5 py-1.5 rounded-xl border border-slate-300" />
           <button type="submit" class="px-3 py-1.5 rounded-xl border border-teal-300 bg-white hover:bg-teal-50 font-bold text-teal-800">Enable PIN Lock</button>
         </form>`;

    return `
      <div class="space-y-5">
        <div class="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white rounded-3xl p-5 sm:p-6 shadow-md flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-3.5">
            <img src="assets/img/mode-work.webp" alt="@Work" class="w-14 h-14 rounded-2xl bg-white p-1.5 object-contain shrink-0" />
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-teal-300">@Work • Real-Time Ward Command</div>
              <h2 class="text-xl font-extrabold tracking-tight">On-Call &amp; Ward Round Workbench</h2>
              <p class="text-xs text-slate-300">Profile: <strong>${esc(profileName)}</strong> • Patient beds persist locally on this device until discharged.</p>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            ${global.CHBAH_MODULE && typeof global.CHBAH_MODULE.renderHospitalSwitcherPill === 'function' ? global.CHBAH_MODULE.renderHospitalSwitcherPill(true) : ''}
            <button type="button" onclick="window.WARD_ROUND_MODULE ? WARD_ROUND_MODULE.openPopup() : HUB.navigate('ward-rounds')" class="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-extrabold shadow-md">Start Ward Rounds →</button>
            <button type="button" onclick="HUB.setAppMode('home')" class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold">Switch to @Home Study</button>
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-3xl p-5 space-y-4 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">Persistent Ward Bed List (${beds.length})</h3>
              <p class="text-xs text-slate-500">Lock a bed to auto-fill Weight, Age, and SAM/Renal safety guardrails across all bedside calculators.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="WARD_BEDS_MODULE.openForm()" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">+ Add Bed</button>
              ${beds.length ? `<button type="button" onclick="WARD_BEDS_MODULE.copyHandover()" class="px-3.5 py-2 rounded-xl border border-teal-300 bg-teal-50 hover:bg-teal-100 text-teal-900 text-xs font-bold">Copy SBAR Handover</button>` : ''}
              ${pinSection}
            </div>
          </div>
          ${renderBedFormModal()}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${bedCards}</div>
        </div>

        ${global.CHBAH_MODULE && typeof global.CHBAH_MODULE.getHospitalPreset === 'function' ? (() => {
          const rot = global.CHBAH_MODULE.getRotation();
          const preset = global.CHBAH_MODULE.getHospitalPreset(rot);
          const abg = global.CHBAH_MODULE.loadAntibiogram(rot);
          return `
            <div class="rounded-3xl bg-amber-50/70 border border-amber-200 p-4 space-y-2 shadow-xs">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-2 py-0.5 rounded bg-amber-600 text-white text-[10px] font-extrabold uppercase">Active Wits Site: ${esc(rot)}</span>
                  <span class="px-2 py-0.5 rounded bg-slate-900 text-teal-300 text-[10px] font-extrabold">${esc(preset.profileBadge)}</span>
                  <span class="text-xs font-extrabold text-slate-900">${esc(abg.unit)}</span>
                </div>
                <button type="button" onclick="HUB.navigate('chbah-2024')" class="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 text-[11px] font-extrabold hover:bg-amber-100">
                  Open ${esc(rot)} Protocols &amp; Antibiogram →
                </button>
              </div>
              <div class="text-xs text-slate-800">${esc(preset.profileSummary)}</div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] text-slate-700 pt-1">
                <div><strong>HAI 1st-Line:</strong> ${esc(abg.haiFirstLine)}</div>
                <div><strong>Local Exts:</strong> ${esc(abg.keyExts)}</div>
              </div>
            </div>
            ${typeof global.CHBAH_MODULE.renderTransferSafetyCard === 'function' ? global.CHBAH_MODULE.renderTransferSafetyCard(true) : ''}
          `;
        })() : ''}

        <div class="space-y-2.5">
          <h3 class="text-sm font-extrabold uppercase tracking-wider text-slate-600 px-1">Instant Bedside Launchpad</h3>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            ${quickTools.map(t => `
              <button type="button" onclick="${t.view === 'ward-rounds' ? 'window.WARD_ROUND_MODULE ? WARD_ROUND_MODULE.openPopup() : HUB.navigate(\'ward-rounds\')' : `HUB.navigate('${t.view}')`}" class="p-3.5 rounded-2xl border text-left transition shadow-sm ${t.cls}">
                <div class="font-extrabold text-sm">${t.title}</div>
                <div class="text-[11px] opacity-80 mt-0.5">${t.sub}</div>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function exportBedsForBackup() {
    return getStore();
  }

  function importBedsFromBackup(data) {
    if (!data || !Array.isArray(data.beds)) return false;
    saveStore({ activeBedId: data.activeBedId || null, beds: data.beds });
    syncActiveBedToModules();
    return true;
  }

  global.WARD_BEDS_MODULE = {
    getProfileId,
    getBeds,
    getActiveBedId,
    getActiveBed,
    setActiveBed,
    clearActiveBed,
    upsertBed,
    deleteBed,
    pinT1,
    getAgeYears,
    getAgeMonths,
    hasFlag,
    getSafetyGuardrailHtml,
    syncActiveBedToModules,
    notifyChange,
    hasPin,
    isUnlocked,
    verifyPin,
    setPin,
    clearPin,
    lockNow,
    buildSbarHandoverText,
    copyHandover,
    openForm,
    closeForm,
    saveFromForm,
    renderBedStrip,
    renderWardCommandCenter,
    exportBedsForBackup,
    importBedsFromBackup
  };
})(window);
