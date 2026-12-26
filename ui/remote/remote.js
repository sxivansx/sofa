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

let S = null, ws = null, wait = 500, retry = 0;
const send = (m) => {
  if (ws && ws.readyState === 1) { ws.send(JSON.stringify(m)); return true; }
  toast('Not connected to the TV');
  return false;
};
function connect() {
  token = codes[0];
  if (!token) return gate('Scan the code on the TV to connect this phone.');
  let denied = false, greeted = false;
  ws = new WebSocket(`ws://${location.host}/ws`);
  ws.onopen = () => ws.send(token);
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.ev === 'denied') {
      denied = true;
      for (const k of ['host', 'guest']) if (store.get(k) === token) store.set(k, '');
      codes = codes.filter((c) => c !== token);
      if (codes.length) connect(); else gate('That code has expired. Scan the one on the TV now.');
    }
    if (m.ev === 'error') toast(m.text);
    if (m.ev === 'read') sendPiece(m);
    if (m.ev === 'state') { store.set(m.role, token); const back = !greeted; greeted = true; S = m; wait = 500; render(); if (back && m.role === 'host') offer(); }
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
function gate(text) { $('#gate-text').textContent = text; $('#gate').hidden = false; $('#app').hidden = true; }

let toastTimer;
function toast(t) {
  $('#toast').textContent = t; $('#toast').classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('on'), 2600);
}
const buzz = () => navigator.vibrate && navigator.vibrate(8);
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
const btn = (text, label, fn) => { const b = el('button', '', text); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.onclick = fn; return b; };
const clock = (s) => { s = Math.floor(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };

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
  $('#mode').textContent = what === 'dpad' ? 'Use trackpad' : 'Use arrows';
  $('#see').classList.toggle('on', what === 'mirror');
  look();
}
$('#mode').onclick = () => use(surface === 'dpad' ? 'pad' : 'dpad');
$('#see').onclick = () => use(surface === 'mirror' ? 'dpad' : 'mirror');

// A picture of the TV, a new one as soon as the last has arrived.
let looking = false;
async function look() {
  if (looking) return;
  looking = true;
  const img = $('#tv-picture');
  while (surface === 'mirror' && !$('#tab-remote').hidden && !document.hidden && ws && ws.readyState === 1) {
    try {
      const r = await fetch('/screen', { headers: { 'x-sofa': token } });
      if (r.ok) { const old = img.src; img.src = URL.createObjectURL(await r.blob()); await img.decode().catch(() => {}); if (old) URL.revokeObjectURL(old); }
    } catch { /* try again */ }
    await new Promise((f) => setTimeout(f, 400));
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
$('#type').onclick = () => { $('#typing').hidden = !$('#typing').hidden; typed = $('#text').value = ''; if (!$('#typing').hidden) $('#text').focus(); };
$('#text').oninput = () => {
  const now = $('#text').value;
  let same = 0;
  while (same < typed.length && same < now.length && typed[same] === now[same]) same++;
  for (let i = same; i < typed.length; i++) send({ t: 'backspace' });
  if (now.length > same) send({ t: 'text', s: now.slice(same) });
  typed = now;
};
$('#text').onkeydown = (e) => { if (e.key === 'Backspace' && !$('#text').value) send({ t: 'backspace' }); };
$('#typing').onsubmit = (e) => { e.preventDefault(); send({ t: 'key', k: 'ok' }); typed = $('#text').value = ''; };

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
  $$('nav button').forEach((b) => b.classList.toggle('on', b.dataset.tab === name));
  look();
}
$$('nav button').forEach((b) => (b.onclick = () => tab(b.dataset.tab)));

// ---------- forms ----------
const field = (form, fn) => (form.onsubmit = (e) => {
  e.preventDefault();
  const i = form.querySelector('input'), v = i.value.trim();
  if (v && fn(v)) { i.value = ''; i.blur(); }
});
field($('#link'), (url) => { const link = !/\s/.test(url) && /[^.]\.[^.]/.test(url) || url.includes('://'); const ok = send(link ? { t: 'open_link', url } : { t: 'search', q: url }); if (ok) tab('remote'); return ok; });
field($('#say'), (text) => { const minutes = +$('#when').value, ok = send({ t: 'say', text, minutes }); if (ok) toast(minutes ? `The TV will say it in ${minutes} minutes` : 'It is on the TV'); return ok; });
// These two may be sent empty, to turn something off.
for (const [form, make] of [['#city', (name) => ({ t: 'city', name })], ['#channel-list', (from) => ({ t: 'channels', from })]]) {
  $(form).onsubmit = (e) => { e.preventDefault(); const i = $(form + ' input'); if (send(make(i.value.trim()))) { i.blur(); toast('Checking'); } };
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
field($('#add'), (url) => {
  if (S.role === 'guest' && !$('#my-name').value.trim()) { toast('Add your name first'); $('#my-name').focus(); return false; }
  return send({ t: 'add', url, by: S.role === 'guest' ? $('#my-name').value.trim() : S.name });
});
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
  $('#status').textContent = at === 'app' ? `On ${S.screen.name}` : at === 'sleep' ? 'Asleep. Press anything to wake it'
    : at === 'video' ? `Playing ${(S.videos.find((v) => v.id === S.screen.id) || {}).title || 'a video'}`
    : S.mirror === 'showing' ? "Showing a phone's screen"
    : at === 'phone' ? `Showing ${(S.phone.find((f) => f.id === S.screen.id) || {}).name || 'a file from a phone'}`
    : at === 'live' ? `Watching ${(S.channel && S.channel.name) || 'live TV'}`
    : at === 'cast' ? `Playing ${(S.cast && S.cast.title) || 'something from a phone app'}`
    : at === 'queue' ? (title ? `Playing ${title}` : 'Waiting for the first video') : 'On the home screen';

  const media = ['video', 'phone', 'cast', 'queue'].includes(at) && S.progress && S.progress[1] > 0;
  if (changed('spot', media ? S.progress : null)) { spot = media ? { at: S.progress[0], length: S.progress[1], on: S.progress[2], when: Date.now() } : null; drawSpot(); }
  if (changed('channels', S.channels)) loadChannels();
  if (changed('city', S.city)) $('#city input').value = S.city;
  if (changed('later', S.later)) $('#later').replaceChildren(...S.later.map(([at, id, text]) => {
    const li = el('li'), d = el('div'); d.append(el('b', '', text), el('small', '', `At ${new Date(at * 1000).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`));
    li.append(d, btn('Cancel', `Cancel ${text}`, () => send({ t: 'cancel_say', id }))); return li;
  }));
  $('#video-keys').hidden = at !== 'video';
  if (changed('apps', S.apps)) {
    $('#apps').replaceChildren(...S.apps.map((a) => { const b = btn(a.name, '', () => { if (send({ t: 'open_app', id: a.id })) tab('remote'); }); b.style.background = a.color; return b; }));
    $('#edit-apps').replaceChildren(...S.apps.map((a, i) => {
      const li = el('li'), d = el('div'); d.append(el('b', '', a.name));
      li.append(d);
      if (i) li.append(btn('Up', `Move ${a.name} up`, () => send({ t: 'move_app', id: a.id, up: true })));
      li.append(btn('Remove', `Remove ${a.name}`, () => confirm(`Remove ${a.name} from the TV?`) && send({ t: 'remove_app', id: a.id })));
      return li;
    }));
  }
  if (changed('screen', S.screen)) speed = 0;
  if (changed('ideas', S.apps)) $('#ideas').replaceChildren(...IDEAS.filter(([n]) => !S.apps.some((a) => a.name === n)).map(([name, url]) => btn(name, `Add ${name}`, () => send({ t: 'add_app', name, url }))));
  if (changed('phone', [S.phone, S.screen.id])) {
    const on = S.phone.length > 0;
    $('#phone-files').replaceChildren(...S.phone.map((f) => {
      const li = el('li'), b = btn('', '', () => send({ t: 'show_phone', id: f.id })), d = el('div');
      const keep = btn('Keep', `Keep ${f.name} on the TV computer`, () => { if (send({ t: 'keep_phone', id: f.id })) toast('Copying it to the TV computer'); });
      b.className = 'row'; d.append(el('b', '', f.name));
      if (f.id === S.screen.id) d.append(el('small', '', 'On the TV now'));
      b.append(d); li.append(b, keep); return li;
    }));
    $('#stop-phone').hidden = !on; $('#files-hint').hidden = !on;
    $('#files-hint').textContent = 'Keep this page open until a video has had time to copy. Long ones take a few minutes.';
  }
  if (changed('mirror', [S.mirror, S.os])) {
    $('#mirror-iphone').textContent = S.mirror === 'showing' ? "A phone's screen is on the TV. Press Home to close it."
      : S.mirror === 'ready' ? 'iPhone: open Control Centre, tap Screen Mirroring and pick Sofa.'
      : 'iPhone: install UxPlay on the TV computer, then restart Sofa.';
    $('#mirror-android').textContent = S.os === 'windows'
      ? 'Android: open the Wireless Display app on the TV computer, then use Smart View or Cast on the phone. Pixel phones can\'t do this.'
      : 'Android: the built-in option only works when the TV computer runs Windows.';
  }
  if (changed('videos', S.videos)) {
    $('#videos').replaceChildren(...(S.videos.length ? S.videos.map((v) => {
      const li = el('li'), b = btn('', '', () => { if (send({ t: 'play_video', id: v.id })) tab('remote'); });
      const d = el('div'); b.className = 'row'; d.append(el('b', '', v.title)); b.append(d);
      if (v.at) d.append(el('small', '', `Carry on from ${clock(v.at)}`));
      li.append(b); return li;
    }) : [el('p', 'none', 'No videos found. Put some in the Movies or Videos folder on the TV computer, then look again in Settings.')]));
  }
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
connect();
