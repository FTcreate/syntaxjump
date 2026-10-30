/* Lernbereich C++ – Lektionen 1 bis 5 (ausgearbeitet)
   Prüfungen: cppSrc (Quelltext ohne Kommentare), cppAusgabe (Programm wird übersetzt und mit Eingaben ausgeführt).
   C++-Code steht in Vorlagen-Strings ohne Backslashes – Zeilenumbrüche daher mit std::endl. */
CA.daten.lektionen([
  // ───────────────────────────────────────────────────────────── C++ 1
  {
    id: 'cp01', nr: 1, phase: 301, track: 'cpp', dauer: 30,
    titel: 'Dein erstes C++-Programm',
    ziel: 'Du schreibst dein erstes C++-Programm mit `main()` und `std::cout`, lässt es übersetzen und verstehst, was dabei passiert.',
    warum: 'C++ steckt dort, wo es auf Geschwindigkeit ankommt: in Spiele-Engines, Browsern, Betriebssystemen, Autos und Robotern. Wer C++ versteht, versteht auch, was „unter der Haube" eines Computers passiert – dieses Wissen hilft dir in jeder anderen Sprache.',
    bezug: 'Falls du schon Python kennst: Dort führt der Interpreter jede Zeile direkt aus. In C++ wird das ganze Programm vorher von einem **Compiler** in Maschinencode übersetzt. Das macht C++ sehr schnell – und strenger.',
    erklaerung: [
      {
        titel: 'Übersetzen, dann ausführen',
        text: 'Ein C++-Programm läuft in zwei Schritten:\n\n1. Der **Compiler** liest deinen Quelltext und übersetzt ihn in ein ausführbares Programm. Findet er Fehler, bricht er ab – das Programm startet dann gar nicht.\n2. Erst danach wird das Programm **ausgeführt**.\n\nIm Labor erledigt „Ausführen" beides: Ein echter Clang-Compiler übersetzt deinen Code im Browser und startet ihn.',
        analogie: 'Der Compiler ist wie ein **Übersetzungsbüro**: Du gibst einen ganzen Brief ab, er wird komplett übersetzt – und erst dann verschickt. Enthält der Brief einen Satz, den niemand versteht, kommt er mit einer Fehlermeldung zurück.',
      },
      {
        titel: 'Das Grundgerüst',
        text: 'Jedes C++-Programm braucht eine Funktion `main`. Dort startet es.',
        code: `#include <iostream>

int main() {
    std::cout << "Hallo, C++!" << std::endl;
    return 0;
}`,
        sprache: 'cpp',
        achtung: 'C++ ist streng: Jede Anweisung endet mit einem **Semikolon** `;`, und zu jeder `{` gehört eine `}`. Groß- und Kleinschreibung zählt – `Main` ist nicht `main`.',
      },
      {
        titel: 'Ausgaben mit std::cout',
        text: '- `#include <iostream>` holt die Bibliothek für Ein- und Ausgabe ins Programm.\n- `std::cout` ist die Konsolenausgabe. Mit `<<` schickst du Werte dorthin – mehrere nacheinander sind erlaubt.\n- `std::endl` beendet die Zeile.\n- Texte stehen in **doppelten** Anführungszeichen. Rechnungen ohne Anführungszeichen werden ausgerechnet: `std::cout << 2 + 3;` gibt `5` aus.\n- `std::` heißt: „aus der Standardbibliothek". Viele schreiben dafür `using namespace std;` – in dieser App bleiben wir beim ausdrücklichen `std::`.',
      },
    ],
    andersErklaert: 'Stell dir `std::cout` als **Förderband zum Bildschirm** vor. Mit `<<` legst du Pakete darauf: zuerst einen Text, dann eine Zahl, dann `std::endl` – das ist das Paket „neue Zeile". Das Band liefert alles in genau dieser Reihenfolge aus.\n\n`main` ist die **Haustür** deines Programms: Dort kommt der Computer herein und arbeitet die Anweisungen von oben nach unten ab. `return 0;` heißt beim Hinausgehen: „Alles in Ordnung."',
    beispiele: [
      {
        titel: 'Mehrere Ausgaben',
        sprache: 'cpp',
        code: `#include <iostream>

int main() {
    // Eine Begrüßung
    std::cout << "Willkommen!" << std::endl;
    std::cout << "10 * 7 = " << 10 * 7 << std::endl;
    std::cout << "Fertig." << std::endl;
    return 0;
}`,
        zeilen: {
          1: 'Bindet die Ein- und Ausgabebibliothek ein. Ohne diese Zeile kennt der Compiler `std::cout` nicht.',
          3: 'Hier beginnt das Programm. `int` heißt: `main` gibt am Ende eine ganze Zahl zurück.',
          4: 'Ein **Kommentar**. Alles nach `//` ignoriert der Compiler.',
          6: 'Text und Rechnung kombiniert: Der Text wird wörtlich ausgegeben, `10 * 7` wird zu `70` ausgerechnet.',
          8: '`return 0;` meldet dem Betriebssystem: Das Programm ist ohne Fehler beendet.',
        },
        variante: {
          titel: 'Variante: ohne std::endl',
          code: `#include <iostream>

int main() {
    // Eine Begrüßung
    std::cout << "Willkommen!";
    std::cout << "10 * 7 = " << 10 * 7;
    std::cout << "Fertig.";
    return 0;
}`,
          erklaerung: 'Ohne `std::endl` gibt es keine Zeilenumbrüche – alles klebt in einer Zeile: `Willkommen!10 * 7 = 70Fertig.`',
        },
        fehler: [
          { titel: 'Semikolon vergessen', code: `#include <iostream>

int main() {
    std::cout << "Hallo" << std::endl
    return 0;
}`, erklaerung: 'Der Compiler meldet `expected \';\' after expression` – und zeigt dabei oft auf das Ende der Zeile **davor**. Das Programm wird gar nicht erst gestartet.' },
          { titel: 'std:: vergessen', code: `#include <iostream>

int main() {
    cout << "Hallo" << std::endl;
    return 0;
}`, erklaerung: '`use of undeclared identifier \'cout\'`: Ohne `std::` (oder `using namespace std;`) findet der Compiler `cout` nicht.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Hallo, C++!',
      dateien: ['cpp'],
      text: 'Schreibe ein Programm, das genau diese drei Zeilen ausgibt:\n\n```\n*** Mein erstes C++-Programm ***\nIch lerne heute C++.\n2 + 3 = 5\n```\n\nDie **5** soll dabei nicht als Text dastehen, sondern vom Programm **ausgerechnet** werden.',
      anforderungen: [
        'Das Programm hat `#include <iostream>` und eine Funktion `int main()`.',
        'Drei Ausgaben mit `std::cout`, jede in einer eigenen Zeile.',
        'Das Ergebnis `5` entsteht durch die Rechnung `2 + 3` im Code.',
      ],
      erlaubt: ['`#include`, `int main()`, `return 0;`', '`std::cout`, `<<`, `std::endl`', 'Rechenzeichen'],
      start: { cpp: `#include <iostream>

int main() {
    // Schreibe hier deine drei Ausgaben

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: '#include\\s*<iostream>', label: '`#include <iostream>` ist vorhanden' },
        { typ: 'cppSrc', muster: '\\bint\\s+main\\s*\\(\\s*\\)', label: 'Es gibt eine Funktion `int main()`' },
        { typ: 'cppSrc', muster: '<<\\s*\\(?\\s*2\\s*\\+\\s*3', label: 'Die 5 wird mit `2 + 3` ausgerechnet (außerhalb der Anführungszeichen)' },
        { typ: 'cppAusgabe', erwartet: '^\\*\\*\\* Mein erstes C\\+\\+-Programm \\*\\*\\*\\s*$', label: 'Zeile 1: `*** Mein erstes C++-Programm ***`' },
        { typ: 'cppAusgabe', erwartet: '^Ich lerne heute C\\+\\+\\.\\s*$', label: 'Zeile 2: `Ich lerne heute C++.`' },
        { typ: 'cppAusgabe', erwartet: '^2 \\+ 3 = 5\\s*$', label: 'Zeile 3: `2 + 3 = 5`' },
      ],
      hilfen: [
        'Jede Zeile braucht eine eigene Ausgabe mit `std::cout`, die mit `std::endl` endet. In der dritten Zeile kombinierst du einen Text und eine Rechnung.',
        'Text in doppelte Anführungszeichen: `std::cout << "Ich lerne heute C++." << std::endl;`. Für die dritte Zeile: zuerst der Text `"2 + 3 = "`, dann `<< 2 + 3`, dann `<< std::endl`.',
        { text: 'Skelett:', code: `#include <iostream>

int main() {
    std::cout << "___" << std::endl;
    std::cout << "___" << std::endl;
    std::cout << "2 + 3 = " << ___ << std::endl;
    return 0;
}` },
        { text: 'Ein vergleichbares Programm:', code: `#include <iostream>

int main() {
    std::cout << "=== Rechenmaschine ===" << std::endl;
    std::cout << "Heute wird gerechnet." << std::endl;
    std::cout << "6 * 7 = " << 6 * 7 << std::endl;
    return 0;
}`, erklaerung: 'Drei Ausgaben, jede mit `std::endl`. In der letzten Zeile steht der Text in Anführungszeichen und die Rechnung ohne – so wird sie ausgerechnet.' },
      ],
      loesung: {
        cpp: `#include <iostream>

int main() {
    std::cout << "*** Mein erstes C++-Programm ***" << std::endl;
    std::cout << "Ich lerne heute C++." << std::endl;
    std::cout << "2 + 3 = " << 2 + 3 << std::endl;
    return 0;
}`,
        erklaerung: 'Jede Zeile ist eine Anweisung mit `std::cout`, die mit `std::endl` endet. In der dritten Zeile steht `"2 + 3 = "` als Text in Anführungszeichen – deshalb erscheint es wörtlich –, während `2 + 3` ohne Anführungszeichen vom Programm zu `5` ausgerechnet wird.',
      },
    },
    zusatzaufgabe: {
      titel: 'Fehler provozieren',
      text: 'Lösche absichtlich ein Semikolon und führe das Programm aus. Lies die Fehlermeldung: In welcher Zeile und Spalte meldet der Compiler den Fehler? Setze dann das Semikolon wieder ein.',
      start: { cpp: `#include <iostream>

int main() {
    std::cout << "Ich bin fehlerfrei." << std::endl;
    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Was macht der **Compiler**?', optionen: ['Er führt jede Zeile sofort einzeln aus', 'Er übersetzt das ganze Programm vor dem Start in ausführbaren Code', 'Er schreibt fehlende Semikolons automatisch dazu', 'Er speichert das Programm im Internet'], richtig: 1,
        erklaerung: 'Der Compiler übersetzt den gesamten Quelltext vorher. Bei Fehlern startet das Programm gar nicht.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt diese Zeile aus?', code: `std::cout << "4 + 4 = " << 4 + 4 << std::endl;`, sprache: 'cpp', optionen: ['`4 + 4 = 4 + 4`', '`4 + 4 = 8`', '`8 = 8`', 'Einen Fehler'], richtig: 1,
        erklaerung: 'Der Text in Anführungszeichen wird wörtlich ausgegeben, die Rechnung ohne Anführungszeichen ausgerechnet.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum lässt sich dieses Programm nicht übersetzen?', code: `#include <iostream>

int main() {
    std::cout << "Hallo" << std::endl
    return 0;
}`, sprache: 'cpp', optionen: ['`return 0;` ist überflüssig', 'Nach der Ausgabe fehlt ein Semikolon', '`main` muss großgeschrieben werden', 'Texte brauchen einfache Anführungszeichen'], richtig: 1,
        erklaerung: 'Jede Anweisung endet mit `;`. Der Compiler meldet den Fehler oft erst am Anfang der nächsten Zeile.' },
      { typ: 'text', frage: 'Welchen Vorteil und welchen Nachteil hat es, dass C++ vor dem Start übersetzt wird?',
        muster: 'Vorteil: Das fertige Programm ist sehr schnell, weil der Computer direkt Maschinencode ausführt, und viele Fehler (Tippfehler, falsche Typen) fallen schon beim Übersetzen auf – bevor das Programm überhaupt läuft. Nachteil: Nach jeder Änderung muss neu übersetzt werden, und der Compiler ist streng – schon ein fehlendes Semikolon verhindert den Start.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine Anweisung, die `Hallo` ausgibt und die Zeile beendet.', sprache: 'cpp', pruefen: ['std::cout\\s*<<\\s*"Hallo"\\s*<<\\s*std::endl\\s*;'], muster: 'std::cout << "Hallo" << std::endl;',
        erklaerung: 'Text in doppelten Anführungszeichen, mit << an std::cout geschickt, std::endl für die neue Zeile, Semikolon am Ende.', tipp: 'std::cout << … << std::endl;' },
    ],
    abschluss: {
      gelernt: ['Der Compiler übersetzt das ganze Programm vor dem Start.', 'Jedes Programm startet in `int main()` und endet mit `return 0;`.', '`std::cout << … << std::endl;` gibt eine Zeile aus.', 'Anweisungen enden mit `;`, Blöcke stehen in `{ }`.'],
      begriffe: [
        { begriff: 'Compiler', erklaerung: 'Übersetzt Quelltext in ein ausführbares Programm.' },
        { begriff: 'Quelltext', erklaerung: 'Der Code, den du schreibst.' },
        { begriff: 'main', erklaerung: 'Die Funktion, in der jedes C++-Programm startet.' },
        { begriff: '#include', erklaerung: 'Bindet eine Bibliothek ein, z. B. `<iostream>`.' },
        { begriff: 'std::cout', erklaerung: 'Die Konsolenausgabe der Standardbibliothek.' },
      ],
      wiederholen: ['Das Grundgerüst eines C++-Programms aus dem Kopf aufschreiben.'],
      bonus: 'Gib mit `std::cout` ein kleines Bild aus mehreren Zeilen aus, zum Beispiel ein Haus aus `/`, `|` und `_`. Achtung: Der Rückwärtsschrägstrich hat in Texten eine Sonderbedeutung – finde heraus, wie man ihn trotzdem ausgibt.',
      vorschau: 'In **C++ 2** speicherst du Werte in **Variablen** – und lernst, warum jede Variable in C++ einen festen Datentyp hat.',
    },
  },

  // ───────────────────────────────────────────────────────────── C++ 2
  {
    id: 'cp02', nr: 2, phase: 301, track: 'cpp', dauer: 35,
    titel: 'Variablen und Datentypen',
    ziel: 'Du legst Variablen mit festen Datentypen an – `int`, `double`, `bool`, `char` und `std::string` – und gibst sie aus.',
    warum: 'Fast jedes Programm merkt sich Werte: Punktestände, Namen, Preise, Einstellungen. In C++ legst du dabei immer fest, **welche Art** von Wert eine Variable enthält. Das wirkt zuerst streng, verhindert aber viele Fehler schon beim Übersetzen.',
    bezug: 'In C++ 1 hast du feste Texte und Rechnungen ausgegeben. Jetzt speicherst du Werte in Variablen und gibst diese aus.',
    erklaerung: [
      {
        titel: 'Variablen deklarieren',
        text: 'Eine Variable wird mit **Datentyp**, **Name** und am besten gleich einem **Startwert** angelegt:\n\n`int punkte = 0;`\n\nDanach benutzt du nur noch den Namen: `punkte = punkte + 10;`. Den Typ schreibst du nur beim Anlegen.',
        analogie: 'Eine Variable ist eine **beschriftete Box mit fester Form**: In eine Box für ganze Zahlen passt keine Kommazahl und kein Text. Die Beschriftung ist der Name, die Form der Datentyp.',
        achtung: 'Eine Variable ohne Startwert (`int x;`) enthält einen **zufälligen** Wert. Gib Variablen deshalb immer gleich einen Startwert.',
      },
      {
        titel: 'Die wichtigsten Datentypen',
        text: '- `int` – ganze Zahlen: `17`, `-3`\n- `double` – Kommazahlen, mit **Punkt** geschrieben: `1.68`\n- `bool` – Wahrheitswerte: `true` oder `false`\n- `char` – ein einzelnes Zeichen in **einfachen** Anführungszeichen: `\'A\'`\n- `std::string` – Text in **doppelten** Anführungszeichen: `"Ada"`. Dafür brauchst du `#include <string>`.',
        code: `#include <iostream>
#include <string>

int main() {
    std::string stadt = "Hamburg";
    int einwohner = 1900000;
    std::cout << stadt << " hat " << einwohner << " Einwohner." << std::endl;
    return 0;
}`,
        sprache: 'cpp',
      },
      {
        titel: 'Wahrheitswerte ausgeben',
        text: 'Gibst du einen `bool` aus, zeigt C++ standardmäßig `1` für `true` und `0` für `false`. Mit `std::boolalpha` erscheinen die Wörter:\n\n`std::cout << std::boolalpha << true;` gibt `true` aus.\n\n`std::boolalpha` gilt ab dann für alle weiteren Ausgaben.',
      },
    ],
    andersErklaert: 'Stell dir ein **Formular** vor: Es gibt ein Feld für den Namen (Text), eines für das Alter (ganze Zahl), eines für die Größe (Kommazahl) und ein Kästchen zum Ankreuzen (ja/nein). In ein Zahlenfeld kann man keinen Namen eintragen.\n\nIn C++ legst du dieses Formular selbst an: Jede Variable ist ein Feld mit festem Typ. Der Compiler prüft, ob jeder Eintrag ins richtige Feld passt – so wie eine Behörde, die ein falsch ausgefülltes Formular zurückschickt.',
    beispiele: [
      {
        titel: 'Ein Spielstand',
        sprache: 'cpp',
        code: `#include <iostream>
#include <string>

int main() {
    std::string spieler = "Mila";
    int level = 3;
    double fortschritt = 0.75;
    bool bossBesiegt = false;
    std::cout << spieler << " ist in Level " << level << std::endl;
    std::cout << "Fortschritt: " << fortschritt << std::endl;
    std::cout << std::boolalpha << "Boss besiegt: " << bossBesiegt << std::endl;
    return 0;
}`,
        zeilen: {
          2: 'Für `std::string` wird die Bibliothek `<string>` eingebunden.',
          5: 'Eine Textvariable mit Startwert. Text steht in doppelten Anführungszeichen.',
          6: 'Eine ganze Zahl.',
          7: 'Eine Kommazahl – mit **Punkt**, nicht mit Komma.',
          8: 'Ein Wahrheitswert: `true` oder `false`.',
          11: '`std::boolalpha` sorgt dafür, dass `false` als Wort erscheint statt als `0`.',
        },
        variante: {
          titel: 'Variante: ohne std::boolalpha',
          code: `#include <iostream>
#include <string>

int main() {
    std::string spieler = "Mila";
    int level = 3;
    double fortschritt = 0.75;
    bool bossBesiegt = false;
    std::cout << spieler << " ist in Level " << level << std::endl;
    std::cout << "Fortschritt: " << fortschritt << std::endl;
    std::cout << "Boss besiegt: " << bossBesiegt << std::endl;
    return 0;
}`,
          erklaerung: 'Jetzt erscheint `Boss besiegt: 0`. Für den Computer ist das dasselbe – für Menschen ist das Wort verständlicher.',
        },
        fehler: [
          { titel: 'Text in eine Zahl', code: `#include <iostream>

int main() {
    int alter = "17";
    std::cout << alter << std::endl;
    return 0;
}`, erklaerung: '`"17"` ist ein **Text**, keine Zahl. Der Compiler meldet, dass er Text nicht in einen `int` umwandeln kann. Richtig: `int alter = 17;`' },
          { titel: 'Variable doppelt angelegt', code: `#include <iostream>

int main() {
    int punkte = 10;
    int punkte = 20;
    std::cout << punkte << std::endl;
    return 0;
}`, erklaerung: '`redefinition of \'punkte\'`: Der Typ gehört nur zum **ersten** Anlegen. Zum Ändern schreibst du `punkte = 20;` ohne `int`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Steckbrief',
      dateien: ['cpp'],
      text: 'Lege vier Variablen an und gib damit einen Steckbrief aus:\n\n- `name` (Text) mit dem Wert `Ada`\n- `alter` (ganze Zahl) mit dem Wert `17`\n- `groesse` (Kommazahl) mit dem Wert `1.68`\n- `lerntCpp` (Wahrheitswert) mit dem Wert `true`\n\nDie Ausgabe soll so aussehen:\n\n```\nName: Ada\nAlter: 17\nGröße: 1.68 m\nLernt C++: true\n```\n\nDie Werte sollen aus den **Variablen** kommen, nicht als fester Text dastehen.',
      anforderungen: [
        'Vier Variablen mit den Typen `std::string`, `int`, `double` und `bool`.',
        'Die Ausgabe nutzt die Variablen.',
        'Der Wahrheitswert erscheint als `true`, nicht als `1`.',
      ],
      erlaubt: ['`int`, `double`, `bool`, `std::string`', '`std::cout`, `std::endl`, `std::boolalpha`'],
      start: { cpp: `#include <iostream>
#include <string>

int main() {
    // 1. Lege die vier Variablen an

    // 2. Gib den Steckbrief aus

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: '(std::)?string\\s+name\\s*=', label: 'Textvariable `name`' },
        { typ: 'cppSrc', muster: '\\bint\\s+alter\\s*=', label: 'Ganzzahl `alter`' },
        { typ: 'cppSrc', muster: '\\bdouble\\s+groesse\\s*=', label: 'Kommazahl `groesse`' },
        { typ: 'cppSrc', muster: '\\bbool\\s+lerntCpp\\s*=', label: 'Wahrheitswert `lerntCpp`' },
        { typ: 'cppSrc', muster: '"(Name|Alter):\\s*(Ada|17)', nicht: true, label: 'Werte kommen aus den Variablen (nicht fest im Text)' },
        { typ: 'cppAusgabe', erwartet: '^Name: Ada\\s*$', label: '`Name: Ada`' },
        { typ: 'cppAusgabe', erwartet: '^Alter: 17\\s*$', label: '`Alter: 17`' },
        { typ: 'cppAusgabe', erwartet: '^Größe: 1\\.68 m\\s*$', label: '`Größe: 1.68 m`' },
        { typ: 'cppAusgabe', erwartet: '^Lernt C\\+\\+: true\\s*$', label: '`Lernt C++: true` (als Wort)' },
      ],
      hilfen: [
        'Jede Variable braucht einen Typ, einen Namen und einen Startwert. Für die Ausgabe kombinierst du einen festen Text mit der Variablen. Und für `true` statt `1` gibt es einen Schalter für `std::cout`.',
        'Zum Beispiel `int alter = 17;` und `std::cout << "Alter: " << alter << std::endl;`. Für die letzte Zeile: `std::cout << std::boolalpha << "Lernt C++: " << lerntCpp << std::endl;`.',
        { text: 'Skelett:', code: `std::string name = ___;
int alter = ___;
double groesse = ___;
bool lerntCpp = ___;

std::cout << "Name: " << ___ << std::endl;
std::cout << "Alter: " << ___ << std::endl;
std::cout << "Größe: " << ___ << " m" << std::endl;
std::cout << std::boolalpha << "Lernt C++: " << ___ << std::endl;` },
        { text: 'Ein vergleichbares Programm – **Produktkarte**:', code: `#include <iostream>
#include <string>

int main() {
    std::string produkt = "Kopfhörer";
    int lager = 42;
    double preis = 59.9;
    bool lieferbar = true;
    std::cout << "Produkt: " << produkt << std::endl;
    std::cout << "Lager: " << lager << std::endl;
    std::cout << "Preis: " << preis << " Euro" << std::endl;
    std::cout << std::boolalpha << "Lieferbar: " << lieferbar << std::endl;
    return 0;
}`, erklaerung: 'Vier Variablen unterschiedlicher Typen, jede in einer eigenen Ausgabe mit festem Text davor. `std::boolalpha` macht aus `1` das Wort `true`.' },
      ],
      loesung: {
        cpp: `#include <iostream>
#include <string>

int main() {
    std::string name = "Ada";
    int alter = 17;
    double groesse = 1.68;
    bool lerntCpp = true;

    std::cout << "Name: " << name << std::endl;
    std::cout << "Alter: " << alter << std::endl;
    std::cout << "Größe: " << groesse << " m" << std::endl;
    std::cout << std::boolalpha << "Lernt C++: " << lerntCpp << std::endl;
    return 0;
}`,
        erklaerung: 'Jede Variable hat den Typ, der zu ihrem Inhalt passt. In den Ausgaben steht der feste Text in Anführungszeichen, der Wert kommt aus der Variablen. `std::boolalpha` sorgt dafür, dass `true` als Wort erscheint – ohne den Schalter stünde dort `1`.',
      },
    },
    zusatzaufgabe: {
      titel: 'Ein Zeichen speichern',
      text: 'Lege eine Variable `note` vom Typ `char` mit dem Wert `A` an und gib `Note: A` aus. Was passiert, wenn du doppelte statt einfacher Anführungszeichen verwendest?',
      start: { cpp: `#include <iostream>

int main() {

    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Welcher Datentyp passt für den Preis `4.99`?', optionen: ['`int`', '`double`', '`bool`', '`char`'], richtig: 1,
        erklaerung: 'Kommazahlen speichert man in `double`. In einem `int` gingen die Nachkommastellen verloren.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programmstück aus?', code: `bool fertig = true;
std::cout << fertig << std::endl;`, sprache: 'cpp', optionen: ['`true`', '`1`', '`fertig`', 'Einen Fehler'], richtig: 1,
        erklaerung: 'Ohne `std::boolalpha` werden Wahrheitswerte als `1` und `0` ausgegeben.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Welche Zeile lässt sich nicht übersetzen?', code: `int punkte = 10;
punkte = 15;
int punkte = 20;`, sprache: 'cpp', optionen: ['Zeile 1', 'Zeile 2', 'Zeile 3', 'Keine'], richtig: 2,
        erklaerung: 'In Zeile 3 wird `punkte` ein zweites Mal **angelegt**. Zum Ändern lässt man den Typ weg – wie in Zeile 2.' },
      { typ: 'text', frage: 'Warum ist es hilfreich, dass jede Variable in C++ einen festen Datentyp hat?',
        muster: 'Der Compiler kann so schon beim Übersetzen prüfen, ob Werte zusammenpassen – zum Beispiel, dass kein Text in einer Zahl landet. Viele Fehler fallen dadurch auf, bevor das Programm überhaupt läuft. Außerdem weiß der Compiler genau, wie viel Speicher er braucht, was das Programm schnell macht.' },
      { typ: 'code', art: 'Praxis', frage: 'Lege eine Variable `preis` vom Typ `double` mit dem Wert `9.99` an.', sprache: 'cpp', pruefen: ['double\\s+preis\\s*=\\s*9\\.99\\s*;'], muster: 'double preis = 9.99;',
        erklaerung: 'Typ, Name, Gleichheitszeichen, Wert mit Punkt, Semikolon.', tipp: 'typ name = wert;' },
    ],
    abschluss: {
      gelernt: ['Variablen haben in C++ einen festen Typ: `int`, `double`, `bool`, `char`, `std::string`.', 'Variablen immer mit Startwert anlegen.', 'Den Typ schreibt man nur beim Anlegen.', '`std::boolalpha` gibt `true`/`false` als Wort aus.'],
      begriffe: [
        { begriff: 'Variable', erklaerung: 'Benannter Speicherplatz für einen Wert.' },
        { begriff: 'Datentyp', erklaerung: 'Legt fest, welche Art von Wert eine Variable enthält.' },
        { begriff: 'Deklaration', erklaerung: 'Das Anlegen einer Variable mit Typ und Name.' },
        { begriff: 'Initialisierung', erklaerung: 'Das Setzen des Startwerts beim Anlegen.' },
        { begriff: 'std::string', erklaerung: 'Datentyp für Texte aus `<string>`.' },
      ],
      wiederholen: ['Für fünf Beispielwerte den passenden Datentyp nennen.'],
      bonus: 'Finde heraus, was `sizeof(int)`, `sizeof(double)` und `sizeof(bool)` ausgeben – das ist der Speicherplatz in Byte. Warum braucht ein `double` mehr Platz als ein `int`?',
      vorschau: 'In **C++ 3** rechnest du mit Variablen – und lernst eine typische C++-Falle kennen: Warum ergibt `7 / 2` nur `3`?',
    },
  },

  // ───────────────────────────────────────────────────────────── C++ 3
  {
    id: 'cp03', nr: 3, phase: 301, track: 'cpp', dauer: 35,
    titel: 'Rechnen und Typumwandlung',
    ziel: 'Du rechnest mit ganzen Zahlen und Kommazahlen, nutzt den Rest-Operator `%` und wandelst mit `static_cast<double>` um, damit Divisionen genau werden.',
    warum: 'Rechnungen stecken in fast jedem Programm: Preise, Punkte, Zeiten, Positionen in Spielen. Die Ganzzahldivision ist dabei eine der häufigsten Fehlerquellen in C++ – das Programm läuft, liefert aber stillschweigend ein falsches Ergebnis.',
    bezug: 'In C++ 2 hast du `int` und `double` kennengelernt. Jetzt siehst du, warum der Unterschied beim Rechnen so wichtig ist.',
    erklaerung: [
      {
        titel: 'Rechenoperatoren',
        text: '- `+`, `-`, `*`, `/` – wie gewohnt\n- `%` – der **Rest** einer ganzzahligen Division: `17 % 5` ist `2`\n- Kurzformen: `punkte += 10;` statt `punkte = punkte + 10;`, und `zaehler++;` erhöht um 1\n\nEs gilt Punkt vor Strich; Klammern ändern die Reihenfolge.',
      },
      {
        titel: 'Die Ganzzahl-Falle',
        text: 'Teilt man zwei **ganze** Zahlen, ist auch das Ergebnis ganz – der Rest wird **abgeschnitten**, nicht gerundet:\n\n- `7 / 2` ergibt `3`\n- `7.0 / 2` ergibt `3.5`\n\nSobald einer der beiden Werte ein `double` ist, wird genau gerechnet.',
        code: `int stuecke = 7;
int personen = 2;
std::cout << stuecke / personen << std::endl;    // 3
std::cout << stuecke % personen << std::endl;    // 1`,
        sprache: 'cpp',
        analogie: 'Die Ganzzahldivision ist wie das **Verteilen von ganzen Äpfeln**: 7 Äpfel für 2 Personen – jede bekommt 3, einer bleibt übrig (`% 2` = 1). Zerschnitten wird nichts.',
      },
      {
        titel: 'Umwandeln mit static_cast',
        text: 'Hast du zwei `int`-Variablen und willst trotzdem genau teilen, wandelst du einen Wert vorher um:\n\n`static_cast<double>(stuecke) / personen` ergibt `3.5`.\n\n`static_cast<typ>(wert)` heißt: „Behandle diesen Wert als diesen Typ."',
        achtung: '`static_cast<double>(stuecke / personen)` hilft **nicht**: Hier wird zuerst ganzzahlig geteilt (`3`) und erst danach umgewandelt (`3.0`). Die Klammer muss nur um den einen Wert.',
      },
    ],
    andersErklaert: 'Stell dir eine **Kasse** vor, die nur ganze Euro herausgeben kann. 7 € auf 2 Personen verteilt: Jede bekommt 3 €, 1 € bleibt in der Kasse. Die Kasse rechnet `7 / 2 = 3` und `7 % 2 = 1`.\n\nWillst du genau 3,50 € auszahlen, brauchst du eine Kasse mit Münzen – das ist `double`. `static_cast<double>` heißt: „Nimm für diese Rechnung die Kasse mit Münzen."',
    beispiele: [
      {
        titel: 'Zeit umrechnen',
        sprache: 'cpp',
        code: `#include <iostream>

int main() {
    int sekunden = 200;
    int minuten = sekunden / 60;
    int rest = sekunden % 60;
    std::cout << minuten << " min " << rest << " s" << std::endl;
    double genau = static_cast<double>(sekunden) / 60;
    std::cout << "Genau: " << genau << " min" << std::endl;
    return 0;
}`,
        zeilen: {
          5: 'Ganzzahldivision: 200 / 60 ergibt `3` – genau richtig für „volle Minuten".',
          6: 'Der Rest: 200 % 60 ergibt `20` Sekunden.',
          7: 'Ausgabe: `3 min 20 s`.',
          8: '`static_cast<double>` macht aus `sekunden` eine Kommazahl, deshalb wird genau geteilt: `3.33333`.',
        },
        variante: {
          titel: 'Variante: ohne static_cast',
          code: `#include <iostream>

int main() {
    int sekunden = 200;
    int minuten = sekunden / 60;
    int rest = sekunden % 60;
    std::cout << minuten << " min " << rest << " s" << std::endl;
    double genau = sekunden / 60;
    std::cout << "Genau: " << genau << " min" << std::endl;
    return 0;
}`,
          erklaerung: 'Obwohl `genau` ein `double` ist, steht dort `3`: Die Division `200 / 60` passiert **vorher** mit zwei `int`-Werten. Erst das fertige Ergebnis `3` wird in den `double` gelegt.',
        },
        fehler: [
          { titel: 'Durch null teilen', code: `#include <iostream>

int main() {
    int teiler = 0;
    std::cout << 10 / teiler << std::endl;
    return 0;
}`, erklaerung: 'Ganzzahlige Division durch 0 ist verboten – das Programm stürzt ab. Prüfe vorher, ob der Teiler 0 ist (das lernst du mit `if` in C++ 5).' },
          { titel: 'Komma statt Punkt', code: `#include <iostream>

int main() {
    double preis = 4,99;
    std::cout << preis << std::endl;
    return 0;
}`, erklaerung: 'C++ liest `4,99` nicht als Kommazahl. Je nach Stelle gibt es einen Fehler oder ein falsches Ergebnis. Kommazahlen immer mit **Punkt**: `4.99`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Pizza-Rechner',
      dateien: ['cpp'],
      text: 'Für einen Spieleabend gibt es `3` Pizzen mit je `8` Stücken für `5` Personen. Die drei Werte stehen schon im Startcode. Berechne und gib aus:\n\n```\nStücke gesamt: 24\nPro Person: 4\nÜbrig: 4\nGenau: 4.8\n```\n\n- **Pro Person**: Wie viele **ganze** Stücke bekommt jede Person?\n- **Übrig**: Wie viele Stücke bleiben dann übrig?\n- **Genau**: Wie viele Stücke wären es pro Person, wenn man sie exakt teilen könnte?\n\nAlle Ergebnisse sollen **berechnet** werden – ändert man die Werte oben, sollen auch die Ergebnisse stimmen.',
      anforderungen: [
        'Die Ergebnisse werden aus den drei Variablen berechnet, nicht fest ausgegeben.',
        '„Übrig" wird mit dem Rest-Operator `%` berechnet.',
        '„Genau" verwendet `static_cast<double>`.',
      ],
      erlaubt: ['`+`, `-`, `*`, `/`, `%`', '`static_cast<double>`', 'Weitere Variablen'],
      start: { cpp: `#include <iostream>

int main() {
    int pizzen = 3;
    int stueckeProPizza = 8;
    int personen = 5;

    // Berechne und gib die vier Zeilen aus

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: '%\\s*personen', label: 'Der Rest wird mit `% personen` berechnet' },
        { typ: 'cppSrc', muster: 'static_cast\\s*<\\s*double\\s*>', label: 'Verwendet `static_cast<double>`' },
        { typ: 'cppSrc', muster: '<<\\s*(24|4|4\\.8)\\s*(<<|;)', nicht: true, label: 'Ergebnisse werden berechnet, nicht als feste Zahl ausgegeben' },
        { typ: 'cppAusgabe', erwartet: '^Stücke gesamt: 24\\s*$', label: '`Stücke gesamt: 24`' },
        { typ: 'cppAusgabe', erwartet: '^Pro Person: 4\\s*$', label: '`Pro Person: 4`' },
        { typ: 'cppAusgabe', erwartet: '^Übrig: 4\\s*$', label: '`Übrig: 4`' },
        { typ: 'cppAusgabe', erwartet: '^Genau: 4\\.8\\s*$', label: '`Genau: 4.8`' },
      ],
      hilfen: [
        'Rechne zuerst die Gesamtzahl der Stücke aus und speichere sie in einer eigenen Variable. Alle anderen Ergebnisse lassen sich daraus berechnen. Überlege bei jeder Zeile: Brauche ich die ganzzahlige Division, den Rest oder die genaue Division?',
        '`int gesamt = pizzen * stueckeProPizza;`. Danach: `gesamt / personen` (ganze Stücke), `gesamt % personen` (Rest) und `static_cast<double>(gesamt) / personen` (genau).',
        { text: 'Skelett:', code: `int gesamt = ___ * ___;
std::cout << "Stücke gesamt: " << gesamt << std::endl;
std::cout << "Pro Person: " << gesamt ___ personen << std::endl;
std::cout << "Übrig: " << gesamt ___ personen << std::endl;
std::cout << "Genau: " << static_cast<double>(___) / personen << std::endl;` },
        { text: 'Ein vergleichbares Programm – **Kekse verteilen**:', code: `#include <iostream>

int main() {
    int dosen = 2;
    int keksProDose = 15;
    int kinder = 4;
    int alle = dosen * keksProDose;
    std::cout << "Kekse: " << alle << std::endl;
    std::cout << "Pro Kind: " << alle / kinder << std::endl;
    std::cout << "Rest: " << alle % kinder << std::endl;
    std::cout << "Genau: " << static_cast<double>(alle) / kinder << std::endl;
    return 0;
}`, erklaerung: 'Erst die Gesamtzahl, dann Ganzzahldivision für ganze Kekse, `%` für den Rest und `static_cast<double>` für das genaue Ergebnis (`7.5`).' },
      ],
      loesung: {
        cpp: `#include <iostream>

int main() {
    int pizzen = 3;
    int stueckeProPizza = 8;
    int personen = 5;

    int gesamt = pizzen * stueckeProPizza;
    std::cout << "Stücke gesamt: " << gesamt << std::endl;
    std::cout << "Pro Person: " << gesamt / personen << std::endl;
    std::cout << "Übrig: " << gesamt % personen << std::endl;
    std::cout << "Genau: " << static_cast<double>(gesamt) / personen << std::endl;
    return 0;
}`,
        erklaerung: '`gesamt / personen` teilt zwei `int`-Werte und schneidet ab: 24 / 5 = 4. Der Rest `24 % 5` ist 4. Für das genaue Ergebnis wird `gesamt` mit `static_cast<double>` zur Kommazahl, deshalb rechnet C++ 24.0 / 5 = 4.8. Weil alles aus den Variablen berechnet wird, stimmen die Ergebnisse auch bei anderen Werten.',
      },
    },
    zusatzaufgabe: {
      titel: 'Gerade oder ungerade?',
      text: 'Gib für die Zahlen 7, 10 und 13 jeweils den Rest bei Division durch 2 aus. Was fällt dir auf? (In C++ 5 baust du daraus eine Entscheidung.)',
      start: { cpp: `#include <iostream>

int main() {

    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was ergibt `17 / 5` in C++, wenn beide Werte `int` sind?', optionen: ['`3.4`', '`3`', '`4`', '`2`'], richtig: 1,
        erklaerung: 'Ganzzahldivision schneidet ab: 17 / 5 = 3 (Rest 2).' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was ergibt `17 % 5`?', optionen: ['`3`', '`2`', '`3.4`', '`0`'], richtig: 1,
        erklaerung: '5 passt dreimal in 17 (= 15), es bleibt der Rest 2.' },
      { typ: 'mc', frage: 'Welcher Ausdruck ergibt `3.5`, wenn `a = 7` und `b = 2` beide `int` sind?', optionen: ['`a / b`', '`static_cast<double>(a / b)`', '`static_cast<double>(a) / b`', '`a % b`'], richtig: 2,
        erklaerung: 'Nur wenn ein Wert **vor** der Division zum `double` wird, rechnet C++ genau. Bei der zweiten Option wird zuerst ganzzahlig geteilt.' },
      { typ: 'text', frage: 'Nenne ein Beispiel, bei dem die Ganzzahldivision genau das Richtige ist, und eines, bei dem sie zu einem Fehler führt.',
        muster: 'Richtig ist sie, wenn nur ganze Einheiten zählen: Wie viele volle Kartons à 6 Flaschen kann ich aus 20 Flaschen packen? 20 / 6 = 3 (und 20 % 6 = 2 Flaschen bleiben übrig). Zum Fehler führt sie zum Beispiel beim Durchschnitt von Noten: (2 + 3) / 2 ergibt 2 statt 2.5 – hier muss man vorher mit static_cast<double> umwandeln.' },
      { typ: 'code', art: 'Praxis', frage: 'Berechne den genauen Durchschnitt in die Variable `schnitt`, wenn `summe` und `anzahl` beide `int` sind.', sprache: 'cpp', pruefen: ['double\\s+schnitt\\s*=\\s*static_cast\\s*<\\s*double\\s*>\\s*\\(\\s*summe\\s*\\)\\s*/\\s*anzahl'], muster: 'double schnitt = static_cast<double>(summe) / anzahl;',
        erklaerung: 'summe wird vor der Division zur Kommazahl, dann rechnet C++ genau.', tipp: 'static_cast<double>(…) / …' },
    ],
    abschluss: {
      gelernt: ['`/` mit zwei `int`-Werten schneidet ab; `%` liefert den Rest.', 'Mit `static_cast<double>(x)` wird vor der Division umgewandelt.', 'Kurzformen: `+=`, `-=`, `++`.', 'Ganzzahlige Division durch 0 lässt das Programm abstürzen.'],
      begriffe: [
        { begriff: 'Ganzzahldivision', erklaerung: 'Division zweier ganzer Zahlen ohne Nachkommastellen.' },
        { begriff: 'Modulo (%)', erklaerung: 'Der Rest einer ganzzahligen Division.' },
        { begriff: 'static_cast', erklaerung: 'Wandelt einen Wert ausdrücklich in einen anderen Typ um.' },
        { begriff: 'Operator', erklaerung: 'Zeichen für eine Rechnung oder einen Vergleich, z. B. `+` oder `%`.' },
      ],
      wiederholen: ['Erklären, warum `double x = 7 / 2;` den Wert 3 enthält.'],
      bonus: 'Rechne eine Anzahl Sekunden (z. B. `100000`) in Tage, Stunden, Minuten und Sekunden um – nur mit `/` und `%`.',
      vorschau: 'In **C++ 4** wird dein Programm interaktiv: Mit `std::cin` liest es Eingaben ein und rechnet damit weiter.',
    },
  },

  // ───────────────────────────────────────────────────────────── C++ 4
  {
    id: 'cp04', nr: 4, phase: 301, track: 'cpp', dauer: 35,
    titel: 'Eingaben mit std::cin',
    ziel: 'Dein Programm liest Eingaben mit `std::cin` in Variablen ein und rechnet damit weiter. Du kennst den Unterschied zwischen einem Wort und einer ganzen Zeile.',
    warum: 'Programme werden erst richtig nützlich, wenn sie auf Eingaben reagieren: Spielzüge, Formulardaten, Befehle. Und weil Benutzer alles Mögliche eintippen, lernst du hier auch, wie `std::cin` Eingaben genau liest.',
    bezug: 'Bisher standen alle Werte fest im Code (C++ 2 und 3). Jetzt kommen sie von außen.',
    erklaerung: [
      {
        titel: 'Einlesen mit std::cin',
        text: '`std::cin` ist die Tastatureingabe. Mit `>>` liest du einen Wert in eine **vorher angelegte** Variable:\n\n```\nint alter = 0;\nstd::cin >> alter;\n```\n\nDer Typ der Variablen bestimmt, was gelesen wird: Bei `int` eine ganze Zahl, bei `double` eine Kommazahl, bei `std::string` ein Wort. Eine Umwandlung wie in Python ist nicht nötig.',
        analogie: '`std::cout <<` ist das Förderband **zum** Bildschirm, `std::cin >>` das Förderband **von** der Tastatur in deine Variable. Die Pfeile zeigen, in welche Richtung die Daten fließen.',
      },
      {
        titel: 'Aufforderung und Eingabe',
        text: 'Damit Benutzer wissen, was sie eingeben sollen, gibt man vorher eine Aufforderung aus – meist **ohne** `std::endl`, damit die Eingabe in derselben Zeile erscheint:\n\n```\nstd::cout << "Wie alt bist du? ";\nstd::cin >> alter;\n```\n\nIm Labor trägst du die Eingaben rechts unten ins Feld „Eingaben für cin" ein – eine Zeile pro Eingabe.',
      },
      {
        titel: 'Ein Wort oder eine ganze Zeile',
        text: '`std::cin >> text;` liest nur bis zum nächsten **Leerzeichen**. Bei der Eingabe `Ada Lovelace` landet nur `Ada` in der Variablen.\n\nFür eine ganze Zeile gibt es `std::getline(std::cin, text);`.',
        achtung: 'Kann `std::cin` die Eingabe nicht lesen – etwa `abc` für einen `int` –, bleibt die Variable unverändert, und alle weiteren Eingaben schlagen fehl. Deshalb Variablen immer mit Startwert anlegen. Wie man Eingaben prüft, lernst du später.',
      },
    ],
    andersErklaert: 'Stell dir einen **Kellner** vor: Er fragt „Was möchten Sie trinken?" (`std::cout`), wartet auf deine Antwort und schreibt sie auf seinen Block (`std::cin >> getraenk`). Erst danach geht er weiter.\n\nDer Block hat für jede Frage ein vorbereitetes Feld mit festem Typ – bei „Wie viele Personen?" eine Zahl. Sagst du „viele", kann er nichts eintragen.',
    beispiele: [
      {
        titel: 'Zwei Zahlen addieren',
        sprache: 'cpp',
        code: `#include <iostream>

int main() {
    int a = 0;
    int b = 0;
    std::cout << "Erste Zahl: ";
    std::cin >> a;
    std::cout << "Zweite Zahl: ";
    std::cin >> b;
    std::cout << a << " + " << b << " = " << a + b << std::endl;
    return 0;
}`,
        zeilen: {
          4: 'Die Variable wird **vor** dem Einlesen angelegt – mit Startwert 0.',
          6: 'Die Aufforderung ohne `std::endl`: Die Eingabe folgt in derselben Zeile.',
          7: '`std::cin >> a` wartet auf eine Eingabe und speichert sie als ganze Zahl in `a`.',
          10: 'Mit den eingelesenen Zahlen wird direkt gerechnet – keine Umwandlung nötig.',
        },
        variante: {
          titel: 'Variante: mit double',
          code: `#include <iostream>

int main() {
    double a = 0;
    double b = 0;
    std::cout << "Erste Zahl: ";
    std::cin >> a;
    std::cout << "Zweite Zahl: ";
    std::cin >> b;
    std::cout << a << " + " << b << " = " << a + b << std::endl;
    return 0;
}`,
          erklaerung: 'Mit `double` kann man auch `2.5` eingeben. Bei `int` würde `std::cin` an der Stelle des Punkts aufhören zu lesen.',
        },
        fehler: [
          { titel: 'Pfeile vertauscht', code: `#include <iostream>

int main() {
    int a = 0;
    std::cin << a;
    return 0;
}`, erklaerung: 'Bei `std::cin` zeigen die Pfeile **zur Variablen**: `std::cin >> a;`. Mit `<<` meldet der Compiler einen Fehler, weil man nichts in die Tastatur hineinschreiben kann.' },
          { titel: 'Variable nicht angelegt', code: `#include <iostream>

int main() {
    std::cin >> zahl;
    std::cout << zahl << std::endl;
    return 0;
}`, erklaerung: '`use of undeclared identifier \'zahl\'`: Vor dem Einlesen muss die Variable mit Typ angelegt werden, z. B. `int zahl = 0;`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Altersrechner',
      dateien: ['cpp'],
      stdin: 'Ada\n2010',
      text: 'Schreibe ein Programm, das nach dem **Namen** und dem **Geburtsjahr** fragt und dann ausgibt, wie alt die Person im Jahr **2030** wird.\n\nBeispiel mit den Eingaben `Ada` und `2010`:\n\n```\nWie heißt du? Ada\nIn welchem Jahr bist du geboren? 2010\nHallo Ada!\nIm Jahr 2030 wirst du 20 Jahre alt.\n```',
      anforderungen: [
        'Name und Geburtsjahr werden mit `std::cin` eingelesen.',
        'Das Geburtsjahr wird in einer `int`-Variablen gespeichert.',
        'Das Alter wird berechnet: `2030 - geburtsjahr`.',
        'Die beiden letzten Zeilen lauten genau wie im Beispiel.',
      ],
      erlaubt: ['`std::cin >>`, `std::cout <<`', '`int`, `std::string`', 'Rechenoperatoren'],
      start: { cpp: `#include <iostream>
#include <string>

int main() {
    // Frage nach Name und Geburtsjahr und gib das Alter im Jahr 2030 aus

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: '(std::)?cin\\s*>>', min: 2, label: 'Zwei Eingaben mit `std::cin >>`' },
        { typ: 'cppSrc', muster: '\\bint\\s+\\w+\\s*(=|;)', label: 'Das Geburtsjahr steht in einer `int`-Variablen' },
        { typ: 'cppAusgabe', eingabe: 'Ada\n2010', erwartet: '^Hallo Ada!\\s*$', label: 'Bei `Ada`: `Hallo Ada!`' },
        { typ: 'cppAusgabe', eingabe: 'Ada\n2010', erwartet: '^Im Jahr 2030 wirst du 20 Jahre alt\\.\\s*$', label: 'Bei 2010: `Im Jahr 2030 wirst du 20 Jahre alt.`' },
        { typ: 'cppAusgabe', eingabe: 'Ben\n1999', erwartet: '^Hallo Ben!\\s*$[\\s\\S]*^Im Jahr 2030 wirst du 31 Jahre alt\\.\\s*$', label: 'Zweiter Testlauf: `Ben` und `1999` ergeben 31 Jahre' },
      ],
      hilfen: [
        'Für jede Eingabe brauchst du drei Dinge: eine Variable mit passendem Typ, eine Aufforderung mit `std::cout` und das Einlesen mit `std::cin`. Danach rechnest du mit der Jahreszahl wie mit jeder anderen Zahl.',
        '`std::string name;` und `int jahr = 0;` anlegen. Einlesen mit `std::cin >> name;` bzw. `std::cin >> jahr;`. Das Alter ist `2030 - jahr`.',
        { text: 'Skelett:', code: `std::string name;
int jahr = 0;
std::cout << "Wie heißt du? ";
std::cin >> ___;
std::cout << "In welchem Jahr bist du geboren? ";
std::cin >> ___;
std::cout << "Hallo " << ___ << "!" << std::endl;
std::cout << "Im Jahr 2030 wirst du " << ___ << " Jahre alt." << std::endl;` },
        { text: 'Ein vergleichbares Programm – **Taschengeld-Rechner**:', code: `#include <iostream>
#include <string>

int main() {
    std::string name;
    int proWoche = 0;
    std::cout << "Name: ";
    std::cin >> name;
    std::cout << "Taschengeld pro Woche: ";
    std::cin >> proWoche;
    std::cout << "Hallo " << name << "!" << std::endl;
    std::cout << "In einem Jahr sind das " << proWoche * 52 << " Euro." << std::endl;
    return 0;
}`, erklaerung: 'Zwei Variablen, zwei Aufforderungen, zwei Eingaben. Mit der eingelesenen Zahl wird direkt gerechnet.' },
      ],
      loesung: {
        cpp: `#include <iostream>
#include <string>

int main() {
    std::string name;
    int geburtsjahr = 0;

    std::cout << "Wie heißt du? ";
    std::cin >> name;
    std::cout << "In welchem Jahr bist du geboren? ";
    std::cin >> geburtsjahr;

    int alter = 2030 - geburtsjahr;
    std::cout << "Hallo " << name << "!" << std::endl;
    std::cout << "Im Jahr 2030 wirst du " << alter << " Jahre alt." << std::endl;
    return 0;
}`,
        erklaerung: 'Beide Variablen werden vor dem Einlesen angelegt. Weil `geburtsjahr` ein `int` ist, liest `std::cin` direkt eine Zahl – damit lässt sich sofort rechnen. Die Aufforderungen enden ohne `std::endl`, damit die Eingabe in derselben Zeile steht.',
      },
    },
    zusatzaufgabe: {
      titel: 'Vor- und Nachname',
      text: 'Lies mit `std::getline(std::cin, name);` einen vollständigen Namen wie `Ada Lovelace` ein und gib `Willkommen, Ada Lovelace!` aus. Probiere zum Vergleich `std::cin >> name;` – was passiert?',
      start: { cpp: `#include <iostream>
#include <string>

int main() {

    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Welche Zeile liest eine Zahl in die Variable `punkte`?', optionen: ['`std::cout >> punkte;`', '`std::cin >> punkte;`', '`std::cin << punkte;`', '`punkte = std::cin;`'], richtig: 1,
        erklaerung: 'Bei der Eingabe zeigen die Pfeile von `std::cin` zur Variablen.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Der Benutzer gibt `Ada Lovelace` ein. Was steht danach in `name`?', code: `std::string name;
std::cin >> name;`, sprache: 'cpp', optionen: ['`Ada Lovelace`', '`Ada`', '`Lovelace`', 'Nichts'], richtig: 1,
        erklaerung: '`std::cin >>` liest nur bis zum ersten Leerzeichen. Für ganze Zeilen nutzt man `std::getline`.' },
      { typ: 'mc', frage: 'Warum endet die Eingabeaufforderung meist **ohne** `std::endl`?', optionen: ['Weil `std::endl` bei Eingaben verboten ist', 'Damit die Eingabe in derselben Zeile wie die Frage steht', 'Weil das Programm sonst schneller läuft', 'Weil `std::cin` sonst nichts liest'], richtig: 1,
        erklaerung: 'Das ist eine Frage der Darstellung: `Wie alt bist du? 17` sieht natürlicher aus als zwei getrennte Zeilen.' },
      { typ: 'text', frage: 'Warum braucht man in C++ keine Umwandlung wie `int(input())` in Python, wenn man eine Zahl einliest?',
        muster: 'Weil die Variable in C++ schon einen festen Typ hat. Ist sie ein int, liest std::cin automatisch eine ganze Zahl ein und wandelt die getippten Zeichen dabei um. In Python liefert input() dagegen immer Text, der erst umgewandelt werden muss.' },
      { typ: 'code', art: 'Praxis', frage: 'Lies eine Zahl in die bereits angelegte Variable `alter` ein.', sprache: 'cpp', pruefen: ['std::cin\\s*>>\\s*alter\\s*;'], muster: 'std::cin >> alter;',
        erklaerung: 'std::cin, dann >> in Richtung der Variablen, Semikolon.', tipp: 'std::cin >> variable;' },
    ],
    abschluss: {
      gelernt: ['`std::cin >> variable;` liest einen Wert passend zum Typ der Variablen.', 'Variablen vor dem Einlesen anlegen, am besten mit Startwert.', '`>>` liest nur ein Wort; `std::getline` liest eine ganze Zeile.', 'Aufforderungen ohne `std::endl` halten Frage und Antwort in einer Zeile.'],
      begriffe: [
        { begriff: 'std::cin', erklaerung: 'Die Tastatureingabe der Standardbibliothek.' },
        { begriff: 'Eingabeoperator >>', erklaerung: 'Liest einen Wert aus `std::cin` in eine Variable.' },
        { begriff: 'std::getline', erklaerung: 'Liest eine ganze Zeile inklusive Leerzeichen.' },
        { begriff: 'Eingabeaufforderung', erklaerung: 'Text, der dem Benutzer sagt, was er eingeben soll.' },
      ],
      wiederholen: ['Erklären, in welche Richtung die Pfeile bei `std::cout` und `std::cin` zeigen – und warum.'],
      bonus: 'Erweitere den Altersrechner: Frage zusätzlich nach einem Zieljahr, statt 2030 fest einzubauen. Was passiert, wenn das Zieljahr vor dem Geburtsjahr liegt?',
      vorschau: 'In **C++ 5** trifft dein Programm Entscheidungen: Mit `if`, `else if` und `else` reagiert es unterschiedlich auf Eingaben.',
    },
  },

  // ───────────────────────────────────────────────────────────── C++ 5
  {
    id: 'cp05', nr: 5, phase: 301, track: 'cpp', dauer: 40,
    titel: 'Entscheidungen mit if und else',
    ziel: 'Dein Programm trifft mit `if`, `else if` und `else` Entscheidungen. Du setzt geschweifte Klammern richtig und erkennst die Falle `=` statt `==`.',
    warum: 'Ohne Entscheidungen macht ein Programm immer dasselbe. Mit `if` reagiert es: Ist das Passwort richtig? Hat der Spieler noch Leben? Ist genug Geld auf dem Konto? Fast jede Programmlogik besteht aus solchen Abzweigungen.',
    bezug: 'Mit `std::cin` aus C++ 4 kommen Werte von außen. Jetzt reagiert dein Programm unterschiedlich darauf.',
    erklaerung: [
      {
        titel: 'Vergleiche',
        text: '- `==` gleich, `!=` ungleich\n- `<`, `>`, `<=`, `>=`\n\nEin Vergleich ergibt `true` oder `false` – einen `bool`.',
        achtung: '`=` **weist zu**, `==` **vergleicht**. `if (punkte = 100)` setzt `punkte` auf 100 und ist dann immer wahr. Der Compiler warnt davor – nimm Warnungen ernst!',
      },
      {
        titel: 'if, else if, else',
        text: 'Die Bedingung steht in **runden** Klammern, der Block in **geschweiften**:',
        code: `if (temperatur >= 30) {
    std::cout << "Hitze!" << std::endl;
} else if (temperatur >= 15) {
    std::cout << "Angenehm." << std::endl;
} else {
    std::cout << "Jacke an!" << std::endl;
}`,
        sprache: 'cpp',
        analogie: 'Eine `if`-Kette ist wie eine **Weiche bei der Eisenbahn**: Der Zug prüft die Weichen von oben nach unten und nimmt das **erste** passende Gleis. Passt keins, fährt er aufs `else`-Gleis.',
      },
      {
        titel: 'Die Reihenfolge zählt',
        text: 'C++ prüft die Bedingungen von oben nach unten und führt **nur den ersten** passenden Block aus. Deshalb kommt bei Stufen die strengste Bedingung zuerst: erst `>= 90`, dann `>= 75`, dann `>= 50`.\n\nGeschweifte Klammern sind bei einer einzigen Anweisung zwar optional, aber setze sie **immer** – sonst gehört die zweite Zeile nicht mehr zum `if`, obwohl sie eingerückt ist.',
      },
    ],
    andersErklaert: 'Stell dir einen **Türsteher mit einer Liste von Regeln** vor:\n\n1. „Mit VIP-Karte: Lounge."\n2. „Sonst, mit Ticket: Saal."\n3. „Sonst: Kasse."\n\nEr geht die Regeln **von oben** durch und schickt dich zur **ersten**, die passt. Wer eine VIP-Karte **und** ein Ticket hat, kommt in die Lounge – Regel 2 wird gar nicht mehr gelesen.\n\nDarum muss bei Noten die beste Stufe oben stehen: Wer 95 Punkte hat, erfüllt auch `>= 50` – aber soll ja „sehr gut" bekommen.',
    beispiele: [
      {
        titel: 'Zugang mit PIN',
        sprache: 'cpp',
        labor: { cpp: `#include <iostream>

int main() {
    int pin = 0;
    std::cout << "PIN: ";
    std::cin >> pin;
    if (pin == 1234) {
        std::cout << "Zugang erlaubt." << std::endl;
    } else {
        std::cout << "Falsche PIN." << std::endl;
    }
    return 0;
}` },
        code: `#include <iostream>

int main() {
    int pin = 0;
    std::cout << "PIN: ";
    std::cin >> pin;
    if (pin == 1234) {
        std::cout << "Zugang erlaubt." << std::endl;
    } else {
        std::cout << "Falsche PIN." << std::endl;
    }
    return 0;
}`,
        zeilen: {
          7: 'Die Bedingung in runden Klammern: Ist die eingegebene PIN **gleich** 1234? Zwei Gleichheitszeichen!',
          8: 'Dieser Block läuft nur, wenn die Bedingung wahr ist.',
          9: '`else` fängt alle anderen Fälle auf.',
        },
        variante: {
          titel: 'Variante: = statt ==',
          code: `#include <iostream>

int main() {
    int pin = 0;
    std::cout << "PIN: ";
    std::cin >> pin;
    if (pin = 1234) {
        std::cout << "Zugang erlaubt." << std::endl;
    } else {
        std::cout << "Falsche PIN." << std::endl;
    }
    return 0;
}`,
          erklaerung: 'Mit `=` wird `pin` auf 1234 **gesetzt**. Das Ergebnis ist nicht 0 und gilt daher als wahr – jede PIN wird akzeptiert! Der Compiler zeigt eine Warnung an; das Programm läuft trotzdem. Probiere es im Labor aus.',
        },
        fehler: [
          { titel: 'Semikolon nach der Bedingung', still: true, code: `#include <iostream>

int main() {
    int pin = 1;
    if (pin == 1234); {
        std::cout << "Zugang erlaubt." << std::endl;
    }
    return 0;
}`, erklaerung: 'Das `;` direkt nach der Klammer beendet das `if` mit einer leeren Anweisung. Der Block danach läuft **immer**. Hinter die Bedingung gehört kein Semikolon.' },
          { titel: 'Fehlende geschweifte Klammern', still: true, code: `#include <iostream>

int main() {
    int pin = 1;
    if (pin == 1234)
        std::cout << "Zugang erlaubt." << std::endl;
        std::cout << "Tresor geöffnet!" << std::endl;
    return 0;
}`, erklaerung: 'Ohne `{ }` gehört nur die **erste** Zeile zum `if`. „Tresor geöffnet!" erscheint immer – die Einrückung täuscht. Darum: immer geschweifte Klammern.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Notenrechner',
      dateien: ['cpp'],
      stdin: '82',
      text: 'Schreibe ein Programm, das eine Punktzahl (0–100) einliest und die passende Bewertung ausgibt:\n\n- ab 90 Punkten: `sehr gut`\n- ab 75 Punkten: `gut`\n- ab 50 Punkten: `bestanden`\n- darunter: `nicht bestanden`\n\nAchte besonders auf die **Grenzwerte** 90, 75 und 50 – genau die prüft die App.',
      anforderungen: [
        'Die Punktzahl wird mit `std::cin` in einen `int` eingelesen.',
        'Eine Kette aus `if`, `else if` und `else`.',
        'Die Ausgabe ist genau einer der vier Texte.',
        'Die Grenzwerte zählen zur besseren Note: 90 ist `sehr gut`, 75 ist `gut`, 50 ist `bestanden`.',
      ],
      erlaubt: ['`std::cin`, `int`', '`if`, `else if`, `else`', 'Vergleichsoperatoren'],
      start: { cpp: `#include <iostream>

int main() {
    int punkte = 0;
    std::cout << "Punkte: ";
    std::cin >> punkte;

    // Gib die passende Bewertung aus

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: '\\belse\\s+if\\s*\\(', label: 'Verwendet `else if`' },
        { typ: 'cppSrc', muster: '\\belse\\s*\\{', label: 'Verwendet `else` für den letzten Fall' },
        { typ: 'cppAusgabe', eingabe: '95', erwartet: '^sehr gut\\s*$', label: '95 → `sehr gut`' },
        { typ: 'cppAusgabe', eingabe: '90', erwartet: '^sehr gut\\s*$', label: 'Grenzwert 90 → `sehr gut`' },
        { typ: 'cppAusgabe', eingabe: '89', erwartet: '^gut\\s*$', label: '89 → `gut`' },
        { typ: 'cppAusgabe', eingabe: '75', erwartet: '^gut\\s*$', label: 'Grenzwert 75 → `gut`' },
        { typ: 'cppAusgabe', eingabe: '74', erwartet: '^bestanden\\s*$', label: '74 → `bestanden`' },
        { typ: 'cppAusgabe', eingabe: '50', erwartet: '^bestanden\\s*$', label: 'Grenzwert 50 → `bestanden`' },
        { typ: 'cppAusgabe', eingabe: '49', erwartet: '^nicht bestanden\\s*$', label: '49 → `nicht bestanden`' },
        { typ: 'cppAusgabe', eingabe: '95', erwartet: '^(gut|bestanden|nicht bestanden)\\s*$', nicht: true, label: 'Bei 95 erscheint **nur** `sehr gut` (keine zweite Bewertung)' },
      ],
      hilfen: [
        'Du brauchst vier Fälle, aber nur drei Bedingungen – der letzte Fall ist „alles andere". In welcher Reihenfolge musst du prüfen, damit 95 Punkte nicht als „bestanden" enden?',
        'Beginne mit der strengsten Bedingung: `if (punkte >= 90)`, dann `else if (punkte >= 75)`, dann `else if (punkte >= 50)`, zuletzt `else`. `>=` schließt den Grenzwert ein.',
        { text: 'Skelett:', code: `if (punkte >= ___) {
    std::cout << "sehr gut" << std::endl;
} else if (punkte >= ___) {
    std::cout << "gut" << std::endl;
} else if (___) {
    std::cout << "bestanden" << std::endl;
} ___ {
    std::cout << "nicht bestanden" << std::endl;
}` },
        { text: 'Ein vergleichbares Programm – **Ticketpreise**:', code: `#include <iostream>

int main() {
    int alter = 0;
    std::cout << "Alter: ";
    std::cin >> alter;
    if (alter >= 65) {
        std::cout << "Seniorenticket" << std::endl;
    } else if (alter >= 18) {
        std::cout << "Normalticket" << std::endl;
    } else if (alter >= 6) {
        std::cout << "Kinderticket" << std::endl;
    } else {
        std::cout << "frei" << std::endl;
    }
    return 0;
}`, erklaerung: 'Die Stufen werden von der höchsten zur niedrigsten geprüft. Weil nur der erste passende Block läuft, bekommt eine 70-Jährige das Seniorenticket – obwohl sie auch `>= 18` erfüllt.' },
      ],
      loesung: {
        cpp: `#include <iostream>

int main() {
    int punkte = 0;
    std::cout << "Punkte: ";
    std::cin >> punkte;

    if (punkte >= 90) {
        std::cout << "sehr gut" << std::endl;
    } else if (punkte >= 75) {
        std::cout << "gut" << std::endl;
    } else if (punkte >= 50) {
        std::cout << "bestanden" << std::endl;
    } else {
        std::cout << "nicht bestanden" << std::endl;
    }
    return 0;
}`,
        erklaerung: 'Die Kette prüft von der höchsten Stufe abwärts und führt nur den ersten passenden Block aus. Deshalb muss bei `else if (punkte >= 75)` nicht zusätzlich `punkte < 90` stehen – das ist dort schon sicher. `>=` sorgt dafür, dass die Grenzwerte zur besseren Note zählen.',
      },
    },
    zusatzaufgabe: {
      titel: 'Gerade oder ungerade?',
      text: 'Lies eine Zahl ein und gib `gerade` oder `ungerade` aus. Tipp: Der Rest-Operator `%` aus C++ 3 hilft.',
      start: { cpp: `#include <iostream>

int main() {
    int zahl = 0;
    std::cin >> zahl;

    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programmstück aus?', code: `int x = 7;
if (x > 5) {
    std::cout << "A" << std::endl;
} else if (x > 3) {
    std::cout << "B" << std::endl;
} else {
    std::cout << "C" << std::endl;
}`, sprache: 'cpp', optionen: ['`A`', '`A` und `B`', '`B`', '`C`'], richtig: 0,
        erklaerung: 'Nur der erste passende Block läuft. 7 > 5 ist wahr, also `A` – die weiteren Bedingungen werden gar nicht geprüft.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum wird hier **jede** Eingabe als richtig erkannt?', code: `if (antwort = 42) {
    std::cout << "Richtig!" << std::endl;
}`, sprache: 'cpp', optionen: ['Weil 42 immer richtig ist', 'Weil `=` zuweist statt zu vergleichen', 'Weil die geschweiften Klammern fehlen', 'Weil `antwort` ein Text ist'], richtig: 1,
        erklaerung: '`antwort = 42` setzt den Wert auf 42; das Ergebnis ist nicht 0 und gilt daher als wahr. Vergleichen: `==`.' },
      { typ: 'mc', frage: 'Welche Bedingung ist wahr, wenn `punkte` genau 50 ist?', optionen: ['`punkte > 50`', '`punkte >= 50`', '`punkte < 50`', '`punkte != 50`'], richtig: 1,
        erklaerung: '`>=` schließt den Grenzwert ein.' },
      { typ: 'text', frage: 'Warum sollte man auch bei nur einer Anweisung geschweifte Klammern um den `if`-Block setzen?',
        muster: 'Ohne Klammern gehört nur die erste Anweisung zum if. Fügt man später eine zweite Zeile hinzu und rückt sie ein, sieht sie so aus, als gehöre sie dazu – läuft aber immer. Solche Fehler sind schwer zu finden. Mit geschweiften Klammern ist eindeutig, welche Zeilen zum Block gehören.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe ein `if`, das `Frost` ausgibt, wenn `temperatur` kleiner als 0 ist.', sprache: 'cpp', pruefen: ['if\\s*\\(\\s*temperatur\\s*<\\s*0\\s*\\)\\s*\\{', 'std::cout\\s*<<\\s*"Frost"', '\\}'], muster: 'if (temperatur < 0) { std::cout << "Frost" << std::endl; }',
        erklaerung: 'Bedingung in runden Klammern, Block in geschweiften.', tipp: 'if (bedingung) { … }' },
    ],
    abschluss: {
      gelernt: ['Vergleiche mit `==`, `!=`, `<`, `>`, `<=`, `>=` ergeben `true` oder `false`.', '`if`, `else if`, `else`: Nur der erste passende Block läuft.', 'Bei Stufen die strengste Bedingung zuerst prüfen.', 'Immer geschweifte Klammern; kein `;` hinter der Bedingung; `==` statt `=`.'],
      begriffe: [
        { begriff: 'Bedingung', erklaerung: 'Ausdruck, der wahr oder falsch ist.' },
        { begriff: 'Verzweigung', erklaerung: 'Stelle, an der das Programm je nach Bedingung unterschiedlich weiterläuft.' },
        { begriff: 'Block', erklaerung: 'Anweisungen in geschweiften Klammern.' },
        { begriff: 'Grenzwert', erklaerung: 'Der Wert genau an einer Stufengrenze, z. B. 50.' },
        { begriff: 'Compiler-Warnung', erklaerung: 'Hinweis auf verdächtigen Code, der trotzdem übersetzt wird.' },
      ],
      wiederholen: ['Erklären, warum bei 95 Punkten nicht auch „gut" und „bestanden" erscheinen.'],
      bonus: 'Ergänze den Notenrechner um eine Prüfung: Liegt die Eingabe unter 0 oder über 100, soll `ungültige Punktzahl` erscheinen. Wo in der Kette muss diese Prüfung stehen?',
      vorschau: 'In **C++ 6** verknüpfst du Bedingungen mit `&&` und `||` und lernst `switch` kennen.',
    },
  },
]);
