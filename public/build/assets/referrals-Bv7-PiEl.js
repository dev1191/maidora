import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './app-input-ZmafDdP4.js';
import { a as r, i, n as a, r as o, t as s } from './card-yu7HIpAT.js';
import { t as c } from './checkbox-C203fnkL.js';
import { t as l } from './label-DpFyToQa.js';
var u = e(),
    d = t();
function f(e) {
    let t = (0, u.c)(41),
        { data: f, errors: p, onChange: m } = e,
        h;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = (0, d.jsxs)(i, {
              children: [
                  (0, d.jsx)(r, { children: `Referral Settings` }),
                  (0, d.jsx)(o, {
                      children: `Configure customer and worker referral rewards and minimum qualifying booking amount.`,
                  }),
              ],
          })),
          (t[0] = h))
        : (h = t[0]);
    let g;
    t[1] === m
        ? (g = t[2])
        : ((g = (e) => m(`referrals_enabled`, e === !0)),
          (t[1] = m),
          (t[2] = g));
    let _;
    t[3] !== f.referrals_enabled || t[4] !== g
        ? ((_ = (0, d.jsx)(c, {
              checked: f.referrals_enabled,
              onCheckedChange: g,
          })),
          (t[3] = f.referrals_enabled),
          (t[4] = g),
          (t[5] = _))
        : (_ = t[5]);
    let v;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = (0, d.jsxs)(`div`, {
              children: [
                  (0, d.jsx)(l, {
                      className: `cursor-pointer font-medium`,
                      children: `Enable Referral Program`,
                  }),
                  (0, d.jsx)(`p`, {
                      className: `text-xs text-muted-foreground`,
                      children: `Allow customers and workers to earn rewards when referring new users.`,
                  }),
              ],
          })),
          (t[6] = v))
        : (v = t[6]);
    let y;
    t[7] === _
        ? (y = t[8])
        : ((y = (0, d.jsxs)(`label`, {
              className: `flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3`,
              children: [_, v],
          })),
          (t[7] = _),
          (t[8] = y));
    let b;
    t[9] === m
        ? (b = t[10])
        : ((b = (e) => m(`customer_reward_amount`, e.target.value)),
          (t[9] = m),
          (t[10] = b));
    let x;
    t[11] !== f.customer_reward_amount ||
    t[12] !== p.customer_reward_amount ||
    t[13] !== b
        ? ((x = (0, d.jsx)(n, {
              label: `Customer Reward Amount`,
              type: `number`,
              step: `0.01`,
              min: `0`,
              value: f.customer_reward_amount,
              onChange: b,
              error: p.customer_reward_amount,
          })),
          (t[11] = f.customer_reward_amount),
          (t[12] = p.customer_reward_amount),
          (t[13] = b),
          (t[14] = x))
        : (x = t[14]);
    let S;
    t[15] === m
        ? (S = t[16])
        : ((S = (e) => m(`worker_reward_amount`, e.target.value)),
          (t[15] = m),
          (t[16] = S));
    let C;
    t[17] !== f.worker_reward_amount ||
    t[18] !== p.worker_reward_amount ||
    t[19] !== S
        ? ((C = (0, d.jsx)(n, {
              label: `Worker Reward Amount`,
              type: `number`,
              step: `0.01`,
              min: `0`,
              value: f.worker_reward_amount,
              onChange: S,
              error: p.worker_reward_amount,
          })),
          (t[17] = f.worker_reward_amount),
          (t[18] = p.worker_reward_amount),
          (t[19] = S),
          (t[20] = C))
        : (C = t[20]);
    let w;
    t[21] === m
        ? (w = t[22])
        : ((w = (e) => m(`min_booking_amount_referral`, e.target.value)),
          (t[21] = m),
          (t[22] = w));
    let T;
    t[23] !== f.min_booking_amount_referral ||
    t[24] !== p.min_booking_amount_referral ||
    t[25] !== w
        ? ((T = (0, d.jsx)(n, {
              label: `Minimum Qualifying Booking Amount`,
              type: `number`,
              step: `0.01`,
              min: `0`,
              value: f.min_booking_amount_referral,
              onChange: w,
              error: p.min_booking_amount_referral,
          })),
          (t[23] = f.min_booking_amount_referral),
          (t[24] = p.min_booking_amount_referral),
          (t[25] = w),
          (t[26] = T))
        : (T = t[26]);
    let E;
    t[27] === m
        ? (E = t[28])
        : ((E = (e) => m(`reward_currency`, e.target.value.toUpperCase())),
          (t[27] = m),
          (t[28] = E));
    let D;
    t[29] !== f.reward_currency || t[30] !== p.reward_currency || t[31] !== E
        ? ((D = (0, d.jsx)(n, {
              label: `Reward Currency (ISO 4217)`,
              maxLength: 3,
              value: f.reward_currency,
              onChange: E,
              error: p.reward_currency,
          })),
          (t[29] = f.reward_currency),
          (t[30] = p.reward_currency),
          (t[31] = E),
          (t[32] = D))
        : (D = t[32]);
    let O;
    t[33] !== T || t[34] !== D || t[35] !== x || t[36] !== C
        ? ((O = (0, d.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2`,
              children: [x, C, T, D],
          })),
          (t[33] = T),
          (t[34] = D),
          (t[35] = x),
          (t[36] = C),
          (t[37] = O))
        : (O = t[37]);
    let k;
    return (
        t[38] !== O || t[39] !== y
            ? ((k = (0, d.jsxs)(s, {
                  children: [
                      h,
                      (0, d.jsxs)(a, {
                          className: `space-y-4`,
                          children: [y, O],
                      }),
                  ],
              })),
              (t[38] = O),
              (t[39] = y),
              (t[40] = k))
            : (k = t[40]),
        k
    );
}
export { f as ReferralSettingsTab };
