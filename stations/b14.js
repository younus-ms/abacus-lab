// ==========================================================================
// المحطات 97–100: تدريبات موقوتة — 60 ثانية لكل تدريب، والدرجة بتتحسب.
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC;

  LAB.define(F.drill({
    num: 97, cat: 'timed', time: 60, pass: 12,
    title: { ar: 'تدريب 60 ثانية: جمع بسيط', en: '60-second drill: simple addition' },
    sub: { ar: 'أرقام من 1 لـ 9، والوقت بيجري. الهدف 12 إجابة صح في الدقيقة.',
           en: 'Digits from 1 to 9, against the clock. The target is twelve right answers in a minute.' },
    brief: { ar: 'اكتب الناتج بلوحة الأرقام واضغط إرسال. الإجابة الغلط بتتحسب وتكمّل.',
             en: 'Type the answer and submit. A wrong answer is counted and you move on.' },
    fact: { ar: 'الأرقام الصغيرة هي أساس السرعة: اللي بيخلص 1+1 بسرعة بيلاقي وقت للأرقام الكبيرة.',
            en: 'Small sums build the speed: whoever answers 1 + 1 instantly has time left for the big ones.' },
    src: S.beads,
    make: function () {
      var a = LAB.rnd(1, 9), b = LAB.rnd(1, 9);
      return { expr: a + ' + ' + b, answer: a + b };
    },
    note: { ar: 'الهدف: 12 صح في 60 ثانية.', en: 'Target: 12 right in 60 seconds.' }
  }));

  LAB.define(F.drill({
    num: 98, cat: 'timed', time: 60, pass: 10,
    title: { ar: 'تدريب 60 ثانية: خانتين', en: '60-second drill: two digits' },
    sub: { ar: 'جمع أعداد من خانتين. الهدف 10 إجابات صح.',
           en: 'Two-digit addition. The target is ten right answers.' },
    brief: { ar: 'نفس التدريب، بس الأرقام أكبر والحمل بيحصل أكتر.',
             en: 'Same drill, bigger numbers and more carries.' },
    fact: { ar: 'الحمل هو اللي بيوقّع الناس في التدريب الموقوت: عينك لازم تكون على العمود اللي بعدين.',
            en: 'Carries are what trip people up against the clock: your eye has to be on the next rod ahead of time.' },
    src: S.patterns,
    make: function () {
      var a = LAB.rnd(11, 79), b = LAB.rnd(11, 49);
      return { expr: a + ' + ' + b, answer: a + b };
    },
    note: { ar: 'الهدف: 10 صح في 60 ثانية.', en: 'Target: 10 right in 60 seconds.' }
  }));

  LAB.define(F.drill({
    num: 99, cat: 'timed', time: 60, pass: 10,
    title: { ar: 'تدريب 60 ثانية: أصدقاء الخمسة والعشرة', en: '60-second drill: five and ten friends' },
    sub: { ar: 'أرقام محتاجة القاعدة 2 أو 3، مش مباشرة. ده التدريب اللي بيبني السرعة الحقيقية.',
           en: 'Sums that need rule 2 or 3, not the direct rule. This is the drill that builds real speed.' },
    brief: { ar: 'كل زوج هنا بيحتاج متمّم: 4+3، 9+4، 8+5… جاوب بسرعة، ولو اتعطلت افتكر المتمّم.',
             en: 'Every pair here needs a complement: 4+3, 9+4, 8+5… Answer fast, and if you stall, recall the complement.' },
    fact: { ar: 'مدارس السوروبان بتدرّب المتمّمات لحد ما تبقى رد فعل، مش حساب. ده اللي بيخلي الحساب الذهني ممكن.',
            en: 'Soroban schools drill complements until they are a reflex rather than a calculation — that is what makes mental arithmetic possible.' },
    src: S.patterns,
    make: function () {
      var pairs = [[4, 3], [3, 4], [4, 4], [9, 4], [8, 5], [7, 6], [6, 7], [9, 8], [5, 7], [8, 8], [4, 8], [9, 9]];
      var p = LAB.pickOne(pairs);
      return { expr: p[0] + ' + ' + p[1], answer: p[0] + p[1] };
    },
    note: { ar: 'الهدف: 10 صح في 60 ثانية.', en: 'Target: 10 right in 60 seconds.' }
  }));

  LAB.define(F.drill({
    num: 100, cat: 'timed', time: 60, pass: 8,
    title: { ar: 'التحدي الأخير: ضرب وقسمة', en: 'The last challenge: multiply and divide' },
    sub: { ar: 'جدول الضرب والقسمة المباشرة، 60 ثانية. ده آخر تدريب في المختبر.',
           en: 'The multiplication table and simple division in sixty seconds — the last drill in the lab.' },
    brief: { ar: 'اضرب أو اقسم بسرعة. الأرقام عشوائية كل مرة.',
             en: 'Multiply or divide quickly. The numbers are random each time.' },
    fact: { ar: 'لو وصلت هنا، عندك المعداد كله: قراءة، حمل، متمّمات، ضرب وقسمة وجذور. الباقي تدريب.',
            en: 'If you are here you have the whole abacus: reading, carries, complements, multiplication, division and roots. The rest is practice.' },
    src: S.beads,
    make: function () {
      if (Math.random() < 0.5) {
        var a = LAB.rnd(2, 9), b = LAB.rnd(2, 9);
        return { expr: a + ' × ' + b, answer: a * b };
      }
      var q = LAB.rnd(2, 9), d = LAB.rnd(2, 9);
      return { expr: (q * d) + ' ÷ ' + d, answer: q };
    },
    note: { ar: 'الهدف: 8 صح في 60 ثانية.', en: 'Target: 8 right in 60 seconds.' }
  }));
})();
