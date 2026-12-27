// ==========================================================================
// المحطات 1–10: قراءة المعداد والقيمة المكانية.
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC;
  var rnd = LAB.rnd;

  // 1 — أول خرزة: الواحد والخمسة
  LAB.define(F.set({
    num: 1, cat: 'read', kind: 'soroban', rods: 3,
    title: { ar: 'أول خرزة: الواحد والخمسة', en: 'First bead: one and five' },
    sub: { ar: 'المعداد مش عدّاد: خرزة واحدة فوق العارضة بتساوي خمسة. جرّب بنفسك.',
           en: 'An abacus is not a tally: one bead above the beam is worth five. Try it yourself.' },
    brief: { ar: 'المعداد اللي على الشمال فيه عمود آحاد على أقصى اليمين. حرّك خرزة واحدة من الأرض لفوق، وبعدين شيلها ونزّل خرزة السماء. لما الرقم يبقى صح المحطة بتقول لك.',
             en: 'The rightmost rod is the units. Push one earth bead up, then clear it and bring the heaven bead down. The station confirms the moment the number is right.' },
    fact: { ar: LAB.fx('7 = 5 + 2') + ' — خرزة السماء وخرزتين من الأرض. تلات خرزات بتمثل سبعة، مش سبع خرزات.',
            en: 'Seven on an abacus is one heaven bead plus two earth beads: three beads, not seven.' },
    src: S.beads,
    targets: [
      { value: 1, task: { ar: 'اعمل <span class="big">1</span> على المعداد', en: 'Make <span class="big">1</span> on the abacus' },
        ok: { ar: 'الواحد هو خرزة أرض واحدة لازقة في العارضة.', en: 'One is a single earth bead touching the beam.' } },
      { value: 5, task: { ar: 'دلوقتي اعمل <span class="big">5</span>', en: 'Now make <span class="big">5</span>' },
        ok: { ar: 'الخمسة هي خرزة السماء لوحدها. خرزة واحدة فوق العارضة بتساوي 5، وعشان كده مش محتاج خمس خرزات.',
              en: 'Five is the heaven bead alone: one bead above the beam equals 5, so you never need five beads.' } },
      { value: 7, task: { ar: 'واعمل <span class="big">7</span>', en: 'And make <span class="big">7</span>' },
        ok: { ar: LAB.fx('7 = 5 + 2') + ': خرزة السماء وخرزتين من الأرض. تلات حركات وخلاص.',
              en: '7 = 5 + 2: the heaven bead and two earth beads. Three beads and you are done.' } }
    ],
    hint: { ar: 'فاكر: خرزة السماء بتساوي 5، وكل خرزة أرض بتساوي 1.', en: 'Remember: heaven bead = 5, each earth bead = 1.' }
  }));

  // 2 — اقرأ رقم من خانة واحدة
  LAB.define(F.read({
    num: 2, cat: 'read', kind: 'soroban', rods: 2,
    title: { ar: 'اقرأ الخرزات: خانة واحدة', en: 'Read the beads: one place' },
    sub: { ar: 'الرقم كله على عمود الآحاد. عدّ اللي لازق في العارضة.',
           en: 'The whole number sits on the units rod. Count what touches the beam.' },
    brief: { ar: 'اقرأ قيمة عمود الآحاد واكتبها بلوحة الأرقام. لو غلطت، المحطة هتقول لك الخانة اللي اختلفت والخرزات اللي عليها.',
             en: 'Read the units rod and type it on the keypad. If you are wrong, the station names the place that differs and the beads it holds.' },
    fact: { ar: 'أي عمود على المعداد بيحمل رقم واحد من 0 لـ 9 بس. الرقم 10 مش موجود على عمود واحد: بيتحوّل لعمودين.',
            en: 'A rod only ever holds a single digit, 0 to 9. Ten is not a rod state: it becomes two rods.' },
    src: S.beads,
    value: function () { return rnd(0, 9); }
  }));

  // 3 — اضبط رقم من 5 لـ 9
  LAB.define(F.set({
    num: 3, cat: 'read', kind: 'soroban', rods: 2,
    title: { ar: 'اضبط رقم من 5 لـ 9', en: 'Set a number from 5 to 9' },
    sub: { ar: 'كل الأرقام دي محتاجة خرزة السماء. من غيرها مش هتقدر تعمل 5 ولا 9.',
           en: 'Every number here needs the heaven bead. Without it you cannot make 5, let alone 9.' },
    brief: { ar: 'المحطة بتختار رقم من 5 لـ 9 وانت تضبطه. لاحظ إن أول حركة دايمًا هي خرزة السماء، وبعدها خرزات الأرض.',
             en: 'The station picks a number from 5 to 9 and you set it. Notice the first move is always the heaven bead, then the earth beads.' },
    fact: { ar: 'الأرقام من ' + LAB.fx('5–9') + ' كلها ' + LAB.fx('5 + (0..4)') + '، فخرزة السماء هي بداية كل رقم كبير على العمود.',
            en: 'The digits 5–9 are all 5 + (0..4), so the heaven bead starts every large digit on a rod.' },
    src: S.beads,
    target: function () { return rnd(5, 9); },
    hint: { ar: 'ابدأ بخرزة السماء (5) وزوّد خرزات الأرض للباقي.', en: 'Start with the heaven bead (5), then add earth beads for the rest.' }
  }));

  // 4 — القيمة المكانية: العمود ده بيمثل إيه؟
  LAB.define(F.choose({
    num: 4, cat: 'read', kind: 'soroban', rods: 4, value: 3407,
    title: { ar: 'القيمة المكانية: العمود ده إيه؟', en: 'Place value: which place is this rod?' },
    sub: { ar: 'نفس الخرزات، لكن معناها بيتغير حسب العمود اللي هي عليه.',
           en: 'The same beads mean different things depending on which rod they sit on.' },
    brief: { ar: 'العمود المميز بلون مختلف هو اللي بيسأل عليه. باقي الأعمدة بتساعدك تحدد مكانه.',
             en: 'The highlighted rod is the question. The other rods help you place it.' },
    fact: { ar: 'المعداد من اليمين للشمال: آحاد، عشرات، مئات، آلاف. الخرزة الواحدة على عمود المئات بتساوي مية.',
            en: 'From right to left: units, tens, hundreds, thousands. One bead on the hundreds rod is 100.' },
    src: S.soroban,
    question: { ar: 'العمود المميز ده بيمثل أي مرتبة؟', en: 'Which place does the highlighted rod represent?' },
    after: function (api, ab) { ab.highlight(2); },
    options: [
      { label: { ar: 'الآحاد', en: 'Units' }, why: { ar: 'الآحاد على أقصى اليمين. العمود المميز بعيد عنها عمودين.',
                                                     en: 'Units is the rightmost rod. This one is two rods away.' } },
      { label: { ar: 'العشرات', en: 'Tens' }, why: { ar: 'العشرات هو العمود اللي قبل الأخير. المميز قبله واحد كمان.',
                                                     en: 'Tens is the second rod from the right. This is one further left.' } },
      { label: { ar: 'المئات', en: 'Hundreds' }, correct: true,
        why: { ar: 'العمود التالت من اليمين هو المئات، وقيمته 4 يعني 400 من الـ 3,407.',
               en: 'Third from the right is hundreds, and its 4 means 400 of the 3,407.' } },
      { label: { ar: 'الآلاف', en: 'Thousands' }, why: { ar: 'الآلاف هو العمود الرابع (أقصى الشمال هنا)، وقيمته 3.',
                                                         en: 'Thousands is the fourth rod, the leftmost here, holding 3.' } }
    ]
  }));

  // 5 — اقرأ عدد من خانتين
  LAB.define(F.read({
    num: 5, cat: 'read', kind: 'soroban', rods: 2,
    title: { ar: 'عدد من خانتين', en: 'A two-digit number' },
    sub: { ar: 'عمودين: عشرات على الشمال، آحاد على اليمين. اقرأ الاتنين مع بعض.',
           en: 'Two rods: tens on the left, units on the right. Read them together.' },
    brief: { ar: 'اقرأ العدد كامل واكتبه. لو غلطت المحطة هتقول لك أنهي خانة اللي اختلفت.',
             en: 'Read the whole number and type it. A wrong answer tells you which place differed.' },
    fact: { ar: 'قراءة المعداد أسرع من الجمع: مش بتحسب، بتشوف. عينك بتقرأ الخرزات زي الحروف.',
            en: 'Reading an abacus is faster than adding: you are not calculating, you are seeing. The eye reads beads like letters.' },
    src: S.beads,
    value: function () { return rnd(10, 99); }
  }));

  // 6 — الصفر الفاضي
  LAB.define(F.read({
    num: 6, cat: 'read', kind: 'soroban', rods: 4,
    title: { ar: 'الصفر اللي في النص', en: 'The zero in the middle' },
    sub: { ar: 'عمود فاضي معناه صفر، ومكانه بيفرق: 3,050 مش 350.',
           en: 'An empty rod is a zero, and its place matters: 3,050 is not 350.' },
    brief: { ar: 'اقرأ الرقم بالصفر اللي في نصه. لو نسيت الصفر هتلاقي المحطة وضّحت الفرق.',
             en: 'Read the number with its middle zero. Forget the zero and the station shows the difference.' },
    fact: { ar: 'الصفر على المعداد مش خرزة: هو عمود مفضّي. عشان كده المعداد بيعرف يكتب 1,001 من غير ما يشيل حاجة.',
            en: 'Zero is not a bead on an abacus: it is an empty rod. That is how 1,001 is written without placing anything.' },
    src: S.soroban,
    value: function () { return LAB.pickOne([3050, 4006, 2070, 5002, 1090, 6004, 8020]); }
  }));

  // 7 — أربع خانات
  LAB.define(F.read({
    num: 7, cat: 'read', kind: 'soroban', rods: 4,
    title: { ar: 'أربع خانات', en: 'Four digits' },
    sub: { ar: 'آلاف، مئات، عشرات، آحاد. نفس الحركة على كل عمود، والقيمة بتتضاعف ' + LAB.fx('×10') + ' كل ما تروح شمال.',
           en: 'Thousands, hundreds, tens, units. Same beads on each rod, ten times the value each step left.' },
    brief: { ar: 'اقرأ العدد الرباعي. جرّب تقرأه عمود عمود من الشمال لليمين قبل ما تكتب.',
             en: 'Read the four-digit number. Try reading it rod by rod from the left before you type.' },
    fact: { ar: 'المعداد بيمثل أي عدد مهما كبر بنفس الخرزات: الفرق في عدد الأعمدة بس.',
            en: 'An abacus represents any size of number with the same beads; only the number of rods changes.' },
    src: S.soroban,
    value: function () { return rnd(1000, 9999); }
  }));

  // 8 — سبع خانات: المليون
  LAB.define(F.read({
    num: 8, cat: 'read', kind: 'soroban', rods: 7,
    title: { ar: 'سبع خانات: لحد المليون', en: 'Seven rods: up to a million' },
    sub: { ar: 'سوروبان 13 قضيب بيوصل لـ 10 تريليون. هنا سبعة بس، وبرضه مليون.',
           en: 'A 13-rod soroban reaches ten trillion. Here seven rods already hold a million.' },
    brief: { ar: 'اقرأ العدد السباعي. غلطة في خانة واحدة بتغيّر الرقم كله، والمحطة هتقول لك أنهي خانة.',
             en: 'Read the seven-digit number. One wrong place changes everything, and the station tells you which place it was.' },
    fact: { ar: 'العمود السابع من اليمين هو الملايين. تخيّل إن كل عمود بيضاعف اللي على يمينه عشر مرات.',
            en: 'The seventh rod from the right is millions: each rod multiplies the one to its right by ten.' },
    src: S.soroban,
    value: function () { return rnd(1000000, 9999999); }
  }));

  // 9 — نفس الرقم على سوروبان وسوانبان
  LAB.define(F.read({
    num: 9, cat: 'read', kind: 'soroban', rods: 4,
    title: { ar: 'سوروبان فوق، سوانبان تحت', en: 'Soroban above, suanpan below' },
    sub: { ar: 'الياباني 1+4 والصيني 2+5. نفس الرقم على الاتنين، لكن عدد الخرزات مختلف.',
           en: 'Japanese 1+4 and Chinese 2+5. Same number on both, different bead counts.' },
    brief: { ar: 'الرقم اللي فوق هو نفسه اللي تحت. اقرأه من أي واحد فيهم واكتبه.',
             en: 'The top and bottom abaci show the same number. Read either and type it.' },
    fact: { ar: 'السوانبان عنده خرزة سماء زيادة (بتحمل 10) وخرزة أرض زيادة. الأرقام العادية مش محتاجة الزيادة دي؛ الصينيين استخدموها للنظام الستة عشري وللضرب.',
            en: 'The suanpan has an extra heaven bead (worth 10) and an extra earth bead. Plain decimals never need them; the Chinese used them for hexadecimal and for multiplication.' },
    src: S.suanpan,
    value: function () { return rnd(1000, 9999); },
    after: function (api, ab, val) {
      var d = document.createElement('div');
      d.style.marginTop = '8px';
      api.stageHost.appendChild(d);
      var ab2 = window.AB.make(d, { kind: 'suanpan', rods: 4, enabled: false });
      ab2.setValue(val);
      api.cleanup(function () { ab2.destroy(); });
    }
  }));

  // 10 — ×10: نفس الرقم على عمود تاني
  LAB.define(F.set({
    num: 10, cat: 'read', kind: 'soroban', rods: 4, initValue: 3,
    title: { ar: LAB.fx('×10') + ' بحركة واحدة', en: '×10 in one move' },
    sub: { ar: 'نفس الخرزة على العمود اللي بعده بقت عشرة أضعاف. ده سر المعداد كله.',
           en: 'The same bead one rod to the left is worth ten times more. That is the whole secret.' },
    brief: { ar: 'المعداد دلوقتي بيقرا 3 على الآحاد. انقل الرقم للعشرات: شيل الـ3 من الآحاد وحطها على العشرات، عشان المعداد يقرا 30.',
             en: 'The abacus reads 3 on the units. Move it to the tens: clear the 3 and set it on the tens rod so the abacus reads 30.' },
    fact: { ar: 'الضرب في 10 هو تحريك كل الخرزات عمود واحد للشمال. مفيش حساب، فيه نقل.',
            en: 'Multiplying by ten is sliding every bead one rod left. No arithmetic, just a shift.' },
    src: S.soroban,
    target: 30,
    hint: { ar: 'الآحاد لازم يفضل فاضي، والعشرات تبقى 3.', en: 'Units must end up empty and tens must hold 3.' }
  }));
})();
