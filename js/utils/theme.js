/**
 * 题典网 · 深色模式 / 主题管理模块
 * 支持 light / dark / system，持久化到 localStorage('tidian_theme')
 */
(function (global) {
  const STORAGE_KEY = 'tidian_theme';
  const mql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function getSavedPreference() {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      if (val === 'light' || val === 'dark' || val === 'system') return val;
    } catch (_) {}
    return 'light';
  }

  function resolveTheme(pref) {
    if (pref === 'dark') return 'dark';
    if (pref === 'system') return (mql && mql.matches) ? 'dark' : 'light';
    return 'light';
  }

  function applyTheme(pref) {
    const mode = pref || getSavedPreference();
    const resolved = resolveTheme(mode);
    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.setAttribute('data-theme-pref', mode);
    updateThemeButtons(resolved, mode);
    return resolved;
  }

  function setTheme(pref) {
    const next = (pref === 'dark' || pref === 'light' || pref === 'system') ? pref : 'light';
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {}
    const resolved = applyTheme(next);
    window.dispatchEvent(new CustomEvent('tidian:theme-change', { detail: { theme: resolved, pref: next } }));
    return resolved;
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    const resolved = setTheme(next);
    if (typeof window.showToast === 'function') {
      window.showToast(resolved === 'dark' ? '已切换至深色模式' : '已切换至浅色模式', 'info');
    }
    return resolved;
  }

  function updateThemeButtons(resolved) {
    const isDark = resolved === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      btn.setAttribute('title', isDark ? '切换为浅色模式' : '切换为深色模式');
      const sunEl = btn.querySelector('.theme-icon-sun');
      const moonEl = btn.querySelector('.theme-icon-moon');
      if (sunEl) sunEl.classList.toggle('hidden', !isDark);
      if (moonEl) moonEl.classList.toggle('hidden', isDark);
    });
  }

  if (mql) {
    const onChange = () => {
      if (getSavedPreference() === 'system') {
        applyTheme('system');
      }
    };
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onChange);
    } else if (typeof mql.addListener === 'function') {
      mql.addListener(onChange);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', toggleTheme);
    });
  });

  // 立即应用一次避免状态滞后
  applyTheme();

  global.TidianTheme = {
    getSavedPreference,
    resolveTheme,
    applyTheme,
    setTheme,
    toggleTheme
  };
})(window);
