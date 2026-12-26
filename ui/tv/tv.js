'use strict';
const $ = (s) => document.querySelector(s);
const token = location.hash.slice(1);
const ICON = {
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
  queue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h10M4 18h7M17 13v7l5-3.500z"/></svg>',
};

let S = null, ws = null;
let focus = { row: 0, cols: {} };
let ambient = false, lastKey = Date.now();
let pairing = false;

// ---------- connection ----------
const send = (m) => ws && ws.readyState === 1 && ws.send(JSON.stringify(m));
function connect() {
  ws = new WebSocket(`ws://${location.host}/ws`);
  ws.onopen = () => { ws.send(token); document.body.classList.remove('offline'); };
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.ev === 'state') { S = m; render(); }
    if (m.ev === 'toast') toast(m.text);
    if (m.ev === 'player' && S) control(m);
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
  out.push({ key: 'apps', title: 'Apps', items: S.apps.map((a) => ({ name: a.name, color: a.color, about: `Open ${a.name}`, go: { t: 'open_app', id: a.id } })) });
  const party = { name: 'Queue', color: '#2a2926', icon: ICON.queue, about: S.now ? `Playing: ${S.now.title}` : 'Let everyone in the room add videos', go: { t: 'play_queue' } };
  out.push({ key: 'queue', title: 'Together', items: [party,
    ...S.queue.map((i) => ({ thumb: i.video, sub: i.title, about: i.by ? `${i.by} added this` : 'Next in the queue', go: { t: 'play_item', id: i.id } })),
    { name: 'Connect a phone', color: '#2a2926', icon: ICON.link, about: 'Show the code for the remote', pair: true }] });
  if (channels.length) out.push({ key: 'live', title: 'Live TV', items: channels.slice(0, 100).map((c) => ({ name: c.name, color: '#26303a', logo: c.logo, about: c.group || 'Watch live', go: { t: 'play_channel', id: c.id } })) });
  if (S.videos.length) out.push({ key: 'videos', title: 'On this computer', items: S.videos.map(videoTile) });
  return out;
}
const videoTile = (v) => ({
  name: v.title, color: '#24302c', film: v.id, seen: v.length ? v.at / v.length : 0,
  about: v.at > 0 ? `Carry on from ${clock(v.at)}` : 'Play from the start', go: { t: 'play_video', id: v.id },
});

// ---------- artwork ----------
let artKey = '', artSide = 0;
function showArt(i) {
  $('#title').textContent = i.name || i.sub;
  $('#about').textContent = i.about;
  const still = i.film && stills[i.film];
  const key = [i.name, i.color, i.thumb, still && i.film].join();
  if (key === artKey) return;
  artKey = key;
  artSide ^= 1;
  const [a, b] = document.querySelectorAll('#art div'), next = artSide ? a : b, last = artSide ? b : a;
  next.style.backgroundColor = i.color || '#1d1d1b';
  next.style.backgroundImage = i.thumb ? `url(https://i.ytimg.com/vi/${i.thumb}/hqdefault.jpg)` : still ? `url(${still})` : '';
  next.replaceChildren(...(i.thumb || still ? [] : [el('b', '', i.name)]));
  next.className = i.thumb || still ? 'pic' : 'flat';
  if (i.icon) { next.innerHTML = i.icon; }
  next.classList.add('on'); last.classList.remove('on');
}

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
        const t = el('div', 'tile'), f = el('div', 'face');
        if (i.color) f.style.backgroundColor = i.color;
        if (i.thumb) f.style.backgroundImage = `url(https://i.ytimg.com/vi/${i.thumb}/mqdefault.jpg)`;
        if (i.icon) f.innerHTML = i.icon;
        if (i.logo) { const l = el('img', 'logo'); l.loading = 'lazy'; l.onerror = () => l.remove(); l.src = i.logo; f.append(l); }
        if (i.film) { f.dataset.film = i.film; paintFilm(f); }
        if (i.name) f.append(el('b', '', i.name));
        if (i.seen) { const s = el('div', 'seen'), b = el('i'); b.style.width = Math.min(100, i.seen * 100) + '%'; s.append(b); f.append(s); }
        t.append(f);
        if (i.sub) t.append(el('p', '', i.sub));
        t.onclick = () => { focus.row = grid.findIndex((x) => x.key === r.key); focus.cols[r.key] = n; lastKey = Date.now(); homeKey('Enter'); };
        strip.append(t);
      });
      track.append(row);
    });
    $('#rows').replaceChildren(track);
  }
  place();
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
    r.querySelectorAll('.tile').forEach((t, j) => t.classList.toggle('on', i === focus.row && j === c && !pairing));
  });
  const row = document.querySelectorAll('.row')[focus.row];
  const strip = row.querySelector('.strip');
  const max = Math.max(0, strip.scrollWidth - innerWidth);
  strip.style.transform = `translateX(${-Math.min(max, Math.max(0, (c - 1) * 16.8 * rem))}px)`;
  const track = $('#track'), room = $('#rows').clientHeight;
  const down = Math.min(Math.max(0, track.scrollHeight - room), Math.max(0, row.offsetTop - (focus.row ? 2 * rem : 0)));
  track.style.transform = `translateY(${-down}px)`;
  showArt(grid[focus.row].items[c]);
  $('#pair').classList.toggle('on', pairing || !S.paired);
}
function homeKey(k) {
  if (pairing) { pairing = false; place(); return; }
  const r = grid[focus.row], c = col();
  if (k === 'ArrowRight') focus.cols[r.key] = Math.min(c + 1, r.items.length - 1);
  if (k === 'ArrowLeft') focus.cols[r.key] = Math.max(c - 1, 0);
  if (k === 'ArrowDown') focus.row = Math.min(focus.row + 1, grid.length - 1);
  if (k === 'ArrowUp') focus.row = Math.max(focus.row - 1, 0);
  if (k === 'Escape') { focus.row = 0; focus.cols = {}; }
  if (k === 'Enter') { const i = r.items[c]; if (i.pair) pairing = true; else send(i.go); }
  place();
}

// ---------- queue ----------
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
        onReady: () => { ytReady = true; syncQueue(); },
        onStateChange: (e) => {
          if (e.data === YT.PlayerState.ENDED && ytItem) send({ t: 'ended', id: ytItem });
          if (e.data === YT.PlayerState.PLAYING) showInfo();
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
  if (S.now) {
    $('#now-title').textContent = S.now.title;
    $('#now-by').textContent = S.now.by ? `Added by ${S.now.by}` : '';
    $('#up-next').textContent = S.queue.length ? `Next: ${S.queue[0].title}` : 'Nothing after this. Scan to add one';
    if (on) loadYouTube();
  }
  if (!ytReady) return;
  if (on && S.now && ytItem !== S.now.id) {
    ytItem = S.now.id;
    yt.loadVideoById(S.now.video);
  } else if ((!on || !S.now) && ytItem && yt.getPlayerState() === 1) {
    yt.pauseVideo();
  }
  if (!S.now) { ytItem = null; yt.stopVideo(); }
}
function queueKey(k) {
  if (k === 'Escape') return send({ t: 'home' });
  if (!ytReady || !S.now) return;
  if (k === ' ' || k === 'Enter') yt.getPlayerState() === 1 ? yt.pauseVideo() : yt.playVideo();
  if (k === 'ArrowLeft' || k === 'ArrowRight') { yt.seekTo(Math.max(0, yt.getCurrentTime() + (k === 'ArrowLeft' ? -10 : 10)), true); showInfo(); }
  if (k === 'ArrowDown' || k === 'ArrowUp') showInfo();
}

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
  if (S.screen.at === 'cast') { player.volume = S.volume[0] / 100; player.muted = S.volume[1]; } else { player.volume = 1; player.muted = false; }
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
  if (S.host_qr && $('#host-qr').dataset.for !== S.address) {
    $('#host-qr').innerHTML = S.host_qr;
    $('#host-qr').dataset.for = S.address;
    $('#address').textContent = S.address;
  }
  if (render.guest !== S.guest_qr) {
    render.guest = S.guest_qr;
    document.querySelectorAll('.guest-qr').forEach((q) => (q.innerHTML = S.guest_qr));
  }
  loadChannels(); drawHome(); syncQueue(); syncVideo(); tick(); takeStills();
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
  else if (at === 'sleep') send({ t: 'home' });
});
addEventListener('resize', () => S && place());
connect();
