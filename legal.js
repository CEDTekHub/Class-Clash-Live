'use strict';
document.querySelector('#top').innerHTML = BRAND('Privacy and copyright'); document.querySelector('#foot').innerHTML = SIGN;
// Offered only where a player has joined before.
try {
  const mine = () => Object.keys(localStorage).filter(k => k.startsWith('ccp-')), w = document.querySelector('#wipe'); w.hidden = !mine().length;
  document.querySelector('#clear').onclick = () => { if (!confirm('Clear your name and avatar from this device? If you’re in a game, you’ll leave it.')) return; mine().forEach(k => localStorage.removeItem(k)); w.textContent = 'Cleared. Nothing about you is saved on this device now.'; };
} catch { /* this browser doesn't keep anything */ }
