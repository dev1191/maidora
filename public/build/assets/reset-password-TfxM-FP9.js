import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n, t as r } from './dist-BbC2gxNI.js';
import { t as i } from './input-error-CZqAxwrS.js';
import { t as a } from './password-input-p64QwUsC.js';
import { t as o } from './app-button-DAWzg1RC.js';
import { Tn as s } from './app-vZQhOQgb.js';
import { t as c } from './label-DpFyToQa.js';
import { r as l } from './password-H4uuxAj0.js';
var u = e(),
    d = t();
function f(e) {
    let t = (0, u.c)(12),
        { token: f, email: p, passwordRules: m } = e,
        h;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = (0, d.jsx)(n, { title: `Reset password` })), (t[0] = h))
        : (h = t[0]);
    let g;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = l.form()), (t[1] = g))
        : (g = t[1]);
    let _;
    t[2] !== p || t[3] !== f
        ? ((_ = (e) => ({ ...e, token: f, email: p })),
          (t[2] = p),
          (t[3] = f),
          (t[4] = _))
        : (_ = t[4]);
    let v;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = [`password`, `password_confirmation`]), (t[5] = v))
        : (v = t[5]);
    let y;
    t[6] !== p || t[7] !== m
        ? ((y = (e) => {
              let { processing: t, errors: n } = e;
              return (0, d.jsxs)(`div`, {
                  className: `grid gap-6`,
                  children: [
                      (0, d.jsxs)(`div`, {
                          className: `grid gap-2`,
                          children: [
                              (0, d.jsx)(c, {
                                  htmlFor: `email`,
                                  children: `Email`,
                              }),
                              (0, d.jsx)(s, {
                                  id: `email`,
                                  type: `email`,
                                  name: `email`,
                                  autoComplete: `email`,
                                  value: p,
                                  className: `mt-1 block w-full`,
                                  readOnly: !0,
                              }),
                              (0, d.jsx)(i, {
                                  message: n.email,
                                  className: `mt-2`,
                              }),
                          ],
                      }),
                      (0, d.jsxs)(`div`, {
                          className: `grid gap-2`,
                          children: [
                              (0, d.jsx)(c, {
                                  htmlFor: `password`,
                                  children: `Password`,
                              }),
                              (0, d.jsx)(a, {
                                  id: `password`,
                                  name: `password`,
                                  autoComplete: `new-password`,
                                  className: `mt-1 block w-full`,
                                  autoFocus: !0,
                                  placeholder: `Password`,
                                  passwordrules: m,
                              }),
                              (0, d.jsx)(i, { message: n.password }),
                          ],
                      }),
                      (0, d.jsxs)(`div`, {
                          className: `grid gap-2`,
                          children: [
                              (0, d.jsx)(c, {
                                  htmlFor: `password_confirmation`,
                                  children: `Confirm password`,
                              }),
                              (0, d.jsx)(a, {
                                  id: `password_confirmation`,
                                  name: `password_confirmation`,
                                  autoComplete: `new-password`,
                                  className: `mt-1 block w-full`,
                                  placeholder: `Confirm password`,
                                  passwordrules: m,
                              }),
                              (0, d.jsx)(i, {
                                  message: n.password_confirmation,
                                  className: `mt-2`,
                              }),
                          ],
                      }),
                      (0, d.jsx)(o, {
                          type: `submit`,
                          className: `mt-4 w-full`,
                          loading: t,
                          'data-test': `reset-password-button`,
                          children: `Reset password`,
                      }),
                  ],
              });
          }),
          (t[6] = p),
          (t[7] = m),
          (t[8] = y))
        : (y = t[8]);
    let b;
    return (
        t[9] !== _ || t[10] !== y
            ? ((b = (0, d.jsxs)(d.Fragment, {
                  children: [
                      h,
                      (0, d.jsx)(r, {
                          ...g,
                          transform: _,
                          resetOnSuccess: v,
                          children: y,
                      }),
                  ],
              })),
              (t[9] = _),
              (t[10] = y),
              (t[11] = b))
            : (b = t[11]),
        b
    );
}
f.layout = {
    title: `Reset password`,
    description: `Please enter your new password below`,
};
export { f as default };
