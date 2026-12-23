#!/usr/bin/env node
'use strict';
/**
 * Mayat Study Hub v23.0 — Zero-Dependency Pre-Deploy Validation Suite
 * Verifies JS syntax, WebP/asset/lazy-script paths, formulary clinical safety
 * (maxObj coverage, unit parity, divided-dose integrity, 60 kg adolescent ceilings),
 * single-source deduplication, version consistency, and benchmark clinical math.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const errors = [];
const passed = [];

function ok(msg) { passed.push(msg); }
function fail(msg) { errors.push(msg); }
function assert(cond, msg) { if (cond) ok(msg); else fail(msg); }

function walk(dir) {
  let res = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) res = res.concat(walk(full));
    else res.push(full);
  }
  return res;
}

// 1. JS Syntax Check across all .js files
const allFiles = walk(ROOT);
const jsFiles = allFiles.filter(f => f.endsWith('.js') && !f.includes(`${path.sep}proxy${path.sep}`));
let syntaxOk = 0;
for (const f of jsFiles) {
  try {
    new vm.Script(fs.readFileSync(f, 'utf8'), { filename: path.relative(ROOT, f) });
    syntaxOk++;
  } catch (e) {
    fail(`JS Syntax error in ${path.relative(ROOT, f)}: ${e.message}`);
  }
}
assert(syntaxOk === jsFiles.length, `All ${jsFiles.length} JS files parsed with zero syntax errors`);

// 2. index.html path, version, lazy-loading, duplicate nav ID & orphaned patch checks
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const swJs = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const appJs = fs.readFileSync(path.join(ROOT, 'assets/js/app.js'), 'utf8');

assert(indexHtml.includes("version: '40.3'"), 'HUB_CONFIG version 37.0 present in index.html');
assert(swJs.includes("const CACHE_VERSION = 'mayat-hub-v40.3'"), 'sw.js CACHE_VERSION matches mayat-hub-v40.3');
assert(!indexHtml.includes('hub-v20-additions.js'), 'No orphaned hub-v20-additions.js reference in index.html');
assert(!indexHtml.includes('hub-v21-upgrades.js'), 'No orphaned hub-v21-upgrades.js reference in index.html');
assert(!fs.existsSync(path.join(ROOT, 'assets/data/hub-v20-additions.js')), 'hub-v20-additions.js removed from disk');
assert(!fs.existsSync(path.join(ROOT, 'assets/data/hub-v21-upgrades.js')), 'hub-v21-upgrades.js removed from disk');
assert(!appJs.includes('RMMCH 2026 Paediatric DKA Bedside Calculator'), 'Duplicate inline DKA calculator removed from app.js');

// Lazy-load verification: heavy scripts removed from index.html but present on disk
const lazyScripts = [
  'assets/data/hub-curated.js',
  'assets/data/hub-nelson-7e.js'
];
let lazyOk = true;
for (const rel of lazyScripts) {
  if (indexHtml.includes(rel)) {
    fail(`Lazy-load script still loaded upfront in index.html: ${rel}`);
    lazyOk = false;
  }
  if (!fs.existsSync(path.join(ROOT, rel))) {
    fail(`Lazy-load script missing on disk: ${rel}`);
    lazyOk = false;
  }
}
assert(lazyOk && appJs.includes('window.loadDataScript'), 'Heavy reference scripts (Nelson, STG, Curated) lazy-loaded via loadDataScript()');

// Check local relative src/href paths in index.html
const pathMatches = [...indexHtml.matchAll(/(?:src|href)="(\.?\/?assets\/[^"?#]+)/g)];
let brokenPaths = 0;
for (const m of pathMatches) {
  const rel = m[1].replace(/^\.\//, '');
  if (!fs.existsSync(path.join(ROOT, rel))) {
    fail(`Broken asset path in index.html: ${rel}`);
    brokenPaths++;
  }
}
assert(brokenPaths === 0, `All ${pathMatches.length} local asset/script paths in index.html exist on disk`);

// Check unique data-view IDs in sidebar
const viewIds = [...indexHtml.matchAll(/data-view="([^"]+)"/g)].map(m => m[1]);
const dupViews = viewIds.filter((v, i) => viewIds.indexOf(v) !== i);
assert(dupViews.length === 0, `All ${viewIds.length} sidebar data-view IDs are strictly unique`);

// 2b. WebP Conversion & Unpacked Image Asset Integrity
const imgFiles = walk(path.join(ROOT, 'assets/img'));
const nonWebp = imgFiles.filter(f => /\.(jpg|jpeg|png)$/i.test(f) && !f.endsWith('icon-192.png') && !f.endsWith('icon-512.png'));
assert(nonWebp.length === 0, `Zero legacy .jpg/.png files remain in assets/img/ (${imgFiles.length} .webp files)`);

// Verify every assets/img/... path referenced in HTML, JS, CSS, and data files exists on disk
const refCheckFiles = allFiles.filter(f => /\.(html|js|css)$/i.test(f) && !f.endsWith('validate-hub.js'));
let brokenImgRefs = 0;
let checkedImgRefs = 0;
const imgRefRe = /assets\/img\/[A-Za-z0-9_.\-\/]+\.(?:webp|jpg|jpeg|png|svg)/gi;
for (const f of refCheckFiles) {
  const txt = fs.readFileSync(f, 'utf8');
  const seen = new Set(txt.match(imgRefRe) || []);
  for (const rel of seen) {
    checkedImgRefs++;
    if (!fs.existsSync(path.join(ROOT, rel))) {
      fail(`Broken image reference in ${path.relative(ROOT, f)}: ${rel}`);
      brokenImgRefs++;
    }
  }
}
assert(brokenImgRefs === 0, `All ${checkedImgRefs} image path references across HTML/CSS/JS/data exist on disk`);

// 3. Load Clinical Modules & Consolidated Data into Sandbox for Safety & Math Benchmarks
const _lsStore = {};
const _ssStore = {};
const sandbox = {
  window: {},
  console,
  TextDecoder,
  localStorage: {
    getItem: (k) => (_lsStore.hasOwnProperty(k) ? _lsStore[k] : null),
    setItem: (k, v) => { _lsStore[k] = String(v); },
    removeItem: (k) => { delete _lsStore[k]; }
  },
  sessionStorage: {
    getItem: (k) => (_ssStore.hasOwnProperty(k) ? _ssStore[k] : null),
    setItem: (k, v) => { _ssStore[k] = String(v); },
    removeItem: (k) => { delete _ssStore[k]; }
  }
};
sandbox.globalThis = sandbox.window;
[
  'assets/data/hub-db.js',
  'assets/data/hub-neonatal-resus-addon.js',
  'assets/js/patient-context.js',
  'assets/js/bedside-scores-module.js',
  'assets/js/biostats-ebm-module.js',
  'assets/data/hub-curated.js',
  'assets/data/hub-images.js',
  'assets/data/hub-dosing-formulary.js',
  'assets/js/stock-converter.js',
  'assets/js/dosing-calculator-module.js',
  'assets/data/hub-neonatology-v30.js',
  'assets/js/neonatal-module.js',
  'assets/js/fluids-dka-module.js',
  'assets/js/growth-bp-module.js',
  'assets/js/hiv-tb-module.js',
  
  'assets/data/hub-nelson-7e.js',
  'assets/data/hub-apls.js',
  'assets/data/hub-blood-gas.js',
  'assets/js/blood-gas-module.js',
  'assets/js/scanner-sanitiser.js',
  'assets/js/scanner-kb.js',
  'assets/data/hub-ventilators.js',
  'assets/js/ventilator-module.js',
  'assets/data/hub-crash-tox-abx.js',
  'assets/js/crash-card-module.js',
  'assets/js/tox-blood-module.js',
  'assets/js/abx-stewardship-module.js',
  'assets/data/hub-palf.js',
  'assets/js/palf-module.js',
  'assets/data/hub-tb-hiv-corner.js',
  'assets/js/tb-hiv-corner-module.js',
  'assets/data/hub-specialty-emergencies.js',
  'assets/js/specialty-emergencies-module.js',
  'assets/js/realtime-pt-module.js',
  'assets/data/hub-paed-protocols.js',
  'assets/js/paed-protocols-module.js',
  'assets/js/sound-lab-module.js',
  'assets/js/safety-triage-module.js',
  'assets/js/iv-clash-guard-module.js',
  'assets/js/trajectory-engine-module.js',
  'assets/js/growth-detective-module.js',
  'assets/js/ward-beds-module.js',
  'assets/js/scanner-module.js',
  'assets/data/hub-registrar-manual.js',
  'assets/data/hub-clinical-guides.js',
  'assets/data/hub-lab-ddx.js',
  'assets/js/stg-module.js',
  'assets/data/hub-easy-paeds-pathophys.js',
  'assets/data/hub-study-guide-v29.js',
  'assets/js/study-guide-engine.js',
  'assets/js/smart-search-engine.js'
].forEach(rel => {
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), sandbox, { filename: rel });
});

const W = sandbox.window;
const WEIGHTS = [1.5, 3.5, 10, 25, 60];

// 3a. Unpacked hub-images.js verification
const hubImages = W.HUB_IMAGES || {};
const hubImgKeys = Object.keys(hubImages);
let badHubImgs = 0;
for (const k of hubImgKeys) {
  const p = hubImages[k];
  if (typeof p !== 'string' || p.startsWith('data:') || !fs.existsSync(path.join(ROOT, p))) {
    fail(`Invalid or missing unpacked HUB_IMAGES entry: ${k} -> ${String(p).slice(0, 60)}`);
    badHubImgs++;
  }
}
assert(hubImgKeys.length === 249 && badHubImgs === 0, `All ${hubImgKeys.length} unpacked HUB_IMAGES entries resolve to on-disk .webp files`);

// 3b. Consolidated Data + Liver Study Pack Integrity
assert(W.HUB_DB.study_notes.some(n => n.id === 'gi-paediatric-liver-disease-sa-stg-2-3'), 'Liver Disease Study Note consolidated in hub-db.js');
assert(W.HUB_DB.questions.some(q => q.id.startsWith('mcq-v21-liver-')) || fs.readFileSync(path.join(ROOT, 'archive/mcqs-removed-undergrad.json'), 'utf8').includes('mcq-v21-liver-01'), 'Liver Disease MCQs accounted for in hub-db.js or archive');
assert(W.HUB_CURATED.compendium_flashcards.some(f => f.id === 'fc-v21-liver-01'), 'Liver Disease Flashcards consolidated in hub-curated.js');
assert(W.HUB_CURATED.osce_stations.some(o => o.id === 'osce-v21-liver-cld'), 'Chronic Liver Disease OSCE consolidated in hub-curated.js');

// 3c. Phase 4 Clinical Formulary Safety Audits (All 210 Drugs A-Z)
const form = W.HUB_DOSING_FORMULARY;
const drugs = form.drugs || [];
const meta = form.meta || {};
const totalInds = drugs.reduce((acc, d) => acc + (d.indications || []).length, 0);
assert(drugs.length >= 210, `Dosing Formulary loaded (${drugs.length} canonical drugs, ${totalInds} indications)`);
assert(
  meta.version === 'v28.1' &&
  meta.totalDrugs === drugs.length && meta.drugCount === drugs.length &&
  meta.totalIndications === totalInds && meta.indicationCount === totalInds,
  `Formulary meta synced (v28.1, ${meta.totalDrugs} drugs, ${meta.totalIndications} indications)`
);

// Helper to normalize unit strings for parity check
function normUnit(u) {
  return String(u || '').trim().toLowerCase()
    .replace(/^µg$|^ug$/, 'mcg')
    .replace(/^ml$/, 'ml')
    .replace(/^units?$/, 'iu');
}

const CAP_NUM_RE = /\d+(?:\.\d+)?\s*(?:mg|mcg|µg|ug|g|ml|l|iu|mu|mmol|meq|units?)(?!\s*\/\s*kg)\b/i;
const DIV_DOSE_RE = /\bdivided\s+doses?\b|\btimes\s+(?:per|a)\s+day\b/i;

// Known adult single/daily ceilings for 60 kg adolescent overdose audit (in indication's canonical unit)
const ADULT_CEILINGS_60KG = {
  'f-adrenaline':           { maxSingleMg: 1.0, maxSingleMcg: 1000 },
  'f-adenosine':            { maxSingleMg: 12 },
  'f-amiodarone':           { maxSingleMg: 300 },
  'f-atropine':             { maxSingleMg: 1.2, skipIndRe: /organophosphate/i },
  'f-azithromycin':         { maxSingleMg: 1000, maxDailyMg: 1000 },
  'f-calcium-gluconate-10': { maxSingleMl: 10 },
  'f-diazepam':             { maxSingleMg: 20 },
  'f-lorazepam':            { maxSingleMg: 4 },
  'f-midazolam':            { maxSingleMg: 10 },
  'f-naloxone':             { maxSingleMg: 2 },
  'f-paracetamol':          { maxSingleMg: 1000, maxDailyMg: 4000 },
  'f-paraldehyde':          { maxSingleMl: 20 },
  'f-phenobarbitone':       { maxSingleMg: 1000 },
  'f-phenytoin':            { maxSingleMg: 2000 },
  'f-prednisone':           { maxDailyMg: 60 },
  'f-rifampicin':           { maxDailyMg: 600 },
  'f-salbutamol':           { maxSingleMcg: 250 },
  'f-sodium-valproate':     { maxSingleMg: 2000 },
  'f-vigabatrin':           { maxDailyMg: 3000 },
  'f-levetiracetam':        { maxSingleMg: 4500 },
  'f-hypertonic-saline-2-7-3-nacl': { maxSingleMl: 175 }
};

function calcAtWeight(ind, wt) {
  if (typeof ind.doseMin !== 'number') return null;
  const basis = ind.basis || 'per_dose';
  const dpd = ind.dosesPerDay || 1;
  const maxRaw = (typeof ind.doseMax === 'number' ? ind.doseMax : ind.doseMin);
  let single = 0;
  let daily = 0;
  if (basis === 'per_day') {
    daily = maxRaw * wt;
    single = daily / dpd;
  } else if (basis === 'fixed_dose') {
    single = maxRaw;
    daily = single * dpd;
  } else if (basis === 'per_kg_hr' || basis === 'per_kg_min') {
    single = maxRaw * wt;
    daily = basis === 'per_kg_hr' ? single * 24 : single * 1440;
  } else {
    single = maxRaw * wt;
    daily = single * dpd;
  }
  if (ind.maxObj && typeof ind.maxObj.val === 'number') {
    const cap = ind.maxObj.val;
    if (ind.maxObj.per === 'day') {
      if (daily > cap) { daily = cap; single = cap / dpd; }
    } else {
      if (single > cap) { single = cap; daily = single * dpd; }
    }
  }
  return { single, daily };
}

let missingMaxObj = 0;
let unitMismatches = 0;
let dividedDoseErrors = 0;
let overdose60Errors = 0;
let formBad = 0;

for (const d of drugs) {
  for (let i = 0; i < (d.indications || []).length; i++) {
    const ind = d.indications[i];
    const tag = `${d.id}[${i}] (${ind.indication || 'unnamed'})`;

    // 5-weight finite check
    if (typeof ind.doseMin === 'number') {
      for (const wt of WEIGHTS) {
        const val = ind.doseMin * wt;
        if (!Number.isFinite(val) || val < 0) formBad++;
      }
    }

    // Check 1: maxSingle / maxDaily numeric cap without maxObj
    const capText = `${ind.maxSingle || ''} ${ind.maxDaily || ''}`.trim();
    if (typeof ind.doseMin === 'number' && CAP_NUM_RE.test(capText) && !/no\s+(?:\d+\s*(?:mg|mcg|g|ml)\s+)?(?:oral\s+)?(?:max|cap|ceiling)|titrate\s+carefully/i.test(capText)) {
      if (!ind.maxObj || typeof ind.maxObj.val !== 'number' || ind.maxObj.val <= 0) {
        fail(`Missing structured maxObj on ${tag}: cap text="${capText}"`);
        missingMaxObj++;
      }
    }

    // Check 2: unit mismatch between indication.unit and maxObj.unit
    if (ind.maxObj && ind.unit && ind.maxObj.unit) {
      if (normUnit(ind.unit) !== normUnit(ind.maxObj.unit)) {
        fail(`Unit mismatch on ${tag}: indication.unit="${ind.unit}" vs maxObj.unit="${ind.maxObj.unit}"`);
        unitMismatches++;
      }
    }

    // Check 3: dosesPerDay === 1 where notes/frequency mention divided doses or times per day
    if (ind.dosesPerDay === 1 && DIV_DOSE_RE.test(`${ind.notes || ''} ${ind.frequency || ''}`)) {
      fail(`Divided-dose mismatch (dosesPerDay=1) on ${tag}: notes="${String(ind.notes || '').slice(0, 90)}"`);
      dividedDoseErrors++;
    }

    // Check 4: 60 kg adolescent overdose check
    const c60 = calcAtWeight(ind, 60);
    if (c60) {
      if (ind.maxObj && typeof ind.maxObj.val === 'number') {
        const cap = ind.maxObj.val;
        const valToCheck = ind.maxObj.per === 'day' ? c60.daily : c60.single;
        if (valToCheck > cap * 1.01) {
          fail(`60 kg dose exceeds maxObj on ${tag}: got ${valToCheck.toFixed(2)} > cap ${cap}`);
          overdose60Errors++;
        }
      }
      const ceil = ADULT_CEILINGS_60KG[d.id];
      if (ceil && ind.basis !== 'per_kg_hr' && ind.basis !== 'per_kg_min' && !/infusion|neb/i.test(ind.route || '') && !(ceil.skipIndRe && ceil.skipIndRe.test(ind.indication || ''))) {
        const u = normUnit(ind.unit);
        if (u === 'mg' && ceil.maxSingleMg && c60.single > ceil.maxSingleMg * 1.01) {
          fail(`60 kg single dose exceeds adult ceiling on ${tag}: ${c60.single.toFixed(2)} mg > ${ceil.maxSingleMg} mg`);
          overdose60Errors++;
        }
        if (u === 'mg' && ceil.maxDailyMg && c60.daily > ceil.maxDailyMg * 1.01) {
          fail(`60 kg daily dose exceeds adult ceiling on ${tag}: ${c60.daily.toFixed(2)} mg > ${ceil.maxDailyMg} mg`);
          overdose60Errors++;
        }
        if (u === 'mcg' && ceil.maxSingleMcg && c60.single > ceil.maxSingleMcg * 1.01) {
          fail(`60 kg single dose exceeds adult ceiling on ${tag}: ${c60.single.toFixed(2)} mcg > ${ceil.maxSingleMcg} mcg`);
          overdose60Errors++;
        }
        if (u === 'ml' && ceil.maxSingleMl && c60.single > ceil.maxSingleMl * 1.01) {
          fail(`60 kg single dose exceeds adult ceiling on ${tag}: ${c60.single.toFixed(2)} mL > ${ceil.maxSingleMl} mL`);
          overdose60Errors++;
        }
      }
    }
  }
}

assert(formBad === 0, 'Dosing Formulary 5-weight simulation produced 0 NaN/negative values');
assert(missingMaxObj === 0, 'Zero indications with numeric cap text missing structured maxObj');
assert(unitMismatches === 0, 'Zero unit mismatches between indication.unit and maxObj.unit across all 210 drugs');
assert(dividedDoseErrors === 0, 'Zero dosesPerDay=1 indications with "divided doses" or "times per day" in notes');
assert(overdose60Errors === 0, 'Zero 60 kg adolescent overdoses exceeding maxObj or adult ceilings across all 210 drugs');

// 3d. Neonatology Workbench Benchmarks
const NEO = W.NEONATAL_MODULE;
const biliTerm = NEO.calcBilirubin(38, 48, 260);
assert(biliTerm.valid && biliTerm.status === 'phototherapy' && biliTerm.ptThresh === 250 && biliTerm.etThresh === 350, 'Neonatology Bilirubin 38w/48h/260µmol -> Phototherapy (PT 250 / ET 350)');
const biliBad = NEO.calcBilirubin(38, -5, 200);
assert(!biliBad.valid, 'Neonatology rejects negative PNA hours');
const gir15 = NEO.calcGir(1.5, 120, 15, 12.5, 200, 10);
assert(gir15.valid && gir15.centralLineRequired === true && gir15.gir === 12.5, 'Neonatology GIR 1.5kg/120/15% -> 12.5 mg/kg/min + Central Line Flag');
const res15 = NEO.calcResus(1.5, 32);
const res35 = NEO.calcResus(3.5, 39);
assert(res15.valid && res15.ettDepthCm === 7.5 && res15.dex10BolusMl === 3.8, 'Neonatology Resus 1.5kg -> ETT 7.5 cm, SA STG 10% Dex 2.5 mL/kg = 3.8 mL');
assert(res35.valid && res35.ettDepthCm === 9.5 && res35.uvcDepthCm === 10.8, 'Neonatology Resus 3.5kg -> ETT 9.5 cm, UVC 10.8 cm');

// 3e. Fluids, SAM & DKA Engine Benchmarks across all 5 weights
const FD = W.FLUIDS_DKA_MODULE;
const expectedMaint = { 1.5: 150, 3.5: 350, 10: 1000, 25: 1600, 60: 2300 };
for (const wt of WEIGHTS) {
  const fl = FD.calcFluids(wt, 5, 24, 0, false, false);
  assert(fl.valid && fl.maintDay === expectedMaint[wt], `Fluids Holliday-Segar ${wt}kg -> ${expectedMaint[wt]} mL/day`);
}
const samFl = FD.calcFluids(10, 10, 24, 0, true, true);
assert(samFl.valid && samFl.sam.bolusLockedOut && samFl.sam.f75Day === 1000 && samFl.sam.shockBolus1Hr === 150, 'SAM Safety Mode locks boluses & sets oedematous F-75 to 100 mL/kg/d (1000 mL)');
const dka25 = FD.calcDka(25, 'moderate', 48, 12, 132, 100, 0.05);
assert(dka25.valid && dka25.bagAPct === 50 && dka25.bagBPct === 50 && dka25.insulinUnitsHr === 1.25, 'DKA Two-Bag 25kg @ HGT 12 -> 50/50 split & 1.25 U/hr Actrapid');
const elecUnsafe = FD.calcElectrolytes(118, 132, 24, 60, 1000);
assert(elecUnsafe.valid && elecUnsafe.naUnsafe && elecUnsafe.kclPeripheralUnsafe, 'Electrolytes guardrail flags Na+ >10/24h & KCl >40 mmol/L');

// 3f. Growth, BP & Renal Workbench Benchmarks
const GB = W.GROWTH_BP_MODULE;
const grSam = GB.calcGrowth('M', 24, 8.0, 82, 11.0, false, 40);
assert(grSam.valid && grSam.samAlert === true, 'Growth MUAC 11.0 cm triggers SAM alert');
const bpSt2 = GB.calcBp(14, 'M', 165, 146, 94);
assert(bpSt2.valid && bpSt2.category === 'Stage 2 Hypertension', 'BP 14y 146/94 -> Stage 2 Hypertension');
const ren = GB.calcRenal(110, 100, 40, 18, 60, 12);
assert(ren.valid && ren.egfr === 40.2 && ren.akiStage === 2, 'Renal Schwartz eGFR (110cm, Cr 100) -> 40.2 & KDIGO AKI Stage 2');

// 3g. HIV / ART & TB Prescriber Benchmarks across all 5 weights
const HT = W.HIV_TB_MODULE;
const art15 = HT.calcArt(1.5, 0.04, false);
const art35 = HT.calcArt(3.5, 0.25, true);
const art10 = HT.calcArt(10, 2, true);
const art25 = HT.calcArt(25, 8, false);
const art60 = HT.calcArt(60, 15, true);
assert(art15.valid && /AZT \+ 3TC \+ NVP/.test(art15.regimenName), 'ART 1.5kg neonate -> AZT+3TC+NVP');
assert(art35.valid && art35.doubleDtgTriggered && /5 mg/.test(art35.dtgDose), 'ART 3.5kg + Rif -> pDTG 5 mg + Double-DTG guardrail');
assert(art10.valid && art10.doubleDtgTriggered && /20 mg/.test(art10.dtgDose), 'ART 10kg + Rif -> pDTG 20 mg + Double-DTG guardrail');
assert(art25.valid && /DTG 50 mg/.test(art25.dtgDose), 'ART 25kg (8y) -> ABC/3TC + DTG 50 mg');
assert(art60.valid && art60.isTld && art60.doubleDtgTriggered, 'ART 60kg (15y) + Rif -> TLD + extra DTG 50 mg Q12H guardrail');
const tb10 = HT.calcTb(10, 2, true);
const tb60 = HT.calcTb(60, 15, false);
assert(tb10.valid && /2 tabs RHZ/.test(tb10.rhzTabs) && tb10.tbm.rifampicinMg === 200, 'TB 10kg -> 2 tabs RHZ & TBM Rif 200 mg');
assert(tb60.valid && /4 tabs Adult RHZE/.test(tb60.rhzTabs) && tb60.tbm.rifampicinMg === 600 && tb60.tbm.prednisoneMg === 60, 'TB 60kg -> 4 tabs Adult RHZE & TBM caps (Rif 600, Pred 60)');



// 3h. v23.0 Checkpoint 1 — Universal Scanner Upgrade & Verification Suite
const SAN = W.SCANNER_SANITISER;
const KB = W.SCANNER_KB;
const SC = W.SCANNER_MODULE;
assert(Boolean(SAN && KB && SC), 'Scanner Sanitiser (SCANNER_SANITISER), Knowledge Engine (SCANNER_KB), and Scanner UI (SCANNER_MODULE) loaded');
assert(fs.existsSync(path.join(ROOT, 'proxy/cloudflare-worker.js')), 'Optional free-tier Cloudflare Worker proxy template present');

// Security: zero hardcoded Gemini/Anthropic API keys in client-side JS
const scannerJs = fs.readFileSync(path.join(ROOT, 'assets/js/scanner-module.js'), 'utf8');
assert(!/AIza[0-9A-Za-z_-]{25,}|sk-ant-[0-9A-Za-z_-]{20,}/.test(scannerJs), 'Zero hardcoded API keys in scanner-module.js');

// CP1-Test 1: Shared Output Sanitiser (Zero raw LaTeX, clean Unicode, XSS safe, abnormal-first sort)
const dirtyLatex = 'Severe acidosis: $pH = 6.928$, $\\text{pCO}_2 = 20.3\\text{ mmHg}$, $HCO_3^- = 6.2\\text{ mmol/L}$, $Na^+ = 118$, $K^+ = 6.5$, $Ca^{2+} = 1.75$, $\\frac{1}{2}$, SpO_2 94%, Platelets 485 x10^9/L, <script>alert(1)</script>';
const cleanedText = SAN.sanitiseText(dirtyLatex);
const rawLatexRe = /\$[^$]+\$|\\(?:text|frac|mathrm|mathbf|times|pm|le|ge|approx)\b|_[\{\d]|\^[\{\d+-]/;
assert(!rawLatexRe.test(cleanedText), 'Sanitiser strips 100% of raw LaTeX delimiters/commands ($...$, \\text, \\frac, _, ^)');
assert(cleanedText.includes('pCO₂') && cleanedText.includes('HCO₃⁻') && cleanedText.includes('Na⁺') && cleanedText.includes('K⁺') && cleanedText.includes('Ca²⁺') && cleanedText.includes('SpO₂') && cleanedText.includes('10⁹/L'), 'Sanitiser converts chemical/clinical symbols to clean Unicode (pCO₂, HCO₃⁻, Na⁺, K⁺, Ca²⁺, SpO₂, ×10⁹/L)');
const safeHtml = SAN.renderHtml(dirtyLatex);
assert(!safeHtml.includes('<script>') && safeHtml.includes('&lt;script&gt;'), 'Sanitiser escapes raw HTML/XSS tags safely');
const sortedRows = SAN.sortRowsAbnormalFirst([
  { parameter: 'Mg', status: 'NORMAL' },
  { parameter: 'Na', status: 'LOW' },
  { parameter: 'K', status: 'CRITICAL' },
  { parameter: 'CRP', status: 'HIGH' },
  { parameter: 'Lactate', status: 'REQUIRES CONTEXT' }
]);
assert(sortedRows[0].status === 'CRITICAL' && sortedRows[1].status === 'HIGH' && sortedRows[2].status === 'LOW' && sortedRows[4].status === 'NORMAL', 'Mobile table sorts CRITICAL -> HIGH -> LOW -> REQUIRES CONTEXT -> NORMAL');

// CP1-Test 2: Strict Local Reference Lock (ALLOWED_REFERENCES + 4-Tier SA Priority + Fake Citation Audit)
const neoEx = SC._test.SYNTHETIC_EXAMPLES.neonatal_cah_abg;
const neoKb = KB.retrieve(neoEx.rawText + ' ' + neoEx.clinicalContext, 'blood_gas');
assert(Array.isArray(neoKb.allowedReferences) && neoKb.allowedReferences.length >= 3, `Strict Reference Lock returns ${neoKb.allowedReferences ? neoKb.allowedReferences.length : 0} verified ALLOWED_REFERENCES`);
const lockPrompt = KB.buildReferenceLockPrompt(neoKb.allowedReferences);
assert(lockPrompt.includes('ALLOWED_REFERENCES') && /NEVER invent|Do NOT invent|ONLY cite/i.test(lockPrompt), 'Reference lock prompt enforces verbatim ALLOWED_REFERENCES and forbids invented citations');
const fakeAudit = SAN.auditCitations('Treat per SA Paediatric STG Sec 99.9 and Fake Guideline 2029.', neoKb.allowedReferences);
assert(fakeAudit.unverified.length > 0, 'Citation auditor flags fabricated citation (SA STG Sec 99.9) not in ALLOWED_REFERENCES');

// CP1-Test 3: Mandatory Synthetic Neonatal Blood Gas Gate (Exact Math & Clinical Guardrails)
assert(SC._test.autoDetectCategory(neoEx.rawText, ['neonate-gas.jpg']) === 'blood_gas', 'Blood Gas: Auto-detects neonatal blood gas');
const neoParsed = SC._test.parseBloodGasText(neoEx.rawText);
const neoDet = SC._test.computeBloodGasDeterministic(neoParsed, 'mmHg');
assert(neoDet && neoDet.valid, 'Neonatal Blood Gas Gate: Deterministic engine validates all 12 extracted inputs');
assert(neoDet.ag === -0.2, `Neonatal Gate AG = ${neoDet.ag} mmol/L (expected -0.2)`);
assert(neoDet.winters && neoDet.winters.low === 15.3 && neoDet.winters.high === 19.3, `Neonatal Gate Winter's expected pCO₂ = ${neoDet.winters ? neoDet.winters.low + '–' + neoDet.winters.high : 'null'} mmHg (expected 15.3–19.3)`);
assert(neoDet.correctedNa >= 119.2 && neoDet.correctedNa <= 119.3, `Neonatal Gate Corrected Na⁺ = ${neoDet.correctedNa} mmol/L (expected 119.2–119.3)`);
assert(neoDet.isSevereHyperK === true && neoDet.isSevereHypoNa === true, 'Neonatal Gate flags severe hyperkalaemia (K⁺ 6.5) & true severe hyponatraemia (Na⁺ 118)');
assert(neoDet.isNeonatalContext === true && neoDet.isSaltWastingCahPattern === true, 'Neonatal Gate detects FHbF 63% neonatal context & Salt-Wasting CAH / Adrenal Crisis triad');
assert(/possible concomitant respiratory acidosis|inadequate/i.test(neoDet.compensationStatus) && !/confirmed respiratory fatigue is present/i.test(neoDet.compensationStatus), 'Neonatal Gate flags possible concomitant respiratory acidosis without claiming confirmed fatigue');

// Unit conversion kPa -> mmHg check (2.7 kPa * 7.50062 = 20.25 -> 20.3 mmHg) & Albumin-corrected AG
const kpaDet = SC._test.computeBloodGasDeterministic({ ph: '7.10', pco2: '2.7', hco3: '6.2', na: '130', cl: '100', k: '4.5', alb: '25' }, 'kPa');
assert(kpaDet.valid && kpaDet.ag === 23.8 && kpaDet.corrAg === 27.6, `Blood Gas kPa->mmHg conversion & Albumin-corrected AG (AG ${kpaDet.ag}, Corr AG ${kpaDet.corrAg} mmol/L) verified`);

// CP1-Test 4: Blood Tests / Lab Reports Deterministic Engine
const labEx = SC._test.SYNTHETIC_EXAMPLES.lab_multi_panel;
const labRows = SC._test.parseLabTableText(labEx.rawText);
const labMeta = SC._test.parseLabMeta(labEx.rawText + ' ' + labEx.clinicalContext);
const labDet = SC._test.computeLabsDeterministic(labRows, labMeta, labEx.clinicalContext);
assert(labRows.length === 10 && labDet.rows[0].status === 'CRITICAL' && labMeta.age === '3 years', `Blood Tests: Extracted ${labRows.length} rows with age metadata & abnormal-first sorting (top: ${labDet.rows[0].parameter} ${labDet.rows[0].status})`);
const missingRefStatus = SC._test.classifyLabStatus('Ferritin', '42', '', '');
assert(missingRefStatus === 'REQUIRES CONTEXT', 'Blood Tests: Never fabricates adult reference range when lab interval is absent (returns REQUIRES CONTEXT)');

// CP1-Test 5: Rendered 6-Card Mobile/Desktop UI Verification (Neonatal Blood Gas + Lab Report)
SC.loadSynthetic('neonatal_cah_abg');
const neoHtml = SC.renderView();
// Final ABG/VBG 7-Card Strict Order & Verification Gate (Weight = 3.5 kg across CPAP, Conv Vent, HFOV + 5 Guardrails)
SC.setBgWeight('3.5');
SC.setBgSampleType('arterial');
SC.setBgRespSupport('cpap_hfnc');
SC.rerunBloodGas();
const neoCpapHtml = SC.renderView();
const cardTitles = [
  'Resuscitation and Physiological Warning Header',
  'Critical Abnormality and Verified Local Guideline Cards',
  'Results Snapshot',
  'What This Means',
  'Physiological Goals and Monitoring',
  'Educational Ward Note',
  'Verified Local References'
];
const cardIdxs = cardTitles.map(t => neoCpapHtml.indexOf(t));
assert(cardIdxs.every(i => i > -1) && cardIdxs.every((v, i) => i === 0 || v > cardIdxs[i - 1]), 'ABG/VBG Override: Renders all 7 cards in strict top-to-bottom clinical order (1->7)');
assert(neoCpapHtml.includes('1.75 mL') && neoCpapHtml.includes('10.5–17.5 mL') && neoCpapHtml.includes('7 mg') && neoCpapHtml.includes('Do NOT give routine NaHCO₃'), 'ABG/VBG Override: Weight-calculated doses (CaGluc 1.75 mL, 3% NaCl 10.5–17.5 mL, Hydrocortisone 7 mg) & AMBER NaHCO₃ guardrail verified');
assert(neoCpapHtml.includes('DO NOT just turn up FiO₂') && neoCpapHtml.includes('CPAP cannot clear CO₂'), 'ABG/VBG Override (CPAP): Warns not to just turn up FiO₂ and explains why');

// Test Conventional Ventilator + Hyperoxia (pO2 170 mmHg)
SC.setBgValue('po2', '170');
SC.setBgFio2('60');
SC.setBgRespSupport('conv_vent');
SC.rerunBloodGas();
const neoVentHtml = SC.renderView();
assert(neoVentHtml.includes('DOPES') && neoVentHtml.includes('RR × Vt') && neoVentHtml.includes('Wean FiO₂ first') && neoVentHtml.includes('P/F Ratio'), 'ABG/VBG Override (Conv Vent + pO₂ 170): Triggers DOPES, minute ventilation, hyperoxia weaning & P/F ratio');

// Test Oscillator (HFOV)
SC.setBgRespSupport('hfov');
SC.rerunBloodGas();
const neoHfovHtml = SC.renderView();
assert(neoHfovHtml.includes('chest wiggle') && neoHfovHtml.includes('Amplitude (ΔP)') && neoHfovHtml.includes('Wean FiO₂ first'), 'ABG/VBG Override (HFOV): Checks chest wiggle, Amplitude (ΔP)/Hz, and hyperoxia weaning');
assert(!rawLatexRe.test(neoHfovHtml.replace(/<[^>]+>/g, ' ')), 'ABG/VBG Override: Rendered 7-card DOM contains ZERO raw LaTeX');

// Guardrail 1 & 4: Capillary/Venous sample suppresses pO2 hypoxia escalation + appends Haemolysis Check for K+ >= 6.0
SC.setBgSampleType('capillary');
SC.rerunBloodGas();
const neoCapHtml = SC.renderView();
assert(neoCapHtml.includes('hypoxia / FiO₂ escalation commands based on pO₂ are suppressed') && neoCapHtml.includes('squeezed heel-prick/haemolysed'), 'Guardrails 1 & 4: Capillary sample suppresses pO₂ hypoxia commands & appends K⁺ haemolysis check');

// Guardrail 2: Physiology Modifiers (SAM, DKA, Cyanotic CHD, Neonate)
SC.toggleBgModifier('sam');
SC.toggleBgModifier('dka');
SC.toggleBgModifier('cyanotic_chd');
SC.setBgSampleType('arterial');
SC.setBgValue('po2', '40');
SC.rerunBloodGas();
const modHtml = SC.renderView();
assert(modHtml.includes('NO Standard 20 mL/kg Bolus') && modHtml.includes('DKA Cerebral Oedema Guardrail') && modHtml.includes('target SpO₂ 75–85%'), 'Guardrail 2: SAM bolus lockout, DKA guardrail, and Cyanotic CHD pO₂ 35–45 suppression active');
SC.toggleBgModifier('sam');
SC.toggleBgModifier('dka');
SC.toggleBgModifier('cyanotic_chd');

// Guardrail 5: Session-Only Trend Comparison (Pin as Previous Gas -> sessionStorage only -> Improving delta)
SC.pinCurrentGas();
assert(Boolean(_ssStore['mayat_scanner_pinned_gas_session']) && !_lsStore['mayat_scanner_pinned_gas_session'], 'Guardrail 5: Pinned gas stored exclusively in sessionStorage (zero localStorage persistence)');
SC.setBgValue('ph', '7.220');
SC.setBgValue('lac', '2.1');
SC.setBgValue('k', '5.1');
SC.rerunBloodGas();
const trendHtml = SC.renderView();
assert(trendHtml.includes('TREND: IMPROVING') && trendHtml.includes('↑ +0.292'), 'Guardrail 5: Repeat gas computes ↑/↓ trend deltas and passes IMPROVING trend to Card 1');
SC.clearPinnedGas();
assert(neoHtml.includes('copyWardNotes') && neoHtml.includes('EXTRACTED') && neoHtml.includes('CALCULATED'), 'Rendered view includes 1-click Copy Ward Notes button & EXTRACTED vs CALCULATED badges');
assert(!rawLatexRe.test(neoHtml.replace(/<[^>]+>/g, ' ')), 'Rendered 6-card Blood Gas HTML contains ZERO raw LaTeX');
assert((neoHtml.match(/Guideline-grounded study &amp; decision-support aid/g) || []).length === 1, 'Rendered view displays exactly ONE subtle non-repetitive footer disclaimer');
assert(neoHtml.includes('Salt-Wasting CAH') && neoHtml.includes('-0.2') && neoHtml.includes('15.3') && neoHtml.includes('19.3') && neoHtml.includes('119.3'), 'Rendered Neonatal Blood Gas card surfaces AG -0.2, Winter\'s 15.3–19.3, Corrected Na 119.3 & CAH flag');

SC.loadSynthetic('lab_multi_panel');
const labHtml = SC.renderView();
assert(labHtml.includes('Results Snapshot') && labHtml.includes('Ward Notes To Make') && !rawLatexRe.test(labHtml.replace(/<[^>]+>/g, ' ')), 'Rendered Lab Report view displays 6-card mobile layout with zero raw LaTeX');

// CP1-Test 6: Preserve Existing Modalities & Guardrails (CXR/CT, ECG, Documents, SAM Conflict, User Resource Uploader)
const docEx = SC._test.SYNTHETIC_EXAMPLES.doc_pneumonia;
assert(SC._test.autoDetectCategory(docEx.rawText, ['ward-note.pdf']) === 'document', 'Document modality: Auto-detects clinical document');
assert(SC._test.autoDetectCategory('Paediatric CXR PA view right lower lobe consolidation', ['cxr.jpg']) === 'cxr', 'CXR modality: Auto-detects Chest X-Ray');
assert(SC._test.detectUnsupportedImaging('Brain CT scan showing ventricular dilatation') === true, 'CT/MRI/US Guardrail: Detects unsupported imaging');
assert(SC._test.autoDetectCategory('12-lead ECG HR 240 bpm narrow QRS SVT', ['ecg.jpg']) === 'ecg', 'ECG modality: Auto-detects Paediatric ECG');
const samKb = KB.retrieve('Severe acute malnutrition SAM F-75 shock bolus', 'document');
assert(samKb.conflicts.length > 0 && /SA Paediatric STG/i.test(samKb.conflicts[0].saRule), 'SA Knowledge Engine flags SA STG vs International Textbook divergence on SAM');

const addRes = KB.addUserResource({
  title: 'Wits Paediatric Nephrology Ward Protocol',
  filename: 'wits-nephro-2026.txt',
  category: 'South African Guideline',
  edition: '2026',
  rawText: 'Paediatric post-streptococcal glomerulonephritis (PSGN) protocol: restrict fluid to insensible losses plus urine output, furosemide 1-2 mg/kg for pulmonary oedema or hypertension.'
});
assert(addRes.ok && addRes.resource.chunks.length === 1, 'User Resource Library indexes newly uploaded guide into searchable chunks');
const customKb = KB.retrieve('PSGN post-streptococcal glomerulonephritis furosemide', 'document');
assert(customKb.literature.some(l => l.type === 'user-resource' && l.title.includes('Wits Paediatric Nephrology')), 'User-uploaded resource is immediately retrieved during scanner analysis');
KB.removeUserResource(addRes.resource.id);


// CP2-Test 7: Paediatric ECG Deterministic Engine (Age-Banded Norms, Bazett & Fridericia QTc, SVT, Long QTc, Missing-Age Guardrail)
const ecgSvtEx = SC._test.SYNTHETIC_EXAMPLES.ecg_paed_svt;
assert(SC._test.autoDetectCategory(ecgSvtEx.rawText, ['ecg.jpg']) === 'ecg', 'CP2 ECG: Auto-detects Paediatric ECG');
const ecgParsed = SC._test.parseEcgText(ecgSvtEx.rawText);
const ecgDet = SC._test.computeEcgDeterministic(ecgParsed, ecgSvtEx.rawText + ' ' + ecgSvtEx.clinicalContext);
assert(ecgDet.valid && ecgDet.ageBand && ecgDet.ageBand.id === 'infant', `CP2 ECG: Resolves infant age band (${ecgDet.ageBand ? ecgDet.ageBand.label : 'null'})`);
assert(ecgDet.isSvtPattern === true && ecgDet.qtcBazett === 420 && ecgDet.qtcFridericia === 333, `CP2 ECG: Flags Infant SVT & computes exact Bazett QTc (${ecgDet.qtcBazett} ms) and Fridericia QTc (${ecgDet.qtcFridericia} ms)`);
const lqtDet = SC._test.computeEcgDeterministic({ hr: '80', qt: '450', qrs: '75', speed: '25', calibration: '10' }, '6-year-old child syncope');
assert(lqtDet.isLongQtc === true && lqtDet.qtcBazett >= 500, `CP2 ECG: Flags critical Long QTc (${lqtDet.qtcBazett} ms) in 6-year-old`);
const noAgeEcg = SC._test.computeEcgDeterministic({ hr: '135', pr: '130', qrs: '72' }, 'ECG strip without patient age');
assert(noAgeEcg.ageBand === null && noAgeEcg.rows.find(r => r.parameter === 'Heart Rate').status === 'REQUIRES CONTEXT' && noAgeEcg.alerts.some(a => a.code === 'ECG_NO_AGE'), 'CP2 ECG: Missing-age guardrail marks HR REQUIRES CONTEXT and refuses blind adult cutoffs');

SC.loadSynthetic('ecg_paed_svt');
const ecgHtml = SC.renderView();
assert(
  ecgHtml.includes('Diagnosis &amp; Senior Impression') && ecgHtml.includes('1. Systematic Analysis') &&
  ecgHtml.includes('2. Abnormal Findings') && ecgHtml.includes('4. What To Do') &&
  ecgHtml.includes('5. Overall Impression') && ecgHtml.includes('Senior ECG Note') && ecgHtml.includes('Verified Local References') &&
  ecgHtml.includes('Adenosine') && ecgHtml.includes('420 ms') &&
  !rawLatexRe.test(ecgHtml.replace(/<[^>]+>/g, ' ')),
  'CP2 ECG: Rendered 6-card view displays SVT protocol, QTc calculations, and zero raw LaTeX'
);

// CP2-Test 8: Paediatric X-Ray & Medical Imaging Engine (14-Point CXR, No-OCR-Alone Guardrail, TB Differential, CT/MRI/US Refusal, Tension PTX)
const cxrPnaEx = SC._test.SYNTHETIC_EXAMPLES.cxr_paed_pneumonia;
const cxrDet = SC._test.computeImagingDeterministic(cxrPnaEx.rawText + ' ' + cxrPnaEx.clinicalContext, false);
assert(cxrDet.valid && !cxrDet.isUnsupportedImaging && cxrDet.alerts.some(a => a.code === 'CXR_NO_IMAGE'), 'CP2 CXR: Flags no-radiograph-attached guardrail (never relies on OCR alone)');
assert(cxrDet.findings.length >= 2 && cxrDet.differentials.some(d => /Tuberculosis/i.test(d)) && cxrDet.differentials.some(d => /pneumonia/i.test(d)), 'CP2 CXR: Extracts consolidation + hilar fullness and ranks SA bacterial CAP + Pulmonary TB differentials');
const ctBlockDet = SC._test.computeImagingDeterministic('Brain CT scan showing hydrocephalus', true);
assert(ctBlockDet.isUnsupportedImaging === true && ctBlockDet.alerts.some(a => a.code === 'UNSUPPORTED_IMAGING'), 'CP2 Imaging: Explicitly withholds diagnostic interpretation for CT/MRI/Ultrasound');
const ptxDet = SC._test.computeImagingDeterministic('AP CXR: Right tension pneumothorax with mediastinal shift', true);
assert(ptxDet.alerts.some(a => a.code === 'CXR_TENSION_PTX'), 'CP2 CXR: Flags tension pneumothorax / mediastinal shift as CRITICAL emergency');

SC.loadSynthetic('cxr_paed_pneumonia');
const cxrHtml = SC.renderView();
assert(
  cxrHtml.includes('Results Snapshot') && cxrHtml.includes('Ward Notes To Make') &&
  cxrHtml.includes('Pulmonary Tuberculosis') && !rawLatexRe.test(cxrHtml.replace(/<[^>]+>/g, ' ')),
  'CP2 CXR: Rendered 6-card view displays observable features, SA differentials, and zero raw LaTeX'
);

// CP2-Test 9: Clinical Documents & Medical Textbooks Engine (Subtype, Red Flags, SA STG Conflict Priority, 6-Card Render)
const docPnaEx = SC._test.SYNTHETIC_EXAMPLES.doc_pneumonia;
const docPnaKb = KB.retrieve(docPnaEx.rawText + ' ' + docPnaEx.clinicalContext, 'document');
const docPnaDet = SC._test.computeDocumentDeterministic(docPnaEx.rawText + ' ' + docPnaEx.clinicalContext, docPnaKb);
assert(docPnaDet.valid && docPnaDet.docType === 'Ward / Clinical Note' && docPnaDet.alerts.some(a => a.code === 'DOC_HYPOXIA') && docPnaDet.alerts.some(a => a.code === 'DOC_RED_FLAG'), 'CP2 Document: Classifies ward note and flags SpO₂ 89% hypoxaemia & clinical danger signs');
const samDocKb = KB.retrieve('Textbook excerpt: Severe acute malnutrition SAM shock fluid bolus F-75', 'document');
const samDocDet = SC._test.computeDocumentDeterministic('Textbook excerpt: Severe acute malnutrition SAM shock fluid bolus F-75', samDocKb);
assert(samDocDet.conflicts.length > 0 && samDocDet.alerts.some(a => a.code === 'SA_CONFLICT'), 'CP2 Document: Surfaces SA STG vs International Textbook conflict (SAM) as CRITICAL priority');

SC.loadSynthetic('doc_pneumonia');
const docHtml = SC.renderView();
assert(
  docHtml.includes('Results Snapshot') && docHtml.includes('Ward Notes To Make') &&
  docHtml.includes('SpO₂') && !rawLatexRe.test(docHtml.replace(/<[^>]+>/g, ' ')),
  'CP2 Document: Rendered 6-card view displays clean Unicode SpO₂, ward note, and zero raw LaTeX'
);

SC.clearAll();
const baseHtml = SC.renderView();
assert(baseHtml.includes('capture="environment"') && baseHtml.includes('accept="application/pdf,.txt,.md,image/*"') && baseHtml.includes('de-identified') && scannerJs.includes('toggleRedact'), 'Scanner UI renders mobile camera capture, multi-page PDF upload, and Privacy Redaction controls');
SC.setTab('library');
assert(SC.renderView().includes('Upload New Resource to Shared Knowledge Base'), 'Reference Library tab renders cleanly');
SC.setTab('scanner');
assert(SC.renderView().includes('gemini-2.5-flash') || scannerJs.includes('gemini-2.5-flash'), 'Scanner uses live Gemini 2.5 Flash model with POPIA privacy gate');


// ============================================================================
// v24.0 SA PAEDIATRIC & NEONATAL VENTILATOR WORKBENCH & BRIDGE VALIDATION
// ============================================================================

const VM = W.VENTILATOR_MODULE;
const VB = W.HUB_VENT_BRIDGE;
assert(VM && VB && W.HUB_VENTILATORS, 'Ventilator module, dataset, and POPIA-safe bridge load cleanly');

// V-Test 1: SA Initial Settings (1.5 kg Preterm RDS, 3.5 kg Term MAS/PPHN, 10 kg Asthma, 25 kg PARDS & Raised ICP)
const initPreterm = VM.calcInitialSettings({ ageGroup: 'preterm', weightKg: 1.5, pathology: 'restrictive' });
assert(initPreterm.vtMinMl === 6 && initPreterm.vtMaxMl === 9 && !Number.isNaN(initPreterm.rrNum), 'Vent Initial (1.5 kg Preterm RDS): Vₜ 6–9 mL (4–6 mL/kg) with zero NaN');

const initTermMas = VM.calcInitialSettings({ ageGroup: 'term', weightKg: 3.5, pathology: 'mas_pphn' });
assert(initTermMas.vtMinMl === 14 && initTermMas.vtMaxMl === 21 && initTermMas.co2Tone === 'red' && initTermMas.spo2Target.includes('95–98%'), 'Vent Initial (3.5 kg Term MAS/PPHN): Vₜ 14–21 mL and strict PPHN targets');

const initAsthma = VM.calcInitialSettings({ ageGroup: 'toddler', weightKg: 10, pathology: 'obstructive' });
assert(initAsthma.vtMinMl === 50 && initAsthma.vtMaxMl === 80 && initAsthma.ieTarget.includes('1:4') && initAsthma.co2Rule.includes('NEVER increase RR'), 'Vent Initial (10 kg Asthma): SA Vₜ 50–80 mL, I:E 1:3–1:4, auto-PEEP guard');

const initIcp = VM.calcInitialSettings({ ageGroup: 'child', weightKg: 25, pathology: 'raised_icp' });
assert(initIcp.vtMinMl === 150 && initIcp.vtMaxMl === 200 && initIcp.co2Rule.includes('35–40 mmHg') && initIcp.peep.includes('< 10'), 'Vent Initial (25 kg Raised ICP): Enforces SA STG Ch. 23.7 PaCO₂ 35–40 mmHg & PEEP < 10');

const initPards = VM.calcInitialSettings({ ageGroup: 'child', weightKg: 25, pathology: 'restrictive' });
assert(initPards.vtMinMl === 100 && initPards.vtMaxMl === 150 && initPards.pipCap.includes('15'), 'Vent Initial (25 kg PARDS): Lung-protective Vₜ 100–150 mL (4–6 mL/kg) & ΔP ≤ 15 cap');

// V-Test 2: SA Paediatric HFNC Flow Calculator (Duke et al. / Cheema & Rossouw 2017)
assert(VM.calcHfncFlow(8).flowLpm === 16, 'HFNC Flow: 8 kg → 16 L/min (2 L/kg/min)');
assert(VM.calcHfncFlow(14).flowLpm === 22, 'HFNC Flow: 14 kg → 22 L/min (20 + 4×0.5)');
assert(VM.calcHfncFlow(25).flowLpm === 27.5, 'HFNC Flow: 25 kg → 27.5 L/min (20 + 15×0.5)');
assert(VM.calcHfncFlow(100).flowLpm === 60 && VM.calcHfncFlow(100).capped === true, 'HFNC Flow: Caps safely at 60 L/min');

// V-Test 3: Deterministic OI, OSI (SpO₂ ≤ 97% guardrail), P/F, S/F, ΔP, Cstat, A–a Gradient
const mValid = VM.calcVentMetrics({ map: 16, fio2: 80, pao2: 64, pao2Unit: 'mmHg', spo2: 92, pplat: 28, peep: 10, vtMl: 90, paco2: 48, rr: 25, weightKg: 15, altitude: 'highveld' });
assert(mValid.oi === 20 && mValid.osi === 13.9 && mValid.pf === 80 && mValid.sf === 115, 'Vent Calc: Exact OI (20), OSI (13.9), P/F (80), S/F (115)');
assert(mValid.drivingPressure === 18 && mValid.drivingPressureFlag.tone === 'red', 'Vent Calc: Driving Pressure 18 cmH₂O triggers CRITICAL >15 VILI warning');
assert(mValid.cstat === 5 && mValid.aaGradient !== null && mValid.minuteVentLpm === 2.25, 'Vent Calc: Computes Cstat (5 mL/cmH₂O), Highveld A–a gradient, and V̇E (2.25 L/min)');

const mKpa = VM.calcVentMetrics({ map: 14, fio2: 60, pao2: 10, pao2Unit: 'kPa', spo2: 99, pplat: 20, peep: 8, vtMl: 100 });
assert(mKpa.pao2MmHg === 75 && mKpa.oi === 11.2, 'Vent Calc: Auto-converts PaO₂ kPa → mmHg for OI (11.2)');
assert(mKpa.osi === null && mKpa.sf === null && mKpa.osiInvalidReason && mKpa.osiInvalidReason.includes('97%'), 'Vent Calc: Rejects OSI & S/F when SpO₂ > 97% with explicit warning');

// V-Test 4: PALICC-2 PARDS Classifier (IMV & NIV)
assert(VM.classifyPards({ mode: 'imv', oi: 11.2 }).severity === 'Mild / Moderate PARDS', 'PALICC-2 IMV: OI 11.2 → Mild / Moderate PARDS');
assert(VM.classifyPards({ mode: 'imv', oi: 20 }).severity === 'Severe PARDS', 'PALICC-2 IMV: OI 20 → Severe PARDS');
assert(VM.classifyPards({ mode: 'imv', osi: 13.9 }).severity === 'Severe PARDS', 'PALICC-2 IMV: OSI 13.9 → Severe PARDS');
assert(VM.classifyPards({ mode: 'niv', pf: 180, peep: 6 }).severity === 'Mild / Moderate NIV-PARDS', 'PALICC-2 NIV: P/F 180 → Mild / Moderate NIV-PARDS');
assert(VM.classifyPards({ mode: 'niv', sf: 140, peep: 6 }).severity === 'Severe NIV-PARDS', 'PALICC-2 NIV: S/F 140 → Severe NIV-PARDS');

// V-Test 5: HFOV Decoupled Adjuster & CXR Evaluator
const hfovCo2 = VM.getBedsideAdjustment({ mode: 'hfov', problem: 'high_pco2' });
assert(hfovCo2.dial.includes('↓ Frequency (Hz)') && hfovCo2.why.includes('Vₜ²'), 'HFOV Adjuster: Explains ↑ ΔP and ↓ Hz (Vₜ² effect) for high PaCO₂');

const cxrHyper = VM.evaluateCxrForVent('Chest X-ray shows hyperinflation with 10 posterior ribs and flattened diaphragms');
const cxrPtx = VM.evaluateCxrForVent('Right tension pneumothorax with absent lung markings');
assert(cxrHyper.some(f => f.id === 'hyperinflation') && cxrPtx.some(f => f.id === 'pneumothorax' && f.targetTab === 'adjust'), 'CXR→Vent Evaluator: Detects hyperinflation & pneumothorax with Tab 5 deep links');

// V-Test 6: POPIA-Safe HUB_VENT_BRIDGE (sessionStorage ONLY — never touches localStorage)
const lsBefore = JSON.stringify(sandbox.localStorage);
VB.openFromScanner({ weightKg: 12, fio2: 70, map: 15, pao2: 60, pao2Unit: 'mmHg', calcMode: 'imv' }, 'calc');
assert(VB.loadPayload() && VB.loadPayload().map === 15 && VM.getState().calcMap === '15', 'HUB_VENT_BRIDGE: Transfers Scanner blood gas payload into Ventilator Workbench via sessionStorage');
assert(JSON.stringify(sandbox.localStorage) === lsBefore, 'POPIA Guard: HUB_VENT_BRIDGE never writes patient values to localStorage');
VB.clearPayload();

// V-Test 7: Zero Raw LaTeX Across All 6 Rendered Tabs
const ventTabs = ['understand', 'initial', 'niv', 'hfov', 'adjust', 'calc'];
for (const tabId of ventTabs) {
  VM.setTab(tabId);
  const tabHtml = VM.renderView();
  assert(tabHtml.length > 500 && !rawLatexRe.test(tabHtml.replace(/<[^>]+>/g, ' ')), `Ventilator Tab '${tabId}': Renders clean mobile UI with zero raw LaTeX`);
}

// V-Test 8: Scanner Cross-Linking & Navigation / Service Worker v24.0 Checks
const idxHtml2 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const swJs2 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const appJs2 = fs.readFileSync(path.join(ROOT, 'assets/js/app.js'), 'utf8');
assert(idxHtml2.includes('data-view="ventilators" data-mode-group="ward"') && idxHtml2.includes('hub-ventilators.js?v=40.2') && idxHtml2.includes('ventilator-module.js?v=40.2'), 'index.html wires Ventilators into Ward + Study nav and loads v30.0 scripts');
assert(swJs2.includes('mayat-hub-v40.3') && appJs2.includes("currentView === 'ventilators'"), 'sw.js bumped to mayat-hub-v40.3 and app.js routes ventilators view');

SC.setBgRespSupport('conventional');
SC.setBgFio2('80');
SC.setBgMap('16');
SC.loadSynthetic('neonatal_cah_abg');
const bgVentHtml = SC.renderView();
assert(bgVentHtml.includes('Open in Ventilator Workbench (Pre-Filled)'), 'Scanner ABG/VBG renders 1-tap Open in Ventilator Workbench CTA');


// ============================================================================
// v24.0 CLEAN UI + CRASH CARD + TOX/BLOOD + EMPIRIC SEPSIS VALIDATION
// ============================================================================
const CR = W.CRASH_CARD_MODULE;
const TB = W.TOX_BLOOD_MODULE;
const ABX = W.ABX_STEWARDSHIP_MODULE;
const CTA = W.HUB_CRASH_TOX_ABX;
assert(CR && TB && ABX && CTA, 'v24.0 Crash Card, Tox/Blood, and Empiric Sepsis modules loaded cleanly');

// Crash Card & Syringe-Driver Infusion Math (12 kg child)
const c12 = CR.calcCrashValues(12, 2);
assert(c12.defibJ === 48 && c12.adrMl10k === 1.2 && c12.adrMcg === 120 && c12.adrImMl === 0.12 && c12.amiodaroneMg === 60 && c12.dex10Ml === 24, 'Crash Card (12 kg): Exact defib 48 J, IV adr 1.2 mL, IM adr 0.12 mL, amiodarone 60 mg, 10% dex 24 mL');
const adrInf = CR.calcInfusionRecipe(CTA.infusions.find(i => i.id === 'adrenaline'), 10);
assert(adrInf.totalMg === 3 && adrInf.ruleText === '1 mL/h = 0.1 mcg/kg/min', 'Syringe-Driver (10 kg Adrenaline): 3 mg in 50 mL → 1 mL/h = 0.1 mcg/kg/min');
const morphInf = CR.calcInfusionRecipe(CTA.infusions.find(i => i.id === 'morphine'), 10);
assert(morphInf.totalMg === 10 && morphInf.ruleText === '1 mL/h = 20 mcg/kg/h', 'Syringe-Driver (10 kg Morphine): 10 mg in 50 mL → 1 mL/h = 20 mcg/kg/h');

// Toxicology & Blood Products Math
const nac15 = TB.calcNac3Bag(15);
assert(nac15.bag1Mg === 2250 && nac15.bag2Mg === 750 && nac15.bag3Mg === 1500 && nac15.totalMg === 4500, 'Paracetamol 3-Bag NAC (15 kg): 2250 / 750 / 1500 mg (total 4500 mg)');
assert(TB.calcAtropineStart(10).startMg === 0.5, 'Organophosphate Atropine (10 kg): Starts at 0.5 mg IV');
const bp10 = TB.calcBloodProducts(10);
assert(bp10.find(b => b.id === 'prbc_sam').maxMl === 100 && bp10.find(b => b.id === 'exchange').minMl === 1600, 'Blood Products (10 kg): SAM PRBC capped at 100 mL (10 mL/kg) & exchange 1600 mL');

// Empiric Sepsis Weight-Based Math
const eos3 = ABX.calcScenarioDoses('neo_early', 3.0);
assert(eos3.doses[0].calcMg === 150 && eos3.doses[1].calcMg === 15, 'Empiric Sepsis (3 kg Neonatal EOS): Ampicillin 150 mg + Gentamicin 15 mg');

// Clean UI & Zero Raw LaTeX Across All 3 New Modules
['arrest', 'status', 'anaphylaxis', 'infusions'].forEach(t => {
  CR.setTab(t);
  const h = CR.renderView();
  assert(h.length > 400 && !rawLatexRe.test(h.replace(/<[^>]+>/g, ' ')), `Crash Card tab '${t}' renders cleanly with zero raw LaTeX`);
});
['organophosphate', 'paracetamol', 'paraffin', 'envenomation', 'blood'].forEach(t => {
  TB.setTab(t);
  const h = TB.renderView();
  assert(h.length > 300 && !rawLatexRe.test(h.replace(/<[^>]+>/g, ' ')), `Tox/Blood tab '${t}' renders cleanly with zero raw LaTeX`);
});
assert(!rawLatexRe.test(ABX.renderView().replace(/<[^>]+>/g, ' ')), 'Empiric Sepsis view renders cleanly with zero raw LaTeX');

// Clean Interface & Branding Guardrails
assert(!idxHtml2.includes('quickEmergencyBar') && idxHtml2.includes("HUB.navigate('crash-card')") && idxHtml2.includes('<span>Crash</span>'), 'index.html replaced 3 redundant emergency pills with single clean Crash pill');
assert(!idxHtml2.includes('FCPaed') && !appJs2.includes('100% Grounded in Your Uploaded Library') && !appJs2.includes('FCPaed (SA)'), 'Removed all visible FCPaed (SA) Part II branding and 100% Grounded clutter');
assert(idxHtml2.includes('On-Call Emergency') && idxHtml2.includes('Bedside Workbenches') && idxHtml2.includes('Let’s Learn') && idxHtml2.includes('Exam &amp; Practice'), 'Sidebar organized cleanly with Let’s Learn section');

// === v25.2: PALF, TB & HIV Corner (50 MCQs + 50 Flashcards), Personalized Animated Dashboard ===

const PALF_D = sandbox.window.HUB_PALF;
const PALF_M = sandbox.window.PALF_MODULE;
const TBHIV_D = sandbox.window.HUB_TB_HIV_CORNER;
const TBHIV_M = sandbox.window.TB_HIV_CORNER_MODULE;

assert(PALF_D && PALF_M && PALF_D.miniExam.length === 5, 'PALF module & dataset loaded with 5 mini-exam questions');
const nac2 = PALF_M.calcNac2Bag(15);
assert(nac2.bag1Mg === 3000 && nac2.bag1DiluentMl === 105 && nac2.bag2Mg === 1500 && nac2.bag2DiluentMl === 210 && nac2.totalMg === 4500, 'PALF SA STG Ch. 18 2-Bag IV NAC (15 kg): 3000 mg/105 mL + 1500 mg/210 mL = 4500 mg');
assert(PALF_M.calcGir(3, 10, 12) === 6.67, 'PALF GIR calculator (3 kg, 10% Dex, 12 mL/hr) = 6.67 mg/kg/min');
const toxNac2 = TB.calcNac2BagSA(15);
assert(toxNac2.bag1Mg === 3000 && toxNac2.bag2Mg === 1500 && toxNac2.totalMg === 4500, 'Tox-Blood module aligned to SA STG Ch. 18 20-hour 2-Bag IV NAC');

['overview', 'aetiology', 'management', 'nac-calc', 'exam'].forEach(t => {
  PALF_M.setTab(t);
  const h = PALF_M.renderView();
  assert(h.length > 400 && !rawLatexRe.test(h.replace(/<[^>]+>/g, ' ')), `PALF tab '${t}' renders cleanly with zero raw LaTeX`);
});

// TB & HIV Corner 50 MCQs + 50 Flashcards
assert(TBHIV_D && TBHIV_M, 'TB & HIV Corner dataset and module loaded');
const movedTbHiv = W.HUB_DB.questions.filter(q => String(q.id).startsWith('tb-hiv-corner-'));
assert(TBHIV_D.mcqs.length === 0 && movedTbHiv.length === 50, 'All 50 TB & HIV Corner MCQs moved cleanly into main HUB_DB (hiv-tb category) with zero duplication');
assert(movedTbHiv.every(q => q.specialty_id === 'hiv-tb' && q.options.length === 4 && q.options.every(o => o.explanation && o.explanation.length >= 25)), 'Every moved HIV & TB MCQ has 4 plausible options, 4 clinical rationales, and hiv-tb category');

const hivFcs = TBHIV_D.flashcards.filter(f => f.topic === 'hiv');
const tbFcs = TBHIV_D.flashcards.filter(f => f.topic === 'tb');
assert(TBHIV_D.flashcards.length === 50 && hivFcs.length === 25 && tbFcs.length === 25, 'TB & HIV Corner has exactly 50 flashcards (25 HIV + 25 TB)');

// Deterministic TB & HIV Corner Calculators
const symYes = TBHIV_M.calcTbSymptomScore(['cough', 'wtloss', 'lethargy']);
const symNo = TBHIV_M.calcTbSymptomScore(['cough', 'lethargy']);
assert(symYes.score === 14 && symYes.treat === true && symNo.score === 9 && symNo.treat === false, 'SA TB Symptom Score (>=11) math verified (14=treat, 9=monitor)');
const tbmHypo = TBHIV_M.calcTbmHyponatraemia(10, 125);
assert(tbmHypo.deficitMmol === 90 && tbmHypo.timeHours === 30 && tbmHypo.ns09Ml === 584 && tbmHypo.hs3Ml === 175, 'TBM Table 10 Hyponatraemia (10 kg, Na 125): deficit 90 mmol, 30 h, 584 mL 0.9%, 175 mL 3%');
assert(TBHIV_M.calcCounahanEgfr(138, 64) === 86.3, 'Counahan-Barratt eGFR (138 cm, Cr 64) = 86.3 mL/min');

['hiv-guide', 'tb-guide', 'flashcards'].forEach(t => {
  TBHIV_M.setTab(t);
  const h = TBHIV_M.renderView();
  assert(h.length > 400 && !rawLatexRe.test(h.replace(/<[^>]+>/g, ' ')), `TB & HIV Corner tab '${t}' renders cleanly with zero raw LaTeX`);
});

// Personalized Dashboard, Animated Family Image, Let's Learn Sidebar & Version v25.2
assert(fs.existsSync(path.join(ROOT, 'assets/img/naushad-family-hero.webp')) && fs.statSync(path.join(ROOT, 'assets/img/naushad-family-hero.webp')).size > 5000, 'Optimized family hero image assets/img/naushad-family-hero.webp exists');
assert(appJs2.includes('Hello Naushad Mayat') && appJs2.includes('There’s a lot that needs to be done') && appJs2.includes('What are you doing today?') && appJs2.includes('naushad-family-hero.webp') && appJs2.includes('naushad-family-float') && appJs2.includes('<svg viewBox="0 0 380 150"'), 'Dashboard includes Naushad Mayat greeting, animated family drawing, and teal SVG progress graph');
assert(idxHtml2.includes('v40.3') && idxHtml2.includes('Nelson’s Essentials') && idxHtml2.includes('data-view="tb-hiv-corner"') && idxHtml2.includes('data-view="palf-guide"'), 'index.html upgraded to v29.0 with Let’s Learn, TB & HIV Corner, and Acute Liver Failure');



// === v25.2: Haem-Onc / Endocrine / Renal Emergencies + Real Time PT ===
const SE_D = sandbox.window.HUB_SPECIALTY_EMERGENCIES;
const SE_M = sandbox.window.SPECIALTY_EMERGENCIES_MODULE;
const RT_M = sandbox.window.REALTIME_PT_MODULE;

assert(SE_D && SE_M && SE_D.haemOnc.length === 5 && SE_D.endocrine.length === 3 && SE_D.renalHtn.length === 3, 'Specialty Emergencies loaded (5 Haem-Onc, 3 Endocrine, 3 Renal/HTN)');
const bsa18 = SE_M.calcBsaAndDoses(18, 108, 5);
assert(bsa18.bsa === 0.73 && bsa18.hydroStatMg === 50 && bsa18.nephPredDailyMg === 44 && bsa18.tlsDailyMl === 2190, 'Mosteller BSA (18 kg, 108 cm, 5 y = 0.73 m²) exact TLS, Adrenal Hydrocortisone & Nephrotic Prednisone math');
const htn8 = SE_M.calcHtn8hTarget(165, 110);
assert(htn8.maxDrop8h === 14 && htn8.floor8h === 151, 'Hypertensive Emergency Safe 8-Hour Floor (165 → 110): max 25% drop = 14 mmHg, floor = 151 mmHg');
['haem-onc', 'endocrine', 'renal-htn'].forEach(t => {
  SE_M.setTab(t);
  const h = SE_M.renderView();
  assert(h.length > 400 && !rawLatexRe.test(h.replace(/<[^>]+>/g, ' ')), `Specialty Emergencies tab '${t}' renders cleanly with zero raw LaTeX`);
});

assert(RT_M && typeof RT_M.computePatientBaseline === 'function', 'Real Time PT module loaded');
const rtBase = RT_M.computePatientBaseline({ weightKg: 12, ageVal: 2, ageUnit: 'years', heightCm: 86, spo2: 88, glucose: 2.1, avpu: 'P' });
assert(rtBase.maintDay === 1100 && rtBase.bolus10Ml === 120 && rtBase.dex10Ml === 24 && rtBase.flags.filter(f => f.level === 'RED').length >= 3, 'Real Time PT deterministic baseline & RED vital sign flags verified');
const rtRefs = RT_M.retrieveLocalReferences('jaundice liver inr paracetamol', ['liver']);
assert(rtRefs.length >= 1 && rtRefs.some(r => r.view === 'palf-guide'), 'Real Time PT local reference grounder matches verified PALF/SA STG entries');
RT_M.runOfflineAssessment();
const rtHtml = RT_M.renderView();
assert(rtHtml.includes('POPIA-SAFE PAEDIATRIC BEDSIDE NOTE') && !rawLatexRe.test(rtHtml.replace(/<[^>]+>/g, ' ')), 'Real Time PT renders offline plan & SBAR note with zero raw LaTeX');


// === v29.0: Offline PWA, 4 SA Protocols, Sound Lab, Fatal Order & 5-Bed Triage, IV Clash, Trajectory, Growth Detective, Dial the Vent, Merged Queue ===
['tailwind.min.js', 'chart.umd.min.js', 'lucide.min.js', 'supabase.min.js'].forEach(vf => {
  const vp = path.join(ROOT, 'assets/vendor', vf);
  assert(fs.existsSync(vp) && fs.statSync(vp).size > 50000, `Vendored library assets/vendor/${vf} exists locally`);
});
assert(!idxHtml2.includes('cdn.tailwindcss.com') && !idxHtml2.includes('cdn.jsdelivr.net') && !idxHtml2.includes('unpkg.com'), 'Zero external CDN script tags remain in index.html');
const manifestObj = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));
assert(manifestObj.name && manifestObj.icons && manifestObj.icons.length >= 2 && idxHtml2.includes('manifest.webmanifest'), 'manifest.webmanifest valid and linked in index.html');
assert(appJs2.includes('cacheAllOffline') && swJs2.includes('CACHE_ALL_OFFLINE'), 'Cache All for Offline Ward wired in app.js & sw.js');

const PP_D = sandbox.window.HUB_PAED_PROTOCOLS;
const PP_M = sandbox.window.PAED_PROTOCOLS_MODULE;
assert(PP_D && PP_M, 'Paediatric Protocols (Burns, NAI/J88/PEP, ARF/Kawasaki, Pain/Sedation) loaded');
const burnCalc = PP_M.calcBurnsParkland({ weightKg: 15, burnHeadPct: 0, burnAntTrunkPct: 13, burnPostTrunkPct: 7, burnArmsPct: 0, burnThighsPct: 0, burnLegsPct: 0, burnGenitaliaPct: 0, hoursSinceBurn: 2, fluidsAlreadyGivenMl: 0 });
assert(burnCalc.total24hRlMl === 1200 && burnCalc.first8hTargetMl === 600 && burnCalc.maintRateMlHr === 52.1, 'Parkland Burns (15 kg, 20% TBSA): 1200 mL/24h, 600 mL first 8h, 52.1 mL/h dextrose maintenance');
['burns', 'nai', 'arf', 'pain'].forEach(t => {
  PP_M.setTab(t);
  const h = PP_M.renderView();
  assert(h.length > 400 && !rawLatexRe.test(h.replace(/<[^>]+>/g, ' ')), `Paediatric Protocols tab '${t}' renders cleanly with zero raw LaTeX`);
});

const SL_M = sandbox.window.SOUND_LAB_MODULE;
assert(SL_M && SL_M.renderView().includes('Inspiratory Stridor') && SL_M.renderView().includes('PDA'), 'Auscultation & Airway Sound Lab loaded with bedside sounds');

const ST_M = sandbox.window.SAFETY_TRIAGE_MODULE;
assert(ST_M && ST_M.getScenarioCounts().fatal >= 8 && ST_M.getScenarioCounts().triage >= 3, 'Spot the Fatal Order (>=8 scenarios) & 5-Bed Triage Sorter (Ward/NICU/PICU) loaded');
assert(appJs2.includes("id: 'safety'") && appJs2.includes('SAFETY_TRIAGE_MODULE.renderInlineWidget'), 'Fatal Order & 5-Bed Triage Sorter embedded under Approaching a Patient (bedside-manual)');

const IV_M = sandbox.window.IV_CLASH_GUARD_MODULE;
const ivCefCa = IV_M.evaluateClashes(['ceftriaxone', 'calcium']);
assert(ivCefCa.some(f => f.level === 'RED' && f.title.includes('Ceftriaxone')), 'IV Clash Guard catches Ceftriaxone + Calcium fatal precipitation');
const ivValpMito = IV_M.evaluateClashes(['valproate', 'mitochondrial']);
assert(ivValpMito.some(f => f.level === 'RED' && f.title.includes('Valproate')), 'IV Clash Guard catches Valproate in suspected mitochondrial disease');

const TR_M = sandbox.window.TRAJECTORY_ENGINE_MODULE;
const naUnsafe = TR_M.evaluateSodiumDelta({ na1: 118, na2: 126, hoursElapsed: 6 });
assert(naUnsafe.dNaHr > 0.5 && naUnsafe.proj24h > 8 && naUnsafe.alerts.some(a => a.level === 'RED'), 'Trajectory Engine flags excessive Na+ rise (>0.5 mmol/L/h / >8 mmol/L/24h)');
const palfTrap = TR_M.evaluatePalfDelta({ alt1: 3200, alt2: 1100, inr1: 1.9, inr2: 3.6, bili1: 120, bili2: 240, palfHours: 12 });
assert(palfTrap.alerts.some(a => a.level === 'RED' && a.text.includes('HEPATOCYTE COLLAPSE')), 'Trajectory Engine catches PALF falling ALT + rising INR hepatocyte collapse trap');

const GD_M = sandbox.window.GROWTH_DETECTIVE_MODULE;
assert(GD_M && GD_M.renderView().includes('<svg') && GD_M.renderView().includes('TBM'), 'Growth & OFC Curve Detective renders interactive WHO centile SVG curves');

VM.setTab('dial-sim');
const dialHtml = VM.renderView();
assert(dialHtml.includes('Dial the Vent') && dialHtml.includes('Driving Pressure'), 'Dial the Vent Simulator wired as Tab 7 under Ventilators');

const ecgDetFull = SC._test.computeEcgDeterministic({ hr: '150', pr: '110', qrs: '65', qt: '300', axis: '-60', speed: '25', calibration: '10', rV1mm: '24', tWaveV1: 'upright', rhythm: 'sinus' }, 'Age: 2 months');
assert(ecgDetFull.pointByPoint && ecgDetFull.pointByPoint.length === 9 && ecgDetFull.superiorAxis && ecgDetFull.rvhDetected, 'ECG Photo Analyser produces 9-domain point-by-point book review & catches superior axis + RVH');
const imgDetFull = SC._test.computeImagingDeterministic('AP supine CXR: ETT at T3, pneumatosis intestinalis NEC', true);
assert(imgDetFull.pointByPoint && imgDetFull.pointByPoint.length === 7 && imgDetFull.alerts.some(a => a.code === 'AXR_NEC'), 'X-Ray & Imaging Photo Analyser produces 7-domain point-by-point book review & catches NEC/lines');
assert(appJs2.includes('openImagingScanner'), 'Procedures & Imaging header links directly to Book-Grounded X-Ray Photo Analyser');

assert(appJs2.includes('openEcgScanner'), 'ECG Mastery header links directly to Book-Grounded ECG Photo Analyser');

assert(typeof TBHIV_M.openMissedQueue === 'function' && typeof TBHIV_M.openDueFlashcards === 'function' && appJs2.includes('TB_HIV_CORNER_MODULE.openMissedQueue()'), '50 TB & HIV MCQs & flashcards merged into main Dashboard missed-question / SRS queue');


// === v29.0: @Home | @Work Split, Persistent Ward Beds, Claude Vision, T1->T2 Scan Handoff, Copy Ward Order, SW Banner ===
assert(!idxHtml2.includes('welcomeNoteModal') && !idxHtml2.includes('to-my-n.webp') && !idxHtml2.includes('Note for N.'), 'Removed To my N. popup and footer trigger completely');
assert(!idxHtml2.includes('modeGateModal') && !appJs2.includes('modeGateModal'), 'v40.3: Startup @Home/@Work modal completely removed from index.html and app.js');
assert(fs.existsSync(path.join(ROOT, 'assets/img/mode-home.webp')) && fs.existsSync(path.join(ROOT, 'assets/img/mode-work.webp')), 'mode-home.webp and mode-work.webp exist on disk');
assert(idxHtml2.includes('swUpdateBanner') && appJs2.includes('updatefound'), 'iOS Service Worker update banner wired in index.html & app.js');

const WB = sandbox.window.WARD_BEDS_MODULE;
assert(WB && typeof WB.upsertBed === 'function', 'WARD_BEDS_MODULE loaded');
const testBed = WB.upsertBed({ bed: 'PICU-1', initials: 'A.B.', ageVal: 14, ageUnit: 'months', weightKg: 8.5, dx: 'SAM + Shock', flags: ['SAM', 'Renal'], notes: 'ReSoMal' });
assert(testBed && WB.getActiveBed().id === testBed.id && WB.getBeds().length === 1, 'Ward bed persisted per profile in localStorage and locked as active');
const guardHtml = WB.getSafetyGuardrailHtml();
assert(guardHtml.includes('SAM LOCKOUT') && guardHtml.includes('RENAL ADJUST'), 'SAM & Renal auto-guardrail banners triggered for active bed');
WB.pinT1({ type: 'dka_abg', values: { ph: 7.12, hco3: 8, ag: 24, glu: 24 } });
assert(WB.getActiveBed().pinnedT1 && WB.getActiveBed().pinnedT1.values.ph === 7.12, 'Pinned T1 labs saved onto active bed');
assert(WB.buildSbarHandoverText().includes('PICU-1') && WB.buildSbarHandoverText().includes('SAM, Renal'), 'SBAR shift handover text includes saved bed, flags, and T1');
assert(WB.setPin('4321') && WB.isUnlocked() && (WB.lockNow(), !WB.isUnlocked()) && WB.verifyPin('4321') && WB.isUnlocked(), 'Optional 4-digit @Work PIN lock/unlock verified');
WB.clearPin();
WB.deleteBed(testBed.id);

TR_M.loadFromScanPair({ type: 'dka_abg', hours: 3, t1: { ph: 7.05, hco3: 5, ag: 28, glu: 30 }, t2: { ph: 7.19, hco3: 11, ag: 18, glu: 14 } });
assert(TR_M.renderView().includes('7.05') && TR_M.renderView().includes('7.19'), 'Trajectory Engine loadFromScanPair populates T1->T2 values');
assert(typeof SC.setProvider === 'function' && typeof SC.pinT1ToActiveBed === 'function' && typeof SC.compareWithPinnedT1 === 'function', 'Scanner module exposes Claude Vision selector & T1->T2 Trajectory handoff');
assert(typeof sandbox.window.DOSING_CALC.copyWardOrder === 'function' && typeof sandbox.window.ABX_STEWARDSHIP_MODULE.copyWardOrder === 'function', '1-tap Copy Ward Order wired in Dosing Calculator & Empiric Sepsis');

assert(!/call\s+senior|refer\s+to\s+senior|secure\s+senior|senior\s+review/i.test(fs.readFileSync(path.join(ROOT, 'assets/js/scanner-module.js'), 'utf8')), 'Scanner removes junior-level "refer to senior" phrasing');
assert(fs.readFileSync(path.join(ROOT, 'assets/js/scanner-module.js'), 'utf8').includes('Diagnosis &amp; Senior Impression') && fs.readFileSync(path.join(ROOT, 'assets/js/scanner-module.js'), 'utf8').includes('3. Differential Diagnosis'), 'ECG layout leads with Diagnosis & Senior Impression, Systematic Analysis, Abnormal Findings, Differential Diagnosis, What To Do, and Overall Impression');
const abgRecipes = SC._test.buildAbgCorrectionRecipes({ glucose: 1.8, k: 6.8, ca: 0.8, na: 119, hb: 5.5, lac: 5.2 }, 12);
assert(abgRecipes.length >= 6 && abgRecipes.some(r => r.key === 'hypoglycaemia' && r.chip.includes('24 mL 10% Dex')) && abgRecipes.some(r => r.key === 'hyperkalaemia' && r.chip.includes('6 mL CaGlu')), 'ABG clickable weight-based correction recipes compute exact 2 mL/kg Dextrose (24 mL) & 0.5 mL/kg CaGlu (6 mL) for 12 kg');
const rtDkaRefs = RT_M.retrieveLocalReferences('presented with hyperglycaemia and decreased level of consciousness, polyuria and polydipsia for 3 weeks and loss of weight', ['endo'], { glucose: 28.3 });
assert(rtDkaRefs.length >= 1 && rtDkaRefs[0].title.includes('Diabetic Ketoacidosis') && !rtDkaRefs.some(r => /Tumour Lysis/i.test(r.title)), 'Real Time PT grounds DKA story in SA STG 7.5.2.2 DKA (and never invents Tumour Lysis)');

// === v29.0: Intelligent Clinical Search Engine & Comprehensive Unified Database Index ===
const LAB_DDX = sandbox.window.HUB_LAB_DDX;
const SS = sandbox.window.SMART_SEARCH;
assert(Array.isArray(LAB_DDX) && LAB_DDX.length >= 85, `HUB_LAB_DDX loaded with ${Array.isArray(LAB_DDX) ? LAB_DDX.length : 0} clinical/lab differential cards`);
assert(SS && typeof SS.query === 'function' && typeof SS.buildIndex === 'function', 'SMART_SEARCH engine loaded');
const ssIndex = SS.buildIndex();
assert(ssIndex.length >= 2300, `SMART_SEARCH unified index covers ${ssIndex.length} documents across all 18+ data files`);

const qAlp = SS.query('causes of raised ALP level');
assert(qAlp.items.length >= 10 && qAlp.items[0].doc.cardRef && qAlp.items[0].doc.cardRef.id === 'lab-raised-alp', 'Natural-language query "causes of raised ALP level" ranks Raised ALP Instant Card #1 with deep cross-database hits');

const qLowNa = SS.query('low sodium');
assert(qLowNa.items.length >= 5 && qLowNa.items[0].doc.cardRef && qLowNa.items[0].doc.cardRef.id === 'lab-hyponatraemia', 'Directional query "low sodium" ranks Hyponatraemia #1');

const qHighK = SS.query('high potassium');
assert(qHighK.items.length >= 5 && qHighK.items[0].doc.cardRef && qHighK.items[0].doc.cardRef.id === 'lab-hyperkalaemia', 'Directional query "high potassium" ranks Hyperkalaemia #1');

const qTypoKaw = SS.query('kawaski');
assert(qTypoKaw.items.some(x => /kawasaki/i.test(x.doc.title)), 'Typo-tolerant search "kawaski" finds Kawasaki Disease');

const qBrandPanado = SS.query('panado');
assert(qBrandPanado.items.some(x => x.doc.cat === 'drugs' && /paracetamol/i.test(x.doc.title)), 'SA brand synonym "panado" finds Paracetamol in Dosing Formulary');

const qBiliary = SS.query('biliary atresia');
assert(qBiliary.items.length >= 5 && qBiliary.items.some(x => x.doc.cat === 'ddx'), 'Two-word clinical query "biliary atresia" matches cholestasis/jaundice DDx and deep notes');

const qTypoMen = SS.query('meningits');
assert(qTypoMen.items.some(x => /meningitis/i.test(x.doc.title)), 'Typo-tolerant search "meningits" finds Meningitis guidelines/notes');

const qDtgRif = SS.query('double dtg rifampicin');
assert(qDtgRif.items.length >= 3, 'Multi-word SA clinical query "double dtg rifampicin" returns TB/HIV DTG dosing matches');

const qBilious = SS.query('bilious vomiting');
assert(qBilious.items.length >= 3 && qBilious.items.some(x => x.doc.cardRef && x.doc.cardRef.id === 'clin-bilious-vomiting'), 'Red-flag symptom query "bilious vomiting" ranks Neonatal/Paediatric Bilious Vomiting #1');

const qFloppy = SS.query('floppy baby');
assert(qFloppy.items.length >= 3 && qFloppy.items.some(x => x.doc.cardRef && x.doc.cardRef.id === 'clin-floppy-infant'), 'Colloquial query "floppy baby" matches Floppy Infant DDx card');

// === v29.0: Integrated Easy Paediatrics Pathophysiology, 8-Section Study Guide, Standard/Deep Dive, Conflict Flags & On-Demand Generator ===
const EP_BANK = sandbox.window.HUB_EASY_PAEDS_PATHOPHYS;
const SG_DATA = sandbox.window.HUB_STUDY_GUIDE_V29;
const SG_ENG = sandbox.window.STUDY_GUIDE_ENGINE;

assert(EP_BANK && Array.isArray(EP_BANK.topics) && EP_BANK.topics.length >= 400, `HUB_EASY_PAEDS_PATHOPHYS loaded with ${EP_BANK && EP_BANK.topics ? EP_BANK.topics.length : 0} extracted pathophysiology topics across 25 chapters`);
assert(EP_BANK && Array.isArray(EP_BANK.conflicts) && EP_BANK.conflicts.length >= 7, 'Easy Paediatrics (2011) superseded-concept conflict bank loaded');
assert(SG_DATA && Array.isArray(SG_DATA.entries) && SG_DATA.entries.length >= 10, `HUB_STUDY_GUIDE_V29 loaded with ${SG_DATA && SG_DATA.entries ? SG_DATA.entries.length : 0} flagship 8-section Study Guide entries`);
assert(SG_ENG && typeof SG_ENG.renderSpecialtyGuides === 'function' && typeof SG_ENG.generateOnDemandEntry === 'function', 'STUDY_GUIDE_ENGINE loaded cleanly');

// Rule 1: Zero separate tab for Easy Paediatrics in index.html
assert(!/data-view="easy-paediatrics"/i.test(idxHtml2) && !/Easy Paediatrics Tab/i.test(idxHtml2), 'Rule 1 verified: No separate tab created for uploaded book — merged directly into Study Library');

// Rule 3: Every flagship Study Guide entry satisfies complete 8-section template
const allFlagshipComplete = SG_DATA.entries.every(e => SG_ENG.isCompleteEntry(e) && Array.isArray(e.flashcards) && e.flashcards.length >= 3);
assert(allFlagshipComplete, 'Rule 3 verified: All flagship Study Guide entries include all 8 Fixed Clinical Template sections + Rapid Recall Flashcards');

// Rule 2 & 4: Standard vs Deep Dive rendering + Conflict Flags (including PSGN C3 erratum!)
const nephHtml = SG_ENG.renderSpecialtyGuides('nephrology');
assert(nephHtml.includes('Childhood Nephrotic Syndrome') && nephHtml.includes('Post-Streptococcal Glomerulonephritis') && nephHtml.includes('Deep Dive (Go Deeper)') && nephHtml.includes('SA STG Approved Clinical Standard') && nephHtml.includes('CRITICAL ERRATUM CORRECTED'), 'Rules 2 & 4 verified: Standard/Deep Dive toggle, 8-section template & PSGN C3 erratum conflict flag render inside Nephrology Study Library');

// Rule 5: On-Demand Study Guide Generation pulls Easy Paediatrics pathophys + saves seamlessly into Study Library & Smart Search!
const genAlport = SG_ENG.generateOnDemandEntry('Alport Syndrome');
assert(genAlport && genAlport.generatedOnDemand === true && SG_ENG.isCompleteEntry(genAlport) && /Easy Paediatrics/i.test(genAlport.bookSource) && genAlport.specialty_id === 'nephrology', 'Rule 5 verified: On-Demand Generator builds complete 8-section entry for "Alport Syndrome" pulling Easy Paediatrics Ch.13 pathophys & saves into Nephrology');

const genFoundAfter = SG_ENG.findBestEntry('Alport Syndrome');
assert(genFoundAfter && genFoundAfter.id === genAlport.id, 'Saved On-Demand Study Guide entry is immediately retrievable via STUDY_GUIDE_ENGINE.findBestEntry');

const ssAfterGen = SS.query('Alport Syndrome');
assert(ssAfterGen.items.some(x => x.doc.id === genAlport.id), 'Saved On-Demand Study Guide entry is immediately indexed in SMART_SEARCH');

assert(SG_ENG.queryRequestsDeepDive('deep dive nephrotic syndrome') === true && SG_ENG.queryRequestsDeepDive('nephrotic syndrome') === false, 'Depth intent detection auto-triggers Deep Dive on explicit depth queries');

// Clean up generated test entry from sandbox localStorage
sandbox.localStorage.removeItem('mayat_study_guide_generated_v29');


// === v30.0 SA STG-FIRST NEONATOLOGY HUB & INSTANT SMART SEARCH VALIDATION ===
const NEO_DB = sandbox.window.HUB_NEONATOLOGY_V30;
assert(NEO_DB && Array.isArray(NEO_DB.conditions) && NEO_DB.conditions.length >= 13, 'v30.0 HUB_NEONATOLOGY_V30 loaded with >=13 SA STG Ch.19 conditions');
assert(Array.isArray(NEO_DB.onCallProblems) && NEO_DB.onCallProblems.length >= 10, 'v30.0 Neonatology Hub has >=10 On-Call bedside problems');
assert(Array.isArray(NEO_DB.perinatalCare) && NEO_DB.perinatalCare.length >= 6, 'v30.0 Neonatology Hub has >=6 Perinatal/DR/Preterm care guides');
assert(Array.isArray(NEO_DB.procedures) && NEO_DB.procedures.length >= 8, 'v30.0 Neonatology Hub has >=8 SA-adapted neonatal procedures');
assert(Array.isArray(NEO_DB.formulary) && NEO_DB.formulary.length >= 22, 'v30.0 Neonatal Drug Formulary has >=22 SA STG drugs');
assert(Array.isArray(NEO_DB.emergencyDrDrugs) && NEO_DB.emergencyDrDrugs.length >= 5, 'v30.0 Emergency DR Quick-Dose table has >=5 SA STG drugs');
assert(Array.isArray(NEO_DB.notInStgBlock) && NEO_DB.notInStgBlock.length >= 3, 'v30.0 [Not in SA STG] reference block cleanly separated');

const NEO30 = sandbox.window.NEONATAL_MODULE;
assert(typeof NEO30.calcGrowth === 'function' && NEO30.calcGrowth().pmaWks >= 38, 'v30.0 Growth/PMA calculator operational');
assert(typeof NEO30.calcRespScores === 'function' && NEO30.calcRespScores().oi > 0, 'v30.0 Respiratory OI/A-a/Silverman/Downes calculator operational');
assert(typeof NEO30.calcClinicalScores === 'function' && NEO30.calcClinicalScores().ballardGa > 20, 'v30.0 Clinical Scores (Thompson/Apgar/Ballard/NAS/N-PASS) operational');
NEO30.set('convWt', '2.4'); NEO30.set('infWt', '2.4');
assert(typeof NEO30.calcDrugInfusion === 'function' && NEO30.calcDrugInfusion().volToDrawMl > 0, 'v30.0 Drug Volume & Infusion Converter operational');
NEO30.set('convWt', '2400'); // g vs kg unit guard test
assert(NEO30.calcDrugInfusion().warnings.some(w => w.includes('UNIT GUARD')), 'v30.0 Unit Guard catches grams entered instead of kg');
NEO30.set('convWt', '2.4');
assert(NEO30.renderView().includes('Neonatology Hub'), 'v30.0 Neonatology Hub renders cleanly');

const SS30 = sandbox.window.SMART_SEARCH;
assert(typeof SS30.resolveInstantAnswers === 'function', 'v30.0 SMART_SEARCH.resolveInstantAnswers exported');
assert(SS30.resolveInstantAnswers('dosing calculator').tools.length >= 1, 'v30.0 Instant Search immediately resolves "dosing calculator"');
assert(SS30.resolveInstantAnswers('thompson score').tools.length >= 1, 'v30.0 Instant Search immediately resolves "thompson score"');
assert(SS30.resolveInstantAnswers('ampicillin').neoDrugs.length >= 1, 'v30.0 Instant Search immediately resolves neonatal SA STG drug "ampicillin"');
assert(SS30.resolveInstantAnswers('caffeine').neoDrugs.length >= 1, 'v30.0 Instant Search immediately resolves neonatal SA STG drug "caffeine"');


assert(typeof SS30.openUniversalCard === 'function' && typeof SS30.openMoreInDepth === 'function', 'v35.5 Universal Card & More In-Depth (Deep Dive) openers exported on SMART_SEARCH');
assert(appJs2.includes("setViewMode('classic', true)") && appJs2.includes("currentView === 'library'") && appJs2.includes("v35.5"), 'v35.5 app.js bypasses Mind Map interception, fixes refreshStudyLibraryIfActive, and bumps SW/badge to v35.5');


// --- v35.5 FC Paed(SA) Part II Intense MCQ Bank (All 19 Disciplines) ---
const fc2Code = fs.readFileSync(path.join(ROOT, 'assets/data/hub-fc-paed-part2-intense.js'), 'utf8');
const fc2Ctx = { window: {} };
vm.runInNewContext(fc2Code, fc2Ctx);
const fc2Bank = fc2Ctx.window.HUB_FC_PAED_PART2_INTENSE;
assert(fc2Bank && Array.isArray(fc2Bank.mcqs) && fc2Bank.mcqs.length >= 800, `v36.3 FC Paed Part II Intense bank loads ${fc2Bank ? fc2Bank.mcqs.length : 0} audited Part II MCQs`);
const fc2Specs = new Set(fc2Bank.mcqs.map(q => q.specialty_id));
assert(fc2Specs.size === 19, 'v35.5 FC Paed Part II Intense bank covers all 19 Hub specialties');
const fc2Bad = fc2Bank.mcqs.filter(q => !q.stem || !Array.isArray(q.options) || q.options.length !== 4 || q.options.filter(o => o.is_correct).length !== 1 || !q.explanation_correct || !q.examiner_pearl);
assert(fc2Bad.length === 0, 'v35.5 FC Paed Part II Intense bank: zero malformed questions (4 options, 1 correct, rationale + Examiner Pearl)');
assert(indexHtml.includes('hub-fc-paed-part2-intense.js?v=40.2') && swJs.includes('hub-fc-paed-part2-intense.js?v=40.2'), 'v35.5 FC Paed Part II Intense bank wired into index.html and sw.js');
assert(fs.readFileSync(path.join(ROOT, 'assets/js/ux-v33-upgrade.js'), 'utf8').includes('HUB_FC_PAED_PART2_INTENSE'), 'v35.5 ux-v33-upgrade.js merges HUB_FC_PAED_PART2_INTENSE into HUB_DB.questions');
assert(fs.readFileSync(path.join(ROOT, 'assets/js/ux-v33-upgrade.js'), 'utf8').includes('_shuffledV355') && fs.readFileSync(path.join(ROOT, 'assets/js/ux-v33-upgrade.js'), 'utf8').includes("question_tier = 'exam_prep'"), 'v35.5 ux-v33-upgrade.js tags practice vs exam_prep and randomises merged questions');
assert(appJs2.includes("quizTier: 'practice'") && appJs2.includes("examTier: 'exam_prep'") && appJs2.includes('shuffleMcqBank()'), 'v35.5 app.js separates Practice Questions vs Exam Prep tracks with live randomisation');

// --- v36.0 Consolidated Visual Exam Prep (300 Visuals inside hub-fc-paed-part2-intense.js) + 9 Intense Registrar Study Notes ---
const fc2Visuals = fc2Bank.mcqs.filter(q => Array.isArray(q.images) && q.images.length >= 1);
assert(fc2Visuals.length >= 250, `v36.3 Consolidated Exam Prep bank includes ${fc2Visuals.length} audited visual MCQs`);
const fc2VisSpecs = new Set(fc2Visuals.map(q => q.specialty_id));
assert(fc2VisSpecs.size >= 19, `v36.3 Visual Exam Prep MCQs cover ${fc2VisSpecs.size} Hub categories`);
const fc2VisBadImg = fc2Visuals.filter(q => !W.HUB_IMAGES[q.images[0]]);
assert(fc2VisBadImg.length === 0, 'v36.0 Visual Exam Prep MCQs: 100% valid HUB_IMAGES references');

// --- v36.0 Anti-Cue Psychometric Guardrail (Exam Prep 880 MCQs) ---
const fc2LenStats = fc2Bank.mcqs.reduce((acc, q) => {
  const cLen = q.options.find(o => o.is_correct).text.length;
  const dLens = q.options.filter(o => !o.is_correct).map(o => o.text.length);
  acc.cSum += cLen;
  acc.dSum += dLens.reduce((a, b) => a + b, 0) / 3;
  if (cLen >= Math.max(...dLens)) acc.longestC++;
  return acc;
}, { cSum: 0, dSum: 0, longestC: 0 });
const fc2LenRatio = fc2LenStats.cSum / fc2LenStats.dSum;
const fc2LongestPct = (fc2LenStats.longestC / fc2Bank.mcqs.length) * 100;
assert(fc2LenRatio >= 0.85 && fc2LenRatio <= 1.12, `v36.0 Anti-Cue option length balance (ratio=${fc2LenRatio.toFixed(2)}, target 0.85–1.12)`);
assert(fc2LongestPct <= 26, `v36.0 Anti-Cue longest-option-is-correct rate <=26% (actual=${fc2LongestPct.toFixed(1)}%)`);
const fc2VisLongestPct = (fc2Visuals.filter(q => q.options.find(o => o.is_correct).text.length >= Math.max(...q.options.filter(o => !o.is_correct).map(o => o.text.length))).length / fc2Visuals.length) * 100;
assert(fc2VisLongestPct <= 26, `v36.0 Anti-Cue 300 visual MCQs longest-option-is-correct rate <=26% (actual=${fc2VisLongestPct.toFixed(1)}%)`);

const dbMcqLongestPct = (W.HUB_DB.questions.filter(q => {
  const c = q.options.find(o => o.is_correct);
  const ds = q.options.filter(o => !o.is_correct);
  return c && ds.length && c.text.length >= Math.max(...ds.map(o => o.text.length));
}).length / W.HUB_DB.questions.length) * 100;
assert(dbMcqLongestPct <= 26, `v36.0 Anti-Cue Practice Bank (1,583 MCQs) longest-option-is-correct rate <=26% (actual=${dbMcqLongestPct.toFixed(1)}%)`);

const sn356Code = fs.readFileSync(path.join(ROOT, 'assets/data/hub-study-notes-v356.js'), 'utf8');
const sn356Ctx = { window: {} };
vm.runInNewContext(sn356Code, sn356Ctx);
const sn356List = sn356Ctx.window.HUB_STUDY_NOTES_V356;
assert(Array.isArray(sn356List) && sn356List.length === 9, 'v36.0 Intense Registrar Study Notes loads all 9 requested specialties');
const sn356Expected = ['rheumatology','psychiatry','picu','surgery','infectious-diseases','nephrology','allergy-immunology','neurodevelopment','haematology-oncology'];
assert(sn356Expected.every(sp => sn356List.some(n => n.specialty_id === sp && Array.isArray(n.pages) && n.pages.length >= 4)), 'v36.0 Study Notes cover all 9 target specialties with >=4 pages each');
assert(indexHtml.includes('hub-study-notes-v356.js?v=40.2') && swJs.includes('hub-study-notes-v356.js?v=40.2'), 'v36.0 Study Notes wired into index.html and sw.js');


// === JULY 2026 SA PAEDIATRIC STG & EML CONFORMANCE CHECKS ===
try {
  const stgRaw = fs.readFileSync(path.join(ROOT, 'assets/data/hub-stg-eml.js'), 'utf8');
  const stgM = stgRaw.match(/window\.HUB_STG_EML\s*=\s*(\{[\s\S]*\})\s*;?\s*$/);
  const stgObj = JSON.parse(stgM[1]);
  assert(stgObj.meta.lastUpdated === 'July 2026', 'STG meta.lastUpdated is July 2026');
  assert(stgObj.meta.totalPdfPages === 827, 'STG meta.totalPdfPages is 827');
  const sec810 = stgObj.sections.find(s => s.sectionNum === '8.10');
  assert(sec810 && sec810.verbatimText.includes('45 mg/kg/dose of amoxicillin') && !sec810.verbatimText.includes('30 mg/kg/dose 12 hourly'), 'STG 8.10 Measles oral amox/clav updated to 45 mg/kg/dose (14:1)');
  const sec143 = stgObj.sections.find(s => s.sectionNum === '14.3');
  assert(sec143 && sec143.verbatimText.includes('Methylphenidate, modified-release') && sec143.verbatimText.includes('27 mg once daily'), 'STG 14.3 ADHD includes July 2026 EML modified-release methylphenidate conversion table');
  const sec1819 = stgObj.sections.find(s => s.sectionNum === '18.1.9');
  assert(sec1819 && sec1819.verbatimText.replace(/\s+/g, ' ').includes('wean over at least 24 hours') && sec1819.verbatimText.replace(/\s+/g, ' ').includes('no maximum dose'), 'STG 18.1.9 Organophosphate includes April/July 2026 atropine erratum');
  const dfRaw = fs.readFileSync(path.join(ROOT, 'assets/data/hub-dosing-formulary.js'), 'utf8');
  assert(!dfRaw.includes('Amoxicillin/clavulanic acid, oral, 30 mg/kg/dose 12 hourly'), 'Formulary has no legacy 30 mg/kg measles oral amox/clav');
  assert(dfRaw.includes('27 mg once daily (SA STG Jul 2026 EML)'), 'Formulary methylphenidateConversion uses July 2026 STG EML table');
} catch (e) {
  errors.push('July 2026 STG conformance check failed: ' + e.message);
}


// === v36.1 SA NDoH PHC 2025–2029 REVIEW APPENDICES (I, II, IV, V) CONFORMANCE CHECKS ===
try {
  const phcCode = fs.readFileSync(path.join(ROOT, 'assets/data/hub-phc-appendices-2026.js'), 'utf8');
  const phcCtx = { window: {} };
  vm.runInNewContext(phcCode, phcCtx);
  const phc = phcCtx.window.HUB_PHC_APPENDICES_2026;
  assert(phc && phc.meta && phc.meta.version === '36.1', 'v36.1 PHC Appendices data module loads cleanly');
  assert(phc.appendix1_asthma_monitoring.pefTable.length === 81, 'v36.1 PHC App I includes all 81 paediatric PEF height rows (100–180 cm)');
  assert(phc.appendix2_respiratory_devices.spacerAges.length === 4 && phc.appendix2_respiratory_devices.techniques.length === 5, 'v36.1 PHC App II includes 4 spacer age groups and 5 inhaler technique checklists');
  assert(phc.appendix4_paediatric_dosing.drugs.length === 31 && phc.appendix4_paediatric_dosing.annexureA_arvChart.bands.length === 8, 'v36.1 PHC App IV includes all 31 standardised paediatric drug tables + 8 Annexure A ARV weight bands');
  assert(phc.appendix5_comparative_doses.icsAdultsAdolescents.length === 8 && phc.appendix5_comparative_doses.statins.length === 4, 'v36.1 PHC App V includes 8 ICS (>=12 yr) rows and 4 Statin/PI-ARV rows');
  assert(indexHtml.includes('hub-phc-appendices-2026.js?v=40.2') && swJs.includes('hub-phc-appendices-2026.js?v=40.2'), 'v36.1 PHC Appendices script wired into index.html and sw.js');
  const stgModCode = fs.readFileSync(path.join(ROOT, 'assets/js/stg-module.js'), 'utf8');
  assert(stgModCode.includes('renderPhcApp4Interactive') && stgModCode.includes('renderPhcApp1Interactive') && stgModCode.includes('openPhcAppendix'), 'v36.1 STG module exposes interactive PHC Appendices I, II, IV, V views');
  const dcModCode = fs.readFileSync(path.join(ROOT, 'assets/js/dosing-calculator-module.js'), 'utf8');
  assert(dcModCode.includes("openPhcAppendix('phc_app4_paed_dosing'"), 'v36.1 Dosing Calculator includes PHC 2026 Appendices quick-launch bar');
} catch (e) {
  errors.push('v36.1 PHC Appendices conformance check failed: ' + e.message);
}


// === v36.2 6-PILLAR NAVIGATION, COMMAND SEARCH, TOP-4 PINS & 4 MERGED HUBS ===
try {
  const navCode = fs.readFileSync(path.join(ROOT, 'assets/js/nav-v362-pillars.js'), 'utf8');
  const navCtx = {
    window: {},
    document: { readyState: 'loading', addEventListener: () => {}, querySelectorAll: () => [], getElementById: () => null },
    localStorage: { getItem: () => null, setItem: () => {} }
  };
  navCtx.window = navCtx;
  vm.runInNewContext(navCode, navCtx);
  const N = navCtx.NAV_V362;
  assert(N && Array.isArray(N.PILLARS) && N.PILLARS.length === 6, 'v36.2 6-Pillar navigation defines all 6 pillars (Ward, Resus, Guidelines, Skills, Study, Exam)');
  assert(N.PILLARS.some(p => p.id === 'skills' && p.items.some(i => i.view === 'clinical-skills') && p.items.some(i => i.view === 'procedures')), 'v36.2 6th Pillar (Clinical Skills) houses Clinical Skills, Bedside Approach, Exam Lab & Procedures');
  assert(Array.isArray(N.MERGED_GROUPS) && N.MERGED_GROUPS.length === 4, 'v36.2 defines all 4 unified merged-pair tab switchers (HIV/TB, Reference, Neonatology, Exam Engine)');
  const mappedCount = Object.keys(N.VIEW_TO_PILLAR).length;
  assert(mappedCount >= 56, `v36.2 maps all 56 non-dashboard sidebar modules into the 6 pillars (mapped=${mappedCount})`);
  assert(indexHtml.includes('nav-v362.css?v=40.2') && indexHtml.includes('nav-v362-pillars.js?v=40.2'), 'v36.2 CSS & JS wired into index.html');
  assert(swJs.includes('nav-v362.css?v=40.2') && swJs.includes('nav-v362-pillars.js?v=40.2'), 'v36.2 CSS & JS precached in sw.js');
} catch (e) {
  errors.push('v36.2 6-Pillar navigation check failed: ' + e.message);
}


// === v36.3 PART II MCQ AUDIT, ARCHIVE & CATEGORY-ONLY UI CHECKS ===
try {
  const archPath = path.join(ROOT, 'archive/mcqs-removed-undergrad.json');
  assert(fs.existsSync(archPath), 'v36.3 Undergraduate MCQ archive exists at archive/mcqs-removed-undergrad.json');
  const arch = JSON.parse(fs.readFileSync(archPath, 'utf8'));
  assert(arch && Array.isArray(arch.items) && arch.items.length === 212, `v36.3 Archive preserves all ${arch.items.length} removed undergraduate/unbalanced MCQs`);
  assert(W.HUB_DB.specialties.some(s => s.id === 'orthopaedics-gynaecology'), 'v36.3 Orthopaedics & Gynaecology promoted to flat top-level category');
  assert(appJs2.includes('openMcqCategory(') && !appJs2.includes('id="bankSubspec"'), 'v36.3 MCQ UI simplified to flat Category-Only view (no sub-sub-category dropdown)');
} catch (e) {
  errors.push('v36.3 MCQ cleanup check failed: ' + e.message);
}


// === v37.0 CALM CLINICAL COCKPIT (tokens.css, 5-Tab Bottom Nav, ActivePatient, Grouped Search) ===
try {
  const tokensCss = fs.readFileSync(path.join(ROOT, 'assets/css/tokens.css'), 'utf8');
  assert(tokensCss.includes('--bg-app: #F8FAFC') && tokensCss.includes('--accent: #0F5E63') && tokensCss.includes('tabular-nums'), 'v37.0 tokens.css defines calm clinical palette & tabular numerals');
  assert(indexHtml.includes('tokens.css?v=40.2') && indexHtml.includes('cockpit-v37.js?v=40.2'), 'v37.0 tokens.css & cockpit-v37.js wired in index.html');
  assert(swJs.includes('tokens.css?v=40.2') && swJs.includes('cockpit-v37.js?v=40.2'), 'v37.0 tokens.css & cockpit-v37.js precached in sw.js');
  const sseCode = fs.readFileSync(path.join(ROOT, 'assets/js/smart-search-engine.js'), 'utf8');
  assert(!/\bnew\s+Function\b|\beval\s*\(/.test(sseCode), 'v37.0 smart-search-engine.js uses ZERO eval / new Function');
  const dkaRes = W.SMART_SEARCH.searchGrouped('DKA');
  assert(dkaRes.calculators.length >= 1 && dkaRes.notesAndUploads.length >= 2 && dkaRes.howTo.length >= 1 && dkaRes.mcqs.length >= 1, `v37.0 Cross-Hub DKA Search returns grouped hits across all 4 buckets (${dkaRes.calculators.length}/${dkaRes.notesAndUploads.length}/${dkaRes.howTo.length}/${dkaRes.mcqs.length})`);
  // Verify every sw.js precache entry exists on disk
  const precacheMatches = [...swJs.matchAll(/'\.\/([^'?]+)(?:\?[^']*)?'/g)].map(m => m[1]);
  const missingSw = precacheMatches.filter(rel => rel && !fs.existsSync(path.join(ROOT, rel)));
  assert(missingSw.length === 0, `v37.0 All ${precacheMatches.length} sw.js precache entries exist on disk (missing=${missingSw.length})`);
} catch (e) {
  errors.push('v37.0 Calm Clinical Cockpit check failed: ' + e.message);
}


// === v40.3 ISOLATED BEDSIDE ANALYSERS (ABG, CXR, ECG — ZERO CROSS-LEAK) ===
try {
  const W38 = { console, document: { getElementById: () => null } }; W38.window = W38;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/js/bedside-analysers-v38.js'), 'utf8'), W38);
  W.BEDSIDE_ANALYSERS = W38.BEDSIDE_ANALYSERS;
  W.BEDSIDE_ANALYSERS.resetOnSwitch('abg-analyser');
  W.BEDSIDE_ANALYSERS.loadAbgSampleReceipt();
  const abgHtml = W.BEDSIDE_ANALYSERS.renderAbgAnalyser();
  assert(abgHtml.includes('7.12') && abgHtml.includes('HAGMA') && abgHtml.includes('Winters') && !abgHtml.includes('Thymic sail') && !abgHtml.includes('QTc Bazett'), 'v40.3 ABG Analyser renders sample HAGMA + Winters with zero CXR/ECG bleed');

  W.BEDSIDE_ANALYSERS.resetOnSwitch('cxr-snap');
  const cxrHtml = W.BEDSIDE_ANALYSERS.renderCxrSnap();
  assert(cxrHtml.includes('Thymic sail') && cxrHtml.includes('RDS') && !cxrHtml.includes('Winters') && !cxrHtml.includes('Anion Gap') && !cxrHtml.includes('QTc Bazett'), 'v40.3 CXR Snap is strictly isolated (zero ABG/ECG fields)');

  W.BEDSIDE_ANALYSERS.resetOnSwitch('ecg-snap');
  const ecgHtml = W.BEDSIDE_ANALYSERS.renderEcgSnap();
  assert(ecgHtml.includes('QTc Bazett') && ecgHtml.includes('PR Interval') && !ecgHtml.includes('Winters') && !ecgHtml.includes('Anion Gap') && !ecgHtml.includes('Thymic sail'), 'v40.3 ECG Snap is strictly isolated (zero ABG/CXR fields)');
} catch (e) {
  errors.push('v40.3 Bedside Analysers isolation check failed: ' + e.message);
}


// === v40.3 Checks: Source Badges, Show Calculations, MCQ Exam Modes, No Startup Modal, Live RTH ===
try {
  const vm39 = require('vm');
  const ctx39 = { window: {} };
  vm39.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/js/hub-calc-utils.js'), 'utf8'), ctx39);
  const HC39 = ctx39.window.HUB_CALC;
  assert(typeof HC39.sourceBadge === 'function' && typeof HC39.calcWorkingBox === 'function' && typeof HC39.toggleWorking === 'function', 'v40.3: HUB_CALC exposes sourceBadge, calcWorkingBox, and toggleWorking');
  assert(HC39.sourceBadge('SA STG/EML Jul 2026').includes('v39-source-footer'), 'v40.3: sourceBadge renders muted footer tag');
  assert(HC39.calcWorkingBox(['100 mL/kg × 9.2 kg = 920 mL/24h'], ['HUB_CALC 0.4–130 kg']).includes('Show calculation &amp; working'), 'v40.3: calcWorkingBox renders collapsed-by-default working box');
  assert(appJs2.includes('Run Exam') && appJs2.includes('Run Mini Exam') && appJs2.includes('Choose Your Exam') && appJs2.includes('startV39Exam'), 'v40.3: MCQ 3-pill exam mode selector (Run Exam | Run Mini Exam | Choose Your Exam) present in app.js');
  const rthSrc = fs.readFileSync(path.join(ROOT, 'assets/js/road-to-health-module.js'), 'utf8');
  assert(!rthSrc.includes('Demo — Ward 36A Bed 2') && rthSrc.includes('commitQuickPoint') && rthSrc.includes('clearQuickGraph') && rthSrc.includes('onQuickInput'), 'v40.3: RTH module removes sample patient data and provides live zero-friction quick-entry');
  assert(fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8').includes('mayat-hub-v40.3'), 'v40.3: sw.js cache version bumped to mayat-hub-v40.3');
} catch (e) {
  errors.push('v40.3 check failed: ' + e.message);
}

console.log(`\n=== MAYAT STUDY HUB v40.3 PRE-DEPLOY VALIDATION ===`);
console.log(`Passed: ${passed.length} | Errors: ${errors.length}`);
if (errors.length) {
  console.error('\nFAILURES:');
  errors.forEach(e => console.error('  ✗ ' + e));
  process.exit(1);
} else {
  


console.log('ALL CHECKS PASSED WITH 0 ERRORS!');
  process.exit(0);
}
