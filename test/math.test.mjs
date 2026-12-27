// اختبار حسابي: كل حالة عمود × كل رقم، جمع وطرح، على السوروبان والسوانبان.
// يتحقق أن الخطة موجودة وأن الناتج صحيح بعد تنفيذ الحركات.
import M from '../math.js';

let fail = 0, checks = 0;
function eq(a, b, msg) { checks++; if (a !== b) { fail++; console.log('FAIL ' + msg + ' — got ' + a + ' want ' + b); } }

for (const kind of ['soroban', 'suanpan']) {
  const K = M.kind(kind);
  const maxDigit = 9; // نطاق العمل العشري 0..9 على النوعين
  for (let tens = 0; tens <= maxDigit; tens++) {
    for (let units = 0; units <= maxDigit; units++) {
      const st = [{ h: 0, e: units }, { h: 0, e: tens }];
      // حوّل القيم الخام إلى حالة خرزات صحيحة (h/e) بدل ما نفترضها
      const mk = (d) => M.beadsFor(kind, d);
      const zero = { h: 0, e: 0 };
      const s2 = [mk(units), mk(tens), zero]; // ثلاثة أعمدة: آحاد، عشرات، مئات
      const total = M.value(kind, s2);
      for (let d = 1; d <= 9; d++) {
        const plan = M.planAdd(kind, s2, 0, d);
        if (total + d < 10 * (K.H * 5 + K.E) * 10) {
          if (!plan) { fail++; console.log('FAIL no add plan ' + kind + ' ' + total + '+' + d); continue; }
          const after = M.applyMoves(kind, s2, plan.moves);
          eq(M.value(kind, after), total + d, kind + ' add ' + total + '+' + d);
        }
        const sp = M.planSub(kind, s2, 0, d);
        if (total - d >= 0) {
          if (!sp) { fail++; console.log('FAIL no sub plan ' + kind + ' ' + total + '-' + d); continue; }
          const after2 = M.applyMoves(kind, s2, sp.moves);
          eq(M.value(kind, after2), total - d, kind + ' sub ' + total + '-' + d);
        }
      }
    }
  }
}

// اختبار خطط الأعداد الكاملة والجذور
const plan = M.planNumber('soroban', M.stateFromValue('soroban', 0, 6), 1234, 'add');
eq(plan.ok, true, 'plan 0+1234 ok');
eq(M.value('soroban', plan.state), 1234, 'value 1234');
const plan2 = M.planNumber('soroban', M.stateFromValue('soroban', 999, 6), 1, 'add');
eq(plan2.ok, true, '999+1 plan');
eq(M.value('soroban', plan2.state), 1000, '999+1=1000');
const plan3 = M.planNumber('soroban', M.stateFromValue('soroban', 1000, 6), 1, 'sub');
eq(M.value('soroban', plan3.state), 999, '1000-1=999');
const plan4 = M.planNumber('soroban', M.stateFromValue('soroban', 1234, 6), 987, 'sub');
eq(M.value('soroban', plan4.state), 247, '1234-987=247');

for (const n of [169, 2304, 5625, 9801, 144, 1024]) {
  const s = M.sqrtPlan(n);
  eq(s.exact, true, 'sqrt exact ' + n);
  eq(s.root * s.root, n, 'sqrt ' + n);
}
for (const n of [3375, 8000, 9261, 13824, 12167]) {
  const c = M.cbrtPlan(n);
  eq(c.exact, true, 'cbrt exact ' + n);
  eq(c.root * c.root * c.root, n, 'cbrt ' + n);
}
eq(M.toBase(13, 2), '1101', '13 bin');
eq(M.fromBase('1011', 2), 11, '1011 = 11');
eq(M.toBase(255, 16), 'FF', '255 hex');
eq(M.roman(1987), 'MCMLXXXVII', 'roman 1987');

console.log(fail === 0 ? 'ALL OK (' + checks + ' checks)' : fail + ' FAILURES of ' + checks);
process.exit(fail ? 1 : 0);
