import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as ee } from './app-combobox-Bfk8YAzw.js';
import { t as n } from './app-input-ZmafDdP4.js';
import { t as te } from './app-phone-input-D6CJwixv.js';
import { t as ne } from './app-select-DOtIdnTK.js';
import { t as re } from './app-uploader-Ypg0b1cb.js';
import {
    a as ie,
    i as ae,
    n as oe,
    r as se,
    t as ce,
} from './card-yu7HIpAT.js';
import { t as le } from './checkbox-C203fnkL.js';
import { t as ue } from './label-DpFyToQa.js';
var de = e(),
    r = t();
function i(e) {
    let t = (0, de.c)(134),
        {
            data: i,
            setData: a,
            errors: o,
            timezones: s,
            currencies: c,
            dateFormats: l,
            timeFormats: u,
        } = e,
        d;
    t[0] === l
        ? (d = t[1])
        : ((d = l === void 0 ? [] : l), (t[0] = l), (t[1] = d));
    let me = d,
        f;
    t[2] === u
        ? (f = t[3])
        : ((f = u === void 0 ? [] : u), (t[2] = u), (t[3] = f));
    let he = f,
        p;
    t[4] !== i.default_timezone || t[5] !== s
        ? ((p =
              s.includes(i.default_timezone) || !i.default_timezone
                  ? s
                  : [i.default_timezone, ...s]),
          (t[4] = i.default_timezone),
          (t[5] = s),
          (t[6] = p))
        : (p = t[6]);
    let m;
    t[7] === p ? (m = t[8]) : ((m = p.map(pe)), (t[7] = p), (t[8] = m));
    let ge = m,
        h;
    if (t[9] !== c || t[10] !== i.default_currency) {
        let e;
        (t[12] === i.default_currency
            ? (e = t[13])
            : ((e = (e) => e.code === i.default_currency),
              (t[12] = i.default_currency),
              (t[13] = e)),
            (h = c.some(e)),
            (t[9] = c),
            (t[10] = i.default_currency),
            (t[11] = h));
    } else h = t[11];
    let _e = h,
        g;
    t[14] !== _e || t[15] !== i.default_currency
        ? ((g =
              _e || !i.default_currency
                  ? []
                  : [{ label: i.default_currency, value: i.default_currency }]),
          (t[14] = _e),
          (t[15] = i.default_currency),
          (t[16] = g))
        : (g = t[16]);
    let _;
    t[17] !== c || t[18] !== g
        ? ((_ = [...g, ...c.map(fe)]), (t[17] = c), (t[18] = g), (t[19] = _))
        : (_ = t[19]);
    let ve = _,
        v;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = (0, r.jsxs)(ae, {
              children: [
                  (0, r.jsx)(ie, { children: `General Settings` }),
                  (0, r.jsx)(se, {
                      children: `Configurable brand name, support contacts, and default localization.`,
                  }),
              ],
          })),
          (t[20] = v))
        : (v = t[20]);
    let y;
    t[21] === a
        ? (y = t[22])
        : ((y = (e) => a(`platform_name`, e.target.value)),
          (t[21] = a),
          (t[22] = y));
    let b;
    t[23] !== i.platform_name || t[24] !== o.platform_name || t[25] !== y
        ? ((b = (0, r.jsx)(n, {
              id: `platform_name`,
              label: `Platform Name`,
              value: i.platform_name,
              onChange: y,
              error: o.platform_name,
              required: !0,
          })),
          (t[23] = i.platform_name),
          (t[24] = o.platform_name),
          (t[25] = y),
          (t[26] = b))
        : (b = t[26]);
    let x;
    t[27] === a
        ? (x = t[28])
        : ((x = (e) => a(`tagline`, e.target.value)), (t[27] = a), (t[28] = x));
    let S;
    t[29] !== i.tagline || t[30] !== o.tagline || t[31] !== x
        ? ((S = (0, r.jsx)(n, {
              id: `tagline`,
              label: `Tagline`,
              value: i.tagline,
              onChange: x,
              error: o.tagline,
              required: !0,
          })),
          (t[29] = i.tagline),
          (t[30] = o.tagline),
          (t[31] = x),
          (t[32] = S))
        : (S = t[32]);
    let C;
    t[33] === a
        ? (C = t[34])
        : ((C = (e) => a(`support_email`, e.target.value)),
          (t[33] = a),
          (t[34] = C));
    let w;
    t[35] !== i.support_email || t[36] !== o.support_email || t[37] !== C
        ? ((w = (0, r.jsx)(n, {
              id: `support_email`,
              type: `email`,
              label: `Support Email`,
              value: i.support_email,
              onChange: C,
              error: o.support_email,
              required: !0,
          })),
          (t[35] = i.support_email),
          (t[36] = o.support_email),
          (t[37] = C),
          (t[38] = w))
        : (w = t[38]);
    let T;
    t[39] === a
        ? (T = t[40])
        : ((T = (e) => a(`support_phone`, e)), (t[39] = a), (t[40] = T));
    let E;
    t[41] !== i.support_phone || t[42] !== o.support_phone || t[43] !== T
        ? ((E = (0, r.jsx)(te, {
              id: `support_phone`,
              label: `Support Phone`,
              value: i.support_phone,
              onChange: T,
              error: o.support_phone,
              className: `h-11`,
              required: !0,
          })),
          (t[41] = i.support_phone),
          (t[42] = o.support_phone),
          (t[43] = T),
          (t[44] = E))
        : (E = t[44]);
    let D;
    t[45] === a
        ? (D = t[46])
        : ((D = (e) => a(`default_timezone`, e)), (t[45] = a), (t[46] = D));
    let O;
    t[47] !== i.default_timezone ||
    t[48] !== o.default_timezone ||
    t[49] !== D ||
    t[50] !== ge
        ? ((O = (0, r.jsx)(ee, {
              id: `default_timezone`,
              label: `Default Timezone`,
              placeholder: `Select timezone...`,
              emptyText: `No timezones found.`,
              value: i.default_timezone,
              onValueChange: D,
              options: ge,
              error: o.default_timezone,
              required: !0,
          })),
          (t[47] = i.default_timezone),
          (t[48] = o.default_timezone),
          (t[49] = D),
          (t[50] = ge),
          (t[51] = O))
        : (O = t[51]);
    let k;
    t[52] === a
        ? (k = t[53])
        : ((k = (e) => a(`default_currency`, e.toUpperCase())),
          (t[52] = a),
          (t[53] = k));
    let A;
    t[54] !== ve ||
    t[55] !== i.default_currency ||
    t[56] !== o.default_currency ||
    t[57] !== k
        ? ((A = (0, r.jsx)(ee, {
              id: `default_currency`,
              label: `Default Currency (ISO 4217)`,
              placeholder: `Select currency...`,
              emptyText: `No currencies found.`,
              value: i.default_currency,
              onValueChange: k,
              options: ve,
              error: o.default_currency,
              required: !0,
          })),
          (t[54] = ve),
          (t[55] = i.default_currency),
          (t[56] = o.default_currency),
          (t[57] = k),
          (t[58] = A))
        : (A = t[58]);
    let j;
    t[59] === a
        ? (j = t[60])
        : ((j = (e) => a(`date_format`, e)), (t[59] = a), (t[60] = j));
    let M;
    t[61] !== i.date_format ||
    t[62] !== me ||
    t[63] !== o.date_format ||
    t[64] !== j
        ? ((M = (0, r.jsx)(ne, {
              id: `date_format`,
              label: `Date Format`,
              placeholder: `Select date format...`,
              value: i.date_format,
              onValueChange: j,
              options: me,
              error: o.date_format,
          })),
          (t[61] = i.date_format),
          (t[62] = me),
          (t[63] = o.date_format),
          (t[64] = j),
          (t[65] = M))
        : (M = t[65]);
    let N;
    t[66] === a
        ? (N = t[67])
        : ((N = (e) => a(`time_format`, e)), (t[66] = a), (t[67] = N));
    let P;
    t[68] !== i.time_format ||
    t[69] !== o.time_format ||
    t[70] !== N ||
    t[71] !== he
        ? ((P = (0, r.jsx)(ne, {
              id: `time_format`,
              label: `Time Format`,
              placeholder: `Select time format...`,
              value: i.time_format,
              onValueChange: N,
              options: he,
              error: o.time_format,
          })),
          (t[68] = i.time_format),
          (t[69] = o.time_format),
          (t[70] = N),
          (t[71] = he),
          (t[72] = P))
        : (P = t[72]);
    let F;
    t[73] === a
        ? (F = t[74])
        : ((F = (e) => a(`android_app_url`, e.target.value)),
          (t[73] = a),
          (t[74] = F));
    let I;
    t[75] !== i.android_app_url || t[76] !== o.android_app_url || t[77] !== F
        ? ((I = (0, r.jsx)(n, {
              id: `android_app_url`,
              type: `url`,
              label: `Android App URL (Google Play)`,
              value: i.android_app_url,
              placeholder: `https://play.google.com/store/apps/details?id=...`,
              onChange: F,
              error: o.android_app_url,
          })),
          (t[75] = i.android_app_url),
          (t[76] = o.android_app_url),
          (t[77] = F),
          (t[78] = I))
        : (I = t[78]);
    let L;
    t[79] === a
        ? (L = t[80])
        : ((L = (e) => a(`ios_app_url`, e.target.value)),
          (t[79] = a),
          (t[80] = L));
    let R;
    t[81] !== i.ios_app_url || t[82] !== o.ios_app_url || t[83] !== L
        ? ((R = (0, r.jsx)(n, {
              id: `ios_app_url`,
              type: `url`,
              label: `iOS App URL (App Store)`,
              value: i.ios_app_url,
              placeholder: `https://apps.apple.com/app/id...`,
              onChange: L,
              error: o.ios_app_url,
          })),
          (t[81] = i.ios_app_url),
          (t[82] = o.ios_app_url),
          (t[83] = L),
          (t[84] = R))
        : (R = t[84]);
    let ye = i.remove_light_logo
            ? null
            : (i.light_logo ?? i.light_logo_url ?? null),
        z,
        B;
    t[85] === a
        ? ((z = t[86]), (B = t[87]))
        : ((z = (e) => {
              (a(`light_logo`, e), a(`remove_light_logo`, e === null));
          }),
          (B = () => {
              (a(`light_logo`, null), a(`remove_light_logo`, !0));
          }),
          (t[85] = a),
          (t[86] = z),
          (t[87] = B));
    let V;
    t[88] !== o.light_logo || t[89] !== ye || t[90] !== z || t[91] !== B
        ? ((V = (0, r.jsx)(re, {
              id: `light_logo`,
              label: `Light Logo`,
              description: `PNG, JPG, WEBP or SVG`,
              accept: `image/jpeg,image/png,image/webp,image/svg+xml`,
              maxSizeMB: 2,
              value: ye,
              onChange: z,
              onRemove: B,
              error: o.light_logo,
          })),
          (t[88] = o.light_logo),
          (t[89] = ye),
          (t[90] = z),
          (t[91] = B),
          (t[92] = V))
        : (V = t[92]);
    let be = i.remove_dark_logo
            ? null
            : (i.dark_logo ?? i.dark_logo_url ?? null),
        H,
        U;
    t[93] === a
        ? ((H = t[94]), (U = t[95]))
        : ((H = (e) => {
              (a(`dark_logo`, e), a(`remove_dark_logo`, e === null));
          }),
          (U = () => {
              (a(`dark_logo`, null), a(`remove_dark_logo`, !0));
          }),
          (t[93] = a),
          (t[94] = H),
          (t[95] = U));
    let W;
    t[96] !== o.dark_logo || t[97] !== be || t[98] !== H || t[99] !== U
        ? ((W = (0, r.jsx)(re, {
              id: `dark_logo`,
              label: `Dark Logo`,
              description: `PNG, JPG, WEBP or SVG`,
              accept: `image/jpeg,image/png,image/webp,image/svg+xml`,
              maxSizeMB: 2,
              value: be,
              onChange: H,
              onRemove: U,
              error: o.dark_logo,
          })),
          (t[96] = o.dark_logo),
          (t[97] = be),
          (t[98] = H),
          (t[99] = U),
          (t[100] = W))
        : (W = t[100]);
    let xe = i.remove_favicon ? null : (i.favicon ?? i.favicon_url ?? null),
        G,
        K;
    t[101] === a
        ? ((G = t[102]), (K = t[103]))
        : ((G = (e) => {
              (a(`favicon`, e), a(`remove_favicon`, e === null));
          }),
          (K = () => {
              (a(`favicon`, null), a(`remove_favicon`, !0));
          }),
          (t[101] = a),
          (t[102] = G),
          (t[103] = K));
    let q;
    t[104] !== o.favicon || t[105] !== xe || t[106] !== G || t[107] !== K
        ? ((q = (0, r.jsx)(re, {
              id: `favicon`,
              label: `Favicon`,
              description: `PNG, WEBP, SVG or ICO`,
              accept: `image/png,image/webp,image/svg+xml,image/x-icon,.ico`,
              maxSizeMB: 1,
              value: xe,
              onChange: G,
              onRemove: K,
              error: o.favicon,
          })),
          (t[104] = o.favicon),
          (t[105] = xe),
          (t[106] = G),
          (t[107] = K),
          (t[108] = q))
        : (q = t[108]);
    let J;
    t[109] !== V || t[110] !== W || t[111] !== q
        ? ((J = (0, r.jsxs)(`div`, {
              className: `grid gap-4 pt-2 sm:col-span-2 sm:grid-cols-3`,
              children: [V, W, q],
          })),
          (t[109] = V),
          (t[110] = W),
          (t[111] = q),
          (t[112] = J))
        : (J = t[112]);
    let Y;
    t[113] === a
        ? (Y = t[114])
        : ((Y = (e) => a(`maintenance_mode`, e === !0)),
          (t[113] = a),
          (t[114] = Y));
    let X;
    t[115] !== i.maintenance_mode || t[116] !== Y
        ? ((X = (0, r.jsx)(le, {
              id: `maintenance_mode`,
              checked: i.maintenance_mode,
              onCheckedChange: Y,
          })),
          (t[115] = i.maintenance_mode),
          (t[116] = Y),
          (t[117] = X))
        : (X = t[117]);
    let Z;
    t[118] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Z = (0, r.jsx)(ue, {
              htmlFor: `maintenance_mode`,
              children: `Maintenance mode (pause new customer booking submissions)`,
          })),
          (t[118] = Z))
        : (Z = t[118]);
    let Q;
    t[119] === X
        ? (Q = t[120])
        : ((Q = (0, r.jsxs)(`div`, {
              className: `flex items-center gap-3 pt-2 sm:col-span-2`,
              children: [X, Z],
          })),
          (t[119] = X),
          (t[120] = Q));
    let $;
    return (
        t[121] !== b ||
        t[122] !== S ||
        t[123] !== w ||
        t[124] !== E ||
        t[125] !== O ||
        t[126] !== A ||
        t[127] !== M ||
        t[128] !== P ||
        t[129] !== I ||
        t[130] !== R ||
        t[131] !== J ||
        t[132] !== Q
            ? (($ = (0, r.jsxs)(ce, {
                  children: [
                      v,
                      (0, r.jsxs)(oe, {
                          className: `grid gap-4 sm:grid-cols-2`,
                          children: [b, S, w, E, O, A, M, P, I, R, J, Q],
                      }),
                  ],
              })),
              (t[121] = b),
              (t[122] = S),
              (t[123] = w),
              (t[124] = E),
              (t[125] = O),
              (t[126] = A),
              (t[127] = M),
              (t[128] = P),
              (t[129] = I),
              (t[130] = R),
              (t[131] = J),
              (t[132] = Q),
              (t[133] = $))
            : ($ = t[133]),
        $
    );
}
function fe(e) {
    return {
        label: `${e.code} — ${e.name}`,
        value: e.code,
        description: e.symbol || void 0,
        keywords: `${e.code} ${e.name} ${e.symbol}`,
    };
}
function pe(e) {
    return { label: e, value: e };
}
export { i as GeneralSettingsTab };
