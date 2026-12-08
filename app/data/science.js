// درس العلوم الأول: كيف يتولد الصوت (How is sound produced?)
// الفيديو محفوظ جوه مجلد media بتاع التطبيق نفسه، مش على لينك بره.
window.SCIENCE = {
  lesson: 'science-1',
  subject: 'science',
  primary: 'en',
  title: 'العلوم · كيف يتولد الصوت',
  en: 'How is sound produced?',
  parts: [
    'media/science_p0.mp4',
    'media/science_p1.mp4',
    'media/science_p2.mp4',
    'media/science_p3.mp4'
  ],
  total: 540
};
(function () {
  var S = window.SCIENCE;
  var U = 'media/science_';
  // نفس محرّك الدرس: الفيديو متقسّم ٤ أجزاء، وكل جزء ١٣٥ ثانية
  S.partsMeta = [
    { src: U + 'p0.mp4', start: 0, end: 135 },
    { src: U + 'p1.mp4', start: 135, end: 270 },
    { src: U + 'p2.mp4', start: 270, end: 405 },
    { src: U + 'p3.mp4', start: 405, end: 540 }
  ];

  S.sections = [
    { id: 'k1', name: 'إيه اللي بيعمل الصوت؟', a: 0, b: 135, },
    { id: 'k2', name: 'تجارب بإيدينا', a: 135, b: 270, },
    { id: 'k3', name: 'الصوت بيوصل لودنك إزاي؟', a: 270, b: 405, },
    { id: 'k4', name: 'الخلاصة', a: 405, b: 540, }
  ];

  // أسئلة الفهم
  S.quiz = [
    { id: 'su1', kind: 'choice', text: 'الجرس بيرن، ومسكتيه بإيدك جامد. إيه اللي هيحصل للصوت؟',
      en: 'A bell is ringing. You hold the bell tightly with your hand. What happens to the sound?',
      options: ['الصوت يعلى', 'الصوت يفضل زي ما هو', 'الصوت يقف، لأن إيدك وقّفت الاهتزاز'],
      optionsEn: ['The sound gets louder', 'The sound stays the same', 'The sound stops, because your hand stops the vibration'], answer: 2,
      why: 'الصوت بيتعمل من الاهتزاز. إيدك وقّفته، فالصوت وقف.', whyEn: 'Sound is made by vibration. Your hand stopped the vibration, so the sound stopped.', hint: 'إيه اللي بيطلّع الصوت أصلاً؟ الاهتزاز.' },
    { id: 'su2', kind: 'choice', text: 'وتر الجيتار بيطلّع صوت، بس مش شايفاه بيتحرك. هو بيهتز ولا لأ؟',
      en: 'A guitar string makes a sound, but you cannot see it move. Is it vibrating?',
      options: ['لأ، لأني مش شايفاه', 'أيوه، حتى لو الاهتزاز صغير جداً', 'ساعات بس'],
      optionsEn: ['No, I cannot see it moving', 'Yes, even a very small vibration makes sound', 'Only sometimes'], answer: 1,
      why: 'أي صوت وراه اهتزاز، حتى لو صغير ومش باين.', whyEn: 'Every sound comes from a vibration, even a small one you cannot see.', hint: 'الكتاب بيقول: حتى لو الاهتزاز خفيف.' },
    { id: 'su3', kind: 'multi', text: 'اختار كل الحاجات اللي بتهتز وهي بتطلّع صوت:',
      en: 'Choose ALL the things that vibrate when they make a sound:',
      options: ['وتر جيتار بيتعزف', 'حلة ساكنة على الرف', 'رقبتك وإنتِ بتتكلم', 'أجنحة النحلة وهي بتطنّ'],
      optionsEn: ['A guitar string being played', 'A pot sitting on a shelf', 'Your throat when you talk', 'A bee’s wings (buzzing)'], answer: [0, 2, 3],
      why: 'الوتر والرقبة وأجنحة النحلة بيهتزوا. الحلة ساكنة فمفيش صوت.', whyEn: 'The string, your throat and the bee wings all vibrate. The pot is still, so there is no sound.', hint: 'اللي بيعمل صوت لازم يكون بيهتز.' },
    { id: 'su4', kind: 'choice', text: 'ضربت الطبلة وبعدين حطيت إيدك عليها، والصوت وقف فجأة. ليه؟',
      en: 'You hit a drum. Then you put your hand on it, and the sound stops at once. Why?',
      options: ['الهوا خلص', 'إيدك وقّفت اهتزاز الطبلة', 'الطبلة تعبت'],
      optionsEn: ['The air is finished', 'Your hand stopped the drum from vibrating', 'The drum is tired'], answer: 1,
      why: 'زي الجرس: لما الاهتزاز يقف، الصوت يقف.', whyEn: 'Like the bell: when the vibration stops, the sound stops.', hint: 'فكّر في الجرس.' },
    { id: 'su5', kind: 'choice', text: 'المسطرة بتهتز وبتطلّع صوت. بعد شوية الاهتزاز بيضعف. إيه اللي هيحصل للصوت؟',
      en: 'A ruler vibrates and makes a sound. After a while the vibration gets weaker. What happens to the sound?',
      options: ['يعلى', 'يفضل زي ما هو', 'يضعف لحد ما يقف'],
      optionsEn: ['It becomes louder', 'It stays the same', 'It gets weaker until it stops'], answer: 2,
      why: 'الاهتزاز لما يضعف الصوت يضعف، ولما يقف الصوت يقف.', whyEn: 'When the vibration gets weaker the sound gets weaker, and when it stops the sound stops.', hint: 'افتكر تجربة المسطرة.' },
    { id: 'su6', kind: 'choice', text: 'حطيت صوابعك على رقبتك وإنتِ ساكتة. هتحس باهتزاز؟',
      en: 'You put your fingers on your throat while you are quiet. Do you feel a vibration?',
      options: ['أيوه، دايماً', 'لأ، لأنك مش بتتكلم', 'مفيش فرق'],
      optionsEn: ['Yes, always', 'No, because you are not speaking', 'It is the same'], answer: 1,
      why: 'الاهتزاز بيبدأ لما نتكلم، ولما نسكت بيقف.', whyEn: 'The vibration starts when you speak, and when you go quiet it stops.', hint: 'جرب: اتكلم وبعدين اسكت.' },
    { id: 'su7', kind: 'order', text: 'رتّب: صوت الجرس بيوصل لودنك إزاي؟',
      en: 'Put the steps in order: how does the sound of a bell reach your ear?',
      items: ['الجرس بيهتز', 'الهوا اللي حواليه بيهتز', 'الاهتزاز بيتنقل في الهوا', 'الاهتزاز يوصل لودنك فتسمع'],
      itemsEn: ['The bell vibrates', 'The air around it vibrates', 'The vibration travels through the air', 'The vibration reaches your ear, and you hear the sound'],
      why: 'الجرس، بعدين الهوا، بعدين الانتقال، بعدين الودن.', whyEn: 'The bell, then the air, then the transmission, then the ear.', hint: 'ابدأ بمصدر الصوت وخلص بالودن.' },
    { id: 'su8', kind: 'choice', text: 'صاحبتك بتكلمك من بعيد وسمعتيها. الصوت وصلك إزاي؟',
      en: 'Your friend talks to you from far away and you hear her. How did the sound reach you?',
      options: ['مفيش حاجة بتنقل الصوت', 'الاهتزاز اتنقل في الهوا لحد ودنك', 'ودنك راحت لصاحبتك'],
      optionsEn: ['Nothing carries sound', 'The vibration travelled through the air to your ear', 'Your ear went to your friend'], answer: 1,
      why: 'الصوت اهتزاز بيتنقل في الهوا لحد ما يوصل للودن.', whyEn: 'Sound is a vibration that travels through the air until it reaches the ear.', hint: 'الهوا بينقل الاهتزاز.' }
  ];
  S.qsec = { su1: 'k1', su2: 'k1', su3: 'k1', su4: 'k2', su5: 'k2', su6: 'k2', su7: 'k3', su8: 'k3' };

  // نقاط التوقّف الصوتية
  S.mic = {
    sm1: { sec: 'k1', say: 'إيه اللي لازم يحصل في الجسم عشان يطلّع صوت؟',
      sayEn: 'What has to happen in an object for it to make a sound?',
      options: ['لازم يهتز', 'لازم يسخن', 'لازم يتحرك ببطء'], right: 0,
      optionsEn: ['It has to vibrate', 'It has to get hot', 'It has to move slowly'],
      judge: function (t) { var v = /(اهتزاز|يهتز|بتهتز|هتز|vibration)/.test(t), o = /(سخون|يسخن|حرار|ببطء|ببطء|بطيء)/.test(t); return v && !o ? 'right' : o && !v ? 'wrong' : 'unclear'; },
      ok: 'برافو! لازم يهتز. الاهتزاز هو اللي بيعمل الصوت.', okEn: 'Well done! It has to vibrate. Vibration is what makes the sound.', no: 'الإجابة: لازم يهتز. من غير اهتزاز مفيش صوت.', noEn: 'The answer: it has to vibrate. Without vibration there is no sound.' },
    sm2: { sec: 'k3', say: 'الاهتزاز بيتنقل في إيه لحد ما يوصل لودنك؟',
      sayEn: 'What carries the vibration until it reaches your ear?',
      options: ['في الهوا', 'في المية', 'مفيش حاجة بتنقله'], right: 0,
      optionsEn: ['Through the air', 'Through water', 'Nothing carries it'],
      judge: function (t) { var a = /(هوا|هواء|air)/.test(t), o = /(مية|مياه|ماء)/.test(t); return a && !o ? 'right' : o && !a ? 'wrong' : 'unclear'; },
      ok: 'برافو! في الهوا. الهوا هو الوسط اللي بينقل الاهتزاز.', okEn: 'Well done! Through the air. The air is the medium that carries the vibration.', no: 'الإجابة: في الهوا. الاهتزاز بيمشي في الهوا لحد ودنك.', noEn: 'The answer: through the air. The vibration travels through the air to your ear.' },
    sm3: { sec: 'k2', say: 'لما تمسك المسطرة بإيدك وهي بتهتز، الصوت بيحصل فيه إيه؟ وليه؟',
      sayEn: 'When you hold the vibrating ruler with your hand, what happens to the sound, and why?',
      options: ['بيقف، لأن إيدك وقّفت الاهتزاز', 'بيعلى', 'بيفضل زي ما هو'], right: 0, open: true,
      optionsEn: ['It stops, because your hand stops the vibration', 'It gets louder', 'It stays the same'],
      judge: function (t) { if (!t) return 'unclear'; return /(يقف|وقف|بيوقف|بطل|سكت|يختفي|اختف|stop|stops|stopped)/.test(t) ? 'right' : 'open'; },
      ok: 'ممتاز! الصوت بيقف لأن إيدك وقّفت الاهتزاز.', okEn: 'Excellent! The sound stops because your hand stopped the vibration.', no: 'الإجابة الكاملة: الصوت بيقف، لأن إيدك منعت المسطرة إنها تهتز، ومن غير اهتزاز مفيش صوت.', noEn: 'The full answer: the sound stops, because your hand stopped the ruler from vibrating, and without vibration there is no sound.' }
  };

  // تسلسل الجلسة: شرح ثم نقطة توقّف
  S.segments = [
    { t: 'explain', a: 0, b: 135, name: 'إيه اللي بيعمل الصوت؟', sec: 'k1' },
    { t: 'mic', id: 'sm1' },
    { t: 'explain', a: 135, b: 270, name: 'تجارب بإيدينا', sec: 'k2' },
    { t: 'quiz', id: 'su1' },
    { t: 'explain', a: 270, b: 405, name: 'الصوت بيوصل لودنك إزاي؟', sec: 'k3' },
    { t: 'mic', id: 'sm2' },
    { t: 'explain', a: 405, b: 540, name: 'الخلاصة', sec: 'k4' },
    { t: 'quiz', id: 'su2' },
    { t: 'mic', id: 'sm3' },
    { t: 'quiz', id: 'su7', final: true },
    { t: 'quiz', id: 'su3', final: true }
  ];

  // التعريفات (الكلمة بالإنجليزي زي الكتاب، والشرح بالعربي زي الفيديو)
  S.defs = [
    { term: 'vibration', def: 'الاهتزاز: حركة سريعة جداً رايح جاي. أي حاجة بتهتز بتطلّع صوت.', defEn: 'Vibration: a very fast movement back and forth. Anything that vibrates produces sound.' },
    { term: 'sound', def: 'الصوت: اللي بنسمعه لما الاهتزاز يوصل لودننا.', defEn: 'Sound: what we hear when a vibration reaches our ears.' },
    { term: 'sound source', def: 'مصدر الصوت: الحاجة اللي بتهتز وبتطلّع الصوت، زي الجرس ووتر الجيتار والحنجرة.', defEn: 'Sound source: the thing that vibrates and produces the sound, such as a bell, a guitar string, or your larynx.' },
    { term: 'produced', def: 'يُنتَج: بيتولّد. الصوت بيتولّد من الاهتزاز.', defEn: 'Produced: made or generated. Sound is produced by vibration.' },
    { term: 'throat (larynx)', def: 'الحنجرة: في رقبتك، وبتهتز لما بتتكلمي، وعشان كده بتسمع صوتك.', defEn: 'Throat (larynx): the part in your neck that vibrates when you speak, so you can hear your own voice.' },
    { term: 'movement', def: 'الحركة: إن الجسم يغيّر مكانه أو يتحرك رايح جاي.', defEn: 'Movement: when an object changes its place or moves back and forth.' },
    { term: 'fingertips', def: 'أطراف الأصابع: بنحس بيها بالاهتزاز لما نلمس الحاجة اللي بتهتز.', defEn: 'Fingertips: the ends of your fingers. You feel the vibration with them when you touch a vibrating object.' },
    { term: 'flick', def: 'ينقر: ضربة خفيفة سريعة بالصابع.', defEn: 'Flick: a quick, light hit with your finger.' },
    { term: 'slight', def: 'خفيف: الاهتزاز الخفيف برضه بيطلّع صوت، حتى لو مش باين.', defEn: 'Slight: small. A slight vibration also produces sound, even if you cannot see it.' },
    { term: 'transmission', def: 'الانتقال: الاهتزاز بينتقل في الهوا من مصدر الصوت لحد الودن.', defEn: 'Transmission: the vibration travels through the air from the sound source to the ear.' },
    { term: 'ear', def: 'الودن: بتحس بالاهتزاز اللي واصلها، وعشان كده بنسمع.', defEn: 'Ear: it senses the vibration that reaches it, and that is how we hear.' },
    { term: 'speaking', def: 'الكلام: لما بتتكلم الحنجرة بتهتز، والاهتزاز بيطلع صوت.', defEn: 'Speaking: when you speak, your larynx vibrates and the vibration produces sound.' },
    { term: 'medium', def: 'الوسط: الحاجة اللي الاهتزاز بيمشي فيها، زي الهوا.', defEn: 'Medium: the material the vibration travels through, such as air.' }
  ];

  // أسئلة الكتاب (كتاب المدرسة والمعاصر، صفحات ١٣٥ و١٣٦)
  S.book = {
    maps: [],
    groups: [
      { id: 'sci_tf', title: 'صح وغلط', page: 'أسئلة', items: [
        { q: 'اهتزازات الصوت لا تنتقل في الهواء.', say: 'اهتزازات الصوت مش بتنتقل في الهوا.', en: 'Sound vibrations do not travel in air.', a: 'خطأ', w: 'غلط: اهتزازات الصوت بتنتقل في الهوا، والهوا هو اللي بينقلها لحد ودنك.', wEn: 'Wrong: sound vibrations do travel in the air, and the air is what carries them all the way to your ear.' },
        { q: 'يمكن لجسم أن يُصدر صوتاً دون أن يهتز.', say: 'ممكن الجسم يطلّع صوت من غير ما يهتز.', en: 'An object can produce a sound without vibrating.', a: 'خطأ', w: 'غلط: مفيش صوت من غير اهتزاز.', wEn: 'Wrong: there is no sound without vibration.' },
        { q: 'عندما تلمس حنجرتك دون أن تتكلم، تشعر باهتزازها.', say: 'لما تلمسي حنجرتك وإنتي مش بتتكلمي، هتحسي إنها بتهتز.', en: 'When you touch your throat without speaking, you feel it vibrating.', a: 'خطأ', w: 'غلط: الحنجرة بتهتز لما بتتكلم بس.', wEn: 'Wrong: the larynx only vibrates when you speak.' },
        { q: 'لا يصدر صوت إذا كان اهتزاز الجسم ضعيفاً.', say: 'مفيش صوت بيطلع لو اهتزاز الجسم كان ضعيف.', en: 'No sound is produced if the vibration of an object is slight.', a: 'خطأ', w: 'غلط: الاهتزاز الضعيف برضه بيطلّع صوت، حتى لو مش باين.', wEn: 'Wrong: a slight vibration still produces sound, even if you cannot see it.' }
      ] },
      { id: 'sci_fill', title: 'أكمل', page: 'أسئلة', items: [
        { q: 'When an object vibrates, it produces a ___ and this movement is called ___.', say: 'اقري الجملة بالإنجليزي، واختاري اللي يكملها صح.', a: 'sound, vibration',
          choices: ['sound, vibration', 'light, heat', 'water, air'], w: 'الجسم لما بيهتز بيطلّع صوت (sound)، والحركة السريعة دي اسمها اهتزاز (vibration).', wEn: 'When an object vibrates it produces sound, and that fast movement is called vibration.' },
        { q: 'When the vibration stops, the ___.', say: 'اقري الجملة بالإنجليزي، واختاري اللي يكملها صح.', a: 'sound stops',
          choices: ['sound stops', 'sound gets louder', 'sound stays the same'], w: 'الصوت بيتعمل من الاهتزاز. فلما الاهتزاز يقف، الصوت بيقف.', wEn: 'Sound is made by vibration. So when the vibration stops, the sound stops.' },
        { q: 'We hear the sound when ___ travels through the surrounding medium to reach the ear.', say: 'اقري الجملة بالإنجليزي، واختاري اللي يكملها صح.', a: 'the vibration',
          choices: ['the vibration', 'the light', 'the water'], w: 'اللي بيمشي في الهوا لحد ودنك هو الاهتزاز نفسه، مش الجسم.', wEn: 'What travels through the air to your ear is the vibration itself, not the object.' },
        { q: 'When a thing makes a sound, it shakes finely. This movement is called ___.', say: 'اقري الجملة بالإنجليزي، واختاري اللي يكملها صح.', a: 'vibration',
          choices: ['vibration', 'transmission', 'flick'], w: 'الكلمة اللي بتوصف الحركة السريعة رايح جاي هي vibration.', wEn: 'The word for that fast movement back and forth is vibration.' }
      ] },
      { id: 'sci_reason', title: 'اشرح السبب', page: 'أسئلة', items: [
        { q: 'الصوت اللي بتعمله المسطرة وهي بتهتز بيقف لما تمسكيها بإيدك. اشرح السبب.', say: 'الصوت اللي بتعمله المسطرة وهي بتهتز بيقف لما تمسكيها بإيدك. قولي السبب.',
          en: 'Give a reason: the sound made by a vibrating ruler stops when you hold it with your hand.', a: 'إيدك وقّفت اهتزاز المسطرة، والاهتزاز لما يقف الصوت يقف.',
          choices: ['إيدك وقّفت اهتزاز المسطرة، والاهتزاز لما يقف الصوت يقف.', 'المسطرة خلص منها الصوت.', 'إيدك سخّنت المسطرة.'], choicesEn: ['Your hand stops the ruler from vibrating, and when the vibration stops the sound stops.', 'The ruler has run out of sound.', 'Your hand heated the ruler.'], w: 'دايماً جاوب بالسبب: إيدك منعت المسطرة إنها تهتز، ومن غير اهتزاز مفيش صوت.', wEn: 'Always answer with the reason: your hand stopped the ruler from vibrating, and without vibration there is no sound.' }
      ] },
      { id: 'sci_what', title: 'إيه اللي يحصل؟', page: 'أسئلة', items: [
        { q: 'إيه اللي يحصل لما الاهتزازات توصل للودن؟',
          en: 'What happens when vibrations reach the ear?', a: 'بنسمع الصوت',
          choices: ['بنسمع الصوت', 'بنشوف النور', 'مفيش حاجة'], choicesEn: ['We hear the sound', 'We see the light', 'Nothing happens'], w: 'الاهتزاز لما يوصل للودن، الودن بتحس بيه ومخّنا بيفهمه على إنه صوت.', wEn: 'When the vibration reaches the ear, the ear senses it and our brain reads it as sound.' },
        { q: 'إيه اللي يحصل لأوتار العود لما تتعزف؟',
          en: 'What happens when the strings of the lute are plucked?', a: 'بتهتز وبتطلّع صوت',
          choices: ['بتهتز وبتطلّع صوت', 'بتسخن', 'بتقف مكانها'], choicesEn: ['They vibrate and produce a sound', 'They get hot', 'They stay still'], w: 'الوتر لما يتشد ويتسيب بيتحرك رايح جاي بسرعة، يعني بيهتز، فبيطلّع صوت.', wEn: 'A string that is pulled and released moves quickly back and forth, so it vibrates and makes a sound.' },
        { q: 'إيه اللي يحصل للمثلث لما يتضرب بالقضيب المعدن؟',
          en: 'What happens when a triangle is struck with a metal rod?', a: 'بيهتز وبيطلّع صوت',
          choices: ['بيهتز وبيطلّع صوت', 'بيسخن', 'مفيش حاجة'], choicesEn: ['It vibrates and produces a sound', 'It gets hot', 'Nothing happens'], w: 'المثلث بيتحرك حركة سريعة جداً، يعني بيهتز، وبيطلّع صوت.', wEn: 'The triangle moves very fast, so it vibrates and makes a sound.' },
        { q: 'إيه اللي بتحسيه لما تلمس المثلث بصباعك بعد ما تضربيه؟',
          en: 'What do you feel when you touch the triangle with your finger after striking it?', a: 'بحس بالاهتزاز، والصوت بيقف',
          choices: ['بحس بالاهتزاز، والصوت بيقف', 'بحس إنه سخن', 'مفيش حاجة خالص'], choicesEn: ['I feel the vibration, and the sound stops', 'I feel that it is hot', 'Nothing at all'], w: 'صباعك بيوقّف الاهتزاز فالصوت بيقف، وده بيثبت إن الصوت وراه اهتزاز.', wEn: 'Your finger stops the vibration so the sound stops, and that proves sound comes from vibration.' }
      ] },
      { id: 'sci_order', title: 'رتّب', page: 'أسئلة', items: [
        { q: 'صوت العود بيوصل لودنك إزاي؟ إيه أول خطوة؟',
          en: 'Arrange: how the sound of the lute is heard.', a: 'أوتار العود تهتز',
          choices: ['أوتار العود تهتز', 'الاهتزاز يوصل للودن', 'الهوا اللي حواليه يهتز'], choicesEn: ['The strings of the lute vibrate', 'The vibration reaches the ear', 'The air around it vibrates'], w: 'الترتيب: الوتر يهتز، بعدين الهوا اللي حواليه يهتز، بعدين الاهتزاز يمشي في الهوا، وأخيراً يوصل للودن فنسمع.', wEn: 'The order: the string vibrates, then the air around it vibrates, then the vibration travels through the air, and at last it reaches the ear so we hear.' }
      ] },
      { id: 'sci_choose', title: 'اختار', page: 'أسئلة كتاب المعاصر', items: [
        { q: 'بعد ما تضرب المثلث، ضغطت عليه جامد عشان توقّف الاهتزاز. إيه اللي يحصل للصوت؟',
          en: 'After hitting a triangle you press it hard to stop the shaking. What happens to the sound?', a: 'لما توقّف الاهتزاز، الصوت كمان بيقف على طول',
          choices: ['لما توقّف الاهتزاز، الصوت كمان بيقف على طول', 'الصوت بيعلى', 'الصوت بيكمّل زي ما هو'], choicesEn: ['When you stop the vibration, the sound stops right away', 'The sound gets louder', 'The sound stays the same'], w: 'الصوت تابع للاهتزاز، فبمجرد ما الاهتزاز يقف الصوت بيقف.', wEn: 'Sound follows the vibration, so as soon as the vibration stops the sound stops.' },
        { q: 'إيه الحاجات اللي بتهتز وهي بتطلّع صوت؟',
          en: 'Which are shaking when making a sound?', a: 'وتر الجيتار، ورقبتك وإنتِ بتتكلم',
          choices: ['وتر الجيتار، ورقبتك وإنتِ بتتكلم', 'طبلة إيدك ضاغطة عليها', 'صفارة مش بتصفّر'], choicesEn: ['The guitar string, and your throat when you talk', 'A drum skin pressed by your hand', 'A whistle that makes no sound'], w: 'الوتر والرقبة بيهتزوا. الطبلة اللي إيدك ضاغطة عليها واقفة، والصفارة اللي مش بتصفّر مفيش صوت أصلاً.', wEn: 'The string and your throat vibrate. The drum your hand is pressing is still, and a whistle that does not whistle makes no sound at all.' },
        { q: 'إيه الجمل الصح عن الصوت والاهتزاز؟',
          en: 'Correct statements about sound and vibration:', a: 'لما الحاجة تبطل تهتز مبنسمعش صوتها، ولما بتهتز الهوا اللي حواليها بيهتز كمان',
          choices: ['لما الحاجة تبطل تهتز مبنسمعش صوتها، ولما بتهتز الهوا اللي حواليها بيهتز كمان', 'الصوت بيطلع من غير اهتزاز', 'الصوت بيمشي في الفراغ بس'], choicesEn: ['When things stop vibrating we cannot hear their sound, and when they vibrate the air around them vibrates too', 'Sound is produced without vibration', 'Sound travels only in empty space'], w: 'الاهتزاز هو أساس الصوت، وبيتنقل في الهوا لحد ودننا.', wEn: 'Vibration is the basis of sound, and it travels through the air to our ears.' }
      ] }
    ]
  };
})();
