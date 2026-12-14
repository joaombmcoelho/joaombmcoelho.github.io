const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// theme
document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  const cur = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const next = cur === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch {}
});

// chevron
document.querySelector('[data-scroll-next]')?.addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelector(e.currentTarget.getAttribute('href'))?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
});

// images: fade in on load + zoom (enlarges to fit the screen, loads the sharp full-size file on click)
const zoom = (img) => {
  const nw = +img.dataset.nw || img.naturalWidth, nh = +img.dataset.nh || img.naturalHeight;
  if (!nw || !nh) return;
  const k = Math.min((innerWidth - 48) / nw, (innerHeight - 48) / nh, 2); // fits the viewport, never more than 2× native
  const big = new Image();
  big.alt = img.alt; big.decoding = 'async';
  big.style.width = Math.round(nw * k) + 'px'; big.style.height = Math.round(nh * k) + 'px';
  big.src = img.currentSrc || img.src; // instant (already cached), swapped for the full-size file below
  if (img.dataset.full) { const hi = new Image(); hi.src = img.dataset.full; hi.decode().then(() => { big.src = hi.src; }).catch(() => {}); }
  const o = document.createElement('div'); o.className = 'zoom'; o.append(big);
  document.body.append(o);
  requestAnimationFrame(() => o.classList.add('open'));
  const close = () => { o.classList.remove('open'); setTimeout(() => o.remove(), reduce ? 0 : 300); removeEventListener('keydown', esc); };
  const esc = (e) => e.key === 'Escape' && close();
  o.addEventListener('click', close); addEventListener('keydown', esc);
};
document.querySelectorAll('.prose img, .float img').forEach((img) => {
  const done = () => img.classList.add('loaded');
  img.complete ? done() : img.addEventListener('load', done, { once: true });
  img.addEventListener('click', () => zoom(img));
});

// home: blue wave (first play is started by html.wave-on from <head>) + touch pull-to-refresh
const wave = document.querySelector('[data-wave]');
if (wave && !reduce) {
  root.classList.add('home');
  if (scrollY > 0) root.classList.remove('wave-on');
  let y0 = null, p = 0, raf = 0;
  addEventListener('touchstart', (e) => { y0 = scrollY <= 0 ? e.touches[0].clientY : null; p = 0; }, { passive: true });
  addEventListener('touchmove', (e) => {
    if (y0 === null) return;
    p = Math.max(0, Math.min(1, (e.touches[0].clientY - y0) / 140));
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; root.classList.remove('wave-on'); wave.classList.remove('play'); wave.classList.add('pull'); wave.style.setProperty('--p', p); });
  }, { passive: true });
  addEventListener('touchend', () => {
    if (y0 === null) return; y0 = null; cancelAnimationFrame(raf); raf = 0;
    if (p >= 0.9) location.reload(); // reload replays the wave right away
    else { wave.classList.remove('pull'); wave.style.removeProperty('--p'); }
  });
}
