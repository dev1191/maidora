import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { c as i, n as a, o, r as s, t as c } from './dist-BbC2gxNI.js';
import { t as l } from './save-DbdcPGa9.js';
import { n as u } from './wayfinder-Dp7PqxvV.js';
import { t as d } from './app-button-DAWzg1RC.js';
import { t as f } from './app-input-ZmafDdP4.js';
import { t as p } from './app-uploader-Ypg0b1cb.js';
import { t as m } from './heading-Culi4bUo.js';
import { t as h } from './input-error-CZqAxwrS.js';
import { t as g } from './password-input-p64QwUsC.js';
import { t as _ } from './button-CA1PmE-k.js';
import {
    a as v,
    c as y,
    i as b,
    n as x,
    r as S,
    s as C,
    t as w,
} from './dialog-JDma221r.js';
import { t as T } from './label-DpFyToQa.js';
import { a as E, i as D, n as O, r as k, t as A } from './card-yu7HIpAT.js';
import { ln as j, pn as M } from './app-vZQhOQgb.js';
import { t as N } from './verification-CQ2fe-aR.js';
var P = t(),
    F = (e) => ({ url: F.url(e), method: `get` });
((F.definition = { methods: [`get`, `head`], url: `/admin/account/profile` }),
    (F.url = (e) => F.definition.url + u(e)),
    (F.get = (e) => ({ url: F.url(e), method: `get` })),
    (F.head = (e) => ({ url: F.url(e), method: `head` })));
var I = (e) => ({ action: F.url(e), method: `get` });
((I.get = (e) => ({ action: F.url(e), method: `get` })),
    (I.head = (e) => ({
        action: F.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (F.form = I));
var L = (e) => ({ url: L.url(e), method: `patch` });
((L.definition = { methods: [`patch`], url: `/admin/account/profile` }),
    (L.url = (e) => L.definition.url + u(e)),
    (L.patch = (e) => ({ url: L.url(e), method: `patch` })));
var R = (e) => ({
    action: L.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((R.patch = (e) => ({
    action: L.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (L.form = R));
var z = (e) => ({ url: z.url(e), method: `delete` });
((z.definition = { methods: [`delete`], url: `/admin/account/profile` }),
    (z.url = (e) => z.definition.url + u(e)),
    (z.delete = (e) => ({ url: z.url(e), method: `delete` })));
var B = (e) => ({
    action: z.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((B.delete = (e) => ({
    action: z.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (z.form = B));
var V = { edit: F, update: L, destroy: z },
    H = e(n(), 1),
    U = r();
function W() {
    let e = (0, P.c)(9),
        t = (0, H.useRef)(null),
        n;
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, U.jsx)(m, {
              variant: `small`,
              title: `Delete account`,
              description: `Delete your account and all of its resources`,
          })),
          (e[0] = n))
        : (n = e[0]);
    let r;
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, U.jsxs)(`div`, {
              className: `relative space-y-0.5 text-red-600 dark:text-red-100`,
              children: [
                  (0, U.jsx)(`p`, {
                      className: `font-medium`,
                      children: `Warning`,
                  }),
                  (0, U.jsx)(`p`, {
                      className: `text-sm`,
                      children: `Please proceed with caution, this cannot be undone.`,
                  }),
              ],
          })),
          (e[1] = r))
        : (r = e[1]);
    let i;
    e[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((i = (0, U.jsx)(y, {
              asChild: !0,
              children: (0, U.jsx)(_, {
                  variant: `destructive`,
                  'data-test': `delete-user-button`,
                  children: `Delete account`,
              }),
          })),
          (e[2] = i))
        : (i = e[2]);
    let a, o;
    e[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((a = (0, U.jsx)(C, {
              children: `Are you sure you want to delete your account?`,
          })),
          (o = (0, U.jsx)(b, {
              children: `Once your account is deleted, all of its resources and data will also be permanently deleted. Please enter your password to confirm you would like to permanently delete your account.`,
          })),
          (e[3] = a),
          (e[4] = o))
        : ((a = e[3]), (o = e[4]));
    let s, l, u;
    e[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((s = V.destroy.form()),
          (l = { preserveScroll: !0 }),
          (u = () => t.current?.focus()),
          (e[5] = s),
          (e[6] = l),
          (e[7] = u))
        : ((s = e[5]), (l = e[6]), (u = e[7]));
    let d;
    return (
        e[8] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((d = (0, U.jsxs)(`div`, {
                  className: `space-y-6`,
                  children: [
                      n,
                      (0, U.jsxs)(`div`, {
                          className: `space-y-4 rounded-lg border border-red-100 bg-red-50 p-4 dark:border-red-200/10 dark:bg-red-700/10`,
                          children: [
                              r,
                              (0, U.jsxs)(w, {
                                  children: [
                                      i,
                                      (0, U.jsxs)(S, {
                                          children: [
                                              a,
                                              o,
                                              (0, U.jsx)(c, {
                                                  ...s,
                                                  options: l,
                                                  onError: u,
                                                  resetOnSuccess: !0,
                                                  className: `space-y-6`,
                                                  children: (e) => {
                                                      let {
                                                          resetAndClearErrors:
                                                              n,
                                                          processing: r,
                                                          errors: i,
                                                      } = e;
                                                      return (0, U.jsxs)(
                                                          U.Fragment,
                                                          {
                                                              children: [
                                                                  (0, U.jsxs)(
                                                                      `div`,
                                                                      {
                                                                          className: `grid gap-2`,
                                                                          children:
                                                                              [
                                                                                  (0,
                                                                                  U.jsx)(
                                                                                      T,
                                                                                      {
                                                                                          htmlFor: `password`,
                                                                                          className: `sr-only`,
                                                                                          children: `Password`,
                                                                                      },
                                                                                  ),
                                                                                  (0,
                                                                                  U.jsx)(
                                                                                      g,
                                                                                      {
                                                                                          id: `password`,
                                                                                          name: `password`,
                                                                                          ref: t,
                                                                                          placeholder: `Password`,
                                                                                          autoComplete: `current-password`,
                                                                                      },
                                                                                  ),
                                                                                  (0,
                                                                                  U.jsx)(
                                                                                      h,
                                                                                      {
                                                                                          message:
                                                                                              i.password,
                                                                                      },
                                                                                  ),
                                                                              ],
                                                                      },
                                                                  ),
                                                                  (0, U.jsxs)(
                                                                      v,
                                                                      {
                                                                          className: `gap-2`,
                                                                          children:
                                                                              [
                                                                                  (0,
                                                                                  U.jsx)(
                                                                                      x,
                                                                                      {
                                                                                          asChild:
                                                                                              !0,
                                                                                          children:
                                                                                              (0,
                                                                                              U.jsx)(
                                                                                                  _,
                                                                                                  {
                                                                                                      variant: `secondary`,
                                                                                                      onClick:
                                                                                                          () =>
                                                                                                              n(),
                                                                                                      children: `Cancel`,
                                                                                                  },
                                                                                              ),
                                                                                      },
                                                                                  ),
                                                                                  (0,
                                                                                  U.jsx)(
                                                                                      _,
                                                                                      {
                                                                                          variant: `destructive`,
                                                                                          disabled:
                                                                                              r,
                                                                                          asChild:
                                                                                              !0,
                                                                                          children:
                                                                                              (0,
                                                                                              U.jsx)(
                                                                                                  `button`,
                                                                                                  {
                                                                                                      type: `submit`,
                                                                                                      'data-test': `confirm-delete-user-button`,
                                                                                                      children: `Delete account`,
                                                                                                  },
                                                                                              ),
                                                                                      },
                                                                                  ),
                                                                              ],
                                                                      },
                                                                  ),
                                                              ],
                                                          },
                                                      );
                                                  },
                                              }),
                                          ],
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  ],
              })),
              (e[8] = d))
            : (d = e[8]),
        d
    );
}
function G(e) {
    let t = (0, P.c)(56),
        { mustVerifyEmail: n, status: r } = e,
        { auth: c } = i().props,
        u = M(),
        m;
    t[0] !== c.user.email || t[1] !== c.user.name
        ? ((m = {
              _method: `patch`,
              name: c.user.name,
              email: c.user.email,
              avatar: null,
              remove_avatar: !1,
          }),
          (t[0] = c.user.email),
          (t[1] = c.user.name),
          (t[2] = m))
        : (m = t[2]);
    let h = o(m),
        g;
    t[3] === h
        ? (g = t[4])
        : ((g = function (e) {
              (e.preventDefault(),
                  h.post(V.update().url, {
                      forceFormData: !0,
                      preserveScroll: !0,
                      onSuccess: () => {
                          h.setData(q);
                      },
                  }));
          }),
          (t[3] = h),
          (t[4] = g));
    let _ = g,
        v = h.data.remove_avatar
            ? null
            : (h.data.avatar ?? c.user.avatar ?? null),
        y,
        b;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = (0, U.jsx)(a, { title: `Profile settings` })),
          (b = (0, U.jsx)(`h1`, {
              className: `sr-only`,
              children: `Profile settings`,
          })),
          (t[5] = y),
          (t[6] = b))
        : ((y = t[5]), (b = t[6]));
    let x;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = (0, U.jsxs)(D, {
              children: [
                  (0, U.jsx)(E, { children: `Profile Information` }),
                  (0, U.jsx)(k, {
                      children: `Update your profile photo, name, and email address.`,
                  }),
              ],
          })),
          (t[7] = x))
        : (x = t[7]);
    let S;
    t[8] !== c.user.name || t[9] !== u
        ? ((S = u(c.user.name)), (t[8] = c.user.name), (t[9] = u), (t[10] = S))
        : (S = t[10]);
    let C, w;
    t[11] === h
        ? ((C = t[12]), (w = t[13]))
        : ((C = (e) => {
              h.setData((t) => ({
                  ...t,
                  avatar: e,
                  remove_avatar: e === null,
              }));
          }),
          (w = () => {
              h.setData(K);
          }),
          (t[11] = h),
          (t[12] = C),
          (t[13] = w));
    let T;
    t[14] !== v ||
    t[15] !== h.errors.avatar ||
    t[16] !== S ||
    t[17] !== C ||
    t[18] !== w
        ? ((T = (0, U.jsx)(p, {
              id: `avatar`,
              variant: `avatar`,
              label: `Profile photo`,
              description: `JPG, PNG, WEBP or SVG up to 2 MB`,
              accept: `image/jpeg,image/png,image/webp,image/svg+xml`,
              maxSizeMB: 2,
              fallback: S,
              value: v,
              onChange: C,
              onRemove: w,
              error: h.errors.avatar,
          })),
          (t[14] = v),
          (t[15] = h.errors.avatar),
          (t[16] = S),
          (t[17] = C),
          (t[18] = w),
          (t[19] = T))
        : (T = t[19]);
    let j;
    t[20] === h
        ? (j = t[21])
        : ((j = (e) => h.setData(`name`, e.target.value)),
          (t[20] = h),
          (t[21] = j));
    let F;
    t[22] !== h.data.name || t[23] !== h.errors.name || t[24] !== j
        ? ((F = (0, U.jsx)(f, {
              id: `name`,
              label: `Name`,
              value: h.data.name,
              onChange: j,
              name: `name`,
              required: !0,
              autoComplete: `name`,
              placeholder: `Full name`,
              error: h.errors.name,
          })),
          (t[22] = h.data.name),
          (t[23] = h.errors.name),
          (t[24] = j),
          (t[25] = F))
        : (F = t[25]);
    let I;
    t[26] === h
        ? (I = t[27])
        : ((I = (e) => h.setData(`email`, e.target.value)),
          (t[26] = h),
          (t[27] = I));
    let L;
    t[28] !== h.data.email || t[29] !== h.errors.email || t[30] !== I
        ? ((L = (0, U.jsx)(f, {
              id: `email`,
              type: `email`,
              label: `Email address`,
              value: h.data.email,
              onChange: I,
              name: `email`,
              required: !0,
              autoComplete: `username`,
              placeholder: `Email address`,
              error: h.errors.email,
          })),
          (t[28] = h.data.email),
          (t[29] = h.errors.email),
          (t[30] = I),
          (t[31] = L))
        : (L = t[31]);
    let R;
    t[32] !== F || t[33] !== L
        ? ((R = (0, U.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2`,
              children: [F, L],
          })),
          (t[32] = F),
          (t[33] = L),
          (t[34] = R))
        : (R = t[34]);
    let z;
    t[35] !== c.user.email_verified_at || t[36] !== n || t[37] !== r
        ? ((z =
              n &&
              c.user.email_verified_at === null &&
              (0, U.jsxs)(`div`, {
                  className: `rounded-lg border border-border bg-secondary/40 p-3 text-sm`,
                  children: [
                      (0, U.jsxs)(`p`, {
                          className: `text-muted-foreground`,
                          children: [
                              `Your email address is unverified.`,
                              ` `,
                              (0, U.jsx)(s, {
                                  href: N(),
                                  as: `button`,
                                  className: `font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-ring active:opacity-80 disabled:pointer-events-none disabled:opacity-50`,
                                  children: `Click here to re-send the verification email.`,
                              }),
                          ],
                      }),
                      r === `verification-link-sent` &&
                          (0, U.jsx)(`p`, {
                              className: `mt-2 text-xs font-medium text-primary`,
                              children: `A new verification link has been sent to your email address.`,
                          }),
                  ],
              })),
          (t[35] = c.user.email_verified_at),
          (t[36] = n),
          (t[37] = r),
          (t[38] = z))
        : (z = t[38]);
    let B;
    t[39] === h.recentlySuccessful
        ? (B = t[40])
        : ((B =
              h.recentlySuccessful &&
              (0, U.jsx)(`span`, {
                  className: `text-xs font-medium text-muted-foreground`,
                  children: `Saved`,
              })),
          (t[39] = h.recentlySuccessful),
          (t[40] = B));
    let H;
    t[41] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((H = (0, U.jsx)(l, {})), (t[41] = H))
        : (H = t[41]);
    let G;
    t[42] === h.processing
        ? (G = t[43])
        : ((G = (0, U.jsx)(d, {
              type: `submit`,
              loading: h.processing,
              icon: H,
              'data-test': `update-profile-button`,
              children: `Save Profile`,
          })),
          (t[42] = h.processing),
          (t[43] = G));
    let J;
    t[44] !== B || t[45] !== G
        ? ((J = (0, U.jsxs)(`div`, {
              className: `flex items-center justify-end gap-3 border-t border-border pt-4`,
              children: [B, G],
          })),
          (t[44] = B),
          (t[45] = G),
          (t[46] = J))
        : (J = t[46]);
    let Y;
    t[47] !== _ || t[48] !== R || t[49] !== z || t[50] !== J || t[51] !== T
        ? ((Y = (0, U.jsxs)(A, {
              children: [
                  x,
                  (0, U.jsx)(O, {
                      children: (0, U.jsxs)(`form`, {
                          onSubmit: _,
                          className: `space-y-5`,
                          children: [T, R, z, J],
                      }),
                  }),
              ],
          })),
          (t[47] = _),
          (t[48] = R),
          (t[49] = z),
          (t[50] = J),
          (t[51] = T),
          (t[52] = Y))
        : (Y = t[52]);
    let X;
    t[53] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = (0, U.jsx)(A, {
              children: (0, U.jsx)(O, {
                  className: `pt-6`,
                  children: (0, U.jsx)(W, {}),
              }),
          })),
          (t[53] = X))
        : (X = t[53]);
    let Z;
    return (
        t[54] === Y
            ? (Z = t[55])
            : ((Z = (0, U.jsxs)(U.Fragment, {
                  children: [
                      y,
                      b,
                      (0, U.jsxs)(`div`, {
                          className: `space-y-6`,
                          children: [Y, X],
                      }),
                  ],
              })),
              (t[54] = Y),
              (t[55] = Z)),
        Z
    );
}
function K(e) {
    return { ...e, avatar: null, remove_avatar: !0 };
}
function q(e) {
    return { ...e, avatar: null, remove_avatar: !1 };
}
G.layout = { breadcrumbs: [{ title: `Profile settings`, href: j() }] };
export { G as default };
