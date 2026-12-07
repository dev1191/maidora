import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './app-input-ZmafDdP4.js';
import { a as r, i, n as a, r as o, t as s } from './card-yu7HIpAT.js';
var c = e(),
    l = t();
function u(e) {
    let t = (0, c.c)(44),
        { data: u, setData: d, errors: f } = e,
        p;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = (0, l.jsxs)(i, {
              children: [
                  (0, l.jsx)(r, { children: `Booking & Dispatch Defaults` }),
                  (0, l.jsx)(o, {
                      children: `Platform-wide timing defaults for quotes, cancellations, and dispatch rounds.`,
                  }),
              ],
          })),
          (t[0] = p))
        : (p = t[0]);
    let m;
    t[1] === d
        ? (m = t[2])
        : ((m = (e) => d(`min_lead_time_minutes`, Number(e.target.value))),
          (t[1] = d),
          (t[2] = m));
    let h;
    t[3] !== u.min_lead_time_minutes ||
    t[4] !== f.min_lead_time_minutes ||
    t[5] !== m
        ? ((h = (0, l.jsx)(n, {
              id: `min_lead_time_minutes`,
              type: `number`,
              label: `Min Lead Time (mins)`,
              value: u.min_lead_time_minutes,
              onChange: m,
              error: f.min_lead_time_minutes,
          })),
          (t[3] = u.min_lead_time_minutes),
          (t[4] = f.min_lead_time_minutes),
          (t[5] = m),
          (t[6] = h))
        : (h = t[6]);
    let g;
    t[7] === d
        ? (g = t[8])
        : ((g = (e) =>
              d(`cancellation_cutoff_minutes`, Number(e.target.value))),
          (t[7] = d),
          (t[8] = g));
    let _;
    t[9] !== u.cancellation_cutoff_minutes ||
    t[10] !== f.cancellation_cutoff_minutes ||
    t[11] !== g
        ? ((_ = (0, l.jsx)(n, {
              id: `cancellation_cutoff_minutes`,
              type: `number`,
              label: `Cancellation Cutoff (mins)`,
              value: u.cancellation_cutoff_minutes,
              onChange: g,
              error: f.cancellation_cutoff_minutes,
          })),
          (t[9] = u.cancellation_cutoff_minutes),
          (t[10] = f.cancellation_cutoff_minutes),
          (t[11] = g),
          (t[12] = _))
        : (_ = t[12]);
    let v;
    t[13] === d
        ? (v = t[14])
        : ((v = (e) => d(`reschedule_cutoff_minutes`, Number(e.target.value))),
          (t[13] = d),
          (t[14] = v));
    let y;
    t[15] !== u.reschedule_cutoff_minutes ||
    t[16] !== f.reschedule_cutoff_minutes ||
    t[17] !== v
        ? ((y = (0, l.jsx)(n, {
              id: `reschedule_cutoff_minutes`,
              type: `number`,
              label: `Reschedule Cutoff (mins)`,
              value: u.reschedule_cutoff_minutes,
              onChange: v,
              error: f.reschedule_cutoff_minutes,
          })),
          (t[15] = u.reschedule_cutoff_minutes),
          (t[16] = f.reschedule_cutoff_minutes),
          (t[17] = v),
          (t[18] = y))
        : (y = t[18]);
    let b;
    t[19] === d
        ? (b = t[20])
        : ((b = (e) => d(`offer_expiry_seconds`, Number(e.target.value))),
          (t[19] = d),
          (t[20] = b));
    let x;
    t[21] !== u.offer_expiry_seconds ||
    t[22] !== f.offer_expiry_seconds ||
    t[23] !== b
        ? ((x = (0, l.jsx)(n, {
              id: `offer_expiry_seconds`,
              type: `number`,
              label: `Offer Timeout (seconds)`,
              value: u.offer_expiry_seconds,
              onChange: b,
              error: f.offer_expiry_seconds,
          })),
          (t[21] = u.offer_expiry_seconds),
          (t[22] = f.offer_expiry_seconds),
          (t[23] = b),
          (t[24] = x))
        : (x = t[24]);
    let S;
    t[25] === d
        ? (S = t[26])
        : ((S = (e) => d(`max_dispatch_rounds`, Number(e.target.value))),
          (t[25] = d),
          (t[26] = S));
    let C;
    t[27] !== u.max_dispatch_rounds ||
    t[28] !== f.max_dispatch_rounds ||
    t[29] !== S
        ? ((C = (0, l.jsx)(n, {
              id: `max_dispatch_rounds`,
              type: `number`,
              label: `Max Dispatch Rounds`,
              value: u.max_dispatch_rounds,
              onChange: S,
              error: f.max_dispatch_rounds,
          })),
          (t[27] = u.max_dispatch_rounds),
          (t[28] = f.max_dispatch_rounds),
          (t[29] = S),
          (t[30] = C))
        : (C = t[30]);
    let w;
    t[31] === d
        ? (w = t[32])
        : ((w = (e) => d(`quote_expiry_minutes`, Number(e.target.value))),
          (t[31] = d),
          (t[32] = w));
    let T;
    t[33] !== u.quote_expiry_minutes ||
    t[34] !== f.quote_expiry_minutes ||
    t[35] !== w
        ? ((T = (0, l.jsx)(n, {
              id: `quote_expiry_minutes`,
              type: `number`,
              label: `Quote Expiry (mins)`,
              value: u.quote_expiry_minutes,
              onChange: w,
              error: f.quote_expiry_minutes,
          })),
          (t[33] = u.quote_expiry_minutes),
          (t[34] = f.quote_expiry_minutes),
          (t[35] = w),
          (t[36] = T))
        : (T = t[36]);
    let E;
    return (
        t[37] !== C ||
        t[38] !== T ||
        t[39] !== h ||
        t[40] !== _ ||
        t[41] !== y ||
        t[42] !== x
            ? ((E = (0, l.jsxs)(s, {
                  children: [
                      p,
                      (0, l.jsxs)(a, {
                          className: `grid gap-4 sm:grid-cols-3`,
                          children: [h, _, y, x, C, T],
                      }),
                  ],
              })),
              (t[37] = C),
              (t[38] = T),
              (t[39] = h),
              (t[40] = _),
              (t[41] = y),
              (t[42] = x),
              (t[43] = E))
            : (E = t[43]),
        E
    );
}
export { u as BookingSettingsTab };
