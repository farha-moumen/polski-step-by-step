import json, urllib.request, urllib.parse, re, html

UA = {'User-Agent': 'PSS-content-audit/1.0'}


def parse_html(title):
    q = {'action': 'parse', 'page': title, 'prop': 'text', 'format': 'json',
         'formatversion': '2', 'redirects': '1'}
    url = 'https://pl.wiktionary.org/w/api.php?' + urllib.parse.urlencode(q)
    req = urllib.request.Request(url, headers=UA)
    d = json.load(urllib.request.urlopen(req, timeout=40))
    return d.get('parse', {}).get('text', '') if 'parse' in d else ''


def strip(s):
    s = re.sub(r'<[^>]+>', ' ', s)
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()


words = [l.split('\t') for l in open('/tmp/words.tsv', encoding='utf-8').read().splitlines()]
nouns = [w for w in words if w[2] == 'اسم']
print('nouns:', len(nouns))
rows = []
for w in nouns:
    h = parse_html(w[0])
    if not h:
        rows.append((w[0], 'NO-PAGE', w[4]))
        continue
    trs = re.findall(r'<tr>(.*?)</tr>', h, re.S)
    plural = ''
    for tr in trs:
        t = strip(tr)
        if t.lower().startswith('mianownik'):
            cells = [strip(c) for c in re.findall(r'<t[dh][^>]*>(.*?)</t[dh]>', tr, re.S)]
            if len(cells) >= 3:
                plural = cells[2]
            break
    rows.append((w[0], plural, w[4]))

diff = 0
for r in rows:
    claim = r[2].split(' / ')[0].strip() if r[2] else ''
    if not claim:
        continue
    if claim.lower() != (r[1] or '').lower():
        diff += 1
        print('DIFF |', r[0], '| wiki:', r[1], '| claim:', r[2])
print('nouns checked:', len(rows), 'plural mismatches:', diff)
json.dump(rows, open('/tmp/nouns.json', 'w', encoding='utf-8'))
