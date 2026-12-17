// ==========================================
// MATHBUDDY - UNIFIED STATIC THEME + DARK MODE
// ==========================================

function applyTheme() {
  // Clean up any legacy multi-theme classes
  ['forest', 'candy', 'foodie'].forEach((t) => {
    document.documentElement.classList.remove(`theme-${t}`);
    if (document.body) document.body.classList.remove(`theme-${t}`);
  });

  const isDark = localStorage.getItem('app_dark_mode') === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  updateDarkModeButton(isDark);
}

function toggleDarkMode() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('app_dark_mode', isDark ? 'dark' : 'light');
  updateDarkModeButton(isDark);
  if (typeof playClickSound === 'function') playClickSound();
}

function updateDarkModeButton(isDark) {
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) btn.innerHTML = isDark ? '☀️ Cerah' : '🌙 Gelap';
}

// Initialize immediately to prevent flash
applyTheme();

window.addEventListener('storage', (e) => {
  if (e.key === 'app_dark_mode') applyTheme();
});

document.addEventListener('DOMContentLoaded', applyTheme);
