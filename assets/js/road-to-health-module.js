/* ============================================================================
 * MAYAT STUDY HUB v35.3 — INTERACTIVE ROAD TO HEALTH BOOKLET (RtHB)
 * Grounded directly in:
 *  - NDoH Side-by-Side Road to Health Booklet (48 pp.)
 *  - SA NDoH PHC Ch. 13: Immunisation + NEMLC BCG/HIV Erratum (13 Oct 2026)
 *  - Fenton Third-Generation Preterm Growth Charts (2025, Boys & Girls, 22–50w)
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
  const HCZ_M = [
    [0,1,34.46,0.0369],[3,1,40.51,0.0289],[6,1,43.33,0.0277],[9,1,45.00,0.0272],
    [12,1,46.07,0.0270],[18,1,47.37,0.0268],[24,1,48.27,0.0269]
  ];
  const HCZ_F = [
    [0,1,33.88,0.0350],[3,1,39.53,0.0294],[6,1,42.19,0.0283],[9,1,43.82,0.0278],
    [12,1,44.89,0.0275],[18,1,46.23,0.0273],[24,1,47.18,0.0274]
  ];
  // WHO Weight-for-Height / Length anchors (45–120 cm) [htCm, L, M, S]
  const WHZ_M = [
    [45,-0.3521,2.4410,0.0918],[50,-0.3521,3.3106,0.0890],[55,-0.3521,4.5446,0.0850],
    [60,-0.3521,5.9660,0.0825],[65,-0.3521,7.2535,0.0815],[70,-0.3521,8.3746,0.0810],
    [75,-0.3521,9.4063,0.0805],[80,-0.3521,10.3586,0.0800],[85,-0.3521,11.6138,0.0800],
    [90,-0.3521,12.7429,0.0810],[95,-0.3521,13.9438,0.0820],[100,-0.3521,15.3248,0.0835],
    [105,-0.3521,16.8421,0.0855],[110,-0.3521,18.4945,0.0875],[115,-0.3521,20.2892,0.0900],
    [120,-0.3521,22.2900,0.0925]
  ];
  const WHZ_F = [
    [45,-0.3833,2.4607,0.0903],[50,-0.3833,3.3500,0.0895],[55,-0.3833,4.5042,0.0875],
    [60,-0.3833,5.7981,0.0855],[65,-0.3833,7.0072,0.0845],[70,-0.3833,8.0793,0.0840],
    [75,-0.3833,9.0604,0.0835],[80,-0.3833,9.9922,0.0830],[85,-0.3833,11.2464,0.0830],
    [90,-0.3833,12.4048,0.0840],[95,-0.3833,13.6496,0.0855],[100,-0.3833,15.0933,0.0875],
    [105,-0.3833,16.6512,0.0900],[110,-0.3833,18.3688,0.0925],[115,-0.3833,20.2640,0.0955],
    [120,-0.3833,22.4050,0.0985]
  ];

  // Fenton 2025 Third-Generation Preterm Growth Charts (22–50 wks GA) — [gaWks, p3, p10, p50, p90, p97]
  // Visually digitized from uploaded 2025_English_Boys.pdf & 2025_English_Girls.pdf
  const FENTON_WT_M = [
    [22,0.38,0.42,0.50,0.60,0.66],[24,0.46,0.52,0.64,0.78,0.86],[26,0.60,0.68,0.85,1.05,1.15],
    [28,0.78,0.89,1.12,1.38,1.52],[30,1.02,1.16,1.45,1.78,1.96],[32,1.32,1.50,1.86,2.28,2.50],
    [34,1.68,1.90,2.34,2.84,3.12],[36,2.10,2.35,2.84,3.42,3.74],[38,2.48,2.74,3.26,3.88,4.22],
    [40,2.76,3.04,3.58,4.26,4.62],[42,3.08,3.38,3.96,4.68,5.08],[44,3.42,3.76,4.38,5.12,5.54],
    [46,3.78,4.14,4.82,5.60,6.04],[48,4.14,4.52,5.24,6.08,6.54],[50,4.48,4.88,5.64,6.52,7.00]
  ];
  const FENTON_WT_F = [
    [22,0.35,0.39,0.47,0.56,0.62],[24,0.44,0.50,0.61,0.74,0.82],[26,0.56,0.64,0.80,0.99,1.10],
    [28,0.73,0.84,1.06,1.31,1.45],[30,0.96,1.10,1.38,1.70,1.88],[32,1.25,1.42,1.78,2.18,2.40],
    [34,1.60,1.81,2.24,2.72,3.00],[36,2.00,2.24,2.72,3.28,3.58],[38,2.36,2.62,3.12,3.72,4.06],
    [40,2.62,2.90,3.42,4.06,4.42],[42,2.92,3.20,3.76,4.44,4.82],[44,3.24,3.54,4.14,4.84,5.24],
    [46,3.56,3.88,4.52,5.26,5.68],[48,3.86,4.22,4.90,5.68,6.12],[50,4.16,4.52,5.26,6.08,6.54]
  ];
  const FENTON_LEN_M = [
    [22,25.5,26.8,29.0,31.2,32.5],[24,27.8,29.2,31.6,34.0,35.4],[26,30.2,31.8,34.4,37.0,38.4],
    [28,32.8,34.4,37.2,39.8,41.4],[30,35.4,37.0,39.8,42.6,44.2],[32,38.0,39.6,42.6,45.4,47.0],
    [34,40.4,42.0,45.0,47.8,49.4],[36,42.8,44.4,47.4,50.2,51.8],[38,45.0,46.6,49.6,52.4,54.0],
    [40,46.8,48.4,51.4,54.4,56.0],[42,48.6,50.2,53.2,56.2,57.8],[44,50.2,51.8,54.8,57.8,59.4],
    [46,51.6,53.2,56.4,59.4,61.0],[48,53.0,54.6,57.8,60.8,62.4],[50,54.2,55.8,59.0,62.0,63.6]
  ];
  const FENTON_LEN_F = [
    [22,25.0,26.2,28.5,30.8,32.0],[24,27.2,28.6,31.0,33.4,34.8],[26,29.6,31.0,33.6,36.2,37.6],
    [28,32.0,33.6,36.4,39.0,40.4],[30,34.6,36.2,39.0,41.8,43.2],[32,37.2,38.8,41.6,44.4,46.0],
    [34,39.6,41.2,44.0,46.8,48.4],[36,42.0,43.6,46.4,49.2,50.8],[38,44.0,45.6,48.6,51.4,53.0],
    [40,45.8,47.4,50.4,53.2,54.8],[42,47.4,49.0,52.0,55.0,56.6],[44,49.0,50.6,53.6,56.6,58.2],
    [46,50.4,52.0,55.0,58.0,59.6],[48,51.6,53.2,56.2,59.2,60.8],[50,52.8,54.4,57.4,60.4,62.0]
  ];
  const FENTON_HC_M = [
    [22,18.0,18.8,20.4,22.0,22.8],[24,19.6,20.4,22.2,23.8,24.6],[26,21.2,22.2,24.0,25.8,26.6],
    [28,23.0,24.0,25.8,27.6,28.6],[30,24.8,25.8,27.6,29.4,30.4],[32,26.6,27.6,29.4,31.2,32.2],
    [34,28.2,29.2,31.0,32.8,33.8],[36,29.8,30.8,32.6,34.4,35.4],[38,31.2,32.2,34.0,35.8,36.8],
    [40,32.4,33.4,35.2,37.0,38.0],[42,33.4,34.4,36.2,38.0,39.0],[44,34.4,35.4,37.2,39.0,40.0],
    [46,35.2,36.2,38.0,39.8,40.8],[48,36.0,37.0,38.8,40.6,41.6],[50,36.6,37.6,39.4,41.2,42.2]
  ];
  const FENTON_HC_F = [
    [22,17.6,18.4,20.0,21.6,22.4],[24,19.2,20.0,21.6,23.2,24.0],[26,20.8,21.6,23.4,25.2,26.0],
    [28,22.4,23.4,25.2,27.0,28.0],[30,24.2,25.2,27.0,28.8,29.8],[32,25.8,26.8,28.6,30.4,31.4],
    [34,27.4,28.4,30.2,32.0,33.0],[36,29.0,30.0,31.8,33.6,34.6],[38,30.4,31.4,33.2,35.0,36.0],
    [40,31.6,32.6,34.4,36.2,37.2],[42,32.6,33.6,35.4,37.2,38.2],[44,33.4,34.4,36.2,38.0,39.0],
    [46,34.2,35.2,37.0,38.8,39.8],[48,35.0,36.0,37.8,39.6,40.6],[50,35.6,36.6,38.4,40.2,41.2]
  ];

  // SA NDoH PHC Chapter 13 Immunisation Schedule (Updated 13 October 2026)
  const EPI_SCHEDULE = [
    { id: 'bcg', ageLabel: 'Birth', ageM: 0, vaccine: 'BCG', dose: '0.05 mL ID', site: 'Right upper arm (deltoid)', note: '13 Oct 2026 Erratum (2026/10/13/EDP/01): Give at discharge to ALL newborns irrespective of HIV/TB exposure. Discard opened vial after 6h.' },
    { id: 'opv0', ageLabel: 'Birth', ageM: 0, vaccine: 'bOPV (0)', dose: '2 drops PO', site: 'Oral', note: 'Repeat immediately if spat out/vomited. Opened vial valid 30d (2–8°C).' },
    { id: 'opv1', ageLabel: '6 wks', ageM: 1.5, vaccine: 'bOPV (1)', dose: '2 drops PO', site: 'Oral', note: 'Not contraindicated in HIV-infected children (avoid in primary immunodeficiency).' },
    { id: 'rv1', ageLabel: '6 wks', ageM: 1.5, vaccine: 'Rotavirus (RV 1)', dose: 'Full vial (1–2 mL) PO', site: 'Inner cheek', note: 'HARD STOP: Do NOT give after 24 weeks of age! Contraindicated in prior intussusception.' },
    { id: 'hex1', ageLabel: '6 wks', ageM: 1.5, vaccine: 'Hexavalent (DTaP-IPV-HB-Hib) 1', dose: '0.5 mL IM', site: 'Left outer thigh', note: 'Never freeze. Clean skin with cotton wool & water (no alcohol).' },
    { id: 'pcv1', ageLabel: '6 wks', ageM: 1.5, vaccine: 'PCV (1)', dose: '0.5 mL IM', site: 'Right outer thigh', note: 'Never freeze; shake well before use; do not mix syringes.' },
    { id: 'hex2', ageLabel: '10 wks', ageM: 2.5, vaccine: 'Hexavalent (DTaP-IPV-HB-Hib) 2', dose: '0.5 mL IM', site: 'Left outer thigh', note: '' },
    { id: 'rv2', ageLabel: '14 wks', ageM: 3.5, vaccine: 'Rotavirus (RV 2)', dose: 'Full vial (1–2 mL) PO', site: 'Inner cheek', note: 'HARD STOP: Do NOT give after 24 weeks of age!' },
    { id: 'hex3', ageLabel: '14 wks', ageM: 3.5, vaccine: 'Hexavalent (DTaP-IPV-HB-Hib) 3', dose: '0.5 mL IM', site: 'Left outer thigh', note: '' },
    { id: 'pcv2', ageLabel: '14 wks', ageM: 3.5, vaccine: 'PCV (2)', dose: '0.5 mL IM', site: 'Right outer thigh', note: '' },
    { id: 'mr1', ageLabel: '6 mos', ageM: 6, vaccine: 'Measles/Rubella (MR 1)', dose: '0.5 mL SC', site: 'Left outer thigh', note: 'CRITICAL: Do NOT co-administer with ANY other vaccine (incl. flu) at 6 months! Discard 6h post-reconstitution.' },
    { id: 'pcv3', ageLabel: '9 mos', ageM: 9, vaccine: 'PCV (3)', dose: '0.5 mL IM', site: 'Right outer thigh', note: 'From 9 mos, MR may safely be co-administered at different sites.' },
    { id: 'mr2', ageLabel: '12 mos', ageM: 12, vaccine: 'Measles/Rubella (MR 2)', dose: '0.5 mL SC', site: 'Right upper arm', note: 'Second routine MR dose.' },
    { id: 'hex4', ageLabel: '18 mos', ageM: 18, vaccine: 'Hexavalent (DTaP-IPV-HB-Hib) 4', dose: '0.5 mL IM', site: 'Left upper arm', note: 'Minimum age 18 months for booster.' },
    { id: 'tdap6', ageLabel: '6 yrs', ageM: 72, vaccine: 'Tdap (6 yrs)', dose: '0.5 mL IM', site: 'Upper arm', note: 'Updated PHC Ch. 13 (5–7 yrs). Do not give <4 yrs.' },
    { id: 'hpv9', ageLabel: '≥9 yrs (Gr 5)', ageM: 108, vaccine: 'HPV (Single Dose)', dose: '0.5 mL IM', site: 'Non-dominant deltoid', note: 'School Health Programme: single dose Grade 5 girls (avoid if pregnant).' },
    { id: 'tdap12', ageLabel: '12 yrs', ageM: 144, vaccine: 'Tdap (12 yrs)', dose: '0.5 mL IM', site: 'Upper arm', note: 'Adolescent booster. Also give Tdap in EVERY pregnancy at 26–34 wks GA.' }
  ];

  const CATCH_UP_TABLE = [
    ['BCG', '< 10 yrs', '1 dose (HIV+: on ART, well, CD4 >25% [≤5y] / >200 [>5y])', '—', '—'],
    ['BCG', '≥ 10 yrs', 'Do NOT give', '—', '—'],
    ['OPV', '< 6 mos', '1st dose', '4 weeks later', '—'],
    ['OPV', '≥ 6 mos', 'Do NOT give', '—', '—'],
    ['Hexavalent', 'Up to 5 yrs', '1st dose', '4 weeks', '4 weeks (4th: 12 mo later, min age 18 mo)'],
    ['Rotavirus', '< 20 wks', '1st dose', '4 weeks later', '—'],
    ['Rotavirus', '20–24 wks', '1 dose only', '—', '—'],
    ['Rotavirus', '> 24 wks', 'Do NOT give (HARD STOP)', '—', '—'],
    ['PCV', '< 6 mos', '1st dose', '4 weeks', '3rd at 9 months of age'],
    ['PCV', '6–24 mos', '1st dose', '4 weeks', '8 weeks'],
    ['PCV', '2–6 yrs', '1 dose only', '—', '—'],
    ['Measles/Rubella', '< 11 mos', '1st dose (alone if 6 mo)', 'At 12 months of age', '—'],
    ['Measles/Rubella', '≥ 11 mos', '1st dose', '4 weeks later', '—'],
    ['Tdap', '> 6 yrs', '1st dose', 'At 12 years of age', '—']
  ];

  // Vitamin A & Deworming (Official RtHB p. 28)
  const VITA_DEWORM = [
    { id: 'va6', label: '6 months', vitA: '100 000 IU (blue)', deworm: '—' },
    { id: 'va12', label: '12 months', vitA: '200 000 IU (red)', deworm: 'Mebendazole 100 mg PO bd × 3 days' },
    { id: 'va18', label: '18 months', vitA: '200 000 IU (red)', deworm: 'Mebendazole 100 mg PO bd × 3 days' },
    { id: 'va24', label: '24 months', vitA: '200 000 IU (red)', deworm: 'Mebendazole 500 mg stat' },
    { id: 'va30', label: '30 months', vitA: '200 000 IU (red)', deworm: 'Mebendazole 500 mg stat' },
    { id: 'va36', label: '36 months', vitA: '200 000 IU (red)', deworm: 'Mebendazole 500 mg stat' },
    { id: 'va42', label: '42 months', vitA: '200 000 IU (red)', deworm: 'Mebendazole 500 mg stat' },
    { id: 'va48', label: '48 months', vitA: '200 000 IU (red)', deworm: 'Mebendazole 500 mg stat' },
    { id: 'va54', label: '54 months', vitA: '200 000 IU (red)', deworm: 'Mebendazole 500 mg stat' },
    { id: 'va60', label: '60 months', vitA: '200 000 IU (red)', deworm: 'Mebendazole 500 mg stat' }
  ];

  // Official RtHB 4-Domain Developmental Screening (pp. 23–24)
  const DEV_MATRIX = [
    { id: 'd14w', age: '14 wks', hearing: 'Startles to loud sounds', vision: 'Follows face/close objects', cog: 'Smiles at people', motor: 'Head upright against shoulder; hands open mostly' },
    { id: 'd6m', age: '6 mos', hearing: 'Turns to sound; vocalises back', vision: 'No squint; recognises faces; looks at hands', cog: 'Laughs aloud; different cries', motor: 'Grasps toy each hand; lifts head in prone' },
    { id: 'd9m', age: '9 mos', hearing: 'Babbles ma-ma/da-da; turns when called', vision: 'Focuses on far objects', cog: 'Throws/bangs toys; separation response', motor: 'Sits unsupported; transfers hand-to-hand' },
    { id: 'd12m', age: '12 mos', hearing: 'Simple gestures; 1 meaningful word; imitates sounds', vision: 'Looks for hidden toy; inspects pictures', cog: 'Imitates clapping; understands "no"', motor: 'Stands with support; pincer grasp' },
    { id: 'd18m', age: '18 mos', hearing: 'Understands ≥2 objects; ≥3 words', vision: 'Looks at small things/pictures', cog: 'Follows simple commands ("come here")', motor: 'Walks alone; finger feeds' },
    { id: 'd3y', age: '3 yrs', hearing: 'Simple 3-word sentences', vision: 'Sees small shapes across room', cog: 'Plays with others; pretend play', motor: 'Runs well; eats on own' },
    { id: 'd5y', age: '5–6 yrs', hearing: 'Full sentences; intelligible speech', vision: 'No vision problems (Illiterate E chart)', cog: 'Interacts well; multi-step commands', motor: 'Hops on 1 foot; tripod/pencil grasp; dresses self' }
  ];

  const state = {
    subtab: 'charts', // charts | visits | epi | vita | milestones | nutrition
    chartType: 'waz', // waz | haz | whz | hcz | fenton_wt | fenton_len | fenton_hc
    selectedVisitIdx: null,
    activeRecordId: null,
    quick: {
      ageVal: '',
      ageUnit: 'months', // 'weeks' | 'months' | 'years'
      wtKg: '',
      htCm: '',
      muacCm: '',
      hcCm: ''
    }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function interpLMS(table, x) {
    if (x <= table[0][0]) return table[0].slice(1);
    if (x >= table[table.length - 1][0]) return table[table.length - 1].slice(1);
    for (let i = 0; i < table.length - 1; i++) {
      const a0 = table[i][0], a1 = table[i + 1][0];
      if (x >= a0 && x <= a1) {
        const f = (x - a0) / (a1 - a0);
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

  function getWhoTable(type, sex) {
    if (type === 'haz') return sex === 'F' ? HAZ_F : HAZ_M;
    if (type === 'whz') return sex === 'F' ? WHZ_F : WHZ_M;
    if (type === 'hcz') return sex === 'F' ? HCZ_F : HCZ_M;
    return sex === 'F' ? WAZ_F : WAZ_M;
  }

  function parseDec(v) {
    if (v === '' || v === null || v === undefined) return null;
    const n = Number(String(v).replace(',', '.').trim());
    return Number.isFinite(n) ? n : null;
  }

  function quickAgeMonths() {
    const raw = parseDec(state.quick.ageVal);
    if (raw === null || raw < 0) return null;
    if (state.quick.ageUnit === 'weeks') return +(raw / 4.345).toFixed(2);
    if (state.quick.ageUnit === 'years') return +(raw * 12).toFixed(2);
    return raw;
  }

  function zToCentile(z) {
    if (z == null || !Number.isFinite(z)) return null;
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.39894228 * Math.exp(-z * z / 2);
    let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    if (z > 0) p = 1 - p;
    const pct = Math.max(0.1, Math.min(99.9, p * 100));
    return pct < 1 ? '<1st' : (pct > 99 ? '>99th' : `${Math.round(pct)}th`);
  }

  function buildDraftPoint() {
    const ageM = quickAgeMonths();
    const wt = parseDec(state.quick.wtKg);
    const ht = parseDec(state.quick.htCm);
    const hc = parseDec(state.quick.hcCm);
    const muac = parseDec(state.quick.muacCm);
    const validWt = (wt !== null && wt >= 0.4 && wt <= 130) ? wt : null;
    const validHt = (ht !== null && ht >= 22 && ht <= 200) ? ht : null;
    const validHc = (hc !== null && hc >= 16 && hc <= 65) ? hc : null;
    const validMuac = (muac !== null && muac >= 5 && muac <= 35) ? muac : null;
    if (validWt === null && validHt === null && validHc === null && validMuac === null) return null;
    return {
      isLiveDraft: true,
      date: new Date().toISOString().slice(0, 10),
      ageM: ageM !== null ? ageM : '',
      gaWks: state.quick.ageUnit === 'weeks' && parseDec(state.quick.ageVal) >= 22 && parseDec(state.quick.ageVal) <= 50 ? String(parseDec(state.quick.ageVal)) : '',
      wtKg: validWt !== null ? validWt : '',
      htCm: validHt !== null ? validHt : '',
      hcCm: validHc !== null ? validHc : '',
      muacCm: validMuac !== null ? validMuac : '',
      ward: 'Live Input',
      note: 'Unsaved live preview'
    };
  }

  function loadStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
      if (!Array.isArray(raw.records)) raw.records = [];
      raw.records = raw.records.filter(r => r && r.id !== 'demo_rthb');
      if (raw.activeId === 'demo_rthb') raw.activeId = raw.records[0] ? raw.records[0].id : null;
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
      const blank = {
        id: 'live_rthb',
        label: 'Live Growth Plot',
        sex: 'M',
        linkedBedId: null,
        pretermGaWks: '',
        visits: [],
        epiDone: {},
        vitADone: {},
        milestonesDone: {},
        socialRisk: {}
      };
      store.records.push(blank);
      store.activeId = blank.id;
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
    return `<span class="px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold text-[10px]">${m.toFixed(1)} cm (NAM)</span>`;
  }

  function getCorrectedAgeM(ageM, pretermGaWks) {
    const ga = Number(pretermGaWks);
    if (!ga || ga >= 37 || ga < 22 || ageM > 24) return ageM;
    return Math.max(0, +(ageM - ((40 - ga) / 4.33)).toFixed(1));
  }

  function renderFentonSvg(rec, metric) {
    const isBoy = rec.sex !== 'F';
    const table = metric === 'wt' ? (isBoy ? FENTON_WT_M : FENTON_WT_F)
      : (metric === 'len' ? (isBoy ? FENTON_LEN_M : FENTON_LEN_F) : (isBoy ? FENTON_HC_M : FENTON_HC_F));
    const minY = metric === 'wt' ? 0 : (metric === 'len' ? 22 : 16);
    const maxY = metric === 'wt' ? 7.2 : (metric === 'len' ? 65 : 44);
    const yTicks = metric === 'wt' ? [0.5, 1, 2, 3, 4, 5, 6, 7] : (metric === 'len' ? [25, 30, 35, 40, 45, 50, 55, 60] : [18, 22, 26, 30, 34, 38, 42]);
    const unit = metric === 'wt' ? 'kg' : 'cm';
    const metricLabel = metric === 'wt' ? 'Weight' : (metric === 'len' ? 'Length' : 'Head Circumference');
    const title = `Fenton 2025 Preterm — ${metricLabel} (${isBoy ? 'Boys' : 'Girls'}, 22–50 wks GA)`;

    const W = 720, H = 350, padL = 52, padR = 54, padT = 24, padB = 42;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const xOf = g => padL + ((Math.max(22, Math.min(50, g)) - 22) / 28) * plotW;
    const yOf = v => padT + plotH - ((Math.max(minY, Math.min(maxY, v)) - minY) / (maxY - minY)) * plotH;
    const accent = isBoy ? '#0284c7' : '#db2777';

    const cols = [
      { idx: 5, color: '#ef4444', dash: '4,3', label: '97th' },
      { idx: 4, color: '#f59e0b', dash: '5,3', label: '90th' },
      { idx: 3, color: '#10b981', dash: '', label: '50th' },
      { idx: 2, color: '#f59e0b', dash: '5,3', label: '10th' },
      { idx: 1, color: '#dc2626', dash: '4,3', label: '3rd' }
    ];

    const gridSvg = [
      ...yTicks.map(y => `<line x1="${padL}" y1="${yOf(y)}" x2="${W - padR}" y2="${yOf(y)}" stroke="#e2e8f0" stroke-width="1" /><text x="${padL - 8}" y="${yOf(y) + 4}" text-anchor="end" font-size="10" fill="#64748b" font-weight="600">${y}</text>`),
      ...[22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50].map(g => `<line x1="${xOf(g)}" y1="${padT}" x2="${xOf(g)}" y2="${H - padB}" stroke="${g === 40 ? '#0f766e' : '#e2e8f0'}" stroke-width="${g === 40 ? 1.5 : 1}" stroke-dasharray="${g === 40 ? '3,3' : ''}" /><text x="${xOf(g)}" y="${H - padB + 16}" text-anchor="middle" font-size="10" fill="${g === 40 ? '#0f766e' : '#64748b'}" font-weight="${g === 40 ? '800' : '600'}">${g}</text>`)
    ].join('');

    const upperPts = table.map(r => `${xOf(r[0]).toFixed(1)},${yOf(r[4]).toFixed(1)}`);
    const lowerPts = [...table].reverse().map(r => `${xOf(r[0]).toFixed(1)},${yOf(r[2]).toFixed(1)}`);
    const curvesSvg = cols.map(c => {
      const pts = table.map(r => `${xOf(r[0]).toFixed(1)},${yOf(r[c.idx]).toFixed(1)}`).join(' ');
      const endY = yOf(table[table.length - 1][c.idx]);
      return `<polyline fill="none" stroke="${c.color}" stroke-width="${c.idx === 3 ? 2.2 : 1.3}" stroke-dasharray="${c.dash}" points="${pts}" />
              <text x="${W - padR + 5}" y="${endY + 3}" font-size="9.5" font-weight="800" fill="${c.color}">${c.label}</text>`;
    }).join('');

    // Plot visits that have PMA / GA weeks (either v.gaWks or derived from birth pretermGaWks + ageM*4.33)
    const pts = [];
    (rec.visits || []).forEach((v, idx) => {
      const val = metric === 'wt' ? Number(v.wtKg) : (metric === 'len' ? Number(v.htCm) : Number(v.hcCm));
      let ga = Number(v.gaWks);
      if ((!ga || !Number.isFinite(ga)) && rec.pretermGaWks && Number(rec.pretermGaWks) < 40) {
        ga = Number(rec.pretermGaWks) + (Number(v.ageM) || 0) * 4.33;
      }
      if (!val || val <= 0 || !ga || ga < 22 || ga > 50) return;
      pts.push({ idx, v, val, ga: +ga.toFixed(1), x: xOf(ga), y: yOf(val) });
    });
    pts.sort((a, b) => a.ga - b.ga);

    const lineSvg = pts.length >= 2
      ? `<polyline fill="none" stroke="${accent}" stroke-width="2.6" points="${pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}" />`
      : '';
    const dotsSvg = pts.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6" fill="${accent}" stroke="#fff" stroke-width="2"><title>${esc(p.v.date)} | PMA ${p.ga}w | ${p.val} ${unit}</title></circle>`).join('');

    return `
      <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h3 class="text-sm font-extrabold text-slate-900">${esc(title)}</h3>
          <span class="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-900 text-[10px] font-extrabold">Fenton 3rd-Gen (2025) • Equal to WHO at 50w</span>
        </div>
        <div class="v40-scroll-hint">← Swipe horizontally to view full growth chart →</div>
        <div class="max-w-full w-full overflow-x-auto v40-scroll-wrap">
          <svg viewBox="0 0 ${W} ${H}" class="w-full h-auto min-w-[520px] select-none" role="img" aria-label="${esc(title)}">
            <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
            ${gridSvg}
            <polygon points="${upperPts.join(' ')} ${lowerPts.join(' ')}" fill="${isBoy ? 'rgba(14,165,233,0.10)' : 'rgba(236,72,153,0.10)'}" />
            ${curvesSvg}
            ${lineSvg}
            ${dotsSvg}
            <text x="${W / 2}" y="${H - 8}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Gestational / Post-Menstrual Age (weeks) — 40w Term line dashed</text>
            <text x="14" y="${H / 2}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 14 ${H / 2})">${unit}</text>
          </svg>
        </div>
        <div class="mt-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950">
          <strong>Preterm Plotting Note:</strong> Enter <strong>PMA / GA (wks)</strong> on a visit (or set Birth GA above) to plot on Fenton 2025. Anchor curves are digitized from your uploaded <em>2025_English_${isBoy ? 'Boys' : 'Girls'}.pdf</em> — verify critical NICU centile decisions against the printed Fenton 2025 sheet.
        </div>
      </div>
    `;
  }

  function renderGrowthSvg(rec, type) {
    if (type === 'fenton_wt') return renderFentonSvg(rec, 'wt');
    if (type === 'fenton_len') return renderFentonSvg(rec, 'len');
    if (type === 'fenton_hc') return renderFentonSvg(rec, 'hc');

    const isBoy = rec.sex !== 'F';
    const isWhz = type === 'whz';
    const table = getWhoTable(type, rec.sex);
    const minX = isWhz ? 45 : 0;
    const maxX = isWhz ? 120 : (type === 'hcz' ? 24 : 60);
    const minY = type === 'waz' ? 1 : (isWhz ? 1 : (type === 'haz' ? 40 : 30));
    const maxY = type === 'waz' ? 28 : (isWhz ? 32 : (type === 'haz' ? 128 : 54));
    const title = type === 'waz'
      ? `Weight-for-Age (${isBoy ? 'Boys' : 'Girls'}, 0–60 mo)`
      : (isWhz
        ? `Weight-for-Height / Length (${isBoy ? 'Boys' : 'Girls'}, 45–120 cm)`
        : (type === 'haz'
          ? `Length / Height-for-Age (${isBoy ? 'Boys' : 'Girls'}, 0–60 mo)`
          : `Head Circumference-for-Age (${isBoy ? 'Boys' : 'Girls'}, 0–24 mo)`));
    const unit = (type === 'waz' || isWhz) ? 'kg' : 'cm';
    const xLabel = isWhz ? 'Length / Height (cm)' : 'Age (completed months)';

    const W = 720, H = 350, padL = 52, padR = 54, padT = 24, padB = 42;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const xOf = x => padL + ((Math.max(minX, Math.min(maxX, x)) - minX) / (maxX - minX)) * plotW;
    const yOf = v => padT + plotH - ((Math.max(minY, Math.min(maxY, v)) - minY) / (maxY - minY)) * plotH;

    const zLines = [
      { z: 3, color: '#ef4444', dash: '4,3', label: '+3 SD' },
      { z: 2, color: '#f59e0b', dash: '5,3', label: '+2 SD' },
      { z: 0, color: '#10b981', dash: '', label: '0 SD (Median)' },
      { z: -2, color: '#f59e0b', dash: '5,3', label: '-2 SD' },
      { z: -3, color: '#dc2626', dash: '4,3', label: '-3 SD' }
    ];

    const step = isWhz ? 5 : (type === 'hcz' ? 1 : 2);
    const xs = [];
    for (let x = minX; x <= maxX; x += step) xs.push(x);

    const upperPts = xs.map(x => `${xOf(x).toFixed(1)},${yOf(lmsToVal(2, interpLMS(table, x))).toFixed(1)}`);
    const lowerPts = [...xs].reverse().map(x => `${xOf(x).toFixed(1)},${yOf(lmsToVal(-2, interpLMS(table, x))).toFixed(1)}`);
    const bandFill = isBoy ? 'rgba(14, 165, 233, 0.10)' : 'rgba(236, 72, 153, 0.10)';
    const accent = isBoy ? '#0284c7' : '#db2777';

    const yTicks = (type === 'waz' || isWhz) ? (isWhz ? [5, 10, 15, 20, 25, 30] : [2, 6, 10, 14, 18, 22, 26])
      : (type === 'haz' ? [45, 60, 75, 90, 105, 120] : [32, 36, 40, 44, 48, 52]);
    const xTicks = isWhz ? [45, 55, 65, 75, 85, 95, 105, 115, 120]
      : (type === 'hcz' ? [0, 3, 6, 9, 12, 15, 18, 21, 24] : [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60]);

    const gridSvg = [
      ...yTicks.map(y => `<line x1="${padL}" y1="${yOf(y)}" x2="${W - padR}" y2="${yOf(y)}" stroke="#e2e8f0" stroke-width="1" /><text x="${padL - 8}" y="${yOf(y) + 4}" text-anchor="end" font-size="10" fill="#64748b" font-weight="600">${y}</text>`),
      ...xTicks.map(x => `<line x1="${xOf(x)}" y1="${padT}" x2="${xOf(x)}" y2="${H - padB}" stroke="#e2e8f0" stroke-width="1" /><text x="${xOf(x)}" y="${H - padB + 16}" text-anchor="middle" font-size="10" fill="#64748b" font-weight="600">${x}</text>`)
    ].join('');

    const curvesSvg = zLines.map(zl => {
      const pts = xs.map(x => `${xOf(x).toFixed(1)},${yOf(lmsToVal(zl.z, interpLMS(table, x))).toFixed(1)}`).join(' ');
      const endY = yOf(lmsToVal(zl.z, interpLMS(table, maxX)));
      return `<polyline fill="none" stroke="${zl.color}" stroke-width="${zl.z === 0 ? 2.2 : 1.4}" stroke-dasharray="${zl.dash}" points="${pts}" />
              <text x="${W - padR + 5}" y="${endY + 3}" font-size="9.5" font-weight="800" fill="${zl.color}">${zl.label}</text>`;
    }).join('');

    const sorted = (rec.visits || []).slice().sort((a, b) => Number(a.ageM) - Number(b.ageM));
    const plotPts = [];
    sorted.forEach((v, idx) => {
      const xVal = isWhz ? Number(v.htCm) : getCorrectedAgeM(Number(v.ageM), rec.pretermGaWks);
      const yVal = (type === 'waz' || isWhz) ? Number(v.wtKg) : (type === 'haz' ? Number(v.htCm) : Number(v.hcCm));
      if (!yVal || yVal <= 0 || !Number.isFinite(xVal) || xVal < minX || xVal > maxX) return;
      const z = valToZ(yVal, interpLMS(table, xVal));
      plotPts.push({ idx, v, xVal, yVal, z, x: xOf(xVal), y: yOf(yVal), isLive: false });
    });

    const draft = buildDraftPoint();
    let livePt = null;
    if (draft) {
      const dxVal = isWhz ? Number(draft.htCm) : (draft.ageM !== '' ? getCorrectedAgeM(Number(draft.ageM), rec.pretermGaWks) : NaN);
      const dyVal = (type === 'waz' || isWhz) ? Number(draft.wtKg) : (type === 'haz' ? Number(draft.htCm) : Number(draft.hcCm));
      if (dyVal > 0 && Number.isFinite(dxVal) && dxVal >= minX && dxVal <= maxX) {
        const dz = valToZ(dyVal, interpLMS(table, dxVal));
        livePt = { idx: -1, v: draft, xVal: dxVal, yVal: dyVal, z: dz, x: xOf(dxVal), y: yOf(dyVal), isLive: true };
      }
    }

    const lineSvg = plotPts.length >= 2
      ? `<polyline fill="none" stroke="${accent}" stroke-width="2.8" stroke-linejoin="round" points="${plotPts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}" />`
      : '';

    const dotsSvg = plotPts.map(p => {
      const isSel = state.selectedVisitIdx === p.idx;
      const dotColor = (p.z != null && p.z < -3) ? '#dc2626' : ((p.z != null && p.z < -2) ? '#d97706' : accent);
      return `<g class="cursor-pointer" onclick="RTHB_MODULE.selectVisit(${p.idx})">
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isSel ? 8 : 6}" fill="${dotColor}" stroke="#fff" stroke-width="2" />
        <title>${esc(p.v.date)} | ${p.xVal}${isWhz ? ' cm' : ' mo'} | ${p.yVal} ${unit} (${p.z != null ? p.z.toFixed(1) + ' SD' : ''})</title>
      </g>`;
    }).join('') + (livePt ? (() => {
      const lc = (livePt.z != null && livePt.z < -3) ? '#dc2626' : ((livePt.z != null && livePt.z < -2) ? '#d97706' : '#0F5E63');
      return `<g><circle cx="${livePt.x.toFixed(1)}" cy="${livePt.y.toFixed(1)}" r="11" fill="${lc}" opacity="0.22" /><circle cx="${livePt.x.toFixed(1)}" cy="${livePt.y.toFixed(1)}" r="6.5" fill="${lc}" stroke="#ffffff" stroke-width="2.2" /></g>`;
    })() : '');

    const sel = plotPts.find(p => p.idx === state.selectedVisitIdx) || plotPts[plotPts.length - 1];
    const hcCutoff = type === 'hcz'
      ? `<div class="mt-2 px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-950 font-semibold">Official RtHB p. 25 Head Circumference Referral Ranges: <strong>14 wks: 38–43 cm</strong> • <strong>12 mos: 43.5–48.5 cm</strong></div>`
      : '';
    const detailBar = sel
      ? `<div class="mt-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <strong>Selected:</strong> ${esc(sel.v.date)} • ${isWhz ? `Ht ${sel.xVal} cm` : `Age ${sel.v.ageM} mo${sel.xVal !== Number(sel.v.ageM) ? ` (Corr ${sel.xVal} mo)` : ''}`} • <strong>${sel.yVal} ${unit}</strong> ${zBadge(sel.z)}
            ${sel.v.ward ? `<span class="ml-1.5 px-1.5 py-0.5 rounded bg-teal-50 text-teal-800 font-semibold">${esc(sel.v.ward)}</span>` : ''}
            ${sel.v.note ? `<span class="ml-1.5 text-slate-600">— ${esc(sel.v.note)}</span>` : ''}
          </div>
          <span class="text-[11px] text-slate-500">${plotPts.length} plotted visit${plotPts.length === 1 ? '' : 's'}</span>
        </div>`
      : `<div class="mt-2 p-2.5 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-xs text-slate-500">Clean WHO/RtHB reference chart ready — type Age &amp; Weight/Height above to plot live.</div>`;

    return `
      <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h3 class="text-sm font-extrabold text-slate-900">${esc(title)}</h3>
          <div class="flex items-center gap-1.5 text-[11px] font-bold">
            <span class="px-2 py-0.5 rounded-full ${isBoy ? 'bg-sky-100 text-sky-900' : 'bg-pink-100 text-pink-900'}">Official NDoH RtHB / WHO ${isBoy ? 'Boys' : 'Girls'}</span>
            ${rec.pretermGaWks && Number(rec.pretermGaWks) < 37 && !isWhz ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">Preterm GA ${esc(rec.pretermGaWks)}w corrected (&le;24 mo)</span>` : ''}
          </div>
        </div>
        <div class="v40-scroll-hint">← Swipe horizontally to view full growth chart →</div>
        <div class="max-w-full w-full overflow-x-auto v40-scroll-wrap">
          <svg viewBox="0 0 ${W} ${H}" class="w-full h-auto min-w-[520px] select-none" role="img" aria-label="${esc(title)}">
            <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
            ${gridSvg}
            <polygon points="${upperPts.join(' ')} ${lowerPts.join(' ')}" fill="${bandFill}" />
            ${curvesSvg}
            ${lineSvg}
            ${dotsSvg}
            <text x="${W / 2}" y="${H - 8}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${xLabel}</text>
            <text x="14" y="${H / 2}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 14 ${H / 2})">${unit}</text>
          </svg>
        </div>
        ${hcCutoff}
        ${detailBar}
      </div>
    `;
  }

  function renderRecordHeader(rec) {
    const store = loadStore();
    const wardBeds = (window.WARD_BEDS_MODULE && typeof window.WARD_BEDS_MODULE.getBeds === 'function')
      ? window.WARD_BEDS_MODULE.getBeds() : [];
    const latest = (rec.visits || []).slice().sort((a, b) => Number(a.ageM) - Number(b.ageM)).slice(-1)[0];
    const latestWaz = latest && latest.wtKg ? valToZ(Number(latest.wtKg), interpLMS(getWhoTable('waz', rec.sex), getCorrectedAgeM(Number(latest.ageM), rec.pretermGaWks))) : null;
    const latestHaz = latest && latest.htCm ? valToZ(Number(latest.htCm), interpLMS(getWhoTable('haz', rec.sex), getCorrectedAgeM(Number(latest.ageM), rec.pretermGaWks))) : null;

    return `
      <div class="rounded-3xl bg-gradient-to-br ${rec.sex === 'F' ? 'from-rose-950 via-pink-900 to-slate-900 border-pink-700/60' : 'from-slate-900 via-teal-950 to-sky-950 border-teal-700/60'} text-white p-5 shadow-md border space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
              NDoH Side-by-Side RtHB • PHC Ch. 13 (13 Oct 2026) • Fenton 2025
            </div>
            <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight">Road to Health Booklet (RtHB)</h1>
            <p class="text-xs text-slate-200 mt-1">Plot WHO &amp; Fenton 2025 preterm curves, link @Work ward beds, track Oct 2026 EPI-SA vaccines + catch-up rules, Vit A, milestones, feeding &amp; social risks. POPIA-safe: initials/bed only.</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" onclick="RTHB_MODULE.copySummary()" class="px-3 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-extrabold min-h-[44px]">Copy Ward Summary</button>
            <button type="button" onclick="RTHB_MODULE.newRecordPrompt()" class="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold min-h-[44px]">+ New Child</button>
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
            <label class="block text-[10px] font-bold uppercase text-slate-300 mb-1">Sex &amp; Birth GA (wks, preterm)</label>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="RTHB_MODULE.setSex('M')" class="flex-1 py-1.5 rounded-xl font-extrabold border ${rec.sex !== 'F' ? 'bg-sky-500 text-white border-sky-300' : 'bg-white/10 text-slate-200 border-white/20'} min-h-[44px]">♂ Boy</button>
              <button type="button" onclick="RTHB_MODULE.setSex('F')" class="flex-1 py-1.5 rounded-xl font-extrabold border ${rec.sex === 'F' ? 'bg-pink-500 text-white border-pink-300' : 'bg-white/10 text-slate-200 border-white/20'} min-h-[44px]">♀ Girl</button>
              <input type="text" inputmode="decimal" min="22" max="42" placeholder="GA" title="Birth GA (weeks) for preterm/Fenton plotting" value="${esc(rec.pretermGaWks || '')}"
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

  function renderAddVisitForm() {
    const today = new Date().toISOString().slice(0, 10);
    return `
      <form onsubmit="event.preventDefault(); RTHB_MODULE.addVisitFromForm(this);" class="rounded-2xl bg-teal-50/70 border border-teal-200 p-4 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-extrabold text-teal-950">+ Plot New Measurement / Ward Follow-Up</h3>
          <span class="text-[11px] text-teal-800 font-semibold">Optional PMA/GA (wks) plots on Fenton 2025</span>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-xs">
          <label class="block"><span class="font-bold text-slate-700">Date</span>
            <input name="date" type="date" value="${today}" required class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
          <label class="block"><span class="font-bold text-slate-700">Age (mos)</span>
            <input name="ageM" type="text" inputmode="decimal" step="0.1" min="0" max="216" required placeholder="e.g. 9" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
          <label class="block"><span class="font-bold text-slate-700">PMA (wks)</span>
            <input name="gaWks" type="text" inputmode="decimal" step="0.1" min="22" max="50" placeholder="22–50" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
          <label class="block"><span class="font-bold text-slate-700">Weight (kg)</span>
            <input name="wtKg" type="text" inputmode="decimal" step="0.01" min="0.4" max="130" placeholder="0.4–130" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
          <label class="block"><span class="font-bold text-slate-700">Len/Ht (cm)</span>
            <input name="htCm" type="text" inputmode="decimal" step="0.1" min="22" max="200" placeholder="cm" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
          <label class="block"><span class="font-bold text-slate-700">HC (cm)</span>
            <input name="hcCm" type="text" inputmode="decimal" step="0.1" min="16" max="65" placeholder="cm" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
          <label class="block"><span class="font-bold text-slate-700">MUAC (cm)</span>
            <input name="muacCm" type="text" inputmode="decimal" step="0.1" min="5" max="35" placeholder="6–59m" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
          <label class="block"><span class="font-bold text-slate-700">Ward / Clinic</span>
            <input name="ward" type="text" placeholder="Ward 36A" class="mt-1 w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white" /></label>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <input name="note" type="text" placeholder="Clinical note / feeding / follow-up plan (e.g. F-75 → F-100, MR 1 given, review in 2 wks)" class="flex-1 min-w-[220px] px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs" />
          <button type="submit" class="px-4 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold min-h-[44px]">Plot on Growth Chart</button>
        </div>
      </form>
    `;
  }

  function renderVisitsTable(rec) {
    const sorted = (rec.visits || []).slice().map((v, origIdx) => ({ v, origIdx })).sort((a, b) => Number(a.v.ageM) - Number(b.v.ageM));
    const rows = sorted.map((item, i) => {
      const v = item.v;
      const effAge = getCorrectedAgeM(Number(v.ageM), rec.pretermGaWks);
      const waz = v.wtKg ? valToZ(Number(v.wtKg), interpLMS(getWhoTable('waz', rec.sex), effAge)) : null;
      const haz = v.htCm ? valToZ(Number(v.htCm), interpLMS(getWhoTable('haz', rec.sex), effAge)) : null;
      const whz = v.wtKg && v.htCm && Number(v.htCm) >= 45 && Number(v.htCm) <= 120
        ? valToZ(Number(v.wtKg), interpLMS(getWhoTable('whz', rec.sex), Number(v.htCm))) : null;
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
          <td class="p-2 border border-slate-200">${esc(v.ageM)} mo${v.gaWks ? `<div class="text-[10px] text-indigo-800">PMA ${esc(v.gaWks)}w</div>` : ''}</td>
          <td class="p-2 border border-slate-200 font-bold">${v.wtKg || '—'}<div>${zBadge(waz)}</div></td>
          <td class="p-2 border border-slate-200 text-[11px]">${delta}</td>
          <td class="p-2 border border-slate-200 font-bold">${v.htCm || '—'}<div>${zBadge(haz)}</div></td>
          <td class="p-2 border border-slate-200">${whz != null ? zBadge(whz) : '—'}</td>
          <td class="p-2 border border-slate-200 font-bold">${v.hcCm || '—'}</td>
          <td class="p-2 border border-slate-200">${muacBadge(v.muacCm)}</td>
          <td class="p-2 border border-slate-200 text-[11px]"><strong>${esc(v.ward || '—')}</strong><div class="text-slate-600">${esc(v.note || '')}</div></td>
          <td class="p-2 border border-slate-200 text-center"><button type="button" onclick="RTHB_MODULE.deleteVisit(${item.origIdx})" class="text-rose-700 hover:underline text-[11px] font-bold">Del</button></td>
        </tr>
      `;
    }).join('');

    return `
      <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-extrabold text-slate-900">Serial Ward &amp; Clinic Follow-Up Log (${sorted.length} visits)</h3>
          <span class="text-[11px] text-slate-500">WAZ • HAZ • WHZ (45–120 cm) • Δ Weight g/day</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left border-collapse">
            <thead>
              <tr class="bg-slate-900 text-white">
                <th class="p-2 border border-slate-700">Date</th>
                <th class="p-2 border border-slate-700">Age / PMA</th>
                <th class="p-2 border border-slate-700">Weight / WAZ</th>
                <th class="p-2 border border-slate-700">Δ Weight</th>
                <th class="p-2 border border-slate-700">Len/Ht / HAZ</th>
                <th class="p-2 border border-slate-700">WHZ</th>
                <th class="p-2 border border-slate-700">HC</th>
                <th class="p-2 border border-slate-700">MUAC</th>
                <th class="p-2 border border-slate-700">Ward / Plan</th>
                <th class="p-2 border border-slate-700"></th>
              </tr>
            </thead>
            <tbody>${rows || '<tr><td colspan="10" class="p-4 text-center text-slate-500">No visits logged yet.</td></tr>'}</tbody>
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
        <div class="p-3 rounded-2xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-950 space-y-1">
          <div class="font-extrabold">🔄 PHC Chapter 13 Update (13 October 2026 — Circular 2026/10/13/EDP/01)</div>
          <div><strong>BCG in HIV Erratum:</strong> The old note withholding BCG in known HIV infection has been <strong>retracted</strong>. Give BCG at discharge to <strong>ALL newborns irrespective of HIV or TB exposure status</strong>. If TPT/TB treatment starts in the first 6 weeks, repeat BCG after completion (HIV+ must be on ART, well, CD4 &gt;25%).</div>
          <div><strong>Key Updates:</strong> <strong>Measles/Rubella (MR)</strong> replaces monovalent Measles (do NOT co-administer at 6 mo!) • <strong>Tdap</strong> replaces Td at 6 &amp; 12 yrs (+ 26–34 wks every pregnancy) • <strong>HPV</strong> single dose for Grade 5 girls (≥9 yrs).</div>
        </div>

        ${overdue.length ? `
          <div class="p-3 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-950 font-semibold">
            <strong>Catch-Up Alert (${overdue.length} dose${overdue.length === 1 ? '' : 's'} due/overdue at ${latestAgeM} mo):</strong>
            ${overdue.map(e => `${e.vaccine} (${e.ageLabel})`).join(' • ')}
          </div>
        ` : `<div class="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold">No overdue routine EPI-SA doses flagged at ${latestAgeM} mo.</div>`}

        <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-2.5">
          <h3 class="text-sm font-extrabold text-slate-900">SA EPI-SA Routine Schedule — PHC Ch. 13 Oct 2026 (${doneCount}/${EPI_SCHEDULE.length})</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead>
                <tr class="bg-slate-900 text-white">
                  <th class="p-2 border border-slate-700">Done</th>
                  <th class="p-2 border border-slate-700">Age</th>
                  <th class="p-2 border border-slate-700">Vaccine &amp; Dose</th>
                  <th class="p-2 border border-slate-700">Site</th>
                  <th class="p-2 border border-slate-700">Date Given</th>
                  <th class="p-2 border border-slate-700">Clinical Notes</th>
                </tr>
              </thead>
              <tbody>
                ${EPI_SCHEDULE.map(e => {
                  const val = done[e.id] || '';
                  const isDue = !val && e.ageM <= latestAgeM && e.ageM < 72;
                  return `
                    <tr class="${val ? 'bg-emerald-50/50' : (isDue ? 'bg-amber-50/60' : 'odd:bg-white even:bg-slate-50/50')}">
                      <td class="p-2 border border-slate-200 text-center"><input type="checkbox" ${val ? 'checked' : ''} onchange="RTHB_MODULE.toggleEpi('${e.id}', this.checked)" class="w-4 h-4 accent-teal-700" /></td>
                      <td class="p-2 border border-slate-200 font-bold">${esc(e.ageLabel)}</td>
                      <td class="p-2 border border-slate-200 font-extrabold text-slate-900">${esc(e.vaccine)}${isDue ? ' <span class="px-1.5 py-0.5 rounded bg-amber-200 text-amber-950 text-[10px]">DUE</span>' : ''}<div class="text-[10px] font-normal text-slate-600">${esc(e.dose)}</div></td>
                      <td class="p-2 border border-slate-200">${esc(e.site)}</td>
                      <td class="p-2 border border-slate-200"><input type="date" value="${esc(val === true ? '' : val)}" onchange="RTHB_MODULE.setEpiDate('${e.id}', this.value)" class="px-2 py-1 rounded border border-slate-300 bg-white text-[11px]" /></td>
                      <td class="p-2 border border-slate-200 text-[11px] text-slate-600">${esc(e.note)}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-2">
          <h3 class="text-sm font-extrabold text-slate-900">Official PHC Ch. 13.2 Catch-Up Schedule (p. 13.4)</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead>
                <tr class="bg-slate-800 text-white">
                  <th class="p-2 border border-slate-700">Vaccine</th>
                  <th class="p-2 border border-slate-700">Age</th>
                  <th class="p-2 border border-slate-700">1st Dose</th>
                  <th class="p-2 border border-slate-700">2nd Dose Interval</th>
                  <th class="p-2 border border-slate-700">3rd / 4th Dose</th>
                </tr>
              </thead>
              <tbody>
                ${CATCH_UP_TABLE.map(r => `<tr class="odd:bg-white even:bg-slate-50"><td class="p-2 border border-slate-200 font-bold">${esc(r[0])}</td><td class="p-2 border border-slate-200">${esc(r[1])}</td><td class="p-2 border border-slate-200">${esc(r[2])}</td><td class="p-2 border border-slate-200">${esc(r[3])}</td><td class="p-2 border border-slate-200">${esc(r[4])}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2 text-[11px]">
            <div class="p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-950">
              <strong>❄️ Cold Chain &amp; Open Vial Policy (13.4–13.5):</strong> Keep fridge <strong>2–8°C</strong>. All <strong>"T"</strong> vaccines (TT, Tdap, HexavalenT, RoTavirus, HepaTiTis B, diluenTs) are destroyed by freezing — perform the <em>shake test</em> if suspected. Discard reconstituted <strong>BCG &amp; MR after 6h</strong>; opened <strong>OPV/TT/HepB valid 30d</strong>. Clean skin with <strong>cotton wool &amp; water</strong> (NOT alcohol swabs).
            </div>
            <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
              <strong>✅ NOT Contraindications (13.3):</strong> Minor illness &lt;38.5°C, antibiotics, preterm birth, history of jaundice, egg allergy (flu vaccine safe in equipped setting), stable CP/Trisomy 21, previous convulsions, breastfeeding, underweight well child, recent/imminent surgery, maternal pregnancy. Report AEFIs via <strong>MedSafety app</strong> or <code>AEFI@health.gov.za</code>.
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderVitaTab(rec) {
    const done = rec.vitADone || {};
    return `
      <div class="space-y-3">
        <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-2.5">
          <div>
            <h3 class="text-sm font-extrabold text-slate-900">Vitamin A &amp; Mebendazole Deworming (Official RtHB p. 28)</h3>
            <p class="text-xs text-slate-600">Routine prophylaxis every 6 months up to 5 years. Oral health screening due at <strong>1st tooth / 6 mo, 12 mo, and years 2–5</strong> (RtHB p. 29).</p>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead>
                <tr class="bg-slate-900 text-white">
                  <th class="p-2 border border-slate-700">Given</th>
                  <th class="p-2 border border-slate-700">Age</th>
                  <th class="p-2 border border-slate-700">Vitamin A</th>
                  <th class="p-2 border border-slate-700">Mebendazole (Official RtHB)</th>
                  <th class="p-2 border border-slate-700">Date Given</th>
                </tr>
              </thead>
              <tbody>
                ${VITA_DEWORM.map(item => {
                  const val = done[item.id] || '';
                  return `
                    <tr class="${val ? 'bg-emerald-50/50' : 'odd:bg-white even:bg-slate-50/50'}">
                      <td class="p-2 border border-slate-200 text-center"><input type="checkbox" ${val ? 'checked' : ''} onchange="RTHB_MODULE.toggleVitA('${item.id}', this.checked)" class="w-4 h-4 accent-teal-700" /></td>
                      <td class="p-2 border border-slate-200 font-bold">${esc(item.label)}</td>
                      <td class="p-2 border border-slate-200">${esc(item.vitA)}</td>
                      <td class="p-2 border border-slate-200">${esc(item.deworm)}</td>
                      <td class="p-2 border border-slate-200"><input type="date" value="${esc(val === true ? '' : val)}" onchange="RTHB_MODULE.setVitADate('${item.id}', this.value)" class="px-2 py-1 rounded border border-slate-300 bg-white text-[11px]" /></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="rounded-2xl bg-rose-50 border border-rose-200 p-4 space-y-1.5">
            <h4 class="font-extrabold text-rose-900">🥣 Home Sugar-Salt Solution (SSS) — RtHB p. 30</h4>
            <p class="font-bold text-rose-950">1 litre cooled boiled water + 8 level teaspoons sugar + ½ level teaspoon salt</p>
            <ul class="list-disc pl-4 space-y-0.5 text-rose-950">
              <li>After each loose stool: <strong>½ cup (&lt;2 yrs)</strong> or <strong>1 cup (2–5 yrs)</strong></li>
              <li>If vomiting: wait 10 min, continue slowly; keep feeding!</li>
            </ul>
          </div>
          <div class="rounded-2xl bg-teal-50 border border-teal-200 p-4 space-y-1.5">
            <h4 class="font-extrabold text-teal-950">🍼 Expressed Breastmilk Storage — RtHB p. 4</h4>
            <div class="grid grid-cols-2 gap-1 text-teal-950">
              <div><strong>Room temp:</strong> Up to 8 hours</div>
              <div><strong>Fridge:</strong> Up to 6 days</div>
              <div><strong>Ice box in fridge:</strong> 3 months</div>
              <div><strong>Deep freezer (-18°C):</strong> 3–6 months</div>
            </div>
            <div class="text-[11px] text-teal-800">Use clean cup (never bottle). Do NOT boil or microwave. EBF 0–6 mo; solids 6–8m (1–2 tsp bd), 9–11m (¼–½ cup × 5), 12m–5y (1 cup × 5).</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderMilestonesTab(rec) {
    const ms = rec.milestonesDone || {};
    const sr = rec.socialRisk || {};
    const socialRows = [
      { k: 'birthCert', label: 'Child has a birth certificate (law: register <1 mo)' },
      { k: 'motherWell', label: 'Mother alive and well' },
      { k: 'teenCarer', label: 'Teenage parent / caregiver' },
      { k: 'csg', label: 'Receiving Child Support Grant (CSG)' },
      { k: 'cdg', label: 'Receiving Care Dependency Grant (CDG)' },
      { k: 'fcg', label: 'Receiving Foster Care Grant (FCG)' }
    ];

    return `
      <div class="space-y-4">
        <div class="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-2.5">
          <h3 class="text-sm font-extrabold text-slate-900">Official 4-Domain Developmental Screening (RtHB pp. 23–24)</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left border-collapse">
              <thead>
                <tr class="bg-slate-900 text-white">
                  <th class="p-2 border border-slate-700">Done</th>
                  <th class="p-2 border border-slate-700">Age</th>
                  <th class="p-2 border border-slate-700">Hearing / Comm</th>
                  <th class="p-2 border border-slate-700">Vision / Adaptive</th>
                  <th class="p-2 border border-slate-700">Cognitive / Behaviour</th>
                  <th class="p-2 border border-slate-700">Motor Skills</th>
                </tr>
              </thead>
              <tbody>
                ${DEV_MATRIX.map(m => `
                  <tr class="${ms[m.id] ? 'bg-emerald-50/50' : 'odd:bg-white even:bg-slate-50/50'}">
                    <td class="p-2 border border-slate-200 text-center"><input type="checkbox" ${ms[m.id] ? 'checked' : ''} onchange="RTHB_MODULE.toggleMilestone('${m.id}')" class="w-4 h-4 accent-teal-700" /></td>
                    <td class="p-2 border border-slate-200 font-extrabold text-teal-900">${esc(m.age)}</td>
                    <td class="p-2 border border-slate-200">${esc(m.hearing)}</td>
                    <td class="p-2 border border-slate-200">${esc(m.vision)}</td>
                    <td class="p-2 border border-slate-200">${esc(m.cog)}</td>
                    <td class="p-2 border border-slate-200">${esc(m.motor)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="text-[11px] text-rose-900 bg-rose-50 border border-rose-200 rounded-xl p-2.5">
            <strong>Development Red Flags (RtHB p. 25):</strong> White pupil/spot • Eyes don't fix/follow • Squint • Hearing loss / not responding to loud sounds • Regression of skills • No speech/gestures at 18 mo • Not walking at 18 mo • Large/small head • Asymmetry • Stiff or floppy limbs.
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="rounded-2xl bg-white border border-slate-200 p-4 space-y-2">
            <h4 class="font-extrabold text-slate-900">🤝 Social Risk Screening (RtHB p. 41 — 6 / 14 wks)</h4>
            ${socialRows.map(r => `
              <div class="flex items-center justify-between gap-2 py-1 border-b border-slate-100 last:border-0">
                <span class="text-slate-800">${esc(r.label)}</span>
                <select onchange="RTHB_MODULE.setSocialRisk('${r.k}', this.value)" class="px-2 py-1 rounded border border-slate-300 bg-white text-[11px] font-bold">
                  ${['Unknown', 'Yes', 'No'].map(o => `<option value="${o}" ${(sr[r.k] || 'Unknown') === o ? 'selected' : ''}>${o}</option>`).join('')}
                </select>
              </div>
            `).join('')}
          </div>
          <div class="rounded-2xl bg-slate-900 text-white p-4 space-y-2">
            <h4 class="font-extrabold text-teal-300">☎️ Official SA Child-Health Helplines (RtHB p. 45)</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
              <div><strong>Ambulance:</strong> 10177 / 112</div>
              <div><strong>Police:</strong> 10111</div>
              <div><strong>Poison Info:</strong> 0861 555 777</div>
              <div><strong>AIDS Helpline:</strong> 0800 012 322</div>
              <div><strong>Childline:</strong> 0800 055 555 / 0800 123 321</div>
              <div><strong>MomConnect:</strong> *134*550#</div>
              <div><strong>SASSA Grants:</strong> 0800 601 011</div>
              <div><strong>Home Affairs:</strong> 0800 601 190</div>
              <div class="sm:col-span-2"><strong>Mental Health / Depression:</strong> 0800 12 13 14 / 011 262 6396 / SMS 31393</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }


  function renderLiveInterpretation(rec) {
    const draft = buildDraftPoint();
    const latestSaved = (rec.visits || []).slice().sort((a, b) => Number(a.ageM) - Number(b.ageM)).slice(-1)[0];
    const pt = draft || latestSaved;
    if (!pt) {
      return `<div class="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-600">Enter Sex, Age, and Weight or Length/Height above to see live WHO Z-scores, centiles, and clinical red-flag tags immediately.</div>`;
    }
    const ageM = pt.ageM !== '' && pt.ageM != null ? getCorrectedAgeM(Number(pt.ageM), rec.pretermGaWks) : null;
    const wt = pt.wtKg ? Number(pt.wtKg) : null;
    const ht = pt.htCm ? Number(pt.htCm) : null;
    const hc = pt.hcCm ? Number(pt.hcCm) : null;
    const muac = pt.muacCm ? Number(pt.muacCm) : null;

    const waz = (wt && ageM != null && ageM >= 0 && ageM <= 60) ? valToZ(wt, interpLMS(getWhoTable('waz', rec.sex), ageM)) : null;
    const haz = (ht && ageM != null && ageM >= 0 && ageM <= 60) ? valToZ(ht, interpLMS(getWhoTable('haz', rec.sex), ageM)) : null;
    const whz = (wt && ht && ht >= 45 && ht <= 120) ? valToZ(wt, interpLMS(getWhoTable('whz', rec.sex), ht)) : null;
    const hcz = (hc && ageM != null && ageM >= 0 && ageM <= 24) ? valToZ(hc, interpLMS(getWhoTable('hcz', rec.sex), ageM)) : null;

    const flags = [];
    if ((whz != null && whz < -3) || (muac != null && muac < 11.5)) flags.push({ tone: 'rose', text: 'SAM Red Flag (WHZ < −3 SD or MUAC < 11.5 cm)' });
    else if ((whz != null && whz < -2) || (muac != null && muac < 12.5)) flags.push({ tone: 'amber', text: 'MAM Alert (WHZ −3 to −2 SD or MUAC 11.5–12.4 cm)' });
    if (waz != null && waz < -3) flags.push({ tone: 'rose', text: 'Severely Underweight (WAZ < −3 SD)' });
    else if (waz != null && waz < -2) flags.push({ tone: 'amber', text: 'Underweight (WAZ < −2 SD)' });
    if (haz != null && haz < -3) flags.push({ tone: 'rose', text: 'Severely Stunted (HAZ < −3 SD)' });
    else if (haz != null && haz < -2) flags.push({ tone: 'amber', text: 'Stunted (HAZ < −2 SD)' });
    if (hcz != null && hcz < -2) flags.push({ tone: 'rose', text: 'Microcephaly (OFC < −2 SD)' });
    else if (hcz != null && hcz > 2) flags.push({ tone: 'amber', text: 'Macrocephaly (OFC > +2 SD)' });
    if (!flags.length && (waz != null || haz != null || whz != null || hcz != null || muac != null)) {
      flags.push({ tone: 'emerald', text: 'Within Normal WHO Reference Range (−2 to +2 SD)' });
    }

    const cards = [
      { label: 'WAZ (Wt/Age)', z: waz },
      { label: 'HAZ (Len/Age)', z: haz },
      { label: 'WHZ (Wt/Len)', z: whz },
      { label: 'HCZ (OFC/Age)', z: hcz }
    ].filter(c => c.z != null);

    return `
      <div class="space-y-2.5">
        <div class="flex flex-wrap items-center gap-1.5">
          ${flags.map(fl => `<span class="px-2.5 py-1 rounded-full text-[11px] font-extrabold ${fl.tone === 'rose' ? 'bg-rose-100 text-rose-900 border border-rose-300' : (fl.tone === 'amber' ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-100 text-emerald-900 border border-emerald-300')}">${esc(fl.text)}</span>`).join('')}
          ${muac != null ? muacBadge(muac) : ''}
        </div>
        ${cards.length ? `
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            ${cards.map(c => `
              <div class="v39-rth-zcard">
                <div class="text-[11px] font-bold text-slate-500">${c.label}</div>
                <div class="text-lg font-extrabold font-mono text-slate-900 mt-0.5">${c.z >= 0 ? '+' : ''}${c.z.toFixed(1)} SD</div>
                <div class="text-[11px] font-semibold text-teal-800">~${zToCentile(c.z)} centile</div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderQuickEntryBar(rec) {
    const ap = (window.PATIENT_CTX && typeof window.PATIENT_CTX.get === 'function') ? window.PATIENT_CTX.get() : null;
    const hasActivePt = ap && (ap.weightKg || ap.ageVal || ap.heightCm);
    return `
      <div class="v39-rth-quickbar space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-sm font-extrabold text-slate-900">Quick Growth Plot (Live WHO / RtHB)</h3>
            <p class="text-[11px] text-slate-500">Type values directly to plot live — no modal or saved profile required.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            ${hasActivePt ? `<button type="button" onclick="RTHB_MODULE.pullActivePatient()" class="min-h-[44px] px-3 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 text-xs font-bold">Pull Active Patient</button>` : ''}
            <button type="button" onclick="RTHB_MODULE.commitQuickPoint()" class="min-h-[44px] px-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold">+ Add Point</button>
            <button type="button" onclick="RTHB_MODULE.clearQuickGraph()" class="min-h-[44px] px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">Clear</button>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
          <div>
            <span class="block text-[11px] font-bold text-slate-600 mb-1">Sex</span>
            <div class="v39-rth-seg" role="group" aria-label="Sex">
              <button type="button" class="${rec.sex !== 'F' ? 'active' : ''}" onclick="RTHB_MODULE.setSex('M')">Boy</button>
              <button type="button" class="${rec.sex === 'F' ? 'active' : ''}" onclick="RTHB_MODULE.setSex('F')">Girl</button>
            </div>
          </div>

          <div>
            <span class="block text-[11px] font-bold text-slate-600 mb-1">Age</span>
            <div class="flex gap-1">
              <input id="rthQuickAge" type="text" inputmode="decimal" placeholder="e.g. 9" value="${esc(state.quick.ageVal)}" oninput="RTHB_MODULE.onQuickInput('ageVal', this.value)" class="v39-rth-input" />
              <select aria-label="Age unit" onchange="RTHB_MODULE.setQuickAgeUnit(this.value)" class="min-h-[44px] px-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-800">
                <option value="weeks" ${state.quick.ageUnit === 'weeks' ? 'selected' : ''}>wks</option>
                <option value="months" ${state.quick.ageUnit === 'months' ? 'selected' : ''}>mos</option>
                <option value="years" ${state.quick.ageUnit === 'years' ? 'selected' : ''}>yrs</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block"><span class="block text-[11px] font-bold text-slate-600 mb-1">Weight (kg)</span>
              <input id="rthQuickWt" type="text" inputmode="decimal" placeholder="0.4–130" value="${esc(state.quick.wtKg)}" oninput="RTHB_MODULE.onQuickInput('wtKg', this.value)" class="v39-rth-input" /></label>
          </div>

          <div>
            <label class="block"><span class="block text-[11px] font-bold text-slate-600 mb-1">Len / Ht (cm)</span>
              <input id="rthQuickHt" type="text" inputmode="decimal" placeholder="cm" value="${esc(state.quick.htCm)}" oninput="RTHB_MODULE.onQuickInput('htCm', this.value)" class="v39-rth-input" /></label>
          </div>

          <div>
            <label class="block"><span class="block text-[11px] font-bold text-slate-600 mb-1">MUAC (cm) <span class="font-normal text-slate-400">opt</span></span>
              <input id="rthQuickMuac" type="text" inputmode="decimal" placeholder="6–59m" value="${esc(state.quick.muacCm)}" oninput="RTHB_MODULE.onQuickInput('muacCm', this.value)" class="v39-rth-input" /></label>
          </div>

          <div>
            <label class="block"><span class="block text-[11px] font-bold text-slate-600 mb-1">OFC / HC (cm) <span class="font-normal text-slate-400">opt</span></span>
              <input id="rthQuickHc" type="text" inputmode="decimal" placeholder="cm" value="${esc(state.quick.hcCm)}" oninput="RTHB_MODULE.onQuickInput('hcCm', this.value)" class="v39-rth-input" /></label>
          </div>
        </div>
      </div>
    `;
  }

  function refreshLivePlotOnly() {
    const wrap = document.getElementById('rthbLivePlotWrap');
    if (!wrap) return;
    const rec = ensureActiveRecord();
    wrap.innerHTML = renderLiveInterpretation(rec) + renderGrowthSvg(rec, state.chartType);
  }

  function renderView() {
    const rec = ensureActiveRecord();
    const tabs = [
      { id: 'charts', label: '📈 WHO & Fenton 2025 Charts' },
      { id: 'visits', label: `📋 Ward Follow-Up (${(rec.visits || []).length})` },
      { id: 'epi', label: '💉 EPI-SA (Oct 2026)' },
      { id: 'vita', label: '💊 Vit A, SSS & Feeding' },
      { id: 'milestones', label: '🧩 Dev, Social & Helplines' }
    ];

    let body = '';
    if (state.subtab === 'charts') {
      const chartButtons = [
        { k: 'waz', label: 'Wt-for-Age (0–60m)' },
        { k: 'haz', label: 'Len/Ht-for-Age (0–60m)' },
        { k: 'whz', label: 'Wt-for-Ht (45–120cm)' },
        { k: 'hcz', label: 'Head Circ (0–24m)' },
        { k: 'fenton_wt', label: 'Fenton 2025 Wt (22–50w)' },
        { k: 'fenton_len', label: 'Fenton 2025 Len' },
        { k: 'fenton_hc', label: 'Fenton 2025 HC' }
      ];
      body = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              ${chartButtons.map(ct => `
                <button type="button" onclick="RTHB_MODULE.setChartType('${ct.k}')"
                  class="px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border transition ${state.chartType === ct.k ? (ct.k.startsWith('fenton') ? 'bg-indigo-800 text-white border-indigo-800' : 'bg-slate-900 text-white border-slate-900') : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'} min-h-[44px]">
                  ${ct.label}
                </button>
              `).join('')}
            </div>
            <div class="flex items-center gap-1.5 text-[10px] font-bold">
              <span class="px-2 py-0.5 rounded bg-rose-600 text-white">MUAC &lt;11.5 SAM</span>
              <span class="px-2 py-0.5 rounded bg-amber-500 text-white">11.5–12.4 MAM</span>
              <span class="px-2 py-0.5 rounded bg-emerald-600 text-white">&ge;12.5 NAM</span>
            </div>
          </div>
          ${renderQuickEntryBar(rec)}
          <div id="rthbLivePlotWrap" class="space-y-3">
            ${renderLiveInterpretation(rec)}
            ${renderGrowthSvg(rec, state.chartType)}
          </div>
          ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA NDoH Road to Health Booklet (Side-by-Side) • WHO Child Growth Standards • Fenton 2025') : ''}
        </div>
      `;
    } else if (state.subtab === 'visits') {
      body = `<div class="space-y-4">${renderAddVisitForm()}${renderVisitsTable(rec)}</div>`;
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
              class="flex-1 min-w-[130px] px-2.5 py-2 rounded-xl text-xs font-extrabold transition ${state.subtab === t.id ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-700 hover:bg-teal-50'}">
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
    onQuickInput(field, val) {
      state.quick[field] = val;
      refreshLivePlotOnly();
    },
    setQuickAgeUnit(unit) {
      state.quick.ageUnit = unit;
      refreshLivePlotOnly();
    },
    pullActivePatient() {
      const ap = (window.PATIENT_CTX && typeof window.PATIENT_CTX.get === 'function') ? window.PATIENT_CTX.get() : null;
      if (!ap) return;
      if (ap.weightKg) state.quick.wtKg = String(ap.weightKg);
      if (ap.heightCm) state.quick.htCm = String(ap.heightCm);
      if (ap.ageVal !== undefined && ap.ageVal !== '') {
        state.quick.ageVal = String(ap.ageVal);
        state.quick.ageUnit = (ap.ageUnit === 'y' || ap.ageUnit === 'years') ? 'years' : ((ap.ageUnit === 'w' || ap.ageUnit === 'weeks') ? 'weeks' : 'months');
      }
      rerender();
    },
    commitQuickPoint() {
      const rec = ensureActiveRecord();
      const draft = buildDraftPoint();
      if (!draft) {
        if (window.HUB && window.HUB.showToast) window.HUB.showToast('Enter Weight, Length/Height, MUAC, or OFC first.');
        return;
      }
      if (draft.ageM === '' && !(draft.wtKg && draft.htCm)) {
        if (window.HUB && window.HUB.showToast) window.HUB.showToast('Enter Age to plot serial points on the curve.');
        return;
      }
      rec.visits.push({
        date: draft.date,
        ageM: draft.ageM === '' ? 0 : draft.ageM,
        gaWks: draft.gaWks,
        wtKg: draft.wtKg,
        htCm: draft.htCm,
        hcCm: draft.hcCm,
        muacCm: draft.muacCm,
        ward: 'Serial Plot',
        note: ''
      });
      updateRecord(rec);
      state.selectedVisitIdx = rec.visits.length - 1;
      state.quick.ageVal = '';
      state.quick.wtKg = '';
      state.quick.htCm = '';
      state.quick.muacCm = '';
      state.quick.hcCm = '';
      rerender();
    },
    clearQuickGraph() {
      const rec = ensureActiveRecord();
      rec.visits = [];
      updateRecord(rec);
      state.selectedVisitIdx = null;
      state.quick = { ageVal: '', ageUnit: 'months', wtKg: '', htCm: '', muacCm: '', hcCm: '' };
      rerender();
    },
    setPretermGa(val) { const r = ensureActiveRecord(); r.pretermGaWks = val; updateRecord(r); rerender(); },
    setSocialRisk(k, val) { const r = ensureActiveRecord(); if (!r.socialRisk) r.socialRisk = {}; r.socialRisk[k] = val; updateRecord(r); },
    newRecordPrompt() {
      const label = prompt('Enter de-identified label (e.g. Ward 36A Bed 6 • K.S. — NO full names):');
      if (!label || !label.trim()) return;
      const sexIn = (prompt('Sex? Enter M for Boy or F for Girl:', 'M') || 'M').trim().toUpperCase();
      const rec = {
        id: 'rthb_' + Date.now(), label: label.trim(), sex: sexIn === 'F' ? 'F' : 'M',
        linkedBedId: null, pretermGaWks: '', visits: [], epiDone: {}, vitADone: {}, milestonesDone: {}, socialRisk: {}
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
          id: 'rthb_bed_' + bed.id, label: `${bed.bed} • ${bed.initials}`, sex: bed.sex === 'F' ? 'F' : 'M',
          linkedBedId: bed.id, pretermGaWks: '', visits: [], epiDone: {}, vitADone: {}, milestonesDone: {}, socialRisk: {}
        };
      }
      if (bed.weightKg != null || bed.heightCm != null) {
        rec.visits.push({
          date: today, ageM, gaWks: '', wtKg: bed.weightKg != null ? bed.weightKg : '',
          htCm: bed.heightCm != null ? bed.heightCm : '', hcCm: '', muacCm: '',
          ward: bed.bed, note: bed.dx ? `Ward Bed Import: ${bed.dx}` : 'Imported from @Work Ward Bed'
        });
      }
      updateRecord(rec);
      state.activeRecordId = rec.id;
      state.selectedVisitIdx = rec.visits.length - 1;
      rerender();
    },
    addVisitFromForm(form) {
      const rec = ensureActiveRecord();
      const wt = form.wtKg.value.trim(), ht = form.htCm.value.trim(), hc = form.hcCm.value.trim(), muac = form.muacCm.value.trim();
      if (!wt && !ht && !hc && !muac) {
        alert('Enter at least one measurement (Weight, Length/Height, HC, or MUAC).');
        return;
      }
      rec.visits.push({
        date: form.date.value || new Date().toISOString().slice(0, 10),
        ageM: Number(String(form.ageM.value).replace(',', '.')),
        gaWks: form.gaWks ? form.gaWks.value.trim() : '',
        wtKg: wt ? Number(String(wt).replace(',', '.')) : '', htCm: ht ? Number(String(ht).replace(',', '.')) : '', hcCm: hc ? Number(String(hc).replace(',', '.')) : '', muacCm: muac ? Number(String(muac).replace(',', '.')) : '',
        ward: form.ward.value.trim(), note: form.note.value.trim()
      });
      updateRecord(rec);
      state.selectedVisitIdx = rec.visits.length - 1;
      rerender();
    },
    deleteVisit(idx) { const r = ensureActiveRecord(); r.visits.splice(idx, 1); updateRecord(r); state.selectedVisitIdx = null; rerender(); },
    toggleEpi(id, checked) { const r = ensureActiveRecord(); if (!r.epiDone) r.epiDone = {}; if (checked) r.epiDone[id] = new Date().toISOString().slice(0, 10); else delete r.epiDone[id]; updateRecord(r); rerender(); },
    setEpiDate(id, val) { const r = ensureActiveRecord(); if (!r.epiDone) r.epiDone = {}; if (val) r.epiDone[id] = val; else delete r.epiDone[id]; updateRecord(r); rerender(); },
    toggleVitA(id, checked) { const r = ensureActiveRecord(); if (!r.vitADone) r.vitADone = {}; if (checked) r.vitADone[id] = new Date().toISOString().slice(0, 10); else delete r.vitADone[id]; updateRecord(r); rerender(); },
    setVitADate(id, val) { const r = ensureActiveRecord(); if (!r.vitADone) r.vitADone = {}; if (val) r.vitADone[id] = val; else delete r.vitADone[id]; updateRecord(r); rerender(); },
    toggleMilestone(id) { const r = ensureActiveRecord(); if (!r.milestonesDone) r.milestonesDone = {}; r.milestonesDone[id] = !r.milestonesDone[id]; updateRecord(r); rerender(); },
    copySummary() {
      const rec = ensureActiveRecord();
      const sorted = (rec.visits || []).slice().sort((a, b) => Number(a.ageM) - Number(b.ageM));
      const lines = [
        `ROAD TO HEALTH (RtHB) SUMMARY — ${rec.label} (${rec.sex === 'F' ? 'Girl' : 'Boy'})`,
        rec.pretermGaWks ? `Preterm Birth GA: ${rec.pretermGaWks} weeks (Fenton 2025 / WHO corrected <=24 mo)` : '',
        '--- Growth Trajectory ---',
        ...sorted.map(v => {
          const ea = getCorrectedAgeM(Number(v.ageM), rec.pretermGaWks);
          const waz = v.wtKg ? valToZ(Number(v.wtKg), interpLMS(getWhoTable('waz', rec.sex), ea)) : null;
          const haz = v.htCm ? valToZ(Number(v.htCm), interpLMS(getWhoTable('haz', rec.sex), ea)) : null;
          return `${v.date} (${v.ageM} mo${v.gaWks ? ` / PMA ${v.gaWks}w` : ''}, ${v.ward || 'Ward'}): Wt ${v.wtKg || '—'} kg${waz != null ? ` [WAZ ${waz.toFixed(1)}]` : ''}, Ht ${v.htCm || '—'} cm${haz != null ? ` [HAZ ${haz.toFixed(1)}]` : ''}, HC ${v.hcCm || '—'} cm, MUAC ${v.muacCm || '—'} cm${v.note ? ` — ${v.note}` : ''}`;
        }),
        `EPI-SA (PHC Ch. 13, 13 Oct 2026): ${Object.keys(rec.epiDone || {}).length}/${EPI_SCHEDULE.length}`,
        `Vitamin A / Mebendazole: ${Object.keys(rec.vitADone || {}).length}/${VITA_DEWORM.length}`,
        `Dev Screens Passed: ${Object.values(rec.milestonesDone || {}).filter(Boolean).length}/${DEV_MATRIX.length}`
      ].filter(Boolean);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lines.join('\n')).then(() => alert('RtHB ward follow-up summary copied!'));
      }
    }
  };
})();
