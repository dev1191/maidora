import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { l as n, n as ee, o as te } from './dist-BbC2gxNI.js';
import { t as r } from './status-badge-Cl7L3ahM.js';
import { t as i } from './app-button-DAWzg1RC.js';
import { t as a } from './app-date-picker-B06xkZSA.js';
import { t as ne } from './data-table-pagination-Bin332nW.js';
import { a as o, i as s, n as c, r as re, t as l } from './card-yu7HIpAT.js';
import { t as u } from './label-DpFyToQa.js';
import { J as d, X as f, Y as p, Z as ie } from './app-vZQhOQgb.js';
var ae = e(),
    m = t();
function h(e) {
    let t = (0, ae.c)(79),
        { shifts: n, statusFilter: r, statuses: d, workers: f, zones: p } = e,
        h = f[0]?.id ? String(f[0].id) : ``,
        g = p[0]?.id ? String(p[0].id) : ``,
        _,
        v;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = new Date().toISOString().slice(0, 10)),
          (v = new Date().toISOString().slice(0, 10)),
          (t[0] = _),
          (t[1] = v))
        : ((_ = t[0]), (v = t[1]));
    let y;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = new Date().toISOString().slice(0, 10)), (t[2] = y))
        : (y = t[2]);
    let b;
    t[3] !== h || t[4] !== g
        ? ((b = {
              worker_profile_id: h,
              zone_id: g,
              shift_date: _,
              scheduled_start_at: `${v}T09:00`,
              scheduled_end_at: `${y}T17:00`,
          }),
          (t[3] = h),
          (t[4] = g),
          (t[5] = b))
        : (b = t[5]);
    let x = te(b),
        S;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, m.jsx)(ee, { title: `Worker Shifts` })), (t[6] = S))
        : (S = t[6]);
    let C;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, m.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, m.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Worker Shifts & Attendance`,
                  }),
                  (0, m.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Schedule shifts, review check-in/check-out attendance, and trigger shift earning calculations.`,
                  }),
              ],
          })),
          (t[7] = C))
        : (C = t[7]);
    let w;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, m.jsx)(`option`, {
              value: `all`,
              children: `All statuses`,
          })),
          (t[8] = w))
        : (w = t[8]);
    let T;
    t[9] === d ? (T = t[10]) : ((T = d.map(le)), (t[9] = d), (t[10] = T));
    let E;
    t[11] !== r || t[12] !== T
        ? ((E = (0, m.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
              children: [
                  C,
                  (0, m.jsxs)(`select`, {
                      className: `h-9 rounded-md border border-input bg-background px-3 text-sm`,
                      value: r,
                      onChange: ue,
                      children: [w, T],
                  }),
              ],
          })),
          (t[11] = r),
          (t[12] = T),
          (t[13] = E))
        : (E = t[13]);
    let D;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, m.jsxs)(s, {
              children: [
                  (0, m.jsx)(o, { children: `Schedule Worker Shift` }),
                  (0, m.jsx)(re, {
                      children: `Assign a worker to a scheduled shift window.`,
                  }),
              ],
          })),
          (t[14] = D))
        : (D = t[14]);
    let O;
    t[15] === x
        ? (O = t[16])
        : ((O = (e) => {
              (e.preventDefault(), x.post(ie.url(), { preserveScroll: !0 }));
          }),
          (t[15] = x),
          (t[16] = O));
    let k;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, m.jsx)(u, {
              htmlFor: `worker_profile_id`,
              children: `Worker`,
          })),
          (t[17] = k))
        : (k = t[17]);
    let de = x.data.worker_profile_id,
        A;
    t[18] === x
        ? (A = t[19])
        : ((A = (e) => x.setData(`worker_profile_id`, e.target.value)),
          (t[18] = x),
          (t[19] = A));
    let j;
    t[20] === f ? (j = t[21]) : ((j = f.map(ce)), (t[20] = f), (t[21] = j));
    let M;
    t[22] !== x.data.worker_profile_id || t[23] !== A || t[24] !== j
        ? ((M = (0, m.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  k,
                  (0, m.jsx)(`select`, {
                      id: `worker_profile_id`,
                      className: `flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm`,
                      value: de,
                      onChange: A,
                      required: !0,
                      children: j,
                  }),
              ],
          })),
          (t[22] = x.data.worker_profile_id),
          (t[23] = A),
          (t[24] = j),
          (t[25] = M))
        : (M = t[25]);
    let N;
    t[26] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = (0, m.jsx)(u, { htmlFor: `zone_id`, children: `Zone` })),
          (t[26] = N))
        : (N = t[26]);
    let P = x.data.zone_id,
        F;
    t[27] === x
        ? (F = t[28])
        : ((F = (e) => x.setData(`zone_id`, e.target.value)),
          (t[27] = x),
          (t[28] = F));
    let I;
    t[29] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = (0, m.jsx)(`option`, { value: ``, children: `No zone` })),
          (t[29] = I))
        : (I = t[29]);
    let L;
    t[30] === p ? (L = t[31]) : ((L = p.map(se)), (t[30] = p), (t[31] = L));
    let R;
    t[32] !== x.data.zone_id || t[33] !== F || t[34] !== L
        ? ((R = (0, m.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  N,
                  (0, m.jsxs)(`select`, {
                      id: `zone_id`,
                      className: `flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm`,
                      value: P,
                      onChange: F,
                      children: [I, L],
                  }),
              ],
          })),
          (t[32] = x.data.zone_id),
          (t[33] = F),
          (t[34] = L),
          (t[35] = R))
        : (R = t[35]);
    let z;
    t[36] === x
        ? (z = t[37])
        : ((z = (e) => x.setData(`shift_date`, e)), (t[36] = x), (t[37] = z));
    let B;
    t[38] !== x.data.shift_date || t[39] !== x.errors.shift_date || t[40] !== z
        ? ((B = (0, m.jsx)(a, {
              id: `shift_date`,
              label: `Date`,
              value: x.data.shift_date,
              onChange: z,
              error: x.errors.shift_date,
              required: !0,
          })),
          (t[38] = x.data.shift_date),
          (t[39] = x.errors.shift_date),
          (t[40] = z),
          (t[41] = B))
        : (B = t[41]);
    let V;
    t[42] === x
        ? (V = t[43])
        : ((V = (e) => x.setData(`scheduled_start_at`, e)),
          (t[42] = x),
          (t[43] = V));
    let H;
    t[44] !== x.data.scheduled_start_at ||
    t[45] !== x.errors.scheduled_start_at ||
    t[46] !== V
        ? ((H = (0, m.jsx)(a, {
              id: `scheduled_start_at`,
              label: `Start`,
              withTime: !0,
              value: x.data.scheduled_start_at,
              onChange: V,
              error: x.errors.scheduled_start_at,
              required: !0,
          })),
          (t[44] = x.data.scheduled_start_at),
          (t[45] = x.errors.scheduled_start_at),
          (t[46] = V),
          (t[47] = H))
        : (H = t[47]);
    let U;
    t[48] === x
        ? (U = t[49])
        : ((U = (e) => x.setData(`scheduled_end_at`, e)),
          (t[48] = x),
          (t[49] = U));
    let W;
    t[50] !== x.data.scheduled_end_at ||
    t[51] !== x.errors.scheduled_end_at ||
    t[52] !== U
        ? ((W = (0, m.jsx)(a, {
              id: `scheduled_end_at`,
              label: `End`,
              withTime: !0,
              value: x.data.scheduled_end_at,
              onChange: U,
              error: x.errors.scheduled_end_at,
              required: !0,
          })),
          (t[50] = x.data.scheduled_end_at),
          (t[51] = x.errors.scheduled_end_at),
          (t[52] = U),
          (t[53] = W))
        : (W = t[53]);
    let G;
    t[54] === x.processing
        ? (G = t[55])
        : ((G = (0, m.jsx)(`div`, {
              className: `sm:col-span-5`,
              children: (0, m.jsx)(i, {
                  type: `submit`,
                  disabled: x.processing,
                  children: `Schedule Shift`,
              }),
          })),
          (t[54] = x.processing),
          (t[55] = G));
    let K;
    t[56] !== O ||
    t[57] !== M ||
    t[58] !== R ||
    t[59] !== B ||
    t[60] !== H ||
    t[61] !== W ||
    t[62] !== G
        ? ((K = (0, m.jsxs)(l, {
              children: [
                  D,
                  (0, m.jsx)(c, {
                      children: (0, m.jsxs)(`form`, {
                          onSubmit: O,
                          className: `grid gap-4 sm:grid-cols-5`,
                          children: [M, R, B, H, W, G],
                      }),
                  }),
              ],
          })),
          (t[56] = O),
          (t[57] = M),
          (t[58] = R),
          (t[59] = B),
          (t[60] = H),
          (t[61] = W),
          (t[62] = G),
          (t[63] = K))
        : (K = t[63]);
    let q;
    t[64] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((q = (0, m.jsx)(s, {
              children: (0, m.jsx)(o, { children: `Shift Roster` }),
          })),
          (t[64] = q))
        : (q = t[64]);
    let J;
    t[65] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((J = (0, m.jsx)(`thead`, {
              className: `border-b border-border text-xs text-muted-foreground uppercase`,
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
                          children: `Zone`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Eligible Mins`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Status`,
                      }),
                      (0, m.jsx)(`th`, {
                          className: `py-2 text-right`,
                          children: `Actions`,
                      }),
                  ],
              }),
          })),
          (t[65] = J))
        : (J = t[65]);
    let Y;
    t[66] === n.data
        ? (Y = t[67])
        : ((Y = n.data.map(oe)), (t[66] = n.data), (t[67] = Y));
    let X;
    t[68] === Y
        ? (X = t[69])
        : ((X = (0, m.jsxs)(`table`, {
              className: `w-full text-left text-sm`,
              children: [
                  J,
                  (0, m.jsx)(`tbody`, {
                      className: `divide-y divide-border`,
                      children: Y,
                  }),
              ],
          })),
          (t[68] = Y),
          (t[69] = X));
    let Z;
    t[70] === n
        ? (Z = t[71])
        : ((Z = (0, m.jsx)(`div`, {
              className: `mt-4`,
              children: (0, m.jsx)(ne, { paginated: n }),
          })),
          (t[70] = n),
          (t[71] = Z));
    let Q;
    t[72] !== X || t[73] !== Z
        ? ((Q = (0, m.jsxs)(l, {
              children: [
                  q,
                  (0, m.jsxs)(c, {
                      className: `overflow-x-auto`,
                      children: [X, Z],
                  }),
              ],
          })),
          (t[72] = X),
          (t[73] = Z),
          (t[74] = Q))
        : (Q = t[74]);
    let $;
    return (
        t[75] !== E || t[76] !== K || t[77] !== Q
            ? (($ = (0, m.jsxs)(m.Fragment, {
                  children: [
                      S,
                      (0, m.jsxs)(`div`, {
                          className: `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [E, K, Q],
                      }),
                  ],
              })),
              (t[75] = E),
              (t[76] = K),
              (t[77] = Q),
              (t[78] = $))
            : ($ = t[78]),
        $
    );
}
function oe(e) {
    return (0, m.jsxs)(
        `tr`,
        {
            children: [
                (0, m.jsx)(`td`, {
                    className: `py-2.5 pr-4 tabular-nums`,
                    children: e.shift_date,
                }),
                (0, m.jsxs)(`td`, {
                    className: `py-2.5 pr-4 font-medium`,
                    children: [e.worker_name, ` (`, e.worker_code ?? `—`, `)`],
                }),
                (0, m.jsx)(`td`, {
                    className: `py-2.5 pr-4`,
                    children: e.zone_name ?? `—`,
                }),
                (0, m.jsxs)(`td`, {
                    className: `py-2.5 pr-4 tabular-nums`,
                    children: [e.eligible_minutes, ` min`],
                }),
                (0, m.jsx)(`td`, {
                    className: `py-2.5 pr-4`,
                    children: (0, m.jsx)(r, { status: e.status }),
                }),
                (0, m.jsx)(`td`, {
                    className: `py-2.5 text-right`,
                    children:
                        (e.status === `checked_out` ||
                            e.status === `checked_in`) &&
                        (0, m.jsxs)(`div`, {
                            className: `inline-flex gap-2`,
                            children: [
                                (0, m.jsx)(i, {
                                    size: `sm`,
                                    onClick: () =>
                                        n.post(
                                            d.url(e.id),
                                            {},
                                            { preserveScroll: !0 },
                                        ),
                                    children: `Approve`,
                                }),
                                (0, m.jsx)(i, {
                                    size: `sm`,
                                    variant: `outline`,
                                    onClick: () =>
                                        n.post(
                                            f.url(e.id),
                                            {
                                                rejection_reason: `Attendance exception rejected`,
                                            },
                                            { preserveScroll: !0 },
                                        ),
                                    children: `Reject`,
                                }),
                            ],
                        }),
                }),
            ],
        },
        e.id,
    );
}
function se(e) {
    return (0, m.jsx)(`option`, { value: e.id, children: e.name }, e.id);
}
function ce(e) {
    return (0, m.jsx)(
        `option`,
        { value: e.id, children: e.display_name },
        e.id,
    );
}
function le(e) {
    return (0, m.jsx)(`option`, { value: e, children: e }, e);
}
function ue(e) {
    return n.get(p.url({ query: { status: e.target.value } }));
}
export { h as default };
