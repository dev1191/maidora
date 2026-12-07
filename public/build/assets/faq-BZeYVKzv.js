import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n } from './dist-BbC2gxNI.js';
var r = e(),
    i = t();
function a(e) {
    let t = (0, r.c)(7),
        { faqs: a } = e,
        s;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((s = (0, i.jsx)(n, { title: `Frequently Asked Questions` })),
          (t[0] = s))
        : (s = t[0]);
    let c;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((c = { '--i': 0 }), (t[1] = c))
        : (c = t[1]);
    let l;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((l = (0, i.jsx)(`h1`, {
              className: `hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground`,
              style: c,
              children: `Frequently Asked Questions`,
          })),
          (t[2] = l))
        : (l = t[2]);
    let u;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = { '--i': 1 }), (t[3] = u))
        : (u = t[3]);
    let d;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = (0, i.jsxs)(`div`, {
              className: `max-w-2xl space-y-4`,
              children: [
                  l,
                  (0, i.jsx)(`p`, {
                      className: `hm-enter max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg`,
                      style: u,
                      children: `Answers about booking, arrival windows, pricing, and support.`,
                  }),
              ],
          })),
          (t[4] = d))
        : (d = t[4]);
    let f;
    return (
        t[5] === a
            ? (f = t[6])
            : ((f = (0, i.jsxs)(i.Fragment, {
                  children: [
                      s,
                      (0, i.jsxs)(`div`, {
                          className: `mx-auto max-w-[1440px] space-y-12 px-4 py-14 sm:px-6 lg:px-12 lg:py-20`,
                          children: [
                              d,
                              a.length === 0
                                  ? (0, i.jsx)(`div`, {
                                        className: `rounded-[12px] border border-border bg-secondary/40 p-10 text-center text-sm text-muted-foreground`,
                                        children: `FAQs will be published shortly.`,
                                    })
                                  : (0, i.jsx)(`div`, {
                                        className: `ruled`,
                                        children: a.map(o),
                                    }),
                          ],
                      }),
                  ],
              })),
              (t[5] = a),
              (t[6] = f)),
        f
    );
}
function o(e, t) {
    return (0, i.jsxs)(
        `div`,
        {
            'data-reveal': ``,
            style: { '--i': t },
            className: `grid gap-4 py-6 md:grid-cols-12`,
            children: [
                (0, i.jsxs)(`div`, {
                    className: `space-y-2 md:col-span-5`,
                    children: [
                        e.category &&
                            (0, i.jsx)(`span`, {
                                className: `inline-flex rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary`,
                                children: e.category,
                            }),
                        (0, i.jsx)(`h2`, {
                            className: `text-lg font-bold text-foreground`,
                            children: e.question,
                        }),
                    ],
                }),
                (0, i.jsx)(`p`, {
                    className: `max-w-[60ch] text-sm leading-relaxed text-muted-foreground sm:text-base md:col-span-7`,
                    children: e.answer,
                }),
            ],
        },
        e.id,
    );
}
export { a as default };
