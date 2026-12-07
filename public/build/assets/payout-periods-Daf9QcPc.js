import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { l as n, n as r, o as i } from './dist-BbC2gxNI.js';
import { t as a } from './status-badge-Cl7L3ahM.js';
import { t as o } from './app-button-DAWzg1RC.js';
import { t as s } from './app-date-picker-B06xkZSA.js';
import { t as c } from './data-table-pagination-Bin332nW.js';
import { a as l, i as u, n as d, t as f } from './card-yu7HIpAT.js';
import { H as p, Tn as m, U as h, V as g, W as ee } from './app-vZQhOQgb.js';
import { t as _ } from './label-DpFyToQa.js';
var v = e(),
    y = t();
function b(e) {
    let t = (0, v.c)(65),
        { periods: b, zones: S } = e,
        C;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = {
              name: ``,
              period_start_date: new Date().toISOString().slice(0, 10),
              period_end_date: new Date().toISOString().slice(0, 10),
              currency: `NPR`,
              zone_id: ``,
          }),
          (t[0] = C))
        : (C = t[0]);
    let w = i(C),
        T = te,
        E;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, y.jsx)(r, { title: `Payout Periods` })), (t[1] = E))
        : (E = t[1]);
    let D;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, y.jsxs)(`div`, {
              className: `border-b border-border pb-5`,
              children: [
                  (0, y.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Payout Periods`,
                  }),
                  (0, y.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Open, calculate (reserve available entries), approve, and close worker payout batches.`,
                  }),
              ],
          })),
          (t[2] = D))
        : (D = t[2]);
    let O;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = (0, y.jsx)(u, {
              children: (0, y.jsx)(l, { children: `Open New Payout Period` }),
          })),
          (t[3] = O))
        : (O = t[3]);
    let k;
    t[4] === w
        ? (k = t[5])
        : ((k = (e) => {
              (e.preventDefault(),
                  w.post(ee.url(), {
                      preserveScroll: !0,
                      onSuccess: () => w.reset(`name`),
                  }));
          }),
          (t[4] = w),
          (t[5] = k));
    let A;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, y.jsx)(_, { htmlFor: `name`, children: `Period Name` })),
          (t[6] = A))
        : (A = t[6]);
    let j;
    t[7] === w
        ? (j = t[8])
        : ((j = (e) => w.setData(`name`, e.target.value)),
          (t[7] = w),
          (t[8] = j));
    let M;
    t[9] !== w.data.name || t[10] !== j
        ? ((M = (0, y.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  A,
                  (0, y.jsx)(m, {
                      id: `name`,
                      value: w.data.name,
                      onChange: j,
                      placeholder: `Week 48 Settlement`,
                      required: !0,
                  }),
              ],
          })),
          (t[9] = w.data.name),
          (t[10] = j),
          (t[11] = M))
        : (M = t[11]);
    let N;
    t[12] === w
        ? (N = t[13])
        : ((N = (e) => w.setData(`period_start_date`, e)),
          (t[12] = w),
          (t[13] = N));
    let P;
    t[14] !== w.data.period_start_date ||
    t[15] !== w.errors.period_start_date ||
    t[16] !== N
        ? ((P = (0, y.jsx)(s, {
              id: `period_start_date`,
              label: `Start Date`,
              value: w.data.period_start_date,
              onChange: N,
              error: w.errors.period_start_date,
              required: !0,
          })),
          (t[14] = w.data.period_start_date),
          (t[15] = w.errors.period_start_date),
          (t[16] = N),
          (t[17] = P))
        : (P = t[17]);
    let F;
    t[18] === w
        ? (F = t[19])
        : ((F = (e) => w.setData(`period_end_date`, e)),
          (t[18] = w),
          (t[19] = F));
    let I;
    t[20] !== w.data.period_end_date ||
    t[21] !== w.errors.period_end_date ||
    t[22] !== F
        ? ((I = (0, y.jsx)(s, {
              id: `period_end_date`,
              label: `End Date`,
              value: w.data.period_end_date,
              onChange: F,
              error: w.errors.period_end_date,
              required: !0,
          })),
          (t[20] = w.data.period_end_date),
          (t[21] = w.errors.period_end_date),
          (t[22] = F),
          (t[23] = I))
        : (I = t[23]);
    let L;
    t[24] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, y.jsx)(_, { htmlFor: `currency`, children: `Currency` })),
          (t[24] = L))
        : (L = t[24]);
    let R;
    t[25] === w
        ? (R = t[26])
        : ((R = (e) => w.setData(`currency`, e.target.value.toUpperCase())),
          (t[25] = w),
          (t[26] = R));
    let z;
    t[27] !== w.data.currency || t[28] !== R
        ? ((z = (0, y.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  L,
                  (0, y.jsx)(m, {
                      id: `currency`,
                      maxLength: 3,
                      value: w.data.currency,
                      onChange: R,
                      required: !0,
                  }),
              ],
          })),
          (t[27] = w.data.currency),
          (t[28] = R),
          (t[29] = z))
        : (z = t[29]);
    let B;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, y.jsx)(_, { htmlFor: `zone_id`, children: `Zone Scope` })),
          (t[30] = B))
        : (B = t[30]);
    let ne = w.data.zone_id,
        V;
    t[31] === w
        ? (V = t[32])
        : ((V = (e) => w.setData(`zone_id`, e.target.value)),
          (t[31] = w),
          (t[32] = V));
    let H;
    t[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((H = (0, y.jsx)(`option`, { value: ``, children: `All Zones` })),
          (t[33] = H))
        : (H = t[33]);
    let U;
    t[34] === S ? (U = t[35]) : ((U = S.map(x)), (t[34] = S), (t[35] = U));
    let W;
    t[36] !== w.data.zone_id || t[37] !== V || t[38] !== U
        ? ((W = (0, y.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  B,
                  (0, y.jsxs)(`select`, {
                      id: `zone_id`,
                      className: `flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm`,
                      value: ne,
                      onChange: V,
                      children: [H, U],
                  }),
              ],
          })),
          (t[36] = w.data.zone_id),
          (t[37] = V),
          (t[38] = U),
          (t[39] = W))
        : (W = t[39]);
    let G;
    t[40] === w.processing
        ? (G = t[41])
        : ((G = (0, y.jsx)(`div`, {
              className: `sm:col-span-5`,
              children: (0, y.jsx)(o, {
                  type: `submit`,
                  disabled: w.processing,
                  children: `Open Period`,
              }),
          })),
          (t[40] = w.processing),
          (t[41] = G));
    let K;
    t[42] !== P ||
    t[43] !== I ||
    t[44] !== z ||
    t[45] !== W ||
    t[46] !== G ||
    t[47] !== k ||
    t[48] !== M
        ? ((K = (0, y.jsxs)(f, {
              children: [
                  O,
                  (0, y.jsx)(d, {
                      children: (0, y.jsxs)(`form`, {
                          onSubmit: k,
                          className: `grid gap-4 sm:grid-cols-5`,
                          children: [M, P, I, z, W, G],
                      }),
                  }),
              ],
          })),
          (t[42] = P),
          (t[43] = I),
          (t[44] = z),
          (t[45] = W),
          (t[46] = G),
          (t[47] = k),
          (t[48] = M),
          (t[49] = K))
        : (K = t[49]);
    let q;
    t[50] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((q = (0, y.jsx)(u, {
              children: (0, y.jsx)(l, { children: `Settlement Batches` }),
          })),
          (t[50] = q))
        : (q = t[50]);
    let J;
    t[51] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((J = (0, y.jsx)(`thead`, {
              className: `border-b border-border text-xs text-muted-foreground uppercase`,
              children: (0, y.jsxs)(`tr`, {
                  children: [
                      (0, y.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Code`,
                      }),
                      (0, y.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Name`,
                      }),
                      (0, y.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Window`,
                      }),
                      (0, y.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Workers`,
                      }),
                      (0, y.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Net Total`,
                      }),
                      (0, y.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Exceptions`,
                      }),
                      (0, y.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Status`,
                      }),
                      (0, y.jsx)(`th`, {
                          className: `py-2 text-right`,
                          children: `Workflow`,
                      }),
                  ],
              }),
          })),
          (t[51] = J))
        : (J = t[51]);
    let Y;
    if (t[52] !== b.data) {
        let e;
        (t[54] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (e) =>
                  (0, y.jsxs)(
                      `tr`,
                      {
                          children: [
                              (0, y.jsx)(`td`, {
                                  className: `py-2.5 pr-4 font-mono text-xs`,
                                  children: e.code,
                              }),
                              (0, y.jsx)(`td`, {
                                  className: `py-2.5 pr-4 font-medium`,
                                  children: e.name,
                              }),
                              (0, y.jsxs)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: [
                                      e.period_start_date,
                                      ` →`,
                                      ` `,
                                      e.period_end_date,
                                  ],
                              }),
                              (0, y.jsx)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: e.total_workers,
                              }),
                              (0, y.jsx)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: T(e.total_net_minor, e.currency),
                              }),
                              (0, y.jsx)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: e.exception_count,
                              }),
                              (0, y.jsx)(`td`, {
                                  className: `py-2.5 pr-4`,
                                  children: (0, y.jsx)(a, { status: e.status }),
                              }),
                              (0, y.jsx)(`td`, {
                                  className: `py-2.5 text-right`,
                                  children: (0, y.jsxs)(`div`, {
                                      className: `inline-flex gap-2`,
                                      children: [
                                          e.status === `open` &&
                                              (0, y.jsx)(o, {
                                                  size: `sm`,
                                                  onClick: () =>
                                                      n.post(
                                                          p.url(e.id),
                                                          {},
                                                          {
                                                              preserveScroll:
                                                                  !0,
                                                          },
                                                      ),
                                                  children: `Calculate`,
                                              }),
                                          e.status === `pending_approval` &&
                                              (0, y.jsx)(o, {
                                                  size: `sm`,
                                                  onClick: () =>
                                                      n.post(
                                                          g.url(e.id),
                                                          {},
                                                          {
                                                              preserveScroll:
                                                                  !0,
                                                          },
                                                      ),
                                                  children: `Approve & Dispatch`,
                                              }),
                                          e.status === `approved` &&
                                              (0, y.jsx)(o, {
                                                  size: `sm`,
                                                  variant: `outline`,
                                                  onClick: () =>
                                                      n.post(
                                                          h.url(e.id),
                                                          {},
                                                          {
                                                              preserveScroll:
                                                                  !0,
                                                          },
                                                      ),
                                                  children: `Close`,
                                              }),
                                      ],
                                  }),
                              }),
                          ],
                      },
                      e.id,
                  )),
              (t[54] = e))
            : (e = t[54]),
            (Y = b.data.map(e)),
            (t[52] = b.data),
            (t[53] = Y));
    } else Y = t[53];
    let X;
    t[55] === Y
        ? (X = t[56])
        : ((X = (0, y.jsxs)(`table`, {
              className: `w-full text-left text-sm`,
              children: [
                  J,
                  (0, y.jsx)(`tbody`, {
                      className: `divide-y divide-border`,
                      children: Y,
                  }),
              ],
          })),
          (t[55] = Y),
          (t[56] = X));
    let Z;
    t[57] === b
        ? (Z = t[58])
        : ((Z = (0, y.jsx)(`div`, {
              className: `mt-4`,
              children: (0, y.jsx)(c, { paginated: b }),
          })),
          (t[57] = b),
          (t[58] = Z));
    let Q;
    t[59] !== X || t[60] !== Z
        ? ((Q = (0, y.jsxs)(f, {
              children: [
                  q,
                  (0, y.jsxs)(d, {
                      className: `overflow-x-auto`,
                      children: [X, Z],
                  }),
              ],
          })),
          (t[59] = X),
          (t[60] = Z),
          (t[61] = Q))
        : (Q = t[61]);
    let $;
    return (
        t[62] !== K || t[63] !== Q
            ? (($ = (0, y.jsxs)(y.Fragment, {
                  children: [
                      E,
                      (0, y.jsxs)(`div`, {
                          className: `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [D, K, Q],
                      }),
                  ],
              })),
              (t[62] = K),
              (t[63] = Q),
              (t[64] = $))
            : ($ = t[64]),
        $
    );
}
function x(e) {
    return (0, y.jsx)(`option`, { value: e.id, children: e.name }, e.id);
}
function te(e, t) {
    return `${t} ${(e / 100).toFixed(2)}`;
}
export { b as default };
