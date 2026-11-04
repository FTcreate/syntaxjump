/* Vorschläge beim Tippen (Autovervollständigung) für den Code-Editor.
   Dieses Modul berechnet nur, WAS vorgeschlagen wird – die Anzeige übernimmt editor.js.
   finden(sprache, vorher, text, extra) liefert { laenge, items } oder null:
     laenge  = so viele Zeichen vor dem Cursor werden ersetzt (das bereits Getippte)
     items   = [{ label, einfuegen, info }]
   Platzhalter in „einfuegen": $1 = erste Cursorposition, $0 = zweite (Tab springt weiter),
   \t = eine Einrückungsebene (wird im Editor durch Leerzeichen ersetzt). */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});
  const MAX = 8;

  // ── HTML ────────────────────────────────────────────────────────────
  const BLOCK = ['html', 'head', 'body', 'header', 'nav', 'main', 'section', 'article', 'aside', 'footer', 'div', 'ul', 'ol', 'form', 'table', 'tr', 'style', 'script'];
  const INLINE = { p: 'Absatz', h1: 'Hauptüberschrift', h2: 'Überschrift 2', h3: 'Überschrift 3', h4: 'Überschrift 4', span: 'Textabschnitt',
    li: 'Listenpunkt', strong: 'fett/wichtig', em: 'betont', button: 'Knopf', title: 'Seitentitel', td: 'Tabellenzelle', th: 'Kopfzelle', code: 'Code', small: 'klein' };
  const HTML_SONDER = {
    html: { t: '<html lang="de">\n\t$0\n</html>', i: 'Wurzel der Seite' },
    a: { t: '<a href="$1">$0</a>', i: 'Link' },
    label: { t: '<label for="$1">$0</label>', i: 'Beschriftung' },
    img: { t: '<img src="$1" alt="$0">', i: 'Bild' },
    input: { t: '<input type="$1" name="$0">', i: 'Eingabefeld' },
    br: { t: '<br>', i: 'Zeilenumbruch' },
    hr: { t: '<hr>', i: 'Trennlinie' },
    meta: { t: '<meta charset="utf-8">', i: 'Zeichensatz' },
    link: { t: '<link rel="stylesheet" href="$0">', i: 'CSS-Datei einbinden' },
  };
  const BLOCK_INFO = { head: 'Kopfbereich', body: 'sichtbarer Inhalt', header: 'Seitenkopf', nav: 'Navigation', main: 'Hauptinhalt', section: 'Abschnitt',
    article: 'Artikel', aside: 'Randbereich', footer: 'Fußbereich', div: 'Container', ul: 'Liste', ol: 'nummerierte Liste', form: 'Formular',
    table: 'Tabelle', tr: 'Tabellenzeile', style: 'CSS im Dokument', script: 'JavaScript im Dokument' };
  const VOID = new Set(['img', 'br', 'hr', 'input', 'meta', 'link', 'area', 'base', 'col', 'embed', 'source', 'track', 'wbr']);
  const GERUEST = '<!doctype html>\n<html lang="de">\n<head>\n\t<meta charset="utf-8">\n\t<title>$1</title>\n</head>\n<body>\n\t$0\n</body>\n</html>';

  function tagItems() {
    const items = [];
    for (const [name, s] of Object.entries(HTML_SONDER)) items.push({ label: name, einfuegen: s.t, info: s.i });
    for (const name of BLOCK) if (!HTML_SONDER[name]) items.push({ label: name, einfuegen: '<' + name + '>\n\t$0\n</' + name + '>', info: BLOCK_INFO[name] || '' });
    for (const [name, info] of Object.entries(INLINE)) items.push({ label: name, einfuegen: '<' + name + '>$0</' + name + '>', info });
    return items;
  }
  const TAGS = tagItems();

  const ATTR_ALLGEMEIN = ['class', 'id', 'style', 'title'];
  const ATTR_TAG = { a: ['href', 'target'], img: ['src', 'alt', 'width', 'height'], input: ['type', 'name', 'placeholder', 'value', 'required', 'id'],
    label: ['for'], html: ['lang'], meta: ['charset', 'name', 'content'], link: ['rel', 'href'], script: ['src'], form: ['action', 'method'],
    button: ['type', 'onclick'], ol: ['start'], td: ['colspan'], th: ['colspan'] };

  function offeneTags(html) {
    const stapel = [];
    for (const m of html.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9-]*)[^>]*?(\/?)>/g)) {
      const name = m[2].toLowerCase();
      if (m[1]) { const i = stapel.lastIndexOf(name); if (i !== -1) stapel.length = i; }
      else if (!m[3] && !VOID.has(name)) stapel.push(name);
    }
    return stapel;
  }

  function html(vorher) {
    // Eingebettetes CSS und JavaScript
    const st = vorher.lastIndexOf('<style'), stEnde = vorher.lastIndexOf('</style');
    if (st > stEnde && vorher.indexOf('>', st) !== -1) return css(vorher.slice(vorher.indexOf('>', st) + 1));
    const sc = vorher.lastIndexOf('<script'), scEnde = vorher.lastIndexOf('</script');
    if (sc > scEnde && vorher.indexOf('>', sc) !== -1) return js(vorher.slice(vorher.indexOf('>', sc) + 1), vorher);

    if (vorher.trim() === '!') return { laenge: vorher.length - vorher.lastIndexOf('!'), items: [{ label: '!', einfuegen: GERUEST, info: 'HTML-Grundgerüst' }], start: '!' };
    let m;
    if ((m = vorher.match(/<!([a-zA-Z]*)$/))) return filtern(m[0].length, m[1], [{ label: 'doctype', einfuegen: '<!doctype html>\n$0', info: 'Dokumenttyp HTML5' }]);
    if ((m = vorher.match(/<\/([a-zA-Z0-9]*)$/))) {
      const offen = offeneTags(vorher).reverse();
      return filtern(m[0].length, m[1], [...new Set(offen)].map((t) => ({ label: t, einfuegen: '</' + t + '>', info: 'schließt <' + t + '>' })), true);
    }
    if ((m = vorher.match(/<([a-zA-Z][a-zA-Z0-9]*)?$/))) return filtern(m[0].length, m[1] || '', TAGS, true);
    // Attribute im öffnenden Tag (nicht innerhalb von Anführungszeichen)
    if ((m = vorher.match(/<([a-zA-Z][a-zA-Z0-9]*)(\s[^<>]*)?\s([a-zA-Z-]*)$/)) && ((m[2] || '').split('"').length % 2 === 1)) {
      const namen = [...(ATTR_TAG[m[1].toLowerCase()] || []), ...ATTR_ALLGEMEIN];
      const items = namen.map((a) => ({ label: a, einfuegen: a === 'required' ? 'required' : a + '="$0"', info: 'Attribut' }));
      return filtern(m[3].length, m[3], items, true);
    }
    // Tagname am Zeilenanfang ohne „<" (wie Emmet): div + Tab
    if ((m = vorher.match(/(?:^|\n)[ \t]*([a-zA-Z][a-zA-Z0-9]*)$/)) && m[1].length >= 2) return filtern(m[1].length, m[1], TAGS);
    return null;
  }

  // ── CSS ─────────────────────────────────────────────────────────────
  const CSS_PROPS = ['color', 'background', 'background-color', 'font-size', 'font-family', 'font-weight', 'text-align', 'text-decoration', 'line-height',
    'margin', 'margin-top', 'margin-bottom', 'padding', 'border', 'border-radius', 'width', 'height', 'max-width', 'min-height', 'display', 'flex-direction',
    'justify-content', 'align-items', 'gap', 'flex-wrap', 'grid-template-columns', 'position', 'top', 'left', 'right', 'bottom', 'z-index', 'box-shadow',
    'opacity', 'transition', 'transform', 'animation', 'cursor', 'overflow', 'list-style', 'object-fit', 'box-sizing'];
  const CSS_WERTE = {
    display: ['flex', 'grid', 'block', 'inline-block', 'inline', 'none'], position: ['relative', 'absolute', 'fixed', 'sticky', 'static'],
    'text-align': ['left', 'center', 'right', 'justify'], 'font-weight': ['bold', 'normal', '600', '700'],
    'justify-content': ['center', 'space-between', 'space-around', 'flex-start', 'flex-end'], 'align-items': ['center', 'flex-start', 'flex-end', 'stretch'],
    'flex-direction': ['row', 'column', 'row-reverse', 'column-reverse'], 'flex-wrap': ['wrap', 'nowrap'], cursor: ['pointer', 'default'],
    overflow: ['hidden', 'auto', 'scroll', 'visible'], 'text-decoration': ['none', 'underline'], 'box-sizing': ['border-box'],
    'object-fit': ['cover', 'contain'], 'list-style': ['none'], 'font-family': ['system-ui, sans-serif', 'Arial, sans-serif', 'Georgia, serif', 'monospace'],
    color: ['white', 'black', 'red', 'blue', 'green', 'orange', 'gray', 'transparent'], 'background-color': ['white', 'black', 'transparent', '#f1f5f9'],
  };
  const CSS_SELEKTOREN = ['body', 'h1', 'h2', 'h3', 'p', 'a', 'div', 'ul', 'li', 'img', 'header', 'nav', 'main', 'section', 'footer', 'button', 'input', 'span'];

  function css(vorher) {
    const auf = (vorher.match(/\{/g) || []).length;
    const zu = (vorher.match(/\}/g) || []).length;
    let m;
    if (auf > zu) {
      const dekl = vorher.slice(Math.max(vorher.lastIndexOf(';'), vorher.lastIndexOf('{')) + 1);
      if ((m = dekl.match(/^\s*([a-z-]+)\s*:\s*([a-z0-9#-]*)$/))) {
        const werte = CSS_WERTE[m[1]] || [];
        return filtern(m[2].length, m[2], werte.map((w) => ({ label: w, einfuegen: w, info: m[1] })), true);
      }
      if ((m = dekl.match(/^\s*([a-z-]*)$/)) && m[1].length >= 1) {
        return filtern(m[1].length, m[1], CSS_PROPS.map((p) => ({ label: p, einfuegen: p + ': $0;', info: 'Eigenschaft' })));
      }
      return null;
    }
    if ((m = vorher.match(/(?:^|\n|\})\s*(@[a-z-]*)$/))) {
      return filtern(m[1].length, m[1], [
        { label: '@media', einfuegen: '@media (max-width: $1px) {\n\t$0\n}', info: 'nur bei schmalen Bildschirmen' },
        { label: '@keyframes', einfuegen: '@keyframes $1 {\n\tfrom { $0 }\n\tto {  }\n}', info: 'Animation' },
      ], true);
    }
    if ((m = vorher.match(/(?:^|\n|\})\s*([a-z][a-z0-9]*)$/)) && m[1].length >= 1) {
      return filtern(m[1].length, m[1], CSS_SELEKTOREN.map((s) => ({ label: s, einfuegen: s + ' {\n\t$0\n}', info: 'Regel' })));
    }
    return null;
  }

  // ── JavaScript ──────────────────────────────────────────────────────
  const JS_MITGLIEDER = {
    console: [['log', 'log($0);'], ['error', 'error($0);'], ['warn', 'warn($0);'], ['table', 'table($0);']],
    document: [['querySelector', "querySelector('$0')"], ['querySelectorAll', "querySelectorAll('$0')"], ['getElementById', "getElementById('$0')"],
      ['createElement', "createElement('$0')"], ['body', 'body']],
    Math: [['random', 'random()'], ['floor', 'floor($0)'], ['round', 'round($0)'], ['max', 'max($0)'], ['min', 'min($0)'], ['abs', 'abs($0)']],
    JSON: [['stringify', 'stringify($0)'], ['parse', 'parse($0)']],
    localStorage: [['getItem', "getItem('$0')"], ['setItem', "setItem('$1', $0)"], ['removeItem', "removeItem('$0')"]],
    '*': [['addEventListener', "addEventListener('click', () => {\n\t$0\n});"], ['textContent', 'textContent'], ['innerHTML', 'innerHTML'], ['value', 'value'],
      ['classList.add', "classList.add('$0')"], ['classList.remove', "classList.remove('$0')"], ['classList.toggle', "classList.toggle('$0')"], ['style', 'style'],
      ['appendChild', 'appendChild($0)'], ['push', 'push($0)'], ['length', 'length'], ['forEach', 'forEach((element) => {\n\t$0\n});'],
      ['map', 'map((element) => $0)'], ['filter', 'filter((element) => $0)'], ['includes', 'includes($0)'], ['toUpperCase', 'toUpperCase()'],
      ['toLowerCase', 'toLowerCase()'], ['trim', 'trim()'], ['split', "split('$0')"], ['join', "join('$0')"]],
  };
  const JS_WOERTER = [
    ['function', 'function $1() {\n\t$0\n}', 'Funktion'], ['const', 'const $0 = ', 'Konstante'], ['let', 'let $0 = ', 'Variable'],
    ['if', 'if ($1) {\n\t$0\n}', 'Bedingung'], ['else', 'else {\n\t$0\n}', 'sonst'], ['for', 'for (let i = 0; i < $1; i++) {\n\t$0\n}', 'Zählschleife'],
    ['while', 'while ($1) {\n\t$0\n}', 'Schleife'], ['return', 'return $0;', 'Rückgabe'], ['console.log', 'console.log($0);', 'Ausgabe in der Konsole'],
    ['document.querySelector', "document.querySelector('$0')", 'Element suchen'], ['true', 'true', ''], ['false', 'false', ''], ['null', 'null', ''],
    ['async', 'async ', ''], ['await', 'await ', ''], ['break', 'break;', ''], ['continue', 'continue;', ''],
  ];

  function js(vorher, ganz) {
    let m;
    if ((m = vorher.match(/([A-Za-z_$][\w$]*)\.([A-Za-z_$][\w$]*)?$/))) {
      const liste = JS_MITGLIEDER[m[1]] || JS_MITGLIEDER['*'];
      return filtern((m[2] || '').length, m[2] || '', liste.map(([l, t]) => ({ label: l, einfuegen: t, info: m[1] + '.' })), true);
    }
    if ((m = vorher.match(/(?:^|[^\w$.])([A-Za-z_$][\w$]*)$/))) {
      const items = JS_WOERTER.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i }));
      return woerterFiltern(vorher, m[1], items.concat(dokumentWoerter(ganz, m[1], JS_WOERTER.map((w) => w[0]))));
    }
    return null;
  }

  // ── Python ──────────────────────────────────────────────────────────
  const PY_METHODEN = [['append', 'append($0)', 'Liste'], ['extend', 'extend($0)', 'Liste'], ['insert', 'insert($1, $0)', 'Liste'], ['pop', 'pop()', 'Liste'],
    ['remove', 'remove($0)', 'Liste'], ['sort', 'sort()', 'Liste'], ['reverse', 'reverse()', 'Liste'], ['index', 'index($0)', 'Liste/Text'], ['count', 'count($0)', 'Liste/Text'],
    ['split', 'split()', 'Text'], ['join', 'join($0)', 'Text'], ['strip', 'strip()', 'Text'], ['lower', 'lower()', 'Text'], ['upper', 'upper()', 'Text'],
    ['replace', 'replace($1, $0)', 'Text'], ['startswith', 'startswith($0)', 'Text'], ['endswith', 'endswith($0)', 'Text'], ['find', 'find($0)', 'Text'],
    ['items', 'items()', 'Dictionary'], ['keys', 'keys()', 'Dictionary'], ['values', 'values()', 'Dictionary'], ['get', 'get($0)', 'Dictionary'], ['add', 'add($0)', 'Menge']];
  const PY_WOERTER = [
    ['print', 'print($0)', 'Ausgabe'], ['input', 'input("$0")', 'Eingabe'], ['int', 'int($0)', 'in ganze Zahl umwandeln'], ['float', 'float($0)', 'in Kommazahl umwandeln'],
    ['str', 'str($0)', 'in Text umwandeln'], ['len', 'len($0)', 'Länge'], ['range', 'range($0)', 'Zahlenfolge'], ['list', 'list($0)', ''], ['dict', 'dict($0)', ''],
    ['set', 'set($0)', ''], ['sorted', 'sorted($0)', 'sortierte Kopie'], ['sum', 'sum($0)', 'Summe'], ['min', 'min($0)', ''], ['max', 'max($0)', ''],
    ['round', 'round($0)', 'runden'], ['abs', 'abs($0)', ''], ['type', 'type($0)', 'Datentyp'], ['enumerate', 'enumerate($0)', ''], ['zip', 'zip($0)', ''],
    ['def', 'def $1():\n\t$0', 'Funktion'], ['if', 'if $1:\n\t$0', 'Bedingung'], ['elif', 'elif $1:\n\t$0', 'sonst wenn'], ['else', 'else:\n\t$0', 'sonst'],
    ['for', 'for $1 in $2:\n\t$0', 'Schleife'], ['for i in range', 'for i in range($1):\n\t$0', 'Zählschleife'], ['while', 'while $1:\n\t$0', 'Schleife'],
    ['return', 'return $0', 'Rückgabe'], ['import', 'import $0', ''], ['from', 'from $1 import $0', ''], ['True', 'True', ''], ['False', 'False', ''],
    ['None', 'None', ''], ['and', 'and ', ''], ['or', 'or ', ''], ['not', 'not ', ''], ['break', 'break', ''], ['continue', 'continue', ''], ['pass', 'pass', ''],
    ['class', 'class $1:\n\t$0', 'Klasse'], ['try', 'try:\n\t$1\nexcept $0:\n\t', 'Fehler abfangen'],
  ];

  function python(vorher, ganz) {
    let m;
    if ((m = vorher.match(/(?:[A-Za-z_]\w*|[)\]"'])\.([A-Za-z_]\w*)?$/))) {
      return filtern((m[1] || '').length, m[1] || '', PY_METHODEN.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i })), true);
    }
    if ((m = vorher.match(/(?:^|[^\w.])([A-Za-z_]\w*)$/))) {
      const items = PY_WOERTER.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i }));
      return woerterFiltern(vorher, m[1], items.concat(dokumentWoerter(ganz, m[1], PY_WOERTER.map((w) => w[0]))));
    }
    return null;
  }

  // ── SQL ─────────────────────────────────────────────────────────────
  const SQL_WOERTER = [
    ['SELECT', 'SELECT $0', 'Spalten auswählen'], ['FROM', 'FROM $0', 'Tabelle'], ['WHERE', 'WHERE $0', 'Zeilen filtern'], ['AND', 'AND $0', ''], ['OR', 'OR $0', ''],
    ['NOT', 'NOT $0', ''], ['IN', 'IN ($0)', 'in einer Liste'], ['BETWEEN', 'BETWEEN $1 AND $0', 'Bereich'], ['LIKE', "LIKE '$0'", 'Muster'],
    ['IS NULL', 'IS NULL', 'Wert fehlt'], ['IS NOT NULL', 'IS NOT NULL', 'Wert vorhanden'], ['AS', 'AS $0', 'neuer Name'], ['DISTINCT', 'DISTINCT $0', 'ohne Duplikate'],
    ['ORDER BY', 'ORDER BY $0', 'sortieren'], ['GROUP BY', 'GROUP BY $0', 'gruppieren'], ['HAVING', 'HAVING $0', 'Gruppen filtern'], ['LIMIT', 'LIMIT $0', 'begrenzen'],
    ['OFFSET', 'OFFSET $0', ''], ['ASC', 'ASC', 'aufsteigend'], ['DESC', 'DESC', 'absteigend'], ['JOIN', 'JOIN $1 ON $0', 'Tabellen verbinden'],
    ['LEFT JOIN', 'LEFT JOIN $1 ON $0', 'auch ohne Partner'], ['ON', 'ON $0', ''], ['COUNT(*)', 'COUNT(*)', 'Zeilen zählen'], ['COUNT', 'COUNT($0)', 'Werte zählen'],
    ['SUM', 'SUM($0)', 'Summe'], ['AVG', 'AVG($0)', 'Durchschnitt'], ['MIN', 'MIN($0)', ''], ['MAX', 'MAX($0)', ''], ['ROUND', 'ROUND($1, 2)', 'runden'],
    ['UPPER', 'UPPER($0)', ''], ['LOWER', 'LOWER($0)', ''], ['LENGTH', 'LENGTH($0)', ''], ['SUBSTR', 'SUBSTR($1, 1, $0)', 'Textteil'],
    ['strftime', "strftime('%Y-%m', $0)", 'Datum zerlegen'], ['CASE', 'CASE\n\tWHEN $1 THEN $0\n\tELSE \nEND', 'Fallunterscheidung'],
    ['INSERT INTO', 'INSERT INTO $1 VALUES ($0);', 'Zeile einfügen'], ['UPDATE', 'UPDATE $1 SET $0', 'ändern'], ['DELETE FROM', 'DELETE FROM $1 WHERE $0', 'löschen'],
    ['CREATE TABLE', 'CREATE TABLE $1 (\n\t$0\n);', 'Tabelle anlegen'], ['NULL', 'NULL', ''],
  ];

  function sql(vorher, ganz, extra) {
    const m = vorher.match(/(?:^|[^\w.])([A-Za-z_]\w*)$/);
    if (!m) return null;
    const items = SQL_WOERTER.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i }))
      .concat((extra || []).map((w) => ({ label: w, einfuegen: w, info: 'Datenbank' })));
    return woerterFiltern(vorher, m[1], items.concat(dokumentWoerter(ganz, m[1], items.map((x) => x.label))));
  }

  // Tabellen- und Spaltennamen aus dem SQL einer Beispieldatenbank
  function sqlWoerter(text) {
    const namen = new Set();
    for (const m of String(text || '').matchAll(/CREATE TABLE\s+(\w+)/gi)) namen.add(m[1]);
    for (const m of String(text || '').matchAll(/^\s+(\w+)\s+(INTEGER|TEXT|REAL|NUMERIC|BLOB)\b/gim)) namen.add(m[1]);
    return [...namen];
  }

  // ── C++ ─────────────────────────────────────────────────────────────
  const CPP_STD = [['cout', 'cout << $0 << std::endl;', 'Ausgabe'], ['cin', 'cin >> $0;', 'Eingabe'], ['endl', 'endl', 'Zeilenende'], ['string', 'string', 'Text'],
    ['vector', 'vector<$0>', 'Liste'], ['map', 'map<$1, $0>', 'Schlüssel-Wert-Paare'], ['getline', 'getline(std::cin, $0);', 'ganze Zeile einlesen'],
    ['to_string', 'to_string($0)', 'Zahl → Text'], ['stoi', 'stoi($0)', 'Text → Zahl'], ['sort', 'sort($1.begin(), $1.end());', 'sortieren'],
    ['find', 'find($1.begin(), $1.end(), $0)', 'suchen'], ['count', 'count($1.begin(), $1.end(), $0)', 'zählen'],
    ['max_element', 'max_element($1.begin(), $1.end())', 'Maximum'], ['size_t', 'size_t', ''], ['greater', 'greater<int>()', 'absteigend'],
    ['tolower', 'tolower($0)', ''], ['toupper', 'toupper($0)', '']];
  const CPP_METHODEN = [['push_back', 'push_back($0);', 'anhängen'], ['size', 'size()', 'Anzahl'], ['length', 'length()', 'Länge'], ['empty', 'empty()', 'leer?'],
    ['at', 'at($0)', 'Zugriff mit Prüfung'], ['substr', 'substr($1, $0)', 'Textteil'], ['begin', 'begin()', ''], ['end', 'end()', ''], ['back', 'back()', 'letztes'],
    ['front', 'front()', 'erstes'], ['find', 'find($0)', ''], ['contains', 'contains($0)', 'enthalten?'], ['clear', 'clear();', ''], ['erase', 'erase($0)', '']];
  const CPP_HEADER = ['iostream', 'string', 'vector', 'map', 'algorithm', 'cctype', 'functional', 'cmath'];
  const CPP_WOERTER = [
    ['int main', 'int main() {\n\t$0\n\treturn 0;\n}', 'Hauptprogramm'], ['main', 'int main() {\n\t$0\n\treturn 0;\n}', 'Hauptprogramm'], ['if', 'if ($1) {\n\t$0\n}', 'Bedingung'], ['else', 'else {\n\t$0\n}', 'sonst'],
    ['else if', 'else if ($1) {\n\t$0\n}', 'sonst wenn'], ['for', 'for (int i = 0; i < $1; i++) {\n\t$0\n}', 'Zählschleife'],
    ['for each', 'for (const auto& $1 : $2) {\n\t$0\n}', 'jedes Element'], ['while', 'while ($1) {\n\t$0\n}', 'Schleife'],
    ['switch', 'switch ($1) {\n\tcase $0:\n\t\tbreak;\n\tdefault:\n\t\tbreak;\n}', 'Fallauswahl'], ['case', 'case $1:\n\t$0\n\tbreak;', ''],
    ['return', 'return $0;', 'Rückgabe'], ['cout', 'std::cout << $0 << std::endl;', 'Ausgabe'], ['cin', 'std::cin >> $0;', 'Eingabe'],
    ['endl', 'std::endl', 'Zeilenende'], ['string', 'std::string ', 'Text'], ['vector', 'std::vector<$0> ', 'Liste'],
    ['int', 'int ', 'ganze Zahl'], ['double', 'double ', 'Kommazahl'], ['bool', 'bool ', 'wahr/falsch'], ['char', 'char ', 'Zeichen'], ['void', 'void ', ''],
    ['auto', 'auto ', ''], ['const', 'const ', ''], ['true', 'true', ''], ['false', 'false', ''], ['break', 'break;', ''], ['continue', 'continue;', ''],
    ['struct', 'struct $1 {\n\t$0\n};', ''], ['static_cast', 'static_cast<double>($0)', 'umwandeln'],
  ];

  function cpp(vorher, ganz) {
    let m;
    if ((m = vorher.match(/#include\s*<(\w*)$/))) return filtern(m[1].length, m[1], CPP_HEADER.map((h) => ({ label: h, einfuegen: h + '>', info: 'Bibliothek' })), true);
    if ((m = vorher.match(/(?:^|\n)\s*(#\w*)$/))) {
      return filtern(m[1].length, m[1], [{ label: '#include', einfuegen: '#include <$0>', info: 'Bibliothek einbinden' }]
        .concat(CPP_HEADER.map((h) => ({ label: '#include <' + h + '>', einfuegen: '#include <' + h + '>\n', info: '' }))), true);
    }
    if ((m = vorher.match(/std::(\w*)$/))) return filtern(m[1].length, m[1], CPP_STD.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i })), true);
    if ((m = vorher.match(/(?:[A-Za-z_]\w*|[)\]])\s*(?:\.|->)(\w*)$/))) return filtern(m[1].length, m[1], CPP_METHODEN.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i })), true);
    if ((m = vorher.match(/(?:^|[^\w:.#])([A-Za-z_]\w*)$/))) {
      const items = CPP_WOERTER.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i }));
      return woerterFiltern(vorher, m[1], items.concat(dokumentWoerter(ganz, m[1], CPP_WOERTER.map((w) => w[0]))));
    }
    return null;
  }

  // ── Gemeinsames ─────────────────────────────────────────────────────
  // Eigene Namen aus dem Dokument (z. B. Variablen), die schon einmal vorkommen
  function dokumentWoerter(ganz, teil, bekannt) {
    const schon = new Set(bekannt.map((b) => b.toLowerCase()));
    const zaehl = new Map();
    for (const w of String(ganz || '').match(/[A-Za-z_][A-Za-z0-9_]{2,}/g) || []) zaehl.set(w, (zaehl.get(w) || 0) + 1);
    return [...zaehl.keys()]
      .filter((w) => !schon.has(w.toLowerCase()) && w !== teil && !(w.startsWith(teil) && zaehl.get(w) === 1 && w.length === teil.length))
      .map((w) => ({ label: w, einfuegen: w, info: 'aus deinem Code' }));
  }

  // Wort-Vorschläge: einzelnes Wort – und für Einträge aus zwei Wörtern („int main", „ORDER BY") auch die letzten zwei Wörter
  function woerterFiltern(vorher, wort, items) {
    // Einzelne Buchstaben reichen nur, wenn sie ein Zwei-Wort-Muster fortsetzen (z. B. ORDER B)
    const einzeln = wort.length < 2 ? null : filtern(wort.length, wort, items.filter((it) => !it.label.includes(' ')).concat(items.filter((it) => it.label.includes(' '))));
    const zwei = vorher.match(/(?:^|[^\w.:#])([A-Za-z_]\w*\s+[A-Za-z_]\w*)$/);
    const doppelt = zwei ? filtern(zwei[1].length, zwei[1].replace(/\s+/g, ' '), items.filter((it) => it.label.includes(' '))) : null;
    if (!doppelt) return einzeln;
    const extra = doppelt.items.map((it) => Object.assign({}, it, { laenge: zwei[1].length }));
    const rest = einzeln ? einzeln.items.filter((it) => !extra.some((e) => e.label === it.label)) : [];
    return { laenge: wort.length, items: extra.concat(rest).slice(0, MAX) };
  }

  // Passende Einträge auswählen: Anfang stimmt überein (ohne Groß-/Kleinschreibung).
  // „alle" = auch bei leerem Getippten anbieten (z. B. direkt nach „<").
  function filtern(laenge, teil, items, alle) {
    const t = teil.toLowerCase();
    if (!t && !alle) return null;
    const passend = items.filter((it) => it.label.toLowerCase().startsWith(t)
      && !(it.label.toLowerCase() === t && it.einfuegen === it.label));   // schon fertig getippt
    if (!passend.length) return null;
    passend.sort((a, b) => (a.label.toLowerCase() === t ? -1 : 0) - (b.label.toLowerCase() === t ? -1 : 0));
    return { laenge, items: passend.slice(0, MAX) };
  }

  function finden(sprache, vorher, text, extra) {
    vorher = String(vorher || '');
    if (sprache === 'html') return html(vorher);
    if (sprache === 'css') return css(vorher);
    if (sprache === 'js') return js(vorher, text);
    if (sprache === 'py') return python(vorher, text);
    if (sprache === 'sql') return sql(vorher, text, extra);
    if (sprache === 'cpp') return cpp(vorher, text);
    return null;
  }

  // Einfügetext vorbereiten: Einrückung, Platzhalter $1/$0 → Positionen
  function vorbereiten(einfuegen, einrueckung, zeilenEinzug) {
    let text = einfuegen.replace(/\t/g, einrueckung).replace(/\n/g, '\n' + zeilenEinzug);
    const marken = {};
    for (const mark of ['$1', '$2', '$0']) {
      // Kommt eine Marke mehrfach vor (z. B. sort($1.begin(), $1.end())), zählt die erste als Sprungziel
      let i;
      while ((i = text.indexOf(mark)) !== -1) {
        if (marken[mark] == null) marken[mark] = i;
        text = text.slice(0, i) + text.slice(i + 2);
        for (const k in marken) if (k !== mark && marken[k] > i) marken[k] -= 2;
      }
    }
    // Reihenfolge der Sprungziele: $1, $2, dann $0; ohne Marken: ans Ende
    const ziele = ['$1', '$2', '$0'].filter((k) => marken[k] != null).map((k) => marken[k]);
    return { text, ziele: ziele.length ? ziele : [text.length] };
  }

  CA.vorschlaege = { finden, vorbereiten, sqlWoerter };
})();
