/* Hilfsfunktionen, die überall gebraucht werden.
   Jede Datei hängt ihre Funktionen an das globale Objekt CA (der Name stammt aus der ersten Version; der App-Name steht in js/marke.js).
   So funktioniert die App ohne Build-Schritt im Browser und in Node-Tests. */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});

  // Text sicher in HTML einsetzen (verhindert, dass Text als HTML ausgeführt wird)
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Inline-Formatierung: `code`, **fett**, *kursiv*
  function inline(text) {
    return esc(text)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  }

  // Sehr kleines Markdown: Absätze (Leerzeile), Listen ("- "), nummerierte Listen ("1. ")
  function md(text) {
    if (!text) return '';
    const blocks = String(text).trim().split(/\n\s*\n/);
    return blocks.map((block) => {
      const lines = block.split('\n');
      // Codeblock zwischen ``` und ``` (z. B. erwartete Programmausgaben) – Inhalt wird nur als Text gezeigt
      if (lines.length >= 2 && /^\s*```\w*\s*$/.test(lines[0]) && /^\s*```\s*$/.test(lines[lines.length - 1])) {
        return '<pre class="md-pre"><code>' + esc(lines.slice(1, -1).join('\n')) + '</code></pre>';
      }
      if (lines.every((l) => /^\s*-\s+/.test(l))) {
        return '<ul>' + lines.map((l) => '<li>' + inline(l.replace(/^\s*-\s+/, '')) + '</li>').join('') + '</ul>';
      }
      if (lines.every((l) => /^\s*\d+\.\s+/.test(l))) {
        return '<ol>' + lines.map((l) => '<li>' + inline(l.replace(/^\s*\d+\.\s+/, '')) + '</li>').join('') + '</ol>';
      }
      return '<p>' + lines.map(inline).join('<br>') + '</p>';
    }).join('');
  }

  // Zeilenweiser Vergleich zweier Texte (Longest Common Subsequence)
  // Ergebnis: [{ t: '=', text }, { t: '-', text }, { t: '+', text }]
  function diffLines(a, b) {
    const A = String(a).split('\n');
    const B = String(b).split('\n');
    const n = A.length, m = B.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const out = [];
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (A[i] === B[j]) { out.push({ t: '=', text: A[i] }); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ t: '-', text: A[i] }); i++; }
      else { out.push({ t: '+', text: B[j] }); j++; }
    }
    while (i < n) out.push({ t: '-', text: A[i++] });
    while (j < m) out.push({ t: '+', text: B[j++] });
    return out;
  }

  function debounce(fn, ms) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), ms);
    };
  }

  // Datum als "2026-10-27" in lokaler Zeit
  function dayKey(date) {
    const d = date instanceof Date ? date : new Date(date);
    const p = (x) => String(x).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  function formatDate(ts) {
    if (!ts) return '';
    return new Date(ts).toLocaleDateString(CA.sprache ? CA.sprache.locale() : 'de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  function formatDateTime(ts) {
    if (!ts) return '';
    return new Date(ts).toLocaleString(CA.sprache ? CA.sprache.locale() : 'de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  // Kleiner DOM-Baustein: h('div', { class: 'card', onclick: fn }, 'Text', kindElement)
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'html') el.innerHTML = v;
        else if (k === 'class') el.className = v;
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, v);
      }
    }
    for (const c of children.flat(Infinity)) {
      if (c == null || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  // Text in die Zwischenablage kopieren (mit Rückfall für ältere Umgebungen / file://)
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) { /* weiter mit Rückfall */ }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }

  CA.util = { esc, inline, md, diffLines, debounce, dayKey, formatDate, formatDateTime, uid, clone, h, copyText };
})();
