/* Lernbereich C++ – Lektionen 6 bis 10 (ausgearbeitet)
   Logische Operatoren und switch, while, for, eigene Funktionen, Parameter und Referenzen.
   C++-Code steht in Vorlagen-Strings ohne Backslashes – Zeilenumbrüche daher mit std::endl. */
CA.daten.lektionen([
  // ───────────────────────────────────────────────────────────── C++ 6
  {
    id: 'cp06', nr: 6, phase: 301, track: 'cpp', dauer: 40,
    titel: 'Logische Operatoren und switch',
    ziel: 'Du verknüpfst Bedingungen mit `&&`, `||` und `!`, setzt Klammern richtig und wählst mit `switch` zwischen festen Fällen – ohne das `break` zu vergessen.',
    warum: 'Echte Regeln haben fast immer mehrere Bedingungen: „Rabatt für Kinder **oder** Senioren", „Zugang nur mit Ausweis **und** Ticket". Und für Menüs oder Wochentage, bei denen eine Zahl einen von vielen festen Fällen auswählt, ist `switch` übersichtlicher als eine lange `if`-Kette.',
    bezug: 'In C++ 5 hattest du eine Bedingung pro `if`. Jetzt verbindest du mehrere – und lernst mit `switch` eine zweite Art, Entscheidungen zu treffen.',
    erklaerung: [
      {
        titel: '&&, || und !',
        text: '- `a && b` – **und**: beide Bedingungen müssen wahr sein\n- `a || b` – **oder**: mindestens eine muss wahr sein\n- `!a` – **nicht**: kehrt die Bedingung um',
        code: `if (alter >= 13 && alter <= 19) {
    std::cout << "Teenager" << std::endl;
}
if (tag == 6 || tag == 7) {
    std::cout << "Wochenende" << std::endl;
}`,
        sprache: 'cpp',
        achtung: '`&&` bindet stärker als `||` – wie Punkt vor Strich. Sobald du beide mischst, setze Klammern: `(a || b) && c`.',
      },
      {
        titel: 'switch',
        text: '`switch` vergleicht **einen** ganzzahligen Wert mit mehreren festen Fällen:',
        code: `switch (tag) {
    case 1:
        std::cout << "Montag" << std::endl;
        break;
    case 2:
        std::cout << "Dienstag" << std::endl;
        break;
    default:
        std::cout << "unbekannt" << std::endl;
}`,
        sprache: 'cpp',
        analogie: '`switch` ist wie ein **Getränkeautomat**: Du drückst eine Nummer, und genau das passende Fach öffnet sich. `default` ist die Anzeige „ungültige Auswahl".',
      },
      {
        titel: 'break nicht vergessen',
        text: 'Ohne `break` läuft das Programm einfach in den **nächsten** `case` weiter („fall through"). Bei Tag 1 würde dann „Montag" **und** „Dienstag" ausgegeben. Jeder Fall endet deshalb mit `break;`.\n\n`switch` funktioniert nur mit ganzen Zahlen und Zeichen (`int`, `char`), nicht mit Texten oder Kommazahlen.',
      },
    ],
    andersErklaert: 'Stell dir einen **Kinokassierer** vor. Seine Regeln:\n\n- „Kinder **und** Rentner zahlen weniger" – Moment: Niemand ist gleichzeitig Kind und Rentner! Gemeint ist „Kinder **oder** Rentner" (`||`).\n- „Am Dienstag **und** mit Kundenkarte gibt es zusätzlich Rabatt" – hier müssen wirklich beide Dinge zutreffen (`&&`).\n\nUnd für den Wochentag hat er eine **Tafel mit sieben Fächern**: Er schaut nur ins passende Fach (`case`) und hört dann auf zu suchen (`break`).',
    beispiele: [
      {
        titel: 'Freier Eintritt?',
        sprache: 'cpp',
        labor: { cpp: `#include <iostream>

int main() {
    int alter = 0;
    bool mitglied = false;
    std::cout << "Alter: ";
    std::cin >> alter;
    std::cout << "Mitglied (1 = ja, 0 = nein): ";
    std::cin >> mitglied;
    if (alter < 6 || (mitglied && alter >= 65)) {
        std::cout << "Eintritt frei" << std::endl;
    } else {
        std::cout << "Bitte zahlen" << std::endl;
    }
    return 0;
}` },
        code: `#include <iostream>

int main() {
    int alter = 0;
    bool mitglied = false;
    std::cout << "Alter: ";
    std::cin >> alter;
    std::cout << "Mitglied (1 = ja, 0 = nein): ";
    std::cin >> mitglied;
    if (alter < 6 || (mitglied && alter >= 65)) {
        std::cout << "Eintritt frei" << std::endl;
    } else {
        std::cout << "Bitte zahlen" << std::endl;
    }
    return 0;
}`,
        zeilen: {
          9: '`std::cin` liest einen `bool` als `1` oder `0` ein.',
          10: 'Frei für kleine Kinder **oder** für Mitglieder ab 65. Die Klammer macht klar, dass `mitglied` und `alter >= 65` zusammengehören.',
          12: '`else` fängt alle anderen Fälle auf.',
        },
        variante: {
          titel: 'Variante: && statt ||',
          code: `#include <iostream>

int main() {
    int alter = 0;
    bool mitglied = false;
    std::cout << "Alter: ";
    std::cin >> alter;
    std::cout << "Mitglied (1 = ja, 0 = nein): ";
    std::cin >> mitglied;
    if (alter < 6 && (mitglied && alter >= 65)) {
        std::cout << "Eintritt frei" << std::endl;
    } else {
        std::cout << "Bitte zahlen" << std::endl;
    }
    return 0;
}`,
          erklaerung: 'Jetzt müsste jemand gleichzeitig unter 6 **und** mindestens 65 sein – das ist unmöglich. Niemand kommt mehr frei hinein. Der Compiler meldet nichts, denn die Bedingung ist formal korrekt.',
        },
        fehler: [
          { titel: 'break vergessen', still: true, code: `#include <iostream>

int main() {
    int wahl = 1;
    switch (wahl) {
        case 1:
            std::cout << "Neues Spiel" << std::endl;
        case 2:
            std::cout << "Spiel laden" << std::endl;
            break;
    }
    return 0;
}`, erklaerung: 'Bei `wahl = 1` erscheint „Neues Spiel" **und** „Spiel laden": Ohne `break` läuft das Programm in den nächsten Fall weiter. Clang warnt hier mit `-Wimplicit-fallthrough` nur auf Wunsch – darum selbst aufpassen.' },
          { titel: 'switch mit Text', code: `#include <iostream>
#include <string>

int main() {
    std::string farbe = "rot";
    switch (farbe) {
        case "rot":
            std::cout << "Stopp" << std::endl;
            break;
    }
    return 0;
}`, erklaerung: '`switch` funktioniert nur mit ganzen Zahlen und Zeichen. Für Texte braucht man eine `if`-`else if`-Kette mit `==`. Der Compiler meldet einen Fehler.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Kinokassen-Rechner',
      dateien: ['cpp'],
      stdin: '15\n2',
      text: 'Schreibe ein Programm, das das **Alter** und den **Wochentag** (1 = Montag … 7 = Sonntag) einliest.\n\n1. Gib mit `switch` den Namen des Tages aus: `Tag: Dienstag`. Bei einer Zahl außerhalb von 1–7: `Tag: unbekannt`.\n2. Berechne den Preis:\n- unter 6 Jahren: `0` Euro\n- unter 18 **oder** ab 65: `6` Euro\n- alle anderen: `10` Euro\n- Am **Dienstag** (Kinotag) gibt es auf jeden Preis über 0 noch `2` Euro Rabatt.\n\nAusgabe zum Schluss: `Preis: 4 Euro`',
      anforderungen: [
        'Der Tagesname wird mit `switch`, `case` und `break` bestimmt; `default` für ungültige Tage.',
        'Die Preisregel nutzt `||` (Jugendliche oder Senioren).',
        'Der Dienstagsrabatt nutzt `&&` (Dienstag und Preis über 0).',
      ],
      erlaubt: ['`&&`, `||`, `!`', '`if`, `else if`, `else`', '`switch`, `case`, `break`, `default`'],
      start: { cpp: `#include <iostream>

int main() {
    int alter = 0;
    int tag = 0;
    std::cout << "Alter: ";
    std::cin >> alter;
    std::cout << "Tag (1-7): ";
    std::cin >> tag;

    // 1. Tagesname mit switch ausgeben

    // 2. Preis berechnen und ausgeben

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: '\\bswitch\\s*\\(\\s*tag\\s*\\)', label: 'Verwendet `switch (tag)`' },
        { typ: 'cppSrc', muster: '\\bbreak\\s*;', min: 6, label: 'Jeder Fall endet mit `break`' },
        { typ: 'cppSrc', muster: '\\bdefault\\s*:', label: '`default` für ungültige Tage' },
        { typ: 'cppSrc', muster: '\\|\\|', label: 'Verwendet `||`' },
        { typ: 'cppSrc', muster: '&&', label: 'Verwendet `&&`' },
        { typ: 'cppAusgabe', eingabe: '15\n2', erwartet: '^Tag: Dienstag\\s*$[\\s\\S]*^Preis: 4 Euro\\s*$', label: '15 Jahre, Dienstag → `Tag: Dienstag`, `Preis: 4 Euro`' },
        { typ: 'cppAusgabe', eingabe: '30\n5', erwartet: '^Tag: Freitag\\s*$[\\s\\S]*^Preis: 10 Euro\\s*$', label: '30 Jahre, Freitag → 10 Euro' },
        { typ: 'cppAusgabe', eingabe: '70\n2', erwartet: '^Preis: 4 Euro\\s*$', label: '70 Jahre, Dienstag → 4 Euro' },
        { typ: 'cppAusgabe', eingabe: '65\n7', erwartet: '^Tag: Sonntag\\s*$[\\s\\S]*^Preis: 6 Euro\\s*$', label: 'Grenzwert 65, Sonntag → 6 Euro' },
        { typ: 'cppAusgabe', eingabe: '18\n1', erwartet: '^Tag: Montag\\s*$[\\s\\S]*^Preis: 10 Euro\\s*$', label: 'Grenzwert 18, Montag → 10 Euro' },
        { typ: 'cppAusgabe', eingabe: '4\n2', erwartet: '^Preis: 0 Euro\\s*$', label: '4 Jahre am Dienstag → 0 Euro (kein negativer Preis)' },
        { typ: 'cppAusgabe', eingabe: '30\n9', erwartet: '^Tag: unbekannt\\s*$', label: 'Tag 9 → `Tag: unbekannt`' },
        { typ: 'cppAusgabe', eingabe: '30\n1', erwartet: '^Tag: (Dienstag|Mittwoch)\\s*$', nicht: true, label: 'Bei Montag erscheint kein zweiter Tagesname (break!)' },
      ],
      hilfen: [
        'Zwei getrennte Teile: Der `switch` kümmert sich nur um den Namen des Tages. Danach berechnest du den Preis in einer Variablen – erst den Grundpreis mit einer `if`-Kette, dann eventuell den Rabatt abziehen.',
        'Grundpreis: `if (alter < 6) preis = 0; else if (alter < 18 || alter >= 65) preis = 6; else preis = 10;`. Rabatt: `if (tag == 2 && preis > 0) preis -= 2;`. Im `switch` endet jeder `case` mit `break;`.',
        { text: 'Skelett:', code: `switch (tag) {
    case 1:
        std::cout << "Tag: Montag" << std::endl;
        break;
    // … case 2 bis case 7 …
    default:
        std::cout << "Tag: ___" << std::endl;
}

int preis = 10;
if (alter < 6) {
    preis = 0;
} else if (alter < 18 ___ alter >= 65) {
    preis = 6;
}
if (tag == 2 ___ preis > 0) {
    preis = preis - 2;
}
std::cout << "Preis: " << preis << " Euro" << std::endl;` },
        { text: 'Ein vergleichbares Programm – **Schwimmbad**:', code: `#include <iostream>

int main() {
    int alter = 0;
    int stunde = 0;
    std::cin >> alter;
    std::cin >> stunde;
    switch (stunde) {
        case 8:
            std::cout << "Frühschwimmen" << std::endl;
            break;
        case 20:
            std::cout << "Abendschwimmen" << std::endl;
            break;
        default:
            std::cout << "Normalbetrieb" << std::endl;
    }
    int preis = 5;
    if (alter < 12 || alter >= 70) {
        preis = 3;
    }
    if (stunde == 8 && preis > 3) {
        preis = preis - 1;
    }
    std::cout << "Preis: " << preis << std::endl;
    return 0;
}`, erklaerung: 'Der `switch` wählt einen Text nach einer Zahl, jeder Fall endet mit `break`. Für den Preis: `||` für „Kinder oder Senioren", `&&` für „Frühschwimmen und noch nicht ermäßigt".' },
      ],
      loesung: {
        cpp: `#include <iostream>

int main() {
    int alter = 0;
    int tag = 0;
    std::cout << "Alter: ";
    std::cin >> alter;
    std::cout << "Tag (1-7): ";
    std::cin >> tag;

    switch (tag) {
        case 1:
            std::cout << "Tag: Montag" << std::endl;
            break;
        case 2:
            std::cout << "Tag: Dienstag" << std::endl;
            break;
        case 3:
            std::cout << "Tag: Mittwoch" << std::endl;
            break;
        case 4:
            std::cout << "Tag: Donnerstag" << std::endl;
            break;
        case 5:
            std::cout << "Tag: Freitag" << std::endl;
            break;
        case 6:
            std::cout << "Tag: Samstag" << std::endl;
            break;
        case 7:
            std::cout << "Tag: Sonntag" << std::endl;
            break;
        default:
            std::cout << "Tag: unbekannt" << std::endl;
    }

    int preis = 10;
    if (alter < 6) {
        preis = 0;
    } else if (alter < 18 || alter >= 65) {
        preis = 6;
    }
    if (tag == 2 && preis > 0) {
        preis = preis - 2;
    }
    std::cout << "Preis: " << preis << " Euro" << std::endl;
    return 0;
}`,
        erklaerung: 'Der `switch` wählt anhand von `tag` genau einen Fall; `break` verhindert, dass weitere Fälle mitlaufen, `default` fängt ungültige Zahlen ab. Beim Preis prüft die Kette zuerst die kleinen Kinder, dann mit `||` Jugendliche **oder** Senioren. Der Rabatt verlangt mit `&&` beides: Dienstag **und** ein Preis über 0 – so wird aus 0 Euro nie −2 Euro.',
      },
    },
    zusatzaufgabe: {
      titel: 'Schaltjahr',
      text: 'Lies eine Jahreszahl ein und gib `Schaltjahr` oder `kein Schaltjahr` aus. Regel: durch 4 teilbar, aber nicht durch 100 – außer durch 400. Teste 2024, 1900 und 2000.',
      start: { cpp: `#include <iostream>

int main() {
    int jahr = 0;
    std::cin >> jahr;

    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Ist `(alter >= 13 && alter <= 19)` für `alter = 20` wahr?', optionen: ['Ja', 'Nein', 'Nur in C++20', 'Das lässt sich nicht übersetzen'], richtig: 1,
        erklaerung: 'Die zweite Bedingung `20 <= 19` ist falsch – bei `&&` reicht das, damit alles falsch ist.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieser Code bei `wahl = 1` aus?', code: `switch (wahl) {
    case 1: std::cout << "A";
    case 2: std::cout << "B"; break;
    case 3: std::cout << "C";
}`, sprache: 'cpp', optionen: ['`A`', '`AB`', '`ABC`', 'Nichts'], richtig: 1,
        erklaerung: 'Nach `case 1` fehlt `break`, deshalb läuft das Programm in `case 2` weiter und stoppt erst beim `break`.' },
      { typ: 'mc', frage: 'Mit welchen Werten funktioniert `switch`?', optionen: ['Nur mit Texten', 'Mit ganzen Zahlen und Zeichen', 'Mit allen Datentypen', 'Nur mit `bool`'], richtig: 1,
        erklaerung: '`switch` braucht ganzzahlige Werte wie `int` oder `char`. Texte und Kommazahlen gehen nicht.' },
      { typ: 'text', frage: 'Wann würdest du `switch` statt einer `if`-Kette verwenden – und wann nicht?',
        muster: 'switch passt, wenn ein einzelner ganzzahliger Wert mit vielen festen Werten verglichen wird, zum Beispiel ein Menüpunkt oder ein Wochentag. Das ist übersichtlicher als viele else if mit ==. Für Bereiche wie „alter >= 65", für Texte, für Kommazahlen oder für kombinierte Bedingungen mit && und || braucht man dagegen eine if-Kette.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe ein `if`, das `Erwachsen` ausgibt, wenn `alter` mindestens 18 **und** kleiner als 65 ist.', sprache: 'cpp', pruefen: ['if\\s*\\(\\s*alter\\s*>=\\s*18\\s*&&\\s*alter\\s*<\\s*65\\s*\\)', 'std::cout\\s*<<\\s*"Erwachsen"'], muster: 'if (alter >= 18 && alter < 65) { std::cout << "Erwachsen" << std::endl; }',
        erklaerung: 'Beide Bedingungen werden mit && verbunden und stehen gemeinsam in den runden Klammern.', tipp: 'if (a && b) { … }' },
    ],
    abschluss: {
      gelernt: ['`&&` = und, `||` = oder, `!` = nicht; `&&` bindet stärker als `||`.', 'Bei gemischten Bedingungen Klammern setzen.', '`switch` wählt einen von vielen festen Fällen; `default` für den Rest.', 'Jeder `case` endet mit `break`, sonst läuft das Programm weiter.'],
      begriffe: [
        { begriff: 'Logischer Operator', erklaerung: '`&&`, `||` oder `!` – verknüpft oder verneint Bedingungen.' },
        { begriff: 'switch', erklaerung: 'Auswahl zwischen festen ganzzahligen Fällen.' },
        { begriff: 'case / default', erklaerung: 'Ein einzelner Fall / alle übrigen Fälle.' },
        { begriff: 'Fall-through', erklaerung: 'Das Weiterlaufen in den nächsten `case`, wenn `break` fehlt.' },
      ],
      wiederholen: ['Erklären, warum ein vierjähriges Kind am Dienstag nicht −2 Euro bezahlt.'],
      bonus: 'Ergänze eine Kundenkarte: Mit Karte (`1`) gibt es auf den Endpreis noch einmal 1 Euro Rabatt – aber nur, wenn der Preis danach nicht unter 0 fällt. Formuliere die Bedingung mit `&&`.',
      vorschau: 'In **C++ 7** lässt du dein Programm Dinge wiederholen: mit `while`, solange eine Bedingung gilt.',
    },
  },

  // ───────────────────────────────────────────────────────────── C++ 7
  {
    id: 'cp07', nr: 7, phase: 301, track: 'cpp', dauer: 35,
    titel: 'Schleifen mit while',
    ziel: 'Du wiederholst Anweisungen mit `while` und `do … while`, solange eine Bedingung gilt, zählst und summierst in Schleifen und erkennst Endlosschleifen, bevor sie entstehen.',
    warum: 'Programme wiederholen ständig etwas: Ein Spiel läuft, bis man verliert, ein Menü erscheint, bis man „Beenden" wählt, ein Download lädt, bis die Datei vollständig ist. Oft weiß man vorher nicht, wie viele Durchläufe es werden – genau dafür ist `while` da.',
    bezug: 'Die Bedingungen aus C++ 5 und 6 steuern jetzt nicht nur, **ob** etwas passiert, sondern **wie oft**.',
    erklaerung: [
      {
        titel: 'Die while-Schleife',
        text: '`while (bedingung) { … }` prüft die Bedingung **vor** jedem Durchlauf. Ist sie wahr, läuft der Block, danach wird wieder geprüft. Ist sie falsch, geht es nach der Schleife weiter.',
        code: `int countdown = 3;
while (countdown > 0) {
    std::cout << countdown << std::endl;
    countdown--;
}
std::cout << "Start!" << std::endl;`,
        sprache: 'cpp',
        analogie: 'Eine `while`-Schleife ist wie **Treppensteigen bis zur gewünschten Etage**: Vor jeder Stufe schaust du: „Bin ich schon oben?" Wenn nein, nimmst du die nächste Stufe.',
      },
      {
        titel: 'Endlosschleifen vermeiden',
        text: 'Im Block muss sich etwas ändern, das die Bedingung irgendwann **falsch** macht – sonst läuft die Schleife ewig. Typische Ursachen:\n\n- Der Zähler wird nie verändert (`countdown--` vergessen).\n- Die Änderung geht in die falsche Richtung.\n- Die Bedingung kann nie falsch werden, z. B. wenn man in jeder Runde 0 dazuzählt.\n\nIm Labor bricht die App Programme nach 5 Sekunden ab.',
        achtung: 'Prüfe Eingaben, die eine Schleife steuern: Wer bei einem Sparplan 0 Euro pro Monat spart, erreicht nie sein Ziel – das Programm muss diesen Fall vorher abfangen.',
      },
      {
        titel: 'do … while',
        text: 'Bei `do { … } while (bedingung);` läuft der Block **mindestens einmal**, geprüft wird erst danach. Das passt für Menüs: Erst anzeigen, dann fragen, ob es weitergeht. Achtung: Hinter `while (…)` steht hier ein Semikolon.',
      },
    ],
    andersErklaert: 'Stell dir ein **Sparschwein** vor, in das du jeden Monat Geld wirfst. Vor jedem Monat schaust du nach: „Habe ich schon genug für das neue Spiel?" Wenn nein: Geld hinein, Monat zählen, wieder nachschauen.\n\nDas ist eine `while`-Schleife. Und wenn du jeden Monat **nichts** hineinwirfst? Dann schaust du ewig nach, und es wird nie genug – eine Endlosschleife. Darum fragt ein gutes Programm vorher: „Wirfst du überhaupt etwas hinein?"',
    beispiele: [
      {
        titel: 'Zahlen summieren bis 0',
        sprache: 'cpp',
        labor: { cpp: `#include <iostream>

int main() {
    int zahl = 0;
    int summe = 0;
    int anzahl = 0;
    std::cin >> zahl;
    while (zahl != 0) {
        summe += zahl;
        anzahl++;
        std::cin >> zahl;
    }
    std::cout << anzahl << " Zahlen, Summe " << summe << std::endl;
    return 0;
}` },
        code: `#include <iostream>

int main() {
    int zahl = 0;
    int summe = 0;
    int anzahl = 0;
    std::cin >> zahl;
    while (zahl != 0) {
        summe += zahl;
        anzahl++;
        std::cin >> zahl;
    }
    std::cout << anzahl << " Zahlen, Summe " << summe << std::endl;
    return 0;
}`,
        zeilen: {
          5: 'Eine **Summenvariable** startet bei 0.',
          7: 'Die erste Zahl wird **vor** der Schleife gelesen, damit die Bedingung etwas zu prüfen hat.',
          8: 'Solange keine 0 eingegeben wurde, wiederholen.',
          9: '`summe += zahl` ist die Kurzform von `summe = summe + zahl`.',
          11: 'Die nächste Zahl einlesen – **das** verändert die Bedingung. Fehlt diese Zeile, läuft die Schleife endlos.',
        },
        variante: {
          titel: 'Variante: Einlesen vergessen',
          code: `#include <iostream>

int main() {
    int zahl = 0;
    int summe = 0;
    int anzahl = 0;
    std::cin >> zahl;
    while (zahl != 0) {
        summe += zahl;
        anzahl++;
    }
    std::cout << anzahl << " Zahlen, Summe " << summe << std::endl;
    return 0;
}`,
          erklaerung: 'Ohne das zweite `std::cin` ändert sich `zahl` nie – ist die erste Zahl nicht 0, läuft die Schleife endlos. Im Labor wird das Programm nach 5 Sekunden abgebrochen.',
        },
        fehler: [
          { titel: 'Semikolon hinter while', code: `#include <iostream>

int main() {
    int i = 0;
    while (i < 3);
    {
        std::cout << i << std::endl;
        i++;
    }
    return 0;
}`, erklaerung: 'Das `;` hinter `while (i < 3)` ist ein **leerer Schleifenkörper**. Die Schleife wiederholt „nichts" – und weil sich `i` nie ändert, endlos. Clang warnt hier vor einem leeren Schleifenkörper.' },
          { titel: 'Zähler in die falsche Richtung', code: `#include <iostream>

int main() {
    int i = 10;
    while (i > 0) {
        std::cout << i << std::endl;
        i++;
    }
    return 0;
}`, erklaerung: '`i` wird größer statt kleiner, `i > 0` bleibt also immer wahr – eine Endlosschleife (bis die Zahl überläuft). Richtig wäre `i--`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Sparplan',
      dateien: ['cpp'],
      stdin: '200\n50',
      text: 'Schreibe einen Sparplan-Rechner. Er liest ein **Sparziel** und eine **monatliche Rate** (beides ganze Euro) und berechnet mit einer `while`-Schleife, nach wie vielen Monaten das Ziel erreicht oder überschritten ist.\n\nAusgabe für Ziel `250` und Rate `60`:\n\n```\nMonate: 5\nErspart: 300 Euro\n```\n\nIst die Rate `0` oder kleiner, gibt das Programm stattdessen aus: `Mit dieser Rate erreichst du das Ziel nie.` – und startet **keine** Schleife.',
      anforderungen: [
        'Eine `while`-Schleife zählt die Monate und summiert das Ersparte.',
        'Die Schleife endet, sobald das Ersparte mindestens so groß ist wie das Ziel.',
        'Eine Rate von 0 oder weniger wird vorher abgefangen – keine Endlosschleife.',
      ],
      erlaubt: ['`while`', '`if`/`else`', '`+=`, `++`'],
      start: { cpp: `#include <iostream>

int main() {
    int ziel = 0;
    int rate = 0;
    std::cout << "Sparziel: ";
    std::cin >> ziel;
    std::cout << "Rate pro Monat: ";
    std::cin >> rate;

    // Monate zählen, bis das Ziel erreicht ist

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: '\\bwhile\\s*\\(', label: 'Verwendet eine `while`-Schleife' },
        { typ: 'cppAusgabe', eingabe: '200\n50', erwartet: '^Monate: 4\\s*$[\\s\\S]*^Erspart: 200 Euro\\s*$', label: 'Ziel 200, Rate 50 → 4 Monate, 200 Euro' },
        { typ: 'cppAusgabe', eingabe: '250\n60', erwartet: '^Monate: 5\\s*$[\\s\\S]*^Erspart: 300 Euro\\s*$', label: 'Ziel 250, Rate 60 → 5 Monate, 300 Euro (Ziel überschritten)' },
        { typ: 'cppAusgabe', eingabe: '50\n80', erwartet: '^Monate: 1\\s*$[\\s\\S]*^Erspart: 80 Euro\\s*$', label: 'Ziel 50, Rate 80 → 1 Monat' },
        { typ: 'cppAusgabe', eingabe: '100\n0', erwartet: '^Mit dieser Rate erreichst du das Ziel nie\\.\\s*$', label: 'Rate 0 → Hinweis statt Endlosschleife' },
        { typ: 'cppAusgabe', eingabe: '100\n-5', erwartet: '^Mit dieser Rate erreichst du das Ziel nie\\.\\s*$', label: 'Negative Rate → Hinweis' },
        { typ: 'cppAusgabe', eingabe: '100\n0', erwartet: '^Monate:', nicht: true, label: 'Bei Rate 0 erscheint keine Monatszahl' },
      ],
      hilfen: [
        'Du brauchst zwei Variablen, die in der Schleife wachsen: eine für die Monate, eine für das Ersparte. Und bevor die Schleife überhaupt startet: Was passiert, wenn die Rate 0 ist?',
        '`if (rate <= 0)` → Hinweis ausgeben. Sonst: `int monate = 0; int erspart = 0; while (erspart < ziel) { erspart += rate; monate++; }` und danach die zwei Zeilen ausgeben.',
        { text: 'Skelett:', code: `if (rate <= ___) {
    std::cout << "Mit dieser Rate erreichst du das Ziel nie." << std::endl;
} else {
    int monate = 0;
    int erspart = 0;
    while (erspart ___ ziel) {
        erspart += ___;
        monate___;
    }
    std::cout << "Monate: " << monate << std::endl;
    std::cout << "Erspart: " << erspart << " Euro" << std::endl;
}` },
        { text: 'Ein vergleichbares Programm – **Fitness-Ziel**:', code: `#include <iostream>

int main() {
    int zielKm = 0;
    int proTag = 0;
    std::cin >> zielKm;
    std::cin >> proTag;
    if (proTag <= 0) {
        std::cout << "So kommst du nie ans Ziel." << std::endl;
    } else {
        int tage = 0;
        int gelaufen = 0;
        while (gelaufen < zielKm) {
            gelaufen += proTag;
            tage++;
        }
        std::cout << "Tage: " << tage << std::endl;
    }
    return 0;
}`, erklaerung: 'Erst wird der unmögliche Fall abgefangen, dann zählt die Schleife hoch, bis das Ziel erreicht ist. In jedem Durchlauf ändert sich `gelaufen` – deshalb endet sie sicher.' },
      ],
      loesung: {
        cpp: `#include <iostream>

int main() {
    int ziel = 0;
    int rate = 0;
    std::cout << "Sparziel: ";
    std::cin >> ziel;
    std::cout << "Rate pro Monat: ";
    std::cin >> rate;

    if (rate <= 0) {
        std::cout << "Mit dieser Rate erreichst du das Ziel nie." << std::endl;
    } else {
        int monate = 0;
        int erspart = 0;
        while (erspart < ziel) {
            erspart += rate;
            monate++;
        }
        std::cout << "Monate: " << monate << std::endl;
        std::cout << "Erspart: " << erspart << " Euro" << std::endl;
    }
    return 0;
}`,
        erklaerung: 'Die Schleife läuft, solange `erspart < ziel` gilt; in jedem Durchlauf wächst `erspart` um die Rate, und `monate` zählt mit. Weil eine Rate von 0 oder weniger vorher abgefangen wird, kann die Bedingung nicht für immer wahr bleiben. Bei Ziel 250 und Rate 60 endet die Schleife bei 300 Euro – das Ziel wird überschritten, und genau so soll es angezeigt werden.',
      },
    },
    zusatzaufgabe: {
      titel: 'Zahl raten (ohne Zufall)',
      text: 'Die geheime Zahl ist `42`. Lies so lange Zahlen ein, bis sie stimmt, und gib nach jedem Versuch `zu klein` oder `zu groß` aus. Am Ende: `Richtig nach 4 Versuchen.` Trage im Eingabefeld mehrere Zeilen ein.',
      start: { cpp: `#include <iostream>

int main() {
    int geheim = 42;

    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Wie oft wird `Hallo` ausgegeben?', code: `int i = 0;
while (i < 3) {
    std::cout << "Hallo" << std::endl;
    i++;
}`, sprache: 'cpp', optionen: ['2', '3', '4', 'Endlos'], richtig: 1,
        erklaerung: 'Für i = 0, 1 und 2 ist die Bedingung wahr – drei Durchläufe. Bei i = 3 endet die Schleife.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum endet diese Schleife nie?', code: `int n = 5;
while (n > 0) {
    std::cout << n << std::endl;
}`, sprache: 'cpp', optionen: ['n ist zu groß', '`n` wird im Block nie verändert', 'while braucht ein Semikolon', 'cout darf nicht in Schleifen stehen'], richtig: 1,
        erklaerung: 'Ohne `n--` bleibt n immer 5 und die Bedingung immer wahr.' },
      { typ: 'mc', frage: 'Was unterscheidet `do … while` von `while`?', optionen: ['do … while ist schneller', 'Der Block läuft bei do … while mindestens einmal', 'do … while braucht keine Bedingung', 'Es gibt keinen Unterschied'], richtig: 1,
        erklaerung: 'Bei do … while wird die Bedingung erst nach dem ersten Durchlauf geprüft.' },
      { typ: 'text', frage: 'Wie kannst du vor dem Ausführen prüfen, ob eine `while`-Schleife sicher endet?',
        muster: 'Ich schaue mir an, welche Variable in der Bedingung vorkommt, und prüfe, ob sie im Block verändert wird – und zwar in die Richtung, die die Bedingung irgendwann falsch macht. Außerdem überlege ich, ob es Eingaben gibt, bei denen das nie passiert, etwa eine Rate von 0 – solche Fälle fange ich vor der Schleife ab.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine `while`-Schleife, die `summe` um 10 erhöht, solange `summe` kleiner als 100 ist.', sprache: 'cpp', pruefen: ['while\\s*\\(\\s*summe\\s*<\\s*100\\s*\\)\\s*\\{', 'summe\\s*(\\+=\\s*10|=\\s*summe\\s*\\+\\s*10)\\s*;', '\\}'], muster: 'while (summe < 100) { summe += 10; }',
        erklaerung: 'Die Bedingung prüft summe, und im Block wird summe so verändert, dass die Bedingung irgendwann falsch wird.', tipp: 'while (bedingung) { … }' },
    ],
    abschluss: {
      gelernt: ['`while` prüft vor jedem Durchlauf; `do … while` nach dem ersten.', 'Im Block muss sich ändern, was die Bedingung falsch macht.', 'Zähler (`++`) und Summen (`+=`) starten vor der Schleife bei 0.', 'Eingaben, die zu Endlosschleifen führen würden, vorher abfangen.'],
      begriffe: [
        { begriff: 'Schleife', erklaerung: 'Wiederholt Anweisungen, solange eine Bedingung gilt.' },
        { begriff: 'Durchlauf (Iteration)', erklaerung: 'Eine einzelne Ausführung des Schleifenblocks.' },
        { begriff: 'Endlosschleife', erklaerung: 'Eine Schleife, deren Bedingung nie falsch wird.' },
        { begriff: 'Zählervariable', erklaerung: 'Zählt die Durchläufe, z. B. `monate`.' },
      ],
      wiederholen: ['Erklären, warum die Lösung bei Rate 0 keine Schleife startet.'],
      bonus: 'Erweitere den Sparplan um Zinsen: Nach jedem Monat wächst das Ersparte zusätzlich um 1 % (nutze `double`). Wie viele Monate sind es jetzt für 1000 Euro bei 50 Euro Rate?',
      vorschau: 'In **C++ 8** lernst du die `for`-Schleife kennen – ideal, wenn die Zahl der Durchläufe vorher feststeht.',
    },
  },

  // ───────────────────────────────────────────────────────────── C++ 8
  {
    id: 'cp08', nr: 8, phase: 301, track: 'cpp', dauer: 35,
    titel: 'Schleifen mit for',
    ziel: 'Du zählst mit `for`-Schleifen vorwärts, rückwärts und in Schritten, verschachtelst Schleifen und kennst `break` und `continue`.',
    warum: 'Sobald feststeht, wie oft etwas wiederholt wird – zehn Runden, jede Zeile einer Tabelle, jeder Pixel eines Bildes –, ist `for` die übliche Wahl. Verschachtelte `for`-Schleifen sind die Grundlage für Tabellen, Spielfelder und Bildbearbeitung.',
    bezug: 'Die `while`-Schleife aus C++ 7 mit Zähler lässt sich kürzer als `for` schreiben. Alles, was du über Bedingungen gelernt hast, gilt weiter.',
    erklaerung: [
      {
        titel: 'Aufbau der for-Schleife',
        text: 'Eine `for`-Schleife hat drei Teile in der Klammer, getrennt durch Semikolons:\n\n`for (int i = 1; i <= 5; i++)`\n\n1. **Start**: `int i = 1` – einmal vor der Schleife\n2. **Bedingung**: `i <= 5` – vor jedem Durchlauf geprüft\n3. **Schritt**: `i++` – nach jedem Durchlauf ausgeführt\n\nDas entspricht genau einer `while`-Schleife mit Zähler – nur kompakter, und man vergisst den Schritt nicht so leicht.',
        code: `for (int i = 1; i <= 5; i++) {
    std::cout << i << " ";
}
std::cout << std::endl;    // 1 2 3 4 5`,
        sprache: 'cpp',
        analogie: 'Eine `for`-Schleife ist wie ein **Trainingsplan**: „Starte bei Runde 1, lauf bis Runde 5, nach jeder Runde eins weiterzählen." Alles Wichtige steht in einer Zeile.',
      },
      {
        titel: 'Rückwärts, in Schritten und verschachtelt',
        text: '- Rückwärts: `for (int i = 10; i >= 1; i--)`\n- In Zweierschritten: `for (int i = 0; i <= 10; i += 2)`\n- Verschachtelt: Eine Schleife in einer Schleife – die innere läuft für **jeden** Durchlauf der äußeren komplett durch. Mit Zeilen (außen) und Spalten (innen) entstehen so Tabellen.',
        achtung: 'Die Variable `i` gibt es nur innerhalb der Schleife. Für verschachtelte Schleifen nimmt man verschiedene Namen, üblich sind `i` (außen) und `j` (innen).',
      },
      {
        titel: 'break und continue',
        text: '- `break;` beendet die Schleife sofort.\n- `continue;` überspringt den Rest des aktuellen Durchlaufs und macht mit dem nächsten weiter.',
      },
    ],
    andersErklaert: 'Stell dir eine **Uhr** vor: Der Minutenzeiger ist die innere Schleife, der Stundenzeiger die äußere. Für **jede** Stunde läuft der Minutenzeiger einmal komplett von 0 bis 59 herum. Erst dann rückt der Stundenzeiger eins weiter.\n\nGenau so läuft eine verschachtelte Schleife: Bei 3 Zeilen und 4 Spalten wird der innere Block 3 × 4 = 12-mal ausgeführt.',
    beispiele: [
      {
        titel: 'Ein Rechteck aus Sternen',
        sprache: 'cpp',
        code: `#include <iostream>

int main() {
    int zeilen = 3;
    int spalten = 5;
    for (int i = 1; i <= zeilen; i++) {
        for (int j = 1; j <= spalten; j++) {
            std::cout << "*";
        }
        std::cout << std::endl;
    }
    return 0;
}`,
        zeilen: {
          6: 'Die **äußere** Schleife: einmal pro Zeile.',
          7: 'Die **innere** Schleife: für jede Zeile fünf Durchläufe.',
          8: 'Ein Stern – ohne Zeilenumbruch, damit die Sterne nebeneinander stehen.',
          10: 'Erst **nach** der inneren Schleife beginnt eine neue Zeile.',
        },
        variante: {
          titel: 'Variante: Dreieck',
          code: `#include <iostream>

int main() {
    int zeilen = 3;
    int spalten = 5;
    for (int i = 1; i <= zeilen; i++) {
        for (int j = 1; j <= i; j++) {
            std::cout << "*";
        }
        std::cout << std::endl;
    }
    return 0;
}`,
          erklaerung: 'Die innere Schleife läuft jetzt nur bis `i`: Zeile 1 hat einen Stern, Zeile 2 zwei, Zeile 3 drei. Die innere Schleife darf also von der äußeren abhängen. (`spalten` wird hier nicht mehr gebraucht – der Compiler kann davor warnen.)',
        },
        fehler: [
          { titel: 'Kommas statt Semikolons', code: `#include <iostream>

int main() {
    for (int i = 0, i < 3, i++) {
        std::cout << i << std::endl;
    }
    return 0;
}`, erklaerung: 'Die drei Teile der `for`-Klammer werden durch **Semikolons** getrennt: `for (int i = 0; i < 3; i++)`. Mit Kommas versteht der Compiler die Zeile nicht.' },
          { titel: 'Zeilenumbruch an der falschen Stelle', still: true, code: `#include <iostream>

int main() {
    for (int i = 1; i <= 2; i++) {
        for (int j = 1; j <= 3; j++) {
            std::cout << "*" << std::endl;
        }
    }
    return 0;
}`, erklaerung: 'Hier steht `std::endl` in der **inneren** Schleife – jeder Stern bekommt eine eigene Zeile. Kein Compilerfehler, aber statt eines Rechtecks entstehen sechs Zeilen mit je einem Stern.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Die Einmaleins-Tabelle',
      dateien: ['cpp'],
      stdin: '4',
      text: 'Schreibe ein Programm, das eine Zahl `n` einliest und eine Einmaleins-Tabelle mit `n` Zeilen und `n` Spalten ausgibt. Jede Zeile enthält die Produkte, getrennt durch je ein Leerzeichen.\n\nAusgabe für `n = 4`:\n\n```\n1 2 3 4\n2 4 6 8\n3 6 9 12\n4 8 12 16\n```',
      anforderungen: [
        'Zwei verschachtelte `for`-Schleifen.',
        'Die Werte werden berechnet (Zeile × Spalte).',
        'Jede Zeile der Tabelle steht in einer eigenen Ausgabezeile.',
      ],
      erlaubt: ['`for`', '`std::cin`, `std::cout`'],
      start: { cpp: `#include <iostream>

int main() {
    int n = 0;
    std::cout << "Größe: ";
    std::cin >> n;

    // Gib die Tabelle mit zwei for-Schleifen aus

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: '\\bfor\\s*\\(', min: 2, label: 'Zwei `for`-Schleifen' },
        { typ: 'cppAusgabe', eingabe: '4', erwartet: '^1 2 3 4\\s*$\\s*^2 4 6 8\\s*$\\s*^3 6 9 12\\s*$\\s*^4 8 12 16\\s*$', label: 'n = 4: vier Zeilen von `1 2 3 4` bis `4 8 12 16`' },
        { typ: 'cppAusgabe', eingabe: '3', erwartet: '^1 2 3\\s*$\\s*^2 4 6\\s*$\\s*^3 6 9\\s*$', label: 'n = 3: drei Zeilen' },
        { typ: 'cppAusgabe', eingabe: '3', erwartet: '^4 8', nicht: true, label: 'n = 3: keine vierte Zeile' },
        { typ: 'cppAusgabe', eingabe: '1', erwartet: '^1\\s*$', label: 'n = 1: nur `1`' },
        { typ: 'cppAusgabe', eingabe: '6', erwartet: '^6 12 18 24 30 36\\s*$', label: 'n = 6: letzte Zeile `6 12 18 24 30 36`' },
      ],
      hilfen: [
        'Die äußere Schleife zählt die Zeilen, die innere die Spalten. Welcher Wert steht an der Stelle Zeile `i`, Spalte `j`? Und wann kommt der Zeilenumbruch?',
        'Außen `for (int i = 1; i <= n; i++)`, innen `for (int j = 1; j <= n; j++)`. Innen `std::cout << i * j << " ";`, nach der inneren Schleife `std::cout << std::endl;`.',
        { text: 'Skelett:', code: `for (int i = 1; i <= ___; i++) {
    for (int j = 1; j <= ___; j++) {
        std::cout << ___ << " ";
    }
    std::cout << ___;
}` },
        { text: 'Ein vergleichbares Programm – **Koordinatengitter**:', code: `#include <iostream>

int main() {
    for (int zeile = 1; zeile <= 2; zeile++) {
        for (int spalte = 1; spalte <= 3; spalte++) {
            std::cout << zeile << spalte << " ";
        }
        std::cout << std::endl;
    }
    return 0;
}`, erklaerung: 'Ausgabe: `11 12 13` und `21 22 23`. Die innere Schleife schreibt die Werte einer Zeile nebeneinander; erst nach ihr kommt der Zeilenumbruch.' },
      ],
      loesung: {
        cpp: `#include <iostream>

int main() {
    int n = 0;
    std::cout << "Größe: ";
    std::cin >> n;

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            std::cout << i * j << " ";
        }
        std::cout << std::endl;
    }
    return 0;
}`,
        erklaerung: 'Für jede Zeile `i` läuft die innere Schleife einmal komplett durch alle Spalten `j` und schreibt `i * j` mit Leerzeichen nebeneinander. Erst danach beendet `std::endl` die Zeile. Bei `n = 4` wird der innere Block 16-mal ausgeführt.',
      },
    },
    zusatzaufgabe: {
      titel: 'Nur gerade Zahlen',
      text: 'Gib alle Zahlen von 1 bis 20 aus, überspringe aber die ungeraden mit `continue` und brich bei 16 mit `break` ab.',
      start: { cpp: `#include <iostream>

int main() {
    for (int i = 1; i <= 20; i++) {

    }
    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt diese Schleife aus?', code: `for (int i = 10; i > 0; i -= 3) {
    std::cout << i << " ";
}`, sprache: 'cpp', optionen: ['`10 7 4 1`', '`10 7 4`', '`7 4 1`', '`10 9 8 7`'], richtig: 0,
        erklaerung: 'Start bei 10, dann jeweils 3 weniger: 10, 7, 4, 1. Bei −2 ist die Bedingung falsch.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Wie oft wird `x` ausgegeben?', code: `for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 4; j++) {
        std::cout << "x";
    }
}`, sprache: 'cpp', optionen: ['3', '4', '7', '12'], richtig: 3,
        erklaerung: 'Für jeden der 3 äußeren Durchläufe läuft die innere Schleife 4-mal: 3 × 4 = 12.' },
      { typ: 'mc', frage: 'Was macht `continue` in einer Schleife?', optionen: ['Beendet die Schleife', 'Überspringt den Rest des aktuellen Durchlaufs', 'Startet die Schleife von vorn', 'Wiederholt den aktuellen Durchlauf'], richtig: 1,
        erklaerung: '`continue` springt direkt zum nächsten Durchlauf; `break` beendet die Schleife ganz.' },
      { typ: 'text', frage: 'Wann nimmst du eine `for`-Schleife und wann eine `while`-Schleife?',
        muster: 'for nehme ich, wenn die Zahl der Durchläufe vorher feststeht oder ich einen Zähler von einem Start- zu einem Endwert laufen lasse – zum Beispiel für jede Zeile einer Tabelle. while nehme ich, wenn ich vorher nicht weiß, wie oft es läuft, und nur eine Bedingung kenne – zum Beispiel einlesen, bis der Benutzer 0 eingibt, oder sparen, bis ein Ziel erreicht ist.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine `for`-Schleife, die die Zahlen 1 bis 5 jeweils in einer eigenen Zeile ausgibt.', sprache: 'cpp', pruefen: ['for\\s*\\(\\s*int\\s+(\\w+)\\s*=\\s*1\\s*;\\s*\\1\\s*<=\\s*5\\s*;\\s*\\1\\s*\\+\\+\\s*\\)', 'std::cout\\s*<<\\s*\\w+\\s*<<\\s*std::endl'], muster: 'for (int i = 1; i <= 5; i++) { std::cout << i << std::endl; }',
        erklaerung: 'Start bei 1, Bedingung i <= 5, Schritt i++. Im Block wird i mit Zeilenumbruch ausgegeben.', tipp: 'for (start; bedingung; schritt)' },
    ],
    abschluss: {
      gelernt: ['`for (start; bedingung; schritt)` bündelt eine Zählschleife in einer Zeile.', 'Rückwärts mit `i--`, in Schritten mit `i += 2`.', 'Verschachtelte Schleifen: Die innere läuft für jeden äußeren Durchlauf komplett.', '`break` beendet die Schleife, `continue` überspringt einen Durchlauf.'],
      begriffe: [
        { begriff: 'for-Schleife', erklaerung: 'Schleife mit Start, Bedingung und Schritt in einer Zeile.' },
        { begriff: 'Laufvariable', erklaerung: 'Der Zähler einer for-Schleife, meist `i` oder `j`.' },
        { begriff: 'Verschachtelung', erklaerung: 'Eine Schleife innerhalb einer anderen.' },
        { begriff: 'break / continue', erklaerung: 'Schleife beenden / nächsten Durchlauf starten.' },
      ],
      wiederholen: ['Die Einmaleins-Lösung als `while`-Schleifen umschreiben.'],
      bonus: 'Richte die Tabelle bündig aus: Mit `#include <iomanip>` und `std::setw(4)` vor jeder Zahl bekommt jede Spalte dieselbe Breite.',
      vorschau: 'In **C++ 9** zerlegst du Programme in eigene **Funktionen** – wiederverwendbare Bausteine mit eigenem Namen.',
    },
  },

  // ───────────────────────────────────────────────────────────── C++ 9
  {
    id: 'cp09', nr: 9, phase: 302, track: 'cpp', dauer: 35,
    titel: 'Eigene Funktionen',
    ziel: 'Du schreibst eigene Funktionen mit `void` und mit Rückgabewert, rufst sie mehrfach auf und weißt, warum eine Funktion vor ihrem ersten Aufruf bekannt sein muss.',
    warum: 'Größere Programme bestehen aus vielen kleinen Funktionen mit sprechenden Namen. Das macht Code lesbar, testbar und wiederverwendbar: Eine Trennlinie, die an zehn Stellen gebraucht wird, schreibt man einmal – und ändert sie auch nur an einer Stelle.',
    bezug: '`main` ist selbst eine Funktion – die erste, die du kennst. Jetzt schreibst du weitere. Die Schleifen aus C++ 7 und 8 landen dabei oft in eigenen Funktionen.',
    erklaerung: [
      {
        titel: 'Eine Funktion definieren und aufrufen',
        text: 'Eine Funktion hat einen **Rückgabetyp**, einen **Namen**, runde Klammern und einen Block:',
        code: `void begruessen() {
    std::cout << "Willkommen!" << std::endl;
}

int main() {
    begruessen();
    begruessen();
    return 0;
}`,
        sprache: 'cpp',
        analogie: 'Eine Funktion ist wie ein **Rezept mit Namen**: Einmal aufgeschrieben, sagst du nur noch „Pfannkuchen machen!" – statt jedes Mal alle Schritte aufzuzählen.',
      },
      {
        titel: 'void oder Rückgabewert',
        text: '- `void` heißt: Die Funktion **tut** etwas (z. B. ausgeben) und liefert nichts zurück.\n- Ein anderer Typ wie `int` heißt: Die Funktion **liefert** einen Wert mit `return`.',
        code: `int anzahlLeben() {
    return 3;
}

// Aufruf: der Wert kann direkt verwendet werden
std::cout << "Leben: " << anzahlLeben() << std::endl;`,
        sprache: 'cpp',
        achtung: 'Beim Aufruf gehören die runden Klammern immer dazu: `begruessen();`. Ohne Klammern wird die Funktion **nicht** ausgeführt.',
      },
      {
        titel: 'Reihenfolge im Quelltext',
        text: 'Der Compiler liest von oben nach unten. Eine Funktion muss **vor** ihrem ersten Aufruf bekannt sein. Deshalb stehen eigene Funktionen meist **über** `main`.\n\nAlternativ schreibt man oben nur eine **Deklaration** (`void begruessen();`) und die vollständige Definition weiter unten.',
      },
    ],
    andersErklaert: 'Stell dir eine **Fernbedienung** vor. Jede Taste ist eine Funktion: „Lauter" macht etwas, gibt dir aber nichts zurück – das ist `void`. „Welcher Sender läuft?" zeigt dir eine Zahl an – das ist eine Funktion mit Rückgabewert.\n\nDu musst nicht wissen, was im Inneren passiert. Du drückst nur die Taste mit dem passenden Namen – und kannst sie so oft drücken, wie du willst.',
    beispiele: [
      {
        titel: 'Ein Spielstand-Bildschirm',
        sprache: 'cpp',
        code: `#include <iostream>

void rahmen() {
    std::cout << "==========" << std::endl;
}

int punkteBonus() {
    return 250;
}

int main() {
    rahmen();
    std::cout << "Level geschafft!" << std::endl;
    std::cout << "Bonus: " << punkteBonus() << std::endl;
    rahmen();
    return 0;
}`,
        zeilen: {
          3: 'Eine `void`-Funktion: Sie gibt eine Linie aus und liefert nichts zurück.',
          7: 'Eine Funktion mit Rückgabetyp `int`.',
          8: '`return` liefert den Wert an die Stelle des Aufrufs.',
          12: 'Aufruf mit Klammern und Semikolon.',
          14: 'Der Rückgabewert wird direkt ausgegeben.',
          15: 'Dieselbe Funktion ein zweites Mal – kein doppelter Code.',
        },
        variante: {
          titel: 'Variante: Funktion unter main',
          code: `#include <iostream>

int punkteBonus() {
    return 250;
}

int main() {
    rahmen();
    std::cout << "Level geschafft!" << std::endl;
    std::cout << "Bonus: " << punkteBonus() << std::endl;
    rahmen();
    return 0;
}

void rahmen() {
    std::cout << "==========" << std::endl;
}`,
          erklaerung: '`rahmen` steht jetzt **unter** `main`. Beim Lesen von `main` kennt der Compiler die Funktion noch nicht: `use of undeclared identifier \'rahmen\'`. Abhilfe: Funktion nach oben verschieben – oder oben `void rahmen();` deklarieren.',
        },
        fehler: [
          { titel: 'return vergessen', code: `#include <iostream>

int punkteBonus() {
    std::cout << "Bonus berechnet" << std::endl;
}

int main() {
    std::cout << punkteBonus() << std::endl;
    return 0;
}`, erklaerung: 'Die Funktion verspricht einen `int`, liefert aber keinen. Clang warnt: `non-void function does not return a value`. Das Ergebnis ist nicht vorhersehbar – jede Funktion mit Rückgabetyp braucht ein `return`.' },
          { titel: 'Funktion in main definiert', code: `#include <iostream>

int main() {
    void hallo() {
        std::cout << "Hallo" << std::endl;
    }
    hallo();
    return 0;
}`, erklaerung: 'In C++ darf man Funktionen nicht innerhalb anderer Funktionen definieren. Der Compiler meldet einen Fehler. Eigene Funktionen gehören außerhalb von `main`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Das Spielmenü',
      dateien: ['cpp'],
      text: 'Baue ein Spielmenü aus eigenen Funktionen:\n\n- `void trennlinie()` gibt eine Linie aus genau **20** Bindestrichen aus – erzeugt mit einer `for`-Schleife.\n- `void titel()` gibt `Willkommen im Spielmenü!` aus.\n- `int anzahlOptionen()` liefert die Zahl `3` zurück.\n\nIn `main` entsteht damit diese Ausgabe:\n\n```\n--------------------\nWillkommen im Spielmenü!\n--------------------\n1) Neues Spiel\n2) Spiel laden\n3) Beenden\nOptionen: 3\n--------------------\n```',
      anforderungen: [
        'Die drei Funktionen stehen über `main` und haben genau diese Namen.',
        '`trennlinie()` nutzt eine `for`-Schleife und wird dreimal aufgerufen.',
        '`anzahlOptionen()` liefert den Wert mit `return`; die Zahl in `Optionen: 3` kommt aus dem Aufruf.',
      ],
      erlaubt: ['Eigene Funktionen mit `void` und `int`', '`return`', '`for`'],
      start: { cpp: `#include <iostream>

// Schreibe hier die Funktionen trennlinie, titel und anzahlOptionen

int main() {
    // Rufe die Funktionen auf, um das Menü auszugeben

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: '\\bvoid\\s+trennlinie\\s*\\(\\s*\\)\\s*\\{', label: 'Funktion `void trennlinie()`' },
        { typ: 'cppSrc', muster: '\\bvoid\\s+titel\\s*\\(\\s*\\)\\s*\\{', label: 'Funktion `void titel()`' },
        { typ: 'cppSrc', muster: '\\bint\\s+anzahlOptionen\\s*\\(\\s*\\)\\s*\\{[^}]*\\breturn\\b', label: 'Funktion `int anzahlOptionen()` mit `return`' },
        { typ: 'cppSrc', muster: '(^|[^\\w])trennlinie\\s*\\(\\s*\\)\\s*;', min: 3, label: '`trennlinie()` wird dreimal aufgerufen' },
        { typ: 'cppSrc', muster: '\\bfor\\s*\\(', label: 'Die Linie entsteht mit einer `for`-Schleife' },
        { typ: 'cppSrc', muster: '-{20}', nicht: true, label: 'Die 20 Bindestriche stehen nicht fest im Code' },
        { typ: 'cppSrc', muster: '<<\\s*anzahlOptionen\\s*\\(\\s*\\)', label: 'Die Zahl kommt aus dem Aufruf `anzahlOptionen()`' },
        { typ: 'cppAusgabe', erwartet: '^-{20}\\s*$\\s*^Willkommen im Spielmenü!\\s*$\\s*^-{20}\\s*$\\s*^1\\) Neues Spiel\\s*$\\s*^2\\) Spiel laden\\s*$\\s*^3\\) Beenden\\s*$\\s*^Optionen: 3\\s*$\\s*^-{20}\\s*$', label: 'Die Ausgabe entspricht genau dem Menü' },
      ],
      hilfen: [
        'Drei Bausteine über `main`. Die Linie ist eine Schleife, die 20-mal ein Zeichen ausgibt und danach die Zeile beendet. `main` ruft die Bausteine nur noch in der richtigen Reihenfolge auf.',
        '`void trennlinie() { for (int i = 0; i < 20; i++) { std::cout << "-"; } std::cout << std::endl; }`. `int anzahlOptionen() { return 3; }`. In `main`: `std::cout << "Optionen: " << anzahlOptionen() << std::endl;`.',
        { text: 'Skelett:', code: `void trennlinie() {
    for (int i = 0; i < ___; i++) {
        std::cout << "-";
    }
    std::cout << std::endl;
}

void titel() {
    std::cout << "___" << std::endl;
}

int anzahlOptionen() {
    return ___;
}

int main() {
    trennlinie();
    titel();
    ___;
    std::cout << "1) Neues Spiel" << std::endl;
    // …
    std::cout << "Optionen: " << ___ << std::endl;
    trennlinie();
    return 0;
}` },
        { text: 'Ein vergleichbares Programm – **Kassenbon**:', code: `#include <iostream>

void sterne() {
    for (int i = 0; i < 12; i++) {
        std::cout << "*";
    }
    std::cout << std::endl;
}

int summe() {
    return 17;
}

int main() {
    sterne();
    std::cout << "Kiosk am Park" << std::endl;
    sterne();
    std::cout << "Summe: " << summe() << " Euro" << std::endl;
    sterne();
    return 0;
}`, erklaerung: 'Eine `void`-Funktion mit Schleife für die Linie, eine Funktion mit `return` für den Wert, und `main` ruft alles in der richtigen Reihenfolge auf.' },
      ],
      loesung: {
        cpp: `#include <iostream>

void trennlinie() {
    for (int i = 0; i < 20; i++) {
        std::cout << "-";
    }
    std::cout << std::endl;
}

void titel() {
    std::cout << "Willkommen im Spielmenü!" << std::endl;
}

int anzahlOptionen() {
    return 3;
}

int main() {
    trennlinie();
    titel();
    trennlinie();
    std::cout << "1) Neues Spiel" << std::endl;
    std::cout << "2) Spiel laden" << std::endl;
    std::cout << "3) Beenden" << std::endl;
    std::cout << "Optionen: " << anzahlOptionen() << std::endl;
    trennlinie();
    return 0;
}`,
        erklaerung: 'Die drei Funktionen stehen über `main`, damit der Compiler sie beim Aufruf schon kennt. `trennlinie()` erzeugt die Linie mit einer Schleife und wird dreimal wiederverwendet – soll die Linie später 30 Zeichen lang sein, ändert man nur eine Zahl. `anzahlOptionen()` liefert mit `return` einen Wert, der direkt in die Ausgabe eingesetzt wird.',
      },
    },
    zusatzaufgabe: {
      titel: 'Deklaration ausprobieren',
      text: 'Verschiebe `titel()` unter `main` und ergänze oben nur die Deklaration `void titel();`. Läuft das Programm weiterhin?',
      start: { cpp: `#include <iostream>

int main() {
    titel();
    return 0;
}

void titel() {
    std::cout << "Hallo aus titel()" << std::endl;
}
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Was bedeutet `void` vor einem Funktionsnamen?', optionen: ['Die Funktion ist leer', 'Die Funktion liefert keinen Wert zurück', 'Die Funktion darf nicht aufgerufen werden', 'Die Funktion ist ungültig'], richtig: 1,
        erklaerung: '`void` heißt „kein Rückgabewert". Die Funktion kann trotzdem viel tun, etwa etwas ausgeben.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `int doppelt() {
    return 2 * 21;
}
int main() {
    std::cout << doppelt() + 1 << std::endl;
    return 0;
}`, sprache: 'cpp', optionen: ['`42`', '`43`', '`2 * 21 + 1`', 'Einen Fehler'], richtig: 1,
        erklaerung: '`doppelt()` liefert 42, dazu 1 – also 43.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum lässt sich dieses Programm nicht übersetzen?', code: `int main() {
    hallo();
    return 0;
}
void hallo() {
    std::cout << "Hallo" << std::endl;
}`, sprache: 'cpp', optionen: ['hallo braucht einen Rückgabewert', 'hallo ist beim Aufruf noch nicht bekannt', 'main muss unten stehen', 'void ist kein gültiger Typ'], richtig: 1,
        erklaerung: 'Der Compiler liest von oben nach unten. Die Funktion muss vor dem Aufruf definiert oder deklariert sein.' },
      { typ: 'text', frage: 'Nenne zwei Vorteile davon, Code in eigene Funktionen auszulagern.',
        muster: 'Erstens muss man Code nicht mehrfach schreiben: Eine Funktion wird einmal definiert und beliebig oft aufgerufen, und Änderungen macht man nur an einer Stelle. Zweitens wird das Programm lesbarer, weil ein guter Funktionsname sagt, was passiert – main liest sich dann wie eine Liste von Schritten. Außerdem kann man einzelne Funktionen getrennt testen.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine Funktion `doppelt`, die eine ganze Zahl `x` bekommt und `x * 2` zurückgibt.', sprache: 'cpp', pruefen: ['int\\s+doppelt\\s*\\(\\s*int\\s+x\\s*\\)\\s*\\{', 'return\\s+x\\s*\\*\\s*2\\s*;', '\\}'], muster: 'int doppelt(int x) { return x * 2; }',
        erklaerung: 'Rückgabetyp int, Name, ein Parameter in Klammern, return im Block. (Parameter lernst du genauer in C++ 10.)', tipp: 'int name(int x) { return …; }' },
    ],
    abschluss: {
      gelernt: ['Eine Funktion hat Rückgabetyp, Namen, Klammern und Block.', '`void`-Funktionen tun etwas; andere Funktionen liefern mit `return` einen Wert.', 'Aufruf immer mit Klammern: `name();`.', 'Funktionen müssen vor dem ersten Aufruf bekannt sein (oben definieren oder deklarieren).'],
      begriffe: [
        { begriff: 'Funktion', erklaerung: 'Benannter, wiederverwendbarer Codeblock.' },
        { begriff: 'Aufruf', erklaerung: 'Das Ausführen einer Funktion: `name();`.' },
        { begriff: 'Rückgabewert', erklaerung: 'Der Wert, den eine Funktion mit `return` liefert.' },
        { begriff: 'Deklaration', erklaerung: 'Bekanntmachen einer Funktion ohne ihren Block: `void name();`.' },
      ],
      wiederholen: ['Erklären, warum die Funktionen in der Lösung über `main` stehen.'],
      bonus: 'Ändere `trennlinie()` so, dass sie die Länge als Wert bekommt: `trennlinie(30)`. Wie das genau geht, lernst du in C++ 10 – probiere es schon einmal aus.',
      vorschau: 'In **C++ 10** gibst du Funktionen Werte mit: **Parameter**, Rückgabewerte und **Referenzen**, mit denen eine Funktion Variablen von außen verändern kann.',
    },
  },

  // ───────────────────────────────────────────────────────────── C++ 10
  {
    id: 'cp10', nr: 10, phase: 302, track: 'cpp', dauer: 40,
    titel: 'Parameter, Rückgabewerte und Referenzen',
    ziel: 'Du übergibst Werte an Funktionen, lieferst Ergebnisse mit `return` zurück und veränderst mit Referenzen (`&`) Variablen des Aufrufers – und weißt, wann eine Kopie entsteht.',
    warum: 'Erst mit Parametern werden Funktionen wirklich nützlich: `preisMitRabatt(preis, prozent)` funktioniert für jeden Preis. Und der Unterschied zwischen Kopie und Referenz ist einer der Kernpunkte von C++ – er entscheidet über Fehler, die man sonst lange sucht, und über die Geschwindigkeit großer Programme.',
    bezug: 'In C++ 9 hatten deine Funktionen leere Klammern. Jetzt kommen Werte hinein und heraus.',
    erklaerung: [
      {
        titel: 'Parameter und Argumente',
        text: 'In den Klammern der Definition stehen **Parameter** mit Typ und Namen. Beim Aufruf übergibt man passende **Argumente**:',
        code: `int groesser(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

// Aufruf: 4 und 9 sind die Argumente
std::cout << groesser(4, 9) << std::endl;    // 9`,
        sprache: 'cpp',
        achtung: '`return` beendet die Funktion **sofort**. Darum braucht die Funktion oben kein `else`: Ist `a > b`, ist sie schon fertig.',
      },
      {
        titel: 'Kopie: Übergabe als Wert',
        text: 'Normalerweise bekommt die Funktion eine **Kopie** des Arguments. Ändert sie den Parameter, bleibt die Variable des Aufrufers unverändert:',
        code: `void verdoppeln(int x) {
    x = x * 2;    // ändert nur die Kopie
}`,
        sprache: 'cpp',
        analogie: 'Übergabe als Wert ist wie eine **Fotokopie**: Du kannst darauf herumkritzeln, das Original bleibt sauber.',
      },
      {
        titel: 'Referenz: das Original bearbeiten',
        text: 'Mit `&` hinter dem Typ wird der Parameter eine **Referenz** – ein zweiter Name für die Originalvariable. Änderungen wirken dann beim Aufrufer:\n\n`void verdoppeln(int& x) { x = x * 2; }`\n\nFür große Werte wie lange Texte nutzt man `const std::string& text`: Es wird nichts kopiert, und `const` verspricht, dass die Funktion das Original nicht verändert.',
      },
    ],
    andersErklaert: 'Stell dir vor, du leihst jemandem dein **Heft**:\n\n- **Als Wert**: Du gibst eine Kopie. Was dort durchgestrichen wird, ist dir egal – dein Heft bleibt, wie es ist.\n- **Als Referenz** (`&`): Du gibst dein echtes Heft. Was die andere Person hineinschreibt, steht danach in deinem Heft.\n- **Als const-Referenz** (`const &`): Du gibst dein echtes Heft, aber nur zum Lesen – keine Kopie nötig, und niemand darf etwas ändern.\n\nUnd der **Rückgabewert** ist der Zettel, den du am Ende zurückbekommst.',
    beispiele: [
      {
        titel: 'Kopie und Referenz im Vergleich',
        sprache: 'cpp',
        code: `#include <iostream>

void erhoehenKopie(int wert) {
    wert = wert + 10;
}

void erhoehenReferenz(int& wert) {
    wert = wert + 10;
}

int main() {
    int punkte = 5;
    erhoehenKopie(punkte);
    std::cout << "Nach Kopie: " << punkte << std::endl;
    erhoehenReferenz(punkte);
    std::cout << "Nach Referenz: " << punkte << std::endl;
    return 0;
}`,
        zeilen: {
          3: 'Der Parameter ist eine **Kopie** von `punkte`.',
          4: 'Nur die Kopie wird um 10 erhöht – sie verschwindet am Ende der Funktion.',
          7: 'Das `&` macht `wert` zu einem anderen Namen für die Originalvariable.',
          14: 'Ausgabe `Nach Kopie: 5` – unverändert.',
          16: 'Ausgabe `Nach Referenz: 15` – die Originalvariable wurde geändert.',
        },
        variante: {
          titel: 'Variante: Rückgabewert statt Referenz',
          code: `#include <iostream>

int erhoeht(int wert) {
    return wert + 10;
}

int main() {
    int punkte = 5;
    punkte = erhoeht(punkte);
    std::cout << "Mit Rückgabewert: " << punkte << std::endl;
    return 0;
}`,
          erklaerung: 'Oft ist ein Rückgabewert klarer als eine Referenz: Man sieht beim Aufruf (`punkte = …`), dass sich `punkte` ändert. Referenzen lohnen sich, wenn eine Funktion **mehrere** Werte verändern muss – wie beim Tauschen.',
        },
        fehler: [
          { titel: 'Falsche Anzahl Argumente', code: `#include <iostream>

int groesser(int a, int b) {
    return a > b ? a : b;
}

int main() {
    std::cout << groesser(4) << std::endl;
    return 0;
}`, erklaerung: 'Die Funktion erwartet zwei Argumente, bekommt aber nur eins: `no matching function for call to \'groesser\'`. Aufruf und Definition müssen zusammenpassen.' },
          { titel: 'Zahl an eine Referenz übergeben', code: `#include <iostream>

void verdoppeln(int& x) {
    x = x * 2;
}

int main() {
    verdoppeln(5);
    return 0;
}`, erklaerung: 'Eine Referenz braucht eine **Variable**, die sie verändern kann. Die feste Zahl `5` lässt sich nicht verändern – der Compiler meldet einen Fehler.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Zwei Zahlen, drei Funktionen',
      dateien: ['cpp'],
      stdin: '4\n9',
      text: 'Schreibe drei Funktionen und nutze sie für zwei eingelesene Zahlen `a` und `b`:\n\n- `int groesser(int a, int b)` – liefert die größere Zahl\n- `double durchschnitt(int a, int b)` – liefert den genauen Durchschnitt\n- `void tauschen(int& a, int& b)` – vertauscht die Werte der beiden Variablen\n\nAusgabe für `4` und `9`:\n\n```\nGrößere Zahl: 9\nDurchschnitt: 6.5\nNach dem Tauschen: a = 9, b = 4\n```',
      anforderungen: [
        'Die drei Funktionen haben genau diese Namen und Parameter.',
        '`groesser` und `durchschnitt` liefern ihr Ergebnis mit `return`.',
        '`tauschen` arbeitet mit Referenzen `int&` und verändert die Variablen in `main`.',
        'Der Durchschnitt ist genau (kein Abschneiden wie bei `int / int`).',
      ],
      erlaubt: ['Funktionen mit Parametern', '`return`, Referenzen `&`', '`static_cast<double>`'],
      start: { cpp: `#include <iostream>

// Schreibe hier groesser, durchschnitt und tauschen

int main() {
    int a = 0;
    int b = 0;
    std::cout << "Erste Zahl: ";
    std::cin >> a;
    std::cout << "Zweite Zahl: ";
    std::cin >> b;

    // Nutze die drei Funktionen

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: '\\bint\\s+groesser\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', label: 'Funktion `int groesser(int a, int b)`' },
        { typ: 'cppSrc', muster: '\\bdouble\\s+durchschnitt\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', label: 'Funktion `double durchschnitt(int a, int b)`' },
        { typ: 'cppSrc', muster: '\\bvoid\\s+tauschen\\s*\\(\\s*int\\s*&\\s*\\w+\\s*,\\s*int\\s*&\\s*\\w+\\s*\\)', label: 'Funktion `void tauschen(int& a, int& b)` mit Referenzen' },
        { typ: 'cppSrc', muster: '\\btauschen\\s*\\(\\s*a\\s*,\\s*b\\s*\\)\\s*;', label: '`tauschen(a, b);` wird in `main` aufgerufen' },
        { typ: 'cppAusgabe', eingabe: '4\n9', erwartet: '^Größere Zahl: 9\\s*$[\\s\\S]*^Durchschnitt: 6\\.5\\s*$[\\s\\S]*^Nach dem Tauschen: a = 9, b = 4\\s*$', label: '4 und 9 → 9, 6.5, a = 9, b = 4' },
        { typ: 'cppAusgabe', eingabe: '10\n3', erwartet: '^Größere Zahl: 10\\s*$[\\s\\S]*^Durchschnitt: 6\\.5\\s*$[\\s\\S]*^Nach dem Tauschen: a = 3, b = 10\\s*$', label: '10 und 3 → 10, 6.5, a = 3, b = 10' },
        { typ: 'cppAusgabe', eingabe: '5\n5', erwartet: '^Größere Zahl: 5\\s*$[\\s\\S]*^Durchschnitt: 5\\s*$[\\s\\S]*^Nach dem Tauschen: a = 5, b = 5\\s*$', label: 'Gleiche Zahlen 5 und 5' },
        { typ: 'cppAusgabe', eingabe: '-2\n7', erwartet: '^Durchschnitt: 2\\.5\\s*$', label: '−2 und 7 → Durchschnitt 2.5 (genau)' },
      ],
      hilfen: [
        'Zwei Funktionen **berechnen** etwas und geben es zurück, eine **verändert** die beiden Variablen selbst. Welche braucht deshalb Referenzen? Und beim Tauschen: Was geht verloren, wenn du einfach `a = b;` schreibst?',
        'Tauschen braucht eine Hilfsvariable: `int merk = a; a = b; b = merk;`. Für den genauen Durchschnitt: `return (a + b) / 2.0;` oder `static_cast<double>(a + b) / 2`.',
        { text: 'Skelett:', code: `int groesser(int a, int b) {
    if (a > b) {
        return ___;
    }
    return ___;
}

double durchschnitt(int a, int b) {
    return ___;
}

void tauschen(int& a, int& b) {
    int merk = ___;
    a = ___;
    b = ___;
}

// in main:
std::cout << "Größere Zahl: " << groesser(a, b) << std::endl;
std::cout << "Durchschnitt: " << ___ << std::endl;
tauschen(a, b);
std::cout << "Nach dem Tauschen: a = " << a << ", b = " << b << std::endl;` },
        { text: 'Ein vergleichbares Programm – **Minimum und Zurücksetzen**:', code: `#include <iostream>

int kleiner(int x, int y) {
    if (x < y) {
        return x;
    }
    return y;
}

void zuruecksetzen(int& wert) {
    wert = 0;
}

int main() {
    int p = 7;
    int q = 3;
    std::cout << "Kleiner: " << kleiner(p, q) << std::endl;
    zuruecksetzen(p);
    std::cout << "p ist jetzt " << p << std::endl;
    return 0;
}`, erklaerung: '`kleiner` bekommt Kopien und liefert ein Ergebnis zurück. `zuruecksetzen` bekommt eine Referenz und verändert deshalb die Variable `p` in `main`.' },
      ],
      loesung: {
        cpp: `#include <iostream>

int groesser(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

double durchschnitt(int a, int b) {
    return (a + b) / 2.0;
}

void tauschen(int& a, int& b) {
    int merk = a;
    a = b;
    b = merk;
}

int main() {
    int a = 0;
    int b = 0;
    std::cout << "Erste Zahl: ";
    std::cin >> a;
    std::cout << "Zweite Zahl: ";
    std::cin >> b;

    std::cout << "Größere Zahl: " << groesser(a, b) << std::endl;
    std::cout << "Durchschnitt: " << durchschnitt(a, b) << std::endl;
    tauschen(a, b);
    std::cout << "Nach dem Tauschen: a = " << a << ", b = " << b << std::endl;
    return 0;
}`,
        erklaerung: '`groesser` und `durchschnitt` bekommen Kopien und liefern ihr Ergebnis mit `return`. Durch `2.0` wird als Kommazahl geteilt, deshalb ergibt (4 + 9) / 2.0 genau 6.5. `tauschen` braucht Referenzen, weil es die Variablen in `main` verändern soll; die Hilfsvariable `merk` verhindert, dass der erste Wert beim Überschreiben verloren geht. Hinweis: Die Parameternamen `a` und `b` in den Funktionen sind eigene Namen – sie haben nur zufällig dieselben Namen wie die Variablen in `main`.',
      },
    },
    zusatzaufgabe: {
      titel: 'Mehrere Ergebnisse',
      text: 'Schreibe `void minMax(int a, int b, int c, int& kleinste, int& groesste)`, die über Referenzen die kleinste und größte von drei Zahlen zurückgibt.',
      start: { cpp: `#include <iostream>

int main() {
    int k = 0;
    int g = 0;
    // minMax(7, 2, 9, k, g);
    std::cout << k << " " << g << std::endl;
    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `void plusEins(int x) {
    x = x + 1;
}
int main() {
    int n = 5;
    plusEins(n);
    std::cout << n << std::endl;
    return 0;
}`, sprache: 'cpp', optionen: ['`5`', '`6`', '`1`', 'Einen Fehler'], richtig: 0,
        erklaerung: 'Der Parameter ist eine Kopie. Nur die Kopie wird erhöht – n bleibt 5.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Und wenn die Funktion `void plusEins(int& x)` lautet?', optionen: ['`5`', '`6`', '`7`', 'Einen Fehler'], richtig: 1,
        erklaerung: 'Mit `&` ist x ein anderer Name für n – die Erhöhung wirkt auf das Original.' },
      { typ: 'mc', frage: 'Warum nutzt man für lange Texte oft `const std::string& text` als Parameter?', optionen: ['Damit der Text verändert werden kann', 'Damit nichts kopiert wird und der Text trotzdem geschützt ist', 'Weil std::string sonst nicht übergeben werden kann', 'Damit die Funktion schneller übersetzt wird'], richtig: 1,
        erklaerung: 'Die Referenz spart die Kopie, `const` verhindert Änderungen am Original.' },
      { typ: 'text', frage: 'Erkläre den Unterschied zwischen Übergabe als Wert und Übergabe als Referenz an einem eigenen Beispiel.',
        muster: 'Bei Übergabe als Wert bekommt die Funktion eine Kopie; Änderungen innerhalb der Funktion wirken sich nicht auf die Variable des Aufrufers aus. Bei Übergabe als Referenz (int&) arbeitet die Funktion mit dem Original. Beispiel: Eine Funktion schadenNehmen(int& leben, int schaden) zieht vom Leben-Wert des Spielers etwas ab – als Referenz, damit der Spieler danach wirklich weniger Leben hat. Der Schaden selbst wird als Wert übergeben, weil er nicht verändert werden muss.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine Funktion `verdoppeln`, die eine `int`-Variable über eine Referenz verdoppelt.', sprache: 'cpp', pruefen: ['void\\s+verdoppeln\\s*\\(\\s*int\\s*&\\s*(\\w+)\\s*\\)\\s*\\{', '(\\w+)\\s*(\\*=\\s*2|=\\s*\\1\\s*\\*\\s*2)\\s*;', '\\}'], muster: 'void verdoppeln(int& x) { x = x * 2; }',
        erklaerung: 'Das & hinter int macht x zu einer Referenz auf die übergebene Variable.', tipp: 'void name(int& x) { … }' },
    ],
    abschluss: {
      gelernt: ['Parameter stehen in der Definition, Argumente beim Aufruf – Anzahl und Typen müssen passen.', 'Standard ist die Übergabe als Kopie; Änderungen bleiben in der Funktion.', 'Mit `&` wird ein Parameter zur Referenz auf das Original.', '`const &` spart Kopien großer Werte und schützt sie vor Änderungen.'],
      begriffe: [
        { begriff: 'Parameter', erklaerung: 'Platzhalter in der Funktionsdefinition, z. B. `int a`.' },
        { begriff: 'Argument', erklaerung: 'Der konkrete Wert beim Aufruf, z. B. `4`.' },
        { begriff: 'Übergabe als Wert', erklaerung: 'Die Funktion bekommt eine Kopie.' },
        { begriff: 'Referenz', erklaerung: 'Ein zweiter Name für eine vorhandene Variable (`int&`).' },
        { begriff: 'const-Referenz', erklaerung: 'Referenz, über die nur gelesen werden darf.' },
      ],
      wiederholen: ['Erklären, warum `tauschen` eine Hilfsvariable braucht.'],
      bonus: 'Schreibe `void sortiereDrei(int& a, int& b, int& c)`, die drei Variablen aufsteigend sortiert – nur mit deiner Funktion `tauschen` und drei Vergleichen.',
      vorschau: 'Mit **C++ 11** speicherst du viele Werte gleichen Typs in **Arrays**.',
    },
  },
]);
