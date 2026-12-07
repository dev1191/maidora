import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { c as i, n as a, o } from './dist-BbC2gxNI.js';
import { ht as s, mt as c, u as l } from './app-vZQhOQgb.js';
import { CampaignFormPartial as u } from './campaign-form-ClIIz2vt.js';
import { CampaignListPartial as d } from './campaign-list-ZzKWD9__.js';
var f = t(),
    p = e(n(), 1),
    m = r(),
    h = {
        name: ``,
        code: ``,
        description: ``,
        channel: `push`,
        status: `draft`,
        audience_type: `all_customers`,
        coupon_id: ``,
        subject: ``,
        message: ``,
        starts_at: ``,
        ends_at: ``,
        zone_ids: [],
        image: null,
        remove_image: !1,
    };
function g(e) {
    let t = (0, f.c)(45),
        { campaigns: n, coupons: r, zones: g, channels: y, statuses: b } = e,
        { auth: x } = i().props,
        S;
    t[0] === x.permissions
        ? (S = t[1])
        : ((S = x.permissions ?? []), (t[0] = x.permissions), (t[1] = S));
    let C;
    t[2] === S ? (C = t[3]) : ((C = new Set(S)), (t[2] = S), (t[3] = C));
    let w = C,
        T;
    t[4] === x.roles
        ? (T = t[5])
        : ((T = x.roles ?? []), (t[4] = x.roles), (t[5] = T));
    let E;
    t[6] === T
        ? (E = t[7])
        : ((E = T.includes(`super_admin`)), (t[6] = T), (t[7] = E));
    let D = E || w.has(`campaigns.manage`),
        [O, k] = (0, p.useState)(null),
        A = o(h),
        j;
    t[8] !== n || t[9] !== O
        ? ((j = O === null ? null : (n.find((e) => e.id === O) ?? null)),
          (t[8] = n),
          (t[9] = O),
          (t[10] = j))
        : (j = t[10]);
    let M = j,
        N;
    t[11] === A
        ? (N = t[12])
        : ((N = () => {
              (k(null), A.setData(h), A.clearErrors());
          }),
          (t[11] = A),
          (t[12] = N));
    let P = N,
        F;
    t[13] === A
        ? (F = t[14])
        : ((F = (e) => {
              (k(e.id),
                  A.clearErrors(),
                  A.setData({
                      name: e.name,
                      code: e.code,
                      description: e.description ?? ``,
                      channel: e.channel,
                      status: e.status,
                      audience_type: e.audience_type,
                      coupon_id:
                          e.coupon_id === null ? `` : String(e.coupon_id),
                      subject: e.subject ?? ``,
                      message: e.message,
                      starts_at: e.starts_at ?? ``,
                      ends_at: e.ends_at ?? ``,
                      zone_ids: e.zone_ids,
                      image: null,
                      remove_image: !1,
                  }));
          }),
          (t[13] = A),
          (t[14] = F));
    let I = F,
        L;
    t[15] !== O || t[16] !== A || t[17] !== P
        ? ((L = (e) => {
              (e.preventDefault(),
                  O === null
                      ? (A.transform(_),
                        A.post(c().url, {
                            forceFormData: !0,
                            preserveScroll: !0,
                            onSuccess: () => P(),
                        }))
                      : (A.transform(v),
                        A.post(s.url(O), {
                            forceFormData: !0,
                            preserveScroll: !0,
                            onSuccess: () => P(),
                        })));
          }),
          (t[15] = O),
          (t[16] = A),
          (t[17] = P),
          (t[18] = L))
        : (L = t[18]);
    let R = L,
        z;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((z = (0, m.jsx)(a, { title: `Campaigns` })), (t[19] = z))
        : (z = t[19]);
    let B;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, m.jsxs)(`div`, {
              children: [
                  (0, m.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Promotional Campaigns`,
                  }),
                  (0, m.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Manage push, SMS, email, and in-app campaigns linked to coupons and service zones.`,
                  }),
              ],
          })),
          (t[20] = B))
        : (B = t[20]);
    let V;
    t[21] === n.length
        ? (V = t[22])
        : ((V = (0, m.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
              children: [
                  B,
                  (0, m.jsxs)(l, {
                      variant: `secondary`,
                      children: [n.length, ` Campaigns`],
                  }),
              ],
          })),
          (t[21] = n.length),
          (t[22] = V));
    let H = `grid gap-6 ${D ? `lg:grid-cols-12` : ``}`,
        U;
    t[23] !== D ||
    t[24] !== y ||
    t[25] !== r ||
    t[26] !== M?.image_url ||
    t[27] !== O ||
    t[28] !== A ||
    t[29] !== R ||
    t[30] !== P ||
    t[31] !== b ||
    t[32] !== g
        ? ((U =
              D &&
              (0, m.jsx)(u, {
                  form: A,
                  editingId: O,
                  existingImageUrl: M?.image_url ?? null,
                  coupons: r,
                  zones: g,
                  channels: y,
                  statuses: b,
                  onSubmit: R,
                  onReset: P,
              })),
          (t[23] = D),
          (t[24] = y),
          (t[25] = r),
          (t[26] = M?.image_url),
          (t[27] = O),
          (t[28] = A),
          (t[29] = R),
          (t[30] = P),
          (t[31] = b),
          (t[32] = g),
          (t[33] = U))
        : (U = t[33]);
    let W;
    t[34] !== n || t[35] !== D || t[36] !== I
        ? ((W = (0, m.jsx)(d, { campaigns: n, canManage: D, onEdit: I })),
          (t[34] = n),
          (t[35] = D),
          (t[36] = I),
          (t[37] = W))
        : (W = t[37]);
    let G;
    t[38] !== H || t[39] !== U || t[40] !== W
        ? ((G = (0, m.jsxs)(`div`, { className: H, children: [U, W] })),
          (t[38] = H),
          (t[39] = U),
          (t[40] = W),
          (t[41] = G))
        : (G = t[41]);
    let K;
    return (
        t[42] !== V || t[43] !== G
            ? ((K = (0, m.jsxs)(m.Fragment, {
                  children: [
                      z,
                      (0, m.jsxs)(`div`, {
                          className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [V, G],
                      }),
                  ],
              })),
              (t[42] = V),
              (t[43] = G),
              (t[44] = K))
            : (K = t[44]),
        K
    );
}
function _(e) {
    return { ...e, ...(e.image instanceof File ? { image: e.image } : {}) };
}
function v(e) {
    return {
        ...e,
        ...(e.image instanceof File ? { image: e.image } : {}),
        _method: `put`,
    };
}
export { g as default };
