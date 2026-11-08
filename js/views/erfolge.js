/* Erfolge und Level-Übersicht */
(function () {
  const CA = globalThis.CA;
  const { h } = CA.util;
  const t = (s, w) => CA.sprache.t(s, w);

  CA.views.erfolge = function (main) {
    const s = CA.app.store.state;
    const xp = CA.game.totalXP(s);
    const lv = CA.game.levelFor(xp);
    const got = CA.game.ERFOLGE.filter((e) => s.erfolge[e.id]).length;

    main.appendChild(h('div', { class: 'page-head' }, h('h1', null, t('Erfolge')),
      h('p', null, t('Erfolge entstehen aus echten Ergebnissen: bestandenen Prüfungen, gefundenen Fehlern, Code, der im Labor wirklich läuft. Für Hilfe oder Pausen gibt es keine Abzüge.'))));

    const levels = h('div', { class: 'card' }, h('div', { class: 'row' }, h('h3', { style: 'margin:0' }, 'Level'), h('span', { class: 'spacer' }), h('span', { class: 'small muted' }, xp + ' XP')));
    const tbl = h('table', { class: 'table', style: 'margin-top:8px' }, h('thead', null, h('tr', null, h('th', null, 'Level'), h('th', null, t('Titel')), h('th', null, t('ab XP')), h('th', null, ''))));
    const tb = h('tbody');
    CA.game.LEVELS.forEach((l) => tb.appendChild(h('tr', { style: l.nr === lv.level.nr ? 'background:var(--accent-bg)' : null },
      h('td', null, String(l.nr)), h('td', null, t(l.name)), h('td', null, String(l.ab)), h('td', null, xp >= l.ab ? h('span', { class: 'chip chip-ok' }, t('erreicht')) : ''))));
    tbl.appendChild(tb);
    levels.appendChild(tbl);
    levels.appendChild(h('details', { class: 'small', style: 'margin-top:10px' }, h('summary', { style: 'cursor:pointer;color:var(--text-2)' }, t('Wofür gibt es XP?')),
      h('ul', null, [
        ['Lektion abschließen', CA.game.XP.LEKTION], ['Aufgabe besteht alle Prüfungen', CA.game.XP.CHECK], ['Aufgabe ohne Hilfe gelöst (Zusatzbonus)', CA.game.XP.SELBST],
        ['Richtige Antwort im Wissenstest', CA.game.XP.QUIZ], ['Bonusaufgabe', CA.game.XP.BONUS], ['Zusatzaufgabe', CA.game.XP.ZUSATZ], ['Fehler in der Fehlerwerkstatt gefunden', CA.game.XP.WERKSTATT],
        ['Wiederholungsfrage richtig', CA.game.XP.WIEDERHOLUNG], ['Projekt-Meilenstein', CA.game.XP.MEILENSTEIN], ['Projekt abgeschlossen', CA.game.XP.PROJEKT], ['Boss-Aufgabe', CA.game.XP.BOSS],
      ].map(([text, x]) => h('li', null, t(text) + ': ' + x + ' XP'))),
      h('p', { class: 'tiny' }, t('Jede Leistung zählt nur einmal. Hilfe kostet nie XP.'))));
    main.appendChild(levels);

    const card = h('div', { class: 'card' }, h('h3', null, t('Erfolge') + ' (' + got + ' / ' + CA.game.ERFOLGE.length + ')'));
    const grid = h('div', { class: 'grid grid-2', style: 'margin-top:8px' });
    CA.game.ERFOLGE.forEach((e) => {
      const ts = s.erfolge[e.id];
      grid.appendChild(h('div', { class: 'achv' + (ts ? ' got' : '') },
        h('div', { class: 'achv-ico', 'aria-hidden': 'true' }, e.kurz),
        h('div', null, h('div', { style: 'font-weight:500' }, t(e.titel)), h('div', { class: 'small muted' }, t(e.text)),
          ts ? h('div', { class: 'tiny' }, t('erreicht am {datum}', { datum: CA.util.formatDate(ts) })) : e.geplant ? h('div', { class: 'tiny' }, t(e.geplant)) : null)));
    });
    card.appendChild(grid);
    main.appendChild(card);
  };
})();
