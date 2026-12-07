import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { c as i, n as a, o } from './dist-BbC2gxNI.js';
import { _t as s, u as c, yt as l } from './app-vZQhOQgb.js';
import { CouponFormPartial as u } from './coupon-form-D6tQkgf8.js';
import { CouponListPartial as d } from './coupon-list-Buedt8Gz.js';
var f = t(),
    p = e(n(), 1),
    m = r(),
    h = {
        code: ``,
        name: ``,
        description: ``,
        discount_type: `percentage`,
        discount_value: `10`,
        max_discount_amount: ``,
        min_booking_amount: ``,
        usage_limit_total: ``,
        usage_limit_per_user: ``,
        first_booking_only: !1,
        starts_at: ``,
        expires_at: ``,
        is_active: !0,
        category_ids: [],
        service_ids: [],
    };
function g(e) {
    let t = (0, f.c)(40),
        { coupons: n, categories: r, services: g, discountTypes: _ } = e,
        { auth: v } = i().props,
        y;
    t[0] === v.permissions
        ? (y = t[1])
        : ((y = v.permissions ?? []), (t[0] = v.permissions), (t[1] = y));
    let b;
    t[2] === y ? (b = t[3]) : ((b = new Set(y)), (t[2] = y), (t[3] = b));
    let x = b,
        S;
    t[4] === v.roles
        ? (S = t[5])
        : ((S = v.roles ?? []), (t[4] = v.roles), (t[5] = S));
    let C;
    t[6] === S
        ? (C = t[7])
        : ((C = S.includes(`super_admin`)), (t[6] = S), (t[7] = C));
    let w = C || x.has(`coupons.manage`),
        [T, E] = (0, p.useState)(null),
        D = o(h),
        O;
    t[8] === D
        ? (O = t[9])
        : ((O = () => {
              (E(null), D.setData(h), D.clearErrors());
          }),
          (t[8] = D),
          (t[9] = O));
    let k = O,
        A;
    t[10] === D
        ? (A = t[11])
        : ((A = (e) => {
              (E(e.id),
                  D.clearErrors(),
                  D.setData({
                      code: e.code,
                      name: e.name,
                      description: e.description ?? ``,
                      discount_type: e.discount_type,
                      discount_value: String(e.discount_value),
                      max_discount_amount:
                          e.max_discount_amount === null
                              ? ``
                              : String(e.max_discount_amount),
                      min_booking_amount:
                          e.min_booking_amount === null
                              ? ``
                              : String(e.min_booking_amount),
                      usage_limit_total:
                          e.usage_limit_total === null
                              ? ``
                              : String(e.usage_limit_total),
                      usage_limit_per_user:
                          e.usage_limit_per_user === null
                              ? ``
                              : String(e.usage_limit_per_user),
                      first_booking_only: e.first_booking_only,
                      starts_at: e.starts_at ?? ``,
                      expires_at: e.expires_at ?? ``,
                      is_active: e.is_active,
                      category_ids: e.category_ids,
                      service_ids: e.service_ids,
                  }));
          }),
          (t[10] = D),
          (t[11] = A));
    let j = A,
        M;
    t[12] !== T || t[13] !== D || t[14] !== k
        ? ((M = (e) => {
              (e.preventDefault(),
                  T === null
                      ? D.post(s().url, {
                            preserveScroll: !0,
                            onSuccess: () => k(),
                        })
                      : D.put(l(T).url, {
                            preserveScroll: !0,
                            onSuccess: () => k(),
                        }));
          }),
          (t[12] = T),
          (t[13] = D),
          (t[14] = k),
          (t[15] = M))
        : (M = t[15]);
    let N = M,
        P;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((P = (0, m.jsx)(a, { title: `Coupons` })), (t[16] = P))
        : (P = t[16]);
    let F;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = (0, m.jsxs)(`div`, {
              children: [
                  (0, m.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Coupons & Promo Codes`,
                  }),
                  (0, m.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Create discount codes, usage limits, and category or service restrictions.`,
                  }),
              ],
          })),
          (t[17] = F))
        : (F = t[17]);
    let I;
    t[18] === n.length
        ? (I = t[19])
        : ((I = (0, m.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
              children: [
                  F,
                  (0, m.jsxs)(c, {
                      variant: `secondary`,
                      children: [n.length, ` Coupons`],
                  }),
              ],
          })),
          (t[18] = n.length),
          (t[19] = I));
    let L = `grid gap-6 ${w ? `lg:grid-cols-12` : ``}`,
        R;
    t[20] !== w ||
    t[21] !== r ||
    t[22] !== _ ||
    t[23] !== T ||
    t[24] !== D ||
    t[25] !== N ||
    t[26] !== k ||
    t[27] !== g
        ? ((R =
              w &&
              (0, m.jsx)(u, {
                  form: D,
                  editingId: T,
                  categories: r,
                  services: g,
                  discountTypes: _,
                  onSubmit: N,
                  onReset: k,
              })),
          (t[20] = w),
          (t[21] = r),
          (t[22] = _),
          (t[23] = T),
          (t[24] = D),
          (t[25] = N),
          (t[26] = k),
          (t[27] = g),
          (t[28] = R))
        : (R = t[28]);
    let z;
    t[29] !== w || t[30] !== n || t[31] !== j
        ? ((z = (0, m.jsx)(d, { coupons: n, canManage: w, onEdit: j })),
          (t[29] = w),
          (t[30] = n),
          (t[31] = j),
          (t[32] = z))
        : (z = t[32]);
    let B;
    t[33] !== L || t[34] !== R || t[35] !== z
        ? ((B = (0, m.jsxs)(`div`, { className: L, children: [R, z] })),
          (t[33] = L),
          (t[34] = R),
          (t[35] = z),
          (t[36] = B))
        : (B = t[36]);
    let V;
    return (
        t[37] !== I || t[38] !== B
            ? ((V = (0, m.jsxs)(m.Fragment, {
                  children: [
                      P,
                      (0, m.jsxs)(`div`, {
                          className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [I, B],
                      }),
                  ],
              })),
              (t[37] = I),
              (t[38] = B),
              (t[39] = V))
            : (V = t[39]),
        V
    );
}
export { g as default };
