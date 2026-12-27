// ==========================================================================
// مصانع المحطات المشتركة: قراءة، ضبط، اختيار، ومدرّب الخطوات.
// كل محطة بتستخدمهم بدل ما تكرر نفس المنطق.
// ==========================================================================
(function () {
  'use strict';
  var M = window.M, AB = window.AB, LAB = window.LAB;
  var F = (LAB.f = {});
  var T = function (ar, en) { return LAB.t(ar, en); };

  F.digits = function (n, rods) {
    var d = [], v = Math.abs(Math.round(n));
    for (var i = 0; i < rods; i++) { d.push(v % 10); v = Math.floor(v / 10); }
    return d;
  };

  // وصف مختصر لعمود بقيمة معيّنة: «خرزة سماء + 2 أرض».
  F.rodDesc = function (kind, d) {
    var b = M.beadsFor(kind, d);
    if (!b || (!b.h && !b.e)) return T('مفيش ولا خرزة لازقة في العارضة.', 'no bead is touching the beam.');
    var parts = [];
    if (b.h) parts.push(T('خرزة سماء', 'a heaven bead') + (b.h > 1 ? ' ×' + b.h : ''));
    if (b.e) parts.push(LAB.num(b.e) + T(' من الأرض', ' earth bead' + (b.e > 1 ? 's' : '')));
    return T('عليه ', 'it holds ') + parts.join(' + ') + T(' = ', ' = ') + LAB.num(d) + '.';
  };

  // ---------- محطة قراءة ----------
  F.read = function (o) {
    return {
      num: o.num, cat: o.cat || 'read', title: o.title, sub: o.sub, brief: o.brief, fact: o.fact, src: o.src,
      mount: function (api) {
        var kind = o.kind || 'soroban', rods = o.rods || 5;
        var val = typeof o.value === 'function' ? o.value() : o.value;
        var ab = AB.make(api.stageHost, { kind: kind, rods: rods, enabled: false });
        ab.setValue(val);
        api.cleanup(function () { ab.destroy(); });
        if (o.after) o.after(api, ab, val);

        api.task(o.task ? LAB.pick(o.task) : T('اكتب الرقم اللي على المعداد.', 'Type the number on the abacus.'));
        var kp = LAB.ui.keypad(api.panel, {});
        var tries = 0;
        LAB.ui.button(api.panel, { label: { ar: 'تحقّق', en: 'Check' }, kind: 'primary', onclick: check });
        LAB.ui.button(api.panel, { label: { ar: 'رقم جديد', en: 'New number' }, onclick: function () { LAB.remount(); } });
        api.say('', T('المعداد اللي فوق ثابت في المحطة دي، لأن دي محطة قراءة. عدّ الخرزات اللي لازقة في العارضة.',
                       'The abacus above is fixed: this is a reading station. Count the beads that touch the beam.'));

        function check() {
          var ans = parseInt(kp.value, 10);
          if (isNaN(ans)) { api.say('hint', T('اكتب رقم الأول.', 'Type a number first.')); return; }
          var want = F.digits(val, rods);
          if (ans === val) {
            ab.highlight(-1);
            var parts = [];
            for (var i = rods - 1; i >= 0; i--) if (want[i]) parts.push(LAB.pick(M.placeName(i)) + ' ' + LAB.num(want[i]));
            api.say('ok', '<b>' + T('صح', 'Correct') + '</b> — ' + LAB.num(val) + (parts.length ? ': ' + parts.join(' · ') : '') + '.');
            return;
          }
          tries++;
          var got = F.digits(ans, rods), idx = -1;
          for (var j = rods - 1; j >= 0; j--) if (want[j] !== got[j]) { idx = j; break; }
          ab.highlight(idx);
          var msg = '<b>' + T('لأ، الرقم مش ' + LAB.num(ans) + '.', 'Not quite — the number is not ' + ans + '.') + '</b> ';
          if (idx >= 0) {
            msg += T('أول خانة مختلفة: <b>' + LAB.pick(M.placeName(idx)) + '</b> — المعداد بيقول <b>' + want[idx] +
              '</b> وإنت قلت <b>' + got[idx] + '</b>. ' + F.rodDesc(kind, want[idx]),
              'First different place: <b>' + LAB.pick(M.placeName(idx)) + '</b> — the abacus reads <b>' + want[idx] +
              '</b>, you said <b>' + got[idx] + '</b>. ' + F.rodDesc(kind, want[idx]));
          }
          if (tries >= 2) msg += T('<br>فاكر: خرزة السماء لوحدها = 5، وكل خرزة أرض = 1.',
                                   '<br>Remember: the heaven bead alone is 5, each earth bead is 1.');
          api.say('bad', msg);
        }
      }
    };
  };

  // ---------- محطة ضبط ----------
  F.set = function (o) {
    return {
      num: o.num, cat: o.cat || 'read', title: o.title, sub: o.sub, brief: o.brief, fact: o.fact, src: o.src,
      mount: function (api) {
        var kind = o.kind || 'soroban', rods = o.rods || 5;
        var seq = o.targets ? o.targets.slice() : [{ value: typeof o.target === 'function' ? o.target() : o.target }];
        var si = 0;
        var ab = AB.make(api.stageHost, { kind: kind, rods: rods });
        api.cleanup(function () { ab.destroy(); });
        if (o.initValue) ab.setValue(o.initValue);
        var attempts = 0, done = false;

        function paint() {
          var t = seq[si];
          var html = t.task ? LAB.pick(t.task)
            : T('اضبط المعداد على <span class="big">' + LAB.num(t.value) + '</span>',
                'Set the abacus to <span class="big">' + t.value + '</span>');
          if (seq.length > 1) html += '<div class="progress"><i style="width:' + Math.round(100 * si / seq.length) + '%"></i></div>' +
            '<div class="src">' + T('هدف ' + LAB.num(si + 1) + ' من ' + LAB.num(seq.length), 'Goal ' + (si + 1) + ' of ' + seq.length) + '</div>';
          api.task(html);
        }
        paint();
        api.say('', T('حرّك الخرزات بالماوس أو بالإصبع. المحطة بتتحقق لوحدها أول ما الرقم يبقى صح.',
                       'Move the beads with the mouse or a finger. The station checks itself the moment the number is right.'));

        LAB.ui.button(api.panel, { label: { ar: 'تحقّق / مساعدة', en: 'Check / hint' }, kind: 'primary', onclick: hint });
        LAB.ui.button(api.panel, { label: { ar: 'امسح المعداد', en: 'Clear' }, onclick: function () { ab.reset(); api.say('', T('المعداد اتفضّى.', 'Cleared.')); } });
        if (seq.length === 1) {
          LAB.ui.button(api.panel, { label: { ar: 'هدف جديد', en: 'New target' }, onclick: function () { LAB.remount(); } });
        }

        ab.onChange = function (v) {
          if (done) return;
          var t = seq[si];
          if (v === t.value) {
            attempts = 0;
            if (si < seq.length - 1) {
              api.say('ok', '<b>' + T('صح', 'Correct') + '</b> — ' + LAB.num(v) + '. ' + (t.ok ? LAB.pick(t.ok) : ''));
              si++; paint();
            } else {
              done = true;
              api.say('ok', '<b>' + T('تم', 'Done') + '</b> — ' + LAB.num(v) + '. ' + (t.ok ? LAB.pick(t.ok) : T('الهدف اتحقق.', 'Goal reached.')));
            }
          }
        };

        function hint() {
          var t = seq[si], cur = ab.value();
          if (cur === t.value) { api.say('ok', T('الرقم صح بالفعل.', 'It is already right.')); return; }
          attempts++;
          var want = F.digits(t.value, rods), got = F.digits(cur, rods), idx = -1;
          for (var i = rods - 1; i >= 0; i--) if (want[i] !== got[i]) { idx = i; break; }
          ab.highlight(idx);
          var how = '';
          if (idx >= 0) {
            var d = want[idx] - got[idx];
            if (d > 0) how = (d >= 5 ? AB.moveText('heaven', 1) : '') + (d - (d >= 5 ? 5 : 0) ? (d >= 5 ? ' + ' : '') + AB.moveText('earth', d - (d >= 5 ? 5 : 0)) : '');
            else how = AB.moveText('earth', d);
          }
          var msg = T('المطلوب <b>' + LAB.num(t.value) + '</b>. ', 'Target is <b>' + t.value + '</b>. ');
          if (idx >= 0) {
            msg += T('عمود <b>' + LAB.pick(M.placeName(idx)) + '</b> عليه <b>' + got[idx] + '</b> والمطلوب <b>' + want[idx] +
              '</b> → ' + how + '. ', 'The <b>' + LAB.pick(M.placeName(idx)) + '</b> rod holds <b>' + got[idx] +
              '</b> and needs <b>' + want[idx] + '</b> → ' + how + '. ');
          }
          if (attempts >= 2 && o.hint) msg += LAB.pick(o.hint);
          api.say('hint', msg);
        }
      }
    };
  };

  // ---------- محطة اختيار ----------
  F.choose = function (o) {
    return {
      num: o.num, cat: o.cat || 'read', title: o.title, sub: o.sub, brief: o.brief, fact: o.fact, src: o.src,
      mount: function (api) {
        var kind = o.kind || 'soroban', rods = o.rods || 4;
        var val = typeof o.value === 'function' ? o.value() : o.value;
        var ab = AB.make(api.stageHost, { kind: kind, rods: rods, enabled: false });
        if (val != null) ab.setValue(val);
        api.cleanup(function () { ab.destroy(); });
        if (o.after) o.after(api, ab, val);
        api.task(LAB.pick(o.question));
        api.say('', T('اختار إجابة من اللي تحت.', 'Pick one answer below.'));
        var answered = false;
        o.options.forEach(function (op) {
          LAB.ui.button(api.panel, {
            label: op.label, onclick: function () {
              if (answered) return;
              if (op.correct) { answered = true; api.say('ok', '<b>' + T('صح', 'Correct') + '</b> — ' + LAB.pick(op.why)); }
              else api.say('bad', '<b>' + T('مش صح', 'Not right') + '</b> — ' + LAB.pick(op.why));
            }
          });
        });
      }
    };
  };

  // ---------- محطة خطوات (جمع/طرح بخطة حقيقية) ----------
  F.coach = function (o) {
    return {
      num: o.num, cat: o.cat || 'direct', title: o.title, sub: o.sub, brief: o.brief, fact: o.fact, src: o.src,
      mount: function (api) {
        var kind = o.kind || 'soroban', rods = o.rods || 4;
        var a = typeof o.a === 'function' ? o.a() : o.a;
        var b = typeof o.b === 'function' ? o.b() : o.b;
        var op = o.op || 'add';
        var start = o.startAt != null ? o.startAt : a;
        var ab = AB.make(api.stageHost, { kind: kind, rods: rods });
        api.cleanup(function () { ab.destroy(); });
        ab.setValue(start);

        var plan = M.planNumber(kind, M.stateFromValue(kind, start, rods), b, op);
        if (!plan.ok) { api.say('bad', T('الخطة مش ممكنة على المعداد ده.', 'This plan does not fit the abacus.')); return; }
        var total = op === 'add' ? a + b : a - b;

        var steps = plan.steps.map(function (s) {
          var rl = M.ruleLabel(s.rule);
          var txt = (op === 'add' ? T('أضف ', 'add ') : T('اطرح ', 'subtract ')) + LAB.num(s.digit) + T(' على ', ' on ') +
            LAB.pick(M.placeName(s.rod));
          return { moves: s.moves, text: txt, rule: rl };
        });
        LAB.lastSteps = steps; // خطاف للاختبار الآلي: test/drive.mjs بينفّذ الخطوات دي
        var stepUI = LAB.ui.steps(api.panel, steps);
        stepUI.set(0);
        var live = LAB.ui.readout(api.panel, { ar: 'المعداد دلوقتي', en: 'The abacus now' });
        live.set([[LAB.t('القيمة', 'Value'), LAB.num(ab.value())]]);
        ab.onChange = function (v) { live.set([[LAB.t('القيمة', 'Value'), LAB.num(v)]]); };

        api.task(T('<span class="big ltr">' + a + (op === 'add' ? ' + ' : ' − ') + b + ' = ?</span>',
                   '<span class="big ltr">' + a + (op === 'add' ? ' + ' : ' − ') + b + ' = ?</span>') +
                 '<div class="src">' + T('ابدأ من ' + LAB.num(start) + ' على المعداد، ونفّذ الخطوات بالترتيب.',
                   'Start from ' + start + ' on the abacus and do the steps in order.') + '</div>');

        var coach = new AB.Coach({
          ab: ab,
          steps: steps,
          onStep: function (i) { stepUI.set(i); },
          onDone: function () {
            stepUI.set(steps.length);
            if (ab.value() === total) api.say('ok', '<b>' + T('تم', 'Done') + '</b> — ' + LAB.num(ab.value()) + '. ' + T('الناتج صح.', 'Correct result.'));
            else api.say('bad', T('الخطوات خلصت لكن المعداد بيقول ' + LAB.num(ab.value()) + ' مش ' + LAB.num(total) + '.',
                                  'Steps finished but the abacus reads ' + ab.value() + ', not ' + total + '.'));
          },
          onWrong: function (i, mv, fix) {
            var msg = T('<b>حركة مش في الخطوة ' + LAB.num(i + 1) + '.</b> ', '<b>That move is not step ' + (i + 1) + '.</b> ');
            if (fix) msg += T('الخطوة ' + LAB.num(i + 1) + ' محتاجة: <b>' + fix.text + '</b> على ' + LAB.pick(M.placeName(fix.rod)) + '.',
                             'Step ' + (i + 1) + ' needs: <b>' + fix.text + '</b> on the ' + LAB.pick(M.placeName(fix.rod)) + ' rod.');
            api.say('bad', msg);
          },
          onOrder: function (i, j, mv) {
            api.say('hint', T('الحركة دي بتاعة الخطوة ' + LAB.num(j + 1) + '، وإحنا لسه في ' + LAB.num(i + 1) + '.',
                              'That move belongs to step ' + (j + 1) + '; we are still on step ' + (i + 1) + '.'));
          }
        });
        api.cleanup(function () { ab.onMove = null; });

        LAB.ui.button(api.panel, { label: { ar: 'ورّيني الخطوة', en: 'Show me' }, onclick: function () { coach.showStep(); } });
        LAB.ui.button(api.panel, { label: { ar: 'من الأول', en: 'Restart' }, onclick: function () { LAB.remount(); } });
        api.say('', T('ابدأ من الرقم اللي على المعداد. لو غلطت، المحطة هتقول لك الخطوة الكام وإيه المطلوب فيها.',
                       'Start from the number already on the abacus. If you slip, the station names the step and what it needs.'));
      }
    };
  };
})();


// ---------- محطة خطوات متعددة المصطلحات (ضرب وقسمة) ----------
// o.terms: [{value, op:'add'|'sub', why:{ar,en}}] — بتتجمّع كلها في خطة واحدة،
// وكل مصطلح ليه سببه المكتوب (مثال: 3 × 4 = 12).
(function () {
  var M = window.M, AB = window.AB, LAB = window.LAB;
  var T = function (ar, en) { return LAB.t(ar, en); };
  var F = LAB.f;

  F.seq = function (o) {
    return {
      num: o.num, cat: o.cat, title: o.title, sub: o.sub, brief: o.brief, fact: o.fact, src: o.src,
      mount: function (api) {
        var kind = o.kind || 'soroban', rods = o.rods || 6;
        var start = o.start || 0;
        var ab = AB.make(api.stageHost, { kind: kind, rods: rods });
        api.cleanup(function () { ab.destroy(); });
        ab.setValue(start);
        var state = M.stateFromValue(kind, start, rods);
        var steps = [], ok = true;
        o.terms.forEach(function (term) {
          var plan = M.planNumber(kind, state, term.value, term.op);
          if (!plan.ok) { ok = false; return; }
          plan.steps.forEach(function (st, i) {
            steps.push({
              moves: st.moves,
              text: (i === 0 ? LAB.pick(term.why) : T('كمّل نفس الناتج', 'finish the same product')) +
                    ' — ' + (term.op === 'add' ? T('أضف ', 'add ') : T('اطرح ', 'subtract ')) + LAB.num(term.value) +
                    T(' على ', ' on ') + LAB.pick(M.placeName(st.rod)),
              rule: M.ruleLabel(st.rule)
            });
          });
          state = plan.state;
        });
        if (!ok) { api.say('bad', T('الخطة مش ممكنة على المعداد ده.', 'This plan does not fit the abacus.')); return; }
        var total = o.total != null ? o.total : M.value(kind, state);

        api.task(o.task || T('<span class="big ltr">' + LAB.pick(o.expr) + '</span>', '<span class="big ltr">' + LAB.pick(o.expr) + '</span>') +
          '<div class="src">' + LAB.pick(o.taskNote || { ar: '', en: '' }) + '</div>');

        LAB.lastSteps = steps; // خطاف للاختبار الآلي: test/drive.mjs بينفّذ الخطوات دي
        var stepUI = LAB.ui.steps(api.panel, steps);
        stepUI.set(0);
        var live = LAB.ui.readout(api.panel, { ar: 'المعداد دلوقتي', en: 'The abacus now' });
        live.set([[T('القيمة', 'Value'), LAB.num(ab.value())]]);
        ab.onChange = function (v) { live.set([[T('القيمة', 'Value'), LAB.num(v)]]); };

        var coach = new AB.Coach({
          ab: ab, steps: steps,
          onStep: function (i) { stepUI.set(i); },
          onDone: function () {
            stepUI.set(steps.length);
            if (ab.value() === total) api.say('ok', '<b>' + T('تم', 'Done') + '</b> — ' + LAB.num(ab.value()) + '. ' + T('الناتج صح.', 'Correct result.'));
            else api.say('bad', T('الخطوات خلصت والمعداد بيقول ' + LAB.num(ab.value()) + ' مش ' + LAB.num(total) + '.',
                                  'Steps finished and the abacus reads ' + ab.value() + ', not ' + total + '.'));
          },
          onWrong: function (i, mv, fix) {
            var msg = T('<b>حركة مش في الخطوة ' + LAB.num(i + 1) + '.</b> ', '<b>That move is not step ' + (i + 1) + '.</b> ');
            if (fix) msg += T('المطلوب: <b>' + fix.text + '</b> على ' + LAB.pick(M.placeName(fix.rod)) + '.',
                             'Needed: <b>' + fix.text + '</b> on the ' + LAB.pick(M.placeName(fix.rod)) + ' rod.');
            api.say('bad', msg);
          },
          onOrder: function (i, j) {
            api.say('hint', T('الحركة دي بتاعة الخطوة ' + LAB.num(j + 1) + '، وإحنا في ' + LAB.num(i + 1) + '.',
                              'That move belongs to step ' + (j + 1) + '; we are on step ' + (i + 1) + '.'));
          }
        });
        api.cleanup(function () { ab.onMove = null; });
        LAB.ui.button(api.panel, { label: { ar: 'ورّيني الخطوة', en: 'Show me' }, onclick: function () { coach.showStep(); } });
        LAB.ui.button(api.panel, { label: { ar: 'من الأول', en: 'Restart' }, onclick: function () { LAB.remount(); } });
        api.say('', LAB.pick(o.hint || { ar: 'ابدأ من الرقم اللي على المعداد ونفّذ الخطوات بالترتيب.', en: 'Start from the number on the abacus and follow the steps.' }));
      }
    };
  };

  // ---------- محطة الجذور ----------
  // بتعرض سجل الجذر (خانة خانة) جنب المعداد، والطالب بينفّذ الطرح اللي بيبني الجذر.
  F.root = function (o) {
    return {
      num: o.num, cat: 'root', title: o.title, sub: o.sub, brief: o.brief, fact: o.fact, src: o.src,
      mount: function (api) {
        var kind = o.kind || 'soroban', rods = o.rods || 7;
        var n = o.n;
        var plan = o.order === 3 ? M.cbrtPlan(n) : M.sqrtPlan(n);
        var ab = AB.make(api.stageHost, { kind: kind, rods: rods });
        api.cleanup(function () { ab.destroy(); });
        ab.setValue(n);
        var state = M.stateFromValue(kind, n, rods);
        var steps = [];
        var rootDigits = [];
        plan.subs.forEach(function (sub, i) {
          var p = M.planNumber(kind, state, sub.amount, 'sub');
          if (!p.ok) return;
          p.steps.forEach(function (st, j) {
            steps.push({
              moves: st.moves,
              text: (j === 0
                ? T('خانة الجذر ' + LAB.num(sub.digit) + ': اطرح ' + LAB.num(sub.amount) + ' (' + LAB.fx(sub.formula) + ')',
                    'root digit ' + sub.digit + ': subtract ' + sub.amount + ' (' + sub.formula + ')')
                : T('كمّل الطرح', 'finish the subtraction')) + ' — ' + LAB.pick(M.placeName(st.rod)),
              rule: M.ruleLabel(st.rule)
            });
          });
          state = p.state;
          rootDigits.push(sub.digit);
        });

        // سجل الجذر: بيكشف خانة جديدة كل ما مجموعة الطرح بتخلص
        var subEnds = [], acc = 0;
        (function () {
          var st2 = M.stateFromValue(kind, n, rods);
          plan.subs.forEach(function (sub) {
            var p = M.planNumber(kind, st2, sub.amount, 'sub');
            acc += p.steps.length;
            subEnds.push(acc);
            st2 = p.state;
          });
        })();
        var rootBox = LAB.el('div', 'ctl');
        rootBox.innerHTML = '<div class="ctl-head"><span class="ctl-label">' + T('سجل الجذر', 'Root register') +
          '</span><span class="ctl-val" id="rootVal">—</span></div>';
        api.panel.appendChild(rootBox);
        function paintRoot(completedSteps) {
          var shown = 0;
          for (var i = 0; i < subEnds.length; i++) if (completedSteps >= subEnds[i]) shown = i + 1;
          rootBox.querySelector('#rootVal').innerHTML = shown
            ? LAB.num(rootDigits.slice(0, shown).join('')) : '—';
        }

        api.task(T('<span class="big ltr">' + (o.order === 3 ? '∛' : '√') + LAB.num(n) + ' = ?</span>',
                   '<span class="big ltr">' + (o.order === 3 ? '∛' : '√') + n + ' = ?</span>') +
                 '<div class="src">' + LAB.pick(o.taskNote || { ar: '', en: '' }) + '</div>');

        LAB.lastSteps = steps; // خطاف للاختبار الآلي: test/drive.mjs بينفّذ الخطوات دي
        LAB.lastSteps = steps;
        var stepUI = LAB.ui.steps(api.panel, steps);
        stepUI.set(0);
        var live = LAB.ui.readout(api.panel, { ar: 'المعداد دلوقتي', en: 'The abacus now' });
        live.set([[T('القيمة', 'Value'), LAB.num(ab.value())]]);

        var coach = new AB.Coach({
          ab: ab, steps: steps,
          onStep: function (i) { stepUI.set(i); paintRoot(i); },
          onDone: function () {
            stepUI.set(steps.length);
            paintRoot(steps.length);
            if (ab.value() === 0) api.say('ok', '<b>' + T('تم', 'Done') + '</b> — ' + LAB.num(n) + T(' وصلت للصفر، والجذر ', ' reached zero, so the root is ') + LAB.num(plan.root) + '.');
            else api.say('hint', T('فاضل ' + LAB.num(ab.value()) + ' على المعداد — راجع الخطوات.', ab.value() + ' is left on the abacus — check the steps.'));
          },
          onWrong: function (i, mv, fix) {
            var msg = T('<b>حركة مش في الخطوة ' + LAB.num(i + 1) + '.</b> ', '<b>That move is not step ' + (i + 1) + '.</b> ');
            if (fix) msg += T('المطلوب: <b>' + fix.text + '</b>.', 'Needed: <b>' + fix.text + '</b>.');
            api.say('bad', msg);
          },
          onOrder: function (i, j) { api.say('hint', T('دي بتاعة الخطوة ' + LAB.num(j + 1) + '.', 'That belongs to step ' + (j + 1) + '.')); }
        });
        api.cleanup(function () { ab.onMove = null; });
        ab.onChange = function (v) { live.set([[T('القيمة', 'Value'), LAB.num(v)]]); };
        LAB.ui.button(api.panel, { label: { ar: 'ورّيني الخطوة', en: 'Show me' }, onclick: function () { coach.showStep(); } });
        LAB.ui.button(api.panel, { label: { ar: 'من الأول', en: 'Restart' }, onclick: function () { LAB.remount(); } });
        paintRoot(0);
        api.say('', LAB.pick(o.hint || { ar: 'نفّذ الطرح خطوة خطوة؛ أول ما المعداد يوصل صفر، الجذر هو اللي في السجل.', en: 'Do the subtractions step by step; when the abacus reaches zero, the register holds the root.' }));
      }
    };
  };
})();


// ---------- محطة الأعداد المتلألئة (Flash Anzan) ----------
(function () {
  var LAB = window.LAB;
  var T = function (ar, en) { return LAB.t(ar, en); };
  var F = LAB.f;

  F.anzan = function (o) {
    return {
      num: o.num, cat: o.cat || 'mental', title: o.title, sub: o.sub, brief: o.brief, fact: o.fact, src: o.src,
      mount: function (api) {
        var numbers = o.numbers();
        var total = numbers.reduce(function (a, b) { return a + b; }, 0);
        var stage = api.stageHost;
        stage.style.minHeight = '150px';
        stage.style.display = 'grid';
        stage.style.placeItems = 'center';
        var big = document.createElement('div');
        big.className = 'flash';
        big.style.position = 'static';
        big.style.fontSize = 'clamp(34px,7vw,64px)';
        stage.appendChild(big);

        var kp = null, idx = 0, started = false;
        api.task(T('استعد…', 'Get ready…'));
        api.say('', T('الأرقام هتظهر واحد ورا التاني. اجمعهم في دماغك — متكتبش حاجة لحد ما يخلصوا.',
                       'The numbers appear one at a time. Add them mentally — write nothing until they finish.'));

        function showNext() {
          if (idx >= numbers.length) { askAnswer(); return; }
          var n = numbers[idx++];
          big.textContent = n;
          big.style.opacity = '1';
          api.task(T('الرقم ' + LAB.num(idx) + ' من ' + LAB.num(numbers.length), 'Number ' + idx + ' of ' + numbers.length));
          setTimeout(function () {
            big.style.opacity = '0.15';
            setTimeout(showNext, o.gap || 180);
          }, o.interval || 1200);
        }

        function askAnswer() {
          big.textContent = '?';
          big.style.opacity = '1';
          api.task(T('الناتج كام؟', 'What is the total?'));
          kp = LAB.ui.keypad(api.panel, {});
          LAB.ui.button(api.panel, {
            label: { ar: 'تحقّق', en: 'Check' }, kind: 'primary', onclick: function () {
              var ans = parseInt(kp.value, 10);
              if (isNaN(ans)) { api.say('hint', T('اكتب الناتج.', 'Type the total.')); return; }
              if (ans === total) api.say('ok', '<b>' + T('صح', 'Correct') + '</b> — ' + LAB.num(total) + '. ' + LAB.pick(o.ok || { ar: '', en: '' }));
              else api.say('bad', T('الناتج ' + LAB.num(total) + ' مش ' + LAB.num(ans) + '. الأرقام كانت: ', 'The total is ' + total + ', not ' + ans + '. The numbers were: ') + numbers.join(' + ') + '.');
            }
          });
          LAB.ui.button(api.panel, { label: { ar: 'جرّب أرقام تانية', en: 'New numbers' }, onclick: function () { LAB.remount(); } });
        }

        LAB.ui.button(api.panel, {
          label: { ar: 'ابدأ', en: 'Start' }, kind: 'primary', onclick: function () {
            if (started) return;
            started = true;
            showNext();
          }
        });
      }
    };
  };

  // ---------- محطة تدريب موقوت ----------
  F.drill = function (o) {
    return {
      num: o.num, cat: o.cat || 'timed', title: o.title, sub: o.sub, brief: o.brief, fact: o.fact, src: o.src,
      mount: function (api) {
        var seconds = o.time || 60;
        var score = 0, asked = 0, left = seconds, task = null, running = false, timer = null;
        var kp = LAB.ui.keypad(api.panel, {});
        var status = LAB.ui.readout(api.panel, { ar: 'الحالة', en: 'Status' });

        function paint() {
          status.set([
            [T('الوقت', 'Time'), LAB.num(left) + ' s'],
            [T('صح', 'Right'), LAB.num(score)],
            [T('اتسألت', 'Asked'), LAB.num(asked)]
          ]);
        }
        function nextTask() {
          task = o.make(score);
          api.task('<span class="big ltr">' + task.expr + ' = ?</span>' +
            '<div class="src">' + LAB.pick(o.note || { ar: '', en: '' }) + '</div>');
          kp.clear();
        }
        function finish() {
          running = false;
          clearInterval(timer);
          api.say(score >= (o.pass || 10) ? 'ok' : 'hint',
            '<b>' + T('خلص الوقت', 'Time up') + '</b> — ' + LAB.num(score) + T(' صح من ', ' right out of ') + LAB.num(asked) + '. ' +
            (score >= (o.pass || 10) ? T('مستوى كويس، جرّب أسرع.', 'Good level — try faster.') : T('كرّر التدريب، السرعة بتيجي بالتكرار.', 'Run it again; speed comes with repetition.')));
          LAB.ui.button(api.panel, { label: { ar: 'من الأول', en: 'Restart' }, kind: 'primary', onclick: function () { LAB.remount(); } });
        }
        function submit() {
          if (!running) return;
          var ans = parseInt(kp.value, 10);
          if (isNaN(ans)) return;
          asked++;
          if (ans === task.answer) { score++; api.say('ok', '<b>' + T('صح', 'Right') + '</b> ' + LAB.num(task.answer) + ' ✓'); }
          else api.say('bad', T('الناتج ' + LAB.num(task.answer) + '.', 'The answer is ' + task.answer + '.'));
          paint();
          nextTask();
        }
        LAB.ui.button(api.panel, {
          label: { ar: 'ابدأ التدريب', en: 'Start the drill' }, kind: 'primary', onclick: function (b) {
            if (running) return;
            running = true; left = seconds; score = 0; asked = 0;
            paint(); nextTask();
            b.disable(true);
            timer = setInterval(function () {
              left--;
              paint();
              if (left <= 0) finish();
            }, 1000);
            api.cleanup(function () { clearInterval(timer); });
          }
        });
        LAB.ui.button(api.panel, { label: { ar: 'إرسال الإجابة', en: 'Submit answer' }, onclick: submit });
        api.task(T('اضغط «ابدأ التدريب» لما تكون جاهز.', 'Press "Start the drill" when you are ready.'));
        api.say('', LAB.pick(o.hint || { ar: 'اكتب الناتج بلوحة الأرقام واضغط إرسال. الوقت بيبدأ أول ما تدوس ابدأ.',
                                        en: 'Type the answer on the keypad and submit. The clock starts when you press start.' }));
        paint();
      }
    };
  };
})();

// ==========================================================================
// مصادر مشتركة: السطر اللي يظهر تحت كل محطة. الروابط الكاملة في SOURCES.md.
// ==========================================================================
(function () {
  var LAB = window.LAB;
  LAB.SRC = {
    beads: { ar: 'Wikibooks: Using an Abacus — قيم الخرزات والقواعد 1/2/3',
             en: 'Wikibooks: Using an Abacus — bead values and rules 1/2/3' },
    soroban: { ar: 'Wikipedia: Soroban — خرزة سماء واحدة و4 أرض',
               en: 'Wikipedia: Soroban — 1 heaven bead + 4 earth beads' },
    suanpan: { ar: 'Wikipedia: Suanpan — خرزتين سماء و5 أرض والخرزة المعلّقة',
               en: 'Wikipedia: Suanpan — 2 heaven + 5 earth, and the suspended bead' },
    patterns: { ar: 'Soroban Technology Lab: أنماط حركة الخرزات الستة',
                en: 'Soroban Technology Lab: the six bead-movement patterns' },
    schoty: { ar: 'NPS: Teacher’s Guide to the Russian Abacus (S’chyoty)',
              en: 'NPS: Teacher’s Guide to the Russian Abacus (S’chyoty)' },
    roman: { ar: 'Wikipedia: Roman abacus — أخاديد 4 و1',
              en: 'Wikipedia: Roman abacus — 4 + 1 grooves' },
    chisanbop: { ar: 'Wikipedia: Chisanbop — الأصابع كعداد',
                 en: 'Wikipedia: Chisanbop — fingers as an abacus' },
    anzan: { ar: 'Wikipedia: Mental abacus — تصوّر المعداد (Flash Anzan)',
             en: 'Wikipedia: Mental abacus — visualising the soroban (Flash Anzan)' },
    sqrt: { ar: 'Tochio: Computation on the Soroban — استخراج الجذر التربيعي',
            en: 'Tochio: Computation on the Soroban — extracting square root' },
    cbrt: { ar: 'طريقة ' + LAB.fx('3a²d + 3ad² + d³') + ' لاستخراج الجذر التكعيبي',
            en: 'the (3a²d + 3ad² + d³) method for cube roots' },
    bases: { ar: 'السوانبان للنظام الستة عشري (خانة لحد 15)',
             en: 'the suanpan for hexadecimal (a rod up to 15)' }
  };
})();

// ---------- محطة عدّ ----------
// المعداد بيبدأ من رقم، والطالب بيعدّ لحد رقم تاني بخطوة ثابتة. الخطوة الواحدة
// ممكن تتكوّن من أكتر من حركة (صديق الخمسة حركتين، صديق العشرة حركتين على عمودين)،
// فالمحطة بتعتبر أي حالة وسيطة على مسار الخطة «صح لسه»، ومابتقولش غلط غير لما
// الحالة تخرج عن المسار فعلًا.
(function () {
  var M = window.M, AB = window.AB, LAB = window.LAB;
  var T = function (ar, en) { return LAB.t(ar, en); };
  var F = LAB.f;

  function key(st) { return st.map(function (r) { return r.h + ':' + r.e; }).join('|'); }

  // كل الحالات اللي ممكن تعدّي عليها الخطة لو الطالب نفّذ حركاتها بأي ترتيب.
  function pathStates(kind, start, moves) {
    var seen = {};
    var used = moves.map(function () { return false; });
    function rec(state) {
      seen[key(state)] = true;
      for (var i = 0; i < moves.length; i++) {
        if (used[i]) continue;
        used[i] = true;
        rec(M.applyMoves(kind, state, [moves[i]]));
        used[i] = false;
      }
    }
    if (moves.length <= 6) rec(start);
    else seen[key(M.applyMoves(kind, start, moves))] = true;
    return seen;
  }

  F.count = function (o) {
    return {
      num: o.num, cat: o.cat || 'count', title: o.title, sub: o.sub, brief: o.brief, fact: o.fact, src: o.src,
      mount: function (api) {
        var kind = o.kind || 'soroban', rods = o.rods || 4;
        var step = o.step || 1, from = o.from, to = o.to;
        var seq = [];
        if (step > 0) { for (var v = from; v <= to; v += step) seq.push(v); }
        else { for (var w = from; w >= to; w += step) seq.push(w); }
        var idx = 0, done = false;
        var ab = AB.make(api.stageHost, { kind: kind, rods: rods });
        api.cleanup(function () { ab.destroy(); });
        ab.setValue(from);
        var confirmed = ab.getState();
        var path = null, planMoves = [];

        function buildPath() {
          var want = seq[idx + 1];
          if (want == null) { path = null; return; }
          var cur = seq[idx];
          var plan = M.planNumber(kind, confirmed, Math.abs(want - cur), want > cur ? 'add' : 'sub');
          planMoves = [];
          if (plan.ok) plan.steps.forEach(function (st) { st.moves.forEach(function (m) { planMoves.push(m); }); });
          path = pathStates(kind, confirmed, planMoves);
        }

        function paint() {
          var next = seq[idx + 1];
          var html = T('عدّ من <span class="big">' + LAB.num(from) + '</span> لـ <span class="big">' + LAB.num(to) + '</span>' +
            (step === 1 ? '' : step === -1 ? T(' بالعكس', ' counting down') : T(' بخطوة ' + LAB.num(Math.abs(step)), ' in steps of ' + Math.abs(step))),
            'Count from <span class="big">' + from + '</span> to <span class="big">' + to + '</span>' +
            (step === 1 ? '' : step === -1 ? ' counting down' : ' in steps of ' + Math.abs(step)));
          if (!done && next != null) html += T('<div class="src">الرقم اللي بعده: <b>' + LAB.num(next) + '</b></div>',
                                               '<div class="src">Next number: <b>' + next + '</b></div>');
          html += '<div class="progress"><i style="width:' + Math.round(100 * idx / Math.max(1, seq.length - 1)) + '%"></i></div>' +
                  '<div class="src">' + T('تقدّمت ' + LAB.num(idx) + ' من ' + LAB.num(seq.length - 1) + ' خطوة',
                                           idx + ' of ' + (seq.length - 1) + ' steps done') + '</div>';
          api.task(html);
        }
        buildPath();
        paint();
        api.say('', T('المعداد على ' + LAB.num(from) + '. حرّك الخرزات لتعمل الرقم اللي بعده، خطوة خطوة.',
                       'The abacus shows ' + from + '. Move beads to make the next number, one step at a time.'));

        ab.onChange = function (v) {
          if (done) return;
          var want = seq[idx + 1];
          if (v === want) {
            idx++;
            confirmed = ab.getState();
            if (idx >= seq.length - 1) {
              done = true;
              path = null;
              api.say('ok', '<b>' + T('خلصت', 'Done') + '</b> — ' + LAB.num(v) + '. ' + (o.ok ? LAB.pick(o.ok) : ''));
              paint();
              return;
            }
            buildPath();
            var msg = '<b>' + LAB.num(v) + '</b> ✓';
            if (o.milestones && o.milestones[v]) msg += ' ' + LAB.pick(o.milestones[v]);
            api.say('ok', msg);
            paint();
            return;
          }
          // لسه في نص الخطوة؟ (مثال: 4 → 5 بتحتاج خرزة سماء وبعدها شيل أربع خرزات)
          if (path && path[key(ab.getState())]) {
            api.say('hint', T('كمّل — إنت في نص الخطوة، والمطلوب ' + LAB.num(want) + '.', 'Keep going — you are mid-step, target is ' + want + '.'));
            return;
          }
          var diff = v - want;
          var msg = '<b>' + T('المعداد بقى ' + LAB.num(v) + '، والمطلوب ' + LAB.num(want) + '.',
                              'The abacus reads ' + v + ', but the next number is ' + want + '.') + '</b> ';
          msg += diff > 0
            ? T('عدّيت الرقم بـ ' + LAB.num(diff) + '. ', 'You went ' + diff + ' past it. ')
            : T('ناقص ' + LAB.num(-diff) + '. ', 'You are ' + (-diff) + ' short. ');
          if (planMoves.length) {
            var first = planMoves[0];
            msg += T('الحركة المطلوبة: ' + AB.moveText(first.part, first.delta) + ' على ' + LAB.pick(M.placeName(first.rod)) + '.',
                     'The move you need: ' + AB.moveText(first.part, first.delta) + ' on the ' + LAB.pick(M.placeName(first.rod)) + '.');
          }
          api.say('bad', msg);
        };

        LAB.ui.button(api.panel, {
          label: { ar: 'إيه الحركة الجاية؟', en: 'What is the next move?' }, kind: 'primary',
          onclick: function () {
            var want = seq[idx + 1];
            if (want == null) return;
            if (ab.value() === want) { api.say('ok', T('إنت عند الرقم الصح.', 'You are already there.')); return; }
            if (!planMoves.length) { api.say('hint', T('المطلوب ' + LAB.num(want) + '.', 'Target is ' + want + '.')); return; }
            var moves = planMoves.map(function (m) {
              return LAB.pick(M.placeName(m.rod)) + ': ' + AB.moveText(m.part, m.delta);
            });
            api.say('hint', T('عشان توصل لـ <b>' + LAB.num(want) + '</b>: ', 'To reach <b>' + want + '</b>: ') + moves.join(' · '));
          }
        });
        LAB.ui.button(api.panel, { label: { ar: 'من الأول', en: 'Restart' }, onclick: function () { LAB.remount(); } });
      }
    };
  };
})();
// مصادر مشتركة: السطر اللي يظهر تحت كل محطة. الروابط الكاملة في SOURCES.md.
// ==========================================================================
(function () {
  var LAB = window.LAB;
  LAB.SRC = {
    beads: { ar: 'Wikibooks: Using an Abacus — قيم الخرزات والقواعد 1/2/3',
             en: 'Wikibooks: Using an Abacus — bead values and rules 1/2/3' },
    soroban: { ar: 'Wikipedia: Soroban — خرزة سماء واحدة و4 أرض',
               en: 'Wikipedia: Soroban — 1 heaven bead + 4 earth beads' },
    suanpan: { ar: 'Wikipedia: Suanpan — خرزتين سماء و5 أرض والخرزة المعلّقة',
               en: 'Wikipedia: Suanpan — 2 heaven + 5 earth, and the suspended bead' },
    patterns: { ar: 'Soroban Technology Lab: أنماط حركة الخرزات الستة',
                en: 'Soroban Technology Lab: the six bead-movement patterns' },
    schoty: { ar: 'NPS: Teacher’s Guide to the Russian Abacus (S’chyoty)',
              en: 'NPS: Teacher’s Guide to the Russian Abacus (S’chyoty)' },
    roman: { ar: 'Wikipedia: Roman abacus — أخاديد 4 و1',
              en: 'Wikipedia: Roman abacus — 4 + 1 grooves' },
    chisanbop: { ar: 'Wikipedia: Chisanbop — الأصابع كعداد',
                 en: 'Wikipedia: Chisanbop — fingers as an abacus' },
    anzan: { ar: 'Wikipedia: Mental abacus — تصوّر المعداد (Flash Anzan)',
             en: 'Wikipedia: Mental abacus — visualising the soroban (Flash Anzan)' },
    sqrt: { ar: 'Tochio: Computation on the Soroban — استخراج الجذر التربيعي',
            en: 'Tochio: Computation on the Soroban — extracting square root' },
    cbrt: { ar: 'طريقة ' + LAB.fx('3a²d + 3ad² + d³') + ' لاستخراج الجذر التكعيبي',
            en: 'the (3a²d + 3ad² + d³) method for cube roots' },
    bases: { ar: 'السوانبان للنظام الستة عشري (خانة لحد 15)',
             en: 'the suanpan for hexadecimal (a rod up to 15)' }
  };
})();
