---
milestone: Social Development Events Platform
version: v1.0
updated: 2026-12-05T20:47:26+06:00
---

# ROADMAP.md — Project Roadmap

> **Current Phase:** Not started (Ready for `/plan 1`)
> **Milestone:** v1.0

## Must-Haves (from SPEC)

- [ ] Next.js (App Router) client + Express.js & MongoDB server in separate git-tracked client/server structures (`>=15` client commits, `>=8` server commits)
- [ ] BetterAuth + MongoDB Adapter (Email/Password + Google or GitHub OAuth, no email verification / forgot password) + JWT protection on private Express APIs
- [ ] Full-system Light/Dark theme toggle + unique, responsive UI (equal card grids, X logo in footer, zero `Lorem ipsum`, zero native `alert()`)
- [ ] Public pages: Home (Banner, Features, `.limit(6)` Recent Upcoming Events, static Gallery, Newsletter UI), Upcoming Events (future-only), Event Details (public view, auth-gated Join)
- [ ] Private pages (reload-safe): Create Event (future-date & field validation), Joined Events (sorted by event date), Manage Events (owner-only update with validation & delete)
- [ ] Minimum 2 optional features: Loading Skeletons + Profile View/Update (+ Upcoming Events search/filter differentiator)
- [ ] Deployed live site + compliant client `README.md` (name, live URL, >=5 feature bullets)

---

## Phases

### Phase 1: Foundation, Design System & Express + MongoDB Core
**Status:** ⬜ Not Started
**Objective:** Scaffold the Next.js App Router client and Express.js + MongoDB server, establish the unique visual design system, full-system light/dark theme toggle, responsive Navbar/Footer shell (with X logo), toast notification setup, and core MongoDB connection/health endpoints.
**Requirements:** REQ-01, REQ-04, REQ-05, NFR-01, NFR-02, NFR-03, NFR-04, NFR-05, CON-01, CON-02

**Plans:**
- [ ] Plan 1.1: Initialize Express.js + TypeScript + MongoDB server scaffold, env config, CORS, and `/health` endpoint
- [ ] Plan 1.2: Initialize Next.js App Router + Tailwind + ShadCn UI + `next-themes` + toast/SweetAlert + base Navbar/Footer layout

---

### Phase 2: Authentication, BetterAuth & JWT API Protection
**Status:** ⬜ Not Started
**Objective:** Implement BetterAuth with MongoDB Adapter (email/password + Google OAuth, without email verification or forgot password), build validated Login and Register pages, wire conditional Navbar/Profile Dropdown state, enforce reload-safe private route protection, and implement JWT verification middleware on Express.
**Requirements:** REQ-02, REQ-03, REQ-06, REQ-07, REQ-08, REQ-09, REQ-10, REQ-11, CON-03

**Plans:**
- [ ] Plan 2.1: Configure BetterAuth + MongoDB Adapter + Google OAuth + JWT token bridge/verification middleware on Express
- [ ] Plan 2.2: Build Login & Register pages (with password rules & toasts), conditional Navbar/Dropdown, and reload-safe Private Route guard

---

### Phase 3: Core Event Management & Public Discovery
**Status:** ⬜ Not Started
**Objective:** Build all event REST APIs and frontend pages: Home Page (Banner, Features, `.limit(6)` dynamic Recent Upcoming Events, static Gallery, Newsletter UI), Upcoming Events (future-only), Event Details (public view + auth-gated Join Event), Create Event (future-date validation + redirect), Joined Events (sorted by date), and Manage Events (owner-only Update & Delete).
**Requirements:** REQ-12, REQ-13, REQ-14, REQ-15, REQ-16, REQ-17, REQ-18, REQ-19, REQ-20, REQ-21, CON-04, CON-05

**Plans:**
- [ ] Plan 3.1: Implement Express Event & Join APIs (future-date filter, `.limit(6)` home query, Create, Join, Joined sorted query, owner-only Update/Delete)
- [ ] Plan 3.2: Build Home Page sections and public Upcoming Events + Event Details (with Join Event) pages
- [ ] Plan 3.3: Build private Create Event, Joined Events, and Manage Events (update modal/form + delete) pages with full validation

---

### Phase 4: Optional Differentiators, Responsive Polish & Deployment
**Status:** ⬜ Not Started
**Objective:** Implement loading skeletons, Profile View & Update (name & `photoURL`), and Upcoming Events search/category filter; audit UI consistency, responsiveness, theme parity, and route reloads; finalize client `README.md`, verify commit counts (`>=15` client, `>=8` server), and deploy to Vercel/Render.
**Requirements:** REQ-22, REQ-23, REQ-24, NFR-01, NFR-02, NFR-03, NFR-04, NFR-05, NFR-06, NFR-07, CON-01

**Plans:**
- [ ] Plan 4.1: Add loading skeletons, Profile View & Update page, and Upcoming Events search/category filter
- [ ] Plan 4.2: Run full UI/responsiveness/theme/reload audit, write client `README.md`, verify repo commit targets, and validate production deployment

---

## Progress Summary

| Phase | Status | Plans | Complete |
|-------|--------|-------|----------|
| 1 - Foundation & Design System | ⬜ | 0/2 | — |
| 2 - Auth, BetterAuth & JWT | ⬜ | 0/2 | — |
| 3 - Core Event Management | ⬜ | 0/3 | — |
| 4 - Optional Polish & Deploy | ⬜ | 0/2 | — |

---

## Timeline

| Phase | Started | Completed | Duration |
|-------|---------|-----------|----------|
| 1 | — | — | — |
| 2 | — | — | — |
| 3 | — | — | — |
| 4 | — | — | — |
