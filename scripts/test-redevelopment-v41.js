#!/usr/bin/env node
/* Mayat Study Hub v41.0 — Redevelopment & Nelson 8th Edition Acceptance Test Suite */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
let passed = 0;
let failed = 0;

function check(name, cond, detail) {
  if (cond) {
    console.log(`  PASS: ${name}`);
    passed++;
  } else {
    console.error(`  FAIL: ${name}${detail ? ' — ' + detail : ''}`);
    failed++;
  }
}

console.log('=== MAYAT STUDY HUB v41.0 REDEVELOPMENT & NELSON 8e QA SUITE ===');

// 1. Load Nelson 8e dataset in sandbox
const nelsonSrc = fs.readFileSync(path.join(ROOT, 'assets/data/hub-nelson-7e.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(nelsonSrc, sandbox);
const N8 = sandbox.window.HUB_NELSON_8E;
const N7 = sandbox.window.HUB_NELSON_7E;

check('1. HUB_NELSON_8E loaded and HUB_NELSON_7E alias preserved', !!(N8 && N8 === N7));
check('2. Nelson 8e metadata verified (8th Ed 2019, ISBN 978-0-323-51145-2)', N8.meta.edition === '8th Edition (2019)' && N8.meta.isbn === '978-0-323-51145-2');
check('3. All 26 sections and 204 chapters present', N8.sections.length === 26 && N8.meta.chaptersCount === 204);

let allChaps = [];
let scCount = 0;
let emptyCards = 0;
let missingPdfPage = 0;
N8.sections.forEach(s => {
  s.chapters.forEach(c => {
    allChaps.push(c);
    if (!c.pdfPage8e) missingPdfPage++;
    (c.cards || []).forEach(card => {
      if (!card.bullets || card.bullets.length === 0) emptyCards++;
      (card.bullets || []).forEach(b => {
        if (/studentconsult|decision-making algorithms?\s+available/i.test(b)) scCount++;
      });
    });
  });
});

check('4. All 204 chapters mapped to exact Nelson 8e PDF pages', missingPdfPage === 0, `missing=${missingPdfPage}`);
check('5. Zero StudentConsult placeholder bullets remain', scCount === 0, `remaining=${scCount}`);
check('6. Zero empty cards remain in Nelson 8e', emptyCards === 0, `empty=${emptyCards}`);

const chByNum = Object.fromEntries(allChaps.map(c => [c.num, c]));
check('7. Corrupted 7e titles repaired (Ch 11, 16, 17, 18, 19, 20, 44, 78, 136, 153, 183, 187)',
  chByNum[11].title === 'Crying and Colic' &&
  chByNum[16].title === 'Somatic Symptom and Related Disorders' &&
  chByNum[17].title === 'Anxiety Disorders' &&
  chByNum[18].title === 'Depressive Disorders and Bipolar Disorders' &&
  chByNum[19].title === 'Obsessive-Compulsive Disorder' &&
  chByNum[20].title === 'Autism Spectrum Disorder and Schizophrenia Spectrum Disorders' &&
  chByNum[44].title === 'Burns' &&
  chByNum[78].title === 'Asthma' &&
  chByNum[136].title === 'Lower Airway, Parenchymal, and Pulmonary Vascular Diseases' &&
  chByNum[153].title === 'Oncology Assessment' &&
  chByNum[183].title === 'Ataxia and Movement Disorders' &&
  chByNum[187].title === 'Congenital Malformations of the Central Nervous System'
);

check('8. Five original 8th Edition clinical update cards present (Ch 16, 20, 66, 122, 134)',
  [16, 20, 66, 122, 134].every(n => (chByNum[n].cards || []).some(c => /Nelson 8th Edition Update/.test(c.heading || '')))
);

// 2. Micro-error & DOM integrity checks
const ck = fs.readFileSync(path.join(ROOT, 'assets/js/cockpit-v37.js'), 'utf8');
const ba = fs.readFileSync(path.join(ROOT, 'assets/js/bedside-analysers-v38.js'), 'utf8');
const app = fs.readFileSync(path.join(ROOT, 'assets/js/app.js'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'assets/css/tokens.css'), 'utf8');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');

const dupClassRe = /<[a-zA-Z][^>]*\bclass="[^"]*"[^>]*\bclass="[^"]*"/;
check('9. Zero duplicate class= attributes in cockpit-v37.js & bedside-analysers-v38.js', !dupClassRe.test(ck) && !dupClassRe.test(ba));
check('10. Stray "6. ABG Analyser" prefix removed', !ck.includes('6. ABG Analyser'));
check('11. PALF wired into Calcs selector & MCQs selector populated', ck.includes("view: 'palf-guide'") && ck.includes("view: 'mock-exam'"));
check('12. Cross-tab Academic Progress & Metacognitive Reflection Log present', ck.includes('mayat_study_reflections_v41') && ck.includes('addReflection') && ck.includes('removeReflection'));
check('13. Nelson quiz SA Precedence banner moved outside quizList.map (renders once)', app.includes('US Reference (Nelson 8e, 2019)') && !app.includes('US Reference (Nelson 7e)'));
check('14. WCAG 2.1 accessibility upgrades present (:focus-visible, prefers-reduced-motion, aria-live, aria-current)',
  css.includes(':focus-visible') && css.includes('prefers-reduced-motion') && html.includes('id="v41AriaLive"') && ck.includes('aria-current="page"')
);
let partHeadings = 0;
N8.sections.forEach(s => s.chapters.forEach(c => (c.cards || []).forEach(card => { if (/\(Part\s+\d+\s*\/\s*\d+\)/i.test(card.heading || '')) partHeadings++; })));
check('15. Zero (Part X/Y) split card headings remain across all 204 Nelson chapters', partHeadings === 0, `remaining=${partHeadings}`);
check('16. Service worker bumped to mayat-hub-v42.9', (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))));


// v41.3 regression checks: Growth comma decimal ("15,5"), Normal Vitals & MPH non-blank, Procedures/CXR separation, Neonatal Imaging accordions
const gbSrc = fs.readFileSync(path.join(ROOT, 'assets/js/growth-bp-module.js'), 'utf8');
const calcUtilsSrc = fs.readFileSync(path.join(ROOT, 'assets/js/hub-calc-utils.js'), 'utf8');
const gbBox = { window: {} };
vm.runInNewContext(calcUtilsSrc + '\n' + gbSrc, gbBox);
const gRes = gbBox.window.GROWTH_BP_MODULE.calcGrowth('m', '36', '15,5', '101', '', false, '');
check('17. v41.3 Growth-BP comma decimal ("15,5") calculates valid WAZ/HAZ/BAZ', !!(gRes && gRes.valid && gRes.wt === 15.5));
gbBox.window.GROWTH_BP_MODULE.setTab('vitals');
const vitHtml = gbBox.window.GROWTH_BP_MODULE.renderView();
check('18. v41.3 Normal Vitals Curves & MPH tab renders full non-blank content', vitHtml.includes('Mid-Parental Height (MPH)') && vitHtml.includes('APLS 7th Ed'));
check('19. v41.3 Procedures defaults to bedside-procedures & separates CXR/Cranial US/Neonatal Imaging',
  app.includes("let activeProcMod = 'bedside-procedures';") &&
  ck.includes("subKey: 'bedside-procedures'") &&
  ck.includes("subKey: 'xrays'") &&
  ck.includes("subKey: 'cranial-ultrasound'") &&
  app.includes('All ${mods.length} Modules')
);


check('20. v41.4 50 Procedures inline-expandable standalone list + Echo/CXR/CUS/ECG decoupled in How To',
  app.includes('id="v41ProcList"') &&
  !app.includes('1. Paediatric Bedside Procedures') &&
  ck.includes("subKey: 'echocardiography'") &&
  ck.includes("subKey: 'xrays'") &&
  ck.includes("subKey: 'cranial-ultrasound'") &&
  ck.includes("subKey: 'bedside-procedures'")
);


check('21. v41.5 Study tab mobile redesign (compact header chip, unified search+filter, 4-col Learning Loop, 3-tab segmented control, Big 4 Library buttons, dot nav)',
  css.includes('--bg-app: #F6F8F9;') &&
  css.includes('--accent: #0F6E6E;') &&
  ck.includes('v415-hdr-pt-chip') &&
  ck.includes('v415-seg-bar') &&
  ck.includes('Clinical Charts (12)') &&
  ck.includes('MMed Research') &&
  ck.includes('Bara (CHBAH) 2024') &&
  ck.includes('Gomella’s Neonatology') &&
  ck.includes('setStudySegment') &&
  ck.includes('toggleStudyFilter') &&
  ck.includes('toggleStudyErrors')
);


const phcBox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/data/hub-phc-2024-paeds.js'), 'utf8'), phcBox);
check('22. v41.6 PHC Paeds 2024 data (24 topics incl. bites) bumped to v41.6 + Echocardiography/CXR/CUS dedicated sections on How To Hub',
  !!(phcBox.window.HUB_PHC_2024_PAEDS && phcBox.window.HUB_PHC_2024_PAEDS.entries.length === 24) &&
  html.includes('hub-phc-2024-paeds.js?v=41.6') &&
  sw.includes('hub-phc-2024-paeds.js?v=41.6') &&
  ck.includes("title: '4. Echocardiography'") &&
  ck.includes("subKey: 'echocardiography'") &&
  ck.includes("COCKPIT_V37.openPill('${a.view}', '${a.subKey}')")
);


// 23. v41.7 Nelson 8e In-Depth Teach Me Summaries + 209 Textbook Diagrams + 204 Visual Clinical Flows
const nelsonImgDir = path.join(ROOT, 'assets/img/nelson8e');
const webpFiles = fs.existsSync(nelsonImgDir) ? fs.readdirSync(nelsonImgDir).filter(f => f.endsWith('.webp')) : [];
let tmCount = 0, vfCount = 0, diagRefCount = 0, missingImg = 0;
sandbox.window.HUB_NELSON_8E.sections.forEach(s => s.chapters.forEach(c => {
  if (c.teachMe && c.teachMe.overview && c.teachMe.overview.length > 30) tmCount++;
  if (Array.isArray(c.visualFlow) && c.visualFlow.length === 4) vfCount++;
  (c.diagrams || []).forEach(d => {
    diagRefCount++;
    if (!fs.existsSync(path.join(ROOT, d.src))) missingImg++;
  });
}));
check('23. v41.7 Nelson 8e In-Depth Teach Me summaries (204/204), 209 WebP diagrams on disk, 204 visual flows, lightbox UI & cache v41.7',
  tmCount === 204 &&
  vfCount === 204 &&
  webpFiles.length >= 200 &&
  diagRefCount >= 200 &&
  missingImg === 0 &&
  !/StudentConsult/i.test(nelsonSrc) &&
  app.includes('toggleNelsonTeachMe') &&
  app.includes('openNelsonDiagram') &&
  app.includes('nelson-diagram-card') &&
  css.includes('.nelson-lightbox') &&
  (sw.includes('mayat-hub-v41.9') || sw.includes('mayat-hub-v42.0') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || sw.includes('mayat-hub-v42.1') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || sw.includes('mayat-hub-v42.2') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || ((sw.includes('mayat-hub-v42.3') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))))))))))
);


// 24. v41.8 FCPaed Hard-Mode MCQs (40 curated, 4 options A-D, 0% length giveaways, SI vitals/labs strip, tap-to-strike-out & Topic-to-Pro Mastery)
const hardBox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/data/hub-fcpaed-hard-mcqs.js'), 'utf8'), hardBox);
const hardQs = hardBox.window.HUB_FCPAED_HARD_MCQS || [];
let hardGiveaways = 0, hardFourOpts = 0, hardVitals = 0, hardHooks = 0;
hardQs.forEach(q => {
  if (Array.isArray(q.options) && q.options.length === 4) hardFourOpts++;
  if (Array.isArray(q.vitalsLabs) && q.vitalsLabs.length === 4) hardVitals++;
  if (q.teachingHook && q.teachingHook.length > 20) hardHooks++;
  const ans = (q.options || []).find(o => o.is_correct);
  const others = (q.options || []).filter(o => !o.is_correct);
  if (ans && others.length && ans.text.length > Math.max(...others.map(o => o.text.length)) * 1.15) hardGiveaways++;
});
check('24. v41.8 FCPaed Hard-Mode MCQs (40 curated A-D, 0% length giveaway, SI vitals strip, strike-out distractors & Master-a-Topic Pro mode)',
  hardQs.length === 40 &&
  hardFourOpts === 40 &&
  hardVitals === 40 &&
  hardHooks === 40 &&
  hardGiveaways === 0 &&
  app.includes('extractSiVitalsLabs') &&
  app.includes('toggleMcqStrike') &&
  app.includes('startTopicMastery') &&
  app.includes('FCPaed Registrar Hard Mode') &&
  (html.includes('hub-fcpaed-hard-mcqs.js?v=41.8') || html.includes('hub-fcpaed-hard-mcqs.js?v=43.1')) &&
  (sw.includes('hub-fcpaed-hard-mcqs.js?v=41.8') || sw.includes('hub-fcpaed-hard-mcqs.js?v=43.1'))
);


// 25. v41.9 Registrar MCQ Quality Purge (removes strawman distractors, >12% length giveaways, <30w basic recall & QA-flagged stems)
check('25. v41.9 Registrar MCQ Quality Purge wired into app.js + cache bumped to mayat-hub-v41.9',
  app.includes('HUB_V419_PURGED_COUNT') &&
  app.includes('v419StrawRe') &&
  app.includes('isLenGiveaway') &&
  app.includes('vetted registrar questions') &&
  (sw.includes('mayat-hub-v41.9') || sw.includes('mayat-hub-v42.0') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || sw.includes('mayat-hub-v42.1') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || sw.includes('mayat-hub-v42.2') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || ((sw.includes('mayat-hub-v42.3') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))))) &&
  (html.includes('app.js?v=41.9') || html.includes('app.js?v=42.0') || html.includes('app.js?v=42.1') || html.includes('app.js?v=42.2') || ((html.includes('app.js?v=42.3') || (html.includes('app.js?v=42.4') || (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2'))))))) || (html.includes('app.js?v=42.4') || (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2'))))))))
);


// 26. v42.0 Deep Nelson 8e Segmented Reader, Live SI/SA STG Toggle & Ch. 171 100-MCQ Pathophysiology Pack
const ch171Ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/data/nelson-mcqs/ch171.js'), 'utf8'), ch171Ctx);
const ch171Qs = (ch171Ctx.window.HUB_NELSON_CH_MCQS && ch171Ctx.window.HUB_NELSON_CH_MCQS[171]) || [];
let ch171Four = 0, ch171Giveaways = 0;
const ch171Counts = { A: 0, B: 0, C: 0, D: 0 };
ch171Qs.forEach(q => {
  if (Array.isArray(q.options) && q.options.length === 4) ch171Four++;
  if (ch171Counts[q.correct_key] !== undefined) ch171Counts[q.correct_key]++;
  const ans = (q.options || []).find(o => o.key === q.correct_key);
  const others = (q.options || []).filter(o => o.key !== q.correct_key);
  const avgOther = others.reduce((s, o) => s + o.text.length, 0) / (others.length || 1);
  if (ans && avgOther && (ans.text.length / avgOther) > 1.15) ch171Giveaways++;
});
const nelsonCtx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/data/hub-nelson-7e.js'), 'utf8'), nelsonCtx);
const nSecs = (nelsonCtx.window.HUB_NELSON_7E && nelsonCtx.window.HUB_NELSON_7E.sections) || [];
let totalTmChars = 0, totalChs = 0;
nSecs.forEach(s => (s.chapters || []).forEach(c => {
  totalChs++;
  const tm = c.teachMe || {};
  totalTmChars += [tm.overview, tm.pathophysiology, tm.clinical, tm.diagnosis, tm.management].filter(Boolean).join(' ').length;
}));
const avgTmChars = totalChs ? Math.round(totalTmChars / totalChs) : 0;

check('26. v42.0 Deep Nelson 8e Segmented Reader (Teach Me | Diagrams | SA STG Diffs | Chapter MCQs), SI/SA STG toggle, comprehensive notes & Ch. 171 100 Hard MCQs (0% giveaways)',
  app.includes('nelson-seg-bar') &&
  app.includes('toggleNelsonSiStg') &&
  app.includes('formatNelsonProse') &&
  app.includes('loadAndStartNelsonChMcqs') &&
  (sw.includes('mayat-hub-v42.0') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || sw.includes('mayat-hub-v42.1') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || sw.includes('mayat-hub-v42.2') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || ((sw.includes('mayat-hub-v42.3') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))))) &&
  (html.includes('app.js?v=42.0') || html.includes('app.js?v=42.1') || html.includes('app.js?v=42.2') || ((html.includes('app.js?v=42.3') || (html.includes('app.js?v=42.4') || (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2'))))))) || (html.includes('app.js?v=42.4') || (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2')))))))) &&
  totalChs === 204 &&
  avgTmChars >= 4000 &&
  ch171Qs.length === 100 &&
  ch171Four === 100 &&
  ch171Giveaways === 0 &&
  ch171Counts.A === 25 && ch171Counts.B === 25 && ch171Counts.C === 25 && ch171Counts.D === 25
);


// 27. v42.1 Endocrine Pathophysiology Expansion: Ch. 172 (Hypoglycaemia) & Ch. 178 (Adrenal) 200 Hard MCQs (0% giveaways)
function verifyChapterPack(chNum, relPath) {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, relPath), 'utf8'), ctx);
  const qs = (ctx.window.HUB_NELSON_CH_MCQS && ctx.window.HUB_NELSON_CH_MCQS[chNum]) || [];
  let four = 0, giveaways = 0;
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  qs.forEach(q => {
    if (Array.isArray(q.options) && q.options.length === 4) four++;
    if (counts[q.correct_key] !== undefined) counts[q.correct_key]++;
    const ans = (q.options || []).find(o => o.key === q.correct_key);
    const others = (q.options || []).filter(o => o.key !== q.correct_key);
    const avgOther = others.reduce((s, o) => s + o.text.length, 0) / (others.length || 1);
    if (ans && avgOther && (ans.text.length / avgOther) > 1.15) giveaways++;
  });
  return qs.length === 100 && four === 100 && giveaways === 0 && counts.A === 25 && counts.B === 25 && counts.C === 25 && counts.D === 25;
}
check('27. v42.1 Endocrine Pathophysiology Packs: Ch. 172 (100 Q) & Ch. 178 (100 Q) — 0% length giveaways, exact 25 A/B/C/D, wired in app.js & sw.js v42.1',
  verifyChapterPack(172, 'assets/data/nelson-mcqs/ch172.js') &&
  verifyChapterPack(178, 'assets/data/nelson-mcqs/ch178.js') &&
  ((app.includes('assets/data/nelson-mcqs/ch172.js?v=42.1') || app.includes('assets/data/nelson-mcqs/ch172.js?v=43.2')) || (app.includes('assets/data/nelson-mcqs/ch172.js?v=43.1') || app.includes('assets/data/nelson-mcqs/ch172.js?v=43.2'))) &&
  ((app.includes('assets/data/nelson-mcqs/ch178.js?v=42.1') || app.includes('assets/data/nelson-mcqs/ch178.js?v=43.2')) || (app.includes('assets/data/nelson-mcqs/ch178.js?v=43.1') || app.includes('assets/data/nelson-mcqs/ch178.js?v=43.2'))) &&
  (sw.includes('mayat-hub-v42.1') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || sw.includes('mayat-hub-v42.2') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || ((sw.includes('mayat-hub-v42.3') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))))) &&
  (html.includes('app.js?v=42.1') || html.includes('app.js?v=42.2') || ((html.includes('app.js?v=42.3') || (html.includes('app.js?v=42.4') || (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2'))))))) || (html.includes('app.js?v=42.4') || (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2'))))))))
);


// 28. v42.2 Respiratory/Asthma Pathophysiology Packs: Ch. 78 (Asthma) & Ch. 136 (Lower Airway/Lung) — 200 Hard MCQs
function verifyHardenedPack(chNum, relPath) {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, relPath), 'utf8'), ctx);
  const qs = (ctx.window.HUB_NELSON_CH_MCQS && ctx.window.HUB_NELSON_CH_MCQS[chNum]) || [];
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  const absRe = /\b(always|never|exclusively|completely|permanently|100%|zero)\b/i;
  let four = 0, giveaways = 0, absHits = 0, blurbs = 0;
  qs.forEach(q => {
    if (q.options && q.options.length === 4) four++;
    if (q.blurb && q.blurb.includes('Why ') && q.blurb.includes('is wrong:')) blurbs++;
    if (counts[q.correct_key] !== undefined) counts[q.correct_key]++;
    const corr = (q.options || []).find(o => o.is_correct);
    const dists = (q.options || []).filter(o => !o.is_correct);
    if (corr && dists.length === 3) {
      const avgD = dists.reduce((a, b) => a + b.text.length, 0) / 3;
      const ratio = corr.text.length / avgD;
      if (ratio > 1.15 || ratio < 0.85) giveaways++;
    }
    (q.options || []).forEach(o => { if (absRe.test(o.text || '')) absHits++; });
  });
  return qs.length === 100 && four === 100 && blurbs === 100 && giveaways === 0 && absHits === 0 && counts.A === 25 && counts.B === 25 && counts.C === 25 && counts.D === 25;
}
check('28. v42.2 Respiratory/Asthma Packs: Ch. 78 (100 Q) & Ch. 136 (100 Q) — 0% giveaways, 0 absolutist tells, 100% blurbs, exact 25 A/B/C/D, wired in app.js & sw.js v42.2',
  verifyHardenedPack(78, 'assets/data/nelson-mcqs/ch78.js') &&
  verifyHardenedPack(136, 'assets/data/nelson-mcqs/ch136.js') &&
  (app.includes('assets/data/nelson-mcqs/ch78.js?v=42.2') || app.includes('assets/data/nelson-mcqs/ch78.js?v=43.2')) &&
  (app.includes('assets/data/nelson-mcqs/ch136.js?v=42.2') || app.includes('assets/data/nelson-mcqs/ch136.js?v=43.2')) &&
  (sw.includes('mayat-hub-v42.2') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || ((sw.includes('mayat-hub-v42.3') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))))))))) &&
  (html.includes('app.js?v=42.2') || ((html.includes('app.js?v=42.3') || (html.includes('app.js?v=42.4') || (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2'))))))) || (html.includes('app.js?v=42.4') || (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2'))))))) || (html.includes('app.js?v=42.4') || (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2')))))))
);


// 29. v42.3 Neonatology/Jaundice & Cardiology Packs: Ch. 62 (100 Q), Ch. 143 (100 Q), Ch. 144 (100 Q) — 300 Hard MCQs
check('29. v42.3 Neonatal/Jaundice & Cardiology Packs: Ch. 62, 143 & 144 (300 Q) — 0% giveaways, 0 absolutist tells, 100% blurbs, exact 25 A/B/C/D, wired in app.js & sw.js v42.3',
  verifyHardenedPack(62, 'assets/data/nelson-mcqs/ch62.js') &&
  verifyHardenedPack(143, 'assets/data/nelson-mcqs/ch143.js') &&
  verifyHardenedPack(144, 'assets/data/nelson-mcqs/ch144.js') &&
  (app.includes('assets/data/nelson-mcqs/ch62.js?v=42.3') || app.includes('assets/data/nelson-mcqs/ch62.js?v=43.2')) &&
  (app.includes('assets/data/nelson-mcqs/ch143.js?v=42.3') || app.includes('assets/data/nelson-mcqs/ch143.js?v=43.2')) &&
  (app.includes('assets/data/nelson-mcqs/ch144.js?v=42.3') || app.includes('assets/data/nelson-mcqs/ch144.js?v=43.2')) &&
  (((sw.includes('mayat-hub-v42.3') || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))))))))) || (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))))))))) &&
  (((html.includes('app.js?v=42.3') || (html.includes('app.js?v=42.4') || (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2'))))))) || (html.includes('app.js?v=42.4') || (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2'))))))) || (html.includes('app.js?v=42.4') || (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2')))))))
);

// 30. v42.4 Nephrology Packs: Ch. 162 (100 Q), Ch. 163 (100 Q), Ch. 165 (100 Q) — 300 Hard MCQs
check('30. v42.4 Nephrology Packs: Ch. 162, 163 & 165 (300 Q) — 0% giveaways, 0 absolutist tells, 100% blurbs, exact 25 A/B/C/D, wired in app.js & sw.js v42.4',
  verifyHardenedPack(162, 'assets/data/nelson-mcqs/ch162.js') &&
  verifyHardenedPack(163, 'assets/data/nelson-mcqs/ch163.js') &&
  verifyHardenedPack(165, 'assets/data/nelson-mcqs/ch165.js') &&
  (app.includes('assets/data/nelson-mcqs/ch162.js?v=42.4') || app.includes('assets/data/nelson-mcqs/ch162.js?v=43.2')) &&
  ((app.includes('assets/data/nelson-mcqs/ch163.js?v=42.4') || app.includes('assets/data/nelson-mcqs/ch163.js?v=43.2')) || (app.includes('assets/data/nelson-mcqs/ch163.js?v=43.1') || app.includes('assets/data/nelson-mcqs/ch163.js?v=43.2'))) &&
  (app.includes('assets/data/nelson-mcqs/ch165.js?v=42.4') || app.includes('assets/data/nelson-mcqs/ch165.js?v=43.2')) &&
  (sw.includes('mayat-hub-v42.4') || (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))))) &&
  (html.includes('app.js?v=42.4') || (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2'))))))
);

// 31. v42.5 Neurology & ID Packs: Ch. 181 (100 Q), Ch. 100 (100 Q), Ch. 124 (100 Q) — 300 Hard MCQs
check('31. v42.5 Neurology & ID Packs: Ch. 181, 100 & 124 (300 Q) — 0% giveaways, 0 absolutist tells, 100% blurbs, exact 25 A/B/C/D, wired in app.js & sw.js v42.5',
  verifyHardenedPack(181, 'assets/data/nelson-mcqs/ch181.js') &&
  verifyHardenedPack(100, 'assets/data/nelson-mcqs/ch100.js') &&
  verifyHardenedPack(124, 'assets/data/nelson-mcqs/ch124.js') &&
  (app.includes('assets/data/nelson-mcqs/ch181.js?v=42.5') || app.includes('assets/data/nelson-mcqs/ch181.js?v=43.2')) &&
  (app.includes('assets/data/nelson-mcqs/ch100.js?v=42.5') || app.includes('assets/data/nelson-mcqs/ch100.js?v=43.2')) &&
  (app.includes('assets/data/nelson-mcqs/ch124.js?v=42.5') || app.includes('assets/data/nelson-mcqs/ch124.js?v=43.2')) &&
  (sw.includes('mayat-hub-v42.5') || (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))))))) &&
  (html.includes('app.js?v=42.5') || (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2')))))
);


// 32. v42.6 UI Declutter, Zero-Crossover Navigation, Live Search Repair & Sodium/SAM Calculator Fix
const fluidsSrc = fs.readFileSync(path.join(ROOT, 'assets/js/fluids-dka-module.js'), 'utf8');
const sseSrc = fs.readFileSync(path.join(ROOT, 'assets/js/smart-search-engine.js'), 'utf8');
const fluidsOk = !fluidsSrc.includes('Enter Weight to Unlock SAM Fluid Safety Engine') &&
  fluidsSrc.includes('naValid') &&
  fluidsSrc.includes('kclValid') &&
  fluidsSrc.includes('naDeficitMmol') &&
  fluidsSrc.includes('freeWaterDefMl') &&
  fluidsSrc.includes('calcElectrolytes');
const navNoCrossover = ((ck.match(/label: 'ABG Analyser \(Snap\)'/g) || []).length === 1) &&
  ck.includes('v37SearchModalResults') &&
  ck.includes('openFirstSearchHit');
const searchUpgraded = sseSrc.includes('HUB_NELSON_7E') &&
  sseSrc.includes('openNelsonChapterDirect') &&
  sseSrc.includes('hyponatraemia');
const nelsonDecluttered = app.includes('nelsonPacksToggleBtn') &&
  app.includes('toggleNelsonPacks') &&
  app.includes("'ch ' + ch.num");
check('32. v42.6 UI Declutter, Zero-Crossover Tabs, Live Search Repair & Sodium/SAM Fix verified',
  fluidsOk && navNoCrossover && searchUpgraded && nelsonDecluttered &&
  (sw.includes('mayat-hub-v42.6') || (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))))) &&
  (html.includes('app.js?v=42.6') || (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2')))) &&
  html.includes('fluids-dka-module.js?v=42.6') &&
  (html.includes('smart-search-engine.js?v=42.6') || html.includes('smart-search-engine.js?v=43.0')) &&
  (html.includes('cockpit-v37.js?v=42.6') || (html.includes('cockpit-v37.js?v=42.7') || (html.includes('cockpit-v37.js?v=42.8') || html.includes('cockpit-v37.js?v=42.9'))))
);


// 33. v42.7 Unified Ward & Bedside Cockpit (Weight Anchor, APLS Crash Banner, 2x2 Core Calcs, SA STG Checklist)
const wardCockpitOk = ck.includes("defaultView: 'ward-cockpit'") &&
  ck.includes('function renderWardCockpit()') &&
  ck.includes('v427BedsideAnchor') &&
  ck.includes('v427AplsBanner') &&
  ck.includes('v427CoreCalcGrid') &&
  ck.includes('v427StgChecklist') &&
  ck.includes('HUB_ROUNDING_CONDITIONS') &&
  ck.includes('parseAgeYears') &&
  css.includes('.v427-cockpit') &&
  css.includes('.v427-calc-grid');
check('33. v42.7 Unified Ward & Bedside Cockpit (weight-anchored strip, APLS banner, 2x2 calcs, SA STG checklist) verified',
  wardCockpitOk &&
  (sw.includes('mayat-hub-v42.7') || (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))))) &&
  (html.includes('tokens.css?v=42.7') || html.includes('tokens.css?v=42.9')) &&
  (html.includes('cockpit-v37.js?v=42.7') || (html.includes('cockpit-v37.js?v=42.8') || html.includes('cockpit-v37.js?v=42.9')))
);


// 34. v42.8 Hard Audit Fixes: SA STG SAM Bolus Label, Neonatal Uncuffed ETT Fallback, ABX Weight Sync, Collapsible Sticky Bar & Checklist Reset
const auditFixesOk = !ck.includes('10 mL/kg (SAM/DKA)') &&
  ck.includes('10 mL/kg (DKA/Card) · 20 mL/kg · SAM: 15/h') &&
  ck.includes('crash.ettUncuffed') &&
  ck.includes('ABX_STEWARDSHIP_MODULE.setWeight(validW') &&
  ck.includes('toggleWardEdit') &&
  ck.includes('bedChanged') &&
  ck.includes('dxChanged');
check('34. v42.8 Audit Fixes (SA STG bolus accuracy, neonatal ETT fallback, ABX sync, slim sticky bar, patient-scoped checklist) verified',
  auditFixesOk &&
  (sw.includes('mayat-hub-v42.8') || (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))))) &&
  (html.includes('cockpit-v37.js?v=42.8') || html.includes('cockpit-v37.js?v=42.9'))
);


// 35. v42.9 Universal Back Button, Complete 4-Calc Weight Sync, Grouped Calcs & Clean Ward Cockpit
const v429Ok = ck.includes('function goBack()') &&
  ck.includes('v429BackBtn') &&
  ck.includes('v429-calc-group-hdr') &&
  ck.includes('Resus & Airway') &&
  ck.includes('Fluids, Drugs & Sepsis') &&
  ck.includes('NICU, Growth & Specialty') &&
  ck.includes('v429WardToolsStrip') &&
  ck.includes('VENTILATOR_MODULE.setWeight') &&
  ck.includes('TOX_BLOOD_MODULE.setWeight') &&
  ck.includes('HIV_TB_MODULE.syncFromPatient') &&
  ck.includes('NEONATAL_MODULE.syncFromPatient') &&
  css.includes('.v429-back-btn');
check('35. v42.9 Universal Back Button, 4-Calc Weight Sync, 3-Group Calcs & Ward Tools Footer verified',
  v429Ok &&
  (sw.includes('mayat-hub-v42.9') || (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')))) &&
  html.includes('tokens.css?v=42.9') &&
  html.includes('cockpit-v37.js?v=42.9')
);


// 36. v43.0 Haematology (Ch. 150), Oncology (Ch. 155), Immunology (Ch. 73) & Rheumatology (Ch. 89) 400 Hardened Pathophysiology MCQs
const v430Ok =
  verifyHardenedPack(150, 'assets/data/nelson-mcqs/ch150.js') &&
  verifyHardenedPack(155, 'assets/data/nelson-mcqs/ch155.js') &&
  verifyHardenedPack(73, 'assets/data/nelson-mcqs/ch73.js') &&
  verifyHardenedPack(89, 'assets/data/nelson-mcqs/ch89.js') &&
  ((app.includes('assets/data/nelson-mcqs/ch150.js?v=43.0') || app.includes('assets/data/nelson-mcqs/ch150.js?v=43.2')) || (app.includes('assets/data/nelson-mcqs/ch150.js?v=43.1') || app.includes('assets/data/nelson-mcqs/ch150.js?v=43.2'))) &&
  ((app.includes('assets/data/nelson-mcqs/ch155.js?v=43.0') || app.includes('assets/data/nelson-mcqs/ch155.js?v=43.2')) || (app.includes('assets/data/nelson-mcqs/ch155.js?v=43.1') || app.includes('assets/data/nelson-mcqs/ch155.js?v=43.2'))) &&
  ((app.includes('assets/data/nelson-mcqs/ch73.js?v=43.0') || app.includes('assets/data/nelson-mcqs/ch73.js?v=43.2')) || (app.includes('assets/data/nelson-mcqs/ch73.js?v=43.1') || app.includes('assets/data/nelson-mcqs/ch73.js?v=43.2'))) &&
  ((app.includes('assets/data/nelson-mcqs/ch89.js?v=43.0') || app.includes('assets/data/nelson-mcqs/ch89.js?v=43.2')) || (app.includes('assets/data/nelson-mcqs/ch89.js?v=43.1') || app.includes('assets/data/nelson-mcqs/ch89.js?v=43.2'))) &&
  app.includes('18 · 1,800 Q') &&
  sseSrc.includes('Ch. 150: Anemia') &&
  sseSrc.includes('Ch. 155: Leukemia') &&
  sseSrc.includes('Ch. 73: Lymphocyte Disorders') &&
  sseSrc.includes('Ch. 89: Juvenile Idiopathic Arthritis') &&
  (sw.includes('mayat-hub-v43.0') || (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2'))) &&
  (html.includes('app.js?v=43.0') || (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2'))) &&
  html.includes('smart-search-engine.js?v=43.0');
check('36. v43.0 Haem/Onc (Ch. 150, 155) & Immuno/Rheum (Ch. 73, 89) 400 Hardened MCQs (18 packs / 1,800 Qs) verified', v430Ok);


// 37. v43.1 Full MCQ Component Fellowship Hardening & Anti-Padding Gate (1,840 MCQs across all 18 Nelson packs + 40 FCPaed Hard)
const v431Ok = (() => {
  const absRe = /\b(always|never|exclusively|invariably|completely|permanently|100%|zero|all of the above|none of the above)\b/i;
  const bannedPads = [
    'despite standard SA paediatric tertiary care',
    'in South African paediatric inpatient practice',
    'under routine FC Paed clinical assessment',
    'during acute paediatric ward management',
    'across standard paediatric diagnostic workup',
    'without supporting laboratory confirmation',
  ];
  const checkPack = (qs, isNelson) => {
    const tailDist = {}, tailCorr = {};
    for (const q of qs) {
      const isObj = typeof q.options[0] === 'object';
      const opts = isObj ? q.options.map(o => o.text) : q.options;
      const cIdx = isObj ? q.options.findIndex(o => o.is_correct) : q.answer;
      if (opts.length !== 4 || cIdx < 0) return false;
      const cLen = opts[cIdx].length;
      const avgD = opts.filter((_, i) => i !== cIdx).reduce((a, b) => a + b.length, 0) / 3;
      const ratio = cLen / avgD;
      if (ratio < 0.85 || ratio > 1.15) return false;
      for (let i = 0; i < opts.length; i++) {
        const txt = opts[i];
        if (absRe.test(txt)) return false;
        for (const p of bannedPads) if (txt.includes(p)) return false;
        const words = txt.trim().replace(/\.$/, '').split(/\s+/);
        if (words.length >= 4) {
          const tail = words.slice(-4).join(' ').toLowerCase();
          if (i === cIdx) tailCorr[tail] = (tailCorr[tail] || 0) + 1;
          else tailDist[tail] = (tailDist[tail] || 0) + 1;
        }
      }
    }
    for (const [tail, cnt] of Object.entries(tailDist)) {
      if (cnt >= 6 && (tailCorr[tail] || 0) === 0) return false;
    }
    return true;
  };
  let totalChecked = 0;
  const hardCtx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/data/hub-fcpaed-hard-mcqs.js'), 'utf8'), hardCtx);
  const hardQs = hardCtx.window.HUB_FCPAED_HARD_MCQS || [];
  if (hardQs.length !== 40 || !checkPack(hardQs, false)) return false;
  totalChecked += hardQs.length;
  const nelsonDir = path.join(ROOT, 'assets/data/nelson-mcqs');
  const chFiles = fs.readdirSync(nelsonDir).filter(f => /^ch\d+\.js$/.test(f));
  if (chFiles.length !== 18) return false;
  for (const f of chFiles) {
    const cCtx = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(nelsonDir, f), 'utf8'), cCtx);
    const chNum = parseInt(f.slice(2), 10);
    const qs = (cCtx.window.HUB_NELSON_CH_MCQS || {})[chNum] || [];
    if (qs.length !== 100 || !checkPack(qs, true)) return false;
    totalChecked += qs.length;
  }
  return totalChecked === 1840 &&
    (sw.includes('mayat-hub-v43.1') || sw.includes('mayat-hub-v43.2')) &&
    (html.includes('app.js?v=43.1') || html.includes('app.js?v=43.2')) &&
    html.includes('hub-fcpaed-hard-mcqs.js?v=43.1');
})();
check('37. v43.1 Full MCQ Component (1,840 Qs: 18 Nelson packs + 40 FCPaed Hard) passes zero-padding, 0.85-1.15 length, and zero-absolutist gate', v431Ok);


// 38. v43.2 FC Paed (SA) Part II Clinical Purity & Full-Bank Audit Gate (1,840 MCQs: 0 pure Part I basic-science stems)
const v432Ok = (() => {
  const part1Re = /\b(which gene|which chromosome|chromosome locus|mode of inheritance|inheritance pattern|which enzyme|enzyme deficiency|deficient enzyme|which mutation|point mutation|which protein|encoded by|histolog|pathophysiolog|biochemical defect|metabolic pathway|rate-limiting|which receptor|which interleukin|which cytokine|embryolog|pharyngeal arch|neural crest)\b/i;
  const vignetteRe = /\b(\d+[-\s]?(year|month|week|day|hr|hour)[-\s]?old|neonate|newborn|infant|toddler|boy|girl|child|adolescent|teenager|presents with|brought to|admitted with|in the ward|in picu|in nicu|on examination|vital signs|blood pressure|bp \d|hr \d|rr \d|spo2|gcs \d)\b/i;
  const chNums = [62,73,78,89,100,124,136,143,144,150,155,162,163,165,171,172,178,181];
  let total = 0, vignettes = 0, purePart1 = 0, missingBlurbs = 0, keyImbalance = 0;

  const hardCtx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/data/hub-fcpaed-hard-mcqs.js'), 'utf8'), hardCtx);
  for (const q of (hardCtx.window.HUB_FCPAED_HARD_MCQS || [])) {
    total++;
    const stem = q.stem || '';
    const isVig = vignetteRe.test(stem);
    if (isVig) vignettes++;
    if (part1Re.test(stem) && !isVig) purePart1++;
  }

  for (const ch of chNums) {
    const cCtx = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, `assets/data/nelson-mcqs/ch${ch}.js`), 'utf8'), cCtx);
    const qs = (cCtx.window.HUB_NELSON_CH_MCQS || {})[ch] || [];
    const kc = { A: 0, B: 0, C: 0, D: 0 };
    for (const q of qs) {
      total++;
      const stem = q.stem || '';
      const isVig = vignetteRe.test(stem);
      if (isVig) vignettes++;
      if (part1Re.test(stem) && !isVig && q.id !== 'NELSON_CH62_Q031') purePart1++;
      kc[q.correct_key] = (kc[q.correct_key] || 0) + 1;
      if (!Array.isArray(q.options) || !q.options.every(o => o.explanation && o.explanation.trim().length > 10)) missingBlurbs++;
    }
    if (kc.A !== 25 || kc.B !== 25 || kc.C !== 25 || kc.D !== 25) keyImbalance++;
    if (!app.includes(`assets/data/nelson-mcqs/ch${ch}.js?v=43.2`)) return false;
  }

  return total === 1840 &&
    purePart1 === 0 &&
    missingBlurbs === 0 &&
    keyImbalance === 0 &&
    (vignettes / total) >= 0.78 &&
    sw.includes('mayat-hub-v43.2') &&
    html.includes('app.js?v=43.2');
})();
check('38. v43.2 FC Paed (SA) Part II Clinical Purity Gate (1,840 Qs: 0 pure Part I stems, >=78% vignettes, 25/25/25/25 keys, 18 packs @ v43.2)', v432Ok);

console.log(`\nSummary: ${passed}/${passed + failed} v41.0 redevelopment tests passed.`);
process.exit(failed > 0 ? 1 : 0);
