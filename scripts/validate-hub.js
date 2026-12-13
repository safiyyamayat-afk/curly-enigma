#!/usr/bin/env node
'use strict';
/**
 * Mayat Study Hub v21.0 — Zero-Dependency Pre-Deploy Validation Suite
 * Verifies JS syntax, asset paths, single-source deduplication, version consistency,
 * and benchmark clinical math across 5 test weights (1.5, 3.5, 10, 25, 60 kg).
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
const jsFiles = allFiles.filter(f => f.endsWith('.js'));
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
assert(allFiles.length <= 100, `Total file count (${allFiles.length}) is within GitHub 100-file web upload limit`);

// 2. index.html path, version, duplicate nav ID & orphaned patch checks
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const swJs = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const appJs = fs.readFileSync(path.join(ROOT, 'assets/js/app.js'), 'utf8');

assert(indexHtml.includes("version: '21.0'"), 'HUB_CONFIG version 21.0 present in index.html');
assert(swJs.includes("const CACHE_VERSION = 'mayat-hub-v21.0'"), 'sw.js CACHE_VERSION matches mayat-hub-v21.0');
assert(!indexHtml.includes('hub-v20-additions.js'), 'No orphaned hub-v20-additions.js reference in index.html');
assert(!indexHtml.includes('hub-v21-upgrades.js'), 'No orphaned hub-v21-upgrades.js reference in index.html');
assert(!fs.existsSync(path.join(ROOT, 'assets/data/hub-v20-additions.js')), 'hub-v20-additions.js removed from disk');
assert(!fs.existsSync(path.join(ROOT, 'assets/data/hub-v21-upgrades.js')), 'hub-v21-upgrades.js removed from disk');
assert(!appJs.includes('RMMCH 2026 Paediatric DKA Bedside Calculator'), 'Duplicate inline DKA calculator removed from app.js');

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

// 3. Load Clinical Modules & Consolidated Data into Sandbox for Math Benchmarks
const sandbox = { window: {}, console };
sandbox.globalThis = sandbox.window;
[
  'assets/data/hub-db.js',
  'assets/data/hub-curated.js',
  'assets/data/hub-dosing-formulary.js',
  'assets/js/neonatal-module.js',
  'assets/js/fluids-dka-module.js',
  'assets/js/growth-bp-module.js',
  'assets/js/hiv-tb-module.js'
].forEach(rel => {
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), sandbox, { filename: rel });
});

const W = sandbox.window;
const WEIGHTS = [1.5, 3.5, 10, 25, 60];

// 3a. Consolidated Data + Liver Study Pack Integrity
assert(W.HUB_DB.study_notes.some(n => n.id === 'gi-paediatric-liver-disease-sa-stg-2-3'), 'Liver Disease Study Note consolidated in hub-db.js');
assert(W.HUB_DB.questions.some(q => q.id === 'mcq-v21-liver-01'), 'Liver Disease MCQs consolidated in hub-db.js');
assert(W.HUB_CURATED.compendium_flashcards.some(f => f.id === 'fc-v21-liver-01'), 'Liver Disease Flashcards consolidated in hub-curated.js');
assert(W.HUB_CURATED.osce_stations.some(o => o.id === 'osce-v21-liver-cld'), 'Chronic Liver Disease OSCE consolidated in hub-curated.js');

// 3b. Dosing Formulary across all 5 test weights
const drugs = W.HUB_DOSING_FORMULARY.drugs || [];
assert(drugs.length >= 210, `Dosing Formulary loaded (${drugs.length} canonical drugs)`);
let formBad = 0;
for (const d of drugs) {
  for (const ind of (d.indications || [])) {
    if (typeof ind.doseMin === 'number') {
      for (const wt of WEIGHTS) {
        const val = ind.doseMin * wt;
        if (!Number.isFinite(val) || val < 0) formBad++;
      }
    }
  }
}
assert(formBad === 0, 'Dosing Formulary 5-weight simulation produced 0 NaN/negative values');

// 3c. Neonatology Workbench Benchmarks
const NEO = W.NEONATAL_MODULE;
const biliTerm = NEO.calcBilirubin(38, 48, 260);
assert(biliTerm.valid && biliTerm.status === 'phototherapy' && biliTerm.ptThresh === 250 && biliTerm.etThresh === 350, 'Neonatology Bilirubin 38w/48h/260µmol -> Phototherapy (PT 250 / ET 350)');
const biliBad = NEO.calcBilirubin(38, -5, 200);
assert(!biliBad.valid, 'Neonatology rejects negative PNA hours');
const gir15 = NEO.calcGir(1.5, 120, 15, 12.5, 200, 10);
assert(gir15.valid && gir15.centralLineRequired === true && gir15.gir === 12.5, 'Neonatology GIR 1.5kg/120/15% -> 12.5 mg/kg/min + Central Line Flag');
const res15 = NEO.calcResus(1.5, 32);
const res35 = NEO.calcResus(3.5, 39);
assert(res15.valid && res15.ettDepthCm === 7.5 && res15.dex10BolusMl === 3, 'Neonatology Resus 1.5kg -> ETT 7.5 cm, 10% Dex 3 mL');
assert(res35.valid && res35.ettDepthCm === 9.5 && res35.uvcDepthCm === 10.8, 'Neonatology Resus 3.5kg -> ETT 9.5 cm, UVC 10.8 cm');

// 3d. Fluids, SAM & DKA Engine Benchmarks across all 5 weights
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

// 3e. Growth, BP & Renal Workbench Benchmarks
const GB = W.GROWTH_BP_MODULE;
const grSam = GB.calcGrowth('M', 24, 8.0, 82, 11.0, false, 40);
assert(grSam.valid && grSam.samAlert === true, 'Growth MUAC 11.0 cm triggers SAM alert');
const bpSt2 = GB.calcBp(14, 'M', 165, 146, 94);
assert(bpSt2.valid && bpSt2.category === 'Stage 2 Hypertension', 'BP 14y 146/94 -> Stage 2 Hypertension');
const ren = GB.calcRenal(110, 100, 40, 18, 60, 12);
assert(ren.valid && ren.egfr === 40.2 && ren.akiStage === 2, 'Renal Schwartz eGFR (110cm, Cr 100) -> 40.2 & KDIGO AKI Stage 2');

// 3f. HIV / ART & TB Prescriber Benchmarks across all 5 weights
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

console.log(`\n=== MAYAT STUDY HUB v21.0 PRE-DEPLOY VALIDATION ===`);
console.log(`Passed: ${passed.length} | Errors: ${errors.length}`);
if (errors.length) {
  console.error('\nFAILURES:');
  errors.forEach(e => console.error('  ✗ ' + e));
  process.exit(1);
} else {
  console.log('ALL CHECKS PASSED WITH 0 ERRORS!');
  process.exit(0);
}
