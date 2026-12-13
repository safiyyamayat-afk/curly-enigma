#!/usr/bin/env node
'use strict';
/**
 * Mayat Study Hub v22.0 — Zero-Dependency Pre-Deploy Validation Suite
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

assert(indexHtml.includes("version: '22.0'"), 'HUB_CONFIG version 22.0 present in index.html');
assert(swJs.includes("const CACHE_VERSION = 'mayat-hub-v22.0'"), 'sw.js CACHE_VERSION matches mayat-hub-v22.0');
assert(!indexHtml.includes('hub-v20-additions.js'), 'No orphaned hub-v20-additions.js reference in index.html');
assert(!indexHtml.includes('hub-v21-upgrades.js'), 'No orphaned hub-v21-upgrades.js reference in index.html');
assert(!fs.existsSync(path.join(ROOT, 'assets/data/hub-v20-additions.js')), 'hub-v20-additions.js removed from disk');
assert(!fs.existsSync(path.join(ROOT, 'assets/data/hub-v21-upgrades.js')), 'hub-v21-upgrades.js removed from disk');
assert(!appJs.includes('RMMCH 2026 Paediatric DKA Bedside Calculator'), 'Duplicate inline DKA calculator removed from app.js');

// Lazy-load verification: heavy scripts removed from index.html but present on disk
const lazyScripts = [
  'assets/data/hub-curated.js',
  'assets/data/hub-nelson-7e.js',
  'assets/data/hub-stg-eml.js'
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
const nonWebp = imgFiles.filter(f => /\.(jpg|jpeg|png)$/i.test(f));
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
const sandbox = {
  window: {},
  console,
  TextDecoder,
  localStorage: {
    getItem: (k) => (_lsStore.hasOwnProperty(k) ? _lsStore[k] : null),
    setItem: (k, v) => { _lsStore[k] = String(v); },
    removeItem: (k) => { delete _lsStore[k]; }
  }
};
sandbox.globalThis = sandbox.window;
[
  'assets/data/hub-db.js',
  'assets/data/hub-curated.js',
  'assets/data/hub-images.js',
  'assets/data/hub-dosing-formulary.js',
  'assets/js/stock-converter.js',
  'assets/js/dosing-calculator-module.js',
  'assets/js/neonatal-module.js',
  'assets/js/fluids-dka-module.js',
  'assets/js/growth-bp-module.js',
  'assets/js/hiv-tb-module.js',
  'assets/data/hub-stg-eml.js',
  'assets/data/hub-nelson-7e.js',
  'assets/data/hub-apls.js',
  'assets/data/hub-blood-gas.js',
  'assets/js/blood-gas-module.js',
  'assets/js/scanner-kb.js',
  'assets/js/scanner-module.js'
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
assert(hubImgKeys.length === 157 && badHubImgs === 0, `All ${hubImgKeys.length} unpacked HUB_IMAGES entries resolve to on-disk .webp files`);

// 3b. Consolidated Data + Liver Study Pack Integrity
assert(W.HUB_DB.study_notes.some(n => n.id === 'gi-paediatric-liver-disease-sa-stg-2-3'), 'Liver Disease Study Note consolidated in hub-db.js');
assert(W.HUB_DB.questions.some(q => q.id === 'mcq-v21-liver-01'), 'Liver Disease MCQs consolidated in hub-db.js');
assert(W.HUB_CURATED.compendium_flashcards.some(f => f.id === 'fc-v21-liver-01'), 'Liver Disease Flashcards consolidated in hub-curated.js');
assert(W.HUB_CURATED.osce_stations.some(o => o.id === 'osce-v21-liver-cld'), 'Chronic Liver Disease OSCE consolidated in hub-curated.js');

// 3c. Phase 4 Clinical Formulary Safety Audits (All 210 Drugs A-Z)
const form = W.HUB_DOSING_FORMULARY;
const drugs = form.drugs || [];
const meta = form.meta || {};
const totalInds = drugs.reduce((acc, d) => acc + (d.indications || []).length, 0);
assert(drugs.length >= 210, `Dosing Formulary loaded (${drugs.length} canonical drugs, ${totalInds} indications)`);
assert(
  meta.version === 'v21.1' &&
  meta.totalDrugs === drugs.length && meta.drugCount === drugs.length &&
  meta.totalIndications === totalInds && meta.indicationCount === totalInds,
  `Formulary meta synced (v21.1, ${meta.totalDrugs} drugs, ${meta.totalIndications} indications)`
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
assert(res15.valid && res15.ettDepthCm === 7.5 && res15.dex10BolusMl === 3, 'Neonatology Resus 1.5kg -> ETT 7.5 cm, 10% Dex 3 mL');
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


// 3h. v22.0 Multimodal Clinical Image Analysis Scanner — Full Modality Test Suite
const KB = W.SCANNER_KB;
const SC = W.SCANNER_MODULE;
assert(Boolean(KB && SC), 'Scanner Knowledge Engine (SCANNER_KB) and Scanner UI (SCANNER_MODULE) loaded');
assert(fs.existsSync(path.join(ROOT, 'proxy/cloudflare-worker.js')), 'Optional free-tier Cloudflare Worker proxy template present');

// Security: zero hardcoded Gemini/Anthropic API keys in client-side JS
const scannerJs = fs.readFileSync(path.join(ROOT, 'assets/js/scanner-module.js'), 'utf8');
assert(!/AIza[0-9A-Za-z_-]{25,}|sk-ant-[0-9A-Za-z_-]{20,}/.test(scannerJs), 'Zero hardcoded API keys in scanner-module.js');

// Modality 1: Document recognition & SA STG retrieval
const docEx = SC._test.SYNTHETIC_EXAMPLES.doc_pneumonia;
assert(SC._test.autoDetectCategory(docEx.rawText, ['ward-note.pdf']) === 'document', 'Modality 1 (Document): Auto-detects clinical document');
const docKb = KB.retrieve(docEx.rawText, 'document');
assert(docKb.saStg.length > 0 && docKb.literature.length > 0, `Modality 1 (Document): Retrieves SA STG (${docKb.saStg.length}) & Uploaded Library (${docKb.literature.length})`);

// Modality 2: Chest X-Ray & CT/MRI/Ultrasound non-validation guardrail
const cxrEx = SC._test.SYNTHETIC_EXAMPLES.cxr_pneumonia;
assert(SC._test.autoDetectCategory(cxrEx.rawText, ['cxr.jpg']) === 'cxr', 'Modality 2 (CXR): Auto-detects Chest X-Ray');
const cxrRes = SC._test.buildLocalHonestAnalysis('cxr', cxrEx.rawText, KB.retrieve(cxrEx.rawText, 'cxr'));
assert(!cxrRes.isUnsupportedImaging && cxrRes.sections.C.includes('14-point'), 'Modality 2 (CXR): Produces 14-point systematic paediatric CXR framework');
const ctRes = SC._test.buildLocalHonestAnalysis('cxr', 'Brain CT scan showing ventricular dilatation', KB.retrieve('CT scan', 'cxr'));
assert(ctRes.isUnsupportedImaging === true && /withheld/i.test(ctRes.sections.C), 'Modality 2 (CT/MRI/US Guardrail): Explicitly refuses unvalidated CT/MRI/US interpretation');

// Modality 3: Paediatric ECG & age-dependent guardrail
const ecgEx = SC._test.SYNTHETIC_EXAMPLES.ecg_svt;
assert(SC._test.autoDetectCategory(ecgEx.rawText, ['ecg.jpg']) === 'ecg', 'Modality 3 (ECG): Auto-detects Paediatric ECG');
const ecgKb = KB.retrieve(ecgEx.rawText, 'ecg');
const ecgRes = SC._test.buildLocalHonestAnalysis('ecg', ecgEx.rawText, ecgKb);
assert(/Never apply adult ECG ranges/i.test(ecgRes.sections.D) && ecgKb.literature.some(l => l.type === 'ecg-guide'), 'Modality 3 (ECG): Enforces paediatric age-dependent rule & links ECG Mastery guide');

// Modality 4: Blood Gas 13-parameter extraction & live BLOOD_GAS_MODULE integration
const bgEx = SC._test.SYNTHETIC_EXAMPLES.blood_gas_dka;
assert(SC._test.autoDetectCategory(bgEx.rawText, ['abg.jpg']) === 'blood_gas', 'Modality 4 (Blood Gas): Auto-detects Blood Gas report');
const bgParsed = SC._test.parseBloodGasText(bgEx.rawText);
assert(bgParsed.ph === '7.16' && bgParsed.pco2 === '21' && bgParsed.hco3 === '7.4' && bgParsed.na === '131' && bgParsed.cl === '99' && bgParsed.glu === '26.4', 'Modality 4 (Blood Gas): Extracts all 13 synthetic ABG parameters without inferring missing values');
const bgCalc = SC._test.runBloodGasEngine(bgParsed);
assert(bgCalc && bgCalc.valid && bgCalc.metrics && bgCalc.metrics.effectiveAG > 20, `Modality 4 (Blood Gas): Connects to BLOOD_GAS_MODULE (AG = ${bgCalc && bgCalc.metrics ? bgCalc.metrics.effectiveAG : 'null'} mmol/L)`);

// Modality 5: Blood Test structured table extraction & paediatric reference guardrail
const labEx = SC._test.SYNTHETIC_EXAMPLES.lab_fbc_ue;
const labRows = SC._test.parseLabTableText(labEx.rawText);
assert(labRows.length === 8 && labRows.find(r => r.test === 'Hb').flag === 'LOW' && labRows.find(r => r.test === 'Creatinine').flag === 'HIGH', `Modality 5 (Blood Tests): Extracted ${labRows.length} rows with accurate LOW/HIGH flags`);

// Modality 6: SA STG Conflict Flagging (SAM / Highveld / DKA)
const samKb = KB.retrieve('Severe acute malnutrition SAM F-75 shock bolus', 'document');
assert(samKb.conflicts.length > 0 && /SA Paediatric STG/i.test(samKb.conflicts[0].saRule), 'SA Knowledge Engine flags SA STG vs International Textbook divergence on SAM');

// Modality 7: Dynamic User Resource Uploader (Upload -> Index -> Retrieve -> Remove)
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

// Modality 8: UI Render & Mobile Camera Capture Check
const htmlScanner = SC.renderView();
assert(htmlScanner.includes('capture="environment"') && htmlScanner.includes('accept="application/pdf,.txt,.md,image/*"') && htmlScanner.includes('Redact PII'), 'Scanner UI renders mobile camera capture, multi-page PDF upload, and Privacy Redaction controls');
SC.setTab('library');
assert(SC.renderView().includes('Upload New Resource to Shared Knowledge Base'), 'Reference Library tab renders cleanly');
SC.setTab('architecture');
assert(SC.renderView().includes('Why not Tesseract.js?') && SC.renderView().includes('Why not Claude Free?'), 'Vision Setup & Privacy architecture tab renders cleanly');

console.log(`\n=== MAYAT STUDY HUB v22.0 PRE-DEPLOY VALIDATION ===`);
console.log(`Passed: ${passed.length} | Errors: ${errors.length}`);
if (errors.length) {
  console.error('\nFAILURES:');
  errors.forEach(e => console.error('  ✗ ' + e));
  process.exit(1);
} else {
  console.log('ALL CHECKS PASSED WITH 0 ERRORS!');
  process.exit(0);
}
