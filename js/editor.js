/* Code-Editor ohne externe Bibliothek
   Technik: Ein durchsichtiges <textarea> (für die Eingabe) liegt exakt über einem <pre> (für die Farben).
   Beide nutzen dieselbe Schrift und dieselben Abstände, daher stehen die Buchstaben genau übereinander.
   Tastatur:  Tab = einrücken (2 Leerzeichen, in Python und C++ 4) · Umschalt+Tab = ausrücken · Enter = Einrückung übernehmen
              Strg+Enter = Ausführen · Esc und dann Tab = Editor verlassen
   Vorschläge beim Tippen (opts.vorschlaege): Liste unter dem Cursor, Tab übernimmt, ↑/↓ wählt, Esc schließt.
   „?" (oder Strg+Leertaste) zeigt eine Erklärung, was der Code tut, und eine Vorschau des Eingefügten.
   Nach dem Übernehmen springt Tab zur nächsten Stelle der Vorlage (z. B. von der Bedingung in die nächste Zeile). */
(function () {
  const t = (s, w) => (globalThis.CA && CA.sprache ? CA.sprache.t(s, w) : s);
  const CA = (globalThis.CA = globalThis.CA || {});
  // Python und C++ verwenden üblicherweise 4 Leerzeichen pro Ebene, HTML/CSS/JS hier 2
  const einrueckung = (lang) => (lang === 'py' || lang === 'cpp' ? '    ' : '  ');
  // Ist die Erklärung einmal geöffnet, bleibt sie für alle Editoren der Seite offen, bis man sie schließt
  let hilfeOffen = false;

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
    ta.setAttribute('aria-label', opts.label || t('Code-Editor'));
    ta.value = opts.value || '';

    // Vorschlagsliste
    const wrap = root.querySelector('.ed-wrap');
    const liste = document.createElement('div');
    liste.className = 'ed-vs hidden';
    liste.id = 'ed-vs-' + Math.random().toString(36).slice(2, 8);
    liste.setAttribute('role', 'listbox');
    liste.setAttribute('aria-label', t('Vorschläge'));
    wrap.appendChild(liste);
    ta.setAttribute('aria-autocomplete', 'list');
    ta.setAttribute('aria-controls', liste.id);
    let vs = null;          // aktuelle Vorschläge { laenge, items }
    let aktiv = 0;          // markierter Eintrag
    let sprung = null;      // weitere Sprungziele der übernommenen Vorlage (Abstand vom Textende)
    let uebernehmen = false;

    const vsOffen = () => !liste.classList.contains('hidden');
    function vsSchliessen() {
      if (!vsOffen()) return;
      liste.classList.add('hidden');
      ta.removeAttribute('aria-activedescendant');
      vs = null;
    }
    function vsZeigen() {
      const s = ta.selectionStart;
      if (!CA.vorschlaege || !opts.vorschlaege || !opts.vorschlaege() || s !== ta.selectionEnd) return vsSchliessen();
      const r = CA.vorschlaege.finden(lang, ta.value.slice(0, s), ta.value, opts.woerter ? opts.woerter() : []);
      if (!r) return vsSchliessen();
      vs = r;
      aktiv = 0;
      vsZeichnen();
      vsPosition();
    }
    function vsZeichnen() {
      liste.innerHTML = '';
      liste.classList.toggle('mit-hilfe', hilfeOffen);
      vs.items.forEach((it, i) => {
        const z = document.createElement('div');
        z.className = 'ed-vs-item' + (i === aktiv ? ' on' : '');
        z.id = liste.id + '-' + i;
        z.setAttribute('role', 'option');
        z.setAttribute('aria-selected', i === aktiv ? 'true' : 'false');
        const l = document.createElement('span');
        l.className = 'ed-vs-label';
        l.textContent = it.label;
        const info = document.createElement('span');
        info.className = 'ed-vs-info';
        info.textContent = t(it.info || '');
        const frage = document.createElement('button');
        frage.type = 'button';
        frage.tabIndex = -1;
        frage.className = 'ed-vs-frage' + (hilfeOffen && i === aktiv ? ' on' : '');
        frage.textContent = '?';
        frage.title = t('Was macht das?');
        frage.setAttribute('aria-label', t('Erklärung zu {name}', { name: it.label }));
        frage.setAttribute('aria-expanded', hilfeOffen && i === aktiv ? 'true' : 'false');
        frage.addEventListener('mousedown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          ta.focus();
          // Derselbe Eintrag: Erklärung zu- und aufklappen; ein anderer: dessen Erklärung zeigen
          hilfeOffen = !(hilfeOffen && aktiv === i);
          aktiv = i;
          vsZeichnen();
          vsPosition();
        });
        z.append(l, info, frage);
        z.addEventListener('mousedown', (e) => { e.preventDefault(); ta.focus(); vsUebernehmen(i); });
        liste.appendChild(z);
      });
      if (hilfeOffen) liste.appendChild(vsDetail(vs.items[aktiv]));
      const fuss = document.createElement('div');
      fuss.className = 'ed-vs-fuss';
      fuss.textContent = t('Tab übernehmen · ↑↓ wählen · ? oder Strg+Leertaste erklärt · Esc schließen');
      liste.appendChild(fuss);
      liste.classList.remove('hidden');
      ta.setAttribute('aria-activedescendant', liste.id + '-' + aktiv);
    }
    // Erklärfeld: was der Code tut und was genau eingefügt wird
    function vsDetail(it) {
      const box = document.createElement('div');
      box.className = 'ed-vs-detail';
      box.setAttribute('aria-live', 'polite');
      const kopf = document.createElement('div');
      kopf.className = 'ed-vs-detail-kopf';
      kopf.textContent = it.label;
      const text = document.createElement('div');
      text.className = 'ed-vs-detail-text';
      const erkl = it.erklaerung || t(it.info) || t('Zu diesem Vorschlag gibt es noch keine Erklärung.');
      if (CA.util && CA.util.inline) text.innerHTML = CA.util.inline(erkl);
      else text.textContent = erkl;
      box.append(kopf, text);
      const vorschau = CA.vorschlaege.vorschau(it.einfuegen);
      if (vorschau.trim() !== it.label) {
        const titel = document.createElement('div');
        titel.className = 'ed-vs-detail-titel';
        titel.textContent = t(vorschau.includes('…') ? 'Wird eingefügt (… = hier tippst du weiter):' : 'Wird eingefügt:');
        const pre = document.createElement('pre');
        pre.className = 'ed-vs-detail-code';
        pre.textContent = vorschau;
        box.append(titel, pre);
      }
      return box;
    }
    function vsPosition() {
      const vorher = ta.value.slice(0, ta.selectionStart);
      const zeile = vorher.split('\n').length - 1;
      const spalte = vorher.length - vorher.lastIndexOf('\n') - 1;
      const cs = getComputedStyle(ta);
      const lh = parseFloat(cs.lineHeight) || 22;
      const mess = document.createElement('span');
      mess.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:inherit';
      mess.textContent = 'M'.repeat(40);
      root.appendChild(mess);
      const zw = mess.getBoundingClientRect().width / 40;
      mess.remove();
      let top = parseFloat(cs.paddingTop) + (zeile + 1) * lh - ta.scrollTop + 2;
      let left = parseFloat(cs.paddingLeft) + spalte * zw - ta.scrollLeft;
      if (top + liste.offsetHeight > wrap.clientHeight && top - lh - liste.offsetHeight > 0) top = top - lh - liste.offsetHeight - 4;
      left = Math.max(4, Math.min(left, wrap.clientWidth - liste.offsetWidth - 4));
      liste.style.top = top + 'px';
      liste.style.left = left + 'px';
    }
    function vsUebernehmen(i) {
      const it = vs.items[i];
      const ende = ta.selectionStart;
      const start = Math.max(0, ende - (it.laenge != null ? it.laenge : vs.laenge));
      const v = ta.value;
      const zeilenAnfang = v.lastIndexOf('\n', start - 1) + 1;
      const einzug = (v.slice(zeilenAnfang, start).match(/^[ \t]*/) || [''])[0];
      const p = CA.vorschlaege.vorbereiten(it.einfuegen, einrueckung(lang), einzug);
      vsSchliessen();
      uebernehmen = true;
      replaceRange(start, ende, p.text, start + p.ziele[0]);
      uebernehmen = false;
      // Neue Sprungziele vor die noch offenen einer äußeren Vorlage setzen (deren Abstand zum Textende bleibt gleich)
      const laenge = ta.value.length;
      const neu = p.ziele.slice(1).map((z) => laenge - (start + z));
      sprung = neu.length || sprung ? neu.concat(sprung || []) : null;
    }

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

    ta.addEventListener('input', (e) => {
      paint();
      opts.onChange && opts.onChange(ta.value);
      if (uebernehmen) return;
      // Nur beim Tippen und Löschen nachschlagen – nicht beim Einfügen oder bei eigenen Änderungen
      if (e.inputType === 'insertText' || (e.inputType === 'deleteContentBackward' && vsOffen())) vsZeigen();
      else vsSchliessen();
    });
    ta.addEventListener('scroll', () => { sync(); vsSchliessen(); });
    // Erst kurz warten: Auf Touch-Geräten verliert das Textfeld beim Antippen der Liste kurz den Fokus
    ta.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== ta) vsSchliessen(); }, 200));
    ta.addEventListener('mousedown', () => { vsSchliessen(); sprung = null; });
    ta.addEventListener('keydown', (e) => {
      if (vsOffen()) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          aktiv = (aktiv + (e.key === 'ArrowDown' ? 1 : -1) + vs.items.length) % vs.items.length;
          vsZeichnen();
          return;
        }
        if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); vsUebernehmen(aktiv); return; }
        if (e.key === ' ' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); hilfeOffen = !hilfeOffen; vsZeichnen(); vsPosition(); return; }
        if (e.key === 'Escape') { e.preventDefault(); vsSchliessen(); return; }
        if (['Enter', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'].includes(e.key)) vsSchliessen();
      }
      // Zur nächsten Stelle der übernommenen Vorlage springen
      if (e.key === 'Tab' && !e.shiftKey && sprung && ta.selectionStart === ta.selectionEnd && !escaped) {
        e.preventDefault();
        const pos = Math.max(0, Math.min(ta.value.length, ta.value.length - sprung.shift()));
        ta.setSelectionRange(pos, pos);
        if (!sprung.length) sprung = null;
        return;
      }
      // Strg+Leertaste ohne offene Liste: Vorschläge für die aktuelle Stelle anzeigen
      if (e.key === ' ' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); vsZeigen(); return; }
      if (e.key === 'Enter' || e.key === 'Escape') sprung = null;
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
      set value(v) { ta.value = v || ''; sprung = null; vsSchliessen(); paint(); },
      setLang(l) { lang = l; vsSchliessen(); paint(); },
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
