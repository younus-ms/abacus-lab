// ==========================================================================
// Abacus Lab — المعداد التفاعلي: الرسم، التقاط اللمس، تسجيل الحركات،
// ومدرّب الخطوات (Coach) اللي بيقارن حركة الطالب بخطة الحل الحقيقية.
// ==========================================================================
(function () {
  'use strict';
  var M = window.M;
  var AB = (window.AB = {});
  var T = function (ar, en) { return window.LAB ? LAB.t(ar, en) : ar; };

  /* ---------------- نصوص الحركة ---------------- */
  function beadsWord(n, part) {
    if (LAB.lang === 'ar') {
      var one = part === 'heaven' ? 'خرزة السماء' : 'خرزة';
      if (n === 1) return one + ' واحدة';
      if (n === 2) return part === 'heaven' ? 'خرزتي السماء' : 'خرزتين';
      return (part === 'heaven' ? 'خرزات السماء' : n + ' خرزات');
    }
    return n + ' ' + (part === 'heaven' ? 'heaven bead' : 'earth bead') + (n > 1 ? 's' : '');
  }
  AB.moveText = function (part, delta) {
    var up = delta > 0;
    if (part === 'heaven') {
      return T(up ? 'خرزة السماء لتحت ' + LAB.fx('(+5)') : 'خرزة السماء لفوق ' + LAB.fx('(−5)'),
               up ? 'heaven bead down (+5)' : 'heaven bead up (−5)');
    }
    var n = Math.abs(delta);
    if (LAB.lang === 'ar') {
      return (up ? 'ارفع ' : 'نزّل ') + beadsWord(n, 'earth') + (up ? ' لفوق' : ' لتحت') + ' ' + LAB.fx('(+' + n + ')');
    }
    return (up ? 'push up ' : 'pull down ') + beadsWord(n, 'earth') + ' (' + (up ? '+' : '−') + n + ')';
  };
  AB.rodText = function (kind, rod) {
    var v = M.rodValue(kind, rod.h, rod.e);
    var parts = [];
    if (rod.h) parts.push(LAB.lang === 'ar' ? 'سماء ' + rod.h : 'heaven ' + rod.h);
    if (rod.e) parts.push(LAB.lang === 'ar' ? 'أرض ' + rod.e : 'earth ' + rod.e);
    return v + (parts.length ? ' ' + LAB.fx('(' + parts.join(' + ') + ')') : '');
  };
  AB.placeLabel = function (i, short) {
    var p = M.placeName(i);
    return short ? (LAB.lang === 'ar' ? ['آحاد', 'عشرات', 'مئات', 'آلاف', 'ع.آلاف', 'م.آلاف', 'ملايين'][i] || String(i) : ['units', 'tens', 'hundreds', 'thousands', '10k', '100k', 'millions'][i] || String(i)) : LAB.pick(p);
  };

  /* ---------------- المعداد ---------------- */
  function Abacus(host, o) {
    o = o || {};
    this.host = host;
    this.kind = o.kind || 'soroban';
    this.K = M.kind(this.kind);
    this.rods = o.rods || 7;
    this.enabled = o.enabled !== false;
    this.showDigits = o.showDigits !== false;
    this.placeLabels = !!o.placeLabels;
    this.title = o.title || null;
    this.hl = -1;
    this.onMove = null;
    this.onChange = null;
    this.state = [];
    for (var i = 0; i < this.rods; i++) this.state.push({ h: 0, e: 0 });
    if (o.value != null) this.setValue(o.value, true);
    if (o.state) this.state = M.copyState(o.state);

    var cv = document.createElement('canvas');
    cv.style.cssText = 'width:100%;display:block;touch-action:none';
    host.appendChild(cv);
    // شريط الأرقام تحت اللوحة: HTML مش canvas، عشان الخطوط والأرقام تطلع واضحة
    // ونفس ترتيب الأعمدة (الفهرس 0 = الآحاد على اليمين).
    this.digitsEl = document.createElement('div');
    this.digitsEl.className = 'ab-digits';
    host.appendChild(this.digitsEl);
    this.cv = cv;
    cv.__ab = this; // مرجع مباشر للاختبار الآلي وللمحطات اللي بتحتاج توصل للوحة
    this.ctx = cv.getContext('2d');
    this.cur = {};
    this.hit = [];
    this._raf = null;

    var self = this;
    this._onDown = function (ev) {
      if (!self.enabled) return;
      var r = cv.getBoundingClientRect();
      var x = (ev.clientX - r.left) * (self.cv.width / r.width) / (self.dpr || 1);
      var y = (ev.clientY - r.top) * (self.cv.height / r.height) / (self.dpr || 1);
      var h = self.hitTest(x, y);
      if (h) { ev.preventDefault(); self.click(h); }
    };
    cv.addEventListener('pointerdown', this._onDown);

    this._ro = window.ResizeObserver ? new ResizeObserver(function () { self.draw(); }) : null;
    if (this._ro) this._ro.observe(host);
    this.draw();
  }
  AB.Abacus = Abacus;
  AB.make = function (host, o) { return new Abacus(host, o); };

  Abacus.prototype.setEnabled = function (v) { this.enabled = !!v; this.draw(); };

  // مزامنة شريط الأرقام تحت اللوحة (بيتحدّث مع كل تغيير، مش مع كل إطار رسم).
  Abacus.prototype.syncDigits = function () {
    if (!this.digitsEl) return;
    if (!this.showDigits) { this.digitsEl.innerHTML = ''; this.digitsEl.style.display = 'none'; return; }
    var n = this.rods, out = '', self = this;
    for (var i = n - 1; i >= 0; i--) {
      var v = M.rodValue(this.kind, this.state[i].h, this.state[i].e);
      var place = this.placeLabels ? '<span class="ab-pl">' + AB.placeLabel(i, true) + '</span>' : '';
      out += '<span class="ab-dg' + (v ? ' on' : '') + '">' + LAB.num(v) + place + '</span>';
    }
    this.digitsEl.innerHTML = out;
    var L = this.L;
    if (L) {
      this.digitsEl.style.maxWidth = Math.round(L.rodW * n + 20) + 'px';
      this.digitsEl.style.gridTemplateColumns = 'repeat(' + n + ',minmax(0,1fr))';
    }
  };
  Abacus.prototype.getState = function () { return M.copyState(this.state); };
  Abacus.prototype.value = function () { return M.value(this.kind, this.state); };
  Abacus.prototype.rodValue = function (i) { var r = this.state[i]; return r ? M.rodValue(this.kind, r.h, r.e) : 0; };
  Abacus.prototype.setState = function (st) { this.state = M.copyState(st); this.draw(); this.syncDigits(); };
  Abacus.prototype.setValue = function (n, silent) {
    this.state = M.stateFromValue(this.kind, n, this.rods);
    if (!silent) { this.draw(); this.syncDigits(); }
  };
  Abacus.prototype.reset = function () { this.setValue(0); };
  Abacus.prototype.setRod = function (i, d) {
    var b = M.beadsFor(this.kind, d);
    if (b && this.state[i]) { this.state[i] = b; this.draw(); this.syncDigits(); }
  };
  Abacus.prototype.highlight = function (i) { this.hl = i == null ? -1 : i; this.draw(); };

  Abacus.prototype.click = function (hit) {
    var rod = this.state[hit.rod];
    if (!rod) return;
    var prev = this.value(), before = { h: rod.h, e: rod.e };
    var delta;
    if (hit.part === 'heaven') {
      var nh = hit.k < rod.h ? hit.k : hit.k + 1;
      delta = nh - rod.h; rod.h = nh;
    } else {
      var ne = hit.k < rod.e ? hit.k : hit.k + 1;
      delta = ne - rod.e; rod.e = ne;
    }
    if (!delta) return;
    this.animate();
    this.syncDigits();
    var move = { rod: hit.rod, part: hit.part, delta: delta, before: before, value: this.value(), prevValue: prev };
    if (this.onMove) this.onMove(move);
    if (this.onChange) this.onChange(this.value(), move);
  };
  // تنفيذ حركة برمجيًا (زر «ورّيني الخطوة»): نفس مسار النقر بالظبط.
  Abacus.prototype.applyMove = function (mv) {
    var rod = this.state[mv.rod];
    if (!rod) return;
    var prev = this.value(), before = { h: rod.h, e: rod.e };
    if (mv.part === 'heaven') rod.h = LAB.clamp(rod.h + mv.delta, 0, this.K.H);
    else rod.e = LAB.clamp(rod.e + mv.delta, 0, this.K.E);
    this.animate();
    this.syncDigits();
    var move = { rod: mv.rod, part: mv.part, delta: mv.delta, before: before, value: this.value(), prevValue: prev, auto: true };
    if (this.onMove) this.onMove(move);
    if (this.onChange) this.onChange(this.value(), move);
    return move;
  };

  /* ---------------- التخطيط والرسم ---------------- */
  Abacus.prototype.layout = function () {
    var cv = this.cv, W = cv.clientWidth || this.host.clientWidth || 760;
    var n = this.rods, kind = this.kind, K = this.K;
    var dpr = window.devicePixelRatio || 1;
    var padX = 12, padTop = 12, padBot = this.showDigits ? 30 : 12;
    var L = { W: W, padX: padX, padTop: padTop, padBot: padBot };

    if (kind === 'schoty') {
      var bw = Math.min(22, (W - 2 * padX) / 14);
      var bh = bw * 1.05;
      var wireGap = bh + 8;
      L.beadR = bw / 2;
      L.wireGap = wireGap;
      L.H = padTop + n * wireGap + padBot + 8;
      L.padBot = padBot;
      L.wireX0 = padX + 16;
      L.wireX1 = W - padX - 16;
      L.beadW = bw;
    } else {
      // عرض القضيب محدود: مع أعمدة قليلة الأعمدة بتتوسّط بدل ما تتفرّش على العرض كله
      var rodW = Math.min(74, (W - 2 * padX) / n);
      var beadH = Math.max(11, Math.min(26, rodW * 0.40));
      var gap = Math.max(2, beadH * 0.16);
      var sep = beadH * 0.62;
      var beamT = Math.max(7, beadH * 0.34);
      var heavenZone = K.H * beadH + 2 * gap + sep + 6;
      var earthZone = K.E * beadH + 2 * gap + sep + 6;
      L.rodW = rodW; L.beadH = beadH; L.gap = gap; L.sep = sep; L.beamT = beamT;
      L.beamY = padTop + heavenZone + beamT / 2;
      L.H = L.beamY + beamT / 2 + earthZone + padBot;
      L.beadW = Math.min(rodW * 0.78, beadH * 2.0);
      L.rodW = rodW;
      L.x0 = (W - rodW * n) / 2;
      L.x = function (i) { return L.x0 + rodW * (n - 1 - i) + rodW / 2; }; // الفهرس 0 = الآحاد = أقصى اليمين
    }
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(L.H * dpr);
    cv.style.height = L.H + 'px';
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.dpr = dpr;
    this.L = L;
    return L;
  };

  Abacus.prototype.beadY = function (i, part, k) {
    var L = this.L, K = this.K, st = this.state[i];
    if (!st) return 0;
    var count = part === 'heaven' ? st.h : st.e;
    var d = k + 0.5;
    if (part === 'heaven') {
      return L.beamY - L.beamT / 2 - L.gap - L.beadH * d - (k >= count ? L.sep : 0);
    }
    return L.beamY + L.beamT / 2 + L.gap + L.beadH * d + (k >= count ? L.sep : 0);
  };

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  AB.roundRect = roundRect;

  var THEME = {
    soroban: { frame: ['#3d2a1a', '#22170f'], rod: '#6b4423', beam: '#8c5a2e', bead: ['#e6b877', '#b7813f'], beadOff: ['#9c7444', '#6f4d28'], accent: '#3fd0c0' },
    suanpan: { frame: ['#3a1d18', '#20100d'], rod: '#5e2b22', beam: '#8a3b2c', bead: ['#d98b6a', '#a5522f'], beadOff: ['#8a5a44', '#5c3527'], accent: '#f2b544' },
    roman:   { frame: ['#33302a', '#1d1b17'], rod: '#4a4438', beam: '#6b6350', bead: ['#d8cba6', '#a2946f'], beadOff: ['#8a8168', '#5f5847'], accent: '#e07a5f' },
    schoty:  { frame: ['#3d2a1a', '#22170f'], rod: '#8a8f96', beam: '#8c5a2e', bead: ['#e8cfa3', '#bfa071'], beadOff: ['#e8cfa3', '#bfa071'], accent: '#3fd0c0' }
  };

  Abacus.prototype.draw = function () {
    var L = this.layout(), ctx = this.ctx, kind = this.kind, K = this.K, th = THEME[kind] || THEME.soroban;
    var W = L.W, H = L.H, self = this;
    ctx.clearRect(0, 0, W, H);
    this.hit = [];

    // الإطار
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, th.frame[0]); g.addColorStop(1, th.frame[1]);
    roundRect(ctx, 1, 1, W - 2, H - 2, 14);
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = 'rgba(232,192,122,.28)'; ctx.lineWidth = 1.5; ctx.stroke();

    if (kind === 'schoty') return this.drawSchoty(L, th);

    // العارضة: الجزء اللي الخرزات بتقف عنده، لازم يبان واضح
    var by = L.beamY - L.beamT / 2;
    var bg = ctx.createLinearGradient(0, by, 0, by + L.beamT);
    bg.addColorStop(0, '#d09a52'); bg.addColorStop(.55, '#a9702f'); bg.addColorStop(1, '#6b4222');
    roundRect(ctx, L.x0 - 10, by, L.rodW * this.rods + 20, L.beamT, L.beamT / 2);
    ctx.fillStyle = bg; ctx.fill();
    ctx.strokeStyle = 'rgba(255,225,180,.35)'; ctx.lineWidth = 1; ctx.stroke();

    for (var i = 0; i < this.rods; i++) {
      var x = L.x(i);
      // القضيب
      ctx.strokeStyle = 'rgba(228,208,178,.42)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(x, L.padTop + 2); ctx.lineTo(x, H - L.padBot - 4); ctx.stroke();

      // تمييز العمود المطلوب
      if (i === this.hl) {
        var hx = x - L.rodW / 2 + 2, hy = L.padTop, hw = L.rodW - 4, hh = H - L.padTop - L.padBot;
        ctx.fillStyle = 'rgba(63,208,192,.18)';
        ctx.fillRect(hx, hy, hw, hh);
        ctx.strokeStyle = 'rgba(63,208,192,.95)'; ctx.lineWidth = 2;
        ctx.strokeRect(hx + 1, hy + 1, hw - 2, hh - 2);
        ctx.fillStyle = 'rgba(63,208,192,.95)';
        ctx.beginPath();
        ctx.moveTo(x, L.padTop + 6); ctx.lineTo(x - 6, L.padTop - 5); ctx.lineTo(x + 6, L.padTop - 5);
        ctx.closePath(); ctx.fill();
      }

      for (var p = 0; p < 2; p++) {
        var part = p === 0 ? 'heaven' : 'earth';
        var count = part === 'heaven' ? K.H : K.E;
        for (var k = 0; k < count; k++) {
          var ty = this.beadY(i, part, k);
          var key = i + part + k;
          if (this.cur[key] == null) this.cur[key] = ty;
          var y = this.cur[key];
          var active = part === 'heaven' ? (k < this.state[i].h) : (k < this.state[i].e);
          this.drawBead(ctx, x, y, L.beadW, L.beadH * 0.86, th, active);
          this.hit.push({ x: x - L.beadW / 2 - 2, y: y - L.beadH * 0.5, w: L.beadW + 4, h: L.beadH, rod: i, part: part, k: k });
        }
      }

      // قيمة العمود

    }
    // علامة الآحاد: نقطة تحت العمود اللي بيحمل الآحاد
    if (this.showDigits) {
      var xu = L.x(0);
      ctx.fillStyle = 'rgba(63,208,192,.9)';
      ctx.beginPath(); ctx.arc(xu, H - 6, 3, 0, Math.PI * 2); ctx.fill();
    }
    if (this.title) {
      ctx.font = '700 11px system-ui,sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(154,171,192,.8)'; ctx.fillText(this.title, L.padX + 2, 4);
    }
    if (!this._digitsInit) { this._digitsInit = true; this.syncDigits(); }
  };

  Abacus.prototype.drawBead = function (ctx, x, y, w, h, th, active) {
    var c = active ? th.bead : th.beadOff;
    var g = ctx.createLinearGradient(x, y - h / 2, x, y + h / 2);
    g.addColorStop(0, c[0]); g.addColorStop(1, c[1]);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = active ? 6 : 3; ctx.shadowOffsetY = 1.5;
    roundRect(ctx, x - w / 2, y - h / 2, w, h, h / 2);
    ctx.fillStyle = g; ctx.fill();
    ctx.restore();
    ctx.strokeStyle = active ? 'rgba(255,240,210,.55)' : 'rgba(0,0,0,.35)';
    ctx.lineWidth = 1; ctx.stroke();
    // لمعة
    ctx.beginPath();
    ctx.ellipse(x - w * 0.16, y - h * 0.2, w * 0.16, h * 0.16, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill();
  };

  Abacus.prototype.drawSchoty = function (L, th) {
    var ctx = this.ctx, self = this;
    var n = this.rods;
    for (var i = 0; i < n; i++) {
      var y = L.H - L.padBot - L.wireGap * (i + 0.5);
      ctx.strokeStyle = th.rod; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(L.wireX0 - 8, y); ctx.lineTo(L.wireX1 + 8, y); ctx.stroke();
      var e = this.state[i].e;
      var span = L.wireX1 - L.wireX0;
      var bw = Math.min(L.beadW, span / 12);
      for (var k = 0; k < 10; k++) {
        // k من اليمين: الخرزات المفعّلة (المزاحة لليمين) هي أول e
        var idxFromRight = k;
        var active = idxFromRight < e;
        var slot = active ? (e - 1 - idxFromRight) : (10 - 1 - (idxFromRight - e));
        var x = active ? (L.wireX1 - bw * 0.62 - slot * bw * 1.02) : (L.wireX0 + bw * 0.62 + slot * bw * 1.02);
        var key = i + 'e' + k;
        if (this.cur[key] == null) this.cur[key] = x;
        var cx = this.cur[key];
        var mid = (k === 4 || k === 5); // الخرزتان الوسطيتان بلون مختلف (تُستخدمان للربع في الشوتي)
        var g = ctx.createLinearGradient(cx, y - L.beadR, cx, y + L.beadR);
        if (mid) { g.addColorStop(0, '#7a3a2c'); g.addColorStop(1, '#4a2018'); }
        else { g.addColorStop(0, th.bead[0]); g.addColorStop(1, th.bead[1]); }
        ctx.beginPath(); ctx.arc(cx, y, L.beadR * 0.92, 0, Math.PI * 2);
        ctx.fillStyle = g; ctx.fill();
        ctx.strokeStyle = active ? 'rgba(63,208,192,.75)' : 'rgba(0,0,0,.4)';
        ctx.lineWidth = active ? 1.6 : 1; ctx.stroke();
        this.hit.push({ x: cx - L.beadR, y: y - L.beadR, w: L.beadR * 2, h: L.beadR * 2, rod: i, part: 'earth', k: k });
      }
      if (this.showDigits) {
        ctx.font = '700 11px ui-monospace,monospace';
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillStyle = e ? '#f2b544' : 'rgba(154,171,192,.45)';
        ctx.fillText(String(e), L.W - 6, y);
      }
    }
    return;
  };

  Abacus.prototype.hitTest = function (x, y) {
    for (var i = this.hit.length - 1; i >= 0; i--) {
      var h = this.hit[i];
      if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
    }
    return null;
  };

  Abacus.prototype.animate = function () {
    var self = this;
    if (this._raf) return;
    function tick() {
      var moving = false;
      var L = self.L;
      for (var i = 0; i < self.rods; i++) {
        var K = self.K;
        ['heaven', 'earth'].forEach(function (part) {
          var count = part === 'heaven' ? K.H : K.E;
          for (var k = 0; k < count; k++) {
            var key = i + part + k;
            var ty = self.beadY(i, part, k);
            if (self.cur[key] == null) { self.cur[key] = ty; continue; }
            var d = ty - self.cur[key];
            if (Math.abs(d) > 0.4) { self.cur[key] += d * 0.35; moving = true; }
            else self.cur[key] = ty;
          }
        });
      }
      self.draw();
      self._raf = moving ? requestAnimationFrame(tick) : null;
    }
    this._raf = requestAnimationFrame(tick);
  };

  Abacus.prototype.destroy = function () {
    if (this._raf) cancelAnimationFrame(this._raf);
    if (this._ro) this._ro.disconnect();
    this.cv.removeEventListener('pointerdown', this._onDown);
    if (this.cv.parentNode) this.cv.parentNode.removeChild(this.cv);
    if (this.digitsEl && this.digitsEl.parentNode) this.digitsEl.parentNode.removeChild(this.digitsEl);
  };

  /* ---------------- مدرّب الخطوات ---------------- */
  // coach: بياخد خطة (خطوات كل واحدة مجموعة حركات) وبيطابق حركات الطالب عليها.
  // لو الحركة غلط بيقول الخطوة الكام، والمطلوب فيها إيه، والعمود اللي اختلف.
  AB.Coach = function (opts) {
    this.ab = opts.ab;
    this.steps = opts.steps || [];
    this.onStep = opts.onStep || function () {};
    this.onDone = opts.onDone || function () {};
    this.onWrong = opts.onWrong || function () {};
    this.onOrder = opts.onOrder || function () {};
    this.index = 0;
    this.pending = [];
    this.history = [];
    this.done = false;
    this.loadStep(0);
    var self = this;
    this._prev = this.ab.onMove;
    this.ab.onMove = function (mv) {
      if (self._prev) self._prev(mv);
      if (mv.auto) return; // الحركات المعروضة توضيحيًا لا تُحسب على الطالب
      self.handle(mv);
    };
  };
  AB.Coach.prototype.loadStep = function (i) {
    this.index = i;
    var st = this.steps[i];
    this.pending = st ? st.moves.map(function (m) { return { rod: m.rod, part: m.part, delta: m.delta }; }) : [];
    if (st) this.onStep(i, st);
  };
  AB.Coach.prototype.handle = function (mv) {
    if (this.done) return;
    var self = this;
    // مطابقة تامة أو جزئية داخل الخطوة الحالية (نفس العمود ونفس النوع ونفس الاتجاه)
    for (var i = 0; i < this.pending.length; i++) {
      var p = this.pending[i];
      if (p.rod === mv.rod && p.part === mv.part && p.delta === mv.delta) {
        this.pending.splice(i, 1);
        this.advance();
        return;
      }
      if (p.rod === mv.rod && p.part === mv.part && Math.sign(p.delta) === Math.sign(mv.delta) &&
          Math.abs(mv.delta) < Math.abs(p.delta)) {
        p.delta -= mv.delta; // الطالب حرّك الخرزات على دفعتين: نقبل ونكمّل
        this.advance(true);
        return;
      }
    }
    // هل الحركة تخص خطوة جاية؟
    for (var j = this.index + 1; j < this.steps.length; j++) {
      var later = this.steps[j].moves.some(function (m) { return m.rod === mv.rod && m.part === mv.part && m.delta === mv.delta; });
      if (later) { this.onOrder(this.index, j, mv); return; }
    }
    this.onWrong(this.index, mv, this.expectedFix());
  };
  AB.Coach.prototype.advance = function (partial) {
    if (this.pending.length === 0) {
      var next = this.index + 1;
      if (next >= this.steps.length) { this.done = true; this.onDone(); return; }
      this.loadStep(next);
    }
  };
  // وصف حركة التصحيح المطلوبة الآن (أول حركة متبقية في الخطوة الحالية)
  AB.Coach.prototype.expectedFix = function () {
    if (!this.pending.length) return null;
    var p = this.pending[0];
    return { move: p, text: AB.moveText(p.part, p.delta), rod: p.rod, part: p.part, delta: p.delta };
  };
  AB.Coach.prototype.nextHint = function () {
    var st = this.steps[this.index];
    return st ? st.text : null;
  };
  // تنفيذ الخطوة الحالية تلقائيًا (زر «ورّيني»)
  AB.Coach.prototype.showStep = function () {
    if (this.done) return;
    var st = this.steps[this.index];
    if (!st) return;
    var self = this;
    var moves = st.moves.slice();
    var i = 0;
    function one() {
      if (i >= moves.length) return;
      var mv = moves[i++];
      self.ab.applyMove({ rod: mv.rod, part: mv.part, delta: mv.delta });
      setTimeout(one, 260);
    }
    // الحركات المعروضة توضيحية: نطبّقها على المعداد ونحدّث الخطوة يدويًا
    this.pending = [];
    one();
    setTimeout(function () { self.advance(); }, 260 * moves.length + 60);
  };
  AB.Coach.prototype.reset = function () { this.done = false; this.loadStep(0); };


  /* ---------------- أصابع اليد كعداد (Chisanbop) ---------------- */
  // اليد الشمال = عشرات (كل صباع 10، الإبهام 50)، واليد اليمين = آحاد (كل صباع 1، الإبهام 5).
  // الرقم الكلي = شمال × 10 + يمين، وده اللي بيسمح بتمثيل 0–99 بالإيدين.
  AB.Hands = function (host, o) {
    o = o || {};
    var cv = document.createElement('canvas');
    cv.style.cssText = 'width:100%;display:block;touch-action:none';
    host.appendChild(cv);
    this.cv = cv;
    cv.__hands = this;   // مرجع للاختبار الآلي
    this.ctx = cv.getContext('2d');
    this.left = [false, false, false, false, false];
    this.right = [false, false, false, false, false];
    this.onChange = o.onChange || null;
    this.enabled = o.enabled !== false;
    var self = this;
    cv.addEventListener('pointerdown', function (ev) {
      if (!self.enabled) return;
      var r = cv.getBoundingClientRect();
      var x = (ev.clientX - r.left), y = (ev.clientY - r.top);
      var h = self.hitTest(x, y);
      if (!h) return;
      ev.preventDefault();
      self.toggle(h.hand, h.i);
    });
    this._ro = window.ResizeObserver ? new ResizeObserver(function () { self.draw(); }) : null;
    if (this._ro) this._ro.observe(host);
    this.draw();
  };
  AB.Hands.prototype.handValue = function (arr) {
    var v = arr[0] ? 5 : 0;
    for (var i = 1; i < 5; i++) if (arr[i]) v += 1;
    return v;
  };
  AB.Hands.prototype.value = function () {
    return this.handValue(this.left) * 10 + this.handValue(this.right);
  };
  AB.Hands.prototype.toggle = function (hand, i) {
    var arr = hand === 'left' ? this.left : this.right;
    arr[i] = !arr[i];
    this.draw();
    if (this.onChange) this.onChange(this.value());
  };
  AB.Hands.prototype.reset = function () {
    this.left = [false, false, false, false, false];
    this.right = [false, false, false, false, false];
    this.draw();
    if (this.onChange) this.onChange(0);
  };
  AB.Hands.prototype.draw = function () {
    var cv = this.cv, ctx = this.ctx;
    var W = cv.clientWidth || 600, H = Math.max(220, Math.min(340, W * 0.42));
    var dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    this.hit = [];
    var self = this;
    function hand(cx, arr, label, isLeft) {
      // palmW/H نسب من حجم اللوحة؛ الأصابع بتطلع من حد الكف العلوي مباشرة (من غير فراغ)
      var palmW = W * 0.135, palmH = H * 0.34, palmY = H * 0.44;
      var inward = isLeft ? 1 : -1;   // الإبهام بيتجه ناحية اليد التانية
      roundRect(ctx, cx - palmW / 2, palmY, palmW, palmH, palmW * 0.22);
      ctx.fillStyle = '#2a2019'; ctx.fill();
      ctx.strokeStyle = 'rgba(232,192,122,.35)'; ctx.lineWidth = 1.5; ctx.stroke();
      // الساعد: مستطيل قصير تحت الكف عشان اليد تبان يد
      roundRect(ctx, cx - palmW * 0.30, palmY + palmH * 0.92, palmW * 0.60, palmH * 0.30, palmW * 0.12);
      ctx.fillStyle = '#241b15'; ctx.fill();
      ctx.strokeStyle = 'rgba(232,192,122,.18)'; ctx.lineWidth = 1.2; ctx.stroke();
      for (var i = 0; i < 5; i++) {
        var active = arr[i];
        var w, hh, fx, fy;
        if (i === 0) {
          // الإبهام: كبسولة أفقية ملزوقة في جنب الكف
          w = palmW * 0.46; hh = palmH * 0.26;
          fx = cx + inward * (palmW * 0.5 + w * 0.42);
          fy = palmY + palmH * 0.42;
        } else {
          w = palmW * (0.185 - (i - 1) * 0.006);
          hh = palmH * (1.12 - (i - 1) * 0.075);
          fx = cx - palmW * 0.34 + (i - 1) * palmW * 0.225 + w / 2;
          fy = palmY - hh / 2 + palmH * 0.06;   // القاعدة جوّه الكف شوية
        }
        var g = ctx.createLinearGradient(fx, fy - hh / 2, fx, fy + hh / 2);
        g.addColorStop(0, active ? '#f3d59a' : '#6b5236');
        g.addColorStop(1, active ? '#c8894a' : '#3d2c1c');
        roundRect(ctx, fx - w / 2, fy - hh / 2, w, hh, Math.min(w, hh) / 2);
        ctx.fillStyle = g; ctx.fill();
        ctx.strokeStyle = active ? 'rgba(63,208,192,.9)' : 'rgba(0,0,0,.4)';
        ctx.lineWidth = active ? 2 : 1; ctx.stroke();
        self.hit.push({ x: fx - w / 2, y: fy - hh / 2, w: w, h: hh, hand: isLeft ? 'left' : 'right', i: i });
      }
      ctx.font = '700 12.5px system-ui,sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(154,171,192,.85)';
      ctx.fillText(label, cx, palmY + palmH * 1.26);
      ctx.fillStyle = '#f7c862';
      ctx.font = '700 16px ui-monospace,monospace';
      ctx.fillText(String(self.handValue(arr)), cx, palmY + palmH * 1.26 + 19);
    }
    hand(W * 0.32, this.left, LAB.t('الشمال: عشرات', 'left hand: tens'), true);
    hand(W * 0.68, this.right, LAB.t('اليمين: آحاد', 'right hand: units'), false);
  };
  AB.Hands.prototype.hitTest = function (x, y) {
    for (var i = 0; i < this.hit.length; i++) {
      var h = this.hit[i];
      if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
    }
    return null;
  };
  AB.Hands.prototype.destroy = function () {
    if (this._ro) this._ro.disconnect();
    if (this.cv.parentNode) this.cv.parentNode.removeChild(this.cv);
  };

  /* ---------------- أدوات مساعدة للمحطات ---------------- */
  // وصف الفرق بين عمودين: يستخدم في رسالة الخطأ «العمود ده بيقول كذا والمطلوب كذا».
  AB.rodFix = function (kind, cur, target) {
    var d = target - cur;
    if (!d) return null;
    var moves = d > 0 ? M.addOnRod(kind, { h: 0, e: cur }, d) : M.subOnRod(kind, { h: 0, e: cur }, d);
    return moves;
  };
})();
