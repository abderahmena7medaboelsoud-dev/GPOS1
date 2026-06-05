/**
 * GPMS - app.js
 * Main application controller
 */

// ─── Toast Notifications ──────────────────────
const Toast = (() => {
  function show(message, type = 'info', duration = 3500) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const icons = { success: '✅', warning: '⚠️', error: '❌', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${icons[type] || icons.info}</span><span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'toastOut 0.3s ease forwards';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  return { show };
})();

// ─── App Controller ────────────────────────────
const App = (() => {

  // ─── Show Login ──────────────────────────────
  function showLogin() {
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('main-app').style.display = 'none';
    Auth.renderLogin();
  }

  // ─── Show Main App ────────────────────────────
  function showMainApp(user) {
    // Hide login
    const loginScreen = document.getElementById('login-screen');
    loginScreen.style.opacity = '0';
    loginScreen.style.transition = 'opacity 0.4s ease';

    setTimeout(() => {
      loginScreen.style.display = 'none';
      loginScreen.style.opacity = '1';
    }, 400);

    // Show main app
    const mainApp = document.getElementById('main-app');
    mainApp.style.display = 'flex';
    mainApp.style.opacity = '0';

    // Render sidebar
    const sidebar = document.getElementById('sidebar');
    sidebar.innerHTML = Components.renderSidebar(user);

    // Restore sidebar state
    if (State.get('sidebarCollapsed')) {
      sidebar.classList.add('collapsed');
      document.body.classList.add('sidebar-collapsed');
    }

    // Topbar user info
    _updateTopbarUser(user);

    setTimeout(() => {
      mainApp.style.transition = 'opacity 0.4s ease';
      mainApp.style.opacity = '1';
      Router.init();
    }, 50);

    Toast.show(`مرحباً ${user.name}! 👋`, 'success');
  }

  // ─── Update Topbar User ───────────────────────
  function _updateTopbarUser(user) {
    const avatarEl = document.querySelector('.topbar-avatar .avatar');
    if (avatarEl) {
      avatarEl.textContent = user.avatar;
      avatarEl.style.background = `linear-gradient(135deg, ${user.roleColor}, #8B7CFF)`;
    }
  }

  // ─── Toggle Sidebar ───────────────────────────
  function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
      // Mobile: slide in/out
      const isOpen = sidebar.classList.toggle('mobile-open');
      document.getElementById('overlay').classList.toggle('active', isOpen);
      State.set('mobileSidebarOpen', isOpen);
    } else {
      // Desktop: collapse/expand
      sidebar.classList.toggle('collapsed');
      const collapsed = sidebar.classList.contains('collapsed');
      document.body.classList.toggle('sidebar-collapsed', collapsed);
      State.set('sidebarCollapsed', collapsed);
      localStorage.setItem('gpms_sidebar', collapsed ? '1' : '0');
    }
  }

  // ─── Sync Theme Toggle ────────────────────────
  function syncThemeToggle() {
    const thumb = document.querySelector('.theme-toggle-thumb');
    const theme = State.get('theme');
    if (thumb) thumb.textContent = theme === 'dark' ? '🌙' : '☀️';

    // Also sync settings page role cards if visible
    document.querySelectorAll('.role-card[onclick*="setTheme"]').forEach(el => {
      const isLight = el.getAttribute('onclick')?.includes("'light'");
      el.classList.toggle('selected', isLight ? theme === 'light' : theme === 'dark');
    });
  }

  // ─── Topbar search handler ─────────────────────
  function handleSearch(e) {
    if (e.key === 'Enter') {
      const val = e.target.value.trim();
      if (val) Toast.show(`🔍 البحث عن: "${val}" — قريباً`, 'info');
    }
  }

  // ─── Init ─────────────────────────────────────
  function init() {
    // Init state (theme etc.)
    State.init();

    // Theme toggle listener
    State.on('themeChange', () => syncThemeToggle());

    // Overlay click closes mobile sidebar
    document.getElementById('overlay')?.addEventListener('click', () => {
      document.getElementById('sidebar')?.classList.remove('mobile-open');
      document.getElementById('overlay')?.classList.remove('active');
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', e => {
      // Ctrl/Cmd + K = search focus
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('.search-bar input')?.focus();
      }
      // Escape = close mobile sidebar
      if (e.key === 'Escape') {
        document.getElementById('sidebar')?.classList.remove('mobile-open');
        document.getElementById('overlay')?.classList.remove('active');
      }
    });

    // Search input
    document.querySelector('.search-bar input')?.addEventListener('keydown', handleSearch);

    // Check for existing session
    const savedUser = State.restoreSession();
    if (savedUser) {
      showMainApp(savedUser);
    } else {
      showLogin();
    }

    // Initial theme sync
    syncThemeToggle();

    console.log('%cGPMS v1.0 — Phase 1 Foundation', 'color:#6C63FF;font-weight:bold;font-size:14px;');
    console.log('%c✔ State  ✔ Router  ✔ Auth  ✔ Components  ✔ Theme', 'color:#43E97B;font-size:12px;');
  }

  return { init, showLogin, showMainApp, toggleSidebar, syncThemeToggle, handleSearch };
})();

window.Toast = Toast;
window.App = App;

// ─── Boot ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => App.init());
