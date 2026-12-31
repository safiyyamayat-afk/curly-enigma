/* ============================================================================
 * MAYAT STUDY HUB v20.3 — APLS (7th EDITION) INTERACTIVE MODULE
 * Modular APLS Hub: weight-based emergency calculator, 35 visual APLS 7e
 * algorithms with zoom lightbox, Sepsis Six age-band switcher, and STG notes.
 * ============================================================================ */
(function () {
  'use strict';

  const ui = {
    weightKg: '15',
    category: 'ALL',
    selectedId: 'apls-structured-approach',
    imageIdx: 0,
    sepsisBand: 'under5',
    aideAgeIdx: 6,
    burnsTbsa: '13',
    burnsHours: '2',
    burnsFormula: 'stg',
    lightboxSrc: '',
    zoom: 1,
    panX: 0,
    panY: 0
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function fmt(n, dec) {
    if (!isFinite(n)) return '—';
    const d = dec != null ? dec : (n < 10 ? 1 : 0);
    return Number(n.toFixed(d)).toString();
  }

  function renderEmergencyStrip() {
    const wt = parseFloat(ui.weightKg);
    const valid = isFinite(wt) && wt > 0;
    const defib = valid ? `${fmt(wt * 4, 0)} J` : '—';
    const cardio = valid ? `${fmt(wt * 1, 0)} → ${fmt(wt * 2, 0)} → ${fmt(wt * 4, 0)} J` : '—';
    const adrenMcg = valid ? Math.min(1000, wt * 10) : 0;
    const adrenMl = valid ? Math.min(10, wt * 0.1) : 0;
    const amio = valid ? `${fmt(Math.min(300, wt * 5), 0)} mg` : '—';
    const ad1 = valid ? Math.min(6000, wt * 100) : 0;
    const ad2 = valid ? Math.min(12000, wt * 200) : 0;
    const ad3 = valid ? Math.min(12000, wt * 300) : 0;
    const loraz = valid ? `${fmt(Math.min(4, wt * 0.1), 2)} mg` : '—';
    const levet = valid ? `${fmt(Math.min(3000, wt * 40), 0)} mg` : '—';
    const phenyt = valid ? `${fmt(Math.min(2000, wt * 20), 0)} mg` : '—';
    const bolus = valid ? `${fmt(wt * 10, 0)} mL` : '—';

    return `
      <div class="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white rounded-2xl p-4 sm:p-5 shadow-md space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-md bg-rose-500 text-white text-[10px] font-black uppercase tracking-wider">APLS 7th Edition</span>
              <span class="px-2 py-0.5 rounded-md bg-white/10 text-teal-300 text-[10px] font-bold">SA STG Cross-Referenced</span>
            </div>
            <h2 class="text-xl sm:text-2xl font-black tracking-tight mt-1">APLS Paediatric Emergency Algorithms</h2>
            <p class="text-xs text-slate-300 mt-0.5">Live weight-based emergency doses, full visual APLS 7e charts, and SA STG comparison notes.</p>
          </div>
          <div class="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2">
            <label for="aplsWeightInput" class="text-[11px] font-extrabold uppercase text-rose-200">Weight (kg)</label>
            <input id="aplsWeightInput" type="text" inputmode="decimal" step="0.1" min="0.5" max="120" value="${esc(ui.weightKg)}"
                   onkeydown="if(event.key==='Enter')this.blur()" onchange="APLS_MODULE.setWeight(this.value)"
                   class="w-20 px-2.5 py-1 rounded-lg bg-white text-slate-900 font-black text-sm text-center focus:outline-none focus:ring-2 focus:ring-rose-400" />
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center">
          <div class="bg-white/10 rounded-xl p-2 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-rose-200">Defib (4 J/kg)</div>
            <div class="text-sm font-black text-white mt-0.5">${defib}</div>
          </div>
          <div class="bg-white/10 rounded-xl p-2 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-rose-200">Sync Shock</div>
            <div class="text-[11px] font-black text-white mt-0.5">${cardio}</div>
          </div>
          <div class="bg-white/10 rounded-xl p-2 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-amber-200">Adrenaline 1:10k</div>
            <div class="text-xs font-black text-white mt-0.5">${valid ? `${fmt(adrenMcg, 0)} mcg` : '—'}</div>
            <div class="text-[9px] text-amber-200">${valid ? `${fmt(adrenMl, 2)} mL` : ''}</div>
          </div>
          <div class="bg-white/10 rounded-xl p-2 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-amber-200">Amiodarone</div>
            <div class="text-sm font-black text-white mt-0.5">${amio}</div>
            <div class="text-[9px] text-slate-300">5 mg/kg</div>
          </div>
          <div class="bg-white/10 rounded-xl p-2 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-cyan-200">Adenosine (SVT)</div>
            <div class="text-[10px] font-black text-white mt-0.5">${valid ? `${fmt(ad1/1000, 1)}→${fmt(ad2/1000, 1)}→${fmt(ad3/1000, 1)} mg` : '—'}</div>
            <div class="text-[9px] text-cyan-200">100/200/300 mcg/kg</div>
          </div>
          <div class="bg-white/10 rounded-xl p-2 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-purple-200">Lorazepam IV</div>
            <div class="text-sm font-black text-white mt-0.5">${loraz}</div>
            <div class="text-[9px] text-purple-200">0.1 mg/kg (max 4)</div>
          </div>
          <div class="bg-white/10 rounded-xl p-2 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-purple-200">Levetiracetam</div>
            <div class="text-sm font-black text-white mt-0.5">${levet}</div>
            <div class="text-[9px] text-purple-200">Step 3 (40 mg/kg)</div>
          </div>
          <div class="bg-white/10 rounded-xl p-2 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-emerald-200">Sepsis Bolus</div>
            <div class="text-sm font-black text-white mt-0.5">${bolus}</div>
            <div class="text-[9px] text-emerald-200">10 mL/kg (Pheny ${phenyt})</div>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center pt-1 border-t border-white/10">
          <div class="bg-white/5 rounded-xl p-1.5 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-orange-200">TXA (15 mg/kg)</div>
            <div class="text-xs font-black text-white">${valid ? fmt(Math.min(1000, wt * 15), 0) + ' mg' : '—'}</div>
          </div>
          <div class="bg-white/5 rounded-xl p-1.5 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-orange-200">3% NaCl (3 mL/kg)</div>
            <div class="text-xs font-black text-white">${valid ? fmt(wt * 3, 1) + ' mL' : '—'}</div>
          </div>
          <div class="bg-white/5 rounded-xl p-1.5 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-orange-200">10% Ca Gluc</div>
            <div class="text-xs font-black text-white">${valid ? fmt(Math.min(10, wt * 0.5), 1) + ' mL' : '—'}</div>
          </div>
          <div class="bg-white/5 rounded-xl p-1.5 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-sky-200">Morphine IV</div>
            <div class="text-xs font-black text-white">${valid ? (wt > 40 ? '2–10 mg' : fmt(wt * 0.05, 2) + '–' + fmt(wt * 0.1, 2) + ' mg') : '—'}</div>
          </div>
          <div class="bg-white/5 rounded-xl p-1.5 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-sky-200">Fentanyl IV</div>
            <div class="text-xs font-black text-white">${valid ? (wt > 40 ? '50–100 mcg' : fmt(wt * 0.5, 1) + '–' + fmt(wt * 1, 1) + ' mcg') : '—'}</div>
          </div>
          <div class="bg-white/5 rounded-xl p-1.5 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-sky-200">IV Paracetamol</div>
            <div class="text-xs font-black text-white">${valid ? fmt(Math.min(1000, wt < 10 ? wt * 10 : wt * 15), 0) + ' mg' : '—'}</div>
          </div>
          <div class="bg-white/5 rounded-xl p-1.5 border border-white/10">
            <div class="text-[9px] font-bold uppercase text-lime-200">Atropine (OP)</div>
            <div class="text-xs font-black text-white">${valid ? fmt(wt * 20, 0) + ' mcg' : '—'}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSepsisBandPanel(A) {
    const bands = A.sepsisAgeBands || {};
    const active = bands[ui.sepsisBand] || bands.under5;
    if (!active) return '';
    return `
      <div class="bg-slate-50 rounded-2xl border border-rose-200 p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h4 class="text-sm font-black text-slate-900">Interactive Sepsis Six Age-Band Screening</h4>
          <div class="flex gap-1">
            ${[
              ['under5', 'Under 5 yrs'],
              ['age5to11', 'Age 5–11 yrs'],
              ['age12to15', 'Age 12–15 yrs']
            ].map(([k, lbl]) => `
              <button type="button" onclick="APLS_MODULE.setSepsisBand('${k}')"
                      class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${ui.sepsisBand === k ? 'bg-rose-700 text-white shadow-sm' : 'bg-white border border-slate-300 text-slate-700 hover:bg-rose-50'}">
                ${lbl}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="bg-rose-50 border border-rose-300 rounded-xl p-3.5 space-y-2">
            <div class="text-xs font-black uppercase text-rose-900">RED FLAG SEPSIS (${esc(active.label)}) — Complete Sepsis Six within 1 HOUR</div>
            <ul class="list-disc pl-4 space-y-1 text-xs text-rose-950">
              ${active.redFlags.map(f => `<li>${esc(f)}</li>`).join('')}
            </ul>
          </div>
          <div class="bg-amber-50 border border-amber-300 rounded-xl p-3.5 space-y-2">
            <div class="text-xs font-black uppercase text-amber-900">AMBER FLAG (${esc(active.label)}) — Full Bloods + VBG + Senior Review (Abx &le;3h if needed)</div>
            <ul class="list-disc pl-4 space-y-1 text-xs text-amber-950">
              ${active.amberFlags.map(f => `<li>${esc(f)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;
  }


  function renderAideMemoirePanel(A) {
    const rows = A.aideMemoireRows || [];
    if (!rows.length) return '';
    const idx = Math.min(rows.length - 1, Math.max(0, ui.aideAgeIdx || 0));
    const r = rows[idx];
    return `
      <div class="rounded-2xl border-2 border-teal-300 bg-gradient-to-br from-teal-50 to-slate-50 p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 class="text-sm font-black text-slate-900">Interactive APLS Aide Memoire Age Lookup (Sept 2025)</h4>
            <p class="text-[11px] text-slate-600">Tap an age band for instant guide weight, cuffed ETT size, emergency drugs, and normal vitals.</p>
          </div>
          <span class="px-2.5 py-1 rounded-lg bg-teal-700 text-white text-xs font-black">${esc(r.age)} • ${esc(r.wt)} kg</span>
        </div>
        <div class="flex flex-wrap gap-1">
          ${rows.map((row, i) => `
            <button type="button" onclick="APLS_MODULE.setAideAge(${i})"
                    class="px-2 py-1 rounded-lg text-[11px] font-extrabold transition ${i === idx ? 'bg-slate-900 text-white shadow' : 'bg-white border border-slate-300 text-slate-700 hover:bg-teal-100'}">
              ${esc(row.age)}
            </button>
          `).join('')}
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          <div class="bg-white rounded-xl border border-teal-200 p-2.5">
            <div class="text-[10px] font-extrabold uppercase text-teal-800">Guide Weight</div>
            <div class="text-base font-black text-slate-900 mt-0.5">${esc(r.wt)} kg</div>
          </div>
          <div class="bg-white rounded-xl border border-teal-200 p-2.5">
            <div class="text-[10px] font-extrabold uppercase text-teal-800">Cuffed ETT ID / Length</div>
            <div class="text-xs font-black text-slate-900 mt-0.5">${esc(r.ett)}</div>
          </div>
          <div class="bg-white rounded-xl border border-rose-200 p-2.5">
            <div class="text-[10px] font-extrabold uppercase text-rose-800">Defib (4 J/kg)</div>
            <div class="text-base font-black text-rose-950 mt-0.5">${esc(r.defib)}</div>
          </div>
          <div class="bg-white rounded-xl border border-sky-200 p-2.5">
            <div class="text-[10px] font-extrabold uppercase text-sky-800">10 mL/kg Fluid</div>
            <div class="text-base font-black text-sky-950 mt-0.5">${esc(r.fluid)}</div>
          </div>
          <div class="bg-white rounded-xl border border-amber-200 p-2.5">
            <div class="text-[10px] font-extrabold uppercase text-amber-800">Adrenaline 1:10 000</div>
            <div class="text-base font-black text-amber-950 mt-0.5">${esc(r.adren)}</div>
          </div>
          <div class="bg-white rounded-xl border border-purple-200 p-2.5">
            <div class="text-[10px] font-extrabold uppercase text-purple-800">Lorazepam IV</div>
            <div class="text-base font-black text-purple-950 mt-0.5">${esc(r.loraz)}</div>
          </div>
          <div class="bg-white rounded-xl border border-emerald-200 p-2.5">
            <div class="text-[10px] font-extrabold uppercase text-emerald-800">10% Dextrose Bolus</div>
            <div class="text-xs font-black text-emerald-950 mt-0.5">STG (2 mL/kg): ${esc(r.glucStg)}</div>
            <div class="text-[10px] text-slate-500">APLS (3 mL/kg): ${esc(r.glucApls)}</div>
          </div>
          <div class="bg-white rounded-xl border border-slate-200 p-2.5">
            <div class="text-[10px] font-extrabold uppercase text-slate-600">Normal Vitals (5–95th)</div>
            <div class="text-[11px] font-bold text-slate-900 mt-0.5">RR ${esc(r.rr)} • HR ${esc(r.hr)}</div>
            <div class="text-[10px] text-slate-600">SBP: ${esc(r.sbp)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderBurnsCalculator() {
    const rawWt = parseFloat(ui.weightKg);
    const rawTbsa = parseFloat(ui.burnsTbsa);
    const hasValidInputs = Number.isFinite(rawWt) && rawWt >= 0.5 && rawWt <= 130 && Number.isFinite(rawTbsa) && rawTbsa >= 1 && rawTbsa <= 100;
    if (!hasValidInputs) {
      return `
        <div class="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 space-y-2 text-xs">
          <h4 class="text-sm font-black text-slate-900">Interactive Parkland Burns Fluid Calculator</h4>
          <p class="font-bold text-amber-900">⚠ Safety Gate: Enter a valid Patient Weight (0.5–130 kg) and %TBSA (1–100%) above — no silent default weight is assumed.</p>
          <div class="flex flex-wrap gap-2">
            <label class="font-bold text-slate-700">Weight (kg) <input type="text" inputmode="decimal" min="0.5" max="130" step="0.1" value="${esc(ui.weightKg || '')}" placeholder="e.g. 12" onchange="APLS_MODULE.setWeight(this.value)" class="ml-1 w-24 px-2 py-1 rounded-lg border border-slate-300 bg-white font-bold" /></label>
            <label class="font-bold text-slate-700">%TBSA <input type="text" inputmode="decimal" min="1" max="100" step="1" value="${esc(ui.burnsTbsa || '')}" placeholder="e.g. 15" onchange="APLS_MODULE.set('burnsTbsa', this.value)" class="ml-1 w-20 px-2 py-1 rounded-lg border border-slate-300 bg-white font-bold" /></label>
          </div>
        </div>`;
    }
    const wt = rawWt;
    const tbsa = rawTbsa;
    const elapsed = Math.min(24, Math.max(0, parseFloat(ui.burnsHours) || 0));
    const isStg = ui.burnsFormula !== 'apls';
    const factor = isStg ? 4 : 3;

    const total24 = factor * wt * tbsa;
    const halfVol = total24 / 2;
    const remFirst8 = Math.max(0.5, 8 - elapsed);
    const first8Rate = elapsed < 8 ? (halfVol / remFirst8) : 0;
    const next16Rate = halfVol / 16;

    // Holliday-Segar 4-2-1 maintenance (mL/hr)
    let maintHr = 0;
    if (wt <= 10) maintHr = wt * 4;
    else if (wt <= 20) maintHr = 40 + (wt - 10) * 2;
    else maintHr = 60 + (wt - 20) * 1;
    const maint24 = maintHr * 24;

    return `
      <div class="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50/70 p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 class="text-sm font-black text-slate-900">Interactive Parkland Burns Fluid Calculator</h4>
            <p class="text-[11px] text-slate-600">Synced with patient weight (${esc(fmt(wt, 1))} kg). First half runs over remaining hours from <strong>time of burn</strong>.</p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" onclick="APLS_MODULE.setBurnsFormula('stg')"
                    class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold transition ${isStg ? 'bg-emerald-700 text-white shadow' : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'}">
              SA STG: 4 mL/kg/% (Priority)
            </button>
            <button type="button" onclick="APLS_MODULE.setBurnsFormula('apls')"
                    class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold transition ${!isStg ? 'bg-rose-700 text-white shadow' : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'}">
              APLS / Mersey: 3 mL/kg/%
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div class="rounded-xl bg-white border border-amber-200 p-2.5">
            <label for="aplsBurnsWt" class="block text-[10px] font-extrabold uppercase text-slate-500">Weight (kg)</label>
            <input id="aplsBurnsWt" type="text" inputmode="decimal" step="0.1" min="0.5" max="120" value="${esc(ui.weightKg)}"
                   onkeydown="if(event.key==='Enter')this.blur()" onchange="APLS_MODULE.setBurnsWeight(this.value)"
                   class="mt-1 w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm font-black text-slate-900" />
          </div>
          <div class="rounded-xl bg-white border border-amber-200 p-2.5">
            <label for="aplsBurnsTbsa" class="block text-[10px] font-extrabold uppercase text-slate-500">Burn Size (% TBSA)</label>
            <input id="aplsBurnsTbsa" type="text" inputmode="decimal" step="1" min="1" max="100" value="${esc(ui.burnsTbsa)}"
                   onkeydown="if(event.key==='Enter')this.blur()" onchange="APLS_MODULE.setBurnsTbsa(this.value)"
                   class="mt-1 w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm font-black text-slate-900" />
          </div>
          <div class="rounded-xl bg-white border border-amber-200 p-2.5">
            <label for="aplsBurnsHours" class="block text-[10px] font-extrabold uppercase text-slate-500">Hours Since Burn</label>
            <input id="aplsBurnsHours" type="text" inputmode="decimal" step="0.1" min="0" max="24" value="${esc(ui.burnsHours)}"
                   onkeydown="if(event.key==='Enter')this.blur()" onchange="APLS_MODULE.setBurnsHours(this.value)"
                   class="mt-1 w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm font-black text-slate-900" />
          </div>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div class="rounded-xl bg-white border border-amber-200 p-3">
            <div class="text-[10px] font-extrabold uppercase text-amber-800">Total 24h Resus (${factor} mL/kg/%)</div>
            <div class="text-lg font-black text-slate-900 mt-0.5">${fmt(total24, 0)} mL</div>
            <div class="text-[10px] text-slate-500">${isStg ? 'Ringer’s Lactate (SA STG)' : 'Hartmann’s (APLS/Mersey)'}</div>
          </div>
          <div class="rounded-xl bg-rose-50 border border-rose-200 p-3">
            <div class="text-[10px] font-extrabold uppercase text-rose-800">1st 8h Half (${elapsed < 8 ? fmt(remFirst8, 1) + 'h left' : '8h elapsed'})</div>
            <div class="text-lg font-black text-rose-950 mt-0.5">${elapsed < 8 ? fmt(first8Rate, 1) + ' mL/hr' : 'Move to 16h phase'}</div>
            <div class="text-[10px] text-rose-800">${fmt(halfVol, 0)} mL resus (+ ${fmt(maintHr, 1)} mL/hr maint = <strong>${fmt(first8Rate + maintHr, 1)} mL/hr</strong>)</div>
          </div>
          <div class="rounded-xl bg-sky-50 border border-sky-200 p-3">
            <div class="text-[10px] font-extrabold uppercase text-sky-800">Next 16h Half</div>
            <div class="text-lg font-black text-sky-950 mt-0.5">${fmt(next16Rate, 1)} mL/hr</div>
            <div class="text-[10px] text-sky-800">${fmt(halfVol, 0)} mL resus (+ ${fmt(maintHr, 1)} mL/hr maint = <strong>${fmt(next16Rate + maintHr, 1)} mL/hr</strong>)</div>
          </div>
          <div class="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
            <div class="text-[10px] font-extrabold uppercase text-emerald-800">Maintenance (4-2-1 Rule)</div>
            <div class="text-lg font-black text-emerald-950 mt-0.5">${fmt(maintHr, 1)} mL/hr</div>
            <div class="text-[10px] text-emerald-800">${fmt(maint24, 0)} mL/24h (dextrose-containing) • Target UO 1–2 mL/kg/hr</div>
          </div>
        </div>
        ${tbsa < 10 ? `<div class="text-[11px] font-semibold text-amber-900 bg-amber-100/80 border border-amber-300 rounded-lg px-3 py-1.5">Note: Formal IV Parkland resuscitation is typically indicated for burns &ge;10% TBSA in children (SA STG Ch 1); smaller burns may be managed orally unless inhalational/special-area injury.</div>` : ''}
      </div>
    `;
  }

  function renderInner() {
    const A = window.HUB_APLS;
    if (!A || !Array.isArray(A.algorithms)) {
      return `<div class="p-6 bg-white rounded-2xl border border-slate-200 text-sm text-slate-600">APLS 7th Edition data is loading…</div>`;
    }

    const cats = ['ALL', ...Array.from(new Set(A.algorithms.map(x => x.category)))];
    const filtered = A.algorithms.filter(x => ui.category === 'ALL' || x.category === ui.category);
    const active = filtered.find(x => x.id === ui.selectedId) || filtered[0] || A.algorithms[0];
    if (active && active.id !== ui.selectedId) {
      ui.selectedId = active.id;
      ui.imageIdx = 0;
    }

    const imgs = (active && active.images) || [];
    const safeImgIdx = Math.min(ui.imageIdx, Math.max(0, imgs.length - 1));
    const currentImg = imgs[safeImgIdx];

    return `
      <div class="space-y-4">
        ${renderEmergencyStrip()}

        <!-- Category Filter + Quick Cross-Links -->
        <div class="bg-white rounded-2xl border border-slate-200 p-3 shadow-sm flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">
            ${cats.map(c => `
              <button type="button" onclick="APLS_MODULE.setCategory('${esc(c)}')"
                      class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${ui.category === c ? 'bg-slate-900 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
                ${c === 'ALL' ? `All Algorithms (${A.algorithms.length})` : esc(c)}
              </button>
            `).join('')}
          </div>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" onclick="HUB.navigate('dosing-calculator')" class="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-extrabold">Open Dosing Calculator →</button>
            <button type="button" onclick="HUB.navigate('mcq-bank')" class="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 text-xs font-extrabold">Practice APLS MCQs →</button>
            <button type="button" onclick="HUB.navigate('flashcards')" class="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-900 text-xs font-extrabold">APLS Flashcards →</button>
          </div>
        </div>

        <!-- Main Split: Algorithm List + Detail Viewer -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-3 shadow-sm space-y-1.5">
            <div class="px-2 pb-1 text-[10px] font-black uppercase tracking-wider text-slate-500">Loaded APLS 7e Algorithms (${filtered.length})</div>
            ${filtered.map(alg => `
              <button type="button" onclick="APLS_MODULE.selectAlgorithm('${esc(alg.id)}')"
                      class="w-full text-left px-3 py-2.5 rounded-xl border transition ${active && active.id === alg.id ? 'bg-rose-50 border-rose-400 text-rose-950 shadow-sm' : 'bg-white border-transparent hover:bg-slate-50 text-slate-800'}">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-extrabold leading-snug">${esc(alg.title)}</span>
                  <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[9px] font-bold shrink-0">${alg.images.length}p</span>
                </div>
                <div class="text-[10px] text-slate-500 mt-0.5">${esc(alg.category)} • ${esc(alg.edition)}</div>
              </button>
            `).join('')}
          </div>

          <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            ${active ? `
              <div class="border-b border-slate-200 pb-3">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="px-2 py-0.5 rounded-md bg-rose-700 text-white text-[10px] font-extrabold">${esc(active.category)}</span>
                  <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold">${esc(active.edition)}</span>
                </div>
                <h3 class="text-xl font-black text-slate-900 mt-1">${esc(active.title)}</h3>
                <p class="text-xs text-slate-600 mt-1">${esc(active.summary)}</p>
              </div>

              <!-- SA STG / Bara PICU Priority & Variance Note -->
              <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 space-y-1">
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded bg-teal-700 text-white text-[10px] font-extrabold uppercase">SA STG Priority Note</span>
                  <span class="font-extrabold">Local SA STG / Bara PICU Comparison</span>
                </div>
                <p class="leading-relaxed">${esc(active.stgVariance)}</p>
              </div>

              <!-- Step-by-Step Vertical Protocol -->
              <div class="space-y-2">
                <h4 class="text-xs font-black uppercase tracking-wider text-slate-700">Step-by-Step Protocol</h4>
                <ol class="list-decimal pl-5 space-y-1.5 text-xs text-slate-800 leading-relaxed">
                  ${active.steps.map(st => `<li>${esc(st)}</li>`).join('')}
                </ol>
              </div>

              <!-- Key Exam & Bedside Points -->
              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <h4 class="text-xs font-black uppercase tracking-wider text-slate-700">High-Yield Key Points</h4>
                <ul class="list-disc pl-5 space-y-1 text-xs text-slate-800">
                  ${active.keyPoints.map(kp => `<li>${esc(kp)}</li>`).join('')}
                </ul>
              </div>

              ${active.id === 'apls-sepsis-six' ? renderSepsisBandPanel(A) : ''}
              ${active.id === 'apls-burns' ? renderBurnsCalculator() : ''}
              ${active.id === 'apls-aide-memoire' ? renderAideMemoirePanel(A) : ''}

              <!-- Official APLS 7e Visual Algorithm Chart -->
              ${imgs.length ? `
                <div class="space-y-2 pt-2 border-t border-slate-200">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <h4 class="text-xs font-black uppercase tracking-wider text-slate-700">Official APLS 7th Edition Visual Chart</h4>
                    ${imgs.length > 1 ? `
                      <div class="flex flex-wrap gap-1">
                        ${imgs.map((im, idx) => `
                          <button type="button" onclick="APLS_MODULE.setImageIdx(${idx})"
                                  class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${idx === safeImgIdx ? 'bg-rose-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
                            ${esc(im.label)}
                          </button>
                        `).join('')}
                      </div>
                    ` : ''}
                  </div>
                  ${currentImg ? `
                    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-2 text-center">
                      <img loading="lazy" src="${esc(currentImg.src)}" alt="${esc(currentImg.label)}"
                           onclick="APLS_MODULE.openLightbox('${esc(currentImg.src)}')"
                           class="mx-auto max-h-[760px] w-auto object-contain rounded-xl cursor-zoom-in shadow-sm" />
                      <div class="flex flex-wrap items-center justify-center gap-2 mt-2">
                        <span class="text-[11px] text-slate-500 font-semibold">Tap image to zoom &amp; pan • ${esc(currentImg.label)}</span>
                        ${/dka|ketoacidosis/i.test((active.id || '') + ' ' + (active.title || '')) ? `
                          <button type="button" onclick="FLUIDS_DKA_MODULE && FLUIDS_DKA_MODULE.openDka()" class="px-3 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold shadow-sm">Open in Fluids &amp; DKA Engine →</button>
                        ` : ''}
                      </div>
                    </div>
                  ` : ''}
                </div>
              ` : ''}
            ` : ''}
          </div>
        </div>

        ${ui.lightboxSrc ? `
          <div id="aplsLightboxOverlay" class="fixed inset-0 z-[80] bg-slate-950/95 backdrop-blur-sm flex flex-col p-3 sm:p-4 select-none">
            <div class="flex items-center justify-between gap-2 pb-2 text-white">
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="APLS_MODULE.zoomBy(0.3)" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-extrabold">+ Zoom In</button>
                <button type="button" onclick="APLS_MODULE.zoomBy(-0.3)" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-extrabold">− Zoom Out</button>
                <button type="button" onclick="APLS_MODULE.resetZoom()" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold">Reset (${Math.round(ui.zoom * 100)}%)</button>
              </div>
              <button type="button" onclick="APLS_MODULE.closeLightbox()" class="px-3.5 py-1.5 rounded-xl bg-white text-slate-900 text-xs font-black shadow">Close ✕</button>
            </div>
            <div id="aplsZoomStage" class="flex-1 overflow-hidden flex items-center justify-center touch-none cursor-grab active:cursor-grabbing rounded-xl bg-slate-900/60"
                 onwheel="APLS_MODULE.handleWheel(event)"
                 onmousedown="APLS_MODULE.startDrag(event)"
                 ontouchstart="APLS_MODULE.handleTouchStart(event)"
                 ontouchmove="APLS_MODULE.handleTouchMove(event)"
                 ontouchend="APLS_MODULE.handleTouchEnd(event)">
              <img loading="lazy" id="aplsZoomImg" src="${esc(ui.lightboxSrc)}" alt="APLS 7e Algorithm Full View"
                   style="transform: translate(${ui.panX}px, ${ui.panY}px) scale(${ui.zoom}); transition: transform 0.08s ease-out;"
                   draggable="false"
                   class="max-h-[84vh] max-w-full object-contain rounded-xl shadow-2xl bg-white pointer-events-none" />
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function rerender(focusId) {
    const root = document.getElementById('aplsModuleRoot');
    if (root) {
      root.innerHTML = renderInner();
      if (window.lucide) window.lucide.createIcons();
    }
    if (focusId) {
      const el = document.getElementById(focusId);
      if (el) {
        el.focus();
        try { el.setSelectionRange(el.value.length, el.value.length); } catch (e) {}
      }
    }
  }

  window.APLS_MODULE = {
    renderView() {
      return `<div id="aplsModuleRoot">${renderInner()}</div>`;
    },
    setWeight(v) { ui.weightKg = v; rerender('aplsWeightInput'); },
    setCategory(c) { ui.category = c; ui.imageIdx = 0; rerender(); },
    selectAlgorithm(id) { ui.selectedId = id; ui.imageIdx = 0; rerender(); },
    setImageIdx(i) { ui.imageIdx = i; rerender(); },
    setSepsisBand(b) { ui.sepsisBand = b; rerender(); },
    setAideAge(i) { ui.aideAgeIdx = i; const rows = window.HUB_APLS && window.HUB_APLS.aideMemoireRows; if (rows && rows[i]) ui.weightKg = String(rows[i].wt); rerender(); },
    setBurnsFormula(m) { ui.burnsFormula = m; rerender(); },
    setBurnsWeight(v) { ui.weightKg = v; rerender('aplsBurnsWt'); },
    setBurnsTbsa(v) { ui.burnsTbsa = v; rerender('aplsBurnsTbsa'); },
    setBurnsHours(v) { ui.burnsHours = v; rerender('aplsBurnsHours'); },
    openLightbox(src) { ui.lightboxSrc = src; ui.zoom = 1; ui.panX = 0; ui.panY = 0; rerender(); },
    closeLightbox() { ui.lightboxSrc = ''; ui.zoom = 1; ui.panX = 0; ui.panY = 0; rerender(); },
    zoomBy(delta) {
      ui.zoom = Math.max(1, Math.min(4, +(ui.zoom + delta).toFixed(2)));
      if (ui.zoom === 1) { ui.panX = 0; ui.panY = 0; }
      rerender();
    },
    resetZoom() { ui.zoom = 1; ui.panX = 0; ui.panY = 0; rerender(); },
    handleWheel(e) {
      e.preventDefault();
      const d = e.deltaY < 0 ? 0.25 : -0.25;
      ui.zoom = Math.max(1, Math.min(4, +(ui.zoom + d).toFixed(2)));
      if (ui.zoom === 1) { ui.panX = 0; ui.panY = 0; }
      const img = document.getElementById('aplsZoomImg');
      if (img) img.style.transform = `translate(${ui.panX}px, ${ui.panY}px) scale(${ui.zoom})`;
    },
    startDrag(e) {
      if (ui.zoom <= 1) return;
      const sx = e.clientX - ui.panX, sy = e.clientY - ui.panY;
      const onMove = (mv) => {
        ui.panX = mv.clientX - sx; ui.panY = mv.clientY - sy;
        const img = document.getElementById('aplsZoomImg');
        if (img) img.style.transform = `translate(${ui.panX}px, ${ui.panY}px) scale(${ui.zoom})`;
      };
      const onUp = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    },
    _touchState: null,
    handleTouchStart(e) {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        this._touchState = { mode: 'pinch', dist: Math.hypot(dx, dy), startZoom: ui.zoom };
      } else if (e.touches.length === 1 && ui.zoom > 1) {
        this._touchState = { mode: 'pan', sx: e.touches[0].clientX - ui.panX, sy: e.touches[0].clientY - ui.panY };
      }
    },
    handleTouchMove(e) {
      if (!this._touchState) return;
      e.preventDefault();
      if (this._touchState.mode === 'pinch' && e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const ratio = Math.hypot(dx, dy) / (this._touchState.dist || 1);
        ui.zoom = Math.max(1, Math.min(4, +(this._touchState.startZoom * ratio).toFixed(2)));
        if (ui.zoom === 1) { ui.panX = 0; ui.panY = 0; }
      } else if (this._touchState.mode === 'pan' && e.touches.length === 1) {
        ui.panX = e.touches[0].clientX - this._touchState.sx;
        ui.panY = e.touches[0].clientY - this._touchState.sy;
      }
      const img = document.getElementById('aplsZoomImg');
      if (img) img.style.transform = `translate(${ui.panX}px, ${ui.panY}px) scale(${ui.zoom})`;
    },
    handleTouchEnd() { this._touchState = null; },
    openAlgorithmByKey(keyword) {
      const algos = (window.HUB_APLS && window.HUB_APLS.algorithms) || [];
      const exactMap = {
        'asystole|cardiac-arrest|vf-pvt': 'apls-cardiac-arrest',
        'convulsing|status-epilepticus|seizure': 'apls-status-epilepticus',
        'anaphylaxis': 'apls-anaphylaxis'
      };
      const exactId = exactMap[keyword] || keyword;
      let found = algos.find(a => a.id === exactId);
      if (!found) {
        const rx = new RegExp(keyword, 'i');
        found = algos.find(a => rx.test((a.id || '') + ' ' + (a.title || '')));
      }
      if (found) {
        ui.category = 'ALL';
        ui.selectedId = found.id;
        ui.imageIdx = 0;
      }
      if (window.HUB) window.HUB.navigate('apls');
      setTimeout(() => {
        const el = document.getElementById('aplsActiveChartPanel');
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };
})();
