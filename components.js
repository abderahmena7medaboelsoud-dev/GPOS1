/**
 * GPMS - components/components.js
 * All reusable HTML component renderers
 */

const Components = (() => {

  // ─── Sidebar ─────────────────────────────────
  function renderSidebar(user) {
    const navGroups = [
      {
        label: 'الرئيسي',
        items: [
          { route: 'dashboard', icon: '🏠', label: 'لوحة التحكم' },
          { route: 'projects',  icon: '📁', label: 'المشاريع', badge: '8' },
        ]
      },
      {
        label: 'إدارة الفريق',
        items: [
          { route: 'teams',    icon: '👥', label: 'الفرق والأعضاء' },
          { route: 'tasks',    icon: '✅', label: 'المهام', badge: '12' },
          { route: 'meetings', icon: '📅', label: 'الاجتماعات', badge: '3' },
        ]
      },
      {
        label: 'الأدوات',
        items: [
          { route: 'research', icon: '🔬', label: 'مركز البحث', restricted: true },
          { route: 'chat',     icon: '💬', label: 'المحادثات', badge: '5', restricted: true },
          { route: 'reports',  icon: '📊', label: 'التقارير' },
        ]
      },
      {
        label: 'النظام',
        items: [
          { route: 'settings', icon: '⚙️', label: 'الإعدادات' },
        ]
      }
    ];

    const navAccess = user?.navAccess || Object.keys(Router.getAllRoutes());
    const currentRoute = State.get('currentRoute');

    const navHTML = navGroups.map(group => {
      const visibleItems = group.items.filter(item => navAccess.includes(item.route));
      if (!visibleItems.length) return '';

      return `
        <div class="nav-section-label">${group.label}</div>
        ${visibleItems.map(item => `
          <div class="nav-item ${item.route === currentRoute ? 'active' : ''}"
               data-route="${item.route}"
               onclick="Router.navigate('${item.route}')"
               data-tooltip="${item.label}">
            <span class="nav-item-icon">${item.icon}</span>
            <span class="nav-item-text">${item.label}</span>
            ${item.badge ? `<span class="badge-count nav-item-badge">${item.badge}</span>` : ''}
          </div>
        `).join('')}
      `;
    }).join('');

    return `
      <div class="sidebar-brand">
        <div class="sidebar-logo">🎓</div>
        <div class="sidebar-brand-text">
          <h2>GPMS</h2>
          <span>نظام مشاريع التخرج</span>
        </div>
      </div>

      <div class="sidebar-user">
        <div class="avatar" style="background: linear-gradient(135deg, ${user.roleColor || '#6C63FF'}, #8B7CFF)">
          ${user.avatar}
        </div>
        <div class="sidebar-user-info">
          <div class="user-name">${user.name}</div>
          <div class="user-role">${user.roleIcon} ${user.roleLabel}</div>
        </div>
      </div>

      <nav class="sidebar-nav">
        ${navHTML}
      </nav>

      <div class="sidebar-footer">
        <div class="nav-item" onclick="Auth.logout()" style="cursor:pointer;">
          <span class="nav-item-icon">🚪</span>
          <span class="nav-item-text">تسجيل الخروج</span>
        </div>
        <button class="sidebar-toggle" onclick="App.toggleSidebar()">
          <span class="sidebar-toggle-icon">◀</span>
          <span class="nav-item-text">طي القائمة</span>
        </button>
      </div>
    `;
  }

  // ─── Dashboard ────────────────────────────────
  function renderDashboard() {
    const stats = State.get('stats');
    const projects = State.get('projects');
    const tasks = State.get('tasks');
    const activity = State.get('recentActivity');

    return `
      <div class="page-header">
        <div class="page-header-left">
          <h2>لوحة التحكم</h2>
          <p>مرحباً بعودتك! إليك ملخص اليوم.</p>
        </div>
        <div class="flex gap-3">
          <button class="btn btn-secondary" onclick="Toast.show('جاري تحديث البيانات...', 'info')">🔄 تحديث</button>
          <button class="btn btn-primary">➕ مشروع جديد</button>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="stats-grid">
        ${renderStatCard('👥', 'إجمالي الأعضاء', stats.totalMembers, '+3', 'up', '#6C63FF', 'rgba(108,99,255,0.12)')}
        ${renderStatCard('✅', 'المهام النشطة', stats.activeTasks, '+8', 'up', '#43E97B', 'rgba(67,233,123,0.12)')}
        ${renderStatCard('📊', 'نسبة الحضور', stats.attendance + '%', '+2%', 'up', '#38A1F3', 'rgba(56,161,243,0.12)')}
        ${renderStatCard('⚠️', 'التنبيهات', stats.pendingAlerts, '-2', 'down', '#FF6584', 'rgba(255,101,132,0.12)')}
        ${renderStatCard('📁', 'المشاريع النشطة', stats.activeProjects, '+1', 'up', '#F7971E', 'rgba(247,151,30,0.12)')}
        ${renderStatCard('📅', 'اجتماعات قادمة', stats.upcomingMeetings, '', '', '#8B7CFF', 'rgba(139,124,255,0.12)')}
      </div>

      <!-- Main Grid -->
      <div class="dashboard-grid" style="grid-template-columns: 1.6fr 1fr; margin-bottom: 1.25rem;">

        <!-- Projects -->
        <div class="card">
          <div class="flex items-center justify-between" style="margin-bottom:1.25rem;">
            <h4>المشاريع الجارية</h4>
            <button class="btn btn-secondary text-sm" onclick="Router.navigate('projects')">عرض الكل</button>
          </div>
          <div class="flex flex-col gap-4">
            ${projects.map(p => renderProjectRow(p)).join('')}
          </div>
        </div>

        <!-- Task Overview -->
        <div class="card">
          <div class="flex items-center justify-between" style="margin-bottom:1.25rem;">
            <h4>حالة المهام</h4>
            <button class="btn btn-secondary text-sm" onclick="Router.navigate('tasks')">عرض الكل</button>
          </div>
          ${renderTaskDonut(stats.activeTasks, stats.completedTasks)}
          <div class="flex flex-col gap-3" style="margin-top:1.25rem;">
            ${renderTaskLegendRow('⏳', 'قيد التنفيذ', tasks.filter(t => t.status === 'inprogress').length, '#6C63FF')}
            ${renderTaskLegendRow('✅', 'مكتملة', stats.completedTasks, '#43E97B')}
            ${renderTaskLegendRow('📝', 'لم تبدأ', tasks.filter(t => t.status === 'todo').length, '#F7971E')}
          </div>
        </div>

      </div>

      <!-- Bottom Grid -->
      <div class="dashboard-grid" style="grid-template-columns: 1fr 1fr;">

        <!-- Recent Activity -->
        <div class="card">
          <div class="flex items-center justify-between" style="margin-bottom:1.25rem;">
            <h4>النشاط الأخير</h4>
            <span class="badge badge-primary">اليوم</span>
          </div>
          <div class="flex flex-col gap-3">
            ${activity.map(a => renderActivityRow(a)).join('')}
          </div>
        </div>

        <!-- Upcoming Tasks -->
        <div class="card">
          <div class="flex items-center justify-between" style="margin-bottom:1.25rem;">
            <h4>المهام العاجلة</h4>
            <span class="badge badge-danger">5 مهام</span>
          </div>
          <div class="flex flex-col gap-3">
            ${tasks.map(t => renderTaskRow(t)).join('')}
          </div>
        </div>

      </div>
    `;
  }

  // ─── Stat Card ───────────────────────────────
  function renderStatCard(icon, label, value, trend, trendDir, color, bg) {
    return `
      <div class="stat-card" style="--stat-color: ${color}; --stat-bg: ${bg};">
        <div class="stat-header">
          <div class="stat-icon">${icon}</div>
          ${trend ? `<div class="stat-trend ${trendDir}">${trendDir === 'up' ? '▲' : '▼'} ${trend}</div>` : ''}
        </div>
        <div class="stat-value">${value}</div>
        <div class="stat-label">${label}</div>
      </div>
    `;
  }

  // ─── Project Row ──────────────────────────────
  function renderProjectRow(project) {
    const statusMap = {
      active: { label: 'نشط', class: 'badge-primary' },
      review: { label: 'مراجعة', class: 'badge-warning' },
      planning: { label: 'تخطيط', class: 'badge-info' },
      done: { label: 'مكتمل', class: 'badge-success' },
    };
    const status = statusMap[project.status] || statusMap.active;

    return `
      <div style="padding-bottom:1rem; border-bottom: 1px solid var(--border-subtle);" class="last-no-border">
        <div class="flex items-center justify-between" style="margin-bottom:0.5rem;">
          <div class="flex items-center gap-2">
            <div style="width:10px; height:10px; border-radius:50%; background:${project.color}; flex-shrink:0;"></div>
            <span style="font-size:0.875rem; font-weight:600; color:var(--text-primary);">${project.name}</span>
          </div>
          <span class="badge ${status.class}">${status.label}</span>
        </div>
        <div class="flex items-center gap-3">
          <div class="progress-bar" style="flex:1;">
            <div class="progress-fill" data-value="${project.progress}" style="width:0%; background: linear-gradient(90deg, ${project.color}, ${project.color}99);"></div>
          </div>
          <span style="font-size:0.78rem; font-weight:700; color:var(--text-secondary); min-width:30px; text-align:left;">${project.progress}%</span>
        </div>
        <div class="flex items-center justify-between" style="margin-top:0.5rem;">
          <span class="text-xs text-muted">👥 ${project.members} أعضاء</span>
          <span class="text-xs text-muted">📅 ${project.deadline}</span>
        </div>
      </div>
    `;
  }

  // ─── Task Donut ───────────────────────────────
  function renderTaskDonut(active, completed) {
    const total = active + completed;
    const pct = Math.round((completed / total) * 100);
    const r = 50, cx = 60, cy = 60;
    const circumference = 2 * Math.PI * r;
    const dashOffset = circumference - (pct / 100) * circumference;

    return `
      <div style="display:flex; align-items:center; justify-content:center; position:relative; height:120px;">
        <svg width="120" height="120" viewBox="0 0 120 120" style="transform:rotate(-90deg)">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border-subtle)" stroke-width="14"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--accent-primary)" stroke-width="14"
            stroke-dasharray="${circumference}" stroke-dashoffset="${dashOffset}"
            stroke-linecap="round" style="transition: stroke-dashoffset 1s ease;"/>
        </svg>
        <div style="position:absolute; text-align:center;">
          <div style="font-size:1.5rem; font-weight:800; font-family:var(--font-display); color:var(--text-primary);">${pct}%</div>
          <div style="font-size:0.65rem; color:var(--text-muted); font-weight:500;">مكتملة</div>
        </div>
      </div>
    `;
  }

  // ─── Task Legend Row ──────────────────────────
  function renderTaskLegendRow(icon, label, count, color) {
    return `
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div style="width:8px; height:8px; border-radius:2px; background:${color}; flex-shrink:0;"></div>
          <span style="font-size:0.825rem; color:var(--text-secondary);">${icon} ${label}</span>
        </div>
        <span style="font-size:0.875rem; font-weight:700; color:var(--text-primary);">${count}</span>
      </div>
    `;
  }

  // ─── Activity Row ─────────────────────────────
  function renderActivityRow(activity) {
    const typeColors = {
      task: '#6C63FF', meeting: '#43E97B', alert: '#F7971E', join: '#38A1F3'
    };
    const color = typeColors[activity.type] || '#6C63FF';

    return `
      <div class="flex items-center gap-3">
        <div class="avatar avatar-sm" style="background:${color}; font-size:0.7rem; color:white; min-width:28px;">
          ${activity.avatar}
        </div>
        <div style="flex:1; min-width:0;">
          <div style="font-size:0.8rem; font-weight:500; color:var(--text-primary); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${activity.text}</div>
          <div style="font-size:0.7rem; color:var(--text-muted);">${activity.user} · ${activity.time}</div>
        </div>
      </div>
    `;
  }

  // ─── Task Row ─────────────────────────────────
  function renderTaskRow(task) {
    const priorityMap = {
      urgent: { label: 'عاجل', class: 'badge-danger' },
      high:   { label: 'عالي', class: 'badge-warning' },
      medium: { label: 'متوسط', class: 'badge-primary' },
      low:    { label: 'منخفض', class: 'badge-info' },
    };
    const statusMap = {
      todo:       { icon: '📝', label: 'لم يبدأ' },
      inprogress: { icon: '⏳', label: 'جاري' },
      done:       { icon: '✅', label: 'مكتمل' },
    };
    const priority = priorityMap[task.priority] || priorityMap.medium;
    const status = statusMap[task.status] || statusMap.todo;

    return `
      <div class="flex items-center gap-3" style="padding:0.5rem 0; border-bottom: 1px solid var(--border-subtle);">
        <span style="font-size:1rem;">${status.icon}</span>
        <div style="flex:1; min-width:0;">
          <div style="font-size:0.825rem; font-weight:500; color:var(--text-primary); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${task.title}</div>
          <div style="font-size:0.7rem; color:var(--text-muted);">👤 ${task.assignee}</div>
        </div>
        <span class="badge ${priority.class}">${priority.label}</span>
      </div>
    `;
  }

  // ─── Settings Page ───────────────────────────
  function renderSettings() {
    const user = State.get('currentUser');
    const theme = State.get('theme');

    return `
      <div class="page-header">
        <div class="page-header-left">
          <h2>الإعدادات</h2>
          <p>إدارة حسابك وتفضيلات النظام</p>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1.25rem;">

        <!-- Profile Card -->
        <div class="card">
          <h4 style="margin-bottom:1.25rem;">الملف الشخصي</h4>
          <div class="flex items-center gap-3" style="margin-bottom:1.5rem;">
            <div class="avatar avatar-lg" style="background: linear-gradient(135deg, ${user.roleColor}, #8B7CFF); font-size:1.1rem; color:white;">
              ${user.avatar}
            </div>
            <div>
              <div style="font-weight:700; font-size:1rem; color:var(--text-primary);">${user.name}</div>
              <div style="font-size:0.8rem; color:var(--text-secondary);">${user.roleIcon} ${user.roleLabel}</div>
              <div style="font-size:0.75rem; color:var(--text-muted);">${user.email}</div>
            </div>
          </div>
          <div class="form-group">
            <label>الاسم الكامل</label>
            <input class="form-control" value="${user.name}" placeholder="الاسم الكامل">
          </div>
          <div class="form-group">
            <label>البريد الإلكتروني</label>
            <input class="form-control" value="${user.email}" placeholder="email@example.com" dir="ltr">
          </div>
          <button class="btn btn-primary" style="margin-top:0.5rem;" onclick="Toast.show('تم حفظ التغييرات', 'success')">
            💾 حفظ التغييرات
          </button>
        </div>

        <!-- Appearance -->
        <div class="card">
          <h4 style="margin-bottom:1.25rem;">المظهر والتخصيص</h4>

          <div style="margin-bottom:1.5rem;">
            <div style="font-size:0.85rem; font-weight:600; color:var(--text-secondary); margin-bottom:0.75rem;">وضع العرض</div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem;">
              <div class="role-card ${theme === 'light' ? 'selected' : ''}" onclick="State.setTheme('light'); App.syncThemeToggle(); Toast.show('تم تفعيل الوضع الفاتح', 'info');" style="text-align:center; padding:1rem;">
                <span class="role-icon">☀️</span>
                <div class="role-name">فاتح</div>
              </div>
              <div class="role-card ${theme === 'dark' ? 'selected' : ''}" onclick="State.setTheme('dark'); App.syncThemeToggle(); Toast.show('تم تفعيل الوضع الداكن', 'info');" style="text-align:center; padding:1rem;">
                <span class="role-icon">🌙</span>
                <div class="role-name">داكن</div>
              </div>
            </div>
          </div>

          <div class="divider"></div>

          <div style="margin-bottom:1rem;">
            <div style="font-size:0.85rem; font-weight:600; color:var(--text-secondary); margin-bottom:0.5rem;">معلومات النظام</div>
            <div class="flex items-center justify-between" style="font-size:0.825rem; padding:0.4rem 0;">
              <span style="color:var(--text-muted);">الإصدار</span>
              <span class="badge badge-primary">v1.0.0 — Phase 1</span>
            </div>
            <div class="flex items-center justify-between" style="font-size:0.825rem; padding:0.4rem 0;">
              <span style="color:var(--text-muted);">الدور الحالي</span>
              <span style="font-weight:600; color:var(--text-primary);">${user.roleIcon} ${user.roleLabel}</span>
            </div>
            <div class="flex items-center justify-between" style="font-size:0.825rem; padding:0.4rem 0;">
              <span style="color:var(--text-muted);">اللغة</span>
              <span style="font-weight:600; color:var(--text-primary);">العربية (RTL)</span>
            </div>
          </div>

          <div class="divider"></div>
          <button class="btn btn-secondary w-full" style="margin-top:0.5rem; color: var(--accent-secondary);" onclick="Auth.logout()">
            🚪 تسجيل الخروج
          </button>
        </div>

      </div>
    `;
  }

  // ─── Placeholder Pages ───────────────────────
  function renderPlaceholder(route, info) {
    const descriptions = {
      projects:  'إدارة وتتبع مشاريع التخرج — قريباً في المرحلة الثانية',
      teams:     'إدارة أعضاء الفرق وصلاحياتهم — قريباً في المرحلة الثانية',
      tasks:     'نظام إدارة المهام والإسنادات — قريباً في المرحلة الثانية',
      meetings:  'جدولة ومتابعة الاجتماعات الأسبوعية — قريباً في المرحلة الثانية',
      research:  'مركز البحث العلمي والمصادر الأكاديمية — قريباً في المرحلة الثانية',
      chat:      'نظام التواصل الفوري بين أعضاء الفريق — قريباً في المرحلة الثانية',
      reports:   'التقارير التحليلية والإحصائية المفصّلة — قريباً في المرحلة الثانية',
    };

    return `
      <div class="placeholder-page">
        <div class="placeholder-icon">${info.icon}</div>
        <h3>${info.title}</h3>
        <p>${descriptions[route] || 'هذا القسم قيد التطوير وسيكون متاحاً قريباً.'}</p>
        <div class="coming-soon-badge">
          🚧 قريباً — المرحلة الثانية
        </div>
        <button class="btn btn-secondary" onclick="Router.navigate('dashboard')">العودة للوحة التحكم</button>
      </div>
    `;
  }

  return {
    renderSidebar,
    renderDashboard,
    renderSettings,
    renderPlaceholder,
  };
})();

window.Components = Components;
