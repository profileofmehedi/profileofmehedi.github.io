/* =========================================================
   IELTS Mastery Quest — Listening Lab & Reading Arena Modules
   ========================================================= */
window.IELTSApp = window.IELTSApp || {};
window.IELTSApp.views = window.IELTSApp.views || {};

(function (App) {
  /* =======================================================
     1. LISTENING LAB VIEW (Parts 1-4 + Interactive Map)
     ======================================================= */
  App.views.listening = function (container) {
    let activePartId = 'part2';
    let partFilter = 'all'; // all | p1 | p2 | p3 | p4
    let accent = 'en-GB';
    let rate = 1.0;
    let showTranscript = false;
    let activeLineIdx = -1;
    let mapAssignments = {}; // { A: 'Innovation Library', ... }
    let selectedLandmark = null;
    let mcqAnswers = {};
    let graded = false;

    function render() {
      App.stopSpeech();
      const parts = window.IELTSData.LISTENING_PARTS;
      const filteredParts = parts.filter(p => {
        if (partFilter === 'all') return true;
        const lbl = p.partLabel.toLowerCase();
        if (partFilter === 'p1') return lbl.startsWith('part 1');
        if (partFilter === 'p2') return lbl.startsWith('part 2');
        if (partFilter === 'p3') return lbl.startsWith('part 3');
        if (partFilter === 'p4') return lbl.startsWith('part 4');
        return true;
      });
      let part = filteredParts.find(p => p.id === activePartId) || filteredParts[0] || parts[0];
      activePartId = part.id;
      const curIdx = filteredParts.findIndex(p => p.id === part.id);
      const doneCount = App.state.skills.listening.completedParts.length;

      container.innerHTML = `
        <div class="stack-lg view-fade">
          <!-- Sleek 20-Set Listening Practice Navigator -->
          <div class="card" style="padding:16px;">
            <div class="row-wrap" style="justify-content:space-between;margin-bottom:12px;">
              <div class="row-wrap">
                <button class="btn btn-sm ${partFilter === 'all' ? 'btn-primary' : 'btn-ghost'}" data-lfilt="all">All (${parts.length})</button>
                <button class="btn btn-sm ${partFilter === 'p1' ? 'btn-cyan' : 'btn-ghost'}" data-lfilt="p1">Part 1</button>
                <button class="btn btn-sm ${partFilter === 'p2' ? 'btn-cyan' : 'btn-ghost'}" data-lfilt="p2">Part 2 (Map)</button>
                <button class="btn btn-sm ${partFilter === 'p3' ? 'btn-cyan' : 'btn-ghost'}" data-lfilt="p3">Part 3</button>
                <button class="btn btn-sm ${partFilter === 'p4' ? 'btn-cyan' : 'btn-ghost'}" data-lfilt="p4">Part 4</button>
              </div>
              <div class="row-wrap">
                <span class="pill pill-emerald">Done: ${doneCount}/${parts.length}</span>
                <button class="btn btn-ghost btn-sm" id="open-listen-tips-btn"><i class="fa-solid fa-lightbulb"></i> Traps & Tips</button>
              </div>
            </div>

            <div class="row-wrap" style="margin-bottom:12px;">
              <button class="btn btn-ghost btn-sm" id="l-prev-set"><i class="fa-solid fa-chevron-left"></i> Prev</button>
              <select id="l-set-select" class="styled-select" style="flex:1;min-width:210px;padding:8px 12px;font-weight:700;">
                ${filteredParts.map((p, i) => {
                  const done = App.state.skills.listening.completedParts.includes(p.id);
                  return `<option value="${p.id}" ${p.id === activePartId ? 'selected' : ''}>${done ? '✓ ' : ''}Set ${i + 1}: ${p.partLabel.split('•')[0].trim()} — ${p.title}</option>`;
                }).join('')}
              </select>
              <button class="btn btn-primary btn-sm" id="l-next-set">Next <i class="fa-solid fa-chevron-right"></i></button>
            </div>

            <div class="row-wrap" style="gap:6px;">
              ${filteredParts.map((p, i) => {
                const done = App.state.skills.listening.completedParts.includes(p.id);
                const isAct = p.id === activePartId;
                return `<button class="btn btn-sm ${isAct ? 'btn-primary' : done ? 'btn-emerald' : 'btn-ghost'}" data-part="${p.id}" style="min-width:36px;padding:5px 9px;font-size:0.78rem;" title="${p.title}">${i + 1}${p.type === 'map' ? '🗺' : ''}${done && !isAct ? '✓' : ''}</button>`;
              }).join('')}
            </div>
          </div>

          <!-- Audio Studio Player -->
          <section class="audio-studio-card">
            <div class="card-header" style="margin-bottom:12px;">
              <div>
                <span class="pill pill-sky">${part.partLabel}</span>
                <h2 class="card-title" style="margin-top:6px;">${part.title}</h2>
                <p class="card-subtitle">${part.subtitle}</p>
              </div>
              <div class="row-wrap">
                <select id="listen-accent" class="styled-select" style="width:auto;padding:7px 12px;font-size:0.82rem;">
                  <option value="en-GB" ${accent === 'en-GB' ? 'selected' : ''}>British Accent (UK)</option>
                  <option value="en-AU" ${accent === 'en-AU' ? 'selected' : ''}>Australian Accent (AU)</option>
                  <option value="en-US" ${accent === 'en-US' ? 'selected' : ''}>American Accent (US)</option>
                </select>
                <select id="listen-speed" class="styled-select" style="width:auto;padding:7px 12px;font-size:0.82rem;">
                  <option value="0.85" ${rate === 0.85 ? 'selected' : ''}>0.85x Slow</option>
                  <option value="1" ${rate === 1 ? 'selected' : ''}>1.0x Exam Speed</option>
                  <option value="1.15" ${rate === 1.15 ? 'selected' : ''}>1.15x Fast</option>
                </select>
              </div>
            </div>

            <div class="bn-note" style="margin-top:0;margin-bottom:12px;">${part.bn}</div>

            <canvas id="listen-wave" class="wave-canvas"></canvas>

            <div class="audio-controls">
              <button id="btn-play-audio" class="btn btn-cyan"><i class="fa-solid fa-play"></i> Play Exam Audio</button>
              <button id="btn-pause-audio" class="btn btn-ghost"><i class="fa-solid fa-pause"></i> Pause / Resume</button>
              <button id="btn-stop-audio" class="btn btn-ghost"><i class="fa-solid fa-stop"></i> Stop</button>
              <button id="btn-test-audio" class="btn btn-ghost btn-sm" title="Play quick sound test"><i class="fa-solid fa-volume-high"></i> Test Sound</button>
              <button id="btn-toggle-transcript" class="btn btn-ghost">
                <i class="fa-solid fa-closed-captioning"></i> ${showTranscript ? 'Hide Transcript' : 'Show Transcript'}
              </button>
              <select id="listen-engine" class="styled-select" style="width:auto;padding:7px 10px;font-size:0.78rem;" title="Switch HD Online MP3 vs Offline Browser TTS">
                <option value="hd" ${(App.state.audioEngine || 'hd') === 'hd' ? 'selected' : ''}>Engine: HD Natural Voice (MP3)</option>
                <option value="browser" ${App.state.audioEngine === 'browser' ? 'selected' : ''}>Engine: Browser Offline Voice</option>
              </select>
              <select id="listen-voice" class="styled-select" style="width:auto;max-width:190px;padding:7px 10px;font-size:0.78rem;display:${App.state.audioEngine === 'browser' ? 'inline-block' : 'none'};" title="Select installed system voice">
                <option value="auto">Voice: Auto (OS Default)</option>
                ${App.getEnglishVoices().map(v => `<option value="${v.name.replace(/"/g, '&quot;')}" ${App.state.preferredVoice === v.name ? 'selected' : ''}>${v.name} (${v.lang})</option>`).join('')}
              </select>
              <span id="audio-status-pill" class="pill pill-indigo" style="margin-left:auto;">Ready • ${part.audioLines.length} segments</span>
            </div>

            <div id="listen-transcript" class="transcript-box" style="display:${showTranscript ? 'block' : 'none'};">
              <div style="font-size:0.76rem;color:var(--text-3);margin-bottom:8px;"><i class="fa-solid fa-hand-pointer"></i> Tip: Click any line below to play audio starting from that exact line!</div>
              ${part.audioLines.map((line, i) => `
                <div class="transcript-line ${i === activeLineIdx ? 'speaking-now' : ''}" data-line="${i}" style="cursor:pointer;" title="Click to play from line ${i + 1}">
                  <strong style="color:#38bdf8;">${line.speaker}:</strong> ${line.text}
                </div>
              `).join('')}
            </div>
          </section>

          <!-- Practice Workspace (Map OR Form OR MCQ) -->
          <section class="card">
            ${part.type === 'map' ? renderMapWorkspace(part) : part.type === 'mcq' ? renderMCQWorkspace(part) : renderFormWorkspace(part)}
          </section>
        </div>
      `;

      // Start animated waveform canvas
      const waveCanvas = document.getElementById('listen-wave');
      App.startWaveCanvas(waveCanvas, () => App.speechState.playing && !App.speechState.paused, '#22d3ee');

      const switchListenSet = (newId) => {
        activePartId = newId;
        graded = false;
        mapAssignments = {};
        selectedLandmark = null;
        mcqAnswers = {};
        activeLineIdx = -1;
        render();
      };

      container.querySelectorAll('[data-lfilt]').forEach(btn => {
        btn.addEventListener('click', () => { partFilter = btn.dataset.lfilt; render(); });
      });
      container.querySelectorAll('[data-part]').forEach(btn => {
        btn.addEventListener('click', () => switchListenSet(btn.dataset.part));
      });
      document.getElementById('l-set-select').addEventListener('change', e => switchListenSet(e.target.value));
      document.getElementById('l-prev-set').addEventListener('click', () => {
        const prev = filteredParts[(curIdx - 1 + filteredParts.length) % filteredParts.length];
        if (prev) switchListenSet(prev.id);
      });
      document.getElementById('l-next-set').addEventListener('click', () => {
        const next = filteredParts[(curIdx + 1) % filteredParts.length];
        if (next) switchListenSet(next.id);
      });

      // Strategy Tips modal
      document.getElementById('open-listen-tips-btn').addEventListener('click', () => {
        const html = `<div class="stack-md">${window.IELTSData.LISTENING_STRATEGIES.map(s => `
          <div class="quest-item" style="align-items:flex-start;">
            <span class="nav-icon c-sky"><i class="fa-solid ${s.icon}"></i></span>
            <div>
              <strong>${s.title}</strong>
              <p style="font-size:0.86rem;color:var(--text-2);margin-top:3px;">${s.body}</p>
              <div class="bn-inline" style="font-size:0.8rem;color:#38bdf8;margin-top:4px;">${s.bn}</div>
            </div>
          </div>`).join('')}</div>`;
        App.openModal('IELTS Listening Band 8.5+ Strategies & Traps', html);
      });

      // Audio Controls
      document.getElementById('listen-accent').addEventListener('change', e => { accent = e.target.value; });
      document.getElementById('listen-speed').addEventListener('change', e => { rate = parseFloat(e.target.value); });
      const engineSel = document.getElementById('listen-engine');
      const voiceSel = document.getElementById('listen-voice');
      if (engineSel) {
        engineSel.addEventListener('change', e => {
          App.state.audioEngine = e.target.value;
          App.saveState();
          if (voiceSel) voiceSel.style.display = e.target.value === 'browser' ? 'inline-block' : 'none';
          App.showToast(e.target.value === 'hd' ? 'Switched to HD Natural MP3 Voice!' : 'Switched to Offline Browser Voice!', 'info');
        });
      }
      if (voiceSel) {
        voiceSel.addEventListener('change', e => {
          App.state.preferredVoice = e.target.value;
          App.saveState();
          App.showToast('Voice preference saved!', 'info');
        });
      }
      const testBtn = document.getElementById('btn-test-audio');
      if (testBtn) {
        testBtn.addEventListener('click', () => {
          App.playSound('xp');
          App.speakText('Testing IELTS listening audio. One, two, three. You are ready to begin!', rate, accent);
        });
      }

      const startFromLine = (startIndex = 0) => {
        const statusEl = document.getElementById('audio-status-pill');
        App.playDialogue(part.audioLines, {
          accent, rate, startIndex,
          voiceName: App.state.preferredVoice || 'auto',
          onLine: (idx) => {
            activeLineIdx = idx;
            if (statusEl) statusEl.textContent = `Playing Segment ${idx + 1} / ${part.audioLines.length}`;
            container.querySelectorAll('.transcript-line').forEach(el => {
              const match = parseInt(el.dataset.line, 10) === idx;
              el.classList.toggle('speaking-now', match);
              if (match && showTranscript) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            });
          },
          onEnd: () => {
            activeLineIdx = -1;
            if (statusEl) statusEl.textContent = 'Audio Completed — Submit Your Answers!';
          }
        });
      };

      document.getElementById('btn-play-audio').addEventListener('click', () => startFromLine(0));

      document.getElementById('btn-pause-audio').addEventListener('click', () => {
        const statusEl = document.getElementById('audio-status-pill');
        if (!App.speechState.playing) return;
        if (App.speechState.paused) {
          App.resumeSpeech();
          if (statusEl) statusEl.textContent = `Resumed Segment ${activeLineIdx + 1} / ${part.audioLines.length}`;
        } else {
          App.pauseSpeech();
          if (statusEl) statusEl.textContent = 'Paused';
        }
      });

      document.getElementById('btn-stop-audio').addEventListener('click', () => {
        App.stopSpeech();
        const statusEl = document.getElementById('audio-status-pill');
        if (statusEl) statusEl.textContent = 'Stopped';
      });

      container.querySelectorAll('.transcript-line').forEach(el => {
        el.addEventListener('click', () => startFromLine(parseInt(el.dataset.line, 10)));
      });

      document.getElementById('btn-toggle-transcript').addEventListener('click', () => {
        showTranscript = !showTranscript;
        const box = document.getElementById('listen-transcript');
        box.style.display = showTranscript ? 'block' : 'none';
        document.getElementById('btn-toggle-transcript').innerHTML =
          `<i class="fa-solid fa-closed-captioning"></i> ${showTranscript ? 'Hide Transcript' : 'Show Interactive Transcript'}`;
      });

      // Wire interactive map or form or mcq handlers
      if (part.type === 'map') wireMapEvents(part);
      else if (part.type === 'mcq') wireMCQEvents(part);
      else wireFormEvents(part);
    }

    function renderMapWorkspace(part) {
      return `
        <div class="card-header">
          <div>
            <h3 class="card-title"><i class="fa-solid fa-map-pin" style="color:#38bdf8"></i> Step 1: Pick a Landmark → Step 2: Click Pin A–F on the Map</h3>
            <p class="card-subtitle">Or click any pin directly to inspect its compass direction</p>
          </div>
          <div class="row-wrap">
            <button id="btn-reset-map" class="btn btn-ghost btn-sm"><i class="fa-solid fa-rotate-left"></i> Reset Pins</button>
            <button id="btn-grade-map" class="btn btn-emerald btn-sm"><i class="fa-solid fa-check-double"></i> Check Map Answers</button>
          </div>
        </div>

        <!-- Landmark Chips Selector -->
        <div class="row-wrap" style="margin-bottom:16px;">
          ${part.landmarks.map(lm => {
            const usedBy = Object.keys(mapAssignments).find(k => mapAssignments[k] === lm);
            const active = selectedLandmark === lm;
            return `
              <button class="btn btn-sm ${active ? 'btn-primary' : usedBy ? 'btn-emerald' : 'btn-ghost'}" data-landmark="${lm}">
                ${usedBy ? `<span style="background:rgba(0,0,0,0.28);padding:1px 6px;border-radius:6px;">${usedBy}</span>` : ''}
                ${lm}
              </button>`;
          }).join('')}
        </div>

        <!-- Interactive Illustrated Map / Floor Plan -->
        <div class="interactive-stage" style="border-radius:20px;">
          ${part.mapSvg
            ? part.mapSvg
            : `<img class="stage-img" src="${part.mapImage}" alt="Interactive Map for ${part.title}" />`
          }

          <!-- Compass Rose Overlay -->
          <div style="position:absolute;top:14px;left:14px;width:54px;height:54px;border-radius:50%;background:rgba(6,11,25,0.82);border:1.5px solid rgba(56,189,248,0.6);display:grid;place-items:center;color:#fff;font-weight:800;font-size:0.75rem;backdrop-filter:blur(6px);">
            <div style="text-align:center;line-height:1.1;"><span style="color:#38bdf8;">N</span><br>W • E<br><span style="opacity:0.7;">S</span></div>
          </div>

          <!-- Start Reference Badge -->
          <div style="position:absolute;left:${(part.startPos && part.startPos.x) || 50}%;top:${(part.startPos && part.startPos.y) || 88}%;transform:translate(-50%,-50%);padding:4px 12px;border-radius:99px;background:rgba(245,158,11,0.94);color:#0f172a;font-weight:800;font-size:0.72rem;box-shadow:0 4px 12px rgba(0,0,0,0.4);white-space:nowrap;">
            <i class="fa-solid fa-location-dot"></i> ${part.startLabel || 'Main Entrance Gate (Start)'}
          </div>

          <!-- Clickable Pins A-F -->
          ${part.mapPins.map(pin => {
            const assigned = mapAssignments[pin.code];
            let cls = 'map-marker';
            if (graded) {
              cls += assigned === pin.correctLandmark ? ' correct' : ' wrong';
            } else if (assigned) {
              cls += ' assigned';
            }
            return `
              <button class="${cls}" data-pin="${pin.code}" style="left:${pin.x}%; top:${pin.y}%;" title="Pin ${pin.code}: ${pin.hint}">
                ${pin.code}
                ${assigned ? `<span class="map-marker-tag">${assigned}</span>` : ''}
              </button>`;
          }).join('')}
        </div>

        <div id="map-feedback" style="margin-top:16px;"></div>
      `;
    }

    function wireMapEvents(part) {
      container.querySelectorAll('[data-landmark]').forEach(btn => {
        btn.addEventListener('click', () => {
          App.playSound('click');
          selectedLandmark = btn.dataset.landmark;
          render();
        });
      });

      container.querySelectorAll('[data-pin]').forEach(btn => {
        btn.addEventListener('click', () => {
          const code = btn.dataset.pin;
          if (!selectedLandmark) {
            const pin = part.mapPins.find(p => p.code === code);
            App.showToast(`Pin ${code}: Select a landmark button above first! (${pin.hint})`, 'info');
            return;
          }
          // Remove duplicate placement if already placed elsewhere
          Object.keys(mapAssignments).forEach(k => {
            if (mapAssignments[k] === selectedLandmark) delete mapAssignments[k];
          });
          mapAssignments[code] = selectedLandmark;
          App.playSound('click');
          // Auto-select next unassigned landmark for super smooth UX!
          const nextUnassigned = part.landmarks.find(lm => !Object.values(mapAssignments).includes(lm));
          selectedLandmark = nextUnassigned || null;
          graded = false;
          render();
        });
      });

      document.getElementById('btn-reset-map').addEventListener('click', () => {
        mapAssignments = {};
        selectedLandmark = part.landmarks[0];
        graded = false;
        render();
      });

      document.getElementById('btn-grade-map').addEventListener('click', () => {
        graded = true;
        let correct = 0;
        part.mapPins.forEach(pin => {
          if (mapAssignments[pin.code] === pin.correctLandmark) correct++;
        });
        const pct = Math.round((correct / part.mapPins.length) * 100);
        render();
        const fb = document.getElementById('map-feedback');
        fb.innerHTML = `
          <div class="q-explain" style="border-left-color:${pct >= 80 ? '#10b981' : '#f59e0b'};">
            <strong>Map Score: ${correct} / ${part.mapPins.length} (${pct}%)</strong>
            <div style="margin-top:8px;display:grid;gap:4px;">
              ${part.mapPins.map(p => `
                <div><strong>Pin ${p.code}:</strong> ${p.correctLandmark}
                  ${mapAssignments[p.code] === p.correctLandmark
                    ? '<span style="color:#10b981;">✓ Correct</span>'
                    : `<span style="color:#ef4444;">✗ Yours: ${mapAssignments[p.code] || 'None'} (${p.hint})</span>`}
                </div>`).join('')}
            </div>
          </div>`;
        recordListeningResult(part.id, pct, true);
      });
    }

    function renderFormWorkspace(part) {
      return `
        <div class="card-header">
          <h3 class="card-title"><i class="fa-solid fa-clipboard-list" style="color:#38bdf8"></i> Listening Questions</h3>
          <div class="row-wrap">
            <button id="btn-reset-form" class="btn btn-ghost btn-sm"><i class="fa-solid fa-rotate-left"></i> Reset</button>
            <button id="btn-grade-form" class="btn btn-emerald btn-sm"><i class="fa-solid fa-check-double"></i> Check Answers</button>
          </div>
        </div>
        <div class="stack-md">
          ${part.questions.map(q => `
            <div class="q-card" id="qcard-${q.id}">
              <label style="font-weight:700;display:block;margin-bottom:8px;">${q.prompt}</label>
              <input type="text" class="q-text-input" id="inp-${q.id}" placeholder="Type your exact answer..." autocomplete="off">
              <div class="q-explain" id="exp-${q.id}" style="display:none;"></div>
            </div>`).join('')}
        </div>
        <div id="listen-score-banner" style="margin-top:16px;"></div>
      `;
    }

    function wireFormEvents(part) {
      document.getElementById('btn-reset-form').addEventListener('click', () => {
        App.playSound('click');
        render();
        App.showToast('Listening form answers cleared!', 'info');
      });

      document.getElementById('btn-grade-form').addEventListener('click', () => {
        let correct = 0;
        part.questions.forEach(q => {
          const val = (document.getElementById(`inp-${q.id}`).value || '').trim().toLowerCase();
          const ok = q.answer.some(a => a.toLowerCase() === val);
          if (ok) correct++;
          else App.logMistake('Listening', q.prompt, val || '(blank)', q.answer[0], q.explain);
          const card = document.getElementById(`qcard-${q.id}`);
          card.classList.remove('is-correct', 'is-wrong');
          card.classList.add(ok ? 'is-correct' : 'is-wrong');
          const exp = document.getElementById(`exp-${q.id}`);
          exp.style.display = 'block';
          exp.innerHTML = `${ok ? '<strong style="color:#10b981">✓ Correct!</strong>' : `<strong style="color:#ef4444">✗ Correct Answer: ${q.answer[0]}</strong>`} — ${q.explain}`;
        });
        const pct = Math.round((correct / part.questions.length) * 100);
        const estBand = App.rawToBand(Math.round((pct / 100) * 40), 'listening');
        document.getElementById('listen-score-banner').innerHTML = `
          <div class="overall-band-display" style="padding:14px;">
            <div style="font-weight:800;font-size:1.1rem;">Score: ${correct}/${part.questions.length} (${pct}%) • Estimated Listening Band: <span style="color:#38bdf8">${estBand.toFixed(1)}</span></div>
          </div>`;
        recordListeningResult(part.id, pct, false);
      });
    }

    function renderMCQWorkspace(part) {
      return `
        <div class="card-header">
          <h3 class="card-title"><i class="fa-solid fa-list-check" style="color:#38bdf8"></i> Multiple Choice Questions</h3>
          <div class="row-wrap">
            <button id="btn-reset-mcq" class="btn btn-ghost btn-sm"><i class="fa-solid fa-rotate-left"></i> Reset</button>
            <button id="btn-grade-mcq" class="btn btn-emerald btn-sm"><i class="fa-solid fa-check-double"></i> Check Answers</button>
          </div>
        </div>
        <div class="stack-md">
          ${part.questions.map(q => `
            <div class="q-card" id="qcard-${q.id}">
              <div style="font-weight:700;">${q.prompt}</div>
              <div class="q-options">
                ${q.options.map((opt, idx) => `
                  <button class="q-opt-btn ${mcqAnswers[q.id] === idx ? 'selected' : ''}" data-qid="${q.id}" data-idx="${idx}">
                    <span class="pill">${String.fromCharCode(65 + idx)}</span>
                    <span>${opt}</span>
                  </button>`).join('')}
              </div>
              <div class="q-explain" id="exp-${q.id}" style="display:none;"></div>
            </div>`).join('')}
        </div>
        <div id="listen-score-banner" style="margin-top:16px;"></div>
      `;
    }

    function wireMCQEvents(part) {
      document.getElementById('btn-reset-mcq').addEventListener('click', () => {
        mcqAnswers = {};
        App.playSound('click');
        render();
        App.showToast('Listening MCQ answers reset!', 'info');
      });

      container.querySelectorAll('.q-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          App.playSound('click');
          const qid = btn.dataset.qid;
          const idx = parseInt(btn.dataset.idx, 10);
          mcqAnswers[qid] = idx;
          container.querySelectorAll(`.q-opt-btn[data-qid="${qid}"]`).forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      });

      document.getElementById('btn-grade-mcq').addEventListener('click', () => {
        let correct = 0;
        part.questions.forEach(q => {
          const ok = mcqAnswers[q.id] === q.correct;
          if (ok) correct++;
          else App.logMistake('Listening', q.prompt, mcqAnswers[q.id] != null ? q.options[mcqAnswers[q.id]] : '(none)', q.options[q.correct], q.explain);
          const card = document.getElementById(`qcard-${q.id}`);
          card.classList.remove('is-correct', 'is-wrong');
          card.classList.add(ok ? 'is-correct' : 'is-wrong');
          const exp = document.getElementById(`exp-${q.id}`);
          exp.style.display = 'block';
          exp.innerHTML = `${ok ? '<strong style="color:#10b981">✓ Correct!</strong>' : `<strong style="color:#ef4444">✗ Answer: ${String.fromCharCode(65 + q.correct)}</strong>`} — ${q.explain}`;
        });
        const pct = Math.round((correct / part.questions.length) * 100);
        const estBand = App.rawToBand(Math.round((pct / 100) * 40), 'listening');
        document.getElementById('listen-score-banner').innerHTML = `
          <div class="overall-band-display" style="padding:14px;">
            <div style="font-weight:800;font-size:1.1rem;">Score: ${correct}/${part.questions.length} (${pct}%) • Estimated Listening Band: <span style="color:#38bdf8">${estBand.toFixed(1)}</span></div>
          </div>`;
        recordListeningResult(part.id, pct, false);
      });
    }

    function recordListeningResult(partId, pct, isMap) {
      const sk = App.state.skills.listening;
      if (!sk.completedParts.includes(partId)) sk.completedParts.push(partId);
      sk.progress = Math.min(100, Math.round((sk.completedParts.length / window.IELTSData.LISTENING_PARTS.length) * 100));
      const newBand = App.rawToBand(Math.round((pct / 100) * 40), 'listening');
      sk.band = Math.max(sk.band, Math.min(9, newBand));

      if (pct >= 60) {
        App.playSound('correct');
        App.launchConfetti(55);
        App.addXP(50, `Listening ${partId.toUpperCase()} (${pct}%)`);
        App.completeQuest('q_listen');
        if (isMap && pct >= 66) App.unlockBadge('map_navigator');
        if (pct >= 80) App.unlockBadge('listening_ace');
      } else {
        App.playSound('wrong');
        App.addXP(15, 'Listening Practice Attempt');
      }
      App.saveState();
    }

    render();
  };

  /* =======================================================
     2. READING ARENA VIEW (Split-Pane Highlighter + Timer)
     ======================================================= */
  App.views.reading = function (container) {
    let activeId = window.IELTSData.READING_PASSAGES[0].id;
    let trackFilter = 'all'; // all | academic | general
    let answers = {};
    let fontScale = 0.96;
    let secondsLeft = 15 * 60;
    let timerRunning = false;
    let timerId = null;

    function render() {
      App.clearAllTimers();
      timerRunning = false;
      const passages = window.IELTSData.READING_PASSAGES;
      const filteredPassages = passages.filter(item => trackFilter === 'all' || item.track === trackFilter);
      const p = filteredPassages.find(item => item.id === activeId) || filteredPassages[0] || passages[0];
      activeId = p.id;
      const curPIdx = filteredPassages.findIndex(item => item.id === p.id);
      const doneReadCount = App.state.skills.reading.completedPassages.length;
      secondsLeft = p.minutes * 60;

      container.innerHTML = `
        <div class="stack-lg view-fade">
          <!-- Sleek 20-Passage Reading Navigator -->
          <div class="card" style="padding:16px;">
            <div class="row-wrap" style="justify-content:space-between;margin-bottom:12px;">
              <div class="row-wrap">
                <button class="btn btn-sm ${trackFilter === 'all' ? 'btn-primary' : 'btn-ghost'}" data-rfilt="all">All (${passages.length})</button>
                <button class="btn btn-sm ${trackFilter === 'academic' ? 'btn-primary' : 'btn-ghost'}" data-rfilt="academic">Academic (${passages.filter(x => x.track === 'academic').length})</button>
                <button class="btn btn-sm ${trackFilter === 'general' ? 'btn-primary' : 'btn-ghost'}" data-rfilt="general">General (${passages.filter(x => x.track === 'general').length})</button>
                <span class="pill pill-emerald">Done: ${doneReadCount}/${passages.length}</span>
              </div>
              <div class="row-wrap">
                <button class="btn btn-ghost btn-sm" id="btn-qtypes-guide"><i class="fa-solid fa-sitemap"></i> All 14 Q-Types</button>
                <span class="pill pill-amber" id="read-timer"><i class="fa-solid fa-clock"></i> ${formatTime(secondsLeft)}</span>
                <button class="btn btn-primary btn-sm" id="btn-read-timer-toggle"><i class="fa-solid fa-play"></i> Start Timer</button>
              </div>
            </div>

            <div class="row-wrap" style="margin-bottom:12px;">
              <button class="btn btn-ghost btn-sm" id="r-prev-set"><i class="fa-solid fa-chevron-left"></i> Prev</button>
              <select id="r-set-select" class="styled-select" style="flex:1;min-width:210px;padding:8px 12px;font-weight:700;">
                ${filteredPassages.map((item, i) => {
                  const done = App.state.skills.reading.completedPassages.includes(item.id);
                  return `<option value="${item.id}" ${item.id === activeId ? 'selected' : ''}>${done ? '✓ ' : ''}Passage ${i + 1}: ${item.title} (${item.track === 'general' ? 'GT' : 'Ac'})</option>`;
                }).join('')}
              </select>
              <button class="btn btn-primary btn-sm" id="r-next-set">Next <i class="fa-solid fa-chevron-right"></i></button>
            </div>

            <div class="row-wrap" style="gap:6px;">
              ${filteredPassages.map((item, i) => {
                const done = App.state.skills.reading.completedPassages.includes(item.id);
                const isAct = item.id === activeId;
                return `<button class="btn btn-sm ${isAct ? 'btn-primary' : done ? 'btn-emerald' : 'btn-ghost'}" data-passage="${item.id}" style="min-width:36px;padding:5px 9px;font-size:0.78rem;" title="${item.title}">${i + 1}${done && !isAct ? '✓' : ''}</button>`;
              }).join('')}
            </div>
          </div>

          <!-- Split-Pane Reading Simulator -->
          <div class="reading-split">
            <!-- Left: Interactive Highlightable Passage -->
            <article class="passage-pane">
              <div class="card-header" style="margin-bottom:12px;">
                <div>
                  <span class="pill pill-amber">${p.badge}</span>
                  <h2 style="font-family:var(--font-display);font-size:1.28rem;font-weight:800;margin-top:6px;">${p.title}</h2>
                </div>
                <div class="row-wrap">
                  <button class="icon-btn" id="btn-font-dec" title="Smaller text">A-</button>
                  <button class="icon-btn" id="btn-font-inc" title="Larger text">A+</button>
                </div>
              </div>
              <div class="bn-note" style="margin-top:0;margin-bottom:14px;">
                <i class="fa-solid fa-highlighter"></i> টিপস: যেকোনো প্যারাগ্রাফে ক্লিক করলে হাইলাইট হবে (হলুদ → সবুজ → ক্লিয়ার)। উত্তর সাবমিট করলে Evidence বাটনে ক্লিক করে সরাসরি প্রমাণ দেখতে পারবেন!
              </div>
              <div id="passage-body">
                ${p.paragraphs.map(para => `
                  <p class="passage-para" id="para-${para.id}" data-para="${para.id}" style="font-size:${fontScale}rem;cursor:pointer;" title="Click to toggle highlight">
                    <span class="para-letter">${para.id}</span>${para.text}
                  </p>
                `).join('')}
              </div>
            </article>

            <!-- Right: Questions Pane -->
            <div class="questions-pane">
              <div class="card" style="padding:16px;">
                <div class="row-wrap" style="justify-content:space-between;">
                  <strong style="font-family:var(--font-display);">Questions (1–${p.questions.length})</strong>
                  <div class="row-wrap">
                    <button class="btn btn-ghost btn-sm" id="btn-reset-reading"><i class="fa-solid fa-rotate-left"></i> Reset</button>
                    <button class="btn btn-emerald btn-sm" id="btn-grade-reading"><i class="fa-solid fa-check-double"></i> Submit & Show Evidence</button>
                  </div>
                </div>
              </div>

              ${p.questions.map(q => `
                <div class="q-card" id="rqcard-${q.id}">
                  <div style="font-weight:700;font-size:0.92rem;">${q.prompt}</div>
                  ${q.type === 'fill'
                    ? `<input type="text" class="q-text-input" id="rinp-${q.id}" placeholder="Type exact word/number from passage..." style="margin-top:10px;">`
                    : `<div class="q-options">
                        ${q.options.map((opt, idx) => `
                          <button class="q-opt-btn ${answers[q.id] === idx ? 'selected' : ''}" data-rqid="${q.id}" data-idx="${idx}">
                            <span class="pill">${opt.length <= 9 ? '•' : String.fromCharCode(65 + idx)}</span>
                            <span>${opt}</span>
                          </button>`).join('')}
                      </div>`}
                  <div class="q-explain" id="rexp-${q.id}" style="display:none;"></div>
                </div>
              `).join('')}

              <div id="reading-score-banner"></div>
            </div>
          </div>
        </div>
      `;

      // Passage switching & filtering
      const switchPassage = (pid) => { activeId = pid; answers = {}; render(); };
      container.querySelectorAll('[data-rfilt]').forEach(btn => {
        btn.addEventListener('click', () => { trackFilter = btn.dataset.rfilt; render(); });
      });
      container.querySelectorAll('[data-passage]').forEach(btn => {
        btn.addEventListener('click', () => switchPassage(btn.dataset.passage));
      });
      document.getElementById('r-set-select').addEventListener('change', e => switchPassage(e.target.value));
      document.getElementById('r-prev-set').addEventListener('click', () => {
        const prev = filteredPassages[(curPIdx - 1 + filteredPassages.length) % filteredPassages.length];
        if (prev) switchPassage(prev.id);
      });
      document.getElementById('r-next-set').addEventListener('click', () => {
        const next = filteredPassages[(curPIdx + 1) % filteredPassages.length];
        if (next) switchPassage(next.id);
      });

      // All 14 Q-Types Guide Modal
      document.getElementById('btn-qtypes-guide').addEventListener('click', () => {
        const list = window.IELTSData.READING_ALL_14 || window.IELTSData.READING_QTYPES;
        const html = `<div class="stack-md">${list.map(qt => `
          <div class="quest-item" style="align-items:flex-start;">
            <div>
              <div class="row-wrap"><strong>${qt.n ? `#${qt.n} ` : ''}${qt.name}</strong><span class="pill pill-amber">${qt.skill || qt.tag}</span>${qt.order ? `<span class="pill pill-sky">${qt.order}</span>` : ''}</div>
              <p style="font-size:0.86rem;color:var(--text-2);margin-top:4px;">${qt.formula || qt.tip}</p>
              ${qt.trap ? `<p style="font-size:0.8rem;color:#fb7185;margin-top:3px;"><strong>Trap:</strong> ${qt.trap}</p>` : ''}
              <div class="bn-inline" style="font-size:0.8rem;color:#fbbf24;margin-top:3px;">${qt.bn}</div>
            </div>
          </div>`).join('')}</div>`;
        App.openModal('All 14 Official IELTS Reading Question Types & Formulas', html);
      });

      // Timer logic
      const timerBtn = document.getElementById('btn-read-timer-toggle');
      const timerDisp = document.getElementById('read-timer');
      timerBtn.addEventListener('click', () => {
        if (timerRunning) {
          clearInterval(timerId);
          timerRunning = false;
          timerBtn.innerHTML = '<i class="fa-solid fa-play"></i> Resume';
        } else {
          timerRunning = true;
          timerBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
          timerId = App.registerInterval(setInterval(() => {
            if (secondsLeft > 0) {
              secondsLeft--;
              timerDisp.innerHTML = `<i class="fa-solid fa-clock"></i> ${formatTime(secondsLeft)}`;
            } else {
              clearInterval(timerId);
              App.showToast('Time is up! Submit your Reading answers.', 'warn');
            }
          }, 1000));
        }
      });

      // Font scaling
      document.getElementById('btn-font-inc').addEventListener('click', () => {
        fontScale = Math.min(1.24, fontScale + 0.08);
        container.querySelectorAll('.passage-para').forEach(el => el.style.fontSize = `${fontScale}rem`);
      });
      document.getElementById('btn-font-dec').addEventListener('click', () => {
        fontScale = Math.max(0.82, fontScale - 0.08);
        container.querySelectorAll('.passage-para').forEach(el => el.style.fontSize = `${fontScale}rem`);
      });

      // Interactive Highlighter on Paragraphs
      container.querySelectorAll('.passage-para').forEach(para => {
        para.addEventListener('click', () => {
          if (para.classList.contains('hl-yellow')) {
            para.classList.remove('hl-yellow');
            para.classList.add('hl-emerald');
          } else if (para.classList.contains('hl-emerald')) {
            para.classList.remove('hl-emerald');
          } else {
            para.classList.add('hl-yellow');
          }
        });
      });

      // MCQ / TFNG Option selection
      container.querySelectorAll('[data-rqid]').forEach(btn => {
        btn.addEventListener('click', () => {
          App.playSound('click');
          const qid = btn.dataset.rqid;
          const idx = parseInt(btn.dataset.idx, 10);
          answers[qid] = idx;
          container.querySelectorAll(`[data-rqid="${qid}"]`).forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      });

      // Reset Reading Answers, Highlights & Timer
      document.getElementById('btn-reset-reading').addEventListener('click', () => {
        answers = {};
        App.playSound('click');
        render();
        App.showToast('Reading answers, highlights & timer reset!', 'info');
      });

      // Grade Reading & Wire Evidence Finder
      document.getElementById('btn-grade-reading').addEventListener('click', () => {
        let correct = 0;
        p.questions.forEach(q => {
          let ok = false;
          if (q.type === 'fill') {
            const val = (document.getElementById(`rinp-${q.id}`).value || '').trim().toLowerCase();
            ok = q.answer.some(a => a.toLowerCase() === val);
          } else {
            ok = answers[q.id] === q.correct;
          }
          if (ok) correct++;
          else {
            const yours = q.type === 'fill'
              ? (document.getElementById(`rinp-${q.id}`).value || '(blank)')
              : (answers[q.id] != null ? q.options[answers[q.id]] : '(none)');
            const corr = q.type === 'fill' ? q.answer[0] : q.options[q.correct];
            App.logMistake('Reading', q.prompt, yours, corr, q.explain);
          }
          const card = document.getElementById(`rqcard-${q.id}`);
          card.classList.remove('is-correct', 'is-wrong');
          card.classList.add(ok ? 'is-correct' : 'is-wrong');
          const exp = document.getElementById(`rexp-${q.id}`);
          exp.style.display = 'block';
          const rightLabel = q.type === 'fill' ? q.answer[0] : q.options[q.correct];
          exp.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>${ok ? '<strong style="color:#10b981">✓ Correct!</strong>' : `<strong style="color:#ef4444">✗ Answer: ${rightLabel}</strong>`}</span>
              <button class="btn btn-ghost btn-sm locate-ev-btn" data-para="${q.evidencePara}"><i class="fa-solid fa-magnifying-glass-location"></i> Locate Para ${q.evidencePara}</button>
            </div>
            <div style="margin-top:6px;">${q.explain}</div>`;
        });

        // Wire Locate Evidence buttons
        container.querySelectorAll('.locate-ev-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const target = document.getElementById(`para-${btn.dataset.para}`);
            if (target) {
              container.querySelectorAll('.passage-para').forEach(el => el.classList.remove('evidence-pulse'));
              target.scrollIntoView({ behavior: 'smooth', block: 'center' });
              target.classList.add('evidence-pulse');
              setTimeout(() => target.classList.remove('evidence-pulse'), 2600);
            }
          });
        });

        const pct = Math.round((correct / p.questions.length) * 100);
        const estBand = App.rawToBand(Math.round((pct / 100) * 40), p.track === 'general' ? 'readingGt' : 'readingAc');
        document.getElementById('reading-score-banner').innerHTML = `
          <div class="overall-band-display">
            <div style="font-size:0.8rem;text-transform:uppercase;color:var(--text-3);font-weight:700;">Reading Passage Result</div>
            <div class="big-band-num">${estBand.toFixed(1)}</div>
            <div style="font-weight:700;margin-top:4px;">${correct} / ${p.questions.length} Correct (${pct}%)</div>
          </div>`;

        const sk = App.state.skills.reading;
        if (!sk.completedPassages.includes(p.id)) sk.completedPassages.push(p.id);
        sk.progress = Math.min(100, Math.round((sk.completedPassages.length / passages.length) * 100));
        sk.band = Math.max(sk.band, Math.min(9, estBand));

        if (pct >= 60) {
          App.playSound('correct');
          App.launchConfetti(60);
          App.addXP(65, `Reading Passage (${pct}%)`);
          App.completeQuest('q_read');
          if (pct >= 80) App.unlockBadge('eagle_reader');
        } else {
          App.playSound('wrong');
          App.addXP(20, 'Reading Practice Attempt');
        }
        App.saveState();
      });
    }

    function formatTime(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    render();
  };
})(window.IELTSApp);
