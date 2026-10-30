/* Syntaxhervorhebung für HTML, CSS, JavaScript, Python, SQL und C++.
   Bewusst klein gehalten: Ein Tokenizer zerlegt den Text mit regulären Ausdrücken
   und färbt die Teile über CSS-Klassen (t-tag, t-attr, ...). Er prüft keine Korrektheit. */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const span = (cls, s) => '<span class="' + cls + '">' + esc(s) + '</span>';

  function css(src) {
    let out = '';
    let i = 0;
    let inBlock = 0;        // Tiefe der geschweiften Klammern
    let afterColon = false; // innerhalb eines Werts?
    while (i < src.length) {
      const rest = src.slice(i);
      let m;
      if ((m = rest.match(/^\/\*[\s\S]*?(\*\/|$)/))) { out += span('t-com', m[0]); }
      else if ((m = rest.match(/^("([^"\\\n]|\\.)*"?|'([^'\\\n]|\\.)*'?)/))) { out += span('t-str', m[0]); }
      else if ((m = rest.match(/^@[\w-]+/))) { out += span('t-at', m[0]); }
      else if ((m = rest.match(/^[{}]/))) {
        inBlock += m[0] === '{' ? 1 : -1; if (inBlock < 0) inBlock = 0;
        afterColon = false; out += span('t-punc', m[0]);
      }
      else if ((m = rest.match(/^[;]/))) { afterColon = false; out += span('t-punc', m[0]); }
      else if (inBlock && !afterColon && (m = rest.match(/^[\w-]+(?=\s*:)/))) { out += span('t-prop', m[0]); }
      else if (inBlock && !afterColon && (m = rest.match(/^:/))) { afterColon = true; out += span('t-punc', m[0]); }
      else if (afterColon && (m = rest.match(/^#[0-9a-fA-F]{3,8}\b/))) { out += span('t-num', m[0]); }
      else if (afterColon && (m = rest.match(/^-?\d*\.?\d+(px|rem|em|%|vh|vw|s|ms|deg|fr)?/))) { out += span('t-num', m[0]); }
      else if (afterColon && (m = rest.match(/^[\w-]+/))) { out += span('t-val', m[0]); }
      else if (!inBlock && (m = rest.match(/^[^{\/"';@]+/))) {
        // Selektor bis zur Klammer – bei verschachtelten @media-Blöcken zählt der Inhalt als neuer Selektor
        out += span('t-sel', m[0]);
      }
      else if (inBlock && !afterColon && (m = rest.match(/^[^{}:;\/"']+(?=\{)/))) { out += span('t-sel', m[0]); }
      else { m = [rest[0]]; out += esc(m[0]); }
      i += m[0].length;
    }
    return out;
  }

  const JS_KW = /^(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|import|export|from|default|try|catch|finally|throw|async|await|of|in|typeof|instanceof|this|null|undefined|true|false)\b/;

  function js(src) {
    let out = '';
    let i = 0;
    while (i < src.length) {
      const rest = src.slice(i);
      let m;
      if ((m = rest.match(/^\/\/[^\n]*/)) || (m = rest.match(/^\/\*[\s\S]*?(\*\/|$)/))) out += span('t-com', m[0]);
      else if ((m = rest.match(/^("([^"\\\n]|\\.)*"?|'([^'\\\n]|\\.)*'?|`([^`\\]|\\.)*`?)/))) out += span('t-str', m[0]);
      else if ((m = rest.match(/^\d+(\.\d+)?/))) out += span('t-num', m[0]);
      else if ((m = rest.match(JS_KW)) && !/[\w$]/.test(src[i - 1] || '')) out += span('t-kw', m[0]);
      else if ((m = rest.match(/^[A-Za-z_$][\w$]*(?=\s*\()/))) out += span('t-fn', m[0]);
      else if ((m = rest.match(/^[A-Za-z_$][\w$]*/))) out += esc(m[0]);
      else { m = [rest[0]]; out += /[{}()[\];,.]/.test(m[0]) ? span('t-punc', m[0]) : esc(m[0]); }
      i += m[0].length;
    }
    return out;
  }

  function html(src) {
    let out = '';
    let i = 0;
    while (i < src.length) {
      const rest = src.slice(i);
      let m;
      if ((m = rest.match(/^<!--[\s\S]*?(-->|$)/))) { out += span('t-com', m[0]); i += m[0].length; continue; }
      if ((m = rest.match(/^<!doctype[^>]*>?/i))) { out += span('t-doc', m[0]); i += m[0].length; continue; }
      if ((m = rest.match(/^<\/?[a-zA-Z][\w-]*/))) {
        const tagName = m[0].replace(/[</]/g, '').toLowerCase();
        const isClose = m[0][1] === '/';
        out += span('t-tag', m[0]);
        i += m[0].length;
        // Attribute bis zum ">"
        while (i < src.length) {
          const r = src.slice(i);
          let a;
          if ((a = r.match(/^\/?>/))) { out += span('t-tag', a[0]); i += a[0].length; break; }
          if ((a = r.match(/^("[^"]*"?|'[^']*'?)/))) { out += span('t-str', a[0]); }
          else if ((a = r.match(/^[^\s=>"'\/]+/))) { out += span('t-attr', a[0]); }
          else if ((a = r.match(/^</))) { break; } // unvollständiger Tag
          else { a = [r[0]]; out += esc(a[0]); }
          i += a[0].length;
        }
        // Inhalt von <style> und <script> mit der passenden Sprache färben
        if (!isClose && (tagName === 'style' || tagName === 'script')) {
          const endRe = new RegExp('</' + tagName, 'i');
          const restAfter = src.slice(i);
          const end = restAfter.search(endRe);
          const inner = end === -1 ? restAfter : restAfter.slice(0, end);
          out += tagName === 'style' ? css(inner) : js(inner);
          i += inner.length;
        }
        continue;
      }
      if ((m = rest.match(/^&[#\w]+;/))) { out += span('t-num', m[0]); i += m[0].length; continue; }
      m = rest.match(/^[^<&]+/) || [rest[0]];
      out += esc(m[0]);
      i += m[0].length;
    }
    return out;
  }

  const PY_KW = /^(False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield|match|case)\b/;

  function python(src) {
    let out = '';
    let i = 0;
    while (i < src.length) {
      const rest = src.slice(i);
      let m;
      if ((m = rest.match(/^#[^\n]*/))) out += span('t-com', m[0]);
      // Strings, auch mit Präfix (f"…", r'…') und dreifachen Anführungszeichen
      else if ((m = rest.match(/^[rRbBfFuU]{0,2}("""[\s\S]*?("""|$)|'''[\s\S]*?('''|$)|"([^"\\\n]|\\.)*"?|'([^'\\\n]|\\.)*'?)/)) && /["']/.test(m[0])) out += span('t-str', m[0]);
      else if ((m = rest.match(/^\d+(\.\d+)?/)) && !/[\w]/.test(src[i - 1] || '')) out += span('t-num', m[0]);
      else if ((m = rest.match(PY_KW)) && !/[\w.]/.test(src[i - 1] || '')) out += span('t-kw', m[0]);
      else if ((m = rest.match(/^[A-Za-z_][\w]*(?=\s*\()/))) out += span('t-fn', m[0]);
      else if ((m = rest.match(/^[A-Za-z_][\w]*/))) out += esc(m[0]);
      else { m = [rest[0]]; out += /[{}()[\]:,.]/.test(m[0]) ? span('t-punc', m[0]) : esc(m[0]); }
      i += m[0].length;
    }
    return out;
  }

  const SQL_KW = /^(select|from|where|and|or|not|in|between|like|is|null|as|order|by|asc|desc|limit|offset|distinct|group|having|join|inner|left|right|full|outer|cross|on|using|union|all|insert|into|values|update|set|delete|create|table|drop|alter|add|column|primary|key|foreign|references|unique|default|check|index|view|case|when|then|else|end|exists|true|false|integer|text|real|blob|numeric|begin|commit|rollback|transaction|with|recursive|autoincrement|cascade|if|glob|escape|collate|nocase)\b/i;

  function sql(src) {
    let out = '';
    let i = 0;
    while (i < src.length) {
      const rest = src.slice(i);
      let m;
      if ((m = rest.match(/^--[^\n]*/)) || (m = rest.match(/^\/\*[\s\S]*?(\*\/|$)/))) out += span('t-com', m[0]);
      else if ((m = rest.match(/^'([^']|'')*'?/))) out += span('t-str', m[0]);
      else if ((m = rest.match(/^"[^"\n]*"?/))) out += span('t-attr', m[0]);
      else if ((m = rest.match(/^\d+(\.\d+)?/)) && !/[\w]/.test(src[i - 1] || '')) out += span('t-num', m[0]);
      else if ((m = rest.match(SQL_KW)) && !/[\w.]/.test(src[i - 1] || '')) out += span('t-kw', m[0]);
      else if ((m = rest.match(/^[A-Za-z_][\w]*(?=\s*\()/))) out += span('t-fn', m[0]);
      else if ((m = rest.match(/^[A-Za-z_À-ſ][\wÀ-ſ]*/))) out += esc(m[0]);
      else { m = [rest[0]]; out += /[(),;.*]/.test(m[0]) ? span('t-punc', m[0]) : esc(m[0]); }
      i += m[0].length;
    }
    return out;
  }

  const CPP_KW = /^(alignas|alignof|auto|bool|break|case|catch|char|class|const|constexpr|continue|default|delete|do|double|else|enum|explicit|false|float|for|friend|if|inline|int|long|namespace|new|noexcept|nullptr|operator|override|private|protected|public|return|short|signed|sizeof|static|static_cast|struct|switch|template|this|throw|true|try|typedef|typename|unsigned|using|virtual|void|while|size_t)\b/;

  function cpp(src) {
    let out = '';
    let i = 0;
    while (i < src.length) {
      const rest = src.slice(i);
      let m;
      if ((m = rest.match(/^\/\/[^\n]*/)) || (m = rest.match(/^\/\*[\s\S]*?(\*\/|$)/))) out += span('t-com', m[0]);
      else if ((m = rest.match(/^#\s*\w+(\s*<[^>\n]*>?)?/))) out += span('t-at', m[0]);
      else if ((m = rest.match(/^("([^"\\\n]|\\.)*"?|'([^'\\\n]|\\.)*'?)/))) out += span('t-str', m[0]);
      else if ((m = rest.match(/^\d+(\.\d+)?[fFuUlL]*/)) && !/[\w]/.test(src[i - 1] || '')) out += span('t-num', m[0]);
      else if ((m = rest.match(CPP_KW)) && !/[\w.]/.test(src[i - 1] || '')) out += span('t-kw', m[0]);
      else if ((m = rest.match(/^[A-Za-z_][\w]*(?=\s*\()/))) out += span('t-fn', m[0]);
      else if ((m = rest.match(/^[A-Za-z_][\w]*/))) out += esc(m[0]);
      else { m = [rest[0]]; out += /[{}()[\];,.:<>]/.test(m[0]) ? span('t-punc', m[0]) : esc(m[0]); }
      i += m[0].length;
    }
    return out;
  }

  function highlight(src, lang) {
    src = String(src || '');
    if (lang === 'py' || lang === 'python') return python(src);
    if (lang === 'sql') return sql(src);
    if (lang === 'cpp' || lang === 'c++') return cpp(src);
    if (lang === 'css') return css(src);
    if (lang === 'js' || lang === 'javascript') return js(src);
    if (lang === 'html') return html(src);
    return esc(src);
  }

  CA.highlight = highlight;
})();
