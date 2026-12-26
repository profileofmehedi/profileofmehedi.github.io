/* =========================================================
   IELTS Mastery Quest — Vocab & Grammar Arcade, Full Mock & Trophies
   ========================================================= */
window.IELTSApp = window.IELTSApp || {};
window.IELTSApp.views = window.IELTSApp.views || {};

(function (App) {
  /* =======================================================
     1. VOCABULARY & GRAMMAR ARCADE VIEW
     ======================================================= */
  App.views.vocab = function (container) {
    let activeTab = 'flashcards'; // flashcards | match | grammar
    const deckNames = Object.keys(window.IELTSData.VOCAB_DECKS);
    let activeDeck = deckNames[0];
    let cardIdx = 0;
    let isFlipped = false;

    // Matching game state
    let matchTiles = [];
    let selectedTile = null;
    let matchedCount = 0;
    let matchMoves = 0;
    let matchCombo = 0;

    // Grammar quiz state
    let gramAnswers = {};

    function render() {
      container.innerHTML = `
        <div class="stack-lg view-fade">
          <div class="tab-bar">
            <button class="tab-btn ${activeTab === 'flashcards' ? 'active' : ''}" data-vtab="flashcards">
              <i class="fa-solid fa-clone"></i> 3D Academic Flashcards (${App.state.masteredVocab.length} Mastered)
            </button>
            <button class="tab-btn ${activeTab === 'match' ? 'active' : ''}" data-vtab="match">
              <i class="fa-solid fa-bolt"></i> Paraphrase Match Arcade
            </button>
            <button class="tab-btn ${activeTab === 'grammar' ? 'active' : ''}" data-vtab="grammar">
              <i class="fa-solid fa-wand-magic-sparkles"></i> Grammar Mastery Clinic
            </button>
          </div>
          <div id="vocab-stage"></div>
        </div>
      `;

      container.querySelectorAll('[data-vtab]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeTab = btn.dataset.vtab;
          if (activeTab === 'match') initMatchGame();
          render();
        });
      });

      const stage = document.getElementById('vocab-stage');
      if (activeTab === 'match') renderMatchGame(stage);
      else if (activeTab === 'grammar') renderGrammarClinic(stage);
      else renderFlashcards(stage);
    }

    function getAllDecks() {
      const decks = Object.assign({}, window.IELTSData.VOCAB_DECKS);
      if (App.state.customVocab && App.state.customVocab.length) {
        decks['My Custom Words'] = App.state.customVocab;
      }
      return decks;
    }

    function renderFlashcards(stage) {
      const allDecks = getAllDecks();
      const allDeckNames = Object.keys(allDecks);
      if (!allDecks[activeDeck]) activeDeck = allDeckNames[0];
      const deck = allDecks[activeDeck];
      const item = deck[cardIdx % deck.length];
      const mastered = App.state.masteredVocab.includes(item.word);

      stage.innerHTML = `
        <div class="stack-lg">
          <div class="row-wrap">
            ${allDeckNames.map(dn => `
              <button class="btn btn-sm ${dn === activeDeck ? 'btn-primary' : 'btn-ghost'}" data-deck="${dn}">${dn}</button>
            `).join('')}
          </div>

          <div class="grid-2" style="align-items:center;">
            <div>
              <div class="flashcard-scene" id="fc-scene">
                <div class="flashcard-3d ${isFlipped ? 'is-flipped' : ''}" id="fc-3d">
                  <!-- Front -->
                  <div class="flashcard-face flashcard-front">
                    <div class="row-wrap" style="justify-content:space-between;">
                      <span class="pill pill-indigo">${activeDeck} • ${(cardIdx % deck.length) + 1}/${deck.length}</span>
                      ${mastered ? '<span class="pill pill-emerald"><i class="fa-solid fa-check"></i> Mastered</span>' : '<span class="pill">Tap Card to Flip</span>'}
                    </div>
                    <div style="text-align:center;">
                      <div class="fc-word">${item.word}</div>
                      <div style="font-family:var(--font-mono);color:#38bdf8;margin-top:6px;">${item.ipa}</div>
                    </div>
                    <div class="row-wrap" style="justify-content:center;">
                      <button class="btn btn-ghost btn-sm" id="fc-speak-btn"><i class="fa-solid fa-volume-high"></i> Pronounce</button>
                    </div>
                  </div>
                  <!-- Back -->
                  <div class="flashcard-face flashcard-back">
                    <div class="row-wrap" style="justify-content:space-between;">
                      <strong style="color:#34d399;">${item.word}</strong>
                      <span class="pill pill-amber">${item.collocation}</span>
                    </div>
                    <div>
                      <div style="font-size:1.05rem;font-weight:700;">${item.meaning}</div>
                      <div class="bn-note" style="margin-top:8px;">বাংলা অর্থ: <strong>${item.bn}</strong></div>
                    </div>
                    <div style="font-size:0.88rem;font-style:italic;color:var(--text-2);border-top:1px solid var(--border-subtle);padding-top:10px;">
                      "${item.example}"
                    </div>
                  </div>
                </div>
              </div>

              <div class="row-wrap" style="justify-content:center;margin-top:16px;">
                <button class="btn btn-ghost" id="fc-prev"><i class="fa-solid fa-arrow-left"></i> Prev</button>
                <button class="btn btn-emerald" id="fc-master"><i class="fa-solid fa-check-double"></i> ${mastered ? 'Mastered!' : 'Mark Mastered (+15 XP)'}</button>
                <button class="btn btn-primary" id="fc-next">Next <i class="fa-solid fa-arrow-right"></i></button>
                <button class="btn btn-ghost btn-sm" id="fc-reset-deck" title="Reset mastery for this deck"><i class="fa-solid fa-rotate-left"></i> Reset Deck</button>
              </div>
            </div>

            <div class="card">
              <h3 class="card-title"><i class="fa-solid fa-list-ul" style="color:#a78bfa"></i> ${activeDeck} Word List</h3>
              <p class="card-subtitle" style="margin-bottom:12px;">Click any word to jump directly to its 3D flashcard</p>
              <div class="stack-md">
                ${deck.map((w, i) => {
                  const m = App.state.masteredVocab.includes(w.word);
                  return `
                    <button class="quest-item" data-jump="${i}" style="width:100%;text-align:left;">
                      <div>
                        <strong>${w.word}</strong> <span style="font-size:0.78rem;color:var(--text-3);">${w.ipa}</span>
                        <div style="font-size:0.8rem;color:var(--text-3);">${w.collocation}</div>
                      </div>
                      ${m ? '<span class="pill pill-emerald">✓</span>' : '<span class="pill">Study</span>'}
                    </button>`;
                }).join('')}
              </div>

              <!-- Add Custom Flashcard to localStorage -->
              <details style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border-subtle);">
                <summary style="cursor:pointer;font-weight:700;font-size:0.86rem;color:#38bdf8;"><i class="fa-solid fa-plus"></i> Add Your Own Custom Word (Saved Locally)</summary>
                <div class="stack-md" style="margin-top:10px;">
                  <input type="text" id="cv-word" class="styled-input" placeholder="Word (e.g. Ubiquitous)">
                  <input type="text" id="cv-meaning" class="styled-input" placeholder="English meaning">
                  <input type="text" id="cv-bn" class="styled-input" placeholder="Bangla meaning (optional)">
                  <input type="text" id="cv-ex" class="styled-input" placeholder="Example sentence">
                  <button class="btn btn-primary btn-sm" id="cv-add-btn">Save to My Custom Deck (+10 XP)</button>
                </div>
              </details>
            </div>
          </div>
        </div>
      `;

      stage.querySelectorAll('[data-deck]').forEach(btn => {
        btn.addEventListener('click', () => { activeDeck = btn.dataset.deck; cardIdx = 0; isFlipped = false; renderFlashcards(stage); });
      });

      document.getElementById('fc-scene').addEventListener('click', (e) => {
        if (e.target.closest('#fc-speak-btn')) return;
        App.playSound('click');
        isFlipped = !isFlipped;
        document.getElementById('fc-3d').classList.toggle('is-flipped', isFlipped);
      });

      document.getElementById('fc-speak-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        App.speakText(`${item.word}. ${item.example}`, 0.92, 'en-GB');
      });

      document.getElementById('fc-prev').addEventListener('click', () => {
        cardIdx = (cardIdx - 1 + deck.length) % deck.length;
        isFlipped = false;
        renderFlashcards(stage);
      });

      document.getElementById('fc-next').addEventListener('click', () => {
        cardIdx = (cardIdx + 1) % deck.length;
        isFlipped = false;
        renderFlashcards(stage);
      });

      document.getElementById('fc-reset-deck').addEventListener('click', () => {
        const deckWords = new Set(deck.map(d => d.word));
        App.state.masteredVocab = App.state.masteredVocab.filter(w => !deckWords.has(w));
        cardIdx = 0;
        isFlipped = false;
        App.saveState();
        App.playSound('click');
        App.showToast(`Reset mastery for "${activeDeck}" deck!`, 'info');
        render();
      });

      document.getElementById('fc-master').addEventListener('click', () => {
        if (!App.state.masteredVocab.includes(item.word)) {
          App.state.masteredVocab.push(item.word);
          App.addXP(15, `Mastered "${item.word}"`);
          if (App.state.masteredVocab.length >= 5) App.completeQuest('q_vocab');
          if (App.state.masteredVocab.length >= 10) App.unlockBadge('vocab_scholar');
          App.saveState();
        }
        cardIdx = (cardIdx + 1) % deck.length;
        isFlipped = false;
        render();
      });

      stage.querySelectorAll('[data-jump]').forEach(btn => {
        btn.addEventListener('click', () => { cardIdx = parseInt(btn.dataset.jump, 10); isFlipped = false; renderFlashcards(stage); });
      });

      const addBtn = document.getElementById('cv-add-btn');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          const w = (document.getElementById('cv-word').value || '').trim();
          const m = (document.getElementById('cv-meaning').value || '').trim();
          if (!w || !m) { App.showToast('Enter at least the word and meaning!', 'warn'); return; }
          App.state.customVocab = App.state.customVocab || [];
          App.state.customVocab.push({
            word: w,
            ipa: '/custom/',
            meaning: m,
            bn: (document.getElementById('cv-bn').value || '').trim() || 'নিজস্ব শব্দ',
            collocation: 'Custom Card',
            example: (document.getElementById('cv-ex').value || '').trim() || `Practice using "${w}" in your next essay.`
          });
          activeDeck = 'My Custom Words';
          cardIdx = App.state.customVocab.length - 1;
          App.addXP(10, `Added Custom Flashcard "${w}"`);
          App.saveState();
          renderFlashcards(stage);
        });
      }
    }

    function initMatchGame() {
      const pool = [...window.IELTSData.MATCH_PAIRS].sort(() => Math.random() - 0.5).slice(0, 6);
      matchTiles = [];
      pool.forEach(([word, syn], idx) => {
        matchTiles.push({ id: `w_${idx}`, pairId: idx, text: word, kind: 'word', matched: false });
        matchTiles.push({ id: `s_${idx}`, pairId: idx, text: syn, kind: 'syn', matched: false });
      });
      matchTiles.sort(() => Math.random() - 0.5);
      selectedTile = null;
      matchedCount = 0;
      matchMoves = 0;
      matchCombo = 0;
    }

    function renderMatchGame(stage) {
      if (!matchTiles.length) initMatchGame();
      stage.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title"><i class="fa-solid fa-bolt" style="color:#facc15"></i> Paraphrase Blitz Arcade</h3>
              <p class="card-subtitle">Match each Band 8–9 IELTS word with its synonym pair! Paraphrasing is the #1 secret to Reading & Writing Band 8+.</p>
            </div>
            <div class="row-wrap">
              <span class="pill pill-sky">Matched: ${matchedCount}/6</span>
              <span class="pill pill-amber">Combo: ${matchCombo}x</span>
              <span class="pill pill-indigo">Moves: ${matchMoves}</span>
              <button class="btn btn-ghost btn-sm" id="btn-new-match"><i class="fa-solid fa-rotate-left"></i> Reset / New Board</button>
            </div>
          </div>

          <div class="match-grid" id="match-board">
            ${matchTiles.map(tile => `
              <button class="match-tile ${tile.matched ? 'matched' : ''} ${selectedTile && selectedTile.id === tile.id ? 'selected' : ''}" data-tid="${tile.id}">
                <span>${tile.text}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;

      document.getElementById('btn-new-match').addEventListener('click', () => { initMatchGame(); renderMatchGame(stage); });

      stage.querySelectorAll('.match-tile').forEach(btn => {
        btn.addEventListener('click', () => {
          const tile = matchTiles.find(t => t.id === btn.dataset.tid);
          if (!tile || tile.matched) return;
          if (selectedTile && selectedTile.id === tile.id) {
            selectedTile = null;
            renderMatchGame(stage);
            return;
          }
          if (!selectedTile) {
            App.playSound('click');
            selectedTile = tile;
            renderMatchGame(stage);
            return;
          }

          matchMoves++;
          if (selectedTile.pairId === tile.pairId && selectedTile.kind !== tile.kind) {
            selectedTile.matched = true;
            tile.matched = true;
            matchedCount++;
            matchCombo++;
            selectedTile = null;
            App.playSound('correct');
            if (matchedCount === 6) {
              const bonus = Math.max(40, 95 - matchMoves * 3);
              App.launchConfetti(80);
              App.addXP(bonus, `Paraphrase Blitz Cleared in ${matchMoves} moves!`);
              App.unlockBadge('match_champion');
            }
            renderMatchGame(stage);
          } else {
            matchCombo = 0;
            App.playSound('wrong');
            btn.classList.add('wrong-shake');
            setTimeout(() => { selectedTile = null; renderMatchGame(stage); }, 420);
          }
        });
      });
    }

    function renderGrammarClinic(stage) {
      stage.innerHTML = `
        <div class="stack-lg">
          <div class="grid-2">
            ${window.IELTSData.GRAMMAR_LESSONS.map(g => `
              <div class="card">
                <h3 class="card-title" style="font-size:1rem;"><i class="fa-solid fa-sparkles" style="color:#a78bfa"></i> ${g.title}</h3>
                <p style="font-size:0.86rem;color:var(--text-2);margin-top:6px;">${g.rule}</p>
                <div style="margin-top:10px;padding:9px 12px;border-radius:10px;background:rgba(16,185,129,0.12);border-left:3px solid #10b981;font-size:0.86rem;">
                  <strong>✓ Band 9:</strong> ${g.good}
                </div>
                <div style="margin-top:7px;padding:9px 12px;border-radius:10px;background:rgba(239,68,68,0.1);border-left:3px solid #ef4444;font-size:0.84rem;">
                  <strong>✗ Common Trap:</strong> ${g.bad}
                </div>
                <div class="bn-note">${g.bn}</div>
              </div>
            `).join('')}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title"><i class="fa-solid fa-stethoscope" style="color:#34d399"></i> Band 8.5+ Grammar Error-Fixer Quiz</h3>
              <div class="row-wrap">
                <button class="btn btn-ghost btn-sm" id="btn-reset-gram"><i class="fa-solid fa-rotate-left"></i> Reset Quiz</button>
                <button class="btn btn-emerald btn-sm" id="btn-grade-gram"><i class="fa-solid fa-check-double"></i> Check Grammar</button>
              </div>
            </div>
            <div class="stack-md">
              ${window.IELTSData.GRAMMAR_QUIZ.map((item, qIdx) => `
                <div class="q-card" id="gq-${qIdx}">
                  <div style="font-weight:700;">${item.q}</div>
                  <div class="q-options">
                    ${item.options.map((opt, oIdx) => `
                      <button class="q-opt-btn ${gramAnswers[qIdx] === oIdx ? 'selected' : ''}" data-gq="${qIdx}" data-go="${oIdx}">
                        <span class="pill">${String.fromCharCode(65 + oIdx)}</span>
                        <span>${opt}</span>
                      </button>`).join('')}
                  </div>
                  <div class="q-explain" id="gexp-${qIdx}" style="display:none;"></div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      stage.querySelectorAll('[data-gq]').forEach(btn => {
        btn.addEventListener('click', () => {
          App.playSound('click');
          const qi = parseInt(btn.dataset.gq, 10);
          const oi = parseInt(btn.dataset.go, 10);
          gramAnswers[qi] = oi;
          stage.querySelectorAll(`[data-gq="${qi}"]`).forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      });

      document.getElementById('btn-reset-gram').addEventListener('click', () => {
        gramAnswers = {};
        App.playSound('click');
        renderGrammarClinic(stage);
        App.showToast('Grammar quiz reset!', 'info');
      });

      document.getElementById('btn-grade-gram').addEventListener('click', () => {
        let correct = 0;
        window.IELTSData.GRAMMAR_QUIZ.forEach((item, i) => {
          const ok = gramAnswers[i] === item.correct;
          if (ok) correct++;
          else App.logMistake('Grammar', item.q, gramAnswers[i] != null ? item.options[gramAnswers[i]] : '(none)', item.options[item.correct], item.explain);
          const card = document.getElementById(`gq-${i}`);
          card.classList.remove('is-correct', 'is-wrong');
          card.classList.add(ok ? 'is-correct' : 'is-wrong');
          const exp = document.getElementById(`gexp-${i}`);
          exp.style.display = 'block';
          exp.innerHTML = `${ok ? '<strong style="color:#10b981">✓ Spot on!</strong>' : `<strong style="color:#ef4444">✗ Correct: ${String.fromCharCode(65 + item.correct)}</strong>`} — ${item.explain}`;
        });
        const pct = Math.round((correct / window.IELTSData.GRAMMAR_QUIZ.length) * 100);
        if (pct >= 80) {
          App.launchConfetti(60);
          App.addXP(65, `Grammar Clinic Mastered (${pct}%)`);
          App.unlockBadge('grammar_guru');
        } else {
          App.addXP(20, `Grammar Quiz Completed (${pct}%)`);
        }
      });
    }

    render();
  };

  /* =======================================================
     2. FULL EXPRESS IELTS MOCK EXAM & CERTIFICATE
     ======================================================= */
  App.views.mock = function (container) {
    let step = 0; // 0=intro, 1=listening, 2=reading, 3=writing, 4=speaking, 5=certificate
    let mockScores = { L: 6.5, R: 6.5, W: 6.5, S: 6.5 };
    let secElapsed = 0;

    function render() {
      App.clearAllTimers();
      if (step >= 1 && step <= 4) {
        App.registerInterval(setInterval(() => {
          secElapsed++;
          const el = document.getElementById('mock-elapsed');
          if (el) el.textContent = `${String(Math.floor(secElapsed / 60)).padStart(2, '0')}:${String(secElapsed % 60).padStart(2, '0')}`;
        }, 1000));
      }

      if (step === 0) {
        container.innerHTML = `
          <div class="stack-lg view-fade">
            <div class="card" style="text-align:center;padding:34px 22px;">
              <span class="pill pill-indigo">Express 4-Skill Timed Simulation</span>
              <h2 style="font-family:var(--font-display);font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800;margin-top:12px;">Full IELTS Express Mock Exam</h2>
              <p style="max-width:620px;margin:10px auto 0;color:var(--text-2);">
                Experience all four IELTS modules back-to-back (Listening → Reading → Writing → Speaking) in a focused 10-minute simulation and receive an official-style <strong>Visual Band Score Certificate</strong>.
              </p>
              <div class="grid-4" style="margin:24px 0;">
                <div class="quest-item" style="flex-direction:column;"><i class="fa-solid fa-headphones" style="color:#22d3ee;font-size:1.3rem;"></i><strong>1. Listening</strong><small style="color:var(--text-3);">Audio + 3 Qs</small></div>
                <div class="quest-item" style="flex-direction:column;"><i class="fa-solid fa-book-open" style="color:#fbbf24;font-size:1.3rem;"></i><strong>2. Reading</strong><small style="color:var(--text-3);">Passage + 3 Qs</small></div>
                <div class="quest-item" style="flex-direction:column;"><i class="fa-solid fa-pen-nib" style="color:#34d399;font-size:1.3rem;"></i><strong>3. Writing</strong><small style="color:var(--text-3);">Mini Essay</small></div>
                <div class="quest-item" style="flex-direction:column;"><i class="fa-solid fa-microphone" style="color:#f472b6;font-size:1.3rem;"></i><strong>4. Speaking</strong><small style="color:var(--text-3);">Cue Card Check</small></div>
              </div>
              <button class="btn btn-primary" id="btn-start-mock" style="padding:13px 28px;font-size:1rem;"><i class="fa-solid fa-play"></i> Launch Mock Exam Now</button>
            </div>
          </div>`;
        document.getElementById('btn-start-mock').addEventListener('click', () => {
          secElapsed = 0;
          step = 1;
          render();
        });
        return;
      }

      if (step === 5) {
        const overall = App.roundIELTSBand((mockScores.L + mockScores.R + mockScores.W + mockScores.S) / 4);
        container.innerHTML = `
          <div class="stack-lg view-fade">
            <div class="certificate-frame">
              <div class="pill pill-amber" style="margin-bottom:10px;"><i class="fa-solid fa-crown"></i> IELTS MASTERY QUEST CERTIFICATE</div>
              <h2 style="font-family:var(--font-display);font-size:1.9rem;font-weight:800;">Official Practice Test Report Form</h2>
              <p style="opacity:0.8;font-size:0.88rem;margin-top:4px;">Completed on ${new Date().toLocaleDateString()} • Track: ${App.state.track.toUpperCase()} • Time: ${Math.floor(secElapsed / 60)}m ${secElapsed % 60}s</p>

              <div class="grid-2" style="align-items:center;margin:24px 0;text-align:left;">
                <div style="text-align:center;">
                  <div style="font-size:0.82rem;text-transform:uppercase;letter-spacing:0.1em;opacity:0.75;">Overall Band Score</div>
                  <div class="big-band-num" style="font-size:4.2rem;">${overall.toFixed(1)}</div>
                  <div class="grid-2" style="margin-top:16px;gap:10px;">
                    <div class="quest-item" style="background:rgba(255,255,255,0.08);"><span>Listening</span><strong style="color:#38bdf8;">${mockScores.L.toFixed(1)}</strong></div>
                    <div class="quest-item" style="background:rgba(255,255,255,0.08);"><span>Reading</span><strong style="color:#fbbf24;">${mockScores.R.toFixed(1)}</strong></div>
                    <div class="quest-item" style="background:rgba(255,255,255,0.08);"><span>Writing</span><strong style="color:#34d399;">${mockScores.W.toFixed(1)}</strong></div>
                    <div class="quest-item" style="background:rgba(255,255,255,0.08);"><span>Speaking</span><strong style="color:#f472b6;">${mockScores.S.toFixed(1)}</strong></div>
                  </div>
                </div>
                <div class="radar-box">
                  ${App.buildRadarSVG([mockScores.L, mockScores.R, mockScores.W, mockScores.S])}
                </div>
              </div>

              <div class="row-wrap" style="justify-content:center;">
                <button class="btn btn-primary" onclick="window.print()"><i class="fa-solid fa-print"></i> Print / Save PDF</button>
                <button class="btn btn-cyan" id="btn-retake-mock"><i class="fa-solid fa-rotate-right"></i> Retake Mock</button>
                <button class="btn btn-ghost" style="color:#fff;" id="btn-back-dash">Return to Dashboard</button>
              </div>
            </div>
          </div>`;
        document.getElementById('btn-retake-mock').addEventListener('click', () => { step = 0; render(); });
        document.getElementById('btn-back-dash').addEventListener('click', () => App.navigate('dashboard'));
        return;
      }

      // Active Exam Steps 1..4
      const titles = ['', 'Section 1/4: Listening', 'Section 2/4: Reading', 'Section 3/4: Writing', 'Section 4/4: Speaking'];
      container.innerHTML = `
        <div class="stack-lg view-fade">
          <div class="card" style="padding:14px 20px;">
            <div class="row-wrap" style="justify-content:space-between;">
              <strong>${titles[step]}</strong>
              <div class="row-wrap">
                <span class="pill pill-amber"><i class="fa-solid fa-stopwatch"></i> <span id="mock-elapsed">00:00</span></span>
                <span class="pill pill-indigo">Step ${step} of 4</span>
                <button class="btn btn-ghost btn-sm" id="btn-restart-mock-mid"><i class="fa-solid fa-rotate-left"></i> Restart</button>
              </div>
            </div>
            <div class="meter-bar" style="margin-top:10px;"><div class="meter-fill" style="width:${step * 25}%;background:linear-gradient(90deg,#6366f1,#06b6d4);"></div></div>
          </div>
          <div id="mock-step-body" class="card"></div>
        </div>`;

      const body = document.getElementById('mock-step-body');
      document.getElementById('btn-restart-mock-mid').addEventListener('click', () => {
        if (confirm('Restart the Full IELTS Mock Exam from Section 1?')) {
          secElapsed = 0;
          step = 0;
          render();
        }
      });
      if (step === 1) renderMockListening(body);
      else if (step === 2) renderMockReading(body);
      else if (step === 3) renderMockWriting(body);
      else if (step === 4) renderMockSpeaking(body);
    }

    function renderMockListening(body) {
      const audioText = 'Attention library visitors. The Science Reading Room on Floor 3 will close early at 5:30 PM today for lighting upgrades. Students needing quiet study space may use the Innovation Hall, which remains open until midnight. Please remember that bottled water is allowed, though hot coffee must remain in the lobby cafe.';
      body.innerHTML = `
        <h3 class="card-title" style="margin-bottom:10px;"><i class="fa-solid fa-headphones" style="color:#22d3ee"></i> Campus Library Announcement</h3>
        <div class="row-wrap" style="margin-bottom:16px;">
          <button class="btn btn-cyan" id="ml-play"><i class="fa-solid fa-play"></i> Play Announcement</button>
          <button class="btn btn-ghost btn-sm" id="ml-stop"><i class="fa-solid fa-stop"></i> Stop</button>
        </div>
        <div class="stack-md">
          <div class="q-card"><label style="font-weight:700;">1. What floor is the Science Reading Room located on? (NUMBER)</label><input class="q-text-input" id="ml-1" style="margin-top:8px;" placeholder="e.g. 3"></div>
          <div class="q-card"><label style="font-weight:700;">2. What time does it close today? (e.g. 5:30)</label><input class="q-text-input" id="ml-2" style="margin-top:8px;" placeholder="e.g. 5:30"></div>
          <div class="q-card"><label style="font-weight:700;">3. Which beverage is allowed inside the quiet study space? (ONE WORD)</label><input class="q-text-input" id="ml-3" style="margin-top:8px;" placeholder="e.g. water"></div>
        </div>
        <div style="margin-top:18px;text-align:right;">
          <button class="btn btn-primary" id="ml-next">Continue to Reading <i class="fa-solid fa-arrow-right"></i></button>
        </div>`;

      document.getElementById('ml-play').addEventListener('click', () => App.speakText(audioText, 0.96, 'en-GB'));
      document.getElementById('ml-stop').addEventListener('click', () => App.stopSpeech());
      document.getElementById('ml-next').addEventListener('click', () => {
        let c = 0;
        if ((document.getElementById('ml-1').value || '').trim().includes('3')) c++;
        if ((document.getElementById('ml-2').value || '').trim().includes('5:30') || (document.getElementById('ml-2').value || '').trim().includes('5.30')) c++;
        if ((document.getElementById('ml-3').value || '').trim().toLowerCase().includes('water')) c++;
        mockScores.L = [5.0, 6.5, 7.5, 8.5][c];
        step = 2;
        render();
      });
    }

    function renderMockReading(body) {
      body.innerHTML = `
        <h3 class="card-title" style="margin-bottom:10px;"><i class="fa-solid fa-book-open" style="color:#fbbf24"></i> Express Reading Passage: Vertical Forests</h3>
        <p style="padding:14px;border-radius:12px;background:var(--bg-input);line-height:1.78;margin-bottom:16px;">
          Designed by architect Stefano Boeri in Milan, the Bosco Verticale comprises two residential towers housing over 800 trees and 15,000 perennials across cantilevered concrete balconies. Beyond absorbing roughly 30 metric tons of carbon dioxide annually, the dense foliage filters fine urban dust particles and lowers summer interior temperatures by up to three degrees Celsius. Maintenance, however, requires specialized arborists who abseil down the facade twice each year to prune branches safely.
        </p>
        <div class="stack-md">
          <div class="q-card">
            <label style="font-weight:700;">1. Bosco Verticale absorbs around 30 metric tons of CO₂ every year.</label>
            <select class="styled-select" id="mr-1" style="margin-top:8px;"><option value="">Select...</option><option value="T">TRUE</option><option value="F">FALSE</option><option value="NG">NOT GIVEN</option></select>
          </div>
          <div class="q-card">
            <label style="font-weight:700;">2. Residents prune the balcony trees themselves every weekend.</label>
            <select class="styled-select" id="mr-2" style="margin-top:8px;"><option value="">Select...</option><option value="T">TRUE</option><option value="F">FALSE</option><option value="NG">NOT GIVEN</option></select>
          </div>
          <div class="q-card">
            <label style="font-weight:700;">3. The towers are the tallest residential skyscrapers in Italy.</label>
            <select class="styled-select" id="mr-3" style="margin-top:8px;"><option value="">Select...</option><option value="T">TRUE</option><option value="F">FALSE</option><option value="NG">NOT GIVEN</option></select>
          </div>
        </div>
        <div style="margin-top:18px;text-align:right;">
          <button class="btn btn-primary" id="mr-next">Continue to Writing <i class="fa-solid fa-arrow-right"></i></button>
        </div>`;

      document.getElementById('mr-next').addEventListener('click', () => {
        let c = 0;
        if (document.getElementById('mr-1').value === 'T') c++;
        if (document.getElementById('mr-2').value === 'F') c++;
        if (document.getElementById('mr-3').value === 'NG') c++;
        mockScores.R = [5.0, 6.5, 7.5, 8.5][c];
        step = 3;
        render();
      });
    }

    function renderMockWriting(body) {
      body.innerHTML = `
        <h3 class="card-title" style="margin-bottom:10px;"><i class="fa-solid fa-pen-nib" style="color:#34d399"></i> Express Writing Task 2</h3>
        <p style="padding:12px;border-radius:12px;background:var(--bg-input);border-left:4px solid #10b981;font-weight:600;margin-bottom:12px;">
          Prompt: Should public transport in major cities be completely free of charge to reduce car pollution? Write a concise response (target 80+ words for Express Mock).
        </p>
        <textarea id="mw-text" class="styled-textarea" style="min-height:190px;" placeholder="Write your thesis, main argument, example, and conclusion..."></textarea>
        <div class="row-wrap" style="justify-content:space-between;margin-top:12px;">
          <span class="pill pill-emerald" id="mw-wc">Words: 0</span>
          <button class="btn btn-primary" id="mw-next">Continue to Speaking <i class="fa-solid fa-arrow-right"></i></button>
        </div>`;

      const ta = document.getElementById('mw-text');
      ta.addEventListener('input', () => {
        const w = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
        document.getElementById('mw-wc').textContent = `Words: ${w}`;
      });

      document.getElementById('mw-next').addEventListener('click', () => {
        const text = ta.value.trim();
        const wc = text ? text.split(/\s+/).length : 0;
        const lower = text.toLowerCase();
        const linkers = window.IELTSData.COHESIVE_DEVICES.filter(d => lower.includes(d)).length;
        let band = 5.5;
        if (wc >= 60) band += 0.5;
        if (wc >= 90) band += 1.0;
        if (linkers >= 2) band += 0.5;
        if (linkers >= 4) band += 0.5;
        mockScores.W = Math.min(8.5, band);
        step = 4;
        render();
      });
    }

    function renderMockSpeaking(body) {
      body.innerHTML = `
        <h3 class="card-title" style="margin-bottom:10px;"><i class="fa-solid fa-microphone-lines" style="color:#f472b6"></i> Express Speaking Assessment</h3>
        <div class="cue-card-box" style="margin-bottom:16px;">
          <strong>Speak aloud for 60 seconds on this topic:</strong>
          <p style="margin-top:6px;font-size:1.05rem;font-weight:700;">"Describe a positive change you would like to make in your daily routine and explain how it would benefit you."</p>
        </div>
        <div class="stack-md">
          <div class="range-row">
            <div class="range-label-row"><span>Self-Rate Your Fluency, Vocabulary & Clarity</span><strong id="ms-val" class="pill pill-rose">7.0</strong></div>
            <input type="range" class="styled-range" id="ms-range" min="5" max="9" step="0.5" value="7">
          </div>
        </div>
        <div style="margin-top:20px;text-align:right;">
          <button class="btn btn-emerald" id="ms-finish"><i class="fa-solid fa-award"></i> Finish Exam & Generate Band Certificate</button>
        </div>`;

      const rng = document.getElementById('ms-range');
      rng.addEventListener('input', () => { document.getElementById('ms-val').textContent = parseFloat(rng.value).toFixed(1); });

      document.getElementById('ms-finish').addEventListener('click', () => {
        mockScores.S = parseFloat(rng.value);
        const overall = App.roundIELTSBand((mockScores.L + mockScores.R + mockScores.W + mockScores.S) / 4);
        App.state.skills.listening.band = Math.max(App.state.skills.listening.band, mockScores.L);
        App.state.skills.reading.band   = Math.max(App.state.skills.reading.band, mockScores.R);
        App.state.skills.writing.band   = Math.max(App.state.skills.writing.band, mockScores.W);
        App.state.skills.speaking.band  = Math.max(App.state.skills.speaking.band, mockScores.S);
        App.state.mockHistory.push({ date: new Date().toLocaleDateString(), overall, scores: { ...mockScores } });
        App.launchConfetti(110);
        App.addXP(150, `Full IELTS Mock Exam Completed (Band ${overall.toFixed(1)})`);
        App.unlockBadge('mock_conqueror');
        App.saveState();
        step = 5;
        render();
      });
    }

    render();
  };

  /* =======================================================
     3. TROPHIES, LEVEL LADDER & PROGRESS BACKUP VIEW
     ======================================================= */
  App.views.achievements = function (container) {
    const st = App.state;
    const lv = App.getLevelInfo(st.xp);

    container.innerHTML = `
      <div class="stack-lg view-fade">
        <div class="grid-2">
          <div class="card">
            <h3 class="card-title"><i class="fa-solid fa-stairs" style="color:#38bdf8"></i> IELTS Mastery Rank Ladder</h3>
            <p class="card-subtitle" style="margin-bottom:14px;">Current Rank: <strong>Lv ${lv.current.level} — ${lv.current.title}</strong> (${st.xp} XP)</p>
            <div class="stack-md">
              ${window.IELTSData.LEVELS.map(l => {
                const reached = st.xp >= l.minXP;
                return `
                  <div class="quest-item ${reached ? 'done' : ''}">
                    <div><strong>Lv ${l.level}: ${l.title}</strong></div>
                    <span class="pill ${reached ? 'pill-emerald' : ''}">${l.minXP} XP</span>
                  </div>`;
              }).join('')}
            </div>
          </div>

          <div class="card">
            <h3 class="card-title"><i class="fa-solid fa-sliders" style="color:#a78bfa"></i> Goal & Local Data Manager</h3>
            <p class="card-subtitle" style="margin-bottom:14px;">Zero backend — your entire progress is stored safely in your browser.</p>
            <div class="stack-md">
              <div class="range-row">
                <div class="range-label-row"><span>Your Target IELTS Band</span><strong id="tband-val" class="pill pill-indigo">${st.targetBand.toFixed(1)}</strong></div>
                <input type="range" class="styled-range" id="tband-range" min="6" max="9" step="0.5" value="${st.targetBand}">
              </div>
              <div class="row-wrap" style="margin-top:8px;">
                <button class="btn btn-primary btn-sm" id="btn-export-json"><i class="fa-solid fa-download"></i> Export Progress Backup</button>
                <label class="btn btn-ghost btn-sm" style="cursor:pointer;">
                  <i class="fa-solid fa-upload"></i> Import Backup
                  <input type="file" id="inp-import-json" accept=".json" hidden>
                </label>
                <button class="btn btn-ghost btn-sm" id="btn-reset-all" style="color:#ef4444;"><i class="fa-solid fa-trash"></i> Reset Progress</button>
              </div>
              <div class="bn-note">কোনো সার্ভার বা লগইন ছাড়াই আপনার সব প্রগ্রেস ব্রাউজারে সেভ থাকে। চাইলে ব্যাকআপ ফাইল ডাউনলোড করে অন্য ডিভাইসেও নিতে পারবেন!</div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title"><i class="fa-solid fa-trophy" style="color:#facc15"></i> Unlockable Mastery Trophies</h3>
              <p class="card-subtitle">${st.unlockedBadges.length} of ${window.IELTSData.BADGES.length} Trophies Unlocked</p>
            </div>
          </div>
          <div class="grid-4">
            ${window.IELTSData.BADGES.map(b => {
              const unlocked = st.unlockedBadges.includes(b.id);
              return `
                <div class="trophy-card ${unlocked ? 'unlocked' : 'locked'}">
                  <div class="trophy-icon"><i class="fa-solid ${b.icon}"></i></div>
                  <strong style="font-size:0.95rem;">${b.name}</strong>
                  <p style="font-size:0.78rem;color:var(--text-3);margin-top:4px;">${b.desc}</p>
                  <div class="bn-inline" style="font-size:0.74rem;color:#818cf8;margin-top:4px;">${b.bn}</div>
                  <div style="margin-top:8px;">
                    <span class="pill ${unlocked ? 'pill-emerald' : ''}">${unlocked ? 'Unlocked' : 'Locked'}</span>
                  </div>
                </div>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    document.getElementById('tband-range').addEventListener('input', e => {
      App.state.targetBand = parseFloat(e.target.value);
      document.getElementById('tband-val').textContent = App.state.targetBand.toFixed(1);
      App.saveState();
    });

    document.getElementById('btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(App.state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ielts-quest-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      App.showToast('Progress backup downloaded!', 'success');
    });

    document.getElementById('inp-import-json').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          if (typeof imported.xp === 'number') {
            App.state = Object.assign(App.state, imported);
            App.saveState();
            App.showToast('Progress restored successfully!', 'success');
            App.views.achievements(container);
          }
        } catch (err) {
          App.showToast('Invalid backup JSON file.', 'warn');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('btn-reset-all').addEventListener('click', () => {
      if (confirm('Reset all IELTS Quest XP, badges, and saved drafts?')) {
        localStorage.removeItem('ielts_mastery_quest_v1');
        location.reload();
      }
    });
  };
})(window.IELTSApp);
