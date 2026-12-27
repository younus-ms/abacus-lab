// ==========================================================================
// المحطات 47–53: الضرب بالضرب الجزئي — كل رقم في المضروب بيتضرب لوحده،
// والناتج بيتضاف على المعداد في مكانه (بإزاحة عشرة لكل خانة).
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC;
  function why(ar, en) { return { ar: ar, en: en }; }

  LAB.define(F.seq({
    num: 47, cat: 'muldiv', kind: 'soroban', rods: 5, start: 0, total: 12, expr: '3 × 4',
    title: { ar: 'أول ضرب: 3 × 4', en: 'First multiplication: 3 × 4' },
    sub: { ar: 'الضرب على المعداد جمع متكرر منظّم: اضرب رقم واحد، حط الناتج، وبعدها زوّد.',
           en: 'Multiplication on an abacus is organised repeated addition: multiply one digit, place the product, then add the rest.' },
    brief: { ar: 'المعداد فاضي. 3 × 4 = 12، فبنحط 12 على المعداد. خطوتين: واحد على الآحاد وواحد على العشرات.',
             en: 'The abacus is empty. 3 × 4 = 12, so we place 12. Two steps: one on units, one on tens.' },
    fact: { ar: 'الضرب مش عملية جديدة على المعداد: هو جمع، بس بنحسب الناتج في دماغك وتحطه مرة واحدة.',
            en: 'Multiplication is not a new operation on an abacus: it is addition, with the product worked out first and placed once.' },
    src: S.beads,
    terms: [{ value: 12, op: 'add', why: why('3 × 4 = 12، ضع 12', '3 × 4 = 12, place 12') }]
  }));

  LAB.define(F.seq({
    num: 48, cat: 'muldiv', kind: 'soroban', rods: 5, start: 0, total: 42, expr: '6 × 7',
    title: { ar: '6 × 7', en: '6 × 7' },
    sub: { ar: '6 × 7 = 42. الناتج بيتحط مرة واحدة: 4 عشرات و2 آحاد.',
           en: '6 × 7 = 42. The product goes down in one go: four tens and two units.' },
    brief: { ar: 'من صفر، اضرب 6 × 7 وحط 42. لاحظ إن الأربعة على العشرات والاتنين على الآحاد.',
             en: 'From zero, work out 6 × 7 and place 42. The four goes on tens, the two on units.' },
    fact: { ar: 'جدول الضرب لحد 9 × 9 كفاية لكل ضرب كبير: أي رقمين بيتضربوا رقم رقم.',
            en: 'The table up to 9 × 9 is enough for any multiplication: you multiply digit by digit.' },
    src: S.beads,
    terms: [{ value: 42, op: 'add', why: why('6 × 7 = 42، ضع 42', '6 × 7 = 42, place 42') }]
  }));

  LAB.define(F.seq({
    num: 49, cat: 'muldiv', kind: 'soroban', rods: 5, start: 0, total: 36, expr: '12 × 3',
    title: { ar: '12 × 3: أول ضرب جزئي', en: '12 × 3: the first partial product' },
    sub: { ar: '12 × 3 = (2 × 3) + (10 × 3) = 6 + 30. كل جزء بيتضاف في مكانه.',
           en: '12 × 3 = (2 × 3) + (10 × 3) = 6 + 30. Each part is added in its own place.' },
    brief: { ar: 'اضرب الآحاد الأول (2 × 3 = 6) وحطهم، وبعدها العشرة (10 × 3 = 30) وزوّدهم على العشرات.',
             en: 'Multiply the units first (2 × 3 = 6) and place them, then the ten (10 × 3 = 30) and add it to the tens.' },
    fact: { ar: 'الضرب الجزئي هو سبب إن المعداد بيضرب أعداد كبيرة: كل خانة بتشتغل لوحدها وبعدها بتتجمّع.',
            en: 'Partial products are how an abacus multiplies big numbers: each place works alone, then they add up.' },
    src: S.beads,
    terms: [
      { value: 6, op: 'add', why: why('2 × 3 = 6، ضع 6 على الآحاد', '2 × 3 = 6, place 6 on units') },
      { value: 30, op: 'add', why: why('10 × 3 = 30، زوّد 30 على العشرات', '10 × 3 = 30, add 30 on tens') }
    ]
  }));

  LAB.define(F.seq({
    num: 50, cat: 'muldiv', kind: 'soroban', rods: 5, start: 0, total: 92, expr: '23 × 4',
    title: { ar: '23 × 4', en: '23 × 4' },
    sub: { ar: '23 × 4 = 12 + 80. الجزء الأول بيتحط على الآحاد، والتاني على العشرات.',
           en: '23 × 4 = 12 + 80. The first part lands on units, the second on tens.' },
    brief: { ar: '3 × 4 = 12، وبعدها 20 × 4 = 80. اجمعهم على المعداد: 92.',
             en: '3 × 4 = 12, then 20 × 4 = 80. Add them on the abacus: 92.' },
    fact: { ar: '12 + 80 فيها حمل على العشرات، وده بيحصل تلقائيًا لأن 12 نفسها بتتحط على عمودين.',
            en: '12 + 80 carries into the tens, and that happens by itself because 12 is placed across two rods.' },
    src: S.beads,
    terms: [
      { value: 12, op: 'add', why: why('3 × 4 = 12، ضع 12', '3 × 4 = 12, place 12') },
      { value: 80, op: 'add', why: why('20 × 4 = 80، زوّد 80 على العشرات', '20 × 4 = 80, add 80 on tens') }
    ]
  }));

  LAB.define(F.seq({
    num: 51, cat: 'muldiv', kind: 'soroban', rods: 5, start: 0, total: 90, expr: '15 × 6',
    title: { ar: '15 × 6', en: '15 × 6' },
    sub: { ar: '15 × 6 = 30 + 60 = 90. ستين على العشرات وتلاتين على الآحاد = 9 عشرات.',
           en: '15 × 6 = 30 + 60 = 90. Sixty on tens plus thirty on units is nine tens.' },
    brief: { ar: '5 × 6 = 30، وبعدها 10 × 6 = 60. اجمعهم: 90 — العشرات بتبقى 9 والآحاد صفر.',
             en: '5 × 6 = 30, then 10 × 6 = 60. Add them: 90 — tens at nine, units at zero.' },
    fact: { ar: 'لاحظ إن 30 + 60 عملت حمل على العشرات تلقائيًا: المعداد بيتعامل معاه كأي جمع.',
            en: 'Notice 30 + 60 carried into the tens on its own: the abacus treats it as ordinary addition.' },
    src: S.beads,
    terms: [
      { value: 30, op: 'add', why: why('5 × 6 = 30، ضع 30', '5 × 6 = 30, place 30') },
      { value: 60, op: 'add', why: why('10 × 6 = 60، زوّد 60 على العشرات', '10 × 6 = 60, add 60 on tens') }
    ]
  }));

  LAB.define(F.seq({
    num: 52, cat: 'muldiv', kind: 'soroban', rods: 6, start: 0, total: 238, expr: '34 × 7',
    title: { ar: '34 × 7', en: '34 × 7' },
    sub: { ar: '34 × 7 = 28 + 210 = 238. الجزء التاني بيبدأ من خانة العشرات.',
           en: '34 × 7 = 28 + 210 = 238. The second part starts on the tens rod.' },
    brief: { ar: '4 × 7 = 28، وبعدها 30 × 7 = 210. اجمعهم على المعداد: 238.',
             en: '4 × 7 = 28, then 30 × 7 = 210. Add them on the abacus: 238.' },
    fact: { ar: '210 بتتحط على تلات أعمدة (2 على المئات، 1 على العشرات، 0 على الآحاد) — الصفر معناه عمود سايب.',
            en: '210 lands on three rods (2 hundreds, 1 tens, 0 units) — the zero is a rod left empty.' },
    src: S.beads,
    terms: [
      { value: 28, op: 'add', why: why('4 × 7 = 28، ضع 28', '4 × 7 = 28, place 28') },
      { value: 210, op: 'add', why: why('30 × 7 = 210، زوّد 210', '30 × 7 = 210, add 210') }
    ]
  }));

  LAB.define(F.seq({
    num: 53, cat: 'muldiv', kind: 'soroban', rods: 6, start: 0, total: 492, expr: '123 × 4',
    title: { ar: '123 × 4: تلات أجزاء', en: '123 × 4: three parts' },
    sub: { ar: '123 × 4 = 12 + 80 + 400. كل جزء على خانته: آحاد، عشرات، مئات.',
           en: '123 × 4 = 12 + 80 + 400. Each part on its own place: units, tens, hundreds.' },
    brief: { ar: '3 × 4 = 12، 20 × 4 = 80، 100 × 4 = 400. تلات إضافات والنتيجة 492.',
             en: '3 × 4 = 12, 20 × 4 = 80, 100 × 4 = 400. Three additions and the answer is 492.' },
    fact: { ar: 'عدد الأجزاء = عدد أرقام المضروب. عشان كده 1,234 × 5 فيه أربع إضافات بس.',
            en: 'The number of parts equals the number of digits being multiplied. So 1,234 × 5 is only four additions.' },
    src: S.beads,
    terms: [
      { value: 12, op: 'add', why: why('3 × 4 = 12، ضع 12', '3 × 4 = 12, place 12') },
      { value: 80, op: 'add', why: why('20 × 4 = 80، زوّد 80', '20 × 4 = 80, add 80') },
      { value: 400, op: 'add', why: why('100 × 4 = 400، زوّد 400', '100 × 4 = 400, add 400') }
    ]
  }));
})();
