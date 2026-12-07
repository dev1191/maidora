import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './plus-Dy-yH_lE.js';
import { t as r } from './save-DbdcPGa9.js';
import { t as i } from './app-button-DAWzg1RC.js';
import { t as a } from './app-combobox-Bfk8YAzw.js';
import { t as o } from './app-input-ZmafDdP4.js';
import { u as s } from './app-vZQhOQgb.js';
import { a as c, i as ee, n as te, r as ne, t as re } from './card-yu7HIpAT.js';
var ie = e(),
    l = t(),
    u = {
        name: ``,
        code: ``,
        center_latitude: `27.7172`,
        center_longitude: `85.3240`,
        dispatch_radius_km: `6`,
        geometry: null,
        timezone: `Asia/Kathmandu`,
        active: !0,
    };
function d(e) {
    let t = (0, ie.c)(88),
        {
            form: u,
            selectedZone: d,
            timezones: p,
            draftRadiusKm: m,
            draftGeometryCount: h,
            onRadiusChange: g,
            onSubmit: _,
            onCancelEdit: v,
        } = e,
        y;
    t[0] === p
        ? (y = t[1])
        : ((y = p === void 0 ? [] : p), (t[0] = p), (t[1] = y));
    let b = y,
        x;
    t[2] !== u.data.timezone || t[3] !== b
        ? ((x =
              b.includes(u.data.timezone) || !u.data.timezone
                  ? b
                  : [u.data.timezone, ...b]),
          (t[2] = u.data.timezone),
          (t[3] = b),
          (t[4] = x))
        : (x = t[4]);
    let S;
    t[5] === x ? (S = t[6]) : ((S = x.map(f)), (t[5] = x), (t[6] = S));
    let C = S,
        w = d ? `Edit ${d.name}` : `Create Service Zone`,
        T;
    t[7] === w
        ? (T = t[8])
        : ((T = (0, l.jsx)(c, { children: w })), (t[7] = w), (t[8] = T));
    let E = d
            ? `Update coordinates, dispatch radius, or polygon geofence.`
            : `Adds 7-day default operating hours (07:00–20:00).`,
        D;
    t[9] === E
        ? (D = t[10])
        : ((D = (0, l.jsx)(ne, { children: E })), (t[9] = E), (t[10] = D));
    let O;
    t[11] !== T || t[12] !== D
        ? ((O = (0, l.jsxs)(ee, { children: [T, D] })),
          (t[11] = T),
          (t[12] = D),
          (t[13] = O))
        : (O = t[13]);
    let k;
    t[14] === u
        ? (k = t[15])
        : ((k = (e) => u.setData(`name`, e.target.value)),
          (t[14] = u),
          (t[15] = k));
    let A;
    t[16] !== u.data.name || t[17] !== u.errors.name || t[18] !== k
        ? ((A = (0, l.jsx)(o, {
              id: `zone-name`,
              label: `Zone Name`,
              value: u.data.name,
              onChange: k,
              error: u.errors.name,
              required: !0,
          })),
          (t[16] = u.data.name),
          (t[17] = u.errors.name),
          (t[18] = k),
          (t[19] = A))
        : (A = t[19]);
    let j;
    t[20] === u
        ? (j = t[21])
        : ((j = (e) => u.setData(`code`, e.target.value.toUpperCase())),
          (t[20] = u),
          (t[21] = j));
    let M;
    t[22] !== u.data.code || t[23] !== u.errors.code || t[24] !== j
        ? ((M = (0, l.jsx)(o, {
              id: `zone-code`,
              label: `Code`,
              value: u.data.code,
              onChange: j,
              placeholder: `PATAN-CORE`,
              error: u.errors.code,
              required: !0,
          })),
          (t[22] = u.data.code),
          (t[23] = u.errors.code),
          (t[24] = j),
          (t[25] = M))
        : (M = t[25]);
    let N;
    t[26] === u
        ? (N = t[27])
        : ((N = (e) => u.setData(`center_latitude`, e.target.value)),
          (t[26] = u),
          (t[27] = N));
    let P;
    t[28] !== u.data.center_latitude ||
    t[29] !== u.errors.center_latitude ||
    t[30] !== N
        ? ((P = (0, l.jsx)(o, {
              id: `zone-lat`,
              label: `Center Lat`,
              value: u.data.center_latitude,
              onChange: N,
              error: u.errors.center_latitude,
              required: !0,
          })),
          (t[28] = u.data.center_latitude),
          (t[29] = u.errors.center_latitude),
          (t[30] = N),
          (t[31] = P))
        : (P = t[31]);
    let F;
    t[32] === u
        ? (F = t[33])
        : ((F = (e) => u.setData(`center_longitude`, e.target.value)),
          (t[32] = u),
          (t[33] = F));
    let I;
    t[34] !== u.data.center_longitude ||
    t[35] !== u.errors.center_longitude ||
    t[36] !== F
        ? ((I = (0, l.jsx)(o, {
              id: `zone-lng`,
              label: `Center Lng`,
              value: u.data.center_longitude,
              onChange: F,
              error: u.errors.center_longitude,
              required: !0,
          })),
          (t[34] = u.data.center_longitude),
          (t[35] = u.errors.center_longitude),
          (t[36] = F),
          (t[37] = I))
        : (I = t[37]);
    let L;
    t[38] !== P || t[39] !== I
        ? ((L = (0, l.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [P, I],
          })),
          (t[38] = P),
          (t[39] = I),
          (t[40] = L))
        : (L = t[40]);
    let R;
    t[41] === u
        ? (R = t[42])
        : ((R = (e) => u.setData(`dispatch_radius_km`, e.target.value)),
          (t[41] = u),
          (t[42] = R));
    let z;
    t[43] !== u.data.dispatch_radius_km ||
    t[44] !== u.errors.dispatch_radius_km ||
    t[45] !== R
        ? ((z = (0, l.jsx)(o, {
              id: `zone-radius`,
              label: `Radius (km)`,
              type: `number`,
              step: `0.5`,
              min: `0.5`,
              max: `100`,
              value: u.data.dispatch_radius_km,
              onChange: R,
              error: u.errors.dispatch_radius_km,
              required: !0,
          })),
          (t[43] = u.data.dispatch_radius_km),
          (t[44] = u.errors.dispatch_radius_km),
          (t[45] = R),
          (t[46] = z))
        : (z = t[46]);
    let B;
    t[47] === u
        ? (B = t[48])
        : ((B = (e) => u.setData(`timezone`, e)), (t[47] = u), (t[48] = B));
    let V;
    t[49] !== u.data.timezone ||
    t[50] !== u.errors.timezone ||
    t[51] !== B ||
    t[52] !== C
        ? ((V = (0, l.jsx)(a, {
              id: `zone-tz`,
              label: `Timezone`,
              placeholder: `Select timezone...`,
              emptyText: `No timezones found.`,
              value: u.data.timezone,
              onValueChange: B,
              options: C,
              error: u.errors.timezone,
              required: !0,
          })),
          (t[49] = u.data.timezone),
          (t[50] = u.errors.timezone),
          (t[51] = B),
          (t[52] = C),
          (t[53] = V))
        : (V = t[53]);
    let H;
    t[54] !== z || t[55] !== V
        ? ((H = (0, l.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [z, V],
          })),
          (t[54] = z),
          (t[55] = V),
          (t[56] = H))
        : (H = t[56]);
    let U;
    t[57] !== h || t[58] !== m || t[59] !== g
        ? ((U =
              h < 3 &&
              (0, l.jsxs)(`div`, {
                  className: `space-y-1.5`,
                  children: [
                      (0, l.jsxs)(`div`, {
                          className: `flex items-center justify-between text-xs text-muted-foreground`,
                          children: [
                              (0, l.jsx)(`span`, {
                                  children: `Live Radius Preview`,
                              }),
                              (0, l.jsxs)(`span`, {
                                  className: `font-medium text-foreground tabular-nums`,
                                  children: [m, ` km`],
                              }),
                          ],
                      }),
                      (0, l.jsx)(`input`, {
                          type: `range`,
                          min: `0.5`,
                          max: `30`,
                          step: `0.5`,
                          value: Math.min(30, m),
                          onChange: (e) => g(Number.parseFloat(e.target.value)),
                          'aria-label': `Dispatch radius in kilometers`,
                          className: `h-2 w-full cursor-pointer accent-primary focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50`,
                      }),
                  ],
              })),
          (t[57] = h),
          (t[58] = m),
          (t[59] = g),
          (t[60] = U))
        : (U = t[60]);
    let W;
    t[61] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((W = (0, l.jsx)(`span`, {
              className: `text-muted-foreground`,
              children: `Geofence Boundary`,
          })),
          (t[61] = W))
        : (W = t[61]);
    let G = h >= 3 ? `Polygon (${h} pts)` : `${m} km radius`,
        K;
    t[62] === G
        ? (K = t[63])
        : ((K = (0, l.jsxs)(`div`, {
              className: `flex items-center justify-between rounded-[10px] border border-border bg-secondary/40 px-3 py-2 text-xs`,
              children: [W, (0, l.jsx)(s, { variant: `outline`, children: G })],
          })),
          (t[62] = G),
          (t[63] = K));
    let q;
    t[64] === d
        ? (q = t[65])
        : ((q = d ? (0, l.jsx)(r, {}) : (0, l.jsx)(n, {})),
          (t[64] = d),
          (t[65] = q));
    let J = d ? `Save Zone Changes` : `Create Zone`,
        Y;
    t[66] !== u.processing || t[67] !== q || t[68] !== J
        ? ((Y = (0, l.jsx)(i, {
              type: `submit`,
              className: `w-full`,
              loading: u.processing,
              icon: q,
              children: J,
          })),
          (t[66] = u.processing),
          (t[67] = q),
          (t[68] = J),
          (t[69] = Y))
        : (Y = t[69]);
    let X;
    t[70] !== v || t[71] !== d
        ? ((X =
              d &&
              (0, l.jsx)(i, {
                  type: `button`,
                  variant: `destructive`,
                  className: `w-full`,
                  onClick: v,
                  children: `Cancel Editing`,
              })),
          (t[70] = v),
          (t[71] = d),
          (t[72] = X))
        : (X = t[72]);
    let Z;
    t[73] !== Y || t[74] !== X
        ? ((Z = (0, l.jsxs)(`div`, {
              className: `flex flex-col gap-2`,
              children: [Y, X],
          })),
          (t[73] = Y),
          (t[74] = X),
          (t[75] = Z))
        : (Z = t[75]);
    let Q;
    t[76] !== _ ||
    t[77] !== A ||
    t[78] !== M ||
    t[79] !== L ||
    t[80] !== H ||
    t[81] !== U ||
    t[82] !== K ||
    t[83] !== Z
        ? ((Q = (0, l.jsx)(te, {
              children: (0, l.jsxs)(`form`, {
                  onSubmit: _,
                  className: `space-y-4`,
                  children: [A, M, L, H, U, K, Z],
              }),
          })),
          (t[76] = _),
          (t[77] = A),
          (t[78] = M),
          (t[79] = L),
          (t[80] = H),
          (t[81] = U),
          (t[82] = K),
          (t[83] = Z),
          (t[84] = Q))
        : (Q = t[84]);
    let $;
    return (
        t[85] !== Q || t[86] !== O
            ? (($ = (0, l.jsxs)(re, {
                  className: `lg:col-span-4`,
                  children: [O, Q],
              })),
              (t[85] = Q),
              (t[86] = O),
              (t[87] = $))
            : ($ = t[87]),
        $
    );
}
function f(e) {
    return { label: e, value: e };
}
export { u as DEFAULT_ZONE_FORM_VALUES, d as ZoneFormPartial };
