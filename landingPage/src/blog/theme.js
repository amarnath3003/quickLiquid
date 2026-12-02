(() => {
  const key = 'quickliquid-blog-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const metadata = document.querySelector('meta[name="theme-color"]');
  let choice;
  let buttons = [];

  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') choice = saved;
  } catch {
    // The switch can still be used when storage is unavailable.
  }

  function updateTheme() {
    const theme = choice ?? (systemTheme.matches ? 'dark' : 'light');
    document.documentElement.dataset.blogTheme = theme;
    metadata?.setAttribute('content', theme === 'dark' ? '#11131d' : '#f8f9fc');
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
    }
  }

  updateTheme();
  systemTheme.addEventListener('change', updateTheme);
  window.addEventListener('storage', (event) => {
    if (event.key !== key && event.key !== null) return;
    choice = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : undefined;
    updateTheme();
  });

  document.addEventListener('DOMContentLoaded', () => {
    const control = document.querySelector('[data-blog-theme-switch]');
    if (!control) return;
    buttons = [...control.querySelectorAll('[data-theme-choice]')];
    for (const button of buttons) {
      button.addEventListener('click', () => {
        choice = button.dataset.themeChoice;
        try {
          localStorage.setItem(key, choice);
        } catch {
          // Keep the current page's explicit choice.
        }
        updateTheme();
      });
    }
    updateTheme();
    control.hidden = false;
  });
})();
