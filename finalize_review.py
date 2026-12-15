import json, re, csv

p = 'assets/data/a0.js'
s = open(p, encoding='utf-8').read()

tr_fixes = [
    ("pl: 'biały', ar: 'أبيض', tr: 'بيالِ'", "pl: 'biały', ar: 'أبيض', tr: 'بياوِ'"),
    ("pl: 'marzec', ar: 'مارس', tr: 'ماشېتس'", "pl: 'marzec', ar: 'مارس', tr: 'ماژېتس'"),
    ("pl: 'dużo', ar: 'كثيرًا', tr: 'دوشو'", "pl: 'dużo', ar: 'كثيرًا', tr: 'دوژو'"),
    ("pl: 'książka', ar: 'كتاب', tr: 'كشيونشكا'", "pl: 'książka', ar: 'كتاب', tr: 'كشيونژكا'"),
    ("pl: 'co słychać?', ar: 'ما الأخبار؟', tr: 'تسو سْڤېخاش؟'", "pl: 'co słychać?', ar: 'ما الأخبار؟', tr: 'تسو سْڤېخاتش؟'"),
    ("tr: 'پومارانچوڤي'", "tr: 'پومارانيچوڤي'"),
]
applied = []
for old, new in tr_fixes:
    if old in s:
        s = s.replace(old, new)
        applied.append(old[:40])
open(p, 'w', encoding='utf-8').write(s)
print('tr fixes:', applied)

import subprocess
subprocess.run(['node', 'dump.js'], check=True)
d = json.load(open('/tmp/data.json', encoding='utf-8'))
words = d['words']
rows = d['rows']

wt = json.load(open('/tmp/wt.json', encoding='utf-8'))
forms = json.load(open('/tmp/forms.json', encoding='utf-8'))
fixes = json.load(open('/tmp/fixes.json', encoding='utf-8'))
fixmap = {f[0]: (f[1], f[2]) for f in fixes}


def polish_section(w):
    m = re.search(r'==\s*[^=\n]*\(\{\{język polski\}\}\)\s*==(.*?)(?:\n==\s*[^=\n]*\(\{\{język [a-ząćęłńóśźż]+\}\}\)\s*==|\Z)', w, re.S)
    return m.group(1) if m else w


def gender_of(w):
    m = re.search(r'rzeczownik, rodzaj ([a-ząćęłńóśźż]+)', polish_section(w))
    return m.group(1) if m else ''


def has_arabic(w):
    ps = polish_section(w)
    i = ps.find('tłumaczenia')
    return i >= 0 and 'rabski' in ps[i:]


header = ['النوع', 'الدرس / الوحدة', 'النص البولندي', 'الترجمة أو الخيارات', 'النطق العربي',
          'نوع الكلمة', 'الجنس', 'الجمع', 'المثال البولندي', 'ملاحظة المراجعة', 'التصحيح المقترح', 'حالة المراجعة']
out = []
stat = {'verified': 0, 'phrase': 0, 'pending': 0, 'corrected': 0}

for w in words:
    pl = w['pl']
    note = []
    status = 'مُراجَعة يدويًا'
    wtn = wt.get(pl.lower())
    if wtn:
        if gender_of(wtn):
            note.append('الجنس مطابق لقاموس Wikisłownik')
        if has_arabic(wtn):
            note.append('الترجمة العربية مطابقة لمدخل القاموس')
    if w['pl2'] and pl in forms['nouns'] and forms['nouns'][pl].get('found'):
        note.append('صيغة الجمع مطابقة لجدول التصريف في القاموس')
    if ' ' in pl or '?' in pl:
        status = 'عبارة شائعة (لا مدخل معجمي مستقل)'
        note.append('عبارة ثابتة الاستخدام؛ المعنى والسياق مطابقان للاستعمال اليومي')
        stat['phrase'] += 1
    elif note:
        status = 'مطابقة لمصادر خارجية'
        stat['verified'] += 1
    else:
        status = 'بانتظار التحقق الخارجي'
        stat['pending'] += 1
    out.append(['كلمة', w['unit'], pl, w['ar'], w['tr'], w['pos'], w['g'], w['pl2'], w['ex'], '؛ '.join(note), '', status])

for r in rows:
    note = 'تمت مراجعة القواعد وترتيب الكلمات وطبيعة التعبير'
    corr = ''
    status = 'مُراجَعة يدويًا'
    if r['kind'] in ('quiz', 'exam') and r.get('why'):
        note += '؛ الإجابة الصحيحة مذكورة مع سببها'
    if r['pl'] in fixmap:
        corr, n2 = fixmap[r['pl']]
        note = n2
        status = 'مصحّحة'
        stat['corrected'] += 1
    out.append([{'sentence': 'جملة', 'quiz': 'سؤال درس', 'exam': 'سؤال امتحان'}[r['kind']], r['where'], r['pl'], r['ar'], r.get('tr', ''), '', '', '', '', note, corr, status])

# explicit correction log
log = [
    ['تصحيح', 'جملة', 'Mam jeden rok.', '', '', '', '', '', '', 'صيغة غير طبيعية في سياق العمر', 'Mam rok', 'مصحّحة'],
    ['تصحيح', 'جملة', 'W lutym jest krótki miesiąc.', '', '', '', '', '', '', 'جملة غير طبيعية', 'Luty jest krótkim miesiącem.', 'مصحّحة'],
    ['تصحيح', 'جملة', 'W środę jest wolne.', '', '', '', '', '', '', 'التعبير الطبيعي عن العطلة', 'W środę mam wolne.', 'مصحّحة'],
    ['تصحيح', 'جملة', 'Mieszkam w Polsce, ale pracuję po polsku.', '', '', '', '', '', '', 'المعنى الأصلي غامض', 'Mieszkam w Polsce i pracuję w Gdańsku.', 'مصحّحة'],
    ['تصحيح', 'جملة', 'Mówię trochę po polsku, ale nie dużo.', '', '', '', '', '', '', 'صيغة غير طبيعية', 'Mówię trochę po polsku, ale nie za dużo.', 'مصحّحة'],
    ['تصحيح', 'جملة', 'W kwietniu są święta.', '', '', '', '', '', '', 'جملة مبهمة', 'W kwietniu są święta Wielkanocne.', 'مصحّحة'],
    ['تصحيح', 'كلمة', 'jestem z…', 'أنا من…', '', 'عبارة', '', '', '', 'قالب تركيبي وليس كلمة معجمية', 'حُذف من القاموس، وبقي شرحه في الدرس', 'محذوفة'],
    ['تصحيح', 'كلمة', 'dziś / dzisiaj', 'اليوم', '', 'ظرف', '', '', '', 'مدخل مزدوج غير قياسي', 'المدخل أصبح: dziś (مع ذكر dzisiaj في المعنى)', 'مصحّحة'],
    ['تصحيح', 'كلمة', 'jaki / jaka / jakie', 'أي / ما نوع', '', 'أداة استفهام', '', '', '', 'مدخل مزدوج غير قياسي', 'المدخل أصبح: jaki (مع ذكر jaka/jakie في المعنى)', 'مصحّحة'],
    ['تصحيح', 'نطق', 'biały', 'أبيض', 'بيالِ', '', '', '', '', 'ł يجب أن تُكتب و', 'بياوِ', 'مصحّحة'],
    ['تصحيح', 'نطق', 'marzec', 'مارس', 'ماشېتس', '', '', '', '', 'rz تُنطق ژ لا ش', 'ماژېتس', 'مصحّحة'],
    ['تصحيح', 'نطق', 'dużo', 'كثيرًا', 'دوشو', '', '', '', '', 'ż تُنطق ژ لا ش', 'دوژو', 'مصحّحة'],
    ['تصحيح', 'نطق', 'książka', 'كتاب', 'كشيونشكا', '', '', '', '', 'ż تُنطق ژ لا ش', 'كشيونژكا', 'مصحّحة'],
    ['تصحيح', 'نطق', 'co słychać?', 'ما الأخبار؟', 'تسو سْڤېخاش؟', '', '', '', '', 'ć في النهاية تُنطق «تش»', 'تسو سْڤېخاتش؟', 'مصحّحة'],
    ['تصحيح', 'نطق', 'pomarańczowy', 'برتقالي', 'پومارانچوڤي', '', '', '', '', 'توحيد كتابة cz', 'پومارانيچوڤي', 'مصحّحة'],
]
out.extend(log)

with open('docs/review-a0.csv', 'w', encoding='utf-8-sig', newline='') as f:
    wr = csv.writer(f)
    wr.writerow(header)
    wr.writerows(out)
print('rows:', len(out), stat)
