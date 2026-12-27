// ==========================================================================
// المحطات 11–20: العدّ — من 1 لـ 10، بالخمسات والعشرات والاتنين، والحمل
// (99→100 و999→1000)، والعدّ بالعكس مع الاستلاف.
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC;

  // 11 — عدّ من 1 لـ 10
  LAB.define(F.count({
    num: 11, cat: 'count', kind: 'soroban', rods: 3, from: 0, to: 10, step: 1,
    title: { ar: 'عدّ من 1 لـ 10', en: 'Count from 1 to 10' },
    sub: { ar: 'أول عدّ حقيقي: كل خطوة خرزة واحدة. لما توصل 5 هتلاقي خرزة السماء نزلت لوحدها.',
           en: 'Your first real count: one bead per step. At 5 the heaven bead comes down by itself.' },
    brief: { ar: 'ابدأ من صفر وكمّل لحد 10. المحطة بتتحقق من كل رقم: لو زوّدت كتير هتقول لك ترجع كام، ولو ناقص هتقول لك كمّل كام.',
             en: 'Start at zero and go to 10. Every number is checked: overshoot and the station says how far back to go; fall short and it says how much to add.' },
    fact: { ar: 'العدّ على المعداد مش شطب: الرقم 5 مش خمس خرزات، هو خرزة واحدة نزلت. عشان كده العدّ أسرع من العدّ بالإصابع.',
            en: 'Counting on an abacus is not tallying: 5 is not five beads, it is one bead brought down. That is why it is faster than counting on fingers.' },
    src: S.beads,
    milestones: {
      5: { ar: 'خرزة السماء نزلت: من هنا لـ 9 إحنا بنزوّد خرزات أرض بس.',
           en: 'The heaven bead is down: from here to 9 we only add earth beads.' },
      10: { ar: 'الحمل: الآحاد اتفضّت والعشرة بقت على العمود اللي على الشمال.',
           en: 'The carry: units clear and the ten lands on the rod to the left.' }
    },
    ok: { ar: 'عدّيت عشرة كاملين. جرّب تاني بسرعة أكبر.', en: 'You counted all ten. Try again faster.' }
  }));

  // 12 — بالخمسات لـ 50
  LAB.define(F.count({
    num: 12, cat: 'count', kind: 'soroban', rods: 3, from: 0, to: 50, step: 5,
    title: { ar: 'عدّ بالخمسات لحد 50', en: 'Count by fives to 50' },
    sub: { ar: 'كل خطوة خمسة: خرزة السماء تنزل، ولما السماء تكون نازلة بالفعل بنحمّل عشرة.',
           en: 'Every step is five: the heaven bead comes down, and when it is already down we carry a ten.' },
    brief: { ar: 'من 0 لـ 50 بخمسات: 0، 5، 10، 15… لاحظ إن ' + LAB.fx('15 + 5') + ' هي أول خطوة محتاجة صديق العشرة (السماء نازلة والآحاد 5).',
             en: 'From 0 to 50 in fives: 0, 5, 10, 15… Notice that 15 + 5 is the first step that needs the ten friend (heaven down, units at 5).' },
    fact: { ar: 'الخمسات هي أساس السوروبان: كل رقم كبير بيتفكّك لخمسة والباقي، وكل حمل بيعدّي عشرة.',
            en: 'Fives are the backbone of the soroban: every large digit is five plus a remainder, and every carry moves a ten.' },
    src: S.patterns,
    milestones: {
      10: { ar: 'عشرة: العشرات بقت 1 والآحاد صفر.', en: 'Ten: tens at 1, units at 0.' },
      50: { ar: 'خمسين: خمسة على عمود العشرات.', en: 'Fifty: five on the tens rod.' }
    }
  }));

  // 13 — بالعشرات لـ 100
  LAB.define(F.count({
    num: 13, cat: 'count', kind: 'soroban', rods: 3, from: 0, to: 100, step: 10,
    title: { ar: 'عدّ بالعشرات لحد 100', en: 'Count by tens to 100' },
    sub: { ar: 'كل خطوة بتزوّد خرزة على عمود العشرات. الآحاد مش بتتحرك خالص.',
           en: 'Each step adds one bead on the tens rod. The units rod never moves.' },
    brief: { ar: 'من 0 لـ 100 بعشرات. آخر خطوة ' + LAB.fx('(90 + 10)') + ' هي الحمل: العشرات بتفضّى والمئات بتاخد 1.',
             en: 'From 0 to 100 in tens. The last step (90 + 10) is the carry: tens clear and hundreds take 1.' },
    fact: { ar: 'المعداد بيعمل الضرب في 10 بحركة واحدة: نفس الرقم على العمود اللي على الشمال.',
            en: 'The abacus multiplies by ten in one move: the same digit on the rod to the left.' },
    src: S.soroban,
    milestones: { 100: { ar: 'مية: المئات بقت 1، والعشرات والآحاد صفر.', en: 'One hundred: hundreds at 1, tens and units at 0.' } }
  }));

  // 14 — بالاتنين لـ 20
  LAB.define(F.count({
    num: 14, cat: 'count', kind: 'soroban', rods: 3, from: 0, to: 20, step: 2,
    title: { ar: 'عدّ بالاتنين لحد 20', en: 'Count by twos to 20' },
    sub: { ar: 'خطوة 2 معناها خرزتين أرض كل مرة، إلا لما تحتاج خرزة السماء أو حمل.',
           en: 'A step of 2 is two earth beads, except when you need the heaven bead or a carry.' },
    brief: { ar: 'من 0 لـ 20 باتنين. عند ' + LAB.fx('3 + 2') + ' هتستخدم خرزة السماء (5)، وعند ' + LAB.fx('8 + 2') + ' هتعمل حمل.',
             en: 'From 0 to 20 by twos. At 3 + 2 you use the heaven bead; at 8 + 2 you carry.' },
    fact: { ar: 'العدّ بخطوة مش لازم يكون بواحد: أي خطوة ثابتة شغالة بنفس القواعد، والفرق في عدد الخرزات اللي بتحرّكها.',
            en: 'Counting in steps is not limited to one: any fixed step uses the same rules, only the number of beads you move changes.' },
    src: S.beads
  }));

  // 15 — من 90 لـ 99
  LAB.define(F.count({
    num: 15, cat: 'count', kind: 'soroban', rods: 3, from: 90, to: 99, step: 1,
    title: { ar: 'من 90 لـ 99', en: 'From 90 to 99' },
    sub: { ar: 'التسعة الكبيرة: العشرات واقفة على 9، وكل اللي بيتحرك هو الآحاد.',
           en: 'The big nine: tens stay at 9 and only the units rod moves.' },
    brief: { ar: 'من 90 لـ 99 بواحد. لاحظ إن 99 هي أقصى اللي المعداد يقدر يقوله في عمودين: 9 و 9.',
             en: 'From 90 to 99 by one. Notice that 99 is the most two rods can say: 9 and 9.' },
    fact: { ar: 'كل عمود سقفه 9. لما توصل ' + LAB.fx('9 + 1') + ' مش هتلاقي مكان على العمود، فبتنقل للعمود اللي على الشمال — وده الحمل.',
            en: 'Every rod tops out at 9. At 9 + 1 there is no room on the rod, so the value moves left — that is the carry.' },
    src: S.beads,
    ok: { ar: '99 كاملة. الخطوة الجاية ' + LAB.fx('(99 + 1)') + ' هي اللي في المحطة اللي بعدها.', en: 'All the way to 99. The next step, 99 + 1, is the next station.' }
  }));

  // 16 — الحمل: 99 + 1 = 100
  LAB.define(F.count({
    num: 16, cat: 'count', kind: 'soroban', rods: 4, from: 99, to: 100, step: 1,
    title: { ar: 'الحمل: من 99 لـ 100', en: 'The carry: 99 to 100' },
    sub: { ar: 'خطوة واحدة بس، لكنها أصعب خطوة في العدّ: عمودين ممتلئين لازم يفضّوا في نفس الحركة.',
           en: 'One step only, but the hardest in counting: two full rods must clear in the same move.' },
    brief: { ar: 'المعداد على 99. زوّد واحد. لو حاولت ترفع خرزة أرض مش هتلاقي مكان — استخدم زر «إيه الحركة الجاية؟» لو احتجت.',
             en: 'The abacus reads 99. Add one. There is no earth bead left to push — use "What is the next move?" if you need it.' },
    fact: { ar: 'الحمل بيسلسل: الآحاد بتفضّى، والعشرات بتفضّى، والمئات بتاخد 1. عشان كده ' + LAB.fx('999 + 1 = 1000') + ' بيمسك أربع أعمدة مرة واحدة.',
            en: 'The carry cascades: units clear, tens clear, hundreds take 1. That is why 999 + 1 = 1000 touches four rods at once.' },
    src: S.patterns,
    milestones: { 100: { ar: 'مية: 1 على المئات، والباقي أصفار.', en: 'One hundred: 1 on hundreds, zeros elsewhere.' } },
    ok: { ar: 'الحمل اشتغل. ده نفس اللي بيحصل في ' + LAB.fx('999 + 1') + '.', en: 'The carry worked. The same thing happens at 999 + 1.' }
  }));

  // 17 — من 995 لـ 999
  LAB.define(F.count({
    num: 17, cat: 'count', kind: 'soroban', rods: 4, from: 995, to: 999, step: 1,
    title: { ar: 'من 995 لـ 999', en: 'From 995 to 999' },
    sub: { ar: 'أربع أعمدة، ثلاثة منهم واقفين على 9. بس الآحاد بتتحرك.',
           en: 'Four rods, three of them sitting at 9. Only units move.' },
    brief: { ar: 'من 995 لـ 999 بواحد، وبعدها هتلاقي نفسك جاهز لـ 1000 في المحطة اللي بعدها.',
             en: 'From 995 to 999 by one, then you are set up for 1000 in the next station.' },
    fact: { ar: 'قبل أي حمل، المعداد بيبان «مليان»: كل عمود على 9. ده اللي بيخلي الحمل بعد كده واضح.',
            en: 'Before a carry the abacus looks full: every rod at 9. That is what makes the carry visible.' },
    src: S.beads
  }));

  // 18 — الحمل: 999 + 1 = 1000
  LAB.define(F.count({
    num: 18, cat: 'count', kind: 'soroban', rods: 4, from: 999, to: 1000, step: 1,
    title: { ar: 'الحمل: من 999 لـ 1000', en: 'The carry: 999 to 1000' },
    sub: { ar: 'أربع أعمدة بتتحرك في خطوة واحدة: ' + LAB.fx('999 + 1 = 1000') + '.',
           en: 'Four rods move in a single step: 999 + 1 = 1000.' },
    brief: { ar: 'زوّد واحد على 999. الخطوة بتفكّك لسلسلة: ' + LAB.fx('9 + 1') + ' على الآحاد، اللي بيحمّل على العشرات، اللي بيحمّل على المئات، اللي بياخد الآلاف.',
             en: 'Add one to 999. The step unfolds as a chain: 9 + 1 on units carries to tens, which carries to hundreds, which takes the thousands.' },
    fact: { ar: 'ده أوضح مثال على إن المعداد مش بيحفظ رقم، هو بيحفظ حالة. 1000 هي أربع أعمدة حالتهم اتغيّرت في نفس اللحظة.',
            en: 'This is the clearest picture of an abacus: it does not store a number, it stores a state. 1000 is four rods changing state at once.' },
    src: S.patterns,
    milestones: { 1000: { ar: 'ألف: 1 على الآلاف وكل الباقي أصفار.', en: 'One thousand: 1 on thousands, everything else zero.' } }
  }));

  // 19 — العدّ بالعكس: من 10 لـ 0
  LAB.define(F.count({
    num: 19, cat: 'count', kind: 'soroban', rods: 3, from: 10, to: 0, step: -1,
    title: { ar: 'العدّ بالعكس: من 10 لـ 0', en: 'Count down: 10 to 0' },
    sub: { ar: 'الطرح هو العدّ بالعكس. عند 10 → 9 مش هتلاقي خرزة تنزّلها من الآحاد، فبتستلف من العشرات.',
           en: 'Subtraction is counting backwards. At 10 → 9 there is no units bead to remove, so you borrow from the tens.' },
    brief: { ar: 'انزل من 10 لـ 0 بواحد. أول خطوة هي الاستلاف: ' + LAB.fx('10 − 1 = 9') + ' بتحتاج تخلي الآحاد 9 والعشرات 0.',
             en: 'Go down from 10 to 0 by one. The first step is the borrow: 10 − 1 = 9 needs units at 9 and tens at 0.' },
    fact: { ar: 'الاستلاف هو الحمل معكوس: بدل ما نضيف 1 على الشمال، بنشيل 1 من الشمال ونزوّد المتمّم على اليمين.',
            en: 'A borrow is a carry reversed: instead of adding 1 on the left, you take 1 from the left and add the complement on the right.' },
    src: S.patterns,
    milestones: { 9: { ar: 'الاستلاف: العشرات رجعت 0، والآحاد بقت 9.', en: 'The borrow: tens back to 0, units at 9.' } }
  }));

  // 20 — العدّ بالعكس: من 100 لـ 95
  LAB.define(F.count({
    num: 20, cat: 'count', kind: 'soroban', rods: 4, from: 100, to: 95, step: -1,
    title: { ar: 'العدّ بالعكس: من 100 لـ 95', en: 'Count down: 100 to 95' },
    sub: { ar: 'استلاف عبر المئات: ' + LAB.fx('100 − 1 = 99') + '، وبعدها العدّ بيكمّل على الآحاد.',
           en: 'A borrow across the hundreds: 100 − 1 = 99, then the count continues on the units.' },
    brief: { ar: 'انزل من 100 لـ 95. لاحظ إن ' + LAB.fx('100 − 1 = 99') + ' (عمودين بقوا 9)، وبعدها كل خطوة بتنزّل خرزة واحدة.',
             en: 'Go down from 100 to 95. Notice 100 − 1 = 99 (two rods become 9), and after that each step drops one bead.' },
    fact: { ar: 'أي استلاف بيمشي بنفس الترتيب: نضيف متمّم العشرة على العمود، وبعدين نشيل 1 من العمود اللي على الشمال.',
            en: 'Every borrow follows the same order: add the ten complement on the rod, then take 1 from the rod to the left.' },
    src: S.patterns
  }));
})();
