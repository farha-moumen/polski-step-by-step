/* POLSKI STEP BY STEP — app */
(function () {
  const S = window.PSS.store;
  const SP = window.PSS.speech;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const view = $('#view');
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const icon = (n, cls) => '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>';

  /* ---------------- data helpers ---------------- */
  const levels = window.PSS.levels || [];
  const allWords = {};
  const allUnits = [];
  const allLessons = [];
  levels.forEach((lv) => (lv.units || []).forEach((u) => {
    allUnits.push(u);
    (u.words || []).forEach((w) => { allWords[w.id] = Object.assign({ level: lv.code }, w); });
    (u.lessons || []).forEach((l) => allLessons.push(Object.assign({ unit: u, level: lv }, l)));
  }));
  const levelById = (id) => levels.find((l) => l.id === id);
  const lessonById = (id) => allLessons.find((l) => l.id === id);
  const unitById = (id) => allUnits.find((u) => u.id === id);
  const wordById = (id) => allWords[id];
  const wordsOfUnit = (u) => (u.words || []).map((w) => allWords[w.id] || w);

  const topics = Array.from(new Set(Object.values(allWords).map((w) => w.topic).filter(Boolean)));
  const posList = Array.from(new Set(Object.values(allWords).map((w) => w.pos).filter(Boolean)));

  function levelStats(lv) {
    const lessons = [];
    (lv.units || []).forEach((u) => (u.lessons || []).forEach((l) => lessons.push(l)));
    const done = lessons.filter((l) => S.isDone(l.id)).length;
    return { total: lessons.length, done: done, pct: lessons.length ? Math.round((done / lessons.length) * 100) : 0 };
  }
  function nextLesson(lv) {
    const lessons = [];
    (lv.units || []).forEach((u) => (u.lessons || []).forEach((l) => lessons.push(l)));
    return lessons.find((l) => !S.isDone(l.id)) || lessons[0] || null;
  }

  /* ---------------- theme ---------------- */
  function applyTheme() {
    const t = S.state.theme;
    const dark = t === 'dark' || (t === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    const btn = $('#themeBtn');
    if (btn) btn.innerHTML = icon(dark ? 'sun' : 'moon');
    $$('meta[name="theme-color"]').forEach((m) => m.remove());
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = dark ? '#0E1621' : '#D22630';
    document.head.appendChild(meta);
  }
  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme');
    S.setTheme(cur === 'dark' ? 'light' : 'dark');
    applyTheme();
    toast(cur === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي');
  }

  /* ---------------- toast + sheet ---------------- */
  let toastTimer = null;
  let toastQueue = [];
  function toast(msg, cls) {
    toastQueue.push({ msg: msg, cls: cls || '' });
    if (!toastTimer) nextToast();
  }
  function nextToast() {
    const item = toastQueue.shift();
    if (!item) { toastTimer = null; return; }
    const el = $('#toast');
    el.className = 'toast' + (item.cls ? ' ' + item.cls : '');
    el.innerHTML = '<div>' + esc(item.msg) + '</div>';
    el.classList.add('show');
    toastTimer = setTimeout(() => {
      el.classList.remove('show');
      toastTimer = setTimeout(nextToast, 240);
    }, 2800);
  }

  let sheetOnClose = null;
  function openSheet(html, onClose) {
    const s = $('#sheet');
    s.innerHTML = '<button class="x-close" type="button" aria-label="إغلاق">' + icon('x') + '</button>' + html;
    s.hidden = false;
    $('#sheetBackdrop').hidden = false;
    s.querySelector('.x-close').addEventListener('click', closeSheet);
    $('#sheetBackdrop').addEventListener('click', closeSheet, { once: true });
    sheetOnClose = onClose || null;
  }
  function closeSheet() {
    $('#sheet').hidden = true;
    $('#sheetBackdrop').hidden = true;
    const cb = sheetOnClose;
    sheetOnClose = null;
    if (cb) { try { cb(); } catch (e) { console.error(e); } }
  }

  /* ---------------- the learner's name + encouragement ----------------
     Lines are short and Egyptian. A gendered line carries f/m forms plus a
     neutral one for a learner who picked no form. Nothing here fires on a
     wrong answer: a mistake gets the correction, not praise. */
  const CHEERS = {
    start: [
      'أهلًا يا {name}، يلا نبدأ',
      'نوّرت يا {name}. أول درس مستنيك',
      '{name}، نبدأ من أول خطوة؟ يلا'
    ],
    lesson: [
      { f: 'شاطرة يا {name}', m: 'شاطر يا {name}', n: 'برافو يا {name}' },
      'برافو يا {name}، درس كمان خلص',
      '{name}، درس جديد في جيبك',
      'تمام يا {name}، كمّل كده',
      'إيه الحلاوة دي يا {name}',
      '{name}، خطوة كمان وقرّبت',
      'ماشي صح يا {name}، كمّل',
      '{name}، ده مش سهل وعملته'
    ],
    perfect: [
      '١٠٠٪ يا {name}! مفيش ولا غلطة',
      '{name}، كل الإجابات صح. تحفة'
    ],
    unit: [
      '{name}، الوحدة كلها خلصت',
      'وحدة كاملة يا {name}! مجهود حقيقي'
    ],
    level: [
      '{name}، كل دروس A0 خلصت. الامتحان النهائي مستنيك',
      'كل دروس A0 خلصت يا {name}. وقت الامتحان النهائي'
    ],
    exam: [
      'مبروك يا {name}، نجحت في امتحان A0',
      '{name}، الامتحان عدّى. مبروك'
    ],
    streak: [
      '{name}، {n} أيام ورا بعض. الاستمرار هو اللي بيوصل',
      'يوم {n} على التوالي يا {name}. متكسرهاش'
    ],
    practice: [
      '{name}، مراجعة حلوة. الكلمات دي هتفضل معاك',
      'تمرين كويس يا {name}'
    ],
    talk: [
      '{name}، الحوار ده خلص. كلامك بقى أسرع',
      'برافو يا {name}، عرفت ترد في الحوار',
      '{name}، محادثة كاملة خلصت'
    ]
  };

  function cheerLine(kind, vars) {
    const list = CHEERS[kind];
    if (!list || !list.length) return '';
    const st = S.state;
    st.cheers = st.cheers || {};
    let i = Math.floor(Math.random() * list.length);
    if (list.length > 1 && st.cheers[kind] === i) i = (i + 1) % list.length;
    st.cheers[kind] = i;
    S.save();
    let line = list[i];
    if (line && typeof line === 'object') {
      const g = (st.profile && st.profile.gender) || '';
      line = g === 'f' ? line.f : (g === 'm' ? line.m : line.n);
    }
    const name = (st.profile && st.profile.name) || '';
    line = String(line || '');
    if (!name) line = line.replace(/\s*،?\s*يا \{name\}/g, '').replace(/\{name\}\s*،?\s*/g, '');
    else line = line.replace(/\{name\}/g, name);
    return line.replace(/\{n\}/g, String((vars && vars.n) || '')).replace(/\s+/g, ' ').trim();
  }

  function cheer(kind, vars) {
    const line = cheerLine(kind, vars);
    if (line) toast(line, 'cheer');
  }

  function cheerStreak() {
    const st = S.state;
    const n = (st.streak && st.streak.count) || 0;
    if (n < 2) return;
    const today = S.todayKey();
    st.cheers = st.cheers || {};
    if (st.cheers.streakDay === today) return;
    st.cheers.streakDay = today;
    S.save();
    cheer('streak', { n: n });
  }

  let nameGender = '';
  function nameSheet(firstRun) {
    const p = S.state.profile || {};
    nameGender = p.gender || '';
    const chip = (v, label) => '<button class="chip ' + (nameGender === v ? 'on' : '') + '" type="button" data-g="' + v + '">' + label + '</button>';
    openSheet(
      '<h3>' + (firstRun ? 'إيه الاسم اللي نحب نناديك بيه؟' : 'تغيير الاسم') + '</h3>' +
      '<p class="muted small" style="margin-top:6px">' +
        (firstRun
          ? 'اكتب اسمك أو اللقب اللي بتحبه — زي «منونة» أو «نونا». هنستخدمه في التشجيع بعد كل إنجاز. بيتحفظ على جهازك بس، ومفيش حساب ولا تسجيل.'
          : 'الاسم بيتحفظ على جهازك بس، وتقدر تغيّره في أي وقت.') +
      '</p>' +
      '<label class="name-field"><span>الاسم أو اللقب</span>' +
        '<input id="nameInput" type="text" dir="auto" maxlength="24" autocomplete="nickname" enterkeyhint="done" placeholder="مثال: منونة" value="' + esc(p.name || '') + '"></label>' +
      '<div style="margin-top:14px"><span class="small muted">صيغة التشجيع (اختياري)</span>' +
        '<div class="chips">' + chip('f', 'مؤنث') + chip('m', 'مذكر') + chip('', 'بدون') + '</div></div>' +
      '<div class="flex" style="margin-top:18px;justify-content:space-between">' +
        (firstRun ? '<button class="btn btn-ghost" type="button" data-name-skip>تخطي دلوقتي</button>' : '<span></span>') +
        '<button class="btn btn-primary" type="button" data-name-save>حفظ</button>' +
      '</div>',
      () => { if (firstRun) S.setProfile({ onboarded: true }); }
    );
    const input = $('#nameInput');
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); saveName(); }
      });
      setTimeout(() => { try { input.focus(); } catch (e) {} }, 140);
    }
  }

  function saveName() {
    const input = $('#nameInput');
    const name = String(input ? input.value : '')
      .replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 24);
    S.setProfile({ name: name, gender: nameGender, onboarded: true });
    sheetOnClose = null;
    closeSheet();
    const path = (location.hash || '').replace(/^#/, '');
    if (!path || path === '/' || path.indexOf('/plan') === 0) router();
    if (name) cheer('start');
    else toast('تقدر تضيف اسمك في أي وقت من صفحة «خطتي»');
  }

  /* ---------------- navigation ---------------- */
  const NAV = [
    { href: '#/', label: 'الرئيسية', icon: 'home' },
    { href: '#/talk', label: 'محادثة', icon: 'chat' },
    { href: '#/plan', label: 'خطتي', icon: 'chart' },
    { href: '#/levels', label: 'المستويات', icon: 'grid' },
    { href: '#/dictionary', label: 'القاموس', icon: 'book' },
    { href: '#/practice', label: 'التمارين', icon: 'cards' },
    { href: '#/shadowing', label: 'Shadowing', icon: 'mic' },
    { href: '#/about', label: 'عن الموقع', icon: 'info' }
  ];
  function renderNav() {
    const nav = $('#mainnav');
    nav.innerHTML = NAV.map((n) => '<a href="' + n.href + '" data-nav="' + n.href + '">' + esc(n.label) + '</a>').join('');
    const tab = $('#tabbar');
    tab.innerHTML = NAV.slice(0, 5).map((n) => '<a href="' + n.href + '" data-nav="' + n.href + '">' + icon(n.icon) + '<span>' + esc(n.label) + '</span></a>').join('');
    $('#footLinks').innerHTML = NAV.map((n) => '<li><a href="' + n.href + '">' + esc(n.label) + '</a></li>').join('');
  }
  function markActive(hash) {
    $$('[data-nav]').forEach((a) => {
      const h = a.getAttribute('data-nav');
      const on = h === hash || (h !== '#/' && hash.indexOf(h) === 0);
      a.classList.toggle('active', on);
    });
  }

  /* ---------------- install (PWA) ---------------- */
  let deferredPrompt = null;
  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function showInstallButtons(on) {
    const top = $('#installBtnTop');
    if (top) top.hidden = !on;
    $$('[data-install-slot]').forEach((el) => { el.hidden = !on; });
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showInstallButtons(!isStandalone());
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    showInstallButtons(false);
    toast('تم تثبيت الموقع على جهازك');
  });

  function installSheet() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((c) => {
        if (c.outcome === 'accepted') toast('جاري التثبيت…');
        deferredPrompt = null;
        showInstallButtons(false);
      });
      return;
    }
    if (isIOS) {
      openSheet(
        '<h3>تثبيت الموقع على الآيفون / الآيباد</h3>' +
        '<p class="muted">اتبع هذه الخطوات في متصفح <b>Safari</b> (لا يعمل من كروم على الآيفون):</p>' +
        '<ol><li>اضغط زر <b>المشاركة</b> <span class="kbd">□↑</span> في شريط المتصفح.</li>' +
        '<li>اختر <b>إضافة إلى الشاشة الرئيسية</b> (Add to Home Screen).</li>' +
        '<li>اضغط <b>إضافة</b>. ستظهر أيقونة «Polski Step» على شاشتك مثل أي تطبيق.</li></ol>' +
        '<p class="small muted">بعد التثبيت سيفتح الموقع بلا شريط المتصفح، وتعمل الدروس المحفوظة بدون إنترنت.</p>'
      );
    } else {
      openSheet(
        '<h3>تثبيت الموقع</h3>' +
        '<p>افتح قائمة المتصفح ثم اختر <b>تثبيت التطبيق</b> أو <b>إضافة إلى الشاشة الرئيسية</b>.</p>' +
        '<p class="small muted">في كروم على أندرويد: زر القائمة (⋮) ← «تثبيت التطبيق». في الحاسوب: أيقونة التثبيت في شريط العنوان.</p>'
      );
    }
  }

  /* ---------------- offline download ---------------- */
  const OFFLINE_CACHE = 'pss-offline-v1';
  const OFFLINE_KEY = 'pss_offline_state';
  const CORE_FILES = ['./', './index.html', './manifest.webmanifest', './assets/styles.css',
    './assets/store.js', './assets/audio.js', './assets/app.js', './assets/data/a0.js',
    './assets/data/levels.js', './assets/data/talk.js', './audio/manifest.json',
    './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

  function offlineState() {
    try { return JSON.parse(localStorage.getItem(OFFLINE_KEY) || 'null'); } catch (e) { return null; }
  }

  async function offlineSizeMB() {
    const st = offlineState();
    if (st && st.bytes) return (st.bytes / 1048576).toFixed(1);
    return '4';
  }

  function offlineSizeMBHint() { return '4'; }
  function offlineCardHTML() {
    const st = offlineState();
    if (st && st.done) {
      return '<div class="card" id="offlineCard"><div class="flex" style="justify-content:space-between"><div>' +
        '<h3 style="margin:0 0 4px">الموقع محفوظ على جهازك ✓</h3>' +
        '<p class="muted small" style="margin:0">نُزّل ' + st.count + ' ملفًا (' + (st.bytes / 1048576).toFixed(1) + ' ميجابايت) — كل الدروس والقاموس والتمارين والامتحان والحوارات وكل المقاطع الصوتية تعمل الآن بدون إنترنت.</p>' +
        '</div><button class="btn btn-outline btn-sm" id="offlineRedo">تحديث النسخة المحفوظة</button></div></div>';
    }
    return '<div class="card" id="offlineCard"><h3 style="margin:0 0 4px">استخدم الموقع بدون إنترنت</h3>' +
      '<p class="muted small" style="margin:0 0 12px">نزّل الموقع كامل مرة واحدة: كل الدروس والقاموس والتمارين والامتحان والحوارات وكل المقاطع الصوتية. الحجم حوالي ' + offlineSizeMBHint() + ' ميجابايت، وبعدها كل شيء يعمل بدون شبكة.</p>' +
      '<button class="btn btn-primary" id="offlineStart">' + icon('download') + 'نزّل الموقع كامل الآن</button></div>';
  }

  async function downloadEverything(progress) {
    const cache = await caches.open(OFFLINE_CACHE);
    let files = [];
    try {
      const mf = await (await fetch('./audio/manifest.json', { cache: 'reload' })).json();
      files = Object.keys(mf).filter((k) => k !== 'build').map((k) => './' + mf[k]);
    } catch (e) {}
    const all = CORE_FILES.concat(files);
    let done = 0, failed = 0, bytes = 0;
    for (const url of all) {
      try {
        const res = await fetch(url, { cache: 'reload' });
        if (!res.ok) throw new Error('bad status');
        const copy = res.clone();
        const blob = await copy.blob();
        bytes += blob.size;
        await cache.put(url, res);
      } catch (e) { failed++; }
      done++;
      if (progress) progress(done, all.length, bytes, failed);
    }
    return { done, failed, total: all.length, bytes };
  }

  function startOfflineDownload() {
    openSheet('<h3>تنزيل الموقع كامل</h3><p class="muted small">سيب الصفحة مفتوحة لحد ما يخلص. التنزيل مرة واحدة، وبعدها كل شيء يعمل بدون إنترنت.</p>' +
      '<div class="pbar" style="margin:14px 0 8px"><i id="offBar" style="width:0%"></i></div>' +
      '<div class="small" id="offText">جاري التحضير…</div>' +
      '<div class="small muted" id="offSize" style="margin-top:6px"></div>');
    downloadEverything((d, t, bytes, failed) => {
      const bar = $('#offBar');
      const txt = $('#offText');
      const sz = $('#offSize');
      if (bar) bar.style.width = Math.round((d / t) * 100) + '%';
      if (txt) txt.textContent = 'تم تنزيل ' + d + ' من ' + t + ' ملفًا' + (failed ? ' (تعذّر ' + failed + ')' : '');
      if (sz) sz.textContent = 'الحجم حتى الآن: ' + (bytes / 1048576).toFixed(1) + ' ميجابايت';
    }).then((r) => {
      localStorage.setItem(OFFLINE_KEY, JSON.stringify({ done: r.failed === 0, count: r.done - r.failed, bytes: r.bytes, at: Date.now() }));
      const txt = $('#offText');
      if (txt) txt.textContent = r.failed ? 'تم التنزيل مع ' + r.failed + ' ملفًا متعذرًا. أعد المحاولة لاحقًا.' : 'تم. الموقع كله محفوظ على جهازك ويعمل بدون إنترنت.';
      const bar = $('#offBar');
      if (bar) bar.style.width = '100%';
      toast(r.failed ? 'اكتمل التنزيل مع أخطاء بسيطة' : 'تم تنزيل الموقع كامل');
      setTimeout(() => { closeSheet(); router(); }, 1400);
    }).catch(() => { toast('تعذّر التنزيل، تحقق من الاتصال'); });
  }

  /* ---------------- progress widgets ---------------- */
  function ringHTML(pct) { return '<div class="score-ring" style="--p:' + pct + '"><b>' + pct + '%</b></div>'; }
  function gradeFor(pct, pass) {
    if (pct >= 90) return { label: 'ممتاز', pass: true };
    if (pct >= 80) return { label: 'جيد جدًا', pass: true };
    if (pct >= 70) return { label: 'جيد', pass: true };
    if (pct >= 50) return { label: 'مقبول', pass: false };
    return { label: 'يحتاج مراجعة', pass: false };
  }

  /* ---------------- views ---------------- */
  function homeView() {
    const a0 = levelById('a0');
    const st = a0 ? levelStats(a0) : { total: 0, done: 0, pct: 0 };
    const next = a0 ? nextLesson(a0) : null;
    const wordCount = Object.keys(allWords).length;
    const due = S.dueReviews().length;
    const s = S.state;
    return '' +
    '<section class="hero"><div class="wrap hero-inner">' +
      '<div>' +
        '<span class="eyebrow">' + icon('star') + (s.profile && s.profile.name ? ' أهلًا يا ' + esc(s.profile.name) + ' — مجاني بالكامل وبدون حساب' : ' مجاني بالكامل — بدون اشتراك ولا حساب') + '</span>' +
        '<h1>تعلّم البولندية <span class="hl">خطوة بخطوة</span><br>من الصفر إلى الاحتراف</h1>' +
        '<p class="hero-lead">منصة عربية لتعليم اللغة البولندية وفق الإطار الأوروبي CEFR، من المستوى التمهيدي A0 حتى C1. شرح بالعربية، أمثلة بالبولندية، نطق صوتي لكل كلمة وجملة، وتمارين وامتحانات تصحّح نفسها.</p>' +
        '<div class="hero-cta">' +
          (next ? '<a class="btn btn-primary btn-lg" href="#/lesson/' + next.id + '">' + icon('play') + (st.done ? 'أكمل من حيث توقفت' : 'ابدأ الدرس الأول') + '</a>' : '') +
          '<a class="btn btn-outline btn-lg" href="#/levels">' + icon('grid') + 'شاهد المنهج</a>' +
        '</div>' +
        '<div class="hero-stats">' +
          '<div class="stat"><b>' + st.total + '</b><span>درسًا في A0</span></div>' +
          '<div class="stat"><b>' + wordCount + '</b><span>كلمة في القاموس</span></div>' +
          '<div class="stat"><b>5</b><span>مستويات قادمة</span></div>' +
          '<div class="stat"><b>' + (s.streak.count || 0) + '</b><span>يوم متتابع</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="hero-art"><div class="hero-card">' +
        '<div class="hc-top"><span>كلمة اليوم</span><span class="pill red">A0</span></div>' +
        '<div class="hc-word" dir="ltr">dzień dobry</div>' +
        '<div class="hc-tr">جييني دوبري</div>' +
        '<div class="hc-ar">صباح الخير / نهارك سعيد</div>' +
        '<div class="hc-row"><button class="abtn round" data-say="dzień dobry" data-icon="play" aria-label="استمع">' + icon('play') + '</button>' +
        '<button class="abtn round" data-say="dzień dobry" data-rate="0.6" aria-label="بسرعة بطيئة">' + icon('slow') + '</button>' +
        '<span class="lbl">اسمع النطق البولندي</span></div>' +
        '<div class="hc-bar"><i style="width:' + st.pct + '%"></i></div>' +
        '<div class="hc-top" style="margin:8px 0 0"><span>تقدمك في A0</span><span>' + st.pct + '%</span></div>' +
      '</div></div>' +
    '</div></section>' +

    (isStandalone() ? '' : '<div class="wrap">' + installBarHTML() + '</div>') +

    '<section class="section"><div class="wrap">' +
      '<div class="section-head"><div><h2>لماذا POLSKI STEP BY STEP؟</h2><p>مبني للعربي الذي يريد أن يتكلم، لا أن يحفظ فقط.</p></div></div>' +
      '<div class="grid g3">' +
        featureCard('book', 'شرح عربي كامل', 'كل قاعدة مشروحة بالعربية أولًا، ثم أمثلة بولندية مترجمة، ثم تدريب. لا تبدأ من صفحة بيضاء.') +
        featureCard('play', 'نطق حقيقي لكل كلمة', 'زر تشغيل بجانب كل كلمة وجملة، مع سرعة بطيئة وطبيعية وتكرار. يعمل على الآيفون والأندرويد بدون إنترنت.') +
        featureCard('cards', 'Shadowing وتسجيل صوتك', 'اسمع الجملة، كررها، سجّل صوتك وقارنه بالمتحدث البولندي. هذه أسرع طريقة لتحسين النطق.') +
        featureCard('cards', 'مدرّب المحادثة', 'حوارات جاهزة من مواقف يومية: تسمع، تختار ردك، والتطبيق يصحح ويشرح السبب — وسؤال أبسط لو غلطت.') +
        featureCard('chart', 'مراجعة ذكية', 'الكلمات التي تخطئ فيها تعود إليك تلقائيًا في مراجعة مجدولة حتى تثبت.') +
        featureCard('medal', 'امتحانات بدرجات', 'اختبار بعد كل درس، وامتحان نهائي للمستوى بدرجة ونسبة نجاح، مع سبب الإجابة الصحيحة.') +
        featureCard('download', 'تطبيق على شاشتك', 'ثبّت الموقع كتطبيق على الآيفون أو الأندرويد أو الحاسوب، وافتحه بدون إنترنت.') +
      '</div>' +
    '</div></section>' +

    '<section class="section"><div class="wrap">' + offlineCardHTML() + '</div></section>' +

    '<section class="section" style="background:var(--bg-alt)"><div class="wrap">' +
      '<div class="section-head"><div><h2>المستويات</h2><p>منهج متدرّج وفق الإطار الأوروبي المرجعي للغات.</p></div><a class="btn btn-ghost" href="#/levels">كل المستويات ' + icon('chev') + '</a></div>' +
      '<div class="grid g3">' + levels.map(levelCardHTML).join('') + roadmapSoonCards(3) + '</div>' +
    '</div></section>' +

    (due ? '<section class="section"><div class="wrap"><div class="card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">' +
      '<div style="flex:1;min-width:200px"><h3 style="margin:0 0 4px">لديك ' + due + ' كلمة تحتاج مراجعة</h3><p class="muted" style="margin:0">الكلمات التي أخطأت فيها تعود إليك هنا حتى تثبت.</p></div>' +
      '<a class="btn btn-primary" href="#/review">' + icon('repeat') + 'ابدأ المراجعة</a></div></div></section>' : '') +

    '<section class="section"><div class="wrap"><div class="card" style="text-align:center;padding:32px 22px">' +
      '<h2 style="margin-bottom:6px">ابدأ الآن — مجانًا وبدون تسجيل</h2>' +
      '<p class="muted" style="max-width:60ch;margin:0 auto 18px">لا حساب ولا بريد ولا دفع. تقدمك يُحفظ على جهازك، ويمكنك البدء في أي وقت من حيث توقفت.</p>' +
      '<a class="btn btn-primary btn-lg" href="#/levels">ابدأ من المستوى التمهيدي</a>' +
    '</div></div></section>';
  }

  function featureCard(ic, title, text) {
    return '<article class="card"><div class="pill red" style="margin-bottom:10px">' + icon(ic) + '</div><h3 style="margin-bottom:6px">' + esc(title) + '</h3><p class="muted" style="margin:0;font-size:.92rem">' + esc(text) + '</p></article>';
  }
  function levelCardHTML(lv) {
    const st = levelStats(lv);
    return '<a class="level-card" href="#/level/' + lv.id + '">' +
      '<div class="flex" style="justify-content:space-between"><span class="lv-code">' + esc(lv.code) + '</span><span class="pill ' + (st.pct === 100 ? 'ok' : 'red') + '">' + st.pct + '%</span></div>' +
      '<h3>' + esc(lv.title) + '</h3>' +
      '<p>' + esc(lv.subtitle || '') + '</p>' +
      '<div class="pbar"><i style="width:' + st.pct + '%"></i></div>' +
      '<div class="lv-meta"><span class="pill">' + st.total + ' درسًا</span><span class="pill">' + (st.done) + ' مكتمل</span></div>' +
    '</a>';
  }
  function roadmapSoonCards(n) {
    return (window.PSS.roadmap || []).filter((r) => r.status !== 'ready').slice(0, n).map((r) =>
      '<div class="level-card soon"><div class="flex" style="justify-content:space-between"><span class="lv-code">' + esc(r.code) + '</span><span class="pill">قيد الإعداد</span></div>' +
      '<h3>' + esc(r.title) + '</h3><p>' + esc(r.desc) + '</p></div>'
    ).join('');
  }
  function installBarHTML() {
    return '<div class="install-bar">' +
      icon('download') +
      '<div class="ib-txt">ثبّت الموقع على شاشتك<small>يفتح كتطبيق، ويعمل بدون إنترنت</small></div>' +
      '<button class="btn btn-sm" data-install>تثبيت الآن</button>' +
      '</div>';
  }

  /* ---------------- levels ---------------- */
  function levelsView() {
    const roadmap = window.PSS.roadmap || [];
    return '<section class="section"><div class="wrap">' +
      '<span class="eyebrow">' + icon('grid') + 'المنهج الكامل</span>' +
      '<h1>المستويات</h1>' +
      '<p class="muted" style="max-width:70ch">المنهج مبني على الإطار الأوروبي المرجعي للغات (CEFR) من A0 إلى C1. كل مستوى وحدات، وكل وحدة دروس، وكل درس يحتوي شرحًا وأمثلة ونطقًا وتدريبًا واختبارًا.</p>' +
      '<div class="grid g2" style="margin-top:22px">' + levels.map(levelCardHTML).join('') + '</div>' +
      '<h2 style="margin-top:38px">المستويات القادمة</h2>' +
      '<p class="muted" style="max-width:70ch">هذه المستويات ستُضاف تباعًا. لم نضع لها صفحات فارغة: لا يُفتح مستوى إلا بمحتوى كامل جاهز.</p>' +
      '<div class="grid g3" style="margin-top:14px">' + roadmap.filter((r) => r.status !== 'ready').map((r) =>
        '<div class="level-card soon"><div class="flex" style="justify-content:space-between"><span class="lv-code">' + esc(r.code) + '</span><span class="pill">قيد الإعداد</span></div><h3>' + esc(r.title) + '</h3><p>' + esc(r.desc) + '</p></div>'
      ).join('') + '</div>' +
    '</div></section>';
  }

  /* ---------------- level page ---------------- */
  function levelView(id) {
    const lv = levelById(id);
    if (!lv) return notFound();
    const st = levelStats(lv);
    const exam = lv.exam;
    const examRes = exam ? S.state.exams[exam.id] : null;
    return '<section class="lesson-hero"><div class="wrap">' +
      '<div class="crumbs"><a href="#/levels">المستويات</a> ' + icon('chev') + ' <span>' + esc(lv.code) + '</span></div>' +
      '<h1>' + esc(lv.title) + ' — ' + esc(lv.code) + '</h1>' +
      '<p class="goal">' + esc(lv.intro || lv.subtitle || '') + '</p>' +
      '<div class="flex" style="margin-top:14px">' +
        '<span class="pill red">' + st.done + ' من ' + st.total + ' درسًا مكتمل</span>' +
        '<span class="pill">' + (Object.keys(allWords).length) + ' كلمة</span>' +
        (exam ? '<span class="pill">امتحان نهائي</span>' : '') +
      '</div>' +
      '<div class="pbar" style="margin-top:14px;max-width:520px"><i style="width:' + st.pct + '%"></i></div>' +
    '</div></section>' +
    '<div class="wrap" style="padding-bottom:40px">' +
      (lv.outcomes && lv.outcomes.length ? '<div class="card flat" style="margin-bottom:26px"><h3 style="margin-bottom:10px">ماذا ستكون قادرًا عليه بعد هذا المستوى</h3><ul style="margin:0">' + lv.outcomes.map((o) => '<li>' + esc(o) + '</li>').join('') + '</ul></div>' : '') +
      '<h2>الوحدات والدروس</h2>' +
      (lv.units || []).map((u, i) => unitHTML(u, i)).join('') +
      (exam ? '<div class="card" style="margin-top:26px;display:flex;gap:16px;align-items:center;flex-wrap:wrap">' +
        '<div style="flex:1;min-width:220px"><h3 style="margin:0 0 4px">' + esc(exam.title) + '</h3>' +
        '<p class="muted" style="margin:0;font-size:.9rem">' + esc(exam.desc) + '</p>' +
        (examRes ? '<p class="small" style="margin:8px 0 0">أفضل نتيجة لك: <b>' + examRes.best + '%</b> — ' + esc(examRes.grade || '') + '</p>' : '') +
        '</div><a class="btn btn-primary" href="#/exam/' + lv.id + '">' + icon('medal') + 'ابدأ الامتحان النهائي</a></div>' : '') +
    '</div>';
  }

  function unitHTML(u, i) {
    const lessons = u.lessons || [];
    const doneCount = lessons.filter((l) => S.isDone(l.id)).length;
    return '<div class="unit">' +
      '<div class="unit-head"><span class="unit-num">' + (i + 1) + '</span>' +
      '<div class="unit-title"><h3>' + esc(u.title) + '</h3><span>' + esc(u.desc || '') + ' · ' + doneCount + '/' + lessons.length + ' مكتمل</span></div>' +
      '<span class="pill">' + lessons.length + ' درس</span></div>' +
      '<div class="unit-body">' + lessons.map((l) => {
        const done = S.isDone(l.id);
        return '<a class="lesson-row ' + (done ? 'done' : '') + '" href="#/lesson/' + l.id + '">' +
          '<span class="lr-state">' + (done ? icon('check') : '') + '</span>' +
          '<span class="lr-main"><b>' + esc(l.title) + '</b><small>' + (l.minutes ? l.minutes + ' دقيقة · ' : '') + (l.quiz ? l.quiz.length + ' سؤال' : '') + '</small></span>' +
          '<span class="lr-go">' + icon('chev') + '</span></a>';
      }).join('') + '</div></div>';
  }

  /* ---------------- plan (خطتي التعليمية) ---------------- */
  function planView() {
    const s = S.state;
    const a0 = levelById('a0');
    const st = a0 ? levelStats(a0) : { total: 0, done: 0, pct: 0 };
    const lessonsAll = [];
    levels.forEach((lv) => (lv.units || []).forEach((u) => (u.lessons || []).forEach((l) => lessonsAll.push({ l: l, u: u, lv: lv }))));
    const remaining = lessonsAll.filter((x) => !S.isDone(x.l.id));
    const favCount = s.favs.length;
    const due = S.dueReviews().length;
    const examRes = a0 && a0.exam ? s.exams[a0.exam.id] : null;
    return '<section class="section"><div class="wrap">' +
      '<span class="eyebrow">' + icon('chart') + 'خطتي التعليمية</span>' +
      '<h1>خطتي التعليمية</h1>' +
      '<p class="muted">كل ما تنجزه هنا محفوظ على جهازك. أغلق الموقع وارجع في أي وقت وستجد تقدمك كما تركته.</p>' +
      '<div class="card name-card">' +
        '<div>' +
          (s.profile && s.profile.name
            ? '<p class="small muted" style="margin:0">أهلًا</p><h3 style="margin:2px 0 4px">' + esc(s.profile.name) + '</h3><p class="small muted" style="margin:0">هنناديك بالاسم ده بعد كل إنجاز.</p>'
            : '<h3 style="margin:0 0 4px">إيه اللي نحب نناديك بيه؟</h3><p class="small muted" style="margin:0">اكتب اسم أو لقب، وهنشجعك بيه بعد كل درس. اختياري تمامًا.</p>') +
        '</div>' +
        '<button class="btn btn-sm btn-outline" type="button" data-name-edit>' + (s.profile && s.profile.name ? 'تغيير الاسم' : 'أضف اسمك') + '</button>' +
      '</div>' +
      '<div class="grid g4" style="margin:20px 0 8px">' +
        metric('book', st.done + ' / ' + st.total, 'دروس مكتملة') +
        metric('chart', st.pct + '%', 'نسبة إتمام A0') +
        metric('flame', (s.streak.count || 0), 'يوم متتابع') +
        metric('star', s.xp || 0, 'نقطة XP') +
      '</div>' +
      '<div class="card" style="margin-bottom:20px">' +
        '<div class="flex" style="justify-content:space-between"><h3 style="margin:0">تقدمك في المستوى التمهيدي A0</h3><span class="pill red">' + st.pct + '%</span></div>' +
        '<div class="pbar" style="margin:12px 0 8px"><i style="width:' + st.pct + '%"></i></div>' +
        '<p class="small muted" style="margin:0">أكملت ' + st.done + ' درسًا، وبقي ' + (st.total - st.done) + ' درسًا.</p>' +
      '</div>' +
      '<div class="grid g2">' +
        '<div class="card"><h3>الدروس المكتملة</h3>' + (lessonsAll.filter((x) => S.isDone(x.l.id)).length ?
          lessonsAll.filter((x) => S.isDone(x.l.id)).map((x) => planRow(x.l, x.u, true)).join('') :
          '<p class="muted small">لم تكمل أي درس بعد. ابدأ بالدرس الأول في المستوى A0.</p>') + '</div>' +
        '<div class="card"><h3>الدروس المتبقية</h3>' + (remaining.length ? remaining.map((x) => planRow(x.l, x.u, false)).join('') : '<p class="muted small">أكملت كل دروس المستوى A0! جرّب الامتحان النهائي.</p>') + '</div>' +
      '</div>' +
      '<div class="grid g3" style="margin-top:20px">' +
        '<div class="card"><h3 style="margin-top:0">الامتحان النهائي</h3>' + (examRes ?
          '<p class="small">آخر نتيجة: <b>' + examRes.last + '%</b> (' + esc(examRes.grade || '') + ')<br>أفضل نتيجة: <b>' + examRes.best + '%</b></p>' :
          '<p class="small muted">لم تجرّب الامتحان بعد.</p>') +
          (a0 ? '<a class="btn btn-sm btn-outline" href="#/exam/a0">اذهب للامتحان</a>' : '') + '</div>' +
        '<div class="card"><h3 style="margin-top:0">المراجعة الذكية</h3><p class="small">' + (due ? '<b>' + due + '</b> كلمة مستحقة للمراجعة الآن.' : 'لا توجد كلمات مستحقة الآن.') + '</p><a class="btn btn-sm btn-outline" href="#/review">مراجعة الكلمات</a></div>' +
        '<div class="card"><h3 style="margin-top:0">المفضلة</h3><p class="small">' + favCount + ' كلمة في قائمتك.</p><a class="btn btn-sm btn-outline" href="#/dictionary?fav=1">عرض المفضلة</a></div>' +
      '</div>' +
      '<div class="card" style="margin-top:20px"><div class="flex" style="justify-content:space-between"><h3 style="margin:0">سجل النشاط</h3></div>' +
        (s.activity && s.activity.length ? '<div class="table-wrap" style="margin-top:10px"><table class="tbl"><thead><tr><th>اليوم</th><th>XP</th><th>دروس مكتملة</th></tr></thead><tbody>' +
          s.activity.slice().reverse().slice(0, 10).map((a) => '<tr><td>' + esc(a.d) + '</td><td>' + (a.xp || 0) + '</td><td>' + (a.lessons || 0) + '</td></tr>').join('') +
          '</tbody></table></div>' : '<p class="muted small">سيظهر هنا نشاطك اليومي بعد أول درس.</p>') +
      '</div>' +
      '<p class="small muted" style="margin-top:18px">التقدم محفوظ في متصفح هذا الجهاز. إذا مسحت بيانات الموقع أو استخدمت متصفحًا آخر ستبدأ من جديد.</p>' +
    '</div></section>';
  }
  function metric(ic, val, label) { return '<div class="metric">' + icon(ic) + '<b>' + esc(String(val)) + '</b><span>' + esc(label) + '</span></div>'; }
  function planRow(l, u, done) {
    return '<div class="plan-row"><span class="pi ' + (done ? 'done' : 'todo') + '">' + (done ? icon('check') : '') + '</span>' +
      '<span class="pt"><b>' + esc(l.title) + '</b><br><span class="pm">' + esc(u.title) + '</span></span>' +
      '<a class="btn btn-sm btn-ghost" href="#/lesson/' + l.id + '">' + (done ? 'إعادة' : 'ابدأ') + '</a></div>';
  }

  function notFound() {
    return '<section class="section"><div class="wrap empty">' + icon('info') + '<h2>الصفحة غير موجودة</h2><p>الرابط الذي فتحته غير صحيح.</p><a class="btn btn-primary" href="#/">العودة للرئيسية</a></div></section>';
  }

  /* ---------------- lesson ---------------- */
  const AR_LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

  function audioBtns(text, small) {
    return '<div class="audio-row">' +
      '<button class="abtn' + (small ? ' round' : '') + '" data-say="' + esc(text) + '" data-icon="play" aria-label="استمع">' + icon('play') + (small ? '' : '<span>استمع</span>') + '</button>' +
      '<button class="abtn' + (small ? ' round' : '') + '" data-say="' + esc(text) + '" data-rate="0.55" data-icon="slow" aria-label="بسرعة بطيئة">' + icon('slow') + (small ? '' : '<span>بطيء</span>') + '</button>' +
      '<button class="abtn' + (small ? ' round' : '') + '" data-say="' + esc(text) + '" data-loop="1" data-icon="repeat" aria-label="تكرار">' + icon('repeat') + (small ? '' : '<span>تكرار</span>') + '</button>' +
    '</div>';
  }

  function wordCard(w, compact) {
    const fav = S.isFav(w.id);
    return '<article class="vocab" id="w-' + esc(w.id) + '">' +
      '<div class="vocab-top"><div style="min-width:0">' +
        '<div class="w" dir="ltr">' + esc(w.pl) + '</div>' +
        '<div class="tr">' + esc(w.tr || '') + '</div>' +
        '<div class="ar">' + esc(w.ar) + '</div>' +
      '</div><button class="fav ' + (fav ? 'on' : '') + '" data-fav="' + esc(w.id) + '" aria-label="إضافة إلى المفضلة" aria-pressed="' + (fav ? 'true' : 'false') + '">' + icon(fav ? 'star' : 'star-o') + '</button></div>' +
      '<div class="meta"><span>' + esc(w.pos || '') + '</span>' + (w.g ? '<span>' + esc(w.g) + '</span>' : '') + (w.pl2 ? '<span>الجمع: ' + esc(w.pl2) + '</span>' : '') + (w.topic ? '<span>' + esc(w.topic) + '</span>' : '') + '</div>' +
      audioBtns(w.pl) +
      (compact || !w.ex ? '' : '<div class="exline"><span class="pl" dir="ltr">' + esc(w.ex) + '</span><br>' + esc(w.exTr || '') + '<br>' + esc(w.exAr || '') + '</div>') +
    '</article>';
  }

  function sentItem(s) {
    return '<div class="sent"><div class="s-body">' +
      '<div class="s-pl" dir="ltr">' + esc(s.pl) + '</div>' +
      '<div class="s-tr">' + esc(s.tr || '') + '</div>' +
      '<div class="s-ar">' + esc(s.ar || '') + '</div>' +
      '</div><div class="s-tools">' +
      '<button class="abtn round" data-say="' + esc(s.pl) + '" data-icon="play" aria-label="استمع">' + icon('play') + '</button>' +
      '<button class="abtn round" data-say="' + esc(s.pl) + '" data-rate="0.55" data-icon="slow" aria-label="بسرعة بطيئة">' + icon('slow') + '</button>' +
      '</div></div>';
  }

  function alphaGrid() {
    const L = [
      ['a', 'أَ', 'tak', 'نعم'], ['ą', 'أون أنفية', 'są', 'هم يكونون'], ['b', 'ب', 'brat', 'أخ'], ['c', 'تس', 'co', 'ماذا'],
      ['ć', 'تش ناعمة', 'być', 'يكون'], ['d', 'د', 'dom', 'بيت'], ['e', 'إيه قصيرة', 'ten', 'هذا'], ['ę', 'إن أنفية', 'idę', 'أنا أذهب'],
      ['f', 'ف', 'frytki', 'بطاطس مقلية'], ['g', 'گ', 'gdzie', 'أين'], ['h', 'هـ', 'herbata', 'شاي'], ['i', 'إي قصيرة', 'i', 'و'],
      ['j', 'ي', 'ja', 'أنا'], ['k', 'ك', 'kot', 'قط'], ['l', 'ل', 'lekcja', 'درس'], ['ł', 'و', 'mały', 'صغير'],
      ['m', 'م', 'mleko', 'حليب'], ['n', 'ن', 'noc', 'ليل'], ['ń', 'ني ناعمة', 'koń', 'حصان'], ['o', 'أو قصيرة', 'oko', 'عين'],
      ['ó', 'أو (=u)', 'córka', 'ابنة'], ['p', 'پ', 'pies', 'كلب'], ['r', 'ر مكررة', 'ryba', 'سمكة'], ['s', 'س', 'syn', 'ابن'],
      ['ś', 'ش ناعمة', 'środa', 'الأربعاء'], ['t', 'ت', 'to', 'هذا'], ['u', 'أو', 'ulica', 'شارع'], ['w', 'ڤ', 'woda', 'ماء'],
      ['y', 'إي بين إي وإ', 'ty', 'أنت'], ['z', 'ز', 'zupa', 'شوربة'], ['ź', 'ژ ناعمة', 'źle', 'بشكل سيئ'], ['ż', 'ژ', 'żona', 'زوجة']
    ];
    return '<div class="alpha-grid">' + L.map((x) =>
      '<div class="alpha-cell"><button class="ch" data-say="' + esc(x[2]) + '" title="اسمع مثالًا" style="background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer">' + esc(x[0]) + '</button>' +
      '<div class="sp">' + esc(x[1]) + '</div><div class="ex" dir="ltr">' + esc(x[2]) + '</div><div class="nm">' + esc(x[3]) + '</div></div>'
    ).join('') + '</div>' +
    '<p class="small muted" style="margin-top:10px">اضغط على الحرف لتسمع كلمة المثال. الحروف الملوّنة بالأحمر هي الحروف الخاصة.</p>';
  }

  function blockHTML(b, i) {
    if (b.t === 'p') return '<div class="prose">' + b.ar + '</div>';
    if (b.t === 'h') return '<h2 id="blk-' + i + '">' + b.ar + '</h2>';
    if (b.t === 'note') return '<div class="note">' + icon('info') + '<div>' + b.ar + '</div></div>';
    if (b.t === 'words') return '<div class="vocab-grid">' + b.ids.map((id) => wordById(id)).filter(Boolean).map((w) => wordCard(w)).join('') + '</div>';
    if (b.t === 'sent') return '<div class="sent-list">' + b.items.map(sentItem).join('') + '</div>';
    if (b.t === 'table') return '<div class="table-wrap"><table class="tbl"><thead><tr>' + b.head.map((h) => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' +
      b.rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    if (b.t === 'alpha') return alphaGrid();
    return '';
  }

  function lessonView(id) {
    const l = lessonById(id);
    if (!l) return notFound();
    currentLessonId = l.id;
    S.openLesson(l.id);
    const unit = l.unit;
    const lv = l.level;
    const idx = allLessons.indexOf(l);
    const next = allLessons[idx + 1];
    const done = S.isDone(l.id);
    const toc = (l.blocks || []).map((b, i) => b.t === 'h' ? '<a href="#blk-' + i + '">' + b.ar + '</a>' : '').join('');
    return '<section class="lesson-hero"><div class="wrap">' +
      '<div class="crumbs"><a href="#/levels">المستويات</a> ' + icon('chev') + ' <a href="#/level/' + lv.id + '">' + esc(lv.code) + '</a> ' + icon('chev') + ' <span>' + esc(unit.title) + '</span></div>' +
      '<h1>' + esc(l.title) + '</h1>' +
      '<p class="goal">' + esc(l.goal || '') + '</p>' +
      '<div class="flex" style="margin-top:12px"><span class="pill">' + (l.minutes || 15) + ' دقيقة</span><span class="pill">' + (l.quiz ? l.quiz.length : 0) + ' سؤال اختبار</span>' + (done ? '<span class="pill ok">' + icon('check') + ' مكتمل</span>' : '') + '</div>' +
    '</div></section>' +
    '<div class="wrap lesson-layout"><div class="lesson-main">' +
      (l.blocks || []).map((b, i) => '<div class="block">' + blockHTML(b, i) + '</div>').join('') +
      '<div class="block" id="quiz-block"><h2><span class="num">✓</span> اختبار الدرس</h2>' +
        '<p class="muted small">أجب عن الأسئلة لتحصل على درجة الدرس. تظهر الإجابة الصحيحة مع سببها بعد كل سؤال.</p>' +
        '<div id="quizHost"></div></div>' +
      '<div class="flex" style="justify-content:space-between;margin:26px 0 40px">' +
        '<a class="btn btn-ghost" href="#/level/' + lv.id + '">' + icon('arrow') + 'كل دروس المستوى</a>' +
        (next ? '<a class="btn btn-primary" href="#/lesson/' + next.id + '">الدرس التالي: ' + esc(next.title) + '</a>' : '<a class="btn btn-primary" href="#/exam/' + lv.id + '">' + icon('medal') + 'الامتحان النهائي</a>') +
      '</div>' +
    '</div>' +
    '<aside class="toc"><h4>محتوى الدرس</h4>' + toc + '<hr style="border:0;border-top:1px solid var(--line);margin:10px 0"><a href="#quiz-block">اختبار الدرس</a></aside>' +
    '</div>';
  }

  /* ---------------- quiz engine ---------------- */
  function norm(s) {
    return String(s || '').toLowerCase().trim()
      .replace(/[.!?,;:]+$/, '')
      .replace(/ą/g, 'a').replace(/ć/g, 'c').replace(/ę/g, 'e').replace(/ł/g, 'l')
      .replace(/ń/g, 'n').replace(/ó/g, 'o').replace(/ś/g, 's').replace(/ź/g, 'z').replace(/ż/g, 'z')
      .replace(/\s+/g, ' ');
  }
  function shuffle(a) {
    const arr = a.slice();
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr;
  }

  function quizUI(host, questions, opts) {
    opts = opts || {};
    let idx = 0;
    let correctCount = 0;
    const wrongList = [];
    let answered = false;

    host.innerHTML = '<div class="quiz"><div id="qInner"></div></div>';
    const inner = host.querySelector('#qInner');

    function current() { return questions[idx]; }

    function header(q) {
      return '<div class="quiz-top"><span class="qcount">السؤال ' + (idx + 1) + ' من ' + questions.length + '</span>' +
        '<span class="pill' + (opts.mode === 'exam' ? ' red' : '') + '">' + esc(opts.label || 'اختبار') + '</span></div>' +
        '<div class="qbar"><i style="width:' + Math.round((idx / questions.length) * 100) + '%"></i></div>';
    }

    function renderQuestion() {
      answered = false;
      const q = current();
      let body = '';
      if (q.t === 'mcq' || q.t === 'listen') {
        if (q.t === 'listen') {
          body += '<div class="flex" style="margin-bottom:12px"><button class="abtn" data-say="' + esc(q.say) + '" data-icon="play">' + icon('play') + '<span>استمع</span></button>' +
            '<button class="abtn" data-say="' + esc(q.say) + '" data-rate="0.55" data-icon="slow">' + icon('slow') + '<span>بطيء</span></button></div>';
        }
        body += '<div class="opts">' + q.opts.map((o, i) =>
          '<button class="opt" data-opt="' + i + '"><span class="key">' + AR_LETTERS[i] + '</span><span class="otxt" dir="' + (/[a-ząćęłńóśźż]/i.test(o) ? 'ltr' : 'rtl') + '">' + esc(o) + '</span></button>').join('') + '</div>';
      } else if (q.t === 'tf') {
        body += '<div class="tf-row"><button class="opt" data-opt="1" style="flex:1"><span class="key">✓</span><span class="otxt">صحيح</span></button>' +
          '<button class="opt" data-opt="0" style="flex:1"><span class="key">✕</span><span class="otxt">خطأ</span></button></div>';
      } else if (q.t === 'fill') {
        body += '<div class="fill-row"><input class="input" id="fillInput" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="اكتب الإجابة بالبولندية"><button class="btn btn-primary" data-check>' + icon('check') + 'تحقق</button></div>';
      } else if (q.t === 'order') {
        const tokens = shuffle(q.tokens);
        body += '<div class="order-built" id="built"></div><div class="order-bank" id="bank" style="margin-top:8px">' +
          tokens.map((t) => '<button class="chipword" data-tok="' + esc(t) + '">' + esc(t) + '</button>').join('') + '</div>' +
          '<div class="flex" style="margin-top:10px"><button class="btn btn-primary" data-check>' + icon('check') + 'تحقق</button><button class="btn btn-ghost btn-sm" data-reset>إعادة الترتيب</button></div>';
      } else if (q.t === 'match') {
        const left = q.pairs.map((p) => p[0]);
        const right = shuffle(q.pairs.map((p) => p[1]));
        body += '<div class="match-cols"><div class="match-col">' + left.map((t) => '<button class="mitem" data-side="l" data-val="' + esc(t) + '"><span class="pl" dir="ltr">' + esc(t) + '</span></button>').join('') + '</div>' +
          '<div class="match-col">' + right.map((t) => '<button class="mitem" data-side="r" data-val="' + esc(t) + '">' + esc(t) + '</button>').join('') + '</div></div>' +
          '<p class="small muted" style="margin-top:10px">اضغط الكلمة البولندية ثم معناها العربي.</p>';
      }
      inner.innerHTML = header(q) +
        '<div class="q-stem">' + esc(q.q) + '</div>' +
        (q.pl ? '<div class="q-sub"><span class="pl" dir="ltr">' + esc(q.pl) + '</span></div>' : '') +
        (q.ar ? '<div class="q-sub">' + esc(q.ar) + '</div>' : '') +
        '<div id="qBody">' + body + '</div><div id="qFb"></div>' +
        '<div class="quiz-actions"><span class="small muted" id="qHint"></span><button class="btn btn-primary" id="qNext" hidden>التالي ' + icon('arrow') + '</button></div>';

      inner.querySelector('#qNext').addEventListener('click', () => {
        idx++;
        if (idx >= questions.length) finish(); else renderQuestion();
      });

      if (q.t === 'order') bindOrder();
      if (q.t === 'match') bindMatch();
      if (q.t === 'listen') setTimeout(() => { try { SP.speak(q.say, { rate: 1 }); } catch (e) {} }, 300);
    }

    function feedback(ok, why, extra) {
      const fb = inner.querySelector('#qFb');
      const q = current();
      fb.innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '"><b>' + (ok ? 'إجابة صحيحة' : 'إجابة غير صحيحة') + '</b>' +
        (extra ? '<div style="margin-top:4px">' + extra + '</div>' : '') +
        (why ? '<div class="why">' + esc(why) + '</div>' : '') + '</div>';
      const hint = inner.querySelector('#qHint');
      if (hint) hint.textContent = '';
      inner.querySelector('#qNext').hidden = false;
      if (!ok) { wrongList.push(q); if (q.ref && q.ref.length) S.markWrong(q.ref); }
      else { correctCount++; if (opts.mode === 'review' && q.ref) q.ref.forEach((r) => S.markRight(r)); }
      S.addXP(ok ? 3 : 0);
    }

    function answer(ok, why, extra) {
      if (answered) return;
      answered = true;
      feedback(ok, why, extra);
    }

    function bindOrder() {
      const built = inner.querySelector('#built');
      const bank = inner.querySelector('#bank');
      inner.querySelector('#qBody').addEventListener('click', (e) => {
        const tok = e.target.closest('#bank [data-tok]');
        if (tok && !tok.classList.contains('used')) {
          const clone = document.createElement('button');
          clone.className = 'chipword';
          clone.setAttribute('data-tok', tok.getAttribute('data-tok'));
          clone.textContent = tok.textContent;
          built.appendChild(clone);
          tok.classList.add('used');
          return;
        }
        const inBuilt = e.target.closest('#built [data-tok]');
        if (inBuilt) {
          const val = inBuilt.getAttribute('data-tok');
          inBuilt.remove();
          const b = Array.from(bank.children).find((x) => x.getAttribute('data-tok') === val && x.classList.contains('used'));
          if (b) b.classList.remove('used');
        }
      });
      inner.querySelector('[data-reset]').addEventListener('click', () => {
        built.innerHTML = '';
        Array.from(bank.children).forEach((b) => b.classList.remove('used'));
      });
      inner.querySelector('[data-check]').addEventListener('click', () => {
        const got = Array.from(built.querySelectorAll('[data-tok]')).map((b) => b.getAttribute('data-tok')).join(' ');
        const want = current().answer;
        answer(norm(got) === norm(want), current().why, 'الجملة الصحيحة: <span class="pl" dir="ltr">' + esc(want) + '</span>');
      });
    }

    function bindMatch() {
      const q = current();
      const map = {};
      q.pairs.forEach((p) => { map[p[0]] = p[1]; });
      let sel = null;
      let mistakes = 0;
      let done = 0;
      const bodyEl = inner.querySelector('#qBody');
      bodyEl.addEventListener('click', (e) => {
        if (answered) return;
        const it = e.target.closest('.mitem');
        if (!it || it.classList.contains('done')) return;
        const side = it.getAttribute('data-side');
        if (!sel) { if (side !== 'l') return; sel = it; it.classList.add('sel'); return; }
        if (sel === it) { it.classList.remove('sel'); sel = null; return; }
        if (sel.getAttribute('data-side') === side) { sel.classList.remove('sel'); sel = it; it.classList.add('sel'); return; }
        const l = side === 'l' ? it : sel;
        const r = side === 'r' ? it : sel;
        const ok = map[l.getAttribute('data-val')] === r.getAttribute('data-val');
        if (ok) {
          l.classList.remove('sel'); l.classList.add('done'); r.classList.add('done');
          done++;
          sel = null;
          if (done === q.pairs.length) answer(mistakes === 0, q.why || 'ربطت كل الكلمات بشكل صحيح.');
        } else {
          mistakes++;
          l.classList.remove('sel');
          r.classList.add('sel');
          setTimeout(() => { r.classList.remove('sel'); }, 400);
          sel = null;
          toast('ليست الكلمة الصحيحة، جرّب مرة أخرى');
        }
      });
    }

    inner.addEventListener('click', (e) => {
      const opt = e.target.closest('.opt');
      if (opt && !answered) {
        const q = current();
        const val = parseInt(opt.getAttribute('data-opt'), 10);
        const ok = q.t === 'tf' ? ((val === 1) === !!q.a) : (val === q.a);
        inner.querySelectorAll('.opt').forEach((o) => {
          const v = parseInt(o.getAttribute('data-opt'), 10);
          const isCorrect = q.t === 'tf' ? ((v === 1) === !!q.a) : (v === q.a);
          if (isCorrect) o.classList.add('correct');
          else if (o === opt) o.classList.add('wrong');
          else o.classList.add('dim');
          o.disabled = true;
        });
        let extra = '';
        if (!ok && q.t !== 'tf' && q.opts) extra = 'الإجابة الصحيحة: <b>' + esc(q.opts[q.a]) + '</b>';
        answer(ok, q.why, extra);
        return;
      }
      const check = e.target.closest('[data-check]');
      if (check && current().t === 'fill' && !answered) {
        const input = inner.querySelector('#fillInput');
        const q = current();
        const val = norm(input.value);
        const ok = (q.answers || []).some((a) => norm(a) === val);
        input.disabled = true;
        check.disabled = true;
        answer(ok, q.why, 'الإجابة الصحيحة: <b dir="ltr">' + esc((q.answers || [])[0]) + '</b>');
      }
    });

    inner.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && current().t === 'fill' && !answered) {
        const b = inner.querySelector('[data-check]');
        if (b) b.click();
      }
    });

    function finish() {
      const total = questions.length;
      const pct = Math.round((correctCount / total) * 100);
      const g = gradeFor(pct, opts.pass || 60);
      if (opts.onFinish) opts.onFinish({ correct: correctCount, total: total, pct: pct, grade: g, wrong: wrongList });
      inner.innerHTML = '<div class="result-card">' +
        ringHTML(pct) +
        '<div class="grade">' + esc(g.label) + '</div>' +
        '<p class="muted" style="margin:0 0 4px">' + correctCount + ' إجابة صحيحة من ' + total + '</p>' +
        (opts.pass ? '<p class="small ' + (pct >= opts.pass ? '' : 'muted') + '" style="margin:0">نسبة النجاح المطلوبة ' + opts.pass + '%</p>' : '') +
        '<div class="result-stats">' +
          '<span class="pill ' + (pct >= (opts.pass || 60) ? 'ok' : 'red') + '">' + (pct >= (opts.pass || 60) ? 'ناجح' : 'لم تنجح بعد') + '</span>' +
          '<span class="pill">' + correctCount + ' صحيح</span><span class="pill">' + (total - correctCount) + ' خطأ</span>' +
        '</div>' +
        (wrongList.length ? '<div style="text-align:start;margin-top:10px"><h3 style="font-size:1rem">راجع هذه الأسئلة</h3><ul class="small" style="color:var(--muted)">' +
          wrongList.map((w) => '<li>' + esc(w.q) + (w.why ? ' — ' + esc(w.why) : '') + '</li>').join('') + '</ul></div>' : '') +
        '<div class="flex" style="justify-content:center;margin-top:14px">' +
          '<button class="btn btn-outline" data-retry>' + icon('repeat') + 'إعادة الاختبار</button>' +
          (opts.nextHref ? '<a class="btn btn-primary" href="' + opts.nextHref + '">التالي ' + icon('arrow') + '</a>' : '') +
        '</div>' +
      '</div>';
      const retry = inner.querySelector('[data-retry]');
      if (retry) retry.addEventListener('click', () => { idx = 0; correctCount = 0; wrongList.length = 0; renderQuestion(); });
      if (opts.onFinishScroll !== false) host.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    renderQuestion();
    return { finish: finish };
  }

  let currentLessonId = null;

  function startLessonQuiz() {
    const host = $('#quizHost');
    if (!host) return;
    const l = lessonById(currentLessonId);
    if (!l || !l.quiz || !l.quiz.length) { host.innerHTML = '<p class="muted">لا يوجد اختبار لهذا الدرس.</p>'; return; }
    const idx = allLessons.indexOf(l);
    const next = allLessons[idx + 1];
    quizUI(host, l.quiz, {
      label: 'اختبار الدرس',
      mode: 'lesson',
      pass: 60,
      nextHref: next ? '#/lesson/' + next.id : '#/exam/' + l.level.id,
      onFinish: (r) => {
        if (r.pct < 60) {
          toast('تحتاج 60% لإكمال الدرس. راجع الشرح وأعد المحاولة.');
          return;
        }
        const wasDone = S.isDone(l.id);
        S.lessonDone(l.id, r.pct);
        S.addXP(15);
        if (wasDone) { toast('الدرس مكتمل عندك بالفعل — ' + r.pct + '%'); return; }
        const unitLessons = l.unit.lessons || [];
        const unitDone = unitLessons.length > 1 && unitLessons.every((x) => S.isDone(x.id));
        const levelDone = (l.level.units || []).every((u) => (u.lessons || []).every((x) => S.isDone(x.id)));
        if (levelDone) cheer('level');
        else if (unitDone) cheer('unit');
        else if (r.pct === 100) cheer('perfect');
        else cheer('lesson');
        cheerStreak();
      }
    });
  }
  /* ---------------- dictionary ---------------- */
  let dictState = { q: '', topic: '', pos: '', fav: false, limit: 48 };

  function dictionaryView(params) {
    dictState = { q: '', topic: '', pos: '', fav: params.get('fav') === '1', limit: 48 };
    return '<section class="section"><div class="wrap">' +
      '<span class="eyebrow">' + icon('book') + 'قاموس الكلمات</span>' +
      '<h1>القاموس</h1>' +
      '<p class="muted">ابحث بالعربية أو بالبولندية. كل كلمة مع النطق التقريبي بالحروف العربية، ونوعها، وجنسها، وجمعها، ومثال بالبولندية مترجم.</p>' +
      '<div class="filters">' +
        '<div class="search-box">' + icon('search') + '<input id="dictSearch" type="search" placeholder="ابحث: بيت، dom، مرحبا…" value="' + esc(dictState.q) + '"></div>' +
        '<select class="sel" id="dictTopic"><option value="">كل التصنيفات</option>' + topics.map((t) => '<option value="' + esc(t) + '">' + esc(t) + '</option>').join('') + '</select>' +
        '<select class="sel" id="dictPos"><option value="">كل الأنواع</option>' + posList.map((t) => '<option value="' + esc(t) + '">' + esc(t) + '</option>').join('') + '</select>' +
        '<button class="chip ' + (dictState.fav ? 'on' : '') + '" id="dictFav">' + icon('star') + ' المفضلة</button>' +
      '</div>' +
      '<div class="flex" style="justify-content:space-between;margin-bottom:12px"><span class="small muted" id="dictCount"></span>' +
        '<span class="pill">المستوى A0</span></div>' +
      '<div class="vocab-grid" id="dictGrid"></div>' +
      '<div class="center" style="margin-top:20px"><button class="btn btn-outline" id="dictMore" hidden>عرض المزيد</button></div>' +
    '</div></section>';
  }

  function dictFiltered() {
    const q = norm(dictState.q);
    return Object.values(allWords).filter((w) => {
      if (dictState.fav && !S.isFav(w.id)) return false;
      if (dictState.topic && w.topic !== dictState.topic) return false;
      if (dictState.pos && w.pos !== dictState.pos) return false;
      if (!q) return true;
      return norm(w.pl).indexOf(q) >= 0 || norm(w.ar).indexOf(q) >= 0 || norm(w.tr).indexOf(q) >= 0 || norm(w.ex).indexOf(q) >= 0;
    }).sort((a, b) => a.pl.localeCompare(b.pl, 'pl'));
  }

  function renderDict() {
    const grid = $('#dictGrid');
    if (!grid) return;
    const list = dictFiltered();
    const shown = list.slice(0, dictState.limit);
    grid.innerHTML = shown.length ? shown.map((w) => wordCard(w)).join('') :
      '<div class="empty" style="grid-column:1/-1">' + icon('search') + '<p>لا توجد كلمة مطابقة. جرّب كلمة أخرى أو امسح التصفية.</p></div>';
    const cnt = $('#dictCount');
    if (cnt) cnt.textContent = 'عدد الكلمات: ' + list.length;
    const more = $('#dictMore');
    if (more) more.hidden = list.length <= dictState.limit;
  }

  function bindDictionary() {
    renderDict();
    const inp = $('#dictSearch');
    if (inp) inp.addEventListener('input', () => { dictState.q = inp.value; dictState.limit = 48; renderDict(); });
    const tp = $('#dictTopic');
    if (tp) tp.addEventListener('change', () => { dictState.topic = tp.value; renderDict(); });
    const ps = $('#dictPos');
    if (ps) ps.addEventListener('change', () => { dictState.pos = ps.value; renderDict(); });
    const fv = $('#dictFav');
    if (fv) fv.addEventListener('click', () => { dictState.fav = !dictState.fav; fv.classList.toggle('on', dictState.fav); renderDict(); });
    const more = $('#dictMore');
    if (more) more.addEventListener('click', () => { dictState.limit += 48; renderDict(); });
  }

  /* ---------------- generated practice questions ---------------- */
  function mcqFrom(prompt, correct, distractors, extra) {
    const opts = shuffle([correct].concat(distractors));
    return Object.assign({ t: 'mcq', q: prompt, opts: opts, a: opts.indexOf(correct) }, extra || {});
  }

  function questionsFromWords(ids) {
    const pool = Object.values(allWords);
    const qs = [];
    ids.forEach((id) => {
      const w = allWords[id];
      if (!w) return;
      const others = shuffle(pool.filter((x) => x.id !== id && x.ar !== w.ar));
      if (others.length < 2) return;
      const kind = Math.floor(Math.random() * 3);
      if (kind === 0) {
        qs.push(mcqFrom('ما معنى هذه الكلمة؟', w.ar, [others[0].ar, others[1].ar], { pl: w.pl, why: w.pl + ' = ' + w.ar + ' — ' + (w.tr || ''), ref: [w.id] }));
      } else if (kind === 1) {
        qs.push(mcqFrom('اختر الترجمة البولندية الصحيحة:', w.pl, [others[0].pl, others[1].pl], { ar: w.ar, why: w.ar + ' بالبولندية ' + w.pl + ' (' + (w.tr || '') + ')', ref: [w.id] }));
      } else {
        qs.push({ t: 'listen', q: 'استمع واختر المعنى الصحيح:', say: w.pl, opts: shuffle([w.ar, others[0].ar, others[1].ar]), a: 0, why: w.pl + ' = ' + w.ar, ref: [w.id] });
      }
    });
    return qs.map((q) => {
      if (q.t === 'listen') { const correct = allWords[q.ref[0]].ar; q.a = q.opts.indexOf(correct); }
      return q;
    });
  }

  /* ---------------- practice ---------------- */
  function practiceView() {
    const due = S.dueReviews(12);
    return '<section class="section"><div class="wrap">' +
      '<span class="eyebrow">' + icon('cards') + 'التمارين</span>' +
      '<h1>تمارين حرة</h1>' +
      '<p class="muted">12 سؤالًا عشوائيًا من كل دروس المستوى. كل خطأ يُضاف تلقائيًا إلى مراجعتك الذكية.</p>' +
      '<div class="grid g3" style="margin:18px 0">' +
        '<div class="card"><h3 style="margin-top:0">تمرين عام</h3><p class="small muted">أسئلة من كل الوحدات: مفردات، استماع، ترجمة.</p><button class="btn btn-primary btn-sm" id="startPractice">ابدأ 12 سؤالًا</button></div>' +
        '<div class="card"><h3 style="margin-top:0">مراجعة الكلمات الصعبة</h3><p class="small muted">' + (due.length ? due.length + ' كلمة مستحقة الآن.' : 'لا توجد كلمات مستحقة الآن.') + '</p><a class="btn btn-outline btn-sm" href="#/review">اذهب للمراجعة</a></div>' +
        '<div class="card"><h3 style="margin-top:0">المفضلة</h3><p class="small muted">' + S.state.favs.length + ' كلمة محفوظة.</p><a class="btn btn-outline btn-sm" href="#/dictionary?fav=1">عرض المفضلة</a></div>' +
      '</div>' +
      '<div id="practiceHost"></div>' +
    '</div></section>';
  }

  function bindPractice() {
    const btn = $('#startPractice');
    if (btn) btn.addEventListener('click', () => {
      const all = [];
      allLessons.forEach((l) => (l.quiz || []).forEach((q) => all.push(q)));
      const qs = shuffle(all).slice(0, 9);
      const wordQs = questionsFromWords(shuffle(Object.keys(allWords)).slice(0, 3));
      quizUI($('#practiceHost'), shuffle(qs.concat(wordQs)), {
        label: 'تمرين',
        mode: 'practice',
        onFinish: (r) => { if (r.pct >= 80) cheer('practice'); else toast('نتيجتك: ' + r.pct + '% — ' + r.grade.label); }
      });
      $('#practiceHost').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------------- smart review ---------------- */
  function reviewView() {
    const due = S.dueReviews(20);
    const total = S.reviewCount();
    return '<section class="section"><div class="wrap">' +
      '<span class="eyebrow">' + icon('repeat') + 'المراجعة الذكية</span>' +
      '<h1>مراجعة الكلمات</h1>' +
      '<p class="muted">كل كلمة تخطئ فيها تدخل جدول المراجعة. إذا أجبت صحيحًا تعود بعد يوم، ثم يومين، ثم أربعة، ثم ثمانية — حتى تثبت في ذاكرتك.</p>' +
      '<div class="grid g3" style="margin:18px 0">' +
        metric('cards', due.length, 'كلمة مستحقة الآن') +
        metric('repeat', total, 'كلمة في جدول المراجعة') +
        metric('medal', (S.state.exams['a0-exam'] ? S.state.exams['a0-exam'].best + '%' : '—'), 'أفضل نتيجة في الامتحان') +
      '</div>' +
      (due.length ? '<button class="btn btn-primary btn-lg" id="startReview">' + icon('play') + 'ابدأ مراجعة ' + due.length + ' كلمة</button><div id="reviewHost" style="margin-top:20px"></div>' :
        '<div class="card"><h3 style="margin-top:0">لا توجد كلمات مستحقة الآن</h3><p class="muted small" style="margin:0">ابدأ درسًا أو تمرينًا. كل كلمة تخطئ فيها ستظهر هنا في وقتها.</p></div>') +
    '</div></section>';
  }

  function bindReview() {
    const btn = $('#startReview');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const due = S.dueReviews(20);
      const qs = questionsFromWords(due);
      if (!qs.length) { toast('لا توجد كلمات كافية للمراجعة'); return; }
      quizUI($('#reviewHost'), qs, {
        label: 'مراجعة',
        mode: 'review',
        onFinish: (r) => { if (r.pct >= 70) cheer('practice'); else toast('انتهت المراجعة: ' + r.pct + '%'); }
      });
    });
  }

  /* ---------------- shadowing ---------------- */
  const sentencesAll = [];
  allLessons.forEach((l) => (l.blocks || []).forEach((b) => {
    if (b.t === 'sent') b.items.forEach((s) => sentencesAll.push({ pl: s.pl, tr: s.tr, ar: s.ar, unit: l.unit.title, unitId: l.unit.id, lesson: l.title }));
  }));

  let shadowUnit = '';
  let recorder = null;
  let recChunks = [];
  const recUrls = {};

  function shadowingView(params) {
    shadowUnit = params.get('unit') || '';
    return '<section class="section"><div class="wrap">' +
      '<span class="eyebrow">' + icon('mic') + 'Shadowing</span>' +
      '<h1>Shadowing — اسمع وكرّر وسجّل</h1>' +
      '<p class="muted" style="max-width:70ch">Shadowing هو أن تسمع الجملة من المتحدث البولندي ثم تكرّرها فورًا بنفس النغمة. هنا يمكنك سماع الجملة، ثم تسجيل صوتك، ثم مقارنة تسجيلك بالنطق الأصلي.</p>' +
      '<div class="note">' + icon('info') + '<div>التسجيل يحتاج إذن الميكروفون من المتصفح. الصوت يُعالج على جهازك فقط ولا يُرسل إلى أي مكان. إذا لم يعمل التسجيل، تأكد من السماح للموقع باستخدام الميكروفون.</div></div>' +
      '<div class="filters" style="margin-top:16px"><select class="sel" id="shadowUnit"><option value="">كل الوحدات</option>' +
        allUnits.map((u) => '<option value="' + esc(u.id) + '"' + (shadowUnit === u.id ? ' selected' : '') + '>' + esc(u.title) + '</option>').join('') +
      '</select><span class="small muted" id="shadowCount"></span></div>' +
      '<div id="shadowList" class="grid" style="gap:14px"></div>' +
    '</div></section>';
  }

  function renderShadow() {
    const list = sentencesAll.filter((s) => !shadowUnit || s.unitId === shadowUnit);
    const host = $('#shadowList');
    if (!host) return;
    host.innerHTML = list.map((s, i) =>
      '<div class="shadow-item" data-i="' + i + '">' +
        '<div class="sh-pl" dir="ltr">' + esc(s.pl) + '</div>' +
        '<div class="sh-tr">' + esc(s.tr || '') + '</div>' +
        '<div class="sh-ar">' + esc(s.ar || '') + '</div>' +
        '<div class="small muted" style="margin-top:4px">' + esc(s.unit) + '</div>' +
        '<div class="sh-controls">' +
          '<button class="abtn" data-say="' + esc(s.pl) + '" data-icon="play">' + icon('play') + '<span>استمع</span></button>' +
          '<button class="abtn" data-say="' + esc(s.pl) + '" data-rate="0.55" data-icon="slow">' + icon('slow') + '<span>بطيء</span></button>' +
          '<button class="abtn" data-say="' + esc(s.pl) + '" data-loop="1" data-icon="repeat">' + icon('repeat') + '<span>تكرار</span></button>' +
          '<button class="btn btn-outline btn-sm" data-rec="' + i + '">' + icon('mic') + 'سجّل صوتك</button>' +
          '<button class="btn btn-ghost btn-sm" data-stop-rec="' + i + '" hidden>إيقاف التسجيل</button>' +
        '</div>' +
        '<div class="rec-status" data-status="' + i + '"></div>' +
        '<div data-playback="' + i + '"></div>' +
      '</div>'
    ).join('');
    const cnt = $('#shadowCount');
    if (cnt) cnt.textContent = list.length + ' جملة';
  }

  function bindShadowing() {
    renderShadow();
    const sel = $('#shadowUnit');
    if (sel) sel.addEventListener('change', () => { shadowUnit = sel.value; renderShadow(); });
    const host = $('#shadowList');
    if (!host) return;
    host.addEventListener('click', async (e) => {
      const recBtn = e.target.closest('[data-rec]');
      if (recBtn) {
        const i = recBtn.getAttribute('data-rec');
        const status = host.querySelector('[data-status="' + i + '"]');
        const stopBtn = host.querySelector('[data-stop-rec="' + i + '"]');
        if (!navigator.mediaDevices || !window.MediaRecorder) {
          status.innerHTML = '<span style="color:var(--bad)">المتصفح لا يدعم التسجيل. جرّب Safari على الآيفون أو كروم على الأندرويد.</span>';
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          recChunks = [];
          recorder = new MediaRecorder(stream);
          recorder.ondataavailable = (ev) => { if (ev.data && ev.data.size) recChunks.push(ev.data); };
          recorder.onstop = () => {
            const blob = new Blob(recChunks, { type: recorder.mimeType || 'audio/webm' });
            if (recUrls[i]) URL.revokeObjectURL(recUrls[i]);
            recUrls[i] = URL.createObjectURL(blob);
            const pb = host.querySelector('[data-playback="' + i + '"]');
            pb.innerHTML = '<div class="small muted" style="margin-top:6px">تسجيلك:</div><audio controls src="' + recUrls[i] + '"></audio>' +
              '<div class="small muted">قارنه بالنطق الأصلي أعلاه. أعد المحاولة حتى يقترب نطقك منه.</div>';
            status.innerHTML = '<span style="color:var(--ok)">تم التسجيل — استمع وقارن</span>';
            stream.getTracks().forEach((t) => t.stop());
          };
          recorder.start();
          status.innerHTML = '<span class="rec-dot"></span> جاري التسجيل… اضغط «إيقاف التسجيل» عند الانتهاء';
          recBtn.hidden = true;
          stopBtn.hidden = false;
        } catch (err) {
          status.innerHTML = '<span style="color:var(--bad)">لم يُسمح باستخدام الميكروفون. افتح إعدادات المتصفح واسمح للموقع بالوصول للميكروفون.</span>';
        }
        return;
      }
      const stopBtn = e.target.closest('[data-stop-rec]');
      if (stopBtn) {
        const i = stopBtn.getAttribute('data-stop-rec');
        if (recorder && recorder.state !== 'inactive') recorder.stop();
        stopBtn.hidden = true;
        const recB = host.querySelector('[data-rec="' + i + '"]');
        if (recB) recB.hidden = false;
      }
    });
  }

  /* ---------------- conversation trainer (guided, not an AI) ---------------- */
  const talkList = () => window.PSS.talk || [];
  const talkById = (id) => talkList().find((t) => t.id === id);
  let talkCur = null;

  function talkTopicLabel(key) {
    const d = talkList().find((t) => t.topicKey === key);
    return d ? d.topic : key;
  }
  function talkLessonLink(key) {
    const d = talkList().find((t) => t.topicKey === key);
    if (!d) return '';
    return '<a class="btn btn-sm btn-outline" href="#/lesson/' + d.lesson + '">راجع الدرس: ' + esc(d.lessonTitle) + '</a>';
  }
  function weakTopics() {
    const w = (S.state.talk && S.state.talk.wrong) || {};
    return Object.keys(w).filter((k) => w[k] >= 2).sort((a, b) => w[b] - w[a]);
  }

  function talkView() {
    const done = (S.state.talk && S.state.talk.done) || {};
    const weak = weakTopics();
    const list = talkList();
    const finished = list.filter((d) => done[d.id]).length;
    return '<section class="section"><div class="wrap">' +
      '<span class="eyebrow">' + icon('cards') + 'مدرّب المحادثة</span>' +
      '<h1>مدرّب المحادثة</h1>' +
      '<p class="muted" style="max-width:70ch">حوارات قصيرة من مواقف الحياة اليومية، بمستوى A0. تسمع الطرف التاني، تختار ردك أو تكتبه، والتطبيق يصحح ويشرح السبب. لو غلطت، بيسألك سؤال أبسط بدل ما يعيد نفس السؤال.</p>' +
      '<div class="note">' + icon('info') + '<div>ده <b>مش ذكاء اصطناعي</b> ومش بيفهم كلام حر. الحوارات مكتوبة وجاهزة، والتصحيح مبني على قواعد محددة. لو عايزة كلام مفتوح، الكلام ده مش موجود في الموقع ومش هنقول إنه موجود.</div></div>' +
      (weak.length ? '<div class="card advice"><h3 style="margin:0 0 6px">نقطة تحتاج تركيز</h3><p class="small" style="margin:0 0 10px">غلطت أكتر من مرة في: <b>' + weak.map((k) => esc(talkTopicLabel(k))).join('، ') + '</b>. راجع الدرس ده الأول، وبعدها ارجع للحوار.</p>' + weak.map(talkLessonLink).join(' ') + '</div>' : '') +
      '<div class="grid g2" style="margin-top:18px">' + list.map((d) => {
        const r = done[d.id];
        return '<article class="card talk-card-sm">' +
          '<div class="flex" style="justify-content:space-between"><span class="pill red">' + esc(d.topic) + '</span>' + (r ? '<span class="pill ok">' + icon('check') + ' خلصتها</span>' : '') + '</div>' +
          '<h3 style="margin:10px 0 4px">' + esc(d.title) + '</h3>' +
          '<p class="muted small" style="margin:0 0 10px">' + esc(d.desc) + '</p>' +
          '<p class="small muted" style="margin:0 0 12px">' + d.steps.length + ' خطوة' + (r ? ' — أفضل نتيجة: ' + r.best + ' من ' + r.total : '') + '</p>' +
          '<a class="btn btn-primary btn-sm" href="#/talk/' + d.id + '">' + icon('play') + (r ? 'أعد الحوار' : 'ابدأ الحوار') + '</a>' +
        '</article>';
      }).join('') + '</div>' +
      '<p class="small muted" style="margin-top:18px">' + (finished ? 'خلصت ' + finished + ' من ' + list.length + ' حوار.' : 'لسه ما خلصتش أي حوار.') + ' كل تقدمك محفوظ على جهازك.</p>' +
    '</div></section>';
  }

  function talkBubble(b) {
    if (b.who === 'them') {
      return '<div class="bubble them"><div class="b-who">' + esc(b.who_label || '') + '</div>' +
        '<div class="b-pl" dir="ltr">' + esc(b.pl) + '</div>' +
        '<div class="b-tr">' + esc(b.tr || '') + '</div>' +
        '<div class="b-ar">' + esc(b.ar || '') + '</div>' +
        '<div class="b-tools"><button class="abtn round" data-say="' + esc(b.pl) + '" data-icon="play" aria-label="استمع">' + icon('play') + '</button>' +
        '<button class="abtn round" data-say="' + esc(b.pl) + '" data-rate="0.55" data-icon="slow" aria-label="بسرعة بطيئة">' + icon('slow') + '</button></div></div>';
    }
    return '<div class="bubble you"><div class="b-who">إجابتك</div>' +
      '<div class="b-pl" dir="ltr">' + esc(b.pl) + '</div>' +
      '<div class="b-tr">' + esc(b.tr || '') + '</div>' +
      '<div class="b-ar">' + esc(b.ar || '') + '</div></div>';
  }

  function talkOptsHTML(opts, prefix) {
    return '<div class="talk-opts">' + opts.map((o, i) =>
      '<button class="talk-opt" data-talk-opt="' + i + '">' +
        '<span class="to-pl" dir="ltr">' + esc(o.pl) + '</span>' +
        '<span class="to-tr">' + esc(o.tr || '') + '</span>' +
        '<span class="to-ar">' + esc(o.ar || '') + '</span>' +
      '</button>').join('') + '</div>';
  }

  function talkFeedbackHTML() {
    const p = talkCur.pending;
    const step = talkCur.d.steps[talkCur.i];
    const ok = p.opt.ok;
    let nextLabel = 'التالي';
    let nextAct = 'next';
    if (!ok && p.phase === 'step' && step.simple) { nextLabel = 'سؤال أبسط'; nextAct = 'simple'; }
    const right = !ok ? (p.phase === 'simple' ? step.simple.opts : step.opts).filter((o) => o.ok)[0] : null;
    return '<div class="fb ' + (ok ? 'fb-ok' : 'fb-bad') + '">' +
      '<div class="fb-title">' + (ok ? icon('check') + ' إجابة صح' : icon('x') + ' مش الإجابة المناسبة') + '</div>' +
      '<p class="small" style="margin:6px 0 0">' + esc(p.opt.why || '') + '</p>' +
      (right ? '<p class="small" style="margin:8px 0 0">الإجابة الصح هنا: <b dir="ltr">' + esc(right.pl) + '</b> — ' + esc(right.ar || '') + '</p>' : '') +
      '<div class="flex" style="margin-top:12px"><button class="btn btn-primary btn-sm" data-talk-next="' + nextAct + '">' + nextLabel + ' ' + icon('arrow') + '</button></div>' +
    '</div>';
  }

  function talkSayHTML() {
    const d = talkCur.d;
    return '<div class="say-step"><h3 style="margin:0 0 6px">قول الجملة دي</h3>' +
      '<p class="small muted" style="margin:0 0 10px">اسمع، كرر، سجّل صوتك، وقارنه بالتسجيل. التسجيل بيتم على جهازك بس ومش بيتبعت لأي مكان.</p>' +
      '<div class="bubble them" style="max-width:100%"><div class="b-pl" dir="ltr">' + esc(d.say.pl) + '</div><div class="b-tr">' + esc(d.say.tr) + '</div><div class="b-ar">' + esc(d.say.ar) + '</div>' +
      '<div class="b-tools"><button class="abtn" data-say="' + esc(d.say.pl) + '" data-icon="play">' + icon('play') + '<span>استمع</span></button>' +
      '<button class="abtn" data-say="' + esc(d.say.pl) + '" data-rate="0.55" data-icon="slow">' + icon('slow') + '<span>بطيء</span></button>' +
      '<button class="btn btn-outline btn-sm" data-talk-rec>' + icon('mic') + 'سجّل صوتك</button>' +
      '<button class="btn btn-ghost btn-sm" data-talk-stop-rec hidden>إيقاف التسجيل</button></div>' +
      '<div class="rec-status" id="talkRecStatus"></div><div id="talkPlayback"></div></div>' +
      '<div class="flex" style="margin-top:14px"><button class="btn btn-primary" data-talk-finish>خلصت الحوار ' + icon('arrow') + '</button></div>' +
    '</div>';
  }

  function talkResultHTML() {
    const d = talkCur.d;
    const total = d.steps.length;
    const first = talkCur.first;
    const pct = Math.round((first / total) * 100);
    const g = gradeFor(pct, 60);
    const weak = talkCur.wrong.length > 0;
    return '<div class="result-card">' + ringHTML(pct) +
      '<div class="grade">' + esc(g.label) + '</div>' +
      '<p class="muted" style="margin:0 0 4px">' + first + ' إجابة صح من أول مرة، من ' + total + ' خطوة</p>' +
      '<div class="result-stats"><span class="pill ' + (pct >= 60 ? 'ok' : 'red') + '">' + (pct >= 60 ? 'أداء كويس' : 'محتاج تكرار') + '</span>' +
      '<span class="pill">' + total + ' خطوة</span><span class="pill">' + (total - first) + ' محتاجة مراجعة</span></div>' +
      (weak ? '<div class="advice" style="text-align:start;margin-top:14px"><h3 style="margin:0 0 6px">نقطة تحتاج تركيز: ' + esc(d.topic) + '</h3>' +
        '<p class="small" style="margin:0 0 10px">غلطت في كذا خطوة في الحوار ده. راجع الدرس ده، وبعدها أعد الحوار — هتلاقي الفرق.</p>' + talkLessonLink(d.topicKey) + '</div>' :
        '<p class="small muted" style="margin-top:10px">مفيش ولا غلطة. جرّب حوار تاني أو نفس الحوار بسرعة أكبر.</p>') +
      '<div class="flex" style="justify-content:center;margin-top:16px">' +
        '<button class="btn btn-outline" data-talk-restart>' + icon('repeat') + 'أعد الحوار</button>' +
        '<a class="btn btn-primary" href="#/talk">حوار تاني ' + icon('arrow') + '</a>' +
      '</div></div>';
  }

  function renderTalk() {
    if (!talkCur) return;
    const d = talkCur.d;
    const head = $('#talkHead');
    if (head) head.innerHTML = '<span>' + esc(d.title) + '</span><span class="pill red">الخطوة ' + Math.min(talkCur.i + 1, d.steps.length) + ' من ' + d.steps.length + '</span>';
    const log = $('#talkLog');
    if (log) { log.innerHTML = talkCur.log.map(talkBubble).join(''); log.scrollTop = log.scrollHeight; }
    const stage = $('#talkStage');
    if (!stage) return;
    if (talkCur.phase === 'done') stage.innerHTML = talkResultHTML();
    else if (talkCur.phase === 'say') stage.innerHTML = talkSayHTML();
    else if (talkCur.pending) stage.innerHTML = talkFeedbackHTML();
    else if (talkCur.phase === 'simple') stage.innerHTML = '<div class="ask-line">اختار ردك:</div>' + talkOptsHTML(d.steps[talkCur.i].simple.opts);
    else stage.innerHTML = '<div class="ask-line">اختار ردك:</div>' + talkOptsHTML(d.steps[talkCur.i].opts);
  }

  function talkStartStep() {
    const step = talkCur.d.steps[talkCur.i];
    talkCur.log.push({ who: 'them', who_label: step.who, pl: step.pl, tr: step.tr, ar: step.ar });
    talkCur.phase = 'step';
    talkCur.pending = null;
    renderTalk();
    setTimeout(() => { try { SP.speak(step.pl, {}); } catch (e) {} }, 300);
  }

  function talkStartSimple() {
    const step = talkCur.d.steps[talkCur.i];
    talkCur.log.push({ who: 'them', who_label: step.who, pl: step.simple.pl, tr: step.simple.tr, ar: step.simple.ar });
    talkCur.phase = 'simple';
    talkCur.pending = null;
    renderTalk();
    setTimeout(() => { try { SP.speak(step.simple.pl, {}); } catch (e) {} }, 300);
  }

  function talkAdvance() {
    talkCur.pending = null;
    talkCur.i++;
    if (talkCur.i >= talkCur.d.steps.length) {
      talkCur.phase = 'say';
      renderTalk();
      return;
    }
    talkStartStep();
  }

  function talkFinish() {
    const d = talkCur.d;
    S.talkResult(d.id, talkCur.first, d.steps.length, Array.from(new Set(talkCur.wrong)));
    S.addXP(talkCur.first * 4);
    talkCur.phase = 'done';
    renderTalk();
    const pct = Math.round((talkCur.first / d.steps.length) * 100);
    if (pct >= 80) cheer('talk'); else toast('خلصت الحوار — ' + pct + '٪ من أول مرة. أعد الحوار بعد المراجعة.');
    cheerStreak();
  }

  function talkRunView(id) {
    const d = talkById(id);
    if (!d) return notFound();
    talkCur = { d: d, i: 0, first: 0, wrong: [], phase: 'step', pending: null, log: [] };
    return '<section class="section"><div class="wrap talk-wrap">' +
      '<div class="crumbs"><a href="#/talk">مدرّب المحادثة</a> ' + icon('chev') + ' <span>' + esc(d.title) + '</span></div>' +
      '<h1>' + esc(d.title) + '</h1>' +
      '<p class="muted" style="max-width:70ch">' + esc(d.desc) + ' الحوار ' + d.steps.length + ' خطوات، وبعده خطوة تقول فيها جملة وتسجل صوتك.</p>' +
      '<div class="talk-card"><div class="talk-head" id="talkHead"></div><div class="talk-log" id="talkLog"></div><div id="talkStage"></div></div>' +
    '</div></section>';
  }

  function bindTalk() {
    if (!talkCur) return;
    talkStartStep();
    const stage = $('#talkStage');
    if (stage) {
      stage.addEventListener('click', async (e) => {
        const optBtn = e.target.closest('[data-talk-opt]');
        if (optBtn) {
          const i = parseInt(optBtn.getAttribute('data-talk-opt'), 10);
          const step = talkCur.d.steps[talkCur.i];
          const src = talkCur.phase === 'simple' ? step.simple.opts : step.opts;
          const opt = src[i];
          if (!opt) return;
          talkCur.log.push({ who: 'you', pl: opt.pl, tr: opt.tr, ar: opt.ar });
          if (opt.ok && talkCur.phase === 'step') talkCur.first++;
          if (!opt.ok && talkCur.phase === 'step') talkCur.wrong.push(talkCur.d.topicKey);
          talkCur.pending = { opt: opt, phase: talkCur.phase };
          renderTalk();
          return;
        }
        const next = e.target.closest('[data-talk-next]');
        if (next) {
          if (next.getAttribute('data-talk-next') === 'simple') talkStartSimple();
          else talkAdvance();
          return;
        }
        const restart = e.target.closest('[data-talk-restart]');
        if (restart) {
          talkCur = { d: talkCur.d, i: 0, first: 0, wrong: [], phase: 'step', pending: null, log: [] };
          talkStartStep();
          return;
        }
        const fin = e.target.closest('[data-talk-finish]');
        if (fin) { talkFinish(); return; }
        const recBtn = e.target.closest('[data-talk-rec]');
        const stopBtn = e.target.closest('[data-talk-stop-rec]');
        if (recBtn || stopBtn) {
          const status = $('#talkRecStatus');
          const play = $('#talkPlayback');
          const rec = $('[data-talk-rec]');
          const stop = $('[data-talk-stop-rec]');
          if (recBtn) {
            if (!navigator.mediaDevices || !window.MediaRecorder) {
              status.innerHTML = '<span style="color:var(--bad)">المتصفح لا يدعم التسجيل. جرّب Safari على الآيفون أو كروم على الأندرويد.</span>';
              return;
            }
            try {
              const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
              recChunks = [];
              recorder = new MediaRecorder(stream);
              recorder.ondataavailable = (ev) => { if (ev.data && ev.data.size) recChunks.push(ev.data); };
              recorder.onstop = () => {
                const blob = new Blob(recChunks, { type: recorder.mimeType || 'audio/webm' });
                if (recUrls[0]) URL.revokeObjectURL(recUrls[0]);
                recUrls[0] = URL.createObjectURL(blob);
                play.innerHTML = '<div class="small muted" style="margin-top:8px">تسجيلك:</div><audio controls src="' + recUrls[0] + '"></audio>' +
                  '<div class="small muted">اسمع التسجيل وبعدين اسمع النطق الأصلي تاني وقارن.</div>';
                status.innerHTML = '<span style="color:var(--ok)">تم التسجيل — استمع وقارن</span>';
                stream.getTracks().forEach((t) => t.stop());
              };
              recorder.start();
              status.innerHTML = '<span class="rec-dot"></span> جاري التسجيل… اضغط «إيقاف التسجيل» عند الانتهاء';
              if (rec) rec.hidden = true;
              if (stop) stop.hidden = false;
            } catch (err) {
              status.innerHTML = '<span style="color:var(--bad)">لم يُسمح باستخدام الميكروفون. افتح إعدادات المتصفح واسمح للموقع بالوصول للميكروفون.</span>';
            }
            return;
          }
          if (recorder && recorder.state !== 'inactive') recorder.stop();
          if (stop) stop.hidden = true;
          if (rec) rec.hidden = false;
        }
      });
    }
  }

  /* ---------------- exam ---------------- */
  function examView(levelId) {
    const lv = levelById(levelId);
    if (!lv || !lv.exam) return notFound();
    const ex = lv.exam;
    const res = S.state.exams[ex.id];
    return '<section class="section"><div class="wrap">' +
      '<span class="eyebrow">' + icon('medal') + 'امتحان المستوى</span>' +
      '<h1>' + esc(ex.title) + '</h1>' +
      '<p class="muted">' + esc(ex.desc) + '</p>' +
      '<div class="grid g4" style="margin:18px 0">' +
        metric('cards', ex.questions.length, 'سؤالًا') +
        metric('medal', ex.pass + '%', 'نسبة النجاح') +
        metric('chart', (res ? res.best + '%' : '—'), 'أفضل نتيجة لك') +
        metric('repeat', (res ? (res.last + '%') : '—'), 'آخر نتيجة') +
      '</div>' +
      '<div class="card"><h3 style="margin-top:0">قبل أن تبدأ</h3><ul class="small muted" style="margin-bottom:14px">' +
        '<li>الامتحان يغطي كل وحدات المستوى التمهيدي.</li><li>كل سؤال يظهر معه سبب الإجابة الصحيحة بعد الإجابة.</li>' +
        '<li>تحتاج ' + ex.pass + '% للنجاح. يمكنك إعادته كما تريد.</li><li>نتيجتك تُحفظ على جهازك.</li></ul>' +
        '<button class="btn btn-primary btn-lg" id="startExam">' + icon('play') + 'ابدأ الامتحان</button></div>' +
      '<div id="examHost" style="margin-top:22px"></div>' +
    '</div></section>';
  }

  function bindExam(levelId) {
    const lv = levelById(levelId);
    const btn = $('#startExam');
    if (!btn || !lv || !lv.exam) return;
    btn.addEventListener('click', () => {
      btn.disabled = true;
      btn.textContent = 'الامتحان جارٍ…';
      const ex = lv.exam;
      quizUI($('#examHost'), ex.questions, {
        label: 'امتحان ' + lv.code,
        mode: 'exam',
        pass: ex.pass,
        onFinish: (r) => {
          const saved = S.examResult(ex.id, r.correct, r.total, r.grade.label);
          S.addXP(r.correct * 2);
          if (r.pct >= ex.pass) { cheer('exam'); cheerStreak(); }
          else toast('نتيجتك: ' + r.pct + '% — تحتاج ' + ex.pass + '% للنجاح. راجع الأسئلة اللي تحت.');
        }
      });
      $('#examHost').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------------- about ---------------- */
  function aboutView() {
    return '<section class="section"><div class="wrap" style="max-width:820px">' +
      '<span class="eyebrow">' + icon('info') + 'عن الموقع</span>' +
      '<h1>POLSKI STEP BY STEP</h1>' +
      '<p class="muted">منصة تعليمية عربية لتعليم اللغة البولندية من المستوى التمهيدي A0 حتى المستوى المتقدم C1، وفق الإطار الأوروبي المرجعي للغات (CEFR).</p>' +
      '<div class="card" style="margin:18px 0"><h3 style="margin-top:0">مجاني بالكامل</h3><p class="muted" style="margin:0">لا اشتراكات، ولا مميزات مدفوعة، ولا دروس مخفية خلف جدار دفع. الموقع مجاني من أول درس إلى آخر مستوى.</p></div>' +
      '<div class="card" style="margin:18px 0"><h3 style="margin-top:0">عن النطق والكتابة العربية</h3><p class="muted">الكتابة العربية بجانب كل كلمة وجملة <b>تقريبية</b>، لأن البولندية فيها أصوات لا مقابل لها في العربية مثل <span class="pl">cz, sz, ż, y, ą, ę</span>. المرجع الصحيح هو الصوت: اضغط زر الاستماع. النطق يعمل بمحرك النطق البولندي الموجود في جهازك (speech synthesis)، وهو مجاني ولا يحتاج إنترنت بعد التحميل.</p></div>' +
      '<div class="card" style="margin:18px 0"><h3 style="margin-top:0">الصوت</h3><p class="muted">كل كلمة وجملة في الموقع لها ملف صوتي بولندي مُولّد مسبقًا ويعمل على أي جهاز دون الحاجة إلى صوت مثبّت. الصوت من مصدرين: تسجيلات لمتحدثين بولنديين أصليين من <b>Wikimedia Commons</b> (رخصة CC BY-SA، مع نسبة كل ملف إلى صاحبه في ملف audio-credits.csv في المستودع)، والباقي مُولّد بمحرك <b>Piper</b> (رخصة MIT) بصوت <b>pl_PL mc_speech (medium)</b> ومجموعة بيانات مرخّصة <b>CC0</b>. الملفات مضغوطة بصيغة MP3 وتُحمَّل عند الضغط فقط، وتُخزَّن على جهازك بعد أول تشغيل فتعمل بدون إنترنت. الملفات مضمّنة في الموقع وتُخزَّن على جهازك بعد أول تشغيل، فتعمل بدون إنترنت.</p></div>' +
      '<div class="card" style="margin:18px 0"><h3 style="margin-top:0">بياناتك</h3><p class="muted" style="margin:0">لا حساب ولا تسجيل ولا خادم. تقدمك، ونتائجك، وكلماتك المفضلة تُحفظ في متصفح جهازك فقط. لا نجمع أي بيانات ولا نرسلها إلى أي جهة.</p></div>' +
      '<div class="card" style="margin:18px 0"><h3 style="margin-top:0">المنهج</h3><p class="muted" style="margin:0 0 10px">كل مستوى مقسّم إلى وحدات، وكل وحدة إلى دروس. الدرس يحتوي شرحًا بالعربية، وأمثلة بولندية مترجمة، ونطقًا صوتيًا، وتدريبًا، واختبارًا يُصحّح نفسه.</p><ul class="small muted" style="margin:0">' +
        (window.PSS.roadmap || []).map((r) => '<li><b>' + esc(r.code) + '</b> — ' + esc(r.title) + ': ' + (r.status === 'ready' ? 'متاح الآن' : 'قيد الإعداد') + '</li>').join('') + '</ul></div>' +
      '<div class="card" style="margin:18px 0;text-align:center"><p style="margin:0;font-size:1.05rem;font-weight:800;color:var(--red)">إعداد: فرحة مؤمن شعبان</p></div>' +
    '</div></section>';
  }

  /* ---------------- router ---------------- */
  let afterRender = null;

  function router() {
    const raw = (location.hash || '').replace(/^#/, '') || '/';
    const qi = raw.indexOf('?');
    const path = qi >= 0 ? raw.slice(0, qi) : raw;
    const params = new URLSearchParams(qi >= 0 ? raw.slice(qi + 1) : '');
    const parts = path.split('/').filter(Boolean);
    const seg = parts[0] || '';
    afterRender = null;
    let html = '';

    if (!seg) { html = homeView(); }
    else if (seg === 'levels') html = levelsView();
    else if (seg === 'level') html = levelView(parts[1]);
    else if (seg === 'lesson') { html = lessonView(parts[1]); afterRender = startLessonQuiz; }
    else if (seg === 'dictionary') { html = dictionaryView(params); afterRender = bindDictionary; }
    else if (seg === 'talk') { html = parts[1] ? talkRunView(parts[1]) : talkView(); if (parts[1]) afterRender = bindTalk; }
    else if (seg === 'practice') { html = practiceView(); afterRender = bindPractice; }
    else if (seg === 'review') { html = reviewView(); afterRender = bindReview; }
    else if (seg === 'shadowing') { html = shadowingView(params); afterRender = bindShadowing; }
    else if (seg === 'exam') { html = examView(parts[1]); afterRender = function () { bindExam(parts[1]); }; }
    else if (seg === 'plan') html = planView();
    else if (seg === 'about') html = aboutView();
    else html = notFound();

    view.innerHTML = html;
    markActive('#' + path);
    window.scrollTo(0, 0);
    try { if (afterRender) afterRender(); } catch (e) { console.error(e); }
    if (!isStandalone()) showInstallButtons(deferredPrompt ? true : isIOS);
    if (SP && SP.refresh) SP.refresh();
  }

  /* ---------------- global bindings ---------------- */
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-name-save]')) { e.preventDefault(); saveName(); return; }
    if (e.target.closest('[data-name-skip]')) { e.preventDefault(); closeSheet(); return; }
    if (e.target.closest('[data-name-edit]')) { e.preventDefault(); nameSheet(false); return; }
    const g = e.target.closest('[data-g]');
    if (g && $('#sheet') && !$('#sheet').hidden) {
      e.preventDefault();
      nameGender = g.getAttribute('data-g') || '';
      $$('#sheet .chip').forEach((c) => c.classList.toggle('on', c === g));
      return;
    }
    if (e.target.closest('#offlineStart') || e.target.closest('#offlineRedo')) { e.preventDefault(); startOfflineDownload(); return; }
    const inst = e.target.closest('[data-install]');
    if (inst) { e.preventDefault(); installSheet(); return; }
    const fav = e.target.closest('[data-fav]');
    if (fav) {
      e.preventDefault();
      const id = fav.getAttribute('data-fav');
      const on = S.toggleFav(id);
      fav.classList.toggle('on', on);
      fav.setAttribute('aria-pressed', on ? 'true' : 'false');
      fav.innerHTML = icon(on ? 'star' : 'star-o');
      toast(on ? 'أضيفت إلى المفضلة' : 'أُزيلت من المفضلة');
      const cnt = $('#dictCount');
      if (cnt && dictState.fav) renderDict();
      return;
    }
  });

  function boot() {
    renderNav();
    applyTheme();
    const y = $('#year');
    if (y) y.textContent = new Date().getFullYear();

    const themeBtn = $('#themeBtn');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    const installTop = $('#installBtnTop');
    if (installTop) installTop.addEventListener('click', installSheet);
    const navToggle = $('#navToggle');
    const nav = $('#mainnav');
    if (navToggle && nav) {
      navToggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.addEventListener('click', (e) => { if (e.target.closest('a')) { nav.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); } });
    }

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (S.state.theme === 'auto') applyTheme(); });

    window.addEventListener('hashchange', router);
    router();
    S.touchDay();
    if (!S.state.profile || !S.state.profile.onboarded) setTimeout(() => nameSheet(true), 500);

    if (!isStandalone() && (isIOS || deferredPrompt)) showInstallButtons(true);

    if (SP && SP.preload) SP.preload();

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
