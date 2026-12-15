import json, urllib.request, urllib.parse, re, html, time, sys

UA = {'User-Agent': 'PSS-content-audit/1.0'}
API = 'https://pl.wiktionary.org/w/api.php'


def get(url, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            return json.load(urllib.request.urlopen(req, timeout=40))
        except Exception as e:
            if '429' in str(e):
                time.sleep(6 + i * 6)
                continue
            raise
    return {}


def parse_html(title):
    q = {'action': 'parse', 'page': title, 'prop': 'text', 'format': 'json',
         'formatversion': '2', 'redirects': '1'}
    d = get(API + '?' + urllib.parse.urlencode(q))
    return d.get('parse', {}).get('text', '') if 'parse' in d else ''


def cells(h):
    out = []
    for c in re.findall(r'<t[dh][^>]*>(.*?)</t[dh]>', h, re.S):
        t = re.sub(r'<[^>]+>', ' ', c)
        t = re.sub(r'\s+', ' ', html.unescape(t)).strip()
        if t:
            out.append(t)
    return out


words = [l.split('\t') for l in open('/tmp/words.tsv', encoding='utf-8').read().splitlines()]
nouns = [w for w in words if w[2] == 'اسم' and w[4]]
VERBS = {
    'być': ['jestem', 'jesteś', 'jest', 'jesteśmy', 'jesteście', 'są'],
    'mieć': ['mam', 'masz', 'ma', 'mamy', 'macie', 'mają'],
    'iść': ['idę', 'idziesz', 'idzie', 'idziemy', 'idziecie', 'idą'],
    'jeść': ['jem', 'jesz', 'je', 'jemy', 'jecie', 'jedzą'],
    'pić': ['piję', 'pijesz', 'pije', 'pijemy', 'pijecie', 'piją'],
    'mówić': ['mówię', 'mówisz', 'mówi', 'mówimy', 'mówicie', 'mówią'],
    'robić': ['robię', 'robisz', 'robi', 'robimy', 'robicie', 'robią'],
    'lubić': ['lubię', 'lubisz', 'lubi', 'lubimy', 'lubicie', 'lubią'],
    'znać': ['znam', 'znasz', 'zna', 'znamy', 'znacie', 'znają'],
    'czytać': ['czytam', 'czytasz', 'czyta', 'czytamy', 'czytacie', 'czytają'],
    'pisać': ['piszę', 'piszesz', 'pisze', 'piszemy', 'piszecie', 'piszą'],
    'pracować': ['pracuję', 'pracujesz', 'pracuje', 'pracujemy', 'pracujecie', 'pracują'],
}

res = {'nouns': {}, 'verbs': {}}

for w in nouns:
    h = parse_html(w[0])
    cl = cells(h)
    claim = w[4].split(' / ')[0].strip()
    res['nouns'][w[0]] = {'claim': w[4], 'found': claim in cl, 'cells_sample': [c for c in cl if c.lower() in ('mianownik',)][:1]}
    print('NOUN', w[0], '| claim:', w[4], '| found in table:', claim in cl, flush=True)
    time.sleep(1.6)

for v, forms in VERBS.items():
    h = parse_html(v)
    cl = set(cells(h))
    missing = [f for f in forms if f not in cl]
    res['verbs'][v] = {'forms': forms, 'missing': missing}
    print('VERB', v, '| missing:', missing, flush=True)
    time.sleep(1.6)

json.dump(res, open('/tmp/forms.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('done')
