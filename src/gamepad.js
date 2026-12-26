// A game controller as a remote, on pages that don't know what one is.
(() => {
  const say = window.__sofaPad;
  if (window !== window.top || !say) return;
  delete window.__sofaPad;
  // Asked twice when a page is quick to load, and one press must not count as two.
  if (window.__sofaPadOn) return;
  Object.defineProperty(window, '__sofaPadOn', { value: true });
  const KEYS = { 0: 'ok', 1: 'back', 3: 'play', 9: 'play', 6: 'quieter', 7: 'louder', 8: 'home', 16: 'home', 12: 'up', 13: 'down', 14: 'left', 15: 'right' };
  const read = () => [...Navigator.prototype.getGamepads.call(navigator)].filter(Boolean);
  // YouTube's TV page would answer to it as well. Any other page that asks for
  // controllers, such as a game, keeps them, apart from the way home.
  const youtube = location.hostname === 'www.youtube.com' && location.pathname.startsWith('/tv');
  let theirs = false, timer = 0;
  navigator.getGamepads = () => { if (youtube) return []; theirs = true; return Navigator.prototype.getGamepads.call(navigator); };
  const held = {};
  const look = () => {
    const now = Date.now(), down = new Set(), pads = read();
    if (!pads.length) { clearInterval(timer); timer = 0; return; }
    for (const g of pads) {
      g.buttons.forEach((b, i) => b.pressed && KEYS[i] && down.add(KEYS[i]));
      if (g.axes[0] < -0.6) down.add('left'); if (g.axes[0] > 0.6) down.add('right');
      if (g.axes[1] < -0.6) down.add('up'); if (g.axes[1] > 0.6) down.add('down');
    }
    for (const k of Object.keys(held)) if (!down.has(k)) delete held[k];
    for (const k of down) {
      const again = /up|down|left|right|louder|quieter/.test(k);
      if (held[k] && (!again || now < held[k])) continue;
      held[k] = now + (held[k] ? 130 : 400);
      if (!theirs || k === 'home') say(k);
    }
  };
  const start = () => { timer ||= setInterval(look, 30); };
  addEventListener('gamepadconnected', start);
  // What was held when this page opened belongs to the last one.
  for (const g of read()) g.buttons.forEach((b, i) => { if (b.pressed && KEYS[i]) held[KEYS[i]] = Infinity; });
  if (read().length) start();
})();
