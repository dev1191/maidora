import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i, n as a } from './dist-BbC2gxNI.js';
import { t as o } from './mail-DPlFtxvN.js';
import { t as s } from './pencil-CcfdWsuJ.js';
import { t as c } from './plus-Dy-yH_lE.js';
import { t as l } from './trash-2-Dbo1Vy7k.js';
import { t as u } from './app-button-DAWzg1RC.js';
import { t as d } from './app-input-ZmafDdP4.js';
import { t as f } from './app-select-DOtIdnTK.js';
import { v as p, x as m, y as h } from './app-vZQhOQgb.js';
import {
    CHANNEL_LABELS as g,
    TemplateForm as _,
} from './template-form-D1uIWshV.js';
var v = t(),
    y = e(n(), 1),
    b = r();
function x(e) {
    let t = (0, v.c)(41),
        { templates: n, filters: r, channels: x } = e,
        [C, w] = (0, y.useState)(r.search),
        [T, E] = (0, y.useState)(r.channel),
        [D, O] = (0, y.useState)(null),
        [k, A] = (0, y.useState)(!1),
        j;
    t[0] !== T || t[1] !== C
        ? ((j = function (e, t) {
              let n = e === void 0 ? C : e,
                  r = t === void 0 ? T : t;
              i.get(
                  h.url({
                      query: { search: n || void 0, channel: r || void 0 },
                  }),
                  {},
                  { preserveState: !0, replace: !0 },
              );
          }),
          (t[0] = T),
          (t[1] = C),
          (t[2] = j))
        : (j = t[2]);
    let M = j,
        N;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = function () {
              (O(null), A(!0));
          }),
          (t[3] = N))
        : (N = t[3]);
    let P = N,
        F;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = function (e) {
              (O(e), A(!0));
          }),
          (t[4] = F))
        : (F = t[4]);
    let I = F,
        L;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, b.jsx)(a, { title: `Notification Templates` })), (t[5] = L))
        : (L = t[5]);
    let R;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (0, b.jsxs)(`h1`, {
              className: `flex items-center gap-2 text-xl font-semibold text-neutral-900 dark:text-neutral-100`,
              children: [
                  (0, b.jsx)(o, { className: `h-5 w-5 text-brand-500` }),
                  `Notification Templates`,
              ],
          })),
          (t[6] = R))
        : (R = t[6]);
    let z;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((z = (0, b.jsxs)(`div`, {
              children: [
                  R,
                  (0, b.jsxs)(`p`, {
                      className: `mt-1 text-sm text-neutral-500 dark:text-neutral-400`,
                      children: [
                          `Manage email, push, SMS, and in-app notification templates with `,
                          (0, b.jsx)(`code`, { children: `{{variable}}` }),
                          ` `,
                          `placeholders.`,
                      ],
                  }),
              ],
          })),
          (t[7] = z))
        : (z = t[7]);
    let B;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, b.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-4`,
              children: [
                  z,
                  (0, b.jsxs)(u, {
                      type: `button`,
                      onClick: P,
                      children: [
                          (0, b.jsx)(c, { className: `mr-1.5 h-4 w-4` }),
                          `New Template`,
                      ],
                  }),
              ],
          })),
          (t[8] = B))
        : (B = t[8]);
    let V;
    t[9] !== M || t[10] !== T
        ? ((V = (e) => {
              let t = e.target.value;
              (w(t), M(t, T));
          }),
          (t[9] = M),
          (t[10] = T),
          (t[11] = V))
        : (V = t[11]);
    let H;
    t[12] !== C || t[13] !== V
        ? ((H = (0, b.jsx)(`div`, {
              className: `min-w-[220px] flex-1`,
              children: (0, b.jsx)(d, {
                  label: `Search`,
                  placeholder: `Search by key, name, or subject...`,
                  value: C,
                  onChange: V,
              }),
          })),
          (t[12] = C),
          (t[13] = V),
          (t[14] = H))
        : (H = t[14]);
    let U;
    t[15] !== M || t[16] !== C
        ? ((U = (e) => {
              (E(e), M(C, e));
          }),
          (t[15] = M),
          (t[16] = C),
          (t[17] = U))
        : (U = t[17]);
    let W;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((W = (0, b.jsx)(`option`, { value: ``, children: `All channels` })),
          (t[18] = W))
        : (W = t[18]);
    let G;
    t[19] === x ? (G = t[20]) : ((G = x.map(S)), (t[19] = x), (t[20] = G));
    let K;
    t[21] !== T || t[22] !== U || t[23] !== G
        ? ((K = (0, b.jsx)(`div`, {
              className: `w-48`,
              children: (0, b.jsxs)(f, {
                  label: `Channel`,
                  value: T,
                  onValueChange: U,
                  children: [W, G],
              }),
          })),
          (t[21] = T),
          (t[22] = U),
          (t[23] = G),
          (t[24] = K))
        : (K = t[24]);
    let q;
    t[25] !== K || t[26] !== H
        ? ((q = (0, b.jsxs)(`div`, {
              className: `flex flex-wrap items-end gap-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900`,
              children: [H, K],
          })),
          (t[25] = K),
          (t[26] = H),
          (t[27] = q))
        : (q = t[27]);
    let J;
    t[28] !== x || t[29] !== D || t[30] !== k
        ? ((J =
              k &&
              (0, b.jsx)(
                  _,
                  {
                      editing: D,
                      channels: x,
                      onCancel: () => {
                          (A(!1), O(null));
                      },
                      onSuccess: () => {
                          (A(!1), O(null));
                      },
                  },
                  D?.id ?? `new`,
              )),
          (t[28] = x),
          (t[29] = D),
          (t[30] = k),
          (t[31] = J))
        : (J = t[31]);
    let Y;
    t[32] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Y = (0, b.jsx)(`thead`, {
              className: `border-b border-neutral-200 bg-neutral-50 text-xs uppercase text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400`,
              children: (0, b.jsxs)(`tr`, {
                  children: [
                      (0, b.jsx)(`th`, {
                          className: `px-4 py-3`,
                          children: `Key / Name`,
                      }),
                      (0, b.jsx)(`th`, {
                          className: `px-4 py-3`,
                          children: `Channel`,
                      }),
                      (0, b.jsx)(`th`, {
                          className: `px-4 py-3`,
                          children: `Subject`,
                      }),
                      (0, b.jsx)(`th`, {
                          className: `px-4 py-3`,
                          children: `Status`,
                      }),
                      (0, b.jsx)(`th`, {
                          className: `px-4 py-3 text-right`,
                          children: `Actions`,
                      }),
                  ],
              }),
          })),
          (t[32] = Y))
        : (Y = t[32]);
    let X;
    t[33] === n
        ? (X = t[34])
        : ((X =
              n.length === 0
                  ? (0, b.jsx)(`tr`, {
                        children: (0, b.jsx)(`td`, {
                            colSpan: 5,
                            className: `px-4 py-8 text-center text-neutral-500`,
                            children: `No notification templates found.`,
                        }),
                    })
                  : n.map((e) =>
                        (0, b.jsxs)(
                            `tr`,
                            {
                                className: `hover:bg-neutral-50/70 dark:hover:bg-neutral-800/40`,
                                children: [
                                    (0, b.jsxs)(`td`, {
                                        className: `px-4 py-3`,
                                        children: [
                                            (0, b.jsx)(`div`, {
                                                className: `font-medium text-neutral-900 dark:text-neutral-100`,
                                                children: e.name,
                                            }),
                                            (0, b.jsx)(`div`, {
                                                className: `font-mono text-xs text-neutral-500`,
                                                children: e.key,
                                            }),
                                        ],
                                    }),
                                    (0, b.jsx)(`td`, {
                                        className: `px-4 py-3`,
                                        children: (0, b.jsx)(`span`, {
                                            className: `rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300`,
                                            children: g[e.channel] ?? e.channel,
                                        }),
                                    }),
                                    (0, b.jsx)(`td`, {
                                        className: `max-w-xs truncate px-4 py-3 text-neutral-600 dark:text-neutral-300`,
                                        children: e.subject || `—`,
                                    }),
                                    (0, b.jsx)(`td`, {
                                        className: `px-4 py-3`,
                                        children: (0, b.jsx)(`button`, {
                                            type: `button`,
                                            onClick: () =>
                                                i.patch(
                                                    m.url(e.id),
                                                    {},
                                                    { preserveScroll: !0 },
                                                ),
                                            children: (0, b.jsx)(`span`, {
                                                className: `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${e.is_active ? `bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300` : `bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400`}`,
                                                children: e.is_active
                                                    ? `Active`
                                                    : `Inactive`,
                                            }),
                                        }),
                                    }),
                                    (0, b.jsx)(`td`, {
                                        className: `px-4 py-3 text-right`,
                                        children: (0, b.jsxs)(`div`, {
                                            className: `inline-flex items-center gap-2`,
                                            children: [
                                                (0, b.jsx)(`button`, {
                                                    type: `button`,
                                                    onClick: () => I(e),
                                                    className: `rounded p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-neutral-100`,
                                                    title: `Edit`,
                                                    children: (0, b.jsx)(s, {
                                                        className: `h-4 w-4`,
                                                    }),
                                                }),
                                                (0, b.jsx)(`button`, {
                                                    type: `button`,
                                                    onClick: () => {
                                                        confirm(
                                                            `Delete template "${e.key}"?`,
                                                        ) &&
                                                            i.delete(
                                                                p.url(e.id),
                                                                {
                                                                    preserveScroll:
                                                                        !0,
                                                                },
                                                            );
                                                    },
                                                    className: `rounded p-1.5 text-neutral-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40`,
                                                    title: `Delete`,
                                                    children: (0, b.jsx)(l, {
                                                        className: `h-4 w-4`,
                                                    }),
                                                }),
                                            ],
                                        }),
                                    }),
                                ],
                            },
                            e.id,
                        ),
                    )),
          (t[33] = n),
          (t[34] = X));
    let Z;
    t[35] === X
        ? (Z = t[36])
        : ((Z = (0, b.jsx)(`div`, {
              className: `overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900`,
              children: (0, b.jsxs)(`table`, {
                  className: `w-full text-left text-sm`,
                  children: [
                      Y,
                      (0, b.jsx)(`tbody`, {
                          className: `divide-y divide-neutral-200 dark:divide-neutral-800`,
                          children: X,
                      }),
                  ],
              }),
          })),
          (t[35] = X),
          (t[36] = Z));
    let Q;
    return (
        t[37] !== q || t[38] !== J || t[39] !== Z
            ? ((Q = (0, b.jsxs)(`div`, {
                  className: `space-y-6 p-6`,
                  children: [L, B, q, J, Z],
              })),
              (t[37] = q),
              (t[38] = J),
              (t[39] = Z),
              (t[40] = Q))
            : (Q = t[40]),
        Q
    );
}
function S(e) {
    return (0, b.jsx)(`option`, { value: e, children: g[e] ?? e }, e);
}
export { x as default };
