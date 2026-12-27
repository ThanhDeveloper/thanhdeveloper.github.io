/** Follows the system theme until the visitor picks one with the toggle. */
export function initTheme() {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const saved = () => {
    try { return localStorage.getItem('theme'); } catch { return null; }
  };

  const apply = (theme) => { root.dataset.theme = theme; };
  apply(saved() ?? (system.matches ? 'dark' : 'light'));
  system.addEventListener('change', (event) => { if (!saved()) apply(event.matches ? 'dark' : 'light'); });

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('theme', next); } catch { /* preference lasts for this visit only */ }
  });
}
