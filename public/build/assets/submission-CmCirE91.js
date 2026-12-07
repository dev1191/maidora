import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i } from './dist-BbC2gxNI.js';
import { t as a } from './mail-DPlFtxvN.js';
import { t as o } from './createLucideIcon-i3ETMZdy.js';
import { Mn as s, p as c } from './app-vZQhOQgb.js';
import { t as l } from './status-badge-Cl7L3ahM.js';
import { t as u } from './app-button-DAWzg1RC.js';
import { a as d, i as f, n as p, r as m, t as h } from './card-yu7HIpAT.js';
var g = o(`Phone`, [
        [
            `path`,
            {
                d: `M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z`,
                key: `foiqr5`,
            },
        ],
    ]),
    _ = t(),
    v = e(n(), 1),
    y = r(),
    b = [`in_review`, `resolved`, `archived`];
function x(e) {
    let t = (0, _.c)(26),
        { submissions: n } = e,
        [r, i] = (0, v.useState)(`all`),
        a;
    if (t[0] !== n) {
        a = new Set();
        for (let e of n) a.add(e.status);
        ((t[0] = n), (t[1] = a));
    } else a = t[1];
    let o;
    t[2] === a ? (o = t[3]) : ((o = Array.from(a)), (t[2] = a), (t[3] = o));
    let s = o,
        c;
    bb0: {
        if (r === `all`) {
            c = n;
            break bb0;
        }
        let e;
        if (t[4] !== r || t[5] !== n) {
            let i;
            (t[7] === r
                ? (i = t[8])
                : ((i = (e) => e.status === r), (t[7] = r), (t[8] = i)),
                (e = n.filter(i)),
                (t[4] = r),
                (t[5] = n),
                (t[6] = e));
        } else e = t[6];
        c = e;
    }
    let l = c,
        g;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (0, y.jsx)(d, { children: `Contact Submissions` })), (t[9] = g))
        : (g = t[9]);
    let b;
    t[10] !== l.length || t[11] !== n.length
        ? ((b = (0, y.jsxs)(`div`, {
              children: [
                  g,
                  (0, y.jsxs)(m, {
                      className: `tabular-nums`,
                      children: [
                          l.length,
                          ` of `,
                          n.length,
                          ` `,
                          `inquiries shown`,
                      ],
                  }),
              ],
          })),
          (t[10] = l.length),
          (t[11] = n.length),
          (t[12] = b))
        : (b = t[12]);
    let x;
    t[13] !== s || t[14] !== r
        ? ((x =
              s.length > 0 &&
              (0, y.jsxs)(`div`, {
                  className: `flex flex-wrap gap-1.5`,
                  children: [
                      (0, y.jsx)(u, {
                          type: `button`,
                          size: `sm`,
                          variant: r === `all` ? `default` : `outline`,
                          onClick: () => i(`all`),
                          className: `h-8`,
                          children: `All`,
                      }),
                      s.map((e) =>
                          (0, y.jsx)(
                              u,
                              {
                                  type: `button`,
                                  size: `sm`,
                                  variant: r === e ? `default` : `outline`,
                                  onClick: () => i(e),
                                  className: `h-8 capitalize`,
                                  children: e.replace(/_/g, ` `),
                              },
                              e,
                          ),
                      ),
                  ],
              })),
          (t[13] = s),
          (t[14] = r),
          (t[15] = x))
        : (x = t[15]);
    let C;
    t[16] !== b || t[17] !== x
        ? ((C = (0, y.jsxs)(f, {
              className: `flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between`,
              children: [b, x],
          })),
          (t[16] = b),
          (t[17] = x),
          (t[18] = C))
        : (C = t[18]);
    let w;
    t[19] === l
        ? (w = t[20])
        : ((w =
              l.length === 0
                  ? (0, y.jsx)(`div`, {
                        className: `py-10 text-center text-sm text-muted-foreground`,
                        children: `No contact submissions yet.`,
                    })
                  : l.map(S)),
          (t[19] = l),
          (t[20] = w));
    let T;
    t[21] === w
        ? (T = t[22])
        : ((T = (0, y.jsx)(p, {
              className: `divide-y divide-border`,
              children: w,
          })),
          (t[21] = w),
          (t[22] = T));
    let E;
    return (
        t[23] !== C || t[24] !== T
            ? ((E = (0, y.jsxs)(h, { children: [C, T] })),
              (t[23] = C),
              (t[24] = T),
              (t[25] = E))
            : (E = t[25]),
        E
    );
}
function S(e) {
    return (0, y.jsxs)(
        `div`,
        {
            className: `flex flex-col justify-between gap-4 py-4 first:pt-2 last:pb-0 lg:flex-row lg:items-start`,
            children: [
                (0, y.jsxs)(`div`, {
                    className: `min-w-0 space-y-2`,
                    children: [
                        (0, y.jsxs)(`div`, {
                            className: `flex flex-wrap items-center gap-2`,
                            children: [
                                (0, y.jsx)(`span`, {
                                    className: `font-semibold text-foreground`,
                                    children: e.subject,
                                }),
                                (0, y.jsx)(l, { status: e.status }),
                                (0, y.jsx)(`span`, {
                                    className: `font-mono text-xs text-muted-foreground tabular-nums`,
                                    children: e.created_at,
                                }),
                            ],
                        }),
                        (0, y.jsxs)(`div`, {
                            className: `flex flex-wrap items-center gap-4 text-xs text-muted-foreground`,
                            children: [
                                (0, y.jsxs)(`span`, {
                                    className: `inline-flex items-center gap-1.5`,
                                    children: [
                                        (0, y.jsx)(s, {
                                            className: `size-3.5`,
                                        }),
                                        e.name,
                                    ],
                                }),
                                e.email
                                    ? (0, y.jsxs)(`span`, {
                                          className: `inline-flex items-center gap-1.5`,
                                          children: [
                                              (0, y.jsx)(a, {
                                                  className: `size-3.5`,
                                              }),
                                              e.email,
                                          ],
                                      })
                                    : e.phone
                                      ? (0, y.jsxs)(`span`, {
                                            className: `inline-flex items-center gap-1.5 tabular-nums`,
                                            children: [
                                                (0, y.jsx)(g, {
                                                    className: `size-3.5`,
                                                }),
                                                e.phone,
                                            ],
                                        })
                                      : (0, y.jsx)(`span`, {
                                            children: `No contact`,
                                        }),
                            ],
                        }),
                        (0, y.jsx)(`p`, {
                            className: `text-sm leading-relaxed text-muted-foreground`,
                            children: e.message,
                        }),
                    ],
                }),
                (0, y.jsx)(`div`, {
                    className: `flex shrink-0 flex-wrap gap-1.5`,
                    children: b.map((t) =>
                        (0, y.jsx)(
                            u,
                            {
                                type: `button`,
                                size: `sm`,
                                variant:
                                    e.status === t ? `secondary` : `outline`,
                                disabled: e.status === t,
                                onClick: () =>
                                    i.patch(
                                        c.url(e.id),
                                        { status: t },
                                        { preserveScroll: !0 },
                                    ),
                                className: `h-8 capitalize`,
                                children: t.replace(/_/g, ` `),
                            },
                            t,
                        ),
                    ),
                }),
            ],
        },
        e.id,
    );
}
export { x as SubmissionsPartial };
