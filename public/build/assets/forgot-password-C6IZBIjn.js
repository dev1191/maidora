import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n, t as r } from './dist-BbC2gxNI.js';
import { t as i } from './input-error-CZqAxwrS.js';
import { t as a } from './text-link-Cb9EvF4A.js';
import { t as o } from './app-button-DAWzg1RC.js';
import { Tn as s, un as c } from './app-vZQhOQgb.js';
import { t as l } from './label-DpFyToQa.js';
import { t as u } from './password-H4uuxAj0.js';
var d = e(),
    f = t();
function p(e) {
    let t = (0, d.c)(8),
        { status: i } = e,
        o;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((o = (0, f.jsx)(n, { title: `Forgot password` })), (t[0] = o))
        : (o = t[0]);
    let s;
    t[1] === i
        ? (s = t[2])
        : ((s =
              i &&
              (0, f.jsx)(`div`, {
                  className: `mb-4 text-center text-sm font-medium text-green-600`,
                  children: i,
              })),
          (t[1] = i),
          (t[2] = s));
    let l;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((l = (0, f.jsx)(r, { ...u.form(), children: m })), (t[3] = l))
        : (l = t[3]);
    let p;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = (0, f.jsx)(`span`, { children: `Or, return to` })), (t[4] = p))
        : (p = t[4]);
    let h;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = (0, f.jsxs)(`div`, {
              className: `space-y-6`,
              children: [
                  l,
                  (0, f.jsxs)(`div`, {
                      className: `space-x-1 text-center text-sm text-muted-foreground`,
                      children: [
                          p,
                          (0, f.jsx)(a, { href: c(), children: `log in` }),
                      ],
                  }),
              ],
          })),
          (t[5] = h))
        : (h = t[5]);
    let g;
    return (
        t[6] === s
            ? (g = t[7])
            : ((g = (0, f.jsxs)(f.Fragment, { children: [o, s, h] })),
              (t[6] = s),
              (t[7] = g)),
        g
    );
}
function m(e) {
    let { processing: t, errors: n } = e;
    return (0, f.jsxs)(f.Fragment, {
        children: [
            (0, f.jsxs)(`div`, {
                className: `grid gap-2`,
                children: [
                    (0, f.jsx)(l, {
                        htmlFor: `email`,
                        children: `Email address`,
                    }),
                    (0, f.jsx)(s, {
                        id: `email`,
                        type: `email`,
                        name: `email`,
                        autoComplete: `off`,
                        autoFocus: !0,
                        placeholder: `email@example.com`,
                    }),
                    (0, f.jsx)(i, { message: n.email }),
                ],
            }),
            (0, f.jsx)(`div`, {
                className: `my-6 flex items-center justify-start`,
                children: (0, f.jsx)(o, {
                    className: `w-full`,
                    loading: t,
                    'data-test': `email-password-reset-link-button`,
                    children: `Email password reset link`,
                }),
            }),
        ],
    });
}
p.layout = {
    title: `Forgot password`,
    description: `Enter your email to receive a password reset link`,
};
export { p as default };
