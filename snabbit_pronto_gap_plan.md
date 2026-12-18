# Snabbit / Pronto-Style 10–15 Min Instant House-Help Plan

Maidora already has the core foundation (Instant & Scheduled bookings, Zones, Redis GEO worker tracking, Echo/WebSockets, Service Packs, Shifts, Compensation Plans, and Admin CRUD). Below is what needs to change in the **Backend API** and **Admin** to match **Snabbit / Pronto** (10–15 minute hyperlocal house-help for cleaning, dishwashing, laundry, and kitchen prep).

---

## 1. Live Hyperlocal ETA & Serviceability Check (Pre-Booking)

Snabbit/Pronto show **"Arriving in 12 mins"** on the home screen before the customer even picks a service.

- **Backend API:**
    - Add `GET /api/v1/availability/eta?lat=...&lng=...` returning:
        - `serviceable: bool` (zone geofence match)
        - `eta_minutes: int` (e.g. `10–15` based on nearest online worker distance + buffer)
        - `available_workers_count: int`
    - Reject instant bookings with a clear `422` if no worker is within the zone's max dispatch radius.
- **Admin:**
    - Add `max_arrival_minutes` (default `15`) and `max_dispatch_radius_km` (e.g. `2.5 km`) per Zone in `/admin/zones`.

---

## 2. Quick-Chore & Multi-Task Bundling (30 / 60 / 90 Min)

Customers book **time + chores** (e.g. _60 mins: Dishwashing + Kitchen Prep + Sweeping_) rather than a single rigid service.

- **Backend API:**
    - Allow `POST /api/v1/bookings` (instant) to accept `duration_minutes` (`30`, `60`, `90`, `120`) and `task_ids[]` (multiple quick-chores under one booking) with server-side price + duration calculation.
    - Add `GET /api/v1/catalog/quick-chores` returning bite-sized chores (Dishwashing, Laundry Folding, Kitchen Prep, Sweeping/Mopping) with base time & price.
- **Admin:**
    - Mark services as `is_quick_chore` and configure duration-based pricing tiers in `/admin/services`.

---

## 3. 10–15 Min Instant Dispatch & SLA Auto-Escalation

- **Backend API:**
    - Tighten worker offer timeout to **25–30 seconds** per round; auto-escalate to the next nearest worker if unanswered.
    - If no worker accepts within **90 seconds**, auto-cancel/refund and notify the customer immediately (no hanging "searching" state).
    - Broadcast live worker ETA updates over Echo (`booking.{id}`) every 10–15 seconds while `en_route`.
- **Admin:**
    - Show a **15-Min SLA Countdown** badge on the Live Dispatch Board (`/admin/dispatch`) and highlight bookings at risk of breaching 15 minutes.

---

## 4. One-Tap Service Pack / Subscription Redemption

Snabbit/Pronto rely heavily on pre-paid packs/subscriptions for repeat daily chores.

- **Backend API:**
    - Wire `user_service_pack_id` into `POST /api/v1/bookings` so customers with active pack credits can book with **0₹/NPR checkout** (deducting 1 credit atomically on booking creation and refunding on cancellation).
- **Admin:**
    - Show pack credit usage & remaining credits in `/admin/customers/{id}` and `/admin/bookings/{id}`.

---

## 5. Worker Shift + Geofence "Instant Ready" Guard

- **Backend API:**
    - Require workers to be **checked into an active shift** and **inside their assigned zone** before toggling `is_online = true` for instant jobs.
    - Enforce `checkout_otp` in `WorkerJobController@complete` so jobs cannot be marked complete without customer handoff.
- **Admin:**
    - Add a **Live Instant-Ready Workers** filter on `/admin/workers` and `/admin/dispatch` showing online workers per zone.

---

## 6. Mid-Job Time Extension ("Add +30 Mins")

Customers often need extra time once the worker is already at their home.

- **Backend API:**
    - Add `POST /api/v1/bookings/{booking}/extend` accepting `extra_minutes` (`30` / `60`), checking that the worker has no conflicting upcoming booking, charging the delta, updating `scheduled_end_at`, and notifying the worker via Echo/push.
- **Admin:**
    - Show extension history and updated `scheduled_end_at` in `/admin/bookings/{id}`.

---

## 7. Repeat / Favorite Worker Preference ("Book Same Maid")

Trust and repeat booking of the same house-help is a major retention driver.

- **Backend API:**
    - Accept optional `preferred_worker_id` on `POST /api/v1/bookings` so dispatch prioritizes that worker in Round 1 if they are online and within the zone radius, falling back to the nearest worker if unavailable.

---

## 8. Peak-Hour / Micro-Zone Surge Pricing

Morning (7–10 AM) and evening (5–8 PM) rush hours require dynamic pricing to balance supply.

- **Backend API & Admin:**
    - Support time-window + demand-based surge multipliers per zone in `/admin/pricing` and return the applied surge in `GET /api/v1/availability/eta` and booking quotes.

---

## 9. Existing Files to Change (No Major Removals Needed)

Maidora's existing architecture already fits; nothing major needs to be deleted—only extended:

- **Backend API & Routes:**
    - `routes/api.php` — add `GET /api/v1/availability/eta`, `GET /api/v1/catalog/quick-chores`, and `POST /api/v1/bookings/{booking}/extend`.
    - `app/Http/Controllers/Api/V1/BookingController.php` — accept `duration_minutes`, `task_ids[]`, `user_service_pack_id`, `preferred_worker_id`, and `extend()`.
    - `app/Http/Controllers/Api/V1/CatalogController.php` — add `quickChores()` endpoint.
    - `app/Http/Controllers/Api/V1/WorkerJobController.php` — enforce `checkout_otp` in `complete()` and shift/geofence guard on online toggle.
- **Admin Controllers & UI:**
    - `app/Http/Controllers/Admin/AdminZoneController.php` & `resources/js/pages/admin/zones/` — add `max_arrival_minutes` & `max_dispatch_radius_km`.
    - `resources/js/pages/admin/dispatch/` — add 15-min SLA countdown & instant-ready worker filter.
    - `resources/js/pages/admin/bookings/show.tsx` — display pack redemption & time extension history.
    - `resources/js/pages/admin/pricing/` — add peak-hour / zone surge rules.
- **Database & Seeders (`database/seeders/`):**
    - `database/seeders/CatalogSeeder.php` — seed default `is_quick_chore` services (Dishwashing, Kitchen Prep, Laundry Folding, Sweeping/Mopping).
    - Zone & pricing seeders — seed zone SLA defaults (`max_arrival_minutes = 15`, `max_dispatch_radius_km = 2.5`) and sample peak-hour surge rules for fresh installs and demo environments.

---

## 10. New Instant Booking Workflow (End-to-End)

1. **Home Screen ETA:** App calls `GET /api/v1/availability/eta?lat=...&lng=...` → displays _"Arriving in 12 mins"_ (or _"Not serviceable"_ if outside zone).
2. **Select Duration & Quick-Chores:** Customer picks `60 mins` (or `30 / 90 / 120`) + chores (e.g. _Dishwashing + Kitchen Prep_) from `GET /api/v1/catalog/quick-chores`, optionally selecting a `preferred_worker_id` or `user_service_pack_id`.
3. **One-Tap Checkout:** `POST /api/v1/bookings` validates zone + surge + pack credit (deducting 1 credit if using a pack, or charging wallet/gateway) and creates the booking.
4. **25–30s Dispatch Loop:**
    - Round 1 offers to `preferred_worker_id` (if set & online/nearby) or nearest shift-checked-in worker inside the zone.
    - Auto-escalates every 25–30s; if no worker accepts within **90s**, auto-cancels & refunds.
5. **15-Min Arrival & Live Tracking:** Worker accepts → status `en_route`, Echo broadcasts live ETA every 10–15s, Admin `/admin/dispatch` shows the 15-min SLA countdown.
6. **Check-in, Extension & Check-out:**
    - Worker arrives → customer shares **Check-in OTP** → job starts (`in_progress`).
    - Optional: Customer taps **Add +30 mins** (`POST /api/v1/bookings/{booking}/extend`).
    - Job finishes → customer shares **Check-out OTP** → `WorkerJobController@complete` marks booking `completed` and credits worker earnings.
