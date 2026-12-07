import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as ee, o as te } from './dist-BbC2gxNI.js';
import { t as ne } from './pencil-CcfdWsuJ.js';
import { t as re } from './plus-Dy-yH_lE.js';
import { t as ie } from './save-DbdcPGa9.js';
import { t as ae } from './status-badge-Cl7L3ahM.js';
import { t as i } from './app-button-DAWzg1RC.js';
import { t as a } from './app-input-ZmafDdP4.js';
import { t as oe } from './app-select-DOtIdnTK.js';
import { At as se, Ot as ce, kt as le, u as ue } from './app-vZQhOQgb.js';
import { a as o, i as s, n as c, r as l, t as u } from './card-yu7HIpAT.js';
var de = t(),
    d = e(n(), 1),
    f = r();
function p(e) {
    let t = (0, de.c)(83),
        { services: n, packages: r } = e,
        p = String(n[0]?.id ?? ``),
        [m, h] = (0, d.useState)(null),
        g;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = []), (t[0] = g))
        : (g = t[0]);
    let _;
    t[1] === p
        ? (_ = t[2])
        : ((_ = {
              service_id: p,
              name: ``,
              duration_minutes: `60`,
              base_price: `499`,
              addon_ids: g,
          }),
          (t[1] = p),
          (t[2] = _));
    let v = te(_),
        y;
    t[3] !== m || t[4] !== r
        ? ((y = m === null ? null : (r.find((e) => e.id === m) ?? null)),
          (t[3] = m),
          (t[4] = r),
          (t[5] = y))
        : (y = t[5]);
    let b = y,
        x;
    t[6] === n ? (x = t[7]) : ((x = n.map(fe)), (t[6] = n), (t[7] = x));
    let S = x,
        C;
    t[8] === v
        ? (C = t[9])
        : ((C = function (e) {
              (h(e.id),
                  v.setData({
                      service_id: String(e.service_id),
                      name: e.name,
                      duration_minutes: String(e.duration_minutes),
                      base_price: String(e.base_price),
                      addon_ids: e.addon_ids,
                  }),
                  v.clearErrors());
          }),
          (t[8] = v),
          (t[9] = C));
    let w = C,
        T;
    t[10] !== p || t[11] !== v
        ? ((T = function () {
              (h(null),
                  v.setData({
                      service_id: p,
                      name: ``,
                      duration_minutes: `60`,
                      base_price: `499`,
                      addon_ids: [],
                  }),
                  v.clearErrors());
          }),
          (t[10] = p),
          (t[11] = v),
          (t[12] = T))
        : (T = t[12]);
    let E = T,
        D;
    t[13] !== E || t[14] !== b || t[15] !== v
        ? ((D = function (e) {
              (e.preventDefault(),
                  b
                      ? v.put(se.url(b.id), {
                            preserveScroll: !0,
                            onSuccess: () => E(),
                        })
                      : v.post(ce().url, {
                            preserveScroll: !0,
                            onSuccess: () => E(),
                        }));
          }),
          (t[13] = E),
          (t[14] = b),
          (t[15] = v),
          (t[16] = D))
        : (D = t[16]);
    let O = D,
        k = b ? `Edit ${b.name}` : `Add Package`,
        A;
    t[17] === k
        ? (A = t[18])
        : ((A = (0, f.jsx)(o, { children: k })), (t[17] = k), (t[18] = A));
    let j = b
            ? `Update duration, base pricing, or service.`
            : `Configure fixed duration and base pricing.`,
        M;
    t[19] === j
        ? (M = t[20])
        : ((M = (0, f.jsx)(l, { children: j })), (t[19] = j), (t[20] = M));
    let N;
    t[21] !== M || t[22] !== A
        ? ((N = (0, f.jsxs)(s, { children: [A, M] })),
          (t[21] = M),
          (t[22] = A),
          (t[23] = N))
        : (N = t[23]);
    let P;
    t[24] === v
        ? (P = t[25])
        : ((P = (e) => v.setData(`service_id`, e)), (t[24] = v), (t[25] = P));
    let F;
    t[26] !== v.data.service_id ||
    t[27] !== v.errors.service_id ||
    t[28] !== S ||
    t[29] !== P
        ? ((F = (0, f.jsx)(oe, {
              id: `package-service`,
              label: `Service`,
              value: v.data.service_id,
              onValueChange: P,
              options: S,
              placeholder: `Select a service`,
              error: v.errors.service_id,
          })),
          (t[26] = v.data.service_id),
          (t[27] = v.errors.service_id),
          (t[28] = S),
          (t[29] = P),
          (t[30] = F))
        : (F = t[30]);
    let I;
    t[31] === v
        ? (I = t[32])
        : ((I = (e) => v.setData(`name`, e.target.value)),
          (t[31] = v),
          (t[32] = I));
    let L;
    t[33] !== v.data.name || t[34] !== v.errors.name || t[35] !== I
        ? ((L = (0, f.jsx)(a, {
              id: `package-name`,
              label: `Package Name`,
              value: v.data.name,
              onChange: I,
              error: v.errors.name,
              required: !0,
          })),
          (t[33] = v.data.name),
          (t[34] = v.errors.name),
          (t[35] = I),
          (t[36] = L))
        : (L = t[36]);
    let R;
    t[37] === v
        ? (R = t[38])
        : ((R = (e) => v.setData(`duration_minutes`, e.target.value)),
          (t[37] = v),
          (t[38] = R));
    let z;
    t[39] !== v.data.duration_minutes ||
    t[40] !== v.errors.duration_minutes ||
    t[41] !== R
        ? ((z = (0, f.jsx)(a, {
              id: `package-duration`,
              label: `Duration (mins)`,
              type: `number`,
              value: v.data.duration_minutes,
              onChange: R,
              error: v.errors.duration_minutes,
              required: !0,
          })),
          (t[39] = v.data.duration_minutes),
          (t[40] = v.errors.duration_minutes),
          (t[41] = R),
          (t[42] = z))
        : (z = t[42]);
    let B;
    t[43] === v
        ? (B = t[44])
        : ((B = (e) => v.setData(`base_price`, e.target.value)),
          (t[43] = v),
          (t[44] = B));
    let V;
    t[45] !== v.data.base_price || t[46] !== v.errors.base_price || t[47] !== B
        ? ((V = (0, f.jsx)(a, {
              id: `package-price`,
              label: `Base Price`,
              value: v.data.base_price,
              onChange: B,
              error: v.errors.base_price,
              required: !0,
          })),
          (t[45] = v.data.base_price),
          (t[46] = v.errors.base_price),
          (t[47] = B),
          (t[48] = V))
        : (V = t[48]);
    let H;
    t[49] !== z || t[50] !== V
        ? ((H = (0, f.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [z, V],
          })),
          (t[49] = z),
          (t[50] = V),
          (t[51] = H))
        : (H = t[51]);
    let U;
    t[52] === b
        ? (U = t[53])
        : ((U = b ? (0, f.jsx)(ie, {}) : (0, f.jsx)(re, {})),
          (t[52] = b),
          (t[53] = U));
    let W = b ? `Save Package` : `Create Package`,
        G;
    t[54] !== v.processing || t[55] !== U || t[56] !== W
        ? ((G = (0, f.jsx)(i, {
              type: `submit`,
              className: `w-full`,
              loading: v.processing,
              icon: U,
              children: W,
          })),
          (t[54] = v.processing),
          (t[55] = U),
          (t[56] = W),
          (t[57] = G))
        : (G = t[57]);
    let K;
    t[58] !== E || t[59] !== b
        ? ((K =
              b &&
              (0, f.jsx)(i, {
                  type: `button`,
                  variant: `destructive`,
                  className: `w-full`,
                  onClick: E,
                  children: `Cancel Editing`,
              })),
          (t[58] = E),
          (t[59] = b),
          (t[60] = K))
        : (K = t[60]);
    let q;
    t[61] !== G || t[62] !== K
        ? ((q = (0, f.jsxs)(`div`, {
              className: `flex flex-col gap-2`,
              children: [G, K],
          })),
          (t[61] = G),
          (t[62] = K),
          (t[63] = q))
        : (q = t[63]);
    let J;
    t[64] !== O || t[65] !== F || t[66] !== L || t[67] !== H || t[68] !== q
        ? ((J = (0, f.jsx)(c, {
              children: (0, f.jsxs)(`form`, {
                  onSubmit: O,
                  className: `space-y-4`,
                  children: [F, L, H, q],
              }),
          })),
          (t[64] = O),
          (t[65] = F),
          (t[66] = L),
          (t[67] = H),
          (t[68] = q),
          (t[69] = J))
        : (J = t[69]);
    let Y;
    t[70] !== N || t[71] !== J
        ? ((Y = (0, f.jsxs)(u, { children: [N, J] })),
          (t[70] = N),
          (t[71] = J),
          (t[72] = Y))
        : (Y = t[72]);
    let X;
    t[73] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = (0, f.jsxs)(s, {
              children: [
                  (0, f.jsx)(o, { children: `Packages` }),
                  (0, f.jsx)(l, {
                      children: `Service packages and base rates.`,
                  }),
              ],
          })),
          (t[73] = X))
        : (X = t[73]);
    let Z;
    t[74] !== b?.id || t[75] !== r || t[76] !== w
        ? ((Z =
              r.length === 0
                  ? (0, f.jsx)(`div`, {
                        className: `py-10 text-center text-sm text-muted-foreground`,
                        children: `No packages yet. Add a package on the left to define pricing.`,
                    })
                  : r.map((e) => {
                        let t = b?.id === e.id;
                        return (0, f.jsxs)(
                            `div`,
                            {
                                className: `flex flex-wrap items-center justify-between gap-3 py-3 text-sm ${t ? `rounded-[10px] bg-secondary/50 px-3` : ``}`,
                                children: [
                                    (0, f.jsxs)(`div`, {
                                        className: `min-w-0 space-y-1`,
                                        children: [
                                            (0, f.jsxs)(`div`, {
                                                className: `flex flex-wrap items-center gap-2`,
                                                children: [
                                                    (0, f.jsx)(`p`, {
                                                        className: `font-medium`,
                                                        children: e.name,
                                                    }),
                                                    e.service_name &&
                                                        (0, f.jsx)(ue, {
                                                            variant: `outline`,
                                                            children:
                                                                e.service_name,
                                                        }),
                                                ],
                                            }),
                                            (0, f.jsxs)(`div`, {
                                                className: `flex flex-wrap items-center gap-3 text-xs text-muted-foreground tabular-nums`,
                                                children: [
                                                    (0, f.jsxs)(`span`, {
                                                        children: [
                                                            e.duration_minutes,
                                                            ` mins`,
                                                        ],
                                                    }),
                                                    (0, f.jsxs)(`span`, {
                                                        children: [
                                                            e.currency,
                                                            ` `,
                                                            e.base_price,
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, f.jsxs)(`div`, {
                                        className: `flex items-center gap-2`,
                                        children: [
                                            (0, f.jsx)(ae, {
                                                status: e.active
                                                    ? `active`
                                                    : `offline`,
                                            }),
                                            (0, f.jsx)(i, {
                                                type: `button`,
                                                size: `icon`,
                                                variant: t
                                                    ? `default`
                                                    : `ghost`,
                                                onClick: () => w(e),
                                                'aria-label': `Edit ${e.name}`,
                                                children: (0, f.jsx)(ne, {
                                                    className: `size-4`,
                                                }),
                                            }),
                                            (0, f.jsx)(i, {
                                                type: `button`,
                                                size: `sm`,
                                                variant: `outline`,
                                                onClick: () =>
                                                    ee.patch(
                                                        le.url(e.id),
                                                        {},
                                                        { preserveScroll: !0 },
                                                    ),
                                                children: `Toggle`,
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            e.id,
                        );
                    })),
          (t[74] = b?.id),
          (t[75] = r),
          (t[76] = w),
          (t[77] = Z))
        : (Z = t[77]);
    let Q;
    t[78] === Z
        ? (Q = t[79])
        : ((Q = (0, f.jsxs)(u, {
              className: `lg:col-span-2`,
              children: [
                  X,
                  (0, f.jsx)(c, {
                      className: `divide-y divide-border`,
                      children: Z,
                  }),
              ],
          })),
          (t[78] = Z),
          (t[79] = Q));
    let $;
    return (
        t[80] !== Y || t[81] !== Q
            ? (($ = (0, f.jsxs)(`div`, {
                  className: `grid gap-6 lg:grid-cols-3`,
                  children: [Y, Q],
              })),
              (t[80] = Y),
              (t[81] = Q),
              (t[82] = $))
            : ($ = t[82]),
        $
    );
}
function fe(e) {
    return { label: e.name, value: String(e.id) };
}
export { p as PackagePartial };
