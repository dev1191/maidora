import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i, n as a, o, r as s } from './dist-BbC2gxNI.js';
import { t as c } from './status-badge-Cl7L3ahM.js';
import { t as l } from './data-table-pagination-Bin332nW.js';
import { t as u } from './button-CA1PmE-k.js';
import { a as d, i as f, n as ee, t as te } from './card-yu7HIpAT.js';
import { Tn as ne, d as p, on as m, sn as h } from './app-vZQhOQgb.js';
var g = t(),
    _ = e(n(), 1),
    v = r();
function y(e) {
    let t = (0, g.c)(46),
        { workers: n, zones: r, compensationPlans: c, filters: p } = e,
        [h, y] = (0, _.useState)(p.search),
        [S, C] = (0, _.useState)(p.status),
        [w, re] = (0, _.useState)(p.zone_id);
    (0, _.useState)(!1);
    let T = c[0]?.id ? String(c[0].id) : ``,
        E;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = []), (t[0] = E))
        : (E = t[0]);
    let D;
    (t[1] === T
        ? (D = t[2])
        : ((D = {
              display_name: ``,
              phone: ``,
              email: ``,
              password: ``,
              home_zone_id: ``,
              approval_status: `approved`,
              availability_status: `offline`,
              compensation_plan_id: T,
              service_ids: E,
              document_type_id: ``,
              document_file: null,
          }),
          (t[1] = T),
          (t[2] = D)),
        o(D));
    let O;
    t[3] !== h || t[4] !== S || t[5] !== w
        ? ((O = function (e) {
              (e.preventDefault(),
                  i.get(
                      m().url,
                      { search: h, status: S, zone_id: w },
                      { preserveState: !0, replace: !0 },
                  ));
          }),
          (t[3] = h),
          (t[4] = S),
          (t[5] = w),
          (t[6] = O))
        : (O = t[6]);
    let k = O,
        A;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, v.jsx)(a, { title: `Workers` })), (t[7] = A))
        : (A = t[7]);
    let j;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = (0, v.jsxs)(`div`, {
              children: [
                  (0, v.jsx)(`h1`, {
                      className: `text-2xl font-bold tracking-tight`,
                      children: `Workers`,
                  }),
                  (0, v.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Review worker onboarding, verification status, and assigned home zones.`,
                  }),
              ],
          })),
          (t[8] = j))
        : (j = t[8]);
    let M;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, v.jsx)(u, {
              variant: `outline`,
              asChild: !0,
              children: (0, v.jsx)(`a`, {
                  href: `/admin/workers/export`,
                  children: `Export Excel`,
              }),
          })),
          (t[9] = M))
        : (M = t[9]);
    let N;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = (0, v.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-4`,
              children: [
                  j,
                  (0, v.jsxs)(`div`, {
                      className: `flex items-center gap-2`,
                      children: [
                          M,
                          (0, v.jsx)(u, {
                              asChild: !0,
                              children: (0, v.jsx)(s, {
                                  href: `/admin/workers/create`,
                                  children: `Add Worker`,
                              }),
                          }),
                      ],
                  }),
              ],
          })),
          (t[10] = N))
        : (N = t[10]);
    let P;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((P = (0, v.jsx)(d, { children: `Worker Directory` })), (t[11] = P))
        : (P = t[11]);
    let F;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = (e) => y(e.target.value)), (t[12] = F))
        : (F = t[12]);
    let I;
    t[13] === h
        ? (I = t[14])
        : ((I = (0, v.jsx)(ne, {
              placeholder: `Search code, name, or phone...`,
              value: h,
              onChange: F,
              className: `max-w-xs`,
          })),
          (t[13] = h),
          (t[14] = I));
    let L;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (e) => C(e.target.value)), (t[15] = L))
        : (L = t[15]);
    let R, z, B, V, H;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (0, v.jsx)(`option`, {
              value: ``,
              children: `All approval statuses`,
          })),
          (z = (0, v.jsx)(`option`, { value: `pending`, children: `pending` })),
          (B = (0, v.jsx)(`option`, {
              value: `approved`,
              children: `approved`,
          })),
          (V = (0, v.jsx)(`option`, {
              value: `rejected`,
              children: `rejected`,
          })),
          (H = (0, v.jsx)(`option`, {
              value: `suspended`,
              children: `suspended`,
          })),
          (t[16] = R),
          (t[17] = z),
          (t[18] = B),
          (t[19] = V),
          (t[20] = H))
        : ((R = t[16]), (z = t[17]), (B = t[18]), (V = t[19]), (H = t[20]));
    let U;
    t[21] === S
        ? (U = t[22])
        : ((U = (0, v.jsxs)(`select`, {
              value: S,
              onChange: L,
              className: `h-9 rounded-md border border-input bg-transparent px-3 text-sm`,
              children: [R, z, B, V, H],
          })),
          (t[21] = S),
          (t[22] = U));
    let W;
    t[23] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((W = (e) => re(e.target.value)), (t[23] = W))
        : (W = t[23]);
    let G;
    t[24] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((G = (0, v.jsx)(`option`, { value: ``, children: `All zones` })),
          (t[24] = G))
        : (G = t[24]);
    let K;
    t[25] === r ? (K = t[26]) : ((K = r.map(x)), (t[25] = r), (t[26] = K));
    let q;
    t[27] !== K || t[28] !== w
        ? ((q = (0, v.jsxs)(`select`, {
              value: w,
              onChange: W,
              className: `h-9 rounded-md border border-input bg-transparent px-3 text-sm`,
              children: [G, K],
          })),
          (t[27] = K),
          (t[28] = w),
          (t[29] = q))
        : (q = t[29]);
    let J;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((J = (0, v.jsx)(u, {
              type: `submit`,
              size: `sm`,
              variant: `secondary`,
              children: `Filter`,
          })),
          (t[30] = J))
        : (J = t[30]);
    let Y;
    t[31] !== k || t[32] !== I || t[33] !== U || t[34] !== q
        ? ((Y = (0, v.jsxs)(f, {
              children: [
                  P,
                  (0, v.jsxs)(`form`, {
                      onSubmit: k,
                      className: `mt-2 flex flex-wrap gap-2`,
                      children: [I, U, q, J],
                  }),
              ],
          })),
          (t[31] = k),
          (t[32] = I),
          (t[33] = U),
          (t[34] = q),
          (t[35] = Y))
        : (Y = t[35]);
    let X;
    t[36] === n.data
        ? (X = t[37])
        : ((X =
              n.data.length === 0
                  ? (0, v.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: `No workers found.`,
                    })
                  : n.data.map(b)),
          (t[36] = n.data),
          (t[37] = X));
    let Z;
    t[38] === n
        ? (Z = t[39])
        : ((Z = (0, v.jsx)(l, { paginated: n })), (t[38] = n), (t[39] = Z));
    let Q;
    t[40] !== X || t[41] !== Z
        ? ((Q = (0, v.jsxs)(ee, { className: `divide-y`, children: [X, Z] })),
          (t[40] = X),
          (t[41] = Z),
          (t[42] = Q))
        : (Q = t[42]);
    let $;
    return (
        t[43] !== Y || t[44] !== Q
            ? (($ = (0, v.jsxs)(v.Fragment, {
                  children: [
                      A,
                      (0, v.jsxs)(`div`, {
                          className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [N, (0, v.jsxs)(te, { children: [Y, Q] })],
                      }),
                  ],
              })),
              (t[43] = Y),
              (t[44] = Q),
              (t[45] = $))
            : ($ = t[45]),
        $
    );
}
function b(e) {
    return (0, v.jsxs)(
        `div`,
        {
            className: `flex flex-wrap items-center justify-between gap-3 py-3 text-sm`,
            children: [
                (0, v.jsxs)(`div`, {
                    children: [
                        (0, v.jsxs)(`p`, {
                            className: `font-medium`,
                            children: [
                                e.display_name,
                                ` `,
                                (0, v.jsxs)(`span`, {
                                    className: `text-xs text-muted-foreground`,
                                    children: [`(`, e.worker_code, `)`],
                                }),
                            ],
                        }),
                        (0, v.jsxs)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: [
                                e.phone ?? `No phone`,
                                ` ·`,
                                ` `,
                                e.home_zone ?? `Unassigned`,
                                ` ·`,
                                ` `,
                                e.documents_count,
                                ` docs`,
                            ],
                        }),
                    ],
                }),
                (0, v.jsxs)(`div`, {
                    className: `flex items-center gap-2`,
                    children: [
                        (0, v.jsx)(c, { status: e.approval_status }),
                        (0, v.jsx)(c, { status: e.availability_status }),
                        (0, v.jsx)(u, {
                            asChild: !0,
                            size: `sm`,
                            variant: `outline`,
                            children: (0, v.jsx)(s, {
                                href: h(e.id),
                                children: `View`,
                            }),
                        }),
                    ],
                }),
            ],
        },
        e.id,
    );
}
function x(e) {
    return (0, v.jsx)(
        `option`,
        { value: String(e.id), children: e.name },
        e.id,
    );
}
y.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: p() },
        { title: `Workers`, href: m() },
    ],
};
export { y as default };
