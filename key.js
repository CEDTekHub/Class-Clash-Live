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
