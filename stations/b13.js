// ==========================================================================
// المحطات 92–96: المعداد الذهني — أرقام متلألئة، وتصوّر صورة المعداد.
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC, AB = window.AB;

  LAB.define(F.anzan({
    num: 92, cat: 'mental', interval: 1500, gap: 260,
    title: { ar: 'أول جمع ذهني: تلات أرقام', en: 'First mental sum: three numbers' },
    sub: { ar: 'شوف الأرقام، وجمعهم في دماغك من غير ما تلمس المعداد.',
           en: 'Watch the numbers and add them in your head without touching the abacus.' },
    brief: { ar: 'تلات أرقام من خانتين، كل واحد ثانية ونص. بعد ما يخلصوا اكتب الناتج.',
             en: 'Three two-digit numbers, 1.5 s each. Type the total when they finish.' },
    fact: { ar: 'اللي بيتدرّب عليه هنا هو الصورة الذهنية للمعداد: الخرزات بتتحرك في خيالك بنفس القواعد.',
            en: 'What you are training is the mental picture of the abacus: beads move in your imagination under the same rules.' },
    src: S.anzan,
    numbers: function () { return [LAB.rnd(11, 49), LAB.rnd(11, 49), LAB.rnd(11, 49)]; },
    ok: { ar: 'دي بداية العدّ الذهني: عينك بتشوف، دماغك بيحرّك.', en: 'That is the start of mental arithmetic: the eye sees, the mind moves.' }
  }));

  LAB.define(F.anzan({
    num: 93, cat: 'mental', interval: 1200, gap: 200,
    title: { ar: 'خمس أرقام، ثانية وعشرين', en: 'Five numbers, 1.2 s each' },
    sub: { ar: 'نفس الفكرة بسرعة أعلى وعدد أكبر.', en: 'Same idea, faster and more numbers.' },
    brief: { ar: 'خمس أرقام من خانتين، 1.2 ثانية لكل واحد. اجمعهم في دماغك.',
             en: 'Five two-digit numbers at 1.2 s each. Add them mentally.' },
    fact: { ar: 'السرعة مش من الحساب السريع، هي من إنك مابتوقفش: الخرزة بتنزل في خيالك على طول.',
            en: 'The speed is not fast calculating: it comes from not stopping — the bead moves in your mind straight away.' },
    src: S.anzan,
    numbers: function () { var a = []; for (var i = 0; i < 5; i++) a.push(LAB.rnd(11, 59)); return a; }
  }));

  LAB.define(F.anzan({
    num: 94, cat: 'mental', interval: 1000, gap: 180,
    title: { ar: 'خمس أرقام، تلات خانات', en: 'Five three-digit numbers' },
    sub: { ar: 'تلات خانات معناها المعداد الذهني بقى فيه تلات أعمدة نشطة.',
           en: 'Three digits means three active rods in your mental abacus.' },
    brief: { ar: 'خمس أرقام من تلات خانات، ثانية لكل واحد. الناتج ممكن يوصل الآلاف — سيب بالك للحمل.',
             en: 'Five three-digit numbers, one second each. The total can reach the thousands — watch the carries.' },
    fact: { ar: 'الحمل في الدماغ هو أصعب حاجة: لو نسيت تحمل واحد، الرقم كله بيبقى غلط بخانة.',
            en: 'The carry is the hard part in your head: forget one carry and the whole answer is off by a place.' },
    src: S.anzan,
    numbers: function () { var a = []; for (var i = 0; i < 5; i++) a.push(LAB.rnd(101, 499)); return a; }
  }));

  // 95 — صورة المعداد
  LAB.define({
    num: 95, cat: 'mental', title: { ar: 'صورة المعداد', en: 'The abacus image' },
    sub: { ar: 'المعداد هيظهر ثانيتين ونص وبعدين يختفي. اقرأ الرقم من الصورة اللي في دماغك.',
           en: 'The abacus shows for 2.5 seconds then disappears. Read the number from the picture in your head.' },
    brief: { ar: 'بص على المعداد بسرعة، احفظ شكل الخرزات، وبعد ما يختفي اكتب الرقم.',
             en: 'Look quickly, hold the bead pattern, and type the number once it is gone.' },
    fact: { ar: 'الذاكرة البصرية للمعداد هي الأساس: اللي بيحفظ شكل الخرزات بيحسب أسرع من اللي بيعدّها.',
            en: 'The visual memory of the abacus is the foundation: whoever holds the bead pattern calculates faster than whoever counts beads.' },
    src: S.anzan,
    mount: function (api) {
      var val = LAB.rnd(1000, 9999);
      var ab = AB.make(api.stageHost, { kind: 'soroban', rods: 4, enabled: false });
      ab.setValue(val);
      api.cleanup(function () { ab.destroy(); });
      api.task(LAB.t('احفظ الرقم…', 'Memorise the number…'));
      api.say('', LAB.t('المعداد هيختفي بعد ثانيتين ونص.', 'The abacus disappears in 2.5 seconds.'));
      var kp = null;
      setTimeout(function () {
        ab.cv.style.visibility = 'hidden';
        if (ab.digitsEl) ab.digitsEl.style.visibility = 'hidden';
        api.task(LAB.t('اكتب الرقم اللي كان على المعداد', 'Type the number that was on the abacus'));
        kp = LAB.ui.keypad(api.panel, {});
        LAB.ui.button(api.panel, { label: { ar: 'تحقّق', en: 'Check' }, kind: 'primary', onclick: function () {
          var ans = parseInt(kp.value, 10);
          ab.cv.style.visibility = 'visible';
          if (ab.digitsEl) ab.digitsEl.style.visibility = 'visible';
          if (ans === val) api.say('ok', '<b>' + LAB.t('صح', 'Correct') + '</b> — ' + LAB.num(val) + '.');
          else api.say('bad', LAB.t('الرقم كان ' + LAB.num(val) + '.', 'The number was ' + val + '.'));
        } });
        LAB.ui.button(api.panel, { label: { ar: 'رقم جديد', en: 'New number' }, onclick: function () { LAB.remount(); } });
      }, 2500);
    }
  });

  LAB.define(F.anzan({
    num: 96, cat: 'mental', interval: 800, gap: 140,
    title: { ar: 'تدريب سريع: 0.8 ثانية', en: 'Fast run: 0.8 s a number' },
    sub: { ar: 'ده مستوى المسابقات: أربع أرقام من تلات خانات في أقل من أربع ثواني.',
           en: 'This is competition pace: four three-digit numbers in under four seconds.' },
    brief: { ar: 'أربع أرقام، 0.8 ثانية لكل واحد. لو غلطت، جرّب تبطّأ وتبص على الخرزات في دماغك.',
             en: 'Four numbers at 0.8 s each. If you miss, slow down and watch the beads in your head.' },
    fact: { ar: 'بطل اليابان جمع 15 رقم من تلات خانات في 1.7 ثانية (Flash Anzan) — نتيجة تدريب يومي لسنين.',
            en: 'The All-Japan champion added fifteen three-digit numbers in 1.7 seconds in Flash Anzan — the result of years of daily practice.' },
    src: S.anzan,
    numbers: function () { var a = []; for (var i = 0; i < 4; i++) a.push(LAB.rnd(101, 899)); return a; }
  }));
})();
