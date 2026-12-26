/* 유현종 차장 개인 상담 페이지 — 공통 코드 v2 '앱처럼' (홈페이지 방 2026-10-26 · 10/29 재고 상태 = '재고 있음' 하나(차장님 10/29 지시) · S.ko 영어 색·소재 이름 한글 표기)
   하는 일: 위 머리(이름·카톡) + 메뉴 9칸 + 아래 탭 5개(홈·차종·재고·가격·상담)를 모든 장에 같이 넣고, 데이터 읽기·색 동그라미·재고 카드(★대수 없음)·할인 표·버튼 세기 자리를 한 곳에 둔다.
   데이터 파일(전부 프로그램이 만듦): stock.json 재고 · prices.json 정가 · posts.json 블로그 글 · videos.json 유튜브 · promo.json 이달 조건(월초 1번 채우는 표) · mou.json 제휴 목록(있으면)
   연락처는 블로그에 이미 공개된 것만. 손님 정보·내부 정보 없음. */
(function () {
  var S = window.SITE = {
    name: '유현종 차장', org: '한성자동차 서초전시장',   /* 12/13 표기 통일 = 첫 화면 머리와 같게 */
    tel: '010-3820-8633', kakao: 'https://open.kakao.com/o/szY84nJi', blog: 'https://blog.naver.com/guswhd82',
    // 12/6 J1206-11 숨김(내용 찰 때까지 · 되살릴 땐 아래 줄 그대로 menu 에 다시): ['report.html', '이달 리포트'], ['cards.html', '카드혜택'], ['mou.html', '제휴 확인'] — 쪽 파일은 남김(주소로만 열림)
    // J1206-19(본부): 폰 위 메뉴 = 한 줄 4칸(가로 넘김 없음) · 차 값+재고 = '차 고르기' 하나(price.html · stock.html 은 이리로 넘김) · 홈 = 왼쪽 위 이름·얼굴 · 옛 6칸 = [['index.html', '홈'], ['new.html', '신차·사전예약'], ['models.html', '차종 가이드'], ['price.html', '가격·조건'], ['stock.html', '재고'], ['about.html', '상담']]
    // J1214-03(본부 12/14 · 차장님 '모든차종은 사실상 차량선택하고 중복'): '모든 차종' 칸 뺌(4칸) · models.html 파일·주소는 남김 · 되살리기 = ['models.html', '모든 차종'] 를 '신차' 뒤에 다시 + site.css 끝 J1214-03 메뉴 4칸 줄 지움
    menu: [['price.html', '차량 선택'], ['stock.html', '재고'], ['about.html', '상담']],   /* J1218-05(차장님 12/18 '신차메뉴는 의미가 없어'): '신차' 칸 뺌(3칸) · new.html 파일·주소는 남김 · 되살리기 = ['new.html', '신차'] 를 '재고' 뒤에 다시 + site.css 끝 메뉴 칸 수 4로 */   /* 12/13 차장님 '재고도 지금 안보이네' = 재고 칸 되살림 */
    tabs: [['index.html', '홈', 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z'], ['models.html', '차종', 'M3 13l2-5h14l2 5v6H3zM6 17h.01M18 17h.01M5 13h14'], ['stock.html', '재고', 'M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10'], ['price.html', '가격', 'M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6'], ['about.html', '상담', 'M4 5h16v11H8l-4 4z']]
  };
  var $ = S.$ = function (id) { return document.getElementById(id); };
  var el = S.el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  S.a = function (href, cls, txt, kind) { var a = el('a', cls, txt); a.href = href; if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } if (kind) a.setAttribute('data-track', kind); return a; };
  S.norm = function (s) { return String(s || '').toLowerCase().replace(/\s+/g, ''); };
  S.man = function (n) { var m = Math.floor(n / 10000), e = Math.floor(m / 10000), r = m % 10000; return e ? (r ? e + '억 ' + r.toLocaleString('ko-KR') + '만원' : e + '억원') : m.toLocaleString('ko-KR') + '만원'; };   // 만 원 아래 절삭 · 1억 4,000만원 식
  var NOCOLOR = S.NOCOLOR = false;   /* 12/13 차장님 '외장 시트 색상도'(안 보인다) = 되살림 */   // (아래 차 고르기 묶음은 S.NOCOLOR) J1208-02 고침(차장님 12/8 "가격나오는디자인에서 색깔부분만 빼라") · 재고 색 동그라미·색상·시트 보기·색 n 배지 안 씀 · 되살리기 = false
  S.getJSON = function (u) { return fetch(u + '?v=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); };
  S.sms = function (text) { return 'sms:' + S.tel.replace(/-/g, '') + '?&body=' + encodeURIComponent(text); };
  S.param = function (k) { return new URLSearchParams(location.search).get(k) || ''; };
  S.ym = function () { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); };
  // 12/13 차장님 '전체 표기를 통일해 · 공식 명칭으로' = 손님 눈에 보이는 차종 이름은 벤츠코리아 공식 사이트 표기(mercedes-benz.co.kr 모델 목록 12/13 확인)
  //   자료(cars.json)의 이름('E클래스')은 그대로 두고 보일 때만 바꿈(가격·조건 맞추기 코드가 자료 이름을 씀)
  S.OFFNAME = { '마이바흐': 'Maybach', 'AMG GT': 'AMG GT', 'CLA 일렉트릭': 'CLA Electric', 'GLC 일렉트릭': 'GLC Electric' };   // 12/13 차장님 '영어만써 깔끔하게 · e s cle 이렇게' = 클래스 → 글자 하나(E·S) · 한글 없음
  S.offName = function (s) { s = String(s || ''); return S.OFFNAME[s] || s.replace(/([A-Z])클래스/g, '$1'); };
  S.famKey = function (s) { return S.norm(s).replace('클래스', '').replace('mercedes-', '').replace('amg', ''); };
  // J1206-19(차장님 "이런 문장들 어떻게 생각해?"): 기준 = 자료의 날짜만 'M월 D일 기준 · 조건은 상담으로 확인' 한 줄(시각·자료 이름·가격표 날짜·반영 같은 안쪽 말 안 씀) · 날짜는 자료에서(글자로 박지 않음)
  S.asofDay = function (s) { var m = /(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '')); return m ? parseInt(m[2], 10) + '월 ' + parseInt(m[3], 10) + '일' : ''; };
  S.asofLine = function (s) { var d = S.asofDay(s); return d ? d + ' 기준 · 구매 조건은 상담으로 확인해 드립니다.' : ''; };
  S.setAsof = function (s) { var e = $('ftAsof'), t = S.asofLine(s); if (!e) return; e.textContent = t; e.hidden = !t; };

  // 버튼 누른 수 세기 자리(올린 뒤 GA 붙임): window.TRACK_HOOK = function (kind, where) {…} — kind = kakao·tel·sms·blog·post·video, where = header·body·footer
  function track(kind, where) { try { if (typeof window.TRACK_HOOK === 'function') window.TRACK_HOOK(kind, where); } catch (e) {} }
  S.track = track;
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[data-track]') : null; if (!a) return;
    track(a.getAttribute('data-track'), a.closest('.top') ? 'header' : a.closest('.tabs,.cta,footer') ? 'footer' : 'body');
  }, true);

  // J1206-15 쉬운 말 4번: 차 이름 안 코드·기호(괄호 부분 "(KR9)" "(MY27 초기 생산분)" · "®" 붙은 낱말 "AIRMATIC®")만 <small class="code"> 로 감싸 작게·회색 — 글자는 그대로(지우거나 바꾸지 않음 · 뜻 안 지어냄)
  //   S.nameEl(태그, 클래스, 이름) = 새 요소 · S.nameEl(있는 요소, null, 이름) = 그 요소를 비우고 채움
  // J1208-05 4번(차장님 12/8 "(KR9)·MY27 초기 생산분 같은 말 손님 말로"): 꼬리 코드 → 손님 말(글자 바꾸기만 · 값·이름 본체는 그대로)
  //   본부 12/8: KR9 '등' 넣음(엔지니어링 패키지도 빠짐 · 504줄) · KR7 '포함 사양' 뺌(팩트시트에 KR7이 그것들을 포함한다는 줄 없음 · 근거 없으면 안 씀)
  //   E 450 KR9 = _시스템\_팩트시트_E클래스.md 492·504·520줄(제품정보 v4 · 9/30 가격표 · 'KR9 = 에어 서스펜션·리어 액슬 스티어링 빠진 사양') · 'AIRMATIC®' = 에어 서스펜션 · 그 밖 (KRn) = 안 보임(손님에게 뜻 없는 전산 번호)
  S.CODEWORD = { 'E 450 4MATIC AMG Line (KR9)': '에어 서스펜션·뒷바퀴 조향 등이 빠진 사양','(MY27 초기 생산분)': '2027년식 첫 생산분', 'AIRMATIC®': '에어 서스펜션 포함' };
  S.codeWord = function (name, code) { var w = S.CODEWORD[String(name || '')]; if (w != null && /^\(KR\d+\)$/.test(code)) return w; if (S.CODEWORD[code] != null) return S.CODEWORD[code]; return /^\(KR\d+\)$/.test(code) ? '' : null; };   // '' = 안 보임 · null = 원래 글자 그대로
  S.plainName = function (name) { var s = String(name || ''), out = s.replace(/\s*(\([^()]*\)|[^\s()]*®)/g, function (m0, code) { var w = S.codeWord(s, code); return w == null ? m0 : w ? ' (' + w + ')' : ''; }); return out.replace(/\s+/g, ' ').trim(); };   // 문자·카톡 첫 글용 한 줄
  S.nameEl = function (tag, cls, name) {
    var e = typeof tag === 'string' ? el(tag, cls) : tag, s = String(name == null ? '' : name), re = /\([^()]*\)|[^\s()]*®/g, at = 0, m;
    if (typeof tag !== 'string') e.textContent = '';
    while ((m = re.exec(s))) { if (m.index > at) e.appendChild(document.createTextNode(s.slice(at, m.index))); var w = S.codeWord(s, m[0]); if (w !== '') e.appendChild(el('small', 'code' + (w ? ' cwd' : ''), w || m[0])); at = m.index + m[0].length; }
    if (at < s.length) e.appendChild(document.createTextNode(s.slice(at)));
    return e;
  };
  // J1208-05 3번(차장님 12/8 "보던 차 이름이 첫 글에 자동으로"): 카톡 오픈채팅 주소는 글 미리 채우기를 못 함 → 누르면 첫 글을 복사해 두고 카톡을 엶 + 짧은 알림('붙여넣기만 하세요')
  //   S.askText(차 이름, 연식) = 손님 말 첫 글 · S.copyText(글) = 복사(실패해도 카톡은 그대로 열림) · S.kakaoCopy(a, 글 함수) = 그 단추에 붙임
  S.askText = function (name, yy) { var n = S.plainName(name); return n ? '안녕하세요, ' + n + (yy ? ' ' + yy : '') + ' 상담 원합니다.' : ''; };
  S.copyText = function (t) {
    function old() { var ta = el('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); return ok; }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(t).catch(old); return true; } return old();
  };
  S.toast = function (m) { var x = el('div', 'pk-toast', m); x.setAttribute('role', 'status'); document.body.appendChild(x); x.getBoundingClientRect(); x.classList.add('on'); setTimeout(function () { x.classList.remove('on'); setTimeout(function () { x.remove(); }, 300); }, 2600); };
  S.kakaoCopy = function (a, getText) { a.addEventListener('click', function () { var t = getText && getText(); if (!t) return; S.copyText(t); S.toast('상담 메시지를 복사했어요 · 카톡 창에 붙여넣기만 하세요'); }); return a; };
  S.ctaText = function () { return ''; };   // 아래 고정 '카톡 상담'이 복사할 글(차 고르기·자세히 화면이 바꿔 넣음)
  // J1206-15 쉬운 말 5번: 차종 칩 밑 설명 = 홈 index.html 의 GROUPS(차 분류 표 · 147줄) 값 그대로 옮김(새 분류 안 만듦 · 홈 표를 고치면 여기도) · 표에 없으면 설명 없음
  S.GROUPS = [['세단', /^(A|C|E|S|V)클래스$|^CLA$|^CLE$/], ['SUV', /^G클래스$|^GL/], ['전기차', /^EQ|일렉트릭/], ['쿠페·AMG', /AMG GT|^SL$/]];
  S.kind = function (fam) { for (var i = 0; i < S.GROUPS.length; i++) if (S.GROUPS[i][1].test(fam)) return S.GROUPS[i][0]; return null; };

  S.chipBar = function (box, items, getVal, setVal, render, allowNone) {
    box.textContent = '';
    items.forEach(function (it) {
      var b = el('button', 'chip', it[1]); b.type = 'button'; b.setAttribute('aria-pressed', String(getVal() === it[0]));
      if (it[2] != null) b.appendChild(el('small', '', it[2]));
      b.addEventListener('click', function () { setVal(getVal() === it[0] && allowNone ? '' : it[0]); S.chipBar(box, items, getVal, setVal, render, allowNone); render(); });
      box.appendChild(b);
    });
  };

  // 색 이름 → 동그라미 색(글자로 찾음 · 투톤 'A/B'는 반반)
  var COLORS = [['화이트', '#f2f2f0'], ['실버', '#b0b3b5'], ['그레이', '#6b6f73'], ['블랙', '#0c0c0c'], ['블루', '#1e3a5f'], ['브라운', '#5c3a1e'], ['베이지', '#d4c4a8'], ['레드', '#8b1a1a'], ['그린', '#2d5a3d'], ['자바', '#3c2a1e'], ['골드', '#b8955a'], ['오렌지', '#c8641e'], ['옐로', '#d8b833']];
  function one(name) { var n = String(name || ''); for (var i = 0; i < COLORS.length; i++) if (n.indexOf(COLORS[i][0]) >= 0) return COLORS[i][1]; return '#4a4a46'; }
  S.color = function (name) { var p = String(name || '').split('/'); return p.length >= 2 ? 'linear-gradient(135deg,' + one(p[0]) + ' 50%,' + one(p[1]) + ' 50%)' : one(name); };
  S.swatch = function (name, small) { var s = el('span', 'sw' + (small ? ' s' : '')); s.style.background = S.color(name); return s; };
  // (10/29 두 사이트 개선 7번) 전산 원문이 영어인 색·소재 이름 → 한글: 같은 재고 자료의 한글 이름에 이미 있는 말만 바꿈(아티코 인조 가죽·나파 가죽·가죽 · 마키아토 베이지·베이지·블랙)
  //   모르는 색 이름(예 hazelnut brown · elbaite green)은 임의 번역하지 않고 원문 그대로
  var KO_M = [['artico man-made leather', '아티코 인조 가죽'], ['nappa leather', '나파 가죽'], ['leather', '가죽']], KO_C = { 'macchiato beige': '마키아토 베이지', 'beige': '베이지', 'black': '블랙' };
  S.ko = function (s) {
    s = String(s || '').replace(/^ARTICO\s+(?=[가-힣])/, '아티코 ').replace(/^아티코\s+아티코\s+/, '아티코 ').trim();
    if (/[가-힣]/.test(s)) return s;
    var low = s.toLowerCase(), mat = '';
    KO_M.some(function (p) { var i = low.indexOf(p[0]); if (i < 0) return false; mat = p[1]; low = low.slice(0, i) + ' ' + low.slice(i + p[0].length); return true; });
    if (!mat) return s;
    if (!low.trim()) return mat;
    var col = low.split('/').map(function (x) { return KO_C[x.trim().replace(/\s+/g, ' ')] || null; });
    return col.indexOf(null) >= 0 ? s : mat + ', ' + col.join('/');
  };
  S.cleanInt = function (s) { s = S.ko(s); return String(s || '').replace(/^(MANUFAKTUR|MAYBACH|AMG|마이바흐|익스클루시브|나파|아티코|인조|투톤|가죽|레더|다이나미카|,|\.|\s)+/g, '').trim() || String(s || ''); };
  // 시트색 순서: 블랙 → 브라운 → 베이지 → 그 밖 특수색(차장님 10/28) · 투톤은 앞에 나온 색 기준 · 같은 칸이면 단색 먼저, 나머지는 원래 순서
  var INT_RANK = [[/블랙|black/i, 0], [/브라운|brown|통카|시에나|트러플|바히아|바이아|발라오|토바코|헤이즐넛|에스프레소|코냑/i, 1], [/베이지|beige|마키아토|macchiato|아이보리|실크/i, 2], [/레드|red|그레이|gr[ae]y|화이트|white|실버|블루|blue|자바|헬리오스|그린|오렌지|옐로/i, 3]];
  S.intRank = function (s) { var t = String(s || ''), best = 3, at = Infinity; INT_RANK.forEach(function (p) { var m = t.search(p[0]); if (m >= 0 && m < at) { at = m; best = p[1]; } }); return best; };
  // 12/13 차장님 '시트는 대표색으로 · 블랙, 브라운, 베이지, 레드' = 투톤은 앞 색 기준 · 모르는 이름은 원래 이름 그대로(임의로 바꾸지 않음)
  var SEAT_TONE = [[/블랙|black/i, '블랙'], [/브라운|brown|통카|시에나|트러플|바히아|바이아|발라오|토바코|헤이즐넛|에스프레소|코냑/i, '브라운'], [/베이지|beige|마키아토|macchiato|아이보리|실크/i, '베이지'], [/레드|red/i, '레드'], [/그레이|gr[ae]y|실버/i, '그레이'], [/화이트|white/i, '화이트'], [/그린|green/i, '그린'], [/블루|blue/i, '블루']];
  S.seatTone = function (s) { var t = S.cleanInt(s), best = '', at = Infinity; SEAT_TONE.forEach(function (p) { var m = t.search(p[0]); if (m >= 0 && m < at) { at = m; best = p[1]; } }); return best || t; };
  S.intSort = function (list, key) { var k = key || function (x) { return x; }; return list.map(function (x, i) { return [x, i]; }).sort(function (a, b) { var A = k(a[0]), B = k(b[0]); return (S.intRank(A) - S.intRank(B)) || ((/\//.test(A) ? 1 : 0) - (/\//.test(B) ? 1 : 0)) || (a[1] - b[1]); }).map(function (p) { return p[0]; }); };

  // 재고: 줄 목록 → 모델별 묶음 (★대수·합계는 쓰지 않는다)
  S.stockModels = function (d, fam, text) {
    var models = {}, q = S.norm(text);
    (d.목록 || []).forEach(function (r) {
      if (fam && r.계열 !== fam) return;
      if (q && S.norm([r.계열, r.차종, r.외장, r.내장, r.연식].join(' ')).indexOf(q) < 0) return;
      var m = models[r.차종] = models[r.차종] || { 계열: r.계열, 차종: r.차종, years: {}, pdd: {}, imm: false, rows: [] };
      m.rows.push(r); if (r.연식) m.years[r.연식] = 1;
      m.imm = true;   // 10/29 차장님: 재고 목록에 있으면 '재고 있음' 하나(출고 달 판단 없음)
    });
    return Object.keys(models).sort().map(function (k) { return models[k]; });
  };
  // 출고예정: {"YYYY-MM": 대수} 또는 ["YYYY-MM", …] 둘 다 받음 · (10/29 차장님) 화면에는 출고 달을 안 씀 — 재고 있음 하나
  S.pddMonths = function (r) { var p = r.출고예정; if (!p) return []; return Array.isArray(p) ? p.slice() : Object.keys(p); };
  S.etaLater = function (r) { var ref = S.ym(); return S.pddMonths(r).filter(function (k) { return String(k) > ref; }).sort(); };
  S.fams = function (d) { var f = {}; (d && d.목록 || []).forEach(function (r) { f[r.계열] = (f[r.계열] || 0) + 1; }); return f; };
  S.pddBadges = function (m) {
    var now = new Date(), ref = now.getFullYear() * 100 + (now.getMonth() + 1), box = el('span', 'meta'), ys = Object.keys(m.years).sort();
    if (ys.length > 1) ys.forEach(function (y) { box.appendChild(el('span', 'badge', y + '년식')); });   /* A안 시안 12/6: MY26 → 2026년식 */
    var nc = {}; (m.rows || []).forEach(function (r) { nc[r.외장] = 1; }); if (!NOCOLOR && Object.keys(nc).length) box.appendChild(el('span', 'badge b-col', '색 ' + Object.keys(nc).length));   // 11/12 시인성 7: 60여 줄 모두 같은 '재고 있음' → 외장색 수(이 페이지는 다 재고 있는 차)
    return box;
  };
  function extGroups(rows) {
    if (NOCOLOR) return document.createDocumentFragment();
    var ext = {}, order = ['화이트', '실버', '그레이', '블랙', '블루', '브라운', '그린', '레드'];
    rows.forEach(function (r) { (ext[r.외장] = ext[r.외장] || []); var i = S.cleanInt(r.내장); if (i && ext[r.외장].indexOf(i) < 0) ext[r.외장].push(i); });
    function rank(s) { for (var i = 0; i < order.length; i++) if (s.indexOf(order[i]) >= 0) return i; return 9; }
    var box = document.createDocumentFragment();
    Object.keys(ext).sort(function (a, b) { return rank(a) - rank(b); }).forEach(function (e) {
      var g = el('div', 'ext'), h = el('div', 'ext-h'); h.appendChild(S.swatch(e)); h.appendChild(el('span', '', e)); g.appendChild(h);
      var ints = el('div', 'ints'); S.intSort(ext[e]).forEach(function (i) { var t = el('span', 'int'); t.appendChild(S.swatch(i, true)); t.appendChild(el('span', '', '내장 ' + i)); ints.appendChild(t); });
      g.appendChild(ints); box.appendChild(g);
    });
    return box;
  }
  S.modelCard = function (m, open) {
    var box = el('div', 'model' + (open ? ' open' : '')), btn = el('button'); btn.type = 'button'; btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.appendChild(S.nameEl('span', 'mname', m.차종));   /* J1206-15: 코드·기호 작은 회색 */ var meta = S.pddBadges(m); meta.appendChild(el('span', 'arrow')); btn.appendChild(meta);
    var body = el('div', 'combos'), ys = Object.keys(m.years).sort();
    if (ys.length > 1) ys.forEach(function (y) { var g = el('div', 'ygrp'), h = el('h4', '', y + '년식');   /* A안 시안 12/6: MY26 → 2026년식만 */ g.appendChild(h); g.appendChild(extGroups(m.rows.filter(function (r) { return r.연식 === y; }))); body.appendChild(g); });
    else body.appendChild(extGroups(m.rows));
    btn.addEventListener('click', function () { var o = box.classList.toggle('open'); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    box.appendChild(btn); box.appendChild(body); return box;
  };
  S.stale = function (asof) {
    var t = new Date(String(asof || '').replace(' ', 'T') + ':00').getTime(); if (!t) return '';
    var days = (Date.now() - t) / 86400000, wd = new Date().getDay(), lim = (wd === 0 || wd === 6 || wd === 1) ? 3.5 : 1.5;
    return days > lim ? '※ ' + asof + ' 기준입니다. 최신 재고는 상담으로 확인해 드립니다.' : '';
  };

  // 이달 조건(promo.json): {월:"2026-10", 기준:"…", 목록:[{계열, 모델(비우면 계열 전체), 연식, 할인율, 조건}]} — 월이 이번 달이 아니면 '확인 필요'
  // 이달 조건이 '지금' 유효한가 — 브라우저 시계 기준: 월이 이번 달이어야 하고, (있으면) 유효기간(YYYY-MM-DD)도 안 지났어야 함 → 아니면 할인·최종가를 숨기고 '확인 중'(틀린 가격이 손님에게 가지 않게)
  S.promoOK = function (p) { if (!(p && p.월 === S.ym() && p.목록 && p.목록.length)) return false; if (p.유효기간) { var d = new Date(); var today = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); if (today > p.유효기간) return false; } return true; };
  S.promoFor = function (p, row) {   // row = prices 줄 → 맞는 할인 줄(모델 이름 우선 · 없으면 계열 전체)
    if (!S.promoOK(p)) return null; var best = null;
    p.목록.forEach(function (x) { if (x.계열 !== row.계열) return; if (x.연식 && x.연식 !== row.연식) return; if (x.모델) { if (S.norm(x.모델) === S.norm(row.모델) || (x.가격표이름 && S.norm(x.가격표이름) === S.norm(row.모델))) best = x; /* 10/31: 조건표 이름 ≠ 가격표 이름이면 홈페이지_조건.py 가 붙인 '가격표이름'으로 맞춤 */ } else if (!best) best = x; });
    return best;
  };
  // ★할인 후 가격 수식 한 곳(10/31 · 가격계산 할인후() 와 같음): 정가 × (100 − Σ%) ÷ 100 → 원 단위 반올림 · 화면은 S.man 이 만 원 아래 버림 · 전산 견적값은 안 씀
  S.after = function (p) { var s = 0; for (var i = 1; i < arguments.length; i++) s += Number(arguments[i]) || 0; return Math.round(p * (100 - s) / 100); };
  // ★12/26 J1226-08 정액 할인: 조건표 현금 칸이 % 가 아니라 '100만원' 인 차(27년식 전기 CLA·GLB) = 조건 줄에 '정액만원'(조건표 글자) · '할인율' 은 0 그대로 · 실제로 내려가는 금액 = 그 줄 '할인액'(부가세까지 가격계산.py 한 곳이 셈)
  //   → '할인 있나'·'얼마 할인'·할인 후 값은 할인율로만 보지 않고 아래 넷만 씀(글도 할인액에서 · 금액을 여기서 다시 셈하지 않음) · AI층_만들기.py flat·cut_txt 와 같게
  S.flat = function (x) { return x && x.정액만원 ? Math.max(0, (Number(x.할인액) || 0) - (x.할인율 ? x.정가 - S.after(x.정가, x.할인율) : 0)) : 0; };   // 정액 할인(원)
  S.cut = function (x) { return !!(x && (x.할인율 || S.flat(x))); };   // 이달 기본(현금) 할인이 있나
  S.cutTxt = function (x, m) { var r = Number(x.할인율) || 0, f = S.flat(x) / 10000; if (m) r = Math.round((r + Number(m)) * 10) / 10; return (f ? f.toLocaleString('ko-KR') + '만원' : '') + (f && r ? ' + ' : '') + (r || !f ? r + '%' : ''); };   // '11%' · '110만원' · m(금융할인율)을 주면 '12%' · '110만원 + 2%'
  S.net = function (p, x, m) { return S.after(p, x && x.할인율, m) - S.flat(x); };   // 할인 후(원) = 현금가 · m 을 주면 할부가
  // 12/8 J1208-11: 엔진 표시 = 첫 2~3자리 숫자 + 바로 뒤 한 글자(d·e·s) — 'GLS 450 d 4MATIC' = 450d · 'GLS 450 4MATIC' = 450 · 같은 정가 짝 맞추기에서 다른 엔진끼리 안 붙게(AI층_만들기.py·가격계산.py 와 같은 규칙)
  S.engOf = function (s) { var m = String(s || '').match(/(\d{2,3})(?:\s*([a-zA-Z])(?![a-zA-Z]))?/); return m ? m[1] + (m[2] || '').toLowerCase() : ''; };
  S.priceRow = function (r, promo, given) {   // 정가 줄 + (있으면) 이달 조건 → .row · given = 이미 고른 조건 줄(A안 시안 12/6 J1206-13: 차 값 쪽이 cars.json 트림 조건을 넘김 · 없으면 옛길 promoFor)
    if (r.가격상담) { var rw = el('div', 'row'), nn = el('div', 'n'); nn.appendChild(el('b', '', '가격 상담')); rw.appendChild(S.nameEl('div', 'c', r.모델)); rw.appendChild(nn); return rw; }   // 12/2 J1202-08: site_config '가격숨김' 줄(홈페이지_구성.py 가 prices.json 에 표시) = 금액 없이 '가격 상담'
    var row = el('div', 'row'), c = S.nameEl('div', 'c', r.모델), n = el('div', 'n', S.man(r.가격)), x = given !== undefined ? given : S.promoFor(promo, r);
    n.textContent = ''; n.appendChild(el('i', 'plab', S.cut(x) ? '현금가' : '정가')); n.appendChild(el('b', '', S.man(r.가격)));   // 11/12 시인성 2: 값마다 이름표(현금가 = 정가 × (1−이달 기본 할인율) · 정가 = 권장 소비자가격)
    if (S.cut(x)) { var bd = el('span', 's'), fin = Number(x.금융할인율) || 0; bd.appendChild(el('em', 'rate', '현금으로 사면 ' + S.cutTxt(x))); if (fin) bd.appendChild(el('em', 'rate fin', '벤츠파이낸셜 할부면 ' + S.cutTxt(x, fin))); /* A안 시안 12/6: 할인 한 줄 쉬운 말 · 숫자 = promo.json 할인율·금융할인율 그대로(새 숫자 X) */ if (x.조건) bd.appendChild(document.createTextNode(' · ' + x.조건)); c.appendChild(bd); n.lastChild.textContent = S.man(S.net(r.가격, x)); /* 10/31 차장님 "공식 가격표가 맞아": 가격표 정가 × (1−%) 수식만(전산값 안 씀) · 원 단위 반올림 뒤 만원 절삭 = 가격계산.py */ }
    row.appendChild(c); row.appendChild(n); return row;
  };

  // 블로그 글
  S.allPosts = function (d) { var out = [], seen = {}; (d.차종 || []).forEach(function (c) { (c.글 || []).forEach(function (p) { if (!seen[p.주소]) { seen[p.주소] = 1; out.push(p); } }); }); (d.소식 || []).forEach(function (p) { if (!seen[p.주소]) { seen[p.주소] = 1; out.push(p); } }); return out.sort(function (a, b) { return a.날짜 < b.날짜 ? 1 : -1; }); };
  // J1208-05 7번: 출고 안내 글(임시번호판·검수·출고 · 값 글 '번호판까지 얼마'는 아님) = 출고 길잡이(delivery.html)로 · '신차' 소식에서는 뺌
  S.isDelivery = function (p) { var t = String(p && p.제목 || ''); return /임시번호판|검수|출고/.test(t) && !/가격|얼마/.test(t); };
  S.news = function (d, n) { var list = d.소식 && d.소식.length ? d.소식 : S.allPosts(d).filter(function (p) { return /신차|사전계약|사전예약|출시|런칭|신형|페이스리프트/.test(p.제목); }); return list.filter(function (p) { return !S.isDelivery(p); }).slice(0, n || 6); };
  S.dayKo = function (s) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '')); return m ? parseInt(m[2], 10) + '월 ' + parseInt(m[3], 10) + '일' : String(s || ''); };
  S.monthly = function (d) { return S.allPosts(d).filter(function (p) { return /이달|이번 달|월 구매|구매 가이드|구매 전략/.test(p.제목); }); };
  S.postCard = function (p, kind) { var a = S.a(p.주소, 'post', null, kind || 'post'); a.appendChild(el('b', '', p.제목)); a.appendChild(el('span', '', S.dayKo(p.날짜))); return a; };   // J1208-05: 날짜 '2026-12-03' → '12월 3일'
  S.famPosts = function (d, fam) { var k = S.famKey(fam); return (d.차종 || []).filter(function (c) { var n = S.famKey(c.이름); return n === k || n.indexOf(k) === 0; }); };

  // 공통 틀: 위 머리 + 메뉴 + 아래 탭 + '다음에 볼 것' + 바닥
  // J1208-05 5번: 위 머리(사진·이름 + 메뉴 4칸)를 따로 만드는 함수 — 차 고르기 쪽(S.chrome)과 홈 '자세히' 화면(index.html)이 같이 씀
  //   '뺄까' 표시(J1208-05 · 본부 확인용 시안 표시 · 손님 화면 아님): 주소가 benzyoo.kr 이 아닐 때(시안·내 PC)만 '모든 차종' 메뉴에 붙음 → 올린 사이트엔 절대 안 보임 · 지우기 = 아래 DRAFT 줄
  S.topBar = function (current, cls) {
    var top = el('div', cls || 'top'), bar = el('div', 'bar'), nm = S.a('index.html', 'nm', null), ph = el('img'); ph.src = 'img/me.webp'; ph.alt = ''; ph.width = 32; ph.height = 32; ph.onerror = function () { this.remove(); }; nm.appendChild(ph); nm.appendChild(el('b', '', S.name)); nm.appendChild(el('span', '', S.org)); bar.appendChild(nm);
    if (S.bottomTabs) bar.appendChild(S.a(S.kakao, 'k', '카톡 상담하기', 'kakao'));   /* J1206-15 7번: 단추 글 = 동사 */ top.appendChild(bar);
    // J1214-03: '뺄까' 시안 표시 뺌(본부 결정 끝 = 모든 차종 칸 뺌)
    var menu = el('nav', 'menu'); menu.setAttribute('aria-label', '메뉴'); S.menu.forEach(function (p) { var a = S.a(p[0], '', p[1]); if (p[0] === current) a.setAttribute('aria-current', 'page'); menu.appendChild(a); }); top.appendChild(menu);
    return top;
  };
  S.chrome = function (current) {
    var app = document.querySelector('.app') || document.body;
    // J1206-17 디자인: 위 = 길 찾기만(사진·이름 + 메뉴) · 카톡 단추는 아래 고정 상담 줄로 옮김(같은 주소·같은 글) · 옛 아래 탭은 S.bottomTabs=true 면 되살아남
    var top = S.topBar(current), menu = top.querySelector('.menu');
    app.insertBefore(top, app.firstChild);
    var cur = menu.querySelector('[aria-current]'); if (cur) menu.scrollLeft = Math.max(0, cur.offsetLeft - 60);
    var bottom = $('bottom') || app.appendChild(el('div'));
    if (S.nextMenu) { var nx = el('div', 'wrap next'); nx.appendChild(el('p', '', '다른 메뉴'));   /* J1206-15 1번 · J1206-19: 위 메뉴·아래 고정 상담과 겹쳐 뺌(S.nextMenu=true 면 되살아남) */ var nd = el('div'); S.menu.forEach(function (p) { if (p[0] !== current) nd.appendChild(S.a(p[0], '', p[1])); }); nx.appendChild(nd); bottom.appendChild(nx); }
    var ft = el('footer', 'wrap');   // J1206-15 8번: 한 줄에 정보 하나 · J1206-19: 손님이 안 쓰는 안쪽 말(기준 시각에 확인한 값 등) 뺌 · 법적 한 줄(정가 뜻 · 공식 사이트 아님)만 작게 + 쪽이 주는 기준 날짜 한 줄(S.setAsof)
    [S.name + ' · ' + S.org, '개인 영업 상담 페이지입니다. 회사 공식 사이트가 아닙니다.', '정가는 권장 소비자가격(부가세 포함 · 개별소비세 5%)입니다.'].forEach(function (t) { ft.appendChild(el('span', 'fl', t)); });
    var fa = el('span', 'fl fasof'); fa.id = 'ftAsof'; fa.hidden = true; ft.appendChild(fa);
    bottom.appendChild(ft);
    if (!S.bottomTabs) {   // J1206-17: 아래 고정 상담 줄 하나(Tesla 꼴) = 카톡 상담하기(검정) + 전화 — 위 메뉴와 겹치는 아래 탭 대신
      var cta = el('div', 'cta'), cin = el('div'); cta.setAttribute('aria-label', '상담');
      cin.appendChild(S.kakaoCopy(S.a(S.kakao, 'btn p', '카톡 상담', 'kakao'), function () { return S.ctaText(); })); cin.appendChild(S.a('tel:' + S.tel, 'btn', '전화하기', 'tel'));   // J1208-05 3번: 차를 보고 있으면 그 차 첫 글 복사
      cta.appendChild(cin); document.body.appendChild(cta); document.body.classList.add('has-cta'); return;
    }
    var tabs = el('nav', 'tabs'), tin = el('div'); tabs.setAttribute('aria-label', '아래 탭');
    S.tabs.forEach(function (t) {
      var a = S.a(t[0], '', null); if (t[0] === current) a.setAttribute('aria-current', 'page');
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '0 0 24 24'); var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', t[2]); svg.appendChild(p);
      a.appendChild(svg); a.appendChild(el('span', '', t[1])); tin.appendChild(a);
    });
    tabs.appendChild(tin); document.body.appendChild(tabs);
  };
})();

/* ══ J1206-18 차 고르기 하나(차장님 12/6 "차선택하는게 불편하지 않아? · 하나하나 신경을 쓰라고") — 차 값(price)·재고(stock)·차종 가이드(guide) 세 쪽이 같이 씀 ══
   쓰는 법: SITE.pick({ mode: 'price'|'stock'|'guide', page: 'price.html', box: 'pk', title: 'pkH', asof: 'priceAsof', search: 'q'(재고만), ask: 'askBtn'(있으면 문자 글 따라감), ready: function (D) {…기준 글…}, fail: function () {…} })
   1단계 = 사진 고르기판: 갈래(세단·SUV·전기차·쿠페·AMG = S.GROUPS 홈 표) 단추 한 줄(화면 폭 안 · 누르면 그 갈래로 내려감) + 차종 카드(폰 2열 · PC 4열) = 공식 사진 · 이름 · 가장 낮은 값 한 줄('6,665만원부터' · 가격숨김만 = '가격 상담' · 가이드에서 재고 없음 = '주문 상담')
   2단계 = 그 차 한 쪽(?car=<차종>): 큰 사진 · 이름 · '다른 차량 선택'(1단계 판이 아래서 올라옴) · 연식 · 트림 카드(값 · 할인 % 두 칸 · 있는 색 동그라미 · 이 차 상담하기 · 자세히 = 홈 차 한 대 화면)
   숫자: 줄 = 옛 price.html build()(재고 있는 트림·연식만 · 가격숨김 = '가격 상담') · 조건 = promoOf(= 홈 index.html promoOf) · 금액 = S.priceRow 와 같은 수식(현금가 = S.after(정가, 할인율) · 할부 % = 할인율 + 금융할인율) · 새 숫자 없음
   ★재고 대수·색 개수 같은 숫자는 어디에도 안 씀(차장님 12/6 "댓수는 적지 말구") · 사진 = 홈 famPhoto 순서(official.json 공식 사진 → 트림 추천 사진 t.사진 → 회색 실루엣) · 사진 못 불러오면 실루엣으로 바꿈 */
(function () {
  var S = window.SITE; if (!S) return; var $ = S.$, el = S.el;
  var RM = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  // 차종 순서(차장님 10/26) = index.html ORDER 그대로
  var ORDER = ['A클래스', 'CLA', 'C클래스', 'CLE', 'E클래스', 'S클래스', '마이바흐', 'V클래스', 'GLA', 'GLB', 'GLC', 'GLE', 'GLS', 'G클래스', 'EQA', 'EQB', 'EQE', 'EQS', 'CLA 일렉트릭', 'GLC 일렉트릭', 'AMG GT', 'SL'];
  function ord(f) { var i = ORDER.indexOf(f); if (i < 0) i = ORDER.findIndex(function (o) { return S.famKey(f).indexOf(S.famKey(o)) === 0; }); return i < 0 ? 99 : i; }
  function grp(f) { return S.kind(f) || '기타'; }
  // 12/13 본부(차장님 '세단, suv, amg, 마이바흐 이렇게 구성해' + '전기차도 추가') = 고르기판 갈래 5개 · 트림 이름으로 나눔(마이바흐 > AMG > 전기차 > SUV > 세단)
  //   AMG = 'Mercedes-AMG' 차만('AMG Line' 아님) · 전기차 = EQ 차종·electric·with EQ Technology('EQ Hybrid' 플러그인은 아님) · SUV = G·GL 차종·이름에 SUV · V클래스 = SUV · 나머지 = 세단
  var PK_G = ['세단', 'SUV', '전기차', 'AMG', '마이바흐'];
  function subOf(fam, model) {
    var m = String(model || '');
    if (/Maybach|마이바흐/i.test(m) || fam === '마이바흐') return '마이바흐';
    if (/Mercedes-AMG|M-AMG|^AMG /.test(m) || fam === 'AMG GT') return 'AMG';
    if (/^EQ/.test(fam) || /electric|with EQ Technology|일렉트릭/i.test(m) || /일렉트릭/.test(fam)) return '전기차';
    if (/^G클래스$|^GL|^V클래스$/.test(fam) || /\bSUV\b/.test(m)) return 'SUV';
    return '세단';
  }
  function subName(fam, sub) {   // 12/13 차장님 '영어만써 깔끔하게' = E · AMG E · Maybach S · CLA Electric
    var o = S.offName(fam).replace(/^AMG /, '');
    if (sub === '마이바흐') return 'Maybach ' + o;
    if (sub === 'AMG') return 'AMG ' + o;
    if (sub === '전기차') return /^EQ|Electric$/.test(S.offName(fam)) ? S.offName(fam) : o + ' Electric';
    return S.offName(fam);
  }
  // ↓ index.html 과 같은 함수(nm · priceOf · years · promoOf · 무이자) — 고치면 홈도 같이
  function nm(s) { return String(s || '').toLowerCase().replace(/[éèê]/g, 'e').replace(/mercedes-amg|m-amg/g, 'amg').replace(/mercedes-maybach/g, 'maybach').replace(/manufkatur/g, 'manufaktur').replace(/rof ed\.?/g, 'rof edition').replace(/[^a-z0-9+가-힣]/g, ''); }
  function priceOf(t, y) { var p = (t.가격 || []).filter(function (x) { return x.연식 === y; })[0]; return p ? p.원 : null; }
  function years(t) { var ys = (t.가격 || []).map(function (p) { return p.연식; }); var cur = ys.filter(function (y) { return y >= 'MY26'; }); return (cur.length ? cur : ys).sort().reverse(); }
  function rowsOf(t, y) { return (t.재고 || []).filter(function (r) { return !y || !r.연식 || r.연식 === '20' + y.slice(2); }); }
  function hasStock(t) { return (t.재고 || []).length > 0; }
  function stockYear(t) { var ys = years(t); for (var i = 0; i < ys.length; i++) if (rowsOf(t, ys[i]).length) return ys[i]; return ys[0]; }
  function promoOf(D, fam, t, y) {
    if (t.조건 && D.cars.기준 && D.cars.기준.조건월 === S.ym() && S.promoOK(D.promo)) { var c = t.조건.filter(function (x) { return x.연식 === y; })[0]; if (c) return c; }
    if (!S.promoOK(D.promo)) return null; var k = nm(t.모델), pr = priceOf(t, y);
    return D.promo.목록.filter(function (x) { return x.계열 === fam.이름 && x.연식 === y && nm(x.모델) === k; })[0]
      || D.promo.목록.filter(function (x) { return x.계열 === fam.이름 && x.연식 === y && pr && x.정가 === pr && nm(x.모델).indexOf(k.slice(0, 6)) === 0 && S.engOf(x.모델) === S.engOf(t.모델); })[0] || null;   // 12/8 J1208-11 엔진 표시 같을 때만
  }
  function muiOn(D) { var v = D.cars && D.cars.기준 && D.cars.기준.무이자유효; if (!v) return false; var d = new Date(); return (d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2)) <= v; }
  function muiOf(D, t, y) { if (!t || !t.무이자 || !muiOn(D)) return null; return t.무이자.filter(function (x) { return x.연식 === y; })[0] || null; }
  function muiTxt(m) { return '무이자 ' + (m.선수 ? m.개월.map(function (k) { return k + '개월 · 선수금 ' + m.선수[k] + '%'; }).join(' / ') : m.개월.join('·') + '개월'); }
  // J1206-19: 할부 값 = 홈 '차 한 대' 화면과 같은 값 → index.html calc() 글자 그대로(새 수식 없음 · 홈 calc 를 고치면 여기도)
  function calc(t, y, pm) {
    var pr = priceOf(t, y) || (pm && pm.정가) || null; if (!pr) return null; var r = pm ? (pm.할인율 || 0) : 0, m = pm ? (pm.금융할인율 || 0) : 0, o = { 정가: pr, 할인율: r, 정액만원: (pm && pm.정액만원) || 0, 최종가: S.net(pr, pm), 금융할인율: m, 금융최종가: m ? S.net(pr, pm, m) : null }; o.할인액 = pr - o.최종가;
    if (pm && pm.최대할인율 && (!pm.정가 || pm.정가 === pr) && pm.최대할인율 > r) { o.금융할인율 = Math.round((pm.최대할인율 - r) * 10) / 10; o.금융최종가 = S.net(pr, pm, o.금융할인율); }
    return o; }
  // J1206-19 ④: 모델군 이름 = index.html family() 글자 그대로(이름 지어내지 않음) — 고르기판 카드에서 재고 트림이 한 모델군뿐이면 카드 이름을 그 모델군으로
  function family(model) { return String(model).replace(/Mercedes-AMG|M-AMG/g, 'AMG').replace(/with EQ Hybrid Technology|EQ Hybrid Technology/g, '').replace(/Mercedes-Maybach/g, '마이바흐').replace(/\(.*?\)/g, '').replace(/\b(4MATIC\+?|AMG Line\+?|AVANTGARDE|EXCLUSIVE|Progressive|Essential|Advanced|Premium|Long|Special Edition|Limited Edition|Launch Edition|Final Edition|Edition 1|Edition ONE|Hatch|Sedan|MANUFAKTUR|Performance|Limited|with EQ Technology|HYBRID)\b/g, '').replace(/ \+/g, '').replace(/\s+/g, ' ').trim(); }
  // 줄 만들기 = 옛 price.html build() 그대로(재고 있는 트림 × 재고 연식 · 가격표에 그 연식이 있어야 · 가격숨김 = '가격 상담') + 줄마다 트림·재고 줄을 붙임
  function build(D, mode) {   // J1218-07: mode 'stock'(재고 메뉴) = 재고 있는 줄만 · 그 밖 = 재고 없는 가장 새 연식 트림도 '입고 일정 문의' 줄로
    var out = [];
    D.cars.차종.forEach(function (f) { (f.트림 || []).forEach(function (t) {
      var ys = {}; (t.재고 || []).forEach(function (r) { if (r.연식) ys[String(r.연식)] = 1; });
      Object.keys(ys).forEach(function (y) {
        var my = 'MY' + y.slice(2), has = (t.가격 || []).some(function (x) { return x.연식 === my; }); if (!has) return;
        var pr = priceOf(t, my), hide = pr == null || (t.가격숨김 || []).indexOf(my) >= 0;
        var sale = (t.판매문의 || []).indexOf(my) >= 0; if (sale && mode === 'stock') return;   // J1218-07 판매 일정 문의(site_config 판매일정문의) = 재고 메뉴에서 뺌 · 차량 선택에선 색 칸 없이 '판매 일정 문의'
        out.push({ 계열: f.이름, 모델: t.모델, 연식: my, 가격: pr, 가격상담: hide, pm: hide ? null : promoOf(D, f, t, my), t: t, rs: sale ? [] : rowsOf(t, my), 문의: sale ? '판매 일정 문의' : '' });
      });
      // J1218-07(차장님 12/18 '차량은 전체차량 현재 판매하는 기준으로 가되 누르면 재고없음 문의' · '재고가 없는것도 현재 할인가로'): cars.json 트림 '문의':[연식] = 그 계열 가격표의 가장 새 연식 줄인데 그 연식 재고가 없는 트림(홈페이지_구성.py · site_config 전체차량)
      //   값 = 재고 줄과 같은 길(정가 = 가격표 · 조건 = promoOf) · 새 값 없음 · 그 연식 재고가 있으면(자료가 어긋나도) 문의 줄을 안 만듦
      if (mode !== 'stock') (t.문의 || []).forEach(function (my) {
        if (ys['20' + my.slice(2)] || !(t.가격 || []).some(function (x) { return x.연식 === my; })) return;
        var pr = priceOf(t, my), hide = pr == null || (t.가격숨김 || []).indexOf(my) >= 0;
        out.push({ 계열: f.이름, 모델: t.모델, 연식: my, 가격: pr, 가격상담: hide, pm: hide ? null : promoOf(D, f, t, my), t: t, rs: [], 문의: '입고 일정 문의' });
      });
    }); });
    // 재고 자료(stock.json)에는 있는데 cars.json 트림에 없는 차(12/6 = AMG GT 63 S E PERFORMANCE) — 옛 재고 쪽에 보이던 차라 그대로 보이게 · 값은 '가격 상담'(새 값 안 씀) · 12/16 J1216-05: 이름 비교 = nm()(띄어쓰기·대소문자 차이로 같은 차가 두 줄 나오던 것)
    if (D.stock && D.stock.목록) {
      var known = {}, ex = {}; D.cars.차종.forEach(function (f) { (f.트림 || []).forEach(function (t) { known[nm(t.모델)] = 1; }); });
      D.stock.목록.forEach(function (r) { if (known[nm(r.차종)] || !r.계열 || !/^20\d\d$/.test(String(r.연식))) return; var k = r.계열 + '|' + nm(r.차종) + '|' + r.연식; (ex[k] = ex[k] || { 계열: r.계열, 모델: r.차종, 연식: 'MY' + String(r.연식).slice(2), 가격: null, 가격상담: true, pm: null, t: null, rs: [] }).rs.push(r); });
      Object.keys(ex).forEach(function (k) { out.push(ex[k]); });
    }
    return out;
  }
  function cash(r) { return r.가격상담 ? null : S.net(r.가격, r.pm); }   // = S.priceRow 큰 숫자(현금가 · 할인 없으면 정가)
  function yLab(y) { return /^MY\d\d$/.test(y) ? '20' + y.slice(2) + '년식' : ''; }

  // 사진: 홈 famPhoto 와 같은 순서 · 색은 그 트림 재고에 있는 색의 공식 사진을 먼저(손님이 살 수 있는 색)
  function ck(x) { return String(x || '').replace(/\s+/g, '').replace(/메탈릭$/, ''); }
  function offPick(OFF, t) { var o = OFF && t && OFF[t.모델]; if (!o || !o.외장 || !o.외장.length) return null; var sc = (t.재고 || []).map(function (r) { return ck(S.ko(r.외장)); }); return o.외장.filter(function (c) { return sc.indexOf(ck(c.색)) >= 0; })[0] || o.외장[0]; }
  function famPhoto(OFF, f, big) {
    if (!f) return ''; var tr = f.트림 || [], ts = tr.filter(hasStock).sort(function (a, b) { return (priceOf(a, stockYear(a)) || 0) - (priceOf(b, stockYear(b)) || 0); }).concat(tr), i, p;
    for (i = 0; i < ts.length; i++) { p = offPick(OFF, ts[i]); if (p) return big ? (p.그림 && p.그림[1]) || p.카드 : p.카드 || (p.그림 && p.그림[1]); }
    for (i = 0; i < ts.length; i++) if (ts[i].사진) return ts[i].사진;
    return '';
  }
  var SIL = '<svg viewBox="0 0 240 96" aria-hidden="true"><path d="M14 66c0-7 5-11 11-12l27-4 29-19c7-4 14-6 22-6h44c9 0 16 3 22 8l19 16 31 4c8 1 13 6 13 13v6c0 3-2 5-5 5h-14a21 21 0 0 0-41 0H79a21 21 0 0 0-41 0H19c-3 0-5-2-5-5z"/><circle cx="58" cy="76" r="14"/><circle cx="183" cy="76" r="14"/></svg>';
  function sil() { var s = el('span', 'pk-sil'); s.innerHTML = SIL; return s; }
  function pic(src, eager, alt) {
    if (!src) return sil(); var im = el('img'); im.alt = alt || ''; im.decoding = 'async'; if (!eager) im.loading = 'lazy';
    im.onerror = function () { if (im.parentNode) im.parentNode.replaceChild(sil(), im); }; im.src = src; return im;
  }
  function btn(cls, txt) { var b = el('button', cls, txt); b.type = 'button'; return b; }

  // 아래서 올라오는 판(다른 차 고르기 · 이 차 상담하기 공용) — 바깥 누름·닫기·Esc 로 닫힘 · 열린 동안 뒤 화면 안 밀림
  var SH = null, lastFocus = null;
  function sheetEl() {
    if (SH) return SH;
    var bg = el('div', 'pk-bg'), sh = el('div', 'pk-sh'), hd = el('div', 'pk-shh'), tt = el('h2', 'pk-sht'), x = btn('pk-x'), bd = el('div', 'pk-shb');
    tt.id = 'pkSheetT'; x.setAttribute('aria-label', '닫기'); sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-labelledby', 'pkSheetT'); sh.setAttribute('aria-hidden', 'true');
    hd.appendChild(tt); hd.appendChild(x); sh.appendChild(hd); sh.appendChild(bd); document.body.appendChild(bg); document.body.appendChild(sh);
    bg.addEventListener('click', closeSheet); x.addEventListener('click', closeSheet);
    document.addEventListener('keydown', function (e) { if (!document.documentElement.classList.contains('pk-open') || (ZM && !ZM.z.hidden)) return; if (e.key === 'Escape') closeSheet(); else if (e.key === 'Tab') trap(sh, e); });   // J1208-05 2번: Tab 은 판 안에서만 돎
    bd.addEventListener('scroll', function () { if (SH.spy) SH.spy(); }, { passive: true });
    SH = { bg: bg, sh: sh, tt: tt, bd: bd, x: x, spy: null }; return SH;
  }
  function openSheet(title, body, wide, spy) {
    var s = sheetEl(); lastFocus = document.activeElement; s.tt.textContent = ''; if (typeof title === 'string') s.tt.textContent = title; else s.tt.appendChild(title);
    s.bd.textContent = ''; s.bd.appendChild(body); s.sh.classList.toggle('wide', !!wide); s.spy = spy || null; s.bd.scrollTop = 0; s.sh.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('pk-open'); setTimeout(function () { try { s.x.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }
  function closeSheet() {
    if (!SH || !document.documentElement.classList.contains('pk-open')) return; document.documentElement.classList.remove('pk-open'); SH.sh.setAttribute('aria-hidden', 'true'); SH.spy = null;
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }
  S.pickClose = closeSheet;
  function trap(box, e) {   // Tab 초점이 box 밖으로 안 나가게(처음 ↔ 끝 돌기)
    var f = [].filter.call(box.querySelectorAll('a[href],button:not([disabled]),input,summary,[tabindex]:not([tabindex="-1"])'), function (x) { return x.offsetWidth || x.offsetHeight; }); if (!f.length) return;
    var a = f[0], z = f[f.length - 1]; if (e.shiftKey && (document.activeElement === a || !box.contains(document.activeElement))) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && (document.activeElement === z || !box.contains(document.activeElement))) { e.preventDefault(); a.focus(); }
  }
  // ── J1208-05 2번(차장님 12/8 '옵션표 폰에서 손가락으로 확대·이동'): 옵션표 크게 보기 = 화면 가득 판 · 두 손가락 벌리기/모으기 · 두 번 누르기 · −/+ 단추 · 손가락으로 밀어 이동 · Esc·닫기 · 사이트 밖(그림 파일 새 창)으로 안 나감 ──
  var ZM = null;
  function zoomEl() {
    if (ZM) return ZM;
    var z = el('div', 'pk-zoom'), hd = el('div', 'pk-zh'), tt = el('b', 'pk-zt'), x = btn('pk-x pk-zx'), sc = el('div', 'pk-zs'), im = el('img'), ft = el('div', 'pk-zf'), mi = btn('pk-zb', '−'), fit = btn('pk-zb pk-zfit', '화면에 맞춤'), pl = btn('pk-zb', '+');
    z.setAttribute('role', 'dialog'); z.setAttribute('aria-modal', 'true'); z.setAttribute('aria-label', '옵션표 크게 보기'); z.hidden = true;
    x.setAttribute('aria-label', '닫기'); mi.setAttribute('aria-label', '작게 보기'); pl.setAttribute('aria-label', '크게 보기'); im.alt = ''; im.draggable = false;
    hd.appendChild(tt); hd.appendChild(x); sc.appendChild(im); ft.appendChild(mi); ft.appendChild(fit); ft.appendChild(pl);
    var hint = el('p', 'pk-zh2', '두 손가락으로 벌리면 커집니다'); hint.hidden = true;   // 본부 12/8: 처음 열 때 한 번만 작게 보이고 사라짐
    z.appendChild(hd); z.appendChild(sc); z.appendChild(hint); z.appendChild(ft); document.body.appendChild(z);
    ZM = { z: z, tt: tt, sc: sc, im: im, k: 1, from: null, hint: hint };
    function set(k, cx, cy) {   // cx·cy = 판 안 손가락 자리(그 자리를 기준으로 커짐)
      k = Math.max(1, Math.min(4, k)); var o = ZM.k; if (cx == null) { cx = sc.clientWidth / 2; cy = sc.clientHeight / 2; }
      var px = (sc.scrollLeft + cx) / o, py = (sc.scrollTop + cy) / o; ZM.k = k; im.style.width = (k * 100) + '%';
      sc.scrollLeft = px * k - cx; sc.scrollTop = py * k - cy; mi.disabled = k <= 1; pl.disabled = k >= 4; z.classList.toggle('in', k > 1.01);
    }
    ZM.set = set;
    mi.addEventListener('click', function () { set(ZM.k / 1.5); }); pl.addEventListener('click', function () { set(ZM.k * 1.5); }); fit.addEventListener('click', function () { set(1); sc.scrollTop = 0; });
    x.addEventListener('click', closeZoom);
    // 두 손가락 = 확대 · 한 손가락 = 판 스크롤(브라우저 기본) · 두 번 누르기 = 1 ↔ 2.5배
    var pinch = null, lastTap = 0;
    function mid(t, r) { return [(t[0].clientX + t[1].clientX) / 2 - r.left, (t[0].clientY + t[1].clientY) / 2 - r.top]; }
    function dist(t) { return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY); }
    sc.addEventListener('touchstart', function (e) { if (e.touches.length === 2) { pinch = { d: dist(e.touches), k: ZM.k }; e.preventDefault(); } }, { passive: false });
    sc.addEventListener('touchmove', function (e) { if (pinch && e.touches.length === 2) { e.preventDefault(); var r = sc.getBoundingClientRect(), m = mid(e.touches, r); set(pinch.k * dist(e.touches) / pinch.d, m[0], m[1]); } }, { passive: false });
    sc.addEventListener('touchend', function (e) {
      if (pinch) { if (e.touches.length < 2) pinch = null; lastTap = 0; return; }
      if (e.changedTouches.length !== 1 || e.touches.length) return; var now = Date.now(), t = e.changedTouches[0], r = sc.getBoundingClientRect();
      if (now - lastTap < 320) { e.preventDefault(); set(ZM.k > 1.5 ? 1 : 2.5, t.clientX - r.left, t.clientY - r.top); lastTap = 0; } else lastTap = now;
    });
    sc.addEventListener('dblclick', function (e) { var r = sc.getBoundingClientRect(); set(ZM.k > 1.5 ? 1 : 2.5, e.clientX - r.left, e.clientY - r.top); });
    sc.addEventListener('wheel', function (e) { if (!e.ctrlKey) return; e.preventDefault(); var r = sc.getBoundingClientRect(); set(ZM.k * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    document.addEventListener('keydown', function (e) {
      if (z.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeZoom(); }
      else if (e.key === 'Tab') trap(z, e);
      else if (e.key === '+' || e.key === '=') set(ZM.k * 1.5); else if (e.key === '-') set(ZM.k / 1.5);
    }, true);
    return ZM;
  }
  function openZoom(src, title, from, kind) {   // kind = '옵션표'(기본) · '카탈로그'(J1211 공식 카탈로그 쪽)
    kind = kind || '옵션표'; var Z = zoomEl(); Z.from = from || document.activeElement; Z.tt.textContent = title || kind; Z.im.alt = (title || '') + ' ' + kind; Z.z.setAttribute('aria-label', kind + ' 크게 보기'); Z.im.src = src; Z.z.hidden = false; document.documentElement.classList.add('pk-zopen');
    Z.set(1); Z.sc.scrollTop = 0; Z.sc.scrollLeft = 0; setTimeout(function () { try { Z.z.querySelector('.pk-zx').focus({ preventScroll: true }); } catch (e) {} }, 30);
    var seen = true; try { seen = localStorage.getItem('pkZHint') === '1'; localStorage.setItem('pkZHint', '1'); } catch (e) { seen = !!Z.hintDone; }
    Z.hintDone = true; Z.hint.hidden = seen; Z.hint.classList.remove('off');
    if (!seen) setTimeout(function () { Z.hint.classList.add('off'); setTimeout(function () { Z.hint.hidden = true; }, 600); }, 3000);
  }
  function closeZoom() { if (!ZM || ZM.z.hidden) return; ZM.z.hidden = true; document.documentElement.classList.remove('pk-zopen'); if (ZM.from && document.contains(ZM.from)) try { ZM.from.focus({ preventScroll: true }); } catch (e) {} }
  // ── 12/8 본부 덧붙임: 자세히 화면(index.html)에도 카드와 같은 '옵션표 보기' — 같은 approach.json · 같은 트림·같은 연식 쪽만 · 같은 크게 보기 ──
  var AP_P = null;
  S.apButton = function (name, y, yy) {   // → Promise(단추 또는 null) · J1211: 그 트림 차종의 공식 카탈로그가 있으면 '공식 카탈로그' 단추도 같이(둘이면 묶음 하나)
    if (!AP_P) AP_P = S.getJSON('approach.json').then(function (j) { return (j && j.모델) || {}; }).catch(function () { return {}; });
    return Promise.all([AP_P, catData()]).then(function (r) {
      var A = r[0], C = r[1];
      // J1211-05: 전체 이름(KR7·KR9 처럼 값이 다른 트림은 approach.json 이 전체 이름으로 둠) 먼저 · 없으면 (KRn) 뗀 이름
      var f = String(name || '').replace(/\s+/g, ' ').trim(), k = f.replace(/\s*\(KR\d+\)/g, '').replace(/\s+/g, ' ').trim(), l = (A[f] || A[k] || []).filter(function (x) { return x.연식 === y; });
      var b = null, tm = C && C.트림 && (C.트림[f] || C.트림[k]), cb = tm ? catButton(C, tm[0], tm[1], 'pk-ap pk-catd') : null;
      if (l.length) {
        var ttl = S.plainName(name) + (yy ? ' · ' + yy : ''); b = btn('pk-ap', '옵션표 보기'); b.setAttribute('aria-haspopup', 'dialog');
        b.addEventListener('click', function () {
          var v = el('div', 'pk-apv'); v.appendChild(el('p', 'pk-aph', '표를 누르면 전체 화면으로 크게 볼 수 있습니다.' + (l.some(function (x) { return x.가림; }) ? ' 옵션표의 이전 가격은 가렸습니다. 가격은 위에 적힌 금액을 봐 주세요.' : '') + (l.some(function (x) { return x.칸가림; }) ? ' 비어 있는 칸은 정확한 값을 확인하고 있습니다. 궁금하신 점은 상담으로 안내해 드립니다.' : '')));
          l.forEach(function (x, i) { var a = btn('pk-apa'); a.setAttribute('aria-label', ttl + ' 옵션표' + (l.length > 1 ? ' ' + (i + 1) + '쪽' : '') + ' 크게 보기'); var im = el('img'); im.src = x.그림; im.alt = ''; im.decoding = 'async'; a.appendChild(im); a.appendChild(el('span', 'pk-apz', '크게 보기')); a.addEventListener('click', function () { openZoom(x.그림, ttl, a); }); v.appendChild(a); });
          openSheet(ttl, v, true);
        });
      }
      if (b && cb) { var w = el('div', 'pk-apw'); w.appendChild(b); w.appendChild(cb); return w; }
      return b || cb;
    });
  };
  // ── J1211(차장님 12/11 '공식 카달로그 바로볼수있게도 셋팅해놔'): 공식 카탈로그를 사이트 안에서 쪽 그림으로 바로 보기(내려받기 없음) ──
  //   catalog_pages.json = 카탈로그_쪽그림.py(공식 PDF 쪽을 그대로 그림으로 · 글·사진·로고 손대지 않음 · 그림에 글자 안 넣음) · 차종마다 갈래(기본·AMG·마이바흐…) = 판 위 탭
  //   ★내리는 스위치 = catalog_pages.json 의 "공개": false → 모든 화면에서 단추가 안 보임(옛 '카탈로그 다운로드' 줄은 그대로)
  //   쪽 아래 = '자료 출처 메르세데스-벤츠 코리아 · 판 날짜'(HTML 글) · 판 맨 아래 = 공식 원본 주소(no-referrer = 공식 사이트가 다른 사이트 referer 면 404)
  var CAT_P = null;
  function catData() { if (!CAT_P) CAT_P = S.getJSON('catalog_pages.json').then(function (j) { return j && j.공개 !== false && j.목록 ? j : null; }).catch(function () { return null; }); return CAT_P; }
  S.catData = catData;
  function catTitle(fam, list, g) { return S.offName(fam) + (g.이름 && g.이름 !== '기본' ? ' ' + g.이름 : '') + ' 공식 카탈로그' + (g.날짜 ? ' · ' + g.날짜 + ' 판' : ''); }   // 갈래 하나뿐이어도 AMG·마이바흐면 제목에 씀(예 E클래스는 지금 AMG 판만 있음)
  function openCat(fam, list, pick) {
    var v = el('div', 'pk-apv pk-catv'), body = el('div', 'pk-catp'), seg = null, s = sheetEl();
    function show(i) {
      var g = list[i], t = catTitle(fam, list, g), n = g.쪽.length, src = '자료 출처 메르세데스-벤츠 코리아' + (g.날짜 ? ' · ' + g.날짜 + ' 판' : '');
      s.tt.textContent = t; if (seg) [].forEach.call(seg.children, function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
      body.textContent = ''; body.appendChild(el('p', 'pk-aph', '페이지를 누르면 전체 화면으로 크게 볼 수 있습니다. 총 ' + n + '쪽입니다.'));
      g.쪽.forEach(function (p, k) {
        var fg = el('figure', 'pk-cpg'), a = btn('pk-apa'), im = el('img');
        a.setAttribute('aria-label', t + ' ' + (k + 1) + '쪽 크게 보기');
        im.loading = 'lazy'; im.decoding = 'async'; im.width = 1200; im.height = 900; im.alt = ''; im.src = p;   // loading 을 src 보다 먼저(src 를 먼저 넣으면 화면 밖 쪽까지 다 받아 버림)
        a.appendChild(im); a.addEventListener('click', function () { openZoom(p, t + ' · ' + (k + 1) + '/' + n + '쪽', a, '카탈로그'); });
        fg.appendChild(a); body.appendChild(fg);   // 12/13 차장님 '출처표시는 다빼' = 쪽 아래 '자료 출처 …' 줄 뺌(src 는 안 씀)
      });
      var og = el('p', 'pk-corig'), oa = el('a', '', 'Mercedes-Benz Korea 공식 카탈로그 원본');
      oa.href = g.주소; oa.target = '_blank'; oa.rel = 'noreferrer noopener'; oa.setAttribute('referrerpolicy', 'no-referrer'); og.appendChild(oa); body.appendChild(og);
      s.bd.scrollTop = 0;
    }
    if (list.length > 1) {
      seg = el('div', 'pk-seg pk-cseg'); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', '카탈로그 갈래'); seg.style.setProperty('--n', list.length);
      list.forEach(function (g, i) { var b = btn('', g.이름); b.addEventListener('click', function () { show(i); }); seg.appendChild(b); }); v.appendChild(seg);
    }
    v.appendChild(body); openSheet(fam + ' 공식 카탈로그', v, true); show(Math.max(0, Math.min(pick || 0, list.length - 1)));
  }
  function catButton(C, fam, pick, cls) {   // C = catalog_pages.json(공개일 때만 · 아니면 null) — 그 차종 카탈로그가 없으면 null
    var list = C && C.목록 && C.목록[fam]; if (!list || !list.length) return null;
    var one = list.length === 1 && list[0].이름 !== '기본' ? ' · ' + list[0].이름 : '';   // 판이 하나뿐이고 기본이 아니면 단추에 갈래 이름(예 E클래스 = 'AMG' 판만 있음)
    var b = btn(cls || 'pk-catb', '공식 카탈로그' + (cls ? '' : one)); b.setAttribute('aria-haspopup', 'dialog'); b.addEventListener('click', function () { openCat(fam, list, pick); }); return b;
  }

  S.pick = function (o) {
    var P = { mode: o.mode, page: o.page, D: null, rows: [], fam: S.param('car'), g: S.param('g') || '', text: S.param('model'), y: '' }, box = $(o.box), asofEl = o.asof ? $(o.asof) : null, titleEl = o.title ? $(o.title) : null;
    document.body.classList.add('pk');
    function famObj(name) { return P.D.cars.차종.filter(function (f) { return f.이름 === name; })[0] || { 이름: name, 트림: [] }; }
    // 고르기판에 놓을 차종: 차 값·재고 = 재고 있는 차종만 · 가이드 = 전부(재고 없으면 '주문 상담')
    function famList() {
      // 12/13: 카드 = 차종 × 갈래(subOf) · 한 차종이 세단·AMG·마이바흐 카드로 나뉠 수 있음(예 S클래스 · 마이바흐 S클래스)
      var by = {}, keys = []; P.rows.forEach(function (r) { var g = subOf(r.계열, r.모델), k = r.계열 + '|' + g; if (!by[k]) { by[k] = []; keys.push(k); } by[k].push(r); });
      if (P.mode === 'guide') P.D.cars.차종.forEach(function (f) { var gs = {}; (f.트림 || []).forEach(function (t) { gs[subOf(f.이름, t.모델)] = 1; }); if (!Object.keys(gs).length) gs[subOf(f.이름, '')] = 1; Object.keys(gs).forEach(function (g) { var k = f.이름 + '|' + g; if (keys.indexOf(k) < 0) keys.push(k); }); });
      return keys.map(function (k) { var n = k.split('|')[0], g = k.split('|')[1], rs = by[k] || [], lo = null, fm = {}; rs.forEach(function (r) { if (r.문의) return;   /* J1218-07: '…부터' = 재고 있는 줄만(옛 값 그대로) */ var v = cash(r); if (v != null && (lo == null || v < lo)) lo = v; fm[family(r.모델)] = 1; }); var one = Object.keys(fm), inq = rs.length > 0 && rs.every(function (r) { return r.문의; });
          // J1206-19 ④(차장님): 재고 트림이 한 모델군뿐이면 카드 이름 = 그 모델군(예 A클래스 → AMG A 45 S · 'A클래스 8,230만원부터'가 비싸 보이는 오해 방지) · 이름 = family() 결과만
          var f0 = famObj(n), tr = (f0.트림 || []).filter(function (t) { return subOf(n, t.모델) === g; });
          return { 이름: n, g: g, key: k, 표시: subName(n, g),   /* 12/13 차장님 'c200 이렇게 말고 c, e 이렇게' = 카드 이름은 늘 차종(옛 '모델군 하나면 그 이름' 끔 · one 은 안 씀) */ f: inq || (tr.length && famPhoto(P.D.OFF, { 이름: n, 트림: tr }, false)) ? { 이름: n, 트림: tr } : f0,   /* J1218-07: 문의뿐인 카드는 제 갈래 사진만(없으면 실루엣) */   /* 그 갈래 트림에 사진이 없으면(예 CLA 220) 차종 전체 사진 */ rows: rs, lo: lo, has: rs.length > 0, inq: inq ? (rs.every(function (r) { return r.문의 === '판매 일정 문의'; }) ? '판매 일정 문의' : '입고 일정 문의') : '' }; })
        .sort(function (a, b) { return ord(a.이름) - ord(b.이름) || (a.이름 < b.이름 ? -1 : 1); });   // J1220-04(차장님 12/20 '재고가 없어도 순서를 지켜 · 뒤로 빼지 말고'): 문의 줄뿐인 차종도 원래 차종 순서 자리(12/18 '재고 있는 차 먼저' 뺌)
    }
    function lineOf(x) { return !x.has ? '주문 상담' : x.inq ? x.inq : x.lo != null ? S.man(x.lo) + '부터' : '가격 상담'; }
    function findFam(q) { if (!q) return null; var l = famList(), hit = function (x) { return x.이름 === q || S.famKey(x.이름) === S.famKey(q); }, s = l.filter(hit);   // 12/13: ?g=<갈래> 가 있으면 그 갈래 카드 · 없으면(옛 주소) 그 차종 첫 카드
      return s.filter(function (x) { return x.g === P.g; })[0] || s.filter(function (x) { return x.이름 === q; })[0] || s[0] || null; }
    function go(name, g) {
      closeSheet(); P.fam = name; P.g = g || ''; P.y = ''; P.text = ''; var q = o.search ? $(o.search) : null; if (q) q.value = '';
      try { history.pushState(null, '', P.page + '?car=' + encodeURIComponent(name) + (g ? '&g=' + encodeURIComponent(g) : '')); } catch (e) {}
      render(); window.scrollTo(0, 0);
    }
    // ── 1단계: 사진 고르기판 ──
    function board(inSheet) {
      var wrap = el('div', 'pk-board'), list = famList(), gs = {}, order = PK_G, secs = [];
      list.forEach(function (x) { (gs[x.g] = gs[x.g] || []).push(x); });
      var used = order.filter(function (g) { return gs[g]; }), seg = el('div', 'pk-seg'); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', '차 분류'); seg.style.setProperty('--n', used.length);
      function mark(g) { [].forEach.call(seg.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.g === g)); }); }
      used.forEach(function (g) { var b = btn('', g); b.dataset.g = g; b.addEventListener('click', function () { var s = secs.filter(function (x) { return x.g === g; })[0]; mark(g); wrap.dataset.lock = '1'; setTimeout(function () { wrap.dataset.lock = ''; }, 700); if (s) s.e.scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'start' }); }); seg.appendChild(b); });
      wrap.appendChild(seg); mark(used[0]);
      used.forEach(function (g) {
        var sec = el('div', 'pk-g'), grid = el('div', 'pk-grid'); secs.push({ g: g, e: sec }); sec.appendChild(el('h3', 'pk-gh', g));
        gs[g].forEach(function (x, i) {
          var b = btn('pk-card' + (x.has ? '' : ' off') + (x.inq ? ' inq' : '')), im = el('span', 'pk-im'); if (inSheet && x.이름 === P.fam && (!P.g || x.g === P.g)) b.setAttribute('aria-current', 'true');
          im.appendChild(pic(famPhoto(P.D.OFF, x.f, false), !inSheet && i < 4)); b.appendChild(im); b.appendChild(el('b', 'pk-cn', x.표시)); if (x.표시 !== x.이름) b.setAttribute('aria-label', x.이름 + ' · ' + x.표시 + ' · ' + lineOf(x)); b.appendChild(el('span', 'pk-cl num', lineOf(x)));
          b.addEventListener('click', function () { go(x.이름, x.g); }); grid.appendChild(b);
        });
        sec.appendChild(grid); wrap.appendChild(sec);
      });
      // 지금 보이는 갈래를 위 단추에 표시(내려가며 바뀜)
      wrap.spy = function (top) { if (wrap.dataset.lock) return; var cur = used[0]; secs.forEach(function (s) { if (s.e.getBoundingClientRect().top <= top) cur = s.g; }); mark(cur); };
      return wrap;
    }
    function openBoard() {
      var b = board(true), bd = sheetEl().bd; openSheet('다른 차량 선택', b, true, function () { b.spy(bd.getBoundingClientRect().top + 80); });
      var cur = b.querySelector('[aria-current]'); if (cur) setTimeout(function () { var r = cur.getBoundingClientRect(), br = bd.getBoundingClientRect(); if (r.bottom > br.bottom) bd.scrollTop += r.top - br.top - 96; }, 0);
    }
    // ── 이 차 상담하기: 카톡 · 문자(차 이름 담김) · 전화 — 주소·번호는 S.kakao · S.tel 그대로 ──
    function openAsk(name, yy, inq) {   // J1218-07: inq = '입고 일정 문의' · '판매 일정 문의'(첫 글만 바뀜)
      var b = el('div', 'pk-askb'), t = el('span'), first = inq ? '안녕하세요, ' + S.plainName(name) + (yy ? ' ' + yy : '') + ' ' + inq + '드립니다.' : S.askText(name, yy); S.nameEl(t, null, name); if (yy) t.appendChild(el('small', 'pk-shy', yy));
      // J1208-05 3번: 카톡 = 첫 글 복사 + 카톡 열기(오픈채팅 주소는 글 미리 넣기 못 함) · 문자 = 첫 글이 손님 말로 들어감(옛 '상담 신청: … 원하는 색 · 희망 시기를 남겨 주세요.' = 우리 말이 손님 이름으로 나가던 것)
      var hint = el('p', 'pk-askh'); hint.appendChild(el('span', '', '카톡 상담을 누르면 이 메시지가 복사됩니다 · 카톡 창에 붙여넣기만 하세요')); hint.appendChild(el('b', '', first)); b.appendChild(hint);
      b.appendChild(S.kakaoCopy(S.a(S.kakao, 'pk-btn p', '카톡으로 상담하기', 'kakao'), function () { return first; }));
      b.appendChild(S.a(S.sms(first + '\n희망 시기: '), 'pk-btn', '문자로 상담 요청하기', 'sms'));
      b.appendChild(S.a('tel:' + S.tel, 'pk-btn', '전화하기', 'tel'));
      openSheet(t, b, false);
    }
    // 있는 색: 동그라미만(숫자 없음) · 누르면 색 이름 + 시트
    var EXT = ['화이트', '실버', '그레이', '블랙', '블루', '브라운', '그린', '레드'];   // = site.js extGroups 순서
    function rank(s) { for (var i = 0; i < EXT.length; i++) if (s.indexOf(EXT[i]) >= 0) return i; return 9; }
    function colors(rs) {
      var ext = {}, names = []; rs.forEach(function (r) { var e = S.ko(r.외장); if (!e) return; if (!ext[e]) { ext[e] = []; names.push(e); } var i = S.seatTone(r.내장); if (i && ext[e].indexOf(i) < 0) ext[e].push(i); });
      names.sort(function (a, b) { return rank(a) - rank(b); }); if (!names.length) return null;
      var d = el('details', 'pk-col'), sm = el('summary'), dots = el('span', 'pk-dots'), body = el('div', 'pk-colb');
      names.forEach(function (n) { dots.appendChild(S.swatch(n)); }); sm.appendChild(dots); sm.appendChild(el('span', 'pk-colt', '색상·시트 보기')); sm.setAttribute('aria-label', '있는 색 ' + names.join(', ') + ' · 색 이름과 시트 보기');
      names.forEach(function (n) { var row = el('div', 'pk-cr'), tx = el('div'); row.appendChild(S.swatch(n)); tx.appendChild(el('b', '', n)); if (ext[n].length) { var se = el('div', 'pk-seats'); se.appendChild(el('em', 'pk-seatl', '시트')); S.intSort(ext[n]).forEach(function (s) { var c = el('i', 'pk-seat'); c.appendChild(S.swatch(s, true)); c.appendChild(document.createTextNode(s)); se.appendChild(c); }); tx.appendChild(se); }   /* 12/13 외장(굵은 이름)과 시트(작은 '시트' 꼬리표 + 대표색 칩)를 눈으로 나눔 */ row.appendChild(tx); body.appendChild(row); });
      d.appendChild(sm); d.appendChild(body); return d;
    }
    // J1208-05 6번(차장님 12/8 '가격 풀이 펼침'): 정가 → 이달 할인 → 벤츠파이낸셜 → 기준 날짜를 영수증처럼 한 줄씩
    //   값 = 홈 '자세히' 화면 '가격 내역 보기'(index.html renderDetail line())와 같은 수식·같은 값만(정가 · −할인액 = 정가 − 현금가 · −(현금가 − 할부가)) · 날짜 = cars.json 기준.재고(바닥 'M월 D일 기준'과 같음) · 조건 끝 = promo.json 유효기간(자세히 'M월 D일까지 적용'과 같음) · 새 숫자 없음
    function calcBox(r, x, k) {
      var d = el('details', 'pk-calc'), sm = el('summary', '', '가격 내역 보기'), ls = el('div', 'pk-cl2'), mo = P.D.promo && P.D.promo.월 ? parseInt(P.D.promo.월.slice(5), 10) + '월' : '이달', cash0 = S.net(r.가격, x);
      function ln(a, b, cls) { var q = el('div', cls || ''); q.appendChild(el('span', '', a)); q.appendChild(el('b', 'num', b)); ls.appendChild(q); }
      ln('정가 (권장 소비자가격)', S.man(r.가격));
      if (S.cut(x)) ln(mo + ' 할인' + (x.할인율 ? ' ' + S.cutTxt(x) : ''), '−' + S.man(r.가격 - cash0)); else ln(mo + ' 기본 할인', '없음');
      ln('현금 구매', S.man(cash0), 'tot');
      if (k && k.금융최종가) { ln('벤츠파이낸셜 할부 이용 시 ' + k.금융할인율 + (S.cut(x) ? '% 추가 할인' : '% 할인'), '−' + S.man(cash0 - k.금융최종가)); ln(FL, S.man(k.금융최종가), 'tot fin'); }
      var day = S.asofDay(P.D.cars.기준 && P.D.cars.기준.재고), end = P.D.promo && P.D.promo.유효기간 ? S.asofDay(P.D.promo.유효기간) : '';
      var nt = [day ? day + ' 기준' : '', end ? end + '까지 적용' : '', k && k.금융최종가 ? '벤츠파이낸셜은 심사 후' : '', '등록비 별도'].filter(Boolean).join(' · ');
      ls.appendChild(el('p', 'pk-cln', nt)); d.appendChild(sm); d.appendChild(ls); return d;
    }
    function cell(a, b, cls) { var c = el('div', cls || ''); c.appendChild(el('span', '', a)); c.appendChild(el('b', 'num', b)); return c; }
    // 트림 카드: 이름 → 값(현금가 · 정가 작게) → 할인 % 두 칸 → 있는 색 → 이 차 상담하기 · 자세히
    // J1221-04 시안: 할부 칸 이름 3안(?lab=1·2·3) · 차종 머리 자료 한 번(카탈로그 갈래마다)
    var FL = '벤츠파이낸셜 할부';   // J1221-05(차장님 12/21): 문구 ① 고정
    function famDocs(box, rows) {
      box.textContent = ''; var C = P.D.CAT, seen = {}, n = 0;
      rows.forEach(function (r) {
        var fn = String(r.모델 || '').replace(/\s+/g, ' ').trim(), tm = C && C.트림 && (C.트림[fn] || C.트림[apKey(fn)]); if (!tm) return;
        var key = tm[0] + '|' + (tm[1] || 0); if (seen[key]) return; seen[key] = 1;
        var cg = C.목록[tm[0]], g0 = cg && cg[Math.max(0, Math.min(tm[1] || 0, cg.length - 1))], b = catButton(C, tm[0], tm[1], 'pk-fcat'); if (!b) return;
        var gn = g0 && g0.이름 && g0.이름 !== '기본' ? ' · ' + g0.이름 : ''; b.textContent = '공식 카탈로그' + gn;
        var it = el('div', 'pk-fdi'); it.appendChild(b);
        if (g0 && g0.주소) { var pa = S.a(g0.주소, 'pk-fpdf', 'PDF 받기'); pa.target = '_blank'; pa.rel = 'noreferrer noopener'; pa.setAttribute('referrerpolicy', 'no-referrer'); pa.setAttribute('aria-label', S.offName(tm[0]) + gn + ' 공식 카탈로그 PDF 받기 · 벤츠코리아 사이트'); it.appendChild(pa); }
        box.appendChild(it); n++;
      });
      box.hidden = !n;
    }
    function trimCard(r, rs, showYear) {
      var c = el('article', 'pk-t' + (r.문의 ? ' inq' : '')), yy = yLab(r.연식);
      if (showYear && yy) c.appendChild(el('span', 'pk-ty', yy));
      if (r.문의) c.appendChild(el('span', 'pk-ty pk-inqt', r.문의));   // J1218-07 표시
      c.appendChild(S.nameEl('h3', 'pk-tn', r.모델));
      if (!r.문의) c.appendChild(el('span', 'pk-stk', '재고 있음'));   // J1221-04 시안: 대수는 안 씀(차장님 12/14)
      var mu = !r.문의 && r.t && muiOf(P.D, r.t, r.연식); if (mu) c.appendChild(el('span', 'pill gold mui pk-mui', muiTxt(mu)));
      var pr = el('div', 'pk-pr'), x = r.pm, k = !r.가격상담 && x && (S.cut(x) || x.금융할인율) && r.t ? calc(r.t, r.연식, x) : null, on = S.cut(x) || !!(k && k.금융최종가);
      if (r.가격상담) pr.appendChild(el('b', 'pk-big', '가격 상담'));
      else if (on) pr.appendChild(el('span', 'pk-base num', '정가 ' + S.man(r.가격)));   // J1206-19: 값은 아래 두 칸(현금 · 할부)에 크게
      else { var nb = el('div', 'pk-rates'), nc = el('div', 'cash'); nc.appendChild(el('span', '', '정가')); nc.appendChild(el('b', 'num', S.man(r.가격))); nc.appendChild(el('em', '', '이달 조건은 상담으로 확인')); nb.appendChild(nc); pr.appendChild(nb); }   // J1221-06
      c.appendChild(pr);
      /* J1221-06: '이달 조건은 상담으로 확인' = 위 정가 상자 안으로 옮김 */   // J1218-04(차장님 12/18 'ㅇㅇ'): 할인 없는 트림(정가만 뜸)에 안내 한 줄 · 새 값 없음
      if (!r.가격상담 && on) {   // 현금 칸 = 옛 S.priceRow 와 같은 값(S.net(정가, 조건 줄) · 할인율 또는 정액) · 할부 칸 = 홈 차 한 대 화면 calc() 금융최종가 · 할인율 + 금융할인율(소수 한 자리)
        var rt = el('div', 'pk-rates two'), cs = el('div', 'cash'); cs.appendChild(el('span', '', '현금 구매')); cs.appendChild(el('b', 'num', S.man(S.net(r.가격, x)))); cs.appendChild(el('em', '', S.cut(x) ? S.cutTxt(x) + ' 할인' : '기본 할인 없음')); rt.appendChild(cs);
        if (k && k.금융최종가) { var fn = el('div', 'fin'); fn.appendChild(el('span', '', FL)); fn.appendChild(el('b', 'num', S.man(k.금융최종가))); fn.appendChild(el('em', '', S.cutTxt(k, k.금융할인율) + ' 할인')); rt.appendChild(fn); }
        else rt.classList.remove('two');
        c.appendChild(rt);
        if (x.조건) c.appendChild(el('p', 'pk-cond', x.조건));
        if (!r.문의) c.appendChild(calcBox(r, x, k));   // J1218-07: 문의 줄은 '○일까지 적용' 풀이를 안 붙임(출고하는 달 조건이 적용되므로)
      }
      if (r.문의) c.appendChild(el('p', 'pk-cond pk-inqp', '출고하는 달 조건이 적용됩니다'));   // J1221-04 시안: 표시·단추에 이미 '입고 일정 문의' 가 있어 세 번째는 뺌   // J1218-07 한 줄(차장님 글귀)
      // J1214-03(차장님 12/14 '이차 상담하기는 사실상 안쓰일것' · '색상, 시트색상 자세히 확인 이런느낌' · '댓수는 적지마'):
      //   옛 = 색상·시트 보기(펼침) · 옵션표 보기 · [이 차 상담하기 | 자세히] → 새 = [옵션표 보기 | 공식 카탈로그] 한 줄 · 큰 단추 '색상·시트 자세히 보기 >' 하나(자세히 화면 맨 위 겉모습·실내 360 으로)
      //   상담 = 화면 맨 아래 카톡·전화 줄 그대로 · 자세히 화면이 없는 트림(r.t 없음)만 옛 색상·시트 펼침을 남김
      var det = r.t ? 'index.html?car=' + encodeURIComponent(r.모델) + (yy ? '&y=20' + r.연식.slice(2) : '') : '';
      var cl = S.NOCOLOR || det ? null : colors(rs); if (cl) c.appendChild(cl);
      // 카탈로그 = catalog_pages.json 트림 지도(자세히 화면 S.apButton 과 같은 길) · 그 트림의 갈래가 맞는 판만(E 200 에 E AMG 판 안 붙임) · 없으면 두 줄 다 자리 없음
      //   J1214-03 덧붙임(차장님 '옵션표 보기 위에 카달로그 보기 추가해 다운받을수있는 링크도'): [카탈로그 보기(사이트 안 쪽 그림) | 카탈로그 PDF 받기(공식 PDF · no-referrer)] → 그 아래 옵션표 보기
      var C = P.D.CAT, fn = String(r.모델 || '').replace(/\s+/g, ' ').trim(), tm = C && C.트림 && (C.트림[fn] || C.트림[apKey(fn)]), cbt = tm && !det ? catButton(C, tm[0], tm[1], 'pk-ap pk-catd') : null;   // J1221-04 시안: 자세히 화면이 있으면 차종 머리 한 번
      //   12/14 본부 2차: '공식 카탈로그' 큰 단추 한 줄(옵션표 바로 위) + 그 밑 작은 글 링크 '카탈로그 PDF 받기'
      if (cbt) {
        var cg = C.목록[tm[0]], g0 = cg[Math.max(0, Math.min(tm[1] || 0, cg.length - 1))], cr = el('div', 'pk-docs'); cr.appendChild(cbt);
        if (g0 && g0.주소) { var pa = S.a(g0.주소, 'pk-pdf', '카탈로그 PDF 받기'); pa.target = '_blank'; pa.rel = 'noreferrer noopener'; pa.setAttribute('referrerpolicy', 'no-referrer'); pa.setAttribute('aria-label', S.offName(tm[0]) + (g0.이름 && g0.이름 !== '기본' ? ' ' + g0.이름 : '') + ' 공식 카탈로그 PDF 받기 · 벤츠코리아 사이트'); cr.appendChild(pa); }
        c.appendChild(cr);
      }
      var ap = !det && apOf(r.모델, r.연식); if (ap) { var ab = btn('pk-ap', '옵션표 보기');   /* 12/8 차장님 '옵션표 보기로 변경' */ ab.setAttribute('aria-haspopup', 'dialog'); ab.addEventListener('click', function () { openAp(r.모델, yy, ap); }); var ar = el('div', 'pk-docs'); ar.appendChild(ab); c.appendChild(ar); }   // J1208-03: 그 트림·그 연식 어프로치 쪽이 있을 때만
      if (r.문의) {   // J1218-07: [입고 일정 문의(상담 판 · 차 이름 담김)] [자세히 보기]
        var act2 = el('div', 'pk-act pk-act2'), ib = btn('pk-ask pk-inqb', r.문의); ib.setAttribute('aria-haspopup', 'dialog'); ib.addEventListener('click', function () { openAsk(r.모델, yy, r.문의); }); act2.appendChild(ib);
        if (det) act2.appendChild(S.a(det, 'pk-go3', (apOf(r.모델, r.연식) ? '색상·시트·옵션표 보기' : '색상·시트 자세히 보기'))); c.appendChild(act2);
      } else if (det) { var act = el('div', 'pk-act'); act.appendChild(S.a(det, 'pk-go', (apOf(r.모델, r.연식) ? '색상·시트·옵션표 보기' : '색상·시트 자세히 보기'))); c.appendChild(act); }
      return c;
    }
    // ── J1208-03(차장님 12/8 "차종별 어프로치 볼수있게 버튼만들어서 … 한장한장 다 짤라서 해당되는 차종에 붙여") ──
    //   approach.json = 어프로치_자르기.py(쪽마다 자른 그림 · 쪽의 정가가 12월 확인값과 같은 쪽만) · 모델 이름 = 전산 꼬리 (KRn) 뗀 이름 · 같은 연식 쪽만(다른 연식 값이 섞이지 않게)
    function apKey(s) { return String(s || '').replace(/\s*\(KR\d+\)/g, '').replace(/\s+/g, ' ').trim(); }
    // J1211-05: 전체 이름(KR7·KR9 처럼 값이 다른 트림) 먼저 · 없으면 (KRn) 뗀 이름
    function apOf(name, y) { var A = P.D && P.D.AP, l = A && (A[String(name || '').replace(/\s+/g, ' ').trim()] || A[apKey(name)]); if (!l) return null; l = l.filter(function (x) { return x.연식 === y; }); return l.length ? l : null; }
    function openAp(name, yy, list) {
      var b = el('div', 'pk-apv'), ttl = S.plainName(name) + (yy ? ' · ' + yy : '');
      // J1208-05 2번: 옛 = 그림 누르면 그림 파일만 새 창(사이트 밖) → 누르면 같은 창 안 크게 보기(손가락 확대·이동)
      b.appendChild(el('p', 'pk-aph', '표를 누르면 전체 화면으로 크게 볼 수 있습니다.' + (list.some(function (x) { return x.가림; }) ? ' 옵션표의 이전 가격은 가렸습니다. 가격은 위에 적힌 금액을 봐 주세요.' : '') + (list.some(function (x) { return x.칸가림; }) ? ' 비어 있는 칸은 정확한 값을 확인하고 있습니다. 궁금하신 점은 상담으로 안내해 드립니다.' : '')));
      list.forEach(function (x, i) { var a = btn('pk-apa'); a.setAttribute('aria-label', ttl + ' 옵션표' + (list.length > 1 ? ' ' + (i + 1) + '쪽' : '') + ' 크게 보기'); var im = el('img'); im.src = x.그림; im.alt = ''; im.decoding = 'async'; a.appendChild(im); a.appendChild(el('span', 'pk-apz', '크게 보기')); a.addEventListener('click', function () { openZoom(x.그림, ttl, a); }); b.appendChild(a); });
      var ask = btn('pk-ask', '이 차 상담하기'); ask.addEventListener('click', function () { openAsk(name, yy); }); b.appendChild(ask);
      openSheet(ttl, b, true);
    }
    function sortRows(a, b) { var x = cash(a), y = cash(b); if (x == null && y != null) return 1; if (y == null && x != null) return -1; return (x || 0) - (y || 0) || (a.모델 < b.모델 ? -1 : 1); }
    // ── 2단계: 그 차 한 쪽 ──
    function famView(x) {
      var v = el('div', 'pk-fam'), hero = el('div', 'pk-hero'), ph = el('div', 'pk-hph'), hd = el('div', 'pk-hd'), sw = btn('pk-swap', '다른 차량 선택');
      ph.appendChild(pic(famPhoto(P.D.OFF, x.f, true), true, x.이름 + ' 공식 사진')); hero.appendChild(ph);
      hd.appendChild(el('h2', 'pk-name', x.표시 || x.이름)); /* J1206-19 ④: 고르기판 카드 이름과 같게(모델군 하나면 그 이름) */ sw.setAttribute('aria-haspopup', 'dialog'); sw.addEventListener('click', openBoard); hd.appendChild(sw);
      // J1214-03(본부 12/14): 차종 머리 '공식 카탈로그' 큰 단추 뺌 = 트림 카드마다 같은 단추가 있어 겹침(옛 줄 = J1211 catButton(…, x.이름, 0) · 갈래 거르기는 카드 쪽 트림 지도가 대신)
      hero.appendChild(hd); v.appendChild(hero);
      if (!x.has) {
        var no = el('div', 'pk-none'), a = btn('pk-ask', '이 차 상담하기'); no.appendChild(el('b', '', '주문 상담')); no.appendChild(el('p', '', '지금 재고가 없는 차입니다.'));
        a.addEventListener('click', function () { openAsk(x.이름, ''); }); no.appendChild(a); v.appendChild(no);
      } else {
        var ys = {}; x.rows.forEach(function (r) { ys[r.연식] = 1; }); var yl = Object.keys(ys).sort().reverse(); if (yl.indexOf(P.y) < 0) { var lo = x.rows.filter(function (r) { return !r.문의 && cash(r) === x.lo; }).map(function (r) { return r.연식; }).sort().reverse()[0]; P.y = lo || yl[0]; }   /* 처음 연식 = 고르기판 '…부터' 값이 있는 연식(카드의 값이 바로 보이게) · 같으면 새 연식 */
        var list = el('div', 'pk-trims');
        var docs = el('div', 'pk-fdocs'), fill = function () { famDocs(docs, x.rows.filter(function (r) { return r.연식 === P.y; })); list.textContent = ''; x.rows.filter(function (r) { return r.연식 === P.y; }).sort(sortRows).forEach(function (r) { list.appendChild(trimCard(r, r.rs, false)); }); };   // J1220-04: 재고 없는(문의) 트림도 값 낮은 순 제자리(12/18 '문의 트림 아래' 뺌)
        if (yl.length > 1) {
          var seg = el('div', 'pk-seg pk-ys'); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', '연식'); seg.style.setProperty('--n', yl.length);
          yl.forEach(function (y) { var b = btn('', yLab(y)); b.setAttribute('aria-pressed', String(y === P.y)); b.addEventListener('click', function () { P.y = y; [].forEach.call(seg.children, function (k) { k.setAttribute('aria-pressed', String(k === b)); }); fill(); }); seg.appendChild(b); });
          v.appendChild(seg);
        } else v.appendChild(el('p', 'pk-y1', yLab(yl[0])));
        fill(); v.appendChild(docs); v.appendChild(list);
      }
      var ps = P.mode === 'guide' && x.f && x.f.글 ? x.f.글 : [];   // 가이드: 그 차 블로그 글(cars.json 글 · 최신 5편)
      if (ps.length) { var pw = el('div', 'pk-posts'); pw.appendChild(el('h3', 'pk-ph3', '이 차 이야기')); ps.slice().sort(function (a, b) { return a.날짜 < b.날짜 ? 1 : -1; }).slice(0, 5).forEach(function (p) { pw.appendChild(S.postCard(p)); }); v.appendChild(pw); }
      return v;
    }
    // ── 재고 검색(맨 위 검색창 · 옛 재고 쪽과 같은 글자 비교: 차종·트림·색·내장·연식) ──
    function results() {
      var q = S.norm(P.text), wrap = el('div', 'pk-res'), by = {};
      P.rows.forEach(function (r) { var hit = r.rs.filter(function (s) { return S.norm([r.계열, r.모델, s.외장, s.내장, s.연식].join(' ')).indexOf(q) >= 0; }); if (hit.length) (by[r.계열] = by[r.계열] || []).push([r, hit]); });
      var fams = Object.keys(by).sort(function (a, b) { return ord(a) - ord(b); });
      if (!fams.length) { wrap.appendChild(el('div', 'empty', '조건에 맞는 차가 없습니다. 다른 색상·차종으로 찾아보거나 문의해 주세요.')); return wrap; }
      fams.forEach(function (f) {
        var h = btn('pk-rh'); h.appendChild(el('b', '', f)); h.addEventListener('click', function () { go(f); }); wrap.appendChild(h);
        var list = el('div', 'pk-trims'); by[f].sort(function (a, b) { return sortRows(a[0], b[0]); }).forEach(function (p) { list.appendChild(trimCard(p[0], p[1], true)); }); wrap.appendChild(list);
      });
      return wrap;
    }
    var spyBoard = null;
    function render() {
      box.textContent = ''; spyBoard = null; var x = P.text ? null : findFam(P.fam), fam = !!x;
      if (P.text) box.appendChild(results());
      else if (x) { P.fam = x.이름; P.g = x.g; box.appendChild(famView(x)); }
      else { P.fam = ''; var b = board(false); spyBoard = b; box.appendChild(b); }
      document.body.classList.toggle('pk-fam', fam);
      if (asofEl) { if (fam) box.appendChild(asofEl); else if (titleEl) titleEl.parentNode.insertBefore(asofEl, titleEl.nextSibling); }   // (J1206-19 쪽들은 asof 를 안 넘김 · 기준 = 바닥 한 줄 S.setAsof)
      if (o.ask && $(o.ask)) $(o.ask).href = S.sms((S.askText(P.text || P.fam || '') || '안녕하세요, 상담 원합니다.') + '\n희망 시기: ');   // J1208-05 3번: 손님 말
      S.ctaText = function () { return fam ? S.askText(x.표시 || x.이름, '') : ''; };   // J1208-05 3번: 그 차 한 쪽이면 아래 '카톡 상담'도 그 차 첫 글 복사
    }
    var tk = false; window.addEventListener('scroll', function () { if (tk || !spyBoard) return; tk = true; requestAnimationFrame(function () { tk = false; if (spyBoard) spyBoard.spy(160); }); }, { passive: true });
    window.addEventListener('popstate', function () { closeSheet(); P.fam = S.param('car'); P.g = S.param('g') || ''; P.y = ''; render(); });
    if (o.search && $(o.search)) { $(o.search).value = P.text; $(o.search).addEventListener('input', function (e) { P.text = e.target.value.trim(); if (P.D) render(); }); }
    Promise.all([S.getJSON('cars.json'), S.getJSON('promo.json').catch(function () { return null; }), S.getJSON('official.json').catch(function () { return null; }), S.getJSON('stock.json').catch(function () { return null; }), S.getJSON('approach.json').catch(function () { return null; }), catData()]).then(function (a) {
      P.D = { cars: a[0], promo: a[1], OFF: (a[2] && a[2].모델) || {}, stock: a[3], AP: (a[4] && a[4].모델) || {}, CAT: a[5] }; P.rows = build(P.D, P.mode);   // J1211 CAT = catalog_pages.json(없거나 '공개' false 면 null)
      if (o.ready) o.ready(P.D); render();
    }).catch(function () { if (o.fail) o.fail(); });
    return P;
  };
})();

/* 12/13 차장님 '전체 표기를 통일해 · 공식 명칭으로 · 영어만써 깔끔하게(e s cle)' — 화면에 보이는 글만 바꿈(자료·주소·계산은 그대로)
   'E클래스' → 'E' · 'AMG E클래스' → 'AMG E' · '벤츠 파이낸셜' → '벤츠파이낸셜' · 화면이 새로 그려질 때마다(MutationObserver) · 입력칸·스크립트 안은 안 건드림 */
(function () {
  var RX = [[/([A-Z])클래스/g, '$1'], [/벤츠 파이낸셜/g, '벤츠파이낸셜']], busy = false;
  function fix(s) { for (var i = 0; i < RX.length; i++) s = s.replace(RX[i][0], RX[i][1]); return s; }
  function walk(root) {
    if (!root) return; var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { var p = n.parentNode; if (!p || /^(SCRIPT|STYLE|TEXTAREA|INPUT|NOSCRIPT)$/.test(p.nodeName)) return NodeFilter.FILTER_REJECT; return /클래스|벤츠 파이낸셜/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; } }), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (x) { var v = fix(x.nodeValue); if (v !== x.nodeValue) x.nodeValue = v; });
    if (/클래스|벤츠 파이낸셜/.test(document.title)) document.title = fix(document.title);
  }
  function run() { busy = false; walk(document.body); }
  function later() { if (!busy) { busy = true; (window.requestAnimationFrame || setTimeout)(run); } }
  function start() { run(); if (window.MutationObserver) new MutationObserver(later).observe(document.body, { childList: true, subtree: true, characterData: true }); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();