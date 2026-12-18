# Maidora API — remaining gaps

**Audience:** backend / platform team
**Spec:** `https://maidora.sourcemonster.in/docs/api.json`
**Audited:** 13 Dec 2026

The previous API gap rounds are implemented. This document currently has no unresolved P0-P2 backend items.

## Current implementation

- Start/completion verification codes are customer-only and expire.
- Catalog search supports `q`, `sort`, `zone_id`, `category_id`, and pagination.
- Booking lists support status, date, and pagination filters.
- Onboarding stage and document submission values use frozen enums.
- Worker identity is aligned across booking, tracking, and profile payloads.
- Chat message sends return one message resource.
- Calls are intentionally chat-only; `call_allowed` is `false` until a bridge provider is configured.
