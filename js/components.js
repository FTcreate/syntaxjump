/* Wiederverwendbare Bausteine der Oberfläche:
   Code-Beispiel-Box, Hilfesystem, Quizfrage, Prüfliste, Status-Chips */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});
  const { h, md, inline, esc, diffLines } = CA.util;
  const C = {};

  // Hervorgehobenen HTML-Text in Zeilen teilen, ohne <span>-Tags zu zerreißen
  function highlightLines(code, lang) {
    const hl = CA.highlight(code, lang);
    const lines = [];
    let cur = '';
    let open = null;
    const re = /(<span class="[^"]*">)|(<\/span>)|(\n)|([^<\n]+|<)/g;
    let m;
    while ((m = re.exec(hl))) {
      if (m[1]) { open = m[1]; cur += m[1]; }
      else if (m[2]) { open = null; cur += m[2]; }
      else if (m[3]) { if (open) cur += '</span>'; lines.push(cur); cur = open || ''; }
      else cur += m[4];
    }
    lines.push(cur);
    return lines;
  }
  C.highlightLines = highlightLines;

  // Reiner Code-Block mit Zeilennummern
  C.codeLines = function (code, lang, opts) {
    opts = opts || {};
    const lines = highlightLines(code, lang);
    const pre = h('div', { class: 'code-pre' });
    lines.forEach((l, i) => {
      const nr = i + 1;
      pre.appendChild(h('div', { class: 'code-line' + (opts.mark && opts.mark.includes(nr) ? ' err-line' : ''), 'data-line': nr },
        h('span', { class: 'ln' }, nr), h('span', { class: 'lc', html: l || ' ' })));
    });
    return pre;
  };

  C.simpleCode = function (code, lang, title) {
    return h('div', { class: 'code-box' },
      h('div', { class: 'code-head' }, h('span', { class: 'code-title' }, title || ''), h('span', { class: 'code-lang' }, lang),
        h('button', { class: 'btn btn-xs', type: 'button', onclick: async () => { const ok = await CA.util.copyText(code); CA.app.toast(ok ? 'Code kopiert.' : 'Kopieren nicht möglich.', ok ? '' : 'err'); } }, 'Kopieren')),
      C.codeLines(code, lang));
  };

  function diffView(a, b, lang) {
    const d = diffLines(a, b);
    const pre = h('div', { class: 'code-pre' });
    let nr = 0;
    for (const row of d) {
      if (row.t !== '-') nr++;
      const cls = row.t === '+' ? ' add' : row.t === '-' ? ' del' : '';
      pre.appendChild(h('div', { class: 'code-line' + cls }, h('span', { class: 'ln' }, row.t === '-' ? '' : nr), h('span', { class: 'lc', html: CA.highlight(row.text, lang) || ' ' })));
    }
    return pre;
  }
  C.diffView = diffView;

  // Interaktives Code-Beispiel: kopieren, Zeilen erklären, verändern, vergleichen, Fehler zeigen
  C.exampleBox = function (ex, ctx) {
    ctx = ctx || {};
    const lang = ex.sprache || 'html';
    const zeilen = ex.zeilen || {};
    const hasExpl = Object.keys(zeilen).length > 0;
    let showAll = false;
    const body = h('div');
    const panel = h('div', { class: 'code-panel hidden' });
    let mode = 'code';

    function renderCode() {
      body.innerHTML = '';
      const lines = highlightLines(ex.code, lang);
      const pre = h('div', { class: 'code-pre' });
      lines.forEach((l, i) => {
        const nr = i + 1;
        const expl = zeilen[nr];
        const line = h('div', { class: 'code-line' + (expl ? ' has-expl' : ''), title: expl ? 'Klicken für Erklärung' : null },
          h('span', { class: 'ln' }, nr), h('span', { class: 'lc', html: l || ' ' }));
        pre.appendChild(line);
        if (expl) {
          const box = h('div', { class: 'note note-accent line-expl' + (showAll ? '' : ' hidden'), html: '<div class="note-title">Zeile ' + nr + '</div>' + md(expl) });
          line.addEventListener('click', () => { box.classList.toggle('hidden'); line.classList.toggle('sel', !box.classList.contains('hidden')); });
          if (showAll) line.classList.add('sel');
          pre.appendChild(box);
        }
      });
      body.appendChild(pre);
    }

    const btn = (label, fn, cond) => (cond === false ? null : h('button', { class: 'btn btn-xs', type: 'button', onclick: fn }, label));
    const explBtn = btn('Erklärung anzeigen', () => {
      showAll = !showAll; mode = 'code'; panel.classList.add('hidden');
      explBtn.textContent = showAll ? 'Erklärung ausblenden' : 'Erklärung anzeigen';
      renderCode();
    }, hasExpl);
    const diffBtn = btn('Unterschied ansehen', () => {
      if (mode === 'diff') { mode = 'code'; renderCode(); diffBtn.textContent = 'Unterschied ansehen'; panel.classList.add('hidden'); return; }
      mode = 'diff';
      diffBtn.textContent = 'Original zeigen';
      body.innerHTML = '';
      body.appendChild(diffView(ex.code, ex.variante.code, lang));
      panel.innerHTML = '<div class="note-title" style="color:var(--accent-2)">' + esc(ex.variante.titel || 'Veränderte Version') + '</div>' + md(ex.variante.erklaerung) +
        '<p class="tiny">Grün = hinzugefügt, rot durchgestrichen = entfernt.</p>';
      panel.classList.remove('hidden');
    }, !!ex.variante);
    const errBtn = btn('Typische Fehler', () => {
      if (!panel.classList.contains('hidden') && mode === 'fehler') { panel.classList.add('hidden'); mode = 'code'; return; }
      mode = 'fehler';
      panel.innerHTML = '';
      ex.fehler.forEach((f) => {
        panel.appendChild(h('div', { class: 'note note-err' }, h('div', { class: 'note-title' }, f.titel), h('div', { html: md(f.erklaerung) }),
          f.code ? C.simpleCode(f.code, lang, 'So sieht der Fehler aus') : null));
      });
      panel.classList.remove('hidden');
    }, !!(ex.fehler && ex.fehler.length));

    const files = ex.labor || (lang === 'py' ? { py: ex.code } : lang === 'sql' ? { sql: ex.code } : lang === 'cpp' ? { cpp: ex.code } : lang === 'css' ? { html: ex.html || '', css: ex.code } : lang === 'js' ? { html: ex.html || '', js: ex.code } : { html: ex.code, css: ex.css || '' });
    const box = h('div', { class: 'code-box' },
      h('div', { class: 'code-head' },
        h('span', { class: 'code-title' }, ex.titel || 'Beispiel'),
        h('span', { class: 'code-lang' }, lang),
        btn('Kopieren', async () => { const ok = await CA.util.copyText(ex.code); CA.app.toast(ok ? 'Code kopiert.' : 'Kopieren nicht möglich – markiere den Code und nutze Strg+C.', ok ? '' : 'err'); }),
        explBtn, diffBtn, errBtn,
        btn('Im Labor verändern', () => CA.app.openInLab(files, ex.titel, { datenbank: ex.datenbank || ctx.datenbank })),
        btn('Merken', () => CA.app.saveKnowledge({ typ: 'code', titel: ex.titel || 'Code-Beispiel', inhalt: ctx.quelle ? 'Aus ' + ctx.quelle : '', code: ex.code, sprache: lang, tags: ctx.tags || [] }))),
      body, panel);
    if (hasExpl) box.appendChild(h('div', { class: 'tiny', style: 'padding:0 14px 10px' }, 'Tipp: Zeilennummern in Türkis haben eine Erklärung – einfach auf die Zeile klicken.'));
    renderCode();
    return box;
  };

  // Hilfesystem mit 4 Stufen + Musterlösung
  C.helpSystem = function (lesson, opts) {
    opts = opts || {};
    const store = CA.app.store;
    const ls = store.lesson(lesson.id);
    const a = lesson.aufgabe;
    const wrap = h('div', { class: 'help-steps' });
    const steps = [
      { titel: 'Hilfe 1 – Denkanstoß', sub: 'Ein kleiner Hinweis ohne Code', inhalt: a.hilfen[0] },
      { titel: 'Hilfe 2 – Technischer Hinweis', sub: 'Welche Technik hilft?', inhalt: a.hilfen[1] },
      { titel: 'Hilfe 3 – Code-Skelett', sub: 'Lückentext zum Ergänzen', inhalt: a.hilfen[2] },
      { titel: 'Hilfe 4 – Vergleichbares Beispiel', sub: 'Ähnliches Problem, erklärt', inhalt: a.hilfen[3] },
    ];

    function render() {
      wrap.innerHTML = '';
      const challenge = store.state.einstellungen.herausforderung;
      steps.forEach((s, i) => {
        const offen = ls.hilfe >= i + 1;
        const verfuegbar = i === 0 || ls.hilfe >= i;
        const gesperrtDurchModus = challenge && i >= 2 && ls.checkVersuche < 1;
        const step = h('div', { class: 'help-step' + (!offen && !verfuegbar ? ' locked' : '') });
        const head = h('div', { class: 'help-step-head' }, h('div', { class: 'hs-title' }, s.titel, h('small', null, s.sub)));
        if (offen) head.appendChild(h('span', { class: 'chip chip-help' }, 'geöffnet'));
        else if (!verfuegbar) head.appendChild(h('span', { class: 'tiny' }, 'erst Hilfe ' + i + ' öffnen'));
        else if (gesperrtDurchModus) head.appendChild(h('span', { class: 'tiny' }, 'Herausforderungsmodus: erst einmal „Lösung prüfen"'));
        else head.appendChild(h('button', { class: 'btn btn-s', type: 'button', onclick: () => open(i + 1) }, 'Öffnen'));
        step.appendChild(head);
        if (offen) {
          const c = s.inhalt;
          const body = h('div', { class: 'help-step-body' });
          if (typeof c === 'string') body.innerHTML = md(c);
          else {
            body.appendChild(h('div', { html: md(c.text) }));
            if (c.code) body.appendChild(C.simpleCode(c.code, c.sprache || CA.inhalt.sprache(lesson), i === 2 ? 'Skelett – ergänze die Lücken (___)' : 'Vergleichbares Beispiel'));
            if (c.erklaerung) body.appendChild(h('div', { html: md(c.erklaerung) }));
          }
          step.appendChild(body);
        }
        wrap.appendChild(step);
      });

      // Musterlösung
      const sol = h('div', { class: 'help-step' });
      const solHead = h('div', { class: 'help-step-head' }, h('div', { class: 'hs-title' }, 'Musterlösung', h('small', null, 'Nur auf ausdrücklichen Wunsch')));
      sol.appendChild(solHead);
      if (ls.loesung) {
        solHead.appendChild(h('span', { class: 'chip chip-sol' }, 'angesehen'));
        const body = h('div', { class: 'help-step-body' });
        const L = a.loesung;
        if (L.py) body.appendChild(C.simpleCode(L.py, 'py', 'Lösung: Python'));
        if (L.sql) body.appendChild(C.simpleCode(L.sql, 'sql', 'Lösung: SQL'));
        if (L.cpp) body.appendChild(C.simpleCode(L.cpp, 'cpp', 'Lösung: C++'));
        if (L.html) body.appendChild(C.simpleCode(L.html, 'html', 'Lösung: HTML'));
        if (L.css) body.appendChild(C.simpleCode(L.css, 'css', 'Lösung: CSS'));
        if (L.js) body.appendChild(C.simpleCode(L.js, 'js', 'Lösung: JavaScript'));
        body.appendChild(h('div', { class: 'note note-info', html: '<div class="note-title">Warum funktioniert das?</div>' + md(L.erklaerung) }));
        const mine = store.state.labor['lektion:' + lesson.id];
        if (mine) {
          const cmpBox = h('div');
          body.appendChild(h('button', { class: 'btn btn-s', type: 'button', onclick: () => {
            cmpBox.innerHTML = '';
            const lang = L.py ? 'py' : L.sql ? 'sql' : L.cpp ? 'cpp' : L.html ? 'html' : 'css';
            cmpBox.appendChild(h('div', { class: 'code-box' }, h('div', { class: 'code-head' }, h('span', { class: 'code-title' }, 'Dein Code (rot) → Musterlösung (grün), ' + lang.toUpperCase())), diffView(mine.files[lang] || '', L[lang] || '', lang)));
          } }, 'Mit meinem Code vergleichen'));
          body.appendChild(cmpBox);
        }
        sol.appendChild(body);
      } else {
        solHead.appendChild(h('button', { class: 'btn btn-s btn-ghost', type: 'button', onclick: () => {
          if (!confirm('Musterlösung wirklich anzeigen?\n\nTipp: Öffne vorher die nächste Hilfestufe oder prüfe deinen Code noch einmal. Die Lektion zählt trotzdem als Fortschritt – nur dein Lernstand wird als „mit Lösung" vermerkt.')) return;
          ls.loesung = true;
          store.save();
          render();
          opts.onChange && opts.onChange();
        } }, 'Lösung zeigen'));
      }
      wrap.appendChild(sol);
      wrap.appendChild(h('p', { class: 'tiny', style: 'margin:4px 0 0' }, 'Hilfe zu nutzen kostet keine XP. Sie hilft nur dabei, deinen Lernstand ehrlich einzuschätzen.'));
    }

    function open(level) {
      if (!ls.gestartet) ls.gestartet = Date.now();
      ls.hilfe = Math.max(ls.hilfe, level);
      store.save();
      render();
      opts.onChange && opts.onChange();
    }

    render();
    return { el: wrap, render };
  };

  // Ergebnisliste der automatischen Prüfungen
  C.checkList = function (items, results) {
    const ul = h('ul', { class: 'req-list' });
    items.forEach((label, i) => {
      const r = results && results[i];
      const li = h('li', { class: r ? (r.ok ? 'pass' : 'fail') : '', html: inline(label) });
      if (r) li.setAttribute('aria-label', (r.ok ? 'erfüllt: ' : 'offen: ') + li.textContent);
      if (r && !r.ok && r.tipp) li.appendChild(h('div', { class: 'tiny' }, r.tipp));
      ul.appendChild(li);
    });
    return ul;
  };

  const TYP_LABEL = { mc: 'Multiple Choice', text: 'Erklären', code: 'Praktische Mini-Aufgabe' };

  // Eine Quizfrage. mode: 'lesson' (zählt für die Lektion) | 'review' (Wiederholung)
  C.quizQuestion = function (lesson, qi, opts) {
    opts = opts || {};
    const store = CA.app.store;
    const q = lesson.quiz[qi];
    const ls = store.lesson(lesson.id);
    const review = opts.mode === 'review';
    let answer = review ? null : ls.quiz[qi] || null;
    const el = h('div', { class: 'quiz-q' });

    function record(wert, punkte) {
      answer = { wert, punkte };
      if (review) {
        if (punkte >= 1) {
          CA.game.removeReview(store.state, lesson.id, qi);
          store.state.zaehler.wiederholungRichtig = (store.state.zaehler.wiederholungRichtig || 0) + 1;
          CA.app.award('wdh:' + lesson.id + ':' + qi + ':' + Date.now(), CA.game.XP.WIEDERHOLUNG, 'Wiederholungsfrage richtig');
        }
      } else {
        ls.quiz[qi] = answer;
        if (!ls.gestartet) ls.gestartet = Date.now();
        if (punkte < 1) CA.game.addReview(store.state, lesson.id, qi);
        if (punkte > 0) CA.app.award('quiz:' + lesson.id + ':' + qi, Math.round(CA.game.XP.QUIZ * punkte), 'Wissenstest ' + CA.inhalt.name(lesson));
      }
      store.save();
      CA.app.checkAchievements();
      render();
      opts.onAnswer && opts.onAnswer(answer);
    }

    function render() {
      el.innerHTML = '';
      el.appendChild(h('div', { class: 'quiz-type' }, (q.art || TYP_LABEL[q.typ]) + (review ? ' · aus ' + CA.inhalt.name(lesson) : '')));
      el.appendChild(h('div', { html: md(q.frage) }));
      const qLang = q.sprache || (lesson.track && lesson.track !== 'web' ? CA.inhalt.sprache(lesson) : 'html');
      if (q.code) el.appendChild(C.simpleCode(q.code, qLang));

      if (q.typ === 'mc') {
        let chosen = answer ? answer.wert : null;
        const opts2 = h('div', { class: 'quiz-opts' });
        const buttons = q.optionen.map((o, i) => {
          const b = h('button', { class: 'quiz-opt', type: 'button', disabled: !!answer, onclick: () => {
            chosen = i;
            buttons.forEach((x, k) => x.classList.toggle('chosen', k === i));
            checkBtn.disabled = false;
          } }, h('span', { class: 'opt-k' }, String.fromCharCode(65 + i)), h('span', { html: inline(o) }));
          if (answer) {
            if (i === q.richtig) b.classList.add('correct');
            else if (i === answer.wert) b.classList.add('wrong');
          }
          opts2.appendChild(b);
          return b;
        });
        el.appendChild(opts2);
        const checkBtn = h('button', { class: 'btn btn-s', type: 'button', disabled: true, onclick: () => record(chosen, chosen === q.richtig ? 1 : 0) }, 'Antwort prüfen');
        if (!answer) el.appendChild(checkBtn);
        else feedback(answer.punkte >= 1, q.erklaerung, answer.punkte < 1 && q.warumFalsch && q.warumFalsch[answer.wert]);
      }

      if (q.typ === 'text') {
        const ta = h('textarea', { placeholder: 'Antworte in eigenen Worten …', disabled: !!answer }, answer ? answer.wert : '');
        el.appendChild(ta);
        if (!answer || answer.punkte == null) {
          const sub = h('button', { class: 'btn btn-s', type: 'button', style: 'margin-top:8px', onclick: () => {
            if (ta.value.trim().length < 10) { CA.app.toast('Schreib ruhig ein, zwei Sätze – es gibt kein falsches Formulieren.', 'err'); return; }
            showModel(ta.value.trim());
          } }, 'Antwort abgeben');
          el.appendChild(sub);
        } else {
          el.appendChild(h('div', { class: 'note note-info', html: '<div class="note-title">Musterantwort</div>' + md(q.muster) }));
          el.appendChild(h('div', { class: 'tiny' }, 'Deine Selbsteinschätzung: ' + (answer.punkte >= 1 ? 'Hatte ich' : answer.punkte > 0 ? 'Teilweise' : 'Noch nicht')));
        }
      }

      if (q.typ === 'code') {
        const ta = h('textarea', { class: 'mono', placeholder: 'Code hier eingeben …', disabled: !!answer, rows: 3 }, answer ? answer.wert : '');
        el.appendChild(ta);
        if (!answer) {
          el.appendChild(h('button', { class: 'btn btn-s', type: 'button', style: 'margin-top:8px', onclick: () => {
            const v = ta.value;
            const ok = q.pruefen.every((p) => new RegExp(p, 'i').test(v));
            record(v, ok ? 1 : 0);
          } }, 'Prüfen'));
        } else {
          feedback(answer.punkte >= 1, q.erklaerung, answer.punkte < 1 ? q.tipp : null);
          el.appendChild(C.simpleCode(q.muster, qLang, 'Mögliche Lösung'));
        }
      }
    }

    function showModel(wert) {
      // Musterantwort zeigen, dann selbst einschätzen
      el.querySelectorAll('button').forEach((b) => b.remove());
      el.querySelector('textarea').disabled = true;
      el.appendChild(h('div', { class: 'note note-info', html: '<div class="note-title">Musterantwort – vergleiche mit deiner</div>' + md(q.muster) }));
      el.appendChild(h('div', { class: 'small muted', style: 'margin-bottom:6px' }, 'Wie gut passt deine Antwort? Sei ehrlich – das steuert nur deine Wiederholungen.'));
      el.appendChild(h('div', { class: 'row' },
        h('button', { class: 'btn btn-s', type: 'button', onclick: () => record(wert, 1) }, 'Hatte ich'),
        h('button', { class: 'btn btn-s', type: 'button', onclick: () => record(wert, 0.5) }, 'Teilweise'),
        h('button', { class: 'btn btn-s', type: 'button', onclick: () => record(wert, 0) }, 'Noch nicht')));
    }

    function feedback(ok, erklaerung, extra) {
      el.appendChild(h('div', { class: 'note ' + (ok ? 'note-ok' : 'note-err'),
        html: '<div class="note-title">' + (ok ? 'Richtig.' : 'Nicht ganz.') + '</div>' + (extra ? md(extra) : '') + md(erklaerung) }));
    }

    render();
    return el;
  };

  C.statusChip = function (ls, lesson) {
    if (lesson && !lesson.voll) return h('span', { class: 'chip chip-plan' }, 'geplant');
    if (!ls || !ls.abgeschlossen) {
      if (ls && ls.gestartet) return h('span', { class: 'chip chip-accent' }, 'begonnen');
      return h('span', { class: 'chip' }, 'offen');
    }
    const cls = { selbststaendig: 'chip-ok', mit_hilfe: 'chip-help', mit_loesung: 'chip-sol' }[ls.status] || 'chip-ok';
    return h('span', { class: 'chip ' + cls }, '✓ ' + CA.game.STATUS_TEXT[ls.status]);
  };

  C.bar = function (frac, thin) {
    return h('div', { class: 'bar' + (thin ? ' thin' : ''), role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(frac * 100) },
      h('span', { style: 'width:' + Math.max(0, Math.min(100, frac * 100)).toFixed(1) + '%' }));
  };

  C.note = function (typ, titel, text) {
    return h('div', { class: 'note note-' + typ, html: (titel ? '<div class="note-title">' + esc(titel) + '</div>' : '') + md(text) });
  };

  // Umschalter zwischen den Lernbereichen (Web / Python)
  C.trackSwitch = function () {
    const s = CA.app.store.state;
    const aktiv = s.einstellungen.track || 'web';
    return h('div', { class: 'row', role: 'group', 'aria-label': 'Lernbereich wählen' },
      h('span', { class: 'small muted' }, 'Lernbereich:'),
      CA.inhalt.TRACKS.map((t) => h('button', { class: 'chip' + (t.id === aktiv ? ' on' : ''), type: 'button', 'aria-pressed': t.id === aktiv ? 'true' : 'false',
        onclick: () => { s.einstellungen.track = t.id; CA.app.store.save(); CA.app.render(); } }, t.lang)));
  };

  CA.ui = C;
  CA.views = CA.views || {}; // Die Ansichten in js/views/ tragen sich hier ein
})();
