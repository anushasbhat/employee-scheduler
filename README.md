# 🚀 Nexus — Team Command Center

A production-grade Next.js 14 app for **employee schedule allocation** and **attendance tracking**, built as a showcase of frontend architectural excellence.

---

## ✨ Features

### 🗓️ Schedule Allocation
- **Weekly calendar view** — Mon–Sun grid, navigate forward/back/reset to today
- **Per-employee task rows** — click any employee to open a detailed sidebar
- **Drag & Drop** — powered by `@dnd-kit`; admin-only; blocked on past dates
- **Task cards** — color-coded by project, show status/priority/hours
- **Employee sidebar** — full task breakdown per day for the selected week

### 🕐 Attendance Tracker
- **Weekly attendance grid** — same navigation as schedule
- **Status types**: Present, WFH, Late, Half-Day, Absent, Leave, Holiday
- **Admin mark attendance** — dropdown per cell, today + future only
- **Past date lock** — past cells are read-only with a lock indicator
- **Stats bar** — live summary: present/absent/WFH/late/rate counts
- **Employee sidebar** — day-by-day breakdown with check-in times

### 🔐 Auth & RBAC
- **Admin** — full edit access (drag, drop, mark attendance), sees teams they manage
- **Employee** — view-only, cannot drag/edit anything
- **Session persisted** via Zustand + localStorage

### 🏢 Multi-team
- Each admin manages 1+ teams; employees belong to exactly one team
- Team switcher in sidebar; data is scoped per team

---

## 🏗️ Architecture

```
src/
├── app/                     # Next.js 14 App Router
│   ├── page.tsx             # Login route
│   ├── layout.tsx           # Root layout (fonts, global CSS)
│   └── dashboard/
│       ├── layout.tsx       # Auth guard + shell (sidebar + header)
│       ├── page.tsx         # Schedule allocation page
│       └── attendance/
│           └── page.tsx     # Attendance tracking page
│
├── components/
│   ├── auth/
│   │   └── LoginForm.tsx    # Email/password + quick-login pills
│   ├── layout/
│   │   ├── AppSidebar.tsx   # Nav + team selector + user info
│   │   └── AppHeader.tsx    # Week nav + role badge
│   ├── schedule/
│   │   ├── WeeklyScheduleGrid.tsx  # DndContext + grid outer shell
│   │   ├── EmployeeRow.tsx         # One row per employee
│   │   ├── ScheduleCell.tsx        # Droppable cell per [employee × day]
│   │   ├── TaskCard.tsx            # Draggable task chip
│   │   └── EmployeeSidebar.tsx     # Task detail panel
│   ├── attendance/
│   │   ├── WeeklyAttendanceGrid.tsx  # Attendance calendar
│   │   ├── AttendanceStats.tsx       # Stats bar
│   │   └── AttendanceSidebar.tsx     # Employee weekly breakdown
│   └── ui/
│       └── TeamSelectPrompt.tsx  # Team picker when none selected
│
├── services/
│   ├── mockData.ts           # All seed data (users, teams, employees, tasks, attendance)
│   ├── scheduleService.ts    # In-memory CRUD for tasks
│   └── attendanceService.ts  # In-memory CRUD for attendance + past-date guard
│
├── store/
│   ├── authStore.ts          # Zustand auth (persisted)
│   └── appStore.ts           # Zustand app state (team, week, tasks, attendance)
│
├── types/
│   └── index.ts              # All TypeScript interfaces
│
└── lib/
    └── utils.ts              # cn(), formatDate, color maps, style maps
```

### Key Architectural Decisions

| Decision | Rationale |
|----------|-----------|
| **Next.js 14 App Router** | Layouts, nested routing, RSC-ready |
| **Zustand** | Lightweight state, no boilerplate, persist middleware |
| **@dnd-kit** | Accessible, performant, tree-shakeable DnD |
| **Service layer** | `scheduleService` / `attendanceService` abstract data; swap mock → real API without touching components |
| **RBAC at component level** | `isAdmin` prop threads down; no conditional routes needed |
| **Past-date immutability** | Enforced in `attendanceService.markAttendance()` (throws) + UI (disabled/locked cells) |

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Open http://localhost:3000
```

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin (2 teams) | alex@nexus.io | admin123 |
| Admin (1 team) | jordan@nexus.io | admin123 |
| Employee | priya@nexus.io | emp123 |

---

## 🔌 Swapping to a Real API

Replace the service layer:

```ts
// src/services/scheduleService.ts
export const scheduleService = {
  getTasksByTeamAndWeek: async (teamId, dates) => {
    const res = await fetch(`/api/tasks?teamId=${teamId}&dates=${dates.join(',')}`);
    return res.json();
  },
  // ... etc
};
```

Update `appStore.ts` to `async/await` the service calls and you're done — zero component changes needed.

---

## 🎨 Design System

- **Font**: Syne (display/headings) + DM Sans (body) + JetBrains Mono (code/labels)
- **Theme**: Deep navy void → elevated card surfaces with glowing cyan accents
- **Palette**: `void` → `base` → `surface` → `elevated` → `card`
- **Accent colors**: `cyan`, `indigo`, `violet`, `emerald`, `amber`, `rose`

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `next 14` | App Router, layouts, SSR |
| `@dnd-kit/core` | Drag-and-drop primitives |
| `@dnd-kit/sortable` | Sortable lists (ready for future use) |
| `zustand` | Global state management |
| `date-fns` | Date utilities (week math, formatting) |
| `lucide-react` | Icon set |
| `framer-motion` | Ready for enhanced animations |
| `clsx` | Conditional className utility |
