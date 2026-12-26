/* =========================================================
   IELTS Mastery Quest — Band 9.0 Master Study Vault
   All 14 Reading Q-Types | 4x4 Rubrics | 12-Topic Idea Bank
   Interactive Spelling Dictation | Speaking Idioms & Pronunciation
   Personal Mistake Bank | Pomodoro Focus Timer | Study Notebook
   ========================================================= */
window.IELTSApp = window.IELTSApp || {};
window.IELTSApp.views = window.IELTSApp.views || {};

(function (App) {
  App.views.vault = function (container) {
    let activeTab = 'reading14'; // reading14 | rubrics | ideas | spelling | speaking9 | mistakes | focus
    let rubricMode = 'writing';
    let ideaSearch = '';
    let spellIdx = 0;
    let spellStreak = 0;
    let pomoSec = 25 * 60;
    let pomoRunning = false;
    let pomoId = null;

    function render() {
      App.clearAllTimers();
      pomoRunning = false;
      const mistakeCount = App.state.mistakes.length;

      container.innerHTML = `
        <div class="stack-lg view-fade">
          <div class="tab-bar">
            <button class="tab-btn ${activeTab === 'reading14' ? 'active' : ''}" data-vt="reading14">
              <i class="fa-solid fa-sitemap"></i> All 14 Reading Types
            </button>
            <button class="tab-btn ${activeTab === 'ideas' ? 'active' : ''}" data-vt="ideas">
              <i class="fa-solid fa-lightbulb"></i> 12-Topic Essay Idea Bank
            </button>
            <button class="tab-btn ${activeTab === 'rubrics' ? 'active' : ''}" data-vt="rubrics">
              <i class="fa-solid fa-table-cells"></i> Band 6–9 Rubrics
            </button>
            <button class="tab-btn ${activeTab === 'spelling' ? 'active' : ''}" data-vt="spelling">
              <i class="fa-solid fa-spell-check"></i> Listening Spelling Drill
            </button>
            <button class="tab-btn ${activeTab === 'speaking9' ? 'active' : ''}" data-vt="speaking9">
              <i class="fa-solid fa-comment-dots"></i> Band 9 Speaking & Task 1 Vault
            </button>
            <button class="tab-btn ${activeTab === 'mistakes' ? 'active' : ''}" data-vt="mistakes">
              <i class="fa-solid fa-triangle-exclamation"></i> Mistake Bank (${mistakeCount})
            </button>
            <button class="tab-btn ${activeTab === 'focus' ? 'active' : ''}" data-vt="focus">
              <i class="fa-solid fa-clock"></i> Pomodoro, Notes & Checklist
            </button>
          </div>
          <div id="vault-body"></div>
        </div>
      `;

      container.querySelectorAll('[data-vt]').forEach(btn => {
        btn.addEventListener('click', () => { activeTab = btn.dataset.vt; render(); });
      });

      const body = document.getElementById('vault-body');
      if (activeTab === 'rubrics') renderRubrics(body);
      else if (activeTab === 'ideas') renderIdeaBank(body);
      else if (activeTab === 'spelling') renderSpellingDrill(body);
      else if (activeTab === 'speaking9') renderSpeakingAndT1Vault(body);
      else if (activeTab === 'mistakes') renderMistakeBank(body);
      else if (activeTab === 'focus') renderFocusAndChecklist(body);
      else renderReading14(body);
    }

    /* ----- 1. ALL 14 OFFICIAL IELTS READING TYPES ----- */
    function renderReading14(body) {
      body.innerHTML = `
        <div class="stack-md">
          <div class="card">
            <h2 class="card-title"><i class="fa-solid fa-book-open-reader" style="color:#fbbf24"></i> Complete Masterclass: All 14 Official IELTS Reading Question Types</h2>
            <p class="card-subtitle">Every single question format tested by Cambridge IELTS — with step-by-step formulas, examiner traps, and answer-order rules.</p>
            <div class="bn-note">আইইএলটিএস রিডিং-এ এই ১৪ ধরনের বাইরে কোনো প্রশ্ন আসে না। কোন প্রশ্নের উত্তর প্যাসেজে সিরিয়াল অনুযায়ী (In order) পাওয়া যায় আর কোনটা এলোমেলো থাকে, তা এখানে পরিষ্কারভাবে দেওয়া আছে।</div>
          </div>
          <div class="grid-2">
            ${window.IELTSData.READING_ALL_14.map(q => `
              <div class="card card-hover">
                <div class="row-wrap" style="justify-content:space-between;margin-bottom:8px;">
                  <span class="pill pill-amber">#${q.n} • ${q.skill}</span>
                  <span class="pill ${q.order.includes('Not') ? 'pill-rose' : 'pill-emerald'}">${q.order}</span>
                </div>
                <h3 style="font-family:var(--font-display);font-size:1.05rem;font-weight:800;margin-bottom:8px;">${q.name}</h3>
                <div style="font-size:0.86rem;color:var(--text-2);line-height:1.65;">
                  <div><strong style="color:#38bdf8;">Step-by-Step Formula:</strong> ${q.formula}</div>
                  <div style="margin-top:6px;"><strong style="color:#f43f5e;">Examiner Trap:</strong> ${q.trap}</div>
                </div>
                <div class="bn-note">${q.bn}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    /* ----- 2. TOP 12 WRITING TASK 2 IDEA BANK ----- */
    function renderIdeaBank(body) {
      const list = window.IELTSData.TASK2_IDEA_BANK.filter(it =>
        !ideaSearch || it.topic.toLowerCase().includes(ideaSearch) || it.vocab.join(' ').toLowerCase().includes(ideaSearch)
      );

      body.innerHTML = `
        <div class="stack-md">
          <div class="card">
            <div class="card-header" style="margin-bottom:8px;">
              <div>
                <h2 class="card-title"><i class="fa-solid fa-lightbulb" style="color:#facc15"></i> Band 9.0 Task 2 Idea Bank (12 High-Frequency Exam Topics)</h2>
                <p class="card-subtitle">Never freeze on essay ideas again — balanced Pro/Con arguments, real-world examples & C2 collocations</p>
              </div>
              <input type="search" id="idea-search-inp" class="styled-input" style="max-width:260px;" placeholder="Filter topic or keyword..." value="${ideaSearch}">
            </div>
          </div>
          <div class="grid-2">
            ${list.map(it => `
              <div class="card card-hover">
                <h3 class="card-title" style="font-size:1.04rem;margin-bottom:10px;"><i class="fa-solid ${it.icon}" style="color:#818cf8"></i> ${it.topic}</h3>
                <div class="stack-md" style="font-size:0.86rem;">
                  <div style="padding:9px 12px;border-radius:10px;background:rgba(16,185,129,0.1);border-left:3px solid #10b981;">
                    <strong style="color:#34d399;">Supporting / Benefits:</strong> ${it.pros}
                  </div>
                  <div style="padding:9px 12px;border-radius:10px;background:rgba(244,63,94,0.1);border-left:3px solid #f43f5e;">
                    <strong style="color:#fb7185;">Counter / Drawbacks:</strong> ${it.cons}
                  </div>
                  <div style="padding:9px 12px;border-radius:10px;background:var(--bg-input);border-left:3px solid #38bdf8;">
                    <strong style="color:#38bdf8;">Real-World Example:</strong> ${it.example}
                  </div>
                  <div class="row-wrap">
                    ${it.vocab.map(v => `<span class="pill pill-indigo">${v}</span>`).join('')}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      const inp = document.getElementById('idea-search-inp');
      if (inp) {
        inp.addEventListener('input', e => {
          ideaSearch = e.target.value.trim().toLowerCase();
          renderIdeaBank(body);
          const ref = document.getElementById('idea-search-inp');
          if (ref) { ref.focus(); ref.setSelectionRange(ref.value.length, ref.value.length); }
        });
      }
    }

    /* ----- 3. OFFICIAL 4x4 BAND 6-9 RUBRICS ----- */
    function renderRubrics(body) {
      const rows = window.IELTSData.RUBRIC_MATRIX[rubricMode];
      body.innerHTML = `
        <div class="stack-md">
          <div class="card">
            <div class="card-header" style="margin-bottom:8px;">
              <div>
                <h2 class="card-title"><i class="fa-solid fa-table-cells" style="color:#38bdf8"></i> How Examiners Score You (Band 6 vs 7 vs 8 vs 9)</h2>
                <p class="card-subtitle">Know the exact jump required from Band 6.5 to Band 8.0+ across all four 25% criteria</p>
              </div>
              <div class="row-wrap">
                <button class="btn btn-sm ${rubricMode === 'writing' ? 'btn-emerald' : 'btn-ghost'}" id="rb-w">Writing Rubric</button>
                <button class="btn btn-sm ${rubricMode === 'speaking' ? 'btn-rose' : 'btn-ghost'}" id="rb-s">Speaking Rubric</button>
              </div>
            </div>
            <div class="bn-note">আইইএলটিএস পরীক্ষকরা এই ৪টি মানদণ্ডে (প্রতিটি ২৫% করে) নম্বর দেন। Band 7 আর Band 8-এর মূল পার্থক্য কী তা দেখে নিন।</div>
          </div>

          ${rows.map(r => `
            <div class="card">
              <h3 class="card-title" style="margin-bottom:14px;color:#818cf8;">${r.criterion}</h3>
              <div class="grid-4">
                <div class="quest-item" style="flex-direction:column;align-items:flex-start;border-top:3px solid #f59e0b;">
                  <span class="pill pill-amber">Band 6.0</span>
                  <p style="font-size:0.82rem;margin-top:6px;color:var(--text-2);">${r.b6}</p>
                </div>
                <div class="quest-item" style="flex-direction:column;align-items:flex-start;border-top:3px solid #6366f1;">
                  <span class="pill pill-indigo">Band 7.0</span>
                  <p style="font-size:0.82rem;margin-top:6px;color:var(--text-2);">${r.b7}</p>
                </div>
                <div class="quest-item" style="flex-direction:column;align-items:flex-start;border-top:3px solid #06b6d4;">
                  <span class="pill pill-sky">Band 8.0</span>
                  <p style="font-size:0.82rem;margin-top:6px;color:var(--text-2);">${r.b8}</p>
                </div>
                <div class="quest-item" style="flex-direction:column;align-items:flex-start;border-top:3px solid #10b981;">
                  <span class="pill pill-emerald">Band 9.0</span>
                  <p style="font-size:0.82rem;margin-top:6px;color:var(--text-2);">${r.b9}</p>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;

      document.getElementById('rb-w').addEventListener('click', () => { rubricMode = 'writing'; renderRubrics(body); });
      document.getElementById('rb-s').addEventListener('click', () => { rubricMode = 'speaking'; renderRubrics(body); });
    }

    /* ----- 4. INTERACTIVE LISTENING SPELLING TRAP DICTATION DRILL ----- */
    function renderSpellingDrill(body) {
      const traps = window.IELTSData.SPELLING_TRAPS;
      const cur = traps[spellIdx % traps.length];
      const mastered = App.state.spellingMastered || [];

      body.innerHTML = `
        <div class="grid-2" style="align-items:start;">
          <div class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title"><i class="fa-solid fa-spell-check" style="color:#22d3ee"></i> IELTS Listening Spelling Trap Dictation</h2>
                <p class="card-subtitle">1 wrong letter in IELTS Listening = 0 marks! Master all ${traps.length} notorious trap words.</p>
              </div>
              <span class="pill pill-emerald">Mastered: ${mastered.length}/${traps.length}</span>
            </div>

            <div class="overall-band-display" style="margin-bottom:16px;">
              <div style="font-size:0.82rem;color:var(--text-3);font-weight:700;">WORD ${(spellIdx % traps.length) + 1} OF ${traps.length} • STREAK: ${spellStreak}🔥</div>
              <div class="row-wrap" style="justify-content:center;margin-top:14px;">
                <button class="btn btn-cyan" id="sp-hear-word"><i class="fa-solid fa-volume-high"></i> Hear Word (UK)</button>
                <button class="btn btn-ghost" id="sp-hear-sent"><i class="fa-solid fa-headphones"></i> Hear in Exam Sentence</button>
              </div>
              <div id="sp-hint-box" style="margin-top:10px;font-size:0.82rem;color:#fbbf24;">Hint: ${cur.hint}</div>
            </div>

            <div class="row-wrap">
              <input type="text" id="sp-input" class="styled-input" style="flex:1;" placeholder="Type exact spelling & press Enter..." autocomplete="off" spellcheck="false">
              <button class="btn btn-emerald" id="sp-check-btn">Check</button>
            </div>
            <div id="sp-feedback" style="margin-top:12px;"></div>
            <div class="row-wrap" style="justify-content:space-between;margin-top:14px;">
              <button class="btn btn-ghost btn-sm" id="sp-prev"><i class="fa-solid fa-arrow-left"></i> Prev Word</button>
              <button class="btn btn-ghost btn-sm" id="sp-reset-all" style="color:#fb7185;"><i class="fa-solid fa-rotate-left"></i> Reset Spelling</button>
              <button class="btn btn-primary btn-sm" id="sp-next">Next Word <i class="fa-solid fa-arrow-right"></i></button>
            </div>
          </div>

          <div class="card">
            <h3 class="card-title" style="margin-bottom:12px;"><i class="fa-solid fa-list-check" style="color:#a78bfa"></i> All ${traps.length} Spelling Traps Reference</h3>
            <div class="row-wrap">
              ${traps.map((t, i) => {
                const isDone = mastered.includes(t.word);
                return `<button class="pill ${isDone ? 'pill-emerald' : i === spellIdx % traps.length ? 'pill-indigo' : ''}" data-spjump="${i}" style="cursor:pointer;">${isDone ? '✓ ' : ''}${isDone ? t.word : `Word #${i + 1}`}</button>`;
              }).join('')}
            </div>
            <div class="bn-note" style="margin-top:14px;">প্রতিটি শব্দের অডিও শুনে না দেখে বানান টাইপ করুন! ভুল করলে অটোমেটিক আপনার <strong>Mistake Bank</strong>-এ সেভ হয়ে যাবে।</div>
          </div>
        </div>
      `;

      const inp = document.getElementById('sp-input');
      const check = () => {
        const val = (inp.value || '').trim().toLowerCase();
        if (!val) return;
        const fb = document.getElementById('sp-feedback');
        if (val === cur.word.toLowerCase()) {
          spellStreak++;
          App.playSound('correct');
          if (!App.state.spellingMastered.includes(cur.word)) {
            App.state.spellingMastered.push(cur.word);
            App.addXP(12, `Spelling Mastered: ${cur.word}`);
          }
          fb.innerHTML = `<div class="q-explain" style="border-left-color:#10b981;"><strong style="color:#10b981;">✓ Perfect! "${cur.word}"</strong> — "${cur.sentence}"</div>`;
          setTimeout(() => { spellIdx = (spellIdx + 1) % traps.length; renderSpellingDrill(body); }, 1100);
        } else {
          spellStreak = 0;
          App.playSound('wrong');
          App.logMistake('Spelling', `Listening Dictation (${cur.hint})`, val, cur.word, cur.sentence);
          fb.innerHTML = `<div class="q-explain" style="border-left-color:#ef4444;"><strong style="color:#ef4444;">✗ Incorrect!</strong> Correct spelling: <strong>${cur.word}</strong> (Logged to Mistake Bank)</div>`;
        }
      };

      document.getElementById('sp-hear-word').addEventListener('click', () => App.speakText(cur.word, 0.88, 'en-GB'));
      document.getElementById('sp-hear-sent').addEventListener('click', () => App.speakText(cur.sentence, 0.94, 'en-GB'));
      document.getElementById('sp-check-btn').addEventListener('click', check);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
      document.getElementById('sp-prev').addEventListener('click', () => { spellIdx = (spellIdx - 1 + traps.length) % traps.length; renderSpellingDrill(body); });
      document.getElementById('sp-reset-all').addEventListener('click', () => {
        if (confirm('Reset all mastered spelling words and restart from Word #1?')) {
          App.state.spellingMastered = [];
          spellIdx = 0;
          spellStreak = 0;
          App.saveState();
          App.playSound('click');
          App.showToast('Spelling drill reset!', 'info');
          renderSpellingDrill(body);
        }
      });
      document.getElementById('sp-next').addEventListener('click', () => { spellIdx = (spellIdx + 1) % traps.length; renderSpellingDrill(body); });
      body.querySelectorAll('[data-spjump]').forEach(btn => {
        btn.addEventListener('click', () => { spellIdx = parseInt(btn.dataset.spjump, 10); renderSpellingDrill(body); });
      });
    }

    /* ----- 5. SPEAKING BAND 9 UPGRADES, IDIOMS, PRONUNCIATION & TASK 1 LANGUAGE ----- */
    function renderSpeakingAndT1Vault(body) {
      const sv = window.IELTSData.SPEAKING_VAULT;
      body.innerHTML = `
        <div class="stack-lg">
          <div class="card">
            <h2 class="card-title" style="margin-bottom:12px;"><i class="fa-solid fa-arrow-trend-up" style="color:#ec4899"></i> Band 6 → Band 9 Speaking Discourse Upgrades</h2>
            <div class="grid-2">
              ${sv.upgrades.map(u => `
                <div class="quest-item" style="flex-direction:column;align-items:flex-start;">
                  <div style="font-size:0.82rem;color:#fb7185;">✗ Avoid: "${u.weak}"</div>
                  <div style="font-size:0.9rem;font-weight:800;color:#34d399;margin-top:4px;">✓ Band 9: "${u.band9}"</div>
                  <small style="color:var(--text-3);margin-top:4px;">${u.use}</small>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="grid-2">
            <div class="card">
              <h3 class="card-title" style="margin-bottom:12px;"><i class="fa-solid fa-sparkles" style="color:#facc15"></i> 10 Natural Band 8.5–9.0 Idioms (Tap to Hear)</h3>
              <div class="stack-md">
                ${sv.idioms.map(id => `
                  <button class="quest-item idiom-speak-btn" data-say="${(id.phrase + '. ' + id.ex).replace(/"/g, '&quot;')}" style="width:100%;text-align:left;">
                    <div>
                      <strong style="color:#fbbf24;">${id.phrase}</strong> — <span style="font-size:0.82rem;color:var(--text-2);">${id.meaning}</span>
                      <div style="font-size:0.78rem;font-style:italic;color:var(--text-3);margin-top:2px;">"${id.ex}"</div>
                    </div>
                    <i class="fa-solid fa-volume-high" style="color:#38bdf8;"></i>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="stack-md">
              <div class="card">
                <h3 class="card-title" style="margin-bottom:12px;"><i class="fa-solid fa-wave-square" style="color:#38bdf8"></i> Pronunciation Mastery Rules (25% Score)</h3>
                <div class="stack-md">
                  ${sv.pronunciation.map(p => `
                    <div class="quest-item" style="flex-direction:column;align-items:flex-start;">
                      <strong>${p.title}</strong>
                      <div style="font-size:0.84rem;color:var(--text-2);margin-top:3px;">${p.tip}</div>
                      <div class="bn-inline" style="font-size:0.78rem;color:#38bdf8;margin-top:3px;">${p.bn}</div>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="card">
                <h3 class="card-title" style="margin-bottom:12px;"><i class="fa-solid fa-chart-line" style="color:#34d399"></i> Writing Task 1 Trends, Maps & Process Cheat Sheet</h3>
                <div class="stack-md">
                  ${window.IELTSData.TASK1_LANGUAGE.map(cat => `
                    <div>
                      <strong style="font-size:0.82rem;color:#34d399;">${cat.cat}:</strong>
                      <div class="row-wrap" style="margin-top:5px;">
                        ${cat.words.map(w => `<span class="pill">${w}</span>`).join('')}
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      body.querySelectorAll('.idiom-speak-btn').forEach(btn => {
        btn.addEventListener('click', () => App.speakText(btn.dataset.say, 0.94, 'en-GB'));
      });
    }

    /* ----- 6. PERSONAL MISTAKE REVIEW BANK (localStorage) ----- */
    function renderMistakeBank(body) {
      const mistakes = App.state.mistakes || [];
      body.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title"><i class="fa-solid fa-triangle-exclamation" style="color:#f97316"></i> Personal Mistake Review Bank (Auto-Saved)</h2>
              <p class="card-subtitle">Every wrong answer in Listening, Reading, Spelling, or Grammar is saved automatically in localStorage so you never repeat it!</p>
            </div>
            ${mistakes.length ? '<button class="btn btn-ghost btn-sm" id="btn-clear-mistakes" style="color:#ef4444;">Clear All</button>' : ''}
          </div>
          ${!mistakes.length ? `
            <div style="text-align:center;padding:32px 16px;color:var(--text-3);">
              <i class="fa-solid fa-shield-check" style="font-size:2.4rem;color:#10b981;margin-bottom:10px;"></i>
              <div style="font-weight:700;color:var(--text-1);">Zero Unresolved Mistakes!</div>
              <p style="font-size:0.86rem;margin-top:4px;">Practice Listening, Reading, Spelling Drill, or Grammar Clinic — any missed items will appear here for targeted revision.</p>
            </div>` : `
            <div class="stack-md">
              ${mistakes.map(m => `
                <div class="quest-item" style="align-items:flex-start;">
                  <div style="flex:1;">
                    <div class="row-wrap" style="margin-bottom:4px;">
                      <span class="pill pill-rose">${m.skill}</span>
                      <small style="color:var(--text-3);">${m.date}</small>
                    </div>
                    <div style="font-weight:700;font-size:0.9rem;">${m.prompt}</div>
                    <div style="font-size:0.84rem;margin-top:4px;">
                      <span style="color:#fb7185;">Your Answer: <strong>${m.yours}</strong></span> •
                      <span style="color:#34d399;">Correct: <strong>${m.correct}</strong></span>
                    </div>
                    ${m.note ? `<div style="font-size:0.8rem;color:var(--text-3);margin-top:3px;">${m.note}</div>` : ''}
                  </div>
                  <button class="btn btn-emerald btn-sm resolve-m-btn" data-mid="${m.id}"><i class="fa-solid fa-check"></i> Fixed (+10 XP)</button>
                </div>
              `).join('')}
            </div>`}
        </div>
      `;

      body.querySelectorAll('.resolve-m-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          App.removeMistake(btn.dataset.mid);
          App.addXP(10, 'Weakness Fixed in Mistake Bank');
          render();
        });
      });

      const clr = document.getElementById('btn-clear-mistakes');
      if (clr) {
        clr.addEventListener('click', () => {
          App.state.mistakes = [];
          App.saveState();
          render();
        });
      }
    }

    /* ----- 7. POMODORO FOCUS TIMER + STUDY NOTEBOOK + EXAM DAY CHECKLIST ----- */
    function renderFocusAndChecklist(body) {
      const checked = App.state.examChecklist || [];
      body.innerHTML = `
        <div class="grid-2" style="align-items:start;">
          <!-- Pomodoro + Personal Study Notebook -->
          <div class="stack-md">
            <div class="card" style="text-align:center;">
              <h3 class="card-title" style="justify-content:center;"><i class="fa-solid fa-stopwatch" style="color:#38bdf8"></i> IELTS Deep-Focus Pomodoro Timer</h3>
              <p class="card-subtitle">Sessions Completed: <strong>${App.state.pomodoroSessions}</strong> • Total Logged: <strong>${App.state.studyMinutes} min</strong></p>
              <div class="timer-display" id="pomo-disp" style="margin:16px 0;">${formatClock(pomoSec)}</div>
              <div class="row-wrap" style="justify-content:center;">
                <button class="btn btn-primary" id="pomo-toggle"><i class="fa-solid fa-play"></i> Start Focus</button>
                <button class="btn btn-ghost btn-sm" id="pomo-25">25m</button>
                <button class="btn btn-ghost btn-sm" id="pomo-5">5m</button>
                <button class="btn btn-ghost btn-sm" id="pomo-reset"><i class="fa-solid fa-rotate-left"></i> Reset</button>
                <button class="btn btn-emerald btn-sm" id="pomo-log">+Log 25m</button>
              </div>
            </div>

            <div class="card">
              <div class="card-header" style="margin-bottom:8px;">
                <h3 class="card-title"><i class="fa-solid fa-book" style="color:#a78bfa"></i> Personal IELTS Study Notebook</h3>
                <div class="row-wrap">
                  <span class="pill pill-emerald" id="note-saved-pill">Auto-Saved</span>
                  <button class="btn btn-ghost btn-sm" id="btn-reset-notes" style="color:#fb7185;"><i class="fa-solid fa-rotate-left"></i> Clear</button>
                </div>
              </div>
              <textarea id="personal-notes-ta" class="styled-textarea" style="min-height:190px;" placeholder="Write your personal grammar rules, tricky synonyms, Band 9 essay phrases, or speaking ideas... Saved automatically in localStorage!">${App.state.studyNotes || ''}</textarea>
            </div>
          </div>

          <!-- Exam Day Master Checklist & Countdown -->
          <div class="card">
            <div class="card-header" style="margin-bottom:6px;">
              <div>
                <h3 class="card-title"><i class="fa-solid fa-clipboard-check" style="color:#10b981"></i> Exam Day Survival Checklist</h3>
                <p class="card-subtitle">Set your IELTS test date & check off items</p>
              </div>
              <button class="btn btn-ghost btn-sm" id="btn-reset-checklist" style="color:#fb7185;"><i class="fa-solid fa-rotate-left"></i> Reset</button>
            </div>

            <div class="quest-item" style="margin-bottom:16px;">
              <label style="font-weight:700;font-size:0.86rem;">Your IELTS Exam Date:</label>
              <input type="date" id="exam-date-picker" class="styled-input" style="width:auto;padding:6px 10px;" value="${App.state.examDate || ''}">
            </div>

            <div class="stack-md">
              ${window.IELTSData.EXAM_DAY_CHECKLIST.map(item => {
                const isDone = checked.includes(item.id);
                return `
                  <label class="quest-item ${isDone ? 'done' : ''}" style="cursor:pointer;align-items:flex-start;">
                    <input type="checkbox" class="ed-check" data-edid="${item.id}" ${isDone ? 'checked' : ''} style="width:18px;height:18px;margin-top:3px;accent-color:#10b981;">
                    <div style="flex:1;">
                      <div style="font-weight:600;font-size:0.88rem;${isDone ? 'text-decoration:line-through;opacity:0.7;' : ''}">${item.text}</div>
                      <div class="bn-inline" style="font-size:0.78rem;color:var(--text-3);margin-top:2px;">${item.bn}</div>
                    </div>
                  </label>`;
              }).join('')}
            </div>
          </div>
        </div>
      `;

      const disp = document.getElementById('pomo-disp');
      const tgl = document.getElementById('pomo-toggle');
      tgl.addEventListener('click', () => {
        if (pomoRunning) {
          clearInterval(pomoId);
          pomoRunning = false;
          tgl.innerHTML = '<i class="fa-solid fa-play"></i> Resume';
        } else {
          pomoRunning = true;
          tgl.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
          pomoId = App.registerInterval(setInterval(() => {
            if (pomoSec > 0) {
              pomoSec--;
              disp.textContent = formatClock(pomoSec);
            } else {
              clearInterval(pomoId);
              pomoRunning = false;
              App.state.pomodoroSessions++;
              App.state.studyMinutes += 25;
              App.launchConfetti(60);
              App.addXP(40, '25-Minute Deep Study Session Complete!');
              App.saveState();
              renderFocusAndChecklist(body);
            }
          }, 1000));
        }
      });

      document.getElementById('pomo-25').addEventListener('click', () => { pomoSec = 25 * 60; disp.textContent = formatClock(pomoSec); });
      document.getElementById('pomo-5').addEventListener('click', () => { pomoSec = 5 * 60; disp.textContent = formatClock(pomoSec); });
      document.getElementById('pomo-reset').addEventListener('click', () => {
        clearInterval(pomoId);
        pomoRunning = false;
        pomoSec = 25 * 60;
        disp.textContent = formatClock(pomoSec);
        tgl.innerHTML = '<i class="fa-solid fa-play"></i> Start Focus';
        App.playSound('click');
        App.showToast('Pomodoro timer reset to 25:00!', 'info');
      });
      document.getElementById('pomo-log').addEventListener('click', () => {
        App.state.pomodoroSessions++;
        App.state.studyMinutes += 25;
        App.addXP(40, 'Logged 25-Min Study Session');
        App.saveState();
        renderFocusAndChecklist(body);
      });

      const ta = document.getElementById('personal-notes-ta');
      const pill = document.getElementById('note-saved-pill');
      ta.addEventListener('input', () => {
        App.state.studyNotes = ta.value;
        App.saveState();
        pill.textContent = 'Saved ✓';
      });
      document.getElementById('btn-reset-notes').addEventListener('click', () => {
        if (!ta.value.trim() || confirm('Clear all text in your Personal Study Notebook?')) {
          ta.value = '';
          App.state.studyNotes = '';
          App.saveState();
          App.playSound('click');
          App.showToast('Study notebook cleared!', 'info');
        }
      });

      document.getElementById('btn-reset-checklist').addEventListener('click', () => {
        if (confirm('Uncheck all Exam Day checklist items?')) {
          App.state.examChecklist = [];
          App.saveState();
          App.playSound('click');
          App.showToast('Exam Day checklist reset!', 'info');
          renderFocusAndChecklist(body);
        }
      });

      document.getElementById('exam-date-picker').addEventListener('change', e => {
        App.state.examDate = e.target.value;
        App.saveState();
        App.showToast('Exam countdown date saved!', 'success');
      });

      body.querySelectorAll('.ed-check').forEach(cb => {
        cb.addEventListener('change', () => {
          const id = cb.dataset.edid;
          if (cb.checked && !App.state.examChecklist.includes(id)) App.state.examChecklist.push(id);
          else if (!cb.checked) App.state.examChecklist = App.state.examChecklist.filter(x => x !== id);
          App.saveState();
          renderFocusAndChecklist(body);
        });
      });
    }

    function formatClock(sec) {
      return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    }

    render();
  };
})(window.IELTSApp);
