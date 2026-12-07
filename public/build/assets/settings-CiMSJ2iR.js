import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as ee } from './jsx-runtime-JNKNqq_b.js';
import { n as te, o as ne } from './dist-BbC2gxNI.js';
import {
    An as re,
    C as r,
    Hn as ie,
    Nn as ae,
    Un as oe,
    Xn as se,
    Yn as ce,
    d as i,
    qn as le,
    u as a,
    w as ue,
} from './app-vZQhOQgb.js';
import { t as de } from './key-round-DgSayY7p.js';
import { t as fe } from './mail-DPlFtxvN.js';
import { t as pe } from './save-DbdcPGa9.js';
import { t as me } from './settings-2-C8rt6zqw.js';
import { t as he } from './app-button-DAWzg1RC.js';
import { t as ge } from './app-input-ZmafDdP4.js';
import { ApiCredentialsTab as _e } from './api-credentials-faF7iBID.js';
import { BookingSettingsTab as ve } from './booking-BAPSRgIm.js';
import { EmailSettingsTab as ye } from './email-yjnTbD2Y.js';
import { GeneralSettingsTab as be } from './general-Ckp43tvw.js';
import { NotificationSettingsTab as xe } from './message-templates-DyhKxl0b.js';
import { PaymentGatewaysTab as Se } from './payment-gateways-BqGIf2x_.js';
import { PayoutSettingsTab as Ce } from './payout-DN-CUvIU.js';
import { PricingSettingsTab as we } from './pricing-Crg8oDfZ.js';
import { ReferralSettingsTab as Te } from './referrals-Bv7-PiEl.js';
import { WorkerSettingsTab as Ee } from './worker-l24CedYB.js';
var De = t(),
    Oe = e(n(), 1),
    o = ee();
function ke() {
    if (typeof window > `u`) return `general`;
    let e = new URLSearchParams(window.location.search).get(`tab`);
    return e === `general` ||
        e === `booking` ||
        e === `payout` ||
        e === `worker` ||
        e === `pricing` ||
        e === `notifications` ||
        e === `email` ||
        e === `referral` ||
        e === `payment-gateways` ||
        e === `api-credentials`
        ? e
        : `general`;
}
function s(e) {
    let t = (0, De.c)(156),
        {
            general: n,
            booking: ee,
            payout: r,
            worker: i,
            pricing: s,
            notifications: Me,
            email: Ne,
            referral: Pe,
            paymentGateways: c,
            apiCredentials: Fe,
            timezones: Ie,
            currencies: Le,
            dateFormats: l,
            timeFormats: u,
        } = e,
        d;
    t[0] === l
        ? (d = t[1])
        : ((d = l === void 0 ? [] : l), (t[0] = l), (t[1] = d));
    let Re = d,
        f;
    t[2] === u
        ? (f = t[3])
        : ((f = u === void 0 ? [] : u), (t[2] = u), (t[3] = f));
    let ze = f,
        [p, Be] = (0, Oe.useState)(ke),
        m;
    t[4] !== ee ||
    t[5] !== Ne ||
    t[6] !== n ||
    t[7] !== Me ||
    t[8] !== r ||
    t[9] !== s ||
    t[10] !== Pe ||
    t[11] !== i
        ? ((m = {
              _method: `put`,
              ...n,
              ...ee,
              ...r,
              ...i,
              ...s,
              ...Me,
              ...Ne,
              ...Pe,
              light_logo: null,
              dark_logo: null,
              favicon: null,
              remove_light_logo: !1,
              remove_dark_logo: !1,
              remove_favicon: !1,
              reason: ``,
          }),
          (t[4] = ee),
          (t[5] = Ne),
          (t[6] = n),
          (t[7] = Me),
          (t[8] = r),
          (t[9] = s),
          (t[10] = Pe),
          (t[11] = i),
          (t[12] = m))
        : (m = t[12]);
    let {
            data: h,
            setData: g,
            post: Ve,
            processing: He,
            errors: _,
            recentlySuccessful: Ue,
        } = ne(m),
        v;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = function (e) {
              if ((Be(e), typeof window < `u`)) {
                  let t = new URL(window.location.href);
                  (t.searchParams.set(`tab`, e),
                      window.history.replaceState({}, ``, t.toString()));
              }
          }),
          (t[13] = v))
        : (v = t[13]);
    let We = v,
        y;
    t[14] !== Ve || t[15] !== g
        ? ((y = function (e) {
              (e.preventDefault(),
                  Ve(ue().url, {
                      forceFormData: !0,
                      preserveScroll: !0,
                      onSuccess: () => {
                          g(je);
                      },
                  }));
          }),
          (t[14] = Ve),
          (t[15] = g),
          (t[16] = y))
        : (y = t[16]);
    let b = y,
        x;
    t[17] === c ? (x = t[18]) : ((x = c.filter(Ae)), (t[17] = c), (t[18] = x));
    let Ge = x.length,
        S;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = [
              `platform_name`,
              `tagline`,
              `support_email`,
              `support_phone`,
              `default_timezone`,
              `default_currency`,
              `date_format`,
              `time_format`,
              `android_app_url`,
              `ios_app_url`,
              `light_logo`,
              `dark_logo`,
              `favicon`,
          ]),
          (t[19] = S))
        : (S = t[19]);
    let C;
    t[20] === _
        ? (C = t[21])
        : ((C = S.filter((e) => !!_[e])), (t[20] = _), (t[21] = C));
    let Ke = C.length,
        w;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = [
              `min_lead_time_minutes`,
              `cancellation_cutoff_minutes`,
              `reschedule_cutoff_minutes`,
              `offer_expiry_seconds`,
              `max_dispatch_rounds`,
              `quote_expiry_minutes`,
          ]),
          (t[22] = w))
        : (w = t[22]);
    let T;
    t[23] === _
        ? (T = t[24])
        : ((T = w.filter((e) => !!_[e])), (t[23] = _), (t[24] = T));
    let qe = T.length,
        E;
    t[25] === Ke
        ? (E = t[26])
        : ((E = {
              id: `general`,
              label: `General`,
              description: `Brand, contacts & apps`,
              icon: me,
              errorCount: Ke,
          }),
          (t[25] = Ke),
          (t[26] = E));
    let D;
    t[27] === qe
        ? (D = t[28])
        : ((D = {
              id: `booking`,
              label: `Booking & Dispatch`,
              description: `Cutoffs, rounds & expiry`,
              icon: le,
              errorCount: qe,
          }),
          (t[27] = qe),
          (t[28] = D));
    let O, k, Je, Ye, Xe, Ze, Qe, $e;
    t[29] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = {
              id: `payout`,
              label: `Payouts`,
              description: `Schedules, limits & methods`,
              icon: re,
          }),
          (k = {
              id: `worker`,
              label: `Workers`,
              description: `Onboarding & availability`,
              icon: ae,
          }),
          (Je = {
              id: `pricing`,
              label: `Pricing & Tax`,
              description: `Tax mode, fees & rounding`,
              icon: se,
          }),
          (Ye = {
              id: `notifications`,
              label: `Notifications`,
              description: `Push, SMS & realtime`,
              icon: ce,
          }),
          (Xe = {
              id: `email`,
              label: `Email & SMTP`,
              description: `Mailer, host & sender`,
              icon: fe,
          }),
          (Ze = {
              id: `referral`,
              label: `Referrals`,
              description: `Customer & worker rewards`,
              icon: ie,
          }),
          (Qe = {
              id: `payment-gateways`,
              label: `Payment Gateways`,
              description: `Razorpay & Stripe`,
              icon: oe,
          }),
          ($e = {
              id: `api-credentials`,
              label: `API Credentials`,
              description: `Firebase & integrations`,
              icon: de,
          }),
          (t[29] = O),
          (t[30] = k),
          (t[31] = Je),
          (t[32] = Ye),
          (t[33] = Xe),
          (t[34] = Ze),
          (t[35] = Qe),
          (t[36] = $e))
        : ((O = t[29]),
          (k = t[30]),
          (Je = t[31]),
          (Ye = t[32]),
          (Xe = t[33]),
          (Ze = t[34]),
          (Qe = t[35]),
          ($e = t[36]));
    let et;
    t[37] !== E || t[38] !== D
        ? ((et = [E, D, O, k, Je, Ye, Xe, Ze, Qe, $e]),
          (t[37] = E),
          (t[38] = D),
          (t[39] = et))
        : (et = t[39]);
    let tt = et,
        A;
    t[40] === g
        ? (A = t[41])
        : ((A = (e) => g(`reason`, e.target.value)), (t[40] = g), (t[41] = A));
    let j;
    t[42] !== h.reason || t[43] !== _.reason || t[44] !== A
        ? ((j = (0, o.jsx)(ge, {
              id: `reason`,
              label: `Audit Reason (optional)`,
              placeholder: `Why are these settings changing?`,
              value: h.reason,
              onChange: A,
              error: _.reason,
              containerClassName: `flex-1`,
          })),
          (t[42] = h.reason),
          (t[43] = _.reason),
          (t[44] = A),
          (t[45] = j))
        : (j = t[45]);
    let M;
    t[46] === Ue
        ? (M = t[47])
        : ((M =
              Ue &&
              (0, o.jsx)(`span`, {
                  className: `text-xs font-medium text-muted-foreground`,
                  children: `Saved`,
              })),
          (t[46] = Ue),
          (t[47] = M));
    let nt;
    t[48] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((nt = (0, o.jsx)(pe, {})), (t[48] = nt))
        : (nt = t[48]);
    let N;
    t[49] === He
        ? (N = t[50])
        : ((N = (0, o.jsx)(he, {
              type: `submit`,
              loading: He,
              icon: nt,
              children: `Save Settings`,
          })),
          (t[49] = He),
          (t[50] = N));
    let P;
    t[51] !== M || t[52] !== N
        ? ((P = (0, o.jsxs)(`div`, {
              className: `flex items-center gap-3`,
              children: [M, N],
          })),
          (t[51] = M),
          (t[52] = N),
          (t[53] = P))
        : (P = t[53]);
    let rt;
    t[54] !== j || t[55] !== P
        ? ((rt = (0, o.jsxs)(`div`, {
              className: `flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-end sm:justify-between`,
              children: [j, P],
          })),
          (t[54] = j),
          (t[55] = P),
          (t[56] = rt))
        : (rt = t[56]);
    let F = rt,
        it;
    t[57] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((it = (0, o.jsx)(te, { title: `Platform Settings` })), (t[57] = it))
        : (it = t[57]);
    let at;
    t[58] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((at = (0, o.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                  (0, o.jsx)(`h1`, {
                      className: `text-2xl font-bold tracking-tight`,
                      children: `Platform Settings`,
                  }),
                  (0, o.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `Configure brand identity, dispatch timings, and payment gateways. Updates are recorded in the audit log.`,
                  }),
              ],
          })),
          (t[58] = at))
        : (at = t[58]);
    let ot = h.default_currency || `NPR`,
        I;
    t[59] === ot
        ? (I = t[60])
        : ((I = (0, o.jsxs)(a, {
              variant: `outline`,
              className: `tabular-nums`,
              children: [`Currency: `, ot],
          })),
          (t[59] = ot),
          (t[60] = I));
    let L;
    t[61] !== Ge || t[62] !== c.length
        ? ((L = (0, o.jsxs)(a, {
              variant: `outline`,
              className: `tabular-nums`,
              children: [`Gateways: `, Ge, `/`, c.length, ` active`],
          })),
          (t[61] = Ge),
          (t[62] = c.length),
          (t[63] = L))
        : (L = t[63]);
    let st = h.maintenance_mode ? `destructive` : `secondary`,
        ct = h.maintenance_mode ? `Maintenance On` : `Live Operations`,
        R;
    t[64] !== st || t[65] !== ct
        ? ((R = (0, o.jsx)(a, { variant: st, children: ct })),
          (t[64] = st),
          (t[65] = ct),
          (t[66] = R))
        : (R = t[66]);
    let z;
    t[67] !== I || t[68] !== L || t[69] !== R
        ? ((z = (0, o.jsxs)(`div`, {
              className: `flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between`,
              children: [
                  at,
                  (0, o.jsxs)(`div`, {
                      className: `flex flex-wrap items-center gap-2 text-xs`,
                      children: [I, L, R],
                  }),
              ],
          })),
          (t[67] = I),
          (t[68] = L),
          (t[69] = R),
          (t[70] = z))
        : (z = t[70]);
    let B;
    t[71] !== p || t[72] !== tt
        ? ((B = (0, o.jsx)(`nav`, {
              'aria-label': `Settings sections`,
              className: `flex shrink-0 gap-2 overflow-x-auto pb-1 lg:w-64 lg:flex-col lg:overflow-visible lg:pb-0`,
              children: tt.map((e) => {
                  let t = e.icon,
                      n = p === e.id;
                  return (0, o.jsxs)(
                      `button`,
                      {
                          type: `button`,
                          onClick: () => We(e.id),
                          'aria-current': n ? `page` : void 0,
                          className: `flex min-w-44 items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 lg:min-w-0 ${n ? `border-primary/40 bg-secondary text-foreground` : `border-transparent bg-transparent text-muted-foreground hover:bg-secondary/50 hover:text-foreground`}`,
                          children: [
                              (0, o.jsx)(t, {
                                  className: `mt-0.5 size-4 shrink-0 ${n ? `text-primary` : `text-muted-foreground`}`,
                              }),
                              (0, o.jsxs)(`span`, {
                                  className: `flex-1`,
                                  children: [
                                      (0, o.jsxs)(`span`, {
                                          className: `flex items-center justify-between gap-2 text-sm font-semibold`,
                                          children: [
                                              (0, o.jsx)(`span`, {
                                                  children: e.label,
                                              }),
                                              e.errorCount
                                                  ? (0, o.jsx)(a, {
                                                        variant: `destructive`,
                                                        className: `h-5 px-1.5 text-[11px] tabular-nums`,
                                                        children: e.errorCount,
                                                    })
                                                  : null,
                                          ],
                                      }),
                                      (0, o.jsx)(`span`, {
                                          className: `mt-0.5 block text-xs text-muted-foreground`,
                                          children: e.description,
                                      }),
                                  ],
                              }),
                          ],
                      },
                      e.id,
                  );
              }),
          })),
          (t[71] = p),
          (t[72] = tt),
          (t[73] = B))
        : (B = t[73]);
    let V;
    t[74] !== p ||
    t[75] !== Le ||
    t[76] !== h ||
    t[77] !== Re ||
    t[78] !== _ ||
    t[79] !== F ||
    t[80] !== g ||
    t[81] !== b ||
    t[82] !== ze ||
    t[83] !== Ie
        ? ((V =
              p === `general` &&
              (0, o.jsxs)(`form`, {
                  onSubmit: b,
                  className: `space-y-6`,
                  children: [
                      (0, o.jsx)(be, {
                          data: h,
                          setData: g,
                          errors: _,
                          timezones: Ie,
                          currencies: Le,
                          dateFormats: Re,
                          timeFormats: ze,
                      }),
                      F,
                  ],
              })),
          (t[74] = p),
          (t[75] = Le),
          (t[76] = h),
          (t[77] = Re),
          (t[78] = _),
          (t[79] = F),
          (t[80] = g),
          (t[81] = b),
          (t[82] = ze),
          (t[83] = Ie),
          (t[84] = V))
        : (V = t[84]);
    let H;
    t[85] !== p ||
    t[86] !== h ||
    t[87] !== _ ||
    t[88] !== F ||
    t[89] !== g ||
    t[90] !== b
        ? ((H =
              p === `booking` &&
              (0, o.jsxs)(`form`, {
                  onSubmit: b,
                  className: `space-y-6`,
                  children: [
                      (0, o.jsx)(ve, { data: h, setData: g, errors: _ }),
                      F,
                  ],
              })),
          (t[85] = p),
          (t[86] = h),
          (t[87] = _),
          (t[88] = F),
          (t[89] = g),
          (t[90] = b),
          (t[91] = H))
        : (H = t[91]);
    let U;
    t[92] !== p ||
    t[93] !== h ||
    t[94] !== _ ||
    t[95] !== F ||
    t[96] !== g ||
    t[97] !== b
        ? ((U =
              p === `payout` &&
              (0, o.jsxs)(`form`, {
                  onSubmit: b,
                  className: `space-y-6`,
                  children: [
                      (0, o.jsx)(Ce, {
                          data: h,
                          errors: _,
                          onChange: (e, t) => g((n) => ({ ...n, [e]: t })),
                      }),
                      F,
                  ],
              })),
          (t[92] = p),
          (t[93] = h),
          (t[94] = _),
          (t[95] = F),
          (t[96] = g),
          (t[97] = b),
          (t[98] = U))
        : (U = t[98]);
    let W;
    t[99] !== p ||
    t[100] !== h ||
    t[101] !== _ ||
    t[102] !== F ||
    t[103] !== g ||
    t[104] !== b
        ? ((W =
              p === `worker` &&
              (0, o.jsxs)(`form`, {
                  onSubmit: b,
                  className: `space-y-6`,
                  children: [
                      (0, o.jsx)(Ee, {
                          data: h,
                          errors: _,
                          onChange: (e, t) => g((n) => ({ ...n, [e]: t })),
                      }),
                      F,
                  ],
              })),
          (t[99] = p),
          (t[100] = h),
          (t[101] = _),
          (t[102] = F),
          (t[103] = g),
          (t[104] = b),
          (t[105] = W))
        : (W = t[105]);
    let G;
    t[106] !== p ||
    t[107] !== h ||
    t[108] !== _ ||
    t[109] !== F ||
    t[110] !== g ||
    t[111] !== b
        ? ((G =
              p === `pricing` &&
              (0, o.jsxs)(`form`, {
                  onSubmit: b,
                  className: `space-y-6`,
                  children: [
                      (0, o.jsx)(we, {
                          data: h,
                          errors: _,
                          onChange: (e, t) => g((n) => ({ ...n, [e]: t })),
                      }),
                      F,
                  ],
              })),
          (t[106] = p),
          (t[107] = h),
          (t[108] = _),
          (t[109] = F),
          (t[110] = g),
          (t[111] = b),
          (t[112] = G))
        : (G = t[112]);
    let K;
    t[113] !== p || t[114] !== h || t[115] !== F || t[116] !== g || t[117] !== b
        ? ((K =
              p === `notifications` &&
              (0, o.jsxs)(`form`, {
                  onSubmit: b,
                  className: `space-y-6`,
                  children: [
                      (0, o.jsx)(xe, {
                          data: h,
                          onChange: (e, t) => g((n) => ({ ...n, [e]: t })),
                      }),
                      F,
                  ],
              })),
          (t[113] = p),
          (t[114] = h),
          (t[115] = F),
          (t[116] = g),
          (t[117] = b),
          (t[118] = K))
        : (K = t[118]);
    let q;
    t[119] !== p ||
    t[120] !== h ||
    t[121] !== _ ||
    t[122] !== F ||
    t[123] !== g ||
    t[124] !== b
        ? ((q =
              p === `email` &&
              (0, o.jsxs)(`form`, {
                  onSubmit: b,
                  className: `space-y-6`,
                  children: [
                      (0, o.jsx)(ye, {
                          data: h,
                          errors: _,
                          onChange: (e, t) => g((n) => ({ ...n, [e]: t })),
                      }),
                      F,
                  ],
              })),
          (t[119] = p),
          (t[120] = h),
          (t[121] = _),
          (t[122] = F),
          (t[123] = g),
          (t[124] = b),
          (t[125] = q))
        : (q = t[125]);
    let J;
    t[126] !== p ||
    t[127] !== h ||
    t[128] !== _ ||
    t[129] !== F ||
    t[130] !== g ||
    t[131] !== b
        ? ((J =
              p === `referral` &&
              (0, o.jsxs)(`form`, {
                  onSubmit: b,
                  className: `space-y-6`,
                  children: [
                      (0, o.jsx)(Te, {
                          data: h,
                          errors: _,
                          onChange: (e, t) => g((n) => ({ ...n, [e]: t })),
                      }),
                      F,
                  ],
              })),
          (t[126] = p),
          (t[127] = h),
          (t[128] = _),
          (t[129] = F),
          (t[130] = g),
          (t[131] = b),
          (t[132] = J))
        : (J = t[132]);
    let Y;
    t[133] !== p || t[134] !== c
        ? ((Y = p === `payment-gateways` && (0, o.jsx)(Se, { gateways: c })),
          (t[133] = p),
          (t[134] = c),
          (t[135] = Y))
        : (Y = t[135]);
    let X;
    t[136] !== p || t[137] !== Fe
        ? ((X = p === `api-credentials` && (0, o.jsx)(_e, { credentials: Fe })),
          (t[136] = p),
          (t[137] = Fe),
          (t[138] = X))
        : (X = t[138]);
    let Z;
    t[139] !== V ||
    t[140] !== H ||
    t[141] !== U ||
    t[142] !== W ||
    t[143] !== G ||
    t[144] !== K ||
    t[145] !== q ||
    t[146] !== J ||
    t[147] !== Y ||
    t[148] !== X
        ? ((Z = (0, o.jsxs)(`div`, {
              className: `min-w-0 flex-1`,
              children: [V, H, U, W, G, K, q, J, Y, X],
          })),
          (t[139] = V),
          (t[140] = H),
          (t[141] = U),
          (t[142] = W),
          (t[143] = G),
          (t[144] = K),
          (t[145] = q),
          (t[146] = J),
          (t[147] = Y),
          (t[148] = X),
          (t[149] = Z))
        : (Z = t[149]);
    let Q;
    t[150] !== B || t[151] !== Z
        ? ((Q = (0, o.jsxs)(`div`, {
              className: `flex flex-col gap-6 lg:flex-row lg:items-start`,
              children: [B, Z],
          })),
          (t[150] = B),
          (t[151] = Z),
          (t[152] = Q))
        : (Q = t[152]);
    let $;
    return (
        t[153] !== z || t[154] !== Q
            ? (($ = (0, o.jsxs)(o.Fragment, {
                  children: [
                      it,
                      (0, o.jsxs)(`div`, {
                          className: `max-w-8xl mx-auto flex w-full flex-col gap-6 p-4 md:p-6`,
                          children: [z, Q],
                      }),
                  ],
              })),
              (t[153] = z),
              (t[154] = Q),
              (t[155] = $))
            : ($ = t[155]),
        $
    );
}
function Ae(e) {
    return e.is_active;
}
function je(e) {
    return {
        ...e,
        light_logo: null,
        dark_logo: null,
        favicon: null,
        remove_light_logo: !1,
        remove_dark_logo: !1,
        remove_favicon: !1,
    };
}
s.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: i() },
        { title: `Platform Settings`, href: r() },
    ],
};
export { s as default };
