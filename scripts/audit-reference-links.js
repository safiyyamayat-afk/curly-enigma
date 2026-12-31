#!/usr/bin/env node
/* Step 4: Automated Broken-Link & Completeness Audit — Mayat Study Hub v36.0 */
'use strict';

const fs = require('fs');
const path = require('path');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');
const UPLOAD_DIR = '/working_dir/c_9c43407fce8bd94e/user_uploaded_files/ttl=63d/user_uploaded';

global.window = {};
global.localStorage = { _d: {}, getItem(k) { return this._d[k] || null; }, setItem(k, v) { this._d[k] = String(v); }, removeItem(k) { delete this._d[k]; } };

eval(fs.readFileSync(path.join(ROOT, 'assets/data/hub-db.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'assets/data/hub-chbah-2024.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'assets/data/hub-reference-library.js'), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'assets/js/reference-library-module.js'), 'utf8'));

const lib = window.HUB_REF_LIBRARY;
const REF = window.REF_LIB;

console.log('=== MAYAT STUDY HUB v36.0 — REFERENCE LINK & COMPLETENESS AUDIT ===');

// 1. Verify 100% of uploaded reference docs are in HUB_REF_LIBRARY
const uploadedDocs = fs.readdirSync(UPLOAD_DIR)
  .filter(f => /\.(pdf|pptx|docx|doc)$/i.test(f))
  .sort();
const libFilenames = new Set(lib.entries.map(e => e.filename));
const SUPERSEDED_MAP = {
  'Paediatric-STGs-and-EML-2025-2029-Review-Cycle_Updated-March-2026.pdf': 'Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf'
};
const missingFromLib = uploadedDocs.filter(f => !libFilenames.has(f) && !(SUPERSEDED_MAP[f] && libFilenames.has(SUPERSEDED_MAP[f])));
assert.strictEqual(missingFromLib.length, 0, `Missing from Master Reference Library: ${missingFromLib.join(', ')}`);
console.log(`  PASS [1/5]: 100% of uploaded reference files cataloged (${uploadedDocs.length}/${uploadedDocs.length})`);

// 2. Verify MASTER_REFERENCE_LIBRARY.md contains every single Source ID
const md = fs.readFileSync(path.join(ROOT, 'MASTER_REFERENCE_LIBRARY.md'), 'utf8');
const missingFromMd = lib.entries.filter(e => !md.includes(`\`${e.id}\``));
assert.strictEqual(missingFromMd.length, 0, `Missing from MASTER_REFERENCE_LIBRARY.md: ${missingFromMd.map(e => e.id).join(', ')}`);
console.log(`  PASS [2/5]: MASTER_REFERENCE_LIBRARY.md lists all ${lib.entries.length} Source IDs`);

// 3. Verify 100% of CHBAH 2024 / Sono / Nuttall / WHO citations resolve to a valid Source ID & #page=X URL
const audit = REF.runLiveAudit();
assert.strictEqual(audit.unresolved.length, 0, `Unresolved citations: ${JSON.stringify(audit.unresolved.slice(0, 5))}`);
console.log(`  PASS [3/5]: 100% of CHBAH/Sono/Nuttall/WHO citations resolve cleanly (${audit.resolvedCitations}/${audit.totalCitations}, 0 broken)`);

// 4. Verify 100% of HUB_DB MCQ source_document fields resolve cleanly
assert.strictEqual(audit.dbDocsResolved, audit.dbDocsChecked, `Unresolved HUB_DB docs: ${audit.dbDocsChecked - audit.dbDocsResolved}`);
console.log(`  PASS [4/5]: 100% of HUB_DB MCQ source PDFs resolve cleanly (${audit.dbDocsResolved}/${audit.dbDocsChecked}, 0 broken)`);

// 5. Verify CHBAH Part 1..4 page-offset routing & zero-404 default listing mode
const p1 = REF.resolveCitation('[CHBAH | 2024 | AKI | p. 23]');
const p2 = REF.resolveCitation('[CHBAH | 2024 | DKA | p. 107]');
const p3 = REF.resolveCitation('[CHBAH | 2024 | SAM | p. 178]');
const p4 = REF.resolveCitation('[CHBAH | 2024 | Sepsis | p. 228]');
assert.strictEqual(p1.url, '', `Expected zero-404 empty default URL for P1, got: ${p1.url}`);
assert.strictEqual(p1.entry.id, 'CHBAH-2024-P1'); assert.strictEqual(p1.pdfPage, 23);
assert.strictEqual(p2.entry.id, 'CHBAH-2024-P2'); assert.strictEqual(p2.pdfPage, 42);
assert.strictEqual(p3.entry.id, 'CHBAH-2024-P3'); assert.strictEqual(p3.pdfPage, 42);
assert.strictEqual(p4.entry.id, 'CHBAH-2024-P4'); assert.strictEqual(p4.pdfPage, 41);
console.log('  PASS [5/5]: CHBAH 2024 Part 1–4 exact page offsets (23/42/42/41) & zero-404 default mode verified');

console.log(`\nCOMPLETENESS SUMMARY: ${audit.integrated} Integrated | ${audit.pending.length} Cataloged — Pending Full Extraction | 0 Broken Links`);
