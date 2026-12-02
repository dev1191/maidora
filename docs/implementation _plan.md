# Maidora Platform — Documentation Review & Phase-Wise Implementation Plan

> **Source reviewed:** [instant_maid_platform_technical_system_design_updated (1).md](<file:///D:/laragon/www/maidora/docs/instant_maid_platform_technical_system_design_updated%20(1).md>)  
> **Codebase baseline:** Laravel 13 React Starter Kit (`laravel/framework` `^13.17`, `inertiajs/inertia-laravel` `^3.0`, `laravel/fortify` `^1.37.2`, `laravel/wayfinder` `^0.1.14`, React `19.2`, Tailwind CSS `v4`, Pest `5.3`, Larastan `3.9`, Pint `1.27`).

---

## Part 1: Documentation Review & Gap Analysis

### 1.1 Codebase vs. Document Reconciliation

| Area                 | Current Workspace State                                                                                                                                                                   | Document / Amendment Requirement                                                                                                                                                  | Action Required                                                                                                                                                              |
| :------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Admin UI**         | React + Inertia v3 + Radix UI starter kit                                                                                                                                                 | **Amendment A.9** supersedes Filament with **Laravel 13 React Starter Kit** at `/admin/*`                                                                                         | Do **not** install Filament; build admin & public UIs in React/Inertia (`resources/js/pages/admin/*` and `website/*`).                                                       |
| **Auth / Fortify**   | [fortify.php](file:///d:/laragon/www/maidora/config/fortify.php) has `prefix => ''`, `home => '/dashboard'`, `Features::registration()` enabled                                           | **Amendment A.4 & A.10:** Admin login only at `/admin/login`; no public web registration; no customer/worker web portal                                                           | Disable `Features::registration()`, configure Fortify login at `/admin/login`, redirect to `/admin/dashboard`, add `admin.access` authorization middleware.                  |
| **Users Table**      | [0001_01_01_000000_create_users_table.php](file:///d:/laragon/www/maidora/database/migrations/0001_01_01_000000_create_users_table.php) has `name`, non-null `email`, non-null `password` | **Section 4.2:** `phone` (normalized, unique), `phone_verified_at`, nullable `email` (unique when present), nullable `password` (OTP-first mobile users), `status` (`UserStatus`) | Migrate `users` to support phone-first OTP users alongside email+password staff users.                                                                                       |
| **Database**         | [.env](file:///d:/laragon/www/maidora/.env) uses `DB_CONNECTION=mysql` (`maidoradb`)                                                                                                      | **Sections 3.2, 4.4, 16.3:** PostgreSQL 16+ (with PostGIS/exclusion constraints) _or_ MySQL 8.4                                                                                   | Commit to **MySQL 8.4** (or switch early); implement MySQL-safe conflict protection (`SELECT ... FOR UPDATE`, slot reservations) and Redis GEO + Haversine/polygon fallback. |
| **Queue & Realtime** | `.env` uses `QUEUE_CONNECTION=database`, `BROADCAST_CONNECTION=log`, `CACHE_STORE=database`                                                                                               | **Sections 3.2, 7, 9:** Redis queues (`dispatch`, `notifications`, `payments`, `default`, `low`), cache locks, GEO, and Laravel Reverb                                            | Install `laravel/sanctum`, `laravel/reverb`, `laravel/horizon` (if Redis), `spatie/laravel-permission`, `spatie/laravel-activitylog`, `spatie/laravel-settings`.             |
| **Enum Naming**      | [AGENTS.md](file:///d:/laragon/www/maidora/AGENTS.md) mandates **TitleCase** enum keys (`Pending`, `InProgress`)                                                                          | **Section 4.2.1** example shows `UPPER_SNAKE_CASE` (`case PENDING = 'pending';`)                                                                                                  | Use **TitleCase** PHP enum keys per project rules while preserving the exact lowercase string values (`'pending'`, `'in_progress'`) as DB/API contracts.                     |

### 1.2 Gaps & Inconsistencies Found in the Document

1. **Missing Table Specifications Referenced in Routes/ERD:**
    - **Catalog & Pricing:** `service_categories` (in ERD, missing column spec), `pricing_rules` (in Admin API `/admin/pricing-rules` & Section 18.2), `payout_policies` (in Section 13.8 & 14.3 for multi-market rules).
    - **Public Website CMS (Amendment A.2 / A.3):** `/admin/content` manages public pages, FAQs, and contact submissions (`faqs`, `cms_pages`, `contact_submissions` or equivalent), none of which exist in Section 4.2.
    - **Package Add-on Pivot:** `package_addons` appears in the ERD (line 229) without a column specification in Section 4.2.
2. **Foreign Key Naming & Target Standardization (Section 4.6):**
    - `bookings.customer_id` vs `users.id` vs `customer_profiles.id` must be pinned down before Phase 1 migrations (recommended: `customer_id -> users.id`, `worker_id -> worker_profiles.id` consistently across all worker-domain tables).
3. **Split-Tender Payment Ambiguity (Section 4.6 item 5 & 13.1):**
    - Supporting `customer_wallet` + online gateway/cash requires clarifying whether `payments` allows multiple rows per booking (`payment_method` per tender) or introduces `payment_allocations`. Deciding this before Phase 3/8 avoids schema rework.
4. **Currency & Market Inconsistency:**
    - Section 4.2 mentions `NPR` / `USD`, while Appendix B shows `INR`. Target launch currency, timezone, SMS provider, and payment gateway need confirmation in Phase 0.
5. **MVP vs. Deferred Tables (Section 4.5):**
    - **Must include in MVP:** `otp_challenges`, `user_devices`, `booking_quotes`, `customer_reviews`, `support_tickets` + `support_ticket_messages`, `webhook_events`, `idempotency_records`.
    - **Confirm MVP inclusion early:** `promotions` & `promo_redemptions`, `zone_operating_hours`, `cash_collections`, `booking_reschedule_history`, `worker_time_off_requests`, `invoices` & `invoice_lines`.
    - **Explicitly deferred:** Full statutory payroll (`payroll_periods`, `payroll_runs`, `payslips`) remains out of MVP scope per Section 1.2 & 4.5.3.

---

## Part 2: Phase-Wise Implementation Plan

> [!NOTE]
> The roadmap below adapts Section 24 and Amendment A.8 to the existing **Laravel 13 React Starter Kit** repository so backend domains, `/api/v1/*`, the React/Inertia Admin Portal, and the Public Website evolve cleanly in dependency order.

### Phase 0 — Product Decisions, Architecture Lock & Package Setup (1 week)

**Goal:** Resolve all open product/schema decisions and prepare the Laravel environment.

- **Decisions to Lock:**
    - Single launch city/zone, default currency (`INR` / `NPR` / etc.), and timezone.
    - Database engine confirmation (**MySQL 8.4** per `.env` vs PostgreSQL) and spatial strategy.
    - MVP feature toggles from Section 4.5.2 (cash collection, promo codes, rescheduling, zone operating hours, invoices).
    - External providers: SMS/OTP provider, online payment gateway, maps/geocoding provider, FCM push, S3/private disk.
    - Worker compensation model(s) for launch (`per_booking`, `hourly`, `per_shift`, or `hybrid`) and legal employment classification.
- **Technical Setup:**
    - Install core Composer packages: `laravel/sanctum`, `spatie/laravel-permission`, `spatie/laravel-activitylog`, `spatie/laravel-settings` (+ `giggsey/libphonenumber-for-php` if phone normalization via library is chosen).
    - Configure Redis (`CACHE_STORE=redis`, `QUEUE_CONNECTION=redis`, queue names: `dispatch`, `notifications`, `payments`, `default`, `low`).
    - Define domain folder structure under `app/Domain/*` and `app/Enums/*` (TitleCase keys).
- **Exit Gate:** Approved ERD/schema checklist (Section 4.6 resolved), `.env.example` updated, CI script (`composer ci:check`) passing.

---

### Phase 1 — Core Foundation, Identity, Auth & Web Portal Skeleton (2 weeks)

**Goal:** Establish secure multi-actor identity, phone OTP API auth, staff-only Inertia admin portal, and public website shell.

- **Backend & Database:**
    - Update `users` migration (`phone`, `phone_verified_at`, nullable `email`, nullable `password`, `status` via `UserStatus`).
    - Create `customer_profiles`, `worker_profiles`, `user_addresses`, `otp_challenges`, `user_devices`, `idempotency_records`.
    - Create `spatie/laravel-settings` migrations & classes: `GeneralSettings` (default brand `Maidora`), `BookingSettings`, `PricingSettings`, `WorkerSettings`, `PayoutSettings`, `NotificationSettings`.
    - Configure Spatie roles & granular permissions (`super_admin`, `operations_manager`, `dispatcher`, `worker_verifier`, `support_agent`, `finance`, `catalog_manager`); seed initial super-admin securely via seeder/artisan command.
    - Build `OtpProvider` & `SmsProvider` interfaces + log/fake dev driver.
    - Implement `/api/v1/auth/otp/request`, `/api/v1/auth/otp/verify` (Sanctum token), `/api/v1/auth/logout`, `/api/v1/me`, `/api/v1/addresses*` with rate limiting & hashed OTP verification.
- **Web Portal (Amendment A.1–A.8):**
    - Disable Fortify public registration (`Features::registration()`); relocate admin Fortify auth to `/admin/login` and `/admin/forgot-password`; add `admin.access` middleware enforcing staff permissions.
    - Build **Admin Layout** (`resources/js/layouts/admin/*`) with permission-aware sidebar, header, `/admin/dashboard` shell, and `/admin/settings` (`GeneralSettings`).
    - Build **Public Website Layout** (`resources/js/layouts/website/*`) and initial static/DB-backed pages: `/`, `/about`, `/how-it-works`, `/faq`, `/contact` (rate-limited form), `/privacy-policy`, `/terms`, `/cancellation-policy`.
    - Create CMS tables (`cms_pages`, `faqs`, `contact_submissions`) so `/admin/content` can manage public content.
- **Exit Gate:** Pest feature tests verify customer/worker cannot access `/admin/*`, public `/register` is disabled, OTP API auth issues Sanctum tokens with rate limits, and `composer ci:check` passes.

---

### Phase 2 — Staff, Worker Onboarding, Customer Records & Zone Coverage (2 weeks)

**Goal:** Complete staff/RBAC admin CRUD, KYC document verification workflow, customer management, and service zone coverage checks.

- **Backend & Database:**
    - Migrations: `worker_document_types` (seeded master catalogue), `worker_documents` (private disk storage, signed temporary URLs), `service_zones`, `zone_operating_hours` (if enabled).
    - Domain Actions: `ApproveWorkerAction`, `SuspendWorkerAction`, `VerifyWorkerDocumentAction`, `ResolveServiceZoneAction`.
    - Worker APIs: `POST /api/v1/worker/profile`, `POST /api/v1/worker/documents`, `GET /api/v1/worker/profile/status`.
    - Customer API: `GET /api/v1/zones/check` (validate coordinates -> resolve active zone -> check operating hours).
- **Admin Portal (React + Inertia + Wayfinder):**
    - `/admin/staff`, `/admin/roles`, `/admin/permissions`, `/admin/audit-logs`.
    - `/admin/workers` and `/admin/worker-documents` (approve/reject with reason, conditional `expires_at` enforcement, audit log on document views).
    - `/admin/customers` (staff view of customer profiles, saved addresses, account status).
    - `/admin/zones` (zone boundaries/radius, timezone, active toggle, operating hours).
    - Reusable React components: data tables with server-side search/filter/pagination, status badges, confirmation dialogs.
- **Exit Gate:** Unapproved workers are blocked from eligibility/online status; private KYC documents are inaccessible via public URLs; zone lookup tests pass for inside/outside coordinates.

---

### Phase 3 — Service Catalog, Effective-Dated Pricing & Quote Engine (1.5–2 weeks)

**Goal:** Build configurable services, packages, add-ons, zone rules, and tamper-proof quote snapshots.

- **Backend & Database:**
    - Migrations: `service_categories`, `services`, `service_packages`, `addons`, `package_addons`, `zone_service_rules`, `pricing_rules`, `worker_services`, `booking_quotes` (+ `promotions`/`promo_redemptions` if in MVP).
    - Domain Actions: `CalculateQuoteAction` (duration calculation including add-on deltas, zone modifier, taxes, fees, policy version), `CreateQuoteAction`.
    - Customer APIs: `GET /api/v1/catalog/categories`, `GET /api/v1/catalog/services`, `GET /api/v1/catalog/services/{id}`, `POST /api/v1/bookings/quote`.
    - Worker APIs: `GET /api/v1/worker/services`, `PATCH /api/v1/worker/services`.
- **Web Portal:**
    - Admin CRUD: `/admin/categories`, `/admin/services`, `/admin/packages`, `/admin/addons`, `/admin/pricing` (effective-dated pricing & zone-service rules).
    - Public Website: `/services`, `/services/{slug}`, `/pricing`, `/areas` pulling live published catalog and active zone data.
- **Exit Gate:** Unit tests verify quote math (fixed/duration/package + add-on duration deltas + expiry), quote replay protection, and public pages hide inactive/draft services.

---

### Phase 4 — Booking Lifecycle, State Machine & Scheduled Capacity (2 weeks)

**Goal:** Deliver conflict-safe booking creation, state machine enforcement, audit history, and cancellation policy logic.

- **Backend & Database:**
    - Migrations: `bookings` (with `version` optimistic lock & `pricing_snapshot`), `booking_items`, `booking_status_history`, `booking_reschedule_history` (optional).
    - Domain State Machine & Actions: `CreateBookingAction` (atomic quote consumption + idempotency key + price snapshot), `TransitionBookingStatusAction`, `CancelBookingAction` (role-aware cancellation policy & fee calculation).
    - Scheduled availability engine: slot generation checking `zone_operating_hours`, service + add-on duration, `min_notice_minutes`, buffer, and zone slot capacity (or worker shift capacity).
    - Customer APIs: `POST /api/v1/bookings`, `GET /api/v1/bookings`, `GET /api/v1/bookings/{id}`, `POST /api/v1/bookings/{id}/cancel`.
- **Admin Portal:**
    - `/admin/bookings` (filterable queue, detail view with immutable pricing snapshot, line items, and full `booking_status_history` timeline, admin cancel action with mandatory reason).
- **Exit Gate:** Integration tests verify idempotent booking creation, expired quote rejection, invalid state transitions blocked, and immutable snapshots when catalog prices change later.

---

### Phase 5 — Worker Availability, Redis GEO & Automated/Manual Dispatch (2.5–3 weeks)

**Goal:** Implement real-time worker availability, Redis GEO candidate discovery, sequential dispatch offers, atomic assignment, and live ops override.

- **Backend, Redis & Queues:**
    - Migrations: `booking_assignments` (offer rounds, unique `offer_token`, distance, ranking score, automatic/manual), `worker_availability_rules`, `worker_shift_blocks`, `service_executions`.
    - Redis GEO & State: `GEOADD` / `GEOSEARCH` on `app:workers:geo`, location update validation (accuracy, freshness, rate limits), atomic cache locks (`app:lock:booking:{id}`, `app:lock:worker:{id}`).
    - Dispatch State Machine (non-blocking):
        - `StartDispatchAction` -> `DispatchBookingJob` (queue: `dispatch`).
        - `FindEligibleWorkersAction` (DB revalidation: approved, online, eligible for service, no shift block, no overlapping active/scheduled assignment via `SELECT ... FOR UPDATE`).
        - `RankCandidatesAction` (configurable weighted scoring: proximity, reliability, rating, acceptance, workload fairness).
        - `CreateWorkerOfferAction` + `ExpireOfferJob` (delayed job advancing to next candidate or expanding radius across rounds).
        - `AcceptWorkerOfferAction` & `DeclineWorkerOfferAction` (DB transaction locking booking + worker rows, conflict recheck).
        - `AssignWorkerAction` / `ReassignWorkerAction` (manual override with mandatory audit reason).
    - Service Execution Actions & APIs:
        - `POST /api/v1/worker/availability/{online,offline,pause}`, `POST /api/v1/worker/location`.
        - `GET /api/v1/worker/offers`, `POST /api/v1/worker/offers/{id}/{accept,decline}`.
        - `GET /api/v1/worker/bookings*`, `POST /api/v1/worker/bookings/{id}/{arrive,start,complete}` (arrival verification / customer PIN, checklist, private proof upload).
        - `GET /api/v1/bookings/{id}/tracking` (only exposed during authorized active states).
- **Realtime & Notifications:**
    - Install & configure **Laravel Reverb** + private/authorized channels (`customer.{userId}`, `worker.{workerId}`, `booking.{bookingId}`, `operations.{zoneId}`).
    - Implement `PushProvider` (FCM) & `RealtimePublisher` + `notification_deliveries` audit table.
- **Admin Portal:**
    - Purpose-built `/admin/dispatch` Live Operations Control Centre (unassigned/searching queue, candidate list with distance & freshness, assignment attempt history, manual assign/reassign modal with required reason, real-time Reverb updates).
- **Exit Gate:** Concurrency tests pass for: two workers racing to accept one booking, one worker offered two bookings simultaneously, cancel vs. accept race, offer expiry vs. late accept race, and manual override audit logging.

---

### Phase 6 — Customer Wallet, Payments, Refunds & Webhook Reconciliation (2 weeks)

**Goal:** Handle cash collection, one online payment gateway, customer stored-value wallet, refunds, and immutable accounting ledger entries.

- **Backend & Database:**
    - Migrations: `payments`, `payment_attempts`, `refunds`, `customer_wallets`, `customer_wallet_transactions`, `cash_collections` (if cash enabled), `webhook_events`, `ledger_entries`.
    - Gateway Adapter Interface (`PaymentGatewayAdapter`) + chosen local gateway driver + cash driver.
    - Webhook Controller (`POST /api/v1/payments/webhooks/{provider}`): signature verification -> persist `webhook_events` deduplicated by `(provider, provider_event_id)` -> dispatch `ReconcilePaymentJob` (queue: `payments`).
    - Domain Actions: `CreateCheckoutAction`, `CapturePaymentAction`, `RecordCashCollectionAction`, `CreateRefundAction` (explicit destination: `original_payment_method` or transactional `customer_wallet` credit with `SELECT ... FOR UPDATE`), `AppendLedgerEntryAction`.
    - Customer APIs: `POST /api/v1/payments/checkout`, `GET /api/v1/payments/{id}`, `POST /api/v1/payments/{id}/retry`.
- **Admin Portal:**
    - `/admin/payments`, `/admin/refunds` (approval & destination routing), `/admin/wallets` (freeze/unfreeze, audited manual adjustments).
- **Exit Gate:** Tests verify duplicate webhooks never double-capture/double-credit, wallet balance never goes negative under concurrent debits, and `PaymentStatus` stays decoupled from `BookingStatus`.

---

### Phase 7 — Worker Compensation, Shifts, Earnings & Payout Settlements (2–3 weeks)

**Goal:** Deliver versioned compensation plans, shift attendance, daily immutable earning statements, and manually reviewed payout batches.

- **Backend & Database:**
    - Migrations: `worker_compensation_plans`, `worker_compensation_plan_assignments` (non-overlapping effective dates), `worker_shifts`, `worker_earnings`, `worker_earning_entries`, `worker_payout_accounts` (encrypted identifier), `payout_periods`, `payouts`, `payout_items`, `payout_reconciliations`, `payout_policies` (if multi-zone/market).
    - Domain Actions & Jobs:
        - `RecordShiftCheckInAction`, `RecordShiftCheckOutAction` (server-side `eligible_minutes`, timezone-aware midnight rule), `ApproveShiftAttendanceAction`.
        - `CalculateBookingEarningAction`, `CalculateShiftEarningsAction`, `CreateWorkerEarningEntryAction` (positive amount + `direction` + idempotency key + `policy_snapshot`), `RebuildDailyWorkerEarningStatementAction`.
        - `OpenPayoutPeriodAction`, `BuildPayoutPeriodAction` (transactional `SELECT ... FOR UPDATE` moving `available` entries -> `reserved`, separating missing/unverified payout account exceptions), `ApprovePayoutPeriodAction`, `ProcessPayoutJob`, `ReconcilePayoutJob`.
    - Worker APIs: `GET /api/v1/worker/shifts`, `POST /api/v1/worker/shifts/{id}/{check-in,check-out}`, `GET /api/v1/worker/earnings*`, `GET /api/v1/worker/payouts*`.
- **Admin Portal:**
    - `/admin/compensation-plans`, `/admin/shifts` (attendance exceptions & approvals), `/admin/earnings`, `/admin/payout-periods` (calculate -> review -> approve -> process -> close), `/admin/payouts` (failed queue & masked account verification).
- **Exit Gate:** Tests cover all 4 pay models (`hourly`, `per_booking`, `per_shift`, `hybrid`), effective-date plan resolution, no double-pay between shift and booking jobs, concurrent payout-period reservation safety, and reversal entries.

---

### Phase 8 — Support, Ratings, Quality & Operations Observability (1.5 weeks)

**Goal:** Complete customer ratings, issue/dispute handling, support ticketing, and operational KPIs/alerting.

- **Backend & Database:**
    - Migrations: `customer_reviews` (one per completed booking, recalculates `worker_profiles.rating_average`/`rating_count`), `booking_issues`, `support_tickets`, `support_ticket_messages` (internal staff notes + private attachments).
    - Customer APIs: `POST /api/v1/bookings/{id}/rating`, `POST /api/v1/bookings/{id}/issues`.
    - Structured logging context (`request_id`, `booking_id`, `dispatch_id`, `offer_id`, `worker_id`, `customer_id`, `job_id`, redacted PII/OTPs).
- **Admin Portal:**
    - `/admin/issues` (booking incidents + support ticket conversation thread + internal notes + refund/hold linkage).
    - Complete `/admin/dashboard` KPIs (bookings today, searching count, assignment latency median/P95, fulfilment rate, worker online/idle/busy breakdown, open complaints).
- **Exit Gate:** Staff internal notes never leak to customer/worker APIs; review submission updates worker rating aggregates; dashboard KPI queries pass performance checks.

---

### Phase 9 — Mobile App Integration, Hardening & Single-Zone Pilot (2–3 weeks)

_(Customer and Worker mobile apps — e.g. Flutter per Section 3.2 — can start in parallel once Phase 3–5 `/api/v1` contracts stabilize.)_

- **Mobile Integration & Edge Cases:**
    - End-to-end testing against `/api/v1` + Reverb WebSockets + FCM push for poor network, reconnect REST resync, background location permissions, server-timestamp countdowns, and duplicate tap idempotency.
- **Hardening & Operational Readiness:**
    - Concurrency, load, and failure-injection tests (Redis restart, queue backlog, gateway timeout + delayed webhook, Reverb outage fallback to REST polling).
    - Security audit: KYC signed URLs, payout account masking & audit logs, rate limits, CORS, backup & restore drill.
    - Docker Compose / production deployment verification (`api`, `worker-dispatch`, `worker-notifications`, `worker-payments`, `scheduler`, `reverb`, `redis`, `db`, `proxy`).
- **Pilot Rollout:**
    - Seed initial single launch zone, onboard vetted worker cohort, run controlled pilot, measure baseline metrics (Section 1.3), tune dispatch timeouts/radii and ranking weights.

---

## Part 3: Cross-Cutting Engineering Standards for Every Phase

- **Quality Gate per Phase:** Run `vendor/bin/pint --dirty --format agent`, `composer types:check` (Larastan), `php artisan test --compact` (Pest), and `npm run check && npm run types:check && npm run build` (Wayfinder route sync).
- **Financial & State Integrity:** No float math for money; all timestamps UTC in DB; every money/state mutation uses explicit DB transactions, row locks where contended, idempotency keys, and immutable audit/ledger trails.
- **Strict Web/API Boundary:** Never expose customer/worker auth or accounts on web routes; never expose admin endpoints without `auth` + `admin.access` + explicit policy/permission checks.
