/* =========================================================
   IELTS Mastery Quest — Gamification, Audio, Visuals & State Engine
   100% Client-Side (localStorage + Web Audio + Web Speech + Canvas)
   ========================================================= */
window.IELTSApp = window.IELTSApp || {};

(function (App) {
  const STORAGE_KEY = 'ielts_mastery_quest_v1';

  const DEFAULT_STATE = {
    xp: 40,
    streak: 1,
    lastVisitDate: new Date().toISOString().slice(0, 10),
    targetBand: 8.0,
    track: 'academic', // academic | general
    theme: 'dark',
    showBangla: true,
    soundOn: true,
    skills: {
      listening: { band: 6.0, progress: 0, completedParts: [] },
      reading:   { band: 6.0, progress: 0, completedPassages: [] },
      writing:   { band: 6.0, progress: 0, essaysSaved: 0, drafts: [] },
      speaking:  { band: 6.0, progress: 0, sessionsDone: 0 }
    },
    masteredVocab: [],
    completedRoadmap: [],
    completedQuests: [],
    unlockedBadges: [],
    weeklyXP: [35, 60, 45, 80, 55, 90, 40],
    mockHistory: [],
    matchBestScore: 0,
    grammarBest: 0,
    examDate: '',
    examChecklist: [],
    mistakes: [],
    customVocab: [],
    studyNotes: '',
    pomodoroSessions: 0,
    studyMinutes: 0,
    spellingMastered: [],
    speakingLogs: [],
    preferredVoice: 'auto',
    audioEngine: 'hd' // 'hd' (HTML5 MP3 stream) | 'browser' (offline speechSynthesis)
  };

  App.state = loadState();
  App.activeTimers = [];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneCompat(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const merged = Object.assign(structuredCloneCompat(DEFAULT_STATE), parsed);
      merged.skills = Object.assign(structuredCloneCompat(DEFAULT_STATE.skills), parsed.skills || {});
      updateStreak(merged);
      return merged;
    } catch (e) {
      return structuredCloneCompat(DEFAULT_STATE);
    }
  }

  function structuredCloneCompat(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function updateStreak(st) {
    const today = new Date().toISOString().slice(0, 10);
    if (st.lastVisitDate !== today) {
      const prev = new Date(st.lastVisitDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) st.streak = (st.streak || 1) + 1;
      else if (diffDays > 1) st.streak = 1;
      st.lastVisitDate = today;
      st.completedQuests = [];
    }
  }

  App.saveState = function () {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(App.state));
    } catch (e) { /* storage quota fallback */ }
    App.syncHUD();
  };

  /* ---------- Personal Mistake Bank (localStorage) ---------- */
  App.logMistake = function (skill, prompt, yours, correct, note) {
    const cleanPrompt = String(prompt || '').slice(0, 140);
    const exists = App.state.mistakes.some(m => m.skill === skill && m.prompt === cleanPrompt);
    if (exists) return;
    App.state.mistakes.unshift({
      id: 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      skill,
      prompt: cleanPrompt,
      yours: String(yours || 'No answer'),
      correct: String(correct || ''),
      note: String(note || ''),
      date: new Date().toLocaleDateString()
    });
    if (App.state.mistakes.length > 60) App.state.mistakes.length = 60;
    App.saveState();
  };

  App.removeMistake = function (id) {
    App.state.mistakes = App.state.mistakes.filter(m => m.id !== id);
    App.saveState();
  };

  /* ---------- Granular Reset Engine (Reset Any Section or All) ---------- */
  App.resetSection = function (scope) {
    const s = App.state;
    switch (scope) {
      case 'listening':
        s.skills.listening = { band: 6.0, progress: 0, completedParts: [] };
        s.completedQuests = s.completedQuests.filter(q => q !== 'q_listen');
        break;
      case 'reading':
        s.skills.reading = { band: 6.0, progress: 0, completedPassages: [] };
        s.completedQuests = s.completedQuests.filter(q => q !== 'q_read');
        break;
      case 'writing':
        s.skills.writing = { band: 6.0, progress: 0, essaysSaved: 0, drafts: [] };
        s.completedQuests = s.completedQuests.filter(q => q !== 'q_write');
        try { localStorage.removeItem('ielts_studio_live_draft'); } catch (e) {}
        break;
      case 'speaking':
        s.skills.speaking = { band: 6.0, progress: 0, sessionsDone: 0 };
        s.speakingLogs = [];
        s.completedQuests = s.completedQuests.filter(q => q !== 'q_speak');
        break;
      case 'roadmap':
        s.completedRoadmap = [];
        break;
      case 'vocab':
        s.masteredVocab = [];
        s.customVocab = [];
        s.matchBestScore = 0;
        s.grammarBest = 0;
        s.completedQuests = s.completedQuests.filter(q => q !== 'q_vocab');
        break;
      case 'spelling':
        s.spellingMastered = [];
        break;
      case 'mistakes':
        s.mistakes = [];
        break;
      case 'notes':
        s.studyNotes = '';
        s.pomodoroSessions = 0;
        s.studyMinutes = 0;
        s.examChecklist = [];
        s.examDate = '';
        break;
      case 'mock':
        s.mockHistory = [];
        break;
      case 'all':
        try {
          localStorage.removeItem(STORAGE_KEY);
          localStorage.removeItem('ielts_studio_live_draft');
        } catch (e) {}
        App.state = structuredCloneCompat(DEFAULT_STATE);
        App.saveState();
        App.showToast('All progress completely reset to fresh start!', 'info');
        if (typeof App.navigate === 'function') App.navigate(App.currentView || 'dashboard');
        return;
      default:
        return;
    }
    App.saveState();
    App.playSound('click');
    App.showToast(`Reset complete: ${scope.toUpperCase()} — fresh start ready!`, 'info');
    if (typeof App.navigate === 'function') App.navigate(App.currentView || 'dashboard');
  };

  App.openResetManager = function () {
    const cur = App.currentView || 'dashboard';
    const items = [
      { scope: 'listening', icon: 'fa-headphones',        label: 'Listening Progress & Parts',     bn: 'লিসেনিং প্রগ্রেস রিসেট' },
      { scope: 'reading',   icon: 'fa-book-open-reader',  label: 'Reading Progress & Passages',    bn: 'রিডিং প্রগ্রেস রিসেট' },
      { scope: 'writing',   icon: 'fa-pen-nib',           label: 'Writing Drafts & Progress',      bn: 'রাইটিং ড্রাফট ও প্রগ্রেস রিসেট' },
      { scope: 'speaking',  icon: 'fa-microphone-lines',  label: 'Speaking Sessions & Progress',   bn: 'স্পিকিং সেশন রিসেট' },
      { scope: 'roadmap',   icon: 'fa-route',             label: 'Study Roadmap Checkmarks',       bn: 'স্টাডি রোডম্যাপ রিসেট' },
      { scope: 'vocab',     icon: 'fa-bolt',              label: 'Vocab Mastery, Custom & Grammar',bn: 'ভোকাবুলারি ও গ্রামার রিসেট' },
      { scope: 'spelling',  icon: 'fa-spell-check',       label: 'Listening Spelling Drill',       bn: 'স্পেলিং প্র্যাকটিস রিসেট' },
      { scope: 'mistakes',  icon: 'fa-triangle-exclamation', label: 'Personal Mistake Bank',       bn: 'মিসটেক ব্যাংক ক্লিয়ার' },
      { scope: 'notes',     icon: 'fa-book',              label: 'Pomodoro, Notes & Checklist',    bn: 'নোটবুক, পমোডোরো ও চেকলিস্ট রিসেট' },
      { scope: 'mock',      icon: 'fa-stopwatch-20',      label: 'Mock Exam History',              bn: 'মক এক্সাম হিস্ট্রি রিসেট' }
    ];

    const html = `
      <div class="stack-md">
        <p style="font-size:0.86rem;color:var(--text-2);">Choose any specific section to reset and start fresh, or reset everything completely.</p>
        <div class="bn-note" style="margin-top:0;">যেকোনো একটি নির্দিষ্ট অংশ আলাদাভাবে রিসেট করতে পারেন, অথবা নিচের লাল বাটন দিয়ে পুরো ওয়েবসাইট নতুন করে শুরু করতে পারেন।</div>
        <div class="grid-2" style="gap:10px;">
          ${items.map(it => `
            <button class="quest-item rm-scope-btn" data-scope="${it.scope}" style="text-align:left;cursor:pointer;${cur === it.scope ? 'border-color:#6366f1;background:rgba(99,102,241,0.12);' : ''}">
              <div style="display:flex;align-items:center;gap:10px;">
                <i class="fa-solid ${it.icon}" style="color:#38bdf8;"></i>
                <div>
                  <div style="font-weight:700;font-size:0.84rem;">${it.label}</div>
                  <div class="bn-inline" style="font-size:0.74rem;color:var(--text-3);">${it.bn}</div>
                </div>
              </div>
              <span class="pill">Reset</span>
            </button>
          `).join('')}
        </div>
        <div style="padding-top:12px;border-top:1px solid var(--border-subtle);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <span style="font-size:0.82rem;color:#fb7185;font-weight:700;"><i class="fa-solid fa-triangle-exclamation"></i> Full Factory Reset (XP, Badges & All Modules)</span>
          <button class="btn btn-sm rm-scope-btn" data-scope="all" style="background:#ef4444;color:#fff;"><i class="fa-solid fa-trash-can"></i> Reset Everything</button>
        </div>
      </div>`;

    App.openModal('Reset Manager — Start Any Section Fresh', html);

    document.querySelectorAll('.rm-scope-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sc = btn.dataset.scope;
        const msg = sc === 'all'
          ? 'Reset ALL IELTS Quest XP, badges, drafts, notes, and module progress?'
          : `Reset "${sc.toUpperCase()}" progress and start fresh?`;
        if (confirm(msg)) {
          App.closeModal();
          App.resetSection(sc);
        }
      });
    });
  };

  /* ---------- Gamification: XP, Levels, Badges, Quests ---------- */
  App.getLevelInfo = function (xp) {
    const levels = window.IELTSData.LEVELS;
    let current = levels[0];
    let next = levels[1] || levels[0];
    for (let i = 0; i < levels.length; i++) {
      if (xp >= levels[i].minXP) {
        current = levels[i];
        next = levels[i + 1] || null;
      }
    }
    const pct = next
      ? Math.min(100, Math.round(((xp - current.minXP) / (next.minXP - current.minXP)) * 100))
      : 100;
    return { current, next, pct };
  };

  App.addXP = function (amount, reason) {
    const oldLv = App.getLevelInfo(App.state.xp).current.level;
    App.state.xp += amount;
    const dayIdx = (new Date().getDay() + 6) % 7;
    App.state.weeklyXP[dayIdx] = (App.state.weeklyXP[dayIdx] || 0) + amount;

    App.playSound('xp');
    App.showToast(`+${amount} XP — ${reason || 'Great progress!'}`, 'xp');

    if (App.state.xp >= 50) App.unlockBadge('first_step');
    if (App.state.xp >= 1000) App.unlockBadge('band9_legend');

    const newLv = App.getLevelInfo(App.state.xp).current;
    if (newLv.level > oldLv) {
      App.launchConfetti(90);
      App.playSound('badge');
      App.showToast(`LEVEL UP! Lv ${newLv.level}: ${newLv.title}`, 'badge');
    }
    App.saveState();
  };

  App.completeQuest = function (questId) {
    if (App.state.completedQuests.includes(questId)) return;
    const q = window.IELTSData.DAILY_QUESTS.find(item => item.id === questId);
    if (!q) return;
    App.state.completedQuests.push(questId);
    App.addXP(q.xp, `Daily Quest: ${q.label}`);
  };

  App.unlockBadge = function (badgeId) {
    if (App.state.unlockedBadges.includes(badgeId)) return;
    const b = window.IELTSData.BADGES.find(item => item.id === badgeId);
    if (!b) return;
    App.state.unlockedBadges.push(badgeId);
    App.playSound('badge');
    App.launchConfetti(85);
    App.showToast(`Trophy Unlocked: ${b.name}!`, 'badge');
    App.saveState();
  };

  /* ---------- Official IELTS Band Score Math ---------- */
  App.roundIELTSBand = function (avg) {
    const frac = avg - Math.floor(avg);
    if (frac < 0.25) return Math.floor(avg);
    if (frac < 0.75) return Math.floor(avg) + 0.5;
    return Math.ceil(avg);
  };

  App.rawToBand = function (score, type) {
    const table = window.IELTSData.RAW_TO_BAND[type] || window.IELTSData.RAW_TO_BAND.listening;
    for (const [minRaw, band] of table) {
      if (score >= minRaw) return band;
    }
    return 3.5;
  };

  App.getOverallBand = function () {
    const s = App.state.skills;
    const avg = (s.listening.band + s.reading.band + s.writing.band + s.speaking.band) / 4;
    return App.roundIELTSBand(avg);
  };

  /* ---------- HUD Synchronization ---------- */
  App.syncHUD = function () {
    const lv = App.getLevelInfo(App.state.xp);
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

    set('sidebar-rank-badge', `Lv ${lv.current.level}`);
    set('sidebar-rank-title', lv.current.title);
    set('sidebar-xp', App.state.xp.toLocaleString());
    set('sidebar-streak', App.state.streak);
    set('sidebar-target-band', App.state.targetBand.toFixed(1));
    set('hud-xp', App.state.xp.toLocaleString());
    set('hud-streak', App.state.streak);

    const fill = document.getElementById('sidebar-xp-fill');
    if (fill) fill.style.width = `${Math.max(8, lv.pct)}%`;

    set('badge-listening', `${App.state.skills.listening.progress}%`);
    set('badge-reading',   `${App.state.skills.reading.progress}%`);
    set('badge-writing',   `${App.state.skills.writing.progress}%`);
    set('badge-speaking',  `${App.state.skills.speaking.progress}%`);

    document.documentElement.setAttribute('data-theme', App.state.theme);
    document.body.classList.toggle('hide-bangla', !App.state.showBangla);

    const bnBtn = document.getElementById('toggle-bangla-btn');
    if (bnBtn) bnBtn.classList.toggle('active', App.state.showBangla);

    const sndBtn = document.getElementById('toggle-sound-btn');
    if (sndBtn) {
      sndBtn.classList.toggle('active', App.state.soundOn);
      sndBtn.innerHTML = App.state.soundOn
        ? '<i class="fa-solid fa-volume-high"></i>'
        : '<i class="fa-solid fa-volume-xmark"></i>';
    }

    const themeBtn = document.getElementById('toggle-theme-btn');
    if (themeBtn) {
      themeBtn.innerHTML = App.state.theme === 'dark'
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
    }

    document.querySelectorAll('.track-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.track === App.state.track);
    });
  };

  /* ---------- Web Audio API Synthesized Sound Effects ---------- */
  let audioCtx = null;
  App.playSound = function (type) {
    if (!App.state.soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const playTone = (freq, start, dur, wave = 'sine', gainVal = 0.08) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(0.001, now + start);
        gain.gain.exponentialRampToValueAtTime(gainVal, now + start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.02);
      };

      if (type === 'correct') {
        playTone(587.3, 0, 0.14);
        playTone(880, 0.09, 0.22);
      } else if (type === 'wrong') {
        playTone(220, 0, 0.16, 'triangle', 0.09);
        playTone(175, 0.12, 0.2, 'triangle', 0.09);
      } else if (type === 'xp') {
        playTone(523.25, 0, 0.1);
        playTone(659.25, 0.07, 0.12);
        playTone(783.99, 0.14, 0.18);
      } else if (type === 'badge') {
        playTone(523.25, 0, 0.12);
        playTone(659.25, 0.09, 0.12);
        playTone(783.99, 0.18, 0.14);
        playTone(1046.5, 0.28, 0.35);
      } else {
        playTone(460, 0, 0.06, 'sine', 0.04);
      }
    } catch (e) { /* ignore autoplay restrictions */ }
  };

  /* ---------- Confetti Burst Engine ---------- */
  App.launchConfetti = function (count = 70) {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#facc15'];
    const particles = Array.from({ length: count }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 11 - 4,
      size: 5 + Math.random() * 6,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 12,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));

    let frame = 0;
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.rot += p.vrot;
        p.life -= 0.012;
        if (p.life > 0 && p.y < canvas.height + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
      frame++;
      if (alive && frame < 160) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(step);
  };

  /* ---------- Toasts & Modals ---------- */
  App.showToast = function (msg, kind = 'info') {
    const box = document.getElementById('toast-container');
    if (!box) return;
    const iconMap = {
      xp: '<i class="fa-solid fa-star" style="color:#facc15"></i>',
      badge: '<i class="fa-solid fa-trophy" style="color:#f59e0b"></i>',
      success: '<i class="fa-solid fa-circle-check" style="color:#10b981"></i>',
      warn: '<i class="fa-solid fa-triangle-exclamation" style="color:#f97316"></i>',
      info: '<i class="fa-solid fa-sparkles" style="color:#38bdf8"></i>'
    };
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${iconMap[kind] || iconMap.info}<span>${msg}</span>`;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(30px)';
      el.style.transition = 'all 0.3s ease';
      setTimeout(() => el.remove(), 320);
    }, 3400);
  };

  App.openModal = function (title, html) {
    const overlay = document.getElementById('app-modal');
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = html;
    overlay.hidden = false;
  };

  App.closeModal = function () {
    const overlay = document.getElementById('app-modal');
    if (overlay) overlay.hidden = true;
  };

  /* ---------- Timer Cleanup ---------- */
  App.registerInterval = function (id) {
    App.activeTimers.push(id);
    return id;
  };

  App.clearAllTimers = function () {
    App.activeTimers.forEach(id => clearInterval(id));
    App.activeTimers = [];
    App.stopSpeech();
    if (typeof App.cleanupView === 'function') {
      try { App.cleanupView(); } catch (e) {}
      App.cleanupView = null;
    }
  };

  /* ---------- Dual-Engine IELTS Audio System (HTML5 HD MP3 + Fixed Browser TTS) ---------- */
  App.speechState = {
    playing: false,
    paused: false,
    lineIndex: -1,
    currentUtterance: null,
    audioEl: null,
    voices: []
  };

  let playbackToken = 0;
  let startWatchdog = null;

  function getAudioEl() {
    if (!App.speechState.audioEl) {
      const a = new Audio();
      a.preload = 'auto';
      App.speechState.audioEl = a;
    }
    return App.speechState.audioEl;
  }

  function loadVoices() {
    if (!('speechSynthesis' in window)) return [];
    const list = window.speechSynthesis.getVoices() || [];
    if (list.length) {
      App.speechState.voices = list;
      const sel = document.getElementById('listen-voice');
      if (sel && sel.options.length <= 1) {
        App.getEnglishVoices().forEach(v => {
          const opt = document.createElement('option');
          opt.value = v.name;
          opt.textContent = `${v.name} (${v.lang})`;
          if (App.state.preferredVoice === v.name) opt.selected = true;
          sel.appendChild(opt);
        });
      }
    }
    return App.speechState.voices;
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  App.getEnglishVoices = function () {
    const raw = ('speechSynthesis' in window) ? (window.speechSynthesis.getVoices() || []) : [];
    const all = raw.length ? raw : (App.speechState.voices || []);
    if (all.length) App.speechState.voices = all;
    const en = all.filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
    return en.sort((a, b) => {
      if (a.default !== b.default) return a.default ? -1 : 1;
      if (a.localService !== b.localService) return a.localService ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
  };

  function pickReliableBrowserVoice(accent, preferredName) {
    const enVoices = App.getEnglishVoices();
    if (!enVoices.length) return null;
    if (preferredName && preferredName !== 'auto') {
      const exact = enVoices.find(v => v.name === preferredName);
      if (exact) return exact;
    }
    const normAcc = (accent || 'en-GB').toLowerCase();
    // Prefer OS default or installed local voice so Windows SAPI5 never plays silent missing packs
    const def = enVoices.find(v => v.default && v.lang.toLowerCase().startsWith('en'));
    const exactLocal = enVoices.find(v => v.localService && v.lang.toLowerCase().replace('_', '-').startsWith(normAcc));
    return exactLocal || def || enVoices.find(v => v.localService) || enVoices[0];
  }

  function splitIntoSafeChunks(text, maxLen = 155) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];
    const parts = clean.match(/[^.!?]+[.!?]*/g) || [clean];
    const chunks = [];
    let buf = '';
    for (const part of parts) {
      const p = part.trim();
      if (!p) continue;
      if ((buf + ' ' + p).trim().length <= maxLen) {
        buf = (buf + ' ' + p).trim();
      } else {
        if (buf) chunks.push(buf);
        if (p.length <= maxLen) {
          buf = p;
        } else {
          const words = p.split(' ');
          let wbuf = '';
          for (const w of words) {
            if ((wbuf + ' ' + w).trim().length <= maxLen) wbuf = (wbuf + ' ' + w).trim();
            else {
              if (wbuf) chunks.push(wbuf);
              wbuf = w;
            }
          }
          buf = wbuf;
        }
      }
    }
    if (buf) chunks.push(buf);
    return chunks;
  }

  function buildHDTtsUrl(chunkText, accent) {
    const langMap = { 'en-GB': 'en-GB', 'en-AU': 'en-AU', 'en-US': 'en-US' };
    const tl = langMap[accent] || 'en-GB';
    return `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(chunkText)}`;
  }

  function clearWatchdog() {
    if (startWatchdog) {
      clearTimeout(startWatchdog);
      startWatchdog = null;
    }
  }

  App.stopSpeech = function () {
    playbackToken++;
    clearWatchdog();
    App.speechState.playing = false;
    App.speechState.paused = false;
    App.speechState.lineIndex = -1;
    App.speechState.currentUtterance = null;
    if (App.speechState.audioEl) {
      try {
        App.speechState.audioEl.onended = null;
        App.speechState.audioEl.onerror = null;
        App.speechState.audioEl.pause();
        App.speechState.audioEl.removeAttribute('src');
        App.speechState.audioEl.load();
      } catch (e) {}
    }
    if ('speechSynthesis' in window) {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending || synth.paused) {
        try { synth.cancel(); } catch (e) {}
      }
    }
  };

  App.pauseSpeech = function () {
    if (!App.speechState.playing || App.speechState.paused) return;
    App.speechState.paused = true;
    if (App.speechState.audioEl && !App.speechState.audioEl.paused) {
      try { App.speechState.audioEl.pause(); } catch (e) {}
    }
    if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
      try { window.speechSynthesis.pause(); } catch (e) {}
    }
  };

  App.resumeSpeech = function () {
    if (!App.speechState.playing || !App.speechState.paused) return;
    App.speechState.paused = false;
    if (App.speechState.audioEl && App.speechState.audioEl.src) {
      App.speechState.audioEl.play().catch(() => {});
    }
    if ('speechSynthesis' in window && window.speechSynthesis.paused) {
      try { window.speechSynthesis.resume(); } catch (e) {}
    }
  };

  /* Plays one chunk via HTML5 <audio> MP3 stream; calls onDone or onFail */
  function playChunkHD(chunkText, accent, rate, token, onDone, onFail) {
    if (token !== playbackToken || !App.speechState.playing) return;
    const audio = getAudioEl();
    audio.onended = null;
    audio.onerror = null;
    audio.src = buildHDTtsUrl(chunkText, accent);
    audio.playbackRate = Math.max(0.65, Math.min(1.5, rate || 1.0));
    audio.volume = 1.0;

    audio.onended = () => {
      if (token !== playbackToken) return;
      onDone();
    };
    audio.onerror = () => {
      if (token !== playbackToken) return;
      onFail();
    };

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (token !== playbackToken) return;
        onFail();
      });
    }
  }

  /* Plays one chunk via fixed Browser speechSynthesis; calls onDone or onFail */
  function playChunkBrowser(chunkText, accent, rate, preferredVoice, token, onDone, onFail) {
    if (token !== playbackToken || !App.speechState.playing) return;
    if (!('speechSynthesis' in window)) { onFail(); return; }

    const synth = window.speechSynthesis;
    const speakNow = () => {
      if (token !== playbackToken || !App.speechState.playing) return;
      const utter = new SpeechSynthesisUtterance(chunkText);
      utter.lang = accent || 'en-GB';
      utter.rate = Math.max(0.65, Math.min(1.5, rate || 1.0));
      utter.volume = 1.0;
      utter.pitch = 1.0;

      const v = pickReliableBrowserVoice(accent, preferredVoice);
      if (v) utter.voice = v;

      App.speechState.currentUtterance = utter;
      let started = false;

      clearWatchdog();
      // If browser TTS silently stalls without firing onstart within 2.5s -> trigger fallback!
      startWatchdog = setTimeout(() => {
        if (!started && token === playbackToken && App.speechState.playing) {
          try { synth.cancel(); } catch (e) {}
          onFail();
        }
      }, 2500);

      utter.onstart = () => {
        started = true;
        clearWatchdog();
      };
      utter.onend = () => {
        clearWatchdog();
        if (token !== playbackToken) return;
        onDone();
      };
      utter.onerror = (ev) => {
        clearWatchdog();
        if (token !== playbackToken) return;
        const err = ev && ev.error ? ev.error : '';
        if (err === 'canceled' || err === 'interrupted') return;
        onFail();
      };

      synth.speak(utter);
    };

    if (synth.speaking || synth.pending || synth.paused) {
      try { synth.cancel(); } catch (e) {}
      setTimeout(speakNow, 110);
    } else {
      speakNow();
    }
  }

  function playChunkAuto(chunkText, accent, rate, preferredVoice, token, onDone) {
    const engine = App.state.audioEngine || 'hd';
    if (engine === 'hd') {
      playChunkHD(chunkText, accent, rate, token, onDone, () => {
        // Fallback to Browser TTS if offline / stream blocked
        playChunkBrowser(chunkText, accent, rate, preferredVoice, token, onDone, onDone);
      });
    } else {
      playChunkBrowser(chunkText, accent, rate, preferredVoice, token, onDone, () => {
        // Fallback to HD MP3 if browser speechSynthesis is silent/hung
        playChunkHD(chunkText, accent, rate, token, onDone, onDone);
      });
    }
  }

  App.speakText = function (text, rate = 1.0, accent = 'en-GB', opts = {}) {
    const clean = String(text || '').trim();
    if (!clean) return;

    App.stopSpeech();
    const myToken = playbackToken;
    App.speechState.playing = true;
    App.speechState.paused = false;

    const chunks = splitIntoSafeChunks(clean, 155);
    let cIdx = 0;

    function nextChunk() {
      if (myToken !== playbackToken || !App.speechState.playing) return;
      if (cIdx >= chunks.length) {
        App.speechState.playing = false;
        App.speechState.currentUtterance = null;
        if (opts.onEnd) opts.onEnd();
        return;
      }
      playChunkAuto(chunks[cIdx], accent, rate, App.state.preferredVoice, myToken, () => {
        if (myToken !== playbackToken) return;
        cIdx++;
        setTimeout(nextChunk, 90);
      });
    }

    nextChunk();
  };

  App.playDialogue = function (lines, opts = {}) {
    if (!Array.isArray(lines) || !lines.length) return;

    App.stopSpeech();
    const myToken = playbackToken;
    App.speechState.playing = true;
    App.speechState.paused = false;

    const rate = Math.max(0.65, Math.min(1.5, opts.rate || 1.0));
    const baseAccent = opts.accent || 'en-GB';
    const preferredVoice = opts.voiceName || App.state.preferredVoice || 'auto';
    let idx = Math.max(0, Math.min(lines.length - 1, opts.startIndex || 0));

    function nextLine() {
      if (myToken !== playbackToken || !App.speechState.playing) return;
      if (idx >= lines.length) {
        App.speechState.playing = false;
        App.speechState.lineIndex = -1;
        App.speechState.currentUtterance = null;
        if (opts.onEnd) opts.onEnd();
        return;
      }

      const line = lines[idx];
      App.speechState.lineIndex = idx;
      if (opts.onLine) opts.onLine(idx);

      // Give dialogue speakers distinct accents in HD mode so 2-speaker chats feel natural!
      const lineAccent = (line.voiceHint === 'male' && baseAccent === 'en-GB') ? 'en-AU'
        : (line.voiceHint === 'male' && baseAccent === 'en-AU') ? 'en-GB'
        : baseAccent;

      const chunks = splitIntoSafeChunks(line.text, 155);
      let cIdx = 0;

      function nextChunk() {
        if (myToken !== playbackToken || !App.speechState.playing) return;
        if (cIdx >= chunks.length) {
          idx++;
          setTimeout(nextLine, 280);
          return;
        }
        playChunkAuto(chunks[cIdx], lineAccent, rate, preferredVoice, myToken, () => {
          if (myToken !== playbackToken) return;
          cIdx++;
          setTimeout(nextChunk, 80);
        });
      }

      nextChunk();
    }

    nextLine();
  };

  /* Animated Synthetic Waveform for Audio Player */
  App.startWaveCanvas = function (canvas, isPlayingFn, color = '#22d3ee') {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let phase = 0;
    let alive = true;

    function draw() {
      if (!document.body.contains(canvas)) { alive = false; return; }
      const w = canvas.width = canvas.clientWidth || 500;
      const h = canvas.height = canvas.clientHeight || 76;
      ctx.clearRect(0, 0, w, h);

      const active = isPlayingFn();
      const bars = Math.max(28, Math.floor(w / 10));
      const barW = w / bars;
      phase += active ? 0.14 : 0.03;

      for (let i = 0; i < bars; i++) {
        const norm = i / bars;
        const env = Math.sin(norm * Math.PI);
        const amp = active
          ? (0.25 + 0.7 * Math.abs(Math.sin(phase + i * 0.42) * Math.cos(phase * 0.6 + i * 0.18))) * env
          : (0.12 + 0.08 * Math.sin(phase + i * 0.35)) * env;
        const barH = Math.max(4, amp * (h - 14));
        const grad = ctx.createLinearGradient(0, h / 2 - barH / 2, 0, h / 2 + barH / 2);
        grad.addColorStop(0, color);
        grad.addColorStop(1, '#6366f1');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(i * barW + 2, (h - barH) / 2, Math.max(3, barW - 4), barH, 4)
                      : ctx.fillRect(i * barW + 2, (h - barH) / 2, Math.max(3, barW - 4), barH);
        ctx.fill();
      }
      if (alive) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  };

  /* ---------- SVG Graphical Builders ---------- */
  App.buildRingSVG = function (percent, color, label) {
    const r = 27;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - Math.min(100, Math.max(0, percent)) / 100);
    return `
      <div class="skill-ring-wrap">
        <svg viewBox="0 0 68 68" width="68" height="68">
          <circle class="ring-bg" cx="34" cy="34" r="${r}"></circle>
          <circle class="ring-progress" cx="34" cy="34" r="${r}" stroke="${color}"
            stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
        </svg>
        <div class="skill-ring-val">${label}</div>
      </div>`;
  };

  App.buildRadarSVG = function (bands) {
    // bands = [L, R, W, S] on scale 0..9
    const cx = 140, cy = 132, maxR = 92;
    const labels = [
      { name: 'Listening', angle: -Math.PI / 2, val: bands[0], color: '#38bdf8' },
      { name: 'Reading',   angle: 0,            val: bands[1], color: '#fbbf24' },
      { name: 'Writing',   angle: Math.PI / 2,  val: bands[2], color: '#34d399' },
      { name: 'Speaking',  angle: Math.PI,      val: bands[3], color: '#f472b6' }
    ];

    const ringLevels = [3, 5, 7, 9];
    const gridPolys = ringLevels.map(lv => {
      const r = (lv / 9) * maxR;
      const pts = labels.map(l => `${(cx + r * Math.cos(l.angle)).toFixed(1)},${(cy + r * Math.sin(l.angle)).toFixed(1)}`).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>`;
    }).join('');

    const axes = labels.map(l => {
      const x2 = cx + maxR * Math.cos(l.angle);
      const y2 = cy + maxR * Math.sin(l.angle);
      const lx = cx + (maxR + 28) * Math.cos(l.angle);
      const ly = cy + (maxR + 18) * Math.sin(l.angle);
      return `
        <line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="rgba(148,163,184,0.25)" stroke-dasharray="3,3"/>
        <text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="11.5" font-weight="700">${l.name}</text>
        <text x="${lx}" y="${ly + 14}" text-anchor="middle" fill="${l.color}" font-size="11" font-weight="800" font-family="JetBrains Mono">${l.val.toFixed(1)}</text>`;
    }).join('');

    const dataPts = labels.map(l => {
      const r = (Math.min(9, Math.max(2, l.val)) / 9) * maxR;
      return `${(cx + r * Math.cos(l.angle)).toFixed(1)},${(cy + r * Math.sin(l.angle)).toFixed(1)}`;
    }).join(' ');

    const dots = labels.map(l => {
      const r = (Math.min(9, Math.max(2, l.val)) / 9) * maxR;
      const x = cx + r * Math.cos(l.angle);
      const y = cy + r * Math.sin(l.angle);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${l.color}" stroke="#fff" stroke-width="1.8"/>`;
    }).join('');

    return `
      <svg class="radar-svg" viewBox="0 0 280 272" aria-label="4-Skill IELTS Band Radar Chart">
        ${gridPolys}
        ${axes}
        <polygon class="radar-polygon" points="${dataPts}"></polygon>
        ${dots}
      </svg>`;
  };

  App.buildWeeklyBarSVG = function (weeklyXP) {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const maxV = Math.max(100, ...weeklyXP);
    const todayIdx = (new Date().getDay() + 6) % 7;
    const bars = weeklyXP.map((v, i) => {
      const h = Math.max(8, Math.round((v / maxV) * 115));
      const x = 18 + i * 42;
      const y = 135 - h;
      const fill = i === todayIdx ? 'url(#barGradActive)' : 'url(#barGrad)';
      return `
        <g>
          <rect x="${x}" y="${y}" width="24" height="${h}" rx="7" fill="${fill}">
            <title>${days[i]}: ${v} XP</title>
          </rect>
          <text x="${x + 12}" y="${y - 6}" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="9.5" font-family="JetBrains Mono">${v}</text>
          <text x="${x + 12}" y="154" text-anchor="middle" fill="currentColor" opacity="${i === todayIdx ? 1 : 0.65}" font-size="10.5" font-weight="${i === todayIdx ? 800 : 600}">${days[i]}</text>
        </g>`;
    }).join('');

    return `
      <svg viewBox="0 0 320 168" style="width:100%;height:auto;" aria-label="Weekly XP Activity Bar Chart">
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#6366f1"/>
            <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.55"/>
          </linearGradient>
          <linearGradient id="barGradActive" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#ec4899"/>
          </linearGradient>
        </defs>
        <line x1="12" y1="136" x2="308" y2="136" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>
        ${bars}
      </svg>`;
  };
})(window.IELTSApp);
