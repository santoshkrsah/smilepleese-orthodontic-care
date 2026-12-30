// Shared by every page: language, ring colour, menu, wordmark, reveal on scroll
import { hi } from './hi.js';
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t);
export const calm = matchMedia('(prefers-reduced-motion: reduce)'), root = document.documentElement;
root.classList.add('js');
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

// ---------- language ----------
const nodes = $$('[data-t]'), en = Object.fromEntries(nodes.map((n) => [n.dataset.t, n.textContent]));
export const RINGS = [['red', 'लाल', '#d0142c'], ['yellow', 'पीले', '#e8a90c'], ['blue', 'नीले', '#0b6fc2'], ['green', 'हरे', '#3f8f3a'], ['purple', 'बैंगनी', '#5b3fa6'], ['pink', 'गुलाबी', '#ef4a86'], ['black', 'काले', '#23262a'], ['white', 'सफ़ेद', '#eceeec']];
export const now = { lang: store.get('lang') === 'hi' ? 'hi' : 'en', ring: clamp(Number(store.get('ring')) || 0, 0, RINGS.length - 1) };
const onLang = [], onRing = [], onMove = [];
export const listen = (o) => { o.lang && onLang.push(o.lang); o.ring && onRing.push(o.ring); o.scroll && onMove.push(o.scroll); };
function setLang(l) {
  now.lang = l; root.lang = l; const h = l === 'hi', d = h ? hi : en;
  nodes.forEach((n) => { n.textContent = d[n.dataset.t] ?? en[n.dataset.t]; });
  const b = $('.lang'); b.textContent = h ? 'English' : 'हिन्दी'; b.lang = h ? 'en' : 'hi';
  $$('.sw').forEach((s) => s.setAttribute('aria-label', RINGS[s.dataset.i][h ? 1 : 0])); nameRing(); links(h); onLang.forEach((f) => f()); store.set('lang', l);
}
// service cards: the WhatsApp message names the service in the language being read
const links = (h) => $$('[data-about]').forEach((a) => { const s = $('h3', a).textContent, low = /^X-/.test(s) ? s : s[0].toLowerCase() + s.slice(1); a.href = 'https://wa.me/916205025187?text=' + encodeURIComponent(h ? `नमस्ते डॉ. स्मृति, मुझे ${s} के लिए अपॉइंटमेंट चाहिए।` : `Hello Dr. Smriti, I would like an appointment about ${low}.`); });
const nameRing = () => { const e = $('#ringname'); if (e) e.textContent = RINGS[now.ring][now.lang === 'hi' ? 1 : 0] + (now.lang === 'hi' ? ' हो सकते हैं' : ''); };

// ---------- ring colour, picked once and kept on every page ----------
const braces = $('#braces');
const paint = () => { if (braces?.dataset.live) braces.src = `img/braces-${now.ring}.webp`; };
function setRing(i) {
  now.ring = i; root.style.setProperty('--ring', RINGS[i][2]); store.set('ring', i); nameRing(); paint();
  $$('.sw').forEach((s) => { const on = +s.dataset.i === i; s.setAttribute('aria-checked', on); s.tabIndex = on ? 0 : -1; });
  onRing.forEach((f) => f(RINGS[i][2]));
}
$$('.swatches').forEach((box) => RINGS.forEach((r, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'sw'; b.dataset.i = i; b.setAttribute('role', 'radio'); b.style.setProperty('--c', r[2]); b.onclick = () => setRing(i);
  b.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const j = (i + d + RINGS.length) % RINGS.length; setRing(j); $$('.sw', box)[j].focus(); } };
  box.append(b);
}));
export const seen = (el, fn, o = .35) => el && new IntersectionObserver((es, io) => es.forEach((e) => { if (e.isIntersecting) { io.disconnect(); fn(); } }), { threshold: o }).observe(el);
seen(braces, () => { braces.dataset.live = 1; paint(); }, .01);

// ---------- wordmark with braces on ----------
export const curve = (p, v) => p.reduce((s, q, i) => { if (!i) return `M${q}`; const a = p[i - 1]; return s + (v ? `C${a[0]},${(a[1] + q[1]) / 2} ${q[0]},${(a[1] + q[1]) / 2} ${q}` : `C${(a[0] + q[0]) / 2},${a[1]} ${(a[0] + q[0]) / 2},${q[1]} ${q}`); }, '');
const word = $('.word'), wordLine = $('.word path'), JIG = [[-9, .1], [8, -.12], [-5, .13], [11, -.05], [-8, .09], [7, -.13], [-10, .1], [6, .12], [9, -.1], [-7, .08], [10, -.08]]; const letters = [];
for (const ch of 'Smile Pleese') { const s = document.createElement('span'); if (ch === ' ') s.className = 'sp'; else { s.className = 'l'; s.textContent = ch; const r = document.createElement('i'); r.className = 'ring'; s.append(r); letters.push(s); } word.append(s); }
function drawWord() {
  const r = word.getBoundingClientRect(); if (r.top > innerHeight + 100 || r.bottom < 0) return;
  const room = document.body.scrollHeight - innerHeight - scrollY, k = calm.matches ? 0 : ease(clamp(room / (innerHeight * .5))), fs = parseFloat(getComputedStyle(word).fontSize), pts = [];
  letters.forEach((l, i) => { const [rot, y] = JIG[i]; l.style.transform = `translateY(${y * k * fs}px) rotate(${rot * k}deg)`; const cy = l.offsetTop + l.offsetHeight * .6, a = rot * k * Math.PI / 180, arm = l.offsetHeight * .1; pts.push([l.offsetLeft + l.offsetWidth / 2 - Math.sin(a) * arm, cy + y * k * fs]); });
  pts.unshift([-20, pts[0][1]]); pts.push([r.width + 20, pts.at(-1)[1]]); wordLine.setAttribute('d', curve(pts));
}

// ---------- menu, dock, reveal ----------
const nav = $('.nav'), burger = $('.burger'), dock = $('.dock');
const menu = (o) => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
burger.onclick = () => menu(!nav.classList.contains('open')); $$('nav a').forEach((a) => a.addEventListener('click', () => menu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape') menu(false); });
let ticking = false;
export function move() { ticking = false; nav.classList.toggle('solid', scrollY > 8); dock.classList.toggle('on', scrollY > innerHeight * .8); onMove.forEach((f) => f()); drawWord(); }
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
addEventListener('resize', move);
$('.lang').onclick = () => { setLang(now.lang === 'hi' ? 'en' : 'hi'); requestAnimationFrame(move); };
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); $$('.rise').forEach((e) => io.observe(e));
export function start() { setLang(now.lang); setRing(now.ring); move(); document.fonts?.ready.then(move); }
