import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i, n as a, r as o } from './dist-BbC2gxNI.js';
import { t as s } from './status-badge-Cl7L3ahM.js';
import { t as c } from './data-table-pagination-Bin332nW.js';
import { t as l } from './button-CA1PmE-k.js';
import { a as u, i as d, n as f, t as p } from './card-yu7HIpAT.js';
import {
    Tn as m,
    d as h,
    in as g,
    nn as _,
    rn as v,
    sn as y,
} from './app-vZQhOQgb.js';
var b = t(),
    x = e(n(), 1),
    S = r();
function C(e) {
    let t = (0, b.c)(18),
        { documents: n, filters: r } = e,
        h;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = {}), (t[0] = h))
        : (h = t[0]);
    let [C, w] = (0, x.useState)(h),
        T;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, S.jsx)(a, { title: `Document Review` })), (t[1] = T))
        : (T = t[1]);
    let E;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, S.jsxs)(`div`, {
              children: [
                  (0, S.jsx)(`h1`, {
                      className: `text-2xl font-bold tracking-tight`,
                      children: `Worker Document Verification`,
                  }),
                  (0, S.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Review private KYC submissions and approve or reject worker verification files.`,
                  }),
              ],
          })),
          (t[2] = E))
        : (E = t[2]);
    let D;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = [`pending`, `approved`, `rejected`, `all`]), (t[3] = D))
        : (D = t[3]);
    let O;
    t[4] === r
        ? (O = t[5])
        : ((O = (0, S.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-4`,
              children: [
                  E,
                  (0, S.jsx)(`div`, {
                      className: `flex gap-2`,
                      children: D.map((e) =>
                          (0, S.jsx)(
                              l,
                              {
                                  type: `button`,
                                  size: `sm`,
                                  variant:
                                      r.status === e ? `default` : `outline`,
                                  onClick: () =>
                                      i.get(
                                          v().url,
                                          { status: e },
                                          { preserveState: !0 },
                                      ),
                                  children: e,
                              },
                              e,
                          ),
                      ),
                  }),
              ],
          })),
          (t[4] = r),
          (t[5] = O));
    let k;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, S.jsx)(d, {
              children: (0, S.jsx)(u, { children: `Document Submissions` }),
          })),
          (t[6] = k))
        : (k = t[6]);
    let A;
    t[7] !== n.data || t[8] !== C
        ? ((A =
              n.data.length === 0
                  ? (0, S.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: `No document submissions in this queue.`,
                    })
                  : n.data.map((e) =>
                        (0, S.jsxs)(
                            `div`,
                            {
                                className: `space-y-3 py-4 text-sm first:pt-0 last:pb-0`,
                                children: [
                                    (0, S.jsxs)(`div`, {
                                        className: `flex flex-wrap items-center justify-between gap-2`,
                                        children: [
                                            (0, S.jsxs)(`div`, {
                                                children: [
                                                    (0, S.jsxs)(o, {
                                                        href: y(e.worker_id),
                                                        className: `font-semibold hover:underline`,
                                                        children: [
                                                            e.worker_name,
                                                            ` (`,
                                                            e.worker_code,
                                                            `)`,
                                                        ],
                                                    }),
                                                    (0, S.jsxs)(`p`, {
                                                        className: `text-xs text-muted-foreground`,
                                                        children: [
                                                            e.document_type_name,
                                                            ` ·`,
                                                            ` `,
                                                            e.original_filename,
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            (0, S.jsx)(s, { status: e.status }),
                                        ],
                                    }),
                                    (0, S.jsxs)(`div`, {
                                        className: `flex flex-wrap items-center gap-2`,
                                        children: [
                                            (0, S.jsx)(l, {
                                                asChild: !0,
                                                size: `sm`,
                                                variant: `outline`,
                                                children: (0, S.jsx)(`a`, {
                                                    href: _.url(e.id),
                                                    target: `_blank`,
                                                    rel: `noreferrer`,
                                                    children: `Open File`,
                                                }),
                                            }),
                                            (0, S.jsx)(l, {
                                                type: `button`,
                                                size: `sm`,
                                                onClick: () =>
                                                    i.patch(
                                                        g.url(e.id),
                                                        { status: `approved` },
                                                        { preserveScroll: !0 },
                                                    ),
                                                children: `Approve`,
                                            }),
                                            (0, S.jsx)(m, {
                                                placeholder: `Rejection reason...`,
                                                value: C[e.id] ?? ``,
                                                onChange: (t) =>
                                                    w({
                                                        ...C,
                                                        [e.id]: t.target.value,
                                                    }),
                                                className: `h-8 max-w-xs`,
                                            }),
                                            (0, S.jsx)(l, {
                                                type: `button`,
                                                size: `sm`,
                                                variant: `destructive`,
                                                onClick: () =>
                                                    i.patch(
                                                        g.url(e.id),
                                                        {
                                                            status: `rejected`,
                                                            rejection_reason:
                                                                C[e.id] ?? ``,
                                                        },
                                                        { preserveScroll: !0 },
                                                    ),
                                                children: `Reject`,
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            e.id,
                        ),
                    )),
          (t[7] = n.data),
          (t[8] = C),
          (t[9] = A))
        : (A = t[9]);
    let j;
    t[10] === n
        ? (j = t[11])
        : ((j = (0, S.jsx)(c, { paginated: n })), (t[10] = n), (t[11] = j));
    let M;
    t[12] !== A || t[13] !== j
        ? ((M = (0, S.jsxs)(p, {
              children: [
                  k,
                  (0, S.jsxs)(f, { className: `divide-y`, children: [A, j] }),
              ],
          })),
          (t[12] = A),
          (t[13] = j),
          (t[14] = M))
        : (M = t[14]);
    let N;
    return (
        t[15] !== O || t[16] !== M
            ? ((N = (0, S.jsxs)(S.Fragment, {
                  children: [
                      T,
                      (0, S.jsxs)(`div`, {
                          className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [O, M],
                      }),
                  ],
              })),
              (t[15] = O),
              (t[16] = M),
              (t[17] = N))
            : (N = t[17]),
        N
    );
}
C.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: h() },
        { title: `Document Review`, href: v() },
    ],
};
export { C as default };
