import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { n as i, o as a } from './dist-BbC2gxNI.js';
import {
    $t as o,
    Qt as s,
    d as c,
    rn as l,
    tn as u,
    u as d,
} from './app-vZQhOQgb.js';
import {
    DEFAULT_DOC_TYPE_FORM as f,
    DocumentTypeFormPartial as p,
} from './document-type-form-B53AAEcj.js';
import { DocumentTypeListPartial as m } from './document-type-list-CtCKiEga.js';
var h = t(),
    g = e(n(), 1),
    _ = r();
function v(e) {
    let t = (0, h.c)(31),
        { documentTypes: n } = e,
        [r, s] = (0, g.useState)(null),
        c = a(f),
        l;
    t[0] !== n || t[1] !== r
        ? ((l = r === null ? null : (n.find((e) => e.id === r) ?? null)),
          (t[0] = n),
          (t[1] = r),
          (t[2] = l))
        : (l = t[2]);
    let v = l,
        y;
    t[3] === c
        ? (y = t[4])
        : ((y = function (e) {
              (s(e.id),
                  c.setData({
                      name: e.name,
                      slug: e.slug,
                      description: e.description ?? ``,
                      is_required: e.is_required,
                      requires_expiry: e.requires_expiry,
                  }),
                  c.clearErrors());
          }),
          (t[3] = c),
          (t[4] = y));
    let b = y,
        x;
    t[5] === c
        ? (x = t[6])
        : ((x = function () {
              (s(null), c.setData(f), c.clearErrors());
          }),
          (t[5] = c),
          (t[6] = x));
    let S = x,
        C;
    t[7] !== S || t[8] !== v || t[9] !== c
        ? ((C = function (e) {
              (e.preventDefault(),
                  v
                      ? c.put(u.url(v.id), {
                            preserveScroll: !0,
                            onSuccess: () => S(),
                        })
                      : c.post(o().url, {
                            preserveScroll: !0,
                            onSuccess: () => S(),
                        }));
          }),
          (t[7] = S),
          (t[8] = v),
          (t[9] = c),
          (t[10] = C))
        : (C = t[10]);
    let w = C,
        T;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, _.jsx)(i, { title: `Document Types` })), (t[11] = T))
        : (T = t[11]);
    let E;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, _.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, _.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Worker Document Types`,
                  }),
                  (0, _.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Configure KYC document requirements for worker onboarding and verification.`,
                  }),
              ],
          })),
          (t[12] = E))
        : (E = t[12]);
    let D;
    t[13] === n.length
        ? (D = t[14])
        : ((D = (0, _.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
              children: [
                  E,
                  (0, _.jsxs)(d, {
                      variant: `secondary`,
                      className: `tabular-nums`,
                      children: [n.length, ` types`],
                  }),
              ],
          })),
          (t[13] = n.length),
          (t[14] = D));
    let O;
    t[15] !== S || t[16] !== v || t[17] !== c || t[18] !== w
        ? ((O = (0, _.jsx)(p, {
              form: c,
              editingType: v,
              onSubmit: w,
              onCancelEdit: S,
          })),
          (t[15] = S),
          (t[16] = v),
          (t[17] = c),
          (t[18] = w),
          (t[19] = O))
        : (O = t[19]);
    let k = v?.id ?? null,
        A;
    t[20] !== S || t[21] !== n || t[22] !== b || t[23] !== k
        ? ((A = (0, _.jsx)(m, {
              documentTypes: n,
              editingTypeId: k,
              onEdit: b,
              onCancelEdit: S,
          })),
          (t[20] = S),
          (t[21] = n),
          (t[22] = b),
          (t[23] = k),
          (t[24] = A))
        : (A = t[24]);
    let j;
    t[25] !== A || t[26] !== O
        ? ((j = (0, _.jsxs)(`div`, {
              className: `grid items-start gap-6 lg:grid-cols-12`,
              children: [O, A],
          })),
          (t[25] = A),
          (t[26] = O),
          (t[27] = j))
        : (j = t[27]);
    let M;
    return (
        t[28] !== j || t[29] !== D
            ? ((M = (0, _.jsxs)(_.Fragment, {
                  children: [
                      T,
                      (0, _.jsxs)(`div`, {
                          className: `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [D, j],
                      }),
                  ],
              })),
              (t[28] = j),
              (t[29] = D),
              (t[30] = M))
            : (M = t[30]),
        M
    );
}
v.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: c() },
        { title: `Document Review`, href: l() },
        { title: `Document Types`, href: s() },
    ],
};
export { v as default };
