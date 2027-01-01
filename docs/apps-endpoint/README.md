# Maidora API v2: contract for the customer and partner apps

**For:** backend team
**Files:**

- `customer-api.json`: everything the Customer app calls (OpenAPI 3.1).
- `partner-api.json`: everything the Partner app calls (OpenAPI 3.1).
- `shared-components.json`: the shapes both apps share. Both API files contain an exact copy under `components`.
- `screens-customer.json`, `screens-partner.json`: the same API walked screen by screen (29 Dec). For each design frame: the calls it makes, the request the app sends, and an example response holding exactly what that screen shows. `status` says whether the route is live (27 Dec route list) or new, and `check` lists the data we think is missing. Start here to check a screen.
- `check.py`: run `python check.py` after any edit. It checks that every `$ref` resolves, the shared shapes are identical in both files and every screen is covered.

Base URL: `https://{your-domain}/api`. All paths start with `/v1`.

Every operation carries:

- `x-status`:
    - `existing`: live today and unchanged;
    - `changed`: live today, but needs the changes in `x-changes`;
    - `new`: to build;
    - `deprecated`: keep for older app versions, don't extend.
- `x-screens`: the design frames that use it (`C-`/`N-` customer, `W-`/`P-` partner). They come from `Docs/customer-premium-v2.html` and `Docs/partner-premium-v2.html`.
  `upgrade:…` marks a screen from the booking upgrade of 24 Dec (`Docs/v2-build/booking-upgrade-analysis.md`).
  `menu:…` marks an Account menu screen the apps already have that is not a design frame (see `Docs/menu-audit.md`).
- `x-changes` (only when `changed`): what to add or fix, in plain words.

## 1. How the API is shaped

The API has few endpoints, and each one returns a full resource. Screens reuse the same resources; we did not make one endpoint per screen. Existing paths are kept wherever they fit, so most of the work is adding fields, not new routes.

1. **One booking resource for each side.**
    - The customer reads `GET /v1/bookings/{id}`. The partner reads `GET /v1/worker/bookings/{id}`.
    - Both are built on the shared blocks: `status_v2`, `timing`, `price`, `pack_use`, `verification`, the other person as `Person`, and `actions`.
    - Every booking screen (waiting, on the way, at the door, in the visit, done) draws itself from this one resource.
    - A new screen usually means a new field, not a new endpoint.
2. **`actions` tells the app what's allowed.** The server works out which buttons to show, such as `can_cancel`, `can_extend` and `can_call`, each with an optional reason. Business rules stay on the server, and the app shows or hides the button.
3. **Two summary endpoints, nothing else is screen-specific:**
    - `GET /v1/home` for the customer's Home;
    - `GET /v1/worker/today` for the partner's day.

    Both return the same blocks as the full resources (the same booking summary, the same pack). That way one parser in the app serves both the summary and the detail screen.

4. **`?include=` adds optional blocks.** Each resource lists what it can embed in `x-includes`. Lists stay light, and a detail screen asks for more (`include=worker,actions`).
5. **Actions on a booking are `POST /v1/bookings/{id}/{verb}`** (`cancel`, `extend`, `finish-early`, …), and `POST /v1/worker/bookings/{id}/{verb}` for the partner.
    - Each one returns the updated booking, so the app never needs a second call.
    - If money is due, the response also has `checkout`.
6. **One quote for every length and mode.**
    - `POST /v1/bookings/quote` (the existing path) handles Help now and Book later, by length in minutes, an optional chosen pro and an optional pack.
    - There are no service packages.
    - The quote returns a `LengthOption` for each length, and each option has its price and, when it's off, why.
7. **One availability endpoint.** `GET /v1/bookings/slots` (the existing path) returns slots for a date and length, for a chosen pro or any pro. Each slot says how long it can be, and why (`lunch_break`, `closing_time`).
8. **`GET /v1/config` holds every business value the apps must not hard-code:** lengths, door wait, arrival radius, support phones, rating scale and feature switches.

## 2. Rules for every endpoint

| Topic       | Rule                                                                                                                                                                                                                                                                                           |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Envelope    | `{ "message": string, "data": …, "meta": Meta }`. `meta.server_time` is always there. Lists also send `meta.pagination`.                                                                                                                                                                       |
| Errors      | `ErrorResponse`: `{message, code, errors?, data?}`. The apps act on `code` (see the `ErrorCode` list) and show `message`. 422 = field errors. 409 = the action isn't allowed right now. A route that doesn't exist answers 404 with `code: route_not_found`, so the app can hide that feature. |
| Money       | Always `Money {amount_minor, currency}`. `amount_minor` is in paise. `currency` is the zone's currency. Never send rupee decimals or formatted text.                                                                                                                                           |
| Time        | Every moment is ISO 8601 with an offset (`2026-12-24T10:30:00+05:30` or `Z`). Wall-clock `HH:MM` appears only in working hours and lunch (`TimeRange`), and is in the zone's `timezone`. Every booking and area carries `timezone`.                                                            |
| Ids         | Integers. Notification ids are strings, everywhere.                                                                                                                                                                                                                                            |
| Nulls       | A field the server doesn't know is `null`, never missing and never a placeholder. The apps hide `null` values.                                                                                                                                                                                 |
| Language    | `Accept-Language: en` or `hi`. Text the server writes (reasons, labels, notifications, CMS pages) comes back in that language.                                                                                                                                                                 |
| Idempotency | `Idempotency-Key` header (UUID) on every call that creates a booking or moves money. A repeat within 24 h returns the first result.                                                                                                                                                            |
| Pagination  | `?page=&per_page=`, at most 100 per page.                                                                                                                                                                                                                                                      |
| Security    | The partner side never receives the customer's codes (`checkout_otp`, `start_code`, `completion_code`) or phone number. Calls go through `POST …/call` (a masked number).                                                                                                                      |
| Debug       | `APP_DEBUG=false` in production. Error bodies never contain SQL, file paths or stack traces.                                                                                                                                                                                                   |

## 3. How to change it later

- **Adding is free.** Add fields, `include` blocks, error codes and event types whenever you like. The apps ignore anything they don't know.
- **One exception, once:** version 2.0.0 ships together with the v2 apps, which have no users yet. So some existing fields change type in place, money above all (`Money` objects instead of rupee numbers). Each one is marked **BREAKING** in `x-changes`. Change them and release the new apps at the same time. After 2.0.0, the rules below hold with no exceptions.
- **Never rename or remove** a field in `/v1`. Mark it `deprecated: true` with `x-replaced-by`, and keep sending it until the apps stop reading it.
- **A breaking change gets a new path** (`/v2/…`) next to the old one.
- **Enums can grow.** The apps treat an unknown value as the nearest safe state (for example, an unknown `status_v2` shows the booking detail screen).

## 4. Realtime and push

- One `Event` shape is used both over Reverb and as the FCM data message. It is sent:
    - on `private-user.{id}` for everything;
    - also on `private-booking.{id}` for booking events.
- When an event arrives, the apps refetch the linked resource. Event `data` only carries what a screen must show before that refetch lands.
- Each API file lists, under `x-event-data`, which events that app needs, the screens they open and the `data` fields.

## 5. What has to be built where

Admin panel only (not in these files):

- plans and their rules;
- working hours and lunch per partner;
- work-area polygons;
- grace, penalties and bonuses;
- leave limits;
- review of appeals and leave;
- payout runs;
- CMS pages and FAQs;
- campaigns.

The `info.description` of each API file lists the endpoints it adds, changes and deprecates, compared with the backend spec of 23 Dec (`Docs/new_api_changes.json`).

## 6. Suggested values for the backend to confirm

These numbers appear in the descriptions as starting values. They are not decisions. Change them freely, but return them from the API (`expires_at`, `GET /v1/config` or the error's `data`), so that neither app hard-codes them.

- A quote holds its price for 10 minutes. It does not hold a pro.
- An unpaid online booking holds its slot for 10 minutes (`pending_payment`). Cash bookings skip checkout.
- The data-export download link is signed and valid for 15 minutes.
- At most 5 emergency contacts, with exactly one primary.
- An issue report takes up to 5 photos, 10 MB each.
- A worker can ask for a fresh start code at most 3 times per booking.
- Account deletion is refused while a booking is upcoming or live (`active_bookings_exist`).
- Check-in after the cutoff answers 200 with `attendance_status: absent` and `online: false`. It is not an error.
- "Start my day" works from home. Only check-in is fenced to the work area (`outside_work_area`).

## 7. For the app team (after the backend ships)

- Read money as `Money` objects, and read the new blocks `timing.*` and `actions.*` (the customer `booking_mapper` and the partner `jobs_mapper` read flat keys today).
- Partner: stop calling `/v1/worker/shifts/*`, `time-off`, `bonus-progress` and `red-cards`, and use attendance, leave and performance instead. W-07 moves from `/v1/catalog/services` to `GET /v1/worker/services?scope=all`.
- Customer: remove the catalog calls (C-07 to C-10 are not in v2). Use `POST /v1/bookings/quote` instead of `GET /v1/instant/quote`.
- Booking status: `arrived` (N-09) and `waiting_at_door` (N-18, P-05) are now separate values.
