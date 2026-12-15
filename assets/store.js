/* POLSKI STEP BY STEP — local progress store (no account, everything on the device) */
(function () {
  const KEY = 'pss_state_v1';
  const blank = () => ({
    v: 1,
    theme: 'auto',
    profile: { name: '', gender: '', onboarded: false }, // nickname used in encouragement, on the device only
    cheers: {},       // last encouragement line used per kind, so it never repeats back to back
    settings: { rate: 1, autoplayAr: false },
    xp: 0,
    streak: { count: 0, last: null },
    lessons: {},      // lessonId -> { done, score, at, best }
    favs: [],         // word ids
    review: {},       // wordId -> { box, due, wrong, right, seen, last }
    exams: {},        // examId -> { best, last, at, grade, correct, total }
    daily: { date: null, xp: 0, goal: 50 },
    activity: [],     // [{ d, xp, lessons }]
    seen: {},         // lessonId -> timestamp of first open
    talk: { done: {}, wrong: {} } // conversation trainer: finished dialogues + misses per topic
  });

  let state = blank();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = Object.assign(blank(), parsed);
        state.settings = Object.assign({ rate: 1, autoplayAr: false }, parsed.settings || {});
        state.profile = Object.assign({ name: '', gender: '', onboarded: false }, parsed.profile || {});
        state.cheers = Object.assign({}, parsed.cheers || {});
        state.talk = Object.assign({ done: {}, wrong: {} }, parsed.talk || {});
        state.streak = Object.assign({ count: 0, last: null }, parsed.streak || {});
        state.daily = Object.assign({ date: null, xp: 0, goal: 50 }, parsed.daily || {});
      }
    } catch (e) { state = blank(); }
    return state;
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function todayKey(d) {
    const x = d ? new Date(d) : new Date();
    return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  }
  const DAY = 86400000;

  function touchDay() {
    const t = todayKey();
    const last = state.streak.last;
    if (last === t) return;
    const y = todayKey(Date.now() - DAY);
    state.streak.count = last === y ? (state.streak.count || 0) + 1 : 1;
    state.streak.last = t;
    if (state.daily.date !== t) { state.daily.date = t; state.daily.xp = 0; }
    const act = state.activity.find((a) => a.d === t);
    if (!act) state.activity.push({ d: t, xp: 0, lessons: 0 });
    state.activity = state.activity.slice(-60);
    save();
  }

  function addXP(n) {
    if (!n) return;
    touchDay();
    state.xp = (state.xp || 0) + n;
    if (state.daily.date !== todayKey()) { state.daily.date = todayKey(); state.daily.xp = 0; }
    state.daily.xp = (state.daily.xp || 0) + n;
    const act = state.activity.find((a) => a.d === todayKey());
    if (act) act.xp = (act.xp || 0) + n;
    save();
  }

  function openLesson(id) {
    if (!state.seen[id]) { state.seen[id] = Date.now(); save(); }
  }

  function lessonDone(id, score) {
    const prev = state.lessons[id] || {};
    state.lessons[id] = {
      done: true,
      score: score,
      best: Math.max(prev.best || 0, score || 0),
      at: Date.now()
    };
    touchDay();
    const act = state.activity.find((a) => a.d === todayKey());
    if (act && !prev.done) act.lessons = (act.lessons || 0) + 1;
    save();
  }

  function isDone(id) { return !!(state.lessons[id] && state.lessons[id].done); }

  function toggleFav(id) {
    const i = state.favs.indexOf(id);
    if (i >= 0) state.favs.splice(i, 1); else state.favs.push(id);
    save();
    return state.favs.indexOf(id) >= 0;
  }
  function isFav(id) { return state.favs.indexOf(id) >= 0; }

  /* ---- spaced repetition (Leitner boxes) ---- */
  const INTERVALS = [0, 1, 2, 4, 8, 16, 30]; // days per box
  function markWrong(wordIds) {
    if (!wordIds || !wordIds.length) return;
    touchDay();
    wordIds.forEach((id) => {
      const it = state.review[id] || { box: 0, wrong: 0, right: 0, seen: 0 };
      it.wrong = (it.wrong || 0) + 1;
      it.box = 0;
      it.seen = (it.seen || 0) + 1;
      it.last = Date.now();
      it.due = Date.now() + INTERVALS[0] * DAY; // due right away
      state.review[id] = it;
    });
    save();
  }
  function markRight(wordId) {
    const it = state.review[wordId] || { box: 0, wrong: 0, right: 0, seen: 0 };
    it.right = (it.right || 0) + 1;
    it.seen = (it.seen || 0) + 1;
    it.box = Math.min((it.box || 0) + 1, INTERVALS.length - 1);
    it.last = Date.now();
    it.due = Date.now() + INTERVALS[it.box] * DAY;
    state.review[wordId] = it;
    save();
  }
  function dueReviews(limit) {
    const now = Date.now();
    return Object.keys(state.review)
      .filter((id) => (state.review[id].due || 0) <= now)
      .sort((a, b) => (state.review[a].due || 0) - (state.review[b].due || 0))
      .slice(0, limit || 999);
  }
  function reviewCount() { return Object.keys(state.review).length; }

  function examResult(examId, correct, total, grade) {
    const pct = Math.round((correct / total) * 100);
    const prev = state.exams[examId] || {};
    state.exams[examId] = {
      last: pct, best: Math.max(prev.best || 0, pct), at: Date.now(),
      grade: grade, correct: correct, total: total
    };
    touchDay();
    save();
    return state.exams[examId];
  }

  function setProfile(p) {
    state.profile = Object.assign({ name: '', gender: '', onboarded: true }, state.profile || {}, p || {});
    save();
    return state.profile;
  }

  function talkResult(id, first, total, wrongTopics) {
    const t = state.talk || (state.talk = { done: {}, wrong: {} });
    t.done = t.done || {}; t.wrong = t.wrong || {};
    const prev = t.done[id] || {};
    t.done[id] = { at: Date.now(), first: first, total: total, best: Math.max(prev.best || 0, first) };
    (wrongTopics || []).forEach((k) => { t.wrong[k] = (t.wrong[k] || 0) + 1; });
    touchDay();
    save();
    return t.done[id];
  }

  function setTheme(t) { state.theme = t; save(); }
  function setSetting(k, v) { state.settings[k] = v; save(); }

  function reset() { state = blank(); save(); }

  load();

  window.PSS = window.PSS || {};
  window.PSS.store = {
    get state() { return state; },
    load, save, todayKey, touchDay, addXP, openLesson, lessonDone, isDone,
    toggleFav, isFav, markWrong, markRight, dueReviews, reviewCount,
    examResult, setTheme, setSetting, setProfile, talkResult, reset,
    get favs() { return state.favs; }
  };
})();
