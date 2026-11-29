'use strict';
/* ═════════════ 기본 도구 ═════════════ */
const scr = document.getElementById('screen');
const phoneEl = document.getElementById('phone');
const guideEl = document.getElementById('guide');
const offBtn = document.getElementById('offBtn');
const sp = s => (s || '').split(' / ').map(x => x.trim()).filter(Boolean);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const wait = ms => new Promise(r => setTimeout(r, ms));
const rnd = (a, b) => a + Math.random() * (b - a);
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
document.title = DATA.pageTitle;
document.getElementById('label').textContent = DATA.pageTitle;

function fitScreen() { scr.style.setProperty('--w', Math.min(scr.clientWidth, scr.clientHeight * 390 / 845) + 'px'); }
new ResizeObserver(fitScreen).observe(scr); fitScreen();

const ICON = {
  back: '<svg viewBox="0 0 12 20"><path d="M10 2 2 10l8 8" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
  hang: '<svg viewBox="0 0 24 24"><path transform="rotate(135 12 12)" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
  signal: '<svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>',
  wifi: '<svg viewBox="0 0 16 12"><path d="M8 11.5 5.7 9.2a3.3 3.3 0 0 1 4.6 0zM3.6 7.1a6.3 6.3 0 0 1 8.8 0l1.4-1.4a8.3 8.3 0 0 0-11.6 0zM.8 4.3a10.3 10.3 0 0 1 14.4 0L16.6 3A12.3 12.3 0 0 0-.6 3z"/></svg>',
};
const APPICON = {
  map: ['#ffffff', '<svg viewBox="0 0 24 24"><path fill="#03c75a" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>', '지도'],
  naver: ['#03c75a', '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" stroke="#fff" stroke-width="2.6" fill="none"/><path d="m15 15 5 5" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></svg>', '네이버'],
  memo: ['linear-gradient(#fff 0 28%,#fef7d8 28%)', '<svg viewBox="0 0 24 24"><path d="M5 11h14M5 15h14M5 19h9" stroke="#c9b37a" stroke-width="1.6"/></svg>', '메모'],
  gallery: ['#fff', '<svg viewBox="0 0 24 24"><g transform="translate(12 12)"><ellipse rx="3" ry="7" fill="#f7b500" transform="rotate(0) translate(0 -4)"/><ellipse rx="3" ry="7" fill="#f36c21" transform="rotate(45) translate(0 -4)" opacity=".9"/><ellipse rx="3" ry="7" fill="#e3314b" transform="rotate(90) translate(0 -4)" opacity=".9"/><ellipse rx="3" ry="7" fill="#a03e9f" transform="rotate(135) translate(0 -4)" opacity=".9"/><ellipse rx="3" ry="7" fill="#3b6fd8" transform="rotate(180) translate(0 -4)" opacity=".9"/><ellipse rx="3" ry="7" fill="#25a7d9" transform="rotate(225) translate(0 -4)" opacity=".9"/><ellipse rx="3" ry="7" fill="#43b649" transform="rotate(270) translate(0 -4)" opacity=".9"/><ellipse rx="3" ry="7" fill="#9bcb3c" transform="rotate(315) translate(0 -4)" opacity=".9"/></g></svg>', '사진'],
  sms: ['linear-gradient(#5df07a,#21c142)', '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.6 3.4 6-.2 1.3-.9 2.6-1.9 3.5 2-.1 3.8-.8 5.1-1.9 1.1.3 2.2.4 3.4.4 5.5 0 10-3.6 10-8s-4.5-8-10-8z"/></svg>', '메시지'],
  kakao: ['#fee500', '<svg viewBox="0 0 24 24"><path fill="#3a1d1d" d="M12 3.5c-5.2 0-9.4 3.3-9.4 7.4 0 2.6 1.7 4.9 4.3 6.2l-.9 3.4c-.1.3.3.6.6.4l4-2.6h1.4c5.2 0 9.4-3.3 9.4-7.4S17.2 3.5 12 3.5z"/></svg>', '카톡'],
  phone: ['linear-gradient(#5df07a,#21c142)', '<svg viewBox="0 0 24 24"><path fill="#fff" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>', '전화'],
  cal: ['#fff', '', '캘린더'],
  insta: ['radial-gradient(circle at 30% 110%,#fdd65a 0 20%,#f56040 40%,#d6249f 65%,#6a36d8 95%)', '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="3.8" stroke="#fff" stroke-width="2" fill="none"/><circle cx="17.2" cy="6.9" r="1.1" fill="#fff"/></svg>', '인스타'],
};

/* ═════════════ 상태 ═════════════ */
const S = {
  phase: 0, on: false, unlocked: false, busy: false,
  clockBase: 0, clockStart: 0, day: 99,
  notifs: [], weatherCleared: false,
  chats: {}, sms: {}, calls: [], missedUnseen: 0,
  wy: { blocked: true, count: 0, anxietyIdx: 0, confessed: false, chosen: null },
  story: { opened: false, scripted: false, inputOpen: true, call1: false, missedFlow: false, locAsked: false, locShared: false, nudged: false, flowers: false, call2: false, lastSent: false, lastRead: false, postReady: false, posted: false, ended: false },
  insta: { story: false, dmUnread: 0, dm: [], gumiIdx: 0, comments: [] },
  gallery: [], trash: [], restored: [],
  lastIntent: { dy: null, wy: null }, replyState: { dy: {}, wy: {} }, selfieSent: 0,
  timers: [], app: null, view: null, callActive: false,
};
const T = (fn, ms) => { const id = setTimeout(fn, ms); S.timers.push(id); return id; };

/* ═════════════ 시계 ═════════════ */
function nowMin() { return S.clockBase + Math.floor((Date.now() - S.clockStart) / 60000); }
function fmt(min, short) {
  min = ((min % 1440) + 1440) % 1440; let hh = Math.floor(min / 60), mm = min % 60;
  const ap = hh < 12 ? '오전' : '오후'; let h12 = hh % 12 || 12;
  return short ? `${h12}:${String(mm).padStart(2, '0')}` : `${ap} ${h12}:${String(mm).padStart(2, '0')}`;
}
const P = () => (S.phase === 2 ? DATA.phase2 : DATA.phase1);
function weatherNow() { return S.phase === 2 ? (S.weatherCleared ? DATA.phase2.weatherAfter : DATA.phase2.weather) : DATA.phase1.weather; }

/* ═════════════ 레이어 ═════════════ */
scr.innerHTML = `
  <div class="island"></div>
  <div class="status hide" id="status"><span id="stime"></span><span class="r">${ICON.signal}${ICON.wifi}<span class="batt" id="batt"><b><i></i></b></span></span></div>
  <div class="layer off" id="L_off"><span>눌러서 전원 켜기</span></div>
  <div class="layer boot hide" id="L_boot"><div class="bootbar"><i></i></div></div>
  <div class="layer lock hide" id="L_lock"><div class="wall"></div><div class="clock"><div class="d"></div><div class="t"></div></div><div class="nstack"></div><div class="lockhint">눌러서 잠금 해제</div></div>
  <div class="layer pass hide" id="L_pass"></div>
  <div class="layer home hide" id="L_home"></div>
  <div class="layer hide" id="L_app"></div>
  <div class="homebar hide" id="homebar"></div>
  <div class="banner" id="banner"></div>`;
const L = id => document.getElementById('L_' + id);
const statusEl = document.getElementById('status');
const homebar = document.getElementById('homebar');
['lock', 'home'].forEach(k => L(k).querySelector('.wall') || L(k).prepend(h('<div class="wall"></div>')));
document.querySelectorAll('.wall').forEach(w => w.style.backgroundImage = `url(${IMG.wallpaper})`);
function show(...ids) { ['off', 'boot', 'lock', 'pass', 'home', 'app'].forEach(k => L(k).classList.toggle('hide', !ids.includes(k))); }

function tickStatus() {
  if (!S.phase) return;
  const m = nowMin();
  document.getElementById('stime').textContent = fmt(m, true);
  const b = document.getElementById('batt'); const lv = P().battery;
  b.querySelector('i').style.width = lv + '%'; b.classList.toggle('low', lv < 25);
  const lc = L('lock').querySelector('.clock');
  lc.querySelector('.d').textContent = P().dateLabel; lc.querySelector('.t').textContent = fmt(m, true);
  const hc = document.querySelector('#L_home .clk'); if (hc) hc.textContent = P().dateLabel + ' ' + fmt(m);
}
setInterval(tickStatus, 5000);

function toast(msg) {
  scr.querySelectorAll('.toast').forEach(t => t.remove());
  const t = h(`<div class="toast">${esc(msg)}</div>`); scr.appendChild(t); setTimeout(() => t.remove(), 1900);
}
function vibrate(ms = 600) { phoneEl.classList.add('buzz'); setTimeout(() => phoneEl.classList.remove('buzz'), ms); }
function alertBox({ title, text = '', ok = '확인', cancel = '취소', danger = false, onOk }) {
  const d = h(`<div class="dim"><div class="alert"><h4>${esc(title)}</h4>${text ? `<p>${esc(text)}</p>` : ''}<div class="btns">${cancel ? `<button class="c">${cancel}</button>` : ''}<button class="o ${danger ? 'danger' : 'strong'}">${ok}</button></div></div></div>`);
  scr.appendChild(d);
  d.querySelector('.o').onclick = () => { d.remove(); onOk && onOk(); };
  const c = d.querySelector('.c'); if (c) c.onclick = () => d.remove();
}

/* ═════════════ 데이터 초기화 ═════════════ */
function mkMsgs(rows, who) {
  return rows.map(r => r[0] === 'd' ? { k: 'date', text: r[1] } : { k: 'msg', from: r[0] === 'm' ? 'me' : who, time: r[1], text: r[2], unread: r[3] === 'unread', react: r[4] === 'check' ? '✔' : null });
}
function initData() {
  const K = (id, name, pf, rows, extra = {}) => S.chats[id] = Object.assign({ id, name, pf, msgs: mkMsgs(rows, id), unread: 0, kind: 'kakao' }, extra);
  K('dy', DATA.dyName, IMG.dyProfile, DATA.p1.dyChat);
  K('sakuya', '사쿠야', IMG.sakuyaProfile, DATA.sakuya);
  K('sion', '시온', IMG.sionProfile, DATA.sion);
  K('gumi', '구미bear', IMG.gumiProfile, DATA.gumi);
  DATA.friends.forEach(f => K(f.id, f.name, f.pf ? IMG[f.pf] : null, f.rows, { send: f.send }));
  K('wy', DATA.wyName, null, DATA.wyBlocked, { blocked: true });
  DATA.kakaoOrder.forEach((id, i) => { if (S.chats[id]) S.chats[id].lastOrder = 1000 - i; });
  S.sms.mom = { id: 'mom', name: '엄마', msgs: mkMsgs(DATA.mom, 'mom'), unread: 0 };
  S.sms.dad = { id: 'dad', name: '아빠', msgs: mkMsgs(DATA.dad, 'dad'), unread: 0 };
  S.calls = DATA.calls.map(c => ({ name: c[0], kind: c[1], time: c[2], dur: c[3] }));
  S.gallery = DATA.gallery.filter(g => g[3] !== 'post').map(g => ({ key: g[0], date: g[1], place: g[2], fav: true }));
  S.trash = DATA.trash.map(g => ({ key: g[0], date: g[1], place: g[2] }));
  // 1단계: 안 읽은 2개
  S.chats.dy.unread = S.chats.dy.msgs.filter(m => m.unread).length;
  S.notifs = DATA.p1.lockNotifs.map(n => ({ app: n[0], chat: n[1], title: n[2], body: n[3], time: n[4] }));
}

/* ═════════════ 시작 흐름 ═════════════ */
L('off').onclick = powerOn;
async function powerOn() {
  if (S.busy) return; S.busy = true;
  if (!S.phase) { initData(); S.phase = 1; S.clockBase = DATA.phase1.startMin; S.clockStart = Date.now(); }
  show('boot'); const bb = L('boot').querySelector('.bootbar'); bb.classList.remove('on');
  guideEl.textContent = '';
  await wait(700); bb.classList.add('on'); await wait(1900);
  S.on = true; statusEl.classList.remove('hide'); tickStatus();
  offBtn.hidden = false;
  showLock(true);
  S.busy = false;
}
offBtn.onclick = screenOff;
document.getElementById('sideBtn').onclick = () => { if (!S.on) powerOn(); else screenOff(); };

/* 잠금화면 */
function nIcon(app) {
  if (app === 'remind') return `<div class="nicon" style="background:#fff"><svg width="70%" height="70%" viewBox="0 0 24 24"><circle cx="5" cy="7" r="2" fill="#0a84ff"/><circle cx="5" cy="12" r="2" fill="#ff453a"/><circle cx="5" cy="17" r="2" fill="#ff9f0a"/><path d="M9 7h11M9 12h11M9 17h11" stroke="#c7c7cc" stroke-width="1.6"/></svg></div>`;
  const a = { kakao: APPICON.kakao, sms: APPICON.sms, call: APPICON.phone, insta: APPICON.insta, naver: APPICON.naver }[app] || APPICON.sms;
  return `<div class="nicon" style="background:${a[0]}">${a[1].replace('<svg', '<svg width="62%" height="62%"')}</div>`;
}
function nCard(n, drop) {
  return h(`<div class="ncard ${drop ? 'drop' : ''}">${nIcon(n.app)}<div class="nb"><div class="nt"><b>${esc(n.title)}</b><span>${esc(n.time)}</span></div><div class="nx">${esc(n.body)}</div></div></div>`);
}
let lockFlooding = false;
async function showLock(flood) {
  show('lock'); S.unlocked = false; homebar.classList.add('hide');
  const st = L('lock').querySelector('.nstack'); st.innerHTML = '';
  const hint = L('lock').querySelector('.lockhint'); hint.classList.remove('on');
  tickStatus();
  if (flood) {
    lockFlooding = true; guideEl.textContent = '알림이 오는 중…';
    phoneEl.classList.add('buzz');
    const list = S.notifs.slice().reverse();
    for (let i = 0; i < list.length; i++) {
      const left = list.length - i;
      const gap = left <= 7 ? 170 + (8 - left) * 90 : 130;
      if (left === 4) phoneEl.classList.remove('buzz');
      st.prepend(nCard(list[i], true));
      if (left === 2) vibrate(250);
      await wait(gap);
    }
    phoneEl.classList.remove('buzz');
    await wait(500);
    renderLockSummary(true);
    lockFlooding = false;
  } else renderLockSummary(false);
  hint.classList.add('on');
  guideEl.textContent = '잠금화면을 눌러서 열어 보세요';
}
function renderLockSummary(anim) {
  const st = L('lock').querySelector('.nstack'); st.innerHTML = '';
  const groups = {};
  S.notifs.forEach(n => { const k = n.chat || n.app + n.title; (groups[k] = groups[k] || []).push(n); });
  const keys = Object.keys(groups);
  const show3 = keys.slice(0, 3);
  show3.forEach((k, i) => {
    const g = groups[k]; const c = nCard(g[0], false);
    if (g.length > 1) { c.querySelector('.nx').textContent = g[0].body; c.querySelector('.nt b').textContent = `${g[0].title}  ·  ${g.length}개`; c.appendChild(h('<div></div>')); }
    if (anim) { c.classList.add('fade-in'); c.style.animationDelay = i * .25 + 's'; }
    st.appendChild(c);
  });
  const rest = S.notifs.length - show3.reduce((a, k) => a + groups[k].length, 0);
  if (rest > 0) { const m = h(`<div class="nmore ${anim ? 'fade-in' : ''}">알림 ${rest}개 더 보기</div>`); if (anim) m.style.animationDelay = '.8s'; st.appendChild(m); }
}
L('lock').onclick = () => { if (lockFlooding || S.busy) return; showPass(); };

/* 암호 */
let passBuf = '', passFails = 0, passCb = null;
function showPass(cb, overLayer) {
  passBuf = ''; passCb = cb || null;
  const el = L('pass');
  el.innerHTML = `<h3>암호 입력</h3><div class="dots">${'<i></i>'.repeat(DATA.passcode.length)}</div><div class="pmsg"></div><div class="phint"></div>
  <div class="pad">${[['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ']].map(k => `<button data-k="${k[0]}"><b>${k[0]}</b><small>${k[1]}</small></button>`).join('')}<button class="blank"></button><button data-k="0"><b>0</b></button><button class="blank pact" style="font-size:1em">취소</button></div>`;
  if (passFails >= 4) el.querySelector('.phint').textContent = '힌트: ' + DATA.hint;
  el.classList.remove('hide');
  if (!overLayer) show('lock', 'pass'); else el.style.zIndex = 50;
  el.querySelectorAll('[data-k]').forEach(b => b.onclick = e => { e.stopPropagation(); passKey(b.dataset.k); });
  el.querySelector('.pact').onclick = e => { e.stopPropagation(); passBuf ? passKey('del') : closePass(); };
  guideEl.textContent = '암호를 입력하세요 (키보드 숫자도 돼요)';
}
function closePass() { L('pass').classList.add('hide'); L('pass').style.zIndex = ''; const cb = passCb; passCb = null; if (!cb) showLock(false); }
function passKey(k) {
  const el = L('pass'); if (el.classList.contains('hide')) return;
  if (k === 'del') passBuf = passBuf.slice(0, -1); else if (passBuf.length < DATA.passcode.length) passBuf += k;
  el.querySelectorAll('.dots i').forEach((d, i) => d.classList.toggle('f', i < passBuf.length));
  const pa = el.querySelector('.pact'); if (pa) pa.textContent = passBuf ? '삭제' : '취소';
  if (passBuf.length === DATA.passcode.length) {
    if (passBuf === DATA.passcode) {
      setTimeout(() => { el.classList.add('hide'); el.style.zIndex = ''; const cb = passCb; passCb = null; passFails = 0; guideEl.textContent = ''; cb ? cb() : unlock(); }, 150);
    } else {
      passFails++;
      const dots = el.querySelector('.dots'); dots.classList.remove('shake'); void dots.offsetWidth; dots.classList.add('shake');
      el.querySelector('.pmsg').textContent = '암호가 맞지 않아요';
      if (passFails >= 4) el.querySelector('.phint').textContent = '힌트: ' + DATA.hint;
      setTimeout(() => { passBuf = ''; el.querySelectorAll('.dots i').forEach(d => d.classList.remove('f')); const pa = el.querySelector('.pact'); if (pa) pa.textContent = '취소'; }, 380);
    }
  }
}
document.addEventListener('keydown', e => {
  if (L('pass').classList.contains('hide')) return;
  if (/^[0-9]$/.test(e.key)) passKey(e.key); else if (e.key === 'Backspace') passKey('del'); else if (e.key === 'Escape') closePass();
});

/* 잠금 해제 */
function unlock() {
  S.unlocked = true; homebar.classList.remove('hide');
  renderHome(); show('home');
  guideEl.textContent = '';
  if (S.phase === 1 && !S.p1Started && !S.hintShown) { S.hintShown = true; const remind = () => { if (!S.insta.story && S.app !== 'insta' && S.unlocked) { clearNotifs('storyHint'); banner({ app: 'remind', chat: 'storyHint', title: '미리 알림', body: '대영이 보고 싶은데 스토리나 올릴까?' }); } }; setInterval(remind, 90000); T(() => { if (!S.insta.story && S.app !== 'insta') { clearNotifs('storyHint'); banner({ app: 'remind', chat: 'storyHint', title: '미리 알림', body: '대영이 보고 싶은데 스토리나 올릴까?' }); } }, 1500); }
  if (S.phase === 2 && S.story.lastSent && !S.story.lastRead) { /* 창밖 카톡 확인 후 */ }
  if (S.phase === 2 && S.story.lastSent && !S.story.postReady) preparePost();
}

/* 화면 끄기 */
async function screenOff() {
  if (!S.on || S.busy || S.callActive) return;
  S.busy = true; offBtn.hidden = true;
  const sh = h('<div class="layer" style="background:#000;z-index:96;opacity:0;transition:opacity .35s"></div>'); scr.appendChild(sh);
  requestAnimationFrame(() => sh.style.opacity = 1); await wait(450);
  closeApp(true); showLock(false); await wait(700);
  sh.style.opacity = 0; await wait(380); sh.remove();
  offBtn.hidden = false; S.busy = false;
  guideEl.textContent = '잠금화면을 눌러서 열어 보세요';
  if (S.phase === 2 && S.story.call2 && !S.story.lastSent && !S.wy.chosenWy) {
    S.story.lastSent = true;
    T(() => { addIncoming('dy', sp(DATA.story.lastKakao), { noTyping: true }); }, 1600);
  }
}

/* ═════════════ 홈 화면 ═════════════ */
function badgeOf(app) {
  if (app === 'kakao') return Object.values(S.chats).filter(c => !c.blocked).reduce((a, c) => a + c.unread, 0);
  if (app === 'sms') return Object.values(S.sms).reduce((a, c) => a + c.unread, 0);
  if (app === 'phone') return S.missedUnseen;
  if (app === 'insta') return S.insta.dmUnread + (S.story.postReady && !S.story.posted ? 1 : 0);
  return 0;
}
function appIcon(k) {
  const a = APPICON[k]; let inner = a[1];
  if (k === 'cal') { const d = S.phase === 2 ? 1 : 30; inner = `<div style="display:flex;flex-direction:column;align-items:center;color:#111;line-height:1"><small style="color:#ff3b30;font-size:.62em;font-weight:700">${S.phase === 2 ? '화요일' : '월요일'}</small><b style="font-size:1.7em;font-weight:400">${d}</b></div>`; }
  const b = badgeOf(k);
  return `<div class="app" data-app="${k}"><div class="ico" style="background:${a[0]}">${inner}${b ? `<span class="badge">${b}</span>` : ''}</div><span>${a[2]}</span></div>`;
}
function renderHome() {
  const w = weatherNow(); const p = P();
  const cls = S.phase === 1 ? 'night' : (S.weatherCleared ? 'sunny' : '');
  const el = L('home');
  el.innerHTML = `<div class="wall" style="background-image:url(${IMG.wallpaper})"></div>
  <div class="widgets">
    <div class="wg weather ${cls}" id="wgW"><div class="place">${esc(w.place)}</div><div class="temp">${esc(w.temp)}</div>
      ${S.phase === 1 ? '<div class="moon"></div>' : `<div class="sun ${S.weatherCleared ? 'up' : ''}"></div><div class="cloud ${S.weatherCleared ? 'away' : ''}"></div>`}
      <div class="sky">${esc(w.sky)}</div><div class="clk">${esc(p.dateLabel)}</div></div>
    <div class="wg dday"><div class="heart" id="heart"><svg viewBox="0 0 32 29"><path fill="#ff4d6d" d="M16 29s-1-.6-2.5-1.8C7.6 22.3 0 16.2 0 8.9 0 4 3.6 0 8.4 0c3 0 5.6 1.6 7.6 4.1C18 1.6 20.6 0 23.6 0 28.4 0 32 4 32 8.9c0 7.3-7.6 13.4-13.5 18.3C17 28.4 16 29 16 29z"/></svg><b id="ddayNum">${S.reunionGone ? '' : p.dday}</b></div><small>우리 만난 지</small><small>${DATA.anniversaryStart}</small></div>
  </div>
  <div class="apps">${['map', 'naver', 'memo', 'gallery', 'cal', 'insta'].map(appIcon).join('')}</div>
  <div class="dock">${['sms', 'kakao', 'phone'].map(appIcon).join('')}<div></div></div>`;
  // 인스타는 2줄째 6번째 → 순서: 지도 네이버 메모 사진 / 캘린더 인스타 + 독: 메시지 카톡 전화
  el.querySelectorAll('[data-app]').forEach(a => a.onclick = () => openApp(a.dataset.app));
  const dock = el.querySelector('.dock'); dock.lastElementChild.remove(); dock.style.gridTemplateColumns = 'repeat(3,1fr)';
}
function refreshBadges() {
  if (!L('home').classList.contains('hide') || true) {
    L('home').querySelectorAll('[data-app]').forEach(a => {
      const b = badgeOf(a.dataset.app); let el = a.querySelector('.badge');
      if (b) { if (!el) { el = h('<span class="badge"></span>'); a.querySelector('.ico').appendChild(el); } el.textContent = b; } else if (el) el.remove();
    });
  }
}
homebar.onclick = () => { if (S.callActive) return; closeApp(); };

/* ═════════════ 앱 공통 ═════════════ */
function openApp(name, arg) {
  if (S.busy) return;
  const el = L('app'); el.innerHTML = ''; el.classList.remove('hide');
  S.app = name; S.view = null;
  const v = h('<div class="layer appv enter"></div>'); el.appendChild(v);
  APPS[name](v, arg);
  homebar.classList.remove('dark');
}
function closeApp(silent) {
  L('app').classList.add('hide'); L('app').innerHTML = ''; S.app = null; S.view = null; S.openChat = null;
  if (!silent && S.unlocked) { renderHome(); show('home'); }
}
const topBar = (title, back = '', act = '') => `<div class="top">${back ? `<button class="back">${ICON.back}${esc(back)}</button>` : '<span style="min-width:2.5em"></span>'}<h2>${title}</h2><span class="act">${act}</span></div>`;

/* 알림 배너 */
let bannerT;
function banner(n) {
  const b = document.getElementById('banner');
  b.innerHTML = `${nIcon(n.app)}<div class="nb" style="flex:1;min-width:0"><div class="nt" style="display:flex;justify-content:space-between;font-size:.85em"><b>${esc(n.title)}</b><span style="color:#aaa;font-size:.9em">지금</span></div><div style="font-size:.85em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(n.body)}</div></div>`;
  b.classList.add('on'); clearTimeout(bannerT); bannerT = setTimeout(() => b.classList.remove('on'), 3400);
  b.onclick = () => { b.classList.remove('on'); if (!S.unlocked) return; if (n.app === 'kakao') openApp('kakao', n.chat); else if (n.app === 'sms') openApp('sms', n.chat); else if (n.app === 'insta') openApp('insta', n.chat); else if (n.app === 'remind') { clearNotifs('storyHint'); openApp('insta', S.insta.story ? null : 'story'); } };
}
function notify(n) {
  n.time = n.time || fmt(nowMin());
  if (!S.on) { S.notifs.unshift(n); return; }
  if (!S.unlocked) { S.notifs.unshift(n); if (L('lock').classList.contains('hide') === false && !lockFlooding) { const st = L('lock').querySelector('.nstack'); st.prepend(nCard(n, true)); } return; }
  if (S.app === n.app && S.openChat === n.chat) return;
  S.notifs.unshift(n); banner(n);
}
function clearNotifs(chat) { S.notifs = S.notifs.filter(n => n.chat !== chat); }

/* ═════════════ 카톡 ═════════════ */
const APPS = {};
APPS.kakao = (v, chatId) => {
  if (chatId) return openRoom(v, chatId);
  v.className = 'layer appv kk'; S.openChat = null;
  const list = Object.values(S.chats).filter(c => !c.blocked);
  list.sort((a, b) => (b.lastOrder || 0) - (a.lastOrder || 0));
  const blocked = Object.values(S.chats).filter(c => c.blocked);
  v.innerHTML = `${topBar('채팅', '', '<svg viewBox="0 0 24 24" style="width:1.35em;height:1.35em;fill:none;stroke:#fff;stroke-width:1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>')}<div class="scroll kklist">${list.map(c => {
    const last = [...c.msgs].reverse().find(m => m.k === 'msg'); const pv = last ? (last.type === 'img' ? '사진' : last.type === 'loc' ? '위치' : last.del ? '삭제된 메시지입니다.' : last.text) : '';
    return `<div class="row" data-c="${c.id}"><div class="av ${c.pf ? '' : 'defpf'}" style="${c.pf ? `background-image:url(${c.pf})` : ''}"></div><div class="rb"><div class="rt"><b>${esc(c.name)}</b><span>${last ? esc(last.time) : ''}</span></div><div class="rp">${esc(pv)}</div></div>${c.unread ? `<span class="ub">${c.unread}</span>` : ''}</div>`;
  }).join('')}${blocked.map(c => { const last = [...c.msgs].reverse().find(m => m.k === 'msg'); return `<div class="row" data-c="${c.id}"><div class="av defpf"></div><div class="rb"><div class="rt"><b>(차단한 사용자)</b><span>${last ? esc(last.time) : ''}</span></div><div class="rp">${last ? esc(last.text) : ''}</div></div></div>`; }).join('')}</div>`;
  v.querySelectorAll('[data-c]').forEach(r => r.onclick = () => openRoom(v, r.dataset.c));
  v.querySelector('.act').onclick = () => kakaoSettings(v);
};

/* 카톡 설정 */
const KSET = { '알림': [['새 메시지 알림', 1], ['알림음', 1], ['진동', 1], ['미리보기', 1], ['방해금지 시간대', 0]], '화면': [['다크 모드', 1], ['글자 크게', 0], ['채팅방 배경 기본', 1]], '개인/보안': [['화면 잠금', 0], ['기기 연결 알림', 1], ['로그인 알림', 1]], '채팅': [['입력 중 표시', 1], ['사진 자동 저장', 0], ['동영상 자동 재생', 1]], '통화': [['보이스톡 수신', 1], ['통화 연결음', 1]] };
function kakaoSettings(v) {
  const main = () => {
    v.className = 'layer appv kk';
    const items = [['공지사항', 'info'], ['알림', 'g'], ['화면', 'g'], ['테마', 'theme'], ['개인/보안', 'g'], ['친구', 'friend'], ['채팅', 'g'], ['통화', 'g'], ['실험실', 'info'], ['버전 정보', 'ver']];
    v.innerHTML = `${topBar('설정', ' ', '')}<div class="scroll"><div class="kset">${items.map(([t, k]) => `<div class="ksrow" data-k="${k}" data-t="${t}"><span>${t}</span><i>›</i></div>`).join('')}</div></div>`;
    v.querySelector('.back').onclick = () => APPS.kakao(v);
    v.querySelectorAll('.ksrow').forEach(r => r.onclick = () => {
      const k = r.dataset.k, t = r.dataset.t;
      if (k === 'g') group(t); else if (k === 'friend') friend(); else if (k === 'ver') sub('버전 정보', '<div class="ksnote">현재 버전 11.9.0<br>최신 버전입니다.</div>');
      else if (k === 'theme') sub('테마', '<div class="ksrow"><span>기본 테마</span><i style="color:#fee500">✓</i></div><div class="ksrow"><span>다크 테마</span><i></i></div>');
      else sub(t, `<div class="ksnote">새로운 ${t}이(가) 없습니다.</div>`);
    });
  };
  const sub = (title, html, back = main) => { v.innerHTML = `${topBar(esc(title), ' ', '')}<div class="scroll"><div class="kset">${html}</div></div>`; v.querySelector('.back').onclick = back; };
  const group = t => {
    sub(t, KSET[t].map((x, i) => `<div class="ksrow"><span>${x[0]}</span><button class="tg ${x[1] ? 'on' : ''}" data-i="${i}"><b></b></button></div>`).join(''));
    v.querySelectorAll('.tg').forEach(b => b.onclick = () => { const it = KSET[t][+b.dataset.i]; it[1] = it[1] ? 0 : 1; b.classList.toggle('on', !!it[1]); });
  };
  const friend = () => {
    sub('친구', `<div class="ksrow"><span>자동 친구 추가</span><button class="tg on" id="af"><b></b></button></div><div class="ksrow" data-f="hide"><span>숨김친구 관리</span><i>›</i></div><div class="ksrow" data-f="block"><span>차단친구 관리</span><i>›</i></div><div class="ksrow"><span>친구 이름 동기화</span><i>›</i></div>`);
    v.querySelector('#af').onclick = e => e.currentTarget.classList.toggle('on');
    v.querySelector('[data-f=hide]').onclick = () => sub('숨김친구 관리', '<div class="ksnote">숨김친구가 없습니다.</div>', friend);
    v.querySelector('[data-f=block]').onclick = blocked;
  };
  const blocked = () => {
    const c = S.chats.wy;
    sub('차단친구 관리', c.blocked ? `<div class="ksnote" style="text-align:left;padding-bottom:.3em">차단한 친구 1</div><div class="ksrow"><div class="av defpf" style="width:2.6em;height:2.6em;border-radius:38%;flex:none"></div><span style="flex:1;margin-left:.7em">${esc(DATA.wyName)}</span><button class="ksbtn" id="mng">관리</button></div>` : '<div class="ksnote">차단한 친구가 없습니다.</div>', friend);
    const m = v.querySelector('#mng');
    if (m) m.onclick = () => {
      if (S.wy.chosenDy) { toast('지금은 차단을 해제할 수 없어요'); return; }
      alertBox({ title: `${DATA.wyName}님을 차단 해제할까요?`, text: '차단을 해제하면 메시지를 주고받을 수 있어요.', ok: '차단 해제', onOk: () => { unblockWy(v); } });
    };
  };
  main();
}

function openRoom(v, id) {
  const c = S.chats[id]; S.openChat = id; S.view = 'room';
  v.className = 'layer appv room' + (c.blocked ? ' blocked' : '');
  const pf = c.blocked ? null : (id === 'wy' && !c.blocked ? IMG.wyProfile : c.pf);
  v.innerHTML = `${topBar(esc(c.blocked ? '(차단한 사용자)' : c.name), ' ', id === 'dy' ? ICON.phone.replace('<svg', '<svg style="width:1.3em;height:1.3em;fill:#111"') : '')}
   ${c.blocked ? `<div class="blockbar"><span>차단한 사용자입니다. 메시지를 보낼 수 없어요.</span></div>` : ''}
   <div class="scroll" id="msgScroll"><div class="msgs" id="msgs"></div></div>
   <div class="plusmenu hide" id="plusMenu"><button data-p="album"><i style="background:#6cc070">▦</i>앨범</button><button data-p="cam"><i style="background:#5aa0e6">◉</i>카메라</button><button data-p="loc"><i style="background:#3cb3a0">⌖</i>위치</button></div>
   <div class="inbar ${c.blocked ? 'locked' : ''}" id="inbar"><button class="plus" id="plusBtn">+</button><input id="inp" placeholder="${c.blocked ? '차단한 사용자입니다' : '메시지 입력'}" ${c.blocked ? 'disabled' : ''} enterkeyhint="send"><button class="send" id="sendBtn">전송</button></div>`;
  v.querySelector('.back').onclick = () => { S.openChat = null; APPS.kakao(v); };
  if (id === 'dy') v.querySelector('.act').onclick = () => placeCall('dy');
  const box = v.querySelector('#msgs');
  renderMsgs(box, c);
  scrollEnd();
  c.unread = 0; c.msgs.forEach(m => m.unread = false); clearNotifs(id); refreshBadges();
  const inp = v.querySelector('#inp');
  const send = () => { const t = inp.value.trim(); if (!t || inp.disabled) return; inp.value = ''; userSend(id, t); };
  v.querySelector('#sendBtn').onclick = send;
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(); } });
  v.querySelector('#plusBtn').onclick = () => { if (c.blocked) return; v.querySelector('#plusMenu').classList.toggle('hide'); scrollEnd(true); };
  v.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
    v.querySelector('#plusMenu').classList.add('hide');
    if (b.dataset.p === 'loc') shareLocation(id); else toast(b.dataset.p === 'album' ? '지금은 사진을 보낼 수 없어요' : '카메라를 열 수 없어요');
  });
  if (c.blocked && v.querySelector('#unblk')) v.querySelector('#unblk').onclick = () => alertBox({ title: `${c.name}님을 차단 해제할까요?`, text: '차단을 해제하면 메시지를 주고받을 수 있어요.', ok: '차단 해제', onOk: () => unblockWy(v) });
  updateInputLock();
  updatePlusGlow();
  if (id === 'dy') onDyRoomOpen();
}
function updateInputLock() {
  const v = L('app'); const inbar = v.querySelector('#inbar'); if (!inbar || !S.openChat) return;
  const c = S.chats[S.openChat]; const lock = c.blocked || c.send === 'no' || (S.openChat === 'dy' && (!S.story.inputOpen || S.callActive)) || S.ended;
  inbar.classList.toggle('locked', lock); const inp = inbar.querySelector('input'); inp.disabled = lock;
  if (!c.blocked) inp.placeholder = c.send === 'no' ? '메시지를 보낼 수 없어요' : lock ? '잠시만요…' : '메시지 입력';
}
function updatePlusGlow() { const b = L('app').querySelector('#plusBtn'); if (b) b.classList.toggle('glow', S.openChat === 'dy' && S.story.locAsked && !S.story.locShared); }
function scrollEnd(force) {
  const s = L('app').querySelector('#msgScroll'); if (!s) return;
  if (!s.dataset.watch) { s.dataset.watch = 1; s.addEventListener('scroll', () => { s.dataset.bottom = (s.scrollHeight - s.scrollTop - s.clientHeight < 90) ? 1 : 0; }, { passive: true }); force = true; }
  if (force || s.dataset.bottom !== '0') requestAnimationFrame(() => { s.scrollTop = s.scrollHeight; s.dataset.bottom = 1; });
}

function msgEl(c, m, prev, next) {
  if (m.k === 'date') return h(`<div class="dsep">${esc(m.text)}</div>`);
  const mine = m.from === 'me';
  const sameUpPrev = prev && prev.k === 'msg' && prev.from === m.from;
  const sameNext = next && next.k === 'msg' && next.from === m.from && next.time === m.time;
  let body;
  if (m.del) body = `<div class="bub del">삭제된 메시지입니다.</div>`;
  else if (m.type === 'img') body = `<div class="bub img"><img src="${IMG[m.img]}" alt=""></div>`;
  else if (m.type === 'loc') body = `<div class="locbub"><div class="locmap"><i></i></div><p><b>위치 공유</b><br>${esc(DATA.here[0])}</p></div>`;
  else body = `<div class="bub">${esc(m.text)}${m.react ? `<span class="react">${m.react === 'check' ? '✔' : m.react}</span>` : ''}</div>`;
  const oneMine = mine && c.send === 'unread' && m.live ? '<span class="one">1</span>' : '';
  const one = c.id === 'wy' && !mine && ((c.blocked && !c.everUnblocked) || (S.wyFade && !m.afterUnblock)) ? `<span class="one ${c.blocked ? '' : 'gone'}">1</span>` : '';
  const time = sameNext ? (oneMine ? `<span class="mtime">${oneMine}</span>` : '') : `<span class="mtime">${one}${oneMine}${esc(m.time)}</span>`;
  const pf = c.blocked ? null : (c.id === 'wy' ? IMG.wyProfile : c.pf);
  const head = !mine && !sameUpPrev; const shownName = c.blocked ? '(차단한 사용자)' : c.name;
  const el = h(`<div class="mline ${mine ? 'mine' : ''} ${sameUpPrev ? '' : 'newgrp'}">${mine ? '' : (head ? `<div class="pf ${pf ? '' : 'defpf'}" style="${pf ? `background-image:url(${pf})` : ''}"></div>` : '<div class="pfsp"></div>')}<div class="mcol">${head ? `<div class="mname">${esc(shownName)}</div>` : ''}<div class="bwrap">${body}${time}</div></div></div>`);
  return el;
}
function renderMsgs(box, c) {
  box.innerHTML = '';
  c.msgs.forEach((m, i) => box.appendChild(msgEl(c, m, c.msgs[i - 1], c.msgs[i + 1])));
}
function pushMsg(id, m, store = S.chats) {
  const c = store[id]; const prev = c.msgs[c.msgs.length - 1];
  c.msgs.push(m); c.lastOrder = Date.now();
  const v = L('app');
  if (store === S.chats && S.app === 'kakao' && S.openChat === id) {
    const box = v.querySelector('#msgs');
    // 앞 말풍선 시간 정리
    if (prev && prev.k === 'msg' && prev.from === m.from && prev.time === m.time) { const last = box.lastElementChild; const t = last && last.querySelector('.mtime'); if (t) t.remove(); }
    box.appendChild(msgEl(c, m, prev, null)); scrollEnd(m.from === 'me'); return true;
  }
  if (store === S.sms && S.app === 'sms' && S.openChat === id) { const box = v.querySelector('#msgs'); box.appendChild(smsEl(m, c, prev)); scrollEnd(); return true; }
  return false;
}
function showTyping(id) {
  if (!(S.app === 'kakao' && S.openChat === id)) return null;
  const c = S.chats[id]; const pf = id === 'wy' ? IMG.wyProfile : c.pf;
  const t = h(`<div class="mline typing newgrp"><div class="pf" style="${pf ? `background-image:url(${pf})` : ''}"></div><div class="mcol"><div class="bwrap"><div class="bub"><i></i><i></i><i></i></div></div></div></div>`);
  L('app').querySelector('#msgs').appendChild(t); scrollEnd(); return t;
}
/* 상대가 보내는 메시지 (줄 여러 개, 순서대로) */
async function addIncoming(id, lines, opt = {}) {
  const c = S.chats[id];
  for (const raw of lines) {
    const viewing = S.app === 'kakao' && S.openChat === id && S.unlocked;
    let typ = null;
    if (!opt.noTyping && viewing) { typ = showTyping(id); await wait(opt.fast ? rnd(1600, 2400) : rnd(2000, 3000)); typ && typ.remove(); }
    else await wait(opt.fast ? rnd(1600, 2400) : rnd(2000, 3000));
    const m = { k: 'msg', from: id, time: fmt(nowMin()) };
    if (raw.startsWith('@')) { m.type = 'img'; m.img = raw.slice(1) === 'selfie' ? 'selfie' : raw.slice(1); m.text = '사진'; }
    else m.text = raw;
    const shown = pushMsg(id, m) && S.unlocked;
    if (!shown) {
      if (!c.blocked) { c.unread++; m.unread = true; notify({ app: 'kakao', chat: id, title: c.name, body: m.type === 'img' ? '사진을 보냈습니다.' : m.text }); }
      refreshBadges();
    }
  }
}

/* 내가 보내는 메시지 */
function userSend(id, text) {
  const m = { k: 'msg', from: 'me', time: fmt(nowMin()), text, live: true };
  pushMsg(id, m);
  if (id === 'dy') onUserToDy(text);
  else if (id === 'wy') onUserToWy(text);
  else if (id === 'gumi') { S.gumiK = (S.gumiK || 0); const g = /미지/.test(text) ? DATA.mijiName : DATA.gumiKakao[S.gumiK++ % DATA.gumiKakao.length]; T(() => addIncoming('gumi', [g]), 1200); }
  else if (S.chats[id] && S.chats[id].send === 'unread') { /* 안 읽음 */ }
  else if (id === 'sakuya') { T(() => addIncoming('sakuya', S.phase === 2 ? ['ㅋㅋㅋ 형한테 전화해봐', '내가 말했다고 하지 마ㅋㅋ'] : ['ㅋㅋㅋ', '형 지금 숙소에서 너 얘기만 해']), 1300); }
  else if (id === 'sion') { T(() => addIncoming('sion', ['ㅋㅋㅋ 대영이 좀 살려줘']), 1300); }
}

/* ═════════════ 문장 이해 엔진 ═════════════ */
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', JONG = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
function jamo(s) { let o = ''; for (const ch of s) { const c = ch.charCodeAt(0) - 0xac00; if (c >= 0 && c < 11172) { o += CHO[Math.floor(c / 588)] + JUNG[Math.floor((c % 588) / 28)] + (c % 28 ? JONG[c % 28] : ''); } else o += ch; } return o; }
const VARIANTS = [['ㅅㄹㅎ', '사랑해'], ['ㅂㄱㅅㅍ', '보고싶어'], ['ㅁㅇ', '미안'], ['ㄱㅁ', '고마워'], ['ㅈㅈ', '잘자'], ['ㅎㅇ', '안녕'],
  ['머해', '뭐해'], ['모해', '뭐해'], ['뭐함', '뭐해'], ['뭐하냐', '뭐해'], ['머하뮤', '뭐해'], ['뭐하는중', '뭐해'], ['보구시퍼', '보고싶어'], ['보고시퍼', '보고싶어'], ['보고파', '보고싶어'], ['보고십어', '보고싶어'], ['보고싶당', '보고싶어'],
  ['싸랑', '사랑'], ['샤랑', '사랑'], ['사랑혀', '사랑해'], ['사랑함', '사랑해'], ['사랑헤', '사랑해'], ['조아', '좋아'], ['오빵', '오빠'], ['옵빠', '오빠'], ['오빠야', '오빠'], ['잘쟈', '잘자'], ['굿밤', '잘자'], ['굿나잇', '잘자'],
  ['미아내', '미안해'], ['기여워', '귀여워'], ['기엽', '귀엽'], ['배곺', '배고프'], ['땡큐', '고마워'], ['안뇽', '안녕'], ['바부', '바보'], ['조려', '졸려'], ['헤어질래', '헤어지자'], ['잘쟁', '잘자'], ['잘장', '잘자'], ['머행', '뭐해'], ['모행', '뭐해']];
const JONG_O_BASE = new Set('해어아자워파퍼지네요게래줘봐져려'.split(''));
function normalize(s) {
  s = s.toLowerCase().replace(/[~!.,…·"'“”‘’^]+/g, ' ');
  s = s.replace(/(.)\1{2,}/g, '$1$1');            // 늘인 글자
  s = s.split(/\s+/).map(w => {
    w = w.replace(/(용|욤|띠|쪄|당)$/, m => (m === '당' ? '다' : '')) || w;
    const last = w.slice(-1), c = last.charCodeAt(0) - 0xac00;
    if (c >= 0 && c < 11172 && c % 28 === 21) { const base = String.fromCharCode(0xac00 + c - 21); if (JONG_O_BASE.has(base) && w.length >= 2) w = w.slice(0, -1) + base; }
    return w;
  }).join(' ');
  for (const [a, b] of VARIANTS) s = s.split(a).join(b);
  return s.replace(/\s+/g, ' ').trim();
}
const compact = s => s.replace(/[\s?？]/g, '');
function grams(s) { const j = jamo(s); const g = []; for (let i = 0; i < j.length - 1; i++) g.push(j.slice(i, i + 2)); return g; }
function dice(a, b) {
  const A = grams(a), B = grams(b); if (!A.length || !B.length) return a === b ? 1 : 0;
  const m = new Map(); A.forEach(x => m.set(x, (m.get(x) || 0) + 1)); let hit = 0;
  B.forEach(x => { const n = m.get(x); if (n) { hit++; m.set(x, n - 1); } }); return 2 * hit / (A.length + B.length);
}
const INTENT_EX = Object.fromEntries(Object.entries(INTENTS).map(([k, v]) => [k, v.split('|').map(x => compact(normalize(x)))]));
function classify(raw, table, who) {
  const n = normalize(raw), c = compact(n), q = /[?？]|냐$|니$|까$|어\?|해\?/.test(raw.trim());
  const has = k => k in table;
  // 규칙: 뜻이 갈리는 문장
  if (/최재희/.test(c) && has('jaeheeFull')) return 'jaeheeFull';
  if (/재희/.test(c) && has('jaehee')) return 'jaehee';
  if (/^[ㅋㅎ]+$/.test(c)) return has('laugh') ? 'laugh' : 'other';
  if (/^[ㅠㅜ]+$/.test(c)) return has('cry') ? 'cry' : 'other';
  if (S.lastIntent[who] === 'sleep' && /(그런|그)뜻|그런의미|그런거아니|그런말아니|오해/.test(c) && has('notThat')) return 'notThat';
  if (/(안|않|싫어|하지마|그만)/.test(c) && /보고싶/.test(c) && has('notMiss')) return 'notMiss';
  if (/(좋아하지마|안좋아|좋아하지않|싫어졌)/.test(c) && has('notLike')) return 'notLike';
  if (/설레|설렘|설렌/.test(c) && (q || /설레냐|설레니/.test(c)) && has('flutterQ')) return 'flutterQ';
  if (/얼마나|얼마만큼/.test(c) && /좋아|사랑/.test(c)) return has('howMuch') ? 'howMuch' : 'likeQ';
  if (/왜|어디가/.test(c) && /좋아/.test(c) && has('whyLike')) return 'whyLike';
  if (/좋아/.test(c) && !/사랑/.test(c)) {
    const asking = q || /^너나|^나좋아|아직나|나를좋아|좋아하냐|좋아하긴|좋아해\?/.test(c) || /좋아하냐|좋아하니|좋아해\?/.test(raw);
    if (asking && has('likeQ')) return 'likeQ';
    if (!asking && has('likeMe') && /좋아해|좋아$|좋아좋아|너좋아|오빠좋아|좋다고/.test(c)) return 'likeMe';
  }
  let best = 'other', bs = 0;
  for (const [k, exs] of Object.entries(INTENT_EX)) {
    if (!has(k) || k === 'flutterQ') continue;
    for (const e of exs) {
      if (!e) continue;
      let s = dice(c, e);
      if (e.length >= 2 && c.includes(e)) s = Math.max(s, .62 + .38 * (e.length / c.length));
      else if (c.length >= 2 && e.includes(c) && c.length / e.length >= .6) s = Math.max(s, .55 + .3 * (c.length / e.length));
      if (s > bs + 1e-9) { bs = s; best = k; }
    }
  }
  if (bs < .5) return q && has('question') ? 'question' : 'other';
  return best;
}
function pickReply(who, table, intent) {
  let entry = table[intent] || table.other;
  if (entry && !Array.isArray(entry)) entry = S.phase === 2 ? entry.p2 : entry.p1;
  const st = S.replyState[who][intent] = S.replyState[who][intent] || { first: false, used: [] };
  const first = sp(entry[0]), more = sp(entry[1]);
  if (!st.first && first.length) { st.first = true; return first; }
  let pool = more.filter(x => !st.used.includes(x)); if (!pool.length) { st.used = []; pool = more.slice(); }
  if (!pool.length) return first;
  const n = Math.min(pool.length, Math.random() < .55 ? 1 : 2); const out = [];
  for (let i = 0; i < n; i++) { const x = pool.splice(Math.floor(Math.random() * pool.length), 1)[0]; out.push(x); st.used.push(x); }
  return out;
}

/* ═════════════ 대영과 대화 ═════════════ */
let dyQueue = Promise.resolve(), dySilentT = null;
function onUserToDy(text) {
  const intent = classify(text, REPLY_DY, 'dy');
  let lines;
  if (intent === 'photo') { lines = S.selfieSent ? sp(SELFIE_AGAIN) : pickReply('dy', REPLY_DY, 'photo'); S.selfieSent++; }
  else lines = pickReply('dy', REPLY_DY, intent);
  if (/오빠|오빵|옵빠/.test(text) && intent !== 'oppa' && !S.oppaExtraDone) { S.oppaExtraDone = true; lines = lines.concat(sp(OPPA_EXTRA)); }
  S.lastIntent.dy = intent;
  dyQueue = dyQueue.then(() => wait(rnd(500, 1000))).then(() => addIncoming('dy', lines));
  // 100일: 첫 답장 뒤 전화
  if (S.phase === 2 && S.story.awaitReply) { S.story.awaitReply = false; clearTimeout(dySilentT); dyQueue = dyQueue.then(() => wait(800)).then(() => addIncoming('dy', sp(DATA.story.beforeCall))).then(() => wait(1400)).then(() => incomingCall('call1')); }
}

/* ═════════════ 우영과 대화 ═════════════ */
let wyQueue = Promise.resolve();
async function unblockWy(v) {
  const c = S.chats.wy; c.blocked = false; c.everUnblocked = true; S.wy.blocked = false; c.pf = IMG.wyProfile;
  S.wyFade = true; v.className = 'layer appv'; openRoom(v, 'wy'); S.wyFade = false; c.msgs.forEach(m => m.afterUnblock = true);
  toast('차단을 해제했어요');
  await wait(1500);
  wyQueue = wyQueue.then(() => addIncoming('wy', sp(DATA.wyUnblock), { fast: true }));
}
function onUserToWy(text) {
  S.wy.count++;
  const intent = classify(text, REPLY_WY, 'wy');
  S.lastIntent.wy = intent;
  const lines = pickReply('wy', REPLY_WY, intent);
  wyQueue = wyQueue.then(() => wait(rnd(600, 1100))).then(() => addIncoming('wy', lines)).then(() => {
    checkAnxiety();
    if (S.wy.count > DATA.confessAt && !S.wy.confessed && !S.ended && !S.callActive) { S.wy.confessed = true; return wait(1400).then(() => addIncoming('wy', sp(DATA.confess))).then(() => wait(900)).then(showChoice); }
  });
}
function checkAnxiety(force) {
  const st = DATA.anxiety;
  while (S.wy.anxietyIdx < st.length && (force || S.wy.count >= st[S.wy.anxietyIdx][0])) {
    const lines = sp(st[S.wy.anxietyIdx][1]); S.wy.anxietyIdx++;
    T(() => addIncoming('dy', lines), 2500);
    if (force) break;
  }
}
function showChoice() {
  if (S.ended) return;
  const d = h(`<div class="dim"><div class="choice"><h4>려원의 선택</h4><p>우영이 다시 만나자고 해요.<br>누구에게 갈까요? (되돌릴 수 없어요)</p><div class="opts"><button data-w="wy"><div class="pf" style="background-image:url(${IMG.wyProfile})"></div>${esc(DATA.wyName)}</button><button data-w="dy"><div class="pf" style="background-image:url(${IMG.dyProfile})"></div>${esc(DATA.dyName)}</button></div></div></div>`);
  scr.appendChild(d);
  d.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { d.remove(); b.dataset.w === 'wy' ? chooseWy() : chooseDy(); });
}
async function chooseWy() {
  S.wy.chosenWy = true; S.story.inputOpen = false; updateInputLock();
  await wait(1200);
  incomingCall(S.phase === 2 ? 'reunion100' : 'reunion99');
}
async function chooseDy() {
  S.wy.chosenDy = true;
  await addIncoming('wy', sp(DATA.chooseDyWy));
  await wait(1200);
  const c = S.chats.wy; c.blocked = true; S.wy.blocked = true;
  if (S.app === 'kakao' && S.openChat === 'wy') openRoom(L('app').firstElementChild, 'wy');
  toast(`${DATA.wyName}님을 차단했어요`);
  await wait(1500);
  await addIncoming('dy', sp(DATA.chooseDyDy));
}

/* ═════════════ 1단계(99일) ═════════════ */
function startPhase1() {
  S.p1Started = true; S.p1Start = Date.now();
  DATA.p1.dyTimed.forEach(([sec, txt]) => T(() => { if (!S.ended && S.phase === 1) dyQueue = dyQueue.then(() => addIncoming('dy', sp(txt))); }, sec * 1000));
  T(tryTransition, DATA.phase1Seconds * 1000);
}
function tryTransition() {
  if (S.ended || S.phase !== 1) return;
  if (S.callActive || scr.querySelector('.dim') || S.wy.chosenWy) { T(tryTransition, 4000); return; }
  dayTransition();
}
async function dayTransition() {
  S.busy = true; S.transitioning = true;
  const dd = h('<div class="dimdown"></div>'); scr.appendChild(dd); requestAnimationFrame(() => dd.classList.add('on'));
  // 시계 빠르게
  const from = nowMin(), to = 23 * 60 + 59; let cur = from;
  await new Promise(r => { const it = setInterval(() => { cur += 2; if (cur >= to) { cur = to; clearInterval(it); r(); } document.getElementById('stime').textContent = fmt(cur, true); }, 40); });
  await wait(500);
  const tr = h(`<div class="layer trans"><p>다음 날</p><p>${esc(DATA.phase2.dateLabel)}</p><p class="h">♥ 100일</p></div>`); scr.appendChild(tr);
  requestAnimationFrame(() => tr.classList.add('on')); await wait(1100);
  offBtn.hidden = true; statusEl.classList.add('hide');
  const ps = tr.querySelectorAll('p'); for (const p of ps) { p.classList.add('on'); await wait(1100); }
  await wait(900);
  // 2단계 데이터
  enterPhase2();
  closeApp(true); dd.remove();
  statusEl.classList.remove('hide'); tickStatus();
  tr.classList.remove('on'); await wait(1000); tr.remove();
  offBtn.hidden = false; S.busy = false; S.transitioning = false;
  showLock(true);
}
function enterPhase2() {
  S.phase = 2; S.day = 100; S.clockBase = DATA.phase2.startMin; S.clockStart = Date.now();
  S.notifs = DATA.p2.lockNotifs.map(n => ({ app: n[0], chat: n[1], title: n[2], body: n[3], time: n[4] }));
  const add = (id, rows) => { const c = S.chats[id]; const ms = mkMsgs(rows, id); c.msgs.push(...ms); c.unread += ms.filter(m => m.unread).length; c.lastOrder = Date.now() - (id === 'dy' ? 0 : 1000); };
  add('dy', DATA.p2.dyChat); add('sion', DATA.p2.sion); add('sakuya', DATA.p2.sakuya); add('gumi', DATA.p2.gumi);
  const w = S.chats.wy; w.msgs.push(...mkMsgs(DATA.p2.wyAdd, 'wy'));
  if (!w.blocked) w.unread += 3;
  S.sms.dy = { id: 'dy', name: DATA.dyName, msgs: mkMsgs(DATA.p2.smsDy, 'dy'), unread: 1 };
  DATA.p2.missed.forEach(t => S.calls.unshift({ name: DATA.dyName, kind: 'miss', time: t }));
  S.missedUnseen = DATA.p2.missed.length;
  S.story.inputOpen = true;
  S.unlocked = false;
}

/* ═════════════ 2단계(100일) 연출 ═════════════ */
async function onDyRoomOpen() {
  if (S.phase !== 2 || S.story.scripted || S.story.call1 || S.ended || S.wy.chosenWy) return;
  S.story.scripted = true; S.story.inputOpen = false; updateInputLock();
  await wait(1000);
  await addIncoming('dy', sp(DATA.story.openChat), { fast: true });
  S.story.inputOpen = true; S.story.awaitReply = true; updateInputLock();
  dySilentT = setTimeout(() => { if (!S.story.awaitReply) return; S.story.awaitReply = false; dyQueue = dyQueue.then(() => addIncoming('dy', sp(DATA.story.silent))).then(() => wait(1400)).then(() => incomingCall('call1')); }, 10000);
}

/* ═════════════ 전화 ═════════════ */
function callScript(kind) {
  const s = DATA.story;
  if (kind === 'call1') return { lines: s.call1, tear: s.call1TearAt, dont: s.dontHang, lockEnd: true };
  if (kind === 'call2') return { lines: s.call2, tear: -1, dont: [], lockEnd: true, noHangEver: true };
  if (kind === 'reunion100') return { lines: DATA.reunionCall100, tear: DATA.reunionTear100, dont: [], lockEnd: true, noHangEver: true };
  if (kind === 'reunion99') return { lines: DATA.reunionCall99, tear: DATA.reunionTear99, dont: [], lockEnd: true, noHangEver: true };
}
function placeCall(who) {
  if (S.callActive || S.ended) return;
  if (who !== 'dy') { toast('통화 연결이 되지 않아요'); return; }
  if (S.phase === 1) { toast('통화 연결이 되지 않아요'); return; }
  let kind = null;
  if (!S.story.call1) kind = 'call1';
  else if (S.story.locShared && !S.story.call2) kind = 'call2';
  if (!kind) { toast('상대방이 통화 중이에요'); return; }
  S.story.awaitReply = false; clearTimeout(dySilentT); clearTimeout(S.noCbT);
  callScreen(kind, 'out');
}
let ringT = null;
function incomingCall(kind) {
  if (S.callActive || S.ended) return;
  if (kind === 'call1' && S.story.call1) return;
  callScreen(kind, 'in');
}
function callScreen(kind, dir) {
  S.callActive = true; updateInputLock(); offBtn.hidden = true;
  const sc = callScript(kind);
  const el = h(`<div class="layer call"><div class="cav ${dir === 'in' ? 'pulse' : ''}" style="background-image:url(${IMG.dyProfile})"></div><h3>${esc(DATA.dyName)}</h3><div class="cst">${dir === 'in' ? '카카오톡 보이스톡 수신 중…' : '발신 중…'}</div><div class="line"></div><div class="tapnext"></div><div class="cbtns"></div></div>`);
  scr.appendChild(el); vibrate(dir === 'in' ? 1200 : 0);
  const st = el.querySelector('.cst'), lineEl = el.querySelector('.line'), btns = el.querySelector('.cbtns'), tap = el.querySelector('.tapnext');
  let idx = -1, dontIdx = 0, started = 0, timerI, locked = false;
  const end = async (missed) => {
    clearInterval(timerI); clearTimeout(ringT);
    st.textContent = missed ? '부재중' : '통화 종료'; await wait(700); el.remove();
    S.callActive = false; offBtn.hidden = false; updateInputLock();
    if (missed) return onMissed(kind);
    afterCall(kind, started);
  };
  const connect = () => {
    el.querySelector('.cav').classList.remove('pulse');
    started = Date.now();
    timerI = setInterval(() => { const s = Math.floor((Date.now() - started) / 1000); st.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 500);
    st.textContent = '00:00';
    btns.innerHTML = `<div class="cbtn red disabled" id="hang"><i>${ICON.hang}</i>끊기</div>`;
    tap.textContent = '';
    el.style.cursor = 'default';
    btns.querySelector('#hang').onclick = e => { e.stopPropagation(); tryHang(); };
    setTimeout(autoPlay, 1200);
  };
  const say = t => { lineEl.innerHTML = `<span>${esc(t)}</span>`; };
  const holdFor = t => Math.min(6000, 1700 + t.replace(/\s/g, '').length * 120);
  const autoPlay = async () => {
    while (idx < sc.lines.length - 1 && el.isConnected) { await next(); await wait(holdFor(sc.lines[idx])); }
  };
  const next = async () => {
    if (locked) return;
    if (idx >= sc.lines.length - 1) return;
    idx++;
    if (idx === sc.tear) { locked = true; tearDrop(el); await wait(1500); locked = false; }
    say(sc.lines[idx]);
    if (idx === sc.lines.length - 1) { btns.querySelector('#hang').classList.remove('disabled'); }
  };
  const tryHang = () => {
    if (idx < sc.lines.length - 1 || locked) return;
    if (dontIdx < sc.dont.length) { say(sc.dont[dontIdx]); dontIdx++; return; }
    end(false);
  };
  if (dir === 'in') {
    btns.innerHTML = `<div class="cbtn red ${sc.noHangEver ? 'disabled' : ''}" id="dec"><i>${ICON.hang}</i>거절</div><div class="cbtn green" id="acc"><i>${ICON.phone}</i>수락</div>`;
    btns.querySelector('#acc').onclick = e => { e.stopPropagation(); clearTimeout(ringT); connect(); };
    btns.querySelector('#dec').onclick = e => { e.stopPropagation(); if (sc.noHangEver) return; end(true); };
    if (!sc.noHangEver) ringT = setTimeout(() => end(true), DATA.story.ringSeconds * 1000);
  } else {
    btns.innerHTML = `<div class="cbtn red disabled"><i>${ICON.hang}</i>끊기</div>`;
    setTimeout(connect, 2000);
  }
}
function tearDrop(el) {
  const t = h('<div class="tear go"></div>'), tr = h('<div class="trail"></div>');
  el.appendChild(tr); el.appendChild(t); setTimeout(() => t.remove(), 1600); setTimeout(() => tr.style.opacity = .25, 2000);
}
function onMissed(kind) {
  if (kind !== 'call1') return;
  S.calls.unshift({ name: DATA.dyName, kind: 'miss', time: fmt(nowMin()) }); S.missedUnseen++; refreshBadges();
  dyQueue = dyQueue.then(() => wait(1000)).then(() => addIncoming('dy', sp(DATA.story.missedReact)));
  clearTimeout(S.noCbT);
  S.noCbT = setTimeout(() => { if (!S.story.call1) addIncoming('dy', sp(DATA.story.noCallback)); }, DATA.story.noCallbackSeconds * 1000);
}
function afterCall(kind, started) {
  const dur = started ? Math.max(1, Math.floor((Date.now() - started) / 1000)) : 0;
  S.calls.unshift({ name: DATA.dyName, kind: 'in', time: fmt(nowMin()), dur: `${Math.floor(dur / 60)}분 ${dur % 60}초` });
  if (kind === 'call1') {
    S.story.call1 = true; clearTimeout(S.noCbT);
    T(askLocation, DATA.story.locationAfterSeconds * 1000);
  } else if (kind === 'call2') {
    S.story.call2 = true; clearWeather();
    guideEl.textContent = '화면 끄기를 눌러 보세요';
  } else if (kind.startsWith('reunion')) {
    reunionEnding();
  }
}
function askLocation() {
  if (S.story.locAsked || S.ended || S.wy.chosenWy) return;
  if (S.callActive) { T(askLocation, 3000); return; }
  S.story.locAsked = true;
  dyQueue = dyQueue.then(() => addIncoming('dy', sp(DATA.story.locationAsk))).then(() => {
    updatePlusGlow();
    T(() => { if (!S.story.locShared && !S.story.nudged) { S.story.nudged = true; addIncoming('dy', sp(DATA.story.locationNudge)); } }, 3000);
  });
}
function shareLocation(id) {
  if (id !== 'dy') { toast('위치를 공유할 수 없어요'); return; }
  if (S.story.locShared || S.locSentOnce) { toast('이미 위치를 공유했어요'); return; }
  S.locSentOnce = true;
  pushMsg('dy', { k: 'msg', from: 'me', time: fmt(nowMin()), type: 'loc', text: '위치' });
  if (S.phase !== 2 || !S.story.call1) return;
  S.story.locShared = true; updatePlusGlow();
  dyQueue = dyQueue.then(() => wait(1000)).then(() => addIncoming('dy', sp(DATA.story.locationAfter))).then(() => wait(400)).then(() => {
    const f = DATA.story.flowerSms;
    S.sms.flower = S.sms.flower || { id: 'flower', name: f[0], msgs: [], unread: 0 };
    const m = { k: 'msg', from: 'flower', time: fmt(nowMin()), text: f[1] };
    if (!pushMsg('flower', m, S.sms)) { S.sms.flower.unread++; notify({ app: 'sms', chat: 'flower', title: f[0], body: f[1].replace(/\n/g, ' ') }); }
    refreshBadges(); S.story.flowers = true;
    T(() => { if (!S.story.call2) addIncoming('dy', sp(DATA.story.call2Nudge)); }, 20000);
  });
}
function clearWeather() {
  S.weatherCleared = true;
  const w = document.getElementById('wgW');
  if (w) { w.querySelector('.cloud')?.classList.add('away'); w.querySelector('.sun')?.classList.add('up'); w.classList.add('sunny'); setTimeout(() => { const a = DATA.phase2.weatherAfter; w.querySelector('.temp').textContent = a.temp; w.querySelector('.sky').textContent = a.sky; }, 1200); }
}

/* ═════════════ 엔딩 ═════════════ */
async function reunionEnding() {
  await wait(1000);
  await addIncoming('wy', ['@wySelfie', DATA.reunionWy]);
  if (S.phase === 1) { S.reunionGone = true; const n = document.getElementById('ddayNum'); if (n) n.style.opacity = 0; }
  await wait(3500);
  showEnding('재회 엔딩', DATA.reunionText);
}
function preparePost() {
  if (S.story.postReady) return; S.story.postReady = true;
  DATA.gallery.filter(g => g[3] === 'post').reverse().forEach(g => S.gallery.unshift({ key: g[0], date: g[1], place: g[2], fav: true }));
  refreshBadges();
  T(() => notify({ app: 'insta', chat: 'post', title: 'Instagram', body: '오늘의 순간을 게시물로 공유해 보세요' }), 2500);
}
function showEnding(title, text) {
  S.ended = true; updateInputLock(); offBtn.hidden = true;
  const e = h(`<div class="layer ending"><h2>${esc(title)}</h2><p>${esc(text)}</p><button>처음부터 다시</button></div>`);
  scr.appendChild(e); e.querySelector('button').onclick = () => location.reload();
  guideEl.textContent = '';
}

/* ═════════════ 문자(메시지) ═════════════ */
function smsEl(m, c, prev) {
  if (m.k === 'date') return h(`<div class="dsep">${esc(m.text)}</div>`);
  const mine = m.from === 'me'; const same = prev && prev.k === 'msg' && prev.from === m.from;
  const el = h(`<div class="mline ${mine ? 'mine' : ''} ${same ? '' : 'newgrp'}"><div class="mcol"><div class="bwrap"><div class="bub">${m.del ? '삭제됨' : esc(m.text)}</div><span class="mtime">${esc(m.time)}</span></div></div></div>`);
  el.querySelector('.bub').onclick = () => alertBox({ title: '이 메시지를 삭제할까요?', ok: '삭제', danger: true, onOk: () => { c.msgs.splice(c.msgs.indexOf(m), 1); el.remove(); toast('메시지를 삭제했어요'); } });
  return el;
}
APPS.sms = (v, id) => {
  v.className = 'layer appv im';
  if (id && S.sms[id]) return smsRoom(v, id);
  let edit = false; const sel = new Set();
  const draw = () => {
    const list = Object.values(S.sms).sort((a, b) => (b.lastOrder || 0) - (a.lastOrder || 0));
    v.innerHTML = `${topBar('', '', edit ? '완료' : '편집')}<div class="big">메시지</div><div class="scroll">${list.map(c => { const last = [...c.msgs].reverse().find(m => m.k === 'msg'); return `<div class="row" data-c="${c.id}">${edit ? `<span class="selbox ${sel.has(c.id) ? 'on' : ''}"></span>` : ''}<div class="av">${esc(c.name[0])}</div><div class="rb"><div class="rt"><b>${esc(c.name)}</b><span>${last ? esc(last.time) : ''}</span></div><div class="rp">${last ? esc(last.text.replace(/\n/g, ' ')) : ''}</div></div>${c.unread ? '<span class="ub" style="background:var(--blue);min-width:.7em;height:.7em;padding:0"></span>' : ''}</div>`; }).join('')}</div>${edit ? `<div class="tabs" style="justify-content:flex-end;padding-right:var(--gap)"><button id="delSel" style="color:var(--red);font-size:.95em">삭제${sel.size ? ` (${sel.size})` : ''}</button></div>` : ''}`;
    v.querySelector('.act').onclick = () => { edit = !edit; sel.clear(); draw(); };
    v.querySelectorAll('[data-c]').forEach(r => r.onclick = () => { if (edit) { sel.has(r.dataset.c) ? sel.delete(r.dataset.c) : sel.add(r.dataset.c); draw(); } else smsRoom(v, r.dataset.c); });
    const d = v.querySelector('#delSel'); if (d) d.onclick = () => { if (!sel.size) return; alertBox({ title: `대화 ${sel.size}개를 삭제할까요?`, ok: '삭제', danger: true, onOk: () => { sel.forEach(k => delete S.sms[k]); edit = false; sel.clear(); draw(); toast('대화를 삭제했어요'); refreshBadges(); } }); };
  };
  draw();
};
function smsRoom(v, id) {
  const c = S.sms[id]; S.openChat = id;
  v.innerHTML = `${topBar(esc(c.name), ' ', '<svg viewBox="0 0 24 24" style="width:1.2em;height:1.2em;fill:none;stroke:var(--blue);stroke-width:2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>')}<div class="scroll" id="msgScroll"><div class="msgs" id="msgs"></div></div><div class="inbar"><input placeholder="iMessage" id="inp"><button class="send" style="background:var(--blue);color:#fff;border-radius:50%;width:2em;height:2em;padding:0">↑</button></div>`;
  v.querySelector('.back').onclick = () => { S.openChat = null; APPS.sms(v); };
  v.querySelector('.act').onclick = () => alertBox({ title: '이 대화를 삭제할까요?', text: '삭제하면 되돌릴 수 없어요.', ok: '삭제', danger: true, onOk: () => { delete S.sms[id]; toast('대화를 삭제했어요'); S.openChat = null; APPS.sms(v); refreshBadges(); } });
  const box = v.querySelector('#msgs'); c.msgs.forEach((m, i) => box.appendChild(smsEl(m, c, c.msgs[i - 1])));
  c.unread = 0; clearNotifs(id); refreshBadges(); scrollEnd();
  const inp = v.querySelector('#inp'); const send = () => { const t = inp.value.trim(); if (!t) return; inp.value = ''; const m = { k: 'msg', from: 'me', time: fmt(nowMin()), text: t }; c.msgs.push(m); box.appendChild(smsEl(m, c, c.msgs[c.msgs.length - 2])); scrollEnd(true); };
  v.querySelector('.send').onclick = send; inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(); } });
}

/* ═════════════ 전화 앱 ═════════════ */
APPS.phone = (v) => {
  S.missedUnseen = 0; S.notifs = S.notifs.filter(n => n.app !== 'call'); refreshBadges();
  let tab = 'recent';
  const draw = () => {
    const rows = tab === 'recent' ? S.calls.map(c => `<div class="row callrow"><div class="rb"><div class="rt"><b class="${c.kind === 'miss' ? 'miss' : ''}">${esc(c.name)}</b><span>${esc(c.time)}</span></div><div class="ckind">${c.kind === 'miss' ? '부재중 전화' : c.kind === 'in' ? '↙ 수신' : '↗ 발신'}${c.dur ? ' · ' + esc(c.dur) : ''}</div></div><button class="callbtn" data-n="${esc(c.name)}">${ICON.phone}</button></div>`).join('')
      : DATA.contacts.map(n => `<div class="row"><div class="av">${esc(n[0])}</div><div class="rb"><b>${esc(n)}</b></div><button class="callbtn" data-n="${esc(n)}">${ICON.phone}</button></div>`).join('');
    v.innerHTML = `${topBar('', '', '')}<div class="big">${tab === 'recent' ? '최근 기록' : '연락처'}</div><div class="scroll">${rows}</div><div class="tabs"><button data-t="recent" class="${tab === 'recent' ? 'on' : ''}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2" fill="none"/></svg>최근 기록</button><button data-t="contacts" class="${tab === 'contacts' ? 'on' : ''}"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6z"/></svg>연락처</button></div>`;
    v.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    v.querySelectorAll('.callbtn').forEach(b => b.onclick = e => { e.stopPropagation(); placeCall(b.dataset.n === DATA.dyName ? 'dy' : 'x'); });
  };
  draw();
};

/* ═════════════ 사진 ═════════════ */
APPS.gallery = (v) => {
  let mode = 'lib';
  const monthOf = d => `${+d.slice(5, 7)}월`;
  const grid = (items, opts = {}) => `<div class="ggrid">${items.map((g, i) => `<div class="ph" data-i="${opts.global ? S.gallery.indexOf(g) : i}" style="background-image:url(${IMG[g.key]})">${g.fav && opts.fav ? '<span class="fav">♥</span>' : ''}${opts.left ? `<span class="left">${DATA.trashDaysLeft}일</span>` : ''}</div>`).join('')}</div>`;
  const draw = () => {
    if (mode === 'lib') {
      const groups = {}; S.gallery.forEach(g => (groups[monthOf(g.date)] = groups[monthOf(g.date)] || []).push(g));
      v.innerHTML = `${topBar('', '', '')}<div class="big">보관함</div><div class="seg"><button class="on">보관함</button><button data-m="albums">앨범</button></div><div class="scroll">${Object.entries(groups).map(([m, items]) => `<div class="gmonth">${m}</div>${grid(items, { fav: true, global: true })}`).join('')}<div style="height:2em"></div></div>`;
      v.querySelector('[data-m]').onclick = () => { mode = 'albums'; draw(); };
      v.querySelectorAll('.ph').forEach(p => p.onclick = () => viewer(S.gallery, +p.dataset.i, {}));
    } else if (mode === 'albums') {
      const favs = S.gallery.filter(g => g.fav);
      v.innerHTML = `${topBar('', '', '')}<div class="big">앨범</div><div class="seg"><button data-m="lib">보관함</button><button class="on">앨범</button></div><div class="scroll"><div class="albums"><div class="album" data-a="recent"><div class="cv" style="background-image:url(${IMG[S.gallery[0].key]})"></div><b>최근 항목</b><span>${S.gallery.length}</span></div><div class="album" data-a="fav"><div class="cv" style="background-image:url(${favs[0] ? IMG[favs[0].key] : ''})"></div><b>즐겨찾는 항목 ♥</b><span>${favs.length}</span></div><div class="album" data-a="trash"><div class="cv" style="background:#1c1c1e">🔒</div><b>최근 삭제된 항목</b><span>잠김</span></div></div></div>`;
      v.querySelector('[data-m]').onclick = () => { mode = 'lib'; draw(); };
      v.querySelectorAll('[data-a]').forEach(a => a.onclick = () => {
        if (a.dataset.a === 'trash') { showPass(() => { mode = 'trash'; draw(); }, true); return; }
        mode = a.dataset.a; draw();
      });
    } else {
      const items = mode === 'fav' ? S.gallery.filter(g => g.fav) : mode === 'recent' ? S.gallery : S.trash;
      const title = mode === 'fav' ? '즐겨찾는 항목' : mode === 'recent' ? '최근 항목' : '최근 삭제된 항목';
      v.innerHTML = `${topBar(title, '앨범', '')}<div class="scroll">${mode === 'trash' ? `<p style="padding:.2em var(--gap) .8em;font-size:.78em;color:var(--ink2)">항목은 삭제되기 전까지 최대 30일 동안 표시됩니다.</p>` : ''}${items.length ? grid(items, { fav: mode !== 'trash', left: mode === 'trash' }) : '<p style="text-align:center;color:var(--ink2);padding:3em 0;font-size:.9em">사진 없음</p>'}</div>`;
      v.querySelector('.back').onclick = () => { mode = 'albums'; draw(); };
      v.querySelectorAll('.ph').forEach(p => p.onclick = () => viewer(items, +p.dataset.i, { trash: mode === 'trash', redraw: draw }));
    }
  };
  draw();
  function viewer(items, i, opt) {
    const el = h('<div class="layer viewer"></div>'); v.appendChild(el);
    const paint = () => {
      const g = items[i]; if (!g) { el.remove(); opt.redraw && opt.redraw(); return; }
      const d = new Date(g.date + 'T12:00:00'); const dl = `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;
      el.innerHTML = `${topBar('', '닫기', g.fav && !opt.trash ? '<span style="color:#ff375f">♥</span>' : '')}<div class="img" style="background-image:url(${IMG[g.key]})"></div><div class="meta"><b>${esc(g.place)}</b><span>${dl}${opt.trash ? ` · ${DATA.trashDaysLeft}일 남음` : ''}</span></div><div class="vbar">${opt.trash ? '<button class="del">삭제</button>' : '<span></span>'}<span class="navs"><button class="pv">‹</button><button class="nx">›</button></span>${opt.trash ? '<button class="rs">복구</button>' : '<span></span>'}</div>`;
      el.querySelector('.back').onclick = () => { el.remove(); };
      el.querySelector('.pv').onclick = () => { i = (i - 1 + items.length) % items.length; paint(); };
      el.querySelector('.nx').onclick = () => { i = (i + 1) % items.length; paint(); };
      if (opt.trash) {
        el.querySelector('.rs').onclick = () => alertBox({ title: '이 사진을 복구하시겠습니까?', ok: '복구', onOk: () => { const g2 = S.trash.splice(S.trash.indexOf(g), 1)[0]; S.gallery.push(Object.assign({ fav: false }, g2)); S.gallery.sort((a, b) => b.date.localeCompare(a.date)); toast('사진을 복구했어요'); checkAnxiety(true); if (i >= items.length) i = items.length - 1; paint(); } });
        el.querySelector('.del').onclick = () => alertBox({ title: '이 사진을 영구적으로 삭제하시겠습니까?', text: '이 동작은 취소할 수 없습니다.', ok: '삭제', danger: true, onOk: () => { S.trash.splice(S.trash.indexOf(g), 1); toast('사진을 삭제했어요'); if (i >= items.length) i = items.length - 1; paint(); } });
      }
    };
    paint();
  }
};

/* ═════════════ 메모 ═════════════ */
APPS.memo = (v) => {
  v.classList.add('notes');
  const today = new Date((S.phase === 2 ? DATA.phase2.ymd : DATA.phase1.ymd) + 'T23:00');
  const D = m => new Date(m.date);
  const ap = d => `${d.getHours() < 12 ? '오전' : '오후'} ${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`;
  const section = m => { const days = Math.floor((today - D(m)) / 864e5); if (days < 1) return '오늘'; if (days < 2) return '어제'; if (days < 7) return '이전 7일'; if (days < 30) return '이전 30일'; return `${D(m).getMonth() + 1}월`; };
  const shortDate = m => { const d = D(m), days = Math.floor((today - d) / 864e5); if (days < 1) return ap(d); if (days < 2) return '어제'; return `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.`; };
  const preview = m => m.check ? m.check.map(c => c[1]).join(' ') : (m.body.split('\n').slice(m.body.split('\n')[0] === m.title ? 1 : 0).join(' ') || '추가 텍스트 없음');
  const Y = '#e5b50a';
  const icoShare = `<svg class="nshare" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`;
  const list = () => {
    const items = DATA.memos.map((m, i) => [m, i]).sort((x, y) => D(y[0]) - D(x[0]));
    const groups = []; items.forEach(x => { const k = section(x[0]); let g = groups.find(g => g[0] === k); if (!g) groups.push(g = [k, []]); g[1].push(x); });
    v.innerHTML = `<div class="ntop"><button class="nback">${ICON.back}폴더</button><span class="ncirc">⋯</span></div>
    <div class="nbig">메모</div><div class="nsearch">🔍 <span>검색</span><span style="margin-left:auto">🎙</span></div>
    <div class="scroll">${groups.map(g => `<div class="nsec">${g[0]}</div><div class="ngroup">${g[1].map(([m, i]) => `<div class="nrow" data-i="${i}"><b>${esc(m.title)}</b><span>${m.shared ? icoShare : ''}<em>${shortDate(m)}</em> ${esc(preview(m))}</span></div>`).join('')}</div>`).join('')}<div style="height:1em"></div></div>
    <div class="nbar"><span></span><span class="ncnt">메모 ${DATA.memos.length}개</span><svg viewBox="0 0 24 24" style="color:${Y}"><path d="M4 20h4l11-11-4-4L4 16z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M13 7l4 4" stroke="currentColor" stroke-width="1.8"/></svg></div>`;
    v.querySelector('.nback').onclick = () => closeApp();
    v.querySelectorAll('[data-i]').forEach(e => e.onclick = () => body(+e.dataset.i));
  };
  const body = i => {
    const m = DATA.memos[i], d = D(m);
    let lines = m.body ? m.body.split('\n') : [];
    const titleInBody = lines[0] === m.title; if (titleInBody) lines = lines.slice(1);
    const content = m.check
      ? m.check.map((c, k) => `<div class="nchk ${c[0] ? 'done' : ''}" data-k="${k}"><i>${c[0] ? '<svg viewBox="0 0 24 24"><path d="m6 12 4 4 8-8" stroke="#000" stroke-width="2.6" fill="none"/></svg>' : ''}</i><span>${esc(c[1])}</span></div>`).join('')
      : lines.map(t => `<div class="${m.shared ? 'nhl' : ''}">${esc(t) || '&nbsp;'}</div>`).join('');
    v.innerHTML = `<div class="ntop"><button class="nback">${ICON.back}메모</button><span style="display:flex;gap:1.1em;align-items:center">${m.shared ? `<span class="nsharebtn">${icoShare}<i>✓</i></span>` : ''}<svg viewBox="0 0 24 24" class="nic"><path d="M12 3v12M7 8l5-5 5 5M5 13v7h14v-7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span class="ncirc">⋯</span></span></div>
    <div class="scroll"><div class="ndate">${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 ${ap(d)}${m.shared ? `<br><span style="color:${Y}">${esc(m.by)}님이 마지막으로 편집함</span>` : ''}</div>
    <div class="ntitle"><span class="${m.shared && titleInBody ? 'nhl' : ''}" style="display:inline">${esc(m.title)}</span></div><div class="nbody">${content}</div></div>
    <div class="nbar"><svg viewBox="0 0 24 24"><circle cx="5" cy="7" r="1.6"/><circle cx="5" cy="12" r="1.6"/><circle cx="5" cy="17" r="1.6"/><path d="M9 7h11M9 12h11M9 17h11" stroke="currentColor" stroke-width="1.8"/></svg><svg viewBox="0 0 24 24"><path d="M4 8h3l2-2h6l2 2h3v11H4z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="13" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><svg viewBox="0 0 24 24"><path d="M4 20l4-1 11-11-3-3L5 16z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><svg viewBox="0 0 24 24"><path d="M4 20h4l11-11-4-4L4 16z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></div>`;
    v.querySelector('.nback').onclick = list;
    v.querySelectorAll('.nchk').forEach(c => c.onclick = () => { const it = m.check[+c.dataset.k]; it[0] = it[0] ? 0 : 1; body(i); });
  };
  list();
};

/* ═════════════ 지도 ═════════════ */
APPS.map = (v) => {
  v.className = 'layer appv mapv';
  const roads = [];
  for (let i = 0; i < 18; i++) roads.push(`<path d="M${i * 60 - 80} -20 L${i * 60 + 140} 1220" stroke="#fff" stroke-width="${i % 4 ? 5 : 12}" fill="none"/>`);
  for (let i = 0; i < 22; i++) roads.push(`<path d="M-20 ${i * 58} L1220 ${i * 58 + 90}" stroke="#fff" stroke-width="${i % 5 ? 5 : 11}" fill="none"/>`);
  const svg = `<svg viewBox="0 0 1200 1200" preserveAspectRatio="none"><rect width="1200" height="1200" fill="#ebe8e1"/><path d="M-50 760 C200 690 380 820 620 760 S1000 640 1260 700 L1260 860 C1000 800 820 930 600 900 S180 870 -50 920Z" fill="#a9d3f0"/><rect x="330" y="560" width="150" height="110" rx="20" fill="#cfe6c3"/><rect x="760" y="240" width="200" height="140" rx="24" fill="#cfe6c3"/><rect x="120" y="180" width="120" height="160" rx="18" fill="#cfe6c3"/>${roads.join('')}<path d="M0 600 L1200 640" stroke="#ffd98a" stroke-width="16"/></svg>`;
  const pins = DATA.places.map((p, i) => `<div class="pin" data-i="${i}" style="left:${p[3] * 100}%;top:${p[4] * 100}%"><i></i><span>${esc(p[0])}</span></div>`).join('');
  v.innerHTML = `<div class="mapwrap"><div class="mapcanvas">${svg}${pins}<div class="me" style="left:${DATA.here[1] * 100}%;top:${DATA.here[2] * 100}%"></div></div></div>
  <div class="msearch"><button class="back" style="display:flex">${ICON.back.replace('<svg', '<svg style="width:.7em;height:1.1em"')}</button><span>장소, 버스, 지하철, 주소 검색</span></div>
  <div class="chips">${['음식점', '카페', '편의점', '병원', '약국', '주유소', '은행'].map(c => `<span>${c}</span>`).join('')}</div>
  <button class="mfab" id="bm" style="left:var(--gap);bottom:6.8em"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z" fill="#03c75a"/></svg></button>
  <button class="mfab" id="loc" style="right:var(--gap);bottom:6.8em"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="#03c75a"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="#333" stroke-width="2"/></svg></button>
  <div class="mtabs">${['지도', '주변', '저장', '길찾기', 'MY'].map((t, i) => `<span class="${i ? '' : 'on'}"><i></i>${t}</span>`).join('')}</div>`;
  v.querySelector('.back').onclick = () => closeApp();
  const wrap = v.querySelector('.mapwrap'), can = v.querySelector('.mapcanvas');
  let ox = 0, oy = 0, drag = null;
  const W = () => wrap.clientWidth, H = () => wrap.clientHeight;
  const clamp = () => { ox = Math.max(-W(), Math.min(W(), ox)); oy = Math.max(-H(), Math.min(H(), oy)); };
  const apply = (anim) => { clamp(); can.style.transition = anim ? 'transform .6s ease' : 'none'; can.style.transform = `translate(${ox}px,${oy}px)`; };
  const centerOn = (fx, fy) => { ox = -(fx * 3 * W() - W() * 1.5); oy = -(fy * 3 * H() - H() * 1.5); apply(true); };
  centerOn(DATA.here[1], DATA.here[2]); setTimeout(() => apply(false), 10);
  wrap.addEventListener('pointerdown', e => { if (e.target.closest('.pin')) return; drag = { x: e.clientX, y: e.clientY, ox, oy }; wrap.setPointerCapture(e.pointerId); });
  wrap.addEventListener('pointermove', e => { if (!drag) return; ox = drag.ox + e.clientX - drag.x; oy = drag.oy + e.clientY - drag.y; apply(false); });
  wrap.addEventListener('pointerup', () => drag = null);
  const card = (p) => {
    v.querySelector('.mcard')?.remove(); v.querySelector('.mpop')?.remove();
    const c = h(`<div class="mcard"><div class="mi"><b>${esc(p[0])}</b><span>${esc(p[1])} · ${esc(p[2])}</span></div><button>출발</button><button class="go">도착</button><button class="x">✕</button></div>`);
    v.appendChild(c); c.querySelector('.x').onclick = () => c.remove(); c.querySelectorAll('button:not(.x)').forEach(b => b.onclick = () => toast('길찾기를 준비 중이에요'));
    centerOn(p[3], p[4]);
  };
  v.querySelectorAll('.pin').forEach(p => p.onclick = () => card(DATA.places[+p.dataset.i]));
  v.querySelector('#loc').onclick = () => { v.querySelector('.mcard')?.remove(); centerOn(DATA.here[1], DATA.here[2]); toast('현재 위치: ' + DATA.here[0]); };
  v.querySelector('#bm').onclick = () => {
    const old = v.querySelector('.mpop'); if (old) { old.remove(); return; }
    const pop = h(`<div class="mpop">${DATA.places.map((p, i) => `<div data-i="${i}"><b>${esc(p[0])}</b><span>${esc(p[2])}</span></div>`).join('')}</div>`);
    v.appendChild(pop); pop.querySelectorAll('[data-i]').forEach(d => d.onclick = () => card(DATA.places[+d.dataset.i]));
  };
  v.querySelector('.msearch span').onclick = () => toast('검색어를 입력할 수 없어요');
};

/* ═════════════ 네이버 ═════════════ */
APPS.naver = (v) => {
  v.className = 'layer appv nv';
  let recent = DATA.naverRecent.slice();
  const main = () => {
    const w = weatherNow();
    v.innerHTML = `${topBar('', '', '')}<div class="scroll"><div class="nvlogo">NAVER</div><div class="nvsearch" id="sb">🔍<span>검색어를 입력해 주세요</span></div>
    <div class="nvshort">${[['메일', '#03c75a', 'M'], ['카페', '#20b26b', 'C'], ['블로그', '#14b8a6', 'B'], ['쇼핑', '#0abf8c', 'S'], ['뉴스', '#3e7bfa', 'N'], ['증권', '#ef4444', '₩'], ['지도', '#22c55e', '⌖'], ['웹툰', '#00d564', 'W']].map(s => `<div><i style="background:${s[1]}">${s[2]}</i>${s[0]}</div>`).join('')}</div>
    <div class="nvcard"><h5>날씨</h5><div class="wrow"><div><b>${esc(w.temp)}</b><div style="color:#666">${esc(w.place)} · ${esc(w.sky)}</div></div><div style="font-size:2.4em">${w.icon === 'sun' ? '☀️' : w.icon === 'moon' ? '🌙' : '☁️'}</div></div></div>
    <div class="nvcard"><h5>오늘의 소식</h5><ul>${DATA.naverNews.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div></div>`;
    v.querySelector('#sb').onclick = search;
  };
  const search = () => {
    v.innerHTML = `${topBar('', ' ', '')}<div class="nvsearch" style="margin-bottom:.4em"><input placeholder="검색어를 입력해 주세요"></div><div class="nvrecent scroll"><div class="hd"><span>최근 검색어</span><button id="all">전체삭제</button></div>${recent.length ? recent.slice().reverse().map(r => `<div class="it"><span>🕘 ${esc(r)}</span><button data-r="${esc(r)}">✕</button></div>`).join('') : '<p style="text-align:center;color:#999;padding:2em;font-size:.88em">최근 검색어가 없습니다.</p>'}</div>`;
    v.querySelector('.back').onclick = main;
    v.querySelector('#all').onclick = () => { recent = []; search(); };
    v.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { recent = recent.filter(x => x !== b.dataset.r); search(); });
  };
  main();
};

/* ═════════════ 캘린더 ═════════════ */
APPS.cal = (v) => {
  const today = S.phase === 2 ? DATA.phase2.ymd : DATA.phase1.ymd;
  let y = +today.slice(0, 4), m = +today.slice(5, 7) - 1, sel = today;
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const draw = () => {
    const first = new Date(y, m, 1), start = new Date(y, m, 1 - first.getDay());
    let cells = '';
    for (let i = 0; i < 42; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i); const k = ymd(d);
      const evs = DATA.events.filter(e => k >= e[0] && k <= e[1]);
      const multi = evs.find(e => e[0] !== e[1]);
      const cls = ['cday', d.getMonth() !== m ? 'other' : '', d.getDay() === 0 ? 'csun' : '', d.getDay() === 6 ? 'csat' : '', DATA.holidays.includes(k) ? 'hol' : '', k === today ? 'today' : '', k === sel ? 'sel' : ''].join(' ');
      cells += `<div class="${cls}" data-k="${k}"><span class="n">${d.getDate()}</span>${evs.some(e => e[0] === e[1]) ? '<i class="dot"></i>' : ''}${multi ? `<i class="band ${k === multi[0] ? 's' : ''} ${k === multi[1] ? 'e' : ''}"></i>` : ''}</div>`;
      if (i === 34 && new Date(y, m, 1 - first.getDay() + 35).getMonth() !== m) break;
    }
    const evs = DATA.events.filter(e => sel >= e[0] && sel <= e[1]);
    v.innerHTML = `${topBar('', '', '')}<div class="calhd"><b>${y}년 ${m + 1}월</b><div class="nav"><button id="pv">‹</button><button id="td">오늘</button><button id="nx">›</button></div></div>
    <div class="cgrid">${['일', '월', '화', '수', '목', '금', '토'].map(d => `<div class="wd">${d}</div>`).join('')}${cells}</div>
    <div class="evlist scroll">${evs.length ? evs.map(e => `<div class="ev"><i></i><div><b>${esc(e[3])}</b><span>${esc(e[2])}${e[4] ? ' · ' + esc(e[4]) : ''}</span></div></div>`).join('') : '<p style="color:var(--ink2);font-size:.85em;padding:.5em 0">일정 없음</p>'}</div>`;
    v.querySelector('#pv').onclick = () => { m--; if (m < 0) { m = 11; y--; } draw(); };
    v.querySelector('#nx').onclick = () => { m++; if (m > 11) { m = 0; y++; } draw(); };
    v.querySelector('#td').onclick = () => { y = +today.slice(0, 4); m = +today.slice(5, 7) - 1; sel = today; draw(); };
    v.querySelectorAll('[data-k]').forEach(c => c.onclick = () => { sel = c.dataset.k; draw(); });
  };
  draw();
};

/* ═════════════ 인스타 ═════════════ */
APPS.insta = (v, arg) => {
  v.className = 'layer appv ig';
  const I = S.insta;
  const feed = () => {
    S.openChat = null;
    const me = `<div class="st" id="myst"><div class="ring2 ${I.story ? '' : 'mine'}"><div style="background-image:url(${IMG.ryeowonIg})">${I.story ? '' : '<span class="plus">+</span>'}</div></div><span class="stn ${I.story ? '' : 'stdim'}">내 스토리</span></div>`;
    const others = [['m9u9u9', 0, 'miji'], ['sakuyaaaa._', 0], ['sion', 1], ['rYo._.', 1], ['on1y.on3', 0]].map(o => `<div class="st" ${o[2] ? `data-s="${o[2]}"` : ''}><div class="ring2 ${o[1] || (o[2] && I.seenMiji) ? 'seen' : ''}"><div style="${({ 'sakuyaaaa._': IMG.sakuyaProfile, sion: IMG.sionProfile, m9u9u9: IMG.mijiProfile })[o[0]] ? `background-image:url(${({ 'sakuyaaaa._': IMG.sakuyaProfile, sion: IMG.sionProfile, m9u9u9: IMG.mijiProfile })[o[0]]})` : `background:hsl(${o[0].length * 47 % 360} 30% 35%)`}"></div></div><span class="stn">${esc(o[0])}</span></div>`).join('');
    const postHtml = I.posted ? postCard() : '';
    v.innerHTML = `<div class="ighd"><button id="plusB"><svg viewBox="0 0 24 24"><path d="M12 4v16M4 12h16"/></svg></button><b>Instagram</b><div class="acts"><button id="favB"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="m12 8.2 1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z" fill="#fff" stroke="none"/></svg></button><button id="heartB"><svg viewBox="0 0 24 24"><path d="M12 21s-7-4.4-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.6-9.5 9-9.5 9z"/></svg></button></div></div>
    <div class="scroll"><div class="stories">${me}${others}</div>
    ${S.story.postReady && !I.posted ? '<div class="postbtn" id="postB">＋ 게시물 올리기</div>' : ''}
    ${postHtml}
    <div class="post"><div class="ph"><i class="rg" style="background-image:url(${IMG.sakuyaProfile})"></i><div class="phn"><b>sakuyaaaa._</b><span>♫ 大阪 · 夜の散歩</span></div><em class="phm">═</em></div><div class="pimg" style="background-image:url(${IMG.sakuyaPost})"></div><div class="pacts"><span><svg viewBox="0 0 24 24"><path d="M12 21s-7-4.4-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.6-9.5 9-9.5 9z"/></svg></span></div><p><b>좋아요 812개</b></p><p><b>sakuyaaaa._</b> <span id="skCap">大阪初日🌙</span></p><p class="trans" id="skTr">번역 보기</p></div>
    </div>${igTabs('home')}`;
    bindTabs();
    v.querySelector('#myst').onclick = () => I.story ? viewStory() : storyCompose();
    v.querySelectorAll('[data-s=miji]').forEach(e => e.onclick = textStory);
    const tr = v.querySelector('#skTr'); if (tr) tr.onclick = () => { const on = tr.dataset.on === '1'; tr.dataset.on = on ? '0' : '1'; v.querySelector('#skCap').textContent = on ? '大阪初日🌙' : '오사카 첫날🌙'; tr.textContent = on ? '번역 보기' : '원문 보기'; };
    v.querySelector('#plusB').onclick = () => I.story ? toast('스토리를 이미 올렸어요') : storyCompose();
    v.querySelector('#favB').onclick = () => toast('즐겨찾기한 계정이 없어요');
    v.querySelector('#heartB').onclick = () => toast('새로운 활동이 없어요');
    const pb = v.querySelector('#postB'); if (pb) pb.onclick = compose;
    bindPost();
  };
  const igTabs = (on) => `<div class="igtabs"><button data-t="home" class="${on === 'home' ? 'on' : ''}"><svg viewBox="0 0 24 24"><path d="M3 10 12 3l9 7v11h-6v-7H9v7H3z"/></svg></button><button><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="m10 8 6 4-6 4z"/></svg></button><button data-t="dm" style="position:relative"><svg viewBox="0 0 24 24"><path d="M21 3 3 10l7 3 3 7z"/><path d="m10 13 4-4"/></svg>${I.dmUnread ? `<span class="badge" style="top:-.4em;right:-.6em">${I.dmUnread}</span>` : ''}</button><button><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg></button><button data-t="me" class="igme ${on === 'me' ? 'on' : ''}"><i style="background-image:url(${IMG.ryeowonIg})"></i></button></div>`;
  const bindTabs = () => v.querySelectorAll('.igtabs [data-t]').forEach(b => b.onclick = () => ({ home: feed, me: profile, dm: inbox })[b.dataset.t]());
  const profile = () => {
    const D = DATA.insta; const grid = D.grid.concat(I.posted ? ['post1'] : []); const off = 0;
    v.innerHTML = `<div class="scroll"><div class="pfhd"><b>${esc(D.me)}</b> <span>⌄</span></div>
    <div class="pftop"><div class="pfav"><div style="background-image:url(${IMG.ryeowonIg})"></div></div><div class="pfr"><div class="pfname">${esc(D.name)} <span>${esc(D.pronoun)}</span></div><div class="pfstats"><div><b>${esc(D.stats[0])}</b>게시물</div><div><b>${esc(D.stats[1])}</b>팔로워</div><div><b>${esc(D.stats[2])}</b>팔로잉</div></div></div></div>
    <div class="pfbio">${esc(D.bio)}</div>
    <div class="pfbtns"><button>프로필 편집</button><button>프로필 공유</button></div>
    <div class="pfhl">${D.highlights.map((t, i) => `<div><i style="background:${['#3a2a2a', '#1f2a3a', '#2a2a2a', '#3a2f22', '#25222e', '#f2f2f2'][i % 6]}">${i === 5 ? '<b style="color:#111;font-size:.75em">F20505</b>' : ''}</i><span>${esc(t)}</span></div>`).join('')}</div>
    <div class="pftabs"><span class="on"><svg viewBox="0 0 24 24"><path d="M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM10 10h4v4h-4zM16 10h4v4h-4zM4 16h4v4H4zM10 16h4v4h-4zM16 16h4v4h-4z"/></svg></span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="m10 8 6 4-6 4z"/></svg></span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4"/></svg></span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="12" cy="11" r="3"/><path d="M7 20a5 5 0 0 1 10 0"/></svg></span></div>
    <div class="pfgrid">${grid.map((k, i) => `<div style="background-image:url(${IMG[k]})">${i >= off && i < D.pinned + off ? '<span class="pin2"><svg viewBox="0 0 24 24"><path d="M15 3l6 6-3 1-4 4 1 5-2 2-4-4-5 5-1-1 5-5-4-4 2-2 5 1 4-4z" fill="#fff"/></svg></span>' : ''}</div>`).join('')}</div></div>${igTabs('me')}`;
    bindTabs();
  };
  const postCard = () => `<div class="post" id="myPost"><div class="ph"><i class="rg" style="background-image:url(${IMG.ryeowonIg})"></i><div class="phn"><b>${esc(DATA.insta.me)}</b></div><em class="phm">═</em></div><div class="pimg" id="pimg" style="background-image:url(${IMG.post1})"><div class="dots2"><i class="on"></i><i></i></div></div><div class="pacts"><span class="liked"><svg viewBox="0 0 24 24"><path d="M12 21s-7-4.4-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.6-9.5 9-9.5 9z"/></svg></span></div><p><b id="likes">좋아요 ${I.likes || 1}개</b></p><p><b>${esc(DATA.insta.me)}</b> ${esc(DATA.insta.caption)}</p><div id="cmts">${I.comments.map(c => `<p class="cmt"><b>${esc(c[0])}</b> ${esc(c[1])}</p>`).join('')}</div></div>`;
  const bindPost = () => { const pi = v.querySelector('#pimg'); if (!pi) return; let k = 0; pi.onclick = () => { k = 1 - k; pi.style.backgroundImage = `url(${k ? IMG.post2 : IMG.post1})`; pi.querySelectorAll('.dots2 i').forEach((d, j) => d.classList.toggle('on', j === k)); }; };
  const storyCompose = () => {
    const el = h(`<div class="layer storyview"><button class="x">✕</button><div class="simg" style="background-image:url(${IMG.story})"></div><div class="sbar"><span style="font-size:.8em;color:#aaa">사진 1장 선택됨</span><button class="share">스토리 게시</button></div></div>`);
    v.appendChild(el); el.querySelector('.x').onclick = () => el.remove();
    el.querySelector('.share').onclick = async () => {
      el.querySelector('.share').textContent = '게시 중…'; await wait(1000); el.remove();
      I.story = true; feed(); toast('스토리를 공유했어요');
      if (S.phase === 1 && !S.p1Started) { startPhase1(); T(() => { dyQueue = dyQueue.then(() => addIncoming('dy', sp(DATA.p1.storyReact))); }, 5500); }
      T(() => receiveDm(S.phase === 2 ? DATA.insta.storyDm2 : DATA.insta.storyDm1), 3000);
    };
  };
  const otherProfile = (back) => {
    const tiles = ['mijiSky', null, null, 'mijiCurtain', null, null];
    const icons = ['⧉', '⧉', '▶', '⧉', '▶', '⧉'];
    v.innerHTML = `<div class="scroll"><div class="pfhd" style="display:flex;align-items:center;gap:.6em;justify-content:center;position:relative"><button class="back" style="position:absolute;left:var(--gap);color:#fff;display:flex">${ICON.back.replace('<svg', '<svg style="width:.75em;height:1.25em"')}</button><b>🔒 m9u9u9</b></div>
    <div class="pftop"><div class="pfav" style="background:${I.seenMiji ? '#5a5a60' : 'linear-gradient(45deg,#f9a03f,#e1306c,#833ab4)'}"><div style="background-image:url(${IMG.mijiProfile})"></div></div><div class="pfr"><div class="pfname">구미지</div><div class="pfstats"><div><b>13</b>게시물</div><div><b>86</b>팔로워</div><div><b>102</b>팔로잉</div></div></div></div>
    <div class="pfbtns"><button style="color:#3ecf6e">팔로잉 ⌄</button><button id="msgB">메시지</button></div>
    <div class="pftabs"><span class="on"><svg viewBox="0 0 24 24"><path d="M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM10 10h4v4h-4zM16 10h4v4h-4zM4 16h4v4H4zM10 16h4v4h-4zM16 16h4v4h-4z"/></svg></span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="m10 8 6 4-6 4z"/></svg></span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="12" cy="11" r="3"/><path d="M7 20a5 5 0 0 1 10 0"/></svg></span></div>
    <div class="pfgrid">${tiles.map((k, i) => `<div style="${k ? `background-image:url(${IMG[k]})` : `background:linear-gradient(${120 + i * 40}deg,#3b3f4a,#20232a)`}"><span class="tico">${icons[i]}</span></div>`).join('')}</div></div>${igTabs('')}`;
    v.querySelector('.back').onclick = back;
    v.querySelector('#msgB').onclick = () => { inbox(); room(); };
    v.querySelector('.pfav').onclick = () => textStory();
    bindTabs();
  };
  const textStory = () => {
    const el = h(`<div class="layer storyview"><div class="simg txtstory"><div class="prog"><i></i></div><div class="sthd"><i class="igav" style="width:2em;height:2em;background:center/cover url(${IMG.mijiProfile})"></i><b>m9u9u9</b><span>2시간</span></div><p>아 배고프다</p></div><button class="x">✕</button><div class="sbar"><div class="streply">메시지 보내기</div><span style="font-size:1.3em">♡</span></div></div>`);
    v.appendChild(el); const pr = el.querySelector('.prog'); requestAnimationFrame(() => pr.classList.add('run'));
    I.seenMiji = true;
    const close = () => { clearTimeout(t); el.remove(); feed(); };
    const t = setTimeout(close, 5100); el.querySelector('.x').onclick = close;
  };
  const viewStory = () => {
    const el = h(`<div class="layer storyview"><div class="simg" style="background-image:url(${IMG.story})"><div class="prog"><i></i></div></div><button class="x">✕</button><div class="sbar"><span style="font-size:.8em;color:#aaa">활동 ${S.insta.dm.length ? 2 : 1}명</span><span></span></div></div>`);
    v.appendChild(el); const pr = el.querySelector('.prog'); requestAnimationFrame(() => pr.classList.add('run'));
    const t = setTimeout(() => el.remove(), 5100); el.querySelector('.x').onclick = () => { clearTimeout(t); el.remove(); };
  };
  const IGU = 'm9u9u9';
  const igAv = (sz) => `<div class="igav" style="width:${sz}em;height:${sz}em;background:center/cover url(${IMG.mijiProfile})"></div>`;
  const inbox = () => {
    S.openChat = null;
    const last = I.dm[I.dm.length - 1];
    v.innerHTML = `<div class="igdmhd"><button class="back">${ICON.back}</button><b>${esc(DATA.insta.me)} <span style="font-size:.7em">⌄</span></b><svg class="igic" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/></svg></div>
    <div class="igsearch">🔍 검색</div>
    <div class="igsec"><b>메시지</b><span>요청</span></div>
    <div class="scroll">${I.dm.length ? `<div class="igrow" id="g">${igAv(3.6)}<div class="rb"><b class="${I.dmUnread ? 'unr' : ''}">${IGU}</b><span class="${I.dmUnread ? 'unr' : ''}">${I.dmUnread ? (I.dmUnread > 1 ? `새 메시지 ${I.dmUnread}개` : esc(last.text)) : (last.from === 'me' ? '회원님: ' : '') + esc(last.text)} · ${esc(last.ago || '지금')}</span></div>${I.dmUnread ? '<i class="bdot"></i>' : '<svg class="igic dim" viewBox="0 0 24 24"><rect x="3" y="6" width="14" height="12" rx="3"/><path d="m17 10 4-2v8l-4-2"/></svg>'}</div>` : '<p style="text-align:center;color:#888;padding:3em 0;font-size:.88em">메시지가 없어요</p>'}</div>`;
    v.querySelector('.back').onclick = feed; const g = v.querySelector('#g'); if (g) g.onclick = room;
  };
  const room = () => {
    I.dmUnread = 0; S.notifs = S.notifs.filter(n => n.chat !== 'gumiDm'); refreshBadges(); S.openChat = 'gumiDm'; v.classList.add('dmth');
    v.innerHTML = `<div class="igdmhd room"><button class="back">${ICON.back}</button>${igAv(2.1)}<div class="who"><b>${IGU}</b><span>${IGU}님의 최근 활동: 1시간 전</span></div><svg class="igic" viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg><svg class="igic" viewBox="0 0 24 24"><rect x="3" y="6" width="14" height="12" rx="3"/><path d="m17 10 4-2v8l-4-2"/></svg></div>
    <div class="scroll" id="msgScroll"><div class="igmsgs" id="msgs"></div></div>
    <div class="iginbar"><span class="igcam"><svg viewBox="0 0 24 24"><path d="M4 8h3l2-2h6l2 2h3v11H4z" fill="#fff"/><circle cx="12" cy="13" r="3.2" fill="#3797f0"/></svg></span><input id="inp" placeholder="메시지 보내기..." enterkeyhint="send"><span class="igtools"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="1.6"/><path d="m21 15-5-5-9 9"/></svg><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><circle cx="9" cy="10" r=".6"/><circle cx="15" cy="10" r=".6"/></svg><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg></span><button class="igsend hide">보내기</button></div>`;
    v.querySelector('.back').onclick = () => { v.classList.remove('dmth'); inbox(); };
    v.querySelector('.who').onclick = () => { v.classList.remove('dmth'); otherProfile(room); };
    const box = v.querySelector('#msgs');
    const paint = () => {
      box.innerHTML = `<div class="igprof">${igAv(5.5)}<b>${IGU}</b><span>${IGU} · Instagram</span><button id="pfBtn">프로필 보기</button></div><div class="igtime">${esc(I.dm[0] ? I.dm[0].time : '')}</div>`;
      I.dm.forEach((m, i) => {
        const nx = I.dm[i + 1], pv = I.dm[i - 1];
        const lastOfGrp = !nx || nx.from !== m.from, firstOfGrp = !pv || pv.from !== m.from;
        if (m.from === 'me') box.appendChild(h(`<div class="igr ${firstOfGrp ? 'gap' : ''}"><div class="igb">${esc(m.text)}</div></div>`));
        else box.appendChild(h(`<div class="igl ${firstOfGrp ? 'gap' : ''}">${lastOfGrp ? igAv(1.75) : '<div class="igav hid" style="width:1.75em;height:1.75em"></div>'}<div class="igb">${esc(m.text)}</div></div>`));
      });
      const lm = I.dm[I.dm.length - 1]; if (lm && lm.from === 'me' && lm.seen) box.appendChild(h(`<div class="igav igseen2" style="background:center/cover url(${IMG.mijiProfile})"></div>`));
      scrollEnd();
    };
    paint(); S.igPaint = paint;
    box.addEventListener('click', e => { if (e.target.id === 'pfBtn') { v.classList.remove('dmth'); otherProfile(room); } });
    const inp = v.querySelector('#inp'), tools = v.querySelector('.igtools'), sbtn = v.querySelector('.igsend');
    inp.addEventListener('input', () => { const t = !!inp.value.trim(); tools.classList.toggle('hide', t); sbtn.classList.toggle('hide', !t); });
    const send = () => { const t = inp.value.trim(); if (!t) return; inp.value = ''; tools.classList.remove('hide'); sbtn.classList.add('hide'); const m = { from: 'me', text: t, time: fmt(nowMin()) }; I.dm.push(m); paint(); const r = /미지/.test(t) ? DATA.mijiName : DATA.insta.gumiReplies[Math.min(I.gumiIdx++, DATA.insta.gumiReplies.length - 1)]; setTimeout(() => { m.seen = true; paint(); }, 700); setTimeout(() => receiveDm(r), 1600); };
    sbtn.onclick = send; inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(); } });
  };
  const compose = () => {
    const el = h(`<div class="layer composer">${topBar('새 게시물', '취소', '')}<div class="cimg" id="ci" style="background-image:url(${IMG.post1})"><div class="dots2"><i class="on"></i><i></i></div></div><textarea id="cap">${esc(DATA.insta.caption)}</textarea><div class="postbtn" id="share" style="animation:none">공유</div></div>`);
    v.appendChild(el); el.querySelector('.back').onclick = () => el.remove();
    let k = 0; const ci = el.querySelector('#ci'); ci.onclick = () => { k = 1 - k; ci.style.backgroundImage = `url(${k ? IMG.post2 : IMG.post1})`; ci.querySelectorAll('i').forEach((d, j) => d.classList.toggle('on', j === k)); };
    el.querySelector('#share').onclick = async () => {
      DATA.insta.caption = el.querySelector('#cap').value.trim() || DATA.insta.caption;
      el.remove(); I.posted = true; S.story.posted = true; I.likes = 1; refreshBadges(); feed(); toast('게시물을 공유했어요');
      for (const c of DATA.insta.comments) {
        await wait(2600); I.comments.push(c); I.likes += Math.floor(rnd(6, 19));
        const box = v.querySelector('#cmts'); if (box) { box.appendChild(h(`<p class="cmt"><b>${esc(c[0])}</b> ${esc(c[1])}</p>`)); v.querySelector('#likes').textContent = `좋아요 ${I.likes}개`; const sc = v.querySelector('.scroll'); sc.scrollTo({ top: box.offsetTop - sc.clientHeight * .45, behavior: 'smooth' }); }
        if (S.app !== 'insta') notify({ app: 'insta', chat: 'post', title: 'Instagram', body: `${c[0]}님이 댓글을 남겼어요: ${c[1]}` });
      }
      await wait(4000);
      showEnding('해피엔딩', DATA.happyText);
    };
  };
  if (arg === 'gumiDm') { inbox(); room(); } else if (arg === 'story') { feed(); storyCompose(); } else feed();
};
function receiveDm(text) {
  const I = S.insta; I.dm.push({ from: 'gumi', text, time: fmt(nowMin()) });
  if (S.app === 'insta' && S.openChat === 'gumiDm' && S.igPaint) { S.igPaint(); return; }
  I.dmUnread++; refreshBadges();
  notify({ app: 'insta', chat: 'gumiDm', title: 'Instagram', body: `m9u9u9: ${text}` });
}

/* 처음 안내 */
guideEl.textContent = '화면을 눌러서 전원을 켜 보세요';
