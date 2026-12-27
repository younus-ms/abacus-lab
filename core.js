// ==========================================================================
// Abacus Lab — المحرّك الأساسي: التوجيه، اللغة، الفهرس، أدوات الواجهة.
// كل محطة ملف مستقل ينادي LAB.define({...}) وقت التحميل، والمحرّك يعرضها.
// ==========================================================================
(function () {
  'use strict';

  var LAB = (window.LAB = window.LAB || { stations: [] });
  LAB.define = function (s) { LAB.stations.push(s); };

  /* ---------------- اللغة ---------------- */
  var LS_LANG = 'abl.lang';
  var DEFAULT_LANG = 'ar'; // الافتراضي عربي، وقابل للتغيير من الزر ويُحفظ على الجهاز
  LAB.lang = (function () {
    try {
      var forced = new URLSearchParams(location.search).get('lang');
      if (forced === 'ar' || forced === 'en') return forced;
    } catch (e) {}
    try { return localStorage.getItem(LS_LANG) || DEFAULT_LANG; } catch (e) { return DEFAULT_LANG; }
  })();
  LAB.t = function (ar, en) { return LAB.lang === 'ar' ? ar : en; };
  // كل نص في المحطات يُكتب ككائن {ar, en} وده اللي يختار النص المناسب.
  LAB.pick = function (o) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    return o[LAB.lang] != null ? o[LAB.lang] : (o.ar != null ? o.ar : '');
  };
  // الأرقام داخل النص العربي لازم تفضل بترتيبها الصح: نعزلها باتجاه LTR
  // (LRI…PDI) بدل ما نعتمد على المتصفح.
  LAB.num = function (v) { return '\u2066' + v + '\u2069'; };
  // أي تعبير فيه أرقام وعمليات (= + − × ÷) لازم يتحط ككتلة LTR واحدة،
  // وإلا المتصفح بيعيد ترتيب العلامات المحايدة جوه الجملة العربية ويلخبط الكلام.
  LAB.fx = function (s) { return '<span class="ltr">' + s + '</span>'; };
  // حماية تلقائية: أي مقطع في نص عربي فيه أرقام وعملية حسابية بيتحط ككتلة LTR،
  // عشان مايلخبطش ترتيب الكلمات. بتشتغل على النص بره الوسوم بس.
  LAB.fxAuto = function (html) {
    if (LAB.lang !== 'ar') return html;
    var AR = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
    return String(html).split(/(<[^>]*>)/).map(function (part) {
      if (part.charAt(0) === '<') return part;
      return part.split(/([\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+)/).map(function (seg) {
        if (!seg || AR.test(seg)) return seg;
        if (!/[0-9]/.test(seg) || !/[+\-\u2212\u00D7\u00F7=]/.test(seg)) return seg;
        var lead = (seg.match(/^\s*/) || [''])[0];
        var trail = (seg.match(/\s*$/) || [''])[0];
        var core = seg.trim();
        if (!core) return seg;
        return lead + '<span class="ltr">' + core + '</span>' + trail;
      }).join('');
    }).join('');
  };
  LAB.fmt = function (n, d) {
    if (n == null || isNaN(n)) return '—';
    var s = (d == null ? String(Math.round(n * 1e6) / 1e6) : Number(n).toFixed(d));
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  };

  /* ---------------- التصنيفات ---------------- */
  // اثنا عشر تصنيفًا، وكل محطة تعلن تصنيفها؛ الفهرس يستخدمهم للفلترة.
  LAB.CATS = [
    { id: 'read',     ar: 'قراءة المعداد',        en: 'Reading the beads',      color: '#3fd0c0' },
    { id: 'count',    ar: 'العد',                 en: 'Counting',               color: '#5aa9e6' },
    { id: 'direct',   ar: 'جمع وطرح مباشر',       en: 'Direct add & subtract',  color: '#5bd97a' },
    { id: 'friend',   ar: 'أصدقاء الخمسة والعشرة', en: 'Five & ten friends',    color: '#f2b544' },
    { id: 'muldiv',   ar: 'الضرب والقسمة',        en: 'Multiply & divide',      color: '#c8894a' },
    { id: 'root',     ar: 'الجذور',               en: 'Roots',                  color: '#e07a5f' },
    { id: 'systems',  ar: 'سوروبان وسوانبان',     en: 'Soroban & suanpan',      color: '#9a8cf8' },
    { id: 'trad',     ar: 'تقاليد أخرى',          en: 'Other traditions',       color: '#7ec8a9' },
    { id: 'sign',     ar: 'سالب وكسور',           en: 'Negatives & fractions',  color: '#ef6472' },
    { id: 'convert',  ar: 'تحويل الأنظمة',        en: 'Other bases',            color: '#64b5f6' },
    { id: 'mental',   ar: 'المعداد الذهني',       en: 'Mental abacus',          color: '#b39ddb' },
    { id: 'timed',    ar: 'تدريبات موقوتة',       en: 'Timed drills',           color: '#ffb74d' }
  ];
  LAB.cat = function (id) {
    for (var i = 0; i < LAB.CATS.length; i++) if (LAB.CATS[i].id === id) return LAB.CATS[i];
    return { id: id || '', ar: '', en: '', color: '#9aabc0' };
  };

  /* ---------------- مساعدات صغيرة ---------------- */
  LAB.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  LAB.rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  LAB.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  LAB.pickOne = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  LAB.el = function (tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };

  /* ---------------- التوجيه ---------------- */
  var app = document.getElementById('app');
  var rail = document.getElementById('rail');
  var railNums = document.getElementById('railNums');
  var cleanups = [];
  var seen = {};
  var current = null;

  function stopAll() {
    cleanups.forEach(function (fn) { try { fn(); } catch (e) {} });
    cleanups = [];
  }
  LAB.stopAll = stopAll;

  LAB.sorted = function () {
    return LAB.stations.slice().sort(function (a, b) { return a.num - b.num; });
  };

  function parseHash() {
    var m = /^#s(\d+)$/.exec(location.hash || '');
    return m ? parseInt(m[1], 10) : null;
  }

  function route() {
    var n = parseHash();
    var list = LAB.sorted();
    var st = null;
    for (var i = 0; i < list.length; i++) if (list[i].num === n) st = list[i];
    if (st) renderStation(st); else renderIndex();
  }

  /* ---------------- الفهرس ---------------- */
  var filter = { q: '', cat: 'all' };

  function renderIndex() {
    stopAll();
    current = null;
    rail.classList.add('hidden');
    document.title = LAB.t('مختبر الأباكوس والعد الذهني', 'Abacus & Mental Arithmetic Lab');
    var list = LAB.sorted();
    var counts = {};
    list.forEach(function (s) { counts[s.cat] = (counts[s.cat] || 0) + 1; });

    app.innerHTML =
      '<section class="hero">' +
        '<h1>' + LAB.t('مختبر الأباكوس والعد الذهني', 'Abacus & Mental Arithmetic Lab') +
          '<span class="en">' + LAB.t('مئة محطة على المعداد: من أول خرزة لحد العد الذهني', 'A hundred stations on the abacus: from the first bead to mental arithmetic') + '</span></h1>' +
        '<p>' + LAB.t('كل محطة فيها معداد حقيقي تلمسه بالماوس أو بالإصبع: الخرزات تتحرك، القيمة تتغير، والمحطة تقول لك الخطوة اللي غلطت فيها بالظبط. سوروبان ياباني (1/4) وسوانبان صيني (2/5)، جمع وطرح بأصدقاء الخمسة والعشرة، ضرب وقسمة وجذور، وأباكوس روسي وروماني وعد بالأصابع، وتدريبات موقوتة. ملف واحد يعمل بدون إنترنت، عربي وإنجليزي.',
                 'Every station has a real abacus you touch with the mouse or a finger: beads move, the value changes, and the station names the exact step that went wrong. Japanese soroban (1/4) and Chinese suanpan (2/5), addition and subtraction by the five and ten friends, multiplication, division, roots, the Russian and Roman abacus, finger counting, and timed drills. One file, fully offline, Arabic and English.') + '</p>' +
        '<div class="stats">' +
          '<div class="stat"><b>' + LAB.num(list.length) + '</b>' + LAB.t('محطة', 'stations') + '</div>' +
          '<div class="stat"><b>' + LAB.num(LAB.CATS.length) + '</b>' + LAB.t('تصنيف', 'categories') + '</div>' +
          '<div class="stat"><b>' + LAB.num('0') + '</b>' + LAB.t('طلب إنترنت', 'network calls') + '</div>' +
        '</div>' +
      '</section>' +
      '<div class="toolbar"><input class="search" id="q" type="search" placeholder="' + LAB.t('ابحث: أصدقاء العشرة، جذر، سوروبان…', 'Search: ten friends, root, soroban…') + '"></div>' +
      '<div class="chips" id="chips"></div>' +
      '<div class="count" id="count"></div>' +
      '<div class="grid" id="grid"></div>';

    var chips = document.getElementById('chips');
    function chip(id, label, n, color) {
      var b = LAB.el('button', 'chip' + (filter.cat === id ? ' on' : ''),
        (color ? '<span class="d" style="background:' + color + '"></span>' : '') + label + '<span class="n">' + n + '</span>');
      b.type = 'button';
      b.addEventListener('click', function () { filter.cat = id; paintChips(); paintGrid(); });
      return b;
    }
    function paintChips() {
      chips.innerHTML = '';
      chips.appendChild(chip('all', LAB.t('الكل', 'All'), list.length, ''));
      LAB.CATS.forEach(function (c) { if (counts[c.id]) chips.appendChild(chip(c.id, LAB.pick(c), counts[c.id], c.color)); });
      Array.prototype.forEach.call(chips.children, function (b, i) {
        var id = i === 0 ? 'all' : null;
      });
      // إعادة ضبط حالة «مفعّل» بعد إعادة البناء
      Array.prototype.forEach.call(chips.children, function (b) {
        var txt = b.textContent;
        var match = LAB.CATS.filter(function (c) { return txt.indexOf(LAB.pick(c)) === 0; })[0];
        var id = match ? match.id : 'all';
        b.classList.toggle('on', id === filter.cat);
      });
    }
    function paintGrid() {
      var q = filter.q.trim().toLowerCase();
      var shown = list.filter(function (s) {
        if (filter.cat !== 'all' && s.cat !== filter.cat) return false;
        if (!q) return true;
        var hay = (s.title.ar + ' ' + s.title.en + ' ' + (s.sub ? s.sub.ar + ' ' + s.sub.en : '')).toLowerCase();
        return hay.indexOf(q) >= 0;
      });
      var grid = document.getElementById('grid');
      grid.innerHTML = '';
      shown.forEach(function (s) {
        var c = LAB.cat(s.cat);
        var b = LAB.el('button', 'card',
          '<span class="ct" style="background:' + c.color + '"></span>' +
          '<span class="cn">' + LAB.num(String(s.num).padStart(2, '0')) + '</span>' +
          '<span class="cc"><span class="d" style="background:' + c.color + '"></span>' + LAB.pick(c) + '</span>' +
          '<h3>' + LAB.fxAuto(LAB.pick(s.title)) + '</h3>' +
          '<p>' + LAB.pick(s.sub) + '</p>');
        b.type = 'button';
        b.addEventListener('click', function () { location.hash = '#s' + s.num; });
        grid.appendChild(b);
      });
      document.getElementById('count').textContent = LAB.t(
        'ظاهر ' + LAB.num(shown.length) + ' من ' + LAB.num(list.length) + ' محطة',
        'Showing ' + shown.length + ' of ' + list.length + ' stations');
    }
    document.getElementById('q').value = filter.q;
    document.getElementById('q').addEventListener('input', function (e) { filter.q = e.target.value; paintGrid(); });
    paintChips(); paintGrid();
  }

  /* ---------------- المحطة ---------------- */
  function renderStation(s) {
    stopAll();
    current = s;
    seen[s.num] = 1;
    var c = LAB.cat(s.cat);
    document.title = LAB.pick(s.title) + ' — ' + LAB.t('مختبر الأباكوس', 'Abacus Lab');
    rail.classList.remove('hidden');

    app.innerHTML =
      '<section class="station">' +
        '<div class="st-top">' +
          '<span class="pill"><span class="d" style="background:' + c.color + '"></span>' + LAB.pick(c) + '</span>' +
          '<span class="pill">' + LAB.t('محطة', 'Station') + ' ' + LAB.num(String(s.num).padStart(2, '0')) + '</span>' +
        '</div>' +
        '<h1 class="st-title">' + LAB.fxAuto(LAB.pick(s.title)) + '</h1>' +
        '<p class="st-sub">' + LAB.fxAuto(LAB.pick(s.sub)) + '</p>' +
        '<div class="st-body">' +
          '<div>' +
            '<div class="stage-host" id="stageHost"></div>' +
            '<div class="brief"><h4>' + LAB.t('المطلوب', 'What to do') + '</h4><p>' + LAB.fxAuto(LAB.pick(s.brief)) + '</p></div>' +
            '<div class="feedback" id="fb">' + LAB.t('ابدأ من المعداد فوق.', 'Start with the abacus above.') + '</div>' +
            (s.fact ? '<div class="fact">' + LAB.fxAuto(LAB.pick(s.fact)) + '</div>' : '') +
            (s.src ? '<div class="src">' + LAB.fxAuto(LAB.pick(s.src)) + '</div>' : '') +
          '</div>' +
          '<aside class="side">' +
            '<div class="task"><div class="tl">' + LAB.t('المهمة', 'Task') + '</div><div class="tv" id="taskV">' + LAB.t('…', '…') + '</div></div>' +
            '<div class="panel" id="ctlPanel"></div>' +
          '</aside>' +
        '</div>' +
      '</section>';

    var api = {
      station: s,
      stageHost: document.getElementById('stageHost'),
      panel: document.getElementById('ctlPanel'),
      fb: document.getElementById('fb'),
      taskEl: document.getElementById('taskV'),
      t: LAB.t, pick: LAB.pick, num: LAB.num, fmt: LAB.fmt,
      task: function (html) { this.taskEl.innerHTML = LAB.fxAuto(html); },
      say: function (kind, html) { this.fb.className = 'feedback ' + (kind || ''); this.fb.innerHTML = LAB.fxAuto(html); },
      cleanup: function (fn) { cleanups.push(fn); },
      go: function (n) { location.hash = '#s' + n; }
    };
    LAB.ui._api = api;
    try { s.mount(api); } catch (e) {
      api.say('bad', 'Station error: ' + (e && e.message ? e.message : e));
      if (window.console) console.error(e);
    }
    paintRail(s.num);
  }

  // إعادة تركيب المحطة الحالية (زر «رقم تاني» يجيب حالة جديدة من نفس المحطة).
  LAB.remount = function () { if (current) renderStation(current); };

  function paintRail(active) {
    var list = LAB.sorted();
    railNums.innerHTML = '';
    list.forEach(function (s) {
      var b = LAB.el('button', 'rn' + (s.num === active ? ' on' : '') + (seen[s.num] ? ' seen' : ''), String(s.num));
      b.type = 'button';
      b.title = LAB.pick(s.title);
      b.addEventListener('click', function () { location.hash = '#s' + s.num; });
      railNums.appendChild(b);
    });
    var el = railNums.querySelector('.rn.on');
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  function step(delta) {
    var list = LAB.sorted();
    var n = current ? current.num : 1;
    var i = 0;
    for (var k = 0; k < list.length; k++) if (list[k].num === n) i = k;
    var j = LAB.clamp(i + delta, 0, list.length - 1);
    location.hash = '#s' + list[j].num;
  }

  /* ---------------- أدوات الواجهة ---------------- */
  var ui = (LAB.ui = {});
  function panel(api, title) {
    var d = LAB.el('div', 'panel');
    if (title) d.appendChild(LAB.el('h4', null, LAB.pick(title)));
    api.panel.appendChild(d);
    return d;
  }
  ui.panel = panel;

  function ctl(host, label) {
    var d = LAB.el('div', 'ctl');
    d.innerHTML = '<div class="ctl-head"><span class="ctl-label">' + LAB.pick(label) + '</span><span class="ctl-val"></span></div>';
    host.appendChild(d);
    return d;
  }
  ui.slider = function (host, o) {
    var d = ctl(host, o.label);
    var val = d.querySelector('.ctl-val');
    var inp = LAB.el('input', 'range');
    inp.type = 'range'; inp.min = o.min; inp.max = o.max; inp.step = o.step == null ? 1 : o.step; inp.value = o.value;
    d.appendChild(inp);
    var fmt = o.format || function (v) { return LAB.num(LAB.fmt(v, o.digits)); };
    function show() { val.innerHTML = fmt(Number(inp.value)); }
    inp.addEventListener('input', function () { show(); if (o.oninput) o.oninput(Number(inp.value)); });
    show();
    return { input: inp, set: function (v) { inp.value = v; show(); }, get value() { return Number(inp.value); } };
  };
  ui.segmented = function (host, o) {
    var d = ctl(host, o.label);
    var seg = LAB.el('div', 'seg');
    var btns = o.options.map(function (op) {
      var b = LAB.el('button', 'seg-btn', LAB.pick(op.label));
      b.type = 'button';
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        if (o.onchange) o.onchange(op.value);
      });
      seg.appendChild(b);
      return b;
    });
    d.appendChild(seg);
    if (o.value != null) {
      var idx = o.options.map(function (x) { return x.value; }).indexOf(o.value);
      if (idx >= 0) btns[idx].classList.add('on');
    }
    return {
      select: function (v) {
        var idx = o.options.map(function (x) { return x.value; }).indexOf(v);
        btns.forEach(function (x, i) { x.classList.toggle('on', i === idx); });
      }
    };
  };
  ui.toggle = function (host, o) {
    var d = ctl(host, o.label);
    var b = LAB.el('button', 'seg-btn' + (o.value ? ' on' : ''), LAB.pick(o.value ? o.onLabel : o.offLabel));
    b.type = 'button';
    var state = !!o.value;
    function paint() { b.innerHTML = LAB.pick(state ? o.onLabel : o.offLabel); b.classList.toggle('on', state); }
    b.addEventListener('click', function () { state = !state; paint(); if (o.onchange) o.onchange(state); });
    var wrap = LAB.el('div', 'seg'); wrap.appendChild(b); d.appendChild(wrap);
    paint();
    return { get value() { return state; }, set: function (v) { state = !!v; paint(); } };
  };
  ui.button = function (host, o) {
    var d = LAB.el('div', 'ctl');
    var b = LAB.el('button', 'btn ' + (o.kind || ''), LAB.pick(o.label));
    b.type = 'button';
    b.addEventListener('click', function () { if (o.onclick) o.onclick(b); });
    d.appendChild(b);
    host.appendChild(d);
    return { el: b, set: function (h) { b.innerHTML = h; }, disable: function (v) { b.disabled = !!v; } };
  };
  ui.buttons = function (host, arr) {
    var d = LAB.el('div', 'ctl');
    var row = LAB.el('div', 'btnrow');
    var out = {};
    arr.forEach(function (o) {
      var b = LAB.el('button', 'btn ' + (o.kind || ''), LAB.pick(o.label));
      b.type = 'button';
      b.addEventListener('click', function () { if (o.onclick) o.onclick(b); });
      row.appendChild(b);
      out[o.id] = { el: b, set: function (h) { b.innerHTML = h; }, disable: function (v) { b.disabled = !!v; } };
    });
    d.appendChild(row); host.appendChild(d);
    return out;
  };
  // لوحة أرقام: تُستخدم في محطات القراءة والحساب الذهني. القيمة تُعرض LTR دائمًا.
  ui.keypad = function (host, o) {
    o = o || {};
    var wrap = LAB.el('div', 'ctl');
    var box = LAB.el('div', 'answerbox');
    var inp = LAB.el('div', 'inp empty', o.placeholder || LAB.t('اكتب الرقم', 'type the number'));
    box.appendChild(inp);
    wrap.appendChild(box);
    var pad = LAB.el('div', 'keypad');
    var value = '';
    function paint() {
      inp.textContent = value === '' ? (o.placeholder || LAB.t('اكتب الرقم', 'type the number')) : value;
      inp.classList.toggle('empty', value === '');
    }
    function push(ch) {
      if (ch === 'del') value = value.slice(0, -1);
      else if (ch === 'clear') value = '';
      else if (value.length < (o.maxLen || 9)) value += ch;
      paint();
      if (o.onchange) o.onchange(value);
    }
    ['1','2','3','4','5','6','7','8','9','del','0','clear'].forEach(function (k) {
      var b = LAB.el('button', k === 'del' || k === 'clear' ? 'del' : '', k === 'del' ? '⌫' : k === 'clear' ? LAB.t('مسح', 'C') : k);
      b.type = 'button';
      b.addEventListener('click', function () { push(k); });
      pad.appendChild(b);
    });
    wrap.appendChild(pad);
    host.appendChild(wrap);
    return {
      get value() { return value; },
      set: function (v) { value = String(v == null ? '' : v); paint(); },
      clear: function () { value = ''; paint(); },
      el: inp
    };
  };
  ui.readout = function (host, label) {
    var d = LAB.el('div', 'ctl');
    d.innerHTML = '<div class="ctl-head"><span class="ctl-label">' + LAB.pick(label) + '</span></div><div class="kv" id="kv"></div>';
    host.appendChild(d);
    var kv = d.querySelector('.kv');
    return {
      set: function (pairs) {
        kv.innerHTML = pairs.map(function (p) {
          return '<span class="k">' + p[0] + '</span><span class="v">' + p[1] + '</span>';
        }).join('');
      }
    };
  };
  // قائمة خطوات: تُستخدم لعرض خطة الحل خطوة بخطوة مع تمييز الخطوة الحالية.
  ui.steps = function (host, steps) {
    var d = LAB.el('div', 'ctl');
    var ul = LAB.el('ul', 'steps');
    var items = steps.map(function (st, i) {
      var li = LAB.el('li', '', '<span class="k">' + (i + 1) + '</span><span>' + LAB.pick(st.text) +
        (st.rule ? '<span class="rule">' + LAB.pick(st.rule) + '</span>' : '') + '</span>');
      ul.appendChild(li);
      return li;
    });
    d.appendChild(ul);
    host.appendChild(d);
    return {
      set: function (i) {
        items.forEach(function (li, k) {
          li.classList.toggle('on', k === i);
          li.classList.toggle('done', k < i);
        });
      },
      count: items.length
    };
  };
  ui.note = function (host, html, kind) {
    var d = LAB.el('div', 'ctl');
    d.innerHTML = '<div class="' + (kind === 'fact' ? 'fact' : 'src') + '">' + html + '</div>';
    host.appendChild(d);
    return d;
  };
  ui.table = function (host, head, rows) {
    var t = LAB.el('table', 'mini');
    t.innerHTML = '<thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr>' + r.map(function (c, i) { return '<td' + (i ? ' class="n"' : '') + '>' + c + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody>';
    host.appendChild(t);
    return t;
  };

  /* ---------------- التنقّل العام ---------------- */
  document.getElementById('brand').addEventListener('click', function () { location.hash = ''; renderIndex(); });
  document.getElementById('homeBtn').addEventListener('click', function () { location.hash = ''; renderIndex(); });
  document.getElementById('prevBtn').addEventListener('click', function () { step(-1); });
  document.getElementById('nextBtn').addEventListener('click', function () { step(1); });
  document.getElementById('langswitch').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-lang]');
    if (!b) return;
    LAB.lang = b.getAttribute('data-lang');
    try { localStorage.setItem(LS_LANG, LAB.lang); } catch (err) {}
    applyLang();
    route();
  });
  function applyLang() {
    document.documentElement.lang = LAB.lang;
    document.documentElement.dir = LAB.lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('brandT').innerHTML = LAB.t('مختبر الأباكوس والعد الذهني',
      'Abacus &amp; Mental Arithmetic Lab') + '<span class="bs">' + LAB.t('ABACUS &amp; MENTAL ARITHMETIC LAB', 'مختبر الأباكوس والعد الذهني') + '</span>';
    document.getElementById('homeLbl').textContent = LAB.t('الفهرس', 'Index');
    Array.prototype.forEach.call(document.querySelectorAll('#langswitch button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-lang') === LAB.lang);
    });
  }
  LAB.applyLang = applyLang;

  window.addEventListener('hashchange', route);
  document.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'ArrowLeft') step(LAB.lang === 'ar' ? 1 : -1);
    if (e.key === 'ArrowRight') step(LAB.lang === 'ar' ? -1 : 1);
    if (e.key === 'Escape') { location.hash = ''; renderIndex(); }
  });

  applyLang();
  window.addEventListener('DOMContentLoaded', route);
  if (document.readyState !== 'loading') route();
})();
