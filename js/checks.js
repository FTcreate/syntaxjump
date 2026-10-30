/* Automatische Prüfungen für Aufgaben ("Woran erkenne ich, dass meine Lösung funktioniert?")
   Wichtig für die Sicherheit: Der Code wird hier NICHT ausgeführt.
   - HTML wird mit DOMParser gelesen. Dabei laufen keine Skripte und es werden keine Bilder geladen.
   - CSS wird mit CSSStyleSheet gelesen, ohne es auf die App anzuwenden.
   Prüfungstypen:
     element  { sel, min, max, text }        – Element(e) per CSS-Selektor vorhanden
     attr     { sel, attr, wert, alle }      – Attribut vorhanden (optional mit Wert-Muster)
     css      { sel | selRe, prop, wert }    – CSS-Regel setzt Eigenschaft (optional mit Wert-Muster)
     keyframes{ }                            – mindestens eine @keyframes-Animation
     animation{ sel }                        – Regel nutzt eine Animation, deren @keyframes existiert
     media    { }                            – mindestens eine @media-Regel
     lintFrei { datei }                      – der Linter meldet keine Fehler (Warnungen erlaubt)
     html / cssSrc / js { muster, nicht }    – Quelltext passt (nicht) zu einem regulären Ausdruck */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});

  function parse(files) {
    const html = files.html || '';
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const styleTags = [...doc.querySelectorAll('style')].map((s) => s.textContent).join('\n');
    const cssText = (files.css || '') + '\n' + styleTags;
    const rules = [];
    let keyframes = [];
    let media = 0;
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(cssText);
      const walk = (list) => {
        for (const r of list) {
          if (r.type === 1) rules.push(r); // CSSStyleRule
          else if (r.type === 7) keyframes.push(r); // CSSKeyframesRule
          else if (r.type === 4) { media++; walk(r.cssRules); } // CSSMediaRule
          else if (r.cssRules) walk(r.cssRules);
          if (r.type === 1 && r.cssRules && r.cssRules.length) walk(r.cssRules); // verschachtelte Regeln
        }
      };
      walk(sheet.cssRules);
    } catch (e) { /* ungültiges CSS: dann gibt es eben keine Regeln */ }
    return { doc, rules, keyframes, media, files: { html, css: cssText, js: files.js || '' } };
  }

  const norm = (s) => s.replace(/\s+/g, ' ').replace(/\s*([>+~,])\s*/g, '$1').trim().toLowerCase();

  function selMatches(rule, check) {
    if (!check.sel && !check.selRe) return true;
    const parts = rule.selectorText.split(',').map(norm);
    if (check.selRe) return parts.some((p) => new RegExp(check.selRe, 'i').test(p));
    const wanted = [].concat(check.sel).map(norm);
    return parts.some((p) => wanted.includes(p));
  }

  function runOne(check, ctx) {
    const re = (s) => new RegExp(s, 'i');
    switch (check.typ) {
      case 'element': {
        let els;
        try { els = [...ctx.doc.querySelectorAll(check.sel)]; } catch (e) { return false; }
        if (check.text) els = els.filter((el) => re(check.text).test(el.textContent.trim()));
        const min = check.min == null ? 1 : check.min;
        return els.length >= min && (check.max == null || els.length <= check.max);
      }
      case 'attr': {
        let els;
        try { els = [...ctx.doc.querySelectorAll(check.sel)]; } catch (e) { return false; }
        if (!els.length) return false;
        const ok = (el) => el.hasAttribute(check.attr) && (!check.wert || re(check.wert).test(el.getAttribute(check.attr)));
        return check.alle ? els.every(ok) : els.some(ok);
      }
      case 'css': {
        const props = [].concat(check.prop);
        return ctx.rules.some((r) => selMatches(r, check) && props.some((p) => {
          const v = r.style.getPropertyValue(p);
          return v !== '' && (!check.wert || re(check.wert).test(v));
        }));
      }
      case 'keyframes':
        return ctx.keyframes.length > 0;
      case 'animation': {
        // Eine Regel (sel) nutzt eine Animation, deren @keyframes es auch wirklich gibt
        const names = new Set(ctx.keyframes.map((k) => k.name));
        return ctx.rules.some((r) => selMatches(r, check) &&
          r.style.getPropertyValue('animation-name').split(',').some((n) => names.has(n.trim())));
      }
      case 'media':
        return ctx.media > 0;
      case 'lintFrei': {
        // Keine Fehler (Warnungen sind erlaubt) laut Linter
        const rows = check.datei === 'css' ? CA.linter.lintCSS(ctx.files.css) : CA.linter.lintHTML(ctx.files.html);
        return !rows.some((r) => r.typ === 'error');
      }
      case 'html':
      case 'cssSrc':
      case 'js': {
        const src = check.typ === 'html' ? ctx.files.html : check.typ === 'cssSrc' ? ctx.files.css : ctx.files.js;
        const hit = new RegExp(check.muster, check.flags || 'i').test(src);
        return check.nicht ? !hit : hit;
      }
      default:
        return false;
    }
  }

  // Gibt [{ label, ok, tipp }] zurück
  function run(checks, files) {
    const ctx = parse(files);
    return (checks || []).map((c) => {
      let ok = false;
      try { ok = runOne(c, ctx); } catch (e) { ok = false; }
      return { label: c.label, ok, tipp: c.tipp || null };
    });
  }

  CA.checks = { run, parse };
})();
