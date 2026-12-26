/* =========================================================
   IELTS Mastery Quest — App Router & Shell Controller
   ========================================================= */
window.IELTSApp = window.IELTSApp || {};

(function (App) {
  const VIEW_META = {
    dashboard:    { title: 'IELTS Command Hub',       sub: 'Interactive Island Map, Radar Analytics & Band Calculator' },
    roadmap:      { title: 'Study Roadmap',           sub: '30-Day & 60-Day Interactive IELTS Preparation Plans' },
    vault:        { title: 'Band 9.0 Study Vault',    sub: 'All 14 Reading Types, 4×4 Rubrics, 12 Idea Bank, Spelling & Mistake Bank' },
    listening:    { title: 'Listening Lab',           sub: 'Parts 1–4 Audio Simulator, Spelling Drill & Interactive Campus Map' },
    reading:      { title: 'Reading Arena',           sub: '5 Full Passages, Highlighter & Evidence Locator' },
    writing:      { title: 'Writing Observatory',     sub: 'Interactive Charts/Maps, Full Band 9 Essays & Live Analyzer' },
    speaking:     { title: 'Speaking Studio',         sub: 'Parts 1–3 Coach, Cue Cards & Live Voice Recorder' },
    vocab:        { title: 'Vocab & Grammar Arcade',  sub: '60+ 3D Flashcards, Custom Deck, Match Game & Grammar Clinic' },
    mock:         { title: 'Full IELTS Mock Exam',    sub: 'Timed 4-Skill Simulation with Visual Band Certificate' },
    achievements: { title: 'Trophies & Progress',     sub: 'Rank Ladder, Badges & Local Backup Manager' }
  };

  App.currentView = 'dashboard';

  App.navigate = function (viewName) {
    if (!VIEW_META[viewName] || !App.views[viewName]) viewName = 'dashboard';
    App.clearAllTimers();
    App.currentView = viewName;
    if (location.hash !== `#${viewName}`) {
      history.replaceState(null, '', `#${viewName}`);
    }

    // Update Header
    document.getElementById('topbar-title').textContent = VIEW_META[viewName].title;
    document.getElementById('topbar-subtitle').textContent = VIEW_META[viewName].sub;

    // Active Nav States (Sidebar + Mobile Bottom Nav)
    document.querySelectorAll('.nav-item, .mob-nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    // Close mobile sidebar drawer if open
    closeMobileSidebar();

    // Render target view
    const main = document.getElementById('main-content');
    main.innerHTML = '';
    App.views[viewName](main);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    App.syncHUD();
  };

  function openMobileSidebar() {
    document.getElementById('app-sidebar').classList.add('open');
    document.getElementById('sidebar-backdrop').classList.add('open');
  }

  function closeMobileSidebar() {
    document.getElementById('app-sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').classList.remove('open');
  }

  function initShell() {
    App.syncHUD();

    // Pre-warm speech synthesis voices list on Chrome/Edge
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }

    // Sidebar & Mobile Bottom Nav click delegation
    document.querySelectorAll('.nav-item, .mob-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        App.playSound('click');
        App.navigate(btn.dataset.view);
      });
    });

    // Mobile drawer controls
    document.getElementById('open-sidebar-btn').addEventListener('click', openMobileSidebar);
    document.getElementById('close-sidebar-btn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);

    document.getElementById('open-reset-modal-btn').addEventListener('click', () => {
      App.playSound('click');
      App.openResetManager();
    });

    // Topbar toggles
    document.getElementById('toggle-theme-btn').addEventListener('click', () => {
      App.state.theme = App.state.theme === 'dark' ? 'light' : 'dark';
      App.playSound('click');
      App.saveState();
    });

    document.getElementById('toggle-bangla-btn').addEventListener('click', () => {
      App.state.showBangla = !App.state.showBangla;
      App.playSound('click');
      App.saveState();
      App.showToast(App.state.showBangla ? 'Bangla tips & meanings ON' : 'Bangla tips hidden (English-only mode)', 'info');
    });

    document.getElementById('toggle-sound-btn').addEventListener('click', () => {
      App.state.soundOn = !App.state.soundOn;
      App.saveState();
      if (App.state.soundOn) App.playSound('click');
    });

    // Academic / General Track Switcher
    document.querySelectorAll('.track-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        App.state.track = btn.dataset.track;
        App.playSound('click');
        App.saveState();
        App.showToast(`Switched to IELTS ${App.state.track === 'academic' ? 'Academic' : 'General Training'} focus`, 'info');
        if (App.currentView === 'dashboard') App.navigate('dashboard');
      });
    });

    // Modal closing
    document.getElementById('modal-close').addEventListener('click', App.closeModal);
    document.getElementById('app-modal').addEventListener('click', e => {
      if (e.target.id === 'app-modal') App.closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') App.closeModal();
    });

    // Initial Route
    const hashView = (location.hash || '#dashboard').replace('#', '');
    App.navigate(VIEW_META[hashView] ? hashView : 'dashboard');
  }

  document.addEventListener('DOMContentLoaded', initShell);
})(window.IELTSApp);
