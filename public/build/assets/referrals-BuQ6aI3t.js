import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { c as n, l as r, n as i } from './dist-BbC2gxNI.js';
import { t as a } from './createLucideIcon-i3ETMZdy.js';
import { t as o } from './power-CtZIbadb.js';
import { t as s } from './status-badge-Cl7L3ahM.js';
import { t as c } from './app-button-DAWzg1RC.js';
import { lt as l, u, ut as d } from './app-vZQhOQgb.js';
import { a as f, i as p, n as m, t as h } from './card-yu7HIpAT.js';
import { i as g, n as _, r as v, t as y } from './tabs-JYgNGsfg.js';
var b = a(`Award`, [
        [
            `path`,
            {
                d: `m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526`,
                key: `1yiouv`,
            },
        ],
        [`circle`, { cx: `12`, cy: `8`, r: `6`, key: `1vp47v` }],
    ]),
    x = e(),
    S = t();
function C(e) {
    let t = (0, x.c)(32),
        { referralCodes: a, referrals: C } = e,
        { auth: w } = n().props,
        T;
    t[0] === w.permissions
        ? (T = t[1])
        : ((T = w.permissions ?? []), (t[0] = w.permissions), (t[1] = T));
    let E;
    t[2] === T ? (E = t[3]) : ((E = new Set(T)), (t[2] = T), (t[3] = E));
    let D = E,
        O;
    t[4] === w.roles
        ? (O = t[5])
        : ((O = w.roles ?? []), (t[4] = w.roles), (t[5] = O));
    let k;
    t[6] === O
        ? (k = t[7])
        : ((k = O.includes(`super_admin`)), (t[6] = O), (t[7] = k));
    let A = k || D.has(`referrals.manage`),
        j;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = (0, S.jsx)(i, { title: `Referrals` })), (t[8] = j))
        : (j = t[8]);
    let M;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, S.jsxs)(`div`, {
              children: [
                  (0, S.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Referrals & Invite Codes`,
                  }),
                  (0, S.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Track customer referral codes, referred signups, and reward payouts.`,
                  }),
              ],
          })),
          (t[9] = M))
        : (M = t[9]);
    let N;
    t[10] === C.length
        ? (N = t[11])
        : ((N = (0, S.jsxs)(u, {
              variant: `secondary`,
              children: [C.length, ` Referrals`],
          })),
          (t[10] = C.length),
          (t[11] = N));
    let P;
    t[12] === a.length
        ? (P = t[13])
        : ((P = (0, S.jsxs)(u, {
              variant: `outline`,
              children: [a.length, ` Codes`],
          })),
          (t[12] = a.length),
          (t[13] = P));
    let F;
    t[14] !== N || t[15] !== P
        ? ((F = (0, S.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
              children: [
                  M,
                  (0, S.jsxs)(`div`, {
                      className: `flex items-center gap-2`,
                      children: [N, P],
                  }),
              ],
          })),
          (t[14] = N),
          (t[15] = P),
          (t[16] = F))
        : (F = t[16]);
    let I;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = (0, S.jsxs)(v, {
              children: [
                  (0, S.jsx)(g, { value: `referrals`, children: `Referrals` }),
                  (0, S.jsx)(g, { value: `codes`, children: `Referral Codes` }),
              ],
          })),
          (t[17] = I))
        : (I = t[17]);
    let L;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, S.jsx)(p, {
              children: (0, S.jsx)(f, { children: `Referral Activity` }),
          })),
          (t[18] = L))
        : (L = t[18]);
    let R;
    t[19] !== A || t[20] !== C
        ? ((R = (0, S.jsx)(_, {
              value: `referrals`,
              children: (0, S.jsxs)(h, {
                  children: [
                      L,
                      (0, S.jsx)(m, {
                          children:
                              C.length === 0
                                  ? (0, S.jsx)(`p`, {
                                        className: `text-sm text-muted-foreground`,
                                        children: `No referrals recorded yet.`,
                                    })
                                  : (0, S.jsx)(`div`, {
                                        className: `space-y-3`,
                                        children: C.map((e) =>
                                            (0, S.jsxs)(
                                                `div`,
                                                {
                                                    className: `flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4`,
                                                    children: [
                                                        (0, S.jsxs)(`div`, {
                                                            className: `space-y-1`,
                                                            children: [
                                                                (0, S.jsxs)(
                                                                    `div`,
                                                                    {
                                                                        className: `flex flex-wrap items-center gap-2`,
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                S.jsx)(
                                                                                    `span`,
                                                                                    {
                                                                                        className: `font-mono text-sm font-semibold`,
                                                                                        children:
                                                                                            e.code,
                                                                                    },
                                                                                ),
                                                                                (0,
                                                                                S.jsx)(
                                                                                    s,
                                                                                    {
                                                                                        status: e.status,
                                                                                    },
                                                                                ),
                                                                                e.booking_number &&
                                                                                    (0,
                                                                                    S.jsxs)(
                                                                                        u,
                                                                                        {
                                                                                            variant: `outline`,
                                                                                            children:
                                                                                                [
                                                                                                    `Booking`,
                                                                                                    ` `,
                                                                                                    e.booking_number,
                                                                                                ],
                                                                                        },
                                                                                    ),
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, S.jsxs)(
                                                                    `p`,
                                                                    {
                                                                        className: `text-sm text-muted-foreground`,
                                                                        children:
                                                                            [
                                                                                `Referrer:`,
                                                                                ` `,
                                                                                (0,
                                                                                S.jsx)(
                                                                                    `span`,
                                                                                    {
                                                                                        className: `font-medium text-foreground`,
                                                                                        children:
                                                                                            e.referrer_name,
                                                                                    },
                                                                                ),
                                                                                ` `,
                                                                                `→ Referred:`,
                                                                                ` `,
                                                                                (0,
                                                                                S.jsx)(
                                                                                    `span`,
                                                                                    {
                                                                                        className: `font-medium text-foreground`,
                                                                                        children:
                                                                                            e.referred_name,
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, S.jsxs)(
                                                                    `p`,
                                                                    {
                                                                        className: `text-xs text-muted-foreground`,
                                                                        children:
                                                                            [
                                                                                `Referrer reward:`,
                                                                                ` `,
                                                                                e.referrer_reward_amount,
                                                                                ` `,
                                                                                `· Referred reward:`,
                                                                                ` `,
                                                                                e.referred_reward_amount,
                                                                            ],
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        A &&
                                                            e.status !==
                                                                `rewarded` &&
                                                            (0, S.jsx)(c, {
                                                                type: `button`,
                                                                size: `sm`,
                                                                variant: `outline`,
                                                                icon: (0,
                                                                S.jsx)(b, {
                                                                    className: `h-3.5 w-3.5`,
                                                                }),
                                                                onClick: () =>
                                                                    r.post(
                                                                        l(e.id)
                                                                            .url,
                                                                        {},
                                                                        {
                                                                            preserveScroll:
                                                                                !0,
                                                                        },
                                                                    ),
                                                                children: `Mark Rewarded`,
                                                            }),
                                                    ],
                                                },
                                                e.id,
                                            ),
                                        ),
                                    }),
                      }),
                  ],
              }),
          })),
          (t[19] = A),
          (t[20] = C),
          (t[21] = R))
        : (R = t[21]);
    let z;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((z = (0, S.jsx)(p, {
              children: (0, S.jsx)(f, { children: `Customer Referral Codes` }),
          })),
          (t[22] = z))
        : (z = t[22]);
    let B;
    t[23] !== A || t[24] !== a
        ? ((B = (0, S.jsx)(_, {
              value: `codes`,
              children: (0, S.jsxs)(h, {
                  children: [
                      z,
                      (0, S.jsx)(m, {
                          children:
                              a.length === 0
                                  ? (0, S.jsx)(`p`, {
                                        className: `text-sm text-muted-foreground`,
                                        children: `No referral codes generated yet.`,
                                    })
                                  : (0, S.jsx)(`div`, {
                                        className: `space-y-3`,
                                        children: a.map((e) =>
                                            (0, S.jsxs)(
                                                `div`,
                                                {
                                                    className: `flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4`,
                                                    children: [
                                                        (0, S.jsxs)(`div`, {
                                                            className: `space-y-1`,
                                                            children: [
                                                                (0, S.jsxs)(
                                                                    `div`,
                                                                    {
                                                                        className: `flex items-center gap-2`,
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                S.jsx)(
                                                                                    `span`,
                                                                                    {
                                                                                        className: `font-mono text-sm font-semibold`,
                                                                                        children:
                                                                                            e.code,
                                                                                    },
                                                                                ),
                                                                                (0,
                                                                                S.jsx)(
                                                                                    s,
                                                                                    {
                                                                                        status: e.is_active
                                                                                            ? `active`
                                                                                            : `inactive`,
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, S.jsxs)(
                                                                    `p`,
                                                                    {
                                                                        className: `text-sm text-muted-foreground`,
                                                                        children:
                                                                            [
                                                                                e.user_name,
                                                                                e.user_email &&
                                                                                    ` (${e.user_email})`,
                                                                                ` · `,
                                                                                e.total_referrals,
                                                                                ` `,
                                                                                `referrals ·`,
                                                                                ` `,
                                                                                e.total_reward_earned,
                                                                                ` `,
                                                                                `earned`,
                                                                            ],
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        A &&
                                                            (0, S.jsx)(c, {
                                                                type: `button`,
                                                                size: `sm`,
                                                                variant: `outline`,
                                                                icon: (0,
                                                                S.jsx)(o, {
                                                                    className: `h-3.5 w-3.5`,
                                                                }),
                                                                onClick: () =>
                                                                    r.patch(
                                                                        d(e.id)
                                                                            .url,
                                                                        {},
                                                                        {
                                                                            preserveScroll:
                                                                                !0,
                                                                        },
                                                                    ),
                                                                children:
                                                                    e.is_active
                                                                        ? `Disable`
                                                                        : `Enable`,
                                                            }),
                                                    ],
                                                },
                                                e.id,
                                            ),
                                        ),
                                    }),
                      }),
                  ],
              }),
          })),
          (t[23] = A),
          (t[24] = a),
          (t[25] = B))
        : (B = t[25]);
    let V;
    t[26] !== R || t[27] !== B
        ? ((V = (0, S.jsxs)(y, {
              defaultValue: `referrals`,
              className: `space-y-4`,
              children: [I, R, B],
          })),
          (t[26] = R),
          (t[27] = B),
          (t[28] = V))
        : (V = t[28]);
    let H;
    return (
        t[29] !== V || t[30] !== F
            ? ((H = (0, S.jsxs)(S.Fragment, {
                  children: [
                      j,
                      (0, S.jsxs)(`div`, {
                          className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [F, V],
                      }),
                  ],
              })),
              (t[29] = V),
              (t[30] = F),
              (t[31] = H))
            : (H = t[31]),
        H
    );
}
export { C as default };
