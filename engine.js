/* The game's engine. It runs in the teacher's own browser tab. */
const CCSEED = "[\n {\n  \"name\": \"School life (warm-up)\",\n  \"text\": \"Name something students forget to bring to school\\n[zh: 說出學生常常忘記帶到學校的東西]\\nHomework / assignment / 作業 / 功課 / 作业 / takdang aralin / asaynment / tarea / deberes / 宿題 - 32\\nPencil / pen / ballpen / 鉛筆 / 铅笔 / 筆 / 笔 / lapis / bolpen / lápiz / bolígrafo / えんぴつ / ペン - 25\\nBooks / textbook / notebook / 課本 / 书 / 書 / 筆記本 / libro / kwaderno / cuaderno / 本 / 教科書 / ノート - 16\\nLunch / food / baon / 午餐 / 便當 / 食物 / tanghalian / pagkain / almuerzo / comida / お弁当 / 昼ごはん - 11\\nWater bottle / water / 水壺 / 水瓶 / 水杯 / 水 / tubig / botella de agua / agua / 水筒 - 8\\nID / id card / 學生證 / 学生证 / 證件 / carnet / identificación / 学生証 - 5\\n\\nName a reason someone is late for class\\n[zh: 說出一個上課遲到的原因]\\nWoke up late / overslept / slept in / 睡過頭 / 晚起 / 睡过头 / 起晚了 / tinanghali ng gising / late nagising / se quedó dormido / me quedé dormido / 寝坊 - 38\\nTraffic / 塞車 / 堵車 / 堵车 / 交通 / trapik / tráfico / 渋滞 - 25\\nMissed the bus / missed ride / 錯過公車 / 沒趕上公車 / 错过公交车 / naiwan ng bus / perdió el autobús / perdí el autobús / バスに乗り遅れた - 14\\nBad weather / rain / 下雨 / 天氣不好 / 天气不好 / ulan / masamang panahon / lluvia / mal tiempo / 雨 / 悪天候 - 10\\nSlow breakfast / eating / 吃早餐 / 早餐 / almusal / kumakain / desayuno / 朝ごはん - 7\\n\\nName something you find in a classroom\\n[zh: 說出教室裡會有的東西]\\nDesk / table / 桌子 / 書桌 / 课桌 / mesa / escritorio / 机 - 28\\nChair / seat / 椅子 / silya / upuan / silla / いす - 22\\nBoard / whiteboard / blackboard / 白板 / 黑板 / pisara / pizarra / 黒板 / ホワイトボード - 20\\nBooks / 書 / 书 / 課本 / libro / aklat / 本 - 12\\nTeacher / 老師 / 老师 / guro / titser / maestro / maestra / profesor / 先生 - 9\\nClock / 時鐘 / 时钟 / orasan / relo / reloj / 時計 - 5\\n\\nName a subject students find difficult\\n[zh: 說出一個學生覺得很難的科目]\\nMath / mathematics / algebra / 數學 / 数学 / matematika / matemáticas / 算数 - 45\\nScience / physics / chemistry / 自然 / 科學 / 科学 / 物理 / 化學 / 化学 / agham / siyensya / ciencias / 理科 - 24\\nEnglish / grammar / 英文 / 英語 / 英语 / 文法 / ingles / inglés - 13\\nHistory / social studies / 歷史 / 历史 / 社會 / 社会 / kasaysayan / araling panlipunan / historia / 歴史 - 9\\nForeign language / 外語 / 外语 / banyagang wika / idioma extranjero / 外国語 - 5\\n\\nName something people do during break time\\n[zh: 說出下課時間大家會做的事]\\nEat / snack / 吃東西 / 吃点心 / 吃點心 / 吃东西 / kumain / meryenda / comer / 食べる / おやつ - 36\\nTalk with friends / chat / 聊天 / 跟朋友說話 / makipagkwentuhan / makipag-usap / hablar con amigos / charlar / おしゃべり / 話す - 24\\nPlay / games / 玩 / 玩遊戲 / 玩游戏 / 遊戲 / maglaro / laro / jugar / juegos / 遊ぶ - 17\\nUse phone / scroll / 玩手機 / 滑手機 / 玩手机 / 手機 / magcellphone / usar el teléfono / celular / スマホ - 11\\nGo to the restroom / toilet / bathroom / cr / 上廁所 / 上厕所 / 廁所 / magbanyo / banyo / ir al baño / baño / トイレ - 7\\n\\nName something that distracts students\\n[zh: 說出會讓學生分心的事物]\\nPhone / cellphone / social media / 手機 / 手机 / 社群媒體 / telepono / selpon / teléfono / celular / スマホ / 携帯 - 42\\nFriends / classmates / talking / 朋友 / 同學 / 同学 / 聊天 / kaibigan / kaklase / amigos / compañeros / 友達 - 24\\nNoise / 噪音 / 吵 / ingay / ruido / 騒音 / うるさい - 14\\nGames / video games / 遊戲 / 游戏 / 電動 / laro / videojuegos / juegos / ゲーム - 10\\nHunger / hungry / 肚子餓 / 肚子饿 / 餓 / gutom / hambre / お腹すいた / 空腹 - 6\"\n },\n {\n  \"name\": \"Science review\",\n  \"text\": \"Name a planet in our solar system\\n[zh: 說出太陽系中的一顆行星]\\nMars / 火星 / marte - 24\\nJupiter / 木星 / hupiter / júpiter - 19\\nSaturn / 土星 / saturno - 17\\nEarth / 地球 / mundo / daigdig / lupa / tierra - 14\\nVenus / 金星 / benus - 10\\nMercury / 水星 / merkuryo / mercurio - 7\\nNeptune / 海王星 / neptuno - 5\\nUranus / 天王星 / urano - 4\\n\\nName a part of a plant\\n[zh: 說出植物的一個部位]\\nLeaf / leaves / 葉子 / 叶子 / 葉 / dahon / hoja / はっぱ - 27\\nRoot / 根 / 樹根 / ugat / raíz / raíces / ねっこ - 24\\nStem / 莖 / 茎 / tangkay / tallo / くき - 20\\nFlower / 花 / bulaklak / flor - 16\\nSeed / 種子 / 种子 / buto / binhi / semilla / たね - 8\\nFruit / 果實 / 果实 / 水果 / 果実 / prutas / bunga / fruta / くだもの - 5\\n\\nName an organ in the human body\\n[zh: 說出人體的一個器官]\\nHeart / 心臟 / 心脏 / 心臓 / puso / corazón / しんぞう - 29\\nBrain / 腦 / 大腦 / 大脑 / 脳 / utak / cerebro - 23\\nLungs / lung / 肺 / baga / pulmón / pulmones - 18\\nStomach / 胃 / 肚子 / tiyan / sikmura / estómago - 12\\nLiver / 肝 / 肝臟 / 肝脏 / 肝臓 / atay / hígado - 8\\nKidney / 腎 / 腎臟 / 肾 / 肾脏 / 腎臓 / bato / riñón / riñones - 6\\nSkin / 皮膚 / 皮肤 / balat / piel - 4\\n\\nName a renewable source of energy\\n[zh: 說出一種再生能源]\\nSun / solar / 太陽能 / 太阳能 / 太陽 / araw / sol / energía solar / 太陽光 - 36\\nWind / 風力 / 风力 / 風 / 风 / 風能 / hangin / viento / eólica - 27\\nWater / hydro / hydropower / hydroelectric / 水力 / 水 / tubig / agua / hidroeléctrica - 20\\nGeothermal / 地熱 / 地热 / heotermal / geotérmica - 10\\nBiomass / 生質能 / 生物質 / 生物质 / biomasa / バイオマス - 7\\n\\nName a stage of the water cycle\\n[zh: 說出水循環的一個階段]\\nEvaporation / 蒸發 / 蒸发 / 蒸発 / ebaporasyon / pagsingaw / evaporación - 32\\nCondensation / 凝結 / 凝结 / 凝縮 / kondensasyon / condensación - 27\\nPrecipitation / rain / 降水 / 下雨 / 降雨 / 雨 / ulan / presipitasyon / precipitación / lluvia - 25\\nCollection / runoff / 匯集 / 集水 / 径流 / 逕流 / koleksyon / recolección / escorrentía - 10\\nTranspiration / 蒸散 / 蒸騰 / 蒸腾 / transpirasyon / transpiración - 6\\n\\nName one of the five basic senses\\n[zh: 說出五種基本感官中的一種]\\nSight / seeing / vision / 視覺 / 视觉 / 視覚 / 看 / paningin / vista / ver - 27\\nHearing / 聽覺 / 听觉 / 聴覚 / 聽 / pandinig / oído / audición - 23\\nSmell / 嗅覺 / 嗅觉 / 嗅覚 / 聞 / pang-amoy / olfato - 19\\nTaste / 味覺 / 味觉 / 味覚 / 嚐 / panlasa / gusto - 17\\nTouch / feeling / 觸覺 / 触觉 / 触覚 / 摸 / pandama / tacto - 14\\n\\nName a natural disaster\\n[zh: 說出一種天然災害]\\nEarthquake / 地震 / lindol / terremoto - 27\\nTyphoon / hurricane / cyclone / 颱風 / 台风 / 台風 / bagyo / tifón / huracán - 24\\nFlood / 水災 / 洪水 / 水灾 / 淹水 / baha / inundación - 18\\nVolcanic eruption / volcano / 火山爆發 / 火山爆发 / 火山 / 噴火 / pagputok ng bulkan / bulkan / erupción volcánica / volcán - 13\\nTornado / 龍捲風 / 龙卷风 / 竜巻 / buhawi - 9\\nTsunami / 海嘯 / 海啸 / 津波 - 6\\nDrought / 乾旱 / 旱災 / 干旱 / 干ばつ / tagtuyot / sequía - 3\"\n },\n {\n  \"name\": \"Look and listen (samples)\",\n  \"text\": \"Name something you see in this picture\\n[picture: sample-beach.webp]\\n[zh: 說出你在這張圖片中看到的東西]\\nSun / 太陽 / 太阳 / araw / sol / たいよう - 28\\nBoat / sailboat / ship / 船 / 帆船 / bangka / barco / ふね - 22\\nPalm tree / tree / coconut tree / 椰子樹 / 椰子树 / 樹 / 树 / puno / niyog / palmera / árbol / ヤシの木 / 木 - 18\\nCrab / 螃蟹 / alimango / cangrejo / カニ - 12\\nUmbrella / parasol / 雨傘 / 陽傘 / 阳伞 / payong / sombrilla / paraguas / 傘 / かさ - 10\\nBall / beach ball / 球 / bola / pelota / ボール - 6\\nStarfish / 海星 / isdang-bituin / estrella de mar / ヒトデ - 4\\n\\nWhat can you hear in this recording?\\n[sound: sample-storm-12s.wav]\\n[zh: 你在這段錄音中聽到什麼？]\\nRain / 雨 / 下雨 / ulan / lluvia / あめ - 40\\nThunder / 雷 / 打雷 / kulog / trueno / かみなり - 30\\nBird / birds singing / 鳥 / 鸟 / 小鳥 / ibon / pájaro / とり - 20\\nBell / 鐘 / 钟 / 鈴 / kampana / campana / 鐘の音 / ベル - 10\\n\\nName a shape you see\\n[picture: sample-shapes.webp]\\n[zh: 說出你看到的一種形狀]\\nCircle / 圓形 / 圆形 / 圓 / bilog / círculo / 円 / 丸 - 28\\nSquare / 正方形 / parisukat / cuadrado / 四角 - 24\\nTriangle / 三角形 / tatsulok / triángulo / 三角 - 20\\nStar / 星星 / 星形 / bituin / estrella / 星 - 14\\nHeart / 心形 / 愛心 / 爱心 / puso / corazón / ハート - 9\\nHexagon / 六邊形 / 六边形 / heksagono / hexágono / 六角形 - 5\\n\\nName a fruit in this picture\\n[picture: sample-fruit.webp]\\n[zh: 說出這張圖片中的一種水果]\\nApple / 蘋果 / 苹果 / mansanas / manzana / りんご / リンゴ - 28\\nBanana / 香蕉 / saging / plátano / バナナ - 24\\nOrange / 橘子 / 柳橙 / 橙子 / dalandan / naranja / オレンジ - 18\\nGrapes / 葡萄 / ubas / uvas / ぶどう / ブドウ - 14\\nWatermelon / 西瓜 / pakwan / sandía / すいか / スイカ - 10\\nPear / 梨子 / 梨 / peras / pera / なし - 6\"\n }\n]";
function CCENGINE() {
const { Buffer, process, setTimeout, setInterval, parts: PARTS } = CCNODE, made = {}, defs = {
"server": function (module, exports, require, __dirname) {
'use strict';
// Class Clash Live. The big screen runs on this computer; players join from phones on the same Wi-Fi.
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto');
const G = require('./game'), { qr } = require('./qr'), { parse, unparse, match } = require('./public/key');
const { translateSet, questionsZh, noZh } = require('./translate'), { report } = require('./report');
const { read, open: inZip, windows, CantRead } = require('./reader'), { findAll, pair } = require('./importer'), L = require('./season');
let PORT = Number(process.env.PORT) || 3200;
const DATA = process.env.DATA_DIR || path.join(__dirname, 'data'), SETS = path.join(DATA, 'sets.json');
const OPENING = process.env.READY_MS ? [+process.env.READY_MS, process.env.READY_MS * 2] : [7000, 8500], MAX_PLAYERS = 80;
fs.mkdirSync(DATA, { recursive: true });
const seed = () => JSON.parse(fs.readFileSync(path.join(__dirname, 'seed.json'), 'utf8'));
let sets;
try { sets = JSON.parse(fs.readFileSync(SETS, 'utf8')); }
catch (e) { if (e.code !== 'ENOENT') { console.error('sets.json could not be read, so it was set aside as sets.json.bad.'); fs.renameSync(SETS, SETS + '.bad'); } sets = seed(); }
// Pictures and sounds that teachers add live in the data folder. The samples come with the game.
const MEDIA = path.join(DATA, 'media'), SAMPLES = path.join(__dirname, 'samples'); fs.mkdirSync(MEDIA, { recursive: true });
const KINDS = { webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', mp3: 'audio/mpeg', m4a: 'audio/mp4', wav: 'audio/wav', ogg: 'audio/ogg', webm: 'audio/webm' };
const MUSIC = path.join(DATA, 'music.json'); let music = []; try { music = JSON.parse(fs.readFileSync(MUSIC, 'utf8')).filter(m => typeof m?.f === 'string' && typeof m.name === 'string'); } catch { /* none yet */ }
const writeMusic = () => { fs.writeFileSync(MUSIC + '.tmp', JSON.stringify(music, null, 1)); fs.renameSync(MUSIC + '.tmp', MUSIC); };
const kindOf = n => (/\.(webp|jpe?g|jfif|png|gif|bmp|hei[cf]|avif|tiff?|svg)$/i.test(n) ? 'picture' : /\.(mp3|m4a|wav|og[ga]|opus|aac|flac|wma|aiff?|mp4|mov|webm|mkv|avi|m4v)$/i.test(n) ? 'sound' : '');
const saveSets = () => { fs.writeFileSync(SETS + '.tmp', JSON.stringify(sets, null, 1)); fs.renameSync(SETS + '.tmp', SETS); };
// People who had the game before pictures and sounds get that sample set once, next to their own.
const NEWS = path.join(DATA, 'samples-added'); if (!fs.existsSync(NEWS)) { const have = JSON.stringify(sets); sets.push(...seed().filter(s => s.text.includes('sample-') && !have.includes('sample-'))); saveSets(); fs.writeFileSync(NEWS, '1'); }

// Class reports stay in this computer's data folder. The newest 40 are kept.
const REPORTS = path.join(DATA, 'reports.json');
let reports = []; try { reports = JSON.parse(fs.readFileSync(REPORTS, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') { console.error('reports.json could not be read, so it was set aside as reports.json.bad.'); try { fs.renameSync(REPORTS, REPORTS + '.bad'); } catch { /* nothing to set aside */ } } }
const writeReports = () => { listMisses(); fs.writeFileSync(REPORTS + '.tmp', JSON.stringify(reports)); fs.renameSync(REPORTS + '.tmp', REPORTS); };
// Games with something worth playing again, newest first.
let misses = []; const listMisses = () => { misses = reports.map(r => ({ id: r.id, at: r.at, set: r.set, n: L.missed(r).length })).filter(r => r.n).slice(0, 8); }; listMisses();
// Class leagues also stay in this computer's data folder.
const LEAGUES = path.join(DATA, 'leagues.json');
let leagues = []; try { leagues = JSON.parse(fs.readFileSync(LEAGUES, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') { console.error('leagues.json could not be read, so it was set aside as leagues.json.bad.'); try { fs.renameSync(LEAGUES, LEAGUES + '.bad'); } catch { /* nothing to set aside */ } } }
let levels = null; // each league player's level, for the frame around their avatar
const look = p => { const l = leagues.find(l => l.id === g.league); if (!l) return p.avatar; if (levels?.id !== l.id) levels = { id: l.id, of: new Map(L.table(l.games).map(e => [L.key(e.name), e.level])) }; const v = levels.of.get(L.key(p.name)); return v ? `${p.avatar}+${v}` : p.avatar; };
const writeLeagues = () => { levels = null; fs.writeFileSync(LEAGUES + '.tmp', JSON.stringify(leagues)); fs.renameSync(LEAGUES + '.tmp', LEAGUES); };
const league = id => { const l = leagues.find(l => l.id === id); if (!l) throw new Oops('That league isn’t here any more.'); return l; };
const leagueName = b => { const n = String(b.name ?? '').replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 40); if (!n) throw new Oops('Type a name for the league.'); if (leagues.some(l => l.id !== b.id && L.key(l.name) === L.key(n))) throw new Oops('Another league already has that name.'); return n; };
// A finished game goes into its league once. The same call puts right a game that changed afterwards.
function saveLeague() {
  const l = leagues.find(l => l.id === g.league); if (!l) return; try { const e = L.entry(g, Date.now()); if (!e) return; L.add(l, e); writeLeagues(); const v = L.view(l); g.leagued = { id: l.id, name: l.name, season: l.season, table: new Map(v.table.map(e => [L.key(e.name), e])) }; } catch (e) { console.error('The league could not be saved.', e); }
}
// What a player sees about their own season. Nobody's phone shows anyone else's place.
const mySeason = p => { const e = g.leagued?.table.get(L.key(p.name)); if (!e) return null; const next = L.LEVELS[e.level + 1]; return { league: g.leagued.name, season: g.leagued.season, pos: e.pos, of: g.leagued.table.size, pts: e.pts, gain: e.gain ?? 0, level: e.level, up: !!e.up, next: next ? { name: next[0], left: next[1] - e.pts } : null, fresh: e.fresh ?? [], streak: e.streak }; };
function saveReport() { if (!g || g.reported) return; try { const r = report(g, g.setName, Date.now()); if (!r) return; g.reported = true; reports = [r, ...reports].slice(0, 40); writeReports(); } catch (e) { console.error('The class report could not be saved.', e); } }

class Oops extends Error { constructor(m, status = 400) { super(m); this.status = status; } }
let g = null, timer = null, setId = 0;
const hosts = new Set(), phones = new Map(); // player id -> open stream
// The teacher's controls: the command center on this computer, and phones paired with a code that works once.
const desks = new Set(), remotes = new Map(); let invite = null, snd = null, wall = {}; // remotes: token -> { id, name, stream }
const PAIR_MS = 180000, MAX_REMOTES = 3;
const remote = t => { const r = typeof t === 'string' && remotes.get(t); if (!r) throw new Oops('This phone isn’t paired any more. Scan a new code in the command center.', 410); return r; };
const cue = c => { for (const r of hosts) r.write(`event: cue\ndata: ${JSON.stringify(c)}\n\n`); return hosts.size > 0; };
const player = t => { const p = g && [...g.players.values()].find(p => p.token === t); if (!p) throw new Oops('Please join the game again.', 410); return p; };

/* ---- what each screen is told ---- */
const PAGES = { '/': 'play.html', '/host': 'host.html', '/key': 'desk.html', '/remote': 'desk.html', '/desk.js': 'desk.js', '/desk.css': 'desk.css', '/style.css': 'style.css', '/host.js': 'host.js', '/play.js': 'play.js', '/avatars.js': 'avatars.js', '/key.js': 'key.js', '/logo.js': 'logo.js', '/sound.js': 'sound.js', '/fx.js': 'fx.js', '/fit.js': 'fit.js', '/opening.js': 'opening.js', '/legal': 'legal.html', '/legal.js': 'legal.js', '/report': 'report.html', '/report.js': 'report-page.js', '/badges.js': 'badges.js', '/arena.js': 'arena.js', '/score.js': 'score.js', '/wipe.js': 'wipe.js', '/trailer.js': 'trailer.js', '/template': 'template.xlsx' };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' };
function urls() { return [process.env.WEB_BASE];
  const rank = n => (/virtual|vethernet|vmware|docker|wsl|hyper-v|tailscale|zerotier|bluetooth|vpn/i.test(n) ? 2 : /^(en|wi-?fi|wlan|ethernet|eth|乙太|無線)/i.test(n) ? 0 : 1);
  const all = Object.entries(os.networkInterfaces()).flatMap(([n, l]) => l.filter(a => a.family === 'IPv4' && !a.internal && !a.address.startsWith('169.254.')).map(a => ({ n, ip: a.address })))
    .sort((a, b) => rank(a.n) - rank(b.n) || /^(w|無線)/i.test(b.n) - /^(w|無線)/i.test(a.n));
  return (all.length ? all.map(a => a.ip) : ['localhost']).map(ip => `${ip}:${PORT}`);
}
function table() {
  const s = G.scores(g);
  return [...g.players.values()].map(p => ({ id: p.id, name: p.name, avatar: look(p), team: p.team, online: p.online, ...s.get(p.id) })).sort((a, b) => b.score - a.score || b.firsts - a.firsts || a.name.localeCompare(b.name));
}
const base = () => { const rd = G.round(g), lv = G.LEVELS[rd.lv]; return { phase: g.phase, r: g.r, total: g.rounds.filter(r => !r.duel).length, level: rd.lv + 1, mult: G.mult(rd), strikes: lv.strikes, secs: G.seconds(g), ms: g.endsAt ? Math.max(0, g.endsAt - Date.now()) : null, paused: !!g.pausedMs, opening: g.opening ?? 0, teams: g.teams, rematch: !!g.before, ...(g.phase === 'end' && { since: Date.now() - g.endedAt, show: honours() }) }; };
// Who is called up at the end, last place first. People with the same score share a place, and nobody is called up with no points.
function honours() {
  const t = table().filter(p => p.score > 0), pos = p => 1 + t.filter(o => o.score > p.score).length, team = g.teams.map((n, i) => ({ i, s: table().filter(p => p.team === i).reduce((a, p) => a + p.score, 0) })).sort((a, b) => b.s - a.s);
  return { team: team.length > 1 && team[0].s > team[1].s ? team[0] : null, places: [3, 2, 1].map(n => ({ pos: n, who: t.filter(p => pos(p) === n).map(p => ({ id: p.id, name: p.name, avatar: p.avatar, score: p.score })) })).filter(x => x.who.length) };
}
function duel() {
  const rd = G.round(g); if (!rd.duel) return null; const back = [...rd.back.values()];
  return G.duelScores(g).map((d, i) => { const p = g.players.get(d.id); return { ...d, name: p?.name ?? 'Left the game', avatar: p ? look(p) : 'ghost-5-0', team: p?.team ?? 0, online: !!p?.online, cheers: rd.cheers[i], fans: back.filter(x => x === i).length }; });
}
// The Chinese for a question: from its own set, or from our samples if this copy was saved before they had any.
const OURS = new Map(seed().flatMap(s => parse(s.text).out).map(q => [q.q, q.zh]));
const zhOf = q => q.zh ?? sets.flatMap(s => parse(s.text).out).find(x => x.q === q.q && x.zh)?.zh ?? OURS.get(q.q) ?? null;
function hostView() {
  const lib = sets.map((s, i) => { const l = parse(s.text).out; return { i, name: s.name, count: l.length, nozh: l.filter(q => noZh(q) && !OURS.get(q.q)).length }; });
  const shelf = { music, reports: reports.length, misses, leagues: leagues.map(l => ({ id: l.id, name: l.name, season: l.season, games: l.games.length })) };
  if (!g) return { phase: 'none', sets: lib, ...shelf };
  const rd = G.round(g), got = G.firsts(rd), t = table(), by = new Map(t.map(p => [p.id, p])), locks = got.map(Boolean);
  const live = rd.duel || g.phase === 'reveal' || g.phase === 'scores' || g.phase === 'end';
  return { ...base(), code: g.code, urls: urls(), qr: qr(`${process.env.WEB_SCHEME}//${urls()[0]}/?c=${g.code}`), net: g.net || 0, sets: lib, players: t, id: g.id, reported: !!g.reported, ...shelf, league: g.league ?? null, leagued: g.leagued?.id ?? null, ...(g.phase === 'end' && { gain: g.gain ?? null }), finalNext: g.phase === 'scores' && !!g.finalQ && !rd.duel && [...g.players.values()].filter(p => p.online).length > 1, duel: duel(),
    q: g.phase === 'lobby' || g.phase === 'ready' ? null : { text: rd.q.q, m: rd.q.m ?? null, a: rd.q.a.map((a, i) => ({ text: a.w[0], all: a.w, p: a.p, locked: locks[i], shown: rd.shown.includes(i) || !!(rd.duel && locks[i]),
      by: live && got[i] ? { name: 'Left the game', avatar: 'ghost-5-0', ...by.get(got[i].pid), said: got[i].text, pts: G.worth(rd, got[i]), others: rd.subs.filter(s => s.k === i).length - 1 } : null })) },
    sent: Object.fromEntries([...g.players.keys()].map(id => [id, { n: rd.subs.filter(s => s.pid === id).length, out: G.isOut(rd, id), x: G.strikes(rd, id) }])),
    feed: rd.subs.map(s => ({ ...s, name: by.get(s.pid)?.name ?? 'Left the game', first: got[s.k] === s })) };
}
// What the teacher's controls show: the same as the big screen, plus who is connected.
function deskView(far) {
  const v = hostView(), { qr: _, sets: _s, misses: _m, leagues: _l, music: _u, ...rest } = v; if (invite && invite.until < Date.now()) invite = null;
  const step = g ? `${g.id}:${g.phase}:${g.r}` : 'none';
  const rd = g?.phase === 'ready' && G.round(g), soon = rd ? { text: rd.q.q, a: rd.q.a.map(a => ({ text: a.w[0], all: a.w, p: a.p })) } : null; // the teacher can read ahead during the opening
  return { ...rest, soon, step, screens: hosts.size, snd, wall, far, remotes: [...remotes.values()].map(r => ({ id: r.id, name: r.name, on: !!r.stream })), inviting: !!invite };
}
function phoneView(p) {
  const rd = G.round(g), t = table(), i = t.findIndex(x => x.id === p.id), got = G.firsts(rd);
  const asked = !['lobby', 'ready'].includes(g.phase);
  const du = duel();
  return { ...base(), id: g.id, duel: du && { me: rd.duel.indexOf(p.id), back: rd.back.get(p.id) ?? -1, p: du.map(d => ({ name: d.name, avatar: d.avatar, team: d.team, total: d.base + d.pts })) }, me: { ...t[i], rank: 1 + t.filter(x => x.score > t[i].score).length, of: t.length }, q: asked ? rd.q.q : null, zh: asked ? rd.q.zh ?? null : null, m: asked ? rd.q.m ?? null : null, slots: rd.q.a.length, locks: asked ? got.map(Boolean) : [], lead: t[0]?.score ?? 0, ...(g.phase === 'lobby' && { crew: t.filter(x => !g.teams.length || x.team === p.team).slice(0, 40).map(x => ({ name: x.name, avatar: x.avatar })) }), teamScores: g.teams.map((_, k) => t.filter(x => x.team === k).reduce((n, x) => n + x.score, 0)), found: got.filter(Boolean).length,
    x: G.strikes(rd, p.id), out: G.isOut(rd, p.id), left: G.left(g, p.id), hint: rd.hint.get(p.id) ?? null, double: rd.double.has(p.id),
    mine: rd.subs.filter(s => s.pid === p.id).map(s => ({ text: s.text, kind: s.k < 0 ? 'miss' : got[s.k] === s ? 'first' : 'late' })), podium: g.phase === 'end' ? t.slice(0, 3).map(x => ({ name: x.name, avatar: x.avatar, score: x.score })) : null, ...(g.phase === 'end' && { mine2: mySeason(p) }) };
}
const write = (res, d) => res.write(`data: ${JSON.stringify(d)}\n\n`);
function pushHosts() { const v = hostView(); for (const r of hosts) write(r, v); pushDesks(); }
function pushDesks() { if (desks.size) { const v = deskView(false); for (const r of desks) write(r, v); } if ([...remotes.values()].some(r => r.stream)) { const v = deskView(true); for (const r of remotes.values()) if (r.stream) write(r.stream, v); } }
let clapping = false; // cheers only change the big screen, a few times a second
function pushCheers() { if (clapping) return; clapping = true; setTimeout(() => { clapping = false; pushHosts(); }, 200); }
let queued = false; // many answers in one moment become one update
function push() { if (queued) return; queued = true; setTimeout(() => { queued = false; pushHosts(); if (g) for (const [id, r] of phones) { const p = g.players.get(id); if (p) write(r, phoneView(p)); } }, 40); }

/* ---- moving through a round ---- */
function at(ms, fn) { clearTimeout(timer); g.endsAt = ms ? Date.now() + ms : 0; g.next = fn; if (ms) timer = setTimeout(fn, ms); }
function ready() { g.phase = 'ready'; g.opening = OPENING[G.round(g).duel ? 1 : 0]; at(g.opening, () => { g.phase = 'ask'; at(G.seconds(g) * 1000, reveal); push(); }); }
function finish() { clearTimeout(timer); g.phase = 'end'; g.endedAt = Date.now(); saveReport(); saveLeague(); g.gain = g.before && g.reported ? L.gain(reports.find(r => r.id === g.id)) : null; }
function reveal() { const rd = G.round(g); rd.done = true; if (rd.duel) rd.shown = rd.q.a.map((_, i) => i); g.phase = 'reveal'; g.pausedMs = 0; at(0); push(); }
// Opens the lobby. The same players can stay in for the next game.
function open(b, questions, last, name, was) {
  const old = b.keep && g ? g.players : null; saveReport(); clearTimeout(timer);
  g = G.newGame({ questions, teams: b.teams | 0, names: b.names, pace: b.pace, code: old ? g.code : String(crypto.randomInt(100000, 1000000)) });
  for (const q of [...g.rounds.map(r => r.q), last]) if (q) q.zh = zhOf(q);
  g.id = crypto.randomUUID().slice(0, 8); g.setName = name; g.finalQ = last; g.league = leagues.some(l => l.id === b.league) ? b.league : null; if (was) g.before = was;
  if (old) for (const [id, p] of old) { p.joined = 0; p.team = g.teams.length ? p.team % g.teams.length : 0; g.players.set(id, p); } else { for (const r of phones.values()) r.end(); phones.clear(); }
}
const HOST = {
  create(b) {
    if (b.from) { // Rematch the Misses, from a saved game
      const r = reports.find(r => r.id === b.from), qs = r && L.rematch(r, b.pick, sets.flatMap(s => parse(s.text).out)); if (!qs?.length) throw new Oops('There’s nothing to replay from that game.');
      return open(b, qs, null, `Rematch: ${r.set.replace(/^(Rematch: )+/, '')}`, L.before(r));
    }
    const s = sets[b.set]; if (!s) throw new Oops('Choose a question set.');
    const qs = parse(s.text).out; if (!qs.length) throw new Oops('This set has no complete questions yet.');
    for (let i = qs.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [qs[i], qs[j]] = [qs[j], qs[i]]; }
    
    // The showdown gets a question nobody has seen, so a short set gives up one round for it.
    let n = Math.min(Math.max(1, b.rounds | 0), 20, qs.length), last = null;
    if (b.final !== false && qs.length > 1) { n = Math.min(n, qs.length - 1); last = qs.slice(n).reduce((x, q) => (q.a.length > x.a.length ? q : x)); }
    setId = b.set; open(b, qs.slice(0, n), last, s.name);
  },
  net(b) { need(); if (b.i >= 0 && b.i < urls().length) g.net = b.i | 0; },
  start() { need('lobby'); if (!g.players.size) throw new Oops('Wait for at least one player to join.'); ready(); },
  go() { if (g?.phase === 'end') { g.endedAt = 0; return; } need('ready'); const f = g.next; clearTimeout(timer); f(); }, // skips the opening
  pause() {
    need('ask');
    if (g.pausedMs) { const ms = g.pausedMs; g.pausedMs = 0; at(ms, reveal); } else { const ms = Math.max(1000, g.endsAt - Date.now()); at(0); g.pausedMs = ms; }
  },
  more() { need('ask'); if (g.pausedMs) g.pausedMs += 15000; else at(Math.max(0, g.endsAt - Date.now()) + 15000, reveal); },
  stop() { need('ask'); reveal(); },
  show(b) { need('reveal'); const rd = G.round(g), left = rd.q.a.map((_, i) => i).filter(i => !rd.shown.includes(i)); if (b.all) rd.shown.push(...left); else if (b.i === undefined ? left.length : left.includes(b.i)) rd.shown.push(b.i ?? left.at(-1)); },
  scores() { need('reveal'); const rd = G.round(g); rd.shown = rd.q.a.map((_, i) => i); if (rd.duel) finish(); else g.phase = 'scores'; },
  next(b) { need('scores'); if (g.r + 1 < g.rounds.length) { g.r++; ready(); } else if (!b.skip && G.startDuel(g)) ready(); else finish(); },
  forgetall() { reports = []; writeReports(); },
  forget(b) { reports = reports.filter(r => r.id !== b.id); writeReports(); },
  accept(b) {
    need(); const s = G.accept(g, g.r, b.at, b.pid, b.k | 0); if (!s) throw new Oops('That player already has this answer.');
    // Remember the wording for next time.
    if (b.learn && b.k >= 0) { const rd = G.round(g), has = s => s && parse(s.text).out.some(q => q.q === rd.q.q), at = g.before || !has(sets[setId]) ? sets.findIndex(has) : setId, all = parse(sets[at]?.text ?? ''), q = all.out.find(q => q.q === rd.q.q), a = q?.a.find(a => a.w[0] === rd.q.a[b.k].w[0]), clean = s.text.replace(/[/／\n]/g, ' ').trim();
      if (a && !all.bad.length && match(clean, q.a) < 0) { a.w.push(clean); sets[at].text = unparse(all.out); saveSets(); } }
    if (g.phase === 'ask' && G.finished(g)) reveal();
    if (g.reported && reports.some(r => r.id === g.id)) { reports = reports.filter(r => r.id !== g.id); g.reported = false; saveReport(); } // keep the saved report in step
    if (g.leagued && leagues.some(l => l.id === g.league && l.games.some(x => x.id === g.id))) saveLeague();
  },
  kick(b) { need(); g.players.delete(b.pid); phones.get(b.pid)?.end(); phones.delete(b.pid); if (G.round(g).duel?.includes(b.pid) && ['ready', 'ask'].includes(g.phase)) reveal(); },
  newleague(b) { if (leagues.length >= 40) throw new Oops('That’s the most leagues this game can hold. Delete one first.'); const l = { id: crypto.randomUUID().slice(0, 8), name: leagueName({ name: b.name }), season: 1, games: [], past: [] }; leagues.push(l); writeLeagues(); return { id: l.id }; },
  nameleague(b) { const l = league(b.id); l.name = leagueName(b); writeLeagues(); },
  dropmusic(b) { const m = music.find(m => m.f === b.f); if (!m) throw new Oops('That music isn’t here any more.'); music = music.filter(x => x !== m); writeMusic(); try { fs.unlinkSync(path.join(MEDIA, m.f)); } catch { /* already gone */ } },
  dropleague(b) { league(b.id); leagues = leagues.filter(l => l.id !== b.id); writeLeagues(); if (g?.league === b.id) g.league = g.leagued = null; },
  dropgame(b) { const l = league(b.id); l.games = l.games.filter(x => x.id !== b.game); writeLeagues(); if (g?.id === b.game) g.leagued = null; },
  student(b) {
    const l = league(b.id); if (b.to === undefined) { L.remove(l, b.name); writeLeagues(); return; }
    const to = String(b.to).replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16), no = L.rename(l, b.name, to); if (no) throw new Oops(no === 'both' ? 'Those two played in the same game, so they can’t be the same student.' : 'Type a name first.'); writeLeagues();
  },
  crownseason(b) { const l = league(b.id); if (!L.crown(l, Date.now())) throw new Oops('Play at least one league game before you crown a champion.'); writeLeagues(); },
  quit() { clearTimeout(timer); saveReport(); g = null; for (const r of phones.values()) { write(r, { phase: 'gone' }); r.end(); } phones.clear(); },
};
function need(phase) { if (!g) throw new Oops('No game is open.'); if (phase && g.phase !== phase) throw new Oops('That step has already passed.', 409); }

// Buttons in the command center and on a paired phone. Anything the class sees or hears happens on the big screen.
const FXPADS = ['applause', 'drums', 'gasp', 'horn', 'confetti', 'eyes'];
const DESK = {
  step(b) { if (g && b.step && b.step !== `${g.id}:${g.phase}:${g.r}`) throw new Oops('That step has already passed.', 409); },
  start() { HOST.start(); }, go() { HOST.go(); }, pause() { HOST.pause(); }, more() { HOST.more(); }, stop() { HOST.stop(); }, scores() { HOST.scores(); }, accept(b) { HOST.accept(b); }, quit() { need(); HOST.quit(); },
  next(b) { HOST.next({ skip: !!b.skip }); },
  kick(b) { HOST.kick({ pid: String(b.pid) }); },
  // The big screen holds the drum roll and then turns the answer over. With no big screen open, it turns over at once.
  show(b) { need('reveal'); const i = Number.isInteger(b.i) ? b.i : undefined; if (b.all || !cue({ a: 'show', i })) HOST.show({ all: !!b.all, i }); },
  open(b) { if (g && g.phase !== 'end') throw new Oops('A game is already open.'); if (!cue({ a: g && b.keep ? 'again' : 'create' })) throw new Oops('Open the big screen on the computer first.'); },
  fx(b) { if (!FXPADS.includes(b.k)) throw new Oops('Not found.'); if (!cue({ a: 'fx', k: b.k })) throw new Oops('Open the big screen on the computer first.'); },
  sound(b) { const n = v => (Number.isFinite(v) ? Math.max(0, Math.min(100, Math.round(v))) : undefined); if (!cue({ a: 'sound', fx: n(b.fx), vol: n(b.vol), mute: typeof b.mute === 'boolean' ? b.mute : undefined })) throw new Oops('Open the big screen on the computer first.'); },
  tv(b) { if (!cue({ a: 'tv', on: !!b.on })) throw new Oops('Open the big screen on the computer first.'); },
};
// Only on this computer: showing a pairing code, and disconnecting a phone.
const PAIRING = {
  invite() { if (remotes.size >= MAX_REMOTES) throw new Oops('Three phones are paired already. Disconnect one first.'); invite = { key: crypto.randomBytes(16).toString('base64url'), until: Date.now() + PAIR_MS }; const base = urls()[g?.net || 0]; return { qr: qr(`${process.env.WEB_SCHEME}//${base}/remote.html#${invite.key}.${process.env.WEB_ROOM}`), url: base, ms: PAIR_MS }; },
  cancel() { invite = null; },
  drop(b) { for (const [t, r] of remotes) if (r.id === b.id) unpair(t); },
};
function unpair(t) { const r = remotes.get(t); remotes.delete(t); if (r?.stream) { write(r.stream, { phase: 'gone' }); r.stream.end(); } }
const hash = k => crypto.createHash('sha256').update(String(k)).digest();
const API = {
  // A phone that scanned the code gets its own pass, and the code stops working.
  pair(b, req) {
    slow(req, true); if (!invite || invite.until < Date.now() || !crypto.timingSafeEqual(hash(b.key), hash(invite.key))) { slow(req); throw new Oops('That code has expired or was already used. Get a new one in the command center.'); }
    invite = null; const t = crypto.randomBytes(24).toString('base64url'); remotes.set(t, { id: crypto.randomUUID().slice(0, 8), name: String(b.name ?? '').replace(/[^\p{L}\p{N} ]/gu, '').trim().slice(0, 20) || 'Phone', stream: null }); return { token: t };
  },
  unpair(b) { remote(b.t); unpair(b.t); return {}; },
  me(b) { player(b.t); return {}; },
  info(b, req) { if (!g || String(b.code).trim() !== g.code) { slow(req); throw new Oops('That game code isn’t right. Check the big screen.'); } const l = leagues.find(l => l.id === g.league), now = new Set([...g.players.values()].map(p => L.key(p.name))); return { teams: g.teams, names: l ? L.table(l.games).map(e => e.name).filter(n => !now.has(L.key(n))).sort((a, b) => a.localeCompare(b)) : [] }; },
  join(b, req) {
    if (!g || String(b.code).trim() !== g.code) { slow(req); throw new Oops('That game code isn’t right. Check the big screen.'); }
    if (g.players.size >= MAX_PLAYERS) throw new Oops('This game is full.');
    const name = String(b.name ?? '').replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16);
    if (!name) throw new Oops('Type your name first.');
    if ([...g.players.values()].some(p => L.key(p.name) === L.key(name))) throw new Oops('Someone already has that name. Add a letter or number.');
    const avatar = /^[a-z]{2,10}-[0-7]-\d{1,2}$/.test(b.avatar) ? b.avatar : 'fox-3-0', n = g.teams.length;
    const size = g.teams.map((_, i) => [...g.players.values()].filter(p => p.team === i).length);
    const team = !n ? 0 : Number.isInteger(b.team) && b.team >= 0 && b.team < n ? b.team : size.indexOf(Math.min(...size));
    const p = { id: crypto.randomUUID().slice(0, 8), token: crypto.randomUUID(), name, avatar, team, online: true, last: 0, joined: g.phase === 'lobby' ? 0 : ['ready', 'ask'].includes(g.phase) ? g.r : g.r + 1 };
    g.players.set(p.id, p); return { token: p.token };
  },
  answer(b) {
    const p = player(b.t), now = Date.now(); if (now - p.last < 350) return { kind: 'wait' };
    p.last = now; if (g.pausedMs) return { kind: 'paused' };
    const out = G.answer(g, p.id, b.text, now); if (G.round(g).duel && out.kind === 'miss') p.last = now + 1650; // no strikes in the showdown, just a short freeze
    if (G.finished(g)) reveal(); return out;
  },
  cheer(b) {
    const p = player(b.t), rd = G.round(g), now = Date.now(); if (!rd.duel || !['ready', 'ask'].includes(g.phase) || rd.duel.includes(p.id) || ![0, 1].includes(b.i) || now - (p.clap || 0) < 220) return {};
    p.clap = now; rd.back.set(p.id, b.i); rd.cheers[b.i]++; return {};
  },
  power(b) { const p = player(b.t); if (g.pausedMs || !G.power(g, p.id, b.p)) throw new Oops(b.p === 'shield' ? 'Shield removes a strike, and you have none.' : 'You can’t use that now.'); return {}; },
};
const tries = new Map(); // wrong codes, per phone
function slow(req, look) { const k = req.socket.remoteAddress, e = tries.get(k) ?? { n: 0, until: 0 }; if (Date.now() > e.until) { e.n = 0; e.until = Date.now() + 60000; } if (!look) e.n++; tries.set(k, e); if (e.n > 30) throw new Oops('Too many tries. Wait a minute.', 429); }

/* ---- web server ---- */
const local = req => ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress) && ['localhost', '127.0.0.1'].includes((req.headers.host || '').replace(/:\d+$/, ''));
const mustBeLocal = req => { if (!local(req)) throw new Oops('Open this on the computer that runs the game.', 403); };
const body = (req, max) => new Promise((ok, no) => { let s = ''; req.setEncoding('utf8'); req.on('data', d => { s += d; if (s.length > max) { no(new Oops('Too large.', 413)); req.destroy(); } }); req.on('end', () => { try { const v = JSON.parse(s || '{}'); ok(v && typeof v === 'object' ? v : {}); } catch { no(new Oops('Bad request.')); } }); req.on('error', no); });
function stream(req, res) { res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', 'x-accel-buffering': 'no' }); const beat = setInterval(() => res.write(':\n\n'), 15000); res.on('close', () => clearInterval(beat)); }
const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x'), p = u.pathname, json = (s, d) => { res.writeHead(s, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(d)); };
  try {
    if (req.method === 'GET' && Object.hasOwn(PAGES, p)) {
      if (['/host', '/key', '/report', '/host.js', '/key.js', '/report.js'].includes(p)) mustBeLocal(req);
      const f = PAGES[p]; res.writeHead(200, { 'content-type': TYPES[path.extname(f)] + '; charset=utf-8', 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff', 'x-frame-options': 'SAMEORIGIN', ...(f.endsWith('.xlsx') && { 'content-disposition': 'attachment; filename="Class Clash questions.xlsx"' }) });
      return res.end(fs.readFileSync(path.join(__dirname, 'public', f)));
    }
    if (p === '/events/host') { mustBeLocal(req); stream(req, res); hosts.add(res); pushDesks(); req.on('close', () => { hosts.delete(res); pushDesks(); }); return write(res, hostView()); }
    if (p === '/events/desk') { mustBeLocal(req); stream(req, res); desks.add(res); req.on('close', () => desks.delete(res)); return write(res, deskView(false)); }
    if (p === '/events/play') {
      const me = player(u.searchParams.get('t')); stream(req, res); phones.get(me.id)?.end(); phones.set(me.id, res); me.online = true;
      req.on('close', () => { if (phones.get(me.id) === res) { phones.delete(me.id); me.online = false; push(); } });
      write(res, phoneView(me)); return push();
    }
    const f = /^\/media\/([a-z0-9-]{1,60}\.([a-z0-9]{3,4}))$/i.exec(p);
    if (req.method === 'GET' && f && KINDS[f[2]]) { // names are random, and phones only learn one when its question opens
      const file = [path.join(MEDIA, f[1]), path.join(SAMPLES, f[1])].find(x => fs.existsSync(x)); if (!file) return json(404, { error: 'Not found' });
      const size = fs.statSync(file).size, r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || ''), from = r ? (r[1] ? +r[1] : Math.max(0, size - r[2])) : 0, to = r && r[1] && r[2] ? Math.min(+r[2], size - 1) : size - 1;
      if (from > to) { res.writeHead(416, { 'content-range': `bytes */${size}` }); return res.end(); }
      res.writeHead(r ? 206 : 200, { 'content-type': KINDS[f[2]], 'content-length': to - from + 1, 'accept-ranges': 'bytes', 'cache-control': 'private, max-age=86400', 'x-content-type-options': 'nosniff', ...(r && { 'content-range': `bytes ${from}-${to}/${size}` }) });
      return fs.createReadStream(file, { start: from, end: to }).on('error', () => res.destroy()).pipe(res);
    }
    if (p === '/api/reports' && req.method === 'GET') { mustBeLocal(req); return json(200, reports); }
    if (p === '/api/league' && req.method === 'GET') { mustBeLocal(req); return json(200, L.view(league(u.searchParams.get('id')))); }
    if (p === '/api/sets' && req.method === 'GET') { mustBeLocal(req); return json(200, sets); }
    if (req.method !== 'POST') return json(404, { error: 'Not found' });
    // Only our own pages may send anything.
    if (!/^application\/json/.test(req.headers['content-type'] || '') || (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host)) throw new Oops('Not allowed.', 403);
    // A paired phone sends its pass in the message, never in the address.
    if (p === '/api/remote') { const b = await body(req, 500), r = remote(b.t); stream(req, res); r.stream?.end(); r.stream = res; res.on('close', () => { if (r.stream === res) { r.stream = null; pushDesks(); } }); write(res, deskView(true)); return pushDesks(); }
    const k = /^\/api\/desk\/(\w+)$/.exec(p)?.[1];
    if (k && k !== 'step' && Object.hasOwn(DESK, k)) { const b = await body(req, 4000); if (b.t === undefined) mustBeLocal(req); else remote(b.t); if (['start', 'go', 'stop', 'show', 'scores', 'next'].includes(k)) DESK.step(b); DESK[k](b); push(); return json(200, {}); }
    const w = /^\/api\/pairing\/(\w+)$/.exec(p)?.[1];
    if (w && Object.hasOwn(PAIRING, w)) { mustBeLocal(req); const out = PAIRING[w](await body(req, 500)); push(); return json(200, out ?? {}); }
    if (p === '/api/sound') { mustBeLocal(req); const b = await body(req, 500); snd = { mute: !!b.mute, fx: +b.fx || 0, vol: +b.vol || 0 }; wall = { tv: !!b.tv, page: String(b.page ?? '').slice(0, 12), on: !!b.on }; pushDesks(); return json(200, {}); }
    if (p === '/api/sets') { mustBeLocal(req); const b = await body(req, 2e6); if (!Array.isArray(b.sets) || !b.sets.length || !b.sets.every(s => typeof s?.name === 'string' && typeof s.text === 'string')) throw new Oops('Those question sets can’t be read.'); sets = b.sets.map(s => ({ name: s.name.slice(0, 80), text: s.text })); saveSets(); pushHosts(); return json(200, {}); }
    if (p === '/api/media') {
      mustBeLocal(req); const b = await body(req, 21e6), ext = Object.hasOwn(KINDS, b.ext) && b.ext, d = Buffer.from(String(b.data ?? ''), 'base64'); if (!ext || !d.length) throw new Oops('That file type can’t be used.');
      const name = `${crypto.randomUUID().slice(0, 13)}${b.s > 0 ? `-${Math.min(600, Math.ceil(b.s))}s` : ''}.${ext}`; fs.writeFileSync(path.join(MEDIA, name), d); return json(200, { f: name });
    }
    if (p === '/api/read') { // questions in any kind of file, read on this computer
      mustBeLocal(req); const b = await body(req, 9e7), l = Array.isArray(b.files) ? b.files.slice(0, 200) : [], got = [], notes = []; if (!l.length) throw new Oops('Choose a file first.');
      const say = (n, e) => { if (!(e instanceof CantRead)) console.error(e); notes.push(`${path.basename(String(n)).slice(0, 60)}: ${e instanceof CantRead ? e.message : 'That file looks damaged, so it can’t be read.'}`); };
      let all = []; for (const f of l) { const d = Buffer.from(String(f.data ?? ''), 'base64'); let inside = null; try { inside = inZip(d); } catch { /* read() explains what is wrong */ } inside?.some(x => kindOf(x.name)) && inside.some(x => !kindOf(x.name)) ? all.push(...inside.map(x => ({ ...x, deep: 1 }))) : all.push({ name: String(f.name), get: () => d }); }
      // Pictures and sounds that arrive with a question file belong to its questions. Pictures on their own are photos of a page.
      const files = all.some(x => !kindOf(x.name)) ? all.filter(x => kindOf(x.name)) : []; if (files.length) all = all.filter(x => !kindOf(x.name));
      for (const f of all.slice(0, 20)) try { got.push(await read(f.name, f.get(), f.deep)); } catch (e) { say(f.name, e); }
      const r = got.length ? findAll(got.flatMap(x => x.parts ?? [x.text])) : { text: '', count: 0, bare: [], all: 0, want: [] }, media = [], qs = parse(r.text).out;
      if (got.length) { const { out, left } = pair(r.want, r.text, files.map(f => f.name)); let size = 0;
        for (const { i, q } of out) try { const f = files[i], d = f.get(), k = kindOf(f.name), o = qs.find(x => x.q === q); if ((size += d.length) > 9e7) { notes.push('Only the first 90 MB of pictures and sounds were used.'); break; } const id = `new-${media.length + 1}.${k === 'picture' ? 'webp' : 'wav'}`; if (!o) { left.push(i); continue; } o.m = { k, f: id }; media.push({ id, k, q, name: path.basename(f.name), data: d.toString('base64') }); } catch (e) { say(files[i].name, e); }
        if (left.length) notes.push(`${left.length === 1 ? 'This file wasn’t' : 'These files weren’t'} matched to a question: ${left.slice(0, 5).map(i => path.basename(files[i].name)).join(', ')}${left.length > 5 ? ` and ${left.length - 5} more` : ''}. Start the file’s name with the question’s number, such as 3.jpg, or add it later in Edit questions.`);
        const none = r.want.filter(w => w.f && !media.some(m => m.q === w.q)); for (const w of none) { const o = qs.find(x => x.q === w.q), k = kindOf(w.f); if (o && k && /^[a-z0-9-]{1,60}\.[a-z0-9]{3,4}$/i.test(w.f) && [MEDIA, SAMPLES].some(d => fs.existsSync(path.join(d, w.f)))) { o.m = { k, f: w.f }; w.f = ''; } } const lost = none.filter(w => w.f); if (lost.length) notes.push(`Not found: ${lost.slice(0, 5).map(w => w.f).join(', ')}. Upload the question file together with its pictures and sounds, or put them all in one zip file.`); }
      if (!r.count && !r.bare.length && got.some(x => x.text.includes('(replace this example)'))) return json(200, { read: 0, notes: ['That’s the question sheet with only its examples in it. Type your questions in it, save it, and upload it again.'] });
      return json(200, { ...r, want: undefined, text: unparse(qs), media, bare: r.bare.slice(0, 100), notes, read: got.length, scan: got.some(x => x.how === 'scan'), raw: got.map(x => x.text.trim()).join('\n\n').slice(0, 2e5) });
    }
    if (p === '/api/music') { // the teacher's own music for the questions
      mustBeLocal(req); const b = await body(req, 9e7), ext = ['mp3', 'm4a', 'wav', 'ogg', 'webm'].includes(b.ext) && b.ext, d = Buffer.from(String(b.data ?? ''), 'base64'); if (!ext || !d.length) throw new Oops('That file type can’t be used.'); if (music.length > 29) throw new Oops('You have 30 pieces of music already. Remove one first.');
      const f = `${crypto.randomUUID().slice(0, 13)}.${ext}`; fs.writeFileSync(path.join(MEDIA, f), d); music.push({ f, name: String(b.name ?? '').replace(/[\p{C}<>]/gu, '').trim().slice(0, 60) || 'My music' }); writeMusic(); push(); return json(200, { f });
    }
    if (p === '/api/convert') { mustBeLocal(req); const b = await body(req, 9e7), m = b.k === 'sound' ? 'sound' : 'picture', d = await windows(m, Buffer.from(String(b.data ?? ''), 'base64'), path.extname(String(b.name)).toLowerCase()); res.writeHead(200, { 'content-type': m === 'sound' ? 'audio/wav' : 'image/png', 'cache-control': 'no-store' }); return res.end(d); }
    if (p === '/api/translate') { mustBeLocal(req); const b = await body(req, 1e5); return json(200, b.zh ? await questionsZh(String(b.text ?? ''), q => OURS.get(q.q)) : await translateSet(String(b.text ?? ''), b.langs)); }
    const h = /^\/api\/host\/(\w+)$/.exec(p)?.[1];
    if (h && Object.hasOwn(HOST, h)) { mustBeLocal(req); const out = HOST[h](await body(req, 1e4)); push(); return json(200, out ?? {}); }
    const a = /^\/api\/(\w+)$/.exec(p)?.[1];
    if (a && Object.hasOwn(API, a)) { const out = API[a](await body(req, 4000), req); a === 'cheer' ? pushCheers() : push(); return json(200, out); }
    json(404, { error: 'Not found' });
  } catch (e) { if (!e.status) console.error(e); if (!res.headersSent) json(e.status || 500, { error: e.status ? e.message : 'Something went wrong.' }); }
});
server.on('error', e => { if (e.code === 'EADDRINUSE' && PORT < 3230 && !process.env.PORT) { PORT++; start(); } else { console.error(e.message); process.exit(1); } });
const start = () => server.listen(PORT, process.env.BIND || undefined);
server.on('listening', () => { console.log(`ready on port ${PORT}`); if (process.env.IN_APP) process.stdin.resume().on('end', () => process.exit()); });
start();

},
"game": function (module, exports, require, __dirname) {
'use strict';
// The rules. Scores are always worked out again from the list of answers, so accepting an answer later stays fair.
const { norm, match } = require('./public/key');
const LEVELS = [{ m: 1, strikes: 3, k: 1 }, { m: 2, strikes: 3, k: .75 }, { m: 3, strikes: 2, k: .5 }];
const PACE = { calm: 90, normal: 60, fast: 40 };
const POWERS = ['hint', 'double', 'shield'];
const TEAM_NAMES = ['Red Team', 'Blue Team', 'Gold Team', 'Green Team'];
const levelOf = (r, total) => Math.min(2, Math.floor(r * 3 / total));

function newGame({ questions, teams, names, pace, code }) {
  return { code, phase: 'lobby', r: 0, pace: PACE[pace] ? pace : 'normal', teams: teams >= 2 ? TEAM_NAMES.slice(0, Math.min(4, teams)).map((n, i) => String(names?.[i] || n).trim().slice(0, 24) || n) : [],
    players: new Map(), rounds: questions.map((q, i) => ({ q, lv: levelOf(i, questions.length), subs: [], double: new Set(), shield: new Set(), hint: new Map(), shown: [], done: false })) };
}
const round = g => g.rounds[g.r];
const seconds = g => Math.round(PACE[g.pace] * (round(g).duel ? .75 : LEVELS[round(g).lv].k)) + (round(g).q.m?.s ?? 0); // time to hear the sound first
// For every answer on the board: who sent it first.
function firsts(rd) {
  const f = rd.q.a.map(() => null);
  for (const s of rd.subs) if (s.k >= 0 && !f[s.k]) f[s.k] = s; // subs are kept in the order they arrived
  return f;
}
const mult = rd => rd.mult ?? LEVELS[rd.lv].m;
const worth = (rd, s) => rd.q.a[s.k].p * mult(rd) * (rd.double.has(s.pid) ? 2 : 1);
function scores(g, upTo = g.rounds.length) {
  const t = new Map([...g.players.keys()].map(id => [id, { score: 0, firsts: 0, last: 0 }]));
  g.rounds.slice(0, upTo).forEach(rd => {
    if (!rd.done) return;
    for (const e of t.values()) e.last = 0;
    for (const s of firsts(rd)) { const e = s && t.get(s.pid); if (e) { const w = worth(rd, s); e.score += w; e.last += w; e.firsts++; } }
  });
  return t;
}
const strikes = (rd, pid) => Math.max(0, rd.subs.filter(s => s.pid === pid && s.k < 0).length - (rd.shield.has(pid) ? 1 : 0));
const isOut = (rd, pid) => !rd.duel && strikes(rd, pid) >= LEVELS[rd.lv].strikes;
// A power-up is used once in a game. Being first on 3 answers in a round gives one back.
function left(g, pid) {
  const used = [];
  for (const rd of g.rounds) {
    for (const p of POWERS) if (rd[p].has(pid)) used.push(p);
    if (rd.done && firsts(rd).filter(s => s?.pid === pid).length >= 3) used.shift();
  }
  return POWERS.filter(p => !used.includes(p));
}
function answer(g, pid, text, now) {
  const rd = round(g), said = String(text ?? '').replace(/[\p{Cc}\p{Cf}]/gu, ' ').trim().slice(0, 60);
  if (g.phase !== 'ask') return { kind: 'closed' };
  if (!norm(said)) return { kind: 'empty' };
  if (rd.duel && !rd.duel.includes(pid)) return { kind: 'watch' };
  if (isOut(rd, pid)) return { kind: 'out' };
  const k = match(said, rd.q.a), mine = rd.subs.filter(s => s.pid === pid);
  if (mine.some(s => norm(s.text) === norm(said) || (k >= 0 && s.k === k))) return { kind: 'again' };
  const late = k >= 0 && rd.subs.some(s => s.k === k);
  rd.subs.push({ pid, text: said, k, at: now });
  return { kind: k < 0 ? 'miss' : late ? 'late' : 'first', out: isOut(rd, pid) };
}
function power(g, pid, p) {
  const rd = round(g);
  if (rd.duel || g.phase !== 'ask' || !left(g, pid).includes(p) || isOut(rd, pid)) return false;
  if (p === 'shield' && !strikes(rd, pid)) return false;
  if (p === 'hint') {
    const got = firsts(rd), i = rd.q.a.findIndex((_, i) => !got[i]); if (i < 0) return false;
    const w = rd.q.a[i].w[0]; rd.hint.set(pid, `Number ${i + 1} starts with “${[...w][0].toUpperCase()}”`);
  } else rd[p].add(pid);
  return true;
}
// Nothing left to find, or nobody left who can answer.
const finished = g => { const rd = round(g), on = [...g.players.values()].filter(p => p.online); return firsts(rd).every(Boolean) || (on.length > 0 && on.every(p => isOut(rd, p.id))); };
// The teacher rules that a missed answer was right. It counts from the moment it was sent.
function accept(g, r, at, pid, k) {
  const rd = g.rounds[r], s = rd?.subs.find(s => s.at === at && s.pid === pid);
  if (!s || !(k >= -1 && k < rd.q.a.length) || (k >= 0 && rd.subs.some(o => o !== s && o.pid === pid && o.k === k))) return null;
  s.k = k; return s;
}
// The two players in the Final Showdown. Ties go to more first answers, then more right answers, then luck.
function finalists(g) {
  const t = scores(g), right = id => g.rounds.reduce((n, rd) => n + rd.subs.filter(s => s.pid === id && s.k >= 0).length, 0);
  const l = [...g.players.values()].filter(p => p.online).map(p => ({ id: p.id, ...t.get(p.id), right: right(p.id), luck: Math.random() })).sort((a, b) => b.score - a.score || b.firsts - a.firsts || b.right - a.right || a.luck - b.luck);
  return l.length > 1 ? l.slice(0, 2) : null;
}
// Both keep their scores, and only these two can score, so they stay the top two. A big lead raises
// the points, so that finding 60% of the board can always catch up (up to ×9).
function startDuel(g) {
  const f = g.finalQ && !round(g).duel && finalists(g); if (!f) return false;
  const pool = g.finalQ.a.reduce((n, a) => n + a.p, 0) || 1;
  g.rounds.push({ q: g.finalQ, lv: 2, mult: Math.min(9, Math.max(3, Math.ceil((f[0].score - f[1].score) / (pool * .6)))), duel: f.map(p => p.id), cheers: [0, 0], back: new Map(), subs: [], double: new Set(), shield: new Set(), hint: new Map(), shown: [], done: false });
  g.r = g.rounds.length - 1; return true;
}
// What each finalist brought in, and what they have won since.
function duelScores(g) { const rd = round(g), before = scores(g, g.r), got = firsts(rd); return rd.duel.map(id => ({ id, base: before.get(id)?.score ?? 0, pts: got.reduce((n, s) => n + (s?.pid === id ? worth(rd, s) : 0), 0) })); }
module.exports = { mult, finalists, startDuel, duelScores, LEVELS, POWERS, newGame, round, seconds, firsts, worth, scores, strikes, isOut, left, answer, power, finished, accept };

},
"qr": function (module, exports, require, __dirname) {
'use strict';
// Minimal QR encoder: byte mode, versions 3 to 5, error level L, mask 0. Join links fit the smallest (53 bytes);
// remote and homework links need the bigger ones (up to 106 bytes).
const VERSIONS = [{ SIZE: 29, DATA: 55, ECC: 15 }, { SIZE: 33, DATA: 80, ECC: 20 }, { SIZE: 37, DATA: 108, ECC: 26 }];

const EXP = [], LOG = [];
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
const mul = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);

function ecc(data, ECC) {
  let gen = [1];
  for (let i = 0; i < ECC; i++) {
    const next = Array(gen.length + 1).fill(0);
    gen.forEach((c, j) => { next[j] ^= c; next[j + 1] ^= mul(c, EXP[i]); });
    gen = next;
  }
  const rem = [...data, ...Array(ECC).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const f = rem[i];
    if (f) gen.forEach((c, j) => { rem[i + j] ^= mul(c, f); });
  }
  return rem.slice(data.length);
}

function qr(text) {
  const bytes = [...Buffer.from(text)];
  const version = VERSIONS.find(v => bytes.length <= v.DATA - 2);
  if (!version) return null;
  const { SIZE, DATA, ECC } = version;
  let bits = '0100' + bytes.length.toString(2).padStart(8, '0') + bytes.map(b => b.toString(2).padStart(8, '0')).join('') + '0000';
  const data = bits.match(/.{8}/g).map(b => parseInt(b, 2));
  for (let pad = 0xec; data.length < DATA; pad ^= 0xec ^ 0x11) data.push(pad);
  bits = [...data, ...ecc(data, ECC)].map(b => b.toString(2).padStart(8, '0')).join('');

  const m = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  const square = (cx, cy, r, dark) => {
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++)
      if (m[cy + y]?.[cx + x] !== undefined) m[cy + y][cx + x] = dark(Math.max(Math.abs(x), Math.abs(y)));
  };
  for (const [x, y] of [[3, 3], [SIZE - 4, 3], [3, SIZE - 4]]) square(x, y, 4, d => d !== 2 && d !== 4);
  square(SIZE - 7, SIZE - 7, 2, d => d !== 1);
  for (let i = 8; i < SIZE - 8; i++) m[6][i] = m[i][6] = i % 2 === 0;

  const fmt = [...'111011111000100'].map(b => b === '1');
  for (let i = 0; i < 15; i++) {
    const a = i < 6 ? [8, i] : i < 8 ? [8, i + 1] : i === 8 ? [7, 8] : [14 - i, 8];
    m[a[0]][a[1]] = fmt[i];
    const b = i < 7 ? [SIZE - 1 - i, 8] : [8, SIZE - 15 + i];
    m[b[0]][b[1]] = fmt[i];
  }
  m[SIZE - 8][8] = true;

  let n = 0, up = true;
  for (let right = SIZE - 1; right > 0; right -= 2) {
    if (right === 6) right--;
    for (let k = 0; k < SIZE; k++) {
      const y = up ? SIZE - 1 - k : k;
      for (const x of [right, right - 1]) if (m[y][x] === null) m[y][x] = (bits[n++] === '1') !== ((x + y) % 2 === 0);
    }
    up = !up;
  }
  return m.map(row => row.map(v => (v ? '1' : '0')).join(''));
}
module.exports = { qr };

},
"translate": function (module, exports, require, __dirname) {
'use strict';
// Adds translations to an answer key, only when the teacher presses the button. Sends the answers or the questions in the key, never anything from students.
// Uses the free MyMemory service (about 5,000 characters a day).
const { parse, unparse, norm } = require('./public/key');
const LANGS = { 'zh-TW': 'Chinese (Traditional)', 'zh-CN': 'Chinese (Simplified)', tl: 'Filipino', es: 'Spanish', ja: 'Japanese', ko: 'Korean', vi: 'Vietnamese', id: 'Indonesian', th: 'Thai', fr: 'French', de: 'German', pt: 'Portuguese' };
async function one(text, lang, max = 60) {
  const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${lang}`, { signal: AbortSignal.timeout(10000) });
  const j = await r.json(), t = j?.responseData?.translatedText;
  if (r.status === 429 || +j?.responseStatus === 429 || /MYMEMORY WARNING/i.test(t)) throw new Error('limit');
  return typeof t === 'string' && +j.responseStatus === 200 ? t.replace(/[/／\n<>]/g, ' ').replace(/[.。]$/, '').trim().slice(0, max) : '';
}
// Adds the question itself in Traditional Chinese, wherever there's none yet. Only the questions are sent.
const HAN = /\p{Script=Han}/u, noZh = q => !q.zh && !HAN.test(q.q);
// "Name a pet" comes back as "give a pet a name", so that opening is never sent: only what follows it is translated.
const NAME = /^(?:can you |please )?(?:name|list|say|give)\s+(?=(?:a|an|any|some|something|someone|somewhere|one|two|three|the|things?|places?|people)\b)/i;
async function ask(q) { const m = NAME.exec(q); if (!m) return one(q, 'zh-TW', 300); const t = await one(q.slice(m[0].length).replace(/[.!]+$/, ''), 'zh-TW', 300); return t && '說出' + t.replace(/^(?:說出|列出)/, ''); }
async function questionsZh(text, ours = () => null) {
  const { out, bad } = parse(text); let added = 0, stop = ''; if (bad.length) return { text, added, note: 'Finish the incomplete questions first.' };
  for (const q of out) if (!q.zh && ours(q)) { q.zh = ours(q); added++; } const jobs = out.filter(noZh);
  await Promise.all(Array.from({ length: 4 }, async () => { for (let q; !stop && (q = jobs.shift());) try { const t = await ask(q.q.slice(0, 480)); if (HAN.test(t)) { q.zh = t.replace(/[\[\]]/g, ' ').trim(); added++; } } catch (e) { stop = e.message === 'limit' ? 'The free translator’s daily limit was reached.' : 'The translator couldn’t be reached.'; } }));
  return { text: added ? unparse(out) : text, added, note: stop };
}
async function translateSet(text, langs) {
  const { out, bad } = parse(text), list = (Array.isArray(langs) ? langs : []).filter(l => Object.hasOwn(LANGS, l)).slice(0, 6);
  const jobs = out.flatMap(q => q.a.flatMap(a => list.map(l => ({ a, l, src: a.w[0] })))); let added = 0, stop = '';
  if (bad.length) return { text, added, note: 'Finish the incomplete questions first.' };
  await Promise.all(Array.from({ length: 4 }, async () => { for (let j; !stop && (j = jobs.shift());) try { const t = await one(j.src, j.l); if (t && !j.a.w.some(w => norm(w) === norm(t))) { j.a.w.push(t); added++; } } catch (e) { stop = e.message === 'limit' ? 'The free translator’s daily limit was reached.' : 'The translator couldn’t be reached.'; } }));
  return { text: unparse(out), added, note: stop };
}
module.exports = { translateSet, questionsZh, noZh, LANGS };

},
"report": function (module, exports, require, __dirname) {
'use strict';
// Turns a finished game into a report for the teacher. It looks at right answers, not points, because points reward speed.
const { norm } = require('./public/key'), G = require('./game');
function report(g, set, at) {
  const rounds = g.rounds.filter(rd => rd.done && !rd.duel), players = [...g.players.values()], score = G.scores(g), here = (p, i) => (p.joined ?? 0) <= i, by = new Map(players.map(p => [p.id, p]));
  if (!rounds.length || !players.length) return null;
  const questions = rounds.map((rd, i) => {
    const subs = rd.subs.filter(s => by.has(s.pid)), got = G.firsts(rd), class_ = players.filter(p => here(p, i)), wrong = new Map();
    for (const s of subs) if (s.k < 0) { const k = norm(s.text), e = wrong.get(k) ?? { text: s.text, names: [] }; if (!e.names.includes(by.get(s.pid).name)) e.names.push(by.get(s.pid).name); wrong.set(k, e); }
    return { q: rd.q.q, m: rd.q.m ?? null, keys: rd.q.a.map(a => a.w), ...(g.before?.[rd.q.q] && { before: g.before[rd.q.q] }), level: rd.lv + 1, class: class_.length, right: class_.filter(p => subs.some(s => s.pid === p.id && s.k >= 0)).length,
      answers: rd.q.a.map((a, k) => ({ text: a.w[0], p: a.p, n: new Set(subs.filter(s => s.k === k).map(s => s.pid)).size, first: got[k] ? by.get(got[k].pid)?.name ?? null : null })),
      wrong: [...wrong.values()].sort((a, b) => b.names.length - a.names.length).slice(0, 12) };
  });
  const students = players.map(p => {
    const mine = rounds.map((rd, i) => here(p, i) ? rd.subs.filter(s => s.pid === p.id) : null).filter(Boolean), s = score.get(p.id);
    const asked = mine.length, tried = mine.filter(l => l.length).length, good = mine.filter(l => l.some(s => s.k >= 0)).length;
    return { name: p.name, avatar: p.avatar, team: g.teams[p.team] ?? '', score: s.score, firsts: s.firsts, right: mine.flat().filter(s => s.k >= 0).length, wrong: mine.flat().filter(s => s.k < 0).length, asked, tried, good, help: asked > 1 && good / asked < .5 };
  }).sort((a, b) => b.score - a.score || b.right - a.right || a.name.localeCompare(b.name));
  const rd = g.rounds.find(rd => rd.duel && rd.done), names = rd && rd.duel.map(id => by.get(id)?.name ?? 'Left the game');
  return { id: g.id, at, set, teams: g.teams, questions, students, final: rd ? { q: rd.q.q, names, totals: rd.duel.map(id => score.get(id)?.score ?? 0), missed: rd.q.a.filter((_, i) => !G.firsts(rd)[i]).map(a => a.w[0]) } : null };
}
module.exports = { report };

},
"reader": function (module, exports, require, __dirname) {
'use strict';
// Turns any file a teacher uploads into plain text: one line per paragraph, tabs between table cells. Everything happens on this computer.
const zlib = require('zlib'), fs = require('fs'), os = require('os'), path = require('path'), { execFile } = require('child_process'), { pdfText } = require('./pdf');
class CantRead extends Error { constructor(m) { super(m); this.status = 400; } }
const un = s => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => cp(parseInt(h, 16))).replace(/&#(\d+);/g, (_, n) => cp(+n)).replace(/&(lt|gt|quot|apos|nbsp|amp|ndash|mdash|rsquo|lsquo|ldquo|rdquo|bull|hellip|eacute|ntilde);/g, (_, k) => ({ lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', amp: '&', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', bull: '•', hellip: '…', eacute: 'é', ntilde: 'ñ' })[k]);
const cp = n => { try { return String.fromCodePoint(n); } catch { return ''; } };

/* plain text in whatever encoding it was saved */
function decode(b) {
  if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder('utf-16le').decode(b); if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder('utf-16be').decode(b);
  try { return new TextDecoder('utf-8', { fatal: true }).decode(b); } catch { /* an older encoding */ }
  let odd = 0; for (let i = 1; i < Math.min(b.length, 4000); i += 2) odd += b[i] === 0; if (odd > Math.min(b.length, 4000) / 5) return new TextDecoder('utf-16le').decode(b);
  const high = [...b.subarray(0, 60000)].filter(x => x > 127).length;
  for (const e of ['big5', 'gb18030', 'shift_jis', 'euc-kr']) try { const t = new TextDecoder(e, { fatal: true }).decode(b), cjk = (t.match(/[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/g) ?? []).length; if (cjk > high / 2 * .8) return t; } catch { /* not this one */ }
  return new TextDecoder('windows-1252').decode(b);
}
function csv(t) {
  const first = t.slice(0, 5000).split(/\r?\n/).slice(0, 5).join('\n'), d = [',', ';', '\t', '|'].map(c => [c, first.split(c).length]).sort((a, b) => b[1] - a[1])[0][0], rows = [[]]; let c = '', q = false;
  for (let i = 0; i < t.length; i++) { const x = t[i]; if (q) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; } else if (x === '"' && !c.trim()) { q = true; c = ''; } else if (x === d) { rows.at(-1).push(c); c = ''; } else if (x === '\n') { rows.at(-1).push(c); rows.push([]); c = ''; } else if (x !== '\r') c += x; }
  rows.at(-1).push(c); return table(rows);
}
const cell = c => String(c ?? '').trim().replace(/\s*\n+\s*/g, '; ').replace(/\t/g, ' '), table = rows => rows.map(r => r.map(cell).join('\t').replace(/\t+$/, '')).join('\n');
const html = t => un(t.replace(/<!--[\s\S]*?-->|<(script|style|head|svg)\b[\s\S]*?<\/\1>/gi, '').replace(/\s+/g, ' ').replace(/<(td|th)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, _t, c) => c.replace(/<\/(p|div|li)>|<br[^>]*>/gi, '; ').replace(/(; )+\s*$/, '') + '\t').replace(/<ol\b[^>]*>([\s\S]*?)<\/ol>/gi, (_, c) => { let n = 0; return '\n' + c.replace(/<li\b[^>]*>/gi, () => `\n${++n}. `); }).replace(/<li\b[^>]*>/gi, '\n- ').replace(/<br[^>]*>|<\/?(div|tr|ul|table)\b[^>]*>/gi, '\n').replace(/<\/?(p|h\d|section|article|hr)\b[^>]*>/gi, '\n\n').replace(/<[^>]+>/g, '')).split('\n').map(l => l.replace(/^ +|[ \t]+$/g, '')).join('\n').replace(/\n{3,}/g, '\n\n');
function rtf(t) {
  let o = '', skip = 0, uc = 1, page = 'windows-1252'; const st = [], m = t.match(/\\ansicpg(\d+)/); if (m) page = { 950: 'big5', 936: 'gb18030', 932: 'shift_jis', 949: 'euc-kr' }[m[1]] ?? 'windows-' + m[1]; let dec; try { dec = new TextDecoder(page); } catch { dec = new TextDecoder('windows-1252'); }
  let raw = [], drop = 0; const flush = () => { if (raw.length) { o += dec.decode(Uint8Array.from(raw)); raw = []; } };
  for (const [x, w, n, hx, sym] of t.matchAll(/\\([a-z]+)(-?\d+)? ?|\\'([0-9a-f]{2})|\\([^a-z])|[{}]|[^\\{}\r\n]/gi)) {
    if (hx) { if (drop) drop--; else if (!skip) raw.push(parseInt(hx, 16)); continue; } flush();
    if (x === '{') st.push([skip, uc]); else if (x === '}') [skip, uc] = st.pop() ?? [0, 1];
    else if (w) { if (/^(fonttbl|colortbl|stylesheet|info|pict|header|footer|headerl|headerr|footerl|footerr|listtable|listoverridetable|fldinst|themedata|datastore)$/.test(w)) skip = 1; else if (skip) { /* hidden part */ } else if (w === 'par' || w === 'line' || w === 'row' || w === 'sect') o += '\n'; else if (w === 'tab' || w === 'cell') o += '\t'; else if (w === 'uc') uc = +n; else if (w === 'u') { o += String.fromCharCode((+n + 65536) % 65536); drop = uc; } else if (w === 'bullet') o += '•'; else if (w === 'endash') o += '–'; else if (/^[lr](d)?quote$/.test(w)) o += /d/.test(w) ? '"' : '’'; }
    else if (sym) { if (sym === '*') skip = 1; else if (!skip) o += sym === '~' ? ' ' : sym === '-' ? '' : sym; }
    else if (drop) drop--; else if (!skip) o += x;
  }
  flush(); return o;
}

/* zip-based files: Word, Excel, PowerPoint, OpenDocument, e-books, plain zips */
function unzip(b) {
  let e = b.length - 22; while (e >= 0 && b.readUInt32LE(e) !== 0x06054b50) e--; if (e < 0) throw new CantRead('That file looks damaged, so it can’t be opened.');
  const z = new Map(); let p = b.readUInt32LE(e + 16), left = 2e8;
  for (let i = b.readUInt16LE(e + 10); i-- && p + 46 <= b.length && b.readUInt32LE(p) === 0x02014b50;) {
    const how = b.readUInt16LE(p + 10), len = b.readUInt32LE(p + 20), n = b.readUInt16LE(p + 28), at = b.readUInt32LE(p + 42), flag = b.readUInt16LE(p + 8), name = b.toString('utf8', p + 46, p + 46 + n); p += 46 + n + b.readUInt16LE(p + 30) + b.readUInt16LE(p + 32);
    if (!name.endsWith('/') && z.size < 5000) z.set(name, () => { if (flag & 1) throw new CantRead('That file is locked with a password. Save a copy without one.'); const s = at + 30 + b.readUInt16LE(at + 26) + b.readUInt16LE(at + 28), d = b.subarray(s, s + len), o = how ? zlib.inflateRawSync(d, { maxOutputLength: 6e7 }) : d; if ((left -= o.length) < 0) throw new CantRead('That file is too large.'); return o; });
  }
  return z;
}
const tags = (x, t) => [...x.matchAll(new RegExp(`<${t}(?: [^>]*?)?(?:/>|>([\\s\\S]*?)</${t}>)`, 'g'))].map(m => ({ all: m[0], in: m[1] ?? '' })), attr = (x, a) => x?.match(new RegExp(`\\s${a}="([^"]*)"`))?.[1];
function docx(z) {
  const get = n => z.get(n)?.().toString('utf8') ?? '', num = get('word/numbering.xml'), abs = new Map(tags(num, 'w:abstractNum').map(a => [attr(a.all, 'w:abstractNumId'), Object.fromEntries(tags(a.in, 'w:lvl').map(l => [attr(l.all, 'w:ilvl'), l.in.match(/w:numFmt w:val="(\w+)"/)?.[1]]))])), of = new Map(tags(num, 'w:num').map(n => [attr(n.all, 'w:numId'), abs.get(n.in.match(/w:abstractNumId w:val="(\d+)"/)?.[1])])), count = {};
  const para = x => {
    let t = un(x.replace(/<w:(del|instrText|pPr)\b[^>]*>[\s\S]*?<\/w:\1>/g, m => (m.startsWith('<w:pPr') ? '' : '')).replace(/<w:tab\/>/g, '\t').replace(/<w:(br|cr)\b[^>]*\/>/g, '\n').replace(/<(?!\/?w:t[ >])[^>]+>/g, '').replace(/<\/?w:t(?: [^>]*)?>/g, ''));
    const n = x.match(/<w:numPr>[\s\S]*?<\/w:numPr>/)?.[0], id = n?.match(/w:numId w:val="(\d+)"/)?.[1], lv = +(n?.match(/w:ilvl w:val="(\d+)"/)?.[1] ?? 0), f = of.get(id)?.[lv];
    if (f && t.trim()) { const c = count[id] ??= []; c[lv] = (c[lv] ?? 0) + 1; c.length = lv + 1; t = (f === 'bullet' ? '- ' : /Letter/.test(f) ? String.fromCharCode(96 + c[lv]) + ') ' : `${c[lv]}. `) + t; }
    return t;
  };
  let x = get('word/document.xml').replace(/<mc:Fallback>[\s\S]*?<\/mc:Fallback>/g, '');
  x = x.replace(/<w:tbl>[\s\S]*?<\/w:tbl>/g, t => `<w:p><w:t>${tags(t, 'w:tr').map(r => tags(r.in, 'w:tc').map(c => cell(tags(c.in, 'w:p').map(p => para(p.all)).join('\n')).replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\t')).join('\n')}</w:t></w:p>`);
  return tags(x, 'w:p').map(p => para(p.all)).join('\n');
}
function xlsx(z) {
  const get = n => z.get(n)?.().toString('utf8') ?? '', txt = x => tags(x.replace(/<rPh\b[\s\S]*?<\/rPh>/g, ''), 't').map(t => un(t.in)).join(''), S = tags(get('xl/sharedStrings.xml'), 'si').map(s => txt(s.in));
  return [...z.keys()].filter(n => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort((a, b) => a.match(/\d+/)[0] - b.match(/\d+/)[0]).map(n => table(tags(get(n), 'row').map(r => { const o = []; for (const c of tags(r.in, 'c')) { const a = attr(c.all, 'r')?.match(/^[A-Z]+/)?.[0], i = a ? [...a].reduce((x, l) => x * 26 + l.charCodeAt(0) - 64, 0) - 1 : o.length, t = attr(c.all.match(/^<c[^>]*>/)[0], 't'), v = un(c.in.match(/<v(?: [^>]*)?>([\s\S]*?)<\/v>/)?.[1] ?? ''); if (i < 200) o[i] = t === 's' ? S[v] : t === 'inlineStr' ? txt(c.in) : t === 'b' ? (v === '1' ? 'TRUE' : 'FALSE') : v; } return Array.from(o); }))).join('\n\n');
}
const pptx = z => [...z.keys()].filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n)).sort((a, b) => a.match(/\d+/)[0] - b.match(/\d+/)[0]).map(n => { const line = p => un(p.in.replace(/<a:br\/?>/g, '<a:t>\n</a:t>').match(/<a:t>[\s\S]*?<\/a:t>/g)?.map(t => t.slice(5, -6)).join('') ?? ''); return z.get(n)().toString('utf8').replace(/<a:tbl>[\s\S]*?<\/a:tbl>/g, t => `<a:p><a:t>${tags(t, 'a:tr').map(r => tags(r.in, 'a:tc').map(c => cell(tags(c.in, 'a:p').map(line).join('\n')).replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\t')).join('\n')}</a:t></a:p>`).replace(/^[\s\S]*$/, x => tags(x, 'a:p').map(line).filter(t => t.trim()).join('\n')); }).join('\n\n');
function odf(z) {
  const x = z.get('content.xml')().toString('utf8'), inner = t => un(t.replace(/<text:(tab)\/>/g, '\t').replace(/<text:s\b[^>]*\/>/g, ' ').replace(/<text:line-break\/>/g, '\n').replace(/<[^>]+>/g, ''));
  let y = x.replace(/<table:table-row\b[\s\S]*?<\/table:table-row>/g, r => '\u0001' + tags(r, 'table:table-cell').flatMap(c => Array(Math.min(20, +(attr(c.all.match(/^<[^>]*>/)[0], 'table:number-columns-repeated') ?? 1))).fill(cell(tags(c.in, 'text:p').map(p => inner(p.in)).join('\n')))).join('\t').replace(/\t+$/, '') + '\u0002');
  y = y.replace(/<text:list-item>\s*<text:p([^>]*)>/g, '<text:p$1>- ').replace(/\u0001([^\u0002]*)\u0002/g, (_, r) => `<text:p>${r.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text:p>`).replace(/<draw:page\b/g, '<text:p></text:p><draw:page');
  return [...y.matchAll(/<text:(p|h)\b[^>]*?(?:\/>|>([\s\S]*?)<\/text:\1>)/g)].map(m => inner(m[2] ?? '')).join('\n');
}

/* Office files from before 2007 */
function ole(b) {
  const ss = 1 << b.readUInt16LE(30), ms = 1 << b.readUInt16LE(32), sec = n => b.subarray((n + 1) * ss, (n + 2) * ss), fat = [], dif = []; for (let i = 0; i < 109; i++) dif.push(b.readUInt32LE(76 + i * 4));
  for (let n = b.readUInt32LE(68), k = 0; n < 0xfffffff0 && k++ < 1e4;) { const s = sec(n); for (let i = 0; i < ss / 4 - 1; i++) dif.push(s.readUInt32LE(i * 4)); n = s.readUInt32LE(ss - 4); }
  for (const n of dif) if (n < 0xfffffff0) { const s = sec(n); for (let i = 0; i + 4 <= s.length; i += 4) fat.push(s.readUInt32LE(i)); }
  const chain = n => { const o = []; for (let k = 0; n < 0xfffffff0 && k++ < 2e5; n = fat[n] ?? 0xffffffff) o.push(sec(n)); return Buffer.concat(o); }, dir = chain(b.readUInt32LE(48)), mini = chain(b.readUInt32LE(60)), D = [];
  for (let i = 0; i + 128 <= dir.length; i += 128) D.push({ n: dir.toString('utf16le', i, i + Math.max(0, dir.readUInt16LE(i + 64) - 2)), at: dir.readUInt32LE(i + 116), len: dir.readUInt32LE(i + 120) });
  const small = chain(D[0].at), file = n => { const d = D.find(d => d.n.toLowerCase() === n.toLowerCase()); if (!d) return null; if (d.len >= b.readUInt32LE(56)) return chain(d.at).subarray(0, d.len); const o = []; for (let s = d.at, k = 0; s < 0xfffffff0 && k++ < 1e5; s = mini.readUInt32LE(s * 4)) o.push(small.subarray(s * ms, (s + 1) * ms)); return Buffer.concat(o).subarray(0, d.len); };
  return file;
}
const old = new TextDecoder('windows-1252');
function doc(f) {
  const w = f('WordDocument'), fl = w.readUInt16LE(10); if (fl & 0x100) throw new CantRead('That file is locked with a password. Save a copy without one.'); const t = f(fl & 0x200 ? '1Table' : '0Table'); let p = w.readUInt32LE(0x1a2), o = '';
  while (t[p] === 1) p += 3 + t.readUInt16LE(p + 1); const n = (t.readUInt32LE(p + 1) - 4) / 12; p += 5;
  for (let i = 0; i < n; i++) { const len = t.readUInt32LE(p + i * 4 + 4) - t.readUInt32LE(p + i * 4), fc = t.readUInt32LE(p + (n + 1) * 4 + i * 8 + 2), a = fc & 0x3fffffff; o += fc & 0x40000000 ? old.decode(w.subarray(a / 2, a / 2 + len)) : w.toString('utf16le', a, a + len * 2); }
  return o.slice(0, w.readUInt32LE(0x4c)).replace(/\x13[^\x14\x15]*\x14?/g, '').replace(/\x15/g, '').replace(/\x07\x07/g, '\n').replace(/\x07/g, '\t').replace(/[\r\x0b\x0c]/g, '\n').replace(/[\x00-\x08\x0e-\x1f]/g, '');
}
function xls(b) {
  const S = [], sheets = []; let p = 0, wait = null; const put = (r, c, v) => { if (c < 200) ((sheets.at(-1) ?? (sheets.push([]), sheets.at(-1)))[r] ??= [])[c] = v; }, rk = n => { let v = n & 2 ? n >> 2 : (() => { const x = Buffer.alloc(8); x.writeInt32LE(n & ~3, 4); return x.readDoubleLE(0); })(); return n & 1 ? v / 100 : v; };
  const str = (d, i, wide = 2) => { const n = wide === 2 ? d.readUInt16LE(i) : d[i], u = d[i + wide] & 1; return u ? d.toString('utf16le', i + wide + 1, i + wide + 1 + n * 2) : old.decode(d.subarray(i + wide + 1, i + wide + 1 + n)); };
  while (p + 4 <= b.length) {
    const t = b.readUInt16LE(p), n = b.readUInt16LE(p + 2), d = b.subarray(p + 4, p + 4 + n); p += 4 + n;
    if (t === 0x2f) throw new CantRead('That file is locked with a password. Save a copy without one.');
    if (t === 0x809 && d.readUInt16LE(2) === 0x10) sheets.push([]);
    else if (t === 0xfc) { // one long list of words that can run over into the next records
      const seg = [d]; while (p + 4 <= b.length && b.readUInt16LE(p) === 0x3c) { const m = b.readUInt16LE(p + 2); seg.push(b.subarray(p + 4, p + 4 + m)); p += 4 + m; }
      let s = 0, i = 8; const total = d.readUInt32LE(4), room = () => { while (s < seg.length && i >= seg[s].length) { i -= seg[s].length; s++; } return s < seg.length; }, skip = k => { while (k > 0 && room()) { const x = Math.min(k, seg[s].length - i); i += x; k -= x; } };
      for (let k = 0; k < total && room(); k++) { let len = seg[s].readUInt16LE(i), fl = seg[s][i + 2]; i += 3; let runs = 0, ext = 0; if (fl & 8) { runs = seg[s].readUInt16LE(i); i += 2; } if (fl & 4) { ext = seg[s].readUInt32LE(i); i += 4; } let o = '', u = fl & 1; while (len > 0) { if (i >= seg[s].length) { i = 0; s++; if (s >= seg.length) break; u = seg[s][i++] & 1; } const c = Math.min(len, Math.floor((seg[s].length - i) / (u ? 2 : 1))); if (!c) break; o += u ? seg[s].toString('utf16le', i, i + c * 2) : old.decode(seg[s].subarray(i, i + c)); i += c * (u ? 2 : 1); len -= c; } S.push(o); skip(runs * 4 + ext); }
    } else if (t === 0xfd) put(d.readUInt16LE(0), d.readUInt16LE(2), S[d.readUInt32LE(6)] ?? ''); else if (t === 0x204) put(d.readUInt16LE(0), d.readUInt16LE(2), str(d, 6)); else if (t === 0x203) put(d.readUInt16LE(0), d.readUInt16LE(2), d.readDoubleLE(6)); else if (t === 0x27e) put(d.readUInt16LE(0), d.readUInt16LE(2), rk(d.readInt32LE(6)));
    else if (t === 0xbd) for (let i = 4, c = d.readUInt16LE(2); i + 6 <= n - 2; i += 6) put(d.readUInt16LE(0), c++, rk(d.readInt32LE(i + 2)));
    else if (t === 6) { wait = [d.readUInt16LE(0), d.readUInt16LE(2)]; if (d.readUInt16LE(12) !== 0xffff) put(...wait, d.readDoubleLE(6)); } else if (t === 0x207 && wait) put(...wait, str(d, 0));
  }
  return sheets.map(s => table(Array.from(s, r => Array.from(r ?? [])))).join('\n\n');
}
function ppt(b) { const o = []; (function walk(a, z) { while (a + 8 <= z) { const v = b.readUInt16LE(a), t = b.readUInt16LE(a + 2), n = b.readUInt32LE(a + 4), s = a + 8, e = Math.min(z, s + n); if (t === 1006) o.push(''); if (t === 4000) o.push(b.toString('utf16le', s, e)); else if (t === 4008) o.push(old.decode(b.subarray(s, e))); else if ((v & 15) === 15 && ![1016, 1008].includes(t)) walk(s, e); a = s + n; } })(0, b.length); const seen = new Set(); return o.map(t => t.replace(/[\r\x0b]/g, '\n')).filter(t => !t || (!seen.has(t) && seen.add(t))).join('\n'); }

/* photos, scans and unusual pictures or sounds: Windows does the work, without the internet */
let line = Promise.resolve();
function windows(mode, buf, ext) {
  const job = line.then(() => new Promise((ok, no) => {
    if (process.platform !== 'win32') return no(new CantRead('Photos, scans and this kind of file can’t be read in the browser. Upload a Word, Excel, PowerPoint, text file, or a PDF with real text in it.'));
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'clash-')), src = path.join(dir, 'in' + (/^\.[a-z0-9]{1,5}$/.test(ext) ? ext : '.bin')), out = path.join(dir, 'out.' + (mode === 'sound' ? 'wav' : mode === 'picture' ? 'png' : 'txt')), clean = () => fs.rm(dir, { recursive: true, force: true, maxRetries: 3 }, () => {});
    fs.writeFileSync(src, buf);
    execFile(path.join(process.env.SystemRoot || 'C:\\Windows', 'System32\\WindowsPowerShell\\v1.0\\powershell.exe'), ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'windows.ps1'), mode, src, out], { timeout: 90000, windowsHide: true }, (e, _, err) => { try { const d = fs.readFileSync(out); clean(); ok(d); } catch { clean(); if (err) console.error('windows.ps1', mode, String(err).slice(0, 300)); no(new CantRead(mode === 'text' ? 'Windows couldn’t find any text in that file.' : 'Windows can’t open that file.')); } });
  })); line = job.catch(() => {}); return job;
}
async function scan(buf, ext) { return (await windows('text', buf, ext)).toString('utf8'); }

// What is inside a plain zip. Office files, e-books and Apple files are zips too, but those are read whole.
function open(b) {
  if (b.length < 9 || b.readUInt32BE(0) !== 0x504b0304) return null; const z = unzip(b), l = [...z.keys()]; if (l.some(n => /^(?:word\/|xl\/|ppt\/|content\.xml|META-INF\/|Index[/.])/.test(n))) return null;
  return l.filter(n => !/(^|\/)(__MACOSX|\.|Thumbs\.db|desktop\.ini)/i.test(n)).slice(0, 300).map(n => ({ name: n, get: z.get(n) }));
}
async function read(name, b, deep = 0) {
  const ext = path.extname(String(name)).toLowerCase(), head = b.toString('latin1', 0, 1024), sig = b.length > 8 ? b.readUInt32BE(0) : 0;
  if (!b.length) throw new CantRead('That file is empty.');
  if (head.includes('%PDF-')) { let r = { text: '', pages: 0 }; try { r = pdfText(b); } catch { /* read it as a picture instead */ } const good = (r.text.match(/[\p{L}\p{N}]/gu) ?? []).length; return good >= 25 * Math.max(1, Math.min(r.pages, 4)) * .5 && !/\uFFFD{3}/.test(r.text) ? { text: r.text, how: 'text' } : { text: await scan(b, '.pdf'), how: 'scan' }; }
  if (sig === 0x504b0304) {
    const z = unzip(b);
    if (z.has('word/document.xml')) return { text: docx(z), how: 'text' }; if (z.has('xl/workbook.xml')) return { text: xlsx(z), how: 'text' }; if ([...z.keys()].some(n => n.startsWith('ppt/slides/'))) return { text: pptx(z), how: 'text' }; if (z.has('content.xml')) return { text: odf(z), how: 'text' };
    if (deep) throw new CantRead('That zip has another zip inside. Open it first.');
    const inside = [...z.keys()].filter(n => !/(^|\/)(__MACOSX|\.)/.test(n)), pages = inside.filter(n => /\.x?html?$/i.test(n)); if (z.has('META-INF/container.xml') && pages.length) return { text: pages.map(n => html(z.get(n)().toString('utf8'))).join('\n\n'), how: 'text' };
    const look = inside.filter(n => /preview\.(pdf|jpe?g|png)$/i.test(n) && !/micro|web/i.test(n)), pick = z.has('Index/Document.iwa') || z.has('Index.zip') ? look.slice(0, 1) : inside.slice(0, 20), out = []; // Pages, Numbers and Keynote keep a picture of the first page
    for (const n of pick) try { out.push(await read(n, z.get(n)(), 1)); } catch (e) { if (pick.length === 1) throw e; }
    if (!out.length) throw new CantRead('There’s nothing in that file with questions in it. For Pages, Numbers or Keynote, export it as a PDF first.'); return { text: out.map(o => o.text).join('\n\n'), parts: out.map(o => o.text), how: out.some(o => o.how === 'scan') ? 'scan' : 'text' };
  }
  if (sig === 0xd0cf11e0) { let f; try { f = ole(b); if (f('EncryptedPackage')) throw new CantRead('That file is locked with a password. Save a copy without one.'); if (f('WordDocument')) return { text: doc(f), how: 'text' }; const x = f('Workbook') ?? f('Book'); if (x) return { text: xls(x), how: 'text' }; if (f('PowerPoint Document')) return { text: ppt(f('PowerPoint Document')), how: 'text' }; } catch (e) { if (e instanceof CantRead) throw e; } throw new CantRead('That older Office file can’t be read. Open it and save it as a newer type.'); }
  if (/^\s*\{\\rtf/.test(head)) return { text: rtf(b.toString('latin1')), how: 'text' };
  if (/^(\x89PNG|\xff\xd8\xff|GIF8|BM|II\*\0|MM\0\*|RIFF....WEBP)/s.test(head) || /ftyp(heic|heix|hevc|mif1|msf1|avif)/.test(head.slice(0, 40))) return { text: await scan(b, ext || '.png'), how: 'scan' };
  if (/^(ID3|OggS|fLaC|RIFF....(WAVE|AVI )|FORM....AIF|#!AMR|\x1aE\xdf\xa3|\x30\x26\xb2\x75|\x00\x00\x01[\xb3\xba])/s.test(head) || /^....ftyp/s.test(head) || /^\.(mp3|aac|m4a|wma|mp4|mov|avi|mkv|webm)$/.test(ext)) throw new CantRead('Sounds and videos have no written questions to read. To play one in a question, use “Add sound” beside that question.');
  const bin = [...b.subarray(0, 4000)], u16 = sig >>> 16 === 0xfffe || sig >>> 16 === 0xfeff; if (!u16 && bin.filter(c => c < 9 || (c > 13 && c < 32)).length > bin.length * .02 && bin.filter((c, i) => i % 2 && !c).length < bin.length / 5) throw new CantRead(`${ext ? `A ${ext} file` : 'That file'} has no readable questions in it. Save it as a PDF, Word or Excel file, or take a picture of it.`);
  const t = decode(b).replace(/^\uFEFF/, ''); if (/^\s*(<!doctype html|<html|<\?xml|<table|<body)/i.test(t) || ['.html', '.htm', '.xml'].includes(ext)) return { text: html(t), how: 'text' };
  const plain = /^\.(md|markdown)$/.test(ext) || /^\s*(#{1,4} |.*\*\*[^*\n]+\*\*)/m.test(t) ? t.replace(/\*\*([^*\n]+)\*\*|__([^_\n]+)__/g, '$1$2') : t; return { text: ['.csv', '.tsv'].includes(ext) ? csv(t) : plain, how: 'text' };
}
module.exports = { read, open, windows, CantRead, csv };

},
"pdf": function (module, exports, require, __dirname) {
'use strict';
// Reads the text of a PDF, line by line, with a tab between columns. Scanned pages have no text, so they come back empty.
const zlib = require('zlib');
class Name { constructor(n) { this.n = n; } } class Ref { constructor(n) { this.r = n; } } class Op { constructor(o) { this.o = o; } }
const WS = /[\0\t\n\f\r ]/, END = /[\0\t\n\f\r ()<>[\]{}/%]/;
function lexer(s, i = 0) {
  const skip = () => { for (;;) { while (i < s.length && WS.test(s[i])) i++; if (s[i] !== '%') return; while (i < s.length && !/[\r\n]/.test(s[i])) i++; } };
  function str() { let d = 1, o = ''; i++; while (i < s.length) { const c = s[i++]; if (c === '\\') { const e = s[i++]; if (/[0-7]/.test(e)) { let n = e; while (n.length < 3 && /[0-7]/.test(s[i])) n += s[i++]; o += String.fromCharCode(parseInt(n, 8) & 255); } else if (e === '\r') { if (s[i] === '\n') i++; } else if (e !== '\n') o += { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f' }[e] ?? e; } else if (c === '(') { d++; o += c; } else if (c === ')') { if (!--d) break; o += c; } else o += c; } return o; }
  function next() {
    skip(); if (i >= s.length) return undefined; const c = s[i];
    if (c === '(') return str();
    if (c === '<' && s[i + 1] !== '<') { const e = s.indexOf('>', i); let h = s.slice(i + 1, e < 0 ? s.length : e).replace(/[^0-9a-f]/gi, ''); i = e < 0 ? s.length : e + 1; if (h.length % 2) h += '0'; return Buffer.from(h, 'hex').toString('latin1'); }
    if (c === '<') { i += 2; const d = {}; for (;;) { skip(); if (i >= s.length) return d; if (s.startsWith('>>', i)) { i += 2; return d; } const k = next(), v = next(); if (k instanceof Name) d[k.n] = v; } }
    if (c === '[') { i++; const a = []; for (;;) { skip(); if (i >= s.length) return a; if (s[i] === ']') { i++; return a; } a.push(next()); } }
    if (c === '/') { let j = ++i; while (j < s.length && !END.test(s[j])) j++; const n = s.slice(i, j).replace(/#([0-9a-f]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))); i = j; return new Name(n); }
    if (/[)\]>{}]/.test(c)) { i++; return next(); }
    let j = i; while (j < s.length && !END.test(s[j])) j++; const w = s.slice(i, j); i = Math.max(j, i + 1);
    if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(w)) { const m = /^\s+\d+\s+R(?![A-Za-z])/.exec(s.slice(i, i + 20)); if (m && /^\d+$/.test(w)) { i += m[0].length; return new Ref(+w); } return +w; }
    return w === 'true' ? true : w === 'false' ? false : w === 'null' ? null : new Op(w);
  }
  return { next, get i() { return i; }, set i(v) { i = v; } };
}
function unfilter(raw, d, get) {
  let b = raw; const F = [get(d.Filter) ?? []].flat().map(f => get(f)?.n), P = [get(d.DecodeParms) ?? {}].flat().map(get);
  F.forEach((f, k) => {
    if (f === 'FlateDecode' || f === 'Fl') b = zlib.inflateSync(b, { finishFlush: zlib.constants.Z_SYNC_FLUSH, maxOutputLength: 6e7 });
    else if (f === 'ASCIIHexDecode') b = Buffer.from(b.toString('latin1').replace(/>.*$/s, '').replace(/\s/g, ''), 'hex');
    else if (f === 'ASCII85Decode') { const t = b.toString('latin1').replace(/\s|~>.*$/gs, '').replace(/z/g, '!!!!!'), o = []; for (let i = 0; i < t.length; i += 5) { const c = t.slice(i, i + 5), p = c.padEnd(5, 'u'); let n = 0; for (const x of p) n = n * 85 + x.charCodeAt(0) - 33; o.push(...[n >>> 24 & 255, n >>> 16 & 255, n >>> 8 & 255, n & 255].slice(0, c.length - 1)); } b = Buffer.from(o); }
    else throw new Error('filter');
    const p = P[k]?.Predictor; if (p >= 10) { const w = Math.ceil((P[k].Columns ?? 1) * (P[k].Colors ?? 1) * (P[k].BitsPerComponent ?? 8) / 8), o = Buffer.alloc(Math.floor(b.length / (w + 1)) * w); for (let r = 0; r * (w + 1) + w < b.length + 1 && r * w < o.length; r++) { const t = b[r * (w + 1)]; for (let x = 0; x < w; x++) { const v = b[r * (w + 1) + 1 + x], L = x ? o[r * w + x - 1] : 0, U = r ? o[(r - 1) * w + x] : 0; o[r * w + x] = v + (t === 1 ? L : t === 2 ? U : t === 3 ? (L + U) >> 1 : 0); } } b = o; }
  });
  return b;
}
function pdfText(buf) {
  const s = buf.toString('latin1'), at = new Map(), done = new Map(), inside = new Map();
  for (const m of s.matchAll(/(?:^|[\r\n\s])(\d{1,8})\s+\d{1,5}\s+obj\b/g)) at.set(+m[1], m.index + m[0].length);
  const get = v => { let n = 0; while (v instanceof Ref && n++ < 20) v = load(v.r); return v; };
  function load(n) {
    if (done.has(n)) return done.get(n); done.set(n, null); let v = null;
    if (at.has(n)) { const L = lexer(s, at.get(n)); v = L.next(); if (v && typeof v === 'object' && !Array.isArray(v)) { const m = /^\s*stream\r?\n?/.exec(s.slice(L.i, L.i + 40)); if (m) { const a = L.i + m[0].length; let len = get(v.Length); if (!(len >= 0) || !/^\s*endstream/.test(s.slice(a + len, a + len + 20))) { const e = s.indexOf('endstream', a); len = (e < 0 ? s.length : e) - a; } v = { ...v, _raw: buf.subarray(a, a + len) }; } } }
    else if (inside.has(n)) v = inside.get(n);
    done.set(n, v); return v;
  }
  const data = o => { try { return unfilter(o._raw, o, get); } catch { return null; } };
  for (const n of [...at.keys()]) { const o = load(n); if (o?.Type?.n === 'ObjStm' && o._raw) { const d = data(o)?.toString('latin1'); if (!d) continue; const L = lexer(d), idx = []; for (let k = 0; k < get(o.N); k++) idx.push([L.next(), L.next()]); for (const [id, off] of idx) if (!at.has(id)) inside.set(id, lexer(d, get(o.First) + off).next()); } }
  const all = [...at.keys(), ...inside.keys()], root = all.map(load).filter(o => o?.Type?.n === 'Catalog').at(-1); if (!root) return { text: '', pages: 0 };
  done.forEach((v, k) => { if (v === null) done.delete(k); });
  const pages = [], seen = new Set();
  (function walk(r, res) { const p = get(r); if (!p || seen.has(p) || pages.length > 200) return; seen.add(p); res = get(p.Resources) ?? res; if (get(p.Kids)) get(p.Kids).forEach(k => walk(k, res)); else pages.push({ p, res }); })(root.Pages, {});
  const fonts = new Map();
  function font(f) {
    if (fonts.has(f)) return fonts.get(f); const two = f.Subtype?.n === 'Type0', map = new Map(), W = new Map(); let dw = two ? 1000 : 500;
    const cm = get(f.ToUnicode), hex = h => Buffer.from(h, 'latin1'), num = h => [...hex(h)].reduce((n, b) => n * 256 + b, 0), uni = h => { const b = Buffer.from(hex(h)); return b.length % 2 ? b.toString('latin1') : b.swap16().toString('utf16le'); };
    let bytes = two ? 2 : 1;
    if (cm?._raw) {
      const L = lexer(data(cm)?.toString('latin1') ?? ''); let st = [];
      for (let t; (t = L.next()) !== undefined;) if (t instanceof Op) {
        if (t.o === 'endcodespacerange' && typeof st[0] === 'string' && two) bytes = st[0].length;
        if (t.o === 'endbfchar') for (let i = 0; i + 1 < st.length; i += 2) map.set(num(st[i]), uni(st[i + 1]));
        if (t.o === 'endbfrange') for (let i = 0; i + 2 < st.length; i += 3) { const a = num(st[i]), z = Math.min(num(st[i + 1]), a + 65535), d = st[i + 2]; for (let c = a; c <= z; c++) { if (Array.isArray(d)) map.set(c, uni(d[c - a] ?? '')); else { const u = uni(d), l = u.codePointAt(u.length - 1); map.set(c, u.slice(0, -1) + String.fromCodePoint((l || 0) + c - a)); } } }
        st = [];
      } else st.push(t);
    } else if (!two) {
      const dec = new TextDecoder('windows-1252'); for (let c = 32; c < 256; c++) map.set(c, dec.decode(Uint8Array.of(c)));
      const G = { space: ' ', period: '.', comma: ',', question: '?', hyphen: '-', colon: ':', semicolon: ';', slash: '/', parenleft: '(', parenright: ')', quoteright: '’', quoteleft: '‘', quotedblleft: '“', quotedblright: '”', bullet: '•', endash: '–', emdash: '—', zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', fi: 'fi', fl: 'fl', percent: '%', plus: '+', equal: '=', exclam: '!', quotesingle: "'" };
      let c = 0; for (const x of get(get(f.Encoding)?.Differences) ?? []) if (typeof x === 'number') c = x; else if (x?.n) { map.set(c++, G[x.n] ?? (/^[A-Za-z]$/.test(x.n) ? x.n : /^uni[0-9A-F]{4}$/.test(x.n) ? String.fromCharCode(parseInt(x.n.slice(3), 16)) : '')); }
    }
    if (two) { const d = get(get(f.DescendantFonts)?.[0]) ?? {}; dw = get(d.DW) ?? 1000; const w = get(d.W) ?? []; for (let i = 0; i < w.length;) { const a = get(w[i]), b = get(w[i + 1]); if (Array.isArray(b)) { b.forEach((x, k) => W.set(a + k, get(x))); i += 2; } else { for (let c = a; c <= Math.min(b, a + 9999); c++) W.set(c, get(w[i + 2])); i += 3; } } }
    else (get(f.Widths) ?? []).forEach((x, k) => W.set((get(f.FirstChar) ?? 0) + k, get(x)));
    const k = f.Subtype?.n === 'Type3' ? (get(f.FontMatrix)?.[0] ?? .001) : .001;
    const out = t => { let u = '', w = 0; for (let i = 0; i + bytes <= t.length; i += bytes) { let c = 0; for (let j = 0; j < bytes; j++) c = c * 256 + t.charCodeAt(i + j); u += map.get(c) ?? ''; w += (W.get(c) ?? dw) * k; } return [u, w, t.length / bytes]; };
    fonts.set(f, out); return out;
  }
  const mul = (a, b) => [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3], a[4] * b[0] + a[5] * b[2] + b[4], a[4] * b[1] + a[5] * b[3] + b[5]];
  const text = pages.map(({ p, res }) => {
    const bits = [];
    (function run(src, res, ctm, deep) {
      const L = lexer(src), F = get(res?.Font) ?? {}, X = get(res?.XObject) ?? {}; let st = [], keep = [], tm = [1, 0, 0, 1, 0, 0], lm = tm, f = null, size = 1, lead = 0, cs = 0, ws = 0, hz = 1;
      const show = t => { if (!f || typeof t !== 'string') return; const [u, w, n] = f(t), M = mul(tm, ctm), adv = (w * size + n * cs + (t.split(' ').length - 1) * ws) * hz; if (u) bits.push({ x: M[4], y: M[5], e: M[4] + adv * Math.hypot(M[0], M[1]) * Math.sign(M[0] || 1), h: size * Math.hypot(M[2], M[3]), u }); tm = mul([1, 0, 0, 1, adv, 0], tm); };
      const line = (x, y) => { lm = tm = mul([1, 0, 0, 1, x, y], lm); };
      for (let t, n = 0; (t = L.next()) !== undefined && n < 2e6; n++) {
        if (!(t instanceof Op)) { st.push(t); continue; } const a = st; st = [];
        switch (t.o) {
          case 'q': keep.push([ctm, f, size, lead, cs, ws, hz]); break; case 'Q': if (keep.length) [ctm, f, size, lead, cs, ws, hz] = keep.pop(); break;
          case 'cm': if (a.length === 6) ctm = mul(a, ctm); break; case 'BT': tm = lm = [1, 0, 0, 1, 0, 0]; break;
          case 'Tf': { const o = get(F[a[0]?.n]); f = o ? font(o) : null; size = a[1] ?? 1; break; }
          case 'Tm': if (a.length === 6) tm = lm = a; break; case 'Td': line(a[0], a[1]); break; case 'TD': lead = -a[1]; line(a[0], a[1]); break; case 'T*': line(0, -lead); break;
          case 'TL': lead = a[0]; break; case 'Tc': cs = a[0]; break; case 'Tw': ws = a[0]; break; case 'Tz': hz = a[0] / 100; break;
          case 'Tj': show(a[0]); break; case "'": line(0, -lead); show(a[0]); break; case '"': ws = a[0]; cs = a[1]; line(0, -lead); show(a[2]); break;
          case 'TJ': (a[0] ?? []).forEach?.(x => { if (typeof x === 'number') tm = mul([1, 0, 0, 1, -x / 1000 * size * hz, 0], tm); else show(x); }); break;
          case 'Do': { const o = get(X[a[0]?.n]); if (o?.Subtype?.n === 'Form' && deep < 6) { const d = data(o); if (d) run(d.toString('latin1'), get(o.Resources) ?? res, mul(get(o.Matrix) ?? [1, 0, 0, 1, 0, 0], ctm), deep + 1); } break; }
          case 'BI': { const e = src.slice(L.i).search(/\sEI\s/); if (e >= 0) L.i += e + 4; break; }
        }
      }
    })([get(p.Contents)].flat().map(get).map(c => (c?._raw && data(c)?.toString('latin1')) || '').join('\n'), res, [1, 0, 0, 1, 0, 0], 0);
    return lines(bits);
  });
  return { text: text.join('\n\n'), pages: pages.length };
}
// Puts pieces of text back into lines: top to bottom, left to right, with tabs for wide gaps and blank lines for tall ones.
function lines(bits) {
  const rows = []; [...bits].filter(b => b.u.trim()).sort((a, b) => b.y - a.y).forEach(b => { const r = rows.at(-1); if (r && Math.abs(r.y - b.y) < Math.max(r.h, b.h) * .45) { r.b.push(b); r.h = Math.max(r.h, b.h); } else rows.push({ y: b.y, h: b.h || 10, b: [b] }); });
  return rows.map((r, i) => { let o = '', e = null; r.b.sort((a, b) => a.x - b.x).forEach(b => { const g = e === null ? 0 : b.x - e; o += (g > r.h * 1.8 ? '\t' : g > r.h * .16 && !/\s$/.test(o) && !/^\s/.test(b.u) ? ' ' : '') + b.u; e = Math.max(e ?? b.e, b.e); }); return (i && rows[i - 1].y - r.y > Math.max(r.h, rows[i - 1].h) * 2.1 ? '\n' : '') + o.trim(); }).join('\n');
}
module.exports = { pdfText, lines };

},
"importer": function (module, exports, require, __dirname) {
'use strict';
// Finds the questions and answers in a teacher's own file, however they are laid out, and writes them as an answer key.
const { parse, unparse, norm } = require('./public/key');
const NUM = /^(?:q(?:uestion)?|item|no\.?|pregunta|tanong|第)?\s*[#(（]?\s*(\d{1,3})\s*(?:[.)、）:：．]|題|题|問|问)\s*(?=\S)/i, LET = /^(?:[(（]\s*([a-hA-H])\s*[)）]|([a-hA-H])\s*[.)、）:：．])\s*(?=\S)/, DOT = /^(?:[-*•●▪■‣○◦□☐–—·]|[✓✔☑])\s+/;
const ANS = /^(?:(?:the\s+|correct\s+|possible\s+|accepted\s+|model\s+)*(?:answers?|ans)|key|a|正解|正確答案|正确答案|參考答案|参考答案|答案|答|respuestas?(?: correctas?)?|mga sagot|sagot|réponses?|antwort(?:en)?|jawaban)\s*(?:\(s\))?\s*[:：=]\s*/i;
const KEYHEAD = /^(?:the\s+|correct\s+|quiz\s+|teacher'?s?\s+)*(?:answers?(?:\s+(?:key|sheet))?|key|解答|答案卷?|參考答案|参考答案|respuestas|clave(?: de respuestas)?|mga sagot|susi sa pagwawasto)\s*[:：]?$/i;
const PTS = [/\s*[([（]\s*(\d{1,3})\s*(?:points?|pts?\.?|%|分|puntos?|puntos)?\s*[)\]）]$/i, /\s*[-–—=:|\t]?\s*\b(\d{1,3})\s*(?:points?|pts?\.?|分|puntos?)$/i, /\s*[-–—=:|\t]\s*(\d{1,3})\s*%$/, /\s*(?:[|=\t]|\s[-–—:]|:)\s*(\d{1,3})$/];
const clean = s => String(s ?? '').replace(/[\u200b-\u200f\u2060\ufeff\u00ad]/g, '').replace(/\u00a0/g, ' ').replace(/^[\s_]+|[\s_]+$/g, '').replace(/ {2,}/g, ' ');
function withPoints(s) { for (const r of PTS) { const m = s.match(r); if (m && +m[1] > 0 && m.index > 0) return { t: clean(s.slice(0, m.index)), p: +m[1] }; } return { t: clean(s), p: 0 }; }
const many = s => (/[;；]/.test(s) ? s.split(/[;；]/) : (s.match(/[,，、]/g) ?? []).length >= 2 ? s.split(/[,，、]|\s(?:and|or)\s/) : [s]).map(clean).filter(Boolean);
const PICK = /^(?:\(?[a-h]\)?)(?:\s*(?:,|&|and|\/|\s)\s*\(?[a-h]\)?)*[.)]?$/i;
const newQ = (q, n = 0) => ({ q: clean(q), n, opt: [], a: [], pick: null });

// Works out which choices an answer such as "B", "a, c" or "B) Heart" points to.
function choose(o, s) {
  s = clean(s); if (!o.opt.length) return many(s).map(withPoints);
  if (PICK.test(s)) { const l = s.toLowerCase().match(/[a-h]/g).map(c => o.opt[c.charCodeAt(0) - 97]).filter(Boolean); if (l.length) return l; }
  if (/^[\d\s,;&]+$/.test(s) && !o.opt.some(x => x.t === s)) { const l = s.match(/\d+/g).map(n => o.opt[n - 1]).filter(Boolean); if (l.length) return l; }
  const m = s.match(LET); if (m) { const x = o.opt[(m[1] ?? m[2]).toLowerCase().charCodeAt(0) - 97]; if (x) return [x]; }
  const same = o.opt.filter(x => norm(x.t) === norm(s)); return same.length ? same : many(s).map(withPoints);
}
// A line such as "Picture: cat.jpg" under a question names the file that belongs to it.
const NAMED = /^[ \t]*\[?[ \t]*(?:picture|photo|image|sound|audio|video|media|圖片|图片|聲音|声音)[ \t]*[:：][ \t]*([^\]\n]+?\.\w{3,4})[ \t]*\]?[ \t]*$/gim, TOK = /^⟦(.+)⟧$/, last = f => f.trim().split(/[\\/]/).pop();
/* rows and columns */
const HEAD = { q: /^(?:questions?|question text|prompts?|terms?|題目|题目|問題|问题|pregunta|tanong|front|clue)\b|^(?:題目|题目|問題|问题)/i, right: /correct|right answer|^key$|正確|正确|正解|correcta|solution/i, a: /answer|option|choice|response|definition|答案|選項|选项|回答|respuesta|opci[oó]n|sagot|back/i, p: /point|score|分數|分数|配分|puntos|puntos|percent|%/i, skip: /time|limit|image|picture|link|url|explan|feedback|tag|categor|type|topic|difficulty|level|編號|编号|^no\.?$|^#$|^id$/i };
function fromRows(rows) {
  rows = rows.map(r => r.map(clean)).filter(r => r.some(Boolean)); const out = []; let head = null, at = -1;
  for (let i = 0; i < Math.min(rows.length, 15); i++) if (rows[i].some(c => HEAD.q.test(c) && c.length < 60) && rows[i].filter(c => HEAD.a.test(c) || HEAD.right.test(c)).length && rows[i].every(c => c.length < 90)) { head = rows[i]; at = i; break; }
  if (head) {
    const kind = head.map(c => (/picture|photo|image|sound|audio|media|圖片|图片/i.test(c) && !HEAD.q.test(c) ? 'm' : HEAD.skip.test(c) && !HEAD.right.test(c) && !/^question/i.test(c) ? 'x' : HEAD.right.test(c) ? 'r' : HEAD.q.test(c) ? 'q' : HEAD.p.test(c) ? 'p' : HEAD.a.test(c) ? 'a' : 'x')); const qi = kind.indexOf('q');
    for (const r of rows.slice(at + 1)) {
      if (/\(replace this example\)/i.test(r[qi])) continue;
      let o = r[qi] && !(out.at(-1) && norm(out.at(-1).q) === norm(r[qi])) ? newQ(r[qi]) : out.at(-1); if (!o) continue; if (o !== out.at(-1)) out.push(o); const opt = [], f = r[kind.indexOf('m')]; if (f) o.f = last(f);
      kind.forEach((k, i) => { if (k === 'a' && r[i]) { const p = kind[i + 1] === 'p' ? parseFloat(r[i + 1]) : kind.filter(x => x === 'p').length === 1 && kind.filter(x => x === 'a').length === 1 ? parseFloat(r[kind.indexOf('p')]) : 0; (kind.includes('r') ? [r[i]] : r[i].split(/;/)).map(withPoints).filter(x => x.t).forEach(x => opt.push(p > 0 ? { ...x, p: Math.round(p) } : x)); } else if (k === 'a') opt.push(null); });
      const right = kind.indexOf('r'); if (right >= 0 && r[right]) { o.opt = opt; o.a.push(...choose(o, r[right])); } else o.a.push(...opt.filter(Boolean));
      o.opt = [];
    }
    return out;
  }
  const lead = rows.filter(r => /^\(?\d{1,3}[.)]?$/.test(r[0] ?? '')).length > rows.length * .6 && rows.some(r => r.length > 2 || (r[1] && !/^\d+$/.test(r[1])));
  for (let r of rows) {
    if (TOK.test(r[0])) { if (out.length) out.at(-1).f = r[0].match(TOK)[1]; continue; }
    if (lead) r = r.slice(1); const m = !lead && r[0]?.match(NUM), q = m ? r[0].slice(m[0].length) : r[0], rest = r.slice(1); if (!q && !rest.some(Boolean)) continue;
    let o = q && !(out.at(-1) && norm(out.at(-1).q) === norm(q)) ? newQ(q, m ? +m[1] : 0) : out.at(-1); if (!o) continue; if (o !== out.at(-1)) out.push(o);
    rest.forEach((c, i) => { if (!c) return; if (/^\d{1,3}(\.\d+)?%?$/.test(c) && i && rest[i - 1] && !/^\d+$/.test(rest[i - 1])) return; const p = /^\d{1,3}(\.\d+)?%?$/.test(rest[i + 1] ?? '') && !/^\d+$/.test(c) ? Math.round(parseFloat(rest[i + 1])) : 0; c.split(/;/).map(withPoints).filter(x => x.t).forEach(x => o.a.push(p ? { ...x, p } : x)); });
  }
  return out;
}
/* ordinary writing */
function fromLines(L) {
  const out = [], key = new Map(), nums = L.filter(l => NUM.test(l)).length, asks = L.filter(l => /[?？]\s*$/.test(l)).length, plain = nums < 2 && asks < 2, keyed = L.some(l => KEYHEAD.test(clean(l))); let cur = null, inKey = false, gap = true;
  const put = q => { cur = q; out.push(q); };
  const answer = s => { const mark = /^[*✓✔☑]\s*|\s*(?:[*✓✔☑]|\((?:correct|right)\))$/i.test(s), x = withPoints(s.replace(/^[*✓✔☑]\s*|\s*(?:[*✓✔☑]|\((?:correct|right)\))$/gi, '')); if (x.t) cur.opt.push({ ...x, mark }); };
  for (let i = 0; i < L.length; i++) {
    let l = clean(L[i].replace(/\t+/g, '\t')); if (!l) { gap = true; continue; } if (TOK.test(l)) { if (cur) cur.f = l.match(TOK)[1]; continue; }
    if (KEYHEAD.test(l) && out.length) { inKey = true; continue; }
    if (inKey) { // "1. B  2. C" or one answer on each line
      const parts = l.split(/(?:\s{2,}|\t|[,;]\s*|\s)(?=\(?\d{1,3}\s*[.)、:：-]\s*\S)/); let hit = false; for (const p of parts) { const m = clean(p).match(/^\(?(\d{1,3})\s*[.)、:：\-–]*\s*(\S.*)$/); if (m) { key.set(+m[1], m[2]); hit = true; } } if (hit) { gap = false; continue; }
      if (!/[?？]$/.test(l)) continue; inKey = false;
    }
    const a = l.match(ANS); if (a && cur && l.length > a[0].length) { cur.a.push(...choose(cur, l.slice(a[0].length))); gap = false; continue; } if (a && cur && l.length <= a[0].length) { gap = false; continue; }
    if (/^q\s*[:：]\s*/i.test(l)) { put(newQ(l.replace(/^q\s*[:：]\s*/i, ''))); gap = false; continue; }
    const inline = l.split(/\s+(?=[(（]?[b-hB-H]\s*[.)）]\s+\S)/), let_ = l.match(LET);
    if (cur && let_ && (inline.length > 1 || (let_[1] ?? let_[2]).toLowerCase().charCodeAt(0) - 97 <= cur.opt.length)) { (inline.length > 1 ? inline : [l]).forEach(x => answer(clean(x).replace(LET, ''))); gap = false; continue; }
    const n = l.match(NUM);
    if (n && /\S/.test(l.slice(n[0].length)) && !(cur && !gap && cur.n === 0 && /[?？:：]$/.test(cur.q) && nums > 1 && asks && !/[?？]/.test(l))) {
      let q = l.slice(n[0].length); const w = q.search(/\s[(（]?[aA]\s*[.)）]\s+\S/); // choices on the same line
      const same = w < 0 && q.match(/^(.{6,}?[?？])\s*(?:[-–—:]\s*)?(\S.*)$/); put(newQ(w > 0 ? q.slice(0, w) : same ? same[1] : q, +n[1])); if (w > 0) q.slice(w).split(/\s+(?=[(（]?[a-hA-H]\s*[.)）]\s+\S)/).filter(x => clean(x)).forEach(x => answer(clean(x).replace(LET, ''))); else if (same) cur.a.push(...choose(cur, same[2].replace(ANS, ''))); gap = false; continue;
    }
    if (cur && n && !gap) { answer(l.slice(n[0].length)); continue; }
    if (cur && (DOT.test(l) || (/^[*✓✔☑]/.test(l) && LET.test(l.slice(1).trim())))) { const mk = l.match(/^[*✓✔☑]\s*/)?.[0] ?? '', r = l.slice(mk.length).replace(DOT, ''); answer((mk && LET.test(r) ? '✓' : mk) + r.replace(LET, '')); gap = false; continue; }
    const same = l.match(/^(.{6,}?[?？])\s*(?:[-–—:\t]\s*)?(\S.*)$/);
    if (/[?？]$/.test(l)) { if (cur && !cur.opt.length && !cur.a.length && !gap && cur.n && !/[?？]$/.test(cur.q)) cur.q += ' ' + l; else put(newQ(l.replace(/^#+\s*/, ''))); }
    else if (same && !(cur && cur.n && nums > 1)) { put(newQ(same[1])); cur.a.push(...choose(cur, same[2].replace(ANS, ''))); }
    else if (/^#+\s/.test(l) || (plain && gap) || !cur) { if (nums > 1 && !cur) { gap = false; continue; } put(newQ(l.replace(/^#+\s*/, ''))); }
    else if (cur.opt.length || cur.a.length) { if (gap && nums > 1) continue; if (/^[a-z]/.test(l) && !gap && cur.opt.length && cur.opt.at(-1).t.length > 30) cur.opt.at(-1).t += ' ' + l; else answer(l); }
    else if (cur.n && !/[?？:：.。_]$/.test(cur.q) && !gap && /^[a-z(]/.test(l) && (keyed || cur.q.length > 25)) cur.q += ' ' + l;
    else answer(l);
    gap = false;
  }
  for (const o of out) if (o.opt.length > 1 && o.opt.every(x => x.mark)) o.opt.forEach(x => { x.mark = false; });
  for (const o of out) { if (o.n && key.has(o.n)) { o.a = choose(o, key.get(o.n)); key.delete(o.n); } if (!o.a.length && !o.opt.length) { const m = o.q.match(/^(.{4,}?)\s*(?:\t|\s[-–—=→]\s|\s*=\s*|[:：]\s*)(\S.*)$/); if (m) { o.q = clean(m[1]); o.a = many(m[2]).map(withPoints); } } }
  return out;
}
// Quizzes from Moodle: "Question {=right ~wrong}"
const gift = t => [...t.replace(/^\s*\/\/.*$/gm, '').matchAll(/(?:::[^:]*::)?\s*(?:\[\w+\])?([^{}]+?)\s*\{([^{}]*)\}([^\n{}]*)/g)].map(m => { const o = newQ(`${m[1].trim()}${m[3].trim() ? ' ____ ' + m[3].trim() : ''}`), b = m[2].trim(); o.a = /^(T|TRUE|F|FALSE)$/i.test(b) ? [{ t: /^T/i.test(b) ? 'True' : 'False', p: 0 }] : [...b.matchAll(/(?:=|~%100%|~%\d+%)\s*([^=~#]+)/g)].map(x => ({ t: clean(x[1].replace(/\s*->.*$/s, '')), p: 0 })); return o; });
function fromJson(j) {
  const o = [], S = v => (typeof v === 'string' || typeof v === 'number' ? String(v) : v && typeof v === 'object' ? S(v.text ?? v.answer ?? v.value ?? v.title ?? '') : '');
  (function walk(v) { if (Array.isArray(v)) return v.forEach(walk); if (!v || typeof v !== 'object') return; const q = S(v.question ?? v.q ?? v.prompt ?? v.term ?? v.title), c = v.correct_answer ?? v.correctAnswer ?? v.correct ?? v.answer ?? v.definition, l = v.answers ?? v.options ?? v.choices ?? v.incorrect_answers;
    if (q && (c !== undefined || Array.isArray(l))) { const n = newQ(q); if (Array.isArray(l) && c === undefined) { const r = l.filter(x => x && typeof x === 'object' && (x.correct ?? x.isCorrect)); n.a = (r.length ? r : l).map(x => ({ t: clean(S(x)), p: Math.round(+(x?.points ?? x?.p) || 0) })); } else { n.opt = (Array.isArray(l) ? l : []).map(x => ({ t: clean(S(x)), p: 0 })); const i = [c].flat(); n.a = i.flatMap(x => (Number.isInteger(x) && n.opt[x] ? [n.opt[x]] : choose(n, S(x)))); } if (n.a.length) return o.push(n); } Object.values(v).forEach(walk); })(j);
  return o;
}
function find(text) {
  const T = String(text).replace(/\r\n?/g, '\n').replace(/[\u2028\u2029\v\f]/g, '\n').replace(NAMED, (x, f) => `⟦${last(f)}⟧`), bareT = T.replace(/^⟦.+⟧$\n?/gm, ''); let L = T.split('\n'), qs, note = ''; const full = L.filter(l => l.trim());
  if (/^\s*[[{]/.test(T)) try { qs = fromJson(JSON.parse(T)); } catch { /* not JSON */ }
  if (!qs?.length && /\{[^{}]*[=~][^{}]*\}|\{\s*(?:T|F|TRUE|FALSE)\s*\}/i.test(T)) qs = gift(bareT);
  if (!qs?.length) { // already written the way this game writes it?
    const named = new Map(T.split(/\n\s*\n/).map(b => b.split('\n').map(l => l.trim()).filter(Boolean)).map(b => [b[0]?.replace(/^#\s*/, ''), b.map(l => l.match(TOK)?.[1]).find(Boolean)])), own = parse(bareT), blocks = bareT.split(/\n\s*\n/).map(b => b.split('\n').map(l => l.trim()).filter(Boolean)).filter(b => b.length > 1), pts = blocks.flatMap(b => b.slice(1)); if (own.out.length && !T.includes('\t') && pts.filter(l => /\s[-–=|:,]\s*\d{1,3}$/.test(l)).length > pts.length * .8 && !blocks.some(b => NUM.test(b[1]) || LET.test(b[1])) && !blocks.some(b => b.slice(1).some(l => /^[(（]?\d{1,3}[.)、．]\s+\S/.test(l)))) return done(own.out.map(q => ({ ...q, f: named.get(q.q), own: true })), '');
  }
  if (!qs?.length) { // tables become rows; the writing around them is read as lines
    const tab = full.filter(l => l.includes('\t')).length;
    const titled = full.some(l => { const c = l.split('\t'); return c.length > 1 && HEAD.q.test(c[0].trim()) && c.some(x => HEAD.a.test(x.trim()) || HEAD.right.test(x.trim())); });
    if ((titled || tab > full.length * .5) && tab > 1 && !full.some(l => LET.test(l.trim()) && !l.includes('\t'))) { qs = T.split(/\n\s*\n/).flatMap(b => { const r = b.split('\n').filter(l => l.includes('\t') || /\S/.test(l)).map(l => l.split('\t')); return r.some(x => x.length > 1) ? [r] : []; }); const joined = qs.length > 1 && !qs.slice(1).some(r => r[0].some(c => HEAD.q.test(c))) ? [qs.flat()] : qs; qs = joined.flatMap(fromRows); }
    if (!qs?.some(q => q.a.length) && !T.includes('(replace this example)')) qs = fromLines(L.map(l => l.replace(/\s+$/, '')));
  }
  return done(qs, note);
}
function done(qs, note) {
  if (!qs.length) return { text: '', count: 0, bare: [], all: 0, note, want: [] };
  const out = [], bare = [], want = []; let all = 0, at = 0; const f = qs[0]; if (qs.length > 1 && !f.own && !f.a.length && !f.opt.length && !f.n && !/[?？]$/.test(f.q)) qs = qs.slice(1); // the title
  for (const q of qs) {
    at++; if (q.own) { out.push(q); want.push({ q: q.q, n: at, f: q.f }); continue; }
    const marked = q.opt?.filter(o => o?.mark) ?? []; let a = q.a.length ? q.a : marked.length ? marked : (q.opt ?? []).filter(Boolean); if (!q.a.length && !marked.length && a.length > 1 && a.every(x => !x.p)) all++;
    if (a.length > 1 && a.every(x => x.p || /\s\d{1,3}\s*%$/.test(x.t))) a = a.map(x => (x.p ? x : { t: x.t.replace(/\s*\d{1,3}\s*%$/, ''), p: +x.t.match(/(\d{1,3})\s*%$/)[1] }));
    const seen = new Set(); a = a.map(x => ({ t: clean(x.t).replace(/[/／]/g, ' / ').replace(/\s*\n\s*/g, ' ').replace(/([^.])\.$/, '$1'), p: x.p })).filter(x => x.t && !seen.has(norm(x.t) || x.t) && seen.add(norm(x.t) || x.t)).slice(0, 8);
    const t = clean(q.q).replace(/\s*\n\s*/g, ' ').replace(/\s*[(（](?:\d+\s*(?:points?|pts?|marks?|分))[)）]\s*$/i, '').slice(0, 220); if (!t || !/[\p{L}\p{N}]/u.test(t)) continue;
    want.push({ q: t, n: q.n || at, f: q.f }); if (!a.length) { bare.push(t); continue; }
    const some = a.some(x => x.p > 0); out.push({ q: t, a: a.map((x, i) => ({ w: x.t.split(' / ').map(w => clean(w).slice(0, 60)).filter(Boolean), p: Math.min(999, x.p || (some ? 5 : Math.max(5, 40 - i * 6))) })).filter(x => x.w.length) });
  }
  return { text: unparse(out), count: out.length, bare, all, note, want };
}
// Questions in one file and their answers in another are put together by their numbers.
function findAll(texts) {
  if (texts.length > 1) { const j = texts.map(find), lone = j.findIndex((r, i) => r.count === 0 && r.bare.length > 1); if (lone >= 0 || j.some(r => !r.count)) { const order = lone >= 0 ? [lone, ...texts.keys()].filter((v, i, a) => a.indexOf(v) === i) : [...texts.keys()], r = find(texts[order[0]] + '\n\nAnswer key\n' + order.slice(1).map(i => texts[i].replace(new RegExp(KEYHEAD.source, 'gim'), '').replace(/\t/g, ' ')).join('\n')); if (r.count > Math.max(...j.map(x => x.count))) return r; }
    const seen = new Set(), l = j.flatMap(r => parse(r.text).out).filter(q => !seen.has(norm(q.q)) && seen.add(norm(q.q))); // the same page twice counts once
    return { text: unparse(l), count: l.length, bare: [...new Set(j.flatMap(r => r.bare))].filter(q => !seen.has(norm(q))), all: j.reduce((n, r) => n + r.all, 0), want: j.length > 1 && j.filter(r => r.want.length).length > 1 ? j.flatMap(r => r.want.map(w => ({ ...w, n: 0 }))) : j.flatMap(r => r.want) }; }
  return find(texts[0] ?? '');
}
// Finds the question each picture or sound belongs to: by the name written beside the question, by the number at the start of the file's name, or by words both share.
function pair(want, text, names) {
  const qs = parse(text).out, out = [], left = [], used = new Set(), stem = n => last(n).replace(/\.\w+$/, ''), key = s => norm(String(s).replace(/[_-]+/g, ' ')), take = (w, i) => { if (!w || used.has(w.q)) return false; used.add(w.q); out.push({ i, q: w.q }); return true; };
  names.forEach((n, i) => { const f = last(n).toLowerCase(), s = stem(n).toLowerCase(); if (!take(want.find(w => w.f && !used.has(w.q) && (w.f.toLowerCase() === f || stem(w.f).toLowerCase() === s)), i)) left.push(i); });
  const words = left.splice(0).filter(i => { const m = stem(names[i]).match(/^(?:q(?:uestion)?|no|item|picture|photo|image|img|sound|audio|track)?[\s_.#-]*0*(\d{1,3})(?!\d)/i); return !(m && take(want.find(w => w.n === +m[1]), i)); });
  for (const i of words) { const s = key(stem(names[i])), hit = s.length > 2 ? want.filter(w => !used.has(w.q) && (` ${key(w.q)} `.includes(` ${s} `) || qs.find(q => q.q === w.q)?.a.some(a => a.w.some(x => key(x) === s)))) : []; if (hit.length !== 1 || !take(hit[0], i)) left.push(i); }
  return { out, left };
}
module.exports = { find, findAll, pair };

},
"season": function (module, exports, require, __dirname) {
'use strict';
// The class league. Every finished game is kept as a small record, and the table is always worked out again
// from those records, so removing a game or joining two names together never leaves a wrong total behind.
const G = require('./game');
const LEVELS = [['Rookie', 0], ['Bronze', 100], ['Silver', 300], ['Gold', 700], ['Platinum', 1400], ['Diamond', 2500], ['Legend', 4000]];
const PER_RIGHT = 10; // for every question with a right answer, even when someone else was faster
const key = s => String(s).normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
const levelOf = pts => LEVELS.findLastIndex(l => pts >= l[1]);
const rank = (l, v) => p => 1 + l.filter(o => v(o) > v(p)).length;

// What one finished game adds to the season.
function entry(g, at) {
  const rounds = g.rounds.filter(rd => rd.done && !rd.duel), all = [...g.players.values()], end = G.scores(g), half = G.scores(g, Math.floor(rounds.length / 2)), mid = Math.floor(rounds.length / 2) > 0;
  const team = g.teams.map((_, i) => all.filter(p => p.team === i).reduce((n, p) => n + end.get(p.id).score, 0)), best = Math.max(0, ...team), won = team.filter(s => s === best).length === 1 ? team.indexOf(best) : -1;
  const rd = g.rounds.find(rd => rd.duel && rd.done), duel = rd && rd.duel.map(id => end.get(id)?.score ?? 0), hero = duel && duel[0] !== duel[1] ? rd.duel[duel[0] > duel[1] ? 0 : 1] : null;
  const pos = rank(all, p => end.get(p.id).score), was = rank(all, p => half.get(p.id).score), quick = Math.max(3, ...all.map(p => end.get(p.id).firsts));
  const players = all.map(p => {
    const mine = rounds.filter((_, i) => (p.joined ?? 0) <= i).map(rd => rd.subs.filter(s => s.pid === p.id)), s = end.get(p.id), good = mine.filter(l => l.some(x => x.k >= 0)).length, right = mine.flat().filter(x => x.k >= 0).length, wrong = mine.flat().filter(x => x.k < 0).length;
    if (!mine.length && !s.score) return null;
    const first = s.score > 0 && pos(p) === 1, b = [first && 'crown', s.firsts >= quick && 'quick', mine.length > 2 && good === mine.length && 'sharp', right > 2 && !wrong && 'clean', mid && all.length > 3 && s.score > 0 && pos(p) < 4 && was(p) - pos(p) > 2 && 'climb', hero === p.id && 'duel'].filter(Boolean);
    return { name: p.name, avatar: p.avatar, score: s.score, good, win: first || (won === p.team && right > 0), b };
  }).filter(Boolean);
  return players.length ? { id: g.id, at, set: g.setName, players } : null;
}
function table(games) {
  const t = new Map();
  for (const g of games) for (const p of g.players) {
    const k = key(p.name), e = t.get(k) ?? { pts: 0, games: 0, wins: 0, streak: 0, badges: {} }; t.set(k, e);
    e.name = p.name; e.avatar = p.avatar; e.pts += p.score + p.good * PER_RIGHT; e.games++; e.wins += p.win; e.streak = p.win ? e.streak + 1 : 0;
    for (const b of [...p.b, e.streak && e.streak % 3 === 0 && 'fire', e.games % 5 === 0 && 'here']) if (b) e.badges[b] = (e.badges[b] ?? 0) + 1;
  }
  const l = [...t.values()], pos = rank(l, e => e.pts);
  return l.map(e => ({ ...e, level: levelOf(e.pts), pos: pos(e) })).sort((a, b) => b.pts - a.pts || b.wins - a.wins || a.name.localeCompare(b.name));
}
// The table now, and what the latest game changed.
function view(l) {
  const now = table(l.games), last = l.games.at(-1), before = new Map(table(l.games.slice(0, -1)).map(e => [key(e.name), e])), in_ = new Set(last?.players.map(p => key(p.name)));
  for (const e of now) {
    const o = before.get(key(e.name)); if (!in_.has(key(e.name))) { e.was = o?.pos ?? null; continue; }
    e.gain = e.pts - (o?.pts ?? 0); e.was = o?.pos ?? null; e.up = e.level > (o?.level ?? 0); e.fresh = Object.keys(e.badges).filter(b => e.badges[b] > (o?.badges[b] ?? 0));
  }
  return { id: l.id, name: l.name, season: l.season, table: now, games: l.games.map(g => ({ id: g.id, at: g.at, set: g.set, n: g.players.length })), past: l.past };
}
const podium = t => [3, 2, 1].map(n => ({ pos: n, who: t.filter(e => e.pts > 0 && e.pos === n).map(e => ({ id: key(e.name), name: e.name, avatar: e.avatar, score: e.pts })) })).filter(x => x.who.length);
// Closes the season: its final table is kept, and everyone starts level in the next one.
function crown(l, at) {
  const t = table(l.games); if (!podium(t).length) return false;
  l.past.push({ n: l.season, at, games: l.games.length, table: t, places: podium(t) }); l.season++; l.games = []; return true;
}
// Puts a finished game in, or replaces it if the teacher has just accepted one more answer.
function add(l, e) { const i = l.games.findIndex(x => x.id === e.id); i < 0 ? l.games.push(e) : l.games[i] = e; }
// Gives a student another name. If that name is already in the league, the two become one student.
// Two students who played in the same game can't be the same person.
function rename(l, from, to) {
  const a = key(from), b = key(to); if (!b) return 'empty';
  if (a !== b && l.games.some(g => g.players.some(p => key(p.name) === a) && g.players.some(p => key(p.name) === b))) return 'both';
  const face = [...l.games].reverse().flatMap(g => g.players).find(p => key(p.name) === b)?.avatar;
  for (const g of l.games) for (const p of g.players) if (key(p.name) === a) { p.name = to; if (a !== b && face) p.avatar = face; } else if (key(p.name) === b) p.name = to;
  return null;
}
function remove(l, name) { const k = key(name); for (const g of l.games) g.players = g.players.filter(p => key(p.name) !== k); l.games = l.games.filter(g => g.players.length); for (const s of l.past) { s.table = s.table.filter(e => key(e.name) !== k); s.places = s.places.map(x => ({ ...x, who: x.who.filter(w => key(w.name) !== k) })).filter(x => x.who.length); } }

// Rematch the Misses. A question comes back if fewer than half the class had a right answer, or if an answer was never found.
const missed = r => r.questions.map((q, i) => ({ i, q: q.q, right: q.right, class: q.class, gone: q.answers.filter(a => !a.n).length, slots: q.answers.length })).filter(q => q.gone || q.right * 2 < q.class);
// The hardest question comes last, where the points are highest. Reports from older versions don't hold every
// accepted wording, so those are looked up in the question sets.
function rematch(r, pick, all) {
  const m = missed(r).filter(x => !Array.isArray(pick) || pick.includes(x.i)).sort((a, b) => b.right / (b.class || 1) - a.right / (a.class || 1) || a.gone / a.slots - b.gone / b.slots).slice(0, 20);
  return m.map(({ i }) => { const q = r.questions[i], known = all.find(x => x.q === q.q); return { q: q.q, a: q.answers.map((a, k) => ({ w: q.keys?.[k] ?? known?.a.find(x => x.w[0] === a.text)?.w ?? [a.text], p: a.p })), ...(q.m && { m: q.m }) }; });
}
const before = r => Object.fromEntries(r.questions.map(q => [q.q, { right: q.right, class: q.class }]));
// The share of right answers in the same questions, last time and now.
function gain(r) { const l = r.questions.filter(q => q.before?.class && q.class); if (!l.length) return null; const pc = f => Math.round(l.reduce((n, q) => n + f(q).right, 0) / l.reduce((n, q) => n + f(q).class, 0) * 100); return { was: pc(q => q.before), now: pc(q => q) }; }
module.exports = { LEVELS, key, levelOf, entry, table, view, crown, add, rename, remove, podium, missed, rematch, before, gain };

},
"public/key": function (module, exports, require, __dirname) {
'use strict';
// Reads the teacher's answer key and checks answers against it, in any language. Used by the server and the editor.
// Key format: the question on one line, then "Answer / other wording / 答案 - points" lines, and a blank line between questions.
// A question can carry one picture or sound, on a line such as [picture: 1a2b.webp] or [sound: 3c4d-12s.mp3] (12 seconds long).
const MEDIA = /^\[(picture|sound):\s*([a-z0-9-]{1,60}\.(?:webp|jpg|png|mp3|m4a|wav|ogg|webm))\]$/i;
// The question in Traditional Chinese goes on a line of its own, such as [zh: 說出一顆行星]. Players only see it if they ask.
const inZh = l => l.match(/^\[zh:\s*(\S.*?)\s*\]$/i)?.[1].slice(0, 300);
const media = l => { const m = l.match(MEDIA); return m && { k: m[1].toLowerCase(), f: m[2], s: Math.min(60, +(m[2].match(/-(\d+)s\./)?.[1] ?? 0)) }; };
function parse(text) {
  const out = [], bad = [];
  String(text).replace(/\r/g, '').split(/\n\s*\n/).forEach(b => {
    const L = b.split('\n').map(s => s.trim()).filter(Boolean); if (!L.length) return;
    const m = L.slice(1).map(media).find(Boolean), zh = L.slice(1).map(inZh).find(Boolean), a = L.slice(1).filter(l => !media(l) && !/^\[zh:.*\]$/i.test(l)).map((l, i) => {
      const m = l.match(/^(.*?)\s*[|,:=–-]\s*(\d{1,3})\s*$/);
      return { w: (m ? m[1] : l).split(/[/／]/).map(s => s.trim()).filter(Boolean), p: m ? +m[2] : Math.max(5, 40 - i * 6) };
    }).filter(x => x.w.length).sort((x, y) => y.p - x.p).slice(0, 8);
    const q = L[0].replace(/^#\s*/, '');
    a.length ? out.push({ q, a, ...(m && { m }), ...(zh && { zh }) }) : bad.push(q);
  });
  return { out, bad };
}
const unparse = qs => qs.map(q => q.q + (q.m ? `\n[${q.m.k}: ${q.m.f}]` : '') + (q.zh ? `\n[zh: ${q.zh}]` : '') + '\n' + q.a.map(a => `${a.w.join(' / ')} - ${a.p}`).join('\n')).join('\n\n');
// Puts a picture or sound on the question called q (or takes it away), leaving the rest of the key as the teacher typed it.
function withMedia(text, q, m) {
  let done = false;
  return String(text).replace(/\r/g, '').split(/(\n\s*\n)/).map(b => {
    const L = b.split('\n'), i = L.findIndex(l => l.trim()); if (done || i < 0 || L[i].trim().replace(/^#\s*/, '') !== q) return b;
    done = true; const rest = L.slice(i + 1).filter(l => !media(l.trim())); return [...L.slice(0, i + 1), ...(m ? [`[${m.k}: ${m.f}]`] : []), ...rest].join('\n');
  }).join('');
}
const SMALL = new Set(['a', 'an', 'the', 'my', 'your', 'their', 'to']);
// Ignores capitals, accents, punctuation, full-width letters and plural s, and keeps every writing system.
const norm = s => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replace(/['’]/g, '')
  .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim().split(' ').filter((w, i, all) => all.length === 1 || !SMALL.has(w))
  .map(w => (w.length > 3 && /^[a-z]+$/.test(w) && !w.endsWith('ss') ? w.replace(/s$/, '') : w)).join(' ');
// Chinese, Japanese and Thai are written without spaces, so a word can sit inside a longer answer.
const UNSPACED = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]/u;
function lev(a, b) { let r = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = r[0]; r[0] = i; for (let j = 1; j <= b.length; j++) { const t = r[j]; r[j] = Math.min(r[j] + 1, r[j - 1] + 1, p + (a[i - 1] !== b[j - 1])); p = t; } } return r[b.length]; }
// Returns the position of the matching answer, or -1. Anything that fits two answers equally well is not a match.
function match(guess, ans) {
  const x = norm(guess); if (!x) return -1;
  const tests = [
    w => w === x,
    w => !/\d/.test(w + x) && !UNSPACED.test(w + x) && w.length > 4 && lev(w, x) <= (w.length > 7 ? 2 : 1),
    w => UNSPACED.test(w) && ((w.length > 1 && x.includes(w)) || (x.length > 1 && w.includes(x))),
    w => { const A = w.split(' '), B = x.split(' '); return A.every(t => B.includes(t)) || (x.length > 3 && B.every(t => A.includes(t))); },
  ];
  for (const t of tests) {
    const hit = ans.map((a, i) => (a.w.some(w => t(norm(w))) ? i : -1)).filter(i => i >= 0);
    if (hit.length === 1) return hit[0];
    if (hit.length) return -1;
  }
  return -1;
}
if (typeof module !== 'undefined') module.exports = { inZh, media, withMedia, parse, unparse, norm, match };

},
};
const load = n => { if (!n.startsWith('./')) { if (!PARTS[n]) throw new Error('Missing part: ' + n); return PARTS[n]; } const f = n.slice(2); if (!made[f]) { const m = made[f] = { exports: {} }; defs[f](m, m.exports, load, '/'); } return made[f].exports; };
load('./server');
}
