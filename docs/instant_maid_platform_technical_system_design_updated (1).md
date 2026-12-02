# Technical System Design Document

## Maidora — Maid & Home Cleaning Platform (Snabbit / Pronto-inspired)

## Brand Identity — Maidora

**Product/brand name:** Maidora  
**Working tagline:** Care for Every Corner.

Use **Maidora** consistently across the public website, admin/staff portal, customer-facing communications, worker app (when introduced), notifications, invoices/receipts and operational documentation. The platform name should be configurable through the existing `GeneralSettings` (`general` group), with `Maidora` as the initial seed/default value rather than hard-coding the brand name throughout business logic.

**Initial visual direction (provisional):** modern, trustworthy and approachable; deep green, warm cream and white; a simple house/sparkle mark; and a clean, rounded sans-serif typeface. Treat these as initial design guidance, not locked brand assets.

**Naming note:** Maidora is the selected working brand for this project. Domain, social-handle and trademark availability have not been verified and should be checked before public launch or paid brand production.

**Document version:** 1.0  
**Date:** 27 November 2026  
**Status:** Proposed architecture  
**Scope:** Single-city MVP, designed to evolve to multi-city operations  
**Reference model:** Instant and scheduled home services; this is an independent design, not a description of proprietary Snabbit, Pronto, or Urban Company internals.

---

## 1. Executive Summary

Build a managed, on-demand home cleaning platform in which customers book a service and the platform allocates a vetted, available worker. The platform owns the operational workflow: worker onboarding, availability, dispatch, assignment, service execution, customer support, pricing, payments, earnings and quality controls.

### 1.1 MVP goals

- Allow customers to book fixed-duration and/or defined cleaning packages.
- Allow approved workers to set availability, receive offers, accept jobs and execute service.
- Dispatch eligible workers using distance, availability and configurable ranking.
- Provide operators with a live bookings/dispatch control centre and manual override.
- Support instant and scheduled bookings with conflict-safe assignment.
- Track booking state and assignment history.
- Support payment records, cash collection and one online gateway integration.
- Provide auditability for bookings, assignments, cancellations, refunds and earnings.

### 1.2 Non-goals for initial release

- Multi-vendor marketplace or worker bidding.
- Microservices and Kubernetes.
- ML-based demand forecasting or pricing.
- Complex route optimization across multiple jobs.
- Full statutory payroll, tax filing or accounting suite. The MVP may still track operational shifts and calculate shift-based worker compensation; this is not a complete employee payroll module.
- Customer subscriptions or memberships.
- Automated background-check integrations unless available locally.
- Multi-city franchise management at launch.

### 1.3 Primary success metrics

| Metric                  | Definition                                         |
| ----------------------- | -------------------------------------------------- |
| Booking fulfilment rate | Completed bookings / eligible bookings             |
| Time to assign          | Booking creation to confirmed worker assignment    |
| Worker acceptance rate  | Accepted offers / offers delivered                 |
| Arrival punctuality     | Arrivals within promised window                    |
| Completion rate         | Completed / assigned bookings                      |
| Cancellation rate       | Cancelled bookings / confirmed bookings            |
| Worker utilization      | Paid/working service time / available working time |
| Repeat booking rate     | Customers who book again within defined period     |
| Complaint rate          | Bookings with complaint / completed bookings       |
| Contribution margin     | Revenue minus variable costs per booking           |

Set targets only after collecting baseline operational data.

---

## 2. Product and Operating Model

### 2.1 Actors

- **Customer:** books services, pays, tracks, rates and requests support.
- **Worker:** approved cleaning professional, controls availability, accepts offers and completes work.
- **Operations admin:** monitors bookings, manually dispatches, resolves issues and manages exceptions.
- **Platform admin:** manages catalog, zones, pricing rules, worker eligibility and access.
- **Support agent:** handles complaints and customer/worker communication.
- **Finance operator:** reviews payment, refunds, earnings and payouts.

### 2.2 Service model

The initial catalog should be deliberately small. Example:

- Basic home cleaning — fixed duration/package.
- Kitchen cleaning — fixed duration/package.
- Bathroom cleaning — fixed duration/package.
- Add-ons — only clearly defined extras.

The catalog must define service duration, allowed add-ons, skill requirements, zone availability, price and cancellation policy.

### 2.3 Booking types

**Instant booking:** request service as soon as possible. Dispatch starts immediately and uses workers who are online and available.

**Scheduled booking:** customer selects a future slot. Availability is calculated from shift/schedule data, existing assignments, service duration and buffer/travel rules. The MVP can initially use a simpler slot-capacity model if worker-level scheduling is too costly, but must not falsely promise individual worker availability.

### 2.4 Customer flow

1. Authenticate using phone OTP.
2. Choose service and package.
3. Choose add-ons and duration if applicable.
4. Select or add address.
5. Validate address is within service coverage.
6. Select instant or scheduled slot.
7. See price breakdown and policy.
8. Confirm booking.
9. Receive booking status updates.
10. Track worker where enabled.
11. Confirm completion / report issue.
12. Rate and review.

### 2.5 Worker flow

1. Register and submit profile/documents.
2. Admin verifies and approves.
3. Worker configures services and availability.
4. Worker goes online (instant-book eligibility).
5. Receives job offer with relevant details.
6. Accepts or declines before expiry.
7. Navigates to customer.
8. Arrival check/optional customer PIN.
9. Starts service.
10. Completes service with optional checklist/photo proof (policy and privacy dependent).
11. Sees earnings and settlement status.

---

## 3. Architecture Decisions

### 3.1 Recommended MVP architecture: modular monolith

Use Laravel 13 (or the supported Laravel version at implementation time) as one API/backend application. Separate domain modules in code and use queues for asynchronous work. Avoid microservices until deployment scale or team ownership justifies them.

### 3.2 Stack

| Layer                  | Recommended choice                  | Notes                                             |
| ---------------------- | ----------------------------------- | ------------------------------------------------- |
| Backend/API            | Laravel 13, PHP 8.3+                | Modular monolith                                  |
| Primary DB             | PostgreSQL 16+ or MySQL 8.4         | Choose one; avoid dual DB support in MVP          |
| ORM                    | Eloquent                            | Use transactional boundaries and constraints      |
| Cache/locks/geo/queues | Redis                               | Separate logical namespaces; monitor memory       |
| Queue                  | Laravel Queue with Redis            | Separate queue names by workload                  |
| Realtime               | Laravel Reverb + WebSockets         | Booking/offer/worker status events                |
| Admin                  | Filament                            | Ops-first screens and actions                     |
| Customer web           | Nuxt 4 or Flutter app               | Shared API contract                               |
| Worker app             | Flutter                             | Background location permissions carefully managed |
| Push                   | Firebase Cloud Messaging            | Push is not a source of truth                     |
| OTP                    | Local SMS provider abstraction      | Rate limits and abuse controls                    |
| Maps                   | Google Maps, Mapbox or OSM provider | Abstract provider behind interface                |
| Payments               | Local gateway + cash                | Gateway adapter abstraction                       |
| File storage           | S3-compatible storage               | KYC documents private                             |
| Observability          | Logs, metrics, error tracking       | Alert on dispatch/queue failures                  |

### 3.3 Logical architecture

```mermaid
flowchart TD
    C[Customer App/Web] --> API[Laravel API]
    W[Worker App] --> API
    O[Filament Operations/Admin] --> API

    API --> AUTH[Identity & Access]
    API --> CAT[Catalog & Pricing]
    API --> BOOK[Booking]
    API --> AV[Availability]
    API --> DISP[Dispatch]
    API --> PAY[Payment]
    API --> FIN[Worker Earnings & Payouts]
    API --> SUP[Support & Quality]

    BOOK --> DB[(Relational DB)]
    CAT --> DB
    AV --> DB
    DISP --> DB
    PAY --> DB
    FIN --> DB

    API --> REDIS[(Redis)]
    DISP --> REDIS
    AV --> REDIS
    API --> QUEUE[Redis Queue]
    QUEUE --> WORKERS[Queue Workers]
    WORKERS --> SMS[SMS/OTP]
    WORKERS --> PUSH[Push]
    WORKERS --> PAYG[Payment Gateway]
    API --> WS[Reverb]
    WS --> C
    WS --> W
```

### 3.4 Domain boundaries

- Identity & Access
- Customer & Addresses
- Worker & Verification
- Catalog & Service Areas
- Availability & Scheduling
- Booking
- Dispatch & Assignment
- Service Execution
- Payment & Refunds
- Worker Compensation & Shifts
- Earnings & Payouts
- Notifications
- Support & Disputes
- Reporting & Operations

These are code boundaries, not necessarily separate services or databases.

---

## 4. Data Model

Use relational data for the authoritative booking, availability, payment and assignment records. Redis provides ephemeral location, cache, locks and queues; it must not be the sole source of truth for bookings or money.

### 4.1 ERD (logical)

```mermaid
erDiagram
    USERS ||--o| CUSTOMER_PROFILES : has
    USERS ||--o| WORKER_PROFILES : has
    USERS ||--o{ USER_ADDRESSES : owns
    WORKER_DOCUMENT_TYPES ||--o{ WORKER_DOCUMENTS : defines
    WORKER_PROFILES ||--o{ WORKER_DOCUMENTS : submits
    WORKER_PROFILES ||--o{ WORKER_SERVICES : qualified
    SERVICES ||--o{ WORKER_SERVICES : offered
    SERVICE_CATEGORIES ||--o{ SERVICES : contains
    SERVICES ||--o{ SERVICE_PACKAGES : has
    SERVICE_PACKAGES ||--o{ PACKAGE_ADDONS : includes
    ADDONS ||--o{ PACKAGE_ADDONS : configurable
    SERVICE_ZONES ||--o{ ZONE_SERVICE_RULES : configures
    SERVICES ||--o{ ZONE_SERVICE_RULES : covered

    USERS ||--o{ BOOKINGS : customer
    USER_ADDRESSES ||--o{ BOOKINGS : address
    SERVICE_ZONES ||--o{ BOOKINGS : zone
    BOOKINGS ||--o{ BOOKING_ITEMS : contains
    SERVICE_PACKAGES ||--o{ BOOKING_ITEMS : selected
    BOOKINGS ||--o{ BOOKING_ASSIGNMENTS : attempts
    WORKER_PROFILES ||--o{ BOOKING_ASSIGNMENTS : receives
    BOOKINGS ||--o{ BOOKING_STATUS_HISTORY : transitions
    BOOKINGS ||--o{ SERVICE_EXECUTIONS : executed
    BOOKINGS ||--o{ PAYMENTS : payment
    PAYMENTS ||--o{ PAYMENT_ATTEMPTS : attempts
    PAYMENTS ||--o{ REFUNDS : refunded
    USERS ||--o{ CUSTOMER_WALLETS : owns
    CUSTOMER_WALLETS ||--o{ CUSTOMER_WALLET_TRANSACTIONS : records
    REFUNDS ||--o| CUSTOMER_WALLET_TRANSACTIONS : credits
    BOOKINGS ||--o{ BOOKING_ISSUES : issues

    WORKER_PROFILES ||--o{ WORKER_AVAILABILITY_RULES : rules
    WORKER_PROFILES ||--o{ WORKER_SHIFT_BLOCKS : blocks
    WORKER_PROFILES ||--o{ WORKER_COMPENSATION_PLAN_ASSIGNMENTS : assigned
    WORKER_COMPENSATION_PLANS ||--o{ WORKER_COMPENSATION_PLAN_ASSIGNMENTS : assigned_to
    WORKER_PROFILES ||--o{ WORKER_SHIFTS : works
    WORKER_COMPENSATION_PLANS ||--o{ WORKER_SHIFTS : governs
    WORKER_PROFILES ||--o{ WORKER_EARNINGS : accrues
    WORKER_EARNINGS ||--o{ WORKER_EARNING_ENTRIES : summarizes
    WORKER_SHIFTS ||--o{ WORKER_EARNING_ENTRIES : generates
    BOOKINGS ||--o{ WORKER_EARNING_ENTRIES : may_generate
    WORKER_EARNING_ENTRIES ||--o| PAYOUT_ITEMS : settled_by
    PAYOUT_PERIODS ||--o{ PAYOUTS : groups
    PAYOUTS ||--o{ PAYOUT_ITEMS : includes
    WORKER_PROFILES ||--o{ WORKER_PAYOUT_ACCOUNTS : configures
    WORKER_PROFILES ||--o{ PAYOUTS : receives
    BOOKINGS ||--o{ LEDGER_ENTRIES : financial
```

### 4.2 Table specifications

#### users

| Column                | Type               | Notes                    |
| --------------------- | ------------------ | ------------------------ |
| id                    | bigint/uuid        | Primary key              |
| phone                 | varchar            | Normalized, unique       |
| phone_verified_at     | timestamp nullable |                          |
| email                 | varchar nullable   | Unique when present      |
| password              | varchar nullable   | Depending on auth        |
| status                | enum               | active, blocked, deleted |
| created_at/updated_at | timestamps         |                          |

Avoid duplicating customer and worker identity credentials. Profiles attach to a user.

#### customer_profiles

- `id`
- `user_id` unique FK
- `display_name`
- `preferences` JSON (non-critical preferences only)
- timestamps

#### worker_profiles

- `id`
- `user_id` unique FK
- `worker_code` unique
- `display_name`
- `approval_status` (pending, approved, rejected, suspended)
- `availability_status` (offline, online, busy, paused) — operational state, not schedule truth
- `rating_average` decimal (cached aggregate)
- `rating_count`
- `home_zone_id` nullable
- `last_online_at`
- `approved_at`
- timestamps

#### worker_document_types

Master/configuration table defining which documents workers may or must submit. Admins can configure requirements without changing application code.

- `id`
- `name` (e.g., National ID, Police Clearance, Certificate)
- `slug` unique (stable identifier, e.g. `national_id`)
- `description` nullable
- `is_required` boolean
- `requires_expiry` boolean (whether an expiry date must be provided)
- `is_active` boolean (controls whether workers can submit this type)
- `sort_order` integer
- timestamps

#### worker_documents

One record per worker submission/document instance; a worker may submit updated versions over time.

- `id`
- `worker_id` FK
- `document_type_id` FK to `worker_document_types.id`
- `storage_path` (private storage; never expose public URLs)
- `document_number` nullable (store only when needed; restrict access)
- `issued_at` nullable
- `expires_at` nullable
- `status` (pending, approved, rejected, expired)
- `reviewed_by` nullable FK to admin/user identity
- `reviewed_at` nullable
- `rejection_reason` nullable
- timestamps

Recommended indexes/constraints: index (`worker_id`, `document_type_id`, `status`); foreign key on `document_type_id`; optionally enforce one current active submission per worker/type in application logic or with a DB-specific partial unique index. Keep documents private, access-controlled and retention-limited.

#### worker_services

- `worker_id`, `service_id`, `eligibility_status`, `approved_at`
- Unique constraint on (`worker_id`, `service_id`).

#### services

- `id`, `category_id`, `name`, `slug`, `description`
- `active`, `requires_skill`, `default_duration_minutes`
- `pricing_model` (fixed, duration, package)
- `min_duration_minutes`, `max_duration_minutes`
- `created_at`, `updated_at`

#### service_packages

- `id`, `service_id`, `name`, `duration_minutes`
- `base_price`, `currency`, `active`
- `worker_earning_rule_id` or versioned earning configuration
- `sort_order`

#### addons

- `id`, `name`, `description`, `price`, `active`, `duration_delta_minutes` (optional)
- If add-ons alter duration, duration must be included in scheduling conflict calculation.

#### service_zones

- `id`, `name`, `code`, `active`
- `geometry` or polygon representation (PostGIS recommended when available)
- `dispatch_radius_km` fallback
- `timezone`
- timestamps

#### zone_service_rules

- `zone_id`, `service_id`, `active`, `min_notice_minutes`
- `instant_enabled`, `scheduled_enabled`
- `capacity_limit` or operational settings
- Unique (`zone_id`, `service_id`)

#### user_addresses

- `id`, `user_id`, `label`, `address_text`
- `latitude`, `longitude`
- `place_id` nullable
- `zone_id` nullable
- `instructions` nullable
- `is_default`
- timestamps

#### bookings

- `id`, `booking_number` unique
- `customer_id`, `address_id`, `zone_id`
- `booking_type` (instant, scheduled)
- `scheduled_start_at`, `scheduled_end_at` nullable
- `service_start_at`, `service_end_at` nullable
- `status`
- `currency`, `subtotal`, `addon_total`, `discount_total`, `tax_total`, `total_amount`
- `pricing_snapshot` JSON
- `cancellation_reason_code`, `cancelled_by`, `cancelled_at`
- `payment_status` (unpaid, pending, paid, partially_refunded, refunded, failed)
- `version` integer (optimistic locking)
- timestamps

Use a snapshot of service/package/add-on names, durations, prices and policy at confirmation. Historical bookings must not change when catalog prices change.

#### booking_items

- `id`, `booking_id`, `service_id`, `package_id` nullable
- `item_type` (package, addon)
- `name_snapshot`, `duration_minutes`, `quantity`
- `unit_price`, `total_price`
- `metadata_snapshot` JSON

#### booking_assignments

- `id`, `booking_id`, `worker_id`
- `status` (offered, accepted, rejected, expired, cancelled, assigned, completed)
- `offer_round`, `offer_token` unique or idempotency key
- `offered_at`, `expires_at`, `responded_at`, `assigned_at`
- `rejection_reason` nullable
- `distance_meters` nullable
- `ranking_score` nullable
- `assignment_type` (automatic, manual)
- timestamps

Retain assignment rows for every offer/assignment attempt. Do not overwrite a single worker field and lose history.

#### booking_status_history

- `id`, `booking_id`, `from_status`, `to_status`
- `actor_type`, `actor_id`
- `reason_code`, `metadata`
- `created_at`

#### service_executions

- `id`, `booking_id`, `worker_id`
- `arrival_at`, `start_at`, `finish_at`
- `arrival_verification_method`
- `customer_pin_verified_at` nullable
- `checklist_snapshot` JSON nullable
- `proof_paths` JSON nullable
- timestamps

#### payments

- `id`, `booking_id`, `customer_id`
- `provider`, `provider_payment_id` nullable
- `status`, `amount`, `currency`
- `payment_method`
- `captured_at`, `failed_at`
- timestamps

#### payment_attempts

- `id`, `payment_id`, `provider`, `provider_reference`
- `status`, `request_snapshot`, `response_snapshot`
- `error_code`, `created_at`

Avoid storing sensitive card data. Use gateway tokens/hosted flows.

#### refunds

- `id`, `payment_id`, `booking_id`
- `provider_refund_id`, `amount`, `currency`
- `destination` (original_payment_method, customer_wallet)
- `customer_wallet_transaction_id` nullable FK (set when credited to wallet)
- `reason_code`, `status`, `requested_by`, `processed_at`
- timestamps

#### customer_wallets and customer_wallet_transactions

A customer wallet is a stored-value balance that can receive approved refunds and, if enabled later, promotional credits. Keep it separate from worker earnings and worker payout accounts.

- `customer_wallets`: `id`, `customer_id` FK to `users.id`, `currency` (ISO 4217), `balance` (cached decimal/money amount), `status` (active, frozen, closed), timestamps. Add a unique constraint on (`customer_id`, `currency`) so each customer has at most one wallet per currency.
- `customer_wallet_transactions`: `id`, `customer_wallet_id` FK, `refund_id` FK nullable, `type` (credit, debit, adjustment), `status` (pending, posted, failed, reversed), `amount`, `currency`, `balance_before`, `balance_after`, `source_type`, `source_id`, `description`, `idempotency_key` unique, `created_by` nullable, `posted_at` nullable, timestamps.
- A refund credited to the wallet must create a posted `credit` transaction linked to its `refund_id`. Enforce one wallet-credit transaction per refund unless the refund model explicitly supports multiple allocation lines.
- Wallet spending creates a `debit` transaction. Never directly overwrite the balance from a controller; update the cached balance and insert the transaction in the same database transaction while locking the wallet row (`SELECT ... FOR UPDATE`).
- Treat `balance` as a cached projection. The immutable posted transaction history is the audit trail. Corrections use compensating `adjustment`/reversal transactions, never edits or deletes of posted transactions.
- Wallets are currency-specific. Do not combine NPR, USD or other currencies in one balance. Do not allow a negative balance unless an explicit credit policy is designed.
- Freeze wallet spending when a wallet is frozen, but preserve the ability for finance/admin roles to investigate and reconcile it. Audit manual adjustments with actor and reason.

#### worker_compensation_plans

Defines how a worker earns money. Plans are versioned/effective-dated configuration; they are not payout transactions.

- `id`, `name`, `code`, `version` (unique together with `code`)
- `pay_model` (`hourly`, `per_booking`, `per_shift`, `hybrid`)
- `currency` (ISO 4217)
- `hourly_rate` nullable, `shift_rate` nullable, `booking_fixed_rate` nullable, `worker_booking_percentage_rate` nullable
- `rules` JSON for explicit, validated plan options (e.g. minimum eligible shift minutes, booking incentive calculation, attendance bonus criteria)
- `effective_from`, `effective_until` nullable
- `status` (`draft`, `active`, `inactive`, `archived`)
- `created_by`, timestamps

Do not mutate a plan version after it has been used to calculate earnings. Publish a new version with a new effective date. Store a calculation snapshot and plan version on each earning entry so historical pay is reproducible. Validate that fields required by the selected `pay_model` are present; do not rely on arbitrary unvalidated JSON as the only rate definition.

#### worker_compensation_plan_assignments

Assigns a specific effective-dated plan to a worker.

- `id`, `worker_id` FK, `compensation_plan_id` FK
- `effective_from`, `effective_until` nullable
- `assigned_by` nullable FK, `assignment_reason` nullable
- timestamps

Prevent overlapping active assignments for the same worker and compensation scope. When a plan changes, end the previous assignment and create a new one; do not rewrite historical assignments. If the product later supports different plans by service/zone, add those scope keys explicitly and include them in the overlap constraint.

#### worker_shifts

Represents a planned work shift and the worker's actual attendance. This is distinct from `worker_shift_blocks`, which represents breaks, leave or unavailable periods.

- `id`, `worker_id` FK, `compensation_plan_id` FK, `zone_id` nullable FK
- `scheduled_start_at`, `scheduled_end_at`
- `checked_in_at` nullable, `checked_out_at` nullable
- `eligible_minutes` (calculated server-side; do not trust a client-submitted duration)
- `status` (`scheduled`, `checked_in`, `in_progress`, `completed`, `missed`, `cancelled`, `disputed`)
- `attendance_source`, `attendance_metadata` JSON nullable
- `approved_by` nullable FK, `approved_at` nullable
- timestamps

Store timestamps in UTC and use the zone/market timezone when interpreting schedules and payroll periods. Define grace periods, early/late arrival, breaks and missed-shift policy explicitly. A shift-based guarantee may pay eligible scheduled time even when the platform has no bookings, but only if the assigned compensation plan and worker agreement permit it. Do not infer payable time from online status or GPS pings alone.

#### worker_earnings

A daily earning statement/summary for one worker, earning date and currency. This is a query-friendly aggregate; the child `worker_earning_entries` are the authoritative earning components.

- `id`, `worker_id` FK, `earning_date`, `currency`
- `gross_amount`, `deduction_amount`, `net_amount`, `available_amount`, `held_amount`, `paid_amount`
- `status` (`draft`, `calculated`, `available`, `held`, `partially_paid`, `paid`, `reversed`)
- `calculated_at`, `calculation_snapshot` JSON nullable
- timestamps

Add a unique constraint on (`worker_id`, `earning_date`, `currency`). Calculate `gross_amount` as the sum of credit entries, `deduction_amount` as the sum of debit entries, and `net_amount` as gross minus deductions. Derive available/held/paid amounts from the component entry statuses. Recalculate only while the statement is in an editable pre-final state. After publication, financial corrections must be compensating entries; do not edit posted earning entries or silently rewrite a settled statement. Aggregate amounts can be rebuilt from the immutable entry rows for reconciliation.

#### worker_earning_entries

Immutable, individually traceable earning components. This table is the payable source for payout items; it supports mixed hourly/shift pay, booking pay, incentives and approved adjustments.

- `id`, `worker_earning_id` FK, `worker_id` FK
- `booking_id` nullable FK, `worker_shift_id` nullable FK, `compensation_plan_id` nullable FK
- `entry_type` (`hourly_base`, `shift_base`, `booking_base`, `booking_incentive`, `attendance_bonus`, `joining_bonus`, `referral_bonus`, `adjustment`, `deduction`, `reversal`)
- `direction` (`credit`, `debit`), `amount` (positive amount), `currency`
- `source_type`, `source_id` nullable (for an auditable originating record)
- `earning_date`, `eligible_at`, `available_at` nullable
- `status` (`pending`, `available`, `held`, `reserved`, `paid`, `reversed`)
- `policy_snapshot` JSON, `idempotency_key` unique
- `reverses_entry_id` nullable self-FK, `created_by` nullable FK, timestamps

Use a positive `amount` with an explicit `direction`; never encode a deduction as an ambiguous negative number. Every entry must have a stable idempotency key based on its source event and calculation type. Reversals reference the original entry and create a new row with the opposite direction; mark the original row `reversed` only when the reversal has taken effect. A row may reference a booking, a shift or an approved adjustment; validate source combinations so unrelated sources cannot be attached accidentally. Only `available` entries may be reserved for payout.

A booking completion can create a booking-based earning entry. A qualifying shift can create a shift/hourly-base entry even if the worker received few or no bookings. Incentives are separate entries with their own rule snapshot. Avoid generating the same base payment from both booking completion and shift calculation.

#### worker_payout_accounts

Stores a worker's verified destination for receiving payouts. Keep payout destination data separate from payout transactions.

- `id`, `worker_id` FK
- `method` (bank_transfer, mobile_wallet, cash/manual, or provider-specific method)
- `currency` (ISO 4217; required when the destination is currency-specific)
- `provider` nullable (gateway/bank integration identifier)
- `account_holder_name`
- `account_identifier_encrypted` (encrypted account number, wallet number, or provider token; never store credentials/PINs)
- `bank_name` nullable, `branch_name` nullable, `metadata` JSON nullable (non-sensitive provider metadata only)
- `status` (pending_verification, verified, rejected, disabled)
- `is_default` boolean
- `verified_at`, `verified_by` nullable, `rejection_reason` nullable
- timestamps

Only expose masked account identifiers in worker/admin interfaces. Restrict access to full payout destination data and audit every view/change. A worker may have multiple destinations but only one active default per applicable currency/method policy.

#### payout_periods

Represents a platform settlement window (for example, a monthly period); it groups individual worker payouts.

- `id`, `period_code` unique, `period_type` (`weekly`, `biweekly`, `monthly`, `custom`)
- `starts_at`, `ends_at`, `scheduled_pay_at`
- `currency` (ISO 4217; required, one currency per period in the MVP)
- `status` (`open`, `calculating`, `review`, `approved`, `processing`, `partially_paid`, `completed`, `failed`, `cancelled`)
- `settings_snapshot` JSON, `calculated_at` nullable, `approved_at` nullable, `approved_by` nullable FK, `closed_at` nullable
- timestamps

A payout period is a settlement container, not an earning record. For the MVP, use one currency per period. Do not close a period while unresolved worker earnings, payout failures or reconciliation exceptions remain unless a finance operator explicitly records the exception.

#### payouts and payout_items

`payouts` is one worker's actual transfer for a payout period. It is not the place to store payout configuration.

- `payouts`: `id`, `payout_number` unique, `payout_period_id` nullable FK, `worker_id` FK, `worker_payout_account_id` FK nullable, `method`, `provider`, `provider_payout_id` nullable, `gross_earning_amount` (credit earning entries), `deduction_amount` (debit earning entries), `currency`, `fee_amount`, `net_amount` (amount actually transferred; calculated as gross earnings minus permitted deductions and payout fees), `status` (`draft`, `pending`, `processing`, `paid`, `failed`, `cancelled`, `reversed`), `failure_code` nullable, `failure_reason` nullable, `idempotency_key` unique, `requested_at`, `processed_at` nullable, `paid_at` nullable, `created_by` nullable, timestamps.
- `payout_items`: `id`, `payout_id` FK, `worker_earning_entry_id` FK, `direction` (copied from the earning entry: credit/debit), `amount` (positive amount), timestamps. Payout total is the sum of credits minus debits, then minus any payout fee.
- For the initial release, settle each earning entry in full and add a unique constraint on `payout_items.worker_earning_entry_id`. If partial settlement is later required, replace this with an allocation model that enforces the cumulative allocated amount never exceeds the entry amount.
- Reserve eligible earning entries transactionally when payout items are created. Failed/cancelled payouts must release or retain the reservation according to a deterministic retry policy; never include a reserved/paid entry in a second payout.
- Use one payout per worker, payout period and currency for the MVP (unique constraint), unless a documented provider/settlement requirement needs multiple transfers. A retry should resume/reconcile the existing payout rather than blindly create another.
- Store provider request/response references with sensitive values redacted. Reconcile asynchronous provider webhooks before marking a payout paid.

#### payout_reconciliations (recommended when provider automation is added)

- `id`, `payout_id` FK, `provider_reference`, `status`, `reconciled_at`, `response_snapshot` JSON with secrets redacted, timestamps.
- Preserve reconciliation attempts; do not overwrite the original payout transaction.

#### ledger_entries

Append-only accounting-style movements:

- `id`, `booking_id`, `payment_id` nullable, `worker_id` nullable
- `account_code`, `entry_type`
- `amount`, `currency`
- `direction` (credit/debit)
- `reference_type`, `reference_id`
- `idempotency_key` unique
- `created_at`

Ledger entries should be immutable; corrections are compensating entries.

#### worker_availability_rules

- `id`, `worker_id`, `weekday`, `start_time`, `end_time`, `timezone`, `active`

#### worker_shift_blocks

- `id`, `worker_id`, `start_at`, `end_at`
- `block_type` (break, leave, unavailable)
- `approved_by` nullable

#### worker_location_history (optional)

Store only when operationally and legally justified; define retention and access. Current location can live in Redis. Do not retain precise location indefinitely by default.

#### booking_issues

- `id`, `booking_id`, `customer_id`, `worker_id` nullable
- `issue_type`, `description`, `status`, `resolution`, `resolved_by`, timestamps

### 4.2.1 Status and enum definitions (Laravel)

Use PHP backed enums under `app/Enums`. These enums are the canonical definitions for status-like fields; use Eloquent enum casts and validate API inputs against the enum. Prefer storing stable string values in the database. Do not use one generic `Status` enum for unrelated workflows.

| Enum                             | Column/table                                      | Values                                                                                                                                                         |
| -------------------------------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `UserStatus`                     | `users.status`                                    | `active`, `blocked`, `deleted`                                                                                                                                 |
| `WorkerApprovalStatus`           | `worker_profiles.approval_status`                 | `pending`, `approved`, `rejected`, `suspended`                                                                                                                 |
| `WorkerAvailabilityStatus`       | `worker_profiles.availability_status`             | `offline`, `online`, `busy`, `paused`                                                                                                                          |
| `WorkerDocumentStatus`           | `worker_documents.status`                         | `pending`, `approved`, `rejected`, `expired`                                                                                                                   |
| `WorkerServiceEligibilityStatus` | `worker_services.eligibility_status`              | `pending`, `approved`, `rejected`, `suspended`                                                                                                                 |
| `BookingType`                    | `bookings.booking_type`                           | `instant`, `scheduled`                                                                                                                                         |
| `BookingStatus`                  | `bookings.status`                                 | `pending`, `searching`, `assigned`, `accepted`, `arriving`, `arrived`, `in_progress`, `completed`, `cancelled`, `failed`, `disputed`                           |
| `BookingAssignmentStatus`        | `booking_assignments.status`                      | `offered`, `accepted`, `rejected`, `expired`, `cancelled`, `assigned`, `completed`                                                                             |
| `AssignmentType`                 | `booking_assignments.assignment_type`             | `automatic`, `manual`                                                                                                                                          |
| `BookingItemType`                | `booking_items.item_type`                         | `package`, `addon`                                                                                                                                             |
| `PricingModel`                   | `services.pricing_model`                          | `fixed`, `duration`, `package`                                                                                                                                 |
| `PaymentStatus`                  | `bookings.payment_status`                         | `unpaid`, `pending`, `paid`, `partially_refunded`, `refunded`, `failed`                                                                                        |
| `PaymentRecordStatus`            | `payments.status`                                 | `pending`, `authorized`, `captured`, `failed`, `cancelled`, `partially_refunded`, `refunded`                                                                   |
| `PaymentAttemptStatus`           | `payment_attempts.status`                         | `pending`, `succeeded`, `failed`, `cancelled`                                                                                                                  |
| `RefundStatus`                   | `refunds.status`                                  | `pending`, `processing`, `succeeded`, `failed`, `cancelled`                                                                                                    |
| `CustomerWalletStatus`           | `customer_wallets.status`                         | `active`, `frozen`, `closed`                                                                                                                                   |
| `WalletTransactionType`          | `customer_wallet_transactions.type`               | `credit`, `debit`, `adjustment`                                                                                                                                |
| `WalletTransactionStatus`        | `customer_wallet_transactions.status`             | `pending`, `posted`, `failed`, `reversed`                                                                                                                      |
| `WorkerCompensationPayModel`     | `worker_compensation_plans.pay_model`             | `hourly`, `per_booking`, `per_shift`, `hybrid`                                                                                                                 |
| `WorkerCompensationPlanStatus`   | `worker_compensation_plans.status`                | `draft`, `active`, `inactive`, `archived`                                                                                                                      |
| `WorkerShiftStatus`              | `worker_shifts.status`                            | `scheduled`, `checked_in`, `in_progress`, `completed`, `missed`, `cancelled`, `disputed`                                                                       |
| `WorkerEarningStatementStatus`   | `worker_earnings.status`                          | `draft`, `calculated`, `available`, `held`, `partially_paid`, `paid`, `reversed`                                                                               |
| `WorkerEarningEntryType`         | `worker_earning_entries.entry_type`               | `hourly_base`, `shift_base`, `booking_base`, `booking_incentive`, `attendance_bonus`, `joining_bonus`, `referral_bonus`, `adjustment`, `deduction`, `reversal` |
| `WorkerEarningEntryStatus`       | `worker_earning_entries.status`                   | `pending`, `available`, `held`, `reserved`, `paid`, `reversed`                                                                                                 |
| `PayoutPeriodType`               | `payout_periods.period_type`                      | `weekly`, `biweekly`, `monthly`, `custom`                                                                                                                      |
| `PayoutPeriodStatus`             | `payout_periods.status`                           | `open`, `calculating`, `review`, `approved`, `processing`, `partially_paid`, `completed`, `failed`, `cancelled`                                                |
| `PayoutMethod`                   | `worker_payout_accounts.method`, `payouts.method` | `bank_transfer`, `mobile_wallet`, `cash_manual`, `provider_transfer`                                                                                           |
| `EarningDirection`               | `worker_earning_entries.direction`                | `credit`, `debit`                                                                                                                                              |
| `PayoutStatus`                   | `payouts.status`                                  | `draft`, `pending`, `processing`, `paid`, `failed`, `cancelled`, `reversed`                                                                                    |
| `ShiftBlockType`                 | `worker_shift_blocks.block_type`                  | `break`, `leave`, `unavailable`                                                                                                                                |
| `BookingIssueStatus`             | `booking_issues.status`                           | `open`, `in_review`, `resolved`, `rejected`, `closed`                                                                                                          |
| `BookingIssueType`               | `booking_issues.issue_type`                       | `late_arrival`, `worker_no_show`, `customer_no_show`, `service_quality`, `damage`, `safety`, `payment`, `other`                                                |
| `LedgerDirection`                | `ledger_entries.direction`                        | `credit`, `debit`                                                                                                                                              |

**Worker compensation enum and configuration notes:**

- Pay models and lifecycle states are code-controlled PHP enums; hourly/shift/booking rates and incentive conditions are business configuration stored in versioned compensation plans.
- Do not create one enum case per service, bonus campaign, bank, wallet provider or city. Those are configurable records or provider keys, not stable application states.
- `WorkerEarningStatementStatus` is an aggregate status; individual availability/reservation/payment state belongs to `worker_earning_entries`.
- A payout period can be `completed` while individual payouts have failed only if failed payouts are explicitly carried forward or handled as exceptions; otherwise keep the period `partially_paid` or `failed`.
- Keep `WorkerShiftStatus` separate from worker online availability and from `ShiftBlockType`.

**Worker-document configuration notes:**

- Use `worker_document_types` as a configurable catalogue, not a PHP enum: document requirements can differ by market and change through the admin dashboard.
- Use `worker_documents.document_type_id` as the foreign key (not a free-text `document_type` column).
- Seed initial document types through a seeder; keep the catalogue editable in Filament. Deactivating a type should prevent new submissions without deleting historical worker documents.
- Validate `expires_at` conditionally when the linked type has `requires_expiry = true`; require a submission for active required types during onboarding.
- Avoid hard-deleting document types that have submissions; deactivate them instead.

**Implementation notes:**

- Treat enum values as API/database contracts; changing or removing values requires a migration and compatibility plan.
- Prefer enum casts in Eloquent models (e.g. `protected function casts(): array`) and `Rule::enum(...)` in validation.
- Status transition logic belongs in domain/service classes, not in enum methods alone or controllers.
- If statuses need frequent administrator-defined customization, use a lookup table instead of a PHP enum.
- `disputed` is an optional booking status; an issue/dispute record is generally a better source of dispute lifecycle details.
- `PaymentStatus` on a booking is an aggregate summary. Payment records and refunds have their own lifecycles; keep them distinct.
- Avoid database native enum types if deployment flexibility and cross-database portability are priorities; use string columns with application-level enum validation. If native enums are selected, migrations must handle enum changes explicitly.

#### Example enum

```php
<?php

namespace App\Enums;

enum BookingStatus: string
{
    case PENDING = 'pending';
    case SEARCHING = 'searching';
    case ASSIGNED = 'assigned';
    case ACCEPTED = 'accepted';
    case ARRIVING = 'arriving';
    case ARRIVED = 'arrived';
    case IN_PROGRESS = 'in_progress';
    case COMPLETED = 'completed';
    case CANCELLED = 'cancelled';
    case FAILED = 'failed';
    case DISPUTED = 'disputed';
}
```

#### Example Eloquent cast and validation

```php
// Booking model
protected function casts(): array
{
    return [
        'status' => \App\Enums\BookingStatus::class,
        'booking_type' => \App\Enums\BookingType::class,
        'payment_status' => \App\Enums\PaymentStatus::class,
    ];
}

// Form Request validation
'booking_status' => [\Illuminate\Validation\Rules\Enum::class, \App\Enums\BookingStatus::class],
```

### 4.3 Important constraints

- Unique normalized phone number.
- Unique booking number.
- Unique offer token/idempotency key.
- Assignment uniqueness and conflict controls.
- Foreign keys for customer, address, worker, booking.
- Money uses decimal or integer minor units, not floating point.
- All timestamps stored in UTC; zone/worker/customer timezone used for display and schedule rules.
- Soft deletes only where audit/history requirements allow; do not soft-delete financial or assignment history.
- Add indexes on booking status/time, zone/status, worker/status, scheduled ranges, and customer history.

### 4.4 Scheduled conflict protection

For scheduled services, a worker must not receive overlapping accepted/assigned jobs. Options:

- PostgreSQL exclusion constraint over a time range (best when using PostgreSQL and suitable schema).
- Transactional conflict query with locking and an appropriate isolation strategy.
- Reservation/slot model with unique capacity rows.
- Redis lock as an additional coordination layer, not sole integrity enforcement.

For MySQL, carefully implement transaction-level locking and conflict rechecks; consider a worker-slot reservation table with unique keys for discretized slots if exact range constraints are impractical.

---

### 4.5 Backend table gap review and recommended additions

The existing schema covers the core booking, worker, dispatch, payment, customer-wallet, worker-earning and payout flows. The following supporting tables should be considered before implementation. They are deliberately separated into MVP foundations and later features; do not create every optional table simply because it appears here.

#### 4.5.1 Recommended for the MVP

##### otp_challenges

Use this table when OTP verification must be auditable and rate-limited across login, registration and phone changes.

- `id`
- `user_id` nullable FK (null before an account exists)
- `phone` (normalized E.164)
- `purpose` (login, registration, phone_change, account_recovery)
- `code_hash` (never store the plaintext OTP)
- `expires_at`, `consumed_at` nullable
- `attempt_count`, `max_attempts`
- `provider`, `provider_reference` nullable
- `status` (pending, verified, expired, locked, failed)
- `ip_address` and `requested_at` where privacy policy permits
- timestamps

Index (`phone`, `purpose`, `status`, `expires_at`). Enforce resend cooldown and attempt limits using both database state and Redis rate limits. A challenge may be consumed only once. Do not log OTP values.

##### user_devices

Store push-notification device registrations separately from user profiles.

- `id`, `user_id` FK
- `platform` (ios, android, web)
- `push_token` (encrypted where appropriate; never expose in API responses)
- `device_id` nullable, `app_version` nullable
- `last_seen_at`, `revoked_at` nullable
- timestamps

Index `user_id`; ensure active tokens are unique according to provider/platform constraints. Revoke tokens when FCM reports them invalid. One user can have multiple devices.

##### notification_deliveries

Laravel's notifications table may be used for database notifications, but it does not by itself provide a complete provider delivery/retry audit for push and SMS. Add a delivery/outbox record if delivery visibility is required.

- `id`, `user_id` nullable FK
- `notifiable_type`, `notifiable_id` nullable (only if polymorphic recipients are required)
- `channel` (push, sms, email, database)
- `event_key`, `template_key`, `locale`
- `destination_masked` (do not store unnecessary raw phone/token data)
- `payload_snapshot` JSON (redacted)
- `status` (queued, processing, sent, delivered, failed, cancelled)
- `provider`, `provider_message_id` nullable
- `attempt_count`, `last_error` nullable
- `scheduled_at`, `sent_at`, `delivered_at` nullable
- timestamps

Use a unique event/delivery idempotency key to prevent duplicate sends. Keep provider callbacks/webhooks as the source of delivery confirmation where available. If Laravel's built-in notifications and queue metadata satisfy the MVP, defer this custom table rather than duplicating them.

##### booking_quotes

The quote endpoint already describes a short-lived quote identifier, but the core table list does not define its persistence. Persist quotes if clients need a stable quote ID, expiry, replay protection or audit trail.

- `id` (UUID/ULID public identifier)
- `customer_id` FK
- `address_id` FK nullable; store an address/zone snapshot if address changes must not alter the quote
- `zone_id`, `currency`
- `items_snapshot` JSON
- `pricing_snapshot` JSON (all line items, taxes, discounts, fees and policy versions)
- `subtotal`, `discount_total`, `tax_total`, `total_amount`
- `status` (valid, consumed, expired, invalidated)
- `expires_at`, `consumed_at` nullable
- `idempotency_key` nullable unique per customer
- timestamps

Booking creation must verify customer ownership, quote status and expiry, then consume the quote transactionally. The booking stores its own immutable pricing snapshot; it must not depend on the quote row remaining available forever.

##### customer_reviews

A `rating_average` on `worker_profiles` is only an aggregate; it does not preserve the underlying feedback.

- `id`, `booking_id` FK unique (one customer review per booking for the MVP)
- `customer_id` FK, `worker_id` FK
- `rating` smallint (validate the chosen scale, e.g. 1–5)
- `comment` nullable
- `is_visible` / moderation status
- `moderated_by` nullable FK, `moderated_at` nullable, `moderation_reason` nullable
- timestamps

Only allow reviews for eligible completed bookings and from the booking's customer. Keep worker response/reply as a later extension. Recalculate or asynchronously update worker rating aggregates from review records.

##### support_tickets and support_ticket_messages

`booking_issues` is useful for structured booking incidents, but it is not a full customer-support conversation. Keep it for operational issue classification and link it to a ticket where a support workflow is needed.

`support_tickets`:

- `id`, `ticket_number` unique
- `customer_id` nullable FK, `worker_id` nullable FK
- `booking_id` nullable FK
- `subject`, `category`, `priority`, `status`
- `assigned_to` nullable FK to staff user
- `first_response_at`, `resolved_at`, `closed_at` nullable
- timestamps

`support_ticket_messages`:

- `id`, `ticket_id` FK
- `sender_user_id` nullable FK; `sender_type` for system messages
- `message`, `attachments` JSON or a separate attachment table if files need independent access controls
- `is_internal_note` boolean
- timestamps

Restrict internal notes to staff. Store attachments in private object storage and authorize each download. Add a separate `support_ticket_attachments` table only if per-file metadata, scanning or retention controls are required.

##### webhook_events

Use a durable webhook inbox for payment and payout providers. This prevents duplicate provider callbacks from causing duplicate captures, refunds or payouts.

- `id`
- `provider`, `provider_event_id`
- `event_type`, `resource_reference` nullable
- `payload` JSON (redact secrets and sensitive personal/payment data)
- `signature_verified_at` nullable
- `status` (received, processing, processed, failed, ignored)
- `attempt_count`, `last_error` nullable
- `received_at`, `processed_at` nullable
- timestamps

Unique (`provider`, `provider_event_id`). Verify signatures before processing. Persist the event, return a timely response to the provider, and process it asynchronously with idempotent domain actions. Never trust a client redirect as proof of payment.

##### idempotency_records

Add a shared idempotency table only if idempotency is not already consistently implemented in each domain table. It is useful for booking creation and payment/refund/payout commands.

- `id`, `user_id` nullable FK
- `scope` (e.g. booking.create, payment.create)
- `idempotency_key`
- `request_hash`
- `response_status`, `response_body` JSON nullable
- `resource_type`, `resource_id` nullable
- `expires_at`, timestamps

Unique (`scope`, `user_id`, `idempotency_key`). Reject reuse of the same key with a different request hash. For money-moving operations, also retain domain-level unique constraints/idempotency keys; this table is not a substitute for them.

#### 4.5.2 Add when the related feature is enabled

##### promotions and promo_redemptions

The pricing section mentions promotions but no schema is defined. If promo codes are in the launch scope, add:

`promotions`: `id`, `name`, `code` nullable unique, `discount_type` (fixed, percentage), `discount_value`, `currency` nullable, `max_discount` nullable, `minimum_order_amount`, `starts_at`, `ends_at`, `usage_limit`, `per_customer_limit`, `is_active`, `rules` JSON, timestamps.

`promo_redemptions`: `id`, `promotion_id` FK, `customer_id` FK, `booking_id` FK, `discount_amount`, `currency`, `status` (reserved, applied, released, reversed), `redeemed_at`, timestamps. Add unique constraints to enforce the applicable per-customer/booking limits. If promotions are not part of MVP, omit both tables and remove promo-code UI/API until needed.

##### zone_operating_hours

If service zones have different operating hours, define `id`, `zone_id` FK, `weekday`, `opens_at`, `closes_at`, `is_closed`, `valid_from`/`valid_until` nullable, timestamps. Add `zone_closures` for exceptional holidays or one-off closures if required. Store timezone on the zone and interpret local operating hours in that timezone.

##### worker_time_off_requests

If workers request leave through the app rather than admins entering shift blocks directly, add `id`, `worker_id` FK, `starts_at`, `ends_at`, `type`, `reason` nullable, `status` (pending, approved, rejected, cancelled), `reviewed_by` nullable FK, `reviewed_at` nullable, timestamps. Approved requests should create or synchronize worker shift blocks in a transaction; do not maintain two independent sources of truth.

##### booking_reschedule_history

If rescheduling is supported, preserve each change: `id`, `booking_id` FK, `old_start_at`, `old_end_at`, `new_start_at`, `new_end_at`, `changed_by_type`, `changed_by_id`, `reason`, `fee_amount`, `currency`, `created_at`. Reschedule must revalidate zone hours, capacity, worker assignment and payment/fee rules.

##### cash_collections

If workers collect cash from customers, record cash custody and remittance explicitly: `id`, `booking_id` FK unique where one collection is expected, `worker_id` FK, `amount`, `currency`, `collected_at`, `status` (expected, collected, remitted, reconciled, disputed), `remitted_at` nullable, `reconciled_by` nullable FK, `reconciled_at` nullable, `difference_amount` nullable, `notes` nullable, timestamps. Link the collection to the relevant payment/ledger references. Do not treat a booking as paid merely because its payment method is cash.

##### invoices and invoice_lines

Add only after confirming local tax/invoicing obligations and whether invoices are issued to customers, workers or both. Suggested tables: `invoices` (`invoice_number`, party, booking/payment reference, issue/due dates, currency, subtotal, tax, total, status, immutable snapshot) and `invoice_lines` (description snapshot, quantity, unit price, tax rate, line total). Issued invoices should be immutable; corrections should use credit notes rather than editing issued documents.

#### 4.5.3 Separate payroll scope decision

This document lists full statutory payroll as a non-goal, but it does include operational shift attendance and configurable worker compensation. `worker_earnings` and `payouts` can represent per-booking, hourly, per-shift or hybrid contractor/worker compensation and periodic settlement; they are not, by themselves, a complete statutory salary/payroll system.

If the business employs maids and must calculate salary, attendance, leave, overtime, advances and deductions, design a separate payroll module with at least:

- `worker_employment_terms` (worker, employment type, salary basis, base pay, effective dates, currency, approval/audit fields)
- `worker_attendance` only if statutory payroll needs attendance semantics that cannot be represented by `worker_shifts`; avoid duplicating the same check-in/check-out data.
- `worker_leave_requests` (worker, leave type, date range, approval status; can share a general leave model only if policy is identical)
- `payroll_periods` (period start/end, status, lock/finalize timestamps)
- `payroll_runs` (period, run number, status, totals, prepared/approved by)
- `payroll_items` (worker, gross, allowances, overtime, deductions, net, calculation snapshot)
- `payroll_adjustments` (worker, amount, type, reason, effective period, approval)
- `worker_advances` and `worker_advance_repayments` if salary advances are supported
- `payslips` or immutable payslip snapshots if workers need downloadable statements

Do not reuse `worker_earnings` as the complete salary payroll ledger. Decide whether workers are employees, contractors paid per completed booking/shift, or a mixture; legal classification, minimum wage, overtime, statutory deductions, tax treatment and payslip obligations can change the schema and payout rules. Operational `worker_shifts` may be reused as an attendance source only after mapping it to the applicable legal payroll rules.

### 4.6 ERD and schema consistency fixes

Before migrations are generated, update the logical ERD so it explicitly includes relationships already described in table specifications:

- `WORKER_DOCUMENT_TYPES ||--o{ WORKER_DOCUMENTS` (the document-type FK is already specified but was missing from the ERD).
- `PROMOTIONS ||--o{ PROMO_REDEMPTIONS` and `BOOKINGS ||--o{ PROMO_REDEMPTIONS` if promotions are enabled.
- `CUSTOMER_REVIEWS` belongs to one booking, one customer and one worker.
- `SUPPORT_TICKETS` may reference a booking/customer/worker and has many messages.
- `USER_DEVICES` and `NOTIFICATION_DELIVERIES` belong to users where applicable.
- `WEBHOOK_EVENTS` and `IDEMPOTENCY_RECORDS` are integration/reliability records and should be shown as such, not forced into the booking ERD if it makes the diagram unreadable.
- `PAYOUTS` and `PAYOUT_ITEMS`, `WORKER_PAYOUT_ACCOUNTS`, wallet transactions and ledger entries should be drawn with their explicit foreign-key relationships.

Also resolve these schema details before coding:

1. Standardize worker foreign keys: table specifications use `worker_id`, while the ERD uses `WORKER_PROFILES`; decide whether `worker_id` references `worker_profiles.id` and apply consistently.
2. Add `currency` to `worker_payout_accounts` so destination eligibility is explicit where accounts are currency-specific.
3. Ensure `refunds` identifies the refund destination (`original_payment_method` or `customer_wallet`) and, for wallet refunds, references the wallet transaction; do not infer destination from status.
4. Ensure wallet debit transactions can reference the booking/payment that consumed the balance, not only refunds.
5. Clarify whether `payments` represents each tender/charge or one aggregate booking payment. If split tender (wallet + gateway/cash) is allowed, model payment allocations explicitly rather than overloading one row.
6. Add `created_by`/actor fields and audit events to manual financial adjustments and admin overrides.
7. Use consistent names (`booking_status_history` vs `booking_status_histories`, `worker_availability_rules` vs other variants) across migrations, models, APIs and ERD.
8. Add explicit unique/index/FK constraints for every relationship and idempotency requirement; nullable polymorphic references must be validated in application code.

## 5. Booking State Machine and Invariants

### 5.1 Booking statuses

- `pending`: created, not yet dispatched.
- `searching`: dispatch attempts in progress.
- `assigned`: worker assignment confirmed.
- `accepted`: worker accepted (if assignment confirmation and acceptance are separate in your UX).
- `arriving`: worker travelling to service address.
- `arrived`: worker arrived.
- `in_progress`: service started.
- `completed`: service finished.
- `cancelled`: cancelled under policy.
- `failed`: unable to fulfil.
- `disputed`: issue escalated (prefer issue record and separate booking status only if operationally necessary).

Avoid overloading status. Payment status, assignment status and issue status are separate dimensions.

### 5.2 Allowed transitions

| From        | To          | Actor / condition                             |
| ----------- | ----------- | --------------------------------------------- |
| pending     | searching   | System                                        |
| pending     | cancelled   | Customer/admin                                |
| searching   | assigned    | System/admin after assignment lock            |
| searching   | failed      | Dispatch exhausted                            |
| searching   | cancelled   | Customer/admin                                |
| assigned    | accepted    | Worker or system-confirmed acceptance         |
| assigned    | cancelled   | Policy/admin                                  |
| accepted    | arriving    | Worker                                        |
| accepted    | cancelled   | Policy/admin                                  |
| arriving    | arrived     | Worker with verification rules                |
| arriving    | cancelled   | Policy/admin                                  |
| arrived     | in_progress | Worker                                        |
| arrived     | cancelled   | Policy/admin                                  |
| in_progress | completed   | Worker with completion checks                 |
| in_progress | issue_open  | Issue workflow, not necessarily booking state |
| completed   | disputed    | Admin, if state model requires                |

### 5.3 Invariants

1. Booking has at most one active worker assignment.
2. A worker has no overlapping active/scheduled assignments.
3. An expired offer cannot be accepted.
4. Offer acceptance must be idempotent.
5. Customer cancellation and worker acceptance racing must resolve consistently.
6. A service cannot start before valid arrival/start checks.
7. Completion cannot trigger duplicate earning/payment entries.
8. A booking price snapshot is immutable after confirmation except authorized adjustment.
9. State transitions are validated server-side.
10. Every material transition records actor, timestamp and reason.

### 5.4 Concurrency handling

Use database transactions and locks for final assignment. Redis locks may reduce contention but database integrity remains authoritative.

Example pseudo-flow:

```text
acceptOffer(booking, worker, offerToken):
  validate offer token and expiry
  begin transaction
  lock booking row
  lock worker row
  re-read assignment and worker eligibility
  verify booking is searching and offer is valid
  verify worker has no conflicting assignment
  mark assignment accepted/confirmed
  set booking assigned/accepted
  append status history
  commit
  publish event after commit
```

Use idempotency keys for client retries and webhook processing. Dispatch workers should be safe to retry.

---

## 6. Dispatch Algorithm

### 6.1 Inputs

- Booking service/package and duration.
- Customer coordinate and zone.
- Instant or scheduled booking.
- Worker status and freshness of location.
- Worker approved service capabilities.
- Worker schedule and active assignment.
- Worker reliability/quality metrics.
- Dispatch radius and policy settings.
- Worker offer cooldowns / previous declines.

### 6.2 Eligibility filter

A worker candidate must:

1. Be approved and not suspended.
2. Be online and location fresh for instant dispatch (configurable).
3. Be eligible for selected service.
4. Be in an active service zone.
5. Have no conflicting active assignment.
6. Have no conflicting scheduled booking.
7. Not be on leave/break.
8. Be within dispatch radius.
9. Not have already declined/expired the same booking in the current round (unless retry policy allows).
10. Satisfy any skill, safety or equipment requirements.

### 6.3 Candidate search

1. Query Redis GEO index for nearby worker IDs.
2. Apply freshness/zone/status checks.
3. Batch-fetch candidate records from DB.
4. Validate service eligibility and scheduling conflicts.
5. Calculate distance/travel estimate.
6. Rank eligible candidates.

Redis location data is a candidate-search aid; revalidate eligibility against authoritative data before assignment.

### 6.4 Ranking score

A configurable weighted score (example, tune from measured data):

```text
score =
  0.40 * proximity_score +
  0.20 * reliability_score +
  0.15 * rating_score +
  0.15 * acceptance_score +
  0.10 * workload_fairness_score
```

Scores normalized to 0–1. Do not use rating as a proxy for protected traits. Avoid opaque discriminatory criteria. Include a fairness rule to prevent repeatedly assigning the same workers while others are idle.

### 6.5 Offer strategy

MVP: sequential offers, optionally small batches of two candidates only after race controls are reliable.

Sequential flow:

1. Booking moves to `searching`.
2. Candidate set is generated and ranked.
3. Dispatch offers to top candidate.
4. Create `booking_assignments` offer row with token and expiry.
5. Push offer to worker and deliver realtime offer if connected.
6. Worker accepts/declines or offer expires.
7. On accept, execute atomic assignment.
8. On decline/expiry, try next candidate.
9. If candidates exhausted, expand radius/refresh candidates.
10. After configured rounds, fail booking and alert operations.

### 6.6 Offer timing and radius

Illustrative initial configuration (test operationally):

- Offer timeout: 20 seconds.
- Round 1 radius: 2 km.
- Round 2 radius: 4 km.
- Round 3 radius: 6 km.
- Maximum dispatch rounds: 3.
- Cooldown: avoid repeatedly offering same worker in same booking attempt.

Do not hard-code these values. Store in zone/service dispatch settings. Use travel time, road network and local worker density to tune radius and timeouts.

### 6.7 Simultaneous offers

If offering to multiple workers:

- Use a unique offer token.
- Maintain booking-level lock/state.
- Acceptance endpoint locks booking and worker.
- Only one acceptance can win.
- Losers receive offer-expired/reassigned status.
- Notify losing workers that the booking is no longer available.
- Ensure the transaction rolls back on conflict.
- Never assume client-side disabling prevents races.

### 6.8 Dispatch pseudo-code

```text
dispatch(booking_id):
  booking = load booking
  if booking not dispatchable: return

  candidates = find_eligible_workers(booking)
  candidates = rank(candidates)

  for candidate in candidates:
    offer = create_offer(booking, candidate, expiry)
    send_offer(candidate, offer)

    response = wait_or_process_response(offer)
    if response == ACCEPT:
      if atomic_assign(booking, candidate, offer):
        notify_customer_and_worker()
        return SUCCESS
    else:
      mark_offer_expired_or_declined()

  expand_radius_and_retry_if_allowed()
  if exhausted:
    mark_failed()
    alert_operations()
```

Do not implement a blocking `wait` inside a queue job. Use delayed jobs/events and a dispatch state machine:

- `DispatchBookingJob` creates offers.
- `ExpireOfferJob` runs after offer expiry.
- Worker acceptance endpoint handles acceptance.
- Expiry job advances dispatch if offer remains pending.
- Jobs are idempotent and use booking/offer locks.

### 6.9 Manual dispatch

Operations can:

- View eligible workers.
- See distance and availability reason.
- Assign worker.
- Cancel/reassign.
- Override eligibility only with explicit permission and recorded reason.
- See offer/assignment history.

---

## 7. Redis Strategy

### 7.1 Redis responsibilities

- Current worker locations and geospatial indexes.
- Online-worker candidate indexes (optional; avoid stale duplicate truth).
- Short-lived offer and dispatch state.
- Locks.
- Rate limiting.
- Cache.
- Queues.

### 7.2 Key conventions

Use a consistent prefix, environment and tenant/city namespace as appropriate.

| Key                                | Type                 | Purpose                  | TTL                     |
| ---------------------------------- | -------------------- | ------------------------ | ----------------------- |
| `app:worker:loc:{workerId}`        | GEO index membership | Worker location          | Remove on offline/stale |
| `app:worker:meta:{workerId}`       | Hash                 | last update, status hint | Short TTL               |
| `app:dispatch:booking:{bookingId}` | Hash                 | dispatch round/attempt   | Dispatch lifecycle      |
| `app:offer:{bookingId}:{workerId}` | Hash                 | offer state/token        | Offer + retention       |
| `app:lock:booking:{bookingId}`     | Lock                 | serialize dispatch       | Short                   |
| `app:lock:worker:{workerId}`       | Lock                 | serialize assignment     | Short                   |
| `app:rate:otp:{phoneHash}`         | Counter              | OTP abuse control        | Window                  |
| `app:cache:catalog:{zone}`         | Cache                | catalog data             | Configurable            |

These are examples; keys and Redis Cluster slot design should be reviewed before cluster deployment.

### 7.3 Location update

Worker sends location only when permissions and policy permit.

```text
LocationUpdate:
  worker_id
  latitude
  longitude
  accuracy_m
  heading (optional)
  captured_at
```

Server validation:

- Authenticated worker identity.
- Coordinates range-valid.
- Timestamp not excessively old/future.
- Rate limit.
- Accuracy threshold (configurable).
- Worker tracking state permits update.
- Ignore suspicious jumps or flag them; do not automatically penalize based only on GPS anomaly.

Location frequency is adaptive:

- Online idle: approximately 30–60 seconds.
- Assigned/travelling: approximately 5–15 seconds.
- In-service: lower frequency or stop tracking unless operational/legal policy requires.
- Offline: no location updates.

These are starting ranges, not guaranteed battery or privacy outcomes.

### 7.4 GEO search example

```redis
GEOADD app:workers:geo 83.4545 27.7000 1201
GEOSEARCH app:workers:geo FROMLONLAT 83.4500 27.7000 BYRADIUS 3 km ASC
```

Redis GEO stores longitude before latitude. Use a consistent coordinate convention across APIs.

### 7.5 Redis availability state

Redis state may be stale. Use it as an optimization. Before dispatch acceptance, revalidate in the DB.

Possible state hints:

- `offline`
- `online_idle`
- `offer_pending`
- `busy`
- `paused`

Don't treat these Redis labels as authoritative booking state.

### 7.6 Locks

Use Laravel atomic cache locks with a short timeout and bounded retries. Ensure lock release even when exceptions occur. Never rely on a lock alone to prevent double-booking; recheck and enforce constraints transactionally in the database.

### 7.7 Queues

Separate queues:

| Queue           | Jobs                                       |
| --------------- | ------------------------------------------ |
| `dispatch`      | Dispatch booking, offer expiry, retries    |
| `notifications` | Push, SMS, WhatsApp                        |
| `payments`      | Payment reconciliation, webhook follow-ups |
| `default`       | General tasks                              |
| `low`           | Analytics/report exports                   |

Use queue monitoring, retry/backoff, failed-job handling and idempotent job design. Configure queue `retry_after` longer than worker job timeout. Queue jobs should not emit side effects twice on retry.

### 7.8 Redis deployment

MVP:

- Redis with persistence and protected access.
- Separate queue/cache prefixes.
- Monitor memory, eviction policy, latency and queue backlog.
- Do not expose Redis publicly.
- Backup or persist only what is necessary; authoritative business records remain in DB.

---

## 8. API Design

### 8.1 API conventions

- Prefix: `/api/v1`.
- JSON REST.
- Auth: OTP-based session/token for customer and worker; role/permission checks for admin.
- Use request validation and API resources.
- Use idempotency for booking creation, payment requests and sensitive transitions.
- Pagination for lists.
- UTC timestamps in ISO-8601.
- Errors use consistent envelope.
- Version breaking changes through API versioning.
- Rate-limit auth, booking, location and worker-offer endpoints.

Example response envelope:

```json
{
    "data": {},
    "meta": {},
    "errors": []
}
```

### 8.2 Authentication

| Method | Endpoint            | Description                |
| ------ | ------------------- | -------------------------- |
| POST   | `/auth/otp/request` | Request OTP                |
| POST   | `/auth/otp/verify`  | Verify OTP and issue token |
| POST   | `/auth/logout`      | Revoke current token       |
| GET    | `/me`               | Current user               |
| PATCH  | `/me`               | Update profile             |

OTP security:

- Rate-limit by phone, IP and device where appropriate.
- Use hashed OTP storage.
- Short expiry.
- Attempt limit.
- Prevent enumeration.
- Never log OTP values.
- Provider abstraction for SMS.

### 8.3 Customer APIs

| Method | Endpoint                  | Purpose                     |
| ------ | ------------------------- | --------------------------- |
| GET    | `/catalog/categories`     | Categories                  |
| GET    | `/catalog/services`       | Services and packages       |
| GET    | `/catalog/services/{id}`  | Service detail              |
| GET    | `/zones/check`            | Coverage check              |
| GET    | `/addresses`              | Customer addresses          |
| POST   | `/addresses`              | Create address              |
| PATCH  | `/addresses/{id}`         | Update address              |
| DELETE | `/addresses/{id}`         | Delete address              |
| POST   | `/bookings/quote`         | Calculate quote             |
| POST   | `/bookings`               | Create booking              |
| GET    | `/bookings`               | List bookings               |
| GET    | `/bookings/{id}`          | Booking detail              |
| POST   | `/bookings/{id}/cancel`   | Cancel booking              |
| GET    | `/bookings/{id}/tracking` | Worker tracking if assigned |
| POST   | `/bookings/{id}/rating`   | Rate service                |
| POST   | `/bookings/{id}/issues`   | Raise issue                 |
| GET    | `/payments/{id}`          | Payment detail              |
| POST   | `/payments/{id}/retry`    | Retry payment when allowed  |

### 8.4 Worker APIs

| Method | Endpoint                         | Purpose                                                    |
| ------ | -------------------------------- | ---------------------------------------------------------- |
| POST   | `/worker/profile`                | Create/update onboarding                                   |
| POST   | `/worker/documents`              | Upload private document                                    |
| GET    | `/worker/profile/status`         | Verification state                                         |
| GET    | `/worker/services`               | Eligible services                                          |
| PATCH  | `/worker/services`               | Update service preferences (approval may be required)      |
| POST   | `/worker/availability/online`    | Go online                                                  |
| POST   | `/worker/availability/offline`   | Go offline                                                 |
| POST   | `/worker/availability/pause`     | Pause                                                      |
| POST   | `/worker/location`               | Update location                                            |
| GET    | `/worker/offers`                 | Active offers                                              |
| POST   | `/worker/offers/{id}/accept`     | Accept offer                                               |
| POST   | `/worker/offers/{id}/decline`    | Decline offer                                              |
| GET    | `/worker/bookings`               | Assigned/active/history                                    |
| GET    | `/worker/bookings/{id}`          | Job detail                                                 |
| POST   | `/worker/bookings/{id}/arrive`   | Mark arrival                                               |
| POST   | `/worker/bookings/{id}/start`    | Start service                                              |
| POST   | `/worker/bookings/{id}/complete` | Complete service                                           |
| GET    | `/worker/earnings`               | Daily earning summaries and balances by state              |
| GET    | `/worker/earnings/entries`       | Itemized shift, booking, incentive and adjustment entries  |
| GET    | `/worker/shifts`                 | Upcoming and historical shifts                             |
| POST   | `/worker/shifts/{id}/check-in`   | Record shift check-in under attendance rules               |
| POST   | `/worker/shifts/{id}/check-out`  | Record shift check-out; server calculates eligible minutes |
| GET    | `/worker/payouts`                | Payout history and settlement status                       |
| GET    | `/worker/payouts/{id}`           | Payout statement and included earning entries              |

### 8.5 Admin APIs

Admin API endpoints may be consumed by Filament server-side actions or a separate admin frontend. Protect with granular permissions.

| Method | Endpoint                                | Purpose                                               |
| ------ | --------------------------------------- | ----------------------------------------------------- |
| GET    | `/admin/dashboard`                      | Operations KPIs                                       |
| GET    | `/admin/bookings`                       | Booking search/filter                                 |
| GET    | `/admin/bookings/{id}`                  | Booking detail                                        |
| POST   | `/admin/bookings/{id}/assign`           | Manual assignment                                     |
| POST   | `/admin/bookings/{id}/reassign`         | Reassign                                              |
| POST   | `/admin/bookings/{id}/cancel`           | Admin cancel                                          |
| GET    | `/admin/dispatch/candidates`            | Eligible worker candidates                            |
| GET    | `/admin/workers`                        | Worker search                                         |
| POST   | `/admin/workers/{id}/approve`           | Approve                                               |
| POST   | `/admin/workers/{id}/suspend`           | Suspend                                               |
| PATCH  | `/admin/workers/{id}`                   | Worker management                                     |
| CRUD   | `/admin/services`                       | Catalog management                                    |
| CRUD   | `/admin/packages`                       | Package management                                    |
| CRUD   | `/admin/addons`                         | Add-ons                                               |
| CRUD   | `/admin/zones`                          | Zone management                                       |
| CRUD   | `/admin/pricing-rules`                  | Pricing                                               |
| GET    | `/admin/payments`                       | Payment operations                                    |
| POST   | `/admin/refunds`                        | Refund workflow                                       |
| CRUD   | `/admin/compensation-plans`             | Versioned hourly/shift/booking/hybrid plans           |
| POST   | `/admin/workers/{id}/compensation-plan` | Assign a plan with effective date                     |
| GET    | `/admin/shifts`                         | Review scheduled shifts and attendance exceptions     |
| GET    | `/admin/earnings`                       | Daily statements and earning entries                  |
| POST   | `/admin/payout-periods`                 | Open a settlement period                              |
| POST   | `/admin/payout-periods/{id}/calculate`  | Build worker payout proposals                         |
| POST   | `/admin/payout-periods/{id}/approve`    | Approve settlement period                             |
| POST   | `/admin/payout-periods/{id}/process`    | Queue approved payouts                                |
| POST   | `/admin/payouts`                        | Create an exceptional/manual payout with audit reason |
| GET    | `/admin/issues`                         | Support/issues                                        |
| POST   | `/admin/issues/{id}/resolve`            | Resolve                                               |

### 8.6 Payments/webhooks

| Method | Endpoint                        | Purpose          |
| ------ | ------------------------------- | ---------------- |
| POST   | `/payments/checkout`            | Start checkout   |
| POST   | `/payments/webhooks/{provider}` | Provider webhook |
| GET    | `/payments/{id}`                | Payment status   |

Webhook handling:

1. Verify signature.
2. Store raw event safely (with sensitive data redacted).
3. Deduplicate by provider event ID.
4. Process idempotently.
5. Update payment state.
6. Reconcile booking/payment state.
7. Return promptly; queue heavier work.

### 8.7 API security

- Authorization checks on every booking/resource; customer cannot access another customer's booking.
- Worker can access only their offers and assigned jobs.
- Admin roles scoped by permissions.
- Private document storage and signed URLs.
- Encrypt secrets at rest and in deployment environment.
- Use CSRF protections where cookie-based sessions are used.
- CORS allowlist.
- Rate limits.
- Audit log admin actions.
- Webhook signature verification.
- Avoid leaking worker phone/address before assignment.
- Define location visibility and retention policy.
- Do not store payment card numbers.

---

## 9. Realtime Events

Use Reverb/WebSockets for live updates, with push notifications as fallback and REST as authoritative read.

### Channels

- Customer private channel: `customer.{userId}`
- Worker private channel: `worker.{workerId}`
- Booking channel: `booking.{bookingId}` with authorization
- Operations channel: `operations.{zoneId}` permission-controlled

### Events

| Event                   | Audience                        |
| ----------------------- | ------------------------------- |
| `BookingCreated`        | Customer/operations             |
| `DispatchStarted`       | Operations                      |
| `WorkerOfferCreated`    | Worker                          |
| `WorkerOfferExpired`    | Worker/operations               |
| `WorkerAssigned`        | Customer/worker/operations      |
| `WorkerLocationUpdated` | Customer (only while permitted) |
| `WorkerArrived`         | Customer/operations             |
| `ServiceStarted`        | Customer/operations             |
| `ServiceCompleted`      | Customer/operations             |
| `BookingCancelled`      | Relevant parties                |
| `PaymentStatusChanged`  | Customer/operations             |

Don't stream precise location to unrelated users or indefinitely.

---

## 10. Worker App Design

### 10.1 Screens

1. Phone login / OTP.
2. Registration and profile.
3. KYC/document upload.
4. Verification pending.
5. Home dashboard.
6. Online/offline toggle.
7. Service eligibility.
8. Offer screen.
9. Offer detail/accept/decline.
10. Job detail.
11. Navigation launch.
12. Arrive verification.
13. Service checklist.
14. Start service.
15. Complete service.
16. Shift schedule and attendance.
17. Daily earnings breakdown (base, booking, incentive, adjustment/deduction).
18. Settlement statement and payout history.
19. Profile/settings.
20. Help/support.
21. Notifications.

### 10.2 Offer screen

Display only necessary information before acceptance:

- Service/package.
- Estimated duration.
- Approximate travel distance or area.
- Estimated worker earning (if policy permits).
- Customer instructions that are safe to disclose.
- Offer expiry countdown.
- Accept/decline actions.

Avoid exposing exact customer contact or full address until assignment/acceptance policy permits.

### 10.3 Worker availability

Availability should be a combination of:

- Worker approval.
- Instant online state.
- Service eligibility.
- Schedule.
- Break/leave blocks.
- Existing assignments.
- Location freshness.
- Zone/coverage.

Online/offline toggle is not sufficient by itself.

### 10.4 Worker location/privacy

- Request background location only when necessary and explain it clearly.
- Track only during defined operational states.
- Stop/limit tracking after job completion/offline.
- Keep retention limited.
- Provide permission controls and privacy notice.
- Handle denied permissions without crashing.
- Avoid tracking workers outside work periods.

### 10.5 Reliability

- Local storage of pending actions for transient network loss.
- Idempotent API action keys.
- Reconnect to realtime channels.
- Poll REST on reconnect.
- Offer countdown based on server timestamp.
- Do not let local device clock determine offer validity.
- Upload completion evidence only if required and consent/policy supports it.

---

## 11. Customer App Design

### 11.1 Screens

1. OTP login.
2. Location/address selection.
3. Service category.
4. Service details.
5. Package/duration selection.
6. Add-ons.
7. Booking time selection.
8. Quote/checkout.
9. Booking confirmation.
10. Searching for worker.
11. Assigned worker detail.
12. Tracking.
13. Service status.
14. Payment.
15. Rating/review.
16. Booking history.
17. Issue/support.
18. Profile.

### 11.2 Booking UX rules

- Show clear service inclusions and exclusions.
- Display full price before confirmation.
- Explain cancellation policy.
- Show estimated fulfilment time only when supported by actual operational data.
- Don't imply a worker is assigned until assignment is confirmed.
- Offer fallback if no worker is found.
- Prevent duplicate booking submission with idempotency keys.

---

## 12. Admin / Operations Dashboard

### 12.1 Roles

Suggested roles:

- Super Admin.
- Operations Manager.
- Dispatcher.
- Worker Verification.
- Support Agent.
- Finance.
- Catalog Manager.

Implement permissions, not just role labels.

### 12.2 Main screens

**Operations overview**

- Bookings searching, assigned, active, completed, cancelled.
- Online, idle, busy workers.
- SLA/assignment latency.
- Zone-based activity.
- Dispatch failures and alerts.

**Live dispatch**

- Queue of unassigned bookings.
- Map of customers/workers.
- Candidate worker list.
- Candidate distance/location freshness.
- Assignment history.
- Manual assign/reassign.
- Reason required for overrides.

**Worker management**

- Verification.
- Service qualifications.
- Availability.
- Performance history.
- Suspensions and appeals.
- Documents access with audit.

**Booking management**

- Full lifecycle.
- Assignment history.
- Payment status.
- Customer/worker contact controls.
- Cancel/reassign.
- Support issue.

**Catalog/pricing**

- Categories/services/packages/add-ons.
- Service durations.
- Zone availability.
- Pricing effective dates.
- Commission policy versions.

**Finance**

- Payment reconciliation.
- Refund approval.
- Compensation plans and effective-dated worker assignments.
- Shift attendance exceptions and eligible-hours review.
- Daily earning statements and itemized earning entries.
- Payout period calculation, approval and close.
- Worker payout batch and individual payout status.
- Missing/unverified payout destination and failed payout queue.
- Ledger and audit.

### 12.3 Admin dashboard metrics

- Bookings today.
- Active bookings.
- Searching count.
- Assignment time median/P95.
- Fulfilment rate.
- Cancelled bookings.
- Workers online / idle / busy.
- Offer acceptance rate.
- Worker punctuality.
- Complaints.
- Revenue and contribution margin (as accounting definitions mature).

### 12.4 Audit requirements

Log:

- Admin actor.
- Action.
- Target record.
- Old/new values (redacted where necessary).
- Reason.
- Timestamp.
- IP/device metadata where legally appropriate.

---

## 13. Payments, Earnings and Payouts

### 13.1 Customer wallet and refund destination

Refunds should support an explicit destination: `original_payment_method` or `customer_wallet`. Add a `refund_destination` field (or equivalent typed column) to `refunds`, and store the gateway refund reference for original-method refunds. For wallet refunds, create the corresponding `customer_wallet_transactions` credit and link it to the refund. The refund remains the business record; the wallet transaction is the actual wallet balance movement.

For a partial refund, record the exact refund amount and destination. If a refund is split between the original payment method and wallet, represent the allocations as separate refund records or introduce a `refund_allocations` child table; do not silently split one amount across destinations.

When a customer pays using wallet balance, create a wallet debit transaction and associate it with the booking/payment record. If wallet plus gateway payment is supported, record each payment source separately and ensure their sum equals the amount due. Use database transactions, row locks and idempotency keys to prevent double spending or duplicate refund credits.

Do not treat a wallet refund as cash withdrawn to a bank. Wallet withdrawal/cash-out should be a separate regulated feature with its own eligibility, payout destination, compliance and ledger controls. Confirm local stored-value/payment regulations before enabling cash-out.

### 13.2 MVP payment options

- Cash payment, if operationally allowed.
- One online gateway.
- Payment status tracking.
- Refund workflow.
- Worker earnings statement.
- Admin reconciliation.

### 13.3 Financial state separation

Booking status, payment status, worker earnings status and payout status must be separate.

Example:

- Booking: `completed`.
- Payment: `paid`.
- Earning: `available`.
- Payout: `pending`.

### 13.4 Worker compensation model

Support configurable compensation models rather than hardcoding one operating model into booking completion:

- `per_booking`: worker earns for each eligible completed booking.
- `hourly`: worker earns for eligible approved working minutes.
- `per_shift`: worker earns a fixed amount for a qualifying completed shift.
- `hybrid`: worker receives a plan-defined combination of shift/hourly base pay plus booking earnings and incentives.

A Snabbit/Pronto-inspired product pattern is to show workers daily accrued earnings and settle accumulated earnings periodically (for example, monthly). Public descriptions of competing platforms are market references only; do not treat this document as a claim about their proprietary systems or exact current contracts. The platform must configure its own compensation policy and validate it against local employment, contractor, tax and payment rules.

**Calculation principles:**

1. Resolve the compensation plan assignment effective at the time the work occurred. Never use today's plan to recalculate historic work.
2. Calculate shift/hourly base earnings from approved `worker_shifts` and server-calculated `eligible_minutes`, according to the plan's grace, break and eligibility rules.
3. Calculate booking-based earnings only from the applicable booking/assignment and the agreed completion/cancellation policy.
4. Calculate incentives (attendance, performance, referral, joining, etc.) as separately traceable earning entries with a rule/version snapshot.
5. Calculate approved deductions separately. Deductions must be authorized by contract and applicable local law; do not use arbitrary negative adjustments.
6. Compute `gross_amount = sum(credit entries)`, `deduction_amount = sum(debit entries)`, and `net_amount = gross_amount - deduction_amount`. Add platform fees/commission only where the worker agreement explicitly defines them; do not confuse customer platform fees with deductions from worker pay.
7. Store currency and a full calculation/policy snapshot on every entry. Do not recalculate historical entries after plan or settings changes.

**Avoid double payment:** decide whether booking work is covered by the shift base or earns an additional booking component. A hybrid plan may pay both only when that is the explicit compensation rule. A booking completion job and a shift-close job must have separate idempotency keys and must not create duplicate base pay.

### 13.5 Earnings calculation and daily statements

When an earning event occurs, create an immutable `worker_earning_entries` row and update/rebuild the corresponding daily `worker_earnings` aggregate in the same database transaction. Use deterministic idempotency keys (for example, source type + source ID + earning component + plan version). For a shift that spans midnight, apply a documented rule: split eligible minutes by local earning date or attribute the entire shift to its local start date; do not mix approaches across workers.

Typical daily worker statement:

```text
worker_id
earning_date
currency
shift_base_credits
booking_credits
incentive_credits
deductions
gross_amount
deduction_amount
net_amount
available_amount
held_amount
paid_amount
plan_version
```

`worker_earning_entries.available_at` controls when an item can enter a payout. A hold can apply while a booking is under review, a customer complaint is unresolved or required payment/collection has not settled. Do not mark earnings available just because the booking status is completed.

Don't retroactively change settled earnings because a compensation plan, commission or bonus setting changed. Correct an error with a reversal/adjustment entry and preserve the original row.

### 13.6 Ledger

Use an append-only ledger for financial movements. `worker_earning_entries` expresses what the platform owes the worker; `ledger_entries` records the corresponding accounting/financial movements. They are related but serve different purposes. Avoid editing historical ledger entries. Corrections use reversing/compensating entries. Use idempotency keys to prevent duplicate financial entries.

### 13.7 Payout settlement process

1. Open a `payout_periods` row for the configured weekly/monthly window and currency.
2. At period close, identify worker earning entries whose `available_at` has passed, status is `available`, and source booking/shift has no unresolved hold or dispute.
3. Recalculate/reconcile daily statements against their entry rows; do not rely only on cached `available_amount`.
4. Group eligible entries by worker and currency. Apply only permitted, documented payout fees/deductions.
5. Resolve the worker's verified default payout account. Workers with no verified destination remain exceptions; do not silently send to an old account.
6. In one DB transaction, lock the period and eligible entry rows, create one payout per worker/period/currency, create payout items, and change entries from `available` to `reserved`.
7. Move the period to `review`; finance approves the generated worker payout list and total before processing (manual approval is recommended for the MVP).
8. Submit transfers asynchronously with provider idempotency keys. Do not hold DB locks/transactions during network calls.
9. Mark a payout `paid` only after provider confirmation or documented manual bank reconciliation. Then mark its entries `paid` and write corresponding ledger movements.
10. If a transfer fails, preserve the failed payout and provider response, release entries only after confirming no transfer occurred, and retry/reconcile the existing payout safely. Never issue a new transfer just because a webhook is delayed.
11. Close the payout period when all worker payouts are resolved or explicitly carried forward as documented exceptions. Preserve an audit trail of approvals and manual overrides.

**Recommended MVP schedule:** calculate earnings daily, display the daily statement to workers, and perform a manually reviewed monthly bank/mobile-wallet settlement. Keep `PayoutSettings` configurable so weekly or other cycles can be introduced without changing the earning model. This is a recommended initial operating policy, not a claim that the platform must always pay monthly.

### 13.8 Payout configuration

Use `spatie/laravel-settings` for typed platform-level payout configuration. Keep configuration separate from worker payout destinations (`worker_payout_accounts`) and payout transactions (`payouts`, `payout_items`). Do not store each worker's bank/wallet account or payout history inside a generic settings payload.

Suggested `PayoutSettings` properties (choose defaults appropriate to the launch market):

- `payouts_enabled`: boolean
- `payout_mode`: `manual`, `worker_requested`, or `automatic`
- `payout_schedule`: `daily`, `weekly`, `biweekly`, or `monthly` (only if scheduled payouts are enabled; use a payout period record for each actual cycle)
- `payout_day_of_week`: nullable integer for weekly schedules
- `minimum_payout_amount`: decimal/money value
- `payout_currency`: ISO currency code
- `default_payout_method`: configured method key
- `allowed_payout_methods`: array of enabled method keys
- `earning_hold_hours`: integer settlement/complaint hold period
- `platform_payout_fee`: decimal/money value, if charged
- `automatic_payouts_enabled`: boolean

Validate settings on update (currency, supported methods, non-negative amounts, valid schedule/day). Changes to payout policy must not rewrite already-created earnings or payouts. Store the applied settings/policy snapshot or version on each payout/earning where it affects calculations. For multi-country or per-zone operation, move market-specific payout rules into a relational `payout_policies` table keyed by country/market/zone instead of relying on one global settings group.

### 13.9 Payout lifecycle and safeguards

1. Determine eligible earnings: completed booking, payment/collection conditions met, hold period elapsed, no unresolved dispute, and earning status `available`.
2. Resolve the worker's verified default payout account for the currency/method.
3. In a DB transaction, lock eligible earning rows (`SELECT ... FOR UPDATE` where supported), create the payout and payout items, and reserve the earnings so concurrent requests cannot pay them twice.
4. Dispatch the transfer to a queue using an idempotency key. Do not keep a DB transaction open during a provider network call.
5. Mark `processing` after submission; mark `paid` only after a trusted provider confirmation or verified manual reconciliation.
6. On failure, retain provider references and reason; release/reserve earnings according to a deterministic retry policy. Never create a second payout blindly.
7. Write immutable ledger entries for payout debit/settlement and any fee. Use compensating entries for corrections.

For the first city, manual finance approval and bank/mobile-wallet transfer may be safer than promising automated payouts before provider support and reconciliation are proven.

---

## 14. Application Settings and Business Rules

### 14.1 Recommended approach

Use `spatie/laravel-settings` (`composer require spatie/laravel-settings`) for typed, low-volume application configuration. It stores strongly typed setting groups through a database or Redis repository, supports settings migrations, and can cache settings. Prefer its database repository for authoritative settings; enable package caching only after testing invalidation in the deployed environment. See the package documentation: https://github.com/spatie/laravel-settings.

Do not create a second custom generic `settings` table if using the package's migration. The package creates a settings repository table with group/name/payload records. Keep secrets in Laravel environment/secret management where possible; do not treat a settings UI as a secrets vault.

Suggested settings classes/groups:

| Settings class         | Group           | Examples                                                                                                              | Ownership              |
| ---------------------- | --------------- | --------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `GeneralSettings`      | `general`       | platform name (initial default: `Maidora`), support email/phone, default timezone, default currency, maintenance flag | Platform admin         |
| `BookingSettings`      | `booking`       | booking lead time, cancellation cutoff, reschedule cutoff, offer expiry seconds, maximum dispatch rounds              | Operations admin       |
| `PricingSettings`      | `pricing`       | default tax mode/rate, platform fee defaults, rounding policy, minimum booking amount                                 | Finance/platform admin |
| `WorkerSettings`       | `worker`        | onboarding enabled, required training flags, default document review policy, worker inactivity thresholds             | Operations admin       |
| `PayoutSettings`       | `payout`        | payout mode/schedule, minimum payout, hold period, allowed methods, payout fee                                        | Finance admin          |
| `NotificationSettings` | `notifications` | enabled channels, fallback policy, customer/worker notification toggles                                               | Operations admin       |

These are examples, not a requirement to put every listed value in settings. Use ordinary database tables when a rule needs per-zone/per-service/per-worker variation, effective dates, approval workflow, reporting, or a full change history. Examples include `zone_service_rules`, service prices, worker-specific overrides and market-specific payout policies.

### 14.2 Settings governance

- Create one settings class per cohesive group; avoid one giant `AppSettings` class.
- Give every property a safe default in the settings migration and in the class where appropriate.
- Validate admin updates with Form Requests or Filament form validation; the package provides storage/typing, not business validation or authorization.
- Restrict settings pages/actions by role and permission. Finance-only payout settings must not be editable by ordinary operations agents.
- Audit before/after values, actor, timestamp and reason using the activity log. Redact secrets and sensitive payout identifiers.
- Cache read-heavy settings if needed, but ensure updates invalidate cache. Never use a stale cached value as the only control for a financial transaction; load/validate the applicable policy inside the transaction.
- Version or snapshot settings that affect prices, commissions, earnings, cancellation charges or payouts. Existing bookings/earnings must retain the policy that was applied when they were created/settled.
- Keep credentials, API keys and signing secrets in environment/secret management, not ordinary editable settings.

### 14.3 Settings versus relational configuration

| Requirement                                                                    | Store in                                       | Reason                                                     |
| ------------------------------------------------------------------------------ | ---------------------------------------------- | ---------------------------------------------------------- |
| Platform name (initial default: `Maidora`), support contacts, default timezone | Spatie settings                                | Global, low-volume configuration                           |
| Global booking offer timeout                                                   | Spatie settings                                | One platform-wide operational default                      |
| Service price and duration                                                     | Relational catalog tables                      | Needs catalog history and service-level relations          |
| Zone-specific service availability                                             | `zone_service_rules`                           | Relational and zone-scoped                                 |
| Worker document catalogue                                                      | `worker_document_types`                        | Admin-managed records and worker submissions reference IDs |
| Global payout schedule/default threshold                                       | `PayoutSettings`                               | Typed platform-level configuration                         |
| Per-country payout policy                                                      | `payout_policies` table                        | Market-specific policy and effective dates                 |
| Worker bank/mobile-wallet destination                                          | `worker_payout_accounts`                       | Sensitive per-worker records with verification lifecycle   |
| Settlement window and approvals                                                | `payout_periods`                               | Auditable weekly/monthly close and approval                |
| Actual payout transfer/history                                                 | `payouts` and `payout_items`                   | One worker transfer and its earning allocations            |
| Worker earning statements/components                                           | `worker_earnings` and `worker_earning_entries` | Daily aggregate plus immutable payable components          |
| Accounting movements                                                           | `ledger_entries`                               | Append-only financial movements                            |

---

## 15. Notifications

### 15.1 Providers

Create interfaces:

- `OtpProvider`
- `PushProvider`
- `SmsProvider`
- `RealtimePublisher`

This allows providers to be changed without rewriting business logic.

### 15.2 Notification matrix

| Event              | Push | SMS               | Realtime |
| ------------------ | ---- | ----------------- | -------- |
| OTP                | —    | Yes               | —        |
| Booking confirmed  | Yes  | Optional          | Yes      |
| Offer received     | Yes  | Optional fallback | Yes      |
| Worker assigned    | Yes  | Optional          | Yes      |
| Worker approaching | Yes  | Optional          | Yes      |
| Arrived            | Yes  | Optional          | Yes      |
| Started/completed  | Yes  | Optional          | Yes      |
| Cancellation       | Yes  | Policy-dependent  | Yes      |
| Payment result     | Yes  | Optional          | Yes      |

Use templates, localization and delivery status tracking. Avoid notification floods.

---

## 16. Service Coverage and Geospatial Model

### 16.1 Zones

Start with polygon zones where practical. Each zone defines:

- Boundary.
- Timezone.
- Services offered.
- Dispatch configuration.
- Operating hours.
- Booking capacity.
- Pricing/fee rules.
- Operational contacts.

### 16.2 Coverage check

Customer address coordinates:

1. Validate coordinates.
2. Determine zone.
3. Check active zone/service rule.
4. Check operating hours.
5. Check capacity or worker supply.
6. Return coverage and availability estimate (without guaranteeing assignment).

### 16.3 Geospatial technology

- MVP: Redis GEO for candidate worker search.
- DB: coordinate columns and indexes; PostGIS if zone polygon and spatial query complexity justifies it.
- Routing/ETA: external provider or routing service behind interface.
- Fallback: straight-line distance for initial candidate ranking, explicitly not ETA.

---

## 17. Scheduled Booking Availability

### 17.1 Slot generation

Slots must consider:

- Zone operating hours.
- Service duration.
- Add-on duration.
- Worker shift.
- Breaks and leave.
- Existing bookings.
- Travel buffer.
- Minimum notice.
- Maximum booking horizon.
- Zone capacity.

### 17.2 MVP simplification

If full worker-level schedule matching is not yet ready, use zone-level capacity per slot and allocate workers later. Do not show a slot as guaranteed solely because the worker is currently online.

### 17.3 Booking reservation

- Quote endpoint returns a short-lived quote identifier.
- Booking creation validates quote expiry and availability.
- Reserve capacity if the model requires it.
- Payment workflow should not block worker allocation indefinitely.
- Release reservations on timeout/failure.

---

## 18. Quote, Pricing and Promotions

### 18.1 Quote endpoint

Quote should return:

- Service/package.
- Duration.
- Add-ons.
- Subtotal.
- Fees.
- Discounts.
- Tax.
- Total.
- Currency.
- Policy.
- Quote expiry.
- Pricing version.

### 18.2 Pricing rules

Use versioned, effective-dated rules:

- Service price.
- Zone modifier.
- Duration price.
- Add-on price.
- Promotion.
- Cancellation fee.
- Worker commission.

### 18.3 Price integrity

Booking creation uses the validated quote and snapshots pricing. If quote expires, recalculate and require customer confirmation when price changed.

---

## 19. Security, Privacy and Compliance

- OTP rate limits and abuse detection.
- Role-based permissions.
- Resource-level authorization.
- Private KYC storage.
- Signed, short-lived document URLs.
- Payment provider tokenization/hosted checkout.
- Webhook signature verification.
- Audit logs.
- Secret management.
- Database encryption/backup.
- HTTPS everywhere.
- CORS allowlist.
- API rate limits.
- Data retention policies.
- Worker location access restrictions.
- Incident and dispute workflow.
- Account deletion process subject to legal/financial retention.
- Consent and privacy disclosures for location, photos and notifications.

Treat worker identity documents and precise location as sensitive data. Restrict access and define retention before launch.

---

## 20. Testing Strategy

### 20.1 Unit tests

- Pricing calculation.
- Dispatch ranking.
- Eligibility filters.
- Booking transitions.
- Cancellation rules.
- Hourly, per-booking, per-shift and hybrid compensation calculations.
- Compensation plan effective-date resolution.
- Shift eligibility, grace period, break and midnight-boundary calculations.
- Daily worker statement aggregation and reversal calculations.
- Incentive eligibility and idempotent award creation.
- Payout period grouping and currency isolation.
- Payout item reservation/release and no-double-payment rules.
- Zone coverage.
- Quote expiry.

### 20.2 Integration tests

- Booking creation.
- Worker offer creation.
- Accept/decline/expiry.
- Reassignment.
- Payment webhook.
- Refund.
- Worker completion.
- Realtime event authorization.
- Admin manual assignment.

### 20.3 Concurrency tests

Test:

- Two workers accept the same booking.
- One worker receives two bookings concurrently.
- Customer cancels while worker accepts.
- Offer expires while acceptance arrives.
- Duplicate webhook.
- Duplicate completion request.
- Duplicate payout request.
- Two concurrent payout-period calculations trying to reserve the same earning entry.
- Compensation plan update while a shift is in progress.
- Duplicate shift check-in/check-out and earning-generation jobs.
- Payout provider timeout followed by a delayed success webhook.
- Failed payout followed by safe entry release/retry.
- Dispatch retry after queue crash.

### 20.4 Mobile tests

- Poor network.
- Reconnect.
- App backgrounding.
- Push delayed.
- Location permission denied.
- GPS inaccurate.
- Device clock incorrect.
- Worker offline while offer is pending.
- Duplicate taps.

### 20.5 Operational tests

- Queue backlog.
- Redis restart.
- DB connection loss.
- Gateway outage.
- SMS outage.
- Reverb outage.
- No available workers.
- Zone overload.

---

## 21. Observability and Operations

### 21.1 Logging

Structured logs with:

- Request ID.
- Booking ID.
- Dispatch ID.
- Offer ID.
- Worker/customer IDs (internal IDs, not phone numbers).
- Job ID.
- State transition.
- Error code.

Avoid logging OTPs, access tokens, payment credentials, full KYC details or unnecessary location history.

### 21.2 Metrics and alerts

- Dispatch job latency.
- Queue backlog.
- Offer expiry rate.
- Worker acceptance rate.
- Assignment latency.
- No-worker rate.
- Booking transition errors.
- Payment webhook failures.
- Redis latency/memory.
- DB query latency.
- Reverb connection health.
- Push/SMS delivery failures.

### 21.3 Alert examples

- Dispatch queue backlog above threshold.
- Searching bookings older than SLA.
- Payment webhook failure spike.
- Redis memory pressure.
- Repeated worker acceptance conflicts.
- Online workers but no dispatch candidates.
- Reconciliation mismatch.

Thresholds should be defined from pilot data.

---

## 22. Deployment and Infrastructure

### 22.1 MVP deployment

One Docker Compose deployment can run:

- Laravel API/web.
- Queue workers.
- Scheduler.
- Reverb.
- Database (managed DB preferred where budget allows).
- Redis.
- Reverse proxy.
- Monitoring/logging.

Do not run database, Redis or admin services publicly. Use private networking, firewall and backups.

### 22.2 Containers/processes

- `api`: Laravel HTTP process.
- `worker-dispatch`: dispatch queue.
- `worker-notifications`: notifications.
- `worker-payments`: payment jobs.
- `scheduler`: Laravel scheduler.
- `reverb`: websocket server.
- `redis`: Redis.
- `db`: relational database (prefer managed or separately backed up).
- `proxy`: Caddy/Nginx.

### 22.3 Deployment workflow

1. CI runs lint, static analysis and tests.
2. Build immutable image.
3. Push image to registry.
4. Run migrations in controlled release step.
5. Deploy.
6. Health check.
7. Monitor errors/queues.
8. Roll back application image if needed (migrations must be backward compatible).

### 22.4 Backups

- Automated DB backups.
- Point-in-time recovery if available.
- Redis persistence only for operational state as needed; business truth is in DB.
- Encrypted backup storage.
- Restore test schedule.
- Document recovery time/recovery point objectives.

### 22.5 Environments

- Local.
- Development.
- Staging.
- Production.

Do not use production KYC/payment credentials in development. Use gateway test mode and synthetic data.

---

## 23. Laravel Implementation Blueprint

### 23.1 Suggested directory organization

```text
app/
  Domain/
    Identity/
    Customer/
    Worker/
    Catalog/
    Zone/
    Availability/
    Booking/
      Actions/
      Events/
      Models/
      Policies/
      States/
    Dispatch/
      Actions/
      Jobs/
      Models/
      Strategies/
    ServiceExecution/
    Compensation/
    Payment/
    Earnings/
    Support/
    Notification/
  Http/
    Controllers/
    Middleware/
    Requests/
    Resources/
  Filament/
    Admin/
    Operations/
```

Use Laravel conventions where they help; do not build a custom framework within Laravel.

### 23.2 Actions

- `RequestOtpAction`
- `VerifyOtpAction`
- `CreateAddressAction`
- `ResolveServiceZoneAction`
- `CreateQuoteAction`
- `CreateBookingAction`
- `StartDispatchAction`
- `FindEligibleWorkersAction`
- `RankCandidatesAction`
- `CreateWorkerOfferAction`
- `ExpireWorkerOfferAction`
- `AcceptWorkerOfferAction`
- `DeclineWorkerOfferAction`
- `AssignWorkerAction`
- `ReassignWorkerAction`
- `MarkWorkerArrivedAction`
- `StartServiceAction`
- `CompleteServiceAction`
- `CancelBookingAction`
- `AssignWorkerCompensationPlanAction`
- `RecordShiftCheckInAction`
- `RecordShiftCheckOutAction`
- `ApproveShiftAttendanceAction`
- `CalculateShiftEarningsAction`
- `CreateWorkerEarningEntryAction`
- `RebuildDailyWorkerEarningStatementAction`
- `CalculateBookingEarningAction`
- `OpenPayoutPeriodAction`
- `BuildPayoutPeriodAction`
- `ApprovePayoutPeriodAction`
- `CreateRefundAction`
- `CreatePayoutBatchAction`

### 23.3 Events and jobs

Events:

- `BookingCreated`
- `BookingSearching`
- `WorkerOffered`
- `WorkerOfferAccepted`
- `WorkerOfferExpired`
- `WorkerAssigned`
- `WorkerArrived`
- `ServiceStarted`
- `ServiceCompleted`
- `BookingCancelled`
- `PaymentCaptured`
- `WorkerShiftCheckedIn`
- `WorkerShiftCheckedOut`
- `WorkerEarningEntryCreated`
- `PayoutPeriodReadyForReview`
- `WorkerPayoutPaid`

Jobs:

- `DispatchBookingJob`
- `ExpireOfferJob`
- `NotifyCustomerJob`
- `NotifyWorkerJob`
- `ReconcilePaymentJob`
- `GenerateEarningJob`
- `CalculateWorkerShiftEarningsJob`
- `BuildPayoutPeriodJob`
- `ProcessPayoutJob`
- `ReconcilePayoutJob`

### 23.4 Filament resources

- Customer Resource.
- Worker Resource.
- Worker Verification Resource.
- Service Category Resource.
- Service Resource.
- Package Resource.
- Add-on Resource.
- Zone Resource.
- Booking Resource.
- Payment Resource.
- Refund Resource.
- Compensation Plan Resource.
- Worker Shift/Attendance Resource.
- Daily Earning Statement and Earning Entry Resources.
- Payout Period Resource.
- Payout Resource.
- Issue/Support Resource.

Prefer purpose-built operations pages for live dispatch, active booking queue and map over trying to fit everything into standard CRUD tables.

---

## 24. Implementation Roadmap

A practical roadmap for a small experienced team. Calendar estimates vary with team size, mobile platform scope, provider integration and testing; these are planning estimates, not promises.

### Phase 0 — Product decisions and operational validation (1–2 weeks)

- Select launch zone/city.
- Define service catalog.
- Define worker recruitment/verification.
- Define booking policy.
- Define cancellation policy.
- Define price/commission.
- Define customer and worker app scope.
- Validate local payments/SMS/map provider.
- Prepare privacy/location policy.

**Deliverable:** MVP requirements, service/pricing matrix, workflow, launch operational plan.

### Phase 1 — Foundation (1–2 weeks)

- Laravel project and environment.
- Database schema foundation.
- Auth/OTP.
- Roles and permissions.
- Customer/worker profile.
- Address and zone.
- CI, tests, logging.

**Deliverable:** secure backend foundation and onboarding.

### Phase 2 — Catalog and quote (1–2 weeks)

- Service categories.
- Services/packages/add-ons.
- Zone rules.
- Pricing engine.
- Quote API.
- Quote expiry and snapshot.

**Deliverable:** catalog and pricing ready for booking.

### Phase 3 — Booking engine (2 weeks)

- Booking creation.
- State machine.
- Booking history.
- Cancellation.
- Status history.
- Idempotency.
- Service duration.

**Deliverable:** end-to-end booking lifecycle without automated dispatch.

### Phase 4 — Worker availability and dispatch (2–3 weeks)

- Worker service eligibility.
- Online/offline.
- Location updates.
- Redis GEO.
- Candidate search.
- Offer lifecycle.
- Sequential dispatch.
- Expiry/retry.
- Atomic assignment.
- Manual dispatch.

**Deliverable:** reliable instant assignment.

### Phase 5 — Worker mobile app (3–5 weeks, can overlap)

- Worker onboarding.
- KYC.
- Availability.
- Offer.
- Job detail.
- Navigation.
- Arrival/start/completion.
- Earnings view.
- Push/realtime.

**Deliverable:** worker operational app.

### Phase 6 — Customer app (3–5 weeks, can overlap)

- Authentication.
- Location.
- Catalog.
- Quote.
- Booking.
- Searching/assignment.
- Tracking.
- Payment.
- History.
- Rating/support.

**Deliverable:** customer booking app.

### Phase 7 — Operations/admin (2–3 weeks, can overlap)

- Dashboard.
- Worker verification.
- Booking queue.
- Live dispatch.
- Manual assignment.
- Booking detail.
- Cancellation/reassignment.
- Support/issues.
- Catalog and zone management.

**Deliverable:** operations control centre.

### Phase 8 — Payments, earnings and payout (1–3 weeks)

- Gateway integration.
- Cash flow.
- Webhooks.
- Payment reconciliation.
- Versioned compensation plans and worker assignments.
- Shift attendance and eligible-time calculation.
- Daily worker earning entries and statements.
- Ledger and refund workflow.
- Monthly payout-period generation, finance review and payout batch.
- Provider/manual payout reconciliation and failure retry.

**Deliverable:** financial operations.

### Phase 9 — Hardening and pilot (2–3 weeks)

- Concurrency tests.
- Load tests.
- Security review.
- Mobile edge cases.
- Backup/restore test.
- Queue/Redis outage tests.
- Worker training.
- Small-zone pilot.
- Monitor metrics.
- Fix operational bottlenecks.

**Deliverable:** pilot-ready release.

### Suggested order of development

```mermaid
flowchart LR
    A[Foundation] --> B[Catalog & Quote]
    B --> C[Booking]
    C --> D[Availability & Dispatch]
    D --> E[Worker App]
    C --> F[Customer App]
    D --> G[Operations Dashboard]
    E --> H[Payments & Earnings]
    F --> H
    G --> H
    H --> I[Hardening & Pilot]
```

Some mobile/admin work can proceed in parallel once API contracts and state machine are agreed.

---

## 25. MVP Acceptance Criteria

### Customer

- OTP registration/login works and is rate-limited.
- Customer can save addresses.
- Address coverage is validated.
- Customer can select service and package.
- Quote displays complete price and policy.
- Booking submission is idempotent.
- Customer sees searching/assigned/active/completed status.
- Customer can cancel according to policy.
- Customer can view history and raise issue.

### Worker

- Worker can register and upload documents.
- Worker cannot accept jobs until approved.
- Worker can set online/offline state.
- Worker receives offers.
- Offer expiry is enforced server-side.
- Worker can accept/decline.
- Worker can arrive/start/complete under allowed transitions.
- Worker can view daily earnings split into shift/base, booking and incentive components.
- Worker can view assigned shifts, attendance records and settlement statements.
- Worker can see held, available, reserved and paid earning amounts separately.

### Dispatch

- Candidates filtered by eligibility and availability.
- Location freshness enforced.
- Offers expire and retries occur.
- Assignment is atomic.
- Duplicate acceptance cannot double-assign.
- No worker-found path is visible to operations.
- Manual assignment works and is audited.

### Operations

- Admin can approve/reject worker.
- Admin can manage catalog/zones.
- Admin sees booking status and history.
- Admin can manually assign/reassign.
- Admin can cancel and record reason.
- Admin sees issues and payment status.
- Sensitive actions are permission-checked and audited.

### Finance

- Payment status reconciles with provider.
- Duplicate webhook does not duplicate payment.
- Earnings snapshot is generated once.
- Refunds are auditable.
- Payout items cannot be included in two payouts or paid twice.
- Payout period totals reconcile with itemized earning entries and ledger movements.
- A worker without a verified payout destination is held as an exception.
- Delayed/duplicate provider callbacks cannot duplicate transfers or mark unconfirmed transfers paid.
- Financial corrections use reversal entries.

---

## 26. Risks and Mitigations

| Risk                                                           | Mitigation                                                                                                                                   |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Low worker supply                                              | Launch in tight zone, recruit before marketing                                                                                               |
| Compensation model conflicts with worker contract or local law | Validate employee/contractor classification, wage, overtime, deductions and tax treatment with local legal/accounting advisers before launch |
| Incorrect paid shift time                                      | Server-side attendance rules, auditable corrections and approval for exceptions                                                              |
| Duplicate or inaccurate worker earnings                        | Immutable idempotent earning entries, versioned plan snapshots and daily reconciliation                                                      |
| Worker no-shows                                                | Confirmation reminders, reliability metrics, fallback dispatch                                                                               |
| Double booking                                                 | DB locking/constraints, idempotency, rechecks                                                                                                |
| GPS inaccurate                                                 | Accuracy/freshness rules, fallback manual dispatch                                                                                           |
| No workers found                                               | Radius expansion, scheduled alternative, alert operations                                                                                    |
| Push delivery failure                                          | REST polling, retry, SMS fallback where appropriate                                                                                          |
| Payment webhook duplication                                    | Provider event idempotency                                                                                                                   |
| Customer/worker disputes                                       | Status history, policy, support records                                                                                                      |
| Location privacy risk                                          | Limited tracking, access controls, retention                                                                                                 |
| Ops overload                                                   | Dispatch dashboard, exception queue, training                                                                                                |
| Scope creep                                                    | Limit service catalog, launch zone and feature set                                                                                           |

---

## 27. Recommended MVP Decisions (Defaults to Confirm)

| Decision            | Recommended default                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Architecture        | Modular monolith                                                                                                         |
| Backend             | Laravel                                                                                                                  |
| Database            | PostgreSQL (or MySQL if existing expertise/infrastructure is stronger; pick one)                                         |
| Redis               | Location GEO, locks, cache, queues                                                                                       |
| Admin               | Filament                                                                                                                 |
| Worker app          | Flutter                                                                                                                  |
| Customer app        | Flutter or Nuxt initially                                                                                                |
| Dispatch            | Sequential offer, configurable timeout                                                                                   |
| Location            | Redis GEO, periodic updates                                                                                              |
| Instant booking     | Online worker, zone and radius                                                                                           |
| Scheduled booking   | Add after instant dispatch or implement capacity-based MVP                                                               |
| Payments            | Cash + one gateway                                                                                                       |
| Ledger              | Append-only financial entries                                                                                            |
| Worker compensation | Versioned plan + shifts + immutable earning entries; daily visibility and manually reviewed monthly settlement initially |
| Multi-city          | Not at launch                                                                                                            |
| Microservices       | Not at launch                                                                                                            |
| ML                  | Not at launch                                                                                                            |

---

## 28. Final Recommendation

Build in this order:

1. **Service catalog, pricing, zones and worker eligibility.**
2. **Booking state machine and immutable pricing snapshot.**
3. **Worker availability and scheduled conflict rules.**
4. **Dispatch offers, expiry, retries and atomic assignment.**
5. **Operations manual dispatch and exception handling.**
6. **Worker app service execution.**
7. **Customer app booking/tracking.**
8. **Payment, earnings, refund and payout workflows.**
9. **Security, concurrency and pilot readiness.**

The business will be judged by fulfilment reliability, service quality and operational discipline—not by the number of screens or how sophisticated the architecture looks. Keep the first release small, make dispatch and booking correctness dependable, and expand based on pilot data.

---

## Appendix A — Example API request: booking quote

```json
{
    "address_id": 42,
    "booking_type": "instant",
    "service_package_id": 5,
    "addon_ids": [2],
    "scheduled_start_at": null
}
```

## Appendix B — Example quote response

```json
{
    "data": {
        "quote_id": "q_opaque_token",
        "currency": "INR",
        "duration_minutes": 120,
        "subtotal": 500,
        "addons_total": 100,
        "discount_total": 50,
        "tax_total": 0,
        "total": 550,
        "expires_at": "2026-11-27T12:30:00Z",
        "policy_version": "v1"
    }
}
```

Values are illustrative.

## Appendix C — Example create booking request

```json
{
    "quote_id": "q_opaque_token",
    "address_id": 42,
    "booking_type": "instant",
    "idempotency_key": "client-generated-unique-key"
}
```

## Appendix D — Example worker offer response

```json
{
    "data": {
        "offer_id": 801,
        "booking_id": 3001,
        "service_name": "Home Cleaning",
        "duration_minutes": 120,
        "approximate_distance_meters": 1400,
        "estimated_earning": 440,
        "expires_at": "2026-11-27T12:22:20Z"
    }
}
```

## Appendix E — Glossary

- **Dispatch:** selecting and offering a booking to one or more eligible workers.
- **Assignment:** confirmed allocation of a worker to a booking.
- **Offer:** temporary request for a worker to accept a booking.
- **Availability:** combined eligibility, online state, schedule, conflicts and operational constraints.
- **Zone:** geographic operational coverage with rules.
- **Service execution:** arrival, start and completion workflow.
- **Ledger:** append-only record of financial movements.
- **Idempotency:** ensuring repeated requests don't duplicate an operation.
- **State machine:** controlled set of valid status transitions.

## Laravel Composer Package Recommendations

Recommended packages for this MVP; install only those used by the implementation.

| Package                          | Purpose                                                                                    | Priority                     |
| -------------------------------- | ------------------------------------------------------------------------------------------ | ---------------------------- |
| `laravel/sanctum`                | API authentication for customer and worker apps                                            | Core                         |
| `filament/filament`              | Admin and operations dashboard                                                             | Core                         |
| `spatie/laravel-permission`      | Roles and permissions                                                                      | Core                         |
| `spatie/laravel-activitylog`     | Audit/activity logging                                                                     | Core                         |
| `laravel/horizon`                | Redis queue monitoring and management                                                      | Core if Redis queues         |
| `laravel/reverb`                 | Realtime/websocket events                                                                  | Needed for realtime features |
| `spatie/laravel-settings`        | Typed, grouped application settings with database/Redis repository and settings migrations | Recommended                  |
| `spatie/laravel-data`            | DTOs and structured input/output                                                           | Optional                     |
| `giggsey/libphonenumber-for-php` | Phone normalization and validation                                                         | Optional                     |
| `league/flysystem-aws-s3-v3`     | S3-compatible storage adapter                                                              | Optional                     |
| `spatie/laravel-medialibrary`    | Rich media attachment management                                                           | Optional                     |
| `maatwebsite/excel`              | Excel exports                                                                              | Optional                     |
| `laravel/pint`                   | Code formatting                                                                            | Dev                          |
| `larastan/larastan`              | Static analysis                                                                            | Dev                          |

Avoid adding wallet, Redis GEO wrapper, state-machine, GraphQL, search-engine, or microservice packages prematurely. Use Laravel's transactions, queues, scheduler, notifications, HTTP client, cache/locks, filesystem, validation and events where sufficient.

---

# Architecture Decision Amendment — Laravel 13 React Starter Kit, Admin/Staff Portal and Public Website

**Decision date:** 30 November 2026  
**Supersedes:** Earlier recommendations in this document to use Filament as the primary admin UI. Backend domain design, APIs, worker/customer mobile-app scope, dispatch, financial, data-model and operational recommendations remain applicable unless explicitly changed below.

## A.1 UI and access scope

Build the web application using the **Laravel 13 React Starter Kit (React, TypeScript, Inertia.js)**. The web application has two separate UI areas:

1. **Admin and staff portal** — protected operations dashboard, available at `/admin/login` and `/admin/*`.
2. **Public informational website** — accessible without authentication; company and service information only. There are no customer or worker login, registration or web-dashboard pages in this MVP.

Customer and worker interactions that require accounts are intended for their mobile apps and API, not public website auth pages.

## A.2 Public website routes

| Route                         | Page                           |
| ----------------------------- | ------------------------------ |
| `/`                           | Home / landing page            |
| `/about`                      | About us                       |
| `/services`                   | Service catalogue/listing      |
| `/services/{slug}`            | Public service details         |
| `/how-it-works`               | Service process explanation    |
| `/pricing`                    | Public pricing (where enabled) |
| `/areas` or `/areas-we-serve` | Service locations              |
| `/faq`                        | Frequently asked questions     |
| `/contact`                    | Contact page and form          |
| `/privacy-policy`             | Privacy policy                 |
| `/terms`                      | Terms and conditions           |
| `/cancellation-policy`        | Cancellation/refund policy     |

Public pages should read published service, pricing, FAQ, coverage and CMS content from the database where appropriate. The contact form is public and should be validated, rate-limited and protected against spam. Do not expose internal admin data or private worker/customer records.

## A.3 Admin/staff portal routes and modules

- `/admin/login` — admin/staff login only.
- `/admin/dashboard` — operational dashboard.
- `/admin/workers`, `/admin/worker-documents` — worker records, review and approval.
- `/admin/customers` — customer records managed by staff (no customer web account portal).
- `/admin/bookings`, `/admin/dispatch` — booking operations, manual assign/reassign and dispatch monitoring.
- `/admin/services`, `/admin/categories`, `/admin/packages`, `/admin/addons` — catalogue management.
- `/admin/zones`, `/admin/pricing` — service coverage and pricing configuration.
- `/admin/payments`, `/admin/refunds`, `/admin/wallets` — payment operations and refunds.
- `/admin/compensation-plans`, `/admin/shifts`, `/admin/earnings`, `/admin/payout-periods`, `/admin/payouts` — compensation and settlement.
- `/admin/issues` — support and dispute operations.
- `/admin/staff`, `/admin/roles`, `/admin/permissions` — staff accounts and access control.
- `/admin/content` — manage public website content, FAQs and informational pages.
- `/admin/settings`, `/admin/audit-logs` — configuration and auditing.

Menus and actions must be permission-aware. Enforce permissions server-side through middleware, policies or authorization checks; hiding UI elements is not sufficient.

## A.4 Admin authentication and authorization

- Customize the Starter Kit authentication flow so the admin/staff sign-in page is `/admin/login`.
- Admin/staff authentication should be restricted to accounts authorized for the administration portal; ordinary customer/worker identities must not gain access by merely being authenticated.
- Use the existing `users` table as the shared identity store unless a documented requirement justifies a separate authentication model. Use roles and granular permissions to distinguish `super_admin`, `admin` and staff roles; these role names are suggested defaults, not hard-coded business logic.
- Use Laravel authorization (middleware, policies and/or gates) and a permission package such as Spatie Laravel Permission if desired.
- Protect the admin route group with authentication and an explicit admin-access authorization layer. Redirect unauthorized authenticated users away from admin pages and return appropriate 403 responses for unauthorized actions.
- Remove, disable or avoid publishing customer/worker web registration and login routes from the web UI. Mobile/API auth endpoints remain separate and should not be accidentally disabled.
- Add rate limits, session security, password reset policy, audit logging and optional 2FA for administrator accounts according to deployment risk.

## A.5 Routing separation

Organize routes so public pages and protected admin routes are distinct. Example conceptual structure (adapt to the Starter Kit's existing routing conventions and middleware):

```php
// Public web routes
Route::get('/', [WebsiteController::class, 'home']);
Route::get('/about', [WebsiteController::class, 'about']);
Route::get('/services', [WebsiteController::class, 'index']);
Route::get('/services/{slug}', [WebsiteController::class, 'show']);
Route::get('/how-it-works', [WebsiteController::class, 'howItWorks']);
Route::get('/pricing', [WebsiteController::class, 'pricing']);
Route::get('/faq', [WebsiteController::class, 'faq']);
Route::get('/contact', [WebsiteController::class, 'contact']);
Route::post('/contact', [ContactController::class, 'store']);

// Admin routes: apply authentication AND explicit admin authorization.
Route::prefix('admin')->name('admin.')->middleware(['auth', 'admin.access'])->group(function () {
    Route::get('/dashboard', AdminDashboardController::class)->name('dashboard');
    // Resource routes and actions, each additionally authorized by policy/permission.
});
```

The login routes should be implemented with the Starter Kit's authentication mechanisms and customized to the `/admin/login` path. The snippet above is illustrative, not a complete route file; verify middleware names and route definitions against the installed Laravel 13 Starter Kit.

## A.6 Suggested React/Inertia page organization

```text
resources/js/
├── components/
│   ├── ui/                 # shared UI primitives
│   ├── forms/               # reusable form controls
│   ├── tables/              # data tables and filters
│   └── admin/               # admin-specific widgets
├── layouts/
│   ├── admin/               # sidebar, header, admin shell
│   └── website/              # public layout/navigation/footer
├── pages/
│   ├── admin/
│   │   ├── dashboard/
│   │   ├── workers/
│   │   ├── customers/
│   │   ├── bookings/
│   │   ├── dispatch/
│   │   ├── catalog/          # categories, services, packages, add-ons
│   │   ├── zones/
│   │   ├── payments/
│   │   ├── refunds/
│   │   ├── wallets/
│   │   ├── compensation/
│   │   ├── shifts/
│   │   ├── earnings/
│   │   ├── payouts/
│   │   ├── support/
│   │   ├── staff/
│   │   ├── content/
│   │   └── settings/
│   └── website/
│       ├── home.tsx
│       ├── about.tsx
│       ├── services/
│       ├── how-it-works.tsx
│       ├── pricing.tsx
│       ├── faq.tsx
│       ├── contact.tsx
│       └── legal/
├── hooks/
├── types/
└── utils/
```

## A.7 Recommended domain and controller organization

Keep business logic in the modular domain structure already defined in this document. Use thin Inertia controllers for web pages and separate API controllers for mobile/API use. Suggested controller namespaces include `App\Http\Controllers\Admin` for admin web controllers and `App\Http\Controllers\Website` for public pages, while preserving the existing API versioning structure.

The React Starter Kit replaces the proposed Filament UI, **not** the domain modules, authorization, validation, queues, API resources, business services, audit trail or database architecture. Reuse domain services/actions from web and API controllers rather than duplicating logic.

## A.8 Updated initial delivery scope

### Phase 1 — foundation and portal skeleton

- Install and configure Laravel 13 React Starter Kit with TypeScript and Inertia.
- Set up admin route namespace/prefix, login path `/admin/login`, admin-access middleware and secure logout.
- Implement roles and permissions; seed a first super-admin through a safe setup process (not a publicly accessible registration form).
- Build the admin layout (sidebar, header, responsive navigation), dashboard placeholder and permission-aware navigation.
- Build public website layout and initial Home, About, Services, FAQ, Contact and policy pages.
- Configure public content models/management plan, validation, testing, and separate web/API route groups.
- Ensure customer/worker login and registration are not available as public web pages; retain required API/mobile auth endpoints.

### Phase 2 — staff and operational records

- Staff CRUD, role assignment, permissions and audit logs.
- Worker onboarding/document review and customer records.
- Build React/Inertia data tables, search, filtering, pagination, detail pages and validated forms.

Continue with catalog/zones, booking and dispatch, service execution, payment/finance, support, security and pilot phases as outlined in the main roadmap.

## A.9 Updated package/UI choices

- **Laravel 13 React Starter Kit:** primary admin/public web UI foundation (React, TypeScript, Inertia).
- **Spatie Laravel Permission:** roles and permissions, if selected.
- **Spatie Laravel Settings:** structured application settings, if selected.
- **Laravel Reverb, Redis, Horizon/queue workers:** retain where required by realtime dispatch and background processing.
- **Filament:** not the primary dashboard UI for this project under this decision. Do not scaffold Filament resources for the admin UI. Any use of isolated Filament components or tooling would require a separate explicit decision.

## A.10 Scope exclusions for the web application

- No customer web login or registration.
- No worker web login or registration.
- No customer web dashboard or booking account portal.
- No worker web dashboard or worker operations portal.
- No web-based customer/worker account-management UI outside staff-managed records.

These exclusions do not remove customer and worker mobile applications, API authentication, worker location/availability APIs, dispatch, booking, service execution or financial features from the overall platform architecture.
