# Customer API Workflow Audit — Issues

Test file: `tests/Feature/ApiWorkflow/CustomerWorkflowApiTest.php`
Run: `php vendor/bin/pest tests/Feature/ApiWorkflow/CustomerWorkflowApiTest.php --compact`
Result: **22 tests, 16 passed, 6 failed** (277 assertions). Every remaining failure is a genuine API-vs-workflow mismatch (no app code was changed; test-side bugs found during iteration — FAQ grouping shape, coupon/credits int-vs-float strict asserts, notification-preferences payload, booking factory dates — were fixed in the test file).

Source of truth checked: `docs/Maidora-API-Workflow-Customer-Worker.pdf` (customer §2, steps 1–17) vs `routes/api.php` (prefix `/api/v1`, Sanctum Bearer, envelope `{message,data,meta,errors}`).

## Summary by workflow step

| Step | Name                                      | Verdict                                    | Issues                                 |
| ---- | ----------------------------------------- | ------------------------------------------ | -------------------------------------- |
| 1    | Launch `GET /v1/config` only              | ✅ Pass                                    | —                                      |
| 2    | OTP request/verify                        | ✅ Pass                                    | (see CUST-01 for step 3 knock-on)      |
| 3    | Register customer                         | ❌ Fail                                    | CUST-01                                |
| 4    | Profile/address/safety/devices            | ✅ Pass                                    | —                                      |
| 5    | Home/discovery/content                    | ✅ Pass                                    | —                                      |
| 6    | Packs/coupon/purchase/credits             | ✅ Pass                                    | —                                      |
| 7    | Choose pro/favorites/certificate          | ✅ Pass                                    | —                                      |
| 8    | Instant preview, slots                    | ✅ Pass (preview+slots); quote duration ❌ | CUST-03                                |
| 9    | Instant quote→booking                     | ⚠️ Partial (happy path ✅)                 | CUST-02, CUST-03                       |
| 10   | Scheduled slots→quote→booking             | ✅ Pass                                    | (negative missing-quote case: CUST-02) |
| 11   | Online payment checkout/poll/retry        | ✅ Pass                                    | CUST-06 (doc-only)                     |
| 12   | Tracking/chat/call/share/notifications    | ❌ Fail                                    | CUST-04                                |
| 13   | Cancel/reschedule/alternative             | ✅ Pass                                    | —                                      |
| 14   | Extend-options/extend/coming/finish-early | ✅ Pass                                    | —                                      |
| 15   | Rating/tip/favorite/invoice               | ✅ Pass                                    | CUST-07 (doc-only)                     |
| 16   | Issues/support tickets                    | ❌ Fail                                    | CUST-05                                |
| 17   | Referrals/privacy/export/logout/delete    | ✅ Pass                                    | —                                      |
| E2E  | Sequential journey 1→17                   | ⚠️ Blocked at step 12 (tracking 500)       | CUST-04                                |

No step is fully blocked: every endpoint is reachable; failures are contract/robustness defects listed below. The sequential journey (`e2e: step 1-17 …`) proceeds through steps 1–12 (config→OTP→profile→address→home→packs→favorite→instant preview→quote→booking→assignment) and dies at `GET /bookings/{id}/tracking` (CUST-04); steps 13–17 of the journey are covered by the focused tests.

## Issues

### CUST-01 — Register-after-OTP sequence from the PDF is impossible (step 3)

- **Severity:** major
- **Endpoint:** `POST /api/v1/auth/register/customer` after `POST /api/v1/auth/otp/verify`
- **Expected (PDF step 2→3):** verify returns `data.token` + `is_new_user:true` for a new phone; the new user then calls register with `{name, phone, email (required, unique), referral_code?, device_name?}` and gets `201` with a token.
- **Actual:** `422` — `{"message":"An account with this phone number already exists.","errors":{"phone":["An account with this phone number already exists."]}}`. OTP verify auto-creates the user (+ customer profile) even for `purpose:"login"` with no email, so the documented register call can never succeed for the same phone. Standalone register (no prior OTP) works and returns `201` (verified), email-required and email-unique both `422` correctly.
- **Evidence:** test `step 3: register customer AFTER OTP verify (PDF sequence) succeeds`
- **Suggested fix:** either (a) make verify not persist a full account for new users until register, or make register idempotently complete/update the OTP-created pending account (set name/email on the existing user, return `201`/token), or (b) amend the PDF to say email/name are collected on verify (`purpose:"registration"` already requires email there) or via `PATCH /v1/me`, and drop the separate register step for OTP-verified users.

### CUST-02 — `POST /v1/bookings` without `quote_id` returns 500 instead of 422 (steps 9/10)

- **Severity:** major
- **Endpoint:** `POST /api/v1/bookings {}`
- **Expected (PDF steps 9/10):** `quote_id` REQUIRED → `422` validation error in the standard envelope (`data:null`, `errors.quote_id`).
- **Actual:** `500` — `Undefined array key "quote_id"` at `BookingController.php:86` (`$validated['quote_id']`). The request does not declare `quote_id` required, and the controller reads it unguarded. Happy path, scheduled-without-`scheduled_start_at` (`422` ✅), consumed-quote reuse (`422` ✅) all behave correctly.
- **Evidence:** test `step 9/10: instant booking needs no scheduled_start_at; scheduled without it is rejected; quote single-use` (final assertion)
- **Suggested fix:** add `'quote_id' => ['required', ...]` to `CreateBookingRequest` (and/or use `$validated['quote_id'] ?? null` with a validation exception). Return the envelope-shaped 422.

### CUST-03 — Quote ignores `duration_minutes`; hourly (non-package) pricing not honored (steps 8/9)

- **Severity:** major
- **Endpoint:** `POST /api/v1/bookings/quote {booking_type:"instant", latitude, longitude, duration_minutes:120}`
- **Expected (PDF step 9):** `duration_minutes` 30–480 XOR `service_package_id`; response `data.duration_minutes` should be the requested duration priced hourly.
- **Actual:** `201` but `data.duration_minutes = 60` — the request's `duration_minutes` is silently dropped and a default/nearest 60-minute package is quoted. The `service_package_id` variant works correctly (existing tests confirm package+addon pricing). Latitude/longitude XOR address **is** accepted ✅.
- **Evidence:** test `step 8/9: quote accepts latitude+longitude XOR address and duration_minutes XOR service_package_id`
- **Suggested fix:** if hourly mode is intended, resolve/create the quote from `duration_minutes` × hourly rate (respecting 30–480) in `CreateQuoteRequest`/quote action; otherwise reject `duration_minutes`-only quotes with 422 and remove it from the PDF. Do not silently substitute a different duration.

### CUST-04 — `GET /v1/bookings/{id}/tracking` 500s when `scheduled_start_at` is null — hits real instant bookings (step 12)

- **Severity:** blocker
- **Endpoint:** `GET /api/v1/bookings/{booking}/tracking`
- **Expected (PDF step 12):** `200` tracking payload for any owned booking (instant bookings have no scheduled start by design).
- **Actual:** `500` — `Call to a member function toIso8601String() on null` at `BookingTrackingController.php:34` (`$booking->scheduled_start_at->toIso8601String()`, same line 35 for end). Reproduced twice: (a) on a booking with null dates, and (b) in the sequential journey on a booking created through the real instant API (`POST /bookings/quote` → `POST /bookings`), whose `scheduled_start_at` is null. With dates present the endpoint returns `200` with worker/execution payload ✅.
- **Evidence:** tests `e2e: step 1-17 sequential customer journey (instant)` and `step 12: tracking handles booking without scheduled_start_at`
- **Suggested fix:** null-safe serialization: `'scheduled_start_at' => $booking->scheduled_start_at?->toIso8601String()` (and end). Consider exposing the instant dispatch/ETA time instead for instant bookings.

### CUST-05 — Standalone support-ticket creation 500s when `priority` is supplied (step 16)

- **Severity:** major (blocker for the documented `priority` field; omitting it works)
- **Endpoint:** `POST /api/v1/support/tickets {subject, category, description, priority:"normal"}`
- **Expected (PDF step 16 / controller docblock):** `201` ticket; `priority` optional enum `low|normal|high|urgent`.
- **Actual:** `500` — `TypeError: CreateSupportTicketAction::execute(): Argument #5 ($priority) must be of type SupportTicketPriority, string given` (`SupportTicketController.php:67`). Validation uses `Rule::enum(...)` but `validated()` returns the raw string, which is passed straight into the enum-typed action parameter. Booking-issue creation (`POST /bookings/{id}/issues` → ticket) ✅, ticket show/list/message ✅ (covered in same test up to the failing call).
- **Evidence:** test `step 16: booking issue opens ticket, support tickets CRUD + messages`
- **Suggested fix:** cast in controller: `SupportTicketPriority::from($validated['priority'] ?? 'normal')` (or `->enum()`), or relax the action signature. Add a regression test creating a ticket with an explicit priority.

### CUST-06 — Doc-only: unauthenticated `GET /v1/payments/{payment}` returns minimal shape (step 11)

- **Severity:** minor / doc-only
- **Endpoint:** `GET /api/v1/payments/{payment}` without Bearer
- **Expected (PDF step 11):** app polls payment state (implicitly authenticated, full payment payload).
- **Actual:** by design (gateway redirect safety-net) it returns `200 {data:{id,status}}` only when unauthenticated. With a Bearer token the full payment payload is returned ✅ (verified). No functional defect for the documented app flow.
- **Suggested fix:** note in the PDF/OpenAPI that unauthenticated polls return `{id,status}` only, or require auth for non-redirect calls.

### CUST-07 — Doc-only: booking status stays `pending` at creation; invoice is a PDF, not the JSON envelope (steps 9/15)

- **Severity:** minor / doc-only
- **Endpoints:** `POST /api/v1/bookings` (instant), `GET /api/v1/bookings/{id}/invoice`
- **Expected:** PDF says instant booking goes `pending → searching` with dispatch "right away"; envelope section says _every_ response is `{message,data,meta,errors}`.
- **Actual:** instant creation returns `201` with `status:"pending"` (searching begins when dispatch runs — acceptable, but worth stating). Invoice returns a binary PDF download (`Content-Type: …pdf`, HTTP 200), bypassing the envelope entirely; `POST …/invoice/email` correctly returns the envelope ✅.
- **Suggested fix:** document both exceptions in the PDF (async pending→searching; invoice = binary PDF).

## Passed steps (verified contracts)

- **Step 1:** `GET /v1/config` → `200`, envelope with `data.maintenance.enabled`, `app`, `locale`, `currency`, `booking`; no auth needed. (`step 1: config…`)
- **Step 2:** OTP request (`app_type:"customer"`) → `202 {challenge_id,expires_at,resend_after_seconds}`; verify → `200 {token,token_type:"Bearer",is_new_user:true,user}`. (`step 2: OTP…`)
- **Step 3 (standalone):** register → `201` Bearer; missing email → `422`; duplicate email → `422`; referral code path covered by existing tests.
- **Step 4:** `GET/PATCH /v1/me`; addresses create/list/patch/delete + `PATCH …/home-profile` (`rooms` persisted); emergency contacts CRUD with **max-5 enforced (6th → 422)**; devices create/list/delete (push token not leaked).
- **Step 5:** `GET /v1/home` (active/upcoming/pack fields), `GET /v1/campaigns`, `GET /v1/offers/starter-pack`, `GET /v1/favorites/workers/next-slots`, `GET /v1/content/faqs` (grouped by category), `GET /v1/content/pages/{slug}` + list.
- **Step 6:** `GET /v1/packs`; coupon validate (valid → discount amount; invalid → `422`); pack purchase cash → `201 pending_payment` with `customer_pack_id`; `GET /v1/me/packs` + `/{customerPack}`; `GET /v1/customer/credits` → `{balance,currency,is_frozen,transactions}`.
- **Step 7:** `GET /v1/workers/{id}/profile` + `/reviews` public (`200` unauthenticated); `verification-certificate` requires auth (`401` anon, `200` with Bearer); favorite POST `201 {favorited:true}` → list → DELETE `{favorited:false}`.
- **Step 8:** `GET /v1/instant/quote?zone_id=` and `?latitude=&longitude=` → `{eta_minutes,options[{duration_minutes,price,available}]}` and **creates no quote** (asserted count unchanged); `GET /v1/bookings/slots?zone_id+date+service_package_id` and `duration_minutes` variant both `200`.
- **Step 9 (happy path):** instant quote (`address_id` or lat/lng, package, addons, `idempotency_key`) → `201 {quote_id,total,…}`; booking create `{quote_id, payment:{method:cash|online}}` → `201 pending`, no `scheduled_start_at` needed; quote single-use (reuse → `422`); booking idempotent replay covered by existing tests.
- **Step 10:** scheduled quote → create **with** `scheduled_start_at` → `201 pending` with the exact start echoed; appears as `data.upcoming_visit` on `GET /v1/home`; without `scheduled_start_at` → `422`; slot capacity re-check covered by existing tests.
- **Step 11:** `GET /v1/payment-gateways`; `POST /v1/payments/checkout {booking_id,payment:{method:online,gateway:razorpay}}` → `201 {payment,checkout_payload}`; `GET /v1/payments/{id}` poll ✅; `GET /v1/payments` list ✅; `POST /v1/payments/{id}/retry` ✅. Webhook is server-to-server (existing Phase-6 tests verify dedupe/capture).
- **Step 12 (except CUST-04):** bookings list/show; chat show → conversation, messages GET/POST (text + image attachment, attachment GET `200` participant-only); call → `{masked_number,expires_at}`; share → `201 {url,expires_at,message}`; notifications list/read/read-all/preferences GET+PATCH (`{preferences:[{type,category,enabled}]}`)/test-push.
- **Step 13:** cancel with `reason_code` → `cancelled`; reschedule `{scheduled_start_at}` → `200`; alternative `{preferred_worker_id}` → `200` with preferred worker (and pending→searching per existing tests).
- **Step 14:** `extend-options` → `{options:[{minutes,price,available,…}]}`; extend `{minutes,payment}` → `201 payment_status:"pending"` (minutes applied on capture, per existing tests); `coming` → `200 {booking_id,acknowledged_at}`; `finish-early` → `200 {checkout_otp,status}`.
- **Step 15:** `GET /v1/rating-tags`; rating `{rating,comment,tags}` → `201` (duplicate → `422`, existing tests); tip `{tip:{amount_minor,currency},payment}` → `201 tip_amount`; favorite worker ✅; invoice PDF `200` + invoice email `200 {sent_to}` (see CUST-07).
- **Step 16 (except CUST-05):** `POST /bookings/{id}/issues {category,severity,title,description}` → `201 {id,ticket_id}`; ticket show/list; ticket messages POST → `201`.
- **Step 17:** `GET /v1/referrals` → `{code,is_active,stats,referrals}`; `GET /v1/me/privacy` → `{marketing_consent,marketing_consent_at}`; `POST /v1/me/data-export` → `200 {export_id,status:"ready",download_url,data}`; download `200`; logout revokes the Sanctum token (asserted token row deleted — in-test re-auth is guard-cached, so the suite asserts DB revocation rather than a follow-up 401); `DELETE /v1/me` → `{deleted:true,status:"deleted"}`.

## Blocked

- Nothing fully blocked. The sequential E2E journey stops at step 12 due to CUST-04; its remaining steps (13–17) are verified by the focused tests above.
- `GET /v1/zones/check` / waitlist and campaigns detail were not exercised (not steps 1–17 endpoints; covered by existing tests).

## Issue index

| ID      | Step | Severity       | One-liner                                                            |
| ------- | ---- | -------------- | -------------------------------------------------------------------- |
| CUST-01 | 3    | major          | PDF register-after-OTP flow impossible (422 duplicate phone)         |
| CUST-02 | 9/10 | major          | Missing `quote_id` → 500 instead of 422                              |
| CUST-03 | 8/9  | major          | Quote silently ignores `duration_minutes` (returns 60)               |
| CUST-04 | 12   | blocker        | Tracking 500s on instant bookings (null `scheduled_start_at`)        |
| CUST-05 | 16   | major          | Support-ticket create with `priority` → 500 TypeError                |
| CUST-06 | 11   | minor/doc-only | Unauthenticated payment poll returns `{id,status}` only              |
| CUST-07 | 9/15 | minor/doc-only | Instant stays `pending` at creation; invoice bypasses envelope (PDF) |
