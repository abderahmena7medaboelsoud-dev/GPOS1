/**
 * GPMS - router.js
 * Client-side SPA router (hash-based)
 */

const Router = (() => {
  // ─── Route Definitions ───────────────────────
  const routes = {
    'dashboard':       { title: 'لوحة التحكم',    icon: '🏠', breadcrumb: 'الرئيسية' },
    'projects':        { title: 'المشاريع',        icon: '📁', breadcrumb: 'الرئيسية / المشاريع' },
    'teams':           { title: 'الفرق والأعضاء', icon: '👥', breadcrumb: 'الرئيسية / الفرق' },
    'tasks':           { title: 'المهام',          icon: '✅', breadcrumb: 'الرئيسية / المهام' },
    'meetings':        { title: 'الاجتماعات',      icon: '📅', breadcrumb: 'الرئيسية / الاجتماعات' },
    'research':        { title: 'مركز البحث',      icon: '🔬', breadcrumb: 'الرئيسية / مركز البحث' },
    'chat':            { title: 'المحادثات',       icon: '💬', breadcrumb: 'الرئيسية / المحادثات' },
    'reports':         { title: 'التقارير',        icon: '📊', breadcrumb: 'الرئيسية / التقارير' },
    'settings':        { title: 'الإعدادات',       icon: '⚙️', breadcrumb: 'الرئيسية / الإعدادات' },
  };

  let _currentRoute = 'dashboard';
  let _listeners = [];

  // ─── Navigate ────────────────────────────────
  function navigate(route) {
    if (!routes[route]) {
      console.warn(`[Router] Unknown route: ${route}`);
      route = 'dashboard';
    }

    _currentRoute = route;
    window.location.hash = route;
    State.set('currentRoute', route);

    _listeners.forEach(cb => cb(route, routes[route]));
    _updateUI(route);
  }

  // ─── Update UI ───────────────────────────────
  function _updateUI(route) {
    const info = routes[route];

    // Update topbar title
    const titleEl = document.querySelector('.topbar-page-title h3');
    const breadEl = document.querySelector('.topbar-page-title .breadcrumb');
    if (titleEl) titleEl.textContent = info.title;
    if (breadEl) breadEl.textContent = info.breadcrumb;

    // Update sidebar active state
    document.querySelectorAll('.nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.route === route);
    });

    // Render page
    _renderPage(route);

    // Close mobile sidebar
    State.set('mobileSidebarOpen', false);
    document.getElementById('sidebar')?.classList.remove('mobile-open');
    document.getElementById('overlay')?.classList.remove('active');
  }

  // ─── Render page content ─────────────────────
  function _renderPage(route) {
    const content = document.getElementById('page-content');
    if (!content) return;

    content.innerHTML = '';
    content.className = 'page-view';

    // Force reflow for animation
    void content.offsetWidth;

    switch (route) {
      case 'dashboard': content.innerHTML = Components.renderDashboard(); break;
      case 'settings':  content.innerHTML = Components.renderSettings();  break;
      default:          content.innerHTML = Components.renderPlaceholder(route, routes[route]); break;
    }

    // Post-render hooks
    _afterRender(route);
  }

  function _afterRender(route) {
    if (route === 'dashboard') {
      // Animate progress bars
      setTimeout(() => {
        document.querySelectorAll('.progress-fill[data-value]').forEach(bar => {
          bar.style.width = bar.dataset.value + '%';
        });
      }, 100);
    }
  }

  // ─── Init ─────────────────────────────────────
  function init() {
    // Parse initial hash
    const hash = window.location.hash.replace('#', '');
    const initial = routes[hash] ? hash : 'dashboard';

    // Handle hash changes
    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace('#', '');
      if (routes[h] && h !== _currentRoute) navigate(h);
    });

    navigate(initial);
  }

  function on(cb) { _listeners.push(cb); }
  function current() { return _currentRoute; }
  function getInfo(route) { return routes[route || _currentRoute]; }
  function getAllRoutes() { return routes; }

  return { navigate, init, on, current, getInfo, getAllRoutes };
})();

window.Router = Router;
