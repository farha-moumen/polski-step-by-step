import re, csv, json, io

p = 'assets/data/a0.js'
s = open(p, encoding='utf-8').read()

fixes = [
    # (old, new, note)
    ('Mam jeden rok.', 'Mam rok.', 'صيغة غير طبيعية: البولندي لا يقول «jeden rok» في سياق العمر'),
    ('W lutym jest krótki miesiąc.', 'Luty jest krótkim miesiącem.', 'جملة غير طبيعية؛ الصيغة الصحيحة تستخدم الحالة الأدائية'),
    ('W środę jest wolne.', 'W środę mam wolne.', 'التعبير الطبيعي عن يوم عطلة'),
    ('Mieszkam w Polsce, ale pracuję po polsku.', 'Mieszkam w Polsce i pracuję w Gdańsku.', 'الجملة الأصلية غامضة المعنى (العمل «باللغة» غير منطقي هنا)'),
    ('Mówię trochę po polsku, ale nie dużo.', 'Mówię trochę po polsku, ale nie za dużo.', 'الصيغة الطبيعية تحتاج «nie za dużo»'),
    ('W kwietniu są święta.', 'W kwietniu są święta Wielkanocne.', 'توضيح أي أعياد، وإلا فالجملة مبهمة'),
]
applied = []
for old, new, note in fixes:
    n = s.count(old)
    if n:
        s = s.replace(old, new)
        applied.append((old, new, note, n))
open(p, 'w', encoding='utf-8').write(s)
print('fixes applied:', len(applied))
for a in applied:
    print(' -', a[0], '->', a[1], '(', a[3], ')')

# rebuild CSV review table
import subprocess
out = subprocess.run(['node', '-e', '''
const fs=require("fs"),vm=require("vm");
const ctx={window:{}};ctx.window.window=ctx.window;vm.createContext(ctx);
vm.runInContext(fs.readFileSync("assets/data/levels.js","utf8"),ctx);
ctx.PSS=ctx.window.PSS;
vm.runInContext(fs.readFileSync("assets/data/a0.js","utf8"),ctx);
const L=ctx.window.PSS.levels[0];
const rows=[];
L.units.forEach(u=>{
  const un=u.title;
  u.words.forEach(w=>rows.push(["word",un,w.pl,w.ar,w.tr||"",w.pos||"",w.g||"",w.pl2||"",w.ex||"",w.exAr||""]));
  u.lessons.forEach(l=>{
    l.blocks.forEach(b=>{ if(b.t==="sent") b.items.forEach(s=>rows.push(["sentence",l.title,s.pl,s.ar,s.tr||"","","","","",""])); });
    l.quiz.forEach((q,i)=>rows.push(["quiz",l.title,q.q,(q.opts||[]).join(" | ")||q.answers||q.answer||"",q.why||"","","","","",""]));
  });
});
L.exam.questions.forEach(q=>rows.push(["exam",L.exam.title,q.q,(q.opts||[]).join(" | ")||"",q.why||"","","","","",""]));
process.stdout.write(JSON.stringify(rows));
'''], capture_output=True, text=True)
rows = json.loads(out.stdout)
print('rows:', len(rows))
json.dump(rows, open('/tmp/rows.json', 'w', encoding='utf-8'))
json.dump(applied, open('/tmp/fixes.json', 'w', encoding='utf-8'), ensure_ascii=False)
