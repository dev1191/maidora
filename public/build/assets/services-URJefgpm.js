import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n, r } from './dist-BbC2gxNI.js';
import { t as i } from './createLucideIcon-i3ETMZdy.js';
import { t as a } from './clock-CBrVRhHk.js';
import { t as o } from './sparkles-BrAjKbFm.js';
import { n as s, r as c } from './app-vZQhOQgb.js';
import { t as l } from './button-CA1PmE-k.js';
import { n as u } from './services-BdSs7I0t.js';
var d = i(`Bath`, [
        [`path`, { d: `M10 4 8 6`, key: `1rru8s` }],
        [`path`, { d: `M17 19v2`, key: `ts1sot` }],
        [`path`, { d: `M2 12h20`, key: `9i4pu4` }],
        [`path`, { d: `M7 19v2`, key: `12npes` }],
        [
            `path`,
            {
                d: `M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5`,
                key: `14ym8i`,
            },
        ],
    ]),
    f = i(`House`, [
        [
            `path`,
            { d: `M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`, key: `5wwlr5` },
        ],
        [
            `path`,
            {
                d: `M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,
                key: `1d0kgt`,
            },
        ],
    ]),
    p = i(`Shirt`, [
        [
            `path`,
            {
                d: `M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z`,
                key: `1wgbhj`,
            },
        ],
    ]),
    m = i(`Sofa`, [
        [
            `path`,
            { d: `M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3`, key: `1dgpiv` },
        ],
        [
            `path`,
            {
                d: `M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z`,
                key: `xacw8m`,
            },
        ],
        [`path`, { d: `M4 18v2`, key: `jwo5n2` }],
        [`path`, { d: `M20 18v2`, key: `1ar1qi` }],
        [`path`, { d: `M12 4v9`, key: `oqhhn3` }],
    ]),
    h = i(`UtensilsCrossed`, [
        [
            `path`,
            {
                d: `m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8`,
                key: `n7qcjb`,
            },
        ],
        [
            `path`,
            {
                d: `M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7`,
                key: `d0u48b`,
            },
        ],
        [`path`, { d: `m2.1 21.8 6.4-6.3`, key: `yn04lh` }],
        [`path`, { d: `m19 5-7 7`, key: `194lzd` }],
    ]),
    g = e(),
    _ = t();
function v(e) {
    return e.includes(`kitchen`)
        ? `/images/kitchen-care.jpg`
        : e.includes(`bath`)
          ? `/images/bathroom-care.jpg`
          : e.includes(`home`)
            ? `/images/hero-home-care.jpg`
            : null;
}
function y(e) {
    let t = (0, g.c)(6),
        { slug: n, name: r } = e,
        i = `${n} ${r}`.toLowerCase();
    if (i.includes(`kitchen`) || i.includes(`dish`)) {
        let e;
        return (
            t[0] === Symbol.for(`react.memo_cache_sentinel`)
                ? ((e = (0, _.jsx)(h, {
                      className: `size-5 shrink-0 text-primary`,
                  })),
                  (t[0] = e))
                : (e = t[0]),
            e
        );
    }
    if (i.includes(`bath`) || i.includes(`washroom`)) {
        let e;
        return (
            t[1] === Symbol.for(`react.memo_cache_sentinel`)
                ? ((e = (0, _.jsx)(d, {
                      className: `size-5 shrink-0 text-primary`,
                  })),
                  (t[1] = e))
                : (e = t[1]),
            e
        );
    }
    if (i.includes(`sofa`) || i.includes(`living`) || i.includes(`carpet`)) {
        let e;
        return (
            t[2] === Symbol.for(`react.memo_cache_sentinel`)
                ? ((e = (0, _.jsx)(m, {
                      className: `size-5 shrink-0 text-primary`,
                  })),
                  (t[2] = e))
                : (e = t[2]),
            e
        );
    }
    if (i.includes(`laundry`) || i.includes(`iron`)) {
        let e;
        return (
            t[3] === Symbol.for(`react.memo_cache_sentinel`)
                ? ((e = (0, _.jsx)(p, {
                      className: `size-5 shrink-0 text-primary`,
                  })),
                  (t[3] = e))
                : (e = t[3]),
            e
        );
    }
    if (i.includes(`deep`) || i.includes(`express`) || i.includes(`clean`)) {
        let e;
        return (
            t[4] === Symbol.for(`react.memo_cache_sentinel`)
                ? ((e = (0, _.jsx)(o, {
                      className: `size-5 shrink-0 text-primary`,
                  })),
                  (t[4] = e))
                : (e = t[4]),
            e
        );
    }
    let a;
    return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((a = (0, _.jsx)(f, {
                  className: `size-5 shrink-0 text-primary`,
              })),
              (t[5] = a))
            : (a = t[5]),
        a
    );
}
function b(e) {
    let t = (0, g.c)(17),
        { services: i } = e,
        a;
    t[0] === i
        ? (a = t[1])
        : ((a = i === void 0 ? [] : i), (t[0] = i), (t[1] = a));
    let o = a,
        u;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = (0, _.jsx)(n, { title: `Services` })), (t[2] = u))
        : (u = t[2]);
    let d;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = { '--i': 0 }), (t[3] = d))
        : (d = t[3]);
    let f;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = (0, _.jsx)(`h1`, {
              className: `hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground`,
              style: d,
              children: `Focused home care packages`,
          })),
          (t[4] = f))
        : (f = t[4]);
    let p;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = { '--i': 1 }), (t[5] = p))
        : (p = t[5]);
    let m;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((m = (0, _.jsx)(`p`, {
              className: `hm-enter max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg`,
              style: p,
              children: `Every service includes clear scope, transparent duration, and upfront pricing calculated for your service zone in the mobile app.`,
          })),
          (t[6] = m))
        : (m = t[6]);
    let h;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = { '--i': 2 }), (t[7] = h))
        : (h = t[7]);
    let v;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = (0, _.jsxs)(`div`, {
              className: `space-y-5 lg:col-span-7`,
              children: [
                  f,
                  m,
                  (0, _.jsx)(`div`, {
                      className: `hm-enter`,
                      style: h,
                      children: (0, _.jsx)(s, { className: `pt-1` }),
                  }),
              ],
          })),
          (t[8] = v))
        : (v = t[8]);
    let y;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = { '--i': 2 }), (t[9] = y))
        : (y = t[9]);
    let b;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((b = (0, _.jsx)(`section`, {
              className: `border-b border-border bg-secondary/50 py-12 sm:py-16`,
              children: (0, _.jsxs)(`div`, {
                  className: `mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-12`,
                  children: [
                      v,
                      (0, _.jsx)(`figure`, {
                          className: `hm-enter lg:col-span-5`,
                          style: y,
                          children: (0, _.jsx)(`div`, {
                              'data-photo-slot': `services-hero`,
                              className: `aspect-[16/10] w-full shadow-xs`,
                              children: (0, _.jsx)(`img`, {
                                  src: `/images/kitchen-care.jpg`,
                                  alt: `Spotless modern kitchen countertop and folded towels`,
                              }),
                          }),
                      }),
                  ],
              }),
          })),
          (t[10] = b))
        : (b = t[10]);
    let S;
    t[11] === o
        ? (S = t[12])
        : ((S =
              o.length === 0
                  ? (0, _.jsx)(`div`, {
                        className: `rounded-[12px] border border-border bg-secondary/40 p-10 text-center text-sm text-muted-foreground`,
                        children: `Services are being updated. Please check back shortly.`,
                    })
                  : (0, _.jsx)(`div`, {
                        className: `grid gap-8 md:grid-cols-3`,
                        children: o.map(x),
                    })),
          (t[11] = o),
          (t[12] = S));
    let C;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, _.jsx)(`p`, {
              className: `text-sm text-muted-foreground sm:text-base`,
              children: `Need custom commercial or launch-zone information?`,
          })),
          (t[13] = C))
        : (C = t[13]);
    let w;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, _.jsxs)(`div`, {
              className: `flex flex-col gap-5 rounded-[12px] border border-border bg-secondary/40 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8`,
              children: [
                  C,
                  (0, _.jsx)(l, {
                      asChild: !0,
                      className: `h-11 shrink-0 rounded-[10px] px-6 text-sm font-semibold`,
                      children: (0, _.jsx)(r, {
                          href: c(),
                          children: `Ask Our Team`,
                      }),
                  }),
              ],
          })),
          (t[14] = w))
        : (w = t[14]);
    let T;
    return (
        t[15] === S
            ? (T = t[16])
            : ((T = (0, _.jsxs)(_.Fragment, {
                  children: [
                      u,
                      b,
                      (0, _.jsxs)(`div`, {
                          className: `mx-auto max-w-[1440px] space-y-14 px-4 py-14 sm:px-6 lg:px-12 lg:py-20`,
                          children: [S, w],
                      }),
                  ],
              })),
              (t[15] = S),
              (t[16] = T)),
        T
    );
}
function x(e, t) {
    let n = e.image_url ?? v(e.slug);
    return (0, _.jsxs)(
        `div`,
        {
            'data-reveal': ``,
            style: { '--i': t },
            className: `flex flex-col justify-between overflow-hidden rounded-[12px] border border-border bg-background`,
            children: [
                (0, _.jsxs)(`div`, {
                    children: [
                        n &&
                            (0, _.jsx)(`div`, {
                                'data-photo-slot': `service-${e.slug}`,
                                className: `aspect-[16/10] w-full rounded-none outline-none`,
                                children: (0, _.jsx)(`img`, {
                                    src: n,
                                    alt: e.name,
                                }),
                            }),
                        (0, _.jsxs)(`div`, {
                            className: `space-y-3 p-6`,
                            children: [
                                (0, _.jsxs)(`div`, {
                                    className: `flex flex-wrap items-center justify-between gap-2`,
                                    children: [
                                        (0, _.jsxs)(`span`, {
                                            className: `num inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary`,
                                            children: [
                                                (0, _.jsx)(a, {
                                                    className: `size-3.5`,
                                                }),
                                                e.default_duration_minutes,
                                                ` `,
                                                `mins`,
                                            ],
                                        }),
                                        e.category_name &&
                                            (0, _.jsx)(`span`, {
                                                className: `text-xs font-medium text-muted-foreground`,
                                                children: e.category_name,
                                            }),
                                    ],
                                }),
                                (0, _.jsxs)(`div`, {
                                    className: `flex items-center gap-2.5`,
                                    children: [
                                        (0, _.jsx)(y, {
                                            slug: e.slug,
                                            name: e.name,
                                        }),
                                        (0, _.jsx)(`h2`, {
                                            className: `text-xl font-bold text-foreground`,
                                            children: e.name,
                                        }),
                                    ],
                                }),
                                e.description &&
                                    (0, _.jsx)(`p`, {
                                        className: `text-sm leading-relaxed text-muted-foreground`,
                                        children: e.description,
                                    }),
                            ],
                        }),
                    ],
                }),
                (0, _.jsxs)(`div`, {
                    className: `flex items-center justify-between border-t border-border px-6 py-4`,
                    children: [
                        (0, _.jsx)(`span`, {
                            className: `num text-sm font-semibold text-foreground`,
                            children:
                                e.starting_price === null
                                    ? `App quote`
                                    : `From ${e.currency} ${e.starting_price}`,
                        }),
                        (0, _.jsx)(l, {
                            asChild: !0,
                            variant: `outline`,
                            className: `h-9 rounded-[10px] px-4 text-xs font-semibold`,
                            children: (0, _.jsx)(r, {
                                href: u(e.slug),
                                children: `View package`,
                            }),
                        }),
                    ],
                }),
            ],
        },
        e.id,
    );
}
export { b as default };
