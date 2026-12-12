(() => {
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const allowed = ['system', 'light', 'dark'];
  let preference = root.dataset.defaultTheme || 'system';
  try {
    const saved = localStorage.getItem('bbeai-theme');
    if (allowed.includes(saved)) preference = saved;
  } catch { /* Theme selection still works when storage is unavailable. */ }
  const apply = () => {
    root.dataset.theme = preference === 'system' ? (media.matches ? 'dark' : 'light') : preference;
  };
  apply();
  media.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    const select = document.querySelector('#theme-select');
    if (!select) return;
    select.value = preference;
    select.closest('.theme-control').hidden = false;
    select.addEventListener('change', () => {
      preference = select.value;
      apply();
      try { localStorage.setItem('bbeai-theme', preference); } catch { /* Optional persistence. */ }
    });
  });
})();
