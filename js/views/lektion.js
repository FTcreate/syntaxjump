/* Tageslektion mit den Bereichen A–G:
   A Tagesziel · B Erklärung · C Code-Beispiele · D Aufgabe · E Hilfe · F Wissenstest · G Tagesabschluss */
(function () {
  const CA = globalThis.CA;
  const { h, md, inline, esc } = CA.util;

  // Aufgabe prüfen (wird von Lektion und Labor benutzt). Gibt immer ein Promise zurück:
  // Python-Aufgaben werden geprüft, indem der Code in der Sandbox ausgeführt wird.
  CA.lessonTools = {
    async pruefen(lesson, files) {
      const app = CA.app;
      const ls = app.store.lesson(lesson.id);
      if (!ls.gestartet) ls.gestartet = Date.now();
      const checks = lesson.aufgabe.checks;
      const results = checks.some(CA.python.istPruefung)
        ? await CA.python.pruefen(checks, files.py || '')
        : checks.some(CA.sql.istPruefung)
          ? await CA.sql.pruefen(checks, files.sql || '', { datenbank: lesson.datenbank })
          : checks.some(CA.cpp.istPruefung)
            ? await CA.cpp.pruefen(checks, files.cpp || '')
            : CA.checks.run(checks, files);
      ls.checkVersuche++;
      ls.letztePruefung = results.map((r) => r.ok);
      const ok = results.every((r) => r.ok);
      if (ok) {
        ls.checkBestanden = true;
        app.award('check:' + lesson.id, CA.game.XP.CHECK, 'Aufgabe aus ' + CA.inhalt.name(lesson) + ' bestanden');
      }
      app.store.save();
      app.checkAchievements();
      return { results, ok };
    },
  };

  const SECTIONS = [
    ['ziel', 'A', 'Tagesziel'],
    ['erklaerung', 'B', 'Erklärung'],
    ['beispiele', 'C', 'Code-Beispiele'],
    ['aufgabe', 'D', 'Praktische Aufgabe'],
    ['hilfe', 'E', 'Hilfesystem'],
    ['test', 'F', 'Wissenstest'],
    ['abschluss', 'G', 'Tagesabschluss'],
  ];

  function section(id, letter, title, ...content) {
    return h('section', { class: 'lesson-sec card', id: 'sec-' + id },
      h('div', { class: 'sec-head' }, h('span', { class: 'sec-letter' }, letter), h('h2', null, title)), ...content);
  }

  CA.views.lektion = function (main, params) {
    const app = CA.app;
    const lesson = CA.inhalt.lektion(params[0]);
    if (!lesson) return CA.views.notfound(main);
    if (!lesson.voll) return CA.views.geplant(main, lesson);
    const store = app.store;
    const ls = store.lesson(lesson.id);
    const phase = CA.inhalt.phase(lesson.phase);
    const { prev, next } = CA.inhalt.nachbarn(lesson.id);
    const name = CA.inhalt.name(lesson);
    const tags = [phase.kurz, name];
    const leer = lesson.track === 'python' ? { py: '' } : lesson.track === 'sql' ? { sql: '' } : lesson.track === 'cpp' ? { cpp: '' } : { html: '', css: '' };
    // Die Tageslektion folgt dem Lernbereich, in dem du gerade lernst
    if (store.state.einstellungen.track !== lesson.track) { store.state.einstellungen.track = lesson.track; store.save(); }
    document.getElementById('crumb').innerHTML = '<b>' + esc(name) + '</b> · ' + esc(lesson.titel);

    const layout = h('div', { class: 'lesson-layout' });
    const toc = h('nav', { class: 'lesson-toc', 'aria-label': 'Abschnitte der Lektion' }, SECTIONS.map(([id, l, t]) =>
      h('a', { href: '#/lektion/' + lesson.id + '/' + id, onclick: (e) => { e.preventDefault(); scrollToSec(id); history.replaceState(null, '', '#/lektion/' + lesson.id + '/' + id); } }, h('span', { class: 'toc-l' }, l), t)));
    const content = h('div');
    layout.append(toc, content);

    // Kopf
    content.appendChild(h('div', { class: 'lesson-hero' },
      h('div', { class: 'eyebrow' }, name + ' · ' + CA.inhalt.phaseName(phase) + ' – ' + phase.titel),
      h('h1', null, lesson.titel),
      h('div', { class: 'row' }, CA.ui.statusChip(ls, lesson), h('span', { class: 'tiny' }, 'ca. ' + (lesson.dauer || 30) + ' Minuten'))));

    // A – Tagesziel
    content.appendChild(section('ziel', 'A', 'Tagesziel',
      h('div', { html: md(lesson.ziel) }),
      h('div', { class: 'note note-accent', html: '<div class="note-title">Wofür brauchst du das später?</div>' + md(lesson.warum) }),
      lesson.bezug ? h('div', { class: 'note note-info', html: '<div class="note-title">Das kennst du schon</div>' + md(lesson.bezug) }) : null));

    // B – Erklärung
    const andersBox = h('div', { class: 'note note-info hidden', html: '<div class="note-title">Noch einmal anders erklärt</div>' + md(lesson.andersErklaert || '') });
    const quote = CA.game.quizQuote(ls, lesson);
    const struggling = quote != null && CA.game.quizFertig(ls, lesson) && quote < 0.6;
    if (struggling) andersBox.classList.remove('hidden');
    const expl = section('erklaerung', 'B', 'Verständliche Erklärung');
    lesson.erklaerung.forEach((b) => {
      const block = h('div', { class: 'expl-block' }, b.titel ? h('h3', null, b.titel) : null, h('div', { html: md(b.text) }));
      if (b.analogie) block.appendChild(h('div', { class: 'note analogie', html: '<div class="note-title" style="color:var(--accent-2)">Vergleich aus dem Alltag</div>' + md(b.analogie) }));
      if (b.code) block.appendChild(CA.ui.simpleCode(b.code, b.sprache || 'html', b.codeTitel || ''));
      if (b.achtung) block.appendChild(h('div', { class: 'note note-warn', html: '<div class="note-title">Häufiger Fehler</div>' + md(b.achtung) }));
      expl.appendChild(block);
    });
    if (lesson.andersErklaert) {
      expl.appendChild(h('div', { class: 'row', style: 'margin-top:14px' }, h('button', { class: 'btn btn-s', type: 'button', onclick: () => andersBox.classList.toggle('hidden') }, 'Erkläre es mir anders'),
        h('span', { class: 'tiny' }, 'Andere Worte, einfacheres Beispiel.')));
      expl.appendChild(andersBox);
    }
    content.appendChild(expl);

    // C – Beispiele
    const ex = section('beispiele', 'C', 'Interaktive Code-Beispiele',
      h('p', { class: 'small muted' }, 'Klicke auf Zeilen mit türkiser Nummer für eine Erklärung. Mit „Im Labor verändern" kannst du jedes Beispiel live ausprobieren.'));
    lesson.beispiele.forEach((b) => ex.appendChild(CA.ui.exampleBox(b, { quelle: name, tags, datenbank: lesson.datenbank })));
    content.appendChild(ex);

    // D – Aufgabe
    const a = lesson.aufgabe;
    const last = ls.letztePruefung;
    const aufg = section('aufgabe', 'D', 'Praktische Aufgabe: ' + a.titel,
      h('div', { html: md(a.text) }),
      h('div', { class: 'task-meta' },
        h('div', null, h('h4', null, 'Anforderungen'), h('ul', null, a.anforderungen.map((r) => h('li', { html: inline(r) })))),
        h('div', null, h('h4', null, 'Das darfst du verwenden'), h('ul', null, a.erlaubt.map((r) => h('li', { html: inline(r) }))))),
      h('h4', { style: 'margin-top:12px' }, 'Woran du erkennst, dass deine Lösung funktioniert'),
      h('p', { class: 'tiny', style: 'margin-top:-6px' }, 'Diese Punkte prüft die App automatisch, wenn du im Labor auf „Lösung prüfen" klickst.'),
      CA.ui.checkList(a.checks.map((c) => c.label), last ? last.map((ok) => ({ ok })) : null),
      a.erfolgExtra ? h('div', { class: 'small muted', html: md(a.erfolgExtra) }) : null,
      h('div', { class: 'row', style: 'margin-top:12px' },
        h('a', { class: 'btn btn-primary', href: '#/labor/' + lesson.id }, ls.checkBestanden ? 'Im Code-Labor öffnen' : 'Aufgabe im Code-Labor lösen'),
        ls.checkBestanden ? h('span', { class: 'chip chip-ok' }, '✓ alle Prüfungen bestanden') : ls.checkVersuche ? h('span', { class: 'tiny' }, ls.checkVersuche + ' Prüfversuch(e) – dranbleiben lohnt sich.') : null));
    content.appendChild(aufg);

    // E – Hilfe
    const help = CA.ui.helpSystem(lesson, { onChange: () => refreshFinish() });
    content.appendChild(section('hilfe', 'E', 'Hilfesystem', h('p', { class: 'small muted' }, 'Versuch es zuerst selbst. Wenn du festhängst, öffne die Hilfen der Reihe nach – jede Stufe verrät etwas mehr.'), help.el));

    // F – Wissenstest
    const testSec = section('test', 'F', 'Wissenstest');
    const quizHost = h('div');
    const quizSummary = h('div');
    testSec.append(h('p', { class: 'small muted' }, 'Antworte zuerst selbst. Erst danach siehst du, ob es stimmt – und warum.'), quizHost, quizSummary);
    function renderQuiz() {
      quizHost.innerHTML = '';
      lesson.quiz.forEach((q, i) => quizHost.appendChild(CA.ui.quizQuestion(lesson, i, { onAnswer: () => { renderSummary(); refreshFinish(); } })));
      renderSummary();
    }
    function renderSummary() {
      quizSummary.innerHTML = '';
      if (!CA.game.quizFertig(ls, lesson)) return;
      const q = CA.game.quizQuote(ls, lesson);
      const pct = Math.round(q * 100);
      if (q >= 0.8) quizSummary.appendChild(CA.ui.note('ok', 'Ergebnis: ' + pct + ' %', 'Sehr gut – du hast das Thema verstanden.'));
      else if (q >= 0.6) quizSummary.appendChild(CA.ui.note('accent', 'Ergebnis: ' + pct + ' %', 'Solide Grundlage. Die falsch beantworteten Fragen landen in deiner Wiederholung.'));
      else {
        const box = h('div', { class: 'note note-warn' }, h('div', { class: 'note-title' }, 'Ergebnis: ' + pct + ' % – lass uns das festigen'),
          h('p', null, 'Kein Problem, genau dafür gibt es diesen Test. So gehst du vor:'),
          h('ol', null, h('li', null, 'Lies die Erklärung „Noch einmal anders erklärt" (Abschnitt B).'), h('li', null, 'Löse die Zusatzaufgabe unten.'), h('li', null, 'Mach den Test noch einmal.')));
        andersBox.classList.remove('hidden');
        if (lesson.zusatzaufgabe) {
          const z = lesson.zusatzaufgabe;
          box.appendChild(h('div', { class: 'card', style: 'margin-top:10px;background:var(--bg-2)' }, h('h4', null, 'Zusatzaufgabe: ' + z.titel), h('div', { html: md(z.text) }),
            h('div', { class: 'row' },
              h('button', { class: 'btn btn-s', type: 'button', onclick: () => app.openInLab(z.start || leer, 'Zusatzaufgabe ' + name, { datenbank: lesson.datenbank }) }, 'Im Labor üben'),
              ls.zusatz ? h('span', { class: 'chip chip-ok' }, '✓ erledigt') : h('button', { class: 'btn btn-s', type: 'button', onclick: () => { ls.zusatz = true; app.award('zusatz:' + lesson.id, CA.game.XP.ZUSATZ, 'Zusatzaufgabe ' + name); store.save(); renderSummary(); } }, 'Als erledigt markieren'))));
        }
        quizSummary.appendChild(box);
      }
      quizSummary.appendChild(h('button', { class: 'btn btn-s', type: 'button', style: 'margin-top:8px', onclick: () => {
        if (!confirm('Wissenstest neu starten? Deine bisherigen Antworten werden geleert (bereits erhaltene XP bleiben).')) return;
        ls.quiz = {};
        store.save();
        renderQuiz();
        refreshFinish();
      } }, 'Test wiederholen'));
    }
    renderQuiz();
    content.appendChild(testSec);

    // G – Tagesabschluss
    const ab = lesson.abschluss;
    const termsBox = h('div', { class: 'terms' }, ab.begriffe.map((b) => h('div', { class: 'term' }, h('b', null, b.begriff), h('span', { html: inline(b.erklaerung) }))));
    const finishBox = h('div', { style: 'margin-top:18px' });
    const bonusBox = h('div');
    const challenge = store.state.einstellungen.herausforderung;
    function renderBonus() {
      bonusBox.innerHTML = '';
      bonusBox.appendChild(h('div', { class: 'note ' + (challenge ? 'note-warn' : 'note-accent') },
        h('div', { class: 'note-title' }, (challenge ? 'Herausforderung · ' : '') + 'Bonusaufgabe (optional, +' + CA.game.XP.BONUS + ' XP)'),
        h('div', { html: md(ab.bonus) }),
        h('div', { class: 'row' },
          h('button', { class: 'btn btn-s', type: 'button', onclick: () => app.openInLab(leer, 'Bonus ' + name, { datenbank: lesson.datenbank }) }, 'Leeres Labor öffnen'),
          ls.bonus ? h('span', { class: 'chip chip-ok' }, '✓ erledigt') : h('button', { class: 'btn btn-s', type: 'button', onclick: () => {
            if (!confirm('Bonusaufgabe als erledigt markieren? Die Bonusaufgabe wird nicht automatisch geprüft – sei ehrlich zu dir selbst.')) return;
            ls.bonus = true;
            app.award('bonus:' + lesson.id, CA.game.XP.BONUS, 'Bonusaufgabe ' + name);
            store.save();
            renderBonus();
          } }, 'Als erledigt markieren'))));
    }
    renderBonus();
    content.appendChild(section('abschluss', 'G', 'Tagesabschluss',
      h('div', { class: 'grid grid-2' },
        h('div', null, h('h4', null, 'Das hast du heute gelernt'), h('ul', null, ab.gelernt.map((t) => h('li', { html: inline(t) })))),
        h('div', null, h('h4', null, 'Wiederhole bei Bedarf'), h('ul', null, ab.wiederholen.map((t) => h('li', { html: inline(t) }))))),
      h('div', { class: 'row', style: 'margin:10px 0 8px' }, h('h4', { style: 'margin:0' }, 'Begriffe, die du beherrschen solltest'), h('span', { class: 'spacer' }),
        h('button', { class: 'btn btn-xs', type: 'button', onclick: () => {
          ab.begriffe.forEach((b) => {
            const exists = store.state.wissen.some((w) => w.typ === 'begriff' && w.titel === b.begriff);
            if (!exists) store.state.wissen.unshift({ id: CA.util.uid(), typ: 'begriff', titel: b.begriff, inhalt: b.erklaerung.replace(/`/g, ''), code: '', sprache: 'html', tags: tags, erstellt: Date.now(), geaendert: Date.now() });
          });
          store.save(); app.checkAchievements(); app.toast('Begriffe in der Wissenssammlung gespeichert.');
        } }, 'Alle Begriffe merken')),
      termsBox,
      bonusBox,
      h('div', { class: 'note', html: '<div class="note-title">Vorschau auf die nächste Lektion</div>' + md(ab.vorschau) }),
      finishBox));

    function refreshFinish() {
      finishBox.innerHTML = '';
      const quizDone = CA.game.quizFertig(ls, lesson);
      const taskDone = ls.checkBestanden || ls.loesung;
      const status = CA.game.lessonStatus(ls);
      if (ls.abgeschlossen) {
        finishBox.appendChild(h('div', { class: 'note note-ok' }, h('div', { class: 'note-title' }, 'Lektion abgeschlossen'),
          h('p', null, 'Vermerkt als: ', CA.ui.statusChip(ls, lesson), ' – am ' + CA.util.formatDate(ls.abgeschlossen) + (ls.verlauf.length > 1 ? ' (' + ls.verlauf.length + ' Durchgänge)' : '')),
          h('div', { class: 'row' },
            next ? h('a', { class: 'btn btn-primary', href: '#/lektion/' + next.id }, 'Weiter zu ' + CA.inhalt.name(next)) : null,
            h('button', { class: 'btn', type: 'button', onclick: () => {
              if (!confirm('Lektion erneut bearbeiten? Hilfen und Wissenstest werden für einen frischen Versuch zurückgesetzt. Abschluss, Verlauf und XP bleiben erhalten.')) return;
              CA.game.restartLesson(ls); store.save(); app.render();
            } }, 'Lektion wiederholen'))));
        return;
      }
      const missing = [];
      if (!taskDone) missing.push('Die Aufgabe hat noch nicht alle Prüfungen bestanden (oder du hast die Musterlösung angesehen).');
      if (!quizDone) missing.push('Der Wissenstest ist noch nicht vollständig beantwortet.');
      finishBox.appendChild(h('div', { class: 'card', style: 'background:var(--bg-2)' },
        h('h3', null, 'Lektion abschließen'),
        missing.length ? h('ul', { class: 'small muted' }, missing.map((m) => h('li', null, m))) : h('p', { class: 'small' }, 'Alles erledigt. Deine Lektion wird vermerkt als: ', CA.ui.statusChip({ abgeschlossen: 1, status }, lesson)),
        h('p', { class: 'tiny' }, 'Selbstständig, mit Hilfe oder mit Lösung – alle drei zählen als Fortschritt. Die Unterscheidung hilft nur, deinen Lernstand ehrlich einzuschätzen.'),
        h('button', { class: 'btn btn-primary', type: 'button', disabled: missing.length > 0, onclick: () => {
          const neu = CA.game.completeLesson(store.state, lesson, ls);
          neu.forEach((x, i) => app.toast('+' + x + ' XP · ' + (i === 0 ? name + ' abgeschlossen' : 'selbstständig gelöst')));
          CA.game.recordLearningDay(store.state);
          store.save();
          app.checkAchievements();
          app.render();
        } }, 'Lektion abschließen')));
    }
    refreshFinish();

    content.appendChild(h('div', { class: 'lesson-nav' },
      prev ? h('a', { class: 'btn', href: '#/lektion/' + prev.id }, '← ' + prev.titel) : h('span'),
      next ? h('a', { class: 'btn', href: '#/lektion/' + next.id }, next.titel + ' →') : h('span')));

    main.appendChild(layout);

    function scrollToSec(id) {
      const el = document.getElementById('sec-' + id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (params[1]) setTimeout(() => scrollToSec(params[1]), 30);
  };
})();
