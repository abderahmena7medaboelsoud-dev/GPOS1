/**
 * GPMS - state.js
 * Central state management for Phase 1
 */

const State = (() => {
  // ─── Initial State ───────────────────────────
  const _state = {
    // Auth
    isAuthenticated: false,
    currentUser: null,

    // UI
    currentRoute: 'dashboard',
    sidebarCollapsed: false,
    theme: localStorage.getItem('gpms_theme') || 'dark',
    mobileSidebarOpen: false,

    // Simulated data (Phase 1 static)
    stats: {
      totalMembers: 24,
      activeTasks: 47,
      completedTasks: 112,
      attendance: 91,
      pendingAlerts: 5,
      activeProjects: 8,
      projectProgress: 62,
      upcomingMeetings: 3,
    },

    recentActivity: [
      { id: 1, type: 'task', text: 'تم إنجاز مهمة "تصميم قاعدة البيانات"', user: 'أحمد محمد', time: 'منذ 10 دقائق', avatar: 'أ' },
      { id: 2, type: 'meeting', text: 'اجتماع مراجعة المشروع غداً الساعة 10:00', user: 'سارة علي', time: 'منذ 30 دقيقة', avatar: 'س' },
      { id: 3, type: 'alert', text: 'موعد تسليم تقرير المرحلة الأولى قريب', user: 'النظام', time: 'منذ ساعة', avatar: '⚠' },
      { id: 4, type: 'task', text: 'بدأ العمل على "واجهة المستخدم الرئيسية"', user: 'خالد حسن', time: 'منذ ساعتين', avatar: 'خ' },
      { id: 5, type: 'join', text: 'انضم عضو جديد إلى الفريق', user: 'منى أحمد', time: 'منذ 3 ساعات', avatar: 'م' },
    ],

    projects: [
      { id: 1, name: 'نظام إدارة مشاريع التخرج', progress: 62, status: 'active', members: 6, deadline: '2025-06-15', color: '#6C63FF' },
      { id: 2, name: 'تطبيق جوال للتعلم الذكي', progress: 34, status: 'active', members: 4, deadline: '2025-07-01', color: '#FF6584' },
      { id: 3, name: 'منصة التعليم الإلكتروني', progress: 88, status: 'review', members: 5, deadline: '2025-05-30', color: '#43E97B' },
      { id: 4, name: 'نظام تحليل البيانات الأكاديمية', progress: 15, status: 'planning', members: 3, deadline: '2025-08-20', color: '#F7971E' },
    ],

    tasks: [
      { id: 1, title: 'تصميم قاعدة البيانات', status: 'done', priority: 'high', assignee: 'أحمد' },
      { id: 2, title: 'واجهة المستخدم الرئيسية', status: 'inprogress', priority: 'high', assignee: 'سارة' },
      { id: 3, title: 'كتابة وثيقة المتطلبات', status: 'inprogress', priority: 'medium', assignee: 'خالد' },
      { id: 4, title: 'اختبار وحدة المصادقة', status: 'todo', priority: 'medium', assignee: 'منى' },
      { id: 5, title: 'تقرير المرحلة الأولى', status: 'todo', priority: 'urgent', assignee: 'عمر' },
    ],
  };

  // ─── Listeners ───────────────────────────────
  const _listeners = {};

  function on(event, callback) {
    if (!_listeners[event]) _listeners[event] = [];
    _listeners[event].push(callback);
  }

  function emit(event, data) {
    (_listeners[event] || []).forEach(cb => cb(data));
  }

  // ─── Getters ─────────────────────────────────
  function get(key) {
    return key ? _state[key] : { ..._state };
  }

  // ─── Setters ─────────────────────────────────
  function set(key, value) {
    _state[key] = value;
    emit('change', { key, value });
    emit(`change:${key}`, value);
  }

  // ─── Theme ───────────────────────────────────
  function setTheme(theme) {
    _state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('gpms_theme', theme);
    emit('themeChange', theme);
  }

  function toggleTheme() {
    setTheme(_state.theme === 'dark' ? 'light' : 'dark');
  }

  // ─── Sidebar ─────────────────────────────────
  function toggleSidebar() {
    _state.sidebarCollapsed = !_state.sidebarCollapsed;
    localStorage.setItem('gpms_sidebar', _state.sidebarCollapsed ? '1' : '0');
    emit('sidebarToggle', _state.sidebarCollapsed);
  }

  // ─── Auth ─────────────────────────────────────
  function login(user) {
    _state.isAuthenticated = true;
    _state.currentUser = user;
    sessionStorage.setItem('gpms_user', JSON.stringify(user));
    emit('login', user);
  }

  function logout() {
    _state.isAuthenticated = false;
    _state.currentUser = null;
    sessionStorage.removeItem('gpms_user');
    emit('logout');
  }

  function restoreSession() {
    try {
      const saved = sessionStorage.getItem('gpms_user');
      if (saved) {
        const user = JSON.parse(saved);
        _state.isAuthenticated = true;
        _state.currentUser = user;
        return user;
      }
    } catch (e) {}
    return null;
  }

  // ─── Init ─────────────────────────────────────
  function init() {
    // Restore theme
    document.documentElement.setAttribute('data-theme', _state.theme);

    // Restore sidebar state
    const savedSidebar = localStorage.getItem('gpms_sidebar');
    if (savedSidebar === '1') _state.sidebarCollapsed = true;
  }

  return { get, set, on, emit, setTheme, toggleTheme, toggleSidebar, login, logout, restoreSession, init };
})();

window.State = State;
