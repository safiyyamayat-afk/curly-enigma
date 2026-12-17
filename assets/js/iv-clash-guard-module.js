/* ==========================================================================
   Mayat Study Hub v26.0 — Live IV Y-Site & PK Interaction Clash Guard
   (window.IV_CLASH_GUARD_MODULE)
   Checks selected drugs/fluids/conditions for:
   - Y-Site Precipitation & Physical Incompatibility
   - PK Enzyme Induction / Divalent Cation Chelation (DTG, Rifampicin, ART)
   - Fatal Contraindications (Valproate in Mitochondrial, Routine FFP in PALF, etc.)
   Zero Raw LaTeX • Clean Unicode • Teal Theme
   ========================================================================== */
(function () {
  'use strict';

  const ITEMS = [
    { id: 'ceftriaxone', label: 'Ceftriaxone IV', group: 'Antibiotics' },
    { id: 'calcium', label: 'IV Calcium / Ringer’s Lactate', group: 'Electrolytes / Fluids' },
    { id: 'dtg', label: 'Dolutegravir (DTG / TLD / ALD)', group: 'HIV / TB' },
    { id: 'rifampicin', label: 'Rifampicin', group: 'HIV / TB' },
    { id: 'atvr', label: 'Atazanavir/r (ATV/r)', group: 'HIV / TB' },
    { id: 'mgal', label: 'Mg / Al Antacids', group: 'Supplements / GI' },
    { id: 'cafe_oral', label: 'Oral Calcium / Iron (Fe)', group: 'Supplements / GI' },
    { id: 'adrenaline', label: 'Adrenaline Infusion', group: 'ICU / Resus' },
    { id: 'bicarb', label: 'Sodium Bicarbonate IV', group: 'Electrolytes / Fluids' },
    { id: 'valproate', label: 'Sodium Valproate', group: 'Neuro / Metabolic' },
    { id: 'mitochondrial', label: 'Suspected Mitochondrial / PALF', group: 'Clinical State' },
    { id: 'vancomycin', label: 'Vancomycin IV', group: 'Antibiotics' },
    { id: 'piptazo', label: 'Piperacillin-Tazobactam IV', group: 'Antibiotics' },
    { id: 'furosemide', label: 'Furosemide IV', group: 'ICU / Resus' },
    { id: 'amikacin', label: 'Amikacin / Gentamicin', group: 'Antibiotics' },
    { id: 'tpn', label: 'TPN / Lipid Emulsion', group: 'Electrolytes / Fluids' }
  ];

  const RULES = [
    {
      requires: ['ceftriaxone', 'calcium'],
      level: 'RED',
      type: 'FATAL Y-SITE PRECIPITATION',
      title: 'Ceftriaxone + IV Calcium / Ringer’s Lactate',
      detail: 'Forms lethal insoluble ceftriaxone–calcium salt precipitates in lungs and kidneys (contraindicated in neonates ≤ 28 days even via separate lines within 48 h; use Cefotaxime instead in neonates!). In older children, flush line thoroughly and never co-infuse in the same Y-site.'
    },
    {
      requires: ['adrenaline', 'bicarb'],
      level: 'RED',
      type: 'Y-SITE INACTIVATION',
      title: 'Adrenaline + Sodium Bicarbonate',
      detail: 'Alkaline bicarbonate rapidly oxidises and inactivates catecholamines (adrenaline, noradrenaline, dopamine, dobutamine) in the same IV line. Always infuse via dedicated separate lumen/line.'
    },
    {
      requires: ['bicarb', 'calcium'],
      level: 'RED',
      type: 'Y-SITE PRECIPITATION',
      title: 'Sodium Bicarbonate + IV Calcium',
      detail: 'Immediate insoluble calcium carbonate chalk precipitate occludes IV lines and causes microvascular emboli. Flush line thoroughly between infusions.'
    },
    {
      requires: ['valproate', 'mitochondrial'],
      level: 'RED',
      type: 'FATAL CONTRAINDICATION',
      title: 'Sodium Valproate in Suspected Mitochondrial / POLG / Unexplained PALF',
      detail: 'ABSOLUTE CONTRAINDICATION: Valproate precipitates irreversible fatal fulminant liver failure in POLG and mitochondrial hepatopathies. Use Levetiracetam or Phenobarbitone instead.'
    },
    {
      requires: ['atvr', 'rifampicin'],
      level: 'RED',
      type: 'CONTRAINDICATED PK INTERACTION',
      title: 'Atazanavir/ritonavir (ATV/r) + Rifampicin',
      detail: 'Rifampicin slashes ATV exposure by > 75% causing rapid HIV virological failure and severe hepatotoxicity. Switch PI to super-boosted LPV/r per SA 2026 guidelines or consult ADReC.'
    },
    {
      requires: ['dtg', 'rifampicin'],
      level: 'AMBER',
      type: 'MANDATORY DOSE ADJUSTMENT',
      title: 'Dolutegravir (DTG) + Rifampicin',
      detail: 'Rifampicin induces UGT1A1/CYP3A4. MUST double DTG to 12-hourly during rifampicin AND continue 12-hourly DTG for 2 full weeks AFTER stopping rifampicin.'
    },
    {
      requires: ['dtg', 'mgal'],
      level: 'AMBER',
      type: 'CHELATION SEPARATION',
      title: 'Dolutegravir (DTG) + Mg / Al Antacids',
      detail: 'Magnesium/aluminium antacids chelate DTG regardless of food. Give Mg/Al antacids at least 2 hours AFTER or 6 hours BEFORE DTG.'
    },
    {
      requires: ['dtg', 'cafe_oral'],
      level: 'AMBER',
      type: 'FOOD & SPACING RULE',
      title: 'Dolutegravir (DTG) + Oral Calcium / Iron',
      detail: 'SA 2026 Rule: Calcium and Iron supplements CAN be taken together with DTG if taken WITH food (otherwise separate by 2 h after / 6 h before). Separate Calcium and Iron from each other by 4 hours.'
    },
    {
      requires: ['vancomycin', 'piptazo'],
      level: 'AMBER',
      type: 'Y-SITE & NEPHROTOXICITY',
      title: 'Vancomycin + Piperacillin-Tazobactam',
      detail: 'Physically incompatible at Y-site (turbidity/precipitation) AND synergistic AKI risk. Infuse via separate ports/flush between doses and monitor daily creatinine + vancomycin troughs.'
    },
    {
      requires: ['vancomycin', 'amikacin'],
      level: 'AMBER',
      type: 'STACKED NEPHRO/OTOTOXICITY',
      title: 'Vancomycin + Aminoglycoside (Amikacin / Gentamicin)',
      detail: 'Additive nephrotoxicity and ototoxicity. Monitor daily U&E/creatinine, urine output, and therapeutic drug levels; step down empirically as soon as cultures allow.'
    },
    {
      requires: ['furosemide', 'amikacin'],
      level: 'AMBER',
      type: 'OTOTOXICITY STACKING',
      title: 'Furosemide + Aminoglycoside (Amikacin / Gentamicin)',
      detail: 'Loop diuretics potentiate aminoglycoside cochlear ototoxicity and nephrotoxicity. Ensure euvolaemia and avoid bolus co-administration.'
    },
    {
      requires: ['tpn', 'ceftriaxone'],
      level: 'RED',
      type: 'TPN CALCIUM PRECIPITATION',
      title: 'Ceftriaxone + TPN (Contains Calcium)',
      detail: 'TPN solutions contain calcium — NEVER co-infuse Ceftriaxone with TPN. In neonates, use Cefotaxime.'
    }
  ];

  const state = {
    selected: { ceftriaxone: true, calcium: true }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  function evaluateClashes(selectedIds) {
    const set = new Set(selectedIds || []);
    return RULES.filter(r => r.requires.every(req => set.has(req)));
  }

  function renderView() {
    const selectedIds = Object.keys(state.selected).filter(k => state.selected[k]);
    const clashes = evaluateClashes(selectedIds);
    const groups = [...new Set(ITEMS.map(i => i.group))];

    return `
      <div class="space-y-5">
        <div class="bg-slate-900 text-white rounded-2xl p-5 shadow-sm border border-slate-800">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-teal-300">Deterministic PICU &amp; Ward Line Safety</div>
              <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5">Live IV Y-Site &amp; PK Interaction Clash Guard</h2>
              <p class="text-xs sm:text-sm text-slate-300 mt-1">Tap the drugs, fluids, or clinical states active on your patient to flag Y-site precipitation, PK induction/chelation traps, and fatal contraindications.</p>
            </div>
            <button type="button" onclick="IV_CLASH_GUARD_MODULE.clearAll()" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 text-xs font-bold">Clear Selection</button>
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
          ${groups.map(grp => `
            <div class="space-y-1.5">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">${esc(grp)}</div>
              <div class="flex flex-wrap gap-2">
                ${ITEMS.filter(i => i.group === grp).map(i => `
                  <button type="button" onclick="IV_CLASH_GUARD_MODULE.toggle('${i.id}')"
                    class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${state.selected[i.id] ? 'bg-teal-600 text-white border-teal-600 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-400'}">
                    ${esc(i.label)}
                  </button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-extrabold text-slate-900">Detected Clashes &amp; Guards (${clashes.length})</h3>
            <span class="text-xs text-slate-500">${selectedIds.length} active selections</span>
          </div>
          ${clashes.length ? clashes.map(c => `
            <div class="bg-white rounded-2xl border-l-4 ${c.level === 'RED' ? 'border-l-rose-600 border-rose-200' : 'border-l-amber-500 border-amber-200'} border p-4 shadow-sm space-y-1.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-sm font-extrabold text-slate-900">${esc(c.title)}</span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${c.level === 'RED' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-900'}">${c.level} • ${esc(c.type)}</span>
              </div>
              <p class="text-xs text-slate-700 leading-relaxed">${esc(c.detail)}</p>
            </div>
          `).join('') : `
            <div class="bg-white rounded-2xl border border-teal-200 p-5 text-xs text-teal-900 font-semibold">
              No major Y-site precipitation or PK clashes triggered for the currently selected combination. Always verify individual drug dilutions and renal adjustments.
            </div>
          `}
        </div>
      </div>
    `;
  }

  window.IV_CLASH_GUARD_MODULE = {
    renderView,
    evaluateClashes,
    toggle(id) { state.selected[id] = !state.selected[id]; rerender(); },
    clearAll() { state.selected = {}; rerender(); }
  };
})();
