/* ========================================================================
   WITS MMED (PAEDIATRICS) HUB v2 — INTEGRATED MAYAT STUDY HUB MODULE
   Preserves all 5 sub-tabs, 10 walkthrough modules, 7-stage simulator,
   2021-2025 Wits MMed archive, Neonatology topic bank, HOD tools,
   checklists, and localStorage key "mayat_wits_mmed_hub_v2".
   ======================================================================== */
(function () {
  const MMED_HTML = "<div class=\"guardrail\">\n    Wits Compliance Guardrail: NO data collection before final HREC clearance &nbsp;|&nbsp; Disclose all AI use via Appendix B &nbsp;|&nbsp; Verify all citations on PubMed / Scopus\n  </div>\n\n  <div class=\"container\">\n    <div class=\"page-header\">\n      <h1>Wits MMed (Paediatrics) Hub</h1>\n      <span class=\"audit-chip\">Grounded in Wits FHS, SOCM (GSRC 2026), FHS AI Policy (Oct 2025) &amp; WIReDSpace Paediatrics Archive</span>\n    </div>\n\n    <nav class=\"nav-card\" aria-label=\"MMed Hub Sections\">\n      <button class=\"nav-btn active\" data-tab=\"walkthrough\">1. Wits MMed Walkthrough</button>\n      <button class=\"nav-btn\" data-tab=\"simulator\">2. Mini Protocol Simulator</button>\n      <button class=\"nav-btn\" data-tab=\"topics\">3. Past Topics &amp; Neonates Bank</button>\n      <button class=\"nav-btn\" data-tab=\"hod\">4. HOD Governance &amp; Defence</button>\n      <button class=\"nav-btn\" data-tab=\"checklists\">5. Submission Checklists</button>\n    </nav>\n\n    <!-- ========================================================== -->\n    <!-- TAB 1: COMPLETE WITS MMED WALKTHROUGH                      -->\n    <!-- ========================================================== -->\n    <section id=\"tab-walkthrough\" class=\"tab-panel active\">\n      <div class=\"card\">\n        <div style=\"display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;\">\n          <div>\n            <h2 style=\"margin-bottom:2px;\">Your Wits MMed Journey (10 Verified Modules)</h2>\n            <p class=\"muted\">Tick off each module as you complete it. Progress saves automatically on this device.</p>\n          </div>\n          <strong id=\"walkthrough-progress-label\" style=\"color:var(--teal); font-size:0.95rem;\">0 / 10 Completed</strong>\n        </div>\n        <div class=\"progress-wrap\"><div class=\"progress-bar\" id=\"walkthrough-progress-bar\"></div></div>\n      </div>\n\n      <!-- July 2025 Submission Process Pinboard -->\n      <div class=\"card\">\n        <h2>Departmental Contacts &amp; July 2025 Submission Pinboard</h2>\n        <p class=\"muted\">A new Wits submission process for protocols, reports, and examiner nominations took effect in July 2025 (Appendix C15). Save your current Paediatrics Research Coordinator details and Faculty Almanac deadlines here.</p>\n        <div class=\"grid-3\" style=\"margin-top:12px;\">\n          <div class=\"field\">\n            <label for=\"pin-coord\">Paediatrics Research Coordinator (Name &amp; Email)</label>\n            <input type=\"text\" id=\"pin-coord\" placeholder=\"e.g., coordinator.paeds@wits.ac.za\" />\n          </div>\n          <div class=\"field\">\n            <label for=\"pin-deadline\">Next Protocol Assessor Submission Deadline</label>\n            <input type=\"text\" id=\"pin-deadline\" placeholder=\"Check Wits Faculty Almanac (no late submissions)\" />\n          </div>\n          <div class=\"field\">\n            <label for=\"pin-portal\">Appendix C15 Submission Portal / Ulwazi Link</label>\n            <input type=\"text\" id=\"pin-portal\" placeholder=\"Paste current Wits PG Office / Ulwazi link\" />\n          </div>\n        </div>\n      </div>\n\n      <div id=\"walkthrough-modules\"></div>\n    </section>\n\n    <!-- ========================================================== -->\n    <!-- TAB 2: MINI MMED & PROTOCOL SIMULATOR                      -->\n    <!-- ========================================================== -->\n    <section id=\"tab-simulator\" class=\"tab-panel\">\n      <div class=\"card\">\n        <div class=\"sim-toolbar\">\n          <div>\n            <h2 style=\"margin-bottom:2px;\">Wits Paediatrics Mini Protocol Simulator</h2>\n            <p class=\"muted\">Step through all 7 Wits-compliant stages \u2014 or load any past Wits MMed or Neonatology topic from Tab 3.</p>\n          </div>\n          <div style=\"display:flex; gap:8px; flex-wrap:wrap;\">\n            <button class=\"btn btn-outline\" id=\"btn-load-demo\">Load Neonatology Demo (NEC)</button>\n            <button class=\"btn btn-danger\" id=\"btn-reset-sim\">Reset Simulator</button>\n          </div>\n        </div>\n\n        <div class=\"stage-pills\" id=\"stage-pills\">\n          <button class=\"stage-pill active\" data-stage=\"1\">1. Topic &amp; Feasibility</button>\n          <button class=\"stage-pill\" data-stage=\"2\">2. PubMed &amp; Lit Check</button>\n          <button class=\"stage-pill\" data-stage=\"3\">3. Aim &amp; 3 Objectives</button>\n          <button class=\"stage-pill\" data-stage=\"4\">4. Methods, Power &amp; REDCap</button>\n          <button class=\"stage-pill\" data-stage=\"5\">5. Stats Mapper</button>\n          <button class=\"stage-pill\" data-stage=\"6\">6. Paeds Ethics, Gantt &amp; Budget</button>\n          <button class=\"stage-pill\" data-stage=\"7\">7. Audit, Synopsis &amp; Export</button>\n        </div>\n\n        <!-- STAGE 1 -->\n        <div class=\"stage-panel active\" data-stage-panel=\"1\">\n          <h3>Stage 1: Topic &amp; Feasibility Stress-Test</h3>\n          <div class=\"field\">\n            <label for=\"sim-topic\">Rough Paediatric / Neonatal Research Topic</label>\n            <input type=\"text\" id=\"sim-topic\" placeholder=\"e.g., Clinical profile and outcomes of neonates with necrotising enterocolitis at CHBAH\" />\n          </div>\n          <div class=\"grid-2\">\n            <div class=\"field\">\n              <label for=\"sim-study-type\">Wits Acceptable Study Type</label>\n              <select id=\"sim-study-type\">\n                <option value=\"Research Study\">Research Study (most common \u2014 retrospective/prospective)</option>\n                <option value=\"Clinical Audit\">Clinical Audit (review of clinical cases / existing database)</option>\n                <option value=\"Systematic / Scoping Review\">Review of Literature (Cochrane / JBI Systematic or Scoping Review)</option>\n                <option value=\"Contract Research\">Contract Research (requires formal sponsor permission)</option>\n                <option value=\"Case Study\">Case Study (exceptional circumstances only)</option>\n                <option value=\"Clinical Trial\">Clinical Trial (interventional RCT)</option>\n              </select>\n            </div>\n            <div class=\"field\">\n              <label for=\"sim-design\">Temporal Design</label>\n              <select id=\"sim-design\">\n                <option value=\"Retrospective record review\">Retrospective record review (recommended for MMed feasibility)</option>\n                <option value=\"Prospective observational\">Prospective observational study</option>\n                <option value=\"Cross-sectional\">Cross-sectional study</option>\n                <option value=\"Database secondary analysis\">Secondary analysis of existing database</option>\n              </select>\n            </div>\n          </div>\n          <div class=\"grid-2\">\n            <div class=\"field\">\n              <label for=\"sim-site\">Primary Wits Teaching Hospital Site</label>\n              <select id=\"sim-site\">\n                <option value=\"Chris Hani Baragwanath Academic Hospital (CHBAH)\">Chris Hani Baragwanath Academic Hospital (CHBAH)</option>\n                <option value=\"Charlotte Maxeke Johannesburg Academic Hospital (CMJAH)\">Charlotte Maxeke Johannesburg Academic Hospital (CMJAH)</option>\n                <option value=\"Rahima Moosa Mother and Child Hospital (RMMCH)\">Rahima Moosa Mother and Child Hospital (RMMCH)</option>\n                <option value=\"Other / Multi-centre Wits Teaching Hospitals\">Other / Multi-centre Wits Teaching Hospitals</option>\n              </select>\n            </div>\n            <div class=\"field\">\n              <label for=\"sim-supervisors\">Proposed Supervisor(s) &amp; Qualifications (Masters-level minimum)</label>\n              <input type=\"text\" id=\"sim-supervisors\" placeholder=\"e.g., Dr A. Smith (FCPaed, MMed), Prof B. Jones (PhD)\" />\n            </div>\n          </div>\n          <div id=\"feasibility-feedback\"></div>\n        </div>\n\n        <!-- STAGE 2 -->\n        <div class=\"stage-panel\" data-stage-panel=\"2\">\n          <h3>Stage 2: Live Literature &amp; Duplication Check</h3>\n          <p class=\"muted\">Wits protocol guidelines require ~5 pages of Introduction/Background with <strong>10\u201320 real, verified references</strong>. Click below to launch pre-filled searches including WIReDSpace (to check for recent Wits MMed duplication).</p>\n          <div class=\"field\" style=\"margin-top:10px;\">\n            <label for=\"sim-keywords\">Refine Search Keywords (auto-filled from your topic)</label>\n            <input type=\"text\" id=\"sim-keywords\" placeholder=\"e.g., necrotising enterocolitis neonates South Africa outcomes\" />\n          </div>\n          <div class=\"link-grid\" id=\"lit-links\"></div>\n          <div class=\"callout warn\">\n            <strong>Duplication &amp; AI Integrity Check:</strong> Verify with the Paediatrics Research Coordinator that no current or recent registrar is conducting the same study. Never use AI-fabricated references \u2014 verify every citation via PubMed, Google Scholar, or Wits Scopus.\n          </div>\n          <div class=\"field\">\n            <label for=\"sim-refs\">Verified Vancouver Reference Tracker (Aim for 10\u201320 key papers)</label>\n            <textarea id=\"sim-refs\" placeholder=\"1. Author AA, Author BB. Title. Journal. Year;Vol(Issue):Pages.&#10;2. ...\"></textarea>\n          </div>\n        </div>\n\n        <!-- STAGE 3 -->\n        <div class=\"stage-panel\" data-stage-panel=\"3\">\n          <h3>Stage 3: Title, Aim, Hypothesis &amp; 3 Objectives</h3>\n          <p class=\"muted\">Wits MMed Golden Rule: <strong>One research question, three clear objectives</strong>. Your Aim must correspond directly with your Title, and Objectives should start with action verbs (<em>To describe..., To determine..., To compare...</em>).</p>\n          <div class=\"field\" style=\"margin-top:10px;\">\n            <label for=\"sim-title\">Formal Protocol Title</label>\n            <input type=\"text\" id=\"sim-title\" placeholder=\"Clear, concise title matching your Study Aim\" />\n          </div>\n          <div class=\"field\">\n            <label for=\"sim-aim\">Study Aim (\"Therefore the aim of my study is to...\")</label>\n            <textarea id=\"sim-aim\" placeholder=\"Therefore the aim of my study is to...\"></textarea>\n          </div>\n          <div class=\"field\">\n            <label for=\"sim-hypothesis\">Hypothesis (Recommended for comparative / analytic studies)</label>\n            <input type=\"text\" id=\"sim-hypothesis\" placeholder=\"e.g., Lower birth weight and late-onset sepsis are associated with higher mortality...\" />\n          </div>\n          <div class=\"field\">\n            <label for=\"sim-obj1\">Objective 1 (Start with \"To...\")</label>\n            <input type=\"text\" id=\"sim-obj1\" placeholder=\"e.g., To describe the demographic and clinical characteristics of...\" />\n          </div>\n          <div class=\"field\">\n            <label for=\"sim-obj2\">Objective 2 (Start with \"To...\")</label>\n            <input type=\"text\" id=\"sim-obj2\" placeholder=\"e.g., To determine the in-hospital mortality and complication rate of...\" />\n          </div>\n          <div class=\"field\">\n            <label for=\"sim-obj3\">Objective 3 (Start with \"To...\")</label>\n            <input type=\"text\" id=\"sim-obj3\" placeholder=\"e.g., To compare clinical factors between survivors and non-survivors...\" />\n          </div>\n        </div>\n\n        <!-- STAGE 4 -->\n        <div class=\"stage-panel\" data-stage-panel=\"4\">\n          <h3>Stage 4: Methods, Sample Size Guardrail, Operational Definitions &amp; REDCap</h3>\n          <div class=\"grid-2\">\n            <div class=\"field\">\n              <label for=\"sim-population\">Study Population &amp; Period</label>\n              <input type=\"text\" id=\"sim-population\" placeholder=\"e.g., All neonates admitted to CHBAH NICU from 1 Jan 2022 to 31 Dec 2025\" />\n            </div>\n            <div class=\"field\">\n              <label for=\"sim-sample\">Sample Size &amp; Justification</label>\n              <input type=\"text\" id=\"sim-sample\" placeholder=\"e.g., Consecutive sample of ~180 eligible neonates over 4 years\" />\n            </div>\n          </div>\n\n          <!-- Sample Size & Power Guardrail -->\n          <div class=\"callout blue\">\n            <strong>HOD Sample Size &amp; Statistical Power Guardrail:</strong> Unjustified sample sizes are the #1 cause of Assessor Group revisions. Select your justification method below and verify your numbers:\n            <div class=\"grid-3\" style=\"margin-top:10px;\">\n              <div class=\"field\" style=\"margin-bottom:0;\">\n                <label for=\"sim-power-basis\">Justification Basis</label>\n                <select id=\"sim-power-basis\">\n                  <option value=\"Events-per-Variable (EPV >= 10)\">Multivariable Regression (EPV &ge; 10 events/predictor)</option>\n                  <option value=\"Formal Power Calculation (80% power, alpha 0.05)\">Comparative Power Calc (80% power, &alpha; = 0.05)</option>\n                  <option value=\"Precision Estimate (95% CI width)\">Descriptive Precision (95% CI width &plusmn;5\u20137%)</option>\n                  <option value=\"Total Consecutive Cohort (Rare Condition)\">Total Consecutive Cohort (Rare Paediatric Condition)</option>\n                </select>\n              </div>\n              <div class=\"field\" style=\"margin-bottom:0;\">\n                <label for=\"sim-est-events\">Expected Outcome Events (e.g., deaths)</label>\n                <input type=\"number\" id=\"sim-est-events\" value=\"45\" min=\"1\" />\n              </div>\n              <div class=\"field\" style=\"margin-bottom:0;\">\n                <label for=\"sim-est-predictors\">Planned Regression Predictors</label>\n                <input type=\"number\" id=\"sim-est-predictors\" value=\"4\" min=\"1\" />\n              </div>\n            </div>\n            <div id=\"power-feedback\" style=\"margin-top:8px; font-weight:700;\"></div>\n          </div>\n\n          <div class=\"grid-2\">\n            <div class=\"field\">\n              <label for=\"sim-inclusion\">Inclusion Criteria</label>\n              <textarea id=\"sim-inclusion\" placeholder=\"e.g., Confirmed Bell Stage II or III NEC; complete hospital file available\"></textarea>\n            </div>\n            <div class=\"field\">\n              <label for=\"sim-exclusion\">Exclusion Criteria</label>\n              <textarea id=\"sim-exclusion\" placeholder=\"e.g., Major congenital gastrointestinal anomalies; missing primary outcome data\"></textarea>\n            </div>\n          </div>\n\n          <!-- Operational Definitions & Missing Data Plan -->\n          <div class=\"grid-2\">\n            <div class=\"field\">\n              <label for=\"sim-opdefs\">Operational Definitions (Standardised Criteria)</label>\n              <textarea id=\"sim-opdefs\" placeholder=\"e.g., NEC defined by Modified Bell Staging (Stage II/III); Sepsis = positive blood/CSF culture >72h of life (LOS); VLBW = birth weight <1500g.\"></textarea>\n            </div>\n            <div class=\"field\">\n              <label for=\"sim-missing\">Missing Data &amp; File Retrieval Plan</label>\n              <textarea id=\"sim-missing\" placeholder=\"e.g., Cross-check NICU registers with NHLS TrakCare/AARMS; exclude records missing primary outcome; perform complete-case analysis & report % missing per variable.\"></textarea>\n            </div>\n          </div>\n\n          <div class=\"callout info\">\n            <strong>Wits REDCap &amp; POPIA Rule:</strong> Collecting data on <strong>REDCap</strong> is compulsory. Capture continuous variables as <strong>actual numbers</strong> (do NOT categorise during collection). De-identify patient data (POPIA compliant).\n          </div>\n\n          <h3>Tick-Box Data Collection Sheet Builder (Appendix A)</h3>\n          <div style=\"display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;\">\n            <input type=\"text\" id=\"new-var-name\" placeholder=\"Variable name (e.g., Birth weight in grams)\" style=\"flex:2; min-width:200px; padding:8px 11px; border:1px solid #cbd5e1; border-radius:8px;\" />\n            <select id=\"new-var-type\" style=\"flex:1; min-width:170px; padding:8px 11px; border:1px solid #cbd5e1; border-radius:8px;\">\n              <option value=\"Continuous (actual number)\">Continuous (actual number)</option>\n              <option value=\"Categorical (tick-box)\">Categorical (tick-box)</option>\n              <option value=\"Binary (Yes/No)\">Binary (Yes/No)</option>\n              <option value=\"Ordinal (ranked score)\">Ordinal (ranked score)</option>\n            </select>\n            <button class=\"btn btn-primary\" id=\"btn-add-var\">+ Add Variable</button>\n          </div>\n          <table>\n            <thead>\n              <tr><th>Variable</th><th>Data Type</th><th>REDCap / Coding Note</th><th style=\"width:65px;\">Remove</th></tr>\n            </thead>\n            <tbody id=\"var-table-body\"></tbody>\n          </table>\n        </div>\n\n        <!-- STAGE 5 -->\n        <div class=\"stage-panel\" data-stage-panel=\"5\">\n          <h3>Stage 5: Objective-Linked Data Analysis Mapper</h3>\n          <div class=\"callout warn\">\n            <strong>Wits Protocol Rule:</strong> Specify the exact statistical test for <strong>each objective</strong>. Assessors reject vague statements like <em>\"appropriate tests will be used as applicable\"</em>. Remember: you must be actively involved in your own analysis.\n          </div>\n          <table>\n            <thead>\n              <tr><th style=\"width:45%;\">Objective</th><th>Planned Statistical Test(s)</th></tr>\n            </thead>\n            <tbody>\n              <tr>\n                <td><strong>Objective 1:</strong> <span id=\"map-obj1\" class=\"muted\">Not entered yet</span></td>\n                <td>\n                  <select id=\"sim-stat1\">\n                    <option value=\"Descriptive statistics: Mean (SD) for normal continuous; Median (IQR) for skewed continuous; Frequencies & percentages for categorical\">Descriptive: Mean (SD) / Median (IQR) / Frequencies (%)</option>\n                    <option value=\"Unpaired t-test (normal) / Mann-Whitney U test (skewed)\">2 Unpaired Groups: Unpaired t-test / Mann-Whitney U</option>\n                    <option value=\"Chi-square test (or Fisher's Exact if expected cell < 5)\">Categorical Proportions: Chi-square / Fisher's Exact</option>\n                  </select>\n                </td>\n              </tr>\n              <tr>\n                <td><strong>Objective 2:</strong> <span id=\"map-obj2\" class=\"muted\">Not entered yet</span></td>\n                <td>\n                  <select id=\"sim-stat2\">\n                    <option value=\"Proportions with 95% Confidence Intervals; Incidence / Mortality rate calculation\">Proportions with 95% CI / Incidence or Mortality Rate</option>\n                    <option value=\"Kaplan-Meier survival curve with Log-rank test\">Time-to-Event: Kaplan-Meier + Log-rank test</option>\n                    <option value=\"Paired t-test (normal) / Wilcoxon signed-rank test (skewed)\">Paired Before/After: Paired t-test / Wilcoxon signed-rank</option>\n                    <option value=\"One-way ANOVA (normal) / Kruskal-Wallis test (skewed)\">&ge; 3 Groups: One-way ANOVA / Kruskal-Wallis</option>\n                  </select>\n                </td>\n              </tr>\n              <tr>\n                <td><strong>Objective 3:</strong> <span id=\"map-obj3\" class=\"muted\">Not entered yet</span></td>\n                <td>\n                  <select id=\"sim-stat3\">\n                    <option value=\"Unpaired t-test / Mann-Whitney U (continuous) & Chi-square / Fisher's Exact (categorical), followed by Multivariable Logistic Regression (Adjusted Odds Ratios with 95% CI)\">Univariable (t-test/Mann-Whitney/Chi-sq) + Multivariable Logistic Regression (aOR, 95% CI)</option>\n                    <option value=\"Cox Proportional Hazards Regression (Hazard Ratios with 95% CI)\">Cox Proportional Hazards Regression (HR, 95% CI)</option>\n                    <option value=\"Pearson r (normal linear) or Spearman rho (non-parametric) correlation\">Correlation: Pearson r / Spearman rho</option>\n                    <option value=\"McNemar's test for paired categorical proportions\">Paired Categorical: McNemar's test</option>\n                  </select>\n                </td>\n              </tr>\n            </tbody>\n          </table>\n          <div class=\"grid-2\" style=\"margin-top:12px;\">\n            <div class=\"field\">\n              <label for=\"sim-software\">Statistical Software</label>\n              <select id=\"sim-software\">\n                <option value=\"STATA (via Wits network/VPN)\">STATA (via Wits network / VPN)</option>\n                <option value=\"Statistica (Wits licence)\">Statistica (Wits licence)</option>\n                <option value=\"SPSS / R with Wits HSRO Biostatistician guidance\">SPSS / R with Wits HSRO Biostatistician guidance</option>\n              </select>\n            </div>\n            <div class=\"field\">\n              <label for=\"sim-biostats\">Wits HSRO Biostats Support</label>\n              <input type=\"text\" id=\"sim-biostats\" value=\"Wits FHS Research Office Biostatistician consultation (consultations.HSRO@wits.ac.za)\" />\n            </div>\n          </div>\n        </div>\n\n        <!-- STAGE 6 -->\n        <div class=\"stage-panel\" data-stage-panel=\"6\">\n          <h3>Stage 6: Paediatric Ethics Decision Tree, Gatekeepers, Gantt &amp; Budget</h3>\n\n          <!-- Paediatric Ethics Decision Tree -->\n          <div class=\"field\">\n            <label for=\"sim-ethics-pathway\">Paediatric Ethics Consent / Assent Pathway (Select Your Study Type)</label>\n            <select id=\"sim-ethics-pathway\">\n              <option value=\"retrospective\">Retrospective Record Review / Audit (Existing hospital files or neonatal database)</option>\n              <option value=\"prospective-neonates\">Prospective Study \u2014 Neonates / Infants / Children &lt; 7 years</option>\n              <option value=\"prospective-older\">Prospective Study \u2014 Children &ge; 7 years / Adolescents</option>\n              <option value=\"waiver\">Non-Human / Fully Anonymised Public Dataset / Lab Cell Lines</option>\n            </select>\n          </div>\n          <div id=\"paeds-ethics-tree-box\" class=\"callout blue\"></div>\n\n          <div id=\"gatekeeper-box\" class=\"callout info\"></div>\n\n          <div class=\"grid-2\">\n            <div class=\"field\">\n              <label for=\"sim-nhls\">Requires NHLS Pathology Data?</label>\n              <select id=\"sim-nhls\">\n                <option value=\"No\">No \u2014 hospital clinical records only</option>\n                <option value=\"Yes\">Yes \u2014 requires NHLS AARMS application</option>\n              </select>\n            </div>\n            <div class=\"field\">\n              <label for=\"sim-ai-plan\">Wits FHS AI Usage Plan (Appendix A &amp; B)</label>\n              <select id=\"sim-ai-plan\">\n                <option value=\"No generative AI tools will be used; Appendix B signed accordingly.\">No generative AI tools used (Appendix B signed)</option>\n                <option value=\"Wits-approved Microsoft Copilot used for grammar/clarity only; agreed in writing with supervisor (Appendix A) and disclosed in Appendix B.\">Wits Microsoft Copilot for editing/clarity only (Appendix A &amp; B)</option>\n              </select>\n            </div>\n          </div>\n\n          <h3>Predicted Budget Table (Check against R40,000 SOCM MMed Fund Cap)</h3>\n          <div class=\"grid-2\">\n            <div class=\"field\">\n              <label for=\"bud-labs\">Lab Reagents / Assays / Consumables (ZAR)</label>\n              <input type=\"number\" id=\"bud-labs\" value=\"0\" min=\"0\" />\n            </div>\n            <div class=\"field\">\n              <label for=\"bud-print\">Photocopying / Data &amp; Airtime / Transport (ZAR)</label>\n              <input type=\"number\" id=\"bud-print\" value=\"1500\" min=\"0\" />\n            </div>\n          </div>\n          <div class=\"grid-2\">\n            <div class=\"field\">\n              <label for=\"bud-software\">Specialist Software / Editing (ZAR)</label>\n              <input type=\"number\" id=\"bud-software\" value=\"0\" min=\"0\" />\n            </div>\n            <div class=\"field\">\n              <label for=\"sim-funding-source\">Funding Source</label>\n              <input type=\"text\" id=\"sim-funding-source\" value=\"Self-funded / Planned application to SOCM MMed Research Fund after HREC clearance\" />\n            </div>\n          </div>\n          <div id=\"budget-summary\" class=\"callout ok\"></div>\n\n          <h3>Timing (Year 1\u20134 Gantt Summary)</h3>\n          <div class=\"field\">\n            <label for=\"sim-gantt\">Expected Project Timeline</label>\n            <textarea id=\"sim-gantt\">Year 1 (Q1\u2013Q4): Compulsory courses (Research Methodology, Basic Statistics, TRREE Ethics), protocol drafting &amp; Assessor Group submission.\nYear 2 (Q1\u2013Q4): FGSC approval, Wits HREC (Medical) + NHRD + Hospital CEO clearance, REDCap data collection.\nYear 3 (Q1\u2013Q4): Data cleaning, biostatistical analysis (with HSRO), manuscript write-up (Submissible / Publication format).\nYear 4 (Q1\u2013Q2): Examiner nomination (6\u20138 weeks prior), internal exam, Oral Defence, final submission &ge;6 months before CMSA Part II.</textarea>\n          </div>\n          <div class=\"field\">\n            <label for=\"sim-problems\">Anticipated Problems / Limitations (Section 8 of Wits Template)</label>\n            <textarea id=\"sim-problems\" placeholder=\"e.g., Missing or incomplete retrospective hospital files; delays in obtaining hospital CEO / NHLS AARMS clearance.\"></textarea>\n          </div>\n        </div>\n\n        <!-- STAGE 7 -->\n        <div class=\"stage-panel\" data-stage-panel=\"7\">\n          <h3>Stage 7: Assessor Group Red-Flag Audit, Appendix B1 Synopsis &amp; Export</h3>\n\n          <!-- Live Red-Flag Pre-Submission Audit -->\n          <div id=\"red-flag-audit\" class=\"callout info\"></div>\n\n          <p class=\"muted\" style=\"margin-top:10px;\">The Wits Protocol Cover Sheet (Appendix B1) requires a <strong>200\u2013300 word synopsis</strong> with four exact sub-headings: <em>Introduction and justification for study, Aim/s, Proposed methodology, Expected outcome/s</em>.</p>\n          <div style=\"display:flex; justify-content:space-between; align-items:center; margin:10px 0 6px; flex-wrap:wrap; gap:8px;\">\n            <button class=\"btn btn-primary\" id=\"btn-autogenerate-synopsis\">Auto-Draft Synopsis from Stages 1\u20136</button>\n            <span id=\"word-count-badge\" class=\"badge-pill\" style=\"background:#e2e8f0; color:#1e293b; border:none;\">0 words (Target: 200\u2013300)</span>\n          </div>\n          <div class=\"field\">\n            <textarea id=\"sim-synopsis\" style=\"min-height:170px;\" placeholder=\"Click 'Auto-Draft Synopsis from Stages 1\u20136' or type your 200\u2013300 word synopsis here...\"></textarea>\n          </div>\n\n          <h3 style=\"margin-top:14px;\">Full Wits Protocol Outline Preview</h3>\n          <div class=\"export-preview\" id=\"protocol-export-preview\"></div>\n          <div style=\"display:flex; gap:10px; flex-wrap:wrap; margin-top:12px;\" class=\"no-print\">\n            <button class=\"btn btn-primary\" id=\"btn-copy-draft\">Copy Protocol Outline</button>\n            <button class=\"btn btn-navy\" onclick=\"window.print()\">Print / Save as PDF</button>\n          </div>\n        </div>\n\n        <div class=\"stage-nav-footer no-print\">\n          <button class=\"btn btn-outline\" id=\"btn-prev-stage\">&larr; Previous Stage</button>\n          <button class=\"btn btn-primary\" id=\"btn-next-stage\">Next Stage &rarr;</button>\n        </div>\n      </div>\n    </section>\n\n    <!-- ========================================================== -->\n    <!-- TAB 3: LAST 5 YEARS WITS MMED ARCHIVE & NEONATES IDEAS     -->\n    <!-- ========================================================== -->\n    <section id=\"tab-topics\" class=\"tab-panel\">\n      <div class=\"card\">\n        <h2>Last 5 Years of Wits Paediatrics MMed Topics (2021\u20132025 Archive)</h2>\n        <p class=\"muted\">Real, verified Wits MMed (Paediatrics &amp; Child Health) dissertations from WIReDSpace. Click <strong>\"Practice in Simulator\"</strong> on any topic to reverse-engineer its protocol structure, methods, and statistics.</p>\n        <div class=\"filter-bar\" id=\"archive-filters\">\n          <button class=\"filter-btn active\" data-filter=\"all\">All (9)</button>\n          <button class=\"filter-btn\" data-filter=\"Neonatology\">Neonatology (5)</button>\n          <button class=\"filter-btn\" data-filter=\"General & Subspecialties\">Cardiology, HIV &amp; Oncology (4)</button>\n        </div>\n        <div class=\"grid-2\" id=\"archive-grid\"></div>\n      </div>\n\n      <div class=\"card\">\n        <h2>High-Yield Neonatology MMed Topic Ideas (Ready to Build)</h2>\n        <p class=\"muted\">Practical, retrospective-friendly Neonatal topics tailored to CHBAH, CMJAH, and Rahima Moosa. Click <strong>\"Load into Simulator\"</strong> to start drafting a full Wits protocol immediately (always check departmental duplication first).</p>\n        <div class=\"grid-2\" id=\"neo-ideas-grid\" style=\"margin-top:12px;\"></div>\n      </div>\n    </section>\n\n    <!-- ========================================================== -->\n    <!-- TAB 4: HOD GOVERNANCE, DEADLINES & ORAL DEFENCE            -->\n    <!-- ========================================================== -->\n    <section id=\"tab-hod\" class=\"tab-panel\">\n\n      <!-- 1. Backward-Planning Deadline Calculator -->\n      <div class=\"card\">\n        <h2>1. Backward-Planning MMed Deadline Calculator</h2>\n        <p class=\"muted\">Enter your target <strong>CMSA Part II exam date</strong> to calculate every Wits backward milestone automatically (based on the 6-month rule, 6\u20138 week examiner nomination lead time, and 6-week internal exam cutoff before Oral Defence).</p>\n        <div class=\"grid-2\" style=\"margin-top:12px; align-items:end;\">\n          <div class=\"field\" style=\"margin-bottom:0;\">\n            <label for=\"calc-part2-date\">Target CMSA Part II Exam Date</label>\n            <input type=\"date\" id=\"calc-part2-date\" />\n          </div>\n          <div class=\"callout info\" style=\"margin:0;\">\n            <strong>2026 Wits Oral Defence Dates (Submission Deadlines):</strong><br/>\n            17/18 Apr (2 Mar) &bull; 18/19 Jun (30 Apr) &bull; 13/14 Aug (30 Jun) &bull; 12/13 Nov (30 Sep)\n          </div>\n        </div>\n        <div class=\"deadline-grid\" id=\"deadline-results\"></div>\n      </div>\n\n      <!-- 2. HREC 5-Year Validity & Amendment Tracker -->\n      <div class=\"card\">\n        <h2>2. Wits HREC 5-Year Validity &amp; Amendment Tracker</h2>\n        <p class=\"muted\">Wits HREC (Medical) clearance certificates are valid for <strong>5 years</strong>. Adding any new variable after approval requires a formal HREC amendment before capturing that variable.</p>\n        <div class=\"grid-3\" style=\"margin-top:12px;\">\n          <div class=\"field\">\n            <label for=\"hrec-num\">HREC Clearance Number</label>\n            <input type=\"text\" id=\"hrec-num\" placeholder=\"e.g., M260412\" />\n          </div>\n          <div class=\"field\">\n            <label for=\"hrec-date\">Clearance Issue Date</label>\n            <input type=\"date\" id=\"hrec-date\" />\n          </div>\n          <div class=\"field\">\n            <label for=\"hrec-amend\">Amendments Logged (if any)</label>\n            <input type=\"text\" id=\"hrec-amend\" placeholder=\"e.g., Added NHLS culture variable (approved)\" />\n          </div>\n        </div>\n        <div id=\"hrec-expiry-box\" class=\"callout info\">Enter your HREC issue date above to calculate your 5-year expiry date.</div>\n      </div>\n\n      <!-- 3. Assessor Group Revisions Response Table -->\n      <div class=\"card\">\n        <h2>3. Assessor Group Revisions Response Table (Outcomes i\u2013iii)</h2>\n        <p class=\"muted\">If your protocol receives Outcomes (i), (ii), or (iii), Wits requires a <strong>covering letter detailing every change by exact page &amp; paragraph</strong>, signed off by both Supervisor and HOD. Note: The PG Committee can appoint a co-supervisor or over-rule an Assessor Group decision.</p>\n        <div class=\"grid-3\" style=\"margin-top:10px;\">\n          <input type=\"text\" id=\"rev-comment\" placeholder=\"Assessor Comment\" style=\"padding:8px 10px; border:1px solid #cbd5e1; border-radius:8px;\" />\n          <input type=\"text\" id=\"rev-action\" placeholder=\"Action / Revision Taken\" style=\"padding:8px 10px; border:1px solid #cbd5e1; border-radius:8px;\" />\n          <div style=\"display:flex; gap:6px;\">\n            <input type=\"text\" id=\"rev-page\" placeholder=\"Page & Para (e.g., p.4, para 2)\" style=\"flex:1; padding:8px 10px; border:1px solid #cbd5e1; border-radius:8px;\" />\n            <button class=\"btn btn-primary\" id=\"btn-add-rev\">+ Add</button>\n          </div>\n        </div>\n        <table>\n          <thead><tr><th>Assessor Comment</th><th>Revision / Action Taken</th><th style=\"width:160px;\">Page &amp; Paragraph</th><th style=\"width:65px;\">Del</th></tr></thead>\n          <tbody id=\"rev-table-body\"></tbody>\n        </table>\n        <button class=\"btn btn-outline btn-sm\" id=\"btn-copy-revs\">Copy Revisions Table for Covering Letter</button>\n      </div>\n\n      <!-- 4. Supervisor Accountability & Authorship Log -->\n      <div class=\"card\">\n        <h2>4. Supervisor Accountability &amp; Authorship Agreement Log</h2>\n        <p class=\"muted\">Lock in first-author status early (student MUST be first author for Publication/Submissible models) and track draft turnaround times alongside Appendix B3 (Principles of Supervision) and Appendix A (written AI agreement).</p>\n        <div class=\"grid-2\" style=\"margin-top:10px;\">\n          <div class=\"field\">\n            <label for=\"auth-order\">Agreed Authorship Order (1st Author = Registrar)</label>\n            <input type=\"text\" id=\"auth-order\" placeholder=\"1. Dr [Your Name] (1st Author), 2. Supervisor 1, 3. Supervisor 2\" />\n          </div>\n          <div class=\"field\">\n            <label for=\"auth-ai-date\">Date of Written Supervisor AI Agreement Email (Appendix A)</label>\n            <input type=\"date\" id=\"auth-ai-date\" />\n          </div>\n        </div>\n        <div class=\"grid-3\">\n          <input type=\"text\" id=\"sup-milestone\" placeholder=\"Milestone (e.g., Protocol Draft v1 sent)\" style=\"padding:8px 10px; border:1px solid #cbd5e1; border-radius:8px;\" />\n          <input type=\"date\" id=\"sup-date\" style=\"padding:8px 10px; border:1px solid #cbd5e1; border-radius:8px;\" />\n          <div style=\"display:flex; gap:6px;\">\n            <input type=\"text\" id=\"sup-status\" placeholder=\"Turnaround / Feedback Notes\" style=\"flex:1; padding:8px 10px; border:1px solid #cbd5e1; border-radius:8px;\" />\n            <button class=\"btn btn-primary\" id=\"btn-add-sup\">+ Log</button>\n          </div>\n        </div>\n        <table>\n          <thead><tr><th>Milestone</th><th style=\"width:120px;\">Date</th><th>Feedback / Turnaround Notes</th><th style=\"width:65px;\">Del</th></tr></thead>\n          <tbody id=\"sup-table-body\"></tbody>\n        </table>\n      </div>\n\n      <!-- 5. Publication Model & Target Journal Strategy -->\n      <div class=\"card\">\n        <h2>5. Publication Model &amp; Target Journal / DHET Strategy</h2>\n        <div class=\"callout warn\">\n          <strong>Critical Exemption Rule:</strong> Publication in a peer-reviewed, DHET/university-accredited (RINC) journal exempts you from internal &amp; external examination \u2014 <strong>UNLESS</strong> the Faculty examination process was already initiated before final journal acceptance.\n        </div>\n        <div class=\"callout ok\">\n          <strong>Mandatory First Affiliation (Required for APC Reimbursement &amp; RINC):</strong><br/>\n          <code>Department of Paediatrics and Child Health, School of Clinical Medicine, Faculty of Health Sciences, University of the Witwatersrand</code><br/>\n          <span class=\"muted\">Use your Wits email as corresponding author. Proofreading &amp; English language editing are available via the SOCM HOS Office.</span>\n        </div>\n        <table>\n          <thead><tr><th>Common Wits Paediatrics Target Journal</th><th>Best Fit</th><th>Accreditation Reminder</th></tr></thead>\n          <tbody>\n            <tr><td><strong>South African Journal of Child Health (SAJCH)</strong></td><td>Local clinical audits, VLBW/NICU cohorts, SA epidemiology</td><td>Verify current DHET / SciELO SA listing before submission</td></tr>\n            <tr><td><strong>South African Medical Journal (SAMJ)</strong></td><td>High-impact national policy, major tertiary outcomes</td><td>DHET / PubMed / Scopus accredited</td></tr>\n            <tr><td><strong>BMC Pediatrics</strong></td><td>Retrospective analytic cohorts, multivariable risk models</td><td>DOAJ / PubMed / Scopus (check Wits APC funding eligibility)</td></tr>\n            <tr><td><strong>Paediatrics and International Child Health</strong></td><td>LMIC neonatal/paediatric clinical cohorts &amp; reviews</td><td>PubMed / Scopus (verify DHET list annually)</td></tr>\n            <tr><td><strong>Journal of Tropical Pediatrics</strong></td><td>Infectious diseases, malnutrition, LMIC neonatal care</td><td>PubMed / Scopus (verify DHET list annually)</td></tr>\n          </tbody>\n        </table>\n      </div>\n\n      <!-- 6. 10-Minute Oral Defence Blueprint & Examiner Q&A Bank (NO TIMER) -->\n      <div class=\"card\">\n        <h2>6. Oral Defence Blueprint (10-Min Presentation + 5-Min Q&amp;A) &amp; Examiner Q&amp;A Bank</h2>\n        <p class=\"muted\">Evaluated alongside the FHS Marking Rubric and the two core examiner benchmarks: (1) adequate acquaintance with research methods, and (2) satisfactory literary style and presentation.</p>\n        <h3>Recommended 10-Slide Structure (~1 Minute per Slide)</h3>\n        <table>\n          <thead><tr><th style=\"width:85px;\">Slide</th><th>Content Focus</th><th>What the External Examiner Checks</th></tr></thead>\n          <tbody>\n            <tr><td><strong>Slide 1</strong></td><td>Title, Candidate, Supervisors &amp; Hospital Site</td><td>Clear, concise title matching study aim</td></tr>\n            <tr><td><strong>Slide 2</strong></td><td>Background &amp; Local Clinical Gap (Funnel)</td><td>Why this matters in Johannesburg / SA paediatrics</td></tr>\n            <tr><td><strong>Slide 3</strong></td><td>Research Question, Aim &amp; 3 Objectives</td><td>Tight alignment between aim and objectives</td></tr>\n            <tr><td><strong>Slide 4</strong></td><td>Methods: Design, Population, Inclusion/Exclusion &amp; Ethics</td><td>HREC number, REDCap/POPIA compliance, operational definitions</td></tr>\n            <tr><td><strong>Slide 5</strong></td><td>Data Analysis &amp; Sample Flow Diagram (STROBE)</td><td>Exact tests linked to objectives; transparent exclusions/missing files</td></tr>\n            <tr><td><strong>Slide 6</strong></td><td>Results 1: Baseline Characteristics (Table 1)</td><td>Parametric (mean/SD) vs non-parametric (median/IQR) accuracy</td></tr>\n            <tr><td><strong>Slide 7</strong></td><td>Results 2: Primary Outcomes &amp; Regression / Survival</td><td>Effect sizes (aOR/HR) with 95% CIs, not just p-values</td></tr>\n            <tr><td><strong>Slide 8</strong></td><td>Discussion: Comparison with Local &amp; Global Literature</td><td>Why your numbers differ from HIC or prior SA cohorts</td></tr>\n            <tr><td><strong>Slide 9</strong></td><td>Strengths &amp; Limitations (Bias &amp; Confounding)</td><td>Honest appraisal of retrospective bias, missing data, single-centre scope</td></tr>\n            <tr><td><strong>Slide 10</strong></td><td>Clinical Recommendations &amp; Conclusion</td><td>Actionable unit-level takeaway; no new data introduced</td></tr>\n          </tbody>\n        </table>\n\n        <h3>High-Yield External Examiner Q&amp;A Bank (5-Minute Question Time)</h3>\n        <div id=\"examiner-qa-list\"></div>\n      </div>\n\n    </section>\n\n    <!-- ========================================================== -->\n    <!-- TAB 5: SUBMISSION & COMPLIANCE CHECKLISTS                  -->\n    <!-- ========================================================== -->\n    <section id=\"tab-checklists\" class=\"tab-panel\">\n      <div class=\"card\">\n        <div style=\"display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;\">\n          <div>\n            <h2 style=\"margin-bottom:2px;\">Wits MMed Submission &amp; Compliance Checklists</h2>\n            <p class=\"muted\">Every item below is directly from the Wits FHS/SOCM 2025/2026 checklists. Ticks save automatically.</p>\n          </div>\n          <button class=\"btn btn-outline\" id=\"btn-reset-checks\">Reset Checklists</button>\n        </div>\n      </div>\n      <div id=\"checklists-container\"></div>\n    </section>\n  </div>\n\n  <div class=\"toast\" id=\"mmed-toast\">Loaded into Protocol Simulator!</div>";
  let _activeTab = "walkthrough";


    /* ================================================================
       DATA: 10 VERIFIED WITS MMED WALKTHROUGH MODULES
       ================================================================ */
    const WALKTHROUGH_MODULES = [
      {
        id: "m1", num: "01", title: "HPCSA & Wits University Requirements",
        html: `
          <ul>
            <li><strong>HPCSA Specialist Registration requires:</strong> (1) Prescribed time in an accredited teaching hospital, (2) Approved Registrar post number, (3) Passing Part II of the CMSA exam, and (4) Passing an MMed research report approved by an Ethics committee.</li>
            <li><strong>Wits MMed Duration &amp; Eligibility:</strong> 3–5 years; HPCSA registration as a Medical Practitioner (Supernumerary: limited registration); holding a training post in a teaching hospital.</li>
            <li><strong>Mandatory Annual Registration:</strong> Register every year by the <strong>end of January</strong> at the Postgraduate Office (Phillip V Tobias Building, 2nd Floor, Cnr York &amp; Princess of Wales Terrace, Parktown) and pay fees. <em>You cannot submit a protocol or final report if not registered for that academic year.</em></li>
            <li><strong>Degree Structure:</strong> Coursework (CMSA Primary &amp; Final exams) + Research Report (<strong>Part I</strong> and <strong>Part II</strong> under the unique Paediatrics registration code).</li>
            <li><strong>Changing Clinical Discipline:</strong> Notify PG Office &amp; HPCSA; transferable projects require a support letter from supervisors and the new divisional head.</li>
          </ul>`
      },
      {
        id: "m2", num: "02", title: "Year 1–4 Milestones & Keys to Achieving Success",
        html: `
          <table>
            <thead><tr><th>Year</th><th>Wits MMed Milestones</th></tr></thead>
            <tbody>
              <tr><td><strong>Year 1</strong></td><td>Research Methodology, Basic Statistics &amp; Research Ethics courses; identify topic &amp; supervisor(s); conceptualise project; Protocol &amp; Ethics preparation.</td></tr>
              <tr><td><strong>Year 2</strong></td><td>Protocol &amp; Ethics submission and approval; Data collection.</td></tr>
              <tr><td><strong>Year 3</strong></td><td>Write initial chapters/drafts with supervisor revisions; Data analysis; Draft full MMed report.</td></tr>
              <tr><td><strong>Year 4</strong></td><td>Finalise MMed report; <strong>submit at least 6 months before final exam</strong>; Examination &amp; review.</td></tr>
            </tbody>
          </table>
          <div class="callout ok">
            <strong>Wits Keys to Success:</strong> Keep it simple with sufficient depth &bull; <strong>1 research question, 3 objectives</strong> &bull; Retrospective designs are practical &bull; Ensure sufficient data &bull; Choose and utilise your supervisor carefully &bull; Keep to timelines &bull; Present at congress.
          </div>`
      },
      {
        id: "m3", num: "03", title: "Research Report Part I: Compulsory Courses, Topic & Supervisors",
        html: `
          <ul>
            <li><strong>3 Compulsory Courses (required before protocol submission):</strong>
              <ol>
                <li><strong>Research Methodology Course</strong> (FHS online or departmental in-house; assessment must be passed for certificate).</li>
                <li><strong>Basic Statistics Course</strong> (assessment must be passed for certificate).</li>
                <li><strong>Basic Research Ethics Training</strong> within the last 3 years (e.g., free <a href="https://elearning.trree.org/login/index.php" target="_blank" rel="noopener">TRREE Module 1</a>).</li>
              </ol>
            </li>
            <li><strong>Topic Selection:</strong> Take a <em>Project on Offer</em> from your HOD/consultants, OR propose a <em>Self-initiated Project</em> (verify no duplication with your Research Coordinator; clinical trials are <strong>not recommended</strong> due to insurance costs; requires unit head permission).</li>
            <li><strong>Supervisors:</strong> Two supervisors advised (not compulsory); at least one field expert; all supervisors must hold at least an equivalent <strong>Masters-level degree</strong>.</li>
            <li><strong>5 Acceptable Study Types (Faculty PG Booklet):</strong> (a) Clinical Audit, (b) Comprehensive/Systematic/Scoping Literature Review (<a href="http://www.cochrane.org/resources/handbook/" target="_blank" rel="noopener">Cochrane</a> / <a href="https://jbi.global/" target="_blank" rel="noopener">JBI</a>), (c) Research Study (most common), (d) Contract Research (sponsor permission required), (e) Case Study (exceptional circumstances only).</li>
          </ul>`
      },
      {
        id: "m4", num: "04", title: "Writing & Formatting the Wits MMed Protocol",
        html: `
          <ul>
            <li><strong>Strict Formatting:</strong> Maximum <strong>10 typed pages</strong> (including references; excluding questionnaires/appendices). Proposals &gt;5 pages over the limit may be rejected. Font: <strong>12-point Arial or Times New Roman, 1.5 line spacing</strong>.</li>
            <li><strong>Style Rules:</strong> UK English spelling; italics for species names, journal titles, and book titles; numerals 10 and below in words; never start a sentence with a numeral; <strong>Table legends ABOVE</strong> tables, <strong>Figure legends BELOW</strong> figures; axis titles on graphs; consistent <strong>Vancouver (numbering)</strong> referencing.</li>
            <li><strong>Required Sections:</strong> Cover Sheet (Appendix B1 with 200–300 word Synopsis), TOC/Lists/Nomenclature, 1. Intro/Background (~5 pages, 10–20 refs, funnel approach), 2. Study Aim &amp; Objectives ("To..."), 3. Methods (with tick-box data sheet for retrospective reviews), 4. Data Analysis (objective-linked, never "as applicable"), 5. Ethics, 6. Timing (Gantt), 7. Funding (budget table), 8. Problems, References &amp; Appendices.</li>
          </ul>`
      },
      {
        id: "m5", num: "05", title: "Protocol Submission & Assessor Group Meeting",
        html: `
          <div class="callout warn">
            <strong>Important:</strong> New submission process for research, protocols &amp; examiner nominations took effect in <strong>July 2025</strong> (Appendix C15). No late submissions accepted; no Nov/Dec submissions for Jan meetings.
          </div>
          <ul>
            <li><strong>Mandatory Submission Pack:</strong> Supervisor-approved Protocol, signed Cover Sheet (B1) with PG Office registration proof, Appointment of Supervisors (B2), Principles of Supervision (B3), HREC Declaration (B4), <strong>Turnitin Similarity Report</strong> (email <a href="mailto:ulwazihelp@wits.ac.za">ulwazihelp@wits.ac.za</a> for HSC-SCMD-PG Similarity Report 2026 on <a href="https://ulwazi.wits.ac.za/courses/82138" target="_blank" rel="noopener">Ulwazi</a>), Course Certificates (Methodology, Stats, Ethics), and signed <strong>FHS AI Declaration (Appendix B)</strong>.</li>
            <li><strong>Assessor Group Meeting:</strong> Both <strong>candidate AND at least one supervisor</strong> must attend. PG Committee can appoint a co-supervisor or over-rule an Assessor Group decision.</li>
            <li><strong>4 Possible Outcomes:</strong> (i) Revision to Supervisor (and HOD if specified); (ii) Revision to Original Assessor Group/Chair; (iii) Revision &amp; resubmission to next Assessor Group Meeting; (iv) Candidate goes ahead.</li>
            <li><strong>FGSC Approval Letter:</strong> Emailed to your Wits address — required for HREC submission.</li>
          </ul>`
      },
      {
        id: "m6", num: "06", title: "Ethics & Institutional Approvals (Mandatory Gatekeepers)",
        html: `
          <div class="callout danger">
            <strong>HARD RULE:</strong> NO DATA COLLECTION MAY COMMENCE BEFORE RECEIVING YOUR FINAL WITS HREC (MEDICAL) CLEARANCE CERTIFICATE.
          </div>
          <ul>
            <li><strong>1. Wits HREC (Medical):</strong> Online at <a href="https://www.witsethics.co.za/login.aspx" target="_blank" rel="noopener">witsethics.co.za</a> (valid for 5 years; requires Supervisor + Academic HOD/Research Coordinator signatures).</li>
            <li><strong>2. National Health Research Database (NHRD):</strong> Mandatory for all hospital studies at <a href="https://nhrd.health.gov.za/" target="_blank" rel="noopener">nhrd.health.gov.za</a>.</li>
            <li><strong>3. Hospital CEO Permission (required before final HREC certificate is issued):</strong> CHBAH (HOD &rarr; MAC &rarr; CEO); CMJAH (Streamlined Research Committee PG process); Rahima Moosa (<a href="https://form.123formbuilder.com/1265499" target="_blank" rel="noopener">Online Approval Form</a>).</li>
            <li><strong>4. NHLS Pathology Data:</strong> Apply via <a href="https://aarms.nhls.ac.za/NHLS_AARMS/Public/Default.aspx" target="_blank" rel="noopener">NHLS AARMS</a> (Dr Babatyi Malope-Kgokong, <code>babatyi.kgokong@nhls.ac.za</code>).</li>
            <li><strong>5. Existing Databases:</strong> Requires formal Gatekeeper permission letter.</li>
          </ul>`
      },
      {
        id: "m7", num: "07", title: "Research Report Part II: REDCap Data Collection & Biostatistics",
        html: `
          <ul>
            <li><strong>REDCap is Compulsory:</strong> Faculty-approved, POPIA-compliant software. Export as single Excel sheet (1 variable/column, 1 patient/row).</li>
            <li><strong>Capture Continuous Variables as Actual Numbers:</strong> Never categorise continuous data during collection. Any extra variables added later require an HREC amendment.</li>
            <li><strong>Active Involvement in Statistics:</strong> Book free one-on-one <strong>Wits HSRO Biostats Consultations</strong> (Philip V Tobias, CHBAH, Helen Joseph, Rahima Moosa) via <a href="mailto:consultations.HSRO@wits.ac.za">consultations.HSRO@wits.ac.za</a> (Mr Anteneh Yalew, Dr Clarence Yah, Prof Elena Libhaber).</li>
            <li><strong>Software:</strong> Statistica (Wits licence) &amp; STATA (via Wits network/VPN) at <a href="https://tools.health.wits.ac.za/software/" target="_blank" rel="noopener">tools.health.wits.ac.za/software</a>.</li>
          </ul>`
      },
      {
        id: "m8", num: "08", title: "Writing Up, Submission Formats & Oral Defence Examination",
        html: `
          <ul>
            <li><strong>Student Must Be First Author</strong> with supervisor/co-author contribution letter.</li>
            <li><strong>1. Publication Model (Best):</strong> Published / "In press" in a peer-reviewed DHET-accredited (RINC) journal after degree registration &rarr; <strong>EXEMPT from examination</strong> (unless Faculty exam already initiated).</li>
            <li><strong>2. Submissible Format (Standard):</strong> Submission-ready manuscript + target journal Author Guidelines + approved protocol (with extended lit review) + appendices.</li>
            <li><strong>3. Monograph Format (Not encouraged):</strong> 60–80 pages (20% general/refs, 25% intro/lit review, 25% methods, 30% results/discussion).</li>
            <li><strong>Examination:</strong> Confidential Examiner Nomination 6 weeks–2 months prior; Internal Exam (3 weeks; due 6 weeks before Oral Defence); Oral Defence (10-min PPT + 5-min Q&amp;A); 4 weeks for post-defence corrections.</li>
          </ul>`
      },
      {
        id: "m9", num: "09", title: "SOCM MMed Research Fund",
        html: `
          <ul>
            <li><strong>Deadlines:</strong> March, May, July, September (requires Assessor Group + HREC approval first).</li>
            <li><strong>Caps:</strong> Up to <strong>R40,000</strong> project budget (labs, reagents, consumables, specialist software; NO laptops/equipment/stationery); up to <strong>R10,000</strong> (local) / <strong>R20,000</strong> (international) conference registration for presenters; petrol at R4.95/km, data/airtime, catering max R1,000.</li>
            <li><strong>Enquiries:</strong> <a href="mailto:Boipelo.Kgosinkwe@wits.ac.za">Boipelo.Kgosinkwe@wits.ac.za</a> &bull; <a href="https://www.wits.ac.za/funding-portal/" target="_blank" rel="noopener">Wits Funding Portal</a>.</li>
          </ul>`
      },
      {
        id: "m10", num: "10", title: "Copyright, Plagiarism & Wits FHS AI Guidelines (21 Oct 2025)",
        html: `
          <ul>
            <li><strong>Copyright (Act 98 of 1978):</strong> Fair use = max 10% (1 chapter/article) for private study; no cut-and-paste.</li>
            <li><strong>Plagiarism (Rule 18):</strong> Always paraphrase &amp; cite in Vancouver style, or use quotation marks.</li>
            <li><strong>Wits FHS Generative AI Policy (21 Oct 2025):</strong> Approved tool = <a href="https://copilot.microsoft.com/" target="_blank" rel="noopener">Microsoft Copilot</a> (Wits ICT login). Prohibited: generating proposals/reports verbatim, fabricating citations, uploading patient data. Mandatory: written supervisor AI agreement at start (Appendix A), document in Methodology, submit signed FHS AI Declaration (Appendix B).</li>
          </ul>`
      }
    ];

    /* ================================================================
       DATA: LAST 5 YEARS WITS PAEDIATRICS MMED ARCHIVE (2021–2025)
       ================================================================ */
    const PAST_MMED_ARCHIVE = [
      {
        year: "2025",
        category: "Neonatology",
        site: "Chris Hani Baragwanath Academic Hospital (CHBAH)",
        author: "C.M. Roman (2025)",
        title: "Survival of Very Low Birth Weight Babies Born at Chris Hani Baragwanath Academic Hospital: A Retrospective Study",
        summary: "Retrospective cohort (N=756: 280 ELBW, 476 VLBW; median BW 1162g) evaluating survival rates and maternal/neonatal risk factors for mortality.",
        preset: {
          topic: "Survival outcomes and risk factors for mortality in Very Low Birth Weight (VLBW) neonates at CHBAH",
          studyType: "Research Study",
          design: "Retrospective record review",
          site: "Chris Hani Baragwanath Academic Hospital (CHBAH)",
          keywords: "very low birth weight survival outcomes South Africa CHBAH",
          aim: "Therefore the aim of my study is to determine the survival rate and identify maternal and neonatal factors associated with mortality among VLBW neonates born at CHBAH.",
          hypothesis: "Extremely low birth weight (<1000g), lack of antenatal steroids, and late-onset sepsis are independently associated with higher mortality.",
          obj1: "To describe the maternal, perinatal, and clinical characteristics of VLBW and ELBW neonates admitted to CHBAH.",
          obj2: "To determine overall and birth-weight-stratified survival to hospital discharge.",
          obj3: "To compare clinical factors between survivors and non-survivors to identify independent predictors of mortality.",
          population: "All VLBW neonates (<1500g) admitted to CHBAH neonatal unit over a 12–24 month period",
          sample: "Consecutive cohort of ~750 VLBW neonates (sufficient EPV for multivariable logistic regression)",
          inclusion: "Live-born neonates with birth weight 500g–1499g admitted to the neonatal unit.",
          exclusion: "Lethal congenital anomalies; missing birth weight or final discharge outcome.",
          opdefs: "VLBW: birth weight <1500g; ELBW: birth weight <1000g; Survival: discharged alive from hospital.",
          nhls: "Yes"
        }
      },
      {
        year: "2025",
        category: "Neonatology",
        site: "Other / Multi-centre Wits Teaching Hospitals",
        author: "K.L. Sebolai (2025)",
        title: "Placental Pathology of Neonates Diagnosed with Encephalopathy Soon After Birth: A Retrospective Analytic Study",
        summary: "Retrospective analytic study examining placental histopathology (including maternal vascular malperfusion) in neonates diagnosed with neonatal encephalopathy (NE).",
        preset: {
          topic: "Placental histopathology findings in neonates diagnosed with neonatal encephalopathy (NE) soon after birth",
          studyType: "Research Study",
          design: "Retrospective record review",
          site: "Chris Hani Baragwanath Academic Hospital (CHBAH)",
          keywords: "placental pathology neonatal encephalopathy hypoxic ischaemic encephalopathy South Africa",
          aim: "Therefore the aim of my study is to describe the placental histopathological abnormalities in neonates diagnosed with neonatal encephalopathy and evaluate their association with intrapartum hypoxia and short-term outcomes.",
          hypothesis: "Maternal vascular malperfusion (MVM) and acute chorioamnionitis are significantly associated with moderate-to-severe neonatal encephalopathy.",
          obj1: "To describe the maternal, perinatal, and clinical characteristics of neonates diagnosed with neonatal encephalopathy.",
          obj2: "To determine the spectrum and frequency of placental histopathological lesions (Amsterdam consensus criteria).",
          obj3: "To compare placental pathology findings between neonates with mild versus moderate-to-severe encephalopathy and discharge outcomes.",
          population: "Term and near-term neonates (>=36 weeks) diagnosed with neonatal encephalopathy with submitted placentas",
          sample: "Consecutive retrospective sample of eligible neonates with NHLS placental pathology reports",
          inclusion: "Neonates >=36 weeks gestation with NE (Thompson/Sarnat score) and available placental histology.",
          exclusion: "Major congenital malformations; genetic/metabolic syndromes; missing placental histology.",
          opdefs: "Placental lesions classified per Amsterdam Placental Workshop Group Consensus; NE graded via Thompson/Sarnat score.",
          nhls: "Yes"
        }
      },
      {
        year: "2024",
        category: "Neonatology",
        site: "Charlotte Maxeke Johannesburg Academic Hospital (CMJAH)",
        author: "L. Hogarth (2024)",
        title: "Infective Endocarditis in Neonates at Charlotte Maxeke Johannesburg Academic Hospital: A Retrospective Study (January 2015–March 2021)",
        summary: "Retrospective review of neonatal infective endocarditis in structurally normal and abnormal hearts; documented 42.9% case fatality rate and predominance of nosocomial Gram-negative and fungal pathogens.",
        preset: {
          topic: "Clinical profile, microbiology, and outcomes of infective endocarditis in neonates at CMJAH",
          studyType: "Research Study",
          design: "Retrospective record review",
          site: "Charlotte Maxeke Johannesburg Academic Hospital (CMJAH)",
          keywords: "neonatal infective endocarditis nosocomial sepsis South Africa",
          aim: "Therefore the aim of my study is to describe the clinical presentation, microbiological profile, predisposing risk factors, and mortality of neonates diagnosed with infective endocarditis at CMJAH.",
          hypothesis: "Central venous catheterisation and nosocomial Gram-negative or fungal sepsis are the primary risk factors for neonatal infective endocarditis.",
          obj1: "To describe the demographics, underlying cardiac anatomy, and predisposing risk factors of neonates with infective endocarditis.",
          obj2: "To determine the causative organisms, echocardiographic findings, and all-cause case fatality rate.",
          obj3: "To compare clinical and microbiological characteristics between survivors and non-survivors.",
          population: "All neonates diagnosed with infective endocarditis at CMJAH from Jan 2015 to Mar 2021",
          sample: "Total consecutive cohort of all diagnosed neonatal infective endocarditis cases over 6 years",
          inclusion: "Neonates meeting modified Duke criteria with echocardiographic vegetation or confirmed IE.",
          exclusion: "Incomplete medical records lacking echocardiography or outcome data.",
          opdefs: "Infective endocarditis defined using modified Duke criteria; nosocomial infection = onset >72 hours post-admission.",
          nhls: "Yes"
        }
      },
      {
        year: "2023",
        category: "Neonatology",
        site: "Chris Hani Baragwanath Academic Hospital (CHBAH)",
        author: "K. Mabasa (2023)",
        title: "Prevalence and Risk Factors of Intraventricular Hemorrhage in Very Low Birth Weight Infants at Chris Hani Baragwanath Academic Hospital",
        summary: "Submissible-format (SAJCH) retrospective case-control/cohort study in VLBW neonates; identified low 5-min Apgar, intubation, and meningitis as risk factors, and antenatal steroids & MgSO4 as protective.",
        preset: {
          topic: "Prevalence, risk factors, and mortality of intraventricular haemorrhage (IVH) in VLBW infants at CHBAH",
          studyType: "Research Study",
          design: "Retrospective record review",
          site: "Chris Hani Baragwanath Academic Hospital (CHBAH)",
          keywords: "intraventricular hemorrhage very low birth weight neonates South Africa risk factors",
          aim: "Therefore the aim of my study is to determine the prevalence, risk factors, and short-term mortality of intraventricular haemorrhage in VLBW neonates at CHBAH.",
          hypothesis: "Lower birth weight, low 5-minute Apgar score, mechanical ventilation, and meningitis increase the odds of IVH, whereas antenatal steroids and MgSO4 are protective.",
          obj1: "To determine the overall and grade-specific prevalence of IVH (Papile grades I–IV) in VLBW neonates.",
          obj2: "To identify perinatal and postnatal risk factors and protective factors associated with IVH.",
          obj3: "To compare mortality and post-haemorrhagic hydrocephalus rates between VLBW neonates with and without IVH.",
          population: "VLBW neonates (<1500g) who underwent cranial ultrasound at CHBAH",
          sample: "Consecutive retrospective sample of VLBW infants with documented cranial ultrasound findings",
          inclusion: "Neonates <1500g with at least one cranial ultrasound performed during NICU admission.",
          exclusion: "Major CNS congenital malformations; death prior to cranial ultrasound.",
          opdefs: "IVH graded I–IV using Papile classification on cranial ultrasound; PHHC = post-haemorrhagic hydrocephalus.",
          nhls: "No"
        }
      },
      {
        year: "2021/22",
        category: "Neonatology",
        site: "Charlotte Maxeke Johannesburg Academic Hospital (CMJAH)",
        author: "T.L. Turner (2021/2022)",
        title: "Epidemiology of Culture-Proven Early-Onset Neonatal Sepsis in a Tertiary Hospital in Johannesburg",
        summary: "Retrospective study (CMJAH) describing incidence, pathogen spectrum (GBS vs Gram-negative bacilli), antimicrobial resistance, and significantly higher mortality in Gram-negative EONS.",
        preset: {
          topic: "Epidemiology, antimicrobial susceptibility, and mortality of culture-proven early-onset neonatal sepsis (EONS) at CMJAH",
          studyType: "Research Study",
          design: "Retrospective record review",
          site: "Charlotte Maxeke Johannesburg Academic Hospital (CMJAH)",
          keywords: "early onset neonatal sepsis culture proven South Africa epidemiology",
          aim: "Therefore the aim of my study is to determine the incidence, pathogen profile, antimicrobial susceptibility, and mortality of culture-proven early-onset neonatal sepsis at CMJAH.",
          hypothesis: "Gram-negative early-onset neonatal sepsis is associated with significantly higher mortality than Gram-positive sepsis.",
          obj1: "To determine the incidence and baseline maternal/neonatal characteristics of culture-proven EONS.",
          obj2: "To describe the causative bacterial pathogens and antimicrobial susceptibility profiles.",
          obj3: "To compare mortality between Gram-negative and Gram-positive EONS and identify risk factors for death.",
          population: "All neonates with positive blood or CSF cultures within the first 72 hours of life at CMJAH",
          sample: "Consecutive retrospective cohort of all culture-proven EONS cases over 3–5 years",
          inclusion: "Neonates with pathogenic organism isolated from blood/CSF collected <=72 hours of life.",
          exclusion: "Blood culture contaminants (e.g., single coagulase-negative Staphylococcus without clinical sepsis).",
          opdefs: "EONS: culture-proven bacterial bloodstream or CSF infection within <=72 hours of birth.",
          nhls: "Yes"
        }
      },
      {
        year: "2025",
        category: "General & Subspecialties",
        site: "Chris Hani Baragwanath Academic Hospital (CHBAH)",
        author: "L.T. Mazibuko (2025)",
        title: "Factors Associated with Paediatric Medulloblastoma: A Descriptive Study of Patients Treated in Johannesburg (2015–2022)",
        summary: "Paediatric Oncology descriptive cohort analysing presentation delay, radiological/histopathological features, residual tumour size (>1.5 cm²), and survival outcomes.",
        preset: {
          topic: "Clinical presentation, histopathological profile, and outcomes of paediatric medulloblastoma in Johannesburg",
          studyType: "Research Study",
          design: "Retrospective record review",
          site: "Chris Hani Baragwanath Academic Hospital (CHBAH)",
          keywords: "paediatric medulloblastoma South Africa outcomes prognostic factors",
          aim: "Therefore the aim of my study is to describe the clinical, radiological, and histopathological characteristics and outcomes of children treated for medulloblastoma in Johannesburg.",
          hypothesis: "Younger age (<=3 years), advanced stage at presentation, and residual tumour >1.5 cm2 are associated with poorer survival.",
          obj1: "To describe the demographic, clinical presentation, and symptom duration of children with medulloblastoma.",
          obj2: "To describe the radiological staging, surgical resection extent, and histopathological subtypes.",
          obj3: "To determine overall survival and factors associated with mortality.",
          population: "Children (<14 years) diagnosed and treated for medulloblastoma in Johannesburg (2015–2022)",
          sample: "Total consecutive cohort of all paediatric medulloblastoma cases over 8 years",
          inclusion: "Histologically confirmed medulloblastoma in children <14 years.",
          exclusion: "Other posterior fossa CNS tumours; missing histology or follow-up records.",
          opdefs: "High-risk medulloblastoma: age <=3 years, metastatic disease (M1–M4), or post-op residual tumour >1.5 cm2.",
          nhls: "Yes"
        }
      },
      {
        year: "2025",
        category: "General & Subspecialties",
        site: "Other / Multi-centre Wits Teaching Hospitals",
        author: "M. Mahdi (2025)",
        title: "Peri-Operative Outcomes of Patients Undergoing Atrio-Ventricular Septal Defect Repair at a Tertiary/Quaternary Children's Hospital in Johannesburg",
        summary: "Paediatric Cardiology retrospective review of peri-operative morbidity, ICU length of stay, and mortality following AVSD surgical repair.",
        preset: {
          topic: "Peri-operative outcomes of paediatric patients undergoing Atrio-Ventricular Septal Defect (AVSD) repair",
          studyType: "Clinical Audit",
          design: "Retrospective record review",
          site: "Other / Multi-centre Wits Teaching Hospitals",
          keywords: "atrioventricular septal defect surgical repair outcomes paediatric South Africa",
          aim: "Therefore the aim of my study is to evaluate the peri-operative morbidity, ICU length of stay, and 30-day mortality of children undergoing AVSD repair in Johannesburg.",
          hypothesis: "Younger age at repair, severe pulmonary hypertension, and prolonged cardiopulmonary bypass time increase post-operative morbidity.",
          obj1: "To describe the baseline clinical characteristics and Trisomy 21 prevalence in children undergoing AVSD repair.",
          obj2: "To determine peri-operative complication rates, ventilation duration, ICU stay, and 30-day mortality.",
          obj3: "To compare peri-operative outcomes between complete and partial AVSD and identify predictors of prolonged ICU stay.",
          population: "All paediatric patients undergoing surgical AVSD repair at the tertiary children's hospital",
          sample: "Consecutive surgical cohort over 3–5 years",
          inclusion: "Children <18 years undergoing primary complete or partial AVSD repair.",
          exclusion: "Unbalanced AVSD routed to single-ventricle palliation.",
          opdefs: "Peri-operative mortality: death within 30 days of surgery or prior to hospital discharge.",
          nhls: "No"
        }
      },
      {
        year: "2022/23",
        category: "General & Subspecialties",
        site: "Rahima Moosa Mother and Child Hospital (RMMCH)",
        author: "J. Keal (2022/2023)",
        title: "The Impact of Caregiver Mortality on Treatment Outcomes in Children and Adolescents Living with HIV at Empilweni Clinic",
        summary: "Retrospective database analysis (N=1,171 at Rahima Moosa); found 10% documented caregiver mortality, significantly associated with stunting (p=0.01) and wasting (p=0.02).",
        preset: {
          topic: "Impact of caregiver mortality on viral suppression and nutritional outcomes in children living with HIV at Empilweni Clinic",
          studyType: "Research Study",
          design: "Database secondary analysis",
          site: "Rahima Moosa Mother and Child Hospital (RMMCH)",
          keywords: "caregiver mortality children HIV treatment outcomes South Africa",
          aim: "Therefore the aim of my study is to determine the prevalence of caregiver mortality and evaluate its impact on viral suppression, CD4 count, and anthropometry in children and adolescents living with HIV.",
          hypothesis: "Children who experience primary caregiver mortality have higher rates of stunting, wasting, and viral non-suppression.",
          obj1: "To determine the proportion of children and adolescents living with HIV with a documented caregiver death.",
          obj2: "To describe viral load suppression, ART regimens, and nutritional status (stunting/wasting) in the cohort.",
          obj3: "To compare clinical, virological, and anthropometric outcomes between children with and without caregiver mortality.",
          population: "Children and adolescents attending Empilweni HIV Clinic, RMMCH",
          sample: "Existing clinic cohort (~1,171 patients with recorded caregiver vital status)",
          inclusion: "Patients <19 years actively attending the clinic with recorded caregiver vital status.",
          exclusion: "Patients with missing caregiver vital status in the clinic database.",
          opdefs: "Stunting: height-for-age Z-score <-2 SD; Wasting: weight-for-height/BMI-for-age Z-score <-2 SD (WHO standards).",
          nhls: "No"
        }
      },
      {
        year: "2022",
        category: "General & Subspecialties",
        site: "Chris Hani Baragwanath Academic Hospital (CHBAH)",
        author: "J.K. Afrika (2022)",
        title: "Characteristics of Tetralogy of Fallot in Children Seen at Chris Hani Baragwanath Academic Hospital",
        summary: "Retrospective descriptive study of clinical presentation, echocardiographic anatomy, palliative vs definitive surgical timelines, and outcomes in children with Tetralogy of Fallot.",
        preset: {
          topic: "Clinical characteristics, management timelines, and outcomes of children with Tetralogy of Fallot at CHBAH",
          studyType: "Research Study",
          design: "Retrospective record review",
          site: "Chris Hani Baragwanath Academic Hospital (CHBAH)",
          keywords: "Tetralogy of Fallot children South Africa clinical characteristics outcomes",
          aim: "Therefore the aim of my study is to describe the clinical presentation, echocardiographic features, management pathways, and outcomes of children with Tetralogy of Fallot at CHBAH.",
          hypothesis: "Delayed age at diagnosis and limited surgical theatre capacity result in high rates of hypercyanotic spells prior to definitive repair.",
          obj1: "To describe the age at presentation, clinical signs, and associated genetic syndromes in children with TOF.",
          obj2: "To determine the proportion undergoing palliative shunts versus complete repair and median waiting times.",
          obj3: "To evaluate pre- and post-operative morbidity and survival outcomes.",
          population: "All children diagnosed with Tetralogy of Fallot at CHBAH Paediatric Cardiology Unit",
          sample: "Consecutive retrospective cohort over 5 years",
          inclusion: "Echocardiographically confirmed Tetralogy of Fallot in children <14 years.",
          exclusion: "Complex single-ventricle anatomy or pulmonary atresia with intact ventricular septum.",
          opdefs: "Hypercyanotic spell: acute episode of severe cyanosis/hypoxaemia requiring emergency intervention.",
          nhls: "No"
        }
      }
    ];

    /* ================================================================
       DATA: CURATED NEONATOLOGY TOPIC IDEAS OF INTEREST
       ================================================================ */
    const NEONATOLOGY_IDEAS = [
      {
        badge: "NICU Sepsis & AMR",
        title: "Carbapenem-Resistant Enterobacterales (CRE) Late-Onset Sepsis in VLBW Neonates",
        desc: "Retrospective review + NHLS AARMS linkage examining incidence, risk factors (ventilation, prior broad-spectrum antibiotics, TPN), and 28-day mortality.",
        preset: {
          topic: "Risk factors, antimicrobial susceptibility, and mortality of Carbapenem-Resistant Enterobacterales (CRE) late-onset sepsis in VLBW neonates",
          studyType: "Research Study",
          design: "Retrospective record review",
          site: "Chris Hani Baragwanath Academic Hospital (CHBAH)",
          keywords: "carbapenem resistant enterobacterales neonatal sepsis VLBW South Africa",
          aim: "Therefore the aim of my study is to determine the incidence, risk factors, and mortality associated with culture-proven CRE late-onset sepsis in VLBW neonates.",
          hypothesis: "Prolonged mechanical ventilation, central venous catheters, and prior carbapenem exposure independently predict CRE sepsis and mortality.",
          obj1: "To describe the demographic, perinatal, and microbiological profile of VLBW neonates with CRE late-onset sepsis.",
          obj2: "To determine the antimicrobial susceptibility patterns and 28-day case fatality rate of CRE sepsis.",
          obj3: "To compare clinical exposures and mortality between VLBW neonates with CRE sepsis and non-CRE Gram-negative sepsis.",
          population: "VLBW neonates (<1500g) with culture-proven late-onset Gram-negative sepsis (>72h of life)",
          sample: "Consecutive 3-year cohort (~150–200 culture-proven Gram-negative sepsis episodes)",
          inclusion: "Birth weight <1500g; pathogenic Gram-negative isolate on blood/CSF culture >72h of life.",
          exclusion: "Early-onset sepsis (<=72h); polymicrobial contaminants; missing outcome data.",
          opdefs: "CRE: Enterobacterales resistant to at least one carbapenem (CLSI/EUCAST breakpoints); LOS: onset >72h of life.",
          nhls: "Yes"
        }
      },
      {
        badge: "Neuro-Neonatology",
        title: "Therapeutic Hypothermia for Moderate-to-Severe HIE: Protocol Adherence & Short-Term Outcomes",
        desc: "Clinical audit of cooling initiation within 6 hours, temperature stability, seizure burden, cranial ultrasound/MRI findings, and discharge survival.",
        preset: {
          topic: "Adherence to therapeutic hypothermia protocols and short-term outcomes in neonates with moderate-to-severe HIE",
          studyType: "Clinical Audit",
          design: "Retrospective record review",
          site: "Charlotte Maxeke Johannesburg Academic Hospital (CMJAH)",
          keywords: "therapeutic hypothermia hypoxic ischaemic encephalopathy neonates South Africa outcomes",
          aim: "Therefore the aim of my study is to audit adherence to therapeutic hypothermia protocols and evaluate short-term in-hospital outcomes of neonates cooled for moderate-to-severe HIE.",
          hypothesis: "Delayed cooling initiation (>6 hours) and outborn status are associated with higher in-hospital mortality.",
          obj1: "To describe the perinatal characteristics, Thompson scores, and cooling eligibility of neonates receiving therapeutic hypothermia.",
          obj2: "To audit key cooling quality metrics (time to target 33.5°C, duration of 72 hours, rewarming compliance).",
          obj3: "To compare clinical factors and mortality between inborn and outborn cooled neonates.",
          population: "Term/near-term neonates (>=36 weeks, >=1800g) treated with therapeutic hypothermia over 3 years",
          sample: "Consecutive retrospective sample of ~120–150 cooled neonates",
          inclusion: "Neonates >=36 weeks receiving active or passive therapeutic hypothermia for moderate/severe HIE.",
          exclusion: "Major congenital anomalies; lethal chromosomal abnormalities.",
          opdefs: "HIE graded via Thompson score (>=7 moderate/severe) and modified Sarnat staging; Target temp: 33.0–34.0°C for 72h.",
          nhls: "No"
        }
      },
      {
        badge: "Neonatal GI / Surgery",
        title: "Necrotising Enterocolitis (Bell Stage II/III): Medical vs Surgical Outcomes & Mortality Predictors",
        desc: "High-yield retrospective cohort comparing Bell Stage II vs III, timing of surgery/drainage, sepsis co-infection, and predictors of survival.",
        preset: {
          topic: "Clinical profile, management and short-term outcomes of neonates with Necrotising Enterocolitis (NEC)",
          studyType: "Research Study",
          design: "Retrospective record review",
          site: "Chris Hani Baragwanath Academic Hospital (CHBAH)",
          keywords: "necrotising enterocolitis neonates South Africa mortality risk factors",
          aim: "Therefore the aim of my study is to describe the clinical profile, management, and short-term in-hospital outcomes of neonates diagnosed with Bell Stage II and III necrotising enterocolitis.",
          hypothesis: "Lower birth weight, culture-proven late-onset sepsis, and Bell Stage III disease are independently associated with increased mortality.",
          obj1: "To describe the demographic, perinatal, and clinical characteristics of neonates with Bell Stage II and III NEC.",
          obj2: "To determine the medical versus surgical management rates and overall in-hospital mortality rate.",
          obj3: "To compare clinical and laboratory factors between survivors and non-survivors to identify independent predictors of mortality.",
          population: "All neonates admitted to NICU with Bell Stage II/III NEC over 4 years",
          sample: "Consecutive retrospective sample (~160–200 neonates)",
          inclusion: "Modified Bell Stage II or III NEC confirmed clinically and radiologically.",
          exclusion: "Spontaneous intestinal perforation without NEC; major congenital GI anomalies.",
          opdefs: "NEC defined by Modified Bell Staging (Stage II: pneumatosis intestinalis; Stage III: perforation/shock).",
          nhls: "Yes"
        }
      },
      {
        badge: "Respiratory / Preterm",
        title: "Bronchopulmonary Dysplasia (BPD) in VLBW Infants: Incidence, Ventilation Exposure & Home Oxygen",
        desc: "Retrospective cohort assessing BPD rates at 36 weeks postmenstrual age, nasal CPAP vs IPPV duration, postnatal steroids, and discharge oxygen needs.",
        preset: {
          topic: "Incidence, risk factors, and respiratory outcomes of Bronchopulmonary Dysplasia (BPD) in VLBW neonates",
          studyType: "Research Study",
          design: "Retrospective record review",
          site: "Rahima Moosa Mother and Child Hospital (RMMCH)",
          keywords: "bronchopulmonary dysplasia very low birth weight neonates South Africa",
          aim: "Therefore the aim of my study is to determine the incidence, risk factors, and discharge respiratory outcomes of bronchopulmonary dysplasia in VLBW infants surviving to 28 days.",
          hypothesis: "Prolonged invasive mechanical ventilation, late-onset sepsis, and hsPDA are independently associated with moderate-to-severe BPD.",
          obj1: "To determine the incidence and severity grading of BPD among VLBW neonates surviving to 28 days/36 weeks PMA.",
          obj2: "To describe respiratory support modalities (surfactant, CPAP, IPPV) and postnatal corticosteroid use.",
          obj3: "To identify perinatal and NICU risk factors associated with moderate-to-severe BPD and home oxygen requirement.",
          population: "VLBW neonates (<1500g, <32 weeks GA) surviving to 28 days of life",
          sample: "Consecutive 2–3 year cohort (~250 VLBW survivors)",
          inclusion: "Birth weight <1500g and gestational age <32 weeks surviving >=28 days.",
          exclusion: "Major congenital cardiopulmonary anomalies; transfer out prior to 36 weeks PMA.",
          opdefs: "BPD defined by Jensen 2019 / NICHD criteria (oxygen or respiratory support requirement at 36 weeks PMA).",
          nhls: "No"
        }
      },
      {
        badge: "Ophthalmology Audit",
        title: "Retinopathy of Prematurity (ROP) Screening Compliance & Treatment-Requiring ROP Audit",
        desc: "Practical clinical audit measuring % of eligible VLBW infants screened on time, incidence of any ROP vs Type 1 ROP, and reasons for missed screening.",
        preset: {
          topic: "Compliance with Retinopathy of Prematurity (ROP) screening guidelines and incidence of treatment-requiring ROP",
          studyType: "Clinical Audit",
          design: "Retrospective record review",
          site: "Chris Hani Baragwanath Academic Hospital (CHBAH)",
          keywords: "retinopathy of prematurity screening compliance South Africa VLBW",
          aim: "Therefore the aim of my study is to audit compliance with unit ROP screening guidelines and determine the incidence and risk factors for treatment-requiring ROP.",
          hypothesis: "Early discharge to step-down facilities and lack of outpatient follow-up tracking drive missed ROP screenings.",
          obj1: "To determine the proportion of eligible preterm infants who received timely inpatient/outpatient ROP screening.",
          obj2: "To determine the incidence of any ROP and treatment-requiring (Type 1) ROP requiring anti-VEGF or laser.",
          obj3: "To identify clinical and systemic factors associated with missed screening and severe ROP.",
          population: "All preterm infants meeting South African ROP screening criteria (<1500g or <32 weeks GA)",
          sample: "Consecutive 12–24 month cohort (~300 eligible infants)",
          inclusion: "Infants <1500g or <32 weeks GA surviving to 4 weeks postnatal age / 31 weeks PMA.",
          exclusion: "Death prior to first scheduled ROP screening window.",
          opdefs: "ROP classified by ICROP-3 criteria; Treatment-requiring ROP defined per ETROP Type 1 criteria.",
          nhls: "No"
        }
      },
      {
        badge: "Neonatal Nephrology",
        title: "Neonatal Acute Kidney Injury (AKI) in Critically Ill Neonates: Incidence & Nephrotoxin Exposure",
        desc: "Retrospective NICU + NHLS creatinine study using modified neonatal KDIGO criteria to quantify AKI burden, aminoglycoside/vancomycin exposure, and mortality.",
        preset: {
          topic: "Incidence, nephrotoxic exposures, and mortality of Acute Kidney Injury (AKI) in NICU neonates",
          studyType: "Research Study",
          design: "Retrospective record review",
          site: "Charlotte Maxeke Johannesburg Academic Hospital (CMJAH)",
          keywords: "neonatal acute kidney injury KDIGO NICU South Africa mortality",
          aim: "Therefore the aim of my study is to determine the incidence, staging, nephrotoxic medication exposure, and mortality of acute kidney injury in neonates admitted to NICU.",
          hypothesis: "Neonatal AKI (KDIGO Stage 2–3) is independently associated with prolonged NICU stay and increased in-hospital mortality.",
          obj1: "To determine the incidence and modified KDIGO staging (Stages 1–3) of AKI in NICU admissions.",
          obj2: "To describe associated clinical conditions (sepsis, HIE, PDA) and nephrotoxic drug exposures.",
          obj3: "To compare length of stay and mortality between neonates with and without AKI.",
          population: "All neonates admitted to NICU for >=48 hours with >=2 serum creatinine measurements",
          sample: "Consecutive 12–18 month NICU cohort (~200–250 neonates)",
          inclusion: "NICU stay >=48 hours with baseline and follow-up serum creatinine results on NHLS.",
          exclusion: "Congenital anomalies of the kidney and urinary tract (CAKUT); lethal anomalies.",
          opdefs: "AKI defined by modified neonatal KDIGO serum creatinine criteria (rise >=26.5 umol/L in 48h or >=1.5x trough).",
          nhls: "Yes"
        }
      },
      {
        badge: "KMC & Nutrition",
        title: "Growth Velocity & Outcomes of VLBW Neonates in a Tertiary Kangaroo Mother Care (KMC) Unit",
        desc: "Audit of daily weight gain (g/kg/day), extrauterine growth restriction at discharge, hypothermia/readmission rates, and breastmilk feeding rates.",
        preset: {
          topic: "Growth velocity, feeding practices, and discharge outcomes of VLBW neonates in a Kangaroo Mother Care (KMC) ward",
          studyType: "Clinical Audit",
          design: "Retrospective record review",
          site: "Rahima Moosa Mother and Child Hospital (RMMCH)",
          keywords: "kangaroo mother care growth velocity VLBW neonates South Africa",
          aim: "Therefore the aim of my study is to evaluate daily weight-gain velocity, feeding practices, and short-term clinical outcomes of VLBW neonates admitted to the KMC unit.",
          hypothesis: "Exclusive breastmilk with fortification and continuous KMC achieve target growth velocity (>=15 g/kg/day) with low readmission rates.",
          obj1: "To describe the baseline characteristics, entry weight, and feeding regimens of VLBW neonates entering KMC.",
          obj2: "To determine mean daily weight-gain velocity (g/kg/day), length of KMC stay, and rate of transfer back to acute NICU.",
          obj3: "To identify factors associated with suboptimal weight gain (<15 g/kg/day) or extrauterine growth restriction at discharge.",
          population: "Stable VLBW neonates (<1500g at birth) admitted to the KMC ward over 12–18 months",
          sample: "Consecutive cohort of ~200 KMC admissions",
          inclusion: "Birth weight <1500g; admitted to KMC ward for >=5 days with recorded admission/discharge weights.",
          exclusion: "Major congenital anomalies affecting growth; missing discharge weight.",
          opdefs: "Growth velocity calculated via Patel exponential method (g/kg/day); EUGR: discharge weight <10th centile (Fenton/Intergrowth-21st).",
          nhls: "No"
        }
      },
      {
        badge: "Neonatal Cardiology",
        title: "Management & Outcomes of Haemodynamically Significant PDA (hsPDA) in Preterm Neonates <32 Weeks",
        desc: "Retrospective comparison of conservative management vs oral paracetamol vs ibuprofen vs surgical ligation and associated morbidities (NEC, IVH, BPD).",
        preset: {
          topic: "Management strategies, closure rates, and morbidities of haemodynamically significant PDA in preterm neonates <32 weeks",
          studyType: "Research Study",
          design: "Retrospective record review",
          site: "Chris Hani Baragwanath Academic Hospital (CHBAH)",
          keywords: "patent ductus arteriosus paracetamol ibuprofen preterm neonates South Africa",
          aim: "Therefore the aim of my study is to describe the management strategies, ductal closure rates, and short-term morbidities of preterm neonates (<32 weeks) with echocardiographically confirmed hsPDA.",
          hypothesis: "Oral paracetamol achieves comparable ductal closure rates to ibuprofen with fewer gastrointestinal and renal adverse events.",
          obj1: "To describe the clinical and echocardiographic characteristics of preterm neonates (<32 weeks) with hsPDA.",
          obj2: "To determine ductal closure rates across conservative, paracetamol, ibuprofen, and surgical ligation groups.",
          obj3: "To compare rates of NEC, IVH, BPD, AKI, and mortality across management strategies.",
          population: "Preterm neonates <32 weeks GA with echocardiographically confirmed hsPDA over 3 years",
          sample: "Consecutive cohort of ~120–160 preterm infants with hsPDA",
          inclusion: "Gestational age <32 weeks with hsPDA confirmed on formal cardiology/neonatology echo.",
          exclusion: "Duct-dependent congenital heart disease; major congenital anomalies.",
          opdefs: "hsPDA defined by ductal diameter >=1.5mm with LA:Ao ratio >=1.4 and/or reversed diastolic flow in descending aorta.",
          nhls: "No"
        }
      }
    ];

    /* ================================================================
       DATA: EXAMINER Q&A BANK
       ================================================================ */
    const EXAMINER_QA = [
      {
        q: "1. How did selection bias or missing hospital files affect your mortality / prevalence estimate?",
        a: "State your exact retrieval rate (e.g., 92% of files found), compare key demographics of missing vs included cases if available from ward registers, and explain the likely direction of bias (e.g., if deaths are archived separately, missing files may underestimate mortality)."
      },
      {
        q: "2. Why did you choose Logistic Regression instead of Cox Proportional Hazards Regression (or vice versa)?",
        a: "Logistic regression models a binary outcome (died vs survived) over a fixed window and gives Odds Ratios (OR). Cox regression is used when time-to-event and censoring (patients transferred out or discharged early) matter, giving Hazard Ratios (HR)."
      },
      {
        q: "3. Your sample size was a convenience sample — was your study adequately powered for your multivariable model?",
        a: "Cite the Events-Per-Variable (EPV >= 10) rule for your logistic regression, acknowledge if any subgroup had wide 95% confidence intervals (Type II error / low power), and frame secondary associations as hypothesis-generating."
      },
      {
        q: "4. You found an association between Factor X and Mortality — does that prove causation?",
        a: "No. Retrospective observational studies identify associations, not causation, due to residual confounding (unmeasured severity of illness, antenatal factors) and reverse causality. Explain which confounders you adjusted for in multivariable regression."
      },
      {
        q: "5. Why did you report Medians (IQR) for birth weight/stay instead of Means (SD)?",
        a: "Because continuous clinical data like NICU length of stay or CRP are skewed (non-parametric), where outliers pull the mean. We tested normality (Shapiro-Wilk / histogram) and used non-parametric tests (Mann-Whitney U / Kruskal-Wallis) accordingly."
      },
      {
        q: "6. How did you ensure POPIA compliance and child protection in your retrospective study?",
        a: "No data were collected until final Wits HREC (Medical) clearance (with waiver of informed consent) and Hospital CEO permission were issued. Data were captured directly into password-protected Wits REDCap using study IDs, with the linking key stored separately."
      },
      {
        q: "7. If you could redo this MMed with double the budget and time, what single methodological change would you make?",
        a: "Name one concrete upgrade—e.g., prospective enrolment with standardised bedside scoring (Thompson/Bell staging), multi-centre Wits hospital sampling (CHBAH + CMJAH + RMMCH) to improve external validity, or 12-month neurodevelopmental follow-up."
      },
      {
        q: "8. What is the single most actionable change your unit should implement tomorrow based on your results?",
        a: "Link your primary finding to a practical, low-cost quality improvement action (e.g., an antibiotic stewardship bundle, earlier ROP screening checklist before step-down transfer, or admission temperature audit)."
      }
    ];

    /* ================================================================
       DATA: SUBMISSION & COMPLIANCE CHECKLISTS
       ================================================================ */
    const CHECKLIST_GROUPS = [
      {
        title: "A. Protocol Submission Pack (Research Report Part I)",
        items: [
          "Registered for MMed Research Report for the current year (by end of January)",
          "Passed Research Methodology Course & certificate attached",
          "Passed Basic Statistics Course & certificate attached",
          "Completed Basic Research Ethics training within last 3 years (e.g., TRREE Module 1)",
          "Protocol <= 10 typed pages (12pt Arial/Times New Roman, 1.5 line spacing, UK English)",
          "Vancouver referencing consistent; 10–20 real, verified references",
          "Protocol Cover Sheet (Appendix B1) signed with 200–300 word Synopsis & PG Office stamp",
          "Recommendation of Appointment of Supervisors (B2) & Principles of Supervision (B3)",
          "Human & Animal Research Ethics Declaration Form (Appendix B4)",
          "Turnitin Similarity Report generated via Ulwazi (HSC-SCMD-PG Similarity Report 2026)",
          "Supervisor written AI agreement (Appendix A) & signed FHS AI Declaration (Appendix B)",
          "Candidate + at least one Supervisor confirmed to attend Assessor Group Meeting"
        ]
      },
      {
        title: "B. Ethics & Institutional Gatekeepers (Before Data Collection)",
        items: [
          "Faculty Graduate Studies Committee (FGSC) formal protocol approval letter received",
          "Wits HREC (Medical) online application signed by Supervisor & HOD/Research Coordinator",
          "Paediatric consent/assent OR retrospective waiver of consent explicitly justified in HREC form",
          "Study registered on National Health Research Database (NHRD)",
          "Hospital CEO Permission Letter obtained (CHBAH / CMJAH / Rahima Moosa)",
          "NHLS AARMS approval obtained (if using laboratory/pathology data) or Database Gatekeeper letter",
          "FINAL Wits HREC (Medical) Ethics Clearance Certificate received before collecting ANY data",
          "REDCap database configured (POPIA compliant; continuous variables as actual numbers)"
        ]
      },
      {
        title: "C. Final Write-Up, Submission & Oral Defence (Part II)",
        items: [
          "Candidate listed as First Author; Wits SOCM Paediatrics listed as First Affiliation",
          "Supervisor & Co-author contribution letters signed",
          "Format verified: Publication Model (exempt from exam) OR Submissible Format + Journal Guidelines + Approved Protocol",
          "Confidential Nomination of Examiners submitted 6 weeks to 2 months before submission",
          "Final Turnitin report, Ethics Clearance, FGSC letter & signed Appendix B AI Declaration appended",
          "Internal Examination completed & received by PG Office >= 6 weeks before Oral Defence",
          "10-slide PowerPoint prepared for 10-min presentation + 5-min Q&A External Examiner Oral Defence",
          "Post-defence corrections submitted within 4 weeks (and report submitted >= 6 months before CMSA Part II)"
        ]
      }
    ];

    /* ================================================================
       STATE & PERSISTENCE
       ================================================================ */
    const STORAGE_KEY = "mayat_wits_mmed_hub_v2";
    let state = {}; try { state = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (e) { state = {}; }
    if (!state.modulesDone) state.modulesDone = {};
    if (!state.checksDone) state.checksDone = {};
    if (!state.sim) state.sim = {};
    if (!state.hod) state.hod = {};
    if (!state.revs) state.revs = [];
    if (!state.supLogs) state.supLogs = [];
    if (!state.vars) state.vars = [
      { name: "Gestational age (weeks)", type: "Continuous (actual number)" },
      { name: "Birth weight (grams)", type: "Continuous (actual number)" },
      { name: "In-hospital survival", type: "Binary (Yes/No)" }
    ];

    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    function showToast(msg) {
      const t = document.getElementById("mmed-toast");
      t.textContent = msg;
      t.classList.add("show");
      setTimeout(() => t.classList.remove("show"), 2200);
    }

    function escapeHtml(str) {
      return String(str || "").replace(/[&<>"']/g, s => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[s]));
    }



  function mount() {
    const root = document.getElementById("mmed-hub-view");
    if (!root) return;

    /* ================================================================
       MAIN TAB SWITCHING
       ================================================================ */
    function switchTab(tabName) {
      _activeTab = tabName || "walkthrough";
      document.querySelectorAll("#mmed-hub-view .nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabName));
      document.querySelectorAll("#mmed-hub-view .tab-panel").forEach(p => p.classList.toggle("active", p.id === "tab-" + tabName));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    document.querySelectorAll("#mmed-hub-view .nav-btn").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    /* ================================================================
       TAB 1: WALKTHROUGH + PINBOARD
       ================================================================ */
    function renderWalkthrough() {
      const container = document.getElementById("walkthrough-modules");
      container.innerHTML = "";
      WALKTHROUGH_MODULES.forEach((m, idx) => {
        const checked = !!state.modulesDone[m.id];
        const div = document.createElement("div");
        div.className = "module" + (idx === 0 ? " open" : "");
        div.innerHTML = `
          <div class="module-header">
            <div class="module-left">
              <input type="checkbox" class="module-check" data-mod="${m.id}" ${checked ? "checked" : ""} aria-label="Mark complete" />
              <span class="module-num">Step ${m.num}</span>
              <span class="module-title">${m.title}</span>
            </div>
            <span class="chevron">&#9662;</span>
          </div>
          <div class="module-body">${m.html}</div>
        `;
        div.querySelector(".module-header").addEventListener("click", (e) => {
          if (e.target.classList.contains("module-check")) return;
          div.classList.toggle("open");
        });
        div.querySelector(".module-check").addEventListener("change", (e) => {
          state.modulesDone[m.id] = e.target.checked;
          saveState();
          updateWalkthroughProgress();
        });
        container.appendChild(div);
      });
      updateWalkthroughProgress();

      ["pin-coord", "pin-deadline", "pin-portal"].forEach(id => {
        const el = document.getElementById(id);
        if (state.hod[id]) el.value = state.hod[id];
        el.addEventListener("input", () => { state.hod[id] = el.value; saveState(); });
      });
    }

    function updateWalkthroughProgress() {
      const total = WALKTHROUGH_MODULES.length;
      const done = WALKTHROUGH_MODULES.filter(m => state.modulesDone[m.id]).length;
      document.getElementById("walkthrough-progress-label").textContent = `${done} / ${total} Completed`;
      document.getElementById("walkthrough-progress-bar").style.width = `${Math.round((done / total) * 100)}%`;
    }

    /* ================================================================
       TAB 2: PROTOCOL SIMULATOR (7 STAGES)
       ================================================================ */
    let currentStage = 1;
    const SIM_FIELD_IDS = [
      "sim-topic", "sim-study-type", "sim-design", "sim-site", "sim-supervisors",
      "sim-keywords", "sim-refs", "sim-title", "sim-aim", "sim-hypothesis",
      "sim-obj1", "sim-obj2", "sim-obj3", "sim-population", "sim-sample",
      "sim-power-basis", "sim-est-events", "sim-est-predictors",
      "sim-inclusion", "sim-exclusion", "sim-opdefs", "sim-missing",
      "sim-stat1", "sim-stat2", "sim-stat3", "sim-software", "sim-biostats",
      "sim-ethics-pathway", "sim-nhls", "sim-ai-plan",
      "bud-labs", "bud-print", "bud-software", "sim-funding-source",
      "sim-gantt", "sim-problems", "sim-synopsis"
    ];

    function setStage(stageNum) {
      currentStage = Math.max(1, Math.min(7, stageNum));
      document.querySelectorAll("#mmed-hub-view .stage-pill").forEach(p => p.classList.toggle("active", Number(p.dataset.stage) === currentStage));
      document.querySelectorAll("#mmed-hub-view .stage-panel").forEach(p => p.classList.toggle("active", Number(p.dataset.stagePanel) === currentStage));
      document.getElementById("btn-prev-stage").disabled = currentStage === 1;
      document.getElementById("btn-next-stage").textContent = currentStage === 7 ? "Review Complete" : "Next Stage →";
      refreshDynamicSimulatorViews();
    }

    document.getElementById("stage-pills").addEventListener("click", (e) => {
      if (e.target.classList.contains("stage-pill")) setStage(Number(e.target.dataset.stage));
    });
    document.getElementById("btn-prev-stage").addEventListener("click", () => setStage(currentStage - 1));
    document.getElementById("btn-next-stage").addEventListener("click", () => { if (currentStage < 7) setStage(currentStage + 1); });

    function loadSimFields() {
      SIM_FIELD_IDS.forEach(id => {
        const el = document.getElementById(id);
        if (el && state.sim[id] !== undefined) el.value = state.sim[id];
      });
      renderVarTable();
      refreshDynamicSimulatorViews();
    }

    SIM_FIELD_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const handler = () => {
        state.sim[id] = el.value;
        if (id === "sim-topic" && !document.getElementById("sim-keywords").value.trim()) {
          document.getElementById("sim-keywords").value = el.value;
          state.sim["sim-keywords"] = el.value;
        }
        saveState();
        refreshDynamicSimulatorViews();
      };
      el.addEventListener("input", handler);
      el.addEventListener("change", handler);
    });

    function loadPresetIntoSimulator(preset, titleText) {
      const map = {
        "sim-topic": preset.topic || "",
        "sim-study-type": preset.studyType || "Research Study",
        "sim-design": preset.design || "Retrospective record review",
        "sim-site": preset.site || "Chris Hani Baragwanath Academic Hospital (CHBAH)",
        "sim-keywords": preset.keywords || preset.topic || "",
        "sim-title": titleText || preset.topic || "",
        "sim-aim": preset.aim || "",
        "sim-hypothesis": preset.hypothesis || "",
        "sim-obj1": preset.obj1 || "",
        "sim-obj2": preset.obj2 || "",
        "sim-obj3": preset.obj3 || "",
        "sim-population": preset.population || "",
        "sim-sample": preset.sample || "",
        "sim-inclusion": preset.inclusion || "",
        "sim-exclusion": preset.exclusion || "",
        "sim-opdefs": preset.opdefs || "",
        "sim-nhls": preset.nhls || "No",
        "sim-ethics-pathway": (preset.design && preset.design.toLowerCase().includes("prospective")) ? "prospective-neonates" : "retrospective"
      };
      Object.assign(state.sim, map);
      saveState();
      loadSimFields();
      setStage(1);
      switchTab("simulator");
      showToast("Topic loaded into Protocol Simulator!");
    }

    function renderVarTable() {
      const tbody = document.getElementById("var-table-body");
      tbody.innerHTML = "";
      state.vars.forEach((v, idx) => {
        const note = v.type.startsWith("Continuous")
          ? "Capture exact number (do NOT categorise in REDCap)"
          : "Pre-code tick-box options in REDCap";
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong>${escapeHtml(v.name)}</strong></td>
          <td>${escapeHtml(v.type)}</td>
          <td class="muted">${note}</td>
          <td><button class="btn btn-danger btn-sm" data-del-var="${idx}">Del</button></td>
        `;
        tbody.appendChild(tr);
      });
      tbody.querySelectorAll("[data-del-var]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.vars.splice(Number(btn.dataset.delVar), 1);
          saveState();
          renderVarTable();
          refreshDynamicSimulatorViews();
        });
      });
    }

    document.getElementById("btn-add-var").addEventListener("click", () => {
      const nameEl = document.getElementById("new-var-name");
      const typeEl = document.getElementById("new-var-type");
      const name = nameEl.value.trim();
      if (!name) return;
      state.vars.push({ name, type: typeEl.value });
      nameEl.value = "";
      saveState();
      renderVarTable();
      refreshDynamicSimulatorViews();
    });

    function refreshDynamicSimulatorViews() {
      // Stage 1: Feasibility
      const type = document.getElementById("sim-study-type").value;
      const design = document.getElementById("sim-design").value;
      const topic = document.getElementById("sim-topic").value.trim();
      const fb = document.getElementById("feasibility-feedback");
      if (type === "Clinical Trial") {
        fb.className = "callout danger";
        fb.innerHTML = "<strong>Wits Warning:</strong> Clinical trials involve significant insurance investment and are <strong>not recommended</strong> for a standard MMed. Reframe as a Retrospective Record Review or Clinical Audit.";
      } else if (type === "Case Study") {
        fb.className = "callout warn";
        fb.innerHTML = "<strong>Exceptional Circumstances Only:</strong> A Case Study is only accepted for extremely rare/unusual cases or when paired with a clinical audit or systematic review.";
      } else if (design === "Retrospective record review" || design === "Database secondary analysis") {
        fb.className = "callout ok";
        fb.innerHTML = `<strong>High MMed Feasibility:</strong> A ${design.toLowerCase()} aligns with Wits MMed success principles (simple with sufficient depth, achievable within 3–4 years). Verify record completeness early.`;
      } else {
        fb.className = "callout info";
        fb.innerHTML = `<strong>Feasibility Check:</strong> Ensure this ${design.toLowerCase()} allows submission at least <strong>6 months before CMSA Part II</strong>.`;
      }

      // Stage 2: Live Literature Links (including WIReDSpace)
      const kw = (document.getElementById("sim-keywords").value.trim() || topic || "neonates South Africa").trim();
      const qPubMed = encodeURIComponent(`(${kw}) AND (child OR neonate OR infant OR paediatric OR pediatric)`);
      const qPubMedSA = encodeURIComponent(`(${kw}) AND ("South Africa"[Mesh] OR "South Africa")`);
      const qScholar = encodeURIComponent(`${kw} paediatrics South Africa`);
      const qWired = encodeURIComponent(`site:wiredspace.wits.ac.za "${kw.split(" ").slice(0,3).join(" ")}" MMed Paediatrics`);
      const qCochrane = encodeURIComponent(kw);
      document.getElementById("lit-links").innerHTML = `
        <a class="search-link-card" href="https://pubmed.ncbi.nlm.nih.gov/?term=${qPubMed}" target="_blank" rel="noopener">PubMed (Paediatrics) &nearr;<span>Peer-reviewed paediatric literature</span></a>
        <a class="search-link-card" href="https://pubmed.ncbi.nlm.nih.gov/?term=${qPubMedSA}" target="_blank" rel="noopener">PubMed (South Africa) &nearr;<span>Local epidemiology &amp; SA cohorts</span></a>
        <a class="search-link-card" href="https://scholar.google.com/scholar?q=${qScholar}" target="_blank" rel="noopener">Google Scholar &nearr;<span>Broad academic literature scan</span></a>
        <a class="search-link-card" href="https://www.google.com/search?q=${qWired}" target="_blank" rel="noopener">Wits WIReDSpace Check &nearr;<span>Check prior Wits MMed duplication</span></a>
        <a class="search-link-card" href="https://www.cochranelibrary.com/search?q=${qCochrane}" target="_blank" rel="noopener">Cochrane Library &nearr;<span>Check systematic reviews</span></a>
      `;

      // Stage 4: Sample Size & Power Guardrail
      const events = Number(document.getElementById("sim-est-events").value) || 0;
      const preds = Math.max(1, Number(document.getElementById("sim-est-predictors").value) || 1);
      const basis = document.getElementById("sim-power-basis").value;
      const epv = (events / preds).toFixed(1);
      const pf = document.getElementById("power-feedback");
      if (basis.includes("EPV")) {
        if (events / preds >= 10) {
          pf.style.color = "#065f46";
          pf.textContent = `PASS: ${epv} events per predictor (>=10 EPV rule satisfied for multivariable regression).`;
        } else {
          pf.style.color = "#991b1b";
          pf.textContent = `CAUTION: Only ${epv} events per predictor (<10 EPV). Reduce regression predictors to <= ${Math.max(1, Math.floor(events / 10))} or extend your study period to avoid overfitting.`;
        }
      } else {
        pf.style.color = "#1e40af";
        pf.textContent = `Selected Basis: ${basis}. Confirm final N with a Wits HSRO Biostatistician (consultations.HSRO@wits.ac.za) before Assessor Group submission.`;
      }

      // Stage 5: Stats Labels
      document.getElementById("map-obj1").textContent = document.getElementById("sim-obj1").value.trim() || "Enter Objective 1 in Stage 3";
      document.getElementById("map-obj2").textContent = document.getElementById("sim-obj2").value.trim() || "Enter Objective 2 in Stage 3";
      document.getElementById("map-obj3").textContent = document.getElementById("sim-obj3").value.trim() || "Enter Objective 3 in Stage 3";

      // Stage 6: Paediatric Ethics Decision Tree
      const ethPath = document.getElementById("sim-ethics-pathway").value;
      const ethBox = document.getElementById("paeds-ethics-tree-box");
      if (ethPath === "retrospective") {
        ethBox.innerHTML = `<strong>Retrospective Paediatric Record Review Pathway:</strong><br/>
        &bull; Apply to Wits HREC (Medical) with an explicit <strong>Application for Waiver of Informed Consent</strong>.<br/>
        &bull; Justify why re-contacting families is impractical and explain POPIA de-identification (study IDs in REDCap; linking key stored separately and destroyed per Wits policy).`;
      } else if (ethPath === "prospective-neonates") {
        ethBox.innerHTML = `<strong>Prospective Neonates / Infants (&lt;7 years) Pathway:</strong><br/>
        &bull; Requires written <strong>Parent / Legal Guardian Informed Consent</strong> (with plain-language Information Sheet).<br/>
        &bull; Child assent is not applicable (&lt;7 years), but maternal vulnerability (postpartum/NICU distress) must be sensitively addressed in the HREC form.`;
      } else if (ethPath === "prospective-older") {
        ethBox.innerHTML = `<strong>Prospective Children (&ge;7 years) / Adolescents Pathway:</strong><br/>
        &bull; Requires BOTH written <strong>Parent / Legal Guardian Informed Consent</strong> AND age-appropriate <strong>Child/Adolescent Assent</strong> (separate simplified information &amp; assent forms).`;
      } else {
        ethBox.innerHTML = `<strong>Non-Human / Fully Anonymised Public Dataset Pathway:</strong><br/>
        &bull; Apply for a formal <strong>Wits HREC Ethics Waiver</strong> (Appendix B4 still required for Protocol Assessor Group).`;
      }

      // Stage 6: Gatekeepers
      const site = document.getElementById("sim-site").value;
      const nhls = document.getElementById("sim-nhls").value;
      let siteInstr = "Submit protocol to the relevant Hospital CEO after NHRD registration.";
      if (site.includes("CHBAH")) siteInstr = "<strong>CHBAH Pathway:</strong> Protocol + permission letter to HOD &rarr; Medical Advisory Committee (MAC) &rarr; CEO.";
      else if (site.includes("CMJAH")) siteInstr = "<strong>CMJAH Pathway:</strong> Streamlined CMJAH Research Committee PG CEO approval process (Appendix A4).";
      else if (site.includes("RMMCH")) siteInstr = "<strong>Rahima Moosa Pathway:</strong> Complete online RMMCH Research Approval Form (<code>form.123formbuilder.com/1265499</code>).";
      document.getElementById("gatekeeper-box").innerHTML = `
        <strong>Tailored Institutional Clearance Pathway:</strong><br/>
        1. Wits HREC (Medical) online application (<code>witsethics.co.za</code>).<br/>
        2. NHRD registration (<code>nhrd.health.gov.za</code>).<br/>
        3. ${siteInstr}<br/>
        ${nhls === "Yes" ? "4. <strong>NHLS AARMS Application:</strong> Required for pathology/lab data (<code>aarms.nhls.ac.za</code>)." : ""}
      `;

      // Stage 6: Budget
      const totalBudget = (Number(document.getElementById("bud-labs").value) || 0)
        + (Number(document.getElementById("bud-print").value) || 0)
        + (Number(document.getElementById("bud-software").value) || 0);
      const budBox = document.getElementById("budget-summary");
      if (totalBudget <= 40000) {
        budBox.className = "callout ok";
        budBox.innerHTML = `<strong>Estimated Total Budget: R ${totalBudget.toLocaleString()}</strong> — Within the <strong>R40,000</strong> SOCM MMed Research Fund cap (apply in Mar/May/Jul/Sep after Assessor Group &amp; HREC approval).`;
      } else {
        budBox.className = "callout warn";
        budBox.innerHTML = `<strong>Estimated Total Budget: R ${totalBudget.toLocaleString()}</strong> — Exceeds standard R40,000 SOCM cap; requires motivation for SOCM GSRC discretion or external grant confirmation letter.`;
      }

      // Stage 7: Assessor Group Red-Flag Pre-Submission Audit
      const flags = [];
      if (!document.getElementById("sim-title").value.trim()) flags.push("Missing formal Protocol Title (Stage 3).");
      if (!document.getElementById("sim-aim").value.trim()) flags.push("Missing Study Aim (Stage 3).");
      if (!document.getElementById("sim-obj1").value.trim() || !document.getElementById("sim-obj2").value.trim()) flags.push("Fewer than 2–3 clear Objectives starting with 'To...' (Stage 3).");
      if (!document.getElementById("sim-opdefs").value.trim()) flags.push("No Operational Definitions specified for clinical endpoints (Stage 4).");
      if (!document.getElementById("sim-missing").value.trim()) flags.push("No Missing Data / File Retrieval plan documented (Stage 4).");
      if (state.vars.length < 3) flags.push("Data Collection Sheet (Appendix A) has fewer than 3 variables (Stage 4).");
      if (type === "Clinical Trial") flags.push("Clinical Trial selected — Wits advises against this for MMed due to insurance costs.");
      const auditBox = document.getElementById("red-flag-audit");
      if (flags.length === 0) {
        auditBox.className = "callout ok";
        auditBox.innerHTML = "<strong>Assessor Group Pre-Submission Audit: READY</strong> — Core Wits methodological, operational, and REDCap elements are populated. Confirm <=10 pages, Turnitin report, and supervisor attendance before submitting.";
      } else {
        auditBox.className = "callout warn";
        auditBox.innerHTML = `<strong>Assessor Group Red-Flag Audit (${flags.length} item${flags.length > 1 ? "s" : ""} to tighten):</strong><ul style="padding-left:18px; margin-top:4px;">${flags.map(f => `<li>${f}</li>`).join("")}</ul>`;
      }

      // Stage 7: Synopsis Word Count & Export
      const synText = document.getElementById("sim-synopsis").value.trim();
      const wc = synText ? synText.split(/\s+/).length : 0;
      const wcBadge = document.getElementById("word-count-badge");
      wcBadge.textContent = `${wc} words (Target: 200–300)`;
      if (wc >= 200 && wc <= 300) { wcBadge.style.background = "#d1fae5"; wcBadge.style.color = "#065f46"; }
      else if (wc > 0) { wcBadge.style.background = "#fef3c7"; wcBadge.style.color = "#92400e"; }
      else { wcBadge.style.background = "#e2e8f0"; wcBadge.style.color = "#1e293b"; }

      document.getElementById("protocol-export-preview").textContent = buildExportText(totalBudget);
    }

    function buildExportText(totalBudget) {
      const g = (id) => document.getElementById(id).value.trim() || "[To be completed]";
      const varsList = state.vars.map((v, i) => `   ${i + 1}. ${v.name} [${v.type}]`).join("\n") || "   [None added]";
      return `UNIVERSITY OF THE WITWATERSRAND, JOHANNESBURG
FACULTY OF HEALTH SCIENCES — MMED (PAEDIATRICS) PROTOCOL OUTLINE
(Format Reminder: <=10 typed pages, 12pt Arial/Times New Roman, 1.5 line spacing, UK English)

TITLE: ${g("sim-title")}
SUPERVISOR(S): ${g("sim-supervisors")}
STUDY TYPE & DESIGN: ${g("sim-study-type")} (${g("sim-design")})
STUDY SITE: ${g("sim-site")}

--- APPENDIX B1 SYNOPSIS (200–300 WORDS) ---
${g("sim-synopsis")}

--- 1. INTRODUCTION / BACKGROUND ---
Topic Focus: ${g("sim-topic")}
(Draft ~5 pages using the funnel approach with 10–20 verified Vancouver references.)

--- 2. STUDY AIM, HYPOTHESIS & OBJECTIVES ---
Aim: ${g("sim-aim")}
Hypothesis: ${g("sim-hypothesis")}
Objectives:
1. ${g("sim-obj1")}
2. ${g("sim-obj2")}
3. ${g("sim-obj3")}

--- 3. METHODS, OPERATIONAL DEFINITIONS & REDCAP DATA SHEET ---
Population & Period: ${g("sim-population")}
Sample Size: ${g("sim-sample")}
Power / Sample Basis: ${g("sim-power-basis")} (Est. events: ${g("sim-est-events")}, Predictors: ${g("sim-est-predictors")})
Inclusion Criteria: ${g("sim-inclusion")}
Exclusion Criteria: ${g("sim-exclusion")}
Operational Definitions: ${g("sim-opdefs")}
Missing Data Plan: ${g("sim-missing")}
REDCap Variables (POPIA-compliant; continuous captured as actual numbers):
${varsList}

--- 4. DATA ANALYSIS (OBJECTIVE-LINKED) ---
- Objective 1: ${g("sim-stat1")}
- Objective 2: ${g("sim-stat2")}
- Objective 3: ${g("sim-stat3")}
Software: ${g("sim-software")}
Biostatistics Support: ${g("sim-biostats")}

--- 5. PAEDIATRIC ETHICS & INSTITUTIONAL APPROVALS ---
- Ethics Pathway: ${g("sim-ethics-pathway")}
- Wits HREC (Medical) clearance mandatory BEFORE any data collection.
- NHRD Registration & Hospital CEO Permission (${g("sim-site")}).
- NHLS AARMS Required: ${g("sim-nhls")}
- Generative AI Disclosure (FHS Oct 2025 Policy): ${g("sim-ai-plan")}

--- 6. TIMING (GANTT SUMMARY) ---
${g("sim-gantt")}

--- 7. FUNDING & PREDICTED BUDGET ---
Estimated Total: R ${totalBudget.toLocaleString()}
Source: ${g("sim-funding-source")}

--- 8. ANTICIPATED PROBLEMS ---
${g("sim-problems")}

--- VERIFIED VANCOUVER REFERENCES ---
${g("sim-refs")}
`;
    }

    document.getElementById("btn-autogenerate-synopsis").addEventListener("click", () => {
      const topic = document.getElementById("sim-topic").value.trim() || "paediatric clinical outcomes";
      const site = document.getElementById("sim-site").value;
      const design = document.getElementById("sim-design").value.toLowerCase();
      const aim = document.getElementById("sim-aim").value.trim() || `Therefore the aim of my study is to evaluate ${topic} at ${site}`;
      const pop = document.getElementById("sim-population").value.trim() || "eligible paediatric patients admitted during the study period";
      const obj1 = document.getElementById("sim-obj1").value.trim() || "describe baseline demographic and clinical characteristics";
      const obj2 = document.getElementById("sim-obj2").value.trim() || "determine primary clinical outcomes";
      const obj3 = document.getElementById("sim-obj3").value.trim() || "identify clinical factors associated with adverse outcomes";
      const sw = document.getElementById("sim-software").value;

      const draft = `Introduction and justification for study:
Paediatric morbidity and mortality related to ${topic} remain a major clinical concern in South African tertiary hospitals. Contemporary local data from ${site} are required to benchmark clinical outcomes, identify modifiable risk factors, and inform targeted quality-improvement interventions in resource-constrained care.

Aim/s:
${aim.charAt(0).toUpperCase() + aim.slice(1)}. Specifically, the study will ${obj1.replace(/^To\s+/i, "")}, ${obj2.replace(/^To\s+/i, "")}, and ${obj3.replace(/^To\s+/i, "")}.

Proposed methodology:
A ${design} will be conducted at ${site} including ${pop}. De-identified clinical and laboratory variables will be captured directly onto a POPIA-compliant REDCap database following Faculty Graduate Studies Committee, Wits Human Research Ethics Committee (Medical), NHRD, and Hospital CEO approvals. Continuous variables will be recorded as actual numbers. Data will be analysed using ${sw} with Wits HSRO biostatistical guidance, applying objective-specific descriptive, univariable, and multivariable statistical tests with statistical significance set at p < 0.05.

Expected outcome/s:
This study will establish current local baseline metrics and independent predictors of outcome for ${topic} at ${site}. Findings will guide unit-level clinical protocols, inform Registrar training, and be submitted for publication in a peer-reviewed DHET-accredited journal.`;

      document.getElementById("sim-synopsis").value = draft;
      state.sim["sim-synopsis"] = draft;
      saveState();
      refreshDynamicSimulatorViews();
    });

    document.getElementById("btn-copy-draft").addEventListener("click", () => {
      navigator.clipboard.writeText(document.getElementById("protocol-export-preview").textContent).then(() => showToast("Protocol outline copied!"));
    });

    document.getElementById("btn-load-demo").addEventListener("click", () => {
      const nec = NEONATOLOGY_IDEAS[2];
      loadPresetIntoSimulator(nec.preset, nec.title);
    });

    document.getElementById("btn-reset-sim").addEventListener("click", () => {
      state.sim = {};
      state.vars = [];
      saveState();
      SIM_FIELD_IDS.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        if (el.tagName === "SELECT") el.selectedIndex = 0;
        else el.value = "";
      });
      renderVarTable();
      refreshDynamicSimulatorViews();
      showToast("Simulator reset.");
    });

    /* ================================================================
       TAB 3: PAST 5 YEARS ARCHIVE & NEONATOLOGY IDEAS
       ================================================================ */
    let archiveFilter = "all";
    function renderArchive() {
      const grid = document.getElementById("archive-grid");
      grid.innerHTML = "";
      const filtered = PAST_MMED_ARCHIVE.filter(item => archiveFilter === "all" || item.category === archiveFilter);
      filtered.forEach((item) => {
        const idx = PAST_MMED_ARCHIVE.indexOf(item);
        const card = document.createElement("div");
        card.className = "topic-card";
        card.innerHTML = `
          <div>
            <div class="topic-meta">
              <span class="tag year">${item.year}</span>
              <span class="tag ${item.category === "Neonatology" ? "neo" : ""}">${item.category}</span>
              <span class="tag site">${item.author}</span>
            </div>
            <div class="topic-title" style="margin-top:8px;">${escapeHtml(item.title)}</div>
            <div class="topic-desc" style="margin-top:5px;">${escapeHtml(item.summary)}</div>
          </div>
          <div>
            <button class="btn btn-primary btn-sm" data-load-archive="${idx}">Practice in Simulator &rarr;</button>
          </div>
        `;
        grid.appendChild(card);
      });
      grid.querySelectorAll("[data-load-archive]").forEach(btn => {
        btn.addEventListener("click", () => {
          const item = PAST_MMED_ARCHIVE[Number(btn.dataset.loadArchive)];
          loadPresetIntoSimulator(item.preset, item.title);
        });
      });
    }

    document.getElementById("archive-filters").addEventListener("click", (e) => {
      if (!e.target.classList.contains("filter-btn")) return;
      archiveFilter = e.target.dataset.filter;
      document.querySelectorAll("#archive-filters .filter-btn").forEach(b => b.classList.toggle("active", b.dataset.filter === archiveFilter));
      renderArchive();
    });

    function renderNeoIdeas() {
      const grid = document.getElementById("neo-ideas-grid");
      grid.innerHTML = "";
      NEONATOLOGY_IDEAS.forEach((item, idx) => {
        const card = document.createElement("div");
        card.className = "topic-card";
        card.innerHTML = `
          <div>
            <div class="topic-meta">
              <span class="tag neo">${item.badge}</span>
              <span class="tag site">${item.preset.studyType}</span>
            </div>
            <div class="topic-title" style="margin-top:8px;">${escapeHtml(item.title)}</div>
            <div class="topic-desc" style="margin-top:5px;">${escapeHtml(item.desc)}</div>
          </div>
          <div>
            <button class="btn btn-navy btn-sm" data-load-neo="${idx}">Load into Simulator &rarr;</button>
          </div>
        `;
        grid.appendChild(card);
      });
      grid.querySelectorAll("[data-load-neo]").forEach(btn => {
        btn.addEventListener("click", () => {
          const item = NEONATOLOGY_IDEAS[Number(btn.dataset.loadNeo)];
          loadPresetIntoSimulator(item.preset, item.title);
        });
      });
    }

    /* ================================================================
       TAB 4: HOD GOVERNANCE, DEADLINES, REVISIONS & DEFENCE
       ================================================================ */
    function formatDate(d) {
      return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    }
    function subtractDays(date, days) {
      const d = new Date(date.getTime());
      d.setDate(d.getDate() - days);
      return d;
    }

    function updateDeadlineCalculator() {
      const val = document.getElementById("calc-part2-date").value;
      const box = document.getElementById("deadline-results");
      if (!val) {
        box.innerHTML = `<div class="muted">Select your target CMSA Part II exam date above to calculate backward Wits milestones.</div>`;
        return;
      }
      const p2 = new Date(val + "T00:00:00");
      const finalSub = subtractDays(p2, 183);        // >= 6 months before Part II
      const internalDone = subtractDays(finalSub, 42); // >= 6 weeks before Oral Defence
      const examNom = subtractDays(finalSub, 56);    // 6-8 weeks before submission
      const dataLock = subtractDays(examNom, 90);    // ~3 months for analysis & write-up

      box.innerHTML = `
        <div class="deadline-box">
          <div class="dl-label">1. Data Lock &amp; HSRO Biostats</div>
          <div class="dl-date">${formatDate(dataLock)}</div>
          <div class="dl-note">~3 months before examiner nomination</div>
        </div>
        <div class="deadline-box">
          <div class="dl-label">2. Confidential Examiner Nomination</div>
          <div class="dl-date">${formatDate(examNom)}</div>
          <div class="dl-note">Supervisor + HOD submit 6–8 wks prior</div>
        </div>
        <div class="deadline-box">
          <div class="dl-label">3. Internal Exam Cutoff (for Oral Defence)</div>
          <div class="dl-date">${formatDate(internalDone)}</div>
          <div class="dl-note">Internal report due &ge;6 wks pre-defence</div>
        </div>
        <div class="deadline-box" style="border-color:var(--teal); background:var(--teal-soft);">
          <div class="dl-label">4. Final MMed Submission Target</div>
          <div class="dl-date">${formatDate(finalSub)}</div>
          <div class="dl-note">&ge;6 months before CMSA Part II (${formatDate(p2)})</div>
        </div>
      `;
    }

    const p2El = document.getElementById("calc-part2-date");
    if (state.hod.p2Date) p2El.value = state.hod.p2Date;
    p2El.addEventListener("change", () => {
      state.hod.p2Date = p2El.value;
      saveState();
      updateDeadlineCalculator();
    });

    // HREC 5-Year Validity Tracker
    function updateHrecTracker() {
      const num = document.getElementById("hrec-num").value.trim();
      const dt = document.getElementById("hrec-date").value;
      const box = document.getElementById("hrec-expiry-box");
      if (!dt) {
        box.className = "callout info";
        box.textContent = "Enter your HREC issue date above to calculate your 5-year expiry date.";
        return;
      }
      const issue = new Date(dt + "T00:00:00");
      const expiry = new Date(issue.getFullYear() + 5, issue.getMonth(), issue.getDate());
      const now = new Date();
      const daysLeft = Math.round((expiry - now) / (1000 * 60 * 60 * 24));
      if (daysLeft < 0) {
        box.className = "callout danger";
        box.innerHTML = `<strong>EXPIRED:</strong> HREC ${escapeHtml(num || "")} expired on <strong>${formatDate(expiry)}</strong>. Re-certification / renewal required immediately.`;
      } else if (daysLeft < 180) {
        box.className = "callout warn";
        box.innerHTML = `<strong>EXPIRING SOON:</strong> HREC ${escapeHtml(num || "")} expires on <strong>${formatDate(expiry)}</strong> (${daysLeft} days left). Plan renewal if data collection/analysis is ongoing.`;
      } else {
        box.className = "callout ok";
        box.innerHTML = `<strong>VALID:</strong> HREC ${escapeHtml(num || "")} is valid until <strong>${formatDate(expiry)}</strong> (${daysLeft} days remaining). Remember: submit an HREC amendment before adding any new variable.`;
      }
    }
    ["hrec-num", "hrec-date", "hrec-amend"].forEach(id => {
      const el = document.getElementById(id);
      if (state.hod[id]) el.value = state.hod[id];
      el.addEventListener("input", () => { state.hod[id] = el.value; saveState(); updateHrecTracker(); });
      el.addEventListener("change", () => { state.hod[id] = el.value; saveState(); updateHrecTracker(); });
    });

    // Assessor Revisions Table
    function renderRevTable() {
      const tbody = document.getElementById("rev-table-body");
      tbody.innerHTML = "";
      if (state.revs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="muted">No assessor comments logged yet. Add comments above after your Assessor Group meeting.</td></tr>`;
        return;
      }
      state.revs.forEach((r, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${escapeHtml(r.comment)}</td>
          <td>${escapeHtml(r.action)}</td>
          <td><strong>${escapeHtml(r.page)}</strong></td>
          <td><button class="btn btn-danger btn-sm" data-del-rev="${idx}">Del</button></td>
        `;
        tbody.appendChild(tr);
      });
      tbody.querySelectorAll("[data-del-rev]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.revs.splice(Number(btn.dataset.delRev), 1);
          saveState();
          renderRevTable();
        });
      });
    }
    document.getElementById("btn-add-rev").addEventListener("click", () => {
      const c = document.getElementById("rev-comment").value.trim();
      const a = document.getElementById("rev-action").value.trim();
      const p = document.getElementById("rev-page").value.trim();
      if (!c) return;
      state.revs.push({ comment: c, action: a || "Addressed", page: p || "TBD" });
      document.getElementById("rev-comment").value = "";
      document.getElementById("rev-action").value = "";
      document.getElementById("rev-page").value = "";
      saveState();
      renderRevTable();
    });
    document.getElementById("btn-copy-revs").addEventListener("click", () => {
      const lines = ["COVERING LETTER — RESPONSE TO ASSESSOR GROUP COMMENTS\n"];
      state.revs.forEach((r, i) => lines.push(`${i + 1}. Assessor Comment: ${r.comment}\n   Action Taken: ${r.action}\n   Location in Revised Protocol: ${r.page}\n`));
      navigator.clipboard.writeText(lines.join("\n")).then(() => showToast("Revisions table copied!"));
    });

    // Supervision & Authorship Log
    ["auth-order", "auth-ai-date"].forEach(id => {
      const el = document.getElementById(id);
      if (state.hod[id]) el.value = state.hod[id];
      el.addEventListener("input", () => { state.hod[id] = el.value; saveState(); });
      el.addEventListener("change", () => { state.hod[id] = el.value; saveState(); });
    });

    function renderSupTable() {
      const tbody = document.getElementById("sup-table-body");
      tbody.innerHTML = "";
      if (state.supLogs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="muted">No supervision milestones logged yet.</td></tr>`;
        return;
      }
      state.supLogs.forEach((s, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong>${escapeHtml(s.milestone)}</strong></td>
          <td>${escapeHtml(s.date)}</td>
          <td>${escapeHtml(s.status)}</td>
          <td><button class="btn btn-danger btn-sm" data-del-sup="${idx}">Del</button></td>
        `;
        tbody.appendChild(tr);
      });
      tbody.querySelectorAll("[data-del-sup]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.supLogs.splice(Number(btn.dataset.delSup), 1);
          saveState();
          renderSupTable();
        });
      });
    }
    document.getElementById("btn-add-sup").addEventListener("click", () => {
      const m = document.getElementById("sup-milestone").value.trim();
      const d = document.getElementById("sup-date").value;
      const st = document.getElementById("sup-status").value.trim();
      if (!m) return;
      state.supLogs.push({ milestone: m, date: d || "—", status: st || "Pending feedback" });
      document.getElementById("sup-milestone").value = "";
      document.getElementById("sup-status").value = "";
      saveState();
      renderSupTable();
    });

    // Examiner Q&A Bank
    function renderExaminerQA() {
      const box = document.getElementById("examiner-qa-list");
      box.innerHTML = "";
      EXAMINER_QA.forEach(item => {
        const div = document.createElement("div");
        div.className = "module";
        div.innerHTML = `
          <div class="module-header">
            <div class="module-title" style="font-size:0.9rem;">${escapeHtml(item.q)}</div>
            <span class="chevron">&#9662;</span>
          </div>
          <div class="module-body" style="padding-top:10px;">
            <p>${escapeHtml(item.a)}</p>
          </div>
        `;
        div.querySelector(".module-header").addEventListener("click", () => div.classList.toggle("open"));
        box.appendChild(div);
      });
    }

    /* ================================================================
       TAB 5: CHECKLISTS
       ================================================================ */
    function renderChecklists() {
      const container = document.getElementById("checklists-container");
      container.innerHTML = "";
      CHECKLIST_GROUPS.forEach((grp, gIdx) => {
        const card = document.createElement("div");
        card.className = "card";
        let itemsHtml = `<h2>${grp.title}</h2>`;
        grp.items.forEach((txt, iIdx) => {
          const cid = `chk_${gIdx}_${iIdx}`;
          const isDone = !!state.checksDone[cid];
          itemsHtml += `
            <div class="check-item ${isDone ? "done" : ""}">
              <input type="checkbox" id="${cid}" ${isDone ? "checked" : ""} />
              <label for="${cid}">${txt}</label>
            </div>`;
        });
        card.innerHTML = itemsHtml;
        card.querySelectorAll("input[type='checkbox']").forEach(cb => {
          cb.addEventListener("change", (e) => {
            state.checksDone[e.target.id] = e.target.checked;
            e.target.closest(".check-item").classList.toggle("done", e.target.checked);
            saveState();
          });
        });
        container.appendChild(card);
      });
    }
    document.getElementById("btn-reset-checks").addEventListener("click", () => {
      state.checksDone = {};
      saveState();
      renderChecklists();
    });

    // Initialise Everything
    renderWalkthrough();
    loadSimFields();
    renderArchive();
    renderNeoIdeas();
    updateDeadlineCalculator();
    updateHrecTracker();
    renderRevTable();
    renderSupTable();
    renderExaminerQA();
    renderChecklists();
  

    // Restore active sub-tab
    if (_activeTab && _activeTab !== "walkthrough") {
      switchTab(_activeTab);
    }
  }

  window.WITS_MMED_MODULE = {
    renderView() {
      if (typeof document !== 'undefined' && !document.getElementById('wits-mmed-scoped-style')) {
        const st = document.createElement('style');
        st.id = 'wits-mmed-scoped-style';
        st.textContent = "/* Wits MMed (Paediatrics) Hub v2 \u2014 Strictly Scoped under #mmed-hub-view */\n#mmed-hub-view {\n  --navy: #0f2933;\n      --navy-dark: #091d24;\n      --teal: #0f766e;\n      --teal-light: #14b8a6;\n      --teal-soft: #e6f4f1;\n      --bg: #f4f7f8;\n      --card: #ffffff;\n      --text: #1e293b;\n      --muted: #64748b;\n      --border: #e2e8f0;\n      --amber-bg: #fffbeb;\n      --amber-border: #f59e0b;\n      --amber-text: #92400e;\n      --red-bg: #fef2f2;\n      --red-border: #ef4444;\n      --red-text: #991b1b;\n      --green-bg: #ecfdf5;\n      --green-border: #10b981;\n      --green-text: #065f46;\n      --blue-bg: #eff6ff;\n      --blue-border: #3b82f6;\n      --blue-text: #1e40af;\n      --radius: 14px;\n      --shadow: 0 2px 10px rgba(15, 41, 51, 0.06);\n}\n#mmed-hub-view, #mmed-hub-view * {\n  box-sizing: border-box; margin: 0; padding: 0;\n}\n#mmed-hub-view {\n  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif;\n      background: var(--bg);\n      color: var(--text);\n      line-height: 1.55;\n      padding-bottom: 56px;\n}\n#mmed-hub-view .guardrail {\n  background: var(--amber-bg);\n      border-bottom: 1px solid #fde68a;\n      color: var(--amber-text);\n      font-size: 0.81rem;\n      padding: 8px 16px;\n      text-align: center;\n      font-weight: 600;\n}\n#mmed-hub-view .container {\n  max-width: 1120px;\n      margin: 20px auto 0;\n      padding: 0 16px;\n}\n#mmed-hub-view .page-header {\n  margin-bottom: 16px;\n}\n#mmed-hub-view .page-header h1 {\n  font-size: 1.6rem;\n      color: var(--navy);\n      font-weight: 800;\n      letter-spacing: -0.02em;\n}\n#mmed-hub-view .audit-chip {\n  display: inline-block;\n      margin-top: 6px;\n      background: #e2e8f0;\n      color: #334155;\n      font-size: 0.75rem;\n      font-weight: 600;\n      padding: 4px 10px;\n      border-radius: 999px;\n}\n#mmed-hub-view .nav-card {\n  background: var(--card);\n      border: 1px solid var(--border);\n      border-radius: var(--radius);\n      padding: 8px;\n      display: flex;\n      gap: 6px;\n      flex-wrap: wrap;\n      box-shadow: var(--shadow);\n      margin-bottom: 20px;\n}\n#mmed-hub-view .nav-btn {\n  flex: 1 1 170px;\n      border: none;\n      background: transparent;\n      color: var(--text);\n      font-size: 0.85rem;\n      font-weight: 700;\n      padding: 10px 12px;\n      border-radius: 10px;\n      cursor: pointer;\n      transition: all 0.16s ease;\n      text-align: center;\n}\n#mmed-hub-view .nav-btn:hover {\n  background: var(--teal-soft); color: var(--teal);\n}\n#mmed-hub-view .nav-btn.active {\n  background: var(--teal);\n      color: #fff;\n      box-shadow: 0 2px 8px rgba(15, 118, 110, 0.28);\n}\n#mmed-hub-view .tab-panel {\n  display: none;\n}\n#mmed-hub-view .tab-panel.active {\n  display: block;\n}\n#mmed-hub-view .card {\n  background: var(--card);\n      border: 1px solid var(--border);\n      border-radius: var(--radius);\n      padding: 20px;\n      margin-bottom: 16px;\n      box-shadow: var(--shadow);\n}\n#mmed-hub-view .card h2 {\n  font-size: 1.12rem; color: var(--navy); margin-bottom: 8px;\n}\n#mmed-hub-view .card h3 {\n  font-size: 0.96rem; color: var(--teal); margin: 14px 0 6px;\n}\n#mmed-hub-view .muted {\n  color: var(--muted); font-size: 0.86rem;\n}\n#mmed-hub-view .progress-wrap {\n  background: #e2e8f0;\n      border-radius: 999px;\n      height: 10px;\n      overflow: hidden;\n      margin: 10px 0 4px;\n}\n#mmed-hub-view .progress-bar {\n  background: linear-gradient(90deg, var(--teal), var(--teal-light));\n      height: 100%;\n      width: 0%;\n      transition: width 0.3s ease;\n}\n#mmed-hub-view .module {\n  background: var(--card);\n      border: 1px solid var(--border);\n      border-radius: var(--radius);\n      margin-bottom: 11px;\n      overflow: hidden;\n      box-shadow: var(--shadow);\n}\n#mmed-hub-view .module-header {\n  padding: 14px 18px;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      cursor: pointer;\n      background: #fff;\n}\n#mmed-hub-view .module-header:hover {\n  background: #f8fafc;\n}\n#mmed-hub-view .module-left {\n  display: flex; align-items: center; gap: 11px;\n}\n#mmed-hub-view .module-check {\n  width: 19px; height: 19px; accent-color: var(--teal); cursor: pointer; flex-shrink: 0;\n}\n#mmed-hub-view .module-num {\n  background: var(--teal-soft);\n      color: var(--teal);\n      font-weight: 800;\n      font-size: 0.76rem;\n      padding: 3px 9px;\n      border-radius: 999px;\n      flex-shrink: 0;\n}\n#mmed-hub-view .module-title {\n  font-weight: 700; font-size: 0.96rem; color: var(--navy);\n}\n#mmed-hub-view .chevron {\n  font-size: 0.85rem; color: var(--muted); transition: transform 0.2s;\n}\n#mmed-hub-view .module.open .chevron {\n  transform: rotate(180deg);\n}\n#mmed-hub-view .module-body {\n  display: none;\n      padding: 0 20px 18px 20px;\n      border-top: 1px solid var(--border);\n      font-size: 0.9rem;\n}\n#mmed-hub-view .module.open .module-body {\n  display: block;\n}\n#mmed-hub-view .module-body ul,\n#mmed-hub-view .module-body ol {\n  padding-left: 20px; margin-top: 8px;\n}\n#mmed-hub-view .module-body li {\n  margin-bottom: 6px;\n}\n#mmed-hub-view .module-body a {\n  color: var(--teal); font-weight: 600; text-decoration: none;\n}\n#mmed-hub-view .module-body a:hover {\n  text-decoration: underline;\n}\n#mmed-hub-view .callout {\n  padding: 12px 14px;\n      border-radius: 10px;\n      margin: 12px 0;\n      font-size: 0.86rem;\n      border-left: 4px solid;\n}\n#mmed-hub-view .callout.warn {\n  background: var(--amber-bg); border-color: var(--amber-border); color: var(--amber-text);\n}\n#mmed-hub-view .callout.danger {\n  background: var(--red-bg); border-color: var(--red-border); color: var(--red-text);\n}\n#mmed-hub-view .callout.ok {\n  background: var(--green-bg); border-color: var(--green-border); color: var(--green-text);\n}\n#mmed-hub-view .callout.info {\n  background: var(--teal-soft); border-color: var(--teal); color: var(--navy);\n}\n#mmed-hub-view .callout.blue {\n  background: var(--blue-bg); border-color: var(--blue-border); color: var(--blue-text);\n}\n#mmed-hub-view table {\n  width: 100%; border-collapse: collapse; margin: 10px 0; font-size: 0.85rem;\n}\n#mmed-hub-view th,\n#mmed-hub-view td {\n  border: 1px solid var(--border); padding: 8px 10px; text-align: left; vertical-align: top;\n}\n#mmed-hub-view th {\n  background: #f1f5f9; color: var(--navy); font-weight: 700;\n}\n#mmed-hub-view .grid-2 {\n  display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px;\n}\n#mmed-hub-view .grid-3 {\n  display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px;\n}\n#mmed-hub-view .field {\n  margin-bottom: 13px;\n}\n#mmed-hub-view .field label {\n  display: block; font-weight: 700; font-size: 0.84rem; color: var(--navy); margin-bottom: 5px;\n}\n#mmed-hub-view .field input[type=\"text\"],\n#mmed-hub-view .field input[type=\"number\"],\n#mmed-hub-view .field input[type=\"date\"],\n#mmed-hub-view .field input[type=\"email\"],\n#mmed-hub-view .field select,\n#mmed-hub-view .field textarea {\n  width: 100%;\n      padding: 9px 11px;\n      border: 1px solid #cbd5e1;\n      border-radius: 9px;\n      font-size: 0.89rem;\n      font-family: inherit;\n      background: #fff;\n      color: var(--text);\n}\n#mmed-hub-view .field textarea {\n  min-height: 78px; resize: vertical;\n}\n#mmed-hub-view .field input:focus,\n#mmed-hub-view .field select:focus,\n#mmed-hub-view .field textarea:focus {\n  outline: none;\n      border-color: var(--teal);\n      box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.14);\n}\n#mmed-hub-view .btn {\n  display: inline-flex;\n      align-items: center;\n      gap: 6px;\n      border: none;\n      border-radius: 9px;\n      padding: 8px 14px;\n      font-size: 0.84rem;\n      font-weight: 700;\n      cursor: pointer;\n      text-decoration: none;\n      transition: all 0.15s;\n}\n#mmed-hub-view .btn-primary {\n  background: var(--teal); color: #fff;\n}\n#mmed-hub-view .btn-primary:hover {\n  background: #0d645d;\n}\n#mmed-hub-view .btn-navy {\n  background: var(--navy); color: #fff;\n}\n#mmed-hub-view .btn-navy:hover {\n  background: var(--navy-dark);\n}\n#mmed-hub-view .btn-outline {\n  background: #fff; color: var(--navy); border: 1px solid #cbd5e1;\n}\n#mmed-hub-view .btn-outline:hover {\n  background: #f8fafc;\n}\n#mmed-hub-view .btn-danger {\n  background: #fee2e2; color: #991b1b;\n}\n#mmed-hub-view .btn-danger:hover {\n  background: #fecaca;\n}\n#mmed-hub-view .btn-sm {\n  padding: 5px 10px; font-size: 0.78rem;\n}\n#mmed-hub-view .sim-toolbar {\n  display: flex; gap: 10px; flex-wrap: wrap; justify-content: space-between; align-items: center; margin-bottom: 14px;\n}\n#mmed-hub-view .stage-pills {\n  display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 16px;\n}\n#mmed-hub-view .stage-pill {\n  border: 1px solid var(--border);\n      background: #fff;\n      color: var(--text);\n      padding: 6px 12px;\n      border-radius: 999px;\n      font-size: 0.79rem;\n      font-weight: 700;\n      cursor: pointer;\n}\n#mmed-hub-view .stage-pill.active {\n  background: var(--navy); color: #fff; border-color: var(--navy);\n}\n#mmed-hub-view .stage-panel {\n  display: none;\n}\n#mmed-hub-view .stage-panel.active {\n  display: block;\n}\n#mmed-hub-view .stage-nav-footer {\n  display: flex; justify-content: space-between; margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--border);\n}\n#mmed-hub-view .link-grid {\n  display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px; margin: 12px 0;\n}\n#mmed-hub-view .search-link-card {\n  display: block;\n      padding: 11px 13px;\n      border: 1px solid var(--border);\n      border-radius: 10px;\n      background: #f8fafc;\n      color: var(--navy);\n      text-decoration: none;\n      font-weight: 700;\n      font-size: 0.86rem;\n}\n#mmed-hub-view .search-link-card:hover {\n  border-color: var(--teal); background: var(--teal-soft);\n}\n#mmed-hub-view .search-link-card span {\n  display: block; font-weight: 400; font-size: 0.77rem; color: var(--muted); margin-top: 2px;\n}\n#mmed-hub-view .topic-card {\n  border: 1px solid var(--border);\n      border-radius: 12px;\n      padding: 15px;\n      background: #fff;\n      display: flex;\n      flex-direction: column;\n      justify-content: space-between;\n      gap: 10px;\n      box-shadow: 0 1px 6px rgba(15, 41, 51, 0.04);\n}\n#mmed-hub-view .topic-meta {\n  display: flex; gap: 6px; flex-wrap: wrap; align-items: center;\n}\n#mmed-hub-view .tag {\n  font-size: 0.72rem;\n      font-weight: 700;\n      padding: 3px 8px;\n      border-radius: 999px;\n      background: #f1f5f9;\n      color: #334155;\n}\n#mmed-hub-view .tag.neo {\n  background: #ccfbf1; color: #0f766e;\n}\n#mmed-hub-view .tag.year {\n  background: #e0e7ff; color: #3730a3;\n}\n#mmed-hub-view .tag.site {\n  background: #fef3c7; color: #92400e;\n}\n#mmed-hub-view .topic-title {\n  font-weight: 700; font-size: 0.93rem; color: var(--navy); line-height: 1.4;\n}\n#mmed-hub-view .topic-desc {\n  font-size: 0.83rem; color: var(--muted);\n}\n#mmed-hub-view .check-item {\n  display: flex; align-items: flex-start; gap: 10px; padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 0.89rem;\n}\n#mmed-hub-view .check-item:last-child {\n  border-bottom: none;\n}\n#mmed-hub-view .check-item input {\n  margin-top: 3px; width: 18px; height: 18px; accent-color: var(--teal); flex-shrink: 0;\n}\n#mmed-hub-view .check-item.done label {\n  text-decoration: line-through; color: var(--muted);\n}\n#mmed-hub-view .export-preview {\n  background: #f8fafc;\n      border: 1px solid #cbd5e1;\n      border-radius: 10px;\n      padding: 15px;\n      font-family: \"Times New Roman\", Times, serif;\n      font-size: 0.93rem;\n      white-space: pre-wrap;\n      line-height: 1.5;\n      max-height: 360px;\n      overflow-y: auto;\n}\n#mmed-hub-view .deadline-grid {\n  display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px; margin-top: 12px;\n}\n#mmed-hub-view .deadline-box {\n  border: 1px solid var(--border);\n      border-radius: 10px;\n      padding: 12px;\n      background: #f8fafc;\n}\n#mmed-hub-view .deadline-box .dl-label {\n  font-size: 0.76rem; font-weight: 700; color: var(--muted); text-transform: uppercase;\n}\n#mmed-hub-view .deadline-box .dl-date {\n  font-size: 1.05rem; font-weight: 800; color: var(--navy); margin: 4px 0;\n}\n#mmed-hub-view .deadline-box .dl-note {\n  font-size: 0.78rem; color: var(--teal);\n}\n#mmed-hub-view .filter-bar {\n  display: flex; gap: 6px; flex-wrap: wrap; margin: 10px 0 14px;\n}\n#mmed-hub-view .filter-btn {\n  border: 1px solid var(--border);\n      background: #fff;\n      color: var(--text);\n      padding: 5px 12px;\n      border-radius: 999px;\n      font-size: 0.78rem;\n      font-weight: 700;\n      cursor: pointer;\n}\n#mmed-hub-view .filter-btn.active {\n  background: var(--teal); color: #fff; border-color: var(--teal);\n}\n#mmed-hub-view .toast {\n  position: fixed;\n      bottom: 20px;\n      right: 20px;\n      background: var(--navy);\n      color: #fff;\n      padding: 10px 16px;\n      border-radius: 10px;\n      font-size: 0.85rem;\n      font-weight: 600;\n      box-shadow: 0 4px 16px rgba(0,0,0,0.2);\n      opacity: 0;\n      pointer-events: none;\n      transition: opacity 0.25s;\n      z-index: 100;\n}\n#mmed-hub-view .toast.show {\n  opacity: 1;\n}\n#mmed-hub-view .badge-pill {\n  background: rgba(20, 184, 166, 0.18);\n  color: #0f766e;\n  border: 1px solid rgba(20, 184, 166, 0.35);\n  padding: 5px 12px;\n  border-radius: 999px;\n  font-size: 0.75rem;\n  font-weight: 700;\n}\n#mmed-hub-view {\n  border-radius: 16px;\n  overflow: visible;\n}\n#mmed-hub-view .guardrail {\n  border-radius: 12px;\n  border: 1px solid #fde68a;\n}\n\n@media print {\n  aside, header, #mobileMenuBtn, #patientContextBar, #mmed-hub-view .guardrail, #mmed-hub-view .nav-card, #mmed-hub-view .sim-toolbar, #mmed-hub-view .stage-pills, #mmed-hub-view .stage-nav-footer, #mmed-hub-view .no-print { display: none !important; }\n  #mmed-hub-view { background: #fff; padding: 0; }\n  #mmed-hub-view .card { box-shadow: none; border: none; padding: 0; }\n  #mmed-hub-view .export-preview { max-height: none; border: none; background: #fff; }\n}\n";
        (document.head || document.body || document.documentElement).appendChild(st);
      }
      return '<div id="mmed-hub-view">' + MMED_HTML + '</div>';
    },
    mount,
    setTab(tabName) {
      _activeTab = tabName || "walkthrough";
      const root = document.getElementById("mmed-hub-view");
      if (root) {
        root.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === _activeTab));
        root.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === "tab-" + _activeTab));
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };
})();
