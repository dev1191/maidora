import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { n as i } from './dist-BbC2gxNI.js';
import { t as a } from './createLucideIcon-i3ETMZdy.js';
import { Vn as o, d as s, u as c, wt as l } from './app-vZQhOQgb.js';
import { t as u } from './sparkles-BrAjKbFm.js';
import { i as d, n as f, r as p, t as m } from './tabs-JYgNGsfg.js';
import { AddonPartial as h } from './addon-DJ3gen4h.js';
import { CategoryPartial as g } from './category-Cg9RtzRD.js';
import { PackagePartial as _ } from './package-BDDBbYKa.js';
import { ServicePartial as v } from './service-BtwDdrFw.js';
var y = a(`FolderTree`, [
        [
            `path`,
            {
                d: `M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z`,
                key: `hod4my`,
            },
        ],
        [
            `path`,
            {
                d: `M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z`,
                key: `w4yl2u`,
            },
        ],
        [`path`, { d: `M3 5a2 2 0 0 0 2 2h3`, key: `f2jnh7` }],
        [`path`, { d: `M3 3v13a2 2 0 0 0 2 2h3`, key: `k8epm1` }],
    ]),
    b = a(`Package`, [
        [
            `path`,
            {
                d: `M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z`,
                key: `1a0edw`,
            },
        ],
        [`path`, { d: `M12 22V12`, key: `d0xqtd` }],
        [`polyline`, { points: `3.29 7 12 12 20.71 7`, key: `ousv84` }],
        [`path`, { d: `m7.5 4.27 9 5.15`, key: `1c824w` }],
    ]),
    x = t(),
    S = e(n(), 1),
    C = r();
function w(e) {
    let t = (0, x.c)(57),
        { categories: n, services: r, packages: a, addons: s } = e,
        [l, w] = (0, S.useState)(`services`),
        T;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, C.jsx)(i, { title: `Service Catalog` })), (t[0] = T))
        : (T = t[0]);
    let E;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, C.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, C.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Service Catalog`,
                  }),
                  (0, C.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Manage categories, services, packages, and add-ons.`,
                  }),
              ],
          })),
          (t[1] = E))
        : (E = t[1]);
    let D;
    t[2] === n.length
        ? (D = t[3])
        : ((D = (0, C.jsxs)(c, {
              variant: `secondary`,
              children: [n.length, ` categories`],
          })),
          (t[2] = n.length),
          (t[3] = D));
    let O;
    t[4] === r.length
        ? (O = t[5])
        : ((O = (0, C.jsxs)(c, {
              variant: `secondary`,
              children: [r.length, ` services`],
          })),
          (t[4] = r.length),
          (t[5] = O));
    let k;
    t[6] === a.length
        ? (k = t[7])
        : ((k = (0, C.jsxs)(c, {
              variant: `outline`,
              children: [a.length, ` packages`],
          })),
          (t[6] = a.length),
          (t[7] = k));
    let A;
    t[8] === s.length
        ? (A = t[9])
        : ((A = (0, C.jsxs)(c, {
              variant: `outline`,
              children: [s.length, ` add-ons`],
          })),
          (t[8] = s.length),
          (t[9] = A));
    let j;
    t[10] !== D || t[11] !== O || t[12] !== k || t[13] !== A
        ? ((j = (0, C.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
              children: [
                  E,
                  (0, C.jsxs)(`div`, {
                      className: `flex flex-wrap items-center gap-2`,
                      children: [D, O, k, A],
                  }),
              ],
          })),
          (t[10] = D),
          (t[11] = O),
          (t[12] = k),
          (t[13] = A),
          (t[14] = j))
        : (j = t[14]);
    let M;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (e) => w(e)), (t[15] = M))
        : (M = t[15]);
    let N, P;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((P = (0, C.jsx)(y, { className: `size-4` })),
          (N = (0, C.jsx)(`span`, { children: `Categories` })),
          (t[16] = N),
          (t[17] = P))
        : ((N = t[16]), (P = t[17]));
    let F;
    t[18] === n.length
        ? (F = t[19])
        : ((F = (0, C.jsxs)(d, {
              value: `categories`,
              children: [
                  P,
                  N,
                  (0, C.jsx)(c, {
                      variant: `secondary`,
                      className: `ml-1 bg-background/80 px-1.5 py-0 text-[11px] text-foreground tabular-nums group-data-[state=active]:bg-primary-foreground/20 group-data-[state=active]:text-primary-foreground`,
                      children: n.length,
                  }),
              ],
          })),
          (t[18] = n.length),
          (t[19] = F));
    let I, L;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = (0, C.jsx)(u, { className: `size-4` })),
          (L = (0, C.jsx)(`span`, { children: `Services` })),
          (t[20] = I),
          (t[21] = L))
        : ((I = t[20]), (L = t[21]));
    let R;
    t[22] === r.length
        ? (R = t[23])
        : ((R = (0, C.jsxs)(d, {
              value: `services`,
              children: [
                  I,
                  L,
                  (0, C.jsx)(c, {
                      variant: `secondary`,
                      className: `ml-1 bg-background/80 px-1.5 py-0 text-[11px] text-foreground tabular-nums group-data-[state=active]:bg-primary-foreground/20 group-data-[state=active]:text-primary-foreground`,
                      children: r.length,
                  }),
              ],
          })),
          (t[22] = r.length),
          (t[23] = R));
    let z, B;
    t[24] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((z = (0, C.jsx)(b, { className: `size-4` })),
          (B = (0, C.jsx)(`span`, { children: `Packages` })),
          (t[24] = z),
          (t[25] = B))
        : ((z = t[24]), (B = t[25]));
    let V;
    t[26] === a.length
        ? (V = t[27])
        : ((V = (0, C.jsxs)(d, {
              value: `packages`,
              children: [
                  z,
                  B,
                  (0, C.jsx)(c, {
                      variant: `secondary`,
                      className: `ml-1 bg-background/80 px-1.5 py-0 text-[11px] text-foreground tabular-nums group-data-[state=active]:bg-primary-foreground/20 group-data-[state=active]:text-primary-foreground`,
                      children: a.length,
                  }),
              ],
          })),
          (t[26] = a.length),
          (t[27] = V));
    let H, U;
    t[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((H = (0, C.jsx)(o, { className: `size-4` })),
          (U = (0, C.jsx)(`span`, { children: `Add-ons` })),
          (t[28] = H),
          (t[29] = U))
        : ((H = t[28]), (U = t[29]));
    let W;
    t[30] === s.length
        ? (W = t[31])
        : ((W = (0, C.jsxs)(d, {
              value: `addons`,
              children: [
                  H,
                  U,
                  (0, C.jsx)(c, {
                      variant: `secondary`,
                      className: `ml-1 bg-background/80 px-1.5 py-0 text-[11px] text-foreground tabular-nums group-data-[state=active]:bg-primary-foreground/20 group-data-[state=active]:text-primary-foreground`,
                      children: s.length,
                  }),
              ],
          })),
          (t[30] = s.length),
          (t[31] = W));
    let G;
    t[32] !== F || t[33] !== R || t[34] !== V || t[35] !== W
        ? ((G = (0, C.jsxs)(p, {
              className: `h-auto w-full flex-wrap justify-start gap-1 p-1 sm:w-fit`,
              children: [F, R, V, W],
          })),
          (t[32] = F),
          (t[33] = R),
          (t[34] = V),
          (t[35] = W),
          (t[36] = G))
        : (G = t[36]);
    let K;
    t[37] === n
        ? (K = t[38])
        : ((K = (0, C.jsx)(f, {
              value: `categories`,
              children: (0, C.jsx)(g, { categories: n }),
          })),
          (t[37] = n),
          (t[38] = K));
    let q;
    t[39] !== n || t[40] !== r
        ? ((q = (0, C.jsx)(f, {
              value: `services`,
              children: (0, C.jsx)(v, { categories: n, services: r }),
          })),
          (t[39] = n),
          (t[40] = r),
          (t[41] = q))
        : (q = t[41]);
    let J;
    t[42] !== a || t[43] !== r
        ? ((J = (0, C.jsx)(f, {
              value: `packages`,
              children: (0, C.jsx)(_, { services: r, packages: a }),
          })),
          (t[42] = a),
          (t[43] = r),
          (t[44] = J))
        : (J = t[44]);
    let Y;
    t[45] === s
        ? (Y = t[46])
        : ((Y = (0, C.jsx)(f, {
              value: `addons`,
              children: (0, C.jsx)(h, { addons: s }),
          })),
          (t[45] = s),
          (t[46] = Y));
    let X;
    t[47] !== G ||
    t[48] !== K ||
    t[49] !== q ||
    t[50] !== J ||
    t[51] !== Y ||
    t[52] !== l
        ? ((X = (0, C.jsxs)(m, {
              value: l,
              onValueChange: M,
              className: `gap-6`,
              children: [G, K, q, J, Y],
          })),
          (t[47] = G),
          (t[48] = K),
          (t[49] = q),
          (t[50] = J),
          (t[51] = Y),
          (t[52] = l),
          (t[53] = X))
        : (X = t[53]);
    let Z;
    return (
        t[54] !== X || t[55] !== j
            ? ((Z = (0, C.jsxs)(C.Fragment, {
                  children: [
                      T,
                      (0, C.jsxs)(`div`, {
                          className: `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [j, X],
                      }),
                  ],
              })),
              (t[54] = X),
              (t[55] = j),
              (t[56] = Z))
            : (Z = t[56]),
        Z
    );
}
w.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: s() },
        { title: `Service Catalog`, href: l() },
    ],
};
export { w as default };
