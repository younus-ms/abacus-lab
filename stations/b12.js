// ==========================================================================
// المحطات 87–91: التحويل بين الأنظمة — الثنائي على الأعمدة، والستة عشري
// على السوانبان، ومقارنة سعة الأعمدة بين الأساسين.
// ==========================================================================
(function () {
  var LAB = window.LAB, F = LAB.f, S = LAB.SRC, AB = window.AB, M = window.M;

  // 87 — الثنائي: كل عمود 0 أو 1
  LAB.define(F.choose({
    num: 87, cat: 'convert', kind: 'soroban', rods: 4, value: 1011,
    title: { ar: 'الثنائي: كل عمود 0 أو 1', en: 'Binary: each rod is 0 or 1' },
    sub: { ar: 'في النظام الثنائي مفيش أرقام غير 0 و1، فكل عمود بيبقى مفتوح أو مقفول.',
           en: 'In binary there are only 0 and 1, so every rod is either off or on.' },
    brief: { ar: 'شوف المعداد: الأعمدة عليها 1 أو 0 بس. ده عدد ثنائي مكتوب على المعداد.',
             en: 'Look at the abacus: the rods hold only 1 or 0. That is a binary number written on the abacus.' },
    fact: { ar: 'المعداد العادي عمود بيحمل 0–9 (عشري). لو خليت كل عمود 0 أو 1 بس، بقى عندك معداد ثنائي: نفس الجهاز، أساس مختلف.',
            en: 'On an ordinary abacus a rod holds 0–9 (decimal). Restrict each rod to 0 or 1 and you have a binary abacus: same machine, different base.' },
    src: S.bases,
    question: { ar: 'إيه اللي بيخلي المعداد ثنائي؟', en: 'What makes an abacus binary?' },
    options: [
      { label: { ar: 'كل عمود بيحمل 0 أو 1 بس', en: 'each rod holds only 0 or 1' }, correct: true,
        why: { ar: 'الأساس هو عدد القيم اللي العمود بيحملها. 0/1 = ثنائي، 0–9 = عشري.', en: 'The base is how many values a rod can hold: 0/1 is binary, 0–9 is decimal.' } },
      { label: { ar: 'عدد الأعمدة', en: 'the number of rods' }, why: { ar: 'الأعمدة بتحدد الطول، مش الأساس.', en: 'Rods set the length, not the base.' } },
      { label: { ar: 'نوع الخرزات', en: 'the kind of beads' }, why: { ar: 'نفس الخرزات بتشتغل في أي أساس.', en: 'The same beads work in any base.' } }
    ]
  }));

  // 88 — اضبط 1101 على المعداد
  (function () {
    var bits = [1, 0, 1, 1]; // من الآحاد: 1 + 4 + 8 = 13
    LAB.define({
      num: 88, cat: 'convert', title: { ar: 'اضبط 1101 ثنائي', en: 'Set 1101 in binary' },
      sub: { ar: 'العمود اللي على اليمين هو البت الأقل قيمة (1)، واللي بعده 2، وبعده 4، وبعده 8.',
             en: 'The rightmost rod is the least significant bit (1), then 2, then 4, then 8.' },
      brief: { ar: 'اضبط الأعمدة على 1101: من اليمين 1، 0، 1، 1. يعني الآحاد 1، الاتنين 0، الأربعة 1، التمانية 1.',
               en: 'Set the rods to 1101: from the right 1, 0, 1, 1 — units 1, twos 0, fours 1, eights 1.' },
      fact: { ar: 'العدد 1101 ثنائي = 1 + 4 + 8 = 13 عشري. كل بت بيتضاعف عن اللي على يمينه، زي الأعمدة العشرية بالظبط.',
              en: 'Binary 1101 is 1 + 4 + 8 = 13 in decimal. Each bit doubles the one to its right, exactly like decimal rods.' },
      src: S.bases,
      mount: function (api) {
        var ab = AB.make(api.stageHost, { kind: 'soroban', rods: 4 });
        api.cleanup(function () { ab.destroy(); });
        var done = false;
        api.task(LAB.t('اضبط <span class="big ltr">1101</span> على أربع أعمدة (الآحاد على اليمين)',
                       'Set <span class="big ltr">1101</span> on four rods (units on the right)'));
        LAB.ui.button(api.panel, { label: { ar: 'امسح', en: 'Clear' }, onclick: function () { ab.reset(); } });
        LAB.ui.button(api.panel, { label: { ar: 'تحقّق', en: 'Check' }, kind: 'primary', onclick: function () {
          var got = [];
          for (var i = 0; i < 4; i++) got.push(ab.rodValue(i));
          for (var k = 0; k < 4; k++) {
            if (got[k] !== bits[k]) {
              ab.highlight(k);
              api.say('bad', LAB.t('عمود ' + LAB.pick(M.placeName(k)) + ' عليه ' + LAB.num(got[k]) + ' والمطلوب ' + LAB.num(bits[k]) + ' (بت واحد بس).',
                                   'The ' + LAB.pick(M.placeName(k)) + ' rod holds ' + got[k] + ' but needs ' + bits[k] + ' (one bit only).'));
              return;
            }
          }
          ab.highlight(-1);
          api.say('ok', '<b>' + LAB.t('صح', 'Correct') + '</b> — 1101 ثنائي = ' + LAB.num(13) + ' عشري.');
        } });
        ab.onChange = function () {
          if (done) return;
          var ok = true;
          for (var i = 0; i < 4; i++) if (ab.rodValue(i) !== bits[i]) ok = false;
          if (ok) { done = true; api.say('ok', '<b>' + LAB.t('تم', 'Done') + '</b> — 1101 ثنائي = ' + LAB.num(13) + ' عشري.'); }
        };
        api.say('', LAB.t('كل عمود لازم يبقى 0 أو 1 — أي رقم أكبر معناه إنك في الأساس الغلط.',
                          'Each rod must be 0 or 1; anything larger means you are in the wrong base.'));
      }
    });
  })();

  // 89 — اقرأ 1011
  (function () {
    var bits = [1, 1, 0, 1]; // 1 + 2 + 8 = 11
    LAB.define({
      num: 89, cat: 'convert', title: { ar: 'اقرأ عدد ثنائي', en: 'Read a binary number' },
      sub: { ar: 'المعداد عليه 1011 (من اليمين). حوّله لعشري.',
             en: 'The abacus shows 1011 from the right. Convert it to decimal.' },
      brief: { ar: 'اجمع الأعمدة اللي عليها 1: 1 + 2 + 8 = 11.',
               en: 'Add the rods that hold 1: 1 + 2 + 8 = 11.' },
      fact: { ar: 'التحويل من الثنائي للعشري جمع قوى الاتنين اللي عندها بت مفتوح. على المعداد ده مجرد جمع عادي.',
              en: 'Binary to decimal is adding the powers of two whose bit is on, which on an abacus is ordinary addition.' },
      src: S.bases,
      mount: function (api) {
        var ab = AB.make(api.stageHost, { kind: 'soroban', rods: 4, enabled: false });
        ab.setValue(0);
        for (var i = 0; i < 4; i++) ab.setRod(i, bits[i]);
        api.cleanup(function () { ab.destroy(); });
        api.task(LAB.t('العدد الثنائي على المعداد — اكتب قيمته العشرية', 'The binary number on the abacus — type its decimal value'));
        var kp = LAB.ui.keypad(api.panel, {});
        LAB.ui.button(api.panel, { label: { ar: 'تحقّق', en: 'Check' }, kind: 'primary', onclick: function () {
          var ans = parseInt(kp.value, 10);
          if (ans === 11) api.say('ok', '<b>' + LAB.t('صح', 'Correct') + '</b> — 1 + 2 + 8 = 11.');
          else api.say('bad', LAB.t('الرقم الثنائي 1011 = 1 + 2 + 8 = 11، مش ' + LAB.num(isNaN(ans) ? 0 : ans) + '.',
                                   'Binary 1011 is 1 + 2 + 8 = 11, not ' + (isNaN(ans) ? 0 : ans) + '.'));
        } });
        LAB.ui.button(api.panel, { label: { ar: 'رقم جديد', en: 'New number' }, onclick: function () { LAB.remount(); } });
        api.say('', LAB.t('الأعمدة من اليمين: 1، 2، 4، 8. اجمع اللي عليه 1 بس.',
                          'Rods from the right are 1, 2, 4, 8. Add only the ones holding 1.'));
      }
    });
  })();

  // 90 — F على السوانبان
  LAB.define(F.set({
    num: 90, cat: 'convert', kind: 'suanpan', rods: 2,
    title: { ar: 'الستة عشري: F على السوانبان', en: 'Hexadecimal: F on the suanpan' },
    sub: { ar: 'F في الستة عشري = 15. السوانبان هو المعداد الوحيد اللي بيمثلها على عمود واحد.',
           en: 'F in hexadecimal is 15, and the suanpan is the abacus that can hold it on one rod.' },
    brief: { ar: 'اضبط 15 على عمود الآحاد: خرزتين سماء وخمس أرض. ده الحرف F.',
             en: 'Set 15 on the units rod: two heaven beads and five earth beads. That is F.' },
    fact: { ar: 'كل عمود في السوانبان بيحمل 16 قيمة (0–15)، فالمعداد كله بيقرا ستة عشري من غير أي تحويل.',
            en: 'Each suanpan rod holds sixteen values (0–15), so the whole abacus reads hexadecimal with no conversion.' },
    src: S.bases,
    target: 15,
    hint: { ar: 'السماء كلها (10) + الأرض كلها (5) = 15.', en: 'All the heaven beads (10) plus all the earth beads (5) is 15.' }
  }));

  // 91 — سعة العمود
  LAB.define(F.choose({
    num: 91, cat: 'convert', kind: 'soroban', rods: 4, value: 9999,
    title: { ar: 'سعة الأعمدة: عشري مقابل ثنائي', en: 'Rod capacity: decimal against binary' },
    sub: { ar: 'أربع أعمدة عشرية بتوصل 9,999. نفس الأربع أعمدة في الثنائي بتوصل 15 بس.',
           en: 'Four decimal rods reach 9,999. The same four rods in binary reach only 15.' },
    brief: { ar: 'المعداد عليه 9,999. لو كل عمود كان بيحمل 0 أو 1 بس، أعلى رقم على أربع أعمدة كان كام؟',
             en: 'The abacus shows 9,999. If every rod held only 0 or 1, what is the largest number four rods could show?' },
    fact: { ar: 'السعة بتزيد أسّيًا مع الأساس: 10⁴ − 1 = 9,999 عشرى، و2⁴ − 1 = 15 ثنائي. عشان كده الثنائي محتاج أعمدة أكتر لنفس الرقم.',
            en: 'Capacity grows exponentially with the base: 10⁴ − 1 = 9,999 decimal, 2⁴ − 1 = 15 binary. That is why binary needs more rods for the same number.' },
    src: S.bases,
    question: { ar: 'أعلى رقم على أربع أعمدة ثنائية؟', en: 'The largest number on four binary rods?' },
    options: [
      { label: { ar: '15', en: '15' }, correct: true, why: { ar: '1111 ثنائي = 8 + 4 + 2 + 1 = 15.', en: '1111 binary is 8 + 4 + 2 + 1 = 15.' } },
      { label: { ar: '9,999', en: '9,999' }, why: { ar: 'ده في العشري (9999)، مش في الثنائي.', en: 'That is decimal 9999, not binary.' } },
      { label: { ar: '1,111', en: '1,111' }, why: { ar: 'ده لو كانت الأعمدة عشرية وكتبت 1111.', en: 'That would be the decimal number 1111.' } },
      { label: { ar: '4', en: '4' }, why: { ar: 'أربعة هو عدد الأعمدة، مش أعلى قيمة.', en: 'Four is the number of rods, not the largest value.' } }
    ]
  }));
})();
