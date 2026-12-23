// User state stored in localStorage. Pure functions, no globals beyond `State`.
const State = (() => {
  const KEY = 'toeicets_state_v1';
  const TODAY = () => new Date().toISOString().slice(0, 10);

  function fresh() {
    return {
      xp: 0,
      streak: 0,
      lastStudyDate: null,
      tests: {},         // { "2025/test1": { part: 1, answered: 12, correct: 9, completedParts: [1,2] } }
      dailyGoal: 10,     // questions per day
      todayAnswered: 0,
      todayDate: TODAY(),
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return fresh();
      const s = JSON.parse(raw);
      // Reset daily counter if new day
      if (s.todayDate !== TODAY()) {
        s.todayAnswered = 0;
        s.todayDate = TODAY();
      }
      return Object.assign(fresh(), s);
    } catch (e) {
      return fresh();
    }
  }

  function save(s) {
    localStorage.setItem(KEY, JSON.stringify(s));
    if (typeof window !== 'undefined' && window.__stateSaved) {
      try { window.__stateSaved(s); } catch (e) {}
    }
  }

  function recordAnswer(s, testKey, partNumber, correct) {
    if (!s.tests[testKey]) s.tests[testKey] = { answered: 0, correct: 0, completedParts: [] };
    const t = s.tests[testKey];
    t.answered += 1;
    if (correct) {
      t.correct += 1;
      s.xp += 10;
    }
    s.todayAnswered += 1;
    // Streak: bump if we answered today and yesterday (or first time)
    const today = TODAY();
    if (s.lastStudyDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      if (s.lastStudyDate === yesterday) s.streak += 1;
      else s.streak = 1;
      s.lastStudyDate = today;
    }
    save(s);
  }

  function markPartComplete(s, testKey, partNumber) {
    if (!s.tests[testKey]) s.tests[testKey] = { answered: 0, correct: 0, completedParts: [] };
    if (!s.tests[testKey].completedParts.includes(partNumber)) {
      s.tests[testKey].completedParts.push(partNumber);
    }
    save(s);
  }

  function testProgress(s, testKey) {
    const t = s.tests[testKey];
    // Parts that count for 'done': 7, or Part 5–7 for ETS 2027 (no full LC booklet) — see Catalog.progressPartsOf.
    const C = (typeof Catalog !== 'undefined') ? Catalog : null;
    const all = (C && C.progressPartsOfKey) ? C.progressPartsOfKey(testKey) : (C && C.partsOfKey) ? C.partsOfKey(testKey) : [1, 2, 3, 4, 5, 6, 7];
    if (!t) return { percent: 0, parts: 0, status: 'new', total: all.length };
    const parts = (t.completedParts || []).filter(p => all.includes(Number(p))).length;
    const percent = Math.round((parts / all.length) * 100);
    let status = 'new';
    if (parts >= all.length) status = 'done';
    else if (parts > 0 || t.answered > 0) status = 'current';
    return { percent, parts, status, total: all.length };
  }

  return { load, save, recordAnswer, markPartComplete, testProgress, fresh };
})();
