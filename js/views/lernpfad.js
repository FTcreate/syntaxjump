/* Lernpfad: alle Phasen und Lerneinheiten mit Status. Geplante Einheiten zeigen Ziel und Themen. */
(function () {
  const CA = globalThis.CA;
  const { h, md } = CA.util;
  const t = (s, w) => CA.sprache.t(s, w);

  CA.views.lernpfad = function (main) {
    const s = CA.app.store.state;
    const track = s.einstellungen.track || 'web';
    const lessons = CA.inhalt.lektionenVon(track);
    const phasen = CA.inhalt.phasenVon(track);
    main.appendChild(h('div', { class: 'page-head' }, h('h1', null, t('Lernpfad')),
      h('p', null, t('{n} Lerneinheiten in {p} Phasen. Die Nummern sind eine Reihenfolge, kein Zeitplan: Du kannst pausieren, wiederholen und jederzeit zu früheren Lektionen zurückkehren. Einheiten mit „geplant" haben bereits Ziel und Themen; ihre ausführlichen Inhalte werden schrittweise ergänzt.', { n: lessons.length, p: phasen.length }))));

    main.appendChild(h('div', { style: 'margin:-8px 0 18px' }, CA.ui.trackSwitch()));
    phasen.forEach((p) => {
      const pl = lessons.filter((l) => l.phase === p.nr);
      const done = pl.filter((l) => s.lektionen[l.id] && s.lektionen[l.id].abgeschlossen).length;
      const sec = h('section', { class: 'phase', id: 'phase-' + p.nr });
      sec.appendChild(h('div', { class: 'phase-head' }, h('h2', null, CA.inhalt.phaseName(p) + ' · ' + p.titel), h('span', { class: 'chip' }, t('Einheiten {von}–{bis}', { von: p.von, bis: p.bis })), h('span', { class: 'tiny' }, t('{n} von {m} abgeschlossen', { n: done, m: pl.length }))));
      sec.appendChild(h('p', { class: 'muted small', style: 'max-width:80ch' }, p.beschreibung));
      const list = h('div', { class: 'path-list' });
      pl.forEach((l) => {
        const ls = s.lektionen[l.id];
        const done = ls && ls.abgeschlossen;
        list.appendChild(h('a', { class: 'path-item' + (done ? ' done' : '') + (l.voll ? '' : ' plan'), href: '#/lektion/' + l.id },
          h('span', { class: 'path-nr' }, String(l.nr).padStart(2, '0')),
          h('span', null, h('div', { class: 'path-title' }, l.titel), h('div', { class: 'path-sub' }, (l.ziel || '').replace(/[`*]/g, ''))),
          CA.ui.statusChip(ls, l)));
      });
      // Praxisprojekt und Boss-Aufgabe der Phase
      CA.inhalt.projekte.filter((pr) => pr.phase === p.nr).forEach((pr) => {
        const ps = s.projekte[pr.id];
        const chip = pr.geplant ? h('span', { class: 'chip chip-plan' }, t('geplant'))
          : ps && ps.abgeschlossen ? h('span', { class: 'chip chip-ok' }, t('✓ abgeschlossen'))
          : h('span', { class: 'chip chip-accent' }, pr.boss ? t('Boss-Aufgabe') : t('Praxisprojekt'));
        list.appendChild(h('a', { class: 'path-item special', href: '#/projekte/' + pr.id },
          h('span', { class: 'path-nr' }, pr.boss ? 'BOSS' : 'PRJ'),
          h('span', null, h('div', { class: 'path-title' }, pr.titel), h('div', { class: 'path-sub' }, pr.kurz)), chip));
      });
      sec.appendChild(list);
      main.appendChild(sec);
    });
  };

  // Ansicht für eine geplante (noch nicht ausgearbeitete) Einheit
  CA.views.geplant = function (main, lesson) {
    const p = CA.inhalt.phase(lesson.phase);
    const { prev, next } = CA.inhalt.nachbarn(lesson.id);
    main.appendChild(h('div', { class: 'lesson-hero' },
      h('div', { class: 'eyebrow' }, CA.inhalt.name(lesson) + ' · ' + CA.inhalt.phaseName(p) + ' – ' + p.titel),
      h('h1', null, lesson.titel), h('span', { class: 'chip chip-plan' }, t('geplant – ausführlicher Inhalt folgt'))));
    if (CA.sprache.aktuell() === 'en' && !CA.inhalt.hatEN(lesson)) main.appendChild(CA.ui.note('info', 'Diese Lektion gibt es bisher nur auf Deutsch', 'Die Oberfläche ist auf Englisch umgestellt, die Lerninhalte werden nach und nach übersetzt. Aufgaben, Prüfungen und Wissenstest funktionieren trotzdem ganz normal.'));
    const card = h('div', { class: 'card' });
    card.appendChild(h('h3', null, t('Tagesziel')));
    card.appendChild(h('div', { html: md(lesson.ziel) }));
    if (lesson.themen) {
      card.appendChild(h('h3', { style: 'margin-top:16px' }, t('Was du lernen wirst')));
      card.appendChild(h('ul', null, lesson.themen.map((th) => h('li', { html: CA.util.inline(th) }))));
    }
    if (lesson.aufgabeIdee) {
      card.appendChild(h('h3', { style: 'margin-top:16px' }, t('Geplante Praxisaufgabe')));
      card.appendChild(h('div', { html: md(lesson.aufgabeIdee) }));
    }
    if (lesson.bezug) card.appendChild(CA.ui.note('accent', 'Verbindung zu dem, was du schon kannst', lesson.bezug));
    card.appendChild(CA.ui.note('info', 'Ehrlicher Hinweis', 'Diese Einheit ist im Lernpfad eingeplant, aber noch nicht mit Erklärung, Aufgabe, Hilfen und Wissenstest ausgearbeitet. Du kannst sie deshalb noch nicht abschließen. Bis dahin kannst du die Themen im Code-Labor selbst erkunden und Notizen in deiner Wissenssammlung anlegen.'));
    main.appendChild(card);
    main.appendChild(h('div', { class: 'lesson-nav' },
      prev ? h('a', { class: 'btn', href: '#/lektion/' + prev.id }, '← ' + prev.nr + '. ' + prev.titel) : h('span'),
      next ? h('a', { class: 'btn', href: '#/lektion/' + next.id }, next.nr + '. ' + next.titel + ' →') : h('span')));
  };
})();
