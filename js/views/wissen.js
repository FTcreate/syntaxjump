/* Persönliche Wissenssammlung: Einträge anlegen, suchen, filtern, bearbeiten, löschen */
(function () {
  const CA = globalThis.CA;
  const { h } = CA.util;

  const TYPEN = {
    begriff: 'Begriff',
    erklaerung: 'Erklärung',
    code: 'Code-Beispiel',
    notiz: 'Notiz',
    fehler: 'Häufiger Fehler',
    loesung: 'Meine Lösung',
  };

  CA.views.wissen = function (main) {
    const app = CA.app;
    const s = app.store.state;
    let query = '';
    let typ = 'alle';
    let editing = null; // id oder 'neu'

    main.appendChild(h('div', { class: 'page-head' }, h('h1', null, 'Wissenssammlung'),
      h('p', null, 'Dein persönliches Nachschlagewerk: Begriffe, Code-Beispiele, eigene Notizen, häufige Fehler und deine besten Lösungen. Du kannst Einträge aus Lektionen übernehmen („Merken") oder selbst anlegen.')));

    const search = h('input', { type: 'search', placeholder: 'Suchen (Titel, Text, Code, Schlagworte) …', 'aria-label': 'Wissenssammlung durchsuchen', oninput: (e) => { query = e.target.value.trim().toLowerCase(); renderList(); } });
    const chips = h('div', { class: 'row' }, ['alle', ...Object.keys(TYPEN)].map((t) => h('button', { class: 'chip' + (t === typ ? ' on' : ''), type: 'button', 'data-t': t, onclick: () => { typ = t; chips.querySelectorAll('[data-t]').forEach((b) => b.classList.toggle('on', b.dataset.t === t)); renderList(); } }, t === 'alle' ? 'Alle' : TYPEN[t])));
    main.appendChild(h('div', { class: 'card', style: 'margin-bottom:16px' },
      h('div', { class: 'row' }, h('div', { style: 'flex:1;min-width:220px' }, search), h('button', { class: 'btn btn-primary', type: 'button', onclick: () => { editing = 'neu'; renderList(); } }, '+ Neuer Eintrag')),
      h('div', { style: 'margin-top:12px' }, chips)));
    const list = h('div', { class: 'stack' });
    const count = h('div', { class: 'tiny', style: 'margin-bottom:8px' });
    main.append(count, list);

    function matches(e) {
      if (typ !== 'alle' && e.typ !== typ) return false;
      if (!query) return true;
      return [e.titel, e.inhalt, e.code, (e.tags || []).join(' ')].join(' ').toLowerCase().includes(query);
    }

    function form(entry) {
      const isNew = !entry;
      const e = entry || { typ: 'notiz', titel: '', inhalt: '', code: '', sprache: 'html', tags: [] };
      const f = {
        typ: h('select', null, Object.entries(TYPEN).map(([k, v]) => h('option', { value: k, selected: k === e.typ }, v))),
        titel: h('input', { type: 'text', value: e.titel, required: true }),
        inhalt: h('textarea', { rows: 4 }, e.inhalt),
        code: h('textarea', { class: 'mono', rows: 6 }, e.code || ''),
        sprache: h('select', null, ['html', 'css', 'js'].map((k) => h('option', { value: k, selected: k === e.sprache }, k.toUpperCase()))),
        tags: h('input', { type: 'text', value: (e.tags || []).join(', '), placeholder: 'z. B. Flexbox, Lektion 17' }),
      };
      return h('div', { class: 'card' },
        h('h3', null, isNew ? 'Neuer Eintrag' : 'Eintrag bearbeiten'),
        h('div', { class: 'grid grid-2' }, h('label', { class: 'field' }, h('span', null, 'Art'), f.typ), h('label', { class: 'field' }, h('span', null, 'Titel'), f.titel)),
        h('label', { class: 'field' }, h('span', null, 'Erklärung / Notiz'), f.inhalt),
        h('div', { class: 'grid grid-2' }, h('label', { class: 'field' }, h('span', null, 'Schlagworte (mit Komma getrennt)'), f.tags), h('label', { class: 'field' }, h('span', null, 'Sprache des Codes'), f.sprache)),
        h('label', { class: 'field' }, h('span', null, 'Code (optional)'), f.code),
        h('div', { class: 'row' },
          h('button', { class: 'btn btn-primary', type: 'button', onclick: () => {
            const titel = f.titel.value.trim();
            if (!titel) { app.toast('Bitte gib einen Titel ein.', 'err'); f.titel.focus(); return; }
            const data = { typ: f.typ.value, titel, inhalt: f.inhalt.value, code: f.code.value, sprache: f.sprache.value, tags: f.tags.value.split(',').map((t) => t.trim()).filter(Boolean), geaendert: Date.now() };
            if (isNew) {
              s.wissen.unshift(Object.assign({ id: CA.util.uid(), erstellt: Date.now() }, data));
              app.checkAchievements();
            } else Object.assign(entry, data);
            app.store.save();
            editing = null;
            app.toast('Gespeichert.');
            renderList();
          } }, 'Speichern'),
          h('button', { class: 'btn', type: 'button', onclick: () => { editing = null; renderList(); } }, 'Abbrechen')));
    }

    function renderList() {
      list.innerHTML = '';
      if (editing === 'neu') list.appendChild(form(null));
      const items = s.wissen.filter(matches);
      count.textContent = items.length + ' von ' + s.wissen.length + ' Einträgen';
      if (!s.wissen.length && editing !== 'neu') {
        list.appendChild(h('div', { class: 'card empty' }, 'Noch leer. Tipp: In jeder Lektion kannst du Code-Beispiele und Begriffe mit „Merken" hierher übernehmen.'));
        return;
      }
      if (!items.length) list.appendChild(h('div', { class: 'empty' }, 'Keine Treffer für diese Suche.'));
      items.forEach((e) => {
        if (editing === e.id) { list.appendChild(form(e)); return; }
        const card = h('div', { class: 'card kb-entry' },
          h('div', { class: 'kb-meta' }, h('span', { class: 'chip chip-accent' }, TYPEN[e.typ] || e.typ), ...(e.tags || []).map((t) => h('span', { class: 'chip' }, t)), h('span', { class: 'spacer' }), h('span', { class: 'tiny' }, 'geändert ' + CA.util.formatDate(e.geaendert))),
          h('h3', null, e.titel),
          e.inhalt ? h('div', { class: 'kb-text' }, e.inhalt) : null,
          e.code ? CA.ui.simpleCode(e.code, e.sprache || 'html') : null,
          h('div', { class: 'row', style: 'margin-top:8px' },
            h('button', { class: 'btn btn-s', type: 'button', onclick: () => { editing = e.id; renderList(); } }, 'Bearbeiten'),
            e.code ? h('button', { class: 'btn btn-s', type: 'button', onclick: () => app.openInLab(e.sprache === 'css' ? { html: '', css: e.code } : e.sprache === 'js' ? { js: e.code } : { html: e.code }, e.titel) }, 'Im Labor öffnen') : null,
            h('button', { class: 'btn btn-s btn-danger', type: 'button', onclick: () => {
              if (!confirm('Eintrag „' + e.titel + '" wirklich löschen?')) return;
              s.wissen = s.wissen.filter((x) => x.id !== e.id);
              app.store.save();
              app.toast('Eintrag gelöscht.');
              renderList();
            } }, 'Löschen')));
        list.appendChild(card);
      });
    }
    renderList();
  };

  CA.wissenTypen = TYPEN;
})();
