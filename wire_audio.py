import json, re

p = 'assets/audio.js'
s = open(p, encoding='utf-8').read()

# 1) add local-clip lookup before speech synthesis
anchor = "  function speak(text, opts) {"
addition = '''  /* ---------- pre-generated Polish clips (Piper, pl_PL) ---------- */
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
      const a = new Audio(file);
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

'''
assert anchor in s
s = s.replace(anchor, addition + anchor, 1)

# 2) speak() tries the clip first, then falls back to device speech
old_head = """  function speak(text, opts) {
    opts = opts || {};
    if (!synth || !text) { if (opts.onerror) opts.onerror(new Error('no-synth')); return false; }"""
new_head = """  function speak(text, opts) {
    opts = opts || {};
    if (!text) return false;
    // Prefer a pre-generated Polish clip when one exists for this exact text.
    const usedClip = playClip(text, {
      btn: opts.btn, rate: opts.rate, loop: opts.loop,
      onend: opts.onend, onstart: opts.onstart
    });
    if (usedClip) return true;
    if (!synth) { if (opts.onerror) opts.onerror(new Error('no-synth')); return false; }"""
assert old_head in s
s = s.replace(old_head, new_head)

# 3) stop() must also stop any clip audio
s = s.replace("""  function stop() {
    clearTimer();""", """  function stop() {
    clearTimer();
    if (currentAudio) { try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (e) {} currentAudio = null; }""")

open(p, 'w', encoding='utf-8').write(s)
print('audio.js wired')
