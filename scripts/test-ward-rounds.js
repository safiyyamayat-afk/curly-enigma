#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');

// Minimal browser-like sandbox for testing
const memStorage = {};
global.window = global;
global.localStorage = {
  getItem: (k) => (Object.prototype.hasOwnProperty.call(memStorage, k) ? memStorage[k] : null),
  setItem: (k, v) => { memStorage[k] = String(v); },
  removeItem: (k) => { delete memStorage[k]; }
};
let lastPatientCtxPatch = null;
let lastNavigatedView = null;
global.PATIENT_CTX = {
  set: (patch) => { lastPatientCtxPatch = patch; }
};
global.HUB = {
  renderCurrentView: () => {},
  navigate: (view) => { lastNavigatedView = view; }
};

function loadScript(relPath) {
  const full = path.join(ROOT, relPath);
  const code = fs.readFileSync(full, 'utf8');
  eval(code); // eslint-disable-line no-eval
}

loadScript('assets/js/hub-calc-utils.js');
loadScript('assets/data/rounding-conditions-data.js');
loadScript('assets/js/ward-round-module.js');

const WR = global.WARD_ROUND_MODULE;
const DATA = global.HUB_ROUNDING_CONDITIONS;

let passed = 0;
function test(name, fn) {
  try {
    fn();
    console.log(`  PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`  FAIL: ${name}\n    ${err.message}`);
    process.exitCode = 1;
  }
}

console.log('Running Start Ward Rounds Unit Test Suite...\n');

// Test 1: Initial 20 beds & Condition-only Layer 1 prioritisation
test('1. Condition-only prioritisation (Layer 1) ranks RED > AMBER > GREEN and skips empty beds', () => {
  const state = WR.createInitialState();
  assert.strictEqual(state.beds.length, 20, 'Should initialize with 20 beds');
  state.beds[0].diagnosis = 'Neonatal Jaundice';
  state.beds[1].diagnosis = 'Bronchiolitis';
  state.beds[2].diagnosis = 'PSBI / Neonatal Sepsis';
  state.beds[3].diagnosis = 'DKA';
  state.beds[4].diagnosis = 'Severe Acute Malnutrition (SAM)';

  const ranked = WR.prioritiseBeds(state.beds);
  assert.strictEqual(ranked.length, 5, 'Should include only the 5 occupied beds');
  assert.strictEqual(ranked[0].tier, 'RED');
  assert.strictEqual(ranked[0].bed.diagnosis, 'PSBI / Neonatal Sepsis');
  assert.strictEqual(ranked[1].tier, 'RED');
  assert.strictEqual(ranked[2].tier, 'RED');
  assert.strictEqual(ranked[3].tier, 'AMBER');
  assert.strictEqual(ranked[3].bed.diagnosis, 'Bronchiolitis');
  assert.strictEqual(ranked[4].tier, 'GREEN');
  assert.strictEqual(ranked[4].bed.diagnosis, 'Neonatal Jaundice');
  ranked.forEach(item => {
    assert.ok(item.reasonSource && item.reasonText, 'Every bed must have Why This Priority metadata');
  });
});

// Test 2: Live clinical stability override (Layer 2)
test('2. Live override: Unstable Bronchiolitis jumps to RED above Stable SAM; red flags override Stable', () => {
  const state = WR.createInitialState();
  state.beds[0].diagnosis = 'Severe Acute Malnutrition (SAM)';
  state.beds[0].acuity = 'STABLE';
  state.beds[1].diagnosis = 'Bronchiolitis';
  state.beds[1].acuity = 'UNSTABLE';
  state.beds[2].diagnosis = 'Neonatal Jaundice';
  state.beds[2].acuity = 'STABLE';
  state.beds[2].redFlags = ['convulsing_gcs']; // Red flag must override STABLE!

  const ranked = WR.prioritiseBeds(state.beds);
  assert.strictEqual(ranked[0].bed.diagnosis, 'Neonatal Jaundice', 'Active red flag chip must rank #1 RED even if acuity=STABLE');
  assert.strictEqual(ranked[0].tier, 'RED');
  assert.strictEqual(ranked[1].bed.diagnosis, 'Bronchiolitis', 'Unstable Bronchiolitis must jump to RED above Stable SAM');
  assert.strictEqual(ranked[1].tier, 'RED');
  assert.strictEqual(ranked[2].bed.diagnosis, 'Severe Acute Malnutrition (SAM)');
  assert.strictEqual(ranked[2].tier, 'GREEN');
});

// Test 3: Custom free-text diagnosis fallback
test('3. Custom free-text condition defaults to AMBER and maps to General Paediatric ABCDE template', () => {
  const state = WR.createInitialState();
  state.beds[0].diagnosis = 'Rare Undifferentiated Syndrome (Day 6 fever)';
  const ranked = WR.prioritiseBeds(state.beds);
  assert.strictEqual(ranked.length, 1);
  assert.strictEqual(ranked[0].tier, 'AMBER');
  assert.strictEqual(ranked[0].isCustom, true);
  assert.strictEqual(ranked[0].profile.id, 'general-abcde');
  assert.ok(ranked[0].profile.checklist.length >= 4, 'ABCDE fallback must include structured checklist');
});

// Test 4: HUB_CALC.requireWeight safety bounds (0.4–130 kg) & no assumed weights
test('4. Weight validation enforces 0.4–130 kg and never injects assumed weights into linked calculators', () => {
  assert.strictEqual(WR.validateWeight('').empty, true);
  assert.strictEqual(WR.validateWeight('').valid, false);
  assert.strictEqual(WR.validateWeight('0.3').valid, false);
  assert.strictEqual(WR.validateWeight('0').valid, false);
  assert.strictEqual(WR.validateWeight('-5').valid, false);
  assert.strictEqual(WR.validateWeight('131').valid, false);
  assert.strictEqual(WR.validateWeight('0.4').valid, true);
  assert.strictEqual(WR.validateWeight('12.5').valid, true);
  assert.strictEqual(WR.validateWeight('130').valid, true);

  // Test openLinkedTool with invalid/blank weight -> must NOT call PATIENT_CTX.set
  const state = WR.loadState();
  state.beds[0].diagnosis = 'DKA';
  state.beds[0].weightKg = '';
  WR.saveState(state);
  lastPatientCtxPatch = null;
  lastNavigatedView = null;
  WR.openLinkedTool(state.beds[0].id, 'fluids-dka', 'dka');
  assert.strictEqual(lastNavigatedView, 'fluids-dka');
  assert.strictEqual(lastPatientCtxPatch, null, 'Must NOT pass blank/default weight to PATIENT_CTX');

  // Test openLinkedTool with valid weight -> must pass exact weight
  state.beds[0].weightKg = '18.5';
  WR.saveState(state);
  WR.openLinkedTool(state.beds[0].id, 'fluids-dka', 'dka');
  assert.deepStrictEqual(lastPatientCtxPatch, { weightKg: 18.5 });
});

// Test 5: Zero-Invention Draft Clinical Note
test('5. Draft SOAP note has DRAFT banner, outputs NOT DOCUMENTED for blanks, and includes only checked items', () => {
  const bed = WR.createEmptyBed(3);
  bed.diagnosis = 'Acute Asthma';
  bed.weightKg = '14';
  bed.details.obs = 'SpO2 91% RA, RR 44, HR 148';
  const profile = WR.resolveConditionProfile(bed.diagnosis).profile;
  bed.checklistChecked[profile.checklist[0].id] = true;

  const note = WR.generateDraftNote(bed);
  assert.ok(note.includes('DRAFT — REVIEW BEFORE FILING'), 'Must include mandatory DRAFT banner');
  assert.ok(note.includes('14 kg'), 'Must include valid weight');
  assert.ok(note.includes('SpO2 91% RA, RR 44, HR 148'), 'Must include entered observations');
  assert.ok(note.includes('Overnight Events: NOT DOCUMENTED'), 'Blank overnight events must say NOT DOCUMENTED');
  assert.ok(note.includes('Investigation Results: NOT DOCUMENTED'), 'Blank results must say NOT DOCUMENTED');
  assert.ok(note.includes('[x] ' + profile.checklist[0].domain), 'Must include checked checklist item');
  assert.ok(!note.includes('[x] ' + profile.checklist[1].domain), 'Must NOT include unchecked checklist items');
});

// Test 6: Flexible beds (21+), manual clinician override, persistence & End Rounds
test('6. Supports adding Bed 21+, manual priority override, localStorage persistence, and End Rounds clear', () => {
  WR.endRounds(true);
  let state = WR.loadState();
  assert.strictEqual(state.beds.length, 20);
  WR.addBed();
  state = WR.loadState();
  assert.strictEqual(state.beds.length, 21, 'Should support adding Bed 21+');

  state.beds[0].diagnosis = 'Neonatal Jaundice';
  state.beds[1].diagnosis = 'DKA';
  WR.saveState(state);

  // Move Bed 1 (Jaundice, currently #2) up to #1 via manual override
  WR.movePrioritisedBed(state.beds[0].id, -1);
  state = WR.loadState();
  const overridden = WR.prioritiseBeds(state.beds, state.prioritisedOrder);
  assert.strictEqual(overridden[0].bed.id, state.beds[0].id, 'Manual override should place Bed 1 first');

  // Render full UI across all 4 stages without throwing
  ['entry', 'prioritised', 'card', 'management'].forEach(st => {
    WR.setStage(st, state.beds[0].id);
    const html = WR.renderView();
    assert.ok(typeof html === 'string' && html.length > 500, `Stage ${st} must render valid HTML`);
  });

  // End rounds clears all beds
  WR.endRounds(true);
  state = WR.loadState();
  assert.strictEqual(state.beds.filter(WR.isBedOccupied).length, 0, 'End Rounds must clear all occupied beds');
  assert.strictEqual(state.stage, 'entry');
});

// Test 7: All 13 core SA conditions have complete clinical profiles & SA STG references
test('7. All 13 core SA conditions have complete checklists, stewardship, criteria, tools & SA STG provenance', () => {
  assert.ok(DATA.CONDITIONS.length >= 13, 'Must have all 13 core SA paediatric conditions');
  DATA.CONDITIONS.forEach(c => {
    assert.ok(c.whatMattersToday && c.whatMattersToday.mainProblem, `${c.id}: missing whatMattersToday`);
    assert.ok(Array.isArray(c.checklist) && c.checklist.length >= 4, `${c.id}: missing checklist`);
    assert.ok(c.investigations && c.investigations.indicated.length >= 1, `${c.id}: missing indicated ix`);
    assert.ok(c.investigations && c.investigations.avoidRoutine.length >= 1, `${c.id}: missing avoidRoutine`);
    assert.ok(Array.isArray(c.escalationTriggers) && c.escalationTriggers.length >= 1, `${c.id}: missing escalation`);
    assert.ok(Array.isArray(c.dischargeCriteria) && c.dischargeCriteria.length >= 1, `${c.id}: missing discharge`);
    assert.ok(Array.isArray(c.references) && c.references.length >= 1, `${c.id}: missing references`);
    assert.ok(Array.isArray(c.linkedTools) && c.linkedTools.length >= 1, `${c.id}: missing linkedTools`);
  });
});


// Test 8: Popup fast-entry -> Start Round jumps straight to Patient #1 -> Mark Reviewed & Next advances to #2
test('8. Popup renders Beds 1-20, Start Round jumps directly to #1 priority patient, and Next advances to #2', () => {
  WR.endRounds(true);
  let state = WR.loadState();
  const popupHtml = WR.renderPopupHtml(state);
  assert.ok(popupHtml.includes('Bed 1') && popupHtml.includes('Bed 20'), 'Popup must list Beds 1 to 20');
  assert.ok(popupHtml.includes('Start Round'), 'Popup must include Start Round CTA');

  // Enter only diagnoses: Bed 1 = Neonatal Jaundice (GREEN), Bed 4 = DKA (RED), Bed 7 = Bronchiolitis (AMBER)
  WR.onPopupDiagnosisInput(state.beds[0].id, 'Neonatal Jaundice');
  WR.onPopupDiagnosisInput(state.beds[3].id, 'DKA');
  WR.onPopupDiagnosisInput(state.beds[6].id, 'Bronchiolitis');

  WR.startRounds();
  state = WR.loadState();
  assert.strictEqual(state.stage, 'card', 'Start Round must jump straight into Patient #1 workup card');
  assert.strictEqual(state.activeBedId, state.beds[3].id, 'Patient #1 must be Bed 4 (DKA - RED)');

  // Now complete Bed 4 and tap Mark Reviewed & Next -> must jump to Bed 7 (Bronchiolitis - AMBER)
  WR.markReviewedAndNext(state.beds[3].id);
  state = WR.loadState();
  assert.strictEqual(state.activeBedId, state.beds[6].id, 'Next patient must be Bed 7 (Bronchiolitis - AMBER)');
  assert.strictEqual(state.stage, 'card');
});


test('9. Dynamic engine enforces zero default weight (0.4–130 kg) on live doses', () => {
  const p = WR.resolveConditionProfile('Pneumonia');
  const bBlank = WR.createEmptyBed(1);
  bBlank.diagnosis = 'Pneumonia';
  bBlank.weightKg = '';
  const evBlank = WR.evaluateCondition(bBlank, p.profile);
  assert.strictEqual(evBlank.weightCheck.valid, false);
  assert.ok(evBlank.weightCheck.error.includes('0.4–130 kg'));
  assert.strictEqual(evBlank.doseLines.length, 0);
});

test('10. Acute Asthma escalation computes IV MgSO4 (max 2 g) & flags life-threatening status', () => {
  const p = WR.resolveConditionProfile('Acute Asthma');
  const bed = WR.createEmptyBed(2);
  bed.diagnosis = 'Acute Asthma';
  bed.weightKg = '50';
  bed.dynamicInputs = { speechWob: 'Silent Chest / Exhausted', sabaSpacing: 'Continuous', potassium: '3.1' };
  const ev = WR.evaluateCondition(bed, p.profile);
  assert.ok(ev.doseLines.some(d => d.drug.includes('MgSO') && d.calcText.includes('2000 mg')), 'MgSO4 must cap at 2000 mg');
  assert.ok(ev.optimisations.some(o => o.severity === 'CRITICAL' && o.title.includes('Life-Threatening')));
  assert.ok(ev.optimisations.some(o => o.title.includes('Hypokalaemia')));
});

test('11. Cardiac lesion switcher reconfigures targets & drugs (VSD vs TOF vs Duct-Dependent)', () => {
  const p = WR.resolveConditionProfile('VSD');
  const bVsd = WR.createEmptyBed(3);
  bVsd.weightKg = '5'; bVsd.subtypeId = 'lr-shunt';
  const evVsd = WR.evaluateCondition(bVsd, p.profile);
  assert.ok(evVsd.doseLines.some(d => d.drug.includes('Furosemide')));

  const bTof = WR.createEmptyBed(4);
  bTof.weightKg = '8'; bTof.subtypeId = 'tof'; bTof.dynamicInputs = { spo2: '72', hb: '9.0' };
  const evTof = WR.evaluateCondition(bTof, p.profile);
  assert.ok(evTof.optimisations.some(o => o.title.includes('75–85%')));
  assert.ok(evTof.optimisations.some(o => o.title.includes('Hb <10')));

  const bDuct = WR.createEmptyBed(5);
  bDuct.weightKg = '3.2'; bDuct.subtypeId = 'duct-dep';
  const evDuct = WR.evaluateCondition(bDuct, p.profile);
  assert.ok(evDuct.doseLines.some(d => d.drug.includes('Prostin')));
  assert.ok(evDuct.optimisations.some(o => o.title.includes('APNOEA')));
});

test('12. AKI calculates SI Revised Schwartz (36.5) — never US 0.413 — and stages KDIGO', () => {
  const p = WR.resolveConditionProfile('AKI');
  const bed = WR.createEmptyBed(6);
  bed.weightKg = '12';
  bed.subtypeId = 'aki';
  bed.dynamicInputs = { scr: '100', baselineScr: '40', heightCm: '100', potassium: '6.1' };
  const ev = WR.evaluateCondition(bed, p.profile);
  const egfrLine = ev.doseLines.find(d => d.drug.includes('Schwartz'));
  assert.ok(egfrLine && egfrLine.calcText.includes('36.5'), 'Must calculate 36.5 * 100 / 100 = 36.5');
  assert.ok(ev.optimisations.some(o => o.title.includes('KDIGO Stage 2')));
  assert.ok(ev.optimisations.some(o => o.title.includes('Hyperkalaemia')));
});

test('13. SAM catches Iron-in-Stabilisation trap & Kawasaki flags 11-month live vaccine deferral', () => {
  const pSam = WR.resolveConditionProfile('SAM');
  const bSam = WR.createEmptyBed(7);
  bSam.weightKg = '7';
  bSam.dynamicInputs = { oedema: '+++', samPhase: 'Stabilisation (F-75)', onIron: 'Yes', hrRrRising: 'Yes' };
  const evSam = WR.evaluateCondition(bSam, pSam.profile);
  assert.ok(evSam.optimisations.some(o => o.title.includes('STOP IRON')));
  assert.ok(evSam.optimisations.some(o => o.title.includes('STOP IV FLUIDS')));
  assert.ok(evSam.doseLines.some(d => d.drug.includes('F-75') && d.calcText.includes('700 mL/day')), '+++ oedema = 100 mL/kg/d');

  const pKd = WR.resolveConditionProfile('Kawasaki');
  const bKd = WR.createEmptyBed(8);
  bKd.weightKg = '10';
  const evKd = WR.evaluateCondition(bKd, pKd.profile);
  assert.ok(evKd.optimisations.some(o => o.title.includes('11 Months')));
  assert.ok(evKd.doseLines.some(d => d.drug.includes('IVIG') && d.calcText.includes('20.0 g')));
});

test('14. SCAN hard-locks discharge until Form 22 & Safe Place confirmed; custom fallback computes 4/2/1', () => {
  const pScan = WR.resolveConditionProfile('Suspected NAI');
  const bScan = WR.createEmptyBed(9);
  bScan.weightKg = '15';
  bScan.dynamicInputs = { safePlaceConfirmed: 'No', form22Done: 'No' };
  const evScan = WR.evaluateCondition(bScan, pScan.profile);
  assert.strictEqual(evScan.dischargeGate.hardLocked, true, 'SCAN must hard-lock discharge');
  assert.strictEqual(evScan.dischargeGate.ready, false);

  const pGen = WR.resolveConditionProfile('Rare Undifferentiated Syndrome XYZ');
  assert.strictEqual(pGen.profile.id, 'general-abcde');
  const bGen = WR.createEmptyBed(10);
  bGen.weightKg = '10';
  const evGen = WR.evaluateCondition(bGen, pGen.profile);
  assert.ok(evGen.doseLines.some(d => d.drug.includes('4/2/1') && d.calcText.includes('41.7 mL/h')));
});

console.log(`\nSummary: ${passed}/14 tests passed.`);
if (process.exitCode) process.exit(1);
