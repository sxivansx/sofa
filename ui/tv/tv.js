'use strict';
const $ = (s) => document.querySelector(s);
const token = location.hash.slice(1);
let S = null, ws = null;
let focus = { row: 0, cols: {}, top: -1 };
let ambient = false, lastKey = Date.now();
let pairing = false, choice = '';

// ---------- connection ----------
const send = (m) => ws && ws.readyState === 1 && ws.send(JSON.stringify(m));
function connect() {
  ws = new WebSocket(`ws://${location.host}/ws`);
  ws.onopen = () => { ws.send(token); document.body.classList.remove('offline'); };
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.ev === 'state') { S = m; render(); ytSound(); }
    if (m.ev === 'toast') toast(m.text);
    if (m.ev === 'player' && S) control(m);
    if (m.ev === 'pad' && game) game.pad(m);
    if (m.ev === 'say') { say(m.text); if (m.ring) ring(); }
  };
  ws.onclose = () => { document.body.classList.add('offline'); setTimeout(connect, 1500); };
}

// ---------- helpers ----------
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
const clock = (s) => {
  s = Math.max(0, Math.floor(s || 0));
  const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`;
};
let toastTimer;
function toast(text) {
  $('#toast').textContent = text;
  $('#toast').classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('on'), 3500);
}
let sayTimer;
function say(text) {
  $('#say').textContent = text;
  $('#say').classList.add('on');
  clearTimeout(sayTimer);
  sayTimer = setTimeout(() => $('#say').classList.remove('on'), 9000);
}
// Two soft notes, so a timer is heard from the kitchen.
function ring() {
  const c = new AudioContext();
  [0, 0.35, 1.2, 1.55].forEach((t, i) => {
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.value = i % 2 ? 660 : 880;
    g.gain.setValueAtTime(0.0001, c.currentTime + t);
    g.gain.exponentialRampToValueAtTime(0.4, c.currentTime + t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + t + 0.7);
    o.connect(g).connect(c.destination); o.start(c.currentTime + t); o.stop(c.currentTime + t + 0.8);
  });
  setTimeout(() => c.close(), 3000);
}
let infoTimer;
function showInfo(stay) {
  document.querySelectorAll('.info').forEach((i) => i.classList.add('on'));
  clearTimeout(infoTimer);
  if (!stay) infoTimer = setTimeout(() => document.querySelectorAll('.info').forEach((i) => i.classList.remove('on')), 4500);
}

// Moving around ticks, choosing thuds. Made here, so there are no files to load.
let speaker = null;
function sound(kind) {
  if (!S || !S.sounds) return;
  speaker ||= new AudioContext();
  const now = speaker.currentTime, [from, to, long, loud] = { move: [1500, 900, .028, .05], stop: [320, 210, .05, .06], pick: [720, 380, .07, .1], back: [480, 300, .06, .07] }[kind];
  const o = speaker.createOscillator(), g = speaker.createGain();
  o.type = 'triangle';
  o.frequency.setValueAtTime(from, now); o.frequency.exponentialRampToValueAtTime(to, now + long);
  g.gain.setValueAtTime(loud, now); g.gain.exponentialRampToValueAtTime(.0001, now + long);
  o.connect(g).connect(speaker.destination); o.start(now); o.stop(now + long + .01);
}

// ---------- new on streaming ----------
let shows = [], showKey = 0;
const cards = {};
async function loadShows() {
  if (S.shows === showKey) return;
  showKey = S.shows;
  try { shows = await (await fetch(`/shows?k=${token}`)).json(); } catch { showKey = 0; return; }
  drawHome();
  // Full pictures are big. Small copies keep an old computer smooth.
  for (const s of shows) {
    if (cards[s.id]) continue;
    try {
      const b = await createImageBitmap(await (await fetch(showArt.url(s.id))).blob(), { resizeWidth: 480, resizeQuality: 'medium' });
      const c = new OffscreenCanvas(b.width, b.height); c.getContext('2d').drawImage(b, 0, 0); b.close();
      cards[s.id] = URL.createObjectURL(await c.convertToBlob({ type: 'image/jpeg', quality: .82 }));
    } catch { continue; }
    document.querySelectorAll(`[data-show="${s.id}"]`).forEach(paintShow);
  }
}
const paintShow = (f) => { const c = cards[f.dataset.show]; if (c) f.style.backgroundImage = `url(${c})`; };
const sameService = (s, name) => s.on.toLowerCase().startsWith(name.toLowerCase());

// ---------- live TV ----------
let channels = [], channelKey = '["0"]';
async function loadChannels() {
  const key = JSON.stringify(S.channels);
  if (key === channelKey) return;
  channelKey = key;
  try { channels = S.channels[0] ? await (await fetch(`/channels?k=${token}`)).json() : []; } catch { channelKey = ''; }
  drawHome();
}

// ---------- home ----------
function rows() {
  const out = [];
  const half = S.videos.filter((v) => v.at > 0);
  if (half.length) out.push({ key: 'half', title: 'Keep watching', items: half.map(videoTile) });
  out.push({ key: 'apps', title: 'Apps', items: S.apps.map((a) => ({ name: a.name, app: a, ...appArt(a), go: { t: 'open_app', id: a.id } })) });
  if (shows.length) out.push({ key: 'shows', title: 'New on streaming', items: shows.map((s) => ({ name: s.name, show: s.id, kind: [s.on, s.kind].filter(Boolean).join('  ·  '), go: { t: 'open_link', url: s.url } })) });
  const party = { name: 'Queue', color: '#26292e', icon: icon('queue_music'), kind: S.now ? S.now.title : '', go: { t: 'play_queue' } };
  out.push({ key: 'queue', title: 'Together', items: [party,
    ...S.queue.map((i) => ({ thumb: i.video, sub: i.title, kind: i.by || '', go: { t: 'play_item', id: i.id } })),
    { name: 'Phone', color: '#26292e', icon: icon('smartphone'), pair: true }] });
  if (channels.length) out.push({ key: 'live', title: 'Live TV', items: channels.slice(0, 100).map((c) => ({ name: c.name, color: '#26303a', logo: c.logo, kind: c.group, go: { t: 'play_channel', id: c.id } })) });
  if (S.videos.length) out.push({ key: 'videos', title: 'On this computer', items: S.videos.map(videoTile) });
  const games = { key: 'games', title: 'Games', items: S.installed.map((g) => ({ name: g.name, installed: g.id, has: g.art, kind: g.from, color: '#2b3038', go: { t: 'open_installed', id: g.id } })) };
  const free = { key: 'free', title: 'Get games', items: S.free.map((g) => ({ name: g.name, free: g.id, has: g.art, busy: g.busy, kind: g.busy ? 'Downloading' : g.kind, color: '#2b3038', go: { t: 'get_game', id: g.id } })) };
  out.push({ key: 'setup', title: 'Settings', items: [['wifi', 'Wi-Fi', 'wifi'], ['bluetooth', 'Bluetooth', 'bluetooth'], ['display', 'Display', 'desktop_windows'], ['sound', 'Sound', 'volume_up']]
    .map(([what, name, i]) => ({ name, color: '#26292e', icon: icon(i), go: { t: 'open_settings', what } }))
    .concat(S.look === 'console' ? { name: 'TV look', color: '#26292e', icon: icon('live_tv'), go: { t: 'look', how: 'tv' } } : { name: 'Console look', color: '#26292e', icon: icon('sports_esports'), go: { t: 'look', how: 'console' } }) });
  const play = [games, free].filter((r) => r.items.length);
  // A console opens on its games.
  if (S.look === 'console') out.unshift(...play); else out.splice(out.findIndex((r) => r.key === 'queue') + 1, 0, ...play);
  return out;
}
// An app borrows the picture of the biggest new show it has.
const appArt = (a) => {
  const s = shows.filter((x) => sameService(x, a.name));
  return s.length ? { art: s[0].id } : {};
};
const videoTile = (v) => ({
  name: v.title, color: '#24302c', film: v.id, seen: v.length ? v.at / v.length : 0,
  kind: v.at > 0 && v.length ? `${Math.max(1, Math.round((v.length - v.at) / 60))} min left` : '', go: { t: 'play_video', id: v.id },
});

// ---------- artwork ----------
let artKey = '', artSide = 0, heroKey = '', artTimer;
function showArt(i) {
  const words = [i.name || i.sub, i.kind, i.free].join('|');
  if (words !== heroKey) {
    heroKey = words;
    $('#hero').classList.add('change');
    $('#kind').textContent = i.kind || '';
    $('#title').textContent = i.name || i.sub;
    $('#go').textContent = i.free ? i.busy ? 'Downloading' : 'Get' : i.pair ? 'Connect' : i.app || i.show || !i.go || i.go.t === 'play_queue' ? 'Open' : 'Play';
    void $('#hero').offsetWidth;
    $('#hero').classList.remove('change');
  }
  const still = i.film && stills[i.film];
  const pic = i.has ? i.free ? freeArt(i.free) : installedArt(i.installed) : i.show || i.art ? showArt.url(i.show || i.art) : i.thumb ? `https://i.ytimg.com/vi/${i.thumb}/hqdefault.jpg` : still || '/img/earth.jpg';
  if (pic === artKey) return;
  artKey = pic;
  clearTimeout(artTimer);
  // Wait for the picture, and don't load every one that is scrolled past.
  artTimer = setTimeout(async () => {
    const img = new Image(); img.src = pic;
    try { await img.decode(); } catch { return; }
    if (artKey !== pic) return;
    artSide ^= 1;
    const [a, b] = document.querySelectorAll('#art div'), next = artSide ? a : b, last = artSide ? b : a;
    next.style.backgroundImage = `url(${pic})`;
    next.classList.add('on'); last.classList.remove('on');
  }, artKey ? 160 : 0);
}
const freeArt = (id) => `/free/${id}?k=${token}`;
const installedArt = (id, tile) => `/installed/${id}?k=${token}${tile ? '&tile' : ''}`;
showArt.url = (id) => `/show/${id}?k=${token}`;

// Take a still from each video, one at a time so an old computer keeps up.
const stills = {};
let filming = false;
function paintFilm(f) {
  const s = stills[f.dataset.film];
  if (s) { f.style.backgroundImage = `url(${s})`; f.classList.add('pic'); }
}
async function takeStills() {
  if (filming) return;
  filming = true;
  for (const v of S.videos.slice(0, 60)) {
    if (v.id in stills) continue;
    // Never compete with something that is playing.
    while (S.screen.at !== 'home') await new Promise((r) => setTimeout(r, 1000));
    stills[v.id] = await still(v.id);
    document.querySelectorAll(`[data-film="${v.id}"]`).forEach(paintFilm);
    if (S.screen.at === 'home') place();
  }
  filming = false;
}
function still(id) {
  return new Promise((done) => {
    const v = el('video'); v.muted = true; v.preload = 'metadata';
    const end = (r) => { clearTimeout(t); v.onerror = null; v.removeAttribute('src'); v.load(); done(r); };
    const t = setTimeout(() => end(''), 8000);
    v.onerror = () => end('');
    v.onloadedmetadata = () => { v.currentTime = Math.min(v.duration * 0.2 || 0, 300); };
    v.onseeked = () => {
      const c = el('canvas'); c.width = 960; c.height = 540;
      const k = Math.max(960 / v.videoWidth, 540 / v.videoHeight), w = v.videoWidth * k, h = v.videoHeight * k;
      try { c.getContext('2d').drawImage(v, (960 - w) / 2, (540 - h) / 2, w, h); end(c.toDataURL('image/jpeg', 0.7)); } catch { end(''); }
    };
    v.src = `/media/${id}?k=${token}`;
  });
}

let grid = [], drawn = '';
// A click is lost when its tile is redrawn before the button comes up, so go by what is there then.
$('#rows').addEventListener('mouseup', (e) => { const t = !e.button && e.target.closest('.tile'); if (t) t.pick(); });
function drawHome() {
  // Rows and queue items come and go, so follow the thing in focus, not its position.
  const was = grid[focus.row], item = was && was.items[col()];
  grid = rows();
  const same = was ? grid.findIndex((r) => r.key === was.key) : -1;
  focus.row = same >= 0 ? same : Math.min(focus.row, grid.length - 1);
  if (same >= 0 && item.go) {
    const i = grid[same].items.findIndex((x) => JSON.stringify(x.go) === JSON.stringify(item.go));
    if (i >= 0) focus.cols[was.key] = i;
  }
  const sig = JSON.stringify(grid);
  if (sig !== drawn) {
    drawn = sig;
    const track = el('div'); track.id = 'track';
    grid.forEach((r) => {
      const row = el('section', 'row'), strip = el('div', 'strip');
      row.append(el('h3', '', r.title), strip);
      r.items.forEach((i, n) => {
        const t = el('div', i.show || i.film || i.thumb || i.installed || i.free ? 'tile wide' : 'tile'), f = el('div', 'face');
        if (i.app) paintBrand(f, i.app);
        if (i.show) { f.dataset.show = i.show; f.classList.add('pic'); paintShow(f); }
        t.dataset.name = i.name || i.sub;
        if (i.color) f.style.backgroundColor = i.color;
        if (i.has) { f.classList.add('pic'); f.style.backgroundImage = `url("${i.free ? freeArt(i.free) : installedArt(i.installed, true)}")`; }
        if (i.busy) { t.classList.add('busy'); t.dataset.get = i.free; const s = el('div', 'seen'); s.append(el('i')); f.append(s); }
        if (i.thumb) f.style.backgroundImage = `url(https://i.ytimg.com/vi/${i.thumb}/mqdefault.jpg)`;
        if (i.icon) f.innerHTML = i.icon;
        if (i.logo) { const l = el('img', 'logo'); l.loading = 'lazy'; l.onerror = () => l.remove(); l.src = i.logo; f.append(l); }
        if (i.film) { f.dataset.film = i.film; paintFilm(f); }
        if (i.name && !i.app) f.append(el('b', '', i.name));
        if (i.seen) { const s = el('div', 'seen'), b = el('i'); b.style.width = Math.min(100, i.seen * 100) + '%'; s.append(b); f.append(s); }
        t.append(f);
        if (i.sub) t.append(el('p', '', i.sub));
        t.pick = () => { focus.row = grid.findIndex((x) => x.key === r.key); focus.cols[r.key] = n; focus.top = -1; lastKey = Date.now(); homeKey('Enter'); };
        strip.append(t);
      });
      track.append(row);
    });
    $('#rows').replaceChildren(track);
  }
  drawGot();
  place();
}
// Moves the bar on its own, because the rest hasn't changed.
function drawGot() {
  const [id, far] = S.got || [];
  document.querySelectorAll('[data-get]').forEach((t) => { t.querySelector('.seen i').style.width = (t.dataset.get === id && far || 0) + '%'; });
  const i = grid[focus.row] && grid[focus.row].items[col()];
  if (i && i.free && i.busy) $('#go').textContent = i.free !== id ? 'Waiting' : far == null ? 'Starting' : far > 99 ? 'Installing' : `${far}%`;
}
const col = () => {
  const r = grid[focus.row];
  return Math.min(focus.cols[r.key] || 0, r.items.length - 1);
};
function place() {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const c = col();
  document.querySelectorAll('.row').forEach((r, i) => {
    r.classList.toggle('on', i === focus.row);
    r.querySelectorAll('.tile').forEach((t, j) => t.classList.toggle('on', i === focus.row && j === c && !pairing && focus.top < 0));
  });
  const row = document.querySelectorAll('.row')[focus.row];
  const strip = row.querySelector('.strip');
  // The tile in focus stays put at the left and the row moves under it.
  if (S.look === 'console') strip.style.transform = `translateX(${-c * 9.4 * rem}px)`;
  else strip.style.transform = `translateX(${-Math.min(Math.max(0, strip.scrollWidth - innerWidth), strip.children[c].offsetLeft - 4.8 * rem)}px)`;
  const track = $('#track');
  const down = row.offsetTop;
  track.style.transform = `translateY(${-down}px)`;
  showArt(grid[focus.row].items[c]);
  drawGot();
  drawTop();
  $('#pair').classList.toggle('on', pairing || !S.paired);
}
// Which home screen, asked once each time Sofa starts. The last one is ready to go.
function drawChoose() {
  $('#choose').classList.toggle('on', S.choosing);
  if (!S.choosing) { choice = ''; return; }
  choice ||= S.look;
  document.querySelectorAll('#choose button').forEach((b) => b.classList.toggle('on', b.dataset.look === choice));
}
function chooseKey(k) {
  const was = choice;
  if (k === 'ArrowLeft') choice = 'tv';
  if (k === 'ArrowRight') choice = 'console';
  if (k === 'Enter') send({ t: 'look', how: choice });
  if (k === 'Escape') send({ t: 'look', how: S.look });
  sound(k === 'Enter' ? 'pick' : k === 'Escape' ? 'back' : was === choice ? 'stop' : 'move');
  drawChoose();
}
document.querySelectorAll('#choose button').forEach((b) => (b.onclick = () => { choice = b.dataset.look; chooseKey('Enter'); }));
// The bar along the top jumps to a row.
const tabs = () => S.look === 'console' ? [...grid.map((r, row) => ({ name: r.title, row })), { name: 'Phone', icon: 'settings_remote', pair: true }] : [
  { name: 'Home', row: 0 },
  ...grid.flatMap((r, row) => ({ shows: 'New', live: 'Live', videos: 'Library' }[r.key] ? [{ name: { shows: 'New', live: 'Live', videos: 'Library' }[r.key], row }] : [])),
  { name: 'Phone', icon: 'settings_remote', pair: true },
];
function drawTop() {
  const t = tabs(), here = Math.max(0, t.findIndex((x) => x.row === focus.row));
  $('#top').replaceChildren(...t.map((x, i) => {
    const e = el('span', focus.top === i && !pairing ? 'on' : focus.top < 0 && i === here ? 'here' : '');
    if (x.icon) e.innerHTML = icon(x.icon);
    e.append(x.name);
    e.onclick = () => { focus.top = i; homeKey('Enter'); };
    return e;
  }));
}
function homeKey(k) {
  if (S.choosing) return chooseKey(k);
  if (pairing) { pairing = false; sound('back'); place(); return; }
  const r = grid[focus.row], c = col(), was = JSON.stringify(focus);
  if (focus.top >= 0) {
    const t = tabs();
    if (k === 'ArrowRight') focus.top = Math.min(focus.top + 1, t.length - 1);
    if (k === 'ArrowLeft') focus.top = Math.max(focus.top - 1, 0);
    // The shelf changes along with the name above it.
    if (S.look === 'console' && t[focus.top].row != null) focus.row = t[focus.top].row;
    if (k === 'ArrowDown' || k === 'Escape') focus.top = -1;
    if (k === 'Enter') { const x = t[focus.top]; if (x.pair) pairing = true; else if (S.look !== 'console') { focus.row = x.row; focus.cols[grid[x.row].key] = 0; } focus.top = -1; }
  } else {
    if (k === 'ArrowRight') focus.cols[r.key] = Math.min(c + 1, r.items.length - 1);
    if (k === 'ArrowLeft') focus.cols[r.key] = Math.max(c - 1, 0);
    if (k === 'ArrowDown') focus.row = Math.min(focus.row + 1, grid.length - 1);
    if (k === 'ArrowUp') { if (S.look === 'console') focus.top = focus.row; else if (focus.row) focus.row -= 1; else focus.top = 0; }
    if (k === 'Escape') { focus.row = 0; focus.cols = {}; }
    if (k === 'Enter') {
      const i = r.items[c], t = document.querySelector('.tile.on');
      if (t) { t.classList.add('press'); setTimeout(() => t.classList.remove('press'), 110); }
      if (i.pair) pairing = true; else send(i.go);
    }
  }
  sound(k === 'Enter' ? 'pick' : k === 'Escape' ? 'back' : JSON.stringify(focus) === was || (r.items.length - 1 === c && k === 'ArrowRight') || (!c && k === 'ArrowLeft') ? 'stop' : 'move');
  place();
}

// Called just before the browser leaves for an app.
function splash(app) {
  const face = el('div');
  paintBrand(face, app);
  $('#splash').replaceChildren(face);
  $('#splash').classList.add('on');
  return true;
}
// Coming back with the browser's own Back can revive this page as it was left.
addEventListener('pageshow', () => $('#splash').classList.remove('on'));

// ---------- queue ----------
// A video stays behind its own picture until it is really moving.
function cover(id) {
  const c = $('#cover');
  c.classList.add('on');
  // The small one is there at once, and the big one lands on top of it.
  c.style.background = `url(https://i.ytimg.com/vi/${id}/mqdefault.jpg) center/cover`;
  c.removeAttribute('src');
  // Without a big picture YouTube sends a tiny grey one.
  c.onload = () => { if (c.naturalWidth < 200) { c.onload = null; c.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; } };
  c.src = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
}
let covered = null;
let yt = null, ytReady = false, ytItem = null, ytTick = 0;
function loadYouTube() {
  if (yt) return;
  yt = {};
  window.onYouTubeIframeAPIReady = () => {
    const box = el('div'); $('#yt').replaceChildren(box);
    yt = new YT.Player(box, {
      width: '100%', height: '100%', host: 'https://www.youtube.com',
      playerVars: { autoplay: 1, controls: 0, rel: 0, playsinline: 1, disablekb: 1, iv_load_policy: 3, origin: location.origin },
      events: {
        onReady: () => { ytReady = true; ytSound(); syncQueue(); },
        onStateChange: (e) => {
          if (e.data === YT.PlayerState.ENDED && ytItem) send({ t: 'ended', id: ytItem });
          if (e.data === YT.PlayerState.PLAYING) { showInfo(); setTimeout(() => $('#cover').classList.remove('on'), 1100); }
          if (e.data === YT.PlayerState.PAUSED) showInfo(true);
          reportYt();
        },
        onError: () => { const id = ytItem; if (id) setTimeout(() => send({ t: 'failed', id }), 1200); },
      },
    });
  };
  const s = el('script'); s.src = 'https://www.youtube.com/iframe_api';
  s.onerror = () => { yt = null; s.remove(); toast("YouTube isn't reachable right now"); };
  document.head.append(s);
}
function reportYt() {
  if (!ytReady || !ytItem || S.screen.at !== 'queue') return;
  const at = yt.getCurrentTime() || 0, length = yt.getDuration() || 0;
  send({ t: 'progress', id: 'queue', at, length, playing: yt.getPlayerState() === 1 });
}
function syncQueue() {
  const on = S.screen.at === 'queue';
  $('#queue').classList.toggle('playing', !!S.now);
  $('#queue').classList.toggle('alone', !S.queue.length && !(S.now && S.now.by));
  if (S.now) {
    $('#now-title').textContent = S.now.title;
    $('#now-by').textContent = S.now.by ? `Added by ${S.now.by}` : '';
    $('#up-next').textContent = S.queue.length ? `Next: ${S.queue[0].title}` : '';
    if (on && covered !== S.now.id) { covered = S.now.id; cover(S.now.video); showInfo(true); }
    if (on) loadYouTube();
  }
  if (!ytReady) return;
  if (on && S.now && ytItem !== S.now.id) {
    ytItem = S.now.id;
    yt.loadVideoById(S.now.video);
  } else if ((!on || !S.now) && ytItem && yt.getPlayerState() === 1) {
    yt.pauseVideo();
  }
  if (!S.now) { ytItem = covered = null; yt.stopVideo(); }
}
function queueKey(k) {
  if (k === 'Escape') return send({ t: 'home' });
  if (!ytReady || !S.now) return;
  if (k === ' ' || k === 'Enter') yt.getPlayerState() === 1 ? yt.pauseVideo() : yt.playVideo();
  if (k === 'ArrowLeft' || k === 'ArrowRight') { yt.seekTo(Math.max(0, yt.getCurrentTime() + (k === 'ArrowLeft' ? -10 : 10)), true); showInfo(); }
  if (k === 'ArrowDown' || k === 'ArrowUp') showInfo();
}

function ytSound() { if (!ytReady) return; yt.setVolume(S.volume[0]); S.volume[1] ? yt.mute() : yt.unMute(); }

// ---------- videos on this computer ----------
const player = $('#player');
let playing = null, stillPhoto = false, slides = false, subsOn = localStorage.getItem('subs') !== 'off';
function toggleSubs() {
  const t = player.textTracks[0];
  if (!t || !player.querySelector('track')) return toast('No subtitles for this one');
  subsOn = !subsOn;
  localStorage.setItem('subs', subsOn ? 'on' : 'off');
  t.mode = subsOn ? 'showing' : 'hidden';
  toast(subsOn ? 'Subtitles on' : 'Subtitles off');
}
// Your own videos, and whatever a phone is showing, share one screen.
const onScreen = () => (['video', 'phone', 'cast', 'live'].includes(S.screen.at) ? S.screen.id : null);
function syncVideo() {
  const id = onScreen();
  player.volume = S.volume[0] / 100; player.muted = S.volume[1];
  if (id === playing) return;
  if (playing) { reportVideo(); player.pause(); player.removeAttribute('src'); player.replaceChildren(); player.load(); $('#photo').removeAttribute('src'); }
  playing = id;
  stillPhoto = false;
  $('#video').classList.remove('photo', 'audio');
  if (!id) return;
  const at = S.screen.at;
  const v = at === 'cast' ? S.cast : at === 'live' ? S.channel : (at === 'phone' ? S.phone : S.videos).find((x) => x.id === id);
  if (at === 'cast' && (!v || v.id !== id)) return;
  $('#video-title').textContent = v ? v.name || v.title || 'From a phone' : '';
  $('#video-time').textContent = at === 'live' ? v.group : at === 'video' ? '' : 'Getting it from the phone';
  $('#video .bar i').style.width = 0;
  const src = at === 'cast' || at === 'live' ? v.url : `/${at === 'phone' ? 'phone' : 'media'}/${id}?k=${token}`;
  if (v && v.kind === 'photo') {
    stillPhoto = true;
    $('#video').classList.add('photo');
    $('#photo').src = src;
  } else {
    $('#video').classList.toggle('audio', !!v && v.kind === 'audio');
    player.src = src;
    if (at === 'video' && v && v.subs) {
      const t = el('track'); t.kind = 'subtitles'; t.src = `/subs/${id}?k=${token}`; t.default = true;
      player.append(t); t.track.mode = subsOn ? 'showing' : 'hidden';
    }
    player.onloadedmetadata = () => { if (v && v.at) player.currentTime = v.at; };
    player.play().catch(() => {});
  }
  showInfo();
}
$('#photo').onerror = () => { if (stillPhoto) { toast("The TV can't show that photo"); finished(); } };
const finished = () => send(S.screen.at === 'phone' ? { t: 'step_phone', by: 1 } : S.screen.at === 'video' ? { t: 'next_video' } : { t: 'home' });
const reportVideo = () => playing && player.duration && Number.isFinite(player.duration) && send({ t: 'progress', id: playing, at: player.currentTime, length: player.duration, playing: !player.paused });
player.onpause = () => { if (!player.ended) { showInfo(true); reportVideo(); } };
player.onplay = () => { showInfo(); reportVideo(); };
player.onseeked = () => reportVideo();
function control(m) {
  if (S.screen.at === 'queue') { if (ytReady && ytItem && m.do === 'seek') { yt.seekTo(m.at, true); setTimeout(reportYt, 300); } return; }
  if (!playing || stillPhoto) return;
  if (m.do === 'speed') { player.playbackRate = m.at; return toast(m.at === 1 ? 'Normal speed' : `${m.at} times speed`); }
  if (m.do === 'subs') return toggleSubs();
  if (m.do === 'play') player.play().catch(() => {});
  if (m.do === 'pause') player.pause();
  if (m.do === 'seek') { player.currentTime = Math.min(m.at, player.duration || m.at); showInfo(); }
}
player.onended = () => { reportVideo(); finished(); };
player.onerror = () => { if (playing) { toast(S.screen.at === 'live' ? "That channel isn't working" : "The TV can't play that file"); finished(); } };
player.ontimeupdate = () => {
  if (S.screen.at === 'live') return;
  $('#video-time').textContent = `${clock(player.currentTime)} of ${clock(player.duration)}`;
  $('#video .bar i').style.width = (player.currentTime / player.duration) * 100 + '%';
};
function videoKey(k) {
  if (k === 'Escape') return send({ t: 'home' });
  if (stillPhoto) {
    if (S.screen.at === 'cast') return;
    if (k === ' ' || k === 'Enter') { slides = !slides; toast(slides ? 'Slideshow on' : 'Slideshow off'); }
    if (k === 'ArrowLeft' || k === 'ArrowRight') send({ t: 'step_phone', by: k === 'ArrowLeft' ? -1 : 1 });
    return showInfo();
  }
  if (S.screen.at === 'live' && (k === 'ArrowUp' || k === 'ArrowDown')) return send({ t: 'step_channel', by: k === 'ArrowUp' ? -1 : 1 });
  if (k === ' ' || k === 'Enter') player.paused ? player.play().catch(() => {}) : player.pause();
  if (k === 'ArrowLeft') player.currentTime -= 10;
  if (k === 'ArrowRight') player.currentTime += 10;
  if (k === 'ArrowUp') toggleSubs();
  showInfo(player.paused);
}
setInterval(() => {
  if (playing && !player.paused && S.screen.at !== 'cast') reportVideo();
  if (ytItem) reportYt();
}, 5000);
setInterval(() => { if (slides && stillPhoto && S.screen.at === 'phone') send({ t: 'step_phone', by: 1 }); }, 7000);
// Phone apps ask how far along it is every second.
setInterval(() => { if (playing && !player.paused && S.screen.at === 'cast') reportVideo(); }, 1000);
setInterval(() => {
  if (ytReady && ytItem && yt.getDuration()) $('#queue .bar i').style.width = (yt.getCurrentTime() / yt.getDuration()) * 100 + '%';
}, 1000);

// ---------- games ----------
let game = null, gameOn = null, seated = '';
async function syncGame() {
  const id = S.screen.at === 'game' ? S.screen.id : null;
  if (id !== gameOn) {
    gameOn = id; seated = '';
    if (game) { game.stop(); game = null; }
    if (!id) return;
    try {
      const { default: start } = await import(`/games/${id}.js`);
      if (gameOn !== id || game) return;
      game = start($('#game'), { players: S.players, qr: S.guest_qr, volume: S.volume, feel: (p, m) => send({ t: 'feel', p, ...m }), exit: () => send({ t: 'home' }) });
      seated = JSON.stringify(S.players);
    } catch (e) { console.error(e); toast("That game didn't start"); send({ t: 'home' }); }
    return;
  }
  if (!game) return;
  game.volume(S.volume);
  if (seated !== JSON.stringify(S.players)) { seated = JSON.stringify(S.players); game.players(S.players); }
}

// ---------- installed games ----------
// Its picture fills the TV until the game's own window opens.
let starting = null;
function syncProgram() {
  const id = S.screen.at === 'program' ? S.screen.id : null;
  if (id === starting) return;
  starting = id;
  if (!id) return;
  const g = S.installed.find((x) => x.id === id);
  $('#program').style.backgroundImage = g && g.art ? `url("${installedArt(id)}")` : 'none';
  $('#program h1').textContent = S.screen.name;
}
// Someone brought Sofa back by hand, so it should be of use.
// The window can blink while it is being put away, which isn't someone coming back.
let away = 0;
document.addEventListener('visibilitychange', () => {
  const out = S && S.screen.at === 'program';
  if (document.hidden) away = out ? Date.now() : 0;
  else if (out && away && Date.now() - away > 1000) send({ t: 'home' });
});

// ---------- clock and photos ----------
let photo = -1, face = 0;
function nextPhoto() {
  if (!ambient || !S.photos) return;
  photo = (photo + 1 + Math.floor(Math.random() * Math.max(1, S.photos - 1))) % S.photos;
  const imgs = document.querySelectorAll('#ambient img');
  face ^= 1;
  imgs[face].onload = () => { imgs[face].classList.add('on'); imgs[face ^ 1].classList.remove('on'); };
  imgs[face].src = `/photo/${photo}?k=${token}`;
}
setInterval(nextPhoto, 25000);
function tick() {
  const d = new Date();
  const t = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  document.querySelectorAll('.clock').forEach((c) => (c.textContent = t));
  $('#date').textContent = d.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' });
  const w = S && S.weather;
  $('#sky').textContent = w ? `${w.now}° ${w.text}` : '';
  $('#ambient-sky').textContent = w ? `${w.now}° ${w.text} in ${S.city}. High ${w.high}°, low ${w.low}°. Weather data by Open-Meteo.com` : '';
  // Move the big clock a little each minute, so it never burns into the screen.
  $('#ambient-clock').style.transform = `translate(${(d.getMinutes() % 6) * 1.5}rem, ${-(d.getMinutes() % 4) * 1.5}rem)`;
  if (S) {
    const h = d.getHours();
    const hi = h < 5 ? 'Still up' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    $('#who').textContent = (S.name || 'S')[0].toUpperCase();
    $('#greeting').textContent = S.name ? `${hi}, ${S.name}` : hi;
    const idle = S.idle_minutes && S.paired && S.screen.at === 'home' && Date.now() - lastKey > S.idle_minutes * 60000;
    if (idle && !ambient) { ambient = true; render(); nextPhoto(); }
  }
}
setInterval(tick, 1000);

// Keep the screen on, except when it was asked to go dark. A video holds it on too.
let awake = null;
async function stayAwake() {
  const want = S && S.screen.at !== 'sleep' && !document.hidden;
  try {
    if (want && !awake) { awake = await navigator.wakeLock.request('screen'); awake.onrelease = () => (awake = null); }
    if (!want && awake) await awake.release();
  } catch { /* the browser said no */ }
}
setInterval(stayAwake, 10000);

// A game controller works as a remote on Sofa's own screens.
const PAD = { 0: 'Enter', 1: 'Escape', 3: ' ', 9: 'Enter', 12: 'ArrowUp', 13: 'ArrowDown', 14: 'ArrowLeft', 15: 'ArrowRight' };
const held = {};
function pads() {
  const now = Date.now(), down = new Set();
  for (const g of navigator.getGamepads()) {
    if (!g) continue;
    g.buttons.forEach((b, i) => b.pressed && PAD[i] && down.add(PAD[i]));
    if (g.axes[0] < -0.6) down.add('ArrowLeft'); if (g.axes[0] > 0.6) down.add('ArrowRight');
    if (g.axes[1] < -0.6) down.add('ArrowUp'); if (g.axes[1] > 0.6) down.add('ArrowDown');
  }
  for (const k of Object.keys(held)) if (!down.has(k)) delete held[k];
  for (const k of down) {
    if (held[k] && (now < held[k] || !k.startsWith('Arrow'))) continue;
    held[k] = now + (held[k] ? 130 : 400);
    dispatchEvent(new KeyboardEvent('keydown', { key: k }));
  }
}
let padTimer = 0;
addEventListener('gamepadconnected', () => { padTimer ||= setInterval(pads, 30); });
addEventListener('gamepaddisconnected', () => { if (![...navigator.getGamepads()].some(Boolean)) { clearInterval(padTimer); padTimer = 0; } });

// ---------- everything ----------
let lastScreen = '';
function render() {
  document.documentElement.style.setProperty('--accent', S.accent);
  const at = S.screen.at;
  if (at !== lastScreen) { lastScreen = at; ambient = false; lastKey = Date.now(); }
  document.body.dataset.screen = ambient ? 'ambient' : at;
  if (document.body.dataset.look !== S.look) { document.body.dataset.look = S.look; focus = { row: 0, cols: {}, top: -1 }; grid = []; drawn = ''; }
  if (S.code) $('#code p').textContent = S.code;
  $('#code').classList.toggle('on', !!S.code);
  if (S.host_qr && $('#host-qr').dataset.for !== S.address) {
    $('#host-qr').innerHTML = S.host_qr;
    $('#host-qr').dataset.for = S.address;
    $('#address').textContent = S.address;
  }
  if (render.guest !== S.guest_qr) {
    render.guest = S.guest_qr;
    document.querySelectorAll('.guest-qr').forEach((q) => (q.innerHTML = S.guest_qr));
    if (game) game.code(S.guest_qr);
  }
  loadChannels(); loadShows(); drawHome(); drawChoose(); syncQueue(); syncVideo(); syncGame(); syncProgram(); tick(); takeStills();
}
addEventListener('keydown', (e) => {
  if (!S || e.ctrlKey || e.metaKey || e.altKey) return;
  e.preventDefault();
  lastKey = Date.now();
  if (ambient) { ambient = false; render(); return; }
  const at = S.screen.at;
  if (at === 'home') homeKey(e.key);
  else if (at === 'queue') queueKey(e.key);
  else if (at === 'video' || at === 'phone' || at === 'cast' || at === 'live') videoKey(e.key);
  else if (at === 'game' && game) game.key(e.key);
  else if (at === 'sleep' || (at === 'program' && e.key === 'Escape')) send({ t: 'home' });
});
addEventListener('resize', () => S && place());
connect();
