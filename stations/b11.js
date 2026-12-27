// ==========================================================================
// المحطات 81–86: الأعداد السالبة والكسور.
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC;

  // 81 — 3 − 7
  LAB.define(F.choose({
    num: 81, cat: 'sign', kind: 'soroban', rods: 3, value: 3,
    title: { ar: '3 − 7: لما الناتج يبقى سالب', en: '3 − 7: when the answer goes negative' },
    sub: { ar: 'المعداد مش بيعرف إشارة: كل اللي عليه أرقام موجبة. فإيه اللي يحصل؟',
           en: 'An abacus has no sign: everything on it is a positive number. So what happens?' },
    brief: { ar: 'المعداد على 3. عايز تطرح 7. الأرض مش كفاية والعشرات فاضية، فمفيش استلاف ممكن.',
             en: 'The abacus shows 3. You want to subtract 7. The earth beads are not enough and the tens rod is empty, so there is nothing to borrow.' },
    fact: { ar: 'الحل: تحسب 7 − 3 = 4، وتحفظ الإشارة في دماغك. المعداد بيحسب القيمة المطلقة، والإشارة شغل الذاكرة.',
            en: 'The answer: work out 7 − 3 = 4 and keep the sign in your head. The abacus handles the magnitude; the sign is memory.' },
    src: S.beads,
    question: { ar: 'إزاي تتعامل مع 3 − 7 على المعداد؟', en: 'How do you handle 3 − 7 on an abacus?' },
    options: [
      { label: { ar: 'احسب 7 − 3 = 4 والنتيجة −4', en: 'work out 7 − 3 = 4, answer −4' }, correct: true,
        why: { ar: 'المعداد بيحسب 4، وإنت بتحفظ إن الإشارة سالبة. مفيش خرزة للإشارة.', en: 'The abacus computes 4 and you remember the sign is negative. There is no bead for a sign.' } },
      { label: { ar: 'اقلب المعداد وأكمل', en: 'turn the abacus around and continue' }, why: { ar: 'القلب مش بيغيّر القيمة.', en: 'Turning it changes nothing about the value.' } },
      { label: { ar: 'استلف من عمود فاضي', en: 'borrow from an empty rod' }, why: { ar: 'العمود الفاضي مفيش فيه حاجة تتستلف. لازم عمود أعلى منه فيه قيمة.', en: 'An empty rod has nothing to lend; the borrow needs a rod with a value in it.' } },
      { label: { ar: 'مستحيل على المعداد', en: 'impossible on an abacus' }, why: { ar: 'مش مستحيل: بتحسب القيمة المطلقة وتحفظ الإشارة.', en: 'Not impossible: compute the magnitude and keep the sign.' } }
    ]
  }));

  // 82 — متمّم التسعة
  LAB.define(F.choose({
    num: 82, cat: 'sign', kind: 'soroban', rods: 3, value: 6,
    title: { ar: 'متمّم التسعة', en: 'The nine complement' },
    sub: { ar: 'متمّم التسعة للرقم هو 9 ناقصه: متمّم 4 هو 5، ومتمّم 7 هو 2.',
           en: 'The nine complement of a digit is nine minus it: the complement of 4 is 5, of 7 is 2.' },
    brief: { ar: 'العمود عليه 6. متمّم التسعة ليه كام؟',
             en: 'The rod holds 6. What is its nine complement?' },
    fact: { ar: 'متمّم التسعة هو اللي بيسمح بالطرح في الأنظمة القديمة (ومنه جاي «متمّم الواحد» في الكمبيوتر): بدل ما تطرح، بتجمع المتمّم.',
            en: 'Nine complements are what let old systems subtract by adding: instead of subtracting a number you add its complement, which is the same trick as two\u2019s complement in computers.' },
    src: S.beads,
    question: { ar: 'متمّم التسعة للرقم 6؟', en: 'The nine complement of 6?' },
    options: [
      { label: { ar: '3', en: '3' }, correct: true, why: { ar: '9 − 6 = 3. عشان كده 6 + 3 = 9 من غير أي حمل.', en: '9 − 6 = 3, so 6 + 3 = 9 with no carry.' } },
      { label: { ar: '4', en: '4' }, why: { ar: '4 هو متمّم الخمسة للرقم 1، مش متمّم التسعة لـ 6.', en: '4 is the five complement of 1, not the nine complement of 6.' } },
      { label: { ar: '6', en: '6' }, why: { ar: 'ده الرقم نفسه، مش متمّمه.', en: 'That is the number itself, not its complement.' } },
      { label: { ar: '12', en: '12' }, why: { ar: 'ده 6 + 6، ومش متمّم لأي حاجة هنا.', en: 'That is 6 + 6, which is not a complement here.' } }
    ]
  }));

  // 83 — إزاي تسجّل السالب
  LAB.define(F.choose({
    num: 83, cat: 'sign', kind: 'soroban', rods: 4, value: 996,
    title: { ar: 'تسجيل السالب على المعداد', en: 'Recording a negative on the abacus' },
    sub: { ar: 'طريقتين شائعتين: تحسب القيمة المطلقة وتحفظ الإشارة، أو تستخدم متمّم العشرة.',
           en: 'Two common ways: compute the magnitude and remember the sign, or work in ten\u2019s complement.' },
    brief: { ar: 'المعداد عليه 996. لو ده متمّم عشرة لرقم سالب، الرقم الحقيقي كام؟',
             en: 'The abacus shows 996. If that is the ten\u2019s complement of a negative number, what is the number?' },
    fact: { ar: 'متمّم العشرة لـ −4 على أربع خانات هو 9996 + 1 = 9996؟ لأ: 10,000 − 4 = 9,996. عشان كده 996 على تلات خانات معناها −4.',
            en: 'The ten\u2019s complement of −4 in four digits is 10,000 − 4 = 9,996, so 996 in three digits means −4.' },
    src: S.beads,
    question: { ar: '996 كمتمّم عشرة (تلات خانات) معناها كام؟', en: '996 as a three-digit ten\u2019s complement is which number?' },
    options: [
      { label: { ar: '−4', en: '−4' }, correct: true,
        why: { ar: '1,000 − 996 = 4، والإشارة سالبة. نفس فكرة متمّم الاثنين في الكمبيوتر.', en: '1,000 − 996 = 4, and the sign is negative — the same idea as two\u2019s complement.' } },
      { label: { ar: '996', en: '996' }, why: { ar: 'ده الرقم اللي على المعداد، مش الرقم اللي بيمثله.', en: 'That is what is on the abacus, not what it represents.' } },
      { label: { ar: '4', en: '4' }, why: { ar: 'القيمة المطلقة 4، لكن الإشارة سالبة.', en: 'The magnitude is 4, but the sign is negative.' } },
      { label: { ar: '1,004', en: '1,004' }, why: { ar: '1,000 − 996 = 4 مش 1,004.', en: '1,000 − 996 = 4, not 1,004.' } }
    ]
  }));

  // 84 — كسور عشرية على السوروبان
  LAB.define(F.set({
    num: 84, cat: 'sign', kind: 'soroban', rods: 5,
    title: { ar: 'الكسور العشرية: 3.25', en: 'Decimal fractions: 3.25' },
    sub: { ar: 'مفيش فاصلة على المعداد: العمود اللي بتعتبره الآحاد هو اللي بيحدد مكان الفاصلة.',
           en: 'There is no decimal point on an abacus: whichever rod you treat as units fixes where the point sits.' },
    brief: { ar: 'خُد العمود التالت من اليمين كـ«آحاد». حط 3 عليه، و2 على العمود اللي على يمينه (أعشار)، و5 على اللي بعده (أجزاء المية). المعداد هيقرا 325 — والفاصلة بين العمودين الأول والتاني.',
             en: 'Treat the third rod from the right as units. Put 3 there, 2 on the rod to its right (tenths) and 5 on the next (hundredths). The abacus reads 325, with the point between the first two rods.' },
    fact: { ar: 'ده اللي بيخلي المعداد يحسب كسور بدقة كاملة: 3.25 مش تقريب، هو 325 بوحدة أصغر 100 مرة.',
            en: 'That is how an abacus handles fractions exactly: 3.25 is not an approximation, it is 325 counted in hundredths.' },
    src: S.soroban,
    target: 325,
    hint: { ar: '325 على المعداد، والفاصلة بين الآحاد والأعشار في دماغك.', en: '325 on the abacus, with the point between units and tenths in your head.' }
  }));

  // 85 — أرباع الشوتي
  LAB.define(F.choose({
    num: 85, cat: 'sign', kind: 'schoty', rods: 2, value: 4,
    title: { ar: 'أرباع الروبل على الشوتي', en: 'Quarter rubles on the schoty' },
    sub: { ar: 'الروبل = 100 كوبيك، والربع = 25 كوبيك. سلك الربع في الشوتي فيه أربع خرزات بس.',
           en: 'A ruble is 100 kopecks and a quarter is 25. The quarter wire on a schoty carries only four beads.' },
    brief: { ar: 'شوف السلك اللي فيه أربع خرزات: كل خرزة ربع. إزاي تكتب نص روبل؟',
             en: 'Look at the four-bead wire: each bead is a quarter. How do you write half a ruble?' },
    fact: { ar: 'خرزتين على سلك الأرباع = نصف. عشان كده الشوتي كان بيحسب بالكسور من غير ما يحتاج أعمدة إضافية.',
            en: 'Two beads on the quarter wire is one half, which let the schoty work in fractions without extra columns.' },
    src: S.schoty,
    question: { ar: 'نص روبل على سلك الأرباع = كام خرزة؟', en: 'Half a ruble on the quarter wire is how many beads?' },
    options: [
      { label: { ar: 'خرزتين', en: 'two beads' }, correct: true, why: { ar: 'كل خرزة ربع، فخرزتين = نصف. 50 كوبيك.', en: 'Each bead is a quarter, so two beads make a half: 50 kopecks.' } },
      { label: { ar: 'خرزة واحدة', en: 'one bead' }, why: { ar: 'خرزة واحدة ربع = 25 كوبيك.', en: 'One bead is a quarter, 25 kopecks.' } },
      { label: { ar: 'خمس خرزات', en: 'five beads' }, why: { ar: 'السلك فيه أربع خرزات بس، وكلها = روبل كامل.', en: 'The wire only has four beads, and all four make one ruble.' } },
      { label: { ar: 'تلات خرزات', en: 'three beads' }, why: { ar: 'تلاتة = تلات أرباع = 75 كوبيك.', en: 'Three beads is three quarters, 75 kopecks.' } }
    ]
  }));

  // 86 — كسور ستة عشرية على السوانبان
  LAB.define(F.choose({
    num: 86, cat: 'sign', kind: 'suanpan', rods: 3, value: 0,
    title: { ar: 'كسور ستة عشرية على السوانبان', en: 'Hexadecimal fractions on the suanpan' },
    sub: { ar: 'لما العمود يوصل 15، السوانبان بيقدر يمثل كسور بأساس 16 كمان.',
           en: 'Because a rod reaches 15, the suanpan can hold base-16 fractions too.' },
    brief: { ar: 'ده امتداد للخرزات الزيادة: نفس العمود اللي بيحمل 15 بيحمل كسور من 16 جزء.',
             en: 'This follows from the extra beads: the same rod that holds 15 also holds sixteenths.' },
    fact: { ar: 'الكسور الستة عشرية كانت عملية في الصين لأن الأوزان كانت 16 لليانج، فالنص والربع والثمن كانوا كسور طبيعية.',
            en: 'Sixteenth fractions were practical in China because weights ran 16 liang to the jin, making halves, quarters and eighths natural fractions.' },
    src: S.suanpan,
    question: { ar: 'إيه اللي بيسمح للسوانبان بكسور الستة عشري؟', en: 'What lets the suanpan hold sixteenth fractions?' },
    options: [
      { label: { ar: 'العمود بيوصل 15، فبيحمل 16ths', en: 'a rod reaches 15, so it holds sixteenths' }, correct: true,
        why: { ar: 'خانة بتساوي 15 معناها إن الكسر اللي بعدها بيتقسم لـ 16 جزء.', en: 'A place worth 15 means the next place divides into sixteen parts.' } },
      { label: { ar: 'خرزة السماء الزيادة بس', en: 'the extra heaven bead alone' }, why: { ar: 'الزيادة جزء من السبب، لكن الأساس هو سعة العمود 15.', en: 'The extra bead is part of it, but the real reason is the rod reaching 15.' } },
      { label: { ar: 'مفيش كسور على السوانبان', en: 'the suanpan has no fractions' }, why: { ar: 'عنده، وموثقة في الكسور الستة عشرية.', en: 'It does, and they are documented in base-16 fractions.' } }
    ]
  }));
})();
