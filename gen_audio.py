import json, os, subprocess, sys, wave

# --- collect texts ---
d = json.load(open('/tmp/data.json', encoding='utf-8'))
texts = set()
for w in d['words']:
    texts.add(w['pl'])
    if w.get('ex'):
        texts.add(w['ex'])
for r in d['rows']:
    if r['kind'] == 'sentence':
        texts.add(r['pl'])
texts = sorted(t.strip() for t in texts if t and t.strip())
print('texts:', len(texts))

def fnv1a(s):
    h = 0x811c9dc5
    for b in s.encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return format(h, '08x')

outdir = os.path.expanduser('~/pss/audio')
os.makedirs(outdir, exist_ok=True)
os.makedirs('/tmp/wav', exist_ok=True)

from piper import PiperVoice
voice = PiperVoice.load(os.path.expanduser('~/piper/pl.onnx'), config_path=os.path.expanduser('~/piper/pl.onnx.json'))
print('voice loaded')

manifest = {}
durs = []
for i, t in enumerate(texts):
    key = fnv1a(t)
    wav = '/tmp/wav/%s.wav' % key
    try:
        with wave.open(wav, 'wb') as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(voice.config.sample_rate)
            voice.synthesize_wav(t, wf)
    except Exception as e:
        print('SYNTH FAIL', t, e)
        continue
    mp3 = os.path.join(outdir, key + '.mp3')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-ac', '1', '-ar', '22050', '-b:a', '48k', mp3], check=True)
    with wave.open(wav) as wf:
        dur = wf.getnframes() / wf.getframerate()
    durs.append((t, round(dur, 2)))
    manifest[key] = 'audio/' + key + '.mp3'
    if i % 25 == 0:
        print('...', i, t, round(dur, 2), flush=True)

json.dump(manifest, open(os.path.join(outdir, 'manifest.json'), 'w', encoding='utf-8'), ensure_ascii=False)
json.dump(durs, open('/tmp/durs.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('clips:', len(manifest))
short = [x for x in durs if x[1] < 0.25]
print('suspiciously short (<0.25s):', len(short), short[:10])
print('total audio seconds:', round(sum(x[1] for x in durs), 1))
