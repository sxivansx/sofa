'use strict';
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// The code is after the #, so it never reaches a server log. Once it's stored,
// the plain address works too.
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};
const isCode = (t) => /^[0-9a-f]{32}$/.test(t || '');
// Codes to try, best first. The owner's own code always comes before a guest one,
// so scanning the guest code never takes the remote away from their phone.
let codes = [store.get('host'), location.hash.slice(1), store.get('guest')].filter(isCode);
let token = null;
if (location.hash) history.replaceState(null, '', '/');

// The Android app shows this page too, and does its own pairing.
const inApp = /SofaApp/.test(navigator.userAgent);
let S = null, ws = null, wait = 500, retry = 0;
const send = (m) => {
  if (ws && ws.readyState === 1) { ws.send(JSON.stringify(m)); return true; }
  toast('Not connected to the TV');
  return false;
};
function connect() {
  token = codes[0];
  if (!token && inApp) { location.href = 'sofa-app://pair'; return; }
  if (!token) return gate('Scan the code on the TV, or get a short one to type.', true);
  let denied = false, greeted = false;
  ws = new WebSocket(`ws://${location.host}/ws`);
  ws.onopen = () => ws.send(token);
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.ev === 'denied') {
      denied = true;
      for (const k of ['host', 'guest']) if (store.get(k) === token) store.set(k, '');
      codes = codes.filter((c) => c !== token);
      if (codes.length) connect(); else if (inApp) location.href = 'sofa-app://pair'; else gate('That code has expired. Scan the one on the TV, or get a short one to type.', true);
    }
    if (m.ev === 'error') toast(m.text);
    if (m.ev === 'read') sendPiece(m);
    if (m.ev === 'seat' || m.ev === 'feel') padSays(m);
    if (m.ev === 'state') { store.set(m.role, token); const back = !greeted; greeted = true; S = m; wait = 500; render(); drawPad(back); if (back && m.role === 'host') offer(); }
  };
  ws.onclose = () => {
    if (denied) return;
    gate("Can't reach the TV. Check that it's on and this phone is on the same Wi-Fi.");
    clearTimeout(retry); retry = setTimeout(connect, wait);
    wait = Math.min(wait * 2, 5000);
  };
}
// Phones drop the connection when they lock, so pick it up again at once.
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) look();
  if (document.hidden || !ws || ws.readyState < 2 || !token) return;
  clearTimeout(retry); wait = 500; connect();
});
addEventListener('hashchange', () => location.hash && location.reload());
function gate(text, pair = false) {
  $('#gate-text').textContent = text; $('#gate').hidden = false; $('#app').hidden = true;
  $('#get-code').hidden = !pair; $('#digits').hidden = true;
}
// Four digits from the TV, for a phone that can't scan or has lost its code.
const pairing = (body) => fetch('/pair', { method: 'POST', headers: { 'x-sofa': 'app' }, body });
async function askForCode(again) {
  try {
    const r = await pairing('');
    if (!r.ok) return gate('Too many tries. Wait a minute.', true);
    gate(again ? "That wasn't it. Type the code on the TV." : 'Type the code on the TV.');
    $('#digits').value = ''; $('#digits').hidden = false; $('#digits').focus();
  } catch { gate("Can't reach the TV. Check that it's on and this phone is on the same Wi-Fi.", true); }
}
$('#get-code').onclick = () => askForCode(false);
$('#digits').oninput = async () => {
  const typed = $('#digits').value.trim();
  if (typed.length !== 4) return;
  try {
    const r = await pairing(typed), code = r.ok ? await r.text() : '';
    if (!isCode(code)) return askForCode(true);
    codes = [code]; wait = 500; gate('Connecting to the TV'); connect();
  } catch { askForCode(true); }
};

let toastTimer;
function toast(t) {
  $('#toast').textContent = t; $('#toast').classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('on'), 2600);
}
const buzz = () => navigator.vibrate && navigator.vibrate(8);
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
const btn = (text, label, fn) => { const b = el('button', '', text); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.onclick = fn; return b; };
const clock = (s) => { s = Math.floor(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };

// ---------- how the keys feel ----------
// A key makes two sounds, going down and coming back. Both are a snap of noise
// over a short knock, mixed here so nothing has to load.
let speaker = null, hiss = null;
function click(up, deep) {
  if (store.get('sounds') === 'off') return;
  speaker ||= new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
  if (speaker.state !== 'running') speaker.resume();
  if (!hiss) { hiss = speaker.createBuffer(1, speaker.sampleRate * .03, speaker.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length * .12)); }
  const t = speaker.currentTime, vary = .94 + Math.random() * .12;
  const n = speaker.createBufferSource(), f = speaker.createBiquadFilter(), g = speaker.createGain();
  n.buffer = hiss; f.type = 'bandpass'; f.Q.value = 1.1; f.frequency.value = (up ? 4200 : deep ? 1900 : 2900) * vary; g.gain.value = up ? .16 : .4;
  n.connect(f).connect(g).connect(speaker.destination); n.start(t);
  const o = speaker.createOscillator(), k = speaker.createGain();
  o.frequency.setValueAtTime((up ? 300 : deep ? 120 : 190) * vary, t); o.frequency.exponentialRampToValueAtTime((up ? 210 : deep ? 60 : 95) * vary, t + .03);
  k.gain.setValueAtTime(up ? .06 : .3, t); k.gain.exponentialRampToValueAtTime(.0001, t + (deep ? .06 : .035));
  o.connect(k).connect(speaker.destination); o.start(t); o.stop(t + .07);
}
const TILT = { up: ['9deg', '0deg'], down: ['-9deg', '0deg'], left: ['0deg', '-9deg'], right: ['0deg', '9deg'] };
let ledTimer;
function press(b, on) {
  b.classList.toggle('held', on);
  const k = b.dataset.k, v = b.dataset.v, ring = $('#ring');
  if (TILT[k]) { ring.classList.toggle('held', on); ring.style.setProperty('--rx', on ? TILT[k][0] : '0deg'); ring.style.setProperty('--ry', on ? TILT[k][1] : '0deg'); }
  if (v === 'up' || v === 'down') $('#rocker').classList.toggle(v, on);
  if (on) { $('#led').classList.add('lit'); clearTimeout(ledTimer); ledTimer = setTimeout(() => $('#led').classList.remove('lit'), 90); }
  click(!on, k === 'ok');
}
// Listening on the whole tab covers keys that are added later.
let downKey = null;
$('#tab-remote').addEventListener('pointerdown', (e) => { const b = e.target.closest('button'); if (b && !e.button) { downKey = b; press(b, true); } }, true);
for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, () => { if (downKey) press(downKey, false); downKey = null; });
$('#phone-sounds').checked = store.get('sounds') !== 'off';
$('#phone-sounds').onchange = () => { store.set('sounds', $('#phone-sounds').checked ? 'on' : 'off'); click(false); };
$('#tv-sounds').onchange = () => send({ t: 'sounds', on: $('#tv-sounds').checked });

// ---------- remote ----------
// Arrows repeat while held. Everything fires on press, so it feels instant.
$$('[data-k]').forEach((b) => {
  const k = b.dataset.k, repeats = /up|down|left|right/.test(k);
  let delay, timer;
  const stop = () => { clearTimeout(delay); clearInterval(timer); };
  const go = () => { send({ t: 'key', k }); buzz(); };
  b.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    go(); stop();
    if (repeats) delay = setTimeout(() => (timer = setInterval(go, 130)), 400);
  });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave', 'contextmenu']) b.addEventListener(ev, (e) => { stop(); if (ev === 'contextmenu') e.preventDefault(); });
  // Keyboards and screen readers click without a pointer.
  b.addEventListener('click', (e) => { if (e.detail === 0) go(); });
});
$('#go-home').onclick = () => { send({ t: 'home' }); buzz(); };
$$('[data-v]').forEach((b) => (b.onclick = () => { send({ t: 'volume', v: b.dataset.v }); buzz(); }));
let surface = 'dpad';
function use(what) {
  surface = what;
  for (const s of ['dpad', 'pad', 'mirror']) $('#' + s).hidden = s !== what;
  $('#mode').classList.toggle('on', what === 'pad');
  $('#see').classList.toggle('on', what === 'mirror');
  look();
}
$('#mode').onclick = () => use(surface === 'pad' ? 'dpad' : 'pad');
$('#see').onclick = () => use(surface === 'mirror' ? 'dpad' : 'mirror');

// A picture of the TV, a new one as soon as the last has arrived.
let looking = false;
async function look() {
  if (looking) return;
  looking = true;
  const img = $('#tv-picture');
  while (surface === 'mirror' && !$('#tab-remote').hidden && !document.hidden && ws && ws.readyState === 1) {
    const asked = performance.now();
    try {
      const r = await fetch('/screen', { headers: { 'x-sofa': token } });
      if (r.ok) { const old = img.src; img.src = URL.createObjectURL(await r.blob()); await img.decode().catch(() => {}); if (old) URL.revokeObjectURL(old); }
    } catch { /* try again */ }
    // A slow computer needs its time for the TV, so give it a longer rest.
    await new Promise((f) => setTimeout(f, Math.min(4000, Math.max(400, (performance.now() - asked) * 2))));
  }
  looking = false;
}
$('#tv-picture').onclick = (e) => {
  const b = e.target.getBoundingClientRect();
  send({ t: 'tap', x: (e.clientX - b.left) / b.width, y: (e.clientY - b.top) / b.height }); buzz();
};

// ---------- what is playing ----------
let spot = null, dragging = false;
$('#seek').oninput = () => { dragging = true; $('#pos').textContent = clock(+$('#seek').value); };
$('#seek').onchange = () => { dragging = false; send({ t: 'seek', at: +$('#seek').value }); if (spot) { spot.at = +$('#seek').value; spot.when = Date.now(); } };
function drawSpot() {
  $('#playing').hidden = !spot;
  if (!spot || dragging) return;
  // The TV reports every few seconds, so count along in between.
  const at = Math.min(spot.length, spot.at + (spot.on ? (Date.now() - spot.when) / 1000 : 0));
  $('#seek').max = Math.floor(spot.length); $('#seek').value = at;
  $('#pos').textContent = clock(at); $('#len').textContent = clock(spot.length);
}
setInterval(drawSpot, 1000);
$('#subs').onclick = () => send({ t: 'subtitles' });
const SPEEDS = [1, 1.25, 1.5, 2, 0.75];
let speed = 0;
$('#speed').onclick = () => { speed = (speed + 1) % SPEEDS.length; send({ t: 'speed', x: SPEEDS[speed] }); };
const IDEAS = [['SonyLIV', 'https://www.sonyliv.com'], ['ZEE5', 'https://www.zee5.com'], ['Crunchyroll', 'https://www.crunchyroll.com'], ['Apple TV', 'https://tv.apple.com'], ['Plex', 'https://app.plex.tv'], ['MUBI', 'https://mubi.com'], ['YT Music', 'https://music.youtube.com'], ['JioSaavn', 'https://www.jiosaavn.com'], ['TED', 'https://www.ted.com']];
$('#next-video').onclick = () => send({ t: 'next_video' });
$$('#power button').forEach((b) => (b.onclick = () => {
  if (confirm(`${b.textContent} the TV computer?${b.dataset.p === 'restart' ? '' : " You can't turn it on again from the phone."}`) && send({ t: 'power', what: b.dataset.p })) toast('Done');
}));

const fingers = new Map();
let moved = 0, most = 0, acc = { x: 0, y: 0, s: 0 }, queued = false;
function flush() {
  queued = false;
  if (acc.x || acc.y) send({ t: 'move', x: Math.round(acc.x), y: Math.round(acc.y) });
  if (acc.s) send({ t: 'scroll', y: Math.round(acc.s) });
  acc = { x: 0, y: 0, s: 0 };
}
$('#pad').addEventListener('pointerdown', (e) => {
  $('#pad').setPointerCapture(e.pointerId);
  if (!fingers.size) { moved = 0; most = 0; }
  fingers.set(e.pointerId, [e.clientX, e.clientY]);
  most = Math.max(most, fingers.size);
});
$('#pad').addEventListener('pointermove', (e) => {
  const p = fingers.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p[0], dy = e.clientY - p[1];
  fingers.set(e.pointerId, [e.clientX, e.clientY]);
  moved += Math.abs(dx) + Math.abs(dy);
  if (fingers.size > 1) acc.s -= dy * 2.5;
  else { const fast = 2.2 + Math.min(4, Math.hypot(dx, dy) / 6); acc.x += dx * fast; acc.y += dy * fast; }
  if (!queued) { queued = true; setTimeout(flush, 33); }
});
for (const ev of ['pointerup', 'pointercancel']) $('#pad').addEventListener(ev, (e) => {
  fingers.delete(e.pointerId);
  if (ev === 'pointerup' && !fingers.size && moved < 8 && most === 1) { send({ t: 'click' }); buzz(); }
});

// Typing: send only what changed, so autocorrect and deleting both work.
let typed = '';
let asked = 0, moving = 0;
function showTyping(on) {
  $('#typing').hidden = !on; typed = $('#text').value = '';
  $('#tab-remote').classList.toggle('typing', on);
  if (!on) return $('#text').blur();
  $('#text').focus();
  // A web page may not open the keyboard by itself, but the app may.
  if (window.SofaPhone) SofaPhone.keyboard();
}
$('#type').onclick = () => showTyping($('#typing').hidden);
// The TV has a typing field ready, or has gone to another one.
function drawField() {
  const f = S.field, was = asked;
  asked = f ? f.id : 0;
  $('#field-name').textContent = f && f.name || 'Type on the TV';
  $('#field-back').hidden = !f || (!f.back && !f.next); $('#field-next').hidden = $('#field-back').hidden;
  $('#field-back').disabled = !f || !f.back; $('#field-next').disabled = !f || !f.next;
  $('#text').type = f && f.secret ? 'password' : 'text';
  $('#text').enterKeyHint = f && f.more ? 'next' : 'go';
  if (!f) { if (was) showTyping(false); return; }
  if (was === f.id) return;
  // Don't take the keyboard away from something else being typed here.
  const a = document.activeElement;
  if (a && a !== $('#text') && /^(INPUT|TEXTAREA)$/.test(a.tagName)) return;
  if ($('#typing').hidden || document.body.dataset.tab !== 'remote') { tab('remote'); showTyping(true); }
  // What was typed since pressing Next is already in the new field.
  else if (Date.now() - moving > 1500) typed = $('#text').value = '';
}
const toField = (step) => { if (!send({ t: 'field', step })) return; moving = Date.now(); typed = $('#text').value = ''; $('#text').focus(); };
$('#field-back').onclick = () => toField(-1);
$('#field-next').onclick = () => toField(1);
$('#text').oninput = () => {
  const now = $('#text').value;
  let same = 0;
  while (same < typed.length && same < now.length && typed[same] === now[same]) same++;
  for (let i = same; i < typed.length; i++) send({ t: 'backspace' });
  if (now.length > same) send({ t: 'text', s: now.slice(same) });
  typed = now;
};
$('#text').onkeydown = (e) => { if (e.key === 'Backspace' && !$('#text').value) send({ t: 'backspace' }); };
$('#typing').onsubmit = (e) => { e.preventDefault(); if (S.field) return toField(S.field.more ? 1 : 0); send({ t: 'key', k: 'ok' }); typed = $('#text').value = ''; };

// ---------- files on this phone ----------
// The TV asks for a piece at a time, so a long video starts right away and
// nothing has to fit in the phone's memory.
let mine = new Map();
const offer = () => mine.size && send({ t: 'offer', files: [...mine].map(([id, f]) => ({ id, name: f.name, mime: f.type, size: f.size })) });
const newId = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
$('#choose').onclick = () => $('#files').click();
$('#files').onchange = () => {
  const files = [...$('#files').files].slice(0, 200);
  $('#files').value = '';
  if (!files.length) return;
  mine = new Map(files.map((f) => [newId(), f]));
  offer();
};
$('#stop-phone').onclick = () => { mine = new Map(); send({ t: 'stop_phone' }); };
async function sendPiece(m) {
  const f = mine.get(m.id);
  if (!f) return;
  try {
    await fetch(`/piece/${m.request}`, { method: 'POST', headers: { 'x-sofa': token }, body: f.slice(m.start, m.end) });
  } catch { /* the TV asks again */ }
}

// ---------- tabs ----------
function tab(name) {
  for (const t of ['remote', 'apps', 'queue', 'more']) $('#tab-' + t).hidden = t !== name;
  document.body.dataset.tab = name;
  $$('[data-tab]').forEach((b) => b.classList.toggle('on', b.dataset.tab === name));
  $('nav').style.setProperty('--at', Math.max(0, ['apps', 'queue'].indexOf(name)));
  look();
}
$$('button[data-tab]').forEach((b) => (b.onclick = () => { click(false); buzz(); tab(b.classList.contains('cap') && b.classList.contains('on') ? 'apps' : b.dataset.tab); }));

// ---------- forms ----------
const field = (form, fn) => (form.onsubmit = (e) => {
  e.preventDefault();
  const i = form.querySelector('input'), v = i.value.trim();
  if (v && fn(v)) { i.value = ''; i.blur(); }
});
field($('#say'), (text) => { const minutes = +$('#when').value, ok = send({ t: 'say', text, minutes }); if (ok) toast(minutes ? `The TV will say it in ${minutes} minutes` : 'It is on the TV'); return ok; });
// These two may be sent empty, to turn something off.
for (const [form, make] of [['#city', (name) => ({ t: 'city', name })], ['#channel-list', (from) => ({ t: 'channels', from })]]) {
  $(form).onsubmit = (e) => { e.preventDefault(); const i = $(form + ' input'); if (send(make(i.value.trim()))) { i.blur(); toast('Checking'); } };
}
// What is new, with pictures kept on the TV computer.
let shows = [];
async function loadShows() {
  try { shows = await (await fetch('/shows', { headers: { 'x-sofa': token } })).json(); } catch { seen.shows = ''; return; }
  $('#new').hidden = !shows.length;
  $('#shows').replaceChildren(...shows.map((s) => {
    const b = btn('', `${s.name}, ${s.on}`, () => { if (send({ t: 'open_link', url: s.url })) tab('remote'); });
    b.dataset.show = s.id; b.append(el('b', '', s.name)); return b;
  }));
  const near = new IntersectionObserver((all) => all.forEach(async (e) => {
    if (!e.isIntersecting) return;
    near.unobserve(e.target);
    try { const r = await fetch(`/show/${e.target.dataset.show}`, { headers: { 'x-sofa': token } }); if (r.ok) e.target.style.background = `url(${URL.createObjectURL(await r.blob())}) center/cover`; } catch { /* it keeps its name */ }
  }), { rootMargin: '200px' });
  $$('#shows button').forEach((b) => near.observe(b));
}
let channels = [];
async function loadChannels() {
  try { channels = S.channels[0] ? await (await fetch('/channels', { headers: { 'x-sofa': token } })).json() : []; } catch { seen.channels = ''; }
  drawChannels();
}
function drawChannels() {
  $('#live').hidden = !channels.length;
  const q = $('#find-channel').value.trim().toLowerCase();
  const found = channels.filter((c) => (c.name + ' ' + c.group).toLowerCase().includes(q));
  $('#channels').replaceChildren(...found.slice(0, 40).map((c) => {
    const li = el('li'), b = btn('', '', () => { if (send({ t: 'play_channel', id: c.id })) tab('remote'); }), d = el('div');
    b.className = 'row'; d.append(el('b', '', c.name)); if (c.group) d.append(el('small', '', c.group)); b.append(d); li.append(b); return li;
  }), ...(found.length > 40 ? [el('p', 'none', `${found.length - 40} more. Type to find one.`)] : []));
}
$('#find-channel').oninput = drawChannels;
// ---------- search ----------
// Type here, tap a result, and it plays on the TV.
const isLink = (t) => t.includes('://') || (!/\s/.test(t) && /[^.]\.[a-z]{2,}(\/|$)/i.test(t));
function addToQueue(url, title = '') {
  if (S.role === 'guest' && !$('#my-name').value.trim()) { toast('Add your name first'); $('#my-name').focus(); return false; }
  return send({ t: 'add', url, title, by: S.role === 'guest' ? $('#my-name').value.trim() : S.name });
}
function finder(form, box, rest, { play, link }) {
  const input = form.querySelector('input'), clear = form.querySelector('.clear');
  let turn = 0, wait;
  const show = (...nodes) => { box.replaceChildren(...nodes); box.hidden = !nodes.length; if (rest) rest.hidden = nodes.length > 0; };
  const reset = () => { turn++; clearTimeout(wait); input.value = ''; clear.hidden = true; show(); };
  const ask = async (path, q) => { const r = await fetch(`/${path}?q=${encodeURIComponent(q)}`, { headers: { 'x-sofa': token } }); if (!r.ok) throw r.status; return r.json(); };
  async function go(q) {
    clearTimeout(wait); input.value = q; clear.hidden = false; input.blur();
    if (isLink(q)) { if (link(q)) reset(); return; }
    const mine = ++turn;
    show(...[...Array(6)].map(() => el('div', 'ghost')));
    let found = { videos: [], shows: [] };
    try { found = await ask('find', q); } catch { /* the button below still works */ }
    if (mine !== turn) return;
    const list = el('ul');
    if (play) for (const s of found.shows) {
      const li = el('li'), b = btn('', `Open ${s.name} on ${s.on}`, () => { if (send({ t: 'open_link', url: s.url })) tab('remote'); }), d = el('div');
      b.className = 'row';
      if (s.image) { const i = el('img', 'poster'); i.alt = ''; i.src = s.image; b.append(i); }
      d.append(el('b', '', s.name), el('small', '', s.on)); b.append(d); li.append(b); list.append(li);
    }
    for (const v of found.videos) {
      const url = `https://www.youtube.com/watch?v=${v.id}`, li = el('li'), pic = el('span', 'pic'), d = el('div');
      const b = btn('', `${play ? 'Play' : 'Add'} ${v.title}`, () => {
        if (!(play ? send({ t: 'open_link', url, title: v.title }) : addToQueue(url, v.title))) return;
        buzz(); list.querySelectorAll('li.on').forEach((x) => x.classList.remove('on')); li.classList.add('on');
        if (!play) toast('Added');
      });
      b.className = 'row'; pic.append(thumb(v.id)); if (v.length) pic.append(el('i', '', v.length));
      d.append(el('b', '', v.title), el('small', '', v.by)); b.append(pic, d); li.append(b);
      if (play) { const add = btn('', `Add ${v.title} to the queue`, () => { if (addToQueue(url, v.title)) { buzz(); toast('Added to the queue'); } }); add.className = 'plus'; add.innerHTML = icon('add'); li.append(add); }
      list.append(li);
    }
    const none = found.videos.length + found.shows.length ? [] : [el('p', 'none', 'Nothing found')];
    show(...none, list, ...(play ? [btn('Search on the TV instead', '', () => { if (send({ t: 'search', q })) { reset(); tab('remote'); } })] : []));
    box.lastChild.classList.toggle('wide', !!play);
  }
  form.onsubmit = (e) => { e.preventDefault(); const q = input.value.trim(); if (q) go(q); };
  clear.onclick = () => { reset(); input.focus(); };
  input.oninput = () => {
    const q = input.value.trim(), mine = ++turn;
    clearTimeout(wait); clear.hidden = !input.value;
    if (!q) return show();
    if (isLink(q)) return;
    wait = setTimeout(async () => {
      let all = []; try { all = await ask('suggest', q); } catch { return; }
      if (mine !== turn) return;
      const list = el('ul', 'hints');
      list.append(...all.map((t) => { const li = el('li'), b = btn('', '', () => go(t)); b.className = 'row'; b.innerHTML = icon('search'); b.append(el('b', '', t)); li.append(b); return li; }));
      if (all.length) show(list);
    }, 120);
  };
}
finder($('#link'), $('#results'), $('#browse'), { play: true, link: (url) => send({ t: 'open_link', url }) });
finder($('#add'), $('#add-results'), null, { play: false, link: addToQueue });
$('#my-name').value = store.get('name') || '';
$('#my-name').onchange = () => store.set('name', $('#my-name').value.trim());
$('#name-form').onsubmit = (e) => { e.preventDefault(); $('#my-name').blur(); };
$('#play-queue').onclick = () => send({ t: 'play_queue' });
$('#next').onclick = () => send({ t: 'next' });
$$('#sleep button').forEach((b) => (b.onclick = () => send({ t: 'sleep', minutes: +b.dataset.m })));
$('#settings').onsubmit = (e) => {
  e.preventDefault();
  const f = e.target.elements;
  if (send({ t: 'settings', name: f.name.value, accent: f.accent.value, idle_minutes: Math.max(0, Math.min(240, parseInt(f.idle.value, 10) || 0)) })) { document.activeElement.blur(); toast('Saved'); }
};
$('#add-app').onsubmit = (e) => {
  e.preventDefault();
  const f = e.target.elements;
  if (!f.name.value.trim() || !f.url.value.trim()) return toast('It needs a name and an address');
  if (send({ t: 'add_app', name: f.name.value, url: f.url.value })) e.target.reset();
};
$('#new-code').onclick = () => { if (confirm('Sign out every guest and make a new code?') && send({ t: 'new_guest_code' })) toast('New code is on the TV'); };
$('#look').onchange = () => send({ t: 'look', how: $('#look').value });
$$('#pick-look button').forEach((b) => (b.onclick = () => send({ t: 'look', how: b.dataset.l })));
let programs = [];
const gameArt = {};
function drawGames() {
  $('#games').replaceChildren(...S.installed.map((g) => {
    const b = btn('', g.name, () => { if (send({ t: 'open_installed', id: g.id })) tab('remote'); }); b.append(el('b', '', g.name));
    if (g.art) paintGame(b, g.id);
    return b;
  }));
  $('#games-title').hidden = !S.installed.length;
  $('#free-title').hidden = !S.free.length;
  $('#free').replaceChildren(...S.free.map((g) => {
    const b = btn('', `Get ${g.name}`, () => send({ t: 'get_game', id: g.id })); b.disabled = g.busy;
    b.dataset.get = g.id; b.append(el('b', '', g.name)); if (g.busy) b.append(el('i')); if (g.art) paintGame(b, g.id, `/free/${g.id}`);
    return b;
  }));
  $('#my-games').replaceChildren(...S.installed.map((g) => { const li = el('li'), d = el('div'); d.append(el('b', '', g.name)); li.append(d, btn('Remove', `Remove ${g.name}`, () => send({ t: 'remove_game', id: g.id }))); return li; }));
}
function drawGot() {
  const [id, far] = S.got || [];
  for (const g of S.free) {
    const b = document.querySelector(`[data-get="${g.id}"]`);
    if (!b || !g.busy) continue;
    const mine = g.id === id;
    b.querySelector('b').textContent = `${g.name}: ${!mine ? 'waiting' : far == null ? 'starting' : far > 99 ? 'installing' : far + '%'}`;
    b.querySelector('i').style.width = (mine && far || 0) + '%';
  }
}
$$('#setup button').forEach((b) => (b.onclick = () => { if (send({ t: 'open_settings', what: b.dataset.s })) { tab('remote'); use('pad'); } }));
async function paintGame(b, id, from = `/installed/${id}?tile`) {
  try {
    if (!gameArt[id]) { const r = await fetch(from, { headers: { 'x-sofa': token } }); if (!r.ok) return; gameArt[id] = URL.createObjectURL(await r.blob()); }
    b.style.backgroundImage = `url(${gameArt[id]})`;
  } catch { /* it keeps its name */ }
}
function drawPrograms() {
  const q = $('#find-program').value.trim().toLowerCase();
  $('#programs').replaceChildren(...programs.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 40).map((p) => {
    const li = el('li'), d = el('div'); d.append(el('b', '', p.name));
    li.append(d, btn('Add', `Add ${p.name}`, () => { if (send({ t: 'add_game', id: p.id })) { programs = programs.filter((x) => x !== p); drawPrograms(); toast(`${p.name} added`); } }));
    return li;
  }));
}
$('#more-games').onclick = async () => {
  try { programs = await (await fetch('/programs', { headers: { 'x-sofa': token } })).json(); } catch { return toast('Try that again'); }
  $('#more-games').hidden = true; $('#find-program').hidden = false; $('#find-program').focus(); drawPrograms();
};
$('#find-program').oninput = () => drawPrograms();
$('#autostart').onchange = () => { if (send({ t: 'autostart', how: $('#autostart').value })) toast('Saved'); };
$('#rescan').onclick = () => { if (send({ t: 'rescan' })) toast('Looking'); };

// ---------- drawing ----------
const seen = {};
// Only redraw a list when it changed, so a tap never lands on a moving target.
const changed = (key, v) => { const s = JSON.stringify(v); if (seen[key] === s) return false; seen[key] = s; return true; };
const thumb = (v) => { const i = el('img'); i.alt = ''; i.loading = 'lazy'; i.src = `https://i.ytimg.com/vi/${v}/mqdefault.jpg`; return i; };

function render() {
  const guest = S.role === 'guest';
  $('#gate').hidden = true; $('#app').hidden = false;
  document.body.classList.toggle('guest', guest);
  document.documentElement.style.setProperty('--accent', S.accent);
  $('#name-form').hidden = !guest;
  if (guest) tab('queue');
  drawQueue(guest);
  if (guest) { $('#status').textContent = S.name ? `${S.name}'s TV` : 'Add something to the TV'; return; }

  const at = S.screen.at, title = S.now && S.now.title;
  $('#status').textContent = at === 'app' || at === 'program' ? S.screen.name : at === 'sleep' ? 'Asleep'
    : at === 'video' ? (S.videos.find((v) => v.id === S.screen.id) || {}).title || 'Video'
    : at === 'phone' ? (S.phone.find((f) => f.id === S.screen.id) || {}).name || 'From a phone'
    : at === 'live' ? (S.channel && S.channel.name) || 'Live TV'
    : at === 'cast' ? (S.cast && S.cast.title) || 'Casting'
    : at === 'game' ? (GAMES.find((g) => g.id === S.game) || {}).name || 'Game'
    : at === 'queue' ? title || 'Queue' : 'Home';

  const media = ['video', 'phone', 'cast', 'queue'].includes(at) && S.progress && S.progress[1] > 0;
  if (changed('spot', media ? S.progress : null)) { spot = media ? { at: S.progress[0], length: S.progress[1], on: S.progress[2], when: Date.now() } : null; drawSpot(); }
  if (changed('channels', S.channels)) loadChannels();
  if (changed('shows', S.shows) && S.shows) loadShows();
  if (changed('city', S.city)) $('#city input').value = S.city;
  if (changed('later', S.later)) $('#later').replaceChildren(...S.later.map(([at, id, text]) => {
    const li = el('li'), d = el('div'); d.append(el('b', '', text), el('small', '', `At ${new Date(at * 1000).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`));
    li.append(d, btn('Cancel', `Cancel ${text}`, () => send({ t: 'cancel_say', id }))); return li;
  }));
  $('#video-keys').hidden = at !== 'video';
  $('#pp').hidden = ['home', 'ambient', 'sleep', 'game', 'program'].includes(at);
  if (changed('apps', S.apps)) {
    $('#apps').replaceChildren(...S.apps.map((a) => { const b = btn('', '', () => { if (send({ t: 'open_app', id: a.id })) tab('remote'); }); paintBrand(b, a); return b; }));

    $('#edit-apps').replaceChildren(...S.apps.map((a, i) => {
      const li = el('li'), d = el('div'), m = el('span', 'mark'); paintBrand(m, a); d.append(el('b', '', a.name));
      li.append(m, d);
      if (i) li.append(btn('Up', `Move ${a.name} up`, () => send({ t: 'move_app', id: a.id, up: true })));
      li.append(btn('Remove', `Remove ${a.name}`, () => confirm(`Remove ${a.name} from the TV?`) && send({ t: 'remove_app', id: a.id })));
      return li;
    }));
  }
  if (changed('screen', S.screen)) speed = 0;
  if (changed('ideas', S.apps)) $('#ideas').replaceChildren(...IDEAS.filter(([n]) => !S.apps.some((a) => a.name === n)).map(([name, url]) => { const b = btn('', `Add ${name}`, () => { if (send({ t: 'add_app', name, url })) toast(`${name} added`); }); paintBrand(b, { name, url, color: '#303338' }); return b; }));
  if (changed('phone', [S.phone, S.screen.id])) {
    const on = S.phone.length > 0;
    $('#phone-files').replaceChildren(...S.phone.map((f) => {
      const li = el('li'), b = btn('', '', () => send({ t: 'show_phone', id: f.id })), d = el('div');
      const keep = btn('Keep', `Keep ${f.name} on the TV computer`, () => { if (send({ t: 'keep_phone', id: f.id })) toast('Copying it to the TV computer'); });
      b.className = 'row'; d.append(el('b', '', f.name));
      if (f.id === S.screen.id) d.append(el('small', '', 'On the TV now'));
      b.append(d); li.append(b, keep); return li;
    }));
    $('#stop-phone').hidden = !on;
  }
  $('#videos-title').hidden = !S.videos.length;
  if (changed('videos', S.videos)) {
    $('#videos').replaceChildren(...(S.videos.length ? S.videos.map((v) => {
      const li = el('li'), b = btn('', '', () => { if (send({ t: 'play_video', id: v.id })) tab('remote'); });
      const d = el('div'); b.className = 'row'; d.append(el('b', '', v.title)); b.append(d);
      li.append(b); return li;
    }) : []));
  }
  if (changed('installed', [S.installed, S.free])) drawGames();
  if (changed('field', S.field)) drawField();
  if (changed('got', [S.got, S.free])) drawGot();
  $('#pick-look').hidden = !S.choosing;
  if (changed('look', S.look)) $('#look').value = S.look;
  if (changed('sounds', S.sounds)) $('#tv-sounds').checked = S.sounds;
  if (changed('autostart', S.autostart)) $('#autostart').value = S.autostart;
  if (changed('settings', [S.name, S.accent, S.idle_minutes])) {
    const f = $('#settings').elements;
    f.name.value = S.name; f.accent.value = S.accent; f.idle.value = S.idle_minutes;
  }
  $('#sleep-text').textContent = S.sleep_at ? `The TV goes dark at ${new Date(S.sleep_at * 1000).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : '';
  $('#sleep-text').hidden = !S.sleep_at;
}
function drawQueue(guest) {
  if (!changed('queue', [S.now, S.queue])) return;
  const text = (i) => { const d = el('div'); d.append(el('b', '', i.title)); if (i.by) d.append(el('small', '', `Added by ${i.by}`)); return d; };
  $('#now').replaceChildren(...(S.now ? [thumb(S.now.video), text(S.now)] : [el('p', 'none', 'Nothing is playing')]));
  $('#queue').replaceChildren(...(S.queue.length ? S.queue.map((i) => {
    const li = el('li');
    if (guest) { li.append(thumb(i.video), text(i)); return li; }
    const play = btn('', `Play ${i.title} now`, () => send({ t: 'play_item', id: i.id }));
    play.className = 'row'; play.append(thumb(i.video), text(i));
    li.append(play, btn('Remove', `Remove ${i.title}`, () => send({ t: 'remove', id: i.id })));
    return li;
  }) : [el('p', 'none', 'The queue is empty')]));
}
tab('apps');
connect();
