// 밤낮 공개 계산기 공통: 요율 자료(remote/v1/rates.json·taxtable.json), 계산 공식, 칸 다루기, 결과 링크, 앱 받기 링크.
// 공식은 밤낮 앱과 같은 식이에요(실수령·3.3%·일용 세금·퇴직금·연차). 같은 사례로 웹과 앱을 함께 맞춰 봐요.
// 입력한 값은 이 화면에서만 계산하고 어디에도 보내지 않아요.
(function (G) {
  'use strict';
  var hasDoc = typeof document !== 'undefined';
  if (hasDoc) document.documentElement.className += ' js';
  var base = hasDoc && document.currentScript ? document.currentScript.src.replace(/calc\/calc\.js.*$/, '') : '';
  // 자료를 못 받을 때 쓰는 값: 사이트를 만들 때 rates.json을 그대로 채워 넣어요(손으로 적지 않아요).
  var FALLBACK = /*@rates*/{"rates":[{"from":"2025-01-01","version":"2025.1","source":"근로기준법 제50·53·56조, 2025년 최저임금 고시(시급 10,030원)","minimumHourlyWage":10030,"pensionRate":0.09,"healthRate":0.0709,"longTermCareRate":0.009182,"unemploymentRate":0.018},{"from":"2026-01-01","version":"2026.1","source":"근로기준법 제50·53·56조, 2026년 최저임금 고시(시급 10,320원)","minimumHourlyWage":10320,"pensionRate":0.095,"healthRate":0.0719,"longTermCareRate":0.009448,"unemploymentRate":0.018},{"from":"2027-01-01","version":"2027.1","source":"근로기준법 제50·53·56조, 2027년 최저임금 고시(시급 10,700원)","minimumHourlyWage":10700,"pensionRate":0.1,"healthRate":0.0719,"longTermCareRate":0.009994,"unemploymentRate":0.02}],"pensionBases":[{"from":"2025-07-01","min":400000,"max":6370000},{"from":"2026-07-01","min":410000,"max":6590000}]}/*@*/;
  var B = G.Bamnat = { base: base, data: { rates: [], pensionBases: [], taxTables: [] }, f: {} };
  if (FALLBACK) { B.data.rates = FALLBACK.rates || []; B.data.pensionBases = FALLBACK.pensionBases || []; }
  // 사람이 누르거나 적었는지(B.touched): 쪽을 열 때 처음 그리는 답은 움직임 없이 바로 보이고, 사람이 바꾼 뒤에만
  // 결과 숫자 '톡'·달력 떠오르기가 움직여요(디자인 답 DQ-SEO-2 1번). 스크립트가 보낸 사건(isTrusted false)은 세지 않아요.
  B.touched = false;
  if (hasDoc) ['input', 'change', 'click', 'keydown'].forEach(function (t) { document.addEventListener(t, function (e) { if (e.isTrusted !== false) B.touched = true; }, true); });

  // ---------- 날짜 (달 끝·윤년에 안전하게, 모두 그날 0시 UTC로) ----------
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var D = B.d = {
    parse: function (s) {
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
      if (!m) return null;
      var x = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
      return x.getUTCMonth() === +m[2] - 1 && x.getUTCFullYear() === +m[1] ? x : null;
    },
    iso: function (x) { return x.getUTCFullYear() + '-' + pad(x.getUTCMonth() + 1) + '-' + pad(x.getUTCDate()); },
    today: function () { var n = new Date(); return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())); },
    plusDays: function (x, n) { return new Date(x.getTime() + n * 864e5); },
    // 1월 31일 + 1개월 = 2월 28일(윤년 29일), 2월 29일 + 1년 = 2월 28일.
    plusMonths: function (x, n) {
      var m = x.getUTCMonth() + n, y = x.getUTCFullYear() + Math.floor(m / 12), mm = ((m % 12) + 12) % 12;
      var last = new Date(Date.UTC(y, mm + 1, 0)).getUTCDate();
      return new Date(Date.UTC(y, mm, Math.min(x.getUTCDate(), last)));
    },
    plusYears: function (x, n) { return D.plusMonths(x, 12 * n); },
    between: function (a, b) { return Math.round((b - a) / 864e5); },
    // 민법 제160조: 기간은 시작한 날과 같은 날짜의 전날 끝나고, 그 달에 같은 날짜가 없으면 그 달 마지막 날 끝나요.
    periodEnd: function (start, months) {
      var t = D.plusMonths(start, months);
      return t.getUTCDate() !== start.getUTCDate() ? t : D.plusDays(t, -1);
    },
    dot: function (x) { return x.getUTCFullYear() + '. ' + (x.getUTCMonth() + 1) + '. ' + x.getUTCDate() + '.'; },
    md: function (x) { return (x.getUTCMonth() + 1) + '/' + x.getUTCDate(); }
  };

  // ---------- 숫자 ----------
  // 칸 글 → 숫자. 전각 숫자·쉼표·'원'·띄어쓰기는 걸러 읽고, 음수·지수처럼 숫자가 아닌 글은 NaN.
  B.num = function (v) {
    var s = String(v == null ? '' : v).replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); })
      .replace(/．/g, '.').replace(/[,，\s원]/g, '');
    if (s === '') return 0;
    return /^(\d+(\.\d*)?|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  };
  B.won = function (n) { return Math.round(n).toLocaleString('ko-KR') + '원'; };
  B.minus = function (n) { return n > 0 ? '-' + B.won(n) : '0원'; };
  // digits: 소수 몇 자리까지(기본 2). 요율 3.595%처럼 셋째 자리가 있는 값을 3.6%로 줄이지 않게 그 자리에서 반올림해요(2.0.0 [I50b-01]).
  B.fmt = function (n, digits) { var d = digits == null ? 2 : digits, p = Math.pow(10, d); return (Math.round(n * p) / p).toLocaleString('ko-KR', { maximumFractionDigits: d }); };
  // 3000000 → "300만 원", 12345678 → "1,234만 5,678원", 150000000 → "1억 5,000만 원"
  B.read = function (n) {
    n = Math.floor(n);
    if (!(n > 0)) return '';
    var eok = Math.floor(n / 1e8), man = Math.floor((n % 1e8) / 1e4), rest = n % 1e4, out = [];
    if (eok) out.push(eok.toLocaleString('ko-KR') + '억');
    if (man) out.push(man.toLocaleString('ko-KR') + '만');
    if (rest) out.push(rest.toLocaleString('ko-KR'));
    return out.join(' ') + (rest ? '원' : ' 원');
  };
  // 받침을 보고 조사를 골라요: B.josa('4조 2교대', '는/은') → '4조 2교대는'
  B.josa = function (word, pair) {
    var two = pair.split('/'), c = String(word).replace(/[\s)\]]+$/, '').slice(-1), code = c.charCodeAt(0);
    var batchim = code >= 0xAC00 && code <= 0xD7A3 ? (code - 0xAC00) % 28 > 0 : /[0136781lmnr]$/i.test(c);
    var a = two[0], b = two[1];
    var hasB = ['은', '이', '을', '과', '아'].indexOf(a) >= 0;
    return word + ((batchim ? (hasB ? a : b) : (hasB ? b : a)));
  };

  // 원 × 요율을 원 미만·10원 미만 버림(공단 고지·간이세액표 방식). 쓴 소수 그대로 정수 분수로 곱해 26,999.999… 같은 오차가 없어요.
  var BI = typeof BigInt === 'function' ? BigInt : null;
  var pow10 = function (k) { var v = BI(1); while (k-- > 0) v = v * BI(10); return v; };
  var dec = function (r, sig) {
    var m = /^(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/i.exec(sig ? Number(r).toPrecision(sig) : String(r));
    if (!m) return null;
    var frac = m[2] || '', exp = (m[3] ? +m[3] : 0) - frac.length, n = BI(m[1] + frac);
    return exp >= 0 ? [n * pow10(exp), BI(1)] : [n, pow10(-exp)];
  };
  var floorTen = function (n, d) { return n <= BI(0) ? 0 : Number(n / d / BI(10) * BI(10)); };
  B.cut10 = function (amount) {
    var rs = Array.prototype.slice.call(arguments, 1), v = Math.round(amount);
    if (BI) {
      var n = BI(v), d = BI(1);
      for (var i = 0; i < rs.length; i++) { var f = dec(rs[i], 12); if (!f) return 0; n = n * f[0]; d = d * f[1]; }
      return floorTen(n, d);
    }
    rs.forEach(function (r) { v *= r; });
    return Math.max(0, Math.floor(Math.floor(Math.round(v * 1e6) / 1e6) / 10) * 10);
  };
  // 원 × 위 ÷ 아래를 버림 (장기요양보험료 = 건강보험료 × 장기요양보험료율 ÷ 건강보험료율, 곱한 뒤 나눠요).
  B.cutRatio = function (amount, top, bottom) {
    if (BI) {
      var t = dec(top), b = dec(bottom);
      if (!t || !b) return 0;
      return floorTen(BI(Math.round(amount)) * t[0] * b[1], t[1] * b[0]);
    }
    return Math.max(0, Math.floor(Math.floor(Math.round(amount * top / bottom * 1e6) / 1e6) / 10) * 10);
  };
  var floor10 = function (n) { return Math.floor(Math.floor(n) / 10) * 10; };

  // ---------- 요율 ----------
  var byFrom = function (list) { return (list || []).slice().sort(function (a, b) { return a.from < b.from ? -1 : a.from > b.from ? 1 : 0; }); };
  var rowOn = function (day) { var rs = byFrom(B.data.rates), pick = null; rs.forEach(function (r) { if (r.from <= day) pick = r; }); return pick || rs[0] || {}; };
  var latest = function (day, key) { var v = null; byFrom(B.data.rates).forEach(function (r) { if (r.from <= day && r[key] != null) v = r[key]; }); return v; };
  // 국민연금법 제88조(2025-03-20 개정, 2026-01-01 시행): 2026년 9.5%에서 해마다 0.5%p씩 올라 2033년 13%. 자료에 그해 줄이 없을 때만 써요.
  B.LAW_PENSION = { 2028: 0.105, 2029: 0.11, 2030: 0.115, 2031: 0.12, 2032: 0.125, 2033: 0.13 };
  // 건강보험료 근로자 몫 월 상한: 보건복지부고시 제2025-222호(2026년 1월분부터) 보수월액보험료 상한 9,183,480원의 절반.
  // 2027년 1월분부터 9,431,580원(보건복지부고시 제2026-280호). 앱 core TakeHome.HEALTH_CAPS와 같은 값.
  B.HEALTH_CAPS = { 2026: 9183480 / 2, 2027: 9431580 / 2 };
  B.pensionRateOn = function (day) {
    var r = rowOn(day), y = +day.slice(0, 4);
    if (r.from && +r.from.slice(0, 4) >= y && r.pensionRate != null) return r.pensionRate;
    var law = null;
    Object.keys(B.LAW_PENSION).forEach(function (k) { if (+k <= y) law = B.LAW_PENSION[k]; });
    var known = latest(day, 'pensionRate');
    return law == null ? known : Math.max(law, known || 0);
  };
  // 그날의 요율 (화면에 보이는 값). 빈 칸(null)은 앞 해 값을 이어 써요.
  B.rateOn = function (day) {
    var pick = {};
    byFrom(B.data.rates).forEach(function (r) { if (r.from <= day) Object.keys(r).forEach(function (k) { if (r[k] != null) pick[k] = r[k]; }); });
    if (!pick.from) pick = Object.assign({}, rowOn(day));
    pick.pensionRate = B.pensionRateOn(day);
    return pick;
  };
  B.careRatioOn = function (day) {
    var pick = null;
    byFrom(B.data.rates).forEach(function (r) { if (r.from <= day && r.longTermCareRate != null && r.healthRate != null) pick = [r.longTermCareRate, r.healthRate]; });
    return pick || [0.1314, 1];
  };
  B.healthCapOn = function (day) {
    var y = +day.slice(0, 4), year = 0, cap = null;
    Object.keys(B.HEALTH_CAPS).forEach(function (k) { if (+k <= y) { year = +k; cap = B.HEALTH_CAPS[k]; } });
    byFrom(B.data.rates).forEach(function (r) { if (r.from <= day && r.healthCapShare != null && +r.from.slice(0, 4) >= year) cap = r.healthCapShare; });
    return cap;
  };
  B.healthFloorOn = function (day) { return latest(day, 'healthMinShare'); };
  B.pensionBaseOn = function (day) {
    var pick = null;
    byFrom(B.data.pensionBases).forEach(function (p) { if (p.from <= day) pick = p; });
    return pick || { min: 400000, max: 6370000 };
  };
  B.taxTableOn = function (day) {
    var ts = byFrom(B.data.taxTables), pick = null;
    ts.forEach(function (t) { if (t.from <= day) pick = t; });
    return pick || ts[ts.length - 1] || null;
  };
  // 칩의 해(올해·내년)를 계산할 날: 올해는 오늘, 내년은 1월 1일.
  B.dayOf = function (year) { var t = D.today(); return year === t.getUTCFullYear() ? D.iso(t) : year + '-01-01'; };
  B.rateFor = function (year) { return B.rateOn(B.dayOf(year)); };
  B.years = function () {
    var ys = {}, now = new Date().getFullYear();
    B.data.rates.forEach(function (r) { ys[r.from.slice(0, 4)] = true; });
    var out = Object.keys(ys).map(Number).filter(function (y) { return y >= now; }).sort();
    return out.length ? out : [now];
  };

  // ---------- 공식 (앱과 같은 식) ----------
  var F = B.f;
  // 사업소득 원천징수(소득세법 제129조 제1항 제3호, 법률 제22151호): 돈을 주는 날이 2026-12-31까지면 소득세 3%, 2027-01-01부터 2%.
  // 의료보건 용역 · 보험모집 · 방문판매 · 음료배달(keeps)은 3% 그대로. 지방소득세는 그 10%. 앱 core Withholding과 같은 식(각각 10원 미만 버림).
  F.BIZ_LOWERED = '2027-01-01';
  F.bizPercent = function (paidOn, keeps) { return keeps || paidOn < F.BIZ_LOWERED ? 3 : 2; };
  F.withholding = function (amount, paidOn, keeps) {
    amount = Math.floor(amount);
    var percent = F.bizPercent(paidOn, keeps);
    if (!(amount > 0)) return { percent: percent, income: 0, local: 0, total: 0 };
    var income = floor10(amount * percent / 100), local = floor10(income / 10);
    return { percent: percent, income: income, local: local, total: income + local };
  };
  // 근로자 몫 4대보험. off: { pension, health, employment } 중 빼는 줄(한 달 60시간 미만 등).
  F.insurance = function (taxable, day, off) {
    off = off || {};
    var r = rowOn(day), pr = B.pensionRateOn(day), hr = r.healthRate != null ? r.healthRate : 0.0719, ur = r.unemploymentRate, pb = B.pensionBaseOn(day), notes = [];
    var pension = taxable <= 0 || off.pension ? 0 : B.cut10(Math.min(Math.max(Math.floor(taxable / 1000) * 1000, pb.min), pb.max), pr / 2);
    var floorShare = B.healthFloorOn(day);
    var hBase = floorShare == null && taxable >= 1 && taxable < 280000 ? 280000 : taxable;
    var raw = off.health ? 0 : B.cut10(hBase, hr / 2);
    var uncapped = floorShare != null && raw >= 1 && raw < floorShare ? floorShare : raw;
    if (uncapped > 0 && hBase !== taxable) notes.push('건강보험은 보수 하한 28만 원으로 계산했어요(국민건강보험법 시행령 제32조).');
    if (floorShare != null && uncapped !== raw) notes.push('건강보험은 월 하한 ' + B.won(floorShare) + '을 떼요.');
    var cap = B.healthCapOn(day), health = uncapped;
    if (cap != null && uncapped > cap) { health = cap; notes.push('건강보험은 월 상한 ' + B.won(cap) + '까지만 떼요.'); }
    var cr = B.careRatioOn(day), care = B.cutRatio(health, cr[0], cr[1]);
    var employment = off.employment ? 0 : B.cut10(taxable, ur / 2);
    return { pension: pension, health: health, care: care, employment: employment, notes: notes, pensionRate: pr, healthRate: hr, employmentRate: ur };
  };
  // 근로소득 간이세액표(소득세법 시행령 별표 2). 표가 없으면 null.
  F.incomeTax = function (pay, family, children, day) {
    var t = B.taxTableOn(day);
    if (!t) return null;
    var f = Math.max(1, family | 0);
    var col = function (r, n) { return n <= 11 ? r[n - 1] : Math.max(0, r[10] - (r[9] - r[10]) * (n - 11)); };
    var tax;
    if (pay < t.rows[0][0] * 1000) tax = 0;
    else if (pay < 10000000) {
      var row = null;
      for (var i = 0; i < t.rows.length; i++) if (pay >= t.rows[i][0] * 1000) row = t.rows[i];
      tax = row ? col(row.slice(2, 13), f) : 0;
    } else {
      tax = col(t.top, f);
      var o = null;
      t.over.forEach(function (x) { if (pay > x.above) o = x; });
      if (o) tax += o.add + B.cut10(pay - o.above, o.factor, o.rate);
    }
    var k = Math.max(0, children | 0);
    var kid = k === 0 ? 0 : k === 1 ? t.children.one : t.children.two + t.children.more * (k - 2);
    return Math.max(0, tax - kid);
  };
  // 월 실수령: 세전 − 4대보험 − 근로소득세 − 지방소득세(소득세의 10%, 10원 미만 버림).
  // share: 근로자가 고른 간이세액표 비율 80 · 100 · 120(소득세법 시행령 제194조 제1항). 10원 미만은 버려요(앱 core SlipTax cut10).
  F.takeHome = function (o) {
    var g = Math.max(0, Math.floor(o.gross || 0)), free = Math.min(Math.max(0, Math.floor(o.free || 0)), g), taxable = g - free;
    var share = o.share === 80 || o.share === 120 ? o.share : 100;
    var x = F.insurance(taxable, o.day, o.off), tax = F.incomeTax(taxable, o.family || 1, o.kids || 0, o.day);
    if (tax && share !== 100) tax = Math.floor(tax * share / 100 / 10) * 10;
    var local = tax ? Math.floor(tax / 100) * 10 : 0;
    var ded = x.pension + x.health + x.care + x.employment + (tax || 0) + local;
    return { gross: g, free: free, taxable: taxable, share: share, ins: x, tax: tax, local: local, ded: ded, net: g - ded, notes: x.notes.slice() };
  };
  // 실수령 → 세전(기능 견줌 D): 실수령이 target 이상이 되는 가장 작은 세전 월급(10원 단위). o는 takeHome과 같은 값(gross 빼고).
  // 간이세액표 칸이 바뀌는 곳에서는 세전이 늘어도 실수령이 조금 줄 수 있어(세액 계단), 둘로 나눠 찾은 뒤 3만 원 안쪽을 거꾸로 훑어요.
  F.grossFor = function (target, o) {
    target = Math.floor(target || 0);
    if (target <= 0) return 0;
    var net = function (g) { var x = {}; for (var k in o) x[k] = o[k]; x.gross = g; return F.takeHome(x).net; };
    var lo = Math.floor(target / 10), hi = lo * 2 + 100000;
    while (net(hi * 10) < target) hi *= 2;
    while (lo < hi) { var mid = Math.floor((lo + hi) / 2); if (net(mid * 10) >= target) hi = mid; else lo = mid + 1; }
    for (var k = lo - 1; k >= Math.max(1, lo - 3000); k--) if (net(k * 10) >= target) lo = k;
    return lo * 10;
  };
  // 주휴: 1주 소정근로 15시간 이상이면 min(분 ÷ 5, 8시간). 한 달은 365 ÷ 7 ÷ 12 = 약 4.345주.
  F.WEEKS = 365 / 7 / 12;
  F.juhyu = function (wage, weekMin) {
    weekMin = Math.round(weekMin);
    var hol = weekMin >= 900 ? Math.min(Math.floor(weekMin / 5), 480) : 0;
    var pay = hol / 60 * wage, monthHours = Math.round((weekMin + hol) / 60 * F.WEEKS);
    return { weekMin: weekMin, holMin: hol, pay: pay, monthPay: pay * F.WEEKS, monthHours: monthHours, monthTotal: monthHours * wage };
  };
  // 월급 → 시급(기능 견줌 I): 월급 ÷ 월 유급 시간(1주 근무 + 주휴, × 4.345주. 주 40시간이면 209시간). 월급에는 주휴가 들어 있어요.
  F.hourlyOfMonth = function (month, weekMin) {
    var hours = F.juhyu(1, weekMin).monthHours;
    return { hours: hours, hourly: month > 0 && hours > 0 ? month / hours : 0 };
  };
  // 알바 월급. mode: none(안 뗌)·biz(사업소득 원천징수, day에 받는 돈)·ins(4대보험). weeks: 한 달 주 수(기본 4.345, 이번 달 달력이면 그달 날 수 ÷ 7).
  // 한 달 60시간 미만은 국민연금·건강보험이 빠지고(F.monthShort), 고용보험은 2026년까지 주 15시간 미만이면 3개월 넘게 일할 때 떼요(고용보험법 제10조, 시행령 제3조).
  // 2027년 1월부터 고용보험은 시간이 아니라 월 보수 80만 원으로 갈라요. 모자라도 3개월 넘게 일하면 떼요(고용노동부 보도자료 2026-12-29,
  // 앱 core EmploymentCover와 같은 차례). asks3m: 3개월 넘게 일하는지 물어야 하는지.
  F.EMP_PAY_FROM = '2027-01-01';
  F.EMP_PAY_MIN = 800000;
  F.empByPay = function (pay, day) { return day >= F.EMP_PAY_FROM && pay >= F.EMP_PAY_MIN; };
  // 한 주에 일하기로 한 분 → 한 달이 60시간이 안 되는지: 국민연금법 시행령 제2조 제4호와 국민건강보험법 시행령 제9조 제1호는 주 15시간이 아니라 '1개월 소정근로 60시간'으로
  // 갈라요(주 13시간 49분부터 들어요). 앱 core ShortHours.short와 같은 셈.
  F.monthShort = function (weekMin) { return Math.floor(weekMin * 365 / 84) < 3600; };
  F.alba = function (o) {
    var weekMin = Math.round(o.weekMin), hol = weekMin >= 900 ? Math.min(Math.floor(weekMin / 5), 480) : 0;
    var hours = o.monthWorkMin != null ? Math.round((o.monthWorkMin + hol * o.weeks) / 60) : Math.round((weekMin + hol) / 60 * (o.weeks || F.WEEKS));
    var gross = hours * o.wage, out = { weekMin: weekMin, holMin: hol, hours: hours, gross: gross, mode: o.mode, notes: [] };
    if (o.mode === 'biz') { out.w = F.withholding(gross, o.day, o.keeps); out.ded = out.w.total; }
    else if (o.mode === 'ins') {
      var short = F.monthShort(weekMin);
      out.short = short;
      out.asks3m = o.day >= F.EMP_PAY_FROM ? !F.empByPay(gross, o.day) : weekMin < 900;
      out.th = F.takeHome({ gross: gross, free: 0, family: 1, kids: 0, day: o.day, off: { pension: short, health: short, employment: out.asks3m && !o.over3m } });
      out.ded = out.th.ded;
      out.notes = out.th.notes;
    } else out.ded = 0;
    out.net = gross - out.ded;
    return out;
  };
  // ---------- 근무 시간 (앱 core와 같은 식) ----------
  // 법정 휴게(근로기준법 제54조): 4시간이면 30분, 8시간 30분부터 1시간(앱 core LegalBreak.minutesFor).
  F.legalBreak = function (span) { return span >= 510 ? 60 : span >= 240 ? 30 : 0; };
  // 출근·퇴근(0시부터 분) → 걸친 분. 퇴근이 출근보다 이르면 다음 날까지, 같으면 24시간(앱 core StaffShift.spanMinutes).
  F.span = function (s, e) { var d = e - s; return d <= 0 ? d + 1440 : d; };
  // 22~06시 안의 분([from, to)는 그 주 월요일 0시부터 센 분).
  F.nightOf = function (from, to) {
    var n = 0;
    for (var d = Math.floor(from / 1440) - 1; d * 1440 < to; d++) {
      var a = Math.max(from, d * 1440 + 1320), b = Math.min(to, d * 1440 + 1800);
      if (b > a) n += b - a;
    }
    return n;
  };

  // ---------- 사장님 인건비 [I50b-01·T50-09] (앱 core LaborCost와 같은 식) ----------
  // 사업주 4대보험: 국민연금·건강보험·장기요양은 근로자와 같은 몫, 고용보험은 실업급여 몫 + 고용안정·직업능력개발 0.25%
  // (고용산재보험료징수법 시행령 제12조 제1항 제1호 가목, 150명 미만). 사업주 몫에는 건강보험 하한·상한을 두지 않아요(앱과 같음).
  // off.pension·off.health: 한 달 60시간 미만은 국민연금·건강보험 사업장 가입 대상이 아니에요(국민연금법 시행령 제2조, 국민건강보험법 시행령 제9조).
  F.STABILITY = 0.0025;
  F.employer = function (pay, day, off) {
    off = off || {};
    var r = rowOn(day), pr = B.pensionRateOn(day), hr = r.healthRate != null ? r.healthRate : 0.0719, ur = r.unemploymentRate, pb = B.pensionBaseOn(day);
    if (!(pay > 0)) return { pension: 0, health: 0, care: 0, employment: 0, total: 0, pensionRate: pr / 2, healthRate: hr / 2, employmentRate: ur / 2 + F.STABILITY };
    var pension = off.pension ? 0 : B.cut10(Math.min(Math.max(Math.floor(pay / 1000) * 1000, pb.min), pb.max), pr / 2);
    var health = off.health ? 0 : B.cut10(pay, hr / 2);
    var cr = B.careRatioOn(day), care = B.cutRatio(health, cr[0], cr[1]);
    var employment = off.employment ? 0 : B.cut10(pay, ur / 2 + F.STABILITY);
    return { pension: pension, health: health, care: care, employment: employment, total: pension + health + care + employment,
      pensionRate: pr / 2, healthRate: hr / 2, employmentRate: ur / 2 + F.STABILITY };
  };
  // 월급 실수령의 회사 부담(기능 견줌 C): 국민연금 · 건강 · 장기요양은 근로자 몫과 같아요(같은 기준소득 · 보수월액을 반씩,
  // 건강보험 상한 · 하한도 같음). 고용보험은 실업급여 몫 + 고용안정 · 직업능력개발 0.25%(150명 미만). 산재는 업종마다라 빼요.
  F.employerOfPay = function (th, day) {
    var ur = th.ins.employmentRate, employment = th.ins.employment ? B.cut10(th.taxable, ur / 2 + F.STABILITY) : 0;
    var total = th.ins.pension + th.ins.health + th.ins.care + employment;
    return { pension: th.ins.pension, health: th.ins.health, care: th.ins.care, employment: employment, total: total, cost: th.gross + total, employmentRate: ur / 2 + F.STABILITY };
  };
  // o: { month: 'YYYY-MM', wage, days: [[요일 1(월)~7(일), 출근 분, 퇴근 분], …], breaks: 법정 휴게 빼기, insured: 4대보험, shortOff: 한 달 60시간 미만이면 연금·건강 빼기 }
  // 그달 날마다 그 요일 근무를 더하고(시간 × 시급, 원 미만 반올림), 주휴는 1주 15시간 이상이면 min(1주 분 ÷ 5, 8시간) × 그달 일요일 수
  // (주휴일이 그달에 든 주마다). 사업주 4대보험은 기본급 + 주휴에 그달 1일 요율로.
  F.labor = function (o) {
    var m = /^(\d{4})-(\d{2})$/.exec(o.month || ''), y = m ? +m[1] : 2026, mo = m ? +m[2] - 1 : 0;
    var last = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate(), paid = {};
    (o.days || []).forEach(function (d) { var sp = F.span(d[1], d[2]); paid[d[0]] = sp - (o.breaks ? F.legalBreak(sp) : 0); });
    var minutes = 0, workDays = 0, sundays = 0;
    for (var i = 1; i <= last; i++) {
      var wd = new Date(Date.UTC(y, mo, i)).getUTCDay() || 7;
      if (paid[wd] != null) { minutes += paid[wd]; workDays++; }
      if (wd === 7) sundays++;
    }
    var week = Object.keys(paid).reduce(function (a, k) { return a + paid[k]; }, 0);
    var hol = week >= 900 ? Math.min(Math.floor(week / 5), 480) : 0;
    var base = Math.round(minutes / 60 * o.wage), holiday = o.holidayPay === false ? 0 : Math.round(hol / 60 * o.wage * sundays), pay = base + holiday;
    var short = F.monthShort(week), day = (m ? m[0] : '2026-01') + '-01';
    var ins = o.insured ? F.employer(pay, day, short && o.shortOff ? { pension: true, health: true } : null) : null;
    var insurance = ins ? ins.total : 0;
    return { minutes: minutes, workDays: workDays, week: week, holMin: hol, sundays: sundays, base: base, holiday: holiday, pay: pay,
      ins: ins, insurance: insurance, total: pay + insurance, short: short,
      perHour: minutes ? pay / (minutes / 60) : 0, costPerHour: minutes ? (pay + insurance) / (minutes / 60) : 0 };
  };

  // ---------- 한 주 연장·야간·휴일 [I50b-03] (앱 core MinuteClassifier 기본값과 같은 식) ----------
  // o.days: 월~일 7칸, 칸마다 { s: 출근 분, e: 퇴근 분, rest: 휴게 분 } 또는 null(쉬는 날). o.holidays: 월~일 7칸 true/false(유급휴일: 주휴일·공휴일).
  // 하루: 휴게는 근무 시간에 고르게 나눠 빼요(휴게 시각을 모를 때 앱과 같음). 휴일(그날 0~24시) 안의 분은 휴일 근로(8시간까지 50%, 넘으면 100%,
  // 제56조 제2항), 나머지는 하루 8시간까지 소정, 넘으면 연장. 휴일에 시작한 근무는 휴일 분이 먼저 8시간을 채워요(검토 PAYC-02).
  // 한 주: 월요일부터 날짜 순으로 쌓아 40시간을 넘는 소정 분은 연장. 휴일 근로도 40시간을 채우되 그 분은 휴일 가산만 받아요
  // (제2조 제1항 제7호 '1주는 휴일을 포함한 7일', 검토 PAYC-01). 야간(22~06시)은 무엇이든 50% 더해요(제56조 제3항).
  F.week = function (o) {
    var hols = o.holidays || [], isHol = function (i) { return i >= 0 && i < 7 && !!hols[i]; };
    var days = [], used = 0, T = { regular: 0, overtime: 0, daily: 0, hWithin: 0, hOver: 0, night: 0, worked: 0, rest: 0 };
    for (var i = 0; i < 7; i++) {
      var d = o.days && o.days[i];
      if (!d) { days.push(null); continue; }
      var gross = F.span(d.s, d.e), rest = Math.min(Math.max(0, Math.round(d.rest || 0)), gross), paid = gross - rest;
      var from = i * 1440 + d.s, to = from + gross, mid = (i + 1) * 1440;
      var grossNext = Math.max(0, to - Math.max(from, mid));
      var next = paid > 0 ? Math.min(Math.max(Math.round(grossNext * paid / gross), 0), paid) : 0;
      var night = paid > 0 ? Math.round(F.nightOf(from, to) * paid / gross) : 0;
      var onHol = (isHol(i) ? paid - next : 0) + (isHol(i + 1) ? next : 0), left = paid - onHol, slot = 480;
      if (onHol > 0 && left > 0 && isHol(i)) slot -= Math.min(onHol, Math.max(slot, 0));
      var hWithin = Math.min(onHol, 480), regular = Math.min(left, Math.max(slot, 0)), overtime = left - regular;
      days.push({ paid: paid, rest: rest, regular: regular, overtime: overtime, daily: overtime, hWithin: hWithin, hOver: onHol - hWithin, night: night });
    }
    days.forEach(function (x) {
      if (!x) return;
      var over = Math.min(Math.max(used + x.regular - 2400, 0), x.regular);
      used += x.regular - over + x.hWithin + x.hOver;
      x.regular -= over; x.overtime += over;
      ['regular', 'overtime', 'daily', 'hWithin', 'hOver', 'night', 'rest'].forEach(function (k) { T[k] += x[k]; });
      T.worked += x.paid;
    });
    T.weekly = T.overtime - T.daily;
    T.days = days;
    // 주휴: 1주 소정(휴일 근로 빼고 연장 전) 15시간 이상이면 min(분 ÷ 5, 8시간). 그 주를 모두 나왔다고 보고 셈해요.
    var plan = T.regular + T.weekly;
    T.holMin = plan >= 900 ? Math.min(Math.floor(plan / 5), 480) : 0;
    T.over52 = T.worked > 52 * 60;
    if (o.wage != null) {
      var h = function (x) { return x / 60 * o.wage; }, small = !!o.small;
      T.base = h(T.worked);
      T.ext = small ? 0 : h(T.overtime) * 0.5;
      T.nightP = small ? 0 : h(T.night) * 0.5;
      T.holP = small ? 0 : h(T.hWithin) * 0.5 + h(T.hOver) * 1.0;
      T.sum = T.base + T.ext + T.nightP + T.holP;
      T.holPay = h(T.holMin);
    }
    return T;
  };

  // 일용근로소득: 하루 (일당 − 15만 원) × 6% × (1 − 55%) = 2.7%를 원 미만 버림. 받을 때(지급 한 번)마다 그 날들의 합에서
  // 10원 미만을 버리고(국고금 관리법 제47조), 1,000원 미만이면 떼지 않아요(소액부징수). 지방소득세는 그 소득세의 10%에서 10원 미만 버림.
  // 날마다 받으면 날마다 한 번의 지급이에요. 국세청 '일용근로자 원천징수' 예: 20만 원 5일 한 번에 → 6,750원·670원. 앱 core DailyWorkerTax와 같은 식.
  // [I50b-02] 통상시급(근로기준법 시행령 제6조): (기본급 + 매달 정해진 통상 수당 + 정기상여 1년 합 ÷ 12) ÷ 월 기준시간, 원 단위 반올림.
  // 정기상여는 대법원 2024. 12. 19. 선고 2020다247190·2023다302838 전원합의체 판결 뒤의 임금부터 재직 조건이 붙어도 통상임금이에요.
  // 앱 core PayCalculator(ordinaryWage, 통상시급)와 같은 식이에요(상여 월할도 원 단위 반올림).
  F.ordinary = function (o) {
    var bonus = Math.round((o.bonusYear || 0) / 12), month = (o.base || 0) + (o.allow || 0) + bonus, h = Math.max(1, o.hours || 209);
    return { bonus: bonus, month: month, hours: h, hourly: Math.round(month / h), baseOnly: Math.round((o.base || 0) / h) };
  };
  // [I50b-02] 명세서 한 줄: 시간 × 통상시급 × 배율(연장 1.5, 야간 가산 0.5, 휴일 8시간까지 1.5·넘으면 2.0, 근로기준법 제56조).
  // 5명 미만은 가산 없이 연장 1.0·야간 0·휴일 1.0(제11조). 명세서 금액 ÷ 시간 ÷ 배율로 회사가 쓴 시급을 거꾸로 구해, 통상임금이나
  // 기본급만을 흔한 시수(180·209·226·243)로 나눈 값과 3% 안에서 맞는지 봐요(앱 core SlipRules의 시수 거꾸로 찾기와 같은 방법).
  F.SLIP = { ext: [1.5, 1.0], night: [0.5, 0], hol: [1.5, 1.0], hol8: [2.0, 1.0] };
  F.HOURS = [180, 209, 226, 243];
  // 고정 연장수당(포괄, 기능 견줌 J): 고정 금액이 몇 시간치 연장인지(통상시급 × 1.5, 5명 미만은 × 1.0 근로기준법 제11조),
  // want(그달 실제 연장 · 야간 · 휴일을 제56조대로 셈한 합)보다 적으면 그 차이(short).
  F.fixedOT = function (o) {
    if (!(o.fixed > 0) || !(o.hourly > 0)) return null;
    var hours = Math.round(o.fixed / (o.hourly * (o.small ? 1 : 1.5)) * 10) / 10, want = Math.round(o.want || 0);
    return { fixed: Math.round(o.fixed), hours: hours, want: want, short: Math.max(0, want - Math.round(o.fixed)) };
  };
  // 사장님께 물을 글(기능 견줌 K): 명세서가 이 식보다 적은 줄만, 근거 조문과 함께 한 덩이. 보내지 않고 복사만 해요.
  F.askText = function (items, o) {
    var hm = function (m) { m = Math.round(m); return Math.floor(m / 60) + '시간' + (m % 60 ? ' ' + (m % 60) + '분' : ''); };
    var lines = (items || []).filter(function (x) { return x.mult > 0 && x.paid != null && Math.round(x.paid) < x.want - Math.max(100, x.want * 0.005); })
      .map(function (x) { return '- ' + x.name + ' ' + hm(x.minutes) + ' × 통상시급 ' + B.won(o.hourly) + ' × ' + Math.round(x.mult * 100) + '%면 ' + B.won(x.want) + '인데 명세서에는 ' + B.won(x.paid) + '이에요.'; });
    if (o.fixed > 0 && o.short > 0) lines.push('- 고정 연장수당 ' + B.won(o.fixed) + '은 ' + B.fmt(o.hours) + '시간치인데, 이번 달 연장 · 야간 · 휴일수당을 셈하면 ' + B.won(o.want) + '이라 ' + B.won(o.short) + '이 모자라요.');
    if (!lines.length) return null;
    return ['안녕하세요. 이번 달 급여명세서를 보다가 여쭤봐요.'].concat(lines, ['근로기준법 제56조(연장 · 야간 · 휴일 근로)대로 셈해 본 것이라, 통상임금에 드는 수당과 월 기준시간을 어떻게 정하셨는지 알려 주실 수 있을까요? 감사합니다.']).join('\n');
  };
  F.slip = function (o) {
    var mult = F.SLIP[o.kind][o.small ? 1 : 0], want = Math.round(o.minutes / 60 * o.hourly * mult);
    var r = { mult: mult, want: want, diff: Math.round(o.paid) - want, ok: Math.abs(Math.round(o.paid) - want) <= Math.max(100, want * 0.005) };
    if (o.paid > 0 && o.minutes > 0 && mult > 0) {
      var rate = o.paid / (o.minutes / 60) / mult, best = null;
      r.rate = rate;
      [['ordinary', o.month], ['base', o.base]].forEach(function (w) {
        if (!(w[1] > 0)) return;
        F.HOURS.forEach(function (h) { var err = Math.abs(w[1] / h - rate) / (w[1] / h); if (err <= 0.03 && (!best || err < best.err)) best = { of: w[0], hours: h, err: err }; });
      });
      if (best) { r.of = best.of; r.hours = best.hours; }
    }
    return r;
  };
  F.dailyTaxOfDay = function (pay) { return Math.floor(Math.max(0, Math.floor(pay) - 150000) * 27 / 1000); };
  F.daily = function (o) {
    var whole = Math.floor(o.days), part = Math.round((o.days - whole) * 100) / 100, pays = [];
    for (var i = 0; i < whole; i++) pays.push(Math.floor(o.pay));
    if (part > 0) pays.push(Math.floor(o.pay * part));
    var per = pays.map(F.dailyTaxOfDay);
    var paid = function (days) { var t = floor10(days.reduce(function (a, b) { return a + b; }, 0)); t = t < 1000 ? 0 : t; return { income: t, local: floor10(t / 10) }; };
    var runs = o.paid === 'together' ? [paid(per)] : per.map(function (d) { return paid([d]); });
    var income = runs.reduce(function (a, r) { return a + r.income; }, 0), local = runs.reduce(function (a, r) { return a + r.local; }, 0);
    var gross = pays.reduce(function (a, b) { return a + b; }, 0), r = rowOn(o.day);
    var emp = !o.emp ? 0 : o.paid === 'together' ? B.cut10(gross, r.unemploymentRate / 2)
      : pays.reduce(function (a, p) { return a + B.cut10(p, r.unemploymentRate / 2); }, 0);
    return { gross: gross, income: income, local: local, emp: emp, net: gross - income - local - emp, perDay: per[0] || 0, dayCount: pays.length };
  };
  // 야간(22~06시)·연장(하루 8시간 넘게)·휴일 가산(근로기준법 제56조). 5명 미만은 가산 없음(제11조).
  F.allowance = function (o) {
    var s = o.start, e = o.end;
    if (e <= s) e += 1440;
    var total = 0, night = 0;
    for (var m = s; m < e; m++) { total++; var t = m % 1440; if (t >= 1320 || t < 360) night++; }
    var rest = Math.min(Math.floor(o.rest), total);
    if (o.restNight) night -= Math.min(rest, night);
    else night -= Math.min(Math.max(0, rest - (total - night)), night);
    var work = total - rest, over = Math.max(0, work - 480), h = function (x) { return x / 60; }, w = o.wage;
    var base = h(work) * w, ext = 0, nightP = 0, holP = 0;
    if (!o.small) {
      nightP = h(night) * w * 0.5;
      if (o.holiday) holP = h(Math.min(work, 480)) * w * 0.5 + h(over) * w * 1.0; else ext = h(over) * w * 0.5;
    }
    return { total: total, rest: rest, work: work, night: night, over: over, base: base, ext: ext, nightP: nightP, holP: holP, sum: base + ext + nightP + holP };
  };
  // 연차(근로기준법 제60조): 1년 미만은 한 달 개근마다 1일(최대 11일, 입사 1년까지 씀), 1년마다 15일 + 2년마다 1일(최대 25일).
  // basis 'fiscal'이면 회계연도(fiscalMonth월 1일) 기준: 첫해는 15일 × 재직일수 ÷ 365.
  F.yearDays = function (n) { return n < 1 ? 0 : Math.min(25, 15 + Math.floor((n - 1) / 2)); };
  F.leaveLots = function (hire, until, basis, fiscalMonth) {
    if (until < hire) return [];
    var out = [], firstYearEnd = D.periodEnd(hire, 12);
    for (var m = 1; m <= 11; m++) {
      var on = D.plusDays(D.periodEnd(hire, m), 1);
      if (on > until || on > firstYearEnd) break;
      out.push({ kind: 'month', days: 1, on: on, until: firstYearEnd, n: m });
    }
    if (basis !== 'fiscal') {
      for (var n = 1; ; n++) {
        var at = D.plusDays(D.periodEnd(hire, 12 * n), 1);
        if (at > until) break;
        out.push({ kind: 'year', days: F.yearDays(n), on: at, until: D.periodEnd(hire, 12 * (n + 1)), n: n });
      }
    } else {
      var fm = Math.min(12, Math.max(1, fiscalMonth || 1)), y = hire.getUTCFullYear();
      var start = new Date(Date.UTC(y, fm - 1, 1));
      if (start > hire) start = new Date(Date.UTC(y - 1, fm - 1, 1));
      if (!(start > hire)) start = D.plusYears(start, 1);
      var offset = D.between(hire, start) < 365 ? 0 : 1;
      for (var k = 0; !(start > until); k++) {
        var served = D.between(hire, start), prorated = k === 0 && offset === 0, years = k + offset;
        out.push({ kind: prorated ? 'part' : 'year', days: prorated ? Math.round(15 * served / 365 * 100) / 100 : F.yearDays(years), on: start, until: D.plusDays(D.plusYears(start, 1), -1), n: years, served: served });
        start = D.plusYears(start, 1);
      }
    }
    return out;
  };
  // 단시간 근로자 연차(기능 견줌 F): 통상 근로자 연차 일수 × (1주 소정시간 ÷ 40) × 8시간, 1시간 미만은 1시간(근로기준법
  // 제18조 제2항, 시행령 제9조 제1항 별표 2). 1주 15시간 미만은 연차 없음(제18조 제3항). 40시간 이상은 하루 8시간 그대로.
  F.leaveHours = function (days, weekHours) {
    if (!(days > 0)) return 0;
    if (!(weekHours < 40)) return Math.round(days * 8 * 100) / 100;
    if (weekHours < 15) return 0;
    return Math.ceil(Math.round(days * weekHours / 40 * 8 * 1e6) / 1e6);
  };
  // 연차수당(기능 견줌 E): 남은 연차 시간 × 통상시급(근로기준법 제60조). 원 미만 반올림.
  F.leavePay = function (hours, hourly) { return hours > 0 && hourly > 0 ? Math.round(hours * hourly) : 0; };
  // 퇴직금(근로자퇴직급여 보장법 제8조): 1일 평균임금 × 30 × 재직일수 ÷ 365. 평균임금은 퇴직 전 3개월 임금(상여·연차수당은 3/12) ÷ 그 날수,
  // 통상임금이 더 높으면 통상임금(근로기준법 제2조 제2항). 달력으로 만 1년이 되어야 생겨요.
  F.severance = function (o) {
    if (!o.hire || !o.last || o.hire > o.last) return null;
    var days = D.between(o.hire, o.last) + 1, retire = D.plusDays(o.last, 1);
    // exDays · exPay: 석 달 안의 빼는 기간(근로기준법 시행령 제2조 제1항)과 그동안 받은 임금. 석 달이 다 빠지면 그 기간이 시작되기
    // 전 석 달로 셈해야 해서(고용노동부 행정해석) 여기서는 셈하지 않아요(allOut).
    var full3 = Math.max(1, D.between(D.plusMonths(retire, -3), retire)), exDays = Math.min(Math.max(0, Math.floor(o.exDays || 0)), full3);
    var n3 = full3 - exDays, allOut = n3 <= 0;
    var total = o.monthPay * 3 - (exDays ? Math.max(0, o.exPay || 0) : 0) + (o.bonus || 0) * 3 / 12 + (o.leavePay || 0) * 3 / 12;
    var avg = allOut ? 0 : Math.round(total / n3), ordinary = Math.round(o.ordinaryDaily || 0), daily = Math.max(avg, ordinary);
    var fullYear = !(D.plusYears(o.hire, 1) > retire);
    var out = { days: days, n3: allOut ? 0 : n3, total: total, avg: avg, daily: daily, byOrdinary: ordinary > avg, fullYear: fullYear, amount: fullYear && !allOut ? Math.round(daily * 30 * days / 365) : 0 };
    if (exDays) { out.exDays = exDays; out.full3 = full3; }
    if (allOut) out.allOut = true;
    return out;
  };

  // 퇴직소득세(소득세법 제48조 · 제55조 제2항, 지방소득세 10%). 표와 식은 국세청 '퇴직소득 세액계산'
  // (nts.go.kr cntntsId=7880, 2026-12-27 확인), 앱 core SeveranceTax와 같은 식이에요. 근속연수의 1년이 안 되는 끝은 1년으로, 세액은 10원 미만 버림.
  F.severanceTax = function (amount, hire, last) {
    var n = 1, end = D.plusDays(last, 1);
    while (D.plusYears(hire, n) < end) n++;
    var cut = Math.min(amount, n <= 5 ? 1e6 * n : n <= 10 ? 5e6 + 2e6 * (n - 5) : n <= 20 ? 15e6 + 25e5 * (n - 10) : 4e7 + 3e6 * (n - 20));
    var year = (amount - cut) / n * 12, base = 0;
    [[3e8, 1517e5, 0.35], [1e8, 617e5, 0.45], [7e7, 452e5, 0.55], [8e6, 8e6, 0.6]].some(function (s) {
      if (year <= s[0]) return false;
      base = Math.floor(year - s[1] - (year - s[0]) * s[2] + 1e-6);
      return true;
    });
    var tax = 0;
    [[1e9, 0.45, 6594e4], [5e8, 0.42, 3594e4], [3e8, 0.4, 2594e4], [15e7, 0.38, 1994e4], [88e6, 0.35, 1544e4], [5e7, 0.24, 576e4], [14e6, 0.15, 126e4], [0, 0.06, 0]].some(function (s) {
      if (base <= s[0]) return false;
      tax = base * s[1] - s[2];
      return true;
    });
    var income = floor10(tax / 12 * n + 1e-6), local = floor10(income / 10);
    return { years: n, income: income, local: local, total: income + local, net: amount - income - local };
  };

  // ---------- 2.0.0 (검토 I50b-04) 그만두거나 쉴 때 ----------
  // 구직급여(실업급여): 고용보험법 제45조(기초일액 = 평균임금, 통상임금이 더 크면 통상임금, 최저기초일액 = 최저임금 × 1일 소정근로시간),
  // 제46조(구직급여일액 = 기초일액 × 60%, 최저구직급여일액 = 최저기초일액 × 80%보다 적으면 그 금액), 제50조 [별표 1](소정급여일수, 2019.10.1. 이후 이직).
  // 기초일액 상한은 시행령 제68조: 2019.1.1.~2025.12.31. 이직 11만 원(구직급여 6만6천 원), 2026.1.1. 이후 이직 11만3,500원(6만8,100원,
  // 대통령령 제35934호 2025.12.23. 공포, 부칙 제1조·제4조). 2027.1.1. 이후 이직은 최저시급 × 8시간 × 1.374
  // (대통령령 제37052호 2026.12.31. 공포, 부칙 제2조): 2027년은 117,614원, 구직급여 70,568원. 그해 최저시급을 모르면 '확인 필요'로 보여 줘요.
  // 원 단위는 버림으로 셈해요(고용센터 결정액과 몇 원 다를 수 있어요).
  F.JOBLESS = [{ from: '2019-10-01', cap: 110000 }, { from: '2026-01-01', cap: 113500 }, { from: '2027-01-01', wage: 1374 }];
  F.JOBLESS_DAYS = [[120, 150, 180, 210, 240], [120, 180, 210, 240, 270]];
  F.JOBLESS_SURE = '2027-12-31';
  F.jobless = function (o) {
    var left = o.left || '', rule = null;
    F.JOBLESS.forEach(function (r) { if (left >= r.from) rule = r; });
    if (!rule) return null;
    var avg = o.days3 > 0 ? Math.floor((o.pay3 || 0) / o.days3) : 0, ord = Math.floor(o.ordinaryDaily || 0);
    var hours = Math.min(8, Math.max(1, o.hours || 8)), lowBase = Math.floor((o.minWage || 0) * hours);
    var cap = rule.wage ? Math.floor((o.minWage || 0) * 8 * rule.wage / 1000) : rule.cap;
    var base = Math.max(avg, ord), capped = Math.min(base, cap);
    var floor = Math.floor(lowBase * 0.8), byRate = Math.floor(capped * 0.6), daily = Math.max(byRate, floor);
    var days = F.JOBLESS_DAYS[o.older ? 1 : 0][Math.min(4, Math.max(0, o.years || 0))];
    return { avg: avg, base: base, byOrdinary: ord > avg, cap: cap, capDaily: Math.floor(cap * 0.6), capped: base > cap,
      floor: floor, byFloor: floor > byRate, daily: daily, days: days, total: daily * days, month: daily * 30, sure: left <= F.JOBLESS_SURE };
  };
  // 출산전후휴가: 근로기준법 제74조(90일, 한 번에 둘 이상이면 120일, 처음 60일·75일은 회사가 유급), 고용보험법 제75·76조.
  // 고용보험 급여 상한(30일에): 2026년 220만 원(고용노동부고시 제2026-67호), 2027.1.1.~12.31. 225만 원(제2026-118호, 2026.12.30.: 90일 675만 · 100일 750만
  // · 120일 900만 원). 2027년이 되기 전부터 받던 분도 1월 1일부터는 새 상한이에요(고시 Ⅴ-2). 여기서는 오늘의 상한으로 셈해요.
  // 마지막 30일(둘 이상이면 45일)은 고용보험이 통상임금을 상한까지 주고, 처음 60일·75일은 회사가 통상임금 그대로(우선지원대상기업은
  // 고용보험이 상한까지 먼저 주고 회사가 나머지, 근로기준법 제74조 제4항 단서). 통상임금이 최저임금보다 낮을 때의 하한은 확인 필요라 셈하지 않아요.
  F.MATERNITY = { single: { days: 90, paid: 60 }, multi: { days: 120, paid: 75 } };
  F.MATERNITY_CAPS = [{ from: '2026-01-01', cap30: 2200000 }, { from: '2027-01-01', cap30: 2250000 }];
  // 마지막 고시의 유효기간 끝. 이 날이 지나면 쪽이 '확인 필요'를 보여요(새 고시를 확인하면 위에 한 줄을 더하고 이 날도 옮겨요).
  F.MATERNITY_SURE = '2027-12-31';
  F.maternity = function (o) {
    var k = F.MATERNITY[o.kind] || F.MATERNITY.single, w = Math.max(0, o.month || 0), rest = k.days - k.paid, day = o.day || D.iso(D.today()), cap30 = F.MATERNITY_CAPS[0].cap30;
    F.MATERNITY_CAPS.forEach(function (c) { if (day >= c.from) cap30 = c.cap30; });
    var company = Math.round(w * k.paid / 30), insured = Math.round(Math.min(w, cap30) * rest / 30);
    return { days: k.days, paid: k.paid, rest: rest, company: company, insured: insured, total: company + insured, full: Math.round(w * k.days / 30), cut: w > cap30, cap30: cap30, sure: day <= F.MATERNITY_SURE };
  };
  // 육아휴직 급여(2025.1.1.~, 사후지급금 없음): 1~3개월 통상임금 100%(월 250만 원), 4~6개월 100%(200만 원), 7개월부터 80%(160만 원).
  // 6+6(부모가 아이 생후 18개월 안에 함께·차례로): 처음 6개월 100%, 달마다 상한 250·250·300·350·400·450만 원. 한부모: 처음 3개월 100%(300만 원).
  // 출처: 고용24 '육아휴직급여' 제도 안내, 고용노동부 '달라지는 육아지원제도 2025 자주묻는 질문'. 하한액은 확인 필요라 셈하지 않아요.
  F.PARENTAL = { normal: [2500000, 2500000, 2500000, 2000000, 2000000, 2000000], sixsix: [2500000, 2500000, 3000000, 3500000, 4000000, 4500000],
    single: [3000000, 3000000, 3000000, 2000000, 2000000, 2000000], late: 1600000 };
  F.parental = function (o) {
    var caps = F.PARENTAL[o.kind] || F.PARENTAL.normal, w = Math.max(0, o.month || 0), n = Math.min(18, Math.max(1, o.months || 12)), out = [], sum = 0;
    for (var m = 1; m <= n; m++) {
      var pay = m <= 6 ? Math.min(w, caps[m - 1]) : Math.min(Math.floor(w * 0.8), F.PARENTAL.late);
      out.push(pay); sum += pay;
    }
    return { months: out, total: sum, full: w * n };
  };

  // ---------- 2.0.0 (검토 T50-04) 혼자 하는 가게: 문 여는 날과 하루 매출 목표 ----------
  // 그달 문 여는 날: 매주 쉬는 요일(월=1…일=7), 공휴일에 쉬면 그 공휴일(쉬는 요일과 겹친 날은 한 번만), 그 밖에 쉬는 날 수를 빼요.
  // 앱 '영업일·정기휴무'(core WorkKit)처럼 날마다 세요.
  F.openDays = function (o) {
    var first = D.parse(o.month + '-01'), off = String(o.off || ''), hol = {}, n = 0, weekly = 0, holidays = 0;
    if (!first) return null;
    (o.holidays || []).forEach(function (d) { hol[d] = true; });
    for (var x = first; x.getUTCMonth() === first.getUTCMonth(); x = D.plusDays(x, 1)) {
      var wd = ((x.getUTCDay() + 6) % 7) + 1;
      if (off.indexOf(String(wd)) >= 0) weekly++;
      else if (o.holOff && hol[D.iso(x)]) holidays++;
      else n++;
    }
    var extra = Math.min(n, Math.max(0, Math.floor(o.extra || 0)));
    return { days: D.between(first, D.plusMonths(first, 1)), open: n - extra, weekly: weekly, holidays: holidays, extra: extra };
  };
  // 한 달 매출 S: 부가세를 뺀 매출 R(일반과세자 S ÷ 1.1, 아니면 S)에서 재료·원가(R × 원가율)와 수수료(S × 수수료율)를 빼고
  // 고정비와 가져갈 돈이 남는 매출. R × (1 − 원가율) − S × 수수료율 = 고정비 + 가져갈 돈.
  // 일반과세자는 받은 돈의 11분의 1이 부가세이고 재료에 낸 부가세는 공제받아 낼 몫은 R × 10% × (1 − 원가율)이에요
  // (부가가치세법 제30조 세율 10%, 제38조 매입세액 공제, 대략: 카드 매출 세액공제·고정비의 부가세는 빼요). 줄은 S로 다 더해져요.
  F.shop = function (o) {
    var v = o.vat ? 1.1 : 1, c = Math.max(0, o.cost || 0) / 100, f = Math.max(0, o.fee || 0) / 100;
    var fixed = Math.max(0, o.fixed || 0), want = Math.max(0, o.want || 0), k = (1 - c) / v - f;
    // 원가·수수료가 매출을 다 먹으면(소수 오차까지) 셀 수 없어요.
    if (k <= 1e-9) return { ok: false };
    var S = (fixed + want) / k, R = S / v, open = o.open || 0;
    return {
      ok: true, sales: Math.round(S), cost: Math.round(c * R * v), fee: Math.round(f * S), vat: Math.round((v - 1) * R * (1 - c)), fixed: fixed, want: want,
      // 하루 목표는 100원 단위로 올려요(목표가 모자라지 않게).
      daily: open > 0 ? Math.ceil(S / open / 100) * 100 : null,
      more: open > 1 ? Math.ceil(S / (open - 1) / 100) * 100 - Math.ceil(S / open / 100) * 100 : null
    };
  };

  // ---------- 자료 받기 ----------
  var getJson = function (name) {
    if (typeof fetch !== 'function') return Promise.resolve(null);
    return fetch(base + 'remote/v1/' + name + '.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  };
  // 사이트를 만들 때 넣어 둔 요율(FALLBACK)이 있으면 받기를 기다리지 않고 바로 셈해요(B.ready가 곧바로 풀림): 느린 인터넷에서
  // rates.json을 기다리는 동안 결과 카드가 비었다가 나중에 커지며 아래를 밀던 것(CLS)을 없애요. 받은 값이 넣어 둔 값과 다를 때만
  // (사이트를 다시 만들기 전 자료가 먼저 바뀐 드문 때) 칸 바꿈 사건을 보내 그 쪽이 다시 셈하게 해요(사람이 바꾼 것이 아니라 '톡'은 없어요).
  var fresh = getJson('rates').then(function (j) {
    var was = JSON.stringify([B.data.rates, B.data.pensionBases]);
    if (j && j.data && j.data.rates && j.data.rates.length) B.data.rates = j.data.rates;
    if (j && j.data && j.data.pensionBases && j.data.pensionBases.length) B.data.pensionBases = j.data.pensionBases;
    return was !== JSON.stringify([B.data.rates, B.data.pensionBases]);
  });
  B.ready = FALLBACK && B.data.rates.length ? Promise.resolve() : fresh.then(function () {});
  if (FALLBACK && hasDoc) fresh.then(function (changed) {
    if (!changed) return;
    B.ready.then(function () {
      var f = document.querySelector('main input[id]') || document.getElementById('qH');
      if (f) { f.dispatchEvent(new Event('input', { bubbles: true })); f.dispatchEvent(new Event('change', { bubbles: true })); }
    });
  });
  // 세금 표(taxtable.json, 45KB)는 넣어 두지 않고 받아요. 받는 동안(B.taxPending) 쪽은 결과를 끝 모양대로 자리만 잡고(B.pending) 기다려요.
  var taxReq = null;
  B.taxPending = true;
  B.loadTaxTable = function () {
    if (!taxReq) taxReq = getJson('taxtable').then(function (j) {
      if (j && j.data && j.data.tables) B.data.taxTables = j.data.tables;
      B.taxPending = false;
      return B.data.taxTables.length ? B.data.taxTables : null;
    });
    return taxReq;
  };
  // 결과 카드를 '기다림'으로: 줄은 자리를 차지하되 보이지 않고(큰 숫자는 '-'), 표가 오면 그 자리에 그대로 채워져 아래가 밀리지 않아요.
  B.pending = function (on) {
    var l = hasDoc && document.getElementById('lines'), c = l && l.closest('.result');
    if (c) { c.classList.toggle('pending', !!on); c.setAttribute('aria-busy', on ? 'true' : 'false'); }
  };

  // ---------- 앱 받기 링크 ----------
  // Play 설치 출처: utm_source는 늘 bamnat_web, 쪽 종류(계산기·달력·공휴일·양식·첫 화면)는 utm_medium, 단추 자리는 utm_campaign.
  // 커뮤니티 글처럼 ?utm_source=…로 들어온 방문이면 그 출처를 utm_term과 campaign 앞머리에만 실어요(우리 이름 bamnat_…은 버려요).
  B.medium = function () {
    var p = hasDoc ? location.pathname.replace(/^.*?\/(calc|shift|holiday|form|r)\/.*$/, '$1') : '';
    return /^(calc|shift|holiday|form|r)$/.test(p) ? (p === 'r' ? 'recipe' : p) : 'home';
  };
  B.visit = function () {
    var clean = function (v) { var s = String(v || '').toLowerCase().replace(/[^a-z0-9_.-]/g, '').slice(0, 32); return /^bamnat/.test(s) ? '' : s; };
    try {
      var q = new URLSearchParams(location.search), s = clean(q.get('utm_source'));
      if (s) { sessionStorage.setItem('bn_from', s); return s; }
      return clean(sessionStorage.getItem('bn_from'));
    } catch (e) { return ''; }
  };
  // 받는 쪽 페이지(레시피 링크 r/)는 body에 data-source="bamnat_share"를 둬요. 주소로는 바꿀 수 없고 이 두 값만 받아요.
  B.source = function () { return hasDoc && document.body && document.body.dataset.source === 'bamnat_share' ? 'bamnat_share' : 'bamnat_web'; };
  // Play Console 유입 보고서는 utm_source·utm_campaign 둘만 보여 줘요(support.google.com/googleplay/android-developer/answer/9859173,
  // 2026-12-10 읽음). 쪽마다 같은 머리 단추(header)는 campaign에 쪽 이름을 붙여야 어느 쪽에서 받았는지 보여요: /calc/juhyu/ → calc_juhyu_header.
  // 쪽 이름에는 '-'를 쓰지 않아요(앱 WebHandoff가 campaign의 마지막 '-' 뒤를 단추 이름으로 읽어요).
  B.here = function () { return hasDoc ? location.pathname : ''; };
  B.pageKey = function (path) {
    var parts = String(path || '').split('/').filter(Boolean).slice(0, 2).map(function (x) { return x.toLowerCase().replace(/[^a-z0-9]+/g, '_'); });
    return parts.join('_').replace(/^_+|_+$/g, '').slice(0, 40) || 'home';
  };
  B.playLink = function (campaign, medium, extra) {
    if (campaign === 'header' && B.here()) campaign = B.pageKey(B.here()) + '_header';
    // 앱은 campaign의 마지막 '-' 뒤를 단추 이름으로 읽어요('-' 앞은 들어온 곳). 쪽 이름에 '-'가 있는 단추(shift_3k-week 등)는 '_'로.
    campaign = String(campaign || '').replace(/-/g, '_');
    var c = B.carry || {}, from = hasDoc ? B.visit() : '';
    // '명세서 맞추기' 링크만 갈 곳을 실어요(같은 쪽의 다른 받기 단추는 앱 첫 화면 그대로).
    var carry = B.handoff(campaign === 'slip_check' ? { p: c.p, s: c.s, o: c.o, w: c.w, t: 'slip' } : c);
    var ref = 'utm_source=' + B.source() + '&utm_medium=' + (medium || B.medium()) + '&utm_campaign=' + (from ? from + '-' : '') + campaign + (from ? '&utm_term=' + from : '') + (extra || '') +
      (carry && !/utm_content=/.test(extra || '') ? '&utm_content=' + carry : '');
    return 'https://play.google.com/store/apps/details?id=com.bamnat.app&referrer=' + encodeURIComponent(ref);
  };
  // [I50c-01·03] 웹 → 앱 이어받기: 이 쪽에서 고른 설정만(순서 글자·첫날·한 번만·시급, 갈 곳 '명세서 맞추기') Play 링크의 utm_content에
  // 실어요. 앱 첫 실행이 휴대폰 안에서만 읽어 "웹에서 보던 …부터 채울까요?" 한 번으로 묻고, 서버로는 가지 않아요.
  // 모양은 앱 core WebHandoff와 같아요: p-DNBO_s-20261110_o-1_w-10320_t-slip(모두 고를 때만).
  B.carry = {};
  B.handoff = function (c) {
    if (!c) return '';
    var out = [], p = /^[DENOXB]{1,62}$/.test(c.p || '') ? c.p : '';
    if (p) out.push('p-' + p);
    if (p && /^\d{4}-\d{2}-\d{2}$/.test(c.s || '')) out.push('s-' + c.s.replace(/-/g, ''));
    if (p && c.o) out.push('o-1');
    if (c.w >= 1 && c.w < 1000000) out.push('w-' + Math.round(c.w));
    if (c.t === 'slip') out.push('t-' + c.t);
    return out.join('_');
  };
  // 받기 링크마다 지금 실을 것으로 다시 써요(달력을 그릴 때, 받기를 누를 때).
  B.relink = function () {
    if (hasDoc) document.querySelectorAll('a[data-play]').forEach(function (a) { a.href = B.getLink(a); });
  };

  // ---------- 롤샷 광고로 온 방문 알리기 ----------
  // 롤샷 앱의 밤낮 광고(가게 기기 QR·손님 화면 링크)로 들어온 방문만(출처에 rollshot이 들거나 bamnat_photo), 링크에 붙은 꼬리표 가운데
  // 출처·매체·광고 이름·매장 코드 넷만 롤샷 중계 서버에 한 번(이 탭에서 같은 꼬리표는 한 번) 알려요. 방문자 정보와 입력한 값은 보내지 않아요.
  // 롤샷 처리방침 4절 '설치·방문 귀속'(bamnat.app/rollshot/privacy/)과 롤샷 답(11-26)대로예요. 고르는 규칙은 앱의 설치 알림(RollshotInstall)과 같아요:
  // 값이 영문·숫자·_-. 64자 모양이 아니면 그 꼬리표는 빼고, 출처가 빠지면 보내지 않아요. 광고 자리(utm_content)는 보내지 않아요.
  // (공개 저장소에 바로 올렸던 것(11-22)을 이 원본으로 옮기며 꼬리표를 넷으로 줄였어요.)
  // 보내기 시작하는 날(한국 날짜): 밤낮 처리방침 3.15 줄 C(설치·방문)의 시행일. 비어 있으면 보내지 않아요. 처리방침 페이지의
  // r315-p30 날짜와 같아야 해요(calc.test.mjs가 봐요). 앱의 설치 알림도 같은 날부터예요(깃발 ads.rollshot_install).
  B.RS_FROM = '2027-01-01';
  B.RS_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term'];
  // 한국 날짜 'YYYY-MM-DD'(한국은 일광 절약 시간이 없어 UTC+9 그대로).
  B.kstDay = function (d) { return new Date(d.getTime() + 9 * 3600 * 1000).toISOString().slice(0, 10); };
  B.rollshotRef = function (search) {
    var q = new URLSearchParams(search || ''), out = [];
    B.RS_KEYS.forEach(function (k) {
      var v = String(q.get(k) || '').trim();
      if (/^[A-Za-z0-9_.-]{1,64}$/.test(v)) out.push(k + '=' + encodeURIComponent(v));
    });
    var src = out.length && /^utm_source=/.test(out[0]) ? out[0].slice(11) : '';
    return src === 'bamnat_photo' || src.indexOf('rollshot') >= 0 ? out.join('&') : '';
  };
  B.rollshotSend = function (loc, store, post, now) {
    try {
      if (!B.RS_FROM || B.kstDay(now || new Date()) < B.RS_FROM) return '';
      var ref = B.rollshotRef(loc.search);
      if (!ref) return '';
      var key = 'rs_attrib:' + ref;
      try { if (store.getItem(key)) return ''; store.setItem(key, '1'); } catch (e) {}
      post('https://p.bamnat.app/api/attrib', {
        method: 'POST', headers: { 'content-type': 'application/json' }, credentials: 'omit', keepalive: true,
        body: JSON.stringify({ app: 'bamnat', kind: 'web', referrer: ref })
      }).catch(function () {});
      return ref;
    } catch (e) { return ''; }
  };
  if (hasDoc && typeof fetch === 'function') {
    var rsStore; try { rsStore = sessionStorage; } catch (e) { rsStore = null; }
    B.rollshotSend(location, rsStore || { getItem: function () { return null; }, setItem: function () {} }, fetch.bind(G));
  }

  // ---------- 웹 방문의 휴대폰 종류 ----------
  // bamnat.app을 연 탭에서 한 번, 회사 서버에 '이 탭이 열렸어요'만 알려요: 본문·쿠키·연 쪽 주소(referrer) 없이 빈 POST 하나. 서버는 브라우저 표시로
  // 아이폰·안드로이드·그 밖만 가려 날짜 합계에 하나 더하고, 표시·IP·쪽은 남기지 않아요(처리방침 3.15 1-15항, 관리자 앱 아이폰 수요의 웹 방문).
  // 보내기 시작하는 날(한국 날짜): 3.15 7일 줄 시행일. 처리방침 페이지의 r315-p7 날짜와 같아야 해요(tools/legal_dates.py가 함께 옮기고
  // test/site-phones.test.mjs가 봐요). 비어 있으면 보내지 않아요. 서버도 같은 날 전에는 받고 버려요(깃발 site.phones).
  B.SP_FROM = '2026-12-09';
  B.SP_URL = 'https://api.bamnat.app/api/site/visit';
  B.phoneSend = function (loc, store, post, now, nav) {
    try {
      if (!B.SP_FROM || B.kstDay(now || new Date()) < B.SP_FROM) return false;
      if (!loc || loc.hostname !== 'bamnat.app' || (nav && nav.webdriver)) return false;
      // 탭 저장소를 못 쓰면 보내지 않아요(쪽을 옮길 때마다 다시 세지 않게).
      try { if (store.getItem('bn_seen')) return false; store.setItem('bn_seen', '1'); } catch (e) { return false; }
      post(B.SP_URL, { method: 'POST', credentials: 'omit', keepalive: true, cache: 'no-store', referrerPolicy: 'no-referrer' }).catch(function () {});
      return true;
    } catch (e) { return false; }
  };
  if (hasDoc && typeof fetch === 'function') {
    var spStore; try { spStore = sessionStorage; } catch (e) { spStore = null; }
    B.phoneSend(location, spStore || { getItem: function () { throw new Error('none'); }, setItem: function () {} }, fetch.bind(G), null, typeof navigator !== 'undefined' ? navigator : null);
  }

  // ---------- 쪽 종류 · 들어온 곳 · 앱 받기 ----------
  // 쪽을 열 때마다와 '앱 받기'를 누를 때 쪽 종류 · 들어온 곳 무리 · 일 세 값만 회사 서버에 보내요(처리방침 3.22 1-15항 P45, 7일 줄). 앞 쪽 주소
  // (referrer)와 꼬리표(utm_source)는 여기서 무리로만 바꾸고 보내지 않아요. 쿠키 · 머리 없이(no-referrer) 글 본문 하나라 미리 묻기도 없어요.
  // 보내기 시작하는 날(한국 날짜): 3.22 7일 줄 시행일, 처리방침 페이지의 r322-p7과 같아야 해요(tools/legal_dates.py가 함께 옮기고
  // test/site-pages.test.mjs가 봐요). 비어 있으면 보내지 않아요. 서버도 그 전에는 받고 버려요(깃발 site.pages). 목록은 서버 site-pages.js와 같아요.
  B.PG_FROM = '2026-12-25';
  B.PG_URL = 'https://api.bamnat.app/api/site/page';
  B.PG_KINDS = ['home', 'calc', 'shift', 'work', 'print', 'form', 'guide', 'holiday', 'other'];
  B.PG_SRCS = ['google', 'naver', 'daum', 'bing', 'search', 'social', 'app', 'inside', 'direct', 'other'];
  B.pageKind = function (p) {
    p = String(p || '');
    if (p === '/' || p === '/index.html') return 'home';
    var m = /^\/(calc|shift|form|guide|holiday)\/(?:(work|print)\/)?/.exec(p);
    return !m ? 'other' : m[1] === 'shift' && m[2] ? m[2] : m[1];
  };
  B.pageSrc = function (ref, search) {
    var u = '', h = '', app;
    try { u = String(new URLSearchParams(search || '').get('utm_source') || '').toLowerCase(); } catch (e) {}
    if (/^bamnat/.test(u)) return 'app';
    ref = String(ref || '');
    if (!ref) return u ? 'other' : 'direct';
    // 안드로이드 앱이 연 쪽은 앱 이름이 앞 쪽 주소예요(구글 앱 · 네이버 앱 · 다음 앱 · 카카오톡 · 밤낮).
    app = /^android-app:\/\/([a-z0-9_.]+)/i.exec(ref);
    if (app) {
      h = app[1].toLowerCase();
      return /^com\.bamnat\./.test(h) ? 'app' : /^com\.google\.android\.(googlequicksearchbox|gm)$/.test(h) ? 'google' : h === 'com.nhn.android.search' ? 'naver'
        : h === 'net.daum.android.daum' ? 'daum' : /^com\.(kakao\.talk|instagram\.android|facebook\.katana|twitter\.android)$/.test(h) || h === 'com.nhn.android.band' ? 'social' : 'other';
    }
    try { h = new URL(ref).hostname.toLowerCase(); } catch (e) { return 'other'; }
    var on = function (re) { return re.test(h); };
    if (h === 'bamnat.app' || h === 'www.bamnat.app') return 'inside';
    if (on(/(^|\.)google\.[a-z.]+$/)) return 'google';
    if (on(/(^|\.)(blog|cafe|kin|in|post)\.naver\.com$/) || on(/(^|\.)(cafe|blog)\.daum\.net$/)) return 'social';
    if (on(/(^|\.)naver\.com$/)) return 'naver';
    if (on(/(^|\.)daum\.net$/)) return 'daum';
    if (on(/(^|\.)bing\.com$/)) return 'bing';
    if (on(/(^|\.)(duckduckgo\.com|zum\.com|ecosia\.org|baidu\.com|chatgpt\.com|perplexity\.ai|claude\.ai|copilot\.microsoft\.com)$/) || on(/(^|\.)(yahoo|yandex)\.[a-z.]+$/)) return 'search';
    if (on(/(^|\.)(facebook\.com|instagram\.com|t\.co|x\.com|twitter\.com|youtube\.com|youtu\.be|threads\.net|band\.us|kakao\.com|tiktok\.com|linkedin\.com|reddit\.com|tistory\.com|brunch\.co\.kr)$/)) return 'social';
    return 'other';
  };
  // store: 탭 저장소(sessionStorage). 그 탭이 처음 들어온 곳(bn_src)을 두어 앱 받기는 그 무리로 세요(못 쓰면 그 쪽의 무리로).
  B.pageSend = function (loc, d, post, now, nav, store, ev) {
    try {
      if (!B.PG_FROM || B.kstDay(now || new Date()) < B.PG_FROM) return false;
      if (!loc || loc.hostname !== 'bamnat.app' || (nav && nav.webdriver) || (ev !== 'open' && ev !== 'app_get')) return false;
      var s = B.pageSrc(d && d.referrer, loc.search), first = '';
      try { first = store.getItem('bn_src') || ''; if (!first && s !== 'inside') store.setItem('bn_src', s); } catch (e) { first = ''; }
      if (ev === 'app_get' && B.PG_SRCS.indexOf(first) >= 0) s = first;
      post(B.PG_URL, { method: 'POST', credentials: 'omit', keepalive: true, cache: 'no-store', referrerPolicy: 'no-referrer', body: 'k=' + B.pageKind(loc.pathname) + '&s=' + s + '&e=' + ev }).catch(function () {});
      return true;
    } catch (e) { return false; }
  };
  var pgStore = null;
  if (hasDoc && typeof fetch === 'function') {
    try { pgStore = sessionStorage; } catch (e) { pgStore = null; }
    B.pageSend(location, document, fetch.bind(G), null, typeof navigator !== 'undefined' ? navigator : null, pgStore, 'open');
  }

  // ---------- 칸·칩·결과 표 ----------
  B.$ = function (id) { return hasDoc ? document.getElementById(id) : null; };
  // 칸 아래 한 줄 안내(범위·숫자 아님·금액 읽어 주기). 칸 바로 뒤에 저절로 생겨요.
  B.say = function (input, text, kind) {
    var id = input.id + '-say', el = document.getElementById(id);
    if (!el) {
      el = document.createElement('span'); el.id = id; el.className = 'say'; el.setAttribute('aria-live', 'polite');
      (input.closest('.well') || input).insertAdjacentElement('afterend', el);
      var d = input.getAttribute('aria-describedby');
      input.setAttribute('aria-describedby', (d ? d + ' ' : '') + id);
    }
    el.textContent = text || '';
    el.className = 'say' + (kind ? ' ' + kind : '');
    input.toggleAttribute('aria-invalid', kind === 'warn');
  };
  // 숫자 칸 읽기: min·max 밖이면 안쪽 값으로 셈하고 한 줄로 알려요. 금액 칸(data-money)은 "300만 원"도 읽어 줘요.
  B.val = function (id) {
    var el = B.$(id), v = B.num(el.value), min = el.dataset.min != null ? +el.dataset.min : 0, max = el.dataset.max != null ? +el.dataset.max : Infinity;
    var unit = el.dataset.unit || '';
    if (isNaN(v)) { B.say(el, '숫자만 적어 주세요', 'warn'); return 0; }
    if (el.value !== '' && v < min) { B.say(el, B.fmt(min) + unit + '부터 셈해요', 'warn'); return min; }
    if (v > max) { B.say(el, B.fmt(max) + unit + '까지만 셈해요', 'warn'); return max; }
    B.say(el, el.hasAttribute('data-money') ? B.read(v) : '');
    return v;
  };
  // 금액 칸: 치는 대로 쉼표를 넣고 커서는 같은 숫자 뒤에 둬요.
  B.money = function (el) {
    var tidy = function () {
      var raw = el.value, caret = el.selectionStart == null ? raw.length : el.selectionStart;
      var digitsLeft = raw.slice(0, caret).replace(/[^0-9０-９]/g, '').length;
      var n = B.num(raw);
      if (isNaN(n) || raw === '') return;
      var s = Math.floor(n).toLocaleString('ko-KR');
      if (s === raw) return;
      el.value = s;
      var pos = 0, seen = 0;
      while (pos < s.length && seen < digitsLeft) { if (/\d/.test(s[pos])) seen++; pos++; }
      try { if (document.activeElement === el) el.setSelectionRange(pos, pos); } catch (e) {}
    };
    el.addEventListener('input', tidy);
    tidy();
  };
  // 칩 묶음: 하나만 눌린 채로. 고르면 onPick(값).
  B.chips = function (box, onPick) {
    var all = function () { return box.querySelectorAll('.chip'); };
    var set = function (v) { all().forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.v === String(v) ? 'true' : 'false'); }); };
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b || !box.contains(b) || b.getAttribute('aria-pressed') === 'true') return;
      set(b.dataset.v); onPick(b.dataset.v);
    });
    var cur = box.querySelector('.chip[aria-pressed="true"]');
    return { set: set, get: function () { var c = box.querySelector('.chip[aria-pressed="true"]'); return c ? c.dataset.v : (cur && cur.dataset.v); } };
  };
  // 최저시급 칩: 올해와 내년(고시된 해)만.
  B.yearChips = function (box, onPick, label) {
    box.innerHTML = '';
    B.years().forEach(function (y, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.dataset.v = y;
      b.textContent = label ? label(y) : y + '년 최저 ' + B.rateOn(B.dayOf(y)).minimumHourlyWage.toLocaleString('ko-KR') + '원';
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      box.appendChild(b);
    });
    return B.chips(box, function (v) { onPick(+v); });
  };
  // 최저시급 알림: 시급을 넣는 계산기(주휴 · 알바 · 한 주 · 사장님 인건비 · 야간수당)가 같은 줄을 써요. 수습 3개월 안(1년 이상
  // 계약, 단순노무 아님)은 시간급 최저임금액에서 100분의 10을 뺀 금액까지 될 수 있어요(최저임금법 제5조 제2항, 시행령 제3조).
  B.minWageNote = function (w, year) {
    var min = B.rateOn(B.dayOf(year)).minimumHourlyWage;
    if (!min || !w || w >= min) return null;
    var p = Math.ceil(min * 0.9);
    return { note: year + '년 최저시급 ' + B.won(min) + '보다 낮아요.' + (w >= p
      ? ' 1년 이상 계약한 수습 3개월 안이면 90%(' + B.won(p) + ')까지 줄 수 있지만, 단순노무 일은 수습이어도 100%예요(최저임금법 제5조 제2항).'
      : ' 수습 90%(' + B.won(p) + ')보다도 낮아요.'), warn: 1 };
  };
  // 날짜(2026. 10. 13. · 1월 1일, 괄호까지)는 한 덩이로 둬요: 좁은 이름 칸에서 '(2026. / 10. 13.)'처럼 줄 사이에서 나뉘지 않게.
  // 태그 · 속성 안은 건드리지 않아요.
  B.DATE_CHUNK = /\(?\d{4}\. ?\d{1,2}\. ?\d{1,2}\.\)?|\(?\d{4}\. ?\d{1,2}\.\)?|\(?\d{1,2}월 \d{1,2}일\)?/g;
  B.dateChunks = function (html) {
    return String(html).split(/(<[^>]*>)/).map(function (s, i) {
      return i % 2 ? s : s.replace(B.DATE_CHUNK, function (m) { return '<span class="nw">' + m + '</span>'; });
    }).join('');
  };
  // '11일 (입사 1년까지 써요)'처럼 괄호 말이 붙은 긴 값은 좁은 줄에서 괄호째 다음 줄로(calc.css .by): 줄 바꿈 뒤에도 값 칸이 제 폭만 써요.
  B.valueCell = function (v) {
    var m = /^([^<(]+) (\([^<]+\))$/.exec(v);
    return m && v.length > 13 ? B.dateChunks(m[1]) + ' <span class="by">' + B.dateChunks(m[2]) + '</span>' : B.dateChunks(v);
  };
  // 결과 표: [이름, 값, 꾸밈] 줄과 { note: '…' } 줄. 이름은 줄 머리(th)라 화면 낭독기가 '이름 – 값'으로 읽어요.
  B.rows = function (list) {
    return list.filter(Boolean).map(function (r) {
      if (r.note) return '<tr class="noterow"><td colspan="2" class="note' + (r.warn ? ' warn' : '') + '">' + r.note + '</td></tr>';
      return '<tr' + (r[2] ? ' class="' + r[2] + '"' : '') + '><th scope="row">' + B.dateChunks(r[0]) + '</th><td>' + (r[1] == null ? '' : B.valueCell(String(r[1]))) + '</td></tr>';
    }).join('');
  };
  // 셈의 근거: 결과 줄마다 그 셈이 나온 조문을 '셈의 근거'(접은 칸)에 모아요. 누르면 국가법령정보센터의 그 조문이 열려요.
  // 줄 이름으로 고르고(LAW_ROWS), 안내 글에 적힌 조문도 같이 담아요.
  B.LAW_ROWS = [
    [/주휴/, '근로기준법 제55조'], [/야간 가산|그중 야간|야간수당/, '근로기준법 제56조'], [/8시간 넘은|그중 연장/, '근로기준법 제50조'], [/연장 가산|연장수당/, '근로기준법 제56조'],
    [/휴일 가산|휴일 근로|휴일수당/, '근로기준법 제56조'], [/^국민연금/, '국민연금법 제88조'], [/^건강보험/, '국민건강보험법 제69조'], [/^장기요양/, '노인장기요양보험법 제9조'],
    [/^고용보험/, '고용산재보험료징수법 제13조'], [/^근로소득세|^소득세 \(\(일당/, '소득세법 제134조'], [/^사업소득세/, '소득세법 제129조'], [/^지방소득세/, '지방세법 제103조의13'],
    [/^1일 평균임금$|^1일 평균임금 \(/, '근로기준법 제2조'], [/^1일 평균임금 × 30일/, '근로자퇴직급여 보장법 제8조'], [/^퇴직소득세/, '소득세법 제55조'], [/^통상임금 \(한 달\)/, '근로기준법 시행령 제6조'],
    [/연차(?!수당의)/, '근로기준법 제60조'], [/^하루 최저/, '고용보험법 제46조'], [/^받는 날 수/, '고용보험법 제50조'], [/개월 월$/, '고용보험법 제70조'], [/^처음 \d+일/, '근로기준법 제74조'], [/^마지막 \d+일/, '고용보험법 제76조']
  ];
  B.LAW_TEXT = /((?:근로기준법|최저임금법|소득세법|국민연금법|국민건강보험법|고용보험법)(?: 시행령)?|근로자퇴직급여 보장법|부가가치세법) (제\d+조(?:의\d+)?)/g;
  B.lawUrl = function (law) {
    var at = law.lastIndexOf(' 제'), name = law.slice(0, at).replace(/ /g, '');
    if (name === '고용산재보험료징수법') name = '고용보험및산업재해보상보험의보험료징수등에관한법률';
    return 'https://www.law.go.kr/' + encodeURI('법령/' + name + '/' + law.slice(at + 1));
  };
  // rows: [줄 이름, …], notes: [안내 글, …] → [[조문, 어느 줄], …] 조문마다 한 번
  B.lawsOf = function (rows, notes) {
    var out = [], put = function (law, what) {
      var had = out.filter(function (x) { return x[0] === law; })[0];
      if (!had) out.push([law, what ? [what] : []]); else if (what && had[1].indexOf(what) < 0) had[1].push(what);
    };
    rows.forEach(function (r) {
      B.LAW_ROWS.forEach(function (m) { if (m[0].test(r)) put(m[1], r.replace(/\s*[(（].*$/, '').replace(/^그중 /, '')); });
      String(r).replace(B.LAW_TEXT, function (_, a, b) { put(a + ' ' + b, ''); });
    });
    notes.forEach(function (n) { String(n).replace(B.LAW_TEXT, function (_, a, b) { put(a + ' ' + b, ''); }); });
    return out;
  };
  B.laws = function () {
    var box = B.$('laws'), table = B.$('lines');
    if (!box || !table) return;
    var draw = function () {
      var text = function (s) { return [].map.call(table.querySelectorAll(s), function (e) { return e.textContent; }); };
      var list = B.lawsOf(text('th[scope="row"]'), text('td.note'));
      box.hidden = !list.length;
      box.querySelector('div').innerHTML = list.map(function (x) {
        return '<a href="' + B.lawUrl(x[0]) + '" target="_blank" rel="noopener"><span>' + x[0] + (x[1].length ? '<small>' + x[1].join(' · ') + '</small>' : '') + '</span><span aria-hidden="true">›</span></a>';
      }).join('');
    };
    draw();
    if (typeof MutationObserver !== 'undefined') new MutationObserver(draw).observe(table, { childList: true });
  };
  // 넣은 값은 주소의 '#' 뒤에 둬요: '?' 뒤의 글은 그 주소를 열 때 쪽을 주는 서버로 가지만 '#' 뒤는 브라우저 밖으로 나가지 않아요.
  // 앞서 나눈 주소('?wage=…')도 그대로 읽어요.
  B.query = function () { var h = String(location.hash || '').slice(1); return new URLSearchParams(h.indexOf('=') > 0 ? h : location.search); };
  // 입력값을 주소 꼬리에 두어 '결과 보내기'로 나눠요.
  B.keep = function (ids, chipBoxes) {
    var q = B.query();
    ids.forEach(function (id) {
      var el = B.$(id); if (!el || !q.has(id)) return;
      if (el.type === 'checkbox') el.checked = q.get(id) === '1';
      // [I50b-02] 받은 링크의 금액도 쉼표를 넣어 보여 줘요(전에는 '2500000'처럼 붙어 나왔어요).
      else { var v = q.get(id), n = B.num(v); el.value = el.hasAttribute('data-money') && v !== '' && !isNaN(n) ? Math.floor(n).toLocaleString('ko-KR') : v; }
    });
    Object.keys(chipBoxes || {}).forEach(function (k) { if (q.has(k)) chipBoxes[k].set(q.get(k)); });
    var timer = null;
    return function save() {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var p = new URLSearchParams();
        ids.forEach(function (id) { var el = B.$(id); if (!el) return; var v = el.type === 'checkbox' ? (el.checked ? '1' : '0') : String(el.value).replace(/,/g, ''); if (v !== '') p.set(id, v); });
        Object.keys(chipBoxes || {}).forEach(function (k) { var v = chipBoxes[k].get(); if (v != null) p.set(k, v); });
        try { history.replaceState(null, '', location.pathname + '#' + p.toString()); } catch (e) {}
      }, 250);
    };
  };
  // [I50b-01·03] 요일 7줄: 요일 단추(일하는 날·쉬는 날, #on에 '12345'처럼 적어 결과 링크로 나눠요)와 출근·퇴근 칸. 쉬는 날은 칸이 잠겨요.
  // 사장님 인건비·한 주 계산기가 같이 써요. 칸 모양은 public_pages.py week_grid().
  B.weekGrid = function (onChange) {
    var on = B.$('on'), N = [1, 2, 3, 4, 5, 6, 7];
    var mins = function (t) { var p = /^(\d{1,2}):(\d{2})/.exec(t || ''); return p ? (+p[1]) * 60 + (+p[2]) : null; };
    var works = function (i) { return on.value.indexOf(String(i)) >= 0; };
    var paint = function () {
      N.forEach(function (i) {
        var w = works(i);
        B.$('w' + i).setAttribute('aria-pressed', w ? 'true' : 'false'); B.$('r' + i).classList.toggle('off', !w);
        B.$('s' + i).disabled = !w; B.$('e' + i).disabled = !w;
      });
    };
    var setOn = function (list) { on.value = N.filter(function (i) { return list.indexOf(i) >= 0; }).join(''); paint(); };
    N.forEach(function (i) {
      B.$('w' + i).addEventListener('click', function () {
        var list = N.filter(works), at = list.indexOf(i);
        if (at >= 0) list.splice(at, 1);
        else {
          // 새로 켠 날은 가장 가까운 일하는 날의 시각을 따라요(같은 시간을 일곱 번 넣지 않게).
          var near = list.slice().sort(function (a, b) { return Math.abs(a - i) - Math.abs(b - i) || a - b; })[0];
          if (near) { B.$('s' + i).value = B.$('s' + near).value; B.$('e' + i).value = B.$('e' + near).value; }
          list.push(i);
        }
        setOn(list); onChange();
      });
      ['s', 'e'].forEach(function (k) { var el = B.$(k + i); el.addEventListener('input', onChange); el.addEventListener('change', onChange); });
    });
    return {
      ids: ['on'].concat(N.map(function (i) { return 's' + i; }), N.map(function (i) { return 'e' + i; })),
      sync: paint,
      read: function () {
        return N.map(function (i) { var s = mins(B.$('s' + i).value), e = mins(B.$('e' + i).value); return { day: i, work: works(i) && s != null && e != null, s: s, e: e }; });
      },
      fill: function (days, s, e) {
        N.forEach(function (i) { if (days.indexOf(String(i)) >= 0) { B.$('s' + i).value = s; B.$('e' + i).value = e; } });
        setOn(N.filter(function (i) { return days.indexOf(String(i)) >= 0; }));
      },
      // '1@07:00-19:00,3@19:00-07:00': 요일마다 다른 근무(2교대 등).
      plan: function (spec) {
        var list = [];
        spec.split(',').forEach(function (p) {
          var m = /^([1-7])@(\d{2}:\d{2})-(\d{2}:\d{2})$/.exec(p);
          if (m) { list.push(+m[1]); B.$('s' + m[1]).value = m[2]; B.$('e' + m[1]).value = m[3]; }
        });
        setOn(list);
      }
    };
  };
  B.shareButton = function (btn, title) {
    var msg = document.createElement('span'); msg.className = 'say'; msg.setAttribute('aria-live', 'polite');
    var row = btn.parentElement;
    if (row && row.classList.contains('share')) row.appendChild(msg); else btn.insertAdjacentElement('afterend', msg);
    // 같은 줄의 '인쇄 · PDF로 저장'은 브라우저 인쇄(종이 모양은 @media print). 결과가 없으면(큰 숫자 '-') 보내기 · 인쇄 줄을 숨겨요.
    var pr = row && row.querySelector('.print');
    if (pr) pr.addEventListener('click', function () { window.print(); });
    var card = btn.closest && btn.closest('.result'), big = card && card.querySelector('.big');
    if (row && row.classList.contains('share') && big) {
      // 세금 표를 기다리는 동안(.pending, SE-012)은 끝 모양대로 자리를 잡아 둬요: 숨기지 않고 안 보이게만(자료가 와도 카드 높이 그대로).
      var sync = function () {
        var pend = card.classList.contains('pending');
        row.hidden = !pend && /^-?$/.test(big.textContent.trim());
        row.style.visibility = pend ? 'hidden' : '';
      };
      if (typeof MutationObserver !== 'undefined') {
        new MutationObserver(sync).observe(big, { childList: true, characterData: true, subtree: true });
        new MutationObserver(sync).observe(card, { attributes: true, attributeFilter: ['class'] });
      }
      sync();
    }
    btn.addEventListener('click', function () {
      // 받는 분이 열지 않아도 답을 알게 '무엇: 얼마'를 글로 같이 보내요. 주소에는 그 답이 나온 값이 다 들어 있어요.
      var u = location.href, head = card && card.querySelector('#head'), say = title + (big ? '\n' + (head && head.textContent.trim() ? head.textContent.trim() + ' ' : '') + big.textContent.trim() : '');
      if (navigator.share) navigator.share({ title: title, text: say, url: u }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(say + '\n' + u).then(function () { msg.textContent = '링크를 복사했어요. 카톡에 붙여 넣어 보내요.'; }, function () { msg.textContent = '복사하지 못했어요. 주소창의 주소를 복사해 주세요.'; });
      else msg.textContent = '주소창의 주소를 복사해 보내요.';
    });
  };

  // 아이폰 앱이 2027-01-02에 앱스토어에 나왔어요: 아이폰 · 아이패드에서는 받기 단추가 앱스토어로 가요.
  // 두 스토어 단추를 나란히 둔 쪽(data-apple이 있는 첫 쪽과 앱 쪽)은 그 휴대폰의 것만 남기고, 단추가 하나인 쪽은 그 단추가 갈 곳을 바꿔요. 컴퓨터에는 적힌 그대로예요.
  B.APPLE = 'https://apps.apple.com/kr/app/id6851518287';
  B.ios = function (ua, touch) { return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && touch > 1); };
  B.onIos = typeof navigator !== 'undefined' && B.ios(navigator.userAgent || '', navigator.maxTouchPoints || 0);
  B.getLink = function (a) { return B.onIos ? B.APPLE : B.playLink(a.dataset.play, a.dataset.medium); };
  B.stores = function () {
    var two = function (a) { return a.parentElement && a.parentElement.querySelector('a[data-apple]'); };
    if (B.onIos) document.querySelectorAll('a[data-play]').forEach(function (a) {
      if (two(a)) { two(a).classList.remove('light', 'line'); a.remove(); return; }
      a.childNodes.forEach(function (n) { if (n.nodeType === 3) n.data = n.data.replace('Google Play', 'App Store'); });
    });
    else if (/Android/.test(navigator.userAgent)) document.querySelectorAll('a[data-apple]').forEach(function (a) { a.remove(); });
  };

  if (!hasDoc) return;
  // 첫 쪽은 이 글을 쪽을 다 읽은 뒤에 끼워 불러요(첫 화면을 먼저 그리게): 그때는 DOMContentLoaded가 이미 지나갔을 수 있으니 이 글을 다 읽은 바로 뒤에 해요(아래의 B.ui까지 생긴 뒤).
  // 쪽 안에 적힌 글(defer든 아니든)은 전처럼 DOMContentLoaded에. 끼워 넣은 글은 defer가 아니고, 그때 쪽은 이미 다 읽혔어요(readyState가 loading이 아님).
  var me = document.currentScript, late = !!me && !me.defer && document.readyState !== 'loading';
  var ready = function (f) { if (late) Promise.resolve().then(f); else document.addEventListener('DOMContentLoaded', f); };
  ready(function () {
    B.stores();
    B.relink();
    if (B.onIos) document.documentElement.classList.add('ios', 'stores'); // 첫 쪽은 이 표시가 설 때까지 Play로 가는 단추를 감춰 둬요(front/src/base.css)
    B.laws();
    // 받기를 누르는 그때의 설정을 실어요(계산하며 바뀐 시급·순서).
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[data-play]'); if (a) { a.href = B.getLink(a); if (typeof fetch === 'function') B.pageSend(location, document, fetch.bind(G), null, typeof navigator !== 'undefined' ? navigator : null, pgStore, 'app_get'); } }, true);
    document.querySelectorAll('input[data-money]').forEach(B.money);
    B.ui();
  });
  // 머리 띠(스크롤하면 진하게, 휴대폰 메뉴), 결과 숫자가 바뀌면 살짝 올라오기, 아래 카드 나타나기.
  B.ui = function () {
    var head = document.querySelector('.site-header');
    if (head) {
      var onScroll = function () { head.classList.toggle('scrolled', window.scrollY > 8); };
      onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
      var btn = head.querySelector('.menu-btn'), menu = head.querySelector('.menu');
      // 접힌 메뉴는 보이지 않으니 자판 초점·화면 낭독기도 지나가지 않게(inert), 펼 때만 풀어요.
      var wide = window.matchMedia ? window.matchMedia('(min-width: 900px)') : null;
      var shut = function (on) { if (menu) { if (on) menu.setAttribute('inert', ''); else menu.removeAttribute('inert'); } };
      shut(true);
      if (btn) btn.addEventListener('click', function () {
        var open = head.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
        shut(!open);
        if (open) { var first = menu && menu.querySelector('a'); if (first) first.focus(); }
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && head.classList.contains('open')) { btn.click(); btn.focus(); } });
      if (wide && wide.addEventListener) wide.addEventListener('change', function () { if (wide.matches && head.classList.contains('open')) btn.click(); });
    }
    // [RVR-32 길에 찾음] 큰 금액은 쉼표 뒤에서만 줄을 바꿔요: 글자 200%·접은 폭에서 '23,100' / ',000원'처럼 쉼표가 줄 머리로 가지 않게(조건 12).
    var wrapMoney = function (el) { var t = el.textContent; if (/^-?[\d,]+원$/.test(t) && el.innerHTML.indexOf('<wbr>') < 0) el.innerHTML = t.replace(/,/g, ',<wbr>'); };
    // 결과 숫자의 '톡'(bump)은 사람이 칸을 바꾼 뒤에만(B.touched): 쪽을 열 때 처음 채워지는 답은 가만히 보여요.
    if (window.MutationObserver) document.querySelectorAll('.big').forEach(function (el) {
      var last = el.textContent;
      wrapMoney(el);
      new MutationObserver(function () {
        if (el.textContent === last) return; last = el.textContent;
        if (B.touched) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
        wrapMoney(el);
      }).observe(el, { childList: true, characterData: true, subtree: true });
    });
    // 휴대폰 아래 받기 띠(판 Sky200): 본문 앱 받기 단추(data-app)가 화면 위로 지나간 뒤에만 나오고, 그 단추가 보이거나
    // 아직 닿기 전이면 숨어요. 입력 중(자판이 열림)에도 숨고, 닫으면 그 방문(같은 탭) 동안 다시 나오지 않아요. 첫 화면은 assets/home.js가 따로 다뤄요.
    var dock = document.getElementById('dock');
    if (dock && !document.body.classList.contains('home') && 'IntersectionObserver' in window) {
      var app = document.querySelector('[data-app]'), passed = false, typing = false, KEY = 'bamnat.dock.x';
      var dockShut = false; try { dockShut = sessionStorage.getItem(KEY) === '1'; } catch (e) {}
      var upd = function () {
        var on = passed && !typing && !dockShut;
        dock.classList.toggle('on', on); dock.setAttribute('aria-hidden', on ? 'false' : 'true');
        dock.querySelectorAll('a, button').forEach(function (el) { el.tabIndex = on ? 0 : -1; });
      };
      if (app) {
        new IntersectionObserver(function (e) { passed = !e[0].isIntersecting && e[0].boundingClientRect.bottom <= 0; upd(); }).observe(app);
        // 단추에 걸치지 않고 건너뛰면(맨 위로 · 홈 키 · 상태 줄 누르기) IntersectionObserver가 부르지 않아 띠가 남았어요.
        // 굴릴 때도 한 프레임에 한 번 단추 자리를 따져요.
        var tick = false;
        window.addEventListener('scroll', function () {
          if (tick) return; tick = true;
          requestAnimationFrame(function () { tick = false; var p = app.getBoundingClientRect().bottom <= 0; if (p !== passed) { passed = p; upd(); } });
        }, { passive: true });
      }
      var x = dock.querySelector('[data-close]');
      if (x) x.addEventListener('click', function () { dockShut = true; try { sessionStorage.setItem(KEY, '1'); } catch (e) {} upd(); });
      document.addEventListener('focusin', function (e) { if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) { typing = true; upd(); } });
      document.addEventListener('focusout', function () { typing = false; setTimeout(upd, 150); });
    }
    // 나타나기(디자인 답 DQ-SEO-2, 홈페이지-검색-디자인.md 3절 11번): 쪽을 연 때의 화면 높이로 한 번만 따져, 첫 화면에 조금이라도
    // 걸친 것은 그대로 보여요(.reveal도 떼요). 그 아래 것만 숨겨 두었다가(.wait) 굴려서 들어오면 250ms로 한 번 떠올라요.
    // 같은 줄(위 끝이 같은 것)은 한꺼번에. '움직임 줄이기'이거나 IntersectionObserver가 없으면 아무것도 숨기지 않아요.
    var fold = window.innerHeight || document.documentElement.clientHeight;
    var below = [].filter.call(document.querySelectorAll('.reveal'), function (el) {
      if (el.getBoundingClientRect().top < fold) { el.classList.remove('reveal'); return false; }
      return true;
    });
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || !('IntersectionObserver' in window)) return;
    below.forEach(function (el) { el.classList.add('wait'); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var top = e.boundingClientRect.top;
        below.forEach(function (el) {
          if (!el.classList.contains('in') && Math.abs(el.getBoundingClientRect().top - top) < 8) { el.classList.add('in'); io.unobserve(el); }
        });
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    below.forEach(function (el) { io.observe(el); });
  };
})(typeof window !== 'undefined' ? window : globalThis);
