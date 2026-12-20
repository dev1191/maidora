# Maidora v2 Implementation Plan — Removed, Changed & Added

---

## 1. Removed

- **API Routes (`routes/api.php`):**
    - `POST /v1/worker/availability/pause` (breaks happen only at admin-set lunch)
    - `PATCH /v1/worker/work-mode` (don't build; admin sets all hours)
    - `GET /v1/catalog/categories`
    - `GET /v1/catalog/services`
    - `GET /v1/catalog/services/{service}`
- **Request / Response Fields:**
    - Drop `service_package_id` and `addon_ids` from `POST /v1/bookings/quote` and `POST /v1/bookings` (replaced by `duration_minutes`).
- **Website Routes & Pages (`routes/web.php`):**
    - Remove `/services`, `/services/{slug}`, and `/pricing` (and their React pages) if v2 no longer sells individual service packages on the public website.

---

## 2. Changed (Existing)

- **Existing APIs (P0 — 12 endpoints):**
    - `GET /v1/bookings/slots` — add `worker_id`, `duration_minutes`; enforce admin hours & lunch (`max_duration_minutes`, `ends_by`, `limit_reason`)
    - `POST /v1/bookings/quote` — add `duration_minutes`, `preferred_worker_id`, `customer_pack_id`; `422` on lunch/hours/duration
    - `POST /v1/bookings` — add `customer_pack_id`; return `status_v2`, `ends_at`, `wait_ends_at`, `pack_visit`, `ended_by`
    - `POST /v1/bookings/{booking}/extend` — add `pay_with` (`pack` | `card`); `409` on `next_slot_booked` / `lunch_break` / `closing_time`
    - `POST /v1/bookings/{booking}/cancel` & `/reschedule` — return `pack_visit_returned`, `late_cancel_fee`; enforce slot rules
    - `POST /v1/worker/availability/online` — `409` `outside_work_area` or `not_present`
    - `POST /v1/worker/bookings/{booking}/arrived` & `/complete` — punctuality bonus/penalty on `arrived`; `complete` for early finish
    - `GET /v1/worker/offers`, `/earnings`, `/payouts/{payout}` — `offer_type`, `respond_by`, `visits_together`; day-pay statement lines
- **Existing Tables (Add Columns):**
    - `customer_addresses` — `home_profile` (`json`, nullable)
    - `worker_profiles` — `working_hours` (`json`), `lunch_start`, `lunch_end`, `attendance_rules_accepted_at`
    - `worker_shifts` — `delay_minutes`, `delay_reason`, `appeal_reason`, `appeal_status`
- **Admin Panel & Settings (`database/settings/`):**
    - Add a settings migration (no `settings` table schema change) for: grace time (minutes), on-time bonus, late penalty, absent penalty, late-cancel fee, and door wait time (minutes), exposed in `/admin/settings`.
    - Worker working hours & 1-hour lunch per weekday (`/admin/workers/{id}`)
    - Plan day pay & rating rules (`/admin/compensation-plans`)
    - Leave approval & attendance appeal review (`/admin/shifts`)

---

## 3. Added (New)

- **New Table (1):**
    - `worker_leaves` (`worker_profile_id`, `leave_date`, `reason`, `status`)
- **P0 New APIs (11 — Must build before launch):**
    - Customer: `GET /v1/home`, `GET /v1/instant/quote`, `GET /v1/me/packs/{customerPack}`, `GET /v1/bookings/{booking}/extend-options`, `POST /v1/bookings/{booking}/finish-early`
    - Partner: `GET /v1/worker/availability`, `GET /v1/worker/today`, `POST /v1/worker/attendance/check-in`, `GET /v1/worker/plan`, `GET /v1/worker/leave`, `POST /v1/worker/leave`
- **P1 New APIs (15 — Build next):**
    - Customer: `GET /v1/offers/starter-pack`, `GET /v1/favorites/workers/next-slots`, `POST /v1/bookings/{booking}/alternative`, `POST /v1/bookings/{booking}/coming`
    - Partner: `GET /v1/worker/plans`, `GET /v1/worker/attendance-rules`, `POST /v1/worker/attendance-rules/accept`, `POST /v1/worker/day/start`, `POST /v1/worker/day/delay`, `GET /v1/worker/attendance`, `DELETE /v1/worker/leave/{leave}`, `POST /v1/worker/bookings/{booking}/eta`, `POST /v1/worker/bookings/{booking}/release`, `POST /v1/worker/bookings/{booking}/no-show`, `GET /v1/worker/statements/{date}`
- **P2 New APIs (7 — Can wait):**
    - Customer: `PATCH /v1/addresses/{address}/home-profile`
    - Partner: `PATCH /v1/worker/availability`, `POST /v1/worker/attendance/{attendance}/appeal`, `GET /v1/worker/ratings`, `GET /v1/worker/regulars`, `GET /v1/worker/issues/{issue}`, `POST /v1/worker/issues/{issue}/reply`

---

## 4. Files, Migrations & Seeders

- **Migrations to Add:**
    - `database/migrations/*_create_worker_leaves_table.php`
    - `database/migrations/*_add_v2_columns_to_customer_addresses_worker_profiles_and_shifts.php`
    - `database/settings/*_add_v2_attendance_and_penalty_settings.php`
- **Seeders to Update (No removals):**
    - `database/seeders/` — seed default Bronze–Diamond compensation plans, default worker working hours + 1-hour lunch, and sample `worker_leaves` for demo/fresh installs.
- **Files to Remove / Retire:**
    - None required to delete immediately; only remove the 5 unused route entries in `routes/api.php` (`POST /v1/worker/availability/pause` and `GET /v1/catalog/*`). Keep `Service`, `ServiceCategory`, `ServicePackage`, `Addon` models/migrations/seeders.
- **Controllers / Actions to Add or Update:**
    - Add: `V2HomeController` (or `HomeController` for `/v1/home`, `/v1/instant/quote`), `WorkerAttendanceController` (`/v1/worker/today`, `/attendance/check-in`, `/leave`, `/plan`, `/availability`).
    - Update: `routes/api.php`, `BookingController.php`, `WorkerJobController.php`, `WorkerAvailabilityController.php`, `ServicePackController.php`, `AdminWorkerController.php`, `AdminShiftController.php`, `AdminSettingsController.php`.
