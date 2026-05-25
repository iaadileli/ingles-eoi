// App: navegación + progreso en localStorage
(function () {
  'use strict';

  const STORAGE_KEY = 'eoi.progress.v1';
  const app = document.getElementById('app');
  const topTitle = document.getElementById('topTitle');
  const backBtn = document.getElementById('back');
  const resetBtn = document.getElementById('reset');

  // ---- Progress ----
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  }
  function saveProgress(p) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  }
  function isDone(dia, p = loadProgress()) { return !!p[dia]; }
  function setDone(dia, done) {
    const p = loadProgress();
    if (done) p[dia] = true; else delete p[dia];
    saveProgress(p);
  }
  function totalDone() {
    return Object.keys(loadProgress()).length;
  }

  // ---- Router ----
  function parseHash() {
    const h = (location.hash || '#/').replace(/^#/, '');
    const m = h.match(/^\/dia\/(\d+)$/);
    if (m) return { view: 'day', dia: parseInt(m[1], 10) };
    return { view: 'home' };
  }

  function render() {
    const route = parseHash();
    if (route.view === 'day') renderDay(route.dia);
    else renderHome();
  }

  // ---- Home ----
  function renderHome() {
    topTitle.textContent = 'Inglés EOI · B1';
    backBtn.hidden = true;
    const tpl = document.getElementById('tpl-home').content.cloneNode(true);
    app.innerHTML = '';
    app.appendChild(tpl);

    const lists = app.querySelectorAll('.day-list');
    const progress = loadProgress();
    lists.forEach(list => {
      const week = parseInt(list.dataset.week, 10);
      LESSONS.filter(l => l.semana === week).forEach(l => {
        const li = document.createElement('li');
        const done = isDone(l.dia, progress);
        li.innerHTML = `
          <a href="#/dia/${l.dia}" class="day-card${done ? ' done' : ''}${l.tipo === 'simulacro' ? ' simulacro' : ''}">
            <div class="day-num">${l.dia}</div>
            <div class="day-meta">
              <div class="day-title">${l.titulo}</div>
              <div class="day-sub">${l.fecha}${l.tipo === 'simulacro' ? ' · Simulacro' : ''}</div>
            </div>
            <div class="day-check">✓</div>
          </a>`;
        list.appendChild(li);
      });
    });

    const done = totalDone();
    document.getElementById('progressDone').textContent = done;
    document.getElementById('progressBar').style.width = (done / 21 * 100) + '%';

    window.scrollTo({ top: 0 });
  }

  // ---- Day view ----
  function renderDay(dia) {
    const l = LESSONS.find(x => x.dia === dia);
    if (!l) { location.hash = '#/'; return; }

    topTitle.textContent = `Día ${l.dia} · ${l.fecha}`;
    backBtn.hidden = false;

    const tpl = document.getElementById('tpl-day').content.cloneNode(true);
    app.innerHTML = '';
    app.appendChild(tpl);

    document.getElementById('dEyebrow').textContent =
      `Semana ${l.semana} · ${l.tipo === 'simulacro' ? 'Simulacro' : 'Lección'}`;
    document.getElementById('dTitle').textContent = l.titulo;
    document.getElementById('dPorque').textContent = l.porque;
    document.getElementById('dBody').innerHTML = l.html;

    const cta = document.getElementById('markDone');
    function refreshCta() {
      const done = isDone(l.dia);
      cta.classList.toggle('done', done);
      cta.textContent = done ? 'Día completado' : 'Marcar día como completado';
    }
    refreshCta();
    cta.addEventListener('click', () => {
      setDone(l.dia, !isDone(l.dia));
      refreshCta();
    });

    const prev = document.getElementById('prevDay');
    const next = document.getElementById('nextDay');
    if (dia > 1) prev.href = `#/dia/${dia - 1}`;
    else prev.classList.add('disabled');
    if (dia < 21) next.href = `#/dia/${dia + 1}`;
    else next.classList.add('disabled');

    window.scrollTo({ top: 0 });
  }

  // ---- Events ----
  backBtn.addEventListener('click', () => {
    if (location.hash && location.hash !== '#/') location.hash = '#/';
    else history.back();
  });
  resetBtn.addEventListener('click', () => {
    if (confirm('¿Reiniciar todo el progreso? No se puede deshacer.')) {
      localStorage.removeItem(STORAGE_KEY);
      render();
    }
  });
  window.addEventListener('hashchange', render);

  // ---- Boot ----
  render();
})();
