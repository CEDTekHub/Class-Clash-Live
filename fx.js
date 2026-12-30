'use strict';
// Sparks, shockwaves, bolts and fireworks on one canvas over the page. It only runs while something is moving.
const Fx = (() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), c = document.createElement('canvas'), x = c.getContext('2d'); c.className = 'fx'; c.setAttribute('aria-hidden', 'true'); document.body.append(c);
  let bits = [], raf = 0, last = 0, W = 0, H = 0; const HOT = ['#ff3d71', '#ff9f1c', '#ffe14d', '#22e3a1', '#2fb8ff', '#8f84ff', '#d27aff'], any = a => a[Math.floor(Math.random() * a.length)];
  const size = () => { const r = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; c.width = W * r; c.height = H * r; x.setTransform(r, 0, 0, r, 0, 0); }; addEventListener('resize', size); size();
  function run(t) {
    const dt = Math.min(.04, (t - last) / 1000 || .016); last = t; x.clearRect(0, 0, W, H); x.globalCompositeOperation = 'lighter';
    bits = bits.filter(b => (b.age += dt) < b.life);
    for (const b of bits) {
      if (b.age < 0) continue; const k = 1 - b.age / b.life; x.globalAlpha = Math.min(1, k * 1.6) * (b.o ?? 1);
      if (b.ring) { x.strokeStyle = b.col; x.lineWidth = b.w * k + .5; x.beginPath(); x.arc(b.x, b.y, b.ring * (1 - k ** 3), 0, 7); x.stroke(); continue; }
      if (b.shard) { b.vx *= 1 - 1.2 * dt; b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt; x.save(); x.translate(b.x, b.y); x.rotate(b.a); x.scale(1, Math.cos(b.a * 1.7)); x.fillStyle = b.col; x.beginPath(); b.shard.forEach(p => x.lineTo(p[0], p[1])); x.fill(); x.restore(); continue; }
      if (b.pts) { x.strokeStyle = b.col; x.lineJoin = 'round'; for (const w of [b.w * 3, b.w]) { x.lineWidth = w * k; x.globalAlpha = k * (w === b.w ? 1 : .25); x.beginPath(); b.pts.forEach(p => x.lineTo(p[0], p[1])); x.stroke(); } continue; }
      b.vx *= 1 - b.drag * dt; b.vy = b.vy * (1 - b.drag * dt) + b.g * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      x.strokeStyle = b.col; x.lineCap = 'round'; x.lineWidth = b.s * k + .4; x.beginPath(); x.moveTo(b.x, b.y); x.lineTo(b.x - b.vx * .035, b.y - b.vy * .035); x.stroke();
    }
    x.globalAlpha = 1; if (bits.length) raf = requestAnimationFrame(run); else { raf = 0; x.clearRect(0, 0, W, H); }
  }
  const add = (...b) => { if (calm.matches || document.hidden) return; bits.push(...b); if (bits.length > 900) bits.splice(0, bits.length - 900); if (!raf) { last = performance.now(); raf = requestAnimationFrame(run); } };
  const spot = e => { const r = (typeof e === 'string' ? document.querySelector(e) : e)?.getBoundingClientRect(); return r ? [r.left + r.width / 2, r.top + r.height / 2, r] : [W / 2, H / 2, null]; };
  const api = {
    burst(at, { n = 40, col = HOT, v = 620, g = 700, s = 4, wait = 0 } = {}) { const [X, Y] = Array.isArray(at) ? at : spot(at); add(...Array.from({ length: n }, () => { const a = Math.random() * 6.283, p = v * (.25 + Math.random() * .75); return { x: X, y: Y, vx: Math.cos(a) * p, vy: Math.sin(a) * p - v * .15, g, drag: 1.6, s: s * (.5 + Math.random()), col: any(col), age: -wait, life: .6 + Math.random() * .8 }; })); },
    wave(at, { col = '#fff', to = 260, w = 10, wait = 0 } = {}) { const [X, Y] = Array.isArray(at) ? at : spot(at); add({ ring: to, x: X, y: Y, col, w, age: -wait, life: .75 }); },
    edge(at, col) { const r = spot(at)[2]; if (r) add(...Array.from({ length: 34 }, (_, i) => { const p = i / 34 * 2 * (r.width + r.height), [X, Y] = p < r.width ? [p, 0] : p < r.width + r.height ? [r.width, p - r.width] : p < 2 * r.width + r.height ? [2 * r.width + r.height - p, r.height] : [0, 2 * (r.width + r.height) - p]; return { x: r.left + X, y: r.top + Y, vx: (X - r.width / 2) * .5 + (Math.random() - .5) * 90, vy: (Y - r.height / 2) * 1.6 + (Math.random() - .5) * 90, g: 0, drag: 2.5, s: 3, col: any(col), age: 0, life: .5 + Math.random() * .4 }; })); },
    // The panel's old face breaks into pieces of light.
    shatter(at, col, n = 26) { const r = spot(at)[2]; if (r) add(...Array.from({ length: n }, () => { const X = Math.random() * r.width, Y = Math.random() * r.height, z = 7 + Math.random() * 17, a = Math.random() * 6; return { shard: [0, 2.2, 4.1].map(k => [Math.cos(a + k) * z, Math.sin(a + k) * z]), x: r.left + X, y: r.top + Y, vx: (X / r.width - .5) * 900 + (Math.random() - .5) * 240, vy: -120 - Math.random() * 420, a: 0, va: (Math.random() - .5) * 13, col: any(col), o: .85, age: 0, life: .8 + Math.random() * .7 }; })); },
    bolt(at, { wait = 0 } = {}) { const [X, Y] = Array.isArray(at) ? at : spot(at); for (let k = 0; k < 3; k++) { let px = X + (Math.random() - .5) * 260; const pts = []; for (let i = 0; i <= 12; i++) { pts.push([i === 12 ? X : px + (X - px) * i / 12, Y * i / 12]); px += (Math.random() - .5) * 110; } add({ pts, col: ['#fff', '#9fd4ff', '#ffe9a8'][k], w: [4, 2, 2][k], age: -wait - k * .05, life: .4 }); } },
    line(pts) { for (const [col, w, life] of [['#fff', 9, .55], ['#9fd4ff', 18, .5], ['#8f84ff', 30, .42]]) add({ pts: pts.map(p => [...p]), col, w, age: 0, life }); for (const p of pts) api.burst(p, { n: 9, v: 520, col: ['#fff', '#9fd4ff', '#ffe9a8'] }); },
    fireworks(secs = 5) { for (let t = 0; t < secs; t += .42) { const p = [W * (.12 + Math.random() * .76), H * (.1 + Math.random() * .4)], col = [any(HOT), any(HOT), '#fff']; api.burst(p, { n: 46, v: 520, g: 260, col, wait: t }); api.wave(p, { to: 120, w: 5, col: col[0], wait: t }); } },
    shake(big) { if (calm.matches) return; document.querySelector('#app').animate(Array.from({ length: 9 }, (_, i) => ({ transform: i % 8 ? `translate(${(Math.random() - .5) * (big ? 18 : 8)}px,${(Math.random() - .5) * (big ? 14 : 6)}px)` : 'none' })), { duration: big ? 420 : 240 }); },
    // One soft glow, never a strobe, so it's safe for people sensitive to flashing.
    glow(col = '#9fd4ff') { if (calm.matches) return; const d = document.createElement('div'); d.className = 'glowup'; d.style.setProperty('--c', col); document.body.append(d); setTimeout(() => d.remove(), 900); },
    float(at, text) { const [X, Y] = spot(at), d = document.createElement('div'); d.className = 'floatup'; d.textContent = text; d.style.left = X + 'px'; d.style.top = Y + 'px'; document.body.append(d); setTimeout(() => d.remove(), 1500); },
    busy: () => bits.length,
  };
  return api;
})();
// Numbers that count up to where they belong.
function countUp(root = document) { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; root.querySelectorAll('[data-up]').forEach(e => { const to = +e.dataset.up, from = +e.dataset.from || 0, t0 = performance.now(), wait = +e.dataset.wait || 0, f = t => { if (!e.isConnected) return; const k = Math.max(0, Math.min(1, (t - t0 - wait) / (+e.dataset.dur || 900))); e.textContent = Math.round(from + (to - from) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(f); }; if (to > 0) f(t0); }); }
