---
status: FINALIZED
created: 2026-12-05T20:47:26+06:00
finalized: 2026-12-05T20:47:26+06:00
---

# PROJECT.md — Social Development Events Platform

> Canonical GSD spec also synced in [SPEC.md](file:///e:/Private/Web%20Development%20(2026)/Module%2049/Social%20Development%20Events%20(A8)/.gsd/SPEC.md). Source brief: `B14-A08_category-Hermione.pdf`.

## Vision

**Social Development Events Platform** is a community-driven event management application where users can **create**, **join**, and **track** local social service events—such as winter clothes distribution or blanket drives—built with Next.js (App Router), Express.js, MongoDB, BetterAuth, and JWT authorization.

---

## Goals

1. **Discover & Join Local Social Events**
   Provide an engaging public landing page (banner, features, 6 recent upcoming events via MongoDB `.limit(6)`, static gallery, newsletter UI) alongside a filterable Upcoming Events catalog and public Event Details page where logged-in users can join events.
2. **Create, Track & Manage Community Events**
   Give authenticated users private routes to create future-dated events, review their Joined Events sorted by event date, and update or delete only their own created events.
3. **Deliver Production-Grade Auth, Theme & Reliability**
   Combine BetterAuth (MongoDB Adapter) and JWT-protected Express APIs with strict form validation, toast/SweetAlert feedback, full-system light/dark theme switching, reload-safe private routing, and deployment-ready client/server repositories.

---

## Non-Goals (Out of Scope)

- Email verification and forgot-password flows (explicitly prohibited by assignment instructions).
- Live backend processing for the Home Page newsletter subscription form (design-only).
- Native browser `alert()` popups or `Lorem ipsum` placeholder copy.
- Enterprise admin moderation portals or payment gateways.

---

## Users

**Primary User:** Community Volunteer / Organizer
- Discovers upcoming neighborhood initiatives and views details.
- Registers/logs in, joins events, tracks joined events sorted by date, and creates/manages their own social service events.

**Secondary User:** Public Visitor / Evaluator
- Explores Home, Upcoming Events, and Event Details without signing in.
- Tests authentication, private route reload persistence, validation, theme switching, and API authorization.

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend Framework | Next.js (App Router), TypeScript | SSR/CSR pages, App Router navigation, SPA reload resilience |
| UI & Styling | Tailwind CSS + ShadCn UI (from Hero UI / Daisy UI / ShadCn UI options) | Unique, consistent, responsive component system & theme tokens |
| Theme System | `next-themes` + CSS variables | Full-system Light / Dark mode toggle |
| Notifications | `sonner` / `react-hot-toast` or `sweetalert2` | Toast & modal feedback (replacing native `alert()`) |
| Authentication | BetterAuth + MongoDB Adapter | Email/password & Google (or GitHub) OAuth, session persistence |
| API Authorization | JWT (`jsonwebtoken` / `jose`) | Protecting private Express.js REST endpoints |
| Backend & DB | Express.js + MongoDB (official driver or Mongoose) | REST API, future-date queries, `.limit(6)` home query, ownership checks |
| Hosting | Vercel (Client) & Render / Vercel (Server) | Production deployment with reload-safe routing |

---

## Constraints

### Technical
- Upcoming Events & Home Recent Events must exclude past events; Home uses MongoDB `.limit(6)` sorted by upcoming date.
- Create Event and Update Event must enforce future dates (`eventDate > now`) and validate all fields on both client and server.
- Register password validation: at least 1 uppercase letter, 1 lowercase letter, and minimum 6 characters.
- Reloading any route—including private routes while authenticated—must never error or redirect logged-in users to `/login`.
- Users may only update or delete events matching their own `creatorEmail` / authenticated user identity.

### Design & Content
- Unique visual identity (not copied from module/conceptual templates), consistent heading/button/navbar styles, equal-height/width cards, uniform grid images, and **X** logo instead of Twitter bird.
- Responsive across mobile, tablet, and desktop.

### Submission & Git
- Client repo: minimum **15 notable GitHub commits** + `README.md` with website name, live URL, and 5+ feature bullets.
- Server repo: minimum **8 notable GitHub commits**.
- Deliverables: Live Site Link, GitHub Repository (server), GitHub Repository (client).

---

## Success Criteria

- [ ] All public and private routes render cleanly, persist auth on reload, and match responsive UI standards in both light and dark modes.
- [ ] All auth, validation, BetterAuth + MongoDB Adapter, and JWT-protected Express API flows pass verification.
- [ ] Create, Upcoming (future-only), Details + Join, Joined (sorted by date), and Manage (owner-only update/delete) work end-to-end against MongoDB.
- [ ] At least two optional features (loading skeletons, profile view/update, plus optional event search/filter) are implemented and verified.
- [ ] Client (`>=15` commits, `README.md`) and server (`>=8` commits) repositories are ready and deployed.

---

## Decisions

| Decision | Choice | Rationale | Date |
|----------|--------|-----------|------|
| UI Component Library | ShadCn UI + Tailwind CSS | Cleanly supports Next.js App Router, equal card grids, loading skeletons, and full-system light/dark themes | 2026-12-05 |
| Social OAuth Provider | Google OAuth (with Email/Password) | Satisfies "Google login / GitHub — implement any one" with BetterAuth | 2026-12-05 |
| Language | TypeScript (Client & Server) | End-to-end type safety across Next.js App Router, BetterAuth, and Express APIs | 2026-12-05 |
| Optional Features | Loading Skeletons + Profile View/Update + Event Search/Filter | Exceeds the "implement any two" optional requirement and improves UX | 2026-12-05 |
