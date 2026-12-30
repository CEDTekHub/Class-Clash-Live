'use strict';
// Every sound is made here in the browser, so nothing needs to be downloaded or licensed.
// Browsers only allow sound after a click or a tap, so the first one switches it on.
const Sound = (() => {
  let stage = null, ac, out, wet, fxVol, musVol, music, roomy, noiseBuf, voices = null, talk = null, vol = { fx: .8, music: .7 }, live = null, ready;
  const hz = n => 440 * 2 ** ((n - 69) / 12), rnd = (a, b) => a + Math.random() * (b - a), curve = v => v ** 1.6; // hz: from a piano key number
  // out: effects. music: the soundtrack. Each has its own slider, and both pass one limiter so a big moment is loud but never distorts.
  function build(ctx) {
    ac = ctx; const n = ac.sampleRate, stop = ac.createDynamicsCompressor(), glue = ac.createDynamicsCompressor(), end = ac.createGain();
    glue.threshold.value = -15; glue.ratio.value = 3; glue.attack.value = .004; glue.release.value = .2; stop.threshold.value = -4; stop.knee.value = 2; stop.ratio.value = 20; stop.attack.value = .001; stop.release.value = .08; end.gain.value = .8; const warm = ac.createWaveShaper(), wc = new Float32Array(1025); for (let i = 0; i < 1025; i++) wc[i] = Math.tanh((i / 512 - 1) * 2.2) / Math.tanh(2.2); warm.curve = wc; // a little warmth, so deep hits can be heard on small speakers too
    glue.connect(warm).connect(stop).connect(end).connect(ac.destination);
    out = ac.createGain(); fxVol = ac.createGain(); fxVol.gain.value = curve(vol.fx) * 1.1; out.connect(fxVol).connect(glue);
    music = ac.createGain(); musVol = ac.createGain(); musVol.gain.value = curve(vol.music) * 1.05; music.connect(musVol).connect(glue);
    noiseBuf = ac.createBuffer(2, n * 2, n); for (let c = 0; c < 2; c++) { const d = noiseBuf.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    // A big hall made of fading noise gives everything a room to ring in. The two sides differ, which makes it wide.
    const hall = ac.createBuffer(2, n * 2.6, n); for (let c = 0; c < 2; c++) { const h = hall.getChannelData(c); let y = 0; for (let i = 0; i < h.length; i++) { const k = 1 - i / h.length, w = Math.random() * 2 - 1; y += (w - y) * (.25 + .7 * k); h[i] = y * k ** 3.4 * (i < n * .012 ? 0 : 1); } }
    const room = to => { const r = ac.createConvolver(), g = ac.createGain(); r.buffer = hall; g.connect(r).connect(to); return g; }; wet = room(fxVol); wet.gain.value = .32; roomy = room(musVol); roomy.gain.value = .22; music.connect(roomy);
    return ready = document.documentElement.classList.contains('isphone') ? null : crowd().catch(() => { /* claps and hits still work */ });
  }
  // The crowd: many separate voices, each with its own pitch, mouth shape and place in the seats, mixed once and then reused.
  async function crowd() {
    const make = async speak => { const rate = 24000, len = 6, o = new OfflineAudioContext(2, rate * len, rate);
      for (let i = 0; i < 44; i++) {
        const s = o.createOscillator(), g = o.createGain(), p = o.createStereoPanner(), high = i % 2, f = high ? rnd(230, 420) : rnd(115, 230); s.type = 'sawtooth'; p.pan.value = rnd(-1, 1); g.gain.value = 0;
        for (const [m, q, v] of [[high ? 850 : 700, 5, 1], [high ? 1400 : 1150, 7, .6], [2700, 6, .25]]) { const b = o.createBiquadFilter(), w = o.createGain(); b.type = 'bandpass'; b.frequency.value = m * rnd(.85, 1.15); b.Q.value = q; w.gain.value = v; s.connect(b).connect(w).connect(g); }
        for (let t = 0; t < len;) { const d = speak ? rnd(.09, .24) : rnd(.7, 1.8), pause = speak && Math.random() < .25 ? rnd(.3, 1.2) : rnd(0, .1); s.frequency.setValueAtTime(f * rnd(.9, 1.1), t); s.frequency.linearRampToValueAtTime(f * rnd(.88, 1.2), t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(rnd(.4, 1), t + d * .3); g.gain.linearRampToValueAtTime(0, t + d); t += d + pause; }
        g.connect(p).connect(o.destination); s.start();
      }
      const b = await o.startRendering(), keep = rate * 5, r = ac.createBuffer(2, keep, rate); let e = 0; // the last second fades into the first, so it repeats without a gap
      for (let c = 0; c < 2; c++) { const x = b.getChannelData(c), y = r.getChannelData(c); for (let i = 0; i < keep; i++) { const k = Math.min(1, i / rate); y[i] = x[i] * Math.sqrt(k) + (i < rate ? x[keep + i] * Math.sqrt(1 - k) : 0); e += y[i] ** 2; } } e = .2 / Math.sqrt(e / keep / 2);
      for (let c = 0; c < 2; c++) { const y = r.getChannelData(c); for (let i = 0; i < keep; i++) y[i] *= e; } return r; };
    [voices, talk] = await Promise.all([make(false), make(true)]);
  }
  const start = () => { if (ac) { if (ac.state === 'suspended') ac.resume(); return; } try { build(new (window.AudioContext || window.webkitAudioContext)()); } catch { return; } for (const f of waiting) f(); };
  const waiting = [], env = (g, t, v, a, s, d) => { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); if (s) g.gain.setValueAtTime(v, t + a + s); g.gain.exponentialRampToValueAtTime(.0001, t + a + s + d); };
  function send(g, pan, bus) { let e = g; if (pan) { e = ac.createStereoPanner(); e.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(e); } if (bus) e.connect(bus); else { e.connect(out); e.connect(wet); } }
  // a: rise, s: hold, d: fade. pan: -1 left to 1 right.
  function note(f, { at = 0, t = ac.currentTime + at, d = .3, v = .2, type = 'triangle', a = .005, s = 0, to = 0, cut = 0, open = 0, pan = 0, bus = stage } = {}) {
    const o = ac.createOscillator(), g = ac.createGain(), z = t + a + s + d; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, z); env(g, t, v, a, s, d);
    let e = o; if (cut) { const q = ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.setValueAtTime(cut, t); if (open) q.frequency.exponentialRampToValueAtTime(open, t + a + s); o.connect(q); e = q; }
    e.connect(g); send(g, pan, bus); o.start(t); o.stop(z + .05);
  }
  function hiss({ at = 0, t = ac.currentTime + at, d = .3, v = .2, a = .005, s = 0, from = 2000, to = from, q = 1, kind = 'bandpass', pan = 0, bus = stage } = {}) {
    const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), z = t + a + s + d; n.buffer = noiseBuf; n.loop = true; f.type = kind; f.Q.value = q; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, z); env(g, t, v, a, s, d);
    n.connect(f).connect(g); send(g, pan, bus); n.start(t, Math.random()); n.stop(z + .05);
  }
  // The crowd making one sound: rate raises or lowers every voice, cut makes it nearer or farther away.
  function people({ at = 0, t = ac.currentTime + at, a = .1, s = 0, d = 1, v = .4, rate = 1, to = rate, cut = 5000, buf = voices, bus = stage } = {}) {
    if (!buf) return; const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), z = t + a + s + d; n.buffer = buf; n.loop = true; n.playbackRate.setValueAtTime(rate, t); n.playbackRate.linearRampToValueAtTime(to, z); f.type = 'lowpass'; f.frequency.value = cut; env(g, t, v, a, s, d); n.connect(f).connect(g); send(g, 0, bus); n.start(t, Math.random() * 4); n.stop(z + .05);
  }
  // A hit you feel: a punch, a deep drop, a crack, and dust falling on both sides.
  const boom = (at = 0, v = .6, pan = 0) => { note(190, { at, d: .24, v, type: 'triangle', to: 52, pan }); note(380, { at, d: .07, v: v * .5, type: 'triangle', to: 120, pan }); note(74, { at, d: .5 + v * .9, v: v * .7, type: 'sine', to: 31 }); hiss({ at, d: .1, v: v * .5, from: 2600, to: 300, q: .6, pan }); if (v > .55) { hiss({ at: at + .02, d: .9, v: v * .3, from: 420, to: 70, kind: 'lowpass' }); } };
  const bell = (n, at, v = .14, pan = rnd(-.5, .5)) => { note(hz(n), { at, d: 1.1, v, type: 'sine', pan }); note(hz(n) * 2.76, { at, d: .35, v: v * .3, type: 'sine', pan }); };
  const brass = (ns, at, d, v = .09) => ns.forEach((n, i) => { const p = ns.length > 1 ? i / (ns.length - 1) * 1.2 - .6 : 0; note(hz(n), { at, d, v, type: 'sawtooth', a: .03, cut: 1100, open: 2600, pan: p }); note(hz(n) * 1.006, { at, d, v: v * .7, type: 'sawtooth', a: .03, cut: 1700, pan: -p }); });
  const clap = (at, len, v) => { for (let i = 0; i < len * 40; i++) hiss({ at: at + Math.random() * len, d: .04 + Math.random() * .04, v: v * (.4 + Math.random() * .6), from: 900 + Math.random() * 1500, q: 2, pan: rnd(-1, 1) }); };
  const whistle = (at, v = .035) => { const f = rnd(1900, 2500), pan = rnd(-.9, .9); note(f, { at, a: .06, d: .16, v, type: 'sine', to: f * 1.35, pan }); note(f * 1.3, { at: at + .2, a: .03, d: .4, v, type: 'sine', to: f * .8, pan }); };
  const cheer = (at, len = 2, v = .45) => { people({ at, a: .12, s: len * .45, d: len * .55, v, rate: 1.12, to: 1.3, cut: 6500 }); people({ at: at + .05, a: .3, s: len * .3, d: len * .7, v: v * .5, rate: 1.6, to: 1.45, cut: 7500 }); clap(at + .15, len, v * .22); for (let i = 0; i < len; i++) whistle(at + .3 + Math.random() * len * .7); };
  const gasp = (at = 0, v = .4) => { hiss({ at, a: .16, d: .2, v: v * .22, from: 900, to: 2600, q: .8 }); people({ at: at + .06, a: .09, d: .6, v, rate: .9, to: 1.12, cut: 2600 }); };
  const aww = (at = 0, v = .3) => people({ at, a: .15, s: .25, d: .8, v, rate: .95, to: .68, cut: 2000 });
  const whoosh = (at, d, v = .2, dir = 1) => { hiss({ at, a: d * .55, d: d * .45, v, from: 300, to: 3200, q: .9, pan: -.7 * dir }); hiss({ at: at + d * .25, a: d * .4, d: d * .35, v: v * .8, from: 500, to: 2400, q: .9, pan: .7 * dir }); };
  // Breaking glass: a crack, then many small pieces landing across the room.
  const glass = (at, n, v) => { hiss({ at, d: .12, v: v * 1.6, from: 5200, kind: 'highpass' }); hiss({ at, d: .4, v: v * .7, from: 7000, to: 2500, q: .7 }); for (let i = 0; i < n; i++) note(rnd(2100, 7600), { at: at + Math.random() ** 1.8 * .7, d: rnd(.04, .26), v: v * rnd(.12, .42), type: 'sine', pan: rnd(-1, 1) }); };
  const thunder = (at, v = .5) => { hiss({ at, d: .1, v: v * .9, from: 4200, q: .4 }); hiss({ at, d: .28, v: v * .8, from: 7000, to: 500, q: .4 }); for (let i = 0; i < 7; i++) hiss({ at: at + .08 + i * .15 + Math.random() * .12, a: .03, d: .6, v: v * .8 * (1 - i / 8), from: rnd(90, 190), kind: 'lowpass', pan: rnd(-.8, .8) }); note(58, { at, d: 1.3, v, type: 'sine', to: 28 }); };
  const FX = {
    click: () => { note(1500, { d: .05, v: .06, type: 'sine', to: 900 }); note(240, { d: .06, v: .1, type: 'sine', to: 120 }); },
    clash: () => { whoosh(0, .7, .24); boom(.42, 1); glass(.42, 30, .12); hiss({ at: .42, d: .9, v: .22, from: 6500, to: 700, q: .6 }); [57, 64, 69, 76].forEach((n, i) => bell(n, .46 + i * .05, .12)); },
    join: () => { const n = [72, 74, 76, 79, 81][Math.floor(Math.random() * 5)]; bell(n, 0, .13); bell(n + 7, .08, .1); },
    level: l => { hiss({ d: .7, v: .16, a: .5, from: 200, to: 4500 }); boom(.62, .7); brass([[57, 61, 64], [59, 63, 66], [62, 66, 69]][l - 1] ?? [57, 61, 64], .62, 1.1); [0, 1, 2].forEach(i => note(520, { at: 1.4 + i * .6, d: .12, v: .14, type: 'square', cut: 1800 })); },
    versus: () => { FX.roll(.8); boom(.85, .85); hiss({ at: .85, d: 1.4, v: .24, from: 7000, to: 500, q: .5 }); brass([45, 52, 57, 60, 64], .85, 1.6, .1); [2.6, 3.1, 3.6, 4.1, 4.6, 5.1].forEach((at, i) => { boom(at, .4); boom(at + .17, .25); if (i > 2) note(520 + i * 60, { at, d: .12, v: .12, type: 'square', cut: 1800 }); }); },
    go: () => { note(1040, { d: .45, v: .16, type: 'square', cut: 2600 }); boom(0, .45); },
    // The round opening: heartbeats that speed up, a rising roar, the hit, and three counts. Each scene has its own colour.
    opening: (scene, level, hit, counts, end) => {
      const L = Math.max(1, Math.min(3, level)), beats = []; for (let t = .15, g = .75; t < hit - .12; t += g, g = Math.max(.17, g * .8)) beats.push(t); beats.forEach((t, i) => { const v = .4 + .35 * i / beats.length; note(74, { at: t, d: .2, v, type: 'sine', to: 40 }); note(66, { at: t + .11, d: .16, v: v * .6, type: 'sine', to: 38 }); });
      note(hz(33), { d: hit, a: hit * .9, v: .16, type: 'sawtooth', cut: 380 + L * 120, to: hz(45) }); note(hz(40), { d: .1, a: hit - .1, v: .1, type: 'sawtooth', cut: 1500, to: hz(64) }); hiss({ a: hit - .08, d: .08, v: .3, from: 180, to: 7500, q: .8 });
      people({ a: hit * .92, d: hit * .08, v: .3, rate: .8, to: 1.25, cut: 2600 }); const h = hit; boom(h, 1); cheer(h + .1, 1.7, .34); note(52, { at: h, d: 1.9, v: .55, type: 'sine', to: 27 }); hiss({ at: h, d: 1.7, v: .3, from: 8000, to: 260, q: .4 }); brass([[45, 52, 57, 64], [45, 53, 57, 65], [44, 51, 56, 63]][L - 1], h, 1.5, .085); brass([33, 40], h, 1.7, .1);
      if (scene === 0) { for (let i = 0; i < 9; i++) hiss({ at: h + .1 + i * .13 + Math.random() * .1, d: .5, v: .3 * (1 - i / 10), from: 130 + Math.random() * 90, q: .7 }); thunder(h, .7); }
      if (scene === 1) { note(1800, { at: h, d: .9, v: .1, type: 'sawtooth', cut: 3500, to: 60 }); [0, .09, .18].forEach(t => hiss({ at: h + t, d: .5, v: .16, from: 3000, to: 200, q: 3 })); }
      if (scene === 2) for (let i = 0; i < 34; i++) hiss({ at: Math.random() * (end - .4), d: .03 + Math.random() * .05, v: .1 + Math.random() * .12, from: 900 + Math.random() * 2600, q: 3 });
      if (scene === 3) { note(220, { at: h - .5, d: .5, v: .2, type: 'sine', to: 30 }); note(33, { at: h, d: 2.6, v: .5, type: 'sine', to: 24 }); }
      if (scene === 4) for (let i = 0; i < 16; i++) bell(84 + Math.floor(Math.random() * 22), h + i * .045, .07);
      if (scene === 5) for (let i = 0; i < 12; i++) note(hz([57, 60, 64, 69][i % 4] + 12 * Math.floor(i / 4)), { at: h + i * .07, d: .12, v: .09, type: 'square', cut: 2600 });
      if (scene === 6) { hiss({ at: h, d: 1.2, v: .3, from: 5000, to: 400, q: 2 }); brass([57, 60, 64], h + .5, .4, .08); brass([58, 62, 65], h + 1, 1.2, .09); }
      counts.forEach((c, i) => { boom(c, .7 + i * .13); people({ at: c, a: .03, s: .1, d: .2, v: .4 + i * .08, rate: 1 + i * .07, to: .95, cut: 3600 }); note(hz(69 + i * 3), { at: c, d: .2, v: .15, type: 'square', cut: 2400 }); brass([45 + i, 52 + i, 57 + i], c, .28, .06); note(60, { at: c + .45, d: .16, v: .3, type: 'sine', to: 40 }); });
      hiss({ at: counts[2], a: end - counts[2] - .05, d: .05, v: .3, from: 250, to: 9000, q: .8 });
    },
    // The podium: a hit for each place, then a drum roll, a breath of silence, and the crown.
    podium: tl => {
      const at = n => tl.find(m => m.n === n)?.at, blow = (h, ch, v = .85) => { gasp(h - .75, .2); hiss({ at: h - .5, a: .46, d: .04, v: .22, from: 250, to: 6500, q: .8 }); boom(h, v); note(50, { at: h, d: 1.5, v: .5, type: 'sine', to: 27 }); hiss({ at: h, d: 1.3, v: .22, from: 7500, to: 300, q: .5 }); brass(ch, h, 1.2, .085); };
      [.1, .8, 1.4, 1.9, 2.3].forEach((t, i) => { note(74, { at: t, d: .2, v: .4 + i * .06, type: 'sine', to: 40 }); note(66, { at: t + .12, d: .16, v: .28, type: 'sine', to: 38 }); }); note(hz(33), { d: .3, a: 2.4, v: .15, type: 'sawtooth', cut: 420 });
      if (at('team')) { blow(at('team'), [48, 55, 60, 64]); cheer(at('team') + .15, 2.3, .45); } if (at('p3')) { blow(at('p3'), [45, 52, 57, 60]); cheer(at('p3') + .15, 2.1, .36); } if (at('p2')) { blow(at('p2'), [47, 54, 59, 62], .9); cheer(at('p2') + .15, 2.1, .42); }
      const T = at('tease'), C = at('crown'); note(180, { at: T, d: .5, v: .4, type: 'sine', to: 32 }); [0, .85, 1.6, 2.25, 2.8].forEach((x, i) => { boom(T + x, .5 + i * .07); note(66, { at: T + x + .14, d: .16, v: .3, type: 'sine', to: 38 }); });
      for (let t = 0; t < C - T - .28; t += .04) hiss({ at: T + t, d: .05, v: .03 + .17 * (t / (C - T)) ** 1.5, from: 380 + 260 * t / (C - T), q: 1.2 }); note(hz(45), { at: T, a: C - T - .35, d: .06, v: .13, type: 'sawtooth', cut: 1100, to: hz(57) }); note(hz(46), { at: T, a: C - T - .35, d: .06, v: .1, type: 'sawtooth', cut: 1100, to: hz(58) });
      blow(C, [48, 55, 60, 64, 67], 1); note(33, { at: C, d: 2.6, v: .5, type: 'sine', to: 24 }); hiss({ at: C, d: .08, v: .5, from: 5200 }); [[60, 64, 67], [60, 64, 67], [65, 69, 72], [67, 71, 74], [72, 76, 79]].forEach((c, i) => brass(c, C + [.45, .62, .8, 1.2, 1.65][i], [.14, .14, .36, .4, 2.3][i], .11)); boom(C + .4, .7); boom(C + 1.65, .85);
      [72, 76, 79, 84, 88, 91, 96].forEach((n, i) => { bell(n, C + .1 + i * .06, .12); bell(n, C + 1.7 + i * .05, .1); }); thunder(C, .5); cheer(C + .15, 5.2, .65); for (let i = 0; i < 5; i++) { boom(C + 2.7 + i * .5, .35); people({ at: C + 2.7 + i * .5, a: .03, s: .08, d: .16, v: .5, rate: 1.05, to: .95, cut: 3500 }); }
    },
    burst: () => { boom(0, .9); hiss({ d: 1.1, v: .28, from: 7500, to: 300, q: .5 }); [69, 76, 81, 88].forEach((n, i) => bell(n, .05 + i * .06, .12)); cheer(.15, 2.6, .4); },
    // The teacher's sound pads.
    applause: () => { cheer(0, 3.4, .55); clap(.1, 3.6, .2); }, gasp: () => gasp(0, .85), confetti: () => { whoosh(0, .5, .3); boom(.4, .5); [76, 81, 85, 88, 93].forEach((n, i) => bell(n, .45 + i * .08, .16)); cheer(.5, 1.6, .35); },
    drums: () => { for (let t = 0; t < 2.6; t += .042) { hiss({ at: t, d: .05, v: .1 + .3 * t / 2.6, from: 520, q: 1.1, pan: rnd(-.4, .4) }); note(150, { at: t, d: .05, v: .05 + .12 * t / 2.6, type: 'triangle', to: 90 }); } boom(2.65, 1); hiss({ at: 2.65, d: 1.4, v: .4, from: 8000, to: 1800, q: .4 }); },
    horn: () => [0, .2, .4].forEach((at, i) => { for (const f of [466, 470, 587, 233]) note(f, { at, d: i === 2 ? .95 : .15, v: .13, type: 'sawtooth', a: .008, cut: 2600, to: i === 2 ? f * .94 : f }); }),
    eyes: () => [72, 79, 84, 88].forEach((n, i) => { bell(n, i * .16, .34, 0); }),
    lock: (n = 1) => { note(190, { d: .1, v: .3, type: 'square', cut: 900 }); boom(0, .65); for (let i = 0; i < 9; i++) hiss({ at: .01 + Math.random() ** 1.5 * .28, d: rnd(.01, .05), v: rnd(.16, .5), from: rnd(2400, 7500), q: 3, pan: rnd(-.8, .8) }); note(3100, { at: .02, d: .35, v: .05, type: 'sine', to: 1500 }); bell(83, .07, .09); bell(88, .14, .07); if (n > 0) people({ at: .1, a: .08, d: .5, v: .28, rate: 1, to: 1.18, cut: 2200 }); },
    tick: s => { note(s % 2 ? 880 : 740, { d: .07, v: .11, type: 'square', cut: 2400, pan: s % 2 ? .4 : -.4 }); hiss({ d: .03, v: .2, from: 3200, q: 4, pan: s % 2 ? .4 : -.4 }); boom(0, .3 + (5 - s) * .05); },
    timeup: () => { [0, .2].forEach(at => brass([46, 52, 58], at, .15, .1)); brass([45, 51, 57, 63], .44, 1.1, .1); boom(.44, .9); hiss({ at: .44, d: 1.6, v: .18, from: 4200, to: 300, q: .5 }); gasp(.5, .5); },
    roll: (d = .5) => { for (let t = 0; t < d; t += .035) hiss({ at: t, d: .05, v: .05 + .13 * t / d, from: 420, q: 1.2 }); },
    reveal: () => { glass(0, 26, .24); boom(0, .8); whoosh(0, .3, .12); hiss({ at: .24, d: .06, v: .25, from: 1100 }); [72, 76, 79, 84].forEach((n, i) => bell(n, .05 + i * .055, .13)); cheer(.12, 1.4, .45); },
    top: () => { thunder(0, .55); glass(0, 60, .2); boom(0, 1); brass([48, 55, 60, 64, 67, 72], 0, 1.7, .085); [84, 88, 91, 96].forEach((n, i) => bell(n, .1 + i * .07, .12)); cheer(.12, 3, .55); },
    nobody: () => { hiss({ d: .06, v: .22, from: 1100 }); note(hz(53), { at: .05, d: .7, v: .1, cut: 700, type: 'sawtooth', to: hz(48) }); aww(.05, .5); },
    scores: () => { for (let i = 0; i < 12; i++) note(hz(60 + [0, 2, 4, 7, 9][i % 5] + 12 * Math.floor(i / 5)), { at: i * .065, d: .13, v: .1, pan: i / 6 - 1 }); boom(.85, .6); cheer(.85, 1.6, .22); },
    win: () => { FX.roll(1.1); [[60, 64, 67], [60, 64, 67], [60, 64, 67], [65, 69, 72], [67, 71, 74], [72, 76, 79]].forEach((c, i) => brass(c, 1.15 + [0, .16, .32, .48, .86, 1.24][i], [.13, .13, .13, .34, .34, 1.7][i], .11)); boom(1.15, .7); boom(2.39, .8); hiss({ at: 2.39, d: 2, v: .2, from: 7000, to: 700, q: .4 }); clap(1.4, 4.5, .15); cheer(1.3, 5, .5); },
    first: () => { boom(0, .3); [76, 81, 88].forEach((n, i) => bell(n, i * .07, .18)); },
    late: () => { bell(74, 0, .14); bell(72, .13, .12); },
    miss: () => { note(170, { d: .28, v: .2, type: 'sawtooth', cut: 900, to: 90 }); },
    power: () => { hiss({ d: .35, v: .1, a: .2, from: 500, to: 6000 }); [79, 83, 86, 91].forEach((n, i) => bell(n, .1 + i * .05, .1)); },
    // Moving between screens
    sweep: () => { whoosh(0, .75, .24); [76, 81, 88].forEach((n, i) => bell(n, .25 + i * .08, .06)); boom(.5, .3); },
    tear: () => { thunder(.1, .7); glass(.14, 24, .13); hiss({ at: .16, a: .1, d: .7, v: .25, from: 1200, to: 5200, q: 2 }); boom(.12, .85); },
    lava: () => { note(38, { a: .5, s: .4, d: .9, v: .5, type: 'sine', to: 30 }); hiss({ a: .5, s: .3, d: .9, v: .6, from: 160, to: 420, kind: 'lowpass' }); for (let i = 0; i < 26; i++) note(rnd(90, 240), { at: rnd(.1, 1.4), d: rnd(.05, .14), v: rnd(.06, .2), type: 'sine', to: rnd(280, 520), pan: rnd(-1, 1) }); for (let i = 0; i < 22; i++) hiss({ at: rnd(0, 1.5), d: .03, v: rnd(.05, .18), from: rnd(1200, 4200), q: 3, pan: rnd(-1, 1) }); boom(.05, .7); boom(.62, .8); },
    slash: () => { [0, .09, .18, .27].forEach((t, i) => { hiss({ at: t, a: .05, d: .2, v: .26, from: 6500, to: 900, q: 1.5, pan: i % 2 ? .8 : -.8 }); note(1400 - i * 180, { at: t, d: .16, v: .07, type: 'sawtooth', cut: 3000, to: 120, pan: i % 2 ? -.6 : .6 }); }); boom(.42, .85); thunder(.42, .3); },
    gates: () => { for (let i = 0; i < 12; i++) hiss({ at: i * .055, d: .04, v: .16, from: 700 + i * 30, q: 4, pan: i % 2 ? .7 : -.7 }); note(60, { a: .5, d: .2, v: .3, type: 'sawtooth', cut: 260 }); boom(.02, .5); boom(.66, .8); cheer(.7, 1.6, .3); },
    curtain: () => { hiss({ a: .3, d: .25, v: .22, from: 500, to: 1500, q: .5 }); boom(.42, .55); hiss({ at: .62, a: .5, s: .2, d: .6, v: .16, from: 700, to: 2300, q: .5 }); for (let i = 0; i < 18; i++) hiss({ at: .62 + i * .05, d: .02, v: .07, from: 3600, q: 5, pan: rnd(-1, 1) }); gasp(.6, .3); },
    // The film trailer on the opening page. tl holds the seconds of each beat.
    trailer: ({ lamps, fly, dark, hit, word, end }) => {
      note(36, { a: 1.2, s: fly, d: 1, v: .3, type: 'sine' }); people({ a: 1.5, s: dark - 2, d: .6, v: .16, buf: talk, cut: 1400 });
      lamps.forEach((t, i) => { const pan = i % 2 ? .7 : -.7; boom(t, .7 + i * .06, pan); hiss({ at: t, d: .05, v: .5, from: 1800, q: 2, pan }); note(118, { at: t + .02, a: .02, s: .5, d: 1.4, v: .05, type: 'sawtooth', cut: 900, pan }); });
      const roll = [0, .33, .5, .83, 1, 1.33, 1.5, 1.66, 1.83]; for (let t = fly, n = 0; t < dark - .1; t += 1.1, n++) roll.forEach((r, i) => r * .55 < 1.05 && t + r * .55 < dark && boom(t + r * .55, i % 3 ? .34 : .62, i % 2 ? .4 : -.4)); [[45, 52, 57], [48, 55, 60], [50, 57, 62]].forEach((c, i) => { const t = fly + i * (dark - fly) / 3; brass(c, t, .95, .1); brass([c[0] - 12], t, 1, .13); }); whoosh(fly - .3, 1, .26); people({ at: fly, a: 1.6, s: .4, d: .5, v: .4, rate: .95, to: 1.25, cut: 4500 });
      note(200, { at: dark, d: .6, v: .4, type: 'sine', to: 30 }); const g = hit - dark; note(hz(45), { at: dark + .15, a: g - .25, d: .06, v: .13, type: 'sawtooth', cut: 500, open: 4200, to: hz(69), pan: -.7 }); note(hz(46), { at: dark + .15, a: g - .25, d: .06, v: .12, type: 'sawtooth', cut: 500, open: 4200, to: hz(70), pan: .7 }); for (let t = .2; t < g - .2; t += Math.max(.05, .16 - t * .09)) { hiss({ at: dark + t, d: .04, v: .05 + .3 * t / g, from: 3000 + 3000 * t / g, q: 2, pan: rnd(-1, 1) }); } hiss({ at: dark, a: g - .12, d: .06, v: .32, from: 200, to: 8000, q: .8 });
      thunder(hit, .9); boom(hit, 1); glass(hit, 46, .16); note(41, { at: hit, d: 3, v: .6, type: 'sine', to: 24 }); brass([33, 45, 52, 57, 60, 64], hit, 1.1, .1); boom(word, 1); hiss({ at: word, d: 1.6, v: .3, from: 8000, to: 260, q: .4 }); brass([36, 48, 55, 60, 64, 67, 72], word, 2.6, .1); [72, 76, 79, 84, 88, 91].forEach((n, i) => bell(n, word + .1 + i * .06, .11)); cheer(word + .05, end - word + .6, .7);
    },
  };
  function cut() { if (!live) return; const s = live; live = null; s.gain.setTargetAtTime(0, ac.currentTime, .06); setTimeout(() => s.disconnect(), 700); }
  // Long pieces play through their own channel, so skipping ahead can hush them at once.
  function long(name, ...a) { cut(); if (!ac || !vol.fx || ac.state === 'suspended') return false; stage = ac.createGain(); stage.connect(out); stage.connect(wet); live = stage; FX[name]?.(...a); stage = null; return true; }
  // A big hit pushes the music down for a moment, so both stay clear.
  function duck(to = .35, back = .7) { if (!ac) return; const g = music.gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(to, t, .02); g.setTargetAtTime(1, t + .22, back / 3); }
  for (const e of ['pointerdown', 'pointerup', 'click', 'keydown']) addEventListener(e, start, { capture: true });
  return {
    play(name, ...a) { if (!ac || !vol.fx || !FX[name]) return; FX[name](...a); if (['top', 'reveal', 'timeup', 'burst', 'tear', 'clash'].includes(name)) duck(name === 'top' ? .15 : .4, name === 'top' ? 1.4 : .7); }, long, cut, duck, names: Object.keys(FX),
    set(fx, mus) { vol = { fx, music: mus }; if (!ac) return; fxVol.gain.setTargetAtTime(curve(fx) * 1.1, ac.currentTime, .03); musVol.gain.setTargetAtTime(curve(mus) * 1.05, ac.currentTime, .05); },
    // What the soundtrack is built with.
    kit: { note, hiss, people, boom, brass, bell, thunder, hz, rnd, get ac() { return ac; }, get music() { return music; }, get out() { return out; }, get talk() { return talk; }, get voices() { return voices; } },
    onStart(f) { ac ? f() : waiting.push(f); }, use: build, warm: () => ready,
    state: () => ({ ready: ac?.state ?? 'waiting', vol, crowd: !!voices }),
  };
})();
