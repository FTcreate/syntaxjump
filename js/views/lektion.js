/* Tageslektion mit den Bereichen A–G:
   A Tagesziel · B Erklärung · C Code-Beispiele · D Aufgabe · E Hilfe · F Wissenstest · G Tagesabschluss */
(function () {
  const CA = globalThis.CA;
  const { h, md, inline, esc } = CA.util;
  const t = (s, w) => CA.sprache.t(s, w);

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
        app.award('check:' + lesson.id, CA.game.XP.CHECK, 'Aufgabe aus ' + CA.inhalt.name(lesson, true) + ' bestanden');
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
    // Die Lerninhalte sind noch nicht übersetzt: ehrlich darauf hinweisen
    if (CA.sprache.aktuell() === 'en' && !CA.inhalt.hatEN(lesson)) main.appendChild(CA.ui.note('info', 'Diese Lektion gibt es bisher nur auf Deutsch', 'Die Oberfläche ist auf Englisch umgestellt, die Lerninhalte werden nach und nach übersetzt. Aufgaben, Prüfungen und Wissenstest funktionieren trotzdem ganz normal.'));
    const toc = h('nav', { class: 'lesson-toc', 'aria-label': t('Abschnitte der Lektion') }, SECTIONS.map(([id, l, titel]) =>
      h('a', { href: '#/lektion/' + lesson.id + '/' + id, onclick: (e) => { e.preventDefault(); scrollToSec(id); history.replaceState(null, '', '#/lektion/' + lesson.id + '/' + id); } }, h('span', { class: 'toc-l' }, l), t(titel))));
    const content = h('div');
    layout.append(toc, content);

    // Kopf
    content.appendChild(h('div', { class: 'lesson-hero' },
      h('div', { class: 'eyebrow' }, name + ' · ' + CA.inhalt.phaseName(phase) + ' – ' + phase.titel),
      h('h1', null, lesson.titel),
      h('div', { class: 'row' }, CA.ui.statusChip(ls, lesson), h('span', { class: 'tiny' }, t('ca. {n} Minuten', { n: lesson.dauer || 30 })))));

    // A – Tagesziel
    content.appendChild(section('ziel', 'A', t('Tagesziel'),
      h('div', { html: md(lesson.ziel) }),
      h('div', { class: 'note note-accent', html: '<div class="note-title">' + esc(t('Wofür brauchst du das später?')) + '</div>' + md(lesson.warum) }),
      lesson.bezug ? h('div', { class: 'note note-info', html: '<div class="note-title">' + esc(t('Das kennst du schon')) + '</div>' + md(lesson.bezug) }) : null));

    // B – Erklärung
    const andersBox = h('div', { class: 'note note-info hidden', html: '<div class="note-title">' + esc(t('Noch einmal anders erklärt')) + '</div>' + md(lesson.andersErklaert || '') });
    const quote = CA.game.quizQuote(ls, lesson);
    const struggling = quote != null && CA.game.quizFertig(ls, lesson) && quote < 0.6;
    if (struggling) andersBox.classList.remove('hidden');
    const expl = section('erklaerung', 'B', t('Verständliche Erklärung'));
    lesson.erklaerung.forEach((b) => {
      const block = h('div', { class: 'expl-block' }, b.titel ? h('h3', null, b.titel) : null, h('div', { html: md(b.text) }));
      if (b.analogie) block.appendChild(h('div', { class: 'note analogie', html: '<div class="note-title" style="color:var(--accent-2)">' + esc(t('Vergleich aus dem Alltag')) + '</div>' + md(b.analogie) }));
      if (b.code) block.appendChild(CA.ui.simpleCode(b.code, b.sprache || 'html', b.codeTitel || ''));
      if (b.achtung) block.appendChild(h('div', { class: 'note note-warn', html: '<div class="note-title">' + esc(t('Häufiger Fehler')) + '</div>' + md(b.achtung) }));
      expl.appendChild(block);
    });
    if (lesson.andersErklaert) {
      expl.appendChild(h('div', { class: 'row', style: 'margin-top:14px' }, h('button', { class: 'btn btn-s', type: 'button', onclick: () => andersBox.classList.toggle('hidden') }, t('Erkläre es mir anders')),
        h('span', { class: 'tiny' }, t('Andere Worte, einfacheres Beispiel.'))));
      expl.appendChild(andersBox);
    }
    content.appendChild(expl);

    // C – Beispiele
    const ex = section('beispiele', 'C', t('Interaktive Code-Beispiele'),
      h('p', { class: 'small muted' }, t('Klicke auf Zeilen mit türkiser Nummer für eine Erklärung. Mit „Im Labor verändern" kannst du jedes Beispiel live ausprobieren.')));
    lesson.beispiele.forEach((b) => ex.appendChild(CA.ui.exampleBox(b, { quelle: name, tags, datenbank: lesson.datenbank })));
    content.appendChild(ex);

    // D – Aufgabe
    const a = lesson.aufgabe;
    const last = ls.letztePruefung;
    const aufg = section('aufgabe', 'D', t('Praktische Aufgabe') + ': ' + a.titel,
      h('div', { html: md(a.text) }),
      h('div', { class: 'task-meta' },
        h('div', null, h('h4', null, t('Anforderungen')), h('ul', null, a.anforderungen.map((r) => h('li', { html: inline(r) })))),
        h('div', null, h('h4', null, t('Das darfst du verwenden')), h('ul', null, a.erlaubt.map((r) => h('li', { html: inline(r) }))))),
      h('h4', { style: 'margin-top:12px' }, t('Woran du erkennst, dass deine Lösung funktioniert')),
      h('p', { class: 'tiny', style: 'margin-top:-6px' }, t('Diese Punkte prüft die App automatisch, wenn du im Labor auf „Lösung prüfen" klickst.')),
      CA.ui.checkList(a.checks.map((c) => c.label), last ? last.map((ok) => ({ ok })) : null),
      a.erfolgExtra ? h('div', { class: 'small muted', html: md(a.erfolgExtra) }) : null,
      h('div', { class: 'row', style: 'margin-top:12px' },
        h('a', { class: 'btn btn-primary', href: '#/labor/' + lesson.id }, t(ls.checkBestanden ? 'Im Code-Labor öffnen' : 'Aufgabe im Code-Labor lösen')),
        ls.checkBestanden ? h('span', { class: 'chip chip-ok' }, t('✓ alle Prüfungen bestanden')) : ls.checkVersuche ? h('span', { class: 'tiny' }, t('{n} Prüfversuch(e) – dranbleiben lohnt sich.', { n: ls.checkVersuche })) : null));
    content.appendChild(aufg);

    // E – Hilfe
    const help = CA.ui.helpSystem(lesson, { onChange: () => refreshFinish() });
    content.appendChild(section('hilfe', 'E', t('Hilfesystem'), h('p', { class: 'small muted' }, t('Versuch es zuerst selbst. Wenn du festhängst, öffne die Hilfen der Reihe nach – jede Stufe verrät etwas mehr.')), help.el));

    // F – Wissenstest
    const testSec = section('test', 'F', t('Wissenstest'));
    const quizHost = h('div');
    const quizSummary = h('div');
    testSec.append(h('p', { class: 'small muted' }, t('Antworte zuerst selbst. Erst danach siehst du, ob es stimmt – und warum.')), quizHost, quizSummary);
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
      if (q >= 0.8) quizSummary.appendChild(CA.ui.note('ok', t('Ergebnis: {pct} %', { pct }), t('Sehr gut – du hast das Thema verstanden.')));
      else if (q >= 0.6) quizSummary.appendChild(CA.ui.note('accent', t('Ergebnis: {pct} %', { pct }), t('Solide Grundlage. Die falsch beantworteten Fragen landen in deiner Wiederholung.')));
      else {
        const box = h('div', { class: 'note note-warn' }, h('div', { class: 'note-title' }, t('Ergebnis: {pct} % – lass uns das festigen', { pct })),
          h('p', null, t('Kein Problem, genau dafür gibt es diesen Test. So gehst du vor:')),
          h('ol', null, h('li', null, t('Lies die Erklärung „Noch einmal anders erklärt" (Abschnitt B).')), h('li', null, t('Löse die Zusatzaufgabe unten.')), h('li', null, t('Mach den Test noch einmal.'))));
        andersBox.classList.remove('hidden');
        if (lesson.zusatzaufgabe) {
          const z = lesson.zusatzaufgabe;
          box.appendChild(h('div', { class: 'card', style: 'margin-top:10px;background:var(--bg-2)' }, h('h4', null, t('Zusatzaufgabe') + ': ' + z.titel), h('div', { html: md(z.text) }),
            h('div', { class: 'row' },
              h('button', { class: 'btn btn-s', type: 'button', onclick: () => app.openInLab(z.start || leer, t('Zusatzaufgabe') + ' ' + name, { datenbank: lesson.datenbank }) }, t('Im Labor üben')),
              ls.zusatz ? h('span', { class: 'chip chip-ok' }, t('✓ erledigt')) : h('button', { class: 'btn btn-s', type: 'button', onclick: () => { ls.zusatz = true; app.award('zusatz:' + lesson.id, CA.game.XP.ZUSATZ, 'Zusatzaufgabe ' + CA.inhalt.name(lesson, true)); store.save(); renderSummary(); } }, t('Als erledigt markieren')))));
        }
        quizSummary.appendChild(box);
      }
      quizSummary.appendChild(h('button', { class: 'btn btn-s', type: 'button', style: 'margin-top:8px', onclick: () => {
        if (!confirm(t('Wissenstest neu starten? Deine bisherigen Antworten werden geleert (bereits erhaltene XP bleiben).'))) return;
        ls.quiz = {};
        store.save();
        renderQuiz();
        refreshFinish();
      } }, t('Test wiederholen')));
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
        h('div', { class: 'note-title' }, (challenge ? t('Herausforderung') + ' · ' : '') + t('Bonusaufgabe (optional, +{n} XP)', { n: CA.game.XP.BONUS })),
        h('div', { html: md(ab.bonus) }),
        h('div', { class: 'row' },
          h('button', { class: 'btn btn-s', type: 'button', onclick: () => app.openInLab(leer, 'Bonus ' + name, { datenbank: lesson.datenbank }) }, t('Leeres Labor öffnen')),
          ls.bonus ? h('span', { class: 'chip chip-ok' }, t('✓ erledigt')) : h('button', { class: 'btn btn-s', type: 'button', onclick: () => {
            if (!confirm(t('Bonusaufgabe als erledigt markieren? Die Bonusaufgabe wird nicht automatisch geprüft – sei ehrlich zu dir selbst.'))) return;
            ls.bonus = true;
            app.award('bonus:' + lesson.id, CA.game.XP.BONUS, 'Bonusaufgabe ' + CA.inhalt.name(lesson, true));
            store.save();
            renderBonus();
          } }, t('Als erledigt markieren')))));
    }
    renderBonus();
    content.appendChild(section('abschluss', 'G', t('Tagesabschluss'),
      h('div', { class: 'grid grid-2' },
        h('div', null, h('h4', null, t('Das hast du heute gelernt')), h('ul', null, ab.gelernt.map((x) => h('li', { html: inline(x) })))),
        h('div', null, h('h4', null, t('Wiederhole bei Bedarf')), h('ul', null, ab.wiederholen.map((x) => h('li', { html: inline(x) }))))),
      h('div', { class: 'row', style: 'margin:10px 0 8px' }, h('h4', { style: 'margin:0' }, t('Begriffe, die du beherrschen solltest')), h('span', { class: 'spacer' }),
        h('button', { class: 'btn btn-xs', type: 'button', onclick: () => {
          ab.begriffe.forEach((b) => {
            const exists = store.state.wissen.some((w) => w.typ === 'begriff' && w.titel === b.begriff);
            if (!exists) store.state.wissen.unshift({ id: CA.util.uid(), typ: 'begriff', titel: b.begriff, inhalt: b.erklaerung.replace(/`/g, ''), code: '', sprache: 'html', tags: tags, erstellt: Date.now(), geaendert: Date.now() });
          });
          store.save(); app.checkAchievements(); app.toast(t('Begriffe in der Wissenssammlung gespeichert.'));
        } }, t('Alle Begriffe merken'))),
      termsBox,
      bonusBox,
      h('div', { class: 'note', html: '<div class="note-title">' + esc(t('Vorschau auf die nächste Lektion')) + '</div>' + md(ab.vorschau) }),
      finishBox));

    function refreshFinish() {
      finishBox.innerHTML = '';
      const quizDone = CA.game.quizFertig(ls, lesson);
      const taskDone = ls.checkBestanden || ls.loesung;
      const status = CA.game.lessonStatus(ls);
      if (ls.abgeschlossen) {
        finishBox.appendChild(h('div', { class: 'note note-ok' }, h('div', { class: 'note-title' }, t('Lektion abgeschlossen')),
          h('p', null, t('Vermerkt als: '), CA.ui.statusChip(ls, lesson), t(' – am {datum}', { datum: CA.util.formatDate(ls.abgeschlossen) }) + (ls.verlauf.length > 1 ? t(' ({n} Durchgänge)', { n: ls.verlauf.length }) : '')),
          h('div', { class: 'row' },
            next ? h('a', { class: 'btn btn-primary', href: '#/lektion/' + next.id }, t('Weiter zu {name}', { name: CA.inhalt.name(next) })) : null,
            h('button', { class: 'btn', type: 'button', onclick: () => {
              if (!confirm(t('Lektion erneut bearbeiten? Hilfen und Wissenstest werden für einen frischen Versuch zurückgesetzt. Abschluss, Verlauf und XP bleiben erhalten.'))) return;
              CA.game.restartLesson(ls); store.save(); app.render();
            } }, t('Lektion wiederholen')))));
        return;
      }
      const missing = [];
      if (!taskDone) missing.push('Die Aufgabe hat noch nicht alle Prüfungen bestanden (oder du hast die Musterlösung angesehen).');
      if (!quizDone) missing.push('Der Wissenstest ist noch nicht vollständig beantwortet.');
      finishBox.appendChild(h('div', { class: 'card', style: 'background:var(--bg-2)' },
        h('h3', null, t('Lektion abschließen')),
        missing.length ? h('ul', { class: 'small muted' }, missing.map((m) => h('li', null, t(m)))) : h('p', { class: 'small' }, t('Alles erledigt. Deine Lektion wird vermerkt als: '), CA.ui.statusChip({ abgeschlossen: 1, status }, lesson)),
        h('p', { class: 'tiny' }, t('Selbstständig, mit Hilfe oder mit Lösung – alle drei zählen als Fortschritt. Die Unterscheidung hilft nur, deinen Lernstand ehrlich einzuschätzen.')),
        h('button', { class: 'btn btn-primary', type: 'button', disabled: missing.length > 0, onclick: () => {
          const neu = CA.game.completeLesson(store.state, lesson, ls);
          neu.forEach((x, i) => app.toast('+' + x + ' XP · ' + (i === 0 ? t('{name} abgeschlossen', { name }) : t('selbstständig gelöst'))));
          CA.game.recordLearningDay(store.state);
          store.save();
          app.checkAchievements();
          app.render();
        } }, t('Lektion abschließen'))));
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
