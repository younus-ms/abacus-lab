// ==========================================================================
// المحطات 65–70: سوروبان (1/4) وسوانبان (2/5) — الخرزات الزيادة، الستة عشري،
// والخرزة المعلّقة، وليه اليابانيين شالوا الزيادة.
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC;

  // 65 — الخرزة التانية في السماء
  LAB.define(F.choose({
    num: 65, cat: 'systems', kind: 'suanpan', rods: 2, value: 10,
    title: { ar: 'الخرزة التانية في السماء', en: 'The second heaven bead' },
    sub: { ar: 'السوانبان عنده خرزتين في السماء. الخرزة التانية لوحدها بتساوي 10 على نفس العمود.',
           en: 'The suanpan has two heaven beads. The second one alone is worth ten on that rod.' },
    brief: { ar: 'شوف العمود: خرزتين سماء نزلوا ومفيش أرض. العمود ده بيقول كام؟',
             en: 'Look at the rod: two heaven beads down, no earth beads. What is that rod worth?' },
    fact: { ar: 'على السوروبان العمود مابيوصلش أكتر من 9، فلما توصل 10 لازم تحمل. السوانبان بيقدر يمثل 10–15 على نفس العمود.',
            en: 'On a soroban a rod never passes 9, so ten must carry. The suanpan can hold 10–15 on one rod.' },
    src: S.suanpan,
    question: { ar: 'قيمة العمود كام؟', en: 'What is the rod worth?' },
    options: [
      { label: { ar: '5', en: '5' }, why: { ar: 'ده لو خرزة سماء واحدة نزلت. هنا اتنين.', en: 'That would be one heaven bead. Two are down.' } },
      { label: { ar: '10', en: '10' }, correct: true,
        why: { ar: '5 + 5 = 10. الخرزة الزيادة هي اللي بتخلي السوانبان يمثل 10–15 على عمود واحد.', en: '5 + 5 = 10. The extra bead lets the suanpan hold 10–15 on one rod.' } },
      { label: { ar: '15', en: '15' }, why: { ar: '15 محتاج خمس خرزات أرض كمان. الأرض هنا فاضية.', en: '15 would need five earth beads too. The earth side is empty.' } },
      { label: { ar: '0', en: '0' }, why: { ar: 'الصفر معناه العمود فاضي تمامًا.', en: 'Zero means the rod is empty.' } }
    ]
  }));

  // 66 — اضبط 13 على السوانبان
  LAB.define(F.set({
    num: 66, cat: 'systems', kind: 'suanpan', rods: 2,
    title: { ar: 'اضبط 13 على عمود واحد', en: 'Set 13 on a single rod' },
    sub: { ar: 'على السوروبان 13 = عمودين. على السوانبان ينفع عمود واحد: خرزتين سماء وخمس أرض.',
           en: 'On a soroban 13 takes two rods. On a suanpan one rod can hold it: two heaven beads and five earth.' },
    brief: { ar: 'اضبط المعداد على 13. جرّب تحطها كلها على عمود الآحاد — الخرزة التانية في السماء بتساوي 10.',
             en: 'Set the abacus to 13. Try to keep it all on the units rod — the second heaven bead is worth ten.' },
    fact: { ar: '13 على عمود واحد هي فكرة «الخرزة المعلّقة»: قيمة وسيطة أكبر من 9 بتُستخدم في الضرب والقسمة الكلاسيكيين.',
            en: 'Thirteen on one rod is the suspended-bead idea: an intermediate value above nine, used in classic suanpan multiplication and division.' },
    src: S.suanpan,
    target: 13,
    hint: { ar: 'الخرزة التانية في السماء = 10، وثلاث خرزات أرض = 3.', en: 'The second heaven bead is 10, plus three earth beads for 3.' }
  }));

  // 67 — ليه الخرزات الزيادة؟
  LAB.define(F.choose({
    num: 67, cat: 'systems', kind: 'suanpan', rods: 2, value: 15,
    title: { ar: 'ليه السوانبان عنده خرزات زيادة؟', en: 'Why does the suanpan carry extra beads?' },
    sub: { ar: 'الخرزتين سماء والخمس أرض مش زيادة عن الحاجة: لهم شغل محدد.',
           en: 'Two heaven beads and five earth beads are not surplus: they have specific jobs.' },
    brief: { ar: 'العمود ده عليه 15. ده أعلى رقم ممكن على عمود سوانبان. ليه محتاجينه أصلًا؟',
             en: 'This rod holds 15, the highest a suanpan rod can reach. Why would anyone need it?' },
    fact: { ar: 'الصينيون استخدموا الخرزات الزيادة للنظام الستة عشري (كل عمود لحد 15 = F) وللقيم الوسيطة في الضرب والقسمة.',
            en: 'The Chinese used the extra beads for hexadecimal (a rod up to 15, that is F) and for intermediate values in multiplication and division.' },
    src: S.suanpan,
    question: { ar: 'إيه أهم استخدام للخرزات الزيادة؟', en: 'What is the main use of the extra beads?' },
    options: [
      { label: { ar: 'الستة عشري (F = 15)', en: 'hexadecimal (F = 15)' }, correct: true,
        why: { ar: 'الوزن الصيني كان 16 لليانج، فكانوا محتاجين عمود بيوصل 15 عشان يحسبوا بالستة عشري.', en: 'Chinese weights were 16 liang to the jin, so a rod that reaches 15 was needed for hexadecimal work.' } },
      { label: { ar: 'إن المعداد يبقى أطول', en: 'to make the abacus longer' }, why: { ar: 'الطول من عدد الأعمدة، مش من الخرزات.', en: 'Length comes from the number of rods, not beads.' } },
      { label: { ar: 'عشان الأرقام السالبة', en: 'for negative numbers' }, why: { ar: 'الأرقام السالبة مش بتتحل بخرزات زيادة، بتتحل بالطرح أو بالمتمّم.', en: 'Negatives are not handled by extra beads; they use subtraction or complements.' } },
      { label: { ar: 'مفيش سبب، هي زيادة', en: 'no reason, they are surplus' }, why: { ar: 'ليها استخدامات موثقة في الضرب والقسمة والستة عشري.', en: 'They have documented uses in multiplication, division and hexadecimal.' } }
    ]
  }));

  // 68 — الخرزة المعلّقة
  LAB.define(F.choose({
    num: 68, cat: 'systems', kind: 'suanpan', rods: 2, value: 20,
    title: { ar: 'الخرزة المعلّقة: لحد 20', en: 'The suspended bead: up to 20' },
    sub: { ar: 'في الضرب والقسمة الكلاسيكيين، العمود ممكن يوصل 20 كقيمة وسيطة.',
           en: 'In classic multiplication and division a rod can reach 20 as an intermediate value.' },
    brief: { ar: 'العمود ده عليه 15 (أقصى قيمة عادية). إزاي يوصل 20؟',
             en: 'This rod holds 15, the normal maximum. How does it reach 20?' },
    fact: { ar: '«المعلّقة» (悬珠) معناها إن الخرزة الزيادة بتتحرك نص مسافة وبتتحسب 10، فتوصل الخانة 20 مؤقتًا وتنزل تاني.',
            en: 'A suspended bead is the extra heaven bead held halfway and counted as ten, so a rod can hold 20 temporarily and then come back down.' },
    src: S.suanpan,
    question: { ar: 'إزاي العمود يوصل 20؟', en: 'How does the rod reach 20?' },
    options: [
      { label: { ar: 'الخرزة التانية تتحرك نص مسافة وتُحسب 10', en: 'the second bead sits halfway and counts as ten' }, correct: true,
        why: { ar: 'كده العمود بيبقى 10 + 10 = 20 لحظيًا، وبعدها بينزل لـ 0 ويحمل 2 على العمود اللي على الشمال.', en: 'That makes the rod 10 + 10 = 20 for a moment, then it clears and carries two to the rod on the left.' } },
      { label: { ar: 'بإضافة عمود خامس', en: 'by adding a fifth rod' }, why: { ar: 'القيمة الوسيطة بتحصل على نفس العمود.', en: 'The intermediate value happens on the same rod.' } },
      { label: { ar: 'مستحيل، الحد 15', en: 'impossible, 15 is the limit' }, why: { ar: '15 هو الحد العادي، لكن المعلّقة بتعدّيه مؤقتًا.', en: '15 is the normal maximum, but a suspended bead passes it briefly.' } }
    ]
  }));

  // 69 — ليه اليابانيين شالوا الزيادة
  LAB.define(F.choose({
    num: 69, cat: 'systems', kind: 'soroban', rods: 3, value: 7,
    title: { ar: 'ليه السوروبان 1/4؟', en: 'Why is the soroban 1/4?' },
    sub: { ar: 'اليابانيين أخدوا السوانبان من الصين، وبعدين شالوا الخرزات الزيادة في حدود 1920.',
           en: 'Japan took the suanpan from China, then dropped the extra beads around 1920.' },
    brief: { ar: 'شوف السوروبان: خرزة سماء واحدة وأربع أرض — بالظبط اللي محتاجه النظام العشري.',
             en: 'Look at the soroban: one heaven bead and four earth beads — exactly what decimal needs.' },
    fact: { ar: 'بعد ما اتشالت الزيادة، بقت طرق الضرب والقسمة الصينية القديمة (اللي بتعتمد على الخرزة المعلّقة) مش ممكنة، فاليابانيين طوّروا طرق بديلة.',
            en: 'Once the extra beads went, the old Chinese multiplication and division methods that relied on the suspended bead were no longer possible, so Japanese methods were developed instead.' },
    src: S.suanpan,
    question: { ar: 'إيه اللي اتغير لما السوروبان بقى 1/4؟', en: 'What changed when the soroban became 1/4?' },
    options: [
      { label: { ar: 'الطرق اللي بتستخدم الخرزة المعلّقة بقت مش ممكنة', en: 'methods that used the suspended bead stopped working' }, correct: true,
        why: { ar: 'الخرزة الزيادة اختفت، فالقيم الوسيطة فوق 15 بقت مستحيلة، واتطوّرت طرق يابانية بديلة.', en: 'The extra bead disappeared, intermediate values above 15 became impossible, and Japanese methods replaced them.' } },
      { label: { ar: 'المعداد بقى أبطأ', en: 'the abacus got slower' }, why: { ar: 'بالعكس: أقل خرزات = أقل حركة = أسرع.', en: 'The opposite: fewer beads means fewer moves, so it is faster.' } },
      { label: { ar: 'الأرقام العشرية بقت مستحيلة', en: 'decimals became impossible' }, why: { ar: 'العشري محتاج 0–9 بس، وده اللي 1/4 بيعمله بالظبط.', en: 'Decimal only needs 0–9, which is exactly what 1/4 covers.' } }
    ]
  }));

  // 70 — نفس الجمع على السوانبان
  LAB.define(F.coach({
    num: 70, cat: 'systems', kind: 'suanpan', rods: 3, a: 6, b: 7, op: 'add',
    title: { ar: '6 + 7 على السوانبان', en: '6 + 7 on the suanpan' },
    sub: { ar: 'نفس القواعد بالظبط: صديق العشرة، والفرق إن الخرزات شكلها مختلف.',
           en: 'Exactly the same rules — the ten friend — only the beads look different.' },
    brief: { ar: 'من 6 زوّد 7 على السوانبان. اطرح 3 (متمّم 7) وحمّل 1 على العشرات. الناتج 13.',
             en: 'From 6 add 7 on the suanpan. Subtract 3 (the complement of 7) and carry 1 to the tens. The result is 13.' },
    fact: { ar: 'القواعد مش مرتبطة بشكل المعداد: 1/4 و2/5 بيشتغلوا بنفس القاعدة 1/2/3، لأن القاعدة عن القيمة مش عن الخرزة.',
            en: 'The rules are not tied to the shape: 1/4 and 2/5 follow the same rules 1/2/3, because the rules are about value, not beads.' },
    src: S.suanpan
  }));
})();
