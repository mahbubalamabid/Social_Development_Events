---
milestone: v1.0
updated: 2026-12-05T20:47:26+06:00
---

# REQUIREMENTS.md — Social Development Events Platform

## Overview

Formal functional requirements, non-functional requirements, and constraints derived from [SPEC.md](file:///e:/Private/Web%20Development%20(2026)/Module%2049/Social%20Development%20Events%20(A8)/.gsd/SPEC.md) and `B14-A08_category-Hermione.pdf` for traceability across all 4 phases.

---

## Functional Requirements

### Layout, Navigation & Theme
| ID | Requirement | Source | Phase | Status |
|----|-------------|--------|-------|--------|
| REQ-01 | Navbar displays App Logo/Name (consistent with home style/size), `Upcoming Events` link, and theme toggle button | PDF Layout / Challenge #2 | 1 | Pending |
| REQ-02 | Navbar shows `Login` button when logged out; when logged in shows user profile picture (display name on hover) and `Logout` button | PDF Layout | 2 | Pending |
| REQ-03 | Clicking profile picture opens dropdown with private routes: `Create Event`, `Manage Events`, `Joined Events` (plus Profile if implemented) | PDF Layout / Optional #2 | 2 | Pending |
| REQ-04 | Main Section renders route-based pages; Footer has eye-catching design, relevant links/info, and uses the new **X** logo (not Twitter bird) | PDF Layout / UI #9 | 1 | Pending |
| REQ-05 | Full-system Light/Dark theme toggle button changes the entire application theme based on user interaction | PDF Challenge #2 | 1 | Pending |

### Authentication & Authorization
| ID | Requirement | Source | Phase | Status |
|----|-------------|--------|-------|--------|
| REQ-06 | BetterAuth configured with MongoDB Adapter supporting email/password auth and one social provider (Google or GitHub) | PDF Tech Stack / Auth | 2 | Pending |
| REQ-07 | Login page includes Email, Password, Google/GitHub login button, link to Register page, form validation, and toast/SweetAlert feedback | PDF Auth #1 / Challenge #1 | 2 | Pending |
| REQ-08 | Register page includes Name, Email, photoURL, Password, link to Login page, password validation (uppercase, lowercase, min 6 chars) with error toast, and success toast/SweetAlert | PDF Auth #2 / Challenge #1 | 2 | Pending |
| REQ-09 | Email verification and forgot-password flows are explicitly omitted per assignment rules | PDF Auth Note | 2 | Pending |
| REQ-10 | Private routes (`Create Event`, `Manage Events`, `Joined Events`, `Profile`) remain accessible on browser reload for logged-in users without redirecting to Login | PDF Key Rules (Host) | 2 | Pending |
| REQ-11 | Express API endpoints requiring authentication validate JWT tokens and reject unauthorized requests (`401`/`403`) | PDF Challenge #3 / Stack | 2 | Pending |

### Home Page (Public)
| ID | Requirement | Source | Phase | Status |
|----|-------------|--------|-------|--------|
| REQ-12 | Home Page displays social development & community-service themed Banner section and Feature section | PDF Home Page | 3 | Pending |
| REQ-13 | Home Page Recent Upcoming Events section dynamically fetches and displays 6 upcoming events using MongoDB `.limit(6)` sorted by date in a 2- or 3-column grid | PDF Home Page | 3 | Pending |
| REQ-14 | Home Page displays static community service Gallery section and designed Newsletter subscription section (UI only, no backend logic required) | PDF Home Page | 3 | Pending |

### Event Creation, Discovery & Participation
| ID | Requirement | Source | Phase | Status |
|----|-------------|--------|-------|--------|
| REQ-15 | Create Event page (Private) allows logged-in users to create events with `title`, `description`, `eventType` dropdown (`Cleanup`, `Plantation`, `Donation`, etc.), `thumbnail` image URL, `location`, and `eventDate` | PDF Create Event | 3 | Pending |
| REQ-16 | Create Event validates all fields (client & server), rejects past dates (must be future date), stores creator's email, shows success toast/SweetAlert, and redirects to Upcoming Events | PDF Create Event / Challenge #1 | 3 | Pending |
| REQ-17 | Upcoming Events page (Public) displays all upcoming events in an equal-sized card grid (thumbnail, title, location, event type, event date, `View Event` button) and excludes past events | PDF Upcoming Events | 3 | Pending |
| REQ-18 | Event Details page (Public) shows full event details and a functional `Join Event` button; viewing is public, joining requires authentication and stores join record with event and user data in MongoDB | PDF View Event | 3 | Pending |

### User Event Tracking & Management
| ID | Requirement | Source | Phase | Status |
|----|-------------|--------|-------|--------|
| REQ-19 | Joined Events page (Private) displays all events joined by the logged-in user, sorted by `eventDate` | PDF Joined Events | 3 | Pending |
| REQ-20 | Manage Events page (Private) displays all events created by the logged-in user, allowing update (with full validation) and delete | PDF Manage Events / Challenge #1 | 3 | Pending |
| REQ-21 | Backend and UI enforce ownership so users can only update or delete their own created events (`creatorEmail` / `userId` check) | PDF Manage Events | 3 | Pending |

### Optional Features (Minimum 2 Required)
| ID | Requirement | Source | Phase | Status |
|----|-------------|--------|-------|--------|
| REQ-22 | Implement proper loading skeletons across data-fetching sections (Home recent events, Upcoming Events, Event Details, Joined/Manage Events) | PDF Optional #1 | 4 | Pending |
| REQ-23 | Implement Profile View & Update Profile feature allowing logged-in users to update their display name and profile picture (`photoURL`) | PDF Optional #2 | 4 | Pending |
| REQ-24 | Implement an extra differentiating feature: search by title/location and filter by event type on Upcoming Events (plus join count / attendee badge) | PDF Optional #3 | 4 | Pending |

---

## Non-Functional Requirements

| ID | Requirement | Category | Phase | Status |
|----|-------------|----------|-------|--------|
| NFR-01 | Zero `Lorem ipsum` placeholder text anywhere in the application | Content | 1–4 | Pending |
| NFR-02 | Zero native browser `alert()`, `confirm()`, or `prompt()` dialogs for errors/success; use toast or SweetAlert | UX | 1–4 | Pending |
| NFR-03 | Unique visual design distinct from module/conceptual templates, with consistent heading typography, balanced paragraph spacing, and uniform button styles | UI Design | 1–4 | Pending |
| NFR-04 | Equal card height/width and uniform image dimensions across all card grids | UI Design | 1–4 | Pending |
| NFR-05 | Fully responsive layout across mobile, tablet, and desktop viewports | Responsiveness | 1–4 | Pending |
| NFR-06 | Reloading any SPA/App Router route in production (Vercel/Render) returns `200` without 404/runtime errors | Hosting | 4 | Pending |
| NFR-07 | Client repository includes `README.md` with website name, live URL, and at least 5 feature bullet points | Submission | 4 | Pending |

---

## Constraints

| ID | Constraint | Source | Impact |
|----|------------|--------|--------|
| CON-01 | Separate GitHub repositories for client and server (`>=15` notable client commits, `>=8` notable server commits) | PDF Key Rules / Submit | Git workflow & repository structure |
| CON-02 | Next.js (App Router) + ShadCn UI/Daisy UI/Hero UI + BetterAuth + MongoDB Adapter + JWT + Express.js + MongoDB | PDF Tech Stack | Architecture & dependencies |
| CON-03 | No email verification or forgot-password implementation | PDF Auth Note | Auth configuration |
| CON-04 | Newsletter section on Home Page has UI only (no subscription functionality required) | PDF Home Page | Home page scope |
| CON-05 | Gallery section on Home Page uses static community service event photos | PDF Home Page | Home page assets |

---

## Traceability Matrix

| Requirement | Phase | Verification Target | Status |
|-------------|-------|---------------------|--------|
| REQ-01, REQ-04, REQ-05 | Phase 1 | Layout, theme toggle, X logo, responsive shell screenshot | Pending |
| REQ-02, REQ-03, REQ-06..REQ-11 | Phase 2 | Auth flow, password validation, JWT 401/200 curl, private reload test | Pending |
| REQ-12..REQ-21 | Phase 3 | MongoDB CRUD, `.limit(6)`, future date filter, owner-only API test, UI flow | Pending |
| REQ-22..REQ-24, NFR-01..NFR-07 | Phase 4 | Skeletons, profile update, search/filter, responsive screenshots, prod deploy & commit counts | Pending |

---

## Status Definitions

| Status | Meaning |
|--------|---------|
| Pending | Not yet started |
| In Progress | Being implemented |
| Complete | Implemented and verified |
| Blocked | Cannot proceed |
| Deferred | Moved to later milestone |
