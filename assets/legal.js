/* 2.3 법 문서 틀의 작은 스크립트: 머리(상표 · 지금 읽는 항 · 목차 · 읽은 만큼), 목차 시트(넓은 화면은 왼쪽 목차), 맨 위로,
   휴대폰에서 표의 줄마다 한 장. 글은 하나도 바꾸지 않아요: 있는 마디에 이름표(class · data-label · id)를 달고 '한눈에 보기'를 카드로
   묶기만 해요. 스크립트가 꺼져 있어도 글은 다 보여요. 바깥 요청 · 쿠키 · 저장은 없어요. */
(function () {
  'use strict';
  var main = document.querySelector('main');
  if (!main || document.querySelector('.lg-bar')) return;
  var me = document.currentScript || document.querySelector('script[src$="legal.js"]');
  var home = me ? new URL('../', me.src).href : '/';
  var SVG = function (d, extra) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + d + '</svg>';
  };
  // 사이트 머리와 같은 다이얼: 눈금 스물넷, 낮 반원, 금빛 점.
  var ticks = '';
  for (var i = 0; i < 24; i++) {
    var big = i % 6 === 0;
    ticks += '<line x1="32" y1="' + (big ? 3 : 5) + '" x2="32" y2="' + (big ? 8 : 7.2) + '" stroke-width="' + (big ? 2.2 : 1.4) + '" opacity="' + (big ? 1 : 0.5) + '" transform="rotate(' + i * 15 + ' 32 32)"/>';
  }
  var DIAL = '<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="currentColor" stroke-linecap="round">' + ticks + '</g>' +
    '<circle cx="32" cy="32" r="18" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M14 32a18 18 0 0 1 36 0z" fill="currentColor"/>' +
    '<circle class="dot" cx="32" cy="41" r="2.4"/></svg>';
  var LIST = SVG('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".6" fill="currentColor"/><circle cx="4.5" cy="12" r=".6" fill="currentColor"/><circle cx="4.5" cy="18" r=".6" fill="currentColor"/>');
  var UP = SVG('<path d="M6 15l6-6 6 6"/>', ' stroke-width="2.4"');
  var DOWN = SVG('<path d="M6 9l6 6 6-6"/>', ' stroke-width="2.2"');
  var X = SVG('<path d="M6 6l12 12M18 6L6 18"/>', ' stroke-width="2.2"');
  var text = function (el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); };
  var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };

  // 항: 본문의 h2. '1-1.'처럼 시작하면 앞 큰 항의 작은 항이에요(처리방침 1항 16 · 2항 7 · 11항 14).
  var heads = Array.prototype.slice.call(main.querySelectorAll('h2'));
  var items = [];
  heads.forEach(function (h, n) {
    if (!h.id) h.id = 'lg-' + (n + 1);
    var name = text(h);
    if (/^\d+-\d+/.test(name) && items.length) {
      h.classList.add('lg-sub');
      items[items.length - 1].subs.push({ h: h, name: name });
    } else {
      items.push({ h: h, name: name, subs: [] });
    }
  });

  // 5 한눈에 보기: 그 h2와 다음 h2 앞까지를 카드 하나로 묶어요(마디는 옮기기만).
  heads.forEach(function (h) {
    if (text(h) !== '한눈에 보기' || h.parentNode !== main) return;
    var box = document.createElement('section');
    box.className = 'lg-glance';
    h.parentNode.insertBefore(box, h);
    var el = h;
    while (el && !(el !== h && el.tagName === 'H2')) { var next = el.nextSibling; box.appendChild(el); el = next; }
  });

  // 7 표: 첫 줄이 칸 이름(th)이면 줄마다 칸 이름을 달아 휴대폰에서 한 장씩(폭 699 아래).
  Array.prototype.forEach.call(main.querySelectorAll('table'), function (t) {
    var rows = t.rows;
    if (!rows.length) return;
    // 줄마다 칸 이름(th)이 앞에 있는 표(받는 자 · 맡기는 일 …)는 한 장 안에서 이름 → 값으로 쌓아요.
    if (rows[0].querySelector('td')) { t.classList.add('lg-kv'); return; }
    var labels = Array.prototype.map.call(rows[0].cells, text);
    rows[0].classList.add('lg-head');
    for (var r = 1; r < rows.length; r++) {
      var c = 0;
      Array.prototype.forEach.call(rows[r].cells, function (td) {
        if (labels[c]) td.setAttribute('data-label', labels[c]);
        c += td.colSpan || 1;
      });
    }
    t.classList.add('lg-rows');
  });

  // 목차 줄: 큰 항마다 한 줄, 작은 항이 있으면 그 수와 펼치기.
  var listHtml = function (where) {
    return '<ul class="lg-list">' + items.map(function (it, n) {
      var subs = it.subs.length ? '<span class="lg-n" aria-hidden="true">' + it.subs.length + '</span>' +
        '<button class="lg-more" type="button" aria-expanded="false" aria-controls="' + where + '-s' + n + '" aria-label="' + esc(it.name) + ' 펼치기">' + DOWN + '</button>' : '';
      var inner = it.subs.length ? '<ul id="' + where + '-s' + n + '" hidden>' + it.subs.map(function (s) {
        return '<li><div class="lg-row"><a href="#' + s.h.id + '">' + esc(s.name) + '</a></div></li>';
      }).join('') + '</ul>' : '';
      return '<li><div class="lg-row" data-i="' + n + '"><a href="#' + it.h.id + '">' + esc(it.name) + '</a>' + subs + '</div>' + inner + '</li>';
    }).join('') + '</ul>';
  };

  var bar = document.createElement('div');
  bar.className = 'lg-bar';
  bar.innerHTML = '<div class="lg-in"><a class="lg-brand" href="' + home + '" aria-label="밤낮 처음으로">' + DIAL + '<span class="lg-name">밤낮</span></a>' +
    '<span class="lg-now" aria-hidden="true"></span>' +
    (items.length ? '<button class="lg-toc-btn" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="lg-toc">' + LIST + '목차</button>' : '') +
    '</div><i class="lg-progress" aria-hidden="true"></i>';
  document.body.insertBefore(bar, document.body.firstChild);

  var sheet = null, side = null;
  if (items.length) {
    sheet = document.createElement('dialog');
    sheet.className = 'lg-sheet';
    sheet.id = 'lg-toc';
    sheet.setAttribute('aria-labelledby', 'lg-toc-h');
    sheet.innerHTML = '<span class="lg-grip" aria-hidden="true"></span><header><h2 id="lg-toc-h">목차</h2><button class="lg-x" type="button" aria-label="닫기">' + X + '</button></header>' + listHtml('lg-t');
    document.body.appendChild(sheet);
    side = document.createElement('nav');
    side.className = 'lg-side';
    side.setAttribute('aria-label', '목차');
    side.innerHTML = listHtml('lg-d');
    document.body.insertBefore(side, main);
  }
  var top = document.createElement('button');
  top.className = 'lg-top';
  top.type = 'button';
  top.hidden = true;
  top.setAttribute('aria-label', '맨 위로');
  top.innerHTML = UP;
  document.body.appendChild(top);

  var btn = bar.querySelector('.lg-toc-btn');
  var jumped = false;
  var close = function () { if (sheet && sheet.open) { sheet.close(); } };
  if (sheet) {
    // 닫으면 목차 단추로 돌아가요. 목차에서 항을 골라 닫았으면 그 항에 머물러요.
    sheet.addEventListener('close', function () { btn.setAttribute('aria-expanded', 'false'); if (!jumped) btn.focus({ preventScroll: true }); jumped = false; });
    btn.addEventListener('click', function () {
      sheet.showModal();
      btn.setAttribute('aria-expanded', 'true');
      // 지금 읽는 항에 맞춰 시트만 굴려요(뒤의 쪽은 그 자리 그대로).
      var now = sheet.querySelector('.lg-row.now a') || sheet.querySelector('.lg-list a');
      if (now) { now.focus({ preventScroll: true }); sheet.scrollTop = Math.max(0, now.offsetTop - sheet.clientHeight / 2); }
    });
    sheet.querySelector('.lg-x').addEventListener('click', close);
    sheet.addEventListener('click', function (e) { if (e.target === sheet) close(); });
  }
  [sheet, side].forEach(function (box) {
    if (!box) return;
    box.addEventListener('click', function (e) {
      var more = e.target.closest('.lg-more');
      if (more) {
        var open = more.getAttribute('aria-expanded') !== 'true';
        more.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.getElementById(more.getAttribute('aria-controls')).hidden = !open;
        return;
      }
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var target = document.getElementById(a.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      if (box === sheet) { jumped = true; sheet.close(); }
      target.scrollIntoView();
      if (history.replaceState) history.replaceState(null, '', '#' + target.id);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
  top.addEventListener('click', function () { window.scrollTo(0, 0); bar.querySelector('.lg-brand').focus({ preventScroll: true }); });

  // 지금 읽는 항: 머리 아래(76)를 지난 마지막 h2. 머리에는 그 큰 항 이름, 목차에는 옅은 주색.
  var nowEl = bar.querySelector('.lg-now'), line = bar.querySelector('.lg-progress'), h1 = main.querySelector('h1');
  var last = -1, ticking = false;
  var mark = function () {
    ticking = false;
    var y = window.scrollY || document.documentElement.scrollTop;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.classList.toggle('on', !!h1 && h1.getBoundingClientRect().bottom < 60);
    line.style.width = (max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0) + '%';
    top.hidden = y < window.innerHeight;
    var at = -1;
    for (var k = 0; k < items.length; k++) {
      if (items[k].h.getBoundingClientRect().top <= 80) at = k; else break;
    }
    if (at === last) return;
    last = at;
    nowEl.textContent = at >= 0 ? items[at].name : '';
    [sheet, side].forEach(function (box) {
      if (!box) return;
      Array.prototype.forEach.call(box.querySelectorAll('.lg-row[data-i]'), function (row) {
        var here = +row.getAttribute('data-i') === at;
        row.classList.toggle('now', here);
        var a = row.querySelector('a');
        if (here) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    });
  };
  var ask = function () { if (!ticking) { ticking = true; requestAnimationFrame(mark); } };
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  mark();
})();
