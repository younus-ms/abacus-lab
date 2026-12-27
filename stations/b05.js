// ==========================================================================
// المحطات 39–46: صديق العشرة (القاعدة 3) — اطرح متمّم العشرة من العمود،
// وبعدين أضف 1 على العمود اللي على الشمال (أو اطرح 1 في الطرح).
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC;

  // 39 — أصدقاء العشرة
  LAB.define(F.choose({
    num: 39, cat: 'friend', kind: 'soroban', rods: 3, value: 9,
    title: { ar: 'أصدقاء العشرة', en: 'Friends of ten' },
    sub: { ar: 'كل رقم ليه صاحب بيكمّله لعشرة: 1↔9، 2↔8، 3↔7، 4↔6، 5↔5. دي أهم خمس أزواج في المعداد كله.',
           en: 'Every digit has a partner that completes it to ten: 1↔9, 2↔8, 3↔7, 4↔6, 5↔5. These five pairs are the most important on the abacus.' },
    brief: { ar: 'اختار الزوج اللي مجموعه عشرة.',
             en: 'Pick the pair that adds up to ten.' },
    fact: { ar: 'القاعدة 3: اطرح متمّم العشرة من العمود، وبعدين أضف 1 على العمود اللي على الشمال. الطرح الأول، بعدين الحمل.',
            en: 'Rule 3: subtract the ten complement on this rod, then add 1 to the rod on the left. Complement first, then the carry.' },
    src: S.beads,
    question: { ar: 'أي زوج مجموعه عشرة؟', en: 'Which pair adds up to ten?' },
    after: function (api) {
      LAB.ui.table(api.panel, [LAB.t('الرقم', 'Digit'), LAB.t('صحبه', 'Its partner')],
        [['1', '9'], ['2', '8'], ['3', '7'], ['4', '6'], ['5', '5']]);
    },
    options: [
      { label: { ar: '6 و4', en: '6 and 4' }, correct: true,
        why: { ar: '6 + 4 = 10. عشان كده 6 + 4 على المعداد = اطرح 6، وبعدين حمّل 1 على العشرات.', en: '6 + 4 = 10. So 6 + 4 on the abacus means subtract 6 here, then carry 1 to the tens.' } },
      { label: { ar: '7 و2', en: '7 and 2' }, why: { ar: '7 + 2 = 9. صاحب 7 هو 3.', en: '7 + 2 = 9. The partner of 7 is 3.' } },
      { label: { ar: '8 و1', en: '8 and 1' }, why: { ar: '8 + 1 = 9. صاحب 8 هو 2.', en: '8 + 1 = 9. The partner of 8 is 2.' } },
      { label: { ar: '5 و4', en: '5 and 4' }, why: { ar: '5 + 4 = 9. صاحب 5 هو 5 نفسه.', en: '5 + 4 = 9. The partner of 5 is another 5.' } }
    ]
  }));

  // 40 — 9 + 1
  LAB.define(F.coach({
    num: 40, cat: 'friend', kind: 'soroban', rods: 3, a: 9, b: 1, op: 'add',
    title: { ar: '9 + 1: أول صديق عشرة', en: '9 + 1: the first ten friend' },
    sub: { ar: 'العمود مليان (9). عشان تزوّد 1: اطرح 9 من العمود (يرجع صفر) وبعدين حمّل 1 على العشرات.',
           en: 'The rod is full at 9. To add 1: subtract 9 here (back to zero), then carry 1 to the tens.' },
    brief: { ar: 'من 9 زوّد 1. هتشوف حركتين: واحدة على الآحاد وواحدة على العشرات. الناتج 10.',
             en: 'From 9 add 1. Two moves: one on units, one on tens. The result is 10.' },
    fact: { ar: 'متمّم 1 للعشرة هو 9، وعشان كده شلنا 9. الحركة دي هي نفسها في 99 + 1 و999 + 1، بس بتتكرر على كل عمود.',
            en: 'The ten complement of 1 is 9, so nine comes off. The same move drives 99 + 1 and 999 + 1, just repeated rod by rod.' },
    src: S.patterns
  }));

  // 41 — 8 + 2
  LAB.define(F.coach({
    num: 41, cat: 'friend', kind: 'soroban', rods: 3, a: 8, b: 2, op: 'add',
    title: { ar: '8 + 2', en: '8 + 2' },
    sub: { ar: '8 + 2: اطرح 8 (متمّم 2) وحمّل 1 على العشرات. الناتج 10.',
           en: '8 + 2: subtract 8 (the complement of 2) and carry 1 to the tens. The result is 10.' },
    brief: { ar: 'من 8 زوّد 2. لاحظ إن العمود بيرجع صفر قبل ما الحمل يحصل.',
             en: 'From 8 add 2. Notice the rod returns to zero before the carry lands.' },
    fact: { ar: 'ترتيب الحركتين في القاعدة 3: الطرح الأول وبعدين الحمل — وده اللي بتعلّمه مدارس السوروبان اليابانية.',
            en: 'The order in rule 3: the subtraction first, then the carry — the order Japanese soroban schools teach.' },
    src: S.patterns
  }));

  // 42 — 7 + 3
  LAB.define(F.coach({
    num: 42, cat: 'friend', kind: 'soroban', rods: 3, a: 7, b: 3, op: 'add',
    title: { ar: '7 + 3', en: '7 + 3' },
    sub: { ar: '7 + 3: اطرح 7، حمّل 1. الناتج 10.',
           en: '7 + 3: subtract 7, carry 1. The result is 10.' },
    brief: { ar: 'من 7 زوّد 3. جرّب تحس بالحركة قبل ما تعملها: الطرح على الآحاد، وبعده الحمل.',
             en: 'From 7 add 3. Feel the move before you make it: the subtraction on units, then the carry.' },
    fact: { ar: 'لاحظ إن 7 + 3 و8 + 2 و9 + 1 كلهم بيخلّوا الآحاد صفر والعشرات 1. نفس الناتج، حركات مختلفة.',
            en: 'Notice 7 + 3, 8 + 2 and 9 + 1 all leave units at zero and tens at one. Same result, different moves.' },
    src: S.beads
  }));

  // 43 — 6 + 4
  LAB.define(F.coach({
    num: 43, cat: 'friend', kind: 'soroban', rods: 3, a: 6, b: 4, op: 'add',
    title: { ar: '6 + 4', en: '6 + 4' },
    sub: { ar: '6 + 4: اطرح 6 (سماء + خرزة أرض) وحمّل 1. الناتج 10.',
           en: '6 + 4: subtract 6 (heaven plus one earth) and carry 1. The result is 10.' },
    brief: { ar: 'من 6 زوّد 4. الطرح هنا حركتين على نفس العمود (سماء لفوق + خرزة أرض لتحت).',
             en: 'From 6 add 4. The subtraction here is two moves on the same rod (heaven up, one earth down).' },
    fact: { ar: 'المتمّم نفسه ممكن يحتاج قاعدة: طرح 6 = شيل 5 وشيل 1. القواعد بتتركّب على بعض.',
            en: 'The complement itself may need a rule: subtracting 6 means removing 5 and 1. The rules stack.' },
    src: S.patterns
  }));

  // 44 — 15 + 7
  LAB.define(F.coach({
    num: 44, cat: 'friend', kind: 'soroban', rods: 4, a: 15, b: 7, op: 'add',
    title: { ar: '15 + 7: حمل على عمود مش فاضي', en: '15 + 7: a carry onto a rod that is not empty' },
    sub: { ar: 'الآحاد 5 + 7: اطرح 3 (متمّم 7) وحمّل 1 على العشرات. العشرات كانت 1 وبقت 2. الناتج 22.',
           en: 'Units 5 + 7: subtract 3 (the complement of 7) and carry 1 to the tens. Tens went from 1 to 2. The result is 22.' },
    brief: { ar: 'من 15 زوّد 7. الحركة التانية بتحصل على العشرات، واللي هناك 1 مش صفر.',
             en: 'From 15 add 7. The second move lands on the tens rod, and that rod holds 1, not zero.' },
    fact: { ar: 'الحمل مش لازم يبقى على عمود فاضي: بيزوّد 1 على اللي موجود. ولو العشرات كانت 9، الحمل بيكمّل لوحده.',
            en: 'A carry does not need an empty rod: it adds one to whatever is there. If the tens were 9, the carry would continue on its own.' },
    src: S.beads
  }));

  // 45 — 12 − 8
  LAB.define(F.coach({
    num: 45, cat: 'friend', kind: 'soroban', rods: 4, a: 12, b: 8, op: 'sub',
    title: { ar: '12 − 8: صديق العشرة في الطرح', en: '12 − 8: the ten friend in subtraction' },
    sub: { ar: 'الآحاد 2 − 8 مستحيل. فبنزوّد 2 (متمّم 8) على الآحاد، وبناخد 1 من العشرات.',
           en: 'Units 2 − 8 is impossible. So we add 2 (the complement of 8) on the units and take 1 from the tens.' },
    brief: { ar: 'من 12 اطرح 8. حركتين: زيادة 2 على الآحاد، ونقص 1 من العشرات. الناتج 4.',
             en: 'From 12 subtract 8. Two moves: add 2 on units, subtract 1 from tens. The result is 4.' },
    fact: { ar: 'الاستلاف هو الحمل معكوس: بنضيف المتمّم على العمود ونشيل 1 من الشمال.',
            en: 'A borrow is a carry reversed: add the complement on the rod and take 1 from the left.' },
    src: S.patterns
  }));

  // 46 — 13 − 7
  LAB.define(F.coach({
    num: 46, cat: 'friend', kind: 'soroban', rods: 4, a: 13, b: 7, op: 'sub',
    title: { ar: '13 − 7', en: '13 − 7' },
    sub: { ar: 'الآحاد 3 − 7: زوّد 3 (متمّم 7) وخُد 1 من العشرات. الناتج 6.',
           en: 'Units 3 − 7: add 3 (the complement of 7) and take 1 from the tens. The result is 6.' },
    brief: { ar: 'من 13 اطرح 7. لو حسّيت إن الآحاد زادت في الأول، ده طبيعي — الاستلاف بيشتغل كده.',
             en: 'From 13 subtract 7. If the units seem to grow first, that is expected: a borrow works that way.' },
    fact: { ar: 'بعد القاعدتين 2 و3، أي جمع أو طرح على المعداد بقى ممكن: مفيش رقم مستحيل.',
            en: 'With rules 2 and 3, any addition or subtraction is possible on the abacus: no digit is out of reach.' },
    src: S.beads
  }));
})();
