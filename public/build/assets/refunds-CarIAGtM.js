import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i, n as a, o as ee } from './dist-BbC2gxNI.js';
import { t as o } from './check-DWr137Dt.js';
import { t as te } from './plus-Dy-yH_lE.js';
import {
    at as ne,
    d as s,
    it as c,
    kn as re,
    ot as ie,
    rt as l,
    u,
} from './app-vZQhOQgb.js';
import { t as d } from './status-badge-Cl7L3ahM.js';
import { t as f } from './app-button-DAWzg1RC.js';
import { t as p } from './app-input-ZmafDdP4.js';
import { t as m } from './app-select-DOtIdnTK.js';
import { t as h } from './data-table-pagination-Bin332nW.js';
import { a as g, i as _, n as v, r as y, t as b } from './card-yu7HIpAT.js';
var ae = t(),
    oe = e(n(), 1),
    x = r();
function S(e) {
    let t = (0, ae.c)(64),
        { refunds: n, refundablePayments: r, filters: s } = e,
        S;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = {}), (t[0] = S))
        : (S = t[0]);
    let [C, ce] = (0, oe.useState)(S),
        w = String(r[0]?.id ?? ``),
        T;
    t[1] === w
        ? (T = t[2])
        : ((T = {
              payment_id: w,
              amount: ``,
              destination: `customer_wallet`,
              reason: ``,
          }),
          (t[1] = w),
          (t[2] = T));
    let E = ee(T),
        D;
    t[3] === r ? (D = t[4]) : ((D = r.map(se)), (t[3] = r), (t[4] = D));
    let O = D,
        k;
    t[5] === E
        ? (k = t[6])
        : ((k = function (e) {
              (e.preventDefault(),
                  E.post(ie().url, {
                      preserveScroll: !0,
                      onSuccess: () => E.reset(`amount`, `reason`),
                  }));
          }),
          (t[5] = E),
          (t[6] = k));
    let A = k,
        j;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = (0, x.jsx)(a, { title: `Refunds` })), (t[7] = j))
        : (j = t[7]);
    let M;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, x.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, x.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Refunds`,
                  }),
                  (0, x.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Review refund requests and route payouts to customer wallet or original payment method.`,
                  }),
              ],
          })),
          (t[8] = M))
        : (M = t[8]);
    let N;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = [`all`, `pending`, `processed`, `rejected`]), (t[9] = N))
        : (N = t[9]);
    let P;
    t[10] === s
        ? (P = t[11])
        : ((P = (0, x.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
              children: [
                  M,
                  (0, x.jsx)(`div`, {
                      className: `flex flex-wrap gap-2`,
                      children: N.map((e) =>
                          (0, x.jsx)(
                              f,
                              {
                                  type: `button`,
                                  size: `sm`,
                                  variant:
                                      s.status === e ? `default` : `outline`,
                                  onClick: () =>
                                      i.get(
                                          c().url,
                                          { status: e },
                                          { preserveState: !0 },
                                      ),
                                  className: `h-8 capitalize`,
                                  children: e,
                              },
                              e,
                          ),
                      ),
                  }),
              ],
          })),
          (t[10] = s),
          (t[11] = P));
    let F;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = (0, x.jsxs)(_, {
              children: [
                  (0, x.jsx)(g, { children: `Create Refund` }),
                  (0, x.jsx)(y, {
                      children: `Request a refund against a paid payment.`,
                  }),
              ],
          })),
          (t[12] = F))
        : (F = t[12]);
    let I;
    t[13] === E
        ? (I = t[14])
        : ((I = (e) => E.setData(`payment_id`, e)), (t[13] = E), (t[14] = I));
    let L;
    t[15] !== E.data.payment_id ||
    t[16] !== E.errors.payment_id ||
    t[17] !== O ||
    t[18] !== I
        ? ((L = (0, x.jsx)(m, {
              id: `refund-payment`,
              label: `Payment`,
              value: E.data.payment_id,
              onValueChange: I,
              options: O,
              placeholder: `Select a payment`,
              error: E.errors.payment_id,
          })),
          (t[15] = E.data.payment_id),
          (t[16] = E.errors.payment_id),
          (t[17] = O),
          (t[18] = I),
          (t[19] = L))
        : (L = t[19]);
    let R;
    t[20] === E
        ? (R = t[21])
        : ((R = (e) => E.setData(`amount`, e.target.value)),
          (t[20] = E),
          (t[21] = R));
    let z;
    t[22] !== E.data.amount || t[23] !== E.errors.amount || t[24] !== R
        ? ((z = (0, x.jsx)(p, {
              id: `refund-amount`,
              label: `Amount`,
              type: `number`,
              step: `0.01`,
              min: `0.01`,
              value: E.data.amount,
              onChange: R,
              error: E.errors.amount,
              required: !0,
          })),
          (t[22] = E.data.amount),
          (t[23] = E.errors.amount),
          (t[24] = R),
          (t[25] = z))
        : (z = t[25]);
    let B;
    t[26] === E
        ? (B = t[27])
        : ((B = (e) => E.setData(`destination`, e)), (t[26] = E), (t[27] = B));
    let V;
    t[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((V = [
              { label: `Customer Wallet`, value: `customer_wallet` },
              {
                  label: `Original Payment Method`,
                  value: `original_payment_method`,
              },
          ]),
          (t[28] = V))
        : (V = t[28]);
    let H;
    t[29] !== E.data.destination ||
    t[30] !== E.errors.destination ||
    t[31] !== B
        ? ((H = (0, x.jsx)(m, {
              id: `refund-destination`,
              label: `Destination`,
              value: E.data.destination,
              onValueChange: B,
              options: V,
              error: E.errors.destination,
          })),
          (t[29] = E.data.destination),
          (t[30] = E.errors.destination),
          (t[31] = B),
          (t[32] = H))
        : (H = t[32]);
    let U;
    t[33] === E
        ? (U = t[34])
        : ((U = (e) => E.setData(`reason`, e.target.value)),
          (t[33] = E),
          (t[34] = U));
    let W;
    t[35] !== E.data.reason || t[36] !== E.errors.reason || t[37] !== U
        ? ((W = (0, x.jsx)(p, {
              id: `refund-reason`,
              label: `Reason`,
              value: E.data.reason,
              onChange: U,
              error: E.errors.reason,
              required: !0,
          })),
          (t[35] = E.data.reason),
          (t[36] = E.errors.reason),
          (t[37] = U),
          (t[38] = W))
        : (W = t[38]);
    let G;
    t[39] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((G = (0, x.jsx)(te, {})), (t[39] = G))
        : (G = t[39]);
    let K;
    t[40] === E.processing
        ? (K = t[41])
        : ((K = (0, x.jsx)(f, {
              type: `submit`,
              loading: E.processing,
              icon: G,
              className: `w-full`,
              children: `Create Refund Request`,
          })),
          (t[40] = E.processing),
          (t[41] = K));
    let q;
    t[42] !== A ||
    t[43] !== L ||
    t[44] !== z ||
    t[45] !== H ||
    t[46] !== W ||
    t[47] !== K
        ? ((q = (0, x.jsxs)(b, {
              className: `lg:col-span-4`,
              children: [
                  F,
                  (0, x.jsx)(v, {
                      children: (0, x.jsxs)(`form`, {
                          onSubmit: A,
                          className: `space-y-4`,
                          children: [L, z, H, W, K],
                      }),
                  }),
              ],
          })),
          (t[42] = A),
          (t[43] = L),
          (t[44] = z),
          (t[45] = H),
          (t[46] = W),
          (t[47] = K),
          (t[48] = q))
        : (q = t[48]);
    let J;
    t[49] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((J = (0, x.jsxs)(_, {
              className: `border-b border-border pb-4`,
              children: [
                  (0, x.jsx)(g, { children: `Refund Queue` }),
                  (0, x.jsx)(y, {
                      children: `Approve or reject pending customer refunds.`,
                  }),
              ],
          })),
          (t[49] = J))
        : (J = t[49]);
    let Y;
    t[50] !== n.data || t[51] !== C
        ? ((Y =
              n.data.length === 0
                  ? (0, x.jsx)(`div`, {
                        className: `py-10 text-center text-sm text-muted-foreground`,
                        children: `No refunds found.`,
                    })
                  : n.data.map((e) =>
                        (0, x.jsxs)(
                            `div`,
                            {
                                className: `space-y-3 py-4 text-sm first:pt-2 last:pb-0`,
                                children: [
                                    (0, x.jsx)(`div`, {
                                        className: `flex flex-wrap items-center justify-between gap-2`,
                                        children: (0, x.jsxs)(`div`, {
                                            className: `space-y-1`,
                                            children: [
                                                (0, x.jsxs)(`div`, {
                                                    className: `flex flex-wrap items-center gap-2`,
                                                    children: [
                                                        (0, x.jsx)(`span`, {
                                                            className: `font-mono font-medium`,
                                                            children:
                                                                e.refund_reference,
                                                        }),
                                                        (0, x.jsx)(d, {
                                                            status: e.status,
                                                        }),
                                                        (0, x.jsx)(u, {
                                                            variant: `outline`,
                                                            children:
                                                                e.destination.replace(
                                                                    /_/g,
                                                                    ` `,
                                                                ),
                                                        }),
                                                    ],
                                                }),
                                                (0, x.jsxs)(`p`, {
                                                    className: `text-xs text-muted-foreground tabular-nums`,
                                                    children: [
                                                        e.customer_name,
                                                        ` •`,
                                                        ` `,
                                                        e.currency,
                                                        ` `,
                                                        e.amount.toFixed(2),
                                                        ` •`,
                                                        ` `,
                                                        e.reason,
                                                    ],
                                                }),
                                            ],
                                        }),
                                    }),
                                    e.status === `pending` &&
                                        (0, x.jsxs)(`div`, {
                                            className: `flex flex-wrap items-center gap-2`,
                                            children: [
                                                (0, x.jsx)(f, {
                                                    type: `button`,
                                                    size: `sm`,
                                                    icon: (0, x.jsx)(o, {}),
                                                    onClick: () =>
                                                        i.post(
                                                            l.url(e.id),
                                                            {},
                                                            {
                                                                preserveScroll:
                                                                    !0,
                                                            },
                                                        ),
                                                    className: `h-8`,
                                                    children: `Approve & Process`,
                                                }),
                                                (0, x.jsx)(p, {
                                                    placeholder: `Rejection reason...`,
                                                    value: C[e.id] ?? ``,
                                                    onChange: (t) =>
                                                        ce({
                                                            ...C,
                                                            [e.id]: t.target
                                                                .value,
                                                        }),
                                                    containerClassName: `max-w-xs flex-1`,
                                                    className: `h-8`,
                                                }),
                                                (0, x.jsx)(f, {
                                                    type: `button`,
                                                    size: `sm`,
                                                    variant: `destructive`,
                                                    icon: (0, x.jsx)(re, {}),
                                                    onClick: () =>
                                                        i.post(
                                                            ne.url(e.id),
                                                            {
                                                                rejection_reason:
                                                                    C[e.id] ??
                                                                    `Rejected by operations`,
                                                            },
                                                            {
                                                                preserveScroll:
                                                                    !0,
                                                            },
                                                        ),
                                                    className: `h-8`,
                                                    children: `Reject`,
                                                }),
                                            ],
                                        }),
                                ],
                            },
                            e.id,
                        ),
                    )),
          (t[50] = n.data),
          (t[51] = C),
          (t[52] = Y))
        : (Y = t[52]);
    let X;
    t[53] === n
        ? (X = t[54])
        : ((X = (0, x.jsx)(h, { paginated: n })), (t[53] = n), (t[54] = X));
    let Z;
    t[55] !== Y || t[56] !== X
        ? ((Z = (0, x.jsxs)(b, {
              className: `lg:col-span-8`,
              children: [
                  J,
                  (0, x.jsxs)(v, {
                      className: `divide-y divide-border`,
                      children: [Y, X],
                  }),
              ],
          })),
          (t[55] = Y),
          (t[56] = X),
          (t[57] = Z))
        : (Z = t[57]);
    let Q;
    t[58] !== q || t[59] !== Z
        ? ((Q = (0, x.jsxs)(`div`, {
              className: `grid items-start gap-6 lg:grid-cols-12`,
              children: [q, Z],
          })),
          (t[58] = q),
          (t[59] = Z),
          (t[60] = Q))
        : (Q = t[60]);
    let $;
    return (
        t[61] !== Q || t[62] !== P
            ? (($ = (0, x.jsxs)(x.Fragment, {
                  children: [
                      j,
                      (0, x.jsxs)(`div`, {
                          className: `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [P, Q],
                      }),
                  ],
              })),
              (t[61] = Q),
              (t[62] = P),
              (t[63] = $))
            : ($ = t[63]),
        $
    );
}
function se(e) {
    return {
        label: `${e.payment_reference} — ${e.customer_name} (${e.currency} ${e.remaining_amount})`,
        value: String(e.id),
    };
}
S.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: s() },
        { title: `Refunds`, href: c() },
    ],
};
export { S as default };
