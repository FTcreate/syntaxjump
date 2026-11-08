/* Einstellungen: Profil, Lernmodus, Editor, Datensicherung (Export/Import/Zurücksetzen), Sicherheit */
(function () {
  const CA = globalThis.CA;
  const { h, md } = CA.util;
  const t = (s, w) => CA.sprache.t(s, w);

  CA.views.einstellungen = function (main) {
    const app = CA.app;
    const store = app.store;
    const e = store.state.einstellungen;

    main.appendChild(h('div', { class: 'page-head' }, h('h1', null, t('Einstellungen'))));

    const save = (msg) => { store.save(); app.toast(msg || t('Gespeichert.')); };
    const toggle = (key, title, text) => h('label', { class: 'switch' },
      h('input', { type: 'checkbox', checked: !!e[key], onchange: (ev) => { e[key] = ev.target.checked; save(); app.render(); } }),
      h('span', null, h('div', { style: 'font-weight:500' }, t(title)), h('div', { class: 'small muted' }, t(text))));

    const name = h('input', { type: 'text', value: store.state.profil.name, placeholder: t('Wie soll dich die App ansprechen?'), maxlength: 40 });
    main.appendChild(h('div', { class: 'card' }, h('h3', null, t('Profil')),
      h('label', { class: 'field' }, h('span', null, t('Name (optional, nur lokal gespeichert)')), name),
      h('button', { class: 'btn btn-s', type: 'button', onclick: () => { store.state.profil.name = name.value.trim(); save(); } }, t('Speichern'))));

    const size = h('input', { type: 'number', min: 11, max: 22, value: e.schriftgroesse, style: 'width:90px' });
    main.appendChild(h('div', { class: 'card' }, h('h3', null, t('Lernen')),
      toggle('herausforderung', 'Herausforderungsmodus', 'Hilfe 3 und 4 öffnen sich erst nach einem eigenen Prüfversuch, Bonusaufgaben werden hervorgehoben. Wird vorgeschlagen, wenn du mehrere Lektionen sicher löst.'),
      toggle('serieAnzeigen', 'Lernserie anzeigen', 'Zeigt aufeinanderfolgende Lerntage in der Kopfzeile. Optional – Pausen haben keine Nachteile.'),
      toggle('autoVorschau', 'Vorschau automatisch aktualisieren', 'Gilt für HTML und CSS. JavaScript wird immer nur über „Ausführen" gestartet.'),
      toggle('vorschlaege', 'Vorschläge beim Tippen', 'Der Editor schlägt passende Befehle, Tags und Vorlagen vor – mit Tab übernehmen, mit ↑↓ wählen, mit Esc schließen. Das „?" (oder Strg+Leertaste) erklärt, was der Code tut. Nach einer Vorlage springt Tab zur nächsten Stelle. Tipp: Gerade am Anfang lernst du mehr, wenn du auch mal alles selbst tippst.'),
      h('label', { class: 'field', style: 'margin-top:8px' }, h('span', null, t('Schriftgröße im Editor (px)')),
        h('div', { class: 'row' }, size, h('button', { class: 'btn btn-s', type: 'button', onclick: () => {
          const v = Math.max(11, Math.min(22, parseInt(size.value, 10) || 14));
          e.schriftgroesse = v; size.value = v;
          document.documentElement.style.setProperty('--editor-size', v + 'px');
          save();
        } }, t('Übernehmen'))))));

    // Datensicherung
    const fileIn = h('input', { type: 'file', accept: 'application/json,.json', class: 'hidden', onchange: async (ev) => {
      const f = ev.target.files[0];
      if (!f) return;
      try {
        const text = await f.text();
        if (!confirm(t('Fortschritt aus „{datei}" importieren? Dein aktueller Stand wird ersetzt (eine Sicherung bleibt im Browser erhalten).', { datei: f.name }))) return;
        store.import(text);
        app.toast(t('Fortschritt importiert.'));
        app.render();
      } catch (err) {
        app.toast(t('Import fehlgeschlagen: {fehler}', { fehler: t(err.message) }), 'err');
      } finally { ev.target.value = ''; }
    } });
    const kb = (store.sizeBytes() / 1024).toFixed(1);
    main.appendChild(h('div', { class: 'card' }, h('h3', null, t('Datensicherung')),
      h('div', { class: 'small', html: md(t('Dein Fortschritt wird **nur in diesem Browser** gespeichert (localStorage, aktuell ca. {kb} KB). Er ist weg, wenn du die Browserdaten löschst oder einen anderen Browser/PC nutzt. **Exportiere regelmäßig eine Sicherungsdatei.** Zusätzlich hält die App automatisch den vorletzten Stand als Backup und legt beschädigte Daten beiseite, statt sie zu löschen.', { kb })) }),
      h('div', { class: 'row' },
        h('button', { class: 'btn btn-primary btn-s', type: 'button', onclick: () => {
          const blob = new Blob([store.export()], { type: 'application/json' });
          const a = h('a', { href: URL.createObjectURL(blob), download: (CA.marke ? CA.marke.dateiname : 'lernapp') + '-fortschritt-' + CA.util.dayKey(new Date()) + '.json' });
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
          app.toast(t('Sicherungsdatei erstellt.'));
        } }, t('Fortschritt exportieren')),
        h('button', { class: 'btn btn-s', type: 'button', onclick: () => fileIn.click() }, t('Fortschritt importieren')), fileIn,
        h('span', { class: 'spacer' }),
        h('button', { class: 'btn btn-s btn-danger', type: 'button', onclick: () => {
          const v = prompt(t('Achtung: Das setzt deinen gesamten Fortschritt zurück (Lektionen, XP, Labor-Code, Wissenssammlung).\nDer alte Stand wird im Browser unter einem eigenen Schlüssel aufbewahrt.\n\nTippe ZURÜCKSETZEN zum Bestätigen:'));
          if (v !== t('ZURÜCKSETZEN')) { if (v != null) app.toast(t('Nicht zurückgesetzt.')); return; }
          store.reset();
          app.toast(t('Fortschritt zurückgesetzt.'));
          location.hash = '#/dashboard';
          app.render();
        } }, t('Alles zurücksetzen'))),
      h('p', { class: 'tiny', style: 'margin-top:10px' }, t('Datenformat-Version: {v} · Zuletzt gespeichert: {wann}', { v: store.state.schemaVersion, wann: store.zuletztGespeichert ? CA.util.formatDateTime(store.zuletztGespeichert) : '–' }))));

    // Sicherheit erklären
    main.appendChild(h('div', { class: 'card', id: 'sicherheit' }, h('h3', null, t('Sicherheit: Warum läuft dein Code in einer Sandbox?')),
      h('div', { class: 'small', html: md([
        'Im Code-Labor führst du Code aus, den du gerade erst schreibst – oder den du aus dem Internet oder von einer KI kopiert hast. Code kann mehr, als man ihm ansieht. Deshalb trennt die App deinen Code streng von sich selbst.',
        '**1. Sandbox-iframe ohne `allow-same-origin`.** Die Vorschau ist ein eingebettetes Fenster mit dem Attribut `sandbox="allow-scripts allow-forms"`. Weil `allow-same-origin` fehlt, gilt die Vorschau für den Browser als völlig fremde Seite. Sie kann deinen gespeicherten Fortschritt (localStorage) nicht lesen oder löschen und die Oberfläche der App nicht verändern.',
        '**2. Keine Pop-ups, keine Navigation.** Die Vorschau darf keine neuen Fenster öffnen und die App nicht auf eine andere Seite umleiten. Links werden in der Vorschau abgefangen und nur in der Konsole gemeldet.',
        '**3. Content-Security-Policy.** Netzwerkanfragen per `fetch` sind in der Vorschau verboten. So kann kein Code unbemerkt Daten verschicken. (Bilder und Schriften aus dem Internet sind erlaubt, damit HTML-Übungen funktionieren.) Für die API-Lektionen in Phase 4 wird das später gezielt gelockert.',
        '**4. Nur Text zurück.** Konsolenausgaben und Fehler schickt die Vorschau per `postMessage` an die App. Die App nimmt nur Nachrichten aus genau diesem iframe an und zeigt sie ausschließlich als Text an – nie als HTML.',
        '**5. Prüfen ohne Ausführen.** Die automatischen Aufgabenprüfungen lesen deinen Code nur (mit `DOMParser` und `CSSStyleSheet`). Dabei läuft kein einziges Skript.',
        '**6. JavaScript nur auf Knopfdruck.** HTML und CSS werden live aktualisiert, JavaScript startet nur über „Ausführen". Halbfertige Schleifen können so nicht versehentlich endlos laufen.',
        '**7. Python in einer eigenen, doppelt abgeschirmten Umgebung.** Python läuft mit Pyodide (Python als WebAssembly) in einem Hintergrund-Prozess (*Web Worker*) innerhalb eines weiteren Sandbox-iframes. Es hat keinen Zugriff auf deinen Fortschritt oder die App. Läuft ein Programm länger als 10 Sekunden – meist eine Endlosschleife –, wird der Hintergrund-Prozess beendet und neu gestartet; die App bleibt bedienbar. Netzwerkzugriffe sind nur zu dem Server erlaubt, von dem Pyodide geladen wird (cdn.jsdelivr.net). Beim ersten Start lädt der Browser Python von dort (einige MB) und speichert es zwischen – ohne Internetverbindung ist Python deshalb nicht verfügbar, HTML, CSS und JavaScript schon.',
        '**8. SQL auf einer Wegwerf-Datenbank.** SQL läuft genauso abgeschirmt mit sql.js (SQLite als WebAssembly) in einem eigenen Hintergrund-Prozess, mit 5 Sekunden Zeitlimit. Jeder Lauf bekommt eine frische Kopie der Beispieldatenbank im Arbeitsspeicher: Auch ein `DELETE` ohne Bedingung kann nichts dauerhaft zerstören, und deine Abfragen erreichen weder deinen Fortschritt noch andere Daten.',
        '**9. C++ mit echtem Compiler – ebenso abgeschirmt.** Dein C++-Code wird von Clang (als WebAssembly) im Browser übersetzt und in einem eigenen Hintergrund-Prozess gestartet. Das fertige Programm bekommt nur Ein- und Ausgabe: keine Dateien, kein Netzwerk, keinen Zugriff auf die App. Läuft es länger als 5 Sekunden, wird es abgebrochen. Beim ersten Start lädt der Browser den Compiler (etwa 22 MB) von cdn.jsdelivr.net und speichert ihn zwischen.',
        '**Warum ist das wichtig für dich?** Genau diese Prinzipien – Trennung, minimale Rechte, Eingaben nie ungeprüft als Code behandeln – begegnen dir später bei jeder echten Anwendung wieder, etwa bei Benutzereingaben, API-Schlüsseln und Datenschutz.',
      ].map((x) => t(x)).join('\n\n')) })));
  };
})();
