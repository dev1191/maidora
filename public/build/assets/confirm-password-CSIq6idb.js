import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { l as n, n as r, t as i } from './dist-BbC2gxNI.js';
import { t as a } from './input-error-CZqAxwrS.js';
import { t as o } from './password-input-p64QwUsC.js';
import { t as s } from './app-button-DAWzg1RC.js';
import { t as c } from './label-DpFyToQa.js';
import { n as l } from './confirm-DH4rpUVl.js';
import { n as u } from './wayfinder-Dp7PqxvV.js';
import { t as d } from './react-Cq6bdz2n.js';
import { t as f } from './key-round-DgSayY7p.js';
import { wn as p } from './app-vZQhOQgb.js';
var m = e(),
    h = (e) => ({ url: h.url(e), method: `get` });
((h.definition = {
    methods: [`get`, `head`],
    url: `/admin/passkeys/confirm/options`,
}),
    (h.url = (e) => h.definition.url + u(e)),
    (h.get = (e) => ({ url: h.url(e), method: `get` })),
    (h.head = (e) => ({ url: h.url(e), method: `head` })));
var g = (e) => ({ action: h.url(e), method: `get` });
((g.get = (e) => ({ action: h.url(e), method: `get` })),
    (g.head = (e) => ({
        action: h.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (h.form = g));
var _ = (e) => ({ url: _.url(e), method: `post` });
((_.definition = { methods: [`post`], url: `/admin/passkeys/confirm` }),
    (_.url = (e) => _.definition.url + u(e)),
    (_.post = (e) => ({ url: _.url(e), method: `post` })));
var v = (e) => ({ action: _.url(e), method: `post` });
((v.post = (e) => ({ action: _.url(e), method: `post` })), (_.form = v));
var y = t();
function b(e) {
    let t = (0, m.c)(23),
        n;
    t[0] === e
        ? (n = t[1])
        : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
    let { routes: r, label: i, loadingLabel: o, separator: c } = n,
        l;
    t[2] === r
        ? (l = t[3])
        : ((l = r && {
              routes: { options: r.options.url, submit: r.submit.url },
          }),
          (t[2] = r),
          (t[3] = l));
    let u;
    t[4] === l
        ? (u = t[5])
        : ((u = { ...l, onSuccess: x }), (t[4] = l), (t[5] = u));
    let { verify: h, isLoading: g, error: _, isSupported: v } = d(u);
    if (!v) return null;
    let b = o ?? `Authenticating...`,
        S;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, y.jsx)(f, { className: `h-4 w-4` })), (t[6] = S))
        : (S = t[6]);
    let C = i ?? `Sign in with a passkey`,
        w;
    t[7] !== g || t[8] !== b || t[9] !== C || t[10] !== h
        ? ((w = (0, y.jsx)(s, {
              type: `button`,
              variant: `outline`,
              className: `w-full`,
              onClick: h,
              loading: g,
              loadingText: b,
              icon: S,
              children: C,
          })),
          (t[7] = g),
          (t[8] = b),
          (t[9] = C),
          (t[10] = h),
          (t[11] = w))
        : (w = t[11]);
    let T;
    t[12] === _
        ? (T = t[13])
        : ((T = _ && (0, y.jsx)(a, { message: _, className: `text-center` })),
          (t[12] = _),
          (t[13] = T));
    let E;
    t[14] !== w || t[15] !== T
        ? ((E = (0, y.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [w, T],
          })),
          (t[14] = w),
          (t[15] = T),
          (t[16] = E))
        : (E = t[16]);
    let D;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, y.jsx)(`div`, {
              className: `absolute inset-0 flex items-center`,
              children: (0, y.jsx)(p, { className: `w-full` }),
          })),
          (t[17] = D))
        : (D = t[17]);
    let O = c ?? `Or continue with email`,
        k;
    t[18] === O
        ? (k = t[19])
        : ((k = (0, y.jsxs)(`div`, {
              className: `relative my-6`,
              children: [
                  D,
                  (0, y.jsx)(`div`, {
                      className: `relative flex justify-center text-xs uppercase`,
                      children: (0, y.jsx)(`span`, {
                          className: `bg-background px-2 text-muted-foreground`,
                          children: O,
                      }),
                  }),
              ],
          })),
          (t[18] = O),
          (t[19] = k));
    let A;
    return (
        t[20] !== k || t[21] !== E
            ? ((A = (0, y.jsxs)(y.Fragment, { children: [E, k] })),
              (t[20] = k),
              (t[21] = E),
              (t[22] = A))
            : (A = t[22]),
        A
    );
}
function x(e) {
    n.visit(e.redirect ?? `/dashboard`);
}
function S() {
    let e = (0, m.c)(3),
        t;
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, y.jsx)(r, { title: `Confirm password` })), (e[0] = t))
        : (t = e[0]);
    let n;
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, y.jsx)(b, {
              routes: { options: h(), submit: _() },
              label: `Confirm with passkey`,
              loadingLabel: `Confirming...`,
              separator: `Or confirm with password`,
          })),
          (e[1] = n))
        : (n = e[1]);
    let a;
    return (
        e[2] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((a = (0, y.jsxs)(y.Fragment, {
                  children: [
                      t,
                      n,
                      (0, y.jsx)(i, {
                          ...l.form(),
                          resetOnSuccess: [`password`],
                          children: C,
                      }),
                  ],
              })),
              (e[2] = a))
            : (a = e[2]),
        a
    );
}
function C(e) {
    let { processing: t, errors: n } = e;
    return (0, y.jsxs)(`div`, {
        className: `space-y-6`,
        children: [
            (0, y.jsxs)(`div`, {
                className: `grid gap-2`,
                children: [
                    (0, y.jsx)(c, {
                        htmlFor: `password`,
                        children: `Password`,
                    }),
                    (0, y.jsx)(o, {
                        id: `password`,
                        name: `password`,
                        placeholder: `Password`,
                        autoComplete: `current-password`,
                        autoFocus: !0,
                    }),
                    (0, y.jsx)(a, { message: n.password }),
                ],
            }),
            (0, y.jsx)(`div`, {
                className: `flex items-center`,
                children: (0, y.jsx)(s, {
                    className: `w-full`,
                    loading: t,
                    'data-test': `confirm-password-button`,
                    children: `Confirm password`,
                }),
            }),
        ],
    });
}
S.layout = {
    title: `Confirm password`,
    description: `This is a secure area of the application. Please confirm your password before continuing.`,
};
export { S as default };
