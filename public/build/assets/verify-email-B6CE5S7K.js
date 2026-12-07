import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n, t as r } from './dist-BbC2gxNI.js';
import { t as i } from './text-link-Cb9EvF4A.js';
import { t as a } from './app-button-DAWzg1RC.js';
import { dn as o } from './app-vZQhOQgb.js';
import { t as s } from './verification-CQ2fe-aR.js';
var c = e(),
    l = t();
function u(e) {
    let t = (0, c.c)(6),
        { status: i } = e,
        a;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((a = (0, l.jsx)(n, { title: `Email verification` })), (t[0] = a))
        : (a = t[0]);
    let o;
    t[1] === i
        ? (o = t[2])
        : ((o =
              i === `verification-link-sent` &&
              (0, l.jsx)(`div`, {
                  className: `mb-4 text-center text-sm font-medium text-green-600`,
                  children: `A new verification link has been sent to the email address you provided during registration.`,
              })),
          (t[1] = i),
          (t[2] = o));
    let u;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = (0, l.jsx)(r, {
              ...s.form(),
              className: `space-y-6 text-center`,
              children: d,
          })),
          (t[3] = u))
        : (u = t[3]);
    let f;
    return (
        t[4] === o
            ? (f = t[5])
            : ((f = (0, l.jsxs)(l.Fragment, { children: [a, o, u] })),
              (t[4] = o),
              (t[5] = f)),
        f
    );
}
function d(e) {
    let { processing: t } = e;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(a, {
                loading: t,
                variant: `secondary`,
                children: `Resend verification email`,
            }),
            (0, l.jsx)(i, {
                href: o(),
                className: `mx-auto block text-sm`,
                children: `Log out`,
            }),
        ],
    });
}
u.layout = {
    title: `Email verification`,
    description: `Please verify your email address by clicking on the link we just emailed to you.`,
};
export { u as default };
