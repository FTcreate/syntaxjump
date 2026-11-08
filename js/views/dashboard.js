/* Dashboard: Begrüßung, heutiges Lernziel, Fortschritt, Wiederholungen, Hinweise zur Schwierigkeit */
(function () {
  const CA = globalThis.CA;
  const { h, md } = CA.util;
  const t = (s, w) => CA.sprache.t(s, w);

  const MOTIVATION = [
    'Verstehen schlägt Tempo. Eine Lektion, die du wirklich begreifst, ist mehr wert als drei überflogene.',
    'Fehler sind Informationen. Jede Fehlermeldung sagt dir, wo du als Nächstes hinschauen musst.',
    'Du musst keinen Code auswendig können. Du musst wissen, wonach du suchst – und es prüfen können.',
    'Kleine Schritte, regelmäßig: 30 konzentrierte Minuten bringen dich weiter als ein Marathon alle zwei Wochen.',
    'Wenn du Code von einer KI bekommst, ist die wichtigste Frage: Verstehe ich, warum er funktioniert?',
    'Hilfe zu nutzen ist kein Scheitern. Profis schlagen ständig nach – sie wissen nur, wo.',
    'Lies deinen Code laut vor. Was du nicht in Worten erklären kannst, solltest du dir noch einmal ansehen.',
    'Pausen sind erlaubt. Dein Fortschritt bleibt gespeichert und wartet auf dich.',
    'Erst zum Laufen bringen, dann schön machen, dann schnell machen.',
    'Ein Bug, den du selbst gefunden hast, bringt dir mehr bei als zehn fehlerfreie Beispiele.',
  ];

  function dayIndex() {
    const d = new Date();
    return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
  }

  CA.views.dashboard = function (main) {
    const app = CA.app;
    const s = app.store.state;
    const lessons = CA.inhalt.alle;
    const track = s.einstellungen.track || 'web';
    const a = CA.game.analyse(s, lessons, track);
    const xp = CA.game.totalXP(s);
    const lv = CA.game.levelFor(xp);
    const next = a.next;
    const phase = next ? CA.inhalt.phase(next.phase) : null;
    const hour = new Date().getHours();
    const gruss = t(hour < 11 ? 'Guten Morgen' : hour < 18 ? 'Hallo' : 'Guten Abend');
    const name = s.profil.name ? ', ' + s.profil.name : '';

    main.appendChild(h('div', { class: 'page-head' },
      h('div', { class: 'eyebrow' }, new Date().toLocaleDateString(CA.sprache.locale(), { weekday: 'long', day: 'numeric', month: 'long' })),
      h('h1', null, gruss + name + '.'),
      h('p', null, t(MOTIVATION[dayIndex() % MOTIVATION.length]))));

    main.appendChild(h('div', { style: 'margin:-8px 0 14px' }, CA.ui.trackSwitch()));

    // Heutiges Lernziel
    const hero = h('div', { class: 'card hero-card' });
    if (next) {
      const ls = s.lektionen[next.id];
      hero.append(
        h('div', { class: 'eyebrow' }, t('Dein Lernziel heute') + ' · ' + CA.inhalt.name(next) + ' · ' + (phase ? phase.titel : '')),
        h('h2', null, next.titel),
        h('div', { class: 'muted', html: md(next.ziel) }),
        h('div', { class: 'row', style: 'margin-top:14px' },
          h('a', { class: 'btn btn-primary', href: '#/lektion/' + next.id }, t(ls && ls.gestartet ? 'Weiterlernen' : 'Lektion starten')),
          h('span', { class: 'tiny' }, t('ca. {n} Minuten · in deinem Tempo', { n: next.dauer || 30 }))));
    } else {
      hero.append(h('h2', null, t('Alle ausgearbeiteten Lektionen abgeschlossen')),
        h('p', { class: 'muted' }, t('Stark! Die nächsten Lektionen sind im Lernpfad bereits geplant und werden schrittweise ausgearbeitet. Bis dahin: Projekte, Boss-Aufgaben und die Fehlerwerkstatt warten.')),
        h('a', { class: 'btn', href: '#/projekte' }, t('Zu den Projekten')));
    }
    main.appendChild(hero);

    // Kennzahlen
    const stats = h('div', { class: 'grid grid-4', style: 'margin-top:16px' },
      h('div', { class: 'card' }, h('div', { class: 'stat' }, h('span', { class: 'stat-val' }, 'Lv ' + lv.level.nr), h('span', { class: 'stat-lbl' }, t(lv.level.name))),
        h('div', { style: 'margin-top:10px' }, CA.ui.bar(lv.progress, true)), h('div', { class: 'tiny', style: 'margin-top:6px' }, xp + ' XP' + (lv.next ? t(' · noch {n} bis Level {nr}', { n: lv.next.ab - xp, nr: lv.next.nr }) : ''))),
      h('div', { class: 'card' }, h('div', { class: 'stat' }, h('span', { class: 'stat-val' }, a.doneCount + ' / ' + a.totalCount), h('span', { class: 'stat-lbl' }, t('Lerneinheiten abgeschlossen'))),
        h('div', { style: 'margin-top:10px' }, CA.ui.bar(a.doneCount / a.totalCount, true)), h('div', { class: 'tiny', style: 'margin-top:6px' }, t('{n} davon sind bereits voll ausgearbeitet', { n: a.vollCount }))),
      h('div', { class: 'card' }, h('div', { class: 'stat' }, h('span', { class: 'stat-val' }, String(s.wiederholung.length)), h('span', { class: 'stat-lbl' }, t('offene Wiederholungsfragen'))),
        s.wiederholung.length ? h('a', { class: 'btn btn-s', style: 'margin-top:10px', href: '#/wiederholung' }, t('Jetzt wiederholen')) : h('div', { class: 'tiny', style: 'margin-top:10px' }, t('Falsch beantwortete Quizfragen landen hier.'))),
      h('div', { class: 'card' }, h('div', { class: 'stat' }, h('span', { class: 'stat-val' }, String(s.lerntage.length)), h('span', { class: 'stat-lbl' }, t('Lerntage insgesamt'))),
        h('div', { class: 'tiny', style: 'margin-top:10px' }, s.einstellungen.serieAnzeigen ? t('Aktuelle Serie: {n} Tage', { n: CA.game.streak(s.lerntage) }) : t('Pausen sind kein Problem – gezählt wird nur, was du gelernt hast.'))),
    );
    main.appendChild(stats);

    // Anpassung an den Lernstand
    const adapt = h('div', { class: 'grid grid-2', style: 'margin-top:16px' });
    const rep = h('div', { class: 'card' }, h('h3', null, t('Empfohlene Wiederholungen')));
    if (a.wiederholen.length) {
      const ul = h('ul', { class: 'req-list' });
      a.wiederholen.slice(0, 5).forEach((w) => ul.appendChild(h('li', null, h('a', { href: '#/lektion/' + w.lesson.id }, CA.inhalt.name(w.lesson) + ': ' + w.lesson.titel), h('div', { class: 'tiny' }, w.gruende.map((g) => t(g)).join(' · ')))));
      rep.appendChild(ul);
    } else {
      rep.appendChild(h('p', { class: 'muted small' }, a.doneCount ? t('Aktuell nichts – deine abgeschlossenen Lektionen sitzen.') : t('Sobald du Lektionen abschließt, schlägt die App hier Wiederholungen vor – basierend auf deinen Testergebnissen, nicht auf Tempo.')));
    }
    adapt.appendChild(rep);

    const lvl = h('div', { class: 'card' }, h('h3', null, t('Schwierigkeit')));
    if (a.herausforderungVorschlag) {
      lvl.appendChild(h('p', { class: 'small' }, t('Deine letzten drei Lektionen hast du selbstständig und mit mindestens 80 % im Wissenstest gelöst. Bereit für mehr?')));
      lvl.appendChild(h('ul', { class: 'small muted' }, h('li', null, t('Hilfe 3 und 4 öffnen sich erst nach einem eigenen Prüfversuch')), h('li', null, t('Bonusaufgaben werden hervorgehoben'))));
      lvl.appendChild(h('button', { class: 'btn btn-primary btn-s', type: 'button', onclick: () => { s.einstellungen.herausforderung = true; app.store.save(); app.toast(t('Herausforderungsmodus aktiviert. Du kannst ihn in den Einstellungen jederzeit abschalten.')); app.render(); } }, t('Herausforderungsmodus aktivieren')));
    } else if (s.einstellungen.herausforderung) {
      lvl.appendChild(h('p', { class: 'small' }, t('Herausforderungsmodus ist aktiv: weniger Hilfestellung, mehr Bonusaufgaben.')));
      lvl.appendChild(h('a', { class: 'btn btn-s', href: '#/einstellungen' }, t('Einstellungen')));
    } else if (a.doneCount >= 2 && a.hilfeQuote >= 0.5) {
      lvl.appendChild(h('p', { class: 'small' }, t('Du hast bei einigen Aufgaben Hilfe genutzt – völlig in Ordnung. Tipp: Löse bei den markierten Lektionen die Zusatzaufgabe. Sie ist einfacher aufgebaut und festigt die Grundlagen.')));
    } else {
      lvl.appendChild(h('p', { class: 'small muted' }, t('Die App beobachtet, ob du Aufgaben selbstständig, mit Hilfe oder mit der Lösung abschließt. Daraus leitet sie Wiederholungen ab – oder schlägt dir mehr Herausforderung vor.')));
    }
    adapt.appendChild(lvl);
    main.appendChild(adapt);

    // Phasenüberblick
    const ph = h('div', { class: 'card', style: 'margin-top:16px' }, h('div', { class: 'row' }, h('h3', { style: 'margin:0' }, t('Lernpfad')), h('span', { class: 'spacer' }), h('a', { href: '#/lernpfad', class: 'small' }, t('Ganzer Lernpfad →'))));
    const list = h('div', { class: 'stack', style: 'margin-top:12px' });
    CA.inhalt.phasenVon(track).forEach((p) => {
      const pl = lessons.filter((l) => l.phase === p.nr);
      const done = pl.filter((l) => s.lektionen[l.id] && s.lektionen[l.id].abgeschlossen).length;
      list.appendChild(h('div', null,
        h('div', { class: 'row small' }, h('span', null, CA.inhalt.phaseName(p) + ' · ' + p.titel), h('span', { class: 'spacer' }), h('span', { class: 'tiny' }, done + ' / ' + pl.length)),
        h('div', { style: 'margin-top:4px' }, CA.ui.bar(pl.length ? done / pl.length : 0, true))));
    });
    ph.appendChild(list);
    main.appendChild(ph);
  };

  // Wiederholungsrunde: falsch beantwortete Fragen erneut stellen
  CA.views.wiederholung = function (main) {
    const s = CA.app.store.state;
    main.appendChild(h('div', { class: 'page-head' }, h('h1', null, t('Wiederholung')),
      h('p', null, t('Diese Fragen hast du im Wissenstest noch nicht sicher beantwortet. Richtig beantwortete Fragen verschwinden aus der Liste. Lies bei Bedarf vorher die Erklärung der Lektion noch einmal.'))));
    const card = h('div', { class: 'card' });
    const items = [...s.wiederholung];
    if (!items.length) card.appendChild(h('div', { class: 'empty' }, t('Keine offenen Wiederholungsfragen. Gut gemacht!')));
    items.forEach((w) => {
      const lesson = CA.inhalt.lektion(w.lektion);
      if (!lesson || !lesson.quiz || !lesson.quiz[w.frage]) return;
      card.appendChild(CA.ui.quizQuestion(lesson, w.frage, { mode: 'review' }));
      card.appendChild(h('div', { class: 'tiny', style: 'margin:-6px 0 8px' }, h('a', { href: '#/lektion/' + lesson.id + '/erklaerung' }, t('Erklärung in {name} nachlesen', { name: CA.inhalt.name(lesson) }))));
    });
    main.appendChild(card);
  };
})();
