import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { n as i, o as a } from './dist-BbC2gxNI.js';
import {
    A as o,
    Fn as s,
    Kn as c,
    d as l,
    k as u,
    kn as d,
    u as f,
} from './app-vZQhOQgb.js';
import { t as p } from './save-DbdcPGa9.js';
import { t as m } from './app-button-DAWzg1RC.js';
import { a as h, i as ee, n as g, r as _, t as v } from './card-yu7HIpAT.js';
import { t as y } from './checkbox-C203fnkL.js';
var b = t(),
    x = e(n(), 1),
    S = r();
function C(e) {
    return e
        .split(/[-_]/)
        .map((e) => e.charAt(0).toUpperCase() + e.slice(1))
        .join(` `);
}
function w(e) {
    let t = new Map();
    for (let n of e) {
        let [e] = n.split(`.`),
            r = e || `general`,
            i = t.get(r) ?? [];
        (i.push(n), t.set(r, i));
    }
    return Array.from(t.entries()).map(([e, t]) => ({
        group: e,
        label: C(e),
        permissions: t,
    }));
}
function T(e) {
    let t = (0, b.c)(22),
        { roles: n, allPermissions: r } = e,
        [a, o] = (0, x.useState)(n[0]?.id ?? null),
        c;
    t[0] !== n || t[1] !== a
        ? ((c = n.find((e) => e.id === a) ?? n[0] ?? null),
          (t[0] = n),
          (t[1] = a),
          (t[2] = c))
        : (c = t[2]);
    let l = c,
        u;
    t[3] === r ? (u = t[4]) : ((u = w(r)), (t[3] = r), (t[4] = u));
    let d = u,
        p;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = (0, S.jsx)(i, { title: `Roles & Permissions` })), (t[5] = p))
        : (p = t[5]);
    let m;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((m = (0, S.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, S.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Roles & Permissions`,
                  }),
                  (0, S.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Configure granular permissions for each staff role.`,
                  }),
              ],
          })),
          (t[6] = m))
        : (m = t[6]);
    let y;
    t[7] === n.length
        ? (y = t[8])
        : ((y = (0, S.jsxs)(f, {
              variant: `secondary`,
              children: [n.length, ` roles`],
          })),
          (t[7] = n.length),
          (t[8] = y));
    let C;
    t[9] === r.length
        ? (C = t[10])
        : ((C = (0, S.jsxs)(f, {
              variant: `outline`,
              children: [r.length, ` permissions`],
          })),
          (t[9] = r.length),
          (t[10] = C));
    let T;
    t[11] !== y || t[12] !== C
        ? ((T = (0, S.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
              children: [
                  m,
                  (0, S.jsxs)(`div`, {
                      className: `flex flex-wrap items-center gap-2 tabular-nums`,
                      children: [y, C],
                  }),
              ],
          })),
          (t[11] = y),
          (t[12] = C),
          (t[13] = T))
        : (T = t[13]);
    let D;
    t[14] !== l || t[15] !== r || t[16] !== d || t[17] !== n
        ? ((D = l
              ? (0, S.jsxs)(`div`, {
                    className: `grid items-start gap-6 lg:grid-cols-12`,
                    children: [
                        (0, S.jsxs)(v, {
                            className: `lg:col-span-4`,
                            children: [
                                (0, S.jsxs)(ee, {
                                    className: `border-b border-border pb-4`,
                                    children: [
                                        (0, S.jsx)(h, {
                                            children: `Staff Roles`,
                                        }),
                                        (0, S.jsx)(_, {
                                            children: `Select a role to manage its access matrix.`,
                                        }),
                                    ],
                                }),
                                (0, S.jsx)(g, {
                                    className: `divide-y divide-border pt-2`,
                                    children: n.map((e) => {
                                        let t = e.id === l.id;
                                        return (0, S.jsxs)(
                                            `button`,
                                            {
                                                type: `button`,
                                                onClick: () => o(e.id),
                                                'aria-current': t
                                                    ? `page`
                                                    : void 0,
                                                className: `flex w-full cursor-pointer items-center justify-between gap-3 py-3 text-left transition-[color,background-color,transform] focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${t ? `rounded-[10px] bg-secondary px-3 text-foreground` : `hover:bg-secondary/50 hover:px-3`}`,
                                                children: [
                                                    (0, S.jsxs)(`div`, {
                                                        className: `min-w-0 space-y-0.5`,
                                                        children: [
                                                            (0, S.jsxs)(`div`, {
                                                                className: `flex items-center gap-2`,
                                                                children: [
                                                                    (0, S.jsx)(
                                                                        s,
                                                                        {
                                                                            className: `size-4 shrink-0 ${t ? `text-primary` : `text-muted-foreground`}`,
                                                                        },
                                                                    ),
                                                                    (0, S.jsx)(
                                                                        `span`,
                                                                        {
                                                                            className: `truncate font-medium`,
                                                                            children:
                                                                                e.name,
                                                                        },
                                                                    ),
                                                                ],
                                                            }),
                                                            (0, S.jsxs)(`p`, {
                                                                className: `text-xs text-muted-foreground tabular-nums`,
                                                                children: [
                                                                    e
                                                                        .permissions
                                                                        .length,
                                                                    ` of`,
                                                                    ` `,
                                                                    r.length,
                                                                    ` `,
                                                                    `enabled`,
                                                                ],
                                                            }),
                                                        ],
                                                    }),
                                                    (0, S.jsxs)(f, {
                                                        variant: `outline`,
                                                        className: `shrink-0 tabular-nums`,
                                                        children: [
                                                            e.users_count,
                                                            ` staff`,
                                                        ],
                                                    }),
                                                ],
                                            },
                                            e.id,
                                        );
                                    }),
                                }),
                            ],
                        }),
                        (0, S.jsx)(`div`, {
                            className: `lg:col-span-8`,
                            children: (0, S.jsx)(
                                E,
                                {
                                    role: l,
                                    allPermissions: r,
                                    permissionGroups: d,
                                },
                                l.id,
                            ),
                        }),
                    ],
                })
              : (0, S.jsx)(v, {
                    children: (0, S.jsx)(g, {
                        className: `py-12 text-center text-sm text-muted-foreground`,
                        children: `No staff roles configured yet.`,
                    }),
                })),
          (t[14] = l),
          (t[15] = r),
          (t[16] = d),
          (t[17] = n),
          (t[18] = D))
        : (D = t[18]);
    let O;
    return (
        t[19] !== T || t[20] !== D
            ? ((O = (0, S.jsxs)(S.Fragment, {
                  children: [
                      p,
                      (0, S.jsxs)(`div`, {
                          className: `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [T, D],
                      }),
                  ],
              })),
              (t[19] = T),
              (t[20] = D),
              (t[21] = O))
            : (O = t[21]),
        O
    );
}
function E(e) {
    let t = (0, b.c)(70),
        { role: n, allPermissions: r, permissionGroups: i } = e,
        s;
    t[0] === n.permissions
        ? (s = t[1])
        : ((s = { permissions: n.permissions }),
          (t[0] = n.permissions),
          (t[1] = s));
    let {
            data: l,
            setData: u,
            put: x,
            processing: C,
            recentlySuccessful: w,
        } = a(s),
        T;
    t[2] !== l.permissions || t[3] !== u
        ? ((T = function (e, t) {
              t
                  ? u(`permissions`, Array.from(new Set([...l.permissions, e])))
                  : u(
                        `permissions`,
                        l.permissions.filter((t) => t !== e),
                    );
          }),
          (t[2] = l.permissions),
          (t[3] = u),
          (t[4] = T))
        : (T = t[4]);
    let E = T,
        D;
    t[5] !== l.permissions || t[6] !== u
        ? ((D = function (e, t) {
              if (t)
                  u(
                      `permissions`,
                      Array.from(new Set([...l.permissions, ...e])),
                  );
              else {
                  let t = new Set(e);
                  u(
                      `permissions`,
                      l.permissions.filter((e) => !t.has(e)),
                  );
              }
          }),
          (t[5] = l.permissions),
          (t[6] = u),
          (t[7] = D))
        : (D = t[7]);
    let O = D,
        k;
    t[8] !== x || t[9] !== n.id
        ? ((k = function (e) {
              (e.preventDefault(), x(o.url(n.id), { preserveScroll: !0 }));
          }),
          (t[8] = x),
          (t[9] = n.id),
          (t[10] = k))
        : (k = t[10]);
    let A = k,
        j;
    t[11] === n.name
        ? (j = t[12])
        : ((j = (0, S.jsx)(`span`, { children: n.name })),
          (t[11] = n.name),
          (t[12] = j));
    let M;
    t[13] === n.users_count
        ? (M = t[14])
        : ((M = (0, S.jsxs)(f, {
              variant: `outline`,
              className: `tabular-nums`,
              children: [n.users_count, ` staff`],
          })),
          (t[13] = n.users_count),
          (t[14] = M));
    let N;
    t[15] !== j || t[16] !== M
        ? ((N = (0, S.jsxs)(h, {
              className: `flex items-center gap-2`,
              children: [j, M],
          })),
          (t[15] = j),
          (t[16] = M),
          (t[17] = N))
        : (N = t[17]);
    let P;
    t[18] !== r.length || t[19] !== l.permissions.length
        ? ((P = (0, S.jsxs)(_, {
              className: `tabular-nums`,
              children: [
                  l.permissions.length,
                  ` of `,
                  r.length,
                  ` `,
                  `permissions enabled`,
              ],
          })),
          (t[18] = r.length),
          (t[19] = l.permissions.length),
          (t[20] = P))
        : (P = t[20]);
    let F;
    t[21] !== N || t[22] !== P
        ? ((F = (0, S.jsxs)(`div`, {
              className: `space-y-1`,
              children: [N, P],
          })),
          (t[21] = N),
          (t[22] = P),
          (t[23] = F))
        : (F = t[23]);
    let I;
    t[24] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = (0, S.jsx)(c, {})), (t[24] = I))
        : (I = t[24]);
    let L;
    t[25] !== r || t[26] !== u
        ? ((L = () => u(`permissions`, r)),
          (t[25] = r),
          (t[26] = u),
          (t[27] = L))
        : (L = t[27]);
    let R = l.permissions.length === r.length,
        z;
    t[28] !== L || t[29] !== R
        ? ((z = (0, S.jsx)(m, {
              type: `button`,
              size: `sm`,
              variant: `outline`,
              icon: I,
              onClick: L,
              disabled: R,
              className: `h-8`,
              children: `Enable all`,
          })),
          (t[28] = L),
          (t[29] = R),
          (t[30] = z))
        : (z = t[30]);
    let B;
    t[31] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, S.jsx)(d, {})), (t[31] = B))
        : (B = t[31]);
    let V;
    t[32] === u
        ? (V = t[33])
        : ((V = () => u(`permissions`, [])), (t[32] = u), (t[33] = V));
    let H = l.permissions.length === 0,
        U;
    t[34] !== V || t[35] !== H
        ? ((U = (0, S.jsx)(m, {
              type: `button`,
              size: `sm`,
              variant: `outline`,
              icon: B,
              onClick: V,
              disabled: H,
              className: `h-8`,
              children: `Clear`,
          })),
          (t[34] = V),
          (t[35] = H),
          (t[36] = U))
        : (U = t[36]);
    let W;
    t[37] !== z || t[38] !== U
        ? ((W = (0, S.jsxs)(`div`, {
              className: `flex flex-wrap items-center gap-2`,
              children: [z, U],
          })),
          (t[37] = z),
          (t[38] = U),
          (t[39] = W))
        : (W = t[39]);
    let G;
    t[40] !== W || t[41] !== F
        ? ((G = (0, S.jsxs)(ee, {
              className: `flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between`,
              children: [F, W],
          })),
          (t[40] = W),
          (t[41] = F),
          (t[42] = G))
        : (G = t[42]);
    let K;
    if (t[43] !== l.permissions || t[44] !== i || t[45] !== O || t[46] !== E) {
        let e;
        (t[48] !== l.permissions || t[49] !== O || t[50] !== E
            ? ((e = (e) => {
                  let t = e.permissions.filter((e) =>
                          l.permissions.includes(e),
                      ).length,
                      n = t === e.permissions.length;
                  return (0, S.jsxs)(
                      `section`,
                      {
                          className: `space-y-3 border-b border-border pb-5 last:border-b-0 last:pb-0`,
                          children: [
                              (0, S.jsxs)(`div`, {
                                  className: `flex flex-wrap items-center justify-between gap-2`,
                                  children: [
                                      (0, S.jsxs)(`div`, {
                                          className: `flex items-center gap-2`,
                                          children: [
                                              (0, S.jsx)(`h2`, {
                                                  className: `text-sm font-semibold text-foreground`,
                                                  children: e.label,
                                              }),
                                              (0, S.jsxs)(`span`, {
                                                  className: `font-mono text-xs text-muted-foreground tabular-nums`,
                                                  children: [
                                                      t,
                                                      `/`,
                                                      e.permissions.length,
                                                  ],
                                              }),
                                          ],
                                      }),
                                      (0, S.jsx)(`button`, {
                                          type: `button`,
                                          onClick: () => O(e.permissions, !n),
                                          className: `cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98]`,
                                          children: n
                                              ? `Deselect group`
                                              : `Select group`,
                                      }),
                                  ],
                              }),
                              (0, S.jsx)(`div`, {
                                  className: `grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3`,
                                  children: e.permissions.map((e) => {
                                      let t = l.permissions.includes(e);
                                      return (0, S.jsxs)(
                                          `label`,
                                          {
                                              className: `flex cursor-pointer items-center gap-2.5 rounded-[10px] border px-3 py-2.5 text-xs font-medium transition-colors ${t ? `border-primary/40 bg-secondary/70 text-foreground` : `border-border bg-background text-muted-foreground hover:bg-secondary/40 hover:text-foreground`}`,
                                              children: [
                                                  (0, S.jsx)(y, {
                                                      checked: t,
                                                      onCheckedChange: (t) =>
                                                          E(e, t === !0),
                                                  }),
                                                  (0, S.jsx)(`span`, {
                                                      className: `truncate font-mono`,
                                                      children: e,
                                                  }),
                                              ],
                                          },
                                          e,
                                      );
                                  }),
                              }),
                          ],
                      },
                      e.group,
                  );
              }),
              (t[48] = l.permissions),
              (t[49] = O),
              (t[50] = E),
              (t[51] = e))
            : (e = t[51]),
            (K = i.map(e)),
            (t[43] = l.permissions),
            (t[44] = i),
            (t[45] = O),
            (t[46] = E),
            (t[47] = K));
    } else K = t[47];
    let q;
    t[52] === K
        ? (q = t[53])
        : ((q = (0, S.jsx)(`div`, { className: `space-y-5`, children: K })),
          (t[52] = K),
          (t[53] = q));
    let J;
    t[54] === w
        ? (J = t[55])
        : ((J =
              w &&
              (0, S.jsx)(`span`, {
                  className: `text-xs font-medium text-muted-foreground`,
                  children: `Saved`,
              })),
          (t[54] = w),
          (t[55] = J));
    let Y;
    t[56] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Y = (0, S.jsx)(p, {})), (t[56] = Y))
        : (Y = t[56]);
    let X;
    t[57] !== C || t[58] !== n.name
        ? ((X = (0, S.jsxs)(m, {
              type: `submit`,
              loading: C,
              icon: Y,
              children: [`Save `, n.name],
          })),
          (t[57] = C),
          (t[58] = n.name),
          (t[59] = X))
        : (X = t[59]);
    let Z;
    t[60] !== J || t[61] !== X
        ? ((Z = (0, S.jsxs)(`div`, {
              className: `flex items-center justify-end gap-3 border-t border-border pt-4`,
              children: [J, X],
          })),
          (t[60] = J),
          (t[61] = X),
          (t[62] = Z))
        : (Z = t[62]);
    let Q;
    t[63] !== A || t[64] !== q || t[65] !== Z
        ? ((Q = (0, S.jsx)(g, {
              className: `pt-5`,
              children: (0, S.jsxs)(`form`, {
                  onSubmit: A,
                  className: `space-y-6`,
                  children: [q, Z],
              }),
          })),
          (t[63] = A),
          (t[64] = q),
          (t[65] = Z),
          (t[66] = Q))
        : (Q = t[66]);
    let $;
    return (
        t[67] !== G || t[68] !== Q
            ? (($ = (0, S.jsxs)(v, { children: [G, Q] })),
              (t[67] = G),
              (t[68] = Q),
              (t[69] = $))
            : ($ = t[69]),
        $
    );
}
T.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: l() },
        { title: `Roles & Permissions`, href: u() },
    ],
};
export { T as default };
