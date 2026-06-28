# Second Chance Matrimony — Full Platform

A premium, production-ready matrimonial platform with a complete public site, member dashboard, and **enterprise-grade Admin Control Center** featuring dual Super Admin / Moderator experiences.

## Quick Start

```bash
npm install
npm run dev
```

- Public site: http://localhost:3000
- Admin Control Center: http://localhost:3000/admin-login

## Build

```bash
npm run build
npm start
```

60 routes, 100% static/SSG except dynamic detail pages — zero build errors.

---

## 🏛️ Admin Control Center

The crown jewel of this build: a **Stripe/Linear/Vercel-quality** admin panel with two distinct, role-aware experiences sharing one codebase.

### Role Switching (Demo)
A **"Viewing As"** toggle sits at the top of the admin sidebar — switch instantly between:

- 👑 **Super Admin** — full platform control
- 🛡️ **Moderator** — trust & safety operations only

Navigating directly to a Super-Admin-only page while in Moderator mode shows a polished **"Restricted Access"** screen with a one-click role switch — simulating real RBAC.

### Super Admin Modules
| Module | Path |
|---|---|
| Dashboard (KPIs, revenue charts, activity feed) | `/admin` |
| User Management | `/admin/users`, `/admin/users/[id]` |
| Verification Center | `/admin/verification` |
| Reports Center | `/admin/reports` |
| Matches Management | `/admin/matches` |
| Subscriptions | `/admin/subscriptions` |
| Payments | `/admin/payments` |
| Coupons & Offers | `/admin/coupons` |
| Content Management | `/admin/content` |
| Success Stories | `/admin/success-stories` |
| Blog Management | `/admin/blog` |
| Support Tickets (+ chat thread) | `/admin/support`, `/admin/support/[id]` |
| Notification Campaigns | `/admin/notifications` |
| Analytics (revenue, funnel, geo) | `/admin/analytics` |
| Moderators & Team | `/admin/moderators` |
| Audit Logs | `/admin/audit-logs` |
| Security Center | `/admin/security` |
| Integrations (Razorpay, Gemini, etc.) | `/admin/integrations` |
| System Monitoring & Uptime | `/admin/monitoring` |
| Backups & Data | `/admin/backups` |
| Platform Settings | `/admin/settings` |

### Moderator Modules (Trust & Safety Console)
| Module | Path |
|---|---|
| Moderator Dashboard (SLA, queues, performance) | `/admin` |
| Reports Center | `/admin/reports` |
| Verification Queue | `/admin/verification` |
| Fraud Detection (AI risk scoring) | `/admin/fraud-detection` |
| Message Monitoring | `/admin/message-monitoring` |
| Escalations (SLA countdown) | `/admin/escalations` |
| Watchlist | `/admin/watchlist` |
| User Directory (read-only) | `/admin/users` |
| Support Tickets | `/admin/support` |
| My Profile & Performance | `/admin/profile` |

### Admin Component Library (`src/components/admin/`)
- `DataTable.tsx` — generic, sortable, selectable table with bulk actions, loading skeletons, empty states
- `Charts.tsx` — hand-built SVG AreaChart, BarChart, DonutChart, HorizontalBarList (no external chart lib)
- `Overlays.tsx` — Drawer, Modal, ConfirmDialog, InlineToast
- `ui.tsx` — StatCard, Badge/StatusBadge/RiskBadge/PlanBadge, PageHeader, SearchInput, FilterButton, Pagination
- `AdminSidebar.tsx` / `AdminHeader.tsx` / `AdminLayout.tsx` — role-aware shell
- `RoleGate.tsx` — `useRoleAccess()` hook + `<RestrictedAccess />` component
- `dashboards/SuperAdminDashboard.tsx` & `dashboards/ModeratorDashboard.tsx`

### Mock Data Layer
- `src/data/admin.ts` — users, verification, reports, matches, subscriptions, payments, content, blog, support, coupons, analytics, moderators, audit logs
- `src/data/admin-ops.ts` — fraud cases, flagged messages, escalations, watchlist, security events, integrations, backups, system incidents

---

## 📱 Public Site & Dashboard (33 pages)

**Public:** Home, Search, Profile Detail, Pricing, Success Stories, How It Works, Safety, Blog, Blog Detail, FAQ, Contact, About, Privacy, Terms

**Auth:** Login, Register, Forgot Password, OTP Verification

**Member Dashboard:** Dashboard, Discover, Matches, Interests, Messages, Notifications, Shortlisted, Who Viewed, My Profile, Edit Profile, Verification, Membership, Settings, Help

---

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- Zustand (auth + role state, persisted)
- Lucide React icons
- React Hook Form + Zod (forms)
- Hand-rolled SVG charting (zero chart dependency bloat)

## Design

- Primary: `#E01560` → `#FF4D80` gradient
- Fonts: Poppins (display) + Inter (body)
- Public/dashboard: light, warm, rose-tinted
- Admin sidebar: dark `#0D0F17` enterprise theme with pink accent — Vercel/Linear inspired
- Fully responsive: mobile, tablet, laptop, desktop, ultrawide
