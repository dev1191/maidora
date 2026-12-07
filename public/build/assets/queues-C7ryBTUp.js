import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { l as n, n as ee, r } from './dist-BbC2gxNI.js';
import { Fn as te, Pn as ne, Un as re, jn as ie } from './app-vZQhOQgb.js';
import { t as i } from './circle-check-BEL7cBj_.js';
import { t as ae } from './clock-CBrVRhHk.js';
import { t as a } from './app-button-DAWzg1RC.js';
import { t as oe } from './status-badge-Cl7L3ahM.js';
import { a as o, i as s, n as c, t as l } from './card-yu7HIpAT.js';
var se = e(),
    u = t();
function d(e) {
    let t = (0, se.c)(75),
        {
            sla: r,
            queues: d,
            overdue_tickets_count: f,
            agent_workload: p,
            sos_alerts: m,
        } = e,
        h;
    t[0] === m
        ? (h = t[1])
        : ((h = m === void 0 ? [] : m), (t[0] = m), (t[1] = h));
    let g = h,
        _;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = function (e) {
              n.post(`/admin/tickets/${e}/claim`, {}, { preserveScroll: !0 });
          }),
          (t[2] = _))
        : (_ = t[2]);
    let de = _,
        v;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = function (e) {
              n.post(
                  `/admin/operations/sos/${e}/acknowledge`,
                  {},
                  { preserveScroll: !0 },
              );
          }),
          (t[3] = v))
        : (v = t[3]);
    let fe = v,
        y;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = (0, u.jsx)(ee, { title: `Operations Queues` })), (t[4] = y))
        : (y = t[4]);
    let b;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((b = (0, u.jsxs)(`div`, {
              children: [
                  (0, u.jsx)(`h1`, {
                      className: `text-2xl font-bold tracking-tight`,
                      children: `Operations Queues`,
                  }),
                  (0, u.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Monitor SLA alerts, claim support tickets, and track agent workload.`,
                  }),
              ],
          })),
          (t[5] = b))
        : (b = t[5]);
    let x;
    t[6] === r.dispatch_searching_alert_minutes
        ? (x = t[7])
        : ((x = (0, u.jsxs)(o, {
              className: `text-sm font-medium text-muted-foreground`,
              children: [
                  `Dispatch alerts (>`,
                  r.dispatch_searching_alert_minutes,
                  `m)`,
              ],
          })),
          (t[6] = r.dispatch_searching_alert_minutes),
          (t[7] = x));
    let S;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, u.jsx)(ae, { className: `size-4 text-muted-foreground` })),
          (t[8] = S))
        : (S = t[8]);
    let C;
    t[9] === x
        ? (C = t[10])
        : ((C = (0, u.jsxs)(s, {
              className: `flex flex-row items-center justify-between pb-2`,
              children: [x, S],
          })),
          (t[9] = x),
          (t[10] = C));
    let w;
    t[11] === d.dispatch.length
        ? (w = t[12])
        : ((w = (0, u.jsx)(c, {
              children: (0, u.jsx)(`div`, {
                  className: `text-2xl font-bold`,
                  children: d.dispatch.length,
              }),
          })),
          (t[11] = d.dispatch.length),
          (t[12] = w));
    let T;
    t[13] !== w || t[14] !== C
        ? ((T = (0, u.jsxs)(l, { children: [C, w] })),
          (t[13] = w),
          (t[14] = C),
          (t[15] = T))
        : (T = t[15]);
    let E;
    t[16] === f
        ? (E = t[17])
        : ((E = (0, u.jsxs)(o, {
              className: `text-sm font-medium text-muted-foreground`,
              children: [`Support queue (`, f, ` overdue)`],
          })),
          (t[16] = f),
          (t[17] = E));
    let D;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, u.jsx)(ne, { className: `size-4 text-muted-foreground` })),
          (t[18] = D))
        : (D = t[18]);
    let O;
    t[19] === E
        ? (O = t[20])
        : ((O = (0, u.jsxs)(s, {
              className: `flex flex-row items-center justify-between pb-2`,
              children: [E, D],
          })),
          (t[19] = E),
          (t[20] = O));
    let k;
    t[21] === d.support.length
        ? (k = t[22])
        : ((k = (0, u.jsx)(c, {
              children: (0, u.jsx)(`div`, {
                  className: `text-2xl font-bold`,
                  children: d.support.length,
              }),
          })),
          (t[21] = d.support.length),
          (t[22] = k));
    let A;
    t[23] !== O || t[24] !== k
        ? ((A = (0, u.jsxs)(l, { children: [O, k] })),
          (t[23] = O),
          (t[24] = k),
          (t[25] = A))
        : (A = t[25]);
    let j;
    t[26] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = (0, u.jsxs)(s, {
              className: `flex flex-row items-center justify-between pb-2`,
              children: [
                  (0, u.jsx)(o, {
                      className: `text-sm font-medium text-muted-foreground`,
                      children: `Pending verifications`,
                  }),
                  (0, u.jsx)(te, { className: `size-4 text-muted-foreground` }),
              ],
          })),
          (t[26] = j))
        : (j = t[26]);
    let M;
    t[27] === d.verification.length
        ? (M = t[28])
        : ((M = (0, u.jsxs)(l, {
              children: [
                  j,
                  (0, u.jsx)(c, {
                      children: (0, u.jsx)(`div`, {
                          className: `text-2xl font-bold`,
                          children: d.verification.length,
                      }),
                  }),
              ],
          })),
          (t[27] = d.verification.length),
          (t[28] = M));
    let N;
    t[29] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = (0, u.jsxs)(s, {
              className: `flex flex-row items-center justify-between pb-2`,
              children: [
                  (0, u.jsx)(o, {
                      className: `text-sm font-medium text-muted-foreground`,
                      children: `Failed payments`,
                  }),
                  (0, u.jsx)(re, { className: `size-4 text-muted-foreground` }),
              ],
          })),
          (t[29] = N))
        : (N = t[29]);
    let P;
    t[30] === d.finance.length
        ? (P = t[31])
        : ((P = (0, u.jsxs)(l, {
              children: [
                  N,
                  (0, u.jsx)(c, {
                      children: (0, u.jsx)(`div`, {
                          className: `text-2xl font-bold`,
                          children: d.finance.length,
                      }),
                  }),
              ],
          })),
          (t[30] = d.finance.length),
          (t[31] = P));
    let F;
    t[32] !== T || t[33] !== A || t[34] !== M || t[35] !== P
        ? ((F = (0, u.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`,
              children: [T, A, M, P],
          })),
          (t[32] = T),
          (t[33] = A),
          (t[34] = M),
          (t[35] = P),
          (t[36] = F))
        : (F = t[36]);
    let I;
    t[37] === g.length
        ? (I = t[38])
        : ((I = (0, u.jsx)(s, {
              children: (0, u.jsxs)(o, {
                  children: [`SOS Alerts (`, g.length, `)`],
              }),
          })),
          (t[37] = g.length),
          (t[38] = I));
    let L;
    t[39] === g
        ? (L = t[40])
        : ((L =
              g.length === 0
                  ? (0, u.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: `No active SOS alerts.`,
                    })
                  : g.map((e) =>
                        (0, u.jsxs)(
                            `div`,
                            {
                                className: `flex items-center justify-between gap-3 rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm`,
                                children: [
                                    (0, u.jsxs)(`div`, {
                                        children: [
                                            (0, u.jsxs)(`p`, {
                                                className: `font-medium`,
                                                children: [
                                                    e.worker_name,
                                                    ` (`,
                                                    e.worker_code,
                                                    `)`,
                                                ],
                                            }),
                                            (0, u.jsx)(`p`, {
                                                className: `text-xs text-muted-foreground`,
                                                children:
                                                    e.notes ??
                                                    `Emergency alert triggered`,
                                            }),
                                        ],
                                    }),
                                    (0, u.jsx)(a, {
                                        size: `sm`,
                                        variant: `destructive`,
                                        onClick: () => fe(e.id),
                                        children: `Acknowledge`,
                                    }),
                                ],
                            },
                            e.id,
                        ),
                    )),
          (t[39] = g),
          (t[40] = L));
    let R;
    t[41] === L
        ? (R = t[42])
        : ((R = (0, u.jsx)(c, { className: `space-y-2`, children: L })),
          (t[41] = L),
          (t[42] = R));
    let z;
    t[43] !== I || t[44] !== R
        ? ((z = (0, u.jsxs)(l, { children: [I, R] })),
          (t[43] = I),
          (t[44] = R),
          (t[45] = z))
        : (z = t[45]);
    let B;
    t[46] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, u.jsx)(s, {
              children: (0, u.jsx)(o, { children: `Support Queue` }),
          })),
          (t[46] = B))
        : (B = t[46]);
    let V;
    t[47] === d.support
        ? (V = t[48])
        : ((V =
              d.support.length === 0
                  ? (0, u.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: `No open support tickets.`,
                    })
                  : d.support.map((e) =>
                        (0, u.jsxs)(
                            `div`,
                            {
                                className: `flex items-center justify-between gap-3 rounded-lg border p-3 text-sm`,
                                children: [
                                    (0, u.jsxs)(`div`, {
                                        className: `min-w-0`,
                                        children: [
                                            (0, u.jsxs)(`p`, {
                                                className: `truncate font-medium`,
                                                children: [
                                                    e.ticket_number,
                                                    ` — `,
                                                    e.subject,
                                                ],
                                            }),
                                            (0, u.jsxs)(`p`, {
                                                className: `text-xs text-muted-foreground`,
                                                children: [
                                                    `Owner: `,
                                                    e.assignee?.name ??
                                                        `Unassigned`,
                                                    ` · Priority: `,
                                                    e.priority,
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, u.jsxs)(`div`, {
                                        className: `flex items-center gap-2`,
                                        children: [
                                            (0, u.jsx)(oe, {
                                                status: e.status,
                                            }),
                                            !e.assigned_to &&
                                                (0, u.jsx)(a, {
                                                    size: `sm`,
                                                    variant: `outline`,
                                                    onClick: () => de(e.id),
                                                    children: `Claim`,
                                                }),
                                        ],
                                    }),
                                ],
                            },
                            e.id,
                        ),
                    )),
          (t[47] = d.support),
          (t[48] = V));
    let H;
    t[49] === V
        ? (H = t[50])
        : ((H = (0, u.jsxs)(l, {
              children: [
                  B,
                  (0, u.jsx)(c, { className: `space-y-3`, children: V }),
              ],
          })),
          (t[49] = V),
          (t[50] = H));
    let U;
    t[51] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((U = (0, u.jsxs)(s, {
              className: `flex flex-row items-center justify-between`,
              children: [
                  (0, u.jsx)(o, { children: `Agent Workload` }),
                  (0, u.jsx)(ie, { className: `size-4 text-muted-foreground` }),
              ],
          })),
          (t[51] = U))
        : (U = t[51]);
    let W;
    t[52] === p
        ? (W = t[53])
        : ((W =
              p.length === 0
                  ? (0, u.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: `No active assigned cases.`,
                    })
                  : p.map(ue)),
          (t[52] = p),
          (t[53] = W));
    let G;
    t[54] === W
        ? (G = t[55])
        : ((G = (0, u.jsxs)(l, {
              children: [
                  U,
                  (0, u.jsx)(c, { className: `space-y-3`, children: W }),
              ],
          })),
          (t[54] = W),
          (t[55] = G));
    let K;
    t[56] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((K = (0, u.jsx)(s, {
              children: (0, u.jsx)(o, { children: `Dispatch Alerts` }),
          })),
          (t[56] = K))
        : (K = t[56]);
    let q;
    t[57] === d.dispatch
        ? (q = t[58])
        : ((q =
              d.dispatch.length === 0
                  ? (0, u.jsxs)(`p`, {
                        className: `flex items-center gap-2 text-sm text-muted-foreground`,
                        children: [
                            (0, u.jsx)(i, {
                                className: `size-4 text-emerald-600`,
                            }),
                            `All bookings within SLA.`,
                        ],
                    })
                  : d.dispatch.map(le)),
          (t[57] = d.dispatch),
          (t[58] = q));
    let J;
    t[59] === q
        ? (J = t[60])
        : ((J = (0, u.jsxs)(l, {
              children: [
                  K,
                  (0, u.jsx)(c, { className: `space-y-2`, children: q }),
              ],
          })),
          (t[59] = q),
          (t[60] = J));
    let Y;
    t[61] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Y = (0, u.jsx)(s, {
              children: (0, u.jsx)(o, {
                  children: `Pending Worker Verifications`,
              }),
          })),
          (t[61] = Y))
        : (Y = t[61]);
    let X;
    t[62] === d.verification
        ? (X = t[63])
        : ((X =
              d.verification.length === 0
                  ? (0, u.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: `No pending worker verifications.`,
                    })
                  : d.verification.map(ce)),
          (t[62] = d.verification),
          (t[63] = X));
    let Z;
    t[64] === X
        ? (Z = t[65])
        : ((Z = (0, u.jsxs)(l, {
              children: [
                  Y,
                  (0, u.jsx)(c, { className: `space-y-2`, children: X }),
              ],
          })),
          (t[64] = X),
          (t[65] = Z));
    let Q;
    t[66] !== z || t[67] !== H || t[68] !== G || t[69] !== J || t[70] !== Z
        ? ((Q = (0, u.jsxs)(`div`, {
              className: `grid gap-6 lg:grid-cols-2`,
              children: [z, H, G, J, Z],
          })),
          (t[66] = z),
          (t[67] = H),
          (t[68] = G),
          (t[69] = J),
          (t[70] = Z),
          (t[71] = Q))
        : (Q = t[71]);
    let $;
    return (
        t[72] !== F || t[73] !== Q
            ? (($ = (0, u.jsxs)(u.Fragment, {
                  children: [
                      y,
                      (0, u.jsxs)(`div`, {
                          className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [b, F, Q],
                      }),
                  ],
              })),
              (t[72] = F),
              (t[73] = Q),
              (t[74] = $))
            : ($ = t[74]),
        $
    );
}
function ce(e) {
    return (0, u.jsxs)(
        `div`,
        {
            className: `flex items-center justify-between rounded-lg border p-3 text-sm`,
            children: [
                (0, u.jsxs)(`span`, {
                    children: [e.display_name, ` (`, e.worker_code, `)`],
                }),
                (0, u.jsx)(a, {
                    size: `sm`,
                    variant: `outline`,
                    asChild: !0,
                    children: (0, u.jsx)(r, {
                        href: `/admin/workers/${e.id}`,
                        children: `Review`,
                    }),
                }),
            ],
        },
        e.id,
    );
}
function le(e) {
    return (0, u.jsxs)(
        `div`,
        {
            className: `flex items-center justify-between rounded-lg border p-3 text-sm`,
            children: [
                (0, u.jsx)(`span`, {
                    className: `font-medium`,
                    children: e.booking_number,
                }),
                (0, u.jsx)(a, {
                    size: `sm`,
                    variant: `outline`,
                    asChild: !0,
                    children: (0, u.jsx)(r, {
                        href: `/admin/bookings/${e.id}`,
                        children: `Inspect`,
                    }),
                }),
            ],
        },
        e.id,
    );
}
function ue(e) {
    return (0, u.jsxs)(
        `div`,
        {
            className: `flex items-center justify-between rounded-lg border p-3 text-sm`,
            children: [
                (0, u.jsxs)(`div`, {
                    children: [
                        (0, u.jsx)(`p`, {
                            className: `font-medium`,
                            children: e.name,
                        }),
                        (0, u.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: e.email,
                        }),
                    ],
                }),
                (0, u.jsxs)(`span`, {
                    className: `font-semibold`,
                    children: [e.open_cases_count, ` open`],
                }),
            ],
        },
        e.id,
    );
}
export { d as default };
