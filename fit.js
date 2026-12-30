'use strict';
// Makes text as big as its frame allows. A .fitbox holds one .t; data-cap is the tallest a letter may be, as a share of the frame.
function fitText(b) {
  const t = b.firstElementChild, W = b.clientWidth, H = b.clientHeight; if (!t || !W || !H) return;
  let lo = 11, hi = Math.max(12, Math.min(220, H * (+b.dataset.cap || .5)));
  for (let i = 0; i < 9; i++) { const m = i ? (lo + hi) / 2 : hi; t.style.fontSize = m + 'px'; if (t.scrollWidth <= W + 1 && t.offsetHeight <= H + 1) { lo = m; if (!i) break; } else hi = m; }
  t.style.fontSize = lo + 'px';
}
// A frame that changes size, for any reason, gets its text fitted again.
const fitWatch = new ResizeObserver(l => l.forEach(e => e.target.isConnected ? fitText(e.target) : fitWatch.unobserve(e.target)));
const fitAll = (r = document) => r.querySelectorAll('.fitbox').forEach(b => { fitText(b); fitWatch.observe(b); });
document.fonts?.addEventListener('loadingdone', () => fitAll());
const fitbox = (html, cap = .5, c = '') => `<span class="fitbox ${c}" data-cap="${cap}"><span class="t" dir="auto">${html}</span></span>`;
