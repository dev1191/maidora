import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as ee } from './plus-Dy-yH_lE.js';
import { t as te } from './save-DbdcPGa9.js';
import { kn as ne } from './app-vZQhOQgb.js';
import { t as re } from './app-button-DAWzg1RC.js';
import { t as ie } from './app-date-picker-B06xkZSA.js';
import { t as n } from './app-input-ZmafDdP4.js';
import { t as ae } from './app-select-DOtIdnTK.js';
import { a as oe, i as se, n as ce, t as le } from './card-yu7HIpAT.js';
import { t as r } from './checkbox-C203fnkL.js';
import { t as ue } from './label-DpFyToQa.js';
var de = e(),
    i = t();
function a(e) {
    let t = (0, de.c)(141),
        {
            form: a,
            editingId: o,
            categories: s,
            services: c,
            discountTypes: fe,
            onSubmit: pe,
            onReset: l,
        } = e,
        u;
    t[0] === a
        ? (u = t[1])
        : ((u = (e, t, ee) => {
              let te = a.data[e];
              a.setData(
                  e,
                  ee
                      ? Array.from(new Set([...te, t]))
                      : te.filter((e) => e !== t),
              );
          }),
          (t[0] = a),
          (t[1] = u));
    let d = u,
        me = o === null ? `Create Coupon` : `Edit Coupon`,
        f;
    t[2] === me
        ? (f = t[3])
        : ((f = (0, i.jsx)(oe, { children: me })), (t[2] = me), (t[3] = f));
    let p;
    t[4] !== o || t[5] !== l
        ? ((p =
              o !== null &&
              (0, i.jsx)(re, {
                  type: `button`,
                  size: `sm`,
                  variant: `ghost`,
                  icon: (0, i.jsx)(ee, { className: `h-4 w-4` }),
                  onClick: l,
                  children: `New`,
              })),
          (t[4] = o),
          (t[5] = l),
          (t[6] = p))
        : (p = t[6]);
    let m;
    t[7] !== f || t[8] !== p
        ? ((m = (0, i.jsxs)(se, {
              className: `flex flex-row items-center justify-between space-y-0`,
              children: [f, p],
          })),
          (t[7] = f),
          (t[8] = p),
          (t[9] = m))
        : (m = t[9]);
    let h;
    t[10] === a
        ? (h = t[11])
        : ((h = (e) => a.setData(`code`, e.target.value.toUpperCase())),
          (t[10] = a),
          (t[11] = h));
    let g;
    t[12] !== a.data.code || t[13] !== a.errors.code || t[14] !== h
        ? ((g = (0, i.jsx)(n, {
              id: `coupon-code`,
              label: `Code`,
              value: a.data.code,
              onChange: h,
              placeholder: `WELCOME20`,
              error: a.errors.code,
          })),
          (t[12] = a.data.code),
          (t[13] = a.errors.code),
          (t[14] = h),
          (t[15] = g))
        : (g = t[15]);
    let _;
    t[16] === a
        ? (_ = t[17])
        : ((_ = (e) => a.setData(`name`, e.target.value)),
          (t[16] = a),
          (t[17] = _));
    let v;
    t[18] !== a.data.name || t[19] !== a.errors.name || t[20] !== _
        ? ((v = (0, i.jsx)(n, {
              id: `coupon-name`,
              label: `Name`,
              value: a.data.name,
              onChange: _,
              placeholder: `Welcome 20% Off`,
              error: a.errors.name,
          })),
          (t[18] = a.data.name),
          (t[19] = a.errors.name),
          (t[20] = _),
          (t[21] = v))
        : (v = t[21]);
    let y;
    t[22] !== g || t[23] !== v
        ? ((y = (0, i.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [g, v],
          })),
          (t[22] = g),
          (t[23] = v),
          (t[24] = y))
        : (y = t[24]);
    let b;
    t[25] === a
        ? (b = t[26])
        : ((b = (e) => a.setData(`description`, e.target.value)),
          (t[25] = a),
          (t[26] = b));
    let x;
    t[27] !== a.data.description ||
    t[28] !== a.errors.description ||
    t[29] !== b
        ? ((x = (0, i.jsx)(n, {
              id: `coupon-description`,
              label: `Description`,
              value: a.data.description,
              onChange: b,
              placeholder: `Optional internal or customer note`,
              error: a.errors.description,
          })),
          (t[27] = a.data.description),
          (t[28] = a.errors.description),
          (t[29] = b),
          (t[30] = x))
        : (x = t[30]);
    let S;
    t[31] === a
        ? (S = t[32])
        : ((S = (e) => a.setData(`discount_type`, e)),
          (t[31] = a),
          (t[32] = S));
    let C;
    t[33] !== fe ||
    t[34] !== a.data.discount_type ||
    t[35] !== a.errors.discount_type ||
    t[36] !== S
        ? ((C = (0, i.jsx)(ae, {
              id: `discount-type`,
              label: `Discount Type`,
              value: a.data.discount_type,
              onValueChange: S,
              options: fe,
              error: a.errors.discount_type,
          })),
          (t[33] = fe),
          (t[34] = a.data.discount_type),
          (t[35] = a.errors.discount_type),
          (t[36] = S),
          (t[37] = C))
        : (C = t[37]);
    let w;
    t[38] === a
        ? (w = t[39])
        : ((w = (e) => a.setData(`discount_value`, e.target.value)),
          (t[38] = a),
          (t[39] = w));
    let T;
    t[40] !== a.data.discount_value ||
    t[41] !== a.errors.discount_value ||
    t[42] !== w
        ? ((T = (0, i.jsx)(n, {
              id: `discount-value`,
              label: `Discount Value`,
              type: `number`,
              step: `0.01`,
              min: `0.01`,
              value: a.data.discount_value,
              onChange: w,
              error: a.errors.discount_value,
          })),
          (t[40] = a.data.discount_value),
          (t[41] = a.errors.discount_value),
          (t[42] = w),
          (t[43] = T))
        : (T = t[43]);
    let E;
    t[44] !== C || t[45] !== T
        ? ((E = (0, i.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [C, T],
          })),
          (t[44] = C),
          (t[45] = T),
          (t[46] = E))
        : (E = t[46]);
    let D;
    t[47] === a
        ? (D = t[48])
        : ((D = (e) => a.setData(`max_discount_amount`, e.target.value)),
          (t[47] = a),
          (t[48] = D));
    let O;
    t[49] !== a.data.max_discount_amount ||
    t[50] !== a.errors.max_discount_amount ||
    t[51] !== D
        ? ((O = (0, i.jsx)(n, {
              id: `max-discount`,
              label: `Max Discount Cap`,
              type: `number`,
              step: `0.01`,
              min: `0`,
              value: a.data.max_discount_amount,
              onChange: D,
              placeholder: `Optional`,
              error: a.errors.max_discount_amount,
          })),
          (t[49] = a.data.max_discount_amount),
          (t[50] = a.errors.max_discount_amount),
          (t[51] = D),
          (t[52] = O))
        : (O = t[52]);
    let k;
    t[53] === a
        ? (k = t[54])
        : ((k = (e) => a.setData(`min_booking_amount`, e.target.value)),
          (t[53] = a),
          (t[54] = k));
    let A;
    t[55] !== a.data.min_booking_amount ||
    t[56] !== a.errors.min_booking_amount ||
    t[57] !== k
        ? ((A = (0, i.jsx)(n, {
              id: `min-booking`,
              label: `Min Booking Amount`,
              type: `number`,
              step: `0.01`,
              min: `0`,
              value: a.data.min_booking_amount,
              onChange: k,
              placeholder: `Optional`,
              error: a.errors.min_booking_amount,
          })),
          (t[55] = a.data.min_booking_amount),
          (t[56] = a.errors.min_booking_amount),
          (t[57] = k),
          (t[58] = A))
        : (A = t[58]);
    let j;
    t[59] !== O || t[60] !== A
        ? ((j = (0, i.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [O, A],
          })),
          (t[59] = O),
          (t[60] = A),
          (t[61] = j))
        : (j = t[61]);
    let M;
    t[62] === a
        ? (M = t[63])
        : ((M = (e) => a.setData(`usage_limit_total`, e.target.value)),
          (t[62] = a),
          (t[63] = M));
    let N;
    t[64] !== a.data.usage_limit_total ||
    t[65] !== a.errors.usage_limit_total ||
    t[66] !== M
        ? ((N = (0, i.jsx)(n, {
              id: `limit-total`,
              label: `Total Usage Limit`,
              type: `number`,
              min: `1`,
              value: a.data.usage_limit_total,
              onChange: M,
              placeholder: `Unlimited`,
              error: a.errors.usage_limit_total,
          })),
          (t[64] = a.data.usage_limit_total),
          (t[65] = a.errors.usage_limit_total),
          (t[66] = M),
          (t[67] = N))
        : (N = t[67]);
    let P;
    t[68] === a
        ? (P = t[69])
        : ((P = (e) => a.setData(`usage_limit_per_user`, e.target.value)),
          (t[68] = a),
          (t[69] = P));
    let F;
    t[70] !== a.data.usage_limit_per_user ||
    t[71] !== a.errors.usage_limit_per_user ||
    t[72] !== P
        ? ((F = (0, i.jsx)(n, {
              id: `limit-user`,
              label: `Per-User Limit`,
              type: `number`,
              min: `1`,
              value: a.data.usage_limit_per_user,
              onChange: P,
              placeholder: `Unlimited`,
              error: a.errors.usage_limit_per_user,
          })),
          (t[70] = a.data.usage_limit_per_user),
          (t[71] = a.errors.usage_limit_per_user),
          (t[72] = P),
          (t[73] = F))
        : (F = t[73]);
    let I;
    t[74] !== N || t[75] !== F
        ? ((I = (0, i.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [N, F],
          })),
          (t[74] = N),
          (t[75] = F),
          (t[76] = I))
        : (I = t[76]);
    let L;
    t[77] === a
        ? (L = t[78])
        : ((L = (e) => a.setData(`starts_at`, e)), (t[77] = a), (t[78] = L));
    let R;
    t[79] !== a.data.starts_at || t[80] !== a.errors.starts_at || t[81] !== L
        ? ((R = (0, i.jsx)(ie, {
              id: `starts-at`,
              label: `Starts At`,
              withTime: !0,
              clearable: !0,
              placeholder: `Optional start date`,
              value: a.data.starts_at,
              onChange: L,
              error: a.errors.starts_at,
          })),
          (t[79] = a.data.starts_at),
          (t[80] = a.errors.starts_at),
          (t[81] = L),
          (t[82] = R))
        : (R = t[82]);
    let z;
    t[83] === a
        ? (z = t[84])
        : ((z = (e) => a.setData(`expires_at`, e)), (t[83] = a), (t[84] = z));
    let B;
    t[85] !== a.data.expires_at || t[86] !== a.errors.expires_at || t[87] !== z
        ? ((B = (0, i.jsx)(ie, {
              id: `expires-at`,
              label: `Expires At`,
              withTime: !0,
              clearable: !0,
              placeholder: `Optional expiry date`,
              value: a.data.expires_at,
              onChange: z,
              error: a.errors.expires_at,
          })),
          (t[85] = a.data.expires_at),
          (t[86] = a.errors.expires_at),
          (t[87] = z),
          (t[88] = B))
        : (B = t[88]);
    let V;
    t[89] !== R || t[90] !== B
        ? ((V = (0, i.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [R, B],
          })),
          (t[89] = R),
          (t[90] = B),
          (t[91] = V))
        : (V = t[91]);
    let H;
    t[92] === a
        ? (H = t[93])
        : ((H = (e) => a.setData(`first_booking_only`, e === !0)),
          (t[92] = a),
          (t[93] = H));
    let U;
    t[94] !== a.data.first_booking_only || t[95] !== H
        ? ((U = (0, i.jsxs)(`label`, {
              className: `flex items-center gap-2 text-sm`,
              children: [
                  (0, i.jsx)(r, {
                      checked: a.data.first_booking_only,
                      onCheckedChange: H,
                  }),
                  `First booking only`,
              ],
          })),
          (t[94] = a.data.first_booking_only),
          (t[95] = H),
          (t[96] = U))
        : (U = t[96]);
    let W;
    t[97] === a
        ? (W = t[98])
        : ((W = (e) => a.setData(`is_active`, e === !0)),
          (t[97] = a),
          (t[98] = W));
    let G;
    t[99] !== a.data.is_active || t[100] !== W
        ? ((G = (0, i.jsxs)(`label`, {
              className: `flex items-center gap-2 text-sm`,
              children: [
                  (0, i.jsx)(r, {
                      checked: a.data.is_active,
                      onCheckedChange: W,
                  }),
                  `Active`,
              ],
          })),
          (t[99] = a.data.is_active),
          (t[100] = W),
          (t[101] = G))
        : (G = t[101]);
    let K;
    t[102] !== U || t[103] !== G
        ? ((K = (0, i.jsxs)(`div`, {
              className: `flex flex-wrap gap-4 pt-1`,
              children: [U, G],
          })),
          (t[102] = U),
          (t[103] = G),
          (t[104] = K))
        : (K = t[104]);
    let q;
    t[105] !== s || t[106] !== a.data.category_ids || t[107] !== d
        ? ((q =
              s.length > 0 &&
              (0, i.jsxs)(`div`, {
                  className: `space-y-2 rounded-md border p-3`,
                  children: [
                      (0, i.jsx)(ue, {
                          className: `text-xs tracking-wide text-muted-foreground uppercase`,
                          children: `Applicable Categories (none = all)`,
                      }),
                      (0, i.jsx)(`div`, {
                          className: `grid max-h-32 grid-cols-2 gap-2 overflow-y-auto`,
                          children: s.map((e) =>
                              (0, i.jsxs)(
                                  `label`,
                                  {
                                      className: `flex items-center gap-2 text-sm`,
                                      children: [
                                          (0, i.jsx)(r, {
                                              checked:
                                                  a.data.category_ids.includes(
                                                      e.id,
                                                  ),
                                              onCheckedChange: (t) =>
                                                  d(
                                                      `category_ids`,
                                                      e.id,
                                                      t === !0,
                                                  ),
                                          }),
                                          (0, i.jsx)(`span`, {
                                              className: `truncate`,
                                              children: e.name,
                                          }),
                                      ],
                                  },
                                  e.id,
                              ),
                          ),
                      }),
                  ],
              })),
          (t[105] = s),
          (t[106] = a.data.category_ids),
          (t[107] = d),
          (t[108] = q))
        : (q = t[108]);
    let J;
    t[109] !== a.data.service_ids || t[110] !== c || t[111] !== d
        ? ((J =
              c.length > 0 &&
              (0, i.jsxs)(`div`, {
                  className: `space-y-2 rounded-md border p-3`,
                  children: [
                      (0, i.jsx)(ue, {
                          className: `text-xs tracking-wide text-muted-foreground uppercase`,
                          children: `Applicable Services (none = all)`,
                      }),
                      (0, i.jsx)(`div`, {
                          className: `grid max-h-36 grid-cols-2 gap-2 overflow-y-auto`,
                          children: c.map((e) =>
                              (0, i.jsxs)(
                                  `label`,
                                  {
                                      className: `flex items-center gap-2 text-sm`,
                                      children: [
                                          (0, i.jsx)(r, {
                                              checked:
                                                  a.data.service_ids.includes(
                                                      e.id,
                                                  ),
                                              onCheckedChange: (t) =>
                                                  d(
                                                      `service_ids`,
                                                      e.id,
                                                      t === !0,
                                                  ),
                                          }),
                                          (0, i.jsx)(`span`, {
                                              className: `truncate`,
                                              children: e.name,
                                          }),
                                      ],
                                  },
                                  e.id,
                              ),
                          ),
                      }),
                  ],
              })),
          (t[109] = a.data.service_ids),
          (t[110] = c),
          (t[111] = d),
          (t[112] = J))
        : (J = t[112]);
    let he = o === null ? `Creating...` : `Updating...`,
        Y;
    t[113] === o
        ? (Y = t[114])
        : ((Y =
              o === null
                  ? (0, i.jsx)(ee, { className: `h-4 w-4` })
                  : (0, i.jsx)(te, { className: `h-4 w-4` })),
          (t[113] = o),
          (t[114] = Y));
    let ge = o === null ? `Create Coupon` : `Update Coupon`,
        X;
    t[115] !== a.processing || t[116] !== he || t[117] !== Y || t[118] !== ge
        ? ((X = (0, i.jsx)(re, {
              type: `submit`,
              loading: a.processing,
              loadingText: he,
              icon: Y,
              children: ge,
          })),
          (t[115] = a.processing),
          (t[116] = he),
          (t[117] = Y),
          (t[118] = ge),
          (t[119] = X))
        : (X = t[119]);
    let Z;
    t[120] !== o || t[121] !== l
        ? ((Z =
              o !== null &&
              (0, i.jsx)(re, {
                  type: `button`,
                  variant: `destructive`,
                  icon: (0, i.jsx)(ne, { className: `h-4 w-4` }),
                  onClick: l,
                  children: `Cancel`,
              })),
          (t[120] = o),
          (t[121] = l),
          (t[122] = Z))
        : (Z = t[122]);
    let Q;
    t[123] !== X || t[124] !== Z
        ? ((Q = (0, i.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [X, Z],
          })),
          (t[123] = X),
          (t[124] = Z),
          (t[125] = Q))
        : (Q = t[125]);
    let $;
    t[126] !== pe ||
    t[127] !== y ||
    t[128] !== x ||
    t[129] !== E ||
    t[130] !== j ||
    t[131] !== I ||
    t[132] !== V ||
    t[133] !== K ||
    t[134] !== q ||
    t[135] !== J ||
    t[136] !== Q
        ? (($ = (0, i.jsx)(ce, {
              children: (0, i.jsxs)(`form`, {
                  onSubmit: pe,
                  className: `space-y-4`,
                  children: [y, x, E, j, I, V, K, q, J, Q],
              }),
          })),
          (t[126] = pe),
          (t[127] = y),
          (t[128] = x),
          (t[129] = E),
          (t[130] = j),
          (t[131] = I),
          (t[132] = V),
          (t[133] = K),
          (t[134] = q),
          (t[135] = J),
          (t[136] = Q),
          (t[137] = $))
        : ($ = t[137]);
    let _e;
    return (
        t[138] !== $ || t[139] !== m
            ? ((_e = (0, i.jsxs)(le, {
                  className: `lg:col-span-5`,
                  children: [m, $],
              })),
              (t[138] = $),
              (t[139] = m),
              (t[140] = _e))
            : (_e = t[140]),
        _e
    );
}
export { a as CouponFormPartial };
