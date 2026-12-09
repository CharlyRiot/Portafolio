export function initNavigation() {
  const menu = document.querySelector('.site-nav');
  const toggle = document.querySelector('.menu-toggle');
  const links = [...menu.querySelectorAll('a[href^="#"]')];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const scan = document.querySelector('.section-scan');
  let animation;

  function syncLocation() {
    const hash = location.hash || '#inicio';
    for (const link of links) {
      if (link.hash === hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function closeMenu(restoreFocus = false) {
    if (toggle.getAttribute('aria-expanded') !== 'true') return;
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus();
  }

  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu(true);
  });

  window.addEventListener('hashchange', () => {
    syncLocation();
    closeMenu();
    animation?.cancel();
    if (motion.matches) return;
    animation = scan.animate([
      { transform: 'translateX(-105%)', opacity: 0 },
      { opacity: .8, offset: .32 },
      { transform: 'translateX(105%)', opacity: 0 },
    ], { duration: 300, easing: 'ease-in-out' });
  });
  window.addEventListener('pageshow', syncLocation);
  motion.addEventListener('change', () => { if (motion.matches) animation?.cancel(); });
  syncLocation();
}
