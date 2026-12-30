'use strict';
// The soundtrack. While a question is open the music builds in layers: a pulse, then drums, then racing strings, and a heartbeat for the last ten seconds.
// When time runs out it doesn't stop. It hangs on a tense held note that climbs with every reveal, and only lets go when the last answer is up.
// Each world has its own version, and a teacher's own music can take its place. It is played here note by note, so there's nothing to license.
const Score = (() => {
  const K = Sound.kit, calmRoot = 45;
  // d: drum patterns over 16 steps (k kick, s snare, t low drum, h hat). Numbers in ch are piano keys, four chords in turn.
  const T = {
    lobby: { bpm: 104, ch: [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 66]] },
    stadium: { bpm: 112, ch: [[45, 52, 57, 60], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]], k: [0, 3, 8, 11], s: [4, 12], t: [6, 7, 14, 15], arp: 'triangle', bass: 'sawtooth', cut: 420, str: 'sawtooth' },
    city: { bpm: 120, ch: [[42, 49, 54, 57], [42, 49, 54, 57], [38, 45, 50, 54], [40, 47, 52, 56]], k: [0, 4, 8, 12], s: [4, 12], t: [10, 13], arp: 'square', bass: 'square', cut: 520, str: 'square' },
    volcano: { bpm: 126, ch: [[40, 47, 52, 55], [41, 48, 53, 57], [40, 47, 52, 55], [38, 45, 50, 53]], k: [0, 3, 6, 8, 11, 14], s: [12], t: [2, 5, 7, 10, 13, 15], arp: 'sawtooth', bass: 'sawtooth', cut: 340, str: 'sawtooth' },
    duel: { bpm: 138, ch: [[45, 52, 57, 60], [46, 53, 58, 62], [43, 50, 55, 58], [44, 52, 56, 59]], k: [0, 3, 6, 8, 10, 14], s: [4, 12], t: [2, 7, 11, 15], arp: 'square', bass: 'sawtooth', cut: 620, str: 'sawtooth' },
  };
  let asked = null, noise = null, want = null, name = null, phase = 'play', p = 0, left = 99, step = 0, next = 0, timer = 0, bus = null, climb = 0, riseUntil = 0, own = null, amb = null, ambName = null, quietAmb = 1;
  const at = () => K.ac.currentTime, on = (a, s) => a.includes(s);
  function kick(t, v) { K.note(150, { t, d: .2, v, type: 'triangle', to: 46, bus }); K.note(58, { t, d: .3, v: v * .45, type: 'sine', to: 36, bus }); }
  function drum(t, v, f, pan) { K.note(f, { t, d: .28, v, type: 'sine', to: f * .55, pan, bus }); K.hiss({ t, d: .07, v: v * .5, from: f * 5, q: .8, pan, bus }); }
  function heart(t, v) { K.note(96, { t, d: .2, v, type: 'triangle', to: 44, bus }); K.note(84, { t: t + .15, d: .18, v: v * .65, type: 'triangle', to: 40, bus }); }
  function lobby(t, s, d) {
    const L = T.lobby, bar = Math.floor(step / 16), c = L.ch[bar % 4], full = bar >= 4;
    if (!s) c.forEach((n, i) => K.note(K.hz(n), { t, d: d * 15, v: .06, type: 'sawtooth', a: .25, cut: 700, open: 1300, pan: i * .4 - .6, bus }));
    if (on([0, 6, 10], s)) K.note(K.hz(c[0] - 24 + (s === 10 ? 7 : 0)), { t, d: .26, v: .3, cut: 600, bus });
    if (on([0, 3, 6, 8, 11, 14], s)) K.note(K.hz(c[(s * 5 + bar) % 4] + 12), { t, d: .22, v: .11, pan: s % 4 ? .45 : -.45, bus });
    if (s % 8 === 0 || (full && s === 10)) kick(t, .42); if (s % 8 === 4) { K.hiss({ t, d: .12, v: .17, from: 1900, bus }); if (full) K.hiss({ t: t + .012, d: .1, v: .1, from: 1300, pan: .5, bus }); }
    if (s % 2 === 0) K.hiss({ t, d: .03, v: .06, from: 8000, kind: 'highpass', pan: s % 4 ? .4 : -.4, bus }); if (full && bar % 2 && s % 2 === 0) K.note(K.hz(c[(s / 2) % 4] + 24), { t, d: .12, v: .035, type: 'square', cut: 2600, pan: Math.sin(step), bus });
  }
  // How far the question has come decides which layers play.
  function think(t, s, d) {
    const L = T[name], bar = Math.floor(step / 16), c = L.ch[bar % 4], last = left <= 10, v = .7 + p * .5, drums = p > .16 || last, more = p > .4 || last, race = p > .62 || last;
    if (!s) { K.note(K.hz(c[0] - 12), { t, a: .2, d: d * 15, v: .11, type: 'triangle', bus }); if (p > .04) [c[1], c[2] + (bar % 2 ? 1 : 0)].forEach((n, i) => K.note(K.hz(n), { t, a: d * 5, d: d * 11, v: .055 + p * .03, type: 'sawtooth', cut: 750 + p * 900, pan: i ? .6 : -.6, bus })); }
    if (s % 2 === 0) K.note(K.hz(c[0] - 12 + (name === 'city' && s % 8 === 6 ? 12 : 0)), { t, d: d * 1.1, v: (s % 4 ? .17 : .25) * v, type: L.bass, cut: L.cut * 1.7 + p * 1000, bus });
    if (!drums) { if (s % 8 === 0) kick(t, .28); if (s % 4 === 2) K.hiss({ t, d: .02, v: .06, from: 3600, q: 6, pan: s % 8 === 2 ? .5 : -.5, bus }); }
    if (drums) { if (on(L.k, s)) kick(t, .36 * v); if (on(L.s, s)) { K.hiss({ t, d: .13, v: .16 * v, from: 1900, bus }); K.note(190, { t, d: .08, v: .1 * v, type: 'triangle', to: 120, bus }); } if (s % 2 === 0 || race) K.hiss({ t, d: .03, v: s % 4 ? .045 : .07, from: 8200, kind: 'highpass', pan: s % 4 ? .5 : -.5, bus }); }
    if (more) { if (on(L.t, s)) drum(t, .26 * v, [98, 82, 72, 110][s % 4], s % 2 ? .6 : -.6); if (name === 'volcano' && s % 8 === 0) drum(t, .4, 62, 0); if (s % 4 !== 3) K.note(K.hz(c[(step * 3) % 4] + 12), { t, d: .13, v: .085 * v, type: L.arp, cut: 1300 + p * 1500, pan: Math.sin(step * .7) * .7, bus }); }
    if (race) { const n = c[[0, 2, 1, 2, 3, 2, 1, 2][s % 8]] + 12; K.note(K.hz(n), { t, d: d * .7, v: .1 * v, type: L.str, cut: 2400, pan: -.5, bus }); K.note(K.hz(n) * 1.006, { t, d: d * .7, v: .085 * v, type: 'sawtooth', cut: 1900, pan: .5, bus }); if (!s) [c[0], c[1]].forEach((x, i) => K.note(K.hz(x), { t, a: .03, d: d * 7, v: .05, type: 'sawtooth', cut: 900, open: 2200, pan: i - .5, bus })); }
    if (last) { if (s % 8 === 0) heart(t, .5); [81, 82].forEach((n, i) => s % 2 === 0 && K.note(K.hz(n + (left < 5 ? 1 : 0)), { t, d: d * 1.6, v: .026 + (10 - left) * .003, type: 'sawtooth', cut: 3600, pan: i ? .8 : -.8, bus })); }
  }
  // The held note: strings that tremble, a slow heart, and a clock far away. Each reveal lifts it by a step.
  function hold(t, s, d) {
    const r = (own ? calmRoot : T[name].ch[0][0]) + climb, up = t < riseUntil ? 1 : 0, w = own ? .45 : .72;
    if (!s) { K.note(K.hz(r - 12), { t, a: .15, s: d * 14, d: .5, v: .13 * w, type: 'triangle', bus }); [[r, -.7], [r + 7, .7], [r + 12, .3], [r + 13, -.3]].forEach(([n, pan], i) => K.note(K.hz(n), { t, a: .3, s: d * 12, d: d * 4, v: (.075 - i * .01) * w, type: 'sawtooth', cut: 900 + climb * 110, pan, bus })); }
    K.note(K.hz(r + (s % 2 ? 24 : 25)), { t, d: d * 1.4, v: (.024 + climb * .002 + up * .02) * w, type: 'sawtooth', cut: 2400, pan: s % 2 ? .6 : -.6, bus });
    if (s % 8 === 0) heart(t, .36 + climb * .03 + up * .1); if (s % 4 === 0) K.hiss({ t, d: .025, v: .06, from: 3400, q: 6, pan: s % 8 ? .5 : -.5, bus });
  }
  function fill(until) {
    while (next < until) {
      const wait = phase === 'hold', L = T[name], sp = 60 / (wait ? 66 : L.bpm * (name === 'lobby' ? 1 : 1 + p * .14)) / 4, s = step % 16;
      if (name === 'lobby') lobby(next, s, sp); else if (wait) hold(next, s, sp); else if (!own) think(next, s, sp); else if (left <= 10 && s % 8 === 0) heart(next, .4);
      next += sp; step++;
    }
  }
  const beat = () => { if (!K.ac || !name || K.ac.state !== 'running') return; if (next < at()) next = at() + .04; fill(at() + .28); };
  const fresh = (rise = .12) => { const old = bus; if (old) { old.gain.cancelScheduledValues(at()); old.gain.setTargetAtTime(0, at(), .09); setTimeout(() => old.disconnect(), 900); } bus = K.ac.createGain(); bus.gain.setValueAtTime(0, at()); bus.gain.setTargetAtTime(1, at(), rise); bus.connect(K.music); step = 0; next = at() + .06; };
  /* the teacher's own music */
  function track(url) {
    if (own?.url === url) return; own?.el.pause(); own?.src?.disconnect(); own = null; if (!url) return; const el = new Audio(url); el.loop = true; el.preload = 'auto'; own = { url, el }; el.addEventListener('error', () => { if (own?.el === el) { own = null; if (name && name !== 'lobby' && K.ac) fresh(); } }); wire();
  }
  function wire() { if (!own || own.src || !K.ac) return; own.src = K.ac.createMediaElementSource(own.el); own.f = K.ac.createBiquadFilter(); own.f.type = 'lowpass'; own.f.frequency.value = 20000; own.g = K.ac.createGain(); own.g.gain.value = 0; own.src.connect(own.f).connect(own.g).connect(K.music); }
  function mix(v, cut, k = .3) { if (!own?.g) return; own.g.gain.cancelScheduledValues(at()); own.g.gain.setTargetAtTime(v, at(), k); own.f.frequency.cancelScheduledValues(at()); own.f.frequency.setTargetAtTime(cut, at(), k); }
  function ownPlay() { if (!own || !name || name === 'lobby') { if (own && !own.el.paused) { mix(0, 20000, .15); const o = own; clearTimeout(o.off); o.off = setTimeout(() => o.el.pause(), 700); } return; } wire(); clearTimeout(own.off); if (own.el.paused) { own.el.play().catch(() => { /* waits for a click */ }); } phase === 'hold' ? mix(.5, 420, .25) : mix(1.1, 20000); }
  /* what the game asks for */
  // id: which question this is, so the teacher's own music starts again only on a new one.
  function play(n, ph = 'play', id = 0) {
    if (n === name && ph === phase) return; if (ph === 'play' && id !== asked) { asked = id; if (own) own.el.currentTime = 0; } const same = n === name; name = n; phase = ph; if (!same || ph === 'play') { p = 0; left = 99; } climb = 0; clearInterval(timer);
    if (K.ac) { if (n) { fresh(ph === 'hold' ? .3 : .1); beat(); } else if (bus) { const old = bus; bus = null; old.gain.cancelScheduledValues(at()); old.gain.setTargetAtTime(0, at(), .16); setTimeout(() => old.disconnect(), 1500); } ownPlay(); } if (n) timer = setInterval(beat, 60);
  }
  // The rise before an answer turns over: everything pulls upwards, then a breath of silence.
  function rise(s) {
    if (!K.ac || phase !== 'hold' || !bus || !Sound.state().vol.music) return false; const r = (own ? calmRoot : T[name]?.ch[0][0] ?? calmRoot) + climb, a = s - .2; riseUntil = at() + s; if (own) { own.f.frequency.cancelScheduledValues(at()); own.f.frequency.setTargetAtTime(3500, at(), s / 2); }
    [[r + 12, -.7], [r + 13, .7], [r + 19, 0]].forEach(([n, pan]) => K.note(K.hz(n), { a, d: .06, v: .075, type: 'sawtooth', cut: 700, open: 4600, to: K.hz(n + 7), pan, bus })); K.hiss({ a, d: .05, v: .14, from: 300, to: 7500, bus }); for (let t = 0; t < a; t += .045) K.hiss({ at: t, d: .05, v: .04 + .17 * (t / a) ** 1.5, from: 380 + 200 * t / a, q: 1.2, pan: Math.sin(t * 40) * .5, bus });
    const g = bus.gain, z = at() + s; g.cancelScheduledValues(at()); g.setTargetAtTime(1.15, at(), .1); g.setTargetAtTime(.05, z - .14, .03); g.setTargetAtTime(1, z + .7, .35); return true;
  }
  function lift() { climb = Math.min(8, climb + 1); if (own) mix(.5, 420 + climb * 60, .5); }
  // The last answer is up: the held note finally resolves.
  function resolve() {
    if (!K.ac || !name || name === 'lobby') return play(null); play(null); const b = K.ac.createGain(); b.connect(K.music); const was = bus; bus = b;
    [36, 48, 55, 60, 64, 67, 72].forEach((n, i) => K.note(K.hz(n), { at: .12, a: .06, s: .9, d: 2.2, v: .07, type: i < 2 ? 'triangle' : 'sawtooth', cut: 900, open: 2400, pan: i / 3 - 1, bus: b })); K.note(62, { at: .12, d: 1.6, v: .5, type: 'sine', to: 30, bus: b }); bus = was; setTimeout(() => b.disconnect(), 5000);
  }
  /* the sound of each world */
  function ambient(n) {
    if (n === ambName) return; ambName = n; if (!K.ac) return; if (amb) { const o = amb; amb = null; o.g.gain.setTargetAtTime(0, at(), .5); setTimeout(() => { o.nodes.forEach(x => { try { x.stop?.(); } catch { /* already over */ } x.disconnect(); }); clearInterval(o.tick); }, 2500); } if (!n) return;
    const g = K.ac.createGain(), nodes = [g]; g.gain.value = 0; g.gain.setTargetAtTime(quietAmb, at(), .8); g.connect(K.out); const loop = (buf, v, type, f, q = .5, rate = 1, sway = 0) => { if (!buf) return; const s = K.ac.createBufferSource(), b = K.ac.createBiquadFilter(), w = K.ac.createGain(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate; b.type = type; b.frequency.value = f; b.Q.value = q; w.gain.value = v; s.connect(b).connect(w).connect(g); s.start(at(), Math.random()); nodes.push(s, b, w); if (sway) { const l = K.ac.createOscillator(), k = K.ac.createGain(); l.frequency.value = sway; k.gain.value = v * .45; l.connect(k).connect(w.gain); l.start(); nodes.push(l, k); } };
    if (!noise) { const n2 = K.ac.sampleRate, b = noise = K.ac.createBuffer(2, n2 * 3, n2); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } }
    const every = (ms, chance, f) => setInterval(() => { if (Math.random() < chance && K.ac.state === 'running' && !document.hidden) f(); }, ms); let tick = 0;
    if (n === 'stadium') { loop(K.talk, .1, 'lowpass', 1500, .5, 1, .07); loop(K.voices, .02, 'lowpass', 900, .5, .9, .05); }
    if (n === 'city') { loop(noise, .028, 'highpass', 3800, .4, 1, .09); loop(noise, .05, 'bandpass', 700, .5, .7, .05); loop(K.talk, .04, 'lowpass', 900); tick = every(1000, .07, () => { for (let i = 0; i < 5; i++) K.hiss({ at: i * .3, a: .15, d: .9, v: .13 * (1 - i / 6), from: 110, kind: 'lowpass', pan: K.rnd(-.8, .8), bus: g }); }); }
    if (n === 'volcano') { loop(noise, .3, 'lowpass', 95, 1, .6, .11); loop(noise, .05, 'bandpass', 260, .7, .5, .17); loop(K.talk, .035, 'lowpass', 900); tick = every(160, .4, () => (Math.random() < .5 ? K.hiss({ d: .03, v: K.rnd(.03, .1), from: K.rnd(1100, 3800), q: 3, pan: K.rnd(-1, 1), bus: g }) : K.note(K.rnd(80, 170), { d: K.rnd(.06, .14), v: .09, type: 'sine', to: K.rnd(220, 380), pan: K.rnd(-1, 1), bus: g }))); }
    if (n === 'hall') { loop(K.talk, .06, 'lowpass', 1300, .5, .95, .06); loop(noise, .012, 'bandpass', 2400, .6, 1, .08); }
    amb = { g, nodes, tick };
  }

  Sound.onStart(() => { const n = name, ph = phase, a = ambName; name = null; ambName = null; play(n, ph); Sound.warm()?.then(() => { if (!ambName) ambient(a); }); });
  return {
    play, rise, lift, resolve, track, fill, NAMES: Object.keys(T),
    ambient(n) { if (K.ac && !K.talk && n) { ambName = null; Sound.warm()?.then(() => { if (want === n) ambient(n); }); want = n; return; } want = n; ambient(n); },
    // Steps back while a question's own sound is playing.
    hush(q) { quietAmb = q ? 0 : 1; if (amb) amb.g.gain.setTargetAtTime(quietAmb, at(), .3); },
    clock(done, secs) { p = Math.max(0, Math.min(1, done)); left = secs; if (own?.g && phase === 'play' && name && name !== 'lobby') own.g.gain.setTargetAtTime(.95 + p * .45, at(), .4); },
    state: () => ({ name, phase, p, left, climb, own: own?.url ?? null, playing: !!own && !own.el.paused, amb: ambName }),
  };
})();
