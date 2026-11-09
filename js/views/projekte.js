/* Praxisprojekte und Boss-Aufgaben
   Ein Projekt besteht aus Meilensteinen. Jeder Meilenstein hat automatische Prüfungen.
   Boss-Aufgaben haben bewusst keine Musterlösung – nur Hinweise. */
(function () {
  const CA = globalThis.CA;
  const { h, md, inline } = CA.util;
  const t = (s, w) => CA.sprache.t(s, w);

  function projState(id) {
    const s = CA.app.store.state;
    if (!s.projekte[id]) s.projekte[id] = { meilensteine: {}, abgeschlossen: null };
    return s.projekte[id];
  }

  CA.views.projekte = function (main, params) {
    if (params[0]) return projekt(main, params[0]);
    const s = CA.app.store.state;
    main.appendChild(h('div', { class: 'page-head' }, h('h1', null, t('Projekte & Boss-Aufgaben')),
      h('p', null, t('Projekte entwickelst du Schritt für Schritt über Meilensteine. Boss-Aufgaben am Ende einer Phase kombinieren mehrere Themen – ohne Musterlösung, nur mit Hinweisen.'))));
    const grid = h('div', { class: 'grid grid-2' });
    CA.inhalt.projekte.forEach((p) => {
      const ps = s.projekte[p.id];
      const done = ps ? Object.keys(ps.meilensteine).length : 0;
      const total = p.meilensteine ? p.meilensteine.length : 0;
      grid.appendChild(h('a', { class: 'card', href: '#/projekte/' + p.id, style: 'color:inherit;text-decoration:none;display:block' },
        h('div', { class: 'row' }, h('span', { class: 'chip ' + (p.boss ? 'chip-sol' : 'chip-accent') }, t(p.boss ? 'Boss-Aufgabe' : 'Praxisprojekt')), h('span', { class: 'tiny' }, CA.inhalt.phaseName(CA.inhalt.phase(p.phase))), h('span', { class: 'spacer' }),
          p.geplant ? h('span', { class: 'chip chip-plan' }, t('geplant')) : ps && ps.abgeschlossen ? h('span', { class: 'chip chip-ok' }, t('✓ abgeschlossen')) : null),
        h('h3', { style: 'margin-top:10px' }, p.titel),
        h('p', { class: 'small muted' }, p.kurz),
        total ? h('div', null, CA.ui.bar(done / total, true), h('div', { class: 'tiny', style: 'margin-top:6px' }, t('{n} / {m} Meilensteine', { n: done, m: total }))) : null));
    });
    main.appendChild(grid);
  };

  function projekt(main, id) {
    const app = CA.app;
    const p = CA.inhalt.projekt(id);
    if (!p) return CA.views.notfound(main);
    document.getElementById('crumb').innerHTML = '<b>' + CA.util.esc(t('Projekte')) + '</b> · ' + CA.util.esc(p.titel);

    if (p.geplant) {
      main.appendChild(h('div', { class: 'lesson-hero' }, h('div', { class: 'eyebrow' }, t(p.boss ? 'Boss-Aufgabe' : 'Praxisprojekt') + ' · ' + CA.inhalt.phaseName(CA.inhalt.phase(p.phase))), h('h1', null, p.titel), h('span', { class: 'chip chip-plan' }, t('geplant'))));
      main.appendChild(h('div', { class: 'card' }, h('div', { html: md(p.beschreibung) }),
        p.ziele ? h('div', null, h('h3', null, t('Was am Ende funktionieren soll')), h('ul', null, p.ziele.map((z) => h('li', { html: inline(z) })))) : null,
        CA.ui.note('info', 'Ehrlicher Hinweis', 'Dieses Projekt ist geplant. Die Meilensteine mit automatischen Prüfungen werden ergänzt, sobald die Lektionen dieser Phase ausgearbeitet sind.')));
      return;
    }

    main.classList.add('wide');
    const ps = projState(p.id);
    const page = h('div', { class: 'lab-page' });
    const panel = h('div', { class: 'card task-panel' });
    const labHost = h('div');
    page.append(panel, labHost);
    main.appendChild(page);
    const lab = CA.lab.createLab(labHost, { key: 'projekt:' + p.id, tabs: p.dateien || ['html', 'css'], start: p.start, tall: true, beispiele: [{ name: 'Startcode des Projekts', files: p.start }] });

    const msHost = h('div');
    const hinweisHost = h('div');
    function render(results) {
      msHost.innerHTML = '';
      p.meilensteine.forEach((m, i) => {
        const done = !!ps.meilensteine[m.id];
        const res = results && results[i];
        msHost.appendChild(h('div', { class: 'milestone' + (done ? ' done' : '') },
          h('span', { class: 'ms-dot' }, done ? '✓' : String(i + 1)),
          h('div', { style: 'flex:1;min-width:0' }, h('div', { style: 'font-weight:500' }, m.titel), h('div', { class: 'small muted', html: md(m.text) }),
            res ? CA.ui.checkList(m.checks.map((c) => c.label), res) : null,
            m.hinweise ? h('details', { class: 'small' }, h('summary', { style: 'cursor:pointer;color:var(--text-2)' }, t('Hinweise anzeigen')), h('ul', null, m.hinweise.map((x) => h('li', { html: inline(x) })))) : null)));
      });
    }

    function pruefen() {
      lab.run(true);
      const files = lab.getFiles();
      const results = p.meilensteine.map((m) => CA.checks.run(m.checks, files));
      results.forEach((r, i) => {
        const m = p.meilensteine[i];
        if (r.every((x) => x.ok) && !ps.meilensteine[m.id]) {
          ps.meilensteine[m.id] = Date.now();
          app.award('meilenstein:' + p.id + ':' + m.id, CA.game.XP.MEILENSTEIN, 'Meilenstein: ' + (m._de || m).titel);
        }
      });
      if (!ps.abgeschlossen && p.meilensteine.every((m) => ps.meilensteine[m.id])) {
        ps.abgeschlossen = Date.now();
        app.award((p.boss ? 'boss:' : 'projekt:') + p.id, p.boss ? CA.game.XP.BOSS : CA.game.XP.PROJEKT, (p.boss ? 'Boss-Aufgabe gemeistert: ' : 'Projekt abgeschlossen: ') + (p._de || p).titel);
      }
      app.store.save();
      app.checkAchievements();
      render(results);
      hinweisHost.innerHTML = '';
      if (ps.abgeschlossen) hinweisHost.appendChild(CA.ui.note('ok', p.boss ? 'Boss besiegt!' : 'Projekt abgeschlossen!', p.abschluss || 'Alle Meilensteine erreicht. Speichere dein Ergebnis in der Wissenssammlung.'));
    }

    // h() ignoriert null-Kinder; Element.append() würde sie als Text "null" einfügen
    panel.appendChild(h('div', null,
      h('div', { class: 'eyebrow' }, t(p.boss ? 'Boss-Aufgabe' : 'Praxisprojekt') + ' · ' + CA.inhalt.phaseName(CA.inhalt.phase(p.phase))),
      h('h2', null, p.titel),
      h('div', { class: 'small', html: md(p.beschreibung) }),
      p.boss ? CA.ui.note('warn', 'Ohne Musterlösung', 'Hier gibt es bewusst keine vollständige Lösung. Nutze die Hinweise der Meilensteine, deine Wissenssammlung und die früheren Lektionen.') : null,
      p.eigenerCode ? CA.ui.note('accent', 'Dein eigener Code', p.eigenerCode) : null,
      h('h4', { style: 'margin-top:14px' }, t('Meilensteine')),
      msHost,
      h('div', { class: 'row', style: 'margin-top:10px' },
        h('button', { class: 'btn btn-primary', type: 'button', onclick: pruefen }, t('Meilensteine prüfen')),
        h('button', { class: 'btn btn-s', type: 'button', onclick: () => {
          const f = lab.getFiles();
          app.saveKnowledge({ typ: 'loesung', titel: t('Projekt') + ': ' + p.titel, inhalt: t('Stand vom {datum}', { datum: CA.util.formatDate(Date.now()) }), code: [f.html, f.css && '/* CSS */\n' + f.css].filter(Boolean).join('\n\n'), sprache: 'html', tags: ['Projekt'] });
        } }, t('In Wissenssammlung speichern'))),
      hinweisHost));
    render(null);
    return () => lab.destroy();
  }
})();
