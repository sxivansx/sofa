// Hairpin: a race for one or two phones on one screen.
import * as T from './three.js';

const LAPS = 3, HALF = 7, WALL = HALF + 5, STEP = 1 / 120, GAP = 2;
const TOP = 50, SLOW = 24, BRAKE = 30;
const COLORS = [0xd8342b, 0x2467c9, 0xe8b423, 0xe9e9e6];
const PLACES = ['1st', '2nd', '3rd', '4th'];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const turn = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const time = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(2).padStart(5, '0')}`;
// The same trees in the same places every time.
const dice = (n) => () => { n = (n + 0x6d2b79f5) | 0; let t = Math.imul(n ^ (n >>> 15), 1 | n); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// ---------- the road ----------
// x, height, z of the corners, in metres. The sea is past z = 120.
const CORNERS = [[0, 0, 92], [60, 0, 92], [112, 2, 84], [146, 4, 52], [138, 7, 12], [100, 10, -8], [62, 12, 4], [30, 13, 22], [2, 13, 8], [8, 13, -20], [44, 14, -44], [58, 14, -80], [28, 12, -104], [-8, 10, -88], [-20, 8, -52], [-34, 7, -22], [-58, 6, -24], [-68, 5, -54], [-84, 4, -88], [-120, 3, -86], [-140, 2, -50], [-138, 1, -4], [-142, 0, 42], [-116, 0, 80], [-62, 0, 92]];
function makeRoad() {
  const n = CORNERS.length, fine = [];
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [-1, 0, 1, 2].map((k) => CORNERS[(i + k + n) % n]);
    for (let j = 0; j < 40; j++) {
      const t = j / 40;
      fine.push([0, 1, 2].map((k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)));
    }
  }
  // Even spacing, so one step along the list is always the same distance.
  const far = [0];
  for (let i = 1; i <= fine.length; i++) { const a = fine[i - 1], b = fine[i % fine.length]; far.push(far[i - 1] + Math.hypot(b[0] - a[0], b[2] - a[2])); }
  const long = far[fine.length], count = Math.round(long / GAP), road = [];
  for (let i = 0, j = 0; i < count; i++) {
    const at = (i / count) * long;
    while (far[j + 1] < at) j++;
    const t = (at - far[j]) / (far[j + 1] - far[j]), a = fine[j], b = fine[(j + 1) % fine.length];
    road.push({ x: mix(a[0], b[0], t), y: mix(a[1], b[1], t), z: mix(a[2], b[2], t) });
  }
  const at = (i) => road[(i + count * 4) % count];
  road.forEach((p, i) => { const a = at(i - 1), b = at(i + 1), l = Math.hypot(b.x - a.x, b.z - a.z); p.tx = (b.x - a.x) / l; p.tz = (b.z - a.z) / l; p.h = Math.atan2(p.tx, p.tz); p.up = Math.atan2(b.y - a.y, l); });
  road.forEach((p, i) => { p.bend = turn(at(i + 2).h - at(i - 2).h) / (4 * GAP); });
  // How fast a careful driver takes each point, braking early for what's ahead.
  road.forEach((p) => { p.fast = TOP; while (p.fast > 9 && steerRate(p.fast) * .72 < p.fast * Math.abs(p.bend)) p.fast -= .5; });
  for (let k = 0; k < 2; k++) for (let i = count - 1; i >= 0; i--) road[i].fast = Math.min(road[i].fast, Math.sqrt(at(i + 1).fast ** 2 + 2 * 15 * GAP));
  return road;
}
function steerRate(v) { return (Math.min(v / 7, 1) * 2) / (1 + v / 36); }

// ---------- driving ----------
class Car {
  constructor(n, road) { this.n = n; this.road = road; this.grid(n); }
  grid(slot) {
    const r = this.road, i = r.length - 6 - slot * 4, side = slot % 2 ? 3 : -3, p = r[i];
    Object.assign(this, { i, lap: 0, x: p.x - p.tz * side, z: p.z + p.tx * side, h: p.h, vx: 0, vz: 0, v: 0, steer: 0, side, done: 0, stuck: 0, hit: 0, slide: 0, off: false, best: 0, lapAt: 0 });
  }
  get far() { return this.lap * this.road.length + this.i; }
  locate() {
    const r = this.road, n = r.length; let best = 1e9, to = this.i;
    for (let k = -10; k <= 10; k++) { const j = (this.i + k + n) % n, d = (r[j].x - this.x) ** 2 + (r[j].z - this.z) ** 2; if (d < best) { best = d; to = j; } }
    if (to < n * .25 && this.i > n * .75) this.lap++; else if (to > n * .75 && this.i < n * .25) this.lap--;
    this.i = to;
    const p = r[to]; this.side = (this.x - p.x) * -p.tz + (this.z - p.z) * p.tx;
  }
  // x steers, y is the gas when it's positive and the brake when it's negative.
  drive(x, y, dt) {
    const p = this.road[this.i];
    this.steer += (x - this.steer) * Math.min(1, dt * 11);
    const fx = Math.sin(this.h), fz = Math.cos(this.h);
    let on = this.vx * fx + this.vz * fz, across = this.vx * -fz + this.vz * fx;
    this.off = Math.abs(this.side) > HALF + .6;
    const top = this.off ? 20 : TOP;
    if (y > 0) on += y * (on < 0 ? 26 : 17 * Math.max(0, 1 - (on / top) ** 1.6)) * dt;
    else if (y < 0) on = on > .5 ? on + y * BRAKE * dt : Math.max(-7, on + y * 9 * dt);
    else on -= Math.sign(on) * Math.min(Math.abs(on), 3.2 * dt);
    if (this.off && on > top) on -= SLOW * dt;
    let w = -this.steer * steerRate(Math.abs(on)) * Math.sign(on || 1);
    // A thumb on glass isn't a wheel, so the car helps to follow the road.
    const ahead = this.road[(this.i + 3) % this.road.length], miss = turn(ahead.h - this.h);
    if (Math.abs(miss) < 1.2 && on > 5) w += miss * 1.15 * Math.min(1, on / 30) * (1 - Math.abs(this.steer) * .55);
    this.h = turn(this.h + w * dt);
    // Braking into a corner lets the back slide.
    const grip = y < 0 && Math.abs(this.steer) > .4 && on > 14 ? 2.4 : this.off ? 4 : 7.5;
    across *= Math.exp(-grip * dt); this.slide = Math.abs(across);
    const gx = Math.sin(this.h), gz = Math.cos(this.h);
    this.vx = gx * on - gz * across; this.vz = gz * on + gx * across; this.v = on;
    this.x += this.vx * dt; this.z += this.vz * dt;
    this.locate();
    const q = this.road[this.i], over = Math.abs(this.side) - WALL;
    if (over > 0) {
      const s = Math.sign(this.side), nx = -q.tz * s, nz = q.tx * s, into = this.vx * nx + this.vz * nz;
      this.x -= nx * over; this.z -= nz * over;
      if (into > 0) { this.vx -= nx * into * 1.25; this.vz -= nz * into * 1.25; const k = 1 - clamp((into - 1) * .03, 0, .4); this.vx *= k; this.vz *= k; if (into > 3) this.hit = Math.max(this.hit, into); }
      // Rubbing along the barrier turns the car back to the road.
      if (y > 0) this.h = turn(this.h + clamp(turn(q.h + s * .12 - this.h), -1, 1) * dt * 4);
    }
    // Facing the wrong way or wedged, so put it back on the road.
    this.stuck = (y > 0 && Math.abs(on) < 2) || (Math.abs(turn(p.h - this.h)) > 2 && on > 1) ? this.stuck + dt : 0;
    if (this.stuck > 2.2) { Object.assign(this, { x: q.x, z: q.z, h: q.h, vx: 0, vz: 0, stuck: 0 }); this.locate(); }
  }
  // The computer's own drivers.
  think(skill, lead) {
    const r = this.road, n = r.length, p = r[(this.i + 5 + Math.round(this.v * .22)) % n];
    const lane = clamp(p.bend * 120, -1, 1) * -3.4 + (this.n - 1.5) * 1.1;
    const x = p.x - p.tz * lane, z = p.z + p.tx * lane;
    const miss = turn(Math.atan2(x - this.x, z - this.z) - this.h);
    const pace = r[(this.i + 2) % n].fast * skill * clamp(1 - (this.far - lead) * .0016, .86, 1.1);
    return [clamp(miss * -2.4, -1, 1), this.v < pace ? 1 : this.v > pace + 2 ? -.8 : 0];
  }
}
function bumpCars(cars) {
  for (let a = 0; a < cars.length; a++) for (let b = a + 1; b < cars.length; b++) {
    const A = cars[a], B = cars[b], dx = B.x - A.x, dz = B.z - A.z;
    if (dx * dx + dz * dz > 25) continue;
    const fx = Math.sin(A.h), fz = Math.cos(A.h), along = dx * fx + dz * fz, across = dx * -fz + dz * fx;
    const near = Math.hypot(across / 2.15, along / 4.5);
    if (near >= 1) continue;
    let nx = -fz * across / 4.6 + fx * along / 20, nz = fx * across / 4.6 + fz * along / 20;
    const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
    const push = (1 - near) * 1.1; A.x -= nx * push; A.z -= nz * push; B.x += nx * push; B.z += nz * push;
    const into = (A.vx - B.vx) * nx + (A.vz - B.vz) * nz;
    if (into > 0) { A.vx -= nx * into * .65; A.vz -= nz * into * .65; B.vx += nx * into * .65; B.vz += nz * into * .65; if (into > 2) { A.hit = Math.max(A.hit, into); B.hit = Math.max(B.hit, into); } }
  }
}

// ---------- the place ----------
const paint = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
function strip(road, from, to, lift, { step = 1, color = null, repeat = 0, keep = () => true } = {}) {
  const n = road.length, pos = [], uv = [], col = [], idx = [];
  for (let i = 0; i <= n; i += step) {
    const p = road[i % n];
    for (const [k, d] of [from, to].entries()) {
      pos.push(p.x - p.tz * d, p.y + (Array.isArray(lift) ? lift[k] : lift), p.z + p.tx * d);
      uv.push(k, repeat ? (i / n) * repeat : 0);
      if (color) { const c = color(i % n); col.push(c.r, c.g, c.b); }
    }
    const v = (i / step) * 2;
    if (i < n && keep(i)) idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2));
  if (color) g.setAttribute('color', new T.BufferAttribute(new Float32Array(col), 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
function makeWorld(road) {
  const scene = new T.Scene(), n = road.length, rand = dice(7);
  const haze = 0xc9dbe6;
  scene.background = new T.Color(haze); scene.fog = new T.Fog(haze, 130, 520);
  const sky = new T.Mesh(new T.SphereGeometry(700, 24, 12), new T.MeshBasicMaterial({ side: T.BackSide, fog: false, depthWrite: false, map: paint(4, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2f77b8'); g.addColorStop(.34, '#78aed4'); g.addColorStop(.49, '#dfe6e2'); g.addColorStop(.52, '#c9dbe6'); c.fillStyle = g; c.fillRect(0, 0, w, h); }) }));
  sky.renderOrder = -1; scene.add(sky);
  const sun = new T.DirectionalLight(0xffe2b4, 3.3); sun.position.set(-150, 165, 105);
  Object.assign(sun.shadow.camera, { left: -210, right: 210, top: 180, bottom: -180, near: 20, far: 520 });
  sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0006; sun.shadow.normalBias = .25; sun.castShadow = true;
  scene.add(sun, new T.HemisphereLight(0xbfdcf2, 0x7a7a4e, 1.75));

  const nearest = (x, z) => { let d = 1e9, to = road[0]; for (let i = 0; i < n; i += 2) { const p = road[i], q = (p.x - x) ** 2 + (p.z - z) ** 2; if (q < d) { d = q; to = p; } } return [Math.sqrt(d), to]; };
  const hills = (x, z) => 7 + 7 * Math.sin(x * .021 + 1) * Math.cos(z * .025) + 4 * Math.sin(x * .05 + z * .043) + smooth(120, 330, Math.hypot(x, z + 40)) * (26 + 20 * Math.sin(x * .013 + 2) + 13 * Math.cos(z * .017));
  const land = (x, z) => {
    const [d, p] = nearest(x, z);
    const h = mix(p.y - .12, hills(x, z), smooth(WALL + 2, 62, d));
    return mix(h, -7, smooth(110, 150, z));
  };
  // Ground, coloured by height and slope.
  const size = 900, cells = 170, ground = new T.PlaneGeometry(size, size, cells, cells); ground.rotateX(-Math.PI / 2);
  // Finer squares near the track, where they are seen up close.
  const gp = ground.attributes.position, bunch = (v) => { const t = v / (size / 2); return Math.sign(t) * (Math.abs(t) * .5 + Math.abs(t) ** 3 * .5) * (size / 2); };
  for (let i = 0; i < gp.count; i++) { const x = bunch(gp.getX(i)), z = bunch(gp.getZ(i)); gp.setXYZ(i, x, land(x, z), z); }
  ground.computeVertexNormals();
  const gn = ground.attributes.normal, gc = new Float32Array(gp.count * 3), c = new T.Color();
  const [grass, dry, rock, sand] = [0x6f9440, 0xa3a553, 0x8d8371, 0xdcc894].map((v) => new T.Color(v));
  for (let i = 0; i < gp.count; i++) {
    const y = gp.getY(i), z = gp.getZ(i);
    c.copy(grass).lerp(dry, clamp(.5 + .5 * Math.sin(gp.getX(i) * .06) * Math.cos(z * .07) + (rand() - .5) * .3, 0, 1) * .75).lerp(rock, smooth(.9, .74, gn.getY(i))).lerp(sand, smooth(112, 122, z) * smooth(4, 1, y));
    gc.set([c.r, c.g, c.b], i * 3);
  }
  ground.setAttribute('color', new T.BufferAttribute(gc, 3));
  const flat = new T.Mesh(ground, new T.MeshLambertMaterial({ vertexColors: true })); flat.receiveShadow = true; scene.add(flat);
  const sea = new T.Mesh(new T.PlaneGeometry(1600, 900), new T.MeshPhongMaterial({ color: 0x2c7fa0, specular: 0xffe9c4, shininess: 60 })); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -2.2, 570); scene.add(sea);

  // Tarmac, with worn wheel tracks and painted edges.
  const tarmac = paint(256, 512, (g, w, h) => {
    g.fillStyle = '#55575b'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const v = 60 + rand() * 60; g.fillStyle = `rgba(${v},${v},${v + 3},.35)`; g.fillRect(rand() * w, rand() * h, 1.5, 1.5); }
    for (const x of [.24, .4, .6, .76]) { const s = g.createLinearGradient((x - .06) * w, 0, (x + .06) * w, 0); s.addColorStop(0, '#2a2b2e00'); s.addColorStop(.5, '#2a2b2e66'); s.addColorStop(1, '#2a2b2e00'); g.fillStyle = s; g.fillRect((x - .06) * w, 0, .12 * w, h); }
    g.fillStyle = '#eceae2'; g.fillRect(w * .022, 0, w * .016, h); g.fillRect(w * .962, 0, w * .016, h); g.fillRect(w * .492, 0, w * .016, h * .42);
  });
  tarmac.wrapT = T.RepeatWrapping;
  const add = (g, m, shade = true) => { const x = new T.Mesh(g, m); x.receiveShadow = shade; scene.add(x); return x; };
  add(strip(road, -HALF, HALF, .06, { repeat: Math.round(n * GAP / 16) }), new T.MeshPhongMaterial({ map: tarmac, specular: 0x222222, shininess: 18 }));
  const red = new T.Color(0xc6372c), white = new T.Color(0xefece4), kerb = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
  const tight = road.map((_, i) => [-6, -3, 0, 3, 6].some((k) => Math.abs(road[(i + k + n) % n].bend) > .018));
  for (const s of [-1, 1]) {
    const [a, b] = s < 0 ? [-HALF - 1.3, -HALF] : [HALF, HALF + 1.3];
    add(strip(road, a, b, s < 0 ? [.16, .07] : [.07, .16], { color: (i) => ((i >> 1) % 2 ? red : white), keep: (i) => tight[i] }), kerb);
    // Barrier: a steel band on posts.
    const w = s * (WALL + 1.1), steel = new T.MeshPhongMaterial({ color: 0xc3c8cc, specular: 0x666666, shininess: 40, side: T.DoubleSide });
    add(strip(road, w, w + .02 * s, [.5, 1.02]), steel).castShadow = true;
    add(strip(road, w - .1 * s, w - .1 * s, [.72, .8]), new T.MeshLambertMaterial({ color: 0x8d9398, side: T.DoubleSide }));
  }
  const spot = new T.Object3D(), posts = [];
  const many = (g, m, list, tint) => { const x = new T.InstancedMesh(g, m, list.length); list.forEach((o, i) => { spot.position.set(o.x, o.y, o.z); spot.rotation.set(0, o.r || 0, 0); spot.scale.set(o.s || 1, o.sy || o.s || 1, o.s || 1); spot.updateMatrix(); x.setMatrixAt(i, spot.matrix); if (tint) x.setColorAt(i, tint(o)); }); x.castShadow = true; x.frustumCulled = false; scene.add(x); return x; };
  road.forEach((p, i) => { if (i % 2) return; for (const s of [-1, 1]) { const d = s * (WALL + 1.2); posts.push({ x: p.x - p.tz * d, y: p.y + .45, z: p.z + p.tx * d }); } });
  many(new T.BoxGeometry(.16, 1.1, .16), new T.MeshLambertMaterial({ color: 0x7c8286 }), posts);

  // Trees keep clear of the road and the beach.
  const pines = [], rounds = [], rocks = [];
  for (let i = 0; i < 2600 && pines.length + rounds.length < 620; i++) {
    const p = road[Math.floor(rand() * n)], d = (rand() < .5 ? -1 : 1) * (WALL + 5 + rand() ** 1.6 * 110), x = p.x - p.tz * d, z = p.z + p.tx * d;
    if (z > 113 || nearest(x, z)[0] < WALL + 4.5) continue;
    const o = { x, y: land(x, z) - .2, z, r: rand() * 6, s: .75 + rand() * .75, k: rand() }; o.sy = o.s * (.85 + rand() * .4);
    if (rand() < .06) rocks.push({ ...o, s: 1 + rand() * 2.2, sy: .8 + rand() }); else (rand() < .62 ? pines : rounds).push(o);
  }
  const trunk = new T.MeshLambertMaterial({ color: 0x6b4e35 }), leaf = () => new T.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
  const shade = (a, b) => (o) => new T.Color(a).lerp(new T.Color(b), o.k);
  const lifted = (g, y) => { g.translate(0, y, 0); return g; };
  many(lifted(new T.CylinderGeometry(.22, .34, 2.4, 6), 1.2), trunk, [...pines, ...rounds]);
  many(lifted(new T.ConeGeometry(2.5, 4.4, 8), 3.7), leaf(), pines, shade(0x2f5a35, 0x4b7a3d));
  many(lifted(new T.ConeGeometry(1.9, 3.6, 8), 5.8), leaf(), pines, shade(0x386740, 0x568746));
  many(lifted(new T.ConeGeometry(1.2, 2.7, 8), 7.7), leaf(), pines, shade(0x41734a, 0x639650));
  many(lifted(new T.IcosahedronGeometry(2.5, 1), 4.1), leaf(), rounds, shade(0x5d8c3a, 0x93a844));
  many(lifted(new T.IcosahedronGeometry(1.7, 1).translate(1.1, 1.3, .5), 4.1), leaf(), rounds, shade(0x6c9a40, 0xa2b34d));
  many(new T.IcosahedronGeometry(1, 0), new T.MeshLambertMaterial({ color: 0x9a9184, flatShading: true }), rocks);

  // White houses with clay roofs, up the hill.
  const walls = [], roofs = [];
  for (const [i, d] of [[70, -30], [84, -34], [96, 30], [150, 28], [160, 33], [210, -29], [222, -33], [300, 30], [330, -30], [338, -38], [392, 28]]) {
    const p = road[i % n], x = p.x - p.tz * d, z = p.z + p.tx * d;
    if (nearest(x, z)[0] < WALL + 8 || z > 108) continue;
    const y = land(x, z), r = p.h + (i % 5) * .2; walls.push({ x, y: y + 1.6, z, r }); roofs.push({ x, y: y + 5, z, r: r + Math.PI / 4 });
  }
  many(new T.BoxGeometry(8, 5, 8), new T.MeshLambertMaterial({ color: 0xf1e8d8 }), walls);
  many(new T.ConeGeometry(6.9, 2.6, 4), new T.MeshLambertMaterial({ color: 0xb9603c, flatShading: true }), roofs);

  // The line, and a gantry over it.
  const p = road[0], line = new T.Group(); line.position.set(p.x, p.y, p.z); line.rotation.y = p.h;
  const checks = (a, b) => paint(a * 16, b * 16, (g) => { for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { g.fillStyle = (i + j) % 2 ? '#17181a' : '#f3f1ea'; g.fillRect(i * 16, j * 16, 16, 16); } });
  const mark = new T.Mesh(new T.PlaneGeometry(HALF * 2 - .6, 2), new T.MeshLambertMaterial({ map: checks(14, 2) })); mark.rotation.x = -Math.PI / 2; mark.position.y = .09; mark.receiveShadow = true;
  const steel = new T.MeshPhongMaterial({ color: 0x2b2e33, specular: 0x555555 });
  const banner = paint(1024, 96, (g, w, h) => { g.fillStyle = '#d8342b'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '700 66px "Google Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HAIRPIN', w / 2, h / 2 + 4); });
  const beam = new T.Mesh(new T.BoxGeometry(HALF * 2 + 6, 1.7, .5), [steel, steel, steel, steel, ...[0, 1].map(() => new T.MeshLambertMaterial({ map: banner }))]); beam.position.y = 7.2; beam.castShadow = true;
  for (const s of [-1, 1]) { const leg = new T.Mesh(new T.BoxGeometry(.5, 8, .5), steel); leg.position.set(s * (HALF + 2.6), 4, 0); leg.castShadow = true; line.add(leg); }
  line.add(mark, beam); scene.add(line);
  return { scene, sun, land };
}
function makeCar(color) {
  const g = new T.Group(), body = new T.Group(); g.add(body); g.body = body;
  const glossy = new T.MeshPhongMaterial({ color, specular: 0x999999, shininess: 90 }), dark = new T.MeshPhongMaterial({ color: 0x15171a, specular: 0x99aabb, shininess: 120 }), black = new T.MeshLambertMaterial({ color: 0x1a1b1d });
  // A side view, pulled out to the width of the car.
  const side = (pts, width, bevel, mat) => {
    const s = new T.Shape(); pts.forEach(([z, y], i) => (i ? s.lineTo(z, y) : s.moveTo(z, y)));
    const e = new T.ExtrudeGeometry(s, { depth: width - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, steps: 1 });
    e.translate(0, 0, -(width - bevel * 2) / 2); e.rotateY(-Math.PI / 2);
    const m = new T.Mesh(e, mat); body.add(m); return m;
  };
  side([[-2.05, .42], [-2.1, .86], [-1.75, .98], [-.9, 1], [.75, .92], [1.75, .72], [2.1, .55], [2.1, .36], [-1.95, .34]], 1.86, .1, glossy);
  side([[-1.35, .98], [-.72, 1.32], [.1, 1.34], [.88, .94]], 1.5, .12, dark);
  side([[-.66, 1.38], [-.1, 1.42], [.08, 1.38]], 1.3, .06, glossy);
  const box = (w, h, d, x, y, z, m) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); body.add(b); return b; };
  box(1.7, .07, .36, 0, 1.24, -1.98, glossy); for (const x of [-.6, .6]) box(.07, .24, .2, x, 1.08, -1.95, black);
  box(1.9, .12, .25, 0, .33, 2.1, black); box(1.7, .16, .1, 0, .5, -2.14, black);
  const lamp = new T.MeshBasicMaterial({ color: 0xfff6dd }); g.tail = [];
  for (const x of [-.66, .66]) { box(.42, .12, .08, x, .7, 2, lamp); g.tail.push(box(.46, .13, .06, x, .78, -2.19, new T.MeshBasicMaterial({ color: 0x7c1512 }))); }
  const white = new T.MeshLambertMaterial({ color: 0xf4f2ec }); for (const x of [-.3, .3]) box(.22, .012, 1, x, .985, 1.02, white).rotation.x = .16;
  const rubber = new T.CylinderGeometry(.37, .37, .3, 18).rotateZ(Math.PI / 2), hub = new T.CylinderGeometry(.21, .21, .32, 8).rotateZ(Math.PI / 2), alloy = new T.MeshPhongMaterial({ color: 0xc9ccd0, specular: 0xffffff, flatShading: true });
  g.wheels = [[-.86, 1.32], [.86, 1.32], [-.86, -1.28], [.86, -1.28]].map(([x, z]) => { const w = new T.Group(), spin = new T.Group(); spin.add(new T.Mesh(rubber, black), new T.Mesh(hub, alloy)); w.add(spin); w.spin = spin; w.position.set(x, .37, z); g.add(w); return w; });
  const soft = paint(64, 64, (c) => { const s = c.createRadialGradient(32, 32, 6, 32, 32, 32); s.addColorStop(0, '#000000c0'); s.addColorStop(.6, '#00000080'); s.addColorStop(1, '#00000000'); c.fillStyle = s; c.fillRect(0, 0, 64, 64); });
  const under = new T.Mesh(new T.PlaneGeometry(2.9, 5.5), new T.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false })); under.rotation.x = -Math.PI / 2; under.position.y = .13; g.add(under);
  return g;
}

// ---------- sound ----------
class Engine {
  constructor(ctx, out) {
    this.a = ctx.createOscillator(); this.b = ctx.createOscillator(); this.gain = ctx.createGain(); this.low = ctx.createBiquadFilter();
    this.a.type = 'sawtooth'; this.b.type = 'square'; this.low.type = 'lowpass'; this.gain.gain.value = 0;
    const half = ctx.createGain(); half.gain.value = .4; this.a.connect(this.low); this.b.connect(half).connect(this.low); this.low.connect(this.gain).connect(out);
    // Tyres are filtered noise.
    const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.n = ctx.createBufferSource(); this.n.buffer = noise; this.n.loop = true; const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1300; f.Q.value = 2.5; this.skid = ctx.createGain(); this.skid.gain.value = 0;
    this.n.connect(f).connect(this.skid).connect(out); this.a.start(); this.b.start(); this.n.start(); this.ctx = ctx;
  }
  set(v, gas, slide, loud) {
    const t = this.ctx.currentTime, gear = v < 13 ? [0, 13] : v < 24 ? [9, 24] : v < 36 ? [18, 36] : [27, 54], hz = 48 + 92 * clamp((v - gear[0]) / (gear[1] - gear[0]), 0, 1);
    this.a.frequency.setTargetAtTime(hz, t, .05); this.b.frequency.setTargetAtTime(hz / 2, t, .05); this.low.frequency.setTargetAtTime(280 + hz * 5 + gas * 500, t, .06);
    this.gain.gain.setTargetAtTime(loud * (.05 + gas * .05), t, .08); this.skid.gain.setTargetAtTime(loud * clamp((slide - 2) * .035, 0, .16), t, .05);
  }
}

// ---------- the game ----------
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

export default function start(root, { players = [], qr = '', volume = [100, false], feel = () => {}, exit = () => {} }) {
  const road = makeRoad(), cars = [0, 1, 2, 3].map((n) => new Car(n, road));
  const pads = [{ x: 0, y: 0 }, { x: 0, y: 0 }], ready = new Set(), told = ['', ''];
  let auto = false, phase = 'lobby', clock = 0, count = 0, racers = [], alive = true, results = [];

  // The picture.
  const canvas = el('canvas'), ui = el('div', 'hp'); root.replaceChildren(canvas, ui);
  let gl = null, world = null, models = [], cams = [];
  try {
    gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = .92; gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = true;
    world = makeWorld(road); models = COLORS.map((c) => { const m = makeCar(c); world.scene.add(m); return m; });
    cams = [0, 1].map(() => Object.assign(new T.PerspectiveCamera(60, 1, .3, 900), { at: new T.Vector3(), to: new T.Vector3(), cut: true }));
  } catch (e) { console.error(e); gl = null; ui.append(el('p', 'hp-sorry', "This computer can't draw 3D games")); }
  let sharp = Math.min(devicePixelRatio, 1.25), slow = 0, seenFrames = 0;
  const size = () => { if (gl) { gl.setPixelRatio(sharp); gl.setSize(innerWidth, innerHeight, false); } };
  size(); addEventListener('resize', size);

  // Words on top.
  const lobby = el('section', 'hp-lobby'), seats = el('div', 'hp-seats'), code = el('div', 'qr'), title = el('h1', '', 'Hairpin'); code.innerHTML = qr;
  const left = el('div'); left.append(title, seats); lobby.append(left, code);
  const lights = el('div', 'hp-lights'), huds = [0, 1].map(() => { const h = el('section', 'hp-hud'), place = el('b'), lap = el('span'), speed = el('i'), note = el('em'); h.append(place, lap, speed, note); return Object.assign(h, { place, lap, speed, note }); });
  const board = el('ol', 'hp-board'), split = el('div', 'hp-split');
  const map = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); map.setAttribute('class', 'hp-map'); map.setAttribute('viewBox', '-165 -125 330 240');
  map.innerHTML = `<path d="M${road.filter((_, i) => i % 3 === 0).map((p) => `${p.x.toFixed(1)} ${p.z.toFixed(1)}`).join('L')}Z"/>${COLORS.map((c) => `<circle r="7.5" fill="#${c.toString(16)}"/>`).join('')}`;
  ui.append(split, ...huds, map, lobby, lights, board);

  // Sound.
  let ctx = null, out = null, engines = [];
  try { ctx = new AudioContext(); out = ctx.createGain(); out.connect(ctx.destination); engines = [0, 1].map(() => new Engine(ctx, out)); } catch { /* no speakers */ }
  const loud = (v) => { if (out) out.gain.value = v[1] ? 0 : (v[0] / 100) * .8; }; loud(volume);
  const beep = (hz, long) => { if (!ctx) return; const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = hz; g.gain.setValueAtTime(.16, ctx.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + long); o.connect(g).connect(out); o.start(); o.stop(ctx.currentTime + long); };

  function drawSeats() {
    seats.replaceChildren(...[0, 1].map((n) => {
      const p = players.find((x) => x.n === n), s = el('div', p ? (ready.has(n) ? 'in go' : 'in') : '');
      s.style.setProperty('--car', `#${COLORS[n].toString(16)}`);
      s.append(el('i'), el('b', '', p ? p.name || `Player ${n + 1}` : `Player ${n + 1}`), el('span', '', p ? (ready.has(n) ? 'Ready' : 'Hold the gas') : 'Scan to join'));
      return s;
    }));
  }
  function show(p) {
    phase = p; clock = 0; root.dataset.phase = p;
    const two = racers.length > 1; root.classList.toggle('two', two);
    huds.forEach((h, i) => { h.hidden = racers[i] == null; });
    cams.forEach((c) => (c.cut = true));
  }
  function toLobby() { ready.clear(); racers = []; results = []; cars.forEach((c, n) => c.grid(n)); drawSeats(); show('lobby'); }
  function toGrid() {
    // People start behind the computer's cars, so there is someone to catch.
    racers = players.map((p) => p.n).sort();
    const order = [...cars.filter((c) => !racers.includes(c.n)), ...racers.map((n) => cars[n])];
    order.forEach((c, slot) => c.grid(slot));
    results = []; count = 3; board.replaceChildren(); show('count');
  }
  const standing = () => [...cars].sort((a, b) => (a.done && b.done ? a.done - b.done : a.done ? -1 : b.done ? 1 : b.far - a.far));
  const name = (n) => { const p = players.find((x) => x.n === n); return racers.includes(n) ? (p && p.name) || `Player ${n + 1}` : ['Red', 'Blue', 'Yellow', 'White'][n]; };
  function finish() {
    results = standing();
    board.replaceChildren(...results.map((c) => { const li = el('li', racers.includes(c.n) ? 'you' : ''); li.style.setProperty('--car', `#${COLORS[c.n].toString(16)}`); li.append(el('i'), el('b', '', name(c.n)), el('span', '', c.done ? time(c.done) : '')); return li; }));
    show('results'); racers.forEach((n) => pads[n] && (pads[n].held = pads[n].y > 0));
  }

  function step(dt) {
    clock += dt;
    if (phase === 'lobby') {
      const here = players.map((p) => p.n);
      for (const n of here) if (pads[n].y > 0 && !ready.has(n)) { ready.add(n); beep(660, .15); drawSeats(); clock = 0; }
      if (here.length && here.every((n) => ready.has(n)) && clock > .7) toGrid();
      return;
    }
    if (phase === 'count') {
      const left = 3 - Math.floor(clock);
      if (left !== count) { count = left; }
      if (left <= 0) { show('race'); beep(1046, .6); lights.dataset.n = 'go'; setTimeout(() => (lights.dataset.n = ''), 900); racers.forEach((n) => feel(n, { bump: 120 })); return; }
      if (lights.dataset.n !== String(left)) { lights.dataset.n = String(left); beep(523, .18); }
      return;
    }
    const lead = Math.max(...(racers.length ? racers : [0]).map((n) => cars[n].far));
    for (const c of cars) {
      const human = racers.includes(c.n) && !c.done && phase === 'race', was = c.lap;
      const [x, y] = human && !auto ? [pads[c.n].x, pads[c.n].y] : c.think([.9, .93, .96, .9][c.n] * (c.done ? .7 : 1), lead);
      c.drive(x, y, dt); c.gas = y;
      if (c.lap > was && phase === 'race') {
        if (c.lap > 1) { const t = clock - c.lapAt; if (!c.best || t < c.best) c.best = t; if (human && c.lap <= LAPS) { const h = huds[racers.indexOf(c.n)]; h.note.textContent = time(t); h.note.className = 'on'; setTimeout(() => (h.note.className = ''), 2400); } }
        c.lapAt = clock;
        if (c.lap > LAPS && !c.done) { c.done = clock; if (human) { beep(880, .5); feel(c.n, { bump: 200 }); } }
      }
      if (c.hit) { if (human) feel(c.n, { bump: Math.round(clamp(c.hit * 9, 25, 140)) }); c.hit = 0; }
    }
    bumpCars(cars);
    if (phase === 'race' && racers.every((n) => cars[n].done)) { if (!step.end) step.end = clock; if (clock - step.end > 2.2) { step.end = 0; finish(); } }
    if (phase === 'results') {
      for (const p of players) { const d = pads[p.n]; if (d.y <= 0) d.held = false; else if (!d.held && clock > 1.2) return toGrid(); }
    }
  }

  const v3 = new T.Vector3();
  function follow(cam, car, dt) {
    const p = road[car.i], back = 7.4 + clamp(car.v, 0, TOP) * .035, sx = Math.sin(car.h), sz = Math.cos(car.h);
    v3.set(car.x - sx * back, p.y + 3.1, car.z - sz * back); const k = cam.cut ? 1 : 1 - Math.exp(-dt * 9);
    cam.at.lerp(v3, k); cam.at.y = Math.max(cam.at.y, world.land(cam.at.x, cam.at.z) + 1.1);
    v3.set(car.x + sx * 7, p.y + 1.25 + Math.sin(p.up) * 7, car.z + sz * 7); cam.to.lerp(v3, cam.cut ? 1 : 1 - Math.exp(-dt * 14));
    cam.position.copy(cam.at); cam.lookAt(cam.to); cam.cut = false;
    const wide = (racers.length > 1 ? 66 : 56) + clamp(car.v / TOP, 0, 1) * 15; cam.fov += (wide - cam.fov) * Math.min(1, dt * 4);
  }
  function draw(dt) {
    cars.forEach((c, n) => {
      const m = models[n], p = road[c.i], q = road[(c.i + 1) % road.length];
      const t = clamp(((c.x - p.x) * p.tx + (c.z - p.z) * p.tz) / GAP, -1, 1), y = t >= 0 ? mix(p.y, q.y, t) : mix(p.y, road[(c.i - 1 + road.length) % road.length].y, -t);
      m.position.set(c.x, y + .05, c.z); m.rotation.set(-p.up * Math.cos(c.h - p.h), c.h, 0, 'YXZ');
      m.body.rotation.z += (-c.steer * clamp(c.v / 40, 0, 1) * .06 - m.body.rotation.z) * Math.min(1, dt * 8);
      m.body.rotation.x += ((c.gas > 0 ? -.012 : c.gas < 0 && c.v > 2 ? .03 : 0) - m.body.rotation.x) * Math.min(1, dt * 7);
      if (c.off && Math.abs(c.v) > 6) m.body.position.y = Math.sin(clock * 60 + n) * .025; else m.body.position.y = 0;
      m.wheels.forEach((w, i) => { w.spin.rotation.x += (c.v / .37) * dt; if (i < 2) w.rotation.y = -c.steer * .42; });
      const brake = c.gas < 0 ? 0xff3324 : 0x7c1512; m.tail.forEach((l) => l.material.color.setHex(brake));
    });
    const w = innerWidth, h = innerHeight, views = racers.length ? racers : [null];
    gl.setScissorTest(views.length > 1);
    views.forEach((n, i) => {
      const cam = cams[i], ww = w / views.length; cam.aspect = ww / h;
      if (n == null) {
        // A slow look around the start while people sit down.
        const a = .75 + Math.sin(performance.now() / 9000) * .22, c = cars[1], r = 9;
        cam.position.set(c.x + Math.sin(a) * r, 2.3 + road[c.i].y, c.z + Math.cos(a) * r); cam.lookAt(c.x - 1, road[c.i].y + 1.2, c.z - 1); cam.fov = 48; cam.cut = true;
      } else follow(cam, cars[n], dt);
      cam.updateProjectionMatrix();
      gl.setViewport(i * ww, 0, ww, h); gl.setScissor(i * ww, 0, ww, h); gl.render(world.scene, cam);
    });
  }
  function words() {
    const order = standing();
    racers.forEach((n, i) => {
      const c = cars[n], h = huds[i], place = PLACES[order.indexOf(c)], lap = `Lap ${clamp(c.lap, 1, LAPS)}/${LAPS}`;
      h.place.textContent = place; h.lap.textContent = c.done ? 'Finished' : lap; h.speed.textContent = Math.round(Math.abs(c.v) * 3.6);
      const say = phase === 'race' ? `${place}\n${lap}` : phase === 'results' ? place : '';
      if (say && told[n] !== say) { told[n] = say; feel(n, { text: say }); }
    });
    map.querySelectorAll('circle').forEach((d, n) => { d.setAttribute('cx', cars[n].x); d.setAttribute('cy', cars[n].z); });
    engines.forEach((e, i) => { const c = cars[racers[i]]; e.set(c ? Math.abs(c.v) : 0, c && phase === 'race' ? Math.max(0, c.gas || 0) : 0, c ? c.slide : 0, c && phase !== 'results' && phase !== 'lobby' ? 1 : 0); });
  }

  let last = performance.now(), spare = 0, wordsAt = 0;
  function frame(now) {
    if (!alive) return;
    requestAnimationFrame(frame);
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    for (spare += dt; spare >= STEP; spare -= STEP) step(STEP);
    if (gl) draw(dt);
    if (now - wordsAt > 90) { wordsAt = now; words(); }
    // An old computer gets a softer picture before it gets a slow one.
    seenFrames++; slow = slow * .96 + dt * .04;
    if (gl && seenFrames > 90 && slow > .024 && sharp > .5) { sharp *= .8; size(); seenFrames = 30; slow = .016; if (sharp < .75 && gl.shadowMap.enabled) { gl.shadowMap.enabled = false; world.sun.castShadow = false; world.scene.traverse((o) => { if (o.material) for (const m of [o.material].flat()) m.needsUpdate = true; }); } }
  }
  toLobby(); requestAnimationFrame(frame);

  return {
    pad(m) { const p = pads[m.p]; if (p) { p.x = m.x; p.y = m.y; } },
    players(list) {
      const gone = players.filter((p) => !list.some((x) => x.n === p.n)); players = list;
      for (const p of gone) { pads[p.n].x = pads[p.n].y = 0; ready.delete(p.n); }
      if (phase === 'lobby') drawSeats(); else if (!list.length) toLobby();
    },
    volume: loud,
    code(q) { code.innerHTML = q; },
    key(k) { if (k === 'Escape') { if (phase === 'lobby') exit(); else toLobby(); } },
    look: () => ({ phase, racers, cars: cars.map((c) => ({ n: c.n, lap: c.lap, i: c.i, v: c.v, side: c.side, done: c.done, best: c.best, slide: c.slide })), sharp, slow, drawn: !!gl, road: road.length }),
    // For the tests, which can't wait for a whole race.
    skip(s, itself) { auto = !!itself; for (let t = 0; t < s && phase === 'race'; t += STEP) step(STEP); auto = false; },
    stop() { alive = false; removeEventListener('resize', size); if (ctx) ctx.close(); if (gl) { gl.dispose(); gl.forceContextLoss(); } root.replaceChildren(); },
  };
}
