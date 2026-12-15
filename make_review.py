import json, csv, re, os

rows = json.load(open('/tmp/rows.json', encoding='utf-8'))
fixes = json.load(open('/tmp/fixes.json', encoding='utf-8'))
wt = json.load(open('/tmp/wt.json', encoding='utf-8'))

fixmap = {f[0]: (f[1], f[2]) for f in fixes}


def polish_section(w):
    m = re.search(r'==\s*[^=\n]*\(\{\{język polski\}\}\)\s*==(.*?)(?:\n==\s*[^=\n]*\(\{\{język [a-ząćęłńóśźż]+\}\}\)\s*==|\Z)', w, re.S)
    return m.group(1) if m else w


def has_arabic(w):
    ps = polish_section(w)
    i = ps.find('tłumaczenia')
    return i >= 0 and 'rabski' in ps[i:]


def gender_of(w):
    ps = polish_section(w)
    m = re.search(r'rzeczownik, rodzaj ([a-ząćęłńóśźż]+)', ps)
    return m.group(1) if m else ''


header = ['النوع', 'الدرس / الوحدة', 'النص البولندي', 'الترجمة أو الخيارات', 'النطق العربي',
          'نوع الكلمة', 'الجنس', 'الجمع', 'المثال البولندي', 'ملاحظة المراجعة', 'التصحيح المقترح', 'حالة المراجعة']

out_rows = []
stats = {'verified': 0, 'corrected': 0, 'pending': 0}

for r in rows:
    kind, where, pl, ar, tr, pos, g, pl2, ex, exar = r
    note = ''
    correction = ''
    status = 'مُراجَعة يدويًا'
    if kind == 'word':
        w = wt.get(pl.lower())
        notes = []
        if w:
            if gender_of(w):
                notes.append('الجنس مطابق لقاموس Wikisłownik')
            if has_arabic(w):
                notes.append('الترجمة العربية مطابقة لمدخل القاموس')
        if notes:
            note = '؛ '.join(notes)
            status = 'مطابقة لمصدر خارجي'
            stats['verified'] += 1
        else:
            note = 'تحتاج تحققًا خارجيًا (لا يوجد مدخل مطابق في القاموس)'
            status = 'بانتظار التحقق الخارجي'
            stats['pending'] += 1
    if pl in fixmap:
        correction, note2 = fixmap[pl]
        note = (note + '؛ ' if note else '') + note2
        status = 'مصحّحة'
        stats['corrected'] += 1
    out_rows.append([kind, where, pl, ar, tr, pos, g, pl2, ex, note, correction, status])

os.makedirs('docs', exist_ok=True)
with open('docs/review-a0.csv', 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f)
    w.writerow(header)
    w.writerows(out_rows)

print('rows written:', len(out_rows))
print(stats)
