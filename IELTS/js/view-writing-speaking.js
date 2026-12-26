/* =========================================================
   IELTS Mastery Quest — Writing Studio & Speaking Stage
   Interactive SVG Charts + Live Essay Analyzer + Voice Recorder
   ========================================================= */
window.IELTSApp = window.IELTSApp || {};
window.IELTSApp.views = window.IELTSApp.views || {};

(function (App) {
  /* =======================================================
     1. WRITING OBSERVATORY & LIVE ESSAY ANALYZER
     ======================================================= */
  App.views.writing = function (container) {
    let activeTab = 'studio'; // task1ac | task1gt | task2 | studio
    let activeChartId = 'line';
    let activeEssayId = 'opinion';
    let studioTaskType = 'task2'; // task1 | task2
    let studioPromptIdx = 0;
    let timerSec = 40 * 60;
    let timerId = null;
    let timerOn = false;

    function render() {
      App.clearAllTimers();
      timerOn = false;

      container.innerHTML = `
        <div class="stack-lg view-fade">
          <div class="tab-bar">
            <button class="tab-btn ${activeTab === 'studio' ? 'active' : ''}" data-wtab="studio">
              <i class="fa-solid fa-pen-nib"></i> Live Writing Studio & Analyzer
            </button>
            <button class="tab-btn ${activeTab === 'task1ac' ? 'active' : ''}" data-wtab="task1ac">
              <i class="fa-solid fa-chart-line"></i> Task 1 Academic (Interactive Charts)
            </button>
            <button class="tab-btn ${activeTab === 'task1gt' ? 'active' : ''}" data-wtab="task1gt">
              <i class="fa-solid fa-envelope-open-text"></i> Task 1 General (Letters)
            </button>
            <button class="tab-btn ${activeTab === 'task2' ? 'active' : ''}" data-wtab="task2">
              <i class="fa-solid fa-layer-group"></i> Task 2 (All 5 Essay Types)
            </button>
          </div>

          <div id="writing-stage"></div>
        </div>
      `;

      container.querySelectorAll('[data-wtab]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeTab = btn.dataset.wtab;
          render();
        });
      });

      const stage = document.getElementById('writing-stage');
      if (activeTab === 'task1ac') renderTask1Academic(stage);
      else if (activeTab === 'task1gt') renderTask1General(stage);
      else if (activeTab === 'task2') renderTask2Blueprints(stage);
      else renderLiveStudio(stage);
    }

    /* ----- Tab A: Interactive SVG Charts & Band 9 Anatomy ----- */
    function renderTask1Academic(stage) {
      const charts = window.IELTSData.WRITING_TASK1_CHARTS;
      const chart = charts.find(c => c.id === activeChartId) || charts[0];

      stage.innerHTML = `
        <div class="stack-lg">
          <div class="row-wrap">
            ${charts.map(c => `
              <button class="btn btn-sm ${c.id === activeChartId ? 'btn-emerald' : 'btn-ghost'}" data-cid="${c.id}">${c.label}</button>
            `).join('')}
          </div>

          <div class="grid-2">
            <!-- Left: Interactive Graphical Visualization -->
            <div class="card">
              <h3 class="card-title" style="margin-bottom:6px;"><i class="fa-solid fa-chart-area" style="color:#10b981"></i> ${chart.title}</h3>
              <p class="card-subtitle" style="margin-bottom:14px;">${chart.prompt}</p>
              <div class="svg-chart-wrap" id="interactive-chart-wrap">
                <div class="chart-tooltip-box" id="chart-readout">Hover or tap data points</div>
                ${buildInteractiveTask1SVG(chart)}
              </div>
              <div class="bn-note">চার্টের প্রতিটি পয়েন্ট বা স্টেপে মাউস নিলে/ট্যাপ করলে সরাসরি ডাটা দেখতে পারবেন। Task 1-এ অবশ্যই একটি Clear Overview লিখবেন!</div>
            </div>

            <!-- Right: Color-Coded Band 9 Model Answer -->
            <div class="card">
              <div class="card-header">
                <h3 class="card-title"><i class="fa-solid fa-star" style="color:#facc15"></i> Band 9.0 Model Breakdown</h3>
              </div>
              <div class="row-wrap" style="margin-bottom:14px;font-size:0.78rem;">
                <span class="anatomy-tag-overview">Overview (Key Trend)</span>
                <span class="anatomy-tag-data">Exact Data</span>
                <span class="anatomy-tag-link">Cohesive Linkers</span>
                <span class="anatomy-tag-vocab">Band 8+ Vocab</span>
              </div>
              <div class="stack-md" style="font-size:0.93rem;line-height:1.78;">
                ${chart.modelAnnotated}
              </div>
              <div style="margin-top:16px;">
                <button class="btn btn-primary btn-sm" id="btn-practice-this-t1"><i class="fa-solid fa-pen"></i> Write This Task in Studio</button>
              </div>
            </div>
          </div>
        </div>
      `;

      stage.querySelectorAll('[data-cid]').forEach(btn => {
        btn.addEventListener('click', () => { activeChartId = btn.dataset.cid; renderTask1Academic(stage); });
      });

      const readout = document.getElementById('chart-readout');
      stage.querySelectorAll('[data-tip]').forEach(el => {
        const show = () => { readout.textContent = el.dataset.tip; };
        el.addEventListener('mouseenter', show);
        el.addEventListener('click', show);
      });

      document.getElementById('btn-practice-this-t1').addEventListener('click', () => {
        studioTaskType = 'task1';
        activeTab = 'studio';
        render();
      });
    }

    function buildInteractiveTask1SVG(chart) {
      if (chart.id === 'line') {
        const w = 460, h = 250, padL = 42, padB = 34, padT = 26, padR = 20;
        const plotW = w - padL - padR, plotH = h - padT - padB;
        const xFor = i => padL + (i / (chart.years.length - 1)) * plotW;
        const yFor = v => padT + plotH - (v / 100) * plotH;

        const gridY = [0, 25, 50, 75, 100].map(v => `
          <line x1="${padL}" y1="${yFor(v)}" x2="${w - padR}" y2="${yFor(v)}" stroke="rgba(148,163,184,0.2)"/>
          <text x="${padL - 8}" y="${yFor(v) + 4}" text-anchor="end" fill="currentColor" opacity="0.65" font-size="10" font-family="JetBrains Mono">${v}%</text>
        `).join('');

        const labelsX = chart.years.map((yr, i) => `
          <text x="${xFor(i)}" y="${h - 10}" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10.5" font-family="JetBrains Mono">${yr}</text>
        `).join('');

        const lines = chart.series.map(s => {
          const pts = s.values.map((v, i) => `${xFor(i).toFixed(1)},${yFor(v).toFixed(1)}`).join(' ');
          const dots = s.values.map((v, i) => `
            <circle cx="${xFor(i).toFixed(1)}" cy="${yFor(v).toFixed(1)}" r="5.5" fill="${s.color}" stroke="#fff" stroke-width="1.8"
              style="cursor:pointer;" data-tip="${s.name} (${chart.years[i]}): ${v}%"/>
          `).join('');
          return `<polyline fill="none" stroke="${s.color}" stroke-width="3" points="${pts}"/>${dots}`;
        }).join('');

        const legend = chart.series.map((s, i) => `
          <g transform="translate(${padL + i * 105}, 12)">
            <rect width="12" height="12" rx="3" fill="${s.color}"/>
            <text x="17" y="10" fill="currentColor" font-size="11" font-weight="700">${s.name}</text>
          </g>
        `).join('');

        return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;">${legend}${gridY}${labelsX}${lines}</svg>`;
      }

      if (chart.id === 'bar') {
        const w = 460, h = 250, padL = 40, padB = 42, padT = 28;
        const plotH = h - padT - padB;
        const yFor = v => padT + plotH - (v / 80) * plotH;
        const bars = chart.categories.map((cat, i) => {
          const x = padL + 14 + i * 82;
          const hm = (chart.male[i] / 80) * plotH;
          const hf = (chart.female[i] / 80) * plotH;
          return `
            <rect x="${x}" y="${yFor(chart.male[i])}" width="24" height="${hm}" rx="5" fill="#6366f1" style="cursor:pointer;" data-tip="${cat} (Male): ${chart.male[i]},000"/>
            <rect x="${x + 28}" y="${yFor(chart.female[i])}" width="24" height="${hf}" rx="5" fill="#ec4899" style="cursor:pointer;" data-tip="${cat} (Female): ${chart.female[i]},000"/>
            <text x="${x + 26}" y="${h - 14}" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600">${cat}</text>
          `;
        }).join('');
        return `
          <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;">
            <rect x="44" y="6" width="12" height="12" rx="3" fill="#6366f1"/><text x="61" y="16" fill="currentColor" font-size="11" font-weight="700">Male (k)</text>
            <rect x="140" y="6" width="12" height="12" rx="3" fill="#ec4899"/><text x="157" y="16" fill="currentColor" font-size="11" font-weight="700">Female (k)</text>
            <line x1="${padL}" y1="${padT + plotH}" x2="${w - 14}" y2="${padT + plotH}" stroke="rgba(148,163,184,0.3)"/>
            ${bars}
          </svg>`;
      }

      if (chart.id === 'pie') {
        const cx = 135, cy = 122, r = 92;
        let startAngle = -Math.PI / 2;
        const paths = chart.slices.map(sl => {
          const sliceAngle = (sl.pct / 100) * Math.PI * 2;
          const endAngle = startAngle + sliceAngle;
          const x1 = cx + r * Math.cos(startAngle), y1 = cy + r * Math.sin(startAngle);
          const x2 = cx + r * Math.cos(endAngle), y2 = cy + r * Math.sin(endAngle);
          const large = sliceAngle > Math.PI ? 1 : 0;
          const d = `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
          startAngle = endAngle;
          return `<path d="${d}" fill="${sl.color}" stroke="#0f172a" stroke-width="2" style="cursor:pointer;" data-tip="${sl.label}: ${sl.pct}% of household energy"/>`;
        }).join('');
        const legend = chart.slices.map((sl, i) => `
          <g transform="translate(260, ${38 + i * 34})" style="cursor:pointer;" data-tip="${sl.label}: ${sl.pct}%">
            <rect width="14" height="14" rx="4" fill="${sl.color}"/>
            <text x="22" y="11" fill="currentColor" font-size="11.5" font-weight="700">${sl.label} (${sl.pct}%)</text>
          </g>`).join('');
        return `<svg viewBox="0 0 460 245" style="width:100%;height:auto;">${paths}<circle cx="${cx}" cy="${cy}" r="38" fill="var(--bg-elevated-solid)"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">100%</text>${legend}</svg>`;
      }

      if (chart.id === 'map') {
        return `
          <div class="grid-2" style="margin-top:34px;gap:12px;">
            <div style="padding:12px;border-radius:12px;background:rgba(15,23,42,0.45);border:1px solid var(--border-subtle);">
              <div class="pill pill-amber" style="margin-bottom:8px;">1995 (Before)</div>
              <svg viewBox="0 0 220 155" style="width:100%;height:auto;">
                <rect x="0" y="0" width="220" height="155" rx="10" fill="#1e293b"/>
                <rect x="0" y="122" width="220" height="33" fill="#0369a1" opacity="0.65"/>
                <rect x="14" y="14" width="76" height="40" rx="5" fill="#64748b" style="cursor:pointer;" data-tip="1995 NW: Industrial Fish Cannery & Warehouses"/><text x="52" y="38" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700">Fish Cannery</text>
                <rect x="106" y="42" width="52" height="44" rx="8" fill="#15803d" style="cursor:pointer;" data-tip="1995 Center: Central Botanical Park (Preserved!)"/><text x="132" y="67" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700">Park</text>
                <line x1="12" y1="98" x2="208" y2="98" stroke="#cbd5e1" stroke-width="5" stroke-dasharray="6,4" data-tip="1995: Old Gravel Road"/>
                <rect x="92" y="116" width="34" height="28" fill="#92400e" style="cursor:pointer;" data-tip="1995 South: Commercial Fishing Pier"/><text x="109" y="133" text-anchor="middle" fill="#fff" font-size="7.5">Pier</text>
              </svg>
            </div>
            <div style="padding:12px;border-radius:12px;background:rgba(15,23,42,0.45);border:1px solid rgba(16,185,129,0.45);">
              <div class="pill pill-emerald" style="margin-bottom:8px;">2025 (After)</div>
              <svg viewBox="0 0 220 155" style="width:100%;height:auto;">
                <rect x="0" y="0" width="220" height="155" rx="10" fill="#0f172a"/>
                <rect x="0" y="122" width="220" height="33" fill="#0284c7" opacity="0.8"/>
                <rect x="14" y="14" width="76" height="40" rx="6" fill="#6366f1" style="cursor:pointer;" data-tip="2025 NW: Demolished cannery → Waterfront Luxury Apartments"/><text x="52" y="38" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700">Apartments</text>
                <rect x="106" y="42" width="52" height="44" rx="8" fill="#10b981" style="cursor:pointer;" data-tip="2025 Center: Botanical Park remained intact"/><text x="132" y="67" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700">Park ✓</text>
                <rect x="172" y="18" width="36" height="66" rx="5" fill="#06b6d4" style="cursor:pointer;" data-tip="2025 East: Brand-new Light-Rail Station"/><text x="190" y="54" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="700">Rail</text>
                <line x1="12" y1="98" x2="208" y2="98" stroke="#f59e0b" stroke-width="6" data-tip="2025: Pedestrianized Cafe Avenue"/>
                <rect x="82" y="116" width="54" height="28" rx="6" fill="#ec4899" style="cursor:pointer;" data-tip="2025 South: Converted into Public Yacht Marina"/><text x="109" y="133" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="700">Yacht Marina</text>
              </svg>
            </div>
          </div>`;
      }

      // Interactive 6-Step Process Diagram
      return `
        <div class="grid-3" style="margin-top:34px;gap:10px;">
          ${chart.steps.map(st => `
            <div class="quest-item" style="flex-direction:column;align-items:flex-start;cursor:pointer;border-color:rgba(16,185,129,0.35);" data-tip="Stage ${st.n}: ${st.desc}">
              <span class="pill pill-emerald">Stage ${st.n}</span>
              <strong style="font-size:0.86rem;margin-top:4px;">${st.title}</strong>
              <small style="font-size:0.76rem;color:var(--text-3);">${st.desc}</small>
            </div>
          `).join('')}
        </div>`;
    }

    /* ----- Tab B: Task 1 General Training Letters ----- */
    function renderTask1General(stage) {
      stage.innerHTML = `
        <div class="stack-lg">
          <div class="card">
            <h3 class="card-title"><i class="fa-solid fa-envelope" style="color:#38bdf8"></i> General Training Letter Tone Matrix</h3>
            <p class="card-subtitle">Matching the exact tone (Formal / Semi-Formal / Informal) is essential for Band 8+ Task Achievement</p>
            <div class="bn-note">General Training-এ চিঠি লেখার সময় কাকে লিখছেন তা বুঝে Greeting, Opening ও Sign-off ঠিক করতে হবে।</div>
            <div class="grid-3" style="margin-top:16px;">
              ${window.IELTSData.WRITING_GT_TONES.map(t => `
                <div class="card" style="background:var(--bg-input);padding:16px;">
                  <span class="pill pill-indigo" style="margin-bottom:10px;">${t.tone}</span>
                  <div class="stack-md" style="font-size:0.86rem;">
                    <div><strong>Greeting:</strong> ${t.greeting}</div>
                    <div><strong>Opening:</strong> "${t.opening}"</div>
                    <div><strong>Action / Request:</strong> "${t.request}"</div>
                    <div><strong>Sign-off:</strong> ${t.closing}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    /* ----- Tab C: Task 2 All 5 Essay Types ----- */
    function renderTask2Blueprints(stage) {
      const types = window.IELTSData.WRITING_TASK2_TYPES;
      const cur = types.find(t => t.id === activeEssayId) || types[0];
      stage.innerHTML = `
        <div class="stack-lg">
          <div class="row-wrap">
            ${types.map(t => `
              <button class="btn btn-sm ${t.id === activeEssayId ? 'btn-primary' : 'btn-ghost'}" data-eid="${t.id}">${t.name}</button>
            `).join('')}
          </div>
          <div class="grid-2">
            <div class="card">
              <span class="pill pill-emerald">Task 2 Prompt • 40 Min • 250+ Words</span>
              <h3 class="card-title" style="margin-top:10px;">${cur.name}</h3>
              <p style="margin-top:10px;padding:14px;border-radius:12px;background:var(--bg-input);border-left:4px solid #6366f1;font-weight:600;">${cur.prompt}</p>
              <h4 style="margin-top:16px;font-size:0.9rem;color:var(--text-3);text-transform:uppercase;">Band 9 Paragraph Blueprint</h4>
              <div class="stack-md" style="margin-top:10px;">
                ${cur.structure.map((s, i) => `
                  <div class="quest-item"><span class="pill pill-sky">P${i + 1}</span><span style="flex:1;font-size:0.88rem;font-weight:600;">${s}</span></div>
                `).join('')}
              </div>
            </div>
            <div class="card">
              <h3 class="card-title"><i class="fa-solid fa-award" style="color:#facc15"></i> Band 9.0 Thesis & Core Paragraph</h3>
              <p style="margin-top:12px;line-height:1.85;font-size:0.95rem;">${cur.sample}</p>
              <div class="bn-note">PEEL নিয়ম মনে রাখুন: <strong>P</strong>oint (মূল বক্তব্য) → <strong>E</strong>xplain (ব্যাখ্যা) → <strong>E</strong>xample (বাস্তব উদাহরণ) → <strong>L</strong>ink (প্রশ্নের সাথে সংযোগ)।</div>
              <div style="margin-top:16px;">
                <button class="btn btn-emerald btn-sm" id="btn-write-t2-now"><i class="fa-solid fa-pen-nib"></i> Draft This Essay in Studio</button>
              </div>
            </div>
          </div>

          <!-- Full Complete 270+ Word Band 9.0 Model Essays -->
          <div class="card">
            <h3 class="card-title" style="margin-bottom:12px;"><i class="fa-solid fa-book-open" style="color:#38bdf8"></i> Complete Band 9.0 Full Model Essays (270+ Words)</h3>
            <div class="stack-md">
              ${(window.IELTSData.WRITING_FULL_ESSAYS || []).map(fe => `
                <details class="quest-item" style="display:block;cursor:pointer;padding:14px;">
                  <summary style="font-weight:800;font-size:0.96rem;color:#34d399;">
                    <span class="pill pill-indigo" style="margin-right:8px;">${fe.type}</span> ${fe.title}
                  </summary>
                  <p style="margin:10px 0;padding:10px 12px;border-radius:10px;background:var(--bg-elevated);font-weight:600;font-size:0.86rem;">Prompt: ${fe.prompt}</p>
                  <div class="stack-md" style="margin-top:10px;">
                    ${fe.paragraphs.map(pr => `
                      <div>
                        <span class="pill pill-sky" style="margin-bottom:4px;">${pr.role}</span>
                        <p style="font-size:0.9rem;line-height:1.8;color:var(--text-2);margin-top:4px;">${pr.text}</p>
                      </div>`).join('')}
                  </div>
                </details>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      stage.querySelectorAll('[data-eid]').forEach(btn => {
        btn.addEventListener('click', () => { activeEssayId = btn.dataset.eid; renderTask2Blueprints(stage); });
      });
      document.getElementById('btn-write-t2-now').addEventListener('click', () => {
        studioTaskType = 'task2';
        studioPromptIdx = types.findIndex(t => t.id === activeEssayId);
        activeTab = 'studio';
        render();
      });
    }

    /* ----- Tab D: Live Writing Studio & Real-Time Client Analyzer (20 T1 + 20 T2!) ----- */
    function renderLiveStudio(stage) {
      const bank = (window.IELTSData.WRITING_STUDIO_BANK && window.IELTSData.WRITING_STUDIO_BANK[studioTaskType]) || [];
      const curItem = bank[studioPromptIdx % bank.length] || { tag: 'IELTS Prompt', prompt: window.IELTSData.WRITING_TASK2_TYPES[0].prompt, outline: '' };
      const targetWords = studioTaskType === 'task1' ? 150 : 250;
      timerSec = (studioTaskType === 'task1' ? 20 : 40) * 60;
      const curNum = (studioPromptIdx % bank.length);

      stage.innerHTML = `
        <div class="grid-2" style="align-items:start;">
          <!-- Editor Pane -->
          <div class="card">
            <div class="card-header">
              <div class="row-wrap">
                <button class="btn btn-sm ${studioTaskType === 'task1' ? 'btn-emerald' : 'btn-ghost'}" id="st-t1">Task 1 (20 Prompts)</button>
                <button class="btn btn-sm ${studioTaskType === 'task2' ? 'btn-emerald' : 'btn-ghost'}" id="st-t2">Task 2 (20 Essays)</button>
              </div>
              <div class="row-wrap">
                <span class="pill pill-emerald" id="w-timer"><i class="fa-solid fa-clock"></i> ${formatMinSec(timerSec)}</span>
                <button class="btn btn-primary btn-sm" id="w-timer-btn"><i class="fa-solid fa-play"></i> Start</button>
              </div>
            </div>

            <!-- 20-Prompt Navigator -->
            <div class="row-wrap" style="margin-bottom:12px;">
              <button class="btn btn-ghost btn-sm" id="st-prev"><i class="fa-solid fa-chevron-left"></i></button>
              <select id="st-prompt-select" class="styled-select" style="flex:1;padding:7px 10px;font-size:0.84rem;font-weight:700;">
                ${bank.map((b, i) => `<option value="${i}" ${i === curNum ? 'selected' : ''}>Prompt ${i + 1}/${bank.length} (${b.tag})</option>`).join('')}
              </select>
              <button class="btn btn-ghost btn-sm" id="st-next"><i class="fa-solid fa-chevron-right"></i></button>
              <button class="btn btn-ghost btn-sm" id="st-shuffle" title="Random prompt"><i class="fa-solid fa-shuffle"></i></button>
            </div>

            <div style="padding:13px 15px;border-radius:12px;background:var(--bg-input);border-left:4px solid #10b981;font-size:0.9rem;font-weight:600;margin-bottom:10px;">
              <span class="pill pill-emerald" style="margin-bottom:6px;">#${curNum + 1} • ${curItem.tag}</span>
              <div>${curItem.prompt}</div>
              ${curItem.outline ? `<details style="margin-top:8px;"><summary style="cursor:pointer;font-size:0.8rem;color:#38bdf8;">Show Band 9 Outline Hint</summary><div style="font-weight:500;font-size:0.82rem;color:var(--text-2);margin-top:4px;">${curItem.outline}</div></details>` : ''}
            </div>

            <textarea id="essay-editor" class="styled-textarea" placeholder="Start writing your IELTS response here... Live Band diagnostics update as you type!"></textarea>

            <div class="row-wrap" style="justify-content:space-between;margin-top:14px;">
              <div class="row-wrap">
                <button class="btn btn-ghost btn-sm" id="w-load-sample"><i class="fa-solid fa-wand-magic-sparkles"></i> Insert Sample</button>
                <button class="btn btn-ghost btn-sm" id="w-reset-editor" style="color:#fb7185;"><i class="fa-solid fa-rotate-left"></i> Reset Editor</button>
              </div>
              <button class="btn btn-emerald" id="w-save-btn"><i class="fa-solid fa-floppy-disk"></i> Save & Claim XP</button>
            </div>
          </div>

          <!-- Real-Time AI-Free Writing Band Diagnostics -->
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title"><i class="fa-solid fa-microscope" style="color:#38bdf8"></i> Live Band Diagnostics</h3>
                <p class="card-subtitle">Real-time client-side analysis (No backend needed)</p>
              </div>
              <span class="pill pill-indigo" id="w-est-band">Est. Band: --</span>
            </div>

            <div class="stack-md">
              <div>
                <div class="range-label-row" style="margin-bottom:6px;">
                  <span>Word Count Target (${targetWords}+ words)</span>
                  <strong id="w-word-count" style="font-family:var(--font-mono);">0 / ${targetWords}</strong>
                </div>
                <div class="meter-bar"><div class="meter-fill" id="w-word-bar" style="width:0%;background:#ef4444;"></div></div>
              </div>

              <div class="grid-3" style="gap:10px;">
                <div class="quest-item" style="flex-direction:column;align-items:flex-start;">
                  <small style="color:var(--text-3);">Sentences</small>
                  <strong id="w-sent-count" style="font-family:var(--font-mono);font-size:1.15rem;">0</strong>
                </div>
                <div class="quest-item" style="flex-direction:column;align-items:flex-start;">
                  <small style="color:var(--text-3);">Lexical Diversity</small>
                  <strong id="w-lex-div" style="font-family:var(--font-mono);font-size:1.15rem;">0%</strong>
                </div>
                <div class="quest-item" style="flex-direction:column;align-items:flex-start;">
                  <small style="color:var(--text-3);">Linking Devices</small>
                  <strong id="w-link-count" style="font-family:var(--font-mono);font-size:1.15rem;">0</strong>
                </div>
              </div>

              <div class="quest-item" style="flex-direction:column;align-items:flex-start;">
                <strong style="font-size:0.84rem;">Detected Academic Cohesive Devices:</strong>
                <div id="w-link-chips" class="row-wrap" style="margin-top:6px;">
                  <span style="font-size:0.8rem;color:var(--text-3);">Try using: However, Furthermore, Consequently, Although, By contrast...</span>
                </div>
              </div>

              <div class="quest-item" style="flex-direction:column;align-items:flex-start;">
                <strong style="font-size:0.84rem;">Overused Weak Words → Band 9 Upgrades:</strong>
                <div id="w-weak-chips" class="row-wrap" style="margin-top:6px;">
                  <span style="font-size:0.8rem;color:var(--text-3);">Clean so far! Avoid repeating "very, good, bad, big, people, thing".</span>
                </div>
              </div>

              <div class="quest-item" style="flex-direction:column;align-items:flex-start;">
                <strong style="font-size:0.84rem;">Smart Coaching Feedback:</strong>
                <ul id="w-feedback-list" style="margin:6px 0 0 18px;font-size:0.84rem;color:var(--text-2);display:grid;gap:4px;">
                  <li>Write at least ${targetWords} words across 4 clear paragraphs (Intro, Body 1, Body 2, Conclusion).</li>
                </ul>
              </div>

              ${App.state.skills.writing.drafts.length ? `
                <div>
                  <strong style="font-size:0.84rem;">Saved Drafts in localStorage (${App.state.skills.writing.drafts.length}):</strong>
                  <div class="stack-md" style="margin-top:6px;max-height:180px;overflow-y:auto;">
                    ${App.state.skills.writing.drafts.map((d, idx) => ({ d, idx })).reverse().slice(0, 5).map(({ d, idx }) => `
                      <div class="quest-item" style="padding:8px 11px;font-size:0.8rem;">
                        <div>
                          <strong>${d.task.toUpperCase()}</strong> • ${d.words}w • Band ${d.band}
                          <div style="font-size:0.72rem;color:var(--text-3);">${d.date}</div>
                        </div>
                        <div class="row-wrap">
                          ${d.text ? `<button class="btn btn-ghost btn-sm load-draft-btn" data-didx="${idx}" style="padding:4px 8px;font-size:0.74rem;">Open</button>` : ''}
                          <button class="btn btn-ghost btn-sm del-draft-btn" data-didx="${idx}" style="padding:4px 8px;font-size:0.74rem;color:#ef4444;"><i class="fa-solid fa-trash"></i></button>
                        </div>
                      </div>`).join('')}
                  </div>
                </div>` : ''}
            </div>
          </div>
        </div>
      `;

      const editor = document.getElementById('essay-editor');
      // Restore auto-saved live draft from localStorage
      try {
        const autoDraft = localStorage.getItem('ielts_studio_live_draft');
        if (autoDraft && !editor.value) editor.value = autoDraft;
      } catch (e) {}

      const analyze = () => {
        const text = editor.value.trim();
        try { localStorage.setItem('ielts_studio_live_draft', editor.value); } catch (e) {}
        const words = text ? text.split(/\s+/).filter(Boolean) : [];
        const wc = words.length;
        const sentences = text ? text.split(/[.!?]+/).filter(s => s.trim().length > 2) : [];
        const sc = sentences.length;
        const avgLen = sc ? (wc / sc) : 0;

        const cleanWords = words.map(w => w.toLowerCase().replace(/[^a-z']/g, '')).filter(w => w.length > 3);
        const uniqueWords = new Set(cleanWords);
        const lexDiv = cleanWords.length ? Math.round((uniqueWords.size / cleanWords.length) * 100) : 0;

        const lower = text.toLowerCase();
        const foundLinkers = window.IELTSData.COHESIVE_DEVICES.filter(dev => lower.includes(dev));

        // Overused Weak Words Detector -> Band 9 Upgrades
        const weakMap = window.IELTSData.WEAK_TO_BAND9_WORDS || {};
        const weakFound = Object.keys(weakMap).filter(wk => new RegExp(`\\b${wk}\\b`, 'i').test(lower));
        const weakBox = document.getElementById('w-weak-chips');
        if (weakBox) {
          weakBox.innerHTML = weakFound.length
            ? weakFound.map(wk => `<span class="pill pill-amber">"${wk}" → ${weakMap[wk]}</span>`).join('')
            : '<span style="font-size:0.8rem;color:#34d399;">✓ Great lexical register — no weak fillers detected!</span>';
        }

        document.getElementById('w-word-count').textContent = `${wc} / ${targetWords}`;
        const pct = Math.min(100, Math.round((wc / targetWords) * 100));
        const bar = document.getElementById('w-word-bar');
        bar.style.width = `${pct}%`;
        bar.style.background = wc >= targetWords ? '#10b981' : wc >= targetWords * 0.6 ? '#f59e0b' : '#ef4444';

        document.getElementById('w-sent-count').textContent = sc;
        document.getElementById('w-lex-div').textContent = `${lexDiv}%`;
        document.getElementById('w-link-count').textContent = foundLinkers.length;

        const chips = document.getElementById('w-link-chips');
        chips.innerHTML = foundLinkers.length
          ? foundLinkers.map(l => `<span class="pill pill-emerald">${l}</span>`).join('')
          : '<span style="font-size:0.8rem;color:var(--text-3);">None yet — add transition words like However, Furthermore, Consequently.</span>';

        // Estimate Band heuristically for feedback
        let est = 5.0;
        if (wc >= targetWords) est += 1.0;
        else if (wc >= targetWords * 0.7) est += 0.5;
        if (lexDiv >= 62 && wc >= 60) est += 0.5;
        if (lexDiv >= 74 && wc >= 100) est += 0.5;
        if (foundLinkers.length >= 3) est += 0.5;
        if (foundLinkers.length >= 5) est += 0.5;
        if (avgLen >= 15 && avgLen <= 26 && sc >= 4) est += 0.5;
        est = Math.min(8.5, Math.max(4.5, est));

        document.getElementById('w-est-band').textContent = wc >= 30 ? `Est. Band: ${est.toFixed(1)}` : 'Est. Band: --';

        const tips = [];
        if (wc < targetWords) tips.push(`Add ${targetWords - wc} more words to avoid a Task Achievement penalty.`);
        else tips.push(`Great length! You exceeded the ${targetWords}-word minimum.`);
        if (foundLinkers.length < 3) tips.push('Include more varied cohesive devices (e.g., Nevertheless, Conversely, Consequently).');
        if (sc >= 3 && avgLen < 12) tips.push('Sentences are quite short—combine ideas using relative clauses (", which") or concession ("Although...").');
        if (lexDiv < 55 && wc > 50) tips.push('Repetitive vocabulary detected—replace common words with precise synonyms.');
        document.getElementById('w-feedback-list').innerHTML = tips.map(t => `<li>${t}</li>`).join('');
        return { wc, est };
      };

      editor.addEventListener('input', analyze);
      analyze();

      stage.querySelectorAll('.load-draft-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = App.state.skills.writing.drafts[parseInt(btn.dataset.didx, 10)];
          if (item && item.text) {
            editor.value = item.text;
            analyze();
            App.showToast('Saved draft loaded into editor!', 'info');
          }
        });
      });

      stage.querySelectorAll('.del-draft-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          App.state.skills.writing.drafts.splice(parseInt(btn.dataset.didx, 10), 1);
          App.saveState();
          renderLiveStudio(stage);
        });
      });

      document.getElementById('st-t1').addEventListener('click', () => { studioTaskType = 'task1'; studioPromptIdx = 0; renderLiveStudio(stage); });
      document.getElementById('st-t2').addEventListener('click', () => { studioTaskType = 'task2'; studioPromptIdx = 0; renderLiveStudio(stage); });
      document.getElementById('st-prev').addEventListener('click', () => { studioPromptIdx = (curNum - 1 + bank.length) % bank.length; renderLiveStudio(stage); });
      document.getElementById('st-next').addEventListener('click', () => { studioPromptIdx = (curNum + 1) % bank.length; renderLiveStudio(stage); });
      document.getElementById('st-prompt-select').addEventListener('change', e => { studioPromptIdx = parseInt(e.target.value, 10); renderLiveStudio(stage); });
      document.getElementById('st-shuffle').addEventListener('click', () => { studioPromptIdx = Math.floor(Math.random() * bank.length); renderLiveStudio(stage); });

      document.getElementById('w-load-sample').addEventListener('click', () => {
        editor.value = window.IELTSData.WRITING_TASK2_TYPES[studioPromptIdx % window.IELTSData.WRITING_TASK2_TYPES.length].sample +
          ' Furthermore, governments must invest proactively in long-term infrastructure so that communities adapt smoothly. Consequently, although transitional challenges exist, the overall trajectory remains overwhelmingly beneficial for future generations.';
        analyze();
      });

      document.getElementById('w-reset-editor').addEventListener('click', () => {
        if (!editor.value.trim() || confirm('Clear your current writing text and reset the timer?')) {
          editor.value = '';
          try { localStorage.removeItem('ielts_studio_live_draft'); } catch (e) {}
          clearInterval(timerId);
          timerOn = false;
          timerSec = (studioTaskType === 'task1' ? 20 : 40) * 60;
          document.getElementById('w-timer').innerHTML = `<i class="fa-solid fa-clock"></i> ${formatMinSec(timerSec)}`;
          document.getElementById('w-timer-btn').innerHTML = '<i class="fa-solid fa-play"></i> Start';
          analyze();
          App.playSound('click');
          App.showToast('Writing editor & timer reset!', 'info');
        }
      });

      const tBtn = document.getElementById('w-timer-btn');
      const tDisp = document.getElementById('w-timer');
      tBtn.addEventListener('click', () => {
        if (timerOn) {
          clearInterval(timerId);
          timerOn = false;
          tBtn.innerHTML = '<i class="fa-solid fa-play"></i> Resume';
        } else {
          timerOn = true;
          tBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
          timerId = App.registerInterval(setInterval(() => {
            if (timerSec > 0) {
              timerSec--;
              tDisp.innerHTML = `<i class="fa-solid fa-clock"></i> ${formatMinSec(timerSec)}`;
            } else {
              clearInterval(timerId);
              App.showToast('Writing time finished! Review & save your essay.', 'warn');
            }
          }, 1000));
        }
      });

      document.getElementById('w-save-btn').addEventListener('click', () => {
        const { wc, est } = analyze();
        if (wc < 40) {
          App.showToast('Write at least 40 words before saving!', 'warn');
          return;
        }
        const sk = App.state.skills.writing;
        sk.essaysSaved++;
        sk.drafts.push({ date: new Date().toLocaleDateString(), task: studioTaskType, words: wc, band: est.toFixed(1), text: editor.value });
        sk.progress = Math.min(100, sk.progress + 25);
        sk.band = Math.max(sk.band, est);

        App.launchConfetti(60);
        App.addXP(wc >= targetWords ? 85 : 35, `Writing Draft Saved (${wc} words)`);
        if (wc >= 150) App.completeQuest('q_write');
        if (wc >= 250) App.unlockBadge('wordsmith_250');
        App.saveState();
        renderLiveStudio(stage);
      });
    }

    function formatMinSec(s) {
      return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    }

    render();
  };

  /* =======================================================
     2. SPEAKING STAGE (Interactive Studio + Voice Recorder)
     ======================================================= */
  App.views.speaking = function (container) {
    let activeTab = 'part2'; // part1 | part2 | part3
    let activeTopicIdx = 0;
    let activeCueIdx = 0;

    // Live Recorder & Speech Recognition state
    let mediaRecorder = null;
    let audioChunks = [];
    let isRecording = false;
    let recordedURL = null;
    let recognition = null;
    let liveTranscript = '';

    function render() {
      App.clearAllTimers();
      stopRecordingInternal();
      App.cleanupView = stopRecordingInternal;

      container.innerHTML = `
        <div class="stack-lg view-fade">
          <!-- Interactive Illustrated Speaking Studio Hero -->
          <section class="speaking-hero-stage">
            <img src="assets/speaking-studio.jpg" alt="Interactive IELTS Speaking Practice Studio" />
            <div class="stage-gradient-scrim"></div>

            <!-- Interactive Glowing Hotspots on the Speaking Studio Illustration -->
            <button class="hotspot-pin" data-sp-tip="Pronunciation (25%): You don't need a British accent! Examiners score word stress, sentence rhythm, and clear intonation." style="left:35%; top:36%;">
              <span class="hotspot-dot" style="background:#38bdf8; color:#38bdf8;"></span>
              <span>Pronunciation</span>
            </button>

            <button class="hotspot-pin" data-sp-tip="Fluency & Coherence (25%): Speak smoothly without long pauses. Self-correction is natural—avoid robotic memorized speeches!" style="left:50%; top:46%;">
              <span class="hotspot-dot" style="background:#f472b6; color:#f472b6;"></span>
              <span>Live Mic Studio</span>
            </button>

            <button class="hotspot-pin" data-sp-tip="Lexical Resource (25%): Use idiomatic expressions naturally (e.g., 'recharge my batteries', 'worth its weight in gold') & paraphrase." style="left:75%; top:45%;">
              <span class="hotspot-dot" style="background:#fbbf24; color:#fbbf24;"></span>
              <span>Band 9 Idioms</span>
            </button>

            <canvas id="speak-hero-wave" class="speaking-wave-overlay"></canvas>
          </section>

          <!-- Part Switcher Tabs -->
          <div class="tab-bar">
            <button class="tab-btn ${activeTab === 'part1' ? 'active' : ''}" data-stab="part1">
              <i class="fa-solid fa-comments"></i> Part 1: Intro Interview (4–5 min)
            </button>
            <button class="tab-btn ${activeTab === 'part2' ? 'active' : ''}" data-stab="part2">
              <i class="fa-solid fa-id-card"></i> Part 2: Cue Card + Voice Recorder
            </button>
            <button class="tab-btn ${activeTab === 'part3' ? 'active' : ''}" data-stab="part3">
              <i class="fa-solid fa-brain"></i> Part 3: Abstract Discussion
            </button>
          </div>

          <div id="speaking-stage-body"></div>
        </div>
      `;

      App.startWaveCanvas(document.getElementById('speak-hero-wave'), () => isRecording || App.speechState.playing, '#ec4899');

      container.querySelectorAll('[data-sp-tip]').forEach(pin => {
        pin.addEventListener('click', () => {
          App.playSound('click');
          App.showToast(pin.dataset.spTip, 'info');
        });
      });

      container.querySelectorAll('[data-stab]').forEach(btn => {
        btn.addEventListener('click', () => { activeTab = btn.dataset.stab; render(); });
      });

      const body = document.getElementById('speaking-stage-body');
      if (activeTab === 'part1') renderPart1(body);
      else if (activeTab === 'part3') renderPart3(body);
      else renderPart2(body);
    }

    function renderPart1(body) {
      const topics = window.IELTSData.SPEAKING_PART1;
      const cur = topics[activeTopicIdx % topics.length];
      body.innerHTML = `
        <div class="stack-md">
          <div class="card" style="padding:14px;">
            <div class="row-wrap" style="margin-bottom:10px;">
              <button class="btn btn-ghost btn-sm" id="p1-prev"><i class="fa-solid fa-chevron-left"></i> Prev</button>
              <select id="p1-select" class="styled-select" style="flex:1;min-width:200px;padding:8px 12px;font-weight:700;">
                ${topics.map((t, i) => `<option value="${i}" ${i === activeTopicIdx ? 'selected' : ''}>Topic ${i + 1}/${topics.length}: ${t.topic}</option>`).join('')}
              </select>
              <button class="btn btn-rose btn-sm" id="p1-next">Next <i class="fa-solid fa-chevron-right"></i></button>
            </div>
            <div class="row-wrap" style="gap:6px;">
              ${topics.map((t, i) => `<button class="btn btn-sm ${i === activeTopicIdx ? 'btn-rose' : 'btn-ghost'}" data-top="${i}" style="padding:4px 9px;font-size:0.76rem;">${i + 1}. ${t.topic.split('&')[0].trim()}</button>`).join('')}
            </div>
          </div>
          <div class="grid-2">
            ${cur.questions.map((item, idx) => `
              <div class="card">
                <div class="row-wrap" style="justify-content:space-between;margin-bottom:10px;">
                  <span class="pill pill-rose">Examiner Q${idx + 1}</span>
                  <button class="btn btn-ghost btn-sm speak-q-btn" data-qtext="${item.q.replace(/"/g, '&quot;')}"><i class="fa-solid fa-volume-high"></i> Hear Examiner</button>
                </div>
                <h3 style="font-size:1.04rem;font-weight:800;margin-bottom:12px;">"${item.q}"</h3>
                <details class="quest-item" style="display:block;cursor:pointer;">
                  <summary style="font-weight:700;color:#34d399;">View Band 8.5 Model Answer & Idioms</summary>
                  <p style="margin-top:10px;font-size:0.9rem;line-height:1.7;">${item.model}</p>
                  <div class="row-wrap" style="margin-top:10px;">
                    ${item.idioms.map(id => `<span class="pill pill-amber">${id}</span>`).join('')}
                  </div>
                </details>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      document.getElementById('p1-select').addEventListener('change', e => { activeTopicIdx = parseInt(e.target.value, 10); renderPart1(body); });
      document.getElementById('p1-prev').addEventListener('click', () => { activeTopicIdx = (activeTopicIdx - 1 + topics.length) % topics.length; renderPart1(body); });
      document.getElementById('p1-next').addEventListener('click', () => { activeTopicIdx = (activeTopicIdx + 1) % topics.length; renderPart1(body); });
      body.querySelectorAll('[data-top]').forEach(btn => {
        btn.addEventListener('click', () => { activeTopicIdx = parseInt(btn.dataset.top, 10); renderPart1(body); });
      });
      body.querySelectorAll('.speak-q-btn').forEach(btn => {
        btn.addEventListener('click', () => App.speakText(btn.dataset.qtext, 0.98, 'en-GB'));
      });
    }

    function renderPart2(body) {
      const cards = window.IELTSData.SPEAKING_CUE_CARDS;
      const card = cards[activeCueIdx];

      body.innerHTML = `
        <div class="grid-2" style="align-items:start;">
          <!-- Left: Official Cue Card + Prep Scratchpad -->
          <div class="stack-md">
            <div class="cue-card-box">
              <div class="row-wrap" style="justify-content:space-between;margin-bottom:10px;">
                <span class="pill pill-rose">Cue Card ${activeCueIdx + 1} / ${cards.length}</span>
                <div class="row-wrap">
                  <button class="btn btn-ghost btn-sm" id="cc-prev"><i class="fa-solid fa-chevron-left"></i></button>
                  <button class="btn btn-ghost btn-sm" id="cc-hear"><i class="fa-solid fa-volume-high"></i> Hear</button>
                  <button class="btn btn-ghost btn-sm" id="cc-next"><i class="fa-solid fa-chevron-right"></i></button>
                  <button class="btn btn-ghost btn-sm" id="cc-rand" title="Random cue card"><i class="fa-solid fa-shuffle"></i></button>
                </div>
              </div>
              <select id="cc-select" class="styled-select" style="margin-bottom:12px;padding:7px 10px;font-size:0.82rem;font-weight:700;">
                ${cards.map((c, i) => `<option value="${i}" ${i === activeCueIdx ? 'selected' : ''}>Card ${i + 1}: ${c.title}</option>`).join('')}
              </select>
              <h3 style="font-family:var(--font-display);font-size:1.22rem;font-weight:800;">${card.title}</h3>
              <p style="font-size:0.86rem;color:var(--text-3);margin-top:6px;">You should say:</p>
              <ul>${card.bullets.map(b => `<li style="font-size:0.92rem;font-weight:600;">${b}</li>`).join('')}</ul>
            </div>

            <div class="card">
              <div class="card-header" style="margin-bottom:10px;">
                <h4 class="card-title" style="font-size:0.96rem;"><i class="fa-solid fa-note-sticky" style="color:#fbbf24"></i> 1-Minute Prep Scratchpad</h4>
                <button class="btn btn-ghost btn-sm" id="btn-fill-notes">Show Sample Notes</button>
              </div>
              <textarea id="prep-notes" class="styled-textarea" style="min-height:115px;" placeholder="Jot down quick bullet keywords during your 1-minute preparation..."></textarea>
              <details style="margin-top:12px;">
                <summary style="cursor:pointer;font-weight:700;color:#34d399;font-size:0.88rem;">Reveal Band 9.0 Sample Talk</summary>
                <p style="margin-top:8px;font-size:0.88rem;line-height:1.72;color:var(--text-2);">${card.model}</p>
              </details>
            </div>
          </div>

          <!-- Right: Live Timers + Browser Voice Recorder + Filler Word Detector -->
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title"><i class="fa-solid fa-microphone" style="color:#ec4899"></i> Speaking Simulator & Recorder</h3>
                <p class="card-subtitle">Record yourself, replay, & detect filler words ("um", "uh", "like")</p>
              </div>
            </div>

            <div class="row-wrap" style="justify-content:space-between;margin-bottom:14px;">
              <div class="timer-display" id="sp-timer">01:00</div>
              <div class="row-wrap">
                <button class="btn btn-ghost btn-sm" id="btn-prep-timer"><i class="fa-solid fa-hourglass-start"></i> 1m Prep</button>
                <button class="btn btn-primary btn-sm" id="btn-speak-timer"><i class="fa-solid fa-stopwatch"></i> 2m Speak</button>
              </div>
            </div>

            <div class="row-wrap" style="margin-bottom:14px;">
              <button class="btn btn-rose" id="btn-rec-toggle"><i class="fa-solid fa-circle-dot"></i> Start Voice Recording</button>
              <button class="btn btn-emerald" id="btn-complete-speak"><i class="fa-solid fa-check"></i> Complete (+60 XP)</button>
              <button class="btn btn-ghost btn-sm" id="btn-reset-speak"><i class="fa-solid fa-rotate-left"></i> Reset</button>
            </div>

            <div id="rec-playback-wrap" style="margin-bottom:14px;"></div>

            <div class="quest-item" style="flex-direction:column;align-items:flex-start;">
              <div class="row-wrap" style="justify-content:space-between;width:100%;">
                <strong style="font-size:0.85rem;"><i class="fa-solid fa-waveform-lines"></i> Live Speech-to-Text & Filler Check</strong>
                <span class="pill pill-amber" id="filler-count-pill">Fillers: 0</span>
              </div>
              <div id="live-stt-box" style="margin-top:8px;font-size:0.86rem;color:var(--text-2);min-height:64px;width:100%;">
                Click "Start Voice Recording" and speak into your microphone to see live transcription (works best in Chrome/Edge) and audio playback.
              </div>
            </div>
            <div class="bn-note">নিজের ভয়েস রেকর্ড করে নিজে শুনুন—এটি IELTS Speaking-এ Band 6 থেকে 7.5+ এ যাওয়ার সবচেয়ে দ্রুত উপায়!</div>
          </div>
        </div>
      `;

      document.getElementById('cc-prev').addEventListener('click', () => { activeCueIdx = (activeCueIdx - 1 + cards.length) % cards.length; renderPart2(body); });
      document.getElementById('cc-next').addEventListener('click', () => { activeCueIdx = (activeCueIdx + 1) % cards.length; renderPart2(body); });
      document.getElementById('cc-rand').addEventListener('click', () => { activeCueIdx = Math.floor(Math.random() * cards.length); renderPart2(body); });
      document.getElementById('cc-select').addEventListener('change', e => { activeCueIdx = parseInt(e.target.value, 10); renderPart2(body); });
      document.getElementById('cc-hear').addEventListener('click', () => {
        App.speakText(`${card.title}. You should say: ${card.bullets.join('. ')}`, 0.96, 'en-GB');
      });
      document.getElementById('btn-fill-notes').addEventListener('click', () => {
        document.getElementById('prep-notes').value = card.notes;
      });

      const spTimerEl = document.getElementById('sp-timer');
      const startCountdown = (secs, label) => {
        App.clearAllTimers();
        let rem = secs;
        spTimerEl.textContent = formatSec(rem);
        App.showToast(`${label} timer started!`, 'info');
        App.registerInterval(setInterval(() => {
          rem--;
          spTimerEl.textContent = formatSec(Math.max(0, rem));
          if (rem <= 0) {
            App.clearAllTimers();
            App.playSound('badge');
            App.showToast(`${label} finished!`, 'success');
          }
        }, 1000));
      };

      document.getElementById('btn-prep-timer').addEventListener('click', () => startCountdown(60, '1-Minute Prep'));
      document.getElementById('btn-speak-timer').addEventListener('click', () => startCountdown(120, '2-Minute Speaking'));

      document.getElementById('btn-reset-speak').addEventListener('click', () => {
        App.clearAllTimers();
        stopRecordingInternal();
        recordedURL = null;
        liveTranscript = '';
        const notesEl = document.getElementById('prep-notes');
        if (notesEl) notesEl.value = '';
        spTimerEl.textContent = '01:00';
        const pb = document.getElementById('rec-playback-wrap');
        if (pb) pb.innerHTML = '';
        const stt = document.getElementById('live-stt-box');
        if (stt) stt.textContent = 'Reset complete — click "Start Voice Recording" whenever you are ready!';
        const fp = document.getElementById('filler-count-pill');
        if (fp) fp.textContent = 'Fillers: 0';
        App.playSound('click');
        App.showToast('Speaking timer, notes & recording reset!', 'info');
      });

      // Real Browser Voice Recorder + Speech Recognition
      const recBtn = document.getElementById('btn-rec-toggle');
      recBtn.addEventListener('click', async () => {
        if (isRecording) {
          stopRecordingInternal();
          recBtn.innerHTML = '<i class="fa-solid fa-circle-dot"></i> Start Voice Recording';
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          audioChunks = [];
          liveTranscript = '';
          mediaRecorder = new MediaRecorder(stream);
          mediaRecorder.ondataavailable = e => { if (e.data.size > 0) audioChunks.push(e.data); };
          mediaRecorder.onstop = () => {
            stream.getTracks().forEach(t => t.stop());
            const blob = new Blob(audioChunks, { type: 'audio/webm' });
            if (recordedURL) URL.revokeObjectURL(recordedURL);
            recordedURL = URL.createObjectURL(blob);
            const wrap = document.getElementById('rec-playback-wrap');
            if (wrap) {
              wrap.innerHTML = `
                <div class="quest-item" style="flex-direction:column;align-items:stretch;">
                  <strong style="font-size:0.84rem;color:#34d399;"><i class="fa-solid fa-headphones"></i> Your Recording Playback:</strong>
                  <audio controls src="${recordedURL}" style="width:100%;margin-top:8px;"></audio>
                </div>`;
            }
          };
          mediaRecorder.start();
          isRecording = true;
          recBtn.innerHTML = '<span class="rec-dot"></span> Stop Recording';

          // Optional Speech-to-Text for filler-word analysis
          const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
          if (SR) {
            recognition = new SR();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.lang = 'en-US';
            recognition.onresult = (ev) => {
              let full = '';
              for (let i = 0; i < ev.results.length; i++) full += ev.results[i][0].transcript + ' ';
              liveTranscript = full.trim();
              const box = document.getElementById('live-stt-box');
              if (box) box.textContent = liveTranscript || 'Listening...';
              const fillers = (liveTranscript.toLowerCase().match(/\b(um|uh|like|basically|actually|you know)\b/g) || []).length;
              const pill = document.getElementById('filler-count-pill');
              if (pill) pill.textContent = `Fillers: ${fillers}`;
            };
            try { recognition.start(); } catch (e) { /* ignore */ }
          }
        } catch (err) {
          App.showToast('Microphone access denied or unavailable—you can still use the 1m/2m timers & Cue Card!', 'warn');
        }
      });

      document.getElementById('btn-complete-speak').addEventListener('click', () => {
        stopRecordingInternal();
        const sk = App.state.skills.speaking;
        sk.sessionsDone++;
        sk.progress = Math.min(100, sk.progress + 25);
        sk.band = Math.min(8.5, Math.max(sk.band, 6.5 + Math.min(2, sk.sessionsDone * 0.5)));
        App.launchConfetti(60);
        App.addXP(60, 'Speaking Part 2 Session Complete');
        App.completeQuest('q_speak');
        App.unlockBadge('silver_tongue');
        App.saveState();
      });
    }

    function stopRecordingInternal() {
      isRecording = false;
      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        try { mediaRecorder.stop(); } catch (e) {}
      }
      if (recognition) {
        try { recognition.stop(); } catch (e) {}
        recognition = null;
      }
    }

    function renderPart3(body) {
      body.innerHTML = `
        <div class="stack-md">
          ${window.IELTSData.SPEAKING_PART3.map((item, i) => `
            <div class="card">
              <div class="row-wrap" style="justify-content:space-between;margin-bottom:8px;">
                <span class="pill pill-indigo">${item.theme}</span>
                <span class="pill pill-emerald">${item.framework}</span>
              </div>
              <h3 style="font-size:1.06rem;font-weight:800;margin-bottom:10px;">Q${i + 1}: ${item.q}</h3>
              <div class="row-wrap" style="margin-bottom:10px;">
                <button class="btn btn-ghost btn-sm p3-hear" data-txt="${item.q.replace(/"/g, '&quot;')}"><i class="fa-solid fa-volume-high"></i> Listen to Examiner</button>
              </div>
              <details class="quest-item" style="display:block;cursor:pointer;">
                <summary style="font-weight:700;color:#38bdf8;">Show Band 9.0 Structured Answer</summary>
                <p style="margin-top:10px;font-size:0.9rem;line-height:1.78;">${item.model}</p>
              </details>
            </div>
          `).join('')}
        </div>
      `;
      body.querySelectorAll('.p3-hear').forEach(btn => {
        btn.addEventListener('click', () => App.speakText(btn.dataset.txt, 0.98, 'en-GB'));
      });
    }

    function formatSec(s) {
      return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    }

    render();
  };
})(window.IELTSApp);
