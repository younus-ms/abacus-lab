// ==========================================================================
// المحطات 71–80: تقاليد أخرى — الشوتي الروسي (10 في السلك)، المعداد الروماني
// (أخاديد 4 + 1)، والعدّ بالأصابع (chisanbop).
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC, AB = window.AB;

  // 71 — الشوتي: اضبط 7
  LAB.define(F.set({
    num: 71, cat: 'trad', kind: 'schoty', rods: 3,
    title: { ar: 'الشوتي الروسي: اضبط 7', en: 'The Russian schoty: set 7' },
    sub: { ar: 'الشوتي بلا عارضة: كل سلك فيه عشر خرزات، واللي بيتزح للناحية اليمين هو اللي بيتحسب.',
           en: 'The schoty has no beam: every wire carries ten beads, and the ones slid to the counting side are what counts.' },
    brief: { ar: 'اضبط 7 على السلك السفلي (الآحاد). حرّك الخرزات بالماوس زي أي سلك.',
             en: 'Set 7 on the bottom wire (units). Move beads with the mouse just like any wire.' },
    fact: { ar: 'الشوتي مش خمسات وأحاد: كل خرزة بتساوي 1، وده بيخليه أسهل في القراءة وأبطأ في الحساب من السوروبان.',
            en: 'The schoty is not fives and ones: each bead is worth 1, which makes it easier to read and slower to calculate than a soroban.' },
    src: S.schoty,
    target: 7,
    hint: { ar: 'سبع خرزات من اليمين.', en: 'Seven beads from the right.' }
  }));

  // 72 — الشوتي: اقرأ 4382
  LAB.define(F.read({
    num: 72, cat: 'trad', kind: 'schoty', rods: 4, value: 4382,
    title: { ar: 'الشوتي: اقرأ 4,382', en: 'The schoty: read 4,382' },
    sub: { ar: 'أربعة أسلاك: آلاف، مئات، عشرات، آحاد. السلك اللي فيه 10 خرزات بيقدر يمثل 0–10.',
           en: 'Four wires: thousands, hundreds, tens, units. A wire with ten beads can hold 0–10.' },
    brief: { ar: 'اقرأ الرقم من الأسلاك الأربعة. لاحظ إن السلك ممكن يوصل 10 مش 9 بس.',
             en: 'Read the number off the four wires. Notice a wire can reach 10, not just 9.' },
    fact: { ar: 'في الشوتي العشرة بتفضل على نفس السلك، وده فرق حقيقي عن السوروبان اللي لازم يحمل عند 10.',
            en: 'On a schoty ten stays on the same wire, a real difference from the soroban, which must carry at ten.' },
    src: S.schoty
  }));

  // 73 — الخرزتين الوسطيتين
  LAB.define(F.choose({
    num: 73, cat: 'trad', kind: 'schoty', rods: 2, value: 4,
    title: { ar: 'ليه خرزتين بلون مختلف؟', en: 'Why two beads in another colour?' },
    sub: { ar: 'في كل سلك عشر خرزات، اتنين منهم في النص بلون مختلف.',
           en: 'Each wire has ten beads, two of them in the middle in a different colour.' },
    brief: { ar: 'بص على السلك: الخرزتين الوسطانيين بلون مختلف. ليه؟',
             en: 'Look at the wire: the two middle beads are a different colour. Why?' },
    fact: { ar: 'اللونين بيساعدوا على القراءة السريعة، والوسطانيين بيربطوا الشوتي بالكسور: الروبل = 100 كوبيك، والربع بيتقري بيهم بسرعة.',
            en: 'The colours speed up reading, and the middle pair ties the schoty to fractions: a ruble is 100 kopecks, and quarters are read off them quickly.' },
    src: S.schoty,
    question: { ar: 'إيه فايدة الخرزتين الوسطانيين بلون مختلف؟', en: 'What are the two differently coloured middle beads for?' },
    options: [
      { label: { ar: 'قراءة أسرع وتحديد الربع', en: 'faster reading and spotting quarters' }, correct: true,
        why: { ar: 'اللون بيقسم السلك لنصين، فبتشوف 4 أو 5 أو 6 من غير عدّ، والوسطانيين بيربطوا الكسور بالروبل.', en: 'The colour splits the wire in two, so 4, 5 or 6 is seen without counting, and the middle pair anchors the quarters.' } },
      { label: { ar: 'عشان السلك يبقى أقوى', en: 'to make the wire stronger' }, why: { ar: 'اللون مش ليه علاقة بالقوة.', en: 'Colour has nothing to do with strength.' } },
      { label: { ar: 'عشان يبقوا 5 و5', en: 'to mark five and five' }, why: { ar: 'الوسطانيين اتنين مش خمسة، والتقسيم الحقيقي 4 + 2 + 4.', en: 'There are two middle beads, not five, and the real split is 4 + 2 + 4.' } }
    ]
  }));

  // 74 — الشوتي: عدّ لـ 10
  LAB.define(F.count({
    num: 74, cat: 'trad', kind: 'schoty', rods: 3, from: 0, to: 10, step: 1,
    title: { ar: 'الشوتي: عدّ لـ 10', en: 'The schoty: count to 10' },
    sub: { ar: 'عدّ على سلك واحد لحد 10. هنا 10 مش بتحمل: بتفضل على نفس السلك.',
           en: 'Count on one wire up to 10. Here ten does not carry: it stays on the same wire.' },
    brief: { ar: 'عدّ من 0 لـ 10 على السلك السفلي. آخر خطوة بتخلي السلك كله مزحوز.',
             en: 'Count from 0 to 10 on the bottom wire. The last step slides the whole wire.' },
    fact: { ar: 'عشان كده الشوتي محتاج 11 سلك للعمليات اللي السوروبان بيعملها بـ 13 قضيب: كل سلك بيشيل خانة كاملة.',
            en: 'That is why a schoty needs about eleven wires for what a soroban does with thirteen rods: each wire carries a whole place.' },
    src: S.schoty
  }));

  // 75 — الروماني: اضبط 7
  LAB.define(F.set({
    num: 75, cat: 'trad', kind: 'roman', rods: 3,
    title: { ar: 'المعداد الروماني: اضبط 7', en: 'The Roman abacus: set 7' },
    sub: { ar: 'أخاديد مش قضبان: أخدود طويل فيه أربع خرزات، وأخدود قصير فيه خرزة واحدة بتساوي 5.',
           en: 'Grooves, not rods: a long groove with four beads and a short one with a single bead worth five.' },
    brief: { ar: 'اضبط 7: خرزة الخمسة في الأخدود القصير + خرزتين في الطويل.',
             en: 'Set 7: the five bead in the short groove plus two in the long one.' },
    fact: { ar: 'المعداد الروماني أقدم من السوروبان بنفس الفكرة: 4 + 1 لكل مرتبة، بس الخرزات بتتحرك في أخاديد مش على أسلاك.',
            en: 'The Roman hand abacus is older than the soroban but the same idea: 4 + 1 per place, with beads sliding in grooves instead of on wires.' },
    src: S.roman,
    target: 7
  }));

  // 76 — الروماني: اقرأ 1,342
  LAB.define(F.read({
    num: 76, cat: 'trad', kind: 'roman', rods: 4, value: 1342,
    title: { ar: 'الروماني: اقرأ 1,342', en: 'The Roman abacus: read 1,342' },
    sub: { ar: 'كل أخدود مرتبة: I للآحاد، X للعشرات، C للمئات، M للآلاف.',
           en: 'Each groove is a place: I for units, X for tens, C for hundreds, M for thousands.' },
    brief: { ar: 'اقرأ الرقم من الأخاديد الأربعة. الأخدود القصير دايمًا بيساوي 5 من مرتبته.',
             en: 'Read the number from the four grooves. The short groove is always five of its place.' },
    fact: { ar: 'الرومان حسبوا بمعداد زي ده وبعدين كتبوا الناتج بالأرقام الرومانية (MCCCXLII) — المعداد نفسه مش بيكتب حروف.',
            en: 'Romans calculated on an abacus like this and then wrote the result in Roman numerals (MCCCXLII); the abacus itself holds no letters.' },
    src: S.roman,
    after: function (api, ab, val) {
      LAB.ui.note(api.panel, LAB.t('نفس الرقم بالأرقام الرومانية: ', 'The same number in Roman numerals: ') +
        '<b class="ltr">' + window.M.roman(val) + '</b>', 'fact');
    }
  }));

  // 77 — الروماني: الكسور
  LAB.define(F.choose({
    num: 77, cat: 'trad', kind: 'roman', rods: 4, value: 0,
    title: { ar: 'الكسور في المعداد الروماني', en: 'Fractions on the Roman abacus' },
    sub: { ar: 'العمودين اللي على اليمين كانوا للكسور: الأونصة = 1/12 من الوحدة.',
           en: 'The two rightmost columns were for fractions: an uncia is one twelfth of a unit.' },
    brief: { ar: 'الأخاديد اللي فوق للصحيح. الكسور كانت في أخاديد صغيرة على اليمين، وواحد منها بيقسم لـ 12.',
             en: 'The grooves above are whole numbers. Fractions sat in small grooves on the right, one of which divides into twelfths.' },
    fact: { ar: 'الرطل الروماني = 12 أونصة، والقدم = 12 بوصة. عشان كده المعداد الروماني كان بيقسم لـ 12 مش لـ 10.',
            en: 'A Roman pound was twelve unciae and a foot twelve inches, which is why the Roman abacus divided into twelfths rather than tenths.' },
    src: S.roman,
    question: { ar: 'الكسور في المعداد الروماني كانت بتقسم الوحدة لكام؟', en: 'Into how many parts did the Roman abacus divide a unit?' },
    options: [
      { label: { ar: '12 (أونصة)', en: '12 (uncia)' }, correct: true,
        why: { ar: 'الرطل 12 أونصة والقدم 12 بوصة، فالمعداد كان بيقسم لـ 12. في المحطة دي بنعرض الأخاديد الصحيحة بس.', en: 'Twelve ounces to a pound and twelve inches to a foot, so the abacus divided by twelve. This station shows only the whole-number grooves.' } },
      { label: { ar: '10 (عشري)', en: '10 (decimal)' }, why: { ar: 'العشري جه بعدين؛ الرومان كانوا بيقيسوا بالاثناعشرات.', en: 'Decimals came later; Roman measures ran on twelfths.' } },
      { label: { ar: '100', en: '100' }, why: { ar: 'مية كانت بتتحسب بالأخاديد الصحيحة، مش كسور.', en: 'Hundreds were whole-number grooves, not fractions.' } }
    ]
  }));

  // 78 — الأصابع: اعمل 36
  function handsStation(o) {
    return {
      num: o.num, cat: 'trad', title: o.title, sub: o.sub, brief: o.brief, fact: o.fact, src: o.src,
      mount: function (api) {
        var h = new AB.Hands(api.stageHost, {});
        api.cleanup(function () { h.destroy(); });
        api.task(LAB.pick(o.task));
        var done = false;
        LAB.ui.button(api.panel, { label: { ar: 'امسح الإيدين', en: 'Clear hands' }, onclick: function () { h.reset(); api.say('', LAB.t('الإيدين اتفضّوا.', 'Hands cleared.')); } });
        LAB.ui.button(api.panel, { label: { ar: 'ورّيني', en: 'Show me' }, onclick: function () { api.say('hint', LAB.pick(o.hint)); } });
        h.onChange = function (v) {
          if (done) return;
          if (v === o.target) {
            done = true;
            api.say('ok', '<b>' + LAB.t('تم', 'Done') + '</b> — ' + LAB.num(v) + '. ' + LAB.pick(o.ok));
          } else if (v > o.target) {
            api.say('bad', LAB.t('الإيدين بيقولوا ' + LAB.num(v) + '، والمطلوب ' + LAB.num(o.target) + ' — زوّدت.',
                                 'The hands read ' + v + ' but the target is ' + o.target + ' — too much.'));
          }
        };
        api.say('', LAB.t('كل صباع = 1، والإبهام = 5. اليد الشمال عشرات واليمين آحاد.',
                          'Each finger is 1 and the thumb is 5. The left hand is tens, the right hand is units.'));
      }
    };
  }

  LAB.define(handsStation({
    num: 78, cat: 'trad', target: 36,
    title: { ar: 'العدّ بالأصابع: اعمل 36', en: 'Finger counting: make 36' },
    sub: { ar: 'في طريقة chisanbop كل إيد بتمثل رقم من 0 لـ 9، والاتنين مع بعض 0–99.',
           en: 'In chisanbop each hand holds a digit from 0 to 9, and both hands hold 0–99.' },
    brief: { ar: 'اعمل 36: اليد الشمال 3 (تلات صوابع)، واليمين 6 (الإبهام + صباع).',
             en: 'Make 36: left hand 3 (three fingers), right hand 6 (thumb plus one finger).' },
    fact: { ar: 'نفس فكرة المعداد: خرزة الخمسة هنا هي الإبهام، والأصابع هي خرزات الأرض. اليد الواحدة عمود.',
            en: 'Same idea as the abacus: the thumb is the five bead and the fingers are the earth beads. One hand is one rod.' },
    src: S.chisanbop,
    task: { ar: 'اعمل <span class="big">36</span> بالإيدين', en: 'Make <span class="big">36</span> with your hands' },
    hint: { ar: 'الشمال 3 صوابع، واليمين الإبهام + صباع واحد.', en: 'Left hand three fingers, right hand the thumb plus one finger.' },
    ok: { ar: '36 = 3 عشرات و6 آحاد، وده بالظبط اللي الإيدين عملوه.', en: '36 is three tens and six units, exactly what the hands show.' }
  }));

  LAB.define(handsStation({
    num: 79, cat: 'trad', target: 15,
    title: { ar: 'الأصابع: زوّد 7 على 8', en: 'Fingers: add 7 to 8' },
    sub: { ar: '8 على اليمين (إبهام + 3 صوابع). زوّد 7: هيبقى 15، فاليمين بترجع 5 والشمال بتاخد 1.',
           en: 'Eight on the right (thumb plus three fingers). Add seven: that makes 15, so the right hand returns to 5 and the left takes 1.' },
    brief: { ar: 'اعمل 15 بالإيدين. ده نفس الحمل اللي بتعمله على المعداد عند 9 + 1.',
             en: 'Make 15 with the hands. It is the same carry you do on the abacus at 9 + 1.' },
    fact: { ar: 'الحمل بين الإيدين زي الحمل بين الأعمدة: العشرة بتنتقل من اليمين للشمال.',
            en: 'The carry between hands is the carry between rods: the ten moves from the right hand to the left.' },
    src: S.chisanbop,
    task: { ar: 'اعمل <span class="big">15</span> بالإيدين', en: 'Make <span class="big">15</span> with your hands' },
    hint: { ar: 'الشمال: صباع واحد (10). اليمين: الإبهام (5).', en: 'Left: one finger (10). Right: the thumb (5).' },
    ok: { ar: '15 = عشرة على الشمال وخمسة على اليمين.', en: '15 is one ten on the left and five on the right.' }
  }));

  // 80 — العدّ الثنائي بالأصابع
  LAB.define(F.choose({
    num: 80, cat: 'trad', kind: 'soroban', rods: 4, value: 0,
    title: { ar: 'العدّ الثنائي بالأصابع', en: 'Binary finger counting' },
    sub: { ar: 'طريقة تانية للعدّ بالأصابع: كل صباع قيمته مضاعفة — 1، 2، 4، 8، 16…',
           en: 'Another finger method: each finger is worth double the last — 1, 2, 4, 8, 16…' },
    brief: { ar: 'بعشرة صوابع، أعلى رقم تقدر تعمله بالطريقة دي كام؟',
             en: 'With ten fingers, what is the largest number this method can show?' },
    fact: { ar: 'الطريقة دي هي النظام الثنائي على الإيد: 10 صوابع = 10 بت = 1,023. نفس فكرة أعمدة المعداد، بس كل عمود بيحمل 0 أو 1.',
            en: 'This is binary on your hands: ten fingers, ten bits, 1,023. Same idea as abacus rods, except each rod holds only 0 or 1.' },
    src: S.chisanbop,
    question: { ar: 'أعلى رقم بعشرة صوابع بالطريقة الثنائية؟', en: 'The largest number with ten fingers in binary?' },
    options: [
      { label: { ar: '1,023', en: '1,023' }, correct: true,
        why: { ar: '2¹⁰ − 1 = 1,023. كل صباع بيمثل بت، ومجموع أول عشرة قوى للاتنين هو 1,023.', en: '2¹⁰ − 1 = 1,023: each finger is one bit, and ten bits hold 1,023.' } },
      { label: { ar: '10', en: '10' }, why: { ar: '10 هو العدّ العادي، مش الثنائي.', en: '10 is ordinary counting, not binary.' } },
      { label: { ar: '99', en: '99' }, why: { ar: '99 هو حد chisanbop (كل إيد رقم عشري).', en: '99 is the chisanbop limit, one decimal digit per hand.' } },
      { label: { ar: '100', en: '100' }, why: { ar: '100 محتاج 7 بت (1100100)، مش 10.', en: '100 needs seven bits (1100100), not ten.' } }
    ]
  }));
})();
