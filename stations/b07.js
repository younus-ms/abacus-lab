// ==========================================================================
// المحطات 54–59: القسمة — طرح مضاعفات المقسوم عليه، خانة خانة.
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC;
  function why(ar, en) { return { ar: ar, en: en }; }

  LAB.define(F.seq({
    num: 54, cat: 'muldiv', kind: 'soroban', rods: 5, start: 8, total: 0, expr: '8 ÷ 2',
    title: { ar: 'أول قسمة: 8 ÷ 2', en: 'First division: 8 ÷ 2' },
    sub: { ar: 'القسمة على المعداد طرح منظّم: كام مرة أقدر أشيل 2 من 8؟ أربع مرات.',
           en: 'Division on an abacus is organised subtraction: how many times can I take 2 out of 8? Four.' },
    brief: { ar: 'المعداد على 8. اطرح 8 مرة واحدة (2 × 4) وخلاص: المعداد يوصل صفر، والخارج 4.',
             en: 'The abacus shows 8. Subtract 8 in one go (2 × 4): the abacus reaches zero and the quotient is 4.' },
    fact: { ar: 'القسمة بتنتهي لما المعداد يوصل صفر. اللي شلته هو المضروب في الخارج.',
            en: 'Division ends when the abacus reaches zero; what you removed is the divisor times the quotient.' },
    src: S.beads,
    terms: [{ value: 8, op: 'sub', why: why('2 × 4 = 8، اطرح 8', '2 × 4 = 8, subtract 8') }]
  }));

  LAB.define(F.seq({
    num: 55, cat: 'muldiv', kind: 'soroban', rods: 5, start: 96, total: 0, expr: '96 ÷ 4',
    title: { ar: '96 ÷ 4', en: '96 ÷ 4' },
    sub: { ar: '9 ÷ 4 = 2، فبنشيل 4 × 20 = 80. الباقي 16، و16 ÷ 4 = 4. الخارج 24.',
           en: '9 ÷ 4 = 2, so we remove 4 × 20 = 80. Sixteen remains, and 16 ÷ 4 = 4. The quotient is 24.' },
    brief: { ar: 'من 96: اطرح 80 الأول (عشرتين × 4)، وبعدها اطرح 16 (أربعة × 4). المعداد يوصل صفر.',
             en: 'From 96: subtract 80 first (twenty × 4), then 16 (four × 4). The abacus reaches zero.' },
    fact: { ar: 'كل خانة في الخارج بتيجي من رقم واحد في المقسوم: 9 بتدي 2، والباقي بينزل مع الرقم اللي بعده.',
            en: 'Each quotient digit comes from one dividend digit: 9 gives 2, and the remainder joins the next digit.' },
    src: S.beads,
    terms: [
      { value: 80, op: 'sub', why: why('9 ÷ 4 = 2، اطرح 4 × 20 = 80', '9 ÷ 4 = 2, subtract 4 × 20 = 80') },
      { value: 16, op: 'sub', why: why('16 ÷ 4 = 4، اطرح 4 × 4 = 16', '16 ÷ 4 = 4, subtract 4 × 4 = 16') }
    ]
  }));

  LAB.define(F.seq({
    num: 56, cat: 'muldiv', kind: 'soroban', rods: 5, start: 84, total: 0, expr: '84 ÷ 3',
    title: { ar: '84 ÷ 3', en: '84 ÷ 3' },
    sub: { ar: '8 ÷ 3 = 2 والباقي 2، فبنشيل 60. الباقي 24، و24 ÷ 3 = 8. الخارج 28.',
           en: '8 ÷ 3 = 2 with 2 left, so we remove 60. Twenty-four remains, and 24 ÷ 3 = 8. The quotient is 28.' },
    brief: { ar: 'من 84: اطرح 60، وبعدها 24. لاحظ إن الباقي (2) اتنزل مع الرقم اللي بعده فبقى 24.',
             en: 'From 84: subtract 60, then 24. The remainder of 2 joins the next digit to make 24.' },
    fact: { ar: 'لو المقسوم عليه مش بيقسم بالتساوي، الباقي هو اللي بيفضل على المعداد في الآخر.',
            en: 'If the divisor does not divide evenly, whatever is left on the abacus at the end is the remainder.' },
    src: S.beads,
    terms: [
      { value: 60, op: 'sub', why: why('8 ÷ 3 = 2 والباقي 2، اطرح 3 × 20 = 60', '8 ÷ 3 = 2 remainder 2, subtract 3 × 20 = 60') },
      { value: 24, op: 'sub', why: why('24 ÷ 3 = 8، اطرح 3 × 8 = 24', '24 ÷ 3 = 8, subtract 3 × 8 = 24') }
    ]
  }));

  LAB.define(F.seq({
    num: 57, cat: 'muldiv', kind: 'soroban', rods: 6, start: 156, total: 0, expr: '156 ÷ 6',
    title: { ar: '156 ÷ 6', en: '156 ÷ 6' },
    sub: { ar: '15 ÷ 6 = 2 والباقي 3، فبنشيل 120. الباقي 36، و36 ÷ 6 = 6. الخارج 26.',
           en: '15 ÷ 6 = 2 with 3 left, so we remove 120. Thirty-six remains, and 36 ÷ 6 = 6. The quotient is 26.' },
    brief: { ar: 'من 156: اطرح 120، وبعدها 36. المعداد لازم يوصل صفر بالظبط.',
             en: 'From 156: subtract 120, then 36. The abacus must land exactly on zero.' },
    fact: { ar: 'الطرح بيكون بمضاعفات كاملة للمقسوم عليه، عشان كده مفيش كسور في النص.',
            en: 'The subtractions are whole multiples of the divisor, which is why nothing fractional appears midway.' },
    src: S.beads,
    terms: [
      { value: 120, op: 'sub', why: why('15 ÷ 6 = 2 والباقي 3، اطرح 6 × 20 = 120', '15 ÷ 6 = 2 remainder 3, subtract 6 × 20 = 120') },
      { value: 36, op: 'sub', why: why('36 ÷ 6 = 6، اطرح 6 × 6 = 36', '36 ÷ 6 = 6, subtract 6 × 6 = 36') }
    ]
  }));

  LAB.define(F.seq({
    num: 58, cat: 'muldiv', kind: 'soroban', rods: 6, start: 288, total: 0, expr: '288 ÷ 8',
    title: { ar: '288 ÷ 8', en: '288 ÷ 8' },
    sub: { ar: '28 ÷ 8 = 3 والباقي 4، فبنشيل 240. الباقي 48، و48 ÷ 8 = 6. الخارج 36.',
           en: '28 ÷ 8 = 3 with 4 left, so we remove 240. Forty-eight remains, and 48 ÷ 8 = 6. The quotient is 36.' },
    brief: { ar: 'من 288: اطرح 240 (تلاتين × 8)، وبعدها 48 (ستة × 8).',
             en: 'From 288: subtract 240 (thirty × 8), then 48 (six × 8).' },
    fact: { ar: 'اختيار خانة الخارج هو التخمين الوحيد في القسمة، ولو غلطت بترجع تصلّح — المعداد بيسامح.',
            en: 'Choosing the quotient digit is the only guess in division, and a wrong guess can be corrected — the abacus forgives.' },
    src: S.beads,
    terms: [
      { value: 240, op: 'sub', why: why('28 ÷ 8 = 3 والباقي 4، اطرح 8 × 30 = 240', '28 ÷ 8 = 3 remainder 4, subtract 8 × 30 = 240') },
      { value: 48, op: 'sub', why: why('48 ÷ 8 = 6، اطرح 8 × 6 = 48', '48 ÷ 8 = 6, subtract 8 × 6 = 48') }
    ]
  }));

  LAB.define(F.seq({
    num: 59, cat: 'muldiv', kind: 'soroban', rods: 7, start: 1050, total: 0, expr: '1050 ÷ 5',
    title: { ar: '1050 ÷ 5', en: '1050 ÷ 5' },
    sub: { ar: '10 ÷ 5 = 2، فبنشيل 1000. الباقي 50، و50 ÷ 5 = 10. الخارج 210.',
           en: '10 ÷ 5 = 2, so we remove 1000. Fifty remains, and 50 ÷ 5 = 10. The quotient is 210.' },
    brief: { ar: 'من 1050: اطرح 1000 (ميتين × 5)، وبعدها 50 (عشرة × 5). لاحظ الصفر اللي في النص.',
             en: 'From 1050: subtract 1000 (two hundred × 5), then 50 (ten × 5). Notice the zero in the middle.' },
    fact: { ar: 'الصفر في المقسوم مش بيوقف القسمة: بينزل معاه الرقم اللي بعده، والخارج بياخد صفر في النص.',
            en: 'A zero in the dividend does not stop division: it brings down the next digit, and the quotient gets a zero in the middle.' },
    src: S.beads,
    terms: [
      { value: 1000, op: 'sub', why: why('10 ÷ 5 = 2، اطرح 5 × 200 = 1000', '10 ÷ 5 = 2, subtract 5 × 200 = 1000') },
      { value: 50, op: 'sub', why: why('50 ÷ 5 = 10، اطرح 5 × 10 = 50', '50 ÷ 5 = 10, subtract 5 × 10 = 50') }
    ]
  }));
})();
