/* =========================================================
   IELTS Mastery Quest — Dashboard (Interactive World) & Study Roadmap
   ========================================================= */
window.IELTSApp = window.IELTSApp || {};
window.IELTSApp.views = window.IELTSApp.views || {};

(function (App) {
  /* ---------------- DASHBOARD VIEW ---------------- */
  App.views.dashboard = function (container) {
    const st = App.state;
    const s = st.skills;
    const overall = App.getOverallBand();
    const bp = window.IELTSData.EXAM_BLUEPRINT[st.track];

    container.innerHTML = `
      <div class="stack-lg view-fade">
        <!-- Interactive Illustrated IELTS Mastery World -->
        <section class="interactive-stage" aria-label="Interactive IELTS World Map">
          <img class="stage-img" src="assets/ielts-world-map.jpg" alt="Interactive 3D IELTS Mastery World with Listening, Reading, Writing, and Speaking Hubs" />
          <div class="stage-gradient-scrim"></div>

          <!-- Interactive Pulsing Hotspots aligned to the 4 architectural zones -->
          <button class="hotspot-pin" data-go="listening" style="left:35%; top:31%;">
            <span class="hotspot-dot" style="background:#22d3ee; color:#22d3ee;"></span>
            <span>Listening Dome</span>
            <div class="hotspot-tooltip">
              <strong><i class="fa-solid fa-headphones"></i> Listening Lab (Parts 1–4)</strong>
              <small>Audio TTS Simulator, Interactive Campus Map & Distractor training. Progress: ${s.listening.progress}%</small>
            </div>
          </button>

          <button class="hotspot-pin" data-go="reading" style="left:65%; top:31%;">
            <span class="hotspot-dot" style="background:#fbbf24; color:#fbbf24;"></span>
            <span>Reading Pavilion</span>
            <div class="hotspot-tooltip">
              <strong><i class="fa-solid fa-book-open-reader"></i> Reading Arena</strong>
              <small>Split-pane passages, live Highlighter, Evidence Finder & 14 Q-Types. Progress: ${s.reading.progress}%</small>
            </div>
          </button>

          <button class="hotspot-pin" data-go="writing" style="left:35%; top:64%;">
            <span class="hotspot-dot" style="background:#34d399; color:#34d399;"></span>
            <span>Writing Observatory</span>
            <div class="hotspot-tooltip">
              <strong><i class="fa-solid fa-pen-nib"></i> Writing Studio</strong>
              <small>Interactive SVG Charts, Band 9 Models & Live Essay Band Analyzer. Progress: ${s.writing.progress}%</small>
            </div>
          </button>

          <button class="hotspot-pin" data-go="speaking" style="left:65%; top:64%;">
            <span class="hotspot-dot" style="background:#f472b6; color:#f472b6;"></span>
            <span>Speaking Stage</span>
            <div class="hotspot-tooltip">
              <strong><i class="fa-solid fa-microphone-lines"></i> Speaking Coach</strong>
              <small>Cue Cards, 1m/2m Timers, Live Voice Recorder & Speech-to-Text! Progress: ${s.speaking.progress}%</small>
            </div>
          </button>

          <button class="hotspot-pin" data-go="mock" style="left:50%; top:48%;">
            <span class="hotspot-dot" style="background:#818cf8; color:#818cf8;"></span>
            <span>Mock Arena</span>
            <div class="hotspot-tooltip">
              <strong><i class="fa-solid fa-crown"></i> Full IELTS Mock Test</strong>
              <small>Timed 4-Skill Simulation with Visual Band Score Certificate.</small>
            </div>
          </button>

          <div class="stage-hero-overlay">
            <div>
              <div class="hero-kicker"><i class="fa-solid fa-wand-magic-sparkles"></i> Click any Island Landmark to Practice</div>
              <h2 class="hero-headline">Master IELTS to Band ${st.targetBand.toFixed(1)}+</h2>
              <p class="hero-sub">Interactive audio, visual maps, live writing analyzer, voice recorder, flashcards & gamified quests—all in your browser.</p>
            </div>
            <div class="row-wrap">
              <button class="btn btn-primary" data-go="vault"><i class="fa-solid fa-book-bookmark"></i> Band 9 Study Vault</button>
              <button class="btn btn-cyan" data-go="mock"><i class="fa-solid fa-stopwatch-20"></i> Start Mock Exam</button>
              <button class="btn btn-ghost" style="color:#fff;border-color:rgba(255,255,255,0.3);" data-go="roadmap"><i class="fa-solid fa-route"></i> Roadmap</button>
            </div>
          </div>
        </section>

        <!-- 4 Core Skill Interactive Progress Rings -->
        <section class="grid-4">
          ${renderSkillCard('listening', 'Listening Lab', '20 Audio Sets + Map', s.listening.progress, s.listening.band, '#22d3ee', 'fa-headphones')}
          ${renderSkillCard('reading', 'Reading Arena', '20 Full Passages', s.reading.progress, s.reading.band, '#fbbf24', 'fa-book-open-reader')}
          ${renderSkillCard('writing', 'Writing Studio', '40 Tasks + Analyzer', s.writing.progress, s.writing.band, '#34d399', 'fa-pen-nib')}
          ${renderSkillCard('speaking', 'Speaking Stage', '60 Topics & Cards', s.speaking.progress, s.speaking.band, '#f472b6', 'fa-microphone-lines')}
        </section>

        <!-- Exam Countdown + Study Vault + Mistake Bank Strip (localStorage synced) -->
        <section class="grid-3">
          <div class="card card-hover" data-go="vault" style="cursor:pointer;">
            <div class="row-wrap" style="justify-content:space-between;">
              <div>
                <span class="pill pill-amber"><i class="fa-solid fa-book-bookmark"></i> Band 9 Study Vault</span>
                <div style="font-weight:800;font-size:1.02rem;margin-top:6px;">All 14 Reading Types & 12 Idea Bank</div>
                <div style="font-size:0.8rem;color:var(--text-3);margin-top:2px;">Rubrics, Spelling Traps, Idioms & Cheat Sheets</div>
              </div>
              <i class="fa-solid fa-arrow-right" style="color:#fbbf24;"></i>
            </div>
          </div>

          <div class="card card-hover" data-go="vault" style="cursor:pointer;">
            <div class="row-wrap" style="justify-content:space-between;">
              <div>
                <span class="pill pill-rose"><i class="fa-solid fa-triangle-exclamation"></i> Mistake Review Bank</span>
                <div style="font-weight:800;font-size:1.02rem;margin-top:6px;">${(st.mistakes || []).length} Unresolved Items</div>
                <div style="font-size:0.8rem;color:var(--text-3);margin-top:2px;">Auto-saved from quizzes & spelling drills</div>
              </div>
              <i class="fa-solid fa-shield-heart" style="color:#f472b6;font-size:1.25rem;"></i>
            </div>
          </div>

          <div class="card">
            <div class="row-wrap" style="justify-content:space-between;align-items:center;">
              <div>
                <span class="pill pill-sky"><i class="fa-solid fa-calendar-days"></i> Exam Countdown</span>
                <div id="dash-countdown-text" style="font-weight:800;font-size:1.02rem;margin-top:6px;">${renderCountdownText(st.examDate)}</div>
                <div style="font-size:0.78rem;color:var(--text-3);">Logged Study Time: ${st.studyMinutes || 0} min</div>
              </div>
              <input type="date" id="dash-exam-date" class="styled-input" style="width:auto;padding:6px 8px;font-size:0.78rem;" value="${st.examDate || ''}" title="Set your IELTS exam date">
            </div>
          </div>
        </section>

        <!-- Graphical Analytics: Radar Chart + Weekly XP + Daily Quests -->
        <section class="grid-3">
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title"><i class="fa-solid fa-chart-pie" style="color:#818cf8"></i> Skill Balance Radar</h3>
                <p class="card-subtitle">Estimated Overall: <strong style="color:#38bdf8">Band ${overall.toFixed(1)}</strong></p>
              </div>
              <button class="btn btn-ghost btn-sm" id="open-descriptors-btn">Band 5–9 Guide</button>
            </div>
            <div class="radar-box">
              ${App.buildRadarSVG([s.listening.band, s.reading.band, s.writing.band, s.speaking.band])}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title"><i class="fa-solid fa-chart-column" style="color:#34d399"></i> Weekly Study XP</h3>
                <p class="card-subtitle">Stay consistent to keep your ${st.streak}-day streak!</p>
              </div>
            </div>
            ${App.buildWeeklyBarSVG(st.weeklyXP)}
            <div class="bn-note">প্রতিদিন অন্তত ২০–৩০ মিনিট প্র্যাকটিস করলে আপনার স্ট্রিক ও লেভেল দ্রুত বাড়বে!</div>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title"><i class="fa-solid fa-fire" style="color:#fb923c"></i> Daily Quests</h3>
                <p class="card-subtitle">${st.completedQuests.length}/${window.IELTSData.DAILY_QUESTS.length} completed today</p>
              </div>
            </div>
            <div class="stack-md">
              ${window.IELTSData.DAILY_QUESTS.map(q => {
                const done = st.completedQuests.includes(q.id);
                return `
                  <div class="quest-item ${done ? 'done' : ''}">
                    <div>
                      <div style="font-weight:700;font-size:0.86rem;">${done ? '<i class="fa-solid fa-circle-check" style="color:#10b981"></i> ' : ''}${q.label}</div>
                      <div class="bn-inline" style="font-size:0.78rem;color:var(--text-3);">${q.bn}</div>
                    </div>
                    ${done
                      ? '<span class="pill pill-emerald">Done</span>'
                      : `<button class="btn btn-ghost btn-sm" data-go="${q.view}">+${q.xp} XP</button>`}
                  </div>`;
              }).join('')}
            </div>
          </div>
        </section>

        <!-- Interactive Band Score Calculator & Raw-to-Band Converter -->
        <section class="grid-2">
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title"><i class="fa-solid fa-calculator" style="color:#22d3ee"></i> Interactive Band Score Calculator</h3>
                <p class="card-subtitle">Uses official IELTS .25 → .5 and .75 → next whole band rounding</p>
              </div>
              <button class="btn btn-ghost btn-sm" id="btn-reset-calc"><i class="fa-solid fa-rotate-left"></i> Reset</button>
            </div>
            <div class="stack-md">
              <div class="range-row">
                <div class="range-label-row"><span>Listening Band</span><span id="calc-l-val" class="pill pill-sky">${s.listening.band.toFixed(1)}</span></div>
                <input type="range" class="styled-range" id="calc-l" min="4" max="9" step="0.5" value="${s.listening.band}">
              </div>
              <div class="range-row">
                <div class="range-label-row"><span>Reading Band</span><span id="calc-r-val" class="pill pill-amber">${s.reading.band.toFixed(1)}</span></div>
                <input type="range" class="styled-range" id="calc-r" min="4" max="9" step="0.5" value="${s.reading.band}">
              </div>
              <div class="range-row">
                <div class="range-label-row"><span>Writing Band</span><span id="calc-w-val" class="pill pill-emerald">${s.writing.band.toFixed(1)}</span></div>
                <input type="range" class="styled-range" id="calc-w" min="4" max="9" step="0.5" value="${s.writing.band}">
              </div>
              <div class="range-row">
                <div class="range-label-row"><span>Speaking Band</span><span id="calc-s-val" class="pill pill-rose">${s.speaking.band.toFixed(1)}</span></div>
                <input type="range" class="styled-range" id="calc-s" min="4" max="9" step="0.5" value="${s.speaking.band}">
              </div>
              <div class="overall-band-display">
                <div style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-3);font-weight:700;">Calculated Overall IELTS Band</div>
                <div id="calc-overall" class="big-band-num">${overall.toFixed(1)}</div>
                <div id="calc-label" style="font-size:0.86rem;color:var(--text-2);margin-top:4px;">Very Good User</div>
              </div>
              <div class="row-wrap" style="justify-content:space-between;">
                <label style="font-size:0.84rem;font-weight:700;">Raw Score Converter (0–40):
                  <input type="number" id="raw-score-input" min="0" max="40" value="32" class="styled-input" style="width:78px;display:inline-block;margin-left:6px;padding:6px 10px;">
                </label>
                <div id="raw-score-result" class="pill pill-indigo">L: 7.5 • R(Ac): 7.0 • R(GT): 6.5</div>
              </div>
            </div>
          </div>

          <!-- Academic vs General Training Complete Blueprint -->
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title"><i class="fa-solid fa-graduation-cap" style="color:#f59e0b"></i> ${bp.title} Blueprint</h3>
                <p class="card-subtitle">${bp.purpose}</p>
              </div>
              <span class="pill pill-indigo">${st.track === 'academic' ? 'Academic Mode' : 'General Mode'}</span>
            </div>
            <div class="bn-note" style="margin-top:0;margin-bottom:14px;">${bp.bn}</div>
            <div class="stack-md">
              ${bp.sections.map(sec => `
                <div class="quest-item">
                  <div>
                    <div style="font-weight:800;font-size:0.92rem;">${sec.skill} <span class="pill" style="margin-left:6px;">${sec.time}</span></div>
                    <div style="font-size:0.82rem;color:var(--text-3);margin-top:3px;">${sec.qs} — ${sec.desc}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      </div>
    `;

    // Wire navigation buttons & hotspots
    container.querySelectorAll('[data-go]').forEach(el => {
      el.addEventListener('click', () => App.navigate(el.dataset.go));
    });

    // Exam Date Countdown Picker (localStorage)
    const dashDate = document.getElementById('dash-exam-date');
    if (dashDate) {
      dashDate.addEventListener('change', e => {
        App.state.examDate = e.target.value;
        App.saveState();
        const txt = document.getElementById('dash-countdown-text');
        if (txt) txt.textContent = renderCountdownText(App.state.examDate);
        App.showToast('Exam countdown updated!', 'success');
      });
    }

    // Band Descriptors Modal
    const descBtn = document.getElementById('open-descriptors-btn');
    if (descBtn) {
      descBtn.addEventListener('click', () => {
        const html = `<div class="stack-md">${window.IELTSData.BAND_DESCRIPTORS.map(d => `
          <div class="quest-item" style="border-left:4px solid ${d.color};">
            <div>
              <strong style="color:${d.color};font-size:1rem;">Band ${d.band} — ${d.label}</strong>
              <p style="font-size:0.88rem;color:var(--text-2);margin-top:4px;">${d.desc}</p>
            </div>
          </div>`).join('')}</div>`;
        App.openModal('Official IELTS Band Score Descriptors (5.0 – 9.0)', html);
      });
    }

    // Interactive Band Calculator Sliders
    const updateCalc = () => {
      const l = parseFloat(document.getElementById('calc-l').value);
      const r = parseFloat(document.getElementById('calc-r').value);
      const w = parseFloat(document.getElementById('calc-w').value);
      const sp = parseFloat(document.getElementById('calc-s').value);
      document.getElementById('calc-l-val').textContent = l.toFixed(1);
      document.getElementById('calc-r-val').textContent = r.toFixed(1);
      document.getElementById('calc-w-val').textContent = w.toFixed(1);
      document.getElementById('calc-s-val').textContent = sp.toFixed(1);
      const avg = (l + r + w + sp) / 4;
      const band = App.roundIELTSBand(avg);
      document.getElementById('calc-overall').textContent = band.toFixed(1);
      const label = band >= 8.5 ? 'Expert / Near-Native User' : band >= 7.5 ? 'Very Good User (Top Universities!)' : band >= 6.5 ? 'Good / Competent User' : 'Modest User — Keep Practicing!';
      document.getElementById('calc-label').textContent = `${label} (Exact avg: ${avg.toFixed(2)})`;
    };
    ['calc-l', 'calc-r', 'calc-w', 'calc-s'].forEach(id => {
      document.getElementById(id).addEventListener('input', updateCalc);
    });
    document.getElementById('btn-reset-calc').addEventListener('click', () => {
      ['calc-l', 'calc-r', 'calc-w', 'calc-s'].forEach(id => { document.getElementById(id).value = 6.0; });
      document.getElementById('raw-score-input').value = 30;
      updateCalc();
      updateRaw();
      App.playSound('click');
      App.showToast('Band Calculator reset to 6.0!', 'info');
    });
    updateCalc();

    // Raw Score Converter
    const rawInp = document.getElementById('raw-score-input');
    const rawOut = document.getElementById('raw-score-result');
    const updateRaw = () => {
      const val = Math.max(0, Math.min(40, parseInt(rawInp.value || 0, 10)));
      rawOut.textContent = `L: ${App.rawToBand(val, 'listening').toFixed(1)} • R(Ac): ${App.rawToBand(val, 'readingAc').toFixed(1)} • R(GT): ${App.rawToBand(val, 'readingGt').toFixed(1)}`;
    };
    rawInp.addEventListener('input', updateRaw);
    updateRaw();
  };

  function renderCountdownText(dateStr) {
    if (!dateStr) return 'Set your target exam date →';
    const diff = Math.ceil((new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return 'Exam date passed — set new date!';
    if (diff === 0) return 'EXAM DAY IS TODAY! Good luck!';
    return `${diff} Day${diff === 1 ? '' : 's'} Remaining`;
  }

  function renderSkillCard(view, title, sub, pct, band, color, icon) {
    return `
      <div class="skill-card" data-go="${view}" role="button" tabindex="0">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <div style="font-size:0.75rem;font-weight:700;color:${color};text-transform:uppercase;letter-spacing:0.06em;">
              <i class="fa-solid ${icon}"></i> Band ${band.toFixed(1)}
            </div>
            <div style="font-family:var(--font-display);font-weight:800;font-size:1.06rem;margin-top:3px;">${title}</div>
            <div style="font-size:0.78rem;color:var(--text-3);margin-top:2px;">${sub}</div>
          </div>
          ${App.buildRingSVG(pct, color, `${pct}%`)}
        </div>
      </div>`;
  }

  /* ---------------- STUDY ROADMAP VIEW ---------------- */
  App.views.roadmap = function (container) {
    let activePlan = '30';

    function render() {
      const phases = window.IELTSData.ROADMAPS[activePlan];
      const allTasks = phases.flatMap(p => p.tasks);
      const doneCount = allTasks.filter(t => App.state.completedRoadmap.includes(t.id)).length;
      const pct = Math.round((doneCount / allTasks.length) * 100);

      container.innerHTML = `
        <div class="stack-lg view-fade">
          <div class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title"><i class="fa-solid fa-route" style="color:#22d3ee"></i> Interactive IELTS Mastery Roadmap</h2>
                <p class="card-subtitle">Check off milestones as you study to earn +25 XP each and track exam readiness</p>
              </div>
              <div class="row-wrap">
                <button class="btn ${activePlan === '30' ? 'btn-primary' : 'btn-ghost'} btn-sm" data-plan="30">30-Day Intensive</button>
                <button class="btn ${activePlan === '60' ? 'btn-primary' : 'btn-ghost'} btn-sm" data-plan="60">60-Day Deep Mastery</button>
                <button class="btn btn-ghost btn-sm" id="btn-reset-roadmap" style="color:#fb7185;"><i class="fa-solid fa-rotate-left"></i> Reset Plan</button>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:20px;padding:14px;border-radius:14px;background:var(--bg-input);border:1px solid var(--border-subtle);">
              ${App.buildRingSVG(pct, '#10b981', `${pct}%`)}
              <div style="flex:1;min-width:200px;">
                <div style="font-weight:800;font-size:1rem;">${doneCount} of ${allTasks.length} Milestones Completed</div>
                <div class="bn-note" style="margin-top:6px;">প্রতিটি ধাপ শেষ করে টিক দিন এবং সরাসরি সেই মডিউলে প্র্যাকটিস শুরু করুন।</div>
              </div>
            </div>

            <div style="padding-left:14px;">
              ${phases.map(ph => {
                const phDone = ph.tasks.every(t => App.state.completedRoadmap.includes(t.id));
                return `
                  <div class="roadmap-node ${phDone ? 'completed' : ''}">
                    <div class="roadmap-dot">${phDone ? '<i class="fa-solid fa-check"></i>' : ''}</div>
                    <div class="card" style="padding:16px;">
                      <div class="row-wrap" style="justify-content:space-between;margin-bottom:10px;">
                        <div>
                          <span class="pill pill-sky">${ph.phase}</span>
                          <h3 style="font-family:var(--font-display);font-size:1.05rem;font-weight:800;margin-top:6px;">${ph.title}</h3>
                          <div class="bn-inline" style="font-size:0.84rem;color:var(--text-3);">${ph.bn}</div>
                        </div>
                      </div>
                      <div class="stack-md">
                        ${ph.tasks.map(task => {
                          const checked = App.state.completedRoadmap.includes(task.id);
                          return `
                            <div class="quest-item ${checked ? 'done' : ''}">
                              <label style="display:flex;align-items:center;gap:10px;cursor:pointer;flex:1;">
                                <input type="checkbox" class="rm-check" data-tid="${task.id}" ${checked ? 'checked' : ''} style="width:18px;height:18px;accent-color:#10b981;">
                                <span style="${checked ? 'text-decoration:line-through;opacity:0.75;' : 'font-weight:600;'}font-size:0.9rem;">${task.text}</span>
                              </label>
                              <button class="btn btn-ghost btn-sm" data-go="${task.view}">Practice <i class="fa-solid fa-arrow-right"></i></button>
                            </div>`;
                        }).join('')}
                      </div>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-plan]').forEach(btn => {
        btn.addEventListener('click', () => { activePlan = btn.dataset.plan; render(); });
      });

      document.getElementById('btn-reset-roadmap').addEventListener('click', () => {
        if (confirm('Reset all checked milestones on your Study Roadmap?')) {
          App.state.completedRoadmap = [];
          App.saveState();
          App.playSound('click');
          App.showToast('Study Roadmap reset!', 'info');
          render();
        }
      });

      container.querySelectorAll('[data-go]').forEach(btn => {
        btn.addEventListener('click', () => App.navigate(btn.dataset.go));
      });

      container.querySelectorAll('.rm-check').forEach(cb => {
        cb.addEventListener('change', () => {
          const id = cb.dataset.tid;
          if (cb.checked) {
            if (!App.state.completedRoadmap.includes(id)) {
              App.state.completedRoadmap.push(id);
              App.addXP(25, 'Roadmap Milestone Complete');
              if (App.state.completedRoadmap.length >= 5) App.unlockBadge('roadmap_runner');
            }
          } else {
            App.state.completedRoadmap = App.state.completedRoadmap.filter(x => x !== id);
            App.saveState();
          }
          render();
        });
      });
    }

    render();
  };
})(window.IELTSApp);
