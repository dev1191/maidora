import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i } from './dist-BbC2gxNI.js';
import { r as a, t as o } from './app-button-DAWzg1RC.js';
import { Rn as s, Vt as c } from './app-vZQhOQgb.js';
import { t as l } from './refresh-cw-CN9o5nfC.js';
import {
    a as u,
    c as d,
    i as f,
    o as p,
    r as m,
    s as h,
    t as g,
} from './dialog-JDma221r.js';
import { t as _ } from './utils-eYyV2iIu.js';
var v = e(n(), 1),
    y = t(),
    b = r();
function x(e) {
    let t = (0, y.c)(26),
        {
            open: n,
            onOpenChange: r,
            title: i,
            description: a,
            trigger: o,
            footer: s,
            children: c,
            className: l,
            disableOutsideClick: v,
        } = e,
        x = v !== void 0 && v,
        S;
    t[0] === o
        ? (S = t[1])
        : ((S = o && (0, b.jsx)(d, { asChild: !0, children: o })),
          (t[0] = o),
          (t[1] = S));
    let C;
    t[2] === l
        ? (C = t[3])
        : ((C = _(`sm:max-w-md`, l)), (t[2] = l), (t[3] = C));
    let w;
    t[4] === x
        ? (w = t[5])
        : ((w = (e) => {
              x && e.preventDefault();
          }),
          (t[4] = x),
          (t[5] = w));
    let T;
    t[6] === i
        ? (T = t[7])
        : ((T = (0, b.jsx)(h, { children: i })), (t[6] = i), (t[7] = T));
    let E;
    t[8] === a
        ? (E = t[9])
        : ((E = a && (0, b.jsx)(f, { children: a })), (t[8] = a), (t[9] = E));
    let D;
    t[10] !== T || t[11] !== E
        ? ((D = (0, b.jsxs)(p, { children: [T, E] })),
          (t[10] = T),
          (t[11] = E),
          (t[12] = D))
        : (D = t[12]);
    let O;
    t[13] === s
        ? (O = t[14])
        : ((O = s && (0, b.jsx)(u, { children: s })), (t[13] = s), (t[14] = O));
    let k;
    t[15] !== c || t[16] !== C || t[17] !== w || t[18] !== D || t[19] !== O
        ? ((k = (0, b.jsxs)(m, {
              className: C,
              onInteractOutside: w,
              children: [D, c, O],
          })),
          (t[15] = c),
          (t[16] = C),
          (t[17] = w),
          (t[18] = D),
          (t[19] = O),
          (t[20] = k))
        : (k = t[20]);
    let A;
    return (
        t[21] !== r || t[22] !== n || t[23] !== S || t[24] !== k
            ? ((A = (0, b.jsxs)(g, {
                  open: n,
                  onOpenChange: r,
                  children: [S, k],
              })),
              (t[21] = r),
              (t[22] = n),
              (t[23] = S),
              (t[24] = k),
              (t[25] = A))
            : (A = t[25]),
        A
    );
}
function S(e) {
    let t = (0, y.c)(35),
        {
            booking: n,
            onlineWorkersCount: r,
            candidates: u,
            loadingCandidates: d,
            onSearchWorkers: f,
            onClose: p,
        } = e,
        [m, h] = (0, v.useState)(!1),
        g = n?.booking_type === `instant` && !d && u.length === 0,
        _ = n !== null,
        S;
    t[0] !== p || t[1] !== m
        ? ((S = (e) => {
              !e && !m && p();
          }),
          (t[0] = p),
          (t[1] = m),
          (t[2] = S))
        : (S = t[2]);
    let T = n
            ? `Run Auto-Dispatch — #${n.booking_number}`
            : `Run Auto-Dispatch`,
        E;
    t[3] !== p || t[4] !== m
        ? ((E = (0, b.jsx)(o, {
              type: `button`,
              size: `sm`,
              variant: `ghost`,
              disabled: m,
              onClick: p,
              children: `Cancel`,
          })),
          (t[3] = p),
          (t[4] = m),
          (t[5] = E))
        : (E = t[5]);
    let D;
    t[6] !== d || t[7] !== g || t[8] !== f || t[9] !== m
        ? ((D =
              g &&
              f &&
              (0, b.jsxs)(o, {
                  type: `button`,
                  size: `sm`,
                  variant: `outline`,
                  disabled: d || m,
                  onClick: f,
                  children: [
                      (0, b.jsx)(l, { className: `mr-1.5 h-3.5 w-3.5` }),
                      `Search Workers`,
                  ],
              })),
          (t[6] = d),
          (t[7] = g),
          (t[8] = f),
          (t[9] = m),
          (t[10] = D))
        : (D = t[10]);
    let O = m || d || g,
        k;
    t[11] !== n || t[12] !== p
        ? ((k = () => {
              n &&
                  (h(!0),
                  i.post(
                      c.url(n.id),
                      {},
                      {
                          preserveScroll: !0,
                          onFinish: () => {
                              (h(!1), p());
                          },
                      },
                  ));
          }),
          (t[11] = n),
          (t[12] = p),
          (t[13] = k))
        : (k = t[13]);
    let A;
    t[14] === m
        ? (A = t[15])
        : ((A = m
              ? (0, b.jsxs)(b.Fragment, {
                    children: [
                        (0, b.jsx)(a, {
                            className: `mr-1.5 h-3.5 w-3.5 animate-spin`,
                        }),
                        `Dispatching...`,
                    ],
                })
              : (0, b.jsxs)(b.Fragment, {
                    children: [
                        (0, b.jsx)(s, { className: `mr-1.5 h-3.5 w-3.5` }),
                        `Start Auto-Dispatch`,
                    ],
                })),
          (t[14] = m),
          (t[15] = A));
    let j;
    t[16] !== O || t[17] !== k || t[18] !== A
        ? ((j = (0, b.jsx)(o, {
              type: `button`,
              size: `sm`,
              disabled: O,
              onClick: k,
              children: A,
          })),
          (t[16] = O),
          (t[17] = k),
          (t[18] = A),
          (t[19] = j))
        : (j = t[19]);
    let M;
    t[20] !== E || t[21] !== D || t[22] !== j
        ? ((M = (0, b.jsxs)(`div`, {
              className: `flex items-center justify-end gap-2`,
              children: [E, D, j],
          })),
          (t[20] = E),
          (t[21] = D),
          (t[22] = j),
          (t[23] = M))
        : (M = t[23]);
    let N;
    t[24] !== n || t[25] !== u || t[26] !== d || t[27] !== r
        ? ((N =
              n &&
              (0, b.jsxs)(`div`, {
                  className: `space-y-2 rounded-lg border border-border bg-secondary/30 p-3 text-xs`,
                  children: [
                      (0, b.jsxs)(`div`, {
                          className: `flex justify-between gap-2`,
                          children: [
                              (0, b.jsx)(`span`, {
                                  className: `text-muted-foreground`,
                                  children: `Customer`,
                              }),
                              (0, b.jsx)(`span`, {
                                  className: `font-medium text-foreground`,
                                  children: n.customer_name,
                              }),
                          ],
                      }),
                      (0, b.jsxs)(`div`, {
                          className: `flex justify-between gap-2`,
                          children: [
                              (0, b.jsx)(`span`, {
                                  className: `text-muted-foreground`,
                                  children: `Zone`,
                              }),
                              (0, b.jsx)(`span`, {
                                  className: `font-medium text-foreground`,
                                  children: n.zone_name ?? `—`,
                              }),
                          ],
                      }),
                      (0, b.jsxs)(`div`, {
                          className: `flex justify-between gap-2`,
                          children: [
                              (0, b.jsx)(`span`, {
                                  className: `text-muted-foreground`,
                                  children: `Service`,
                              }),
                              (0, b.jsx)(`span`, {
                                  className: `max-w-[200px] truncate font-medium text-foreground`,
                                  children: n.items_summary,
                              }),
                          ],
                      }),
                      (0, b.jsxs)(`div`, {
                          className: `flex justify-between gap-2 border-t border-border pt-2`,
                          children: [
                              (0, b.jsx)(`span`, {
                                  className: `text-muted-foreground`,
                                  children: `Online Workers`,
                              }),
                              (0, b.jsx)(`span`, {
                                  className: `font-semibold text-foreground tabular-nums`,
                                  children: r,
                              }),
                          ],
                      }),
                      n.booking_type === `instant` &&
                          (0, b.jsxs)(`div`, {
                              className: `space-y-1.5 border-t border-border pt-2`,
                              children: [
                                  (0, b.jsx)(`p`, {
                                      className: `font-medium text-foreground`,
                                      children: `Nearby Online Workers (by distance)`,
                                  }),
                                  d
                                      ? (0, b.jsx)(`p`, {
                                            className: `text-muted-foreground`,
                                            children: `Loading nearby workers...`,
                                        })
                                      : u.length > 0
                                        ? (0, b.jsx)(`div`, {
                                              className: `max-h-36 space-y-1 overflow-y-auto`,
                                              children: [...u].sort(w).map(C),
                                          })
                                        : (0, b.jsx)(`p`, {
                                              className: `text-muted-foreground`,
                                              children: `No eligible workers in range right now.`,
                                          }),
                              ],
                          }),
                  ],
              })),
          (t[24] = n),
          (t[25] = u),
          (t[26] = d),
          (t[27] = r),
          (t[28] = N))
        : (N = t[28]);
    let P;
    return (
        t[29] !== _ || t[30] !== M || t[31] !== N || t[32] !== S || t[33] !== T
            ? ((P = (0, b.jsx)(x, {
                  open: _,
                  onOpenChange: S,
                  className: `sm:max-w-4xl`,
                  disableOutsideClick: !0,
                  title: T,
                  description: `This will search and send job offers to eligible online workers in the booking zone.`,
                  footer: M,
                  children: N,
              })),
              (t[29] = _),
              (t[30] = M),
              (t[31] = N),
              (t[32] = S),
              (t[33] = T),
              (t[34] = P))
            : (P = t[34]),
        P
    );
}
function C(e) {
    return (0, b.jsxs)(
        `div`,
        {
            className: `flex items-center justify-between gap-2 rounded bg-background px-2 py-1`,
            children: [
                (0, b.jsxs)(`span`, {
                    className: `truncate font-medium text-foreground`,
                    children: [e.display_name, ` (`, e.worker_code, `)`],
                }),
                (0, b.jsxs)(`span`, {
                    className: `shrink-0 text-muted-foreground tabular-nums`,
                    children: [
                        (e.distance_meters / 1e3).toFixed(1),
                        ` `,
                        `km — ★`,
                        ` `,
                        e.rating_average.toFixed(1),
                    ],
                }),
            ],
        },
        e.id,
    );
}
function w(e, t) {
    return e.distance_meters - t.distance_meters;
}
export { S as AutoDispatchDialog };
