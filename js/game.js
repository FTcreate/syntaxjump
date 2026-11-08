/* Spielmechanik und Lernstand-Auswertung
   - XP werden über eindeutige Schlüssel vergeben: Dieselbe Leistung bringt nie doppelt Punkte.
   - Hilfe zu nutzen kostet keine Punkte. Selbstständiges Lösen bringt einen kleinen Zusatzbonus.
   - Aus Quiz- und Aufgabenergebnissen werden Wiederholungen und Schwierigkeitsanpassungen abgeleitet. */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});

  const XP = {
    LEKTION: 100,       // Lektion abgeschlossen (egal wie)
    SELBST: 30,         // Aufgabe ohne Hilfe gelöst
    CHECK: 20,          // Aufgabe hat alle automatischen Prüfungen bestanden
    QUIZ: 10,           // pro richtig beantworteter Frage
    BONUS: 50,          // Bonusaufgabe
    ZUSATZ: 30,         // Zusatzaufgabe bei Schwierigkeiten
    WERKSTATT: 15,      // Fehler in der Fehlerwerkstatt gefunden
    WIEDERHOLUNG: 5,    // Wiederholungsfrage richtig
    MEILENSTEIN: 40,    // Projekt-Meilenstein
    PROJEKT: 150,       // Projekt abgeschlossen
    BOSS: 300,          // Boss-Aufgabe gemeistert
  };

  const LEVELS = [
    { nr: 1, name: 'Code Explorer', ab: 0 },
    { nr: 2, name: 'HTML Builder', ab: 300 },
    { nr: 3, name: 'CSS Designer', ab: 2000 },
    { nr: 4, name: 'JavaScript Apprentice', ab: 5000 },
    { nr: 5, name: 'Frontend Developer', ab: 9000 },
    { nr: 6, name: 'API Explorer', ab: 12500 },
    { nr: 7, name: 'Software Builder', ab: 16000 },
  ];

  const STATUS_TEXT = {
    selbststaendig: 'Selbstständig',
    mit_hilfe: 'Mit Hilfe',
    mit_loesung: 'Mit Lösung',
  };

  function totalXP(state) {
    return Object.values(state.xp).reduce((sum, e) => sum + (e.menge || 0), 0);
  }

  // Gibt true zurück, wenn die XP neu vergeben wurden
  function grantXP(state, key, menge, grund, now) {
    if (state.xp[key]) return false;
    state.xp[key] = { menge, grund, ts: now || Date.now() };
    return true;
  }

  function levelFor(xp) {
    let cur = LEVELS[0];
    for (const l of LEVELS) if (xp >= l.ab) cur = l;
    const next = LEVELS.find((l) => l.ab > xp) || null;
    const progress = next ? (xp - cur.ab) / (next.ab - cur.ab) : 1;
    return { level: cur, next, progress, xp };
  }

  // Wie wurde die Lektion bearbeitet? Alle drei Varianten zählen als Fortschritt.
  function lessonStatus(ls) {
    if (ls.loesung) return 'mit_loesung';
    if (ls.hilfe > 0) return 'mit_hilfe';
    return 'selbststaendig';
  }

  // Anteil richtiger Quiz-Antworten (0..1) oder null, wenn noch nichts beantwortet wurde
  function quizQuote(ls, lesson) {
    if (!lesson || !lesson.quiz || !lesson.quiz.length) return null;
    const answers = Object.values(ls.quiz || {});
    if (!answers.length) return null;
    const sum = answers.reduce((s, a) => s + (a.punkte || 0), 0);
    return sum / lesson.quiz.length;
  }

  function quizFertig(ls, lesson) {
    return !!lesson.quiz && Object.keys(ls.quiz || {}).length >= lesson.quiz.length;
  }

  // Lektion abschließen. Gibt eine Liste der neu vergebenen XP zurück.
  function completeLesson(state, lesson, ls, now) {
    now = now || Date.now();
    const status = lessonStatus(ls);
    const quote = quizQuote(ls, lesson);
    if (!ls.abgeschlossen) ls.abgeschlossen = now;
    ls.status = status;
    ls.verlauf.push({ ts: now, status, quiz: quote });
    const neu = [];
    const name = CA.inhalt ? CA.inhalt.name(lesson, true) : 'Lektion ' + lesson.nr; // deutsch speichern, beim Anzeigen übersetzen
    if (grantXP(state, 'lektion:' + lesson.id, XP.LEKTION, name + ' abgeschlossen', now)) neu.push(XP.LEKTION);
    if (status === 'selbststaendig' && ls.checkBestanden && grantXP(state, 'selbst:' + lesson.id, XP.SELBST, name + ' selbstständig gelöst', now)) neu.push(XP.SELBST);
    return neu;
  }

  // Für einen neuen Versuch: Hilfen und Quiz zurücksetzen, Verlauf und XP bleiben
  function restartLesson(ls) {
    ls.hilfe = 0;
    ls.loesung = false;
    ls.checkVersuche = 0;
    ls.checkBestanden = false;
    ls.quiz = {};
  }

  function addReview(state, lektion, frage) {
    if (!state.wiederholung.some((w) => w.lektion === lektion && w.frage === frage)) {
      state.wiederholung.push({ lektion, frage, ts: Date.now() });
    }
  }

  function removeReview(state, lektion, frage) {
    state.wiederholung = state.wiederholung.filter((w) => !(w.lektion === lektion && w.frage === frage));
  }

  // Lernstand auswerten: Was als Nächstes? Was wiederholen? Mehr Herausforderung?
  // Mit track (z. B. 'python') beziehen sich next und die Zähler auf diesen Lernbereich;
  // Wiederholungen, Stärken und Schwierigkeiten gelten immer über alle Bereiche.
  function analyse(state, lessons, track) {
    const voll = lessons.filter((l) => l.voll);
    const done = voll.filter((l) => state.lektionen[l.id] && state.lektionen[l.id].abgeschlossen);
    const imBereich = (l) => !track || (l.track || 'web') === track;
    const next = voll.find((l) => imBereich(l) && !(state.lektionen[l.id] && state.lektionen[l.id].abgeschlossen)) || null;

    const wiederholen = [];
    const staerken = [];
    const schwierigkeiten = [];
    for (const l of done) {
      const ls = state.lektionen[l.id];
      const q = quizQuote(ls, l);
      const gruende = [];
      if (q != null && q < 0.6) gruende.push('Wissenstest unter 60 %');
      if (ls.status === 'mit_loesung') gruende.push('mit Musterlösung abgeschlossen');
      if (!quizFertig(ls, l)) gruende.push('Wissenstest noch nicht vollständig');
      if (gruende.length) wiederholen.push({ lesson: l, gruende });
      if (ls.status === 'selbststaendig' && q != null && q >= 0.8) staerken.push(l);
      if ((q != null && q < 0.6) || ls.status === 'mit_loesung' || ls.checkVersuche >= 4) schwierigkeiten.push(l);
    }

    // Die letzten drei Abschlüsse selbstständig und sicher? -> Herausforderung vorschlagen
    const recent = done
      .map((l) => ({ l, ls: state.lektionen[l.id] }))
      .sort((a, b) => b.ls.abgeschlossen - a.ls.abgeschlossen)
      .slice(0, 3);
    const sicher = recent.length === 3 && recent.every(({ l, ls }) => ls.status === 'selbststaendig' && (quizQuote(ls, l) || 0) >= 0.8);

    // Häufig benötigte Hilfe -> eher einfachere Wiederholung vorschlagen
    const hilfeQuote = done.length ? done.filter((l) => state.lektionen[l.id].status !== 'selbststaendig').length / done.length : 0;

    return {
      next,
      doneCount: done.filter(imBereich).length,
      vollCount: voll.filter(imBereich).length,
      totalCount: lessons.filter(imBereich).length,
      wiederholen,
      staerken,
      schwierigkeiten,
      herausforderungVorschlag: sicher && !state.einstellungen.herausforderung,
      hilfeQuote,
      statusVerteilung: {
        selbststaendig: done.filter((l) => state.lektionen[l.id].status === 'selbststaendig').length,
        mit_hilfe: done.filter((l) => state.lektionen[l.id].status === 'mit_hilfe').length,
        mit_loesung: done.filter((l) => state.lektionen[l.id].status === 'mit_loesung').length,
      },
    };
  }

  function recordLearningDay(state, date) {
    const key = CA.util.dayKey(date || new Date());
    if (!state.lerntage.includes(key)) state.lerntage.push(key);
    return key;
  }

  // Aufeinanderfolgende Lerntage bis heute (oder gestern, falls heute noch nicht gelernt)
  function streak(lerntage, today) {
    const set = new Set(lerntage);
    const d = new Date(today || new Date());
    d.setHours(12, 0, 0, 0);
    if (!set.has(CA.util.dayKey(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (set.has(CA.util.dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  // Erfolge: check() wird aus dem gespeicherten Stand berechnet.
  // Erfolge ohne check() werden durch ein Ereignis freigeschaltet (unlock()).
  const ERFOLGE = [
    { id: 'erste-seite', kurz: 'HTML', titel: 'Erste eigene HTML-Seite', text: 'Die Aufgabe aus Lektion 1 hat alle Prüfungen bestanden.',
      check: (s) => !!(s.lektionen.l01 && s.lektionen.l01.checkBestanden) },
    { id: 'erster-fehler', kurz: 'BUG', titel: 'Erster selbst gefundener Fehler', text: 'Einen Fehler in der Fehlerwerkstatt richtig erkannt.',
      check: (s) => Object.values(s.werkstatt).some((w) => w.geloest) },
    { id: 'fehlerjaeger', kurz: '5×', titel: 'Fehlerjäger', text: 'Fünf Fehler in der Fehlerwerkstatt gefunden.',
      check: (s) => Object.values(s.werkstatt).filter((w) => w.geloest).length >= 5 },
    { id: 'erste-animation', kurz: 'ANI', titel: 'Erste CSS-Animation', text: 'Im Labor eine eigene @keyframes-Animation geschrieben und angewendet.' },
    { id: 'erste-funktion', kurz: 'fn', titel: 'Erste selbst geschriebene Funktion', text: 'Im Labor eine Funktion (JavaScript oder Python) geschrieben, die ohne Fehler läuft.' },
    { id: 'erstes-python', kurz: 'PY', titel: 'Hallo, Python', text: 'Dein erstes Python-Programm im Labor ausgeführt.' },
    { id: 'erstes-cpp', kurz: 'C++', titel: 'Hallo, C++', text: 'Dein erstes C++-Programm im Labor übersetzt und ausgeführt.' },
    { id: 'erste-abfrage', kurz: 'SQL', titel: 'Erste Datenbankabfrage', text: 'Im Labor eine SQL-Abfrage ausgeführt, die eine Ergebnistabelle liefert.' },
    { id: 'erster-api', kurz: 'API', titel: 'Erster erfolgreicher API-Aufruf', text: 'Daten mit fetch() abgerufen.',
      geplant: 'Noch nicht erreichbar: Das Labor blockiert in dieser Version bewusst alle Netzwerkzugriffe. Wird mit Phase 4 freigeschaltet.' },
    { id: 'quiz-perfekt', kurz: '100', titel: 'Fehlerfrei', text: 'Einen kompletten Wissenstest ohne Fehler beantwortet.',
      check: (s, ctx) => ctx.lessons.some((l) => l.voll && s.lektionen[l.id] && quizFertig(s.lektionen[l.id], l) && quizQuote(s.lektionen[l.id], l) === 1) },
    { id: 'selbststaendig-3', kurz: '3×', titel: 'Auf eigenen Beinen', text: 'Drei Lektionen selbstständig abgeschlossen.',
      check: (s) => Object.values(s.lektionen).filter((l) => l.abgeschlossen && l.status === 'selbststaendig').length >= 3 },
    { id: 'hartnaeckig', kurz: 'DRAN', titel: 'Drangeblieben', text: 'Eine Aufgabe nach mindestens drei erfolglosen Prüfungen doch noch gelöst.',
      check: (s) => Object.values(s.lektionen).some((l) => l.checkBestanden && l.checkVersuche >= 4) },
    { id: 'wiederholer', kurz: 'REP', titel: 'Wiederholung zahlt sich aus', text: 'Fünf Wiederholungsfragen richtig beantwortet.',
      check: (s) => (s.zaehler.wiederholungRichtig || 0) >= 5 },
    { id: 'sammler', kurz: 'KB', titel: 'Wissenssammler', text: 'Zehn Einträge in der Wissenssammlung angelegt.',
      check: (s) => s.wissen.length >= 10 },
    { id: 'phase-1', kurz: 'P1', titel: 'HTML verstanden', text: 'Alle Lektionen der Phase 1 abgeschlossen.',
      check: (s, ctx) => phaseDone(s, ctx, 1) },
    { id: 'erstes-projekt', kurz: 'PRJ', titel: 'Erstes abgeschlossenes Projekt', text: 'Alle Meilensteine eines Praxisprojekts erreicht.',
      check: (s) => Object.entries(s.projekte).some(([id, p]) => !id.startsWith('boss') && p.abgeschlossen) },
    { id: 'boss-1', kurz: 'B1', titel: 'Erster Boss besiegt', text: 'Die Boss-Aufgabe der Phase 1 gemeistert.',
      check: (s) => !!(s.projekte['boss-1'] && s.projekte['boss-1'].abgeschlossen) },
    { id: 'comeback', kurz: 'HI', titel: 'Willkommen zurück', text: 'Nach einer Pause von mindestens einer Woche weitergelernt. Pausen gehören dazu.' },
  ];

  function phaseDone(s, ctx, phase) {
    const ls = ctx.lessons.filter((l) => l.phase === phase);
    return ls.length > 0 && ls.every((l) => l.voll && s.lektionen[l.id] && s.lektionen[l.id].abgeschlossen);
  }

  function unlock(state, id, now) {
    if (state.erfolge[id]) return false;
    state.erfolge[id] = now || Date.now();
    return true;
  }

  // Prüft alle berechenbaren Erfolge. Gibt neu freigeschaltete Erfolge zurück.
  function evaluateAchievements(state, ctx) {
    const neu = [];
    for (const e of ERFOLGE) {
      if (e.check && !state.erfolge[e.id] && e.check(state, ctx)) {
        unlock(state, e.id);
        neu.push(e);
      }
    }
    return neu;
  }

  CA.game = {
    XP, LEVELS, STATUS_TEXT, ERFOLGE,
    totalXP, grantXP, levelFor, lessonStatus, quizQuote, quizFertig, completeLesson, restartLesson,
    addReview, removeReview, analyse, recordLearningDay, streak, unlock, evaluateAchievements,
  };
})();
