/* Name und Auftritt der App – an genau EINER Stelle.
   Um die App umzubenennen, reicht es, die Werte hier zu ändern und die Seite neu zu laden.
   Der Speicherschlüssel des Fortschritts (js/store.js) hängt bewusst NICHT davon ab:
   Ein neuer Name darf keinen gespeicherten Fortschritt kosten. */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});

  CA.marke = {
    name: 'SyntaxJump',                                 // Name in Seitenleiste und Browser-Tab
    claim: 'Vom ersten Tag zur eigenen App',            // kurzer Untertitel
    logo: 'bilder/logo.svg',                            // Logo-Datei (relativ zu index.html); auch Tab-Symbol in index.html
    dateiname: 'syntaxjump',                            // Anfang des Dateinamens beim Fortschritts-Export
    // Rechtliches: Impressum und Datenschutzerklärung liegen auf der Website von Itermo Solutions
    anbieter: 'Itermo Solutions',
    anbieterUrl: 'https://itermo-solutions.de',
    impressum: 'https://itermo-solutions.de/impressum',
    datenschutz: 'https://itermo-solutions.de/datenschutz#syntaxjump',
  };
})();
