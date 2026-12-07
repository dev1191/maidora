import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { l as n, n as ee, o as te, r as ne } from './dist-BbC2gxNI.js';
import { t as re } from './status-badge-Cl7L3ahM.js';
import { t as ie } from './input-error-CZqAxwrS.js';
import { t as r } from './button-CA1PmE-k.js';
import { a as i, i as a, n as o, r as ae, t as s } from './card-yu7HIpAT.js';
import {
    Tn as oe,
    an as se,
    cn as ce,
    d as c,
    in as l,
    nn as u,
    on as d,
    sn as f,
} from './app-vZQhOQgb.js';
import { t as le } from './label-DpFyToQa.js';
var ue = e(),
    p = t();
function m(e) {
    let t = (0, ue.c)(103),
        { worker: c, report: l } = e,
        u;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = { approval_status: `approved`, reason: `` }), (t[0] = u))
        : (u = t[0]);
    let d = te(u),
        f;
    t[1] !== d.data.reason || t[2] !== c.id
        ? ((f = function (e) {
              n.patch(
                  se.url(c.id),
                  { approval_status: e, reason: d.data.reason },
                  { preserveScroll: !0 },
              );
          }),
          (t[1] = d.data.reason),
          (t[2] = c.id),
          (t[3] = f))
        : (f = t[3]);
    let m = f,
        fe = `Worker ${c.display_name}`,
        h;
    t[4] === fe
        ? (h = t[5])
        : ((h = (0, p.jsx)(ee, { title: fe })), (t[4] = fe), (t[5] = h));
    let g;
    t[6] !== c.display_name || t[7] !== c.worker_code
        ? ((g = (0, p.jsxs)(`h1`, {
              className: `text-2xl font-bold tracking-tight`,
              children: [c.display_name, ` (`, c.worker_code, `)`],
          })),
          (t[6] = c.display_name),
          (t[7] = c.worker_code),
          (t[8] = g))
        : (g = t[8]);
    let pe = c.user.phone ?? `No phone`,
        me = c.home_zone?.name ?? `Unassigned`,
        _;
    t[9] !== pe || t[10] !== me
        ? ((_ = (0, p.jsxs)(`p`, {
              className: `text-sm text-muted-foreground`,
              children: [pe, ` · Zone:`, ` `, me],
          })),
          (t[9] = pe),
          (t[10] = me),
          (t[11] = _))
        : (_ = t[11]);
    let v;
    t[12] !== g || t[13] !== _
        ? ((v = (0, p.jsxs)(`div`, { children: [g, _] })),
          (t[12] = g),
          (t[13] = _),
          (t[14] = v))
        : (v = t[14]);
    let y;
    t[15] === c.approval_status
        ? (y = t[16])
        : ((y = (0, p.jsx)(re, { status: c.approval_status })),
          (t[15] = c.approval_status),
          (t[16] = y));
    let b;
    t[17] === c.availability_status
        ? (b = t[18])
        : ((b = (0, p.jsx)(re, { status: c.availability_status })),
          (t[17] = c.availability_status),
          (t[18] = b));
    let he = `/admin/workers/${c.id}/edit`,
        x;
    t[19] === he
        ? (x = t[20])
        : ((x = (0, p.jsx)(r, {
              variant: `outline`,
              size: `sm`,
              asChild: !0,
              children: (0, p.jsx)(ne, { href: he, children: `Edit Worker` }),
          })),
          (t[19] = he),
          (t[20] = x));
    let S;
    t[21] !== y || t[22] !== b || t[23] !== x
        ? ((S = (0, p.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [y, b, x],
          })),
          (t[21] = y),
          (t[22] = b),
          (t[23] = x),
          (t[24] = S))
        : (S = t[24]);
    let C;
    t[25] !== S || t[26] !== v
        ? ((C = (0, p.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-4`,
              children: [v, S],
          })),
          (t[25] = S),
          (t[26] = v),
          (t[27] = C))
        : (C = t[27]);
    let w;
    t[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, p.jsxs)(`div`, {
              children: [
                  (0, p.jsx)(i, { children: `Worker Report` }),
                  (0, p.jsx)(ae, {
                      children: `Hours worked, shifts, earnings, and rating summary.`,
                  }),
              ],
          })),
          (t[28] = w))
        : (w = t[28]);
    let ge;
    t[29] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ge = [`daily`, `weekly`, `monthly`]), (t[29] = ge))
        : (ge = t[29]);
    let T;
    t[30] !== l.period || t[31] !== c.id
        ? ((T = (0, p.jsxs)(a, {
              className: `flex flex-row flex-wrap items-center justify-between gap-2`,
              children: [
                  w,
                  (0, p.jsx)(`div`, {
                      className: `flex items-center gap-1`,
                      children: ge.map((e) =>
                          (0, p.jsx)(
                              r,
                              {
                                  size: `sm`,
                                  variant:
                                      l.period === e ? `default` : `outline`,
                                  onClick: () =>
                                      n.get(
                                          `/admin/workers/${c.id}`,
                                          { period: e },
                                          {
                                              preserveState: !0,
                                              preserveScroll: !0,
                                              replace: !0,
                                          },
                                      ),
                                  children:
                                      e === `daily`
                                          ? `Today`
                                          : e === `weekly`
                                            ? `Weekly`
                                            : `Monthly`,
                              },
                              e,
                          ),
                      ),
                  }),
              ],
          })),
          (t[30] = l.period),
          (t[31] = c.id),
          (t[32] = T))
        : (T = t[32]);
    let _e;
    t[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_e = (0, p.jsx)(`p`, {
              className: `text-xs text-muted-foreground`,
              children: `Hours worked`,
          })),
          (t[33] = _e))
        : (_e = t[33]);
    let E;
    t[34] === l.hours_worked
        ? (E = t[35])
        : ((E = (0, p.jsxs)(`div`, {
              className: `rounded-lg border p-3`,
              children: [
                  _e,
                  (0, p.jsxs)(`p`, {
                      className: `text-2xl font-bold`,
                      children: [l.hours_worked, `h`],
                  }),
              ],
          })),
          (t[34] = l.hours_worked),
          (t[35] = E));
    let D;
    t[36] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, p.jsx)(`p`, {
              className: `text-xs text-muted-foreground`,
              children: `Shifts`,
          })),
          (t[36] = D))
        : (D = t[36]);
    let O;
    t[37] === l.shifts_count
        ? (O = t[38])
        : ((O = (0, p.jsxs)(`div`, {
              className: `rounded-lg border p-3`,
              children: [
                  D,
                  (0, p.jsx)(`p`, {
                      className: `text-2xl font-bold`,
                      children: l.shifts_count,
                  }),
              ],
          })),
          (t[37] = l.shifts_count),
          (t[38] = O));
    let k;
    t[39] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, p.jsx)(`p`, {
              className: `text-xs text-muted-foreground`,
              children: `Earnings`,
          })),
          (t[39] = k))
        : (k = t[39]);
    let A;
    t[40] === l.earnings_inr
        ? (A = t[41])
        : ((A = l.earnings_inr.toFixed(2)),
          (t[40] = l.earnings_inr),
          (t[41] = A));
    let j;
    t[42] === A
        ? (j = t[43])
        : ((j = (0, p.jsxs)(`div`, {
              className: `rounded-lg border p-3`,
              children: [
                  k,
                  (0, p.jsxs)(`p`, {
                      className: `text-2xl font-bold`,
                      children: [`₹`, A],
                  }),
              ],
          })),
          (t[42] = A),
          (t[43] = j));
    let M;
    t[44] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, p.jsx)(`p`, {
              className: `text-xs text-muted-foreground`,
              children: `Rating`,
          })),
          (t[44] = M))
        : (M = t[44]);
    let N;
    t[45] === l.rating_average
        ? (N = t[46])
        : ((N = l.rating_average.toFixed(1)),
          (t[45] = l.rating_average),
          (t[46] = N));
    let P;
    t[47] !== l.rating_count || t[48] !== N
        ? ((P = (0, p.jsxs)(`div`, {
              className: `rounded-lg border p-3`,
              children: [
                  M,
                  (0, p.jsxs)(`p`, {
                      className: `text-2xl font-bold`,
                      children: [N, ` (`, l.rating_count, `)`],
                  }),
              ],
          })),
          (t[47] = l.rating_count),
          (t[48] = N),
          (t[49] = P))
        : (P = t[49]);
    let F;
    t[50] !== E || t[51] !== O || t[52] !== j || t[53] !== P
        ? ((F = (0, p.jsxs)(o, {
              className: `grid gap-4 sm:grid-cols-4`,
              children: [E, O, j, P],
          })),
          (t[50] = E),
          (t[51] = O),
          (t[52] = j),
          (t[53] = P),
          (t[54] = F))
        : (F = t[54]);
    let I;
    t[55] !== T || t[56] !== F
        ? ((I = (0, p.jsxs)(s, { children: [T, F] })),
          (t[55] = T),
          (t[56] = F),
          (t[57] = I))
        : (I = t[57]);
    let L;
    t[58] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, p.jsxs)(a, {
              children: [
                  (0, p.jsx)(i, {
                      children: `Verification & Approval Decision`,
                  }),
                  (0, p.jsx)(ae, {
                      children: `All active required KYC documents must be approved before approving the worker.`,
                  }),
              ],
          })),
          (t[58] = L))
        : (L = t[58]);
    let R;
    t[59] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (0, p.jsx)(le, {
              htmlFor: `approval-reason`,
              children: `Reason (required for rejection or suspension)`,
          })),
          (t[59] = R))
        : (R = t[59]);
    let z;
    t[60] === d
        ? (z = t[61])
        : ((z = (e) => d.setData(`reason`, e.target.value)),
          (t[60] = d),
          (t[61] = z));
    let B;
    t[62] !== d.data.reason || t[63] !== z
        ? ((B = (0, p.jsx)(oe, {
              id: `approval-reason`,
              value: d.data.reason,
              onChange: z,
              placeholder: `Enter verification or suspension note...`,
          })),
          (t[62] = d.data.reason),
          (t[63] = z),
          (t[64] = B))
        : (B = t[64]);
    let ve = d.errors.approval_status || d.errors.reason,
        V;
    t[65] === ve
        ? (V = t[66])
        : ((V = (0, p.jsx)(ie, { message: ve })), (t[65] = ve), (t[66] = V));
    let H;
    t[67] !== B || t[68] !== V
        ? ((H = (0, p.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [R, B, V],
          })),
          (t[67] = B),
          (t[68] = V),
          (t[69] = H))
        : (H = t[69]);
    let U;
    t[70] === m
        ? (U = t[71])
        : ((U = (0, p.jsx)(r, {
              type: `button`,
              onClick: () => m(`approved`),
              children: `Approve Worker`,
          })),
          (t[70] = m),
          (t[71] = U));
    let W;
    t[72] === m
        ? (W = t[73])
        : ((W = (0, p.jsx)(r, {
              type: `button`,
              variant: `destructive`,
              onClick: () => m(`rejected`),
              children: `Reject`,
          })),
          (t[72] = m),
          (t[73] = W));
    let G;
    t[74] === m
        ? (G = t[75])
        : ((G = (0, p.jsx)(r, {
              type: `button`,
              variant: `outline`,
              onClick: () => m(`suspended`),
              children: `Suspend`,
          })),
          (t[74] = m),
          (t[75] = G));
    let K;
    t[76] !== U || t[77] !== W || t[78] !== G
        ? ((K = (0, p.jsxs)(`div`, {
              className: `flex flex-wrap gap-2`,
              children: [U, W, G],
          })),
          (t[76] = U),
          (t[77] = W),
          (t[78] = G),
          (t[79] = K))
        : (K = t[79]);
    let q;
    t[80] !== H || t[81] !== K
        ? ((q = (0, p.jsxs)(s, {
              children: [
                  L,
                  (0, p.jsxs)(o, { className: `space-y-4`, children: [H, K] }),
              ],
          })),
          (t[80] = H),
          (t[81] = K),
          (t[82] = q))
        : (q = t[82]);
    let J;
    t[83] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((J = (0, p.jsx)(a, {
              children: (0, p.jsx)(i, { children: `Submitted KYC Documents` }),
          })),
          (t[83] = J))
        : (J = t[83]);
    let Y;
    t[84] === c.documents
        ? (Y = t[85])
        : ((Y =
              c.documents.length === 0
                  ? (0, p.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: `No documents submitted yet.`,
                    })
                  : c.documents.map(de)),
          (t[84] = c.documents),
          (t[85] = Y));
    let X;
    t[86] === Y
        ? (X = t[87])
        : ((X = (0, p.jsxs)(s, {
              children: [
                  J,
                  (0, p.jsx)(o, { className: `divide-y`, children: Y }),
              ],
          })),
          (t[86] = Y),
          (t[87] = X));
    let ye;
    t[88] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ye = (0, p.jsx)(a, {
              children: (0, p.jsx)(i, { children: `Service Eligibility` }),
          })),
          (t[88] = ye))
        : (ye = t[88]);
    let Z;
    t[89] !== c.id || t[90] !== c.services
        ? ((Z =
              (c.services ?? []).length === 0
                  ? (0, p.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: `No service preferences requested yet.`,
                    })
                  : (c.services ?? []).map((e) =>
                        (0, p.jsxs)(
                            `div`,
                            {
                                className: `flex flex-wrap items-center justify-between gap-3 py-3 text-sm`,
                                children: [
                                    (0, p.jsxs)(`div`, {
                                        className: `flex items-center gap-2`,
                                        children: [
                                            (0, p.jsx)(`span`, {
                                                className: `font-medium`,
                                                children: e.service_name,
                                            }),
                                            (0, p.jsx)(re, {
                                                status: e.eligibility_status,
                                            }),
                                        ],
                                    }),
                                    (0, p.jsxs)(`div`, {
                                        className: `flex gap-2`,
                                        children: [
                                            (0, p.jsx)(r, {
                                                type: `button`,
                                                size: `sm`,
                                                onClick: () =>
                                                    n.patch(
                                                        ce.url({
                                                            worker: c.id,
                                                            workerService: e.id,
                                                        }),
                                                        {
                                                            eligibility_status: `approved`,
                                                        },
                                                        { preserveScroll: !0 },
                                                    ),
                                                children: `Approve`,
                                            }),
                                            (0, p.jsx)(r, {
                                                type: `button`,
                                                size: `sm`,
                                                variant: `destructive`,
                                                onClick: () =>
                                                    n.patch(
                                                        ce.url({
                                                            worker: c.id,
                                                            workerService: e.id,
                                                        }),
                                                        {
                                                            eligibility_status: `rejected`,
                                                        },
                                                        { preserveScroll: !0 },
                                                    ),
                                                children: `Reject`,
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            e.id,
                        ),
                    )),
          (t[89] = c.id),
          (t[90] = c.services),
          (t[91] = Z))
        : (Z = t[91]);
    let Q;
    t[92] === Z
        ? (Q = t[93])
        : ((Q = (0, p.jsxs)(s, {
              children: [
                  ye,
                  (0, p.jsx)(o, { className: `divide-y`, children: Z }),
              ],
          })),
          (t[92] = Z),
          (t[93] = Q));
    let $;
    t[94] !== C || t[95] !== I || t[96] !== q || t[97] !== X || t[98] !== Q
        ? (($ = (0, p.jsxs)(`div`, {
              className: `flex flex-1 flex-col gap-6 p-4 md:p-6`,
              children: [C, I, q, X, Q],
          })),
          (t[94] = C),
          (t[95] = I),
          (t[96] = q),
          (t[97] = X),
          (t[98] = Q),
          (t[99] = $))
        : ($ = t[99]);
    let be;
    return (
        t[100] !== h || t[101] !== $
            ? ((be = (0, p.jsxs)(p.Fragment, { children: [h, $] })),
              (t[100] = h),
              (t[101] = $),
              (t[102] = be))
            : (be = t[102]),
        be
    );
}
function de(e) {
    return (0, p.jsxs)(
        `div`,
        {
            className: `flex flex-wrap items-center justify-between gap-4 py-4 text-sm first:pt-0 last:pb-0`,
            children: [
                (0, p.jsxs)(`div`, {
                    className: `space-y-1`,
                    children: [
                        (0, p.jsxs)(`div`, {
                            className: `flex items-center gap-2`,
                            children: [
                                (0, p.jsx)(`span`, {
                                    className: `font-semibold`,
                                    children: e.type_name,
                                }),
                                (0, p.jsx)(re, { status: e.status }),
                            ],
                        }),
                        (0, p.jsxs)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: [
                                `File: `,
                                e.original_filename,
                                e.expires_at
                                    ? ` · Expires: ${e.expires_at}`
                                    : ``,
                            ],
                        }),
                        e.rejection_reason &&
                            (0, p.jsxs)(`p`, {
                                className: `text-xs text-destructive`,
                                children: [`Reason: `, e.rejection_reason],
                            }),
                    ],
                }),
                (0, p.jsxs)(`div`, {
                    className: `flex flex-wrap items-center gap-2`,
                    children: [
                        (0, p.jsx)(r, {
                            asChild: !0,
                            size: `sm`,
                            variant: `outline`,
                            children: (0, p.jsx)(`a`, {
                                href: u.url(e.id),
                                target: `_blank`,
                                rel: `noreferrer`,
                                children: `View Private File`,
                            }),
                        }),
                        (0, p.jsx)(r, {
                            type: `button`,
                            size: `sm`,
                            onClick: () =>
                                n.patch(
                                    l.url(e.id),
                                    { status: `approved` },
                                    { preserveScroll: !0 },
                                ),
                            children: `Approve`,
                        }),
                    ],
                }),
            ],
        },
        e.id,
    );
}
m.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: c() },
        { title: `Workers`, href: d() },
        { title: `Worker Details`, href: f(1) },
    ],
};
export { m as default };
