import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n as ee, o as te } from './dist-BbC2gxNI.js';
import { t as ne } from './app-button-DAWzg1RC.js';
import { t as re } from './app-date-picker-B06xkZSA.js';
import { $ as ie, Q as ae, Tn as n, u as oe } from './app-vZQhOQgb.js';
import {
    a as se,
    i as ce,
    n as le,
    r as ue,
    t as de,
} from './card-yu7HIpAT.js';
import { t as r } from './label-DpFyToQa.js';
var fe = e(),
    i = t();
function a(e) {
    let t = (0, fe.c)(149),
        { plans: a, assignments: ve, workers: o, payModels: ye } = e,
        be = ye[0] ?? `hourly`,
        xe;
    t[0] === be
        ? (xe = t[1])
        : ((xe = {
              code: ``,
              name: ``,
              pay_model: be,
              currency: `NPR`,
              hourly_rate_minor: 0,
              per_booking_flat_minor: 0,
              per_booking_percent_bps: 0,
              per_shift_flat_minor: 0,
          }),
          (t[0] = be),
          (t[1] = xe));
    let s = te(xe),
        Se = o[0]?.id ? String(o[0].id) : ``,
        Ce = a[0]?.id ? String(a[0].id) : ``,
        we;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((we = new Date().toISOString().slice(0, 10)), (t[2] = we))
        : (we = t[2]);
    let Te;
    t[3] !== Se || t[4] !== Ce
        ? ((Te = {
              worker_profile_id: Se,
              compensation_plan_id: Ce,
              effective_from: we,
              effective_to: ``,
              notes: ``,
          }),
          (t[3] = Se),
          (t[4] = Ce),
          (t[5] = Te))
        : (Te = t[5]);
    let c = te(Te),
        Ee = _e,
        De;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((De = (0, i.jsx)(ee, { title: `Compensation Plans` })), (t[6] = De))
        : (De = t[6]);
    let Oe;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Oe = (0, i.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, i.jsx)(`h1`, {
                      className: `text-2xl font-semibold tracking-tight`,
                      children: `Compensation Plans`,
                  }),
                  (0, i.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Configure hourly, per-booking, per-shift, and hybrid worker pay models with non-overlapping effective dates.`,
                  }),
              ],
          })),
          (t[7] = Oe))
        : (Oe = t[7]);
    let l;
    t[8] === a.length
        ? (l = t[9])
        : ((l = (0, i.jsxs)(`div`, {
              className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
              children: [
                  Oe,
                  (0, i.jsxs)(oe, {
                      variant: `secondary`,
                      children: [a.length, ` plans`],
                  }),
              ],
          })),
          (t[8] = a.length),
          (t[9] = l));
    let ke;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ke = (0, i.jsxs)(ce, {
              children: [
                  (0, i.jsx)(se, { children: `Create Compensation Plan` }),
                  (0, i.jsx)(ue, {
                      children: `Amounts are stored in minor units (e.g. 50000 = 500.00).`,
                  }),
              ],
          })),
          (t[10] = ke))
        : (ke = t[10]);
    let u;
    t[11] === s
        ? (u = t[12])
        : ((u = (e) => {
              (e.preventDefault(),
                  s.post(ie.url(), {
                      preserveScroll: !0,
                      onSuccess: () => s.reset(),
                  }));
          }),
          (t[11] = s),
          (t[12] = u));
    let Ae;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ae = (0, i.jsx)(r, { htmlFor: `code`, children: `Code` })),
          (t[13] = Ae))
        : (Ae = t[13]);
    let d;
    t[14] === s
        ? (d = t[15])
        : ((d = (e) => s.setData(`code`, e.target.value)),
          (t[14] = s),
          (t[15] = d));
    let f;
    t[16] !== s.data.code || t[17] !== d
        ? ((f = (0, i.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  Ae,
                  (0, i.jsx)(n, {
                      id: `code`,
                      value: s.data.code,
                      onChange: d,
                      placeholder: `HOURLY_STD`,
                      required: !0,
                  }),
              ],
          })),
          (t[16] = s.data.code),
          (t[17] = d),
          (t[18] = f))
        : (f = t[18]);
    let je;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((je = (0, i.jsx)(r, { htmlFor: `name`, children: `Plan Name` })),
          (t[19] = je))
        : (je = t[19]);
    let p;
    t[20] === s
        ? (p = t[21])
        : ((p = (e) => s.setData(`name`, e.target.value)),
          (t[20] = s),
          (t[21] = p));
    let m;
    t[22] !== s.data.name || t[23] !== p
        ? ((m = (0, i.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  je,
                  (0, i.jsx)(n, {
                      id: `name`,
                      value: s.data.name,
                      onChange: p,
                      placeholder: `Standard Hourly`,
                      required: !0,
                  }),
              ],
          })),
          (t[22] = s.data.name),
          (t[23] = p),
          (t[24] = m))
        : (m = t[24]);
    let Me;
    t[25] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Me = (0, i.jsx)(r, {
              htmlFor: `pay_model`,
              children: `Pay Model`,
          })),
          (t[25] = Me))
        : (Me = t[25]);
    let Ne = s.data.pay_model,
        h;
    t[26] === s
        ? (h = t[27])
        : ((h = (e) => s.setData(`pay_model`, e.target.value)),
          (t[26] = s),
          (t[27] = h));
    let g;
    t[28] === ye ? (g = t[29]) : ((g = ye.map(ge)), (t[28] = ye), (t[29] = g));
    let _;
    t[30] !== s.data.pay_model || t[31] !== h || t[32] !== g
        ? ((_ = (0, i.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  Me,
                  (0, i.jsx)(`select`, {
                      id: `pay_model`,
                      className: `flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm`,
                      value: Ne,
                      onChange: h,
                      children: g,
                  }),
              ],
          })),
          (t[30] = s.data.pay_model),
          (t[31] = h),
          (t[32] = g),
          (t[33] = _))
        : (_ = t[33]);
    let v;
    t[34] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = (0, i.jsx)(r, { htmlFor: `currency`, children: `Currency` })),
          (t[34] = v))
        : (v = t[34]);
    let y;
    t[35] === s
        ? (y = t[36])
        : ((y = (e) => s.setData(`currency`, e.target.value.toUpperCase())),
          (t[35] = s),
          (t[36] = y));
    let b;
    t[37] !== s.data.currency || t[38] !== y
        ? ((b = (0, i.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  v,
                  (0, i.jsx)(n, {
                      id: `currency`,
                      maxLength: 3,
                      value: s.data.currency,
                      onChange: y,
                      required: !0,
                  }),
              ],
          })),
          (t[37] = s.data.currency),
          (t[38] = y),
          (t[39] = b))
        : (b = t[39]);
    let x;
    t[40] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = (0, i.jsx)(r, {
              htmlFor: `hourly_rate_minor`,
              children: `Hourly Rate (minor)`,
          })),
          (t[40] = x))
        : (x = t[40]);
    let S;
    t[41] === s
        ? (S = t[42])
        : ((S = (e) => s.setData(`hourly_rate_minor`, Number(e.target.value))),
          (t[41] = s),
          (t[42] = S));
    let C;
    t[43] !== s.data.hourly_rate_minor || t[44] !== S
        ? ((C = (0, i.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  x,
                  (0, i.jsx)(n, {
                      id: `hourly_rate_minor`,
                      type: `number`,
                      min: 0,
                      value: s.data.hourly_rate_minor,
                      onChange: S,
                  }),
              ],
          })),
          (t[43] = s.data.hourly_rate_minor),
          (t[44] = S),
          (t[45] = C))
        : (C = t[45]);
    let w;
    t[46] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, i.jsx)(r, {
              htmlFor: `per_shift_flat_minor`,
              children: `Per Shift Flat (minor)`,
          })),
          (t[46] = w))
        : (w = t[46]);
    let T;
    t[47] === s
        ? (T = t[48])
        : ((T = (e) =>
              s.setData(`per_shift_flat_minor`, Number(e.target.value))),
          (t[47] = s),
          (t[48] = T));
    let E;
    t[49] !== s.data.per_shift_flat_minor || t[50] !== T
        ? ((E = (0, i.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  w,
                  (0, i.jsx)(n, {
                      id: `per_shift_flat_minor`,
                      type: `number`,
                      min: 0,
                      value: s.data.per_shift_flat_minor,
                      onChange: T,
                  }),
              ],
          })),
          (t[49] = s.data.per_shift_flat_minor),
          (t[50] = T),
          (t[51] = E))
        : (E = t[51]);
    let Pe;
    t[52] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Pe = (0, i.jsx)(r, {
              htmlFor: `per_booking_flat_minor`,
              children: `Per Booking Flat (minor)`,
          })),
          (t[52] = Pe))
        : (Pe = t[52]);
    let D;
    t[53] === s
        ? (D = t[54])
        : ((D = (e) =>
              s.setData(`per_booking_flat_minor`, Number(e.target.value))),
          (t[53] = s),
          (t[54] = D));
    let O;
    t[55] !== s.data.per_booking_flat_minor || t[56] !== D
        ? ((O = (0, i.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  Pe,
                  (0, i.jsx)(n, {
                      id: `per_booking_flat_minor`,
                      type: `number`,
                      min: 0,
                      value: s.data.per_booking_flat_minor,
                      onChange: D,
                  }),
              ],
          })),
          (t[55] = s.data.per_booking_flat_minor),
          (t[56] = D),
          (t[57] = O))
        : (O = t[57]);
    let Fe;
    t[58] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Fe = (0, i.jsx)(r, {
              htmlFor: `per_booking_percent_bps`,
              children: `Booking Share (bps, 1000=10%)`,
          })),
          (t[58] = Fe))
        : (Fe = t[58]);
    let k;
    t[59] === s
        ? (k = t[60])
        : ((k = (e) =>
              s.setData(`per_booking_percent_bps`, Number(e.target.value))),
          (t[59] = s),
          (t[60] = k));
    let A;
    t[61] !== s.data.per_booking_percent_bps || t[62] !== k
        ? ((A = (0, i.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  Fe,
                  (0, i.jsx)(n, {
                      id: `per_booking_percent_bps`,
                      type: `number`,
                      min: 0,
                      max: 1e4,
                      value: s.data.per_booking_percent_bps,
                      onChange: k,
                  }),
              ],
          })),
          (t[61] = s.data.per_booking_percent_bps),
          (t[62] = k),
          (t[63] = A))
        : (A = t[63]);
    let j;
    t[64] === s.processing
        ? (j = t[65])
        : ((j = (0, i.jsx)(`div`, {
              className: `sm:col-span-2`,
              children: (0, i.jsx)(ne, {
                  type: `submit`,
                  disabled: s.processing,
                  children: `Create Plan`,
              }),
          })),
          (t[64] = s.processing),
          (t[65] = j));
    let M;
    t[66] !== u ||
    t[67] !== f ||
    t[68] !== m ||
    t[69] !== _ ||
    t[70] !== b ||
    t[71] !== C ||
    t[72] !== E ||
    t[73] !== O ||
    t[74] !== A ||
    t[75] !== j
        ? ((M = (0, i.jsxs)(de, {
              children: [
                  ke,
                  (0, i.jsx)(le, {
                      children: (0, i.jsxs)(`form`, {
                          onSubmit: u,
                          className: `grid gap-4 sm:grid-cols-2`,
                          children: [f, m, _, b, C, E, O, A, j],
                      }),
                  }),
              ],
          })),
          (t[66] = u),
          (t[67] = f),
          (t[68] = m),
          (t[69] = _),
          (t[70] = b),
          (t[71] = C),
          (t[72] = E),
          (t[73] = O),
          (t[74] = A),
          (t[75] = j),
          (t[76] = M))
        : (M = t[76]);
    let Ie;
    t[77] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ie = (0, i.jsxs)(ce, {
              children: [
                  (0, i.jsx)(se, { children: `Assign Plan to Worker` }),
                  (0, i.jsx)(ue, {
                      children: `Overlapping effective dates for the same worker are rejected automatically.`,
                  }),
              ],
          })),
          (t[77] = Ie))
        : (Ie = t[77]);
    let N;
    t[78] === c
        ? (N = t[79])
        : ((N = (e) => {
              (e.preventDefault(), c.post(ae.url(), { preserveScroll: !0 }));
          }),
          (t[78] = c),
          (t[79] = N));
    let Le;
    t[80] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Le = (0, i.jsx)(r, {
              htmlFor: `worker_profile_id`,
              children: `Worker`,
          })),
          (t[80] = Le))
        : (Le = t[80]);
    let Re = c.data.worker_profile_id,
        P;
    t[81] === c
        ? (P = t[82])
        : ((P = (e) => c.setData(`worker_profile_id`, e.target.value)),
          (t[81] = c),
          (t[82] = P));
    let ze;
    t[83] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ze = (0, i.jsx)(`option`, {
              value: ``,
              children: `Select worker`,
          })),
          (t[83] = ze))
        : (ze = t[83]);
    let F;
    t[84] === o ? (F = t[85]) : ((F = o.map(he)), (t[84] = o), (t[85] = F));
    let I;
    t[86] !== c.data.worker_profile_id || t[87] !== P || t[88] !== F
        ? ((I = (0, i.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  Le,
                  (0, i.jsxs)(`select`, {
                      id: `worker_profile_id`,
                      className: `flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm`,
                      value: Re,
                      onChange: P,
                      required: !0,
                      children: [ze, F],
                  }),
              ],
          })),
          (t[86] = c.data.worker_profile_id),
          (t[87] = P),
          (t[88] = F),
          (t[89] = I))
        : (I = t[89]);
    let Be;
    t[90] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Be = (0, i.jsx)(r, {
              htmlFor: `compensation_plan_id`,
              children: `Plan`,
          })),
          (t[90] = Be))
        : (Be = t[90]);
    let Ve = c.data.compensation_plan_id,
        L;
    t[91] === c
        ? (L = t[92])
        : ((L = (e) => c.setData(`compensation_plan_id`, e.target.value)),
          (t[91] = c),
          (t[92] = L));
    let He;
    t[93] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((He = (0, i.jsx)(`option`, { value: ``, children: `Select plan` })),
          (t[93] = He))
        : (He = t[93]);
    let R;
    t[94] === a ? (R = t[95]) : ((R = a.map(me)), (t[94] = a), (t[95] = R));
    let z;
    t[96] !== c.data.compensation_plan_id || t[97] !== L || t[98] !== R
        ? ((z = (0, i.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [
                  Be,
                  (0, i.jsxs)(`select`, {
                      id: `compensation_plan_id`,
                      className: `flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm`,
                      value: Ve,
                      onChange: L,
                      required: !0,
                      children: [He, R],
                  }),
              ],
          })),
          (t[96] = c.data.compensation_plan_id),
          (t[97] = L),
          (t[98] = R),
          (t[99] = z))
        : (z = t[99]);
    let B;
    t[100] === c
        ? (B = t[101])
        : ((B = (e) => c.setData(`effective_from`, e)),
          (t[100] = c),
          (t[101] = B));
    let V;
    t[102] !== c.data.effective_from ||
    t[103] !== c.errors.effective_from ||
    t[104] !== B
        ? ((V = (0, i.jsx)(re, {
              id: `effective_from`,
              label: `Effective From`,
              value: c.data.effective_from,
              onChange: B,
              error: c.errors.effective_from,
              required: !0,
          })),
          (t[102] = c.data.effective_from),
          (t[103] = c.errors.effective_from),
          (t[104] = B),
          (t[105] = V))
        : (V = t[105]);
    let H;
    t[106] === c
        ? (H = t[107])
        : ((H = (e) => c.setData(`effective_to`, e)),
          (t[106] = c),
          (t[107] = H));
    let U;
    t[108] !== c.data.effective_to ||
    t[109] !== c.errors.effective_to ||
    t[110] !== H
        ? ((U = (0, i.jsx)(re, {
              id: `effective_to`,
              label: `Effective To (Optional)`,
              value: c.data.effective_to,
              onChange: H,
              error: c.errors.effective_to,
              clearable: !0,
          })),
          (t[108] = c.data.effective_to),
          (t[109] = c.errors.effective_to),
          (t[110] = H),
          (t[111] = U))
        : (U = t[111]);
    let Ue;
    t[112] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ue = (0, i.jsx)(r, { htmlFor: `notes`, children: `Notes` })),
          (t[112] = Ue))
        : (Ue = t[112]);
    let W;
    t[113] === c
        ? (W = t[114])
        : ((W = (e) => c.setData(`notes`, e.target.value)),
          (t[113] = c),
          (t[114] = W));
    let G;
    t[115] !== c.data.notes || t[116] !== W
        ? ((G = (0, i.jsxs)(`div`, {
              className: `space-y-1.5 sm:col-span-2`,
              children: [
                  Ue,
                  (0, i.jsx)(n, {
                      id: `notes`,
                      value: c.data.notes,
                      onChange: W,
                      placeholder: `Optional assignment note`,
                  }),
              ],
          })),
          (t[115] = c.data.notes),
          (t[116] = W),
          (t[117] = G))
        : (G = t[117]);
    let K;
    t[118] === c.processing
        ? (K = t[119])
        : ((K = (0, i.jsx)(`div`, {
              className: `sm:col-span-2`,
              children: (0, i.jsx)(ne, {
                  type: `submit`,
                  disabled: c.processing,
                  children: `Assign Plan`,
              }),
          })),
          (t[118] = c.processing),
          (t[119] = K));
    let q;
    t[120] !== N ||
    t[121] !== I ||
    t[122] !== z ||
    t[123] !== V ||
    t[124] !== U ||
    t[125] !== G ||
    t[126] !== K
        ? ((q = (0, i.jsxs)(de, {
              children: [
                  Ie,
                  (0, i.jsx)(le, {
                      children: (0, i.jsxs)(`form`, {
                          onSubmit: N,
                          className: `grid gap-4 sm:grid-cols-2`,
                          children: [I, z, V, U, G, K],
                      }),
                  }),
              ],
          })),
          (t[120] = N),
          (t[121] = I),
          (t[122] = z),
          (t[123] = V),
          (t[124] = U),
          (t[125] = G),
          (t[126] = K),
          (t[127] = q))
        : (q = t[127]);
    let J;
    t[128] !== M || t[129] !== q
        ? ((J = (0, i.jsxs)(`div`, {
              className: `grid gap-6 lg:grid-cols-2`,
              children: [M, q],
          })),
          (t[128] = M),
          (t[129] = q),
          (t[130] = J))
        : (J = t[130]);
    let We;
    t[131] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((We = (0, i.jsx)(ce, {
              children: (0, i.jsx)(se, { children: `Active Plans` }),
          })),
          (t[131] = We))
        : (We = t[131]);
    let Ge;
    t[132] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ge = (0, i.jsx)(`thead`, {
              className: `border-b border-border text-xs text-muted-foreground uppercase`,
              children: (0, i.jsxs)(`tr`, {
                  children: [
                      (0, i.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Code`,
                      }),
                      (0, i.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Name`,
                      }),
                      (0, i.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Model`,
                      }),
                      (0, i.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Hourly`,
                      }),
                      (0, i.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Per Shift`,
                      }),
                      (0, i.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Per Booking`,
                      }),
                      (0, i.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Assignments`,
                      }),
                  ],
              }),
          })),
          (t[132] = Ge))
        : (Ge = t[132]);
    let Y;
    if (t[133] !== a) {
        let e;
        (t[135] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (e) =>
                  (0, i.jsxs)(
                      `tr`,
                      {
                          children: [
                              (0, i.jsx)(`td`, {
                                  className: `py-2.5 pr-4 font-mono text-xs`,
                                  children: e.code,
                              }),
                              (0, i.jsx)(`td`, {
                                  className: `py-2.5 pr-4 font-medium`,
                                  children: e.name,
                              }),
                              (0, i.jsx)(`td`, {
                                  className: `py-2.5 pr-4`,
                                  children: (0, i.jsx)(oe, {
                                      variant: `outline`,
                                      children: e.pay_model,
                                  }),
                              }),
                              (0, i.jsx)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: Ee(e.hourly_rate_minor, e.currency),
                              }),
                              (0, i.jsx)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: Ee(
                                      e.per_shift_flat_minor,
                                      e.currency,
                                  ),
                              }),
                              (0, i.jsxs)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: [
                                      Ee(e.per_booking_flat_minor, e.currency),
                                      ` `,
                                      `+`,
                                      ` `,
                                      (e.per_booking_percent_bps / 100).toFixed(
                                          2,
                                      ),
                                      `%`,
                                  ],
                              }),
                              (0, i.jsx)(`td`, {
                                  className: `py-2.5 pr-4 tabular-nums`,
                                  children: e.assignments_count,
                              }),
                          ],
                      },
                      e.id,
                  )),
              (t[135] = e))
            : (e = t[135]),
            (Y = a.map(e)),
            (t[133] = a),
            (t[134] = Y));
    } else Y = t[134];
    let X;
    t[136] === Y
        ? (X = t[137])
        : ((X = (0, i.jsxs)(de, {
              children: [
                  We,
                  (0, i.jsx)(le, {
                      className: `overflow-x-auto`,
                      children: (0, i.jsxs)(`table`, {
                          className: `w-full text-left text-sm`,
                          children: [
                              Ge,
                              (0, i.jsx)(`tbody`, {
                                  className: `divide-y divide-border`,
                                  children: Y,
                              }),
                          ],
                      }),
                  }),
              ],
          })),
          (t[136] = Y),
          (t[137] = X));
    let Ke;
    t[138] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ke = (0, i.jsx)(ce, {
              children: (0, i.jsx)(se, { children: `Recent Plan Assignments` }),
          })),
          (t[138] = Ke))
        : (Ke = t[138]);
    let qe;
    t[139] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((qe = (0, i.jsx)(`thead`, {
              className: `border-b border-border text-xs text-muted-foreground uppercase`,
              children: (0, i.jsxs)(`tr`, {
                  children: [
                      (0, i.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Worker`,
                      }),
                      (0, i.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Plan`,
                      }),
                      (0, i.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Model`,
                      }),
                      (0, i.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Effective Window`,
                      }),
                      (0, i.jsx)(`th`, {
                          className: `py-2 pr-4`,
                          children: `Notes`,
                      }),
                  ],
              }),
          })),
          (t[139] = qe))
        : (qe = t[139]);
    let Z;
    t[140] === ve
        ? (Z = t[141])
        : ((Z = ve.map(pe)), (t[140] = ve), (t[141] = Z));
    let Q;
    t[142] === Z
        ? (Q = t[143])
        : ((Q = (0, i.jsxs)(de, {
              children: [
                  Ke,
                  (0, i.jsx)(le, {
                      className: `overflow-x-auto`,
                      children: (0, i.jsxs)(`table`, {
                          className: `w-full text-left text-sm`,
                          children: [
                              qe,
                              (0, i.jsx)(`tbody`, {
                                  className: `divide-y divide-border`,
                                  children: Z,
                              }),
                          ],
                      }),
                  }),
              ],
          })),
          (t[142] = Z),
          (t[143] = Q));
    let $;
    return (
        t[144] !== J || t[145] !== X || t[146] !== Q || t[147] !== l
            ? (($ = (0, i.jsxs)(i.Fragment, {
                  children: [
                      De,
                      (0, i.jsxs)(`div`, {
                          className: `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`,
                          children: [l, J, X, Q],
                      }),
                  ],
              })),
              (t[144] = J),
              (t[145] = X),
              (t[146] = Q),
              (t[147] = l),
              (t[148] = $))
            : ($ = t[148]),
        $
    );
}
function pe(e) {
    return (0, i.jsxs)(
        `tr`,
        {
            children: [
                (0, i.jsxs)(`td`, {
                    className: `py-2.5 pr-4 font-medium`,
                    children: [e.worker_name, ` (`, e.worker_code ?? `—`, `)`],
                }),
                (0, i.jsxs)(`td`, {
                    className: `py-2.5 pr-4`,
                    children: [e.plan_name, ` (`, e.plan_code, `)`],
                }),
                (0, i.jsx)(`td`, {
                    className: `py-2.5 pr-4`,
                    children: (0, i.jsx)(oe, {
                        variant: `outline`,
                        children: e.pay_model,
                    }),
                }),
                (0, i.jsxs)(`td`, {
                    className: `py-2.5 pr-4 tabular-nums`,
                    children: [
                        e.effective_from,
                        ` →`,
                        ` `,
                        e.effective_to ?? `Ongoing`,
                    ],
                }),
                (0, i.jsx)(`td`, {
                    className: `py-2.5 pr-4 text-muted-foreground`,
                    children: e.notes ?? `—`,
                }),
            ],
        },
        e.id,
    );
}
function me(e) {
    return (0, i.jsxs)(
        `option`,
        { value: e.id, children: [e.name, ` (`, e.pay_model, `)`] },
        e.id,
    );
}
function he(e) {
    return (0, i.jsxs)(
        `option`,
        { value: e.id, children: [e.display_name, ` (`, e.worker_code, `)`] },
        e.id,
    );
}
function ge(e) {
    return (0, i.jsx)(`option`, { value: e, children: e }, e);
}
function _e(e, t) {
    return `${t} ${(e / 100).toFixed(2)}`;
}
export { a as default };
