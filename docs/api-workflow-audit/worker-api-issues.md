# Worker (Partner) API Workflow Audit — Issues

Test file: `tests/Feature/ApiWorkflow/WorkerWorkflowApiTest.php` (18 tests, 201 assertions)
Run: `php vendor/bin/pest tests/Feature/ApiWorkflow/WorkerWorkflowApiTest.php --compact`
Result: **12 passed, 6 failed**. All failures are genuine API-vs-PDF mismatches (my test bugs were fixed and re-run; app code untouched).

Journey test (`worker journey: steps 1-16 sequential`) passes steps 1→14 (through earnings + daily statement + payout-accounts CRUD) and stops at step 14 `statements/monthly` (W-04). Steps 15–16 are covered by focused tests.

## Summary by step

| Step                                       | Verdict                             | Notes                                                                                                                                                                                                                                     |
| ------------------------------------------ | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 Launch/config + zones/check              | PASS                                | Envelope `{message,data,meta,errors}`, `data.maintenance/app/locale/currency/booking`; zones/check covered=true inside, 422 without coords. `GET /v1/zones` exists (client must not call on launch — guidance only, not server-enforced). |
| 2 OTP                                      | **FAIL (partial)**                  | Existing-worker login passes (202 → 200 Bearer, is_new_user=false). New-worker verify fails — W-01.                                                                                                                                       |
| 3 Register worker                          | PASS                                | 201 Bearer + worker profile shell; duplicate email 422.                                                                                                                                                                                   |
| 4 Basic profile/me/emergency/devices       | PASS                                | display_name required; inactive home_zone_id 422; me GET/PATCH; emergency CRUD (×2 prefixes); device POST/DELETE.                                                                                                                         |
| 5 KYC documents                            | PASS                                | Expiry required+future only for `requires_expiry` types; inactive type 422; mime jpg/png/pdf ≤5MB enforced.                                                                                                                               |
| 6 Services                                 | PASS                                | `?scope=all` catalogue with selected flags; PATCH `service_ids`+`experience` persists.                                                                                                                                                    |
| 7 Approval gate                            | **FAIL (partial)**                  | `profile/status` polling works; `availability/online` correctly 422 for pending. `day/start` (and by same code path `attendance/check-in`) succeed for pending — W-02.                                                                    |
| 8 Plan/rules/availability                  | **FAIL (partial)**                  | plan/plans/rules GET + accept response OK, but acceptance not persisted; PATCH availability echoes but does not persist — W-03.                                                                                                           |
| 9 Day start/check-in/online/location/today | PASS (approved)                     | delay, in-zone check-in, outside-zone 422 latitude, online/offline, location (accuracy), today.checked_in. Gate defect is W-02.                                                                                                           |
| 10 Offers/jobs                             | PASS                                | offers list, accept (→ state machine), decline removes offer + re-accept 422, bookings list/show.                                                                                                                                         |
| 11 Travel/arrive/start                     | PASS                                | eta (validation), arriving, start-code/refresh, arrived, start with customer code, release→searching, no-show reports w/o status change (per impl).                                                                                       |
| 12 During/finish                           | PASS                                | call, chat show + conversation messages POST/GET, complete with completion_code+checklist, worker rating-of-customer 201.                                                                                                                 |
| 13 Attendance/leave/shifts                 | PASS                                | attendance list, appeal→pending, shift check-in/out, time-off POST/GET, leave CRUD (in journey).                                                                                                                                          |
| 14 Earnings/payouts                        | **FAIL (partial)**                  | earnings, daily statement, payouts list, payout-accounts CRUD pass. Monthly + tax-certificate 500 — W-04.                                                                                                                                 |
| 15 Performance                             | PASS                                | performance, bonus-progress, red-cards, ratings, regulars shapes verified.                                                                                                                                                                |
| 16 Safety/account                          | PASS (functional) / FAIL (envelope) | SOS 201 (with permissions seeded), issue show/reply, worker emergency-contacts CRUD, notifications, logout revokes token, account delete. 401 envelope deviation — W-05.                                                                  |

Blocked steps: none fully blocked. Journey halts inside step 14 (W-04); steps 15–16 verified via focused tests instead.

## Issues

### W-01 — Step 2 — POST /v1/auth/otp/verify (new worker)

- Severity: **blocker** (for the PDF-described new-user flow; workaround exists via direct register call)
- Expected per PDF: verify with `app_type:"worker"` for a new phone returns 200, `data.token` (Bearer) + `data.is_new_user:true`, then step 3 register follows.
- Actual: 422 `{"message":"No worker account found with this phone number.","errors":{"phone":[...]}}`. `VerifyOtpAction` explicitly rejects worker app_type when no user exists, so `is_new_user` is never true for workers.
- Evidence: `step 2: new worker OTP verify returns token + is_new_user per PDF`
- Suggested fix: either (a) allow worker verify to create a phone-only placeholder user / return is_new_user=true with a registration token, or (b) update PDF to say workers must call POST /auth/register/worker first (current de-facto flow, proven passing in step-3 test), and make OTP request purpose=registration path explicit for workers.

### W-02 — Step 7/9 — POST /v1/worker/day/start and POST /v1/worker/attendance/check-in approval gate missing

- Severity: **major** (server-side gate claimed by PDF is absent; pending/rejected workers can start day, check in, and are set `online` DB-side — bypassing the `availability/online` gate that does enforce approval)
- Expected per PDF step 7: "day-start/online calls fail until approval passes."
- Actual: pending worker `POST /worker/day/start {latitude,longitude}` → **200** `{"worker_id":1,"shift_id":null,"started_at":...}` and sets availability online. `WorkerV2Controller::dayStart`/`attendanceCheckIn` call `resolveWorker` (existence only) + work-area check; no `approval_status` check. Test stops at day/start assertion; check-in shares the same code path.
- Evidence: `step 7: approval gate blocks day-start, check-in and online until approved`
- Suggested fix: add approval guard (403/422) in `dayStart` and `attendanceCheckIn` (shared helper with `UpdateWorkerAvailabilityAction`), and ideally in `dayDelay`/`acceptAttendanceRules` prep endpoints per PDF step 8 "Needs first: Approved worker".

### W-03 — Step 8 — attendance-rules accept & PATCH availability do not persist

- Severity: **major**
- Expected per PDF: rules "must be accepted once" (accepted_at readable afterwards via GET attendance-rules); PATCH /worker/availability edits availability (instant_enabled reflected by GET).
- Actual: accept returns 200 `accepted_at` but subsequent GET returns `accepted_at:null`. Root cause: `attendance_rules_accepted_at` (also `instant_enabled`, `working_hours`, `lunch_start/end` used by availability endpoints) is **not in `WorkerProfile::$fillable`**, so Eloquent `update()` silently discards it. PATCH availability response echoes input but GET still shows false.
- Evidence: `step 8: attendance-rules accept stamps accepted_at; ...` (fails at accepted_at assert, line 435)
- Suggested fix: add the columns to `$fillable` (+ casts for `attendance_rules_accepted_at` datetime, `instant_enabled` boolean) or use `forceFill` in `acceptAttendanceRules`/`updateAvailability`; make PATCH actually save.

### W-04 — Step 14 — GET /v1/worker/statements/monthly and /tax-certificate unreachable (route shadowing → 500)

- Severity: **blocker**
- Expected per PDF: distinct routes returning monthly statement / tax certificate (PDF download).
- Actual: **500** `Could not parse 'monthly': Failed to parse time string...` at `WorkerV2Controller.php:509`. Cause: `statements/{date}` (`WorkerV2Controller@statement`, routes/api.php:206) is registered **before** `statements/monthly` and `statements/tax-certificate` (routes/api.php:247-248), so `monthly`/`tax-certificate` match `{date}` first. Both endpoints are dead; journey stops here.
- Evidence: `step 14: monthly and tax-certificate statements return PDF...`; journey test.
- Suggested fix: register literal `statements/monthly` and `statements/tax-certificate` before `statements/{date}`, or constrain `{date}` with `->where('date','\d{4}-\d{2}-\d{2}')`. Also validate date in `statement()` to return 422 instead of 500 on garbage.

### W-05 — Step 16 — 401 envelope missing `data`/`meta` keys

- Severity: **minor**
- Expected per PDF §1: every response `{message, data, meta, errors}`, errors with `data:null`.
- Actual: unauthenticated `GET /v1/worker/today` → 401 without `data` key (Laravel default auth response), failing envelope structure assert.
- Evidence: `step 16b: unauthenticated worker endpoints return 401 envelope`
- Suggested fix: custom unauthenticated handler rendering the standard envelope for `/api/v1/*`, or align PDF to state framework-default 401 shape.

### W-06 — Step 16 — SOS 500 when `admin.access` permission not seeded (fragility note)

- Severity: **minor**
- Expected: POST /v1/worker/sos → 201.
- Actual (fresh DB, permissions unseeded): 500 `PermissionDoesNotExist: There is no permission named 'admin.access'`. With `RoleAndPermissionSeeder` run (test arrangement, as in production seeding) SOS returns 201 `{sos_alert_id, status:"open"}`.
- Evidence: first run of `step 16` (500) → passes after seeding arrangement.
- Suggested fix: guard with `Permission::where(...)->exists()` / try-catch around admin lookup in `WorkerAppFeaturesController@sos` so SOS can never 500.

## Passed-step contracts (verified)

- Step 1: `GET /v1/config` 200 envelope with `maintenance.enabled/app/locale/currency/booking`; `zones/check` inside→covered+zone, outside→covered=false; missing coords 422.
- Step 2 (existing worker): otp/request 202 `{challenge_id,expires_at,resend_after_seconds}`; verify 200 Bearer + is_new_user=false; `app_type` mismatch rejected (existing suite).
- Step 3: register/worker 201 Bearer, profile shell created, duplicate email 422, duplicate phone 422.
- Step 4: profile POST requires display_name, active-zone rule; me GET/PATCH; `/me/emergency-contacts` + `/worker/emergency-contacts` full CRUD; devices POST 201/DELETE.
- Step 5: document upload 201, expiry conditional on type, >5MB and bad mime 422, inactive type 422, storage_path not exposed.
- Step 6: services scope=all/mine shapes `{service_id,service_name,service_slug,selected,id,eligibility_status,experience}`; PATCH selection+experience persists.
- Step 7: `profile/status` returns approval_status + documents_checklist; online gate 422 `Only approved workers can go online.` (error key `status`).
- Step 8: plan (nullable plan), plans list, rules payload shape; accept endpoint 200 (persistence = W-03).
- Step 9: day/start, day/delay (1–180), check-in creates shift + online=true, outside-work-area 422 `latitude`, online/offline transitions, location update returns accuracy, today payload with checked_in/status/work_area.
- Step 10: offers only offered+unexpired; accept→booking accepted state; decline→removed, re-accept 422; jobs list/show with customer/address (access_notes only on detail).
- Step 11: eta stores eta_minutes/eta_at; arriving→arrived transitions; start requires valid customer start_code (5 wrong → 429, existing suite); start-code/refresh 200 `{requested_at}` (≤3/booking); release (Assigned)→searching; no-show records report.
- Step 12: call 200; chat conversation resolve + message POST 201/GET list; complete requires completion_code+checklist→completed; worker→customer rating 201 `{rating,comment,tags}`.
- Step 13: attendance history, appeal{appeal_reason}→pending, leave after:today + delete future only, shifts list/check-in/check-out, time-off POST 201/GET paginated.
- Step 14: earnings summary/daily_statements/entries shapes + date-range validation (existing suite); daily statement `{date,total_minor,attendance_badge,payout_date,plan,entries}`; payouts list + detail 404/403 ownership; payout-accounts CRUD with `method` enum bank_transfer etc., masked_number, is_default.
- Step 15: performance `{rating_average,rating_count}`; bonus-progress defaults (Silver/28/7) without plan; red-cards `{count,total_penalty_minor,items}`; ratings `{rating_average,monthly_breakdown,reviews}`; regulars (≥2 visits) `{regulars:[...]}`.
- Step 16: SOS 201 open (seeded perms); issue show `{issue,customer_name,visit_time,respond_by}` + reply appends resolution_notes; notifications list; logout revokes token (subsequent /me 401); account delete blocked with active bookings, succeeds after completion (422 message verified).
