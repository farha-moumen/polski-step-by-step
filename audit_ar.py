import json, re

res = json.load(open('/tmp/wt.json', encoding='utf-8'))
words = [l.split('\t') for l in open('/tmp/words.tsv', encoding='utf-8').read().splitlines()]

def polish_section(wt):
    m = re.search(r'==\s*[^=\n]*\(\{\{język polski\}\}\)\s*==(.*?)(?:\n==\s*[^=\n]*\(\{\{język [a-ząćęłńóśźż]+\}\}\)\s*==|\Z)', wt, re.S)
    return m.group(1) if m else wt

def arabic(wt):
    ps = polish_section(wt)
    i = ps.find('tłumaczenia')
    if i < 0:
        return ''
    tail = ps[i:]
    m = re.search(r'[Aa]rabski[^\n]*', tail)
    if not m:
        return ''
    line = m.group(0)
    line = re.sub(r'\{\{[^{}]*\|([^|{}]+)[^{}]*\}\}', r'\1', line)
    line = re.sub(r'\[\[[^\]|]*\|([^\]]+)\]\]', r'\1', line)
    line = re.sub(r'\[\[([^\]]+)\]\]', r'\1', line)
    line = re.sub(r"'{2,}", '', line)
    return line.strip()

found = 0
missing = []
for w in words:
    key = w[0].lower()
    wt = res.get(key)
    if not wt:
        continue
    ar = arabic(wt)
    if ar:
        found += 1
        print(w[0], '||', w[1], '||', ar[:90])
    else:
        missing.append(w[0])
print('---')
print('entries with pl.wiktionary Arabic translation:', found, 'of', len(words))
print('without Arabic line:', len(missing))
