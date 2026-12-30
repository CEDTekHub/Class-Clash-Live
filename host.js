'use strict';
// The big screen. The teacher's controls are in desk.js.
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const ls = { get(k, d) { try { return JSON.parse(localStorage.getItem('ccl-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('ccl-' + k, JSON.stringify(v)); } catch { /* fine without it */ } } };
const cfg = { set: 0, teams: 2, rounds: 6, pace: 'normal', names: ['Red Team', 'Blue Team', 'Gold Team', 'Green Team'], mute: false, quiet: false, fx: 80, vol: 70, track: '', final: true, langs: ['zh-TW', 'tl', 'es'], ...ls.get('cfg', {}) };
const LV = [['Level 1', '×1', '3 strikes, full time'], ['Level 2', '×2', '3 strikes, less time'], ['Level 3', '×3', '2 strikes, half the time']];
const LANGS = { 'zh-TW': '繁體中文', 'zh-CN': '简体中文', tl: 'Filipino', es: 'Español', ja: '日本語', ko: '한국어', vi: 'Tiếng Việt', id: 'Bahasa Indonesia', th: 'ไทย', fr: 'Français', de: 'Deutsch', pt: 'Português' };
cfg.from = null; let S = null, page = 'welcome', shell = '', deadline = 0, sets = [], ed = 0, prev = {}, lastTick = 0, tvOn = false;

/* helpers */
let tt; function toast(m) { const e = $('#toast'); e.textContent = m; e.style.display = 'block'; clearTimeout(tt); tt = setTimeout(() => e.style.display = 'none', 4000); }
async function post(url, b = {}) { const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }); const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'The game isn’t answering.'); return j; }
const host = (a, b) => post('/api/host/' + a, b).catch(e => toast(e.message));
const face = (a, s, c) => { const e = avatar(a); if (s) e.style.setProperty('--s', s); if (c) e.classList.add(c); return e.outerHTML; };
const col = t => S?.teams?.length ? `var(--t${t})` : '#8f84ff';
const put = (sel, html) => { const e = $(sel); if (e && e._h !== html) { e._h = html; e.innerHTML = html; fitAll(e); } }; // only touches what changed, so nothing flickers
const ring = `<div class="ring" id="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="a" cx="50" cy="50" r="44"/><circle class="b" cx="50" cy="50" r="44" pathLength="100"/></svg><b></b></div>`;
const hdr = b => `<header class="row sp top">${BRAND()}<div class="row">${b}</div></header>`;
const icon = (on, d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}${on ? '' : '<path d="M4 4l16 16" stroke="#ff8a9b"/>'}</svg>`;
const sndIcon = () => icon(!cfg.mute, '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>');
const muteBtn = () => `<button class="ico" data-a="mixer" aria-label="Sound and music" title="Sound and music" aria-haspopup="dialog">${sndIcon()}</button>`;
const setSound = () => { Sound.set(cfg.mute ? 0 : cfg.fx / 100, cfg.mute || cfg.quiet ? 0 : cfg.vol / 100); tell(); };
// Lets the command center and the remote show how loud the big screen is, and what it's showing.
let tellT; const tell = () => { clearTimeout(tellT); tellT = setTimeout(() => post('/api/sound', { mute: cfg.mute, fx: cfg.fx, vol: cfg.vol, tv: tvOn, page, on: Sound.state().ready === 'running' }).catch(() => { /* the connection message covers it */ }), 120); };
// The sound panel: one slider for effects, one for music, and a button that silences everything. The M key does the same.
function mixer(b) {
  const m = $('#mix'); if (m.classList.contains('on')) return m.classList.remove('on'); const row = (k, n, d) => `<label><span class="row sp"><span class="row">${d}<b>${n}</b></span><output>${cfg[k]}</output></span><input type="range" data-v="${k}" min="0" max="100" step="5" value="${cfg[k]}" style="--v:${cfg[k]}%"></label>`; if (cfg.quiet) { cfg.vol = 0; cfg.quiet = false; }
  m.innerHTML = `${row('fx', 'Effects and crowd', icon(true, '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>'))}${row('vol', 'Music', icon(true, '<path d="M9 17.500V6l10-2v11.500"/><circle cx="6.500" cy="17.500" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/>'))}<button data-a="mute" aria-pressed="${cfg.mute}">${cfg.mute ? 'Turn the sound back on' : 'Mute everything'}</button><small class="muted">Press M to mute at any time.</small>`;
  const r = b.getBoundingClientRect(); m.style.top = r.bottom + 10 + 'px'; m.style.right = Math.max(10, innerWidth - r.right) + 'px'; m.classList.add('on'); m.querySelector('input').focus({ preventScroll: true });
}
function mute() { cfg.mute = !cfg.mute; ls.set('cfg', cfg); setSound(); document.querySelectorAll('#app [data-a=mixer]').forEach(b => { b.innerHTML = sndIcon(); }); const b = $('#mix [data-a=mute]'); if (b) { b.textContent = cfg.mute ? 'Turn the sound back on' : 'Mute everything'; b.setAttribute('aria-pressed', cfg.mute); } if (!$('#mix').classList.contains('on')) toast(cfg.mute ? 'Sound off. Press M to turn it back on.' : 'Sound on.'); }
setSound();

// Buttons at the top of the big screen. On a narrow screen only the picture stays, so they always fit on one line.
const tool = (a, name, d, on) => `<button class="tl" data-a="${a}" aria-label="${name}" title="${name}" ${on === undefined ? '' : `aria-pressed="${on}"`}><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg><span>${name}</span></button>`;
const deskBtn = () => tool('keywin', 'Command center', '<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M12 6.500v4M10 8.500h4"/><path d="M10.500 15.500h3"/>');
const tvBtn = () => tool('tv', 'TV mode', '<rect x="2.500" y="4.500" width="19" height="12.500" rx="2"/><path d="M8 21h8"/>', tvOn);
const gameTools = () => deskBtn() + tvBtn() + muteBtn() + tool('quit', 'End game', '<path d="M6 6l12 12M18 6L6 18"/>');

/* pages before a game */
const vWelcome = () => `<div class="fit hello">${LOCKUP}<p class="lead">Scan in. Answer in any language. First one in takes the points.</p><div class="row"><button class="go" data-a="setup">Play live</button>${S && S.phase !== 'none' ? '<button data-a="game">Back to the game</button>' : ''}<button data-a="trailer">Play the opening</button><button data-a="editor">Edit questions</button></div>${SIGN}${LAW}</div>`;
function vSetup() {
  const H = ['58%', '79%', '100%'], C = ['--t3', '--t1', '--t0'], opt = (l, v) => l.map(([k, n]) => `<option value="${k}" ${String(k) === String(v) ? 'selected' : ''}>${esc(n)}</option>`).join('');
  if (!S?.leagues?.some(l => l.id === cfg.league)) cfg.league = null; if (S && !S.music?.some(m => m.f === cfg.track)) cfg.track = ''; const re = S?.misses?.find(m => m.id === cfg.from); if (!re) cfg.from = null;
  const have = S?.sets?.[cfg.set]?.count ?? 99, left = Math.min(cfg.rounds, have - (cfg.final && have > 1 ? 1 : 0)), short = !re && left < cfg.rounds; // the showdown keeps one question back
  return `<div class="fit">${hdr('<button data-a="welcome">Welcome page</button>' + (S?.reports ? '<button data-a="report">Class reports</button>' : '') + (S?.leagues?.length ? '<button data-a="league">Class league</button>' : '') + deskBtn() + tvBtn() + muteBtn())}<div class="home"><div class="stack left"><button class="dropbox" data-a="upload"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 42V12M20 24 32 12l12 12M10 40v8a6 6 0 0 0 6 6h32a6 6 0 0 0 6-6v-8"/></svg><span><b>Drop your questions here</b><small>or click to choose. Word, PDF, Excel, PowerPoint, text, or a zip with pictures and sounds.</small></span></button><section class="glass stack grow"><h2>Every level hits harder</h2><div class="steps">${LV.map((l, i) => `<div style="--h:${H[i]};--c:var(${C[i]})"><span class="big">${l[1]}</span><span><b>${l[0]}</b><small>${l[2]}</small></span></div>`).join('')}</div></section></div>
  <section class="glass stack setup"><h2>Set up a live game</h2><div class="names"><label>Question set<select data-c="set">${S?.misses?.length ? `<optgroup label="Question sets">` : ''}${opt((S?.sets ?? []).map(s => [s.i, `${s.name} (${s.count} questions)`]), re ? -1 : cfg.set)}${S?.misses?.length ? `</optgroup><optgroup label="Rematch the misses">${opt(S.misses.map(m => ['r:' + m.id, `${new Date(m.at).toLocaleDateString([], { day: 'numeric', month: 'short' })}: ${m.set} (${m.n} missed)`]), re ? 'r:' + re.id : -1)}</optgroup>` : ''}</select></label><label>Class league<select data-c="league">${opt([['', 'Just this game'], ...(S?.leagues ?? []).map(l => [l.id, `${l.name}, season ${l.season}`]), ['new', 'New class league…']], cfg.league ?? '')}</select></label></div><div class="names"><label>Music during questions<select data-c="track">${opt([['', 'Made by the game'], ...(S?.music ?? []).map(m => [m.f, m.name]), ['new', 'Upload your own…']], cfg.track)}</select></label><div class="row two">${cfg.track ? '<button data-a="unmusic">Remove music</button>' : ''}<a class="btn" href="template.xlsx" download="Class Clash questions.xlsx">Question sheet</a><button data-a="editor">Edit questions</button></div></div>
  <div class="names"><label>Players<select data-c="teams">${opt([[0, 'Every player for themself'], [2, '2 teams'], [3, '3 teams'], [4, '4 teams']], cfg.teams)}</select></label><label>Rounds${short ? ` (${left} with this set)` : ''}<select data-c="rounds" ${re ? 'disabled' : ''}>${re ? opt([[0, `${re.n}, one for each missed question`]], 0) : opt([[3, 3], [6, 6], [9, 9]], cfg.rounds)}</select></label></div>
  <div class="names"><label>Time to answer<select data-c="pace">${opt([['calm', 'Calm: 90 sec'], ['normal', 'Normal: 60 sec'], ['fast', 'Fast: 40 sec']], cfg.pace)}</select></label><label>Final Showdown<select data-c="final" ${re ? 'disabled' : ''}>${re ? opt([[0, 'Off in a rematch']], 0) : opt([[1, 'On: top two face off'], [0, 'Off']], +cfg.final)}</select></label></div>
  ${cfg.teams ? `<div class="names">${cfg.names.slice(0, cfg.teams).map((n, i) => `<div class="teamin"><span class="dot" style="--c:var(--t${i})"></span><input data-n="${i}" maxlength="24" value="${esc(n)}" aria-label="Team ${i + 1} name"></div>`).join('')}</div>` : ''}
  <div class="facts"><div><b>First in wins</b><span class="muted">Many players can send the same answer. Only the first gets its points.</span></div><div><b>Power-ups</b><span class="muted">One Hint, one Double and one Shield each. Be first 3 times in a round to earn one back.</span></div></div>
  <div class="row start">${!re && S?.sets?.[cfg.set]?.nozh ? `<button data-a="zhset">Add 中文 to ${S.sets[cfg.set].nozh} ${S.sets[cfg.set].nozh === 1 ? 'question' : 'questions'}</button>` : ''}<button class="go" data-a="create">Open the game for players</button></div></section></div></div>`;
}

/* the game */
const QR = m => { const n = m.length; return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR code to join"><path d="${m.map((r, y) => [...r].map((c, x) => c === '1' ? `M${x} ${y}h1v1h-1z` : '').join('')).join('')}" fill="#0b0d18"/></svg>`; };
let landed = new Set();
// A new player drops in from above, hits the floor and cheers.
function land(id) {
  const e = $(`.person[data-id="${id}"]`); if (!e) return; const c = getComputedStyle(e).getPropertyValue('--c').trim(); setTimeout(() => feel($(`.person[data-id="${id}"] .av`), 'joy', 2200), 380); if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  e.style.zIndex = 3; e.animate([{ transform: 'translateY(-70vh) scale(1.5,1.8)', opacity: 0 }, { opacity: 1, offset: .25 }, { transform: 'none', offset: .52, easing: 'ease-out' }, { transform: 'scale(1.16,.74)', offset: .62 }, { transform: 'translateY(-1.1rem) scale(.96,1.07)', offset: .78 }, { transform: 'none' }], { duration: 720, easing: 'cubic-bezier(.6,0,1,.7)' });
  setTimeout(() => { const t = `.person[data-id="${id}"]`; if (!$(t)) return; Fx.wave(t, { to: 190, w: 9 }); Fx.burst(t, { n: 34, v: 460, col: [c || '#8f84ff', '#fff', '#ffc861'] }); }, 380);
}
const badge = p => `<button class="person ${p.online ? '' : 'off'}" data-a="person" data-id="${p.id}" title="Remove ${esc(p.name)}">${face(p.avatar)}${esc(p.name)}</button>`;
function lobby() {
  if (shell !== 'lobby') { shell = 'lobby'; app.innerHTML = `<div class="fit">${hdr(gameTools())}<div class="lobby"><section class="join" id="jn"></section><div id="grp"></div></div><section class="glass dockbar"><div class="say grow" id="cnt"></div><button class="go" data-a="start">Start the game</button></section></div>`; landed = new Set(S.players.map(p => p.id)); }
  put('#jn', `<h2>Scan to join</h2><div class="qrbox"><div class="qr">${QR(S.qr)}</div></div><div class="disc"><span>Game code</span><b class="code">${S.code}</b></div><p class="orgo">Or go to <b class="addr">${esc(S.urls[S.net])}</b><small>Any phone or iPad with internet can join.</small></p>${S.urls.length > 1 ? '<button data-a="net">Phones can’t connect? Try another address</button>' : ''}`);
  const n = S.players.length; put('#cnt', n ? `${n} ${n === 1 ? 'player is' : 'players are'} in the arena` : 'The arena is open. Who’s first in?');
  // Teams stand on either side of the stage. Without teams, players fill both sides in turn.
  const grp = (i, l, t, none) => `<div class="grp" style="--c:${t ? `var(--t${i})` : ['#6aa5ff', '#d27aff'][i]}">${t ? `<h3><span>${esc(t)}</span><span>${l.length}</span></h3>` : ''}<div class="people">${l.map(badge).join('')}</div>${l.length || !none ? '' : `<p class="waiting">${none}</p>`}</div>`;
  const g = S.teams.length ? S.teams.map((t, i) => grp(i, S.players.filter(p => p.team === i), t)) : [0, 1].map(i => grp(i, S.players.filter((_, k) => k % 2 === i), '', ['Scan the code', 'Make your avatar'][i]));
  put('#grp', [g.filter((_, i) => i % 2 === 0), g.filter((_, i) => i % 2)].map((x, i) => `<div class="wing w${i}">${x.join('')}</div>`).join('')); fitPeople();
  for (const p of S.players) if (!landed.has(p.id)) { landed.add(p.id); land(p.id); }
}
// Player badges are as big as the room allows, whether 4 have joined or 40.
function fitPeople() {
  const g = $('#grp'); if (!g) return; const roomy = innerWidth >= 900 && innerHeight >= 600, full = () => g.scrollHeight > g.clientHeight + 1 || [...g.querySelectorAll('.grp')].some(e => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1) || [...g.querySelectorAll('.person')].some(e => e.scrollWidth > e.clientWidth + 1);
  g.classList.remove('tight');
  for (let z = roomy ? 5.6 : 2.8; ; z -= .2) { g.style.setProperty('--ps', z.toFixed(1) + 'rem'); if (roomy && !full()) return; if (!roomy || z < 1.9) break; }
  g.classList.add('tight'); // very long names may break inside a word

}
addEventListener('resize', fitPeople); document.fonts?.addEventListener('loadingdone', fitPeople);
const side = (d, i) => `<div class="side s${i}" style="--c:${duelCol(i)}">${face(d.avatar)}<b class="nm">${esc(d.name)}</b><span class="big">${d.base}</span></div>`;
const duelCol = i => S.duel[0].team !== S.duel[1].team ? col(S.duel[i].team) : ['#ff7a5c', '#5aa2ff'][i]; // team mates still need two colours
const SKIP = '<button class="skipit" data-a="go">Skip</button>';
function versus() {
  shell = 'ready' + S.r; app.innerHTML = `<div class="open duelopen"><div class="say1"><span class="kick">After ${S.total} ${S.total === 1 ? 'round' : 'rounds'}, only two are left</span><h1 class="taunt">${Opening.words('Two players. One crown.')}</h1></div><div class="fit vs"><h1 class="fshow">Final Showdown</h1><div class="versus">${side(S.duel[0], 0)}<div class="emblem">${LOGO}</div>${side(S.duel[1], 1)}</div><p class="frule">Every answer is worth ×${S.mult}. ${S.secs} seconds. A wrong answer freezes you for 2 seconds.<br>Everyone else: cheer on your phone!</p></div><div class="cnt" aria-hidden="true"></div>${SKIP}</div>`;
  openRound(6, 3, n => { if (n !== 'hit') return; setTimeout(() => { if (shell !== 'ready' + S.r || S.phase !== 'ready') return; Fx.bolt('.versus .emblem'); Fx.wave('.versus .emblem', { to: innerWidth * .45, w: 18, col: '#ffc861' }); Fx.burst('.versus .emblem', { n: 120 }); Fx.shake(true); }, 250); });
}
// Starts the pictures and the sound together. A screen opened halfway joins at the right moment, without the sound.
function openRound(scene, level, step) {
  const secs = S.opening / 1000, left = Math.min(secs, (S.ms ?? S.opening) / 1000), duel = scene === 6, k = secs / (duel ? 8.5 : 7), hit = (duel ? 1.9 : 2.7) * k, counts = (duel ? [5.8, 6.7, 7.6] : [4.3, 5.2, 6.1]).map(c => c * k);
  if (secs - left < .4) Sound.long('opening', scene, level, hit, counts, secs); Opening.start($('.open'), { secs, left, round: S.r, level, duel, step });
}
// A dare before each round. Only a leader is ever named, never someone who is behind.
function dare() {
  const last = S.r + 1 === S.total, t = S.teams.length ? teamTotals().sort((a, b) => b.s - a.s) : [], p = S.players, pick = l => l[(S.r * 7 + S.code % 5) % l.length];
  if (S.rematch && !S.r) return 'These beat you once. Not again.'; if (last && S.total > 1) return pick(['Last round. Leave nothing behind.', 'This is it. Who wants it more?']);
  if (S.r && S.r % 2 && t.length > 1 && t[0].s > t[1].s) return `${t[0].t} is out in front. Who dares to stop them?`;
  if (S.r && S.r % 2 && !t.length && p[0]?.score > (p[1]?.score ?? 0)) return `${p[0].name} is on top. Who's coming for the crown?`;
  return pick([['Think you’re fast? Prove it.', 'Somebody here is about to be first.', 'Hesitate, and it’s gone.'], ['Double points. Double the nerve.', 'Playing it safe won’t win this.', 'The easy part is over.'], ['Triple points. No mercy.', 'Two strikes and you’re out. Still brave?', 'Legends answer now.']][S.level - 1]);
}
// The beam between the two finalists leans towards whoever is ahead.
let was2 = null;
function duelPanel() {
  const T = S.duel.map(d => d.base + d.pts), sum = T[0] + T[1]; $('#beam').style.setProperty('--b', (sum ? Math.max(8, Math.min(92, T[0] / sum * 100)) : 50) + '%');
  S.duel.forEach((d, i) => { put('#dt' + i, String(T[i])); put('#dc' + i, d.fans ? `${d.fans} cheering` : ''); $('#ds' + i).classList.toggle('lead', T[i] > T[1 - i]);
    if (was2?.r !== S.r) return; const a = `#ds${i} .av`; if (T[i] > was2.T[i]) { Fx.wave(a, { col: '#ffc861', to: 200, w: 10 }); Fx.burst(a, { n: 60, col: [i ? '#5aa2ff' : '#ff7a5c', '#fff', '#ffc861'] }); Fx.float('#dt' + i, '+' + (T[i] - was2.T[i])); } else if (d.cheers > was2.C[i]) Fx.burst(a, { n: Math.min(24, 5 * (d.cheers - was2.C[i])), v: 300, g: 300 }); });
  was2 = { r: S.r, T, C: S.duel.map(d => d.cheers) };
}
function ready() {
  if (S.duel) return versus(); shell = 'ready' + S.r; const l = LV[S.level - 1], k = ['#22e3a1', '#8f84ff', '#ff3d71'][S.level - 1];
  app.innerHTML = `<div class="open lv${S.level}"><div class="say1"><span class="kick">${S.rematch ? 'Rematch, round' : 'Round'} ${S.r + 1} of ${S.total}</span><h1 class="taunt">${Opening.words(esc(dare()))}</h1></div><div class="lvl"><span class="kick">Round ${S.r + 1} of ${S.total}</span><h1>${l[0]}</h1><div class="mul">${l[1]}<small>points</small></div><div class="chips"><span>${S.strikes} strikes</span><span>${S.secs} seconds</span></div></div><div class="cnt" aria-hidden="true"></div>${SKIP}</div>`;
  openRound(S.r % 6, S.level, (n, late) => { if (late) return; const c = [innerWidth / 2, innerHeight / 2]; if (n === 'hit') { Fx.burst(c, { n: 60 + S.level * 40, v: 1100, col: ['#fff', k, '#ffe14d'] }); Fx.shake(true); } else if (n[0] === 'c') Fx.shake(n === 'c1'); });
}
// Cracks of light run out from the middle of a panel when somebody locks it in. Each panel always cracks the same way.
const CRACK = i => { let s = i * 97 + 13; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; r(); const L = []; for (let k = 0; k < 11; k++) { const a = k / 11 * 6.283 + r() * .4; let x = 200, y = 50, d = `M${x} ${y}`; for (let j = 1; j < 6; j++) { x = 200 + Math.cos(a) * j * 46 + (r() - .5) * 34; y = 50 + Math.sin(a) * j * 15 + (r() - .5) * 13; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; if (j === 2 || j === 3) d += `l${((r() - .3) * 60 * Math.sign(x - 200)).toFixed(0)} ${((r() - .5) * 34).toFixed(0)}M${x.toFixed(0)} ${y.toFixed(0)}`; } L.push(d); } return `<svg class="crack" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path d="${L.join('')}" pathLength="1"/></svg>`; };
let turned = {};
// An upright screen gets one answer on each line, so its letters stay big. A very wide one gets more columns.
const boardCols = (n, pic) => { const r = innerWidth / innerHeight; return n === 1 || (pic && n < 5) || (!pic && r < .85) ? 1 : !pic && r > 2.2 && n > 5 ? (n === 8 ? 4 : 3) : 2; };
const boardGrid = (n, c) => `grid-template-columns:repeat(${c},minmax(0,1fr));grid-template-rows:repeat(${Math.ceil(n / c)},minmax(min-content,1fr))`;
addEventListener('resize', () => { const b = $('.stage .board'); if (!b || !S?.q) return; const n = S.q.a.length, c = boardCols(n, S.q.m?.k === 'picture'); b.style.cssText = boardGrid(n, c); b.classList.toggle('odd', !!(n % c)); });
function board() {
  const id = 'board' + S.r;
  if (shell !== id) {
    shell = id; prev = {}; turned = {}; const n = S.q.a.length, m = S.q.m, pic = m?.k === 'picture', cols = boardCols(n, pic); const fresh = S.phase === 'ask' && Opening.leave(); if (S.phase === 'ask') { Sound.cut(); Sound.play(fresh ? 'burst' : 'go'); }
    app.innerHTML = `<div class="fit stage ${fresh ? 'enter' : ''}"><header class="row sp top">${BRAND()}<div class="row"><span class="pill joinat"><span>Join: ${esc(S.urls[S.net])}</span><b>Code ${S.code}</b></span>${gameTools()}</div></header>${S.duel ? `<section class="duel glass">${S.duel.map((d, i) => `<div class="dside d${i}" id="ds${i}" style="--c:${duelCol(i)}">${face(d.avatar)}<span><b class="nm">${esc(d.name)}</b><small id="dc${i}"></small></span><span class="big" id="dt${i}"></span></div>`).join('')}<div class="beam" id="beam" style="--x:${duelCol(0)};--y:${duelCol(1)}"><i></i></div></section>` : ''}
    <section class="qpanel"><div><div class="lab"><span class="pill">${S.duel ? 'Final Showdown' : `Round ${S.r + 1} of ${S.total}`}</span><span class="pill hot">${S.duel ? 'Points' : `Level ${S.level}, points`} ×${S.mult}</span><span id="found"></span></div><h1 dir="auto" class="${S.q.text.length > 70 ? 'long' : ''}">${esc(S.q.text)}</h1></div>${m?.k === 'sound' ? PLAYER : ''}${ring}</section>
    <div class="play ${pic ? 'haspic' : ''}">${pic ? `<button class="pic" data-a="zoom" aria-label="Show the picture full screen"><img class="bg" src="${mediaSrc(m.f)}" alt=""><img src="${mediaSrc(m.f)}" alt="Picture for this question"></button>` : ''}<div class="board ${n % cols ? 'odd' : ''}" style="${boardGrid(n, cols)}">${S.q.a.map((_, i) => `<div class="slot" id="t${i}"></div>`).join('')}</div></div><section class="glass dockbar" id="dock"></section></div>`;
    if (m?.k === 'sound') loadClip(m.f, S.phase === 'ask');
  }
  const asking = S.phase === 'ask', f = S.q.a.filter(a => a.locked).length;
  $('#ring').hidden = !asking; put('#found', asking ? `${f} of ${S.q.a.length} answers found` : S.duel ? 'The showdown is over' : 'Time to reveal'); if (S.duel) duelPanel(); if (clip) { if (!asking || S.paused) clip.pause(); }
  const moved = [];
  S.q.a.forEach((a, i) => {
    const was = prev[i], now = a.shown ? 'shown' : a.locked ? 'lock' : '';
    if (was !== undefined && was !== now) moved.push([i, a, now]); prev[i] = now;
    if (was !== undefined && was !== now) turned[i] = now; const flip = turned[i] === now ? 'new' : '';
    put('#t' + i, a.shown ? `<div class="tile ${a.by ? 'up' : 'none'} ${flip} ${i ? '' : 'best'}">${fitbox(esc(a.text) + (a.by && norm(a.by.said) !== norm(a.text) ? `<em dir="auto">“${esc(a.by.said)}”</em>` : ''), .56)}${a.by ? `<span class="got">${face(a.by.avatar, '', 'joy')}<span><b>${esc(a.by.name)}</b>${a.by.others ? `<small>ahead of ${a.by.others}</small>` : ''}</span></span><span class="pts">+${a.by.pts}</span>` : `<span class="got"><small>Nobody found it</small></span><span class="pts">${a.p}</span>`}</div>${flip ? `<div class="tile front ${a.by ? 'lock' : ''}" aria-hidden="true">${a.by ? CRACK(i) : ''}<span class="n">${i + 1}</span></div>` : ''}`
      : a.locked ? `<button class="tile lock ${flip}" data-a="show" data-i="${i}" ${asking ? 'disabled' : ''}>${CRACK(i)}<span class="state"><span class="n">${i + 1}</span>Locked in!</span></button>`
      : `<button class="tile" data-a="show" data-i="${i}" ${asking ? 'disabled' : ''} aria-label="Answer ${i + 1}"><span class="n">${i + 1}</span></button>`);
  });
  celebrate(moved);
  if (S.duel) return duelDock(asking);
  if (asking) put('#dock', `<div class="crowd">${S.players.map(p => { const s = S.sent[p.id]; return `<span class="face ${s.out || !p.online ? 'out' : ''}" title="${esc(p.name)}">${face(p.avatar, S.players.length > 30 ? 'max(30px,2rem)' : S.players.length > 24 ? 'max(34px,2.5rem)' : 'max(44px,3.6rem)')}${s.n ? `<em>${s.n}</em>` : ''}</span>`; }).join('')}</div><div class="row"><button data-a="pause">${S.paused ? 'Resume' : 'Pause'}</button><button data-a="more">+15 seconds</button><button class="go" data-a="stop">Reveal answers</button></div>`);
  else { const left = S.q.a.filter(a => !a.shown).length, m = S.feed.filter(s => s.k < 0).length;
    put('#dock', `<div class="say grow">${left ? `${left} ${left === 1 ? 'answer' : 'answers'} to reveal. Who got there first?` : 'All answers are up!'}</div><div class="row">${m ? `<button data-a="misses">Check other answers (${m})</button>` : ''}${left ? '<button data-a="showall">Show all</button><button class="go" data-a="show">Reveal next</button>' : '<button class="go" data-a="scores">See the scores</button>'}</div>`); if ($('#dlg').open) misses(); }
  setClock();
}
function duelDock(asking) {
  const T = S.duel.map(d => d.base + d.pts), m = S.feed.filter(s => s.k < 0).length, w = T[0] === T[1] ? 'It’s a tie at the top!' : `${esc(S.duel[T[0] > T[1] ? 0 : 1].name)} wins the showdown!`;
  put('#dock', asking ? `<div class="say grow">Every answer counts right away. Cheer from your phone!</div><div class="row"><button data-a="pause">${S.paused ? 'Resume' : 'Pause'}</button><button data-a="more">+15 seconds</button><button data-a="stop">End the showdown</button></div>`
    : `<div class="say grow">${w}</div><div class="row">${m ? `<button data-a="misses">Check other answers (${m})</button>` : ''}<button class="go" data-a="scores">Crown the champion</button></div>`); if (!asking && $('#dlg').open) misses(); setClock();
}
// Several answers can change at once, so the sound is only for the biggest of them.
function celebrate(l) {
  const up = l.filter(x => x[2] === 'shown'), won = up.filter(x => x[1].by), big = won.some(x => x[0] === 0);
  if (up.length && S.q.a.some(a => !a.shown)) Score.lift();
  if (up.length) { if (won.length || !S.duel) Sound.play(big ? 'top' : won.length ? 'reveal' : 'nobody'); } else if (l.some(x => x[2] === 'lock')) Sound.play('lock');
  for (const [i, a, now] of l) { const t = '#t' + i + ' .tile';
    if (now === 'lock') { Fx.edge(t, ['#8f84ff', '#2fb8ff', '#fff']); Fx.shatter(t, ['#8f84ff', '#6fd0ff', '#fff'], 12); Fx.wave(t, { col: '#9fb0ff', to: 150, w: 6 }); }
    else if (now === 'shown' && a.by) { Fx.edge(t, ['#ffc861', '#fff', '#ff9f1c']); Fx.shatter(t, i ? ['#8f84ff', '#2fb8ff', '#cfd6ff'] : ['#ffc861', '#ffe9a8', '#ff9f1c', '#fff'], i ? 24 : 70); Fx.burst('#t' + i + ' .av', { n: i ? 34 : 90, col: ['#ffc861', '#fff', '#ff6a4d'] }); if (!S.duel) Fx.float('#t' + i + ' .pts', '+' + a.by.pts); if (!i) { Fx.bolt('#t' + i + ' .av'); Fx.wave('#t' + i + ' .av', { col: '#ffc861', to: 420, w: 14 }); Fx.glow('#ffc861'); Fx.shake(true); } } }
}
// Holds the room for a drum roll before an answer turns over.
let holding = false;
async function suspense(i) {
  if (holding) return; if (i === undefined) { i = S.q.a.length - 1; while (i >= 0 && S.q.a[i].shown) i--; } if (i < 0 || S.q.a[i].shown) return; holding = true;
  const wait = S.q.a[i].locked ? (i ? 900 : 1900) : 250; if (wait > 200) { if (!Score.rise(wait / 1000)) Sound.play('roll', wait / 1000); $('#t' + i + ' .tile')?.classList.add('hold'); }
  await new Promise(r => setTimeout(r, wait)); await host('show', { i }); holding = false;
}
const teamTotals = () => S.teams.map((t, i) => ({ t, i, s: S.players.filter(p => p.team === i).reduce((n, p) => n + p.score, 0) }));
const totalsRow = () => S.teams.length ? `<div class="tot" style="--n:${S.teams.length}">${teamTotals().map(x => `<div class="team on" style="--c:var(--t${x.i})"><span class="nm">${esc(x.t)}</span><span class="sc big" data-up="${x.s}">${x.s}</span></div>`).join('')}</div>` : '';
const rows = (l, max) => l.map((p, i) => `<div class="rkbox"><div class="rk" style="--i:${i};--c:${col(p.team)};--w:${Math.max(2, p.score / max * 100)}%"><b>${p.pos}</b>${face(p.avatar)}<span class="nm">${esc(p.name)}</span><span class="bar"><i></i></span><span class="v"><span data-up="${p.score}" data-wait="${i * 70 + 200}">${p.score}</span>${p.last ? `<small>+${p.last}</small>` : ''}</span></div></div>`).join('');
// The race: everyone starts where they stood before this round, then slides to where they are now. Only climbers are called out.
function race(l, max) {
  const box = [...app.querySelectorAll('.rkbox')]; if (!S.r || S.duel || matchMedia('(prefers-reduced-motion:reduce)').matches || !S.players.some(p => p.score > p.last)) return false;
  const old = p => p.score - p.last, order = [...S.players].sort((a, b) => old(b) - old(a)), at = box.map(b => b.getBoundingClientRect()), wait = 900, dur = 1500, up = []; app.querySelector('.rank').classList.add('race');
  l.forEach((p, i) => {
    const b = box[i], j = order.findIndex(o => o.id === p.id), to = at[i], fr = at[j] ?? { left: to.left, top: at.at(-1).bottom + 30 }, was = 1 + S.players.filter(o => old(o) > old(p)).length, n = b.querySelector('.rk>b'), climb = was - p.pos, v = b.querySelector('[data-up]'), t = `translate(${fr.left - to.left}px,${fr.top - to.top}px)`;
    b.animate([{ transform: t, opacity: at[j] ? 1 : 0 }, { transform: `translate(${(fr.left - to.left) / 2}px,${(fr.top - to.top) / 2}px) scale(${climb > 0 ? 1.05 : .97})`, opacity: 1 }, { transform: 'none' }], { delay: wait, duration: dur, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'backwards' });
    b.querySelector('.bar i').animate([{ width: Math.max(2, old(p) / max * 100) + '%' }, { width: Math.max(2, p.score / max * 100) + '%' }], { delay: wait, duration: dur, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards' });
    v.dataset.from = v.textContent = old(p); v.dataset.wait = wait; v.dataset.dur = dur; n.textContent = was; setTimeout(() => { n.textContent = p.pos; }, wait + dur * .6);
    if (climb > 0) { up.push(b); b.classList.add('rise'); setTimeout(() => { if (!b.isConnected) return; feel(b.querySelector('.av'), 'joy', 3500); b.querySelector('.nm').insertAdjacentHTML('beforeend', `<small class="mv up" aria-label="Up ${climb}">▲${climb}</small>`); }, wait + dur * .7); }
  });
  for (let t = wait + 100; t < wait + dur - 100; t += 80) setTimeout(() => up.slice(0, 5).forEach(b => b.isConnected && Fx.burst(b.querySelector('.av'), { n: 5, v: 210, g: 60, s: 5, col: ['#ffc861', '#fff', '#ff8f5a'] })), t);
  return true;
}
const placed = () => S.players.map(p => ({ ...p, pos: 1 + S.players.filter(o => o.score > p.score).length }));
const scoreKey = () => 'scores' + S.r + ':' + S.players.map(p => p.id + p.score).join(); // redrawn if the teacher accepts one more answer
function scores() {
  const again = shell.startsWith('scores' + S.r + ':'); shell = scoreKey(); const max = Math.max(1, S.players[0]?.score ?? 1), wide = innerWidth > 1000 && innerWidth > innerHeight, n = innerHeight < 640 ? 5 : wide ? 16 : innerHeight > 1000 ? 12 : 8, l = placed().slice(0, n), two = wide && l.length > 8, more = S.players.length - n;
  app.innerHTML = `<div class="fit">${hdr(gameTools())}${totalsRow()}<section class="glass rank ${two ? 'two' : ''}" style="--r:${two ? Math.ceil(l.length / 2) : l.length}">${rows(l, max)}${more > 0 ? `<p class="muted">and ${more} more ${more === 1 ? 'player' : 'players'}</p>` : ''}</section><section class="glass dockbar"><div class="say grow">Round ${S.r + 1} of ${S.total} done</div>${S.r + 1 < S.total ? '<button class="go" data-a="next">Next round</button>' : S.finalNext ? '<button data-a="skip">Skip to the winner</button><button class="go" data-a="next">Final Showdown</button>' : '<button class="go" data-a="next">Crown the winner</button>'}</section></div>`; if (!again) { Sound.play('scores'); const ran = race(l, max); countUp(app); setTimeout(() => { if (S.phase !== 'scores') return; Fx.burst('.rk .av', { n: 50, col: ['#ffc861', '#fff'] }); if (l[0]?.score) feel($('.rk .av'), 'joy', 5000); }, ran ? 2450 : 900); }
}
const CROWN = '<svg class="crownart" viewBox="0 0 120 84" aria-hidden="true"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff6c9"/><stop offset=".4" stop-color="#ffcf4a"/><stop offset="1" stop-color="#e07a10"/></linearGradient></defs><path d="M10 70 4 20l26 21L60 5l30 36 26-21-6 50z" fill="url(#cg)" stroke="#5b2a00" stroke-width="3" stroke-linejoin="round"/><path d="M10 70h100v10H10z" fill="#ffdf7a" stroke="#5b2a00" stroke-width="3" stroke-linejoin="round"/><path d="M30 41 60 5l8 10-32 52H14l-2-14z" fill="#fff" opacity=".28"/><g stroke="#5b2a00" stroke-width="2.500"><circle cx="4" cy="19" r="4" fill="#ff5c7a"/><circle cx="60" cy="6" r="5" fill="#6fd0ff"/><circle cx="116" cy="19" r="4" fill="#ff5c7a"/><circle cx="60" cy="54" r="7" fill="#ff3d71"/><circle cx="34" cy="58" r="4.500" fill="#2fe0a8"/><circle cx="86" cy="58" r="4.500" fill="#2fe0a8"/></g></svg>';
const and = l => (l.length > 3 ? `${l.slice(0, 3).join(', ')} and ${l.length - 3} more` : l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l.at(-1)}` : l[0]);
const teamHex = i => (i < 0 ? null : getComputedStyle(document.documentElement).getPropertyValue('--t' + i).trim().slice(1).match(/../g).map(x => parseInt(x, 16)));
const podiumPlan = () => Opening.plan(S.show, teamHex(S.show.team?.i ?? -1));
function end() {
  const p = podiumPlan(), since = S.since / 1000; if (since >= p.secs) { const seen = shell === 'crown'; if (seen) Opening.leave(); else Opening.stop(); Sound.cut(); return finale(!seen); } if (shell !== 'crown') ceremony(p, since);
}
// Everyone waits for the crown: the winning team, third, second, a held breath, then the champion.
function ceremony(p, since, season) {
  shell = 'crown'; const { team, places } = season ?? S.show, live = () => shell === 'crown' && (season ? page === 'league' : S?.phase === 'end'), call = x => { const n = and(x.who.map(w => w.name)), one = x.pos === 1; return `<div class="bt place p${x.pos}" data-b="${one ? 'crown' : 'p' + x.pos}"><span class="ghost" aria-hidden="true">${x.pos}</span><div class="faces" style="--n:${Math.min(4, x.who.length)}">${x.who.slice(0, 4).map(w => `<span class="hero">${one ? CROWN : ''}${face(w.avatar, '', 'joy')}</span>`).join('')}</div><span class="rankword">${one ? (season ? (x.who.length > 1 ? 'Joint season champions' : 'Season champion') : x.who.length > 1 ? 'Joint champions' : 'Champion') : `${x.pos === 2 ? 'Second' : 'Third'} place`}</span><h1 class="who" dir="auto" style="--l:${Math.max(4, n.length)}">${esc(n)}</h1><div class="mul">${x.who[0].score}<small>points</small></div></div>`; };
  const crew = team && S.players.filter(x => x.team === team.i);
  app.innerHTML = `<div class="open show" style="--c:var(--t${team?.i ?? 0})"><div class="bt" data-b="say"><span class="kick">${season ? `${esc(LG.name)}, season ${season.n} is over` : 'The battle is over'}</span><h1 class="taunt">${Opening.words(season ? 'Every game led to this.' : 'Many fought. One gets the crown.')}</h1></div>${team ? `<div class="bt tm" data-b="team"><span class="kick">Winning team</span><h1 class="who" dir="auto" style="--l:${Math.max(5, S.teams[team.i].length)}">${esc(S.teams[team.i])}</h1><div class="mul">${team.s}<small>points</small></div><div class="crew">${crew.slice(0, 12).map(x => face(x.avatar, '', 'joy')).join('')}</div></div>` : ''}${places.map(call).join('')}<div class="bt" data-b="tease"><span class="kick">Hold your breath</span><h1 class="taunt">${Opening.words(season ? 'And the season belongs to…' : 'And the crown goes to…')}</h1></div>${season ? SKIP.replace('"go"', '"lgskip"') : SKIP}</div>`;
  if (since < .6) Sound.long('podium', p.tl);
  Opening.podium($('.show'), p, since, (n, late) => {
    if (!live()) return; if (n === 'done') { Opening.leave(); return season ? seasonOver() : finale(false); } if (late || n === 'say' || n === 'tease') return;
    const c = [innerWidth / 2, innerHeight * .4], col = { team: ['#fff', `rgb(${teamHex(team?.i ?? 0)})`], p3: ['#ff9a5a', '#ffd9b0', '#fff'], p2: ['#b9c6ff', '#eaf1ff', '#fff'], crown: ['#ffc861', '#ffe9a8', '#fff', '#ff9f1c'] }[n]; Fx.burst(c, { n: 130, v: 1200, col }); Fx.wave(c, { to: innerWidth * .5, w: 16, col: col[0] }); Fx.shake(true);
    if (n === 'crown') { app.insertAdjacentHTML('beforeend', confetti()); setTimeout(() => { if (!live()) return; Fx.bolt('.p1 .hero'); Fx.wave('.p1 .hero', { to: innerWidth * .6, w: 20, col: '#ffc861' }); Fx.burst('.p1 .crownart', { n: 90, col, v: 800 }); Fx.shake(true); Fx.fireworks(5); }, 480); }
  });
}
const confetti = () => `<div class="conf" aria-hidden="true">${matchMedia('(prefers-reduced-motion:reduce)').matches ? '' : Array.from({ length: 90 }, () => `<i style="--x:${Math.random() * 100}%;--c:hsl(${Math.random() * 360} 95% 66%);--t:${3 + Math.random() * 3}s;--d:${Math.random() * 2.5}s;--r:${Math.random() * 1400 - 700}deg"></i>`).join('')}</div>`;
// What the class did with the questions, and where to go next.
function endDock() {
  const m = S.reported && S.misses.find(x => x.id === S.id), g = S.gain, say = g ? (g.now > g.was ? `Right answers went from ${g.was}% to <b>${g.now}%</b>!` : g.now === 100 ? 'Everyone had a right answer, again!' : `Right answers: ${g.now}%. Last time: ${g.was}%.`) : m ? `${m.n} ${m.n === 1 ? 'question' : 'questions'} got away from this class.` : 'The class cracked every question!';
  return `<section class="glass dockbar enddock"><div class="say grow">${say}</div><div class="row">${m ? '<button data-a="rematch">Rematch the misses</button>' : ''}<button data-a="again" ${S.leagued ? '' : 'class="go"'}>Play again, same players</button>${S.leagued ? '<button class="go" data-a="league">League table</button>' : ''}</div></section>`;
}
// The screen that stays up afterwards.
function finale(fanfare) {
  shell = 'end'; const again = endSeen === S.id; endSeen = S.id; const p = placed(), T = teamTotals().sort((a, b) => b.s - a.s), top = T.filter(x => x.s === T[0]?.s), none = !S.show.places.length;
  app.innerHTML = `<div class="fit ${fanfare ? '' : 'seen'}">${hdr(`${deskBtn()}${tvBtn()}${muteBtn()}${S.reported ? '<button data-a="report">Class report</button>' : ''}<button data-a="quit">New game</button>`)}<h1 class="champ">${none ? 'No points this time. Rematch?' : T.length ? (top.length > 1 ? 'It’s a tie: ' : 'Champions: ') + top.map(x => esc(x.t)).join(' and ') : 'Our champions'}</h1>${totalsRow()}<div class="pod">${[1, 0, 2].map(i => { const x = p[i], k = x && x.score ? x.pos - 1 : 2; return x ? `<div style="--d:${[1.2, .6, 0][i]}s"><span class="hero">${x.score && !k ? CROWN : ''}${face(x.avatar, '', 'joy')}</span><span class="nm">${esc(x.name)}</span><div class="step big m${k + 1}" style="--h:${[21, 15, 10][k]}vh"><b>${x.score}</b></div></div>` : '<div></div>'; }).join('')}</div>${endDock()}</div>${none ? '' : confetti()}`; if (none || again) return;
  if (!fanfare) { Sound.play('burst'); return Fx.fireworks(5); } Sound.play('win'); setTimeout(() => { if (shell !== 'end') return; Fx.bolt('.pod > :nth-child(2) .av'); Fx.glow('#ffc861'); Fx.wave('.pod > :nth-child(2) .av', { col: '#ffc861', to: 520, w: 16 }); Fx.shake(true); Fx.fireworks(7); }, 1300);
}
// Answers that didn't match. Hidden answers are only named by number here, since this can be on the projector.
function missList() { const l = S.feed.filter(s => s.k < 0 || s.fixed); return l.length ? l.map(s => `<div class="miss">${face(S.players.find(p => p.id === s.pid)?.avatar ?? 'ghost-5-0')}<div><b dir="auto">${esc(s.text)}</b><small>${esc(s.name)}</small></div><select data-fix="${s.pid},${s.at}" aria-label="Count ${esc(s.text)} as"><option value="-1">Not on the board</option>${S.q.a.map((a, i) => `<option value="${i}">Count as ${a.shown ? esc(a.text) : 'number ' + (i + 1)}</option>`).join('')}</select></div>`).join('') : '<p class="muted">No answers to check.</p>'; }
function misses() { const d = $('#dlg'), h = `<div class="row sp"><h2>Other answers</h2><button data-a="close">Close</button></div><p class="muted" style="margin:.6rem 0">If one was right, choose what it counts as. It keeps the time it was sent, and the wording is added to your answer key.</p>${missList()}`; if (d._h !== h) { d._h = h; d.innerHTML = h; } if (!d.open) d.showModal(); }

/* the class league */
let LG = null, lgPast = null, lgSeen = null, endSeen = null; const getLeague = async id => { const r = await fetch('/api/league?id=' + encodeURIComponent(id)), j = await r.json(); if (!r.ok) throw new Error(j.error); return j; };
async function openLeague(id, past = null) { try { const l = await getLeague(id); LG = l; lgPast = past; show('league'); } catch (e) { toast(e.message); if (page === 'league') show('setup'); } }
const lgGuide = l => `<ul class="guide">${l.map(k => `<li>${medal(k)}<span><b>${BADGES[k][0]}</b><small>${BADGES[k][1]}</small></span></li>`).join('')}</ul>`;
function league() {
  const old = lgPast !== null && LG.past.find(s => s.n === lgPast), T = old ? old.table : LG.table, last = LG.games.at(-1), inGame = S.phase !== 'none', n = innerHeight < 640 ? 5 : 8, l = T.slice(0, n), more = T.length - n, max = Math.max(1, T[0]?.pts ?? 1), many = S.leagues.length > 1 || LG.past.length;
  const move = e => old || !last || LG.games.length < 2 ? '' : e.was === null ? '<small class="mv new">new</small>' : e.was > e.pos ? `<small class="mv up" aria-label="Up ${e.was - e.pos}">▲${e.was - e.pos}</small>` : '';
  const row = (e, i) => `<div class="rkbox"><div class="rk lgk" style="--i:${i};--c:${TIERS[e.level][1]};--w:${Math.max(2, e.pts / max * 100)}%"><b>${e.pos}</b>${face(e.avatar + '+' + e.level)}<span class="nm"><span>${esc(e.name)}</span>${move(e)}</span><span class="tr">${tier(e.level)}<small>${TIERS[e.level][0]}</small></span><span class="bar"><i></i><span class="bdg">${!old && e.streak > 1 ? flame(e.streak) : ''}${Object.keys(BADGES).filter(k => e.badges[k] && (k !== 'fire' || old || e.streak < 2)).map(k => `<span>${medal(k)}${e.badges[k] > 1 ? `<em>${e.badges[k]}</em>` : ''}</span>`).join('')}</span></span><span class="v"><span data-up="${e.pts}" data-wait="${i * 70 + 200}">${e.pts}</span>${e.gain && !old ? `<small>+${e.gain}</small>` : ''}</span></div></div>`;
  const news = old ? [] : LG.table.filter(e => e.up || e.fresh?.length).map(e => ({ e, t: [...(e.up ? [`Reached ${TIERS[e.level][0]}`] : []), ...e.fresh.map(k => BADGES[k][0])], art: (e.up ? tier(e.level) : '') + e.fresh.map(medal).join(''), o: e.fresh.length + e.up + e.fresh.includes('crown') * 9 })).sort((a, b) => b.o - a.o), fit = innerHeight < 640 ? 3 : 6;
  const panel = old ? `<h2>Season ${old.n} champion${old.places.at(-1)?.who.length > 1 ? 's' : ''}</h2><div class="lgchamp">${(old.places.at(-1)?.who ?? []).slice(0, 3).map(w => `<div><span class="hero">${CROWN}${face(w.avatar)}</span><b dir="auto">${esc(w.name)}</b></div>`).join('')}</div><p class="muted" style="text-align:center">${old.games} ${old.games === 1 ? 'game' : 'games'}, crowned ${new Date(old.at).toLocaleDateString([], { dateStyle: 'medium' })}</p>${old.places.length ? '<button class="go" data-a="lgreplay">Watch the crowning again</button>' : ''}`
    : news.length ? `<h2>Won in the last game</h2><ul class="news">${news.slice(0, fit).map((x, i) => `<li style="--i:${i}">${face(x.e.avatar + '+' + x.e.level, '', 'joy')}<div><b dir="auto">${esc(x.e.name)}</b><div class="nw"><span class="arts">${x.art}</span>${x.t.length < 4 ? `<small>${x.t[0]}${x.t.length > 1 ? ` +${x.t.length - 1}` : ''}</small>` : ''}</div></div></li>`).join('')}</ul>${news.length > fit ? `<p class="muted">and ${news.length - fit} more. Players see their own on their phones.</p>` : ''}` : `<h2>Badges to win</h2>${lgGuide(Object.keys(BADGES))}`;
  shell = 'league'; app.innerHTML = `<div class="fit lg">${hdr(`${many ? `<select data-c="lgpick" aria-label="League and season">${S.leagues.map(x => `<option value="${x.id}" ${x.id === LG.id && !old ? 'selected' : ''}>${esc(x.name)}, season ${x.season}</option>${x.id === LG.id ? [...LG.past].reverse().map(s => `<option value="${x.id}:${s.n}" ${old === s ? 'selected' : ''}>${esc(x.name)}, season ${s.n} (over)</option>`).join('') : ''}`).join('')}</select>` : ''}${muteBtn()}<button data-a="lgedit">Manage</button><button class="${inGame ? '' : 'go'}" data-a="${inGame ? 'game' : 'setup'}">${inGame ? 'Back to the game' : 'Set up a game'}</button>`)}
  <div class="lghead"><h1 class="champ" dir="auto">${esc(LG.name)}</h1><span class="pill hot">Season ${old ? old.n : LG.season}</span></div>
  <div class="lgmain">${l.length ? `<section class="glass rank" style="--r:${Math.max(4, l.length)}">${l.map(row).join('')}${more > 0 ? `<p class="muted">and ${more} more ${more === 1 ? 'player' : 'players'}</p>` : ''}</section>` : `<section class="glass lgempty"><h2>${LG.season > 1 ? `Season ${LG.season} starts level` : 'The season starts here'}</h2><p>Choose this league when you set up a game. Every game adds its points to this table.</p><div class="ladder">${TIERS.map((t, i) => `<div>${tier(i)}<b>${t[0]}</b><small>${[0, 100, 300, 700, 1400, 2500, 4000][i]}</small></div>`).join('')}</div></section>`}<section class="glass stack lgside">${panel}</section></div>
  ${old ? '' : `<section class="glass dockbar"><div class="say grow">${LG.games.length ? `${LG.games.length} ${LG.games.length === 1 ? 'game' : 'games'} played. Points won, plus 10 for each question you got right.` : 'Points won, plus 10 for each question you got right.'}</div>${LG.games.length ? '<div class="row"><button data-a="lgcrown">Crown the season champion</button></div>' : ''}</section>`}</div>`; fitAll(app);
  if (old || !last) return; if (lgSeen === last.id) return; lgSeen = last.id; Sound.play('scores'); countUp(app); if (news.length) setTimeout(() => { if (shell !== 'league') return; Sound.play('power'); document.querySelectorAll('.news .medal,.news .tier').forEach((e, i) => setTimeout(() => e.isConnected && Fx.burst(e, { n: 26, v: 420, col: ['#ffc861', '#fff'] }), i * 130)); }, 900);
}
function seasonOver() { shell = ''; Sound.play('burst'); Sound.cut(); league(); app.insertAdjacentHTML('beforeend', confetti()); Fx.fireworks(5); }
function crownSeason(s) { Wipe.go('curtain'); const show = { team: null, places: s.places, n: s.n }; ceremony(Opening.plan(show, null), 0, show); }
function newLeague() { $('#dlg').innerHTML = `<form class="stack" data-f="league"><h2>New class league</h2><p class="muted">Points carry over from game to game until you crown a season champion. Make one league for each class.</p><label>Class name<input id="lgname" maxlength="40" autocomplete="off" placeholder="7B Science" required></label><div class="row end"><button type="button" data-a="close">Cancel</button><button class="go">Create league</button></div></form>`; $('#dlg').showModal(); }
function editLeague() {
  const l = LG, d = $('#dlg'); d.innerHTML = `<div class="stack lgedit"><div class="row sp"><h2>Manage league</h2><button data-a="close">Done</button></div><label>League name<input data-lg="name" maxlength="40" value="${esc(l.name)}"></label>
  <h3>Students this season</h3>${l.table.length ? `<p class="muted">Players are recognised by name. If someone joined under two names, give both the same name to put them together.</p><div class="lgrows">${[...l.table].sort((a, b) => a.name.localeCompare(b.name)).map(e => `<div>${face(e.avatar)}<input data-lg="student" data-old="${esc(e.name)}" maxlength="16" value="${esc(e.name)}" aria-label="Name for ${esc(e.name)}"><button data-a="lgout" data-n="${esc(e.name)}">Remove</button></div>`).join('')}</div>` : '<p class="muted">Nobody has played yet.</p>'}
  <h3>Games this season</h3>${l.games.length ? `<div class="lgrows">${[...l.games].reverse().map(g => `<div><span class="grow"><b>${esc(g.set)}</b><small>${esc(new Date(g.at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }))}, ${g.n} ${g.n === 1 ? 'player' : 'players'}</small></span><button data-a="lgungame" data-i="${g.id}">Remove</button></div>`).join('')}</div>` : '<p class="muted">No games yet.</p>'}
  <div class="row end"><button data-a="lgdrop">Delete this league</button></div></div>`; if (!d.open) d.showModal();
}
async function changeLeague(a, b, said) { try { await post('/api/host/' + a, { id: LG.id, ...b }); if (said) toast(said); } catch (e) { toast(e.message); } const y = $('#dlg').scrollTop, open = $('#dlg').open; LG = await getLeague(LG.id); shell = ''; draw(); if (open) { editLeague(); $('#dlg').scrollTop = y; } }

/* rematch the misses */
async function askRematch() {
  const r = (await (await fetch('/api/reports')).json()).find(r => r.id === S.id); if (!r) return toast('The report for this game was deleted.');
  const l = r.questions.map((q, i) => ({ i, q: q.q, right: q.right, n: q.class, gone: q.answers.filter(a => !a.n).length })).filter(q => q.gone || q.right * 2 < q.n);
  $('#dlg').innerHTML = `<form class="stack" data-f="rematch"><h2>Rematch the misses</h2><p class="muted">The same players try these again. The hardest one comes last, for the most points.</p><div class="lgrows">${l.map(q => `<label class="tick"><input type="checkbox" value="${q.i}" checked><span class="grow"><b dir="auto">${esc(q.q)}</b><small>${q.right} of ${q.n} had a right answer${q.gone ? `. ${q.gone} ${q.gone === 1 ? 'answer was' : 'answers were'} never found` : ''}</small></span></label>`).join('')}</div><div class="row end"><button type="button" data-a="close">Cancel</button><button class="go">Start the rematch</button></div></form>`; $('#dlg').showModal();
}
$('#dlg').addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target.dataset.f;
  if (f === 'league') { try { const { id } = await post('/api/host/newleague', { name: $('#lgname').value }); cfg.league = id; ls.set('cfg', cfg); $('#dlg').close(); toast('League created. This game will count in it.'); if (S.leagues.some(l => l.id === id)) show('setup'); else newId = id; } catch (x) { toast(x.message); } }
  if (f === 'rematch') { const pick = [...e.target.querySelectorAll(':checked')].map(x => +x.value); if (!pick.length) return toast('Choose at least one question.'); $('#dlg').close(); host('create', { ...cfg, from: S.id, pick, keep: true, league: S.league }); }
});
let newId = null;

/* the sound in a question */
let clip = null; const PLAYER = `<div class="player"><button class="go" data-a="clip" id="clipb" aria-label="Play or pause the sound"></button><div class="wave" id="wave" aria-hidden="true">${'<i></i>'.repeat(36)}</div></div>`;
const clipIcon = () => { const b = $('#clipb'); if (b) b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${clip?.paused === false ? '<path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/>' : '<path d="M7.500 4.500v15l12-7.500z"/>'}</svg>`; };
function dropClip() { if (!clip) return; const c = clip; clip = null; c.pause(); c.removeAttribute('src'); mood(); }
async function loadClip(f, go) {
  dropClip(); const c = clip = new Audio(mediaSrc(f)), bars = [...document.querySelectorAll('#wave i')]; clipIcon();
  for (const e of ['play', 'pause', 'ended']) c.addEventListener(e, () => { if (c === clip) { clipIcon(); mood(); } });
  c.addEventListener('timeupdate', () => bars.forEach((b, i) => b.classList.toggle('on', c.currentTime > 0 && i / bars.length <= c.currentTime / c.duration)));
  if (go && !cfg.mute) c.play().catch(() => { /* the browser wants a click first, and the button is right there */ });
  try { // draws the real shape of the sound
    const d = (await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await (await fetch(mediaSrc(f))).arrayBuffer())).getChannelData(0), n = Math.floor(d.length / bars.length), v = bars.map((_, i) => { let m = 0; for (let k = i * n; k < (i + 1) * n; k += 7) m = Math.max(m, Math.abs(d[k])); return m; }), top = Math.max(...v, .01);
    bars.forEach((b, i) => b.style.setProperty('--v', Math.max(.12, v[i] / top)));
  } catch { /* plain bars */ }
}

/* adding pictures and sounds */
let pick_ = null; const redraw = () => { const y = $('#prev')?.scrollTop ?? 0; if (page === 'editor') { show('editor'); $('#prev').scrollTop = y; } };
const b64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.slice(r.result.indexOf(',') + 1)); r.onerror = no; r.readAsDataURL(blob); });
const drawn = (im, w, h2) => { const z = Math.min(1, 1600 / Math.max(w, h2)), c = document.createElement('canvas'); c.width = Math.max(1, w * z); c.height = Math.max(1, h2 * z); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return new Promise(r => c.toBlob(r, 'image/webp', .88)); };
const convert = async (k, file) => { const r = await fetch('/api/convert', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ k, name: file.name, data: await b64(file) }) }); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'That file can’t be opened.'); return r.blob(); };
// Any picture this browser or Windows can open. Redrawing it at screen size also strips the place and camera details phones hide in photos.
async function anyPicture(file) {
  try { const im = await createImageBitmap(file); return await drawn(im, im.width, im.height); } catch { /* perhaps a drawing, or a type only Windows knows */ }
  if (/svg/.test(file.type) || /\.svg$/i.test(file.name)) { const im = new Image(); im.src = URL.createObjectURL(new Blob([file], { type: 'image/svg+xml' })); await im.decode(); const k = 1600 / Math.max(im.naturalWidth || 4, im.naturalHeight || 3); im.width = (im.naturalWidth || 4) * k; im.height = (im.naturalHeight || 3) * k; return drawn(im, im.width, im.height); }
  const im = await createImageBitmap(await convert('picture', file)); return drawn(im, im.width, im.height);
}
// Any sound, or the sound of a video. Long ones keep their first 60 seconds.
async function anySound(file) {
  const open = async f => new OfflineAudioContext(1, 1, 24000).decodeAudioData(await f.arrayBuffer()); let d; try { d = await open(file); } catch { d = await open(await convert('sound', file)); }
  const ext = file.name.split('.').pop().toLowerCase(), s = Math.min(60, d.duration); if (['mp3', 'm4a', 'wav', 'ogg'].includes(ext) && d.duration <= 60.5 && file.size < 15e6 && new Audio().canPlayType({ mp3: 'audio/mpeg', m4a: 'audio/mp4', wav: 'audio/wav', ogg: 'audio/ogg' }[ext])) return { blob: file, ext, s };
  const n = Math.floor(s * d.sampleRate), v = new DataView(new ArrayBuffer(44 + n * 2)), w = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))), ch = Array.from({ length: d.numberOfChannels }, (_, i) => d.getChannelData(i));
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, d.sampleRate, true); v.setUint32(28, d.sampleRate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
  const fade = d.duration > 60.5 ? d.sampleRate : 0; for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, ch.reduce((t, c) => t + c[i], 0) / ch.length * (fade && n - i < fade ? (n - i) / fade : 1))) * 32767, true);
  return { blob: new Blob([v], { type: 'audio/wav' }), ext: 'wav', s, cut: d.duration > 60.5 };
}
async function addMedia(file) {
  const { set, q, k } = pick_; if (file.size > 6e7) return toast('That file is over 60 MB. Choose a smaller one.'); toast(k === 'picture' ? 'Adding the picture…' : 'Adding the sound…');
  try {
    let blob, ext, s = 0, cut = false; if (k === 'picture') { blob = await anyPicture(file); ext = { 'image/webp': 'webp', 'image/png': 'png' }[blob.type]; } else ({ blob, ext, s, cut } = await anySound(file));
    const { f } = await post('/api/media', { ext, s, data: await b64(blob) }); set.text = withMedia(set.text, q, { k, f }); saveSets(); redraw(); toast(k === 'picture' ? 'Picture added.' : cut ? 'Sound added. Only its first 60 seconds are kept.' : 'Sound added. The timer gets extra time to hear it.');
  } catch (e) { toast(e.name === 'Error' && e.message ? e.message : k === 'picture' ? 'That file has no picture that can be opened.' : 'That file has no sound that can be played.'); }
}
// The teacher's own music. It plays while a question is open, and drops to a low hum until the last answer is up.
const isSound = f => /^(audio|video)\//.test(f.type) || /\.(mp3|m4a|wav|og[ga]|opus|aac|flac|wma|aiff?|mp4|mov|webm)$/i.test(f.name), isPicture = f => /^image\//.test(f.type) || /\.(webp|jpe?g|png|gif|bmp|hei[cf]|avif|tiff?|svg)$/i.test(f.name);
async function addMusic(file) {
  if (file.size > 6e7) return toast('That file is over 60 MB. Choose a smaller one.'); toast('Adding your music…');
  try {
    let ext = file.name.split('.').pop().toLowerCase(), blob = file; const plays = b => new Promise(ok => { const a = new Audio(), u = URL.createObjectURL(b), end = v => { URL.revokeObjectURL(u); ok(v); }; a.oncanplay = () => end(a.duration > 1); a.onerror = () => end(false); setTimeout(() => end(false), 8000); a.preload = 'auto'; a.src = u; }); if (ext === 'mp4') ext = 'm4a'; if (ext === 'oga' || ext === 'opus') ext = 'ogg';
    if (!['mp3', 'm4a', 'wav', 'ogg', 'webm'].includes(ext) || !(await plays(blob))) { blob = await convert('sound', file); ext = 'wav'; if (!(await plays(blob))) throw new Error('That file has no music that can be played.'); }
    const { f } = await post('/api/music', { ext, name: file.name.replace(/\.[^.]+$/, '').replace(/_+/g, ' '), data: await b64(blob) }); cfg.track = f; ls.set('cfg', cfg); newTrack = f; if (S.music.some(m => m.f === f) && page === 'setup') { newTrack = null; show('setup'); } toast('Music added. Use only music you have permission to play.');
  } catch (e) { toast(e.name === 'Error' && e.message ? e.message : 'That file has no music that can be played.'); }
}
let newTrack = null;
/* uploading questions: any file, checked by the teacher before it's kept */
let up = null, heard = null; const upCount = () => { const { out, bad } = parse(up.text); return `<b>${out.length} ${out.length === 1 ? 'question' : 'questions'} ready</b>${bad.length ? ` <span class="warn">${bad.length} still need an answer</span>` : ''}`; };
async function takeFiles(files) {
  if (files.reduce((n, f) => n + f.size, 0) > 6e7) return toast('Those files are over 60 MB together. Upload fewer at a time.');
  const d = $('#dlg'); up = null; if (files.length === 1 && isSound(files[0])) { heard = files[0]; d.innerHTML = `<div class="stack"><h2>Play this during the questions?</h2><p dir="auto"><b>${esc(heard.name)}</b></p><p class="muted">It plays while a question is open. To use a sound inside one question instead, open Edit questions and press “Add sound” beside it.</p><div class="row end"><button data-a="close">Cancel</button><button class="go" data-a="usemusic">Use as question music</button></div></div>`; if (!d.open) d.showModal(); return; }
  d.innerHTML = `<div class="reading"><div class="emblem">${LOGO}</div><h2>Reading your ${files.length === 1 ? 'file' : 'files'}…</h2><p class="muted">Big files take a little longer.</p></div>`; if (!d.open) d.showModal();
  try {
    if (files.length === 1 && /\.json$/i.test(files[0].name)) { let j = null; try { j = JSON.parse(await files[0].text()); } catch { /* read it as text */ } const m = j?.media; if (j?.sets) j = j.sets; if (Array.isArray(j) && j.length && j.every(s => typeof s?.name === 'string' && typeof s.text === 'string')) {
      const as = m ? await unpack(m) : {}; sets = await (await fetch('/api/sets')).json(); sets.push(...j.map(s => ({ name: s.name, text: s.text.replace(/^\s*\[(picture|sound):\s*([^\]\s]+)\]/gim, (x, k, f) => (Object.hasOwn(as, f) ? `[${k}: ${as[f]}]` : x)) }))); ed = sets.length - 1; saveSets(); d.close(); show('editor'); return toast(`Added ${j.length} question ${j.length === 1 ? 'set' : 'sets'}.`); } }
    const r = await post('/api/read', { files: await Promise.all(files.map(async f => ({ name: f.name, data: await b64(f) }))) });
    if (!r.read) { d.innerHTML = `<h2>That didn’t work</h2><div class="notes">${r.notes.map(n => `<p>${esc(n)}</p>`).join('')}</div><div class="row end"><button data-a="close">Close</button><button class="go" data-a="upload">Choose another file</button></div>`; return; }
    if (page !== 'editor') { sets = await (await fetch('/api/sets')).json(); ed = Math.min(cfg.set, sets.length - 1); }
    up = { name: files[0].name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').slice(0, 60) || 'Uploaded questions', raw: r.raw, media: r.media ?? [], text: [r.text, ...r.bare].filter(Boolean).join('\n\n') || r.raw.slice(0, 6000) };
    const got = up.media, say = [r.scan && 'This was read from a picture or scan, so check the spelling.', r.bare.length && `${r.bare.length} ${r.bare.length === 1 ? 'question has no answer yet. It’s at the end: type the answer on the line below it.' : 'questions have no answer yet. They’re at the end: type the answer on the line below each one.'}`, r.all && `${r.all} ${r.all === 1 ? 'question has' : 'questions have'} several choices and no marked answer, so every choice counts as right. Delete the wrong ones.`, !r.count && !r.bare.length && 'No clear questions were found, so here is the text itself. Put each question on one line and its answers below it.', ...r.notes].filter(Boolean);
    d.innerHTML = `<div class="upl"><h2>Check your questions</h2><div id="upn" role="status">${upCount()}</div>${got.length ? `<ul class="upm">${got.map(m => `<li>${m.k === 'picture' ? `<img src="data:image/*;base64,${m.data}" alt="">` : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/></svg>`}<span><b dir="auto">${esc(m.q)}</b><small>${esc(m.name)}</small></span></li>`).join('')}</ul>` : ''}${say.length ? `<div class="notes">${say.map(n => `<p>${esc(n)}</p>`).join('')}</div>` : ''}<textarea id="uptext" spellcheck="false" aria-label="Questions and answers"></textarea><label>Name for a new set<input id="upname" maxlength="80" value="${esc(up.name)}"></label><div class="row end"><button data-a="close">Cancel</button><button data-a="askclaude">Copy for Claude to tidy up</button><button data-a="addhere">Add to “${esc(sets[ed].name)}”</button><button class="go" data-a="addnew">Save as a new set</button></div></div>`; $('#uptext').value = up.text; $('#uptext').focus(); $('#uptext').setSelectionRange(0, 0); $('#uptext').scrollTop = 0;
  } catch (e) { d.close(); toast(e.message || 'That file couldn’t be read.'); }
}
async function keepUpload(fresh) {
  if (!parse(up.text).out.length) return toast('Give at least one question an answer first.'); if (up.busy) return; const lost = await settle(); if ($('#upname')) up.name = $('#upname').value.trim() || up.name; if (fresh) { sets.push({ name: $('#upname').value.trim() || up.name, text: up.text.trim() }); ed = sets.length - 1; } else sets[ed].text = `${sets[ed].text.trim()}\n\n${up.text.trim()}`.trim();
  cfg.set = ed; cfg.from = null; ls.set('cfg', cfg); saveSets(); $('#dlg').close(); show('editor'); toast(lost.length ? `Questions added, but ${lost.join(', ')} couldn’t be opened.` : 'Questions added. They’re ready to play.');
}
// The pictures and sounds that came with an upload are only kept once the teacher saves it.
async function settle() {
  const lost = [], use = up.media.filter(m => up.text.includes(`: ${m.id}]`)); if (!use.length) return lost; up.busy = true; document.querySelectorAll('#dlg button').forEach(b => { b.disabled = true; }); let n = 0;
  for (const m of use) { $('#upn').textContent = `Adding pictures and sounds, ${++n} of ${use.length}…`; let line = null; try { const raw = Uint8Array.from(atob(m.data), c => c.charCodeAt(0)), file = new File([raw], m.name, { type: /\.svg$/i.test(m.name) ? 'image/svg+xml' : '' }); let blob, ext, s = 0; if (m.k === 'picture') { blob = await anyPicture(file); ext = blob.type === 'image/png' ? 'png' : 'webp'; } else ({ blob, ext, s } = await anySound(file)); line = `[${m.k}: ${(await post('/api/media', { ext, s, data: await b64(blob) })).f}]`; } catch { lost.push(m.name); } up.text = up.text.replace(new RegExp(`^.*: ${m.id}\\][ \\t]*$`, 'm'), line ?? '').replace(/\n{3,}/g, '\n\n'); }
  up.busy = false; return lost;
}
// Files can also be dropped anywhere on the pages before a game.
const canDrop = e => ['welcome', 'setup', 'editor'].includes(page) && e.dataTransfer?.types.includes('Files');
addEventListener('dragover', e => { if (e.dataTransfer?.types.includes('Files')) e.preventDefault(); document.body.classList.toggle('drop', canDrop(e)); }); addEventListener('dragleave', e => { if (!e.relatedTarget) document.body.classList.remove('drop'); });
addEventListener('drop', e => { document.body.classList.remove('drop'); if (!e.dataTransfer?.types.includes('Files')) return; e.preventDefault(); if (canDrop(e) && e.dataTransfer.files.length) takeFiles([...e.dataTransfer.files]); });
// An exported file carries its pictures and sounds inside it.
async function pack() { const names = [...new Set(sets.flatMap(s => parse(s.text).out.map(q => q.m?.f).filter(Boolean)))], media = {}; for (const f of names) { const r = await fetch(mediaSrc(f)); if (r.ok) media[f] = await b64(await r.blob()); } return JSON.stringify({ sets, media }); }
async function unpack(m) { const as = {}; for (const [f, data] of Object.entries(m)) if (!f.startsWith('sample-')) { const e = f.match(/(?:-(\d+)s)?\.(\w+)$/); if (e) as[f] = (await post('/api/media', { ext: e[2], s: +e[1] || 0, data })).f; } return as; }

/* editor */
let sv = { q: '', r: '' };
const vPrev = () => { const { out, bad } = parse(sets[ed].text); return `<b>${out.length} questions ready</b>${bad.length ? `<p style="color:#ffb3bf">Needs an answer: ${bad.map(esc).join('; ')}</p>` : ''}${out.map((q, i) => `<div class="pq"><b dir="auto">${esc(q.q)}</b>${q.zh ? `<span class="zh" lang="zh-Hant">${esc(q.zh)}</span>` : ''}<div class="row">${q.m ? (q.m.k === 'picture' ? `<img src="${mediaSrc(q.m.f)}" alt="Picture for this question">` : `<audio controls preload="metadata" src="${mediaSrc(q.m.f)}"></audio>`) : ''}<button data-a="media" data-k="picture" data-i="${i}">${q.m?.k === 'picture' ? 'Change picture' : 'Add picture'}</button><button data-a="media" data-k="sound" data-i="${i}">${q.m?.k === 'sound' ? 'Change sound' : 'Add sound'}</button>${q.m ? `<button data-a="unmedia" data-i="${i}">Remove</button>` : ''}</div><ol>${q.a.map(a => `<li>${esc(a.w[0])}: ${a.p}${a.w.length > 1 ? ` <span class="muted">(${esc(a.w.slice(1).join(', '))})</span>` : ''}</li>`).join('')}</ol></div>`).join('')}`; };
const tally = r => { const m = new Map(); r.split('\n').map(s => s.trim()).filter(Boolean).forEach(s => { const k = norm(s) || s, e = m.get(k) || { w: s, c: 0 }; e.c++; m.set(k, e); }); const v = [...m.values()].sort((a, b) => b.c - a.c), t = v.reduce((s, e) => s + e.c, 0); return v.map(e => ({ ...e, p: Math.max(1, Math.round(e.c / t * 100)) })); };
const vTally = () => tally(sv.r).slice(0, 8).map(e => `<div>${esc(e.w)}: ${e.p} points</div>`).join('') || '<span class="muted">Responses are counted here as you type.</span>';
const vEditor = () => `<div class="fit">${hdr('<button class="go" data-a="done">Done</button>')}<div class="glass row bar2"><select id="pick" aria-label="Question set">${sets.map((s, i) => `<option value="${i}" ${i === ed ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select><button class="go" data-a="upload">Upload questions</button><a class="btn" href="template.xlsx" download="Class Clash questions.xlsx">Get question sheet</a><button data-a="addset">New set</button><button data-a="delset" ${sets.length < 2 ? 'disabled' : ''}>Delete set</button><button data-a="export">Export all</button><input type="file" id="mfile" hidden></div>
  <div class="edit"><section class="glass stack"><label>Set name<input id="sname" value="${esc(sets[ed].name)}"></label><label>Questions and answer key<textarea id="stext" spellcheck="false">${esc(sets[ed].text)}</textarea></label><p class="muted">Question first, then one answer per line with its points, like <b>Mars / 火星 / Marte - 24</b>. Use / for other wordings and languages. Lines in [brackets] are pictures, sounds and the question in Chinese, like <b>[zh: 說出一顆行星]</b>. Leave a blank line between questions.</p></section>
  <section class="glass stack"><h2>Preview</h2><div class="scrolly" id="prev" tabindex="0">${vPrev()}</div></section>
  <div class="tools"><div class="glass langbar"><h2>Accept more languages</h2><div class="langs">${Object.entries(LANGS).map(([k, n]) => `<button data-a="lang" data-k="${k}" aria-pressed="${cfg.langs.includes(k)}">${n}</button>`).join('')}</div><div class="row"><button class="go" data-a="translate">Translate this key</button><button data-a="zhed">Add 中文 questions</button><button data-a="prompt">Copy for Claude</button></div><p class="muted">Players can tap 中文 to read a question in Traditional Chinese. These buttons send this set’s English text to MyMemory, a free translator, so check what they add. Or copy a request for Claude and paste its reply over your key.</p></div><section class="glass stack"><h2>Survey your class</h2><label>Survey question<input id="sq" value="${esc(sv.q)}" placeholder="Name a food you'd eat every day"></label><label>Responses, one per line<textarea id="sr">${esc(sv.r)}</textarea></label><div class="scrolly" id="tally" tabindex="0">${vTally()}</div><button data-a="addsurvey">Add to this set</button></section></div></div></div>`;
let st; const saveSets = () => { clearTimeout(st); st = setTimeout(() => post('/api/sets', { sets }).catch(e => toast(e.message)), 400); };

/* drawing */
function show(p) { tell(); if (shell === 'crown') { Opening.stop(); Sound.cut(); } page = p; shell = ''; draw(); mood(); }
// Which world is behind the screen. It steps back when there's something to read.
function world() {
  if (page === 'welcome') return Arena.set('stadium'); if (page === 'league') return Arena.set('hall', { quiet: shell === 'crown' ? 0 : .7 }); if (page !== 'game' || !S || S.phase === 'none') return Arena.set('stadium', { quiet: .8 });
  const p = S.phase; if (p === 'lobby') return Arena.set('stadium', { quiet: .1 }); if (p === 'end') return Arena.set('hall', { quiet: .15 }); Arena.set(S.duel ? 'hall' : Arena.level(S.level), { quiet: p === 'scores' ? .3 : .15 });
}
// Each change of screen has its own way of happening. The round openings and the podium then take over.
let place = '', heat3 = 1;
function moveOn() {
  const ph = page === 'game' ? (!S || S.phase === 'none' ? 'setup' : S.phase === 'reveal' ? 'ask' : S.phase) : page, was = place; if (ph === was) return; place = ph; if (!was || Trailer.on()) return;
  if (ph === 'lobby') return Wipe.go('gates'); if (ph === 'scores') return Wipe.go('tear'); if (ph === 'end') return (S.since ?? 0) < 1500 ? Wipe.go('curtain') : undefined;
  if (ph === 'ready') { const up = S.level > heat3 || !S.r; heat3 = S.level; return Wipe.go(S.duel ? 'tear' : up && S.level === 3 ? 'lava' : up && S.level === 2 ? 'slash' : up ? 'gates' : 'slash'); }
  if (ph !== 'ask') Wipe.go('sweep');
}
function draw() {
  moveOn();
  world(); if (page !== 'game' || S?.phase !== 'ask') Arena.heat(0);
  document.body.dataset.view = page === 'welcome' ? 'welcome' : 'game';
  if (newTrack && page === 'setup' && S?.music.some(m => m.f === newTrack)) { cfg.track = newTrack; newTrack = null; shell = ''; }
  if (page === 'league') { if (shell !== 'league' && shell !== 'crown') league(); return; }
  if (newId && page === 'setup' && S?.leagues.some(l => l.id === newId)) { cfg.league = newId; newId = null; shell = ''; }
  if (page === 'welcome' || page === 'setup' || page === 'editor') { if (shell !== page) { shell = page; app.innerHTML = { welcome: vWelcome, setup: vSetup, editor: vEditor }[page](); if (page === 'welcome') setTimeout(() => { if (shell !== 'welcome' || Trailer.on()) return; Fx.wave('.emblem', { col: '#ffd36b', to: innerHeight * .42, w: 12 }); Fx.wave('.emblem', { col: '#6ff3e0', to: innerHeight * .6, w: 7, wait: .12 }); Fx.burst('.emblem', { n: 90 }); }, 820); } return; }
  if (!S || S.phase === 'none') return show('setup');
  if (clip && !['ask', 'reveal'].includes(S.phase)) dropClip();
  if (S.phase !== 'ask' && S.phase !== 'reveal' && $('#zoom').open) $('#zoom').close();
  if (S.phase !== 'reveal' && S.phase !== 'end' && $('#dlg').open) $('#dlg').close();
  if (!['ready', 'ask', 'end'].includes(S.phase)) { Opening.stop(); Sound.cut(); }
  if (S.phase === 'lobby') lobby(); else if (S.phase === 'ready') { if (shell !== 'ready' + S.r) ready(); } else if (S.phase === 'ask' || S.phase === 'reveal') board(); else if (S.phase === 'scores') { if (shell !== scoreKey()) scores(); } else if (shell !== 'end') end();
}
function setClock() { deadline = S.phase === 'ask' && !S.paused ? performance.now() + S.ms : 0; tick(); }
function tick() { const e = $('#ring'); if (!e || S?.phase !== 'ask') return; if (!deadline) { e.querySelector('b').textContent = '❚❚'; return; } const ms = Math.max(0, deadline - performance.now()), s = Math.ceil(ms / 1000); e.querySelector('b').textContent = s; e.querySelector('.b').style.strokeDashoffset = 100 - Math.min(100, ms / S.secs / 10); e.classList.toggle('low', s <= 5); Score.clock(1 - ms / S.secs / 1000, ms / 1000); Arena.heat((1 - ms / S.secs / 1000) ** 1.6); if (s <= 5 && s > 0 && s !== lastTick) { Sound.play('tick', s); Fx.wave('#ring', { col: '#ff5c7a', to: 130, w: 5 }); } lastTick = s; }
setInterval(tick, 250);
const es = new EventSource('/events/host');
es.onmessage = e => { const n = S?.players?.length ?? 0, first = !S, was = S?.phase; S = JSON.parse(e.data); const joined = !first && S.phase === 'lobby' && S.players.length > n, over = !first && was === 'ask' && S.phase === 'reveal'; if (first && S.phase !== 'none') page = 'game'; if (first && page === 'game') Trailer.stop(); if (first) shell = ''; const out = over && deadline && deadline - performance.now() < 700; draw(); mood(); if (page !== 'game') return; if (joined) { Sound.play('join'); const id = S.players.at(-1).id, e = [...document.querySelectorAll('.person')].find(b => b.dataset.id === id); if (e) { Fx.wave(e, { to: 90, w: 5, col: '#ffe14d' }); Fx.burst(e, { n: 22, v: 380 }); } } if (over) { Sound.play('timeup'); Fx.glow('#ff5c7a'); slam(S.duel ? 'Showdown over!' : out ? 'Time’s up!' : 'Answers in!'); } };
// Which music suits the moment.
function mood() {
  const p = page === 'game' ? S?.phase : page, busy = clip && !clip.paused, tune = S?.duel ? 'duel' : Arena.level(S?.level ?? 1), t = S?.music?.some(m => m.f === cfg.track) ? mediaSrc(cfg.track) : null; Score.track(t);
  Score.ambient(!Trailer.on() && (page === 'welcome' || (page === 'game' && S && S.phase !== 'none') || (page === 'league' && shell === 'crown')) ? document.body.dataset.arena : null); Score.hush(busy);
  if (busy || Trailer.on()) return Score.play(null); if (['welcome', 'setup', 'lobby', 'scores'].includes(p) || (p === 'league' && shell !== 'crown')) return Score.play('lobby'); if (p === 'ask' && !S.paused) return Score.play(tune, 'play', S.id + S.r);
  if (p !== 'reveal') return Score.play(null); if (S.q.a.some(a => !a.shown)) return Score.play(tune, 'hold'); const s = Score.state(); s.name && s.name !== 'lobby' ? Score.resolve() : Score.play(null);
}
// Two words across the whole screen when a question closes.
function slam(t, long) { $('.slam')?.remove(); const e = document.createElement('div'); e.className = long ? 'slam long' : 'slam'; e.innerHTML = `<b>${esc(t)}</b>`; document.body.append(e); setTimeout(() => e.remove(), long ? 3200 : 1500); if (t.length) Fx.shake(true); }
// What the command center or a paired phone asked this screen to do.
es.addEventListener('cue', e => {
  const c = JSON.parse(e.data);
  if (c.a === 'show') return page === 'game' && S?.phase === 'reveal' ? suspense(c.i) : host('show', { i: c.i });
  if (c.a === 'create' || c.a === 'again') return makeGame(c.a === 'again');
  if (c.a === 'fx') return pad(c.k);
  if (c.a === 'tv') return tv(c.on);
  if (c.a === 'sound') { if (c.fx !== undefined) cfg.fx = c.fx; if (c.vol !== undefined) cfg.vol = c.vol; if (c.mute !== undefined) cfg.mute = c.mute; ls.set('cfg', cfg); setSound(); document.querySelectorAll('#app [data-a=mixer]').forEach(b => { b.innerHTML = sndIcon(); }); $('#mix').classList.remove('on'); }
});
es.addEventListener('open', () => tell()); Sound.onStart(tell);
// The sound pads. Each one has something to see as well as hear.
function pad(k) {
  Sound.play(k); const W = innerWidth, H = innerHeight;
  if (k === 'applause') { for (let i = 0; i < 6; i++) Fx.burst([W * (.1 + i * .16), H], { n: 26, v: 1100, wait: i * .09 }); Fx.glow('#ffc861'); }
  if (k === 'drums') { slam('Drum roll…', true); }
  if (k === 'gasp') Fx.glow('#8f84ff');
  if (k === 'horn') { Fx.glow('#ff5c7a'); Fx.shake(true); Fx.wave([W / 2, H / 2], { to: W * .5, w: 16, col: '#ffc861' }); }
  if (k === 'confetti') { const old = $('.conf.pad'); old?.remove(); document.body.insertAdjacentHTML('beforeend', confetti()); const c = document.body.lastElementChild; c.classList.add('pad'); setTimeout(() => c.remove(), 6500); Fx.fireworks(4); }
  if (k === 'eyes') { slam('Eyes up here!', true); Fx.glow('#6ff3e0'); }
}
// TV mode: full screen, no buttons, a safe edge, and the screen stays awake. Moving the mouse brings the buttons back.
let wasFull = false, wake = null, busyT;
async function stayAwake() { try { if (tvOn && !wake && document.visibilityState === 'visible') { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } else if (!tvOn) await wake?.release(); } catch { /* this browser can't, and that's fine */ } }
function tv(on, full) {
  tvOn = on; document.body.classList.toggle('tv', on); if (on && full) document.documentElement.requestFullscreen?.().then(() => { wasFull = true; }).catch(() => { /* the layout still changes */ }); if (!on && document.fullscreenElement) document.exitFullscreen();
  if (!on) wasFull = false; document.querySelectorAll('[data-a=tv]').forEach(b => b.setAttribute('aria-pressed', on)); stayAwake(); tell(); dispatchEvent(new Event('resize')); toast(on ? 'TV mode is on. Use the arrow keys, OK or your paired phone. Press F to leave.' : 'TV mode is off.');
}
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && wasFull && tvOn) tv(false); });
document.addEventListener('visibilitychange', stayAwake);
addEventListener('mousemove', e => { if (!tvOn || (!e.movementX && !e.movementY)) return; document.body.classList.add('busy'); clearTimeout(busyT); busyT = setTimeout(() => document.body.classList.remove('busy'), 3000); });
// The next step, for a TV remote, a slide clicker or the keyboard. Closing a question early takes two presses.
let armed = 0, stepped = 0;
function step() {
  const now = performance.now(); if (now - stepped < 450) return; stepped = now;
  if (page === 'league' && shell === 'crown') { Opening.leave(); return seasonOver(); }
  if (S.phase === 'ready' || shell === 'crown') return host('go');
  if (S.phase === 'lobby') return S.players.length ? host('start') : toast('Wait for at least one player to join.');
  if (S.phase === 'ask') { if (now - armed < 3000) { armed = 0; return host('stop'); } armed = now; return toast('Press again to close the question.'); }
  if (S.phase === 'reveal') return S.q.a.some(a => !a.shown) ? suspense() : host('scores');
  if (S.phase === 'scores') return host('next');
}
setTimeout(() => { Wipe.warm(); Opening.warm(); }, 250);
// The first time a browser draws the lobby's glow, glass and shadows it needs a moment to prepare them. A nearly invisible lobby, shown for a few frames while the page is still, gets that done early.
function warmLobby() {
  if (document.hidden || page === 'game' || shell === 'lobby' || $('.prewarm')) return; const e = document.createElement('div'), men = Array.from({ length: 2 }, () => `<span class="person">${face(randomAvatar())}Player</span>`).join('');
  e.className = 'prewarm'; e.inert = true; e.setAttribute('aria-hidden', 'true'); const wing = i => `<div class="wing w${i}"><div class="grp" style="--c:var(--t${i})"><h3><span>Team</span><span>2</span></h3><div class="people">${men}</div></div></div>`;
  e.innerHTML = `<div class="fit">${hdr(gameTools())}<div class="lobby"><section class="join"><h2>Scan to join</h2><div class="qrbox"><div class="qr"><svg viewBox="0 0 9 9"><path d="M1 1h3v3H1zM5 5h3v3H5z"/></svg></div></div><div class="disc"><span>Game code</span><b class="code">000000</b></div></section><div class="wings">${wing(0)}${wing(1)}</div></div><section class="glass dockbar"><div class="say grow">Ready</div><span class="go">Start</span></section></div>`;
  document.body.append(e); let n = 0; const next = () => { if (++n > 5) e.remove(); else requestAnimationFrame(next); }; requestAnimationFrame(next);
}
setTimeout(warmLobby, 900);
es.onerror = () => toast('The connection to the game stopped. Reload this page.');

$('#mix').addEventListener('click', click); $('#mix').addEventListener('input', e => { const k = e.target.dataset.v; if (!k) return; cfg[k] = +e.target.value; e.target.style.setProperty('--v', cfg[k] + '%'); e.target.closest('label').querySelector('output').textContent = cfg[k]; if (cfg.mute) mute(); ls.set('cfg', cfg); setSound(); if (k === 'fx') { clearTimeout(st2); st2 = setTimeout(() => Sound.play('reveal'), 180); } }); let st2;
addEventListener('pointerdown', e => { if (!e.target.closest('#mix,[data-a=mixer]')) $('#mix').classList.remove('on'); });
addEventListener('keydown', e => { if (e.ctrlKey || e.altKey || e.metaKey || e.repeat || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range') return; if (e.key === 'm' || e.key === 'M') mute(); if (e.key === 'Escape') { if (tvOn && !$('#mix').classList.contains('on') && !document.querySelector('dialog[open]')) tv(false); $('#mix').classList.remove('on'); } });
$('#zoom').addEventListener('click', e => e.currentTarget.close()); app.addEventListener('click', click); $('#dlg').addEventListener('click', click);
async function makeGame(again) { Trailer.stop(); if (cfg.set >= (S?.sets.length ?? 0)) cfg.set = 0; page = 'game'; shell = ''; if (!(await host('create', { ...cfg, keep: again, ...(again && { from: null, league: S.league }) }))) show('setup'); }
async function click(e) {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const a = b.dataset.a;
  if (a === 'clip') { if (clip) clip.paused ? clip.play().catch(() => toast('This sound can’t be played.')) : clip.pause(); return; }
  if (a === 'zoom') { const z = $('#zoom'); z.innerHTML = `<img src="${mediaSrc(S.q.m.f)}" alt="Picture for this question">`; z.showModal(); return; }
  if (a !== 'show' && a !== 'mute' && a !== 'trailer') Sound.play('click');
  if (['go', 'start', 'pause', 'more', 'stop', 'scores', 'next'].includes(a)) return host(a);
  if (['welcome', 'setup', 'game'].includes(a)) return show(a);
  if (a === 'done') return show('setup');
  if (a === 'show') return suspense(b.dataset.i ? +b.dataset.i : undefined);
  if (a === 'showall') return host('show', { all: true });
  if (a === 'create' || a === 'again') return makeGame(a === 'again');
  if (a === 'tv') { b.blur(); return tv(!tvOn, true); }
  if (a === 'quit') { if (S.phase === 'end' || confirm('End this game for everyone?')) { page = 'setup'; shell = ''; await host('quit'); draw(); } return; }
  if (a === 'net') return host('net', { i: (S.net + 1) % S.urls.length });
  if (a === 'person') { const p = S.players.find(p => p.id === b.dataset.id); if (p && confirm(`Remove ${p.name} from the game?`)) host('kick', { pid: p.id }); return; }
  if (a === 'mute') return mute();
  if (a === 'mixer') return mixer(b);
  if (a === 'trailer') { Trailer.play(mood); mood(); return; }
  if (a === 'unmusic') { const t = S.music.find(m => m.f === cfg.track); if (!t || !confirm(`Remove “${t.name}”? The file is deleted from the game.`)) return; cfg.track = ''; ls.set('cfg', cfg); await host('dropmusic', { f: t.f }); return show('setup'); }
  if (a === 'keywin') { if (!open('key.html', 'clash-key', `width=${Math.min(1280, screen.availWidth)},height=${Math.min(860, screen.availHeight)}`)) toast('The browser blocked the window. Allow pop-ups for this page.'); return; }
  if (a === 'skip') return host('next', { skip: true });
  if (a === 'report') { if (!open('report.html' + (S?.reported ? '?id=' + S.id : ''), 'clash-report', 'width=1100,height=820')) toast('The browser blocked the window. Allow pop-ups for this page.'); return; }
  if (a === 'misses') return misses();
  if (a === 'rematch') return askRematch();
  if (a === 'league') return openLeague(page === 'game' && S.leagued || cfg.league || S.leagues[0].id);
  if (a === 'lgedit') return editLeague();
  if (a === 'lgskip') { Opening.leave(); return seasonOver(); }
  if (a === 'lgreplay') return crownSeason(LG.past.find(s => s.n === lgPast));
  if (a === 'lgcrown') { if (!confirm(`End season ${LG.season} and crown the champion now? The final table is kept, and the next season starts from zero.`)) return; const n = LG.season; try { await post('/api/host/crownseason', { id: LG.id }); LG = await getLeague(LG.id); lgPast = n; crownSeason(LG.past.find(s => s.n === n)); } catch (x) { toast(x.message); } return; }
  if (a === 'lgout') { if (confirm(`Remove ${b.dataset.n} from every season of this league? Their points are deleted. This can't be undone.`)) changeLeague('student', { name: b.dataset.n }); return; }
  if (a === 'lgungame') { if (confirm('Take this game out of the league? Its points and badges are removed. This can’t be undone.')) changeLeague('dropgame', { game: b.dataset.i }); return; }
  if (a === 'lgdrop') { if (!confirm(`Delete “${LG.name}” with all its seasons? This can't be undone.`)) return; if (await host('dropleague', { id: LG.id })) { $('#dlg').close(); if (cfg.league === LG.id) { cfg.league = null; ls.set('cfg', cfg); } show(S.phase === 'none' ? 'setup' : 'game'); } return; }
  if (a === 'close') return $('#dlg').close();
  if (a === 'editor') { sets = await (await fetch('/api/sets')).json(); ed = Math.min(cfg.set, sets.length - 1); return show('editor'); }
  if (a === 'lang') { const k = b.dataset.k; cfg.langs = cfg.langs.includes(k) ? cfg.langs.filter(x => x !== k) : [...cfg.langs, k]; ls.set('cfg', cfg); b.setAttribute('aria-pressed', cfg.langs.includes(k)); return; }
  if (a === 'translate') {
    if (!cfg.langs.length) return toast('Choose at least one language.'); b.disabled = true; b.textContent = 'Translating…'; const i = ed, before = sets[i].text;
    try { const r = await post('/api/translate', { text: before, langs: cfg.langs }); if (sets[i].text === before) { sets[i].text = r.text; saveSets(); } if (page === 'editor') show('editor'); toast(`${r.added} wordings added. ${r.note || 'Please check them.'}`); } catch (x) { toast(x.message); if (b.isConnected) { b.disabled = false; b.textContent = 'Translate this key'; } } return;
  }
  if (a === 'zhed' || a === 'zhset') { // the questions themselves, in Traditional Chinese
    if (a === 'zhset') { if (!confirm('This sends the question text to MyMemory, a free online translator. Nothing about your students is sent. Continue?')) return; sets = await (await fetch('/api/sets')).json(); }
    const i = a === 'zhset' ? cfg.set : ed, before = sets[i].text, was = b.textContent; b.disabled = true; b.textContent = 'Translating…';
    try { const r = await post('/api/translate', { text: before, zh: true }); if (sets[i].text === before && r.added) { sets[i].text = r.text; await post('/api/sets', { sets }); } if (page === 'editor') show('editor'); else if (page === 'setup') show('setup'); toast(r.added ? `${r.added} ${r.added === 1 ? 'question' : 'questions'} translated. ${r.note || 'Please check them in Edit questions.'}` : r.note || 'Every question here already has Chinese.'); } catch (x) { toast(x.message); if (b.isConnected) { b.disabled = false; b.textContent = was; } } return;
  }
  if (a === 'prompt') { const t = `Below is an answer key for a classroom game. For every answer, add how students would naturally write it in: ${cfg.langs.map(k => LANGS[k]).join(', ')}. Add them on the same line, separated by " / ", before the points. If a question has no [zh: ...] line, add one right under it with that question in natural Traditional Chinese as used in Taiwan, like [zh: 說出一顆行星]. Keep the questions, the order, the points, any [picture], [sound] or existing [zh: ...] lines and the blank lines exactly as they are. Reply with only the finished key.\n\n${sets[ed].text}`; try { await navigator.clipboard.writeText(t); toast('Copied. Paste it into Claude, then paste the reply over your key.'); } catch { toast('Copying was blocked by the browser.'); } return; }
  if (a === 'addset') { sets.push({ name: 'New set', text: '' }); ed = sets.length - 1; saveSets(); return show('editor'); }
  if (a === 'delset') { if (!confirm(`Delete “${sets[ed].name}”? This can't be undone.`)) return; sets.splice(ed, 1); ed = 0; cfg.set = 0; ls.set('cfg', cfg); saveSets(); return show('editor'); }
  if (a === 'media') { const q = parse(sets[ed].text).out[b.dataset.i]; if (!q) return; pick_ = { set: sets[ed], q: q.q, k: b.dataset.k }; const f = $('#mfile'); f.value = ''; return f.click(); }
  if (a === 'unmedia') { const q = parse(sets[ed].text).out[b.dataset.i]; sets[ed].text = withMedia(sets[ed].text, q.q, null); saveSets(); return redraw(); }
  if (a === 'export') { let out; try { out = await pack(); } catch { return toast('Some pictures or sounds couldn’t be read, so nothing was exported.'); } const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([out], { type: 'application/json' })); l.download = 'class-clash-questions.json'; l.click(); return; }
  if (a === 'upload') { const f = $('#qfile'); f.value = ''; return f.click(); }
  if (a === 'usemusic') { $('#dlg').close(); return addMusic(heard); }
  if (a === 'addnew' || a === 'addhere') return keepUpload(a === 'addnew');
  if (a === 'askclaude') { const t = `Turn the material below into questions for a classroom game. Write each question on one line, then each accepted answer on its own line followed by " - " and its points, most likely answer first. Put other accepted wordings on the same line separated by " / ". Leave a blank line between questions. Use 1 to 8 answers for each question. Reply with only the questions.\n\n${up.raw}`; try { await navigator.clipboard.writeText(t); toast('Copied. Paste it into Claude, then paste the reply into the box here.'); } catch { toast('Copying was blocked by the browser.'); } return; }
  if (a === 'addsurvey') { const t = tally(sv.r).slice(0, 8); if (!sv.q.trim() || t.length < 2) return toast('Add a question and at least two different responses.'); sets[ed].text = `${sets[ed].text.trim()}\n\n${sv.q.trim()}\n${t.map(x => `${x.w} - ${x.p}`).join('\n')}`.trim(); sv = { q: '', r: '' }; saveSets(); show('editor'); toast('Survey question added.'); }
}
document.addEventListener('input', e => { if (e.target.id === 'uptext') { up.text = e.target.value; $('#upn').innerHTML = upCount(); } });
app.addEventListener('input', e => { const t = e.target; if (t.dataset.n) { cfg.names[t.dataset.n] = t.value; ls.set('cfg', cfg); } if (t.id === 'sname' || t.id === 'stext') { sets[ed][t.id === 'sname' ? 'name' : 'text'] = t.value; saveSets(); $('#prev').innerHTML = vPrev(); } if (t.id === 'sq') sv.q = t.value; if (t.id === 'sr') { sv.r = t.value; $('#tally').innerHTML = vTally(); } });
document.addEventListener('change', async e => { const t = e.target;
  if (t.dataset.c === 'lgpick') { const [id, n] = t.value.split(':'); return openLeague(id, n ? +n : null); }
  if (t.dataset.lg === 'name') return changeLeague('nameleague', { name: t.value }, 'Name saved.');
  if (t.dataset.lg === 'student') return changeLeague('student', { name: t.dataset.old, to: t.value }, 'Name saved.');
  if (t.dataset.c === 'league') { if (t.value === 'new') { t.value = cfg.league ?? ''; return newLeague(); } cfg.league = t.value || null; ls.set('cfg', cfg); return; }
  if (t.dataset.c === 'track') { if (t.value === 'new') { t.value = cfg.track; const f = $('#sfile'); f.value = ''; return f.click(); } cfg.track = t.value; ls.set('cfg', cfg); show('setup'); return; }
  if (t.id === 'sfile' && t.files[0]) return addMusic(t.files[0]);
  if (t.dataset.c === 'set') { cfg.from = t.value.startsWith('r:') ? t.value.slice(2) : null; if (cfg.from) return show('setup'); }
  if (t.dataset.c) { cfg[t.dataset.c] = t.dataset.c === 'pace' ? t.value : t.dataset.c === 'final' ? t.value === '1' : +t.value; ls.set('cfg', cfg); show('setup'); }
  if (t.dataset.fix) { const [pid, at] = t.dataset.fix.split(','); host('accept', { pid, at: +at, k: +t.value, learn: true }); }
  if (t.id === 'qfile' && t.files.length) return takeFiles([...t.files]);
  if (t.id === 'mfile' && t.files[0]) return addMedia(t.files[0]);
  if (t.id === 'pick') { ed = +t.value; show('editor'); } });
addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey || e.repeat || $('#dlg').open || Trailer.on() || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; const k = e.key;
  if (k === 'f' || k === 'F') return tv(!tvOn, true);
  const live = (page === 'game' && S && S.phase !== 'none') || (page === 'league' && shell === 'crown'); if (!live) return;
  const press = [' ', 'Enter'].includes(k); if (press && !tvOn && e.target.tagName === 'BUTTON') return; // the button in focus gets it
  if ($('#zoom').open) { if (press || k === 'PageDown' || k === 'ArrowRight') { e.preventDefault(); $('#zoom').close(); } return; }
  if (press || k === 'PageDown' || k === 'ArrowRight' || (tvOn && k === 'ArrowDown')) { e.preventDefault(); return step(); }
  if (S.phase !== 'ask') return;
  if (['PageUp', 'ArrowLeft', 'b', 'B', '.', 'p', 'P', 'MediaPlayPause'].includes(k)) { e.preventDefault(); return host('pause'); }
  if (tvOn && k === 'ArrowUp') { e.preventDefault(); return host('more'); }
});
// The first time the page is opened, the show waits for a click, because browsers keep sound off until then.
{ let seen = false; try { seen = sessionStorage.getItem('ccl-show'); sessionStorage.setItem('ccl-show', '1'); } catch { /* shows it again next time */ } if (!seen) Trailer.wait(mood); }
draw();
