import json, urllib.request, urllib.parse, re, html, time

UA = {'User-Agent': 'PSS-content-audit/1.0'}
API = 'https://pl.wiktionary.org/w/api.php'


def get(url, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            return json.load(urllib.request.urlopen(req, timeout=40))
        except Exception as e:
            if '429' in str(e):
                time.sleep(7 + i * 7)
                continue
            raise
    return {}


def parse_html(title):
    q = {'action': 'parse', 'page': title, 'prop': 'text', 'format': 'json', 'formatversion': '2', 'redirects': '1'}
    d = get(API + '?' + urllib.parse.urlencode(q))
    return d.get('parse', {}).get('text', '') if 'parse' in d else ''


def plain(h):
    t = re.sub(r'<[^>]+>', ' ', h)
    return re.sub(r'\s+', ' ', html.unescape(t)).strip()


# 1) verify być and mówić forms appear anywhere in the rendered page text
for verb, forms in [('być', ['jestem', 'jesteś', 'jest', 'jesteśmy', 'jesteście', 'są']),
                    ('mówić', ['mówię', 'mówisz', 'mówi', 'mówimy', 'mówicie', 'mówią'])]:
    h = parse_html(verb)
    txt = plain(h)
    missing = [f for f in forms if f not in txt]
    print('VERB', verb, '| missing in page text:', missing, '| page chars:', len(txt))
    time.sleep(2)

# 2) classify the 30 multi-word / inflected entries via batch revisions API
words = [l.split('\t') for l in open('/tmp/words.tsv', encoding='utf-8').read().splitlines()]
phrases = [w[0] for w in words if ' ' in w[0] or '?' in w[0]]
extra = [w[0] for w in words if ' ' not in w[0] and '?' not in w[0]]
print('phrases:', len(phrases))

def batch(titles):
    q = {'action': 'query', 'prop': 'revisions', 'rvprop': 'content', 'rvslots': 'main',
         'format': 'json', 'formatversion': '2', 'titles': '|'.join(titles), 'redirects': '1'}
    d = get(API + '?' + urllib.parse.urlencode(q))
    out = {}
    for p in d.get('query', {}).get('pages', []):
        out[p.get('title', '')] = None if p.get('missing') else (p.get('revisions') or [{}])[0].get('slots', {}).get('main', {}).get('content', '')
    return out

found = {}
for i in range(0, len(phrases), 10):
    got = batch(phrases[i:i + 10])
    found.update(got)
    time.sleep(2)

for p in phrases:
    wt = found.get(p, 'missing')
    if wt is None or wt == 'missing':
        print('PHRASE |', p, '| NO ENTRY')
        continue
    is_phrase = 'fraza' in wt or 'związek' in wt or '{{fraza' in wt
    is_form = 'forma' in wt.lower() or '{{forma' in wt
    print('PHRASE |', p, '| entry chars:', len(wt), '| phrase-template:', is_phrase, '| form-template:', is_form)

json.dump({'phrases': {p: (found.get(p) or '')[:400] for p in phrases}}, open('/tmp/phrases.json', 'w', encoding='utf-8'), ensure_ascii=False)
