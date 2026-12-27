// ==========================================================================
// المحطات 21–30: القاعدة 1 — الجمع والطرح المباشر.
// كل الأزواج هنا خطة حلّها «مباشر» بالكامل (مفيش صديق خمسة ولا عشرة)،
// وده متحقق في test/math.test.mjs وفي اختيار الأزواج نفسه.
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC, fx = LAB.fx;

  // 21 — أول جمع: خرزة + خرزة
  LAB.define(F.coach({
    num: 21, cat: 'direct', kind: 'soroban', rods: 3, a: 2, b: 2, op: 'add',
    title: { ar: 'أول جمع مباشر', en: 'Your first direct addition' },
    sub: { ar: 'لو فيه مكان على الأرض، حرّك على طول. دي القاعدة 1، وهي أسهل قاعدة على المعداد.',
           en: 'If the earth beads have room, just push. That is rule 1, the easiest rule on the abacus.' },
    brief: { ar: 'المعداد على 2. زوّد 2. المحطة بتعرض الخطوات على اليمين، وكل خطوة بتتحقق لما تعملها.',
             en: 'The abacus shows 2. Add 2. The steps are listed on the right and each one is checked as you do it.' },
    fact: { ar: 'القاعدة 1 بتشتغل طول ما فيه مكان على نفس العمود. أول ما المكان يخلص، بننتقل للقاعدة 2 (صديق الخمسة).',
            en: 'Rule 1 works as long as the rod has room. The moment it does not, rule 2 (the five friend) takes over.' },
    src: S.beads
  }));

  // 22 — جمع مباشر لحد 4
  LAB.define(F.coach({
    num: 22, cat: 'direct', kind: 'soroban', rods: 3, a: 3, b: 1, op: 'add',
    title: { ar: 'جمع مباشر لحد 4', en: 'Direct addition up to 4' },
    sub: { ar: 'أربع خرزات أرض على العمود، وكل واحدة تساوي 1. لحد هنا كله مباشر.',
           en: 'Four earth beads per rod, each worth one. Up to here everything is direct.' },
    brief: { ar: 'من 3 زوّد 1. خطوة واحدة وخلاص — بس لاحظ إن العمود بقى مليان (4).',
             en: 'From 3 add 1. One move — but notice the rod is now full at 4.' },
    fact: { ar: 'العمود المليان (4 أرض) هو حد القاعدة 1. أي زيادة بعد كده بتحتاج خرزة السماء.',
            en: 'A full rod (four earth beads) is the limit of rule 1. Anything more needs the heaven bead.' },
    src: S.beads
  }));

  // 23 — +5 مباشر
  LAB.define(F.coach({
    num: 23, cat: 'direct', kind: 'soroban', rods: 3, a: 2, b: 5, op: 'add',
    title: { ar: 'زوّد 5 مباشر', en: 'Add 5 directly' },
    sub: { ar: 'خمسة واحدة بس: خرزة السماء تنزل. مفيش خمس خرزات، فيه خرزة واحدة.',
           en: 'Five is a single bead: the heaven bead comes down. Not five beads, one.' },
    brief: { ar: 'المعداد على 2. زوّد 5. شوف إزاي خرزة واحدة بس عملت الفرق.',
             en: 'The abacus shows 2. Add 5. Watch one bead do the whole job.' },
    fact: { ar: 'أي رقم من 5 لـ 9 بيبدأ بخرزة السماء. عشان كده الأرقام الكبيرة مش تقيلة على المعداد.',
            en: 'Every digit from 5 to 9 starts with the heaven bead. That is why big digits are not heavy on an abacus.' },
    src: S.beads
  }));

  // 24 — +6..9 مباشر
  LAB.define(F.coach({
    num: 24, cat: 'direct', kind: 'soroban', rods: 3, a: 1, b: 7, op: 'add',
    title: { ar: 'زوّد 7 مباشر', en: 'Add 7 directly' },
    sub: { ar: '7 = 5 + 2: خرزة السماء وخرزتين أرض. حركتين على نفس العمود.',
           en: '7 is 5 + 2: the heaven bead and two earth beads. Two moves on one rod.' },
    brief: { ar: 'من 1 زوّد 7. المحطة هتطلب منك الحركتين بالترتيب — وتقدر تعملهم بأي ترتيب تحبه.',
             en: 'From 1 add 7. The station asks for both moves — you may do them in either order.' },
    fact: { ar: 'كل رقم من 6 لـ 9 بيتفكّك لخمسة + الباقي. التفكيك ده هو اللي بيخلي المعداد بيحسب بخرزات قليلة.',
            en: 'Every digit 6–9 splits into five plus a remainder. That split is what lets an abacus work with so few beads.' },
    src: S.beads
  }));

  // 25 — خانتين مباشر
  LAB.define(F.coach({
    num: 25, cat: 'direct', kind: 'soroban', rods: 4, a: 21, b: 55, op: 'add',
    title: { ar: 'جمع مباشر بخانتين', en: 'Direct addition, two digits' },
    sub: { ar: 'كل عمود بيتحسب لوحده: الآحاد مع الآحاد، والعشرات مع العشرات.',
           en: 'Each rod is its own sum: units with units, tens with tens.' },
    brief: { ar: '21 + 55. خطوتين: واحدة على الآحاد وواحدة على العشرات. المحطة بتتابعهم بالترتيب.',
             en: '21 + 55. Two steps: one on the units rod, one on the tens. The station follows them in order.' },
    fact: { ar: 'مفيش «حمل» في الجمع المباشر: كل عمود مستقل، وده اللي بيخلي المعداد سريع.',
            en: 'There is no carry in direct addition: each rod stands alone, and that is what makes an abacus fast.' },
    src: S.beads
  }));

  // 26 — ثلاث خانات مباشر
  LAB.define(F.coach({
    num: 26, cat: 'direct', kind: 'soroban', rods: 5, a: 131, b: 312, op: 'add',
    title: { ar: 'جمع مباشر بثلاث خانات', en: 'Direct addition, three digits' },
    sub: { ar: 'نفس الحركة بتتكرر على كل عمود، والقيمة بس هي اللي بتكبر.',
           en: 'The same move repeats on every rod; only the value grows.' },
    brief: { ar: '131 + 312. تلات خطوات، واحدة لكل عمود. لو حبيت، استخدم زر «ورّيني» في أي خطوة.',
             en: '131 + 312. Three steps, one per rod. Use "Show me" on any step if you want to see it.' },
    fact: { ar: 'طول ما مفيش حمل، عدد الحركات بعدد الأرقام غير الصفرية. 443 كله مباشر.',
            en: 'As long as there is no carry, the number of moves equals the number of nonzero digits. 357 is all direct.' },
    src: S.beads
  }));

  // 27 — طرح مباشر
  LAB.define(F.coach({
    num: 27, cat: 'direct', kind: 'soroban', rods: 3, a: 9, b: 4, op: 'sub',
    title: { ar: 'طرح مباشر', en: 'Direct subtraction' },
    sub: { ar: 'الطرح المباشر: شيل الخرزات اللي عندك. 9 − 4 = 5، وأربع خرزات أرض نزلت.',
           en: 'Direct subtraction: remove beads you have. 9 − 4 = 5, four earth beads come off.' },
    brief: { ar: 'من 9 اطرح 4. كل اللي محتاجه موجود على العمود، فالقاعدة 1 كافية.',
             en: 'From 9 subtract 4. Everything you need is on the rod, so rule 1 is enough.' },
    fact: { ar: 'الطرح المباشر هو الجمع المباشر بالعكس: نفس الخرزات، اتجاه معاكس.',
            en: 'Direct subtraction is direct addition backwards: same beads, opposite direction.' },
    src: S.beads
  }));

  // 28 — طرح 5
  LAB.define(F.coach({
    num: 28, cat: 'direct', kind: 'soroban', rods: 3, a: 8, b: 5, op: 'sub',
    title: { ar: 'اطرح 5 مباشر', en: 'Subtract 5 directly' },
    sub: { ar: 'خمسة = خرزة السماء. طرحها = رفعها لفوق. حركة واحدة.',
           en: 'Five is the heaven bead. Subtracting it is lifting it. One move.' },
    brief: { ar: 'من 8 اطرح 5. لاحظ إن الآحاد فضلت 3 لأن خرزات الأرض التلاتة مش اتلمست.',
             en: 'From 8 subtract 5. The units stay at 3 because the three earth beads were never touched.' },
    fact: { ar: 'خرزة السماء بتتحرك لوحدها في الجمع والطرح لما الرقم يعدّي 5 أو ينزل تحته.',
            en: 'The heaven bead moves alone when a digit crosses 5 in either direction.' },
    src: S.beads
  }));

  // 29 — طرح خانتين
  LAB.define(F.coach({
    num: 29, cat: 'direct', kind: 'soroban', rods: 4, a: 87, b: 15, op: 'sub',
    title: { ar: 'طرح مباشر بخانتين', en: 'Direct subtraction, two digits' },
    sub: { ar: '87 − 15: كل عمود بيطرح لوحده، والنتيجة 72.',
           en: '87 − 15: each rod subtracts on its own, and the result is 72.' },
    brief: { ar: 'ابدأ من 87. اطرح 5 من الآحاد و1 من العشرات (أو العكس). المحطة بتقبل الترتيبين.',
             en: 'Start at 87. Subtract 5 on units and 1 on tens (or the other way). Both orders are accepted.' },
    fact: { ar: 'الترتيب بين الأعمدة مش مهم في القاعدة 1، لكن في القاعدة 3 (صديق العشرة) الترتيب بيفرق.',
            en: 'Order between rods does not matter under rule 1, but under rule 3 (ten friend) it does.' },
    src: S.beads
  }));

  // 30 — طرح ثلاث خانات
  LAB.define(F.coach({
    num: 30, cat: 'direct', kind: 'soroban', rods: 5, a: 897, b: 546, op: 'sub',
    title: { ar: 'طرح مباشر بثلاث خانات', en: 'Direct subtraction, three digits' },
    sub: { ar: '897 − 546 = 351. تلات خطوات، كلها مباشرة.',
           en: '897 − 546 = 351. Three steps, all direct.' },
    brief: { ar: 'ابدأ من 897. اطرح 6 من الآحاد و4 من العشرات و5 من المئات.',
             en: 'Start at 897. Subtract 6 on units, 4 on tens and 5 on hundreds.' },
    fact: { ar: 'الطرح المباشر بيمشي عمود عمود، والنتيجة بتتجمّع على نفس المعداد من غير أي نقل بين الأعمدة.',
            en: 'Notice 599 − 73 = 526: untouched rods stay as they are, which is what makes the abacus quick.' },
    src: S.beads
  }));
})();
