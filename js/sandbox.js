/* Sichere Live-Vorschau
   Dein Code läuft in einem <iframe sandbox="allow-scripts allow-forms"> OHNE "allow-same-origin".
   Dadurch bekommt die Vorschau eine eigene, anonyme Herkunft ("null"-Origin):
   - Sie kann NICHT auf den localStorage der App zugreifen (dein Fortschritt ist geschützt).
   - Sie kann die Seite der App nicht verändern, keine Pop-ups öffnen und nicht wegnavigieren.
   - Eine Content-Security-Policy verbietet Netzwerkanfragen (fetch), damit kein Code unbemerkt Daten verschickt.
   Die einzige Verbindung nach außen ist postMessage: Konsolenausgaben und Fehler werden an die App
   geschickt und dort nur als Text angezeigt – nie als HTML oder Code ausgeführt. */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});

  const SANDBOX = 'allow-scripts allow-forms';
  const CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com data:; img-src * data: blob:; media-src * data: blob:";

  // Brücke, die in der Vorschau läuft (eine Zeile, damit sich Zeilennummern nicht verschieben)
  function bridge(jsStart) {
    return '<script>(function(){var J=' + jsStart + ';function s(t,a){try{parent.postMessage({__ca:1,type:t,args:[].map.call(a,function(x){try{return typeof x==="object"&&x!==null?JSON.stringify(x):String(x)}catch(e){return String(x)}})},"*")}catch(e){}}' +
      '["log","info","warn","error"].forEach(function(k){var o=console[k];console[k]=function(){s(k,arguments);if(o)o.apply(console,arguments)}});' +
      'window.addEventListener("error",function(e){var z=e.lineno&&J&&e.lineno>=J?" (JavaScript, Zeile "+(e.lineno-J+1)+")":"";s("error",[(e.message||"Fehler")+z])});' +
      'window.addEventListener("unhandledrejection",function(e){s("error",["Unbehandelter Promise-Fehler: "+(e.reason&&e.reason.message||e.reason)])});' +
      'document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(a){var h=a.getAttribute("href");if(h&&h.charAt(0)!=="#"){e.preventDefault();s("info",["Link angeklickt: "+h+" – in der Vorschau werden Links nicht geöffnet."])}}},true);' +
      'window.addEventListener("submit",function(e){e.preventDefault();var d=[];try{new FormData(e.target).forEach(function(v,k){d.push(k+"="+v)})}catch(x){}s("info",["Formular abgeschickt (nur simuliert): "+(d.join(", ")||"keine Felder mit name-Attribut")])},true);' +
      '})();<\/script>';
  }

  function isFullDocument(html) {
    return /<html[\s>]|<!doctype/i.test(html);
  }

  // Baut aus HTML, CSS und JS ein vollständiges Dokument für die Vorschau
  function buildDoc(files) {
    const html = files.html || '';
    const css = files.css || '';
    const js = files.js || '';
    const head = '<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + CSP + '">';
    const styleBlock = css.trim() ? '<style>\n' + css + '\n</style>' : '';
    let doc;
    let tail = styleBlock;
    // Platzhalter für die Brücke; die JS-Startzeile wird danach berechnet
    const MARK = '%%BRIDGE%%';
    if (isFullDocument(html)) {
      doc = html;
      if (/<head[^>]*>/i.test(doc)) doc = doc.replace(/<head[^>]*>/i, (m) => m + head + MARK);
      else if (/<html[^>]*>/i.test(doc)) doc = doc.replace(/<html[^>]*>/i, (m) => m + head + MARK);
      else doc = head + MARK + doc;
    } else {
      doc = '<!doctype html><html><head>' + head + MARK + '</head><body>\n' + html;
    }
    let jsStart = 0;
    const jsOpen = js.trim() ? '\n<script>\n' : '';
    if (/<\/body>/i.test(doc)) {
      const idx = doc.search(/<\/body>/i);
      const before = doc.slice(0, idx) + tail + jsOpen;
      if (jsOpen) jsStart = before.split('\n').length;
      doc = before + (jsOpen ? js + '\n<\/script>' : '') + doc.slice(idx);
    } else {
      const before = doc + '\n' + tail + jsOpen;
      if (jsOpen) jsStart = before.split('\n').length;
      doc = before + (jsOpen ? js + '\n<\/script>' : '');
    }
    return doc.replace(MARK, bridge(jsStart));
  }

  // Vorschau-Komponente
  function createPreview(container, onMessage) {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', SANDBOX);
    iframe.setAttribute('title', 'Live-Vorschau deines Codes');
    iframe.setAttribute('referrerpolicy', 'no-referrer');
    container.appendChild(iframe);
    const handler = (e) => {
      // Nur Nachrichten aus GENAU diesem iframe annehmen
      if (e.source !== iframe.contentWindow) return;
      const d = e.data;
      if (!d || d.__ca !== 1 || typeof d.type !== 'string' || !Array.isArray(d.args)) return;
      onMessage && onMessage(d.type, d.args.map((a) => String(a).slice(0, 2000)));
    };
    window.addEventListener('message', handler);
    return {
      iframe,
      render(files) { iframe.srcdoc = buildDoc(files); },
      destroy() { window.removeEventListener('message', handler); iframe.remove(); },
    };
  }

  CA.sandbox = { buildDoc, createPreview, SANDBOX, CSP, isFullDocument };
})();
