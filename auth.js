/**
 * GPMS - auth.js
 * Simulated authentication (Phase 1 - UI only)
 */

const Auth = (() => {
  // Role configurations
  const roles = {
    member: {
      id: 'member',
      label: 'عضو فريق',
      icon: '👨‍💻',
      desc: 'مطور / مصمم',
      color: '#6C63FF',
      defaultName: 'أحمد محمد',
      navAccess: ['dashboard', 'projects', 'tasks', 'meetings', 'chat', 'settings'],
    },
    leader: {
      id: 'leader',
      label: 'قائد فريق',
      icon: '👑',
      desc: 'يدير الفريق والمهام',
      color: '#F7971E',
      defaultName: 'سارة علي',
      navAccess: ['dashboard', 'projects', 'teams', 'tasks', 'meetings', 'chat', 'reports', 'settings'],
    },
    assistant: {
      id: 'assistant',
      label: 'مساعد تدريس',
      icon: '🎓',
      desc: 'يتابع ويقيّم المشاريع',
      color: '#43E97B',
      defaultName: 'د. خالد حسن',
      navAccess: ['dashboard', 'projects', 'teams', 'tasks', 'meetings', 'research', 'reports', 'settings'],
    },
    project_leader: {
      id: 'project_leader',
      label: 'مشرف المشروع',
      icon: '🏛️',
      desc: 'إشراف على جميع الفرق',
      color: '#FF6584',
      defaultName: 'أ.د. منى إبراهيم',
      navAccess: ['dashboard', 'projects', 'teams', 'tasks', 'meetings', 'research', 'chat', 'reports', 'settings'],
    },
  };

  let _selectedRole = null;

  // ─── Render Login Screen ──────────────────────
  function renderLogin() {
    const screen = document.getElementById('login-screen');
    if (!screen) return;

    screen.innerHTML = `
      <div class="login-card">
        <div class="login-logo">
          <div class="login-logo-icon">🎓</div>
          <div>
            <h1>GPMS</h1>
            <span>نظام إدارة مشاريع التخرج</span>
          </div>
        </div>

        <div class="login-title">
          <h2>مرحباً بك</h2>
          <p>سجّل دخولك للمتابعة</p>
        </div>

        <div class="form-group">
          <label>البريد الإلكتروني</label>
          <input class="form-control" id="login-email" type="email" placeholder="user@university.edu" value="admin@gpms.edu" dir="ltr">
        </div>

        <div class="form-group">
          <label>كلمة المرور</label>
          <input class="form-control" id="login-password" type="password" placeholder="••••••••" value="••••••••">
        </div>

        <div class="form-group">
          <label>اختر دورك</label>
          <div class="role-grid" id="role-grid">
            ${Object.values(roles).map(r => `
              <div class="role-card" data-role="${r.id}" onclick="Auth.selectRole('${r.id}')">
                <span class="role-icon">${r.icon}</span>
                <div class="role-name">${r.label}</div>
                <div class="role-desc">${r.desc}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <button class="btn btn-primary w-full" id="login-btn" onclick="Auth.attemptLogin()" style="padding: 0.8rem; font-size: 1rem; margin-top:0.5rem;">
          تسجيل الدخول
        </button>

        <p style="text-align:center; margin-top:1.25rem; font-size:0.78rem; color: var(--text-muted);">
          بيانات تجريبية — اختر دوراً وسجّل الدخول
        </p>
      </div>
    `;

    // Auto-select first role
    selectRole('leader');
  }

  // ─── Select Role ─────────────────────────────
  function selectRole(roleId) {
    _selectedRole = roleId;
    document.querySelectorAll('.role-card').forEach(el => {
      el.classList.toggle('selected', el.dataset.role === roleId);
    });
  }

  // ─── Attempt Login ────────────────────────────
  function attemptLogin() {
    if (!_selectedRole) {
      Toast.show('يرجى اختيار دورك أولاً', 'warning');
      return;
    }

    const btn = document.getElementById('login-btn');
    btn.disabled = true;
    btn.innerHTML = '<span style="animation: spin 0.6s linear infinite; display:inline-block">⏳</span> جاري تسجيل الدخول...';

    // Simulate async login
    setTimeout(() => {
      const role = roles[_selectedRole];
      const user = {
        id: 'u_' + Date.now(),
        name: role.defaultName,
        role: role.id,
        roleLabel: role.label,
        roleIcon: role.icon,
        roleColor: role.color,
        email: document.getElementById('login-email')?.value || 'admin@gpms.edu',
        avatar: role.defaultName.charAt(0),
        navAccess: role.navAccess,
      };

      State.login(user);
      App.showMainApp(user);
    }, 900);
  }

  // ─── Logout ───────────────────────────────────
  function logout() {
    State.logout();
    App.showLogin();
    Toast.show('تم تسجيل الخروج بنجاح', 'info');
  }

  function getRoles() { return roles; }
  function getRole(id) { return roles[id]; }

  return { renderLogin, selectRole, attemptLogin, logout, getRoles, getRole };
})();

window.Auth = Auth;
