import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './app-input-ZmafDdP4.js';
import { t as r } from './app-select-DOtIdnTK.js';
import { a as i, i as a, n as o, r as s, t as c } from './card-yu7HIpAT.js';
import { t as l } from './checkbox-C203fnkL.js';
var u = e(),
    d = t();
function f(e) {
    let t = (0, u.c)(84),
        { data: f, errors: p, onChange: m } = e,
        h;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = (0, d.jsxs)(a, {
              children: [
                  (0, d.jsx)(i, { children: `Pricing & Tax Settings` }),
                  (0, d.jsx)(s, {
                      children: `Configure tax labels, platform fees, cancellation fees, surge caps, and coupon stacking.`,
                  }),
              ],
          })),
          (t[0] = h))
        : (h = t[0]);
    let g;
    t[1] === m
        ? (g = t[2])
        : ((g = (e) => m(`surge_pricing_enabled`, e === !0)),
          (t[1] = m),
          (t[2] = g));
    let _;
    t[3] !== f.surge_pricing_enabled || t[4] !== g
        ? ((_ = (0, d.jsxs)(`label`, {
              className: `flex items-center gap-2 text-sm`,
              children: [
                  (0, d.jsx)(l, {
                      checked: f.surge_pricing_enabled,
                      onCheckedChange: g,
                  }),
                  `Surge pricing enabled`,
              ],
          })),
          (t[3] = f.surge_pricing_enabled),
          (t[4] = g),
          (t[5] = _))
        : (_ = t[5]);
    let v;
    t[6] === m
        ? (v = t[7])
        : ((v = (e) => m(`allow_coupon_stacking`, e === !0)),
          (t[6] = m),
          (t[7] = v));
    let y;
    t[8] !== f.allow_coupon_stacking || t[9] !== v
        ? ((y = (0, d.jsxs)(`label`, {
              className: `flex items-center gap-2 text-sm`,
              children: [
                  (0, d.jsx)(l, {
                      checked: f.allow_coupon_stacking,
                      onCheckedChange: v,
                  }),
                  `Allow coupon stacking`,
              ],
          })),
          (t[8] = f.allow_coupon_stacking),
          (t[9] = v),
          (t[10] = y))
        : (y = t[10]);
    let b;
    t[11] !== _ || t[12] !== y
        ? ((b = (0, d.jsxs)(`div`, {
              className: `flex flex-wrap gap-6`,
              children: [_, y],
          })),
          (t[11] = _),
          (t[12] = y),
          (t[13] = b))
        : (b = t[13]);
    let x;
    t[14] === m
        ? (x = t[15])
        : ((x = (e) => m(`tax_label`, e.target.value)),
          (t[14] = m),
          (t[15] = x));
    let S;
    t[16] !== f.tax_label || t[17] !== p.tax_label || t[18] !== x
        ? ((S = (0, d.jsx)(n, {
              label: `Tax Label`,
              placeholder: `GST / VAT / Tax`,
              maxLength: 32,
              value: f.tax_label,
              onChange: x,
              error: p.tax_label,
          })),
          (t[16] = f.tax_label),
          (t[17] = p.tax_label),
          (t[18] = x),
          (t[19] = S))
        : (S = t[19]);
    let C;
    t[20] === m
        ? (C = t[21])
        : ((C = (e) => m(`default_tax_mode`, e)), (t[20] = m), (t[21] = C));
    let w;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = [
              { value: `exclusive`, label: `Tax Exclusive` },
              { value: `inclusive`, label: `Tax Inclusive` },
          ]),
          (t[22] = w))
        : (w = t[22]);
    let T;
    t[23] !== f.default_tax_mode || t[24] !== p.default_tax_mode || t[25] !== C
        ? ((T = (0, d.jsx)(r, {
              label: `Default Tax Mode`,
              value: f.default_tax_mode,
              onValueChange: C,
              options: w,
              error: p.default_tax_mode,
          })),
          (t[23] = f.default_tax_mode),
          (t[24] = p.default_tax_mode),
          (t[25] = C),
          (t[26] = T))
        : (T = t[26]);
    let E;
    t[27] === m
        ? (E = t[28])
        : ((E = (e) => m(`default_tax_rate`, e.target.value)),
          (t[27] = m),
          (t[28] = E));
    let D;
    t[29] !== f.default_tax_rate || t[30] !== p.default_tax_rate || t[31] !== E
        ? ((D = (0, d.jsx)(n, {
              label: `Default Tax Rate (%)`,
              type: `number`,
              step: `0.01`,
              min: `0`,
              max: `100`,
              value: f.default_tax_rate,
              onChange: E,
              error: p.default_tax_rate,
          })),
          (t[29] = f.default_tax_rate),
          (t[30] = p.default_tax_rate),
          (t[31] = E),
          (t[32] = D))
        : (D = t[32]);
    let O;
    t[33] === m
        ? (O = t[34])
        : ((O = (e) => m(`platform_fee_type`, e)), (t[33] = m), (t[34] = O));
    let k;
    t[35] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = [
              { value: `fixed`, label: `Fixed Amount` },
              { value: `percentage`, label: `Percentage (%)` },
          ]),
          (t[35] = k))
        : (k = t[35]);
    let A;
    t[36] !== f.platform_fee_type ||
    t[37] !== p.platform_fee_type ||
    t[38] !== O
        ? ((A = (0, d.jsx)(r, {
              label: `Platform Fee Type`,
              value: f.platform_fee_type,
              onValueChange: O,
              options: k,
              error: p.platform_fee_type,
          })),
          (t[36] = f.platform_fee_type),
          (t[37] = p.platform_fee_type),
          (t[38] = O),
          (t[39] = A))
        : (A = t[39]);
    let j;
    t[40] === m
        ? (j = t[41])
        : ((j = (e) => m(`platform_fee_amount`, e.target.value)),
          (t[40] = m),
          (t[41] = j));
    let M;
    t[42] !== f.platform_fee_amount ||
    t[43] !== p.platform_fee_amount ||
    t[44] !== j
        ? ((M = (0, d.jsx)(n, {
              label: `Platform Fee Amount`,
              type: `number`,
              step: `0.01`,
              min: `0`,
              value: f.platform_fee_amount,
              onChange: j,
              error: p.platform_fee_amount,
          })),
          (t[42] = f.platform_fee_amount),
          (t[43] = p.platform_fee_amount),
          (t[44] = j),
          (t[45] = M))
        : (M = t[45]);
    let N;
    t[46] === m
        ? (N = t[47])
        : ((N = (e) => m(`cancellation_fee_amount`, e.target.value)),
          (t[46] = m),
          (t[47] = N));
    let P;
    t[48] !== f.cancellation_fee_amount ||
    t[49] !== p.cancellation_fee_amount ||
    t[50] !== N
        ? ((P = (0, d.jsx)(n, {
              label: `Cancellation Fee Amount`,
              type: `number`,
              step: `0.01`,
              min: `0`,
              value: f.cancellation_fee_amount,
              onChange: N,
              error: p.cancellation_fee_amount,
          })),
          (t[48] = f.cancellation_fee_amount),
          (t[49] = p.cancellation_fee_amount),
          (t[50] = N),
          (t[51] = P))
        : (P = t[51]);
    let F;
    t[52] === m
        ? (F = t[53])
        : ((F = (e) => m(`rounding_mode`, e)), (t[52] = m), (t[53] = F));
    let I;
    t[54] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = [
              { value: `half_up`, label: `Half Up` },
              { value: `floor`, label: `Floor` },
              { value: `ceil`, label: `Ceiling` },
          ]),
          (t[54] = I))
        : (I = t[54]);
    let L;
    t[55] !== f.rounding_mode || t[56] !== p.rounding_mode || t[57] !== F
        ? ((L = (0, d.jsx)(r, {
              label: `Rounding Mode`,
              value: f.rounding_mode,
              onValueChange: F,
              options: I,
              error: p.rounding_mode,
          })),
          (t[55] = f.rounding_mode),
          (t[56] = p.rounding_mode),
          (t[57] = F),
          (t[58] = L))
        : (L = t[58]);
    let R;
    t[59] === m
        ? (R = t[60])
        : ((R = (e) => m(`minimum_booking_amount`, e.target.value)),
          (t[59] = m),
          (t[60] = R));
    let z;
    t[61] !== f.minimum_booking_amount ||
    t[62] !== p.minimum_booking_amount ||
    t[63] !== R
        ? ((z = (0, d.jsx)(n, {
              label: `Minimum Booking Amount`,
              type: `number`,
              step: `0.01`,
              min: `0`,
              value: f.minimum_booking_amount,
              onChange: R,
              error: p.minimum_booking_amount,
          })),
          (t[61] = f.minimum_booking_amount),
          (t[62] = p.minimum_booking_amount),
          (t[63] = R),
          (t[64] = z))
        : (z = t[64]);
    let B;
    t[65] === m
        ? (B = t[66])
        : ((B = (e) => m(`max_surge_multiplier`, e.target.value)),
          (t[65] = m),
          (t[66] = B));
    let V;
    t[67] !== f.max_surge_multiplier ||
    t[68] !== p.max_surge_multiplier ||
    t[69] !== B
        ? ((V = (0, d.jsx)(n, {
              label: `Max Surge Multiplier`,
              type: `number`,
              step: `0.1`,
              min: `1`,
              max: `10`,
              value: f.max_surge_multiplier,
              onChange: B,
              error: p.max_surge_multiplier,
          })),
          (t[67] = f.max_surge_multiplier),
          (t[68] = p.max_surge_multiplier),
          (t[69] = B),
          (t[70] = V))
        : (V = t[70]);
    let H;
    t[71] !== T ||
    t[72] !== D ||
    t[73] !== A ||
    t[74] !== M ||
    t[75] !== P ||
    t[76] !== L ||
    t[77] !== z ||
    t[78] !== V ||
    t[79] !== S
        ? ((H = (0, d.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-3`,
              children: [S, T, D, A, M, P, L, z, V],
          })),
          (t[71] = T),
          (t[72] = D),
          (t[73] = A),
          (t[74] = M),
          (t[75] = P),
          (t[76] = L),
          (t[77] = z),
          (t[78] = V),
          (t[79] = S),
          (t[80] = H))
        : (H = t[80]);
    let U;
    return (
        t[81] !== H || t[82] !== b
            ? ((U = (0, d.jsxs)(c, {
                  children: [
                      h,
                      (0, d.jsxs)(o, {
                          className: `space-y-5`,
                          children: [b, H],
                      }),
                  ],
              })),
              (t[81] = H),
              (t[82] = b),
              (t[83] = U))
            : (U = t[83]),
        U
    );
}
export { f as PricingSettingsTab };
