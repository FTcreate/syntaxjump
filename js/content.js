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

  const speicher = { phasen: [], lektionen: new Map(), werkstatt: [], projekte: [], datenbanken: [] };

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
  };

  function istVoll(l) {
    return !!(l.aufgabe && l.quiz && l.quiz.length && l.erklaerung);
  }

  const trackIndex = (t) => Math.max(0, TRACKS.findIndex((x) => x.id === (t || 'web')));

  CA.inhalt = {
    TRACKS,
    get phasen() { return speicher.phasen.map((p) => Object.assign(p, { track: p.track || 'web' })); },
    get alle() {
      return [...speicher.lektionen.values()]
        .map((l) => Object.assign(l, { voll: istVoll(l), track: l.track || 'web' }))
        .sort((a, b) => trackIndex(a.track) - trackIndex(b.track) || a.nr - b.nr);
    },
    get werkstatt() { return speicher.werkstatt; },
    get projekte() { return speicher.projekte; },
    get datenbanken() { return speicher.datenbanken; },
    datenbank(id) { return speicher.datenbanken.find((d) => d.id === id) || null; },
    lektion(id) { return this.alle.find((l) => l.id === id) || null; },
    lektionenVon(track) { return this.alle.filter((l) => l.track === track); },
    phasenVon(track) { return this.phasen.filter((p) => p.track === track); },
    phase(nr) { return this.phasen.find((p) => p.nr === nr) || null; },
    projekt(id) { return speicher.projekte.find((p) => p.id === id) || null; },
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
