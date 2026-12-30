'use strict';
// The web edition. The pages still talk to "/api/…" as if there were a server. Here those calls are answered by the engine in the
// teacher's own tab, or sent straight to that tab over an encrypted line (phones). PeerJS only introduces the two.
window.CCWEB = (() => {
  const ROLE = document.documentElement.dataset.role, HOST = ROLE === 'host', SIDE = ROLE === 'key' || ROLE === 'report', FAR = !HOST && !SIDE;
  const HOMES = ['cedtekhub.github.io'], HOME = 'https://cedtekhub.github.io/Class-Clash-Live/';
  const stopWith = (title, text, link = '') => { const show = () => { document.body.innerHTML = `<main class="phone" style="margin:auto"><div class="mid"><h1>${title}</h1><p>${text}</p>${link}</div></main>`; }; document.body ? show() : addEventListener('DOMContentLoaded', show); };
  if (!HOMES.includes(location.hostname)) { stopWith('Class Clash plays online', 'This copy can’t run here.', `<a class="btn" href="${HOME}">Play it on the CedTEKHub page</a>`); throw new Error('Class Clash plays at ' + HOME); }
  const realFetch = window.fetch.bind(window), RealES = window.EventSource, here = new URL('.', location.href), base = (here.host + here.pathname).replace(/\/$/, '');
  const roomId = r => `cedtek-classclash-${r}`, json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } }), bad = (error, status = 503) => json({ error }, status);
  const keep = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* fine without it */ } } };
  const chip = text => { if (!document.body) return; let e = document.getElementById('netchip'); if (!text) return e?.remove(); if (!e) { e = document.createElement('p'); e.id = 'netchip'; e.setAttribute('role', 'status'); document.body.append(e); } if (e.textContent !== text) e.textContent = text; };
  // One message from the game: its kind, and its text.
  const frames = (chunk, give) => { for (const f of String(chunk).split('\n\n')) { let ev = 'message', d = null; for (const l of f.split('\n')) if (l.startsWith('event: ')) ev = l.slice(7); else if (l.startsWith('data: ')) d = l.slice(6); if (d !== null) give(ev, d); } };

  /* ---------- the teacher's tab: run the engine ---------- */
  let phoneNo = 0;
  // Hands one request to the engine. from: the phone it came from, or 0 for the teacher's own windows.
  function engine({ method = 'GET', path, headers = {}, body }, from, onChunk) {
    const { Buffer, servers } = CCNODE, chunks = [], closers = [], lower = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])); let status = 200, head = {}, finish;
    const done = new Promise(ok => { finish = ok; });
    const req = { method, url: path, headers: { ...lower, host: from ? 'online' : 'localhost' }, socket: { remoteAddress: from ? `phone-${from}` : '127.0.0.1' }, destroy() {}, setEncoding() {}, on(ev, fn) { if (ev === 'data' && body?.length) queueMicrotask(() => fn(typeof body === 'string' ? body : Buffer.from(body).toString())); else if (ev === 'end') queueMicrotask(fn); else if (ev === 'close') closers.push(fn); return req; } };
    const res = {
      headersSent: false, over: false, get status() { return status; }, setHeader(k, v) { head[k] = v; }, writeHead(s, more) { status = s; Object.assign(head, more); res.headersSent = true; return res; },
      write(x) { if (res.over) return; if (onChunk && status === 200) onChunk(x); else chunks.push(typeof x === 'string' ? Buffer.from(x) : x); },
      end(x) { if (res.over) return; if (x) res.write(x); res.over = true; const out = { status, head, body: Buffer.concat(chunks) }; onChunk?.(null, out); finish(out); closers.splice(0).forEach(fn => fn()); },
      on(ev, fn) { if (ev === 'close') closers.push(fn); return res; }, close() { if (res.over) return; res.over = true; closers.splice(0).forEach(fn => fn()); }, destroy() { res.close(); },
    };
    servers[0](req, res); return { done, res };
  }
  const REMOTE = HOST ? Array.from(crypto.getRandomValues(new Uint8Array(10)), b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('') : '';
  let ready;
  if (HOST) ready = (async () => {
    // One big screen at a time in this browser, so two never write over each other.
    let free = true; try { free = !navigator.locks || await new Promise(ok => { navigator.locks.request('class-clash-host', { ifAvailable: true }, l => { ok(!!l); return l && new Promise(() => {}); }).catch(() => ok(true)); }); } catch { /* not available inside this page */ }
    if (!free) { stopWith('Class Clash is already open', 'It’s running in another tab of this browser. Go back to that tab, or close it and try again.', '<button class="go" onclick="location.reload()">Try again</button>'); return new Promise(() => {}); }
    const kept = await CCNODE.openFiles(); try { navigator.storage?.persist?.().catch(() => {}); } catch { /* fine */ }
    CCNODE.files.set('/seed.json', CCSEED); Object.assign(CCNODE.process.env, { DATA_DIR: '/data', WEB_BASE: base, WEB_SCHEME: here.protocol, WEB_ROOM: REMOTE });
    CCENGINE(); if (!kept) setTimeout(() => window.toast?.('This browser isn’t keeping files. New questions and reports are gone when you close it.'), 1500);
  })();

  /* ---------- the teacher's tab: rooms that phones come into ---------- */
  const rooms = new Map(); // 'game' and 'remote'
  function openRoom(kind, id) {
    if (rooms.get(kind)?.id === id) return; closeRoom(kind); const mine = { id, peer: null, wait: 1500, lines: new Set() }, on = () => rooms.get(kind) === mine; rooms.set(kind, mine);
    const again = () => { if (!on()) return; clearTimeout(mine.redo); mine.redo = setTimeout(() => { if (!on()) return; const p = mine.peer; if (!p || p.destroyed) dial(); else if (p.disconnected) p.reconnect(); }, mine.wait); mine.wait = Math.min(15e3, mine.wait * 1.5); };
    const dial = () => {
      if (!window.Peer || !window.RTCPeerConnection) return chip('This browser can’t open a room for phones. Use Chrome or Edge.');
      const p = mine.peer = new Peer(roomId(id), { debug: 0 });
      p.on('open', () => { if (on()) { mine.wait = 1500; mine.open = true; chip(''); } });
      p.on('connection', c => { if (on()) line(c); else c.close(); });
      p.on('disconnected', () => { if (on()) { if (!mine.lines.size) chip('Connecting to the internet…'); again(); } });
      p.on('error', e => { if (!on()) return; if (e.type === 'unavailable-id') { chip('Opening the room for phones…'); p.destroy(); again(); } else if (['network', 'server-error', 'socket-error', 'socket-closed'].includes(e.type)) { chip('No internet, so phones can’t join yet. Trying again…'); again(); } });
    };
    const line = c => { // one phone
      const no = ++phoneNo, streams = new Map(), say = m => { try { if (c.open) c.send(m); } catch { /* it has gone */ } }; let heard = Date.now();
      const gone = () => { clearInterval(watch); mine.lines.delete(c); for (const s of streams.values()) s.close(); streams.clear(); };
      const watch = setInterval(() => { if (Date.now() - heard > 25e3) { gone(); c.close(); } }, 5000); mine.lines.add(c);
      c.on('data', async m => {
        heard = Date.now(); if (m?.t === 'hi') return say({ t: 'hi' });
        if (m?.t === 'shut') { streams.get(m.i)?.close(); return streams.delete(m.i); }
        if (!m || typeof m.path !== 'string' || !/^\/(api\/(info|join|me|answer|cheer|power|pair|unpair|remote|desk\/[a-z]+)$|events\/play\?|media\/)/.test(m.path)) return;
        const q = { method: m.method === 'POST' ? 'POST' : 'GET', path: m.path, headers: { 'content-type': 'application/json' }, body: typeof m.body === 'string' ? m.body.slice(0, 5000) : '' };
        if (m.t === 'open') { if (streams.size > 3) return; const { res } = engine(q, no, (x, out) => { if (x === null) { streams.delete(m.i); say({ t: 'end', i: m.i, status: out.status, body: out.body.toString() }); } else say({ t: 'ev', i: m.i, d: String(x) }); }); if (!res.over) streams.set(m.i, res); return; }
        if (m.t !== 'ask') return; const r = await engine(q, no).done, type = r.head['content-type'];
        say({ t: 'res', i: m.i, status: r.status, type, body: /json|text/.test(type) ? r.body.toString() : new Uint8Array(r.body).buffer });
      });
      c.on('close', gone); c.on('error', gone);
    };
    dial();
  }
  function closeRoom(kind) { const r = rooms.get(kind); rooms.delete(kind); if (!r) return; chip(''); clearTimeout(r.redo); if (r.peer) setTimeout(() => r.peer.destroy(), 1200); } // the last words still go out
  let lamp = null; // the big screen's computer stays awake during a game
  const awake = async on => { try { if (on && !lamp && !document.hidden) { lamp = await navigator.wakeLock.request('screen'); lamp.addEventListener('release', () => { lamp = null; }); } else if (!on) await lamp?.release(); } catch { /* it may sleep */ } };
  let gameOn = false; const watchGame = d => { try { const v = JSON.parse(d); gameOn = v.phase !== 'none'; if (gameOn) openRoom('game', v.code); else closeRoom('game'); awake(gameOn); } catch { /* not a view of the game */ } };
  if (HOST) { addEventListener('beforeunload', e => { if (gameOn && rooms.get('game')?.lines.size) e.preventDefault(); }); document.addEventListener('visibilitychange', () => { if (!document.hidden) awake(gameOn); }); }
  // What the teacher's own windows use. The command center and the reports borrow it from the big screen's tab.
  const calls = {
    async call({ method, path, headers, body }) { await ready; const r = await engine({ method, path, headers, body }, 0).done; if (path === '/api/pairing/invite' && r.status === 200) openRoom('remote', `r-${REMOTE}`); return { status: r.status, type: r.head['content-type'], body: r.body }; },
    async open(path, onChunk) { await ready; return engine({ path }, 0, onChunk).res; }, media: f => CCNODE.mediaUrl(f),
  };
  const teacher = () => { if (HOST) return calls; try { return window.opener && !window.opener.closed ? window.opener.CCWEB?.calls ?? null : null; } catch { return null; } };
  if (SIDE && !teacher()) stopWith('Open this from the big screen', 'This window works together with the big screen. Close it, then use the button on the big screen.', '<a class="btn" href="host.html">Go to the big screen</a>');

  /* ---------- phones: a line to the teacher's tab ---------- */
  const net = { room: '', link: null, peer: null, conn: null, n: 0, asks: new Map(), wires: new Map(), heard: 0, none: 0 }, fail = (text, status = 503) => Object.assign(new Error(text), { status }), code6 = s => (/^\d{6}$/.test(String(s ?? '').trim()) ? String(s).trim() : '');
  if (ROLE === 'play') net.room = code6(new URLSearchParams(location.search).get('c')) || code6(keep.get('ccp-room'));
  if (ROLE === 'remote') { const [k, r] = location.hash.slice(1).split('.'); if (k && /^[a-z0-9]{10}$/.test(r)) { keep.set('ccr-room', r); history.replaceState(null, '', `${location.pathname}#${k}`); } const at = keep.get('ccr-room') || r; net.room = at ? `r-${at}` : ''; }
  const sleepLock = async () => { try { if (net.wires.size && !document.hidden && !lamp) { lamp = await navigator.wakeLock.request('screen'); lamp.addEventListener('release', () => { lamp = null; }); } } catch { /* it may sleep */ } };
  function unlink() { const p = net.peer; net.link = net.peer = net.conn = null; p?.destroy(); for (const a of net.asks.values()) a.no(fail('The connection dropped. Try again.')); net.asks.clear(); for (const w of [...net.wires.values()]) w.lost(); net.wires.clear(); }
  function link(room) {
    if (net.link && net.room === room) return net.link; if (net.link) unlink(); net.room = room;
    if (!window.Peer || !window.RTCPeerConnection) return Promise.reject(fail('This browser can’t join. Try Chrome or Safari.'));
    const made = net.link = new Promise((ok, no) => {
      const p = net.peer = new Peer({ debug: 0 }); let met = false; const stop = e => { clearTimeout(late); no(e); if (net.peer === p) unlink(); };
      const why = () => fail(met ? 'This device found the internet but couldn’t reach the big screen. Turn off any VPN, or use the same Wi-Fi as the big screen, then try again.' : 'Can’t reach the game. Check your internet connection.'), late = setTimeout(() => stop(why()), 20e3);
      p.on('open', () => {
        if (net.peer !== p) return; met = true; const c = p.connect(roomId(room), { reliable: true });
        c.on('open', () => { if (net.peer !== p) return; clearTimeout(late); net.conn = c; net.heard = Date.now(); net.none = 0; if (ROLE === 'play') keep.set('ccp-room', room); ok(c); });
        c.on('data', m => {
          if (net.conn !== c) return; net.heard = Date.now();
          if (m.t === 'ev') net.wires.get(m.i)?.chunk(m.d); else if (m.t === 'end') { const w = net.wires.get(m.i); net.wires.delete(m.i); w?.lost(m.status, m.body); }
          else if (m.t === 'res') { const a = net.asks.get(m.i); net.asks.delete(m.i); a?.ok(new Response(m.body, { status: m.status, headers: { 'content-type': m.type ?? 'application/json' } })); }
        });
        c.on('close', () => stop(fail('The connection dropped. Try again.'))); c.on('error', () => stop(fail('The connection dropped. Try again.')));
      });
      p.on('error', e => { if (net.conn && net.peer === p) return; if (e.type === 'peer-unavailable') { net.none ||= Date.now(); stop(fail('That game code isn’t right. Check the big screen.', 404)); } else stop(why()); });
    });
    made.catch(() => {}); return made;
  }
  async function far(room, wait) { // the first go at a new network sometimes fails, so it tries once more by itself
    const slow = net.conn ? 0 : setTimeout(() => chip('Connecting to the big screen…'), 2500); try { return await link(room).catch(e => { if (e.status === 404) throw e; return link(room); }); } finally { if (slow) { clearTimeout(slow); chip(''); } }
  }
  async function ask(room, path, method, body, ms = 15e3) { const c = await far(room); return new Promise((ok, no) => { const i = ++net.n, t = setTimeout(() => { net.asks.delete(i); no(fail('The big screen didn’t answer. Try again.')); }, ms), end = f => v => { clearTimeout(t); f(v); }; net.asks.set(i, { ok: end(ok), no: end(no) }); c.send({ t: 'ask', i, path, method, body }); }); }
  const wire = (c, w, path, method, body) => { const i = ++net.n; net.wires.set(i, w); c.send({ t: 'open', i, path, method, body }); sleepLock(); return i; };
  const lostGame = () => net.none && Date.now() - net.none > 40e3; // the big screen has really gone
  if (FAR) {
    let beat = Date.now(); const hi = () => { if (net.conn?.open) net.conn.send({ t: 'hi' }); };
    setInterval(() => { const t = Date.now(), slept = t - beat > 9e3; beat = t; if (!net.conn) return; if (slept) net.heard = t - 8000; if (t - net.heard > 14e3) return unlink(); hi(); }, 4000);
    document.addEventListener('visibilitychange', () => { sleepLock(); if (document.hidden || !net.conn) return; const c = net.conn, t = Date.now(); hi(); setTimeout(() => { if (net.conn === c && net.heard < t) unlink(); }, 3500); });
    if (net.room) link(net.room); // connect while they choose a name
  }

  /* ---------- what the pages see ---------- */
  window.fetch = async (what, o = {}) => {
    const path = typeof what === 'string' ? what : what.url; if (!path.startsWith('/api/')) return realFetch(what, o);
    const method = o.method ?? 'GET';
    if (!FAR) { const t = teacher(); if (!t) return bad('The big screen was closed. Open it again.'); const r = await t.call({ method, path, headers: o.headers, body: o.body }); return new Response(r.body, { status: r.status, headers: { 'content-type': r.type } }); }
    const sent = typeof o.body === 'string' ? JSON.parse(o.body) : {}, room = 'code' in sent ? code6(sent.code) : net.room;
    if (!room) return bad('code' in sent ? 'That game code isn’t right. Check the big screen.' : 'Join a game first.', 'code' in sent ? 400 : 410);
    try {
      if (path !== '/api/remote') return await ask(room, path, method, o.body);
      const c = await far(room); return await new Promise((ok, no) => { // the remote reads one long answer
        let ctl, i; const enc = new TextEncoder(), close = () => { try { ctl?.close(); } catch { /* closed already */ } };
        const w = { chunk(d) { if (!ctl) ok(new Response(new ReadableStream({ start(x) { ctl = x; }, cancel() { net.conn?.send({ t: 'shut', i }); net.wires.delete(i); } }))); try { ctl.enqueue(enc.encode(d)); } catch { /* the page stopped reading */ } }, lost(status, body) { if (ctl) close(); else if (status) ok(new Response(body, { status })); else no(fail('The connection dropped.')); } };
        i = wire(c, w, path, method, o.body); o.signal?.addEventListener('abort', () => { net.wires.delete(i); close(); });
      });
    } catch (e) { return bad(e.message, lostGame() && (path === '/api/me' || path === '/api/remote') ? 410 : e.status); }
  };
  class Stream extends EventTarget {
    constructor(path) { super(); if (!path.startsWith('/events/')) return new RealES(path); this.path = path; this.readyState = 0; this.go(); }
    chunk(d) { if (this.shut) return; if (this.readyState === 0) { this.readyState = 1; this.dispatchEvent(new Event('open')); } frames(d, (ev, data) => { const e = new MessageEvent(ev, { data }); if (HOST && ev === 'message') watchGame(data); this.dispatchEvent(e); if (ev === 'message') this.onmessage?.(e); }); }
    async go() {
      if (!FAR) {
        const t = teacher(); if (!t) return; this.res = await t.open(this.path, x => { if (x === null) return; const d = String(x); setTimeout(() => this.chunk(d)); }); if (HOST) return;
        const end = () => { clearInterval(eye); this.res?.close(); }, eye = setInterval(() => { if (teacher() === t) return; end(); if (teacher()) this.go(); else { this.onerror?.(new Event('error')); this.go2(); } }, 1500); addEventListener('pagehide', end, { once: true }); return;
      }
      if (!net.room) return setTimeout(() => this.lost(410)); try { const c = await far(net.room); if (!this.shut) this.i = wire(c, this, this.path); } catch { this.lost(); }
    }
    go2() { const t = setInterval(() => { if (!teacher()) return; clearInterval(t); this.go(); }, 1500); } // the big screen was reloaded
    lost() { if (this.shut) return; this.shut = true; this.readyState = 2; this.onerror?.(new Event('error')); }
    close() { this.shut = true; this.readyState = 2; this.res?.close(); if (this.i) { net.wires.delete(this.i); if (net.conn?.open) net.conn.send({ t: 'shut', i: this.i }); } }
  }
  window.EventSource = Stream;
  // The address of a picture or sound. The samples are on the website. A teacher's own come from the teacher's tab.
  const got = new Map(), BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  window.mediaSrc = f => {
    if (/^sample-/.test(f)) return `media/${f}`; if (!FAR) return teacher()?.media(f) ?? BLANK; if (got.has(f)) return got.get(f);
    const hold = `${BLANK}#${f}`; got.set(f, hold); ask(net.room, `/media/${f}`, 'GET', undefined, 90e3).then(async r => { if (!r.ok) throw 0; const u = URL.createObjectURL(await r.blob()); got.set(f, u); document.querySelectorAll('img').forEach(i => { if (i.getAttribute('src') === hold) i.src = u; }); }).catch(() => got.delete(f)); return hold;
  };
  return { calls: HOST ? calls : null, net, rooms };
})();
