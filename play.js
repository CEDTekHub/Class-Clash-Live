'use strict';
// A player's phone or tablet.
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const ls = { get(k) { try { return localStorage.getItem('ccp-' + k); } catch { return null; } }, set(k, v) { try { v === null ? localStorage.removeItem('ccp-' + k) : localStorage.setItem('ccp-' + k, v); } catch { /* fine without it */ } } };
const post = async (u, b) => { const r = await fetch(u, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }), j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || 'The game isn’t answering. Try again.'), { status: r.status }); return j; };
let tt; function toast(m) { const e = $('#toast'); e.textContent = m; e.style.display = 'block'; clearTimeout(tt); tt = setTimeout(() => e.style.display = 'none', 3500); }
const face = (a, s, c) => { const e = avatar(a); if (s) e.style.setProperty('--s', s); if (c) e.classList.add(c); return e.outerHTML; };
const put = (sel, h) => { const e = $(sel); if (e && e._h !== h) { e._h = h; e.innerHTML = h; fitAll(e); } };
let code = new URLSearchParams(location.search).get('c') || '', token = ls.get('token'), S = null, es = null, shell = '', deadline = 0, fb = null;
let me = (ls.get('avatar') || randomAvatar()).split('-'), name = ls.get('name') || '', team = -1, teams = [], names = [];

// Phones stay silent unless the player asks, or a whole class would be chiming.
let loud = ls.get('sound') === '1'; Sound.set(loud ? .8 : 0, 0);
const sndBtn = () => `<button class="ico" data-a="snd" aria-label="Sound" aria-pressed="${loud}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/>${loud ? '<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>' : '<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg></button>`;

/* making an avatar */
const EX = EXTRAS.map((_, i) => i);
function joinCode() { shell = 'code'; app.innerHTML = `<form class="phone" data-f="code"><div class="mid">${LOCKUP}<p>Type the game code on the big screen.</p></div><input class="big-in" id="code" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="000000" aria-label="Game code" value="${esc(code)}"><button class="go">Next</button><a class="btn tohost" href="host.html">Teachers: open the big screen</a>${SIGN}${LAW}</form>`; }
function joinMe() {
  shell = 'join'; const pick = (l, k, f) => `<div class="pick">${l.map(v => { const c = [...me]; c[k] = v; return `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(me[k]) === String(v)}" aria-label="Choice ${f} ${v}">${face(c.join('-'))}</button>`; }).join('')}</div>`;
  const at = [...document.querySelectorAll('.pick')].map(e => e.scrollLeft);
  app.innerHTML = `<form class="phone joiner" data-f="join"><h1 style="text-align:center;font-size:1.6rem">Make your player</h1><section class="glass build">${face(me.join('-'), '', 'me')}${pick(AVATAR_NAMES, 0, 'animal')}${pick(AVATAR_COLORS.map((_, i) => i), 1, 'colour')}${pick(EX, 2, 'extra')}<button type="button" data-a="dice">Surprise me</button></section>
  <input class="big-in" id="name" maxlength="16" autocomplete="off" placeholder="Your name" aria-label="Your name" value="${esc(name)}"${names.length ? ' list="known"' : ''}>${names.length ? `<datalist id="known">${names.map(n => `<option value="${esc(n)}"></option>`).join('')}</datalist>` : ''}${teams.length ? `<div class="tpick">${teams.map((t, i) => `<button type="button" data-t="${i}" style="--c:var(--t${i})" aria-pressed="${team === i}">${esc(t)}</button>`).join('')}</div><p class="muted" style="text-align:center">${team < 0 ? 'No choice? We’ll put you on the smallest team.' : ''}</p>` : ''}<button class="go">Join the game</button><p class="law1 tell">Nicknames are fine. Your teacher sees your answers. <a href="legal.html" target="_blank" rel="noopener">Privacy</a></p></form>`;
  document.querySelectorAll('.pick').forEach((e, i) => e.scrollLeft = at[i] ?? 0);
}
async function info() { try { ({ teams, names = [] } = await post('/api/info', { code })); joinMe(); } catch (e) { toast(e.message); joinCode(); } }
function connect() {
  es?.close(); es = new EventSource('/events/play?t=' + encodeURIComponent(token));
  es.onmessage = e => { S = JSON.parse(e.data); if (S.phase === 'gone') return leave('The game has ended. Thanks for playing!'); draw(); };
  es.onerror = async () => {
    toast('Reconnecting…'); if (es.readyState !== 2) return; // the browser is already trying again
    try { await post('/api/me', { t: token }); setTimeout(connect, 800); } catch (e) { if (e.status === 410) leave(); else setTimeout(connect, 2000); } // only give up the place if the game says so
  };
}
function leave(m) { Opening.stop(); es?.close(); token = null; S = null; ls.set('token', null); if (m) { toast(m); code = ''; } code ? info() : joinCode(); }

/* playing */
const top_ = () => `${face(S.me.avatar, '2.8rem')}<span class="nm">${esc(S.me.name)}</span>${S.teams.length ? `<span class="pill" style="box-shadow:inset 0 0 0 2px var(--t${S.me.team})">${esc(S.teams[S.me.team])}</span>` : ''}<span class="pill hot">${S.me.score}</span>${sndBtn()}`;
const mid = (h, foot = '') => { app.innerHTML = `<div class="phone"><div class="top">${top_()}</div><div class="mid">${h}</div>${foot}</div>`; fitAll(app); };
const KIND = { first: 'First!', late: 'Someone was faster', miss: 'Not on the board' };
const cards = l => l.length ? [...l].reverse().map(m => `<div class="${m.kind}">${fitbox(esc(m.text), .6)}<small>${KIND[m.kind]}</small></div>`).join('') : '<p>Your answers appear here.</p>';
const SAY = { first: 'You’re first! It’s locked in.', late: 'Right, but someone was faster. Try another!', miss: 'Not on the board. That’s a strike.', again: 'You already sent that one.', closed: 'Time’s up!', out: 'You’re out for this round.', empty: 'Type an answer first.', wait: 'One moment, then try again.', paused: 'The game is paused.', watch: 'Only the finalists can answer now.' };
const POW = [['hint', 'Hint', 'See a first letter'], ['double', 'Double', '×2 this round'], ['shield', 'Shield', 'Remove a strike']];
// Which answers on the board are gone, how the player stands, and how the teams stand. This fills the screen until there are answers to show.
const pips = () => S.locks.map((l, i) => `<i class="${l ? 'on' : ''}" aria-label="Answer ${i + 1} ${l ? 'found' : 'still open'}"><b>${i + 1}</b>${l ? '<small>Found</small>' : ''}</i>`).join('');
const stats = () => `<div class="st1"><small>Your place</small><b>${S.lead ? S.me.rank : '='}</b><small>${S.lead ? `of ${S.me.of}` : 'All level'}</small></div>${S.teams.length ? S.teams.map((t, i) => `<div class="${i === S.me.team ? 'mine' : ''}" style="--c:var(--t${i})"><small>${esc(t)}</small><b>${S.teamScores[i]}</b><small>${i === S.me.team ? 'Your team' : 'points'}</small></div>`).join('') : `<div><small>Your points</small><b>${S.me.score}</b><small>${S.me.firsts} first ${S.me.firsts === 1 ? 'answer' : 'answers'}</small></div>`}`;
// The question in Traditional Chinese, only when the player taps for it. Every new question starts in English again.
let zh = false, zhFor = '';
function question(sel) {
  const id = S.id + '-' + S.r; if (zhFor !== id) { zhFor = id; zh = false; } const on = zh && S.zh, t = on ? S.zh : S.q, h = $(sel);
  put('#qt', S.zh ? `<div class="qtabs" role="group" aria-label="Question language"><button type="button" data-a="qen" aria-pressed="${!on}">English</button><button type="button" data-a="qzh" lang="zh-Hant" aria-label="中文, Traditional Chinese" aria-pressed="${!!on}">中文</button></div>` : '');
  put(sel, esc(t)); h.lang = on ? 'zh-Hant' : ''; h.classList.toggle('long', t.length > (on ? 26 : 60)); return on;
}
function ask() {
  const id = 'ask' + S.r;
  if (shell !== id) { shell = id; fb = null; app.innerHTML = `<div class="phone asking"><div class="top" id="tp"></div><section class="qpanel"><div id="qt"></div><div><div class="lab" id="lb"></div><h1 dir="auto" id="qh"></h1></div><div class="ring" id="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="a" cx="50" cy="50" r="44"/><circle class="b" cx="50" cy="50" r="44" pathLength="100"/></svg><b></b></div></section>${S.m?.k === 'picture' ? `<button class="ppic" data-a="full" aria-label="Make the picture bigger or smaller"><img src="${mediaSrc(S.m.f)}" alt="Picture for this question"></button>` : S.m ? '<p class="hear">Listen to the big screen</p>' : ''}<form data-f="answer" class="stack" style="gap:10px"><input class="big-in" id="ans" dir="auto" maxlength="60" autocomplete="off" autocapitalize="off" enterkeyhint="send" placeholder="Any language" aria-label="Your answer, in any language"><button class="go">Send</button></form><div id="fb" role="status"></div><div class="mine2"><div class="pips" id="pp" role="group" aria-label="Answers on the board"></div><div class="stats" id="sx"></div><div class="cards" id="sd"></div></div><div class="pows" id="pw"></div></div>`; $('#ans').focus(); }
  const cn = question('#qh'); $('#ans').placeholder = cn ? '任何語言都可以' : 'Any language';
  put('#tp', top_()); put('#lb', `${cn ? `<span lang="zh-Hant">已找到 ${S.found} / ${S.slots}</span><span lang="zh-Hant">答錯 ${S.x} / ${S.strikes}</span>` : `<span>${S.found} of ${S.slots} found</span><span>Strikes ${S.x} of ${S.strikes}</span>`}${S.double ? '<span class="pill hot">Double on</span>' : ''}`);
  if (S.duel) { const d = S.duel, i = d.me; put('#lb', `<span class="pill hot">Points ×${S.mult}</span><span>You ${d.p[i].total}</span><span>${esc(d.p[1 - i].name)} ${d.p[1 - i].total}</span>`); }
  const msg = S.out ? { k: 'miss', t: SAY.out } : S.hint && !fb ? { k: '', t: S.hint } : fb; put('#fb', msg ? `<div class="fb pop ${msg.k}">${esc(msg.t)}</div>` : '');
  put('#pp', pips()); put('#sx', stats()); $('.asking').classList.toggle('sent', S.mine.length > 0); $('#pp').style.setProperty('--c', [1, 1, 2, 3, 2, 3, 3, 4, 4][S.locks.length] ?? 4);
  put('#sd', cards(S.mine)); put('#pw', S.duel ? '' : POW.map(([k, n, d]) => `<button data-p="${k}" ${S.left.includes(k) && !S.out && !(k === 'shield' && !S.x) ? '' : 'disabled'}>${n}<small>${S.left.includes(k) ? d : 'Used'}</small></button>`).join(''));
  $('#ans').disabled = S.out; deadline = S.paused ? 0 : performance.now() + S.ms; tick();
}
// Everyone who isn't in the showdown picks a side and cheers.
function crowd() {
  const id = 'crowd' + S.r; if (shell !== id) { shell = id; app.innerHTML = `<div class="phone"><div class="top" id="tp"></div><section class="qpanel"><div id="qt"></div><div><div class="lab" id="lb"></div><h1 dir="auto" id="cq"></h1></div></section><div class="cheer">${S.duel.p.map((d, i) => `<button data-cheer="${i}" style="--c:${['#ff7a5c', '#5aa2ff'][i]}">${face(d.avatar)}<b>${esc(d.name)}</b><span id="ct${i}"></span></button>`).join('')}</div><p class="muted" style="text-align:center">Tap to cheer. Your cheers light up the big screen!</p></div>`; }
  put('#tp', top_()); put('#lb', `<span class="pill hot">Final Showdown</span>${S.phase === 'ask' ? `<span>${S.found} of ${S.slots} found</span>` : ''}`); if (S.q) question('#cq'); else put('#cq', 'Who will win?'); S.duel.p.forEach((d, i) => put('#ct' + i, `${d.total} points`));
}
// The same scene as the big screen, in the player's hand. It buzzes on the hit and on every count.
function opening() {
  const d = S.duel; app.innerHTML = `<div class="open lv${S.level} ${d ? 'duelopen' : ''}"><div class="say1"><span class="kick">${d ? 'You’re in' : `Round ${S.r + 1} of ${S.total}`}</span><h1 class="taunt">${Opening.words(d ? 'The Final Showdown.' : S.rematch && !S.r ? 'You know this now.' : ['Get your thumbs ready.', 'It just got harder.', 'All or nothing.'][S.level - 1])}</h1></div><div class="lvl">${d ? `${face(S.me.avatar)}<h1>You against ${esc(d.p[1 - d.me].name)}</h1>` : `<h1>Level ${S.level}</h1>`}<div class="mul">×${S.mult}<small>points</small></div></div><div class="cnt" aria-hidden="true"></div></div>`;
  Opening.start(app.firstChild, { secs: S.opening / 1000, left: (S.ms ?? S.opening) / 1000, round: S.r, level: S.level, duel: !!d, step: (n, late) => { if (!late && n !== 'say') navigator.vibrate?.(n === 'hit' ? [60, 40, 220] : 45); } });
}
// The podium, in time with the big screen. A phone only lights up when it's that player's own moment.
function podium(p, since) {
  shell = 'crown'; const { team, places } = S.show, mine = places.find(x => x.who.some(w => w.id === S.me.id)), look = t => `<h1 class="taunt">${Opening.words(t)}</h1>`, top = places.at(-1);
  const place = x => mine === x ? `${face(S.me.avatar)}<h1>${x.pos === 1 ? (x.who.length > 1 ? 'Joint champion!' : 'You’re the champion!') : x.pos === 2 ? 'You took second!' : 'You took third!'}</h1><div class="mul">${S.me.score}<small>points</small></div>` : x.pos === 1 ? `${face(x.who[0].avatar)}<h1 dir="auto">${esc(x.who.length > 1 ? 'Joint champions' : x.who[0].name)}</h1><div class="mul">${x.who.length > 1 ? '' : 'takes the crown'}</div>` : look('Eyes on the big screen.');
  app.innerHTML = `<div class="open show"><div class="bt" data-b="say"><span class="kick">The battle is over</span>${look('Look up.')}</div>${team ? `<div class="bt" data-b="team"><span class="kick">Winning team</span><h1 class="taunt" dir="auto">${esc(S.teams[team.i])}</h1>${S.me.team === team.i ? '<div class="mul">That’s you!</div>' : ''}</div>` : ''}${places.map(x => `<div class="bt lvl" data-b="${x.pos === 1 ? 'crown' : 'p' + x.pos}">${place(x)}</div>`).join('')}<div class="bt" data-b="tease">${look('Who takes the crown?')}</div></div>`;
  Opening.podium(app.firstChild, p, since, (n, late) => {
    if (S?.phase !== 'end' || shell !== 'crown') return; if (n === 'done') { Opening.leave(); return last(); } if (late) return; const me = mine && n === (mine.pos === 1 ? 'crown' : 'p' + mine.pos) || (n === 'team' && S.me.team === team.i);
    if (n === 'tease') return navigator.vibrate?.([60, 790, 60, 690, 60, 590, 60, 490, 60]); if (!me) return; navigator.vibrate?.(n === 'crown' ? [120, 60, 120, 60, 500] : [80, 50, 250]); Fx.burst([innerWidth / 2, innerHeight * .4], { n: 90, v: 900 }); if (n === 'crown') { Fx.fireworks(5); Sound.play('top'); }
  });
}
function last() { shell = 'end'; mid(`${face(S.me.avatar, '', 'joy')}<h1>${S.me.rank === 1 && S.me.score ? 'Champion!' : S.me.score ? `You finished number ${S.me.rank}` : 'Thanks for playing!'}</h1><p>${S.me.score} points, first ${S.me.firsts} ${S.me.firsts === 1 ? 'time' : 'times'}</p>${seasonCard()}<div class="stats">${stats()}</div>`); if (S.mine2?.up || S.mine2?.fresh.length) { Fx.burst('.sea', { n: 60, v: 600 }); Sound.play('power'); } }
// The player's own season. Only they see it.
function seasonCard() { const m = S.mine2; return m ? `<section class="glass sea"><div class="row">${tier(m.level)}<span><b>${m.up ? `You reached ${TIERS[m.level][0]}!` : TIERS[m.level][0]}</b><small>${esc(m.league)}, number ${m.pos} of ${m.of}</small></span><span class="big">${m.pts}<small>+${m.gain}</small></span></div>${m.next ? `<small>${m.next.left} more points to reach ${m.next.name}</small>` : ''}${m.fresh.length ? `<div class="won">${m.fresh.map(k => `<span>${medal(k)}${BADGES[k][0]}</span>`).join('')}</div>` : ''}</section>` : ''; }
function finish() {
  const i = S.show.team?.i ?? -1, p = Opening.plan(S.show, i < 0 ? null : getComputedStyle(document.documentElement).getPropertyValue('--t' + i).trim().slice(1).match(/../g).map(x => parseInt(x, 16))), since = S.since / 1000;
  if (since < p.secs) { if (shell !== 'crown') podium(p, since); } else if (shell !== 'end') { Opening.leave(); last(); }
}
// Who else is on the team, while everyone waits.
function crew() { const l = S.crew ?? []; put('#crew', `<b>${S.teams.length ? `${esc(S.teams[S.me.team])}: ${l.length} in` : `${l.length} in the arena`}</b><div>${l.map(p => `<span>${face(p.avatar)}${esc(p.name)}</span>`).join('')}</div>`); }
function draw() {
  Arena.set(S.phase === 'lobby' ? 'stadium' : S.phase === 'end' || S.duel ? 'hall' : Arena.level(S.level), { quiet: S.phase === 'ask' || S.phase === 'reveal' ? 1.45 : .7 }); if (S.phase !== 'ask') Arena.heat(0);
  if (S.phase === 'end') return finish();
  if (S.phase !== 'ready' && S.phase !== 'ask') Opening.stop();
  if (S.duel && S.duel.me < 0 && (S.phase === 'ask' || S.phase === 'ready')) return crowd();
  if (S.phase === 'ask') { Opening.leave(); return ask(); }
  const id = S.phase + S.r + (S.duel?.p.map(d => d.total) ?? '') + S.me.score + S.me.rank + S.me.last; if (shell === id) { if (S.phase === 'lobby') crew(); return; } shell = id;
  if (S.phase === 'lobby' || S.phase === 'scores') Opening.warm();
  if (S.phase === 'lobby') mid(`${face(S.me.avatar)}<h1>You’re in, ${esc(S.me.name)}!</h1><p>Watch the big screen. The game starts soon.</p><div class="crew" id="crew"></div>`, SIGN), crew();
  else if (S.phase === 'ready') opening();
  else if (S.phase === 'reveal' && S.duel) { const [a, b] = S.duel.p, w = a.total === b.total ? null : a.total > b.total ? a : b; mid(`${face((w ?? a).avatar)}<h1>${w ? `${esc(w.name)} wins the showdown!` : 'It’s a tie!'}</h1><p>${a.total} to ${b.total}. Watch the big screen.</p>`); }
  else if (S.phase === 'reveal') mid(`<h1>${S.mine.some(m => m.kind === 'first') ? 'You were first!' : 'Eyes on the big screen'}</h1><div class="cards">${cards(S.mine)}</div><p>${S.me.last ? `+${S.me.last} points this round` : 'The answers are being revealed.'}</p><div class="stats">${stats()}</div>`);
  else if (S.phase === 'scores') mid(`${face(S.me.avatar)}<p>You’re number</p><div class="huge">${S.me.rank}</div><p>of ${S.me.of} players, with ${S.me.score} points</p><div class="stats">${stats()}</div>`);
}
function tick() { const e = $('#ring'); if (!e || S?.phase !== 'ask') return; if (!deadline) { e.querySelector('b').textContent = '❚❚'; return; } const ms = Math.max(0, deadline - performance.now()), s = Math.ceil(ms / 1000); e.querySelector('b').textContent = s; e.querySelector('.b').style.strokeDashoffset = 100 - Math.min(100, ms / S.secs / 10); e.classList.toggle('low', s <= 5); Arena.heat((1 - ms / S.secs / 1000) ** 1.6); }
setInterval(tick, 250);
app.addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target.dataset.f;
  if (f === 'code') { code = $('#code').value.trim(); return info(); }
  if (f === 'join') { name = $('#name').value.trim(); try { token = (await post('/api/join', { code, name, avatar: me.join('-'), ...(team >= 0 && { team }) })).token; ls.set('token', token); ls.set('name', name); ls.set('avatar', me.join('-')); connect(); } catch (x) { toast(x.message); } return; }
  const i = $('#ans'), v = i.value.trim(); if (!v) return; i.value = ''; i.focus();
  try { const r = await post('/api/answer', { t: token, text: v }); if (r.kind === 'wait' && !i.value) i.value = v; fb = { k: ['first', 'late', 'miss'].includes(r.kind) ? r.kind : '', t: (S?.duel && r.kind === 'miss' ? 'Not on the board. Wait 2 seconds.' : SAY[r.kind]) || '' }; if (r.kind === 'first') { Sound.play('first'); Fx.burst('#ans', { n: 70 }); Fx.wave('#ans', { col: '#22e3a1', to: 240 }); Fx.glow('#22e3a1'); } else if (r.kind === 'late') Sound.play('late'); else if (r.kind === 'miss') { Sound.play('miss'); Fx.shake(); } navigator.vibrate?.(r.kind === 'first' ? [40, 40, 80] : 40); if (S?.phase === 'ask') ask(); if (r.kind === 'first' || r.kind === 'miss') setTimeout(() => feel($('#tp .av'), r.kind === 'first' ? 'joy' : 'gasp', 1800), 60); } catch (x) { if (!i.value) i.value = v; toast(x.message); }
});
app.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const keep = () => { name = $('#name')?.value ?? name; };
  if (b.dataset.a === 'qen' || b.dataset.a === 'qzh') { zh = b.dataset.a === 'qzh'; Sound.play('join'); if (S.duel && S.duel.me < 0) crowd(); else ask(); $(`[data-a=${b.dataset.a}]`)?.focus({ preventScroll: true }); return; }
  if (b.dataset.a === 'full') return b.classList.toggle('full');
  if (b.dataset.k) { keep(); me[b.dataset.k] = b.dataset.v; joinMe(); } else if (b.dataset.a === 'snd') { loud = !loud; ls.set('sound', loud ? '1' : '0'); Sound.set(loud ? .8 : 0, 0); Sound.play('join'); b.outerHTML = sndBtn(); const t = $('#tp'); if (t) t._h = ''; } else if (b.dataset.a === 'dice') { keep(); me = randomAvatar().split('-'); joinMe(); } else if (b.dataset.t) { keep(); team = +b.dataset.t; joinMe(); }
  else if (b.dataset.cheer) { Fx.burst(b.querySelector('.av'), { n: 12, v: 320 }); Sound.play('join'); navigator.vibrate?.(15); document.querySelectorAll('[data-cheer]').forEach(x => x.setAttribute('aria-pressed', x === b)); post('/api/cheer', { t: token, i: +b.dataset.cheer }).catch(() => { /* a lost cheer doesn't matter */ }); }
  else if (b.dataset.p) try { fb = null; await post('/api/power', { t: token, p: b.dataset.p }); Sound.play('power'); Fx.burst(b, { n: 30, v: 380 }); } catch (x) { toast(x.message); }
});
Arena.set('stadium', { quiet: 1 }); token ? connect() : code ? info() : joinCode();
