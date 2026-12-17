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

console.log(`\nALL ${passed}/${passed} CLINICAL SAFETY & CALCULATOR UNIT TESTS PASSED!`);
