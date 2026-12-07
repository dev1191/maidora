import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n, r } from './dist-BbC2gxNI.js';
import { a as i, i as a, n as o, o as s, r as c } from './app-vZQhOQgb.js';
import { t as l } from './button-CA1PmE-k.js';
import { n as u } from './services-BdSs7I0t.js';
var d = e(),
    f = t();
function p(e) {
    return e.includes(`kitchen`)
        ? `/images/kitchen-care.jpg`
        : e.includes(`bath`)
          ? `/images/bathroom-care.jpg`
          : e.includes(`home`)
            ? `/images/hero-home-care.jpg`
            : null;
}
var m = [
        {
            code: `01`,
            title: `Verified Professionals`,
            state: `Vetted`,
            detail: `Identity checks, document review, and service-level approval before onboarding.`,
        },
        {
            code: `02`,
            title: `Instant or Scheduled`,
            state: `Live dispatch`,
            detail: `Request immediate dispatch or reserve a future slot that fits your routine.`,
        },
        {
            code: `03`,
            title: `Upfront Pricing`,
            state: `Fixed scope`,
            detail: `See base package rates, add-ons, and exact totals before confirming.`,
        },
        {
            code: `04`,
            title: `App-First Coordination`,
            state: `OTP & tracking`,
            detail: `OTP login, live worker arrival tracking, and support inside the mobile apps.`,
        },
    ],
    h = [
        {
            num: `01`,
            title: `Choose Service`,
            body: `Pick a package and any add-ons in the mobile app.`,
        },
        {
            num: `02`,
            title: `Upfront Quote`,
            body: `Review total duration and price before confirming.`,
        },
        {
            num: `03`,
            title: `Smart Dispatch`,
            body: `Nearby vetted professionals receive and accept your booking.`,
        },
        {
            num: `04`,
            title: `Care & Support`,
            body: `Checklist-backed execution and transparent payment.`,
        },
    ];
function g(e) {
    let t = (0, d.c)(30),
        { faqs: u, services: p } = e,
        g;
    t[0] === u
        ? (g = t[1])
        : ((g = u === void 0 ? [] : u), (t[0] = u), (t[1] = g));
    let x = g,
        S;
    t[2] === p
        ? (S = t[3])
        : ((S = p === void 0 ? [] : p), (t[2] = p), (t[3] = S));
    let C = S,
        w;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, f.jsx)(n, { title: `Home` })), (t[4] = w))
        : (w = t[4]);
    let T;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = { '--i': 0 }), (t[5] = T))
        : (T = t[5]);
    let E;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, f.jsx)(`h1`, {
              className: `hm-enter text-[clamp(2.5rem,4.4vw,4.25rem)] font-bold text-foreground`,
              style: T,
              children: `Trusted home care, ready when you are.`,
          })),
          (t[6] = E))
        : (E = t[6]);
    let D;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = { '--i': 1 }), (t[7] = D))
        : (D = t[7]);
    let O;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = (0, f.jsx)(`p`, {
              className: `hm-enter max-w-[50ch] text-base leading-relaxed text-muted-foreground sm:text-lg`,
              style: D,
              children: `Vetted cleaning professionals for instant or scheduled home care with upfront pricing.`,
          })),
          (t[8] = O))
        : (O = t[8]);
    let k;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = { '--i': 2 }), (t[9] = k))
        : (k = t[9]);
    let A;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, f.jsx)(l, {
              asChild: !0,
              className: `h-11 rounded-[10px] px-6 text-sm font-semibold`,
              children: (0, f.jsx)(r, {
                  href: s(),
                  children: `Explore Services`,
              }),
          })),
          (t[10] = A))
        : (A = t[10]);
    let j;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = (0, f.jsxs)(`div`, {
              className: `hm-enter flex flex-wrap items-center gap-3 pt-1`,
              style: k,
              children: [
                  A,
                  (0, f.jsx)(l, {
                      asChild: !0,
                      variant: `outline`,
                      className: `h-11 rounded-[10px] bg-background px-6 text-sm font-semibold`,
                      children: (0, f.jsx)(r, {
                          href: i(),
                          children: `How It Works`,
                      }),
                  }),
              ],
          })),
          (t[11] = j))
        : (j = t[11]);
    let M;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, f.jsxs)(`div`, {
              className: `space-y-6 lg:col-span-5`,
              children: [
                  E,
                  O,
                  j,
                  (0, f.jsxs)(`div`, {
                      id: `download-app`,
                      className: `space-y-2.5 pt-2`,
                      children: [
                          (0, f.jsx)(`p`, {
                              className: `text-xs font-medium text-muted-foreground`,
                              children: `Book instantly on our Flutter mobile apps`,
                          }),
                          (0, f.jsx)(o, {}),
                      ],
                  }),
              ],
          })),
          (t[12] = M))
        : (M = t[12]);
    let N;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = { '--i': 2 }), (t[13] = N))
        : (N = t[13]);
    let P;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((P = (0, f.jsx)(`section`, {
              className: `border-b border-border bg-secondary/75 py-10 sm:py-14 lg:py-16`,
              children: (0, f.jsxs)(`div`, {
                  className: `mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-12`,
                  children: [
                      M,
                      (0, f.jsx)(`figure`, {
                          className: `hm-enter lg:col-span-7`,
                          style: N,
                          children: (0, f.jsx)(`div`, {
                              'data-photo-slot': `hero`,
                              className: `aspect-[16/11] w-full shadow-sm`,
                              children: (0, f.jsx)(`img`, {
                                  src: `/images/hero-home-care.jpg`,
                                  alt: `Sunlit modern apartment living and dining room cared for by Maidora`,
                                  fetchPriority: `high`,
                              }),
                          }),
                      }),
                  ],
              }),
          })),
          (t[14] = P))
        : (P = t[14]);
    let F;
    t[15] === C
        ? (F = t[16])
        : ((F =
              C.length > 0 &&
              (0, f.jsx)(`section`, {
                  className: `border-b border-border bg-background py-16 sm:py-20`,
                  children: (0, f.jsxs)(`div`, {
                      className: `mx-auto max-w-[1440px] space-y-10 px-4 sm:px-6 lg:px-12`,
                      children: [
                          (0, f.jsxs)(`div`, {
                              className: `flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between`,
                              children: [
                                  (0, f.jsxs)(`div`, {
                                      className: `space-y-2`,
                                      children: [
                                          (0, f.jsx)(`h2`, {
                                              className: `text-[clamp(2rem,2.6vw,3rem)] font-bold text-foreground`,
                                              children: `Home care packages`,
                                          }),
                                          (0, f.jsx)(`p`, {
                                              className: `max-w-[52ch] text-base text-muted-foreground`,
                                              children: `Fixed-duration cleaning packages with clear scope and upfront pricing.`,
                                          }),
                                      ],
                                  }),
                                  (0, f.jsx)(r, {
                                      href: s(),
                                      className: `text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary`,
                                      children: `View all services`,
                                  }),
                              ],
                          }),
                          (0, f.jsx)(`div`, {
                              className: `grid gap-6 md:grid-cols-3`,
                              children: C.map(b),
                          }),
                      ],
                  }),
              })),
          (t[15] = C),
          (t[16] = F));
    let I;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = (0, f.jsx)(`figure`, {
              className: `lg:col-span-5`,
              children: (0, f.jsx)(`div`, {
                  'data-photo-slot': `standards`,
                  className: `aspect-[4/5] w-full`,
                  children: (0, f.jsx)(`img`, {
                      src: `/images/kitchen-care.jpg`,
                      alt: `Clean modern kitchen countertop and neatly folded towels`,
                  }),
              }),
          })),
          (t[17] = I))
        : (I = t[17]);
    let L;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, f.jsxs)(`div`, {
              className: `space-y-3`,
              children: [
                  (0, f.jsx)(`h2`, {
                      className: `text-[clamp(2rem,2.6vw,3rem)] font-bold text-foreground`,
                      children: `What every visit includes`,
                  }),
                  (0, f.jsx)(`p`, {
                      className: `max-w-[54ch] text-base leading-relaxed text-muted-foreground`,
                      children: `Every booking runs on verified professionals, clear arrival windows, and fixed-scope pricing.`,
                  }),
              ],
          })),
          (t[18] = L))
        : (L = t[18]);
    let R;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (0, f.jsx)(`section`, {
              className: `bg-secondary/35 py-16 sm:py-24 lg:py-28`,
              children: (0, f.jsxs)(`div`, {
                  className: `mx-auto grid max-w-[1440px] items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-12`,
                  children: [
                      I,
                      (0, f.jsxs)(`div`, {
                          className: `space-y-8 lg:col-span-7`,
                          children: [
                              L,
                              (0, f.jsx)(`div`, {
                                  className: `ruled`,
                                  children: m.map(y),
                              }),
                          ],
                      }),
                  ],
              }),
          })),
          (t[19] = R))
        : (R = t[19]);
    let z;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((z = (0, f.jsxs)(`div`, {
              className: `space-y-2`,
              children: [
                  (0, f.jsx)(`h2`, {
                      className: `text-[clamp(2rem,2.6vw,3rem)] font-bold text-foreground`,
                      children: `Simple from booking to completion`,
                  }),
                  (0, f.jsx)(`p`, {
                      className: `max-w-[52ch] text-base text-muted-foreground`,
                      children: `Four structured stages from selecting a package to verified completion.`,
                  }),
              ],
          })),
          (t[20] = z))
        : (z = t[20]);
    let B;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, f.jsxs)(`div`, {
              className: `flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between`,
              children: [
                  z,
                  (0, f.jsx)(r, {
                      href: i(),
                      className: `text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary`,
                      children: `Full process`,
                  }),
              ],
          })),
          (t[21] = B))
        : (B = t[21]);
    let V;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((V = (0, f.jsx)(`section`, {
              className: `border-t border-border bg-background py-16 sm:py-24`,
              children: (0, f.jsxs)(`div`, {
                  className: `mx-auto max-w-[1440px] space-y-12 px-4 sm:px-6 lg:px-12`,
                  children: [
                      B,
                      (0, f.jsx)(`div`, {
                          className: `grid gap-8 sm:grid-cols-2 lg:grid-cols-4`,
                          children: h.map(v),
                      }),
                  ],
              }),
          })),
          (t[22] = V))
        : (V = t[22]);
    let H;
    t[23] === x
        ? (H = t[24])
        : ((H =
              x.length > 0 &&
              (0, f.jsx)(`section`, {
                  className: `border-t border-border bg-secondary/40 py-16 sm:py-24`,
                  children: (0, f.jsxs)(`div`, {
                      className: `mx-auto max-w-[1440px] space-y-10 px-4 sm:px-6 lg:px-12`,
                      children: [
                          (0, f.jsxs)(`div`, {
                              className: `flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between`,
                              children: [
                                  (0, f.jsx)(`h2`, {
                                      className: `text-[clamp(2rem,2.6vw,3rem)] font-bold text-foreground`,
                                      children: `Common questions`,
                                  }),
                                  (0, f.jsx)(r, {
                                      href: a(),
                                      className: `text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary`,
                                      children: `View all questions`,
                                  }),
                              ],
                          }),
                          (0, f.jsx)(`div`, {
                              className: `ruled`,
                              children: x.slice(0, 4).map(_),
                          }),
                      ],
                  }),
              })),
          (t[23] = x),
          (t[24] = H));
    let U;
    t[25] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((U = (0, f.jsxs)(`div`, {
              className: `space-y-2`,
              children: [
                  (0, f.jsx)(`h2`, {
                      className: `text-2xl font-bold text-foreground sm:text-3xl`,
                      children: `Need a custom home care plan?`,
                  }),
                  (0, f.jsx)(`p`, {
                      className: `max-w-[54ch] text-sm leading-relaxed text-muted-foreground sm:text-base`,
                      children: `Reach out to our operations team for service area inquiries, recurring schedules, or partnership questions.`,
                  }),
              ],
          })),
          (t[25] = U))
        : (U = t[25]);
    let W;
    t[26] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((W = (0, f.jsx)(`section`, {
              className: `border-t border-border bg-background py-16 sm:py-20`,
              children: (0, f.jsxs)(`div`, {
                  className: `mx-auto flex max-w-[1440px] flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-12`,
                  children: [
                      U,
                      (0, f.jsx)(l, {
                          asChild: !0,
                          className: `h-11 shrink-0 rounded-[10px] px-6 text-sm font-semibold`,
                          children: (0, f.jsx)(r, {
                              href: c(),
                              children: `Contact Support`,
                          }),
                      }),
                  ],
              }),
          })),
          (t[26] = W))
        : (W = t[26]);
    let G;
    return (
        t[27] !== F || t[28] !== H
            ? ((G = (0, f.jsxs)(f.Fragment, {
                  children: [w, P, F, R, V, H, W],
              })),
              (t[27] = F),
              (t[28] = H),
              (t[29] = G))
            : (G = t[29]),
        G
    );
}
function _(e) {
    return (0, f.jsxs)(
        `div`,
        {
            className: `grid gap-3 py-6 md:grid-cols-12`,
            children: [
                (0, f.jsx)(`h3`, {
                    className: `text-base font-semibold text-foreground md:col-span-5`,
                    children: e.question,
                }),
                (0, f.jsx)(`p`, {
                    className: `text-sm leading-relaxed text-muted-foreground md:col-span-7`,
                    children: e.answer,
                }),
            ],
        },
        e.id,
    );
}
function v(e, t) {
    return (0, f.jsxs)(
        `div`,
        {
            'data-reveal': ``,
            style: { '--i': t },
            className: `space-y-3 border-t border-foreground pt-5`,
            children: [
                (0, f.jsx)(`span`, {
                    className: `num block text-2xl font-bold text-primary`,
                    children: e.num,
                }),
                (0, f.jsx)(`h3`, {
                    className: `text-lg font-semibold text-foreground`,
                    children: e.title,
                }),
                (0, f.jsx)(`p`, {
                    className: `text-sm leading-relaxed text-muted-foreground`,
                    children: e.body,
                }),
            ],
        },
        e.num,
    );
}
function y(e) {
    return (0, f.jsxs)(
        `div`,
        {
            className: `grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline`,
            children: [
                (0, f.jsx)(`span`, {
                    className: `num text-xs font-medium text-muted-foreground sm:col-span-1`,
                    children: e.code,
                }),
                (0, f.jsxs)(`div`, {
                    className: `space-y-1 sm:col-span-8`,
                    children: [
                        (0, f.jsx)(`h3`, {
                            className: `text-lg font-semibold text-foreground`,
                            children: e.title,
                        }),
                        (0, f.jsx)(`p`, {
                            className: `text-sm leading-relaxed text-muted-foreground`,
                            children: e.detail,
                        }),
                    ],
                }),
                (0, f.jsx)(`div`, {
                    className: `sm:col-span-3 sm:text-right`,
                    children: (0, f.jsx)(`span`, {
                        className: `inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary`,
                        children: e.state,
                    }),
                }),
            ],
        },
        e.code,
    );
}
function b(e, t) {
    let n = e.image_url ?? p(e.slug);
    return (0, f.jsxs)(
        r,
        {
            href: u(e.slug),
            'data-reveal': ``,
            style: { '--i': t },
            className: `group flex flex-col justify-between overflow-hidden rounded-[12px] border border-border bg-secondary/45 transition-colors duration-150 hover:border-primary/50 hover:bg-secondary/75`,
            children: [
                (0, f.jsxs)(`div`, {
                    children: [
                        n &&
                            (0, f.jsx)(`div`, {
                                'data-photo-slot': `home-service-${e.slug}`,
                                className: `aspect-[16/10] w-full rounded-none outline-none`,
                                children: (0, f.jsx)(`img`, {
                                    src: n,
                                    alt: e.name,
                                }),
                            }),
                        (0, f.jsxs)(`div`, {
                            className: `space-y-3 p-6`,
                            children: [
                                (0, f.jsxs)(`span`, {
                                    className: `num inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary`,
                                    children: [
                                        e.default_duration_minutes,
                                        ` `,
                                        `mins`,
                                    ],
                                }),
                                (0, f.jsx)(`h3`, {
                                    className: `text-xl font-bold text-foreground group-hover:text-primary`,
                                    children: e.name,
                                }),
                                e.description &&
                                    (0, f.jsx)(`p`, {
                                        className: `text-sm leading-relaxed text-muted-foreground`,
                                        children: e.description,
                                    }),
                            ],
                        }),
                    ],
                }),
                (0, f.jsx)(`span`, {
                    className: `border-t border-border px-6 py-4 text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4`,
                    children: `View package`,
                }),
            ],
        },
        e.id,
    );
}
export { g as default };
