<div align="center">

<img src="bilder/logo.svg" alt="SyntaxJump-Logo" width="96">

# SyntaxJump

**Programmieren lernen, Schritt für Schritt – direkt im Browser.**<br>
HTML, CSS, JavaScript, Python, SQL und C++. Ohne Installation, ohne Konto, ohne Werbung.

### [▶ Jetzt im Browser ausprobieren](https://syntaxjump.itermo-solutions.de/)

[Feedback geben](https://github.com/FTcreate/syntaxjump/issues/new?template=feedback.yml) · [Fehler melden](https://github.com/FTcreate/syntaxjump/issues/new?template=fehler.yml) · [Idee vorschlagen](https://github.com/FTcreate/syntaxjump/issues/new?template=idee.yml)

</div>

<br>

<p align="center">
  <img src="bilder/screenshots/dashboard.jpg" alt="Das Dashboard von SyntaxJump mit Lernziel des Tages, Level und den vier Lernbereichen" width="820">
</p>

## Worum geht es?

SyntaxJump ist eine Lern-App für alle, die programmieren lernen wollen – besonders für junge Menschen, die gerade anfangen oder schon dabei sind. Jeden Tag eine Lektion von etwa 30 Minuten: erst verstehen, dann selbst schreiben, dann prüfen lassen.

Das Besondere: **Du schreibst echten Code und führst ihn sofort aus** – auch Python, SQL und C++. Dafür laufen echte Werkzeuge direkt in deinem Browser: Python (Pyodide), eine SQLite-Datenbank und sogar ein C++-Compiler (Clang). Du musst nichts installieren.

## Was du lernst

| Bereich | Fertige Lektionen | Geplant | Du baust zum Beispiel … |
|---|---|---|---|
| 🌐 **Web** – HTML, CSS, JavaScript | 20 | 90 | eine eigene Profilseite und ein animiertes Sonnensystem |
| 🐍 **Python** | 15 | 30 | einen Vokabeltrainer, einen Text-Analysator, eine Prüfungsauswertung |
| 🗄️ **SQL** – Datenbanken | 15 | 24 | Auswertungen für einen Spieleshop – bis zum Verknüpfen von Tabellen |
| ⚙️ **C++** | 15 | 30 | einen Notenrechner, eine Highscore-Liste, einen Wortzähler |

Insgesamt **65 vollständig ausgearbeitete Lektionen** mit über 300 Quizfragen – und es werden laufend mehr.

## So lernst du mit SyntaxJump

<table>
<tr>
<td width="50%"><img src="bilder/screenshots/aufgabe-pruefung.jpg" alt="Eine C++-Aufgabe: Die App prüft automatisch und zeigt genau, bei welchen Grenzwerten das Programm noch falsch rechnet"></td>
<td width="50%"><img src="bilder/screenshots/sql-labor.jpg" alt="Das SQL-Labor mit einer Abfrage und der Ergebnistabelle daneben"></td>
</tr>
<tr>
<td><b>Aufgaben, die mitdenken.</b> Die App führt deinen Code mit verschiedenen Eingaben aus und zeigt genau, was noch nicht stimmt – hier zum Beispiel die Grenzwerte 90, 75 und 50.</td>
<td><b>Sofort ausprobieren.</b> Im Code-Labor schreibst du SQL, Python, C++ oder HTML und siehst das Ergebnis direkt daneben.</td>
</tr>
</table>

- **Jede Lektion hat sieben Teile:** Tagesziel, Erklärung (mit „Erkläre es mir anders"), interaktive Beispiele, Aufgabe, Hilfe, Wissenstest und Tagesabschluss.
- **Hilfe in vier Stufen** – vom Denkanstoß bis zum vergleichbaren Beispiel. Die Musterlösung gibt es nur, wenn du sie ausdrücklich willst. Hilfe zu nutzen kostet keine Punkte.
- **Vorschläge beim Tippen:** Der Editor schlägt passende Tags, Befehle und Vorlagen vor – mit Tab übernehmen. Danach springt Tab direkt an die nächste Stelle, etwa von der Bedingung eines `if` in die eingerückte nächste Zeile. Ein Klick auf das **?** neben jedem Vorschlag erklärt in einfachen Worten, was der Code tut, und zeigt, was genau eingefügt wird. Abschaltbar in den Einstellungen.
- **Deutsch oder Englisch:** Der Knopf DE/EN oben rechts schaltet die ganze Oberfläche um – Menüs, Hilfen, Fehlermeldungen und die Erklärungen der Vorschläge. Die Lektionen selbst werden nach und nach übersetzt.
- **Fehlermeldungen auf Deutsch.** Wenn Python, SQL oder der C++-Compiler einen Fehler melden, erklärt die App, was er bedeutet und wo du suchen solltest.
- **Ehrlicher Fortschritt:** Die App unterscheidet „selbstständig gelöst", „mit Hilfe" und „mit Lösung" – und schlägt passende Wiederholungen vor.
- **Motivation ohne Druck:** Level, Erfolge und Projekte mit Boss-Aufgaben. Pausen werden nie bestraft.
- **Fehlerwerkstatt:** fehlerhaften Code untersuchen und die kaputte Zeile finden.
- **Deine Wissenssammlung:** eigene Notizen, Lieblingsbeispiele und Lösungen an einem Ort.

<p align="center">
  <img src="bilder/screenshots/cpp-labor.jpg" alt="Das C++-Labor: Ein Programm liest Name und Alter ein und gibt eine Antwort aus" width="820">
</p>

## Ausprobieren

**Online:** [syntaxjump.itermo-solutions.de](https://syntaxjump.itermo-solutions.de/) öffnen – fertig.

**Auf dem eigenen Rechner:** Repository herunterladen (grüner Knopf „Code" → „Download ZIP"), entpacken und `index.html` im Browser öffnen. Unter Windows geht auch ein Doppelklick auf `App starten.bat`.

Gut zu wissen:

- **Dein Fortschritt bleibt bei dir.** Er wird nur im Speicher deines Browsers abgelegt – kein Konto, kein Tracking, und weder dein Code noch dein Fortschritt werden irgendwohin geschickt. Nachgeladen werden nur die Sprachwerkzeuge (von cdn.jsdelivr.net) und in einigen Web-Übungen Beispielbilder (von placehold.co). Unter Einstellungen kannst du deinen Fortschritt als Datei sichern und auf einem anderen Gerät wieder einlesen.
- **Web-Lektionen funktionieren offline.** Python, SQL und C++ werden beim ersten Start einmalig aus dem Internet geladen und danach vom Browser zwischengespeichert. Der C++-Compiler ist mit etwa 22 MB am größten – der erste Start kann daher einen Moment dauern.
- **Sicher:** Dein Code läuft abgeschirmt in einer Sandbox und kann weder deinen Fortschritt noch die App verändern. Details stehen in der App unter Einstellungen → Sicherheit.
- Empfohlen: ein aktueller Chrome, Edge oder Firefox am Laptop oder PC. Auf dem Handy lässt sich lesen und üben, zum Programmieren ist eine Tastatur aber deutlich angenehmer.

## Wir freuen uns über dein Feedback 💬

SyntaxJump ist noch jung, und wir möchten es mit denen verbessern, die damit lernen. **Jede Rückmeldung hilft** – auch ein kurzer Satz.

- Was hat dir gefallen? Was war unverständlich, zu leicht oder zu schwer? → [Feedback geben](https://github.com/FTcreate/syntaxjump/issues/new?template=feedback.yml)
- Etwas funktioniert nicht oder eine Erklärung ist falsch? → [Fehler melden](https://github.com/FTcreate/syntaxjump/issues/new?template=fehler.yml)
- Du wünschst dir ein Thema, eine Sprache oder eine Funktion? → [Idee vorschlagen](https://github.com/FTcreate/syntaxjump/issues/new?template=idee.yml)

Für alle drei brauchst du ein kostenloses GitHub-Konto. Und wenn dir das Projekt gefällt: Ein ⭐ oben rechts zeigt uns, dass es sich lohnt, weiterzumachen.

## Wie es weitergeht

Als Nächstes kommen weitere Lektionen in allen vier Bereichen – in C++ etwa Zeiger und Speicher, in SQL das Verändern von Daten und eigene Tabellen, in Python Funktionen und Fehlerbehandlung, im Web-Bereich Animationen und Responsive Design. Außerdem geplant: Lernkarten zum Wiederholen und mehr prüfbare Projekte.

## Lizenz und Rechte

Copyright (c) 2026 Marcel Frohmader. **Alle Rechte vorbehalten.**

Du darfst SyntaxJump **kostenlos benutzen und damit lernen** und den Quellcode hier ansehen. Kopieren, Verändern, Veröffentlichen oder Weitergeben – ganz oder in Teilen – ist nur mit schriftlicher Zustimmung erlaubt. Die Nutzung für Text- und Data-Mining und KI-Training ist ausdrücklich vorbehalten (§ 44b UrhG). Details in [LICENSE](LICENSE). Du hast eine Idee für eine Zusammenarbeit, etwa für eine Schule oder einen Verein? Schreib uns über ein [Issue](https://github.com/FTcreate/syntaxjump/issues/new?template=idee.yml).

Für die Programmiersprachen im Browser nutzt SyntaxJump freie Software, die beim Start von cdn.jsdelivr.net geladen wird und nicht zu diesem Repository gehört: Pyodide (MPL 2.0), sql.js (MIT) und @yowasp/clang (Paket: ISC; der enthaltene Compiler LLVM/Clang: Apache 2.0 mit LLVM-Ausnahme). Danke an alle, die daran mitarbeiten!

Technische Hinweise zum Aufbau, zu den Tests und zum Ergänzen von Lektionen stehen in [ENTWICKLUNG.md](ENTWICKLUNG.md).

---

<sub>**In English:** SyntaxJump is a free, German-language learning app for HTML, CSS, JavaScript, Python, SQL and C++ that runs entirely in your browser – including a real Python interpreter, SQLite and a Clang C++ compiler compiled to WebAssembly. [Try it online](https://syntaxjump.itermo-solutions.de/). Feedback is very welcome via [issues](https://github.com/FTcreate/syntaxjump/issues). All rights reserved.</sub>
