// Runs inside ordinary websites so a d-pad and a phone trackpad can drive them.
(() => {
  if (window.__adda) return;
  const SEL = 'a[href],button,input:not([type=hidden]),select,textarea,video,[role=button],[role=link],[role=tab],[role=menuitem],[role=option],[tabindex]:not([tabindex="-1"])';
  let cur = null, ring = null, dot = null, dotTimer = 0;

  // Fullscreen players hide everything else, so draw inside whatever is fullscreen.
  const attach = (el) => {
    const host = document.fullscreenElement || document.documentElement;
    if (el.parentNode !== host) host.appendChild(el);
  };
  const make = (css) => {
    const el = document.createElement('div');
    for (const k in css) el.style.setProperty(k, css[k], 'important');
    el.setAttribute('aria-hidden', 'true');
    return el;
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) return null;
    if (r.right < 1 || r.left > innerWidth - 1) return null;
    if (r.bottom < -innerHeight || r.top > innerHeight * 2) return null;
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || s.pointerEvents === 'none' || el.disabled) return null;
    return r;
  };
  const watching = () => {
    if (document.fullscreenElement) return true;
    return [...document.querySelectorAll('video')].some((v) => {
      const r = v.getBoundingClientRect();
      return !v.paused && !v.muted && r.width * r.height > innerWidth * innerHeight * 0.7;
    });
  };
  const typing = () => {
    const a = document.activeElement;
    return !!a && (a.isContentEditable || a.tagName === 'TEXTAREA' ||
      (a.tagName === 'INPUT' && !/^(button|submit|checkbox|radio|range)$/.test(a.type)));
  };
  const place = () => {
    if (!cur || !cur.isConnected || watching()) { if (ring) ring.style.setProperty('display', 'none', 'important'); return; }
    const r = cur.getBoundingClientRect();
    ring ||= make({ position: 'fixed', 'z-index': '2147483646', 'pointer-events': 'none', border: '4px solid #fff', 'border-radius': '10px', 'box-shadow': '0 0 0 3px #000', 'box-sizing': 'border-box', margin: '0' });
    attach(ring);
    const set = (k, v) => ring.style.setProperty(k, v, 'important');
    set('display', 'block'); set('left', r.left - 7 + 'px'); set('top', r.top - 7 + 'px');
    set('width', r.width + 14 + 'px'); set('height', r.height + 14 + 'px');
  };
  addEventListener('scroll', place, { capture: true, passive: true });
  addEventListener('resize', place);
  setInterval(place, 400);

  window.__adda = {
    // Returns false when the page should get the plain arrow key instead.
    move(dir) {
      if (watching() || (typing() && (dir === 'left' || dir === 'right'))) return false;
      const all = [...document.querySelectorAll(SEL)].map((el) => [el, visible(el)]).filter((x) => x[1]);
      if (!all.length) return false;
      const from = cur && cur.isConnected ? cur.getBoundingClientRect() : null;
      const onScreen = from && from.bottom > 0 && from.top < innerHeight;
      let best = null, score = Infinity;
      for (const [el, r] of all) {
        if (el === cur) continue;
        let s;
        if (!onScreen) {
          if (r.top < 0 || r.bottom > innerHeight) continue;
          s = r.top * 3 + r.left;
        } else {
          if (cur.contains(el) || el.contains(cur)) continue;
          const v = dir === 'up' || dir === 'down';
          const fwd = dir === 'down' ? r.top + r.height / 2 - (from.top + from.height / 2)
            : dir === 'up' ? from.top + from.height / 2 - (r.top + r.height / 2)
            : dir === 'right' ? r.left + r.width / 2 - (from.left + from.width / 2)
            : from.left + from.width / 2 - (r.left + r.width / 2);
          if (fwd < 6) continue;
          // Gap on the other axis: zero when the two boxes line up.
          const gap = v ? Math.max(0, r.left - from.right, from.left - r.right) : Math.max(0, r.top - from.bottom, from.top - r.bottom);
          const off = v ? Math.abs(r.left - from.left) : Math.abs(r.top - from.top);
          s = fwd + gap * (v ? 2 : 6) + off * 0.2;
        }
        if (s < score) { score = s; best = el; }
      }
      if (!best) {
        if (dir === 'down' || dir === 'up') scrollBy({ top: (dir === 'down' ? 1 : -1) * innerHeight * 0.6, behavior: 'smooth' });
        return true;
      }
      cur = best;
      cur.focus({ preventScroll: true });
      cur.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      const r = cur.getBoundingClientRect();
      if (r.bottom > innerHeight - 60 || r.top < 60) cur.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' });
      place();
      return true;
    },
    // Where to click for OK, or null to send a plain Enter.
    ok() {
      if (watching() || typing() || !cur || !cur.isConnected) return null;
      const r = cur.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      if (y < 0 || y > innerHeight || x < 0 || x > innerWidth) return null;
      return [x, y];
    },
    pointer(x, y) {
      dot ||= make({ position: 'fixed', 'z-index': '2147483647', 'pointer-events': 'none', width: '26px', height: '26px', 'border-radius': '50%', background: '#fff', border: '3px solid #111', 'box-sizing': 'border-box', margin: '0' });
      attach(dot);
      dot.style.setProperty('left', x - 13 + 'px', 'important');
      dot.style.setProperty('top', y - 13 + 'px', 'important');
      dot.style.setProperty('display', 'block', 'important');
      clearTimeout(dotTimer);
      dotTimer = setTimeout(() => dot.style.setProperty('display', 'none', 'important'), 2500);
      return [innerWidth, innerHeight];
    },
    toggle() {
      const v = [...document.querySelectorAll('video,audio')].sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0];
      if (!v) return false;
      v.paused ? v.play().catch(() => {}) : v.pause();
      return true;
    },
    unfull() {
      if (!document.fullscreenElement) return false;
      document.exitFullscreen();
      return true;
    },
  };
})();
