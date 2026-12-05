# DECISIONS.md — Architecture Decision Records

> **Purpose**: Log significant technical decisions and their rationale.

## Decisions

## [DECISION-001] Frontend Stack & UI Component Library

**Date**: 2026-12-05
**Status**: Accepted

### Context
The specification allows Hero UI, Daisy UI, or ShadCn UI with Next.js (App Router) and TypeScript or JavaScript, while requiring a unique design, equal card grids, loading skeletons, and full-system light/dark theme toggling.

### Decision
Use **Next.js (App Router)** with **TypeScript**, **Tailwind CSS**, **ShadCn UI**, and `next-themes`.

### Rationale
ShadCn UI provides accessible primitives, built-in `Skeleton` components, clean Tailwind CSS variable theming for instant light/dark switching, and full styling control for a unique visual identity.

### Consequences
Requires initializing ShadCn UI tokens carefully so the design looks custom and distinct rather than default boilerplate.

### Alternatives Considered
- Daisy UI (fast presets, less granular control for unique bespoke design)
- Hero UI (heavier client runtime bundle)

---

## [DECISION-002] Authentication & API Protection Architecture

**Date**: 2026-12-05
**Status**: Accepted

### Context
Tech stack specifies BetterAuth, MongoDB Adapter, and JWT, alongside Express.js + MongoDB backend, email/password + one social provider (Google or GitHub), no email verification/forgot-password, and reload-safe private routes.

### Decision
Use **BetterAuth** with the **MongoDB Adapter** (Email/Password + **Google OAuth**), paired with signed **JWT** verification middleware on protected Express.js routes.

### Rationale
Satisfies all assignment auth & challenge requirements while keeping Express APIs statelessly verifiable via JWT and sessions persisted in MongoDB across reloads.

### Consequences
Requires sharing/verifying JWT secret or BetterAuth JWT plugin configuration consistently between client and Express backend, plus CORS/cookie configuration for production domains (Vercel + Render).

### Alternatives Considered
- GitHub OAuth instead of Google OAuth (either is allowed; Google is primary, GitHub remains trivial to swap or add).

---

*Last updated: 2026-12-05T20:47:26+06:00*
