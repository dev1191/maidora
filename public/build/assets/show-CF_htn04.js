import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n as ee, o as te, r as ne } from './dist-BbC2gxNI.js';
import {
    Bn as re,
    Ht as ie,
    Mn as ae,
    Ut as oe,
    Wt as se,
    Zn as ce,
    u as le,
} from './app-vZQhOQgb.js';
import { t as ue } from './calendar-DiJhV7Yu.js';
import { t as de } from './download-BxNc46JQ.js';
import { t as fe } from './status-badge-Cl7L3ahM.js';
import { t as pe } from './app-button-DAWzg1RC.js';
import { t as me } from './app-input-ZmafDdP4.js';
import { a as n, i as r, n as i, t as a } from './card-yu7HIpAT.js';
var he = e(),
    o = t();
function s(e) {
    let t = (0, he.c)(141),
        { booking: s } = e,
        _e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_e = { reason_code: `ops_cancelled`, note: `` }), (t[0] = _e))
        : (_e = t[0]);
    let c = te(_e),
        ve;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ve = [
              `completed`,
              `cancelled`,
              `failed`,
              `in_progress`,
              `disputed`,
          ]),
          (t[1] = ve))
        : (ve = t[1]);
    let ye = !ve.includes(s.status),
        be;
    t[2] !== s.id || t[3] !== c
        ? ((be = function (e) {
              (e.preventDefault(),
                  c.post(ie.url(s.id), { preserveScroll: !0 }));
          }),
          (t[2] = s.id),
          (t[3] = c),
          (t[4] = be))
        : (be = t[4]);
    let xe = be,
        Se = `Booking #${s.booking_number}`,
        l;
    t[5] === Se
        ? (l = t[6])
        : ((l = (0, o.jsx)(ee, { title: Se })), (t[5] = Se), (t[6] = l));
    let Ce;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ce = oe()), (t[7] = Ce))
        : (Ce = t[7]);
    let we;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((we = (0, o.jsxs)(ne, {
              href: Ce,
              className: `inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
              children: [
                  (0, o.jsx)(ce, { className: `h-3.5 w-3.5` }),
                  `Back to bookings`,
              ],
          })),
          (t[8] = we))
        : (we = t[8]);
    let u;
    t[9] === s.booking_number
        ? (u = t[10])
        : ((u = (0, o.jsxs)(`h1`, {
              className: `text-2xl font-semibold tracking-tight text-foreground`,
              children: [`Booking #`, s.booking_number],
          })),
          (t[9] = s.booking_number),
          (t[10] = u));
    let d;
    t[11] === s.status
        ? (d = t[12])
        : ((d = (0, o.jsx)(fe, { status: s.status })),
          (t[11] = s.status),
          (t[12] = d));
    let f;
    t[13] === s.payment_status
        ? (f = t[14])
        : ((f = (0, o.jsx)(fe, { status: s.payment_status })),
          (t[13] = s.payment_status),
          (t[14] = f));
    let p;
    t[15] === s.booking_type
        ? (p = t[16])
        : ((p = s.booking_type.replace(`_`, ` `)),
          (t[15] = s.booking_type),
          (t[16] = p));
    let m;
    t[17] === p
        ? (m = t[18])
        : ((m = (0, o.jsx)(le, {
              variant: `outline`,
              className: `capitalize`,
              children: p,
          })),
          (t[17] = p),
          (t[18] = m));
    let h;
    t[19] !== f || t[20] !== m || t[21] !== u || t[22] !== d
        ? ((h = (0, o.jsxs)(`div`, {
              className: `flex flex-wrap items-center gap-2.5`,
              children: [u, d, f, m],
          })),
          (t[19] = f),
          (t[20] = m),
          (t[21] = u),
          (t[22] = d),
          (t[23] = h))
        : (h = t[23]);
    let Te = s.created_at ?? `—`,
        g;
    t[24] !== s.duration_minutes || t[25] !== Te
        ? ((g = (0, o.jsxs)(`p`, {
              className: `text-sm text-muted-foreground tabular-nums`,
              children: [
                  `Created `,
                  Te,
                  ` — Duration`,
                  ` `,
                  s.duration_minutes,
                  ` mins`,
              ],
          })),
          (t[24] = s.duration_minutes),
          (t[25] = Te),
          (t[26] = g))
        : (g = t[26]);
    let _;
    t[27] !== h || t[28] !== g
        ? ((_ = (0, o.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [we, h, g],
          })),
          (t[27] = h),
          (t[28] = g),
          (t[29] = _))
        : (_ = t[29]);
    let Ee;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ee = (0, o.jsx)(`p`, {
              className: `text-xs text-muted-foreground`,
              children: `Total`,
          })),
          (t[30] = Ee))
        : (Ee = t[30]);
    let De = s.currency,
        v;
    t[31] === s.total_amount
        ? (v = t[32])
        : ((v = s.total_amount.toFixed(2)),
          (t[31] = s.total_amount),
          (t[32] = v));
    let y;
    t[33] !== s.currency || t[34] !== v
        ? ((y = (0, o.jsxs)(`div`, {
              className: `text-right`,
              children: [
                  Ee,
                  (0, o.jsxs)(`p`, {
                      className: `text-2xl font-semibold text-foreground tabular-nums`,
                      children: [De, ` `, v],
                  }),
              ],
          })),
          (t[33] = s.currency),
          (t[34] = v),
          (t[35] = y))
        : (y = t[35]);
    let b;
    t[36] === s.id
        ? (b = t[37])
        : ((b = se.url(s.id)), (t[36] = s.id), (t[37] = b));
    let Oe;
    t[38] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Oe = (0, o.jsx)(de, { className: `mr-1.5 h-3.5 w-3.5` })),
          (t[38] = Oe))
        : (Oe = t[38]);
    let x;
    t[39] === b
        ? (x = t[40])
        : ((x = (0, o.jsx)(pe, {
              asChild: !0,
              size: `sm`,
              variant: `outline`,
              children: (0, o.jsxs)(`a`, {
                  href: b,
                  children: [Oe, `Download Invoice`],
              }),
          })),
          (t[39] = b),
          (t[40] = x));
    let S;
    t[41] !== y || t[42] !== x
        ? ((S = (0, o.jsxs)(`div`, {
              className: `flex flex-col items-end gap-2`,
              children: [y, x],
          })),
          (t[41] = y),
          (t[42] = x),
          (t[43] = S))
        : (S = t[43]);
    let C;
    t[44] !== _ || t[45] !== S
        ? ((C = (0, o.jsxs)(`div`, {
              className: `flex flex-wrap items-start justify-between gap-4`,
              children: [_, S],
          })),
          (t[44] = _),
          (t[45] = S),
          (t[46] = C))
        : (C = t[46]);
    let ke;
    t[47] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ke = (0, o.jsx)(r, {
              children: (0, o.jsx)(n, {
                  className: `text-base`,
                  children: `Service Items & Pricing`,
              }),
          })),
          (t[47] = ke))
        : (ke = t[47]);
    let w;
    if (t[48] !== s.currency || t[49] !== s.items) {
        let e;
        (t[51] === s.currency
            ? (e = t[52])
            : ((e = (e) =>
                  (0, o.jsxs)(
                      `div`,
                      {
                          className: `flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0`,
                          children: [
                              (0, o.jsxs)(`div`, {
                                  children: [
                                      (0, o.jsx)(`p`, {
                                          className: `text-sm font-medium text-foreground`,
                                          children: e.name,
                                      }),
                                      (0, o.jsxs)(`p`, {
                                          className: `text-xs text-muted-foreground capitalize tabular-nums`,
                                          children: [
                                              e.item_type,
                                              ` —`,
                                              ` `,
                                              e.duration_minutes,
                                              ` mins × `,
                                              e.quantity,
                                          ],
                                      }),
                                  ],
                              }),
                              (0, o.jsxs)(`span`, {
                                  className: `text-sm font-medium text-foreground tabular-nums`,
                                  children: [
                                      s.currency,
                                      ` `,
                                      e.total_price.toFixed(2),
                                  ],
                              }),
                          ],
                      },
                      e.id,
                  )),
              (t[51] = s.currency),
              (t[52] = e)),
            (w = s.items.map(e)),
            (t[48] = s.currency),
            (t[49] = s.items),
            (t[50] = w));
    } else w = t[50];
    let T;
    t[53] === w
        ? (T = t[54])
        : ((T = (0, o.jsx)(`div`, {
              className: `divide-y divide-border`,
              children: w,
          })),
          (t[53] = w),
          (t[54] = T));
    let Ae;
    t[55] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ae = (0, o.jsx)(`span`, { children: `Subtotal` })), (t[55] = Ae))
        : (Ae = t[55]);
    let je = s.currency,
        E;
    t[56] === s.subtotal
        ? (E = t[57])
        : ((E = s.subtotal.toFixed(2)), (t[56] = s.subtotal), (t[57] = E));
    let D;
    t[58] !== s.currency || t[59] !== E
        ? ((D = (0, o.jsxs)(`div`, {
              className: `flex justify-between text-muted-foreground`,
              children: [
                  Ae,
                  (0, o.jsxs)(`span`, {
                      className: `tabular-nums`,
                      children: [je, ` `, E],
                  }),
              ],
          })),
          (t[58] = s.currency),
          (t[59] = E),
          (t[60] = D))
        : (D = t[60]);
    let O;
    t[61] !== s.addon_total || t[62] !== s.currency
        ? ((O =
              s.addon_total > 0 &&
              (0, o.jsxs)(`div`, {
                  className: `flex justify-between text-muted-foreground`,
                  children: [
                      (0, o.jsx)(`span`, { children: `Add-ons` }),
                      (0, o.jsxs)(`span`, {
                          className: `tabular-nums`,
                          children: [s.currency, ` `, s.addon_total.toFixed(2)],
                      }),
                  ],
              })),
          (t[61] = s.addon_total),
          (t[62] = s.currency),
          (t[63] = O))
        : (O = t[63]);
    let k;
    t[64] !== s.currency || t[65] !== s.discount_total
        ? ((k =
              s.discount_total > 0 &&
              (0, o.jsxs)(`div`, {
                  className: `flex justify-between text-emerald-600`,
                  children: [
                      (0, o.jsx)(`span`, { children: `Discount` }),
                      (0, o.jsxs)(`span`, {
                          className: `tabular-nums`,
                          children: [
                              `-`,
                              s.currency,
                              ` `,
                              s.discount_total.toFixed(2),
                          ],
                      }),
                  ],
              })),
          (t[64] = s.currency),
          (t[65] = s.discount_total),
          (t[66] = k))
        : (k = t[66]);
    let Me;
    t[67] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Me = (0, o.jsx)(`span`, { children: `Tax` })), (t[67] = Me))
        : (Me = t[67]);
    let Ne = s.currency,
        A;
    t[68] === s.tax_total
        ? (A = t[69])
        : ((A = s.tax_total.toFixed(2)), (t[68] = s.tax_total), (t[69] = A));
    let j;
    t[70] !== s.currency || t[71] !== A
        ? ((j = (0, o.jsxs)(`div`, {
              className: `flex justify-between text-muted-foreground`,
              children: [
                  Me,
                  (0, o.jsxs)(`span`, {
                      className: `tabular-nums`,
                      children: [Ne, ` `, A],
                  }),
              ],
          })),
          (t[70] = s.currency),
          (t[71] = A),
          (t[72] = j))
        : (j = t[72]);
    let Pe;
    t[73] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Pe = (0, o.jsx)(`span`, { children: `Total` })), (t[73] = Pe))
        : (Pe = t[73]);
    let Fe = s.currency,
        M;
    t[74] === s.total_amount
        ? (M = t[75])
        : ((M = s.total_amount.toFixed(2)),
          (t[74] = s.total_amount),
          (t[75] = M));
    let N;
    t[76] !== s.currency || t[77] !== M
        ? ((N = (0, o.jsxs)(`div`, {
              className: `flex justify-between border-t border-border pt-2 font-semibold text-foreground`,
              children: [
                  Pe,
                  (0, o.jsxs)(`span`, {
                      className: `tabular-nums`,
                      children: [Fe, ` `, M],
                  }),
              ],
          })),
          (t[76] = s.currency),
          (t[77] = M),
          (t[78] = N))
        : (N = t[78]);
    let P;
    t[79] !== D || t[80] !== O || t[81] !== k || t[82] !== j || t[83] !== N
        ? ((P = (0, o.jsxs)(`div`, {
              className: `space-y-1.5 border-t border-border pt-4 text-sm`,
              children: [D, O, k, j, N],
          })),
          (t[79] = D),
          (t[80] = O),
          (t[81] = k),
          (t[82] = j),
          (t[83] = N),
          (t[84] = P))
        : (P = t[84]);
    let F;
    t[85] !== T || t[86] !== P
        ? ((F = (0, o.jsxs)(a, {
              children: [
                  ke,
                  (0, o.jsxs)(i, { className: `space-y-4`, children: [T, P] }),
              ],
          })),
          (t[85] = T),
          (t[86] = P),
          (t[87] = F))
        : (F = t[87]);
    let Ie;
    t[88] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ie = (0, o.jsx)(r, {
              children: (0, o.jsx)(n, {
                  className: `text-base`,
                  children: `Status History`,
              }),
          })),
          (t[88] = Ie))
        : (Ie = t[88]);
    let I;
    t[89] === s.status_history
        ? (I = t[90])
        : ((I =
              s.status_history.length === 0
                  ? (0, o.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: `No status transitions recorded.`,
                    })
                  : s.status_history.map(ge)),
          (t[89] = s.status_history),
          (t[90] = I));
    let L;
    t[91] === I
        ? (L = t[92])
        : ((L = (0, o.jsxs)(a, {
              children: [
                  Ie,
                  (0, o.jsx)(i, {
                      className: `divide-y divide-border`,
                      children: I,
                  }),
              ],
          })),
          (t[91] = I),
          (t[92] = L));
    let R;
    t[93] !== F || t[94] !== L
        ? ((R = (0, o.jsxs)(`div`, {
              className: `space-y-6 lg:col-span-8`,
              children: [F, L],
          })),
          (t[93] = F),
          (t[94] = L),
          (t[95] = R))
        : (R = t[95]);
    let Le;
    t[96] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Le = (0, o.jsx)(r, {
              children: (0, o.jsxs)(n, {
                  className: `flex items-center gap-2 text-base`,
                  children: [
                      (0, o.jsx)(ae, {
                          className: `h-4 w-4 text-muted-foreground`,
                      }),
                      `Customer & Location`,
                  ],
              }),
          })),
          (t[96] = Le))
        : (Le = t[96]);
    let z;
    t[97] === s.customer.name
        ? (z = t[98])
        : ((z = (0, o.jsx)(`p`, {
              className: `font-medium text-foreground`,
              children: s.customer.name,
          })),
          (t[97] = s.customer.name),
          (t[98] = z));
    let B;
    t[99] === s.customer.phone
        ? (B = t[100])
        : ((B =
              s.customer.phone &&
              (0, o.jsx)(`p`, {
                  className: `text-xs text-muted-foreground tabular-nums`,
                  children: s.customer.phone,
              })),
          (t[99] = s.customer.phone),
          (t[100] = B));
    let V;
    t[101] !== z || t[102] !== B
        ? ((V = (0, o.jsxs)(`div`, { children: [z, B] })),
          (t[101] = z),
          (t[102] = B),
          (t[103] = V))
        : (V = t[103]);
    let Re;
    t[104] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Re = (0, o.jsx)(re, {
              className: `mt-0.5 h-4 w-4 shrink-0 text-muted-foreground`,
          })),
          (t[104] = Re))
        : (Re = t[104]);
    let ze = s.address_snapshot.label ?? s.zone.name ?? `Service Address`,
        H;
    t[105] === ze
        ? (H = t[106])
        : ((H = (0, o.jsx)(`p`, {
              className: `font-medium text-foreground`,
              children: ze,
          })),
          (t[105] = ze),
          (t[106] = H));
    let Be = s.address_snapshot.address_text ?? `—`,
        U;
    t[107] === Be
        ? (U = t[108])
        : ((U = (0, o.jsx)(`p`, {
              className: `text-xs text-muted-foreground`,
              children: Be,
          })),
          (t[107] = Be),
          (t[108] = U));
    let W;
    t[109] === s.address_snapshot.instructions
        ? (W = t[110])
        : ((W =
              s.address_snapshot.instructions &&
              (0, o.jsxs)(`p`, {
                  className: `text-xs text-muted-foreground`,
                  children: [`Note:`, ` `, s.address_snapshot.instructions],
              })),
          (t[109] = s.address_snapshot.instructions),
          (t[110] = W));
    let G;
    t[111] !== H || t[112] !== U || t[113] !== W
        ? ((G = (0, o.jsxs)(`div`, {
              className: `flex items-start gap-2 border-t border-border pt-3`,
              children: [
                  Re,
                  (0, o.jsxs)(`div`, {
                      className: `space-y-0.5`,
                      children: [H, U, W],
                  }),
              ],
          })),
          (t[111] = H),
          (t[112] = U),
          (t[113] = W),
          (t[114] = G))
        : (G = t[114]);
    let K;
    t[115] === s.scheduled_start_at
        ? (K = t[116])
        : ((K =
              s.scheduled_start_at &&
              (0, o.jsxs)(`div`, {
                  className: `flex items-center gap-2 border-t border-border pt-3 text-xs text-muted-foreground tabular-nums`,
                  children: [
                      (0, o.jsx)(ue, { className: `h-4 w-4 shrink-0` }),
                      (0, o.jsxs)(`span`, {
                          children: [`Scheduled:`, ` `, s.scheduled_start_at],
                      }),
                  ],
              })),
          (t[115] = s.scheduled_start_at),
          (t[116] = K));
    let q;
    t[117] !== V || t[118] !== G || t[119] !== K
        ? ((q = (0, o.jsxs)(a, {
              children: [
                  Le,
                  (0, o.jsxs)(i, {
                      className: `space-y-3 text-sm`,
                      children: [V, G, K],
                  }),
              ],
          })),
          (t[117] = V),
          (t[118] = G),
          (t[119] = K),
          (t[120] = q))
        : (q = t[120]);
    let Ve;
    t[121] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ve = (0, o.jsx)(r, {
              children: (0, o.jsx)(n, {
                  className: `text-base`,
                  children: `Assigned Worker`,
              }),
          })),
          (t[121] = Ve))
        : (Ve = t[121]);
    let J;
    t[122] === s.active_assignment
        ? (J = t[123])
        : ((J = (0, o.jsxs)(a, {
              children: [
                  Ve,
                  (0, o.jsx)(i, {
                      className: `space-y-2 text-sm`,
                      children: s.active_assignment?.worker
                          ? (0, o.jsxs)(o.Fragment, {
                                children: [
                                    (0, o.jsxs)(`p`, {
                                        className: `font-medium text-foreground`,
                                        children: [
                                            s.active_assignment.worker
                                                .display_name,
                                            ` `,
                                            `(`,
                                            s.active_assignment.worker
                                                .worker_code,
                                            `)`,
                                        ],
                                    }),
                                    (0, o.jsxs)(`p`, {
                                        className: `text-xs text-muted-foreground tabular-nums`,
                                        children: [
                                            `Rating`,
                                            ` `,
                                            s.active_assignment.worker.rating_average.toFixed(
                                                1,
                                            ),
                                            ` `,
                                            `— Status`,
                                            ` `,
                                            s.active_assignment.status,
                                        ],
                                    }),
                                ],
                            })
                          : (0, o.jsx)(`p`, {
                                className: `text-xs text-muted-foreground`,
                                children: `No worker assigned yet.`,
                            }),
                  }),
              ],
          })),
          (t[122] = s.active_assignment),
          (t[123] = J));
    let Y;
    t[124] !== c || t[125] !== xe || t[126] !== ye
        ? ((Y =
              ye &&
              (0, o.jsxs)(a, {
                  children: [
                      (0, o.jsx)(r, {
                          children: (0, o.jsx)(n, {
                              className: `text-base`,
                              children: `Cancel Booking`,
                          }),
                      }),
                      (0, o.jsx)(i, {
                          children: (0, o.jsxs)(`form`, {
                              onSubmit: xe,
                              className: `space-y-3`,
                              children: [
                                  (0, o.jsx)(me, {
                                      label: `Reason Code`,
                                      value: c.data.reason_code,
                                      onChange: (e) =>
                                          c.setData(
                                              `reason_code`,
                                              e.target.value,
                                          ),
                                      error: c.errors.reason_code,
                                      required: !0,
                                  }),
                                  (0, o.jsx)(me, {
                                      label: `Note (optional)`,
                                      value: c.data.note,
                                      onChange: (e) =>
                                          c.setData(`note`, e.target.value),
                                      error: c.errors.note,
                                  }),
                                  (0, o.jsx)(pe, {
                                      type: `submit`,
                                      variant: `destructive`,
                                      size: `sm`,
                                      disabled: c.processing,
                                      children: `Cancel Booking`,
                                  }),
                              ],
                          }),
                      }),
                  ],
              })),
          (t[124] = c),
          (t[125] = xe),
          (t[126] = ye),
          (t[127] = Y))
        : (Y = t[127]);
    let X;
    t[128] !== q || t[129] !== J || t[130] !== Y
        ? ((X = (0, o.jsxs)(`div`, {
              className: `space-y-6 lg:col-span-4`,
              children: [q, J, Y],
          })),
          (t[128] = q),
          (t[129] = J),
          (t[130] = Y),
          (t[131] = X))
        : (X = t[131]);
    let Z;
    t[132] !== R || t[133] !== X
        ? ((Z = (0, o.jsxs)(`div`, {
              className: `grid items-start gap-6 lg:grid-cols-12`,
              children: [R, X],
          })),
          (t[132] = R),
          (t[133] = X),
          (t[134] = Z))
        : (Z = t[134]);
    let Q;
    t[135] !== C || t[136] !== Z
        ? ((Q = (0, o.jsxs)(`div`, {
              className: `mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 md:p-6`,
              children: [C, Z],
          })),
          (t[135] = C),
          (t[136] = Z),
          (t[137] = Q))
        : (Q = t[137]);
    let $;
    return (
        t[138] !== l || t[139] !== Q
            ? (($ = (0, o.jsxs)(o.Fragment, { children: [l, Q] })),
              (t[138] = l),
              (t[139] = Q),
              (t[140] = $))
            : ($ = t[140]),
        $
    );
}
function ge(e) {
    return (0, o.jsxs)(
        `div`,
        {
            className: `flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0`,
            children: [
                (0, o.jsxs)(`div`, {
                    className: `flex items-center gap-2`,
                    children: [
                        (0, o.jsx)(fe, { status: e.to_status }),
                        (0, o.jsxs)(`span`, {
                            className: `text-xs text-muted-foreground`,
                            children: [
                                `by `,
                                e.actor_type,
                                e.reason_code ? ` (${e.reason_code})` : ``,
                            ],
                        }),
                    ],
                }),
                (0, o.jsx)(`span`, {
                    className: `text-xs text-muted-foreground tabular-nums`,
                    children: e.created_at,
                }),
            ],
        },
        e.id,
    );
}
export { s as default };
