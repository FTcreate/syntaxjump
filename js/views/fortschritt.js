/* Fortschrittsübersicht: Lektionen, Phasen, Lernstand (selbstständig / mit Hilfe / mit Lösung),
   Stärken, Schwierigkeiten, Wiederholungen, Projekte und die letzten XP */
(function () {
  const CA = globalThis.CA;
  const { h } = CA.util;
  const t = (s, w) => CA.sprache.t(s, w);

  CA.views.fortschritt = function (main) {
    const s = CA.app.store.state;
    const lessons = CA.inhalt.alle;
    const a = CA.game.analyse(s, lessons);
    const xp = CA.game.totalXP(s);
    const lv = CA.game.levelFor(xp);
    const next = a.next;
    const aktPhase = next ? CA.inhalt.phase(next.phase) : CA.inhalt.phasenVon('web').slice(-1)[0];

    main.appendChild(h('div', { class: 'page-head' }, h('h1', null, t('Fortschritt')),
      h('p', null, t('Ein ehrlicher Blick auf deinen Lernstand. Hier zählt nicht, wie schnell du bist, sondern wie sicher du die Themen beherrschst.'))));

    main.appendChild(h('div', { class: 'grid grid-4' },
      stat(a.doneCount + ' / ' + a.totalCount, t('Lerneinheiten abgeschlossen')),
      stat(CA.inhalt.phaseName(aktPhase), aktPhase.titel),
      stat('Lv ' + lv.level.nr, t(lv.level.name) + ' · ' + xp + ' XP'),
      stat(Object.keys(s.erfolge).length + ' / ' + CA.game.ERFOLGE.length, t('Erfolge'))));

    const v = a.statusVerteilung;
    const lern = h('div', { class: 'card', style: 'margin-top:16px' }, h('h3', null, t('Wie du deine Lektionen gelöst hast')));
    if (!a.doneCount) lern.appendChild(h('p', { class: 'muted small' }, t('Noch keine Lektion abgeschlossen.')));
    else {
      lern.appendChild(h('div', { class: 'row', style: 'gap:16px' },
        h('span', { class: 'chip chip-ok' }, t('Selbstständig') + ': ' + v.selbststaendig),
        h('span', { class: 'chip chip-help' }, t('Mit Hilfe') + ': ' + v.mit_hilfe),
        h('span', { class: 'chip chip-sol' }, t('Mit Lösung') + ': ' + v.mit_loesung)));
      lern.appendChild(h('p', { class: 'tiny', style: 'margin-top:10px' }, t('Alle drei zählen als Fortschritt. Die Verteilung zeigt nur, wo du schon sicher bist und wo noch Übung hilft.')));
    }
    main.appendChild(lern);

    main.appendChild(h('div', { class: 'grid grid-2', style: 'margin-top:16px' },
      h('div', { class: 'card' }, h('h3', null, t('Stärken')),
        a.staerken.length ? h('ul', { class: 'small' }, a.staerken.map((l) => h('li', null, CA.inhalt.name(l) + ': ' + l.titel))) : h('p', { class: 'small muted' }, t('Lektionen, die du selbstständig und mit mindestens 80 % im Test gelöst hast, erscheinen hier.'))),
      h('div', { class: 'card' }, h('h3', null, t('Wiederkehrende Schwierigkeiten')),
        a.schwierigkeiten.length ? h('ul', { class: 'small' }, a.schwierigkeiten.map((l) => h('li', null, h('a', { href: '#/lektion/' + l.id }, CA.inhalt.name(l) + ': ' + l.titel)))) : h('p', { class: 'small muted' }, t('Lektionen mit niedrigem Testergebnis, vielen Prüfversuchen oder angesehener Lösung erscheinen hier – als Hinweis, nicht als Kritik.')),
        s.wiederholung.length ? h('a', { class: 'btn btn-s', href: '#/wiederholung' }, t('{n} offene Wiederholungsfrage(n)', { n: s.wiederholung.length })) : null)));

    // Tabelle aller ausgearbeiteten Lektionen
    const tbl = h('table', { class: 'table' }, h('thead', null, h('tr', null, h('th', null, t('Nr.')), h('th', null, t('Lektion')), h('th', null, t('Status')), h('th', null, t('Test')), h('th', null, t('Prüfversuche')), h('th', null, t('Hilfe')))));
    const tb = h('tbody');
    lessons.filter((l) => l.voll).forEach((l) => {
      const ls = s.lektionen[l.id];
      const q = ls ? CA.game.quizQuote(ls, l) : null;
      tb.appendChild(h('tr', null, h('td', null, CA.inhalt.name(l)), h('td', null, h('a', { href: '#/lektion/' + l.id }, l.titel)), h('td', null, CA.ui.statusChip(ls, l)),
        h('td', null, q == null ? '–' : Math.round(q * 100) + ' %'), h('td', null, ls ? String(ls.checkVersuche) : '–'),
        h('td', null, ls ? (ls.loesung ? t('Lösung') : ls.hilfe ? t('Stufe {n}', { n: ls.hilfe }) : t('keine')) : '–')));
    });
    tbl.appendChild(tb);
    main.appendChild(h('div', { class: 'card', style: 'margin-top:16px;overflow-x:auto' }, h('h3', null, t('Ausgearbeitete Lektionen')), tbl));

    // Phasen und Projekte
    const ph = h('div', { class: 'card', style: 'margin-top:16px' }, h('h3', null, t('Phasen & Projekte')));
    CA.inhalt.phasen.forEach((p) => {
      const pl = lessons.filter((l) => l.phase === p.nr);
      const done = pl.filter((l) => s.lektionen[l.id] && s.lektionen[l.id].abgeschlossen).length;
      const projs = CA.inhalt.projekte.filter((x) => x.phase === p.nr);
      ph.appendChild(h('div', { style: 'margin:10px 0' },
        h('div', { class: 'row small' }, h('strong', null, CA.inhalt.phaseName(p) + ': ' + p.titel), h('span', { class: 'spacer' }), h('span', { class: 'tiny' }, t('{n} / {m} Einheiten', { n: done, m: pl.length }))),
        h('div', { style: 'margin:4px 0 6px' }, CA.ui.bar(done / pl.length, true)),
        h('div', { class: 'row' }, projs.map((pr) => {
          const ps = s.projekte[pr.id];
          const n = ps ? Object.keys(ps.meilensteine).length : 0;
          const gesamt = pr.meilensteine ? pr.meilensteine.length : 0;
          return h('a', { class: 'chip' + (ps && ps.abgeschlossen ? ' chip-ok' : ''), href: '#/projekte/' + pr.id }, (pr.boss ? (/^Boss:/.test(pr.titel) ? '' : 'Boss: ') : t('Projekt') + ': ') + pr.titel + (pr.geplant ? ' (' + t('geplant') + ')' : ' · ' + n + '/' + gesamt));
        }))));
    });
    main.appendChild(ph);

    // Letzte XP
    const log = Object.values(s.xp).sort((x, y) => y.ts - x.ts).slice(0, 12);
    main.appendChild(h('div', { class: 'card', style: 'margin-top:16px' }, h('h3', null, t('Zuletzt verdient')),
      log.length ? h('ul', { class: 'small', style: 'list-style:none;padding:0' }, log.map((e) => h('li', { class: 'row' }, h('span', { class: 'chip chip-accent' }, '+' + e.menge), h('span', null, t(e.grund)), h('span', { class: 'spacer' }), h('span', { class: 'tiny' }, CA.util.formatDateTime(e.ts))))) : h('p', { class: 'small muted' }, t('Noch keine XP.'))));
  };

  function stat(val, lbl) {
    return h('div', { class: 'card' }, h('div', { class: 'stat' }, h('span', { class: 'stat-val' }, val), h('span', { class: 'stat-lbl' }, lbl)));
  }
})();
