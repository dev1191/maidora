import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { r as n } from './dist-BbC2gxNI.js';
import { Fn as r, on as i } from './app-vZQhOQgb.js';
import { t as a } from './createLucideIcon-i3ETMZdy.js';
import { t as o } from './app-button-DAWzg1RC.js';
var s = a(`UserPlus`, [
        [
            `path`,
            { d: `M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`, key: `1yyitq` },
        ],
        [`circle`, { cx: `9`, cy: `7`, r: `4`, key: `nufk8` }],
        [`line`, { x1: `19`, x2: `19`, y1: `8`, y2: `14`, key: `1bvyxn` }],
        [`line`, { x1: `22`, x2: `16`, y1: `11`, y2: `11`, key: `1shjgl` }],
    ]),
    c = e(),
    l = t();
function u(e) {
    let t = (0, c.c)(39),
        {
            displayName: a,
            phone: u,
            zoneName: d,
            planName: f,
            approvalStatus: p,
            servicesCount: m,
            documentsCount: h,
            processing: g,
        } = e,
        _;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = (0, l.jsx)(`div`, {
              className: `flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary`,
              children: (0, l.jsx)(s, { className: `size-4` }),
          })),
          (t[0] = _))
        : (_ = t[0]);
    let v = a || `New worker`,
        y;
    t[1] === v
        ? (y = t[2])
        : ((y = (0, l.jsx)(`p`, {
              className: `truncate text-sm font-semibold`,
              children: v,
          })),
          (t[1] = v),
          (t[2] = y));
    let b = u || `Phone not set`,
        x;
    t[3] === b
        ? (x = t[4])
        : ((x = (0, l.jsx)(`p`, {
              className: `truncate text-xs text-muted-foreground`,
              children: b,
          })),
          (t[3] = b),
          (t[4] = x));
    let S;
    t[5] !== y || t[6] !== x
        ? ((S = (0, l.jsxs)(`div`, {
              className: `flex items-center gap-2.5 border-b pb-4`,
              children: [
                  _,
                  (0, l.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [y, x],
                  }),
              ],
          })),
          (t[5] = y),
          (t[6] = x),
          (t[7] = S))
        : (S = t[7]);
    let C;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, l.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Zone`,
          })),
          (t[8] = C))
        : (C = t[8]);
    let w;
    t[9] === d
        ? (w = t[10])
        : ((w = (0, l.jsxs)(`div`, {
              className: `flex items-center justify-between gap-2`,
              children: [
                  C,
                  (0, l.jsx)(`dd`, { className: `font-medium`, children: d }),
              ],
          })),
          (t[9] = d),
          (t[10] = w));
    let T;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, l.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Plan`,
          })),
          (t[11] = T))
        : (T = t[11]);
    let E;
    t[12] === f
        ? (E = t[13])
        : ((E = (0, l.jsxs)(`div`, {
              className: `flex items-center justify-between gap-2`,
              children: [
                  T,
                  (0, l.jsx)(`dd`, { className: `font-medium`, children: f }),
              ],
          })),
          (t[12] = f),
          (t[13] = E));
    let D;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, l.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Status`,
          })),
          (t[14] = D))
        : (D = t[14]);
    let O;
    t[15] === p
        ? (O = t[16])
        : ((O = (0, l.jsxs)(`div`, {
              className: `flex items-center justify-between gap-2`,
              children: [
                  D,
                  (0, l.jsx)(`dd`, {
                      className: `font-medium capitalize`,
                      children: p,
                  }),
              ],
          })),
          (t[15] = p),
          (t[16] = O));
    let k;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, l.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Services`,
          })),
          (t[17] = k))
        : (k = t[17]);
    let A;
    t[18] === m
        ? (A = t[19])
        : ((A = (0, l.jsxs)(`div`, {
              className: `flex items-center justify-between gap-2`,
              children: [
                  k,
                  (0, l.jsx)(`dd`, { className: `font-medium`, children: m }),
              ],
          })),
          (t[18] = m),
          (t[19] = A));
    let j;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = (0, l.jsx)(`dt`, {
              className: `text-muted-foreground`,
              children: `Documents`,
          })),
          (t[20] = j))
        : (j = t[20]);
    let M;
    t[21] === h
        ? (M = t[22])
        : ((M = (0, l.jsxs)(`div`, {
              className: `flex items-center justify-between gap-2`,
              children: [
                  j,
                  (0, l.jsx)(`dd`, { className: `font-medium`, children: h }),
              ],
          })),
          (t[21] = h),
          (t[22] = M));
    let N;
    t[23] !== E || t[24] !== O || t[25] !== A || t[26] !== M || t[27] !== w
        ? ((N = (0, l.jsxs)(`dl`, {
              className: `space-y-3 text-sm`,
              children: [w, E, O, A, M],
          })),
          (t[23] = E),
          (t[24] = O),
          (t[25] = A),
          (t[26] = M),
          (t[27] = w),
          (t[28] = N))
        : (N = t[28]);
    let P;
    t[29] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((P = (0, l.jsxs)(`div`, {
              className: `flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground`,
              children: [
                  (0, l.jsx)(r, { className: `size-4 shrink-0 text-primary` }),
                  (0, l.jsx)(`span`, {
                      children: `Uploaded documents are marked approved on creation.`,
                  }),
              ],
          })),
          (t[29] = P))
        : (P = t[29]);
    let F;
    t[30] === g
        ? (F = t[31])
        : ((F = (0, l.jsx)(o, {
              type: `submit`,
              className: `w-full`,
              loading: g,
              loadingText: `Creating worker...`,
              children: `Create worker`,
          })),
          (t[30] = g),
          (t[31] = F));
    let I;
    t[32] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = (0, l.jsx)(o, {
              variant: `outline`,
              className: `w-full`,
              asChild: !0,
              children: (0, l.jsx)(n, { href: i().url, children: `Cancel` }),
          })),
          (t[32] = I))
        : (I = t[32]);
    let L;
    t[33] === F
        ? (L = t[34])
        : ((L = (0, l.jsxs)(`div`, {
              className: `flex flex-col gap-2 pt-2`,
              children: [F, I],
          })),
          (t[33] = F),
          (t[34] = L));
    let R;
    return (
        t[35] !== N || t[36] !== L || t[37] !== S
            ? ((R = (0, l.jsxs)(`aside`, {
                  className: `space-y-4 rounded-xl border bg-card p-6 lg:sticky lg:top-6`,
                  children: [S, N, P, L],
              })),
              (t[35] = N),
              (t[36] = L),
              (t[37] = S),
              (t[38] = R))
            : (R = t[38]),
        R
    );
}
export { u as WorkerSummarySidebar };
