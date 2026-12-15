import json, urllib.request, urllib.parse, re, html, time

UA = {'User-Agent': 'PSS-content-audit/1.0'}
VERBS = ['być', 'mieć', 'iść', 'jeść', 'pić', 'mówić', 'robić', 'lubić', 'znać', 'czytać', 'pisać', 'pracować']
PERSONS = ['ja', 'ty', 'on', 'ona', 'ono', 'my', 'wy', 'oni', 'one']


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


out = {}
for v in VERBS:
    try:
        h = parse_html(v)
    except Exception as e:
        print('ERR', v, e)
        time.sleep(3)
        continue
    rows = re.findall(r'<tr>(.*?)</tr>', h, re.S)
    got = []
    for tr in rows:
        cells = [strip(c) for c in re.findall(r'<t[dh][^>]*>(.*?)</t[dh]>', tr, re.S)]
        if len(cells) >= 2 and cells[0].lower() in PERSONS:
            got.append(cells[0] + '=' + cells[1])
    out[v] = got[:9]
    print(v, '->', ', '.join(got[:9]))
    time.sleep(2)
json.dump(out, open('/tmp/verbs.json', 'w', encoding='utf-8'), ensure_ascii=False)
