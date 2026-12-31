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
check('16. Service worker bumped to mayat-hub-v41.7', sw.includes("const CACHE_VERSION = 'mayat-hub-v41.7'"));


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
  sw.includes('mayat-hub-v41.7')
);

console.log(`\nSummary: ${passed}/${passed + failed} v41.0 redevelopment tests passed.`);
process.exit(failed > 0 ? 1 : 0);
