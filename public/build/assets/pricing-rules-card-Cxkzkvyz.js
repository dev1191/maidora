import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as ee, o as te } from './dist-BbC2gxNI.js';
import { t as ne } from './pencil-CcfdWsuJ.js';
import { t as re } from './status-badge-Cl7L3ahM.js';
import { t as i } from './app-button-DAWzg1RC.js';
import { t as a } from './app-input-ZmafDdP4.js';
import { t as o } from './app-select-DOtIdnTK.js';
import { a as ie, i as ae, n as s, r as c, t as l } from './card-yu7HIpAT.js';
import { St as u, bt as oe, xt as se } from './app-vZQhOQgb.js';
var ce = t(),
    le = e(n(), 1),
    d = r();
function f(e) {
    let t = (0, ce.c)(90),
        { pricingRules: n, zones: r, services: f } = e,
        [p, m] = (0, le.useState)(null),
        h = String(r[0]?.id ?? ``),
        g = String(f[0]?.id ?? ``),
        _;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((_ = new Date().toISOString().slice(0, 16)), (t[0] = _))
        : (_ = t[0]);
    let v;
    t[1] !== h || t[2] !== g
        ? ((v = {
              name: ``,
              code: ``,
              zone_id: h,
              service_id: g,
              modifier_type: `percentage`,
              modifier_value: `0`,
              policy_version: `v1`,
              effective_from: _,
          }),
          (t[1] = h),
          (t[2] = g),
          (t[3] = v))
        : (v = t[3]);
    let y = te(v),
        b;
    t[4] !== y || t[5] !== f || t[6] !== r
        ? ((b = function (e) {
              m(e);
              let t = r.find((t) => t.name === e.zone_name),
                  n = f.find((t) => t.name === e.service_name);
              y.setData({
                  name: e.name,
                  code: e.code,
                  zone_id: String(t?.id ?? r[0]?.id ?? ``),
                  service_id: String(n?.id ?? f[0]?.id ?? ``),
                  modifier_type: e.modifier_type,
                  modifier_value: String(e.modifier_value),
                  policy_version: e.policy_version,
                  effective_from: e.effective_from.slice(0, 16),
              });
          }),
          (t[4] = y),
          (t[5] = f),
          (t[6] = r),
          (t[7] = b))
        : (b = t[7]);
    let x = b,
        S;
    t[8] === y
        ? (S = t[9])
        : ((S = function () {
              (m(null), y.reset(), y.clearErrors());
          }),
          (t[8] = y),
          (t[9] = S));
    let C = S,
        w;
    t[10] !== C || t[11] !== p || t[12] !== y
        ? ((w = function (e) {
              (e.preventDefault(),
                  p
                      ? y.put(u.url(p.id), {
                            preserveScroll: !0,
                            onSuccess: () => C(),
                        })
                      : y.post(oe().url, {
                            preserveScroll: !0,
                            onSuccess: () => {
                                (y.setData(`name`, ``), y.setData(`code`, ``));
                            },
                        }));
          }),
          (t[10] = C),
          (t[11] = p),
          (t[12] = y),
          (t[13] = w))
        : (w = t[13]);
    let T = w,
        E;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, d.jsxs)(ae, {
              children: [
                  (0, d.jsx)(ie, {
                      className: `text-base`,
                      children: `Zone Pricing Overrides`,
                  }),
                  (0, d.jsx)(c, {
                      children: `Override price modifiers, tax rates, and platform fees per zone and service.`,
                  }),
              ],
          })),
          (t[14] = E))
        : (E = t[14]);
    let D;
    t[15] === y
        ? (D = t[16])
        : ((D = (e) => y.setData(`name`, e.target.value)),
          (t[15] = y),
          (t[16] = D));
    let O;
    t[17] !== y.data.name || t[18] !== y.errors.name || t[19] !== D
        ? ((O = (0, d.jsx)(a, {
              label: `Rule Name`,
              placeholder: `Peak Zone Surge`,
              value: y.data.name,
              onChange: D,
              error: y.errors.name,
              required: !0,
          })),
          (t[17] = y.data.name),
          (t[18] = y.errors.name),
          (t[19] = D),
          (t[20] = O))
        : (O = t[20]);
    let k;
    t[21] === y
        ? (k = t[22])
        : ((k = (e) => y.setData(`code`, e.target.value)),
          (t[21] = y),
          (t[22] = k));
    let A;
    t[23] !== y.data.code || t[24] !== y.errors.code || t[25] !== k
        ? ((A = (0, d.jsx)(a, {
              label: `Code`,
              placeholder: `KTM_PEAK_10`,
              value: y.data.code,
              onChange: k,
              error: y.errors.code,
              required: !0,
          })),
          (t[23] = y.data.code),
          (t[24] = y.errors.code),
          (t[25] = k),
          (t[26] = A))
        : (A = t[26]);
    let j;
    t[27] !== O || t[28] !== A
        ? ((j = (0, d.jsxs)(`div`, {
              className: `grid gap-3 sm:grid-cols-2`,
              children: [O, A],
          })),
          (t[27] = O),
          (t[28] = A),
          (t[29] = j))
        : (j = t[29]);
    let M = y.data.zone_id,
        N;
    t[30] === y
        ? (N = t[31])
        : ((N = (e) => y.setData(`zone_id`, e)), (t[30] = y), (t[31] = N));
    let P;
    t[32] === r ? (P = t[33]) : ((P = r.map(de)), (t[32] = r), (t[33] = P));
    let F;
    t[34] !== y.data.zone_id ||
    t[35] !== y.errors.zone_id ||
    t[36] !== N ||
    t[37] !== P
        ? ((F = (0, d.jsx)(o, {
              label: `Zone`,
              value: M,
              onValueChange: N,
              options: P,
              error: y.errors.zone_id,
          })),
          (t[34] = y.data.zone_id),
          (t[35] = y.errors.zone_id),
          (t[36] = N),
          (t[37] = P),
          (t[38] = F))
        : (F = t[38]);
    let fe = y.data.service_id,
        I;
    t[39] === y
        ? (I = t[40])
        : ((I = (e) => y.setData(`service_id`, e)), (t[39] = y), (t[40] = I));
    let L;
    t[41] === f ? (L = t[42]) : ((L = f.map(ue)), (t[41] = f), (t[42] = L));
    let R;
    t[43] !== y.data.service_id ||
    t[44] !== y.errors.service_id ||
    t[45] !== I ||
    t[46] !== L
        ? ((R = (0, d.jsx)(o, {
              label: `Service`,
              value: fe,
              onValueChange: I,
              options: L,
              error: y.errors.service_id,
          })),
          (t[43] = y.data.service_id),
          (t[44] = y.errors.service_id),
          (t[45] = I),
          (t[46] = L),
          (t[47] = R))
        : (R = t[47]);
    let z;
    t[48] !== F || t[49] !== R
        ? ((z = (0, d.jsxs)(`div`, {
              className: `grid gap-3 sm:grid-cols-2`,
              children: [F, R],
          })),
          (t[48] = F),
          (t[49] = R),
          (t[50] = z))
        : (z = t[50]);
    let B;
    t[51] === y
        ? (B = t[52])
        : ((B = (e) => y.setData(`modifier_type`, e)),
          (t[51] = y),
          (t[52] = B));
    let V;
    t[53] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((V = [
              { value: `percentage`, label: `Percentage (%)` },
              { value: `fixed_fee`, label: `Fixed Fee` },
          ]),
          (t[53] = V))
        : (V = t[53]);
    let H;
    t[54] !== y.data.modifier_type ||
    t[55] !== y.errors.modifier_type ||
    t[56] !== B
        ? ((H = (0, d.jsx)(o, {
              label: `Modifier Type`,
              value: y.data.modifier_type,
              onValueChange: B,
              options: V,
              error: y.errors.modifier_type,
          })),
          (t[54] = y.data.modifier_type),
          (t[55] = y.errors.modifier_type),
          (t[56] = B),
          (t[57] = H))
        : (H = t[57]);
    let U;
    t[58] === y
        ? (U = t[59])
        : ((U = (e) => y.setData(`modifier_value`, e.target.value)),
          (t[58] = y),
          (t[59] = U));
    let W;
    t[60] !== y.data.modifier_value ||
    t[61] !== y.errors.modifier_value ||
    t[62] !== U
        ? ((W = (0, d.jsx)(a, {
              label: `Modifier Value`,
              type: `number`,
              step: `0.01`,
              value: y.data.modifier_value,
              onChange: U,
              error: y.errors.modifier_value,
          })),
          (t[60] = y.data.modifier_value),
          (t[61] = y.errors.modifier_value),
          (t[62] = U),
          (t[63] = W))
        : (W = t[63]);
    let G;
    t[64] !== H || t[65] !== W
        ? ((G = (0, d.jsxs)(`div`, {
              className: `grid gap-3 sm:grid-cols-2`,
              children: [H, W],
          })),
          (t[64] = H),
          (t[65] = W),
          (t[66] = G))
        : (G = t[66]);
    let K = p ? `Update Pricing Rule` : `Create Pricing Rule`,
        q;
    t[67] !== y.processing || t[68] !== K
        ? ((q = (0, d.jsx)(i, {
              type: `submit`,
              size: `sm`,
              disabled: y.processing,
              children: K,
          })),
          (t[67] = y.processing),
          (t[68] = K),
          (t[69] = q))
        : (q = t[69]);
    let J;
    t[70] !== C || t[71] !== p
        ? ((J =
              p &&
              (0, d.jsx)(i, {
                  type: `button`,
                  size: `sm`,
                  variant: `ghost`,
                  onClick: C,
                  children: `Cancel`,
              })),
          (t[70] = C),
          (t[71] = p),
          (t[72] = J))
        : (J = t[72]);
    let Y;
    t[73] !== q || t[74] !== J
        ? ((Y = (0, d.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [q, J],
          })),
          (t[73] = q),
          (t[74] = J),
          (t[75] = Y))
        : (Y = t[75]);
    let X;
    t[76] !== T || t[77] !== j || t[78] !== z || t[79] !== G || t[80] !== Y
        ? ((X = (0, d.jsxs)(`form`, {
              onSubmit: T,
              className: `space-y-4`,
              children: [j, z, G, Y],
          })),
          (t[76] = T),
          (t[77] = j),
          (t[78] = z),
          (t[79] = G),
          (t[80] = Y),
          (t[81] = X))
        : (X = t[81]);
    let Z;
    t[82] !== n || t[83] !== x
        ? ((Z =
              n.length === 0
                  ? (0, d.jsx)(`p`, {
                        className: `py-4 text-sm text-muted-foreground`,
                        children: `No pricing overrides configured yet.`,
                    })
                  : n.map((e) =>
                        (0, d.jsxs)(
                            `div`,
                            {
                                className: `flex items-center justify-between gap-3 py-3 last:pb-0`,
                                children: [
                                    (0, d.jsxs)(`div`, {
                                        className: `min-w-0`,
                                        children: [
                                            (0, d.jsxs)(`p`, {
                                                className: `truncate text-sm font-medium text-foreground`,
                                                children: [
                                                    e.name,
                                                    ` (`,
                                                    e.code,
                                                    `)`,
                                                ],
                                            }),
                                            (0, d.jsxs)(`p`, {
                                                className: `text-xs text-muted-foreground tabular-nums`,
                                                children: [
                                                    e.zone_name,
                                                    ` — `,
                                                    e.service_name,
                                                    ` —`,
                                                    ` `,
                                                    e.modifier_type,
                                                    `:`,
                                                    ` `,
                                                    e.modifier_value,
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, d.jsxs)(`div`, {
                                        className: `flex shrink-0 items-center gap-2`,
                                        children: [
                                            (0, d.jsx)(re, {
                                                status: e.active
                                                    ? `active`
                                                    : `inactive`,
                                            }),
                                            (0, d.jsx)(i, {
                                                type: `button`,
                                                size: `sm`,
                                                variant: `ghost`,
                                                onClick: () => x(e),
                                                title: `Edit`,
                                                children: (0, d.jsx)(ne, {
                                                    className: `h-3.5 w-3.5`,
                                                }),
                                            }),
                                            (0, d.jsx)(i, {
                                                type: `button`,
                                                size: `sm`,
                                                variant: `outline`,
                                                onClick: () =>
                                                    ee.patch(
                                                        se.url(e.id),
                                                        {},
                                                        { preserveScroll: !0 },
                                                    ),
                                                children: e.active
                                                    ? `Disable`
                                                    : `Enable`,
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            e.id,
                        ),
                    )),
          (t[82] = n),
          (t[83] = x),
          (t[84] = Z))
        : (Z = t[84]);
    let Q;
    t[85] === Z
        ? (Q = t[86])
        : ((Q = (0, d.jsx)(`div`, {
              className: `divide-y divide-border border-t border-border pt-2`,
              children: Z,
          })),
          (t[85] = Z),
          (t[86] = Q));
    let $;
    return (
        t[87] !== X || t[88] !== Q
            ? (($ = (0, d.jsxs)(l, {
                  children: [
                      E,
                      (0, d.jsxs)(s, {
                          className: `space-y-6`,
                          children: [X, Q],
                      }),
                  ],
              })),
              (t[87] = X),
              (t[88] = Q),
              (t[89] = $))
            : ($ = t[89]),
        $
    );
}
function ue(e) {
    return { value: String(e.id), label: e.name };
}
function de(e) {
    return { value: String(e.id), label: e.name };
}
export { f as PricingRulesCard };
