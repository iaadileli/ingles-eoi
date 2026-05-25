// App: navegación + progreso + respuestas + copiar prompt
(function () {
  'use strict';

  const PROG_KEY = 'eoi.progress.v1';
  const ANS_KEY  = 'eoi.answers.v1';

  const app = document.getElementById('app');
  const topTitle = document.getElementById('topTitle');
  const backBtn = document.getElementById('back');
  const resetBtn = document.getElementById('reset');
  const toast = document.getElementById('toast');

  // ---------- Progress ----------
  const loadProgress = () => { try { return JSON.parse(localStorage.getItem(PROG_KEY)) || {}; } catch { return {}; } };
  const saveProgress = (p) => localStorage.setItem(PROG_KEY, JSON.stringify(p));
  const isDone = (dia, p = loadProgress()) => !!p[dia];
  function setDone(dia, done) {
    const p = loadProgress();
    if (done) p[dia] = true; else delete p[dia];
    saveProgress(p);
  }
  const totalDone = () => Object.keys(loadProgress()).length;

  // ---------- Answers ----------
  const loadAnswers = () => { try { return JSON.parse(localStorage.getItem(ANS_KEY)) || {}; } catch { return {}; } };
  const saveAnswers = (a) => localStorage.setItem(ANS_KEY, JSON.stringify(a));
  function getAnswer(dia, key) {
    const all = loadAnswers();
    return (all[dia] && all[dia][key]) || '';
  }
  function setAnswer(dia, key, value) {
    const all = loadAnswers();
    if (!all[dia]) all[dia] = {};
    if (value && value.trim()) all[dia][key] = value;
    else { delete all[dia][key]; if (!Object.keys(all[dia]).length) delete all[dia]; }
    saveAnswers(all);
  }
  function dayHasAnswers(dia) {
    const all = loadAnswers();
    return !!(all[dia] && Object.values(all[dia]).some(v => v && v.trim()));
  }

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(msg, isError = false) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.toggle('error', isError);
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2200);
  }

  // ---------- Router ----------
  function parseHash() {
    const h = (location.hash || '#/').replace(/^#/, '');
    const m = h.match(/^\/dia\/(\d+)$/);
    if (m) return { view: 'day', dia: parseInt(m[1], 10) };
    if (h === '/verbos') return { view: 'verbs' };
    return { view: 'home' };
  }

  function render() {
    const route = parseHash();
    if (route.view === 'day') renderDay(route.dia);
    else if (route.view === 'verbs') renderVerbs();
    else renderHome();
  }

  // ---------- Home ----------
  function renderHome() {
    topTitle.textContent = 'Inglés EOI · B1';
    backBtn.hidden = true;
    const tpl = document.getElementById('tpl-home').content.cloneNode(true);
    app.innerHTML = '';
    app.appendChild(tpl);

    const progress = loadProgress();
    app.querySelectorAll('.day-list').forEach(list => {
      const week = parseInt(list.dataset.week, 10);
      LESSONS.filter(l => l.semana === week).forEach(l => {
        const li = document.createElement('li');
        const done = isDone(l.dia, progress);
        const hasAns = dayHasAnswers(l.dia);
        const cls = ['day-card'];
        if (done) cls.push('done');
        if (hasAns) cls.push('has-answers');
        if (l.tipo === 'simulacro') cls.push('simulacro');
        li.innerHTML = `
          <a href="#/dia/${l.dia}" class="${cls.join(' ')}">
            <div class="day-num">${l.dia}</div>
            <div class="day-meta">
              <div class="day-title">${l.titulo}</div>
              <div class="day-sub">${l.fecha}${l.tipo === 'simulacro' ? ' · Simulacro' : ''}${hasAns ? ' · borrador guardado' : ''}</div>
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

  // ---------- Verbs reference ----------
  function renderVerbs() {
    topTitle.textContent = 'Verbos irregulares';
    backBtn.hidden = false;
    const tpl = document.getElementById('tpl-verbs').content.cloneNode(true);
    app.innerHTML = '';
    app.appendChild(tpl);

    const container = document.getElementById('verbGroups');
    const totalVerbs = VERB_GROUPS.reduce((n, g) => n + g.verbs.length, 0);

    VERB_GROUPS.forEach(group => {
      const groupEl = document.createElement('section');
      groupEl.className = `verb-group group-${group.color}`;
      const rows = group.verbs.map(v => `
        <tr class="${v.source === 'extra' ? 'is-extra' : ''}">
          <td class="v-inf">${v.inf}</td>
          <td class="v-past">${v.past}</td>
          <td class="v-pp">${v.pp}</td>
          <td class="v-es">${v.es}</td>
        </tr>`).join('');
      groupEl.innerHTML = `
        <header class="vg-head">
          <h3>${group.name}</h3>
          <span class="vg-pattern">${group.pattern}</span>
        </header>
        <p class="vg-desc">${group.description}</p>
        <div class="vg-table-wrap">
          <table class="vg-table">
            <thead><tr><th>Infinitive</th><th>Past</th><th>Participle</th><th>Español</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <p class="vg-count">${group.verbs.length} verbos</p>`;
      container.appendChild(groupEl);
    });

    const totalEl = document.createElement('p');
    totalEl.className = 'verbs-total';
    totalEl.textContent = `Total: ${totalVerbs} verbos · ${VERB_GROUPS.length} grupos`;
    container.appendChild(totalEl);

    window.scrollTo({ top: 0 });
  }

  // ---------- Day view ----------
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

    const body = document.getElementById('dBody');
    body.innerHTML = l.html;

    // Inyectar textareas en las secciones respondibles
    const sections = enhanceWithTextareas(dia, body);

    // CTA marcar día
    const cta = document.getElementById('markDone');
    const refreshCta = () => {
      const done = isDone(l.dia);
      cta.classList.toggle('done', done);
      cta.textContent = done ? 'Día completado' : 'Marcar día como completado';
    };
    refreshCta();
    cta.addEventListener('click', () => { setDone(l.dia, !isDone(l.dia)); refreshCta(); });

    // Copiar
    document.getElementById('copyBtn').addEventListener('click', () => copyForCorrection(l, sections));

    // Navegación
    const prev = document.getElementById('prevDay');
    const next = document.getElementById('nextDay');
    if (dia > 1) prev.href = `#/dia/${dia - 1}`; else prev.classList.add('disabled');
    if (dia < 21) next.href = `#/dia/${dia + 1}`; else next.classList.add('disabled');

    window.scrollTo({ top: 0 });
  }

  // ---------- Enhance: añade textareas y devuelve metadata por sección ----------
  function enhanceWithTextareas(dia, container) {
    // Trocear por <h3>
    const children = Array.from(container.children);
    const sections = [];
    let cur = null;
    for (const node of children) {
      if (node.tagName === 'H3') {
        if (cur) sections.push(cur);
        cur = { h3: node, nodes: [] };
      } else if (cur) {
        cur.nodes.push(node);
      }
    }
    if (cur) sections.push(cur);

    const answerable = [];
    let secIdx = 0;
    sections.forEach(sec => {
      const title = sec.h3.textContent.trim();
      if (!isAnswerable(title, sec.nodes)) return;
      secIdx++;
      const key = 's' + secIdx;
      const exerciseText = extractSectionText(sec.nodes);
      answerable.push({ title, key, exerciseText });

      // Crear bloque con textarea
      const wrap = document.createElement('div');
      wrap.className = 'answer-block';
      const cleanTitle = title.replace(/^\d+\.\s*/, '');
      wrap.innerHTML = `
        <label for="ans-${dia}-${key}">Tus respuestas · ${escapeHtml(cleanTitle)}</label>
        <textarea id="ans-${dia}-${key}" class="answer-input" placeholder="Escribe aquí tus respuestas…"></textarea>
        <div class="answer-saved">Guardado ✓</div>`;
      const ta = wrap.querySelector('textarea');
      const saved = wrap.querySelector('.answer-saved');
      ta.value = getAnswer(dia, key);

      let savedTimer = null;
      ta.addEventListener('input', () => {
        setAnswer(dia, key, ta.value);
        saved.classList.add('visible');
        clearTimeout(savedTimer);
        savedTimer = setTimeout(() => saved.classList.remove('visible'), 1200);
      });

      // Insertar al final de la sección, antes del siguiente h3 o al final del container
      const lastNode = sec.nodes[sec.nodes.length - 1] || sec.h3;
      lastNode.after(wrap);
    });

    return answerable;
  }

  function isAnswerable(title, nodes) {
    if (/\bEjercicio\b|\bOutput\b|^Parte\s+\d+/i.test(title)) return true;
    const TASK_RE = /(\bEscribe\s+(\d+|al\s*menos|6-8|un)\b|Tarea\s*[:A-Z]|\bTraduce\b|\bPasa\s+(de|a)\b|\bGraba\b|\bDefiende\b|\bImagina\b|\bIdentifica\b|\bCompleta\s+con\b|\bUne\s+las\b|\bResponde\b|\bHabla\s+(en\s+voz|1\s+minuto)|\belige\s+(el|UNO)\b|\bCuenta\s+(una|en)\b|\bDescribe\s+a\s+alguien\b)/i;
    return nodes.some(n => n.tagName === 'P' && TASK_RE.test(n.textContent));
  }

  function extractSectionText(nodes) {
    const out = [];
    for (const n of nodes) {
      const tag = n.tagName;
      if (tag === 'TABLE') continue;
      if (tag === 'OL') {
        out.push(Array.from(n.children).map((li, i) => `${i + 1}. ${cleanInline(li)}`).join('\n'));
      } else if (tag === 'UL') {
        out.push(Array.from(n.children).map(li => `- ${cleanInline(li)}`).join('\n'));
      } else if (tag === 'BLOCKQUOTE') {
        out.push(n.textContent.trim().split('\n').map(l => '> ' + l.trim()).join('\n'));
      } else if (tag === 'H4') {
        out.push('\n— ' + n.textContent.trim() + ' —');
      } else if (tag === 'P' || tag === 'DIV') {
        const t = cleanInline(n);
        if (t) out.push(t);
      } else {
        const t = n.textContent ? n.textContent.trim() : '';
        if (t) out.push(t);
      }
    }
    return out.filter(Boolean).join('\n\n').trim();
  }

  function cleanInline(node) {
    return (node.textContent || '').replace(/\s+/g, ' ').trim();
  }

  // ---------- Copy ----------
  async function copyForCorrection(lesson, sections) {
    const filled = sections.filter(s => (getAnswer(lesson.dia, s.key) || '').trim());
    if (!filled.length) {
      const ok = confirm('Aún no has escrito respuestas. ¿Copiar igual el enunciado del día?');
      if (!ok) return;
    }

    const SEP = '━'.repeat(40);
    const lines = [];
    lines.push(`Estoy preparando la EOI B1 (examen 12 jun 2026). Hoy he hecho el **Día ${lesson.dia} (${lesson.fecha}) — ${lesson.titulo}**.`);
    lines.push('');
    lines.push('Corrígeme por favor las respuestas de abajo. Para cada error: marca qué está mal, explica la regla en español (por qué, no solo el nombre del tiempo verbal) y dame la versión correcta. Al final, dame nota orientativa /10 y los 2-3 fallos que más se repiten.');
    lines.push('');

    const blocks = filled.length ? filled : sections;
    blocks.forEach((s, i) => {
      const cleanTitle = s.title.replace(/^\d+\.\s*/, '');
      lines.push(SEP);
      lines.push(`### ${cleanTitle}`);
      lines.push(SEP);
      lines.push('');
      lines.push('**Enunciado:**');
      lines.push(s.exerciseText || '(sin enunciado detectado)');
      lines.push('');
      const ans = (getAnswer(lesson.dia, s.key) || '').trim();
      lines.push('**Mis respuestas:**');
      lines.push(ans || '(no he escrito nada todavía)');
      lines.push('');
    });

    const text = lines.join('\n').trim() + '\n';

    try {
      await copyToClipboard(text);
      showToast(`Copiado ${filled.length || 0} bloque(s) · pégalo en Claude Code`);
    } catch (e) {
      showToast('No se pudo copiar. Mantén pulsado y "Pegar" no funciona — prueba a seleccionar manualmente.', true);
      console.warn('clipboard error', e);
      // Fallback: abrir prompt para seleccionar
      window.prompt('Copia este texto manualmente (Cmd/Ctrl+C):', text);
    }
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    // Fallback para contextos no seguros
    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus(); ta.select();
      try {
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error('execCommand falló'));
      } catch (err) {
        document.body.removeChild(ta);
        reject(err);
      }
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // ---------- Events ----------
  backBtn.addEventListener('click', () => {
    if (location.hash && location.hash !== '#/') location.hash = '#/';
    else history.back();
  });
  resetBtn.addEventListener('click', () => {
    const opts = ['Solo progreso (días marcados)', 'Solo respuestas escritas', 'Todo (progreso + respuestas)', 'Cancelar'];
    const choice = prompt(`¿Qué quieres reiniciar?\n1. ${opts[0]}\n2. ${opts[1]}\n3. ${opts[2]}\n\nEscribe 1, 2 o 3 (cualquier otra cosa cancela):`);
    if (choice === '1') { localStorage.removeItem(PROG_KEY); render(); showToast('Progreso reiniciado'); }
    else if (choice === '2') { localStorage.removeItem(ANS_KEY); render(); showToast('Respuestas borradas'); }
    else if (choice === '3') { localStorage.removeItem(PROG_KEY); localStorage.removeItem(ANS_KEY); render(); showToast('Todo reiniciado'); }
  });
  window.addEventListener('hashchange', render);

  // ---------- Boot ----------
  render();
})();
