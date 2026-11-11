/* Inhaltsverzeichnis der App
   Die eigentlichen Lerninhalte liegen in /data. Jede Datendatei ruft CA.daten.lektionen(...) usw. auf.
   Eine Lektion gilt als "voll", wenn sie eine Aufgabe und einen Wissenstest besitzt.
   Lektionen ohne diese Teile sind geplante Einheiten des Lernpfads (mit Ziel und Themen).
   Lernbereiche (Tracks): Jede Lektion und Phase gehört zu einem Bereich. Ohne Angabe ist es "web". */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});

  const TRACKS = [
    { id: 'web', titel: 'Web', lang: 'Web: HTML, CSS, JavaScript', sprache: 'html' },
    { id: 'python', titel: 'Python', lang: 'Python', sprache: 'py', praefix: 'Python ' },
    { id: 'sql', titel: 'SQL', lang: 'SQL: Datenbanken', sprache: 'sql', praefix: 'SQL ' },
    { id: 'cpp', titel: 'C++', lang: 'C++', sprache: 'cpp', praefix: 'C++ ' },
  ];

  const speicher = { phasen: [], lektionen: new Map(), werkstatt: [], projekte: [], datenbanken: [], varianten: new Map() };

  CA.daten = {
    phasen(list) { speicher.phasen.push(...list); },
    // Spätere Einträge mit gleicher id ergänzen/ersetzen frühere (z. B. Gliederung -> volle Lektion)
    lektionen(list) {
      for (const l of list) {
        const prev = speicher.lektionen.get(l.id);
        speicher.lektionen.set(l.id, prev && !l.voll && prev.voll ? prev : Object.assign({}, prev, l));
      }
    },
    werkstatt(list) { speicher.werkstatt.push(...list); },
    projekte(list) { speicher.projekte.push(...list); },
    datenbanken(list) { speicher.datenbanken.push(...list); },
    // Englische Varianten von Prüfregeln (Teil der Prüflogik, nicht der Übersetzung):
    //   CA.daten.pruefVarianten({ py07: { stdinEN: '…', checks: { 1: { erwartetEN: '…' } }, quiz: { 4: { pruefenEN: […] } } } })
    // Die Felder werden einmalig in die deutschen Prüfungen eingetragen; sprachVariante() nutzt sie auf Englisch.
    pruefVarianten(o) { for (const [id, v] of Object.entries(o)) speicher.varianten.set(id, v); },
  };

  function variantenAnwenden(l) {
    const v = speicher.varianten.get(l.id);
    if (!v || l._variantenDa || !l.aufgabe) return;
    l._variantenDa = true;
    for (const [k, w] of Object.entries(v)) if (k !== 'checks' && k !== 'quiz') l.aufgabe[k] = w;
    for (const [i, w] of Object.entries(v.checks || {})) if (l.aufgabe.checks[i]) Object.assign(l.aufgabe.checks[i], w);
    for (const [i, w] of Object.entries(v.quiz || {})) if (l.quiz && l.quiz[i]) Object.assign(l.quiz[i], w);
  }

  // Englische Fassungen der Inhalte (Dateien in data/en/). Sie werden über die id eingeblendet,
  // die deutschen Daten bleiben unverändert – Prüfungen, Tests und gespeicherte Stände hängen nur an der id.
  //   CA.datenEN.lektionen({ l21: { titel, ziel, themen, aufgabeIdee, bezug } })
  //   CA.datenEN.projekte({ profilseite: { titel, …, meilensteine: { m1: { titel, text, hinweise, checks: ['Label 1', …] } } } })
  //   CA.datenEN.phasen({ 1: { titel, kurz, beschreibung } }) · werkstatt({ id: {…} }) · datenbanken({ id: {…} })
  const en = { phasen: new Map(), lektionen: new Map(), werkstatt: new Map(), projekte: new Map(), datenbanken: new Map() };
  const eintragen = (map, obj) => { for (const [k, v] of Object.entries(obj)) map.set(String(k), Object.assign(map.get(String(k)) || {}, v)); };
  CA.datenEN = {
    phasen(o) { eintragen(en.phasen, o); },
    lektionen(o) { eintragen(en.lektionen, o); },
    werkstatt(o) { eintragen(en.werkstatt, o); },
    projekte(o) { eintragen(en.projekte, o); },
    datenbanken(o) { eintragen(en.datenbanken, o); },
    _speicher: en,
  };
  const aufEnglisch = () => !!(CA.sprache && CA.sprache.aktuell() === 'en');

  // Englische Texte tief einmischen: Objekte nach Schlüssel, Listen nach Position.
  // So enthält data/en/ nur Texte – Prüfregeln, richtige Antworten usw. kommen weiter aus den deutschen Daten.
  const istObjekt = (x) => x && typeof x === 'object' && !Array.isArray(x);
  function mischen(de, en) {
    if (en === undefined || en === null) return de;
    if (Array.isArray(de) && Array.isArray(en)) return de.map((x, i) => mischen(x, en[i]));
    if (istObjekt(de) && istObjekt(en)) {
      const r = Object.assign({}, de);
      for (const k of Object.keys(en)) r[k] = mischen(de[k], en[k]);
      return r;
    }
    return en;
  }
  CA.inhalt_mischen = mischen;

  // Sprachvarianten von Prüfregeln: Auf Englisch ersetzen Felder mit „EN" am Ende das deutsche Feld,
  // z. B. erwartetEN statt erwartet, eingabeEN statt eingabe, musterEN, testEN, pruefenEN, stdinEN.
  // Die Varianten stehen bewusst direkt neben der deutschen Regel in den Lektionsdaten.
  function sprachVariante(obj) {
    if (!obj || typeof obj !== 'object' || !aufEnglisch()) return obj;
    let r = null;
    for (const k of Object.keys(obj)) {
      if (k.length > 2 && k.endsWith('EN') && obj[k] != null) { r = r || Object.assign({}, obj); r[k.slice(0, -2)] = obj[k]; }
    }
    return r || obj;
  }

  // Auf Englisch eine Kopie mit den englischen Feldern liefern; _de zeigt auf das deutsche Original
  function lokal(obj, map, key) {
    if (!obj || !aufEnglisch()) return obj;
    const u = map.get(String(key));
    if (!u) return obj;
    const kopie = map === en.lektionen ? Object.assign(mischen(obj, u), { _de: obj }) : Object.assign({}, obj, u, { _de: obj });
    if (obj.meilensteine) {
      kopie.meilensteine = obj.meilensteine.map((m) => {
        const um = u.meilensteine && u.meilensteine[m.id];
        if (!um) return m;
        const mk = Object.assign({}, m, um, { _de: m });
        mk.checks = (m.checks || []).map((c, i) => (um.checks && um.checks[i] ? Object.assign({}, c, { label: um.checks[i] }) : c));
        return mk;
      });
    }
    return kopie;
  }

  function istVoll(l) {
    return !!(l.aufgabe && l.quiz && l.quiz.length && l.erklaerung);
  }

  const trackIndex = (t) => Math.max(0, TRACKS.findIndex((x) => x.id === (t || 'web')));

  CA.inhalt = {
    TRACKS,
    get phasen() { return speicher.phasen.map((p) => lokal(Object.assign(p, { track: p.track || 'web' }), en.phasen, p.nr)); },
    get alle() {
      return [...speicher.lektionen.values()]
        .map((l) => { variantenAnwenden(l); return lokal(Object.assign(l, { voll: istVoll(l), track: l.track || 'web' }), en.lektionen, l.id); })
        .sort((a, b) => trackIndex(a.track) - trackIndex(b.track) || a.nr - b.nr);
    },
    get werkstatt() { return speicher.werkstatt.map((f) => lokal(f, en.werkstatt, f.id)); },
    get projekte() { return speicher.projekte.map((p) => lokal(p, en.projekte, p.id)); },
    get datenbanken() { return speicher.datenbanken.map((d) => lokal(d, en.datenbanken, d.id)); },
    datenbank(id) { return lokal(speicher.datenbanken.find((d) => d.id === id) || null, en.datenbanken, id); },
    lektion(id) { return this.alle.find((l) => l.id === id) || null; },
    lektionenVon(track) { return this.alle.filter((l) => l.track === track); },
    phasenVon(track) { return this.phasen.filter((p) => p.track === track); },
    phase(nr) { return this.phasen.find((p) => p.nr === nr) || null; },
    projekt(id) { return lokal(speicher.projekte.find((p) => p.id === id) || null, en.projekte, id); },
    // Gibt es für diese Einheit schon eine englische Fassung? (Gliederung bzw. – ab Phase 3 – die ganze Lektion mit en: true)
    sprachVariante,
    hatEN(l) { const u = en.lektionen.get(String(l.id)); return !!u && (!l.voll || !!u.en); },
    track(id) { return TRACKS.find((t) => t.id === (id || 'web')) || TRACKS[0]; },
    // Anzeigenamen: Web-Lektionen heißen "Lektion 3", Python-Lektionen "Python 3", SQL-Lektionen "SQL 3", C++-Lektionen "C++ 3"
    // deutsch = true: immer deutsch (für gespeicherte Texte wie XP-Gründe, die erst beim Anzeigen übersetzt werden)
    name(l, deutsch) { const p = this.track(l.track).praefix; return p ? p + l.nr : deutsch || !CA.sprache ? 'Lektion ' + l.nr : CA.sprache.t('Lektion {nr}', { nr: l.nr }); },
    phaseName(p) { const t = p && this.track(p.track); return p ? (t.praefix ? t.titel + ' · Phase ' : 'Phase ') + (p.anzeige || p.nr) : ''; },
    // Standardsprache für Code ohne eigene Angabe (Web: HTML in Phase 1, sonst CSS)
    sprache(l) { return l.track && l.track !== 'web' ? this.track(l.track).sprache : l.phase === 1 ? 'html' : 'css'; },
    nachbarn(id) {
      const self = this.lektion(id);
      const list = self ? this.lektionenVon(self.track) : [];
      const i = list.findIndex((l) => l.id === id);
      return { prev: list[i - 1] || null, next: list[i + 1] || null };
    },
  };
})();
