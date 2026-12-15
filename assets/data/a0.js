/* POLSKI STEP BY STEP — Level A0 content (Arabic explanations, Polish examples) */
window.PSS = window.PSS || {};

PSS.registerLevel({
  id: 'a0',
  order: 0,
  code: 'A0',
  title: 'المستوى التمهيدي',
  subtitle: 'من الصفر تمامًا: الحروف، النطق، وأول كلماتك في البولندية',
  intro: 'هذا المستوى مبني لمن لم يرَ حرفًا بولنديًا من قبل. تبدأ بالحروف وأصواتها، ثم تقرأ كلمات كاملة، ثم تتعلم التحيات والتعارف والأرقام والألوان وأيام الأسبوع والشهور والضمائر والأفعال الأساسية، وتنتهي وأنت تكوّن جملة وتسأل سؤالًا.',
  outcomes: [
    'تقرأ أي كلمة بولندية مكتوبة بالحروف اللاتينية، بما فيها الحروف الخاصة ą ć ę ł ń ó ś ź ż',
    'تعرّف بنفسك وتحيّي الناس بالرسمي وغير الرسمي',
    'تعدّ من 0 إلى 100 وتقول عمرك',
    'تسمّي الألوان وأيام الأسبوع والشهور',
    'تستخدم الضمائر والأفعال الأساسية في الحاضر',
    'تكوّن جملة بسيطة وتسأل سؤالًا صحيحًا',
    'تعرف أكثر من 140 كلمة بولندية مع النطق والمثال'
  ],
  units: [

/* ============================ الوحدة 1 ============================ */
{
  id: 'a0-u1',
  title: 'الأبجدية البولندية',
  desc: 'الحروف الاثنان والثلاثون وأصواتها، حرفًا حرفًا',
  icon: 'book',
  words: [],
  lessons: [{
    id: 'a0-u1-l1',
    title: 'الحروف الاثنان والثلاثون',
    goal: 'تتعرّف على شكل كل حرف بولندي، واسمه، والصوت الذي يمثله، وكلمة مثال عليه.',
    minutes: 20,
    blocks: [
      { t: 'p', ar: 'البولندية تُكتب بالحروف اللاتينية، لكنها ليست الإنجليزية. عدد حروف الأبجدية البولندية <b>32 حرفًا</b>، وفيها تسعة حروف بعلامات خاصة: <span class="pl">ą ć ę ł ń ó ś ź ż</span>. لا تستخدم البولندية الحروف <span class="pl">q, v, x</span> إلا في الكلمات الأجنبية.' },
      { t: 'p', ar: 'أهم قاعدة في البولندية: <b>كل حرف يُنطق دائمًا بنفس الطريقة</b>. لا يوجد «حرف صامت» ولا حرف يُنطق بأشكال مختلفة كما في الإنجليزية. حين تعرف صوت الحرف، تقرأ أي كلمة.' },
      { t: 'note', ar: '<b>ملاحظة عن النطق العربي:</b> الكتابة العربية بجانب الكلمات تقريبية فقط، لأن البولندية فيها أصوات لا مقابل لها في العربية (مثل <span class="pl">cz, sz, ż, y</span>). المرجع الصحيح هو الصوت: اضغط زر التشغيل بجانب كل حرف وكل كلمة واسمعه.' },
      { t: 'alpha' },
      { t: 'h', ar: 'الحروف التي تنطق قريبة من العربية' },
      { t: 'table', head: ['الحرف', 'النطق', 'مثال', 'المعنى'], rows: [
        ['b', 'ب', 'brat', 'أخ'],
        ['d', 'د', 'dom', 'بيت'],
        ['f', 'ف', 'frytki', 'بطاطس مقلية'],
        ['k', 'ك', 'kot', 'قط'],
        ['l', 'ل', 'lekcja', 'درس'],
        ['m', 'م', 'mleko', 'حليب'],
        ['n', 'ن', 'noc', 'ليل'],
        ['r', 'ر (مكررة قليلًا)', 'ryba', 'سمكة'],
        ['s', 'س', 'syn', 'ابن'],
        ['t', 'ت', 'to', 'هذا / هذه'],
        ['z', 'ز', 'zupa', 'شوربة']
      ] },
      { t: 'h', ar: 'حروف تبدو مألوفة لكن صوتها مختلف' },
      { t: 'table', head: ['الحرف', 'يُنطق', 'ليس مثل', 'مثال'], rows: [
        ['w', 'ڤ (v)', 'ليس و', 'woda = ڤودا (ماء)'],
        ['ł', 'و (w)', 'ليس ل', 'mały = ماوي (صغير)'],
        ['c', 'تس', 'ليس ك', 'co = تسو (ماذا)'],
        ['g', 'چ (g مصرية)', 'ليس ج', 'gdzie = گديه (أين)'],
        ['j', 'ي', 'ليس ج', 'ja = يا (أنا)'],
        ['h', 'هـ', 'ليس ح', 'herbata = هرباتا (شاي)'],
        ['y', 'إي قصيرة بين إي وإ', 'ليس ي', 'ty = تِ (أنت)'],
        ['ó', 'أو (= u)', 'ليس أو الطويلة', 'córka = تسوركا (ابنة)']
      ] },
      { t: 'note', ar: 'لاحظ الفرق المهم: <span class="pl">w</span> تُنطق «ڤ» و<span class="pl">ł</span> تُنطق «و». كلمة <span class="pl">woda</span> = «ڤودا»، وكلمة <span class="pl">mały</span> = «ماوي». خلط هذين الحرفين هو أشهر خطأ عند المبتدئين.' },
      { t: 'h', ar: 'جرّب أن تقرأ بنفسك' },
      { t: 'sent', items: [
        { pl: 'tak', tr: 'تاك', ar: 'نعم' },
        { pl: 'nie', tr: 'نيه', ar: 'لا' },
        { pl: 'dom', tr: 'دوم', ar: 'بيت' },
        { pl: 'kot', tr: 'كوت', ar: 'قط' },
        { pl: 'woda', tr: 'ڤودا', ar: 'ماء' },
        { pl: 'chleb', tr: 'خْلېب', ar: 'خبز' }
      ] },
      { t: 'p', ar: 'اضغط على كل كلمة واسمعها، ثم أعد النطق بعدها بصوت عالٍ. التكرار بصوت مسموع هو أسرع طريقة لتثبيت الأصوات.' }
    ],
    quiz: [
      { t: 'mcq', q: 'كيف تُنطق كلمة «woda»؟', opts: ['وودا', 'ڤودا', 'بودا'], a: 1, why: 'الحرف w في البولندية يُنطق «ڤ» (v)، وليس «و». أما «و» فتكتب بحرف ł.' },
      { t: 'mcq', q: 'أي حرف يُنطق «و»؟', opts: ['w', 'ł', 'l'], a: 1, why: 'ł تُنطق «و» مثل w في الإنجليزية: mały = «ماوي».' },
      { t: 'mcq', q: 'كيف تُنطق كلمة «co» (ماذا)؟', opts: ['كو', 'تسو', 'چو'], a: 1, why: 'c في البولندية = «تس»، فتصبح co = «تسو».' },
      { t: 'tf', q: 'الحروف q و v و x جزء من الأبجدية البولندية الأصلية.', a: false, why: 'لا توجد هذه الحروف في البولندية الأصلية؛ تظهر فقط في كلمات أجنبية مثل fax أو quiz.' },
      { t: 'mcq', q: 'كيف تُنطق «gdzie» (أين)؟', opts: ['جديه', 'گديه', 'خديه'], a: 1, why: 'g تُنطق «گ» (g المصرية)، وdzi تُنطق «جيه» ناعمة.' },
      { t: 'fill', q: 'اكتب الحرف الذي يُنطق «تش» ناعمة كما في كلمة być:', answers: ['ć'], why: 'ć = «تش» ناعمة، وتظهر في نهاية كثير من الأفعال مثل być و mówić.' },
      { t: 'tf', q: 'في البولندية يُنطق كل حرف دائمًا بنفس الطريقة، مهما كان موقعه في الكلمة.', a: true, why: 'هذه من أفضل مزايا البولندية: الحرف له صوت ثابت، عكس الإنجليزية.' }
    ]
  }]
},

/* ============================ الوحدة 2 ============================ */
{
  id: 'a0-u2',
  title: 'الحروف الخاصة وقواعد القراءة',
  desc: 'ą ć ę ł ń ó ś ź ż، والأنفاس، وأزواج الحروف، والنبر',
  icon: 'book',
  words: [],
  lessons: [{
    id: 'a0-u2-l1',
    title: 'الحروف التسعة الخاصة',
    goal: 'تنطق الحروف ą ć ę ł ń ó ś ź ż نطقًا صحيحًا، وتفهم متى يتغير صوت ą و ę.',
    minutes: 22,
    blocks: [
      { t: 'p', ar: 'تسعة حروف بولندية تحمل علامة فوقها أو تحتها. العلامة ليست زخرفة: كل واحدة منها تغيّر الصوت تمامًا.' },
      { t: 'table', head: ['الحرف', 'النطق', 'كيف تصنعه', 'مثال'], rows: [
        ['ą', 'أون / أوم (أنفية)', 'فتحة مع غنة في الأنف، مثل «أون»', 'są = سون (هم يكونون)'],
        ['ć', 'تش ناعمة', 'مثل ch لكن أرقّ وأقرب للفم', 'być = بیتش (يكون)'],
        ['ę', 'إن / إم (أنفية)', 'كسرة مع غنة في الأنف', 'idę = إيده (أنا أذهب)'],
        ['ł', 'و', 'مثل w الإنجليزية', 'mały = ماوي (صغير)'],
        ['ń', 'ني ناعمة', 'مثل ñ الإسبانية', 'koń = كوني (حصان)'],
        ['ó', 'أو (= u تمامًا)', 'نفس صوت u', 'córka = تسوركا (ابنة)'],
        ['ś', 'ش ناعمة', 'بين س وش، أرقّ من ش', 'środa = شْرودا (الأربعاء)'],
        ['ź', 'ژ ناعمة', 'بين ز وژ، أرقّ من ژ', 'źle = ژْله (بشكل سيئ)'],
        ['ż', 'ژ', 'مثل j في الفرنسية', 'żona = ژونا (زوجة)']
      ] },
      { t: 'h', ar: 'قاعدة ą و ę: الصوت يتغير حسب الحرف الذي بعده' },
      { t: 'p', ar: 'هاتان الحركتان تُنطقان «أنفيتين»، لكن الصوت يتكيف مع الحرف التالي:' },
      { t: 'table', head: ['الحالة', 'النطق', 'مثال'], rows: [
        ['قبل b أو p', 'om / em', 'ząb = زومب (سن) — kąpiel = كومپيل (حمّام)'],
        ['قبل d, t, s, z, c...', 'on / en', 'mąka = مونكا (طحين) — zęby = زيمبي (أسنان)'],
        ['في نهاية الكلمة (ę)', 'e عادية بدون غنة', 'idę = إيده (أنا أذهب)'],
        ['في نهاية الكلمة (ą)', 'on', 'idą = إيدون (هم يذهبون)']
      ] },
      { t: 'note', ar: 'لا تقلق إن لم تصل للغنة من أول مرة. المستمع البولندي يفهمك حتى لو نطقت ą مثل «أو». المهم أن تعرف الفرق وتسمعه، ثم يأتي النطق بالتدريب.' },
      { t: 'h', ar: 'أزواج الحروف: حرفان يُنطقان صوتًا واحدًا' },
      { t: 'table', head: ['الكتابة', 'النطق', 'مثال', 'المعنى'], rows: [
        ['sz', 'ش', 'szkoła', 'مدرسة'],
        ['cz', 'تش', 'czarny', 'أسود'],
        ['rz', 'ژ (مثل ż)', 'rzeka', 'نهر'],
        ['ż', 'ژ', 'żółty', 'أصفر'],
        ['ch', 'خ', 'chleb', 'خبز'],
        ['dz', 'دز', 'dzwon', 'جرس'],
        ['dż', 'ج', 'dżem', 'مربى'],
        ['dzi / dź', 'جيه ناعمة', 'dzień', 'يوم'],
        ['ci / ć', 'تش ناعمة', 'ciasto', 'كعك'],
        ['si / ś', 'ش ناعمة', 'siostra', 'أخت'],
        ['zi / ź', 'ژ ناعمة', 'ziemia', 'أرض'],
        ['ni / ń', 'ني ناعمة', 'nie', 'لا']
      ] },
      { t: 'p', ar: 'لاحظ أن <span class="pl">rz</span> و<span class="pl">ż</span> يُنطقان نفس الصوت تمامًا، وأن <span class="pl">ch</span> و<span class="pl">h</span> أيضًا نفس الصوت. هذا يسهّل القراءة كثيرًا.' },
      { t: 'h', ar: 'ثلاث قواعد قراءة تحلّ لك معظم الصعوبات' },
      { t: 'p', ar: '<b>1) النبر:</b> يقع النبر في البولندية على المقطع <b>قبل الأخير</b> غالبًا: <span class="pl">koBIEta</span> (امرأة)، <span class="pl">roZUmiem</span> (أفهم)، <span class="pl">móWImy</span> (نتكلم).' },
      { t: 'p', ar: '<b>2) الحرف i قبل حرف علة:</b> لا يُنطق «إي» بل يليّن الحرف الذي قبله: <span class="pl">miasto</span> = «مياستو» (مدينة)، <span class="pl">piasek</span> = «پياسك» (رمل)، <span class="pl">nie</span> = «نيه» (لا).' },
      { t: 'p', ar: '<b>3) الحرف المجهور في آخر الكلمة يصبح مهموسًا:</b> <span class="pl">chleb</span> = «خْلېپ» (خبز)، <span class="pl">Bóg</span> = «بوك» (الله)، <span class="pl">teraz</span> = «تېراس» (الآن).' },
      { t: 'h', ar: 'اقرأ هذه الكلمات الآن' },
      { t: 'sent', items: [
        { pl: 'szkoła', tr: 'شكوا', ar: 'مدرسة' },
        { pl: 'czarny', tr: 'تشارني', ar: 'أسود' },
        { pl: 'żółty', tr: 'ژوڤتي', ar: 'أصفر' },
        { pl: 'dzień', tr: 'جييني', ar: 'يوم' },
        { pl: 'miasto', tr: 'مياستو', ar: 'مدينة' },
        { pl: 'pięć', tr: 'پيينتش', ar: 'خمسة' },
        { pl: 'idę', tr: 'إيده', ar: 'أنا أذهب' },
        { pl: 'idą', tr: 'إيدون', ar: 'هم يذهبون' }
      ] }
    ],
    quiz: [
      { t: 'mcq', q: 'كيف تُنطق «żółty» (أصفر)؟', opts: ['زولتي', 'ژوڤتي', 'چولتي'], a: 1, why: 'ż = «ژ»، وó = «أو/ڤ» كما في go، وł = «و». فتصبح «ژوڤتي».' },
      { t: 'mcq', q: 'كيف تُنطق «szkoła» (مدرسة)؟', opts: ['شكوا', 'سكولا', 'ژكوا'], a: 0, why: 'sz = «ش»، وł = «و»: «شكوا».' },
      { t: 'tf', q: 'الحرفان rz و ż يُنطقان نفس الصوت.', a: true, why: 'نعم، كلاهما «ژ». الاختلاف في الكتابة فقط، وهو من بقايا التاريخ.' },
      { t: 'mcq', q: 'في كلمة «ząb» (سن)، كيف تُنطق ą؟', opts: ['أون', 'أوم', 'أو'], a: 1, why: 'ą قبل b تُنطق «أوم»: زومب. قبل p أيضًا «أوم».' },
      { t: 'mcq', q: 'أين يقع النبر في «kobieta» (امرأة)؟', opts: ['المقطع الأول: KO', 'المقطع الثاني: BIE', 'المقطع الأخير: ta'], a: 1, why: 'النبر على المقطع قبل الأخير: ko-BIE-ta.' },
      { t: 'fill', q: 'اكتب الحرف الخاص الذي يُنطق «و»:', answers: ['ł'], why: 'ł = «و»، مثل mały «ماوي».' },
      { t: 'mcq', q: 'كيف تُنطق «chleb» (خبز)؟', opts: ['خْلېب', 'خْلېپ', 'شْلېب'], a: 1, why: 'ch = «خ»، لكن b في آخر الكلمة تُنطق «پ» لأن الحرف المجهور يصبح مهموسًا في النهاية.' },
      { t: 'mcq', q: 'في «miasto» (مدينة)، الحرف i يُنطق:', opts: ['إي واضحة', 'يليّن m فيصير الصوت «مياستو»', 'لا يُنطق أبدًا'], a: 1, why: 'i قبل حرف علة لا يُنطق «إي» بل يليّن الحرف السابق: «مياستو».' }
    ]
  }]
}

,
/* ============================ الوحدة 3 ============================ */
{
  id: 'a0-u3',
  title: 'التحيات',
  desc: 'كيف تحيّي، تشكر، تعتذر، وتودّع، بالرسمي وغير الرسمي',
  icon: 'cards',
  words: [
    { id: 'w_czesc', pl: 'cześć', ar: 'مرحبًا / سلام', tr: 'تشيشتش', pos: 'تحية', ex: 'Cześć, jak się masz?', exTr: 'تشيشتش، ياك شيە ماش؟', exAr: 'مرحبًا، كيف حالك؟', topic: 'التحيات' },
    { id: 'w_dzien_dobry', pl: 'dzień dobry', ar: 'صباح الخير / نهارك سعيد', tr: 'جييني دوبري', pos: 'تحية', ex: 'Dzień dobry, proszę pana.', exTr: 'جييني دوبري، پروشې پانا.', exAr: 'صباح الخير يا سيدي.', topic: 'التحيات' },
    { id: 'w_dobry_wieczor', pl: 'dobry wieczór', ar: 'مساء الخير', tr: 'دوبري ڤيېتشور', pos: 'تحية', ex: 'Dobry wieczór, miło mi.', exTr: 'دوبري ڤيېتشور، ميوو مي.', exAr: 'مساء الخير، سعيد بلقائك.', topic: 'التحيات' },
    { id: 'w_dobranoc', pl: 'dobranoc', ar: 'تصبح على خير', tr: 'دوبرانوتس', pos: 'تحية', ex: 'Dobranoc, do jutra!', exTr: 'دوبرانوتس، دو يوتْرا!', exAr: 'تصبح على خير، إلى الغد!', topic: 'التحيات' },
    { id: 'w_do_widzenia', pl: 'do widzenia', ar: 'إلى اللقاء (رسمي)', tr: 'دو ڤيدزينيا', pos: 'تحية', ex: 'Do widzenia, dziękuję za wszystko.', exTr: 'دو ڤيدزينيا، جينكويې ڤا فشيستكو.', exAr: 'إلى اللقاء، شكرًا على كل شيء.', topic: 'التحيات' },
    { id: 'w_do_zobaczenia', pl: 'do zobaczenia', ar: 'أراك لاحقًا', tr: 'دو زوباتشينيا', pos: 'تحية', ex: 'Do zobaczenia jutro!', exTr: 'دو زوباتشينيا يوتْرو!', exAr: 'أراك غدًا!', topic: 'التحيات' },
    { id: 'w_na_razie', pl: 'na razie', ar: 'سلام (غير رسمي)', tr: 'نا رازيې', pos: 'تحية', ex: 'Na razie, trzymaj się!', exTr: 'نا رازيې، تشيماي شيە!', exAr: 'سلام، اعتنِ بنفسك!', topic: 'التحيات' },
    { id: 'w_prosze', pl: 'proszę', ar: 'من فضلك / تفضل / العفو', tr: 'پروشې', pos: 'عبارة', ex: 'Proszę, to dla ciebie.', exTr: 'پروشې، تو دلا تشيېبيې.', exAr: 'تفضل، هذا لك.', topic: 'التحيات' },
    { id: 'w_dziekuje', pl: 'dziękuję', ar: 'شكرًا', tr: 'جينكويې', pos: 'عبارة', ex: 'Dziękuję bardzo!', exTr: 'جينكويې بارجۆ.', exAr: 'شكرًا جزيلًا!', topic: 'التحيات' },
    { id: 'w_przepraszam', pl: 'przepraszam', ar: 'آسف / عفوًا / المعذرة', tr: 'پژېپراشام', pos: 'عبارة', ex: 'Przepraszam, nie rozumiem.', exTr: 'پژېپراشام، نيې روزوميېم.', exAr: 'عفوًا، لا أفهم.', topic: 'التحيات' },
    { id: 'w_tak', pl: 'tak', ar: 'نعم', tr: 'تاك', pos: 'عبارة', ex: 'Tak, oczywiście.', exTr: 'تاك، أوتشيڤيېشچيې.', exAr: 'نعم، بالتأكيد.', topic: 'التحيات' },
    { id: 'w_nie', pl: 'nie', ar: 'لا', tr: 'نيې', pos: 'عبارة', ex: 'Nie, dziękuję.', exTr: 'نيې، جينكويې.', exAr: 'لا، شكرًا.', topic: 'التحيات' },
    { id: 'w_jak_sie_masz', pl: 'jak się masz?', ar: 'كيف حالك؟ (غير رسمي)', tr: 'ياك شيە ماش؟', pos: 'عبارة', ex: 'Cześć! Jak się masz?', exTr: 'تشيشتش! ياك شيە ماش؟', exAr: 'مرحبًا! كيف حالك؟', topic: 'التحيات' },
    { id: 'w_dobrze', pl: 'dobrze', ar: 'بخير / جيدًا', tr: 'دوبژې', pos: 'ظرف', ex: 'Dobrze, dziękuję. A ty?', exTr: 'دوبژې، جينكويې. آ تي؟', exAr: 'بخير، شكرًا. وأنت؟', topic: 'التحيات' },
    { id: 'w_milo_mi', pl: 'miło mi', ar: 'سعيد بلقائك', tr: 'ميوو مي', pos: 'عبارة', ex: 'Miło mi cię poznać.', exTr: 'ميوو مي تشيە پوزناتش.', exAr: 'سعيد بمعرفتك.', topic: 'التحيات' },
    { id: 'w_smacznego', pl: 'smacznego', ar: 'بالهناء والشفاء', tr: 'سماتشنېگو', pos: 'عبارة', ex: 'Smacznego!', exTr: 'سماتشنېگو!', exAr: 'بالهناء والشفاء!', topic: 'التحيات' },
    { id: 'w_na_zdrowie', pl: 'na zdrowie', ar: 'في صحتك (عند الشرب أو العطس)', tr: 'نا زدروڤيې', pos: 'عبارة', ex: 'Na zdrowie!', exTr: 'نا زدروڤيې!', exAr: 'في صحتك!', topic: 'التحيات' },
    { id: 'w_nie_rozumiem', pl: 'nie rozumiem', ar: 'لا أفهم', tr: 'نيې روزوميېم', pos: 'عبارة', ex: 'Przepraszam, nie rozumiem po polsku.', exTr: 'پژېپراشام، نيې روزوميېم پو پولسكو.', exAr: 'عفوًا، لا أفهم البولندية.', topic: 'التحيات' },
    { id: 'w_co_slychac', pl: 'co słychać?', ar: 'ما الأخبار؟', tr: 'تسو سْڤېخاش؟', pos: 'عبارة', ex: 'Co słychać u ciebie?', exTr: 'تسو سْڤېخاش أو تشيېبيې؟', exAr: 'ما أخبارك؟', topic: 'التحيات' }
  ],
  lessons: [{
    id: 'a0-u3-l1',
    title: 'التحيات والكلمات المهذبة',
    goal: 'تحيّي الناس في الصباح والمساء، تشكر وتعتذر، وتعرف متى تستخدم الرسمي ومتى تستخدم غير الرسمي.',
    minutes: 18,
    blocks: [
      { t: 'p', ar: 'أول شيء يجب أن تعرفه: البولنديون يفرّقون بين <b>التحية غير الرسمية</b> مع الأصدقاء والعائلة، و<b>التحية الرسمية</b> مع الغرباء وفي العمل والمتاجر والدوائر الحكومية.' },
      { t: 'words', ids: ['w_czesc', 'w_dzien_dobry', 'w_dobry_wieczor', 'w_dobranoc', 'w_do_widzenia', 'w_do_zobaczenia', 'w_na_razie'] },
      { t: 'note', ar: '<b>مهم:</b> <span class="pl">cześć</span> تُستخدم فقط مع من تعرفه جيدًا. مع الغرباء أو في محل أو مكتب قل <span class="pl">dzień dobry</span>. الخطأ الشائع أن يقول المبتدئ «تشيشتش» للجميع، وهذا يبدو غير مهذب في بولندا.' },
      { t: 'h', ar: 'أي تحية في أي وقت؟' },
      { t: 'table', head: ['الوقت', 'التحية', 'الترجمة'], rows: [
        ['من الصباح إلى المساء', '<span class="pl">Dzień dobry</span>', 'نهارك سعيد (تُستخدم حتى قبل الغروب)'],
        ['بعد الغروب', '<span class="pl">Dobry wieczór</span>', 'مساء الخير'],
        ['قبل النوم فقط', '<span class="pl">Dobranoc</span>', 'تصبح على خير'],
        ['عند الوداع', '<span class="pl">Do widzenia</span>', 'إلى اللقاء (رسمي)'],
        ['عند الوداع بين الأصدقاء', '<span class="pl">Na razie / Do zobaczenia</span>', 'سلام / أراك لاحقًا']
      ] },
      { t: 'h', ar: 'الكلمات المهذبة التي تستخدمها كل يوم' },
      { t: 'words', ids: ['w_prosze', 'w_dziekuje', 'w_przepraszam', 'w_tak', 'w_nie', 'w_milo_mi', 'w_smacznego', 'w_na_zdrowie'] },
      { t: 'p', ar: 'كلمة <span class="pl">proszę</span> سحرية في البولندية: تعني «من فضلك» حين تطلب، و«تفضل» حين تعطي شيئًا، و«العفو» حين يجيب أحدهم شكرك. و<span class="pl">dziękuję</span> تعني «شكرًا».' },
      { t: 'h', ar: 'كيف تسأل عن الحال وتجيب' },
      { t: 'words', ids: ['w_jak_sie_masz', 'w_dobrze', 'w_co_slychac'] },
      { t: 'p', ar: 'مع شخص أكبر أو في موقف رسمي لا تقل <span class="pl">jak się masz?</span> بل: <span class="pl">Jak się pan ma?</span> (لمخاطبة رجل) أو <span class="pl">Jak się pani ma?</span> (لمخاطبة امرأة). كلمة <span class="pl">pan</span> تعني «سيد/أنت» للرجل، و<span class="pl">pani</span> للسيدة.' },
      { t: 'h', ar: 'جمل كاملة لتستخدمها اليوم' },
      { t: 'sent', items: [
        { pl: 'Dzień dobry, jak się pan ma?', tr: 'جييني دوبري، ياك شيە پان ما؟', ar: 'صباح الخير، كيف حالك يا سيدي؟' },
        { pl: 'Cześć! Jak się masz?', tr: 'تشيشتش! ياك شيە ماش؟', ar: 'مرحبًا! كيف حالك؟' },
        { pl: 'Dobrze, dziękuję. A ty?', tr: 'دوبژې، جينكويې. آ تي؟', ar: 'بخير، شكرًا. وأنت؟' },
        { pl: 'Przepraszam, nie rozumiem.', tr: 'پژېپراشام، نيې روزوميېم.', ar: 'عفوًا، لا أفهم.' },
        { pl: 'Czy mówisz po arabsku?', tr: 'تشي موڤيش پو اراپسكو؟', ar: 'هل تتحدث العربية؟' },
        { pl: 'Do widzenia! Miłego dnia!', tr: 'دو ڤيدزينيا! ميوېگو دنيا!', ar: 'إلى اللقاء! يومًا سعيدًا!' }
      ] },
      { t: 'note', ar: 'عبارة <span class="pl">Czy mówisz po arabsku?</span> ستنقذك كثيرًا في أول أسابيعك في بولندا. وإذا لم يفهم أحدهم بولنديتك، قل ببساطة: <span class="pl">Przepraszam, nie mówię po polsku</span> (عفوًا، لا أتحدث البولندية).' }
    ],
    quiz: [
      { t: 'mcq', q: 'تدخل محلًا في الصباح. ماذا تقول؟', opts: ['Cześć!', 'Dzień dobry!', 'Dobranoc!'], a: 1, why: 'مع الغرباء وفي الأماكن العامة تُستخدم «Dzień dobry». أما «Cześć» فتُقال للأصدقاء فقط.', ref: ['w_dzien_dobry'] },
      { t: 'mcq', q: 'ما معنى «dziękuję»؟', opts: ['من فضلك', 'شكرًا', 'آسف'], a: 1, why: 'dziękuję = شكرًا. و«من فضلك» هي proszę.', ref: ['w_dziekuje'] },
      { t: 'mcq', q: 'متى تقول «Dobranoc»؟', opts: ['في الصباح', 'عند دخول متجر', 'قبل النوم'], a: 2, why: 'Dobranoc = تصبح على خير، وتُقال قبل النوم فقط، لا عند الوداع العادي.', ref: ['w_dobranoc'] },
      { t: 'tf', q: 'كلمة «proszę» يمكن أن تعني «تفضل» عند إعطاء شيء، و«العفو» بعد الشكر.', a: true, why: 'نعم، proszę متعددة الاستخدام: من فضلك، تفضل، العفو.', ref: ['w_prosze'] },
      { t: 'mcq', q: 'كيف تقول «لا أفهم»؟', opts: ['Nie wiem', 'Nie rozumiem', 'Nie mówię'], a: 1, why: 'nie rozumiem = لا أفهم. أما nie wiem = لا أعرف، وnie mówię = لا أتحدث.', ref: ['w_nie_rozumiem'] },
      { t: 'mcq', q: 'شخص قال لك «Dziękuję». بماذا ترد؟', opts: ['Proszę bardzo', 'Dobranoc', 'Cześć'], a: 0, why: 'الرد المعتاد على الشكر هو «Proszę bardzo» (العفو / على الرحب).', ref: ['w_prosze'] },
      { t: 'order', q: 'رتّب الكلمات لتكوين جملة «إلى اللقاء، يومًا سعيدًا»:', tokens: ['Do', 'widzenia', 'Miłego', 'dnia'], answer: 'Do widzenia Miłego dnia', why: 'Do widzenia = إلى اللقاء، وMiłego dnia = يومًا سعيدًا.' },
      { t: 'listen', q: 'استمع، ثم اختر المعنى الصحيح:', say: 'przepraszam', opts: ['شكرًا', 'عفوًا / آسف', 'نعم'], a: 1, why: 'przepraszam = عفوًا / آسف / المعذرة.', ref: ['w_przepraszam'] }
    ]
  }]
},

/* ============================ الوحدة 4 ============================ */
{
  id: 'a0-u4',
  title: 'التعارف',
  desc: 'تقدّم نفسك: اسمك، بلدك، مكان سكنك، وعمرك',
  icon: 'cards',
  words: [
    { id: 'w_nazywac_sie', pl: 'nazywać się', ar: 'أن يُسمّى / يُدعى', tr: 'نازيڤاتش شيە', pos: 'فعل', ex: 'Jak się nazywasz?', exTr: 'ياك شيە نازيڤاش؟', exAr: 'ما اسمك؟', topic: 'التعارف' },
    { id: 'w_imie', pl: 'imię', ar: 'الاسم الأول', tr: 'إيميې', pos: 'اسم', g: 'محايد', pl2: 'imiona', ex: 'Moje imię to Farha.', exTr: 'مويې إيميې تو فارحا.', exAr: 'اسمي الأول فرحة.', topic: 'التعارف' },
    { id: 'w_nazwisko', pl: 'nazwisko', ar: 'اسم العائلة', tr: 'نازڤيسكو', pos: 'اسم', g: 'محايد', pl2: 'nazwiska', ex: 'Jakie ma pan nazwisko?', exTr: 'ياكيې ما پان نازڤيسكو؟', exAr: 'ما اسم عائلتك يا سيدي؟', topic: 'التعارف' },
    { id: 'w_skad_jestes', pl: 'skąd jesteś?', ar: 'من أين أنت؟', tr: 'سكونت يېستېش؟', pos: 'عبارة', ex: 'Skąd jesteś? Z Egiptu?', exTr: 'سكونت يېستېش؟ زې إېگيپتو؟', exAr: 'من أين أنت؟ من مصر؟', topic: 'التعارف' },
    { id: 'w_jestem_z', pl: 'jestem z…', ar: 'أنا من…', tr: 'يېستېم زې…', pos: 'عبارة', ex: 'Jestem z Egiptu.', exTr: 'يېستېم زې إېگيپتو.', exAr: 'أنا من مصر.', topic: 'التعارف' },
    { id: 'w_mieszkac', pl: 'mieszkać', ar: 'أن يسكن', tr: 'ميېشكاتش', pos: 'فعل', ex: 'Mieszkam w Polsce.', exTr: 'ميېشكام ڤې پولسې.', exAr: 'أسكن في بولندا.', topic: 'التعارف' },
    { id: 'w_gdzie_mieszkasz', pl: 'gdzie mieszkasz?', ar: 'أين تسكن؟', tr: 'گجيې ميېشكاش؟', pos: 'عبارة', ex: 'Gdzie mieszkasz w Polsce?', exTr: 'گجيې ميېشكاش ڤې پولسې؟', exAr: 'أين تسكن في بولندا؟', topic: 'التعارف' },
    { id: 'w_ile_masz_lat', pl: 'ile masz lat?', ar: 'كم عمرك؟', tr: 'إيلې ماش لات؟', pos: 'عبارة', ex: 'Ile masz lat?', exTr: 'إيلې ماش لات؟', exAr: 'كم عمرك؟', topic: 'التعارف' },
    { id: 'w_rok', pl: 'rok', ar: 'سنة', tr: 'روك', pos: 'اسم', g: 'مذكر', pl2: 'lata', ex: 'Mam dwadzieścia cztery lata.', exTr: 'مام دڤاجيېشچا تشتېري لاتا.', exAr: 'عمري أربع وعشرون سنة.', topic: 'التعارف' },
    { id: 'w_polska', pl: 'Polska', ar: 'بولندا', tr: 'پولسكا', pos: 'اسم', g: 'مؤنث', ex: 'Polska jest dużym krajem.', exTr: 'پولسكا يېست دوشيم كرايېم.', exAr: 'بولندا بلد كبير.', topic: 'التعارف' },
    { id: 'w_egipt', pl: 'Egipt', ar: 'مصر', tr: 'إېگيپت', pos: 'اسم', g: 'مذكر', ex: 'Egipt jest w Afryce.', exTr: 'إېگيپت يېست ڤې اڤريتسې.', exAr: 'مصر في أفريقيا.', topic: 'التعارف' },
    { id: 'w_kraj', pl: 'kraj', ar: 'بلد', tr: 'كراي', pos: 'اسم', g: 'مذكر', pl2: 'kraje', ex: 'Z którego kraju jesteś?', exTr: 'زې كتورېگو كرايو يېستېش؟', exAr: 'من أي بلد أنت؟', topic: 'التعارف' },
    { id: 'w_polak', pl: 'Polak', ar: 'بولندي (رجل)', tr: 'پولاك', pos: 'اسم', g: 'مذكر', pl2: 'Polacy', ex: 'Mój mąż jest Polakiem.', exTr: 'موي مونژ يېست پولاكيېم.', exAr: 'زوجي بولندي.', topic: 'التعارف' },
    { id: 'w_polka', pl: 'Polka', ar: 'بولندية (امرأة)', tr: 'پولكا', pos: 'اسم', g: 'مؤنث', pl2: 'Polki', ex: 'Ona jest Polką.', exTr: 'أونا يېست پولكون.', exAr: 'هي بولندية.', topic: 'التعارف' },
    { id: 'w_arab', pl: 'Arab', ar: 'عربي (رجل)', tr: 'آراپ', pos: 'اسم', g: 'مذكر', pl2: 'Arabowie', ex: 'Jestem Arabem.', exTr: 'يېستېم آرابيېم.', exAr: 'أنا عربي.', topic: 'التعارف' },
    { id: 'w_arabka', pl: 'Arabka', ar: 'عربية (امرأة)', tr: 'آراپكا', pos: 'اسم', g: 'مؤنث', pl2: 'Arabki', ex: 'Jestem Arabką z Egiptu.', exTr: 'يېستېم آراپكون زې إېگيپتو.', exAr: 'أنا عربية من مصر.', topic: 'التعارف' },
    { id: 'w_to_jest', pl: 'to jest', ar: 'هذا / هذه', tr: 'تو يېست', pos: 'عبارة', ex: 'To jest mój dom.', exTr: 'تو يېست موي دوم.', exAr: 'هذا بيتي.', topic: 'التعارف' },
    { id: 'w_milo_poznac', pl: 'miło cię poznać', ar: 'سعيد بمعرفتك', tr: 'ميوو تشيە پوزناتش', pos: 'عبارة', ex: 'Miło cię poznać!', exTr: 'ميوو تشيە پوزناتش!', exAr: 'سعيد بمعرفتك!', topic: 'التعارف' }
  ],
  lessons: [{
    id: 'a0-u4-l1',
    title: 'من أنا؟ تقديم نفسك',
    goal: 'تقول اسمك وبلدك ومكان سكنك وعمرك، وتسأل غيرك الأسئلة نفسها بالرسمي وغير الرسمي.',
    minutes: 20,
    blocks: [
      { t: 'p', ar: 'التعريف بالنفس في البولندية يتبع ثلاثة قوالب ثابتة. احفظها كما هي في البداية، ثم ستفهم قواعدها في المستويات التالية.' },
      { t: 'h', ar: '1) الاسم' },
      { t: 'words', ids: ['w_nazywac_sie', 'w_imie', 'w_nazwisko'] },
      { t: 'table', head: ['السؤال', 'الترجمة', 'الجواب'], rows: [
        ['<span class="pl">Jak się nazywasz?</span>', 'ما اسمك؟ (غير رسمي)', '<span class="pl">Nazywam się Farha.</span> = اسمي فرحة'],
        ['<span class="pl">Jak się pan nazywa?</span>', 'ما اسمك يا سيدي؟ (رسمي)', '<span class="pl">Nazywam się…</span>'],
        ['<span class="pl">Jak się pani nazywa?</span>', 'ما اسمك يا سيدتي؟ (رسمي)', '<span class="pl">Nazywam się…</span>'],
        ['<span class="pl">Jak masz na imię?</span>', 'ما اسمك الأول؟', '<span class="pl">Mam na imię Farha.</span>']
      ] },
      { t: 'h', ar: '2) البلد ومكان السكن' },
      { t: 'words', ids: ['w_skad_jestes', 'w_jestem_z', 'w_mieszkac', 'w_gdzie_mieszkasz', 'w_polska', 'w_egipt', 'w_kraj'] },
      { t: 'note', ar: 'لاحظ التغيير في نهاية اسم البلد: <span class="pl">Egipt</span> تصبح <span class="pl">z Egiptu</span> (من مصر)، و<span class="pl">Polska</span> تصبح <span class="pl">z Polski</span> (من بولندا). وللإقامة: <span class="pl">w Polsce</span> (في بولندا)، <span class="pl">w Egipcie</span> (في مصر). هذه تُسمى «الحالات» وسنشرحها بالتفصيل في المستوى A2، لكنك تحتاج هذه الصيغ الجاهزة من الآن.' },
      { t: 'h', ar: '3) العمر — قاعدة مهمة' },
      { t: 'words', ids: ['w_ile_masz_lat', 'w_rok'] },
      { t: 'table', head: ['العمر', 'الصيغة', 'مثال'], rows: [
        ['1', '<span class="pl">rok</span>', '<span class="pl">Mam rok.</span>'],
        ['2 – 4', '<span class="pl">lata</span>', '<span class="pl">Mam trzy lata.</span> = عمري 3 سنوات'],
        ['5 – 21', '<span class="pl">lat</span>', '<span class="pl">Mam dwadzieścia lat.</span> = عمري 20 سنة'],
        ['22, 23, 24', '<span class="pl">lata</span>', '<span class="pl">Mam dwadzieścia cztery lata.</span>']
      ] },
      { t: 'h', ar: 'من أنت؟ الجنسيات' },
      { t: 'words', ids: ['w_polak', 'w_polka', 'w_arab', 'w_arabka', 'w_to_jest', 'w_milo_poznac'] },
      { t: 'p', ar: 'للجنسية صيغتان: للمرأة تنتهي غالبًا بـ <span class="pl">-ka</span>: <span class="pl">Polak / Polka</span>، <span class="pl">Arab / Arabka</span>، <span class="pl">Egipcjanin / Egipcjanka</span>.' },
      { t: 'h', ar: 'حوار كامل: تعرّف بين شخصين' },
      { t: 'sent', items: [
        { pl: 'Dzień dobry! Jak się nazywasz?', tr: 'جييني دوبري! ياك شيە نازيڤاش؟', ar: 'صباح الخير! ما اسمك؟' },
        { pl: 'Nazywam się Farha. A ty?', tr: 'نازيڤام شيە فارحا. آ تي؟', ar: 'اسمي فرحة. وأنت؟' },
        { pl: 'Jestem Ahmed. Skąd jesteś?', tr: 'يېستېم أحمېد. سكونت يېستېش؟', ar: 'أنا أحمد. من أين أنت؟' },
        { pl: 'Jestem z Egiptu, ale mieszkam w Polsce.', tr: 'يېستېم زې إېگيپتو، آلې ميېشكام ڤې پولسې.', ar: 'أنا من مصر، لكن أسكن في بولندا.' },
        { pl: 'Gdzie dokładnie mieszkasz?', tr: 'گجيې دوكلادنيې ميېشكاش؟', ar: 'أين تسكن بالتحديد؟' },
        { pl: 'Mieszkam w Gdańsku.', tr: 'ميېشكام ڤې گدانسكو.', ar: 'أسكن في غدانسك.' },
        { pl: 'Miło cię poznać!', tr: 'ميوو تشيە پوزناتش!', ar: 'سعيد بمعرفتك!' }
      ] }
    ],
    quiz: [
      { t: 'mcq', q: 'كيف تسأل شخصًا بشكل غير رسمي «ما اسمك؟»', opts: ['Jak się pan nazywa?', 'Jak się nazywasz?', 'Jak masz lat?'], a: 1, why: 'الصيغة غير الرسمية تنتهي بـ -sz: Jak się nazywasz? أما «Jak się pan nazywa?» فرسمية.', ref: ['w_nazywac_sie'] },
      { t: 'mcq', q: '«أنا من مصر» بالبولندية:', opts: ['Jestem z Egiptu', 'Jestem w Egipcie', 'Jestem Egipt'], a: 0, why: '«من» = z + Egiptu. أما «w Egipcie» فتعني «في مصر».', ref: ['w_jestem_z'] },
      { t: 'mcq', q: '«أسكن في بولندا»:', opts: ['Mieszkam z Polski', 'Mieszkam w Polsce', 'Mieszkam Polsce'], a: 1, why: 'مكان السكن يحتاج w + الصيغة المحلية: w Polsce.', ref: ['w_mieszkac'] },
      { t: 'mcq', q: 'عمرك 24 سنة. كيف تقولها؟', opts: ['Mam dwadzieścia cztery lata', 'Mam dwadzieścia cztery lat', 'Mam dwadzieścia cztery rok'], a: 0, why: 'الأعداد 2-4 (وما ينتهي بها مثل 22-24) تأخذ «lata».', ref: ['w_rok'] },
      { t: 'mcq', q: 'امرأة بولندية تُسمى:', opts: ['Polak', 'Polka', 'Polski'], a: 1, why: 'المؤنث يضيف -ka: Polka. وPolski هي صفة «بولندي» للمذكر.', ref: ['w_polka'] },
      { t: 'fill', q: 'أكمل: Jestem ___ Egiptu. (أنا من مصر)', answers: ['z'], why: 'حرف الجر z يعني «من»، ويأتي مع الصيغة Egiptu.' },
      { t: 'order', q: 'رتّب: «اسمي فرحة»', tokens: ['Nazywam', 'się', 'Farha'], answer: 'Nazywam się Farha', why: 'الفعل nazywać się يحتاج الضمير się دائمًا: Nazywam się Farha.', ref: ['w_nazywac_sie'] },
      { t: 'listen', q: 'استمع واختر المعنى:', say: 'Miło cię poznać', opts: ['سعيد بمعرفتك', 'إلى اللقاء', 'كم عمرك؟'], a: 0, why: 'Miło cię poznać = سعيد بمعرفتك.', ref: ['w_milo_poznac'] }
    ]
  }]
},

/* ============================ الوحدة 5 ============================ */
{
  id: 'a0-u5',
  title: 'الأرقام',
  desc: 'من صفر إلى مئة وألف، والأرقام في المال والعمر',
  icon: 'cards',
  words: [
    { id: 'w_zero', pl: 'zero', ar: 'صفر', tr: 'زېرو', pos: 'عدد', ex: 'Zero stopni na dworze.', exTr: 'زېرو ستوپني نا دڤوژې.', exAr: 'صفر درجة في الخارج.', topic: 'الأرقام' },
    { id: 'w_jeden', pl: 'jeden', ar: 'واحد', tr: 'يېدېن', pos: 'عدد', ex: 'Mam jeden telefon.', exTr: 'مام يېدېن تېلېفون.', exAr: 'لدي هاتف واحد.', topic: 'الأرقام' },
    { id: 'w_dwa', pl: 'dwa', ar: 'اثنان', tr: 'دڤا', pos: 'عدد', ex: 'Mam dwa koty.', exTr: 'مام دڤا كوتي.', exAr: 'لدي قطتان.', topic: 'الأرقام' },
    { id: 'w_trzy', pl: 'trzy', ar: 'ثلاثة', tr: 'تشي', pos: 'عدد', ex: 'Trzy kawy, proszę.', exTr: 'تشي كاڤي، پروشې.', exAr: 'ثلاث قهوات، من فضلك.', topic: 'الأرقام' },
    { id: 'w_cztery', pl: 'cztery', ar: 'أربعة', tr: 'تشتېري', pos: 'عدد', ex: 'Mamy cztery pokoje.', exTr: 'مامي تشتېري پوكويې.', exAr: 'لدينا أربع غرف.', topic: 'الأرقام' },
    { id: 'w_piec', pl: 'pięć', ar: 'خمسة', tr: 'پيينتش', pos: 'عدد', ex: 'Pięć minut, proszę.', exTr: 'پيينتش مينوت، پروشې.', exAr: 'خمس دقائق، من فضلك.', topic: 'الأرقام' },
    { id: 'w_szesc', pl: 'sześć', ar: 'ستة', tr: 'شېشچ', pos: 'عدد', ex: 'Sześć jajek.', exTr: 'شېشچ يايېك.', exAr: 'ست بيضات.', topic: 'الأرقام' },
    { id: 'w_siedem', pl: 'siedem', ar: 'سبعة', tr: 'شيېدېم', pos: 'عدد', ex: 'Siedem dni w tygodniu.', exTr: 'شيېدېم دني ڤې تيگودنيو.', exAr: 'سبعة أيام في الأسبوع.', topic: 'الأرقام' },
    { id: 'w_osiem', pl: 'osiem', ar: 'ثمانية', tr: 'أوشيېم', pos: 'عدد', ex: 'Osiem godzin.', exTr: 'أوشيېم گودجين.', exAr: 'ثماني ساعات.', topic: 'الأرقام' },
    { id: 'w_dziewiec', pl: 'dziewięć', ar: 'تسعة', tr: 'جيېڤيېنچ', pos: 'عدد', ex: 'Dziewięć lat.', exTr: 'جيېڤيېنچ لات.', exAr: 'تسع سنوات.', topic: 'الأرقام' },
    { id: 'w_dziesiec', pl: 'dziesięć', ar: 'عشرة', tr: 'جيېشيېنچ', pos: 'عدد', ex: 'Dziesięć złotych.', exTr: 'جيېشيېنچ زْڤوتِخ.', exAr: 'عشرة زلوتي.', topic: 'الأرقام' },
    { id: 'w_jedenascie', pl: 'jedenaście', ar: 'أحد عشر', tr: 'يېدېناشچې', pos: 'عدد', ex: 'Jedenaście osób.', exTr: 'يېدېناشچې أوسوپ.', exAr: 'أحد عشر شخصًا.', topic: 'الأرقام' },
    { id: 'w_dwanascie', pl: 'dwanaście', ar: 'اثنا عشر', tr: 'دڤاناشچې', pos: 'عدد', ex: 'Dwanaście miesięcy.', exTr: 'دڤاناشچې ميېشيېنتسي.', exAr: 'اثنا عشر شهرًا.', topic: 'الأرقام' },
    { id: 'w_dwadziescia', pl: 'dwadzieścia', ar: 'عشرون', tr: 'دڤاجيېشچا', pos: 'عدد', ex: 'Mam dwadzieścia lat.', exTr: 'مام دڤاجيېشچا لات.', exAr: 'عمري عشرون سنة.', topic: 'الأرقام' },
    { id: 'w_trzydziesci', pl: 'trzydzieści', ar: 'ثلاثون', tr: 'تشيجيېشچي', pos: 'عدد', ex: 'Trzydzieści minut.', exTr: 'تشيجيېشچي مينوت.', exAr: 'ثلاثون دقيقة.', topic: 'الأرقام' },
    { id: 'w_sto', pl: 'sto', ar: 'مئة', tr: 'ستو', pos: 'عدد', ex: 'Sto złotych.', exTr: 'ستو زْڤوتِخ.', exAr: 'مئة زلوتي.', topic: 'الأرقام' },
    { id: 'w_tysiac', pl: 'tysiąc', ar: 'ألف', tr: 'تيسيونتس', pos: 'عدد', ex: 'Tysiąc osób.', exTr: 'تيسيونتس أوسوپ.', exAr: 'ألف شخص.', topic: 'الأرقام' },
    { id: 'w_ile_kosztuje', pl: 'ile to kosztuje?', ar: 'كم يكلف هذا؟', tr: 'إيلې تو كوشتويې؟', pos: 'عبارة', ex: 'Ile to kosztuje?', exTr: 'إيلې تو كوشتويې؟', exAr: 'كم يكلف هذا؟', topic: 'الأرقام' },
    { id: 'w_zloty', pl: 'złoty', ar: 'زلوتي (عملة بولندا)', tr: 'زْڤوتي', pos: 'اسم', g: 'مذكر', pl2: 'złote / złotych', ex: 'To kosztuje dziesięć złotych.', exTr: 'تو كوشتويې جيېشيېنچ زْڤوتِخ.', exAr: 'هذا يكلف عشرة زلوتي.', topic: 'الأرقام' }
  ],
  lessons: [{
    id: 'a0-u5-l1',
    title: 'الأرقام من 0 إلى 1000',
    goal: 'تعدّ وتقرأ الأرقام، تسأل عن السعر، وتفهم الأرقام في المتجر.',
    minutes: 20,
    blocks: [
      { t: 'p', ar: 'الأرقام من أهم ما تتعلمه أولًا: ستستخدمها في المتجر، وفي العمر، وفي المواعيد، وفي رقم الهاتف. لنبدأ من الصفر.' },
      { t: 'h', ar: 'من 0 إلى 10' },
      { t: 'words', ids: ['w_zero', 'w_jeden', 'w_dwa', 'w_trzy', 'w_cztery', 'w_piec', 'w_szesc', 'w_siedem', 'w_osiem', 'w_dziewiec', 'w_dziesiec'] },
      { t: 'h', ar: 'من 11 إلى 19 — النمط سهل' },
      { t: 'p', ar: 'كل الأعداد من 11 إلى 19 تنتهي بـ <b>-naście</b>، والجذر هو الرقم نفسه: <span class="pl">jeden → jedenaście</span>، <span class="pl">dwa → dwanaście</span>، <span class="pl">trzy → trzynaście</span>، <span class="pl">cztery → czternaście</span>، <span class="pl">pięć → piętnaście</span>، <span class="pl">sześć → szesnaście</span>، <span class="pl">siedem → siedemnaście</span>، <span class="pl">osiem → osiemnaście</span>، <span class="pl">dziewięć → dziewiętnaście</span>.' },
      { t: 'sent', items: [
        { pl: 'jedenaście', tr: 'يېدېناشچې', ar: '11' },
        { pl: 'dwanaście', tr: 'دڤاناشچې', ar: '12' },
        { pl: 'trzynaście', tr: 'تشيناشچې', ar: '13' },
        { pl: 'czternaście', tr: 'تشتېرناشچې', ar: '14' },
        { pl: 'piętnaście', tr: 'پيېنتناشچې', ar: '15' },
        { pl: 'szesnaście', tr: 'شېسناشچې', ar: '16' },
        { pl: 'siedemnaście', tr: 'شيېدېمناشچې', ar: '17' },
        { pl: 'osiemnaście', tr: 'أوشيېمناشچې', ar: '18' },
        { pl: 'dziewiętnaście', tr: 'جيېڤيېنتناشچې', ar: '19' }
      ] },
      { t: 'h', ar: 'العشرات والمئات' },
      { t: 'table', head: ['الرقم', 'بولندي', 'النطق'], rows: [
        ['20', '<span class="pl">dwadzieścia</span>', 'دڤاجيېشچا'],
        ['30', '<span class="pl">trzydzieści</span>', 'تشيجيېشچي'],
        ['40', '<span class="pl">czterdzieści</span>', 'تشتېرجيېشچي'],
        ['50', '<span class="pl">pięćdziesiąt</span>', 'پيينچجيېشونت'],
        ['60', '<span class="pl">sześćdziesiąt</span>', 'شېشچجيېشونت'],
        ['70', '<span class="pl">siedemdziesiąt</span>', 'شيېدېمجيېشونت'],
        ['80', '<span class="pl">osiemdziesiąt</span>', 'أوشيېمجيېشونت'],
        ['90', '<span class="pl">dziewięćdziesiąt</span>', 'جيېڤيېنچجيېشونت'],
        ['100', '<span class="pl">sto</span>', 'ستو'],
        ['1000', '<span class="pl">tysiąc</span>', 'تيسيونتس']
      ] },
      { t: 'p', ar: 'لتكوين رقم مثل 24: العشرات ثم الآحاد بمسافة: <span class="pl">dwadzieścia cztery</span> = 24. ومثل 47: <span class="pl">czterdzieści siedem</span> = 47.' },
      { t: 'h', ar: 'الأرقام في المال' },
      { t: 'words', ids: ['w_zloty', 'w_ile_kosztuje'] },
      { t: 'table', head: ['المبلغ', 'الصيغة الصحيحة', 'السبب'], rows: [
        ['1', '<span class="pl">jeden złoty</span>', 'مفرد مذكر'],
        ['2 – 4', '<span class="pl">dwa złote</span>', 'صيغة الجمع للقليل'],
        ['5 وأكثر', '<span class="pl">pięć złotych</span>', 'صيغة الجمع للكثير'],
        ['عشرات مثل 10, 20', '<span class="pl">dziesięć złotych</span>', 'صيغة الجمع للكثير']
      ] },
      { t: 'note', ar: 'ستسمع في المتجر: <span class="pl">To kosztuje dwadzieścia złotych</span> (هذا يكلف عشرين زلوتي)، و<span class="pl">Ile to kosztuje?</span> (كم يكلف؟). وللسؤال عن مبلغ أدق: <span class="pl">Ile płacę?</span> (كم أدفع؟).' },
      { t: 'h', ar: 'جمل بالأرقام' },
      { t: 'sent', items: [
        { pl: 'Ile to kosztuje?', tr: 'إيلې تو كوشتويې؟', ar: 'كم يكلف هذا؟' },
        { pl: 'To kosztuje piętnaście złotych.', tr: 'تو كوشتويې پيېنتناشچې زْڤوتِخ.', ar: 'هذا يكلف خمسة عشر زلوتي.' },
        { pl: 'Poproszę dwie kawy.', tr: 'پوپروشې دڤيې كاڤي.', ar: 'أريد قهوتين، من فضلك.' },
        { pl: 'Mam dwadzieścia cztery lata.', tr: 'مام دڤاجيېشچا تشتېري لاتا.', ar: 'عمري أربع وعشرون سنة.' },
        { pl: 'Mieszkam tu trzy lata.', tr: 'ميېشكام تو تشي لاتا.', ar: 'أسكن هنا منذ ثلاث سنوات.' }
      ] }
    ],
    quiz: [
      { t: 'mcq', q: 'ما هو الرقم «siedem»؟', opts: ['6', '7', '9'], a: 1, why: 'siedem = 7. وsześć = 6، وdziewięć = 9.', ref: ['w_siedem'] },
      { t: 'mcq', q: 'كيف تكتب 15 بالبولندية؟', opts: ['piętnaście', 'pięćdziesiąt', 'pięć'], a: 0, why: 'piętnaście = 15. أما pięć = 5، وpięćdziesiąt = 50.' },
      { t: 'mcq', q: '«اثنا عشر شهرًا»:', opts: ['dwadzieścia miesięcy', 'dwanaście miesięcy', 'dwa miesiące'], a: 1, why: 'dwanaście = 12، ومiesiąc (شهر) جمعه miesięcy.', ref: ['w_dwanascie'] },
      { t: 'mcq', q: 'ثمن شيء 5 زلوتي. أي صيغة صحيحة؟', opts: ['pięć złoty', 'pięć złotych', 'pięć złote'], a: 1, why: 'الأعداد 5 وأكثر تأخذ złotych.', ref: ['w_zloty'] },
      { t: 'fill', q: 'اكتب الرقم 100 بالبولندية:', answers: ['sto'], why: 'sto = 100.', ref: ['w_sto'] },
      { t: 'mcq', q: 'ما معنى «Ile to kosztuje?»', opts: ['كم عمرك؟', 'كم يكلف هذا؟', 'كم الساعة؟'], a: 1, why: 'Ile to kosztuje = كم يكلف هذا؟', ref: ['w_ile_kosztuje'] },
      { t: 'listen', q: 'استمع واختر الرقم الصحيح:', say: 'dwadzieścia', opts: ['12', '20', '22'], a: 1, why: 'dwadzieścia = 20. أما dwanaście = 12.', ref: ['w_dwadziescia'] },
      { t: 'order', q: 'رتّب: «هذا يكلف عشرة زلوتي»', tokens: ['To', 'kosztuje', 'dziesięć', 'złotych'], answer: 'To kosztuje dziesięć złotych', why: 'To kosztuje + المبلغ: dziesięć złotych.' }
    ]
  }]
}
,
/* ============================ الوحدة 6 ============================ */
{
  id: 'a0-u6',
  title: 'الألوان',
  desc: 'الألوان الأساسية، وكيف تتفق الصفة مع الاسم',
  icon: 'cards',
  words: [
    { id: 'w_bialy', pl: 'biały', ar: 'أبيض', tr: 'بيالِ', pos: 'صفة', ex: 'Mam biały samochód.', exTr: 'مام بيالِ ساموخوت.', exAr: 'لدي سيارة بيضاء.', topic: 'الألوان' },
    { id: 'w_czarny', pl: 'czarny', ar: 'أسود', tr: 'تشارني', pos: 'صفة', ex: 'To jest czarny kot.', exTr: 'تو يېست تشارني كوت.', exAr: 'هذه قطة سوداء.', topic: 'الألوان' },
    { id: 'w_czerwony', pl: 'czerwony', ar: 'أحمر', tr: 'تشېرڤوني', pos: 'صفة', ex: 'Czerwony to kolor Polski.', exTr: 'تشېرڤوني تو كولور پولسكي.', exAr: 'الأحمر هو لون بولندا.', topic: 'الألوان' },
    { id: 'w_niebieski', pl: 'niebieski', ar: 'أزرق', tr: 'نيېبيېسكي', pos: 'صفة', ex: 'Niebo jest niebieskie.', exTr: 'نيېبو يېست نيېبيېسكيې.', exAr: 'السماء زرقاء.', topic: 'الألوان' },
    { id: 'w_zielony', pl: 'zielony', ar: 'أخضر', tr: 'ژيېلوني', pos: 'صفة', ex: 'Zielona herbata.', exTr: 'ژيېلونا هېرباتا.', exAr: 'شاي أخضر.', topic: 'الألوان' },
    { id: 'w_zolty', pl: 'żółty', ar: 'أصفر', tr: 'ژوڤتي', pos: 'صفة', ex: 'Żółty banan.', exTr: 'ژوڤتي بانان.', exAr: 'موزة صفراء.', topic: 'الألوان' },
    { id: 'w_szary', pl: 'szary', ar: 'رمادي', tr: 'شاري', pos: 'صفة', ex: 'Szary sweter.', exTr: 'شاري سفېتېر.', exAr: 'سترة رمادية.', topic: 'الألوان' },
    { id: 'w_brazowy', pl: 'brązowy', ar: 'بني', tr: 'برونزوڤي', pos: 'صفة', ex: 'Brązowe oczy.', exTr: 'برونزوڤيې أوتشي.', exAr: 'عيون بنية.', topic: 'الألوان' },
    { id: 'w_rozowy', pl: 'różowy', ar: 'وردي', tr: 'روژوڤي', pos: 'صفة', ex: 'Różowa sukienka.', exTr: 'روژوڤا سوكيېنكا.', exAr: 'فستان وردي.', topic: 'الألوان' },
    { id: 'w_pomaranczowy', pl: 'pomarańczowy', ar: 'برتقالي', tr: 'پومارانچوڤي', pos: 'صفة', ex: 'Pomarańczowy sok.', exTr: 'پومارانچوڤي سوك.', exAr: 'عصير برتقال.', topic: 'الألوان' },
    { id: 'w_fioletowy', pl: 'fioletowy', ar: 'بنفسجي', tr: 'فيولېتوڤي', pos: 'صفة', ex: 'Fioletowy kwiat.', exTr: 'فيولېتوڤي كفيات.', exAr: 'زهرة بنفسجية.', topic: 'الألوان' },
    { id: 'w_zloty_kolor', pl: 'złoty', ar: 'ذهبي', tr: 'زْڤوتي', pos: 'صفة', ex: 'Złoty pierścionek.', exTr: 'زْڤوتي پيېرشچيونېك.', exAr: 'خاتم ذهبي.', topic: 'الألوان' },
    { id: 'w_srebrny', pl: 'srebrny', ar: 'فضي', tr: 'سرېبرني', pos: 'صفة', ex: 'Srebrny zegarek.', exTr: 'سرېبرني زېگاريېك.', exAr: 'ساعة فضية.', topic: 'الألوان' },
    { id: 'w_kolor', pl: 'kolor', ar: 'لون', tr: 'كولور', pos: 'اسم', g: 'مذكر', pl2: 'kolory', ex: 'Jaki to kolor?', exTr: 'ياكي تو كولور؟', exAr: 'ما هذا اللون؟', topic: 'الألوان' }
  ],
  lessons: [{
    id: 'a0-u6-l1',
    title: 'الألوان واتفاق الصفة',
    goal: 'تسمّي الألوان، وتضع الصفة في المكان الصحيح مع المذكر والمؤنث والمحايد.',
    minutes: 16,
    blocks: [
      { t: 'p', ar: 'في البولندية الصفة تأتي <b>قبل</b> الاسم: <span class="pl">czerwony samochód</span> = سيارة حمراء (حرفيًا: أحمر سيارة). وهذا عكس العربية تمامًا.' },
      { t: 'words', ids: ['w_czerwony', 'w_niebieski', 'w_zielony', 'w_zolty', 'w_bialy', 'w_czarny', 'w_szary', 'w_brazowy', 'w_rozowy', 'w_pomaranczowy', 'w_fioletowy', 'w_zloty_kolor', 'w_srebrny', 'w_kolor'] },
      { t: 'h', ar: 'الصفة تتغير حسب جنس الاسم' },
      { t: 'p', ar: 'هذه أهم فكرة في هذه الوحدة. الصفة البولندية تأخذ نهاية مختلفة بحسب جنس الاسم: مذكر، مؤنث، محايد.' },
      { t: 'table', head: ['الجنس', 'النهاية', 'مثال', 'الترجمة'], rows: [
        ['مذكر', '‎-y', '<span class="pl">biały dom</span>', 'بيت أبيض'],
        ['مؤنث', '‎-a', '<span class="pl">biała koszula</span>', 'قميص أبيض'],
        ['محايد', '‎-e', '<span class="pl">białe okno</span>', 'نافذة بيضاء']
      ] },
      { t: 'note', ar: 'الأسماء المنتهية بـ <b>-a</b> غالبًا مؤنثة (kobieta، herbata، koszula)، والمنتهية بحرف ساكن غالبًا مذكرة (dom، kot)، والمنتهية بـ <b>-o</b> أو <b>-e</b> محايدة (okno، imię). هذه قاعدة إرشادية ستفيدك في 90% من الحالات.' },
      { t: 'h', ar: 'لاحظ الفرق' },
      { t: 'sent', items: [
        { pl: 'To jest biały dom.', tr: 'تو يېست بيالِ دوم.', ar: 'هذا بيت أبيض.' },
        { pl: 'To jest biała koszula.', tr: 'تو يېست بيالا كوشولا.', ar: 'هذا قميص أبيض.' },
        { pl: 'To jest białe okno.', tr: 'تو يېست بيالې أوكنو.', ar: 'هذه نافذة بيضاء.' },
        { pl: 'Lubię czerwone jabłka.', tr: 'لوبيې تشېرڤونې يابْوكا.', ar: 'أحب التفاح الأحمر.' },
        { pl: 'Jaki to kolor?', tr: 'ياكي تو كولور؟', ar: 'ما هذا اللون؟' }
      ] },
      { t: 'p', ar: 'في الجملة الأخيرة نلاحظ أن الصفة مع الجمع المحايد/غير المذكر تأخذ <b>-e</b>: <span class="pl">czerwone jabłka</span>. لا تحفظ كل الحالات الآن، فقط تدرّب على المفرد المذكر والمؤنث والمحايد.' },
      { t: 'h', ar: 'ألوان في الحياة اليومية' },
      { t: 'sent', items: [
        { pl: 'Kawa z mlekiem jest brązowa.', tr: 'كاڤا زې مليېكيېم يېست برونزوڤا.', ar: 'القهوة بالحليب بنية.' },
        { pl: 'Mam zielone oczy.', tr: 'مام ژيېلونې أوتشي.', ar: 'لدي عيون خضراء.' },
        { pl: 'Ten telefon jest czarny.', tr: 'تېن تېلېفون يېست تشارني.', ar: 'هذا الهاتف أسود.' }
      ] }
    ],
    quiz: [
      { t: 'mcq', q: 'أي صيغة صحيحة لـ «بيت أبيض»؟', opts: ['biała dom', 'biały dom', 'białe dom'], a: 1, why: 'dom اسم مذكر، فالصفة تأخذ -y: biały dom.', ref: ['w_bialy'] },
      { t: 'mcq', q: '«نافذة بيضاء»:', opts: ['białe okno', 'biały okno', 'biała okno'], a: 0, why: 'okno اسم محايد (ينتهي بـ -o)، فالصفة تأخذ -e: białe okno.' },
      { t: 'mcq', q: 'ما معنى «żółty»؟', opts: ['أحمر', 'أصفر', 'أخضر'], a: 1, why: 'żółty = أصفر. الأحمر czerwony، والأخضر zielony.', ref: ['w_zolty'] },
      { t: 'tf', q: 'في البولندية تأتي الصفة قبل الاسم.', a: true, why: 'نعم: czerwony samochód = سيارة حمراء، والصفة أولًا.' },
      { t: 'mcq', q: '«قميص أبيض»:', opts: ['biały koszula', 'biała koszula', 'białe koszula'], a: 1, why: 'koszula مؤنثة (تنتهي بـ -a)، فالصفة تأخذ -a: biała koszula.' },
      { t: 'listen', q: 'استمع واختر اللون:', say: 'niebieski', opts: ['أزرق', 'أسود', 'أبيض'], a: 0, why: 'niebieski = أزرق.', ref: ['w_niebieski'] },
      { t: 'fill', q: 'أكمل: Lubię ___ jabłka. (أحب التفاح الأحمر)', answers: ['czerwone'], why: 'مع الجمع غير المذكر تأخذ الصفة -e: czerwone jabłka.' }
    ]
  }]
},

/* ============================ الوحدة 7 ============================ */
{
  id: 'a0-u7',
  title: 'أيام الأسبوع',
  desc: 'الأيام السبعة، وكلمات اليوم والغد والأمس',
  icon: 'cards',
  words: [
    { id: 'w_poniedzialek', pl: 'poniedziałek', ar: 'الاثنين', tr: 'پونيېجياوېك', pos: 'اسم', g: 'مذكر', ex: 'W poniedziałek idę do pracy.', exTr: 'ڤې پونيېجياوېك إيده دو پراتسي.', exAr: 'يوم الاثنين أذهب إلى العمل.', topic: 'الأيام' },
    { id: 'w_wtorek', pl: 'wtorek', ar: 'الثلاثاء', tr: 'ڤتورېك', pos: 'اسم', g: 'مذكر', ex: 'We wtorek mam lekcję.', exTr: 'ڤې ڤتورېك مام لېكتسيون.', exAr: 'يوم الثلاثاء لدي درس.', topic: 'الأيام' },
    { id: 'w_sroda', pl: 'środa', ar: 'الأربعاء', tr: 'شْرودا', pos: 'اسم', g: 'مؤنث', ex: 'W środę mam wolne.', exTr: 'ڤې شْرودې يېست ڤولنې.', exAr: 'يوم الأربعاء عطلة.', topic: 'الأيام' },
    { id: 'w_czwartek', pl: 'czwartek', ar: 'الخميس', tr: 'تشارتېك', pos: 'اسم', g: 'مذكر', ex: 'W czwartek pracuję.', exTr: 'ڤې تشارتېك پراتسويې.', exAr: 'يوم الخميس أعمل.', topic: 'الأيام' },
    { id: 'w_piatek', pl: 'piątek', ar: 'الجمعة', tr: 'پيونتېك', pos: 'اسم', g: 'مذكر', ex: 'W piątek idziemy do restauracji.', exTr: 'ڤې پيونتېك إيجيېمي دو رېستاوراتسي.', exAr: 'يوم الجمعة نذهب إلى مطعم.', topic: 'الأيام' },
    { id: 'w_sobota', pl: 'sobota', ar: 'السبت', tr: 'سوبوتا', pos: 'اسم', g: 'مؤنث', ex: 'W sobotę odpoczywam.', exTr: 'ڤې سوبوتې أودپوتشيڤام.', exAr: 'يوم السبت أستريح.', topic: 'الأيام' },
    { id: 'w_niedziela', pl: 'niedziela', ar: 'الأحد', tr: 'نيېجيېلا', pos: 'اسم', g: 'مؤنث', ex: 'W niedzielę jestem w domu.', exTr: 'ڤې نيېجيېلې يېستېم ڤې دومو.', exAr: 'يوم الأحد أكون في البيت.', topic: 'الأيام' },
    { id: 'w_dzis', pl: 'dziś / dzisiaj', ar: 'اليوم', tr: 'جيش / جيشاي', pos: 'ظرف', ex: 'Dziś jest poniedziałek.', exTr: 'جيش يېست پونيېجياوېك.', exAr: 'اليوم هو الاثنين.', topic: 'الأيام' },
    { id: 'w_jutro', pl: 'jutro', ar: 'غدًا', tr: 'يوتْرو', pos: 'ظرف', ex: 'Jutro idę do lekarza.', exTr: 'يوتْرو إيده دو لېكارزا.', exAr: 'غدًا أذهب إلى الطبيب.', topic: 'الأيام' },
    { id: 'w_wczoraj', pl: 'wczoraj', ar: 'أمس', tr: 'ڤتشوراي', pos: 'ظرف', ex: 'Wczoraj byłam w mieście.', exTr: 'ڤتشوراي بِوام ڤې ميېشچيې.', exAr: 'أمس كنت في المدينة.', topic: 'الأيام' },
    { id: 'w_tydzien', pl: 'tydzień', ar: 'أسبوع', tr: 'تيدجيېني', pos: 'اسم', g: 'مذكر', pl2: 'tygodnie', ex: 'Siedem dni w tygodniu.', exTr: 'شيېدېم دني ڤې تيگودنيو.', exAr: 'سبعة أيام في الأسبوع.', topic: 'الأيام' },
    { id: 'w_weekend', pl: 'weekend', ar: 'عطلة نهاية الأسبوع', tr: 'ڤيېكېند', pos: 'اسم', g: 'مذكر', ex: 'W weekend mam czas.', exTr: 'ڤې ڤيېكېند مام تشاس.', exAr: 'في عطلة الأسبوع لدي وقت.', topic: 'الأيام' }
  ],
  lessons: [{
    id: 'a0-u7-l1',
    title: 'أيام الأسبوع السبعة',
    goal: 'تسمّي أيام الأسبوع، وتقول ما تفعله في كل يوم، وتفهم الفرق بين «في الاثنين» و«الاثنين».',
    minutes: 15,
    blocks: [
      { t: 'p', ar: 'الأسبوع في بولندا يبدأ يوم <b>الاثنين</b> وينتهي يوم <b>الأحد</b>. أيام الأسبوع أسماء عادية، تُكتب بحرف صغير.' },
      { t: 'words', ids: ['w_poniedzialek', 'w_wtorek', 'w_sroda', 'w_czwartek', 'w_piatek', 'w_sobota', 'w_niedziela'] },
      { t: 'h', ar: 'لاحظ المعاني المخفية في الأسماء' },
      { t: 'p', ar: 'أسماء الأيام في البولندية ليست عشوائية: <span class="pl">poniedziałek</span> من «nie działać» = يوم بلا عمل (بعد الأحد)، <span class="pl">środa</span> من «środek» = المنتصف (منتصف الأسبوع)، <span class="pl">piątek</span> من «pięć» = الخامس، <span class="pl">sobota</span> و<span class="pl">niedziela</span> من «sabat» و«لا عمل». هذه الخلفية تساعدك على التذكّر.' },
      { t: 'h', ar: '«في يوم الاثنين» — التغيير في النهاية' },
      { t: 'p', ar: 'للسؤال «متى؟» نستخدم <span class="pl">w</span> + اليوم بصيغة معدّلة: <span class="pl">w poniedziałek</span> (الاثنين)، <span class="pl">we wtorek</span> (الثلاثاء)، <span class="pl">w środę</span>، <span class="pl">w czwartek</span>، <span class="pl">w piątek</span>، <span class="pl">w sobotę</span>، <span class="pl">w niedzielę</span>.' },
      { t: 'note', ar: 'الأيام المذكرة (poniedziałek, wtorek, czwartek, piątek) لا تتغير، والأيام المؤنثة (środa, sobota, niedziela) يتغير آخرها من -a إلى -ę. و<span class="pl">we wtorek</span> تُستخدم بدل <span class="pl">w wtorek</span> لأن النطق صعب بدون «e».' },
      { t: 'h', ar: 'كلمات الوقت' },
      { t: 'words', ids: ['w_dzis', 'w_jutro', 'w_wczoraj', 'w_tydzien', 'w_weekend'] },
      { t: 'h', ar: 'جمل كاملة' },
      { t: 'sent', items: [
        { pl: 'Dziś jest poniedziałek.', tr: 'جيش يېست پونيېجياوېك.', ar: 'اليوم هو الاثنين.' },
        { pl: 'Jutro jest wtorek.', tr: 'يوتْرو يېست ڤتورېك.', ar: 'غدًا هو الثلاثاء.' },
        { pl: 'W piątek idziemy do restauracji.', tr: 'ڤې پيونتېك إيجيېمي دو رېستاوراتسي.', ar: 'يوم الجمعة نذهب إلى مطعم.' },
        { pl: 'W sobotę odpoczywam.', tr: 'ڤې سوبوتې أودپوتشيڤام.', ar: 'يوم السبت أستريح.' },
        { pl: 'W niedzielę jestem w domu.', tr: 'ڤې نيېجيېلې يېستېم ڤې دومو.', ar: 'يوم الأحد أكون في البيت.' },
        { pl: 'Jaki jest dziś dzień?', tr: 'ياكي يېست جيش جيېني؟', ar: 'أي يوم هو اليوم؟' }
      ] }
    ],
    quiz: [
      { t: 'mcq', q: 'ما هو «czwartek»؟', opts: ['الثلاثاء', 'الخميس', 'الجمعة'], a: 1, why: 'czwartek = الخميس. الثلاثاء wtorek، والجمعة piątek.', ref: ['w_czwartek'] },
      { t: 'mcq', q: 'أي يوم يبدأ به الأسبوع في بولندا؟', opts: ['الأحد', 'الاثنين', 'السبت'], a: 1, why: 'الأسبوع البولندي يبدأ بالاثنين poniedziałek.', ref: ['w_poniedzialek'] },
      { t: 'mcq', q: '«يوم السبت» بالبولندية:', opts: ['w sobota', 'w sobotę', 'w soboty'], a: 1, why: 'بعد w يتغير آخر اليوم المؤنث من -a إلى -ę: w sobotę.', ref: ['w_sobota'] },
      { t: 'mcq', q: '«غدًا» تعني:', opts: ['wczoraj', 'jutro', 'dziś'], a: 1, why: 'jutro = غدًا. أمس wczoraj، واليوم dziś.', ref: ['w_jutro'] },
      { t: 'fill', q: 'أكمل: W ___ idę do pracy. (يوم الاثنين أذهب إلى العمل)', answers: ['poniedziałek', 'poniedzialek'], why: 'poniedziałek لا يتغير بعد w لأنه مذكر.' },
      { t: 'listen', q: 'استمع واختر اليوم:', say: 'piątek', opts: ['الجمعة', 'الأحد', 'الخميس'], a: 0, why: 'piątek = الجمعة.', ref: ['w_piatek'] },
      { t: 'mcq', q: 'كم يومًا في الأسبوع؟', opts: ['siedem', 'sześć', 'osiem'], a: 0, why: 'siedem = سبعة، وtydzień = أسبوع.', ref: ['w_siedem'] }
    ]
  }]
},

/* ============================ الوحدة 8 ============================ */
{
  id: 'a0-u8',
  title: 'الشهور والمواسم',
  desc: 'الأشهر الاثنا عشر والمواسم الأربعة، وتواريخ الميلاد',
  icon: 'cards',
  words: [
    { id: 'w_styczen', pl: 'styczeń', ar: 'يناير', tr: 'ستيتشيېني', pos: 'اسم', g: 'مذكر', ex: 'W styczniu jest zimno.', exTr: 'ڤې ستيتشنيو يېست جيمنو.', exAr: 'في يناير الجو بارد.', topic: 'الشهور' },
    { id: 'w_luty', pl: 'luty', ar: 'فبراير', tr: 'لوتي', pos: 'اسم', g: 'مذكر', ex: 'Luty jest krótkim miesiącem.', exTr: 'ڤې لوتيم يېست كروتكي ميېشيونتس.', exAr: 'في فبراير شهر قصير.', topic: 'الشهور' },
    { id: 'w_marzec', pl: 'marzec', ar: 'مارس', tr: 'ماشېتس', pos: 'اسم', g: 'مذكر', ex: 'W marcu zaczyna się wiosna.', exTr: 'ڤې مارتسو زاتشينا شيە ڤيوسنا.', exAr: 'في مارس يبدأ الربيع.', topic: 'الشهور' },
    { id: 'w_kwiecien', pl: 'kwiecień', ar: 'أبريل', tr: 'كڤيېتشيېني', pos: 'اسم', g: 'مذكر', ex: 'W kwietniu są święta Wielkanocne.', exTr: 'ڤې كڤيېتنيو سون شڤيېنتا.', exAr: 'في أبريل أعياد.', topic: 'الشهور' },
    { id: 'w_maj', pl: 'maj', ar: 'مايو', tr: 'ماي', pos: 'اسم', g: 'مذكر', ex: 'W maju jest ciepło.', exTr: 'ڤې مايو يېست تشيېپوو.', exAr: 'في مايو الجو دافئ.', topic: 'الشهور' },
    { id: 'w_czerwiec', pl: 'czerwiec', ar: 'يونيو', tr: 'تشېرڤيېتس', pos: 'اسم', g: 'مذكر', ex: 'W czerwcu są wakacje.', exTr: 'ڤې تشېرڤتسو سون ڤاكاتسيې.', exAr: 'في يونيو عطلة الصيف.', topic: 'الشهور' },
    { id: 'w_lipiec', pl: 'lipiec', ar: 'يوليو', tr: 'ليپيېتس', pos: 'اسم', g: 'مذكر', ex: 'W lipcu jest gorąco.', exTr: 'ڤې ليپتسو يېست گورونتسو.', exAr: 'في يوليو الجو حار.', topic: 'الشهور' },
    { id: 'w_sierpien', pl: 'sierpień', ar: 'أغسطس', tr: 'شيېرپيېني', pos: 'اسم', g: 'مذكر', ex: 'W sierpniu jadę nad morze.', exTr: 'ڤې شيېرپنيو يادې ناد موژې.', exAr: 'في أغسطس أذهب إلى البحر.', topic: 'الشهور' },
    { id: 'w_wrzesien', pl: 'wrzesień', ar: 'سبتمبر', tr: 'ڤژېشيېني', pos: 'اسم', g: 'مذكر', ex: 'We wrześniu zaczyna się szkoła.', exTr: 'ڤې ڤژېشنيو زاتشينا شيە شكووا.', exAr: 'في سبتمبر تبدأ المدرسة.', topic: 'الشهور' },
    { id: 'w_pazdziernik', pl: 'październik', ar: 'أكتوبر', tr: 'پازْجيېرنيك', pos: 'اسم', g: 'مذكر', ex: 'W październiku są kolorowe liście.', exTr: 'ڤې پازْجيېرنيكو سون كولوروڤې ليشچيې.', exAr: 'في أكتوبر الأوراق ملوّنة.', topic: 'الشهور' },
    { id: 'w_listopad', pl: 'listopad', ar: 'نوفمبر', tr: 'ليستوپاد', pos: 'اسم', g: 'مذكر', ex: 'W listopadzie pada deszcz.', exTr: 'ڤې ليستوپادجيې پادا دېشچ.', exAr: 'في نوفمبر تمطر.', topic: 'الشهور' },
    { id: 'w_grudzien', pl: 'grudzień', ar: 'ديسمبر', tr: 'گرودجيېني', pos: 'اسم', g: 'مذكر', ex: 'W grudniu są święta Bożego Narodzenia.', exTr: 'ڤې گرودنيو سون شڤيېنتا بوزېگو نارودزېنيا.', exAr: 'في ديسمبر أعياد الميلاد.', topic: 'الشهور' },
    { id: 'w_miesiac', pl: 'miesiąc', ar: 'شهر', tr: 'ميېشيونتس', pos: 'اسم', g: 'مذكر', pl2: 'miesiące', ex: 'Rok ma dwanaście miesięcy.', exTr: 'روك ما دڤاناشچې ميېشيېنتسِ.', exAr: 'السنة فيها اثنا عشر شهرًا.', topic: 'الشهور' },
    { id: 'w_wiosna', pl: 'wiosna', ar: 'الربيع', tr: 'ڤيوسنا', pos: 'اسم', g: 'مؤنث', ex: 'Wiosna jest piękna.', exTr: 'ڤيوسنا يېست پيېنكنا.', exAr: 'الربيع جميل.', topic: 'الشهور' },
    { id: 'w_lato', pl: 'lato', ar: 'الصيف', tr: 'لاتو', pos: 'اسم', g: 'محايد', ex: 'Lato jest ciepłe.', exTr: 'لاتو يېست تشيېپوې.', exAr: 'الصيف دافئ.', topic: 'الشهور' },
    { id: 'w_jesien', pl: 'jesień', ar: 'الخريف', tr: 'يېشيېني', pos: 'اسم', g: 'مؤنث', ex: 'Jesień jest kolorowa.', exTr: 'يېشيېني يېست كولوروڤا.', exAr: 'الخريف ملوّن.', topic: 'الشهور' },
    { id: 'w_zima', pl: 'zima', ar: 'الشتاء', tr: 'جيما', pos: 'اسم', g: 'مؤنث', ex: 'Zima w Polsce jest zimna.', exTr: 'جيما ڤې پولسې يېست جيمنا.', exAr: 'الشتاء في بولندا بارد.', topic: 'الشهور' }
  ],
  lessons: [{
    id: 'a0-u8-l1',
    title: 'الشهور والمواسم',
    goal: 'تسمّي الشهور الاثنا عشر والمواسم الأربعة، وتقول «في يناير» و«في الصيف» بشكل صحيح.',
    minutes: 16,
    blocks: [
      { t: 'p', ar: 'أسماء الشهور في البولندية لا تشبه الإنجليزية، لأنها أسماء سلافية قديمة. لكن لها منطق: <span class="pl">luty</span> من «الصقيع»، <span class="pl">marzec</span> من «مارس» الروماني، <span class="pl">lipiec</span> من «الزهرة» (lipa)، <span class="pl">listopad</span> حرفيًا «تساقط الأوراق» (liście + padać).' },
      { t: 'words', ids: ['w_styczen', 'w_luty', 'w_marzec', 'w_kwiecien', 'w_maj', 'w_czerwiec', 'w_lipiec', 'w_sierpien', 'w_wrzesien', 'w_pazdziernik', 'w_listopad', 'w_grudzien'] },
      { t: 'h', ar: '«في يناير» — كيف تقول الشهر' },
      { t: 'p', ar: 'الشهور كلها مذكرة، وبعد <span class="pl">w</span> تتغير نهايتها: <span class="pl">styczeń → w styczniu</span>، <span class="pl">luty → w lutym</span>، <span class="pl">marzec → w marcu</span>، <span class="pl">kwiecień → w kwietniu</span>، <span class="pl">maj → w maju</span>، <span class="pl">czerwiec → w czerwcu</span>، <span class="pl">lipiec → w lipcu</span>، <span class="pl">sierpień → w sierpniu</span>، <span class="pl">wrzesień → we wrześniu</span>، <span class="pl">październik → w październiku</span>، <span class="pl">listopad → w listopadzie</span>، <span class="pl">grudzień → w grudniu</span>.' },
      { t: 'note', ar: 'هذه الصيغ جاهزة للاستخدام. ستلاحظ أنها تشبه «في» بالعربية، وهي حالة تُسمى <b>المحلية</b> (locative) وستأتي بالتفصيل في A2. في A0 احفظها كما هي.' },
      { t: 'h', ar: 'المواسم' },
      { t: 'words', ids: ['w_wiosna', 'w_lato', 'w_jesien', 'w_zima', 'w_miesiac'] },
      { t: 'sent', items: [
        { pl: 'Wiosna jest piękna.', tr: 'ڤيوسنا يېست پيېنكنا.', ar: 'الربيع جميل.' },
        { pl: 'Lato w Polsce jest ciepłe.', tr: 'لاتو ڤې پولسې يېست تشيېپوې.', ar: 'الصيف في بولندا دافئ.' },
        { pl: 'Jesień jest kolorowa.', tr: 'يېشيېني يېست كولوروڤا.', ar: 'الخريف ملوّن.' },
        { pl: 'Zima jest zimna.', tr: 'جيما يېست جيمنا.', ar: 'الشتاء بارد.' },
        { pl: 'Moje urodziny są w listopadzie.', tr: 'مويې أورودزيني سون ڤې ليستوپادجيې.', ar: 'عيد ميلادي في نوفمبر.' },
        { pl: 'Kiedy masz urodziny?', tr: 'كيېديې ماش أورودزيني؟', ar: 'متى عيد ميلادك؟' }
      ] },
      { t: 'p', ar: 'كلمة <span class="pl">urodziny</span> تعني «عيد الميلاد» وتُستخدم دائمًا بالجمع. وللتهنئة: <span class="pl">Wszystkiego najlepszego!</span> (كل التمنيات الطيبة / كل عام وأنت بخير).' }
    ],
    quiz: [
      { t: 'mcq', q: 'ما هو شهر «lipiec»؟', opts: ['يونيو', 'يوليو', 'أغسطس'], a: 1, why: 'lipiec = يوليو. يونيو czerwiec، وأغسطس sierpień.', ref: ['w_lipiec'] },
      { t: 'mcq', q: '«في يناير» بالبولندية:', opts: ['w styczeń', 'w styczniu', 'w stycznia'], a: 1, why: 'بعد w يصبح styczeń → w styczniu.', ref: ['w_styczen'] },
      { t: 'mcq', q: 'كم شهرًا في السنة؟', opts: ['dziesięć', 'dwanaście', 'dwadzieścia'], a: 1, why: 'dwanaście miesięcy = اثنا عشر شهرًا.', ref: ['w_dwanascie'] },
      { t: 'mcq', q: 'أي موسم هو «zima»؟', opts: ['الصيف', 'الشتاء', 'الخريف'], a: 1, why: 'zima = الشتاء. الصيف lato، والخريف jesień.', ref: ['w_zima'] },
      { t: 'fill', q: 'أكمل: Moje urodziny są w ___. (عيد ميلادي في نوفمبر)', answers: ['listopadzie', 'listopadzie.'], why: 'listopad بعد w يصبح listopadzie.' },
      { t: 'listen', q: 'استمع واختر الشهر:', say: 'grudzień', opts: ['ديسمبر', 'سبتمبر', 'أكتوبر'], a: 0, why: 'grudzień = ديسمبر.', ref: ['w_grudzien'] },
      { t: 'tf', q: 'كلمة «lato» تعني الصيف وهي اسم محايد.', a: true, why: 'lato محايد، ولهذا نقول lato jest ciepłe بالنهاية -e.', ref: ['w_lato'] }
    ]
  }]
}
,
/* ============================ الوحدة 9 ============================ */
{
  id: 'a0-u9',
  title: 'الضمائر',
  desc: 'ضمائر الفاعل وضمائر الملكية، وكيف تربطها بالأسماء',
  icon: 'cards',
  words: [
    { id: 'w_ja', pl: 'ja', ar: 'أنا', tr: 'يا', pos: 'ضمير', ex: 'Ja jestem z Egiptu.', exTr: 'يا يېستېم زې إېگيپتو.', exAr: 'أنا من مصر.', topic: 'الضمائر' },
    { id: 'w_ty', pl: 'ty', ar: 'أنت', tr: 'تي', pos: 'ضمير', ex: 'Ty jesteś z Polski.', exTr: 'تي يېستېش زې پولسكي.', exAr: 'أنت من بولندا.', topic: 'الضمائر' },
    { id: 'w_on', pl: 'on', ar: 'هو', tr: 'أون', pos: 'ضمير', ex: 'On jest lekarzem.', exTr: 'أون يېست لېكارزېم.', exAr: 'هو طبيب.', topic: 'الضمائر' },
    { id: 'w_ona', pl: 'ona', ar: 'هي', tr: 'أونا', pos: 'ضمير', ex: 'Ona jest nauczycielką.', exTr: 'أونا يېست ناوتشيتشيېلكون.', exAr: 'هي معلمة.', topic: 'الضمائر' },
    { id: 'w_ono', pl: 'ono', ar: 'هو/هي (للمحايد)', tr: 'أونو', pos: 'ضمير', ex: 'To jest dziecko. Ono śpi.', exTr: 'تو يېست جيېتسكو. أونو شْپي.', exAr: 'هذا طفل. هو نائم.', topic: 'الضمائر' },
    { id: 'w_my', pl: 'my', ar: 'نحن', tr: 'مي', pos: 'ضمير', ex: 'My mieszkamy w Polsce.', exTr: 'مي ميېشكامي ڤې پولسې.', exAr: 'نحن نسكن في بولندا.', topic: 'الضمائر' },
    { id: 'w_wy', pl: 'wy', ar: 'أنتم', tr: 'ڤي', pos: 'ضمير', ex: 'Wy jesteście studentami.', exTr: 'ڤي يېستېشچيې ستودېنتامي.', exAr: 'أنتم طلاب.', topic: 'الضمائر' },
    { id: 'w_oni', pl: 'oni', ar: 'هم (رجال أو مختلط)', tr: 'أوني', pos: 'ضمير', ex: 'Oni są w domu.', exTr: 'أوني سون ڤې دومو.', exAr: 'هم في البيت.', topic: 'الضمائر' },
    { id: 'w_one', pl: 'one', ar: 'هنّ (نساء فقط)', tr: 'أونې', pos: 'ضمير', ex: 'One są siostrami.', exTr: 'أونې سون شيوسترامي.', exAr: 'هنّ أخوات.', topic: 'الضمائر' },
    { id: 'w_moj', pl: 'mój', ar: 'لي / خاصتي (مذكر)', tr: 'موي', pos: 'ضمير', ex: 'To jest mój brat.', exTr: 'تو يېست موي برات.', exAr: 'هذا أخي.', topic: 'الضمائر' },
    { id: 'w_moja', pl: 'moja', ar: 'لي / خاصتي (مؤنث)', tr: 'مويا', pos: 'ضمير', ex: 'To jest moja siostra.', exTr: 'تو يېست مويا شيوسترا.', exAr: 'هذه أختي.', topic: 'الضمائر' },
    { id: 'w_moje', pl: 'moje', ar: 'لي / خاصتي (محايد أو جمع)', tr: 'مويې', pos: 'ضمير', ex: 'To jest moje dziecko.', exTr: 'تو يېست مويې جيېتسكو.', exAr: 'هذا طفلي.', topic: 'الضمائر' },
    { id: 'w_twoj', pl: 'twój', ar: 'لك (مذكر)', tr: 'تڤوي', pos: 'ضمير', ex: 'Gdzie jest twój telefon?', exTr: 'گجيې يېست تڤوي تېلېفون؟', exAr: 'أين هاتفك؟', topic: 'الضمائر' },
    { id: 'w_jego', pl: 'jego', ar: 'له / خاصته', tr: 'يېگو', pos: 'ضمير', ex: 'To jest jego dom.', exTr: 'تو يېست يېگو دوم.', exAr: 'هذا بيته.', topic: 'الضمائر' },
    { id: 'w_jej', pl: 'jej', ar: 'لها / خاصتها', tr: 'يېي', pos: 'ضمير', ex: 'To jest jej książka.', exTr: 'تو يېست يېي كشيونشكا.', exAr: 'هذا كتابها.', topic: 'الضمائر' },
    { id: 'w_nasz', pl: 'nasz', ar: 'لنا (مذكر)', tr: 'ناش', pos: 'ضمير', ex: 'To jest nasz dom.', exTr: 'تو يېست ناش دوم.', exAr: 'هذا بيتنا.', topic: 'الضمائر' },
    { id: 'w_wasz', pl: 'wasz', ar: 'لكم (مذكر)', tr: 'ڤاش', pos: 'ضمير', ex: 'Gdzie jest wasz samochód?', exTr: 'گجيې يېست ڤاش ساموخوت؟', exAr: 'أين سيارتكم؟', topic: 'الضمائر' },
    { id: 'w_ich', pl: 'ich', ar: 'لهم / خاصتهم', tr: 'إيخ', pos: 'ضمير', ex: 'To jest ich dom.', exTr: 'تو يېست إيخ دوم.', exAr: 'هذا بيتهم.', topic: 'الضمائر' }
  ],
  lessons: [{
    id: 'a0-u9-l1',
    title: 'الضمائر وضمائر الملكية',
    goal: 'تستخدم ضمائر الفاعل، وتفهم لماذا يمكن حذفها، وتضع ضمير الملكية الصحيح قبل الاسم.',
    minutes: 17,
    blocks: [
      { t: 'p', ar: 'في البولندية <b>الفعل يحمل الفاعل داخله</b>. حين تقول <span class="pl">jestem</span> فمعناها «أنا أكون» ولا تحتاج لقول «ja». لذلك تُحذف الضمائر غالبًا. لكن حفظها ضروري للفهم والتأكيد.' },
      { t: 'h', ar: 'ضمائر الفاعل' },
      { t: 'table', head: ['البولندي', 'العربية', 'النطق'], rows: [
        ['<span class="pl">ja</span>', 'أنا', 'يا'],
        ['<span class="pl">ty</span>', 'أنت', 'تي'],
        ['<span class="pl">on</span>', 'هو', 'أون'],
        ['<span class="pl">ona</span>', 'هي', 'أونا'],
        ['<span class="pl">ono</span>', 'هو/هي (محايد)', 'أونو'],
        ['<span class="pl">my</span>', 'نحن', 'مي'],
        ['<span class="pl">wy</span>', 'أنتم', 'ڤي'],
        ['<span class="pl">oni</span>', 'هم', 'أوني'],
        ['<span class="pl">one</span>', 'هنّ', 'أونې']
      ] },
      { t: 'words', ids: ['w_ja', 'w_ty', 'w_on', 'w_ona', 'w_ono', 'w_my', 'w_wy', 'w_oni', 'w_one'] },
      { t: 'note', ar: 'فرق مهم: <span class="pl">oni</span> للرجال أو لمجموعة فيها رجل واحد على الأقل، و<span class="pl">one</span> للنساء فقط. حتى لو كان في المجموعة مئة امرأة ورجل واحد، نقول <span class="pl">oni</span>.' },
      { t: 'h', ar: 'ضمائر الملكية' },
      { t: 'p', ar: 'ضمير الملكية مثل الصفة: يتغير حسب جنس الاسم الذي بعده. <span class="pl">mój brat</span> (أخي)، <span class="pl">moja siostra</span> (أختي)، <span class="pl">moje dziecko</span> (طفلي).' },
      { t: 'table', head: ['لمن', 'مذكر', 'مؤنث', 'محايد'], rows: [
        ['أنا', '<span class="pl">mój</span>', '<span class="pl">moja</span>', '<span class="pl">moje</span>'],
        ['أنت', '<span class="pl">twój</span>', '<span class="pl">twoja</span>', '<span class="pl">twoje</span>'],
        ['هو', '<span class="pl">jego</span>', '<span class="pl">jego</span>', '<span class="pl">jego</span>'],
        ['هي', '<span class="pl">jej</span>', '<span class="pl">jej</span>', '<span class="pl">jej</span>'],
        ['نحن', '<span class="pl">nasz</span>', '<span class="pl">nasza</span>', '<span class="pl">nasze</span>'],
        ['أنتم', '<span class="pl">wasz</span>', '<span class="pl">wasza</span>', '<span class="pl">wasze</span>'],
        ['هم / هنّ', '<span class="pl">ich</span>', '<span class="pl">ich</span>', '<span class="pl">ich</span>']
      ] },
      { t: 'p', ar: 'لاحظ أن <span class="pl">jego</span> و<span class="pl">jej</span> و<span class="pl">ich</span> لا تتغير أبدًا: <span class="pl">jego dom</span>، <span class="pl">jego siostra</span>، <span class="pl">jego dziecko</span>.' },
      { t: 'words', ids: ['w_moj', 'w_moja', 'w_moje', 'w_twoj', 'w_jego', 'w_jej', 'w_nasz', 'w_wasz', 'w_ich'] },
      { t: 'h', ar: 'جمل كاملة' },
      { t: 'sent', items: [
        { pl: 'To jest mój brat, a to moja siostra.', tr: 'تو يېست موي برات، آ تو مويا شيوسترا.', ar: 'هذا أخي، وهذه أختي.' },
        { pl: 'Gdzie jest twój telefon?', tr: 'گجيې يېست تڤوي تېلېفون؟', ar: 'أين هاتفك؟' },
        { pl: 'Ona jest moją nauczycielką.', tr: 'أونا يېست مويون ناوتشيتشيېلكون.', ar: 'هي معلمتي.' },
        { pl: 'Oni są w domu.', tr: 'أوني سون ڤې دومو.', ar: 'هم في البيت.' },
        { pl: 'Nasz dom jest mały.', tr: 'ناش دوم يېست ماوي.', ar: 'بيتنا صغير.' }
      ] }
    ],
    quiz: [
      { t: 'mcq', q: 'أي ضمير يعني «هنّ» (نساء فقط)؟', opts: ['oni', 'one', 'my'], a: 1, why: 'one = هنّ. وoni = هم (رجال أو مختلط).', ref: ['w_one'] },
      { t: 'mcq', q: '«أختي» بالبولندية:', opts: ['mój siostra', 'moja siostra', 'moje siostra'], a: 1, why: 'siostra مؤنثة، فالنعت يأخذ moja.', ref: ['w_moja'] },
      { t: 'mcq', q: '«طفلي» (الطفل محايد):', opts: ['mój dziecko', 'moja dziecko', 'moje dziecko'], a: 2, why: 'dziecko محايد، فنستخدم moje.', ref: ['w_moje'] },
      { t: 'tf', q: 'يمكن حذف ضمير الفاعل في البولندية لأن الفعل يدل على الفاعل.', a: true, why: 'نعم: «Jestem z Polski» صحيحة بدون «ja»، لأن النهاية -m تدل على المتكلم.' },
      { t: 'mcq', q: '«كتابها»:', opts: ['jego książka', 'jej książka', 'ich książka'], a: 1, why: 'jej = لها. jego = له، ich = لهم.', ref: ['w_jej'] },
      { t: 'fill', q: 'أكمل: To jest ___ dom. (هذا بيتنا)', answers: ['nasz'], why: 'nasz = لنا مع الاسم المذكر dom.', ref: ['w_nasz'] },
      { t: 'listen', q: 'استمع واختر الضمير:', say: 'oni', opts: ['هم', 'هنّ', 'نحن'], a: 0, why: 'oni = هم.', ref: ['w_oni'] }
    ]
  }]
},

/* ============================ الوحدة 10 ============================ */
{
  id: 'a0-u10',
  title: 'الأفعال الأساسية',
  desc: 'być و mieć وأشهر عشرة أفعال في الحاضر',
  icon: 'cards',
  words: [
    { id: 'w_byc', pl: 'być', ar: 'أن يكون', tr: 'بيتش', pos: 'فعل', ex: 'Chcę być nauczycielem.', exTr: 'ختسې بيتش ناوتشيتشيېلېم.', exAr: 'أريد أن أكون معلمًا.', topic: 'الأفعال' },
    { id: 'w_miec', pl: 'mieć', ar: 'أن يملك / لديه', tr: 'ميېتش', pos: 'فعل', ex: 'Chcę mieć psa.', exTr: 'ختسې ميېتش پْسا.', exAr: 'أريد أن يكون لدي كلب.', topic: 'الأفعال' },
    { id: 'w_isc', pl: 'iść', ar: 'أن يذهب (سيرًا)', tr: 'إيشچ', pos: 'فعل', ex: 'Idę do domu.', exTr: 'إيده دو دومو.', exAr: 'أذهب إلى البيت.', topic: 'الأفعال' },
    { id: 'w_jesc', pl: 'jeść', ar: 'أن يأكل', tr: 'يېشچ', pos: 'فعل', ex: 'Jem śniadanie.', exTr: 'يېم شنيادانيې.', exAr: 'آكل الفطور.', topic: 'الأفعال' },
    { id: 'w_pic', pl: 'pić', ar: 'أن يشرب', tr: 'پيتش', pos: 'فعل', ex: 'Piję kawę.', exTr: 'پييې كاڤې.', exAr: 'أشرب قهوة.', topic: 'الأفعال' },
    { id: 'w_mowic', pl: 'mówić', ar: 'أن يتكلم / يقول', tr: 'موڤيتش', pos: 'فعل', ex: 'Mówię po polsku.', exTr: 'موڤيې پو پولسكو.', exAr: 'أتحدث البولندية.', topic: 'الأفعال' },
    { id: 'w_robic', pl: 'robić', ar: 'أن يفعل / يعمل', tr: 'روبیتش', pos: 'فعل', ex: 'Co robisz?', exTr: 'تسو روبیش؟', exAr: 'ماذا تفعل؟', topic: 'الأفعال' },
    { id: 'w_lubic', pl: 'lubić', ar: 'أن يحب / يحبّ شيئًا', tr: 'لوبیتش', pos: 'فعل', ex: 'Lubię herbatę.', exTr: 'لوبيې هېرباتې.', exAr: 'أحب الشاي.', topic: 'الأفعال' },
    { id: 'w_znac', pl: 'znać', ar: 'أن يعرف (شخصًا أو شيئًا)', tr: 'زْناتش', pos: 'فعل', ex: 'Znam to miasto.', exTr: 'زْنام تو مياستو.', exAr: 'أعرف هذه المدينة.', topic: 'الأفعال' },
    { id: 'w_czytac', pl: 'czytać', ar: 'أن يقرأ', tr: 'تشيتاتش', pos: 'فعل', ex: 'Czytam książkę.', exTr: 'تشيتام كشيونشكې.', exAr: 'أقرأ كتابًا.', topic: 'الأفعال' },
    { id: 'w_pisac', pl: 'pisać', ar: 'أن يكتب', tr: 'پيساتش', pos: 'فعل', ex: 'Piszę wiadomość.', exTr: 'پيشې فيادوموشچ.', exAr: 'أكتب رسالة.', topic: 'الأفعال' },
    { id: 'w_pracowac', pl: 'pracować', ar: 'أن يعمل', tr: 'پراتسوڤاتش', pos: 'فعل', ex: 'Pracuję w biurze.', exTr: 'پراتسويې ڤې بيورزې.', exAr: 'أعمل في مكتب.', topic: 'الأفعال' }
  ],
  lessons: [{
    id: 'a0-u10-l1',
    title: 'być و mieć وأشهر الأفعال',
    goal: 'تصرف الفعلين الأهم في البولندية، وتستخدم عشرة أفعال شائعة في الحاضر.',
    minutes: 25,
    blocks: [
      { t: 'p', ar: 'إذا تعلمت فعلين في البولندية فليكونا <span class="pl">być</span> (يكون) و<span class="pl">mieć</span> (يملك). منهما تُبنى معظم جمل التعريف بالنفس والملكية.' },
      { t: 'h', ar: 'الفعل być (يكون)' },
      { t: 'table', head: ['الضمير', 'التصريف', 'النطق', 'المعنى'], rows: [
        ['ja', '<span class="pl">jestem</span>', 'يېستېم', 'أنا أكون'],
        ['ty', '<span class="pl">jesteś</span>', 'يېستېش', 'أنت تكون'],
        ['on / ona / ono', '<span class="pl">jest</span>', 'يېست', 'هو / هي يكون'],
        ['my', '<span class="pl">jesteśmy</span>', 'يېستېشچمي', 'نحن نكون'],
        ['wy', '<span class="pl">jesteście</span>', 'يېستېشچيې', 'أنتم تكونون'],
        ['oni / one', '<span class="pl">są</span>', 'سون', 'هم / هنّ يكونون']
      ] },
      { t: 'h', ar: 'الفعل mieć (يملك)' },
      { t: 'table', head: ['الضمير', 'التصريف', 'النطق', 'المعنى'], rows: [
        ['ja', '<span class="pl">mam</span>', 'مام', 'لدي'],
        ['ty', '<span class="pl">masz</span>', 'ماش', 'لديك'],
        ['on / ona', '<span class="pl">ma</span>', 'ما', 'لديه / لديها'],
        ['my', '<span class="pl">mamy</span>', 'مامي', 'لدينا'],
        ['wy', '<span class="pl">macie</span>', 'ماتشيې', 'لديكم'],
        ['oni / one', '<span class="pl">mają</span>', 'مايون', 'لديهم']
      ] },
      { t: 'note', ar: '<b>النفي:</b> نضع <span class="pl">nie</span> قبل الفعل دائمًا: <span class="pl">nie jestem</span> (لست)، <span class="pl">nie mam</span> (ليس لدي)، <span class="pl">nie rozumiem</span> (لا أفهم). و<span class="pl">nie</span> تُكتب منفصلة عن الفعل في البولندية (عكس الإنجليزية).' },
      { t: 'h', ar: 'أشهر عشرة أفعال في الحاضر' },
      { t: 'table', head: ['المصدر', 'أنا', 'أنت', 'هو/هي', 'المعنى'], rows: [
        ['<span class="pl">iść</span>', 'idę', 'idziesz', 'idzie', 'يذهب'],
        ['<span class="pl">jeść</span>', 'jem', 'jesz', 'je', 'يأكل'],
        ['<span class="pl">pić</span>', 'piję', 'pijesz', 'pije', 'يشرب'],
        ['<span class="pl">mówić</span>', 'mówię', 'mówisz', 'mówi', 'يتكلم'],
        ['<span class="pl">robić</span>', 'robię', 'robisz', 'robi', 'يفعل'],
        ['<span class="pl">lubić</span>', 'lubię', 'lubisz', 'lubi', 'يحب'],
        ['<span class="pl">znać</span>', 'znam', 'znasz', 'zna', 'يعرف'],
        ['<span class="pl">czytać</span>', 'czytam', 'czytasz', 'czyta', 'يقرأ'],
        ['<span class="pl">pisać</span>', 'piszę', 'piszesz', 'pisze', 'يكتب'],
        ['<span class="pl">pracować</span>', 'pracuję', 'pracujesz', 'pracuje', 'يعمل']
      ] },
      { t: 'p', ar: 'لاحظ النمط: الأفعال المنتهية بـ <b>-ić / -yć</b> تأخذ في «أنا» النهاية <b>-ę</b> (mówię, robię, lubię)، والأفعال المنتهية بـ <b>-ać</b> تأخذ <b>-am</b> (czytam, mam, mieszkam). هذا النمط سيخدمك في مئات الأفعال.' },
      { t: 'words', ids: ['w_byc', 'w_miec', 'w_isc', 'w_jesc', 'w_pic', 'w_mowic', 'w_robic', 'w_lubic', 'w_znac', 'w_czytac', 'w_pisac', 'w_pracowac'] },
      { t: 'h', ar: 'جمل بالتصريف الصحيح' },
      { t: 'sent', items: [
        { pl: 'Jestem z Egiptu.', tr: 'يېستېم زې إېگيپتو.', ar: 'أنا من مصر.' },
        { pl: 'Mam dwadzieścia cztery lata.', tr: 'مام دڤاجيېشچا تشتېري لاتا.', ar: 'عمري أربع وعشرون سنة.' },
        { pl: 'Mieszkam w Polsce i pracuję w Gdańsku.', tr: 'ميېشكام ڤې پولسې، آلې پراتسويې پو پولسكو.', ar: 'أسكن في بولندا، لكن أعمل بالبولندية.' },
        { pl: 'Mówię trochę po polsku.', tr: 'موڤيې تروخې پو پولسكو.', ar: 'أتحدث البولندية قليلًا.' },
        { pl: 'Lubię kawę, ale nie piję herbaty.', tr: 'لوبيې كاڤې، آلې نيې پييې هېرباتي.', ar: 'أحب القهوة، لكن لا أشرب الشاي.' },
        { pl: 'Nie mam czasu.', tr: 'نيې مام تشاسو.', ar: 'ليس لدي وقت.' },
        { pl: 'Czy masz dzieci?', tr: 'تشي ماش جيېتشي؟', ar: 'هل لديك أطفال؟' },
        { pl: 'Ona czyta książkę, a on pisze.', tr: 'أونا تشيتا كشيونشكې، آ أون پيشې.', ar: 'هي تقرأ كتابًا، وهو يكتب.' }
      ] }
    ],
    quiz: [
      { t: 'mcq', q: 'كيف تقول «أنا أكون / أنا» مع być؟', opts: ['jestem', 'jesteś', 'jest'], a: 0, why: 'jestem للمتكلم المفرد. jesteś للمخاطب، وjest للغائب.', ref: ['w_byc'] },
      { t: 'mcq', q: '«ليس لدي وقت»:', opts: ['Nie mam czasu', 'Nie jestem czasu', 'Nie ma czasu ja'], a: 0, why: 'النفي يكون بوضع nie قبل الفعل: nie mam czasu.', ref: ['w_miec'] },
      { t: 'mcq', q: 'تصريف «lubić» مع «أنا»:', opts: ['lubię', 'lubam', 'lubisz'], a: 0, why: 'الأفعال المنتهية بـ -ić تأخذ -ę مع «أنا»: lubię.', ref: ['w_lubic'] },
      { t: 'mcq', q: '«نحن نكون» بالبولندية:', opts: ['jesteście', 'jesteśmy', 'są'], a: 1, why: 'jesteśmy = نحن نكون. jesteście = أنتم تكونون.', ref: ['w_byc'] },
      { t: 'tf', q: 'كلمة «nie» تُكتب منفصلة عن الفعل في البولندية.', a: true, why: 'نعم: «nie mam»، «nie jestem»، «nie rozumiem».' },
      { t: 'fill', q: 'أكمل: ___ dwadzieścia lat. (عمري عشرون سنة)', answers: ['Mam', 'mam'], why: 'للعمر نستخدم mieć: Mam dwadzieścia lat.' },
      { t: 'listen', q: 'استمع واختر المعنى:', say: 'Mówię po polsku', opts: ['أتحدث البولندية', 'أفهم البولندية', 'أتعلم البولندية'], a: 0, why: 'Mówię po polsku = أتحدث البولندية.', ref: ['w_mowic'] },
      { t: 'order', q: 'رتّب: «أحب القهوة»', tokens: ['Lubię', 'kawę'], answer: 'Lubię kawę', why: 'Lubię + المفعول: kawę (صيغة المفعول من kawa).', ref: ['w_lubic'] }
    ]
  }]
},

/* ============================ الوحدة 11 ============================ */
{
  id: 'a0-u11',
  title: 'الجمل البسيطة',
  desc: 'ستة قوالب جملة تكفيك لأول أسبوع في بولندا',
  icon: 'cards',
  words: [
    { id: 'w_i', pl: 'i', ar: 'و', tr: 'إي', pos: 'حرف عطف', ex: 'Kawa i herbata.', exTr: 'كاڤا إي هېرباتا.', exAr: 'قهوة وشاي.', topic: 'الجمل' },
    { id: 'w_ale', pl: 'ale', ar: 'لكن', tr: 'آلې', pos: 'حرف عطف', ex: 'Mówię trochę, ale nie dużo.', exTr: 'موڤيې تروخې، آلې نيې دوشو.', exAr: 'أتحدث قليلًا، لكن ليس كثيرًا.', topic: 'الجمل' },
    { id: 'w_bardzo', pl: 'bardzo', ar: 'جدًا', tr: 'باردزو', pos: 'ظرف', ex: 'Bardzo dziękuję.', exTr: 'باردزو جينكويې.', exAr: 'شكرًا جزيلًا.', topic: 'الجمل' },
    { id: 'w_tez', pl: 'też', ar: 'أيضًا', tr: 'تېش', pos: 'ظرف', ex: 'Ja też.', exTr: 'يا تېش.', exAr: 'أنا أيضًا.', topic: 'الجمل' },
    { id: 'w_tylko', pl: 'tylko', ar: 'فقط', tr: 'تِلكو', pos: 'ظرف', ex: 'Tylko trochę.', exTr: 'تِلكو تروخې.', exAr: 'قليلًا فقط.', topic: 'الجمل' },
    { id: 'w_juz', pl: 'już', ar: 'بالفعل / الآن', tr: 'يوش', pos: 'ظرف', ex: 'Już rozumiem.', exTr: 'يوش روزوميېم.', exAr: 'أفهم الآن.', topic: 'الجمل' },
    { id: 'w_jeszcze', pl: 'jeszcze', ar: 'لا يزال / بعد', tr: 'يېشچې', pos: 'ظرف', ex: 'Jeszcze nie.', exTr: 'يېشچې نيې.', exAr: 'ليس بعد.', topic: 'الجمل' },
    { id: 'w_troche', pl: 'trochę', ar: 'قليلًا', tr: 'تروخې', pos: 'ظرف', ex: 'Mówię trochę po polsku.', exTr: 'موڤيې تروخې پو پولسكو.', exAr: 'أتحدث البولندية قليلًا.', topic: 'الجمل' },
    { id: 'w_duzo', pl: 'dużo', ar: 'كثيرًا', tr: 'دوشو', pos: 'ظرف', ex: 'Uczę się dużo.', exTr: 'أوتشې شيە دوشو.', exAr: 'أتعلم كثيرًا.', topic: 'الجمل' },
    { id: 'w_ksiazka', pl: 'książka', ar: 'كتاب', tr: 'كشيونشكا', pos: 'اسم', g: 'مؤنث', pl2: 'książki', ex: 'To jest moja książka.', exTr: 'تو يېست مويا كشيونشكا.', exAr: 'هذا كتابي.', topic: 'الجمل' },
    { id: 'w_kawa', pl: 'kawa', ar: 'قهوة', tr: 'كاڤا', pos: 'اسم', g: 'مؤنث', ex: 'Lubię kawę.', exTr: 'لوبيې كاڤې.', exAr: 'أحب القهوة.', topic: 'الجمل' },
    { id: 'w_herbata', pl: 'herbata', ar: 'شاي', tr: 'هېرباتا', pos: 'اسم', g: 'مؤنث', ex: 'Poproszę herbatę.', exTr: 'پوپروشې هېرباتې.', exAr: 'أريد شايًا، من فضلك.', topic: 'الجمل' }
  ],
  lessons: [{
    id: 'a0-u11-l1',
    title: 'ستة قوالب جملة',
    goal: 'تكوّن جملًا صحيحة بسيطة، وتنفيها، وتربط جملتين.',
    minutes: 18,
    blocks: [
      { t: 'p', ar: 'الجملة البولندية الأساسية تتبع ترتيب <b>فاعل + فعل + مفعول</b>، لكن الترتيب مرن لأن نهاية الفعل تحدد الفاعل. في A0 التزم بالترتيب الأساسي، فهو صحيح دائمًا.' },
      { t: 'h', ar: 'القوالب الستة' },
      { t: 'table', head: ['القالب', 'مثال', 'الترجمة'], rows: [
        ['<span class="pl">To jest + اسم</span>', '<span class="pl">To jest dom.</span>', 'هذا بيت.'],
        ['<span class="pl">Jestem + صفة</span>', '<span class="pl">Jestem zmęczona.</span>', 'أنا متعبة.'],
        ['<span class="pl">Mam + مفعول</span>', '<span class="pl">Mam kota.</span>', 'لدي قطة.'],
        ['<span class="pl">Mieszkam w + مكان</span>', '<span class="pl">Mieszkam w Polsce.</span>', 'أسكن في بولندا.'],
        ['<span class="pl">Lubię + مفعول</span>', '<span class="pl">Lubię kawę.</span>', 'أحب القهوة.'],
        ['<span class="pl">Mówię po polsku</span>', '<span class="pl">Mówię trochę po polsku.</span>', 'أتحدث البولندية قليلًا.']
      ] },
      { t: 'note', ar: 'في القالب الثالث والخامس يتغير آخر الاسم: <span class="pl">kota</span> بدل <span class="pl">kot</span>، و<span class="pl">kawę</span> بدل <span class="pl">kawa</span>. هذا لأن الفعل المتعدي يحتاج حالة تُسمى «المفعول به» (accusative). في A0 احفظ الصيغ مع الجملة، وسنشرح القاعدة في A1.' },
      { t: 'h', ar: 'النفي: فقط أضف nie' },
      { t: 'sent', items: [
        { pl: 'To nie jest mój dom.', tr: 'تو نيې يېست موي دوم.', ar: 'هذا ليس بيتي.' },
        { pl: 'Nie mam kota.', tr: 'نيې مام كوتا.', ar: 'ليس لدي قطة.' },
        { pl: 'Nie lubię herbaty.', tr: 'نيې لوبيې هېرباتي.', ar: 'لا أحب الشاي.' },
        { pl: 'Nie mieszkam w Warszawie.', tr: 'نيې ميېشكام ڤې ڤارشاڤيې.', ar: 'لا أسكن في وارسو.' }
      ] },
      { t: 'h', ar: 'الربط: i (و) / ale (لكن)' },
      { t: 'words', ids: ['w_i', 'w_ale', 'w_bardzo', 'w_tez', 'w_tylko', 'w_juz', 'w_jeszcze', 'w_troche', 'w_duzo'] },
      { t: 'sent', items: [
        { pl: 'Mówię trochę po polsku, ale nie za dużo.', tr: 'موڤيې تروخې پو پولسكو، آلې نيې دوشو.', ar: 'أتحدث البولندية قليلًا، لكن ليس كثيرًا.' },
        { pl: 'Lubię kawę i herbatę.', tr: 'لوبيې كاڤې إي هېرباتې.', ar: 'أحب القهوة والشاي.' },
        { pl: 'Już rozumiem!', tr: 'يوش روزوميېم!', ar: 'أفهم الآن!' },
        { pl: 'Jeszcze nie, ale uczę się.', tr: 'يېشچې نيې، آلې أوتشې شيە.', ar: 'ليس بعد، لكنني أتعلم.' }
      ] },
      { t: 'h', ar: 'كلمات مفيدة في الجمل' },
      { t: 'words', ids: ['w_ksiazka', 'w_kawa', 'w_herbata'] },
      { t: 'p', ar: 'الآن تستطيع تكوين عشرات الجمل بنفسك. جرّب أن تقول بصوت عالٍ: «أنا من مصر، أسكن في بولندا، أتحدث البولندية قليلًا، وأحب القهوة». بالبولندية: <span class="pl">Jestem z Egiptu, mieszkam w Polsce, mówię trochę po polsku i lubię kawę.</span>' }
    ],
    quiz: [
      { t: 'mcq', q: 'كيف تنفي «Mam kota»؟', opts: ['Mam nie kota', 'Nie mam kota', 'Mam kota nie'], a: 1, why: 'nie تأتي قبل الفعل مباشرة: Nie mam kota.', ref: ['w_miec'] },
      { t: 'mcq', q: '«أحب الشاي»:', opts: ['Lubię herbata', 'Lubię herbatę', 'Lubię herbaty'], a: 1, why: 'المفعول به من herbata يصبح herbatę.', ref: ['w_herbata'] },
      { t: 'mcq', q: 'ما معنى «ale»؟', opts: ['و', 'لكن', 'أيضًا'], a: 1, why: 'ale = لكن. وi = و، وteż = أيضًا.', ref: ['w_ale'] },
      { t: 'tf', q: 'الجملة «To jest dom» صحيحة ومعناها «هذا بيت».', a: true, why: 'نعم، القالب To jest + اسم هو أبسط قالب للتعريف.' },
      { t: 'order', q: 'رتّب: «أسكن في بولندا»', tokens: ['Mieszkam', 'w', 'Polsce'], answer: 'Mieszkam w Polsce', why: 'Mieszkam w + المكان بالصيغة المحلية: w Polsce.' },
      { t: 'mcq', q: '«ليس بعد»:', opts: ['Już nie', 'Jeszcze nie', 'Też nie'], a: 1, why: 'Jeszcze nie = ليس بعد. وjuż = بالفعل/الآن.', ref: ['w_jeszcze'] },
      { t: 'fill', q: 'أكمل: Nie ___ czasu. (ليس لدي وقت)', answers: ['mam'], why: 'النفي: nie mam czasu.' }
    ]
  }]
},

/* ============================ الوحدة 12 ============================ */
{
  id: 'a0-u12',
  title: 'تكوين الأسئلة',
  desc: 'أدوات الاستفهام، والسؤال بـ czy، وسؤال النبرة',
  icon: 'cards',
  words: [
    { id: 'w_kto', pl: 'kto', ar: 'من', tr: 'كتو', pos: 'أداة استفهام', ex: 'Kto to jest?', exTr: 'كتو تو يېست؟', exAr: 'من هذا؟', topic: 'الأسئلة' },
    { id: 'w_co', pl: 'co', ar: 'ماذا', tr: 'تسو', pos: 'أداة استفهام', ex: 'Co to jest?', exTr: 'تسو تو يېست؟', exAr: 'ما هذا؟', topic: 'الأسئلة' },
    { id: 'w_gdzie', pl: 'gdzie', ar: 'أين', tr: 'گجيې', pos: 'أداة استفهام', ex: 'Gdzie jesteś?', exTr: 'گجيې يېستېش؟', exAr: 'أين أنت؟', topic: 'الأسئلة' },
    { id: 'w_kiedy', pl: 'kiedy', ar: 'متى', tr: 'كيېدي', pos: 'أداة استفهام', ex: 'Kiedy zaczyna się lekcja?', exTr: 'كيېدي زاتشينا شيە لېكتسيا؟', exAr: 'متى يبدأ الدرس؟', topic: 'الأسئلة' },
    { id: 'w_jak', pl: 'jak', ar: 'كيف', tr: 'ياك', pos: 'أداة استفهام', ex: 'Jak się masz?', exTr: 'ياك شيە ماش؟', exAr: 'كيف حالك؟', topic: 'الأسئلة' },
    { id: 'w_dlaczego', pl: 'dlaczego', ar: 'لماذا', tr: 'دلاتشېگو', pos: 'أداة استفهام', ex: 'Dlaczego nie?', exTr: 'دلاتشېگو نيې؟', exAr: 'لماذا لا؟', topic: 'الأسئلة' },
    { id: 'w_ile', pl: 'ile', ar: 'كم', tr: 'إيلې', pos: 'أداة استفهام', ex: 'Ile to kosztuje?', exTr: 'إيلې تو كوشتويې؟', exAr: 'كم يكلف هذا؟', topic: 'الأسئلة' },
    { id: 'w_jaki', pl: 'jaki / jaka / jakie', ar: 'أي / ما نوع', tr: 'ياكي / ياكا / ياكيې', pos: 'أداة استفهام', ex: 'Jaki to kolor?', exTr: 'ياكي تو كولور؟', exAr: 'ما هذا اللون؟', topic: 'الأسئلة' },
    { id: 'w_ktory', pl: 'który', ar: 'أيّ (من بين)', tr: 'كتوري', pos: 'أداة استفهام', ex: 'Który autobus jedzie do centrum?', exTr: 'كتوري أوتوبوس يېجيې دو تسېنتروم؟', exAr: 'أي حافلة تذهب إلى المركز؟', topic: 'الأسئلة' },
    { id: 'w_czy', pl: 'czy', ar: 'هل', tr: 'تشي', pos: 'أداة استفهام', ex: 'Czy mówisz po polsku?', exTr: 'تشي موڤيش پو پولسكو؟', exAr: 'هل تتحدث البولندية؟', topic: 'الأسئلة' },
    { id: 'w_skad', pl: 'skąd', ar: 'من أين', tr: 'سكونت', pos: 'أداة استفهام', ex: 'Skąd jesteś?', exTr: 'سكونت يېستېش؟', exAr: 'من أين أنت؟', topic: 'الأسئلة' },
    { id: 'w_dokad', pl: 'dokąd', ar: 'إلى أين', tr: 'دوكونت', pos: 'أداة استفهام', ex: 'Dokąd idziesz?', exTr: 'دوكونت إيجيېش؟', exAr: 'إلى أين تذهب؟', topic: 'الأسئلة' }
  ],
  lessons: [{
    id: 'a0-u12-l1',
    title: 'كيف تسأل بالبولندية',
    goal: 'تسأل سؤالًا بأداة استفهام، وتسأل سؤال «نعم/لا» بطريقتين، وتعرف موضع أداة الاستفهام.',
    minutes: 18,
    blocks: [
      { t: 'p', ar: 'البولندية فيها طريقتان للسؤال: سؤال بأداة استفهام (من، ماذا، أين…) وسؤال «نعم أو لا». كلاهما له قواعد واضحة وسهلة.' },
      { t: 'h', ar: '1) أدوات الاستفهام' },
      { t: 'words', ids: ['w_kto', 'w_co', 'w_gdzie', 'w_kiedy', 'w_jak', 'w_dlaczego', 'w_ile', 'w_jaki', 'w_ktory', 'w_skad', 'w_dokad'] },
      { t: 'p', ar: 'أداة الاستفهام تأتي في <b>أول الجملة</b> غالبًا، وبعدها الفعل: <span class="pl">Gdzie jesteś?</span> (أين أنت؟)، <span class="pl">Kiedy idziesz?</span> (متى تذهب؟). هذا يشبه العربية.' },
      { t: 'note', ar: 'انتبه للفرق بين <span class="pl">skąd</span> (من أين — الحركة من مكان) و<span class="pl">gdzie</span> (أين — المكان نفسه) و<span class="pl">dokąd</span> (إلى أين — الحركة إلى مكان). في العربية كلمة «أين» تغطي الثلاثة، وفي البولندية لا.' },
      { t: 'h', ar: '2) السؤال بـ czy (هل)' },
      { t: 'p', ar: 'للسؤال الذي جوابه «نعم» أو «لا»، نضع <span class="pl">czy</span> في بداية الجملة، وتبقى بقية الجملة كما هي: <span class="pl">Mówisz po polsku.</span> (تتحدث البولندية) ← <span class="pl">Czy mówisz po polsku?</span> (هل تتحدث البولندية؟).' },
      { t: 'p', ar: 'يمكن أيضًا حذف <span class="pl">czy</span> والاعتماد على <b>نبرة الصوت الصاعدة</b> في نهاية الجملة: <span class="pl">Mówisz po polsku?</span> — وهذا شائع جدًا في الكلام اليومي. في الكتابة الرسمية استخدم <span class="pl">czy</span>.' },
      { t: 'h', ar: 'أمثلة كاملة' },
      { t: 'sent', items: [
        { pl: 'Kto to jest?', tr: 'كتو تو يېست؟', ar: 'من هذا؟' },
        { pl: 'Co to jest?', tr: 'تسو تو يېست؟', ar: 'ما هذا؟' },
        { pl: 'Gdzie jest toaleta?', tr: 'گجيې يېست توالېتا؟', ar: 'أين الحمام؟' },
        { pl: 'Kiedy zaczyna się lekcja?', tr: 'كيېدي زاتشينا شيە لېكتسيا؟', ar: 'متى يبدأ الدرس؟' },
        { pl: 'Jak masz na imię?', tr: 'ياك ماش نا إيميې؟', ar: 'ما اسمك الأول؟' },
        { pl: 'Dlaczego nie rozumiem?', tr: 'دلاتشېگو نيې روزوميېم؟', ar: 'لماذا لا أفهم؟' },
        { pl: 'Ile masz lat?', tr: 'إيلې ماش لات؟', ar: 'كم عمرك؟' },
        { pl: 'Skąd jesteś?', tr: 'سكونت يېستېش؟', ar: 'من أين أنت؟' },
        { pl: 'Czy mówisz po angielsku?', tr: 'تشي موڤيش پو انگيېلسكو؟', ar: 'هل تتحدث الإنجليزية؟' },
        { pl: 'Czy to jest daleko?', tr: 'تشي تو يېست دالېكو؟', ar: 'هل هذا بعيد؟' }
      ] },
      { t: 'h', ar: 'كيف تجيب' },
      { t: 'table', head: ['السؤال', 'جواب نعم', 'جواب لا'], rows: [
        ['<span class="pl">Czy mówisz po polsku?</span>', '<span class="pl">Tak, mówię.</span>', '<span class="pl">Nie, nie mówię.</span>'],
        ['<span class="pl">Czy masz czas?</span>', '<span class="pl">Tak, mam.</span>', '<span class="pl">Nie, nie mam.</span>'],
        ['<span class="pl">Czy to jest daleko?</span>', '<span class="pl">Tak, daleko.</span>', '<span class="pl">Nie, blisko.</span>']
      ] },
      { t: 'p', ar: 'كلمة <span class="pl">przepraszam</span> قبل السؤال تجعله مهذبًا: <span class="pl">Przepraszam, gdzie jest dworzec?</span> (عفوًا، أين محطة القطار؟). استخدمها كثيرًا في الشارع، فالبولنديون يقدّرون المحاولة.' }
    ],
    quiz: [
      { t: 'mcq', q: 'كيف تسأل «أين الحمام؟»', opts: ['Kto jest toaleta?', 'Gdzie jest toaleta?', 'Kiedy jest toaleta?'], a: 1, why: 'gdzie = أين. kto = من، kiedy = متى.', ref: ['w_gdzie'] },
      { t: 'mcq', q: 'ما معنى «czy»؟', opts: ['هل', 'ماذا', 'لماذا'], a: 0, why: 'czy تُستخدم لبدء سؤال جوابه نعم أو لا.', ref: ['w_czy'] },
      { t: 'mcq', q: '«من أين أنت؟»:', opts: ['Gdzie jesteś?', 'Skąd jesteś?', 'Dokąd jesteś?'], a: 1, why: 'skąd = من أين. gdzie = أين (مكان)، dokąd = إلى أين.', ref: ['w_skad'] },
      { t: 'mcq', q: 'أي كلمة تعني «لماذا»؟', opts: ['kiedy', 'dlaczego', 'jak'], a: 1, why: 'dlaczego = لماذا. kiedy = متى، jak = كيف.', ref: ['w_dlaczego'] },
      { t: 'order', q: 'رتّب السؤال: «هل تتحدث البولندية؟»', tokens: ['Czy', 'mówisz', 'po', 'polsku'], answer: 'Czy mówisz po polsku', why: 'czy في البداية ثم الفعل ثم بقية الجملة.', ref: ['w_czy'] },
      { t: 'fill', q: 'أكمل السؤال: ___ masz lat? (كم عمرك؟)', answers: ['Ile'], why: 'Ile = كم، وتُستخدم للسؤال عن العدد.', ref: ['w_ile'] },
      { t: 'listen', q: 'استمع واختر السؤال الصحيح:', say: 'Kto to jest', opts: ['من هذا؟', 'ما هذا؟', 'أين هذا؟'], a: 0, why: 'Kto to jest? = من هذا؟', ref: ['w_kto'] },
      { t: 'tf', q: 'يمكن السؤال في البولندية بدون «czy» باستخدام نبرة الصوت فقط.', a: true, why: 'نعم، نبرة صاعدة في نهاية الجملة تجعلها سؤالًا: Mówisz po polsku?' }
    ]
  }]
}
],

exam: {
  id: 'a0-exam',
  title: 'الامتحان النهائي — المستوى التمهيدي A0',
  desc: '25 سؤالًا تغطي كل وحدات المستوى: الحروف والنطق، التحيات، التعارف، الأرقام، الألوان، الأيام، الشهور، الضمائر، الأفعال، الجمل والأسئلة.',
  pass: 70,
  minutes: 20,
  questions: [
    { t: 'mcq', q: 'كيف تُنطق كلمة «woda»؟', opts: ['وودا', 'ڤودا', 'بودا'], a: 1, why: 'الحرف w يُنطق «ڤ».' },
    { t: 'mcq', q: 'أي حرف يُنطق «و» في البولندية؟', opts: ['w', 'ł', 'l'], a: 1, why: 'ł = «و»، مثل mały «ماوي».' },
    { t: 'mcq', q: 'كيف تُنطق «szkoła»؟', opts: ['شكوا', 'سكولا', 'ژكوا'], a: 0, why: 'sz = «ش» وł = «و».' },
    { t: 'mcq', q: 'في «pięć»، كيف تُنطق ę قبل ć؟', opts: ['إين', 'إين ناعمة (أقرب لـ «إينْي»)', 'إي'], a: 1, why: 'ę قبل ć تصبح ناعمة، وتُكتب تقريبًا «پيينتش».' },
    { t: 'tf', q: 'الحرفان rz و ż يُنطقان نفس الصوت.', a: true, why: 'كلاهما «ژ».' },
    { t: 'mcq', q: 'تدخل متجرًا في الصباح، ماذا تقول؟', opts: ['Cześć!', 'Dzień dobry!', 'Dobranoc!'], a: 1, why: 'مع الغرباء: Dzień dobry.' },
    { t: 'mcq', q: 'ما معنى «przepraszam»؟', opts: ['شكرًا', 'عفوًا / آسف', 'إلى اللقاء'], a: 1, why: 'przepraszam = عفوًا / آسف.' },
    { t: 'mcq', q: '«لا أفهم»:', opts: ['Nie wiem', 'Nie rozumiem', 'Nie mówię'], a: 1, why: 'nie rozumiem = لا أفهم.' },
    { t: 'mcq', q: 'كيف تسأل رسميًا «ما اسمك يا سيدتي؟»', opts: ['Jak się nazywasz?', 'Jak się pani nazywa?', 'Jak masz na imię?'], a: 1, why: 'مع امرأة رسميًا: Jak się pani nazywa?' },
    { t: 'mcq', q: '«أنا من مصر»:', opts: ['Jestem z Egiptu', 'Jestem w Egipcie', 'Mieszkam z Egiptu'], a: 0, why: 'z Egiptu = من مصر.' },
    { t: 'mcq', q: '«أسكن في بولندا»:', opts: ['Mieszkam z Polski', 'Mieszkam w Polsce', 'Jestem w Polsce'], a: 1, why: 'Mieszkam w Polsce.' },
    { t: 'mcq', q: 'عمرك 24 سنة. الصيغة الصحيحة:', opts: ['Mam dwadzieścia cztery lata', 'Mam dwadzieścia cztery lat', 'Mam dwadzieścia cztery rok'], a: 0, why: 'الأعداد 2-4 تأخذ lata.' },
    { t: 'mcq', q: 'ما هو الرقم «dziewięć»؟', opts: ['9', '10', '19'], a: 0, why: 'dziewięć = 9.' },
    { t: 'mcq', q: '15 بالبولندية:', opts: ['pięć', 'piętnaście', 'pięćdziesiąt'], a: 1, why: 'piętnaście = 15.' },
    { t: 'mcq', q: '«بيت أبيض»:', opts: ['biała dom', 'biały dom', 'białe dom'], a: 1, why: 'dom مذكر → biały.' },
    { t: 'mcq', q: 'ما معنى «żółty»؟', opts: ['أحمر', 'أصفر', 'أخضر'], a: 1, why: 'żółty = أصفر.' },
    { t: 'mcq', q: 'ما هو «czwartek»؟', opts: ['الثلاثاء', 'الخميس', 'الجمعة'], a: 1, why: 'czwartek = الخميس.' },
    { t: 'mcq', q: '«يوم السبت»:', opts: ['w sobota', 'w sobotę', 'w soboty'], a: 1, why: 'بعد w: w sobotę.' },
    { t: 'mcq', q: 'أي شهر هو «grudzień»؟', opts: ['ديسمبر', 'سبتمبر', 'نوفمبر'], a: 0, why: 'grudzień = ديسمبر.' },
    { t: 'mcq', q: 'أي ضمير يعني «هنّ»؟', opts: ['oni', 'one', 'wy'], a: 1, why: 'one = هنّ.' },
    { t: 'mcq', q: '«أختي»:', opts: ['mój siostra', 'moja siostra', 'moje siostra'], a: 1, why: 'siostra مؤنث → moja.' },
    { t: 'mcq', q: 'تصريف «być» مع «نحن»:', opts: ['jesteśmy', 'jesteście', 'są'], a: 0, why: 'jesteśmy = نحن نكون.' },
    { t: 'mcq', q: '«ليس لدي وقت»:', opts: ['Nie mam czasu', 'Nie jestem czasu', 'Mam nie czasu'], a: 0, why: 'nie قبل الفعل: nie mam czasu.' },
    { t: 'mcq', q: 'كيف تسأل «أين الحمام؟»', opts: ['Kto jest toaleta?', 'Gdzie jest toaleta?', 'Kiedy jest toaleta?'], a: 1, why: 'gdzie = أين.' },
    { t: 'mcq', q: '«هل تتحدث البولندية؟»', opts: ['Czy mówisz po polsku?', 'Kto mówisz po polsku?', 'Gdzie mówisz po polsku?'], a: 0, why: 'czy تبدأ سؤال نعم/لا.' }
  ]
}
});
