// Theme Toggle functionality

(function() {
  'use strict';

  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  const currentTheme = localStorage.getItem('theme') || 'light';

  // Set initial theme
  setTheme(currentTheme);

  // Theme toggle event listener
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const newTheme = html.classList.contains('dark-mode') ? 'light' : 'dark';
      setTheme(newTheme);
    });
  }

  function setTheme(theme) {
    if (theme === 'dark') {
      html.classList.add('dark-mode');
      html.classList.remove('light-mode');
      localStorage.setItem('theme', 'dark');
      if (themeToggle) {
        themeToggle.innerHTML = '<span class="theme-icon">☀️</span>';
      }
    } else {
      html.classList.remove('dark-mode');
      html.classList.add('light-mode');
      localStorage.setItem('theme', 'light');
      if (themeToggle) {
        themeToggle.innerHTML = '<span class="theme-icon">🌙</span>';
      }
    }
  }

  // Respect system preference if no saved theme
  if (!localStorage.getItem('theme')) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light');
  }
})();
