/* ============================================================================
 * MAYAT STUDY HUB v35.1 — INTERACTIVE ROAD TO HEALTH BOOKLET (RtHB)
 * Serial WHO 0–60 mo Growth Charts (Boys/Girls), Ward Bed Follow-Up Linking,
 * EPI-SA Immunisation Tracker, Vitamin A / Deworming & Side-by-Side Milestones.
 * POPIA-safe: Initials & Bed Label only (localStorage: mayat_rthb_records_v1).
 * ============================================================================ */
(function () {
  'use strict';

  const LS_KEY = 'mayat_rthb_records_v1';

  // WHO Child Growth Standards LMS Tables [ageMonths, L, M, S]
  const WAZ_M = [
    [0,0.3487,3.3464,0.1460],[3,0.1738,6.3762,0.1173],[6,0.1738,7.9340,0.1096],
    [9,0.1738,8.9014,0.1069],[12,0.1738,9.6479,0.1060],[18,0.1566,10.9385,0.1066],
    [24,0.1095,12.1515,0.1085],[36,0.0369,14.3429,0.1140],[48,-0.0252,16.3489,0.1205],
    [60,-0.0801,18.3366,0.1277]
  ];
  const WAZ_F = [
    [0,0.3809,3.2322,0.1417],[3,0.1306,5.8458,0.1262],[6,0.0566,7.2970,0.1221],
    [9,-0.0046,8.2254,0.1201],[12,-0.0504,8.9481,0.1190],[18,-0.1160,10.2261,0.1180],
    [24,-0.1570,11.4775,0.1183],[36,-0.2070,13.8503,0.1229],[48,-0.2400,16.0697,0.1302],
    [60,-0.2680,18.2193,0.1389]
  ];
  const HAZ_M = [
    [0,1,49.88,0.0380],[3,1,61.43,0.0332],[6,1,67.62,0.0319],[9,1,71.97,0.0316],
    [12,1,75.75,0.0317],[18,1,82.26,0.0325],[24,1,87.12,0.0342],[36,1,96.08,0.0378],
    [48,1,103.33,0.0402],[60,1,109.99,0.0422]
  ];
  const HAZ_F = [
    [0,1,49.15,0.0379],[3,1,59.80,0.0344],[6,1,65.73,0.0338],[9,1,70.14,0.0340],
    [12,1,74.02,0.0342],[18,1,80.71,0.0353],[24,1,85.72,0.0368],[36,1,95.05,0.0394],
    [48,1,102.73,0.0413],[60,1,109.43,0.0428]
  ];
  // WHO Head Circumference-for-Age 0–24 months [ageMonths, L, M, S]
  const HCZ_M = [
    [0,1,34.46,0.0369],[3,1,40.51,0.0289],[6,1,43.33,0.0277],[9,1,45.00,0.0272],
    [12,1,46.07,0.0270],[18,1,47.37,0.0268],[24,1,48.27,0.0269]
  ];
  const HCZ_F = [
    [0,1,33.88,0.0350],[3,1,39.53,0.0294],[6,1,42.19,0.0283],[9,1,43.82,0.0278],
    [12,1,44.89,0.0275],[18,1,46.23,0.0273],[24,1,47.18,0.0274]
  ];

  // SA EPI-SA Immunisation Schedule
  const EPI_SCHEDULE = [
    { id: 'bcg', ageLabel: 'Birth', ageM: 0, vaccine: 'BCG', site: 'Right upper arm (ID)', note: 'Protect against severe/miliary TB & TBM.' },
    { id: 'opv0', ageLabel: 'Birth', ageM: 0, vaccine: 'OPV (0)', site: 'Oral drops', note: 'Live attenuated polio dose at birth.' },
    { id: 'opv1', ageLabel: '6 wks', ageM: 1.5, vaccine: 'OPV (1)', site: 'Oral drops', note: '' },
    { id: 'rv1', ageLabel: '6 wks', ageM: 1.5, vaccine: 'Rotavirus (RV 1)', site: 'Oral', note: 'Verify current age cutoff per NDoH circular.' },
    { id: 'hex1', ageLabel: '6 wks', ageM: 1.5, vaccine: 'DTaP-IPV-Hib-HBV (1)', site: 'Left thigh (IM)', note: 'Hexavalent dose 1.' },
    { id: 'pcv1', ageLabel: '6 wks', ageM: 1.5, vaccine: 'PCV (1)', site: 'Right thigh (IM)', note: 'Pneumococcal conjugate.' },
    { id: 'hex2', ageLabel: '10 wks', ageM: 2.5, vaccine: 'DTaP-IPV-Hib-HBV (2)', site: 'Left thigh (IM)', note: 'Hexavalent dose 2.' },
    { id: 'rv2', ageLabel: '14 wks', ageM: 3.5, vaccine: 'Rotavirus (RV 2)', site: 'Oral', note: '' },
    { id: 'hex3', ageLabel: '14 wks', ageM: 3.5, vaccine: 'DTaP-IPV-Hib-HBV (3)', site: 'Left thigh (IM)', note: 'Hexavalent dose 3.' },
    { id: 'pcv2', ageLabel: '14 wks', ageM: 3.5, vaccine: 'PCV (2)', site: 'Right thigh (IM)', note: '' },
    { id: 'mr1', ageLabel: '6 mos', ageM: 6, vaccine: 'Measles (1)', site: 'Right thigh (SC/IM)', note: 'SA schedule early 6-month dose.' },
    { id: 'pcv3', ageLabel: '9 mos', ageM: 9, vaccine: 'PCV (3)', site: 'Right thigh (IM)', note: 'Booster dose.' },
    { id: 'mr2', ageLabel: '12 mos', ageM: 12, vaccine: 'Measles (2)', site: 'Right upper arm / thigh', note: 'Second routine measles dose.' },
    { id: 'hex4', ageLabel: '18 mos', ageM: 18, vaccine: 'DTaP-IPV-Hib-HBV (4)', site: 'Left upper arm (IM)', note: '18-month booster.' },
    { id: 'td6', ageLabel: '6 yrs', ageM: 72, vaccine: 'Td (6 yrs)', site: 'Left upper arm (IM)', note: 'Tetanus & reduced diphtheria booster.' },
    { id: 'td12', ageLabel: '12 yrs', ageM: 144, vaccine: 'Td (12 yrs)', site: 'Left upper arm (IM)', note: 'Adolescent booster (plus HPV Grade 5 per DoH).' }
  ];

  // Vitamin A & Deworming Schedule (6–60 months)
  const VITA_DEWORM = [
    { id: 'va6', ageM: 6, label: '6 months', vitA: '100 000 IU (blue capsule)', deworm: '—' },
    { id: 'va12', ageM: 12, label: '12 months', vitA: '200 000 IU (red capsule)', deworm: 'Mebendazole 100 mg PO bd × 3d (or 500 mg stat)' },
    { id: 'va18', ageM: 18, label: '18 months', vitA: '200 000 IU (red capsule)', deworm: 'Mebendazole 500 mg stat' },
    { id: 'va24', ageM: 24, label: '24 months', vitA: '200 000 IU (red capsule)', deworm: 'Albendazole 400 mg stat (or Mebendazole 500 mg)' },
    { id: 'va30', ageM: 30, label: '30 months', vitA: '200 000 IU (red capsule)', deworm: 'Albendazole 400 mg stat' },
    { id: 'va36', ageM: 36, label: '36 months', vitA: '200 000 IU (red capsule)', deworm: 'Albendazole 400 mg stat' },
    { id: 'va42', ageM: 42, label: '42 months', vitA: '200 000 IU (red capsule)', deworm: 'Albendazole 400 mg stat' },
    { id: 'va48', ageM: 48, label: '48 months', vitA: '200 000 IU (red capsule)', deworm: 'Albendazole 400 mg stat' },
    { id: 'va54', ageM: 54, label: '54 months', vitA: '200 000 IU (red capsule)', deworm: 'Albendazole 400 mg stat' },
    { id: 'va60', ageM: 60, label: '60 months', vitA: '200 000 IU (red capsule)', deworm: 'Albendazole 400 mg stat' }
  ];

  // Developmental Milestones (RtHB Screening)
  const MILESTONES = [
    { id: 'ms_6w', age: '6 wks', text: 'Fixes/follows briefly; lifts head momentarily in prone; startles to loud sound' },
    { id: 'ms_14w', age: '14 wks', text: 'Social smile; coos/babbles; holds head steady when upright; reaches for objects' },
    { id: 'ms_6m', age: '6 mos', text: 'Rolls over; sits with support; transfers toy hand-to-hand; laughs & turns to voice' },
    { id: 'ms_9m', age: '9 mos', text: 'Sits unsupported; crawls/commando crawls; pincer grasp emerging; mama/dada (non-specific)' },
    { id: 'ms_12m', age: '12 mos', text: 'Pulls to stand / cruises; waves bye-bye; 1–2 meaningful words; understands "no"' },
    { id: 'ms_18m', age: '18 mos', text: 'Walks independently; drinks from cup; points to show interest; 6–15+ single words' },
    { id: 'ms_24m', age: '24 mos', text: 'Runs & kicks ball; 2-word phrases; follows 2-step command; towers 4–6 blocks' },
    { id: 'ms_3y', age: '3 yrs', text: 'Rides tricycle; 3-word sentences; copies circle; dry by day; imaginative play' },
    { id: 'ms_5y', age: '5 yrs', text: 'Hops on one foot; dresses independently; copies triangle; fluent conversation' }
  ];

  const state = {
    subtab: 'charts', // charts | visits | epi | vita | milestones
    chartType: 'waz', // waz | haz | hcz
    selectedVisitIdx: null,
    activeRecordId: null
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function interpLMS(table, ageM) {
    if (ageM <= table[0][0]) return table[0].slice(1);
    if (ageM >= table[table.length - 1][0]) return table[table.length - 1].slice(1);
    for (let i = 0; i < table.length - 1; i++) {
      const a0 = table[i][0], a1 = table[i + 1][0];
      if (ageM >= a0 && ageM <= a1) {
        const f = (ageM - a0) / (a1 - a0);
        return [
          table[i][1] + f * (table[i + 1][1] - table[i][1]),
          table[i][2] + f * (table[i + 1][2] - table[i][2]),
          table[i][3] + f * (table[i + 1][3] - table[i][3])
        ];
      }
    }
    return table[table.length - 1].slice(1);
  }

  function lmsToVal(z, [L, M, S]) {
    if (Math.abs(L) < 1e-6) return M * Math.exp(S * z);
    const inner = 1 + L * S * z;
    return inner > 0 ? M * Math.pow(inner, 1 / L) : M;
  }

  function valToZ(x, [L, M, S]) {
    if (!x || x <= 0) return null;
    if (Math.abs(L) < 1e-6) return Math.log(x / M) / S;
    return (Math.pow(x / M, L) - 1) / (L * S);
  }

  function getTable(type, sex) {
    if (type === 'haz') return sex === 'F' ? HAZ_F : HAZ_M;
    if (type === 'hcz') return sex === 'F' ? HCZ_F : HCZ_M;
    return sex === 'F' ? WAZ_F : WAZ_M;
  }

  function loadStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
      if (!Array.isArray(raw.records)) raw.records = [];
      return raw;
    } catch (_) {
      return { activeId: null, records: [] };
    }
  }

  function saveStore(store) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(store)); } catch (_) {}
  }

  function ensureActiveRecord() {
    const store = loadStore();
    if (!store.records.length) {
      // Seed one sample de-identified demo record so the graph immediately demonstrates plotting
      const demo = {
        id: 'demo_rthb',
        label: 'Demo — Ward 36A Bed 2 (L.M.)',
        sex: 'M',
        linkedBedId: null,
        pretermGaWks: '',
        visits: [
          { date: '2026-03-15', ageM: 0, wtKg: 3.1, htCm: 49.0, hcCm: 34.2, muacCm: '', ward: 'Labour Ward', note: 'Birth weight, term SVD' },
          { date: '2026-06-18', ageM: 3, wtKg: 5.9, htCm: 60.2, hcCm: 40.0, muacCm: '', ward: 'Well-Baby Clinic', note: 'EBF, thrashing well' },
          { date: '2026-09-20', ageM: 6, wtKg: 7.2, htCm: 66.5, hcCm: 42.8, muacCm: 13.8, ward: 'Well-Baby Clinic', note: 'Complementary feeds started' },
          { date: '2026-12-19', ageM: 9, wtKg: 7.6, htCm: 70.1, hcCm: 44.3, muacCm: 12.9, ward: 'Ward 36A', note: 'Post-GEU admission — monitor catch-up' }
        ],
        epiDone: { bcg: '2026-03-15', opv0: '2026-03-15', opv1: '2026-05-01', rv1: '2026-05-01', hex1: '2026-05-01', pcv1: '2026-05-01', hex2: '2026-06-01', rv2: '2026-06-29', hex3: '2026-06-29', pcv2: '2026-06-29' },
        vitADone: { va6: '2026-09-20' },
        milestonesDone: { ms_6w: true, ms_14w: true, ms_6m: true }
      };
      store.records.push(demo);
      store.activeId = demo.id;
      saveStore(store);
    }
    if (state.activeRecordId && store.records.some(r => r.id === state.activeRecordId)) {
      return store.records.find(r => r.id === state.activeRecordId);
    }
    const found = store.records.find(r => r.id === store.activeId) || store.records[0];
    state.activeRecordId = found.id;
    return found;
  }

  function updateRecord(rec) {
    const store = loadStore();
    const idx = store.records.findIndex(r => r.id === rec.id);
    if (idx >= 0) store.records[idx] = rec;
    else store.records.push(rec);
    store.activeId = rec.id;
    saveStore(store);
  }

  function zBadge(z) {
    if (z == null || !Number.isFinite(z)) return '<span class="text-slate-400">—</span>';
    const r = z.toFixed(1);
    if (z < -3) return `<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-900 font-extrabold text-[10px]">${r} SD (Severe)</span>`;
    if (z < -2) return `<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-extrabold text-[10px]">${r} SD (Mod)</span>`;
    if (z > 3) return `<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-900 font-extrabold text-[10px]">+${r} SD</span>`;
    if (z > 2) return `<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-extrabold text-[10px]">+${r} SD</span>`;
    return `<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-bold text-[10px]">${z >= 0 ? '+' : ''}${r} SD</span>`;
  }

  function muacBadge(muac) {
    const m = Number(muac);
    if (!muac || !Number.isFinite(m) || m <= 0) return '—';
    if (m < 11.5) return `<span class="px-1.5 py-0.5 rounded bg-rose-600 text-white font-extrabold text-[10px]">${m.toFixed(1)} cm (SAM)</span>`;
    if (m < 12.5) return `<span class="px-1.5 py-0.5 rounded bg-amber-500 text-white font-extrabold text-[10px]">${m.toFixed(1)} cm (MAM)</span>`;
    return `<span class="px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold text-[10px]">${m.toFixed(1)} cm (Normal)</span>`;
  }

  function getCorrectedAgeM(ageM, pretermGaWks) {
    const ga = Number(pretermGaWks);
    if (!ga || ga >= 37 || ga < 22 || ageM > 24) return ageM;
    return Math.max(0, +(ageM - ((40 - ga) / 4.33)).toFixed(1));
  }

  function renderGrowthSvg(rec, type) {
    const isBoy = rec.sex !== 'F';
    const table = getTable(type, rec.sex);
    const maxAge = type === 'hcz' ? 24 : 60;
    const minY = type === 'waz' ? 1 : (type === 'haz' ? 40 : 30);
    const maxY = type === 'waz' ? 28 : (type === 'haz' ? 128 : 54);
    const title = type === 'waz'
      ? `Weight-for-Age (${isBoy ? 'Boys' : 'Girls'}, 0–60 mo)`
      : (type === 'haz'
        ? `Length / Height-for-Age (${isBoy ? 'Boys' : 'Girls'}, 0–60 mo)`
        : `Head Circumference-for-Age (${isBoy ? 'Boys' : 'Girls'}, 0–24 mo)`);
    const unit = type === 'waz' ? 'kg' : 'cm';

    const W = 720, H = 350;
    const padL = 52, padR = 54, padT = 24, padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xOf = a => padL + (Math.max(0, Math.min(maxAge, a)) / maxAge) * plotW;
    const yOf = v => padT + plotH - ((Math.max(minY, Math.min(maxY, v)) - minY) / (maxY - minY)) * plotH;

    const zLines = [
      { z: 3, color: '#ef4444', dash: '4,3', label: '+3 SD' },
      { z: 2, color: '#f59e0b', dash: '5,3', label: '+2 SD' },
      { z: 0, color: '#10b981', dash: '', label: '0 SD (Median)' },
      { z: -2, color: '#f59e0b', dash: '5,3', label: '-2 SD' },
      { z: -3, color: '#dc2626', dash: '4,3', label: '-3 SD' }
    ];

    const step = type === 'hcz' ? 1 : 2;
    const ages = [];
    for (let a = 0; a <= maxAge; a += step) ages.push(a);

    // Build shaded normal zone polygon (-2 to +2 SD)
    const upperPts = ages.map(a => `${xOf(a).toFixed(1)},${yOf(lmsToVal(2, interpLMS(table, a))).toFixed(1)}`);
    const lowerPts = [...ages].reverse().map(a => `${xOf(a).toFixed(1)},${yOf(lmsToVal(-2, interpLMS(table, a))).toFixed(1)}`);
    const bandFill = isBoy ? 'rgba(14, 165, 233, 0.10)' : 'rgba(236, 72, 153, 0.10)';
    const accent = isBoy ? '#0284c7' : '#db2777';

    // Grid lines
    const yTicks = type === 'waz' ? [2, 6, 10, 14, 18, 22, 26] : (type === 'haz' ? [45, 60, 75, 90, 105, 120] : [32, 36, 40, 44, 48, 52]);
    const xTicks = type === 'hcz' ? [0, 3, 6, 9, 12, 15, 18, 21, 24] : [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60];

    const gridSvg = [
      ...yTicks.map(y => `<line x1="${padL}" y1="${yOf(y)}" x2="${W - padR}" y2="${yOf(y)}" stroke="#e2e8f0" stroke-width="1" /><text x="${padL - 8}" y="${yOf(y) + 4}" text-anchor="end" font-size="10" fill="#64748b" font-weight="600">${y}</text>`),
      ...xTicks.map(x => `<line x1="${xOf(x)}" y1="${padT}" x2="${xOf(x)}" y2="${H - padB}" stroke="#e2e8f0" stroke-width="1" /><text x="${xOf(x)}" y="${H - padB + 16}" text-anchor="middle" font-size="10" fill="#64748b" font-weight="600">${x}</text>`)
    ].join('');

    const curvesSvg = zLines.map(zl => {
      const pts = ages.map(a => `${xOf(a).toFixed(1)},${yOf(lmsToVal(zl.z, interpLMS(table, a))).toFixed(1)}`).join(' ');
      const endY = yOf(lmsToVal(zl.z, interpLMS(table, maxAge)));
      return `<polyline fill="none" stroke="${zl.color}" stroke-width="${zl.z === 0 ? 2.2 : 1.4}" stroke-dasharray="${zl.dash}" points="${pts}" />
              <text x="${W - padR + 5}" y="${endY + 3}" font-size="9.5" font-weight="800" fill="${zl.color}">${zl.label}</text>`;
    }).join('');

    // Plot patient visits
    const sorted = (rec.visits || []).slice().sort((a, b) => Number(a.ageM) - Number(b.ageM));
    const plotPts = [];
    sorted.forEach((v, idx) => {
      const val = type === 'waz' ? Number(v.wtKg) : (type === 'haz' ? Number(v.htCm) : Number(v.hcCm));
      const rawAge = Number(v.ageM);
      const effAge = getCorrectedAgeM(rawAge, rec.pretermGaWks);
      if (!val || val <= 0 || !Number.isFinite(effAge) || effAge > maxAge) return;
      const z = valToZ(val, interpLMS(table, effAge));
      plotPts.push({ idx, v, val, rawAge, effAge, z, x: xOf(effAge), y: yOf(val) });
    });

    const lineSvg = plotPts.length >= 2
      ? `<polyline fill="none" stroke="${accent}" stroke-width="2.8" stroke-linejoin="round" points="${plotPts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}" />`
      : '';

    const dotsSvg = plotPts.map(p => {
      const isSel = state.selectedVisitIdx === p.idx;
      const dotColor = (p.z != null && p.z < -3) ? '#dc2626' : ((p.z != null && p.z < -2) ? '#d97706' : accent);
      return `<g class="cursor-pointer" onclick="RTHB_MODULE.selectVisit(${p.idx})">
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isSel ? 8 : 6}" fill="${dotColor}" stroke="#fff" stroke-width="2" />
        <title>${esc(p.v.date)} | ${p.effAge} mo | ${p.val} ${unit} (${p.z != null ? p.z.toFixed(1) + ' SD' : ''})</title>
      </g>`;
    }).join('');

    const sel = plotPts.find(p => p.idx === state.selectedVisitIdx) || plotPts[plotPts.length - 1];
    const detailBar = sel
      ? `<div class="mt-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <strong>Selected Point:</strong> ${esc(sel.v.date)} • Age ${sel.rawAge} mo${sel.effAge !== sel.rawAge ? ` (Corrected ${sel.effAge} mo)` : ''} • <strong>${sel.val} ${unit}</strong> ${zBadge(sel.z)}
            ${sel.v.ward ? `<span class="ml-1.5 px-1.5 py-0.5 rounded bg-teal-50 text-teal-800 font-semibold">${esc(sel.v.ward)}</span>` : ''}
            ${sel.v.note ? `<span class="ml-1.5 text-slate-600">— ${esc(sel.v.note)}</span>` : ''}
          </div>
          <span class="text-[11px] text-slate-500">${plotPts.length} plotted visit${plotPts.length === 1 ? '' : 's'}</span>
        </div>`
      : `<div class="mt-2 p-2.5 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-xs text-slate-500">No valid ${unit} points plotted in this age range yet — add a visit below.</div>`;

    return `
      <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h3 class="text-sm font-extrabold text-slate-900">${esc(title)}</h3>
          <div class="flex items-center gap-1.5 text-[11px] font-bold">
            <span class="px-2 py-0.5 rounded-full ${isBoy ? 'bg-sky-100 text-sky-900' : 'bg-pink-100 text-pink-900'}">WHO LMS ${isBoy ? 'Boys' : 'Girls'}</span>
            ${rec.pretermGaWks && Number(rec.pretermGaWks) < 37 ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">Preterm GA ${esc(rec.pretermGaWks)}w corrected (&le;24 mo)</span>` : ''}
          </div>
        </div>
        <div class="w-full overflow-x-auto">
          <svg viewBox="0 0 ${W} ${H}" class="w-full h-auto min-w-[520px] select-none" role="img" aria-label="${esc(title)}">
            <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
            ${gridSvg}
            <polygon points="${upperPts.join(' ')} ${lowerPts.join(' ')}" fill="${bandFill}" />
            ${curvesSvg}
            ${lineSvg}
            ${dotsSvg}
            <text x="${W / 2}" y="${H - 8}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Age (completed months)</text>
            <text x="14" y="${H / 2}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 14 ${H / 2})">${unit}</text>
          </svg>
        </div>
        ${detailBar}
      </div>
    `;
  }

  function renderRecordHeader(rec) {
    const store = loadStore();
    const wardBeds = (window.WARD_BEDS_MODULE && typeof window.WARD_BEDS_MODULE.getBeds === 'function')
      ? window.WARD_BEDS_MODULE.getBeds()
      : [];
    const latest = (rec.visits || []).slice().sort((a, b) => Number(a.ageM) - Number(b.ageM)).slice(-1)[0];
    const latestWaz = latest && latest.wtKg ? valToZ(Number(latest.wtKg), interpLMS(getTable('waz', rec.sex), getCorrectedAgeM(Number(latest.ageM), rec.pretermGaWks))) : null;
    const latestHaz = latest && latest.htCm ? valToZ(Number(latest.htCm), interpLMS(getTable('haz', rec.sex), getCorrectedAgeM(Number(latest.ageM), rec.pretermGaWks))) : null;

    return `
      <div class="rounded-3xl bg-gradient-to-br ${rec.sex === 'F' ? 'from-rose-950 via-pink-900 to-slate-900 border-pink-700/60' : 'from-slate-900 via-teal-950 to-sky-950 border-teal-700/60'} text-white p-5 shadow-md border space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
              SA Road to Health Booklet • Interactive Ward Tracker
            </div>
            <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight">Road to Health Booklet (RtHB)</h1>
            <p class="text-xs text-slate-200 mt-1">Plot serial WHO growth curves, link saved @Work ward beds, track EPI-SA vaccines, Vitamin A/deworming &amp; developmental milestones. POPIA-safe: initials &amp; bed labels only.</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" onclick="RTHB_MODULE.copySummary()" class="px-3 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-extrabold">Copy Ward Summary</button>
            <button type="button" onclick="RTHB_MODULE.newRecordPrompt()" class="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold">+ New Child</button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-3 border-t border-white/15 text-xs">
          <div>
            <label class="block text-[10px] font-bold uppercase text-slate-300 mb-1">Active Booklet Record</label>
            <select onchange="RTHB_MODULE.selectRecord(this.value)" class="w-full px-2.5 py-1.5 rounded-xl bg-white text-slate-900 font-bold">
              ${store.records.map(r => `<option value="${esc(r.id)}" ${r.id === rec.id ? 'selected' : ''}>${esc(r.label)} (${r.sex === 'F' ? 'Girl' : 'Boy'})</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-bold uppercase text-slate-300 mb-1">Sex &amp; Preterm GA (wks)</label>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="RTHB_MODULE.setSex('M')" class="flex-1 py-1.5 rounded-xl font-extrabold border ${rec.sex !== 'F' ? 'bg-sky-500 text-white border-sky-300' : 'bg-white/10 text-slate-200 border-white/20'}">♂ Boy</button>
              <button type="button" onclick="RTHB_MODULE.setSex('F')" class="flex-1 py-1.5 rounded-xl font-extrabold border ${rec.sex === 'F' ? 'bg-pink-500 text-white border-pink-300' : 'bg-white/10 text-slate-200 border-white/20'}">♀ Girl</button>
              <input type="number" min="22" max="42" placeholder="GA" title="Birth GA (weeks) for preterm correction" value="${esc(rec.pretermGaWks || '')}"
                onchange="RTHB_MODULE.setPretermGa(this.value)" class="w-16 px-2 py-1.5 rounded-xl bg-white text-slate-900 font-bold text-center" />
            </div>
          </div>
          <div>
            <label class="block text-[10px] font-bold uppercase text-slate-300 mb-1">Import / Link @Work Ward Bed (${wardBeds.length})</label>
            <select onchange="if(this.value) RTHB_MODULE.importFromWardBed(this.value); this.selectedIndex=0;" class="w-full px-2.5 py-1.5 rounded-xl bg-white text-slate-900 font-bold">
              <option value="">Link saved ward bed…</option>
              ${wardBeds.map(b => `<option value="${esc(b.id)}">${esc(b.bed)} • ${esc(b.initials)} (${b.weightKg != null ? b.weightKg + ' kg' : 'Wt needed'})</option>`).join('')}
            </select>
          </div>
        </div>

        ${latest ? `
          <div class="flex flex-wrap items-center gap-2 text-xs pt-1">
            <span class="px-2 py-0.5 rounded bg-white/10 font-bold">Latest: ${esc(latest.date)} (${latest.ageM} mo)</span>
            <span class="px-2 py-0.5 rounded bg-white/10 font-bold">Wt: ${latest.wtKg || '—'} kg</span>
            ${latestWaz != null ? zBadge(latestWaz) : ''}
            <span class="px-2 py-0.5 rounded bg-white/10 font-bold">Len/Ht: ${latest.htCm || '—'} cm</span>
            ${latestHaz != null ? zBadge(latestHaz) : ''}
            ${latest.muacCm ? `<span>MUAC: ${muacBadge(latest.muacCm)}</span>` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderAddVisitForm(rec) {
    const today = new Date().toISOString().slice(0, 10);
    return `
      <form onsubmit="event.preventDefault(); RTHB_MODULE.addVisitFromForm(this);" class="rounded-2xl bg-teal-50/70 border border-teal-200 p-4 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-extrabold text-teal-950">+ Plot New Measurement / Ward Follow-Up</h3>
          <span class="text-[11px] text-teal-800 font-semibold">Leave unused fields blank</span>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-xs">
          <label class="block"><span class="font-bold text-slate-700">Date</span>
            <input name="date" type="date" value="${today}" required class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
          <label class="block"><span class="font-bold text-slate-700">Age (mos)</span>
            <input name="ageM" type="number" step="0.1" min="0" max="216" required placeholder="e.g. 9" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
          <label class="block"><span class="font-bold text-slate-700">Weight (kg)</span>
            <input name="wtKg" type="number" step="0.01" min="0.4" max="130" placeholder="0.4–130" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
          <label class="block"><span class="font-bold text-slate-700">Len/Ht (cm)</span>
            <input name="htCm" type="number" step="0.1" min="25" max="200" placeholder="cm" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
          <label class="block"><span class="font-bold text-slate-700">HC (cm)</span>
            <input name="hcCm" type="number" step="0.1" min="20" max="65" placeholder="cm" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
          <label class="block"><span class="font-bold text-slate-700">MUAC (cm)</span>
            <input name="muacCm" type="number" step="0.1" min="5" max="35" placeholder="6–59m" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
          <label class="block"><span class="font-bold text-slate-700">Ward / Clinic</span>
            <input name="ward" type="text" placeholder="e.g. Ward 36A" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <input name="note" type="text" placeholder="Clinical note / feeding / follow-up plan (e.g. F-75 → F-100 catch-up, review in 2 wks)" class="flex-1 min-w-[220px] px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs" />
          <button type="submit" class="px-4 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold">Plot on Growth Chart</button>
        </div>
      </form>
    `;
  }

  function renderVisitsTable(rec) {
    const sorted = (rec.visits || []).slice().map((v, origIdx) => ({ v, origIdx })).sort((a, b) => Number(a.v.ageM) - Number(b.v.ageM));
    const rows = sorted.map((item, i) => {
      const v = item.v;
      const effAge = getCorrectedAgeM(Number(v.ageM), rec.pretermGaWks);
      const waz = v.wtKg ? valToZ(Number(v.wtKg), interpLMS(getTable('waz', rec.sex), effAge)) : null;
      const haz = v.htCm ? valToZ(Number(v.htCm), interpLMS(getTable('haz', rec.sex), effAge)) : null;
      const hcz = v.hcCm && effAge <= 24 ? valToZ(Number(v.hcCm), interpLMS(getTable('hcz', rec.sex), effAge)) : null;
      let delta = '—';
      if (i > 0 && v.wtKg && sorted[i - 1].v.wtKg) {
        const dWt = (Number(v.wtKg) - Number(sorted[i - 1].v.wtKg));
        const dDays = Math.max(1, (Date.parse(v.date) - Date.parse(sorted[i - 1].v.date)) / 86400000);
        const gPerDay = Number.isFinite(dDays) && dDays > 0 ? Math.round((dWt * 1000) / dDays) : null;
        delta = `${dWt >= 0 ? '+' : ''}${dWt.toFixed(2)} kg${gPerDay != null ? ` (${gPerDay >= 0 ? '+' : ''}${gPerDay} g/d)` : ''}`;
      }
      return `
        <tr class="odd:bg-white even:bg-slate-50/60">
          <td class="p-2 border border-slate-200 font-semibold">${esc(v.date)}</td>
          <td class="p-2 border border-slate-200">${esc(v.ageM)} mo${effAge !== Number(v.ageM) ? `<div class="text-[10px] text-amber-800">Corr: ${effAge}m</div>` : ''}</td>
          <td class="p-2 border border-slate-200 font-bold">${v.wtKg || '—'}<div>${zBadge(waz)}</div></td>
          <td class="p-2 border border-slate-200 text-[11px]">${delta}</td>
          <td class="p-2 border border-slate-200 font-bold">${v.htCm || '—'}<div>${zBadge(haz)}</div></td>
          <td class="p-2 border border-slate-200 font-bold">${v.hcCm || '—'}<div>${hcz != null ? zBadge(hcz) : ''}</div></td>
          <td class="p-2 border border-slate-200">${muacBadge(v.muacCm)}</td>
          <td class="p-2 border border-slate-200 text-[11px]"><strong>${esc(v.ward || '—')}</strong><div class="text-slate-600">${esc(v.note || '')}</div></td>
          <td class="p-2 border border-slate-200 text-center">
            <button type="button" onclick="RTHB_MODULE.deleteVisit(${item.origIdx})" class="text-rose-700 hover:underline text-[11px] font-bold">Del</button>
          </td>
        </tr>
      `;
    }).join('');

    return `
      <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-extrabold text-slate-900">Serial Ward &amp; Clinic Follow-Up Log (${sorted.length} visits)</h3>
          <span class="text-[11px] text-slate-500">Auto-computes WHO Z-scores &amp; g/day growth velocity</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left border-collapse">
            <thead>
              <tr class="bg-slate-900 text-white">
                <th class="p-2 border border-slate-700">Date</th>
                <th class="p-2 border border-slate-700">Age</th>
                <th class="p-2 border border-slate-700">Weight (kg) / WAZ</th>
                <th class="p-2 border border-slate-700">Δ Weight</th>
                <th class="p-2 border border-slate-700">Len/Ht (cm) / HAZ</th>
                <th class="p-2 border border-slate-700">HC (cm) / HCZ</th>
                <th class="p-2 border border-slate-700">MUAC</th>
                <th class="p-2 border border-slate-700">Ward / Plan</th>
                <th class="p-2 border border-slate-700"></th>
              </tr>
            </thead>
            <tbody>${rows || '<tr><td colspan="9" class="p-4 text-center text-slate-500">No visits logged yet.</td></tr>'}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderEpiTab(rec) {
    const done = rec.epiDone || {};
    const latestAgeM = (rec.visits || []).reduce((m, v) => Math.max(m, Number(v.ageM) || 0), 0);
    const overdue = EPI_SCHEDULE.filter(e => e.ageM <= latestAgeM && e.ageM < 72 && !done[e.id]);
    const doneCount = EPI_SCHEDULE.filter(e => !!done[e.id]).length;

    return `
      <div class="space-y-3">
        ${overdue.length ? `
          <div class="p-3 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-950 font-semibold">
            <strong>Catch-Up Alert (${overdue.length} dose${overdue.length === 1 ? '' : 's'} due / overdue at ${latestAgeM} mo):</strong>
            ${overdue.map(e => `${e.vaccine} (${e.ageLabel})`).join(' • ')}
          </div>
        ` : `<div class="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold">No overdue EPI-SA doses flagged for current age (${latestAgeM} mo).</div>`}

        <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-extrabold text-slate-900">SA EPI-SA Immunisation Schedule (${doneCount}/${EPI_SCHEDULE.length} Recorded)</h3>
            <span class="text-[11px] text-slate-500">Verify against latest NDoH EPI-SA circular</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead>
                <tr class="bg-slate-900 text-white">
                  <th class="p-2 border border-slate-700">Done</th>
                  <th class="p-2 border border-slate-700">Age</th>
                  <th class="p-2 border border-slate-700">Vaccine</th>
                  <th class="p-2 border border-slate-700">Route / Site</th>
                  <th class="p-2 border border-slate-700">Date Given</th>
                  <th class="p-2 border border-slate-700">Notes</th>
                </tr>
              </thead>
              <tbody>
                ${EPI_SCHEDULE.map(e => {
                  const val = done[e.id] || '';
                  const isDue = !val && e.ageM <= latestAgeM && e.ageM < 72;
                  return `
                    <tr class="${val ? 'bg-emerald-50/50' : (isDue ? 'bg-amber-50/60' : 'odd:bg-white even:bg-slate-50/50')}">
                      <td class="p-2 border border-slate-200 text-center">
                        <input type="checkbox" ${val ? 'checked' : ''} onchange="RTHB_MODULE.toggleEpi('${e.id}', this.checked)" class="w-4 h-4 accent-teal-700" />
                      </td>
                      <td class="p-2 border border-slate-200 font-bold">${esc(e.ageLabel)}</td>
                      <td class="p-2 border border-slate-200 font-extrabold text-slate-900">${esc(e.vaccine)}${isDue ? ' <span class="px-1.5 py-0.5 rounded bg-amber-200 text-amber-950 text-[10px]">DUE</span>' : ''}</td>
                      <td class="p-2 border border-slate-200">${esc(e.site)}</td>
                      <td class="p-2 border border-slate-200">
                        <input type="date" value="${esc(val === true ? '' : val)}" onchange="RTHB_MODULE.setEpiDate('${e.id}', this.value)" class="px-2 py-1 rounded border border-slate-300 bg-white text-[11px]" />
                      </td>
                      <td class="p-2 border border-slate-200 text-[11px] text-slate-600">${esc(e.note)}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderVitaTab(rec) {
    const done = rec.vitADone || {};
    return `
      <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-2.5">
        <div>
          <h3 class="text-sm font-extrabold text-slate-900">Vitamin A Supplementation &amp; Deworming Schedule (6–60 mo)</h3>
          <p class="text-xs text-slate-600">Routine RtHB prophylaxis. Note: Give therapeutic Vitamin A in SAM, measles, or persistent diarrhoea per SA Paediatric STGs (March 2026).</p>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left border-collapse">
            <thead>
              <tr class="bg-slate-900 text-white">
                <th class="p-2 border border-slate-700">Given</th>
                <th class="p-2 border border-slate-700">Age</th>
                <th class="p-2 border border-slate-700">Vitamin A</th>
                <th class="p-2 border border-slate-700">Deworming</th>
                <th class="p-2 border border-slate-700">Date Given</th>
              </tr>
            </thead>
            <tbody>
              ${VITA_DEWORM.map(item => {
                const val = done[item.id] || '';
                return `
                  <tr class="${val ? 'bg-emerald-50/50' : 'odd:bg-white even:bg-slate-50/50'}">
                    <td class="p-2 border border-slate-200 text-center">
                      <input type="checkbox" ${val ? 'checked' : ''} onchange="RTHB_MODULE.toggleVitA('${item.id}', this.checked)" class="w-4 h-4 accent-teal-700" />
                    </td>
                    <td class="p-2 border border-slate-200 font-bold">${esc(item.label)}</td>
                    <td class="p-2 border border-slate-200">${esc(item.vitA)}</td>
                    <td class="p-2 border border-slate-200">${esc(item.deworm)}</td>
                    <td class="p-2 border border-slate-200">
                      <input type="date" value="${esc(val === true ? '' : val)}" onchange="RTHB_MODULE.setVitADate('${item.id}', this.value)" class="px-2 py-1 rounded border border-slate-300 bg-white text-[11px]" />
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderMilestonesTab(rec) {
    const ms = rec.milestonesDone || {};
    return `
      <div class="space-y-4">
        <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-2.5">
          <h3 class="text-sm font-extrabold text-slate-900">Developmental Milestones Check (RtHB Screening)</h3>
          <div class="space-y-1.5">
            ${MILESTONES.map(m => `
              <label class="flex items-start gap-2.5 p-2.5 rounded-xl border ${ms[m.id] ? 'bg-emerald-50/60 border-emerald-300' : 'bg-slate-50 border-slate-200'} cursor-pointer text-xs">
                <input type="checkbox" ${ms[m.id] ? 'checked' : ''} onchange="RTHB_MODULE.toggleMilestone('${m.id}')" class="mt-0.5 w-4 h-4 accent-teal-700 shrink-0" />
                <span><strong class="text-teal-900">${esc(m.age)}:</strong> ${esc(m.text)}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="rounded-2xl bg-rose-50 border border-rose-200 p-4 space-y-1.5">
            <h4 class="font-extrabold text-rose-900">⚠️ RtHB Danger Signs — Urgent Care</h4>
            <ul class="list-disc pl-4 space-y-1 text-rose-950">
              <li>Unable to drink or breastfeed / vomits everything</li>
              <li>Convulsions, lethargy, or unconsciousness</li>
              <li>Fast breathing or severe lower chest-wall indrawing</li>
              <li>Bilateral pitting oedema, visible severe wasting, or MUAC &lt;11.5 cm</li>
              <li>Fever ≥38°C in infant &lt;2 months or stiff neck / bulging fontanelle</li>
            </ul>
          </div>
          <div class="rounded-2xl bg-teal-50 border border-teal-200 p-4 space-y-1.5">
            <h4 class="font-extrabold text-teal-950">🌿 Side-by-Side 5 Pillars (NDoH RtHB)</h4>
            <ul class="list-disc pl-4 space-y-1 text-teal-950">
              <li><strong>Nutrition:</strong> Exclusive breastfeeding 0–6 mo; nutrient-dense solids from 6 mo</li>
              <li><strong>Love:</strong> Responsive caregiving, play, singing, talking from birth</li>
              <li><strong>Protection:</strong> Safe sleep, injury prevention, birth registration, Child Support Grant</li>
              <li><strong>Health Care:</strong> EPI-SA vaccines, Vit A, deworming, HIV/TB screening</li>
              <li><strong>Extra Care:</strong> Early intervention &amp; referral for chronic illness / disability</li>
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  function renderView() {
    const rec = ensureActiveRecord();
    const tabs = [
      { id: 'charts', label: '📈 Interactive Growth Charts' },
      { id: 'visits', label: `📋 Ward Follow-Up Log (${(rec.visits || []).length})` },
      { id: 'epi', label: '💉 EPI-SA Vaccines' },
      { id: 'vita', label: '💊 Vit A & Deworming' },
      { id: 'milestones', label: '🧩 Milestones & 5 Pillars' }
    ];

    let body = '';
    if (state.subtab === 'charts') {
      body = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              ${[
                { k: 'waz', label: 'Weight-for-Age (0–60 mo)' },
                { k: 'haz', label: 'Length/Height-for-Age (0–60 mo)' },
                { k: 'hcz', label: 'Head Circ (0–24 mo)' }
              ].map(ct => `
                <button type="button" onclick="RTHB_MODULE.setChartType('${ct.k}')"
                  class="px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${state.chartType === ct.k ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'}">
                  ${ct.label}
                </button>
              `).join('')}
            </div>
            <div class="flex items-center gap-1.5 text-[11px] font-bold">
              <span class="px-2 py-0.5 rounded bg-rose-600 text-white">MUAC &lt;11.5 SAM</span>
              <span class="px-2 py-0.5 rounded bg-amber-500 text-white">11.5–12.4 MAM</span>
              <span class="px-2 py-0.5 rounded bg-emerald-600 text-white">&ge;12.5 Normal</span>
            </div>
          </div>
          ${renderGrowthSvg(rec, state.chartType)}
          ${renderAddVisitForm(rec)}
        </div>
      `;
    } else if (state.subtab === 'visits') {
      body = `<div class="space-y-4">${renderAddVisitForm(rec)}${renderVisitsTable(rec)}</div>`;
    } else if (state.subtab === 'epi') {
      body = renderEpiTab(rec);
    } else if (state.subtab === 'vita') {
      body = renderVitaTab(rec);
    } else {
      body = renderMilestonesTab(rec);
    }

    return `
      <div id="rthbModuleRoot" class="space-y-4 max-w-6xl mx-auto pb-8">
        ${renderRecordHeader(rec)}
        <div class="flex flex-wrap gap-1.5 bg-white border border-slate-200 rounded-2xl p-2 shadow-xs">
          ${tabs.map(t => `
            <button type="button" onclick="RTHB_MODULE.setSubtab('${t.id}')"
              class="flex-1 min-w-[140px] px-3 py-2 rounded-xl text-xs font-extrabold transition ${state.subtab === t.id ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-700 hover:bg-teal-50'}">
              ${t.label}
            </button>
          `).join('')}
        </div>
        ${body}
      </div>
    `;
  }

  function rerender() {
    const el = document.getElementById('rthbModuleRoot');
    if (el) el.outerHTML = renderView();
    else if (typeof window.render === 'function') window.render();
  }

  window.RTHB_MODULE = {
    renderView,
    setSubtab(tab) { state.subtab = tab; rerender(); },
    setChartType(ct) { state.chartType = ct; rerender(); },
    selectVisit(idx) { state.selectedVisitIdx = idx; rerender(); },
    selectRecord(id) { state.activeRecordId = id; state.selectedVisitIdx = null; const s = loadStore(); s.activeId = id; saveStore(s); rerender(); },
    setSex(sex) { const r = ensureActiveRecord(); r.sex = sex; updateRecord(r); rerender(); },
    setPretermGa(val) { const r = ensureActiveRecord(); r.pretermGaWks = val; updateRecord(r); rerender(); },
    newRecordPrompt() {
      const label = prompt('Enter de-identified label (e.g. Ward 36A Bed 6 • K.S. — NO full names):');
      if (!label || !label.trim()) return;
      const sexIn = (prompt('Sex? Enter M for Boy or F for Girl:', 'M') || 'M').trim().toUpperCase();
      const rec = {
        id: 'rthb_' + Date.now(),
        label: label.trim(),
        sex: sexIn === 'F' ? 'F' : 'M',
        linkedBedId: null,
        pretermGaWks: '',
        visits: [],
        epiDone: {},
        vitADone: {},
        milestonesDone: {}
      };
      updateRecord(rec);
      state.activeRecordId = rec.id;
      state.selectedVisitIdx = null;
      rerender();
    },
    importFromWardBed(bedId) {
      if (!window.WARD_BEDS_MODULE || typeof window.WARD_BEDS_MODULE.getBeds !== 'function') return;
      const bed = window.WARD_BEDS_MODULE.getBeds().find(b => b.id === bedId);
      if (!bed) return;
      const store = loadStore();
      let rec = store.records.find(r => r.linkedBedId === bed.id);
      const ageM = typeof window.WARD_BEDS_MODULE.getAgeMonths === 'function' ? +(window.WARD_BEDS_MODULE.getAgeMonths(bed)).toFixed(1) : 0;
      const today = new Date().toISOString().slice(0, 10);
      if (!rec) {
        rec = {
          id: 'rthb_bed_' + bed.id,
          label: `${bed.bed} • ${bed.initials}`,
          sex: bed.sex === 'F' ? 'F' : 'M',
          linkedBedId: bed.id,
          pretermGaWks: '',
          visits: [],
          epiDone: {},
          vitADone: {},
          milestonesDone: {}
        };
      }
      if (bed.weightKg != null || bed.heightCm != null) {
        rec.visits.push({
          date: today,
          ageM: ageM,
          wtKg: bed.weightKg != null ? bed.weightKg : '',
          htCm: bed.heightCm != null ? bed.heightCm : '',
          hcCm: '',
          muacCm: '',
          ward: bed.bed,
          note: bed.dx ? `Ward Bed Import: ${bed.dx}` : 'Imported from @Work Ward Bed'
        });
      }
      updateRecord(rec);
      state.activeRecordId = rec.id;
      state.selectedVisitIdx = rec.visits.length - 1;
      rerender();
    },
    addVisitFromForm(form) {
      const rec = ensureActiveRecord();
      const wt = form.wtKg.value.trim();
      const ht = form.htCm.value.trim();
      const hc = form.hcCm.value.trim();
      const muac = form.muacCm.value.trim();
      if (!wt && !ht && !hc && !muac) {
        alert('Enter at least one measurement (Weight, Length/Height, HC, or MUAC).');
        return;
      }
      rec.visits.push({
        date: form.date.value || new Date().toISOString().slice(0, 10),
        ageM: Number(form.ageM.value),
        wtKg: wt ? Number(wt) : '',
        htCm: ht ? Number(ht) : '',
        hcCm: hc ? Number(hc) : '',
        muacCm: muac ? Number(muac) : '',
        ward: form.ward.value.trim(),
        note: form.note.value.trim()
      });
      updateRecord(rec);
      state.selectedVisitIdx = rec.visits.length - 1;
      rerender();
    },
    deleteVisit(idx) {
      const rec = ensureActiveRecord();
      rec.visits.splice(idx, 1);
      updateRecord(rec);
      state.selectedVisitIdx = null;
      rerender();
    },
    toggleEpi(id, checked) {
      const rec = ensureActiveRecord();
      if (!rec.epiDone) rec.epiDone = {};
      if (checked) rec.epiDone[id] = new Date().toISOString().slice(0, 10);
      else delete rec.epiDone[id];
      updateRecord(rec);
      rerender();
    },
    setEpiDate(id, val) {
      const rec = ensureActiveRecord();
      if (!rec.epiDone) rec.epiDone = {};
      if (val) rec.epiDone[id] = val;
      else delete rec.epiDone[id];
      updateRecord(rec);
      rerender();
    },
    toggleVitA(id, checked) {
      const rec = ensureActiveRecord();
      if (!rec.vitADone) rec.vitADone = {};
      if (checked) rec.vitADone[id] = new Date().toISOString().slice(0, 10);
      else delete rec.vitADone[id];
      updateRecord(rec);
      rerender();
    },
    setVitADate(id, val) {
      const rec = ensureActiveRecord();
      if (!rec.vitADone) rec.vitADone = {};
      if (val) rec.vitADone[id] = val;
      else delete rec.vitADone[id];
      updateRecord(rec);
      rerender();
    },
    toggleMilestone(id) {
      const rec = ensureActiveRecord();
      if (!rec.milestonesDone) rec.milestonesDone = {};
      rec.milestonesDone[id] = !rec.milestonesDone[id];
      updateRecord(rec);
      rerender();
    },
    copySummary() {
      const rec = ensureActiveRecord();
      const sorted = (rec.visits || []).slice().sort((a, b) => Number(a.ageM) - Number(b.ageM));
      const lines = [
        `ROAD TO HEALTH (RtHB) FOLLOW-UP SUMMARY — ${rec.label} (${rec.sex === 'F' ? 'Girl' : 'Boy'})`,
        rec.pretermGaWks ? `Preterm Birth GA: ${rec.pretermGaWks} weeks (corrected <=24 mo)` : '',
        '--- Growth Trajectory ---',
        ...sorted.map(v => {
          const ea = getCorrectedAgeM(Number(v.ageM), rec.pretermGaWks);
          const waz = v.wtKg ? valToZ(Number(v.wtKg), interpLMS(getTable('waz', rec.sex), ea)) : null;
          const haz = v.htCm ? valToZ(Number(v.htCm), interpLMS(getTable('haz', rec.sex), ea)) : null;
          return `${v.date} (${v.ageM} mo, ${v.ward || 'Ward'}): Wt ${v.wtKg || '—'} kg${waz != null ? ` [WAZ ${waz.toFixed(1)}]` : ''}, Ht ${v.htCm || '—'} cm${haz != null ? ` [HAZ ${haz.toFixed(1)}]` : ''}, HC ${v.hcCm || '—'} cm, MUAC ${v.muacCm || '—'} cm${v.note ? ` — ${v.note}` : ''}`;
        }),
        `EPI-SA Vaccines Recorded: ${Object.keys(rec.epiDone || {}).length}/${EPI_SCHEDULE.length}`,
        `Vitamin A / Deworming Doses Recorded: ${Object.keys(rec.vitADone || {}).length}/${VITA_DEWORM.length}`,
        `Milestones Achieved: ${Object.values(rec.milestonesDone || {}).filter(Boolean).length}/${MILESTONES.length}`
      ].filter(Boolean);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lines.join('\n')).then(() => alert('RtHB ward follow-up summary copied!'));
      }
    }
  };
})();
