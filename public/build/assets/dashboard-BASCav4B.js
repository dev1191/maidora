import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { c as ee, n as te, r as ne } from './dist-BbC2gxNI.js';
import { t as n } from './createLucideIcon-i3ETMZdy.js';
import {
    C as re,
    Jn as r,
    Ln as ie,
    Nn as ae,
    Pn as oe,
    d as i,
    f as se,
    u as a,
} from './app-vZQhOQgb.js';
import { t as ce } from './circle-check-BEL7cBj_.js';
import { t as le } from './file-text-C_aBfQBA.js';
import { t as ue } from './mail-DPlFtxvN.js';
import { t as de } from './app-button-DAWzg1RC.js';
import { a as o, i as s, n as c, r as fe, t as l } from './card-yu7HIpAT.js';
import { BookingsTrendChart as pe } from './bookings-trend-chart-Cky64LyO.js';
import { WorkerAvailabilityChart as me } from './worker-availability-chart-Dpqdptza.js';
var he = n(`Activity`, [
        [
            `path`,
            {
                d: `M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2`,
                key: `169zse`,
            },
        ],
    ]),
    ge = e(),
    u = t();
function d(e) {
    let t = (0, ge.c)(114),
        { metrics: n, recentContacts: i, bookingsTrend: a } = e,
        d;
    t[0] === a
        ? (d = t[1])
        : ((d = a === void 0 ? [] : a), (t[0] = a), (t[1] = d));
    let ve = d,
        { name: f, auth: p } = ee().props,
        m;
    t[2] === p.permissions
        ? (m = t[3])
        : ((m = p.permissions ?? []), (t[2] = p.permissions), (t[3] = m));
    let ye;
    t[4] === m ? (ye = t[5]) : ((ye = new Set(m)), (t[4] = m), (t[5] = ye));
    let be = ye,
        h;
    t[6] === p.roles
        ? (h = t[7])
        : ((h = p.roles ?? []), (t[6] = p.roles), (t[7] = h));
    let g, _, v, y, b, x, S;
    if (t[8] !== f || t[9] !== be || t[10] !== h) {
        let e = h.includes(`super_admin`),
            ee = (t) => e || be.has(t);
        (t[18] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((v = (0, u.jsx)(te, { title: `Admin Dashboard` })), (t[18] = v))
            : (v = t[18]),
            (_ = `mx-auto flex w-full max-w-8xl flex-1 flex-col gap-6 p-4 md:p-6`),
            (S = `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`));
        let n;
        t[19] === f
            ? (n = t[20])
            : ((n = (0, u.jsxs)(`h1`, {
                  className: `text-2xl font-semibold tracking-tight text-foreground`,
                  children: [f, ` Overview`],
              })),
              (t[19] = f),
              (t[20] = n));
        let r;
        (t[21] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((r = (0, u.jsx)(`p`, {
                  className: `text-sm text-muted-foreground`,
                  children: `Live operations, dispatch fulfilment, and platform activity.`,
              })),
              (t[21] = r))
            : (r = t[21]),
            t[22] === n
                ? (g = t[23])
                : ((g = (0, u.jsxs)(`div`, {
                      className: `space-y-1`,
                      children: [n, r],
                  })),
                  (t[22] = n),
                  (t[23] = g)),
            (y = `flex flex-wrap items-center gap-2`),
            (b =
                ee(`content.manage`) &&
                (0, u.jsx)(de, {
                    asChild: !0,
                    size: `sm`,
                    variant: `outline`,
                    children: (0, u.jsxs)(ne, {
                        href: se(),
                        children: [
                            (0, u.jsx)(le, { className: `mr-1.5 h-3.5 w-3.5` }),
                            `Content`,
                        ],
                    }),
                })),
            (x =
                ee(`settings.manage`) &&
                (0, u.jsx)(de, {
                    asChild: !0,
                    size: `sm`,
                    children: (0, u.jsxs)(ne, {
                        href: re(),
                        children: [
                            (0, u.jsx)(ie, { className: `mr-1.5 h-3.5 w-3.5` }),
                            `Settings`,
                        ],
                    }),
                })),
            (t[8] = f),
            (t[9] = be),
            (t[10] = h),
            (t[11] = g),
            (t[12] = _),
            (t[13] = v),
            (t[14] = y),
            (t[15] = b),
            (t[16] = x),
            (t[17] = S));
    } else
        ((g = t[11]),
            (_ = t[12]),
            (v = t[13]),
            (y = t[14]),
            (b = t[15]),
            (x = t[16]),
            (S = t[17]));
    let C;
    t[24] !== y || t[25] !== b || t[26] !== x
        ? ((C = (0, u.jsxs)(`div`, { className: y, children: [b, x] })),
          (t[24] = y),
          (t[25] = b),
          (t[26] = x),
          (t[27] = C))
        : (C = t[27]);
    let w;
    t[28] !== g || t[29] !== C || t[30] !== S
        ? ((w = (0, u.jsxs)(`div`, { className: S, children: [g, C] })),
          (t[28] = g),
          (t[29] = C),
          (t[30] = S),
          (t[31] = w))
        : (w = t[31]);
    let xe;
    t[32] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((xe = (0, u.jsxs)(s, {
              className: `flex flex-row items-center justify-between pb-2`,
              children: [
                  (0, u.jsx)(o, {
                      className: `text-sm font-medium text-muted-foreground`,
                      children: `Bookings Today`,
                  }),
                  (0, u.jsx)(r, { className: `h-4 w-4 text-muted-foreground` }),
              ],
          })),
          (t[32] = xe))
        : (xe = t[32]);
    let T;
    t[33] === n.bookingsToday
        ? (T = t[34])
        : ((T = (0, u.jsx)(`div`, {
              className: `text-2xl font-semibold text-foreground tabular-nums`,
              children: n.bookingsToday,
          })),
          (t[33] = n.bookingsToday),
          (t[34] = T));
    let E;
    t[35] === n.searchingCount
        ? (E = t[36])
        : ((E = (0, u.jsxs)(`p`, {
              className: `mt-1 text-xs text-muted-foreground tabular-nums`,
              children: [n.searchingCount, ` searching for worker`],
          })),
          (t[35] = n.searchingCount),
          (t[36] = E));
    let D;
    t[37] !== T || t[38] !== E
        ? ((D = (0, u.jsxs)(l, {
              children: [xe, (0, u.jsxs)(c, { children: [T, E] })],
          })),
          (t[37] = T),
          (t[38] = E),
          (t[39] = D))
        : (D = t[39]);
    let O;
    t[40] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = (0, u.jsxs)(s, {
              className: `flex flex-row items-center justify-between pb-2`,
              children: [
                  (0, u.jsx)(o, {
                      className: `text-sm font-medium text-muted-foreground`,
                      children: `Fulfilment Rate`,
                  }),
                  (0, u.jsx)(ce, {
                      className: `h-4 w-4 text-muted-foreground`,
                  }),
              ],
          })),
          (t[40] = O))
        : (O = t[40]);
    let k;
    t[41] === n.fulfilmentRatePercent
        ? (k = t[42])
        : ((k = (0, u.jsxs)(`div`, {
              className: `text-2xl font-semibold text-foreground tabular-nums`,
              children: [n.fulfilmentRatePercent, `%`],
          })),
          (t[41] = n.fulfilmentRatePercent),
          (t[42] = k));
    let A;
    t[43] === n.assignmentLatencyMedianSeconds
        ? (A = t[44])
        : ((A = (0, u.jsxs)(`p`, {
              className: `mt-1 text-xs text-muted-foreground tabular-nums`,
              children: [
                  `Median latency`,
                  ` `,
                  n.assignmentLatencyMedianSeconds,
                  `s`,
              ],
          })),
          (t[43] = n.assignmentLatencyMedianSeconds),
          (t[44] = A));
    let j;
    t[45] !== k || t[46] !== A
        ? ((j = (0, u.jsxs)(l, {
              children: [O, (0, u.jsxs)(c, { children: [k, A] })],
          })),
          (t[45] = k),
          (t[46] = A),
          (t[47] = j))
        : (j = t[47]);
    let M;
    t[48] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, u.jsxs)(s, {
              className: `flex flex-row items-center justify-between pb-2`,
              children: [
                  (0, u.jsx)(o, {
                      className: `text-sm font-medium text-muted-foreground`,
                      children: `Workers Online`,
                  }),
                  (0, u.jsx)(ae, {
                      className: `h-4 w-4 text-muted-foreground`,
                  }),
              ],
          })),
          (t[48] = M))
        : (M = t[48]);
    let N;
    t[49] === n.workersOnlineCount
        ? (N = t[50])
        : ((N = (0, u.jsx)(`div`, {
              className: `text-2xl font-semibold text-foreground tabular-nums`,
              children: n.workersOnlineCount,
          })),
          (t[49] = n.workersOnlineCount),
          (t[50] = N));
    let P;
    t[51] !== n.workersBusyCount || t[52] !== n.workersIdleCount
        ? ((P = (0, u.jsxs)(`p`, {
              className: `mt-1 text-xs text-muted-foreground tabular-nums`,
              children: [
                  n.workersIdleCount,
                  ` idle,`,
                  ` `,
                  n.workersBusyCount,
                  ` busy`,
              ],
          })),
          (t[51] = n.workersBusyCount),
          (t[52] = n.workersIdleCount),
          (t[53] = P))
        : (P = t[53]);
    let F;
    t[54] !== N || t[55] !== P
        ? ((F = (0, u.jsxs)(l, {
              children: [M, (0, u.jsxs)(c, { children: [N, P] })],
          })),
          (t[54] = N),
          (t[55] = P),
          (t[56] = F))
        : (F = t[56]);
    let I;
    t[57] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = (0, u.jsxs)(s, {
              className: `flex flex-row items-center justify-between pb-2`,
              children: [
                  (0, u.jsx)(o, {
                      className: `text-sm font-medium text-muted-foreground`,
                      children: `Open Issues`,
                  }),
                  (0, u.jsx)(oe, {
                      className: `h-4 w-4 text-muted-foreground`,
                  }),
              ],
          })),
          (t[57] = I))
        : (I = t[57]);
    let L;
    t[58] === n.openComplaintsCount
        ? (L = t[59])
        : ((L = (0, u.jsx)(`div`, {
              className: `text-2xl font-semibold text-foreground tabular-nums`,
              children: n.openComplaintsCount,
          })),
          (t[58] = n.openComplaintsCount),
          (t[59] = L));
    let R;
    t[60] === n.openContactsCount
        ? (R = t[61])
        : ((R = (0, u.jsxs)(`p`, {
              className: `mt-1 text-xs text-muted-foreground tabular-nums`,
              children: [n.openContactsCount, ` unread contacts`],
          })),
          (t[60] = n.openContactsCount),
          (t[61] = R));
    let z;
    t[62] !== L || t[63] !== R
        ? ((z = (0, u.jsxs)(l, {
              children: [I, (0, u.jsxs)(c, { children: [L, R] })],
          })),
          (t[62] = L),
          (t[63] = R),
          (t[64] = z))
        : (z = t[64]);
    let B;
    t[65] !== D || t[66] !== j || t[67] !== F || t[68] !== z
        ? ((B = (0, u.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`,
              children: [D, j, F, z],
          })),
          (t[65] = D),
          (t[66] = j),
          (t[67] = F),
          (t[68] = z),
          (t[69] = B))
        : (B = t[69]);
    let V;
    t[70] === ve
        ? (V = t[71])
        : ((V = (0, u.jsx)(pe, { data: ve })), (t[70] = ve), (t[71] = V));
    let H;
    t[72] !== n.workersBusyCount ||
    t[73] !== n.workersIdleCount ||
    t[74] !== n.workersOnlineCount
        ? ((H = (0, u.jsx)(me, {
              online: n.workersOnlineCount,
              idle: n.workersIdleCount,
              busy: n.workersBusyCount,
          })),
          (t[72] = n.workersBusyCount),
          (t[73] = n.workersIdleCount),
          (t[74] = n.workersOnlineCount),
          (t[75] = H))
        : (H = t[75]);
    let U;
    t[76] !== V || t[77] !== H
        ? ((U = (0, u.jsxs)(`div`, {
              className: `grid gap-6 lg:grid-cols-2`,
              children: [V, H],
          })),
          (t[76] = V),
          (t[77] = H),
          (t[78] = U))
        : (U = t[78]);
    let Se;
    t[79] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Se = (0, u.jsxs)(s, {
              children: [
                  (0, u.jsxs)(o, {
                      className: `flex items-center gap-2 text-base`,
                      children: [
                          (0, u.jsx)(ue, {
                              className: `h-4 w-4 text-muted-foreground`,
                          }),
                          `Recent Contact Submissions`,
                      ],
                  }),
                  (0, u.jsx)(fe, {
                      children: `Latest customer and partner inquiries.`,
                  }),
              ],
          })),
          (t[79] = Se))
        : (Se = t[79]);
    let W;
    t[80] === i
        ? (W = t[81])
        : ((W =
              i.length === 0
                  ? (0, u.jsx)(`p`, {
                        className: `py-4 text-sm text-muted-foreground`,
                        children: `No contact submissions yet.`,
                    })
                  : i.map(_e)),
          (t[80] = i),
          (t[81] = W));
    let G;
    t[82] === W
        ? (G = t[83])
        : ((G = (0, u.jsxs)(l, {
              className: `lg:col-span-7`,
              children: [
                  Se,
                  (0, u.jsx)(c, {
                      className: `divide-y divide-border`,
                      children: W,
                  }),
              ],
          })),
          (t[82] = W),
          (t[83] = G));
    let Ce;
    t[84] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ce = (0, u.jsxs)(s, {
              children: [
                  (0, u.jsxs)(o, {
                      className: `flex items-center gap-2 text-base`,
                      children: [
                          (0, u.jsx)(he, {
                              className: `h-4 w-4 text-muted-foreground`,
                          }),
                          `Platform Directory`,
                      ],
                  }),
                  (0, u.jsx)(fe, {
                      children: `Active accounts and published content.`,
                  }),
              ],
          })),
          (t[84] = Ce))
        : (Ce = t[84]);
    let we;
    t[85] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((we = (0, u.jsx)(`span`, {
              className: `text-muted-foreground`,
              children: `Customers`,
          })),
          (t[85] = we))
        : (we = t[85]);
    let K;
    t[86] === n.customerCount
        ? (K = t[87])
        : ((K = (0, u.jsxs)(`div`, {
              className: `flex justify-between py-2.5 first:pt-0`,
              children: [
                  we,
                  (0, u.jsx)(`span`, {
                      className: `font-medium text-foreground tabular-nums`,
                      children: n.customerCount,
                  }),
              ],
          })),
          (t[86] = n.customerCount),
          (t[87] = K));
    let Te;
    t[88] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Te = (0, u.jsx)(`span`, {
              className: `text-muted-foreground`,
              children: `Workers`,
          })),
          (t[88] = Te))
        : (Te = t[88]);
    let q;
    t[89] === n.workerCount
        ? (q = t[90])
        : ((q = (0, u.jsxs)(`div`, {
              className: `flex justify-between py-2.5`,
              children: [
                  Te,
                  (0, u.jsx)(`span`, {
                      className: `font-medium text-foreground tabular-nums`,
                      children: n.workerCount,
                  }),
              ],
          })),
          (t[89] = n.workerCount),
          (t[90] = q));
    let Ee;
    t[91] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ee = (0, u.jsx)(`span`, {
              className: `text-muted-foreground`,
              children: `Staff & Admins`,
          })),
          (t[91] = Ee))
        : (Ee = t[91]);
    let J;
    t[92] === n.staffCount
        ? (J = t[93])
        : ((J = (0, u.jsxs)(`div`, {
              className: `flex justify-between py-2.5`,
              children: [
                  Ee,
                  (0, u.jsx)(`span`, {
                      className: `font-medium text-foreground tabular-nums`,
                      children: n.staffCount,
                  }),
              ],
          })),
          (t[92] = n.staffCount),
          (t[93] = J));
    let De;
    t[94] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((De = (0, u.jsx)(`span`, {
              className: `text-muted-foreground`,
              children: `Published FAQs`,
          })),
          (t[94] = De))
        : (De = t[94]);
    let Y;
    t[95] === n.publishedFaqsCount
        ? (Y = t[96])
        : ((Y = (0, u.jsxs)(`div`, {
              className: `flex justify-between py-2.5 last:pb-0`,
              children: [
                  De,
                  (0, u.jsx)(`span`, {
                      className: `font-medium text-foreground tabular-nums`,
                      children: n.publishedFaqsCount,
                  }),
              ],
          })),
          (t[95] = n.publishedFaqsCount),
          (t[96] = Y));
    let X;
    t[97] !== K || t[98] !== q || t[99] !== J || t[100] !== Y
        ? ((X = (0, u.jsxs)(l, {
              className: `lg:col-span-5`,
              children: [
                  Ce,
                  (0, u.jsxs)(c, {
                      className: `divide-y divide-border text-sm`,
                      children: [K, q, J, Y],
                  }),
              ],
          })),
          (t[97] = K),
          (t[98] = q),
          (t[99] = J),
          (t[100] = Y),
          (t[101] = X))
        : (X = t[101]);
    let Z;
    t[102] !== G || t[103] !== X
        ? ((Z = (0, u.jsxs)(`div`, {
              className: `grid gap-6 lg:grid-cols-12`,
              children: [G, X],
          })),
          (t[102] = G),
          (t[103] = X),
          (t[104] = Z))
        : (Z = t[104]);
    let Q;
    t[105] !== _ || t[106] !== w || t[107] !== B || t[108] !== U || t[109] !== Z
        ? ((Q = (0, u.jsxs)(`div`, { className: _, children: [w, B, U, Z] })),
          (t[105] = _),
          (t[106] = w),
          (t[107] = B),
          (t[108] = U),
          (t[109] = Z),
          (t[110] = Q))
        : (Q = t[110]);
    let $;
    return (
        t[111] !== v || t[112] !== Q
            ? (($ = (0, u.jsxs)(u.Fragment, { children: [v, Q] })),
              (t[111] = v),
              (t[112] = Q),
              (t[113] = $))
            : ($ = t[113]),
        $
    );
}
function _e(e) {
    return (0, u.jsxs)(
        `div`,
        {
            className: `flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0`,
            children: [
                (0, u.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [
                        (0, u.jsx)(`p`, {
                            className: `truncate text-sm font-medium text-foreground`,
                            children: e.subject,
                        }),
                        (0, u.jsxs)(`p`, {
                            className: `truncate text-xs text-muted-foreground tabular-nums`,
                            children: [e.name, ` — `, e.created_at],
                        }),
                    ],
                }),
                (0, u.jsx)(a, { variant: `secondary`, children: e.status }),
            ],
        },
        e.id,
    );
}
d.layout = { breadcrumbs: [{ title: `Dashboard`, href: i() }] };
export { d as default };
