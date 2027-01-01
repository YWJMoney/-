// 밤낮 첫 화면 움직임 · 2.3 새 옷 '하늘' (판 Sky140 · Sky141 · Sky142). 입력값 · 방문 기록은 어디에도 보내지 않아요.
// 1 시각 인사 · 2 휴대폰 그림(새 옷 달력 홈)과 숫자 셋 · 3 하루 다이얼 · 4 누구의 근무든 · 5 넘기는 카드 · 6 주휴수당 · 7 아래 띠
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var NAME = { D: '주', E: '오', N: '야', O: '휴', X: '당', B: '비' };
  var LONG = { D: '주간', E: '오후', N: '야간', O: '휴무', X: '당번', B: '비번' };
  var svg = function (d, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var ICON = {
    cal: svg('<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/>'),
    moon: svg('<path d="M19.5 14.2A8 8 0 019.8 4.5a8 8 0 109.7 9.7z"/>'),
    alarm: svg('<circle cx="12" cy="13" r="7"/><path d="M12 9.5V13l2.5 1.5M5 4.5L3 6.5M19 4.5l2 2"/>'),
    heart: svg('<path d="M12 19.5s-7-4.2-7-9.3A4 4 0 0112 7.8a4 4 0 017 2.4c0 5.1-7 9.3-7 9.3z"/>'),
    won: svg('<path d="M4 6l3.5 12L12 8l4.5 10L20 6M3 11h18"/>'),
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 2.6),
    chev: svg('<path d="M9 6l6 6-6 6"/>', 2.2)
  };

  /* ---------- 1. 시각에 맞춘 인사(시각 알약 + 한 줄) ---------- */
  function greet() {
    var d = new Date(), h = d.getHours();
    var msg = h >= 22 || h < 5 ? '밤새 일하는 분들, 오늘도 수고 많아요'
      : h < 9 ? '야간 마치고 퇴근길이라면, 푹 쉬어요'
      : h < 12 ? '오늘 근무가 뭐였더라 싶을 때'
      : h < 18 ? '낮 근무 중인 분들, 조금만 더 힘내요'
      : '내일 근무, 미리 보고 마음 편히';
    if ($('clock')) $('clock').textContent = pad(h) + ':' + pad(d.getMinutes());
    if ($('greet')) $('greet').textContent = msg;
  }
  greet(); setInterval(greet, 20000);

  /* ---------- 2. 휴대폰 그림(새 옷의 달력 홈)과 숫자 셋: 고른 순서와 조로 이번 달을 채워요 ---------- */
  var PATS = [
    { k: '4조 2교대', c: 'DNOO', teams: 4, step: 1, t: { D: [7, 19], N: [19, 7] } },
    { k: '3조 2교대', c: 'DDNNOO', teams: 3, step: 2, t: { D: [7, 19], N: [19, 7] } },
    { k: '4조 3교대', c: 'DDEENNOO', teams: 4, step: 2, t: { D: [6, 14], E: [14, 22], N: [22, 6] } },
    { k: '주야비휴', c: 'DNBO', teams: 4, step: 1, t: { D: [9, 18], N: [18, 9] } },
    { k: '24시간 맞교대', c: 'XBO', teams: 3, step: 1, t: { X: [9, 9] } },
    { k: '일근 월~금', c: 'DDDDDOO', teams: 0, step: 0, t: { D: [9, 18] } }
  ];
  var ANCHOR = new Date(2026, 0, 5); // 월요일. 1조가 순서 첫날을 하는 날
  // 출근 알람은 출근 1시간 20분 전. 휴대폰 그림 · 다이얼이 모두 이 값 하나로 셈해요.
  var LEAD = 4 / 3;
  // 야간 뒤 아침잠: 퇴근 1시간 30분 뒤부터 6시간 반(4조 2교대 야간이면 08:30~15:00)
  var SLEEP_AFTER = 1.5, SLEEP_LEN = 6.5;
  var state = { p: 0, team: 0 }, holidays = {};
  function hm(x) { x = ((x % 24) + 24) % 24; var h = Math.floor(x + 1e-9), m = Math.round((x - h) * 60); if (m === 60) { h = (h + 1) % 24; m = 0; } return pad(h) + ':' + pad(m); }
  function codeOn(p, team, d) {
    var diff = Math.round((d - ANCHOR) / 864e5) - team * p.step, n = p.c.length, k = ((diff % n) + n) % n;
    return p.c[k];
  }
  function setV(id, txt) {
    var el = $(id); if (!el || el.textContent === txt) return;
    el.textContent = txt;
    if (!reduce) { el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); }
  }
  function renderPhone(animate) {
    var p = PATS[state.p], now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var first = new Date(today.getFullYear(), today.getMonth(), 1), last = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    $('pmonth').textContent = first.getMonth() + 1; $('pyear').textContent = first.getFullYear();
    var out = '', nights = 0, offs = 0, work = 0, lead = first.getDay();
    for (var i = 0; i < lead; i++) out += '<span></span>';
    for (var d = 1; d <= last.getDate(); d++) {
      var day = new Date(first.getFullYear(), first.getMonth(), d), s = codeOn(p, state.team, day), dow = day.getDay();
      var iso = day.getFullYear() + '-' + pad(day.getMonth() + 1) + '-' + pad(d);
      if (s === 'N' || s === 'X') nights++;
      if (s === 'O' || s === 'B') offs++; else work++;
      var cls = 'd' + (+day === +today ? ' today' : '') + (dow === 0 ? ' sun' : dow === 6 ? ' sat' : '') + (holidays[iso] ? ' hol' : '') + (animate ? ' pop' : '');
      out += '<span class="' + cls + '" style="--i:' + d + '"><b>' + d + '</b><i class="' + s + '">' + NAME[s] + '</i></span>';
    }
    var box = $('pdays');
    box.innerHTML = out;
    box.classList.toggle('r6', lead + last.getDate() > 35);
    var ts = codeOn(p, state.team, today), tt = p.t[ts];
    var nextWork = null, nextOff = null;
    for (var j = 1; j < 60 && (nextWork === null || nextOff === null); j++) {
      var dd = new Date(today.getFullYear(), today.getMonth(), today.getDate() + j), cc = codeOn(p, state.team, dd);
      if (nextWork === null && p.t[cc]) nextWork = { j: j, c: cc };
      if (nextOff === null && !p.t[cc]) nextOff = j;
    }
    var dot = $('tdot'), label;
    if (tt) {
      $('ttitle').textContent = '오늘 ' + LONG[ts] + ' · ' + hm(tt[0]) + '~' + hm(tt[1]);
      $('tsub').textContent = '출근 알람 ' + hm(tt[0] - LEAD);
      $('tsub2').textContent = ts === 'N' ? '아침잠 ' + hm(tt[1] + SLEEP_AFTER) + '~' + hm(tt[1] + SLEEP_AFTER + SLEEP_LEN) : '근무 ' + (ts === 'X' ? 24 : ((tt[1] - tt[0] + 24) % 24)) + '시간';
      dot.className = ts;
      label = '오늘 ' + LONG[ts] + ' 근무, 출근 알람 ' + hm(tt[0] - LEAD);
    } else {
      $('ttitle').textContent = '오늘 ' + LONG[ts];
      var nt = nextWork && p.t[nextWork.c];
      $('tsub').textContent = nt ? (nextWork.j === 1 ? '내일 ' : nextWork.j + '일 뒤 ') + LONG[nextWork.c] + ' 알람 ' + hm(nt[0] - LEAD) : '근무 알람 없음';
      $('tsub2').textContent = '오늘은 근무 알람이 조용해요';
      dot.className = 'off';
      label = '오늘은 쉬는 날, 근무 알람은 조용해요';
    }
    $('phone').setAttribute('aria-label', '밤낮 앱 화면: ' + (first.getMonth() + 1) + '월 ' + p.k + (p.teams ? ' ' + (state.team + 1) + '조' : '') + ' 근무 달력과 ' + label);
    // 숫자 셋: 이번 달 야간(당번 · 근무) · 쉬는 날 · 다음 쉬는 날
    var has = function (x) { return p.c.indexOf(x) >= 0; };
    $('s1k').textContent = has('N') ? '이번 달 야간' : has('X') ? '이번 달 당번' : '이번 달 근무';
    $('s1u').textContent = has('N') || has('X') ? '번' : '일';
    setV('s1', String(has('N') || has('X') ? nights : work));
    setV('s2', String(offs));
    setV('s3', nextOff ? 'D-' + nextOff : '-');
  }
  function pickRow(box, items, on, pick) {
    box.innerHTML = items.map(function (t, i) { return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === on) + '">' + t + '</button>'; }).join('');
    box.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      pick(+b.dataset.i);
    };
  }
  function teams() {
    var p = PATS[state.p], box = $('teams');
    box.hidden = !p.teams;
    if (!p.teams) { box.innerHTML = ''; return; }
    var names = []; for (var i = 0; i < p.teams; i++) names.push((i + 1) + '조');
    pickRow(box, names, state.team, function (i) { state.team = i; renderPhone(!reduce); });
  }
  if ($('pdays')) {
    pickRow($('pats'), PATS.map(function (p) { return p.k; }), state.p, function (i) { state.p = i; state.team = 0; teams(); renderPhone(!reduce); });
    teams(); renderPhone(false);
    var base = (window.Bamnat && Bamnat.base) || '';
    fetch(base + 'remote/v1/holidays.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (j && j.data && j.data.days) { j.data.days.forEach(function (x) { holidays[x.date] = x.name; }); renderPhone(false); }
    }).catch(function () {});
    var tl = $('try-link');
    if (tl) tl.addEventListener('click', function (e) {
      e.preventDefault(); $('try').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      var b = $('pats').querySelector('button'); if (b) setTimeout(function () { b.focus({ preventScroll: true }); }, reduce ? 0 : 500);
    });
  }

  /* ---------- 3. 하루가 한 바퀴: 한 바퀴가 24시간(0시가 아래, 12시가 위). 근무 · 잠은 띠, 알람은 점 ---------- */
  var DAY_IN = 7, NIGHT_IN = 19, NIGHT_OUT = 7, dayAlarm = DAY_IN - LEAD, nightAlarm = NIGHT_IN - LEAD;
  var COL = { work: '#93A0FF', sleep: '#FFE7B8', alarm: '#FFB020', heart: '#FF9E86' };
  var KEY = { work: '근무', sleep: '잠', alarm: '알람', heart: '같이 쉬는 날' };
  var MODES = {
    day: { name: '주간 근무 날', head: [hm(DAY_IN), '출근'], sub: '알람 ' + hm(dayAlarm) + ' · 잠 7시간', items: [
      { from: dayAlarm - 7, to: dayAlarm, k: 'sleep', icon: 'moon', title: '잠 ' + hm(dayAlarm - 7) + ' – ' + hm(dayAlarm), text: '근무에 맞춘 잘 시간을 오늘 하루 줄에 보여 줘요.' },
      { at: dayAlarm, k: 'alarm', icon: 'alarm', title: '출근 알람 ' + hm(dayAlarm), text: '주간 근무 날 시각에 울려요. 점점 커지는 소리와 다시 울림까지.' },
      { from: DAY_IN, to: NIGHT_IN, k: 'work', icon: 'cal', title: '주간 근무 ' + hm(DAY_IN) + ' – ' + hm(NIGHT_IN), text: '달력에 이미 채워져 있어요. 야근·대근도 그 날짜를 눌러 적어요.' }] },
    night: { name: '야간 근무 날', head: [hm(NIGHT_IN), '출근'], sub: '알람 ' + hm(nightAlarm) + ' · 아침잠 6시간 반', items: [
      { from: NIGHT_IN, to: NIGHT_OUT, k: 'work', icon: 'cal', title: '야간 근무 ' + hm(NIGHT_IN) + ' – ' + hm(NIGHT_OUT), text: '야간·연장 수당까지 이번 달 예상 월급에 들어가요.' },
      { from: NIGHT_OUT + SLEEP_AFTER, to: NIGHT_OUT + SLEEP_AFTER + SLEEP_LEN, k: 'sleep', icon: 'moon', title: '아침잠 ' + hm(NIGHT_OUT + SLEEP_AFTER) + ' – ' + hm(NIGHT_OUT + SLEEP_AFTER + SLEEP_LEN), text: '야간 뒤 잘 시간도 계획에 넣고, 자는 동안 방해 금지를 켤 수 있어요.' },
      { at: nightAlarm, k: 'alarm', icon: 'alarm', title: '출근 알람 ' + hm(nightAlarm), text: '야간 날은 저녁 시각에. 주간 날 알람과 따로 맞춰져요.' },
      { ref: 1, k: 'heart', icon: 'heart', title: '가족에게 \'지금 자는 중\'', text: '근무표를 나눈 가족이 몇 시쯤 깨는지 알아요. 링크마다 켜고 꺼요.' }] },
    off: { name: '쉬는 날', head: ['알람 없음', ''], sub: '근무 알람도 쉬어요', items: [
      { from: 0.5, to: 9, k: 'sleep', icon: 'moon', title: '푹 자기 00:30 – 09:00', text: '쉬는 날엔 근무 알람이 울리지 않아요.' },
      { from: 11, to: 20, k: 'heart', icon: 'heart', title: '같이 쉬는 날', text: '가족·동료와 근무표를 나누면 서로 같이 쉬는 날이 보여요.' },
      { ref: -1, k: 'work', icon: 'won', title: '이번 달 쉬는 날과 남은 연차', text: '달력에서 쉬는 날 수와 남은 연차를 바로 봐요.' }] }
  };
  var CX = 130, R = 92, W = 18;
  function pt(h, r) { var a = (h / 24) * Math.PI * 2 + Math.PI / 2; return [CX + r * Math.cos(a), CX + r * Math.sin(a)]; }
  function arcPath(h1, h2) {
    var span = ((h2 - h1) % 24 + 24) % 24 || 24, a = pt(h1, R), b = pt(h1 + span, R);
    return 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'A' + R + ' ' + R + ' 0 ' + (span > 12 ? 1 : 0) + ' 1 ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1);
  }
  function dialBase() {
    var r2 = R - 34, s = '<circle cx="130" cy="130" r="' + R + '" fill="none" stroke="#FFFFFF" stroke-opacity=".09" stroke-width="' + W + '"/>';
    s += '<path d="M' + (CX - r2) + ' 130a' + r2 + ' ' + r2 + ' 0 0 1 ' + (2 * r2) + ' 0z" fill="#FFE7B8" fill-opacity=".14"/>';
    s += '<path d="M' + (CX - r2) + ' 130a' + r2 + ' ' + r2 + ' 0 0 0 ' + (2 * r2) + ' 0z" fill="#000000" fill-opacity=".18"/>';
    for (var i = 0; i < 24; i++) {
      var big = i % 6 === 0, a = pt(i, R + 15), b = pt(i, R + (big ? 21 : 18));
      s += '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" stroke="#FFFFFF" stroke-opacity="' + (big ? 0.7 : 0.28) + '" stroke-width="' + (big ? 2 : 1.4) + '" stroke-linecap="round"/>';
    }
    [0, 6, 12, 18].forEach(function (h) { var p = pt(h, R - 24); s += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 4.5).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor" style="color:var(--hero-2)">' + h + '</text>'; });
    s += '<g id="arcs"></g>';
    s += '<g transform="translate(119 90)" fill="none" stroke="#FFE7B8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></g>';
    s += '<g transform="translate(119 148)" fill="none" stroke="currentColor" style="color:var(--hero-2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 14.2A8 8 0 019.8 4.5a8 8 0 109.7 9.7z"/></g>';
    return s;
  }
  var dial = $('dial'), legend = $('legend'), mode = 'night', pinned = null;
  function hi(i) {
    var m = MODES[mode], target = i == null ? null : (m.items[i].ref != null ? m.items[i].ref : i);
    dial.querySelectorAll('.arc').forEach(function (a) { var k = +a.getAttribute('data-i'); a.classList.toggle('dim', target != null && target >= 0 && k !== target); });
    legend.querySelectorAll('li').forEach(function (li, k) { li.classList.toggle('hi', k === i); var b = li.querySelector('button'); if (b) b.setAttribute('aria-pressed', k === pinned ? 'true' : 'false'); });
  }
  function fillLegend(m) {
    // 줄 하나는 단추: 마우스를 올리거나, 누르거나, 자판으로 골라도 다이얼의 그 칸이 밝아져요.
    legend.innerHTML = m.items.map(function (it, i) {
      return '<li data-i="' + i + '"><button type="button" aria-pressed="false"><span class="ri ' + it.k + '">' + ICON[it.icon] + '</span><span class="tx"><strong>' + it.title + '</strong><span>' + it.text + '</span></span></button></li>';
    }).join('');
    legend.querySelectorAll('li').forEach(function (li) {
      var i = +li.dataset.i, b = li.querySelector('button');
      li.addEventListener('mouseenter', function () { hi(i); }); li.addEventListener('mouseleave', function () { hi(pinned); });
      b.addEventListener('click', function () { pinned = pinned === i ? null : i; hi(pinned); });
    });
  }
  function drawMode(name, animate) {
    mode = name; pinned = null;
    var m = MODES[name], s = '', kinds = [];
    m.items.forEach(function (it, i) {
      if (it.from == null && it.at == null) return;
      if (kinds.indexOf(it.k) < 0) kinds.push(it.k);
      if (it.at != null) {
        var p = pt(it.at, R);
        s += '<circle class="arc" data-i="' + i + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="8" fill="' + COL.alarm + '" stroke="#14162B" stroke-width="3"/>';
      } else {
        s += '<path class="arc' + (animate ? ' draw' : '') + '" data-i="' + i + '" d="' + arcPath(it.from, it.to) + '" fill="none" stroke="' + COL[it.k] + '" stroke-width="' + W + '" stroke-linecap="round" pathLength="1"/>';
      }
    });
    // 띠 위에 알람 점이 오게: 점은 맨 뒤에
    var g = dial.querySelector('#arcs');
    g.innerHTML = s.replace(/(<circle class="arc"[^>]*\/>)(.*)$/, '$2$1');
    if (animate) requestAnimationFrame(function () { requestAnimationFrame(function () { g.querySelectorAll('path.draw').forEach(function (p, k) { p.style.transitionDelay = (k * 0.12) + 's'; p.classList.remove('draw'); }); }); });
    dial.setAttribute('aria-label', m.name + '의 하루: ' + m.items.filter(function (it) { return it.from != null || it.at != null; }).map(function (it) { return it.title.replace(' – ', '부터 ') + (it.from != null ? '까지' : ''); }).join(', '));
    $('dHead').textContent = m.head[0]; $('dWord').textContent = m.head[1]; $('dSub').textContent = m.sub;
    $('dKeys').innerHTML = kinds.map(function (k) { return '<li><i class="' + (k === 'alarm' ? 'dot' : '') + '" style="--c:' + COL[k] + '"></i>' + KEY[k] + '</li>'; }).join('');
    fillLegend(m);
    hi(null);
  }
  if (dial) {
    dial.innerHTML = dialBase();
    // 그날의 줄은 쪽을 열 때부터 자리를 차지해요(다이얼이 보일 때 그려도 아래가 밀리지 않게).
    drawMode('night', false);
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { drawMode(mode, true); io.disconnect(); } }, { threshold: 0.3 }); io.observe(dial);
    }
    document.querySelectorAll('.modes button').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('.modes button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        drawMode(b.dataset.mode, !reduce);
      });
    });
  }

  /* ---------- 4. 누구의 근무든 ---------- */
  // 알바와 현장은 따로(알바는 주휴·알바 월급, 현장은 일당), 혼자 하는 가게, 투자도 한 자리씩.
  var WHO = [
    { tab: '교대 근무자', tag: '교대 근무자', h: '근무 순서만 고르면<br>몇 년치가 한 번에', img: '01-calendar', alt: '밤낮 앱의 한 달 근무 달력', li: [['3조2교대·4조2교대·4조3교대·주야비휴', '순서와 첫날만 고르면 달력이 채워져요.'], ['근무마다 다른 알람', '주간·야간마다 다른 시각, 쉬는 날엔 조용해요.'], ['야간·휴일 수당까지', '이번 달 예상 월급을 미리 봐요.']], more: ['shift/', '내 교대 순서로 달력 만들어&nbsp;보기'] },
    { tab: '간호사·병원', tag: '매달 바뀌는 듀티표', h: '근무표 나오는 날,<br>찍으면 한 달 끝', img: '02-roster', alt: '밤낮 앱의 근무표 사진 넣기 화면', li: [['사진·엑셀·PDF 근무표', '열면 내 줄을 찾아 달력에 넣어요.'], ['헷갈리는 날은 따로', '바로 고칠 수 있게 짚어 줘요.'], ['나이트 뒤 잘 시간', '오늘 하루 줄에 낮잠까지 들어가요.']], more: ['form/duty/', '듀티표 예시 보기'] },
    { tab: '직장인', tag: '일근·사무직', h: '야근·연차·공휴일을<br>한 달력에', img: '12-leave', alt: '밤낮 앱의 남은 연차 화면', li: [['연차는 저절로', '입사일만 넣으면 생기는 날·없어지는 날까지.'], ['야근·특근은 그 자리에서', '날짜를 눌러 적으면 이번 달 월급에 들어가요.'], ['공휴일·대체공휴일', '내 달력에 함께 보여요.']], more: ['calc/salary/', '월급 실수령액 계산하기'] },
    { tab: '알바', tag: '알바·시급', h: '일한 시간만 적으면<br>주휴까지 이번 달 월급', img: '05-pay', alt: '밤낮 앱의 이번 달 예상 월급 화면', li: [['일한 날과 시간', '출퇴근 시각을 적으면 이번 달 시간이 쌓여요.'], ['주휴수당은 주마다', '주 15시간을 넘긴 주를 따져 더해요.'], ['세금·4대보험 뺀 금액', '통장에 들어올 돈을 미리 봐요.']], more: ['calc/alba/', '알바 월급 계산하기'] },
    { tab: '현장', boss: true, tag: '현장·프리랜서', h: '어느 현장 며칠,<br>일당까지 달력에', img: '09-field', alt: '밤낮 앱의 현장 일정·일당 화면', li: [['일한 날·현장·일당', '칸마다 적으면 이번 달 번 돈이 한눈에.'], ['받을 돈 챙기기', '아직 못 받은 돈을 따로 보여 줘요.'], ['계약금·잔금까지', '건마다 받은 돈과 남은 돈을 나눠 적어요.']], more: ['calc/daily/', '일당 세금 계산하기'] },
    { tab: '가게', boss: true, tag: '가게를 하는 분', h: '오늘 매출과 쉬는 날을<br>한 달력에', img: '14-ledger', alt: '밤낮 앱의 가계부 화면', li: [['결제 수단별 매출', '카드·현금·배달로 나눠 적고, 마감 시재도 맞춰 봐요.'], ['카드 대금 들어온 날', '그날 카드 매출이 입금됐는지 표시해요.'], ['부가세·종합소득세', '세금 낼 달을 달력에서 미리 알려 줘요.']], more: ['calc/shop/', '쉬는 날로 하루 매출 목표 계산하기'] },
    { tab: '투자', tag: '주식·ETF·코인', h: '사고판 날과 그날 손익을<br>달력 한 칸에', img: '01-calendar', alt: '밤낮 앱의 한 달 달력', li: [['매매 기록', '국내·해외 주식, ETF, 코인을 사고판 날에 적어요.'], ['그날 손익', '달력 칸마다 수익과 손실이 보여요.'], ['넣은 돈도 함께', '입금한 날도 같은 달력에 남아요.']], more: null },
    { tab: '팀 리더', tag: '근무표를 짜는 리더', h: '팀 근무표,<br>링크 하나로 공유', img: '06-team', alt: '밤낮 앱의 팀 근무표 화면', li: [['팀원마다 자기 근무만', '팀원은 앱 없이도 링크로 열어 봐요.'], ['근무 신청도 링크로', '날마다 몇 명이 신청했는지 한눈에.'], ['무리한 배치 짚기', '연속 근무, 야간 바로 뒤 주간을 알려 줘요.']], more: ['shift/print/', '조 나란히 근무표 인쇄하기'] },
    { tab: '사장님', boss: true, tag: '직원을 둔 사장님', h: '알바 스케줄부터<br>급여 대장까지', img: '07-boss', alt: '밤낮 앱의 사장님 직원 근무 화면', li: [['요일별 직원 근무표', '출퇴근은 직원에게 보낸 링크로 기록해요.'], ['주휴·가산까지 급여 대장', '근무 시간과 시급으로 달마다 만들어요.'], ['근로계약서 링크 서명', '만들어 보내면 직원이 링크로 서명해요.']], more: ['form/alba-week/', '알바 주간 스케줄표 예시 보기'] },
    { tab: '가족', tag: '가족과 근무 나누기', h: '아빠 지금 자요?<br>링크 하나로 알아요', img: '10-family', alt: '밤낮 앱의 가족과 나눈 근무 화면', li: [['같이 쉬는 날', '받은 근무표로 서로 겹치는 쉬는 날을 보여 줘요.'], ['지금 자는 중 · 몇 시쯤 깸', '보내는 사람이 링크마다 켜고 꺼요.'], ['내 달력과 오가며', '받은 달력과 내 달력을 한 앱에서 봐요.']], more: null }
  ];
  var whoTabs = $('whoTabs'), whoPanel = $('whoPanel');
  // 2.3 앱 화면이 있는 사람은 assets/app/sky/who-<이름>(크기는 만든 쪽이 data-sky에 적어요), 없으면 옛 화면(첫 쪽 임시 그림).
  var whoSky = {};
  try { whoSky = JSON.parse((whoPanel && whoPanel.getAttribute('data-sky')) || '{}'); } catch (e) { whoSky = {}; }
  // '·'으로 시작하는 줄이 생기지 않게 '·' 뒤에서만 꺾어요(만든 쪽의 dot_breaks와 같은 규칙).
  var dots = function (t) { return String(t).replace(/ · /g, '&nbsp;· ').replace(/(\S)·(?=\S)/g, '$1\u2060·<wbr>'); };
  function whoPic(w) {
    var k = 'who-' + w.img, s = whoSky[k];
    var dir = s ? '../assets/app/sky/who-' : '../assets/app/', wh = s || [360, 640];
    return '<div class="pic"><img src="' + dir + w.img + '-360.webp" srcset="' + dir + w.img + '-360.webp 360w, ' + dir + w.img + '-720.webp 720w" sizes="300px" width="' + wh[0] + '" height="' + wh[1] + '" alt="' + w.alt + '" loading="lazy" decoding="async"></div>';
  }
  // 현장 · 가게 · 사장님 칸 끝에는 홈페이지 길 한 줄(모집 쪽이 열려 있을 때).
  var whoPro = !!(whoPanel && whoPanel.getAttribute('data-pro'));
  function whoBoss(w) {
    // 제 줄에 서요(한 줄에 두 링크가 서면 글 칸 폭 재기가 어긋나요).
    return w.boss && whoPro ? '<div><a class="tbtn" href="../pro/">' + dots('내 업체 홈페이지도 무료로') + ICON.chev.replace('<svg ', '<svg class="chev" ') + '</a></div>' : '';
  }
  function whoTxt(w) {
    return '<div class="txt"><span class="tag">' + dots(w.tag) + '</span><h3>' + dots(w.h) + '</h3><ul>' +
      w.li.map(function (x) { return '<li>' + ICON.check + '<span><b>' + dots(x[0]) + '</b><span>' + dots(x[1]) + '</span></span></li>'; }).join('') + '</ul>' +
      (w.more ? '<a class="tbtn" href="' + w.more[0] + '">' + dots(w.more[1]) + ICON.chev.replace('<svg ', '<svg class="chev" ') + '</a>' : '') + whoBoss(w) + '</div>';
  }
  // 넓은 화면 글 칸 = 열 칸 가운데 가장 넓은 글의 폭(440까지). 보이지 않는 자리에 칸마다 그려 글자 끝을 재요(글꼴이 온 뒤 · 폭이 바뀌면 다시).
  function whoWidth() {
    if (!whoPanel || !(document.documentElement.clientWidth >= 900)) return;
    var probe = document.createElement('div');
    probe.className = whoPanel.className;
    probe.setAttribute('aria-hidden', 'true');
    probe.style.cssText = 'position:absolute;left:-9999px;top:0;width:2000px;display:block;visibility:hidden;padding:0';
    document.body.appendChild(probe);
    var max = 0;
    WHO.forEach(function (w) {
      probe.innerHTML = whoTxt(w);
      var t = probe.firstChild; t.style.display = 'inline-block';
      var left = t.getBoundingClientRect().left, walk = document.createTreeWalker(t, NodeFilter.SHOW_TEXT), n;
      while ((n = walk.nextNode())) { var r = document.createRange(); r.selectNodeContents(n); [].forEach.call(r.getClientRects(), function (x) { max = Math.max(max, x.right - left); }); }
    });
    document.body.removeChild(probe);
    if (max > 0) whoPanel.style.setProperty('--who-text', Math.min(440, Math.ceil(max) + 1) + 'px');
  }
  function who(i, focus) {
    var w = WHO[i];
    whoTabs.querySelectorAll('button').forEach(function (b, k) {
      b.setAttribute('aria-selected', k === i ? 'true' : 'false'); b.tabIndex = k === i ? 0 : -1;
      if (k === i) { if (focus) b.focus(); if (focus !== undefined) b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); }
    });
    whoPanel.setAttribute('aria-labelledby', 'who-' + i);
    whoPanel.innerHTML = whoTxt(w) + whoPic(w);
  }
  if (whoTabs) {
    whoTabs.innerHTML = WHO.map(function (w, i) { return '<button type="button" role="tab" id="who-' + i + '" aria-controls="whoPanel">' + w.tab + '</button>'; }).join('');
    whoTabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) who([].indexOf.call(whoTabs.children, b), false); });
    whoTabs.addEventListener('keydown', function (e) {
      var cur = [].findIndex.call(whoTabs.children, function (b) { return b.getAttribute('aria-selected') === 'true'; });
      var go = { ArrowRight: (cur + 1) % WHO.length, ArrowLeft: (cur + WHO.length - 1) % WHO.length, Home: 0, End: WHO.length - 1 }[e.key];
      if (go !== undefined) { e.preventDefault(); who(go, true); }
    });
    who(0);
    whoWidth();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(whoWidth);
    var wt = null;
    window.addEventListener('resize', function () { clearTimeout(wt); wt = setTimeout(whoWidth, 150); });
  }

  /* ---------- 5. 근무 날의 모든 순간: 넘기는 카드 + '1 / 9'와 앞 · 다음 ---------- */
  var rail = $('rail');
  if (rail) {
    var cards = rail.querySelectorAll('.moment'), prev = $('gPrev'), next = $('gNext'), count = $('gCount');
    var at = function () {
      var r = rail.getBoundingClientRect(), best = 0, bd = 1e9, left = r.left + parseFloat(getComputedStyle(rail).scrollPaddingLeft || 0);
      cards.forEach(function (c, i) { var d = Math.abs(c.getBoundingClientRect().left - left); if (d < bd) { bd = d; best = i; } });
      return best;
    };
    var mark = function () {
      var i = at(), end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
      count.textContent = (end ? cards.length : i + 1) + ' / ' + cards.length;
      prev.disabled = rail.scrollLeft <= 2; next.disabled = end;
    };
    var go = function (dir) { var c = cards[Math.max(0, Math.min(cards.length - 1, at() + dir))]; rail.scrollTo({ left: c.offsetLeft - rail.firstElementChild.offsetLeft, behavior: reduce ? 'auto' : 'smooth' }); };
    prev.onclick = function () { go(-1); }; next.onclick = function () { go(1); };
    var railTick = 0; rail.addEventListener('scroll', function () { cancelAnimationFrame(railTick); railTick = requestAnimationFrame(mark); }, { passive: true });
    window.addEventListener('resize', mark); mark();
  }

  /* ---------- 6. 주휴수당, 여기서 바로 ---------- */
  var qH = $('qHours');
  if (qH && window.Bamnat) {
    var B = window.Bamnat, wage = 10320;
    var wonHtml = function (n) { return B.won(n).replace(/원$/, '<small>원</small>'); };
    // 주휴는 계산기 쪽과 같은 식(Bamnat.f.juhyu, 앱과 같은 사례로 시험)으로만 셈해요.
    var qcalc = function () {
      var hrs = +qH.value, r = B.f.juhyu(wage, hrs * 60);
      qH.style.setProperty('--p', ((hrs - qH.min) / (qH.max - qH.min) * 100) + '%');
      $('qH').textContent = hrs; $('qOut').innerHTML = wonHtml(r.pay);
      $('qMonth').textContent = r.holMin ? '한 달 약 ' + B.won(r.monthPay) : '주 15시간부터 생겨요';
    };
    qH.addEventListener('input', qcalc);
    B.ready.then(function () {
      var y = B.years()[0] || new Date().getFullYear(); wage = B.rateFor(y).minimumHourlyWage || wage;
      // 칩 글은 짧게('2026년 10,320원'): 휴대폰 폭에서 칩 안 두 줄이 되지 않게(이름은 묶음의 '최저시급 연도').
      B.yearChips($('qYears'), function (yy) { wage = B.rateFor(yy).minimumHourlyWage; qcalc(); }, function (yy) { return yy + '년 ' + B.rateFor(yy).minimumHourlyWage.toLocaleString('ko-KR') + '원'; }); qcalc();
    });
    qcalc();
  }

  /* ---------- 7. 휴대폰 아래 받기 띠(6절 2번): 첫 화면 단추가 화면 위로 지나간 뒤 나오고, 마지막 구획의 단추가 보이거나 지나면 숨어요 ---------- */
  var dock = $('dock'), appBtn = document.querySelector('[data-app]'), finalBtn = document.querySelector('[data-final]');
  if (dock && appBtn && finalBtn && 'IntersectionObserver' in window) {
    var st = { app: false, fin: false };
    var upd = function () {
      var on = st.app && !st.fin;
      dock.classList.toggle('on', on); dock.setAttribute('aria-hidden', on ? 'false' : 'true');
      dock.querySelectorAll('a, button').forEach(function (el) { el.tabIndex = on ? 0 : -1; });
    };
    new IntersectionObserver(function (e) { st.app = !e[0].isIntersecting && e[0].boundingClientRect.bottom <= 0; upd(); }).observe(appBtn);
    new IntersectionObserver(function (e) { st.fin = e[0].isIntersecting || e[0].boundingClientRect.bottom <= 0; upd(); }).observe(finalBtn);
    // 단추에 걸치지 않고 한 번에 건너뛰면(End · 맨 위로) IntersectionObserver가 부르지 않아요(calc.js와 같이 굴릴 때도 한 프레임에 한 번).
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () {
        tick = false;
        var app = appBtn.getBoundingClientRect().bottom <= 0, fin = finalBtn.getBoundingClientRect().top < window.innerHeight;
        if (app !== st.app || fin !== st.fin) { st.app = app; st.fin = fin; upd(); }
      });
    }, { passive: true });
  }
})();
