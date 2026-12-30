import { createTeeth } from './teeth.js';
import { $, $$, calm, clamp, curve, ease, listen, mix, now, root, seen, start } from './common.js';

// ---------- 3D story ----------
const story = $('.story'), stage = $('.stage'), canvas = $('#teeth'), chapters = $$('.ch'), N = chapters.length;
let scene = null; try { scene = createTeeth(canvas); } catch (e) { root.classList.add('nogl'); }
//            straight brackets wire rings tray open  yaw  pitch span(visible mm) 
const KEYS = [
  { straight: 0, brackets: 0, wire: 0, rings: 0, tray: 0, open: 0, yaw: -.5, pitch: .13, span: 124 },
  { straight: 0, brackets: 1, wire: 1, rings: 0, tray: 0, open: 0, yaw: .34, pitch: .06, span: 112 },
  { straight: 0, brackets: 1, wire: 1, rings: 1, tray: 0, open: 0, yaw: -.12, pitch: .02, span: 104 },
  { straight: 1, brackets: 1, wire: 1, rings: 1, tray: 0, open: 0, yaw: .22, pitch: .08, span: 110 },
  { straight: 1, brackets: 0, wire: 0, rings: 0, tray: .8, open: 1, yaw: -.46, pitch: .3, span: 134 }];
// which part of a change-over each value moves in, so things happen in an order that makes sense
const WHEN = [{ brackets: [0, .65], wire: [.45, 1] }, {}, {}, { rings: [0, .3], wire: [.1, .4], brackets: [.25, .6], open: [.4, .9], tray: [.6, 1] }];
const st = {}; let pos = 0, target = 0, tx = 0, ty = 0, px = 0, py = 0, dragYaw = 0, dragT = 0, running = false, W = 1, H = 1, tall = false, born = 0, visible = false;
const sync = () => { const r = story.getBoundingClientRect(), p = clamp((parseFloat(getComputedStyle(stage).top) - r.top) / (r.height - stage.offsetHeight)); target = p * (N - 1); if (calm.matches) target = Math.round(target); visible = r.bottom > 0 && r.top < innerHeight; };
function size() { W = stage.clientWidth; H = stage.clientHeight; tall = matchMedia('(max-width:760px),(max-aspect-ratio:1/1)').matches; scene?.resize(W, H); sync(); wake(); }
function state(p) {
  const i = Math.min(N - 2, Math.floor(p)), a = KEYS[i], b = KEYS[i + 1], raw = clamp((p - i - .16) / .68);
  for (const k in a) { const [s, e] = WHEN[i][k] || [0, 1]; st[k] = mix(a[k], b[k], ease(clamp((raw - s) / (e - s)))); }
  const f = 2 * Math.tan(13 * Math.PI / 180), asp = W / H, span = tall ? st.span * .64 : Math.max(st.span, 78 * asp * (st.span / 124));
  st.dist = span / (f * asp) + 20; if (tall) st.dist = Math.max(st.dist, 135 / f + 20);
  st.ox = tall ? 0 : .215; st.oy = tall ? .2 - .03 * st.open : .01 - .06 * st.open;
}
function frame(time) {
  running = false; if (!visible) return; born ||= time;
  const k = calm.matches ? 1 : .11; pos += (target - pos) * k; if (Math.abs(target - pos) < .0005) pos = target;
  px += (tx - px) * .07; py += (ty - py) * .07; dragYaw += (dragT - dragYaw) * .16;
  const intro = calm.matches ? 1 : 1 - Math.pow(1 - clamp((time - born) / 1400), 3);
  chapters.forEach((c, i) => { const d = pos - i, o = clamp(1 - (Math.abs(d) - .38) / .12); c.style.opacity = o; c.style.visibility = o > .02 ? 'visible' : 'hidden'; const y = clamp(d * -40, -14, 14) * (1 - o); c.style.transform = tall ? `translateY(${y}px)` : `translateY(calc(-50% + ${y}px))`; });
  stage.dataset.at = Math.round(pos);
  dots.forEach((b, i) => b.classList.toggle('done', i <= Math.round(pos)));
  let more = false;
  if (scene) { state(pos); st.yaw += px * .1 + dragYaw - (1 - intro) * .7; st.pitch += py * .05; scene.setState(st); more = scene.render(); }
  if (more || intro < 1 || pos !== target || Math.abs(tx - px) + Math.abs(ty - py) + Math.abs(dragT - dragYaw) > .002) wake();
}
function wake() { if (!running) { running = true; requestAnimationFrame(frame); } }
function goTo(i) { const h = story.offsetHeight - stage.offsetHeight; scrollTo({ top: story.offsetTop - parseFloat(getComputedStyle(stage).top) + h * i / (N - 1), behavior: calm.matches ? 'auto' : 'smooth' }); }
const dots = KEYS.map((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Step ${i + 1} of ${N}`); b.onclick = () => goTo(i); $('.steps').append(b); return b; });
if (matchMedia('(hover:hover)').matches && !calm.matches) stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); tx = (e.clientX - r.left) / W * 2 - 1; ty = (e.clientY - r.top) / H * 2 - 1; wake(); });
let grab = null;
canvas.addEventListener('pointerdown', (e) => { grab = { x: e.clientX, y: dragT }; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', (e) => { if (grab) { dragT = clamp(grab.y + (e.clientX - grab.x) * .006, -1.3, 1.3); wake(); } });
for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, () => { grab = null; });

listen({ ring: (hex) => { scene?.setRing(hex); wake();
  canvas.style.cursor = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><rect x='7' y='7' width='18' height='18' rx='7' fill='none' stroke='#1c211d' stroke-opacity='.35' stroke-width='7'/><rect x='7' y='7' width='18' height='18' rx='7' fill='none' stroke='${hex}' stroke-width='5'/></svg>`)}") 16 16, grab`; } });

// ---------- the training wire: bent when it arrives, straight once you have read past it ----------
const path = $('.path'), pathLine = $('.path path'), items = $$('.path li'), WAVE = [-34, 30, -22, 36, -30];
function drawPath() {
  const r = path.getBoundingClientRect(); if (r.bottom < -100 || r.top > innerHeight + 200) return;
  const k = calm.matches ? 0 : 1 - ease(clamp((innerHeight * .95 - r.top) / (innerHeight * .6))), narrow = innerWidth <= 760; const pts = [];
  items.forEach((li, i) => { const b = li.getBoundingClientRect(), d = WAVE[i] * k; const ringEl = $('.ring', li);
    if (narrow) { pts.push([20 + d * .3, b.top - r.top + 20]); ringEl.style.transform = `translate(${d * .3}px,0) rotate(${d}deg)`; } else { pts.push([b.left - r.left + 20, 60 + d]); ringEl.style.transform = `translate(0,${d}px) rotate(${d}deg)`; } });
  narrow ? pts.push([20, r.height]) : pts.push([r.width, 60 + WAVE[4] * k]);
  pathLine.setAttribute('d', curve(pts, narrow));
}
// ---------- before and after ----------
$$('.slider').forEach((box) => {
  const range = $('input', box), set = (v) => box.style.setProperty('--x', v + '%'); let touched = false;
  range.addEventListener('input', () => { touched = true; set(range.value); });
  // moves once by itself, so people see that it can be dragged
  seen(box, () => { if (calm.matches) return; const t0 = performance.now(); (function go(n) { if (touched) return; const t = clamp((n - t0) / 2200), v = 50 + Math.sin(t * Math.PI * 2) * 26 * (1 - t * .35); set(v); range.value = v; if (t < 1) requestAnimationFrame(go); else set(range.value = 50); })(t0); }, .6);
});

// ---------- treatments ----------
const rows = $$('.item'), view = $('.view'), pics = $$('.view > img'), NEED = ['checkup', 'braces', 'aligners', 'bite', 'cleaning', 'tooth']; let shown = 0;
const label = () => { $('#vname').textContent = $('button span', rows[shown]).textContent; };
rows.forEach((r, i) => { $('button', r).onclick = () => { shown = i; rows.forEach((x, j) => { x.classList.toggle('on', i === j); $('button', x).setAttribute('aria-expanded', i === j); pics[j].classList.toggle('on', i === j); }); view.dataset.v = i; label(); }; });
$('#vbook').addEventListener('click', () => { form.need.value = NEED[shown] === 'bite' ? 'unsure' : NEED[shown]; message(); });

// ---------- count up, only once and only when seen ----------
function count() { const el = $('#count'); if (calm.matches) return; const t0 = performance.now(); (function go(n) { const t = clamp((n - t0) / 1400); el.textContent = Math.round(1000 * (1 - Math.pow(1 - t, 3))) + '+'; if (t < 1) requestAnimationFrame(go); })(t0); }

// ---------- appointment message ----------
const form = $('#book');
function message() {
  const need = form.need.value, name = form.name.value.trim(), hiOn = now.lang === 'hi';
  const what = { braces: ['braces', 'ब्रेसेस'], aligners: ['clear aligners', 'क्लियर अलाइनर'], checkup: ['a check-up', 'दाँतों की जाँच'], cleaning: ['cleaning or whitening', 'सफ़ाई या व्हाइटनिंग'], tooth: ['tooth pain or a filling', 'दाँत के दर्द या फ़िलिंग'], unsure: ['my teeth, I am not sure what I need', 'अपने दाँतों'] }[need][hiOn ? 1 : 0];
  const text = hiOn ? `नमस्ते डॉ. स्मृति, ${name ? `मैं ${name}। ` : ''}मुझे ${what} के बारे में अपॉइंटमेंट चाहिए।` : `Hello Dr. Smriti, ${name ? `this is ${name}. ` : ''}I would like an appointment about ${what}.`;
  $('#msg').textContent = text; return text;
}
form.addEventListener('input', message);
form.addEventListener('submit', (e) => { e.preventDefault(); const a = document.createElement('a'); a.href = 'https://wa.me/916205025187?text=' + encodeURIComponent(message()); a.target = '_blank'; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove(); });
const asked = new URLSearchParams(location.search).get('need'); if (['braces', 'aligners', 'checkup', 'cleaning', 'tooth', 'unsure'].includes(asked)) form.need.value = asked;

// ---------- page ----------
seen($('.photo'), count);
let lastCh = 0;
listen({ lang: () => { label(); message(); }, scroll: () => { sync(); const c = Math.round(target); if (c !== lastCh) { lastCh = c; dragT = 0; } if (visible) wake(); drawPath(); const s = story.getBoundingClientRect(); if (s.top < innerHeight * .4 && s.bottom > innerHeight * .8) $('.dock').classList.remove('on'); } });
addEventListener('resize', size);
start(); size(); canvas.classList.add('on');
if (asked) document.fonts.ready.then(() => $('#visit').scrollIntoView({ behavior: 'instant' })); // arrived from a treatment page
