# Customer app: endpoint audit

Every endpoint the customer app calls, checked against the live server. Each failing call shows the exact request sent and the answer that came back.

## Summary

- Called: 76
- Not working: 6
- Unexpected answer (please check): 0
- Working: 70
- Not called (would change real data): 5

## How it was tested

- Server: https://maidora.sourcemonster.in/api
- Date: 2026-12-29
- Test account: customer +919000011102, signed in with `app_type: customer`
- Reads: real calls. Writes: only with a fake id (expect 404) or an empty body (expect 422), so no data was changed.
- "Not called" endpoints change real data (payments, account delete, SOS, online status). Please test those on your side.

## Problems in the app flow (read these first)

**Security: please fix first.** The live server returns full error details. Example: `GET /v1/worker/statements/{date}` (500) answers with the SQL query, database host and name (`db`, `maidora_db`), server file paths and a stack trace. This means debug mode is on in production (`APP_DEBUG=true`). Set `APP_DEBUG=false`, so errors answer only `{"message": "Server Error"}`.

What stops a screen from working, including calls that answer 200 but send back too little. The full responses are in the "Working" and "Not working" sections below.

1. **Nobody can book.**
    - `POST /v1/bookings/quote` answers 422 "Hourly booking is not currently offered in your zone." for both Book now and Book later.
    - In the same zone (New Delhi, id 2), `GET /v1/instant/quote` lists 60, 90, 120 and 180 minutes, all `"available": true` with prices.
    - `POST /v1/bookings` needs the `quote_id` from that quote, so no booking can be made.
    - Please turn hourly booking on for New Delhi, or tell us which setting controls it.
2. **No time slots.** `GET /v1/bookings/slots?zone_id=2&address_id=…&date=<tomorrow>&duration_minutes=120` returns `[]`. Book later shows "No times" for every day.
3. **Starter pack total is missing.**
    - `GET /v1/packs` now sends `platform_fee`, `tax` and `total_price`. Starter Pack: price 99, fee 5% = 4.95, tax 5% = 4.95, `total_price` 108.9.
    - `GET /v1/offers/starter-pack` and `starter_offer` in `GET /v1/home` still send only `price: 99`.
    - So Home and the starter offer show ₹99, but the pack page shows ₹108.90. Please send the same three fields in both places.
4. **`GET /v1/config` is missing values the booking screens use:**
    - `service_hours` (start and end of service, for the earliest Book now time)
    - `booking_window_days` (how many days ahead a customer can book; the app uses 3 until it is sent)
    - the referral reward and issue-report limits
    - Two values that are sent look like placeholders: `support_email` is `support@maidora.local`, and the logos are relative paths (`/branding/light_logo.png`).
5. **Home has no live data:** `help_now_eta_minutes` is null and `nearby_workers_count` is 0. Book now shows no arrival time.
6. **Service info cards:** `GET /v1/content/services` does not exist yet (route not found). Home falls back to the built-in list.
7. **Old catalog routes are gone:** `GET /v1/catalog/categories`, `GET /v1/catalog/services` and `GET /v1/catalog/services/{id}` return "route not found". The app still uses them on the Search and Category screens, which now show an error. Either bring them back, or confirm they are retired and we will remove those screens.

## Not working

| #   | Endpoint                        | Status | Problem                                                                       |
| --- | ------------------------------- | ------ | ----------------------------------------------------------------------------- |
| 1   | `GET /v1/catalog/services`      | 404    | Route not found: this endpoint does not exist on the server.                  |
| 2   | `GET /v1/catalog/categories`    | 404    | Route not found: this endpoint does not exist on the server.                  |
| 3   | `GET /v1/catalog/services/{id}` | 404    | Route not found: this endpoint does not exist on the server.                  |
| 4   | `GET /v1/content/services`      | 404    | Route not found: this endpoint does not exist on the server.                  |
| 5   | `POST /v1/bookings/quote`       | 422    | 422: Hourly booking is not currently offered in your zone. (Book now quote)   |
| 6   | `POST /v1/bookings/quote`       | 422    | 422: Hourly booking is not currently offered in your zone. (Book later quote) |

### 1. `GET /v1/catalog/services`

Request:

```http
GET https://maidora.sourcemonster.in/api/v1/catalog/services
```

Response (404, 714 ms):

```json
{
 "message": "The route api/v1/catalog/services could not be found.",
 "exception": "Symfony\\Component\\HttpKernel\\Exception\\NotFoundHttpException",
 "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/AbstractRouteCollection.php",
 "line": 44,
 "trace": [
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/CompiledRouteCollection.php",
   "line": 164,
   "function": "handleMatchedRoute",
   "class": "Illuminate\\Routing\\AbstractRouteCollection",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/Router.php",
   "line": 790,
   "function": "match",
   "class": "Illuminate\\Routing\\CompiledRouteCollection",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/Router.php",
   "line": 777,
   "function": "findRoute",
   "class": "Illuminate\\Routing\\Router",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/Router.php",
   "line": 766,
   "function": "dispatchToRoute",
   "class": "Illuminate\\Routing\\Router",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Foundation/Http/Kernel.php",
   "line": 200,
   "function": "dispatch",
   "class": "Illuminate\\Routing\\Router",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php",
   "line": 180,
   "function": "{closure:Illuminate\\Foundatio
… (cut)
```

### 2. `GET /v1/catalog/categories`

Request:

```http
GET https://maidora.sourcemonster.in/api/v1/catalog/categories
```

Response (404, 586 ms):

```json
{
 "message": "The route api/v1/catalog/categories could not be found.",
 "exception": "Symfony\\Component\\HttpKernel\\Exception\\NotFoundHttpException",
 "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/AbstractRouteCollection.php",
 "line": 44,
 "trace": [
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/CompiledRouteCollection.php",
   "line": 164,
   "function": "handleMatchedRoute",
   "class": "Illuminate\\Routing\\AbstractRouteCollection",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/Router.php",
   "line": 790,
   "function": "match",
   "class": "Illuminate\\Routing\\CompiledRouteCollection",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/Router.php",
   "line": 777,
   "function": "findRoute",
   "class": "Illuminate\\Routing\\Router",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/Router.php",
   "line": 766,
   "function": "dispatchToRoute",
   "class": "Illuminate\\Routing\\Router",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Foundation/Http/Kernel.php",
   "line": 200,
   "function": "dispatch",
   "class": "Illuminate\\Routing\\Router",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php",
   "line": 180,
   "function": "{closure:Illuminate\\Foundat
… (cut)
```

### 3. `GET /v1/catalog/services/{id}`

Request:

```http
GET https://maidora.sourcemonster.in/api/v1/catalog/services/999999999
```

Response (404, 612 ms):

```json
{
 "message": "The route api/v1/catalog/services/999999999 could not be found.",
 "exception": "Symfony\\Component\\HttpKernel\\Exception\\NotFoundHttpException",
 "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/AbstractRouteCollection.php",
 "line": 44,
 "trace": [
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/CompiledRouteCollection.php",
   "line": 164,
   "function": "handleMatchedRoute",
   "class": "Illuminate\\Routing\\AbstractRouteCollection",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/Router.php",
   "line": 790,
   "function": "match",
   "class": "Illuminate\\Routing\\CompiledRouteCollection",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/Router.php",
   "line": 777,
   "function": "findRoute",
   "class": "Illuminate\\Routing\\Router",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/Router.php",
   "line": 766,
   "function": "dispatchToRoute",
   "class": "Illuminate\\Routing\\Router",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Foundation/Http/Kernel.php",
   "line": 200,
   "function": "dispatch",
   "class": "Illuminate\\Routing\\Router",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php",
   "line": 180,
   "function": "{closure:Illuminate\
… (cut)
```

### 4. `GET /v1/content/services`

Request:

```http
GET https://maidora.sourcemonster.in/api/v1/content/services
```

Response (404, 695 ms):

```json
{
 "message": "The route api/v1/content/services could not be found.",
 "exception": "Symfony\\Component\\HttpKernel\\Exception\\NotFoundHttpException",
 "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/AbstractRouteCollection.php",
 "line": 44,
 "trace": [
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/CompiledRouteCollection.php",
   "line": 164,
   "function": "handleMatchedRoute",
   "class": "Illuminate\\Routing\\AbstractRouteCollection",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/Router.php",
   "line": 790,
   "function": "match",
   "class": "Illuminate\\Routing\\CompiledRouteCollection",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/Router.php",
   "line": 777,
   "function": "findRoute",
   "class": "Illuminate\\Routing\\Router",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Routing/Router.php",
   "line": 766,
   "function": "dispatchToRoute",
   "class": "Illuminate\\Routing\\Router",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Foundation/Http/Kernel.php",
   "line": 200,
   "function": "dispatch",
   "class": "Illuminate\\Routing\\Router",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Pipeline/Pipeline.php",
   "line": 180,
   "function": "{closure:Illuminate\\Foundatio
… (cut)
```

### 5. `POST /v1/bookings/quote`

Book now quote, as the app sends it (no service_package_id).

Request:

```http
POST https://maidora.sourcemonster.in/api/v1/bookings/quote
{
 "booking_type": "instant",
 "address_id": 3,
 "duration_minutes": 60
}
```

Response (422, 742 ms):

```json
{
    "message": "Hourly booking is not currently offered in your zone.",
    "errors": {
        "duration_minutes": [
            "Hourly booking is not currently offered in your zone."
        ]
    }
}
```

### 6. `POST /v1/bookings/quote`

Book later quote, as the app sends it.

Request:

```http
POST https://maidora.sourcemonster.in/api/v1/bookings/quote
{
 "booking_type": "scheduled",
 "address_id": 3,
 "duration_minutes": 120,
 "scheduled_start_at": "2026-12-30T10:00:00+05:30"
}
```

Response (422, 810 ms):

```json
{
    "message": "Hourly booking is not currently offered in your zone.",
    "errors": {
        "duration_minutes": [
            "Hourly booking is not currently offered in your zone."
        ]
    }
}
```

## Working

| Endpoint                                        | Status | How it was checked                                   |
| ----------------------------------------------- | ------ | ---------------------------------------------------- |
| `POST /v1/auth/otp/request`                     | 202    | Real call                                            |
| `POST /v1/auth/otp/verify`                      | 200    | Real call                                            |
| `GET /v1/me`                                    | 200    | Real call                                            |
| `PATCH /v1/me`                                  | 200    | Empty body: changes nothing.                         |
| `GET /v1/config`                                | 200    | Real call                                            |
| `GET /v1/notifications`                         | 200    | Real call                                            |
| `POST /v1/notifications/{id}/read`              | 404    | Fake id: expect 404.                                 |
| `GET /v1/notifications/preferences`             | 200    | Real call                                            |
| `PATCH /v1/notifications/preferences`           | 422    | Empty body: changes nothing.                         |
| `GET /v1/content/faqs`                          | 200    | Real call                                            |
| `GET /v1/content/pages`                         | 200    | Real call                                            |
| `GET /v1/content/pages/{slug}`                  | 200    | Real call                                            |
| `GET /v1/support/tickets`                       | 200    | Real call                                            |
| `GET /v1/support/tickets/{id}`                  | 404    | No ticket on the account: fake id, expect 404.       |
| `POST /v1/support/tickets/{id}/messages`        | 404    | Fake id: expect 404.                                 |
| `GET /v1/conversations/{id}/messages`           | 404    | No conversation on the account: fake id, expect 404. |
| `POST /v1/conversations/{id}/messages`          | 404    | Fake id: expect 404.                                 |
| `POST /v1/devices`                              | 422    | Empty body: expect 422 (nothing registered).         |
| `DELETE /v1/devices/{id}`                       | 404    | Fake id: expect 404.                                 |
| `POST /broadcasting/auth`                       | 403    | Someone else's channel (user 0): expect 403.         |
| `GET /v1/home`                                  | 200    | Real call                                            |
| `GET /v1/addresses`                             | 200    | Real call                                            |
| `GET /v1/zones/check`                           | 200    | Real call                                            |
| `POST /v1/addresses`                            | 422    | Empty body: expect 422.                              |
| `PATCH /v1/addresses/{id}`                      | 404    | Fake id: expect 404.                                 |
| `PATCH /v1/addresses/{id}/home-profile`         | 404    | Fake id: expect 404.                                 |
| `DELETE /v1/addresses/{id}`                     | 404    | Fake id: expect 404.                                 |
| `GET /v1/instant/quote`                         | 200    | Real call                                            |
| `GET /v1/bookings/slots`                        | 200    | Real call                                            |
| `POST /v1/bookings`                             | 422    | Empty body: expect 422 (no booking made).            |
| `GET /v1/bookings`                              | 200    | Real call                                            |
| `GET /v1/bookings/{id}`                         | 404    | No booking on the account: fake id, expect 404.      |
| `GET /v1/bookings/{id}/tracking`                | 404    | No booking on the account: fake id, expect 404.      |
| `GET /v1/bookings/{id}/chat`                    | 404    | No booking on the account: fake id, expect 404.      |
| `GET /v1/bookings/{id}/extend-options`          | 404    | No booking on the account: fake id, expect 404.      |
| `GET /v1/bookings/{id}/invoice`                 | 404    | No booking on the account: fake id, expect 404.      |
| `POST /v1/bookings/{id}/cancel`                 | 404    | Fake id: expect 404.                                 |
| `POST /v1/bookings/{id}/reschedule`             | 404    | Fake id: expect 404.                                 |
| `POST /v1/bookings/{id}/extend`                 | 404    | Fake id: expect 404.                                 |
| `POST /v1/bookings/{id}/finish-early`           | 404    | Fake id: expect 404.                                 |
| `POST /v1/bookings/{id}/alternative`            | 404    | Fake id: expect 404.                                 |
| `POST /v1/bookings/{id}/coming`                 | 404    | Fake id: expect 404.                                 |
| `POST /v1/bookings/{id}/issues`                 | 404    | Fake id: expect 404.                                 |
| `POST /v1/bookings/{id}/rating`                 | 404    | Fake id: expect 404.                                 |
| `POST /v1/bookings/{id}/tip`                    | 404    | Fake id: expect 404.                                 |
| `POST /v1/coupons/validate`                     | 422    | Empty body: expect 422.                              |
| `GET /v1/packs`                                 | 200    | Real call                                            |
| `GET /v1/offers/starter-pack`                   | 200    | Real call                                            |
| `GET /v1/me/packs`                              | 200    | Real call                                            |
| `GET /v1/me/packs/{id}`                         | 404    | No pack on the account: fake id, expect 404.         |
| `GET /v1/payment-gateways`                      | 200    | Real call                                            |
| `GET /v1/payments`                              | 200    | Real call                                            |
| `GET /v1/payments/{id}`                         | 404    | No payment on the account: fake id, expect 404.      |
| `POST /v1/payments/checkout`                    | 422    | Empty body: expect 422 (no payment made).            |
| `POST /v1/payments/{id}/retry`                  | 404    | Fake id: expect 404.                                 |
| `GET /v1/customer/credits`                      | 200    | Real call                                            |
| `GET /v1/favorites/workers`                     | 200    | Real call                                            |
| `GET /v1/favorites/workers/next-slots`          | 200    | Real call                                            |
| `GET /v1/workers/{id}/profile`                  | 404    | No pro linked to the account: fake id, expect 404.   |
| `GET /v1/workers/{id}/reviews`                  | 404    | No pro linked to the account: fake id, expect 404.   |
| `GET /v1/workers/{id}/verification-certificate` | 404    | No pro linked to the account: fake id, expect 404.   |
| `POST /v1/workers/{id}/favorite`                | 404    | Fake id: expect 404.                                 |
| `DELETE /v1/workers/{id}/favorite`              | 404    | Fake id: expect 404.                                 |
| `GET /v1/rating-tags`                           | 200    | Real call                                            |
| `GET /v1/referrals`                             | 200    | Real call                                            |
| `GET /v1/campaigns`                             | 200    | Real call                                            |
| `GET /v1/campaigns/{id}`                        | 200    | Real call                                            |
| `POST /v1/support/tickets`                      | 422    | Empty body: expect 422.                              |
| `GET /v1/me/privacy`                            | 200    | Real call                                            |
| `POST /v1/auth/logout`                          | 200    | Run last: signs out the audit session only.          |

## Not called

These change real data, so they were not called on the live server. Please test them on your side.

| Endpoint                          | Why                                                                                                                                                                                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `POST /v1/notifications/read-all` | Not called: would mark every notification read on the test account.                                                                                                                 |
| `POST /v1/coupons/validate`       | Not verified with a real code: the audit sent the wrong field names. The app sends {"coupon_code": "...", "order_subtotal": ...}; the empty-body check above shows the route works. |
| `POST /v1/packs/{id}/purchase`    | Not called: starts a real purchase.                                                                                                                                                 |
| `POST /v1/me/data-export`         | Not called: starts a real data export for the test account.                                                                                                                         |
| `DELETE /v1/me`                   | Not called: deletes the account.                                                                                                                                                    |

## Coverage

The app code was scanned for every API call (74 call sites plus paths kept in constants).
Every one of them is listed above.
