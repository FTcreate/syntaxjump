/* Sprache der Oberfläche: Deutsch (de) oder Englisch (en)
   Alle übersetzten Texte stehen hier in einem Wörterbuch.
   CA.sprache.t('dashboard') liefert den Text in der gerade gewählten Sprache. */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});

  const TEXTE = {
    de: {
      dashboard: 'Dashboard',
      lernpfad: 'Lernpfad',
      tageslektion: 'Tageslektion',
      labor: 'Code-Labor',
      projekte: 'Projekte',
      werkstatt: 'Fehlerwerkstatt',
      wissen: 'Wissenssammlung',
      fortschritt: 'Fortschritt',
      erfolge: 'Erfolge',
      einstellungen: 'Einstellungen',
      knopf: 'EN',
      knopfTitel: 'Switch to English',
    },
    en: {
      dashboard: 'Dashboard',
      lernpfad: 'Learning path',
      tageslektion: "Today's lesson",
      labor: 'Code lab',
      projekte: 'Projects',
      werkstatt: 'Bug workshop',
      wissen: 'Knowledge base',
      fortschritt: 'Progress',
      erfolge: 'Achievements',
      einstellungen: 'Settings',
      knopf: 'DE',
      knopfTitel: 'Auf Deutsch umschalten',
    },
  };

  // Welche Sprache ist gerade eingestellt? Ohne Einstellung: Deutsch
  function aktuell() {
    const e = CA.app && CA.app.store.state.einstellungen;
    return e && e.sprache === 'en' ? 'en' : 'de';
  }

  // Text zu einem Schlüssel in der aktuellen Sprache (fehlt er, wird Deutsch genommen)
  function t(schluessel) {
    return TEXTE[aktuell()][schluessel] || TEXTE.de[schluessel] || schluessel;
  }

  // Zwischen Deutsch und Englisch wechseln, speichern und die Seite neu zeichnen
  function wechseln() {
    const e = CA.app.store.state.einstellungen;
    e.sprache = aktuell() === 'de' ? 'en' : 'de';
    CA.app.store.save();
    CA.app.render();
  }

  CA.sprache = { t, aktuell, wechseln };
})();
