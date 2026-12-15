/* POLSKI STEP BY STEP — guided conversation trainer (A0)
   Ready-made dialogues, not an AI: the learner answers a scripted line, the app
   checks it and explains why. Every Polish line here uses vocabulary already
   taught in A0 (or a short fixed phrase listed in docs/review-a0.csv). */
window.PSS = window.PSS || {};

PSS.talk = [
  {
    id: 't-cafe',
    title: 'في المقهى',
    desc: 'تطلب قهوة، تسأل عن السعر، وتدفع.',
    topic: 'الأرقام والطلب',
    topicKey: 'numbers',
    lesson: 'a0-u5-l1',
    lessonTitle: 'الأرقام من 0 إلى 1000',
    say: { pl: 'Poproszę dwie kawy.', tr: 'پوپروشې دڤيې كاڤي.', ar: 'قهوتين، من فضلك.' },
    steps: [
      {
        who: 'البائع',
        pl: 'Dzień dobry! Co podać?',
        tr: 'جييني دوبري! تسو بوداتش؟',
        ar: 'صباح الخير! ماذا أقدّم لك؟',
        opts: [
          { pl: 'Poproszę dwie kawy.', tr: 'پوپروشې دڤيې كاڤي.', ar: 'قهوتين، من فضلك.', ok: true, why: 'تمام. «Poproszę» هي الطريقة المهذبة للطلب في بولندا، و«dwie kawy» = قهوتين.' },
          { pl: 'Do widzenia!', tr: 'دو ڤيدزينيا!', ar: 'إلى اللقاء!', ok: false, why: 'دي تحية وداع، مش طلب. لو قلتها كده هتكون ماشية من غير ما تطلب حاجة.' },
          { pl: 'Nie rozumiem.', tr: 'نيې روزوميېم.', ar: 'لا أفهم.', ok: false, why: 'جملة صحيحة، لكنها مش رد على «ماذا أقدّم لك». لو مش فاهمة قول «Przepraszam, nie rozumiem» وبعدها اطلب.' }
        ],
        simple: {
          pl: 'Kawa czy herbata?',
          tr: 'كاڤا تشي هېرباتا؟',
          ar: 'قهوة ولا شاي؟',
          opts: [
            { pl: 'Kawa, proszę.', tr: 'كاڤا، پروشې.', ar: 'قهوة، من فضلك.', ok: true, why: '«proszę» هنا معناها من فضلك، وماشية مع الطلب.' },
            { pl: 'Dobranoc.', tr: 'دوبرانوتس.', ar: 'تصبح على خير.', ok: false, why: '«Dobranoc» بتتقال بالليل وقت النوم، مش في المقهى الصبح.' }
          ]
        }
      },
      {
        who: 'البائع',
        pl: 'Proszę bardzo. Coś jeszcze?',
        tr: 'پروشې بارдзو. تسوش يشچې؟',
        ar: 'اتفضل. أي حاجة تانية؟',
        opts: [
          { pl: 'Nie, dziękuję. Ile to kosztuje?', tr: 'نيې، جينكويې. إيلې تو كوشتويې؟', ar: 'لا، شكرًا. كم يكلف هذا؟', ok: true, why: 'رد كامل: رفض مهذب ثم سؤال عن السعر.' },
          { pl: 'Tak, mam dwadzieścia cztery lata.', tr: 'تاك، مام دڤاجيېشچا تشتېري لاتا.', ar: 'أيوه، عمري أربع وعشرين سنة.', ok: false, why: '«mam … lat» للإجابة عن العمر، ومش معناها إنك عايزة حاجة تانية.' },
          { pl: 'Dziś jest poniedziałek.', tr: 'جيش يېست پونيېجياوېك.', ar: 'اليوم الاثنين.', ok: false, why: 'كلام عن اليوم، مالوش علاقة بالطلب.' }
        ],
        simple: {
          pl: 'Coś jeszcze?',
          tr: 'تسوش يشچې؟',
          ar: 'أي حاجة تانية؟',
          opts: [
            { pl: 'Nie, dziękuję.', tr: 'نيې، جينكويې.', ar: 'لا، شكرًا.', ok: true, why: '«Nie, dziękuję» رد مهذب لما مش عايزة حاجة.' },
            { pl: 'Tak, jestem z Egiptu.', tr: 'تاك، يېستېم زې إېگيپتو.', ar: 'أيوه، أنا من مصر.', ok: false, why: '«jestem z Egiptu» بتقول منين إنت، ومش بتطلب حاجة.' }
          ]
        }
      },
      {
        who: 'البائع',
        pl: 'To kosztuje piętnaście złotych.',
        tr: 'تو كوشتويې پيېنتناشچې زْڤوتِخ.',
        ar: 'ده بخمسة عشر زلوتي.',
        opts: [
          { pl: 'Oto piętnaście złotych.', tr: 'أوتو پيېنتناشچې زْڤوتِخ.', ar: 'اتفضل، خمسة عشر زلوتي.', ok: true, why: '«Oto» معناها ها هو / اتفضل، وبتتقال لما تسلّم حاجة بإيدك.' },
          { pl: 'Mam dwadzieścia cztery lata.', tr: 'مام دڤاجيېشچا تشتېري لاتا.', ar: 'عمري أربع وعشرين سنة.', ok: false, why: 'ده عن عمرك، مش عن الفلوس.' },
          { pl: 'Gdzie jest toaleta?', tr: 'گجيې يېست توالېتا؟', ar: 'أين الحمام؟', ok: false, why: 'سؤال عن الحمام، مش رد على السعر.' }
        ],
        simple: {
          pl: 'Piętnaście złotych, proszę.',
          tr: 'پيېنتناشچې زْڤوتِخ، پروشې.',
          ar: 'خمسة عشر زلوتي، اتفضل.',
          opts: [
            { pl: 'Oto piętnaście złotych.', tr: 'أوتو پيېنتناشچې زْڤوتِخ.', ar: 'اتفضل، خمسة عشر زلوتي.', ok: true, why: 'بتسلّم المبلغ وتقول «Oto» = اتفضل.' },
            { pl: 'Smacznego.', tr: 'سماتشنېگو.', ar: 'بالهناء والشفاء.', ok: false, why: '«Smacznego» بتتقال قبل الأكل، مش وقت الدفع.' }
          ]
        }
      },
      {
        who: 'البائع',
        pl: 'Dziękuję. Smacznego!',
        tr: 'جينكويې. سماتشنېگو!',
        ar: 'شكرًا. بالهناء والشفاء!',
        opts: [
          { pl: 'Dziękuję, do widzenia!', tr: 'جينكويې، دو ڤيدزينيا!', ar: 'شكرًا، إلى اللقاء!', ok: true, why: 'شكر ثم وداع: أحسن ختام للموقف.' },
          { pl: 'Nie mam czasu.', tr: 'نيې مام تشاسو.', ar: 'ليس لدي وقت.', ok: false, why: '«مش عندي وقت» مشي معناها السلام، وبتطلع قليلة الذوق في الآخر.' },
          { pl: 'Tak, poproszę.', tr: 'تاك، پوپروشې.', ar: 'أيوه، من فضلك.', ok: false, why: '«أيوه، من فضلك» رد على عرض، مش على «بالهناء».' }
        ],
        simple: {
          pl: 'Do widzenia!',
          tr: 'دو ڤيدزينيا!',
          ar: 'إلى اللقاء!',
          opts: [
            { pl: 'Do widzenia!', tr: 'دو ڤيدزينيا!', ar: 'إلى اللقاء!', ok: true, why: 'نفس التحية في الرد مناسبة تمامًا.' },
            { pl: 'Ile masz lat?', tr: 'إيلې ماش لات؟', ar: 'كم عمرك؟', ok: false, why: 'سؤال عن العمر مش مناسب وقت الوداع.' }
          ]
        }
      }
    ]
  },
  {
    id: 't-meet',
    title: 'أول لقاء',
    desc: 'تعرّف بنفسك، تقول من أين أنت وأين تسكن.',
    topic: 'التعارف',
    topicKey: 'intro',
    lesson: 'a0-u4-l1',
    lessonTitle: 'من أنا؟ تقديم نفسك',
    say: { pl: 'Jestem z Egiptu.', tr: 'يېستېم زې إېگيپتو.', ar: 'أنا من مصر.' },
    steps: [
      {
        who: 'شخص جديد',
        pl: 'Cześć! Jak się masz?',
        tr: 'تشيشتش! ياك شيە ماش؟',
        ar: 'أهلًا! إزيك؟',
        opts: [
          { pl: 'Dobrze, dziękuję. A ty?', tr: 'دوبژې، جينكويې. آ تي؟', ar: 'بخير، شكرًا. وأنت؟', ok: true, why: 'رد كامل على «إزيك» ثم سؤال متبادل — كده الكلام بيكمل.' },
          { pl: 'Do widzenia!', tr: 'دو ڤيدزينيا!', ar: 'إلى اللقاء!', ok: false, why: 'وداع في أول الكلام، عكس المطلوب.' },
          { pl: 'Zima jest zimna.', tr: 'جيما يېست جيمنا.', ar: 'الشتاء بارد.', ok: false, why: 'كلام عن الجو، مش رد على السؤال.' }
        ],
        simple: {
          pl: 'Dobrze?',
          tr: 'دوبژې؟',
          ar: 'كويسة؟',
          opts: [
            { pl: 'Tak, dobrze.', tr: 'تاك، دوبژې.', ar: 'أيوه، كويسة.', ok: true, why: 'رد قصير ومباشر على سؤال من كلمة واحدة.' },
            { pl: 'Nie, to jest daleko.', tr: 'نيې، تو يېست دالېكو.', ar: 'لأ، ده بعيد.', ok: false, why: '«بعيد» كلام عن مكان، مش عن حالك.' }
          ]
        }
      },
      {
        who: 'شخص جديد',
        pl: 'Skąd jesteś?',
        tr: 'سكونت يېستېش؟',
        ar: 'منين إنت؟',
        opts: [
          { pl: 'Jestem z Egiptu.', tr: 'يېستېم زې إېگيپتو.', ar: 'أنا من مصر.', ok: true, why: '«jestem z + البلد» هي صيغة الرد على «منين».' },
          { pl: 'Mam dwadzieścia cztery lata.', tr: 'مام دڤاجيېشچا تشتېري لاتا.', ar: 'عمري أربع وعشرين سنة.', ok: false, why: 'ده رد على «كم عمرك»، مش على «منين».' },
          { pl: 'Mieszkam w Gdańsku.', tr: 'ميېشكام ڤې گدانسكو.', ar: 'أسكن في غدانسك.', ok: false, why: 'ده مكان سكنك الحالي، والسؤال عن البلد اللي إنت منها.' }
        ],
        simple: {
          pl: 'Jesteś z Polski?',
          tr: 'يېستېش زې پولسكي؟',
          ar: 'إنت من بولندا؟',
          opts: [
            { pl: 'Nie, jestem z Egiptu.', tr: 'نيې، يېستېم زې إېگيپتو.', ar: 'لأ، أنا من مصر.', ok: true, why: '«Nie» ثم التصحيح — أسلوب طبيعي جدًا.' },
            { pl: 'Tak, mam kota.', tr: 'تاك، مام كوتا.', ar: 'أيوه، عندي قطة.', ok: false, why: '«عندي قطة» مش رد على سؤال عن البلد.' }
          ]
        }
      },
      {
        who: 'شخص جديد',
        pl: 'Gdzie mieszkasz?',
        tr: 'گجيې ميېشكاش؟',
        ar: 'بتسكن فين؟',
        opts: [
          { pl: 'Mieszkam w Gdańsku.', tr: 'ميېشكام ڤې گدانسكو.', ar: 'أسكن في غدانسك.', ok: true, why: '«mieszkam w + المدينة» هي الصيغة الصح.' },
          { pl: 'Mówię trochę po polsku.', tr: 'موڤيې تروخې پو پولسكو.', ar: 'أتحدث البولندية قليلًا.', ok: false, why: 'ده عن اللغة، مش عن مكان السكن.' },
          { pl: 'Dziś jest poniedziałek.', tr: 'جيش يېست پونيېجياوېك.', ar: 'اليوم الاثنين.', ok: false, why: 'ده عن اليوم.' }
        ],
        simple: {
          pl: 'Mieszkasz w Polsce?',
          tr: 'ميېشكاش ڤې پولسكي؟',
          ar: 'بتسكن في بولندا؟',
          opts: [
            { pl: 'Tak, mieszkam w Polsce.', tr: 'تاك، ميېشكام ڤې پولسكي.', ar: 'أيوه، أسكن في بولندا.', ok: true, why: 'إعادة الفعل في الرد بأسلوب طبيعي.' },
            { pl: 'Nie, dziękuję.', tr: 'نيې، جينكويې.', ar: 'لا، شكرًا.', ok: false, why: '«لا شكرًا» رد على عرض، مش إجابة على سؤال.' }
          ]
        }
      },
      {
        who: 'شخص جديد',
        pl: 'Czy mówisz po polsku?',
        tr: 'تشي موڤيش پو پولسكو؟',
        ar: 'بتتكلم بولندي؟',
        opts: [
          { pl: 'Tak, mówię trochę po polsku.', tr: 'تاك، موڤيې تروخې پو پولسكو.', ar: 'أيوه، أتكلم البولندية قليلًا.', ok: true, why: '«mówię trochę» = بتكلم شوية، وهي أنسب إجابة في A0.' },
          { pl: 'Nie rozumiem.', tr: 'نيې روزوميېم.', ar: 'لا أفهم.', ok: false, why: 'ممكن تكون صحيحة في موقف تاني، لكن السؤال هنا عن لغتك إنت.' },
          { pl: 'Smacznego!', tr: 'سماتشنېگو!', ar: 'بالهناء والشفاء!', ok: false, why: 'دي تحية أكل، مش إجابة.' }
        ],
        simple: {
          pl: 'Mówisz po polsku?',
          tr: 'موڤيش پو پولسكو؟',
          ar: 'بتتكلم بولندي؟',
          opts: [
            { pl: 'Trochę.', tr: 'تروخې.', ar: 'شوية.', ok: true, why: 'كلمة واحدة كافية، وطبيعية جدًا في الكلام.' },
            { pl: 'Ile to kosztuje?', tr: 'إيلې تو كوشتويې؟', ar: 'كم يكلف هذا؟', ok: false, why: 'ده سؤال عن السعر.' }
          ]
        }
      },
      {
        who: 'شخص جديد',
        pl: 'Miło cię poznać!',
        tr: 'ميوو تشيە پوزناتش!',
        ar: 'سعيد بمعرفتك!',
        opts: [
          { pl: 'Miło mi!', tr: 'ميوو مي!', ar: 'وأنا كذلك! (حرفيًا: سعيد/ة أيضًا)', ok: true, why: 'الرد الثابت على «Miło cię poznać» هو «Miło mi».' },
          { pl: 'Ile masz lat?', tr: 'إيلې ماش لات؟', ar: 'كم عمرك؟', ok: false, why: 'سؤال شخصي في أول لقاء، ومش رد على التحية.' },
          { pl: 'Gdzie jest toaleta?', tr: 'گجيې يېست توالېتا؟', ar: 'أين الحمام؟', ok: false, why: 'سؤال عن المكان، مش رد.' }
        ],
        simple: {
          pl: 'Miło mi!',
          tr: 'ميوو مي!',
          ar: 'وأنا كذلك!',
          opts: [
            { pl: 'Miło mi!', tr: 'ميوو مي!', ar: 'وأنا كذلك!', ok: true, why: 'نفس الجملة تصلح ردًا.' },
            { pl: 'Dobranoc.', tr: 'دوبرانوتس.', ar: 'تصبح على خير.', ok: false, why: 'دي تحية نوم، مش رد على تعارف.' }
          ]
        }
      }
    ]
  },
  {
    id: 't-way',
    title: 'تسأل عن الطريق',
    desc: 'تسأل غريب عن الحمام، تفهم الإجابة، وتشكره.',
    topic: 'تكوين الأسئلة',
    topicKey: 'questions',
    lesson: 'a0-u12-l1',
    lessonTitle: 'كيف تسأل بالبولندية',
    say: { pl: 'Przepraszam, gdzie jest toaleta?', tr: 'پژېپراشام، گجيې يېست توالېتا؟', ar: 'عفوًا، أين الحمام؟' },
    steps: [
      {
        who: 'شخص في الشارع',
        pl: 'Słucham?',
        tr: 'سووخام؟',
        ar: 'نعم؟ (بمعنى: تحتاج حاجة؟)',
        opts: [
          { pl: 'Przepraszam, gdzie jest toaleta?', tr: 'پژېپراشام، گجيې يېست توالېتا؟', ar: 'عفوًا، أين الحمام؟', ok: true, why: '«Przepraszam» قبل ما تسأل حد غريب = أدب، وبعدها السؤال.' },
          { pl: 'Dobranoc!', tr: 'دوبرانوتس!', ar: 'تصبح على خير!', ok: false, why: 'دي تحية نوم، مش سؤال.' },
          { pl: 'Mam dwadzieścia cztery lata.', tr: 'مام دڤاجيېشچا تشتېري لاتا.', ar: 'عمري أربع وعشرين سنة.', ok: false, why: 'مفيش حد سألك عن عمرك.' }
        ],
        simple: {
          pl: 'Toaleta?',
          tr: 'توالېتا؟',
          ar: 'الحمام؟',
          opts: [
            { pl: 'Tak, gdzie jest toaleta?', tr: 'تاك، گجيې يېست توالېتا؟', ar: 'أيوه، أين الحمام؟', ok: true, why: 'كلمة واحدة + السؤال = طلب واضح.' },
            { pl: 'Nie, smacznego.', tr: 'نيې، سماتشنېگو.', ar: 'لا، بالهناء.', ok: false, why: '«بالهناء» مش ليها معنى هنا.' }
          ]
        }
      },
      {
        who: 'شخص في الشارع',
        pl: 'Toaleta jest tam, na prawo.',
        tr: 'توالېتا يېست تام، نا پراڤو.',
        ar: 'الحمام هناك، على اليمين.',
        opts: [
          { pl: 'Czy to jest daleko?', tr: 'تشي تو يېست دالېكو؟', ar: 'هل هذا بعيد؟', ok: true, why: 'سؤال متابعة طبيعي بعد ما عرفت الاتجاه.' },
          { pl: 'Smacznego!', tr: 'سماتشنېگو!', ar: 'بالهناء والشفاء!', ok: false, why: 'مش وقت أكل.' },
          { pl: 'Jestem z Egiptu.', tr: 'يېستېم زې إېگيپتو.', ar: 'أنا من مصر.', ok: false, why: 'معلومة ملهاش علاقة بالسؤال.' }
        ],
        simple: {
          pl: 'Daleko?',
          tr: 'دالېكو؟',
          ar: 'بعيد؟',
          opts: [
            { pl: 'Czy to jest daleko?', tr: 'تشي تو يېست دالېكو؟', ar: 'هل هذا بعيد؟', ok: true, why: '«Czy» بتخلي الجملة سؤال، وده الشكل الكامل.' },
            { pl: 'Tak, dziękuję.', tr: 'تاك، جينكويې.', ar: 'أيوه، شكرًا.', ok: false, why: '«أيوه، شكرًا» مش سؤال، ومش رد منطقي.' }
          ]
        }
      },
      {
        who: 'شخص في الشارع',
        pl: 'Nie, to jest blisko.',
        tr: 'نيې، تو يېست بليسكو.',
        ar: 'لأ، ده قريب.',
        opts: [
          { pl: 'Dziękuję bardzo!', tr: 'جينكويې بارдзو!', ar: 'شكرًا جدًا!', ok: true, why: 'الشكر واجب بعد ما حد ساعدك.' },
          { pl: 'Mam kota.', tr: 'مام كوتا.', ar: 'عندي قطة.', ok: false, why: 'معلومة ملهاش علاقة.' },
          { pl: 'Nie mam czasu.', tr: 'نيې مام تشاسو.', ar: 'ليس لدي وقت.', ok: false, why: 'مش مناسب بعد ما الراجل ساعدك.' }
        ],
        simple: {
          pl: 'Blisko?',
          tr: 'بليسكو؟',
          ar: 'قريب؟',
          opts: [
            { pl: 'Dziękuję!', tr: 'جينكويې!', ar: 'شكرًا!', ok: true, why: 'كلمة شكر واحدة كافية.' },
            { pl: 'Do widzenia, herbata.', tr: 'دو ڤيدزينيا، هېرباتا.', ar: 'إلى اللقاء، شاي.', ok: false, why: 'جملة ملهاش معنى.' }
          ]
        }
      },
      {
        who: 'شخص في الشارع',
        pl: 'Nie ma za co.',
        tr: 'نيې ما زا تسو.',
        ar: 'العفو (حرفيًا: لا شيء يستدعي الشكر).',
        opts: [
          { pl: 'Do widzenia!', tr: 'دو ڤيدزينيا!', ar: 'إلى اللقاء!', ok: true, why: 'الموقف خلص، والوداع مناسب.' },
          { pl: 'Ile masz lat?', tr: 'إيلې ماش لات؟', ar: 'كم عمرك؟', ok: false, why: 'سؤال شخصي في غير مكانه.' },
          { pl: 'Gdzie jest toaleta?', tr: 'گجيې يېست توالېتا؟', ar: 'أين الحمام؟', ok: false, why: 'إنت لسه سألت السؤال ده، ومش هتعيده.' }
        ],
        simple: {
          pl: 'Do widzenia!',
          tr: 'دو ڤيدزينيا!',
          ar: 'إلى اللقاء!',
          opts: [
            { pl: 'Do widzenia!', tr: 'دو ڤيدزينيا!', ar: 'إلى اللقاء!', ok: true, why: 'رد الوداع بنفس الجملة.' },
            { pl: 'Tak, to jest daleko.', tr: 'تاك، تو يېست دالېكو.', ar: 'أيوه، ده بعيد.', ok: false, why: 'جملة من الخطوة اللي فاتت، ومش رد على الوداع.' }
          ]
        }
      }
    ]
  },
  {
    id: 't-food',
    title: 'نطلع ناكل؟',
    desc: 'دعوة للمطعم، وتقول بتحب تاكل وتشرب إيه.',
    topic: 'الأفعال والجمل البسيطة',
    topicKey: 'verbs',
    lesson: 'a0-u11-l1',
    lessonTitle: 'ستة قوالب جملة',
    say: { pl: 'Lubię kawę, ale nie piję herbaty.', tr: 'لوبيې كاڤې، آلې نيې پييې هېرباتي.', ar: 'أحب القهوة، لكن لا أشرب الشاي.' },
    steps: [
      {
        who: 'صاحبك',
        pl: 'Czy masz czas?',
        tr: 'تشي ماش تشاس؟',
        ar: 'عندك وقت؟',
        opts: [
          { pl: 'Tak, mam czas.', tr: 'تاك، مام تشاس.', ar: 'أيوه، عندي وقت.', ok: true, why: '«mam czas» = عندي وقت، و«Czy» في الأول بتخلي الجملة سؤال.' },
          { pl: 'Nie lubię herbaty.', tr: 'نيې لوبيې هېرباتي.', ar: 'لا أحب الشاي.', ok: false, why: 'ده عن الشاي، مش عن الوقت.' },
          { pl: 'To kosztuje piętnaście złotych.', tr: 'تو كوشتويې پيېنتناشچې زْڤوتِخ.', ar: 'ده بخمسة عشر زلوتي.', ok: false, why: 'ده سعر، مش رد على سؤال الوقت.' }
        ],
        simple: {
          pl: 'Masz czas?',
          tr: 'ماش تشاس؟',
          ar: 'عندك وقت؟',
          opts: [
            { pl: 'Tak, mam czas.', tr: 'تاك، مام تشاس.', ar: 'أيوه، عندي وقت.', ok: true, why: 'نفس الصيغة بدون «Czy» — عادي في الكلام اليومي.' },
            { pl: 'Nie, to jest daleko.', tr: 'نيې، تو يېست دالېكو.', ar: 'لأ، ده بعيد.', ok: false, why: 'كلام عن مكان.' }
          ]
        }
      },
      {
        who: 'صاحبك',
        pl: 'Idziemy do restauracji?',
        tr: 'إيجيېمي دو رېستاوراتسي؟',
        ar: 'نروح المطعم؟',
        opts: [
          { pl: 'Tak, chętnie.', tr: 'تاك، خېنتنيې.', ar: 'أيوه، بكل سرور.', ok: true, why: '«chętnie» = بكل سرور، ودي أنسب إجابة على دعوة.' },
          { pl: 'Jestem z Egiptu.', tr: 'يېستېم زې إېگيپتو.', ar: 'أنا من مصر.', ok: false, why: 'معلومة ملهاش علاقة بالدعوة.' },
          { pl: 'Dziś jest poniedziałek.', tr: 'جيش يېست پونيېجياوېك.', ar: 'اليوم الاثنين.', ok: false, why: 'ده عن اليوم.' }
        ],
        simple: {
          pl: 'Restauracja?',
          tr: 'رېستاوراتسيا؟',
          ar: 'مطعم؟',
          opts: [
            { pl: 'Tak, chętnie.', tr: 'تاك، خېنتنيې.', ar: 'أيوه، بكل سرور.', ok: true, why: 'كلمة واحدة + موافقة = رد طبيعي.' },
            { pl: 'Do widzenia.', tr: 'دو ڤيدزينيا.', ar: 'إلى اللقاء.', ok: false, why: 'وداع مش موافقة.' }
          ]
        }
      },
      {
        who: 'صاحبك',
        pl: 'Co lubisz jeść?',
        tr: 'تسو لوبيش يېشچ؟',
        ar: 'بتحب تاكل إيه؟',
        opts: [
          { pl: 'Lubię czerwone jabłka.', tr: 'لوبيې تشېرڤونې يابْوكا.', ar: 'أحب التفاح الأحمر.', ok: true, why: '«lubię + حاجة» = بحب، و«jabłka» أكل.' },
          { pl: 'Lubię kawę.', tr: 'لوبيې كاڤې.', ar: 'أحب القهوة.', ok: false, why: 'قهوة دي شرب مش أكل، والسؤال عن الأكل.' },
          { pl: 'Mam dwadzieścia cztery lata.', tr: 'مام دڤاجيېشچا تشتېري لاتا.', ar: 'عمري أربع وعشرين سنة.', ok: false, why: 'ده عن العمر.' }
        ],
        simple: {
          pl: 'Lubisz jabłka?',
          tr: 'لوبيش يابْوكا؟',
          ar: 'بتحب التفاح؟',
          opts: [
            { pl: 'Tak, lubię jabłka.', tr: 'تاك، لوبيې يابْوكا.', ar: 'أيوه، بحب التفاح.', ok: true, why: 'إعادة الفعل في الرد أسلوب طبيعي.' },
            { pl: 'Nie, dziękuję.', tr: 'نيې، جينكويې.', ar: 'لا، شكرًا.', ok: false, why: '«لا شكرًا» رد على عرض، مش إجابة على «بتحب؟».' }
          ]
        }
      },
      {
        who: 'صاحبك',
        pl: 'A co pijesz?',
        tr: 'آ تسو پييش؟',
        ar: 'وبتشرب إيه؟',
        opts: [
          { pl: 'Lubię kawę, ale nie piję herbaty.', tr: 'لوبيې كاڤې، آلې نيې پييې هېرباتي.', ar: 'أحب القهوة، لكن لا أشرب الشاي.', ok: true, why: '«piję» = بشرب، و«ale» = لكن.' },
          { pl: 'Lubię czytać.', tr: 'لوبيې تشيتاتش.', ar: 'أحب القراءة.', ok: false, why: '«czytać» = يقرأ، مش يشرب.' },
          { pl: 'Zima jest zimna.', tr: 'جيما يېست جيمنا.', ar: 'الشتاء بارد.', ok: false, why: 'ده عن الجو.' }
        ],
        simple: {
          pl: 'Kawa?',
          tr: 'كاڤا؟',
          ar: 'قهوة؟',
          opts: [
            { pl: 'Tak, lubię kawę.', tr: 'تاك، لوبيې كاڤې.', ar: 'أيوه، بحب القهوة.', ok: true, why: '«kawę» بالنصب لأنها مفعول — الشكل الصح.' },
            { pl: 'Jestem z Egiptu.', tr: 'يېستېم زې إېگيپتو.', ar: 'أنا من مصر.', ok: false, why: 'معلومة ملهاش علاقة.' }
          ]
        }
      },
      {
        who: 'صاحبك',
        pl: 'Smacznego!',
        tr: 'سماتشنېگو!',
        ar: 'بالهناء والشفاء!',
        opts: [
          { pl: 'Dziękuję, nawzajem.', tr: 'جينكويې، ناڤزايېم.', ar: 'شكرًا، وأنت كذلك.', ok: true, why: '«nawzajem» = بالمثل / وأنت كذلك.' },
          { pl: 'Gdzie jest toaleta?', tr: 'گجيې يېست توالېتا؟', ar: 'أين الحمام؟', ok: false, why: 'سؤال مش رد على التحية.' },
          { pl: 'Mam czas.', tr: 'مام تشاس.', ar: 'عندي وقت.', ok: false, why: 'مش رد على «بالهناء».' }
        ],
        simple: {
          pl: 'Smacznego!',
          tr: 'سماتشنېگو!',
          ar: 'بالهناء والشفاء!',
          opts: [
            { pl: 'Dziękuję!', tr: 'جينكويې!', ar: 'شكرًا!', ok: true, why: 'كلمة شكر كافية.' },
            { pl: 'Do widzenia!', tr: 'دو ڤيدزينيا!', ar: 'إلى اللقاء!', ok: false, why: '«بالهناء» مش وقت الوداع.' }
          ]
        }
      }
    ]
  }
];
