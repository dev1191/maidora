import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { c as n, n as r, t as i } from './dist-BbC2gxNI.js';
import { t as a } from './send-C6Er7wpR.js';
import { n as o } from './wayfinder-Dp7PqxvV.js';
import { t as s } from './app-button-DAWzg1RC.js';
import { t as c } from './app-input-ZmafDdP4.js';
import { t as l } from './input-error-CZqAxwrS.js';
import { t as u } from './label-DpFyToQa.js';
import { t as d } from './phone-input-DaV-2HC6.js';
var f = e(),
    p = (e) => ({ url: p.url(e), method: `post` });
((p.definition = { methods: [`post`], url: `/contact` }),
    (p.url = (e) => p.definition.url + o(e)),
    (p.post = (e) => ({ url: p.url(e), method: `post` })));
var m = (e) => ({ action: p.url(e), method: `post` });
((m.post = (e) => ({ action: p.url(e), method: `post` })), (p.form = m));
var h = t();
function g(e) {
    let t = (0, f.c)(24),
        { supportEmail: a, supportPhone: o } = e,
        { flash: s } = n().props,
        c;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((c = (0, h.jsx)(r, { title: `Contact Us` })), (t[0] = c))
        : (c = t[0]);
    let l;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((l = { '--i': 0 }), (t[1] = l))
        : (l = t[1]);
    let u;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = (0, h.jsx)(`h1`, {
              className: `hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground`,
              style: l,
              children: `Contact our team`,
          })),
          (t[2] = u))
        : (u = t[2]);
    let d;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = { '--i': 1 }), (t[3] = d))
        : (d = t[3]);
    let m;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((m = (0, h.jsx)(`p`, {
              className: `hm-enter max-w-[46ch] text-base leading-relaxed text-muted-foreground`,
              style: d,
              children: `Have questions about service zones, worker onboarding, or support? Send us a message and we will get back to you.`,
          })),
          (t[4] = m))
        : (m = t[4]);
    let g;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = { '--i': 2 }), (t[5] = g))
        : (g = t[5]);
    let v;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = (0, h.jsx)(`span`, {
              className: `font-medium text-muted-foreground`,
              children: `Email`,
          })),
          (t[6] = v))
        : (v = t[6]);
    let y;
    t[7] === a
        ? (y = t[8])
        : ((y = (0, h.jsxs)(`div`, {
              className: `flex items-center justify-between gap-4 py-4`,
              children: [
                  v,
                  (0, h.jsx)(`span`, {
                      className: `font-semibold text-foreground`,
                      children: a,
                  }),
              ],
          })),
          (t[7] = a),
          (t[8] = y));
    let b;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((b = (0, h.jsx)(`span`, {
              className: `font-medium text-muted-foreground`,
              children: `Phone`,
          })),
          (t[9] = b))
        : (b = t[9]);
    let x;
    t[10] === o
        ? (x = t[11])
        : ((x = (0, h.jsxs)(`div`, {
              className: `flex items-center justify-between gap-4 py-4`,
              children: [
                  b,
                  (0, h.jsx)(`span`, {
                      className: `num font-semibold text-foreground`,
                      children: o,
                  }),
              ],
          })),
          (t[10] = o),
          (t[11] = x));
    let S;
    t[12] !== x || t[13] !== y
        ? ((S = (0, h.jsxs)(`div`, {
              className: `space-y-6 lg:col-span-5`,
              children: [
                  u,
                  m,
                  (0, h.jsxs)(`div`, {
                      className: `hm-enter ruled text-sm`,
                      style: g,
                      children: [y, x],
                  }),
              ],
          })),
          (t[12] = x),
          (t[13] = y),
          (t[14] = S))
        : (S = t[14]);
    let C;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = { '--i': 2 }), (t[15] = C))
        : (C = t[15]);
    let w;
    t[16] === s
        ? (w = t[17])
        : ((w =
              s?.success &&
              (0, h.jsx)(`div`, {
                  className: `mb-6 rounded-[10px] border border-primary/25 bg-primary/10 px-4 py-3 text-sm font-medium text-foreground`,
                  children: s.success,
              })),
          (t[16] = s),
          (t[17] = w));
    let T;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, h.jsx)(i, {
              ...p.form(),
              resetOnSuccess: !0,
              className: `space-y-5`,
              children: _,
          })),
          (t[18] = T))
        : (T = t[18]);
    let E;
    t[19] === w
        ? (E = t[20])
        : ((E = (0, h.jsxs)(`div`, {
              className: `hm-enter rounded-[12px] border border-border bg-background p-6 sm:p-8 lg:col-span-7`,
              style: C,
              children: [w, T],
          })),
          (t[19] = w),
          (t[20] = E));
    let D;
    return (
        t[21] !== S || t[22] !== E
            ? ((D = (0, h.jsxs)(h.Fragment, {
                  children: [
                      c,
                      (0, h.jsxs)(`div`, {
                          className: `mx-auto grid max-w-[1440px] gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-12 lg:py-20`,
                          children: [S, E],
                      }),
                  ],
              })),
              (t[21] = S),
              (t[22] = E),
              (t[23] = D))
            : (D = t[23]),
        D
    );
}
function _(e) {
    let { processing: t, errors: n } = e;
    return (0, h.jsxs)(h.Fragment, {
        children: [
            (0, h.jsxs)(`div`, {
                className: `hidden`,
                'aria-hidden': `true`,
                children: [
                    (0, h.jsx)(`label`, {
                        htmlFor: `company_website`,
                        children: `Website`,
                    }),
                    (0, h.jsx)(`input`, {
                        id: `company_website`,
                        name: `company_website`,
                        type: `text`,
                        tabIndex: -1,
                        autoComplete: `off`,
                    }),
                ],
            }),
            (0, h.jsx)(c, {
                id: `name`,
                name: `name`,
                label: `Full name`,
                required: !0,
                placeholder: `Your name`,
                error: n.name,
            }),
            (0, h.jsxs)(`div`, {
                className: `grid gap-4 sm:grid-cols-2`,
                children: [
                    (0, h.jsx)(c, {
                        id: `email`,
                        name: `email`,
                        type: `email`,
                        label: `Email`,
                        placeholder: `you@example.com`,
                        error: n.email,
                    }),
                    (0, h.jsxs)(`div`, {
                        className: `grid gap-2`,
                        children: [
                            (0, h.jsx)(u, {
                                htmlFor: `phone`,
                                children: `Phone`,
                            }),
                            (0, h.jsx)(d, {
                                id: `phone`,
                                name: `phone`,
                                placeholder: `9800000000`,
                                className: `h-11 rounded-[10px]`,
                            }),
                            (0, h.jsx)(l, { message: n.phone }),
                        ],
                    }),
                ],
            }),
            (0, h.jsx)(c, {
                id: `subject`,
                name: `subject`,
                label: `Subject`,
                required: !0,
                placeholder: `How can we help?`,
                error: n.subject,
            }),
            (0, h.jsxs)(`div`, {
                className: `grid gap-2`,
                children: [
                    (0, h.jsx)(u, { htmlFor: `message`, children: `Message` }),
                    (0, h.jsx)(`textarea`, {
                        id: `message`,
                        name: `message`,
                        rows: 4,
                        required: !0,
                        placeholder: `Tell us more...`,
                        className: `flex w-full rounded-[10px] border border-input bg-transparent px-3 py-2.5 text-sm placeholder:text-muted-foreground focus-visible:outline-none`,
                    }),
                    (0, h.jsx)(l, { message: n.message }),
                ],
            }),
            (0, h.jsx)(s, {
                type: `submit`,
                loading: t,
                icon: (0, h.jsx)(a, {}),
                className: `h-11 rounded-[10px] px-7`,
                children: `Send Message`,
            }),
        ],
    });
}
export { g as default };
