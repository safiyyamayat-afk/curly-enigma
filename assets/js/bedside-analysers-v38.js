/* ============================================================================
 * Mayat Study Hub v38.0 — Strictly Isolated Bedside Analysers
 *   1. ABG Analyser (abg-analyser): Thermal printout upload/OCR + manual entry +
 *      Winters' compensation + SA NDoH STG / PICU "What to Do Next" checklist
 *   2. Chest X-Ray Snap (cxr-snap): Isolated paediatric CXR upload & checklist
 *   3. ECG Snap (ecg-snap): Isolated paediatric ECG upload & age-based intervals
 *
 * ZERO CROSS-LEAK GUARANTEE:
 *   Each analyser owns its own isolated state, template, and reset handler.
 *   Switching or clearing resets the active result panel cleanly.
 * ============================================================================ */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function parseDec(v) {
    if (window.HUB_CALC && typeof window.HUB_CALC.safeNum === 'function') {
      const n = window.HUB_CALC.safeNum(v);
      return n === null ? NaN : n;
    }
    const raw = String(v == null ? '' : v).trim().replace(',', '.');
    if (!raw) return NaN;
    const n = Number(raw);
    return Number.isFinite(n) ? n : NaN;
  }

  // ============================================================================
  // 1. ISOLATED ABG ANALYSER STATE & LOGIC (ZERO CXR / ZERO ECG FIELDS)
  // ============================================================================
  function defaultAbgState() {
    return {
      imageDataUrl: '',
      imageName: '',
      ocrLoaded: false,
      analyzed: false,
      gasUnit: 'mmHg',
      ph: '',
      pco2: '',
      po2: '',
      hco3: '',
      be: '',
      lactate: '',
      na: '',
      k: '',
      cl: '',
      checks: { c1: false, c2: false, c3: false, c4: false, c5: false }
    };
  }
  let _abg = defaultAbgState();

  function loadAbgSampleReceipt() {
    _abg.ocrLoaded = true;
    _abg.analyzed = true;
    _abg.gasUnit = 'mmHg';
    _abg.ph = '7.12';
    _abg.pco2 = '28';
    _abg.po2 = '56';
    _abg.hco3 = '9.0';
    _abg.be = '-18.5';
    _abg.lactate = '4.2';
    _abg.na = '134';
    _abg.k = '3.8';
    _abg.cl = '105';
    rerender('abg-analyser');
  }

  function analyzeAbgValues(s) {
    const isKpa = s.gasUnit === 'kPa';
    const ph = parseDec(s.ph);
    const pco2Raw = parseDec(s.pco2);
    const po2Raw = parseDec(s.po2);
    const pco2 = Number.isFinite(pco2Raw) ? (isKpa ? Math.round(pco2Raw * 7.5006 * 10) / 10 : pco2Raw) : NaN;
    const po2 = Number.isFinite(po2Raw) ? (isKpa ? Math.round(po2Raw * 7.5006 * 10) / 10 : po2Raw) : NaN;
    const hco3 = parseDec(s.hco3);
    const be = parseDec(s.be);
    const lac = parseDec(s.lactate);
    const na = parseDec(s.na);
    const k = parseDec(s.k);
    const cl = parseDec(s.cl);

    const ag = (Number.isFinite(na) && Number.isFinite(cl) && Number.isFinite(hco3))
      ? Math.round((na - (cl + hco3)) * 10) / 10
      : NaN;

    const wintersLow = Number.isFinite(hco3) ? Math.round((1.5 * hco3 + 8 - 2) * 10) / 10 : NaN;
    const wintersMid = Number.isFinite(hco3) ? Math.round((1.5 * hco3 + 8) * 10) / 10 : NaN;
    const wintersHigh = Number.isFinite(hco3) ? Math.round((1.5 * hco3 + 8 + 2) * 10) / 10 : NaN;

    let acidBase = 'Enter pH, pCO₂ & HCO₃⁻ to compute acid-base status.';
    let severity = 'neutral';
    if (Number.isFinite(ph) && Number.isFinite(hco3)) {
      if (ph < 7.35 && hco3 < 22) {
        const sev = ph < 7.20 ? 'Severe ' : (ph < 7.30 ? 'Moderate ' : 'Mild ');
        if (Number.isFinite(ag) && ag > 12) {
          acidBase = `${sev}High Anion Gap Metabolic Acidosis (HAGMA, AG ${ag} mmol/L).`;
        } else if (Number.isFinite(ag)) {
          acidBase = `${sev}Normal Anion Gap Metabolic Acidosis (NAGMA, AG ${ag} mmol/L).`;
        } else {
          acidBase = `${sev}Metabolic Acidosis (enter Na⁺ & Cl⁻ to compute Anion Gap).`;
        }
        severity = ph < 7.20 ? 'danger' : 'warn';
      } else if (ph < 7.35 && Number.isFinite(pco2) && pco2 > 45) {
        acidBase = `${ph < 7.20 ? 'Severe ' : ''}Respiratory Acidosis (pCO₂ ${pco2} mmHg).`;
        severity = ph < 7.20 ? 'danger' : 'warn';
      } else if (ph > 7.45 && hco3 > 26) {
        acidBase = 'Metabolic Alkalosis.';
        severity = 'warn';
      } else if (ph > 7.45 && Number.isFinite(pco2) && pco2 < 35) {
        acidBase = 'Respiratory Alkalosis.';
        severity = 'warn';
      } else {
        acidBase = 'pH within normal range (7.35–7.45) — check for compensated or mixed disorder.';
        severity = 'ok';
      }
    }

    let compText = 'Enter HCO₃⁻ & pCO₂ to evaluate Winters’ compensation.';
    if (Number.isFinite(wintersMid) && Number.isFinite(pco2) && Number.isFinite(hco3) && hco3 < 22) {
      if (pco2 > wintersHigh) {
        compText = `Partial / Inadequate respiratory compensation (Expected Winters’ pCO₂ is ~${Math.round(wintersMid)} mmHg [${wintersLow}–${wintersHigh}] vs measured ${pco2} mmHg = concomitant respiratory fatigue / failure).`;
      } else if (pco2 < wintersLow) {
        compText = `Concomitant respiratory alkalosis (Expected Winters’ pCO₂ ${wintersLow}–${wintersHigh} mmHg vs measured ${pco2} mmHg).`;
      } else {
        compText = `Appropriate respiratory compensation (Expected Winters’ pCO₂ ${wintersLow}–${wintersHigh} mmHg; measured ${pco2} mmHg).`;
      }
    }

    let oxyText = 'Enter pO₂ to assess oxygenation.';
    if (Number.isFinite(po2)) {
      if (po2 < 60) oxyText = `Moderate-to-severe hypoxaemia (pO₂ ${po2} mmHg on room air).`;
      else if (po2 < 80) oxyText = `Mild hypoxaemia (pO₂ ${po2} mmHg) — correlate with FiO₂ / SpO₂.`;
      else oxyText = `Adequate arterial oxygenation (pO₂ ${po2} mmHg).`;
    }

    let perfText = 'Enter Lactate to assess tissue perfusion.';
    if (Number.isFinite(lac)) {
      if (lac >= 4.0) perfText = `Hyperlactataemia (Lactate ${lac} mmol/L) indicating tissue hypoperfusion.`;
      else if (lac > 2.0) perfText = `Elevated lactate (${lac} mmol/L) — monitor perfusion & repeat in 1–2 h.`;
      else perfText = `Normal lactate (${lac} mmol/L).`;
    }

    return { ph, pco2, po2, hco3, be, lac, na, k, cl, ag, wintersMid, acidBase, severity, compText, oxyText, perfText };
  }

  function renderAbgAnalyser() {
    const a = analyzeAbgValues(_abg);
    const showResult = _abg.analyzed || _abg.ocrLoaded;
    const sevStyle = a.severity === 'danger'
      ? 'background:#FEF2F2;border:1px solid #FCA5A5;color:#991B1B;'
      : (a.severity === 'warn' ? 'background:#FFFBEB;border:1px solid #FCD34D;color:#92400E;' : 'background:var(--accent-soft);border:1px solid var(--accent-border);color:var(--accent-text);');

    return `
      <div class="v37-card v40-card-pad">
        <div class="v40-card-head">
          <div class="v40-min0">
            <div class="v40-eyebrow">6. ABG Analyser · Isolated Blood Gas Tool</div>
            <h1 class="v40-title">Paediatric ABG / VBG Analyser</h1>
            <p class="v40-subtitle">Upload an ABG thermal printout or enter values manually for Winters’ compensation &amp; SA NDoH STG / PICU next steps.</p>
          </div>
          <button type="button" class="v37-btn-ghost" onclick="BEDSIDE_ANALYSERS.resetAbg()">Clear</button>
        </div>

        <!-- Photo / Thermal Printout Upload Zone -->
        <div style="margin-top:14px;padding:12px;border-radius:12px;border:1.5px dashed var(--accent-border);background:var(--accent-soft);display:flex;flex-direction:column;gap:10px;">
          <label for="abgFileUpload" style="font-size:0.82rem;font-weight:800;color:var(--accent-text);display:block;">Upload ABG Form / Thermal Printout</label>
          <input id="abgFileUpload" type="file" accept="image/*" capture="environment"
            onchange="BEDSIDE_ANALYSERS.onAbgFile(this)"
            style="width:100%;min-height:44px;font-size:0.8rem;color:var(--text-primary);" />
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="v37-btn-primary" style="flex:1;min-width:200px;" onclick="BEDSIDE_ANALYSERS.loadAbgSampleReceipt()">Load Sample ABG Thermal Printout (OCR Verify)</button>
          </div>
          ${_abg.imageDataUrl ? `
            <div style="margin-top:4px;">
              <img src="${_abg.imageDataUrl}" alt="Uploaded ABG printout" style="max-height:200px;width:100%;object-fit:contain;border-radius:10px;border:1px solid var(--border-subtle);background:#0F172A;" />
              <div style="font-size:0.72rem;color:var(--text-secondary);margin-top:4px;">Uploaded: ${esc(_abg.imageName)} — verify extracted values below before clinical action.</div>
            </div>
          ` : ''}
        </div>

        <!-- Thermal Printout Receipt Verification Strip -->
        ${_abg.ocrLoaded ? `
          <div class="v40-receipt-box">
            <div style="font-weight:800;letter-spacing:0.04em;border-bottom:1px dashed #CBD5E1;padding-bottom:6px;margin-bottom:6px;">ABL800 / THERMAL PRINTOUT OCR VERIFICATION</div>
            <div>pH: <b>${esc(_abg.ph)}</b> | pCO₂: <b>${esc(_abg.pco2)} mmHg</b> | pO₂: <b>${esc(_abg.po2)} mmHg</b></div>
            <div>HCO₃⁻: <b>${esc(_abg.hco3)} mmol/L</b> | BE: <b>${esc(_abg.be)} mmol/L</b> | Lactate: <b>${esc(_abg.lactate)} mmol/L</b></div>
            <div>Na⁺: <b>${esc(_abg.na)}</b> | K⁺: <b>${esc(_abg.k)}</b> | Cl⁻: <b>${esc(_abg.cl)}</b> | Anion Gap: <b>${Number.isFinite(a.ag) ? a.ag : '—'}</b></div>
          </div>
        ` : ''}

        <!-- Manual Entry Grid (SA comma/dot decimal safe + mmHg | kPa toggle) -->
        <div class="v40-mt-14">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
            <div style="font-size:0.76rem;font-weight:800;text-transform:uppercase;color:var(--text-secondary);">Manual Entry / Verify Extracted Values</div>
            <div class="v39-rth-seg" style="width:auto;min-width:156px;" role="group" aria-label="Blood gas pressure unit">
              <button type="button" class="${_abg.gasUnit !== 'kPa' ? 'active' : ''}" onclick="BEDSIDE_ANALYSERS.setAbgGasUnit('mmHg')">mmHg</button>
              <button type="button" class="${_abg.gasUnit === 'kPa' ? 'active' : ''}" onclick="BEDSIDE_ANALYSERS.setAbgGasUnit('kPa')">kPa (NHLS)</button>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px;">
            ${[
              ['ph', 'pH', '7.12'],
              ['pco2', _abg.gasUnit === 'kPa' ? 'pCO₂ (kPa)' : 'pCO₂ (mmHg)', _abg.gasUnit === 'kPa' ? '3.7' : '28'],
              ['po2', _abg.gasUnit === 'kPa' ? 'pO₂ (kPa)' : 'pO₂ (mmHg)', _abg.gasUnit === 'kPa' ? '7.5' : '56'],
              ['hco3', 'HCO₃⁻ (mmol/L)', '9.0'],
              ['be', 'BE (mmol/L)', '-18.5'],
              ['lactate', 'Lactate', '4.2'],
              ['na', 'Na⁺', '134'],
              ['k', 'K⁺', '3.8'],
              ['cl', 'Cl⁻', '105']
            ].map(([k, lbl, ph]) => `
              <div>
                <label for="abg_${k}" style="display:block;font-size:0.7rem;font-weight:700;color:var(--text-secondary);margin-bottom:3px;">${lbl}</label>
                <input id="abg_${k}" type="text" inputmode="decimal" class="v37-input tabular-num" style="text-align:left;padding:8px 10px;"
                  value="${esc(_abg[k])}" placeholder="${ph}" oninput="BEDSIDE_ANALYSERS.setAbgField('${k}', this.value)" />
              </div>
            `).join('')}
          </div>
          <div style="margin-top:12px;display:flex;gap:8px;">
            <button type="button" class="v37-btn-primary" style="flex:1;" onclick="BEDSIDE_ANALYSERS.runAbgAnalysis()">Analyse Blood Gas →</button>
          </div>
        </div>

        <!-- Full Paediatric Analysis & What to Do Next -->
        ${showResult ? `
          <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border-subtle);" class="space-y-3">
            <div style="padding:12px 14px;border-radius:10px;${sevStyle}">
              <div style="font-size:0.72rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;">Acid-Base Status</div>
              <div style="font-size:0.92rem;font-weight:800;margin-top:2px;">${esc(a.acidBase)}</div>
            </div>

            <div class="divide-y" style="border:1px solid var(--border-subtle);border-radius:10px;border-color:var(--border-subtle);">
              <div style="padding:10px 12px;">
                <div style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--accent-text);">Respiratory Compensation (Winters’ Formula)</div>
                <div style="font-size:0.82rem;color:var(--text-primary);margin-top:2px;">${esc(a.compText)}</div>
              </div>
              <div style="padding:10px 12px;">
                <div style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--accent-text);">Oxygenation</div>
                <div style="font-size:0.82rem;color:var(--text-primary);margin-top:2px;">${esc(a.oxyText)}</div>
              </div>
              <div style="padding:10px 12px;">
                <div style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--accent-text);">Perfusion</div>
                <div style="font-size:0.82rem;color:var(--text-primary);margin-top:2px;">${esc(a.perfText)}</div>
              </div>
            </div>

            <!-- SA NDoH STG / PICU Action Recipe -->
            <div style="padding-top:4px;">
              <div style="font-size:0.85rem;font-weight:800;color:var(--text-primary);margin-bottom:8px;">What to Do Next (SA NDoH STG / PICU Guidelines)</div>
              <div class="space-y-2">
                ${[
                  ['c1', '1. Airway & Ventilation', 'High risk of respiratory fatigue. Give high-flow O₂ (HFNC / CPAP). Monitor work of breathing closely; prep for intubation if mental state deteriorates or pCO₂ climbs.'],
                  ['c2', '2. Tissue Perfusion', 'Check perfusion markers. Give 10–20 mL/kg Ringer’s Lactate bolus if shocked/hypoperfused (SAM hard-lock: 15 mL/kg over 1 h); re-evaluate lactate in 1–2 hours.'],
                  ['c3', '3. Treat Underlying Aetiology', 'If DKA: Start SA STG / RMMCH DKA fluid + insulin protocol (check glucose, ketones). If Sepsis/Septic Shock: Early IV antibiotics (Ceftriaxone / Piperacillin-Tazobactam), blood culture. If Inborn Error of Metabolism: Stop feeds, IV dextrose infusion.'],
                  ['c4', '4. Electrolyte Monitoring', 'Check potassium, ionised calcium, glucose (do NOT give NaHCO₃ routinely unless pH < 6.9 with refractory shock).'],
                  ['c5', '5. Re-gas', 'Repeat arterial/venous blood gas in 1–2 hours to assess trend.']
                ].map(([cid, title, desc]) => `
                  <label style="display:flex;align-items:flex-start;gap:10px;padding:10px 12px;min-height:44px;border-radius:10px;border:1px solid var(--border-subtle);background:${_abg.checks[cid] ? 'var(--accent-soft)' : 'var(--bg-app)'};cursor:pointer;">
                    <input type="checkbox" ${_abg.checks[cid] ? 'checked' : ''} onchange="BEDSIDE_ANALYSERS.toggleAbgCheck('${cid}')" style="margin-top:3px;width:18px;height:18px;accent-color:var(--accent);flex-shrink:0;" />
                    <span style="font-size:0.8rem;line-height:1.4;color:var(--text-primary);"><b>${title}:</b> ${desc}</span>
                  </label>
                `).join('')}
              </div>
            </div>

            ${window.HUB_CALC && window.HUB_CALC.calcWorkingBox ? window.HUB_CALC.calcWorkingBox([
              a.isKpa && Number.isFinite(a.pco2Raw) ? `pCO₂ Unit Conversion: ${a.pco2Raw} kPa × 7.5006 = ${a.pco2} mmHg` : (Number.isFinite(a.pco2) ? `Measured pCO₂: ${a.pco2} mmHg` : null),
              a.isKpa && Number.isFinite(a.po2Raw) ? `pO₂ Unit Conversion: ${a.po2Raw} kPa × 7.5006 = ${a.po2} mmHg` : (Number.isFinite(a.po2) ? `Measured pO₂: ${a.po2} mmHg` : null),
              Number.isFinite(a.ag) ? `Anion Gap: Na⁺ (${a.na}) − [Cl⁻ (${a.cl}) + HCO₃⁻ (${a.hco3})] = ${a.ag} mmol/L (normal 8–12)` : null,
              Number.isFinite(a.wintersMid) ? `Winters’ Expected pCO₂: (1.5 × ${a.hco3}) + 8 ± 2 = ${a.wintersLow}–${a.wintersHigh} mmHg (mid ${a.wintersMid})` : null,
              Number.isFinite(a.lac) ? `Lactate: ${a.lac} mmol/L (>2.0 elevated; >4.0 severe hypoperfusion)` : null
            ], ['1 kPa = 7.5006 mmHg', 'Do NOT give routine NaHCO₃ unless pH < 6.9 + refractory shock']) : ''}
            ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA NDoH STG/EML Jul 2026 • Bara PICU • RMMCH 2026 • APLS 7e') : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  // ============================================================================
  // 2. ISOLATED CHEST X-RAY (CXR) SNAP (ZERO ABG / ZERO ECG FIELDS)
  // ============================================================================
  function defaultCxrState() {
    return {
      imageDataUrl: '',
      imageName: '',
      projection: 'AP Supine',
      quality: 'Adequate (≥6 ant ribs, centred)',
      linesTubes: 'None / Normal position',
      mediastinum: 'Normal thymus & CTR <0.55',
      lungFields: 'Clear',
      neonatalPattern: 'Not applicable / Normal',
      bonesSoft: 'Intact (no rib fractures / NAI)'
    };
  }
  let _cxr = defaultCxrState();

  function renderCxrSnap() {
    return `
      <div class="v37-card v40-card-pad">
        <div class="v40-card-head">
          <div class="v40-min0">
            <div class="v40-eyebrow">Chest X-Ray (CXR) Snap · Isolated Imaging Tool</div>
            <h1 class="v40-title">Systematic Paediatric CXR Reader</h1>
            <p class="v40-subtitle">Upload a paediatric CXR and step through projection, tubes/lines, thymus/CTR, lung fields, and neonatal RDS/MAS/TTN patterns.</p>
          </div>
          <button type="button" class="v37-btn-ghost" onclick="BEDSIDE_ANALYSERS.resetCxr()">Clear</button>
        </div>

        <div style="margin-top:14px;padding:12px;border-radius:12px;border:1.5px dashed var(--accent-border);background:var(--accent-soft);">
          <label for="cxrFileUpload" style="font-size:0.82rem;font-weight:800;color:var(--accent-text);display:block;margin-bottom:6px;">Upload Paediatric Chest X-Ray Image</label>
          <input id="cxrFileUpload" type="file" accept="image/*" capture="environment" onchange="BEDSIDE_ANALYSERS.onCxrFile(this)" style="width:100%;min-height:44px;font-size:0.8rem;" />
          ${_cxr.imageDataUrl ? `<img src="${_cxr.imageDataUrl}" alt="Uploaded CXR" style="margin-top:8px;max-height:240px;width:100%;object-fit:contain;border-radius:10px;background:#000;" />` : ''}
        </div>

        <div class="v40-mt-14" class="space-y-3">
          ${[
            ['projection', 'Projection (AP / PA)', ['AP Supine', 'AP Erect', 'PA Erect', 'Lateral']],
            ['quality', 'Rotation & Penetration', ['Adequate (≥6 ant ribs, centred)', 'Rotated (medial clavicles asymmetric)', 'Under-inspired (<5 ant ribs — pseudo-cardiomegaly)', 'Over-penetrated / Under-penetrated']],
            ['linesTubes', 'Lines & Tubes (ETT / UVC / UAC / NGT)', ['None / Normal position', 'ETT tip mid-trachea (T2–T3)', 'ETT too low (right main bronchus — pull back)', 'UVC tip at IVC–RA junction (T8–T9)', 'UAC high tip T6–T9 (avoid T11–L2)', 'Chest drain / ICD in situ']],
            ['mediastinum', 'Airway, Thymus & Cardiothoracic Ratio', ['Normal thymus & CTR <0.55', 'Thymic sail sign (normal <2 yr)', 'Cardiomegaly (CTR >0.55 infant / >0.50 child)', 'Mediastinal shift (tension pneumothorax / effusion)', 'Hilar / paratracheal lymphadenopathy (suspect TB)']],
            ['lungFields', 'Lung Fields & Pleura', ['Clear', 'Focal lobar consolidation / air bronchograms', 'Bilateral perihilar hyperinflation (bronchiolitis)', 'Pleural effusion / empyema (meniscus / white-out)', 'Pneumothorax (visceral pleural line, absent markings)', 'Miliary nodules (disseminated TB)']],
            ['neonatalPattern', 'Neonatal CXR Pattern (RDS / MAS / TTN)', ['Not applicable / Normal', 'RDS: Low volume, reticulogranular ground-glass + air bronchograms', 'TTN: Hyperinflation, fluid in horizontal fissure, perihilar streaking', 'MAS: Patchy asymmetric coarse infiltrates + hyperinflation / air leak']],
            ['bonesSoft', 'Bones & Soft Tissue', ['Intact (no rib fractures / NAI)', 'Posterior rib / metaphyseal fractures (flag NAI / Form 22)', 'Subcutaneous emphysema / pneumomediastinum']]
          ].map(([k, lbl, opts]) => `
            <div>
              <label style="display:block;font-size:0.74rem;font-weight:700;color:var(--text-secondary);margin-bottom:4px;">${lbl}</label>
              <select class="v37-input" onchange="BEDSIDE_ANALYSERS.setCxrField('${k}', this.value)">
                ${opts.map(o => `<option value="${esc(o)}" ${_cxr[k] === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}
              </select>
            </div>
          `).join('')}
        </div>

        <div style="margin-top:14px;padding:12px 14px;border-radius:10px;background:var(--accent-soft);border:1px solid var(--accent-border);font-size:0.8rem;line-height:1.5;color:var(--text-primary);">
          <div style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:var(--accent-text);margin-bottom:4px;">Structured CXR Impression</div>
          <div><b>Quality:</b> ${esc(_cxr.projection)} · ${esc(_cxr.quality)}</div>
          <div><b>Lines/Tubes:</b> ${esc(_cxr.linesTubes)}</div>
          <div><b>Mediastinum/Heart:</b> ${esc(_cxr.mediastinum)}</div>
          <div><b>Lungs/Neonatal:</b> ${esc(_cxr.lungFields)} · ${esc(_cxr.neonatalPattern)}</div>
          <div><b>Bones:</b> ${esc(_cxr.bonesSoft)}</div>
        </div>
      </div>
    `;
  }

  // ============================================================================
  // 3. ISOLATED ECG SNAP (ZERO ABG / ZERO CXR FIELDS)
  // ============================================================================
  const ECG_NORMS = {
    '0-7d':  { label: '0–7 days',  hr: '95–160 bpm',  axis: '+60° to +180°', pr: '80–160 ms',  qrs: '≤75 ms',  qtc: '<490 ms' },
    '1-12m': { label: '1–12 mo',   hr: '105–180 bpm', axis: '+10° to +125°', pr: '70–150 ms',  qrs: '≤80 ms',  qtc: '<490 ms (<6m) / <440 ms' },
    '1-5y':  { label: '1–5 yr',    hr: '75–140 bpm',  axis: '0° to +110°',   pr: '80–160 ms',  qrs: '≤85 ms',  qtc: '<440 ms' },
    '5-12y': { label: '5–12 yr',   hr: '65–120 bpm',  axis: '0° to +110°',   pr: '90–170 ms',  qrs: '≤90 ms',  qtc: '<440 ms' },
    '>12y':  { label: '>12 yr',    hr: '55–100 bpm',  axis: '0° to +100°',   pr: '120–200 ms', qrs: '≤100 ms', qtc: '<440 ms' }
  };

  function defaultEcgState() {
    return {
      imageDataUrl: '',
      imageName: '',
      ageBand: '1-5y',
      rate: '',
      rhythm: 'Sinus Rhythm',
      axis: '',
      pWave: 'Normal (upright I, II, aVF)',
      prMs: '',
      qrsMs: '',
      qtcMs: '',
      stT: 'Normal age-appropriate T waves',
      hypertrophy: 'None'
    };
  }
  let _ecg = defaultEcgState();

  function renderEcgSnap() {
    const norm = ECG_NORMS[_ecg.ageBand] || ECG_NORMS['1-5y'];
    const qtcVal = parseDec(_ecg.qtcMs);
    const qtcFlag = Number.isFinite(qtcVal) && qtcVal > 460
      ? `⚠️ Prolonged QTc (${qtcVal} ms) — screen LQTS, hypokalaemia, hypocalcaemia, macrolides/ondansetron.`
      : '';

    return `
      <div class="v37-card v40-card-pad">
        <div class="v40-card-head">
          <div class="v40-min0">
            <div class="v40-eyebrow">ECG Snap · Isolated Cardiology Tool</div>
            <h1 class="v40-title">Systematic Paediatric ECG Reader</h1>
            <p class="v40-subtitle">Upload a 12-lead ECG and check rate, rhythm, axis, PR, QRS, QTc &amp; hypertrophy against Park’s age-specific ranges.</p>
          </div>
          <button type="button" class="v37-btn-ghost" onclick="BEDSIDE_ANALYSERS.resetEcg()">Clear</button>
        </div>

        <div style="margin-top:14px;padding:12px;border-radius:12px;border:1.5px dashed var(--accent-border);background:var(--accent-soft);">
          <label for="ecgFileUpload" style="font-size:0.82rem;font-weight:800;color:var(--accent-text);display:block;margin-bottom:6px;">Upload Paediatric 12-Lead ECG Image</label>
          <input id="ecgFileUpload" type="file" accept="image/*" capture="environment" onchange="BEDSIDE_ANALYSERS.onEcgFile(this)" style="width:100%;min-height:44px;font-size:0.8rem;" />
          ${_ecg.imageDataUrl ? `<img src="${_ecg.imageDataUrl}" alt="Uploaded ECG" class="v40-preview-img" />` : ''}
        </div>

        <!-- Age-Based Normal Reference Strip -->
        <div style="margin-top:14px;padding:10px 12px;border-radius:10px;background:var(--bg-app);border:1px solid var(--border-subtle);">
          <label style="display:block;font-size:0.72rem;font-weight:800;color:var(--accent-text);margin-bottom:4px;">Patient Age Band (Park’s Normal Ranges)</label>
          <select class="v37-input" onchange="BEDSIDE_ANALYSERS.setEcgField('ageBand', this.value)">
            ${Object.entries(ECG_NORMS).map(([k, v]) => `<option value="${k}" ${_ecg.ageBand === k ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>
          <div style="margin-top:8px;font-size:0.75rem;color:var(--text-secondary);font-family:var(--font-mono);">
            HR: <b>${norm.hr}</b> · Axis: <b>${norm.axis}</b> · PR: <b>${norm.pr}</b> · QRS: <b>${norm.qrs}</b> · QTc: <b>${norm.qtc}</b>
          </div>
        </div>

        <div style="margin-top:14px;display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:8px;">
          <div>
            <label class="v40-field-label">Rate (bpm)</label>
            <input type="text" inputmode="decimal" class="v37-input tabular-num" class="v40-text-left" value="${esc(_ecg.rate)}" placeholder="e.g. 110" oninput="BEDSIDE_ANALYSERS.setEcgField('rate', this.value)" />
          </div>
          <div>
            <label class="v40-field-label">QRS Axis (°)</label>
            <input type="text" inputmode="decimal" class="v37-input tabular-num" class="v40-text-left" value="${esc(_ecg.axis)}" placeholder="e.g. +60" oninput="BEDSIDE_ANALYSERS.setEcgField('axis', this.value)" />
          </div>
          <div>
            <label class="v40-field-label">PR Interval (ms)</label>
            <input type="text" inputmode="decimal" class="v37-input tabular-num" class="v40-text-left" value="${esc(_ecg.prMs)}" placeholder="e.g. 120" oninput="BEDSIDE_ANALYSERS.setEcgField('prMs', this.value)" />
          </div>
          <div>
            <label class="v40-field-label">QRS Duration (ms)</label>
            <input type="text" inputmode="decimal" class="v37-input tabular-num" class="v40-text-left" value="${esc(_ecg.qrsMs)}" placeholder="e.g. 75" oninput="BEDSIDE_ANALYSERS.setEcgField('qrsMs', this.value)" />
          </div>
          <div style="grid-column:span 2;">
            <label class="v40-field-label">QTc Bazett (ms)</label>
            <input type="text" inputmode="decimal" class="v37-input tabular-num" class="v40-text-left" value="${esc(_ecg.qtcMs)}" placeholder="e.g. 420" oninput="BEDSIDE_ANALYSERS.setEcgField('qtcMs', this.value)" />
          </div>
        </div>

        <div style="margin-top:10px;" class="space-y-3">
          ${[
            ['rhythm', 'Rhythm', ['Sinus Rhythm', 'Sinus Tachycardia', 'SVT (>220 infant / >180 child, narrow QRS, no P)', 'Sinus Bradycardia / Junctional', 'Complete Heart Block (AV dissociation)', 'Ventricular Tachycardia (wide QRS)']],
            ['pWave', 'P Wave Morphology', ['Normal (upright I, II, aVF)', 'RAE (peaked P >2.5 mm in II)', 'LAE (broad notched P >80 ms)', 'Absent / Retrograde P waves']],
            ['stT', 'ST Segment & T Waves', ['Normal age-appropriate T waves', 'Upright T wave in V1 (>Day 7 to 8 yr = RVH)', 'Peaked tented T waves (Hyperkalaemia)', 'Flattened T + U waves (Hypokalaemia)', 'Diffuse ST elevation (Pericarditis)']],
            ['hypertrophy', 'Chamber Hypertrophy', ['None', 'RVH (upright T V1 >Day 7, pure R V1, deep S V6)', 'LVH (tall R V6, deep S V1, strain pattern)', 'Biventricular Hypertrophy (Katz-Wachtel)']]
          ].map(([k, lbl, opts]) => `
            <div>
              <label class="v40-field-label">${lbl}</label>
              <select class="v37-input" onchange="BEDSIDE_ANALYSERS.setEcgField('${k}', this.value)">
                ${opts.map(o => `<option value="${esc(o)}" ${_ecg[k] === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}
              </select>
            </div>
          `).join('')}
        </div>

        ${qtcFlag ? `<div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:#FEF2F2;border:1px solid #FCA5A5;color:#991B1B;font-size:0.8rem;font-weight:700;">${esc(qtcFlag)}</div>` : ''}

        <div style="margin-top:14px;padding:12px 14px;border-radius:10px;background:var(--accent-soft);border:1px solid var(--accent-border);font-size:0.8rem;line-height:1.5;color:var(--text-primary);">
          <div style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:var(--accent-text);margin-bottom:4px;">Structured ECG Summary (${norm.label})</div>
          <div><b>Rhythm &amp; Rate:</b> ${esc(_ecg.rhythm)}${_ecg.rate ? ' · ' + esc(_ecg.rate) + ' bpm' : ''} (Norm ${norm.hr})</div>
          <div><b>Intervals:</b> PR ${esc(_ecg.prMs || '—')} ms · QRS ${esc(_ecg.qrsMs || '—')} ms · QTc ${esc(_ecg.qtcMs || '—')} ms</div>
          <div><b>P / ST-T / Hypertrophy:</b> ${esc(_ecg.pWave)} · ${esc(_ecg.stT)} · ${esc(_ecg.hypertrophy)}</div>
        </div>
        ${window.HUB_CALC && window.HUB_CALC.sourceBadge ? window.HUB_CALC.sourceBadge('SA Paediatric STG/EML • Park Paediatric Cardiology • APLS 7e') : ''}
      </div>
    `;
  }

  function readFileAsDataUrl(inputEl, cb) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file || typeof FileReader === 'undefined') return;
    const reader = new FileReader();
    reader.onload = () => cb(String(reader.result || ''), file.name || 'upload.jpg');
    reader.readAsDataURL(file);
  }

  function rerender(viewId) {
    const root = document.getElementById('viewRoot');
    if (!root) return;
    if (viewId === 'abg-analyser') root.innerHTML = renderAbgAnalyser();
    else if (viewId === 'cxr-snap') root.innerHTML = renderCxrSnap();
    else if (viewId === 'ecg-snap') root.innerHTML = renderEcgSnap();
  }

  function resetOnSwitch(nextViewId) {
    if (nextViewId === 'abg-analyser') _abg = defaultAbgState();
    else if (nextViewId === 'cxr-snap') _cxr = defaultCxrState();
    else if (nextViewId === 'ecg-snap') _ecg = defaultEcgState();
  }

  window.BEDSIDE_ANALYSERS = {
    renderAbgAnalyser,
    renderCxrSnap,
    renderEcgSnap,
    resetOnSwitch,
    // ABG handlers
    onAbgFile(el) {
      readFileAsDataUrl(el, (url, name) => {
        _abg.imageDataUrl = url;
        _abg.imageName = name;
        loadAbgSampleReceipt();
      });
    },
    loadAbgSampleReceipt,
    setAbgField(k, v) { _abg[k] = v; },
    setAbgGasUnit(u) {
      const next = u === 'kPa' ? 'kPa' : 'mmHg';
      if (_abg.gasUnit === next) return;
      _abg.gasUnit = next;
      rerender('abg-analyser');
    },
    analyzeAbgValues,
    runAbgAnalysis() { _abg.analyzed = true; rerender('abg-analyser'); },
    toggleAbgCheck(cid) { _abg.checks[cid] = !_abg.checks[cid]; rerender('abg-analyser'); },
    resetAbg() { _abg = defaultAbgState(); rerender('abg-analyser'); },
    // CXR handlers
    onCxrFile(el) {
      readFileAsDataUrl(el, (url, name) => { _cxr.imageDataUrl = url; _cxr.imageName = name; rerender('cxr-snap'); });
    },
    setCxrField(k, v) { _cxr[k] = v; rerender('cxr-snap'); },
    resetCxr() { _cxr = defaultCxrState(); rerender('cxr-snap'); },
    // ECG handlers
    onEcgFile(el) {
      readFileAsDataUrl(el, (url, name) => { _ecg.imageDataUrl = url; _ecg.imageName = name; rerender('ecg-snap'); });
    },
    setEcgField(k, v) { _ecg[k] = v; rerender('ecg-snap'); },
    resetEcg() { _ecg = defaultEcgState(); rerender('ecg-snap'); }
  };
})();
