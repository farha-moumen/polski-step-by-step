const fs = require('fs'), vm = require('vm');
const ctx = {window: {}}; ctx.window.window = ctx.window; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('assets/data/levels.js', 'utf8'), ctx);
ctx.PSS = ctx.window.PSS;
vm.runInContext(fs.readFileSync('assets/data/a0.js', 'utf8'), ctx);
const L = ctx.window.PSS.levels[0];
const words = [];
const rows = [];
L.units.forEach(u => {
  u.words.forEach(w => {
    words.push({pl: w.pl, ar: w.ar, tr: w.tr || '', pos: w.pos || '', g: w.g || '', pl2: w.pl2 || '', ex: w.ex || '', exAr: w.exAr || '', topic: w.topic || '', unit: u.title});
  });
  u.lessons.forEach(l => {
    l.blocks.forEach(b => {
      if (b.t === 'sent') b.items.forEach(s => rows.push({kind: 'sentence', where: l.title, pl: s.pl, ar: s.ar, tr: s.tr || ''}));
    });
    l.quiz.forEach(q => rows.push({kind: 'quiz', where: l.title, pl: q.q, ar: (q.opts || []).join(' | ') || (q.answers || []).join('/') || q.answer || '', why: q.why || ''}));
  });
});
L.exam.questions.forEach(q => rows.push({kind: 'exam', where: L.exam.title, pl: q.q, ar: (q.opts || []).join(' | '), why: q.why || ''}));
fs.writeFileSync('/tmp/data.json', JSON.stringify({words, rows}));
console.log('words', words.length, 'rows', rows.length);
