import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i, n as a } from './dist-BbC2gxNI.js';
import { t as o } from './data-table-pagination-Bin332nW.js';
import { O as s, Tn as c, d as l, u } from './app-vZQhOQgb.js';
import { t as d } from './button-CA1PmE-k.js';
import { a as f, i as p, n as m, t as h } from './card-yu7HIpAT.js';
var g = t(),
    _ = e(n(), 1),
    v = r();
function y(e) {
    let t = (0, g.c)(31),
        { logs: n, logNames: r, filters: l } = e,
        [u, y] = (0, _.useState)(l.search),
        [S, C] = (0, _.useState)(l.log_name),
        w;
    t[0] !== S || t[1] !== u
        ? ((w = function (e) {
              (e.preventDefault(),
                  i.get(
                      s().url,
                      { search: u, log_name: S },
                      { preserveState: !0, replace: !0 },
                  ));
          }),
          (t[0] = S),
          (t[1] = u),
          (t[2] = w))
        : (w = t[2]);
    let T = w,
        E;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, v.jsx)(a, { title: `Audit Logs` })), (t[3] = E))
        : (E = t[3]);
    let D;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, v.jsxs)(`div`, {
              children: [
                  (0, v.jsx)(`h1`, {
                      className: `text-2xl font-bold tracking-tight`,
                      children: `Audit Logs`,
                  }),
                  (0, v.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Trace sensitive administrative actions, approvals, and configuration changes.`,
                  }),
              ],
          })),
          (t[4] = D))
        : (D = t[4]);
    let O;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = (0, v.jsx)(f, { children: `Activity Trail` })), (t[5] = O))
        : (O = t[5]);
    let k;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (e) => y(e.target.value)), (t[6] = k))
        : (k = t[6]);
    let A;
    t[7] === u
        ? (A = t[8])
        : ((A = (0, v.jsx)(c, {
              placeholder: `Search descriptions...`,
              value: u,
              onChange: k,
              className: `max-w-xs`,
          })),
          (t[7] = u),
          (t[8] = A));
    let j;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = (e) => C(e.target.value)), (t[9] = j))
        : (j = t[9]);
    let M;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, v.jsx)(`option`, { value: ``, children: `All streams` })),
          (t[10] = M))
        : (M = t[10]);
    let N;
    t[11] === r ? (N = t[12]) : ((N = r.map(x)), (t[11] = r), (t[12] = N));
    let P;
    t[13] !== S || t[14] !== N
        ? ((P = (0, v.jsxs)(`select`, {
              value: S,
              onChange: j,
              className: `h-9 rounded-md border border-input bg-transparent px-3 text-sm`,
              children: [M, N],
          })),
          (t[13] = S),
          (t[14] = N),
          (t[15] = P))
        : (P = t[15]);
    let F;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = (0, v.jsx)(d, {
              type: `submit`,
              size: `sm`,
              variant: `secondary`,
              children: `Filter`,
          })),
          (t[16] = F))
        : (F = t[16]);
    let I;
    t[17] !== T || t[18] !== P || t[19] !== A
        ? ((I = (0, v.jsxs)(p, {
              children: [
                  O,
                  (0, v.jsxs)(`form`, {
                      onSubmit: T,
                      className: `mt-2 flex flex-wrap gap-2`,
                      children: [A, P, F],
                  }),
              ],
          })),
          (t[17] = T),
          (t[18] = P),
          (t[19] = A),
          (t[20] = I))
        : (I = t[20]);
    let L;
    t[21] === n.data
        ? (L = t[22])
        : ((L =
              n.data.length === 0
                  ? (0, v.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: `No activity records match your filter.`,
                    })
                  : n.data.map(b)),
          (t[21] = n.data),
          (t[22] = L));
    let R;
    t[23] === n
        ? (R = t[24])
        : ((R = (0, v.jsx)(o, { paginated: n })), (t[23] = n), (t[24] = R));
    let z;
    t[25] !== L || t[26] !== R
        ? ((z = (0, v.jsxs)(m, { className: `divide-y`, children: [L, R] })),
          (t[25] = L),
          (t[26] = R),
          (t[27] = z))
        : (z = t[27]);
    let B;
    return (
        t[28] !== I || t[29] !== z
            ? ((B = (0, v.jsxs)(v.Fragment, {
                  children: [
                      E,
                      (0, v.jsxs)(`div`, {
                          className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [D, (0, v.jsxs)(h, { children: [I, z] })],
                      }),
                  ],
              })),
              (t[28] = I),
              (t[29] = z),
              (t[30] = B))
            : (B = t[30]),
        B
    );
}
function b(e) {
    return (0, v.jsxs)(
        `div`,
        {
            className: `space-y-1.5 py-3 text-sm`,
            children: [
                (0, v.jsxs)(`div`, {
                    className: `flex flex-wrap items-center justify-between gap-2`,
                    children: [
                        (0, v.jsxs)(`div`, {
                            className: `flex items-center gap-2`,
                            children: [
                                e.log_name &&
                                    (0, v.jsx)(u, {
                                        variant: `outline`,
                                        children: e.log_name,
                                    }),
                                (0, v.jsx)(`span`, {
                                    className: `font-medium`,
                                    children: e.description,
                                }),
                            ],
                        }),
                        (0, v.jsx)(`span`, {
                            className: `text-xs text-muted-foreground`,
                            children: e.created_at,
                        }),
                    ],
                }),
                (0, v.jsxs)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: [
                        `Actor: `,
                        e.causer_name,
                        e.subject_type
                            ? ` · Target: ${e.subject_type}#${e.subject_id}`
                            : ``,
                    ],
                }),
            ],
        },
        e.id,
    );
}
function x(e) {
    return (0, v.jsx)(`option`, { value: e, children: e }, e);
}
y.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: l() },
        { title: `Audit Logs`, href: s() },
    ],
};
export { y as default };
