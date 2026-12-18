const copyButton = document.querySelector('[data-copy]');
if (copyButton && navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  const status = document.querySelector('.status');
  copyButton.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copyButton.dataset.copy); status.textContent = 'Address copied.'; }
    catch { status.textContent = 'Clipboard unavailable. Select the printed address to copy it.'; }
  });
}
const trigger = document.querySelector('.menu-trigger');
const menu = document.querySelector('#mobile-menu');
if (trigger && menu) {
  const closer = menu.querySelector('.menu-close');
  const backdrop = menu.querySelector('.menu-backdrop');
  let previousFocus = null;
  const focusables = () => [...menu.querySelectorAll('.menu-panel button:not([disabled]),.menu-panel a[href]')].filter(el => el.getClientRects().length);
  const closeMenu = () => {
    if (menu.hidden) return;
    menu.hidden = true;
    document.body.classList.remove('menu-open');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-label', 'Open menu');
    (previousFocus?.isConnected ? previousFocus : trigger).focus();
  };
  const openMenu = () => {
    previousFocus = document.activeElement;
    menu.hidden = false;
    document.body.classList.add('menu-open');
    trigger.setAttribute('aria-expanded', 'true');
    trigger.setAttribute('aria-label', 'Close menu');
    closer.focus();
  };
  trigger.addEventListener('click', () => menu.hidden ? openMenu() : closeMenu());
  closer.addEventListener('click', closeMenu);
  backdrop.addEventListener('click', closeMenu);
  menu.querySelectorAll('nav a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (menu.hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); closeMenu(); return; }
    if (event.key !== 'Tab') return;
    const items = focusables();
    if (!items.length) { event.preventDefault(); return; }
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 1050) closeMenu(); });
}
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-inview');
      observer.unobserve(entry.target);
    }
  }, {threshold: .12, rootMargin: '0px 0px -5% 0px'});
  document.querySelectorAll('.band-inner').forEach(node => observer.observe(node));
}
