# Maidora — Phase 7A: Operations Agent Workflow Addendum

> **Purpose:** This is an addendum to the existing Maidora Technical System Design. It contains only the additional operational decisions discussed after the original document was prepared. Append it under **Phase 7 — Operations/admin**. Do not replace or duplicate the existing design.

## 1. Operating model confirmation

Maidora uses a **centralized, platform-managed workforce**:

- Maidora recruits, verifies, approves and manages workers.
- Maidora controls customer bookings, pricing, dispatch, service standards, support and worker compensation.
- Internal human agents operate the platform and handle exceptions.
- This MVP does **not** introduce independent vendors/agencies, vendor-owned workers, vendor booking allocation, vendor commissions or a vendor portal.
- Recruitment partners, if used later, are only worker-acquisition sources unless a separate business decision changes the model.

## 2. Agent responsibilities

Use the roles already defined in the design. This section clarifies their day-to-day responsibilities; it does not add a new organizational hierarchy.

| Role                | Operational responsibility                                                                                                                     | Authority boundary                                                                                                             |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Operations Manager  | Monitors queues, handles escalations, reallocates work between agents and reviews unresolved operational cases                                 | Can perform only the booking, worker and support actions granted by permissions; sensitive financial approvals remain separate |
| Dispatcher          | Monitors searching/failed bookings, checks eligible workers, performs permitted manual assignment or reassignment and records override reasons | Cannot bypass worker eligibility or booking constraints without an explicitly authorized override                              |
| Worker Verification | Reviews worker profiles and documents, records missing/rejected items and approves workers/services when permitted                             | Cannot approve their own submissions; suspension and appeal actions require the designated permission                          |
| Support Agent       | Owns assigned customer/worker support tickets, replies, records internal notes and follows the case through resolution                         | Cannot approve refunds or change worker/booking state unless separately permitted                                              |
| Finance Agent       | Reviews payment exceptions, prepares refund/payout work and reconciles settlements                                                             | Refund and payout approval/processing require the relevant finance permissions and approval limits                             |
| Catalog Manager     | Maintains service, package, add-on, zone and pricing records                                                                                   | Cannot change live pricing or policy without the required approval permission, where approval is configured                    |

A staff member may hold more than one role in the MVP. Enforce permissions server-side.

## 3. Work queues and ownership

The operations portal should provide focused queues rather than a generic task-management module:

- **Dispatch queue:** bookings searching beyond the configured threshold, failed dispatches, expired/declined offers and bookings requiring manual assignment.
- **Active booking exceptions:** worker late/no-show, customer no-show, cancellation/reassignment requests, service incidents and safety concerns.
- **Support queue:** new, unassigned, open, waiting and overdue support tickets.
- **Worker verification queue:** new submissions, missing documents, rejected documents awaiting resubmission and service-eligibility reviews.
- **Finance exception queue:** failed payments/refunds/payouts, reconciliation mismatches and items awaiting authorized review.

Normal bookings should continue through automated dispatch. Human agents intervene when a defined exception or alert requires attention; agents should not manually process every booking.

### Ownership rules

- A support ticket has one current responsible staff member through the existing `support_tickets.assigned_to` field.
- Unassigned tickets remain visible in the team queue until claimed or assigned by an authorized manager.
- Reassigning a ticket records the previous owner, new owner, actor, timestamp and reason in the activity/audit history.
- Booking-to-worker assignment remains separate from staff ownership. `booking_assignments` records worker offers and assignments; it must not be used to represent which agent is handling an exception.
- For booking issues that need ongoing staff ownership, link the issue to a support ticket rather than introducing a general-purpose task system.

## 4. Exception handling procedures

| Trigger                                                                 | First action                                                                                                 | Escalation / resolution                                                                                                                |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| Booking remains in `searching` beyond the configured dispatch threshold | Dispatcher checks candidate availability, offer history and dispatch failure reason                          | Retry/expand dispatch according to policy or manually assign an eligible worker; escalate if no eligible worker exists                 |
| All offers expire or are declined                                       | Dispatcher reviews offer history and eligible candidates                                                     | Retry only within configured limits; otherwise contact the customer or follow the no-worker fallback policy                            |
| Worker is late or does not arrive                                       | Dispatcher/support contacts the worker and checks booking status/location information permitted by policy    | Reassign or cancel under booking policy; notify the customer and record the reason                                                     |
| Worker or customer reports a service issue                              | Create/link a `booking_issue` and support ticket when customer/worker communication or follow-up is required | Support Agent owns the ticket; safety, damage or serious complaints go to the Operations Manager                                       |
| Customer requests a refund                                              | Support Agent records the request and reason                                                                 | Finance reviews and an authorized user approves/processes it under the refund policy                                                   |
| Worker verification is incomplete                                       | Verification staff records missing/rejected documents and required correction                                | Worker remains unapproved or service-ineligible until requirements are met                                                             |
| Payment, payout or reconciliation fails                                 | Finance Agent reviews provider/reference details and records the exception                                   | Retry or escalate according to the finance procedure; never mark a failed transaction as paid manually without reconciliation evidence |

Every manual booking/worker override must have an authorized actor and a recorded reason. Keep booking status, worker assignment, support-ticket status, payment status and payout status as separate lifecycles, as defined elsewhere in the design.

## 5. SLA and escalation policy

Define operational targets as configurable policies, not hard-coded assumptions. At minimum, define targets for:

- Time allowed for a booking to remain in `searching` before alerting dispatch.
- First response time for high-priority and normal support tickets.
- Time to review a new worker/document submission.
- Time to acknowledge a worker no-show, safety issue or serious complaint.
- Time to review a payment/refund/payout exception.

The Operations Manager owns unresolved or overdue operational cases. Escalation should preserve the current owner and full history. Set actual time thresholds during the launch-zone pilot using observed volume and service commitments.

## 6. Agent handover and workload visibility

Add the following operational behaviors to the existing staff and dashboard screens:

- Show unassigned, assigned, overdue and waiting cases.
- Show each agent's open-case count and oldest outstanding case.
- Allow authorized managers to transfer tickets/cases between agents with a reason.
- At shift end or staff absence, leave work visible in the team queue or reassign it; do not silently close or discard pending work.
- Preserve assignment changes and staff actions in the existing activity/audit history.

Keep this lightweight for the MVP. Do not build workforce scheduling for staff, complex capacity planning or a generic task-management product unless pilot operations demonstrate a need.

## 7. Permissions to confirm

Reuse the existing role/permission approach. Confirm granular permissions for these actions:

- View and claim/assign/reassign support tickets.
- View and update booking issues.
- View dispatch queue and manually assign/reassign bookings.
- Perform eligibility overrides, if allowed, with mandatory reason and audit entry.
- Review/approve worker documents and service eligibility.
- Request refunds versus approve/process refunds.
- Prepare payout batches versus approve/process payouts.
- Transfer cases between agents.

Separate request, review and approval permissions for financial actions. Do not grant all permissions merely because a user has the `Support Agent` or `Operations Manager` role.

## 8. Phase 7A acceptance criteria

Phase 7A is complete when:

1. Each defined agent role has documented responsibilities and server-enforced permissions.
2. Dispatch, support, worker-verification and finance exceptions appear in the appropriate queues.
3. Support tickets can be assigned, claimed, transferred and resolved with an audit trail.
4. Booking worker assignment is clearly separate from staff case ownership.
5. Overdue items can be identified using configurable SLA thresholds.
6. Operations Managers can see unresolved work and reassign it without losing history.
7. Refund, payout, suspension and eligibility-override actions are protected by explicit permissions and recorded reasons.

**Deliverable:** A practical operations workflow layered onto the existing Admin/Operations Control Centre, without changing Maidora's centralized workforce model or adding a vendor marketplace.
