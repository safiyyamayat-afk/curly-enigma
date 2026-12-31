/* ==========================================================================
   Mayat Study Hub v26.0 — Paediatric Auscultation & Airway Sound Lab
   (window.SOUND_LAB_MODULE)
   100% Offline Web Audio API Synthesis:
   - Inspiratory Stridor, Expiratory Wheeze, Fine Crepitations
   - VSD Pansystolic Murmur, PDA Continuous Machinery Murmur, S3 Gallop
   Includes Listen & Learn + Blind Ear-Training Quiz Mode.
   Zero Raw LaTeX • Clean Unicode • Teal Theme
   ========================================================================== */
(function () {
  'use strict';

  const SOUNDS = [
    {
      id: 'stridor',
      category: 'Airway / Respiratory',
      name: 'Inspiratory Stridor',
      timing: 'Monophonic harsh high-pitched sound on INSPIRATION',
      mechanism: 'Extrathoracic upper airway narrowing (laryngotracheobronchitis / croup, epiglottitis, inhaled foreign body, laryngomalacia). Negative intrathoracic pressure during inspiration draws compliant extrathoracic airway inward.',
      bedsideAction: 'Keep child calm with parent (never agitate or inspect throat with tongue depressor). If stridor at rest: Nebulised Adrenaline 0.5 mL/kg of 1:1000 (max 5 mL) + Oral Dexamethasone 0.15–0.6 mg/kg (max 12 mg) stat.'
    },
    {
      id: 'wheeze',
      category: 'Airway / Respiratory',
      name: 'Expiratory Wheeze',
      timing: 'Musical polyphonic tone predominantly on EXPIRATION',
      mechanism: 'Intrathoracic lower airway narrowing (acute asthma, bronchiolitis, viral wheeze). Positive pleural pressure during expiration compresses small/medium bronchioles.',
      bedsideAction: 'If asthma ≥ 2 y: Salbutamol MDI+spacer (4–10 puffs Q20min × 3) + Oral Prednisone 1–2 mg/kg + O₂ if SpO₂ < 94%. If < 12 mo bronchiolitis: supportive O₂/HFNC, suction, hydration (bronchodilators not routine). Beware asymmetric wheeze (FB / TB LN!).'
    },
    {
      id: 'crepitations',
      category: 'Airway / Respiratory',
      name: 'Fine Late-Inspiratory Crepitations',
      timing: 'Brief, high-frequency popping crackles in late INSPIRATION',
      mechanism: 'Sudden snapping open of collapsed/fluid-filled alveoli (pneumonia, pulmonary oedema, heart failure, bronchiolitis).',
      bedsideAction: 'Check SpO₂, work of breathing, hepatomegaly/gallop (cardiogenic pulmonary oedema vs pneumonia), and start SA STG pneumonia antibiotics or diuretic/O₂ if fluid overload.'
    },
    {
      id: 'vsd',
      category: 'Cardiac Murmurs',
      name: 'VSD Pansystolic (Holosystolic) Murmur',
      timing: 'Harsh plateau murmur spanning ALL of systole (S1 → S2)',
      mechanism: 'High-velocity left-to-right shunt across a restrictive ventricular septal defect throughout systole; loudest at left lower sternal border, often with palpable thrill.',
      bedsideAction: 'Small restrictive VSDs are louder than large unrestrictive VSDs! Assess for heart failure (tachypnoea, sweating with feeds, hepatomegaly, FTT) and refer for Echo + Furosemide/Enalapril if symptomatic.'
    },
    {
      id: 'pda',
      category: 'Cardiac Murmurs',
      name: 'PDA Continuous “Machinery” Murmur',
      timing: 'Continuous systolic-into-diastolic murmur peaking around S2',
      mechanism: 'Persistent aortic-to-pulmonary pressure gradient throughout both systole and diastole; loudest at left infraclavicular area, accompanied by bounding collapsing pulses and wide pulse pressure.',
      bedsideAction: 'Preterm neonate: assess haemodynamic significance on Echo (LA:Ao > 1.5), avoid excess fluid, treat with Paracetamol/Ibuprofen if indicated. Term/older child: refer cardiology for device closure; NEVER give prostaglandins unless duct-dependent CHD.'
    },
    {
      id: 's3_gallop',
      category: 'Cardiac Murmurs',
      name: 'S3 Gallop (“Ken-tuc-ky” Triple Rhythm)',
      timing: 'Low-pitched extra diastolic sound shortly after S2 (S1 – S2 – S3)',
      mechanism: 'Rapid early diastolic ventricular filling into a dilated, non-compliant ventricle (acute myocarditis, dilated cardiomyopathy, severe anaemia, fluid overload).',
      bedsideAction: 'RED FLAG against aggressive fluid boluses! Check liver edge, CXR (cardiomegaly/pulmonary oedema), ECG, troponin/Echo. Treat shock cautiously with small 5–10 mL/kg aliquots or early inotropes (Dobutamine/Adrenaline).'
    }
  ];

  let audioCtx = null;
  let activeNodes = [];

  const state = {
    playingId: null,
    quizMode: false,
    quizTargetId: 'stridor',
    quizChoice: null,
    quizScore: 0,
    quizAttempts: 0
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function rerender() {
    if (window.HUB && typeof window.HUB.renderCurrentView === 'function') {
      window.HUB.renderCurrentView();
    }
  }

  function stopSound() {
    activeNodes.forEach(n => {
      try { n.stop && n.stop(); } catch (_) {}
      try { n.disconnect && n.disconnect(); } catch (_) {}
    });
    activeNodes = [];
    state.playingId = null;
  }

  function createNoiseBuffer(ctx, durationSec) {
    const length = Math.floor(ctx.sampleRate * durationSec);
    const buf = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  function triggerThump(ctx, time, freq, dur, gainVal) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    osc.frequency.exponentialRampToValueAtTime(32, time + dur);
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(gainVal, time + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + dur + 0.02);
    activeNodes.push(osc);
  }

  function playSound(id) {
    stopSound();
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const ctx = audioCtx;
    const now = ctx.currentTime + 0.05;
    state.playingId = id;
    rerender();

    if (id === 'stridor') {
      // 2 respiratory cycles: harsh inspiratory 480 Hz + bandpass noise
      for (let c = 0; c < 2; c++) {
        const t0 = now + c * 1.9;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(460, t0);
        osc.frequency.linearRampToValueAtTime(520, t0 + 0.45);
        osc.frequency.linearRampToValueAtTime(430, t0 + 0.9);
        const filt = ctx.createBiquadFilter();
        filt.type = 'bandpass';
        filt.frequency.value = 600;
        filt.Q.value = 3;
        g.gain.setValueAtTime(0.001, t0);
        g.gain.linearRampToValueAtTime(0.18, t0 + 0.15);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.95);
        osc.connect(filt); filt.connect(g); g.connect(ctx.destination);
        osc.start(t0); osc.stop(t0 + 1.0);
        activeNodes.push(osc);
      }
      setTimeout(() => { if (state.playingId === id) { state.playingId = null; rerender(); } }, 4000);
    } else if (id === 'wheeze') {
      // 2 cycles: silent inspiration, musical expiratory polyphonic wheeze
      for (let c = 0; c < 2; c++) {
        const tExp = now + c * 2.0 + 0.7;
        [340, 440, 585].forEach((freq, fi) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, tExp);
          osc.frequency.linearRampToValueAtTime(freq * 0.92, tExp + 1.05);
          g.gain.setValueAtTime(0.001, tExp);
          g.gain.linearRampToValueAtTime(0.09 / (fi + 1), tExp + 0.12);
          g.gain.exponentialRampToValueAtTime(0.001, tExp + 1.1);
          osc.connect(g); g.connect(ctx.destination);
          osc.start(tExp); osc.stop(tExp + 1.15);
          activeNodes.push(osc);
        });
      }
      setTimeout(() => { if (state.playingId === id) { state.playingId = null; rerender(); } }, 4200);
    } else if (id === 'crepitations') {
      // Fine crackling clicks in late inspiration
      const noiseBuf = createNoiseBuffer(ctx, 0.03);
      for (let c = 0; c < 2; c++) {
        const base = now + c * 1.9 + 0.45;
        for (let k = 0; k < 12; k++) {
          const t = base + k * 0.045 + Math.random() * 0.02;
          const src = ctx.createBufferSource();
          src.buffer = noiseBuf;
          const filt = ctx.createBiquadFilter();
          filt.type = 'highpass';
          filt.frequency.value = 1800;
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.28, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.025);
          src.connect(filt); filt.connect(g); g.connect(ctx.destination);
          src.start(t); src.stop(t + 0.03);
          activeNodes.push(src);
        }
      }
      setTimeout(() => { if (state.playingId === id) { state.playingId = null; rerender(); } }, 3900);
    } else if (id === 'vsd') {
      // 4 cardiac cycles (~100 bpm = 0.6 s/beat): S1 + pansystolic harsh noise + S2
      const noiseBuf = createNoiseBuffer(ctx, 0.25);
      for (let b = 0; b < 5; b++) {
        const t = now + b * 0.62;
        triggerThump(ctx, t, 85, 0.08, 0.45);
        triggerThump(ctx, t + 0.25, 100, 0.07, 0.38);
        const src = ctx.createBufferSource();
        src.buffer = noiseBuf;
        const filt = ctx.createBiquadFilter();
        filt.type = 'bandpass';
        filt.frequency.value = 320;
        filt.Q.value = 1.6;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.22, t + 0.03);
        g.gain.setValueAtTime(0.22, t + 0.23);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
        src.connect(filt); filt.connect(g); g.connect(ctx.destination);
        src.start(t + 0.02); src.stop(t + 0.26);
        activeNodes.push(src);
      }
      setTimeout(() => { if (state.playingId === id) { state.playingId = null; rerender(); } }, 3300);
    } else if (id === 'pda') {
      // Continuous machinery murmur peaking at S2
      const total = 3.2;
      const noiseBuf = createNoiseBuffer(ctx, total);
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 380;
      filt.Q.value = 1.8;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.09, now);
      for (let b = 0; b < 5; b++) {
        const t = now + b * 0.62;
        triggerThump(ctx, t, 85, 0.08, 0.35);
        triggerThump(ctx, t + 0.24, 100, 0.07, 0.35);
        g.gain.linearRampToValueAtTime(0.28, t + 0.24);
        g.gain.linearRampToValueAtTime(0.09, t + 0.58);
      }
      src.connect(filt); filt.connect(g); g.connect(ctx.destination);
      src.start(now); src.stop(now + total);
      activeNodes.push(src);
      setTimeout(() => { if (state.playingId === id) { state.playingId = null; rerender(); } }, 3300);
    } else if (id === 's3_gallop') {
      // Lub - dub - da (S1 - S2 - S3) at ~115 bpm
      for (let b = 0; b < 5; b++) {
        const t = now + b * 0.56;
        triggerThump(ctx, t, 85, 0.08, 0.45);
        triggerThump(ctx, t + 0.20, 100, 0.07, 0.40);
        triggerThump(ctx, t + 0.33, 55, 0.09, 0.42);
      }
      setTimeout(() => { if (state.playingId === id) { state.playingId = null; rerender(); } }, 3000);
    }
  }

  function startQuiz() {
    state.quizMode = true;
    state.quizChoice = null;
    state.quizTargetId = SOUNDS[Math.floor(Math.random() * SOUNDS.length)].id;
    rerender();
  }

  function answerQuiz(id) {
    if (state.quizChoice) return;
    state.quizChoice = id;
    state.quizAttempts++;
    if (id === state.quizTargetId) state.quizScore++;
    rerender();
  }


  const MURMUR_MAP = [
    { id: 'stills', site: 'LLSB', x: 112, y: 125, name: "Still's Innocent Murmur", type: 'Innocent', timing: 'Early-to-Mid Systolic (Vibratory)', grade: '1–2/6 (softer sitting/standing)', radiation: 'Localised LLSB / apex — minimal radiation', s2: 'Normal physiological split', shape: 'diamond_small', saNote: 'Reassure parents! Satisfies all 7 S’s; no echo needed.' },
    { id: 'vsd', site: 'LLSB', x: 112, y: 142, name: 'Ventricular Septal Defect (VSD)', type: 'Pathological', timing: 'Pansystolic (Holosystolic)', grade: '3–5/6 harsh (often palpable thrill!)', radiation: 'Across entire precordium', s2: 'Loud P2 if pulmonary hypertension', shape: 'pansystolic', saNote: 'Small VSD = loud harsh murmur; Large VSD = softer murmur + CCF/hepatomegaly/FTT! Echo + antifailure Rx.' },
    { id: 'asd', site: 'LUSB', x: 116, y: 86, name: 'Atrial Septal Defect (ASD)', type: 'Pathological', timing: 'Ejection Systolic (Pulmonary Flow)', grade: '2–3/6 soft ESM', radiation: 'Left upper sternal border / back', s2: 'WIDE FIXED SPLIT S2 (hallmark!)', shape: 'diamond_med', saNote: 'Increased flow across pulmonary valve (NOT the ASD itself) creates the murmur. Check ECG for rSR’ / RAD.' },
    { id: 'pda', site: 'LUSB', x: 132, y: 74, name: 'Patent Ductus Arteriosus (PDA)', type: 'Pathological', timing: 'Continuous ("Machinery" — peaks at S2)', grade: '2–4/6 continuous', radiation: 'Left infraclavicular area → back', s2: 'Enveloped by peak of murmur', shape: 'continuous', saNote: 'Check for BOUNDING / collapsing pulses & wide pulse pressure! Exclude venous hum (obliterated supine/jugular pressure).' },
    { id: 'as', site: 'RUSB', x: 78, y: 84, name: 'Aortic Stenosis (Valvular / SVAS)', type: 'Pathological', timing: 'Crescendo–Decrescendo Ejection Systolic', grade: '3–5/6 harsh + suprasternal thrill', radiation: 'Radiates strongly to CAROTIDS', s2: 'Soft/single or paradoxical split + ejection click', shape: 'diamond_loud', saNote: 'Check Turner (bicuspid AV) and Williams (SVAS + elfin facies). Slow-rising pulse!' },
    { id: 'mr', site: 'Apex', x: 145, y: 150, name: 'Mitral Regurgitation (RHD — SA High-Yield!)', type: 'Pathological', timing: 'Pansystolic (Blowing, high-pitched)', grade: '2–4/6 blowing', radiation: 'Radiates to LEFT AXILLA', s2: 'Normal or loud P2', shape: 'pansystolic', saNote: 'SA Priority: #1 valvular lesion in Acute Rheumatic Fever / RHD! Check Jones criteria & secondary Benzathine Penicillin prophylaxis.' },
    { id: 'coa', site: 'Back', x: 100, y: 105, name: 'Coarctation of the Aorta (CoA)', type: 'Pathological', timing: 'Mid-to-Late Systolic (Interscapular)', grade: '2–3/6 over LEFT BACK', radiation: 'Left interscapular area', s2: 'Normal / loud A2 (HTN)', shape: 'diamond_med', saNote: 'ALWAYS check FEMORAL PULSES + 4-limb BP (R arm > leg by >20 mmHg)! Newborn shock = IV PGE1 immediately.' }
  ];
  let selectedMurmurId = 'stills';
  let showMurmurMap = true;

  function renderPhonoSvg(shape, isInnocent) {
    const col = isInnocent ? '#0f766e' : '#be123c';
    let env = '';
    if (shape === 'diamond_small') env = `<polygon points="56,42 95,28 135,42 95,56" fill="${col}" fill-opacity="0.35" stroke="${col}" stroke-width="1.5"/>`;
    else if (shape === 'diamond_med') env = `<polygon points="52,42 105,20 158,42 105,64" fill="${col}" fill-opacity="0.35" stroke="${col}" stroke-width="1.5"/>`;
    else if (shape === 'diamond_loud') env = `<polygon points="50,42 110,12 168,42 110,72" fill="${col}" fill-opacity="0.4" stroke="${col}" stroke-width="1.8"/>`;
    else if (shape === 'pansystolic') env = `<rect x="44" y="20" width="136" height="44" rx="2" fill="${col}" fill-opacity="0.35" stroke="${col}" stroke-width="1.6"/>`;
    else if (shape === 'continuous') env = `<polygon points="44,34 180,14 275,38 275,46 180,70 44,50" fill="${col}" fill-opacity="0.35" stroke="${col}" stroke-width="1.6"/>`;
    return `
      <svg viewBox="0 0 320 84" class="w-full h-auto bg-slate-950 rounded-xl border border-slate-800">
        <line x1="12" y1="42" x2="308" y2="42" stroke="#334155" stroke-width="1"/>
        ${env}
        <rect x="38" y="14" width="6" height="56" rx="2" fill="#38bdf8"/>
        <rect x="178" y="18" width="5" height="48" rx="2" fill="#38bdf8"/>
        <rect x="292" y="14" width="6" height="56" rx="2" fill="#38bdf8"/>
        <text x="41" y="11" text-anchor="middle" font-size="9" fill="#bae6fd" font-weight="bold">S1</text>
        <text x="180" y="14" text-anchor="middle" font-size="9" fill="#bae6fd" font-weight="bold">S2</text>
        <text x="295" y="11" text-anchor="middle" font-size="9" fill="#bae6fd" font-weight="bold">S1</text>
        <text x="110" y="79" text-anchor="middle" font-size="8" fill="#94a3b8">SYSTOLE</text>
        <text x="236" y="79" text-anchor="middle" font-size="8" fill="#94a3b8">DIASTOLE</text>
      </svg>
    `;
  }

  function renderMurmurVisualiser() {
    const m = MURMUR_MAP.find(x => x.id === selectedMurmurId) || MURMUR_MAP[0];
    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-[10px] font-extrabold uppercase tracking-wider text-teal-700">Talley &amp; O'Connor Cardiac Exam Visualiser (Tables 37.13–37.14)</span>
            <h3 class="text-base font-extrabold text-slate-900">Interactive Murmur Timing, Intensity &amp; Radiation Explorer</h3>
          </div>
          <div class="flex flex-wrap gap-1">
            ${MURMUR_MAP.map(item => `
              <button type="button" onclick="SOUND_LAB_MODULE.selectMurmur('${item.id}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${selectedMurmurId === item.id ? (item.type === 'Innocent' ? 'bg-teal-700 text-white' : 'bg-rose-700 text-white') : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">${esc(item.name.split(' (')[0])}</button>
            `).join('')}
          </div>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
          <div class="flex flex-col items-center">
            <svg viewBox="0 0 210 190" class="w-48 h-auto bg-slate-50 rounded-xl border border-slate-200">
              <path d="M55,35 C75,20 135,20 155,35 L175,90 L165,175 L45,175 L35,90 Z" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
              <line x1="105" y1="32" x2="105" y2="168" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3 3"/>
              <text x="105" y="25" text-anchor="middle" font-size="8" fill="#64748b" font-weight="bold">PRECORDIUM (Click Site)</text>
              ${MURMUR_MAP.map(pt => `
                <g onclick="SOUND_LAB_MODULE.selectMurmur('${pt.id}')" style="cursor:pointer">
                  <circle cx="${pt.x}" cy="${pt.y}" r="${selectedMurmurId === pt.id ? 10 : 6.5}" fill="${pt.type === 'Innocent' ? '#0f766e' : '#e11d48'}" fill-opacity="${selectedMurmurId === pt.id ? '0.95' : '0.45'}" stroke="#fff" stroke-width="1.5"/>
                  <text x="${pt.x}" y="${pt.y + 3}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="bold">${esc(pt.site)}</text>
                </g>
              `).join('')}
            </svg>
            <div class="text-[11px] text-slate-500 mt-1">Click any precordial marker or button</div>
          </div>
          <div class="lg:col-span-2 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <h4 class="font-extrabold text-sm text-slate-900">${esc(m.name)}</h4>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${m.type === 'Innocent' ? 'bg-teal-100 text-teal-800' : 'bg-rose-100 text-rose-800'}">${esc(m.type)}</span>
            </div>
            ${renderPhonoSvg(m.shape, m.type === 'Innocent')}
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>Timing:</strong> ${esc(m.timing)}</div>
              <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>Grade / Character:</strong> ${esc(m.grade)}</div>
              <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>Radiation:</strong> ${esc(m.radiation)}</div>
              <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>Second Heart Sound (S2):</strong> ${esc(m.s2)}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950"><strong>[SA Clinical Pearl]:</strong> ${esc(m.saNote)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderView() {
    const targetSound = SOUNDS.find(s => s.id === state.quizTargetId) || SOUNDS[0];

    return `
      <div class="space-y-5">
        <div class="bg-slate-900 text-white rounded-2xl p-5 shadow-sm border border-slate-800">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-teal-300">100% Offline Web Audio • Ear-Training</div>
              <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5">Paediatric Auscultation &amp; Airway Sound Lab</h2>
              <p class="text-xs sm:text-sm text-slate-300 mt-1">Synthesised bedside respiratory and cardiac sounds for rapid ear-training between calls.</p>
            </div>
            <div class="flex gap-2">
              <button type="button" onclick="SOUND_LAB_MODULE.setQuizMode(false)" class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${!state.quizMode ? 'bg-teal-600 text-white' : 'bg-slate-800 text-slate-300'}">Listen &amp; Learn</button>
              <button type="button" onclick="SOUND_LAB_MODULE.startQuiz()" class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${state.quizMode ? 'bg-teal-600 text-white' : 'bg-slate-800 text-teal-200 border border-teal-500/40'}">Blind Quiz (${state.quizScore}/${state.quizAttempts})</button>
            </div>
          </div>
        </div>

        ${state.quizMode ? `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 max-w-2xl mx-auto">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-extrabold text-slate-900">Blind Auscultation Challenge</h3>
              <span class="text-xs font-bold text-teal-700">Score: ${state.quizScore}/${state.quizAttempts}</span>
            </div>
            <div class="flex items-center gap-3">
              <button type="button" onclick="SOUND_LAB_MODULE.playSound('${targetSound.id}')" class="px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-extrabold shadow-sm transition">
                ${state.playingId === targetSound.id ? '▶ Playing…' : '▶ Play Mystery Sound'}
              </button>
              <button type="button" onclick="SOUND_LAB_MODULE.stopSound(); SOUND_LAB_MODULE.rerender()" class="px-3.5 py-3 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">Stop</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${SOUNDS.map(s => {
                let cls = 'border-slate-200 bg-white hover:border-teal-400 text-slate-800';
                if (state.quizChoice) {
                  if (s.id === targetSound.id) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                  else if (s.id === state.quizChoice) cls = 'border-rose-400 bg-rose-50 text-rose-950';
                }
                return `<button type="button" onclick="SOUND_LAB_MODULE.answerQuiz('${s.id}')" class="p-3 rounded-xl border text-left text-xs font-semibold transition ${cls}">${esc(s.name)}</button>`;
              }).join('')}
            </div>
            ${state.quizChoice ? `
              <div class="rounded-xl bg-teal-50 border border-teal-200 p-3.5 text-xs text-slate-800 space-y-1">
                <div class="font-extrabold text-teal-900">${state.quizChoice === targetSound.id ? 'Correct!' : 'Answer: ' + esc(targetSound.name)}</div>
                <div><strong>Timing:</strong> ${esc(targetSound.timing)}</div>
                <div><strong>Action:</strong> ${esc(targetSound.bedsideAction)}</div>
                <button type="button" onclick="SOUND_LAB_MODULE.startQuiz()" class="mt-2 px-3.5 py-1.5 rounded-lg bg-teal-600 text-white font-bold">Next Mystery Sound →</button>
              </div>
            ` : ''}
          </div>
        ` : `
          ${renderMurmurVisualiser()}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${SOUNDS.map(s => `
              <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-2.5">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <div class="text-[10px] font-extrabold uppercase text-teal-700">${esc(s.category)}</div>
                    <h3 class="text-sm sm:text-base font-extrabold text-slate-900">${esc(s.name)}</h3>
                  </div>
                  <button type="button" onclick="SOUND_LAB_MODULE.playSound('${s.id}')" class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition shrink-0 ${state.playingId === s.id ? 'bg-slate-900 text-teal-300' : 'bg-teal-600 hover:bg-teal-700 text-white'}">
                    ${state.playingId === s.id ? '▶ Playing' : '▶ Play'}
                  </button>
                </div>
                <div class="text-xs font-bold text-teal-900 bg-teal-50/60 border border-teal-100 rounded-lg px-2.5 py-1.5">${esc(s.timing)}</div>
                <p class="text-xs text-slate-700 leading-relaxed"><strong>Mechanism:</strong> ${esc(s.mechanism)}</p>
                <p class="text-xs text-slate-800 leading-relaxed"><strong>SA Bedside Action:</strong> ${esc(s.bedsideAction)}</p>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  window.SOUND_LAB_MODULE = {
    renderView,
    rerender,
    playSound,
    stopSound,
    startQuiz,
    answerQuiz,
    setQuizMode(v) { state.quizMode = !!v; rerender(); },
    selectMurmur(id) { selectedMurmurId = id; rerender(); },
    setMode(m) { if (m === 'murmur') { state.quizMode = false; showMurmurMap = true; } rerender(); },
    setTab(tab) {
      if (tab === 'murmur') { state.quizMode = false; showMurmurMap = true; }
      else if (tab === 'quiz') { state.quizMode = true; showMurmurMap = false; }
      else { state.quizMode = false; showMurmurMap = false; }
      rerender();
    },
    getSounds() { return SOUNDS; }
  };
})();
