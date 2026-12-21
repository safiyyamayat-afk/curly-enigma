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
  state.beds[0].diagnosis = 'Kawasaki Disease (Day 6 fever)';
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
  assert.strictEqual(DATA.CONDITIONS.length, 13, 'Must have all 13 core SA paediatric conditions');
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

console.log(`\nSummary: ${passed}/7 tests passed.`);
if (process.exitCode) process.exit(1);
