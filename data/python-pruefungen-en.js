/* Englische Varianten der Python-Prüfungen (Teil der Prüflogik, nicht der Übersetzung).
   Auf Englisch ersetzen die Felder xxxEN die Felder xxx der deutschen Prüfungen (siehe CA.inhalt.sprachVariante).
   Faustregel: Jede Variante akzeptiert die englische UND die deutsche Lösung, wo die Eingaben gleich sind.
   Wo die Aufgabe auf Englisch andere Eingaben verlangt (yes statt ja, Earth statt Erde), folgen die Prüfungen der englischen Aufgabe. */
CA.daten.pruefVarianten({
 "py01": {
  "checks": {
   "4": {
    "erwartetEN": "^(Study hours per week|Lernstunden pro Woche): 10\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "print\\(\\s*[\"'](Hello|Hallo), Python![\"']\\s*\\)"
    ]
   }
  }
 },
 "py02": {
  "checks": {
   "0": {
    "testEN": "assert isinstance(name, str) and name.strip(), \"name should contain a text\""
   },
   "1": {
    "testEN": "assert type(globals().get(\"age\", globals().get(\"alter\"))) is int, \"age should be a whole number\""
   },
   "2": {
    "testEN": "assert type(globals().get(\"height\", globals().get(\"groesse\"))) is float, \"height should be a decimal number with a dot\""
   },
   "3": {
    "testEN": "assert globals().get(\"learns_python\", globals().get(\"lernt_python\")) is True, \"learns_python should be True\""
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "(city|stadt)\\s*=\\s*[\"']Berlin[\"']"
    ]
   }
  }
 },
 "py03": {
  "checks": {
   "0": {
    "testEN": "assert abs(globals().get(\"per_person\", globals().get(\"pro_person\", 0)) - 12.5) < 0.001, \"per_person is not right yet\""
   },
   "1": {
    "musterEN": "(per_person|pro_person)\\s*=\\s*(total_price|gesamtpreis)\\s*/\\s*(people|personen)"
   },
   "2": {
    "testEN": "assert globals().get(\"slices_per_person\", globals().get(\"stuecke_pro_person\")) == 5, \"slices_per_person is not right yet\""
   },
   "3": {
    "testEN": "assert globals().get(\"remainder\", globals().get(\"rest\")) == 1, \"remainder is not right yet\""
   },
   "4": {
    "erwartetEN": "(Each person pays 12\\.50 euros|Jede Person zahlt 12\\.50 Euro)\\."
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "print\\(\\s*f[\"']",
     "\\{\\s*(price|preis)\\s*:\\s*\\.2f\\s*\\}",
     "euro"
    ]
   }
  }
 },
 "py05": {
  "checks": {
   "2": {
    "erwartetEN": "^(excellent|sehr gut)\\s*$"
   },
   "3": {
    "erwartetEN": "^(excellent|sehr gut)\\s*$"
   },
   "4": {
    "erwartetEN": "^(good|gut)\\s*$"
   },
   "5": {
    "erwartetEN": "^(passed|bestanden)\\s*$"
   },
   "6": {
    "erwartetEN": "^(failed|nicht bestanden)\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "if\\s+(number|zahl)\\s*>\\s*0\\s*:",
     "\\n\\s+print\\(\\s*[\"'](positive|positiv)[\"']\\s*\\)"
    ]
   }
  }
 },
 "py06": {
  "stdinEN": "8\nyes",
  "checks": {
   "1": {
    "eingabeEN": "14\nno",
    "erwartetEN": "^(Admitted|Einlass)\\s*$"
   },
   "2": {
    "eingabeEN": "12\nno",
    "erwartetEN": "^(Admitted|Einlass)\\s*$"
   },
   "3": {
    "eingabeEN": "8\nyes",
    "erwartetEN": "^(Admitted with an adult|Einlass mit Begleitung)\\s*$"
   },
   "4": {
    "eingabeEN": "6\nyes",
    "erwartetEN": "^(Admitted with an adult|Einlass mit Begleitung)\\s*$"
   },
   "5": {
    "eingabeEN": "8\nno",
    "erwartetEN": "^(No entry|Kein Einlass)\\s*$"
   },
   "6": {
    "eingabeEN": "5\nyes",
    "erwartetEN": "^(No entry|Kein Einlass)\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "if\\s+.*(number|zahl)\\s*<\\s*0.*\\bor\\b.*(number|zahl)\\s*>\\s*100.*:|if\\s+not\\s+0\\s*<=\\s*(number|zahl)\\s*<=\\s*100\\s*:",
     "print\\(\\s*[\"'](invalid|ungültig)[\"']\\s*\\)"
    ]
   }
  }
 },
 "py07": {
  "checks": {
   "1": {
    "erwartetEN": "^(Month 3: 150 euros|Monat 3: 150 Euro)\\s*$"
   },
   "2": {
    "erwartetEN": "^(Months to goal|Monate bis zum Ziel): 4\\s*$"
   },
   "3": {
    "erwartetEN": "^(Months to goal|Monate bis zum Ziel): 4\\s*$"
   },
   "4": {
    "erwartetEN": "^(Months to goal|Monate bis zum Ziel): 1\\s*$"
   },
   "5": {
    "erwartetEN": "^(Months to goal|Monate bis zum Ziel): 0\\s*$"
   },
   "6": {
    "erwartetEN": "^(Month|Monat) \\d"
   }
  }
 },
 "py08": {
  "checks": {
   "4": {
    "erwartetEN": "^(Sum|Summe): 385\\s*$"
   },
   "5": {
    "erwartetEN": "^(Sum|Summe): 165\\s*$"
   }
  }
 },
 "py09": {
  "stdinEN": "Earth",
  "checks": {
   "0": {
    "musterEN": "(planets|planeten)\\[\\s*-1\\s*\\]"
   },
   "1": {
    "musterEN": "len\\(\\s*(planets|planeten)\\s*\\)"
   },
   "2": {
    "musterEN": "for\\s+\\w+\\s+in\\s+(planets|planeten)\\s*:"
   },
   "3": {
    "eingabeEN": "Earth",
    "erwartetEN": "^(First: Mercury|Erster: Merkur)\\s*$"
   },
   "4": {
    "eingabeEN": "Earth",
    "erwartetEN": "^(Last: Neptune|Letzter: Neptun)\\s*$"
   },
   "5": {
    "eingabeEN": "Earth",
    "erwartetEN": "^(Count|Anzahl): 8\\s*$"
   },
   "6": {
    "eingabeEN": "Earth",
    "erwartetEN": "^1\\. (Mercury|Merkur)\\s*$[\\s\\S]*^3\\. (Earth|Erde)\\s*$[\\s\\S]*^8\\. (Neptune|Neptun)\\s*$"
   },
   "7": {
    "eingabeEN": "Earth",
    "erwartetEN": "^(Yes, Earth is a planet|Ja, Earth ist ein Planet)\\.\\s*$"
   },
   "8": {
    "erwartetEN": "^(No, Pluto is not a planet|Nein, Pluto ist kein Planet)\\.\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "(colours|colors|farben)\\s*=\\s*\\[\\s*[\"'](red|rot)[\"']\\s*,\\s*[\"'](green|grün)[\"']\\s*,\\s*[\"'](blue|blau)[\"']\\s*\\]"
    ]
   }
  }
 },
 "py10": {
  "checks": {
   "0": {
    "musterEN": "(points|punkte)\\.append\\("
   },
   "2": {
    "testEN": "assert globals().get(\"points\", globals().get(\"punkte\")) == [90, 85, 75, 60, 40], \"points should contain all five values sorted in descending order\""
   },
   "4": {
    "erwartetEN": "^(Best|Bester): 90\\s*$"
   },
   "5": {
    "erwartetEN": "^(Average|Durchschnitt): 70\\.00\\s*$"
   },
   "6": {
    "erwartetEN": "^Top 3: \\[6, 4, 3\\][\\s\\S]*^(Average|Durchschnitt): 3\\.20\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "(numbers|zahlen)\\.append\\(\\s*42\\s*\\)"
    ]
   }
  }
 },
 "py11": {
  "checks": {
   "0": {
    "musterEN": "for\\s+\\w+\\s*,\\s*\\w+\\s+in\\s+(planets|planeten)\\s*:"
   },
   "1": {
    "erwartetEN": "^(Mercury: 58 million km|Merkur: 58 Mio\\. km)\\s*$[\\s\\S]*^(Earth: 150 million km|Erde: 150 Mio\\. km)\\s*$"
   },
   "2": {
    "erwartetEN": "^Venus: 108 (million km|Mio\\. km)\\s*$[\\s\\S]*^Venus: 108 (million km|Mio\\. km)\\s*$"
   },
   "3": {
    "erwartetEN": "(^Mars: 228 (million km|Mio\\. km)\\s*$[\\s\\S]*){2}"
   },
   "4": {
    "erwartetEN": "^(Unknown|Unbekannt)\\s*$"
   },
   "5": {
    "eingabeEN": "Earth",
    "erwartetEN": "^(Unknown|Unbekannt)\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "(latitude|breite)\\s*,\\s*(longitude|laenge)\\s*=\\s*\\(?\\s*48\\.1\\s*,\\s*11\\.6\\s*\\)?"
    ]
   }
  }
 },
 "py12": {
  "stdinEN": "cat",
  "checks": {
   "0": {
    "eingabeEN": "cat",
    "testEN": "assert globals().get(\"vocabulary\", {}).get(\"sun\") == \"sol\" or globals().get(\"vokabeln\", {}).get(\"Sonne\") == \"sun\", \"The entry sun → sol is missing\""
   },
   "2": {
    "musterEN": "len\\(\\s*(vocabulary|vokabeln)\\s*\\)"
   },
   "3": {
    "eingabeEN": "cat",
    "erwartetEN": "^(Words|Vokabeln): 5\\s*$"
   },
   "4": {
    "eingabeEN": "cat",
    "erwartetEN": "^dog → perro\\s*$[\\s\\S]*^sun → sol\\s*$"
   },
   "5": {
    "eingabeEN": "cat",
    "erwartetEN": "^cat in Spanish is gato\\.\\s*$"
   },
   "6": {
    "eingabeEN": "sun",
    "erwartetEN": "^sun in Spanish is sol\\.\\s*$"
   },
   "7": {
    "eingabeEN": "car",
    "erwartetEN": "^I don't know car\\.\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "(prices|preise)\\s*=\\s*\\{",
     "[\"'](bread|Brot)[\"']\\s*:\\s*2\\.5",
     "[\"'](milk|Milch)[\"']\\s*:\\s*1\\.2",
     "\\}"
    ]
   }
  }
 },
 "py13": {
  "checks": {
   "0": {
    "testEN": "assert globals().get(\"common\", globals().get(\"gemeinsam\")) in ({\"Gaming\", \"Cooking\"}, {\"Gaming\", \"Kochen\"}), \"common is not right yet\""
   },
   "1": {
    "testEN": "assert globals().get(\"only_anna\", globals().get(\"nur_anna\")) in ({\"Reading\", \"Swimming\"}, {\"Lesen\", \"Schwimmen\"}), \"only_anna is not right yet\""
   },
   "3": {
    "erwartetEN": "^(Common: \\['Cooking', 'Gaming'\\]|Gemeinsam: \\['Gaming', 'Kochen'\\])\\s*$"
   },
   "4": {
    "erwartetEN": "^(Only Anna: \\['Reading', 'Swimming'\\]|Nur Anna: \\['Lesen', 'Schwimmen'\\])\\s*$"
   },
   "5": {
    "erwartetEN": "^(All together|Alle zusammen): 6\\s*$"
   },
   "6": {
    "eingabeEN": "Cooking",
    "erwartetEN": "^Both have Cooking\\.\\s*$"
   },
   "7": {
    "eingabeEN": "Music",
    "erwartetEN": "^Only Ben has Music\\.\\s*$"
   },
   "8": {
    "eingabeEN": "Reading",
    "erwartetEN": "^Only Anna has Reading\\.\\s*$"
   },
   "9": {
    "eingabeEN": "Dancing",
    "erwartetEN": "^Nobody has Dancing\\.\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "(unique|einzigartig)\\s*=\\s*set\\(\\s*(words|woerter)\\s*\\)"
    ]
   }
  }
 },
 "py14": {
  "stdinEN": "  I really like Python  ",
  "checks": {
   "2": {
    "eingabeEN": "  I really like Python  ",
    "erwartetEN": "^(Words|Wörter): 4\\s*$"
   },
   "3": {
    "eingabeEN": "  I really like Python  ",
    "erwartetEN": "^(First word|Erstes Wort): I\\s*$"
   },
   "4": {
    "eingabeEN": "  I really like Python  ",
    "erwartetEN": "^(Upper|Groß): I REALLY LIKE PYTHON\\s*$"
   },
   "5": {
    "eingabeEN": "  I really like Python  ",
    "erwartetEN": "^(Joined|Verbunden): I-really-like-Python\\s*$"
   },
   "6": {
    "eingabeEN": "  I really like Python  ",
    "erwartetEN": "^(Contains Python|Enthält Python): True\\s*$"
   },
   "7": {
    "eingabeEN": "PYTHON is fun",
    "erwartetEN": "^(Contains Python|Enthält Python): True\\s*$"
   },
   "8": {
    "eingabeEN": "Hello world",
    "erwartetEN": "^(Words|Wörter): 2\\s*$[\\s\\S]*^(Contains Python|Enthält Python): False\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "(words|woerter)\\s*=\\s*(sentence|satz)\\.split\\(\\s*\\)"
    ]
   }
  }
 },
 "py15": {
  "checks": {
   "2": {
    "testEN": "assert globals().get(\"points\", globals().get(\"punkte\")) == [45, 82, 67, 91, 38, 74], \"points should contain the numbers as int\""
   },
   "3": {
    "erwartetEN": "^(Passed|Bestanden): \\[82, 67, 91, 74\\]\\s*$"
   },
   "4": {
    "erwartetEN": "^(With bonus|Mit Bonus): \\[50, 87, 72, 96, 43, 79\\]\\s*$"
   },
   "5": {
    "erwartetEN": "^(Pass rate|Quote): 67%\\s*$"
   },
   "6": {
    "erwartetEN": "^(Passed|Bestanden): \\[50, 100\\]\\s*$[\\s\\S]*^(Pass rate|Quote): 50%\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "(even|gerade)\\s*=\\s*\\[",
     "for\\s+\\w+\\s+in\\s+range\\(\\s*21\\s*\\)",
     "if\\s+\\w+\\s*%\\s*2\\s*==\\s*0",
     "\\]"
    ]
   }
  }
 }
});
