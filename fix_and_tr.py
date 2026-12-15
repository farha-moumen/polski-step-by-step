import json, re, csv, io

p = 'assets/data/a0.js'
s = open(p, encoding='utf-8').read()

changes = []

# 1) remove the pattern entry "jestem z…" (not a lexical item)
old_entry = """    { id: 'w_jestem_z', pl: 'jestem z…', ar: 'أنا من…', tr: 'يېستېم زې…', pos: 'عبارة', ex: 'Jestem z Egiptu.', exTr: 'يېستېم زې إېگيپتو.', exAr: 'أنا من مصر.', topic: 'التعارف' },\n"""
if old_entry in s:
    s = s.replace(old_entry, '')
    changes.append(('w_jestem_z', 'jestem z…', 'REMOVED', 'قالب تركيبي وليس كلمة معجمية؛ شرحه باقٍ في الدرس'))

# 2) dziś / dzisiaj -> single headword
s2 = s.replace("{ id: 'w_dzis', pl: 'dziś / dzisiaj', ar: 'اليوم'", "{ id: 'w_dzis', pl: 'dziś', ar: 'اليوم (وتُقال أيضًا dzisiaj)'")
if s2 != s:
    s = s2
    changes.append(('w_dzis', 'dziś / dzisiaj', 'FIXED', 'توحيد المدخل إلى كلمة واحدة: dziś، مع ذكر البديل dzisiaj في المعنى'))

# 3) jaki / jaka / jakie -> single headword
s2 = s.replace("{ id: 'w_jaki', pl: 'jaki / jaka / jakie', ar: 'أي / ما نوع', tr: 'ياكي / ياكا / ياكيې'", "{ id: 'w_jaki', pl: 'jaki', ar: 'أي / ما نوع (والمؤنث jaka، والمحايد jakie)', tr: 'ياكي'")
if s2 != s:
    s = s2
    changes.append(('w_jaki', 'jaki / jaka / jakie', 'FIXED', 'توحيد المدخل إلى jaki مع ذكر الصيغتين في المعنى'))

open(p, 'w', encoding='utf-8').write(s)
print('data changes:', changes)

# 4) transliteration consistency check for the hard sounds
words = [l.split('\t') for l in open('/tmp/words.tsv', encoding='utf-8').read().splitlines()]
rules = [
    ('ł', ['و']),
    ('ż', ['ژ']), ('rz', ['ژ']),
    ('sz', ['ش']), ('cz', ['تش']),
    ('ą', ['ون', 'وم', 'ون']), ('ę', ['ين', 'يم', 'يېن', 'يېم']),
    ('ś', ['ش']), ('ć', ['تش']), ('ń', ['ني']), ('ó', ['و']),
]
flags = []
for w in words:
    pl, tr = w[0], w[4] if len(w) > 4 else ''
    tr = w[4] if len(w) > 4 else ''
for w in words:
    pl = w[0]
    tr = w[4] if len(w) > 4 else ''
    if not tr:
        continue
    for letter, wanted in rules:
        if letter in pl and not any(x in tr for x in wanted):
            flags.append((pl, tr, letter))
print('transliteration flags:', len(flags))
for f in flags[:25]:
    print('  ', f)
json.dump({'changes': changes, 'flags': flags}, open('/tmp/trcheck.json', 'w', encoding='utf-8'), ensure_ascii=False)
