# Maidora API Gaps — Phase-Wise Implementation Plan

## Implementation Status

| Phase                      | Status                     | Notes                                                                                                                                         |
| -------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 Contract freeze          | Partially complete         | Security/error contracts and most enums are implemented; provider call and public API documentation remain outside the current provider scope |
| 1 P0 verification codes    | Complete                   | Start/completion codes, expiry, attempts, lockout, customer-only payloads                                                                     |
| 2 P0 booking payloads      | Complete                   | Worker site/customer details and customer assigned-worker details                                                                             |
| 3 P1 locale and schemas    | Complete                   | Persisted `en/hi` locale and enum casting                                                                                                     |
| 4 P1 chat and attachments  | Complete                   | Text/type contract, private images/PDF, and 10 MB limit                                                                                       |
| 5 P1 profile and P3 rating | Complete                   | Public worker profile/reviews and bidirectional rating endpoints                                                                              |
| 6 P2 earnings/payment      | Complete                   | Earnings range/summary, wallet removed, checkout expiry and retry contract                                                                    |
| 7 P3 hardening/calls       | Complete via chat fallback | Email required, enums frozen, raw-call access excluded; chat-only contact policy is used without a call provider                              |

## Latest Remaining-Gap Closure

The follow-up audit is complete:

- Catalogue search supports `q`, `sort`, category/zone filtering, and pagination.
- Customer and worker booking lists support status/date filters and pagination metadata.
- Worker onboarding and document submission values are enum-typed.
- Tracking, booking, and public profile worker identity use aligned `name` and `rating` fields.
- Chat sends return one message object.
- Start and completion verification payload fields are explicit and nullable.
- Calls remain chat-only until a real call bridge provider is configured.

**Source audit:** [api-gaps.md](./api-gaps.md)
**Audit date:** 13 December 2026
**Baseline:** the live API currently has 82 paths and the Laravel implementation already contains parts of the booking, chat, earnings, payment, dispatch, and worker domains.

---

## 1. Executive Summary

The API audit identifies 18 grouped gaps:

| Priority | Items        | Outcome                                                                                |
| -------- | ------------ | -------------------------------------------------------------------------------------- |
| P0       | P0-1 to P0-5 | Core booking start/complete verification and privacy-safe customer/worker payloads     |
| P1       | P1-1 to P1-4 | Complete public worker, chat, attachment, and locale contracts                         |
| P2       | P2-1 to P2-3 | Date-ranged earnings, MVP payment method cleanup, and checkout retry/lifetime behavior |
| P3       | P3-1 to P3-4 | Registration, enum, review-direction, and phone-contact correctness                    |

The only true blocker cluster is P0. P1-P3 should be implemented behind a versioned `/api/v1` contract; do not return experimental fields or new response shapes through unauthenticated endpoints.

### Review findings against the current codebase

- `WorkerJobController::start()` currently accepts a boolean `pin_verified` and `StartServiceAction` moves the booking to `in_progress` without a code.
- `CompleteServiceRequest` has only `checklist_snapshot` and `proof_paths`; `WorkerJobController::complete()` separately validates a legacy `checkout_otp`.
- `CompleteServiceAction` completes the booking and execution in one database transaction, but earning creation happens later and outside that transaction. P0-2 must make completion plus earnings atomic or explicitly idempotent.
- `WorkerJobController::formatBooking()` returns no customer, address, items, instructions, or access details.
- `BookingResource` has no assigned worker or verification block.
- Chat is already implemented for text/images and is participant- and booking-status-gated. It needs a stable `type` contract and broader attachment support.
- `UpdateMeRequest` permits free-form `preferences`, but `/me` has no locale field.
- Earnings has fixed 30-statement/50-entry limits and no date-range or aggregate summary.
- `PaymentMethod` still exposes `wallet`; checkout and retry already reuse a `Payment` record, but retry/checkout expiry semantics are not complete.
- The public worker profile and public review endpoints do not exist.
- Worker and customer rating behavior is currently customer-to-worker only, and is not explicitly direction-aware.

---

## 2. Contract and Security Decisions

The following decisions must be approved before implementation or included as explicit exit-gate choices.

1. **Code storage**
    - Generate four-digit start/completion codes cryptographically.
    - Store only a non-reversible hash or encrypted value, never an ordinary plaintext database column.
    - Keep a separate short-lived customer-visible value so the owner resource can return it. This must not be included in push payloads, logs, analytics, or worker resources.

2. **Code expiry**
    - Define `start_code_ttl` and `completion_code_ttl` in platform settings.
    - A recommended MVP default is 30 minutes for start and 60 minutes for completion.
    - Entering a status that should have a code generates or rotates it exactly once according to the state-transition rules.

3. **Failed attempts**
    - Reuse stable keys: `invalid_start_code`, `start_code_expired`, `invalid_completion_code`, and `completion_code_expired`.
    - Lock the code after five invalid attempts for 15 minutes.
    - Return HTTP `429` after lockout and create a staff-visible security/operations flag.

4. **Email**
    - Recommended: require a valid email for customer registration because the app promises invoices and receipts, but only make this change after testing existing OTP-only mobile accounts.
    - If product chooses email-less accounts for MVP, add an explicit account capability/exception and require email before invoice or receipt delivery.

5. **Wallet**
    - Remove `wallet` from the customer-facing `PaymentMethod` contract for MVP.
    - Do not remove existing database or admin-domain wallet support unless the project confirms no compatibility dependency.

6. **Rating direction**
    - Add an explicit `ratee` contract with `worker` or `customer`.
    - Customer API: only customer can rate a completed assigned worker.
    - Worker API: only assigned worker can rate the completed customer.
    - Infer direction only inside the server action; never accept arbitrary `worker_profile_id` or `customer_id` from the client.

7. **Call contact**
    - Recommended: implement a call bridge before exposing call actions.
    - Raw customer and worker phone numbers must never be returned to mobile apps.

---

## 3. Implementation Phases

## Phase 0 — Contract Freeze and Shared Primitives

**Duration:** 3-5 working days
**Goal:** Lock schemas and add reusable verification/security primitives before controllers are changed.

### Work

- Update the OpenAPI/Scramble annotations and generate an updated `api.json`.
- Inventory all responses that may expose:
    - Booking verification codes
    - Customer phone/address/access notes
    - Worker identity/profile data
    - Chat attachments
- Add shared stable API error helpers or exception keys where the project does not already provide them.
- Add/confirm settings for code TTL and attempt lockout.
- Lock enum values for:
    - Worker onboarding stage
    - Document submission status
    - Locale
    - Payment methods for MVP
    - Rating direction
- Decide and document P3-1 email behavior.

### Files likely affected

- `app/Settings/*`
- `app/Enums/*`
- `app/Providers/AppServiceProvider.php`
- `app/Http/Controllers/Api/V1/ApiController.php`
- `routes/api.php`

### Exit gate

- A contract review is complete for P0-P3.
- Product decisions for email, wallet, call bridge, code TTL, and retry behavior are recorded.
- No code or sensitive field is present in generated API examples, analytics mappings, or push notification schemas.

---

## Phase 1 — P0 Job Verification Codes

**Duration:** 5-7 working days
**Goal:** Make start and completion impossible without the correct customer-owned code.

### P0-1/P0-2/P0-3 database work

Add booking verification fields or a dedicated `booking_verifications` table. A dedicated table is preferred if codes, expiry, attempts, and state history must remain auditable.

At minimum support:

- `start_code_hash`
- `start_code_encrypted`
- `start_code_expires_at`
- `start_code_attempt_count`
- `start_code_locked_until`
- `completion_code_hash`
- `completion_code_encrypted`
- `completion_code_expires_at`
- `completion_code_attempt_count`
- `completion_code_locked_until`

For `arrived`, create or rotate the start code. For `in_progress`, create or rotate the completion code. Use database transactions and row locks to prevent concurrent regeneration or submission.

### Request and action changes

- Add `code` to a dedicated `StartServiceRequest`.
- Extend `CompleteServiceRequest` with `completion_code`, and remove legacy `checkout_otp` as a worker-supplied proof when P0-2 is complete.
- Move code validation out of `WorkerJobController` and into domain actions/services.
- Convert `StartServiceAction` to accept a code string rather than `pin_verified`.
- Keep repeated start idempotent:
    - Same valid code and already `in_progress` returns success.
    - Invalid code in an already-started booking does not reset timers.
- Complete service atomically:
    - Lock the booking and verification row.
    - Validate code and expiry.
    - Transition to `completed`.
    - Update execution/checklist/proofs.
    - Update assignment and worker availability.
    - Create or reconcile the earning entry.
    - Commit once.
- Make earning creation idempotent with a unique source key.

### Customer verification resource

Add `verification` to `BookingResource` only for:

- The owner of the booking
- Status `arrived` or `in_progress`
- The matching lifecycle phase

Rules:

- `start_code` is present only at `arrived`.
- `completion_code` is present only at `in_progress`.
- List endpoints and worker resources contain `null` or omit the block.
- Booking detail after completion omits the codes.
- Worker payload serialization must not have access to plaintext codes.

### Tests

Add Pest feature coverage for:

- Start with no code = `422`
- Wrong code = `invalid_start_code`
- Expired code = `start_code_expired`
- Fifth attempt = `429`
- Same valid code repeated = no status/timer reset
- Worker cannot read the code
- Non-owner cannot read the code
- Complete wrong/expired code
- Completion and earning rollback on a failure
- Completion retry cannot duplicate earnings

### Exit gate

- No worker API response contains a start or completion code.
- No push, log, analytics, or chat payload contains a code.
- Start and completion have passing contract, concurrency, privacy, and idempotency tests.

---

## Phase 2 — P0 Booking Payloads

**Duration:** 4-6 working days
**Goal:** Restore all assigned-job details to the correct actor with privacy-safe fields.

### P0-4 worker booking payload

Update `WorkerJobController::index()` and `show()` to use a dedicated worker booking resource rather than duplicated `formatBooking()` arrays.

From `accepted` onward include:

- `customer.id`
- `customer.display_name`
- masked customer phone
- address line fields, latitude/longitude, access notes only in detail
- booking items and instruction text
- `contact_policy`

Do not expose the raw customer address or access notes before assignment. Return `null` after cancellation. Exclude access notes from list responses.

Phone masking is view-level, not just a database helper:

- Mask at resource time
- Never expose raw phone in list/detail JSON
- Until P3-4 exists, no worker call button can use a raw number

### P0-5 customer booking payload

Add `worker` to `BookingResource` for `assigned` and later statuses:

- Worker profile id
- Display name
- Photo URL
- Rating
- Jobs completed
- Languages
- Verified status

Retain worker data through `completed` and invoices. Remove/hide it before `assigned`.

### Authorization and eager loading

- Reuse `ExecutionGuard` and active assignment checks.
- Eager load only required relations.
- Build separate customer and worker resource variants instead of making one resource authorization-dependent in ad hoc conditions.
- Keep address/customer snapshots immutable when a live profile/address changes.

### Tests

- Worker list omits access notes
- Worker detail includes access notes
- Worker payload before assignment has no customer/address
- Customer cannot see another customer's address
- Customer detail has worker from `assigned` onward
- Worker remains in completed/cancelled payload only according to the product privacy rule
- Masked phone format is stable

### Exit gate

- The customer and worker apps can render core job-detail screens without extra private endpoints.
- Cross-tenant and pre-assignment payload tests pass.

---

## Phase 3 — P1 Account Locale and Stable Schemas

**Duration:** 3-5 working days
**Goal:** Implement the bilingual account preference and tighten documented request contracts.

### P1-4 locale

Add a nullable `locale` column to `users` or a dedicated identity preference table. `UserResource` and `UpdateMeRequest` expose only `en | hi` for MVP.

Resolution order:

1. Authenticated persisted `locale`
2. `Accept-Language`
3. `en`

Keep the enum open for later locales. Do not add country/brand-specific fallback logic into resources.

Update `MeController::update()` transactionally and include locale in `/me`.

### Contract cleanup

- Document chat request/response in Scramble.
- Freeze P3-2 onboarding and document submission values with backed enums.
- Replace free-form onboarding/storage usage with enum values.
- Add database constraints or enum-safe validation for all newly frozen values.

### Tests

- Locale persisted across `/me` update and reinstall-style re-login
- Invalid locale rejected
- Accept-Language fallback
- Default `en`
- Worker/customer can both persist locale
- Existing preferences still work

### Exit gate

- `/me` round-trips locale and the mobile app can restore it after reinstall.
- API schema exposes locale as an enum, not free-form JSON.

---

## Phase 4 — P1 Chat and Attachments

**Duration:** 4-6 working days
**Goal:** Produce one documented chat contract with text and secure attachments.

### P1-2/P1-3

Keep the existing `booking`/`conversation` route structure. Standardize message creation with:

```json
{
    "type": "text",
    "body": "I'm at the gate",
    "attachments": []
}
```

Supported types:

- `text`
- `image`
- `file`

Allowed attachment MIME types:

- `image/jpeg`
- `image/png`
- `application/pdf`

Maximum size:

- 10 MB per file
- 5 files per message

Preserve existing `images` input as a deprecated compatibility alias for one release only, or remove it once mobile consumers are confirmed migrated.

Add server-side EXIF stripping for JPEG/PNG before storing private attachments. PDF validation must verify MIME/signature and avoid executable or HTML content.

Add attachment metadata to the message resource:

- `id`
- `mime_type`
- `size`
- `name`
- `download_url` or attachment index

Keep private attachment retrieval behind participant authorization and `Storage::disk('local')` or a private object disk.

### Server behavior

- `can_send_messages` remains false after completion.
- Re-check the writable state inside `SendBookingChatMessageAction`, not only in FormRequest authorization.
- Lock the booking and active assignment during message creation.
- Prevent message sending after reassignment/cancellation.
- Strip or reject EXIF GPS and sensitive image metadata.

### Tests

- Text contract
- JPEG/PNG/PDF accepted
- Unsupported MIME and oversized files rejected
- Participant only can retrieve attachment
- No GPS metadata remains
- Sending after completion returns authorization error
- Sending after reassignment/cancellation rejected
- File and text attachment combinations

### Exit gate

- Existing chat tests pass unchanged or migrate intentionally.
- Scramble documents request and response schemas.
- Private attachment tests cover cross-participant access.

---

## Phase 5 — P1 Public Worker Profiles and P3 Rating Direction

**Duration:** 5-7 working days
**Goal:** Expose safe public worker profiles/reviews and explicitly define both review directions.

### P1-1

Add routes:

- `GET /api/v1/workers/{worker}/profile`
- `GET /api/v1/workers/{worker}/reviews?per_page=20`

Profile fields:

- ID
- Name
- Photo URL
- Rating
- Jobs completed
- Member since
- Repeat customer rate
- Languages
- Services
- Verification status and valid until

Only approved/public-ready workers may appear. Hide suspended, rejected, or incomplete profiles.

Use paginated review data and expose reviewer as first name plus initial only.

### P3-3

Add or update rating routes to support both directions:

- Customer `POST /api/v1/bookings/{booking}/rating`
- Worker `POST /api/v1/worker/bookings/{booking}/rating`

For each direction, validate:

- Booking completed
- Caller owns the booking or active assignment
- Ratee is the current counterparty
- One rating per booking and direction

If backward compatibility is required, keep the existing customer route and infer `ratee=worker` there, but document it; do not add an arbitrary `ratee_id` field.

### Tests

- Public profile hides private worker fields
- Public reviews paginate and anonymize names
- Customer can rate assigned worker once
- Worker can rate completed customer once
- Worker cannot rate before completion
- Non-participant cannot rate
- Cross-tenant ratee IDs rejected

### Exit gate

- Profile/review endpoints are public and cache-safe.
- Rating direction has no ambiguous subject and no duplicate reviews.

---

## Phase 6 — P2 Earnings, P2-2 Wallet, and P2-3 Checkout

**Duration:** 5-8 working days
**Goal:** Make financial responses date-aware and remove ambiguous MVP payment behavior.

### P2-1 earnings

Update `GET /api/v1/worker/earnings` to accept:

- `from`
- `to`
- `group_by=day|week|month`
- `per_page` for entries

Rules:

- `from <= to`
- Maximum inclusive range configured in platform settings
- Invalid ranges return `422`
- Grouped statements remain in daily storage, with summary aggregated server-side

Return:

- `summary.gross_minor`
- `summary.net_minor`
- `summary.available_minor`
- `summary.reserved_minor`
- `summary.paid_minor`
- `summary.jobs_count`
- `summary.currency`
- `daily_statements`
- `entries`

All totals must come from minor-unit integer fields. Do not calculate money client-side.

Add a request object and query scope for date filtering. Add a database index on `(worker_profile_id, earning_date)` and `(worker_profile_id, earned_at)` if missing.

### P2-2 wallet

Remove `Wallet` from the API-facing payment method enum used by customer checkout. Reject it with normal enum validation.

Keep existing internal wallet/admin methods only until a dedicated wallet roadmap is approved.

### P2-3 checkout

Add `expires_at` to `checkout_payload`.

Fix retry semantics:

- Retry reuses the same `Payment` id.
- Retry creates a new immutable attempt.
- The provider call and database update use idempotency keys.
- A terminal successful payment cannot be retried.
- A completed or expired checkout cannot create a second charge.
- Retry after failure returns the same payment and a new attempt/checkout session.

Document the retry response and provide a stable `retry_allowed` field.

Optional saved cards:

- Add `GET /api/v1/payment-methods` only after a provider-supported tokenization flow is selected.
- Do not store raw card numbers or PAN data.

### Tests

- Date-range inclusive filtering
- Summary totals match statements and entries
- Invalid date range rejected
- Wallet is rejected at checkout and retry
- Checkout includes expiry
- Retry preserves payment id
- Retry creates one provider attempt and no duplicate charge
- Successful retry cannot duplicate capture

### Exit gate

- Worker earnings totals use server-calculated minor units.
- No wallet checkout is accepted in the MVP API.
- Retry has passing idempotency/concurrency tests.

---

## Phase 7 — P3-4 Calls and Final P3 Hardening

**Duration:** 3-5 working days
**Goal:** Remove raw phone access and finish correctness gaps.

### P3-1 email

Apply the approved Phase 0 decision to `RegisterCustomerRequest` and its action/tests. If required, reject registration missing email and support staff account creation separately.

### P3-2 enums

Complete enum freezing for any remaining `onboarding_stage` and `submission_status` exposure.

### P3-4 call bridge

Recommended endpoint:

```http
POST /api/v1/bookings/{booking}/call
```

Response:

```json
{
    "masked_number": "…",
    "expires_at": "2026-12-13T10:45:00+05:30"
}
```

Implementation:

- Verify current booking participant and active booking state.
- Call a provider-agnostic bridge adapter.
- Store only provider call id and expiry, not raw phone numbers.
- Apply call rate limits and audit call creation.
- Mask numbers in every response.
- If no call provider is available by launch, remove the Call button and route the UI to chat.

### Tests

- Email decision enforced
- All enum values serialize to stable strings
- Unknown enum value rejected
- Call bridge participant authorization
- Call expiry and rate limit
- No raw phone number in call, booking, worker, or customer payload

### Exit gate

- P3 checklist has no unresolved ambiguity.
- All API payloads are enum-safe and privacy-safe.

---

## 4. Cross-Phase Test Strategy

### Feature test layout

Keep tests in the existing Pest structure:

- `tests/Feature/Api/V1/WorkerDispatchAndExecutionTest.php`
- `tests/Feature/Api/V1/BookingChatApiTest.php`
- `tests/Feature/Api/V1/CustomerProfileAndAddressTest.php`
- `tests/Feature/Api/V1/BookingLifecycleTest.php`
- Add focused files only for distinct domains:
    - `PublicWorkerProfileTest.php`
    - `JobVerificationTest.php`
    - `WorkerEarningsApiTest.php`
    - `PaymentCheckoutLifecycleTest.php`

### Required test categories

- Authentication and authorization
- Cross-customer and cross-worker isolation
- Request validation and stable error keys
- Idempotency and concurrent retry
- Atomic database completion and rollback
- Private resource attachment authorization
- Enum serialization and unknown-value rejection
- Date-range and minor-unit money calculations
- Worker and customer privacy-field visibility
- Push/log/analytics non-leakage

### Concurrency tests

At minimum test:

- Two workers cannot start/complete the same code exchange
- Five failed code attempts lock correctly
- Expired code does not change status
- Two earnings calculations for one booking produce one entry
- Two payment retries cannot create duplicate charges
- Two chat sends after completion cannot race past the state lock

---

## 5. Observability and Operations

- Use a structured key such as `api.gap` or `booking.verification` for security events; never log code values.
- Add staff-visible flags for repeated invalid codes and suspicious customer/worker mismatches.
- Emit metrics for:
    - Invalid/expired start codes
    - Invalid/expired completion codes
    - Chat attachment rejection
    - Earnings summary query latency
    - Payment retry duplication attempts
    - Call bridge creation failures
- Add audit events for code generation, code invalidation, code lockout, worker reassignment, and call bridge creation.

---

## 6. Delivery Order

| Phase | Scope                                  | Priority | Exit condition                                      |
| ----- | -------------------------------------- | -------- | --------------------------------------------------- |
| 0     | Contract freeze, decisions, primitives | P0       | Schemas and security rules approved                 |
| 1     | P0-1/P0-2/P0-3 verification            | P0       | Start/complete and customer code privacy verified   |
| 2     | P0-4/P0-5 actor payloads               | P0       | Worker/customer detail payloads complete            |
| 3     | P1-4 locale + P3-2 enums               | P1/P3    | Locale and enum contracts stable                    |
| 4     | P1-2/P1-3 chat                         | P1       | Chat text/attachment contract complete              |
| 5     | P1-1/P3-3 profile/reviews/rating       | P1/P3    | Public worker profile and rating direction complete |
| 6     | P2 earnings/wallet/checkout            | P2       | Financial and retry contracts stable                |
| 7     | P3-1/P3-4 email/calls                  | P3       | Registration and contact policy finalized           |

P0 work must ship before mobile end-to-end booking work starts. P1-P2 can then proceed independently where dependencies are complete, but all phases must share the single generated API spec.

---

## 7. Definition of Done

A gap is done only when:

1. Laravel request validation and domain authorization are implemented.
2. The response is documented in the generated API spec.
3. List/detail/privacy behavior is tested.
4. Stable error keys are tested.
5. Cross-actor and cross-customer authorization tests pass.
6. Idempotency and concurrency behavior pass.
7. Sensitive values do not appear in worker resources, push payloads, logs, analytics, or public endpoints.
8. The narrow relevant Pest suite passes.
9. Pint and the project CI check pass for changed PHP files.
