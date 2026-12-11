(() => {
  let preference;
  try { preference = localStorage.getItem('mai-website-theme'); } catch { /* Use the system setting. */ }
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const theme = preference === 'light' || preference === 'dark' ? preference : system.matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#080e1b' : '#eef3fa';
})();
