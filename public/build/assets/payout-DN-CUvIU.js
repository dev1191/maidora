import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './app-input-ZmafDdP4.js';
import { t as r } from './app-select-DOtIdnTK.js';
import { a as i, i as a, n as o, r as s, t as c } from './card-yu7HIpAT.js';
import { t as l } from './checkbox-C203fnkL.js';
import { t as u } from './label-DpFyToQa.js';
var d = e(),
    f = t(),
    p = [
        { value: `bank_transfer`, label: `Bank Transfer` },
        { value: `manual`, label: `Manual` },
    ];
function m(e) {
    let t = (0, d.c)(81),
        { data: m, errors: h, onChange: g } = e,
        _;
    t[0] !== m.allowed_payout_methods || t[1] !== g
        ? ((_ = (e, t) => {
              let n = t
                  ? Array.from(new Set([...m.allowed_payout_methods, e]))
                  : m.allowed_payout_methods.filter((t) => t !== e);
              g(`allowed_payout_methods`, n);
          }),
          (t[0] = m.allowed_payout_methods),
          (t[1] = g),
          (t[2] = _))
        : (_ = t[2]);
    let v = _,
        y;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = (0, f.jsxs)(a, {
              children: [
                  (0, f.jsx)(i, { children: `Payout Settings` }),
                  (0, f.jsx)(s, {
                      children: `Configure worker payout schedules, minimum thresholds, and supported payout methods.`,
                  }),
              ],
          })),
          (t[3] = y))
        : (y = t[3]);
    let b;
    t[4] === g
        ? (b = t[5])
        : ((b = (e) => g(`payouts_enabled`, e === !0)), (t[4] = g), (t[5] = b));
    let x;
    t[6] !== m.payouts_enabled || t[7] !== b
        ? ((x = (0, f.jsxs)(`label`, {
              className: `flex items-center gap-2 text-sm`,
              children: [
                  (0, f.jsx)(l, {
                      checked: m.payouts_enabled,
                      onCheckedChange: b,
                  }),
                  `Payouts enabled`,
              ],
          })),
          (t[6] = m.payouts_enabled),
          (t[7] = b),
          (t[8] = x))
        : (x = t[8]);
    let S;
    t[9] === g
        ? (S = t[10])
        : ((S = (e) => g(`automatic_payouts_enabled`, e === !0)),
          (t[9] = g),
          (t[10] = S));
    let C;
    t[11] !== m.automatic_payouts_enabled || t[12] !== S
        ? ((C = (0, f.jsxs)(`label`, {
              className: `flex items-center gap-2 text-sm`,
              children: [
                  (0, f.jsx)(l, {
                      checked: m.automatic_payouts_enabled,
                      onCheckedChange: S,
                  }),
                  `Automatic payouts enabled`,
              ],
          })),
          (t[11] = m.automatic_payouts_enabled),
          (t[12] = S),
          (t[13] = C))
        : (C = t[13]);
    let w;
    t[14] !== x || t[15] !== C
        ? ((w = (0, f.jsxs)(`div`, {
              className: `flex flex-wrap gap-6`,
              children: [x, C],
          })),
          (t[14] = x),
          (t[15] = C),
          (t[16] = w))
        : (w = t[16]);
    let T;
    t[17] === g
        ? (T = t[18])
        : ((T = (e) => g(`payout_mode`, e)), (t[17] = g), (t[18] = T));
    let E;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = [
              { value: `manual`, label: `Manual` },
              { value: `automatic`, label: `Automatic` },
          ]),
          (t[19] = E))
        : (E = t[19]);
    let D;
    t[20] !== m.payout_mode || t[21] !== h.payout_mode || t[22] !== T
        ? ((D = (0, f.jsx)(r, {
              label: `Payout Mode`,
              value: m.payout_mode,
              onValueChange: T,
              options: E,
              error: h.payout_mode,
          })),
          (t[20] = m.payout_mode),
          (t[21] = h.payout_mode),
          (t[22] = T),
          (t[23] = D))
        : (D = t[23]);
    let O;
    t[24] === g
        ? (O = t[25])
        : ((O = (e) => g(`payout_schedule`, e)), (t[24] = g), (t[25] = O));
    let k;
    t[26] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = [
              { value: `daily`, label: `Daily` },
              { value: `weekly`, label: `Weekly` },
              { value: `biweekly`, label: `Biweekly` },
              { value: `monthly`, label: `Monthly` },
          ]),
          (t[26] = k))
        : (k = t[26]);
    let A;
    t[27] !== m.payout_schedule || t[28] !== h.payout_schedule || t[29] !== O
        ? ((A = (0, f.jsx)(r, {
              label: `Payout Schedule`,
              value: m.payout_schedule,
              onValueChange: O,
              options: k,
              error: h.payout_schedule,
          })),
          (t[27] = m.payout_schedule),
          (t[28] = h.payout_schedule),
          (t[29] = O),
          (t[30] = A))
        : (A = t[30]);
    let j;
    t[31] === g
        ? (j = t[32])
        : ((j = (e) => g(`default_payout_method`, e)),
          (t[31] = g),
          (t[32] = j));
    let M;
    t[33] !== m.default_payout_method ||
    t[34] !== h.default_payout_method ||
    t[35] !== j
        ? ((M = (0, f.jsx)(r, {
              label: `Default Payout Method`,
              value: m.default_payout_method,
              onValueChange: j,
              options: p,
              error: h.default_payout_method,
          })),
          (t[33] = m.default_payout_method),
          (t[34] = h.default_payout_method),
          (t[35] = j),
          (t[36] = M))
        : (M = t[36]);
    let N;
    t[37] !== D || t[38] !== A || t[39] !== M
        ? ((N = (0, f.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-3`,
              children: [D, A, M],
          })),
          (t[37] = D),
          (t[38] = A),
          (t[39] = M),
          (t[40] = N))
        : (N = t[40]);
    let P;
    t[41] === g
        ? (P = t[42])
        : ((P = (e) => g(`minimum_payout_amount`, e.target.value)),
          (t[41] = g),
          (t[42] = P));
    let F;
    t[43] !== m.minimum_payout_amount ||
    t[44] !== h.minimum_payout_amount ||
    t[45] !== P
        ? ((F = (0, f.jsx)(n, {
              label: `Minimum Payout Amount`,
              type: `number`,
              step: `0.01`,
              min: `0`,
              value: m.minimum_payout_amount,
              onChange: P,
              error: h.minimum_payout_amount,
          })),
          (t[43] = m.minimum_payout_amount),
          (t[44] = h.minimum_payout_amount),
          (t[45] = P),
          (t[46] = F))
        : (F = t[46]);
    let I;
    t[47] === g
        ? (I = t[48])
        : ((I = (e) => g(`payout_currency`, e.target.value.toUpperCase())),
          (t[47] = g),
          (t[48] = I));
    let L;
    t[49] !== m.payout_currency || t[50] !== h.payout_currency || t[51] !== I
        ? ((L = (0, f.jsx)(n, {
              label: `Payout Currency`,
              maxLength: 3,
              value: m.payout_currency,
              onChange: I,
              error: h.payout_currency,
          })),
          (t[49] = m.payout_currency),
          (t[50] = h.payout_currency),
          (t[51] = I),
          (t[52] = L))
        : (L = t[52]);
    let R = String(m.earning_hold_hours),
        z;
    t[53] === g
        ? (z = t[54])
        : ((z = (e) => g(`earning_hold_hours`, Number(e.target.value) || 0)),
          (t[53] = g),
          (t[54] = z));
    let B;
    t[55] !== h.earning_hold_hours || t[56] !== R || t[57] !== z
        ? ((B = (0, f.jsx)(n, {
              label: `Earning Hold (Hours)`,
              type: `number`,
              min: `0`,
              value: R,
              onChange: z,
              error: h.earning_hold_hours,
          })),
          (t[55] = h.earning_hold_hours),
          (t[56] = R),
          (t[57] = z),
          (t[58] = B))
        : (B = t[58]);
    let V;
    t[59] === g
        ? (V = t[60])
        : ((V = (e) => g(`platform_payout_fee`, e.target.value)),
          (t[59] = g),
          (t[60] = V));
    let H;
    t[61] !== m.platform_payout_fee ||
    t[62] !== h.platform_payout_fee ||
    t[63] !== V
        ? ((H = (0, f.jsx)(n, {
              label: `Platform Payout Fee`,
              type: `number`,
              step: `0.01`,
              min: `0`,
              value: m.platform_payout_fee,
              onChange: V,
              error: h.platform_payout_fee,
          })),
          (t[61] = m.platform_payout_fee),
          (t[62] = h.platform_payout_fee),
          (t[63] = V),
          (t[64] = H))
        : (H = t[64]);
    let U;
    t[65] !== F || t[66] !== L || t[67] !== B || t[68] !== H
        ? ((U = (0, f.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-4`,
              children: [F, L, B, H],
          })),
          (t[65] = F),
          (t[66] = L),
          (t[67] = B),
          (t[68] = H),
          (t[69] = U))
        : (U = t[69]);
    let W;
    t[70] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((W = (0, f.jsx)(u, {
              className: `text-xs tracking-wide text-muted-foreground uppercase`,
              children: `Allowed Payout Methods`,
          })),
          (t[70] = W))
        : (W = t[70]);
    let G;
    t[71] !== m.allowed_payout_methods || t[72] !== v
        ? ((G = p.map((e) =>
              (0, f.jsxs)(
                  `label`,
                  {
                      className: `flex items-center gap-2 text-sm`,
                      children: [
                          (0, f.jsx)(l, {
                              checked: m.allowed_payout_methods.includes(
                                  e.value,
                              ),
                              onCheckedChange: (t) => v(e.value, t === !0),
                          }),
                          e.label,
                      ],
                  },
                  e.value,
              ),
          )),
          (t[71] = m.allowed_payout_methods),
          (t[72] = v),
          (t[73] = G))
        : (G = t[73]);
    let K;
    t[74] === G
        ? (K = t[75])
        : ((K = (0, f.jsxs)(`div`, {
              className: `space-y-2 rounded-lg border p-3`,
              children: [
                  W,
                  (0, f.jsx)(`div`, {
                      className: `flex flex-wrap gap-4`,
                      children: G,
                  }),
              ],
          })),
          (t[74] = G),
          (t[75] = K));
    let q;
    return (
        t[76] !== N || t[77] !== U || t[78] !== K || t[79] !== w
            ? ((q = (0, f.jsxs)(c, {
                  children: [
                      y,
                      (0, f.jsxs)(o, {
                          className: `space-y-4`,
                          children: [w, N, U, K],
                      }),
                  ],
              })),
              (t[76] = N),
              (t[77] = U),
              (t[78] = K),
              (t[79] = w),
              (t[80] = q))
            : (q = t[80]),
        q
    );
}
export { m as PayoutSettingsTab };
