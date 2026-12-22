# Maidora v2 API Testing Workflow (Customer & Worker)

All v2 endpoints live under `/api/v1` and use **Laravel Sanctum** bearer token authentication.

```http
Accept: application/json
Content-Type: application/json
Authorization: Bearer <SANCTUM_TOKEN>
```

---

## 1. Automated Feature Tests (Pest)

Run the v2 API feature test suite:

```bash
php artisan test tests/Feature/V2ApiTest.php --compact
```

---

## 2. Customer API Workflow

1. **Load Home Screen**
    - `GET /api/v1/home`
    - Verify keys: `active_visit`, `upcoming_visit`, `pack_visits_left`, `used_up_pack`, `help_now_eta_minutes`.

2. **Get Instant Quote (Hourly-Only)**
    - `GET /api/v1/instant/quote`
    - Verify keys: `eta_minutes`, `options`.

3. **Update Address Home Profile**
    - `PATCH /api/v1/addresses/{address}/home-profile`
    - Body:
        ```json
        {
            "rooms": 3,
            "pets": false,
            "notes": "Ring bell twice"
        }
        ```

4. **Check Starter Pack & Favorite Helpers**
    - `GET /api/v1/offers/starter-pack`
    - `GET /api/v1/favorites/workers/next-slots`

5. **Browse & Inspect Hour Packs**
    - `GET /api/v1/packs`
    - `GET /api/v1/me/packs`
    - `GET /api/v1/me/packs/{customerPack}`

6. **Active Booking Actions**
    - `GET /api/v1/bookings/{booking}/extend-options`
    - `POST /api/v1/bookings/{booking}/finish-early`
    - `POST /api/v1/bookings/{booking}/alternative`
    - `POST /api/v1/bookings/{booking}/coming`

---

## 3. Worker API Workflow

1. **Availability & Online Status**
    - `GET /api/v1/worker/availability`
    - `PATCH /api/v1/worker/availability`
    - `POST /api/v1/worker/availability/online`
    - `POST /api/v1/worker/availability/offline`

2. **Daily Schedule & Attendance**
    - `GET /api/v1/worker/today`
    - `POST /api/v1/worker/attendance/check-in`
    - `POST /api/v1/worker/day/start`
    - `POST /api/v1/worker/day/delay`
    - `GET /api/v1/worker/attendance`
    - `POST /api/v1/worker/attendance/{attendance}/appeal`

3. **Plans & Attendance Rules**
    - `GET /api/v1/worker/plan`
    - `GET /api/v1/worker/plans`
    - `GET /api/v1/worker/attendance-rules`
    - `POST /api/v1/worker/attendance-rules/accept`

4. **Leave Management**
    - Create leave: `POST /api/v1/worker/leave`
        ```json
        {
            "leave_date": "2026-12-25",
            "reason": "Family event"
        }
        ```
    - List leaves: `GET /api/v1/worker/leave`
    - Cancel leave: `DELETE /api/v1/worker/leave/{leave}`

5. **Booking Execution (v2)**
    - `POST /api/v1/worker/bookings/{booking}/eta`
    - `POST /api/v1/worker/bookings/{booking}/release`
    - `POST /api/v1/worker/bookings/{booking}/no-show`

6. **Statements, Ratings, Regulars & Issues**
    - `GET /api/v1/worker/statements/{date}`
    - `GET /api/v1/worker/ratings`
    - `GET /api/v1/worker/regulars`
    - `GET /api/v1/worker/issues/{issue}`
    - `POST /api/v1/worker/issues/{issue}/reply`

---

## 4. Retired v1 Endpoints (Expected `404`)

These endpoints were removed in v2 and should return `404 Not Found`:

- `GET /api/v1/catalog/categories`
- `GET /api/v1/catalog/services`
- `GET /api/v1/catalog/services/{service}`
- `POST /api/v1/worker/availability/pause`
