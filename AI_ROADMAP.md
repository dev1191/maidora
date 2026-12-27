# Maidora AI Roadmap (Post-MVP)

Planned AI add-on modules to build after MVP completion. Each module should live under `app/Domain/AI/` behind a feature toggle, with graceful fallbacks and heavy calls dispatched to a dedicated `ai` queue.

---

## Priority Top 3 (Highest ROI)

### 1. Support & Issue Triage + Draft Replies

- **Problem:** Operations staff have to read full chat threads, booking history, and worker replies for every issue or ticket before acting.
- **Example:**
    - Customer writes: _"Maid came 40 mins late, skipped kitchen, left early. Want refund."_
    - AI automatically tags: `category: late_arrival + incomplete_work`, `priority: high`, `refund_risk: yes`.
    - AI drafts a reply summarizing verified check-in time and suggested resolution (e.g. partial credit).
    - Admin reviews and sends.
- **Value:** Cuts handling time per ticket significantly and ensures urgent refund risks are prioritized first.

### 2. Smart Duration Estimator

- **Problem:** Customers frequently pick the wrong visit duration. Too short causes incomplete jobs and low ratings; too long causes overpayment or drop-off.
- **Example:**
    - Customer configures `home_profile`: `3BHK`, `2 bathrooms`, `pets: true`, `4 people`.
    - Static formula (`AddressResource`) suggests `150 min`.
    - AI analyzes historical bookings for similar homes in the same zone and recommends `180 min` (_"Most 3BHK homes with pets need 3 hrs"_).
- **Value:** Fewer incomplete visits, fewer surprise mid-visit extensions, higher ratings, and better scheduling accuracy.

### 3. Review Sentiment & Worker Risk Alerts

- **Problem:** Average ratings hide real root causes until a worker is already losing customers or churning.
- **Example:**
    - A worker's monthly average drops from `4.8` to `4.1`.
    - AI summarizes recent review comments: _"4 of 5 low ratings mention late arrival (15–25 min) on morning slots; zero complaints about cleaning quality."_
    - Operations can adjust the worker's morning start time instead of suspending a strong cleaner.
- **Value:** Early detection of fixable operational issues and better worker retention.

---

## Full AI Feature Backlog

### Customer App

1. Natural-language booking chat
2. Smart duration estimator (from `home_profile` + booking history)
3. Smart worker matcher / ranking
4. Personalized add-on suggestions
5. Smart pack recommender (pack vs pay-per-visit savings)
6. FAQ & policy AI helper
7. Voice booking (Hindi / Nepali / English)
8. Auto-fill home profile from room photo

### Worker App

9. AI earnings & bonus coach
10. Route & schedule optimizer
11. Voice-to-text issue replies & job notes
12. Translation for customer chat and instructions
13. Shift / leave conflict warnings
14. KYC document auto-check (OCR + expiry alert)

### Admin & Operations

15. Demand forecasting (by zone, day, hour)
16. Dynamic pricing / surge recommendations
17. Support ticket & issue auto-triage + summary
18. Draft replies for support agents
19. Review sentiment & low-rating root-cause summary
20. Worker churn / `at_risk` prediction
21. Fraud & anomaly detection (GPS check-in, refunds, coupons, no-shows)
22. AI analytics Q&A for dashboard reports
23. Auto-generated blog/SEO content & notification copy
24. Dispatch fallback suggestions when no worker is free

---

## Architecture Guidelines

- Keep core booking, dispatch, and payment flows free of hard AI dependencies.
- Gate every AI module behind a settings flag with a safe non-AI fallback.
- Run LLM and forecasting workloads on a dedicated `ai` queue, outside HTTP request lifecycles.
- Store prompts, provider credentials, and usage logs per module for cost tracking.
