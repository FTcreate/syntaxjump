/* Vorschläge beim Tippen (Autovervollständigung) für den Code-Editor.
   Dieses Modul berechnet nur, WAS vorgeschlagen wird – die Anzeige übernimmt editor.js.
   finden(sprache, vorher, text, extra) liefert { laenge, items } oder null:
     laenge  = so viele Zeichen vor dem Cursor werden ersetzt (das bereits Getippte)
     items   = [{ label, einfuegen, info, k, erklaerung }]
   Jeder Vorschlag hat einen Schlüssel k (z. B. „html:tag:h1"); die Erklärung für das „?" steht
   in js/vorschlaege-erklaerungen.js. Platzhalter in „einfuegen": $1 = erste Cursorposition,
   $2 = zweite, $0 = letzte (Tab springt weiter), \t = eine Einrückungsebene. */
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
  const GERUEST = { label: '!', einfuegen: '<!doctype html>\n<html lang="de">\n<head>\n\t<meta charset="utf-8">\n\t<title>$1</title>\n</head>\n<body>\n\t$0\n</body>\n</html>', info: 'HTML-Grundgerüst', k: 'html:geruest' };
  const DOCTYPE = { label: 'doctype', einfuegen: '<!doctype html>\n$0', info: 'Dokumenttyp HTML5', k: 'html:doctype' };

  function tagItems() {
    const items = [];
    for (const [name, s] of Object.entries(HTML_SONDER)) items.push({ label: name, einfuegen: s.t, info: s.i, k: 'html:tag:' + name });
    for (const name of BLOCK) if (!HTML_SONDER[name]) items.push({ label: name, einfuegen: '<' + name + '>\n\t$0\n</' + name + '>', info: BLOCK_INFO[name] || '', k: 'html:tag:' + name });
    for (const [name, info] of Object.entries(INLINE)) items.push({ label: name, einfuegen: '<' + name + '>$0</' + name + '>', info, k: 'html:tag:' + name });
    return items;
  }
  const TAGS = tagItems();

  const ATTR_ALLGEMEIN = ['class', 'id', 'style', 'title'];
  const ATTR_TAG = { a: ['href', 'target'], img: ['src', 'alt', 'width', 'height'], input: ['type', 'name', 'placeholder', 'value', 'required', 'id'],
    label: ['for'], html: ['lang'], meta: ['charset', 'name', 'content'], link: ['rel', 'href'], script: ['src'], form: ['action', 'method'],
    button: ['type', 'onclick'], ol: ['start'], td: ['colspan'], th: ['colspan'] };
  const attrItem = (a) => ({ label: a, einfuegen: a === 'required' ? 'required' : a + '="$0"', info: 'Attribut', k: 'html:attr:' + a });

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

    if (vorher.trim() === '!') return { laenge: vorher.length - vorher.lastIndexOf('!'), items: [GERUEST] };
    let m;
    if ((m = vorher.match(/<!([a-zA-Z]*)$/))) return filtern(m[0].length, m[1], [DOCTYPE]);
    if ((m = vorher.match(/<\/([a-zA-Z0-9]*)$/))) {
      const offen = offeneTags(vorher).reverse();
      return filtern(m[0].length, m[1], [...new Set(offen)].map((t) => ({ label: t, einfuegen: '</' + t + '>', info: 'schließt <' + t + '>', k: 'html:zu:' + t })), true);
    }
    if ((m = vorher.match(/<([a-zA-Z][a-zA-Z0-9]*)?$/))) return filtern(m[0].length, m[1] || '', TAGS, true);
    // Attribute im öffnenden Tag (nicht innerhalb von Anführungszeichen)
    if ((m = vorher.match(/<([a-zA-Z][a-zA-Z0-9]*)(\s[^<>]*)?\s([a-zA-Z-]*)$/)) && ((m[2] || '').split('"').length % 2 === 1)) {
      const namen = [...new Set([...(ATTR_TAG[m[1].toLowerCase()] || []), ...ATTR_ALLGEMEIN])];
      return filtern(m[3].length, m[3], namen.map(attrItem), true);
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
  const CSS_AT = [
    { label: '@media', einfuegen: '@media (max-width: $1px) {\n\t$0\n}', info: 'nur bei schmalen Bildschirmen', k: 'css:@media' },
    { label: '@keyframes', einfuegen: '@keyframes $1 {\n\tfrom { $0 }\n\tto {  }\n}', info: 'Animation', k: 'css:@keyframes' },
  ];
  const propItem = (p) => ({ label: p, einfuegen: p + ': $0;', info: 'Eigenschaft', k: 'css:prop:' + p });

  function css(vorher) {
    const auf = (vorher.match(/\{/g) || []).length;
    const zu = (vorher.match(/\}/g) || []).length;
    let m;
    if (auf > zu) {
      const dekl = vorher.slice(Math.max(vorher.lastIndexOf(';'), vorher.lastIndexOf('{')) + 1);
      if ((m = dekl.match(/^\s*([a-z-]+)\s*:\s*([a-z0-9#-]*)$/))) {
        const werte = CSS_WERTE[m[1]] || [];
        return filtern(m[2].length, m[2], werte.map((w) => ({ label: w, einfuegen: w, info: m[1], k: 'css:wert:' + m[1] + ':' + w })), true);
      }
      if ((m = dekl.match(/^\s*([a-z-]*)$/)) && m[1].length >= 1) return filtern(m[1].length, m[1], CSS_PROPS.map(propItem));
      return null;
    }
    if ((m = vorher.match(/(?:^|\n|\})\s*(@[a-z-]*)$/))) return filtern(m[1].length, m[1], CSS_AT, true);
    if ((m = vorher.match(/(?:^|\n|\})\s*([a-z][a-z0-9]*)$/)) && m[1].length >= 1) {
      return filtern(m[1].length, m[1], CSS_SELEKTOREN.map((s) => ({ label: s, einfuegen: s + ' {\n\t$0\n}', info: 'Regel', k: 'css:sel:' + s })));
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
    ['document.querySelector', "document.querySelector('$0')", 'Element suchen'], ['true', 'true', 'wahr'], ['false', 'false', 'falsch'], ['null', 'null', 'kein Wert'],
    ['async', 'async ', ''], ['await', 'await ', ''], ['break', 'break;', ''], ['continue', 'continue;', ''],
  ];
  const jsMitglied = (obj) => ([l, t]) => ({ label: l, einfuegen: t, info: (obj === '*' ? '' : obj) + '.', k: 'js:mit:' + obj + '.' + l });
  const JS_WORT_ITEMS = JS_WOERTER.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i, k: 'js:wort:' + l }));

  function js(vorher, ganz) {
    let m;
    if ((m = vorher.match(/([A-Za-z_$][\w$]*)\.([A-Za-z_$][\w$]*)?$/))) {
      const obj = JS_MITGLIEDER[m[1]] ? m[1] : '*';
      return filtern((m[2] || '').length, m[2] || '', JS_MITGLIEDER[obj].map(jsMitglied(obj)).map((it) => Object.assign(it, { info: m[1] + '.' })), true);
    }
    if ((m = vorher.match(/(?:^|[^\w$.])([A-Za-z_$][\w$]*)$/))) {
      return woerterFiltern(vorher, m[1], JS_WORT_ITEMS.concat(dokumentWoerter(ganz, m[1], JS_WOERTER.map((w) => w[0]))));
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
    ['str', 'str($0)', 'in Text umwandeln'], ['len', 'len($0)', 'Länge'], ['range', 'range($0)', 'Zahlenfolge'], ['list', 'list($0)', 'Liste'], ['dict', 'dict($0)', 'Dictionary'],
    ['set', 'set($0)', 'Menge'], ['sorted', 'sorted($0)', 'sortierte Kopie'], ['sum', 'sum($0)', 'Summe'], ['min', 'min($0)', 'kleinster Wert'], ['max', 'max($0)', 'größter Wert'],
    ['round', 'round($0)', 'runden'], ['abs', 'abs($0)', 'Betrag'], ['type', 'type($0)', 'Datentyp'], ['enumerate', 'enumerate($0)', 'mit Nummer'], ['zip', 'zip($0)', 'paarweise'],
    ['def', 'def $1():\n\t$0', 'Funktion'], ['if', 'if $1:\n\t$0', 'Bedingung'], ['elif', 'elif $1:\n\t$0', 'sonst wenn'], ['else', 'else:\n\t$0', 'sonst'],
    ['for', 'for $1 in $2:\n\t$0', 'Schleife'], ['for i in range', 'for i in range($1):\n\t$0', 'Zählschleife'], ['while', 'while $1:\n\t$0', 'Schleife'],
    ['return', 'return $0', 'Rückgabe'], ['import', 'import $0', 'Modul laden'], ['from', 'from $1 import $0', 'Teil eines Moduls'], ['True', 'True', 'wahr'], ['False', 'False', 'falsch'],
    ['None', 'None', 'kein Wert'], ['and', 'and ', 'und'], ['or', 'or ', 'oder'], ['not', 'not ', 'nicht'], ['break', 'break', ''], ['continue', 'continue', ''], ['pass', 'pass', ''],
    ['class', 'class $1:\n\t$0', 'Klasse'], ['try', 'try:\n\t$1\nexcept $0:\n\t', 'Fehler abfangen'],
  ];
  const PY_METH_ITEMS = PY_METHODEN.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i, k: 'py:meth:' + l }));
  const PY_WORT_ITEMS = PY_WOERTER.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i, k: 'py:wort:' + l }));

  function python(vorher, ganz) {
    let m;
    if ((m = vorher.match(/(?:[A-Za-z_]\w*|[)\]"'])\.([A-Za-z_]\w*)?$/))) return filtern((m[1] || '').length, m[1] || '', PY_METH_ITEMS, true);
    if ((m = vorher.match(/(?:^|[^\w.])([A-Za-z_]\w*)$/))) {
      return woerterFiltern(vorher, m[1], PY_WORT_ITEMS.concat(dokumentWoerter(ganz, m[1], PY_WOERTER.map((w) => w[0]))));
    }
    return null;
  }

  // ── SQL ─────────────────────────────────────────────────────────────
  const SQL_WOERTER = [
    ['SELECT', 'SELECT $0', 'Spalten auswählen'], ['FROM', 'FROM $0', 'Tabelle'], ['WHERE', 'WHERE $0', 'Zeilen filtern'], ['AND', 'AND $0', 'und'], ['OR', 'OR $0', 'oder'],
    ['NOT', 'NOT $0', 'nicht'], ['IN', 'IN ($0)', 'in einer Liste'], ['BETWEEN', 'BETWEEN $1 AND $0', 'Bereich'], ['LIKE', "LIKE '$0'", 'Muster'],
    ['IS NULL', 'IS NULL', 'Wert fehlt'], ['IS NOT NULL', 'IS NOT NULL', 'Wert vorhanden'], ['AS', 'AS $0', 'neuer Name'], ['DISTINCT', 'DISTINCT $0', 'ohne Duplikate'],
    ['ORDER BY', 'ORDER BY $0', 'sortieren'], ['GROUP BY', 'GROUP BY $0', 'gruppieren'], ['HAVING', 'HAVING $0', 'Gruppen filtern'], ['LIMIT', 'LIMIT $0', 'begrenzen'],
    ['OFFSET', 'OFFSET $0', 'überspringen'], ['ASC', 'ASC', 'aufsteigend'], ['DESC', 'DESC', 'absteigend'], ['JOIN', 'JOIN $1 ON $0', 'Tabellen verbinden'],
    ['LEFT JOIN', 'LEFT JOIN $1 ON $0', 'auch ohne Partner'], ['ON', 'ON $0', 'Verbindung'], ['COUNT(*)', 'COUNT(*)', 'Zeilen zählen'], ['COUNT', 'COUNT($0)', 'Werte zählen'],
    ['SUM', 'SUM($0)', 'Summe'], ['AVG', 'AVG($0)', 'Durchschnitt'], ['MIN', 'MIN($0)', 'kleinster Wert'], ['MAX', 'MAX($0)', 'größter Wert'], ['ROUND', 'ROUND($1, 2)', 'runden'],
    ['UPPER', 'UPPER($0)', 'groß'], ['LOWER', 'LOWER($0)', 'klein'], ['LENGTH', 'LENGTH($0)', 'Länge'], ['SUBSTR', 'SUBSTR($1, 1, $0)', 'Textteil'],
    ['strftime', "strftime('%Y-%m', $0)", 'Datum zerlegen'], ['CASE', 'CASE\n\tWHEN $1 THEN $0\n\tELSE \nEND', 'Fallunterscheidung'],
    ['INSERT INTO', 'INSERT INTO $1 VALUES ($0);', 'Zeile einfügen'], ['UPDATE', 'UPDATE $1 SET $0', 'ändern'], ['DELETE FROM', 'DELETE FROM $1 WHERE $0', 'löschen'],
    ['CREATE TABLE', 'CREATE TABLE $1 (\n\t$0\n);', 'Tabelle anlegen'], ['NULL', 'NULL', 'kein Wert'],
  ];
  const SQL_ITEMS = SQL_WOERTER.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i, k: 'sql:wort:' + l }));

  function sql(vorher, ganz, extra) {
    const m = vorher.match(/(?:^|[^\w.])([A-Za-z_]\w*)$/);
    if (!m) return null;
    const items = SQL_ITEMS.concat((extra || []).map((w) => ({ label: w, einfuegen: w, info: 'Datenbank', k: 'sql:db' })));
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
    ['max_element', 'max_element($1.begin(), $1.end())', 'Maximum'], ['size_t', 'size_t', 'Größe/Index'], ['greater', 'greater<int>()', 'absteigend'],
    ['tolower', 'tolower($0)', 'klein'], ['toupper', 'toupper($0)', 'groß']];
  const CPP_METHODEN = [['push_back', 'push_back($0);', 'anhängen'], ['size', 'size()', 'Anzahl'], ['length', 'length()', 'Länge'], ['empty', 'empty()', 'leer?'],
    ['at', 'at($0)', 'Zugriff mit Prüfung'], ['substr', 'substr($1, $0)', 'Textteil'], ['begin', 'begin()', 'Anfang'], ['end', 'end()', 'hinter dem Ende'], ['back', 'back()', 'letztes'],
    ['front', 'front()', 'erstes'], ['find', 'find($0)', 'suchen'], ['contains', 'contains($0)', 'enthalten?'], ['clear', 'clear();', 'leeren'], ['erase', 'erase($0)', 'entfernen']];
  const CPP_HEADER = ['iostream', 'string', 'vector', 'map', 'algorithm', 'cctype', 'functional', 'cmath'];
  const CPP_WOERTER = [
    ['int main', 'int main() {\n\t$0\n\treturn 0;\n}', 'Hauptprogramm'], ['main', 'int main() {\n\t$0\n\treturn 0;\n}', 'Hauptprogramm'], ['if', 'if ($1) {\n\t$0\n}', 'Bedingung'], ['else', 'else {\n\t$0\n}', 'sonst'],
    ['else if', 'else if ($1) {\n\t$0\n}', 'sonst wenn'], ['for', 'for (int i = 0; i < $1; i++) {\n\t$0\n}', 'Zählschleife'],
    ['for each', 'for (const auto& $1 : $2) {\n\t$0\n}', 'jedes Element'], ['while', 'while ($1) {\n\t$0\n}', 'Schleife'],
    ['switch', 'switch ($1) {\n\tcase $0:\n\t\tbreak;\n\tdefault:\n\t\tbreak;\n}', 'Fallauswahl'], ['case', 'case $1:\n\t$0\n\tbreak;', 'ein Fall'],
    ['return', 'return $0;', 'Rückgabe'], ['cout', 'std::cout << $0 << std::endl;', 'Ausgabe'], ['cin', 'std::cin >> $0;', 'Eingabe'],
    ['endl', 'std::endl', 'Zeilenende'], ['string', 'std::string ', 'Text'], ['vector', 'std::vector<$0> ', 'Liste'],
    ['int', 'int ', 'ganze Zahl'], ['double', 'double ', 'Kommazahl'], ['bool', 'bool ', 'wahr/falsch'], ['char', 'char ', 'Zeichen'], ['void', 'void ', 'kein Rückgabewert'],
    ['auto', 'auto ', 'Typ ableiten'], ['const', 'const ', 'unveränderlich'], ['true', 'true', 'wahr'], ['false', 'false', 'falsch'], ['break', 'break;', ''], ['continue', 'continue;', ''],
    ['struct', 'struct $1 {\n\t$0\n};', 'eigener Datentyp'], ['static_cast', 'static_cast<double>($0)', 'umwandeln'],
  ];
  const CPP_STD_ITEMS = CPP_STD.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i, k: 'cpp:std:' + l }));
  const CPP_METH_ITEMS = CPP_METHODEN.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i, k: 'cpp:meth:' + l }));
  const CPP_WORT_ITEMS = CPP_WOERTER.map(([l, t, i]) => ({ label: l, einfuegen: t, info: i, k: 'cpp:wort:' + l }));
  const CPP_INCLUDE = [{ label: '#include', einfuegen: '#include <$0>', info: 'Bibliothek einbinden', k: 'cpp:include' }]
    .concat(CPP_HEADER.map((h) => ({ label: '#include <' + h + '>', einfuegen: '#include <' + h + '>\n', info: 'Bibliothek', k: 'cpp:hdr:' + h })));

  function cpp(vorher, ganz) {
    let m;
    if ((m = vorher.match(/#include\s*<(\w*)$/))) return filtern(m[1].length, m[1], CPP_HEADER.map((h) => ({ label: h, einfuegen: h + '>', info: 'Bibliothek', k: 'cpp:hdr:' + h })), true);
    if ((m = vorher.match(/(?:^|\n)\s*(#\w*)$/))) return filtern(m[1].length, m[1], CPP_INCLUDE, true);
    if ((m = vorher.match(/std::(\w*)$/))) return filtern(m[1].length, m[1], CPP_STD_ITEMS, true);
    if ((m = vorher.match(/(?:[A-Za-z_]\w*|[)\]])\s*(?:\.|->)(\w*)$/))) return filtern(m[1].length, m[1], CPP_METH_ITEMS, true);
    if ((m = vorher.match(/(?:^|[^\w:.#])([A-Za-z_]\w*)$/))) {
      return woerterFiltern(vorher, m[1], CPP_WORT_ITEMS.concat(dokumentWoerter(ganz, m[1], CPP_WOERTER.map((w) => w[0]))));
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
      .filter((w) => !schon.has(w.toLowerCase()) && w !== teil)
      .map((w) => ({ label: w, einfuegen: w, info: 'aus deinem Code', k: 'eigen' }));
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

  // Erklärung für das „?" – aus js/vorschlaege-erklaerungen.js, für erzeugte Einträge aus einer Vorlage
  // Auf Englisch kommen die Texte aus js/vorschlaege-erklaerungen-en.js (CA.vorschlaegeErklaerungenEN)
  function erklaerung(it) {
    const en = CA.sprache && CA.sprache.aktuell() === 'en';
    const t = (s, w) => (CA.sprache ? CA.sprache.t(s, w) : s.replace(/\{(\w+)\}/g, (m, k) => w[k]));
    const E = (en && CA.vorschlaegeErklaerungenEN) || CA.vorschlaegeErklaerungen || {};
    if (E[it.k]) return E[it.k];
    const teile = String(it.k || '').split(':');
    if (teile[0] === 'html' && teile[1] === 'zu') return t('Schließt das zuletzt geöffnete `<{tag}>`. Zu jedem öffnenden Tag gehört ein schließendes – sonst gerät der Aufbau der Seite durcheinander.', { tag: teile[2] });
    if (teile[0] === 'css' && teile[1] === 'sel') return t('Eine CSS-Regel für alle `<{tag}>`-Elemente der Seite. Zwischen die geschweiften Klammern schreibst du Eigenschaften, zum Beispiel `color: red;`.', { tag: teile[2] });
    if (teile[0] === 'css' && teile[1] === 'wert') return t('Setzt `{prop}` auf den Wert `{wert}`.', { prop: teile[2], wert: teile.slice(3).join(':') }) + ' ' + (E['css:prop:' + teile[2]] || '');
    if (it.k === 'sql:db') return t('Ein Name aus der Beispieldatenbank – eine Tabelle oder eine Spalte. Mit „Datenbank ansehen" siehst du, was darin steht.');
    if (it.k === 'eigen') return t('Ein Name aus deinem eigenen Code, zum Beispiel eine Variable oder Funktion, die du schon angelegt hast. Übernehmen spart Tipparbeit und verhindert Tippfehler.');
    return it.info ? t(it.info) : '';
  }

  function finden(sprache, vorher, text, extra) {
    vorher = String(vorher || '');
    let r = null;
    if (sprache === 'html') r = html(vorher);
    else if (sprache === 'css') r = css(vorher);
    else if (sprache === 'js') r = js(vorher, text);
    else if (sprache === 'py') r = python(vorher, text);
    else if (sprache === 'sql') r = sql(vorher, text, extra);
    else if (sprache === 'cpp') r = cpp(vorher, text);
    if (r) r.items = r.items.map((it) => Object.assign({}, it, { erklaerung: erklaerung(it) }));
    return r;
  }

  // Alle fest eingebauten Vorschläge – für die Tests, damit keiner ohne Erklärung bleibt
  function katalog() {
    const js = Object.entries(JS_MITGLIEDER).flatMap(([obj, liste]) => liste.map(jsMitglied(obj)));
    const attr = [...new Set([...Object.values(ATTR_TAG).flat(), ...ATTR_ALLGEMEIN])].map(attrItem);
    return [GERUEST, DOCTYPE, ...TAGS, ...attr, ...CSS_PROPS.map(propItem), ...CSS_AT, ...js, ...JS_WORT_ITEMS, ...PY_METH_ITEMS, ...PY_WORT_ITEMS,
      ...SQL_ITEMS, ...CPP_STD_ITEMS, ...CPP_METH_ITEMS, ...CPP_WORT_ITEMS, ...CPP_INCLUDE];
  }

  // Einfügetext vorbereiten: Einrückung, Platzhalter $1/$2/$0 → Positionen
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

  // Vorschau für das Erklärfeld: so sieht das Eingefügte aus (Platzhalter als „…")
  function vorschau(einfuegen) {
    return String(einfuegen).replace(/\t/g, '  ').replace(/\$[0-2]/g, '…').replace(/\n+$/, '');
  }

  CA.vorschlaege = { finden, vorbereiten, vorschau, sqlWoerter, katalog };
})();
