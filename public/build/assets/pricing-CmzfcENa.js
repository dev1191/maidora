import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n, r } from './dist-BbC2gxNI.js';
import { n as i } from './services-BdSs7I0t.js';
var a = e(),
    o = t();
function s(e) {
    let t = (0, a.c)(14),
        { services: r, addons: i } = e,
        s;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((s = (0, o.jsx)(n, { title: `Pricing` })), (t[0] = s))
        : (s = t[0]);
    let u;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = { '--i': 0 }), (t[1] = u))
        : (u = t[1]);
    let d;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = (0, o.jsx)(`h1`, {
              className: `hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground`,
              style: u,
              children: `Package & Add-on Pricing`,
          })),
          (t[2] = d))
        : (d = t[2]);
    let f;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = { '--i': 1 }), (t[3] = f))
        : (f = t[3]);
    let p;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = (0, o.jsxs)(`div`, {
              className: `max-w-2xl space-y-4`,
              children: [
                  d,
                  (0, o.jsx)(`p`, {
                      className: `hm-enter max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg`,
                      style: f,
                      children: `Base package rates are listed below. Zone adjustments, applicable taxes, and exact totals are shown in full before you confirm any booking.`,
                  }),
              ],
          })),
          (t[4] = p))
        : (p = t[4]);
    let m;
    t[5] === r ? (m = t[6]) : ((m = r.map(l)), (t[5] = r), (t[6] = m));
    let h;
    t[7] === m
        ? (h = t[8])
        : ((h = (0, o.jsx)(`div`, { className: `space-y-10`, children: m })),
          (t[7] = m),
          (t[8] = h));
    let g;
    t[9] === i
        ? (g = t[10])
        : ((g =
              i.length > 0 &&
              (0, o.jsxs)(`div`, {
                  className: `space-y-4 pt-4`,
                  children: [
                      (0, o.jsx)(`h2`, {
                          className: `text-2xl font-bold text-foreground`,
                          children: `Optional Add-ons`,
                      }),
                      (0, o.jsx)(`div`, {
                          className: `ruled`,
                          children: i.map(c),
                      }),
                  ],
              })),
          (t[9] = i),
          (t[10] = g));
    let _;
    return (
        t[11] !== h || t[12] !== g
            ? ((_ = (0, o.jsxs)(o.Fragment, {
                  children: [
                      s,
                      (0, o.jsxs)(`div`, {
                          className: `mx-auto max-w-[1440px] space-y-14 px-4 py-14 sm:px-6 lg:px-12 lg:py-20`,
                          children: [p, h, g],
                      }),
                  ],
              })),
              (t[11] = h),
              (t[12] = g),
              (t[13] = _))
            : (_ = t[13]),
        _
    );
}
function c(e) {
    return (0, o.jsxs)(
        `div`,
        {
            className: `flex flex-wrap items-center justify-between gap-4 py-4 text-sm`,
            children: [
                (0, o.jsxs)(`div`, {
                    className: `flex flex-wrap items-baseline gap-3`,
                    children: [
                        (0, o.jsx)(`span`, {
                            className: `font-semibold text-foreground`,
                            children: e.name,
                        }),
                        (0, o.jsxs)(`span`, {
                            className: `num text-xs text-muted-foreground`,
                            children: [`+`, e.duration_delta_minutes, ` mins`],
                        }),
                    ],
                }),
                (0, o.jsxs)(`span`, {
                    className: `num text-base font-bold text-primary`,
                    children: [`+`, e.currency, ` `, e.price],
                }),
            ],
        },
        e.id,
    );
}
function l(e, t) {
    return (0, o.jsxs)(
        `div`,
        {
            'data-reveal': ``,
            style: { '--i': t },
            className: `space-y-4`,
            children: [
                (0, o.jsxs)(`div`, {
                    className: `flex flex-wrap items-baseline justify-between gap-4`,
                    children: [
                        (0, o.jsx)(`h2`, {
                            className: `text-2xl font-bold text-foreground`,
                            children: e.name,
                        }),
                        (0, o.jsx)(r, {
                            href: i(e.slug),
                            className: `text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary`,
                            children: `View details`,
                        }),
                    ],
                }),
                (0, o.jsx)(`div`, {
                    className: `ruled`,
                    children: e.packages.map(u),
                }),
            ],
        },
        e.id,
    );
}
function u(e) {
    return (0, o.jsxs)(
        `div`,
        {
            className: `flex flex-wrap items-center justify-between gap-4 py-4 text-sm`,
            children: [
                (0, o.jsxs)(`div`, {
                    className: `flex flex-wrap items-baseline gap-3`,
                    children: [
                        (0, o.jsx)(`span`, {
                            className: `font-semibold text-foreground`,
                            children: e.name,
                        }),
                        (0, o.jsxs)(`span`, {
                            className: `num text-xs text-muted-foreground`,
                            children: [e.duration_minutes, ` mins`],
                        }),
                    ],
                }),
                (0, o.jsxs)(`span`, {
                    className: `num text-base font-bold text-primary`,
                    children: [e.currency, ` `, e.base_price],
                }),
            ],
        },
        e.id,
    );
}
export { s as default };
