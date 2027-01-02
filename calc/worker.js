// 외국인 근로자 급여 계산기(calc/worker/<말>/): 요일과 시각을 넣으면 그달 실수령까지, 받은 돈과 견줘 한국어로 물을 글까지.
// 셈은 calc.js의 공식(F.week · F.takeHome)만 써요. 글은 쪽에 넣어 둔 window.WORKER(그 쪽의 말 하나)에서 와요.
// 넣은 값은 주소의 # 뒤에만 남아요(# 뒤는 어느 서버로도 가지 않아요).
(function (G) {
  'use strict';
  var B = G.Bamnat, F = B.f, D = B.d;

  // 쉬는 날(주휴일): 일요일을 쉬면 일요일, 아니면 처음 쉬는 요일. 이레를 다 일하면 일요일에 일한 것이 휴일 근로예요.
  F.restDay = function (days) {
    if (!days[6]) return 6;
    for (var i = 0; i < 7; i++) if (!days[i]) return i;
    return 6;
  };
  // o: { month: 'YYYY-MM', kind: 'hour' | 'month', pay, days: 월~일 7칸 {s, e} 또는 null, rest: 분(null이면 법대로), small,
  //      ded: 'ins' | 'biz' | 'none', noPension, noEmployment, house: 기숙사비 · 밥값 }
  // 그달에 그 요일이 몇 번 있는지 세어 더해요(명세서와 견주려고 평균 4.345주를 쓰지 않아요). 월급이면 월급에 기본급과 주휴가 들어 있고
  // 연장 · 휴일은 그 위에 150%(5명 미만 100%)로 얹어요. 원 아래는 줄마다 버려요.
  F.worker = function (o) {
    var small = !!o.small, holi = F.restDay(o.days), month = o.kind === 'month';
    var plan = o.days.map(function (d) {
      if (!d) return null;
      var span = F.span(d.s, d.e);
      return { s: d.s, e: d.e, rest: o.rest == null ? F.legalBreak(span) : Math.min(o.rest, span) };
    });
    var w = F.week({ days: plan, holidays: [0, 1, 2, 3, 4, 5, 6].map(function (i) { return i === holi; }) });
    var first = D.parse(o.month + '-01'), last = D.between(first, D.plusMonths(first, 1)), many = [0, 0, 0, 0, 0, 0, 0];
    for (var i = 0; i < last; i++) many[(D.plusDays(first, i).getUTCDay() + 6) % 7]++;
    var min = { work: 0, over: 0, night: 0, hol: 0, hol8: 0 };
    w.days.forEach(function (d, k) {
      if (!d) return;
      min.work += d.paid * many[k]; min.over += d.overtime * many[k]; min.night += d.night * many[k];
      min.hol += d.hWithin * many[k]; min.hol8 += d.hOver * many[k];
    });
    min.rest = w.holMin * many[holi];
    var hourly = month ? F.hourlyOfMonth(o.pay, w.regular).hourly : o.pay;
    var won = function (m, rate) { return Math.floor(m * hourly * rate / 60 + 1e-6); };
    // 시급이면 기본급에 일한 시간이 다 들어 있어 더 받는 몫만, 월급이면 그 시간의 값까지 얹어요.
    var more = month ? 1 : 0, half = small ? 0 : 0.5;
    var r = {
      hourly: hourly, min: min, rate: { over: more + half, night: half, hol: more + half, hol8: more + (small ? 0 : 1) }, week: w.worked, small: small, month: month,
      base: month ? Math.floor(o.pay) : won(min.work, 1), rest: month ? 0 : won(min.rest, 1), over: won(min.over, more + half), night: won(min.night, half),
      hol: won(min.hol, more + half) + won(min.hol8, more + (small ? 0 : 1))
    };
    r.gross = r.base + r.rest + r.over + r.night + r.hol;
    // 1주에 일하기로 한 시간으로 한 달 60시간이 안 되면 국민연금 · 건강보험은 직장에서 떼지 않아요(국민연금법 시행령 제2조, 국민건강보험법 시행령 제9조).
    r.under60 = F.monthShort(w.regular + w.weekly);
    var day = o.month + '-01';
    if (o.ded === 'biz') { r.biz = F.withholding(r.gross, day); r.ded = r.biz.total; }
    else if (o.ded === 'ins') {
      r.th = F.takeHome({ gross: r.gross, free: 0, family: 1, kids: 0, day: day, off: { pension: o.noPension || r.under60, health: r.under60, employment: o.noEmployment } });
      r.ded = r.th.ded;
    } else r.ded = 0;
    r.house = Math.max(0, Math.floor(o.house || 0));
    r.net = r.gross - r.ded - r.house;
    var low = B.rateOn(day).minimumHourlyWage;
    r.minWage = low; r.year = +o.month.slice(0, 4);
    r.lacks = hourly > 0 && Math.round(hourly) < low ? low - Math.round(hourly) : 0;
    return r;
  };
  // 받은 돈과 견줌: 1,000원이나 1% 안이면 같다고 봐요(회사마다 원 아래 · 10원 아래를 다르게 다뤄요).
  F.workerGap = function (net, got) {
    var gap = Math.round(got) - net;
    return { gap: gap, kind: Math.abs(gap) <= Math.max(1000, net * 0.01) ? 'same' : gap < 0 ? 'less' : 'more' };
  };
  // 사장님께 물을 글은 늘 한국어예요. 보내지 않고 복사만 해요.
  F.workerLetter = function (r, o) {
    var hm = function (m) { m = Math.round(m); return [Math.floor(m / 60) ? Math.floor(m / 60) + '시간' : '', m % 60 ? (m % 60) + '분' : ''].filter(Boolean).join(' '); };
    var out = ['안녕하세요. ' + (+o.month.slice(5)) + '월 급여를 확인하고 싶어서 연락드려요.', ''];
    var row = function (name, won, m, x) { if (won > 0) out.push('- ' + name + ' ' + B.won(won) + (m ? ' (' + hm(m) + (x ? ' × ' + x : '') + ')' : '')); };
    out.push(r.month ? '- 월급 ' + B.won(r.base) + ' (시급으로 ' + B.won(r.hourly) + ')' : '- 시급 ' + B.won(r.hourly));
    if (!r.month) { row('기본급', r.base, r.min.work); row('주휴수당', r.rest, r.min.rest); }
    row('연장수당', r.over, r.min.over, r.rate.over); row('야간수당', r.night, r.min.night, r.rate.night); row('휴일수당', r.hol, r.min.hol + r.min.hol8);
    row(r.biz ? '3.3% 세금' : '4대보험과 세금', r.ded); row('기숙사비 · 식비', r.house);
    out.push('', '이렇게 셈하면 받을 돈은 ' + B.won(r.net) + '인데 ' + B.won(o.got) + '을 받아서 ' + B.won(r.net - o.got) + ' 차이가 나요.');
    if (r.lacks) out.push(r.year + '년 최저시급 ' + B.won(r.minWage) + '보다 시급이 ' + B.won(r.lacks) + ' 적은 것도 확인 부탁드려요.');
    out.push('어느 부분이 다른지 알려 주시면 고맙겠습니다.');
    return out.join('\n');
  };

  var W = G.WORKER;
  if (typeof document === 'undefined' || !W) return;
  var $ = B.$, T = W.t, ko = W.lang === 'ko';
  var fill = function (s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] == null ? '' : v[k]; }); };
  var won = function (n) { return fill(T.won, { n: Math.round(n).toLocaleString('en-US') }); };
  var hm = function (m) { m = Math.round(m); var a = Math.floor(m / 60), b = m % 60; return fill(b ? (a ? T.hm : T.m) : T.h, { h: a, m: b }); };
  // 숫자 칸: calc.js의 B.val은 한국어로 말해서 여기 글로 다시 해요.
  var num = function (id, max) {
    var el = $(id), v = B.num(el.value), say = isNaN(v) ? T.only_num : v > max ? fill(T.upto, { n: max.toLocaleString('en-US') }) : '';
    B.say(el, say, say ? 'warn' : '');
    return isNaN(v) ? 0 : Math.min(v, max);
  };

  var save = function () {}, year = 0, last = null;
  var now = D.iso(D.today()).slice(0, 7), before = D.iso(D.plusMonths(D.parse(now + '-01'), -1)).slice(0, 7), asked = B.query().get('month');
  var months = [[now, T.this_month], [before, T.last_month]];
  // 앞서 받은 주소의 달이 이번 달 · 지난달이 아니면 그 달도 고를 수 있게 둬요.
  if (/^20\d\d-(0[1-9]|1[0-2])$/.test(asked || '') && asked !== now && asked !== before) months.push([asked, new Intl.DateTimeFormat(W.lang, { timeZone: 'UTC', year: 'numeric', month: 'long' }).format(D.parse(asked + '-01'))]);
  $('month').innerHTML = months.map(function (m, i) { return '<button type="button" class="chip" data-v="' + m[0] + '" aria-pressed="' + (i === 0) + '">' + m[1] + '</button>'; }).join('');
  var month = B.chips($('month'), function () { calc(); });
  var ded = B.chips($('ded'), function () { calc(); });
  var pay = B.chips($('pay'), function (v) {
    var h = hours(), n = num('wage', 1e8);
    label();
    if (n && h) $('wage').value = Math.round(v === 'month' ? n * h : n / h).toLocaleString('en-US');
    calc();
  });
  var grid = B.weekGrid(function () { heads(); calc(); });

  function days() { return grid.read().map(function (d) { return d.work ? { s: d.s, e: d.e } : null; }); }
  function input(extra) {
    var restIn = $('rest').value.trim();
    var o = { month: month.get() || now, kind: pay.get(), pay: num('wage', 1e8), days: days(), rest: restIn === '' ? null : num('rest', 720), small: $('small').checked,
      ded: ded.get(), noPension: !$('np').checked, noEmployment: !$('ei').checked, house: num('house', 1e7) };
    Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; });
    return o;
  }
  // 월급 ÷ 시급 사이의 시간(주 40시간이면 209)
  function hours() { var o = input({ kind: 'month', pay: 1e6 }), r = o.days.some(Boolean) ? F.worker(o) : null; return r && r.hourly ? Math.round(1e6 / r.hourly) : 0; }
  function label() {
    $('wageL').textContent = pay.get() === 'month' ? T.wage_month : T.wage_hour;
    var h = hours();
    [].forEach.call($('years').querySelectorAll('.chip'), function (b) { b.textContent = fill(T.min_chip, { y: b.dataset.v, won: won(least(+b.dataset.v) * (pay.get() === 'month' ? h : 1)) }); });
  }
  function least(y) { return B.rateOn(B.dayOf(y)).minimumHourlyWage; }
  // 위의 '일하는 날 · 시작 · 끝'은 요일 일곱 줄(접어 둔 곳)의 첫 값을 보여 줘요. 여기서 고치면 일하는 날 모두에 넣어요.
  function heads() {
    var on = $('on').value, one = on.charAt(0);
    [].forEach.call($('dayPick').querySelectorAll('.chip'), function (c) { c.setAttribute('aria-pressed', on.indexOf(c.dataset.d) >= 0 ? 'true' : 'false'); });
    if (one) { $('s0').value = $('s' + one).value; $('e0').value = $('e' + one).value; }
  }
  $('dayPick').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) $('w' + b.dataset.d).click(); });
  ['s', 'e'].forEach(function (k) {
    $(k + '0').addEventListener('input', function () {
      var v = $(k + '0').value;
      if (!v) return;
      for (var i = 1; i <= 7; i++) $(k + i).value = v;
      calc();
    });
  });

  function row(id, value, sub, cls) {
    var small = [ko ? '' : W.ko[id] || '', sub || ''].filter(Boolean).join(' · ');
    return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><th scope="row">' + T['r_' + id] + (small ? '<small lang="ko">' + small + '</small>' : '') + '</th><td>' + value + '</td></tr>';
  }
  function note(s, warn) { return '<tr class="noterow"><td colspan="2" class="note' + (warn ? ' warn' : '') + '">' + s + '</td></tr>'; }
  function calc() {
    var o = input(), out = [];
    label();
    if (!o.pay || !o.days.some(Boolean)) {
      last = null; $('out').textContent = '-';
      $('lines').innerHTML = o.days.some(Boolean) ? '' : note(T.pick_day);
      B.pending(false); compare(); save();
      return;
    }
    var r = last = F.worker(o), th = r.th, times = function (m, x) { return hm(m) + (x ? ' × ' + x : ''); };
    if (r.lacks) out.push(note(fill(T.below_min, { won: won(r.lacks), y: r.year, min: won(r.minWage) }), 1));
    out.push(r.month ? row('monthly', won(r.base)) : row('base', won(r.base), times(r.min.work)));
    if (!r.month) out.push(r.rest ? row('rest', won(r.rest), times(r.min.rest)) : note(T.under15));
    if (r.over) out.push(row('over', won(r.over), times(r.min.over, r.rate.over)));
    if (r.night) out.push(row('night', won(r.night), times(r.min.night, r.rate.night)));
    if (r.hol) out.push(row('hol', won(r.hol), times(r.min.hol + r.min.hol8)));
    if (r.small && (r.min.over || r.min.night || r.min.hol)) out.push(note(T.small_note));
    out.push(row('gross', won(r.gross), '', 'sum'));
    var minus = function (id, n) { if (n > 0) out.push(row(id, '-' + won(n))); };
    if (th) { minus('pension', th.ins.pension); minus('health', th.ins.health); minus('care', th.ins.care); minus('employ', th.ins.employment);
      // 소득세 두 줄은 0원이어도 둬요: 세금 표가 늦게 와도 카드 높이가 그대로예요.
      [['tax', th.tax], ['local', th.local]].forEach(function (x) { out.push(row(x[0], (x[1] > 0 ? '-' : '') + won(x[1] || 0))); });
      if (!B.taxPending && !B.data.taxTables.length) out.push(note(T.tax_fail, 1));
    }
    if (r.biz) minus('biz', r.biz.total);
    minus('house', r.house);
    out.push(row('net', won(r.net), '', 'sum'), note(T.estimate));
    $('out').textContent = won(r.net);
    $('lines').innerHTML = out.join('');
    // 세금 표를 받는 동안은 자리만 잡아 둬요(소득세가 든 셈만).
    B.pending(o.ded === 'ins' && B.taxPending);
    if (o.ded === 'ins' && B.taxPending) $('out').textContent = '-';
    compare(); save();
  }
  function compare() {
    var got = num('got', 1e8), box = $('gap'), r = last;
    if (!got || !r || (r.th && B.taxPending)) { box.hidden = true; return; }
    var g = F.workerGap(r.net, got);
    box.hidden = false;
    box.className = 'gap ' + g.kind;
    $('gapSay').textContent = fill(T['gap_' + g.kind], { won: won(Math.abs(g.gap)) });
    $('letterBox').hidden = g.kind !== 'less';
    if (g.kind !== 'less') return;
    $('letter').textContent = F.workerLetter(r, { month: month.get() || now, got: got });
    if (!ko) $('letterIs').textContent = fill(T.letter_is, { net: won(r.net), got: won(got), won: won(-g.gap) });
  }
  function tell(btn, text) { var s = btn.parentElement.querySelector('.say'); s.textContent = text; }
  function copy(btn, text, done) {
    var no = function () { tell(btn, T.copy_fail); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { tell(btn, done); }, no); else no();
  }
  $('copy').addEventListener('click', function () { copy($('copy'), $('letter').textContent, T.copied); });
  $('share').addEventListener('click', function () {
    var say = document.querySelector('h1').textContent.trim() + (last ? '\n' + T.out + ' ' + $('out').textContent.trim() : '');
    if (navigator.share) navigator.share({ title: document.title, text: say, url: location.href }).catch(function () {}); else copy($('share'), say + '\n' + location.href, T.link_copied);
  });
  $('print').addEventListener('click', function () { window.print(); });
  // 말을 바꿔도 넣은 값이 그대로 따라가요.
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-lang]');
    if (a) a.href = a.href.split('#')[0] + location.hash;
  });

  B.ready.then(function () {
    B.yearChips($('years'), function (y) { year = y; $('wage').value = (least(y) * (pay.get() === 'month' ? hours() : 1)).toLocaleString('en-US'); calc(); }, function (y) { return y; });
    year = B.years()[0];
    $('wage').value = least(year).toLocaleString('en-US');
    save = B.keep(['wage', 'rest', 'small', 'np', 'ei', 'house', 'got'].concat(grid.ids), { pay: pay, ded: ded, month: month });
    grid.sync(); heads(); calc();
    B.loadTaxTable().then(calc);
  });
  ['wage', 'rest', 'small', 'np', 'ei', 'house'].forEach(function (i) { $(i).addEventListener('input', calc); });
  $('got').addEventListener('input', function () { compare(); save(); });
})(typeof window !== 'undefined' ? window : globalThis);
