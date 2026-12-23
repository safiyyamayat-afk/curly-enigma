#!/usr/bin/env node
/* Automated Clinical Safety Guardrails & Calculator Unit Test Suite — Mayat Study Hub v32.0 */
'use strict';

const fs = require('fs');
const assert = require('assert');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
global.window = {};
global.localStorage = { _d: {}, getItem(k) { return this._d[k] || null; }, setItem(k, v) { this._d[k] = String(v); }, removeItem(k) { delete this._d[k]; } };

eval(fs.readFileSync(path.join(ROOT, 'assets/data/hub-chbah-2024.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'assets/js/chbah-protocols-module.js'), 'utf8'));

const E = window.CHBAH_CALC_ENGINE;
const D = window.HUB_CHBAH_2024;
let passed = 0;

function test(name, fn) {
  fn();
  passed++;
  console.log(`  PASS: ${name}`);
}

console.log('Running CHBAH 2024 Clinical Safety & Calculator Unit Tests...');

test('1. SAM Fluid Hard-Lock blocks 20 mL/kg & enforces 15 mL/kg over 1h', () => {
  const r = E.calcSafeFluids(10, { sam: true });
  assert.strictEqual(r.locked, true);
  assert.ok(r.lockReason.includes('SAM HARD-LOCK'));
  assert.ok(r.bolusText.includes('150 mL') && r.bolusText.includes('HR +25'));
});

test('2. Cardiac Failure Lock caps bolus at 5–10 mL/kg & restricts maintenance', () => {
  const r = E.calcSafeFluids(10, { cardiac: true });
  assert.strictEqual(r.locked, true);
  assert.ok(r.bolusText.includes('50–100 mL'));
  assert.strictEqual(r.maintHr, 28); // 70% of 40 mL/h
});

test('3. Oliguric AKI Lock enforces 20–30 mL/kg/day insensible allowance', () => {
  const r = E.calcSafeFluids(20, { aki: true });
  assert.strictEqual(r.locked, true);
  assert.strictEqual(r.maintDay, 500); // 25 mL/kg/d midpoint
});

test('4. DKA ISPAD Table 2 Max Drip Rate anchors (4kg=22, 10kg=48, 80kg=224)', () => {
  assert.strictEqual(E.dkaMaxDripRate(4).maxMlHr, 22);
  assert.strictEqual(E.dkaMaxDripRate(10).maxMlHr, 48);
  assert.strictEqual(E.dkaMaxDripRate(80).maxMlHr, 224);
});

test('5. ELBW (<1000g) Neonate Lock enforces 5% DW vs >=1000g 10% Neonatalyte', () => {
  const elbw = E.calcSafeFluids(0.85, { neonate: true });
  assert.ok(elbw.fluidChoice.includes('5% Dextrose Water'));
  const term = E.calcSafeFluids(3.0, { neonate: true });
  assert.ok(term.fluidChoice.includes('10% Neonatalyte'));
});

test('6. 10-Fold Weight Plausibility Guardrail (>120 kg or <0.4 kg)', () => {
  const hi = E.calcSafeFluids(150, {});
  assert.ok(hi.warnings.some(w => w.includes('10-FOLD')));
  const lo = E.calcSafeFluids(0.2, {});
  assert.ok(lo.warnings.some(w => w.includes('10-FOLD')));
});

test('7. Revised Schwartz SI (36.5) vs US (0.413) & AKI/SAM clinical invalidation', () => {
  const si = E.calcSchwartz(100, 100, 'umol', { aki: true });
  assert.strictEqual(si.egfr, 36.5);
  assert.ok(si.alerts.some(a => a.includes('UNRELIABLE in evolving AKI or SAM')));
  const us = E.calcSchwartz(100, 1.0, 'mgdl', {});
  assert.strictEqual(us.egfr, 41.3);
  const unitTrap = E.calcSchwartz(100, 1.0, 'umol', {});
  assert.ok(unitTrap.alerts.some(a => a.includes('UNIT PLAUSIBILITY ALERT')));
});

test('8. CHBAH Vasoactive SS/DS/QS Dilution & Hydrocortisone threshold (>=0.25)', () => {
  // 10 kg, Epi SS (25 mcg/mL), 0.1 mcg/kg/min => (10*0.1*60)/25 = 2.4 mL/h
  const epi = E.calcVasoactive(10, 'epinephrine', 'SS', 0.1);
  assert.strictEqual(epi.mlHr, 2.4);
  assert.strictEqual(epi.alerts.length, 0);
  const highEpi = E.calcVasoactive(10, 'epinephrine', 'DS', 0.3);
  assert.strictEqual(highEpi.mlHr, 3.6);
  assert.ok(highEpi.alerts.some(a => a.includes('HYDROCORTISONE')));
});

test('9. DKA Corrected Na, Eff Osmolality & 20 mL K+ Rider (10 kg = 6.0 mL 10% KCl)', () => {
  const dk = E.calcDkaElectrolytes(10, 130, 28, 2.2);
  assert.strictEqual(dk.corrNa, 136.4);
  assert.strictEqual(dk.effOsm, 288);
  assert.strictEqual(dk.kRider.kcl10Ml, 6);
  assert.strictEqual(dk.kRider.d5wMl, 14);
});

test('10. HFNC Airvo 2 Flow (16 kg=23, 70 kg=60 cap) & FiO2 >60% Intubation Alert', () => {
  assert.strictEqual(E.calcHfnc(16, 50).flow, 23);
  assert.strictEqual(E.calcHfnc(70, 50).flow, 60);
  assert.strictEqual(E.calcHfnc(10, 65).intubateAlert, true);
  assert.strictEqual(E.calcHfnc(10, 55).intubateAlert, false);
});

test('11. Strict Anti-Skew MCQ Audit (40 MCQs = 10A/10B/10C/10D, full citations & rationales)', () => {
  assert.strictEqual(D.mcqs.length, 40);
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  D.mcqs.forEach(m => {
    counts[m.correct_key]++;
    assert.ok(m.source_tag && m.source_tag.includes('['), `Missing source tag on ${m.id}`);
    assert.strictEqual(Object.keys(m.distractor_rationales).length, 3, `Missing distractor rationale on ${m.id}`);
  });
  assert.deepStrictEqual(counts, { A: 10, B: 10, C: 10, D: 10 });
});


// ============================================================================
// EXTENDED CLINICAL SAFETY SUITE: HUB_CALC, Crash Card, Fluids/DKA, Dosing, Stock
// ============================================================================
eval(fs.readFileSync(path.join(ROOT, 'assets/js/hub-calc-utils.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'assets/data/hub-crash-tox-abx.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'assets/js/crash-card-module.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'assets/js/fluids-dka-module.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'assets/data/hub-dosing-formulary.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'assets/js/dosing-calculator-module.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'assets/js/stock-converter.js'), 'utf8'));

const CC = window.CRASH_CARD_MODULE;
const FD = window.FLUIDS_DKA_MODULE;
const DC = window.DOSING_CALC;
const SC = window.STG_STOCK;
const INF_LIST = window.HUB_CRASH_TOX_ABX.infusions || [];
const FORM_DRUGS = window.HUB_DOSING_FORMULARY.drugs || [];

test('12. Crash Card rejects invalid/edge weights (0, "", 3500) with no silent 12 kg fallback', () => {
  [0, '', 3500].forEach(bad => {
    const r = CC.calcCrashValues(bad, '');
    assert.strictEqual(r.valid, false, `Expected invalid for weight=${JSON.stringify(bad)}`);
    assert.ok(r.error && r.error.includes('0.4–130 kg'));
    if (INF_LIST.length) {
      const inf = CC.calcInfusionRecipe(INF_LIST[0], bad);
      assert.strictEqual(inf.valid, false, `Expected invalid infusion for weight=${JSON.stringify(bad)}`);
    }
  });
});

test('13. Crash Card handles valid edge weights ("3,5", 0.8, 3.2, 100), 200 J cardioversion cap & neonatal ETT guard', () => {
  // Comma decimal "3,5"
  const cComma = CC.calcCrashValues('3,5', '');
  assert.strictEqual(cComma.valid, true);
  assert.strictEqual(cComma.weightKg, 3.5);
  assert.strictEqual(cComma.adrMcg, 35);
  assert.strictEqual(cComma.adrMl10k, 0.35);

  // ELBW 0.8 kg
  const cElbw = CC.calcCrashValues(0.8, '');
  assert.strictEqual(cElbw.valid, true);
  assert.strictEqual(cElbw.ettUncuffed, '2.5 mm');
  assert.strictEqual(cElbw.cardiovert1J, 1);
  assert.strictEqual(cElbw.cardiovert2J, 2);

  // Term neonate 3.2 kg with stale ageYears='2' MUST keep neonatal ETT & emit warning
  const cNeoStale = CC.calcCrashValues(3.2, '2');
  assert.strictEqual(cNeoStale.valid, true);
  assert.strictEqual(cNeoStale.ettCuffed, '3.0 mm (microcuff)');
  assert.strictEqual(cNeoStale.ettUncuffed, '3.5 mm');
  assert.strictEqual(cNeoStale.oralDepth, '9.2 cm (lip)');
  assert.ok(cNeoStale.airwayAgeWarning && cNeoStale.airwayAgeWarning.includes('neonatal'));

  // 100 kg adolescent: defib & cardioversion capped at 200 J, adrenaline capped at 1000 mcg
  const c100 = CC.calcCrashValues(100, '16');
  assert.strictEqual(c100.valid, true);
  assert.strictEqual(c100.defibJ, 200);
  assert.strictEqual(c100.cardiovert1J, 100);
  assert.strictEqual(c100.cardiovert2J, 200);
  assert.strictEqual(c100.adrMcg, 1000);
  assert.strictEqual(c100.adrMl10k, 10);

  // Syringe-driver recipe on "3,5" kg
  if (INF_LIST.length) {
    const inf = CC.calcInfusionRecipe(INF_LIST[0], '3,5');
    assert.strictEqual(inf.valid, true);
    assert.strictEqual(inf.weightKg, 3.5);
  }
});

test('14. Fluids & DKA Engine enforces 0.4–130 kg bounds across edge weights (0, "", "3,5", 0.8, 3.2, 100, 3500)', () => {
  [0, '', 3500].forEach(bad => {
    assert.strictEqual(FD.calcFluids(bad, 5, 24, 0, false, false).valid, false);
    assert.strictEqual(FD.calcDka(bad, 'moderate', 48, 18, 132, 100, 0.05).valid, false);
  });

  const fComma = FD.calcFluids('3,5', 5, 24, 0, false, false);
  assert.strictEqual(fComma.valid, true);
  assert.strictEqual(fComma.wt, 3.5);
  assert.strictEqual(fComma.maintDay, 350);

  const fElbw = FD.calcFluids(0.8, 0, 24, 0, false, false);
  assert.strictEqual(fElbw.valid, true);
  assert.strictEqual(fElbw.maintDay, 80);

  const fNeo = FD.calcFluids(3.2, 5, 24, 0, false, false);
  assert.strictEqual(fNeo.valid, true);
  assert.strictEqual(fNeo.deficitMl, 160);

  const f100 = FD.calcFluids(100, 5, 24, 0, false, false);
  assert.strictEqual(f100.valid, true);
  assert.strictEqual(f100.maintDay, 2400);
  assert.strictEqual(f100.maintCapped, true);

  const dka100 = FD.calcDka(100, 'severe', 48, 22, 130, 100, 0.05);
  assert.strictEqual(dka100.valid, true);
  assert.strictEqual(dka100.totalHr, 200); // capped at 2x Holliday-Segar max (2400*2/24)
  assert.strictEqual(dka100.cappedAt2x, true);

  // Hypernatraemia invalid input must NOT silently substitute 160 mmol/L
  FD.set('hyperNaVal', '140');
  const fBadNa = FD.calcFluids(10, 5, 24, 0, false, false);
  assert.strictEqual(fBadNa.hyperNaValid, false);
  assert.strictEqual(fBadNa.freeWaterDefMl, null);
  FD.set('hyperNaVal', '160');
});

test('15. Dosing Calculator enforces 0.4–130 kg bounds & caps across edge weights (0, "", "3,5", 0.8, 3.2, 100, 3500)', () => {
  const ibu = FORM_DRUGS.find(d => d.id === 'f-ibuprofen') || FORM_DRUGS[0];
  const ind = ibu.indications.find(i => i.basis !== 'fixed' && i.basis !== 'per_m2' && i.doseMin != null) || ibu.indications[0];

  [0, '', 3500].forEach(bad => {
    const r = DC.computeDrugDoseForTest(ibu, ind, bad);
    assert.strictEqual(r.status, 'awaiting', `Expected awaiting for weight=${JSON.stringify(bad)}`);
    assert.strictEqual(r.valid, false);
  });

  ['3,5', 0.8, 3.2, 100].forEach(good => {
    const r = DC.computeDrugDoseForTest(ibu, ind, good);
    assert.strictEqual(r.status, 'ok', `Expected ok for weight=${JSON.stringify(good)}`);
    assert.ok(r.dosePerAdmin && r.dosePerAdmin.length > 0);
  });

  // 100 kg should trigger structured cap when maxObj is defined on ibuprofen
  const r100 = DC.computeDrugDoseForTest(ibu, ind, 100);
  if (ind.maxObj && ind.maxObj.val != null) {
    assert.strictEqual(r100.capApplied, true, 'Expected adult cap at 100 kg');
  }
});

test('16. Stock Converter handles liquid/solid math, edge-weight doses & invalid inputs safely', () => {
  // Invalid / zero target dose returns awaiting
  SC.setField('formType', 'oral_liquid');
  SC.setField('stockStrength', '100');
  SC.setField('stockUnit', 'mg');
  SC.setField('stockVolume', '5');
  SC.setTargetManual('0');
  assert.strictEqual(SC.computeConversion().status, 'awaiting');

  SC.setTargetManual('');
  assert.strictEqual(SC.computeConversion().status, 'awaiting');

  // Edge weight 3.5 kg -> 10 mg/kg = 35 mg of 100 mg/5 mL syrup = 1.75 mL (rounds to 1.8 mL)
  SC.setTargetUnit('mg');
  SC.setTargetManual('35');
  const conv35 = SC.computeConversion(null, 3.5);
  assert.strictEqual(conv35.status, 'ok');
  assert.ok(conv35.primaryDisplay.includes('1.8') || conv35.primaryDisplay.includes('1.75'), `Unexpected 35mg display: ${conv35.primaryDisplay}`);

  // Edge weight 0.8 kg -> 10 mg/kg = 8 mg -> 0.4 mL
  SC.setTargetManual('8');
  const conv08 = SC.computeConversion(null, 0.8);
  assert.strictEqual(conv08.status, 'ok');
  assert.ok(conv08.primaryDisplay.includes('0.4'), `Unexpected 8mg display: ${conv08.primaryDisplay}`);

  // Edge weight 3.2 kg -> 10 mg/kg = 32 mg -> 1.6 mL
  SC.setTargetManual('32');
  const conv32 = SC.computeConversion(null, 3.2);
  assert.strictEqual(conv32.status, 'ok');
  assert.ok(conv32.primaryDisplay.includes('1.6'), `Unexpected 32mg display: ${conv32.primaryDisplay}`);

  // Edge weight 100 kg capped at 400 mg -> 2 x 200 mg tablets
  SC.setField('formType', 'solid_oral');
  SC.setField('stockStrength', '200');
  SC.setTargetManual('400');
  const convTab = SC.computeConversion(null, 100);
  assert.strictEqual(convTab.status, 'ok');
  assert.strictEqual(convTab.exactUnits, '2.00');

  // Zero stock strength rejected cleanly (no Infinity/NaN)
  SC.setField('stockStrength', '0');
  assert.strictEqual(SC.computeConversion().status, 'awaiting');
});


// === Batch 1 (v39.1): Clinical Safety & Precision Edge-Case Tests ===
const vmB1 = require('vm');
const ROOT_B1 = path.join(__dirname, '..');
const b1Sandbox = {
  window: {},
  document: { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], body: { classList: { contains: () => false } } },
  localStorage: { _d: {}, getItem(k){return this._d[k]||null;}, setItem(k,v){this._d[k]=String(v);}, removeItem(k){delete this._d[k];} },
  navigator: { clipboard: {} },
  console, Math, Date, Number, String, Array, Object, JSON, RegExp, Error, parseFloat, parseInt, isNaN, isFinite
};
b1Sandbox.window = b1Sandbox;
const b1Files = [
  'assets/js/hub-calc-utils.js',
  ...fs.readdirSync(path.join(ROOT_B1, 'assets/data')).filter(f => f.endsWith('.js') && !f.includes('hub-db') && !f.includes('nelson') && !f.includes('intense')).map(f => 'assets/data/' + f),
  'assets/data/paed-protocols-data.js',
  'assets/data/specialty-emergencies-data.js',
  'assets/data/ventilator-data.js',
  'assets/data/neonatal-v30-data.js',
  'assets/js/abx-stewardship-module.js',
  'assets/js/neonatal-module.js',
  'assets/js/ventilator-module.js',
  'assets/js/tox-blood-module.js',
  'assets/js/paed-protocols-module.js',
  'assets/js/specialty-emergencies-module.js',
  'assets/js/hiv-tb-module.js'
];
for (const bf of b1Files) {
  const fp = path.join(ROOT_B1, bf);
  if (fs.existsSync(fp)) {
    vmB1.runInNewContext(fs.readFileSync(fp, 'utf8'), b1Sandbox, { filename: bf });
  }
}
const ABX = b1Sandbox.ABX_STEWARDSHIP_MODULE;
const NEO = b1Sandbox.NEONATAL_MODULE;
const VENT = b1Sandbox.VENTILATOR_MODULE;
const TOX = b1Sandbox.TOX_BLOOD_MODULE;
const PP = b1Sandbox.PAED_PROTOCOLS_MODULE;
const SE = b1Sandbox.SPECIALTY_EMERGENCIES_MODULE;
const HTB = b1Sandbox.HIV_TB_MODULE;

test('17. Empiric Sepsis (abx-stewardship) rejects invalid weights & parses SA comma decimals ("3,5")', () => {
  for (const bad of [0, -5, '', 150]) {
    assert.strictEqual(ABX.calcScenarioDoses('neo_early', bad).valid, false, `Expected invalid for weight=${JSON.stringify(bad)}`);
  }
  const c04 = ABX.calcScenarioDoses('neo_early', 0.4);
  assert.strictEqual(c04.valid, true);
  assert.strictEqual(c04.weightKg, 0.4);
  const c35 = ABX.calcScenarioDoses('neo_early', '3,5');
  assert.strictEqual(c35.valid, true);
  assert.strictEqual(c35.weightKg, 3.5);
  assert.strictEqual(c35.doses[0].calcMg, 175); // 50 mg/kg * 3.5 kg = 175 mg (NOT 150 mg!)
});

test('18. Neonatal Workbench (calcGir, calcResus, calcDrugInfusion) enforces 0.4–15 kg & parses "3,5" cleanly', () => {
  for (const bad of [0, -5, '', 150]) {
    assert.strictEqual(NEO.calcGir(bad, 120, 10).valid, false, `calcGir should reject ${JSON.stringify(bad)}`);
    assert.strictEqual(NEO.calcResus(bad, 32).valid, false, `calcResus should reject ${JSON.stringify(bad)}`);
  }
  const g04 = NEO.calcGir(0.4, 120, 10);
  assert.strictEqual(g04.valid, true);
  assert.strictEqual(g04.wt, 0.4);
  const g35 = NEO.calcGir('3,5', 120, 10);
  assert.strictEqual(g35.valid, true);
  assert.strictEqual(g35.wt, 3.5);
  assert.strictEqual(g35.totalMlDay, 420); // 3.5 * 120 = 420 (NOT 360!)
  NEO.set('convWt', '');
  assert.strictEqual(NEO.calcDrugInfusion().valid, false);
  NEO.set('convWt', '2400');
  assert.ok(NEO.calcDrugInfusion().warnings.some(w => w.includes('UNIT GUARD')));
});

test('19. Ventilator Workbench rejects invalid weights (no 12/14/15 kg fallback) & accepts "3,5" and 0.4 kg', () => {
  for (const bad of [0, -5, '', 150]) {
    assert.strictEqual(VENT.calcInitialSettings({ ageGroup: 'toddler', weightKg: bad, pathology: 'normal' }).valid, false);
    assert.strictEqual(VENT.calcHfncFlow(bad).valid, false);
  }
  const v04 = VENT.calcInitialSettings({ ageGroup: 'preterm', weightKg: 0.4, pathology: 'restrictive' });
  assert.strictEqual(v04.valid, true);
  const v35 = VENT.calcHfncFlow('3,5');
  assert.strictEqual(v35.valid, true);
  assert.strictEqual(v35.flowLpm, 7); // 3.5 * 2 = 7 L/min
});

test('20. Tox/Blood, Paed Protocols & Specialty Emergencies enforce 0.4–130 kg & parse "3,5" cleanly', () => {
  for (const bad of [0, -5, '', 150]) {
    assert.strictEqual(TOX.calcNac2BagSA(bad).valid, false);
    assert.strictEqual(TOX.calcAtropineStart(bad).valid, false);
    assert.strictEqual(PP.calcBurnsParkland({ weightKg: bad, burnAntTrunkPct: 10 }).valid, false);
    assert.strictEqual(PP.calcProtocolsDoses(bad).valid, false);
    assert.strictEqual(SE.calcBsaAndDoses(bad, 100, 4).valid, false);
  }
  assert.strictEqual(TOX.calcNac2BagSA('3,5').weightKg, 3.5);
  assert.strictEqual(PP.calcBurnsParkland({ weightKg: 0.4, burnAntTrunkPct: 10 }).valid, true);
  assert.strictEqual(PP.calcProtocolsDoses('3,5').weightKg, 3.5);
  assert.strictEqual(SE.calcBsaAndDoses('3,5', 52, 0.1).weightKg, 3.5);
});

test('21. Crash Card 0.4 kg micro-preemie preserves 3-decimal IM Adrenaline + micro-preemie warning', () => {
  const c04 = CC.calcCrashValues(0.4, '');
  assert.strictEqual(c04.valid, true);
  assert.strictEqual(c04.adrImMg, 0.004);
  assert.strictEqual(c04.adrImMl, 0.004);
  assert.ok(c04.adrImWarning && c04.adrImWarning.includes('<1 kg'), 'Expected <1 kg IM Adrenaline warning');
});

test('22. HIV/TB Prescriber parses SA comma decimals ("3,5") & all secondary calculators have zero type="number" inputs', () => {
  assert.strictEqual(HTB.calcArt('3,5', '0,5', false).valid, true);
  assert.strictEqual(HTB.calcTb('3,5', '0,5', 'ds-tb').valid, true);
  for (const rel of [
    'assets/js/abx-stewardship-module.js', 'assets/js/neonatal-module.js',
    'assets/js/ventilator-module.js', 'assets/js/tox-blood-module.js',
    'assets/js/paed-protocols-module.js', 'assets/js/specialty-emergencies-module.js',
    'assets/js/hiv-tb-module.js', 'assets/js/stock-converter.js',
    'assets/js/blood-gas-module.js', 'assets/js/bedside-scores-module.js',
    'assets/js/road-to-health-module.js'
  ]) {
    const src = fs.readFileSync(path.join(ROOT_B1, rel), 'utf8');
    assert.strictEqual(/type="number"/i.test(src), false, `Found leftover type="number" in ${rel}`);
  }
});

console.log(`\nALL ${passed}/${passed} CLINICAL SAFETY & CALCULATOR UNIT TESTS PASSED!`);
