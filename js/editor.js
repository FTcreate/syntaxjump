/* Code-Editor ohne externe Bibliothek
   Technik: Ein durchsichtiges <textarea> (für die Eingabe) liegt exakt über einem <pre> (für die Farben).
   Beide nutzen dieselbe Schrift und dieselben Abstände, daher stehen die Buchstaben genau übereinander.
   Tastatur:  Tab = einrücken (2 Leerzeichen, in Python und C++ 4) · Umschalt+Tab = ausrücken · Enter = Einrückung übernehmen
              Strg+Enter = Ausführen · Esc und dann Tab = Editor verlassen */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});
  // Python und C++ verwenden üblicherweise 4 Leerzeichen pro Ebene, HTML/CSS/JS hier 2
  const einrueckung = (lang) => (lang === 'py' || lang === 'cpp' ? '    ' : '  ');

  function createEditor(container, opts) {
    opts = opts || {};
    let lang = opts.lang || 'html';
    let escaped = false;
    let markers = {};

    const root = document.createElement('div');
    root.className = 'editor';
    root.innerHTML = '<div class="ed-gutter" aria-hidden="true"></div><div class="ed-wrap"><pre class="ed-hl" aria-hidden="true"><code></code></pre><textarea class="ed-ta" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea></div>';
    container.appendChild(root);
    const gutter = root.querySelector('.ed-gutter');
    const pre = root.querySelector('.ed-hl');
    const code = pre.querySelector('code');
    const ta = root.querySelector('textarea');
    ta.setAttribute('aria-label', opts.label || 'Code-Editor');
    ta.value = opts.value || '';

    function paint() {
      // Ein Leerzeichen am Ende, damit eine leere letzte Zeile mitgezeichnet wird
      code.innerHTML = CA.highlight(ta.value, lang) + ' ';
      const lines = ta.value.split('\n').length;
      let g = '';
      for (let i = 1; i <= lines; i++) {
        const m = markers[i];
        g += m ? '<span class="gl ' + m + '">' + i + '</span>\n' : i + '\n';
      }
      gutter.innerHTML = g;
      sync();
    }
    function sync() {
      pre.scrollTop = ta.scrollTop;
      pre.scrollLeft = ta.scrollLeft;
      gutter.scrollTop = ta.scrollTop;
    }

    function replaceRange(start, end, text, selStart, selEnd) {
      ta.setRangeText(text, start, end, 'end');
      if (selStart != null) ta.setSelectionRange(selStart, selEnd == null ? selStart : selEnd);
      ta.dispatchEvent(new Event('input'));
    }

    ta.addEventListener('input', () => { paint(); opts.onChange && opts.onChange(ta.value); });
    ta.addEventListener('scroll', sync);
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { escaped = true; return; }
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); opts.onRun && opts.onRun(); return; }
      const INDENT = einrueckung(lang);
      if (e.key === 'Tab' && !escaped) {
        e.preventDefault();
        const { selectionStart: s, selectionEnd: en, value: v } = ta;
        const lineStart = v.lastIndexOf('\n', s - 1) + 1;
        if (s === en && !e.shiftKey) { replaceRange(s, en, INDENT); return; }
        // Mehrere Zeilen ein- oder ausrücken
        const block = v.slice(lineStart, en);
        const lines = block.split('\n');
        const aus = new RegExp('^ {1,' + INDENT.length + '}');
        const changed = e.shiftKey ? lines.map((l) => l.replace(aus, '')) : lines.map((l) => INDENT + l);
        const text = changed.join('\n');
        const firstDelta = changed[0].length - lines[0].length;
        replaceRange(lineStart, en, text, Math.max(lineStart, s + firstDelta), lineStart + text.length);
        return;
      }
      escaped = false;
      if (e.key === 'Enter' && !e.shiftKey && !e.altKey) {
        e.preventDefault();
        const { selectionStart: s, selectionEnd: en, value: v } = ta;
        const lineStart = v.lastIndexOf('\n', s - 1) + 1;
        const indent = (v.slice(lineStart, s).match(/^\s*/) || [''])[0];
        const prevChar = v[s - 1];
        const nextChar = v[en];
        // Zwischen { } bzw. >< eine zusätzliche Einrückung einfügen
        if ((prevChar === '{' && nextChar === '}') || (prevChar === '>' && nextChar === '<' && v.slice(en, en + 2) === '</')) {
          const ins = '\n' + indent + INDENT + '\n' + indent;
          replaceRange(s, en, ins, s + 1 + indent.length + INDENT.length);
        } else {
          // Nach "{" (CSS/JS) bzw. nach ":" am Zeilenende (Python: if, for, def …) eine Ebene tiefer
          const pyBlock = lang === 'py' && /:\s*$/.test(v.slice(lineStart, s).replace(/#.*$/, ''));
          const extra = prevChar === '{' || pyBlock ? INDENT : '';
          replaceRange(s, en, '\n' + indent + extra);
        }
      }
    });

    paint();

    return {
      root,
      textarea: ta,
      get value() { return ta.value; },
      set value(v) { ta.value = v || ''; paint(); },
      setLang(l) { lang = l; paint(); },
      setMarkers(m) { markers = m || {}; paint(); },
      focus() { ta.focus(); },
      gotoLine(n) {
        const lines = ta.value.split('\n');
        let pos = 0;
        for (let i = 0; i < n - 1 && i < lines.length; i++) pos += lines[i].length + 1;
        ta.focus();
        ta.setSelectionRange(pos, pos + (lines[n - 1] || '').length);
        const lh = parseFloat(getComputedStyle(ta).lineHeight) || 22;
        ta.scrollTop = Math.max(0, (n - 4) * lh);
        sync();
      },
      setFontSize(px) { root.style.setProperty('--editor-size', px + 'px'); root.style.fontSize = px + 'px'; paint(); },
    };
  }

  CA.editor = { createEditor };
})();
