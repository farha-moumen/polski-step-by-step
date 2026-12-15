import json, os, subprocess, wave
from piper import PiperVoice

ROOT = os.path.expanduser('~/pss')
AUD = os.path.join(ROOT, 'audio')

def fnv1a(s):
    h = 0x811c9dc5
    for b in s.encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return format(h, '08x')

man = json.load(open(os.path.join(AUD, 'manifest.json'), encoding='utf-8'))
man.pop('build', None)
old = len(man)
missing = json.load(open('/tmp/talk_missing.json', encoding='utf-8'))
print('missing', len(missing), flush=True)

voice = PiperVoice.load(os.path.expanduser('~/piper/pl.onnx'), config_path=os.path.expanduser('~/piper/pl.onnx.json'))
os.makedirs('/tmp/wav2', exist_ok=True)
durs = []
for i, t in enumerate(missing):
    key = fnv1a(t)
    wav = '/tmp/wav2/%s.wav' % key
    try:
        with wave.open(wav, 'wb') as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(voice.config.sample_rate)
            voice.synthesize_wav(t, wf)
    except Exception as e:
        print('SYNTH FAIL', t, e, flush=True)
        continue
    mp3 = os.path.join(AUD, key + '.mp3')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-ac', '1', '-ar', '22050', '-b:a', '48k', mp3], check=True)
    with wave.open(wav) as wf:
        dur = wf.getnframes() / wf.getframerate()
    durs.append((t, round(dur, 2)))
    man[key] = 'audio/' + key + '.mp3'
    print(i, t, round(dur, 2), flush=True)

man['build'] = '2026-12-15b'
json.dump(man, open(os.path.join(AUD, 'manifest.json'), 'w', encoding='utf-8'), ensure_ascii=False)
short = [x for x in durs if x[1] < 0.3]
print('generated', len(durs), 'short', len(short), short[:8])
print('seconds added', round(sum(x[1] for x in durs), 1))
print('manifest clips now', len(man) - 1, 'was', old)
