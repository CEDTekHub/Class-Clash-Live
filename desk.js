'use strict';
// The teacher's controls. On this computer it's the command center. On a paired phone it's the pocket remote.
const $ = s => document.querySelector(s), app = $('#app'), FAR = document.documentElement.dataset.role === 'remote';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const pass = { get() { try { return localStorage.getItem('ccr-pass'); } catch { return null; } }, set(v) { try { v ? localStorage.setItem('ccr-pass', v) : localStorage.removeItem('ccr-pass'); } catch { /* lasts until the page is closed */ } } };
let tt; const toast = m => { const e = $('#toast'); e.textContent = m; e.style.display = 'block'; clearTimeout(tt); tt = setTimeout(() => { e.style.display = 'none'; }, 3500); };
const post = async (u, b = {}) => { const r = await fetch(u, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }), j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || 'The game isn’t answering. Try again.'), { status: r.status }); return j; };
const face = (a, s) => { const e = avatar(a); if (s) e.style.setProperty('--s', s); return e.outerHTML; };
const put = (sel, h) => { const e = $(sel); if (e && e._h !== h) { e._h = h; e.innerHTML = h; } };
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const QR = m => `<svg viewBox="0 0 ${m.length} ${m.length}" shape-rendering="crispEdges" role="img" aria-label="QR code to pair a phone"><path d="${m.map((r, y) => [...r].map((c, x) => (c === '1' ? `M${x} ${y}h1v1h-1z` : '')).join('')).join('')}"/></svg>`;
let S = null, token = null, deadline = 0, tab = 'keys', built = false, ended = 0, dragging = false, about = null, shut = true;

/* what comes next in the game */
function nextStep() {
  const n = S.players?.length ?? 0, q = S.q;
  if (S.phase === 'none') return { d: 'open', t: 'Open the game', s: 'With the settings on the big screen', off: !S.screens };
  if (S.phase === 'lobby') return { d: 'start', t: 'Start the game', s: n ? `${n} ${n === 1 ? 'player' : 'players'} ready` : 'Waiting for players', off: !n };
  if (S.phase === 'ready') return { d: 'go', t: 'Skip the opening', s: 'Or let it play' };
  if (S.phase === 'ask') return { d: 'stop', t: S.duel ? 'End the showdown' : 'Reveal answers', s: `${q.a.filter(a => a.locked).length} of ${q.a.length} found` };
  if (S.phase === 'reveal') { const l = q.a.filter(a => !a.shown).length; return l ? { d: 'show', t: 'Reveal next', s: `${l} ${l === 1 ? 'answer' : 'answers'} left` } : { d: 'scores', t: S.duel ? 'Crown the champion' : 'See the scores', s: 'All answers are up' }; }
  if (S.phase === 'scores') return { d: 'next', t: S.r + 1 < S.total ? 'Next round' : S.finalNext ? 'Final Showdown' : 'Crown the winner', s: `Round ${Math.min(S.r + 1, S.total)} of ${S.total} done` };
  return performance.now() < ended ? { d: 'go', t: 'Skip to the podium', s: 'The crowning is playing' } : { d: 'open', keep: true, t: 'Play again', s: 'Same players, new questions', off: !S.screens };
}
const more = () => {
  const b = (d, t, x = '') => `<button data-d="${d}" ${x}>${t}</button>`, l = [];
  if (S.phase === 'ask') l.push(b('pause', S.paused ? 'Resume' : 'Pause'), b('more', '+15 seconds'));
  if (S.phase === 'reveal' && S.q.a.some(a => !a.shown)) l.push(b('show', 'Show all', 'data-all="1"'));
  if (S.phase === 'scores' && S.finalNext) l.push(b('next', 'Skip to the winner', 'data-skip="1"'));
  return l.join('');
};
const rare = () => `<button data-d="tv" aria-pressed="${!!S.wall?.tv}" ${S.screens ? '' : 'disabled'}>TV mode ${S.wall?.tv ? 'on' : 'off'}</button>${S.phase === 'none' ? '' : '<button data-d="quit" class="quiet">End game</button>'}`;

/* the page */
const PADS = [['applause', 'Applause', '#ffc861'], ['drums', 'Drum roll', '#ff9f5c'], ['gasp', 'Gasp', '#a79bff'], ['horn', 'Air horn', '#ff6f8b'], ['confetti', 'Confetti', '#45d6a0'], ['eyes', 'Eyes up here', '#5cc8ff']];
const TABS = [['keys', 'Answers'], ['check', 'Check'], ['who', 'Players'], ['stage', 'Stage']];
function build() {
  built = true; const slide = (k, n) => `<label><span class="row sp"><b>${n}</b><output id="o${k}"></output></span><input type="range" min="0" max="100" data-v="${k}" aria-label="${n}"></label>`;
  app.innerHTML = `<div class="desk" data-tab="${tab}"><header class="dtop">${BRAND()}<div class="row" id="st"></div></header>
  <section class="qpanel dq"><div><div class="lab" id="lb"></div><h1 dir="auto" id="qt"></h1></div><div id="tm"></div><div class="ring" id="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="a" cx="50" cy="50" r="44"/><circle class="b" cx="50" cy="50" r="44" pathLength="100"/></svg><b></b></div></section>
  <nav class="tabs" role="tablist">${TABS.map(([k, n]) => `<button role="tab" data-tab="${k}">${n}<em id="n${k}"></em></button>`).join('')}</nav>
  <section class="glass pane" data-p="keys" id="keys"></section>
  <section class="glass pane" data-p="check"><h2>Answers coming in</h2><div class="scr" id="check"></div></section>
  <section class="glass pane" data-p="who"><h2 id="wh"></h2><div class="scr" id="who"></div></section>
  <section class="glass pane" data-p="stage"><h2>Stage effects</h2><p class="tip" id="quietly" hidden>Click the big screen once to switch its sound on.</p><div class="pads">${PADS.map(([k, n, c]) => `<button data-fx="${k}" style="--c:${c}">${n}</button>`).join('')}</div><div class="vols">${slide('fx', 'Effects and crowd')}${slide('vol', 'Music')}<button data-d="sound" id="mu"></button></div><div class="more extra" id="extra"></div></section>
  <section class="ctrl"><div class="more rare" id="rare"></div><div class="more" id="more"></div><button class="next" id="next"></button></section></div>`; fitAll();
}
const chip = (on, t, x = '') => `<span class="chip ${on ? 'on' : 'no'}" ${x}><i></i>${t}</span>`;
const teams = () => (S.teams ?? []).map((n, i) => ({ n, i, s: S.players.filter(p => p.team === i).reduce((a, p) => a + p.score, 0) }));
const place = p => 1 + S.players.filter(o => o.score > p.score).length;
function draw() {
  if (!S) return; if (!built) build(); const live = S.phase !== 'none', q = S.q ?? S.soon, asking = S.phase === 'ask';
  put('#st', FAR ? `${chip(S.screens, S.screens ? 'Screen on' : 'Screen closed')}<button class="ico" data-a="bye" aria-label="Disconnect this phone" title="Disconnect this phone">${svg('<path d="M12 3v8M6.300 7a8 8 0 1 0 11.400 0"/>')}</button>`
    : `${S.screens ? chip(1, 'Big screen on') : '<button data-a="screen">Open the big screen</button>'}${S.remotes.map(r => `<button class="chip ${r.on ? 'on' : 'no'}" data-a="drop" data-id="${r.id}" title="Disconnect"><i></i>${esc(r.name)}</button>`).join('')}<button class="go" data-a="pair">${S.remotes.length ? 'Pair another phone' : 'Pair your phone'}</button><span class="pill offp">Keep this off the projector</span>`);
  $('.desk').dataset.phase = S.phase;
  put('#lb', !live ? '' : S.phase === 'lobby' ? `<span class="pill hot">Lobby</span><span>${S.total} ${S.total === 1 ? 'round' : 'rounds'}</span>` : S.phase === 'end' ? '<span class="pill hot">Game over</span>' : `<span class="pill">${S.duel ? 'Final Showdown' : `Round ${S.r + 1} of ${S.total}`}</span><span class="pill hot">×${S.mult} points</span>${S.phase === 'ready' ? '<span>Coming up</span>' : ''}`);
  put('#qt', esc(!live ? 'No game is open' : S.phase === 'lobby' ? 'Players are joining' : S.phase === 'end' ? (S.show?.places.at(-1)?.who.map(w => w.name).join(' and ') || 'Nobody') + ' took the crown' : S.phase === 'scores' ? 'The scores are up' : q?.text));
  put('#tm', live && S.teams.length ? `<div class="tms">${teams().map(t => `<div style="--c:var(--t${t.i})"><span>${esc(t.n)}</span><b>${t.s}</b></div>`).join('')}</div>` : S.duel ? `<div class="tms">${S.duel.map((d, i) => `<div style="--c:${['#ff7a5c', '#5aa2ff'][i]}"><span>${esc(d.name)}</span><b>${d.base + d.pts}</b></div>`).join('')}</div>` : '');
  $('#ring').hidden = !asking; deadline = asking && !S.paused ? performance.now() + S.ms : 0; tick();
  keys(q, live); check(live); who(live);
  put('#more', more()); put('#rare', rare()); put('#extra', rare()); const n = nextStep(); put('#next', `<b>${n.t}</b><small>${n.s}</small>`); const nx = $('#next'); nx.disabled = !!n.off; nx._n = n; nx.classList.toggle('hot', S.phase !== 'ask' && !n.off);
  $('#quietly').hidden = !S.screens || S.wall?.on !== false;
  if (!dragging && S.snd) for (const k of ['fx', 'vol']) { const e = $(`[data-v=${k}]`); e.value = S.snd[k]; e.style.setProperty('--v', S.snd[k] + '%'); $('#o' + k).textContent = S.snd[k]; }
  $('#mu').textContent = S.snd?.mute ? 'Turn the sound back on' : 'Mute everything'; $('#mu').setAttribute('aria-pressed', !!S.snd?.mute); document.querySelectorAll('[data-fx],[data-v],#mu').forEach(e => { e.disabled = !S.screens; });
  document.querySelectorAll('.tabs [data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === tab));
  if (about) { const s = S.feed?.find(x => x.pid === about.pid && x.at === about.at); if (!s) $('#dlg').close(); }
}
// The answer key during a round. Otherwise: how to join, or the ranking.
function keys(q, live) {
  if (['scores', 'end'].includes(S.phase)) { const l = S.players; return put('#keys', `<h2>${S.phase === 'end' ? 'Final ranking' : 'Ranking'}</h2><div class="scr"><ol class="rk2">${l.map(p => `<li style="--c:${S.teams.length ? `var(--t${p.team})` : '#8f84ff'}"><b>${place(p)}</b>${face(p.avatar)}<span>${esc(p.name)}</span>${p.last ? `<small>+${p.last}</small>` : ''}<strong>${p.score}</strong></li>`).join('')}</ol></div>`); }
  if (!q) return put('#keys', live ? `<div class="joinfo"><h2>Game code</h2><div class="bigcode">${S.code}</div><p>${esc(S.urls[S.net])}</p><small>The answer key appears here when a round starts.</small></div>` : `<div class="joinfo"><h2>${S.screens ? 'Ready when you are' : 'Open the big screen first'}</h2><p>${S.screens ? 'Choose the questions and teams on the big screen, then press Open the game.' : 'In the Class Clash Live window on your computer, press Open big screen.'}</p></div>`);
  const can = S.phase === 'reveal'; put('#keys', `<h2>Answer key</h2><ol class="ans" style="--n:${q.a.length}">${q.a.map((a, i) => { const f = S.feed?.find(s => s.first && s.k === i); return `<li><button ${can && !a.shown ? `data-d="show" data-i="${i}"` : 'disabled'} class="${a.shown ? 'shown' : a.locked ? 'got' : ''}"><i>${i + 1}</i><span><b dir="auto">${esc(a.text)}</b><small dir="auto">${esc(a.all.slice(1).join(', '))}</small></span><em>${f ? `${esc(f.name)}` : ''}<strong>${a.p}</strong></em></button></li>`; }).join('')}</ol>${can && q.a.some(a => !a.shown) ? '<p class="tip">Tap an answer to reveal that one.</p>' : ''}`);
}
function check(live) {
  const l = (live && S.feed) || [], no = l.filter(s => s.k < 0); put('#ncheck', no.length ? String(no.length) : '');
  const row = s => `<button class="fd ${s.k < 0 ? 'no' : s.first ? 'first' : 'late'}" data-a="fix" data-pid="${s.pid}" data-at="${s.at}">${face(S.players.find(p => p.id === s.pid)?.avatar ?? 'ghost-5-0')}<span><b dir="auto">${esc(s.text)}</b><small>${esc(s.name)}</small></span><em>${s.k < 0 ? 'Check' : s.first ? 'First' : 'Right'}</em></button>`;
  put('#check', l.length ? (no.length ? `<p class="tip">Tap one to say what it counts as.</p>${[...no].reverse().map(row).join('')}` : '') + l.filter(s => s.k >= 0).reverse().map(row).join('') : `<p class="none">${live ? 'Answers show up here the moment they’re sent. If a right one wasn’t matched, tap it to accept it.' : 'Nothing yet.'}</p>`);
}
function who(live) {
  const l = (live && S.players) || [], busy = S.phase === 'ask' || S.phase === 'reveal', did = l.filter(p => S.sent[p.id]?.n).length; put('#wh', !live ? 'Players' : busy && !S.duel ? `${did} of ${l.length} answered` : `${l.length} ${l.length === 1 ? 'player' : 'players'}`); put('#nwho', l.length ? String(l.length) : '');
  put('#who', l.length ? `<div class="ppl">${[...l].sort((a, b) => a.name.localeCompare(b.name)).map(p => { const s = S.sent[p.id] ?? {}; return `<button data-a="person" data-id="${p.id}" class="${p.online ? '' : 'off'} ${busy && s.n ? 'did' : ''}" style="--c:${S.teams.length ? `var(--t${p.team})` : '#8f84ff'}">${face(p.avatar)}<span><b>${esc(p.name)}</b><small>${!p.online ? 'Not connected' : busy && s.out ? 'Out this round' : busy ? (s.n ? `${s.n} sent` : 'Thinking') : `${p.score} points`}</small></span></button>`; }).join('')}</div>` : '<p class="none">Nobody has joined yet.</p>');
}
function tick() {
  if (S?.phase === 'end' && ended && performance.now() > ended) { ended = 0; draw(); return; }
  const e = $('#ring'); if (!e || S?.phase !== 'ask') return; const b = e.querySelector('b'); if (!deadline) { b.textContent = '❚❚'; return; }
  const ms = Math.max(0, deadline - performance.now()); b.textContent = Math.ceil(ms / 1000); e.querySelector('.b').style.strokeDashoffset = 100 - Math.min(100, ms / S.secs / 10); e.classList.toggle('low', ms <= 5000);
}
setInterval(tick, 250);

/* sending */
async function send(d, b = {}) {
  navigator.vibrate?.(18);
  try { await post('/api/desk/' + d, { ...b, step: S.step, ...(FAR && { t: token }) }); } catch (e) { if (e.status === 410) return gone(); if (e.status !== 409) toast(e.message); }
}
function ask(t, p, yes, f) { $('#dlg').innerHTML = `<h2>${t}</h2><p class="muted" style="margin:.7rem 0 1.2rem">${p}</p><div class="row dl"><button data-a="close">Cancel</button><button class="x" data-a="yes">${yes}</button></div>`; ask.f = f; $('#dlg').showModal(); }
let inv = null;
async function pair() {
  try { inv = await post('/api/pairing/invite'); } catch (e) { return toast(e.message); }
  $('#dlg').innerHTML = `<div class="pairbox"><div class="qr">${QR(inv.qr)}</div><div><h2>Pair your phone</h2><ol><li>Make sure your phone has internet.</li><li>Scan this code with its camera.</li></ol><p class="muted">Scan it yourself, away from the class. The first phone to scan it can run the game and see the answers. The code works once, for 3 minutes.</p><button data-a="close">Close</button></div></div>`; $('#dlg').showModal();
}
$('#dlg').addEventListener('close', () => { about = null; if (inv) { inv = null; post('/api/pairing/cancel').catch(() => { /* it runs out by itself */ }); } });
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const a = b.dataset.a;
  if (b.id === 'next') { const n = b._n; b.classList.remove('tap'); void b.offsetWidth; b.classList.add('tap'); return send(n.d, n.keep ? { keep: true } : {}); }
  if (b.dataset.tab) { tab = b.dataset.tab; $('.desk').dataset.tab = tab; return draw(); }
  if (b.dataset.fx) { b.classList.remove('tap'); void b.offsetWidth; b.classList.add('tap'); return send('fx', { k: b.dataset.fx }); }
  if (b.dataset.d === 'sound') return send('sound', { mute: !S.snd?.mute });
  if (b.dataset.d === 'tv') return send('tv', { on: !S.wall?.tv });
  if (b.dataset.d === 'quit') return S.phase === 'end' ? send('quit') : ask('End this game for everyone?', 'Players are sent back to the start. The answers so far are kept in the class report.', 'End game', () => send('quit'));
  if (b.dataset.d) return send(b.dataset.d, { ...(b.dataset.i && { i: +b.dataset.i }), ...(b.dataset.all && { all: true }), ...(b.dataset.skip && { skip: true }) });
  if (a === 'close') return $('#dlg').close();
  if (a === 'yes') { $('#dlg').close(); return ask.f(); }
  if (a === 'pair') return pair();
  if (a === 'screen') return void window.opener?.focus();
  if (a === 'drop') { const r = S.remotes.find(r => r.id === b.dataset.id); return ask(`Disconnect ${esc(r?.name ?? 'this phone')}?`, 'It can’t control the game until you pair it again.', 'Disconnect', () => post('/api/pairing/drop', { id: b.dataset.id }).catch(x => toast(x.message))); }
  if (a === 'bye') return ask('Disconnect this phone?', 'To use it again, scan a new code in the command center.', 'Disconnect', async () => { await post('/api/unpair', { t: token }).catch(() => { /* gone already */ }); gone('This phone is disconnected.'); });
  if (a === 'person') { const p = S.players.find(p => p.id === b.dataset.id); return p && ask(`Remove ${esc(p.name)}?`, 'They leave this game and can join again with the game code.', 'Remove', () => send('kick', { pid: p.id })); }
  if (a === 'retry') return start();
  if (a === 'fix') { const s = S.feed.find(x => x.pid === b.dataset.pid && x.at === +b.dataset.at); if (!s) return; about = { pid: s.pid, at: s.at }; $('#dlg').innerHTML = `<h2 dir="auto">“${esc(s.text)}”</h2><p class="muted" style="margin:.4rem 0 1rem">From ${esc(s.name)}. What does it count as? It keeps the time it was sent, and the wording is added to your answer key.</p><div class="fixes">${S.q.a.map((x, i) => `<button data-a="as" data-k="${i}" aria-pressed="${s.k === i}">${i + 1}. ${esc(x.text)}</button>`).join('')}<button data-a="as" data-k="-1" aria-pressed="${s.k < 0}">Not on the board</button></div><button data-a="close" style="width:100%;margin-top:.8rem">Cancel</button>`; $('#dlg').showModal(); return; }
  if (a === 'as') { const x = about; $('#dlg').close(); return x && send('accept', { ...x, k: +b.dataset.k, learn: true }); }
});
let vt; app.addEventListener('input', e => { const k = e.target.dataset.v; if (!k) return; dragging = true; const v = +e.target.value; e.target.style.setProperty('--v', v + '%'); $('#o' + k).textContent = v; clearTimeout(vt); vt = setTimeout(() => { send('sound', { [k]: v, ...(S.snd?.mute && { mute: false }) }); setTimeout(() => { dragging = false; }, 500); }, 140); });

/* staying connected */
function got(v) {
  if (v.phase === 'gone') return gone('This phone was disconnected.'); const was = S?.phase, had = S?.remotes?.length ?? 0; S = v; if (v.phase === 'end') { const left = 21000 - v.since; ended = left > 0 ? performance.now() + left : 0; } else ended = 0;
  if (was === 'ask' && v.phase === 'reveal') navigator.vibrate?.([60, 60, 60]); if (inv && v.remotes.length > had) { inv = null; $('#dlg').close(); toast('Your phone is paired. It can run the game now.'); } draw();
}
function notice(t, p, b = '') { built = false; app.innerHTML = `<div class="phone"><div class="mid"><div class="emblem">${LOGO}</div><h1>${t}</h1><p>${p}</p>${b}</div>${SIGN}</div>`; }
function gone(m) { shut = true; pass.set(null); token = null; S = null; if ($('#dlg').open) $('#dlg').close(); notice('Pocket remote', `${m ? m + ' ' : ''}To pair this phone, scan the code in the command center on the teacher’s computer.`); }
// The phone sends its pass in the message itself, so it never shows up in an address. When the phone wakes up, it connects again.
let run = 0, beat = 0;
async function listen() {
  const me = ++run; shut = false;
  while (me === run && !shut) {
    const stop = new AbortController(); listen.stop = stop;
    try {
      const r = await fetch('/api/remote', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ t: token }), signal: stop.signal }); if (r.status === 410) return gone('This phone isn’t paired any more.'); if (!r.ok) throw 0;
      const rd = r.body.getReader(), dec = new TextDecoder(); let buf = ''; beat = Date.now();
      for (;;) { const { value, done } = await rd.read(); if (done || me !== run) break; beat = Date.now(); buf += dec.decode(value, { stream: true }); let i; while ((i = buf.indexOf('\n\n')) >= 0) { const m = buf.slice(0, i); buf = buf.slice(i + 2); if (m.startsWith('data: ')) got(JSON.parse(m.slice(6))); if (shut) return; } }
    } catch { /* tries again below */ }
    if (me !== run || shut) return; if (S) toast('Reconnecting…'); else notice('Pocket remote', 'Looking for the game. Check that the big screen is open and this phone has internet.'); await new Promise(r => setTimeout(r, 1500));
  }
}
const alive = (ms = 35000) => { if (FAR && token && !shut && beat && Date.now() - beat > ms) { beat = Date.now(); listen.stop?.abort(); } };
setInterval(alive, 5000, 35000); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') alive(16500); });
async function start() {
  if (!FAR) { const es = new EventSource('/events/desk'); es.onmessage = e => got(JSON.parse(e.data)); es.onerror = () => toast('The connection to the game stopped. Check that the big screen is still open.'); return; }
  document.title = 'Class Clash remote'; const key = location.hash.slice(1); if (key) history.replaceState(null, '', location.pathname);
  if (key) { const u = navigator.userAgent, n = /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /iPhone/.test(u) ? 'iPhone' : /Android/.test(u) ? (/Mobile/.test(u) ? 'Android phone' : 'Android tablet') : 'Phone';
    try { const old = pass.get(); token = (await post('/api/pair', { key, name: n })).token; if (old) post('/api/unpair', { t: old }).catch(() => { /* it had ended */ }); pass.set(token); } catch (e) { if (!pass.get()) return notice('Pocket remote', esc(e.message)); toast(e.message); } }
  token ??= pass.get(); token ? listen() : gone();
}
start();
