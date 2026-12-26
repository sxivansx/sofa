'use strict';
// The phone as a game controller.
let seat = null, listed = false, dismissed = null, lastGame = null, input = { x: 0, y: 0 }, sentPad = '', padFrame = 0;
const mineKey = (() => { let k = null; try { k = sessionStorage.getItem('pad') || ''; if (!k) sessionStorage.setItem('pad', (k = Math.random().toString(36).slice(2) + Date.now().toString(36))); } catch { k = String(Math.random()); } return k; })();
const joinGame = () => send({ t: 'join', name: S.role === 'guest' ? $('#my-name').value.trim() : S.name, key: mineKey });

function drawPad(fresh) {
  const game = S.game || null;
  if (game !== lastGame) { if (lastGame && !game && document.fullscreenElement) document.exitFullscreen().catch(() => {}); lastGame = game; seat = null; dismissed = null; letGo(); }
  // The Wi-Fi dropped for a moment, so sit down again.
  if (fresh && game && seat != null) joinGame();
  // The seat can be given just before the list of players says so. After that, being off the list means it's gone.
  if (seat != null && S.players.some((p) => p.n === seat)) listed = true;
  else if (seat != null && listed && !fresh) { seat = null; letGo(); }
  $('#play').hidden = !game || dismissed === game;
  $('#rejoin').hidden = !game || dismissed !== game;
  if (!game) return;
  $('#ask h1').textContent = (GAMES.find((g) => g.id === game) || {}).name || '';
  $('#ask').hidden = seat != null; $('#drive').hidden = seat == null;
}
function padSays(m) {
  if (m.ev === 'seat') {
    seat = m.n; listed = false; sentPad = '';
    $('#play').dataset.seat = m.n; $('#dash b').textContent = `Player ${m.n + 1}`; $('#dash span').textContent = 'Hold the gas';
    drawPad();
  } else {
    if (m.text) $('#dash span').textContent = m.text;
    if (m.bump && navigator.vibrate) navigator.vibrate(m.bump);
  }
}
$('#join').onclick = async () => {
  click(false, true); buzz();
  joinGame();
  // Android can go full screen and turn itself. An iPhone can't, so the page turns instead.
  try { if (!inApp && document.documentElement.requestFullscreen) { await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); await screen.orientation.lock('landscape'); } } catch { /* it stays as it is */ }
};
const putAway = () => { if (seat != null) send({ t: 'leave' }); seat = null; dismissed = S.game; letGo(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); drawPad(); };
$('#not-now').onclick = putAway;
$('#quit').onclick = putAway;
$('#rejoin').onclick = () => { dismissed = null; drawPad(); };

function sendPad() {
  padFrame = 0;
  const m = { t: 'pad', x: Math.round(input.x * 100) / 100, y: input.y }, s = JSON.stringify(m);
  if (seat == null || s === sentPad || !ws || ws.readyState !== 1) return;
  sentPad = s; ws.send(s);
}
const nudge = () => { padFrame ||= requestAnimationFrame(sendPad); };

// Steering starts wherever the thumb lands, so nobody has to look down.
let how = store.get('steer') === 'stick' ? 'stick' : 'wheel', hold = null;
const sideways = () => innerHeight > innerWidth;
function drawSteer() {
  $('#wheel').style.transform = `rotate(${input.x * 105}deg)`;
  $('#stick i').style.transform = `translate(${input.x * 52}%, ${(hold ? hold.dy : 0) * 52}%)`;
}
function setHow() { $('#wheel').style.display = how === 'wheel' ? '' : 'none'; $('#stick').hidden = how !== 'stick'; }
setHow();
$('#swap').onclick = () => { how = how === 'wheel' ? 'stick' : 'wheel'; store.set('steer', how); click(false); setHow(); };
const steer = $('#steer');
steer.addEventListener('pointerdown', (e) => { if (hold) return; hold = { id: e.pointerId, x: e.clientX, y: e.clientY, dy: 0 }; steer.setPointerCapture(e.pointerId); steer.classList.add('held'); });
steer.addEventListener('pointermove', (e) => {
  if (!hold || e.pointerId !== hold.id) return;
  const a = e.clientX - hold.x, b = e.clientY - hold.y, [dx, dy] = sideways() ? [b, -a] : [a, b], full = Math.min(innerWidth, innerHeight) * .24;
  const v = Math.max(-1, Math.min(1, dx / full));
  // Gentle near the middle, for small corrections.
  input.x = Math.sign(v) * Math.abs(v) ** 1.35; hold.dy = Math.max(-1, Math.min(1, dy / full));
  drawSteer(); nudge();
});
const centre = (e) => { if (!hold || (e && e.pointerId !== hold.id)) return; hold = null; input.x = 0; steer.classList.remove('held'); drawSteer(); nudge(); };
for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) steer.addEventListener(ev, centre);

const feet = new Map();
function foot() { const on = [...feet.values()]; input.y = on.includes('brake') ? -1 : on.includes('gas') ? 1 : 0; for (const k of ['gas', 'brake']) $('#' + k).classList.toggle('held', on.includes(k)); nudge(); }
for (const k of ['gas', 'brake']) {
  const b = $('#' + k);
  b.addEventListener('pointerdown', (e) => { feet.set(e.pointerId, k); b.setPointerCapture(e.pointerId); buzz(); foot(); });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, (e) => { if (feet.delete(e.pointerId)) foot(); });
}
function letGo() { feet.clear(); hold = null; input = { x: 0, y: 0 }; steer.classList.remove('held'); foot(); drawSteer(); }
addEventListener('blur', letGo);
document.addEventListener('visibilitychange', () => document.hidden && letGo());
// No scrolling, zooming or long-press menus with thumbs all over the screen.
$('#play').addEventListener('touchstart', (e) => { if (!e.target.closest('#ask, .cap')) e.preventDefault(); }, { passive: false });
$('#play').addEventListener('contextmenu', (e) => e.preventDefault());
