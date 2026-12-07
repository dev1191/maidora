import { n as e, t } from './jsx-runtime-JNKNqq_b.js';
import { n as ee, o as te } from './dist-BbC2gxNI.js';
import { t as ne } from './save-DbdcPGa9.js';
import { t as re } from './app-button-DAWzg1RC.js';
import { t as n } from './app-input-ZmafDdP4.js';
import { t as ie } from './app-select-DOtIdnTK.js';
import { t as r } from './input-error-CZqAxwrS.js';
import { a as i, i as a, n as o, r as s, t as ae } from './card-yu7HIpAT.js';
import { t as c } from './label-DpFyToQa.js';
import { $n as oe, c as l, er as se, l as ce } from './app-vZQhOQgb.js';
var le = e(),
    u = t(),
    ue = [
        { label: `Sharp (0rem)`, value: `0rem` },
        { label: `Subtle (0.25rem)`, value: `0.25rem` },
        { label: `Medium (0.5rem)`, value: `0.5rem` },
        { label: `Default (0.625rem)`, value: `0.625rem` },
        { label: `Rounded (0.75rem)`, value: `0.75rem` },
        { label: `Pill (1rem)`, value: `1rem` },
    ],
    de = [
        { label: `Light`, value: `light` },
        { label: `Dark`, value: `dark` },
        { label: `System`, value: `system` },
    ];
function d(e) {
    let t = (0, le.c)(87),
        { appearance: l } = e,
        { updateAppearance: d } = se(),
        f;
    t[0] !== l.primary_color ||
    t[1] !== l.radius ||
    t[2] !== l.secondary_color ||
    t[3] !== l.theme
        ? ((f = {
              primary_color: l.primary_color,
              secondary_color: l.secondary_color,
              radius: l.radius,
              theme: l.theme,
          }),
          (t[0] = l.primary_color),
          (t[1] = l.radius),
          (t[2] = l.secondary_color),
          (t[3] = l.theme),
          (t[4] = f))
        : (f = t[4]);
    let {
            data: p,
            setData: m,
            put: h,
            processing: g,
            errors: _,
            recentlySuccessful: v,
        } = te(f),
        y;
    t[5] !== p || t[6] !== h || t[7] !== d
        ? ((y = function (e) {
              (e.preventDefault(),
                  h(ce.url(), {
                      preserveScroll: !0,
                      onSuccess: () => {
                          (d(p.theme), oe(p));
                      },
                  }));
          }),
          (t[5] = p),
          (t[6] = h),
          (t[7] = d),
          (t[8] = y))
        : (y = t[8]);
    let b = y,
        x,
        S;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = (0, u.jsx)(ee, { title: `Appearance settings` })),
          (S = (0, u.jsx)(`h1`, {
              className: `sr-only`,
              children: `Appearance settings`,
          })),
          (t[9] = x),
          (t[10] = S))
        : ((x = t[9]), (S = t[10]));
    let C;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, u.jsxs)(a, {
              children: [
                  (0, u.jsx)(i, { children: `Appearance Settings` }),
                  (0, u.jsx)(s, {
                      children: `Customize theme mode, brand colors, and border radius.`,
                  }),
              ],
          })),
          (t[11] = C))
        : (C = t[11]);
    let w;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, u.jsx)(c, {
              htmlFor: `primary_color`,
              children: `Primary Color`,
          })),
          (t[12] = w))
        : (w = t[12]);
    let T;
    t[13] === m
        ? (T = t[14])
        : ((T = (e) => m(`primary_color`, e.target.value)),
          (t[13] = m),
          (t[14] = T));
    let E;
    t[15] !== p.primary_color || t[16] !== T
        ? ((E = (0, u.jsx)(`input`, {
              type: `color`,
              'aria-label': `Pick primary color`,
              value: p.primary_color,
              onChange: T,
              className: `h-10 w-12 cursor-pointer rounded-[10px] border border-input bg-transparent p-1`,
          })),
          (t[15] = p.primary_color),
          (t[16] = T),
          (t[17] = E))
        : (E = t[17]);
    let D;
    t[18] === m
        ? (D = t[19])
        : ((D = (e) => m(`primary_color`, e.target.value)),
          (t[18] = m),
          (t[19] = D));
    let O;
    t[20] !== p.primary_color || t[21] !== D
        ? ((O = (0, u.jsx)(n, {
              id: `primary_color`,
              value: p.primary_color,
              onChange: D,
              placeholder: `#14532d`,
              containerClassName: `flex-1`,
              required: !0,
          })),
          (t[20] = p.primary_color),
          (t[21] = D),
          (t[22] = O))
        : (O = t[22]);
    let k;
    t[23] !== O || t[24] !== E
        ? ((k = (0, u.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [E, O],
          })),
          (t[23] = O),
          (t[24] = E),
          (t[25] = k))
        : (k = t[25]);
    let A;
    t[26] === _.primary_color
        ? (A = t[27])
        : ((A = (0, u.jsx)(r, { message: _.primary_color })),
          (t[26] = _.primary_color),
          (t[27] = A));
    let j;
    t[28] !== k || t[29] !== A
        ? ((j = (0, u.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [w, k, A],
          })),
          (t[28] = k),
          (t[29] = A),
          (t[30] = j))
        : (j = t[30]);
    let M;
    t[31] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, u.jsx)(c, {
              htmlFor: `secondary_color`,
              children: `Secondary Color`,
          })),
          (t[31] = M))
        : (M = t[31]);
    let N;
    t[32] === m
        ? (N = t[33])
        : ((N = (e) => m(`secondary_color`, e.target.value)),
          (t[32] = m),
          (t[33] = N));
    let P;
    t[34] !== p.secondary_color || t[35] !== N
        ? ((P = (0, u.jsx)(`input`, {
              type: `color`,
              'aria-label': `Pick secondary color`,
              value: p.secondary_color,
              onChange: N,
              className: `h-10 w-12 cursor-pointer rounded-[10px] border border-input bg-transparent p-1`,
          })),
          (t[34] = p.secondary_color),
          (t[35] = N),
          (t[36] = P))
        : (P = t[36]);
    let F;
    t[37] === m
        ? (F = t[38])
        : ((F = (e) => m(`secondary_color`, e.target.value)),
          (t[37] = m),
          (t[38] = F));
    let I;
    t[39] !== p.secondary_color || t[40] !== F
        ? ((I = (0, u.jsx)(n, {
              id: `secondary_color`,
              value: p.secondary_color,
              onChange: F,
              placeholder: `#f4f4f5`,
              containerClassName: `flex-1`,
              required: !0,
          })),
          (t[39] = p.secondary_color),
          (t[40] = F),
          (t[41] = I))
        : (I = t[41]);
    let L;
    t[42] !== P || t[43] !== I
        ? ((L = (0, u.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [P, I],
          })),
          (t[42] = P),
          (t[43] = I),
          (t[44] = L))
        : (L = t[44]);
    let R;
    t[45] === _.secondary_color
        ? (R = t[46])
        : ((R = (0, u.jsx)(r, { message: _.secondary_color })),
          (t[45] = _.secondary_color),
          (t[46] = R));
    let z;
    t[47] !== L || t[48] !== R
        ? ((z = (0, u.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [M, L, R],
          })),
          (t[47] = L),
          (t[48] = R),
          (t[49] = z))
        : (z = t[49]);
    let B;
    t[50] !== j || t[51] !== z
        ? ((B = (0, u.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2`,
              children: [j, z],
          })),
          (t[50] = j),
          (t[51] = z),
          (t[52] = B))
        : (B = t[52]);
    let V;
    t[53] === m
        ? (V = t[54])
        : ((V = (e) => m(`radius`, e)), (t[53] = m), (t[54] = V));
    let H;
    t[55] !== p.radius || t[56] !== _.radius || t[57] !== V
        ? ((H = (0, u.jsx)(ie, {
              id: `radius`,
              label: `Border Radius`,
              value: p.radius,
              onValueChange: V,
              options: ue,
              error: _.radius,
          })),
          (t[55] = p.radius),
          (t[56] = _.radius),
          (t[57] = V),
          (t[58] = H))
        : (H = t[58]);
    let U;
    t[59] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((U = (0, u.jsx)(c, { children: `Theme Mode` })), (t[59] = U))
        : (U = t[59]);
    let W;
    t[60] !== p.theme || t[61] !== m || t[62] !== d
        ? ((W = de.map((e) =>
              (0, u.jsx)(
                  `button`,
                  {
                      type: `button`,
                      onClick: () => {
                          (m(`theme`, e.value), d(e.value));
                      },
                      className: `flex-1 rounded-md px-3 text-sm font-medium transition-colors duration-150 ${p.theme === e.value ? `bg-background text-foreground shadow-xs` : `text-muted-foreground hover:text-foreground`}`,
                      children: e.label,
                  },
                  e.value,
              ),
          )),
          (t[60] = p.theme),
          (t[61] = m),
          (t[62] = d),
          (t[63] = W))
        : (W = t[63]);
    let G;
    t[64] === W
        ? (G = t[65])
        : ((G = (0, u.jsx)(`div`, {
              className: `inline-flex h-10 gap-1 rounded-[10px] bg-muted p-1`,
              children: W,
          })),
          (t[64] = W),
          (t[65] = G));
    let K;
    t[66] === _.theme
        ? (K = t[67])
        : ((K = (0, u.jsx)(r, { message: _.theme })),
          (t[66] = _.theme),
          (t[67] = K));
    let q;
    t[68] !== G || t[69] !== K
        ? ((q = (0, u.jsxs)(`div`, {
              className: `grid gap-2`,
              children: [U, G, K],
          })),
          (t[68] = G),
          (t[69] = K),
          (t[70] = q))
        : (q = t[70]);
    let J;
    t[71] !== H || t[72] !== q
        ? ((J = (0, u.jsxs)(`div`, {
              className: `grid gap-4 sm:grid-cols-2`,
              children: [H, q],
          })),
          (t[71] = H),
          (t[72] = q),
          (t[73] = J))
        : (J = t[73]);
    let Y;
    t[74] === v
        ? (Y = t[75])
        : ((Y =
              v &&
              (0, u.jsx)(`span`, {
                  className: `text-xs font-medium text-muted-foreground`,
                  children: `Saved`,
              })),
          (t[74] = v),
          (t[75] = Y));
    let X;
    t[76] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = (0, u.jsx)(ne, {})), (t[76] = X))
        : (X = t[76]);
    let Z;
    t[77] === g
        ? (Z = t[78])
        : ((Z = (0, u.jsx)(re, {
              type: `submit`,
              loading: g,
              icon: X,
              children: `Save Appearance`,
          })),
          (t[77] = g),
          (t[78] = Z));
    let Q;
    t[79] !== Y || t[80] !== Z
        ? ((Q = (0, u.jsxs)(`div`, {
              className: `flex items-center justify-end gap-3 border-t border-border pt-4`,
              children: [Y, Z],
          })),
          (t[79] = Y),
          (t[80] = Z),
          (t[81] = Q))
        : (Q = t[81]);
    let $;
    return (
        t[82] !== b || t[83] !== B || t[84] !== J || t[85] !== Q
            ? (($ = (0, u.jsxs)(u.Fragment, {
                  children: [
                      x,
                      S,
                      (0, u.jsxs)(ae, {
                          children: [
                              C,
                              (0, u.jsx)(o, {
                                  children: (0, u.jsxs)(`form`, {
                                      onSubmit: b,
                                      className: `space-y-6`,
                                      children: [B, J, Q],
                                  }),
                              }),
                          ],
                      }),
                  ],
              })),
              (t[82] = b),
              (t[83] = B),
              (t[84] = J),
              (t[85] = Q),
              (t[86] = $))
            : ($ = t[86]),
        $
    );
}
d.layout = { breadcrumbs: [{ title: `Appearance settings`, href: l() }] };
export { d as default };
