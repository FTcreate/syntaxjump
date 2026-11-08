/* Fortschrittsspeicher
   - Speichert alles im localStorage des Browsers (kein Server, kein Konto nötig).
   - schemaVersion + Migrationen: Wenn sich die Datenstruktur in einer späteren Version ändert,
     werden alte Spielstände automatisch umgebaut statt gelöscht.
   - Vor jedem Speichern wird der letzte funktionierende Stand als Backup behalten.
   - Beschädigte Daten werden nicht überschrieben, sondern unter eigenem Schlüssel aufbewahrt. */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});

  const KEY = 'coding-akademie.state';
  const BACKUP_KEY = 'coding-akademie.state.backup';
  const SCHEMA_VERSION = 1;

  function defaults() {
    const now = Date.now();
    return {
      schemaVersion: SCHEMA_VERSION,
      erstellt: now,
      zuletztAktiv: now,
      profil: { name: '' },
      einstellungen: {
        serieAnzeigen: false,
        herausforderung: false,
        autoVorschau: true,
        vorschlaege: true,    // Vorschläge beim Tippen im Editor
        sprache: 'de',        // Sprache der Oberfläche: 'de' oder 'en'
        schriftgroesse: 14,
        track: 'web',         // aktiver Lernbereich: 'web', 'python', 'sql' oder 'cpp'
      },
      lektionen: {},      // id -> Lektionsfortschritt (siehe lessonDefaults)
      labor: {},          // Schlüssel -> { files, versionen }
      xp: {},             // eindeutiger Schlüssel -> { menge, grund, ts }
      erfolge: {},        // id -> Zeitpunkt
      wiederholung: [],   // [{ lektion, frage }] falsch beantwortete Fragen
      werkstatt: {},      // Fehlerwerkstatt-id -> { geloest, versuche, hinweis }
      projekte: {},       // Projekt-id -> { meilensteine: { id: ts }, abgeschlossen }
      wissen: [],         // Einträge der Wissenssammlung
      lerntage: [],       // ["2026-10-27", ...]
      zaehler: {},        // einfache Zähler, z. B. richtig beantwortete Wiederholungsfragen
    };
  }

  function lessonDefaults() {
    return {
      gestartet: null,
      hilfe: 0,             // höchste geöffnete Hilfestufe (0 = keine)
      loesung: false,       // Musterlösung angesehen?
      checkVersuche: 0,
      checkBestanden: false,
      quiz: {},             // Fragenindex -> { wert, punkte }
      abgeschlossen: null,
      status: null,         // 'selbststaendig' | 'mit_hilfe' | 'mit_loesung'
      verlauf: [],          // frühere Abschlüsse
      bonus: false,
      zusatz: false,        // Zusatzaufgabe (bei Schwierigkeiten) erledigt
    };
  }

  // Migrationen: Schlüssel = Version, von der aus migriert wird
  const migrations = {
    // Version 0: Stände ohne schemaVersion (hypothetisch frühe Testdaten)
    0: (s) => {
      s.schemaVersion = 1;
      return s;
    },
  };

  function migrate(raw) {
    let s = raw && typeof raw === 'object' ? raw : {};
    let v = typeof s.schemaVersion === 'number' ? s.schemaVersion : 0;
    if (v > SCHEMA_VERSION) {
      throw new Error('Der Spielstand stammt aus einer neueren Version (' + v + ') der App.');
    }
    while (v < SCHEMA_VERSION) {
      const step = migrations[v];
      if (!step) throw new Error('Keine Migration von Version ' + v + ' vorhanden.');
      s = step(s);
      v = s.schemaVersion;
    }
    return normalize(s);
  }

  // Fehlende Felder mit Standardwerten auffüllen (robust gegen Teil-Daten)
  function normalize(s) {
    const d = defaults();
    const out = Object.assign({}, d, s);
    out.profil = Object.assign({}, d.profil, s.profil);
    out.einstellungen = Object.assign({}, d.einstellungen, s.einstellungen);
    for (const k of ['lektionen', 'labor', 'xp', 'erfolge', 'werkstatt', 'projekte', 'zaehler']) {
      if (!out[k] || typeof out[k] !== 'object' || Array.isArray(out[k])) out[k] = {};
    }
    for (const k of ['wiederholung', 'wissen', 'lerntage']) {
      if (!Array.isArray(out[k])) out[k] = [];
    }
    for (const id of Object.keys(out.lektionen)) {
      out.lektionen[id] = Object.assign(lessonDefaults(), out.lektionen[id]);
    }
    return out;
  }

  function createStore(storage) {
    const store = {
      state: defaults(),
      storage,
      warnung: null,       // Text, falls beim Laden etwas repariert werden musste
      zuletztGespeichert: null,
      listeners: [],

      load() {
        const tryParse = (key) => {
          const raw = storage.getItem(key);
          if (raw == null) return { leer: true };
          try { return { daten: JSON.parse(raw), raw }; }
          catch (e) { return { kaputt: true, raw }; }
        };
        const main = tryParse(KEY);
        if (main.leer) { this.state = defaults(); return this; }
        try {
          if (main.kaputt) throw new Error('JSON beschädigt');
          this.state = migrate(main.daten);
        } catch (err) {
          // Original aufbewahren, damit nichts endgültig verloren geht
          if (main.raw != null) storage.setItem(KEY + '.defekt-' + Date.now(), main.raw);
          const backup = tryParse(BACKUP_KEY);
          try {
            if (backup.leer || backup.kaputt) throw new Error('kein Backup');
            this.state = migrate(backup.daten);
            this.warnung = 'Dein gespeicherter Fortschritt war beschädigt. Der letzte Sicherungsstand wurde wiederhergestellt. (' + err.message + ')';
          } catch (e2) {
            this.state = defaults();
            this.warnung = 'Dein gespeicherter Fortschritt konnte nicht gelesen werden und wurde unter einem eigenen Schlüssel aufbewahrt. Es wurde ein neuer Stand angelegt. (' + err.message + ')';
          }
        }
        return this;
      },

      save() {
        this.state.zuletztAktiv = Date.now();
        const json = JSON.stringify(this.state);
        try {
          const prev = storage.getItem(KEY);
          if (prev != null) storage.setItem(BACKUP_KEY, prev);
          storage.setItem(KEY, json);
          this.zuletztGespeichert = Date.now();
        } catch (e) {
          this.warnung = 'Speichern fehlgeschlagen: ' + e.message + '. Exportiere deinen Fortschritt in den Einstellungen als Datei.';
          this.emit();
          return false;
        }
        this.emit();
        return true;
      },

      lesson(id) {
        if (!this.state.lektionen[id]) this.state.lektionen[id] = lessonDefaults();
        return this.state.lektionen[id];
      },

      export() {
        return JSON.stringify({ app: 'lernapp', exportiert: new Date().toISOString(), daten: this.state }, null, 2);
      },

      import(text) {
        const parsed = JSON.parse(text);
        // 'coding-akademie' ist die Kennung von Exporten aus der ersten Version
        const daten = parsed && (parsed.app === 'lernapp' || parsed.app === 'coding-akademie') ? parsed.daten : parsed;
        if (!daten || typeof daten !== 'object') throw new Error('Datei enthält keinen Fortschritt.');
        const migrated = migrate(daten);
        this.state = migrated;
        this.save();
        return true;
      },

      reset() {
        const prev = storage.getItem(KEY);
        if (prev != null) storage.setItem(KEY + '.vor-reset-' + Date.now(), prev);
        this.state = defaults();
        this.save();
      },

      sizeBytes() {
        const raw = storage.getItem(KEY);
        return raw ? raw.length * 2 : 0;
      },

      subscribe(fn) { this.listeners.push(fn); },
      emit() { for (const fn of this.listeners) { try { fn(this.state); } catch (e) { console.error(e); } } },
    };
    return store;
  }

  // Fallback, wenn localStorage nicht verfügbar ist (z. B. blockiert)
  function memoryStorage() {
    const m = new Map();
    return {
      getItem: (k) => (m.has(k) ? m.get(k) : null),
      setItem: (k, v) => m.set(k, String(v)),
      removeItem: (k) => m.delete(k),
      keys: () => [...m.keys()],
    };
  }

  CA.storeLib = { KEY, BACKUP_KEY, SCHEMA_VERSION, defaults, lessonDefaults, migrate, normalize, createStore, memoryStorage };
})();
