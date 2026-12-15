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
    if (currentAudio) { try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (e) {} currentAudio = null; }
    if (currentBtn) { setBtn(currentBtn, false); currentBtn = null; }
    if (loopBtn) { setBtn(loopBtn, false); loopBtn = null; }
    if (synth) { try { synth.cancel(); } catch (e) {} }
    document.querySelectorAll('.abtn.playing').forEach((b) => setBtn(b, false));
  }

  /**
   * speak(text, opts)
   * opts: { rate, btn, loop, onend, onstart, onerror }
   */
  /* ---------- pre-generated Polish clips (Piper, pl_PL) ---------- */
  let clipManifest = null;
  let clipLoading = false;
  let currentAudio = null;

  function fnv1a(str) {
    let h = 0x811c9dc5;
    const bytes = new TextEncoder().encode(str);
    for (let i = 0; i < bytes.length; i++) {
      h ^= bytes[i];
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return ('0000000' + h.toString(16)).slice(-8);
  }

  function loadManifest(cb) {
    if (clipManifest) { cb(clipManifest); return; }
    if (clipLoading) { setTimeout(() => loadManifest(cb), 200); return; }
    clipLoading = true;
    fetch('./audio/manifest.json').then((r) => r.json()).then((m) => {
      clipManifest = m; clipLoading = false; cb(m);
    }).catch(() => { clipManifest = {}; clipLoading = false; cb(clipManifest); });
  }

  function playClip(text, opts) {
    opts = opts || {};
    const btn = opts.btn || null;
    let handled = false;
    loadManifest((m) => {
      const key = fnv1a(String(text).trim());
      const file = m[key];
      if (!file) { if (opts.onmissing) opts.onmissing(); return; }
      handled = true;
      stop();
      if (currentAudio) { try { currentAudio.pause(); } catch (e) {} }
      const a = new Audio(file + '?v=' + (m.build || '1'));
      currentAudio = a;
      a.playbackRate = Math.max(0.5, Math.min(1.2, opts.rate || 1));
      setBtn(btn, true);
      a.onended = () => {
        if (opts.loop) { setTimeout(() => playClip(text, opts), 900); return; }
        setBtn(btn, false);
        if (opts.onend) opts.onend();
      };
      a.onerror = () => { setBtn(btn, false); if (opts.onmissing) opts.onmissing(); };
      a.play().catch(() => { setBtn(btn, false); if (opts.onmissing) opts.onmissing(); });
    });
    return handled;
  }

  function speak(text, opts) {
    opts = opts || {};
    if (!text) return false;
    // The clip list is tiny and cached; wait for it before deciding anything,
    // so a word is never spoken twice (clip + device voice) on the first press.
    if (!clipManifest) {
      loadManifest(function () { speak(text, opts); });
      if (opts.btn) setBtn(opts.btn, true);
      return true;
    }
    // Prefer a pre-generated Polish clip when one exists for this exact text.
    const usedClip = playClip(text, {
      btn: opts.btn, rate: opts.rate, loop: opts.loop,
      onend: opts.onend, onstart: opts.onstart
    });
    if (usedClip) return true;
    if (!synth) { if (opts.btn) setBtn(opts.btn, false); if (opts.onerror) opts.onerror(new Error('no-synth')); return false; }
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
    status: status, warnOnce: warnOnce, preload: function () { loadManifest(function () {}); },
    supported: !!synth,
    hasPolish, voiceName, speak, stop, toggle, refresh,
    voices: () => voices
  };
})();
