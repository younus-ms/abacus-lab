// ==========================================================================
// Abacus Lab — حساب المعداد الخالص (بدون DOM): قيمة الخرزات، قواعد الجمع
// والطرح الحقيقية للسوروبان (القاعدة 1 مباشر، 2 صديق الخمسة، 3 صديق العشرة)،
// خطط الحل خطوة بخطوة، والجذور والتحويل بين الأنظمة.
// هذا الملف هو المرجع الحسابي: أي محطة تستخدمه ولا تعيد كتابة القواعد.
// ==========================================================================
(function (root) {
  'use strict';
  var M = {};

  // أنواع المعدادات: H عدد خرزات السماء (كل واحدة 5)، E عدد خرزات الأرض (كل واحدة 1).
  // سوروبان 1/4، سوانبان 2/5، الروماني 1/4 في أخاديد، الروسي (شوتي) بلا عارضة: 10 في السلك.
  M.KINDS = {
    soroban: { H: 1, E: 4, max: 9,  ar: 'سوروبان 1/4', en: 'soroban 1/4' },
    suanpan: { H: 2, E: 5, max: 15, ar: 'سوانبان 2/5', en: 'suanpan 2/5' },
    roman:   { H: 1, E: 4, max: 9,  ar: 'روماني 1/4',  en: 'Roman 1/4' },
    schoty:  { H: 0, E: 10, max: 10, ar: 'روسي شوتي', en: 'Russian schoty' }
  };
  M.kind = function (k) { return M.KINDS[k] || M.KINDS.soroban; };

  M.rodValue = function (kind, h, e) {
    var K = M.kind(kind);
    return (K.H ? 5 * h : 0) + e;
  };
  M.value = function (kind, state) {
    var v = 0;
    for (var i = state.length - 1; i >= 0; i--) v = v * 10 + M.rodValue(kind, state[i].h, state[i].e);
    return v;
  };
  M.digit = function (kind, rod) { return M.rodValue(kind, rod.h, rod.e); };

  // تحويل رقم إلى حالة خرزات على نوع معيّن. للأرقام 0..9 على سوروبان/روماني،
  // وللأرقام 0..15 على سوانبان (الخرزة الثانية في السماء تحمل 10).
  M.beadsFor = function (kind, d) {
    var K = M.kind(kind);
    var h = 0, e = d;
    if (K.H) {
      h = Math.floor(d / 5);
      // سوانبان: الخرزة الثانية في السماء تحمل 10، فالقيمة 15 = سماء 2 + أرض 5
      if (h > K.H) { h = K.H; }
      e = d - 5 * h;
      if (e > K.E || e < 0) return null;
    } else if (d > K.E) return null;
    return { h: h, e: e };
  };
  M.stateFromValue = function (kind, value, rods) {
    var st = [], v = Math.abs(Math.round(value));
    for (var i = 0; i < rods; i++) {
      var d = v % 10;
      v = Math.floor(v / 10);
      st.push(M.beadsFor(kind, d) || { h: 0, e: 0 });
    }
    return st;
  };
  M.copyState = function (st) { return st.map(function (r) { return { h: r.h, e: r.e }; }); };

  /* ---------------- القواعد الحقيقية ---------------- */
  // إضافة c (1..5) على عمود واحد باستخدام القاعدة 1 أو 2 فقط.
  M.addOnRod = function (kind, rod, c) {
    var K = M.kind(kind);
    if (c <= 0) return null;
    if (c <= 4) {
      if (rod.e + c <= K.E) return [{ part: 'earth', delta: c }];
      if (rod.h < K.H) return [{ part: 'heaven', delta: 1 }, { part: 'earth', delta: -(5 - c) }];
      return null;
    }
    if (c === 5) return rod.h < K.H ? [{ part: 'heaven', delta: 1 }] : null;
    // 6..9 = خرزة الخمسة + الباقي على الأرض (القاعدة 1 مع تفكيك الرقم)
    if (rod.h < K.H && rod.e + (c - 5) <= K.E) {
      return [{ part: 'heaven', delta: 1 }, { part: 'earth', delta: c - 5 }];
    }
    return null;
  };
  // طرح c (1..5) من عمود واحد باستخدام القاعدة 1 أو 2 فقط.
  M.subOnRod = function (kind, rod, c) {
    var K = M.kind(kind);
    if (c <= 0) return null;
    if (c <= 4) {
      if (rod.e >= c) return [{ part: 'earth', delta: -c }];
      if (rod.h >= 1) return [{ part: 'heaven', delta: -1 }, { part: 'earth', delta: 5 - c }];
      return null;
    }
    if (c === 5) return rod.h >= 1 ? [{ part: 'heaven', delta: -1 }] : null;
    if (rod.h >= 1 && rod.e >= c - 5) return [{ part: 'heaven', delta: -1 }, { part: 'earth', delta: -(c - 5) }];
    return null;
  };

  // إضافة c (1..9) على عمود مع ضمان إن الناتج < 10: لو c أكبر من 5 نفكّها 5 + الباقي.
  // تُستخدم في قاعدة صديق العشرة للطرح (نضيف المتمّم قبل الاستلاف).
  M.addExactOnRod = function (kind, rod, c) {
    var K = M.kind(kind);
    if (c <= 5) return M.addOnRod(kind, rod, c);
    if (rod.h < K.H && rod.e + (c - 5) <= K.E) return [{ part: 'heaven', delta: 1 }, { part: 'earth', delta: c - 5 }];
    return null;
  };
  // طرح c (1..9) من عمود بدون استلاف: لو c أكبر من 5 نشيل خرزة السماء والباقي من الأرض.
  M.subExactOnRod = function (kind, rod, c) {
    if (c <= 5) return M.subOnRod(kind, rod, c);
    if (rod.h >= 1 && rod.e >= c - 5) return [{ part: 'heaven', delta: -1 }, { part: 'earth', delta: -(c - 5) }];
    return null;
  };

  function tag(moves, rod) {
    return (moves || []).map(function (m) { return { rod: rod, part: m.part, delta: m.delta }; });
  }

  // خطة إضافة رقم d (1..9) على العمود r. ترجع {rule, moves} أو null لو مستحيل.
  // ترتيب قاعدة صديق العشرة: نطرح المتمّم أولًا ثم نضيف 10 على العمود اللي على الشمال،
  // وهو الترتيب اللي بتعلّمه مدارس السوروبان اليابانية (soroban-movie، مقالات sicorp).
  M.planAdd = function (kind, state, r, d) {
    var K = M.kind(kind), rod = state[r];
    if (!rod || d <= 0 || d > 9) return null;
    // القاعدة 1: الخرزات موجودة على نفس العمود
    if (d <= 4 && rod.e + d <= K.E) return { rule: 'direct', moves: tag([{ part: 'earth', delta: d }], r) };
    if (d === 5 && rod.h < K.H) return { rule: 'direct', moves: tag([{ part: 'heaven', delta: 1 }], r) };
    if (d >= 6 && rod.h < K.H && rod.e + (d - 5) <= K.E) {
      return { rule: 'direct', moves: tag([{ part: 'heaven', delta: 1 }, { part: 'earth', delta: d - 5 }], r) };
    }
    // القاعدة 2: أضف 5 واطرح متمّم الخمسة (للأرقام 1..4 بس)
    if (d <= 4 && rod.h < K.H && rod.e >= 5 - d) {
      return { rule: 'f5', moves: tag([{ part: 'heaven', delta: 1 }, { part: 'earth', delta: -(5 - d) }], r) };
    }
    // القاعدة 3: اطرح متمّم العشرة من نفس العمود ثم أضف 1 على العمود اللي على الشمال
    var c = 10 - d;
    var sub = M.subExactOnRod(kind, rod, c);
    var carry = M.planAdd(kind, state, r + 1, 1);
    if (!sub || !carry) return null;
    return { rule: 'f10', moves: tag(sub, r).concat(carry.moves), carry: carry.rule };
  };

  // خطة طرح رقم d (1..9) من العمود r.
  M.planSub = function (kind, state, r, d) {
    var K = M.kind(kind), rod = state[r];
    if (!rod || d <= 0 || d > 9) return null;
    // القاعدة 1: الخرزات موجودة
    if (d <= 4 && rod.e >= d) return { rule: 'direct', moves: tag([{ part: 'earth', delta: -d }], r) };
    if (d === 5 && rod.h >= 1) return { rule: 'direct', moves: tag([{ part: 'heaven', delta: -1 }], r) };
    if (d >= 6 && rod.h >= 1 && rod.e >= d - 5) {
      return { rule: 'direct', moves: tag([{ part: 'heaven', delta: -1 }, { part: 'earth', delta: -(d - 5) }], r) };
    }
    // القاعدة 2 في الطرح: شيل 5 وحط متمّم الخمسة
    if (d <= 4 && rod.h >= 1 && rod.e < d) {
      return { rule: 'f5', moves: tag([{ part: 'heaven', delta: -1 }, { part: 'earth', delta: 5 - d }], r) };
    }
    // القاعدة 3: أضف متمّم العشرة على نفس العمود ثم خُد 1 من العمود اللي على الشمال
    var c = 10 - d;
    var add = M.addExactOnRod(kind, rod, c);
    var borrow = M.planSub(kind, state, r + 1, 1);
    if (!add || !borrow) return null;
    return { rule: 'f10', moves: tag(add, r).concat(borrow.moves), carry: borrow.rule };
  };

  M.applyMoves = function (kind, state, moves) {
    var st = M.copyState(state);
    moves.forEach(function (m) {
      var rod = st[m.rod];
      if (!rod) return;
      if (m.part === 'heaven') rod.h = Math.max(0, Math.min(M.kind(kind).H, rod.h + m.delta));
      else rod.e = Math.max(0, Math.min(M.kind(kind).E, rod.e + m.delta));
    });
    return st;
  };

  // خطة كاملة لجمع/طرح عدد صحيح (كل رقم خطوة). ترجع قائمة خطوات:
  // {digit, rod, rule, moves, before, after}
  M.planNumber = function (kind, state, value, op) {
    var st = M.copyState(state);
    var digits = String(Math.abs(Math.round(value))).split('').reverse();
    var steps = [];
    for (var i = 0; i < digits.length; i++) {
      var d = parseInt(digits[i], 10);
      if (!d) continue;
      var plan = op === 'sub' ? M.planSub(kind, st, i, d) : M.planAdd(kind, st, i, d);
      if (!plan) return { ok: false, steps: steps, failAt: i };
      var after = M.applyMoves(kind, st, plan.moves);
      steps.push({ digit: d, rod: i, rule: plan.rule, moves: plan.moves, before: M.copyState(st), after: M.copyState(after) });
      st = after;
    }
    return { ok: true, steps: steps, state: st, value: M.value(kind, st) };
  };

  /* ---------------- أصدقاء الأرقام ---------------- */
  M.friend5 = function (d) { return 5 - d; };
  M.friend10 = function (d) { return 10 - d; };
  M.friend9 = function (d) { return 9 - d; };

  M.ruleLabel = function (rule) {
    if (rule === 'f5') return { ar: 'صديق الخمسة', en: 'five friend' };
    if (rule === 'f10') return { ar: 'صديق العشرة', en: 'ten friend' };
    return { ar: 'مباشر', en: 'direct' };
  };

  /* ---------------- الجذور ---------------- */
  // الجذر التربيعي بطريقة أزواج الخانات: كل زوج خانة يُنزل، ونطرح (20×الجذر+d)×d.
  M.sqrtPlan = function (n) {
    var s = String(Math.round(n));
    if (s.length % 2) s = '0' + s;
    var groups = [];
    for (var i = 0; i < s.length; i += 2) groups.push(parseInt(s.substr(i, 2), 10));
    var rootV = 0, rem = 0, subs = [];
    for (var g = 0; g < groups.length; g++) {
      rem = rem * 100 + groups[g];
      var d = 0;
      for (var t = 9; t >= 0; t--) { if ((20 * rootV + t) * t <= rem) { d = t; break; } }
      var raw = (20 * rootV + d) * d;
      rem -= raw;
      rootV = rootV * 10 + d;
      // المبلغ اللي بيتطرح على المعداد = الخام × 100 لكل زوج خانات فاضل على اليمين
      var amount = raw * Math.pow(100, groups.length - 1 - g);
      subs.push({ digit: d, amount: amount, raw: raw,
                  formula: '(20×' + (rootV - d) + ' + ' + d + ') × ' + d + ' = ' + raw +
                           (amount !== raw ? ' × 100^' + (groups.length - 1 - g) + ' = ' + amount : ''),
                  rem: rem });
    }
    return { root: rootV, subs: subs, exact: rem === 0 };
  };
  // الجذر التكعيبي: نطرح (3a²d + 3ad² + d³) لكل خانة، والمجموعات ثلاثية.
  M.cbrtPlan = function (n) {
    var s = String(Math.round(n));
    while (s.length % 3) s = '0' + s;
    var groups = [];
    for (var i = 0; i < s.length; i += 3) groups.push(parseInt(s.substr(i, 3), 10));
    var rootV = 0, rem = 0, subs = [];
    for (var g = 0; g < groups.length; g++) {
      rem = rem * 1000 + groups[g];
      var d = 0;
      for (var t = 9; t >= 0; t--) {
        var a = 10 * rootV; // الجذر الحالي مزاح خانة لكل مجموعة ثلاثية
        var inc = 3 * a * a * t + 3 * a * t * t + t * t * t;
        if (inc <= rem) { d = t; break; }
      }
      var a2 = 10 * rootV;
      var raw2 = 3 * a2 * a2 * d + 3 * a2 * d * d + d * d * d;
      rem -= raw2;
      rootV = rootV * 10 + d;
      var amount2 = raw2 * Math.pow(1000, groups.length - 1 - g);
      subs.push({ digit: d, amount: amount2, raw: raw2,
                  formula: '3a²d + 3ad² + d³ = ' + raw2 +
                           (amount2 !== raw2 ? ' × 1000^' + (groups.length - 1 - g) + ' = ' + amount2 : ''),
                  rem: rem });
    }
    return { root: rootV, subs: subs, exact: rem === 0 };
  };

  /* ---------------- أنظمة الأعداد ---------------- */
  M.toBase = function (n, b) {
    if (n === 0) return '0';
    var digs = '0123456789ABCDEF', out = '';
    while (n > 0) { out = digs[n % b] + out; n = Math.floor(n / b); }
    return out;
  };
  M.fromBase = function (s, b) {
    var digs = '0123456789ABCDEF', v = 0;
    s = String(s).toUpperCase();
    for (var i = 0; i < s.length; i++) {
      var k = digs.indexOf(s[i]);
      if (k < 0 || k >= b) return NaN;
      v = v * b + k;
    }
    return v;
  };

  /* ---------------- تسميات المراتب ---------------- */
  M.placeName = function (i) {
    var ar = ['الآحاد', 'العشرات', 'المئات', 'الآلاف', 'عشرات الآلاف', 'مئات الآلاف', 'الملايين'];
    var en = ['units', 'tens', 'hundreds', 'thousands', 'ten-thousands', 'hundred-thousands', 'millions'];
    return { ar: ar[i] || ('10^' + i), en: en[i] || ('10^' + i) };
  };

  M.roman = function (n) {
    if (n <= 0 || n >= 4000) return String(n);
    var map = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
    var out = '';
    for (var i = 0; i < map.length; i++) { while (n >= map[i][0]) { out += map[i][1]; n -= map[i][0]; } }
    return out;
  };

  root.M = M;
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
