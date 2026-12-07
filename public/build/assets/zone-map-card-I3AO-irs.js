import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { t as n } from './createLucideIcon-i3ETMZdy.js';
import { Bn as ee, u as te } from './app-vZQhOQgb.js';
import { t as ne } from './plus-Dy-yH_lE.js';
import { t as re } from './trash-2-Dbo1Vy7k.js';
import { t as ie } from './zone-geofence-map-DzLp__yq.js';
import { t as r } from './app-button-DAWzg1RC.js';
import { t as i } from './input-error-CZqAxwrS.js';
import { a, i as o, n as s, r as c, t as l } from './card-yu7HIpAT.js';
var u = n(`CircleDot`, [
        [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
        [`circle`, { cx: `12`, cy: `12`, r: `1`, key: `41hilf` }],
    ]),
    ae = n(`MousePointer2`, [
        [
            `path`,
            {
                d: `M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z`,
                key: `edeuup`,
            },
        ],
    ]),
    oe = n(`Pentagon`, [
        [
            `path`,
            {
                d: `M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z`,
                key: `2hea0t`,
            },
        ],
    ]),
    se = e(),
    d = t();
function f(e) {
    let t = (0, se.c)(63),
        {
            zones: n,
            selectedZone: f,
            drawMode: p,
            draftCenter: m,
            draftRadiusKm: h,
            draftGeometry: g,
            geometryError: _,
            onDrawModeChange: v,
            onCenterChange: y,
            onRadiusChange: b,
            onGeometryChange: x,
            onClearPolygon: S,
            onSelectZone: C,
            onStartCreate: w,
        } = e,
        T,
        E;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, d.jsx)(ee, { className: `size-4 text-primary` })),
          (E = (0, d.jsx)(`span`, { children: `Geofence Map` })),
          (t[0] = T),
          (t[1] = E))
        : ((T = t[0]), (E = t[1]));
    let D = f ? `Editing ${f.code}` : `New Zone`,
        O;
    t[2] === D
        ? (O = t[3])
        : ((O = (0, d.jsxs)(a, {
              className: `flex items-center gap-2`,
              children: [
                  T,
                  E,
                  (0, d.jsx)(te, { variant: `secondary`, children: D }),
              ],
          })),
          (t[2] = D),
          (t[3] = O));
    let k =
            p === `polygon`
                ? `Click on the map to plot polygon vertices, then click the first point or double-click to finish.`
                : p === `circle`
                  ? `Click to place the center and drag outward to draw a dispatch radius circle.`
                  : `Drag the center pin, click a saved zone, or click a drawn polygon to edit vertices.`,
        A;
    t[4] === k
        ? (A = t[5])
        : ((A = (0, d.jsx)(c, { children: k })), (t[4] = k), (t[5] = A));
    let j;
    t[6] !== O || t[7] !== A
        ? ((j = (0, d.jsxs)(`div`, {
              className: `space-y-1`,
              children: [O, A],
          })),
          (t[6] = O),
          (t[7] = A),
          (t[8] = j))
        : (j = t[8]);
    let M = p === `select` ? `default` : `outline`,
        N;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = (0, d.jsx)(ae, {})), (t[9] = N))
        : (N = t[9]);
    let P;
    t[10] === v
        ? (P = t[11])
        : ((P = () => v(`select`)), (t[10] = v), (t[11] = P));
    let F;
    t[12] !== P || t[13] !== M
        ? ((F = (0, d.jsx)(r, {
              type: `button`,
              size: `sm`,
              variant: M,
              icon: N,
              onClick: P,
              children: `Select`,
          })),
          (t[12] = P),
          (t[13] = M),
          (t[14] = F))
        : (F = t[14]);
    let I = p === `circle` ? `default` : `outline`,
        L;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, d.jsx)(u, {})), (t[15] = L))
        : (L = t[15]);
    let R;
    t[16] === v
        ? (R = t[17])
        : ((R = () => v(`circle`)), (t[16] = v), (t[17] = R));
    let z;
    t[18] !== I || t[19] !== R
        ? ((z = (0, d.jsx)(r, {
              type: `button`,
              size: `sm`,
              variant: I,
              icon: L,
              onClick: R,
              children: `Circle`,
          })),
          (t[18] = I),
          (t[19] = R),
          (t[20] = z))
        : (z = t[20]);
    let B = p === `polygon` ? `default` : `outline`,
        V;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((V = (0, d.jsx)(oe, {})), (t[21] = V))
        : (V = t[21]);
    let H;
    t[22] === v
        ? (H = t[23])
        : ((H = () => v(`polygon`)), (t[22] = v), (t[23] = H));
    let U = g.length > 0 && ` (${g.length})`,
        W;
    t[24] !== B || t[25] !== H || t[26] !== U
        ? ((W = (0, d.jsxs)(r, {
              type: `button`,
              size: `sm`,
              variant: B,
              icon: V,
              onClick: H,
              children: [`Polygon`, U],
          })),
          (t[24] = B),
          (t[25] = H),
          (t[26] = U),
          (t[27] = W))
        : (W = t[27]);
    let G;
    t[28] !== g.length || t[29] !== S
        ? ((G =
              g.length > 0 &&
              (0, d.jsx)(r, {
                  type: `button`,
                  size: `sm`,
                  variant: `outline`,
                  icon: (0, d.jsx)(re, {}),
                  onClick: S,
                  children: `Clear`,
              })),
          (t[28] = g.length),
          (t[29] = S),
          (t[30] = G))
        : (G = t[30]);
    let K;
    t[31] !== w || t[32] !== f
        ? ((K =
              f &&
              (0, d.jsx)(r, {
                  type: `button`,
                  size: `sm`,
                  variant: `secondary`,
                  icon: (0, d.jsx)(ne, {}),
                  onClick: w,
                  children: `New`,
              })),
          (t[31] = w),
          (t[32] = f),
          (t[33] = K))
        : (K = t[33]);
    let q;
    t[34] !== F || t[35] !== z || t[36] !== W || t[37] !== G || t[38] !== K
        ? ((q = (0, d.jsxs)(`div`, {
              className: `flex flex-wrap items-center gap-2`,
              children: [F, z, W, G, K],
          })),
          (t[34] = F),
          (t[35] = z),
          (t[36] = W),
          (t[37] = G),
          (t[38] = K),
          (t[39] = q))
        : (q = t[39]);
    let J;
    t[40] !== q || t[41] !== j
        ? ((J = (0, d.jsxs)(o, {
              className: `flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between`,
              children: [j, q],
          })),
          (t[40] = q),
          (t[41] = j),
          (t[42] = J))
        : (J = t[42]);
    let Y = f?.id ?? null,
        X;
    t[43] !== m ||
    t[44] !== g ||
    t[45] !== h ||
    t[46] !== p ||
    t[47] !== y ||
    t[48] !== v ||
    t[49] !== x ||
    t[50] !== b ||
    t[51] !== C ||
    t[52] !== Y ||
    t[53] !== n
        ? ((X = (0, d.jsx)(ie, {
              zones: n,
              selectedZoneId: Y,
              drawMode: p,
              draftCenter: m,
              draftRadiusKm: h,
              draftGeometry: g,
              onDrawModeChange: v,
              onCenterChange: y,
              onRadiusChange: b,
              onGeometryChange: x,
              onSelectZone: C,
              className: `h-[520px]`,
          })),
          (t[43] = m),
          (t[44] = g),
          (t[45] = h),
          (t[46] = p),
          (t[47] = y),
          (t[48] = v),
          (t[49] = x),
          (t[50] = b),
          (t[51] = C),
          (t[52] = Y),
          (t[53] = n),
          (t[54] = X))
        : (X = t[54]);
    let Z;
    t[55] === _
        ? (Z = t[56])
        : ((Z = (0, d.jsx)(i, { message: _ })), (t[55] = _), (t[56] = Z));
    let Q;
    t[57] !== X || t[58] !== Z
        ? ((Q = (0, d.jsxs)(s, { className: `space-y-2`, children: [X, Z] })),
          (t[57] = X),
          (t[58] = Z),
          (t[59] = Q))
        : (Q = t[59]);
    let $;
    return (
        t[60] !== J || t[61] !== Q
            ? (($ = (0, d.jsxs)(l, {
                  className: `lg:col-span-8`,
                  children: [J, Q],
              })),
              (t[60] = J),
              (t[61] = Q),
              (t[62] = $))
            : ($ = t[62]),
        $
    );
}
export { f as ZoneMapCard };
