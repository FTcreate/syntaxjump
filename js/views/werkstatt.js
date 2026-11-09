/* Fehlerwerkstatt: Fehlerhaften Code lesen, die fehlerhafte(n) Zeile(n) anklicken, prüfen, verstehen. */
(function () {
  const CA = globalThis.CA;
  const { h, md } = CA.util;
  const t = (s, w) => CA.sprache.t(s, w);

  CA.views.werkstatt = function (main) {
    const app = CA.app;
    const s = app.store.state;
    const items = CA.inhalt.werkstatt;
    const solved = items.filter((f) => s.werkstatt[f.id] && s.werkstatt[f.id].geloest).length;
    let filter = 'alle';

    main.appendChild(h('div', { class: 'page-head' }, h('h1', null, t('Fehlerwerkstatt')),
      h('p', null, t('Jeder Code hier enthält einen typischen Fehler. Lies ihn wie ein Profi: Was soll der Code tun? Was tut er tatsächlich? Klicke die Zeile(n) an, in denen der Fehler steckt, und prüfe deine Vermutung.'))));
    main.appendChild(h('div', { class: 'row', style: 'margin-bottom:14px' }, h('span', { class: 'chip chip-ok' }, t('{n} / {m} gefunden', { n: solved, m: items.length })),
      h('span', { class: 'spacer' }),
      ...['alle', 'html', 'css'].map((f) => h('button', { class: 'chip' + (f === filter ? ' on' : ''), type: 'button', 'data-f': f, onclick: (e) => { filter = f; main.querySelectorAll('[data-f]').forEach((b) => b.classList.toggle('on', b.dataset.f === f)); renderList(); } }, f === 'alle' ? t('Alle') : f.toUpperCase()))));
    const list = h('div', { class: 'stack' });
    main.appendChild(list);

    function renderList() {
      list.innerHTML = '';
      items.filter((f) => filter === 'alle' || f.sprache === filter).forEach((f) => list.appendChild(card(f)));
    }

    function card(f) {
      const st = s.werkstatt[f.id] || (s.werkstatt[f.id] = { geloest: false, versuche: 0, hinweis: false, aufgedeckt: false });
      const picked = new Set();
      const el = h('div', { class: 'card' });
      function render() {
        el.innerHTML = '';
        el.appendChild(h('div', { class: 'row' }, h('span', { class: 'code-lang' }, f.sprache), h('span', { class: 'tiny' }, f.thema),
          h('span', { class: 'spacer' }), st.geloest ? h('span', { class: 'chip chip-ok' }, t('✓ gefunden')) : st.aufgedeckt ? h('span', { class: 'chip chip-sol' }, t('aufgedeckt')) : st.versuche ? h('span', { class: 'tiny' }, t('{n} Versuch(e)', { n: st.versuche })) : null));
        el.appendChild(h('h3', { style: 'margin-top:8px' }, f.titel));
        el.appendChild(h('div', { class: 'small', html: md(f.auftrag) }));
        const show = st.geloest || st.aufgedeckt;
        const pre = h('div', { class: 'code-pre' });
        CA.ui.highlightLines(f.code, f.sprache).forEach((l, i) => {
          const nr = i + 1;
          const isErr = f.fehlerZeilen.includes(nr);
          const line = h('div', { class: 'code-line' + (show ? (isErr ? ' right' : '') : ' pick') + (picked.has(nr) ? ' picked' : ''), role: show ? null : 'button', tabindex: show ? null : '0', 'aria-pressed': picked.has(nr) ? 'true' : 'false' },
            h('span', { class: 'ln' }, nr), h('span', { class: 'lc', html: l || ' ' }));
          if (!show) {
            const toggle = () => { picked.has(nr) ? picked.delete(nr) : picked.add(nr); line.classList.toggle('picked'); line.setAttribute('aria-pressed', picked.has(nr) ? 'true' : 'false'); };
            line.addEventListener('click', toggle);
            line.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
          }
          pre.appendChild(line);
        });
        el.appendChild(h('div', { class: 'code-box' }, pre));
        const fb = h('div');
        if (!show) {
          el.appendChild(h('div', { class: 'row' },
            h('button', { class: 'btn btn-primary btn-s', type: 'button', onclick: () => {
              if (!picked.size) { app.toast(t('Klicke zuerst die Zeile(n) an, in denen du den Fehler vermutest.'), 'err'); return; }
              st.versuche++;
              const exact = picked.size === f.fehlerZeilen.length && f.fehlerZeilen.every((z) => picked.has(z));
              if (exact) {
                st.geloest = true;
                app.award('werkstatt:' + f.id, CA.game.XP.WERKSTATT, 'Fehler gefunden: ' + (f._de || f).titel);
                app.store.save(); app.checkAchievements(); render();
              } else {
                const some = f.fehlerZeilen.some((z) => picked.has(z));
                app.store.save();
                fb.innerHTML = '';
                fb.appendChild(CA.ui.note('warn', some ? 'Fast!' : 'Noch nicht', some ? t('Du bist auf der richtigen Spur, aber deine Auswahl ist noch nicht genau.') + ' ' + (f.fehlerZeilen.length > 1 ? t('Es sind {n} Zeilen betroffen.', { n: f.fehlerZeilen.length }) : t('Es ist genau eine Zeile.')) : 'In den markierten Zeilen steckt der Fehler nicht. Lies den Code Zeile für Zeile und frage dich bei jeder: Was macht sie genau?'));
                render(); // Versuchszähler und ggf. „Aufdecken" aktualisieren
                el.appendChild(fb);
              }
            } }, t('Prüfen')),
            h('button', { class: 'btn btn-s', type: 'button', onclick: () => { st.hinweis = true; app.store.save(); render(); } }, t('Hinweis')),
            st.versuche >= 2 ? h('button', { class: 'btn btn-s btn-ghost', type: 'button', onclick: () => { if (confirm(t('Fehler aufdecken? Du bekommst dafür keine XP, lernst aber trotzdem – lies die Erklärung genau.'))) { st.aufgedeckt = true; app.store.save(); render(); } } }, t('Aufdecken')) : null));
          if (st.hinweis) el.appendChild(CA.ui.note('info', t('Hinweis'), f.hinweis));
        } else {
          el.appendChild(CA.ui.note(st.geloest ? 'ok' : 'info', st.geloest ? 'Richtig erkannt!' : 'Auflösung', f.erklaerung));
          el.appendChild(CA.ui.simpleCode(f.korrektur, f.sprache, t('Korrigierte Version')));
          el.appendChild(h('div', { class: 'row' },
            h('button', { class: 'btn btn-s', type: 'button', onclick: () => app.saveKnowledge({ typ: 'fehler', titel: f.titel, inhalt: f.erklaerung.replace(/`/g, ''), code: f.korrektur, sprache: f.sprache, tags: [t('Fehlerwerkstatt'), f.thema] }) }, t('Als häufigen Fehler merken')),
            h('button', { class: 'btn btn-s', type: 'button', onclick: () => app.openInLab(f.sprache === 'css' ? { html: f.html || '', css: f.code } : { html: f.code, css: f.css || '' }, f.titel) }, t('Fehlerhaften Code im Labor untersuchen'))));
        }
        el.appendChild(fb);
      }
      render();
      return el;
    }
    renderList();
  };
})();
