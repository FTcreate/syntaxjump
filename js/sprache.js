/* Sprache der Oberfläche: Deutsch (de) oder Englisch (en)
   CA.sprache.t('Tagesziel') liefert den Text in der gerade gewählten Sprache.
   Schlüssel ist der deutsche Text selbst: Auf Deutsch kommt er unverändert zurück, auf Englisch
   die Übersetzung aus js/sprache-en.js. Fehlt eine Übersetzung, erscheint der deutsche Text.
   Platzhalter: t('{n} von {m} abgeschlossen', { n: 3, m: 10 }).
   Die Lerninhalte (data/) werden getrennt übersetzt. */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});

  // Kurze Schlüssel für die Navigation (Routen der Seiten) und den Sprachknopf
  const SCHLUESSEL = {
    de: {
      dashboard: 'Dashboard', lernpfad: 'Lernpfad', tageslektion: 'Tageslektion', labor: 'Code-Labor',
      projekte: 'Projekte', werkstatt: 'Fehlerwerkstatt', wissen: 'Wissenssammlung', fortschritt: 'Fortschritt',
      erfolge: 'Erfolge', einstellungen: 'Einstellungen', knopf: 'EN', knopfTitel: 'Switch to English',
    },
    en: {
      dashboard: 'Dashboard', lernpfad: 'Learning path', tageslektion: "Today's lesson", labor: 'Code lab',
      projekte: 'Projects', werkstatt: 'Bug workshop', wissen: 'Knowledge base', fortschritt: 'Progress',
      erfolge: 'Achievements', einstellungen: 'Settings', knopf: 'DE', knopfTitel: 'Auf Deutsch umschalten',
    },
  };

  // Texte, für die auf Englisch keine Übersetzung gefunden wurde (zum Nachpflegen)
  const fehlend = new Set();

  // Welche Sprache ist gerade eingestellt? Ohne Einstellung: Deutsch
  function aktuell() {
    const e = CA.app && CA.app.store && CA.app.store.state.einstellungen;
    return e && e.sprache === 'en' ? 'en' : 'de';
  }

  function einsetzen(text, werte) {
    if (!werte) return text;
    return String(text).replace(/\{(\w+)\}/g, (m, k) => (werte[k] != null ? String(werte[k]) : m));
  }

  // Muster aus dem Wörterbuch: Aus 'Wissenstest {name}' wird /^Wissenstest (.+?)$/.
  // So lassen sich auch schon fertig zusammengesetzte deutsche Texte übersetzen,
  // z. B. ein gespeicherter XP-Grund „Wissenstest Python 3" → „Quiz Python 3".
  let muster = null;
  function musterListe() {
    if (muster) return muster;
    muster = [];
    for (const [de, en] of Object.entries(CA.spracheEN || {})) {
      if (!/\{\w+\}/.test(de)) continue;
      const namen = [];
      const quelle = de.split(/(\{\w+\})/).map((teil) => {
        const m = /^\{(\w+)\}$/.exec(teil);
        if (m) { namen.push(m[1]); return '(.+?)'; }
        return teil.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }).join('');
      muster.push({ re: new RegExp('^' + quelle + '$', 's'), namen, en });
    }
    return muster;
  }

  function ausMuster(text) {
    for (const m of musterListe()) {
      const treffer = m.re.exec(text);
      if (!treffer) continue;
      const werte = {};
      // Eingesetzte Teile selbst auch übersetzen (z. B. „Lektion 3" → „Lesson 3")
      m.namen.forEach((n, i) => { werte[n] = still(treffer[i + 1]); });
      return einsetzen(m.en, werte);
    }
    return null;
  }

  // Nur übersetzen, wenn es eine Übersetzung gibt – ohne als fehlend zu melden (für eingesetzte Teile)
  function still(text) {
    const en = CA.spracheEN && CA.spracheEN[text];
    if (en != null) return en;
    const m = ausMuster(text);
    return m != null ? m : text;
  }

  // Sieht der Text deutsch aus? (Englische Meldungen von Python, SQLite oder Clang gelten nicht als fehlend)
  const DEUTSCH = /[äöüÄÖÜß]|\b(der|die|das|und|ist|nicht|mit|für|ein|eine|einen|noch|auf|zum|zur|wird|kein|keine|du|dein|deine|Zeile|Lektion|Fehler)\b/;

  // Text in der aktuellen Sprache
  function t(text, werte) {
    if (text == null || text === '' || typeof text !== 'string') return text;
    const sprache = aktuell();
    if (Object.prototype.hasOwnProperty.call(SCHLUESSEL[sprache], text)) return SCHLUESSEL[sprache][text];
    if (sprache === 'en') {
      const en = CA.spracheEN && CA.spracheEN[text];
      if (en != null) return einsetzen(en, werte);
      if (!werte) {
        const m = ausMuster(text);
        if (m != null) return m;
      }
      if (DEUTSCH.test(text)) fehlend.add(text);
    }
    return einsetzen(text, werte);
  }

  // Zwischen Deutsch und Englisch wechseln, speichern und die Seite neu zeichnen
  function wechseln() {
    const e = CA.app.store.state.einstellungen;
    e.sprache = aktuell() === 'de' ? 'en' : 'de';
    CA.app.store.save();
    CA.app.render();
  }

  // Für Datumsformate (toLocaleDateString usw.)
  const locale = () => (aktuell() === 'en' ? 'en-GB' : 'de-DE');

  CA.sprache = { t, aktuell, wechseln, locale, fehlend, SCHLUESSEL };
})();
