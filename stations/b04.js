// ==========================================================================
// المحطات 31–38: صديق الخمسة (القاعدة 2) — لما الأرض تبقى مليانة،
// بننزّل خرزة السماء ونشيل متمّم الخمسة من الأرض.
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC;

  // 31 — أصدقاء الخمسة
  LAB.define(F.choose({
    num: 31, cat: 'friend', kind: 'soroban', rods: 2, value: 4,
    title: { ar: 'أصدقاء الخمسة', en: 'Friends of five' },
    sub: { ar: 'متمّم الخمسة هو اللي ناقص عشان توصل 5: 1 مع 4، و2 مع 3. الزوجين دول مفتاح القاعدة 2.',
           en: 'The five complement is what is missing to reach five: 1 with 4, and 2 with 3. Those pairs are the key to rule 2.' },
    brief: { ar: 'شوف العمود (عليه أربع خرزات أرض) واختار الزوج اللي مجموعه خمسة.',
             en: 'Look at the rod (four earth beads up) and pick the pair that adds to five.' },
    fact: { ar: 'القاعدة 2: بدل ما تحاول ترفع خرزة مش موجودة، نزّل 5 وشيل متمّم الخمسة من الأرض.',
            en: 'Rule 2: instead of pushing a bead that is not there, bring five down and take the five complement off the earth beads.' },
    src: S.beads,
    question: { ar: 'أي زوج مجموعه خمسة؟', en: 'Which pair adds up to five?' },
    after: function (api) {
      LAB.ui.table(api.panel, [LAB.t('الزوج', 'Pair'), LAB.t('المجموع', 'Sum')],
        [['1 + 4', '5'], ['2 + 3', '5']]);
    },
    options: [
      { label: { ar: '1 و4', en: '1 and 4' }, correct: true,
        why: { ar: '1 + 4 = 5. عشان كده لو عايز تزوّد 1 على عمود فيه 4، بتشيل 4 وتنزّل 5.', en: '1 + 4 = 5. So to add 1 to a rod holding 4, you take 4 off and bring 5 down.' } },
      { label: { ar: '2 و2', en: '2 and 2' }, why: { ar: '2 + 2 = 4 مش 5. متمّم 2 هو 3.', en: '2 + 2 = 4, not 5. The complement of 2 is 3.' } },
      { label: { ar: '3 و1', en: '3 and 1' }, why: { ar: '3 + 1 = 4. متمّم 3 هو 2.', en: '3 + 1 = 4. The complement of 3 is 2.' } },
      { label: { ar: '4 و2', en: '4 and 2' }, why: { ar: '4 + 2 = 6. الزوج ده بيعدّي الخمسة.', en: '4 + 2 = 6. That pair goes past five.' } }
    ]
  }));

  // 32 — 4 + 1
  LAB.define(F.coach({
    num: 32, cat: 'friend', kind: 'soroban', rods: 3, a: 4, b: 1, op: 'add',
    title: { ar: '4 + 1: أول صديق خمسة', en: '4 + 1: the first five friend' },
    sub: { ar: 'الأرض كلها مرفوعة (4). عشان تزوّد 1، نزّل خرزة السماء (+5) وشيل أربع خرزات أرض (−4).',
           en: 'All four earth beads are up. To add 1, bring the heaven bead down (+5) and take four earth beads off (−4).' },
    brief: { ar: 'من 4 زوّد 1. حركتين على نفس العمود: سماء لتحت، والأربع خرزات الأرض لفوق.',
             en: 'From 4 add 1. Two moves on the same rod: heaven down, and the four earth beads up.' },
    fact: { ar: 'متمّم 1 للخمسة هو 4، وعشان كده شلنا أربع. الناتج 5 من حركتين بدل ما نستنى خرزة مش موجودة.',
            en: 'The five complement of 1 is 4, so four beads come off. Five in two moves instead of waiting for a bead that is not there.' },
    src: S.patterns
  }));

  // 33 — 3 + 2
  LAB.define(F.coach({
    num: 33, cat: 'friend', kind: 'soroban', rods: 3, a: 3, b: 2, op: 'add',
    title: { ar: '3 + 2: نفس الحركة', en: '3 + 2: the same move' },
    sub: { ar: 'على العمود ثلاث خرزات أرض، وعايزين خمسة: نزّل السماء وشيل ثلاث خرزات (متمّم 2).',
           en: 'The rod holds three earth beads and we want five: heaven down, and three earth beads off (the complement of 2).' },
    brief: { ar: 'من 3 زوّد 2. اللي بيطلع ثلاث خرزات، مش اتنين — لأن 2 + 3 = 5.',
             en: 'From 3 add 2. Three beads come off, not two — because 2 + 3 = 5.' },
    fact: { ar: 'اللي بتشيله هو متمّم الرقم اللي بتضيفه (5 − 2 = 3)، وده اللي بيخلي الناتج صح.',
            en: 'What comes off is the complement of the digit you are adding (5 − 2 = 3), and that is what keeps the result right.' },
    src: S.patterns
  }));

  // 34 — 1 + 4
  LAB.define(F.coach({
    num: 34, cat: 'friend', kind: 'soroban', rods: 3, a: 1, b: 4, op: 'add',
    title: { ar: '1 + 4: متمّم الواحد', en: '1 + 4: the complement of one' },
    sub: { ar: 'على العمود خرزة واحدة، وعايزين نزوّد 4. السماء لتحت (+5) وشيل خرزة واحدة (−1) = 5.',
           en: 'The rod holds one bead and we add four: heaven down (+5), one bead off (−1) = 5.' },
    brief: { ar: 'من 1 زوّد 4. ده نفس زوج 1 و4 اللي في المحطة الأولى، بس بالحركة.',
             en: 'From 1 add 4. Same pair as the first station, now as a move.' },
    fact: { ar: 'القاعدة 2 بتشتغل للأرقام 1..4 بس، لأن متمّم الخمسة ليه معنى واحد: كام ناقص عشان نوصل 5.',
            en: 'Rule 2 only works for digits 1–4, because the five complement has one meaning: how much is missing to reach five.' },
    src: S.beads
  }));

  // 35 — 4 + 4
  LAB.define(F.coach({
    num: 35, cat: 'friend', kind: 'soroban', rods: 3, a: 4, b: 4, op: 'add',
    title: { ar: '4 + 4: أقصى القاعدة 2', en: '4 + 4: rule 2 at its limit' },
    sub: { ar: 'أربعة وأربعة: سماء لتحت وخرزة أرض واحدة تطلع. الناتج 8.',
           en: 'Four plus four: heaven down and one earth bead off. The result is 8.' },
    brief: { ar: 'من 4 زوّد 4. حركتين بس عملوا 8 على عمود واحد.',
             en: 'From 4 add 4. Two moves make 8 on a single rod.' },
    fact: { ar: 'أكبر رقم توصل له القاعدة 2 على السوروبان هو 9: خمسة وأربعة. أي حاجة بعد كده بتحتاج القاعدة 3 (صديق العشرة).',
            en: 'The largest digit rule 2 can reach on a soroban is 9: five plus four. Anything beyond that needs rule 3, the ten friend.' },
    src: S.beads
  }));

  // 36 — 5 − 4
  LAB.define(F.coach({
    num: 36, cat: 'friend', kind: 'soroban', rods: 3, a: 5, b: 4, op: 'sub',
    title: { ar: '5 − 4: القاعدة 2 في الطرح', en: '5 − 4: rule 2 in subtraction' },
    sub: { ar: 'على العمود خرزة سماء بس، ومفيش أرض تشيلها. فبنشيل 5 ونزوّد متمّم 4 وهو 1.',
           en: 'The rod holds only the heaven bead and there is no earth bead to remove. So we take five off and add the complement of 4, which is 1.' },
    brief: { ar: 'من 5 اطرح 4. حركتين: السماء لفوق، وخرزة أرض لفوق.',
             en: 'From 5 subtract 4. Two moves: heaven up, one earth bead up.' },
    fact: { ar: 'الطرح بالقاعدة 2 هو نفس الجمع بالعكس: شيل 5 وزوّد متمّم الخمسة.',
            en: 'Subtraction by rule 2 mirrors addition: take five off and add the five complement.' },
    src: S.patterns
  }));

  // 37 — 7 − 3
  LAB.define(F.coach({
    num: 37, cat: 'friend', kind: 'soroban', rods: 3, a: 7, b: 3, op: 'sub',
    title: { ar: '7 − 3', en: '7 − 3' },
    sub: { ar: '7 هي 5 + 2، وعايزين نشيل 3. الأرض مش كفاية، فبنشيل 5 ونزوّد 2 (متمّم 3).',
           en: '7 is 5 + 2 and we want to remove 3. The earth beads are not enough, so we remove 5 and add 2 (the complement of 3).' },
    brief: { ar: 'من 7 اطرح 3. الناتج 4: خرزة السماء طلعت وخرزتين أرض طلعوا.',
             en: 'From 7 subtract 3. The result is 4: the heaven bead up and two earth beads up.' },
    fact: { ar: 'لو الأرض مش كفاية للطرح، القاعدة 2 بتحوّل الطرح لجمع صغير على نفس العمود.',
            en: 'When the earth beads cannot cover a subtraction, rule 2 turns it into a small addition on the same rod.' },
    src: S.patterns
  }));

  // 38 — 8 − 4
  LAB.define(F.coach({
    num: 38, cat: 'friend', kind: 'soroban', rods: 3, a: 8, b: 4, op: 'sub',
    title: { ar: '8 − 4: مراجعة صديق الخمسة', en: '8 − 4: five friends in review' },
    sub: { ar: '8 هي 5 + 3. اطرح 4: شيل 5 وزوّد 1 (متمّم 4). الناتج 4.',
           en: '8 is 5 + 3. Subtract 4: remove 5 and add 1 (the complement of 4). The result is 4.' },
    brief: { ar: 'من 8 اطرح 4. جرّب تعملها من غير ما تبص على الخطوات، وبعدين راجع.',
             en: 'From 8 subtract 4. Try it without looking at the steps, then check.' },
    fact: { ar: 'بعد كده أي عملية في حدود 0–9 إما مباشرة أو بصديق الخمسة. اللي فاضل هو الحمل بين الأعمدة، وده صديق العشرة.',
            en: 'After this, any operation inside 0–9 is either direct or a five friend. What is left is the carry between rods, which is the ten friend.' },
    src: S.beads
  }));
})();
