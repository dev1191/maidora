import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { l as n, n as r } from './dist-BbC2gxNI.js';
import { t as i } from './status-badge-Cl7L3ahM.js';
import { t as a } from './app-button-DAWzg1RC.js';
import { t as o } from './data-table-pagination-Bin332nW.js';
import { a as s, i as c, n as l, t as u } from './card-yu7HIpAT.js';
import { B as d, G as f, K as p } from './app-vZQhOQgb.js';
var m = e(),
    h = t();
function g(e) {
    let t = (0, m.c)(31),
        { payouts: d, accounts: f, statusFilter: g, statuses: x } = e,
        S = b,
        C;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, h.jsx)(r, { title: `Worker Payouts` })), (t[0] = C))
        : (C = t[0]);
    let w;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, h.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, h.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Payouts & Account Verification`,
                  }),
                  (0, h.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Review payout execution queue, exception holds, and masked worker payout accounts.`,
                  }),
              ],
          })),
          (t[1] = w))
        : (w = t[1]);
    let T;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, h.jsx)(a, {
              variant: `outline`,
              size: `sm`,
              asChild: !0,
              children: (0, h.jsx)(`a`, {
                  href: `/admin/payouts/export`,
                  children: `Export Excel`,
              }),
          })),
          (t[2] = T))
        : (T = t[2]);
    let E;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, h.jsx)(`option`, {
              value: `all`,
              children: `All statuses`,
          })),
          (t[3] = E))
        : (E = t[3]);
    let D;
    t[4] === x ? (D = t[5]) : ((D = x.map(v)), (t[4] = x), (t[5] = D));
    let O;
    t[6] !== g || t[7] !== D
        ? ((O = (0, h.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
              children: [
                  w,
                  (0, h.jsxs)(`div`, {
                      className: `flex items-center gap-2`,
                      children: [
                          T,
                          (0, h.jsxs)(`select`, {
                              className: `h-9 rounded-md border border-input bg-background px-3 text-sm`,
                              value: g,
                              onChange: y,
                              children: [E, D],
                          }),
                      ],
                  }),
              ],
          })),
          (t[6] = g),
          (t[7] = D),
          (t[8] = O))
        : (O = t[8]);
    let k;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, h.jsx)(c, {
              children: (0, h.jsx)(s, { children: `Payout Queue` }),
          })),
          (t[9] = k))
        : (k = t[9]);
    let A;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, h.jsx)(`thead`, {
              className: `border-b border-border text-xs text-muted-foreground uppercase`,
              children: (0, h.jsxs)(`tr`, {
                  children: [
                      (0, h.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Payout #`,
                      }),
                      (0, h.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Period`,
                      }),
                      (0, h.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Worker`,
                      }),
                      (0, h.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Account`,
                      }),
                      (0, h.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Net Amount`,
                      }),
                      (0, h.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Status`,
                      }),
                      (0, h.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Reason / Ref`,
                      }),
                      (0, h.jsx)(`th`, {
                          className: `py-2 text-right`,
                          children: `Action`,
                      }),
                  ],
              }),
          })),
          (t[10] = A))
        : (A = t[10]);
    let j;
    if (t[11] !== d.data) {
        let e;
        (t[13] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (e) =>
                  (0, h.jsxs)(
                      `tr`,
                      {
                          children: [
                              (0, h.jsx)(`td`, {
                                  className: `py-2.5 pr-4 font-mono text-xs`,
                                  children: e.payout_number,
                              }),
                              (0, h.jsx)(`td`, {
                                  className: `py-2.5 pr-4 font-mono text-xs`,
                                  children: e.period_code ?? `—`,
                              }),
                              (0, h.jsx)(`td`, {
                                  className: `py-2.5 pr-4 font-medium`,
                                  children: e.worker_name,
                              }),
                              (0, h.jsx)(`td`, {
                                  className: `py-2.5 pr-4 font-mono text-xs`,
                                  children: e.masked_account ?? `None`,
                              }),
                              (0, h.jsx)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: S(e.net_minor, e.currency),
                              }),
                              (0, h.jsx)(`td`, {
                                  className: `py-2.5 pr-4`,
                                  children: (0, h.jsx)(i, { status: e.status }),
                              }),
                              (0, h.jsx)(`td`, {
                                  className: `py-2.5 pr-4 text-xs text-muted-foreground`,
                                  children:
                                      e.failure_reason ??
                                      e.external_reference ??
                                      `—`,
                              }),
                              (0, h.jsx)(`td`, {
                                  className: `py-2.5 text-right`,
                                  children:
                                      (e.status === `failed` ||
                                          e.status === `exception_held`) &&
                                      (0, h.jsx)(a, {
                                          size: `sm`,
                                          variant: `outline`,
                                          onClick: () =>
                                              n.post(
                                                  p.url(e.id),
                                                  {},
                                                  { preserveScroll: !0 },
                                              ),
                                          children: `Retry`,
                                      }),
                              }),
                          ],
                      },
                      e.id,
                  )),
              (t[13] = e))
            : (e = t[13]),
            (j = d.data.map(e)),
            (t[11] = d.data),
            (t[12] = j));
    } else j = t[12];
    let M;
    t[14] === j
        ? (M = t[15])
        : ((M = (0, h.jsxs)(`table`, {
              className: `w-full text-left text-sm`,
              children: [
                  A,
                  (0, h.jsx)(`tbody`, {
                      className: `divide-y divide-border`,
                      children: j,
                  }),
              ],
          })),
          (t[14] = j),
          (t[15] = M));
    let N;
    t[16] === d
        ? (N = t[17])
        : ((N = (0, h.jsx)(`div`, {
              className: `mt-4`,
              children: (0, h.jsx)(o, { paginated: d }),
          })),
          (t[16] = d),
          (t[17] = N));
    let P;
    t[18] !== M || t[19] !== N
        ? ((P = (0, h.jsxs)(u, {
              children: [
                  k,
                  (0, h.jsxs)(l, {
                      className: `overflow-x-auto`,
                      children: [M, N],
                  }),
              ],
          })),
          (t[18] = M),
          (t[19] = N),
          (t[20] = P))
        : (P = t[20]);
    let F;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = (0, h.jsx)(c, {
              children: (0, h.jsx)(s, {
                  children: `Masked Worker Payout Accounts`,
              }),
          })),
          (t[21] = F))
        : (F = t[21]);
    let I;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = (0, h.jsx)(`thead`, {
              className: `border-b border-border text-xs text-muted-foreground uppercase`,
              children: (0, h.jsxs)(`tr`, {
                  children: [
                      (0, h.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Worker`,
                      }),
                      (0, h.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Label`,
                      }),
                      (0, h.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Method`,
                      }),
                      (0, h.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Masked Identifier`,
                      }),
                      (0, h.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Holder`,
                      }),
                      (0, h.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Verification`,
                      }),
                      (0, h.jsx)(`th`, {
                          className: `py-2 text-right`,
                          children: `Action`,
                      }),
                  ],
              }),
          })),
          (t[22] = I))
        : (I = t[22]);
    let L;
    t[23] === f ? (L = t[24]) : ((L = f.map(_)), (t[23] = f), (t[24] = L));
    let R;
    t[25] === L
        ? (R = t[26])
        : ((R = (0, h.jsxs)(u, {
              children: [
                  F,
                  (0, h.jsx)(l, {
                      className: `overflow-x-auto`,
                      children: (0, h.jsxs)(`table`, {
                          className: `w-full text-left text-sm`,
                          children: [
                              I,
                              (0, h.jsx)(`tbody`, {
                                  className: `divide-y divide-border`,
                                  children: L,
                              }),
                          ],
                      }),
                  }),
              ],
          })),
          (t[25] = L),
          (t[26] = R));
    let z;
    return (
        t[27] !== P || t[28] !== R || t[29] !== O
            ? ((z = (0, h.jsxs)(h.Fragment, {
                  children: [
                      C,
                      (0, h.jsxs)(`div`, {
                          className: `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [O, P, R],
                      }),
                  ],
              })),
              (t[27] = P),
              (t[28] = R),
              (t[29] = O),
              (t[30] = z))
            : (z = t[30]),
        z
    );
}
function _(e) {
    return (0, h.jsxs)(
        `tr`,
        {
            children: [
                (0, h.jsx)(`td`, {
                    className: `py-2.5 pr-4 font-medium`,
                    children: e.worker_name,
                }),
                (0, h.jsx)(`td`, {
                    className: `py-2.5 pr-4`,
                    children: e.account_label,
                }),
                (0, h.jsx)(`td`, {
                    className: `py-2.5 pr-4`,
                    children: e.method,
                }),
                (0, h.jsx)(`td`, {
                    className: `py-2.5 pr-4 font-mono text-xs`,
                    children: e.masked_identifier,
                }),
                (0, h.jsx)(`td`, {
                    className: `py-2.5 pr-4`,
                    children: e.holder_name,
                }),
                (0, h.jsx)(`td`, {
                    className: `py-2.5 pr-4`,
                    children: (0, h.jsx)(i, { status: e.verification_status }),
                }),
                (0, h.jsx)(`td`, {
                    className: `py-2.5 text-right`,
                    children:
                        e.verification_status !== `verified` &&
                        (0, h.jsx)(a, {
                            size: `sm`,
                            onClick: () =>
                                n.post(d.url(e.id), {}, { preserveScroll: !0 }),
                            children: `Verify`,
                        }),
                }),
            ],
        },
        e.id,
    );
}
function v(e) {
    return (0, h.jsx)(`option`, { value: e, children: e }, e);
}
function y(e) {
    return n.get(f.url({ query: { status: e.target.value } }));
}
function b(e, t) {
    return `${t} ${(e / 100).toFixed(2)}`;
}
export { g as default };
