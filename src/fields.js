// Tells Sofa which typing field is in use, so the phone can open its keyboard.
// Only the field's name is sent, never what is in it.
(() => {
  const say = window.__sofaFields;
  if (window !== window.top || !say) return;
  delete window.__sofaFields;
  // Asked twice when a page is quick to load, and one press must not count as two.
  if (window.__sofaFieldsOn) return;
  Object.defineProperty(window, '__sofaFieldsOn', { value: true });
  // YouTube's TV page has a keyboard of its own.
  if (location.hostname === 'www.youtube.com' && location.pathname.startsWith('/tv')) return;
  const ANY = 'input, textarea, [contenteditable]:not([contenteditable="false"])';
  const TYPES = /^(text|email|password|tel|search|number|url)$/;
  const usable = (e) => {
    if (!e || !e.matches || !e.matches(ANY) || e.disabled || e.readOnly) return false;
    if (e.tagName === 'INPUT' && !TYPES.test(e.type)) return false;
    const r = e.getBoundingClientRect();
    return r.width > 20 && r.height > 8 && e.checkVisibility({ visibilityProperty: true });
  };
  const all = () => [...document.querySelectorAll(ANY)].filter(usable);
  const active = () => {
    let a = document.activeElement;
    while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement;
    return usable(a) ? a : null;
  };
  const name = (e) => {
    const by = (e.getAttribute('aria-labelledby') || '').split(/\s+/).map((i) => i && document.getElementById(i)).filter(Boolean).map((x) => x.textContent).join(' ');
    const t = e.getAttribute('aria-label') || by || (e.labels && e.labels[0] && e.labels[0].textContent) || e.placeholder || '';
    return t.replace(/\s+/g, ' ').trim().slice(0, 40);
  };
  const ids = new WeakMap(), offered = new WeakSet();
  let count = 0, last = '';
  const report = () => {
    let a = active();
    const l = all();
    if (!a) {
      // A page to sign in on has one thing to do, so start there. Once is enough.
      const auto = (e) => e.type === 'password' || /username/.test(e.autocomplete || '')
        || (/^(email|tel|text)$/.test(e.type) && /log-?in|sign-?in/i.test(location.pathname));
      const one = l.find(auto), first = one && (l.find((e) => one.form && e.form === one.form && !e.value) || one);
      if (first && !offered.has(first)) {
        for (const e of l) offered.add(e);
        first.focus();
        a = active();
      }
    }
    let now = null;
    if (a) {
      if (!ids.has(a)) ids.set(a, ++count);
      const i = l.indexOf(a), next = l[i + 1];
      now = { id: ids.get(a), name: name(a), secret: a.type === 'password', back: i > 0, next: !!next,
        // Enter goes on to the next one until the form is done.
        more: !!next && (a.form ? next.form === a.form : next.type === 'password') };
    }
    const s = JSON.stringify(now);
    if (s !== last) { last = s; say(s); }
  };
  window.__sofaField = (step) => {
    const l = all(), to = l[l.indexOf(active()) + step];
    if (to) { to.focus(); to.scrollIntoView({ block: 'center' }); }
    report();
  };
  let soon = 0;
  const later = () => { clearTimeout(soon); soon = setTimeout(report, 60); };
  addEventListener('focusin', later, true);
  addEventListener('focusout', later, true);
  // Pages build themselves in their own time, so look now and then as well.
  setInterval(() => document.body && report(), 500);
})();
