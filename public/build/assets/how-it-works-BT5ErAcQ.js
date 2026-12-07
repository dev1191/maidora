import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n, r } from './dist-BbC2gxNI.js';
import { t as i } from './button-CA1PmE-k.js';
import { o as a, r as o } from './app-vZQhOQgb.js';
var s = e(),
    c = t(),
    l = [
        {
            step: `01`,
            title: `Choose Service & Address`,
            description: `Verify phone via OTP in the mobile app, pick a service package and any add-ons, and check address zone coverage.`,
        },
        {
            step: `02`,
            title: `Review Upfront Quote`,
            description: `Inspect total duration, price breakdown, and cancellation policy before confirming instant or scheduled booking.`,
        },
        {
            step: `03`,
            title: `Smart Dispatch & Arrival`,
            description: `Nearby eligible, verified professionals receive the offer. Once assigned, track arrival status and confirm start.`,
        },
        {
            step: `04`,
            title: `Completion & Support`,
            description: `Checklist-backed service execution, transparent payment and wallet refunds when needed, and rating/support in one tap.`,
        },
    ];
function u() {
    let e = (0, s.c)(8),
        t;
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, c.jsx)(n, { title: `How It Works` })), (e[0] = t))
        : (t = e[0]);
    let u;
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = { '--i': 0 }), (e[1] = u))
        : (u = e[1]);
    let f;
    e[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = (0, c.jsx)(`h1`, {
              className: `hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground`,
              style: u,
              children: `How Maidora works`,
          })),
          (e[2] = f))
        : (f = e[2]);
    let p;
    e[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = { '--i': 1 }), (e[3] = p))
        : (p = e[3]);
    let m;
    e[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((m = (0, c.jsxs)(`div`, {
              className: `max-w-2xl space-y-4`,
              children: [
                  f,
                  (0, c.jsx)(`p`, {
                      className: `hm-enter max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg`,
                      style: p,
                      children: `Built for quick booking, dependable dispatch, and clear accountability from arrival to completion.`,
                  }),
              ],
          })),
          (e[4] = m))
        : (m = e[4]);
    let h;
    e[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = (0, c.jsx)(`div`, {
              className: `grid gap-8 sm:grid-cols-2 lg:grid-cols-4`,
              children: l.map(d),
          })),
          (e[5] = h))
        : (h = e[5]);
    let g;
    e[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (0, c.jsx)(i, {
              asChild: !0,
              className: `h-11 rounded-[10px] px-6 text-sm font-semibold`,
              children: (0, c.jsx)(r, {
                  href: a(),
                  children: `Browse Services`,
              }),
          })),
          (e[6] = g))
        : (g = e[6]);
    let _;
    return (
        e[7] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((_ = (0, c.jsxs)(c.Fragment, {
                  children: [
                      t,
                      (0, c.jsxs)(`div`, {
                          className: `mx-auto max-w-[1440px] space-y-14 px-4 py-14 sm:px-6 lg:px-12 lg:py-20`,
                          children: [
                              m,
                              h,
                              (0, c.jsxs)(`div`, {
                                  className: `flex flex-wrap items-center gap-3 border-t border-border pt-10`,
                                  children: [
                                      g,
                                      (0, c.jsx)(i, {
                                          asChild: !0,
                                          variant: `outline`,
                                          className: `h-11 rounded-[10px] px-6 text-sm font-semibold`,
                                          children: (0, c.jsx)(r, {
                                              href: o(),
                                              children: `Contact Support`,
                                          }),
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  ],
              })),
              (e[7] = _))
            : (_ = e[7]),
        _
    );
}
function d(e, t) {
    return (0, c.jsxs)(
        `div`,
        {
            'data-reveal': ``,
            style: { '--i': t },
            className: `space-y-3 border-t border-foreground pt-6`,
            children: [
                (0, c.jsx)(`span`, {
                    className: `num block text-3xl font-bold text-primary`,
                    children: e.step,
                }),
                (0, c.jsx)(`h2`, {
                    className: `text-lg font-bold text-foreground`,
                    children: e.title,
                }),
                (0, c.jsx)(`p`, {
                    className: `text-sm leading-relaxed text-muted-foreground`,
                    children: e.description,
                }),
            ],
        },
        e.step,
    );
}
export { u as default };
