# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

TicketFlow Kenya is a ticket sales / event management platform: organizers create events and ticket types, admins approve them, customers pay via M-Pesa STK Push, tickets are issued as QR codes and scanned at the gate. Two independent apps, no root package.json — run all commands inside `backend/` or `frontend/`:

- `backend/` — NestJS 10 + Prisma + PostgreSQL REST API at `http://localhost:4000/api`
- `frontend/` — Next.js 14 (App Router) + Tailwind at `http://localhost:3000`

## Commands

### Local database (must be running first)

This project uses a **dedicated PostgreSQL instance on port 5433** (not the system service on 5432). It is **not a Windows service** — after a reboot it must be started manually:

```powershell
& "C:\Program Files\PostgreSQL\18\bin\pg_ctl.exe" -D "C:\Users\user\pgdata-ticketflow" -l "C:\Users\user\pgdata-ticketflow\server.log" -o "-p 5433" start
```

`backend/.env` already points at it (`ticketflow_user` / `ticketflow_dev_pw` / db `ticketflow_kenya`).

### Backend (`cd backend`)

```powershell
npm run start:dev        # dev server with watch, port 4000
npm run build            # nest build
npm run lint             # eslint --fix
npx prisma generate      # regenerate client after schema changes
npx prisma migrate dev   # create/apply a migration
npm run seed             # ts-node prisma/seed.ts (accounts + 5 events)
npm run create-admin -- --email <email> [--first-name X --last-name Y]   # create or promote an admin
npm run send-policy-notice -- [--preview f.html] [--to <email>] [--send]   # email users the policy-change notice (dry run by default)
npm run prisma:studio    # browse the DB
```

### Frontend (`cd frontend`)

```powershell
npm run dev
npm run build
npm run lint
```

The backend has a Jest suite (`npm test` in `backend/`): payment state machine (`test/payments`), tax, and AI/automation (`test/ai-automation`; the integration spec needs `TEST_DATABASE_URL` pointing at a throwaway database). The frontend has no tests. Beyond that, verification is manual — the root README has a step-by-step end-to-end test plan, and seeded logins for each role (admin `admin@ticketflow.co.ke` / `Admin@123`, organizer `organizer@ticketflow.co.ke` / `Organizer@123`, customer `customer1@ticketflow.co.ke` / `Customer@123`).

## Architecture

### Backend

One NestJS module per domain under `backend/src/` (auth, users, organizers, categories, events, ticket-types, orders, payments, mpesa, tickets, checkins, admin, audit-logs, email, health). `prisma/schema.prisma` is the full data model; the lifecycle enums (`EventStatus`, `OrderStatus`, `PaymentStatus`, `TicketStatus`) drive most business logic.

Cross-cutting conventions (in `src/common/`):

- `JwtAuthGuard` is registered **globally** — every route requires a JWT unless decorated `@Public()`. Role restrictions use `RolesGuard` + `@Roles()`.
- Global `ValidationPipe` with `whitelist: true` — DTO fields not declared with class-validator decorators are silently stripped from request bodies.
- Global route prefix is `api` (set in `main.ts`).
- Sensitive actions (approvals, payment transitions, check-ins, admin moderation) are written to `audit_logs` via `audit-logs.service.ts`.

Key invariants that span modules:

- **Payment trust boundary**: only `payments.service.ts` may set a payment to `SUCCESS`, and only on Safaricom's own word — the M-Pesa callback (`POST /api/payments/mpesa/callback`), the `stkpushquery` status query, or the dev mock endpoint. Client-reported status is never trusted, and an accepted STK push is not a successful payment. Payment success is what triggers commission recording and QR ticket generation.
- **STK settlement is callback-independent**: the callback is the fast path, not the only one. `payments.service.ts#reconcile` asks Daraja what happened whenever the buyer's screen polls `GET /api/payments/:id/status`, and `payment-reconciliation.service.ts` sweeps stale pending payments every 30s for buyers who closed the tab. Keep both paths working when touching payments — a lost callback (sleeping instance, rotated tunnel URL, wrong `MPESA_CALLBACK_URL`) otherwise leaves an order `PENDING` forever holding its stock. Payments are only written off on Safaricom's verdict or at `MPESA_STK_HARD_EXPIRY_SECONDS`; a success arriving after that is still honoured and re-reserves stock.
- **`PaymentStatus` has five states**: `PENDING`, `SUCCESS`, `FAILED`, `CANCELLED`, `EXPIRED`. `EXPIRED` (unanswered prompt) is deliberately distinct from `FAILED` (wrong PIN, no balance) because the buyer is told to request a fresh prompt rather than that their payment failed. Daraja result codes are mapped in `mpesa.service.ts#classifyResultCode`.
- **One live prompt per order**: `initiateStkPush` is serialised per order and returns any live prompt rather than pushing a second one, so double-clicks, refreshes and retries cannot charge a buyer twice. A retry after a failure calls `ordersService.reopenForRetry`, which re-takes the reservation and fails loudly if the tier sold out meanwhile.
- **Password reset is code-based**: `auth/password-reset.service.ts` emails a 6-digit code (`crypto.randomInt`), verifies it, then allows one password change through a short-lived reset token. Both secrets are stored only as hashes — codes as HMAC-SHA256 keyed with `PASSWORD_RESET_SECRET` (a bare hash of a 6-digit code is reversible), tokens as SHA-256. Every transition is a conditional `updateMany` against the expected prior state, so parallel requests cannot exceed the 5-attempt cap, double-verify a code or replay a token; an attempt is claimed *before* the comparison. `POST /auth/password-reset/request` returns an identical body and is held to a response-time floor for every email, registered or not — keep it that way, it is the anti-enumeration guarantee. Per-account limits (60s cooldown, 5 codes/hour) live in the service; the per-IP `@Throttle` limits are only an outer layer and depend on `TRUST_PROXY` behind Render.
- **JWTs are revocable by password change**: `JwtStrategy.validate` looks the user up on every authenticated request and rejects tokens from inactive accounts or issued before `User.passwordChangedAt`. That lookup is what makes a password reset sign the account out everywhere.
- **Stock control**: `orders.service.ts` reserves stock by incrementing `TicketType.quantitySold` inside a Prisma transaction at order creation, and releases it if payment fails/cancels. There is no separate reservation table — keep this pattern when touching order/payment flow.
- **Commission**: `PLATFORM_COMMISSION_PERCENT` (default 9%) is applied in `orders.service.ts` at order creation as a buyer-paid service fee: `totalAmount` = ticket subtotal + fee, `organizerEarning` = full subtotal, `platformFee` = the fee. A `PlatformCommission` row is written on payment success. The frontend mirrors the percentage via `NEXT_PUBLIC_SERVICE_FEE_PERCENT` (`lib/fees.ts`) for pre-order display — keep the two env vars in sync.
- **M-Pesa isolation**: all Daraja-specific logic lives in `src/mpesa/mpesa.service.ts`. To add another payment provider, create a sibling module with the same shape (`initiate(...)` + callback handler) and branch on the `PaymentProvider` enum inside `payments.service.ts` — `Payment`/`Order` are provider-agnostic.
- **All tickets are sold on TicketFlow**: every listed event is `bookingMode = INTERNAL` with no `bookingUrl`. The frontend has no hard-coded event list and no link to outside sellers — add events to the DB (seed + a data migration for production), never as static frontend data.
- **Email delivery**: `email/email.service.ts` sends through Resend's HTTPS API when `RESEND_API_KEY` is set (production — Render's free tier blocks outbound SMTP), otherwise SMTP (`SMTP_*`, local dev). Both paths go through `deliver()`; add new emails there, never by calling nodemailer or `fetch` directly. `EMAIL_FROM` must be on a domain verified in Resend.
- **Callback authenticity**: Daraja does not sign callbacks. `handleMpesaCallback` requires `?token=` = `MPESA_CALLBACK_TOKEN` (and an optional IP allowlist); with no token configured, a callback is only a hint and the outcome is taken from `stkpushquery`. Success callbacks are also checked for amount and receipt reuse. Never return `checkoutRequestId`/`merchantRequestId`/`rawCallback` to buyers — they are what a forged callback needs.
- **Tickets**: `generateForOrder` refuses non-PAID orders and issues all-or-nothing under a per-order advisory lock. Ticket reads go through `assertCanAccessTicket` (holder, the event's organiser, or admin). QR scans must pass `verifyQrSignature` against the ticket's stored signature.
- **AI layer** (`src/ai/`, see `docs/AI_AUTOMATION.md`): every model call goes through `AiService.generate` (global `AI_ENABLED` + per-feature admin toggle + limits + Zod re-validation + usage logging without prompts). AI output is advisory only — it must never change payments, tickets, events, verification or accounts. Untrusted text goes into prompts via `untrusted()`, personal data via `redactPersonalData()`. Identity data never goes to a model.
- **Automation engine** (`src/automation/`): durable Postgres job queue (`AutomationQueueService.enqueue` with a unique idempotency key; handlers must be idempotent — delivery is at-least-once). Detectors raise `OperationalAlert`s for human review; they never act on users, payments or KYC. Closing an alert needs an admin note.
- **Mock payments**: with `ENABLE_MOCK_PAYMENTS=true` (local dev only), `POST /api/payments/mock/:paymentId/success` simulates the whole successful callback, so the full purchase → QR ticket flow works without Daraja credentials or a public callback URL.

### Frontend

App Router pages under `app/` map to roles: public browse/checkout, `dashboard/` (customer), `organizer/`, `admin/`. Role-gated pages are wrapped in `components/RequireRole.tsx`.

- Auth: JWT stored in `localStorage` as `tfk_token`, attached by the axios interceptor in `lib/api.ts`; session state comes from `hooks/useAuth.tsx`.
- Password reset: `/forgot-password` → `/verify-reset-code` → `/reset-password`. Progress between steps (email, then the reset token) lives in **sessionStorage** via `lib/password-reset.ts`, never localStorage, and each page redirects to `/forgot-password` when its prerequisite is missing or expired. The password rules in `lib/password.ts` mirror `backend/src/common/validators/password.validator.ts`.
- Checkout (`app/checkout/[orderId]`) collects and confirms the M-Pesa number; pressing Pay stashes it in `sessionStorage` and routes to the dedicated payment-processing screen at `app/checkout/[orderId]/payment`, which is what actually fires the STK push. That screen polls `GET /payments/:id/status` every 3s and stops on any final state. Its states live in `lib/payment-flow.ts` (`INITIALIZING` → `STK_SENT` → `WAITING_FOR_CONFIRMATION` → `VERIFYING` → `SUCCESS`/`CANCELLED`/`FAILED`/`TIMEOUT`) — render from that state, never from a bare loading boolean. On success it hands back to the checkout route, which owns the existing ticket-confirmation screen.
- Loading feedback: `components/NavigationProgress.tsx` (mounted in `app/layout.tsx`) shows a top loading bar driven by real network activity. Internal link clicks and the hero's GET search form are held for about one measured round trip (`lib/network-activity.ts#estimatedRoundTripMs`, fed by the axios interceptors in `lib/api.ts`), then navigate; the bar runs until the new page's API requests finish. Buttons only trigger it when they send a request; background polling doesn't. Add `data-no-progress` to a link to opt out.
- `types/` mirrors the backend DTOs/models — keep them in sync when changing backend responses.
- Branding: logo artwork lives in `frontend/public/brand/` (horizontal, stacked, mark, plus `-light` variants for dark backgrounds) and is rendered through `components/Logo.tsx`. `backend/assets/logo.png` is the same lockup on white, embedded in emails (inline CID attachment) and PDF tickets. The design system is `app/globals.css` (`tf-*` classes). Typography is Roboto only, loaded with `next/font` in `app/layout.tsx` (400/500/700/900, normal and italic) and exposed as the `--tf-sans` / `--tf-display` / `--tf-script` / `--tf-mono` tokens, which all resolve to it (and Tailwind `font-sans` / `font-display` / `font-script`): Roboto Black uppercase for headings, regular/medium/bold for body and UI, italic for the "Good Events / Brighter People" script. Use the tokens rather than naming fonts directly, and don't add other faces. The current look is "Poster Wall": thick ink (`#111116`) outlines, hard offset shadows and sharp corners, uppercase headings, TicketFlow red leading and a highlighter yellow (`--pw-sun`) for stickers, prices and active states. Structure lives in the `gp-*` classes near the end of `app/globals.css` (yellow strip + black header with search in `Navbar.tsx`, the poster hero on a darkened live night-show photo (`public/hero-party.jpg`) with faint TicketFlow Kenya logos drifting across it and the floating real-QR phone, then the scrolling red ribbon of major towns, in `HomeHero.tsx`, ticket-stub `EventCard`, the events filter bar, the event page band, dark footer); the "Poster Wall" block after them sets the look, and the shared `components/ui` Button/Card/Input/MetricCard plus the Tailwind `borderRadius`/`boxShadow` tokens carry it to every other page. The hero phone mockup renders a real, scannable QR (`components/SiteQrCode.tsx`) linking to `/events` on the current origin.
- AI UI: shared pieces in `components/ai/AiBits.tsx` (`AiBadge`, warnings, unavailable/generating states) — every AI output must carry the AI badge. Feature availability comes from `useAiAvailability()` (`lib/ai.ts`). Organizer nav is `lib/organizer-nav.ts`, admin nav `lib/admin-nav.ts`. The support widget (`components/SupportChat.tsx`) is mounted in the root layout.
- Note: the structure listing in `frontend/README.md` is slightly stale (cart, favorites, settings/appearance, and legal pages have been added since).

### Deployment

Deployed to Render via the `render.yaml` Blueprint (db + both services, free tier — services spin down when idle). The backend start command runs `npx prisma migrate deploy` before boot, so committed migrations are applied automatically on deploy. Env vars marked `sync: false` in `render.yaml` (M-Pesa creds, `FRONTEND_URL`, `MPESA_CALLBACK_URL`, `NEXT_PUBLIC_API_URL`) are set manually in the Render dashboard. Production is never seeded automatically. Keep `sharp` in the frontend's dependencies: without it `next/image` falls back to a memory-hungry optimizer and the free 512 MB frontend instance is killed for running out of memory. Create the first admin with `npm run create-admin` run locally against the database's external URL (see `backend/README.md`).
