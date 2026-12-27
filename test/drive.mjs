// drive.mjs — مشغّل اختبار تفاعلي: يحقن سكربت في نسخة من الملف النهائي،
// يشغّل سيناريو بالنقر الحقيقي على الخرزات (PointerEvent)، ويطبع النتيجة JSON.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const root = new URL('..', import.meta.url).pathname;
const built = fs.readFileSync(root + '/dist/Abacus-Lab.html', 'utf8');

const DRIVER = `
<pre id="testout" style="display:none"></pre>
<script>
(function(){
  var out = { steps: [], errors: [] };
  function log(o){ out.steps.push(o); }
  function fb(){ var e = document.getElementById('fb'); return e ? e.textContent.trim().slice(0,260) : ''; }
  function task(){ var e = document.getElementById('taskV'); return e ? e.textContent.trim().slice(0,140) : ''; }
  function ab(){ var c = document.querySelector('#stageHost canvas'); return c ? c.__ab : null; }
  function clickBead(rod, part, k){
    var a = ab(); if (!a) { out.errors.push('no abacus'); return; }
    var h = null;
    for (var i = 0; i < a.hit.length; i++) { var t = a.hit[i]; if (t.rod === rod && t.part === part && t.k === k) { h = t; break; } }
    if (!h) { out.errors.push('no bead ' + rod + part + k); return; }
    var r = a.cv.getBoundingClientRect();
    a.cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: r.left + h.x + h.w/2, clientY: r.top + h.y + h.h/2, bubbles: true, pointerId: 1, isPrimary: true }));
    return a.value();
  }
  function press(text){
    var btns = Array.prototype.slice.call(document.querySelectorAll('#ctlPanel button'));
    for (var i = 0; i < btns.length; i++) if (btns[i].textContent.trim() === text) { btns[i].click(); return true; }
    out.errors.push('no button ' + text); return false;
  }
  function typeNum(n){ String(n).split('').forEach(function(d){ press(d); }); }
  var scen = new URLSearchParams(location.search).get('t') || 's1';
  function finish(){ document.getElementById('testout').textContent = JSON.stringify(out); }
  window.__t = { log: log, fb: fb, task: task, ab: ab, clickBead: clickBead, press: press, typeNum: typeNum, out: out, finish: finish };
  window.addEventListener('load', function(){
    setTimeout(function(){
      try {
        out.stationCount = LAB.sorted().length;
        out.station = location.hash;
        var fn = (window.__scen || {})[scen];
        if (!fn) { out.errors.push('unknown scenario ' + scen); finish(); return; }
        fn(window.__t);
        setTimeout(finish, 500);
      } catch (e) { out.errors.push('EXC ' + e.message + ' @' + String(e.stack||'').split('\\n')[1]); finish(); }
    }, 300);
  });
})();
</script>
`;

const SCEN = `
function runCount(t, step) {
  var a = t.ab();
  function beadFor(m) {
    var st = a.state[m.rod];
    if (m.part === 'heaven') return m.delta > 0 ? st.h : st.h - 1;
    return m.delta > 0 ? st.e + m.delta - 1 : st.e - Math.abs(m.delta);
  }
  t.log({ at: 'start', value: a.value(), task: t.task() });
  var guard = 0;
  while (guard++ < 40) {
    if (/خلصت|Done/.test(t.fb())) { t.log({ at: 'done', value: a.value(), fb: t.fb() }); return; }
    var before = a.value();
    var plan = M.planNumber('soroban', a.getState(), Math.abs(step), step > 0 ? 'add' : 'sub');
    if (!plan.ok) { t.out.errors.push('no plan from ' + before); return; }
    var perMove = [];
    plan.steps.forEach(function (st) {
      st.moves.forEach(function (mv) {
        t.clickBead(mv.rod, mv.part, beadFor(mv));
        perMove.push(a.value() + ':' + (t.fb().indexOf('لأ') >= 0 ? 'ERR' : 'ok'));
      });
    });
    t.log({ from: before, to: a.value(), perMove: perMove, fb: t.fb().slice(0, 110) });
    if (a.value() === before) { t.out.errors.push('stuck at ' + before); return; }
  }
}
function runCoach(t) {
  var a = t.ab();
  var m = /([0-9]+)[^0-9]*([+−-])[^0-9]*([0-9]+)/.exec(t.task());
  if (!m) { t.out.errors.push('cannot parse task: ' + t.task()); return; }
  var x = parseInt(m[1], 10), y = parseInt(m[3], 10), op = m[2] === '+' ? 'add' : 'sub';
  t.log({ at: 'start', x: x, y: y, op: op, value: a.value() });
  var plan = M.planNumber('soroban', a.getState(), y, op);
  if (!plan.ok) { t.out.errors.push('no plan'); return; }
  function beadFor(mv) {
    var st = a.state[mv.rod];
    if (mv.part === 'heaven') return mv.delta > 0 ? st.h : st.h - 1;
    return mv.delta > 0 ? st.e + mv.delta - 1 : st.e - Math.abs(mv.delta);
  }
  plan.steps.forEach(function (st) {
    var per = [];
    st.moves.forEach(function (mv) { t.clickBead(mv.rod, mv.part, beadFor(mv)); per.push(a.value() + (t.fb().indexOf('مش في الخطوة') >= 0 ? ' ERR' : '')); });
    t.log({ rule: st.rule, moves: per, value: a.value(), fb: t.fb().slice(0, 90) });
  });
  t.log({ at: 'end', value: a.value(), fb: t.fb().slice(0, 140) });
}
function runAuto(t) {
  var a = t.ab();
  var steps = window.LAB.lastSteps || [];
  if (!steps.length) { t.out.errors.push('no steps'); return; }
  function beadFor(mv) {
    var st = a.state[mv.rod];
    if (mv.part === 'heaven') return mv.delta > 0 ? st.h : st.h - 1;
    return mv.delta > 0 ? st.e + mv.delta - 1 : st.e - Math.abs(mv.delta);
  }
  t.log({ at: 'start', steps: steps.length, value: a.value() });
  steps.forEach(function (st, i) {
    st.moves.forEach(function (mv) { t.clickBead(mv.rod, mv.part, beadFor(mv)); });
    if (i % 3 === 0 || i === steps.length - 1) t.log({ step: i + 1, value: a.value(), fb: t.fb().slice(0, 80) });
  });
  t.log({ at: 'end', value: a.value(), fb: t.fb().slice(0, 160) });
}
window.__scen = {
  auto: function (t) { runAuto(t); },
  coach: function (t) { runCoach(t); },
  s1: function (t) {
    t.log({ at: 'start', task: t.task(), value: t.ab().value(), fb: t.fb() });
    t.clickBead(0, 'earth', 0);
    t.log({ at: 'earth1', value: t.ab().value(), task: t.task(), fb: t.fb() });
    t.clickBead(0, 'earth', 0);
    t.clickBead(0, 'heaven', 0);
    t.log({ at: 'five', value: t.ab().value(), task: t.task(), fb: t.fb() });
    t.clickBead(0, 'earth', 0);
    t.clickBead(0, 'earth', 1);
    t.log({ at: 'seven', value: t.ab().value(), task: t.task(), fb: t.fb() });
  },
  s2: function (t) {
    var a = t.ab(), v = a.value();
    t.log({ at: 'shown', value: v });
    t.typeNum(v); t.press('تحقّق');
    t.log({ at: 'correct', fb: t.fb() });
    t.press('مسح');
    var wrong = v === 9 ? 8 : v + 1;
    t.typeNum(wrong); t.press('تحقّق');
    t.log({ at: 'wrong', typed: wrong, fb: t.fb() });
  },
  s10: function (t) {
    t.log({ at: 'start', value: t.ab().value(), task: t.task() });
    t.clickBead(0, 'earth', 0); // e=3 → k=0 يعني نصفّر الآحاد
    t.log({ at: 'cleared', value: t.ab().value() });
    t.clickBead(1, 'earth', 2); // العشرات = 3
    t.log({ at: 'tens', value: t.ab().value(), fb: t.fb() });
  },

  // عدّ: يمشي الخطوات كلها بالنقر على الخرزات حسب خطة math.js
  countUp: function (t) { runCount(t, 1); },
  countDown: function (t) { runCount(t, -1); },
  count5: function (t) { runCount(t, 5); },
  count10: function (t) { runCount(t, 10); },
  count2: function (t) { runCount(t, 2); },
  s95: function (t) {
    // القيمة مخبّية بالقصد (شريط الأرقام مقفول)، فبنقراها من اللوحة نفسها
    var a = t.ab();
    var v = a.value();
    setTimeout(function () {
      var panel = document.getElementById('ctlPanel');
      t.log({ at: 'hidden', value: v, digitsHidden: a.digitsEl.style.visibility, keypad: !!panel.querySelector('.keypad') });
      t.typeNum(v); t.press('تحقّق');
      setTimeout(function () {
        t.log({ at: 'correct', fb: t.fb() });
        t.finish();
      }, 100);
    }, 2700);
  },
  s71: function (t) {
    var a = t.ab();
    t.log({ at: 'start', kind: a.kind, value: a.value(), task: t.task(), hits: a.hit.length });
    var parts = {};
    a.hit.forEach(function (h) { parts[h.part] = (parts[h.part] || 0) + 1; });
    t.log({ parts: parts });
    t.clickBead(0, 'earth', 6);
    t.log({ after: a.value(), fb: t.fb() });
  },
  s78: function (t) {
    var cv = document.querySelector('#stageHost canvas');
    var h = cv.__hands;
    function tap(hand, i) {
      var k = null;
      h.hit.forEach(function (x) { if (x.hand === hand && x.i === i) k = x; });
      if (!k) { t.out.errors.push('no finger ' + hand + i); return; }
      var r = cv.getBoundingClientRect();
      cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: r.left + k.x + k.w / 2, clientY: r.top + k.y + k.h / 2, bubbles: true, pointerId: 1, isPrimary: true }));
    }
    t.log({ at: 'start', value: h.value(), task: t.task() });
    tap('left', 1); tap('left', 2); tap('left', 3);
    tap('right', 0); tap('right', 1);
    t.log({ at: 'made', value: h.value(), fb: t.fb() });
  },
  s4en: function (t) {
    document.querySelector('#langswitch button[data-lang="en"]').click();
    t.log({ at: 'en', dir: document.documentElement.dir, title: document.querySelector('.st-title').textContent, task: t.task() });
    document.querySelector('#langswitch button[data-lang="ar"]').click();
    t.log({ at: 'ar', dir: document.documentElement.dir, title: document.querySelector('.st-title').textContent });
  }
};
`;

const scen = process.argv[2] || 's1';
const hash = process.argv[3] || '#s1';
const html = built.replace('</body>', '<script>' + SCEN + '</script>' + DRIVER + '</body>');
const tmp = '/tmp/drive-' + scen + '.html';
fs.writeFileSync(tmp, html, 'utf8');
const dom = execFileSync('google-chrome', [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  '--window-size=1400,1000', '--virtual-time-budget=6000', '--dump-dom',
  'file://' + tmp + '?t=' + scen + hash
], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const m = /<pre id="testout"[^>]*>([\s\S]*?)<\/pre>/.exec(dom);
if (!m) { console.log('NO OUTPUT'); process.exit(1); }
const txt = m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
console.log(txt);
