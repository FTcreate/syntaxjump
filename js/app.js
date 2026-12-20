/* Start der Anwendung: Speicher laden, Navigation aufbauen, Seiten anhand der Adresse (#/...) anzeigen */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});
  const { h, esc } = CA.util;
  const t = (s, w) => CA.sprache.t(s, w);
  CA.views = CA.views || {};

  const NAV = [
    { route: 'dashboard', label: 'Dashboard', ico: '⌂' },
    { route: 'lernpfad', label: 'Lernpfad', ico: '≡' },
    { route: 'tageslektion', label: 'Tageslektion', ico: '▸' },
    { route: 'labor', label: 'Code-Labor', ico: '</>' },
    { route: 'projekte', label: 'Projekte', ico: '◫' },
    { route: 'werkstatt', label: 'Fehlerwerkstatt', ico: '!' },
    { sep: true },
    { route: 'wissen', label: 'Wissenssammlung', ico: '✎' },
    { route: 'fortschritt', label: 'Fortschritt', ico: '↗' },
    { route: 'erfolge', label: 'Erfolge', ico: '★' },
    { route: 'einstellungen', label: 'Einstellungen', ico: '⚙' },
  ];

  // --- Speicher -------------------------------------------------------------
  let storage;
  let storageWarnung = null;
  try {
    storage = window.localStorage;
    const probe = '__ca_test__';
    storage.setItem(probe, '1');
    storage.removeItem(probe);
  } catch (e) {
    storage = CA.storeLib.memoryStorage();
    storageWarnung = 'Dein Browser erlaubt hier keine dauerhafte Speicherung (localStorage blockiert). Fortschritt geht beim Schließen verloren – exportiere ihn in den Einstellungen.'; // wird beim Anzeigen übersetzt
  }
  const store = CA.storeLib.createStore(storage).load();
  const vorherAktiv = store.state.zuletztAktiv;

  const app = {
    store,
    cleanup: null,
    pendingLab: null,

    toast(text, typ) {
      const el = h('div', { class: 'toast ' + (typ || '') }, text);
      document.getElementById('toastArea').appendChild(el);
      setTimeout(() => el.remove(), typ === 'achv' ? 6000 : 3500);
    },

    // XP vergeben (nur einmal pro Schlüssel) und Lerntag vermerken
    award(key, menge, grund) {
      if (!menge) return false;
      const neu = CA.game.grantXP(store.state, key, menge, grund);
      if (neu) {
        CA.game.recordLearningDay(store.state);
        const before = CA.game.levelFor(CA.game.totalXP(store.state) - menge).level.nr;
        const after = CA.game.levelFor(CA.game.totalXP(store.state)).level;
        this.toast('+' + menge + ' XP · ' + t(grund));
        if (after.nr > before) this.toast(t('Neues Level: {nr} – {name}', { nr: after.nr, name: t(after.name) }), 'achv');
        store.save();
      }
      return neu;
    },

    unlock(id) {
      if (CA.game.unlock(store.state, id)) {
        const e = CA.game.ERFOLGE.find((x) => x.id === id);
        this.toast(t('Erfolg freigeschaltet: {titel}', { titel: e ? t(e.titel) : id }), 'achv');
        store.save();
      }
    },

    checkAchievements() {
      const neu = CA.game.evaluateAchievements(store.state, { lessons: CA.inhalt.alle });
      neu.forEach((e) => this.toast(t('Erfolg freigeschaltet: {titel}', { titel: t(e.titel) }), 'achv'));
      if (neu.length) store.save();
    },

    openInLab(files, name, extra) {
      this.pendingLab = Object.assign({ files, name: name || 'Beispiel' }, extra);
      location.hash = files && files.py != null ? '#/labor/python' : files && files.sql != null ? '#/labor/sql' : files && files.cpp != null ? '#/labor/cpp' : '#/labor';
    },

    saveKnowledge(entry) {
      const dup = store.state.wissen.find((w) => w.titel === entry.titel && (w.code || '') === (entry.code || '') && w.inhalt === entry.inhalt);
      if (dup) { this.toast(t('Ist bereits in deiner Wissenssammlung.')); return dup; }
      const now = Date.now();
      const e = Object.assign({ id: CA.util.uid(), typ: 'notiz', titel: '', inhalt: '', code: '', sprache: 'html', tags: [], erstellt: now, geaendert: now }, entry);
      store.state.wissen.unshift(e);
      store.save();
      this.checkAchievements();
      this.toast(t('In der Wissenssammlung gespeichert.'));
      return e;
    },

    go(hash) { location.hash = hash; },
    render,
  };
  CA.app = app;

  // --- Rahmen ---------------------------------------------------------------
  function renderNav(active) {
    const nav = document.getElementById('nav');
    nav.innerHTML = '';
    for (const item of NAV) {
      if (item.sep) { nav.appendChild(h('div', { class: 'nav-sep' })); continue; }
      const isActive = active === item.route || (item.route === 'tageslektion' && active === 'lektion');
      nav.appendChild(h('a', { href: '#/' + item.route, class: isActive ? 'active' : '', 'aria-current': isActive ? 'page' : null },
        h('span', { class: 'nav-ico', 'aria-hidden': 'true' }, item.ico), CA.sprache.t(item.route)));
    }
  }

  function renderHeader() {
    const xp = CA.game.totalXP(store.state);
    const lv = CA.game.levelFor(xp);
    const top = document.getElementById('topXp');
    top.innerHTML = '';
    if (store.state.einstellungen.serieAnzeigen) {
      const s = CA.game.streak(store.state.lerntage);
      top.appendChild(h('span', { class: 'hide-s', title: t('Aufeinanderfolgende Lerntage (optional, Pausen werden nicht bestraft)') }, t(s === 1 ? 'Serie: {n} Tag' : 'Serie: {n} Tage', { n: s })));
    }
    top.appendChild(h('span', { class: 'level-badge' }, h('span', { class: 'lv' }, 'Lv ' + lv.level.nr), h('span', { class: 'hide-s' }, t(lv.level.name))));
    top.appendChild(h('span', null, xp + ' XP'));
    const side = document.getElementById('sideLevel');
    side.innerHTML = '';
    side.appendChild(h('div', null, h('span', { class: 'lvl-name' }, 'Level ' + lv.level.nr + ' · ' + t(lv.level.name))));
    side.appendChild(h('div', { style: 'margin:8px 0 4px' }, CA.ui.bar(lv.progress, true)));
    side.appendChild(h('div', { class: 'tiny' }, lv.next ? t('{n} XP bis „{name}"', { n: lv.next.ab - xp, name: t(lv.next.name) }) : t('Höchstes Level erreicht')));
    // Rechtliches (Impressum, Datenschutz) – Seiten von Itermo Solutions, öffnen in neuem Tab
    const m = CA.marke;
    if (m.impressum) {
      const link = (href, text) => h('a', { href, target: '_blank', rel: 'noopener' }, text);
      side.appendChild(h('div', { class: 'side-recht' },
        link(m.impressum, t('Impressum')), ' · ', link(m.datenschutz, t('Datenschutz')), h('br'),
        t('Ein Projekt von'), ' ', link(m.anbieterUrl, m.anbieter)));
    }
    side.appendChild(h('div', { class: 'side-recht' }, '© 2026 ' + (m.anbieter || 'Marcel Frohmader') + ' · ' + t('Alle Rechte vorbehalten')));

    // Sprachknopf: zeigt die Sprache, zu der man wechseln kann
    const knopf = document.getElementById('sprachBtn');
    knopf.textContent = CA.sprache.t('knopf');
    knopf.title = CA.sprache.t('knopfTitel');
    knopf.setAttribute('aria-label', CA.sprache.t('knopfTitel'));
    knopf.onclick = CA.sprache.wechseln;
    document.documentElement.lang = CA.sprache.aktuell();
    document.getElementById('brandClaim').textContent = t(CA.marke.claim || '');
  }

  function renderBanners() {
    const area = document.getElementById('bannerArea');
    area.innerHTML = '';
    const msgs = [storageWarnung, store.warnung].filter(Boolean);
    for (const m of msgs) {
      area.appendChild(h('div', { class: 'note note-err', style: 'margin:0' }, h('div', { class: 'note-title' }, t('Hinweis zur Speicherung')), h('div', null, t(m)),
        h('button', { class: 'btn btn-xs', type: 'button', style: 'margin-top:8px', onclick: () => { if (m === store.warnung) store.warnung = null; else storageWarnung = null; renderBanners(); } }, t('Verstanden'))));
    }
  }

  // --- Router ---------------------------------------------------------------
  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '');
    const [route, ...params] = raw.split('/').map(decodeURIComponent);
    return { route: route || 'dashboard', params };
  }

  function render() {
    let { route, params } = parseHash();
    if (route === 'tageslektion') {
      const track = store.state.einstellungen.track || 'web';
      const a = CA.game.analyse(store.state, CA.inhalt.alle, track);
      const target = a.next || CA.inhalt.lektionenVon(track).find((l) => l.voll) || CA.inhalt.alle.find((l) => l.voll);
      location.replace('#/lektion/' + target.id);
      return;
    }
    if (app.cleanup) { try { app.cleanup(); } catch (e) { console.error(e); } app.cleanup = null; }
    const view = CA.views[route] || CA.views.notfound;
    const main = document.getElementById('main');
    main.innerHTML = '';
    main.className = 'main';
    renderNav(route);
    renderHeader();
    renderBanners();
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('menuBtn').setAttribute('aria-expanded', 'false');
    const crumb = NAV.find((n) => n.route === route);
    const seite = crumb ? CA.sprache.t(crumb.route) : route === 'lektion' ? CA.sprache.t('tageslektion') : '';
    document.getElementById('crumb').innerHTML = '<b>' + esc(seite) + '</b>';
    document.title = (seite ? seite + ' · ' : '') + CA.marke.name;
    try {
      const result = view(main, params);
      if (typeof result === 'function') app.cleanup = result;
    } catch (err) {
      console.error(err);
      main.innerHTML = '';
      main.appendChild(h('div', { class: 'card' }, h('h2', null, t('Diese Seite konnte nicht angezeigt werden')),
        h('p', { class: 'muted' }, t('Ein Fehler ist aufgetreten. Dein Fortschritt ist davon nicht betroffen.')),
        h('pre', { class: 'code-pre', style: 'padding:12px;white-space:pre-wrap' }, String(err && err.stack || err)),
        h('a', { class: 'btn', href: '#/dashboard' }, t('Zum Dashboard'))));
    }
    window.scrollTo(0, 0);
    if (!params.length) main.focus({ preventScroll: true });
  }

  CA.views.notfound = (main) => {
    main.appendChild(h('div', { class: 'card' }, h('h2', null, t('Seite nicht gefunden')), h('p', { class: 'muted' }, t('Diese Adresse gibt es in der App nicht.')), h('a', { class: 'btn', href: '#/dashboard' }, t('Zum Dashboard'))));
  };

  // --- Start ----------------------------------------------------------------
  // Name aus js/marke.js übernehmen
  document.getElementById('brandName').textContent = CA.marke.name;
  const logo = document.createElement('img');
  logo.src = CA.marke.logo;
  logo.alt = ''; // rein dekorativ: Der Name steht direkt daneben
  document.getElementById('brandMark').replaceChildren(logo);
  store.subscribe(() => renderHeader());
  document.getElementById('menuBtn').addEventListener('click', () => {
    const sb = document.getElementById('sidebar');
    sb.classList.toggle('open');
    document.getElementById('menuBtn').setAttribute('aria-expanded', sb.classList.contains('open') ? 'true' : 'false');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.getElementById('sidebar').classList.remove('open'); });
  document.documentElement.style.setProperty('--editor-size', (store.state.einstellungen.schriftgroesse || 14) + 'px');

  // Pausen werden nicht bestraft – wer nach einer Woche zurückkommt, wird begrüßt
  if (Object.keys(store.state.xp).length && Date.now() - vorherAktiv >= 7 * 24 * 3600 * 1000) {
    setTimeout(() => app.unlock('comeback'), 600);
  }
  store.save();
  window.addEventListener('hashchange', render);
  render();
})();
