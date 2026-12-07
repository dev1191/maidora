# Maidora — Worker Registration & Onboarding Workflow

**Document version:** 1.0
**Date:** 7 December 2026
**Status:** Proposed design (extends the Maidora Technical System Design Document)
**Reference model:** Snabbit / Pronto-style assisted worker onboarding. This is an independent design, not a description of proprietary internals.
**Scope:** Worker **Flutter app and its REST API only**. The public website has no worker registration or login, and web admin screens are out of scope for this document.

---

## 1. What is publicly known about Snabbit and Pronto

Neither company publishes a step-by-step worker registration flow, and the app screens are not public. The following is the publicly reported shape of their onboarding.

### Pronto

- Candidates who pass screening enter a **five-day training programme** covering hard skills across all 14 services, soft skills, grooming and hygiene, tech literacy, e-bike riding, and Pronto's processes and values.
- **Background checks run at the same time** as training, verifying court records and police verification using Aadhaar and PAN documents.
- Training is **in person**, and workers receive **scheduled shift assignments**.
- Professionals operate within **polygons around each hub** (a 10-minute radius).

### Snabbit

- Workers undergo **background verification and training** on service quality and customer interaction before joining.
- The company manages the whole model, from **sourcing to training to deploying** experts.
- Training includes **guardrails on tasks** that could compromise worker safety.
- Workers are engaged on **full-time contracts** in a "captive supply with flexibility" model, outside the usual gig/employee categories.
- Safety features reported: **one-tap SOS** and **police-led safety training**.

### Takeaway

Both run an **assisted pipeline**: source, screen, verify, train in person, then activate. It is not a self-serve "upload documents and go online" flow. Quality control and worker safety are built into onboarding, not added later.

> Everything in sections 2 onward is Maidora's own design, informed by the pattern above. It is not a claim about how Snabbit or Pronto implement it internally.

---

## 2. Proposed Maidora onboarding pipeline

| #   | Stage                     | Owner                             | Output                                                                      |
| --- | ------------------------- | --------------------------------- | --------------------------------------------------------------------------- |
| 1   | **Apply**                 | Worker (app) or ops (on behalf)   | Phone-verified applicant with basic profile, area and services offered      |
| 2   | **Screening**             | Ops / recruiter                   | Short call or in-person interview; pass/reject with notes                   |
| 3   | **Documents**             | Worker + Worker Verification role | Required documents uploaded and reviewed                                    |
| 4   | **Background check**      | Verification role / provider      | Check result recorded (runs in parallel with training)                      |
| 5   | **Training & assessment** | Trainer                           | Attendance, assessment result per service, safety briefing                  |
| 6   | **Approval**              | Operations manager                | Worker approved; per-service eligibility granted                            |
| 7   | **Activation**            | Ops / finance                     | Payout account verified, compensation plan assigned, first shifts scheduled |
| 8   | **Probation**             | Ops / QA                          | First N jobs monitored; confirm or extend probation                         |

### Stage rules

- A worker **cannot go online or receive offers** until stage 6 is complete and activation (stage 7) conditions are met.
- Stages 3, 4 and 5 can overlap. The worker moves to `ready_for_approval` only when all required items are complete.
- Every stage change records an actor, timestamp and reason.
- Rejection at any stage is allowed with a reason code. Re-application policy (cooldown, re-review) is a business decision.
- Service eligibility is granted **per service** (`worker_services`), only after the relevant assessment is passed.

### Flutter app responsibilities

- **In the app:** phone OTP login, application and profile, document upload, onboarding status and next step, training schedule, agreement acceptance, payout account submission, and (after activation) the normal worker features.
- **Not in the app:** approval, screening, background-check, assessment and activation decisions. These are made by staff and enforced server-side; the app only displays the result.
- The app must treat the API as the source of truth for the current stage and never infer eligibility locally.

---

## 3. Gap in the current design

`worker_profiles.approval_status` currently has: `pending`, `approved`, `rejected`, `suspended`. That is too coarse to represent a multi-step pipeline. Keep it as the **final eligibility state** and add a separate onboarding stage, so the two concerns do not overload one column.

---

## 4. Data model additions

### 4.1 Enum

`WorkerOnboardingStage`: `applied`, `screening`, `documents`, `verification`, `training`, `ready_for_approval`, `approved`, `activated`, `probation`, `rejected`, `withdrawn`

Use a PHP backed enum with an Eloquent cast, consistent with the rest of the document.

### 4.2 `worker_profiles` (new columns)

- `onboarding_stage` (enum above)
- `onboarding_started_at`, `onboarding_completed_at` nullable
- `activated_at` nullable
- `probation_ends_at` nullable
- `recruited_by` nullable FK (staff or referring worker), `source` nullable (referral, walk-in, campaign)

### 4.3 `worker_onboarding_events`

Append-only stage history, similar to `booking_status_history`.

- `id`, `worker_id`, `from_stage`, `to_stage`
- `actor_type`, `actor_id`, `reason_code`, `notes` nullable
- `created_at`

### 4.4 `worker_screenings`

- `id`, `worker_id`, `screened_by`
- `method` (phone, in_person, video)
- `result` (pass, fail, hold), `notes`, `screened_at`

### 4.5 `worker_background_checks`

- `id`, `worker_id`
- `check_type` (police_clearance, court_records, reference, identity, other) — prefer a configurable catalogue over a fixed enum, since available checks vary by market
- `method` (provider, manual)
- `provider`, `provider_reference` nullable
- `status` (pending, clear, adverse, inconclusive, expired)
- `result_summary` (redacted), `document_id` nullable FK to `worker_documents`
- `requested_at`, `completed_at` nullable, `reviewed_by` nullable
- `expires_at` nullable

Restrict access, keep results private, and define retention. Do not store more detail than needed.

### 4.6 `training_programs`, `training_sessions`, `training_attendance`

- `training_programs`: `id`, `name`, `code`, `service_id` nullable, `duration_hours`, `active`, `pass_mark` nullable
- `training_sessions`: `id`, `program_id`, `trainer_id`, `zone_id` nullable, `starts_at`, `ends_at`, `location`, `capacity`, `status`
- `training_attendance`: `id`, `session_id`, `worker_id`, `attended` boolean, `checked_in_at` nullable, `notes`

### 4.7 `worker_assessments`

- `id`, `worker_id`, `program_id`, `service_id` nullable
- `assessed_by`, `score` nullable, `result` (pass, fail, retake)
- `attempt_number`, `assessed_at`, `notes`

A passed assessment is the prerequisite for creating or approving the matching `worker_services` row.

### 4.8 Agreements and consent (recommended)

- `worker_agreements`: `id`, `worker_id`, `agreement_type` (terms, safety_policy, code_of_conduct, location_consent), `version`, `accepted_at`, `ip_address` nullable
- Store the accepted version so later changes do not rewrite what the worker agreed to. This also supports the location-tracking consent already required in the main document.

### 4.9 Existing tables reused

- `worker_document_types`, `worker_documents`: the configurable document catalogue and review workflow
- `worker_services`: per-service eligibility
- `worker_payout_accounts`: verified before activation
- `worker_compensation_plan_assignments`: assigned at activation
- `worker_shifts`: first shifts scheduled after activation

---

## 5. Activation checklist (stage 7)

A worker becomes `activated` only when all of these are true:

1. All required, active `worker_document_types` have an `approved`, non-expired document.
2. Required background checks are `clear` and not expired.
3. At least one `worker_services` row is `approved` (backed by a passed assessment).
4. Required agreements are accepted at the current version.
5. A payout account exists and is `verified` (or an explicit documented exception).
6. A compensation plan assignment is effective.
7. Worker has a home zone (`home_zone_id`).

Enforce this server-side in one `ActivateWorkerAction`. Do not rely on UI checks.

---

## 6. Probation (stage 8)

- Configurable number of jobs or days (`WorkerSettings`).
- Optional: lower offer radius or limited service set during probation.
- QA signals: ratings, punctuality, complaint rate, supervisor spot checks.
- Outcome: confirm, extend probation, or suspend. Record via the stage history table.

---

## 7. Safety measures to include from the start

Taken from the pattern both companies publicly emphasise, adapted as Maidora decisions to confirm:

- Safety briefing and code of conduct as a mandatory training module.
- **Task guardrails:** clear list of tasks workers must not perform (e.g. unsafe heights, hazardous chemicals), reflected in the service catalogue and training.
- In-app **SOS / help** action in the worker app, routed to an ops queue.
- Clear policy on what customer information workers see before and after assignment (already in the main document).

---

## 8. Worker app API (Flutter)

All endpoints are under `/api/v1`, use the existing OTP-based token auth (Sanctum), JSON, UTC ISO-8601 timestamps and the standard `{data, meta, errors}` envelope. Worker-only endpoints require the authenticated user to have (or be creating) a worker profile.

### 8.1 Endpoints

| Method | Endpoint                                 | Purpose                                                                  |
| ------ | ---------------------------------------- | ------------------------------------------------------------------------ |
| POST   | `/auth/otp/request`, `/auth/otp/verify`  | Phone login (existing)                                                   |
| POST   | `/worker/apply`                          | Create the application/profile after OTP; sets stage `applied`           |
| PATCH  | `/worker/profile`                        | Update profile fields while onboarding is open                           |
| GET    | `/worker/onboarding`                     | Current stage, checklist, next step, blocking reasons                    |
| GET    | `/worker/documents/requirements`         | Active document types (required, expiry rule)                            |
| POST   | `/worker/documents`                      | Upload a private document (multipart); idempotent per type and file hash |
| GET    | `/worker/documents`                      | Own submissions with status and rejection reason                         |
| GET    | `/worker/training/sessions`              | Sessions assigned to or open for the worker                              |
| POST   | `/worker/training/sessions/{id}/confirm` | Confirm or decline attendance (where self-confirmation is allowed)       |
| GET    | `/worker/assessments`                    | Own assessment results per service                                       |
| GET    | `/worker/agreements`                     | Agreements and versions required, with accepted status                   |
| POST   | `/worker/agreements/{type}/accept`       | Accept the current version                                               |
| GET    | `/worker/services`                       | Service eligibility status (existing)                                    |
| POST   | `/worker/payout-accounts`                | Submit payout destination for verification                               |
| GET    | `/worker/payout-accounts`                | Own destinations (masked) and verification status                        |
| POST   | `/worker/devices`                        | Register or refresh the FCM push token                                   |
| POST   | `/worker/withdraw`                       | Withdraw the application                                                 |

After activation the existing worker endpoints (availability, offers, bookings, earnings, shifts, payouts) apply unchanged.

### 8.2 `GET /worker/onboarding` response (example)

```json
{
    "data": {
        "stage": "documents",
        "approval_status": "pending",
        "can_go_online": false,
        "next_step": {
            "code": "upload_documents",
            "title": "Upload required documents",
            "blocking": true
        },
        "checklist": [
            { "code": "profile", "status": "complete" },
            {
                "code": "documents",
                "status": "in_progress",
                "detail": "2 of 3 approved"
            },
            { "code": "background_check", "status": "pending" },
            { "code": "training", "status": "not_started" },
            { "code": "agreements", "status": "not_started" },
            { "code": "payout_account", "status": "not_started" }
        ],
        "rejection": null,
        "updated_at": "2026-12-07T10:30:00Z"
    }
}
```

Notes:

- `stage` is the `WorkerOnboardingStage` value. `can_go_online` is computed server-side from the activation checklist.
- The checklist is generated from active configuration (required document types, required steps), so the app renders whatever the server returns rather than hard-coding steps.
- Do not expose internal screening notes or background-check details to the worker. Show only a status such as pending, clear or action needed, plus a worker-safe reason where appropriate.

### 8.3 Behavior rules

- **Gating:** `/worker/availability/online`, location and offer endpoints return `403` with a stable error code (for example `worker_not_activated`) until activation.
- **Edit locks:** profile and document edits are rejected with `409` when the stage no longer allows them; the error code tells the app why.
- **Idempotency:** uploads, agreement acceptance, payout-account submission and withdrawal accept an `Idempotency-Key` header.
- **Uploads:** validate type and size, store privately, never return public URLs. Return a signed, short-lived URL only to the owner when a preview is required.
- **Rate limits:** OTP, document upload and application endpoints are rate-limited.
- **Errors:** consistent codes the app can map to localized messages, such as `document_type_inactive`, `expiry_required`, `agreement_version_outdated`, `stage_locked`, `worker_not_activated`.
- **Polling and push:** the app refreshes `/worker/onboarding` on launch, on resume and on a push notification. Push is a hint, not the source of truth.

### 8.4 Push notifications (FCM)

Sent on: application received, document approved or rejected (with reason), training scheduled or reminder, assessment result, approval, activation, rejection. Payload carries an event key only; the app fetches details from the API.

### 8.5 Staff-side steps

Screening, background checks, training attendance, assessments, approval and activation are performed by staff through existing back-office tooling and are out of scope here. The Flutter app does not call staff endpoints.

---

## 9. Flutter app screens (onboarding)

1. Phone login and OTP
2. Application and profile form
3. Onboarding home: stage, checklist and next step (driven by `/worker/onboarding`)
4. Document list and upload (camera or gallery), with status and rejection reason
5. Training schedule and details
6. Assessment results
7. Agreements (read and accept, including location consent)
8. Payout account setup
9. Application rejected or on hold (with a worker-safe explanation and any re-apply guidance)
10. Activated confirmation, leading into the normal home dashboard

Handle poor connectivity (retry uploads), denied camera or storage permissions, and expired sessions without losing in-progress form data.

---

## 10. Actions and events (Laravel)

**Actions:** `SubmitWorkerApplicationAction`, `RecordScreeningAction`, `RequestBackgroundCheckAction`, `RecordBackgroundCheckResultAction`, `ScheduleTrainingSessionAction`, `RecordTrainingAttendanceAction`, `RecordAssessmentAction`, `ApproveWorkerAction`, `ActivateWorkerAction`, `RejectWorkerApplicationAction`, `AdvanceOnboardingStageAction`

**Events:** `WorkerApplicationSubmitted`, `WorkerOnboardingStageChanged`, `WorkerApproved`, `WorkerActivated`, `WorkerRejected`

**Notifications:** stage changes, training reminders, document rejection with reason, activation confirmation.

Stage transitions should live in a domain service (validated transitions, one place), not in controllers or the enum alone.

---

## 11. Market-agnostic configuration

Maidora should not hard-code any country's rules. Everything that varies by market is configuration, so each deployment or operator can set its own:

- **Document requirements:** managed through `worker_document_types` (required, expiry, active), editable by staff.
- **Background check types and providers:** a configurable catalogue (type, provider, manual or automated, validity period), not fixed enum cases.
- **Required onboarding steps:** which stages are mandatory (for example, whether a background check or in-person training is required) as settings per zone or market.
- **Training programs:** duration, content, pass mark and languages defined per program and zone.
- **Agreements:** versioned terms, safety policy and consent texts per market and language.
- **Probation rules:** job count or days via `WorkerSettings`, overridable per zone.
- **Worker classification, pay during training, minimum wage and deductions:** operator responsibility. Validate with local legal and accounting advisers before launch; the platform only provides the configuration.
- **Language and localisation:** worker app and training content should support multiple languages.

---

## 12. Suggested build order

1. Enum, `worker_profiles` columns, `worker_onboarding_events`, stage-transition service.
2. Worker onboarding API (`/worker/onboarding`, documents, agreements) and server-side checklist.
3. Screening, background checks, agreements.
4. Training programs, sessions, attendance, assessments.
5. `ActivateWorkerAction` with the checklist, wired to dispatch eligibility.
6. Probation rules and QA reporting.
7. Flutter onboarding screens against the API above.

---

## Sources

- YourStory, "Pronto's 10-minute model is reshaping domestic help in urban India": https://yourstory.com/2025/11/prontos-10-minute-model-redefining-domestic-help-in-urban-india
- TrendHunter, "Pronto Launches Pro Home 10-Minute Service Platform": https://www.trendhunter.com/trends/pro-home-service
- YourStory, "How Snabbit is digitising India's domestic help industry": https://yourstory.com/2025/09/mumbai-startup-on-demand-home-services-snabbit
- AngelOne, "Snabbit, Urban Company Drive Shift Towards App-Based Domestic Help in India": https://www.angelone.in/news/economy/snabbit-urban-company-drive-shift-towards-app-based-domestic-help-in-india
- Snabbit about page: https://snabbit-web.stg.snabbit.com/about
