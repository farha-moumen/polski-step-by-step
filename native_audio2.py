import json, urllib.request, urllib.parse, subprocess, os, time, csv, sys

UA = {'User-Agent': 'PSS-course-audio/1.0 (educational Polish course; contact: site owner)'}
API = 'https://commons.wikimedia.org/w/api.php'
LIMIT = int(sys.argv[1]) if len(sys.argv) > 1 else 30


def get(url, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            return json.load(urllib.request.urlopen(req, timeout=40))
        except Exception as e:
            if '429' in str(e):
                time.sleep(8 + i * 8)
                continue
            raise
    return {}


def fnv1a(s):
    h = 0x811c9dc5
    for b in s.encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return format(h, '08x')


hits = json.load(open('/tmp/audiofiles.json', encoding='utf-8'))
done = json.load(open('/tmp/native_done.json', encoding='utf-8')) if os.path.exists('/tmp/native_done.json') else {'done': [], 'credits': []}
doneset = set(done['done'])
todo = [w for w in hits if w not in doneset][:LIMIT]
if not todo:
    print('nothing left'); sys.exit(0)

titles = ['File:' + hits[w][0] for w in todo]
info = {}
for i in range(0, len(titles), 40):
    q = {'action': 'query', 'prop': 'imageinfo', 'iiprop': 'url|extmetadata',
         'format': 'json', 'formatversion': '2', 'titles': '|'.join(titles[i:i + 40])}
    d = get(API + '?' + urllib.parse.urlencode(q))
    for p in d.get('query', {}).get('pages', []):
        ii = (p.get('imageinfo') or [{}])[0]
        em = ii.get('extmetadata', {})
        info[p['title']] = {
            'url': ii.get('url', ''),
            'license': (em.get('LicenseShortName', {}) or {}).get('value', ''),
            'artist': __import__('re').sub('<[^>]+>', '', (em.get('Artist', {}) or {}).get('value', ''))[:80],
            'page': 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(p['title'].replace(' ', '_')),
        }
    time.sleep(1)

ok = 0
blocked = 0
for w in todo:
    meta = info.get('File:' + hits[w][0])
    if not meta or not meta['url']:
        continue
    ext = os.path.splitext(meta['url'])[1].lower() or '.ogg'
    raw = '/tmp/dl/' + fnv1a(w) + ext
    got = False
    for attempt in range(2):
        try:
            req = urllib.request.Request(meta['url'], headers=UA)
            with urllib.request.urlopen(req, timeout=40) as r, open(raw, 'wb') as f:
                f.write(r.read())
            got = True
            break
        except Exception as e:
            if '429' in str(e):
                blocked += 1
                time.sleep(12)
            else:
                break
    if not got:
        continue
    out = os.path.expanduser('~/pss/audio/%s.mp3' % fnv1a(w))
    p = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-ac', '1', '-ar', '22050',
                        '-b:a', '48k', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', out], capture_output=True)
    if p.returncode != 0 or not os.path.exists(out) or os.path.getsize(out) < 800:
        continue
    ok += 1
    done['done'].append(w)
    done['credits'].append([w, hits[w][0], meta['license'], meta['artist'], meta['page']])
    time.sleep(2.0)

json.dump(done, open('/tmp/native_done.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('installed now:', ok, '| total native:', len(done['done']), '| 429s:', blocked, '| remaining:', len(hits) - len(done['done']))
