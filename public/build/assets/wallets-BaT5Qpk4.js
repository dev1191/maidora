import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i, n as a } from './dist-BbC2gxNI.js';
import { t as o } from './app-button-DAWzg1RC.js';
import { t as s } from './app-input-ZmafDdP4.js';
import { t as c } from './app-select-DOtIdnTK.js';
import { t as l } from './data-table-pagination-Bin332nW.js';
import { d as u, et as d, nt as f, tt as p, u as m } from './app-vZQhOQgb.js';
import { a as h, i as g, n as _, r as v, t as y } from './card-yu7HIpAT.js';
var b = t(),
    x = e(n(), 1),
    S = r();
function C(e) {
    let t = (0, b.c)(30),
        { wallets: n, recentTransactions: r } = e,
        u;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = {}), (t[0] = u))
        : (u = t[0]);
    let [f, C] = (0, x.useState)(u),
        T;
    t[1] === f
        ? (T = t[2])
        : ((T = function (e) {
              return f[e] ?? { direction: `credit`, amount: ``, reason: `` };
          }),
          (t[1] = f),
          (t[2] = T));
    let E = T,
        D;
    t[3] === E
        ? (D = t[4])
        : ((D = function (e, t) {
              C((n) => ({ ...n, [e]: { ...E(e), ...t } }));
          }),
          (t[3] = E),
          (t[4] = D));
    let O = D,
        k;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, S.jsx)(a, { title: `Customer Wallets` })), (t[5] = k))
        : (k = t[5]);
    let A;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, S.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, S.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Customer Wallets`,
                  }),
                  (0, S.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Freeze/unfreeze customer wallets and apply audited manual balance adjustments.`,
                  }),
              ],
          })),
          (t[6] = A))
        : (A = t[6]);
    let j;
    t[7] === n.total
        ? (j = t[8])
        : ((j = (0, S.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
              children: [
                  A,
                  (0, S.jsxs)(m, {
                      variant: `secondary`,
                      className: `tabular-nums`,
                      children: [n.total, ` wallets`],
                  }),
              ],
          })),
          (t[7] = n.total),
          (t[8] = j));
    let M;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, S.jsxs)(g, {
              className: `border-b border-border pb-4`,
              children: [
                  (0, S.jsx)(h, { children: `Wallets` }),
                  (0, S.jsx)(v, {
                      children: `Balances are locked transactionally on every credit or debit.`,
                  }),
              ],
          })),
          (t[9] = M))
        : (M = t[9]);
    let N;
    t[10] !== E || t[11] !== O || t[12] !== n.data
        ? ((N =
              n.data.length === 0
                  ? (0, S.jsx)(`div`, {
                        className: `py-10 text-center text-sm text-muted-foreground`,
                        children: `No customer wallets created yet.`,
                    })
                  : n.data.map((e) => {
                        let t = E(e.id);
                        return (0, S.jsxs)(
                            `div`,
                            {
                                className: `space-y-3 py-4 text-sm first:pt-2 last:pb-0`,
                                children: [
                                    (0, S.jsxs)(`div`, {
                                        className: `flex flex-wrap items-center justify-between gap-2`,
                                        children: [
                                            (0, S.jsxs)(`div`, {
                                                className: `space-y-0.5`,
                                                children: [
                                                    (0, S.jsxs)(`div`, {
                                                        className: `flex items-center gap-2`,
                                                        children: [
                                                            (0, S.jsx)(`span`, {
                                                                className: `font-medium`,
                                                                children:
                                                                    e.customer_name,
                                                            }),
                                                            (0, S.jsx)(m, {
                                                                variant:
                                                                    e.is_frozen
                                                                        ? `destructive`
                                                                        : `secondary`,
                                                                children:
                                                                    e.is_frozen
                                                                        ? `Frozen`
                                                                        : `Active`,
                                                            }),
                                                        ],
                                                    }),
                                                    (0, S.jsxs)(`p`, {
                                                        className: `text-xs text-muted-foreground tabular-nums`,
                                                        children: [
                                                            `Balance:`,
                                                            ` `,
                                                            e.currency,
                                                            ` `,
                                                            e.balance.toFixed(
                                                                2,
                                                            ),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            (0, S.jsx)(o, {
                                                type: `button`,
                                                size: `sm`,
                                                variant: e.is_frozen
                                                    ? `outline`
                                                    : `destructive`,
                                                onClick: () =>
                                                    i.patch(
                                                        p.url(e.id),
                                                        {},
                                                        { preserveScroll: !0 },
                                                    ),
                                                className: `h-8`,
                                                children: e.is_frozen
                                                    ? `Unfreeze`
                                                    : `Freeze`,
                                            }),
                                        ],
                                    }),
                                    (0, S.jsxs)(`div`, {
                                        className: `flex flex-wrap items-center gap-2`,
                                        children: [
                                            (0, S.jsx)(c, {
                                                value: t.direction,
                                                onValueChange: (t) =>
                                                    O(e.id, { direction: t }),
                                                options: [
                                                    {
                                                        label: `Credit`,
                                                        value: `credit`,
                                                    },
                                                    {
                                                        label: `Debit`,
                                                        value: `debit`,
                                                    },
                                                ],
                                                containerClassName: `w-28`,
                                            }),
                                            (0, S.jsx)(s, {
                                                type: `number`,
                                                step: `0.01`,
                                                min: `0.01`,
                                                placeholder: `Amount`,
                                                value: t.amount,
                                                onChange: (t) =>
                                                    O(e.id, {
                                                        amount: t.target.value,
                                                    }),
                                                containerClassName: `w-32`,
                                            }),
                                            (0, S.jsx)(s, {
                                                placeholder: `Audit reason...`,
                                                value: t.reason,
                                                onChange: (t) =>
                                                    O(e.id, {
                                                        reason: t.target.value,
                                                    }),
                                                containerClassName: `min-w-44 flex-1`,
                                            }),
                                            (0, S.jsx)(o, {
                                                type: `button`,
                                                size: `sm`,
                                                onClick: () =>
                                                    i.post(d.url(e.id), t, {
                                                        preserveScroll: !0,
                                                        onSuccess: () =>
                                                            O(e.id, {
                                                                amount: ``,
                                                                reason: ``,
                                                            }),
                                                    }),
                                                children: `Apply`,
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            e.id,
                        );
                    })),
          (t[10] = E),
          (t[11] = O),
          (t[12] = n.data),
          (t[13] = N))
        : (N = t[13]);
    let P;
    t[14] === n
        ? (P = t[15])
        : ((P = (0, S.jsx)(l, { paginated: n })), (t[14] = n), (t[15] = P));
    let F;
    t[16] !== N || t[17] !== P
        ? ((F = (0, S.jsxs)(y, {
              className: `lg:col-span-8`,
              children: [
                  M,
                  (0, S.jsxs)(_, {
                      className: `divide-y divide-border`,
                      children: [N, P],
                  }),
              ],
          })),
          (t[16] = N),
          (t[17] = P),
          (t[18] = F))
        : (F = t[18]);
    let I;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = (0, S.jsxs)(g, {
              className: `border-b border-border pb-4`,
              children: [
                  (0, S.jsx)(h, { children: `Recent Wallet Ledger` }),
                  (0, S.jsx)(v, {
                      children: `Latest credits and debits across customer wallets.`,
                  }),
              ],
          })),
          (t[19] = I))
        : (I = t[19]);
    let L;
    t[20] === r
        ? (L = t[21])
        : ((L =
              r.length === 0
                  ? (0, S.jsx)(`div`, {
                        className: `py-10 text-center text-sm text-muted-foreground`,
                        children: `No wallet transactions yet.`,
                    })
                  : r.map(w)),
          (t[20] = r),
          (t[21] = L));
    let R;
    t[22] === L
        ? (R = t[23])
        : ((R = (0, S.jsxs)(y, {
              className: `lg:col-span-4`,
              children: [
                  I,
                  (0, S.jsx)(_, {
                      className: `divide-y divide-border`,
                      children: L,
                  }),
              ],
          })),
          (t[22] = L),
          (t[23] = R));
    let z;
    t[24] !== F || t[25] !== R
        ? ((z = (0, S.jsxs)(`div`, {
              className: `grid items-start gap-6 lg:grid-cols-12`,
              children: [F, R],
          })),
          (t[24] = F),
          (t[25] = R),
          (t[26] = z))
        : (z = t[26]);
    let B;
    return (
        t[27] !== z || t[28] !== j
            ? ((B = (0, S.jsxs)(S.Fragment, {
                  children: [
                      k,
                      (0, S.jsxs)(`div`, {
                          className: `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [j, z],
                      }),
                  ],
              })),
              (t[27] = z),
              (t[28] = j),
              (t[29] = B))
            : (B = t[29]),
        B
    );
}
function w(e) {
    return (0, S.jsxs)(
        `div`,
        {
            className: `space-y-1 py-3 text-xs`,
            children: [
                (0, S.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-2`,
                    children: [
                        (0, S.jsx)(`span`, {
                            className: `font-medium text-foreground`,
                            children: e.customer_name,
                        }),
                        (0, S.jsxs)(m, {
                            variant:
                                e.direction === `credit`
                                    ? `secondary`
                                    : `outline`,
                            children: [e.direction, ` `, e.amount.toFixed(2)],
                        }),
                    ],
                }),
                (0, S.jsx)(`p`, {
                    className: `text-muted-foreground`,
                    children: e.description,
                }),
            ],
        },
        e.id,
    );
}
C.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: u() },
        { title: `Customer Wallets`, href: f() },
    ],
};
export { C as default };
