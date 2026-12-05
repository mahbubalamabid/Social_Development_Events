---
status: FINALIZED
created: 2026-12-05T20:47:26+06:00
finalized: 2026-12-05T20:47:26+06:00
---

# SPEC.md — Project Specification

> **Status**: `FINALIZED`

## Vision

**Social Development Events Platform** (`B14-A08_category-Hermione`) is a community-driven web application where local residents can create, discover, join, and track social service initiatives—such as winter clothes drives, blanket distributions, neighborhood cleanups, and tree plantations—through an accessible, responsive, theme-aware Next.js and Express.js platform backed by MongoDB and BetterAuth.

## Goals

1. **Community Event Discovery & Participation** — Enable public visitors to browse upcoming social development events, view event details, and allow authenticated users to join events and track their joined schedule sorted by date.
2. **Authenticated Event Creation & Ownership Management** — Allow logged-in users to create future-dated social events and update or delete only the events they created, with full client and server validation.
3. **Secure Auth, Theme & Polished UX** — Deliver BetterAuth (MongoDB Adapter) email/password and social login with JWT-protected APIs, full-system light/dark theme switching, loading skeletons, profile updates, and reload-safe routing across client and server deployments.

## Non-Goals (Out of Scope)

- Email verification flow or forgot-password recovery (explicitly excluded by assignment rules so examiners are not blocked).
- Functional backend subscription logic for the Home Page newsletter section (UI design only).
- Multi-role admin dashboards, payment processing, or real-time chat/messaging systems.
- Using placeholder `Lorem ipsum` copy or native browser `alert()` dialogs for notifications.

## Users

- **Public Visitor:** Browses the Home Page (banner, features, 6 recent upcoming events, static gallery, newsletter UI), explores Upcoming Events, and views public Event Details pages; prompted/required to log in before joining an event.
- **Authenticated Community Member:** Registers or logs in via email/password or social OAuth (Google or GitHub), creates upcoming social service events, joins events, views Joined Events sorted by event date, manages (updates/deletes) their own created events, and updates their profile.

## Constraints

### Technical
- **Frontend:** Next.js (App Router), ShadCn UI / Daisy UI / Hero UI (using ShadCn UI + Tailwind CSS), TypeScript/JavaScript.
- **Auth & Security:** BetterAuth with MongoDB Adapter + JWT validation for protected Express API endpoints.
- **Backend & Database:** Express.js + MongoDB (using `.limit(6)` for home recent upcoming events and date filtering for upcoming-only display).
- **Routing & Reload:** Reloading any route (including private routes while logged in) must not throw errors or redirect an authenticated user to Login.

### Repository & Submission
- Separate client and server GitHub repositories plus a live deployed URL (Vercel / Render).
- Minimum **15 notable commits** on the client repository and **8 notable commits** on the server repository.
- Client `README.md` must include website name, live URL, and at least **5 feature bullet points**.

### UI & Content
- Unique visual design distinct from prior modules/conceptual sessions, responsive across mobile, tablet, and desktop.
- Consistent typography, uniform image/card dimensions, home-consistent button/navbar styling, and **X** logo in place of the legacy Twitter bird.
- Full-system light/dark theme toggle.
- At least 2 optional features implemented (loading skeletons + profile view/update + optional differentiator such as event search/filter).

## Success Criteria

- [ ] Unauthenticated users can view Home, Upcoming Events (future dates only), Event Details, Login, and Register pages without errors, even on hard browser reload.
- [ ] Users can register (Name, Email, photoURL, Password meeting uppercase + lowercase + min 6 chars) and log in (Email/Password or Google/GitHub) with toast/SweetAlert feedback and no email verification/forgot-password friction.
- [ ] Authenticated users stay authenticated on reloading private routes (`/create-event`, `/manage-events`, `/joined-events`, `/profile`) and receive JWT-authorized responses from protected Express APIs.
- [ ] Authenticated users can create future-dated events, join events (persisted with event & user data), view Joined Events sorted by date, and update/delete only their own created events.
- [ ] Full-system light/dark theme toggle, responsive layouts, loading skeletons, profile update, zero `Lorem ipsum`, and zero native `alert()` calls are verified empirically.
- [ ] Client repo (`>= 15` commits, compliant `README.md`), server repo (`>= 8` commits), and live deployment work end-to-end.

## Technical Requirements Summary

| Requirement | Priority | Notes |
|-------------|----------|-------|
| Next.js App Router + Express.js + MongoDB | Must-have | Separate client & server repos |
| BetterAuth + MongoDB Adapter + JWT | Must-have | Email/password + 1 social provider (Google/GitHub) |
| Public Pages (Home, Upcoming Events, Event Details) | Must-have | Future-only events; Home uses `.limit(6)` |
| Private Pages (Create, Manage, Joined Events) | Must-have | Reload-safe auth; owner-only edit/delete |
| Form Validation & Toast/SweetAlert Feedback | Must-have | No `alert()`, no `Lorem ipsum`, password rules |
| Full-System Light/Dark Theme Toggle | Must-have | Challenge requirement |
| Loading Skeletons & Profile View/Update | Should-have | 2 required from Optional list (+ optional search/filter) |

---

*Last updated: 2026-12-05T20:47:26+06:00*
