import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { c as n, l as r, o as i } from './dist-BbC2gxNI.js';
import { t as a } from './key-round-DgSayY7p.js';
import { t as o } from './trash-2-Dbo1Vy7k.js';
import { t as ee } from './upload-CEf_trP0.js';
import { t as s } from './app-button-DAWzg1RC.js';
import { t as c } from './app-input-ZmafDdP4.js';
import { t as te } from './input-error-CZqAxwrS.js';
import { t as l } from './password-input-p64QwUsC.js';
import { E as u, T as d, Tn as f, u as p } from './app-vZQhOQgb.js';
import { t as ne } from './button-CA1PmE-k.js';
import { a as re, i as ie, n as m, r as h, t as g } from './card-yu7HIpAT.js';
import { t as _ } from './checkbox-C203fnkL.js';
import { t as v } from './label-DpFyToQa.js';
var y = e(),
    b = t();
function x(e) {
    let t = (0, y.c)(72),
        { item: x } = e,
        { isDemo: S } = n().props,
        C = x.description ?? ``,
        w;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = { account_sid: ``, auth_token: ``, from_number: `` }),
          (t[0] = w))
        : (w = t[0]);
    let T;
    t[1] !== x.is_active || t[2] !== x.name || t[3] !== C
        ? ((T = {
              _method: `PUT`,
              name: x.name,
              description: C,
              is_active: x.is_active,
              credentials_file: null,
              credentials: w,
          }),
          (t[1] = x.is_active),
          (t[2] = x.name),
          (t[3] = C),
          (t[4] = T))
        : (T = t[4]);
    let E = i(T),
        D;
    t[5] !== E || t[6] !== x.provider
        ? ((D = function (e) {
              (e.preventDefault(),
                  E.post(u.url(x.provider), {
                      forceFormData: !0,
                      preserveScroll: !0,
                      onSuccess: () => E.setData(`credentials_file`, null),
                  }));
          }),
          (t[5] = E),
          (t[6] = x.provider),
          (t[7] = D))
        : (D = t[7]);
    let O = D,
        k;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, b.jsx)(a, { className: `size-4 text-muted-foreground` })),
          (t[8] = k))
        : (k = t[8]);
    let A;
    t[9] === x.name
        ? (A = t[10])
        : ((A = (0, b.jsx)(re, { className: `text-base`, children: x.name })),
          (t[9] = x.name),
          (t[10] = A));
    let j = x.is_active ? `default` : `secondary`,
        M = x.is_active ? `Active` : `Inactive`,
        N;
    t[11] !== j || t[12] !== M
        ? ((N = (0, b.jsx)(p, { variant: j, children: M })),
          (t[11] = j),
          (t[12] = M),
          (t[13] = N))
        : (N = t[13]);
    let P;
    t[14] === x.has_credentials
        ? (P = t[15])
        : ((P =
              x.has_credentials &&
              (0, b.jsx)(p, { variant: `outline`, children: `Configured` })),
          (t[14] = x.has_credentials),
          (t[15] = P));
    let F;
    t[16] !== P || t[17] !== A || t[18] !== N
        ? ((F = (0, b.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [k, A, N, P],
          })),
          (t[16] = P),
          (t[17] = A),
          (t[18] = N),
          (t[19] = F))
        : (F = t[19]);
    let I;
    t[20] === x.description
        ? (I = t[21])
        : ((I = x.description && (0, b.jsx)(h, { children: x.description })),
          (t[20] = x.description),
          (t[21] = I));
    let L;
    t[22] !== F || t[23] !== I
        ? ((L = (0, b.jsxs)(`div`, {
              className: `space-y-1`,
              children: [F, I],
          })),
          (t[22] = F),
          (t[23] = I),
          (t[24] = L))
        : (L = t[24]);
    let R;
    t[25] !== S || t[26] !== x.has_credentials || t[27] !== x.provider
        ? ((R =
              x.has_credentials &&
              (0, b.jsxs)(ne, {
                  type: `button`,
                  variant: `outline`,
                  size: `sm`,
                  disabled: !!S,
                  title: S ? `Disabled in demo mode` : void 0,
                  onClick: () =>
                      r.delete(d.url(x.provider), { preserveScroll: !0 }),
                  children: [
                      (0, b.jsx)(o, {
                          className: `mr-1.5 size-3.5 text-destructive`,
                      }),
                      `Remove`,
                  ],
              })),
          (t[25] = S),
          (t[26] = x.has_credentials),
          (t[27] = x.provider),
          (t[28] = R))
        : (R = t[28]);
    let z;
    t[29] !== L || t[30] !== R
        ? ((z = (0, b.jsxs)(ie, {
              className: `flex flex-row items-start justify-between gap-4`,
              children: [L, R],
          })),
          (t[29] = L),
          (t[30] = R),
          (t[31] = z))
        : (z = t[31]);
    let B;
    t[32] !== x.has_credentials || t[33] !== x.meta
        ? ((B =
              x.has_credentials &&
              (0, b.jsxs)(`div`, {
                  className: `rounded-lg border border-border bg-muted/30 p-3 text-xs`,
                  children: [
                      (0, b.jsx)(`p`, {
                          className: `font-medium`,
                          children: `Active Service Account`,
                      }),
                      (0, b.jsxs)(`div`, {
                          className: `mt-1 grid gap-1 text-muted-foreground sm:grid-cols-3`,
                          children: [
                              (0, b.jsxs)(`span`, {
                                  children: [
                                      `Project:`,
                                      ` `,
                                      (0, b.jsx)(`strong`, {
                                          className: `text-foreground`,
                                          children: x.meta.project_id ?? `—`,
                                      }),
                                  ],
                              }),
                              (0, b.jsxs)(`span`, {
                                  children: [
                                      `Client:`,
                                      ` `,
                                      (0, b.jsx)(`strong`, {
                                          className: `text-foreground`,
                                          children: x.meta.client_email ?? `—`,
                                      }),
                                  ],
                              }),
                              (0, b.jsxs)(`span`, {
                                  children: [
                                      `File:`,
                                      ` `,
                                      (0, b.jsx)(`strong`, {
                                          className: `text-foreground`,
                                          children: x.meta.file_name ?? `—`,
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  ],
              })),
          (t[32] = x.has_credentials),
          (t[33] = x.meta),
          (t[34] = B))
        : (B = t[34]);
    let V;
    t[35] === E
        ? (V = t[36])
        : ((V = (e) => E.setData(`name`, e.target.value)),
          (t[35] = E),
          (t[36] = V));
    let H;
    t[37] !== E.data.name || t[38] !== E.errors.name || t[39] !== V
        ? ((H = (0, b.jsx)(c, {
              label: `Display Name`,
              value: E.data.name,
              onChange: V,
              error: E.errors.name,
              required: !0,
          })),
          (t[37] = E.data.name),
          (t[38] = E.errors.name),
          (t[39] = V),
          (t[40] = H))
        : (H = t[40]);
    let U;
    t[41] !== E || t[42] !== x.has_credentials || t[43] !== x.provider
        ? ((U =
              x.provider === `twilio`
                  ? (0, b.jsxs)(b.Fragment, {
                        children: [
                            (0, b.jsx)(c, {
                                label: `Account SID`,
                                placeholder: x.has_credentials
                                    ? `Leave blank to keep existing`
                                    : `AC...`,
                                value: E.data.credentials.account_sid,
                                onChange: (e) =>
                                    E.setData(`credentials`, {
                                        ...E.data.credentials,
                                        account_sid: e.target.value,
                                    }),
                            }),
                            (0, b.jsxs)(`div`, {
                                className: `grid gap-2`,
                                children: [
                                    (0, b.jsx)(v, {
                                        htmlFor: `cred-token-${x.provider}`,
                                        children: `Auth Token`,
                                    }),
                                    (0, b.jsx)(l, {
                                        id: `cred-token-${x.provider}`,
                                        placeholder: x.has_credentials
                                            ? `Leave blank to keep existing`
                                            : `Enter Twilio Auth Token`,
                                        value: E.data.credentials.auth_token,
                                        onChange: (e) =>
                                            E.setData(`credentials`, {
                                                ...E.data.credentials,
                                                auth_token: e.target.value,
                                            }),
                                    }),
                                ],
                            }),
                            (0, b.jsx)(c, {
                                label: `From Number`,
                                placeholder: `+1234567890`,
                                value: E.data.credentials.from_number,
                                onChange: (e) =>
                                    E.setData(`credentials`, {
                                        ...E.data.credentials,
                                        from_number: e.target.value,
                                    }),
                            }),
                        ],
                    })
                  : (0, b.jsxs)(`div`, {
                        className: `grid gap-2`,
                        children: [
                            (0, b.jsx)(v, {
                                htmlFor: `cred-file-${x.provider}`,
                                children: `Service Account JSON`,
                            }),
                            (0, b.jsx)(f, {
                                id: `cred-file-${x.provider}`,
                                type: `file`,
                                accept: `.json,application/json`,
                                onChange: (e) =>
                                    E.setData(
                                        `credentials_file`,
                                        e.target.files?.[0] ?? null,
                                    ),
                            }),
                            (0, b.jsx)(te, {
                                message: E.errors.credentials_file,
                            }),
                        ],
                    })),
          (t[41] = E),
          (t[42] = x.has_credentials),
          (t[43] = x.provider),
          (t[44] = U))
        : (U = t[44]);
    let W;
    t[45] !== H || t[46] !== U
        ? ((W = (0, b.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2`,
              children: [H, U],
          })),
          (t[45] = H),
          (t[46] = U),
          (t[47] = W))
        : (W = t[47]);
    let G;
    t[48] === E
        ? (G = t[49])
        : ((G = (e) => E.setData(`is_active`, !!e)), (t[48] = E), (t[49] = G));
    let K;
    t[50] !== E.data.is_active || t[51] !== G
        ? ((K = (0, b.jsx)(_, {
              checked: E.data.is_active,
              onCheckedChange: G,
          })),
          (t[50] = E.data.is_active),
          (t[51] = G),
          (t[52] = K))
        : (K = t[52]);
    let q;
    t[53] === x.provider
        ? (q = t[54])
        : ((q = (0, b.jsxs)(`span`, {
              children: [`Enable `, x.provider, ` integration`],
          })),
          (t[53] = x.provider),
          (t[54] = q));
    let J;
    t[55] !== K || t[56] !== q
        ? ((J = (0, b.jsxs)(`label`, {
              className: `flex items-center gap-2 text-sm`,
              children: [K, q],
          })),
          (t[55] = K),
          (t[56] = q),
          (t[57] = J))
        : (J = t[57]);
    let Y;
    t[58] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Y = (0, b.jsx)(ee, {})), (t[58] = Y))
        : (Y = t[58]);
    let X;
    t[59] === E.processing
        ? (X = t[60])
        : ((X = (0, b.jsx)(s, {
              type: `submit`,
              loading: E.processing,
              icon: Y,
              children: `Save Credentials`,
          })),
          (t[59] = E.processing),
          (t[60] = X));
    let Z;
    t[61] !== J || t[62] !== X
        ? ((Z = (0, b.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-3 pt-1`,
              children: [J, X],
          })),
          (t[61] = J),
          (t[62] = X),
          (t[63] = Z))
        : (Z = t[63]);
    let Q;
    t[64] !== O || t[65] !== B || t[66] !== W || t[67] !== Z
        ? ((Q = (0, b.jsx)(m, {
              children: (0, b.jsxs)(`form`, {
                  onSubmit: O,
                  className: `space-y-4`,
                  children: [B, W, Z],
              }),
          })),
          (t[64] = O),
          (t[65] = B),
          (t[66] = W),
          (t[67] = Z),
          (t[68] = Q))
        : (Q = t[68]);
    let $;
    return (
        t[69] !== z || t[70] !== Q
            ? (($ = (0, b.jsxs)(g, { children: [z, Q] })),
              (t[69] = z),
              (t[70] = Q),
              (t[71] = $))
            : ($ = t[71]),
        $
    );
}
function S(e) {
    let t = (0, y.c)(4),
        { credentials: n } = e,
        r;
    t[0] === n ? (r = t[1]) : ((r = n.map(C)), (t[0] = n), (t[1] = r));
    let i;
    return (
        t[2] === r
            ? (i = t[3])
            : ((i = (0, b.jsx)(`div`, { className: `space-y-4`, children: r })),
              (t[2] = r),
              (t[3] = i)),
        i
    );
}
function C(e) {
    return (0, b.jsx)(x, { item: e }, e.provider);
}
export { S as ApiCredentialsTab };
