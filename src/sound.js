// The TV's volume, for whatever is playing on this page, and the bar that shows it.
(() => {
  if (window.__sofaSound) return;
  const all = new Set(), quieted = new WeakSet(), tries = new WeakMap();
  let level = 1, off = false, touched = false, box = null, fill = null, timer = 0;

  const apply = (m) => {
    if (!touched) return;
    if (Math.abs(m.volume - level) > 0.004) m.volume = level;
    // Only sound that Sofa turned off comes back, so silent previews stay silent.
    if (off && !m.muted) { m.muted = true; quieted.add(m); }
    if (!off && quieted.has(m)) { quieted.delete(m); m.muted = false; }
  };
  const track = (m) => {
    if (all.has(m)) return;
    all.add(m);
    // Some players put their own volume back. Correct that, but never argue for long.
    m.addEventListener('volumechange', () => {
      const n = tries.get(m) || 0;
      if (n < 12) { tries.set(m, n + 1); setTimeout(() => apply(m), 40); }
    });
  };
  // Music sites play from elements that are never on the page, so catch them here.
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { track(this); apply(this); return play.apply(this, arguments); };
  addEventListener('playing', (e) => { if (e.target instanceof HTMLMediaElement) { track(e.target); apply(e.target); } }, true);

  const make = (css) => {
    const e = document.createElement('div');
    e.style.setProperty('all', 'initial', 'important');
    for (const k in css) e.style.setProperty(k, css[k], 'important');
    return e;
  };
  const show = (level, off) => {
    if (!box) {
      box = make({ position: 'fixed', 'z-index': '2147483647', top: '50%', right: '3vw', width: '1.1vh', height: '34vh', transform: 'translateY(-50%)', background: '#4a4d52', 'border-radius': '1vh', overflow: 'hidden', 'box-shadow': '0 0 0 .7vh #17181bee', 'pointer-events': 'none', transition: 'opacity .25s' });
      box.id = '__sofa_volume';
      fill = make({ position: 'absolute', left: '0', right: '0', bottom: '0', background: '#f2f3f5', transition: 'height .12s' });
      box.append(fill);
    }
    const host = document.fullscreenElement && document.fullscreenElement.tagName !== 'VIDEO' ? document.fullscreenElement : document.documentElement;
    if (box.parentNode !== host) host.append(box);
    fill.style.setProperty('height', (off ? 0 : level * 100) + '%', 'important');
    box.style.setProperty('opacity', '1', 'important');
    clearTimeout(timer);
    timer = setTimeout(() => box.style.setProperty('opacity', '0', 'important'), 1600);
  };

  window.__sofaSound = (percent, mute, seen) => {
    level = percent / 100; off = mute; touched = touched || seen || level < 1 || off;
    document.querySelectorAll('video,audio').forEach(track);
    for (const m of all) { tries.set(m, 0); apply(m); }
    if (seen) show(level, off);
  };
  // Sofa's own screens set their volume themselves and only want the bar.
  window.__sofaSound.bar = (percent, mute) => show(percent / 100, mute);
})();
