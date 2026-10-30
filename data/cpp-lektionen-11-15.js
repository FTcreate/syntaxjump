/* Lernbereich C++ – Lektionen 11 bis 15 (ausgearbeitet)
   Arrays, std::vector, std::string, Algorithmen der Standardbibliothek und std::map.
   C++-Code steht in Vorlagen-Strings ohne Backslashes – Zeilenumbrüche daher mit std::endl. */
CA.daten.lektionen([
  // ───────────────────────────────────────────────────────────── C++ 11
  {
    id: 'cp11', nr: 11, phase: 302, track: 'cpp', dauer: 35,
    titel: 'Arrays',
    ziel: 'Du speicherst mehrere Werte gleichen Typs in einem Array mit fester Größe, greifst über den Index ab 0 darauf zu und durchläufst es mit einer Schleife – ohne die Grenzen zu überschreiten.',
    warum: 'Sieben Temperaturen, zehn Spielfelder, 64 Schachfelder: Sobald es mehrere gleichartige Werte gibt, wären einzelne Variablen (`t1`, `t2`, `t3` …) unpraktisch. Arrays sind die einfachste Sammlung in C++ und die Grundlage, auf der auch `std::vector` und Strings aufbauen.',
    bezug: 'Die `for`-Schleife aus C++ 8 ist das perfekte Werkzeug für Arrays: Der Schleifenzähler wird zum Index.',
    erklaerung: [
      {
        titel: 'Ein Array anlegen',
        text: 'Ein Array hat einen Typ, einen Namen und eine **feste Größe** in eckigen Klammern:\n\n`int punkte[5] = {10, 20, 30, 40, 50};`\n\nAlle Elemente haben denselben Typ. Die Größe muss beim Übersetzen feststehen und kann sich danach nicht ändern.',
        analogie: 'Ein Array ist wie eine **Reihe nummerierter Schließfächer**: Es gibt genau so viele Fächer, wie beim Bau festgelegt wurden, und jedes hat eine Nummer – beginnend bei 0.',
      },
      {
        titel: 'Zugriff über den Index',
        text: '`punkte[0]` ist das **erste** Element, `punkte[4]` das **letzte** von fünf. Mit dem Index kannst du lesen und schreiben: `punkte[2] = 99;`.\n\nMit einer Schleife durchläufst du alle Elemente:',
        code: `int punkte[5] = {10, 20, 30, 40, 50};
int summe = 0;
for (int i = 0; i < 5; i++) {
    summe += punkte[i];
}
std::cout << summe << std::endl;    // 150`,
        sprache: 'cpp',
        achtung: 'C++ prüft die Grenzen **nicht**. `punkte[5]` liegt außerhalb des Arrays: Das Programm liest oder überschreibt fremden Speicher – oft ohne Fehlermeldung, mit falschen Ergebnissen oder einem Absturz. Die Schleife läuft deshalb mit `i < 5`, nicht `i <= 5`.',
      },
      {
        titel: 'Das Maximum suchen',
        text: 'Ein typisches Muster: Man merkt sich die Position des bisher größten Werts und vergleicht jedes Element damit.\n\n`int maxIndex = 0;` – dann in der Schleife `if (werte[i] > werte[maxIndex]) maxIndex = i;`\n\nWeil `>` nur bei einem **echt** größeren Wert umschaltet, gewinnt bei Gleichstand das erste Element.',
      },
    ],
    andersErklaert: 'Stell dir einen **Wochenplan an der Kühlschranktür** vor: sieben Kästchen nebeneinander, eins pro Tag. Statt sieben einzelne Zettel herumliegen zu haben, steht alles in einer Reihe – und du kannst mit dem Finger von links nach rechts darüberfahren (die Schleife).\n\nDie Besonderheit in C++: Das erste Kästchen hat die Nummer **0**. Montag ist `tag[0]`, Sonntag `tag[6]`. Ein Kästchen `tag[7]` gibt es nicht – wer dort etwas hinschreibt, kritzelt auf die Kühlschranktür daneben.',
    beispiele: [
      {
        titel: 'Noten auswerten',
        sprache: 'cpp',
        code: `#include <iostream>

int main() {
    int noten[6] = {2, 1, 3, 2, 4, 1};
    int einsen = 0;
    int summe = 0;
    for (int i = 0; i < 6; i++) {
        summe += noten[i];
        if (noten[i] == 1) {
            einsen++;
        }
    }
    std::cout << "Schnitt: " << summe / 6.0 << std::endl;
    std::cout << "Einsen: " << einsen << std::endl;
    std::cout << "Erste Note: " << noten[0] << std::endl;
    return 0;
}`,
        zeilen: {
          4: 'Ein Array mit sechs `int`-Werten, gleich mit Startwerten gefüllt.',
          7: 'Der Index läuft von 0 bis 5 – genau sechs Durchläufe.',
          8: '`noten[i]` ist das Element an Position `i`.',
          13: 'Durch `6.0` wird als Kommazahl geteilt (C++ 3): Schnitt 2.16667.',
          15: 'Das erste Element hat den Index **0**.',
        },
        variante: {
          titel: 'Variante: <= statt <',
          code: `#include <iostream>

int main() {
    int noten[6] = {2, 1, 3, 2, 4, 1};
    int einsen = 0;
    int summe = 0;
    for (int i = 0; i <= 6; i++) {
        summe += noten[i];
        if (noten[i] == 1) {
            einsen++;
        }
    }
    std::cout << "Schnitt: " << summe / 6.0 << std::endl;
    std::cout << "Einsen: " << einsen << std::endl;
    std::cout << "Erste Note: " << noten[0] << std::endl;
    return 0;
}`,
          erklaerung: 'Mit `i <= 6` liest die Schleife auch `noten[6]` – ein Element, das es nicht gibt. Was dort im Speicher steht, ist Zufall: Der Schnitt kann stimmen oder völlig falsch sein. Genau diese Fehler sind in C++ so tückisch.',
        },
        fehler: [
          { titel: 'Zu viele Startwerte', code: `#include <iostream>

int main() {
    int werte[3] = {1, 2, 3, 4};
    std::cout << werte[0] << std::endl;
    return 0;
}`, erklaerung: 'Das Array hat Platz für 3 Werte, bekommt aber 4. Hier passt der Compiler auf: `excess elements in array initializer`.' },
          { titel: 'Array als Ganzes ausgeben', code: `#include <iostream>

int main() {
    int werte[3] = {1, 2, 3};
    std::cout << werte << std::endl;
    return 0;
}`, still: true, erklaerung: 'Kein Fehler, aber statt `1 2 3` erscheint eine seltsame Zahl – die **Speicheradresse** des Arrays (mehr dazu in Phase 3). Arrays gibt man Element für Element mit einer Schleife aus.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Die Wetterwoche',
      dateien: ['cpp'],
      stdin: '18\n21\n19\n25\n23\n17\n24',
      text: 'Lies die Tageshöchsttemperaturen einer Woche ein – **sieben ganze Zahlen**, Montag bis Sonntag – und speichere sie in einem **Array**. Gib dann aus:\n\n```\nDurchschnitt: 21\nWärmster Tag: 4 (25 Grad)\nTage über 20 Grad: 4\n```\n\n- **Durchschnitt** als genaue Kommazahl\n- **Wärmster Tag** als Tagnummer 1–7 (Montag = 1); bei Gleichstand der **erste** dieser Tage\n- **Tage über 20 Grad**: echt größer als 20',
      anforderungen: [
        'Die Werte stehen in einem Array `int …[7]`.',
        'Einlesen und Auswerten mit `for`-Schleifen.',
        'Der Index wird für die Ausgabe in eine Tagnummer ab 1 umgerechnet.',
      ],
      erlaubt: ['Arrays, `for`', '`if`, Rechenoperatoren'],
      start: { cpp: `#include <iostream>

int main() {
    // 1. Array für 7 Temperaturen anlegen und einlesen

    // 2. Durchschnitt, wärmsten Tag und Tage über 20 Grad bestimmen

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: '\\bint\\s+\\w+\\s*\\[\\s*7\\s*\\]', label: 'Ein Array `int …[7]`' },
        { typ: 'cppSrc', muster: '\\bfor\\s*\\(', label: 'Verwendet eine `for`-Schleife' },
        { typ: 'cppAusgabe', eingabe: '18\n21\n19\n25\n23\n17\n24', erwartet: '^Durchschnitt: 21\\s*$[\\s\\S]*^Wärmster Tag: 4 \\(25 Grad\\)\\s*$[\\s\\S]*^Tage über 20 Grad: 4\\s*$', label: 'Woche 1: Durchschnitt 21, wärmster Tag 4 (25 Grad), 4 Tage über 20' },
        { typ: 'cppAusgabe', eingabe: '10\n12\n11\n13\n9\n10\n12', erwartet: '^Durchschnitt: 11\\s*$[\\s\\S]*^Wärmster Tag: 4 \\(13 Grad\\)\\s*$[\\s\\S]*^Tage über 20 Grad: 0\\s*$', label: 'Woche 2: kalte Woche, 0 Tage über 20' },
        { typ: 'cppAusgabe', eingabe: '15\n22\n22\n18\n19\n20\n21', erwartet: '^Durchschnitt: 19\\.5714\\s*$[\\s\\S]*^Wärmster Tag: 2 \\(22 Grad\\)\\s*$[\\s\\S]*^Tage über 20 Grad: 3\\s*$', label: 'Woche 3: genauer Schnitt 19.5714, Gleichstand → Tag 2, genau 20 zählt nicht' },
        { typ: 'cppAusgabe', eingabe: '30\n12\n12\n12\n12\n12\n30', erwartet: '^Wärmster Tag: 1 \\(30 Grad\\)\\s*$', label: 'Gleichstand am ersten und letzten Tag → Tag 1' },
      ],
      hilfen: [
        'Drei Teile: einlesen, durchgehen, ausgeben. Beim Durchgehen kannst du in **einer** Schleife gleichzeitig summieren, den wärmsten Tag merken und die warmen Tage zählen. Denk daran: Der Index beginnt bei 0, die Tagnummer bei 1.',
        '`int temp[7];` und `for (int i = 0; i < 7; i++) { std::cin >> temp[i]; }`. Für den wärmsten Tag `int maxIndex = 0;` und `if (temp[i] > temp[maxIndex]) maxIndex = i;`. Ausgabe der Tagnummer: `maxIndex + 1`. Durchschnitt: `summe / 7.0`.',
        { text: 'Skelett:', code: `int temp[7];
for (int i = 0; i < ___; i++) {
    std::cin >> temp[___];
}

int summe = 0;
int maxIndex = 0;
int warm = 0;
for (int i = 0; i < 7; i++) {
    summe += ___;
    if (temp[i] > temp[___]) {
        maxIndex = i;
    }
    if (___) {
        warm++;
    }
}
std::cout << "Durchschnitt: " << summe / ___ << std::endl;
std::cout << "Wärmster Tag: " << ___ << " (" << temp[maxIndex] << " Grad)" << std::endl;
std::cout << "Tage über 20 Grad: " << warm << std::endl;` },
        { text: 'Ein vergleichbares Programm – **Torschützen**:', code: `#include <iostream>

int main() {
    int tore[5];
    for (int i = 0; i < 5; i++) {
        std::cin >> tore[i];
    }
    int besterIndex = 0;
    int gesamt = 0;
    for (int i = 0; i < 5; i++) {
        gesamt += tore[i];
        if (tore[i] > tore[besterIndex]) {
            besterIndex = i;
        }
    }
    std::cout << "Gesamt: " << gesamt << std::endl;
    std::cout << "Bester Spieltag: " << besterIndex + 1 << std::endl;
    return 0;
}`, erklaerung: 'Erst einlesen, dann in einer Schleife summieren und das Maximum über seinen Index merken. Für die Ausgabe wird aus dem Index (ab 0) eine Nummer ab 1.' },
      ],
      loesung: {
        cpp: `#include <iostream>

int main() {
    int temp[7];
    std::cout << "Temperaturen: ";
    for (int i = 0; i < 7; i++) {
        std::cin >> temp[i];
    }

    int summe = 0;
    int maxIndex = 0;
    int warm = 0;
    for (int i = 0; i < 7; i++) {
        summe += temp[i];
        if (temp[i] > temp[maxIndex]) {
            maxIndex = i;
        }
        if (temp[i] > 20) {
            warm++;
        }
    }

    std::cout << "Durchschnitt: " << summe / 7.0 << std::endl;
    std::cout << "Wärmster Tag: " << maxIndex + 1 << " (" << temp[maxIndex] << " Grad)" << std::endl;
    std::cout << "Tage über 20 Grad: " << warm << std::endl;
    return 0;
}`,
        erklaerung: 'Die erste Schleife füllt das Array, die zweite wertet es aus. `maxIndex` merkt sich die **Position** des wärmsten Tages; weil nur bei `>` umgeschaltet wird, gewinnt bei Gleichstand der frühere Tag. Für die Ausgabe wird aus dem Index (0–6) mit `+ 1` die Tagnummer (1–7). `summe / 7.0` teilt als Kommazahl, deshalb erscheint 19.5714 statt 19.',
      },
    },
    zusatzaufgabe: {
      titel: 'Rückwärts ausgeben',
      text: 'Lies fünf Zahlen in ein Array und gib sie in umgekehrter Reihenfolge aus. Achte auf den Start- und Endwert des Index.',
      start: { cpp: `#include <iostream>

int main() {
    int zahlen[5];

    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Ein Array hat 10 Elemente. Welchen Index hat das **letzte**?', optionen: ['10', '9', '11', '1'], richtig: 1,
        erklaerung: 'Gezählt wird ab 0: Die Indizes gehen von 0 bis 9.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieser Code aus?', code: `int a[4] = {5, 10, 15, 20};
a[1] = a[0] + a[3];
std::cout << a[1] << std::endl;`, sprache: 'cpp', optionen: ['`10`', '`25`', '`15`', '`35`'], richtig: 1,
        erklaerung: 'a[0] ist 5, a[3] ist 20 – zusammen 25. Dieser Wert landet in a[1].' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Was ist an dieser Schleife gefährlich?', code: `int werte[5] = {1, 2, 3, 4, 5};
for (int i = 1; i <= 5; i++) {
    std::cout << werte[i] << std::endl;
}`, sprache: 'cpp', optionen: ['Nichts', 'Sie überspringt werte[0] und liest werte[5], das es nicht gibt', 'Sie gibt alles doppelt aus', 'Arrays darf man nicht in Schleifen nutzen'], richtig: 1,
        erklaerung: 'Richtig wäre `for (int i = 0; i < 5; i++)`. Der Zugriff auf werte[5] liest fremden Speicher.' },
      { typ: 'text', frage: 'Warum ist ein Zugriff außerhalb der Array-Grenzen in C++ besonders tückisch?',
        muster: 'Weil C++ die Grenzen nicht prüft und meist keine Fehlermeldung kommt. Das Programm liest einfach den Speicher daneben oder überschreibt dort andere Daten. Manchmal stimmt das Ergebnis zufällig, manchmal ist es falsch, manchmal stürzt das Programm ab – und das kann sich bei jedem Start ändern. Solche Fehler sind schwer zu finden und können sogar Sicherheitslücken sein.' },
      { typ: 'code', art: 'Praxis', frage: 'Lege ein Array `werte` mit den drei Zahlen 4, 8 und 15 an.', sprache: 'cpp', pruefen: ['int\\s+werte\\s*\\[\\s*3?\\s*\\]\\s*=\\s*\\{\\s*4\\s*,\\s*8\\s*,\\s*15\\s*\\}\\s*;'], muster: 'int werte[3] = {4, 8, 15};',
        erklaerung: 'Typ, Name, Größe in eckigen Klammern, Startwerte in geschweiften Klammern.', tipp: 'typ name[größe] = { … };' },
    ],
    abschluss: {
      gelernt: ['Ein Array speichert eine feste Anzahl Werte gleichen Typs.', 'Der Index beginnt bei 0; das letzte Element hat den Index Größe − 1.', 'Mit `for (int i = 0; i < n; i++)` durchläuft man alle Elemente.', 'C++ prüft Array-Grenzen nicht – Fehler bleiben oft unbemerkt.'],
      begriffe: [
        { begriff: 'Array', erklaerung: 'Feste Reihe von Werten gleichen Typs.' },
        { begriff: 'Index', erklaerung: 'Position eines Elements, beginnend bei 0.' },
        { begriff: 'Element', erklaerung: 'Ein einzelner Wert im Array.' },
        { begriff: 'Pufferüberlauf', erklaerung: 'Zugriff über das Ende eines Arrays hinaus.' },
      ],
      wiederholen: ['Erklären, warum in der Lösung `maxIndex + 1` ausgegeben wird.'],
      bonus: 'Ergänze den **kältesten** Tag und die **größte Temperaturänderung** zwischen zwei aufeinanderfolgenden Tagen. Für die Änderung vergleichst du `temp[i]` mit `temp[i + 1]` – wie weit darf `i` dann laufen?',
      vorschau: 'In **C++ 12** lernst du `std::vector` kennen: eine Liste, die beliebig wachsen kann – ohne feste Größe.',
    },
  },

  // ───────────────────────────────────────────────────────────── C++ 12
  {
    id: 'cp12', nr: 12, phase: 302, track: 'cpp', dauer: 35,
    titel: 'std::vector',
    ziel: 'Du verwaltest Listen variabler Länge mit `std::vector`: Elemente anhängen mit `push_back`, Größe mit `size()`, durchlaufen mit der bereichsbasierten `for`-Schleife – und Eingaben lesen, bis keine mehr kommen.',
    warum: 'Meist weiß man vorher nicht, wie viele Werte kommen: Einkaufslisten, Chatnachrichten, Spielstände. `std::vector` ist der wichtigste Container in C++ und in fast jedem C++-Programm zu finden. Wo andere Sprachen „Liste" sagen, sagt C++ „vector".',
    bezug: 'Ein `std::vector` funktioniert wie ein Array aus C++ 11 – Index ab 0, Zugriff mit `[]` –, kann aber wachsen und kennt seine eigene Größe.',
    erklaerung: [
      {
        titel: 'Einen Vektor anlegen und füllen',
        text: 'Für `std::vector` braucht man `#include <vector>`. Binde es immer selbst ein – auch wenn ein Programm manchmal ohne funktioniert, weil eine andere Bibliothek wie `<iostream>` sie zufällig mitbringt. Mit einem anderen Compiler bricht es dann. In spitzen Klammern steht, **welchen Typ** die Elemente haben:',
        code: `std::vector<int> punkte;          // leer
punkte.push_back(120);            // hinten anhängen
punkte.push_back(80);
std::cout << punkte.size() << std::endl;    // 2
std::cout << punkte[0] << std::endl;        // 120`,
        sprache: 'cpp',
        analogie: 'Ein `std::vector` ist wie eine **Ziehharmonika-Mappe**: Sie wird mit jedem neuen Blatt (`push_back`) dicker, und du kannst jederzeit nachzählen, wie viele Blätter drin sind (`size()`).',
      },
      {
        titel: 'Durchlaufen',
        text: 'Die **bereichsbasierte** `for`-Schleife geht jedes Element der Reihe nach durch – ohne Index:\n\n`for (int p : punkte) { std::cout << p << std::endl; }`\n\nBraucht man die Position (z. B. für eine Nummerierung), nimmt man die klassische Schleife mit `std::size_t i` – dem Typ, den auch `size()` liefert.',
        achtung: '`punkte[i]` prüft die Grenzen **nicht** (wie bei Arrays). `punkte.at(i)` prüft sie und bricht das Programm bei einem falschen Index ab – sicherer beim Lernen und Testen.',
      },
      {
        titel: 'Lesen, bis keine Eingabe mehr kommt',
        text: '`std::cin >> wort` ist selbst eine Bedingung: Sie ist **wahr**, wenn das Lesen geklappt hat, und **falsch**, wenn die Eingabe zu Ende ist. Damit lässt sich elegant lesen, bis ein Endwort kommt oder nichts mehr da ist:\n\n`while (std::cin >> wort && wort != "fertig") { … }`',
      },
    ],
    andersErklaert: 'Ein Array ist ein **Eierkarton** mit genau 10 Mulden – mehr passen nicht hinein. Ein `std::vector` ist ein **Einkaufskorb**: Du legst so lange Dinge hinein, wie du willst (`push_back`), und an der Kasse zählt jemand nach (`size()`).\n\nUnd das Einlesen? Das ist wie das **Auspacken einer Tüte**: Du greifst so lange hinein, bis du auf den Zettel „fertig" stößt – oder bis die Tüte leer ist. Beides muss dein Programm erkennen.',
    beispiele: [
      {
        titel: 'Messwerte sammeln',
        sprache: 'cpp',
        labor: { cpp: `#include <iostream>
#include <vector>

int main() {
    std::vector<double> werte;
    double x = 0;
    while (std::cin >> x) {
        werte.push_back(x);
    }
    double summe = 0;
    for (double w : werte) {
        summe += w;
    }
    std::cout << werte.size() << " Werte, Summe " << summe << std::endl;
    if (!werte.empty()) {
        std::cout << "Letzter Wert: " << werte.back() << std::endl;
    }
    return 0;
}` },
        code: `#include <iostream>
#include <vector>

int main() {
    std::vector<double> werte;
    double x = 0;
    while (std::cin >> x) {
        werte.push_back(x);
    }
    double summe = 0;
    for (double w : werte) {
        summe += w;
    }
    std::cout << werte.size() << " Werte, Summe " << summe << std::endl;
    if (!werte.empty()) {
        std::cout << "Letzter Wert: " << werte.back() << std::endl;
    }
    return 0;
}`,
        zeilen: {
          2: 'Ohne `#include <vector>` kennt der Compiler `std::vector` nicht.',
          5: 'Ein leerer Vektor für Kommazahlen.',
          7: 'Lesen, solange Zahlen kommen. Ist die Eingabe zu Ende, wird die Bedingung falsch.',
          8: 'Jeder gelesene Wert wird hinten angehängt.',
          11: 'Bereichsbasierte `for`-Schleife: `w` ist nacheinander jedes Element.',
          15: '`empty()` prüft, ob der Vektor leer ist; `back()` liefert das letzte Element.',
        },
        variante: {
          titel: 'Variante: back() ohne Prüfung',
          code: `#include <iostream>
#include <vector>

int main() {
    std::vector<double> werte;
    double x = 0;
    while (std::cin >> x) {
        werte.push_back(x);
    }
    double summe = 0;
    for (double w : werte) {
        summe += w;
    }
    std::cout << werte.size() << " Werte, Summe " << summe << std::endl;
    std::cout << "Letzter Wert: " << werte.back() << std::endl;
    return 0;
}`,
          erklaerung: 'Ohne die Prüfung mit `empty()` wird `back()` auch bei einem leeren Vektor aufgerufen – das ist undefiniertes Verhalten. Lass das Eingabefeld leer und probiere es aus: Es kommt Unsinn oder ein Absturz.',
        },
        fehler: [
          { titel: 'Zugriff hinter das Ende', code: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> zahlen = {4, 8, 15};
    std::cout << zahlen.at(3) << std::endl;
    return 0;
}`, erklaerung: 'Der Vektor hat nur die Positionen 0 bis 2. `at(3)` bemerkt das und bricht das Programm ab – im Labor erscheint „Programmabbruch". Mit `zahlen[3]` gäbe es keine Prüfung, sondern einen unvorhersehbaren Wert.' },
          { titel: 'Falscher Typ angehängt', code: `#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<int> zahlen;
    std::string text = "zehn";
    zahlen.push_back(text);
    return 0;
}`, erklaerung: 'Ein `std::vector<int>` nimmt nur ganze Zahlen. Einen Text anzuhängen meldet der Compiler als Fehler.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Die Einkaufsliste',
      dateien: ['cpp'],
      stdin: 'Milch\nBrot\nÄpfel\nfertig',
      text: 'Schreibe eine Einkaufsliste. Das Programm liest Artikel (je ein Wort) ein, bis das Wort `fertig` kommt – **oder** bis die Eingabe zu Ende ist. Gib danach die Anzahl und die nummerierte Liste aus:\n\n```\nArtikel: 3\n1. Milch\n2. Brot\n3. Äpfel\n```\n\nIst die Liste leer, erscheint statt der Nummerierung: `Die Liste ist leer.`',
      anforderungen: [
        'Die Artikel werden in einem `std::vector<std::string>` gespeichert.',
        'Neue Artikel werden mit `push_back` angehängt.',
        'Die Anzahl kommt aus `size()`.',
        'Das Programm endet auch ohne `fertig`, wenn keine Eingabe mehr kommt.',
      ],
      erlaubt: ['`std::vector`, `push_back`, `size()`, `empty()`', '`while`, `for`'],
      start: { cpp: `#include <iostream>
#include <string>
#include <vector>

int main() {
    // Artikel einlesen, bis "fertig" kommt oder die Eingabe endet

    // Anzahl und nummerierte Liste ausgeben

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: 'std::vector\\s*<\\s*std::string\\s*>', label: 'Ein `std::vector<std::string>`' },
        { typ: 'cppSrc', muster: '\\.push_back\\s*\\(', label: 'Verwendet `push_back`' },
        { typ: 'cppSrc', muster: '\\.size\\s*\\(\\s*\\)', label: 'Verwendet `size()`' },
        { typ: 'cppAusgabe', eingabe: 'Milch\nBrot\nÄpfel\nfertig', erwartet: '^Artikel: 3\\s*$\\s*^1\\. Milch\\s*$\\s*^2\\. Brot\\s*$\\s*^3\\. Äpfel\\s*$', label: 'Milch, Brot, Äpfel → `Artikel: 3` und nummerierte Liste' },
        { typ: 'cppAusgabe', eingabe: 'fertig', erwartet: '^Artikel: 0\\s*$[\\s\\S]*^Die Liste ist leer\\.\\s*$', label: 'Nur `fertig` → `Artikel: 0` und `Die Liste ist leer.`' },
        { typ: 'cppAusgabe', eingabe: 'Tee\nfertig\nKaffee', erwartet: '^Artikel: 1\\s*$\\s*^1\\. Tee\\s*$', label: 'Nach `fertig` wird nichts mehr gelesen' },
        { typ: 'cppAusgabe', eingabe: 'Tee\nfertig\nKaffee', erwartet: 'Kaffee', nicht: true, label: '`Kaffee` nach `fertig` erscheint nicht' },
        { typ: 'cppAusgabe', eingabe: 'Saft\nWasser', erwartet: '^Artikel: 2\\s*$\\s*^1\\. Saft\\s*$\\s*^2\\. Wasser\\s*$', label: 'Ohne `fertig`: Programm endet trotzdem mit 2 Artikeln' },
      ],
      hilfen: [
        'Die Leseschleife braucht zwei Abbruchgründe: das Wort `fertig` und das Ende der Eingabe. Beides lässt sich in einer einzigen `while`-Bedingung prüfen. Für die Nummerierung brauchst du die Position – also die klassische `for`-Schleife.',
        '`while (std::cin >> artikel && artikel != "fertig") { liste.push_back(artikel); }`. Danach `if (liste.empty())` für die leere Liste, sonst `for (std::size_t i = 0; i < liste.size(); i++)` und `i + 1` als Nummer.',
        { text: 'Skelett:', code: `std::vector<std::string> liste;
std::string artikel;
while (std::cin >> artikel && artikel != "___") {
    liste.___(artikel);
}
std::cout << "Artikel: " << liste.___() << std::endl;
if (liste.___()) {
    std::cout << "Die Liste ist leer." << std::endl;
} else {
    for (std::size_t i = 0; i < liste.size(); i++) {
        std::cout << ___ << ". " << liste[i] << std::endl;
    }
}` },
        { text: 'Ein vergleichbares Programm – **Gästeliste**:', code: `#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> gaeste;
    std::string name;
    while (std::cin >> name && name != "ende") {
        gaeste.push_back(name);
    }
    std::cout << "Gäste: " << gaeste.size() << std::endl;
    for (std::size_t i = 0; i < gaeste.size(); i++) {
        std::cout << i + 1 << ") " << gaeste[i] << std::endl;
    }
    return 0;
}`, erklaerung: 'Die Bedingung `std::cin >> name && name != "ende"` beendet die Schleife beim Endwort **und** am Ende der Eingabe. Die Nummerierung entsteht aus dem Index plus 1.' },
      ],
      loesung: {
        cpp: `#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> liste;
    std::string artikel;
    std::cout << "Artikel (Ende mit fertig): ";
    while (std::cin >> artikel && artikel != "fertig") {
        liste.push_back(artikel);
    }

    std::cout << "Artikel: " << liste.size() << std::endl;
    if (liste.empty()) {
        std::cout << "Die Liste ist leer." << std::endl;
    } else {
        for (std::size_t i = 0; i < liste.size(); i++) {
            std::cout << i + 1 << ". " << liste[i] << std::endl;
        }
    }
    return 0;
}`,
        erklaerung: '`std::cin >> artikel` ist falsch, sobald die Eingabe zu Ende ist; `artikel != "fertig"` stoppt beim Endwort. Zusammen mit `&&` endet die Schleife in beiden Fällen – ohne die erste Bedingung liefe das Programm bei fehlendem `fertig` endlos. Der Index `i` ist vom Typ `std::size_t`, weil `size()` diesen Typ liefert; für die Anzeige wird `i + 1` ausgegeben.',
      },
    },
    zusatzaufgabe: {
      titel: 'Doppelte Artikel',
      text: 'Erweitere die Liste: Steht ein Artikel schon drin, wird er nicht noch einmal angehängt, sondern es erscheint `Milch steht schon auf der Liste.`',
      start: { cpp: `#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> liste;

    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieser Code aus?', code: `std::vector<int> v;
v.push_back(7);
v.push_back(3);
v.push_back(9);
std::cout << v.size() << " " << v[1] << std::endl;`, sprache: 'cpp', optionen: ['`3 7`', '`3 3`', '`2 3`', '`3 9`'], richtig: 1,
        erklaerung: 'Drei Elemente; v[1] ist das zweite – die 3.' },
      { typ: 'mc', frage: 'Was unterscheidet `v.at(i)` von `v[i]`?', optionen: ['at ist schneller', 'at prüft, ob der Index gültig ist', 'at liefert immer das erste Element', 'Es gibt keinen Unterschied'], richtig: 1,
        erklaerung: 'at() prüft die Grenzen und bricht bei einem ungültigen Index ab; [] prüft nicht.' },
      { typ: 'mc', frage: 'Wann ist `while (std::cin >> x)` falsch?', optionen: ['Wenn x gleich 0 ist', 'Wenn das Lesen nicht klappt, z. B. am Ende der Eingabe', 'Nie', 'Nach genau 10 Durchläufen'], richtig: 1,
        erklaerung: 'Der Leseausdruck ist wahr, solange erfolgreich gelesen wurde – egal welcher Wert.' },
      { typ: 'text', frage: 'Wann würdest du ein Array und wann einen `std::vector` verwenden?',
        muster: 'Ein Array nehme ich, wenn die Anzahl beim Schreiben des Programms feststeht und sich nie ändert, zum Beispiel sieben Wochentage. Einen std::vector nehme ich, wenn die Anzahl erst beim Ausführen bekannt ist oder sich ändert, zum Beispiel bei einer Einkaufsliste. In modernem C++ ist std::vector meist die bessere Wahl, weil er seine Größe kennt und wachsen kann.' },
      { typ: 'code', art: 'Praxis', frage: 'Hänge die Zahl 4 an den Vektor `zahlen` an.', sprache: 'cpp', pruefen: ['zahlen\\.push_back\\s*\\(\\s*4\\s*\\)\\s*;'], muster: 'zahlen.push_back(4);',
        erklaerung: 'push_back hängt ein Element hinten an.', tipp: 'vektor.push_back(wert);' },
    ],
    abschluss: {
      gelernt: ['`std::vector<typ>` ist eine Liste, die wachsen kann (`#include <vector>`).', '`push_back` hängt an, `size()` zählt, `empty()` prüft auf leer.', 'Bereichsbasierte `for`-Schleife für alle Elemente, klassische Schleife mit `std::size_t`, wenn man den Index braucht.', '`while (std::cin >> x && …)` liest bis zum Endwort oder Ende der Eingabe.'],
      begriffe: [
        { begriff: 'std::vector', erklaerung: 'Dynamische Liste aus der Standardbibliothek.' },
        { begriff: 'Container', erklaerung: 'Objekt, das mehrere Elemente verwaltet.' },
        { begriff: 'push_back', erklaerung: 'Hängt ein Element hinten an.' },
        { begriff: 'Template-Argument', erklaerung: 'Der Typ in spitzen Klammern, z. B. `<int>`.' },
      ],
      wiederholen: ['Erklären, warum die Leseschleife zwei Bedingungen braucht.'],
      bonus: 'Gib die Einkaufsliste zusätzlich **rückwärts** aus und finde den **längsten** Artikelnamen. Tipp: `liste[i].length()` liefert die Länge eines Textes – mehr dazu in C++ 13.',
      vorschau: 'In **C++ 13** bearbeitest du Texte mit `std::string`: Teile herausschneiden, Buchstaben umwandeln, zusammensetzen.',
    },
  },

  // ───────────────────────────────────────────────────────────── C++ 13
  {
    id: 'cp13', nr: 13, phase: 302, track: 'cpp', dauer: 40,
    titel: 'Texte mit std::string',
    ziel: 'Du bearbeitest Texte mit `std::string`: Länge, einzelne Zeichen, Teile mit `substr`, Zusammensetzen mit `+` und Umwandeln mit `std::tolower` und `std::toupper`.',
    warum: 'Benutzernamen, Dateinamen, Kürzel, Suchbegriffe: Texte müssen ständig vereinheitlicht und zerlegt werden. Wer `std::string` sicher beherrscht, kann Eingaben säubern, Formate erzeugen und Daten auswerten.',
    bezug: 'Ein `std::string` verhält sich in vielem wie ein `std::vector` aus Zeichen (C++ 12): `size()`, Zugriff mit `[]`, Durchlaufen mit `for`.',
    erklaerung: [
      {
        titel: 'Länge und einzelne Zeichen',
        text: '- `text.length()` (oder `text.size()`) – Anzahl der Zeichen\n- `text[0]` – das erste Zeichen, ein `char`\n- `text + "!"` – Texte zusammensetzen\n- `text.substr(start, laenge)` – ein Teil des Textes; `start` zählt **ab 0**',
        code: `std::string name = "Lovelace";
std::cout << name.length() << std::endl;        // 8
std::cout << name[0] << std::endl;              // L
std::cout << name.substr(0, 4) << std::endl;    // Love`,
        sprache: 'cpp',
        analogie: 'Ein `std::string` ist wie eine **Perlenkette aus Buchstaben**, jede Perle mit einer Nummer ab 0. `substr` schneidet ein Stück heraus, `+` knüpft zwei Ketten zusammen.',
      },
      {
        titel: 'Groß und klein',
        text: '`std::tolower(c)` und `std::toupper(c)` aus `<cctype>` wandeln **ein einzelnes Zeichen** um. Für einen ganzen Text geht man jedes Zeichen mit einer Referenz durch:\n\n`for (char& c : text) { c = std::tolower(c); }`\n\nDas `&` sorgt dafür, dass die Zeichen im Text selbst verändert werden – wie bei den Referenzen aus C++ 10.',
        achtung: 'Umlaute wie `ä` bestehen intern aus **zwei** Bytes. `std::tolower` und `length()` arbeiten byteweise: `"Äpfel".length()` ist 6, und `Ä` wird nicht zu `ä`. Für solche Fälle gibt es eigene Bibliotheken – in dieser Lektion bleiben wir bei Buchstaben ohne Umlaute.',
      },
      {
        titel: 'Vorsicht bei substr',
        text: 'Ist der Text kürzer als gewünscht, liefert `substr` einfach so viel, wie da ist: `"Li".substr(0, 3)` ergibt `"Li"`. Liegt aber schon der **Start** hinter dem Ende, bricht das Programm ab.',
      },
    ],
    andersErklaert: 'Stell dir vor, du stellst **Namensschilder für ein Klassentreffen** her:\n\n- Die Initialen nimmst du vom ersten Buchstaben jedes Namens – `vorname[0]`.\n- Für den Benutzernamen klebst du Vor- und Nachname mit einem Punkt zusammen und schreibst alles klein – `+` und `tolower`.\n- Für das Kürzel schneidest du die ersten drei Buchstaben des Nachnamens ab und schreibst sie groß – `substr` und `toupper`.\n\nGenau diese drei Handgriffe übst du in der Aufgabe.',
    beispiele: [
      {
        titel: 'Ein Dateiname entsteht',
        sprache: 'cpp',
        code: `#include <cctype>
#include <iostream>
#include <string>

int main() {
    std::string titel = "Mein Referat";
    std::string datei = titel + ".txt";
    for (char& c : datei) {
        if (c == ' ') {
            c = '_';
        } else {
            c = std::tolower(c);
        }
    }
    std::cout << datei << std::endl;
    std::cout << "Länge: " << datei.length() << std::endl;
    std::cout << "Endung: " << datei.substr(datei.length() - 4) << std::endl;
    return 0;
}`,
        zeilen: {
          1: '`<cctype>` enthält `std::tolower` und `std::toupper`.',
          7: 'Texte werden mit `+` zusammengesetzt.',
          8: 'Jedes Zeichen per **Referenz**: Änderungen landen im Text selbst.',
          9: 'Einzelne Zeichen stehen in **einfachen** Anführungszeichen.',
          15: 'Ausgabe: `mein_referat.txt`.',
          17: '`substr` mit nur einem Wert liefert alles ab dieser Position: `.txt`.',
        },
        variante: {
          titel: 'Variante: ohne &',
          code: `#include <cctype>
#include <iostream>
#include <string>

int main() {
    std::string titel = "Mein Referat";
    std::string datei = titel + ".txt";
    for (char c : datei) {
        if (c == ' ') {
            c = '_';
        } else {
            c = std::tolower(c);
        }
    }
    std::cout << datei << std::endl;
    std::cout << "Länge: " << datei.length() << std::endl;
    std::cout << "Endung: " << datei.substr(datei.length() - 4) << std::endl;
    return 0;
}`,
          erklaerung: 'Ohne `&` ist `c` nur eine **Kopie** des Zeichens. Die Kopie wird verändert, der Text bleibt `Mein Referat.txt`. Derselbe Unterschied wie bei Parametern in C++ 10.',
        },
        fehler: [
          { titel: 'Zeichen in doppelten Anführungszeichen', code: `#include <iostream>
#include <string>

int main() {
    std::string text = "Hallo";
    if (text[0] == "H") {
        std::cout << "Beginnt mit H" << std::endl;
    }
    return 0;
}`, erklaerung: '`text[0]` ist ein einzelnes Zeichen (`char`), `"H"` aber ein Text. Der Vergleich ist so nicht erlaubt; richtig ist `\'H\'` mit einfachen Anführungszeichen.' },
          { titel: 'Zwei Textliterale addieren', code: `#include <iostream>
#include <string>

int main() {
    std::string gruss = "Hallo, " + "Welt";
    std::cout << gruss << std::endl;
    return 0;
}`, erklaerung: 'Zwei Texte in Anführungszeichen sind noch keine `std::string`-Objekte und lassen sich nicht mit `+` verbinden – der Compiler meldet einen Fehler. Mindestens eine Seite muss ein `std::string` sein, z. B. `std::string("Hallo, ") + "Welt"`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Benutzernamen-Generator',
      dateien: ['cpp'],
      stdin: 'Ada\nLovelace',
      text: 'Lies einen **Vornamen** und einen **Nachnamen** ein (je ein Wort, ohne Umlaute) und erzeuge daraus:\n\n```\nInitialen: A.L.\nBenutzername: ada.lovelace\nLänge: 12\nKürzel: LOV\n```\n\n- **Initialen**: erster Buchstabe jedes Namens mit Punkt\n- **Benutzername**: Vorname, Punkt, Nachname – alles kleingeschrieben\n- **Länge**: Anzahl der Zeichen des Benutzernamens\n- **Kürzel**: die ersten drei Buchstaben des Nachnamens, großgeschrieben (bei kürzeren Nachnamen entsprechend weniger)',
      anforderungen: [
        'Der Benutzername entsteht mit `+` aus Vorname, `"."` und Nachname.',
        'Klein- und Großschreibung mit `std::tolower` und `std::toupper`.',
        'Das Kürzel entsteht mit `substr`.',
        'Die Länge kommt aus `length()` oder `size()`.',
      ],
      erlaubt: ['`std::string`, `length()`, `substr`, `+`, `[]`', '`std::tolower`, `std::toupper` aus `<cctype>`', '`for (char& c : text)`'],
      start: { cpp: `#include <cctype>
#include <iostream>
#include <string>

int main() {
    std::string vorname;
    std::string nachname;
    std::cout << "Vorname: ";
    std::cin >> vorname;
    std::cout << "Nachname: ";
    std::cin >> nachname;

    // Initialen, Benutzername, Länge und Kürzel ausgeben

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: '\\.substr\\s*\\(', label: 'Verwendet `substr`' },
        { typ: 'cppSrc', muster: '\\btolower\\s*\\(', label: 'Verwendet `std::tolower`' },
        { typ: 'cppSrc', muster: '\\btoupper\\s*\\(', label: 'Verwendet `std::toupper`' },
        { typ: 'cppSrc', muster: '\\.(length|size)\\s*\\(\\s*\\)', label: 'Verwendet `length()` oder `size()`' },
        { typ: 'cppAusgabe', eingabe: 'Ada\nLovelace', erwartet: '^Initialen: A\\.L\\.\\s*$\\s*^Benutzername: ada\\.lovelace\\s*$\\s*^Länge: 12\\s*$\\s*^Kürzel: LOV\\s*$', label: 'Ada Lovelace → A.L., ada.lovelace, 12, LOV' },
        { typ: 'cppAusgabe', eingabe: 'Alan\nTuring', erwartet: '^Initialen: A\\.T\\.\\s*$\\s*^Benutzername: alan\\.turing\\s*$\\s*^Länge: 11\\s*$\\s*^Kürzel: TUR\\s*$', label: 'Alan Turing → A.T., alan.turing, 11, TUR' },
        { typ: 'cppAusgabe', eingabe: 'MAX\nMUSTER', erwartet: '^Benutzername: max\\.muster\\s*$[\\s\\S]*^Kürzel: MUS\\s*$', label: 'Großgeschriebene Eingabe → Benutzername trotzdem klein' },
        { typ: 'cppAusgabe', eingabe: 'Bo\nLi', erwartet: '^Initialen: B\\.L\\.\\s*$\\s*^Benutzername: bo\\.li\\s*$\\s*^Länge: 5\\s*$\\s*^Kürzel: LI\\s*$', label: 'Kurzer Nachname `Li` → Kürzel `LI` (kein Absturz)' },
      ],
      hilfen: [
        'Vier getrennte Ausgaben. Für die Initialen brauchst du je das erste Zeichen. Für den Benutzernamen erst zusammensetzen, dann jedes Zeichen umwandeln. Für das Kürzel erst ausschneiden, dann jedes Zeichen umwandeln.',
        'Initialen: `vorname[0] << "." << nachname[0] << "."`. Benutzername: `std::string benutzer = vorname + "." + nachname;` und `for (char& c : benutzer) { c = std::tolower(c); }`. Kürzel: `std::string kuerzel = nachname.substr(0, 3);` und dasselbe mit `std::toupper`.',
        { text: 'Skelett:', code: `std::cout << "Initialen: " << vorname[___] << "." << nachname[___] << "." << std::endl;

std::string benutzer = vorname + ___ + nachname;
for (char& c : benutzer) {
    c = std::___(c);
}
std::cout << "Benutzername: " << benutzer << std::endl;
std::cout << "Länge: " << benutzer.___() << std::endl;

std::string kuerzel = nachname.substr(___, ___);
for (char& c : kuerzel) {
    c = std::___(c);
}
std::cout << "Kürzel: " << kuerzel << std::endl;` },
        { text: 'Ein vergleichbares Programm – **Hashtag-Generator**:', code: `#include <cctype>
#include <iostream>
#include <string>

int main() {
    std::string wort;
    std::cin >> wort;
    std::string tag = "#" + wort;
    for (char& c : tag) {
        c = std::tolower(c);
    }
    std::cout << tag << " (" << tag.length() << " Zeichen)" << std::endl;
    std::cout << "Anfang: " << wort.substr(0, 2) << std::endl;
    return 0;
}`, erklaerung: 'Zusammensetzen mit `+`, umwandeln Zeichen für Zeichen per Referenz, Länge mit `length()` und einen Teil mit `substr` herausschneiden.' },
      ],
      loesung: {
        cpp: `#include <cctype>
#include <iostream>
#include <string>

int main() {
    std::string vorname;
    std::string nachname;
    std::cout << "Vorname: ";
    std::cin >> vorname;
    std::cout << "Nachname: ";
    std::cin >> nachname;

    std::cout << "Initialen: " << vorname[0] << "." << nachname[0] << "." << std::endl;

    std::string benutzer = vorname + "." + nachname;
    for (char& c : benutzer) {
        c = std::tolower(c);
    }
    std::cout << "Benutzername: " << benutzer << std::endl;
    std::cout << "Länge: " << benutzer.length() << std::endl;

    std::string kuerzel = nachname.substr(0, 3);
    for (char& c : kuerzel) {
        c = std::toupper(c);
    }
    std::cout << "Kürzel: " << kuerzel << std::endl;
    return 0;
}`,
        erklaerung: '`vorname[0]` ist das erste Zeichen. Der Benutzername wird mit `+` zusammengesetzt und dann Zeichen für Zeichen kleingeschrieben – das `&` in der Schleife sorgt dafür, dass die Zeichen im Text selbst verändert werden. `substr(0, 3)` liefert höchstens drei Zeichen; bei `Li` sind es eben zwei. Die Initialen stimmen auch bei `MAX`, weil dort nur das erste Zeichen ausgegeben wird.',
      },
    },
    zusatzaufgabe: {
      titel: 'Palindrom-Prüfer',
      text: 'Lies ein Wort ein und prüfe, ob es vorwärts und rückwärts gleich ist (z. B. `Otto`, `Rentner`). Groß- und Kleinschreibung sollen keine Rolle spielen.',
      start: { cpp: `#include <cctype>
#include <iostream>
#include <string>

int main() {
    std::string wort;
    std::cin >> wort;

    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was liefert `std::string("Programm").substr(3, 4)`?', optionen: ['`"gram"`', '`"ogra"`', '`"Prog"`', '`"ramm"`'], richtig: 0,
        erklaerung: 'Start bei Index 3 (das g), vier Zeichen: gram.' },
      { typ: 'mc', frage: 'Warum steht in `for (char& c : text)` ein `&`?', optionen: ['Weil Zeichen immer Referenzen sind', 'Damit Änderungen an c den Text selbst verändern', 'Damit die Schleife schneller zählt', 'Ohne & lässt sich der Code nicht übersetzen'], richtig: 1,
        erklaerung: 'Ohne & ist c eine Kopie – Änderungen gingen verloren.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum lässt sich diese Zeile nicht übersetzen?', code: `std::string s = "Hallo, " + "Welt";`, sprache: 'cpp', optionen: ['Es fehlt ein Semikolon', 'Zwei Textliterale können nicht mit + verbunden werden', 'Komma ist in Texten verboten', 'std::string braucht runde Klammern'], richtig: 1,
        erklaerung: 'Mindestens eine Seite muss ein std::string sein, z. B. std::string("Hallo, ") + "Welt".' },
      { typ: 'text', frage: 'Warum sollte man Benutzernamen beim Anlegen kleinschreiben?',
        muster: 'Damit dieselbe Person nicht als zwei verschiedene Nutzer gilt: „Ada.Lovelace" und „ada.lovelace" sollen derselbe Name sein. Einheitlich kleingeschriebene Namen lassen sich zuverlässig vergleichen, suchen und auf Doppelungen prüfen. Außerdem vermeidet man Verwechslungen beim Anmelden.' },
      { typ: 'code', art: 'Praxis', frage: 'Speichere die ersten drei Zeichen des Strings `text` in einer neuen Variable `kurz`.', sprache: 'cpp', pruefen: ['std::string\\s+kurz\\s*=\\s*text\\.substr\\s*\\(\\s*0\\s*,\\s*3\\s*\\)\\s*;'], muster: 'std::string kurz = text.substr(0, 3);',
        erklaerung: 'substr(0, 3) startet beim ersten Zeichen und nimmt drei.', tipp: 'text.substr(start, länge)' },
    ],
    abschluss: {
      gelernt: ['`length()`, `[]`, `+` und `substr(start, länge)` – gezählt wird ab 0.', '`std::tolower` und `std::toupper` aus `<cctype>` wandeln einzelne Zeichen um.', 'Mit `for (char& c : text)` verändert man jedes Zeichen im Text selbst.', 'Einzelne Zeichen in `\'…\'`, Texte in `"…"`; Umlaute bestehen aus mehreren Bytes.'],
      begriffe: [
        { begriff: 'std::string', erklaerung: 'Text-Datentyp der Standardbibliothek.' },
        { begriff: 'char', erklaerung: 'Ein einzelnes Zeichen.' },
        { begriff: 'substr', erklaerung: 'Liefert einen Teil eines Textes.' },
        { begriff: 'Normalisieren', erklaerung: 'Texte vereinheitlichen, z. B. alles klein.' },
      ],
      wiederholen: ['Erklären, warum `"Bo"` und `"Li"` keinen Absturz bei `substr(0, 3)` auslösen.'],
      bonus: 'Erzeuge eine E-Mail-Adresse `a.lovelace@schule.test` aus dem ersten Buchstaben des Vornamens und dem ganzen Nachnamen – alles klein.',
      vorschau: 'In **C++ 14** sortierst, suchst und zählst du mit fertigen **Algorithmen** aus `<algorithm>` – ohne eigene Schleifen.',
    },
  },

  // ───────────────────────────────────────────────────────────── C++ 14
  {
    id: 'cp14', nr: 14, phase: 302, track: 'cpp', dauer: 35,
    titel: 'Algorithmen der Standardbibliothek',
    ziel: 'Du sortierst, suchst und zählst mit `std::sort`, `std::find`, `std::count` und `std::max_element` aus `<algorithm>` – und verstehst, was `begin()` und `end()` bedeuten.',
    warum: 'Sortieren und Suchen braucht fast jedes Programm. Die Standardbibliothek hat dafür erprobte, schnelle Algorithmen. Wer sie kennt, schreibt kürzeren Code mit weniger Fehlern – und erkennt sie in fremdem C++-Code sofort wieder.',
    bezug: 'Bisher hast du für Maximum und Zählen eigene Schleifen geschrieben (C++ 11). Diese Algorithmen erledigen genau das – mit einem einzigen Aufruf auf einem `std::vector` aus C++ 12.',
    erklaerung: [
      {
        titel: 'begin() und end()',
        text: 'Algorithmen arbeiten auf einem **Bereich**, der durch Anfang und Ende festgelegt wird:\n\n- `v.begin()` zeigt auf das erste Element\n- `v.end()` zeigt **hinter** das letzte Element\n\nSo kann ein Algorithmus mit jedem Container arbeiten – Vektor, Array oder String.',
        analogie: '`begin()` und `end()` sind wie **zwei Lesezeichen in einem Buch**: eins vor der ersten Seite, die gelesen werden soll, eins direkt hinter der letzten. Alles dazwischen wird bearbeitet.',
      },
      {
        titel: 'Sortieren, suchen, zählen',
        text: '- `std::sort(v.begin(), v.end());` – aufsteigend sortieren\n- `std::sort(v.begin(), v.end(), std::greater<int>());` – absteigend (dafür `<functional>`)\n- `std::find(v.begin(), v.end(), x)` – sucht `x`; liefert `v.end()`, wenn nichts gefunden wurde\n- `std::count(v.begin(), v.end(), x)` – wie oft `x` vorkommt\n- `*std::max_element(v.begin(), v.end())` – der größte Wert',
        code: `std::vector<int> v = {5, 2, 9, 2};
std::sort(v.begin(), v.end());                    // 2 2 5 9
bool da = std::find(v.begin(), v.end(), 9) != v.end();   // true
int zweien = std::count(v.begin(), v.end(), 2);           // 2`,
        sprache: 'cpp',
        achtung: '`std::find` liefert keinen Wahrheitswert, sondern eine **Position**. Ob etwas gefunden wurde, prüft man mit `!= v.end()`. Und `*` vor `std::max_element` holt den Wert an der gefundenen Position – bei einem leeren Vektor darf man das nicht tun.',
      },
    ],
    andersErklaert: 'Stell dir eine **Kartei mit Spielständen** vor. Früher hast du sie von Hand durchgeblättert, um den höchsten Wert zu finden oder zu zählen, wie oft eine Zahl vorkommt. Die Standardbibliothek ist wie eine **Sortiermaschine im Büro**: Du legst den Stapel hinein (von `begin()` bis `end()`), drückst „Sortieren", „Suchen" oder „Zählen" – fertig.\n\nWenn die Maschine beim Suchen nichts findet, zeigt sie auf den Platz **hinter** dem Stapel – das ist `end()`.',
    beispiele: [
      {
        titel: 'Würfelwürfe auswerten',
        sprache: 'cpp',
        code: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> wuerfe = {3, 6, 1, 6, 4, 2, 6};
    std::cout << "Sechsen: " << std::count(wuerfe.begin(), wuerfe.end(), 6) << std::endl;
    std::cout << "Höchster: " << *std::max_element(wuerfe.begin(), wuerfe.end()) << std::endl;
    std::sort(wuerfe.begin(), wuerfe.end());
    for (int w : wuerfe) {
        std::cout << w << " ";
    }
    std::cout << std::endl;
    if (std::find(wuerfe.begin(), wuerfe.end(), 5) == wuerfe.end()) {
        std::cout << "Keine 5 gewürfelt." << std::endl;
    }
    return 0;
}`,
        zeilen: {
          1: 'Die Algorithmen stehen in `<algorithm>`.',
          7: '`std::count` zählt, wie oft 6 vorkommt: 3.',
          8: '`std::max_element` liefert die Position des größten Werts, `*` holt den Wert: 6.',
          9: 'Sortiert den Vektor **an Ort und Stelle** aufsteigend.',
          14: 'Nichts gefunden heißt: Das Ergebnis ist `end()`.',
        },
        variante: {
          titel: 'Variante: absteigend sortieren',
          code: `#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> wuerfe = {3, 6, 1, 6, 4, 2, 6};
    std::sort(wuerfe.begin(), wuerfe.end(), std::greater<int>());
    for (int w : wuerfe) {
        std::cout << w << " ";
    }
    std::cout << std::endl;
    return 0;
}`,
          erklaerung: 'Mit `std::greater<int>()` als drittem Argument sortiert `std::sort` absteigend: `6 6 6 4 3 2 1`. Dafür braucht man `#include <functional>`.',
        },
        fehler: [
          { titel: 'find wie ein bool benutzt', code: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v = {1, 2, 3};
    if (std::find(v.begin(), v.end(), 7)) {
        std::cout << "gefunden" << std::endl;
    }
    return 0;
}`, erklaerung: '`std::find` liefert eine Position, keinen Wahrheitswert – der Compiler lehnt die Bedingung ab. Richtig: `std::find(…) != v.end()`.' },
          { titel: 'begin und end verwechselt', code: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v = {3, 1, 2};
    std::sort(v.end(), v.begin());
    std::cout << v[0] << std::endl;
    return 0;
}`, still: true, erklaerung: 'Der Bereich ist „verkehrt herum". Das übersetzt zwar, ist aber ungültig: Das Programm kann abstürzen oder Unsinn tun. Immer erst `begin()`, dann `end()`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Die Highscore-Liste',
      dateien: ['cpp'],
      stdin: '5\n300\n980\n450\n720\n510\n720',
      text: 'Ein Spiel speichert Punktzahlen. Lies zuerst die **Anzahl** `n`, dann `n` Punktzahlen und zum Schluss eine **gesuchte** Punktzahl. Gib dann aus:\n\n```\nPlatz 1: 980\nPlatz 2: 720\nPlatz 3: 510\nIst 720 dabei? ja\nWie oft: 1\n```\n\n- Die **besten drei** Punktzahlen, absteigend. Gibt es weniger als drei, nur so viele, wie vorhanden sind.\n- Ob die gesuchte Zahl vorkommt (`ja`/`nein`) und wie oft.',
      anforderungen: [
        'Die Punktzahlen stehen in einem `std::vector<int>`.',
        'Sortiert wird mit `std::sort`.',
        'Gesucht wird mit `std::find`, gezählt mit `std::count`.',
      ],
      erlaubt: ['`std::sort`, `std::find`, `std::count`, `std::max_element`', '`std::greater<int>()`', '`std::vector`, Schleifen'],
      start: { cpp: `#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
    int n = 0;
    std::cin >> n;
    // n Punktzahlen einlesen, dann die gesuchte Zahl

    // Top 3 ausgeben, suchen und zählen

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: 'std::vector\\s*<\\s*int\\s*>', label: 'Ein `std::vector<int>`' },
        { typ: 'cppSrc', muster: 'std::sort\\s*\\(', label: 'Verwendet `std::sort`' },
        { typ: 'cppSrc', muster: 'std::find\\s*\\(', label: 'Verwendet `std::find`' },
        { typ: 'cppSrc', muster: 'std::count\\s*\\(', label: 'Verwendet `std::count`' },
        { typ: 'cppAusgabe', eingabe: '5\n300\n980\n450\n720\n510\n720', erwartet: '^Platz 1: 980\\s*$\\s*^Platz 2: 720\\s*$\\s*^Platz 3: 510\\s*$\\s*^Ist 720 dabei\\? ja\\s*$\\s*^Wie oft: 1\\s*$', label: 'Fünf Werte: Top 3 980, 720, 510; 720 dabei, einmal' },
        { typ: 'cppAusgabe', eingabe: '2\n100\n50\n75', erwartet: '^Platz 1: 100\\s*$\\s*^Platz 2: 50\\s*$\\s*^Ist 75 dabei\\? nein\\s*$\\s*^Wie oft: 0\\s*$', label: 'Nur zwei Werte: kein Platz 3; 75 nicht dabei' },
        { typ: 'cppAusgabe', eingabe: '2\n100\n50\n75', erwartet: '^Platz 3', nicht: true, label: 'Bei zwei Werten erscheint kein `Platz 3`' },
        { typ: 'cppAusgabe', eingabe: '4\n200\n200\n100\n200\n200', erwartet: '^Platz 1: 200\\s*$\\s*^Platz 2: 200\\s*$\\s*^Platz 3: 200\\s*$\\s*^Ist 200 dabei\\? ja\\s*$\\s*^Wie oft: 3\\s*$', label: 'Gleiche Werte: 200 dreimal' },
      ],
      hilfen: [
        'Erst alles einlesen, dann absteigend sortieren – danach stehen die besten Werte vorne. Für die Top 3 brauchst du eine Schleife, die bei 3 **oder** am Ende des Vektors aufhört.',
        '`std::sort(punkte.begin(), punkte.end(), std::greater<int>());`. Top 3: `for (std::size_t i = 0; i < punkte.size() && i < 3; i++)`. Suche: `std::find(punkte.begin(), punkte.end(), gesucht) != punkte.end()`. Zählen: `std::count(punkte.begin(), punkte.end(), gesucht)`.',
        { text: 'Skelett:', code: `std::vector<int> punkte;
for (int i = 0; i < n; i++) {
    int p = 0;
    std::cin >> p;
    punkte.push_back(p);
}
int gesucht = 0;
std::cin >> gesucht;

std::sort(punkte.___(), punkte.___(), std::greater<int>());
for (std::size_t i = 0; i < punkte.size() && i < ___; i++) {
    std::cout << "Platz " << i + 1 << ": " << punkte[i] << std::endl;
}
bool gefunden = std::find(punkte.begin(), punkte.end(), gesucht) != ___;
std::cout << "Ist " << gesucht << " dabei? " << (gefunden ? "ja" : "nein") << std::endl;
std::cout << "Wie oft: " << std::count(___, ___, gesucht) << std::endl;` },
        { text: 'Ein vergleichbares Programm – **Lieblingszahlen**:', code: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> zahlen = {7, 3, 7, 1, 9};
    std::sort(zahlen.begin(), zahlen.end());
    std::cout << "Kleinste: " << zahlen[0] << std::endl;
    if (std::find(zahlen.begin(), zahlen.end(), 3) != zahlen.end()) {
        std::cout << "3 ist dabei" << std::endl;
    }
    std::cout << "Siebenen: " << std::count(zahlen.begin(), zahlen.end(), 7) << std::endl;
    return 0;
}`, erklaerung: 'Sortieren, suchen und zählen – jeweils mit `begin()` und `end()`. `find` wird mit `end()` verglichen. Der Ausdruck `bedingung ? "ja" : "nein"` im Skelett wählt einen von zwei Texten – eine Kurzform von `if`/`else`.' },
      ],
      loesung: {
        cpp: `#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
    int n = 0;
    std::cin >> n;
    std::vector<int> punkte;
    for (int i = 0; i < n; i++) {
        int p = 0;
        std::cin >> p;
        punkte.push_back(p);
    }
    int gesucht = 0;
    std::cin >> gesucht;

    std::sort(punkte.begin(), punkte.end(), std::greater<int>());
    for (std::size_t i = 0; i < punkte.size() && i < 3; i++) {
        std::cout << "Platz " << i + 1 << ": " << punkte[i] << std::endl;
    }

    bool gefunden = std::find(punkte.begin(), punkte.end(), gesucht) != punkte.end();
    if (gefunden) {
        std::cout << "Ist " << gesucht << " dabei? ja" << std::endl;
    } else {
        std::cout << "Ist " << gesucht << " dabei? nein" << std::endl;
    }
    std::cout << "Wie oft: " << std::count(punkte.begin(), punkte.end(), gesucht) << std::endl;
    return 0;
}`,
        erklaerung: '`std::greater<int>()` sortiert absteigend, deshalb stehen die besten Werte vorn. Die Schleifenbedingung `i < punkte.size() && i < 3` hört nach drei Plätzen auf – oder früher, wenn es weniger Werte gibt. `std::find` liefert `end()`, wenn nichts gefunden wurde; `std::count` zählt alle Vorkommen. Keine dieser Aufgaben braucht eine eigene Such- oder Zählschleife.',
      },
    },
    zusatzaufgabe: {
      titel: 'Ohne Duplikate',
      text: 'Gib die Punktzahlen sortiert und **ohne doppelte Werte** aus. Tipp: Nach dem Sortieren hilft `std::unique` – finde heraus, was es zurückgibt.',
      start: { cpp: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v = {5, 3, 5, 1, 3, 9};

    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Was liefert `std::find`, wenn der Wert nicht vorkommt?', optionen: ['`-1`', '`false`', '`v.end()`', '`0`'], richtig: 2,
        erklaerung: 'Die Position hinter dem letzten Element – deshalb prüft man `!= v.end()`.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was steht nach dem Sortieren in `v[0]`?', code: `std::vector<int> v = {4, 9, 1, 7};
std::sort(v.begin(), v.end());`, sprache: 'cpp', optionen: ['`4`', '`1`', '`9`', '`7`'], richtig: 1,
        erklaerung: 'std::sort sortiert aufsteigend – das kleinste Element steht vorne.' },
      { typ: 'mc', frage: 'Wofür steht das `*` in `*std::max_element(v.begin(), v.end())`?', optionen: ['Multiplikation', 'Es holt den Wert an der gefundenen Position', 'Es sortiert vorher', 'Es zählt alle Elemente'], richtig: 1,
        erklaerung: 'max_element liefert eine Position; * liest den Wert dort aus. Mehr zu diesem Prinzip in Phase 3 (Zeiger).' },
      { typ: 'text', frage: 'Warum ist es meist besser, `std::sort` zu verwenden, statt selbst einen Sortieralgorithmus zu schreiben?',
        muster: 'std::sort ist gründlich getestet, sehr schnell und funktioniert für viele Datentypen. Ein selbst geschriebener Sortieralgorithmus braucht mehr Code, ist fehleranfälliger und meist langsamer. Außerdem verstehen andere Programmierer std::sort sofort, während sie fremden Sortiercode erst lesen müssen. Selbst schreiben lohnt sich vor allem zum Lernen, wie Sortieren funktioniert.' },
      { typ: 'code', art: 'Praxis', frage: 'Sortiere den Vektor `zahlen` aufsteigend.', sprache: 'cpp', pruefen: ['std::sort\\s*\\(\\s*zahlen\\.begin\\s*\\(\\s*\\)\\s*,\\s*zahlen\\.end\\s*\\(\\s*\\)\\s*\\)\\s*;'], muster: 'std::sort(zahlen.begin(), zahlen.end());',
        erklaerung: 'Der Bereich reicht von begin() bis end().', tipp: 'std::sort(anfang, ende);' },
    ],
    abschluss: {
      gelernt: ['Algorithmen arbeiten auf Bereichen von `begin()` bis `end()`.', '`std::sort` sortiert, mit `std::greater<int>()` absteigend.', '`std::find` liefert eine Position; nicht gefunden heißt `== end()`.', '`std::count` zählt, `*std::max_element` liefert das Maximum.'],
      begriffe: [
        { begriff: 'Algorithmus', erklaerung: 'Festgelegte Folge von Schritten, z. B. zum Sortieren.' },
        { begriff: 'Iterator', erklaerung: 'Eine Position in einem Container, z. B. `begin()`.' },
        { begriff: 'Bereich', erklaerung: 'Alle Elemente von einem Anfang bis vor ein Ende.' },
        { begriff: 'std::greater', erklaerung: 'Vergleich für absteigende Sortierung.' },
      ],
      wiederholen: ['Erklären, warum `end()` hinter das letzte Element zeigt.'],
      bonus: 'Ergänze den Durchschnitt aller Punktzahlen mit `std::accumulate` aus `<numeric>`. Achte darauf, dass das Ergebnis eine Kommazahl wird.',
      vorschau: 'In **C++ 15** lernst du `std::map` kennen: Werte über einen Schlüssel finden – zum Beispiel, wie oft jedes Wort in einem Text vorkommt.',
    },
  },

  // ───────────────────────────────────────────────────────────── C++ 15
  {
    id: 'cp15', nr: 15, phase: 302, track: 'cpp', dauer: 40,
    titel: 'std::map',
    ziel: 'Du speicherst Schlüssel-Wert-Paare in einer `std::map`, zählst mit `[]` und `++`, prüfst mit `contains` und durchläufst die Paare mit Strukturbindung – automatisch nach Schlüssel sortiert.',
    warum: 'Wortzähler, Telefonbücher, Lagerbestände, Spielerstatistiken: Sobald man Werte über einen Namen statt über eine Position finden will, braucht man eine Map. Sie ist neben `std::vector` der wichtigste Container in C++.',
    bezug: 'Falls du Python kennst: `std::map` entspricht einem Dictionary – mit dem Unterschied, dass die Schlüssel immer **sortiert** sind. Das Einlesen bis zum Ende der Eingabe kennst du aus C++ 12.',
    erklaerung: [
      {
        titel: 'Eine Map anlegen und benutzen',
        text: 'In spitzen Klammern stehen der Typ des **Schlüssels** und des **Werts**. Für `std::map` braucht man `#include <map>`:',
        code: `std::map<std::string, int> lager;
lager["Äpfel"] = 12;
lager["Birnen"] = 5;
lager["Äpfel"] += 3;                     // jetzt 15
std::cout << lager["Äpfel"] << std::endl;`,
        sprache: 'cpp',
        analogie: 'Eine `std::map` ist wie ein **Telefonbuch**: Du schlägst unter einem Namen (Schlüssel) nach und findest die Nummer (Wert). Und wie im Telefonbuch steht alles alphabetisch sortiert.',
      },
      {
        titel: 'Zählen mit []',
        text: 'Gibt es einen Schlüssel noch nicht, legt `[]` ihn **automatisch** an – mit dem Startwert 0 bei Zahlen. Darum funktioniert Zählen in einer Zeile:\n\n`zaehler[wort]++;`\n\nBeim ersten Vorkommen entsteht der Eintrag mit 0 und wird auf 1 erhöht, danach wird nur noch erhöht.',
        achtung: 'Genau diese Eigenschaft kann stören: Schon ein **Lesen** mit `lager["Kiwis"]` legt den Eintrag „Kiwis" mit 0 an. Zum reinen Nachschauen nimmt man `lager.contains("Kiwis")` (C++20) oder `lager.count("Kiwis")`.',
      },
      {
        titel: 'Alle Paare durchlaufen',
        text: 'Mit einer **Strukturbindung** bekommt man Schlüssel und Wert direkt als zwei Namen:\n\n`for (const auto& [name, menge] : lager) { … }`\n\n`auto` lässt den Compiler den Typ bestimmen, `const &` vermeidet Kopien. Die Paare kommen **nach Schlüssel sortiert** heraus.',
      },
    ],
    andersErklaert: 'Stell dir eine **Strichliste bei einer Klassensprecherwahl** vor. Jeder genannte Name bekommt eine Zeile; bei jeder Stimme machst du einen Strich dahinter. Kommt ein neuer Name, legst du einfach eine neue Zeile an.\n\nGenau das ist `zaehler[name]++`: Zeile suchen oder anlegen, Strich dazu. Am Ende liest du die Liste von oben nach unten – alphabetisch sortiert, weil eine `std::map` ihre Zeilen immer ordnet.',
    beispiele: [
      {
        titel: 'Stimmen auszählen',
        sprache: 'cpp',
        code: `#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> stimmen;
    std::string name;
    while (std::cin >> name) {
        stimmen[name]++;
    }
    for (const auto& [kandidat, anzahl] : stimmen) {
        std::cout << kandidat << ": " << anzahl << std::endl;
    }
    if (stimmen.contains("Mila")) {
        std::cout << "Mila wurde gewählt." << std::endl;
    }
    return 0;
}`,
        zeilen: {
          2: 'Ohne `#include <map>` ist `std::map` unbekannt.',
          6: 'Schlüssel: Text, Wert: ganze Zahl.',
          9: 'Neuer Name → Eintrag mit 0 anlegen, dann um 1 erhöhen. Bekannter Name → nur erhöhen.',
          11: 'Strukturbindung: `kandidat` ist der Schlüssel, `anzahl` der Wert. Die Ausgabe ist alphabetisch sortiert.',
          14: '`contains` prüft nur – es legt keinen Eintrag an.',
        },
        variante: {
          titel: 'Variante: Nachschauen mit []',
          code: `#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> stimmen;
    std::string name;
    while (std::cin >> name) {
        stimmen[name]++;
    }
    if (stimmen["Mila"] > 0) {
        std::cout << "Mila wurde gewählt." << std::endl;
    }
    for (const auto& [kandidat, anzahl] : stimmen) {
        std::cout << kandidat << ": " << anzahl << std::endl;
    }
    return 0;
}`,
          erklaerung: 'Hat niemand Mila gewählt, legt `stimmen["Mila"]` den Eintrag mit 0 **an** – in der Liste steht danach plötzlich `Mila: 0`. Zum Nachschauen deshalb `contains` verwenden.',
        },
        fehler: [
          { titel: 'include vergessen', code: `#include <iostream>
#include <string>

int main() {
    std::map<std::string, int> m;
    m["a"] = 1;
    return 0;
}`, erklaerung: '`no template named \'map\' in namespace \'std\'`: Ohne `#include <map>` kennt der Compiler `std::map` nicht.' },
          { titel: 'Falscher Werttyp', code: `#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> alterVon;
    alterVon["Ada"] = "siebzehn";
    return 0;
}`, erklaerung: 'Der Werttyp ist `int`, zugewiesen wird ein Text – das lehnt der Compiler ab.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Wortzähler',
      dateien: ['cpp'],
      stdin: 'der hund und der ball und der',
      text: 'Lies Wörter ein, bis die Eingabe zu Ende ist (sie dürfen auf einer oder mehreren Zeilen stehen), und zähle, wie oft jedes Wort vorkommt. Gib aus:\n\n```\nball: 1\nder: 3\nhund: 1\nund: 2\nVerschiedene Wörter: 4\nHäufigstes Wort: der (3)\n```\n\n- Jedes Wort mit seiner Anzahl, **alphabetisch** sortiert\n- die Zahl der verschiedenen Wörter\n- das häufigste Wort; bei Gleichstand das **alphabetisch erste**',
      anforderungen: [
        'Die Zählung steht in einer `std::map<std::string, int>`.',
        'Gezählt wird mit `[]` und `++`.',
        'Die Ausgabe der Paare erfolgt mit einer Schleife über die Map.',
        'Die Anzahl verschiedener Wörter kommt aus `size()`.',
      ],
      erlaubt: ['`std::map`, `[]`, `size()`, `contains`', 'Strukturbindung `auto& [a, b]`', '`while (std::cin >> wort)`'],
      start: { cpp: `#include <iostream>
#include <map>
#include <string>

int main() {
    // Wörter einlesen und zählen

    // Alle Wörter mit Anzahl, Zahl der verschiedenen Wörter und häufigstes Wort ausgeben

    return 0;
}
` },
      checks: [
        { typ: 'cppSrc', muster: 'std::map\\s*<\\s*std::string\\s*,\\s*int\\s*>', label: 'Eine `std::map<std::string, int>`' },
        { typ: 'cppSrc', muster: '\\[\\s*\\w+\\s*\\]\\s*\\+\\+|\\+\\+\\s*\\w+\\s*\\[|\\[\\s*\\w+\\s*\\]\\s*\\+=\\s*1', label: 'Gezählt wird mit `[wort]++`' },
        { typ: 'cppSrc', muster: '\\.size\\s*\\(\\s*\\)', label: 'Verwendet `size()`' },
        { typ: 'cppAusgabe', eingabe: 'der hund und der ball und der', erwartet: '^ball: 1\\s*$\\s*^der: 3\\s*$\\s*^hund: 1\\s*$\\s*^und: 2\\s*$\\s*^Verschiedene Wörter: 4\\s*$\\s*^Häufigstes Wort: der \\(3\\)\\s*$', label: 'Beispielsatz: alphabetische Liste, 4 Wörter, häufigstes `der (3)`' },
        { typ: 'cppAusgabe', eingabe: 'b a b a', erwartet: '^a: 2\\s*$\\s*^b: 2\\s*$\\s*^Verschiedene Wörter: 2\\s*$\\s*^Häufigstes Wort: a \\(2\\)\\s*$', label: 'Gleichstand → das alphabetisch erste Wort' },
        { typ: 'cppAusgabe', eingabe: 'rot\nblau rot\ngrün', erwartet: '^blau: 1\\s*$\\s*^grün: 1\\s*$\\s*^rot: 2\\s*$\\s*^Verschiedene Wörter: 3\\s*$', label: 'Wörter über mehrere Zeilen' },
        { typ: 'cppAusgabe', eingabe: 'eins', erwartet: '^eins: 1\\s*$\\s*^Verschiedene Wörter: 1\\s*$\\s*^Häufigstes Wort: eins \\(1\\)\\s*$', label: 'Nur ein Wort' },
      ],
      hilfen: [
        'Drei Schritte: zählen (eine Zeile in der Schleife), alles ausgeben (eine Schleife über die Map), das Maximum suchen (noch eine Schleife – oder in derselben). Bei Gleichstand hilft dir, dass die Map schon alphabetisch sortiert ist.',
        'Zählen: `while (std::cin >> wort) { zaehler[wort]++; }`. Ausgeben: `for (const auto& [w, anzahl] : zaehler)`. Maximum: `if (anzahl > max) { max = anzahl; bestes = w; }` – mit `>` (nicht `>=`) bleibt bei Gleichstand das erste Wort stehen.',
        { text: 'Skelett:', code: `std::map<std::string, int> zaehler;
std::string wort;
while (std::cin >> ___) {
    zaehler[___]++;
}

std::string bestes;
int max = 0;
for (const auto& [w, anzahl] : zaehler) {
    std::cout << w << ": " << anzahl << std::endl;
    if (anzahl ___ max) {
        max = anzahl;
        bestes = w;
    }
}
std::cout << "Verschiedene Wörter: " << zaehler.___() << std::endl;
std::cout << "Häufigstes Wort: " << bestes << " (" << max << ")" << std::endl;` },
        { text: 'Ein vergleichbares Programm – **Lieblingsfarben**:', code: `#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> farben;
    std::string f;
    while (std::cin >> f) {
        farben[f]++;
    }
    for (const auto& [farbe, anzahl] : farben) {
        std::cout << farbe << " – " << anzahl << std::endl;
    }
    std::cout << farben.size() << " verschiedene Farben" << std::endl;
    return 0;
}`, erklaerung: 'Lesen bis zum Ende, mit `[]++` zählen, mit Strukturbindung ausgeben. Die Reihenfolge ist automatisch alphabetisch.' },
      ],
      loesung: {
        cpp: `#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> zaehler;
    std::string wort;
    while (std::cin >> wort) {
        zaehler[wort]++;
    }

    std::string bestes;
    int max = 0;
    for (const auto& [w, anzahl] : zaehler) {
        std::cout << w << ": " << anzahl << std::endl;
        if (anzahl > max) {
            max = anzahl;
            bestes = w;
        }
    }
    std::cout << "Verschiedene Wörter: " << zaehler.size() << std::endl;
    std::cout << "Häufigstes Wort: " << bestes << " (" << max << ")" << std::endl;
    return 0;
}`,
        erklaerung: '`zaehler[wort]++` legt unbekannte Wörter mit 0 an und erhöht sie – so entsteht die Zählung in einer Zeile. Die Map ist nach Schlüsseln sortiert, deshalb erscheinen die Wörter alphabetisch. Weil die Suche nach dem Maximum in dieser sortierten Reihenfolge läuft und nur bei `>` umschaltet, gewinnt bei Gleichstand das alphabetisch erste Wort.',
      },
    },
    zusatzaufgabe: {
      titel: 'Telefonbuch',
      text: 'Lege eine `std::map<std::string, std::string>` mit drei Namen und Nummern an. Lies einen Namen ein und gib die Nummer aus – oder `Nicht gefunden.`, ohne dabei einen neuen Eintrag anzulegen.',
      start: { cpp: `#include <iostream>
#include <map>
#include <string>

int main() {

    return 0;
}
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieser Code aus?', code: `std::map<std::string, int> m;
m["b"] = 2;
m["a"] = 1;
m["c"] = 3;
for (const auto& [k, v] : m) {
    std::cout << k;
}`, sprache: 'cpp', optionen: ['`bac`', '`abc`', '`cba`', '`123`'], richtig: 1,
        erklaerung: 'Eine std::map ist immer nach Schlüssel sortiert – unabhängig von der Reihenfolge beim Einfügen.' },
      { typ: 'mc', frage: 'Was passiert bei `m["neu"]++;`, wenn es den Schlüssel noch nicht gibt?', optionen: ['Ein Absturz', 'Ein Fehler beim Übersetzen', 'Der Eintrag wird mit 0 angelegt und auf 1 erhöht', 'Nichts'], richtig: 2,
        erklaerung: '[] legt fehlende Schlüssel mit dem Standardwert an – bei int ist das 0.' },
      { typ: 'mc', frage: 'Wie prüfst du, ob ein Schlüssel existiert, **ohne** ihn anzulegen?', optionen: ['`m["x"] != 0`', '`m.contains("x")`', '`m["x"] == true`', '`m.size() > 0`'], richtig: 1,
        erklaerung: 'contains (C++20) oder count prüfen nur. Ein Zugriff mit [] legt den Eintrag an.' },
      { typ: 'text', frage: 'Wann würdest du eine `std::map` statt eines `std::vector` verwenden?',
        muster: 'Eine std::map nehme ich, wenn ich Werte über einen Schlüssel finden will, zum Beispiel die Anzahl zu einem Wort oder die Telefonnummer zu einem Namen. Ein std::vector passt, wenn die Reihenfolge oder Position zählt und ich die Elemente einfach nacheinander speichere. Mit einem Vektor müsste ich zum Nachschlagen jedes Mal die ganze Liste durchsuchen.' },
      { typ: 'code', art: 'Praxis', frage: 'Lege eine Map `punkte_von` von `std::string` auf `int` an und setze den Wert für `"Ada"` auf 3.', sprache: 'cpp', pruefen: ['std::map\\s*<\\s*std::string\\s*,\\s*int\\s*>\\s+punkte_von\\s*;', 'punkte_von\\s*\\[\\s*"Ada"\\s*\\]\\s*=\\s*3\\s*;'], muster: 'std::map<std::string, int> punkte_von; punkte_von["Ada"] = 3;',
        erklaerung: 'Schlüssel- und Werttyp in spitzen Klammern; Zugriff und Zuweisung mit [].', tipp: 'std::map<schlüssel, wert> name;' },
    ],
    abschluss: {
      gelernt: ['`std::map<Schlüssel, Wert>` speichert Paare, sortiert nach Schlüssel (`#include <map>`).', '`m[k]` liest, schreibt – und legt fehlende Schlüssel an; `m[k]++` zählt.', '`contains` prüft, ohne anzulegen.', '`for (const auto& [k, v] : m)` durchläuft alle Paare in sortierter Reihenfolge.'],
      begriffe: [
        { begriff: 'std::map', erklaerung: 'Sortierter Container aus Schlüssel-Wert-Paaren.' },
        { begriff: 'Schlüssel', erklaerung: 'Eindeutiger Name, über den ein Wert gefunden wird.' },
        { begriff: 'Strukturbindung', erklaerung: 'Zerlegt ein Paar in zwei Namen: `auto& [k, v]`.' },
        { begriff: 'auto', erklaerung: 'Der Compiler bestimmt den Typ selbst.' },
      ],
      wiederholen: ['Erklären, warum bei Gleichstand in der Lösung das alphabetisch erste Wort gewinnt.'],
      bonus: 'Mache den Wortzähler unabhängig von Groß- und Kleinschreibung: `Der` und `der` sollen als dasselbe Wort zählen. Du brauchst dafür `std::tolower` aus C++ 13.',
      vorschau: 'Mit **C++ 16** schließt du Phase 2 ab: Gültigkeitsbereiche, `const` und `auto`. Diese Lektion ist im Lernpfad geplant und wird als Nächstes ausgearbeitet.',
    },
  },
]);
