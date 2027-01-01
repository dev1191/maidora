# Partner app: endpoint audit

Every endpoint the partner app calls, checked against the live server. Each failing call shows the exact request sent and the answer that came back.

## Summary

- Called: 75
- Not working: 2
- Unexpected answer (please check): 0
- Working: 73
- Not called (would change real data): 12

## How it was tested

- Server: https://maidora.sourcemonster.in/api
- Date: 2026-12-29
- Test account: partner +919871318497 (New Delhi), signed in with `app_type: worker`
- Reads: real calls. Writes: only with a fake id (expect 404) or an empty body (expect 422), so no data was changed.
- "Not called" endpoints change real data (payments, account delete, SOS, online status). Please test those on your side.

## Problems in the app flow (read these first)

**Security: please fix first.** The live server returns full error details. Example: `GET /v1/worker/statements/{date}` (500) answers with the SQL query, database host and name (`db`, `maidora_db`), server file paths and a stack trace. This means debug mode is on in production (`APP_DEBUG=true`). Set `APP_DEBUG=false`, so errors answer only `{"message": "Server Error"}`.

What stops a screen from working, including calls that answer 200 but send back too little. Test partner: +919871318497 (New Delhi).

1. **Day statement crashes.** `GET /v1/worker/statements/{date}` returns 500 `SQLSTATE[42S22]: Column not found: 1054 Unknown column 'earned_on'`. The Earnings → day screen can't open for any date.
2. **New partners can't pick services in onboarding.**
    - `GET /v1/catalog/services` returns "route not found".
    - The onboarding "Your services" step uses it to list every service, so it shows an error.
    - `GET /v1/worker/services` works, but returns only the services already on the partner.
    - Please bring back the catalog route, or support `GET /v1/worker/services?scope=all` (in the v2 contract).
3. **Today has no hours.**
    - `GET /v1/worker/today` sends `working_hours: null`, `start_time: null` and `cutoff_time: null`.
    - Yet `GET /v1/worker/availability` has 08:00–20:00 every day.
    - So the app can't show "Be there by …", the late cutoff or the day's hours. Only lunch shows.
4. **Shift times are 5:30 hours off.**
    - `GET /v1/worker/shifts` sends `scheduled_start_at: "2026-12-28T08:00:00+00:00"` and `scheduled_end_at: "…T20:00:00+00:00"`.
    - 08:00 in India is `02:30:00+00:00` (or `08:00:00+05:30`). As sent, the shift reads 1:30 PM to 1:30 AM.
5. **Open shift from 28 Dec.** The 28 Dec shift is still `status: checked_in` with `check_out_at: null`. This is the check-in that happened without "Start my day" (see the device note in api-gaps.md, 28 Dec). Please close it and check what checked the partner in.
6. **No plan.**
    - `GET /v1/worker/plan` returns `{"plan": null}` for an approved partner.
    - `GET /v1/worker/plans` lists Silver, Gold and Diamond with `per_shift_flat_minor: 0`, and no rank, day pay or criteria.
    - So the plan screens show names only, and "Your plan" is empty.
7. **Performance and ratings are bare.** `GET /v1/worker/performance` sends only `rating_average` and `rating_count`: no on-time rate, bonus or red cards.
8. **"Start my day" from home is refused.** It answered 409 "You are outside your work area." on 28 Dec (not called again here). README §6 and the rules card say the day can start from home.

## Not working

| #   | Endpoint                           | Status | Problem                                                      |
| --- | ---------------------------------- | ------ | ------------------------------------------------------------ |
| 1   | `GET /v1/catalog/services`         | 404    | Route not found: this endpoint does not exist on the server. |
| 2   | `GET /v1/worker/statements/{date}` | 500    | Server error 500.                                            |

### 1. `GET /v1/catalog/services`

Request:

```http
GET https://maidora.sourcemonster.in/api/v1/catalog/services
```

Response (404, 872 ms):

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

### 2. `GET /v1/worker/statements/{date}`

Request:

```http
GET https://maidora.sourcemonster.in/api/v1/worker/statements/2026-12-29
```

Response (500, 1318 ms):

```json
{
 "message": "SQLSTATE[42S22]: Column not found: 1054 Unknown column 'earned_on' in 'where clause' (Connection: mysql, Host: db, Port: 3306, Database: maidora_db, SQL: select `id`, `source_type`, `amount_minor`, `currency`, `notes` from `worker_earning_entries` where `worker_profile_id` = 7 and date(`earned_on`) = 2026-12-29)",
 "exception": "Illuminate\\Database\\QueryException",
 "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Database/Connection.php",
 "line": 864,
 "trace": [
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Database/Connection.php",
   "line": 820,
   "function": "runQueryCallback",
   "class": "Illuminate\\Database\\Connection",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Database/Connection.php",
   "line": 433,
   "function": "run",
   "class": "Illuminate\\Database\\Connection",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Database/Query/Builder.php",
   "line": 3650,
   "function": "select",
   "class": "Illuminate\\Database\\Connection",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Database/Query/Builder.php",
   "line": 3634,
   "function": "runSelect",
   "class": "Illuminate\\Database\\Query\\Builder",
   "type": "->"
  },
  {
   "file": "/var/www/html/vendor/laravel/framework/src/Illuminate/Database/Eloquent/Builder.php",
   "line": 951,
   "function": "get",
   "class": "
… (cut)
```

## Working

| Endpoint                                           | Status | How it was checked                                   |
| -------------------------------------------------- | ------ | ---------------------------------------------------- |
| `POST /v1/auth/otp/request`                        | 202    | Real call                                            |
| `POST /v1/auth/otp/verify`                         | 200    | Real call                                            |
| `GET /v1/me`                                       | 200    | Real call                                            |
| `PATCH /v1/me`                                     | 200    | Empty body: changes nothing.                         |
| `GET /v1/config`                                   | 200    | Real call                                            |
| `GET /v1/notifications`                            | 200    | Real call                                            |
| `POST /v1/notifications/{id}/read`                 | 404    | Fake id: expect 404.                                 |
| `GET /v1/notifications/preferences`                | 200    | Real call                                            |
| `PATCH /v1/notifications/preferences`              | 422    | Empty body: changes nothing.                         |
| `GET /v1/content/faqs`                             | 200    | Real call                                            |
| `GET /v1/content/pages`                            | 200    | Real call                                            |
| `GET /v1/content/pages/{slug}`                     | 200    | Real call                                            |
| `GET /v1/support/tickets`                          | 200    | Real call                                            |
| `GET /v1/support/tickets/{id}`                     | 404    | No ticket on the account: fake id, expect 404.       |
| `POST /v1/support/tickets/{id}/messages`           | 404    | Fake id: expect 404.                                 |
| `GET /v1/conversations/{id}/messages`              | 404    | No conversation on the account: fake id, expect 404. |
| `POST /v1/conversations/{id}/messages`             | 404    | Fake id: expect 404.                                 |
| `POST /v1/devices`                                 | 422    | Empty body: expect 422 (nothing registered).         |
| `DELETE /v1/devices/{id}`                          | 404    | Fake id: expect 404.                                 |
| `POST /broadcasting/auth`                          | 403    | Someone else's channel (user 0): expect 403.         |
| `GET /v1/worker/profile/status`                    | 200    | Real call                                            |
| `POST /v1/worker/profile`                          | 422    | Empty body: expect 422 or no change.                 |
| `POST /v1/worker/documents`                        | 422    | Empty body: expect 422.                              |
| `GET /v1/worker/services`                          | 200    | Real call                                            |
| `GET /v1/worker/today`                             | 200    | Real call                                            |
| `GET /v1/worker/attendance`                        | 200    | Real call                                            |
| `POST /v1/worker/attendance/{id}/appeal`           | 404    | Fake id: expect 404.                                 |
| `GET /v1/worker/attendance-rules`                  | 200    | Real call                                            |
| `GET /v1/worker/availability`                      | 200    | Real call                                            |
| `GET /v1/worker/shifts`                            | 200    | Real call                                            |
| `POST /v1/worker/shifts/{id}/check-in`             | 404    | Fake id: expect 404.                                 |
| `POST /v1/worker/shifts/{id}/check-out`            | 404    | Fake id: expect 404.                                 |
| `GET /v1/worker/leave`                             | 200    | Real call                                            |
| `POST /v1/worker/leave`                            | 422    | Empty body: expect 422 (no leave made).              |
| `DELETE /v1/worker/leave/{id}`                     | 404    | Fake id: expect 404.                                 |
| `GET /v1/worker/plan`                              | 200    | Real call                                            |
| `GET /v1/worker/plans`                             | 200    | Real call                                            |
| `GET /v1/worker/offers`                            | 200    | Real call                                            |
| `POST /v1/worker/offers/{id}/accept`               | 404    | Fake id: expect 404.                                 |
| `POST /v1/worker/offers/{id}/decline`              | 404    | Fake id: expect 404.                                 |
| `GET /v1/worker/bookings`                          | 200    | Real call                                            |
| `GET /v1/worker/bookings/{id}`                     | 404    | No job on the account: fake id, expect 404.          |
| `GET /v1/bookings/{id}/chat`                       | 404    | No job on the account: fake id, expect 404.          |
| `POST /v1/worker/bookings/{id}/arriving`           | 404    | Fake id: expect 404.                                 |
| `POST /v1/worker/bookings/{id}/arrived`            | 404    | Fake id: expect 404.                                 |
| `POST /v1/worker/bookings/{id}/start`              | 404    | Fake id: expect 404.                                 |
| `POST /v1/worker/bookings/{id}/complete`           | 404    | Fake id: expect 404.                                 |
| `POST /v1/worker/bookings/{id}/eta`                | 404    | Fake id: expect 404.                                 |
| `POST /v1/worker/bookings/{id}/release`            | 404    | Fake id: expect 404.                                 |
| `POST /v1/worker/bookings/{id}/no-show`            | 404    | Fake id: expect 404.                                 |
| `POST /v1/worker/bookings/{id}/call`               | 404    | Fake id: expect 404.                                 |
| `POST /v1/worker/bookings/{id}/rating`             | 404    | Fake id: expect 404.                                 |
| `POST /v1/worker/bookings/{id}/start-code/refresh` | 404    | Fake id: expect 404.                                 |
| `POST /v1/worker/location`                         | 422    | Empty body: expect 422.                              |
| `GET /v1/worker/issues/{id}`                       | 404    | No issue on the account: fake id, expect 404.        |
| `POST /v1/worker/issues/{id}/reply`                | 404    | Fake id: expect 404.                                 |
| `GET /v1/worker/ratings`                           | 200    | Real call                                            |
| `GET /v1/worker/regulars`                          | 200    | Real call                                            |
| `GET /v1/worker/earnings`                          | 200    | Real call                                            |
| `GET /v1/worker/payouts`                           | 200    | Real call                                            |
| `GET /v1/worker/payouts/{id}`                      | 404    | No payout on the account: fake id, expect 404.       |
| `GET /v1/worker/payout-accounts`                   | 200    | Real call                                            |
| `POST /v1/worker/payout-accounts`                  | 422    | Empty body: expect 422.                              |
| `PATCH /v1/worker/payout-accounts/{id}`            | 404    | Fake id: expect 404.                                 |
| `DELETE /v1/worker/payout-accounts/{id}`           | 404    | Fake id: expect 404.                                 |
| `GET /v1/worker/performance`                       | 200    | Real call                                            |
| `GET /v1/worker/bonus-progress`                    | 200    | Real call                                            |
| `GET /v1/worker/red-cards`                         | 200    | Real call                                            |
| `GET /v1/worker/emergency-contacts`                | 200    | Real call                                            |
| `POST /v1/worker/emergency-contacts`               | 422    | Empty body: expect 422.                              |
| `PATCH /v1/worker/emergency-contacts/{id}`         | 404    | Fake id: expect 404.                                 |
| `DELETE /v1/worker/emergency-contacts/{id}`        | 404    | Fake id: expect 404.                                 |
| `POST /v1/auth/logout`                             | 200    | Run last: signs out the audit session only.          |

## Not called

These change real data, so they were not called on the live server. Please test them on your side.

| Endpoint                                  | Why                                                                                      |
| ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| `POST /v1/notifications/{id}/read`        | Not called with a real id (would mark a real notification read).                         |
| `POST /v1/notifications/read-all`         | Not called: would mark every notification read on the test account.                      |
| `PATCH /v1/worker/services`               | Not called: an empty list could clear the services of the test partner.                  |
| `POST /v1/worker/day/start`               | Not called again (see the device note: 409 "You are outside your work area." from home). |
| `POST /v1/worker/day/delay`               | Not called: records a delay on the test partner.                                         |
| `POST /v1/worker/attendance/check-in`     | Not called: marks the partner present.                                                   |
| `POST /v1/worker/attendance-rules/accept` | Not called again: accepted on the device on 28 Dec (worked).                             |
| `PATCH /v1/worker/availability`           | Not called: would change the test partner's hours.                                       |
| `POST /v1/worker/availability/online`     | Not called: puts the partner online.                                                     |
| `POST /v1/worker/availability/offline`    | Not called: changes online status.                                                       |
| `POST /v1/worker/sos`                     | Not called: raises a real SOS.                                                           |
| `DELETE /v1/worker/account`               | Not called: deletes the account.                                                         |

## Coverage

The app code was scanned for every API call (70 call sites plus paths kept in constants).
Every one of them is listed above.
