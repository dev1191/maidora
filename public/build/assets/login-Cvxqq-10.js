import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n, t as r } from './dist-BbC2gxNI.js';
import { t as i } from './app-button-DAWzg1RC.js';
import { t as a } from './app-input-ZmafDdP4.js';
import { t as o } from './input-error-CZqAxwrS.js';
import { t as s } from './password-input-p64QwUsC.js';
import { t as c } from './text-link-Cb9EvF4A.js';
import { t as l } from './checkbox-C203fnkL.js';
import { t as u } from './label-DpFyToQa.js';
import { n as d } from './wayfinder-Dp7PqxvV.js';
import { n as f } from './password-H4uuxAj0.js';
var p = e(),
    m = (e) => ({ url: m.url(e), method: `post` });
((m.definition = { methods: [`post`], url: `/admin/login` }),
    (m.url = (e) => m.definition.url + d(e)),
    (m.post = (e) => ({ url: m.url(e), method: `post` })));
var h = (e) => ({ action: m.url(e), method: `post` });
((h.post = (e) => ({ action: m.url(e), method: `post` })),
    (m.form = h),
    Object.assign(m, m));
var g = t();
function _(e) {
    let t = (0, p.c)(10),
        { status: d, canResetPassword: h } = e,
        _;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = (0, g.jsx)(n, { title: `Admin & Staff Sign In` })), (t[0] = _))
        : (_ = t[0]);
    let v;
    t[1] === d
        ? (v = t[2])
        : ((v =
              d &&
              (0, g.jsx)(`div`, {
                  className: `rounded-[10px] border border-primary/30 bg-secondary/50 px-4 py-3 text-sm font-medium text-foreground`,
                  children: d,
              })),
          (t[1] = d),
          (t[2] = v));
    let y, b;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = m.form()), (b = [`password`]), (t[3] = y), (t[4] = b))
        : ((y = t[3]), (b = t[4]));
    let x;
    t[5] === h
        ? (x = t[6])
        : ((x = (0, g.jsx)(r, {
              ...y,
              resetOnSuccess: b,
              className: `space-y-4`,
              children: (e) => {
                  let { processing: t, errors: n } = e;
                  return (0, g.jsxs)(`div`, {
                      className: `grid gap-4`,
                      children: [
                          (0, g.jsx)(a, {
                              id: `email`,
                              type: `email`,
                              name: `email`,
                              label: `Work email address`,
                              required: !0,
                              autoFocus: !0,
                              tabIndex: 1,
                              autoComplete: `email`,
                              placeholder: `admin@maidora.local`,
                              className: `h-11 rounded-[10px]`,
                              error: n.email,
                          }),
                          (0, g.jsxs)(`div`, {
                              className: `grid gap-2`,
                              children: [
                                  (0, g.jsxs)(`div`, {
                                      className: `flex items-center justify-between gap-2`,
                                      children: [
                                          (0, g.jsx)(u, {
                                              htmlFor: `password`,
                                              children: `Password`,
                                          }),
                                          h &&
                                              (0, g.jsx)(c, {
                                                  href: f(),
                                                  className: `text-sm`,
                                                  tabIndex: 5,
                                                  children: `Forgot your password?`,
                                              }),
                                      ],
                                  }),
                                  (0, g.jsx)(s, {
                                      id: `password`,
                                      name: `password`,
                                      required: !0,
                                      tabIndex: 2,
                                      autoComplete: `current-password`,
                                      placeholder: `Password`,
                                      className: `h-11 rounded-[10px]`,
                                  }),
                                  (0, g.jsx)(o, { message: n.password }),
                              ],
                          }),
                          (0, g.jsxs)(`div`, {
                              className: `flex items-center gap-2.5 pt-1`,
                              children: [
                                  (0, g.jsx)(l, {
                                      id: `remember`,
                                      name: `remember`,
                                      tabIndex: 3,
                                  }),
                                  (0, g.jsx)(u, {
                                      htmlFor: `remember`,
                                      className: `cursor-pointer font-normal`,
                                      children: `Remember me`,
                                  }),
                              ],
                          }),
                          (0, g.jsx)(i, {
                              type: `submit`,
                              className: `mt-2 h-11 w-full rounded-[10px] focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-[0.99]`,
                              tabIndex: 4,
                              loading: t,
                              'data-test': `login-button`,
                              children: `Sign in to Portal`,
                          }),
                      ],
                  });
              },
          })),
          (t[5] = h),
          (t[6] = x));
    let S;
    return (
        t[7] !== v || t[8] !== x
            ? ((S = (0, g.jsxs)(g.Fragment, { children: [_, v, x] })),
              (t[7] = v),
              (t[8] = x),
              (t[9] = S))
            : (S = t[9]),
        S
    );
}
_.layout = {
    title: `Maidora Admin & Staff Portal`,
    description: `Sign in for super admins, managers, and authorized staff`,
};
export { _ as default };
