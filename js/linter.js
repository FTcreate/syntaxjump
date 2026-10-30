/* Einfache Fehler- und Warnungsprüfung für HTML und CSS.
   Ziel: typische Anfängerfehler früh und verständlich melden.
   Das ist kein vollständiger Validator – im Zweifel lieber eine Warnung zu wenig als eine falsche. */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});

  const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
  // Diese Tags dürfen laut HTML-Standard ohne Schluss-Tag enden – wir warnen nur
  const OPTIONAL_CLOSE = new Set(['p', 'li', 'td', 'th', 'tr', 'thead', 'tbody', 'tfoot', 'option', 'dt', 'dd', 'html', 'head', 'body']);
  const KNOWN = new Set(('a abbr address area article aside audio b base bdi bdo blockquote body br button canvas caption cite code col colgroup data datalist dd del details dfn dialog div dl dt em embed fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 head header hgroup hr html i iframe img input ins kbd label legend li link main map mark menu meta meter nav noscript object ol optgroup option output p picture pre progress q rp rt ruby s samp script search section select slot small source span strong style sub summary sup table tbody td template textarea tfoot th thead time title tr track u ul var video wbr svg path circle rect line polyline polygon g text defs use ellipse').split(' '));
  const ATTR_TYPOS = { scr: 'src', herf: 'href', hrf: 'href', atl: 'alt', calss: 'class', clas: 'class', classe: 'class', stlye: 'style', tpye: 'type', typ: 'type', lable: 'label', palceholder: 'placeholder', placholder: 'placeholder' };

  function lineAt(src, index) {
    let n = 1;
    for (let i = 0; i < index && i < src.length; i++) if (src.charCodeAt(i) === 10) n++;
    return n;
  }

  function lintHTML(src) {
    const out = [];
    const add = (typ, zeile, text) => out.push({ typ, zeile, text, datei: 'html' });
    const stack = [];
    const ids = new Map();
    // Kommentare durch Leerzeichen ersetzen (Zeilenumbrüche bleiben, damit Zeilennummern stimmen)
    const clean = src.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '));
    if (/<!--(?![\s\S]*-->)/.test(clean)) add('error', lineAt(src, clean.indexOf('<!--')), 'Ein Kommentar `<!--` wird nie mit `-->` geschlossen. Alles danach ist unsichtbar.');

    const tagRe = /<(\/?)([a-zA-Z][\w-]*)([^<>]*?)(\/?)>|<(\/?)([a-zA-Z][\w-]*)([^<>]*)(?=<)/g;
    let m;
    while ((m = tagRe.exec(clean))) {
      const zeile = lineAt(clean, m.index);
      if (m[6]) {
        add('error', zeile, 'Dem Tag `<' + m[5] + m[6] + '` fehlt die schließende spitze Klammer `>`.');
        continue;
      }
      const isClose = m[1] === '/';
      const name = m[2].toLowerCase();
      const attrs = m[3] || '';
      if (!KNOWN.has(name) && !name.includes('-')) {
        add('warn', zeile, 'Unbekanntes Element `<' + name + '>`. Ist das ein Tippfehler?');
      }
      if (isClose) {
        if (VOID.has(name)) { add('warn', zeile, '`<' + name + '>` ist ein leeres Element und braucht kein Schluss-Tag `</' + name + '>`.'); continue; }
        const idx = stack.map((s) => s.name).lastIndexOf(name);
        if (idx === -1) {
          add('error', zeile, 'Schluss-Tag `</' + name + '>` ohne passendes Start-Tag `<' + name + '>`.');
        } else {
          for (let k = stack.length - 1; k > idx; k--) {
            const open = stack[k];
            if (OPTIONAL_CLOSE.has(open.name)) continue;
            add('error', open.zeile, '`<' + open.name + '>` (Zeile ' + open.zeile + ') wurde nicht geschlossen, bevor `</' + name + '>` in Zeile ' + zeile + ' kam.');
          }
          stack.length = idx;
        }
        continue;
      }
      // Attribute prüfen
      const attrNames = [...attrs.matchAll(/([^\s=\/"']+)(\s*=\s*("[^"]*"|'[^']*'|[^\s"'>]+))?/g)].map((a) => ({ name: a[1].toLowerCase(), wert: a[3] }));
      for (const a of attrNames) {
        if (ATTR_TYPOS[a.name]) add('warn', zeile, 'Attribut `' + a.name + '` – meintest du `' + ATTR_TYPOS[a.name] + '`?');
        if (a.name === 'id' && a.wert) {
          const v = a.wert.replace(/^["']|["']$/g, '');
          if (ids.has(v)) add('warn', zeile, 'Die id `' + v + '` gibt es schon in Zeile ' + ids.get(v) + '. Eine id muss auf der Seite eindeutig sein.');
          else ids.set(v, zeile);
        }
      }
      if ((attrs.match(/"/g) || []).length % 2 === 1) add('error', zeile, 'Im Tag `<' + name + '>` fehlt ein Anführungszeichen `"`.');
      const has = (n) => attrNames.some((a) => a.name === n);
      if (name === 'img' && !has('alt')) add('warn', zeile, '`<img>` ohne `alt`-Attribut. Der Alternativtext ist wichtig für Screenreader und falls das Bild nicht lädt.');
      if (name === 'img' && !has('src')) add('error', zeile, '`<img>` ohne `src`-Attribut – es weiß nicht, welches Bild es zeigen soll.');
      if (name === 'a' && !has('href')) add('warn', zeile, '`<a>` ohne `href` ist kein echter Link.');
      if (VOID.has(name)) continue;
      if (m[4] === '/') continue; // <div /> – in HTML eigentlich nicht korrekt, aber hier toleriert
      stack.push({ name, zeile });
      // Inhalt von <script>/<style> überspringen
      if (name === 'script' || name === 'style') {
        const end = clean.toLowerCase().indexOf('</' + name, tagRe.lastIndex);
        if (end === -1) { add('error', zeile, '`<' + name + '>` wird nie geschlossen.'); stack.pop(); break; }
        tagRe.lastIndex = end;
      }
    }
    for (const open of stack) {
      if (OPTIONAL_CLOSE.has(open.name)) {
        if (!['html', 'head', 'body'].includes(open.name)) add('warn', open.zeile, '`<' + open.name + '>` wird nicht geschlossen. Erlaubt, aber `</' + open.name + '>` macht den Code klarer.');
      } else {
        add('error', open.zeile, '`<' + open.name + '>` wird nie geschlossen. Es fehlt `</' + open.name + '>`.');
      }
    }
    return out.sort((a, b) => a.zeile - b.zeile);
  }

  // supports(prop) / supportsValue(prop, value) sind optional (im Browser: CSS.supports)
  function lintCSS(src, opts) {
    opts = opts || {};
    const out = [];
    const add = (typ, zeile, text) => out.push({ typ, zeile, text, datei: 'css' });
    const clean = src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
    if (/\/\*/.test(clean)) add('error', lineAt(src, clean.indexOf('/*')), 'Ein Kommentar `/*` wird nie mit `*/` geschlossen.');

    const stack = []; // { typ: 'regel' | 'container', zeile }
    let seg = '';
    let segStart = 0;
    let inStr = null;
    const isContainer = (prelude) => /^@(media|supports|layer|container|document|keyframes|-webkit-keyframes)\b/i.test(prelude.trim());
    const isKeyframes = (prelude) => /^@(-webkit-)?keyframes\b/i.test(prelude.trim());

    const checkDecl = (text, start) => {
      const t = text.trim();
      if (!t) return;
      const zeile = lineAt(clean, start + text.indexOf(t));
      const colon = t.indexOf(':');
      if (colon === -1) {
        if (/^@/.test(t)) return;
        add('error', zeile, '`' + t.slice(0, 40) + '` ist keine gültige Angabe – fehlt der Doppelpunkt zwischen Eigenschaft und Wert?');
        return;
      }
      const prop = t.slice(0, colon).trim();
      let value = t.slice(colon + 1).trim();
      // Zwei Deklarationen ohne Semikolon dazwischen
      const nl = value.match(/\n\s*([\w-]+)\s*:/);
      if (nl) {
        add('error', zeile, 'Nach `' + prop + ': ' + value.split('\n')[0].trim() + '` fehlt vermutlich ein Semikolon `;`.');
        value = value.split('\n')[0].trim();
      }
      if (!/^-{0,2}[a-zA-Z][\w-]*$/.test(prop)) { add('error', zeile, 'Ungültiger Eigenschaftsname `' + prop + '`.'); return; }
      if (!value) { add('warn', zeile, 'Die Eigenschaft `' + prop + '` hat keinen Wert.'); return; }
      if (/\d\s+(px|rem|em|vh|vw|%|s|ms|deg)\b/.test(value)) add('warn', zeile, 'Zwischen Zahl und Einheit darf kein Leerzeichen stehen: `' + value + '`.');
      if (prop.startsWith('--')) return;
      if (opts.supports && !opts.supports(prop)) {
        add('warn', zeile, 'Unbekannte Eigenschaft `' + prop + '` – Tippfehler? Der Browser ignoriert diese Zeile.');
        return;
      }
      const cleanVal = value.replace(/!important\s*$/i, '').trim();
      if (opts.supportsValue && !/var\(|env\(|attr\(/.test(cleanVal) && !opts.supportsValue(prop, cleanVal)) {
        add('warn', zeile, 'Der Wert `' + cleanVal + '` ist für `' + prop + '` ungültig. Der Browser ignoriert diese Zeile.');
      }
    };

    for (let i = 0; i < clean.length; i++) {
      const c = clean[i];
      if (inStr) { if (c === inStr && clean[i - 1] !== '\\') inStr = null; seg += c; continue; }
      if (c === '"' || c === "'") { inStr = c; seg += c; continue; }
      const top = stack[stack.length - 1];
      if (c === '{') {
        const prelude = seg.trim();
        const zeile = lineAt(clean, segStart + seg.indexOf(prelude));
        if (!prelude) add('error', zeile, 'Vor `{` fehlt ein Selektor.');
        if (top && top.typ === 'regel' && /:\s*[^;]*$/.test(prelude) && !/[&.#\[]/.test(prelude) && /^[\w-]+\s*:/.test(prelude)) {
          add('error', top.zeile, 'Die Regel ab Zeile ' + top.zeile + ' wurde wahrscheinlich nicht mit `}` geschlossen.');
        }
        stack.push({ typ: isContainer(prelude) ? 'container' : 'regel', keyframes: top && top.keyframes, zeile, prelude });
        if (isKeyframes(prelude)) stack[stack.length - 1].keyframes = true;
        seg = ''; segStart = i + 1;
        continue;
      }
      if (c === '}') {
        if (top && top.typ === 'regel') checkDecl(seg, segStart);
        else if (seg.trim()) add('error', lineAt(clean, segStart + seg.indexOf(seg.trim())), '`' + seg.trim().slice(0, 40) + '` steht außerhalb einer Regel.');
        if (!stack.length) add('error', lineAt(clean, i), 'Eine schließende Klammer `}` zu viel.');
        else stack.pop();
        seg = ''; segStart = i + 1;
        continue;
      }
      if (c === ';') {
        if (top && top.typ === 'regel') checkDecl(seg, segStart);
        else if (!/^\s*@(import|charset|layer|namespace)/i.test(seg) && seg.trim()) add('error', lineAt(clean, segStart + seg.indexOf(seg.trim())), '`' + seg.trim().slice(0, 40) + '` steht außerhalb einer Regel (fehlt `{`?).');
        seg = ''; segStart = i + 1;
        continue;
      }
      seg += c;
    }
    if (seg.trim()) {
      const top = stack[stack.length - 1];
      if (top && top.typ === 'regel') checkDecl(seg, segStart);
      else add('error', lineAt(clean, segStart + seg.indexOf(seg.trim())), '`' + seg.trim().slice(0, 40) + '` – unvollständige Regel (fehlt `{ … }`?).');
    }
    for (const open of stack) add('error', open.zeile, 'Die Regel `' + (open.prelude || '').slice(0, 30) + '` (Zeile ' + open.zeile + ') wird nie mit `}` geschlossen.');
    return out.sort((a, b) => a.zeile - b.zeile);
  }

  // JavaScript: nur Syntax prüfen, ohne den Code auszuführen
  function lintJS(src, compile) {
    if (!src.trim() || !compile) return [];
    try { compile(src); return []; }
    catch (e) { return [{ typ: 'error', zeile: null, text: 'Syntaxfehler: ' + e.message, datei: 'js' }]; }
  }

  CA.linter = { lintHTML, lintCSS, lintJS, lineAt };
})();
