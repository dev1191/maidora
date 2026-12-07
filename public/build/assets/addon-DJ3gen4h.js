import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import { n as t, r as n, t as r } from './jsx-runtime-JNKNqq_b.js';
import { l as ee, o as te } from './dist-BbC2gxNI.js';
import { t as ne } from './image-Bg9yNbia.js';
import { t as i } from './pencil-CcfdWsuJ.js';
import { t as a } from './plus-Dy-yH_lE.js';
import { t as o } from './save-DbdcPGa9.js';
import { t as re } from './status-badge-Cl7L3ahM.js';
import { t as s } from './app-button-DAWzg1RC.js';
import { t as c } from './app-input-ZmafDdP4.js';
import { t as ie } from './app-uploader-Ypg0b1cb.js';
import {
    Dt as ae,
    Et as oe,
    Tt as se,
    gn as ce,
    hn as le,
    mn as ue,
} from './app-vZQhOQgb.js';
import { a as l, i as u, n as d, r as f, t as p } from './card-yu7HIpAT.js';
var de = t(),
    fe = e(n(), 1),
    m = r(),
    h = { name: ``, price: `150`, duration_delta_minutes: `15`, image: null };
function g(e) {
    let t = (0, de.c)(76),
        { addons: n } = e,
        [r, g] = (0, fe.useState)(null),
        y = te(h),
        b;
    t[0] !== n || t[1] !== r
        ? ((b = r === null ? null : (n.find((e) => e.id === r) ?? null)),
          (t[0] = n),
          (t[1] = r),
          (t[2] = b))
        : (b = t[2]);
    let x = b,
        S;
    t[3] === y
        ? (S = t[4])
        : ((S = function (e) {
              (g(e.id),
                  y.setData({
                      name: e.name,
                      price: String(e.price),
                      duration_delta_minutes: String(e.duration_delta_minutes),
                      image: null,
                  }),
                  y.clearErrors());
          }),
          (t[3] = y),
          (t[4] = S));
    let C = S,
        w;
    t[5] === y
        ? (w = t[6])
        : ((w = function () {
              (g(null), y.setData(h), y.clearErrors());
          }),
          (t[5] = y),
          (t[6] = w));
    let T = w,
        E;
    t[7] !== y || t[8] !== T || t[9] !== x
        ? ((E = function (e) {
              (e.preventDefault(),
                  x
                      ? (y.transform(v),
                        y.post(ae.url(x.id), {
                            forceFormData: !0,
                            preserveScroll: !0,
                            onSuccess: () => T(),
                        }))
                      : (y.transform(_),
                        y.post(se().url, {
                            preserveScroll: !0,
                            onSuccess: () => T(),
                        })));
          }),
          (t[7] = y),
          (t[8] = T),
          (t[9] = x),
          (t[10] = E))
        : (E = t[10]);
    let D = E,
        O = x ? `Edit ${x.name}` : `Add Add-on`,
        k;
    t[11] === O
        ? (k = t[12])
        : ((k = (0, m.jsx)(l, { children: O })), (t[11] = O), (t[12] = k));
    let A = x
            ? `Update add-on price, duration delta, or image.`
            : `Create optional extras with price and duration adjustments.`,
        j;
    t[13] === A
        ? (j = t[14])
        : ((j = (0, m.jsx)(f, { children: A })), (t[13] = A), (t[14] = j));
    let M;
    t[15] !== k || t[16] !== j
        ? ((M = (0, m.jsxs)(u, { children: [k, j] })),
          (t[15] = k),
          (t[16] = j),
          (t[17] = M))
        : (M = t[17]);
    let N;
    t[18] === y
        ? (N = t[19])
        : ((N = (e) => y.setData(`name`, e.target.value)),
          (t[18] = y),
          (t[19] = N));
    let P;
    t[20] !== y.data.name || t[21] !== y.errors.name || t[22] !== N
        ? ((P = (0, m.jsx)(c, {
              id: `addon-name`,
              label: `Name`,
              value: y.data.name,
              onChange: N,
              error: y.errors.name,
              required: !0,
          })),
          (t[20] = y.data.name),
          (t[21] = y.errors.name),
          (t[22] = N),
          (t[23] = P))
        : (P = t[23]);
    let F;
    t[24] === y
        ? (F = t[25])
        : ((F = (e) => y.setData(`price`, e.target.value)),
          (t[24] = y),
          (t[25] = F));
    let I;
    t[26] !== y.data.price || t[27] !== y.errors.price || t[28] !== F
        ? ((I = (0, m.jsx)(c, {
              id: `addon-price`,
              label: `Price`,
              value: y.data.price,
              onChange: F,
              error: y.errors.price,
              required: !0,
          })),
          (t[26] = y.data.price),
          (t[27] = y.errors.price),
          (t[28] = F),
          (t[29] = I))
        : (I = t[29]);
    let L;
    t[30] === y
        ? (L = t[31])
        : ((L = (e) => y.setData(`duration_delta_minutes`, e.target.value)),
          (t[30] = y),
          (t[31] = L));
    let R;
    t[32] !== y.data.duration_delta_minutes ||
    t[33] !== y.errors.duration_delta_minutes ||
    t[34] !== L
        ? ((R = (0, m.jsx)(c, {
              id: `addon-duration`,
              label: `Duration +mins`,
              type: `number`,
              value: y.data.duration_delta_minutes,
              onChange: L,
              error: y.errors.duration_delta_minutes,
              required: !0,
          })),
          (t[32] = y.data.duration_delta_minutes),
          (t[33] = y.errors.duration_delta_minutes),
          (t[34] = L),
          (t[35] = R))
        : (R = t[35]);
    let z;
    t[36] !== I || t[37] !== R
        ? ((z = (0, m.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-3`,
              children: [I, R],
          })),
          (t[36] = I),
          (t[37] = R),
          (t[38] = z))
        : (z = t[38]);
    let B = y.data.image ?? x?.image_url ?? null,
        V;
    t[39] === y
        ? (V = t[40])
        : ((V = (e) => y.setData(`image`, e)), (t[39] = y), (t[40] = V));
    let H;
    t[41] !== y.errors.image || t[42] !== B || t[43] !== V
        ? ((H = (0, m.jsx)(ie, {
              id: `addon-image`,
              label: `Image (optional)`,
              accept: `image/jpeg,image/png,image/webp`,
              description: `JPG, PNG or WEBP`,
              value: B,
              onChange: V,
              error: y.errors.image,
          })),
          (t[41] = y.errors.image),
          (t[42] = B),
          (t[43] = V),
          (t[44] = H))
        : (H = t[44]);
    let U;
    t[45] === x
        ? (U = t[46])
        : ((U = x ? (0, m.jsx)(o, {}) : (0, m.jsx)(a, {})),
          (t[45] = x),
          (t[46] = U));
    let W = x ? `Save Add-on` : `Create Add-on`,
        G;
    t[47] !== y.processing || t[48] !== U || t[49] !== W
        ? ((G = (0, m.jsx)(s, {
              type: `submit`,
              className: `w-full`,
              loading: y.processing,
              icon: U,
              children: W,
          })),
          (t[47] = y.processing),
          (t[48] = U),
          (t[49] = W),
          (t[50] = G))
        : (G = t[50]);
    let K;
    t[51] !== T || t[52] !== x
        ? ((K =
              x &&
              (0, m.jsx)(s, {
                  type: `button`,
                  variant: `destructive`,
                  className: `w-full`,
                  onClick: T,
                  children: `Cancel Editing`,
              })),
          (t[51] = T),
          (t[52] = x),
          (t[53] = K))
        : (K = t[53]);
    let q;
    t[54] !== G || t[55] !== K
        ? ((q = (0, m.jsxs)(`div`, {
              className: `flex flex-col gap-2`,
              children: [G, K],
          })),
          (t[54] = G),
          (t[55] = K),
          (t[56] = q))
        : (q = t[56]);
    let J;
    t[57] !== D || t[58] !== P || t[59] !== z || t[60] !== H || t[61] !== q
        ? ((J = (0, m.jsx)(d, {
              children: (0, m.jsxs)(`form`, {
                  onSubmit: D,
                  className: `space-y-4`,
                  children: [P, z, H, q],
              }),
          })),
          (t[57] = D),
          (t[58] = P),
          (t[59] = z),
          (t[60] = H),
          (t[61] = q),
          (t[62] = J))
        : (J = t[62]);
    let Y;
    t[63] !== J || t[64] !== M
        ? ((Y = (0, m.jsxs)(p, { children: [M, J] })),
          (t[63] = J),
          (t[64] = M),
          (t[65] = Y))
        : (Y = t[65]);
    let X;
    t[66] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = (0, m.jsxs)(u, {
              children: [
                  (0, m.jsx)(l, { children: `Add-ons` }),
                  (0, m.jsx)(f, {
                      children: `Optional extras available during booking.`,
                  }),
              ],
          })),
          (t[66] = X))
        : (X = t[66]);
    let Z;
    t[67] !== n || t[68] !== x?.id || t[69] !== C
        ? ((Z =
              n.length === 0
                  ? (0, m.jsx)(`div`, {
                        className: `py-10 text-center text-sm text-muted-foreground`,
                        children: `No add-ons yet. Add an extra on the left to offer it in checkout.`,
                    })
                  : n.map((e) => {
                        let t = x?.id === e.id;
                        return (0, m.jsxs)(
                            `div`,
                            {
                                className: `flex flex-wrap items-center justify-between gap-3 py-3 text-sm ${t ? `rounded-[10px] bg-secondary/50 px-3` : ``}`,
                                children: [
                                    (0, m.jsxs)(`div`, {
                                        className: `flex min-w-0 items-center gap-3`,
                                        children: [
                                            (0, m.jsxs)(ue, {
                                                className: `size-10 rounded-lg border border-border`,
                                                children: [
                                                    e.image_url &&
                                                        (0, m.jsx)(ce, {
                                                            src: e.image_url,
                                                            alt: e.name,
                                                            className: `object-cover`,
                                                        }),
                                                    (0, m.jsx)(le, {
                                                        className: `rounded-lg`,
                                                        children: (0, m.jsx)(
                                                            ne,
                                                            {
                                                                className: `size-4 text-muted-foreground`,
                                                            },
                                                        ),
                                                    }),
                                                ],
                                            }),
                                            (0, m.jsxs)(`div`, {
                                                className: `min-w-0 space-y-1`,
                                                children: [
                                                    (0, m.jsx)(`p`, {
                                                        className: `truncate font-medium`,
                                                        children: e.name,
                                                    }),
                                                    (0, m.jsxs)(`div`, {
                                                        className: `flex flex-wrap items-center gap-3 text-xs text-muted-foreground tabular-nums`,
                                                        children: [
                                                            (0, m.jsxs)(
                                                                `span`,
                                                                {
                                                                    children: [
                                                                        e.currency,
                                                                        ` `,
                                                                        e.price,
                                                                    ],
                                                                },
                                                            ),
                                                            (0, m.jsxs)(
                                                                `span`,
                                                                {
                                                                    children: [
                                                                        `+`,
                                                                        e.duration_delta_minutes,
                                                                        ` `,
                                                                        `mins`,
                                                                    ],
                                                                },
                                                            ),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, m.jsxs)(`div`, {
                                        className: `flex items-center gap-2`,
                                        children: [
                                            (0, m.jsx)(re, {
                                                status: e.active
                                                    ? `active`
                                                    : `offline`,
                                            }),
                                            (0, m.jsx)(s, {
                                                type: `button`,
                                                size: `icon`,
                                                variant: t
                                                    ? `default`
                                                    : `ghost`,
                                                onClick: () => C(e),
                                                'aria-label': `Edit ${e.name}`,
                                                children: (0, m.jsx)(i, {
                                                    className: `size-4`,
                                                }),
                                            }),
                                            (0, m.jsx)(s, {
                                                type: `button`,
                                                size: `sm`,
                                                variant: `outline`,
                                                onClick: () =>
                                                    ee.patch(
                                                        oe.url(e.id),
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
          (t[67] = n),
          (t[68] = x?.id),
          (t[69] = C),
          (t[70] = Z))
        : (Z = t[70]);
    let Q;
    t[71] === Z
        ? (Q = t[72])
        : ((Q = (0, m.jsxs)(p, {
              className: `lg:col-span-2`,
              children: [
                  X,
                  (0, m.jsx)(d, {
                      className: `divide-y divide-border`,
                      children: Z,
                  }),
              ],
          })),
          (t[71] = Z),
          (t[72] = Q));
    let $;
    return (
        t[73] !== Y || t[74] !== Q
            ? (($ = (0, m.jsxs)(`div`, {
                  className: `grid gap-6 lg:grid-cols-3`,
                  children: [Y, Q],
              })),
              (t[73] = Y),
              (t[74] = Q),
              (t[75] = $))
            : ($ = t[75]),
        $
    );
}
function _(e) {
    return {
        name: e.name,
        price: e.price,
        duration_delta_minutes: e.duration_delta_minutes,
        ...(e.image instanceof File ? { image: e.image } : {}),
    };
}
function v(e) {
    return {
        name: e.name,
        price: e.price,
        duration_delta_minutes: e.duration_delta_minutes,
        ...(e.image instanceof File ? { image: e.image } : {}),
        _method: `put`,
    };
}
export { g as AddonPartial };
