import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n, r } from './dist-BbC2gxNI.js';
import { t as i } from './button-CA1PmE-k.js';
import { o as a } from './app-vZQhOQgb.js';
var o = e(),
    s = t();
function c(e) {
    let t = (0, o.c)(28),
        { service: c } = e,
        u;
    t[0] === c.name
        ? (u = t[1])
        : ((u = (0, s.jsx)(n, { title: c.name })), (t[0] = c.name), (t[1] = u));
    let d;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = (0, s.jsx)(r, {
              href: a(),
              className: `inline-block text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary`,
              children: `All Services`,
          })),
          (t[2] = d))
        : (d = t[2]);
    let f;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = { '--i': 0 }), (t[3] = f))
        : (f = t[3]);
    let p;
    t[4] === c.name
        ? (p = t[5])
        : ((p = (0, s.jsx)(`h1`, {
              className: `text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground`,
              children: c.name,
          })),
          (t[4] = c.name),
          (t[5] = p));
    let m;
    t[6] === c.category_name
        ? (m = t[7])
        : ((m =
              c.category_name &&
              (0, s.jsx)(`span`, {
                  className: `inline-flex rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground`,
                  children: c.category_name,
              })),
          (t[6] = c.category_name),
          (t[7] = m));
    let h;
    t[8] !== p || t[9] !== m
        ? ((h = (0, s.jsxs)(`div`, {
              className: `hm-enter flex flex-wrap items-center gap-3`,
              style: f,
              children: [p, m],
          })),
          (t[8] = p),
          (t[9] = m),
          (t[10] = h))
        : (h = t[10]);
    let g;
    t[11] === c.description
        ? (g = t[12])
        : ((g =
              c.description &&
              (0, s.jsx)(`p`, {
                  className: `hm-enter max-w-[56ch] text-base leading-relaxed text-muted-foreground sm:text-lg`,
                  style: { '--i': 1 },
                  children: c.description,
              })),
          (t[11] = c.description),
          (t[12] = g));
    let _;
    t[13] !== h || t[14] !== g
        ? ((_ = (0, s.jsxs)(`div`, {
              className: `max-w-3xl space-y-4`,
              children: [d, h, g],
          })),
          (t[13] = h),
          (t[14] = g),
          (t[15] = _))
        : (_ = t[15]);
    let v;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = (0, s.jsx)(`h2`, {
              className: `text-2xl font-bold text-foreground`,
              children: `Available Packages`,
          })),
          (t[16] = v))
        : (v = t[16]);
    let y;
    t[17] === c.packages
        ? (y = t[18])
        : ((y = c.packages.map(l)), (t[17] = c.packages), (t[18] = y));
    let b;
    t[19] === y
        ? (b = t[20])
        : ((b = (0, s.jsxs)(`div`, {
              className: `space-y-6`,
              children: [
                  v,
                  (0, s.jsx)(`div`, {
                      className: `grid gap-6 md:grid-cols-2`,
                      children: y,
                  }),
              ],
          })),
          (t[19] = y),
          (t[20] = b));
    let x;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = (0, s.jsx)(i, {
              asChild: !0,
              variant: `outline`,
              className: `h-11 rounded-[10px] px-6 text-sm font-semibold`,
              children: (0, s.jsx)(r, {
                  href: a(),
                  children: `Back to Services`,
              }),
          })),
          (t[21] = x))
        : (x = t[21]);
    let S;
    t[22] !== b || t[23] !== _
        ? ((S = (0, s.jsxs)(`div`, {
              className: `mx-auto max-w-[1440px] space-y-12 px-4 py-14 sm:px-6 lg:px-12 lg:py-20`,
              children: [_, b, x],
          })),
          (t[22] = b),
          (t[23] = _),
          (t[24] = S))
        : (S = t[24]);
    let C;
    return (
        t[25] !== u || t[26] !== S
            ? ((C = (0, s.jsxs)(s.Fragment, { children: [u, S] })),
              (t[25] = u),
              (t[26] = S),
              (t[27] = C))
            : (C = t[27]),
        C
    );
}
function l(e, t) {
    return (0, s.jsxs)(
        `div`,
        {
            'data-reveal': ``,
            style: { '--i': t },
            className: `flex flex-col justify-between rounded-[12px] border border-border bg-background p-6`,
            children: [
                (0, s.jsxs)(`div`, {
                    children: [
                        (0, s.jsxs)(`div`, {
                            className: `flex items-start justify-between gap-4 border-b border-border pb-4`,
                            children: [
                                (0, s.jsxs)(`div`, {
                                    children: [
                                        (0, s.jsx)(`h3`, {
                                            className: `text-lg font-semibold text-foreground`,
                                            children: e.name,
                                        }),
                                        (0, s.jsxs)(`p`, {
                                            className: `num mt-1 text-xs text-muted-foreground`,
                                            children: [
                                                e.duration_minutes,
                                                ` minutes`,
                                            ],
                                        }),
                                    ],
                                }),
                                (0, s.jsxs)(`span`, {
                                    className: `num text-xl font-bold text-primary`,
                                    children: [e.currency, ` `, e.base_price],
                                }),
                            ],
                        }),
                        e.description &&
                            (0, s.jsx)(`p`, {
                                className: `mt-4 text-sm leading-relaxed text-muted-foreground`,
                                children: e.description,
                            }),
                    ],
                }),
                e.addons.length > 0 &&
                    (0, s.jsxs)(`div`, {
                        className: `mt-6 border-t border-border pt-4`,
                        children: [
                            (0, s.jsx)(`p`, {
                                className: `text-xs font-semibold text-foreground`,
                                children: `Compatible Add-ons`,
                            }),
                            (0, s.jsx)(`ul`, {
                                className: `mt-2 space-y-2 text-xs text-muted-foreground`,
                                children: e.addons.map(u),
                            }),
                        ],
                    }),
            ],
        },
        e.id,
    );
}
function u(e) {
    return (0, s.jsxs)(
        `li`,
        {
            className: `flex justify-between gap-4`,
            children: [
                (0, s.jsxs)(`span`, {
                    children: [
                        e.name,
                        ` (`,
                        (0, s.jsxs)(`span`, {
                            className: `num`,
                            children: [
                                `+`,
                                e.duration_delta_minutes,
                                ` `,
                                `mins`,
                            ],
                        }),
                        `)`,
                    ],
                }),
                (0, s.jsxs)(`span`, {
                    className: `num font-semibold text-foreground`,
                    children: [`+`, e.currency, ` `, e.price],
                }),
            ],
        },
        e.id,
    );
}
export { c as default };
