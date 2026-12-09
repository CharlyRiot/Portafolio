export function initTheme() {
  const toggle = document.querySelector('.theme-toggle');
  const label = toggle.querySelector('.theme-toggle__text');
  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    toggle.setAttribute('aria-pressed', String(theme === 'light'));
    label.textContent = theme === 'light' ? 'Oscuro' : 'Claro';
  };

  apply(document.documentElement.dataset.theme);
  toggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    apply(theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // The current page still honors the selection when storage is unavailable.
    }
  });
}
