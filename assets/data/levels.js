/* Level registry — later levels (A1, A2, B1, B2, C1) plug in here without touching the app. */
window.PSS = window.PSS || {};
window.PSS.levels = [];
window.PSS.registerLevel = function (level) {
  const i = window.PSS.levels.findIndex((l) => l.id === level.id);
  if (i >= 0) window.PSS.levels[i] = level; else window.PSS.levels.push(level);
  window.PSS.levels.sort((a, b) => (a.order || 0) - (b.order || 0));
};

/* Roadmap shown on the levels page. These are honestly marked as not built yet. */
window.PSS.roadmap = [
  { code: 'A0', title: 'المستوى التمهيدي', desc: 'الحروف والنطق، أول 150 كلمة، التحيات والأرقام والألوان والضمائر والأفعال الأساسية.', status: 'ready' },
  { code: 'A1', title: 'المستوى المبتدئ', desc: 'التعريف بالنفس، الأسرة، المنزل، الطعام، التسوق، الوقت، الاتجاهات، المواصلات، تصريف الأفعال، المذكر والمؤنث والمحايد، النفي والاستفهام، فعلا być و mieć.', status: 'next' },
  { code: 'A2', title: 'المستوى الأساسي', desc: 'الحياة اليومية، العمل والدراسة، الطبيب والصيدلية، المطاعم، السفر، الماضي والمستقبل، الحالات الإعرابية، حروف الجر، الصفات والظروف.', status: 'soon' },
  { code: 'B1', title: 'المستوى المتوسط', desc: 'المحادثات المتوسطة، التعبير عن الرأي، وصف الأحداث، سرد القصص، كتابة الرسائل، الأزمنة وتصريف الأفعال المتقدم.', status: 'soon' },
  { code: 'B2', title: 'المستوى المتوسط المتقدم', desc: 'النقاشات، اللغة الرسمية، التعبيرات الاصطلاحية، فهم الأخبار، كتابة المقالات، التعبير عن الأفكار المعقدة.', status: 'soon' },
  { code: 'C1', title: 'المستوى المتقدم', desc: 'اللغة الاحترافية، المفردات الأكاديمية، فهم المحتوى الإعلامي، الكتابة الرسمية المتقدمة، الفروق الدقيقة بين التعبيرات.', status: 'soon' }
];
