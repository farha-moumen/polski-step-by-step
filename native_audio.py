import json, urllib.request, urllib.parse, re, subprocess, os, time, csv

UA = {'User-Agent': 'PSS-content-audit/1.0 (educational Polish course)'}
API = 'https://commons.wikimedia.org/w/api.php'


def get(url, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            return json.load(urllib.request.urlopen(req, timeout=40))
        except Exception as e:
            if '429' in str(e):
                time.sleep(5 + i * 5)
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
titles = []
for w, files in hits.items():
    titles.append('File:' + files[0])
titles = list(dict.fromkeys(titles))

info = {}
for i in range(0, len(titles), 40):
    q = {'action': 'query', 'prop': 'imageinfo', 'iiprop': 'url|extmetadata|size',
         'format': 'json', 'formatversion': '2', 'titles': '|'.join(titles[i:i + 40])}
    d = get(API + '?' + urllib.parse.urlencode(q))
    for p in d.get('query', {}).get('pages', []):
        ii = (p.get('imageinfo') or [{}])[0]
        em = ii.get('extmetadata', {})
        info[p['title']] = {
            'url': ii.get('url', ''),
            'license': (em.get('LicenseShortName', {}) or {}).get('value', ''),
            'artist': re.sub('<[^>]+>', '', (em.get('Artist', {}) or {}).get('value', ''))[:80],
            'page': 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(p['title'].replace(' ', '_')),
        }
    time.sleep(1.5)

print('files resolved:', len(info))
os.makedirs('/tmp/dl', exist_ok=True)
credits = []
ok = 0
for w, files in hits.items():
    t = 'File:' + files[0]
    meta = info.get(t) or info.get(t.replace('_', ' '))
    if not meta or not meta['url']:
        continue
    ext = os.path.splitext(meta['url'])[1].lower() or '.ogg'
    raw = '/tmp/dl/' + fnv1a(w) + ext
    try:
        req = urllib.request.Request(meta['url'], headers=UA)
        with urllib.request.urlopen(req, timeout=40) as r, open(raw, 'wb') as f:
            f.write(r.read())
    except Exception as e:
        print('DL FAIL', w, e)
        continue
    out = os.path.expanduser('~/pss/audio/%s.mp3' % fnv1a(w))
    p = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw,
                        '-ac', '1', '-ar', '22050', '-b:a', '48k',
                        '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', out],
                       capture_output=True)
    if p.returncode != 0 or not os.path.exists(out) or os.path.getsize(out) < 800:
        print('CONVERT FAIL', w, p.stderr[:100])
        continue
    ok += 1
    credits.append([w, files[0], meta['license'], meta['artist'], meta['page']])
    time.sleep(0.15)

print('native clips installed:', ok, 'of', len(hits))
with open('docs/audio-credits.csv', 'w', encoding='utf-8-sig', newline='') as f:
    wr = csv.writer(f)
    wr.writerow(['الكلمة', 'ملف ويكيميديا كومنز', 'الرخصة', 'المتحدث/المصدر', 'صفحة الملف'])
    wr.writerows(credits)
json.dump(credits, open('/tmp/credits.json', 'w', encoding='utf-8'), ensure_ascii=False)
