import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i, n as a } from './dist-BbC2gxNI.js';
import { t as o } from './status-badge-Cl7L3ahM.js';
import {
    Jt as s,
    Tn as c,
    Yt as l,
    d as u,
    qt as d,
    u as f,
} from './app-vZQhOQgb.js';
import { t as p } from './button-CA1PmE-k.js';
import { a as m, i as h, n as g, t as _ } from './card-yu7HIpAT.js';
var v = t(),
    y = e(n(), 1),
    b = r();
function x(e) {
    let t = (0, v.c)(42),
        { customer: n } = e,
        [r, s] = (0, y.useState)(``),
        u = n.status === `active` ? `blocked` : `active`,
        d = `Customer ${n.display_name}`,
        f;
    t[0] === d
        ? (f = t[1])
        : ((f = (0, b.jsx)(a, { title: d })), (t[0] = d), (t[1] = f));
    let x;
    t[2] === n.display_name
        ? (x = t[3])
        : ((x = (0, b.jsx)(`h1`, {
              className: `text-2xl font-bold tracking-tight`,
              children: n.display_name,
          })),
          (t[2] = n.display_name),
          (t[3] = x));
    let C = n.phone ?? `No phone`,
        w = n.email ? ` · ${n.email}` : ``,
        T;
    t[4] !== C || t[5] !== w
        ? ((T = (0, b.jsxs)(`p`, {
              className: `text-sm text-muted-foreground`,
              children: [C, w],
          })),
          (t[4] = C),
          (t[5] = w),
          (t[6] = T))
        : (T = t[6]);
    let E;
    t[7] !== x || t[8] !== T
        ? ((E = (0, b.jsxs)(`div`, { children: [x, T] })),
          (t[7] = x),
          (t[8] = T),
          (t[9] = E))
        : (E = t[9]);
    let D;
    t[10] === n.status
        ? (D = t[11])
        : ((D = (0, b.jsx)(o, { status: n.status })),
          (t[10] = n.status),
          (t[11] = D));
    let O;
    t[12] !== E || t[13] !== D
        ? ((O = (0, b.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-4`,
              children: [E, D],
          })),
          (t[12] = E),
          (t[13] = D),
          (t[14] = O))
        : (O = t[14]);
    let k;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, b.jsx)(h, {
              children: (0, b.jsx)(m, { children: `Account Access Control` }),
          })),
          (t[15] = k))
        : (k = t[15]);
    let A;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (e) => s(e.target.value)), (t[16] = A))
        : (A = t[16]);
    let j;
    t[17] === r
        ? (j = t[18])
        : ((j = (0, b.jsx)(c, {
              placeholder: `Reason for status change...`,
              value: r,
              onChange: A,
              className: `max-w-sm`,
          })),
          (t[17] = r),
          (t[18] = j));
    let M = u === `blocked` ? `destructive` : `default`,
        N;
    t[19] !== n.id || t[20] !== u || t[21] !== r
        ? ((N = () =>
              i.patch(
                  l.url(n.id),
                  { status: u, reason: r },
                  { preserveScroll: !0 },
              )),
          (t[19] = n.id),
          (t[20] = u),
          (t[21] = r),
          (t[22] = N))
        : (N = t[22]);
    let P = u === `blocked` ? `Block Customer` : `Reactivate Customer`,
        F;
    t[23] !== M || t[24] !== N || t[25] !== P
        ? ((F = (0, b.jsx)(p, {
              type: `button`,
              variant: M,
              onClick: N,
              children: P,
          })),
          (t[23] = M),
          (t[24] = N),
          (t[25] = P),
          (t[26] = F))
        : (F = t[26]);
    let I;
    t[27] !== j || t[28] !== F
        ? ((I = (0, b.jsxs)(_, {
              children: [
                  k,
                  (0, b.jsxs)(g, {
                      className: `flex flex-wrap items-center gap-3`,
                      children: [j, F],
                  }),
              ],
          })),
          (t[27] = j),
          (t[28] = F),
          (t[29] = I))
        : (I = t[29]);
    let L;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, b.jsx)(h, {
              children: (0, b.jsx)(m, { children: `Saved Addresses` }),
          })),
          (t[30] = L))
        : (L = t[30]);
    let R;
    t[31] === n.addresses
        ? (R = t[32])
        : ((R =
              n.addresses.length === 0
                  ? (0, b.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: `No saved addresses.`,
                    })
                  : n.addresses.map(S)),
          (t[31] = n.addresses),
          (t[32] = R));
    let z;
    t[33] === R
        ? (z = t[34])
        : ((z = (0, b.jsxs)(_, {
              children: [
                  L,
                  (0, b.jsx)(g, { className: `divide-y`, children: R }),
              ],
          })),
          (t[33] = R),
          (t[34] = z));
    let B;
    t[35] !== I || t[36] !== z || t[37] !== O
        ? ((B = (0, b.jsxs)(`div`, {
              className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
              children: [O, I, z],
          })),
          (t[35] = I),
          (t[36] = z),
          (t[37] = O),
          (t[38] = B))
        : (B = t[38]);
    let V;
    return (
        t[39] !== f || t[40] !== B
            ? ((V = (0, b.jsxs)(b.Fragment, { children: [f, B] })),
              (t[39] = f),
              (t[40] = B),
              (t[41] = V))
            : (V = t[41]),
        V
    );
}
function S(e) {
    return (0, b.jsxs)(
        `div`,
        {
            className: `flex items-center justify-between py-3 text-sm`,
            children: [
                (0, b.jsxs)(`div`, {
                    children: [
                        (0, b.jsxs)(`p`, {
                            className: `font-medium`,
                            children: [
                                e.label,
                                ` `,
                                e.is_default &&
                                    (0, b.jsx)(f, {
                                        variant: `secondary`,
                                        children: `Default`,
                                    }),
                            ],
                        }),
                        (0, b.jsxs)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: [
                                e.address_text,
                                ` (`,
                                e.latitude,
                                `, `,
                                e.longitude,
                                `)`,
                            ],
                        }),
                    ],
                }),
                (0, b.jsx)(f, {
                    variant: `outline`,
                    children: e.zone_name ?? `Out of zone`,
                }),
            ],
        },
        e.id,
    );
}
x.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: u() },
        { title: `Customers`, href: d() },
        { title: `Customer Details`, href: s(1) },
    ],
};
export { x as default };
