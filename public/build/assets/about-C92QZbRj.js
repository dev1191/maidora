import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { c as n, n as r } from './dist-BbC2gxNI.js';
var i = e(),
    a = t();
function o() {
    let e = (0, i.c)(16),
        { name: t, tagline: o } = n().props,
        s;
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((s = (0, a.jsx)(r, { title: `About Us` })), (e[0] = s))
        : (s = e[0]);
    let c;
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((c = { '--i': 0 }), (e[1] = c))
        : (c = e[1]);
    let l;
    e[2] === o
        ? (l = e[3])
        : ((l = (0, a.jsx)(`h1`, {
              className: `hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground`,
              style: c,
              children: o,
          })),
          (e[2] = o),
          (e[3] = l));
    let u;
    e[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = { '--i': 1 }), (e[4] = u))
        : (u = e[4]);
    let d;
    e[5] === t
        ? (d = e[6])
        : ((d = (0, a.jsxs)(`p`, {
              className: `hm-enter max-w-[58ch] text-base leading-relaxed text-muted-foreground sm:text-lg`,
              style: u,
              children: [
                  t,
                  ` is a managed home cleaning platform designed for dependable quality, safety, and transparent pricing. Rather than leaving households to negotiate in an unstructured marketplace, we manage verification, dispatch, service standards, and support end to end.`,
              ],
          })),
          (e[5] = t),
          (e[6] = d));
    let f;
    e[7] !== l || e[8] !== d
        ? ((f = (0, a.jsxs)(`div`, {
              className: `max-w-3xl space-y-4`,
              children: [l, d],
          })),
          (e[7] = l),
          (e[8] = d),
          (e[9] = f))
        : (f = e[9]);
    let p;
    e[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = { '--i': 0 }), (e[10] = p))
        : (p = e[10]);
    let m;
    e[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((m = (0, a.jsxs)(`div`, {
              'data-reveal': ``,
              style: p,
              className: `space-y-2`,
              children: [
                  (0, a.jsx)(`h2`, {
                      className: `text-xl font-bold text-foreground`,
                      children: `For Households`,
                  }),
                  (0, a.jsx)(`p`, {
                      className: `max-w-[52ch] text-sm leading-relaxed text-muted-foreground sm:text-base`,
                      children: `Book fixed-duration cleaning packages and clear add-ons with confidence. No surprise quotes, reliable arrival windows, and dedicated issue resolution.`,
                  }),
              ],
          })),
          (e[11] = m))
        : (m = e[11]);
    let h;
    e[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = { '--i': 1 }), (e[12] = h))
        : (h = e[12]);
    let g;
    e[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (0, a.jsxs)(`div`, {
              className: `grid gap-8 border-t border-foreground pt-10 md:grid-cols-2`,
              children: [
                  m,
                  (0, a.jsxs)(`div`, {
                      'data-reveal': ``,
                      style: h,
                      className: `space-y-2`,
                      children: [
                          (0, a.jsx)(`h2`, {
                              className: `text-xl font-bold text-foreground`,
                              children: `For Cleaning Professionals`,
                          }),
                          (0, a.jsx)(`p`, {
                              className: `max-w-[52ch] text-sm leading-relaxed text-muted-foreground sm:text-base`,
                              children: `Structured onboarding, predictable schedules, clear daily earnings visibility, and respectful operational support every step of the way.`,
                          }),
                      ],
                  }),
              ],
          })),
          (e[13] = g))
        : (g = e[13]);
    let _;
    return (
        e[14] === f
            ? (_ = e[15])
            : ((_ = (0, a.jsxs)(a.Fragment, {
                  children: [
                      s,
                      (0, a.jsxs)(`div`, {
                          className: `mx-auto max-w-[1440px] space-y-14 px-4 py-14 sm:px-6 lg:px-12 lg:py-20`,
                          children: [f, g],
                      }),
                  ],
              })),
              (e[14] = f),
              (e[15] = _)),
        _
    );
}
export { o as default };
