# 🎓 GPMS — Graduation Project Management System
## Phase 1: Foundation Layer

---

## 📋 Overview

نظام إدارة مشاريع التخرج (GPMS) — المرحلة الأولى: الطبقة الأساسية

This is the complete **Phase 1 Foundation** of the GPMS system. It establishes the full UI shell, navigation architecture, theming system, and role-based structure that all future phases will build upon.

---

## 📁 Project Structure

```
gpms-project/
├── index.html                  # Entry point
├── README.md                   # This file
├── css/
│   ├── style.css               # Design system: variables, tokens, utilities, components
│   └── layout.css              # Shell layout: sidebar, topbar, content area, responsive
├── js/
│   ├── state.js                # Central state management
│   ├── router.js               # Hash-based SPA router
│   ├── auth.js                 # Simulated authentication
│   └── app.js                  # App controller + Toast system
└── components/
    └── components.js           # All UI component renderers
```

---

## ✅ Phase 1 Features Implemented

### 1. Application Shell
- [x] Persistent RTL sidebar with collapse/expand
- [x] Fixed top navigation bar
- [x] Main content area with page transitions

### 2. Navigation System (SPA)
- [x] Hash-based routing
- [x] 9 routes: Dashboard, Projects, Teams, Tasks, Meetings, Research, Chat, Reports, Settings
- [x] Active state tracking
- [x] Breadcrumb navigation

### 3. Dashboard UI
- [x] 6 stat cards with trend indicators
- [x] Project progress overview
- [x] Task status donut chart
- [x] Recent activity feed
- [x] Urgent tasks list
- [x] Animated progress bars

### 4. Authentication UI (Simulated)
- [x] Login screen with animated card
- [x] Role selection grid (4 roles)
- [x] Session persistence via sessionStorage

### 5. Theme System
- [x] Dark mode (default)
- [x] Light mode
- [x] Toggle button in topbar
- [x] CSS variable-based (instant switch)
- [x] Persisted in localStorage

### 6. Responsive Design
- [x] Mobile-first layout
- [x] Sidebar collapses to icons on desktop
- [x] Sidebar slides off-canvas on mobile
- [x] Touch-friendly tap targets

---

## 👤 Roles

| Role | Label | Access |
|------|-------|--------|
| `member` | عضو فريق | Dashboard, Projects, Tasks, Meetings, Chat, Settings |
| `leader` | قائد فريق | All + Teams, Reports |
| `assistant` | مساعد تدريس | All except Chat |
| `project_leader` | مشرف المشروع | Full access |

---

## 🎨 Design System

### Colors
- Primary: `#6C63FF` (violet)
- Secondary: `#FF6584` (rose)
- Success: `#43E97B` (green)
- Warning: `#F7971E` (orange)
- Info: `#38A1F3` (blue)

### Typography
- Display: **Tajawal** (headings)
- Body: **Cairo** (all text)

### Themes
- Dark: `#0F1117` base, `#1A1D2E` surface
- Light: `#F0F2F8` base, `#FFFFFF` surface

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+K` | Focus search |
| `Escape` | Close mobile sidebar |

---

## 🚀 How to Run

Simply open `index.html` in any modern browser. No build step required.

```bash
# Option 1: Direct open
open index.html

# Option 2: Local server (recommended)
npx serve .
# or
python3 -m http.server 8080
```

---

## 🔭 What's Coming in Phase 2+

- [ ] Projects CRUD module
- [ ] Teams & member management
- [ ] Tasks system with Kanban board
- [ ] Meetings scheduler
- [ ] Research center
- [ ] Real-time chat
- [ ] Analytics & reports
- [ ] Backend API integration

---

## 📌 Phase 1 Strictly Excludes

- ❌ Chat system logic
- ❌ Tasks/Evaluation engine
- ❌ Research processing
- ❌ Backend / API calls
- ❌ Real authentication

---

*GPMS Phase 1 — Foundation Layer — Built for extensibility*
