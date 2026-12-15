import re

# ---------------- app.js: offline download feature ----------------
p = 'assets/app.js'
s = open(p, encoding='utf-8').read()

anchor = "  /* ---------------- progress widgets ---------------- */"
block = '''  /* ---------------- offline download ---------------- */
  const OFFLINE_CACHE = 'pss-offline-v1';
  const OFFLINE_KEY = 'pss_offline_state';
  const CORE_FILES = ['./', './index.html', './manifest.webmanifest', './assets/styles.css',
    './assets/store.js', './assets/audio.js', './assets/app.js', './assets/data/a0.js',
    './assets/data/levels.js', './audio/manifest.json', './icons/icon-192.png', './icons/icon-512.png'];

  function offlineState() {
    try { return JSON.parse(localStorage.getItem(OFFLINE_KEY) || 'null'); } catch (e) { return null; }
  }

  async function offlineSizeMB() {
    const st = offlineState();
    if (st && st.bytes) return (st.bytes / 1048576).toFixed(1);
    return '4';
  }

  function offlineCardHTML() {
    const st = offlineState();
    if (st && st.done) {
      return '<div class="card" id="offlineCard"><div class="flex" style="justify-content:space-between"><div>' +
        '<h3 style="margin:0 0 4px">الموقع محفوظ على جهازك ✓</h3>' +
        '<p class="muted small" style="margin:0">نُزّل ' + st.count + ' ملفًا (' + (st.bytes / 1048576).toFixed(1) + ' ميجابايت) — كل الدروس والقاموس والتمارين والامتحان وكل المقاطع الصوتية تعمل الآن بدون إنترنت.</p>' +
        '</div><button class="btn btn-outline btn-sm" id="offlineRedo">تحديث النسخة المحفوظة</button></div></div>';
    }
    return '<div class="card" id="offlineCard"><h3 style="margin:0 0 4px">استخدم الموقع بدون إنترنت</h3>' +
      '<p class="muted small" style="margin:0 0 12px">نزّل الموقع كامل مرة واحدة: كل الدروس والقاموس والتمارين والامتحان وكل المقاطع الصوتية. الحجم حوالي ' + '4' + ' ميجابايت، وبعدها كل شيء يعمل بدون شبكة.</p>' +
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

'''
assert anchor in s
s = s.replace(anchor, block + anchor, 1)

# insert the card into the home page above the levels section
old_home = "    '<section class=\"section\" style=\"background:var(--bg-alt)\"><div class=\"wrap\">' +"
new_home = "    '<section class=\"section\"><div class=\"wrap\">' + offlineCardHTML() + '</div></section>' +\n\n" + old_home
assert old_home in s
s = s.replace(old_home, new_home, 1)

# delegated handlers
old_del = "    const inst = e.target.closest('[data-install]');"
new_del = """    if (e.target.closest('#offlineStart') || e.target.closest('#offlineRedo')) { e.preventDefault(); startOfflineDownload(); return; }
    const inst = e.target.closest('[data-install]');"""
assert old_del in s
s = s.replace(old_del, new_del, 1)

open(p, 'w', encoding='utf-8').write(s)
print('app.js: offline download added')
