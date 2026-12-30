// Procedural orthodontic study model: 28 teeth, gums, brackets, archwire, rings and aligner trays.
// Units are millimetres. Everything is driven by a handful of 0..1 values, see setState().
import * as THREE from 'three';
import { mergeVertices, mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const spow = (x, p) => Math.sign(x) * Math.pow(Math.abs(x), p);
const gauss = (x, s) => Math.exp(-(x * x) / (2 * s * s));

// w width, d depth, h crown height, k kind
const UPPER = [
  { w: 8.6, d: 7.0, h: 10.6, k: 'incisor' }, { w: 6.7, d: 6.2, h: 9.4, k: 'incisor' },
  { w: 7.7, d: 7.8, h: 10.4, k: 'canine' }, { w: 7.0, d: 8.8, h: 8.8, k: 'premolar' },
  { w: 6.8, d: 8.8, h: 8.2, k: 'premolar' }, { w: 10.2, d: 10.6, h: 7.6, k: 'molar' },
  { w: 9.6, d: 10.4, h: 7.2, k: 'molar' }];
const LOWER = [
  { w: 5.5, d: 5.9, h: 9.2, k: 'incisor' }, { w: 6.0, d: 6.2, h: 9.4, k: 'incisor' },
  { w: 6.9, d: 7.5, h: 10.4, k: 'canine' }, { w: 7.0, d: 7.8, h: 8.8, k: 'premolar' },
  { w: 7.1, d: 8.2, h: 8.2, k: 'premolar' }, { w: 11.0, d: 10.0, h: 7.6, k: 'molar' },
  { w: 10.4, d: 9.8, h: 7.2, k: 'molar' }];

// Crooked start, right to left as seen on screen. s along arch, out, up (towards gum), yaw, roll, tip
const CROOKED_UPPER = {
  '-3': [.6, 2.3, 2.1, -.22, -.17, .06], '-2': [1.3, -2.1, .3, .46, .14, -.1], '-1': [.3, .9, -.5, -.34, -.08, .05],
  '1': [-.9, 1.2, 2.3, .40, .15, .1], '2': [-1.2, -1.9, -.1, -.52, -.12, -.1], '3': [-.5, 1.9, 1.5, .26, .2, .05],
  '4': [0, -.7, .2, .22, -.1, 0], '-4': [0, .5, 0, -.26, .08, 0], '5': [0, .4, 0, -.12, .05, 0], '-5': [0, -.6, .3, .2, -.06, 0] };
const CROOKED_LOWER = {
  '-3': [.5, 1.3, .6, .28, .15, 0], '-2': [.9, -1.6, -.7, -.5, -.12, .08], '-1': [.4, 1.2, .8, .42, .14, -.08],
  '1': [-.4, -1.3, -.3, -.46, -.13, .06], '2': [-.9, 1.4, .9, .36, .17, 0], '3': [-.4, -.4, 0, -.3, -.12, 0],
  '4': [0, .6, .2, .2, .08, 0], '-4': [0, -.5, 0, -.2, -.1, 0], '5': [0, 0, 0, .1, .04, 0], '-5': [0, .4, .2, -.14, .06, 0] };

function makeArch(a, b) {
  const N = 600, pts = [], len = [0];
  for (let i = 0; i <= N; i++) {
    const th = mix(-1.75, 1.75, i / N);
    pts.push([a * Math.sin(th) * (1 + .06 * Math.sin(th) ** 2), b * Math.cos(th)]);
    if (i) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  const mid = len[N] / 2;
  return (s) => {
    const L = clamp(s + mid, 0, len[N] - 1e-4);
    let lo = 0, hi = N; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (len[m] <= L) lo = m; else hi = m; }
    const t = (L - len[lo]) / (len[hi] - len[lo]);
    const p = pts[lo], q = pts[hi], tx = q[0] - p[0], tz = q[1] - p[1], l = Math.hypot(tx, tz);
    return { x: mix(p[0], q[0], t), z: mix(p[1], q[1], t), nx: -tz / l, nz: tx / l };
  };
}

// Crown: a rounded box shaped into a tooth. +z is the lip side, +y points to the gum, biting edge near y = 0.
function crownGeometry({ w, d, h, k }, inflate = 0) {
  let g = new THREE.IcosahedronGeometry(1, 22); g.deleteAttribute('uv'); g.deleteAttribute('normal');
  g = mergeVertices(g, 1e-4);
  const p = g.attributes.position, col = new Float32Array(p.count * 3);
  const n = k === 'incisor' ? 3.4 : k === 'canine' ? 2.9 : 3.1, H = h + 4;
  const warm = new THREE.Color('#efdcc0'), body = new THREE.Color('#f7efe0'), edge = new THREE.Color('#eef0ee'), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const r = 1 / Math.pow(Math.abs(x) ** n + Math.abs(y) ** n + Math.abs(z) ** n, 1 / n); x *= r; y *= r; z *= r;
    const v = (y + 1) / 2;                       // 0 biting edge, 1 deep in the gum
    let W = w / 2, D = d / 2, Y = v * H, X, Z;
    if (k === 'incisor') {
      W *= mix(1.0, .74, smooth(.18, .95, v)); 
      const thick = mix(.24, 1, smooth(0, .72, v));
      Z = z * D * thick + .09 * d * smooth(0, .45, v) * (1 - .8 * smooth(.45, .85, v)) - .05 * d * (1 - v);
      X = x * W; if (z > 0) Z -= .16 * (.5 + .5 * Math.cos(x * Math.PI * 2.6)) * (1 - smooth(.15, .6, v)) * smooth(0, .1, v);
      Y += .55 * Math.abs(x) ** 3 * (1 - smooth(0, .3, v));
    } else if (k === 'canine') {
      W *= mix(.98, .74, smooth(.25, .95, v)) ; const thick = mix(.34, 1, smooth(0, .6, v));
      X = x * W; Z = z * D * thick + .05 * d * (1 - smooth(.4, .85, v)) + (z > 0 ? .5 * (1 - x * x) * smooth(.05, .4, v) : 0);
      Y += 2.5 * Math.abs(x) ** 1.35 * (1 - smooth(0, .42, v));
    } else {
      const m = k === 'molar';
      W *= mix(1, m ? .84 : .76, smooth(.35, 1, v)); D *= mix(m ? .9 : .8, m ? .94 : .98, smooth(0, .5, v));
      X = x * W; Z = z * D;
      const top = 1 - smooth(0, .4, v);
      const cusp = m ? (.5 - .5 * Math.cos((x * 1.02 + 0) * Math.PI * 2)) * (.35 + .65 * z * z) : (1 - .85 * Math.abs(x) ** 1.6) * (.15 + .85 * Math.abs(z) ** 1.3);
      Y += (m ? 1.7 : 2.3) * (1 - cusp) * top;
      if (m && z > .3) Z -= .5 * gauss(x, .13) * (1 - smooth(.2, .8, v));
    }
    p.setXYZ(i, X, Y, Z);
    const a = Y / h;
    c.copy(edge).lerp(body, smooth(.02, .3, a)).lerp(warm, .75 * smooth(.62, 1.08, a));
    // soft contact shadow painted into the sides and behind, where teeth meet
    const side = 1 - .42 * smooth(.7, 1, Math.abs(x)) * smooth(.1, .5, 1 - Math.max(z, 0)); const back = 1 - .22 * smooth(.2, 1, -z);
    c.multiplyScalar(side * back * (1 - .25 * smooth(.86, 1.08, a)));
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  if (inflate) { const q = g.attributes.normal; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + q.getX(i) * inflate, p.getY(i) + q.getY(i) * inflate, p.getZ(i) + q.getZ(i) * inflate); g.computeVertexNormals(); }
  // depth of the lip surface where the bracket sits
  let f = 0; const by = h * .5; for (let i = 0; i < p.count; i++) if (Math.abs(p.getX(i)) < w * .16 && Math.abs(p.getY(i) - by) < 1) f = Math.max(f, p.getZ(i));
  g.userData = { face: f, by }; return g;
}

function bracketGeometry() {
  const parts = [new RoundedBoxGeometry(3.5, 3.3, .7, 2, .25)]; parts[0].translate(0, 0, .15);
  for (const x of [-.95, .95]) for (const y of [-.98, .98]) {
    const post = new RoundedBoxGeometry(.95, 1.0, 1.5, 2, .16); post.translate(x, y, 1.0); parts.push(post);
    const wing = new RoundedBoxGeometry(1.05, 1.35, .5, 2, .18); wing.translate(x, y * 1.18, 1.75); parts.push(wing);
  }
  return mergeGeometries(parts);
}
function ringGeometry() {
  const pts = []; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; pts.push(new THREE.Vector3(1.62 * spow(Math.cos(a), .62), 1.62 * spow(Math.sin(a), .62), 0)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 72, .44, 10, true);
}

class Jaw {
  constructor(defs, archA, archB, crooked, dir, mats, shared) {
    this.dir = dir; this.group = new THREE.Group(); this.arch = makeArch(archA, archB); this.teeth = [];
    this.group.scale.y = 1; this.mats = mats;
    const half = defs.map((d, i) => { let s = 0; for (let j = 0; j < i; j++) s += defs[j].w; return s + d.w / 2; });
    for (let i = -defs.length; i <= defs.length; i++) {
      if (!i) continue; const d = defs[Math.abs(i) - 1], g = shared.crown(d, 0), t = new THREE.Group(), flip = new THREE.Group();
      if (dir < 0) flip.rotation.z = Math.PI;      // lower teeth are the same shapes turned over
      t.add(flip);
      const crown = new THREE.Mesh(g, mats.enamel); crown.castShadow = crown.receiveShadow = true; flip.add(crown);
      const fix = new THREE.Group(), { face, by } = g.userData; fix.position.set(0, by, face - .1); fix.rotation.x = Math.abs(i) <= 3 ? -.06 : 0;
      const br = new THREE.Mesh(shared.bracket, mats.steel); br.castShadow = true;
      const ring = new THREE.Mesh(shared.ring, mats.ring); ring.position.z = 1.42; ring.castShadow = true;
      fix.add(br, ring); flip.add(fix);
      const tray = new THREE.Mesh(shared.crown(d, .42), mats.tray), depth = new THREE.Mesh(tray.geometry, mats.trayDepth); depth.renderOrder = 5; tray.renderOrder = 6;
      const shell = new THREE.Group(); shell.add(depth, tray); flip.add(shell);
      const edge = dir > 0 ? (Math.abs(i) <= 2 ? -1.5 : Math.abs(i) === 3 ? -1.7 : -.9) : (Math.abs(i) <= 3 ? .2 : .5);
      this.teeth.push({ i, d, s: Math.sign(i) * half[Math.abs(i) - 1], off: crooked[i] || [0, 0, 0, 0, 0, 0], t, fix, ring, shell, edge, face, by });
      this.group.add(t);
    }
    this.end = half[defs.length - 1] + defs[defs.length - 1].w / 2;
    this.buildGum();
    this.wire = new THREE.Mesh(new THREE.BufferGeometry(), mats.wire); this.wire.castShadow = true; this.group.add(this.wire);
  }
  buildGum() {
    const A = this.A = 208, B = this.B = 38, idx = []; const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((A + 1) * B * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array((A + 1) * B * 3), 3));
    for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const a = i * B + j, b = i * B + (j + 1) % B, c = a + B, e = b + B; this.dir > 0 ? idx.push(a, b, c, b, e, c) : idx.push(a, c, b, b, c, e); }
    g.setIndex(idx); this.gum = new THREE.Mesh(g, this.mats.gum); this.gum.castShadow = this.gum.receiveShadow = true; this.group.add(this.gum);
  }
  update(k) { // k: 0 crooked, 1 straight
    const m = 1 - k, dir = this.dir;
    for (const T of this.teeth) {
      const [ds, out, up, yaw, roll, tip] = T.off.map((q) => q * .82), s = T.s + ds * m, a = this.arch(s), o = out * m - T.d.d * .5;
      T.cs = s; T.co = out * m; T.cy = T.edge + dir * (up * m);
      T.t.position.set(a.x + a.nx * o, T.cy, a.z + a.nz * o);
      T.t.rotation.set(0, Math.atan2(a.nx, a.nz) + yaw * m, 0); T.t.rotateZ(roll * m); T.t.rotateX(tip * m * dir + (Math.abs(T.i) <= 2 ? .1 * dir : 0));
      T.t.updateMatrix();
    }
    this.updateGum(); this.updateWire();
  }
  updateGum() {
    const { A, B, dir } = this, pos = this.gum.geometry.attributes.position, col = this.gum.geometry.attributes.color, span = this.end + 2.4;
    const deep = new THREE.Color('#cf7f82'), pale = new THREE.Color('#eda9a6'), c = new THREE.Color();
    for (let i = 0; i <= A; i++) {
      const s = mix(-span, span, i / A), a = this.arch(s); let wS = 0, yS = 0, oS = 0, dS = 0, near = 0;
      for (const T of this.teeth) { const u = (s - T.cs) / (T.d.w * .5), g = gauss(u, .62) + 1e-5; wS += g; yS += g * (T.cy + dir * (T.d.h - .35)); oS += g * T.co; dS += g * T.d.d; near = Math.max(near, gauss(u, .52)); }
      const D = dS / wS, out = oS / wS, cap = Math.pow(1 - Math.pow(clamp((Math.abs(s) - this.end + 3) / 5.4), 2.6), .5);
      const margin = yS / wS - dir * 2.5 * (1 - near) * cap, top = dir * 19.5 + (dir > 0 ? -1 : 1) * 1.2;
      const hd = (D * .5 + 1.55) * cap;
      for (let j = 0; j < B; j++) {
        const f = j / B * Math.PI * 2, cx = spow(Math.cos(f), .5), cy = (spow(Math.sin(f), .5) + 1) / 2, front = Math.max(cx, 0);
        const bulge = front * (.95 * near * gauss(cy - .3, .24) + 1.5 * smooth(.45, 1, cy)) - front * .55 * (1 - smooth(0, .12, cy)) * near;
        const n = cx * hd + bulge * cap + out * (1 - smooth(.25, .95, cy)) - D * .5;
        const y = mix(mix((margin + top) / 2, margin, cap), mix((margin + top) / 2, top, cap), cy), id = i * B + j;
        pos.setXYZ(id, a.x + a.nx * n, y, a.z + a.nz * n);
        c.copy(pale).lerp(deep, .85 * smooth(.25, .8, cy) + .25 * (1 - near) * (1 - cy)); col.setXYZ(id, c.r, c.g, c.b);
      }
    }
    pos.needsUpdate = col.needsUpdate = true; this.gum.geometry.computeVertexNormals();
  }
  updateWire() {
    const v = new THREE.Vector3(), pts = this.teeth.map((T) => { T.t.children[0].updateMatrix(); return v.set(0, T.by, T.face - .1 + 1.12 * (T.d.w < 6.2 ? .8 : .92)).applyMatrix4(T.t.children[0].matrix).applyMatrix4(T.t.matrix).clone(); });
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 260, .27, 8, false);
    if (this.wire.geometry.attributes.position) { this.wire.geometry.attributes.position.copy(g.attributes.position).needsUpdate = true; this.wire.geometry.attributes.normal.copy(g.attributes.normal).needsUpdate = true; g.dispose(); }
    else this.wire.geometry = g;
  }
  hardware({ brackets, wire, rings, tray }) {
    const n = this.teeth.length;
    this.teeth.forEach((T, j) => {
      const b = smooth(0, 1, clamp(brackets * 1.7 - j / n * .7)), r = smooth(0, 1, clamp(rings * 1.7 - j / n * .7));
      T.fix.visible = b > .001; T.fix.scale.setScalar(mix(.5, 1, b) * (T.d.w < 6.2 ? .8 : .92)); T.fix.position.z = T.face - .1 + (1 - b) * 13;
      T.ring.visible = r > .001; T.ring.scale.set(mix(1.9, 1, r), mix(1.9, 1, r), mix(.6, 1, r)); T.ring.position.z = 1.42 + (1 - r) * 5;
      T.shell.visible = tray > .001; T.shell.position.set(0, -(1 - tray) * 15, 0);
    });
    const cnt = this.wire.geometry.index.count; this.wire.visible = wire > .001; this.wire.geometry.setDrawRange(0, Math.floor(cnt * wire / 6) * 6);
  }
}

function studio(renderer) { // soft boxes for enamel and steel to reflect
  const s = new THREE.Scene(); s.background = new THREE.Color('#b9beb6');
  const box = (c, i, w, h, p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: 2 })); m.position.set(...p); m.lookAt(0, 0, 0); s.add(m); };
  box('#ffffff', 7, 7, 5, [-5, 6, 6]); box('#fff3e2', 3.4, 3, 8, [8, 2, 4]); box('#e8f1ee', 2, 12, 3, [0, 9, -2]); box('#5a625a', 1, 20, 20, [0, -8, 0]); box('#ffffff', 1.6, 2, 6, [-9, 0, -2]); box('#ffffff', 1.5, 6, 3, [2, 3, 11]);
  const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(s, .035).texture; pm.dispose(); return t;
}

export function createTeeth(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.02; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(); scene.environment = studio(renderer); scene.environmentIntensity = .85;
  const camera = new THREE.PerspectiveCamera(26, 1, 10, 600);
  const key = new THREE.DirectionalLight('#fff6ea', 2.1); key.position.set(-46, 62, 92); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 20, far: 240 }); key.shadow.bias = -.0006; key.shadow.normalBias = .5; key.shadow.radius = 5;
  const rim = new THREE.DirectionalLight('#dfeee9', .8); rim.position.set(70, 20, -20); scene.add(key, rim);

  const P = (o) => new THREE.MeshPhysicalMaterial(o);
  const mats = {
    enamel: P({ vertexColors: true, roughness: .3, clearcoat: .65, clearcoatRoughness: .16, sheen: .25, sheenColor: new THREE.Color('#ffe9cf') }),
    gum: P({ vertexColors: true, side: THREE.DoubleSide, roughness: .44, clearcoat: .35, clearcoatRoughness: .38 }),
    steel: P({ color: '#eceff0', metalness: 1, roughness: .2 }), wire: P({ color: '#dde1e2', metalness: 1, roughness: .16 }),
    ring: P({ color: '#c8102e', roughness: .34, clearcoat: .7, clearcoatRoughness: .25 }),
    tray: P({ color: '#cfeaf0', transparent: true, opacity: .42, roughness: .06, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 2.2, depthWrite: false }),
    trayDepth: new THREE.MeshBasicMaterial({ colorWrite: false }) };
  const cache = new Map(), shared = { bracket: bracketGeometry(), ring: ringGeometry(), crown: (d, inf) => { const k = [d.w, d.d, d.h, d.k, inf].join(); if (!cache.has(k)) cache.set(k, crownGeometry(d, inf)); return cache.get(k); } };
  const model = new THREE.Group(), upper = new Jaw(UPPER, 29, 45, CROOKED_UPPER, 1, mats, shared), lower = new Jaw(LOWER, 26.4, 41.6, CROOKED_LOWER, -1, mats, shared);
  const hinge = new THREE.Group(); hinge.position.set(0, 4, -14); lower.group.position.set(0, -4, 14); hinge.add(lower.group);
  model.add(upper.group, hinge); model.position.z = -22; scene.add(model);

  let lastK = -1; const ringTarget = new THREE.Color('#c8102e'); const size = { w: 1, h: 1 };
  return {
    // for still renders: show or hide whole parts of the model
    parts({ gum = true, teeth = true, upperJaw = true, lowerJaw = true }) { upper.group.visible = upperJaw; lower.group.visible = lowerJaw; for (const j of [upper, lower]) { j.gum.visible = gum; for (const t of j.teeth) t.t.children[0].children[0].visible = teeth; } },
    resize(w, h) { size.w = w; size.h = h; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, w < 760 ? 2 : 1.75)); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); },
    setRing(hex) { ringTarget.set(hex); },
    // st: straight, brackets, wire, rings, tray, open, yaw, pitch, dist, ox, oy (offsets as a share of the canvas)
    setState(st) {
      if (Math.abs(st.straight - lastK) > .0004) { upper.update(st.straight); lower.update(st.straight); lastK = st.straight; }
      upper.hardware(st); lower.hardware(st); hinge.rotation.x = st.open * .3; model.rotation.set(st.pitch, st.yaw, 0);
      camera.position.set(0, 0, st.dist); camera.setViewOffset(size.w, size.h, -st.ox * size.w, -st.oy * size.h, size.w, size.h);
    },
    render() { mats.ring.color.lerp(ringTarget, .16); renderer.render(scene, camera);
      const c = mats.ring.color; return Math.abs(c.r - ringTarget.r) + Math.abs(c.g - ringTarget.g) + Math.abs(c.b - ringTarget.b) > .004; },
  };
}
