// 밤낮 첫 쪽 '밤낮 거리' : 시각이 하늘과 그림을 정하고, 적은 이름이 간판이 돼요. 스크립트가 없어도 글과 길은 모두 보여요.
(() => {
  const d = document, $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const root = d.documentElement, hero = $('#hero'), dial = $('#dial'), still = $('#still'), canvas = $('#sky');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, save = Boolean(navigator.connection && navigator.connection.saveData);
  const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const css = (c) => `rgb(${c.map(Math.round).join(' ')})`;

  // ---------- 하늘 ----------
  const SKY = [[0, '#070B2A', '#151A52', '#2A2F78'], [4.6, '#0B1038', '#232867', '#4A3F8E'], [6, '#38408F', '#7C64B4', '#FFB79C'], [7.4, '#4C9BEE', '#A5CFF7', '#FFE9CF'], [12, '#4FA9FF', '#9AD6FF', '#EAF7FF'],
    [15.8, '#4FA5FA', '#9FD2FA', '#FFF1D8'], [17.4, '#4B4AB4', '#8C62BE', '#FFB083'], [18.4, '#33328E', '#6D4AA2', '#FF9477'], [19.6, '#151A56', '#33307E', '#7A4F9E'], [21, '#0A0F36', '#1C2163', '#343A86'], [24, '#070B2A', '#151A52', '#2A2F78']]
    .map(([h, ...c]) => [h, ...c.map(hex)]);
  const LIT = [[0, 1], [5, .9], [6.6, 0], [17, 0], [19, 1], [24, 1]];
  const between = (table, h) => { let i = 1; while (i < table.length - 1 && table[i][0] < h) i += 1; return [table[i - 1], table[i], (h - table[i - 1][0]) / (table[i][0] - table[i - 1][0])]; };
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };

  // ---------- 하루의 그림: 가까운 두 장을 겹쳐요 ----------
  const hours = JSON.parse(hero.dataset.hours).map(([h, c]) => [h, hex(c)]);
  const roads = [...hours, [24, hours[0][1]]]; // 자정으로 이어지게
  const FEW = [0, 5, 6, 7, 10.5, 14.5, 17.5, 18.3, 20, 24];
  const loop = innerWidth < 960 ? roads.filter(([h]) => FEW.includes(h)) : roads; // 폰은 아홉 장으로 가볍게
  const frames = new Map();
  const wide = () => (innerWidth >= 960 && canvas.clientWidth * Math.min(devicePixelRatio || 1, 2) > 1300 ? 2000 : 1200); // 폰은 늘 1200: 그림 열여섯 장이 모두 와야 하루가 돌아요
  let ext = 'webp', size = 1200, hour = 14.5, wanted = false;
  const load = (h) => {
    const k = h % 24;
    if (!frames.has(k)) {
      const im = new Image();
      im.decoding = 'async';
      frames.set(k, { im, ok: false, k });
      im.onload = () => { (im.decode ? im.decode() : Promise.resolve()).then(() => { frames.get(k).ok = true; paint(); }, () => {}); };
      im.src = `assets/street/w-${String(Math.round(k * 10)).padStart(3, '0')}-${size}.${ext}`;
    }
    return frames.get(k);
  };
  const ctx = canvas.getContext('2d');
  // 폰은 하루를 1200짜리로 돌리고, 멈춘 장면만 2000짜리로 바꿔 끼워요: 3배 화면에서도 가위와 창틀이 또렷해요.
  // 바꿔 끼우기는 쪽이 다 온 뒤 4초가 지나 한가할 때부터예요(HQ-4221): 처음 3.5초에는 1200짜리와 글꼴만 받아요
  const hi = new Map(), sharp = () => !save && size < 2000 && canvas.clientWidth * (devicePixelRatio || 1) > 1300;
  // 느린 망(3G 아래)에서는 다른 시각의 그림도 쪽이 다 오고 3.5초 뒤에 받아요. 빠른 망은 바로 받아 하루를 돌려요
  const slow = /2g|3g/.test((navigator.connection && navigator.connection.effectiveType) || '');
  const loaded = new Promise((ok) => { if (d.readyState === 'complete') ok(); else addEventListener('load', ok, { once: true }); });
  let quiet = false;
  loaded.then(() => setTimeout(() => (window.requestIdleCallback || setTimeout)(() => { quiet = true; if (shown && !turning && sharp()) sharpen(shown.k); }, { timeout: 2000 }), 4000));
  const sharpen = (k) => {
    if (hi.has(k)) return;
    const im = new Image();
    im.decoding = 'async';
    hi.set(k, { im, ok: false });
    im.onload = () => { (im.decode ? im.decode() : Promise.resolve()).then(() => { hi.get(k).ok = true; paint(); }, () => {}); };
    im.src = `assets/street/w-${String(Math.round(k * 10)).padStart(3, '0')}-2000.${ext}`;
  };
  const best = (f) => { const h = !turning && hi.get(f.k); return h && h.ok ? h.im : f.im; };
  // 늘 가까운 한 장면만, 겹치지 않고 한 번에 바꿔 그려요: 사람이 반쯤 비친 때가 한 번도 없어요(HQ-4222, 하루를 돌릴 때도 끌 때도)
  let queued = false, shown = null;
  function paint() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const [a, b, raw] = between(loop, hour);
      const fa = frames.get(a[0] % 24), fb = frames.get(b[0] % 24), near = raw < .5 ? fa : fb, far = near === fa ? fb : fa;
      const one = near && near.ok ? near : far && far.ok ? far : null;
      if (!one) return;
      shown = one;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(best(shown), 0, 0, canvas.width, canvas.height);
      clearTimeout(still.sharpT);
      if (quiet && sharp()) still.sharpT = setTimeout(() => { if (!turning) sharpen(shown.k); }, 500);
      canvas.classList.add('on');
      still.style.cssText = 'opacity:0;filter:none';
    });
  }

  const SAY = [[0, '밤 근무 중, 야간 수당이 저절로 더해져요'], [5, '새벽 출근, 근무마다 다른 알람이 깨워요'], [8, '문 여는 시간, 오늘 나오는 사람이 먼저 보여요'], [11, '점심 장사 전, 홈페이지의 메뉴와 값을 고쳐 둬요'], [14, '한가한 오후, 사진 한 장이면 소식 글의 초안이 나와요'],
    [16.8, '교대 시간, 바뀐 근무표를 링크로 보내요'], [19, '저녁 근무 시작, 누가 나왔는지 바로 보여요'], [22, '불을 끌 때, 이번 주 급여는 이미 세어져 있어요'], [24, '']];
  const nowH = $('#nowH'), nowT = $('#nowT');
  function setHour(h, hand) {
    hour = Math.max(0, Math.min(24, h));
    const [a, b, t] = between(SKY, hour);
    const s = [1, 2, 3].map((i) => mix(a[i], b[i], t));
    // 제목이 선 하늘(위에서 1/5 ~ 2/5)에서 흰 글과 짙은 글 가운데 더 잘 읽히는 쪽. 새벽과 해 질 녘처럼 둘 다 흐리면 하늘을 글과 먼 쪽으로 조금 밀어요(대비 4.5).
    const read = (white) => Math.min(...[.2, .95].map((v) => { const l = lum(mix(s[0], s[1], v)) + .05; return white ? 1.05 / l : l / .057; }));
    const white = read(true) > read(false);
    for (let i = 0; i < 12 && read(white) < 4.6; i++) { s[0] = mix(s[0], white ? [10, 12, 50] : [255, 255, 255], .06); s[1] = mix(s[1], white ? [10, 12, 50] : [255, 255, 255], .06); }
    s.forEach((c, i) => hero.style.setProperty(`--s${i + 1}`, css(c)));
    hero.style.setProperty('--on-sky', white ? '#fff' : '#0E1440');
    root.style.setProperty('--on-sky', hero.style.getPropertyValue('--on-sky'));
    root.classList.toggle('eve', white); // 짙은 하늘에서는 머리의 상표를 타일 대신 밝은 표시로
    const [x, y, z] = between(LIT, hour);
    hero.style.setProperty('--lit', (x[1] + (y[1] - x[1]) * z).toFixed(3));
    hero.classList.toggle('dark', x[1] + (y[1] - x[1]) * z > .3);
    const [p, q, r] = between(roads, hour);
    hero.style.setProperty('--road', css(mix(p[1], q[1], r)));
    const m = Math.round(hour * 6) * 10, hh = Math.floor(m / 60) % 24, mm = m % 60;
    nowH.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    const say = SAY.findLast ? SAY.findLast((v) => v[0] <= hour && v[1]) : SAY.filter((v) => v[0] <= hour && v[1]).pop();
    if (nowT.textContent !== say[1]) nowT.textContent = say[1];
    if (!hand) dial.value = hour;
    dial.setAttribute('aria-valuetext', `${hh < 12 ? '오전' : '오후'} ${hh % 12 || 12}시${mm ? ` ${mm}분` : ''}`);
    if (wanted) between(loop, hour).slice(0, 2).forEach(([k]) => load(k));
    paint();
  }

  // ---------- 때: 들어온 시각에서 시작해, 한 바퀴 돌아 지금으로 ----------
  const local = () => { const n = new Date(); return n.getHours() + n.getMinutes() / 60; };
  let turning = 0, moved = -1e4;
  addEventListener('scroll', () => { moved = performance.now(); }, { passive: true });
  const stop = () => { cancelAnimationFrame(turning); turning = 0; };
  function turn(from, len, ms) {
    let t0 = performance.now(), was = t0;
    const step = (t) => {
      if (t - moved < 160 && scrollY <= innerHeight * .6) { t0 += t - was; was = t; turning = requestAnimationFrame(step); return; } // 내리는 동안은 멈췄다가 이어요
      was = t;
      const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      if (scrollY > innerHeight * .6) { stop(); setHour(local()); return; } // 지나가면 쉬어요(스크롤이 매끄럽게)
      setHour((from + len * e) % 24);
      turning = k < 1 ? requestAnimationFrame(step) : 0;
    };
    turning = requestAnimationFrame(step);
  }
  dial.addEventListener('input', () => { stop(); wanted = true; loop.forEach(([h]) => load(h)); setHour(Number(dial.value), true); });
  const start = () => {
    ext = /\.avif/.test(still.currentSrc) ? 'avif' : 'webp';
    size = wide();
    canvas.width = sharp() ? 2000 : size; canvas.height = canvas.width / 2.5;
    wanted = true;
    const now = local();
    setHour(now);
    if (save) return;
    (window.requestIdleCallback || setTimeout)(() => stand(false), { timeout: 1200 });
    if (calm) return;
    const [a, b] = between(loop, now), first = [load(a[0]), load(b[0])];
    // 나머지는 한가할 때 받아 두고, 다 오면 하루를 한 바퀴 돌려 보여요(만지고 있으면 하지 않아요).
    const rest = () => {
      loop.forEach(([h]) => load(h));
      const t = setInterval(() => {
        if (![...frames.values()].every((f) => f.ok)) return;
        clearInterval(t);
        if (!turning && Math.abs(hour - now) < .01 && scrollY < innerHeight * .5 && d.activeElement !== name) turn(now, 24, 9000);
      }, 200);
      setTimeout(() => clearInterval(t), 20000);
    };
    const idle = () => (window.requestIdleCallback || setTimeout)(rest, { timeout: 1500 });
    const wait = setInterval(() => { if (first.every((f) => f.ok)) { clearInterval(wait); if (slow) loaded.then(() => setTimeout(idle, 3500)); else idle(); } }, 120);
  };

  // ---------- 이름과 간판 ----------
  const name = $('#name'), form = $('#signup');
  const base = new Map($$('#street .sg, .last .sg').map((e) => [e, $('span', e).textContent]));
  const ems = (t) => [...t].reduce((n, c) => n + (c.charCodeAt(0) > 0x2E7F ? .96 : ' .,·'.includes(c) ? .32 : .62), 0);
  const put = (sg, t) => {
    const s = $('span', sg);
    if (s.textContent === t) return;
    s.textContent = t;
    s.style.setProperty('--n', Math.max(ems(t), 3).toFixed(2));
    if (!calm) { sg.classList.remove('new'); void sg.offsetWidth; sg.classList.add('new'); }
  };
  const like = () => (/cafe|mart/.test(chosen()) ? `&shop=${chosen()}` : '');   // 카페와 마트는 음식점 · 꽃집과 다른 견본
  const chosen = () => $('input[name=kind]:checked', form).dataset.shop;
  const typed = () => name.value.trim().replace(/\s+/g, ' ').slice(0, 20);
  const pop = $('#pop'), chips = [...form.querySelectorAll('.kinds label')], clock = $('.hero .clock');   // 휴대폰이 덮으면 안 되는 업종 칩(fitPop), 간판 안내가 피하는 해 줄(fitHere)
  const shopIn = $('input[name=shop]', form);
  // 다른 쪽에 갔다가 뒤로 오면 떠날 때의 이름 · 업종 그대로(이 탭의 방문 기록에만 있고 어디에도 보내지 않아요)
  const keep = (t, shop) => { try { history.replaceState({ ...history.state, name: t, shop }, ''); } catch { /* 기록을 막은 브라우저는 빈 이름으로 */ } };
  const back = () => {
    const was = history.state, r = was && was.shop && $(`input[data-shop="${was.shop}"]`, form);
    if (!r) return;
    r.checked = true;
    name.value = was.name || '';
  };
  function rename() {
    const t = typed(), k = chosen();
    base.forEach((own, sg) => { const mine = sg.dataset.sign === k; sg.classList.toggle('mine', mine); if (mine || !sg.classList.contains('part')) put(sg, mine && t ? t : own); });
    $$('[data-own]').forEach((sg) => put(sg, t || '우리 가게'));
    $$('[data-name]').forEach((e) => { e.textContent = t || e.dataset.name; });
    const sg = $(`#street .sg-${k}`), at = parseFloat(sg.style.left) + parseFloat(sg.style.width) / 2;
    root.style.setProperty('--shop', `${at.toFixed(1)}%`);
    root.style.setProperty('--at', Math.max(27.8, Math.min(75, at)).toFixed(1));
    const here = $('#here');   // 아직 적지 않았으면 간판이 바뀔 자리를 가리켜요
    const x = parseFloat(sg.style.left), w = parseFloat(sg.style.width), west = at > 50;   // 거리 오른쪽 가게는 휴대폰이 왼쪽에 서요
    here.hidden = Boolean(t);
    [here, pop].forEach((e) => { e.classList.toggle('west', west); e.style.left = `${(west ? x : x + w).toFixed(1)}%`; });
    here.style.setProperty('--half', `${(w / 2).toFixed(1)}cqw`);
    fitHere();
    keep(t, k);
    const more = t ? `&name=${encodeURIComponent(t)}` : '';
    const kind = $('input[name=kind]:checked', form).value;
    $('a', pop).href = `pro/?kind=${kind}${more}${like()}`;
    // 2.6 만들기로 가는 길도 '크게 보기'와 같은 것을 넘겨요: 카페 · 가게(마트)면 shop까지(만들기가 그 일부터 골라 둬요)
    shopIn.value = chosen(); shopIn.disabled = !like();
    $('#lastGo').href = `my/start?kind=${kind}${more}${like()}`;
    $$('.room .btn').forEach((a) => { a.href = `my/start?kind=${a.dataset.kind}${more}${a.dataset.kind === kind ? like() : ''}`; });
    $$('.room .peek').forEach((a) => { a.href = `pro/?kind=${a.dataset.kind}${more}${a.dataset.kind === kind ? like() : ''}`; });   // 만들기 전에 크게 보기: 적은 이름과 업종이 그대로 가요
    fitPop();
    fitSigns();
  }
  let later = 0;
  name.addEventListener('input', () => { rename(); clearTimeout(later); later = setTimeout(() => { dress(); stand(true); }, 350); });
  form.addEventListener('change', () => { rename(); stand(true); });
  form.addEventListener('submit', () => { name.value = typed(); name.disabled = !name.value; setTimeout(() => { name.disabled = false; }, 0); });

  // ---------- 한 가게의 하루: 종이 한 장이 하루를 이어 가요. 넓은 화면은 무대가 붙박여 지금 때만 펼쳐지고(나머지 때는 한 줄로 늘 보여요), 폰은 종이가 그대로 흘러요 ----------
  const day = $('#day'), dayIn = $('#dayIn'), paper = $('.paper'), beats = $$('.beat'), shots = $$('.frame img'), clocks = $$('[data-clock]'), shot = $('.shot'), hops = $$('.hop');
  let beat = -1, want = -1;
  // 시계 · 글 · 그림은 한 번에 바뀌어요: 그림이 아직이면 모두 기다렸다가 함께 넘어가서, 언제 멈춰도 같은 시각이에요
  const settleAt = (i) => {
    const h = Number(beats[i].dataset.h), [a, b, t] = between(SKY, h), first = beat < 0;
    beat = i;
    shots.forEach((x, n) => x.classList.toggle('on', n === i));
    beats.forEach((x, n) => { x.classList.toggle('cur', n === i); x.classList.toggle('past', n < i); });
    hops.forEach((x, n) => x.setAttribute('aria-current', n === i));
    clocks.forEach((x) => { x.textContent = $('.time', beats[i]).textContent; });
    day.style.setProperty('--sun-at', `${(h / 24 * 100).toFixed(1)}%`);
    shot.style.setProperty('--d1', css(mix(a[1], b[1], t)));
    shot.style.setProperty('--d2', css(mix(a[3], b[3], t)));
    if (!first && !calm) { shot.classList.remove('turn'); void shot.offsetWidth; shot.classList.add('turn'); }
  };
  const show = (i) => {
    if (i === want) return;
    want = i;
    if (beat < 0) { settleAt(i); return; }
    shots.forEach((x, n) => { if (Math.abs(n - i) <= 1) x.loading = 'eager'; });
    const go = () => { if (want === i && beat !== i) settleAt(i); };
    if (shots[i].complete && shots[i].naturalWidth) go(); else shots[i].decode().then(go, go);
  };
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !day.classList.contains('live')) show(beats.indexOf(e.target)); }), { rootMargin: '-60% 0px -38% 0px' });
  beats.forEach((x) => seen.observe(x));
  const room = () => dayIn.offsetHeight - innerHeight;
  const follow = () => {
    if (!day.classList.contains('live')) return;
    const k = -dayIn.getBoundingClientRect().top / room();
    if (k > -.3 && k < 1.3) show(Math.max(0, Math.min(beats.length - 1, Math.floor(k * beats.length))));
  };
  // 가장 긴 때를 펼쳐도 종이가 한 화면에 들 때만 붙박아요(글자를 키웠거나 낮은 화면이면 폰처럼 흘러요)
  const fit = () => {
    paper.style.setProperty('--paper-h', 0);
    day.classList.toggle('live', innerWidth >= 960 && innerHeight >= 600);
    const inner = beats.map((x) => $('.more-in > div', x).scrollHeight), rest = paper.offsetHeight - beats.reduce((n, x) => n + $('.more-in', x).offsetHeight, 0);
    const tall = rest + Math.max(...inner);
    paper.style.setProperty('--paper-h', `${Math.ceil(tall)}px`);   // 어느 때를 펼쳐도 종이의 자리와 크기는 그대로
    if (tall > innerHeight - 84 || paper.scrollWidth > paper.clientWidth + 1) day.classList.remove('live');
    follow();
  };
  addEventListener('scroll', follow, { passive: true });
  addEventListener('resize', fit);
  hops.forEach((x, n) => x.addEventListener('click', () => scrollTo({ top: scrollY + dayIn.getBoundingClientRect().top + room() * (n + .5) / beats.length, behavior: calm ? 'auto' : 'smooth' })));
  // 때마다의 그림은 내리기 시작한 뒤, 이 절에 다가갈 때 모두 받아요(front.css의 scripting 줄, 처음 받는 것을 가볍게)
  const all = () => new IntersectionObserver((es, io) => es.forEach((e) => { if (e.isIntersecting) { $('.frame').classList.add('all'); shots.forEach((x) => { x.loading = 'eager'; }); io.disconnect(); } }), { rootMargin: '60% 0px' }).observe(day);
  if (scrollY > 0) all(); else addEventListener('scroll', all, { passive: true, once: true });
  show(0);
  fit();
  if (d.fonts) d.fonts.ready.then(fit);

  // ---------- 마지막: 불 꺼진 거리에서 내 가게에 불이 들어와요 ----------
  const last = $('.last');
  if (!calm) {
    last.classList.add('wait');
    new IntersectionObserver((es, io) => es.forEach((e) => { if (e.isIntersecting) { last.classList.replace('wait', 'lit'); io.disconnect(); } }), { threshold: .4 }).observe($('.last .view'));
  }

  // ---------- 업종: 스크립트가 없으면 방 열 개가 모두 펼쳐져 있어요 ----------
  const trade = $('.trade'), tabs = $$('.tabs a'), rooms = $$('.room');
  $('.tabs').setAttribute('role', 'tablist');
  tabs.forEach((a) => { a.parentNode.setAttribute('role', 'presentation'); a.setAttribute('role', 'tab'); a.setAttribute('aria-controls', `t-${a.dataset.trade}`); });
  rooms.forEach((r) => { r.setAttribute('role', 'tabpanel'); r.setAttribute('aria-label', $('h3', r).textContent); });
  const enter = (k, hand) => {
    trade.dataset.on = k;
    tabs.forEach((a) => { const on = a.dataset.trade === k; a.setAttribute('aria-selected', on); a.tabIndex = on ? 0 : -1; });
    rooms.forEach((r) => { r.hidden = r.dataset.trade !== k; r.classList.toggle('in', hand && !r.hidden && !calm); });
    if (hand) dress();
  };
  tabs.forEach((a, i) => {
    a.addEventListener('click', (e) => { e.preventDefault(); enter(a.dataset.trade, true); });
    a.addEventListener('keydown', (e) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (e.key === ' ') { e.preventDefault(); a.click(); }
      if (to === undefined) return;
      e.preventDefault();
      const b = tabs[(to + tabs.length) % tabs.length];
      enter(b.dataset.trade, true); b.focus();
    });
  });
  let own = false;   // 손님이 업종을 직접 눌렀으면 첫 화면의 고르기를 따라가지 않아요
  $('.tabs').addEventListener('click', () => { own = true; });
  const follows = () => { if (!own) enter($('input[name=kind]:checked', form).value, false); };
  form.addEventListener('change', follows);
  follows();

  // ---------- 폰 속 홈페이지를 적은 이름으로 ----------
  // 이름을 적은 뒤 이 절에 오면 그림 위에 진짜 쪽을 얹고, 이름은 여기서 갈아 끼워요(적은 이름은 보내지 않아요). 못 받으면 그림 그대로예요.
  let near = false, can = !save;
  const kept = new Map();
  const page = (kind, look, shop = '') => {
    const url = `pro/_first/?kind=${kind}&look=${look}&bare=1${shop}`;
    const based = (s) => (s.includes('<h1') ? s.replace('<head>', `<head><base href="${new URL('pro/_first/', location.href)}">`) : '');
    if (!kept.has(url)) kept.set(url, fetch(url).then((x) => (x.ok ? x.text() : ''), () => '').then(based));
    return kept.get(url);
  };
  const screen = (title, html) => {
    const f = Object.assign(d.createElement('iframe'), { title, tabIndex: -1, inert: true });
    f.addEventListener('load', () => { const h = $('h1', f.contentDocument); if (!h) return; f.dataset.name = h.textContent.trim(); wear(f); f.style.setProperty('--s', f.parentNode.clientWidth / 390); f.classList.add('on'); });
    f.srcdoc = html;
    return f;
  };
  const wear = (f) => {
    const made = f.closest('.made');
    const doc = f.contentDocument, was = f.dataset.name, now = typed() || (made ? made.dataset.ownName : base.get($(`#street .sg-${chosen()}`)));
    if (!doc || !doc.body || was === now) return;
    $$('h1, .bar-name, dd', doc).forEach((e) => { if (e.textContent.trim() === was) e.textContent = now; });
    const head = $('.ah', doc);
    if (head) head.style.setProperty('--n', Math.max(ems(now), 2).toFixed(2));
    f.dataset.name = now;
  };
  const dress = async () => {
    const r = rooms.find((x) => !x.hidden), box = r && $('.made', r);
    $$('.made iframe').forEach(wear);
    if (!can || !near || !box || !typed() || box.dataset.live) return;
    box.dataset.live = 1;
    await Promise.all($$('picture', box).map(async (p) => {
      const html = await page(r.dataset.trade, p.dataset.look, p.dataset.shop ? `&shop=${p.dataset.shop}` : '');
      if (!html) { can = false; return; }
      const hold = d.createElement('span');
      hold.append(screen(`${box.dataset.ownName} 홈페이지 보기`, html));
      p.append(hold);
    }));
  };
  // 첫 화면: 고른 가게 옆에 서는 휴대폰. 간판과 같은 이름을 건 그 업종의 진짜 첫 쪽이에요. 못 받으면 서지 않아요.
  new IntersectionObserver((es) => { pop.style.visibility = es.at(-1).isIntersecting ? '' : 'hidden'; }).observe(hero);   // 지나가면 그리지 않아요
  // 휴대폰이 이웃 간판의 한쪽을 가리면, 보이는 쪽에 온 이름을 줄여 걸거나 짧은 이름을 걸어요(이름 없는 빈 간판이나 토막 난 글자가 없게)
  function fitSigns() {
    const p = pop.hidden ? null : pop.getBoundingClientRect();
    $$('#street .sg[data-short]').forEach((sg) => {
      const s = sg.getBoundingClientRect(), hit = p && !sg.classList.contains('mine') && s.right > p.left && s.left < p.right && s.bottom > p.top && s.top < p.bottom;
      const left = hit ? Math.max(0, p.left - s.left) : 0, right = hit ? Math.max(0, s.right - p.right) : 0, part = Math.max(left, right) / s.width, span = $('span', sg);
      sg.classList.toggle('part', Boolean(hit) && part >= .3);
      sg.classList.toggle('dim', Boolean(hit) && part < .3);
      // 남은 쪽에 온 이름이 읽히는 크기(간판 높이의 1/4)로 들어가면 온 이름을 줄여 걸고, 아니면 짧은 이름
      const whole = base.get(sg), fits = .92 * s.width * part * .86 / Math.max(ems(whole), 3) >= s.height * .25;
      const say = sg.classList.contains('part') ? (fits ? whole : sg.dataset.short) : (sg.classList.contains('mine') && typed()) || whole;
      if (span.textContent !== say) { span.textContent = say; span.style.setProperty('--n', Math.max(ems(say), 3).toFixed(2)); }
      if (hit) { sg.style.setProperty('--w', (part * .86).toFixed(3)); sg.style.setProperty('--l', `${(left > right ? part * 7 : 100 - part * 93).toFixed(1)}%`); }
    });
  }
  // 2.6 고른 가게 옆에 휴대폰이 설 자리가 모자라면(폰의 글자 200%처럼 좁은 화면) 휴대폰은 접고 '크게 보기' 알약만 화면 안에 둬요:
  // 화면 밖으로 나가 잘리거나 업종 칩을 덮지 않게. 거리가 옮겨 가는 움직임 · 휴대폰이 서는 움직임이 끝나면 다시 봐요
  function fitPop() {
    if (pop.hidden) return;
    pop.classList.remove('tight');
    pop.style.setProperty('--dx', '0px');
    const p = pop.getBoundingClientRect(), tight = p.left < 0 || p.right > innerWidth || chips.some((e) => { const c = e.getBoundingClientRect(); return c.right > p.left && c.left < p.right && c.bottom > p.top && c.top < p.bottom; });
    pop.classList.toggle('tight', tight);
    if (!tight) return;
    const b = $('b', pop).getBoundingClientRect();
    pop.style.setProperty('--dx', `${Math.round(Math.max(8 - b.left, Math.min(0, innerWidth - 8 - b.right)))}px`);
  }
  // 2.6 짧은 노트북에서 해 줄이 첫 화면 안으로 올라와 간판 아래의 안내를 덮으면, 안내는 간판 위에 서요
  function fitHere() {
    const here = $('#here'), sg = $(`#street .sg-${chosen()}`), top = parseFloat(sg.style.top);
    here.classList.remove('up');
    here.style.top = `${(top + parseFloat(sg.style.height)).toFixed(1)}%`;
    if (here.hidden || !clock || getComputedStyle(clock).position !== 'absolute') return;
    const h = here.getBoundingClientRect(), c = clock.getBoundingClientRect();
    if (h.bottom > c.top && h.top < c.bottom && h.right > c.left && h.left < c.right) { here.classList.add('up'); here.style.top = `${top.toFixed(1)}%`; }
  }
  addEventListener('resize', () => { fitHere(); fitPop(); fitSigns(); });
  $('#street').addEventListener('transitionend', (e) => { if (e.target === e.currentTarget) { fitPop(); fitSigns(); } });
  pop.addEventListener('animationend', () => { fitPop(); fitSigns(); });
  async function stand(hand) {
    if (save) return;
    const k = chosen(), kind = $('input[name=kind]:checked', form).value, scr = $('.scr', pop), old = $('iframe', scr);
    const fresh = !old || old.dataset.shop !== k;
    if (!fresh) wear(old);
    else {
      const html = await page(kind, $(`#t-${kind} .made picture`).dataset.look, like());
      if (k !== chosen()) return;   // 받는 사이 다른 가게를 골랐어요
      pop.hidden = !html;
      if (!html) return;
      const f = screen('고른 가게의 홈페이지 첫 화면', html);
      f.dataset.shop = k;
      scr.replaceChildren(f);
    }
    fitPop();
    fitSigns();
    if (hand && fresh && !calm) { pop.classList.remove('new'); void pop.offsetWidth; pop.classList.add('new'); }
  }
  new IntersectionObserver((es) => { near = es.some((e) => e.isIntersecting); if (near) dress(); }, { rootMargin: '40% 0px' }).observe(trade);

  // ---------- 근무표 ----------
  // 그날의 최저시급(HQ-4220): 지을 때 굳힌 값(data-rate)이 아니라 calc.js가 담은 rates.json에서 오늘 고른 줄. 1월 1일이 지나면 그해 값이에요
  const B = window.Bamnat, built = Number($('#board').dataset.rate);
  const row = B && B.d ? B.data.rates.filter((r) => r.from <= B.d.iso(B.d.today()) && r.minimumHourlyWage).sort((a, b) => (a.from < b.from ? -1 : 1)).pop() : null;
  const board = $('#board'), rate = row ? row.minimumHourlyWage : built, NEXT = { D: 'E', E: 'O', O: 'D' }, WORD = { D: '낮', E: '저녁', O: '쉼' }, WORK = { D: [7, 0], E: [6, 2], O: [0, 0] };
  const weekPay = (codes) => {
    const h = codes.reduce((n, c) => n + WORK[c][0], 0), night = codes.reduce((n, c) => n + WORK[c][1], 0), rest = h >= 15 ? Math.min(h, 40) / 40 * 8 : 0, over = Math.max(h - 40, 0);
    return { h, night, rest, over, pay: Math.round(rate * (h + rest + night * .5 + over * .5)) };
  };
  const won = (n) => `${n.toLocaleString('ko-KR')}원`;
  const sumUp = () => {
    let all = 0;
    $$('tbody tr', board).forEach((tr) => {
      const p = weekPay($$('button', tr).map((x) => x.dataset.c));
      all += p.pay;
      $('.num b', tr).textContent = won(p.pay);
      $('.num small', tr).textContent = `${p.h}시간 · 주휴 ${p.rest.toFixed(1)} · 야간 ${p.night}${p.over ? ` · 연장 ${p.over}` : ''}`;
      const tag = $(`[data-tag="${tr.dataset.row}"]`), say = `${p.h}시간`;
      if ($('span', tag).textContent !== say) { $('span', tag).textContent = say; tag.classList.remove('new'); void tag.offsetWidth; tag.classList.add('new'); }
    });
    $('#sum').textContent = won(all);
  };
  board.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const c = NEXT[b.dataset.c];
    b.dataset.c = b.className = c;
    $('span', b).textContent = WORD[c];
    b.setAttribute('aria-label', b.getAttribute('aria-label').replace(/\S+$/, WORD[c]));
    sumUp();
  });

  // ---------- 계산기: 밀면 큰 계산기의 숫자가 함께 바뀌어요(주휴수당은 주 15시간부터, 40시간까지 비례) ----------
  const tryH = $('#tryH');
  const tryIt = () => {
    const h = Number(tryH.value), pay = h < 15 ? 0 : h / 40 * 8 * rate, lcd = $('.sg-lcd span');
    $('#tryN').textContent = `${h}시간`;
    tryH.setAttribute('aria-valuetext', `${h}시간`);
    lcd.textContent = won(Math.round(pay));
    $('#tryR').innerHTML = pay ? `주휴수당은 <b>${won(Math.round(pay))}</b>, 최저시급 ${won(rate)} 기준이에요.` : '한 주 <b>15시간</b>보다 짧으면 주휴수당이 없어요.';
  };
  tryH.addEventListener('input', tryIt);
  if (rate !== built) {
    $$('[data-w]').forEach((e) => { e.textContent = won(rate * Number(e.dataset.w)); });
    $$('[data-wage]').forEach((e) => { e.textContent = won(rate); });
    $$('[data-year]').forEach((e) => { e.textContent = row.from.slice(0, 4); });
    sumUp();
    tryIt();
  }

  // 머리 · 메뉴 · 받기 단추(아이폰이면 안내)는 다른 쪽과 같은 calc.js가 맡아요.
  back();
  rename();
  follows();
  // 브라우저가 폼을 되살리는 것은 이 뒤예요: 다 되살린 다음 간판 · 휴대폰 · 업종을 한 번 더 맞춰요
  addEventListener('pageshow', () => { back(); rename(); follows(); if (!pop.hidden) stand(false); });
  setHour(local());
  if (still.complete && still.naturalWidth) start(); else still.addEventListener('load', start, { once: true });
})();
