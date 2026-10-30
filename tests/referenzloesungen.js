/* Referenzlösungen für Projekte – NUR für den Selbsttest (tests/selbsttest.html).
   Sie beweisen, dass jeder Meilenstein erreichbar ist. In der Akademie werden sie nie angezeigt. */
window.REFERENZ = {
  profilseite: {
    html: `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Profil von Sam</title>
</head>
<body>
  <header>
    <h1>Sam</h1>
    <nav>
      <a href="#ueber-mich">Über mich</a>
      <a href="#hobbys">Hobbys</a>
      <a href="#kontakt">Kontakt</a>
    </nav>
  </header>
  <main>
    <section id="ueber-mich">
      <h2>Über mich</h2>
      <img src="https://placehold.co/200x200?text=Ich" alt="Porträt von Sam">
      <p>Ich lerne programmieren.</p>
      <p>Am liebsten baue ich kleine Webseiten.</p>
    </section>
    <section id="hobbys">
      <h2>Hobbys</h2>
      <ul><li>Lesen</li><li>Wandern</li><li>Coden</li></ul>
      <table>
        <caption>Mein Lernstand</caption>
        <thead><tr><th>Thema</th><th>Status</th></tr></thead>
        <tbody><tr><td>HTML</td><td>sicher</td></tr><tr><td>CSS</td><td>begonnen</td></tr></tbody>
      </table>
    </section>
    <section id="kontakt">
      <h2>Kontakt</h2>
      <form>
        <label for="n">Name</label><input id="n" name="name">
        <label for="e">E-Mail</label><input type="email" id="e" name="email" required>
        <label for="m">Nachricht</label><textarea id="m" name="nachricht"></textarea>
        <button type="submit">Senden</button>
      </form>
    </section>
  </main>
  <footer><p>Danke fürs Vorbeischauen.</p></footer>
</body>
</html>`,
    css: '',
  },
  'boss-1': {
    html: `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Coding-Event in Lernstadt">
  <title>Code-Nacht Lernstadt</title>
</head>
<body>
  <header>
    <h1>Code-Nacht</h1>
    <nav><a href="#programm">Programm</a> <a href="#zeitplan">Zeitplan</a> <a href="#anmeldung">Anmeldung</a></nav>
  </header>
  <main>
    <section id="programm">
      <h2>Programm</h2>
      <article><h3>HTML</h3><p>Grundlagen</p></article>
      <article><h3>CSS</h3><p>Gestaltung</p></article>
      <article><h3>JS</h3><p>Interaktion</p></article>
    </section>
    <table id="zeitplan">
      <caption>Zeitplan</caption>
      <thead><tr><th>Zeit</th><th>Thema</th></tr></thead>
      <tbody><tr><td>18</td><td>HTML</td></tr><tr><td>19</td><td>CSS</td></tr><tr><td>20</td><td>JS</td></tr></tbody>
    </table>
    <img src="https://placehold.co/300x100" alt="Logo der Code-Nacht">
    <a href="https://developer.mozilla.org" target="_blank" rel="noopener">MDN</a>
    <form id="anmeldung">
      <label for="n">Name</label><input id="n" name="name">
      <label for="e">E-Mail</label><input type="email" id="e" name="email" required>
      <label for="w">Workshop</label><select id="w" name="w"><option>HTML</option><option>CSS</option></select>
      <input type="radio" id="a" name="level" value="a"><label for="a">Anfänger</label>
      <input type="radio" id="f" name="level" value="f"><label for="f">Fortgeschritten</label>
      <button>Anmelden</button>
    </form>
  </main>
  <footer><p>Kontakt</p></footer>
</body>
</html>`,
    css: '',
  },
  sonnensystem: {
    html: `<div class="weltall">
  <div class="sonne"></div>
  <div class="erdbahn">
    <div class="erde">
      <div class="mondbahn">
        <div class="mond"></div>
      </div>
    </div>
  </div>
</div>`,
    css: `body { margin: 0; background: #05070f; }
.weltall { position: relative; height: 100vh; display: flex; justify-content: center; align-items: center; }
.weltall::before { content: ""; position: absolute; inset: 0; background-image: radial-gradient(1px 1px at 20px 30px, white, transparent), radial-gradient(1px 1px at 120px 80px, white, transparent); background-size: 200px 200px; }
.sonne { width: 90px; height: 90px; border-radius: 50%; background: radial-gradient(circle, #fff6b0, #ffb300); box-shadow: 0 0 40px rgba(255, 179, 0, 0.8); }
.erdbahn { position: absolute; width: 320px; height: 320px; border: 1px solid rgba(255, 255, 255, 0.25); border-radius: 50%; animation: umlauf 12s linear infinite; }
.erde { position: absolute; top: -14px; left: 146px; width: 28px; height: 28px; border-radius: 50%; background: #1d4ed8; }
.mondbahn { position: absolute; top: -16px; left: -16px; width: 60px; height: 60px; animation: umlauf 3s linear infinite; }
.mond { position: absolute; top: 0; left: 26px; width: 8px; height: 8px; border-radius: 50%; background: #ddd; }
@keyframes umlauf { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`,
  },
};
