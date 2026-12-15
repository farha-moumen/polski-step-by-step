/* POLSKI STEP BY STEP — Polish speech (browser speech synthesis, no server, free) */
(function () {
  const synth = window.speechSynthesis || null;
  let voices = [];
  let plVoice = null;
  let currentBtn = null;
  let loopBtn = null;
  let loopTimer = null;
  let unlocked = false;

  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function score(v) {
    const l = (v.lang || '').toLowerCase().replace('_', '-');
    let s = 0;
    if (l === 'pl-pl') s = 100;
    else if (l.startsWith('pl')) s = 80;
    else if (l.startsWith('cs') || l.startsWith('sk') || l.startsWith('hr') || l.startsWith('sl')) s = 20; // closest Slavic fallback
    if (v.localService) s += 5;
    return s;
  }

  function refresh() {
    if (!synth) return;
    try { voices = synth.getVoices() || []; } catch (e) { voices = []; }
    if (!voices.length) { plVoice = null; return; }
    let best = null, bestScore = 0;
    voices.forEach((v) => { const s = score(v); if (s > bestScore) { bestScore = s; best = v; } });
    plVoice = bestScore >= 20 ? best : null;
  }

  if (synth) {
    refresh();
    if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', refresh);
    else synth.onvoiceschanged = refresh;
    // some browsers only populate after a tick
    setTimeout(refresh, 400);
    setTimeout(refresh, 1600);
  }

  function hasPolish() { return !!(plVoice && /^pl/i.test(plVoice.lang || '')); }
  function voiceName() { return plVoice ? plVoice.name + ' (' + plVoice.lang + ')' : ''; }

  /* iOS/Safari only allow speech that starts inside a user gesture. Warm the engine up once. */
  function unlock() {
    if (unlocked || !synth) return;
    unlocked = true;
    try {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0; u.rate = 1; u.lang = 'pl-PL';
      synth.speak(u);
    } catch (e) {}
  }
  ['touchstart', 'mousedown', 'keydown'].forEach((ev) => {
    document.addEventListener(ev, unlock, { once: true, passive: true });
  });

  function setBtn(btn, on) {
    if (!btn) return;
    if (on) btn.classList.add('playing'); else btn.classList.remove('playing');
    const use = btn.querySelector('use');
    if (use) {
      const want = on ? '#i-stop' : (btn.dataset.icon ? '#i-' + btn.dataset.icon : '#i-play');
      use.setAttribute('href', want);
    }
  }

  function clearTimer() { if (loopTimer) { clearTimeout(loopTimer); loopTimer = null; } }

  function stop() {
    clearTimer();
    if (currentBtn) { setBtn(currentBtn, false); currentBtn = null; }
    if (loopBtn) { setBtn(loopBtn, false); loopBtn = null; }
    if (synth) { try { synth.cancel(); } catch (e) {} }
    document.querySelectorAll('.abtn.playing').forEach((b) => setBtn(b, false));
  }

  /**
   * speak(text, opts)
   * opts: { rate, btn, loop, onend, onstart, onerror }
   */
  function speak(text, opts) {
    opts = opts || {};
    if (!synth || !text) { if (opts.onerror) opts.onerror(new Error('no-synth')); return false; }
    refresh();
    warnOnce();
    stop();
    const rate = Math.max(0.5, Math.min(1.2, opts.rate || 1));
    const u = new SpeechSynthesisUtterance(String(text));
    u.lang = 'pl-PL';
    u.rate = rate;
    u.pitch = 1;
    u.volume = 1;
    if (plVoice) u.voice = plVoice;
    const btn = opts.btn || null;
    currentBtn = btn;
    setBtn(btn, true);
    u.onstart = () => { if (opts.onstart) opts.onstart(); };
    u.onend = () => {
      if (currentBtn === btn) { setBtn(btn, false); currentBtn = null; }
      if (opts.loop && btn) {
        loopBtn = btn;
        loopTimer = setTimeout(() => { loopBtn = null; speak(text, opts); }, 900);
        return;
      }
      if (opts.onend) opts.onend();
    };
    u.onerror = (e) => {
      if (currentBtn === btn) { setBtn(btn, false); currentBtn = null; }
      if (opts.onerror) opts.onerror(e);
    };
    // Chrome occasionally drops a queued utterance right after cancel(); a small delay avoids it.
    try { synth.cancel(); } catch (e) {}
    setTimeout(() => { try { synth.speak(u); } catch (e) { if (opts.onerror) opts.onerror(e); } }, isIOS ? 90 : 30);
    return true;
  }

  function toggle(text, btn, rate) {
    if (btn && btn.classList.contains('playing')) { stop(); return; }
    speak(text, { btn: btn, rate: rate || 1 });
  }

  /* Delegated handler: any element with data-say plays it. data-rate, data-loop supported. */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-say]');
    if (!el) return;
    e.preventDefault();
    const text = el.getAttribute('data-say');
    const rate = parseFloat(el.getAttribute('data-rate') || '1');
    const loop = el.getAttribute('data-loop') === '1';
    if (el.classList.contains('playing') && !loop) { stop(); return; }
    if (loop && el.classList.contains('playing')) { stop(); return; }
    speak(text, { btn: el, rate: rate, loop: loop });
  });

  let warned = false;
  function status() {
    if (!synth) return { ok: false, reason: 'unsupported' };
    refresh();
    if (!plVoice) return { ok: false, reason: 'no-voice' };
    if (!/^pl/i.test(plVoice.lang || '')) return { ok: false, reason: 'fallback', lang: plVoice.lang, name: plVoice.name };
    return { ok: true, lang: plVoice.lang, name: plVoice.name };
  }
  function warnOnce() {
    if (warned) return;
    const st = status();
    if (st.ok) return;
    warned = true;
    const el = document.getElementById('toast');
    if (el) {
      el.innerHTML = '<div>جهازك لا يحتوي على صوت بولندي مثبّت، فالنطق قد يكون غير دقيق. راجع التنبيه أعلى الصفحة لطريقة تثبيته.</div>';
      el.classList.add('show');
      setTimeout(() => el.classList.remove('show'), 6000);
    }
  }

  window.PSS = window.PSS || {};
  window.PSS.speech = {
    status: status, warnOnce: warnOnce,
    supported: !!synth,
    hasPolish, voiceName, speak, stop, toggle, refresh,
    voices: () => voices
  };
})();
