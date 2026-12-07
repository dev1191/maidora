import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { n as i, o as a } from './dist-BbC2gxNI.js';
import { F as o, I as s, P as c, d as l, u } from './app-vZQhOQgb.js';
import {
    DEFAULT_ZONE_FORM_VALUES as d,
    ZoneFormPartial as f,
} from './zone-form-DN_N6W-w.js';
import { ZoneListPartial as p } from './zone-list-DYKSRfyu.js';
import { ZoneMapCard as ee } from './zone-map-card-I3AO-irs.js';
var m = t(),
    h = e(n(), 1),
    g = r();
function _(e) {
    let t = (0, m.c)(109),
        { zones: n, timezones: r } = e,
        c;
    t[0] === r
        ? (c = t[1])
        : ((c = r === void 0 ? [] : r), (t[0] = r), (t[1] = c));
    let l = c,
        [_, y] = (0, h.useState)(null),
        [b, x] = (0, h.useState)(`select`),
        [S, C] = (0, h.useState)(void 0),
        w = a(d),
        T;
    t[2] !== _ || t[3] !== n
        ? ((T = _ === null ? null : (n.find((e) => e.id === _) ?? null)),
          (t[2] = _),
          (t[3] = n),
          (t[4] = T))
        : (T = t[4]);
    let E = T,
        D,
        O,
        k,
        A,
        j,
        M,
        N,
        P,
        F,
        I,
        L,
        R,
        z,
        B,
        V,
        H,
        U,
        W,
        G;
    if (t[5] !== b || t[6] !== w || t[7] !== E || t[8] !== n) {
        let e = Number.parseFloat(w.data.center_latitude),
            r = Number.parseFloat(w.data.center_longitude),
            a;
        (t[28] === w.data.dispatch_radius_km
            ? (a = t[29])
            : ((a = Number.parseFloat(w.data.dispatch_radius_km) || 6),
              (t[28] = w.data.dispatch_radius_km),
              (t[29] = a)),
            (k = a));
        let c;
        (t[30] === w.data.geometry
            ? (c = t[31])
            : ((c = w.data.geometry ?? []),
              (t[30] = w.data.geometry),
              (t[31] = c)),
            (O = c));
        let l;
        (t[32] === w
            ? (l = t[33])
            : ((l = function () {
                  (y(null),
                      x(`select`),
                      C(void 0),
                      w.setData(d),
                      w.clearErrors());
              }),
              (t[32] = w),
              (t[33] = l)),
            (I = l));
        let f;
        (t[34] !== w || t[35] !== n
            ? ((f = function (e) {
                  let t = n.find((t) => t.id === e);
                  if (!t) return;
                  let r = Array.isArray(t.geometry) && t.geometry.length >= 3;
                  (y(t.id),
                      x(`select`),
                      C(void 0),
                      w.setData({
                          name: t.name,
                          code: t.code,
                          center_latitude: String(t.center_latitude),
                          center_longitude: String(t.center_longitude),
                          dispatch_radius_km: String(t.dispatch_radius_km),
                          geometry: r ? t.geometry : null,
                          timezone: t.timezone,
                          active: t.active,
                      }),
                      w.clearErrors());
              }),
              (t[34] = w),
              (t[35] = n),
              (t[36] = f))
            : (f = t[36]),
            (F = f));
        let p;
        (t[37] === w
            ? (p = t[38])
            : ((p = function (e, t) {
                  w.setData((n) => ({
                      ...n,
                      center_latitude: String(e),
                      center_longitude: String(t),
                  }));
              }),
              (t[37] = w),
              (t[38] = p)),
            (A = p));
        let m;
        (t[39] === w
            ? (m = t[40])
            : ((m = function (e) {
                  w.setData(`dispatch_radius_km`, String(e));
              }),
              (t[39] = w),
              (t[40] = m)),
            (N = m));
        let h;
        (t[41] === w
            ? (h = t[42])
            : ((h = function (e) {
                  (C(void 0), w.setData(`geometry`, e.length > 0 ? e : null));
              }),
              (t[41] = w),
              (t[42] = h)),
            (M = h));
        let _;
        (t[43] === w
            ? (_ = t[44])
            : ((_ = function () {
                  (C(void 0), w.setData(`geometry`, null), x(`select`));
              }),
              (t[43] = w),
              (t[44] = _)),
            (j = _));
        let S;
        (t[45] !== O.length || t[46] !== w || t[47] !== E || t[48] !== I
            ? ((S = function (e) {
                  (e.preventDefault(),
                      O.length > 0 && O.length < 3
                          ? C(
                                `A polygon geofence requires at least 3 points, or clear it to use radius mode.`,
                            )
                          : (C(void 0),
                            E
                                ? w.put(s.url(E.id), { preserveScroll: !0 })
                                : w.post(o().url, {
                                      preserveScroll: !0,
                                      onSuccess: () => I(),
                                  })));
              }),
              (t[45] = O.length),
              (t[46] = w),
              (t[47] = E),
              (t[48] = I),
              (t[49] = S))
            : (S = t[49]),
            (P = S));
        let T;
        t[50] === n
            ? (T = t[51])
            : ((T = n.filter(te)), (t[50] = n), (t[51] = T));
        let K = T.length,
            q;
        t[52] === n
            ? (q = t[53])
            : ((q = n.filter(v)), (t[52] = n), (t[53] = q));
        let J = q.length;
        (t[54] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((z = (0, g.jsx)(i, { title: `Service Zones` })), (t[54] = z))
            : (z = t[54]),
            (L = `max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6`));
        let Y;
        t[55] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((Y = (0, g.jsxs)(`div`, {
                  className: `space-y-1`,
                  children: [
                      (0, g.jsx)(`h1`, {
                          className: `text-2xl font-semibold tracking-tight`,
                          children: `Service Zones`,
                      }),
                      (0, g.jsx)(`p`, {
                          className: `text-sm text-muted-foreground`,
                          children: `Draw polygon geofences or configure center and dispatch radii on the map.`,
                      }),
                  ],
              })),
              (t[55] = Y))
            : (Y = t[55]);
        let X;
        t[56] === n.length
            ? (X = t[57])
            : ((X = (0, g.jsxs)(u, {
                  variant: `secondary`,
                  children: [n.length, ` zones`],
              })),
              (t[56] = n.length),
              (t[57] = X));
        let Z;
        t[58] === K
            ? (Z = t[59])
            : ((Z = (0, g.jsxs)(u, {
                  variant: `outline`,
                  children: [K, ` active`],
              })),
              (t[58] = K),
              (t[59] = Z));
        let Q;
        (t[60] === J
            ? (Q = t[61])
            : ((Q = (0, g.jsxs)(u, {
                  variant: `outline`,
                  children: [J, ` polygon`],
              })),
              (t[60] = J),
              (t[61] = Q)),
            t[62] !== X || t[63] !== Z || t[64] !== Q
                ? ((R = (0, g.jsxs)(`div`, {
                      className: `flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5`,
                      children: [
                          Y,
                          (0, g.jsxs)(`div`, {
                              className: `flex flex-wrap items-center gap-2`,
                              children: [X, Z, Q],
                          }),
                      ],
                  })),
                  (t[62] = X),
                  (t[63] = Z),
                  (t[64] = Q),
                  (t[65] = R))
                : (R = t[65]),
            (G = `grid items-start gap-6 lg:grid-cols-12`),
            (D = ee),
            (H = n),
            (U = E),
            (W = b),
            (B = Number.isFinite(e) ? e : 27.7172),
            (V = Number.isFinite(r) ? r : 85.324),
            (t[5] = b),
            (t[6] = w),
            (t[7] = E),
            (t[8] = n),
            (t[9] = D),
            (t[10] = O),
            (t[11] = k),
            (t[12] = A),
            (t[13] = j),
            (t[14] = M),
            (t[15] = N),
            (t[16] = P),
            (t[17] = F),
            (t[18] = I),
            (t[19] = L),
            (t[20] = R),
            (t[21] = z),
            (t[22] = B),
            (t[23] = V),
            (t[24] = H),
            (t[25] = U),
            (t[26] = W),
            (t[27] = G));
    } else
        ((D = t[9]),
            (O = t[10]),
            (k = t[11]),
            (A = t[12]),
            (j = t[13]),
            (M = t[14]),
            (N = t[15]),
            (P = t[16]),
            (F = t[17]),
            (I = t[18]),
            (L = t[19]),
            (R = t[20]),
            (z = t[21]),
            (B = t[22]),
            (V = t[23]),
            (H = t[24]),
            (U = t[25]),
            (W = t[26]),
            (G = t[27]));
    let K;
    t[66] !== B || t[67] !== V
        ? ((K = { lat: B, lng: V }), (t[66] = B), (t[67] = V), (t[68] = K))
        : (K = t[68]);
    let q = S ?? w.errors.geometry,
        J;
    t[69] !== D ||
    t[70] !== O ||
    t[71] !== k ||
    t[72] !== A ||
    t[73] !== j ||
    t[74] !== M ||
    t[75] !== N ||
    t[76] !== F ||
    t[77] !== I ||
    t[78] !== K ||
    t[79] !== q ||
    t[80] !== H ||
    t[81] !== U ||
    t[82] !== W
        ? ((J = (0, g.jsx)(D, {
              zones: H,
              selectedZone: U,
              drawMode: W,
              draftCenter: K,
              draftRadiusKm: k,
              draftGeometry: O,
              geometryError: q,
              onDrawModeChange: x,
              onCenterChange: A,
              onRadiusChange: N,
              onGeometryChange: M,
              onClearPolygon: j,
              onSelectZone: F,
              onStartCreate: I,
          })),
          (t[69] = D),
          (t[70] = O),
          (t[71] = k),
          (t[72] = A),
          (t[73] = j),
          (t[74] = M),
          (t[75] = N),
          (t[76] = F),
          (t[77] = I),
          (t[78] = K),
          (t[79] = q),
          (t[80] = H),
          (t[81] = U),
          (t[82] = W),
          (t[83] = J))
        : (J = t[83]);
    let Y;
    t[84] !== O.length ||
    t[85] !== k ||
    t[86] !== w ||
    t[87] !== N ||
    t[88] !== P ||
    t[89] !== E ||
    t[90] !== I ||
    t[91] !== l
        ? ((Y = (0, g.jsx)(f, {
              form: w,
              selectedZone: E,
              timezones: l,
              draftRadiusKm: k,
              draftGeometryCount: O.length,
              onRadiusChange: N,
              onSubmit: P,
              onCancelEdit: I,
          })),
          (t[84] = O.length),
          (t[85] = k),
          (t[86] = w),
          (t[87] = N),
          (t[88] = P),
          (t[89] = E),
          (t[90] = I),
          (t[91] = l),
          (t[92] = Y))
        : (Y = t[92]);
    let X;
    t[93] !== J || t[94] !== Y || t[95] !== G
        ? ((X = (0, g.jsxs)(`div`, { className: G, children: [J, Y] })),
          (t[93] = J),
          (t[94] = Y),
          (t[95] = G),
          (t[96] = X))
        : (X = t[96]);
    let Z;
    t[97] !== F || t[98] !== _ || t[99] !== n
        ? ((Z = (0, g.jsx)(p, {
              zones: n,
              selectedZoneId: _,
              onSelectZone: F,
          })),
          (t[97] = F),
          (t[98] = _),
          (t[99] = n),
          (t[100] = Z))
        : (Z = t[100]);
    let Q;
    t[101] !== L || t[102] !== R || t[103] !== X || t[104] !== Z
        ? ((Q = (0, g.jsxs)(`div`, { className: L, children: [R, X, Z] })),
          (t[101] = L),
          (t[102] = R),
          (t[103] = X),
          (t[104] = Z),
          (t[105] = Q))
        : (Q = t[105]);
    let $;
    return (
        t[106] !== z || t[107] !== Q
            ? (($ = (0, g.jsxs)(g.Fragment, { children: [z, Q] })),
              (t[106] = z),
              (t[107] = Q),
              (t[108] = $))
            : ($ = t[108]),
        $
    );
}
function v(e) {
    return Array.isArray(e.geometry) && e.geometry.length >= 3;
}
function te(e) {
    return e.active;
}
_.layout = {
    breadcrumbs: [
        { title: `Dashboard`, href: l() },
        { title: `Service Zones`, href: c() },
    ],
};
export { _ as default };
