import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { l as n, n as r } from './dist-BbC2gxNI.js';
import { t as i } from './status-badge-Cl7L3ahM.js';
import { t as a } from './app-button-DAWzg1RC.js';
import { t as o } from './app-datatable-CymFPG7E.js';
import { ct as s, st as c, u as l } from './app-vZQhOQgb.js';
import { a as u, i as d, n as f, r as p, t as m } from './card-yu7HIpAT.js';
var h = e(),
    g = t();
function _(e) {
    let t = (0, h.c)(23),
        { payments: i, filters: c, stats: _ } = e,
        T;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = [
              {
                  accessorKey: `payment_reference`,
                  header: `Reference`,
                  cell: w,
              },
              { accessorKey: `booking_number`, header: `Booking`, cell: C },
              { accessorKey: `customer_name`, header: `Customer` },
              { accessorKey: `provider`, header: `Gateway`, cell: S },
              { accessorKey: `amount`, header: `Amount`, cell: x },
              { accessorKey: `status`, header: `Status`, cell: b },
              { accessorKey: `created_at`, header: `Created`, cell: y },
              { id: `actions`, header: ``, cell: v },
          ]),
          (t[0] = T))
        : (T = t[0]);
    let E = T,
        D;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, g.jsx)(r, { title: `Payments` })), (t[1] = D))
        : (D = t[1]);
    let O;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = (0, g.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, g.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Payments`,
                  }),
                  (0, g.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Track gateway, wallet, and cash payment records decoupled from booking status.`,
                  }),
              ],
          })),
          (t[2] = O))
        : (O = t[2]);
    let k;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, g.jsx)(a, {
              variant: `outline`,
              size: `sm`,
              asChild: !0,
              children: (0, g.jsx)(`a`, {
                  href: `/admin/payments/export`,
                  children: `Export Excel`,
              }),
          })),
          (t[3] = k))
        : (k = t[3]);
    let A;
    t[4] === _.paid_count
        ? (A = t[5])
        : ((A = (0, g.jsxs)(l, {
              variant: `secondary`,
              children: [_.paid_count, ` paid`],
          })),
          (t[4] = _.paid_count),
          (t[5] = A));
    let j;
    t[6] === _.pending_count
        ? (j = t[7])
        : ((j = (0, g.jsxs)(l, {
              variant: `outline`,
              children: [_.pending_count, ` pending`],
          })),
          (t[6] = _.pending_count),
          (t[7] = j));
    let M;
    t[8] === _.refunded_count
        ? (M = t[9])
        : ((M = (0, g.jsxs)(l, {
              variant: `outline`,
              children: [_.refunded_count, ` refunded`],
          })),
          (t[8] = _.refunded_count),
          (t[9] = M));
    let N;
    t[10] !== A || t[11] !== j || t[12] !== M
        ? ((N = (0, g.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
              children: [
                  O,
                  (0, g.jsxs)(`div`, {
                      className: `flex flex-wrap items-center gap-2 tabular-nums`,
                      children: [k, A, j, M],
                  }),
              ],
          })),
          (t[10] = A),
          (t[11] = j),
          (t[12] = M),
          (t[13] = N))
        : (N = t[13]);
    let P;
    t[14] === c
        ? (P = t[15])
        : ((P = (0, g.jsx)(`div`, {
              className: `flex flex-wrap gap-2`,
              children: [
                  `all`,
                  `pending`,
                  `paid`,
                  `partially_refunded`,
                  `refunded`,
                  `failed`,
              ].map((e) =>
                  (0, g.jsx)(
                      a,
                      {
                          type: `button`,
                          size: `sm`,
                          variant:
                              (c.status || `all`) === e ? `default` : `outline`,
                          onClick: () =>
                              n.get(s().url, e === `all` ? {} : { status: e }, {
                                  preserveState: !0,
                                  replace: !0,
                              }),
                          className: `capitalize`,
                          children: e.replace(`_`, ` `),
                      },
                      e,
                  ),
              ),
          })),
          (t[14] = c),
          (t[15] = P));
    let F;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = (0, g.jsxs)(d, {
              children: [
                  (0, g.jsx)(u, { children: `Payment Records` }),
                  (0, g.jsx)(p, {
                      children: `All payment attempts and settlements across gateways.`,
                  }),
              ],
          })),
          (t[16] = F))
        : (F = t[16]);
    let I;
    t[17] === i
        ? (I = t[18])
        : ((I = (0, g.jsxs)(m, {
              children: [
                  F,
                  (0, g.jsx)(f, {
                      children: (0, g.jsx)(o, {
                          columns: E,
                          data: i.data,
                          paginated: i,
                      }),
                  }),
              ],
          })),
          (t[17] = i),
          (t[18] = I));
    let L;
    return (
        t[19] !== I || t[20] !== N || t[21] !== P
            ? ((L = (0, g.jsxs)(g.Fragment, {
                  children: [
                      D,
                      (0, g.jsxs)(`div`, {
                          className: `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [N, P, I],
                      }),
                  ],
              })),
              (t[19] = I),
              (t[20] = N),
              (t[21] = P),
              (t[22] = L))
            : (L = t[22]),
        L
    );
}
function v(e) {
    let { row: t } = e;
    return t.original.status === `pending`
        ? (0, g.jsx)(`div`, {
              className: `text-right`,
              children: (0, g.jsx)(a, {
                  type: `button`,
                  size: `sm`,
                  variant: `outline`,
                  onClick: () =>
                      n.post(c.url(t.original.id), {}, { preserveScroll: !0 }),
                  children: `Capture`,
              }),
          })
        : null;
}
function y(e) {
    let { row: t } = e;
    return (0, g.jsx)(`span`, {
        className: `text-xs text-muted-foreground tabular-nums`,
        children: t.original.created_at ?? `—`,
    });
}
function b(e) {
    let { row: t } = e;
    return (0, g.jsx)(i, { status: t.original.status });
}
function x(e) {
    let { row: t } = e;
    return (0, g.jsxs)(`span`, {
        className: `font-medium tabular-nums`,
        children: [t.original.currency, ` `, t.original.amount.toFixed(2)],
    });
}
function S(e) {
    let { row: t } = e;
    return (0, g.jsx)(l, {
        variant: `outline`,
        className: `capitalize`,
        children: t.original.provider,
    });
}
function C(e) {
    let { row: t } = e;
    return t.original.booking_number ?? `—`;
}
function w(e) {
    let { row: t } = e;
    return (0, g.jsx)(`span`, {
        className: `font-mono text-xs font-medium`,
        children: t.original.payment_reference,
    });
}
export { _ as default };
