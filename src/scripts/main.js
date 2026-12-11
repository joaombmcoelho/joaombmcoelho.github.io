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

// images: unblur on load + zoom
document.querySelectorAll('.prose img, .float img').forEach((img) => {
  const done = () => img.classList.add('loaded');
  img.complete ? done() : img.addEventListener('load', done, { once: true });
  img.addEventListener('click', () => {
    const o = document.createElement('div'); o.className = 'zoom';
    const big = new Image(); big.src = img.currentSrc || img.src; big.alt = img.alt; o.append(big);
    document.body.append(o);
    requestAnimationFrame(() => o.classList.add('open'));
    const close = () => { o.classList.remove('open'); setTimeout(() => o.remove(), reduce ? 0 : 400); removeEventListener('keydown', esc); };
    const esc = (e) => e.key === 'Escape' && close();
    o.addEventListener('click', close); addEventListener('keydown', esc);
  });
});

// home: blue wave on open + touch pull-to-refresh
const wave = document.querySelector('[data-wave]');
if (wave && !reduce) {
  root.classList.add('home');
  const play = () => { wave.classList.remove('pull', 'play'); void wave.offsetWidth; wave.classList.add('play'); };
  let first = true;
  try { first = !sessionStorage.getItem('waved'); sessionStorage.setItem('waved', '1'); } catch {}
  const nav = performance.getEntriesByType('navigation')[0];
  if ((nav?.type === 'reload' || first) && scrollY <= 0) setTimeout(play, 150);
  let y0 = null, p = 0;
  addEventListener('touchstart', (e) => { y0 = scrollY <= 0 ? e.touches[0].clientY : null; p = 0; }, { passive: true });
  addEventListener('touchmove', (e) => {
    if (y0 === null) return;
    p = Math.max(0, Math.min(1, (e.touches[0].clientY - y0) / 140));
    wave.classList.remove('play'); wave.classList.add('pull'); wave.style.setProperty('--p', p);
  }, { passive: true });
  addEventListener('touchend', () => {
    if (y0 === null) return; y0 = null; wave.style.removeProperty('--p');
    if (p >= 0.9) { play(); setTimeout(() => location.reload(), 800); } else wave.classList.remove('pull');
  });
}
