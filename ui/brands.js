'use strict';
// Each service's own logo, matched by web address so apps you add get theirs too.
// bg is the tile colour. "white" paints a one-colour logo white.
const BRANDS = [
  [/(^|\.)music\.youtube\.com$/, { logo: 'youtube-music', bg: '#0f0f0f' }],
  [/(^|\.)youtube\.com$/, { logo: 'youtube', bg: '#ffffff' }],
  [/(^|\.)netflix\.com$/, { logo: 'netflix', bg: '#000000' }],
  [/(^|\.)primevideo\.com$|(^|\.)amazon\./, { logo: 'prime', bg: '#0f79e0', white: true }],
  [/(^|\.)hotstar\.com$/, { bg: 'linear-gradient(120deg, #0a1b4d, #0b3f8f 60%, #0f6fb8)' }],
  [/(^|\.)spotify\.com$/, { logo: 'spotify', bg: '#121212' }],
  [/(^|\.)twitch\.tv$/, { logo: 'twitch', bg: '#9146ff', small: true }],
  [/(^|\.)crunchyroll\.com$/, { logo: 'crunchyroll', bg: '#ffffff', small: true }],
  [/(^|\.)plex\.tv$/, { logo: 'plex', bg: '#1f2326', small: true }],
  [/(^|\.)mubi\.com$/, { logo: 'mubi', bg: '#ffffff', small: true }],
  [/(^|\.)tv\.apple\.com$/, { logo: 'apple-tv', bg: '#0b0b0b' }],
];
function brand(url) {
  try { const h = new URL(url).hostname; const b = BRANDS.find(([r]) => r.test(h)); return b && b[1]; } catch { return null; }
}
function paintBrand(face, app) {
  const b = brand(app.url) || {};
  face.style.background = b.bg || app.color;
  const name = document.createElement('b');
  name.textContent = app.name;
  if (b.logo) {
    const i = document.createElement('img');
    i.src = `/brands/${b.logo}.svg`; i.alt = ''; i.className = 'brand' + (b.white ? ' white' : '') + (b.small ? ' small' : '');
    name.className = 'unseen';
    face.append(i);
  } else name.className = 'word';
  face.append(name);
}
