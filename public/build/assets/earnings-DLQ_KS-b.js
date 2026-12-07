import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as i, n as ee } from './dist-BbC2gxNI.js';
import { t as a } from './download-BxNc46JQ.js';
import { t as te } from './status-badge-Cl7L3ahM.js';
import { t as o } from './app-button-DAWzg1RC.js';
import { t as ne } from './app-input-ZmafDdP4.js';
import { t as s } from './app-select-DOtIdnTK.js';
import { EarningsSummaryCards as re } from './earnings-summary-cards-BjPOw-H9.js';
import { StatementDetailDrawer as c } from './statement-detail-drawer-D58KGJ4O.js';
import { t as ie } from './data-table-pagination-Bin332nW.js';
import { q as ae, u as oe } from './app-vZQhOQgb.js';
import { a as l, i as u, n as d, t as f } from './card-yu7HIpAT.js';
var se = t(),
    p = e(n(), 1),
    m = r();
function h(e) {
    let t = (0, se.c)(66),
        { summary: n, statements: r, entries: h, zones: g, filters: _ } = e,
        [v, y] = (0, p.useState)(null),
        [b, ue] = (0, p.useState)(_.search),
        x = le,
        S;
    t[0] !== _ || t[1] !== b
        ? ((S = function (e) {
              i.get(
                  `/admin/earnings`,
                  { ..._, search: b, ...e },
                  { preserveState: !0, preserveScroll: !0, replace: !0 },
              );
          }),
          (t[0] = _),
          (t[1] = b),
          (t[2] = S))
        : (S = t[2]);
    let C = S,
        w;
    t[3] !== _.period || t[4] !== _.zone_id || t[5] !== b
        ? ((w = function () {
              let e = new URLSearchParams({
                  period: _.period,
                  ...(b ? { search: b } : {}),
                  ...(_.zone_id ? { zone_id: _.zone_id } : {}),
              });
              window.location.href = `/admin/earnings/export?${e.toString()}`;
          }),
          (t[3] = _.period),
          (t[4] = _.zone_id),
          (t[5] = b),
          (t[6] = w))
        : (w = t[6]);
    let T = w,
        E;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, m.jsx)(ee, { title: `Worker Earnings` })), (t[7] = E))
        : (E = t[7]);
    let D;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, m.jsxs)(`div`, {
              children: [
                  (0, m.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Worker Earnings & Daily Statements`,
                  }),
                  (0, m.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Immutable earning entries and rebuilt daily worker`,
                  }),
              ],
          })),
          (t[8] = D))
        : (D = t[8]);
    let O;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = [`daily`, `weekly`, `monthly`, `all`]), (t[9] = O))
        : (O = t[9]);
    let k;
    t[10] !== C || t[11] !== _.period
        ? ((k = O.map((e) =>
              (0, m.jsx)(
                  o,
                  {
                      size: `sm`,
                      variant: _.period === e ? `default` : `outline`,
                      onClick: () => C({ period: e }),
                      children:
                          e === `daily`
                              ? `Today`
                              : e === `weekly`
                                ? `Weekly`
                                : e === `monthly`
                                  ? `Monthly`
                                  : `All`,
                  },
                  e,
              ),
          )),
          (t[10] = C),
          (t[11] = _.period),
          (t[12] = k))
        : (k = t[12]);
    let A;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (e) => ue(e.target.value)), (t[13] = A))
        : (A = t[13]);
    let j;
    t[14] !== C || t[15] !== b
        ? ((j = (e) => {
              e.key === `Enter` && C({ search: b });
          }),
          (t[14] = C),
          (t[15] = b),
          (t[16] = j))
        : (j = t[16]);
    let M;
    t[17] !== b || t[18] !== j
        ? ((M = (0, m.jsx)(ne, {
              containerClassName: `w-52`,
              placeholder: `Search worker name or code`,
              value: b,
              onChange: A,
              onKeyDown: j,
          })),
          (t[17] = b),
          (t[18] = j),
          (t[19] = M))
        : (M = t[19]);
    let N = _.zone_id || void 0,
        P;
    t[20] === C
        ? (P = t[21])
        : ((P = (e) => C({ zone_id: e })), (t[20] = C), (t[21] = P));
    let F;
    t[22] === g ? (F = t[23]) : ((F = g.map(ce)), (t[22] = g), (t[23] = F));
    let I;
    t[24] !== N || t[25] !== P || t[26] !== F
        ? ((I = (0, m.jsx)(s, {
              containerClassName: `w-44`,
              placeholder: `All zones`,
              value: N,
              onValueChange: P,
              options: F,
          })),
          (t[24] = N),
          (t[25] = P),
          (t[26] = F),
          (t[27] = I))
        : (I = t[27]);
    let L;
    t[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, m.jsx)(a, { className: `size-4` })), (t[28] = L))
        : (L = t[28]);
    let R;
    t[29] === T
        ? (R = t[30])
        : ((R = (0, m.jsx)(o, {
              size: `sm`,
              variant: `outline`,
              icon: L,
              onClick: T,
              children: `Export Excel`,
          })),
          (t[29] = T),
          (t[30] = R));
    let z;
    t[31] !== I || t[32] !== R || t[33] !== k || t[34] !== M
        ? ((z = (0, m.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
              children: [
                  D,
                  (0, m.jsxs)(`div`, {
                      className: `flex flex-wrap items-center gap-2`,
                      children: [k, M, I, R],
                  }),
              ],
          })),
          (t[31] = I),
          (t[32] = R),
          (t[33] = k),
          (t[34] = M),
          (t[35] = z))
        : (z = t[35]);
    let B;
    t[36] === n
        ? (B = t[37])
        : ((B = (0, m.jsx)(re, { summary: n, formatMinor: x })),
          (t[36] = n),
          (t[37] = B));
    let V;
    t[38] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((V = () => y(null)), (t[38] = V))
        : (V = t[38]);
    let H;
    t[39] === v
        ? (H = t[40])
        : ((H = (0, m.jsx)(c, { statement: v, onClose: V, formatMinor: x })),
          (t[39] = v),
          (t[40] = H));
    let U;
    t[41] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((U = (0, m.jsx)(u, {
              children: (0, m.jsx)(l, { children: `Daily Worker Statements` }),
          })),
          (t[41] = U))
        : (U = t[41]);
    let W;
    t[42] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((W = (0, m.jsx)(`thead`, {
              className: `border-b border-border text-xs text-muted-foreground`,
              children: (0, m.jsxs)(`tr`, {
                  children: [
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Date`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Worker`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Gross`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Reversals`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Net`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Available`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Reserved`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Paid`,
                      }),
                  ],
              }),
          })),
          (t[42] = W))
        : (W = t[42]);
    let G;
    if (t[43] !== r.data) {
        let e;
        (t[45] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (e) =>
                  (0, m.jsxs)(
                      `tr`,
                      {
                          onClick: () => y(e),
                          className: `cursor-pointer transition-colors hover:bg-muted/50`,
                          children: [
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: e.earning_date,
                              }),
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 pr-4 font-medium`,
                                  children: e.worker_name,
                              }),
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: x(e.gross_minor, e.currency),
                              }),
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 pr-4 text-destructive tabular-nums`,
                                  children: x(e.reversal_minor, e.currency),
                              }),
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 pr-4 font-medium tabular-nums`,
                                  children: x(e.net_minor, e.currency),
                              }),
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: x(e.available_minor, e.currency),
                              }),
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: x(e.reserved_minor, e.currency),
                              }),
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: x(e.paid_minor, e.currency),
                              }),
                          ],
                      },
                      e.id,
                  )),
              (t[45] = e))
            : (e = t[45]),
            (G = r.data.map(e)),
            (t[43] = r.data),
            (t[44] = G));
    } else G = t[44];
    let K;
    t[46] === G
        ? (K = t[47])
        : ((K = (0, m.jsxs)(`table`, {
              className: `w-full text-left text-sm`,
              children: [
                  W,
                  (0, m.jsx)(`tbody`, {
                      className: `divide-y divide-border`,
                      children: G,
                  }),
              ],
          })),
          (t[46] = G),
          (t[47] = K));
    let q;
    t[48] === r
        ? (q = t[49])
        : ((q = (0, m.jsx)(`div`, {
              className: `mt-4`,
              children: (0, m.jsx)(ie, { paginated: r }),
          })),
          (t[48] = r),
          (t[49] = q));
    let J;
    t[50] !== K || t[51] !== q
        ? ((J = (0, m.jsxs)(f, {
              children: [
                  U,
                  (0, m.jsxs)(d, {
                      className: `overflow-x-auto`,
                      children: [K, q],
                  }),
              ],
          })),
          (t[50] = K),
          (t[51] = q),
          (t[52] = J))
        : (J = t[52]);
    let Y;
    t[53] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Y = (0, m.jsx)(u, {
              children: (0, m.jsx)(l, {
                  children: `Recent Earning Ledger Entries`,
              }),
          })),
          (t[53] = Y))
        : (Y = t[53]);
    let X;
    t[54] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = (0, m.jsx)(`thead`, {
              className: `border-b border-border text-xs text-muted-foreground`,
              children: (0, m.jsxs)(`tr`, {
                  children: [
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Worker`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Source`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Direction`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Amount`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Status`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Notes`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 text-right`,
                          children: `Action`,
                      }),
                  ],
              }),
          })),
          (t[54] = X))
        : (X = t[54]);
    let Z;
    if (t[55] !== h) {
        let e;
        (t[57] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (e) =>
                  (0, m.jsxs)(
                      `tr`,
                      {
                          children: [
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 pr-4 font-medium`,
                                  children: e.worker_name,
                              }),
                              (0, m.jsxs)(`td`, {
                                  className: `py-2.5 pr-4`,
                                  children: [e.source_type, ` #`, e.source_id],
                              }),
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 pr-4`,
                                  children: (0, m.jsx)(oe, {
                                      variant: `outline`,
                                      children: e.direction,
                                  }),
                              }),
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: x(e.amount_minor, e.currency),
                              }),
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 pr-4`,
                                  children: (0, m.jsx)(te, {
                                      status: e.status,
                                  }),
                              }),
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 pr-4 text-muted-foreground`,
                                  children: e.notes ?? `—`,
                              }),
                              (0, m.jsx)(`td`, {
                                  className: `py-2.5 text-right`,
                                  children:
                                      e.direction === `credit` &&
                                      e.status !== `reversed` &&
                                      (0, m.jsx)(o, {
                                          size: `sm`,
                                          variant: `outline`,
                                          onClick: () =>
                                              i.post(
                                                  ae.url(e.id),
                                                  {
                                                      reason: `Admin adjustment reversal`,
                                                  },
                                                  { preserveScroll: !0 },
                                              ),
                                          children: `Reverse`,
                                      }),
                              }),
                          ],
                      },
                      e.id,
                  )),
              (t[57] = e))
            : (e = t[57]),
            (Z = h.map(e)),
            (t[55] = h),
            (t[56] = Z));
    } else Z = t[56];
    let Q;
    t[58] === Z
        ? (Q = t[59])
        : ((Q = (0, m.jsxs)(f, {
              children: [
                  Y,
                  (0, m.jsx)(d, {
                      className: `overflow-x-auto`,
                      children: (0, m.jsxs)(`table`, {
                          className: `w-full text-left text-sm`,
                          children: [
                              X,
                              (0, m.jsx)(`tbody`, {
                                  className: `divide-y divide-border`,
                                  children: Z,
                              }),
                          ],
                      }),
                  }),
              ],
          })),
          (t[58] = Z),
          (t[59] = Q));
    let $;
    return (
        t[60] !== z || t[61] !== B || t[62] !== H || t[63] !== J || t[64] !== Q
            ? (($ = (0, m.jsxs)(m.Fragment, {
                  children: [
                      E,
                      (0, m.jsxs)(`div`, {
                          className: `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [z, B, H, J, Q],
                      }),
                  ],
              })),
              (t[60] = z),
              (t[61] = B),
              (t[62] = H),
              (t[63] = J),
              (t[64] = Q),
              (t[65] = $))
            : ($ = t[65]),
        $
    );
}
function ce(e) {
    return { label: e.name, value: String(e.id) };
}
function le(e, t) {
    return `${t} ${(e / 100).toFixed(2)}`;
}
export { h as default };
